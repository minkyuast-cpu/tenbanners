// node tools/h_skycentury.js — 저장을 닫아 버린 즉위식과 이전 세대에서 온 늦은 응답.
'use strict';
const A=require('node:assert/strict'),D=require('./load')(),F=D.skyField;
function duel(s) {
  const z=D.buildZone('starfall'),m=new D.Sim({mode:'zone',seed:123,map:z.rows,inv:s.items});
  const me=m.add({...D.partySpecs(s)[0],x:76,y:28});
  m.leader=m.heroId=me.id;D.fieldEnter(m,z,s);
  A(F.start(m));A(m.sky.engaged);
  m.kill(m.sky.u,me);
  return m;
}
for (const n of [1,2,3]) {
  const s=D.newSave('솔바람','inf'),h=s.chars[s.hero];
  D.houseOpenN(s,n===1?2:10);
  h.L=h.ps.L=110; h.ps.fz=h.ps.tz=1;h.ps.tk=D.ascKey(['inf','cav','mag']);
  D.stdGear(h,11);h.w+='+15';h.a+='+15';D.pSync(s);D.partySync(s);
  if(n>=2)for(let i=1;i<=32;i++)s.cleared[i]=1;
  if(n===3){D.egFix(s);s.eg.on=1;s.eg.gen=3;s.eg.c={1:1,2:1};}
  const g=D.egGen(s),year=D.calNow(s).yr,opened=D.egOn(s);
  A.equal(F.century(s),null);
  duel(s);
  A.equal(s.skyEnding.hero.name,'솔바람'); A.equal(s.skyEnding.g,g);
  const restore=D.Save.read(JSON.stringify(s)),before=JSON.stringify(restore);
  A.equal(restore.skyEnding.gen,2);
  const out=F.century(restore);
  A.equal(JSON.stringify(restore),before,'맺음 전의 저장은 그대로 둔다');
  A(out);
  const q=D.Save.read(JSON.stringify(out));
  A.equal(D.calNow(q).yr,year+100);
  A.equal(D.egGen(q),g+1); A.equal(D.egOn(q),opened);
  A.equal(q.eg.roll.at(-1).y,100);A.equal(q.eg.throne.g,g);
  A.equal(q.eg.throne.name,'솔바람');A.equal(q.skyLocal.hero.name,'솔바람');
  A.equal(q.five.book.filter(v=>v.g===g).length,1);
  A.equal(q.chars[q.hero].L,1); A(D.partySpecs(q).length);
  for(const key of [h.w,h.a]) A.equal(q.gear[key],(s.gear[key]||0)+1,'전대의 장비가 가방으로 한 번만 돌아온다');
  A.equal(q.zone,q.town);A(!q.skyEnding && !D.egPassOn(q));
  A.equal(F.century(q),null);
  q.skyEnding=s.skyEnding; A.equal(F.century(q),null,'지난 대의 결과로 두 대가 지나지 않는다');
  console.log('PASS',n,g,'→',D.egGen(q),year,'→',D.calNow(q).yr);
}
