// 기존 저장은 최초 한 번만 잠금을 푼다. 이후 얻는 장비와 직접 잠근 장비를 구분한다.
'use strict';
const D = require('./load')(), A = require('node:assert/strict');
const fresh = () => D.newSave('시험', 'inf');
const s = fresh();
A.equal(s.opt.speed,1);
A.equal(D.spdOf(),1);
A.equal(D.LIVE.tick * D.DUEL_PACE,50);
const ids = ['bow.gale','lance.A','sword.A+11','sword.oath','lance.A~hex'];
for (const id of ids) { D.lootPut(s,id); A.equal(s.gear[id],1); }
A.deepEqual(s.lock,{});
s.opt.speed=1.5; s.v=15; s.ver='8.1.1';
for (const id of ids) s.lock[id]=1;
const snapshot=JSON.stringify(s);
for (const read of [raw=>D.Save.peek(raw),raw=>D.Save.read(raw)]) {
  const moved=read(snapshot);
  A.equal(moved.v,D.SAVE_V);
  A.equal(moved.opt.speed,1);
  A.deepEqual(moved.lock,{});
  A.deepEqual(moved.gear,s.gear);
  A.equal(moved.gold,s.gold);
  A.deepEqual(D.lootSpare(moved,5),[]);
  moved.lock['bow.gale']=1;
  D.lootPut(moved,'bow.gale');
  const twice=read(JSON.stringify(moved));
  A.equal(twice.gear['bow.gale'],2);
  A.deepEqual(twice.lock,{'bow.gale':1});
}
console.log('PASS 새 장비 5종 · 지난 저장 1회 잠금 해제 · 같은 장비 재획득과 다시 읽기 · 1배속');
