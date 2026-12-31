// sk2 로 새로 설계한 필살기의 세기가 고치기 전과 같은가 (머리 없이). 움직이지 않는 적 여섯에게 쓰고 24초 동안
//   쓴 사람 + 소환수 + 남는 자리 + 덫 + 맴도는 무기가 준 피해를 모두 더해 견준다 (화상 · 중독은 뺀다). 회복과 보호막도 함께 적는다.
//   node tools/sk2pow.js            새로 설계한 모두. 0.88~1.15 밖이면 FAIL
//   node tools/sk2pow.js jinwoo …   그 영웅만 (표만 보고 싶으면 SHOW=1)
//   적이 맞서지 않으니 소환수는 끝까지 산다: 소환수의 몫은 여기서 가장 크게 잡힌다
//   옛 기술의 값은 docs/sk2/pow-base.json 에 굳혀 두었다 (8.9.2, 옛 영웅 전용 파일을 거두기 직전에 잰 것). 옛 파일이 없으면 옛 기술을
//   똑같이 되살릴 수 없기 때문이다. 이 파일이 있으면 그 값과 견주고, BASE=write 로 돌리면 지금 판에서 다시 재어 쓴다 (옛 파일이 다 있는 판에서만).
//   변신(wForm)과 상태(wState)가 든 기술은 쓴 사람이 평타도 치는 판으로 한 번 더 잰다 (「평타까지」, 1.2 를 넘지 않게)
'use strict';
const D = require('./load.js')(), K = D.sk2, W = 17, H = 13, rows = [], SECS = 24, LO = 0.88, HI = 1.15; for (let y = 0; y < H; y++) rows.push('.'.repeat(W));
function mk(id, cls, L, x, y) {
  const ch = { cls, L, id }, t = D.tierOfL(L); D.stdGear(ch, t); const st = D.charStats(ch), C = D.CLASSES[cls];
  return { id: 'c' + id, side: 'ally', role: 'cmd', cls, name: C.name, L, tier: t, look: [cls, t], hp: st.hp * 20, mhp: st.hp * 20, mp: 999, mmp: 999, atk: st.atk, def: st.def, mag: st.mag, res: st.res, spd: st.spd, mv: C.mv, mt: C.mt, rng: st.rng,
    atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: C.tags || [], basic: C.basic || 1, skills: [], crit: 0, enh: 0, hero: true, x, y, auto: true };
}
function run(sid, L, ACT) {
  const S = D.SKILLS[sid], cls = D.WI[S.wi].cls, self = S.tg === 'self', d = S.tg === 'dir' ? 1 : self ? 0 : Math.max(S.rng ? S.rng[0] : 1, Math.min(S.rng ? S.rng[1] : 1, 3));
  const cx = 6, cy = 6, tx = cx + d, units = [mk(1, cls, L, cx, cy), mk(2, 'pike', L, cx - 1, cy + 1), mk(3, 'mon', L, cx - 1, cy - 1)];
  const ring = self ? [[1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [1, 1]] : S.tg === 'dir' ? [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [4, 0]] : [[0, 0], [1, 0], [0, 1], [0, -1], [1, 1], [2, 0]];
  ring.forEach(p => { const e = D.enemySpec('goblin', L, { x: tx + p[0], y: cy + p[1] }); e.hp = e.mhp = e.mhp * 200; units.push(e); });
  const sim = new D.Sim({ map: rows, units, seed: 7, inv: {}, mode: 'scn' }), u = sim.byId.c1, foes = sim.units.filter(v => v.side === 'enemy'), base = new Set(sim.units.map(v => v.id));
  sim.units.forEach(v => { v.aggro = v.side === 'enemy'; v.gauge = 100; v.busy = 1e9; if (v.side === 'ally' && v !== u) v.hp = Math.round(v.mhp * 0.4); });      // 곁의 둘은 다쳐 있다 (회복을 잰다)
  sim.combat = true; sim.hunt = true;
  let tgt = null;
  if (S.tg === 'enemy') tgt = foes.slice().sort((a, b) => D.fpDist(u, a) - D.fpDist(u, b)).filter(v => D.fpDist(u, v) >= (S.rng ? S.rng[0] : 1))[0] || foes[0];
  else if (S.tg === 'tile' || S.tg === 'multi') { let bc = -1; foes.forEach(v => { const c = sim.victims(u, S, sim.areaTiles(u, S, v.x, v.y)).length; if (c > bc && D.fpDist(u, v) <= (S.rng ? S.rng[1] : 9)) { bc = c; tgt = { x: v.x, y: v.y }; } }); }
  else if (S.tg === 'dir') tgt = { x: u.x + 1, y: u.y }; else if (S.tg === 'ally') tgt = sim.byId.c2;
  sim.drain(); u.busy = 0; u.uc = 100; u.ult = sid; u.gauge = 100;
  const ok = sim.cast(u, sid, tgt, true); if (!ACT) u.busy = 1e9;
  const r = { ok, me: 0, pet: 0, heal: 0, shd: 0, hits: 0 };
  const eat = () => sim.drain().forEach(e => {
    if (e.t === 'hit' && e.type !== 'burn' && e.type !== 'poison') { const by = sim.byId[e.by]; if (e.by === 'c1') { r.me += e.v; r.hits++; } else if (by && by.owner === 'c1' && by.role === 'summon') r.pet += e.v; }
    else if (e.t === 'heal' && !e.drain) { const v = sim.byId[e.id]; if (v && v.side === 'ally') r.heal += e.v; }
    else if (e.t === 'buff' && e.s === 'shd') r.shd += e.p;
  });
  eat();
  for (let i = 0; i < SECS * 20; i++) { sim.tick(0.05); sim.units.forEach(v => { if (base.has(v.id) && !(ACT && v === u)) v.busy = 1e9; if (v.side === 'enemy' && v.hp < v.mhp * 0.5) v.hp = v.mhp; }); eat(); }
  r.all = r.me + r.pet; return r;
}
function old(sid, fn) {      // 고치기 전의 기술로 잠깐 바꿔 잰다
  const S = D.SKILLS[sid], cur = Object.assign({}, S), was = K.WAS[S.wi + (S.wa ? '_x' : '')];
  for (const k in S) delete S[k]; Object.assign(S, JSON.parse(JSON.stringify(was))); delete S._wX;
  try { return fn(); } finally { for (const k in S) delete S[k]; Object.assign(S, cur); }
}
const fs = require('fs'), BASEFILE = require('path').join(__dirname, '../docs/sk2/pow-base.json'), WRITE = process.env.BASE === 'write';
const BASE = !WRITE && fs.existsSync(BASEFILE) ? JSON.parse(fs.readFileSync(BASEFILE, 'utf8')) : null, keep = {};
const slim = r => ({ ok: r.ok, me: r.me, pet: r.pet, heal: r.heal, shd: r.shd, all: r.all });
function was(sid, L, ACT) {      // 옛 기술의 값: 굳혀 둔 것이 있으면 그것, 없으면 잰다
  const key = 'L' + L + (ACT ? 'a' : '');
  if (BASE) { const b = BASE[sid] && BASE[sid][key]; if (!b) throw Error('pow-base.json 에 ' + sid + ' ' + key + ' 가 없다'); return b; }
  const r = slim(old(sid, () => run(sid, L, ACT))); (keep[sid] = keep[sid] || {})[key] = r; return r;
}
const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(K.HERO), bad = [], pad = (v, n) => String(v).padStart(n);
console.log('id                옛 합(직접+소환)        새 합(직접+소환)      비율   회복 옛→새   보호막 옛→새');
for (const id of ids) for (const aw of [false, true]) {
  const sid = D.wiUlt(id, aw), rs = [];
  for (const L of [30, 55, 85]) { const a = was(sid, L), b = run(sid, L); if (!a.ok || !b.ok) throw Error(sid + ' 시전 실패 L' + L); rs.push([a, b]); }
  // 변신과 상태는 평타에 값이 실린다: 쓴 사람이 평타도 치는 판으로 한 번 더 잰다 (1.2 를 넘지 않게)
  let act = null; if (D.SKILLS[sid].eff.some(e => e.t === 'wForm' || e.t === 'wState')) { const a = was(sid, 55, true), b = run(sid, 55, true); act = a.all ? b.all / a.all : null; }
  const [a, b] = rs[1], ratio = rs.map(q => q[0].all ? q[1].all / q[0].all : null), aid = rs.map(q => q[0].heal + q[0].shd ? (q[1].heal + q[1].shd) / (q[0].heal + q[0].shd) : null);
  const out = ratio.some(x => x != null && (x < LO || x > HI)) || (!a.all && aid.some(x => x != null && (x < LO || x > HI))) || (act != null && act > 1.2);      // 평타까지 잰 것은 위쪽만 본다 (쓴 사람이 서 있는 시간이 기술마다 달라 아래쪽은 뜻이 없다)
  console.log(sid.padEnd(16) + pad(a.all, 7) + ' (' + pad(a.me, 6) + '+' + pad(a.pet, 6) + ')  ' + pad(b.all, 7) + ' (' + pad(b.me, 6) + '+' + pad(b.pet, 6) + ')  ' + ratio.map(x => x == null ? '  - ' : x.toFixed(2)).join(' ') + '   ' + a.heal + '→' + b.heal + '   ' + Math.round(a.shd) + '→' + Math.round(b.shd) + (act != null ? '   평타까지 ' + act.toFixed(2) : '') + (out ? '   !!' : ''));
  if (out) bad.push(sid);
}
if (WRITE) { if (process.argv.slice(2).length) throw Error('BASE=write 는 모두를 잴 때만'); fs.writeFileSync(BASEFILE, JSON.stringify(keep).replace(/\},"w_/g, '},\n"w_') + '\n'); console.log('pow-base.json 에 ' + Object.keys(keep).length + '개 기술을 적었다'); }
if (bad.length && !process.env.SHOW) { console.log('FAIL 세기가 벗어났다 (' + LO + '~' + HI + '): ' + bad.join(', ')); process.exit(1); }
console.log('PASS sk2 세기 ' + ids.length + '명, 세 레벨 (L30 L55 L85)');
