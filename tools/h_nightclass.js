// 같은 갈림, 바꾼 갈림, 오래된 저장, 두 번째 길, 아무 판이나 마지막으로 깨는 경우.
'use strict';
const A=require('node:assert/strict'), D=require('./load')(), ids=D.CHOICE_IDS;
const copy=s=>D.Save.read(JSON.stringify(s));
const base=D.newSave('가람','inf');
for(let i=1;i<=32;i++)base.cleared[i]=1;
function start(s,rev){
  A.ok(D.egStart(s));
  D.egRunAuto(s,{keep:'none',hand:false,call:'none'});
  A.ok(D.r2Pick(s,rev));
  return copy(s);
}
function old(s){return ids.map(n=>D.chOld(s,n)||'-').join('');}
function pick(s){return ids.map(n=>D.chPick(s,n)||'-').join('');}
const routes=['aaa','aab','aba','abb','baa','bab','bba','bbb'];
const scenes=new Set(),letters=new Set();
for(const then of routes) {
  const src=copy(base);
  for(let i=0;i<3;i++)D.chSet(src,ids[i],then[i]);
  A.equal(old(src),'---');
  for(const rev of [false,true]){
    const second=start(copy(src),rev);
    A.equal(old(second),then);
    A.equal(pick(second),'---');
    for(const now of routes){
      let s=copy(second);
      for(const i of rev?[2,1,0]:[0,1,2]){
        const n=ids[i],k=now[i],sc=D.egScn(n,2,s);
        A.equal(D.nightClass(s,n),null);
        A.equal(D.nightClass(s,29),null);
        const out=D.applyClear(s,sc);
        A.equal(D.chDue(s,sc,out),n);
        A.equal(old(s),then);
        const got=D.chSet(s,n,k,sc);
        A.ok(got);A.equal(D.chSet(s,n,k,sc),null);
        A.equal(D.chDue(s,sc,out),0);
        const before=JSON.stringify(s),scene=D.nightClass(s,n);
        const text=scene.lines.map(l=>l.t||l);
        A.equal(text.length,D.CHOICE_TXT[n][k].after.length);
        A.ok(text.every(t=>t.length<=60 && !/[{}]|undefined|NaN/.test(t)));
        A.equal(D.chAfter(n,k,got,s).length,text.length+1);
        A.equal(JSON.stringify(s),before);
        scenes.add(text.join('/'));
        s=copy(s);A.equal(old(s),then);A.equal(D.chPick(s,n),k);
        A.deepEqual(D.nightClass(s,n),scene);
      }
      const sc=D.egScn(29,2,s);
      const end=sc.intro.filter(l=>l.night);
      A.equal(end.length,3); A.equal(end[2].night.pick,now);
      A.equal(end[2].night.step,2);letters.add(end.map(l=>l.t).join('/'));
      A.equal(pick(s),now);
      if(now==='bba'){
        for(let j=1;j<=32;j++)s.eg.c[j]=1;
        s.eg.on=0;
        const third=start(s,false);
        A.equal(old(third),now);A.equal(pick(third),'---');
        A.ok(D.chSet(third,3,'a'));A.equal(third.chs.back,now);
        A.equal(D.nightClass(third,29),null);
      }
    }
  }
}
A.equal(scenes.size,12);A.equal(letters.size,8);
for(const id of ids){
  const s=start(copy(base),false);
  for(let i=1;i<=32;i++)if(i!==id)s.eg.c[i]=1;
  const sc=D.nextScn(s); A.equal(sc.id,id);
  const out=D.applyClear(s,sc);
  A.ok(out.eg.done);A.equal(s.eg.on,0);
  A.equal(D.chDue(s,sc,{}),0);A.equal(D.chDue(s,sc,out),id);
  A.equal(D.chDue(s,{...sc,gen:3},out),0);
  A.ok(D.chSet(s,id,'a'));A.equal(D.chDue(s,sc,out),0);
  A.equal(D.nightClass(s,id),null);A.equal(D.chEgLines(s)[0],D.CHOICE_TXT[id].a.eg);
}
const s=copy(base);D.chSet(s,13,'b');
const g=start(s,false);
A.equal(old(g),'-b-');
A.ok(D.chSet(g,24,'a'));A.equal(old(copy(g)),'-b-');
for(const bad of ['aab\n','junk','a','---',0,{},['aaa'],null]){
  const t=copy(g); t.chs.back=bad;
  A.equal(old(t),'---');A.ok(!Object.hasOwn(copy(t).chs,'back'));
}
g.runs={n:1};A.equal(old(g),'---');A.equal(pick(g),'---');
g.eg.gen++;A.equal(old(g),'---');
console.log('PASS 128 갈림 조합 · 12장면 · 8통 · 3대 · 마지막 선택 3곳 · 옛 저장과 대 끊김');
const before=D.G;
for(const k of ['a','b','']){
  const s=copy(base);
  if(k)D.chSet(s,13,k);
  D.G={save:s};
  const out=D.scn(14).outro.map(l=>l.t||l);
  A.equal(out.length,15);
  A.equal(out.some(t=>t.includes('깃대에 새긴 마루')),k==='a');
  A.equal(out.some(t=>t.includes('마루 대신 윤슬')),k==='b');
  A.equal(out.includes('해준이 누나에게 돌멩이를 줬다. 그 돌을 쥔 두 손을 다시 누나의 손으로 감쌌다.'),!k);
}
D.G=before;
console.log('PASS 14화 돌멩이에 쓴 이름과 노래 세 가지');
