'use strict';
const assert = require('node:assert/strict'), fs = require('fs'), path = require('path'), vm = require('vm');
const D = require('./load.js')(), R = Object.assign({}, D, { G:{}, ui:{esc:String}, DEBUG:true });
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src/reel.js'), 'utf8'), { DS:R });
// 유성 직후에 튕겨 나간 동료를 미리 피한 것으로 잘못 남기지 않는다.
const sc = D.scn(15), meteor = 'b_meteor';
const fresh = () => D.newSave('하늘','arc');
function fight(save,mode) {
  R.G.save=save;R.G.scn=sc;
  const spec=D.partySpecs(save)[0];
  const sim=new D.Sim({mode:'scn',map:Array(17).fill('.'.repeat(17)),seed:1});
  const u=sim.add({...spec,x:8,y:8}),v=sim.add({...spec,id:'friend',x:7,y:8,hero:false});
  const b=sim.add({...spec,id:'boss',x:8,y:4,role:'boss',side:mode==='ally'?'ally':'enemy',hero:false});
  R.reelStart(sim,sc);
  sim.t=2;sim.cast(b,meteor,u,true);
  const tid=b.casting.id;
  R.reelStep(sim,u,mode==='all'?tid:null);
  sim.t=4;sim.moveTo(u,11,8);
  if(mode==='all')sim.moveTo(v,5,8);
  if(mode==='dead')v.dead=true;
  if(mode==='hidden')v.veil=true;
  sim.t=5;sim.emit({t:'castEnd',tid,cancel:mode==='cancel'});
  if(mode==='solo')sim.moveTo(v,4,8);
  R.reelFrame(sim,sim.drain());
  if(mode==='old'){sim.t=68;R.reelFrame(sim,[]);}
  const line=R.reelReply(sim,tid);
  R.reelFinish({querySelector:()=>null},sim,false);
  return line;
}
for(const mode of ['cancel','dead','hidden','ally','old']){
  const save=fresh();
  assert.equal(fight(save,mode),'',mode);
  assert.equal(R.reelLesson(save,sc,meteor),'',mode);
  assert.equal(R.reelLink(save),'',mode);
}
const save=fresh(); D.partySpecs(save); // 출전 준비가 만드는 기본 필드까지 넣고 비교
const before=JSON.stringify(save);
assert.equal(fight(save,'solo'),'');
assert.match(R.reelLesson(save,sc,meteor),/1명이 붉은 칸에 남았어요/);
assert.equal(R.reelLesson(save,sc,'b_other'),'');
assert.equal(R.reelLesson(save,D.scn(14),meteor),'');
assert.equal(R.reelLesson(save,{...sc,pit:true},meteor),'');
assert.equal(R.reelLesson(fresh(),sc,meteor),'');
assert.equal(fight(save,'all'),'이번엔 다 나왔어!');
assert.match(R.reelLesson(save,sc,meteor),/함께 비키기로 2명 모두/);
assert.equal(fight(save,'all'),'');
assert.equal(JSON.stringify(save),before);
console.log('필름 · 유성 취소, 사망, 숨은 동료, 아군, 시간, 밀려남, 출전과 저장 구분 OK');
