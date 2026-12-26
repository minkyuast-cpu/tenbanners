// 7.3.3 가방 60점 · 가득 차면 가장 나쁜 것을 판다 · 유니크 30점으로 전설 1점
'use strict';
const D=require('./load')(), A=require('node:assert/strict');
const fresh=()=>{const s=D.newSave('첫걸음','inf');s.gear={};s.lock={};s.lootGot={};s.gh=s.gh||{};return s;};
const total=s=>Object.values(s.gear).reduce((a,b)=>a+b,0);
A.equal(D.DROP.bag,60);A.equal(D.DROP.plain.bag,60);
function one(s,r){for(let i=0;i<20000;i++){const id=D.rollGear({L:30,grade:3,save:s},r),x=D.gear(id);if(x.grade===4&&!x.hi&&!x.enh&&!D.lootBetter(s,x))return id;}A.fail('no roll');}
function uniq(s,n,seed){const r=D.rng(seed||7);for(let k=0;k<n;k++){const id=one(s,r);s.gear[id]=(s.gear[id]||0)+1;}}
const sc=x=>D.gearScore(D.gear(x));let sold=0,out=0;
// 가득 찬 가방: 언제나 가장 나쁜 하나가 나가고 돈은 그만큼
for(let q=0;q<60;q++){
  const s=fresh();uniq(s,60,100+q);const id=one(s,D.rng(900+q)),first=Object.keys(s.gear)[0];
  s.lock[first]=1;const was=Object.assign({},s.gear),g0=s.gold,lo=Math.min(...D.lootSpare(s,4).map(sc)),d=D.lootPut(s,id);
  A.equal(total(s),60);A.ok(s.gear[first]>=was[first]);
  if(d.sold){sold++;A.ok(sc(id)<=lo);A.equal(s.gold-g0,d.sold);A.deepEqual(s.gear,was);}
  else{out++;A.equal(sc(d.out.id),lo);A.ok(sc(id)>lo);A.equal(s.gold-g0,d.out.sold);A.ok(s.gear[id]>0);}
}
A.ok(out>0);
// 지킬 것만 가득하면 새것을 판다
{const s=fresh();uniq(s,60,5);Object.keys(s.gear).forEach(k=>s.lock[k]=1);const was=JSON.stringify(s.gear);A.ok(D.lootPut(s,one(s,D.rng(3))).sold>0);A.equal(JSON.stringify(s.gear),was);}
// 잠근 적이 없는 저장(lock 칸이 없다)에서도 가방이 열린다
{const s=fresh();uniq(s,5,8);delete s.lock;delete s.lootGot;A.equal(D.uniqPlan(s).all,5);A.ok(/5 \/ 30/.test(D.uniqEntry(s)));}
// 서른 점
{
  const s=fresh();uniq(s,29,11);let raw=JSON.stringify(s);A.equal(D.uniqDraw(s,()=>0),null);A.equal(JSON.stringify(s),raw);
  uniq(s,6,12);const lock=D.lootSpare(s,4)[0];s.lock[lock]=1;const nl=s.gear[lock];A.equal(D.uniqPlan(s).all,35-nl);
  raw=JSON.stringify(s);A.equal(D.uniqDraw(s,()=>0,()=>false),null);A.equal(JSON.stringify(s),raw);
  A.throws(()=>D.uniqDraw(s,()=>0,()=>{throw Error('x');}));A.equal(JSON.stringify(s),raw);
  const p=D.uniqPlan(s);A.ok(p.ok);
  const won=D.uniqDraw(s,()=>0.4,()=>true),g=D.gear(won);
  A.ok(g.grade===5&&!s.lock[won]&&s.gear[won]===1&&s.gh[won].at==='유니크 제물');A.equal(s.gear[lock],nl);A.equal(total(s),6);
  A.equal(D.legDex(s).find(x=>x.id===won).kind,'zone');A.ok(!p.use.some(x=>x.id===lock));
}
// 아직 없는 것부터, 끝까지 모으면 모두 가진다
{const s=fresh(),got=new Set(),n=D.legDex(s).filter(x=>x.kind==='zone').length;for(let i=0;i<n;i++){uniq(s,30,50+i);got.add(D.uniqDraw(s,D.rng(i)));}A.equal(got.size,n);uniq(s,30,999);A.ok(D.uniqDraw(s,()=>0));}
console.log('PASS 가방 60점 · 새것 판매 '+sold+' · 가방 것 판매 '+out+' · 유니크 30점');
