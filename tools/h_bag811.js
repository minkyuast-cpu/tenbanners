'use strict';
const D = require('./load.js')(), A = require('node:assert/strict');
for (const [i,rate] of [90,80,70,60,50,50,50,50,50,50,45,40,35,30,25,20,15,10,10,10].entries()) {
  const id = 'sword.A'+(i ? '+'+i : '');
  A.equal(D.enhRate(D.gear(id)), rate);
  for (const ok of [true,false]) {
    const s = D.newSave('시험','inf');
    s.gold = 1e8; s.gear = {[id]:1};
    const out = D.enhance(s,{id},()=> (rate + (ok ? -.001 : .001))/100);
    A.equal(out.rate, rate); A.equal(out.ok,ok);
  }
}
A.equal(D.enhRate(D.gear('sword.A+20')),0);
A.equal(D.enhRate(D.gear('sword.oath+10')),10);
const s = D.newSave('시험','inf');
s.gear = {'bow.gale':2}; s.lock = {};
A.deepEqual(D.lootSpare(s,5),[]);
console.log('PASS 강화 20단계 성공·실패 경계, 맹세의 검과 전설 보호');
