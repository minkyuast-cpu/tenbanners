// 네 손에 더 잘 맞아. 후보를 줄이지 않고 모든 인계 순서를 시도한 값과 실제 추천을 대조한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict');
const init=D.newSave('한가람','arc');
for (const cls of ['mag','inf','cle']) D.houseOpen(init,cls,null,3);
D.mercTidy(init); D.pSync(init);
const copy=s=>JSON.parse(JSON.stringify(s)), team=s=>s.party.map(i=>s.chars[i]);
A.deepEqual(team(init).map(c=>c.cls),['arc','mag','inf']);
const score=(c,id)=>Math.round(10*D.gearScore(D.gear(id),c));
function best(s,slot) {
  const people=team(s), bag={...s.gear};
  function tryNext(left) {
    let gain=0;
    for (const c of left) {
      const old=c[slot], base=score(c,old);
      for (const id of Object.keys(bag)) {
        const g=D.gear(id), h=D.hlOf(s,id);
        if (!bag[id] || g.slot!==slot || !D.canEquip(c,id) || (h && h.hc!==c.id)) continue;
        const d=score(c,id)-base;
        if (d<=0) continue;
        bag[id]--;
        if (old) bag[old]=(bag[old]||0)+1;
        gain=Math.max(gain,d+tryNext(left.filter(p=>p!==c)));
        if (old) bag[old]--;
        bag[id]++;
      }
    }
    return gain;
  }
  return tryNext(people);
}
function all(s) {
  const bag={...s.gear};
  for (const c of Object.values(s.chars)) for (const id of [c.w,c.a]) if (id) bag[id]=(bag[id]||0)+1;
  return bag;
}
function actual(s) {
  const sim=new D.Sim({map:Array(10).fill('..........'),mode:'scn',seed:34});
  const us=D.partySpecs(s).filter(u=>u.role==='cmd').map((u,i)=>sim.add({...u,x:i+1,y:4}));
  return us.filter(u=>u.fx && u.fx.pair && sim.paired(u)).map(u=>u.cls).sort();
}
let tested=0;
function check(s) {
  D.gearRefSave(s);
  const old=copy(s), opts=D.outfitPlans(s);
  A.deepEqual(copy(s),old,'미리 보기는 저장을 건드리지 않는다');
  A.equal(opts.length?opts[opts.length-1].gain:0,best(s,'w')+best(s,'a'));
  const rev=copy(s);rev.party.reverse();
  A.deepEqual(D.outfitPlans(rev).map(p=>p.token),opts.map(p=>p.token));
  for (const opt of opts) {
    if (!opt.count) continue;
    const r=copy(s), p=D.outfitWear(r,opt.token);
    A.ok(p); A.deepEqual(all(r),all(s)); A.deepEqual(r.lock,s.lock);
    A.deepEqual(r.chars[4],s.chars[4]);
    A.deepEqual(actual(r),p.team.filter((c,i)=>p.on[i]).map(c=>c.cls).sort());
    const changed=new Set();
    for (const c of team(r)) for (const sl of ['w','a']) {
      const before=s.chars[c.id][sl];
      if (before===c[sl]) continue;
      changed.add(c.id);
      A.ok(score(c,c[sl])>score(c,before));
    }
    A.equal(changed.size,p.count);
    const after=copy(r);
    A.equal(D.outfitWear(r,opt.token),null);
    A.deepEqual(copy(r),after);
    tested++;
  }
  return opts;
}
const s=copy(init);
s.gear={'bow.A+7':1,'staff.A+4':1};s.lock={'bow.A+7':1};
s.chars[1].w='lance.moon';s.chars[3].w='sword.sun';
const pair=check(s);
A.deepEqual(pair.map(o=>o.linked),[2,0]);
delete s.gear['staff.A+4'];
A.equal(D.outfitWear(s,pair[0].token),null);
A.equal(check(s)[0].count,0);
s.gear={'heavy.elder':1,'light.young':1};
A.equal(check(s)[0].linked,2); // 같은 사람의 무기 쪽이 먼저다.
s.chars[1].w='bow.A';s.chars[3].w='sword.A';
A.equal(check(s)[0].linked,2);
s.gear={'bow.A+7':1};s.gh={'bow.A+7':{h:[],hl:{hc:4,N:1}}};
A.equal(check(s).length,0);
s.gh['bow.A+7'].hl.hc=1;
A.equal(check(s)[0].moves[0].i,0);
let seed=3491;
const take=a=>a[(seed=(Math.imul(seed,1664525)+1013904223)>>>0)%a.length];
const weapons=['bow.A','bow.A+3','bow.A+7','staff.A','staff.A+4','sword.A','sword.grok','sword.sun','lance.moon'];
const armor=['light.A','light.A+4','heavy.A+3','robe.A','robe.A+2','heavy.elder','light.young','gi.A'];
const pool=weapons.concat(armor);
for (const id of pool) A.ok(D.gear(id));
for (let n=0;n<240;n++) {
  const x=copy(init);
  for (const c of team(x)) {
    c.L=take([1,4,9,18,45]);
    c.w=take([...weapons,null]); c.a=take([...armor,null]);
  }
  x.gear={};
  for(let i=0;i<7;i++){const id=take(pool);x.gear[id]=(x.gear[id]||0)+1;}
  check(x);
}
console.log('PASS 240 bags, '+tested+' outfits, both pairs, heirloom, stale and repeated taps');
