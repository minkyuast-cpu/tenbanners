// 가방을 거치지 않는 교환만 검사한다. 기존 장착과 짝, 후계 몫은 그대로여야 한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict'), copy=s=>JSON.parse(JSON.stringify(s));
const init=D.newSave('다온','arc');
for(const cls of ['mag','inf']) D.houseOpen(init,cls,null,3);
D.mercTidy(init);D.pSync(init);
function make(w,a=[]) {
  const s=copy(init);
  s.gear={};s.lock={};s.gh={};
  s.party.forEach((id,i)=>{const c=s.chars[id];c.w=w[i]||null;c.a=a[i]||null;});
  return s;
}
const gear=(s,k)=>s.party.map(id=>s.chars[id][k]);
const roles=(s,k)=>D.partySpecs(s).filter(u=>u.role==='cmd' && u.skills.includes(k)).map(u=>u.cls);
const w=['staff.A','sword.A','bow.A'], a=['robe.A','heavy.A','light.A'];
const s=make(w,a);
A.deepEqual(D.outfitRoutes(s),[]);
const plan=D.gearTurns(s,0,'w')[0];
A.equal(plan.rows.length,3);
A.ok(D.turnGear(s,0,'w',plan.token));
A.deepEqual(gear(s,'w'),['bow.A','staff.A','sword.A']);
A.deepEqual(gear(s,'a'),a);
A.deepEqual(s.gear,{});
const hook=['lance.A','staff.A','lance.volko'];
const t=make(hook); t.gear={'lance.volko':1};
const show=D.gearTurns(t,t.hero,'w')[0];
A.deepEqual(D.gearTurns(t,0,'w'),[],'기술을 뺏는 교환은 가방에서 권하지 않는다');
A.deepEqual(roles(t,'harpoon'),['inf']);
A.deepEqual(show.rows[0].add,['harpoon']);
A.deepEqual(show.rows[1].lost,['harpoon']);
A.ok(D.turnGear(t,t.hero,'w',show.token));
A.deepEqual(roles(t,'harpoon'),['arc']);
A.deepEqual(t.gear,{'lance.volko':1});
const past=t.gh['lance.volko'].h;
A.equal(past.length,2); A.notEqual(past[0].p,past[1].p);
const back=D.gearTurns(t,t.hero,'w')[0];
A.ok(D.turnGear(t,t.hero,'w',back.token));
A.deepEqual(gear(t,'w'),hook);
A.deepEqual(roles(t,'harpoon'),['inf']);
const v=make(w);
for(const edit of [
  s=>s.lock['bow.A']=1,
  s=>s.gh['bow.A']={hl:{hc:s.hero},h:[]},
  s=>s.chars[s.party[1]].vac=true,
  s=>s.chars[s.party[1]].w=null,
  s=>s.chars[s.hero].w='staff.A+1',
  s=>s.party.pop(),
  s=>s.party[2]=s.party[0],
  s=>s.mercs.find(m=>m.o===s.party[1]&&m.h).pid=9999
]) {
  const r=copy(v),token=D.gearTurns(r,0,'w')[0].token;
  edit(r);const old=copy(r);
  A.equal(D.turnGear(r,0,'w',token),null);A.deepEqual(copy(r),old);
}
A.deepEqual(D.gearTurns(make(['lance.claw','staff.A','lance.volko']),1,'w'),[]);
const pair=make(['lance.moon',null,null],['robe.A+5','light.young',null]);
A.ok(D.gearTurns(pair,1,'a').length,'짝이 없을 때는 궁병에게 막내의 가죽옷을 넘길 수 있다');
pair.chars[3].a='heavy.elder'; // 이제 법사와 보병이 짝이다. 궁병은 달의 창이 먼저여서 둘의 효과가 사라진다
A.deepEqual(D.gearTurns(pair,1,'a'),[],'짝의 상태가 달라지면 권하지 않는다');
const armor=make([],['robe.A','heavy.A','light.A']);
const pick=D.gearTurns(armor,1,'a')[0];A.ok(pick);
A.ok(D.turnGear(armor,1,'a',pick.token));
A.ok(armor.party.every(k=>D.gearFits(armor.chars[k].cls,D.gear(armor.chars[k].a))));
let count=0;
for(const slot of ['w','a']){
  const items=slot==='w'?[...w,'lance.volko','lance.A','sword.sun',null]:[...a,'heavy.elder','light.young',null];
  for(const a of items)for(const b of items)for(const c of items){
    const x=slot==='w'?make([a,b,c]):make([],[a,b,c]);
    x.gear={'staff.A':2,'light.A':1};
    const before=copy(x);
    for(const who of [0,...x.party])for(const p of D.gearTurns(x,who,slot)) {
      A.deepEqual(copy(x),before);
      const r=copy(x);
      A.ok(D.turnGear(r,who,slot,p.token)); A.deepEqual(gear(r,slot).sort(),gear(x,slot).sort()); A.deepEqual(x.gear,r.gear);
      for(const m of p.rows) {
        const ch=r.chars[m.ch];
        A.ok(D.gearFits(ch.cls,D.gear(ch[slot])));
        A.equal(ch[slot],m.id);
        if(!who) A.ok(D.gearScore(D.gear(m.old),ch)<D.gearScore(D.gear(m.id),ch) && !m.lost.length);
      }
      const after=copy(r);
      A.equal(D.turnGear(r,who,slot,p.token),null); A.deepEqual(copy(r),after);
      count++;
    }
  }
}
console.log('PASS '+count+' 교환, 작살, 내력, 잠금, 유품, 교체와 두 번 누르기');
