// 5.3.0 실시간 결투의 걸음 맞추기 (화면 없이): 두 기기가 느리고 새는 통로로 명령만 주고받아도 같은 싸움이 되는가
//   node tools/h_live.js  → 마지막 줄 ALL OK
const DS = require('./load.js')();
let fail = 0; const A = (c, m) => { if (!c) { fail++; console.log('FAIL ' + m); } else console.log('  ok ' + m); };
function champ(cls, L) { const s = DS.newSave('김시험', cls); s.chars[s.hero].L = L; if (DS.pSync) DS.pSync(s); return DS.arenaSpec(s, 'h'); }
const SP = { inf: champ('inf', 60), mag: champ('mag', 60), arc: champ('arc', 55), cav: champ('cav', 62) };
function duel(ka, kb, seed) { const a = JSON.parse(JSON.stringify(SP[ka])), b = JSON.parse(JSON.stringify(SP[kb])); a.arKey = 'x:a'; b.arKey = 'x:b'; return DS.arenaDuel(a, b, { seed, live: 1 }); }
function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
// 한 판: lat = 통로가 늦는 ms (± jit) · every = 소식을 내는 틈 ms · drop = 소식이 사라질 몫. 통로는 「마지막 것만」 남긴다
function play(o) {
  const R = rng(o.seed * 7 + 1), Dh = duel(o.a, o.b, o.seed), Dg = duel(o.a, o.b, o.seed), H = DS.liveCore('host', Dh, o.dly), G = DS.liveCore('guest', Dg, o.dly);
  let now = 0; const wire = [];      // [닿는 때, 받는 쪽, 글]
  let nextH = 0, nextG = 0, cmds = 0;
  H.t0 = 0;
  for (let step = 0; step < 60000 && !(Dh.done && Dg.done); step++) {
    now += 16;
    // 사람 손: 가끔 누른다
    if (!Dh.done && R() < o.rate) { const r = R(); H.input(r < 0.5 ? 'k' : r < 0.7 ? 'u' : r < 0.9 ? 'm' : 'a', r < 0.5 ? Math.floor(R() * 4) : r < 0.9 ? 2 + Math.floor(R() * 8) : (R() < 0.5 ? 1 : 0), 2 + Math.floor(R() * 6)); cmds++; }
    if (!Dg.done && R() < o.rate) { const r = R(); G.input(r < 0.5 ? 'k' : r < 0.7 ? 'u' : r < 0.9 ? 'm' : 'a', r < 0.5 ? Math.floor(R() * 4) : r < 0.9 ? 2 + Math.floor(R() * 8) : (R() < 0.5 ? 1 : 0), 2 + Math.floor(R() * 6)); cmds++; }
    H.pump(now); G.pump(now);
    if (now >= nextH) { nextH = now + o.every; if (R() >= o.drop) wire.push([now + o.lat + (R() - 0.5) * 2 * o.jit, 'g', JSON.stringify(H.out())]); }
    if (now >= nextG) { nextG = now + o.every; if (R() >= o.drop) wire.push([now + o.lat + (R() - 0.5) * 2 * o.jit, 'h', JSON.stringify(G.out())]); }
    // 닿은 소식 (늦게 낸 것이 먼저 닿을 수도 있다: 그대로 둔다)
    for (let i = wire.length - 1; i >= 0; i--) if (wire[i][0] <= now) { const w = wire.splice(i, 1)[0]; (w[1] === 'g' ? G : H).take(JSON.parse(w[2]), now); }
    if (o.cut && now > o.cut && !G.solo) { G.goSolo(); H.goSolo(); }
    if (Dh.done) { nextH = Math.min(nextH, now + o.every); }
  }
  return { H, G, Dh, Dg, cmds, ms: now };
}
// ① 여러 통로 · 여러 챔프: 끝이 같다
[{ a: 'inf', b: 'mag', seed: 11, dly: 6, lat: 80, jit: 40, every: 150, drop: 0, rate: 0.03 },
 { a: 'arc', b: 'cav', seed: 12, dly: 6, lat: 120, jit: 100, every: 150, drop: 0.3, rate: 0.05 },
 { a: 'mag', b: 'cav', seed: 13, dly: 18, lat: 350, jit: 250, every: 500, drop: 0.2, rate: 0.04 },
 { a: 'inf', b: 'arc', seed: 14, dly: 18, lat: 600, jit: 500, every: 500, drop: 0.4, rate: 0.06 },
 { a: 'cav', b: 'inf', seed: 15, dly: 6, lat: 30, jit: 20, every: 150, drop: 0, rate: 0 }].forEach((o, i) => {
  const r = play(o);
  A(r.Dh.done && r.Dg.done && r.Dh.win === r.Dg.win && r.H.tick === r.G.tick && !r.H.bad && !r.G.bad && r.Dh.hash() === r.Dg.hash(),
    'case ' + (i + 1) + ' (' + o.a + ' vs ' + o.b + ', 늦음 ' + o.lat + '±' + o.jit + 'ms, 샘 ' + o.drop + '): same end on both, ' + r.Dh.win + ' ' + r.Dh.how + ' at tick ' + r.H.tick + '/' + r.G.tick + ', ' + r.cmds + ' commands, bad=' + (r.H.bad || r.G.bad || '-'));
});
// ② 명령이 실제로 먹는다: 손을 대지 않은 판과 끝이 다르다 (또는 틱이 다르다)
{ const q = play({ a: 'inf', b: 'mag', seed: 21, dly: 6, lat: 80, jit: 40, every: 150, drop: 0, rate: 0 }), w = play({ a: 'inf', b: 'mag', seed: 21, dly: 6, lat: 80, jit: 40, every: 150, drop: 0, rate: 0.08 });
  A(q.Dh.hash() !== w.Dh.hash() || q.H.tick !== w.H.tick, 'commands change the fight (untouched: tick ' + q.H.tick + ', with ' + w.cmds + ' commands: tick ' + w.H.tick + ')'); }
