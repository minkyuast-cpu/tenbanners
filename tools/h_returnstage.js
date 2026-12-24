// node tools/h_returnstage.js
'use strict';
const assert=require('node:assert/strict'),D=require('./load')();
const original=Math.random,sc=D.scn(17);
Math.random=D.rng(417);
const sv=D.newSave('하늘','arc');
D.houseOpenN(sv,9);D.mercTidy(sv);D.pSync(sv);
D.persons(sv).forEach(p=>{p.who.L=69;});
D.pSync(sv);
Math.random=original;
function start(withWatch=true,scenario=sc){
  const s=JSON.parse(JSON.stringify(sv)),specs=D.partySpecs(s);
  const b=D.buildScenario(scenario,specs.length,'arc');
  const sim=new D.Sim({map:b.map,units:b.units,mk:b.mk,objective:b.objective,waves:b.waves,seed:101,inv:s.items,mode:'scn'});
  sim.heroId='c'+s.hero;sim.leader=sim.heroId;sim.hunt=true;
  const spots=D.formation(specs,b.start);
  specs.forEach((u,i)=>{u.x=spots[i][0];u.y=spots[i][1];u.auto=true;sim.add(u);});
  if(withWatch)D.watchStart(sim,scenario);
  return sim;
}
function run(on){
  const sim=start(on),events=[];
  for(let i=0;i<4000&&!sim.result;i++){
    sim.update(.1);
    for(const e of sim.drain()){
      if(on&&e.t==='wave')assert.equal(D.watchWave(sim,e.n),null);
      events.push([i,e]);
    }
  }
  assert.equal(sim.result,'win');
  if(on){
    assert.equal(sim.watch.now,3);
    D.watchWin(sim,sv,{first:true});
    assert.equal(sv.naruInk,undefined);
  }
  return JSON.stringify([sim.result,sim.t,events,sim.units.map(u=>[u.id,u.x,u.y,u.hp,u.mp]),sim.inv,sim.rand()]);
}
try{
  Math.random=D.rng(317);const a=run(false);
  Math.random=D.rng(317);const b=run(true);
  assert.ok(a===b,'예약하지 않은 전투가 달라졌다');
  // 같은 위치의 궁병이 각 갈래에서 실제로 처음 쏜 화살을 확인한다.
  for(const i of [-1,0,1,2]){
    Math.random=D.rng(317);
    const s=start(),u=s.cmds()[0];
    if(i>=0)assert.ok(D.watchPick(s,u,i));
    let target=null,first=null;
    for(let step=0;step<4000&&!s.result;step++){
      s.update(.1);
      for(const e of s.drain()){
        if(e.t==='wave'){
          const got=D.watchWave(s,e.n);
          if(e.n===2&&i>=0)target=got.target;
        }
        if(s.watch.now===2&&e.t==='atk'&&e.id===u.id&&!first)first=e.tid;
      }
    }
    assert.ok(first);
    if(i>=0){
      assert.equal(first,target.id);
      assert.equal(target.watchDoor,20+i);
    }
    console.log(['자동','왼쪽','가운데','오른쪽'][i+1],first,s.result,s.t.toFixed(1),s.cmds().map(v=>v.hp));
  }
}finally{Math.random=original;}
for(const i of [0,1,2]){
  const s=start(),u=s.cmds()[0];
  assert.ok(D.watchPick(s,u,i));
  assert.ok(D.watchPick(s,u,i));
  assert.equal(s.watch.pick,null);
  assert.ok(D.watchPick(s,u,(i+1)%3));
  assert.ok(D.watchPick(s,u,i));
  const hp=u.hp,mp=u.mp;
  for(const n of [2,3]){
    if(n===3)assert.ok(D.watchPick(s,u,(i+1)%3));
    const side=n===2?i:(i+1)%3;
    s.nextWave();
    const x=D.watchWave(s,n);
    assert.ok(x&&x.u===u&&x.target.watchDoor===n*10+side);
    assert.equal(u.order.t,'attack');assert.equal(u.order.tid,x.target.id);
    assert.equal(s.watch.ink,side);
    assert.equal(u.hp,hp);assert.equal(u.mp,mp);
    assert.equal(D.watchWave(s,n),null);
    x.target.dead=true;
  }
  assert.ok(!D.watchPick(s,u,0));
  const memo=JSON.parse(JSON.stringify(sv));
  s.result='lose';D.watchWin(s,memo,{first:true});assert.ok(!memo.naruInk);
  s.result='win';D.watchWin(s,memo,{first:false});assert.ok(!memo.naruInk);
  D.watchWin(s,memo,{first:true});
  const read=D.Save.read(JSON.stringify(memo)),side=(i+1)%3;
  assert.equal(read.naruInk.i,side);
  s.watch.ink=i;D.watchWin(s,read,{first:false});assert.equal(read.naruInk.i,side);
  for(const k of ['intro','outro']){
    const old=D.scn(20)[k],raw=JSON.stringify(old);
    const path='rail'+['Window','Pin','Pull'][side]+(k==='outro'?'Done':'');
    const fresh=D.watchLines(read,20,k,old);
    assert.equal(fresh.length,old.length);
    assert.equal(fresh.filter(l=>l.parcel===path).length,1);
    assert.ok(fresh.find(l=>l.parcel===path).t.length<=60);
    assert.equal(JSON.stringify(old),raw);
    for(const data of [{runs:{n:1}},{eg:{gen:2}},{naruInk:null},{naruInk:{k:'g1r0',i:5}}])
      assert.equal(D.watchLines({...read,...data},20,k,old),old);
  }
  for(const [id,k,j] of [[17,'outro',-4],[18,'intro',1]]){
    const old=D.scn(id)[k],snapshot=JSON.stringify(old);
    const lines=D.watchLines(read,id,k,old),l=lines.at(j);
    assert.equal(lines.length,old.length);assert.equal(D.watchPicture(id,l.t||l),side);
    assert.equal(JSON.stringify(old),snapshot);
    assert.equal(D.watchLines({...read,runs:{n:1}},id,k,old),old);
    assert.equal(D.watchLines({...read,eg:{gen:2}},id,k,old),old);
  }
}
for(const action of ['move','dead','reserved','hold']){
  const s=start(),u=s.cmds()[0];D.watchPick(s,u,1);
  if(action==='dead')u.dead=true;
  else if(action==='reserved')u.rsv={t:'skill'};
  else s.setOrder(u.id,{t:action,x:7,y:10});
  s.nextWave();assert.equal(D.watchWave(s,2),null);
  assert.equal(s.watch.ink,null);
}
for(const x of [null,[],3,{i:-1,k:'g1r0'},{i:'1',k:'g1r0'},{i:1,k:1},{k:'bad',i:2}]){
  const v=D.Save.read(JSON.stringify({...sv,naruInk:x}));
  assert.ok(v&&!v.naruInk);
}
assert.ok(!start(true,D.scn(16)).watch);
assert.ok(!start(true,D.scn(18)).watch);
console.log('PASS 손바닥 시계 · 자동 전투 일치, 3방향, 재지시, 취소, 무효 명령, 첫 승리와 불러오기, 대와 회차 구분');
