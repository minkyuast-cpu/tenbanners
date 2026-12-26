// 새 저장과 기존 장비, 이미 잠근 전설과 유품, 수량 및 잘못된 거래, 도감 이력.
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const fresh=()=>D.newSave('첫걸음','inf'), s=fresh();
A.equal(s.tickets,0);
for (const min of [0,16,32]) {
  const x=fresh(); D.grantReturnee(x,{cleared:min,from:'1'},false); A.equal(x.tickets,0);
}
const who=s.chars[s.hero], original=[who.w,who.a];
A.ok(original.every(Boolean));
let n=0;
for(const cls of D.closedCls(s).slice()) {
  const w=Object.values(D.WI).find(w=>w.cls===cls);
  if (!w) continue;
  const r=D.recruitHero(s,null,{wi:w.id});
  if(!r||r.role!=='open') continue;
  A.ok(!r.ch.w&&!r.ch.a); n++;
}
A.ok(n>=5); A.deepEqual([who.w,who.a],original); A.deepEqual(Object.keys(s.gear),[]);
const dx=D.legDex(s),zone=dx.filter(x=>x.kind==='zone'), by=sl=>zone.filter(x=>D.gear(x.id).slot===sl).map(x=>x.id);
const [a,b,c]=by('w'), [p,q,l]=by('a');
function put(s,id,n=1){while(n--)D.lootPut(s,id,{at:'마을'});}
const triple=id=>[id,id,id], at=()=>0;
function no(s,ids,allow=[],rng=at,write) {
  const raw=JSON.stringify(s); A.equal(D.recast(s,ids,allow,rng,write),null); A.equal(JSON.stringify(s),raw);
}
put(s,a,3);put(s,p,2);put(s,b+'+3');put(s,q);
A.deepEqual(s.lock,{});s.lock[a]=1;
no(s,[a,a]); no(s,triple(p),[p]); no(s,triple(a)); no(s,[a,p,'__proto__'],[a,p]); no(s,[a,a,''],[a]);
no(s,[a,a,original[0]],[a,original[0]]); no(s,Array(3),[a]); no(s,triple(a),[a],()=>1);
s.gh[q].hl={n:'이름'}; no(s,[a,a,q],[a,q]);
no(s,triple(a),[a],at,()=>false);
const mixed=D.recastPlan(s,[a,b+'+3',p],[a,b+'+3',p]);
A.ok(mixed.strong && !mixed.slot && mixed.pool.includes(l) && mixed.pool.includes(c));
A.ok(!mixed.pool.includes(a)&&!mixed.pool.includes(b)&&!mixed.pool.includes(p)&&!mixed.pool.includes(q));
who.w=a;const win=D.recast(s,triple(a),[a],at);
A.ok(win&&win!==a&&D.gear(win).slot==='w'&&!s.lock[win]&&s.gh[win].at==='전설 제물');
A.ok(!s.gear[a]&&who.w===a&&s.gh[a]);no(s,triple(a),[a]);
const z=fresh();for(const id of [p,q,l])put(z,id);
const armor=D.recast(z,[p,q,l],[p,q,l],at);
A.ok(by('a').includes(armor)&&![p,q,l].includes(armor)&&!z.gh[p]&&D.legFound(z,p)===1);
z.offered.push(null,p,'bad');D.lootFix(z);A.equal(z.offered.length,3);
const all=fresh();zone.forEach(x=>put(all,x.id));put(all,a,3);all.lock[a]=1;
const alt=D.recast(all,triple(a),[a],at);
A.ok(alt!==a&&D.gear(alt).slot==='w'&&all.gear[alt]===2&&all.gear[a]===1&&all.lock[a]);
console.log('PASS',n,'new classes,',zone.length,'field legends, locks, heirs, stacks, duplicates, full collection and write rollback');

// 모집은 모든 위인이 빈손으로 오고, 같은 사람이 다시 올 때는 직접 입혀 둔 장비가 남아야 한다.
const heroes=Object.values(D.WI);
for (const w of heroes) {
  const v=D.newSave('한결',w.cls==='inf'?'mag':'inf'), r=D.recruitHero(v,null,{wi:w.id});
  A.equal(r.wi.id,w.id); A.equal(r.role,'open');
  A.ok(!r.ch.w&&!r.ch.a&&!Object.keys(v.gear).length,w.id);
  r.ch.w='sword.A+3'; r.ch.a='heavy.A+3';
  A.equal(D.recruitHero(v,null,{wi:w.id}).wi.k,'up');
  A.ok(r.ch.w==='sword.A+3'&&r.ch.a==='heavy.A+3'&&!Object.keys(v.gear).length,w.id);
}
// 강화된 전설도 같은 이름의 원본으로 돌아오지 않는다. 보스와 시나리오 전용 보상은 결과에서 제외한다.
for (const x of dx) {
  const v=fresh(), id=x.id+'+6'; put(v,id,3); A.ok(!v.lock[id]); v.lock[id]=1;
  no(v,triple(id));
  const out=D.recast(v,triple(id),[id],()=>.4);
  A.ok(out&&out!==x.id&&D.gear(out).slot===D.gear(x.id).slot&&zone.some(y=>y.id===out),x.id);
  A.ok(v.gear[out]===1&&!v.gear[id]&&!v.lock[out]&&D.legFound(v,x.id)===1);
}
console.log('PASS',heroes.length,'recruits and awakenings,',dx.length,'enhanced legend triples');
