// 같은 장비를 수십 번 갈아입어도 장비, 잠금, 내력, 다른 사람 몫이 보존되는가.
'use strict';
const assert = require('node:assert/strict'), D = require('./load')();
const old='sword.A~hex', blade='sword.B+5', coat='heavy.B+4';
function setup(reverse=false) {
  const s=D.newSave('가람','inf'),h=s.chars[s.hero];
  for (let i=1;i<=30;i++) s.cleared[i]=1;
  Object.assign(s.eg,{gen:2,on:1,c:{}}); s.r2={ask:2,g:0,c:{},hist:[]};
  assert(D.r2Pick(s,reverse));
  h.w=old; h.a=null; D.hlMake(s,h,{n:'가람'}); D.unequip(s,h,'w');
  s.gear={[old]:1,[blade]:1,[coat]:1,'bow.B+12':1};
  const sc=D.nextScn(s);
  return {s,h,sc};
}
function stock(s) {
  const bag={...s.gear};
  for (const h of D.charList(s)) for (const id of [h.w,h.a]) if (id) bag[id]=(bag[id]||0)+1;
  return JSON.parse(JSON.stringify([bag,s.lock,s.gh[old].hl,s.tickets,s.gold,s.items]));
}
for (const reverse of [false,true]) for (const choice of [0,1]) {
  const {s,h,sc}=setup(reverse), before=stock(s), json=JSON.stringify(s);
  assert.equal(!!sc.r2,reverse);
  assert(!D.homeKits(s,D.scn(1)));
  assert(!D.homeKits(s,{...sc,gen:3}));
  assert(!D.homeKits(s,{...sc,pit:1}));
  const p=D.homeKits(s,sc);
  assert.equal(JSON.stringify(s),json);
  assert.deepEqual(p.kits,[{w:old,a:coat},{w:blade,a:coat}]);
  for (let j=0;j<21;j++) {
    const i=(j+choice)%2;
    assert(D.homeWear(s,sc,p,i));
    assert(!D.homeWear(s,sc,p,i));
    const u=D.partySpecs(s)[0];
    assert.equal(u.skills.includes('slow'),i===0);
    assert.equal(u.fx.firstHit>0,i===1);
    assert.deepEqual(stock(s),before);
    assert(!D.homeKits(s,sc));
  }
  const o=D.applyClear(s,sc);
  D.homeWin(s,o);
  const key=choice ? 'bag' : 'knot';
  assert.equal(s.eg.table,key);
  D.unequip(s,h,'w'); assert(D.equip(s,h,choice ? old : blade));
  D.homeWin(s,D.applyClear(s,sc));
  assert.equal(s.eg.table,key);
  D.unequip(s,h,'a'); assert(!D.homeKits(s,sc));
  for(let n=2;n<=30;n++) D.applyClear(s,D.nextScn(s));
  const t=D.Save.read(JSON.stringify(s));
  assert.equal(t.eg.table,key);
  for (const n of [1,20,30]) {
    const ch=D.springChapter(t,n), text=JSON.stringify(ch);
    assert(text.includes(choice ? ['보자기','네 걸음','앉혀서'][[1,20,30].indexOf(n)] : ['빨간 끈','나란히','같이 먹어'][[1,20,30].indexOf(n)]));
    const copy=D.Save.read(JSON.stringify(t)); copy.eg.table={}; D.egFix(copy);
    assert(!copy.eg.table); assert.equal(ch.lines.length,D.springChapter(copy,n).lines.length);
  }
  D.egStart(t); assert(!t.eg.table); console.log('확인',reverse ? '두 번째 길' : '아는 길',sc.id,key);
}
{
  const {s,sc,h}=setup(),p=D.homeKits(s,sc);
  s.gear[coat]=0; assert(!D.homeWear(s,sc,p,0)); assert(!h.w);
  s.gear[coat]=1; h.pid++; assert(!D.homeWear(s,sc,p,1)); h.pid--;
  h.w='sword.A'; assert(!D.homeWear(s,sc,p,0));
  assert(D.homeWear(s,sc,D.homeKits(s,sc),0)); assert.equal(h.w,'sword.A');
}
{
  const {s,h,sc}=setup(); s.gh[old].hl.hc++;
  assert.deepEqual(D.homeKits(s,sc).kits,[{w:blade,a:coat}]);
  delete s.gh[old]; assert.equal(D.homeKits(s,sc).kits.length,2);
  const f=D.gbHeld; D.gbHeld=()=>({[coat]:1,[old]:1});
  assert.deepEqual(D.homeKits(s,sc).kits,[{w:blade}]); D.gbHeld=f;
  h.a=coat; h.w=blade; assert(!D.homeKits(s,sc)); h.a=null; h.w=null;
  s.eg.pass={}; assert(!D.homeKits(s,sc));
}
{
  const {s,h,sc}=setup();
  h.a='heavy.A'; D.hlMake(s,h,{n:'산들'}); h.w='sword.A';
  D.unequip(s,h,'a');
  const p=D.homeKits(s,sc);
  assert.deepEqual(p.kits,[{a:'heavy.A'},{a:coat}]);
  assert(D.homeWear(s,sc,p,0)); assert.equal(h.w,'sword.A');
  assert.equal(D.hlBonus(s,h).def,D.HL.step);
  assert(D.homeWear(s,sc,p,1)); assert.equal(h.w,'sword.A');
  assert.equal(s.gear['heavy.A'],1);
}
console.log('PASS homeward');
