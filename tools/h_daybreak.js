// 해가 뜬 곳은 세대 번호가 아니라 끝까지 걸은 장의 수로 센다.
'use strict';
const D=require('./load.js')(),A=require('node:assert/strict'),copy=s=>JSON.parse(JSON.stringify(s));
const init=D.newSave('다온','arc');
D.SCENARIOS.forEach(x=>{init.cleared[x.id]=1;});
A.equal(D.egDawn(init),null);
const streets=D.LORE.gen.close.streets;
A.equal(streets.length,8);
A.equal(new Set(streets.map(x=>x.place)).size,8);
function open(s,g,r){
  Object.assign(s.eg,{gen:g,on:1,c:{},t0:s.time||0});
  s.r2={ask:g,g:0,c:{},hist:[]};
  A.ok(D.r2Pick(s,r));
}
function finish(s,last){
  const e=s.eg, sc=D.egScn(last,e.gen,s);
  D.SCENARIOS.forEach(b=>{if(b.id!==last){e.c[b.id]=1;if(s.r2.g)s.r2.c[b.id]=1;}});
  const out=D.applyClear(s,sc);
  A.ok(out.eg.done&&out.eg.fresh);
  const raw=JSON.stringify(e.dawn);
  D.applyClear(s,sc);
  A.equal(JSON.stringify(e.dawn),raw);
  return D.egDawn(s);
}
for(const r of [false,true])for(const k of ['a','b','']){
  let s=copy(init);
  for(let g=2;g<=13;g++){
    const t=streets[g-2], old=JSON.stringify(D.egDawn(s));
    open(s,g,r);
    if(k)D.CHOICE_IDS.forEach(id=>D.chSet(s,id,k));
    A.equal(JSON.stringify(D.egDawn(s)),old);
    A.ok(D.egDawnGoal(s).title.includes(t?t.place:'열 개'));
    if(t&&k){
      A.ok(!D.egDawnGoal(s).text.includes(t.hint[k]));
      s.eg.c[t.id]=1;
      A.ok(D.egDawnGoal(s).text.includes(t.hint[k]));
    }
    const sc=finish(s,r?32:1),before=JSON.stringify(s);
    A.equal(sc.prev,Math.min(g,10));
    A.equal(sc.count,Math.min(g+1,10));
    A.equal(sc.road,+r);
    A.equal(sc.lines.length,3);
    A.deepEqual(D.egCloseLines(g,s).slice(-3),sc.lines);
    A.equal(JSON.stringify(s),before);
    for(const l of sc.lines)A.ok(l.t.length<=60&&!/[{}]|단톡방/.test(l.t),l.t);
    if(t){
      A.equal(sc.title,t.place);
      A.equal(sc.lines[2].t,t[k||'none'][3]);
      A.notEqual(t.a[3],t.b[3]);
    }else A.ok(sc.lines[0].t.includes('열'));
    s=D.Save.read(JSON.stringify(s));
    A.equal(JSON.stringify(D.egDawn(s)),JSON.stringify(sc));
  }
}
// 장을 닫은 뒤 고르는 마지막 답. 고르기 직전 닫았다가 다시 켜도 한 번만 받는다.
for(const [i,t] of streets.entries()){
  let s=copy(init);
  open(s,i+2,false);
  const before=finish(s,t.id);
  A.equal(before.lines[2].t,t.none[3]);
  s=D.Save.read(JSON.stringify(s));
  const sc=D.egScn(t.id,i+2,s);
  A.ok(D.chSet(s,t.id,'b',sc));
  A.equal(D.chSet(s,t.id,'a',sc),null);
  A.equal(D.egDawn(s).lines[2].t,t.b[3]);
}
const s=copy(init);
open(s,2,true);s.eg.c[1]=1;D.lapseRestart(s);
A.equal(D.egDawn(s),null);
D.SCENARIOS.forEach(x=>{s.cleared[x.id]=1;});
open(s,3,false);
A.equal(finish(s,32).count,3);
delete s.eg.dawn;
A.equal(D.egDawn(s).count,3);
s.openedAt30=1;delete s.eg.c[30];delete s.eg.c[31];
A.equal(D.egDawn(s).count,3);
const legacy=copy(s);
A.ok(D.egStart(legacy));
A.equal(legacy.eg.dawn.n,1);
A.equal(D.egDawn(legacy).count,3);
for(const bad of [true,{}, {n:1,g:3,k:'x'}, {n:2,g:4,k:'a'}, {n:-1,g:3,k:''}, {n:10,g:3,k:''}]){
  s.eg.dawn=bad;
  D.egFix(s);
  A.ok(!s.eg.dawn);
}
const v=copy(init);
open(v,2,false);finish(v,32);
for(let g=3;g<26;g++){open(v,g,false);D.lapseRestart(v);}
D.SCENARIOS.forEach(x=>{v.cleared[x.id]=1;});
open(v,26,false);A.equal(finish(v,32).count,4);
console.log('PASS 저쪽 여덟 별 · 두 길과 세 답 · 갈림길을 맨 끝에 · 중단과 다시 걷기 · 열 별 뒤 당번 · 옛 저장');
// 마지막 물결의 복리는 적의 힘에만 적용한다. 평화의 길이가 달라도 다음 별은 하나다.
for(const w of [0,1,5,14,25]){
  const s=copy(init);
  D.standMark(s,1);D.standClose(s,{w,r:w+1});
  A.ok(Math.abs(D.standK(w+1,1)/D.standK(1,1)-Math.pow(1.12,w))<1e-8);
  A.equal(D.egDawn(s),null);
  A.equal(D.egStart(s).years,D.standPeace(w));
  D.egRunAuto(s,{keep:'none',hand:false,call:'none'});
  A.equal(finish(s,1).count,3);
  D.standMark(s,2);D.standClose(s,{w,r:w+1});
  A.equal(D.egDawn(D.Save.read(JSON.stringify(s))).count,3);
}
console.log('PASS 마지막 물결 · 평화와 별을 따로 센다');
