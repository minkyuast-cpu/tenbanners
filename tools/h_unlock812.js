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
// 8.1.3: 잠그지 않아도 옵션이 아주 좋은 유니크는 한꺼번에 팔기와 유니크 30점 뽑기에 들지 않는다
{ const D = require('./load.js')(), A = require('assert'), s = D.newSave('굴림', 'inf'); let hi = 0, lo = 0, seed = 1; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 4000 && (hi < 8 || lo < 60); i++) { const id = D.rollGear({ boss: 1, L: 40, save: s }, rnd); if (!id) continue; const g = D.gear(id); if (!g || g.grade !== 4) continue; if (g.hi && hi < 8) { s.gear[id] = 1; hi++; } else if (!g.hi && lo < 60) { s.gear[id] = 1; lo++; } }
  if (hi) { A.ok(D.lootSpare(s, 4).every(id => !D.gear(id).hi)); A.ok(D.uniqPlan(s).use.every(u => !D.gear(u.id).hi)); console.log('PASS 높은 굴림 ' + hi + '점은 남긴다'); } else console.log('굴림 함수를 찾지 못했다'); }
