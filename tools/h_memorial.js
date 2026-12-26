// 옛 판의 관과 미사용 부름, 이미 돌아왔던 부대원, 가호 및 반복 보상
'use strict';
const assert=require('node:assert/strict'), D=require('./load')();
const read=s=>D.fixSave(JSON.parse(JSON.stringify(s)));
let s=read(D.newSave('가람','inf'));
assert(!s.coffins);
const p=D.linMkP(s,{k:'m',n:'나루',type:'m_sword'}), id=p.id;
p.st='coffin';p.d={at:'갑천',why:'전사',tm:3};
s.coffins={have:2,list:[{pid:id,k:'m',n:p.n,at:'갑천',snap:{type:p.type,L:15},lw:'같이 가자'}]};
s.lg.picks=['coffin','call'];s.lg.bon=2;s.lg.owe=0;
s.eg.call={g:s.eg.gen,used:0,late:1};
s.gear['bow.A+2']=1;
const gr=s.gold,count=s.mercs.length;
for(let i=0;i<3;i++){
  s=read(s);
  D.linBattleStart(s);
  assert(!s.coffins && !s.eg.call && !D.linEntomb && !D.buyCoffin && !D.egCall && !D.egReturn);
  assert.equal(s.lin.P[id].st,'dead');
  assert.equal(s.lin.P[id].lw,'같이 가자');
  assert.equal(s.lin.P[id].snap.L,15);
  assert.equal(s.gold,gr);
  assert.equal(s.gear['bow.A+2'],1);
  assert.equal(s.mercs.length,count);
  assert.equal(s.lg.owe,2);
  assert(!D.lgOffer(s).some(k=>k==='coffin'||k==='call'));
}
const boon=D.lgOffer(s)[0];assert(D.lgPick(s,boon));s=read(s);assert.equal(s.lg.owe,1);
const veteran=D.addMerc(s,'m_sword',3,0);veteran.rv=1;
assert(read(s).mercs.some(m=>m.id===veteran.id && m.rv));
for(const f of [1,10,20,21,30,50,100,250]){
  const z=D.pit(f), base=D.scnGold(z), extra=D.dealGold(z,3);
  s.pitBest=f-1;
  let old=s.gold, a=D.applyClear(s,z);assert.equal(s.gold-old,base*2);assert(a.pitFirst);
  old=s.gold;
  let b=D.applyClear(s,z);
  assert(!b.pitFirst);assert.equal(s.gold-old,b.gold);assert.equal(b.gold,D.clearGold(s,z));
  assert(f<=20 ? b.gold===base : b.gold<base);
  assert.equal(D.dealGold(z,3),extra);
  console.log('층',f,'첫 돌파',a.gold,'반복',b.gold);
}
for(const n of [10,20,21,24,32]){
  const z=D.scn(n), base=D.scnGold(z);
  delete s.cleared[n];assert.equal(D.clearGold(s,z),base);
  s.cleared[n]=1;let b=D.applyClear(s,z);
  assert(n<=20 ? b.gold===Math.round(base*.35) : b.gold<Math.round(base*.35));
  const next={...z,gen:2};s.eg.c={};
  assert.equal(D.clearGold(s,next),Math.round(D.scnGold(next)*.35));
  s.eg.c[n]=1;assert.equal(D.clearGold(s,next),Math.round(D.scnGold(next)*.35/(1+Math.max(0,n-20)/26)));
}
console.log('PASS 추모 · 후반 반복 보상');
