// 2대부터 마지막 문을 먼저 돌 수 있다. 실제 승리만 기록하며 두 번째 길의 완주와 구분한다.
'use strict';
const D = require('./load.js')(), A = require('node:assert/strict');
const fresh = () => D.newSave('다온', 'arc');
const reload = s => { const v = JSON.parse(JSON.stringify(s)); D.fixSave(v); return v; };
const first = fresh();
D.applyClear(first, D.scn(32));
A.ok(!D.egCanStart(first).ok && !D.egCanFinish(first));
function start(g, road) {
  const s = fresh();
  D.SCENARIOS.forEach(x => s.cleared[x.id] = 1);
  Object.assign(s.eg, {gen:g, on:1, c:{}, t0:0});
  s.r2 = {ask:g, g:0, c:{}, hist:[]};
  A.ok(D.r2Pick(s, road));
  return s;
}
for (const road of [false, true]) for (const g of [2, 3, 7]) {
  for (const n of [1, 4, 32]) {
    const s = start(g, road);
    for (let id = 1; id < n; id++) { s.eg.c[id] = 1; if (road) s.r2.c[id] = 1; }
    const out = D.applyClear(s, D.egScn(32, g, s));
    A.ok(out.eg.done && out.eg.n === n && !s.eg.on);
    A.equal(Object.keys(s.eg.c).length, n);
    A.equal(D.lgRows(s, g, 'gen')[0][1], n);
    A.equal(s.eg.hist.at(-1).n || 32, n);
    A.equal(D.egDawn(s).g, g);
    if (road) {
      A.equal(!!out.r2.fin, n === 32);
      A.equal(D.r2Walk(s,g).n,n);
      A.equal(!!D.r2Walk(s,g).fin,n === 32);
      A.equal(D.r2Finish(s,g),null);
    }
    const v = reload(s);
    A.equal(JSON.stringify(v.r2.hist), JSON.stringify(s.r2.hist));
    if (road) A.equal(v.r2.hist.at(-1).king, n < 32 ? 1 : undefined);
    A.equal(D.sagaData(v).gens.find(x => x.g === g).scn.n, n);
    A.ok(D.egCanStart(v).ok && !D.egFinishSaved(v, g));
    const before = v.lg.pts;
    D.applyClear(v, D.egScn(32, g, v));
    A.equal(v.lg.pts,before);
  }
  const s = start(g,road);
  s.eg.c[32] = 1; if (road) s.r2.c[32] = 1;
  const v = reload(s), gold = v.gold;
  A.ok(D.egActive(v) && D.egCanFinish(v));
  A.ok(!D.egFinishSaved(v,g+1));
  A.ok(D.egFinishSaved(v,g) && !D.egFinishSaved(v,g));
  A.equal(v.gold,gold);
  A.equal(v.eg.hist.at(-1).n,1);
  A.ok(D.egStart(v)); A.equal(v.eg.gen,g+1);
}
console.log('PASS 첫 장 유지, 두 길 2·3·7대, 1·4·32승과 기존 저장 결산');