// ③ 한쪽 싸움이 달라지면 알아챈다 (무효)
{ const Dh = duel('inf', 'mag', 31), Dg = duel('inf', 'mag', 31), H = DS.liveCore('host', Dh, 6), G = DS.liveCore('guest', Dg, 6); let now = 0; H.t0 = 0;
  for (let i = 0; i < 400 && !G.bad && !H.bad; i++) { now += 50; H.pump(now); if (i === 30) Dg.A.hp = Math.max(1, Dg.A.hp - 50); G.take(JSON.parse(JSON.stringify(H.out())), now); G.pump(now); H.take(JSON.parse(JSON.stringify(G.out())), now); }
  A(G.bad === 'desync' || H.bad === 'desync', 'a fight that differs on one machine is caught (' + (G.bad || H.bad) + ')'); }
// ④ 방장이 손님의 명령을 지어내면 손님이 알아챈다 · 지나간 틱의 명령도
{ const Dh = duel('inf', 'mag', 41), Dg = duel('inf', 'mag', 41), G = DS.liveCore('guest', Dg, 6);
  G.take({ h: 3, ga: 0, c: ['1,9,1,a,1,0,5'], x: [] }, 100); A(G.bad === 'forge', 'a command for my side that I never sent is refused (' + G.bad + ')');
  const G2 = DS.liveCore('guest', duel('inf', 'mag', 41), 6); G2.take({ h: 10, ga: 0, c: [], x: [] }, 100); for (let i = 0; i < 12; i++) G2.step(); G2.take({ h: 12, ga: 0, c: ['1,4,0,u,0,0,0'], x: [] }, 200); A(G2.bad === 'late', 'a command dated before now is refused (' + G2.bad + ')'); }
// ⑤ 손님은 방장이 알려 준 데까지만 간다 · 소식이 끊기면 혼자 끝낸다
{ const Dg = duel('inf', 'mag', 51), G = DS.liveCore('guest', Dg, 6); G.take({ h: 20, ga: 0, c: [], x: [] }, 1); for (let t = 1; t < 5000; t += 16) G.pump(t);
  A(G.tick === 26 && !Dg.done, 'the guest stops at the last tick the host vouched for (h 20 + 6 → ' + G.tick + ')');
  G.goSolo(); let t = 5000; G.t0 = t - G.tick * 50; for (; t < 400000 && !Dg.done; t += 16) G.pump(t);
  A(Dg.done && !!Dg.win, 'after the line goes dead the guest finishes alone (' + Dg.win + ' ' + Dg.how + ')'); }
// ⑥ 통로에 싣는 모양: 배열 속의 배열 · undefined 가 없다 (웹 저장소가 받지 않는다) · 이상한 이름의 명령은 버린다
{ const D = duel('inf', 'mag', 61), H = DS.liveCore('host', D, 6); H.t0 = 0; H.input('k', 1, 0); H.input('m', 3, 4); for (let t = 0; t < 3000; t += 50) H.pump(t);
  const o = H.out(), flat = v => Array.isArray(v) ? v.every(x => !Array.isArray(x) && x !== undefined && (typeof x !== 'object' || x === null)) : true;
  A(flat(o.c) && flat(o.x) && o.c.length === 2 && typeof o.c[0] === 'string' && o.x.length > 0 && typeof o.x[0] === 'string' && JSON.stringify(o).indexOf('undefined') < 0, 'what goes on the line has no array inside an array: ' + JSON.stringify(o).slice(0, 90));
  A(!H.input('constructor', 0, 0) && !H.input('__proto__', 0, 0) && !H.input(['k'], 0, 0), 'odd command names are refused');
  let n = 0; for (let i = 0; i < 60; i++) if (H.input('m', 2, 2)) n++; A(n <= 40 && H.out().c.length <= 40, 'the host stops taking commands once 40 are waiting for the other side (' + n + ')'); }
console.log(fail ? 'FAILED ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
