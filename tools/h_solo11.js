// 7.4.0 11단은 언제나 혼자 나간다: 맹주 11단 · 가주 11단 · 여럿 · 쉬게 하면 앞의 출전 · 옛 저장 · 경험치 · 주간 도전
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
function mk(){const s=D.newSave('첫걸음','inf');D.houseOpenN(s,10);D.charList(s).forEach((c,i)=>{const b=c.id===s.hero?c.ps:D.bearer(s,c);if(!b)return;b.L=100-i;b.fz=1;c.L=b.L;});D.pSync(s);D.sortieFix(s);D.partySync(s);return s;}
const CL=['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha'];
function asc(s,id){const c=s.chars[id],b=+id===+s.hero?c.ps:D.bearer(s,c),k=CL.indexOf(c.cls);b.tz=1;b.fz=1;b.tk=D.ascKey([c.cls,CL[(k+3)%10],CL[(k+7)%10]]);b.L=103;D.pSync(s);return s;}
const sync=s=>D.partySync(s).slice(), rt=s=>D.fixSave(JSON.parse(JSON.stringify(s)));
let s=mk();A.equal(sync(s).length,3);const three=sync(s),others=D.charList(s).map(c=>c.id).filter(i=>i!==s.hero);
// 맹주가 11단
asc(s,s.hero);A.deepEqual(sync(s),[s.hero]);A.equal(D.partySpecs(s).length,1);A.equal(D.sortieToggle(s,others[0]).ok,false);A.deepEqual(sync(s),[s.hero]);
A.deepEqual(D.wkIds(s).length,3);A.equal(D.wkIds(s)[0],s.hero);A.deepEqual(sync(rt(s)),[s.hero]);
let p=D.persons(s);A.equal(p.filter(x=>x.dep).length,1);
// 다른 가주가 11단: 저절로는 나가지 않고, 고르면 혼자, 쉬게 하면 앞의 셋
s=mk();const rest=others.filter(i=>three.indexOf(i)<0),X=rest[0],Y=rest[1];asc(s,X);A.deepEqual(sync(s),three);
let r=D.sortieToggle(s,X);A.ok(r.ok&&r.solo);A.deepEqual(sync(s),[X]);A.equal(D.partySpecs(s).length,1);A.deepEqual(sync(rt(s)),[X]);
r=D.sortieToggle(s,X);A.ok(r.ok);A.deepEqual(sync(s),three);
D.sortieToggle(s,X);r=D.sortieToggle(s,s.hero);A.ok(r.ok);A.deepEqual(sync(s),three);
D.sortieToggle(s,X);r=D.sortieToggle(s,rest[2]);A.ok(r.ok);A.deepEqual(new Set(sync(s)),new Set([s.hero,rest[2]]));
// 빈자리를 둔 출전도 그대로 돌아온다
s=mk();asc(s,X);D.sortieToggle(s,three[1]);const two=sync(s);A.equal(two.length,2);D.sortieToggle(s,X);A.deepEqual(sync(s),[X]);D.sortieToggle(s,X);A.deepEqual(sync(s),two);
// 11단이 여럿인 옛 저장: 한 명만 나가고 사람은 그대로
s=mk();asc(s,three[1]);asc(s,three[2]);const n=D.charList(s).length,g=JSON.stringify(D.persons(s).map(q=>q.who.id||0));A.equal(sync(s).length,1);A.ok([three[1],three[2]].includes(s.party[0]));A.equal(D.charList(s).length,n);A.equal(JSON.stringify(D.persons(s).map(q=>q.who.id||0)),g);
const first=s.party[0],second=three[1]===first?three[2]:three[1];r=D.sortieToggle(s,second);A.ok(r.solo);A.deepEqual(sync(s),[second]);D.sortieToggle(s,second);A.ok(sync(s).includes(s.hero)&&!sync(s).includes(first)&&!sync(s).includes(second));A.equal(s.party.length,3);
// 출전한 11단이 쓰러지면 맹주가 다시 나선다
D.sortieToggle(s,first);s.chars[first].down=true;A.ok(sync(s).includes(s.hero));
// 쉬는 맹주도 쉬는 몫의 경험치
s=mk();asc(s,X);D.sortieToggle(s,X);s.chars[s.hero].ps.L=50;s.chars[s.hero].L=50;D.pSync(s);const h=s.chars[s.hero].ps,l0=h.L+(h.exp||0)/1e6;D.gainExp(s,5000,100);A.ok(h.L+(h.exp||0)/1e6>l0);
// 초월해도 대표의 10단 기술은 모두 남는다 (병과 열)
for(const cls of CL){const s=D.newSave('a',cls);D.houseOpenN(s,10);D.charList(s).forEach(c=>{const b=c.id===s.hero?c.ps:D.bearer(s,c);b.L=100;b.fz=1;c.L=100;});D.pSync(s);const h=s.chars[s.hero],was=D.cmdSpec(h,true,h.ps).skills.slice();A.ok(D.ascend(s,D.ascCands(s).slice(0,3).map(c=>c.key)));const u=D.cmdSpec(h,true,h.ps);A.ok(was.every(k=>u.skills.includes(k)),cls);A.equal(u.skills.length,was.length+4);A.equal(u.skills[0],D.ASC[h.tk].sk);const r=D.arenaChampRow('u1',D.arenaChampSnap(s));A.equal(r.skills.length,u.skills.length,cls+' 전당');}
console.log('PASS 11단은 혼자 나간다');
