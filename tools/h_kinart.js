// 출생부터 계승까지. 위인의 고유기와 달리 아이는 성년 첫 출전부터 쓴다.
'use strict';
const A=require('node:assert/strict'), D=require('./load')();
const s=D.newSave('가온','inf'), h=s.chars[s.hero], spouse=D.addMerc(s,D.heroType('arc'),3,s.hero);
spouse.kn=1; D.mercTidy(s); spouse.sx=h.sx==='m'?'f':'m';
h.ps.t='guard'; spouse.t='medic';
A.ok(D.linWed(s,{c:s.hero},{m:spouse.id},{anywhere:true}));
const prob=D.linBirthP;
D.linBirthP=()=>1; s.cal.t+=D.AGE.year;
const p=s.lin.P[D.linBirthYear(s)[0].a]; D.linBirthP=prob;
const innate=p.ya.t, pair=p.kinArt.slice(), read=x=>D.Save.read(JSON.stringify(x)), copy=x=>JSON.parse(JSON.stringify(x));
A.deepEqual(pair.slice().sort(),['guard','medic']);
A.equal(D.kinArtOf(s,h.pid),null); A.equal(D.kinArtOf(s,spouse.pid),null);
const old=copy(s); delete old.lin.P[p.id].kinArt;
A.deepEqual(read(old).lin.P[p.id].kinArt,pair);
old.lin.P[p.id].kinArt=['constructor','__proto__'];
A.deepEqual(read(old).lin.P[p.id].kinArt,pair);
const legacy=copy(old);
delete legacy.lin.P[p.id].kinArt;
delete legacy.chars[s.hero].ps.t;
const recovered=read(legacy), traits=recovered.lin.P[p.id].kinArt;
A.ok(traits.includes('medic') && traits.some(t=>D.TM_KEYS.includes(t)));
A.ok(D.kinArtOf(recovered,p.id).name);
A.deepEqual(read(recovered).lin.P[p.id].kinArt,traits);
old.lin.P[p.id].hb=0; old.lin.P[p.id].ad=1;
A.equal(read(old).lin.P[p.id].kinArt,undefined);
h.ps.t=spouse.t='swift';
A.deepEqual(read(s).lin.P[p.id].kinArt,pair);
p.by=s.cal.t-16*D.AGE.year; D.ageCheck(s,'');
const child=s.mercs.find(m=>m.pid===p.id);
A.equal(child.t,innate);
const specs=()=>D.partySpecs(s).filter(u=>u.kinArt);
A.deepEqual(specs().map(x=>x.mid),[child.id]);
const spec=specs()[0];
A.deepEqual(D.partyMercSpec(s,h,child).kinArt,spec.kinArt);
A.equal(D.mercSpec(h,child).kinArt,undefined);
A.ok(D.linHandOver(s,child.id));
A.deepEqual(D.partyCmdSpec(s,h,h.ps).kinArt,spec.kinArt);
A.equal(D.cmdSpec(h,true,h.ps).kinArt,undefined);
A.equal(h.pid,p.id); A.deepEqual(specs().map(x=>x.role),['cmd']);
A.deepEqual(D.partySpecs(read(s)).filter(x=>x.kinArt).map(x=>x.kinArt),[spec.kinArt]);
function setup(g,L=1,attrs={}) {
  const sim=new D.Sim({map:Array(13).fill('.............'),mode:'scn',seed:7});
  Object.assign(sim,attrs);
  const body={hp:30000,mhp:100000,atk:100,mag:100,def:10,res:10,spd:10,gauge:55,dtype:'phys',mt:'foot',rng:[1,4],L};
  const u=sim.add({...spec,...body,x:5,y:5,kinArt:g,twin:true});
  const a=sim.add({...body,x:4,y:5,id:'a',role:'cmd',side:'ally',hp:18000});
  const v=sim.add({...body,x:6,y:5,role:'mob',side:'enemy',id:'v',hp:g.when==='high'?100000:37000});
  v.aggro=true;sim.combat=true;sim.t=5;sim.drain();
  const swing=()=>{u.gauge=100;sim.attack(u,v);};
  const events=()=>sim.drain().filter(e=>e.kinArt);
  return {sim,u,a,v,swing,events};
}
const names=new Set();
for(const x of Object.keys(D.TRAITS))for(const y of Object.keys(D.TRAITS)){
  p.kinArt=[x,y]; const g=D.kinArtOf(s,p.id), info=D.kinInfo(g,1);
  A.ok(info.when&&info.aim&&info.effect); names.add(info.name);
  const {sim,u,a,v,swing,events}=setup(g);
  u._stT=4;
  if(['guard','aid','arrow'].includes(g.when))sim.hurt(a,2,v);
  else if(['risk','hurt'].includes(g.when))sim.hurt(u,2,v);
  else swing();
  A.deepEqual(events().map(e=>e.kinArt.name),[g.name],x+' '+y);
  A.equal(u._second.ready,17);
  for(let j=0;j<6;j++)swing();
  A.equal(events().length,0);
}
A.equal(names.size,81);
p.kinArt=['guard','medic'];
const art=D.kinArtOf(s,p.id);
for(const [L,hits,cd] of [[1,4,12],[40,4,12],[41,3,12],[70,3,12],[71,3,9],[100,3,9]]) {
  const {u,a,sim,swing,events}=setup(art,L,{mode:'zone'});
  for(let j=1;j<hits;j++)swing();
  A.equal(events().length,0);
  const hp=a.hp; swing(); A.equal(events().length,1); A.ok(a.hp>hp);
  A.equal(u._second.ready,sim.t+cd);
  sim.t+=cd; sim.hurt(a,2,sim.byId.v); A.equal(events().length,1);
}
for(const mode of [{vs:true},{mode:'town'},{expRound:1},{result:'ko'}]){
  const {sim,swing,events,u,a,v}=setup(art,100,mode);
  sim.hurt(a,2,v); for(let j=0;j<5;j++)swing();
  A.equal(events().length,0); A.equal(u._second,undefined);
}
console.log('PASS 출생 · 이전 저장 · 성년 · 계승 · 부모 81조합 · 성장 · 재사용 · 전투 경계');
