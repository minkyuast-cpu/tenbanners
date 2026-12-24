// node tools/h_sluice.js — 옛 맺음의 기록, 새 두 판과 다음 세대.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const old=n=>{
  const s=D.newSave('가람','inf');
  s.v=14;s.ver='5.56.0';s.founder='새봄';
  for(let id=1;id<=n;id++)s.cleared[id]=1;
  return s;
};
const read=s=>D.Save.read(JSON.stringify(s));
const pit=old(0);pit.pitBest=80;delete pit.pitG;
A.equal(read(pit).pitBest,80);A.equal(read(read(pit)).pitBest,80);
A.equal(read({...pit,ver:'5.2.0'}).pitBest,D.pitOldToNew(80));
const fresh=D.newSave('가람','inf');fresh.pitBest=2;A.equal(read(fresh).pitBest,2);
const top=old(30);
top.stars={30:3};top.bestTenths={30:714};top.starPaid=3;
top.msn={k:D.cycKey(top),ok:{30:1},a:{30:2}};
top.tac={n:{30:4},bw:0};
top.runs={n:1,best:30,bc:30,hist:[{top:30,c:30,y:1}]};
top.film={v:1,bk:[{sid:30,g:1,b:'herald',n:'새봄'}],g:{1:{g:1,sc:[
  {k:'rise'},{k:'boss',x:{sid:29}},{k:'boss',x:{sid:30}}
]}}};
const s=read(top);
A.equal(s.film.bk[0].sid,32);A.equal(s.film.g[1].sc[1].x.sid,29);A.equal(s.film.g[1].sc[2].x.sid,32);
A.equal(s.v,15);A.ok(D.egOn(s));A.ok(D.egCanStart(s).ok);
A.equal(s.founder,'새봄');A.equal(s.cleared[32],1);
A.equal(s.stars[32],3);A.equal(s.starPaid,3);
A.equal(s.bestTenths[32],714);A.equal(s.tac.n[32],4);
A.equal(s.msn.ok[32],1);A.equal(s.msn.a[32],2);
A.equal(s.runs.best,32);A.equal(s.runs.hist[0].top,32);A.equal(s.runs.hist[0].c,30);
A.equal(D.starsTotal(s),32);
for(const n of [30,31]){
  A.equal(s.cleared[n],undefined);A.equal(s.stars[n],undefined);
  A.equal(s.bestTenths[n],undefined);A.equal(s.msn.ok[n],undefined);
  A.equal(D.nextScn(s).id,n);
  const out=D.applyClear(s,D.scn(n));A.ok(out.first);A.ok(!out.ending);
}
A.equal(D.nextScn(s),null);A.equal(read(s).bestTenths[32],714);A.equal(read(s).stars[32],3);
const partial=old(18);partial.cleared[30]=1;A.ok(!D.egOn(read(partial)));
const p=old(29);p.pin={id:30,k:'first'};
const before=read(p);A.equal(before.pin.id,32);A.equal(D.nextScn(before).id,30);
A.equal(D.nextScn(read({...before,cleared:{...before.cleared,30:1}})).id,31);
for(const n of [30,31,32]){
  const sc=D.scn(n);A.equal(D.nextScn(before).id,n);
  const built=D.buildScenario(sc,3,'inf'),boss=built.units.find(x=>x.role==='boss');
  A.equal(built.h,n===32?20:36);A.equal(sc.boss,['sluice','chime','herald'][n-30]);
  A.ok(boss);A.ok(boss.skills.includes(['b_sluice','b_chime','b_cross'][n-30]));
  if(n!==32){
    const sim=new D.Sim({map:built.map,units:[boss],mode:'scn',seed:19});
    const caster=sim.units[0], skill=n===30?'b_sluice':'b_chime';
    function target(x,y){
      const u=sim.add({...D.partySpecs(D.newSave('가람','inf'))[0],id:'p'+x,x,y});
      u.hp=u.mhp=1e7;u.gauge=90;
      return u;
    }
    const center=target(6,6),diag=target(7,7);
    sim.resolve(caster,skill,sim.areaTiles(caster,D.SKILLS[skill],6,6));
    A.ok(center.hp<center.mhp);
    if(n===30){
      A.equal(center.y,4);A.equal(diag.y,5);A.equal(center.gauge,90);
      D.gapStart(sim,sc);A.equal(sim.gap.bands.length,2);
    }else{
      A.equal(center.gauge,60);A.equal(diag.gauge,90);A.equal(diag.hp,diag.mhp);
    }
  }
  D.applyClear(before,sc);A.equal(D.egOn(before),n===32);
}
A.ok(D.egCanStart(before).ok);
const finished=old(30);finished.eg={gen:2,on:0,c:{...finished.cleared}};
finished.seen.gen2_30=1;const migrated=read(finished);A.ok(D.springChapter(migrated,32));
A.equal(migrated.seen.gen2_32,1);A.equal(migrated.seen.gen2_30,undefined);
const later=old(30);later.eg={gen:2,on:1,c:{1:1,30:1},bestTenths:{30:123}};
later.r2={g:2,c:{1:1,30:1}};
const b=read(later);A.ok(D.egActive(b));A.equal(D.egDone(b),2);
A.equal(b.eg.bestTenths[32],123);A.equal(b.r2.c[32],1);
A.equal(D.R2.order.length,32);A.equal(new Set(D.R2.order).size,32);
A.equal(D.R2.order.at(-1),32);
A.deepEqual(D.ZONES.end.gates.flatMap(g=>g.ids),[27,28,29,30,31,32]);
A.equal(D.starsMax(),96);
console.log('PASS 14→15 · 엔딩 전후, 순서 변경, 별·기록·작전·훈수, 두 번째 길, 두 보스와 32화');
