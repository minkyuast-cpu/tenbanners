// 기술 차림의 안내와 실제로 장착한 동료들의 출전 사양을 대조한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
const copy=x=>JSON.parse(JSON.stringify(x));
const hook='lance.volko', claw='lance.claw', sword='sword.A';
const init=D.newSave('한가람','inf');
function bag(w,items) {
  const s=copy(init);
  s.chars[s.hero].w=w;s.gear=Object.fromEntries(items.map(id=>[id,1]));
  return s;
}
function stock(s) {
  const v={...s.gear};
  for(const c of Object.values(s.chars))for(const id of [c.w,c.a])if(id)v[id]=(v[id]||0)+1;
  return v;
}
function actual(s,id) {
  const c=s.chars[id],hero=id===s.hero;
  D.gearRefSave(s);
  const u=D.cmdSpec(c,hero,hero?c.ps:D.bearer(s,c,true));
  return {u,sealed:!!u.fx?.seal,skills:u.skills.filter(k=>D.SKILLS[k] && D.skMp(D.SKILLS[k])<=u.mmp)};
}
function check(s){
  const before=copy(s),plans=D.outfitRoutes(s),old=D.outfitPlans(s);
  A.deepEqual(copy(s),before);
  A.deepEqual(plans.filter(p=>!p.tech).map(p=>p.token),old.map(p=>p.token));
  A.ok(plans.length<=2);
  A.equal(new Set(plans.map(p=>JSON.stringify(p.moves))).size,plans.length);
  for(const p of plans.filter(p=>p.count)){
    const z=copy(s);
    A.ok(D.outfitWear(z,p.token));
    A.deepEqual(stock(z),stock(s));A.deepEqual(z.lock,s.lock);
    const once=copy(z);
    A.equal(D.outfitWear(z,p.token),null);A.deepEqual(z,once);
    for(const [i,c] of p.team.entries()){
      const a=actual(s,c.id),b=actual(z,c.id),r=p.changes.find(q=>q.i===i);
      const gain=b.skills.filter(k=>!a.skills.includes(k)),loss=a.skills.filter(k=>!b.skills.includes(k));
      if(p.tech && !a.sealed){A.ok(!b.sealed);A.deepEqual(loss,[]);}
      if(!r){A.equal(a.sealed,b.sealed);if(!b.sealed){A.deepEqual(gain,[]);A.deepEqual(loss,[]);}continue;}
      A.equal(r.seal,b.sealed);A.equal(r.open,a.sealed && !b.sealed);
      A.deepEqual(r.add,b.sealed?[]:gain);A.deepEqual(r.lost,b.sealed||a.sealed?[]:loss);
      A.equal(r.from,Math.round(a.u[r.stat]));A.equal(r.to,Math.round(b.u[r.stat]));
      if(r.seal)A.equal(r.saving,D.gearFits(c.cls,D.gear(claw))?35:17.5);
    }
  }
  return plans;
}
let s=bag(sword,[hook,claw]);s.lock={[hook]:1};
const [art,bite]=check(s);
A.ok(art.tech);A.deepEqual(art.changes[0].add,['harpoon']);A.ok(bite.changes[0].seal);
delete s.gear[hook];A.equal(D.outfitWear(s,art.token),null);A.equal(s.chars[s.hero].w,sword);
s=bag(sword,[hook,claw]);
const held=D.gbHeld;
try {
  D.gbHeld=()=>({[hook]:1});
  A.equal(D.outfitWear(s,art.token),null);A.equal(s.gear[hook],1);
  A.equal(D.outfitRoutes(s).length,1);
} finally { D.gbHeld=held; }
s.gh={[hook]:{h:[],hl:{hc:4,N:1}}};A.equal(check(s).length,1);
const back=check(bag(claw,[hook]))[0].changes[0];
A.ok(back.open && back.to<back.from);A.deepEqual(back.add,['harpoon']);
A.equal(check(bag(claw,[])).length,0);
A.deepEqual(check(bag(sword,[hook+'+3',claw]))[0].changes[0].add,['harpoon']);
A.ok(check(bag(hook,['sword.A+7'])).some(p=>p.changes.some(r=>r.lost.includes('harpoon'))));
let seed=5641;
const pick=a=>a[(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%a.length];
const weapons=[sword,claw,hook,'sword.sun','lance.moon','wand.king','wand.morga','bow.A+7','staff.A'];
const armor=['robe.ilva','light.young','heavy.elder','heavy.A','robe.A+4'];
for(const id of [...weapons,...armor])A.ok(D.gear(id));
for(const cls of ['inf','cav','fly','mar','pike','arc','cle','mon','mag','sha']){
  const base=D.newSave('한가람',cls);
  for(const k of ['mag','pike','arc'])if(k!==cls)D.houseOpen(base,k,null,3);
  D.mercTidy(base);D.pSync(base);
  for(let i=0;i<10;i++){
    const z=copy(base);z.gear={[hook]:1,[claw]:1,[pick(weapons)]:1,[pick(armor)]:1};
    for(const id of z.party){
      const c=z.chars[id];c.w=pick([...weapons,null]);c.a=pick([...armor,null]);
    }
    check(z);
  }
}
console.log('PASS 기술 차림, 봉인과 해제, 후계 몫, 중복 장착, 열 병과 100개 편성');
