// 전민 — 32화 마지막 싸움 재기 (final.js). 봇이 32화 앞까지 실제로 키운 판(BOTSNAP=폴더 node tools/bot.js <병과> <씨앗> → <병과>_<씨앗>_32.json)으로 싸운다.
//   timeout 110 node tools/finrate.js <폴더> <상태들> [판마다 시도=6]
//   상태: rec 81레벨 · nat 봇이 닿은 그대로 · t10 10단 100 · t10g 각성 · 장비 +10 · s105 11단 105 혼자 (병과 열 × 시도) · s110 110 혼자 +15 (약초 HERB=30) · L88 처럼 적으면 셋 모두 그 레벨
//   TRY=n 진 횟수 (0 = 첫 도전, 기본) · GEN=2 다음 세대의 장 · TRIO=0 삼합기 없이 · V=1 공격마다 몇 대 · 부대마다 · F=mag 그 판만 · Q='{"scale":{"king":[50,16]}}' DS.FINAL 을 덮어 잰다 · WALL=90 이만큼(초) 지나면 스스로 멈춘다
//   자동이고 물러나지 않는다. ph 는 고비마다의 가운데 초 [A, B, C, D, E, F, G] · fell 쓰러진 가주 · real 받아 줄 사람이 없어 정말로 떠난 이 · end 진 판이 멈춘 고비
'use strict';
const fs = require('fs'), path = require('path'), D = require('./load.js')();
D.BAL.ultAuto = true;
const DIR = process.argv[2], T00 = Date.now(), WALL = +(process.env.WALL || 90) * 1000, GEN = +(process.env.GEN || 0), TRY = +(process.env.TRY || 0), LAST = D.SCENARIOS.length;
const merge = (a, b) => { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) merge(a[k], b[k]); else a[k] = b[k]; };
if (process.env.Q) merge(D.FINAL, JSON.parse(process.env.Q));
function rng(seed) { let rs = seed >>> 0; return () => { rs = (rs + 0x6D2B79F5) | 0; let t = Math.imul(rs ^ rs >>> 15, 1 | rs); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const CL = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
const ST = { rec: [81, 0, 0], nat: null, t10: [100, 0, 0], t10g: [100, 1, 10] };
// 7.4.0 혼자 나온 11단 (s105 · s110 · s101): 병과 열 × 짝. 각성한 위인 · 그 병과에 가장 좋은 전설 장비 +10(110 은 +15)
const LEGS = Object.keys(D.GEAR_LEG || {}).filter(id => D.gear(id));
function solo(cls, pair, L) {
  let z = 97 + pair * 31 + CL.indexOf(cls); const rn = () => { z = (z * 16807) % 2147483647; return z / 2147483647; }, r0 = Math.random; Math.random = rn;
  const s = D.newSave('시험', cls); D.houseOpenN(s, 9); D.mercTidy(s); D.wiStart(s, cls, rn);
  D.persons(s).forEach(p => { if (p.ch) { p.who.L = 95; p.who.fz = 1; } });
  const h = s.chars[s.hero], w = h.ps, k = CL.indexOf(cls), o = [[1, 2], [3, 7], [4, 6], [5, 8], [2, 9]][pair % 5]; w.L = L; w.wa = 1; w.ul = 'w_' + w.wi + '_x'; w.tz = 1; w.tk = D.ascKey([cls, CL[(k + o[0]) % 10], CL[(k + o[1]) % 10]]); D.pSync(s);
  ['w', 'a'].forEach(sl => { let b = null, bs = -1; LEGS.forEach(id => { const g = D.gear(id); if (g.slot === sl && D.gearFits(cls, g)) { const q = D.gearScore(g, h); if (q > bs) { bs = q; b = id; } } }); if (b) h[sl] = b + (L >= 110 ? '+15' : '+10'); });
  D.pSync(s); D.charList(s).forEach(c => { c.hp = 1; c.mp = 1; }); s.items.herb = +(process.env.HERB || 30); for (let i = 1; i < LAST; i++) s.cleared[i] = 1; Math.random = r0;
  if (TRY) s.fin32 = { g: GEN || 1, n: TRY, best: 5 };
  return s;
}
function party(f, st) {
  const s = JSON.parse(fs.readFileSync(f, 'utf8')); D.pSync(s); D.mercTidy(s); D.pSync(s);
  if (/^L\d+$/.test(st)) ST[st] = [+st.slice(1), 0, 0];      // L88 = 셋 모두 88레벨
  if (!(st in ST)) throw new Error('상태: ' + Object.keys(ST).join(' '));
  if (ST[st]) {
    const [L, aw, en] = ST[st];
    D.persons(s).filter(p => p.dep && p.ch && p.role !== 'kin').forEach((p, i) => {
      const w = p.who; w.exp = 0; w.fz = 1; w.L = Math.min(100, L);
      if (aw && w.wi) { w.wa = 1; w.ul = 'w_' + w.wi + '_x'; }
      if (en) ['w', 'a'].forEach(q => { if (p.ch[q]) { const id = p.ch[q].split('+')[0] + '+' + en; if (D.gear(id)) p.ch[q] = id; } });
    });
    D.pSync(s);
  }
  D.charList(s).forEach(c => { if (!c.down) { c.hp = 1; c.mp = 1; } }); (s.mercs || []).forEach(m => { m.hp = 1; });
  s.items = s.items || {}; s.items.herb = Math.max(5, s.items.herb || 0);
  if (TRY) s.fin32 = { g: GEN || 1, n: TRY, best: 5 };
  return s;
}
function fight(s, seed, o) {
  o = o || {}; Math.random = rng(seed * 7919 + 13);
  const sc = GEN ? D.egScn(LAST, GEN, s) : D.scn(LAST), b = D.buildScenario(sc, D.partySpecs(s).length, s.chars[s.hero] ? s.chars[s.hero].cls : 'inf');
  const sim = new D.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: seed * 131 + LAST, inv: s.items, mode: 'scn' });
  sim.heroId = 'c' + s.hero;
  const specs = D.partySpecs(s), pos = D.formation(specs, b.start); let first = null;
  specs.forEach((u, i) => { u.x = pos[i][0]; u.y = pos[i][1]; u.auto = true; const nu = sim.add(u); if (nu && nu.role === 'cmd' && !first) first = nu; });
  sim.leader = first && first.id; sim.hunt = true;
  if (D.finPrep) D.finPrep(sim, s);
  if (D.shadeArm) D.shadeArm(sim, s);
  if (D.trioArm && process.env.TRIO !== '0') D.trioArm(sim, s, {});
  const R = { fell: [], exp: 0, gold: 0, kills: 0 }; let res = null;
  while (!res) {
    sim.update(0.25); if (Date.now() - T00 > WALL) { console.log('시간이 다 됐다 (WALL ' + WALL / 1000 + '초) t ' + sim.t.toFixed(1)); process.exit(1); }
    if (sim.tri && !sim.trioWhy()) { const us = sim.trioUnits(), cx = us.reduce((a, u) => a + u.x, 0) / us.length, cy = us.reduce((a, u) => a + u.y, 0) / us.length, near = sim.units.filter(v => !v.dead && v.side === 'enemy' && v.aggro && Math.abs(v.x - cx) + Math.abs(v.y - cy) <= 8); if (near.some(v => v.role === 'boss') || near.length >= 4) { const cl = sim.trioPick() ? sim.trioCluster({ x: Math.round(cx), y: Math.round(cy) }) : null; sim.trioFire(cl ? { x: cl.x, y: cl.y } : null); } }
    if (o.step) o.step(sim);
    for (const e of sim.drain()) {
      if (o.ev) o.ev(e, sim);
      if (e.t === 'die') { const u = sim.byId[e.id]; if (u && u.side === 'ally' && !e.flee && u.role === 'cmd') R.fell.push([Math.round(sim.t), sim.fin ? sim.fin.key : '', u.caught ? 1 : 0]); }
      else if (e.t === 'reward') { R.exp += e.exp; R.gold += e.gold; R.kills++; }
      else if (e.t === 'win') res = 'win'; else if (e.t === 'lose') res = 'lose';
    }
    if (sim.result) res = res || sim.result; if (!res && sim.t > 900) res = 'end';
  }
  R.r = res; R.t = Math.round(sim.t); const F = sim.fin; R.fin = F; R.key = F.key;
  const at = {}; F.log.forEach(q => { at[q[0]] = q[1]; }); at[1] = 0;
  R.seg = [at[2], at[3] - at[2], at[3.5] - at[3], at[4] - at[3.5], at[5] - at[4], at[6] - at[5], at[7] - at[6]];
  return R;
}
module.exports = { D, party, solo, fight, ST };
if (require.main !== module) return;
const med = a => { a = a.filter(x => isFinite(x)).sort((x, y) => x - y); return a.length ? a[a.length >> 1] : null; }, avg = (a, f) => +(a.reduce((x, o) => x + f(o), 0) / Math.max(1, a.length)).toFixed(2);
const K = +(process.argv[4] || 6), only = process.env.F ? new RegExp(process.env.F) : /./, files = fs.readdirSync(DIR).filter(f => new RegExp('^[a-z]+_\\d+_' + LAST + '\\.json$').test(f) && only.test(f)).sort();
process.argv[3].split(',').forEach(st => {
  const R = [], so = /^s(\d+)$/.exec(st), rows = so ? CL.filter(c => only.test(c)) : files;
  if (so) rows.forEach((c, ci) => { for (let k = 0; k < K; k++) { const o = fight(solo(c, k, +so[1]), ci * 1000 + k + 1); o.f = c; R.push(o); } });
  else files.forEach(f => { for (let k = 0; k < K; k++) { const o = fight(party(path.join(DIR, f), st), +f.split('_')[1] * 1000 + k + 1); o.f = f; R.push(o); } });
  const W = R.filter(o => o.r === 'win'), end = {}; R.filter(o => o.r !== 'win').forEach(o => { end[o.key] = (end[o.key] || 0) + 1; });
  console.log(JSON.stringify({ st, n: R.length, win: Math.round(W.length / R.length * 100) + '%', t: med(W.map(o => o.t)), lo: Math.min(...W.map(o => o.t)), hi: Math.max(...W.map(o => o.t)), ph: [0, 1, 2, 3, 4, 5, 6].map(i => med(R.map(o => o.seg[i]))), fell: avg(R, o => o.fell.length), real: avg(R, o => o.fell.filter(q => !q[2]).length), end, late: R.filter(o => o.r === 'end').length, lv: med(R.map(o => +o.fin.lv.toFixed(1))), hands: med(W.map(o => o.fin.hands())), lost: avg(R, o => o.fin.n.lost), gold: avg(R, o => o.fin.n.cut + o.fin.n.dash) + '/' + avg(R, o => o.fin.n.cutOk + o.fin.n.dashOk), blast: avg(R, o => o.fin.n.blast), rise: avg(R, o => o.fin.n.rise), exp: med(W.map(o => o.exp)), kills: med(W.map(o => o.kills)) }));
  if (process.env.V) {
    const H = {}; R.forEach(o => { for (const k in o.fin.hits) { const h = H[k] || (H[k] = [0, 0]); h[0] += o.fin.hits[k][0]; h[1] += o.fin.hits[k][1]; } });
    console.log('    ' + Object.keys(H).sort((a, b) => H[b][1] - H[a][1]).map(k => k + ' ' + (H[k][0] / R.length).toFixed(1) + '×' + Math.round(H[k][1] / H[k][0] * 100) + '%').join(' · '));
    rows.forEach(f => { const q = R.filter(o => o.f === f); console.log('    ' + f + ' ' + q.filter(o => o.r === 'win').length + '/' + q.length + ' 쓰러짐 ' + q.reduce((a, o) => a + o.fell.length, 0) + ' 초 ' + med(q.map(o => o.t))); });
  }
});
