// 네 걸음 안의 단순 경로를 모두 세어 실제 비키기의 거리, 비용, 노출을 견준다.
// 같은 시각에 몇 번을 보더라도 게이지나 전투 난수가 달라지지 않아야 한다.
'use strict';
const D=require('./load.js')(), A=require('node:assert/strict'), G={},vm=require('node:vm');
const d=Object.assign({},D,{G,ui:{},View:function(){}});
vm.runInNewContext(require('node:fs').readFileSync(require.resolve('../src/sidestep.js'),'utf8'),{DS:d,document:{}});
const spec=d.partySpecs(d.newSave('한가람','arc'))[0],rand=d.rng(525), N=13;
function field(){
  const s=G.sim=new d.Sim({map:Array(N).fill('.'.repeat(N)),mode:'scn',seed:71});
  const u=s.add({...spec,x:6,y:6,auto:false,gauge:100});
  G.sel=s.leader=u.id;u.busy=0;s.combat=true;s.dz.ally[6*N+6]=1;
  function enemy(x,y,id='foe',w=1){
    const v=s.add({...spec,id,x,y,role:'mon',side:'enemy',rng:[1,1],fw:w,fh:w,hp:2000,mhp:2000});
    v.aggro=true;return v;
  }
  return {s,u,enemy,plan:()=>d.sidePlan(s,u)};
}
function best(s,u){
  const z=s.dz.ally,foes=s.live('enemy').filter(e=>!e.veil),scores=[];
  function walk(i,seen,cost){
    if(!z[i]){
      const risk=foes.filter(v=>d.fpTile(i%N,Math.floor(i/N),v)<=s.reach(v)).length;
      scores.push([seen.length,cost,risk]); return;
    }
    if(seen.length===4)return;
    for(const j of [i-N,i+1,i+N,i-1]){
      if(!s.occ[j] && s.pass(u.mt,j%N,Math.floor(j/N)) && !seen.includes(j)) walk(j,[...seen,j],cost+s.stepCost(u,j));
    }
  }
  walk(u.y*N+u.x,[],0);
  return scores.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])[0]||null;
}
for(let n=0;n<1000;n++){
  const {s,u,enemy,plan}=field(),f=enemy(8,6,'a',2),b=enemy(3,6,'b');
  b.veil=n%5===0;b.rng=[1,1+n%4];u.order={t:'attack',tid:f.id};
  s.block=new Uint8Array(N*N);
  for(let i=0;i<N*N;i++){
    s.block[i]=rand()<0.12?1:0;
    s.dz.ally[i]=rand()<0.7?1:0;
    for (const row of s.cst) row[i]=rand()<0.45?1:2;
    if(rand()<0.1)s.kind[i]='hill';
  }
  s.dz.ally[6*N+6]=1;
  const want=best(s,u),before=JSON.stringify([s.units,s.ev,s.t,s.dz]);
  s.rand=()=>A.fail('미리 보기에 전투 난수 사용');
  const a=plan();
  A.deepEqual(a?[a.path.length,a.cost,a.risk]:null,want,'전장 '+n);
  A.equal(String(plan()?.path),String(a?.path));
  A.equal(JSON.stringify([s.units,s.ev,s.t,s.dz]),before);
}
// 평범한 자동 공격이면 더 가까운 적을 친다. 손으로 찍은 적은 닿는 한 첫 한 발만 우선한다.
for(const change of ['keep','new','far','dead','wait','veil','auto','danger']) {
  const {s,u,enemy,plan}=field(),f=enemy(10,6),b=enemy(6,4,'other');
  u.order={t:'attack',tid:f.id};u.auto=change==='auto';u.skills=[];
  const p=plan(); A.equal(p.focus,f.id);
  s.setOrder(u.id,{t:'move',evade:true,x:p.x,y:p.y,path:Array.from(p.path),followHit:p.focus});
  s.think(u);u.busy=0; A.equal(u.x,7);A.equal(u.y,6);
  s.moveTo(b,7,4);
  if(change==='far')s.moveTo(f,12,6);
  if(change==='dead')f.dead=true;
  if(change==='veil')f.veil=true;
  if(change==='danger')s.dz.ally[6*N+7]=1;
  if(change==='new')s.setOrder(u.id,{t:'attack',tid:b.id});
  if(change==='wait'){u.gauge=0;s.think(u);A.equal(u.evadeAim,f.id);u.busy=0;u.gauge=100;s.t+=6;}
  s.think(u);
  const shots=s.ev.filter(e=>e.t==='atk'&&e.id===u.id);
  A.equal(shots.length,1,change);A.equal(shots[0].tid,['keep','auto'].includes(change)?f.id:b.id,change);
  A(!u.evadeAim);A.equal(u.x,7);A.equal(u.y,6);
}
{
  const {s,u,enemy,plan}=field(),f=enemy(10,6),b=enemy(4,6,'other');
  u.fx={stackHit:0.05};u._sk={id:f.id,n:3};A.equal(plan().focus,f.id);
  u.fx={firstHit:0.08};u._fh={[b.id]:1};A.equal(plan().focus,f.id);
  u._fh[f.id]=1;A(!plan().focus);
  u.order={t:'attack',tid:f.id};s.kind[5*N+6]='hill';
  A.equal(plan().y,5); A.equal(plan().focus,f.id);
  f.veil=true;A(!plan().focus);
  s.mode='duel';A.equal(plan(),null);
}
console.log('PASS 1000 maps, 8 aim cases, hill and gear');
