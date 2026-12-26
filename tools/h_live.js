// 5.3.0 실시간 결투의 걸음 맞추기 (화면 없이): 두 기기가 느리고 새는 통로로 명령만 주고받아도 같은 싸움이 되는가
//   node tools/h_live.js  → 마지막 줄 ALL OK
const DS = require('./load.js')();
let fail = 0; const A = (c, m) => { if (!c) { fail++; console.log('FAIL ' + m); } else console.log('  ok ' + m); };
const ULT = { inf: 'w_musashi', mag: 'w_merlin', arc: 'w_jumong', cav: 'w_guanyu' };
function champ(cls, L) { const s = DS.newSave('김시험', cls); s.chars[s.hero].L = L; if (DS.pSync) DS.pSync(s); return DS.arenaSpec(s, 'h'); }
const SP = { inf: champ('inf', 60), mag: champ('mag', 60), arc: champ('arc', 55), cav: champ('cav', 62) };
let WITHULT = 0;      // 통로 시험은 필살기를 지닌 챔프로 (필살 대결까지 맞는지 본다)
function duel(ka, kb, seed) { const a = JSON.parse(JSON.stringify(SP[ka])), b = JSON.parse(JSON.stringify(SP[kb])); if (WITHULT) [[a, ka], [b, kb]].forEach(([u, k]) => { u.ult = ULT[k]; u.ultP = u.ultR = 1; }); a.arKey = 'x:a'; b.arKey = 'x:b'; return DS.arenaDuel(a, b, { seed, live: 1, rps: 1 }); }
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
    // 7.0.0 가위바위보: 두 사람이 저마다 조금 뒤에 낸다 (가끔은 내지 않아 저절로 나간다)
    if (o.rate) [[H, Dh, 'arA'], [G, Dg, 'arB']].forEach(([X, D, s]) => { const q = D.rps; if (q && q.res == null && q.pick[s] == null && X.asked !== q.id && R() < 0.02) { X.asked = q.id; if (R() < 0.8) { X.input('r', Math.floor(R() * 3), q.id); cmds++; } } });
    // 8.1.0 필살 대결: 저마다 제 화면에서 재고 결과를 보낸다 (가끔은 누르지 않는다) · 한마디
    if (o.rate) [[H, Dh, 'arA'], [G, Dg, 'arB']].forEach(([X, D, s]) => { const q = D.clash; if (q && !D.rps && q.res == null && q.pick[s] == null && X.askedC !== q.id && R() < 0.02) { X.askedC = q.id; if (R() < 0.8) { X.input('g', Math.floor(R() * 3), q.id); cmds++; } } if (!D.done && R() < 0.002) { X.input('e', Math.floor(R() * 6), 0); cmds++; } });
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
  WITHULT = 1; const r = play(o); WITHULT = 0;
  A(r.Dh.done && r.Dg.done && r.Dh.win === r.Dg.win && r.H.tick === r.G.tick && !r.H.bad && !r.G.bad && r.Dh.hash() === r.Dg.hash(),
    'case ' + (i + 1) + ' (' + o.a + ' vs ' + o.b + ', 늦음 ' + o.lat + '±' + o.jit + 'ms, 샘 ' + o.drop + '): same end on both, ' + r.Dh.win + ' ' + r.Dh.how + ' at tick ' + r.H.tick + '/' + r.G.tick + ', ' + r.cmds + ' commands, clashes ' + r.Dh.cl.log.length + ', bad=' + (r.H.bad || r.G.bad || '-'));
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
// ⑦ 7.0.0 가위바위보와 기세
{ const w = DS.rpsWin; A(w(1, 0) === 1 && w(2, 1) === 1 && w(0, 2) === 1 && w(0, 1) === -1 && w(2, 0) === -1 && w(1, 1) === 0, 'rock beats scissors, paper beats rock, scissors beat paper');
  const mk = (o) => { const a = JSON.parse(JSON.stringify(SP.inf)), b = JSON.parse(JSON.stringify(SP.cav)); a.arKey = 'x:a'; b.arKey = 'x:b'; return DS.arenaDuel(a, b, Object.assign({ seed: 73 }, o)); };
  // 언제나 이기는 손을 내면: 셋 다 이겨 +60% / -60%, 멈춘 동안 싸움이 흐르지 않는다
  let D = mk({ rps: { me: 'arA' } }), froze = true, ids = [], hp = [];
  for (let i = 0; i < 20000 && !D.done; i++) { const q = D.rps, t0 = D.sim.t; if (q && ids.indexOf(q.id) < 0) { ids.push(q.id); hp.push(Math.min(D.A.hp / D.A.mhp, D.B.hp / D.B.mhp)); }
    if (q && q.res == null && q.pick.arB != null && q.pick.arA == null) A(D.rpsPick('arA', (q.pick.arB + 1) % 3, q.id), 'the pick is taken'); D.step(0.0125, false, 0.025); if (q && D.sim.t !== t0) froze = false; }
  A(D.done && froze && ids.length >= 1 && ids.length <= 3 && D.mo.arA === ids.length && D.mo.arB === -ids.length, 'winning every throw piles up +20% each, the other side loses as much, the fight stands still meanwhile (' + ids.length + ' throws at ' + hp.map(x => Math.round(x * 100)).join() + '%, ' + D.mo.arA + '/' + D.mo.arB + ')');
  // 피해가 정말 그만큼 달라진다
  D = mk({ rps: { me: 'arA' } }); const M0 = mk({}).B.mhp; A(D.B.mhp === Math.round(M0 * 10 * D.grit.arB) && D.B.hp === D.B.mhp && D.heat() === 1, 'challenge duels: ten times the health (' + M0 + ' → ' + D.B.mhp + ')');
  D.sim.t = 24.5; const hh = D.B.hp; D.sim.hurt(D.B, 100, D.A, {}); A(D.heat() === 3 && hh - D.B.hp === Math.round(300 * D.grit.arA), 'the heat rises one step every 12 seconds and every blow with it');
  { const w = o => { const X = mk(o); if (X.pk) X.pk.over = true;      // 비책(8.4.0)은 이미 고른 것으로
    X.B.st = { poison: { t: 9, acc: 1.99, p: 10, by: 'arA' } }; const b = X.B.hp; const e = []; const h1 = X.sim.hurt; X.sim.hurt = function (v, d, s, k) { if (k && k.type === 'poison') e.push(d); return h1.apply(this, arguments); }; for (let i = 0; i < 4 && !e.length; i++) X.step(0.05); return e[0]; }; const a = w({}), b = w({ rps: { me: 'arA' } }); A(a > 0 && Math.abs(b / a - D.grit.arB) < 0.02, 'poison counts the health from before the tenfold (' + a + ' = ' + b + ')'); }
  D = mk({ rps: { me: 'arA' } }); const h0 = D.B.hp; D.mo.arA = 1; D.sim.hurt(D.B, 100, D.A, {}); const d1 = h0 - D.B.hp; D.mo.arA = -2; D.sim.hurt(D.B, 100, D.A, {}); const d2 = h0 - D.B.hp - d1;
  A(d1 === Math.round(110 * D.grit.arA) && d2 === Math.round(80 * D.grit.arA), 'momentum: one win = 110% damage, two losses = 80% (' + d1 + ', ' + d2 + ')');
  { const X = mk({ rps: { me: 'arA' } }), pk0 = X.pk && (X.pk.over = true), sp = [X.A.spd, X.B.spd]; X.A.gauge = X.B.gauge = 50; X.A.mp = X.B.mp = 0; X.B.hp = X.B.mhp * 0.65; X.step(0.05); const q = X.rps; X.rpsPick('arA', 1, q.id); X.rpsPick('arB', 0, q.id); X.step(0.05); const near = (a, b) => Math.abs(a - b) < 1e-6;
    A(near(X.A.spd, sp[0] * 1.2) && near(X.B.spd, sp[1] * 0.8) && X.A.gauge > 78 && X.B.gauge < 32 && X.A.mp >= X.A.mmp * 0.14, 'the winner recovers action 20% faster and gets action and mana at once, the loser the other way ' + JSON.stringify([X.A.gauge, X.B.gauge, X.A.mp])); }
  { const X = mk({ rps: { me: 'arA' } }); let mv = 0; const used = {}; X.fast = 1; X.B.mp = 0; let mpB = 0; for (let i = 0; i < 9000 && !X.done; i++) { X.step(0.05).forEach(e => { if (e.t === 'move') mv++; if (e.t === 'skill') used[e.id + e.sk] = 1; }); mpB = Math.max(mpB, X.B.mp); } A(mv > 25 && Object.keys(used).filter(k => k.startsWith('arA')).length >= 3 && Object.keys(used).filter(k => k.startsWith('arB')).length >= 3 && mpB > 5, 'they keep moving and both use several of their skills; the right side gets mana back too (' + mv + ' steps, ' + Object.keys(used).join(' ') + ')'); }
  D = mk({ rps: { me: 'arA' } }); if (D.pk) D.pk.over = true; D.B.hp = D.B.mhp * 0.65; D.step(0.05); const q0 = D.rps; A(q0 && !D.rpsPick('arA', 1, q0.id + 1) && !D.rpsPick('arA', 5, q0.id) && D.rpsPick('arA', 1, q0.id) && !D.rpsPick('arA', 2, q0.id), 'late, odd or second picks are refused');
  D = mk({ rps: { me: 'arA' } }); D.run(); A(D.done && D.rn >= 1 && D.rlog.length >= D.rn, 'skipping to the result still throws for both (' + D.rn + ')');
  { const u = (t, p) => ({ side: 'ally', role: 'cmd', cls: 'inf', L: t * 10 - 5, tier: t, hp: 1000 * p, mhp: 1000 * p, atk: 100 * p, mag: 10, def: 30, res: 30, spd: 10, rng: [1, 1], skills: [], crit: 0 }), g = (a, b) => DS.duelGrit(a, b);
    A(g(u(10, 1), u(11, 1.4))[0] > 1.1 && g(u(10, 1), u(11, 1.4))[1] === 1 && g(u(11, 1.4), u(10, 1))[1] === g(u(10, 1), u(11, 1.4))[0] && g(u(5, 1), u(9, 3)).join() === '1,1' && g(u(10, 1), u(11, 9))[0] === 1.6 && g(u(10, 1), u(10, 1)).join() === '1,1', 'the weaker side gets grit within two tiers, either seat, never past 1.6 ' + JSON.stringify([g(u(10, 1), u(11, 1.4)), g(u(9, 1), u(11, 1.4))])); }
  { const X = mk({ ctl: 1, rps: { me: 'arA' } }), used = []; X.fast = 1; X.cmd('arA', 'a', 0, 0); for (let i = 0; i < 1200 && !X.done; i++) X.step(0.05).forEach(e => { if (e.t === 'skill') used.push(e.id); }); A(used.indexOf('arA') < 0 && used.indexOf('arB') >= 0, 'my side on 「직접」 uses no skill by itself, the other side does'); X.A.mp = X.A.mmp; X.A.cd = {}; X.cmd('arA', 'k', 0, 0); let got = 0; for (let i = 0; i < 400 && !X.done && !got; i++) X.step(0.05).forEach(e => { if (e.t === 'skill' && e.id === 'arA' && e.sk === X.A.skills[0]) got = 1; }); A(got || X.done, 'and uses the one I press'); }
  D = mk({}); D.run(); A(D.done && !D.mo && D.rps === undefined, 'house duels in the yard keep the old rules'); }
console.log(fail ? 'FAILED ' + fail : 'ALL OK');
process.exit(fail ? 1 : 0);
