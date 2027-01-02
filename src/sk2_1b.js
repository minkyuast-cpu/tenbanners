// 필살기 대개편 (sk2) 1번 몫 ②: 호크스 · 스모커 · 아오키지 · 프랑키 · 흰 수염 · 마키 · 에렌 · 아르민 · 이즈쿠 · 네테로 · 유지 · 윈리 · 핸콕
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-1.json. 붓은 sk2_1a.js 의 DS.sk2w
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx, Q = DS.sk2w, FX = DS.WI_FX2; if (!K || !Q) return;
var say = Q.say, by = Q.by, sub = K.sub;
function top(L, at) { return L.slice().sort(function (a, b) { return (b.role === 'boss') - (a.role === 'boss') || b.mhp - a.mhp || K.dist(at, a) - K.dist(at, b) || (a.id < b.id ? -1 : 1); })[0]; }
function H(m, s, b, o) { var e = { t: 'dmg', m: m }; if (s) e.hitShare = s; if (b) e.b = b; for (var k in o) e[k] = o[k]; return e; }      // 한 방의 세기 m 을 s 몫만큼
var NEAR = { to: 'foe', at: 'tgt', r: 1 };

// ───────── 호크스 · 연사: 깃이 저마다 적에게 갔다가 돌아오며 한 번 더 벤다. 하나는 아군 앞을 막는다 ─────────
K.state('ea_guard', { every: 9, k: 'ea_guard', pre: function (sim, v, dmg, src, o, st) { if (st.n || !src || o.soft) return dmg; st.n = 1; st.until = sim.t; say(sim, by(sim, st), st.sid, v, 'ea_block', []); return dmg * 0.45; } });
K.state('ea_send', { every: 0.05, tick: function (sim, u, st) { if (st.n) return; st.n = 1; K.near(sim, u, 7, u, false).filter(function (v) { return v !== u; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || (a.id < b.id ? -1 : 1); }).slice(0, st.e.n).forEach(function (v) { K.put(sim, v, 'ea_guard', { dur: 6, by: u, sid: st.sid }); }); } });
K.hero('earhart', { arch: 'barrage', c: ['#ff4a4a', '#6a1220', '#ffe0d0'],
  base: { name: '강익', tg: 'multi', n: 6, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.5, 1.25],
    eff: [H(2.4, 0.44), H(2.4, 0.44, 1), { t: 'wState', s: 'ea_send', dur: 0.3, to: 'self', n: 1 }, { t: 'gauge', v: 20, to: 'self', b: 1 }],
    desc: '붉은 깃이 낱낱이 흩어져 적 여섯에게 꽂히고, 돌아오며 한 번 더 벤다. 저마다 모두 215%. 깃 하나는 가장 다친 아군 앞에 서서 6초 안의 공격 한 번을 반 넘게 막는다. 다 돌아오면 내 게이지 +20.' },
  aw: { name: '깃털 칼날', tg: 'multi', n: 6, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.45, 0.95, 1.2, 1.7],
    eff: [H(3, 0.18), H(3, 0.24, 1), H(3, 0.24, 2), H(3, 0.2, 3), { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }, { t: 'wState', s: 'ea_send', dur: 0.3, to: 'self', n: 2 }, { t: 'gauge', v: 30, to: 'self', b: 3 }],
    desc: '깃이 원을 그려 적 여섯의 길을 막는다. 긴 깃 두 자루를 칼처럼 쥐고 그 안을 두 번 가르고, 맴돌던 깃이 쏟아진다. 저마다 모두 260%, 표식. 깃 둘이 다친 아군 둘을 막아 준다. 내 게이지 +30.' } });

// ───────── 스모커 · 진: 흰 연기를 깔고, 나가려는 적을 연기 손으로 도로 끌어온다 ─────────
K.state('ho_smoke', { every: 0.4, k: 'ho_smoke', tick: function (sim, u, st) {
  var c = st.c, me = {}, L, out; if (!c) { L = K.near(sim, u, 7, u, true); c = st.c = st.at || { x: u.x, y: u.y }; st.in = {}; } if (st.n === 0) st.t0 = sim.t; st.n++;
  L = K.near(sim, c, st.e.r, u, true); if (st.n % 4 === 1 && L.length) sub(sim, u, st.sid, c, { r: st.e.r, eff: [{ t: 'status', s: 'slow', dur: 2 }] });
  out = K.near(sim, c, st.e.r + 2, u, true).filter(function (v) { return st.in[v.id] && K.dist(c, v) > st.e.r && st.in[v.id] < 3; });
  L.forEach(function (v) { if (!st.in[v.id]) st.in[v.id] = 1; });
  out.forEach(function (v) { st.in[v.id]++; if (v.role !== 'boss' && !v.big) for (var i = 0; i < 2; i++) { var dx = c.x - v.x, dy = c.y - v.y, sx = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 1 : -1) : 0, sy = sx ? 0 : dy > 0 ? 1 : -1; if (sim.pass(v.mt || 'foot', v.x + sx, v.y + sy) && !sim.occ[(v.y + sy) * sim.w + v.x + sx]) sim.moveTo(v, v.x + sx, v.y + sy); } sim.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 }); say(sim, u, st.sid, v, 'ho_grab', sub(sim, u, st.sid, v, { r: 0, eff: [H(1.6, 0.25)] })); });
  if (st.e.stalk && st.n % 5 === 0 && st.k2 !== 3) { st.k2 = (st.k2 || 0) + 1; var v = L.sort(function (a, b) { return a.id < b.id ? -1 : 1; })[(st.k2 * 2) % Math.max(1, L.length)]; if (v) say(sim, u, st.sid, v, 'ho_club', sub(sim, u, st.sid, v, { r: 0, eff: [H(3.4, 0.1)] })); }
}, end: function (sim, u, st, why) { if (why === 'dead' || u.dead || !st.c) return; var v = top(K.near(sim, st.c, st.e.r + 1, u, true), st.c); if (!v) return; say(sim, u, st.sid, v, 'ho_club', sub(sim, u, st.sid, v, { r: 0, eff: [H(st.e.fin, 0), { t: 'status', s: 'mark', dur: 10, p: st.e.mk }] })); } });
FX.sk1Smoke = FX.sk1Smoke || function (sim, u, e, T, pw, c) { var st = K.put(sim, u, 'ho_smoke', { dur: e.dur, by: u, e: e }); if (st) { st.at = { x: c.x, y: c.y }; } };      // 자리를 기억하는 연기 (겨눈 칸은 상태에 실리지 않는다)
K.hero('hook', { arch: 'field', c: ['#e8edf4', '#6a7484', '#ff5a3a'],
  base: { name: '화이트 스네이크', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'wind', ic: 'skewer', beats: [0.5],
    eff: [H(2, 0.06), { t: 'sk1Smoke', dur: 5, r: 2, fin: 2.2, mk: 20 }],
    desc: '악! 2칸 반경에 흰 연기를 5초 깐다는 것이다. 그 안의 적은 느려지고, 나가려 하면 연기 손이 도로 끌고 와 35%씩 때린다는 것이다. 연기가 걷힐 때 가장 센 적을 쇠몽둥이로 220%, 표식(+20%).' },
  aw: { name: '화이트 아웃', tg: 'tile', rng: [1, 6], area: 'r3', fx: 'wind', ic: 'skewer', beats: [0.5],
    eff: [H(2, 0.05), { t: 'sk1Smoke', dur: 6.6, r: 3, fin: 2.2, mk: 25, stalk: 1 }],
    desc: '악! 온몸이 연기가 되어 3칸 반경을 6.6초 덮는다는 것이다. 적은 느려지고, 나가면 도로 끌려온다는 것이다. 연기 속을 돌며 세 번 35%로 치고, 걷힐 때 가장 센 적을 220%, 표식(+25%).' } });

// ───────── 아오키지 · 돌파: 누운 채 얼음길을 미끄러지고, 길이 통째로 솟는다 ─────────
K.hero('sindbad', { arch: 'dash', c: ['#8fdcff', '#2a5a8c', '#f2fcff'],
  base: { name: '아이스 블록', tg: 'dir', len: 6, dash: true, fx: 'frost', ic: 'meteor', wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }], beats: [0.55, 1.6],
    eff: [H(2.2, 0.36, 0, { type: 'magic', stat: 'atk' }), { t: 'status', s: 'slow', dur: 6 }, H(2.2, 0.74, 1, { type: 'magic', stat: 'atk' }), { t: 'gauge', v: -30, b: 1 }],
    desc: '악! 졸리니 누워서 간다는 것이다. 얼음길을 깔며 직선 6칸을 미끄러져 80%, 6초 둔화. 길 끝에서 발로 톡 차면 길 전체가 솟아 160%라는 것이다. 게이지를 30 깎는다.' },
  aw: { name: '아이스 에이지', tg: 'dir', len: 6, dash: true, fx: 'frost', ic: 'meteor', wx: [{ k: 'hoarse', k2: 0.5, dur: 20 }], beats: [0.55, 1.75],
    eff: [H(2.8, 0.42, 0, { type: 'magic', stat: 'atk' }), { t: 'wHold', dur: 1.2 }, { t: 'status', s: 'slow', dur: 8 }, H(2.8, 0.7, 1, { type: 'magic', stat: 'atk' }), { t: 'gauge', v: -40, b: 1 }, { t: 'status', s: 'wet', dur: 12, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '악! 손바닥만 대면 얼음길이 부챗살로 퍼진다는 것이다. 직선 6칸을 미끄러져 115%, 적이 1.2초 얼음 조각상이 된다. 손가락을 튕기면 함께 깨져 190%. 게이지 −40, 젖음, 1칸 밀기라는 것이다.' } });

// ───────── 프랑키 · 변신: 콜라를 채우면 쇠팔이 커지고 평타가 쇠주먹 포가 된다 ─────────
K.hero('popeye', { arch: 'form', c: ['#58c8ff', '#8a2a1c', '#ffe08a'],
  base: { name: '콜라 가득', tg: 'enemy', rng: [1, 3], fx: 'fist', fist: true, ic: 'brace', beats: [0.55, 1.0],
    eff: [H(2.65, 0, 1), { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self' }, { t: 'wHealPct', p: 15, to: 'self' }, { t: 'wForm', dur: 12, r: 1, k: 'po_form', hit: [H(1, 0.16)] }, { t: 'knock', n: 3, b: 1 }],
    desc: '악! 콜라를 배에 가득 채운다는 것이다. 체력 15%, 공격 +35% (12초). 쇠주먹을 날려 245%, 3칸 날린다. 12초 동안 큰 쇠팔로 변해 평타가 둘레 1칸까지 조금 더 때린다는 것이다.' },
  aw: { name: '콜라 세 병', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, ic: 'brace', beats: [0.6, 1.35],
    eff: [H(3.3, 0, 1), { t: 'buff', s: 'atk', p: 50, dur: 14, to: 'self' }, { t: 'wHealPct', p: 22, to: 'self' }, { t: 'wForm', dur: 14, r: 1, k: 'po_form', big: 1, hit: [H(1, 0.1)] }, { t: 'knock', n: 4, b: 1 }],
    desc: '악! 세 병을 한꺼번에 비워 온몸이 쇠 거인이 된다는 것이다. 체력 22%, 공격 +50% (14초). 가슴에서 별빛을 쏴 300%, 4칸 날린다. 14초 동안 평타가 둘레 1칸까지 함께 때린다는 것이다.' } });

// ───────── 흰 수염 · 반격: 등 뒤의 아군 몫을 대신 받고, 맞을 때마다 허공에 금을 낸다 ─────────
K.state('he_son', { every: 9, k: 'he_son', pre: function (sim, v, dmg, src, o, st) { var u = by(sim, st); if (!u || u === v || !src || o.soft || K.dist(u, v) > 4) return dmg; K.deal(sim, src, u, dmg * 0.24, o.type); return dmg * 0.7; } });
K.state('he_crack', { every: 9, took: function (sim, u, dmg, src, o, st) { if (!src || src.dead || src.side === u.side || st.n > 7 || st.pt > sim.t - 0.7) return; st.n++; st.pt = sim.t; say(sim, u, st.sid, { x: (u.x + src.x) / 2, y: (u.y + src.y) / 2 }, 'he_crack', [src.id]); } });
K.state('he_tilt', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; var s = (u.face || 1) > 0 ? 1 : -1; K.near(sim, u, 3, u, true).sort(function (a, b) { return s * (b.x - a.x) || (a.id < b.id ? -1 : 1); }).forEach(function (v) { K.away(sim, { x: v.x - s * 9, y: v.y }, v, 2); }); } });
K.hero('hector', { arch: 'counter', c: ['#f4f8ff', '#3a4a7a', '#ffe9b0'],
  base: { name: '바다를 흔드는 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.55],
    eff: [H(1.35), { t: 'taunt', to: 'foe', r: 3, dur: 6 }, { t: 'buff', s: 'shd', m: 1.05, stat: 'atk', dur: 12, to: 'ally', r: 2 }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }, { t: 'wState', s: 'he_son', dur: 8, to: 'ally', r: 3 }, { t: 'wState', s: 'he_crack', dur: 10, to: 'self' }],
    desc: '허공을 쳐 금을 낸다. 둘레 2칸에 135%, 3칸 안의 적은 6초 동안 나를 노린다. 8초 동안 곁의 아군이 받을 피해의 30%를 내가 대신 받는다. 2칸 안 아군 보호막 105%. 붙어 때린 적은 80%로 되친다.' },
  aw: { name: '등에는 상처가 없다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.75],
    eff: [H(1.7), { t: 'wState', s: 'he_tilt', dur: 0.4, to: 'self' }, { t: 'taunt', to: 'foe', r: 4, dur: 8 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 14, to: 'ally', r: 2 }, { t: 'buff', s: 'ctr', p: 100, dur: 12, to: 'self' }, { t: 'wState', s: 'he_son', dur: 11, to: 'ally', r: 3 }, { t: 'wState', s: 'he_crack', dur: 12, to: 'self' }],
    desc: '허공을 움켜쥐어 싸움터를 기울인다. 3칸 안의 적이 2칸 미끄러지고 둘레 2칸에 170%. 8초 동안 나를 노린다. 11초 동안 곁의 아군 피해의 30%를 대신 받는다. 보호막 140%, 붙어 때리면 100%로 되친다.' } });

// ───────── 마키 · 난무: 창, 세 마디 막대, 긴 칼. 무기를 바꿔 들며 한 줄을 몰아친다 ─────────
K.hero('lancelot', { arch: 'flurry', c: ['#7fe0b8', '#1f4a3c', '#f4fff8'],
  base: { name: '무기 셋', tg: 'dir', len: 5, dash: true, fx: 'thrust', ic: 'skewer', beats: [0.4, 0.8, 0.95, 1.1, 1.65],
    eff: [H(2.5, 0.36), { t: 'wHold', dur: 1.4 }, H(2.5, 0.1, 1), H(2.5, 0.1, 2), H(2.5, 0.1, 3), H(2.5, 0.38, 4), { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'self', b: 4 }],
    desc: '무기 셋을 던져 놓고 바꿔 든다. 창으로 직선 5칸을 꿰어 1.4초 세우고, 세 마디 막대로 세 번 후려치고, 긴 칼로 한 번에 긋는다. 닿은 적 모두에게 260%. 내 공격 +20% (12초).' },
  aw: { name: '천여주박', tg: 'dir', len: 6, dash: true, fx: 'thrust', ic: 'skewer', beats: [0.35, 0.65, 0.9, 1.15, 1.4, 1.95],
    eff: [H(3.1, 0.2), { t: 'wHold', dur: 1.5 }, H(3.1, 0.13, 1), H(3.1, 0.13, 2), H(3.1, 0.13, 3), H(3.1, 0.13, 4), H(3.1, 0.35, 5), { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'self', b: 5 }],
    desc: '땅에 꽂힌 무기 다섯을 뽑아 치고 버리며 달린다. 직선 6칸의 적을 1.5초 세우고 다섯 번, 마지막은 빈 주먹 하나. 닿은 적 모두에게 330%. 내 공격 +30% (14초).' } });

// ───────── 에렌 · 변신: 번개를 맞고 거인이 된다 ─────────
K.hero('spartacus', { arch: 'form', c: ['#ffd84a', '#6a3a28', '#fff6c8'],
  base: { name: '싸워라', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.5, 1.0, 1.5],
    eff: [H(1.8, 0.3), { t: 'cleanse', to: 'ally', r: 3 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 3 }, H(1.8, 0.25, 1), H(1.8, 0.42, 2), { t: 'knock', n: 1, b: 2 }, { t: 'wForm', dur: 9, r: 1, k: 'sp_titan', hit: [H(0.9, 0.15)] }],
    desc: '노란 번개를 맞고 거인이 된다. 번개와 두 번의 후려치기로 둘레 2칸에 모두 190%, 밀어낸다. 둘레 3칸 아군의 나쁜 상태를 풀고 공격 +20% (12초). 9초 동안 거인의 몸으로 평타가 둘레 1칸까지 닿는다.' },
  aw: { name: '자유의 날개', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.5, 0.95, 1.4, 2.2],
    eff: [H(2.3, 0.21), { t: 'cleanse', to: 'ally', r: 4 }, { t: 'buff', s: 'atk', p: 30, dur: 14, to: 'ally', r: 4 }, { t: 'buff', s: 'def', p: 15, dur: 14, to: 'ally', r: 4 }, H(2.3, 0.2, 1), H(2.3, 0.2, 2), H(2.3, 0.3, 3), { t: 'knock', n: 2, b: 3 }, { t: 'wForm', dur: 11, r: 1, k: 'sp_titan', big: 1, hit: [H(0.9, 0.2)] }],
    desc: '거인이 되어 외치면 둘레 4칸 아군의 나쁜 상태가 끊어지고 공격 +30%, 방어 +15% (14초). 굳은 주먹으로 두 번 치고 높이 뛰어내린다. 둘레 2칸에 모두 250%, 2칸 밀기. 11초 동안 평타가 둘레 1칸까지 닿는다.' } });

// ───────── 아르민 · 군단: 신호탄에 숨은 조사병이 줄을 타고 날아든다 ─────────
K.pet('od_scout', { name: '조사병', size: 1.2, base: 'm_sword', sprite: 'sk2_od_scout', c: ['#6fae5c', '#2c3a24', '#eaf6d8'], rise: 'od_zip' });
K.hero('odysseus', { arch: 'legion', c: ['#7fd06a', '#2c3a24', '#f4ffe0'],
  base: { name: '신호탄 작전', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'quake', ic: 'hunt', beats: [0.6, 1.25],
    eff: [H(0.7, 0, 0, { stat: 'atk' }), { t: 'wPet', pet: 'od_scout', n: 3, dur: 10, at: 'aim', cap: 4, k: 0.45, ka: 0.74, kh: 0.5, b: 1 }, H(1.4, 0, 1, { stat: 'atk' }), { t: 'status', s: 'mark', dur: 10, p: 20, b: 1 }],
    desc: '초록 신호탄이 적 한가운데 떨어진다. 70%. 숨어 있던 조사병 셋이 줄을 타고 날아들며 둘레 1칸을 140%로 베고, 10초 동안 남아 싸운다. 표식(+20%).' },
  aw: { name: '벽 밖의 꿈', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'quake', ic: 'hunt', beats: [0.5, 1.1, 1.95],
    eff: [H(1, 0.4, 0, { stat: 'atk' }), { t: 'wPullTo', r: 2, n: 2, b: 1 }, H(1.2, 0.6, 1, { stat: 'atk' }), H(1.4, 0, 2, { stat: 'atk' }), { t: 'status', s: 'mark', dur: 12, p: 25, b: 2 }, { t: 'wPet', pet: 'od_scout', n: 4, dur: 12, at: 'aim', cap: 5, k: 0.5, ka: 0.72, kh: 0.6, b: 2 }],
    desc: '세 빛깔 신호탄. 조사병들이 세 쪽에서 날아들어 적을 한가운데로 몰고 빠진다. 묻어 둔 화약이 터진다. 2칸 반경에 모두 240%, 표식(+25%). 조사병 넷이 돌아와 12초 동안 싸운다.' } });

// ───────── 이즈쿠 · 연사: 손가락을 하나씩 튕겨 바람 덩어리를 쏜다 ─────────
K.hero('choibaedal', { arch: 'barrage', c: ['#5af08a', '#1c5a48', '#f0fff4'],
  base: { name: '다섯 손가락', tg: 'enemy', rng: [1, 5], fx: 'fist', fist: true, ic: 'brace', wx: [{ k: 'self', hp: 0.1 }], beats: [0.4, 0.7, 1.0, 1.3, 1.8],
    eff: [H(3, 0.13), { t: 'buff', s: 'def', p: -30, dur: 10 }, H(3, 0.13, 1), H(3, 0.13, 2), H(3, 0.13, 3), H(3, 0.33, 4), H(1, 0.09, 4, NEAR), { t: 'knock', n: 1, b: 4 }],
    desc: '손가락을 튕겨 바람 덩어리를 쏜다. 5칸 안의 적 하나에게 네 발, 마지막은 주먹 바람. 모두 310%. 첫 발에 방어 −30% (10초), 끝에 1칸 밀어낸다. 멀리서도 닿는다.' },
  aw: { name: '원 포 올 100%', tg: 'enemy', rng: [1, 6], fx: 'fist', fist: true, ic: 'brace', wx: [{ k: 'self', hp: 0.1 }], beats: [0.55, 1.15],
    eff: [H(3.8, 0.31), { t: 'buff', s: 'def', p: -40, dur: 12 }, H(1, 0.12, 0, NEAR), { t: 'wBehind', b: 1 }, H(3.8, 0.56, 1), { t: 'knock', n: 2, b: 1 }],
    desc: '손가락 다섯을 한꺼번에 튕겨 큰 바람 하나로 뭉친다. 그 바람을 타고 날아가 적의 뒤에서 주먹을 꽂는다. 모두 375%, 방어 −40% (12초), 2칸 밀어낸다.' } });

// ───────── 네테로 · 수호수: 등 뒤의 금빛 손이 합장할 때마다 내려온다 ─────────
K.state('al_pray', { L: 0, every: 0.1, k: 'al_pray', tick: function (sim, u, st) {
  var i = st.n, P = st.e.plan[i], L, v; if (st.t0 == null) { st.t0 = sim.t; st.log = []; } if (!P || sim.t - st.t0 < P[0]) return; st.n++;
  L = K.near(sim, u, st.e.r, u, true).sort(function (a, b) { return K.dist(u, a) - K.dist(u, b) || (a.id < b.id ? -1 : 1); }); v = L[0]; if (st.fix && !st.fix.dead && K.dist(u, st.fix) <= st.e.r + 1) v = st.fix; if (!v) return; st.fix = v;
  sub(sim, u, st.sid, v, { r: 0, eff: [H(st.e.m, P[1])].concat(P[2] ? [{ t: 'gauge', v: P[2] }] : []) }); st.log.push([v.id, v.x, v.y, sim.t, P[2] ? 1 : 0]); say(sim, u, st.sid, v, P[2] ? 'al_clap' : 'al_palm', [v.id]);
} });
var RAINP = []; (function () { for (var i = 0; i < 10; i++) RAINP.push([0.35 + i * 0.16, 0.05]); RAINP.push([2.6, 0.42, -50]); })();
K.hero('ali', { arch: 'beast', c: ['#ffd76a', '#8a5a14', '#fffbe6'],
  base: { name: '감사의 주먹', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', beats: [0.55],
    eff: [H(3, 0.26), { t: 'buff', s: 'def', p: 45, dur: 8, to: 'self' }, { t: 'buff', s: 'ctr', p: 60, dur: 8, to: 'self' }, { t: 'wState', s: 'al_pray', dur: 5, to: 'self', r: 2, m: 3, plan: [[1.3, 0.26], [2.6, 0.4, -40]] }],
    desc: '두 손을 모으면 등 뒤 금빛 손이 내려온다. 둘레 2칸의 가까운 적을 1.3초마다 세 번 노리고, 마지막은 두 손바닥이 손뼉 친다. 모두 295%, 게이지 −40. 8초 동안 방어 +45%, 붙어 때린 적은 60%로 되친다.' },
  aw: { name: '백식관음', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', beats: [0.6],
    eff: [H(3.8, 0.08), { t: 'buff', s: 'def', p: 60, dur: 10, to: 'self' }, { t: 'buff', s: 'ctr', p: 80, dur: 10, to: 'self' }, { t: 'wState', s: 'al_pray', dur: 4, to: 'self', r: 2, m: 3.8, big: 1, plan: RAINP }],
    desc: '헤아릴 수 없는 금빛 손바닥이 비처럼 내린다. 가까운 적에게 열한 번, 끝에 모든 손이 하나로 포개져 내려온다. 모두 380%, 게이지 −50. 10초 동안 방어 +60%, 붙어 때린 적은 80%로 되친다.' } });

// ───────── 유지 · 표식: 주먹이 닿고 한 박자 뒤 또 한 번. 심어 둔 점이 마지막에 터진다 ─────────
K.hero('kenshiro', { arch: 'mark', c: ['#58a8ff', '#1c1c3a', '#ff4a5a'],
  base: { name: '경정권', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', beats: [0.3, 0.46, 0.7, 0.86, 1.1, 1.26, 1.5, 1.66],
    eff: [0, 1, 2, 3, 4, 5, 6, 7].map(function (b) { return H(1.6, 0.105, b); }).concat([{ t: 'wDoom', dur: 2.6, m: 1.7, b: 7 }]),
    desc: '주먹이 닿고 한 박자 뒤 또 한 번 닿는다. 네 주먹이 여덟 번 울려 모두 150%. 맞은 자리마다 푸른 점이 남고, 2.6초 뒤 한꺼번에 울려 170% 더.' },
  aw: { name: '흑섬', tg: 'enemy', rng: [1, 2], fx: 'fist', fist: true, ic: 'brace', beats: [0.26, 0.4, 0.6, 0.74, 0.94, 1.08, 1.28, 1.42],
    eff: [0, 1, 2, 3, 4, 5, 6, 7].map(function (b) { return H(2, 0.11, b); }).concat([{ t: 'wDoom', dur: 1.5, m: 2.45, b: 7 }]),
    desc: '검은 불꽃이 스치는 주먹. 여덟 번 울려 모두 185%. 1.5초 뒤 주먹과 울림이 딱 맞아떨어지며 검게 터져 245% 더.' } });

// ───────── 윈리 · 설치: 작업대를 세운다. 기계 팔이 곁의 아군을 고친다 ─────────
K.state('sc_plate', { every: 9, k: 'sc_plate', pre: function (sim, v, dmg, src, o, st) { if (st.n || !src || o.soft) return dmg; st.n = 1; st.until = sim.t; return dmg * 0.6; } });
K.pet('sc_bench', { name: '정비 작업대', size: 1.5, base: 'm_sister', sprite: 'sk2_sc_bench', still: 1, idle: 1, c: ['#ffb84a', '#5a3a22', '#fff0c8'], pulse: { every: 3.2, r: 4, aid: [{ t: 'heal', m: 0.36 }], k: 'sc_fix', dur: 1.1 } });
K.pet('sc_bench2', { name: '큰 작업대', size: 1.7, base: 'm_sister', sprite: 'sk2_sc_bench2', still: 1, idle: 1, c: ['#ffb84a', '#5a3a22', '#fff0c8'], pulse: { every: 3.2, r: 4, aid: [{ t: 'heal', m: 0.36 }], k: 'sc_fix', dur: 1.1 } });
K.hero('schweitzer', { arch: 'turret', c: ['#ffb84a', '#5a3a22', '#fff0c8'],
  base: { name: '기계 팔다리 정비', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.6],
    eff: [{ t: 'heal', m: 0.75 }, { t: 'wMhp', p: 6 }, { t: 'heal', m: 0.2, to: 'foe' }, { t: 'wPet', pet: 'sc_bench', n: 1, dur: 7, cap: 1, kh: 0.8 }],
    desc: '모든 아군을 마공의 75%만큼 회복하고, 그 싸움 동안 최대 체력 +6%. 곁에 작업대를 세운다. 7초 동안 기계 팔이 4칸 안의 아군을 두 번 더 손봐 70%쯤 더 채운다.' },
  aw: { name: '록벨 집안의 손', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.6],
    eff: [{ t: 'heal', m: 0.85 }, { t: 'wMhp', p: 10 }, { t: 'cleanse' }, { t: 'heal', m: 0.2, to: 'foe' }, { t: 'wState', s: 'sc_plate', dur: 12 }, { t: 'wPet', pet: 'sc_bench2', n: 1, dur: 10.5, cap: 1, kh: 1 }],
    desc: '모든 아군을 마공의 85%만큼 회복하고 상태 이상을 푼다. 최대 체력 +10%. 쇠 어깨받이를 채워 12초 안의 첫 공격을 40% 덜어 준다. 큰 작업대가 10초 동안 4칸 안의 아군을 세 번 더 고쳐 모두 105%쯤 더.' } });

// ───────── 핸콕 · 표식: 눈이 마주치면 돌이 된다. 금이 간 돌은 때가 되면, 크게 맞으면 먼저 깨진다 ─────────
K.state('md_stone', { every: 9, k: 'md_stone', took: function (sim, v, dmg, src, o, st) { if (src && dmg > v.mhp * 0.12 && !o.refl) { st.v = 1; st.until = Math.min(st.until, sim.t + 0.05); } },
  end: function (sim, v, st, why) { var u = by(sim, st); if (!u || why === 'dead' || v.dead) return; say(sim, u, st.sid, v, 'md_break', sub(sim, u, st.sid, v, { r: 0, eff: [H(st.e.m, st.e.sh, 0, { type: 'magic' })] })); } });
K.hero('medusa', { arch: 'mark', c: ['#ff8ac0', '#6a6470', '#fff0f8'],
  base: { name: '메로메로 감로', tg: 'dir', len: 6, fx: 'dark', ic: 'mark', wx: [{ k: 'busy', v: 1.5 }], beats: [0.55],
    eff: [H(1.2, 0.4, 0, { type: 'magic' }), { t: 'wHold', dur: 1.5 }, { t: 'status', s: 'mark', dur: 10, p: 30 }, { t: 'wState', s: 'md_stone', dur: 2.6, half: 0, m: 1.2, sh: 0.5 }],
    desc: '두 손으로 창틀을 만들어 내다본다. 직선 6칸의 적이 돌로 굳어 1.5초 멈춘다. 60%, 받는 피해 +30% (10초). 2.6초 뒤 돌이 깨지며 70%. 그 전에 크게 맞으면 바로 깨진다.' },
  aw: { name: '포로의 화살', tg: 'dir', len: 7, fx: 'dark', ic: 'mark', wx: [{ k: 'busy', v: 1.5 }], beats: [0.6, 0.85],
    eff: [H(1.6, 0.21, 0, { type: 'magic' }), H(1.6, 0.21, 1, { type: 'magic' }), { t: 'wHold', dur: 1.5, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 40, b: 1 }, { t: 'wState', s: 'md_stone', dur: 3, half: 0, m: 1.6, sh: 0.46, b: 1 }],
    desc: '하트를 활처럼 당겨 화살비를 쏟는다. 직선 7칸의 적이 조각상이 되어 1.5초 멈춘다. 80%, 받는 피해 +40% (12초). 3초 뒤, 또는 크게 맞으면 바로, 돌이 깨지며 90%.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, R = A.R;
  // 조사병: 짧은 망토에 두건을 깊이 쓴 사람 그림자, 짧은 칼 두 자루
  A.add('sk2_od_scout', { g: 'pet', rim: '#bfe8a0', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([8, 60, 18, 52, 34, 50, 50, 54, 56, 60, 32, 63]), '#3f6a3a', 2, 1); line(g, [44, 58, 58, 52], '#d9e2ea', 2); return; }
    A.lean(g, pose, 0.2, function () { var s = step === 1 ? -2 : step === 2 ? 2 : 0, atk = pose === 'atk';
      P(g, cap(28, 44, 26 - s, 58, 3.4), '#5a4632', 1.2, 0.5); P(g, cap(36, 44, 38 + s, 58, 3.4), '#5a4632', 1.2, 0.5); P(g, V([24, 26, 40, 26, 39, 46, 25, 46]), '#c9b48c', 2.4, 1); line(g, [25, 40, 39, 40], '#4a3422', 2);
      P(g, V([21, 24, 43, 24, 48 + s, 44, 38, 41, 32, 46, 25, 41, 14 - s, 45]), '#4a8a44', 3, 1.6); P(g, V([22, 24, 23, 12, 32, 6, 41, 12, 42, 24, 32, 28]), '#5fa454', 2.6, 1.4); P(g, B([26, 21, 27, 14, 32, 12, 37, 14, 38, 21, 32, 24]), '#1c1a16', 0, 0, 0); dot(g, 29.4, 18.6, 1.3, '#f4f0dc'); dot(g, 34.8, 18.6, 1.3, '#f4f0dc');
      var y = atk ? 30 : 38; [[42, 1], [22, -1]].forEach(function (q) { P(g, cap(q[0], 29, q[0] + q[1] * 5, y, 2.6), '#c9b48c', 1, 0.4); P(g, V([q[0] + q[1] * 4, y - 2, q[0] + q[1] * (atk ? 22 : 16), y - (atk ? 5 : 16), q[0] + q[1] * (atk ? 22 : 18), y - (atk ? 1 : 12), q[0] + q[1] * 5, y + 3]), '#e6eef4', 0.8, 0.8); }); });
  } });
  // 정비 작업대: 펼쳐진 가죽 가방 책상, 관절 달린 쇠 팔, 노란 등불
  [['sk2_sc_bench', 2], ['sk2_sc_bench2', 4]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#ffd98a', glow: function (g) { A.halo(g, 14, 22, 12, '#ffd46a', 0.45); }, draw: function (g, pose, step) {
    var b = step === 1 ? 2 : step === 2 ? -2 : 0, i, X0 = [[22, 1], [44, -1], [12, 1], [54, -1]]; for (i = 0; i < q[1]; i++) { var x = X0[i][0], s = X0[i][1], kx = x + s * 9, ky = 20 + (i > 1 ? 6 : 0) - b, ex = x + s * 17, ey = 27 + b; P(g, cap(x, 41, kx, ky, 2.7), '#9fb0c4', 1, 0.8); P(g, cap(kx, ky, ex, ey, 2.2), '#c3d0de', 1, 0.8); dot(g, kx, ky, 3.2, '#4a5666'); dot(g, kx, ky, 1.5, '#ffb84a'); line(g, [ex, ey, ex + s * 3, ey + 5], '#4a5666', 1.8); line(g, [ex, ey, ex - s * 1, ey + 6], '#4a5666', 1.8); }
    P(g, R(5, 40, 54, 9, 2), '#a8703c', 3, 1.6); P(g, V([9, 49, 15, 49, 13, 60, 8, 60]), '#6a4424', 1, 0.6); P(g, V([49, 49, 55, 49, 56, 60, 51, 60]), '#6a4424', 1, 0.6); P(g, R(17, 48, 30, 9, 2), '#8a5a30', 2, 0.8); line(g, [20, 52, 44, 52], '#ffd98a', 1.2); line(g, [14, 40, 14, 25], '#4a3422', 1.8); P(g, B([9, 25, 10, 18, 14, 15, 18, 18, 19, 25, 14, 27]), '#ffd46a', 1, 1.4); line(g, [28, 40, 38, 36], '#dfe6ee', 2.4); dot(g, 39, 35.6, 2.6, '#dfe6ee');
  } }); });
})();

if (!X || !U || !Q.b) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff', F = U.follow, G = Q.b;
var poly = G.poly, col = G.col, box = G.box, ball = G.ball, ring = G.ring, at = G.at, star = G.star, band = G.band, env = G.env, bolt = G.bolt, open = G.open, tgt = G.tgt, on = G.on, bang = G.bang, chips = G.chips, both = G.both, stOf = G.stOf, bake = G.bake, stamp = G.stamp, grad = G.grad, tongue = G.tongue;
// ───────── 호크스 ─────────
var EA = { d: '#480e32', b: '#aa0a37', r: '#fa203f', l: '#ff7759', y: '#ffcb56', w: '#fff9da' };
// 8.9.48: 점으로 찍은 깃을 거두고 한 올씩 결이 있는 붉은 깃으로 다시 그렸다 (132×44, 깃대 밑동이 왼쪽, 칼끝이 오른쪽). 조각 이름과 칸, 박자는 그대로다
function eaQuill() { return bake('ea_quill', 132, 44, function (q) { var i, s, x, k, l; function vane(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(20, 23); q.bezierCurveTo(30, 23 - 20 * m, 78, 23 - 21 * m, 130, 20); q.bezierCurveTo(96, 23 + 13 * m, 46, 23 + 17 * m, 20, 23); q.fill(); } vane(1.06, '#3a0618'); vane(0.96, grad(q, 0, 4, 0, 40, [0, '#ff8a6a', 0.3, '#fa2c48', 0.55, '#c8123a', 1, '#6a0828']));
  q.lineCap = 'round'; for (i = 0; i < 24; i++) { x = 26 + i * 4; k = i / 24; for (s = -1; s <= 1; s += 2) { l = (s < 0 ? 15 : 11) * sin(PI * (0.12 + 0.86 * k)); q.strokeStyle = s < 0 ? (i % 3 ? '#ffb09080' : '#8a0c3070') : (i % 3 ? '#ff5a6a60' : '#4a061c90'); q.lineWidth = 0.9; q.beginPath(); q.moveTo(x, 23 - 1.8 * k); q.quadraticCurveTo(x + 6, 23 + s * l * 0.5, x + 13, 23 + s * l); q.stroke(); } }
  [[52, 1], [84, -1], [98, 1]].forEach(function (n) { q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.moveTo(n[0], 22 + n[1] * 4); q.lineTo(n[0] + 14, 22 + n[1] * 22); q.lineTo(n[0] + 5, 22 + n[1] * 22); q.fill(); q.globalCompositeOperation = 'source-over'; }); q.strokeStyle = '#3a0618'; q.lineWidth = 3.6; q.beginPath(); q.moveTo(2, 27); q.quadraticCurveTo(50, 22, 129, 20); q.stroke(); q.strokeStyle = grad(q, 0, 0, 130, 0, [0, '#fff4d0', 0.5, '#ffd078', 1, '#ffffff']); q.lineWidth = 1.9; q.stroke(); }); }
function plume(g, x, y, a, len, h) { g.save(); g.translate(x, y); g.rotate(a); stamp(g, eaQuill(), -len * 0.66, -len * 0.23, len * 1.34, len * 0.45); g.restore(); }
function eaStar(g, x, y, r) { if (r < 1 || !K.G) return; K.G.flare(g, x, y, r * 2.1, '#ff6a4a', g.globalAlpha, 0.3); }
// 큰 날개 한 짝 (150×130, 어깨가 왼쪽 아래 (8,118)): 짧은 덮깃 두 겹 위로 긴 칼깃 아홉
function eaWing() { return bake('ea_wing', 150, 130, function (q) { var i, fe = eaQuill(); if (!fe) return; function row(n, r0, r1, a0, a1, l0, l1) { for (i = 0; i < n; i++) { var v = i / (n - 1), z = a0 + (a1 - a0) * v, r = r0 + (r1 - r0) * sin(PI * (0.15 + 0.6 * v)), l = l0 + (l1 - l0) * sin(PI * (0.2 + 0.62 * v)); q.save(); q.translate(10 + cos(z * 0.9) * r, 112 + sin(z * 0.9) * r); q.rotate(z); q.drawImage(fe, 0, -l * 0.17, l, l * 0.34); q.restore(); } } row(10, 16, 46, 0.12, -1.42, 52, 92); row(9, 10, 38, 0.06, -1.36, 34, 58); row(8, 4, 26, 0, -1.3, 22, 36); q.globalCompositeOperation = 'source-atop'; q.fillStyle = grad(q, 10, 112, 120, 20, [0, '#3a061880', 0.5, '#3a061800', 1, '#ffd0a040']); q.fillRect(0, 0, 150, 130); }); }
function eaWings(g, x, y, sz, op, a) { for (var s = -1; s <= 1; s += 2) { g.save(); g.globalAlpha *= a; g.translate(x + s * 3, y); g.scale(s, 1); g.rotate(0.9 * (1 - op)); g.scale(0.35 + 0.65 * op, 1); stamp(g, eaWing(), -sz * 0.06, -sz * 0.8, sz, sz * 0.867); g.restore(); } }
// 등 뒤의 큰 날개 (유닛 뒤): 처음에 활짝 펼쳤다 깃을 모두 내보내고, 끝에 깃이 돌아와 다시 크게 펼쳐지며 바람을 일으킨다
X.kind('ea_wings', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, B = K.G, t = V.calmN ? 0 : el, o1 = B && B.back(u01(el / 0.24)) * (1 - u01((el - p.out + 0.1) / 0.16)), e2 = el - p.back, o2 = e2 > 0 ? B.back(u01(e2 / 0.28)) : 0, a2 = 1 - u01((el - p.dur + 0.9) / 0.9), fl = 0.06 * sin(t * 7), i; if (!B) return; B.soft(g, q[0], q[1] + 8, 54 * max(o1, o2 * a2), '#14040a', 0.5, 0.4);
  if (o1 > 0.02) { B.glow(g, q[0], q[1] - 26, 90 * o1, '#ff2a40', 0.5); eaWings(g, q[0], q[1] + 2, 112 * o1, 1 + fl, u01(o1 * 2)); } if (o2 > 0) { B.glow(g, q[0], q[1] - 34, 130 * o2, '#ff2a40', 0.5 * a2); eaWings(g, q[0], q[1] + 4, 142 * o2, 1 + fl, a2); if (e2 < 0.7) { var k = e2 / 0.7; for (i = 0; i < 2; i++) B.ring(g, q[0], q[1] + 7, 20 + (110 - i * 30) * B.out(k), i ? '#ff6a5a' : '#ffe0d0', (1 - k) * (1 - k), { w: 6 * (1 - k) + 0.4, sq: 0.5 }); B.puff(g, q[0], q[1] + 8, k, 4, '#e8d8c8', 0.6, { n: 9, r: 74, s: 15, flat: 1 }); } } } });
// 꽂힌 깃 (바닥): 맞은 자리와 둘레에 붉은 깃들이 비스듬히 박혀 바람에 떨고, 위에서는 잔깃이 팔랑이며 내린다
X.kind('ea_bed', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), t = V.calmN ? 0 : time, n = V.lite ? 9 : p.n || 18, i; if (!B) return; y += 6; B.soft(g, x, y, p.r * 1.3, '#1a050c', 0.5 * a, 0.64); B.glow(g, x, y, p.r * 1.1, '#ff2a48', 0.35 * a * (1 - u01(el / 2.4)), 0.62);
  for (i = 0; i < n; i++) { var z = i * 2.4, r = p.r * Math.sqrt((i + 0.6) / n), T = 0.03 * i * (18 / n) * 0.4, e = u01((el - T) / 0.13), px = x + cos(z) * r, py = y + sin(z) * r * 0.62, an = PI / 2 + (hs(i, 3) - 0.5) * 0.9, l = 26 + 15 * hs(i, 4), wob = e >= 1 ? 0.16 * sin((el - T) * 38) * (1 - u01((el - T - 0.13) / 0.5)) + 0.04 * sin(t * 3 + i) : 0; if (!e) continue; var ee = 1 - e * e; B.soft(g, px + 3, py + 1, 8, '#0a0206', 0.55 * a, 0.4); g.save(); g.globalAlpha = a; g.translate(px - cos(an) * 150 * ee, py - sin(an) * 150 * ee); if (ee > 0) { B.streak(g, -cos(an) * 60, -sin(an) * 60, 0, 0, 3, '#ff5a4a', 0.9); } g.rotate(an + wob); g.scale(1, i % 2 ? 1 : -1); stamp(g, eaQuill(), -l, -l * 0.17, l, l * 0.34); g.restore(); if (e >= 1 && el - T < 0.4) { var k = (el - T - 0.13) / 0.27; B.ring(g, px, py, 3 + 15 * k, '#ff9a7a', (1 - k) * a, { w: 1.6, sq: 0.5 }); } }
  for (i = 0; i < (V.lite ? 4 : 10); i++) { var v = (t * 0.2 + hs(i, 7)) % 1, sw = sin(t * 1.9 + i * 2); g.globalAlpha = a * sin(PI * v) * u01(el * 2); plume(g, x + (hs(i, 8) - 0.5) * 150 + 12 * sw, y - 120 + 124 * v, 0.7 * sw + (i % 2 ? PI : 0), 15 + 5 * hs(i, 9)); } g.globalAlpha = 1; } });
// 같은 포물선에서 깃, 깃 끝의 각도, 남은 선을 뽑아 적이 옮겨도 서로 떨어지지 않는다.
function eaFlight(g, x, y, X1, Y1, dx, dy, q, len, slim) {
  var i, v, b, pts = [], n = slim ? 3 : 7, px, py;
  for (i = 0; i <= n; i++) {
    v = max(0, q - (1 - i / n) * 0.68); b = 4 * v * (1 - v);
    px = x + (X1 - x) * v + dx * b; py = y + (Y1 - y) * v + dy * b;
    pts.push([px, py]);
  }
  if (!slim) { g.fillStyle = EA.b; band(g, pts, function (t) { return t * 2; }); }
  if (K.G && !slim) K.G.glow(g, px, py, len * 0.5, '#ff3a48', 0.6);
  g.fillStyle = EA.y; band(g, pts, function (t) { return t * 0.94; });
  b = 4 - 8 * q; plume(g, px, py, Math.atan2(Y1 - y + b * dy, X1 - x + b * dx), len, len * 0.4);
}
// 멈칫하는 동안에도 칼끝은 실제로 맞은 박자부터 다시 센다.
function eaTime(p, V) {
  var start = p.hit < 0 ? 0 : p.at[p.hit], limit = p.at[p.hit + 1];
  return min(limit ? limit - 0.001 : p.dur, start + max(0, V.gclk - p.mark));
}
// 첫 박자에 적을 스쳐 양옆으로 갈라진 깃이 둘째 박자에 다시 적을 지나 날개로 접힌다.
X.kind('ea_plumes', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var el = eaTime(p, V), me = F(V, p), x = me[0], y = me[1] - 8, a = env(el, p.dur, 0.09, 0.24), calm = V.calmN, slim = calm || V.lite || V.lowFx, i, n = p.to.length,
    b = el - p.at[0], end = el - p.at[1], wings = u01((end - 0.13) * 7);
  g.globalAlpha = a;
  if (wings < 1) for (i = 0; i < n * (slim ? 1 : 2); i++) {
    var j = i % n, s = (j + (i >= n ? 1 : 0)) % 2 ? 1 : -1, T = F(V, p.to[j]), tx = T[0], ty = T[1] - 6,
      hx = x + s * (12 + j * 5), hy = y - 23 + j * 4, q = u01((b + 0.3 - j * 0.018) / (0.3 - j * 0.018)),
      fan = s * (9 + j), lift = s * 8, r = calm ? 0 : out(b * 7) * u01(-end * 5);
    g.globalAlpha = a * (1 - wings);
    if (b < 0) {
      if (q && !calm) eaFlight(g, hx, hy, tx, ty, fan, -9, q * q, 34, slim);
      else plume(g, hx, hy, -PI / 2 + s * 0.64, 30, 8);
    } else if (end < 0) {
      plume(g, tx + fan * r, ty + lift * r, (s > 0 ? PI : 0) + 0.57 + (calm ? 0 : 0.3 * sin(b * 7)), 27, 6);
      if (i < n) eaStar(g, tx, ty, 8 - 48 * b);
    } else if (!calm) {
      eaFlight(g, tx, ty, x + s * 15, y - 11 + 4 * j, -fan, lift, u01(end * 4.6), 30, slim);
      if (i < n) eaStar(g, tx, ty, 9 - 42 * end);
    }
  }
  if (false) for (i = 0; i < (slim ? 8 : 12); i++) {
    var side = i % 2 ? 1 : -1, k = i >> 1, z = (-0.83 + k * (slim ? 0.47 : 0.32)) * (calm ? 1 : out(wings));
    g.globalAlpha = a * wings;
    plume(g, x + side * (5 + (19 - k) * cos(z)), y + (18 - k) * sin(z), side > 0 ? z : PI - z, 32 - k * 3, 9);
    if (k === 0) eaStar(g, x + side * 27, y - 24, 6 * (1 - wings));
  }
  g.globalAlpha = 1;
} });
// 깃칼 둘이 서로 마주 보고 뽑힌다. 사람 키만 한 깃칼이 크게 지나가며 굵은 붉은 호를 남긴다.
function eaCut(g, x, y, s, r, b, a, calm) { if (b > 0.5 || b < -0.5) return; var B = K.G, q = calm ? (b < 0 ? 0 : 1) : u01(0.18 + b * 5.5), e = B ? B.out(q) : q, R = r * 1.25, i; if (!B) return; if (b < 0) e = 0; if (b > -0.02) { B.slash(g, x - s * 4, y + 34, -PI / 2 + s * 0.35, R, u01((b + 0.02) / 0.5), '#ff2a48', { arc: 2.7, w: 0.42, dir: s, sq: 0.8, tail: 0.55 }); B.slash(g, x - s * 4, y + 34, -PI / 2 + s * 0.35, R * 0.86, u01((b + 0.02) / 0.42), '#ffb070', { arc: 2.5, w: 0.2, dir: s, sq: 0.8 }); B.glow(g, x, y, r * 1.3, '#ff2a40', 0.5 * (1 - u01(b / 0.4))); }
  for (i = 2; i >= 0; i--) { var v = max(0, e - i * 0.12), z = -PI / 2 + s * 0.35 + s * 2.7 * (v - 0.5); g.save(); g.globalAlpha = a * (i ? 0.25 : 1) * (1 - u01((b - 0.16) / 0.14)) * u01((b + 0.5) * 5); g.translate(x - s * 4, y + 34); g.scale(1, 0.8); g.rotate(z); g.scale(1, s); stamp(g, eaQuill(), R * 0.16, -R * 0.17, R * 1.04, R * 0.35); g.restore(); } g.globalAlpha = 1; }
X.kind('ea_cage', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = eaTime(p, V), D = p.at, calm = V.calmN, slim = calm || V.lite || V.lowFx, a = env(el, p.dur, 0.14, 0.22), i, n = slim ? 10 : 16,
    b = el - D[3], grow = calm ? 1 : out(el / D[0]), R = p.r * grow, fall = u01((b + 0.29) / 0.29), phase = calm ? 0 : min(el, D[3] - 0.29) * 2.1;
  y -= 7;
  if (fall < 1) {
    g.globalAlpha = a * (1 - fall);
    g.fillStyle = EA.b; ring(g, x, y, R + 2, R * 0.62 + 2, 3);
    g.fillStyle = EA.y; ring(g, x, y, R, R * 0.62, 1);
    g.globalAlpha = a;
    for (i = 0; i < n; i++) {
      var z = i * PI * 2 / n + phase, X0 = x + cos(z) * R, Y0 = y + sin(z) * R * 0.62;
      if (fall && !calm) {
        var T = F(V, p.to[i % p.to.length]);
        eaFlight(g, X0, Y0, T[0], T[1] - 5, cos(z) * 12, -17, fall * fall, 30, slim);
      } else {
        plume(g, X0, Y0, Math.atan2(cos(z) * 0.62, -sin(z)) + 0.5, 34, 8);
        if (!(i % 4)) eaStar(g, X0, Y0, 4);
      }
    }
  }
  eaCut(g, x, y, 1, p.r, el - D[1], a, calm);
  eaCut(g, x, y, -1, p.r, el - D[2], a, calm);
  // 마지막에 고리를 이루던 긴 깃이 안쪽을 향해 한꺼번에 꽂힌다.
  if (b >= 0) for (i = 0; i < (slim ? 6 : 12); i++) {
    var ang = PI * 2 * i / (slim ? 6 : 12) + 0.15, k0 = calm ? 0.5 : out(b * 5),
      d = min(p.r, 44) * (0.86 - k0 * 0.29) + (i % 2 ? 0 : 4),
      dx = cos(ang), dy = sin(ang), px = x + d * dx, py = y + d * dy * 0.8;
    g.globalAlpha = a;
    plume(g, px, py, ang + PI + 0.34, i % 2 ? 34 : 46, 10);
    if (!slim) {
      g.save(); g.translate(px, py); g.rotate(ang);
      box(g, EA.y, -13, -1, 21, 2); box(g, EA.w, -17, -1, 19, 1);
      box(g, EA.w, 13 + Math.round(k0 * 7), 0, 4, 1);
      g.restore();
    }
  }
  if (b >= 0) for (i = 0; i < p.to.length; i++) {
    var P = F(V, p.to[i]), k = calm ? 0.45 : out(b * 4);
    g.globalAlpha = a;
    eaStar(g, P[0], P[1] - 3, 11 * (1 - k));
  }
  g.globalAlpha = 1;
} });
X.kind('ea_guard', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), s = V.vu[p.tid] && V.vu[p.tid].u && V.vu[p.tid].u.face < 0 ? -1 : 1, x = q[0] + s * 9, y = q[1] - 7 + (V.calmN ? 0 : 1.5 * sin(time * 4));
  g.globalAlpha = env(f * p.dur, p.dur, 0.2, 0.2); plume(g, x, y, -PI / 2 + s * 0.28, 34, 8);
  eaStar(g, x - s, y + 6, 4); g.globalAlpha = 1;
} });
X.kind('ea_block_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  g.globalAlpha = 1 - f;
  if (!V.calmN) for (var i = 0; i < (V.lite || V.lowFx ? 3 : 7); i++) plume(g, x + cos(i) * 26 * out(f), y - 8 + sin(i * 1.3) * 20 * out(f) + 14 * f * f, i + f * 4, 16, 4);
  eaStar(g, x, y - 8, 16 * (1 - f)); g.globalAlpha = 1;
} });
both(function (big) { K.reg('earhart', big, { motion: big ? '깃으로 가두고 두 깃칼로 가르기' : '깃을 흩어 보냈다가 날개로 거두기',
  cast: function (c) {
    open(c).dim(c.Z + 1.8).castPose(EA.r).pose('rise', 0.5, 5).sfx('swoosh'); if (K.G) K.G.buzz(c, 16);
    if (c.v) { c.eaPose = c.v.skp; if (c.mine && c.on) c.eaDim = c.V.ultDim; }
    var T = [], r = 30;
    (c.tiles || []).forEach(function (q) {
      var id = null;
      for (var k in c.V.vu) {
        var w = c.V.vu[k]; if (w && w.u && w.u.x === q[0] && w.u.y === q[1] && w.u.side !== c.u.side) id = w.u.id;
      }
      T.push(on({ id: id, x: q[0], y: q[1] }, {}));
      r = max(r, Math.sqrt((q[0] - c.cx) * (q[0] - c.cx) + (q[1] - c.cy) * (q[1] - c.cy)) * 16 + 18);
    });
    if (!T.length) T.push(on(tgt(c), {}));
    c.m = [c.cx, c.cy]; c.eaR = r;
    c.fx('ea_wings', on({ id: c.u.id, x: c.ux, y: c.uy }, { out: c.T[0], back: c.Z + (big ? 0.1 : 0.16), dur: c.Z + 3.4 }));
    var o = { mark: c.V.gclk, hit: -1, to: T.slice(0, 6), at: c.T, dur: c.Z + (big ? 0.45 : 0.6), battleOnly: true };
    if (big) { o.x = c.cx; o.y = c.cy; o.r = min(74, r); c.ea = c.fx('ea_cage', o); }
    else c.ea = c.fx('ea_plumes', on({ id: c.u.id, x: c.ux, y: c.uy }, o));
  },
  cancel: function (c) {
    if (c.ea) c.ea.t = c.ea.dur;
    if (c.eaDim && c.V.ultDim === c.eaDim) c.V.ultDim = null;
    if (c.eaPose && c.v.skp === c.eaPose) c.v.skp = null;
  },
  beat: function (c, i, L) {
    if (c.ea) { c.ea.hit = i; c.ea.mark = c.V.gclk; }
    c.boom(big && (i === 1 || i === 2) ? 'slash' : 'arrow').shake(L ? 0.28 : 0.16).stop(L ? 0.05 : 0.03).light(c.m[0], c.m[1], 40, EA.r, 0.5, 0.25);
    if (K.G) K.G.buzz(c, L ? [60, 40, 110] : 24);      // 8.9.32: 박자마다 진동과 빛 (그림은 그대로)
    if (L || (!big && !i)) c.fx('ea_bed', { x: c.m[0], y: c.m[1], r: min(74, c.eaR) * (L && big ? 1.05 : 0.9), n: big ? 24 : L ? 10 : 16, dur: L ? 4.4 : 3.6 });
    if (L) c.flash(EA.w, 0.08).wash('#8a0c24', 0.34, 1);
    chips(c, [EA.r, EA.w, EA.l], c.calm ? 1 : 4);
    if (big && L) bang(c, true, 'arrow', c.m[0], c.m[1], EA.w, [EA.r, EA.l, EA.w], -PI / 2, 3);
  } }); });

// ───────── 스모커 ─────────
var HO = { w: '#f4f7fb', m: '#c4ccd8', d: '#7a8494', r: '#ff4a2a', y: '#ffc46a', k: '#2a2e38' };
// 8.9.48 에 다시 그렸다: 둥글게 뭉친 연기 덩이가 둘레를 벽처럼 에워싸고, 연기로 된 커다란 주먹이 그 벽에서 뻗어 나와 돈다. 끝에는 긴 쇠몽둥이가 내리꽂히며 연기 기둥이 하늘로 솟는다
// 연기 덩이 (64×56): 그늘 · 몸 · 밝은 윗면의 둥근 송이들. n 으로 네 모양
function hoCloud(n) { return bake('ho_cloud' + n, 64, 56, function (q) { var i, k, C = [['#56606f', 0, 5, 1.1], ['#9aa6b6', 0, 2.4, 1.04], ['#dde4ec', -0.6, 0, 1], ['#ffffff', -2.6, -3, 0.66]]; for (k = 0; k < 4; k++) for (i = 0; i < 8; i++) { var z = i / 7 * PI * 2 + n, r = i === 7 ? 0 : 13 + 4 * hs(i, n), s = (i === 7 ? 17 : 9.5 + 5 * hs(i, n + 3)) * C[k][3], x = 32 + cos(z) * r * 1.15 + C[k][1], y = 29 + sin(z) * r * 0.75 + C[k][2]; var gr = q.createRadialGradient(x - s * 0.25, y - s * 0.3, s * 0.1, x, y, s); gr.addColorStop(0, C[k][0]); gr.addColorStop(0.72, C[k][0]); gr.addColorStop(1, C[k][0] + '00'); q.fillStyle = gr; q.beginPath(); q.arc(x, y, s, 0, 7); q.fill(); } }); }
function hoPuff(g, x, y, r, a, n) { if (!(a > 0.01)) return; g.save(); g.globalAlpha *= min(1, a); stamp(g, hoCloud(n & 3), x - r, y - r * 0.875, r * 2, r * 1.75); g.restore(); }
// 연기로 빚은 주먹: 그림판의 주먹을 잿빛으로 바꾸고 손목 쪽을 연기로 푼다
function hoFist() { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || im.complete === false || !(im.width > 0)) return null; return bake('ho_fist', 157, 117, function (q) { q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'screen'; q.fillStyle = '#8f9aaa'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.fillStyle = grad(q, 0, 0, 157, 0, [0, '#00000000', 0.35, '#000000c0', 0.6, '#000000']); q.fillRect(0, 0, 157, 117); }); }
function hoPunch(g, x, y, an, s, a, t) { var i, im = hoFist(); g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); for (i = 0; i < 3; i++) hoPuff(g, -s * (0.46 + i * 0.26), 3 * sin(t * 5 + i), s * (0.34 - i * 0.03), 0.9 - i * 0.12, i); if (im) stamp(g, im, -s * 0.56, -s * 0.373, s, s * 0.746); else hoPuff(g, 0, 0, s * 0.45, 1, 1); g.restore(); }
// 쇠몽둥이 (170×30): 여섯 모 난 쇠자루 · 갈고리 · 감은 손잡이
function hoClub() { return bake('ho_club', 170, 34, function (q) { q.fillStyle = '#10141c'; q.beginPath(); q.moveTo(36, 9); q.lineTo(160, 11); q.lineTo(168, 17); q.lineTo(160, 23); q.lineTo(36, 25); q.fill(); q.fillStyle = grad(q, 0, 10, 0, 24, [0, '#5a6678', 0.18, '#e4ecf4', 0.36, '#aab8c8', 0.37, '#7a8898', 0.66, '#566272', 0.67, '#3a4452', 1, '#232a36']); q.beginPath(); q.moveTo(38, 10.4); q.lineTo(159, 12.2); q.lineTo(165.6, 17); q.lineTo(159, 21.8); q.lineTo(38, 23.6); q.fill(); q.strokeStyle = '#10141c'; q.lineWidth = 7; q.lineJoin = 'round'; q.beginPath(); q.moveTo(42, 12); q.lineTo(46, 4); q.lineTo(68, 4); q.stroke(); q.strokeStyle = '#c8d4e0'; q.lineWidth = 4; q.stroke(); q.fillStyle = '#10141c'; q.fillRect(0, 9, 40, 16); q.fillStyle = grad(q, 0, 10, 0, 24, [0, '#a06a44', 0.5, '#6a3e24', 1, '#341c10']); q.fillRect(2, 10.4, 36, 13.2); q.strokeStyle = '#2a140a'; q.lineWidth = 1.4; for (var i = 0; i < 7; i++) { q.beginPath(); q.moveTo(4 + i * 5, 10.4); q.lineTo(8 + i * 5, 23.6); q.moveTo(8 + i * 5, 10.4); q.lineTo(4 + i * 5, 23.6); q.stroke(); } q.fillStyle = '#c8d4e0'; q.fillRect(36, 7.6, 4, 18.8); q.fillStyle = '#5a6678'; q.fillRect(38.4, 7.6, 1.6, 18.8); }); }
Q.b.cloud = hoCloud;
X.kind('ho_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'ho_smoke'), el = f * p.dur, i, t = V.calmN ? 0.3 : el, B = K.G; if (!st || !(st.c || st.at) || !B) return; var c = st.c || st.at, big = st.e.stalk, R = (st.e.r + 0.75) * 16, x = c.x * 16 + 8, y = c.y * 16 + 6, a = env(el, p.dur, 0.25, 0.3), g0 = B.back(u01(el / 0.45)), n = V.lite ? 12 : big ? 26 : 20, pull = u01((el - p.dur + 0.55) / 0.5);
  g.save(); g.globalAlpha *= a; B.soft(g, x, y + 4, R * 1.3 * g0, '#1c222c', 0.3, 0.66);
  for (i = 0; i < n; i++) { var z = i / n * PI * 2 + t * 0.42, ro = R * g0 * (0.98 + 0.07 * sin(i * 2.3)) * (1 - 0.35 * pull * pull), px = x + cos(z) * ro, py = y + sin(z) * ro * 0.64; B.soft(g, px, py + 8, 15, '#10141c', 0.3, 0.5); hoPuff(g, px, py - 5 - 3 * sin(t * 1.8 + i * 1.3), (13 + 6 * hs(i, 3)) * (1 + 0.06 * sin(t * 2.4 + i)), sin(z) > 0.2 ? 0.7 : 0.92, i); }      // 둘레의 벽
  for (i = 0; i < (V.lite ? 3 : 7); i++) { z = i * 2.4 - t * 0.7; var r = R * (0.25 + 0.5 * hs(i, 4)); hoPuff(g, x + cos(z) * r, y + sin(z) * r * 0.6 + 7, 13, 0.24, i); }      // 안은 옅게
  if (big) { z = t * 1.9; r = R * 0.72; var fx = x + cos(z) * r, fy = y + sin(z) * r * 0.56 - 12; for (i = 6; i > 0; i--) { var zz = z - i * 0.17; hoPuff(g, x + cos(zz) * r, y + sin(zz) * r * 0.56 - 11 + 2 * sin(t * 6 + i), 15 - i * 1.3, 0.85 - i * 0.1, i); } hoPuff(g, fx, fy - 4, 17, 0.95, 1); B.soft(g, fx, fy - 5, 13, '#4a1410', 0.8, 0.6); [-4.4, 4.4].forEach(function (d) { B.soft(g, fx + d, fy - 5, 7, '#ff3a1a', 1); ball(g, '#ff4a22', fx + d, fy - 5, 2.4); ball(g, '#ffe6b0', fx + d, fy - 5, 1); }); var da = z + PI / 2; at(g, fx + cos(da) * 7, fy + 3 + sin(da) * 4, Math.atan2(sin(da) * 0.56, cos(da)) + 0.35 * sin(t * 5), 1, function () { stamp(g, hoClub(), -6, -7, 58, 12); }); }
  else for (i = 0; i < 4; i++) { z = i * PI / 2 + 0.6 + t * 0.62; var re = 1.02 - 0.3 * u01(sin(t * 3.3 + i * 1.57)) - 0.3 * pull; hoPunch(g, x + cos(z) * R * re, y + sin(z) * R * 0.64 * re - 8, Math.atan2(-sin(z) * 0.64, -cos(z)), 42, 1, t + i); }
  g.restore(); } });
// 두 팔이 연기가 되어 쏟아져 나간다: 앞장선 주먹 뒤로 굵은 연기 줄기가 꿈틀댄다
X.kind('ho_flow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, X1 = p.tx * 16 + 8, Y1 = p.ty * 16 + 2, i, j, B = K.G, a = 1 - u01((el - 0.55) / 0.35), an = Math.atan2(Y1 - y, X1 - x), n = V.lite ? 9 : 17; if (!B) return; for (j = 0; j < 2; j++) { var h = B.out(u01((el - j * 0.06) / 0.42)), sg = j ? 1 : -1; for (i = n; i >= 0; i--) { var u = h - i * 0.055; if (u <= 0) continue; var w = sg * (15 * sin(PI * u) + 4 * sin(u * 14 - el * 18)); hoPuff(g, x + (X1 - x) * u - sin(an) * w, y - 6 + (Y1 - y) * u + cos(an) * w, (7 + 11 * u) * (1 - i * 0.018), a * 0.95, i); } w = sg * 15 * sin(PI * h); g.globalAlpha = 1; if (h < 1 || el < 0.6) hoPunch(g, x + (X1 - x) * h - sin(an) * w, y - 7 + (Y1 - y) * h + cos(an) * w, an, 52, a, el); } B.puff(g, x, y + 8, f, 3, '#e4e9f0', 0.6, { n: 7, r: 26, s: 11, flat: 1 }); } });
X.kind('ho_grab_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var k = out(f * 3), a = 1 - u01((f - 0.5) * 2); [-1, 1].forEach(function (s) { hoPunch(g, x + s * (38 - 24 * k), y - 1, s > 0 ? PI : 0, 34, a, f * 2); }); g.globalAlpha = 1; if (K.G && f > 0.28) K.G.hit(g, x, y - 4, 16, u01((f - 0.28) / 0.6), '#dfe8f4', 3); } });
// 쇠몽둥이: 연기를 가르고 화면 위에서 내려와 꽂힌다. 그 자리에서 연기가 기둥처럼 솟는다
X.kind('ho_club_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, hit = 0.17, q = u01(el / hit), b = el - hit, i, B = K.G, a = 1 - u01((f - 0.72) / 0.28), big = p.dur > 1, S2 = big ? 1 : 0.62; if (!B) return;
  if (b > 0) { B.soft(g, x, y + 6, 52 * S2, '#10121a', 0.6 * a, 0.5); B.crack(g, x, y + 2, (22 + 26 * B.out(b * 4)) * S2, 4, a, null); for (i = 0; i < (V.lite ? 7 : 15); i++) { var v = u01((b - 0.3 * hs(i, 7)) / (p.dur - hit - 0.1)); if (v <= 0 || v >= 1) continue; var up = (big ? 150 : 60) * (0.35 + 0.65 * hs(i, 5)) * B.out(v); hoPuff(g, x + (hs(i, 3) - 0.5) * (30 + 54 * v) * S2, y - up, (14 + 16 * v) * S2, 0.95 * (1 - v * v), i); } for (i = 0; i < 12; i++) { var z = i * 0.524, r = (18 + 60 * B.out(b / 0.5)) * S2; hoPuff(g, x + cos(z) * r, y + 5 + sin(z) * r * 0.5, 13 * S2 * (1 - u01(b / 0.7)) + 3, 0.9 * (1 - u01(b / 0.7)), i); } B.hit(g, x, y - 2, 38 * S2, u01(b / 0.5), HO.y, 3); B.ring(g, x, y + 5, (10 + 80 * B.out(b / 0.6)) * S2, '#ffffff', 1 - u01(b / 0.6), { w: 5 * (1 - u01(b / 0.6)) + 0.4, sq: 0.5 }); if (!V.lite && b < 0.8) { B.debris(g, x, y + 2, b / 0.8, 6, '#7a6a54', { n: 9, r: 46 * S2, h: 34, s: 3 }); B.sparks(g, x, y, b / 0.8, 4, HO.y, { n: 16, r: 60 * S2, up: 0.9, len: 10 }); } }
  var e = q * q * q, jy = b > 0 && b < 0.2 ? 2.4 * sin(b * 90) * (1 - b / 0.2) : 0; at(g, x + 8 * (1 - e), y + 5 - 190 * (1 - e) + jy, PI / 2 + 0.16 * (1 - e) + 0.05, 1, function () { if (b < 0) B.streak(g, -230, 0, 0, 0, 10, '#eaf0f8', 0.8); g.globalAlpha = a; stamp(g, hoClub(), -118 * (big ? 1 : 0.7), -12 * (big ? 1 : 0.7), 122 * (big ? 1 : 0.7), 24.4 * (big ? 1 : 0.7)); }); g.globalAlpha = 1; } });
// 끝내기: 둘레의 연기가 한가운데로 빨려 들었다가 버섯처럼 하늘로 솟아 천천히 흩어진다
X.kind('ho_end', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, i, n = V.lite ? 12 : 30, k, R = p.big ? 74 : 56, t = V.calmN ? 0 : el; if (!B) return; B.soft(g, x, y + 6, R * 1.3, '#10131a', 0.5 * (1 - f), 0.5);
  for (i = 0; i < n; i++) { var v = u01((el - 0.35 * hs(i, 7)) / (p.dur - 0.4)); if (v <= 0 || v >= 1) continue; k = B.out(v); var cap = i % 3 === 0, h = (cap ? 128 + 18 * hs(i, 3) : 124 * hs(i, 5)) * k, w = cap ? (hs(i, 4) - 0.5) * 120 * k : (hs(i, 4) - 0.5) * 30; hoPuff(g, x + w + 5 * sin(t * 2 + i), y + 2 - h, (cap ? 24 : 15) * (0.6 + 0.6 * k), 0.92 * (1 - v * v * v) * (cap ? 1 : 0.9), i); }
  for (i = 0; i < 16; i++) { var z = i * 0.393, r = (14 + R * 1.3 * B.out(el / 0.7)); hoPuff(g, x + cos(z) * r, y + 6 + sin(z) * r * 0.5, 15 * (1 - u01(el / 1.1)) + 2, 0.9 * (1 - u01(el / 1.1)), i); } B.ring(g, x, y + 5, 14 + R * 1.5 * B.out(el / 0.6), '#ffffff', 1 - u01(el / 0.6), { w: 7 * (1 - u01(el / 0.6)) + 0.4, sq: 0.5 }); if (el < 0.12) B.glow(g, x, y - 6, 80, '#ffffff', 1 - el / 0.12); } });
both(function (big) { K.reg('hook', big, { motion: big ? '연기가 되어 숨어 다니며 치기' : '연기를 깔고 도로 끌어오기',
  cast: function (c) { open(c).dim(2.4).castPose(HO.w).sfx('wind'); if (K.G) K.G.buzz(c, 16); c.ring(c.cx, c.cy + 0.3, big ? 56 : 40, HO.w, { dur: 0.5, inv: true }); c.fx('ho_flow', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, dur: 0.9 }); c.spray(c.ux, c.uy - 0.8, [HO.w, HO.m], 10, c.ang, 0.6, { spd: 60, up: 6, life: 0.7, size: 3 }); },
  beat: function (c) { c.boom('wind').shake(0.16).light(c.cx, c.cy, 40, HO.w, 0.4, 0.4); if (K.G) K.G.buzz(c, [20, 30, 30]); c.at(3, function () { c.at(big ? 3.75 : 2.15, function () { c.fx('ho_end', { x: c.cx, y: c.cy, big: big, dur: 2.6 }); c.wash('#3a4656', 0.25, 0.9); c.sfx('slam').boom('quakeHit').shake(0.32).stop(0.06).flash(HO.w, 0.06); if (K.G) K.G.buzz(c, [80, 40, 150]); }); }); } }); });

// ───────── 아오키지 ─────────
var SI = { b: '#8fdcff', d: '#2f6fa8', w: '#f6fdff', p: '#cdf0ff', n: '#26364a', s: '#e8ecf0' };
function lazy(g) { g.fillStyle = SI.n; g.beginPath(); g.ellipse(-13, 0, 17, 5, 0.05, 0, 7); g.fill(); g.fillStyle = '#e8ecf4'; g.beginPath(); g.ellipse(3, -2, 11, 6.4, -0.12, 0, 7); g.fill(); g.fillStyle = SI.n; g.fillRect(-2, -7, 3, 10); poly(g, [8, -4, 19, 3, 16, 5, 6, 1]); ball(g, '#c98f64', 15, -7, 5.4); ball(g, '#2a2420', 14, -11, 6.4, 3.8); box(g, '#5ac86a', 11, -9, 10, 3.6); }      // 옆으로 누운 큰 몸: 눈가리개를 썼다 (얼굴은 없다)
// 8.9.32 잔손질 (붓은 K.G): 얼음 가시는 먹 테 · 어두운 면 · 푸른 면 · 흰 모서리에 끝의 반짝임, 얼음길에는 빛과 서리, 깨질 때의 고리와 눈가루
function spikes(g, x, y, k, sd, h) { for (var i = -1; i <= 1; i++) { var H = h * k * (i ? 0.62 : 1), bx = x + i * 7, tx = bx + i * 5 + hs(sd, 3) * 3; g.fillStyle = '#123a5c'; poly(g, [bx - 7.4, y + 6, tx, y + 3 - H - 3, bx + 7.4, y + 6]); g.fillStyle = SI.d; poly(g, [bx, y + 5, tx, y + 5 - H, bx + 6, y + 5]); g.fillStyle = SI.b; poly(g, [bx - 6, y + 5, tx, y + 5 - H, bx + 1, y + 5]); g.fillStyle = SI.p; poly(g, [bx - 5, y + 5, tx, y + 5 - H, bx - 2, y + 5]); g.fillStyle = SI.w; poly(g, [bx - 0.6, y + 5, tx - 0.4, y + 5 - H, tx + 0.4, y + 5 - H, bx + 0.8, y + 5]); if (K.G && !i && k > 0.6) K.G.flare(g, tx, y + 5 - H, 6, SI.w, 0.9, sd); } }
X.kind('si_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = 1 - u01((el - p.dur + 0.35) * 2.9), n = p.fan ? 5 : 1, i, k, q = out(el / p.go), L = p.len * 16, B = K.G; for (k = 0; k < n; k++) { var r = p.a + (k - (n - 1) / 2) * 0.36; frame(g, x, y + 5, r, function () { var D = L * (p.fan ? 0.9 : 1) * q, w = p.fan ? 7 : 10; if (B) { g.globalAlpha = a; for (i = 0; i < 4; i++) { B.soft(g, D * (i + 0.5) / 4, 0, 20, '#0a2038', 0.4, 0.6); B.glow(g, D * (i + 0.5) / 4, 0, 18, SI.b, 0.3, 0.6); } B.flare(g, D + 4, 0, 8, SI.w, 0.8 * (1 - u01((el - p.go) * 4)), el * 9); } g.globalAlpha = a * 0.95; g.fillStyle = SI.d; g.beginPath(); g.moveTo(-8, -w - 1.6); for (i = 0; i <= 14; i++) g.lineTo(D * i / 14, -w - 1.6 - 3 * hs(i, k)); g.lineTo(D + 5, 0); for (i = 14; i >= 0; i--) g.lineTo(D * i / 14, w + 1.6 + 3 * hs(i, k + 5)); g.closePath(); g.fill(); g.fillStyle = SI.b; g.fillRect(-7, -w, D + 7, w * 2); g.fillStyle = SI.p; g.fillRect(-7, -w * 0.72, D + 6, w * 0.8); g.fillStyle = SI.w; for (i = 0; i < 8; i++) if (i / 8 < q) at(g, L * (i + 0.4) / 8, (hs(i, 9) - 0.5) * w, -0.5, 1, function () { g.fillRect(-5, -0.5, 10, 1); }); }); } g.globalAlpha = 1;
} });
X.kind('si_ride', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = X.ease(u01(el / p.go)), a = env(el, p.dur, 0.06, 0.25), s = cos(p.a) < -0.1 ? -1 : 1, D = p.len * 16 * q, X0 = x + cos(p.a) * D, Y0 = y + sin(p.a) * D, i; for (i = 0; i < 5; i++) { var v = ((el * 1.3 + i / 5) % 1); g.globalAlpha = a * (1 - v) * 0.9; g.fillStyle = SI.w; at(g, X0 + s * 14 + 9 * v, Y0 - 16 - 20 * v, 0, 0.5 + 0.7 * v, function () { g.fillRect(-4, -4, 8, 1.8); g.fillRect(-4, 2.4, 8, 1.8); poly(g, [2, -3, 4, -3, -2, 3.4, -4, 3.4]); }); } at(g, X0, Y0 + 1, 0.03 * sin(el * 9), [s * 1.1, 1.1], function () { g.globalAlpha = a; lazy(g); }); g.globalAlpha = 1; } });
X.kind('si_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, i, k, n = p.fan ? 5 : 1, B = K.G; if (B) { var mx = x + cos(p.a) * p.len * 8, my = y + sin(p.a) * p.len * 8; if (el < 0.16) B.glow(g, mx, my - 8, 70, SI.b, (1 - el / 0.16) * 0.4); if (el < 0.8) { var rq = el / 0.8; B.ring(g, mx, my + 4, 14 + 80 * B.out(rq), SI.w, (1 - rq) * (1 - rq), { w: 3.4 * (1 - rq) + 0.6 }); if (!V.lite) B.sparks(g, mx, my - 10, rq, 6, SI.w, { n: 16, r: 60, up: 0.9, len: 8 }); } if (!V.lite) { B.drift(g, mx, my + 14, 130, 90, V.calmN ? 0 : time, 7, [SI.w, SI.p], 16, Math.min(1, el * 4) * (1 - u01((el - p.dur + 0.8) / 0.8)), { s: 1.5, fall: 0.4, sway: 5, round: 1 }); for (i = 0; i < 3; i++) B.soft(g, mx + (i - 1) * 34, my + 4, 22, '#e8f8ff', 0.22 * (1 - u01(el / p.dur)), 0.5); } } for (k = 0; k < n; k++) { var r = p.a + (k - (n - 1) / 2) * 0.36; for (i = 1; i <= p.len; i++) { var b = el - i * 0.035; if (b < 0) continue; var up = out(b * 8), a = 1 - u01((b - 0.35) * 2.6), D = i * 16 * (p.fan ? 0.9 : 1); g.globalAlpha = a; spikes(g, x + cos(r) * D, y + 2 + sin(r) * D, up, i + k * 7, p.fan ? 34 : 40); if (b > 0.3) for (var j = 0; j < 3; j++) at(g, x + cos(r) * D + (hs(i + j, k) - 0.5) * 50 * b, y - 12 - 40 * b + 110 * b * b, b * 7 + j, 1, function () { g.globalAlpha = a; col(g, j % 2 ? SI.b : SI.w, [-3, 2, 0, -5, 3, 2]); }); } } g.globalAlpha = 1; } });
// 8.9.36 깨진 뒤 (바닥): 얼음길 위에 깨진 덩이들이 흩어져 남아 천천히 녹고, 녹은 자리가 젖어 반짝이며 찬 김이 낮게 깔린다
X.kind('si_melt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), melt = u01(el / (p.dur - 0.3)), n = p.fan ? 5 : 1, k, i, Lr = p.len * 16, t = V.calmN ? 0 : time; if (!B) return;
  for (k = 0; k < n; k++) { var r = p.a + (k - (n - 1) / 2) * 0.36; frame(g, x, y + 5, r, function () { var m = p.fan ? 6 : 11; for (i = 0; i < m; i++) { var d = Lr * (p.fan ? 0.9 : 1) * (i + 0.5) / m + (hs(i, k + 3) - 0.5) * 8, oy = (hs(i, k + 5) - 0.5) * 16, s = (3.4 + 3.6 * hs(i, k + 7)) * (1 - melt * 0.75), pw = (4 + 5 * hs(i, k + 9)) * (0.4 + 0.6 * melt);
        g.globalAlpha = fade * 0.5 * melt; ball(g, '#2f6fa8', d, oy + 1.5, pw + 1, pw * 0.5 + 0.6); g.globalAlpha = fade * 0.55 * melt; ball(g, SI.b, d, oy + 1.5, pw, pw * 0.5); g.globalAlpha = fade * 0.6 * melt; ball(g, SI.w, d - pw * 0.3, oy + 1, pw * 0.3, pw * 0.12);
        g.globalAlpha = fade; g.fillStyle = '#123a5c'; poly(g, [d - s - 0.8, oy + 2.6, d - s * 0.3, oy - s * 1.1 - 0.8, d + s + 0.8, oy + 2.6]); g.fillStyle = SI.d; poly(g, [d, oy + 2, d - s * 0.3, oy - s * 1.1, d + s, oy + 2]); g.fillStyle = SI.b; poly(g, [d - s, oy + 2, d - s * 0.3, oy - s * 1.1, d + s * 0.2, oy + 2]); g.fillStyle = SI.w; poly(g, [d - s * 0.8, oy + 2, d - s * 0.3, oy - s * 1.1, d - s * 0.45, oy + 2]);
        if (!V.lite && (i + k) % 3 === 0) { var tw = (t * 0.7 + hs(i, k + 11)) % 1; if (tw < 0.2) { g.globalAlpha = 1; B.flare(g, d - s * 0.3, oy - s * 1.1, 3 + 4 * sin(PI * tw / 0.2), SI.w, fade * sin(PI * tw / 0.2), i); } } } }); }
  g.globalAlpha = 1; if (!V.lite) for (i = 0; i < 9; i++) { var v = (t * 0.22 + hs(i, 21)) % 1, d2 = Lr * hs(i, 23), an = p.a + (p.fan ? (hs(i, 25) - 0.5) * 1.4 : 0); B.soft(g, x + cos(an) * d2 + 14 * (v - 0.5), y + 4 + sin(an) * d2 - 5 * v, 13 + 9 * v, '#e8f8ff', 0.26 * sin(PI * v) * fade, 0.5); } } });
X.kind('si_statue', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), a = env(f * p.dur, p.dur, 0.12, 0.06); if (K.G) { K.G.glow(g, q[0], q[1] - 6, 18, SI.b, 0.4 * a); K.G.flare(g, q[0] - 4, q[1] - 16, 5 + 2 * sin(time * 6), SI.w, 0.8 * a, time); } g.globalAlpha = a * 0.72; col(g, SI.b, [q[0] - 10, q[1] + 8, q[0] - 11, q[1] - 12, q[0] - 3, q[1] - 21, q[0] + 8, q[1] - 17, q[0] + 11, q[1] - 2, q[0] + 9, q[1] + 8]); g.globalAlpha = a * 0.85; col(g, SI.w, [q[0] - 8, q[1] + 4, q[0] - 8, q[1] - 11, q[0] - 2, q[1] - 18, q[0] - 4, q[1]]); g.globalAlpha = 1; } });
both(function (big) { K.reg('sindbad', big, { motion: big ? '부챗살 얼음길로 벌판을 얼리기' : '누워서 얼음길을 미끄러지기',
  cast: function (c) { open(c).castPose(SI.b).dim(c.Z + 2.4).sfx('iceShot'); if (K.G) K.G.buzz(c, 16); c.fx('si_road', { x: c.o[0], y: c.o[1], a: c.a0, len: 6, go: c.T[0], fan: big, dur: c.Z + 0.55 }); c.fx('si_ride', { x: c.o[0], y: c.o[1], a: c.a0, len: 6, go: c.T[0], dur: c.T[0] + 0.75 }); },
  beat: function (c, i, L) { if (!L) { c.boom('freeze').shake(0.18).stop(0.03).light(c.cx, c.cy, 40, SI.b, 0.6, 0.3); if (K.G) K.G.buzz(c, [30, 30, 40]); chips(c, [SI.b, SI.w], 4); if (big) (c.ids || []).slice(0, 6).forEach(function (id) { var q = c.pos(id); if (q) c.fx('si_statue', on({ id: id, x: q[0], y: q[1] }, { dur: c.T[1] - c.T[0] })); }); return; } bang(c, true, 'iceBreak', c.cx, c.cy, SI.w, [SI.b, SI.w, SI.d], -PI / 2, 3); c.boom('quakeHit'); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.fx('si_break', { x: c.o[0], y: c.o[1], a: c.a0, len: 6, fan: big, dur: 2 }); c.fx('si_melt', { x: c.o[0], y: c.o[1], a: c.a0, len: 6, fan: big, d: 0.35, dur: 2.8 }); } }); });

// ───────── 프랑키 ─────────
var PO = { b: '#4fb8f0', d: '#1f4a78', r: '#d8402e', rd: '#7a1a14', y: '#ffd24a', w: '#f6fbff', k: '#1a2230', c: '#5a2a1a' };
// 8.9.48 에 다시 그렸다: 대갈못 박힌 쇠팔 (118×64, 주먹이 오른쪽). 붉은 팔뚝 · 쇠 소매 · 네모난 손가락 넷
function poArm() { return bake('po_arm', 118, 64, function (q) { var i; function rr(x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }
  rr(1, 10, 62, 44, 9); q.fillStyle = '#16080c'; q.fill(); rr(3, 12, 58, 40, 7); q.fillStyle = grad(q, 0, 12, 0, 52, [0, '#ffb09a', 0.14, '#f2604a', 0.46, '#d0301f', 0.78, '#8a1612', 1, '#4c0a0c']); q.fill(); q.fillStyle = '#ffffff70'; q.fillRect(8, 16, 46, 2.6);
  for (i = 0; i < 2; i++) { q.fillStyle = '#16080c'; q.fillRect(12 + i * 20, 11, 6, 42); q.fillStyle = grad(q, 0, 12, 0, 52, [0, '#fff6c0', 0.4, '#ffcf4a', 1, '#8a5a10']); q.fillRect(13 + i * 20, 12, 4, 40); } for (i = 0; i < 6; i++) { q.fillStyle = '#5a1010'; q.beginPath(); q.arc(26 + (i % 2) * 20, 22 + Math.floor(i / 2) * 10, 2.3, 0, 7); q.fill(); q.fillStyle = '#ffd8c8'; q.beginPath(); q.arc(25.6 + (i % 2) * 20, 21.4 + Math.floor(i / 2) * 10, 1.3, 0, 7); q.fill(); }
  rr(58, 4, 20, 56, 5); q.fillStyle = '#0e1622'; q.fill(); rr(60, 6, 16, 52, 4); q.fillStyle = grad(q, 0, 6, 0, 58, [0, '#ffffff', 0.2, '#bcd4ea', 0.5, '#6f90b4', 0.85, '#34506e', 1, '#1c2e44']); q.fill(); q.fillStyle = '#2a3e56'; q.fillRect(66, 7, 1.6, 50); q.fillStyle = '#ffffff90'; q.fillRect(67.6, 7, 1, 50);
  for (i = 0; i < 4; i++) { rr(76, 5 + i * 13.6, 38, 14, 4); q.fillStyle = '#0e1622'; q.fill(); rr(77.4, 6.4 + i * 13.6, 35.2, 11.4, 3); q.fillStyle = grad(q, 0, 6 + i * 13.6, 0, 18 + i * 13.6, [0, '#ffffff', 0.25, '#dce6f0', 0.6, '#9fb0c2', 1, '#4e6076']); q.fill(); q.fillStyle = '#3a4a5e'; q.fillRect(95, 7 + i * 13.6, 1.4, 10.4); q.fillStyle = '#ffffffc0'; q.fillRect(80, 8 + i * 13.6, 12, 1.5); q.fillRect(99, 8 + i * 13.6, 9, 1.5); }
  rr(74, 24, 22, 15, 5); q.fillStyle = '#0e1622'; q.fill(); rr(75.4, 25.4, 19.2, 12.2, 4); q.fillStyle = grad(q, 0, 25, 0, 38, [0, '#ffffff', 0.5, '#c0ccd8', 1, '#62748a']); q.fill(); }); }
function poFist(g, s, a) { g.save(); if (a != null) g.globalAlpha *= a; stamp(g, poArm(), -s, -s * 0.27, s, s * 0.542); g.restore(); }
function poBottle() { return bake('po_bottle', 28, 62, function (q) { q.lineJoin = 'round'; function sh(m) { q.beginPath(); q.moveTo(14 - 3.6 + m, 4); q.lineTo(14 + 3.6 - m, 4); q.lineTo(14 + 4 - m, 16); q.quadraticCurveTo(25 - m, 24, 25 - m, 34); q.lineTo(25 - m, 57); q.quadraticCurveTo(25 - m, 61 - m, 20, 61 - m); q.lineTo(8, 61 - m); q.quadraticCurveTo(3 + m, 61 - m, 3 + m, 57); q.lineTo(3 + m, 34); q.quadraticCurveTo(3 + m, 24, 10 + m, 16); q.closePath(); } sh(-1); q.fillStyle = '#0a1a1c'; q.fill(); sh(0.6); q.fillStyle = grad(q, 3, 0, 25, 0, [0, '#8a4a28', 0.25, '#4a1c10', 0.7, '#2a0c08', 1, '#6a3018']); q.fill(); q.fillStyle = '#c8f0e070'; q.fillRect(6.4, 26, 2.6, 30); q.fillStyle = '#ffffffb0'; q.fillRect(6.4, 30, 1.2, 14); q.fillStyle = grad(q, 3, 0, 25, 0, [0, '#ff8a70', 0.4, '#e03424', 1, '#8a1410']); q.fillRect(3.4, 38, 21.2, 11); q.fillStyle = '#fff4d8'; q.fillRect(3.4, 42.4, 21.2, 2); q.fillStyle = '#8a1410'; q.fillRect(9, 1, 10, 5); q.fillStyle = '#ffce5a'; q.fillRect(9.6, 1.4, 8.8, 3.4); }); }
// 변신: 몸 양옆에 몸집만 한 쇠팔 둘이 떠서 함께 움직인다. 이음매에서 김이 새고 콜라 거품이 오른다 (각성은 팔이 더 크고 어깨에 포신이 선다)
X.kind('po_form', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.35), t = V.calmN ? 0 : time, i, w = V.vu[p.tid], B = K.G, big = w && w.u && w.u.sk2F && w.u.sk2F.e.big, x = q[0], y = q[1] - 3, s; if (!B) return; if (big != null) p.big = big; s = (p.big ? 50 : 41) * B.back(u01(el / 0.4)); g.save(); g.globalAlpha *= a; B.shadow(g, x, y + 7, 30, 0.45); B.pool(g, x, y + 5, 32, PO.b, 0.55);
  [-1, 1].forEach(function (d) { var b = 1.8 * sin(t * 5 + d), ax = x + d * 13, ay = y - 13; if (p.big) at(g, x + d * 11, y - 18, -PI / 2 + d * 0.16, 1, function () { g.fillStyle = '#0e1622'; g.fillRect(-2, -5, 21, 10); g.fillStyle = grad(g, 0, -4, 0, 4, [0, '#e8f2fc', 0.4, '#7fa4c8', 1, '#284464']); g.fillRect(-1, -4, 19, 8); g.fillStyle = '#0a101a'; g.beginPath(); g.ellipse(18, 0, 2, 4, 0, 0, 7); g.fill(); B.glow(g, 20, 0, 7, '#ffb040', 0.5 + 0.3 * sin(t * 9 + d)); }); g.globalAlpha = a; ball(g, '#0e1622', ax, ay, 9); ball(g, '#2a78b8', ax, ay, 7.8); ball(g, '#7fd0ff', ax - 1.6, ay - 2, 4.8); ball(g, '#ffffff', ax - 2.6, ay - 3.4, 1.8); at(g, x + d * 24, y + 18 + b - (p.big ? 0 : 3), PI / 2 - d * 0.12, [1, d], function () { poFist(g, s); }); g.globalAlpha = a; for (i = 0; i < 2; i++) { var v = (t * 0.8 + i * 0.5 + (d > 0 ? 0.25 : 0)) % 1; B.soft(g, x + d * (18 + 16 * v), y - 15 - 20 * v, 4 + 8 * v, '#eef6ff', 0.45 * (1 - v)); } });
  for (i = 0; i < 10; i++) { var v = (t * 0.7 + i / 10) % 1, bx = x + (hs(i, 3) - 0.5) * 40, by = y - 10 - 34 * v, br = 1.6 + 2 * hs(i, 5); g.globalAlpha = a * (1 - v); g.fillStyle = '#ffe2a0'; ring(g, bx, by, br, br, 0.7); g.fillStyle = '#ffffff'; g.fillRect(bx - br * 0.5, by - br * 0.6, 0.9, 0.9); } g.restore(); } });
// 콜라: 병이 위에서 거꾸로 꽂혀 꿀꺽꿀꺽 비고, 다 차면 거품이 둘레로 터져 오른다
X.kind('po_cola', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, i, B = K.G, a = env(el, p.dur, 0.06, 0.15), n = p.big ? 3 : 1, full = u01((el - 0.42) / 0.33); if (!B) return; B.glow(g, q[0], q[1] - 4, 30 + 24 * full, '#ffb040', 0.5 * a);
  for (i = 0; i < n; i++) { var u = B.back(u01((el - i * 0.07) / 0.22)), X0 = q[0] + (i - (n - 1) / 2) * 17, Y0 = q[1] - 74 + 42 * u + (u >= 1 ? 1.6 * sin(el * 50) : 0); at(g, X0, Y0, PI + 0.24 * (i - (n - 1) / 2), 1, function () { g.globalAlpha = a; stamp(g, poBottle(), -12, -44, 24, 53); }); }
  for (i = 0; i < (V.lite ? 10 : 26); i++) { var v = u01(el * 2.1 - i * 0.04); if (v <= 0 || v >= 1) continue; var r = (2 + 3.6 * hs(i, 5)) * (0.5 + v), bx = q[0] + (hs(i, 4) - 0.5) * (30 + 60 * v), by = q[1] + 6 - 74 * v * (0.5 + 0.5 * hs(i, 6)); g.globalAlpha = a * (1 - v) * 0.35; ball(g, '#ffd890', bx, by, r); g.globalAlpha = a * (1 - v * v); g.fillStyle = '#fff4d8'; ring(g, bx, by, r, r, 0.9); ball(g, '#ffffff', bx - r * 0.35, by - r * 0.4, r * 0.24); } g.globalAlpha = 1; if (full > 0 && full < 1) { B.ring(g, q[0], q[1] + 5, 12 + 50 * B.out(full), '#ffd24a', 1 - full, { w: 4 * (1 - full) + 0.5 }); B.lines(g, q[0], q[1] - 6, 14 + 14 * full, 34 + 30 * full, 12, 4, '#fff0c0', 1 - full, 0.8); } } });
// 쇠사슬에 달린 주먹이 불을 뿜으며 날아가 꽂혔다가 돌아온다
X.kind('po_rocket', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, x0 = p.ux * 16 + 8, y0 = p.uy * 16 - 2, el = f * p.dur, go = u01(el / p.fly), back = X.ease(u01((el - p.fly - 0.2) / 0.24)), k = go * go * (1 - back), X1 = x0 + (p.hx - x0) * k, Y1 = y0 + (p.hy - y0) * k, an = Math.atan2(p.hy - y0, p.hx - x0), D = Math.sqrt((X1 - x0) * (X1 - x0) + (Y1 - y0) * (Y1 - y0)), i, jl = el > p.fly && el < p.fly + 0.14 ? 3 * sin(el * 120) : 0; if (!B) return; if (!p.hx) return;
  frame(g, x0, y0, an, function () { for (i = 0; i < (D - 30) / 7; i++) { var cy = (go >= 1 ? 5 * sin(i * 0.9 + el * 30) * back : 0); g.fillStyle = '#10161e'; g.beginPath(); g.ellipse(i * 7, cy, 5, i % 2 ? 2 : 3.6, 0, 0, 7); g.fill(); g.strokeStyle = i % 2 ? '#8ea0b4' : '#e4eef8'; g.lineWidth = 1.7; g.beginPath(); g.ellipse(i * 7, cy, 3.5, i % 2 ? 0.8 : 2.2, 0, 0, 7); g.stroke(); }
    var fl = 1 - back; B.streak(g, D - 170 * go, 0, D - 40, 0, 15, '#ff7a1c', 0.9 * fl); for (i = 0; i < 5; i++) at(g, D - 58, (i - 2) * 6, -PI / 2, 1, function () { tongue(g, 0, 0, 26, (70 - Math.abs(i - 2) * 14) * go * fl, V.calmN ? 0 : el * 2, i, ['#e83a10', '#ff8a20', '#ffe08a'], fl); });
    g.translate(D + 20 + jl, 0); g.scale(1, cos(an) < 0 ? -1 : 1); poFist(g, 84); }); g.globalAlpha = 1; } });
// 가슴에서 나가는 별빛: 화면 끝까지 뻗는 굵은 빛줄기와 그 둘레를 도는 별들
X.kind('po_beam', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, x0 = p.ux * 16 + 8, y0 = p.uy * 16 - 6, el = f * p.dur, a = env(el, p.dur, 0.04, 0.3), D = 250 * (B ? B.out(el * 7) : 1), i, t = V.calmN ? 0 : el; if (!B || p.an == null) return;
  frame(g, x0, y0, p.an, function () { var w = (17 + 2.5 * sin(t * 60)) * a; B.glow(g, 20, 0, 60, '#ffb030', 0.5 * a); g.save(); g.globalCompositeOperation = 'lighter'; [2.6, 1.25].forEach(function (m, n) { var h = w * m; g.globalAlpha = a; g.fillStyle = n ? grad(g, 0, -h, 0, h, [0, '#ffd04000', 0.2, '#ffc838a0', 0.38, '#fff0b0', 0.5, '#ffffff', 0.62, '#fff0b0', 0.8, '#ffc838a0', 1, '#ffd04000']) : grad(g, 0, -h, 0, h, [0, '#2a6cff00', 0.22, '#2a7cff70', 0.4, '#ffa020b0', 0.5, '#ffb030', 0.6, '#ffa020b0', 0.78, '#2a7cff70', 1, '#2a6cff00']); g.beginPath(); g.moveTo(2, -h * 0.35); g.quadraticCurveTo(26, -h, 60, -h); g.lineTo(D, -h); g.quadraticCurveTo(D + h * 1.4, 0, D, h); g.lineTo(60, h); g.quadraticCurveTo(26, h, 2, h * 0.35); g.fill(); }); g.restore();
    for (i = 0; i < 4; i++) { var v = (t * 2.6 + i / 4) % 1, d = 20 + (D - 20) * v; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i % 2 ? '#8fd0ff' : '#fff0b0'; g.globalAlpha = a * (1 - v); g.lineWidth = 3; g.beginPath(); g.ellipse(d, 0, 9, 24 + 16 * v, 0, 0, 7); g.stroke(); g.restore(); }
    for (i = 0; i < (V.lite ? 6 : 15); i++) { v = (t * 1.8 + hs(i, 2)) % 1; d = 14 + D * v; var yy = sin(v * 16 + i * 2) * 30, s = 5 + 6 * hs(i, 4); at(g, d, yy, t * 9 + i, 1, function () { var k2; g.beginPath(); for (k2 = 0; k2 < 10; k2++) { var r = k2 % 2 ? s * 0.45 : s, z = k2 * PI / 5; g.lineTo(cos(z) * r, sin(z) * r); } g.closePath(); g.globalAlpha = a; g.fillStyle = '#8a5208'; g.lineWidth = 1.6; g.strokeStyle = '#8a5208'; g.stroke(); g.fillStyle = i % 2 ? '#ffd24a' : '#fff6d0'; g.fill(); }); } B.flare(g, 6, 0, 30 * a, '#ffe08a', a, t * 3); }); g.globalAlpha = 1; } });
// 맞은 자리: 쇠 부딪히는 불꽃과 앞으로 밀려 나간 충격, 부채꼴로 뜯겨 오래 남는 땅
X.kind('po_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.35 : 1, q, i, an = p.a || 0, t = V.calmN ? 0 : time; if (!B) return;
  if (el < 0.12) B.glow(g, x, y - 8, 46, '#ffffff', (1 - el / 0.12) * 0.8); B.glow(g, x, y - 8, 84 * S2, p.big ? '#ff9a20' : '#ff8a2a', (p.big ? 0.3 : 0.6) * (1 - u01(el / 0.7)));
  if (el < 0.6) { q = el / 0.6; B.hit(g, x, y - 8, p.big ? 30 : 40, q, PO.y, 3); for (i = 0; i < 3; i++) { var e = B.out(u01((el - i * 0.06) / 0.5)); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x + cos(an) * (10 + 74 * e), y - 6 + sin(an) * (10 + 74 * e)); g.rotate(an); g.strokeStyle = i ? (p.big ? '#8fd0ff' : '#ffd28a') : '#ffffff'; g.globalAlpha = (1 - q) * (1 - q); g.lineWidth = 7 * (1 - q) + 0.6; g.beginPath(); g.ellipse(0, 0, 12 + 10 * e, (26 + 34 * e) * S2, 0, -1.35, 1.35); g.stroke(); g.restore(); } for (i = 0; i < (V.lite ? 6 : 14); i++) { var z = an + ((i + hs(i, 6)) / 14 - 0.5) * 1.7, r0 = 14 + (50 + 60 * hs(i, 7)) * B.out(el / 0.35); B.streak(g, x + cos(z) * r0 * 0.7, y - 8 + sin(z) * r0 * 0.6, x + cos(z) * (r0 + 26), y - 8 + sin(z) * (r0 + 26) * 0.85, 3, i % 3 ? '#ffe08a' : PO.w, (1 - q)); } }
  if (!V.lite && el < 1) { B.sparks(g, x, y - 8, el, 5, PO.y, { n: 26, r: 84 * S2, up: 0.9, len: 12, w: 1.8 }); B.debris(g, x + cos(an) * 20, y + 2 + sin(an) * 20, el, 8, '#8a7454', { n: 13, r: 64 * S2, h: 44, s: 3.6, dark: '#3a2c1c' }); }
  for (i = 0; i < (V.lite ? 4 : 9); i++) { q = u01((el - 0.04 * i) / (p.dur - 0.5)); if (q <= 0 || q >= 1) continue; z = an + (hs(i, 2) - 0.5) * 1.5; var r = (18 + 58 * hs(i, 3)) * B.out(q) * S2; B.soft(g, x + cos(z) * r, y + 2 + sin(z) * r * 0.7 - 20 * q, 12 + 16 * q, i % 2 ? '#c8b490' : '#e8dcc0', 0.5 * (1 - q)); } } });
X.kind('po_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), k, hot = 1 - u01(el / 2), i, j; if (!B) return; k = B.out(el / 0.22); y += 5; for (i = 0; i < 5; i++) B.soft(g, x + cos(p.a) * i * 15 * k, y + sin(p.a) * i * 15 * k, 22 + i * 4, '#120a08', 0.5 * a, 0.75); frame(g, x, y, p.a, function () { for (i = 0; i < 3; i++) { var z = (i - 1) * 0.1, l = [66, 88, 58][i] * k * (p.big ? 1.25 : 1), P = []; for (j = 0; j <= 6; j++) P.push([cos(z) * l * j / 6, (i - 1) * 9 + sin(z) * l * j / 6 + (j && j < 6 ? (hs(i * 7 + j, 4) - 0.5) * 4 : 0)]); g.globalAlpha = a * 0.85; g.fillStyle = '#7a6044'; band(g, P.map(function (q) { return [q[0], q[1] - 1.2]; }), function (v) { return 7.4 * sin(PI * (0.18 + 0.82 * v)) + 0.3; }); g.fillStyle = '#2a1a12'; band(g, P, function (v) { return 5.2 * sin(PI * (0.18 + 0.82 * v)) + 0.2; }); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; g.fillStyle = p.big ? '#ffb030' : '#ff6a1c'; band(g, P, function (v) { return 2.6 * sin(PI * (0.18 + 0.82 * v)); }); g.restore(); } } for (i = 0; i < 10; i++) { z = (hs(i, 6) - 0.5) * 1.7; l = (40 + 60 * hs(i, 7)) * k; at(g, cos(z) * l, sin(z) * l, i, 1, function () { var s = 2 + 3 * hs(i, 8); g.globalAlpha = a; col(g, '#2c2018', [-s - 1, s, 0, -s - 1, s + 1, s * 0.6]); col(g, '#a08a68', [-s, s * 0.7, 0, -s, s * 0.7, s * 0.3]); }); } }); if (!V.lite) B.embers(g, x + cos(p.a) * 30, y + sin(p.a) * 30, 80, 60, V.calmN ? 0 : time, 5, PO.y, 9, hot * a); g.globalAlpha = 1; } });
both(function (big) { K.reg('popeye', big, { motion: big ? '쇠 거인이 되어 가슴 빛 쏘기' : '콜라를 채우고 쇠주먹 날리기',
  cast: function (c) { open(c).dim(c.Z + 1.8).castPose(PO.b).pose('sink', 0.4, 3).sfx('press'); if (K.G) K.G.buzz(c, 16); c.fx('po_cola', on({ id: c.u.id, x: c.ux, y: c.uy }, { big: big, dur: 0.75 })); c.q = tgt(c); },
  beat: function (c, i, L) { var q = tgt(c); if (!L) { c.wash('#8a5a10', 0.22, 0.6); if (K.G) K.G.buzz(c, [30, 30, 40]); c.boom('buff').shake(0.2).light(c.ux, c.uy, 36, PO.y, 0.6, 0.4).burst(c.ux, c.uy, [PO.w, PO.y, PO.b], 10, { spd: 60, up: 50, life: 0.6, grav: 80 }); q = c.q; if (!big) c.at(c.T[1] - c.T[0] - 0.16, function () { c.sfx('charge'); c.fx('po_rocket', on(c.q, { ux: c.ux, uy: c.uy, fly: 0.16, hx: c.q.x * 16 + 8, hy: c.q.y * 16 - 2, dur: 0.64 })); }); return; } if (big) c.fx('po_beam', { x: c.ux, y: c.uy, ux: c.ux, uy: c.uy, an: Math.atan2(c.q.y - c.uy, c.q.x - c.ux), dur: 0.95 }); q = c.q; var pa = Math.atan2(q.y - c.uy, q.x - c.ux); c.fx('po_boom', { x: q.x, y: q.y, big: big, a: pa, dur: 2 }); c.fx('po_scar', { x: q.x, y: q.y, big: big, a: pa, dur: 4.6 }); c.wash(big ? '#1a4a8a' : '#8a3a08', 0.32, 1); bang(c, true, big ? 'thunder' : 'punch', q.x, q.y, PO.w, [PO.y, PO.b, PO.r], c.ang, 1.4); c.boom('quakeHit'); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.ring(q.x, q.y, 28, PO.y, { dur: 0.35, w: 3 }); } }); });

// ───────── 흰 수염 ─────────
var HE = { w: '#fbfdff', b: '#bcd2f4', d: '#33446e', k: '#161c30', y: '#ffe9b0' };
// 같은 금을 따라 먼저 실금이 달리고 양쪽이 엇갈려 벌어진다. 매번 다시 뽑으면 금이 떨린다.
var heFault = [[-78,54,1],[-45,24,5],[-32,28,8],[-19,8,6],[-11,12,12],[0,0,8],[9,4,6],[20,-12,11],[26,-8,6],[42,-24,4],[57,-21,3],[82,-53,0]];
var heFork = [[0,0,17,-1,25,6,46,-1,54,1,93,-10],[0,0,-12,-10,-22,-8,-33,-23,-58,-25,-85,-44],
  [8,-19,-4,-23,-9,-39,-26,-62],[-12,20,-22,17,-41,31,-55,28,-86,47],[4,9,19,21,31,19,44,31,78,36],
  [28,-32,46,-21,56,-29,80,-30],[-33,-23,-37,-37,-53,-45],[25,6,34,11,59,8],[-41,31,-43,46,-62,60],[46,-1,63,-14,82,-16],
  [19,21,28,17,25,6],[31,19,38,10,35,3],[17,-1,12,8,19,21],[-12,20,-24,9,-21,1,-22,-8],[-24,9,-35,4,-44,8]];
function heGlass(g, scale, reach, gap, a, lite) {
  var i,j,x,y,n,k,v,w,h,b,r = Math.round;
  // 1픽셀 계단으로 가는 가지를 긋고 굵은 틈이 그 뿌리를 덮는다.
  for (i = 0; i < (lite ? 6 : heFork.length); i++) {
    var p = heFork[i], u = u01((reach - (i > 5 ? 0.58 : i > 1 ? 0.22 : 0)) * (i > 5 ? 2.4 : 1.35));
    for (j = 2; j < p.length && j < 2 + u * (p.length - 2); j += 2) {
      var dx = p[j] - p[j-2], dy = p[j+1] - p[j-1];
      n = max(Math.abs(dx), Math.abs(dy));
      g.fillStyle = i > 5 ? '#aff6ff' : HE.w;
      g.globalAlpha = a * (i > 5 ? 0.78 : 1);
      for (k = 0; k < n * min(1, u * (p.length/2 - 1) - j/2 + 1); k++) {
        x = r((p[j-2] + dx*k/n)*scale); y = r((p[j-1] + dy*k/n)*scale);
        w = j < 6 && i < 5 && scale > 0.5 ? 2 : 1;
        g.fillRect(x,y,w,w);
      }
    }
  }
  // 확대할 때 행 사이로 배경이 비치지 않도록 다음 줄에 살짝 포갠다.
  for (i = 1; i < heFault.length; i++) {
    var l = heFault[i-1], m = heFault[i];
    for (y = l[0]; y < m[0]; y++) {
      if (Math.abs(y) > reach * 85) continue;
      v = (y-l[0])/(m[0]-l[0]); x = r(l[1]+(m[1]-l[1])*v);
      if (scale < 1) { g.globalAlpha = a; box(g,HE.w,r(x*scale),r(y*scale),1,1); continue; }
      w = r((l[2]+(m[2]-l[2])*v)*gap); h = w > 4 ? 2 : 1; b = x-w;
      g.globalAlpha = a * 0.45; box(g,'#258aed',b-5,y,2*w+11,1.48);
      g.globalAlpha = a; box(g,'#69eaff',b-3,y,2*w+7,1.48);
      box(g,HE.w,b-2,y,2*w+5,1.48);
      if (w < 2) continue;
      box(g,'#3767ce',b,y,w*2+1,1.48); box(g,'#0a1030',b+h,y,2*w-2*h+1,1.48);
      if (hs(y,2) < 0.26) box(g,hs(y,5)<0.5 ? HE.y : HE.b,x+r((hs(y,4)-0.5)*w),y,1,1);
    }
  }
}
X.kind('he_quake', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var t = f*p.dur, a = u01((p.dur-t)*2.2), u = out(5*t+0.08), gap = (p.big ? 1.25 : 0.74) * out((t-0.045)*3) * a;
  g.save(); g.translate(x,y-16); g.scale(p.s,1); g.translate(22,0);
  heGlass(g,1,u,gap,a,V.lite);
  if (!V.lite && !V.calmN) for (var i=0;i<22;i++) {
    var d = i%2 ? -1 : 1, h = hs(i,3)*72-35, j = Math.round(h - 28*t + 48*t*t);
    var b = Math.round(-h*0.6+d*(7+(10+hs(i,9)*35)*out(t*1.6))), w = 2+i%4;
    g.globalAlpha = a; box(g,'#83dfff',b,j,w,2); box(g,HE.w,b,j,w-1,1); box(g,'#3987bf',b,j+2,1,1);
  }
  g.restore();
} });
X.kind('he_crack_go', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  g.save(); g.translate(x,y-8); heGlass(g,0.28,out(f*4),0,1-f,true); g.restore();
} });
// 물마루는 적이 밀리는 쪽으로 넘어가고, 바닥의 금은 물이 빠진 뒤에도 남는다.
X.kind('he_back', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  var a = env(p.t,p.dur,0.22,0.6), t = p.hit == null ? 0 : max(0,p.t-p.hit), u = u01(p.t/p.wait);
  var q = out(3*t)*u01((p.dur-p.t)/0.95), r = Math.round, i,b,h,d,z;
  g.save(); g.translate(x,y); g.scale(p.s,1);
  for (i=-32;i<12;i++) {
    h = r((96+24*u-0.069*(i+11)*(i+11))*(0.4+0.6*out(u)));
    g.globalAlpha = a*(0.75-0.0014*(i+11)*(i+11));
    box(g,HE.k,-h+r(hs(i,4)*12),i*2,2*h-r(hs(i,9)*10),2);
  }
  if (!V.lite) for (i=0;i<55;i++) {
    g.globalAlpha = a*0.72; b = r(22+(hs(i,6)-0.5)*(114+74*u)); h = r(hs(i,8)*45)-50;
    box(g,i%4 ? HE.b : HE.y,b,h,i%5 ? 1 : 4,1);
  }
  if (p.big && q) {
    z = V.calmN ? 0 : 34*t;
    for (i=-96;i<128;i+=2) {
      d = i-z; h = r(41-q*(41-i*0.38+8*sin(d*0.12)+3*sin(d*0.27)+hs(i,3)*3));
      g.globalAlpha = a*q*0.93;
      box(g,'#123871',i,h,2.4,max(1,63-h)); box(g,'#146fa3',i,h,2.4,13+r(sin(d*0.3)*3));
      box(g,'#26c1d5',i,h,2.4,7); box(g,'#caffff',i,h,2.4,2+r(hs(i,6)*2));
      if (!V.lite && i%6===0) { box(g,HE.w,i,h-r(hs(i,4)*5),3,1); box(g,'#48b8ce',i,h+6,4,1); }
    }
    if (!V.lite) for (i=0;i<82;i++) {
      b = r((hs(i,4)*224+z*1.8)%224)-96; h = r(45-q*(35-b*0.38)+hs(i,7)*22);
      box(g,i%3 ? '#2988ba' : '#8defff',b,h,2+i%7,1);
    }
  }
  if (p.hit == null) {
    g.translate(22,-16); heGlass(g,0.38,u,0,a,true);
    g.globalAlpha = a; h = r(10-8*u); box(g,HE.y,-h,0,h*2+1,1); box(g,HE.w,0,-h,1,h*2+1);
  }
  g.restore();
} });
X.kind('he_son', { L: 0, draw: function (g, p, f, time, V) { var q = F(V, p), a = env(f * p.dur, p.dur, 0.3, 0.3) * 0.6; g.globalAlpha = a; g.fillStyle = HE.y; ring(g, q[0], q[1] + 5, 11, 5, 1.2); g.globalAlpha = 1; } });
// 8.9.36 공용 먼지를 거두고 흰 수염의 것으로: 깨진 허공의 조각이 반짝이며 떨어져 땅에 꽂혔다 스러지고, 땅은 떨리는 겹 물결로 오래 운다
X.kind('he_after', { L: 1, ink: true, battleOnly: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.35 : 1, q, i, j, s = p.s || 1; if (!B) return;
  for (i = 0; i < 4; i++) { q = u01((el - i * 0.22) / 1.3); if (q <= 0 || q >= 1) continue; var R = (14 + 86 * B.out(q)) * S2, n = 28; g.save(); g.globalAlpha *= (1 - q) * (1 - q) * 0.8; g.strokeStyle = i % 2 ? HE.b : HE.w; g.lineWidth = 2.2 * (1 - q) + 0.5; g.beginPath(); for (j = 0; j <= n; j++) { var an = j / n * PI * 2, rr = R * (1 + 0.05 * sin(an * 9 + (V.calmN ? 0 : time * 30) + i)); if (j) g.lineTo(x + cos(an) * rr, y + 5 + sin(an) * rr * 0.56); else g.moveTo(x + cos(an) * rr, y + 5 + sin(an) * rr * 0.56); } g.stroke(); g.restore(); }
  for (i = 0; i < (V.lite ? 8 : 18); i++) { var t0 = 0.05 + 0.5 * hs(i, 2), fall = 0.5 + 0.35 * hs(i, 5), b = el - t0; if (b <= 0) continue; var v = u01(b / fall), u = (hs(i, 3) - 0.5) * 2, sx = x + s * 22 + u * 78 * S2 + s * (-u * 30), sy0 = y - 16 - u * 60 * S2 * 0.9 * (s > 0 ? -1 : -1) * (u > 0 ? 1 : 0.6), gy = y + 4 + (hs(i, 7) - 0.5) * 44,  sy = sy0 + (gy - sy0) * v * v, stay = b - fall, al = stay > 0 ? 1 - u01(stay / 0.9) : 1, ro = stay > 0 ? 0.5 + i : b * (5 + 6 * hs(i, 9)) + i, w = (1.7 + 2.3 * hs(i, 11)) * S2; if (al <= 0) continue;
    g.save(); g.translate(sx, sy); g.rotate(ro); g.globalAlpha = al; g.fillStyle = '#1c3a78'; poly(g, [-w - 0.8, w * 0.5 + 0.8, 0, -w * 1.5 - 1, w + 0.8, w * 0.7 + 0.8]); g.fillStyle = i % 3 ? '#9fe6ff' : HE.w; poly(g, [-w, w * 0.5, 0, -w * 1.5, w, w * 0.7]); g.fillStyle = HE.w; poly(g, [-w * 0.3, w * 0.2, 0, -w * 1.2, w * 0.25, w * 0.1]); g.restore();
    if (stay > 0 && stay < 0.18) B.flare(g, sx, sy, 5 + 6 * (1 - stay / 0.18), HE.w, 1 - stay / 0.18, i); else if (stay <= 0 && i % 3 === 0) B.glow(g, sx, sy, 5, '#9fe6ff', 0.5); } } });
// 치기 전: 주먹 앞의 공기가 떨리는 구슬로 뭉친다. 흰 줄이 빨려 들고 구슬의 테가 떨린다
X.kind('he_grip', { L: 1, ink: true, battleOnly: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, k = f * f, x = q[0] + p.s * 20, y = q[1] - 16, t = V.calmN ? 0 : time, i, r = 4 + 9 * k; if (!B) return;
  B.lines(g, x, y, r + 6 + 34 * (1 - k), r + 18 + 60 * (1 - k), 14, 3, HE.w, 0.25 + 0.5 * k, 0.9); B.glow(g, x, y, r * 2.6, '#9fe6ff', 0.35 * k); B.orb(g, x, y, r * 0.55, HE.w, 0.5 + 0.5 * k);
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = HE.w; for (i = 0; i < 3; i++) { g.globalAlpha = (0.8 - i * 0.22) * (0.4 + 0.6 * k); g.lineWidth = 1.4 - i * 0.3; g.beginPath(); g.ellipse(x + 0.8 * sin(t * 50 + i * 2), y + 0.8 * cos(t * 43 + i), r + i * 2.6, r + i * 2.6 + 0.8 * sin(t * 37 + i), 0, 0, 7); g.stroke(); } g.restore(); } });
both(function (big) { K.reg('hector', big, { motion: big ? '허공을 움켜쥐어 싸움터 기울이기' : '허공에 금을 내고 앞을 막기',
  cast: function (c) { open(c).dim(c.Z + 1.6).castPose(HE.w).pose('back', c.Z, 5).sfx('charge'); if (K.G) K.G.buzz(c, [10, 50, 10, 50, 10]); c.fx('he_grip', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: c.u.face < 0 ? -1 : 1, dur: c.Z, battleOnly: true })); c.sea = c.fx('he_back', { x: c.ux, y: c.uy, s: c.u.face < 0 ? -1 : 1, big: big, wait: c.Z, dur: big ? 2.9 : 2.4, battleOnly: true }); },
  cancel: function (c) { if (c.sea) c.sea.t = c.sea.dur; },
  beat: function (c) { var s = c.u.face < 0 ? -1 : 1; if (c.sea) { c.sea.hit = c.sea.t; c.sea.s = s; } bang(c, big, 'quakeHit', c.ux, c.uy - 1, HE.w, [HE.w, HE.b, HE.y], -PI / 2, 3); c.sfx('iceBreak'); c.fx('he_after', { x: c.ux, y: c.uy, s: s, big: big, dur: 2.4, battleOnly: true }); [0.55, 0.75, 0.95].forEach(function (d) { c.at(d, function (c2) { if (!c2.calm) c2.sfx('tap'); }); }); c.flash(HE.w, 0.08); if (K.G) K.G.buzz(c, [90, 40, 160, 40, 100]); if (!c.calm) [0.3, 0.6].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.18 - 0.06 * j); }); }); c.fx('he_quake', { x: c.ux, y: c.uy, s: s, big: big, dur: big ? 1.46 : 1.15, battleOnly: true }); c.fx('crack', { x: c.ux, y: c.uy + 0.3, r: 44, n: 10, c: HE.w, dur: 1.6 }); if (big) { c.shake(0.45); c.streak(9, s > 0 ? 0.25 : PI - 0.25, HE.w, 0.5, 0.4); } } }); });

// ───────── 마키 ─────────
var LA = { g: '#7fe0b8', d: '#1c4a3a', w: '#f6fff9', s: '#dfe8ee', k: '#1a2024', wood: '#8a4a34', r: '#c23a4a' };
// 8.9.48 에 다시 그렸다. 무기 셋은 구워 둔 그림: 창 (190×26) · 붉은 세 마디 막대의 한 마디 (52×16) · 긴 칼 (170×30). 끝이 오른쪽
function laSpear() { return bake('la_spear', 190, 26, function (q) { q.fillStyle = '#1c0f0c'; q.fillRect(0, 9.6, 140, 6.8); q.fillStyle = grad(q, 0, 10, 0, 16, [0, '#d8946c', 0.4, '#96502f', 1, '#4a2014']); q.fillRect(1, 10.4, 138, 5.2); for (var i = 0; i < 9; i++) { q.fillStyle = '#e8c86a'; q.fillRect(14 + i * 6, 10, 1.6, 6); } q.fillStyle = '#b02a3c'; q.beginPath(); q.moveTo(126, 13); q.quadraticCurveTo(116, 24, 104, 24); q.quadraticCurveTo(114, 18, 120, 13); q.fill(); q.fillStyle = '#16181e'; q.beginPath(); q.moveTo(134, 4); q.lineTo(150, 6); q.lineTo(189, 13); q.lineTo(150, 20); q.lineTo(134, 22); q.fill(); q.fillStyle = grad(q, 0, 5, 0, 21, [0, '#ffffff', 0.49, '#d4e0e8', 0.5, '#8698a6', 1, '#4a5a68']); q.beginPath(); q.moveTo(137, 6); q.lineTo(150, 7.6); q.lineTo(185, 13); q.lineTo(150, 18.4); q.lineTo(137, 20); q.fill(); q.fillStyle = '#e8c86a'; q.fillRect(132, 6.6, 5, 12.8); q.fillStyle = '#8a6420'; q.fillRect(132, 14, 5, 5.4); }); }
function laRod() { return bake('la_rod', 52, 16, function (q) { q.fillStyle = '#2a0810'; q.fillRect(0, 2, 52, 12); q.fillStyle = grad(q, 0, 3, 0, 13, [0, '#ffb8b0', 0.2, '#f0525a', 0.55, '#c02a3c', 1, '#5c0e1e']); q.fillRect(1, 3, 50, 10); [1, 45].forEach(function (x) { q.fillStyle = grad(q, 0, 2, 0, 14, [0, '#fff6cc', 0.45, '#e8c04a', 1, '#8a5a14']); q.fillRect(x, 2, 6, 12); }); q.fillStyle = '#ffffff80'; q.fillRect(8, 4.4, 36, 1.3); }); }
function laSword() { return bake('la_sword', 170, 30, function (q) { q.fillStyle = '#101418'; q.beginPath(); q.moveTo(34, 11); q.quadraticCurveTo(110, 5, 168, 15); q.quadraticCurveTo(110, 20, 34, 20.6); q.fill(); q.fillStyle = grad(q, 0, 8, 0, 20, [0, '#7c909c', 0.4, '#b8c8d2', 0.52, '#f4fbff', 0.62, '#ffffff', 1, '#c8d8e0']); q.beginPath(); q.moveTo(35, 12.2); q.quadraticCurveTo(110, 6.6, 165, 15); q.quadraticCurveTo(110, 18.6, 35, 19.2); q.fill(); q.strokeStyle = '#7fe0b8'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(38, 15.4); for (var i = 1; i < 13; i++) q.quadraticCurveTo(33 + i * 10, 13.6 + (i % 2) * 2.6, 38 + i * 10, 14.6 - i * 0.05); q.stroke(); q.fillStyle = '#101418'; q.fillRect(0, 10.6, 36, 9.6); q.fillStyle = '#2c6a56'; q.fillRect(1, 11.6, 30, 7.6); for (i = 0; i < 6; i++) { q.fillStyle = '#e8f4ee'; q.beginPath(); q.moveTo(3 + i * 5, 15.4); q.lineTo(5.4 + i * 5, 12.4); q.lineTo(7.8 + i * 5, 15.4); q.lineTo(5.4 + i * 5, 18.4); q.fill(); } q.fillStyle = '#8a6420'; q.fillRect(31, 5, 5, 20.6); q.fillStyle = '#ffe08a'; q.fillRect(31.8, 5.8, 2, 19); }); }
function spear(g, l) { stamp(g, laSpear(), -l * 0.55, -l * 0.08, l * 1.16, l * 0.159); }
function staff3(g, l, b, t) { [-1, 0, 1].forEach(function (i) { at(g, i * l * 0.36, i ? Math.abs(i) * 7 * b : 0, i * b * 0.7, 1, function () { stamp(g, laRod(), -l * 0.17, -l * 0.055, l * 0.34, l * 0.105); }); }); g.strokeStyle = '#c8d0d8'; g.lineWidth = 1.4; [-1, 1].forEach(function (i) { g.beginPath(); g.moveTo(i * l * 0.17, 0); g.lineTo(i * l * 0.22, 2.4 * b); g.stroke(); }); }
function longsword(g, l) { stamp(g, laSword(), -l * 0.28, -l * 0.118, l * 1.28, l * 0.226); }
function laFist() { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || im.complete === false || !(im.width > 0)) return null; return bake('la_fist', 157, 117, function (q) { q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'color'; q.fillStyle = '#d8a080'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 117, [0, '#ffffff', 0.6, '#e0f0e8', 1, '#4a7a68']); q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); }); }
var ARMS = [function (g) { spear(g, 66); }, function (g) { staff3(g, 58, 0.55); }, function (g) { longsword(g, 52); }, function (g) { spear(g, 56); }, function (g) { longsword(g, 42); }];
// 던져 올린 무기들이 머리 뒤에서 부채처럼 돌다가 차례로 손에 잡힌다. 쓴 것은 떨어져 땅에 꽂히고, 끝날 때까지 남는다
X.kind('la_arms', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, i, n = p.n, x = q[0], y = q[1], t = V.calmN ? 0.3 : el, B = K.G, a = 1 - u01((el - p.dur + 0.8) / 0.8); if (!B) return;
  for (i = 0; i < n; i++) { var b = el - p.use[i], up = B.back(u01(el * 4 - i * 0.25)), z = -PI / 2 + (i - (n - 1) / 2) * (n > 3 ? 0.55 : 0.75); if (b < -0.05) { var X0 = x + cos(z) * 44 * up, Y0 = y - 6 + sin(z) * 42 * up + 2 * sin(t * 5 + i); B.glow(g, X0, Y0, 20, LA.g, 0.45 * up); at(g, X0, Y0, z + (1 - up) * 6 + 0.1 * sin(t * 3 + i), 1, function () { g.globalAlpha = u01(up); ARMS[i](g); }); } else if (b > 0.28) { var fall = u01((b - 0.28) * 4.5), lx = p.ux * 16 + 8 + (i - (n - 1) / 2) * 19, ly = p.uy * 16 + 12 + (i % 2) * 8, h = 110 * (1 - fall * fall); if (fall >= 1) { B.soft(g, lx, ly + 1, 12, '#0a0c0a', 0.6 * a, 0.4); var e = u01((b - 0.5) / 0.4); if (e < 1) B.ring(g, lx, ly, 4 + 16 * e, LA.g, (1 - e) * a, { w: 1.6, sq: 0.4 }); } at(g, lx, ly - 20 - h + (fall >= 1 ? 1.5 * sin(b * 60) * (1 - u01((b - 0.5) / 0.25)) : 0), PI / 2 + (i % 2 ? 0.16 : -0.14), 1, function () { g.globalAlpha = a; ARMS[i](g); }); } } g.globalAlpha = 1; } });
// 한 수마다: 0 창으로 꿰기 · 1 세 마디 막대로 후려치기 · 2 긴 칼로 긋기 · 3 빈 주먹
X.kind('la_strike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, u = out(el * 9), a = 1 - u01((el - p.dur + 0.24) / 0.24), l = p.len * 16, B = K.G, i, im; if (!B) return; frame(g, x, y - 5, p.a, function () { var fl = cos(p.a) < -0.1 ? -1 : 1; g.scale(1, fl);
  if (p.m === 0) { B.streak(g, -20, 0, l * 1.25 * u, 0, 13, LA.g, a * 0.75); for (i = 0; i < 8; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.75; g.fillStyle = i % 2 ? LA.g : '#ffffff'; g.translate(0, (hs(i, 3) - 0.5) * 44); lens(g, l * u - 60 - 60 * hs(i, 5), l * u + 30 * hs(i, 6), 1.3); g.fill(); g.restore(); } for (i = 1; i < 4; i++) { var e = u01(el * 5 - i * 0.16); if (e > 0 && e < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#c8ffe6'; g.globalAlpha = (1 - e); g.lineWidth = 2.6 * (1 - e) + 0.4; g.beginPath(); g.ellipse(l * i * 0.33, 0, 5 + 5 * e, 14 + 22 * e, 0, 0, 7); g.stroke(); g.restore(); } } g.globalAlpha = a; at(g, l * u - 30, 0, 0, 1, function () { spear(g, 118); }); B.flare(g, l * u + 40, 0, 26 * a + 4, LA.w, a, f * 6); if (!V.lite) B.sparks(g, l * u + 36, 0, f, p.i + 2, LA.w, { n: 12, r: 40, grav: 0, up: 0, len: 9 }); }
  else if (p.m === 1) { var s = p.i % 2 ? 1 : -1, an = -s * (PI / 2) + s * (2.9 * u - 1.45) + (s < 0 ? PI : 0), cx = l * 0.5; for (i = 0; i < 3; i++) B.slash(g, cx, 0, (s > 0 ? 1 : -1) * PI / 2, l * (0.56 - i * 0.09), u01(f * 1.15), i ? '#ff9a9a' : '#ff3a50', { arc: 2.9, w: 0.2 - i * 0.04, sq: 0.62, dir: s }); for (i = 2; i >= 0; i--) at(g, cx - s * cos(PI * max(0, u - i * 0.09)) * l * 0.44, s * sin(PI * max(0, u - i * 0.09)) * 26, s * (u - i * 0.09) * 5, 1, function () { g.globalAlpha = a * (i ? 0.25 : 1); staff3(g, 74, 0.9); }); g.globalAlpha = 1; B.hit(g, cx + (hs(p.i, 3) - 0.5) * 50, s * 12, 26, u01(f * 1.2), '#ff6a7a', p.i); }
  else if (p.m === 2) { var w = p.fin ? 1.25 : 1; if (p.fin) { var tc = u01(el / 0.1); B.soft(g, l * 0.5, 0, 130, '#04120c', 0.5 * a, 0.5); g.save(); g.globalCompositeOperation = 'lighter'; g.rotate(0.05); g.fillStyle = LA.g; g.globalAlpha = a * 0.5; lens(g, -70, -70 + (l + 190) * tc, 12 * (1 - u01(el / 0.7))); g.fill(); g.globalAlpha = a; lens(g, -70, -70 + (l + 190) * tc, 5 * (1 - u01(el / 0.9)) + 0.5); g.fill(); g.fillStyle = '#ffffff'; lens(g, -70, -70 + (l + 190) * tc, 2.4 * (1 - u01(el / 1)) + 0.4); g.fill(); g.restore(); if (el > 0.1 && !V.lite) B.sparks(g, l * 0.5, 0, u01((el - 0.1) / 0.8), 7, LA.g, { n: 26, r: 110, up: 0.3, len: 14, w: 1.6 }); } else B.slash(g, l * 0.5, 16, -PI / 2 + 0.16, l * 0.66 * w, u01(f * 1.05), LA.g, { arc: 2.5, w: 0.24, sq: 0.42 }); for (i = 2; i >= 0; i--) { var v = max(0, u - i * 0.12); at(g, -14 + l * 1.04 * v, p.fin ? 3 : -30 * sin(PI * v) + 8, p.fin ? 0.05 : -0.9 + 1.7 * v, 1, function () { g.globalAlpha = (i ? 0.25 : 1) * (1 - u01((el - 0.2) / 0.22)); longsword(g, p.fin ? 104 : 84); }); } }
  else { im = laFist(); var h = u01(el / 0.09); h = h * h * h; var X0 = l * 0.62 - 70 * (1 - h), fa = 1 - u01((el - 0.3) / 0.25); B.streak(g, X0 - 190 * h, 0, X0 + 10, 0, 22, LA.g, 0.7 * fa); g.globalAlpha = fa; if (im) stamp(g, im, X0 - 98, -38, 104, 77.5); else { ball(g, '#f0c0a0', X0 - 24, 0, 24, 20); } g.globalAlpha = 1; if (h >= 1) { var b = el - 0.09; for (i = 0; i < 6; i++) { var e2 = u01((b - i * 0.045) / 0.5); if (e2 <= 0 || e2 >= 1) continue; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i % 2 ? LA.g : '#ffffff'; g.globalAlpha = (1 - e2) * 0.95; g.lineWidth = 6 * (1 - e2) + 0.6; g.beginPath(); g.ellipse(X0 + 6 + i * 21 + 16 * e2, 0, 7 + 8 * e2, (20 + i * 9) * (0.6 + 1.1 * B.out(e2)), 0, 0, 7); g.stroke(); g.restore(); } B.hit(g, X0 + 4, 0, 44, u01(b / 0.5), LA.g, 4); B.lines(g, X0, 0, 26 + 40 * u01(b * 3), 80 + 80 * u01(b * 3), 18, 5, '#eafff6', (1 - u01(b / 0.4)), 0.8); if (!V.lite) B.sparks(g, X0, 0, u01(b / 0.8), 6, LA.w, { n: 26, r: 110, grav: 30, up: 0.2, len: 13, w: 1.7 }); } } }); g.globalAlpha = 1; } });
// 땅의 자국. 긴 칼: 한 줄로 곧게 갈라진 틈에서 풀빛이 샌다. 빈 주먹: 밀려난 공기가 풀을 눕힌 겹겹의 호가 앞으로 이어진다
X.kind('la_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / (p.dur - 1)), l = p.len * 16 + 34, k, i, j, t = V.calmN ? 0 : time; if (!B) return; k = B.out(el / 0.16); for (i = 0; i < 6; i++) { B.soft(g, x + cos(p.a) * l * k * (i + 0.5) / 6, y + 5 + sin(p.a) * l * k * (i + 0.5) / 6, 30, '#050f0a', 0.45 * a, 0.75); B.glow(g, x + cos(p.a) * l * k * (i + 0.5) / 6, y + 5 + sin(p.a) * l * k * (i + 0.5) / 6, 28, LA.g, 0.38 * hot * a, 0.7); }
  frame(g, x, y + 5, p.a, function () { if (!p.fist) { var P = []; for (i = 0; i <= 14; i++) P.push([-16 + (l + 16) * k * i / 14, 2.2 * (hs(i, 3) - 0.5)]); function wd(m) { return function (v) { return m * sin(PI * Math.min(1, v * 0.96 + 0.04)); }; } g.globalAlpha = a * 0.9; g.fillStyle = '#8a7a58'; band(g, P.map(function (q) { return [q[0], q[1] - 2]; }), wd(6)); g.fillStyle = '#3a3222'; band(g, P.map(function (q) { return [q[0], q[1] + 1.4]; }), wd(5.4)); g.globalAlpha = a; g.fillStyle = '#04100a'; band(g, P, wd(4)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; g.fillStyle = '#2aa878'; band(g, P, wd(3.2)); g.fillStyle = '#c8ffe6'; band(g, P, wd(1.1)); g.restore(); }
    else for (i = 0; i < 7; i++) { var X0 = 22 + i * 16, h = (15 + i * 5.5) * k, e = u01(k * 7 - i); if (!e) continue; g.globalAlpha = a * 0.85 * e; g.lineCap = 'round'; g.globalAlpha *= 0.3 + 0.7 * hot; g.strokeStyle = '#2c4426'; g.lineWidth = 3; g.beginPath(); g.ellipse(X0 - 10, 1.4, 15, h, 0, -1.25, 1.25); g.stroke(); g.strokeStyle = '#9ac07a'; g.lineWidth = 2; g.beginPath(); g.ellipse(X0 - 10, -0.6, 15, h, 0, -1.2, 1.2); g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot * e; g.strokeStyle = LA.g; g.lineWidth = 1.2; g.beginPath(); g.ellipse(X0 - 10, 0, 15, h, 0, -1.1, 1.1); g.stroke(); g.restore(); } });
  if (!V.lite) { B.embers(g, x + cos(p.a) * l * 0.5, y + 8 + sin(p.a) * l * 0.5, Math.abs(cos(p.a)) * l + 20, 64, t, 6, LA.g, 13, hot * a); if (el < 0.9) for (i = 0; i < 4; i++) B.debris(g, x + cos(p.a) * l * (i + 0.5) / 4, y + 4 + sin(p.a) * l * (i + 0.5) / 4, el / 0.9, 8 + i, '#8a7a58', { n: 4, r: 26, h: 30, s: 2.8, dark: '#2a2418' }); } g.globalAlpha = 1; } });
both(function (big) { K.reg('lancelot', big, { motion: big ? '무기 다섯을 버리고 빈 주먹으로' : '창과 막대와 긴 칼을 바꿔 들기',
  cast: function (c) { open(c).dim(c.Z + 1.9).castPose(LA.g).sfx('swoosh'); if (K.G) K.G.buzz(c, 16); var T = c.T; c.fx('la_arms', on({ id: c.u.id, x: c.ux, y: c.uy }, { n: big ? 5 : 3, use: big ? T.slice(0, 5) : [T[0], T[1], T[4]], ux: c.ux, uy: c.uy, dur: c.Z + 3.4 })); },
  beat: function (c, i, L) { var m = big ? (L ? 3 : [0, 1, 2, 0, 2][i]) : i === 0 ? 0 : L ? 2 : 1; c.fx('la_strike', { x: c.o[0], y: c.o[1], a: c.a0, len: big ? 6 : 5, m: m, i: i, fin: L && !big, dur: L ? 1.1 : 0.42 }); if (L) { bang(c, true, big ? 'punch' : 'slash', c.cx, c.cy, LA.w, [LA.g, LA.w, LA.s], c.a0, 1.4); c.boom('quakeHit'); c.fx('la_rift', { x: c.o[0], y: c.o[1], a: c.a0, len: big ? 6 : 5, fist: big, dur: 4.6 }); c.wash('#0a4a34', 0.34, 1); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } else { c.boom(m === 1 ? 'hit' : m ? 'slash' : 'sword').shake(0.17).stop(i ? 0.02 : 0.05).light(c.cx, c.cy, 36, LA.g, 0.5, 0.2); if (K.G) K.G.buzz(c, 24); } chips(c, [LA.g, LA.w], 3); } }); });

// ───────── 에렌 ─────────
var SP = { y: '#ffe04a', w: '#fffde0', o: '#d8862a', k: '#3a1e16', m: '#8a4a34', m2: '#b86a4a', s: '#f4ece4', h: '#a8e8f0' };
// 8.9.36 에렌을 다시 그렸다. 거인의 온몸 그림자(titan)는 거뒀다: 벼락 속에서 내려오는 큰 주먹 하나와 찍힌 자국, 오르는 김만 그린다.
// 큰 주먹과 팔뚝. 나아가는 쪽이 +x, 주먹 끝이 원점. hard 면 굳은(하늘빛) 주먹
function spFist(g, hard) { var i, fc = hard ? '#cfeef4' : SP.m, f2 = hard ? '#ffffff' : SP.m2, f3 = hard ? '#7ab8c8' : '#5a2a1e';
  g.fillStyle = SP.k; poly(g, [-96, -10, -22, -14, -22, 14, -96, 10]); g.fillStyle = SP.m; poly(g, [-96, -8, -22, -12, -22, 12, -96, 8]); g.fillStyle = '#4a2218'; poly(g, [-96, 3, -22, 5, -22, 12, -96, 8]); g.fillStyle = '#d89a78'; poly(g, [-96, -8, -22, -12, -22, -10, -96, -6.6]);
  g.fillStyle = SP.m2; for (i = 0; i < 4; i++) poly(g, [-90 + i * 17, -7 + i * 0.4, -76 + i * 17, -9.4 - i * 0.3, -70 + i * 17, -2, -84 + i * 17, 0]); g.fillStyle = '#5a2a1e'; for (i = 0; i < 4; i++) poly(g, [-88 + i * 17, 3, -74 + i * 17, 2, -70 + i * 17, 8.4 + i * 0.3, -84 + i * 17, 7]);
  g.fillStyle = SP.k; g.beginPath(); g.moveTo(-26, -17); g.quadraticCurveTo(-4, -20, 6, -16); g.quadraticCurveTo(13, -9, 12, 0); g.quadraticCurveTo(13, 9, 6, 16); g.quadraticCurveTo(-4, 20, -26, 17); g.closePath(); g.fill();
  g.fillStyle = fc; g.beginPath(); g.moveTo(-24, -15); g.quadraticCurveTo(-4, -18, 5, -14); g.quadraticCurveTo(11, -8, 10, 0); g.quadraticCurveTo(11, 8, 5, 14); g.quadraticCurveTo(-4, 18, -24, 15); g.closePath(); g.fill();
  for (i = 0; i < 4; i++) { ball(g, SP.k, 6, -11.4 + i * 7.6, 5, 4.4); ball(g, f2, 6.6, -11.4 + i * 7.6, 3.8, 3.3); }
  g.fillStyle = f3; for (i = 0; i < 3; i++) g.fillRect(-14, -7.6 + i * 7.6, 15, 1.1); ball(g, SP.k, -10, 15, 8, 4.6); ball(g, fc, -10, 14.4, 6.6, 3.4);
  if (hard) { g.fillStyle = '#ffffff'; poly(g, [-20, -12, -2, -14, -8, -9, -22, -8]); } }
// 벼락 속에서 비스듬히 내려꽂히는 주먹: 내려오고 (hit), 잠깐 눌렀다가, 김이 되어 흩어진다
X.kind('sp_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = u01(el / p.hit), k = q * q * q, b = el - p.hit, gone = b > 0.08 ? u01((b - 0.08) / 0.26) : 0, a = u01(el / 0.06) * (1 - gone), S = p.s, d = 130 * (1 - k), i, t = V.calmN ? 0 : time; if (!B) return;
  if (b < 0) B.shadow(g, x, y + 2, (10 + 16 * k) * S, 0.45 * k);
  g.save(); g.translate(x, y - 4); g.rotate(p.a); g.translate(-d - 6, 0); g.scale(S, S * (cos(p.a) < 0 ? -1 : 1)); g.globalAlpha = a; spFist(g, p.hard); g.restore(); g.globalAlpha = 1;
  if (!V.lite || b > 0) for (i = 0; i < (V.lite ? 4 : 9); i++) { var u = i / 9, dd = d + 18 + u * 84 * S, px = x - cos(p.a) * dd + (hs(i, 3) - 0.5) * 16 * S, py = y - 4 - sin(p.a) * dd + (hs(i, 5) - 0.5) * 16 * S, v = (t * 0.9 + hs(i, 7)) % 1; B.soft(g, px + 6 * sin(v * 6 + i), py - 18 * v - 26 * gone, (6 + 9 * v + 10 * gone) * S, '#ffffff', (0.3 + 0.35 * gone) * (1 - v * 0.6) * u01(el / 0.1) * (1 - u01((b - 0.3) / 0.3)), 1); }
  if (b >= 0 && b < 0.3) { var h = b / 0.3; B.glow(g, x, y - 2, 34 * S, p.hard ? SP.h : SP.y, (1 - h) * 0.6); B.ring(g, x, y + 5, (10 + 50 * B.out(h)) * S, SP.w, (1 - h) * (1 - h), { w: 3 * (1 - h) + 0.5 }); B.lines(g, x, y - 2, 16 * S + 20 * h, 30 * S + 40 * h, 10, 3, SP.w, (1 - h) * 0.7, 0.8); if (!V.lite) B.debris(g, x, y + 4, h, 5 + (p.hard ? 1 : 0), '#6a5440', { n: 8, r: 34 * S, h: 26, s: 2.8 }); } } });
// 주먹이 찍힌 자리 (바닥): 손마디 넷의 우묵한 자국과 금, 뜨거운 살이 남긴 김이 오래 오른다
X.kind('sp_dent', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), k, i, S = p.s, t = V.calmN ? 0 : time; if (!B) return; k = B.out(el / 0.12);
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, 30 * S * k, '#0c0a06', 0.65, 0.6);
  g.save(); g.translate(x, y + 5); g.scale(1, 0.66); g.rotate(p.a + PI / 2); g.globalAlpha = fade * 0.85; g.fillStyle = '#14100a'; g.beginPath(); g.ellipse(0, 0, 17 * S * k, 12 * S * k, 0, 0, 7); g.fill(); for (i = 0; i < 4; i++) { ball(g, '#0a0806', (-11.4 + i * 7.6) * S, -8 * S, 4.6 * S * k, 4.2 * S * k); ball(g, '#2c2416', (-11.4 + i * 7.6) * S, -7 * S, 3 * S * k, 2.4 * S * k); } g.globalAlpha = fade * 0.6; g.strokeStyle = '#b8a880'; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 0, 18.5 * S * k, 13.5 * S * k, 0, 0.3, 2.8); g.stroke(); g.restore();
  g.globalAlpha = fade; B.crack(g, x, y + 3, 30 * S * k, 7 + (p.hard ? 2 : 0), 0.85, el < 1.1 ? SP.y : null);
  for (i = 0; i < (V.lite ? 3 : 7); i++) { var v = (t * 0.5 + hs(i, 3)) % 1, live = 1 - u01((el - p.dur + 1.2) / 1.2); B.soft(g, x + (hs(i, 5) - 0.5) * 34 * S + 7 * sin(v * 5 + i), y + 2 - 46 * v * S, (5 + 11 * v) * S, '#ffffff', 0.34 * (1 - v) * u01(v * 6) * live * u01(el / 0.2), 1); }
  g.restore(); } });
// 거인의 힘이 남아 있는 동안 (wForm): 몸은 그리지 않는다. 발밑이 달아오르고 김이 오르며 이따금 노란 번개가 튄다
X.kind('sp_titan', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, w = V.vu[p.tid], u = w && w.u, big = u && u.sk2F ? u.sk2F.e.big : p.big, a = env(el, p.dur, 0.3, 0.5), t = V.calmN ? 0 : time, i, sd; p.big = big; if (!B) return;
  B.soft(g, q[0], q[1] + 5, 24, '#1a0e08', 0.4 * a, 0.5); B.glow(g, q[0], q[1] + 4, 26 + 3 * sin(t * 4), big ? SP.h : SP.y, 0.3 * a, 0.5); B.ring(g, q[0], q[1] + 5, 20 + 2 * sin(t * 3), big ? SP.h : SP.y, 0.35 * a, { w: 1.2, sq: 0.5 });
  for (i = 0; i < (V.lite ? 3 : 7); i++) { var v = (t * 0.55 + i / 7) % 1; B.soft(g, q[0] + (hs(i, 3) - 0.5) * 34 + 6 * sin(v * 5 + i), q[1] - 2 - 48 * v, 6 + 10 * v, '#ffffff', a * (1 - v) * u01(v * 5) * 0.32, 1); }
  if (!V.calmN && !V.lite) { sd = Math.floor(t * 7); if (hs(sd, 5) > 0.55) B.bolt(g, q[0] + (hs(sd, 1) - 0.5) * 30, q[1] + 6, q[0] + (hs(sd, 2) - 0.5) * 24, q[1] - 14 - 18 * hs(sd, 3), SP.y, 0.8 * a, sd, { jit: 4, w: 1, fork: 1 }); } } });
// 8.9.32 잔손질 (붓은 K.G): 화면 위에서 떨어지는 굵은 번개 기둥과 갈래, 땅을 타고 퍼지는 번개, 김과 먼지
X.kind('sp_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - 0.22) / 0.4), sd = V.calmN ? 2 : Math.floor(el * 24), i, top = Math.max(150, y + 6 - (V.cam.y - 20)), q; if (!B) return;
  if (a > 0) { B.pillar(g, x, y + 6, 22 * a, top, SP.y, a); B.pillar(g, x, y + 6, 9 * a, top, SP.w, a); if (!V.calmN) for (i = 0; i < 2; i++) B.bolt(g, x + (hs(i, sd) - 0.5) * 30, y - top, x, y, i ? SP.w : SP.y, a, sd + i, { jit: 12, segs: 9, w: 2.2, fork: 3 }); for (i = 0; i < 7; i++) { var z = i * 0.9 + 0.2, r = 62 * out(el * 8); B.bolt(g, x, y - 2, x + cos(z) * r, y + 2 + sin(z) * r * 0.62, SP.y, a, sd + i + 3, { jit: 5, w: 1.4, fork: 1 }); } }
  if (el < 0.16) B.glow(g, x, y - 10, 70, SP.y, (1 - el / 0.16) * 0.5);
  if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 4, 10 + 66 * B.out(q), SP.w, (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (!V.lite) B.sparks(g, x, y - 6, q, 4, SP.y, { n: 16, r: 50, up: 0.9, len: 9 }); }
  q = u01(el / p.dur); for (i = 0; i < (V.lite ? 2 : 4); i++) B.dust(g, x + (i - 1.5) * 18, y - 2 - 24 * q, q, 61 + i, 0.5 * (1 - q * q), false, ['#b8b0a8', '#e8e2dc', '#ffffff']); } });
// 번개를 부르기 전: 몸 둘레에 튀는 작은 번개와 모여드는 빛. 끝난 자리에는 터짐과 김, 먼지가 남는다
X.kind('sp_charge', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, k = f * f, sd = V.calmN ? 1 : Math.floor(time * 18), i; if (!B) return; B.pool(g, q[0], q[1] + 4, 14 + 16 * k, SP.y, 0.6 * k); B.lines(g, q[0], q[1] - 10, 14 + 40 * (1 - k), 26 + 60 * (1 - k), 12, 3, SP.w, 0.2 + 0.5 * k, 0.8); if (!V.calmN) for (i = 0; i < 3; i++) B.bolt(g, q[0] + (hs(i, sd) - 0.5) * 30, q[1] - 30 * hs(i, sd + 1), q[0] + (hs(i, sd + 2) - 0.5) * 30, q[1] - 30 * hs(i, sd + 3), SP.y, 0.4 + 0.6 * k, sd + i, { jit: 4, w: 1, fork: 1 }); if (f > 0.75) B.flare(g, q[0], q[1] - 30 - 40 * (f - 0.75), 10 + 40 * (f - 0.75), SP.w, (f - 0.75) / 0.25, 0.3); } });
X.kind('sp_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.35 : 1, q, i, sd = V.calmN ? 2 : Math.floor(el * 22); if (!B) return;
  if (el < 0.12) B.glow(g, x, y - 8, 56 * S2, SP.y, (1 - el / 0.12) * 0.5);
  if (el < 0.45 && !V.calmN) for (i = 0; i < 6; i++) { var z = i * 1.05 + 0.3; B.bolt(g, x, y - 4, x + cos(z) * 58 * S2, y + sin(z) * 36 * S2, SP.y, 1 - el / 0.45, sd + i, { jit: 6, w: 1.5, fork: 1 }); }
  if (el < 0.6) { q = el / 0.6; B.ring(g, x, y + 4, (10 + 70 * B.out(q)) * S2, SP.w, (1 - q) * (1 - q), { w: 3.6 * (1 - q) + 0.6 }); }
  if (!V.lite && el < 0.9) { B.sparks(g, x, y - 8, el / 0.9, 6, SP.y, { n: 16, r: 52 * S2, up: 0.9, len: 9 }); B.debris(g, x, y + 2, el / 0.9, 9, '#7a5c48', { n: 12, r: 44 * S2, h: 32, s: 3.2 }); }
  for (i = 0; i < (V.lite ? 3 : 7); i++) { q = u01((el - 0.1 - i * 0.07) / (p.dur - 0.6)); if (q > 0 && q < 1) B.soft(g, x + (hs(i, 4) - 0.5) * 60 * S2 + 8 * sin(q * 4 + i), y - 6 - 56 * q * S2, (9 + 16 * q) * S2, '#ffffff', 0.4 * (1 - q) * u01(q * 7), 1); } } });
both(function (big) { K.reg('spartacus', big, { motion: big ? '거인이 되어 외치고 뛰어내리기' : '번개를 맞고 거인이 되어 후려치기',
  cast: function (c) { open(c).dim(c.Z + 1.8).castPose(SP.y).pose('sink', 0.4, 3).sfx('charge'); c.fx('sp_charge', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.T[0] })); if (K.G) K.G.buzz(c, [10, 40, 10, 40, 10]); [1, 2].forEach(function (i) { var s = i % 2 ? 1 : -1; c.at(c.T[i] - 0.18, function () { c.sfx('swoosh'); c.fx('sp_fist', { x: c.ux + s * 1.5, y: c.uy + 0.5, a: PI / 2 - s * 0.62, s: 0.82, hard: big, hit: 0.18, dur: 0.75 }); }); }); if (big) { c.at(c.T[3] - 0.45, function () { c.pose('hop', 0.45, 20).sfx('leap'); }); c.at(c.T[3] - 0.2, function () { c.fx('sp_fist', { x: c.ux, y: c.uy + 0.8, a: PI / 2 - 0.12, s: 1.25, hard: 1, hit: 0.2, dur: 0.85 }); }); } },
  beat: function (c, i, L) { var x = c.ux, y = c.uy; if (!i) { c.fx('sp_bolt', { x: x, y: y, dur: 0.65 }); c.boom('thunder').boom('quakeHit').shake(0.36).stop(0.06).flash(SP.w, 0.09).light(x, y, 44, SP.y, 0.8, 0.4); if (K.G) K.G.buzz(c, [60, 30, 100]); if (big) c.at(0.12, function () { c.sfx('shout').ring(x, y, 72, SP.y, { dur: 0.6, w: 3 }); }); c.who(true, function (px, py) { c.burst(px, py - 0.4, [SP.y, SP.w], 5, { spd: 30, up: 40, life: 0.6 }); }, 6); return; } if (big && L) { c.fx('sp_fin', { x: x, y: y + 0.8, big: 1, dur: 2.1 }); c.fx('sp_dent', { x: x, y: y + 0.8, a: PI / 2 - 0.12, s: 1.25, hard: 1, dur: 2.8 }); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.16); }); bang(c, true, 'quakeHit', x, y, SP.w, [SP.m2, SP.y, SP.s], -PI / 2, 3); c.fx('shock', { x: x, y: y + 0.2, r0: 10, r: 62, w: 6, c: SP.w, dust: SP.m2, dur: 0.5 }); return; } var s = i % 2 ? 1 : -1; c.fx('sp_dent', { x: x + s * 1.5, y: y + 0.5, a: PI / 2 - s * 0.62, s: 0.82, hard: big, dur: c.Z - c.T[i] + 2.4 }); c.light(x + s * 1.5, y + 0.5, 40, big ? SP.h : SP.y, 0.7, 0.3); c.boom('slam').shake(L ? 0.34 : 0.24).stop(L ? 0.07 : 0.04); if (K.G) K.G.buzz(c, L ? [80, 40, 150] : 30); chips(c, [SP.y, SP.m2, SP.w], 4); if (L) { c.fx('sp_fin', { x: x + s * 1.5, y: y + 0.5, dur: 1.9 }); c.boom('quakeHit').flash(SP.y, 0.07); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } } }); });

// ───────── 아르민 ─────────
var OD = { g: '#6fd05a', d: '#2c5a24', y: '#ffd84a', r: '#ff5a3a', w: '#f8fff0', c: '#4a8a44', k: '#1c2418', s: '#dfe8f0' };
// 8.9.48 에 다시 그렸다. 신호탄: 불꽃을 튀기며 하늘로 올라가 굽어 떨어지고, 뒤로 굵은 빛깔 연기가 뭉게뭉게 남아 천천히 흩어진다
X.kind('od_flare', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, X1 = p.tx * 16 + 8, Y1 = p.ty * 16 + 4, B = K.G, n = V.lite ? 14 : 30; if (!B) return; p.cs.forEach(function (cl, k) { var q = u01((el - k * 0.05) / p.go), sp = (k - (p.cs.length - 1) / 2) * 34, i, dk = B.tone(cl, -0.45), lt = B.tone(cl, 0.45); function P(t) { return [x + (X1 - x) * t + sp * sin(PI * t), y - 12 + (Y1 - y + 12) * t - 112 * sin(PI * t)]; }
    for (i = 0; i < n; i++) { var t = i / n, born = t * p.go + k * 0.05, age = el - born; if (t > q || age < 0) continue; var z = P(t), v = u01(age / (p.dur - p.go)), r = 4 + 12 * B.out(age / 0.7) + 5 * v, wx = 7 * sin(i * 1.7 + age * 1.6) * v + 10 * v, al = (1 - v) * (1 - v * 0.3); B.soft(g, z[0] + wx + 1.5, z[1] + 2.5 - 9 * v, r, dk, 0.55 * al); B.soft(g, z[0] + wx, z[1] - 9 * v, r * 0.9, cl, 0.8 * al); B.soft(g, z[0] + wx - r * 0.2, z[1] - 9 * v - r * 0.3, r * 0.5, lt, 0.6 * al); }
    var H = P(q); if (q < 1) { B.orb(g, H[0], H[1], 8, cl, 1); B.flare(g, H[0], H[1], 34, '#ffffff', 1, el * 9); B.sparks(g, H[0], H[1], (el * 6) % 1, Math.floor(el * 6) + k, lt, { n: 9, r: 26, up: 0.1, len: 8 }); } else { var b = el - p.go - k * 0.05; B.pool(g, X1 + sp * 0.3, Y1 + 5, 46, cl, 0.9 * (1 - u01(b / 1.3))); B.hit(g, X1 + sp * 0.3, Y1 - 2, 34, u01(b / 0.5), cl, k + 2); for (i = 0; i < 6; i++) { v = u01((b - i * 0.06) / 1.1); if (v > 0 && v < 1) B.soft(g, X1 + sp * 0.3 + (hs(i, k) - 0.5) * 44 * v, Y1 - 8 - 40 * v * hs(i, 5), 10 + 16 * v, i % 2 ? cl : lt, 0.55 * (1 - v)); } } }); g.globalAlpha = 1; } });
// 줄을 타고 나는 병사: 소환되는 조사병과 같은 그림을 크게 찍는다 (오른쪽을 본다)
function odRider(g, sz) { var cv = null; try { cv = DS.spriteCanvas('sk2_od_scout', null, { hd: 1, pose: 'atk' }); } catch (e) { return; } if (!cv) return; g.imageSmoothingEnabled = true; g.drawImage(cv, -sz / 2, -sz * 0.62, sz, sz); }
// 신호탄의 초록 연기 덩이
function odGreen(n) { var s = hoCloud(n); return s && bake('od_green' + n, 64, 56, function (q) { stamp(q, s, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 56, [0, '#b8f09a', 0.5, '#74cc5c', 1, '#3a8a34']); q.fillRect(0, 0, 64, 56); q.globalCompositeOperation = 'destination-in'; stamp(q, s, 0, 0); }); }
// 화약의 검은 연기: 스모커의 연기 덩이를 그을린 빛으로 물들인 것
function odSoot(n) { var s = hoCloud(n); return s && bake('od_soot' + n, 64, 56, function (q) { stamp(q, s, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 56, [0, '#8a7468', 0.6, '#5c463e', 1, '#3a2622']); q.fillRect(0, 0, 64, 56); q.globalCompositeOperation = 'destination-in'; stamp(q, s, 0, 0); }); }
// 갈고리 줄이 팽팽해지고, 병사들이 흰 김을 뿜으며 그 줄을 타고 날아들어 엇갈려 벤다
X.kind('od_wire', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, i, B = K.G, a = env(el, p.dur, 0.04, 0.2); if (!B) return; p.zs.forEach(function (z, k) { var x0 = x + cos(z) * 170, y0 = y - 70 + sin(z) * 70, b = el - k * 0.05, sh = u01(b / 0.1), T2 = p.hit - 0.1, q = u01((b - 0.08) / T2), s = cos(z) > 0 ? -1 : 1, e = q * q * (1.4 - 0.4 * q), past = max(0, b - 0.08 - T2), tx = x - cos(z) * 30 * 0, ty = y - 4 + sin(z) * 8, ex = x - cos(z) * (p.out ? 190 : 46), ey = y - (p.out ? 64 : -2) - 8 * k, h = past > 0 ? B.out(past / (p.out ? 0.42 : 0.2)) : 0, X0 = past > 0 ? tx + (ex - tx) * h : x0 + (tx - x0) * e, Y0 = past > 0 ? ty + (ey - ty) * h * (p.out ? h : 1) : y0 + (ty - y0) * e + 26 * sin(PI * e), hx = x - cos(z) * 26, hy = y + 6; function at2(v) { var ee = v * v * (1.4 - 0.4 * v); return [x0 + (tx - x0) * ee, y0 + (ty - y0) * ee + 26 * sin(PI * ee)]; }
    g.save(); g.globalAlpha = a; g.lineCap = 'round'; var wx = past > 0 && p.out ? ex : x0 + (hx - x0) * sh, wy = past > 0 && p.out ? ey - 30 : y0 + (hy - y0) * sh; [['#10161c', 2.6], ['#dce8f4', 1.1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(X0, Y0); g.lineTo(wx, wy); g.stroke(); }); g.restore();
    if (b > 0.06) { for (i = 1; i < 9; i++) { var v = q - i * 0.07; if (v <= 0 || past > 0.3) break; var c = at2(v); B.soft(g, c[0], c[1] + 4, 5 + i * 1.5, '#ffffff', 0.55 * a * (1 - i / 9)); } B.streak(g, X0 - s * 70 * (q + 0.1), Y0 - (past ? 0 : 20 * q), X0, Y0, 7, '#c8f0b0', 0.55 * a * (1 - h)); at(g, X0, Y0, (past > 0 ? -s * 0.3 * h * (p.out ? 1 : 0) : s * 0.4 * (1 - q)), [s, 1], function () { g.globalAlpha = a * (1 - (p.out ? u01((h - 0.75) * 4) : u01((past - 0.1) / 0.2))); g.rotate(0.42 * (1 - h)); odRider(g, 33); }); }
    if (past > 0 && past < 0.45) { var c0 = k % 2 ? 0.5 : -0.5; B.slash(g, x, y - 2, c0 + (s > 0 ? 0 : PI), 46, past / 0.45, OD.g, { arc: 2.5, w: 0.26, sq: 0.7, dir: k % 2 ? 1 : -1 }); } }); g.globalAlpha = 1; } });
// 묻어 둔 화약: 둘레에서 차례로 터져 들어오고, 가운데에서 큰 불덩이가 부풀어 검은 연기를 이고 하늘로 솟는다
X.kind('od_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, v, z, r, n = V.lite ? 14 : 30, t = V.calmN ? 0 : time; if (!B) return;
  for (i = 0; i < 6; i++) { z = i * 1.05 + 0.3; v = el - i * 0.05; if (v <= 0 || v > 0.7) continue; B.hit(g, x + cos(z) * 54, y + 4 + sin(z) * 31, 26, u01(v / 0.5), '#ffb040', i); }
  var b = el - 0.12; if (b <= 0) return; var tall = u01(b / 0.1) * (1 - u01((b - 0.3) / 0.8)); if (b < 0.1) B.glow(g, x, y - 20, 90, '#ffffff', 1 - b / 0.1); B.glow(g, x, y - 20, 110, '#ff5a14', 0.7 * (1 - u01(b / 0.9)), 1.1);
  for (i = 0; i < 11; i++) { z = (i + 0.5) / 11 - 0.5; tongue(g, x + z * 116, y + 2 + 15 * cos(z * 3.1) - (i % 2) * 8, 38, (140 * (1 - Math.abs(z) * 1.3) + 40 * hs(i, 3)) * tall, t, i, ['#d8280c', '#ff7a1c', '#ffbc4a'], 0.6); }
  for (i = 0; i < n; i++) { v = u01((b - 0.1 - 0.5 * hs(i, 7)) / (p.dur - 0.7)); if (v <= 0 || v >= 1) continue; var k = B.out(v), cap = i % 3 === 0, h = (cap ? 122 + 20 * hs(i, 3) : 118 * hs(i, 5)) * k, w = cap ? (hs(i, 4) - 0.5) * 124 * k : (hs(i, 4) - 0.5) * 42, rr = (cap ? 25 : 17) * (0.6 + 0.6 * k), X0 = x + w, Y0 = y + 2 - h, heat = 1 - u01(v / 0.34), c = odSoot(i & 3); g.globalAlpha = 0.92 * (1 - v * v) * u01(v * 12); if (c) stamp(g, c, X0 - rr, Y0 - rr * 0.875, rr * 2, rr * 1.75); g.globalAlpha = 1; if (heat > 0) { B.glow(g, X0, Y0 + rr * 0.3, rr * 1.3, '#ff6a18', heat * 0.9); } }
  v = u01(b / 0.8); B.ring(g, x, y + 6, 18 + 104 * B.out(v), '#ffe0a0', (1 - v) * (1 - v), { w: 8 * (1 - v) + 0.5, sq: 0.5 }); for (i = 0; i < 13; i++) { z = i * 0.483; r = 30 + 70 * B.out(v); B.soft(g, x + cos(z) * r, y + 8 + sin(z) * r * 0.48, 14 + 10 * v, '#c8ac88', 0.6 * (1 - v)); }
  if (!V.lite && b < 1.1) { B.debris(g, x, y, b / 1.1, 8, '#8a6a4a', { n: 14, r: 92, h: 84, s: 4, dark: '#2a1a12' }); B.sparks(g, x, y - 10, b / 1.1, 4, '#ffc050', { n: 26, r: 120, up: 1.1, grav: 60, len: 10, w: 1.5 }); } } });
// 남는 자리. 기본: 엇갈려 벤 풀빛 자국 셋과 흩어진 망토빛 잎. 각성: 그을린 구덩이 둘레로 부서진 화약통 조각이 타고 있다
X.kind('od_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), hot = 1 - u01(el / (p.dur - 1.2)), i, k, t = V.calmN ? 0 : time; if (!B) return; k = B.out(el / 0.16); y += 5; g.save(); g.globalAlpha *= a;
  if (p.big) { B.soft(g, x, y, 92 * k, '#0c0706', 0.8, 0.6); B.soft(g, x, y, 54 * k, '#000000', 0.6, 0.58); B.glow(g, x, y, 72, '#ff5a14', 0.55 * hot, 0.6); for (i = 0; i < 12; i++) { var z = i * 0.524 + 0.3 * hs(i, 2), r = (40 + 26 * hs(i, 3)) * k, px = x + cos(z) * r, py = y + sin(z) * r * 0.58; at(g, px, py, z + i, 1, function () { var l = 7 + 6 * hs(i, 4); g.globalAlpha = a; g.fillStyle = '#1a0e08'; g.fillRect(-l / 2 - 1, -3, l + 2, 6); g.fillStyle = i % 2 ? '#8a5a34' : '#6a4026'; g.fillRect(-l / 2, -2.2, l, 4.4); g.fillStyle = '#c89a68'; g.fillRect(-l / 2, -2.2, l, 1); if (i % 3 === 0) { g.fillStyle = '#9aa4ae'; g.fillRect(-1, -2.6, 2, 5.2); } }); if (i % 2 === 0) tongue(g, px, py + 2, 15, (17 + 12 * hs(i, 5)) * u01(el * 4) * hot, t, i, ['#d8340c', '#ff8420', '#ffd070'], 0.95); } if (!V.lite) B.embers(g, x, y + 4, 120, 100, t, 7, '#ffa040', 16, hot); }
  else { B.soft(g, x, y, 60 * k, '#08140a', 0.5, 0.62); for (i = 0; i < (V.lite ? 12 : 30); i++) { var gv = u01((el - 0.5 * hs(i, 7)) / (p.dur - 0.7)); if (gv <= 0 || gv >= 1) continue; var gk = B.out(gv), low = i % 3 === 0, gz = i * 2.4, gh = low ? 6 * gk : (150 * hs(i, 5) + 18) * gk, gw = low ? cos(gz) * (34 + 44 * gk) : (hs(i, 4) - 0.5) * (26 + 46 * gk * hs(i, 5)) + 7 * sin(t * 0.9 + i) * gk, gs = (low ? 15 : 17) * (0.55 + 0.7 * gk), gc = odGreen(i & 3); g.globalAlpha = a * 0.9 * (1 - gv * gv) * u01(gv * 12); if (gc) stamp(g, gc, x + gw - gs, y + (low ? sin(gz) * (20 + 24 * gk) : -4) - gh - gs * 0.875, gs * 2, gs * 1.75); } g.globalAlpha = a; B.glow(g, x, y - 30, 70, OD.g, 0.5 * hot * hot, 1.3);  B.glow(g, x, y, 54, OD.g, 0.45 * hot, 0.62); for (i = 0; i < 3; i++) at(g, x, y, [-0.5, 0.55, 0.05][i], [1, 0.8], function () { var l = 56 * u01(el * 9 - i * 0.5); g.globalAlpha = a; g.globalAlpha = a * (0.25 + 0.6 * hot); g.fillStyle = '#8fae5c'; lens(g, -l, l, 3.6); g.fill(); g.fillStyle = '#2c4420'; lens(g, -l, l, 2.4); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; g.fillStyle = OD.g; lens(g, -l, l, 2); g.fill(); g.fillStyle = '#f0ffe0'; lens(g, -l * 0.8, l * 0.8, 0.8); g.fill(); g.restore(); }); B.drift(g, x, y + 8, 110, 80, t, 5, ['#6fd05a', '#3a7a34', '#b0e488'], V.lite ? 6 : 14, hot, { s: 3, fall: 0.3, sway: 9 }); }
  g.restore(); } });
X.kind('od_zip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var w = V.vu[p.uid]; if (w) w.alpha = min(1, u01((f - 0.05) * 3)); g.globalAlpha = 1 - f; for (var i = 0; i < 5; i++) ball(g, '#c9b48c', x + (hs(i, 2) - 0.5) * 24, y + 5 - 6 * f, 4 * (1 - f) + 1, 3 * (1 - f)); g.globalAlpha = 1; } });
both(function (big) { K.reg('odysseus', big, { motion: big ? '세 신호탄으로 몰아넣고 화약 터뜨리기' : '신호탄을 쏘아 숨은 병사 부르기',
  cast: function (c) { open(c).dim(c.Z + 1.9).castPose(OD.g).pose('back', 0.2, 4).sfx('arrow'); if (K.G) K.G.buzz(c, 20); c.ring(c.cx, c.cy + 0.3, big ? 40 : 26, OD.g, { dur: 0.5, inv: true }); c.fx('od_flare', { x: c.ux, y: c.uy, tx: c.cx, ty: c.cy, cs: big ? [OD.g, OD.y, OD.r] : [OD.g], go: c.T[0], dur: c.T[0] + 2.4 }); var t1 = c.T[1] - 0.42; c.at(t1, function () { c.sfx('hook'); c.fx('od_wire', { x: c.cx, y: c.cy, zs: big ? [-0.4, 2.5, 3.8, 0.9] : [-0.35, 3.5, 2.6], hit: 0.42, out: big, dur: big ? 1.05 : 0.85 }); }); },
  beat: function (c, i, L) { if (!i) { if (K.G) K.G.buzz(c, 24); c.boom('fire').shake(0.14).light(c.cx, c.cy, 36, OD.g, 0.6, 0.5).burst(c.cx, c.cy - 0.3, [OD.g, OD.w], 10, { spd: 50, up: 40, life: 0.6 }); return; } if (big && L) { c.fx('od_mark', { x: c.cx, y: c.cy, big: 1, dur: 5 }); c.fx('od_blast', { x: c.cx, y: c.cy, dur: 2.6 }); c.boom('quakeHit'); c.wash('#8a2a08', 0.36, 1.1); if (K.G) K.G.buzz(c, [90, 40, 160]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.2); }); bang(c, true, 'boom', c.cx, c.cy, OD.y, [OD.r, OD.y, '#6b5a52'], -PI / 2, 3); return; } c.boom('slash').shake(L ? 0.3 : 0.24).stop(0.05).light(c.cx, c.cy, 40, OD.g, 0.6, 0.3); if (K.G) K.G.buzz(c, L ? [70, 40, 130] : 26); if (L) { c.fx('od_mark', { x: c.cx, y: c.cy, dur: 4.4 }); c.flash(OD.w, 0.08).wash('#1a4a14', 0.3, 0.9); } c.hits(function (x, y, j) { c.fx('uf_scar', { x: x - 0.5, y: y, a: j % 2 ? 0.5 : -0.5, len: 24, w: 1.4, c: OD.g, c2: OD.w, grow: 0.08, dur: 0.9 }); }, 5); chips(c, [OD.w, OD.g], 4); } }); });

// ───────── 이즈쿠 ─────────
var CH = { g: '#4af08a', d: '#1c7a4a', w: '#f4fff8', b: '#c8f8e0', k: '#123a2a' };
// 8.9.32 잔손질 (붓은 K.G): 손 그림 대신 몸을 감싸는 초록 번개와 다섯 개의 빛 점, 바람 덩어리는 빛 덩이와 꼬리, 주먹 바람은 겹겹의 칼바람, 끝에는 그림판의 주먹과 터짐, 먼지
function gust(g, r, t, B) { var i, j;      // 8.9.36 공기 탄: 구슬이 아니라 눌린 공기의 앞머리와 뒤따르는 고리. 나아가는 쪽이 +x
  B.glow(g, 0, 0, r * 1.7, CH.g, 0.32); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; var A = g.globalAlpha;
  for (j = 3; j >= 1; j--) { g.strokeStyle = CH.g; g.lineWidth = max(0.7, r * 0.11 * (1 - j * 0.2)); g.globalAlpha = A * (1 - j * 0.24) * 0.85; g.beginPath(); g.ellipse(-j * r * 0.62 - r * 0.2 * sin(t * 18 + j), 0, r * 0.26 * (1 - j * 0.12), r * (0.96 - j * 0.2), 0, -1.35, 1.35); g.stroke(); }
  g.globalAlpha = A * 0.9; g.fillStyle = CH.w; g.beginPath(); g.ellipse(0, 0, r * 0.52, r, 0, -1.3, 1.3); g.ellipse(-r * 0.06, 0, r * 0.2, r * 0.97, 0, 1.3, -1.3, true); g.closePath(); g.fill();
  g.strokeStyle = CH.b; for (i = 0; i < 3; i++) { g.lineWidth = max(0.6, r * 0.05); g.globalAlpha = A * 0.7; g.beginPath(); g.ellipse(-r * 0.3 - i * r * 0.3, 0, r * 0.12, r * (0.5 - i * 0.1), 0, t * (13 - i * 2) + i * 2.1, t * (13 - i * 2) + i * 2.1 + 2.2); g.stroke(); }
  g.restore(); B.orb(g, r * 0.2, 0, max(1.6, r * 0.16), CH.w, 0.9); }
// 몸을 감싸는 초록 번개와 머리 위의 빛 점 다섯. 손가락을 튕길 때마다 한 점씩 터진다 (각성은 다섯이 한꺼번에)
X.kind('ch5_hand', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.15), B = K.G, t = V.calmN ? 0 : time, i, k; if (!B) return;
  g.save(); g.globalAlpha *= a; B.pool(g, q[0], q[1] + 4, 20, CH.g, 0.5); B.glow(g, q[0], q[1] - 10, 22, CH.g, 0.3);
  if (!V.calmN) for (i = 0; i < (V.lite ? 2 : 4); i++) { k = Math.floor(t * 14) + i * 7; B.bolt(g, q[0] + (hs(i, k) - 0.5) * 22, q[1] - 22 + 26 * hs(i, k + 1), q[0] + (hs(i, k + 2) - 0.5) * 26, q[1] - 20 + 26 * hs(i, k + 3), CH.g, 0.9, k, { jit: 4, w: 1, fork: 1 }); }
  for (i = 0; i < 5; i++) { var an = -PI / 2 + (i - 2) * 0.42, px = q[0] + cos(an) * 22, py = q[1] - 12 + sin(an) * 22, T = p.big ? p.at[0] : p.at[Math.min(i, p.at.length - 1)], b = el - (T - 0.17); if (!p.big && i >= p.at.length) b = -1;
    if (b < 0) B.orb(g, px, py, 2 + 0.6 * sin(t * 9 + i), CH.g, 0.9); else if (b < 0.3) { B.flare(g, px, py, 6 + 12 * (1 - b / 0.3), CH.w, 1 - b / 0.3, i); B.ring(g, px, py, 3 + 14 * b / 0.3, CH.g, 1 - b / 0.3, { w: 1.4, sq: 1 }); } }
  g.restore(); } });
// 튕긴 손가락 끝에서 둥근 바람 덩어리가 땅을 긁고 날아간다
X.kind('ch_shot', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), x0 = p.ux * 16 + 8, y0 = p.uy * 16 - 4, el = f * p.dur, an = Math.atan2(q[1] - 4 - y0, q[0] - x0), D = Math.sqrt((q[0] - x0) * (q[0] - x0) + (q[1] - 4 - y0) * (q[1] - 4 - y0)), k = u01(el / p.go), b = el - p.go, r = p.r * 0.7, i, t = V.calmN ? 0.2 : el, B = K.G; if (!B) return;
  frame(g, x0, y0, an, function () { if (b < 0) { var X0 = 20 + (D - 20) * k * k;
      B.streak(g, X0 - 70 * k - 10, 0, X0 - r * 0.3, 0, r * 0.34, CH.g, 0.55); B.streak(g, X0 - 44 * k - 6, 0, X0 - r * 0.3, 0, r * 0.12, CH.w, 0.7);
      if (!V.lite) { B.puff(g, X0 - 16, r + 4, (t * 6) % 1, 3, '#d8e8d8', 0.35, { n: 3, r: 10, s: 4, flat: 1 }); for (i = 0; i < 5; i++) B.streak(g, X0 - 26 - 30 * hs(i, 3), (hs(i, 4) - 0.5) * r * 2.6, X0 - 8, (hs(i, 4) - 0.5) * r * 2, 1, CH.w, 0.5); }
      at(g, X0, 0, 0, [1.15, 1], function () { gust(g, r, t, B); }); }
    else if (b < 0.32) { var h = b / 0.32; B.glow(g, D, 0, r * 0.6 + 8, CH.g, (1 - h) * 0.7); B.flare(g, D, 0, r * 0.5 + 9 * (1 - h), CH.w, 1 - h, 0.4 + p.i); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = CH.w; g.globalAlpha *= (1 - h) * (1 - h); g.lineWidth = 2.2 * (1 - h) + 0.4; g.beginPath(); g.ellipse(D - 4 * h, 0, (r * 0.2 + 8 * B.out(h)), r * 0.7 + 22 * B.out(h), 0, 0, 7); g.stroke(); g.restore(); if (!V.lite) B.sparks(g, D, 0, h, p.i + 4, CH.g, { n: 9, r: 30 + r, grav: 0, up: 0, len: 7 }); } }); } });
X.kind('ch_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var u = out(f * 2.4), a = 1 - u01((f - 0.35) * 1.6), i, j, B = K.G, L = p.len * 16 * u; if (!B) return;
  frame(g, x, y - 3, p.a, function () { for (j = 0; j < 3; j++) { var Lj = L - j * 22; if (Lj < 10) continue; B.slash(g, Lj * 0.38, 0, 0, Lj * 0.62, 0.5, j ? CH.g : CH.w, { arc: 1.5, w: 0.16 - j * 0.03, stay: 0.01, lag: 0, tail: 0.02 }); }
    g.save(); g.globalAlpha *= a; for (i = 0; i < (V.lite ? 5 : 11); i++) { var an = (i - 5) * 0.13, r0 = 10 + 40 * f, r1 = L * (0.7 + 0.3 * hs(i, 3)); if (r1 > r0) B.streak(g, cos(an) * r0, sin(an) * r0, cos(an) * r1, sin(an) * r1, 1.4, i % 3 ? CH.g : CH.w, 0.8); } g.restore(); });
  if (!V.lite) for (i = 0; i < 3; i++) { var d = 20 + i * 24, dq = u01(f * 1.3 - i * 0.12); if (d < L && dq > 0) B.dust(g, x + cos(p.a) * d, y + 6 + sin(p.a) * d, dq, 5 + i, 0.5 * (1 - dq * dq) * a, false); } } });
// 뒤에서 꽂는 주먹 (각성): 그림판의 금빛 주먹에 초록 번개가 감긴다
var CHF = [161, 182, 157, 117], chFistC = null;
function chFist() { if (chFistC) return chFistC; var im = DS.blImg ? DS.blImg('fx-palmwind') : null, cv, h; if (!im || typeof document === 'undefined') return null; try { cv = document.createElement('canvas'); cv.width = CHF[2]; cv.height = CHF[3]; h = cv.getContext('2d'); h.drawImage(im, CHF[0], CHF[1], CHF[2], CHF[3], 0, 0, CHF[2], CHF[3]); h.globalCompositeOperation = 'source-atop'; h.globalAlpha = 0.5; h.fillStyle = '#a8ecc8'; h.fillRect(0, 0, CHF[2], CHF[3]); h.globalAlpha = 0.5; var gr = h.createLinearGradient(0, 0, 0, CHF[3]); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, '#2fae6e'); h.fillStyle = gr; h.fillRect(0, 0, CHF[2], CHF[3]); chFistC = cv; } catch (e) { return null; } return chFistC; }
X.kind('ch_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), k = q * q * q, hit = el >= p.hit, h = hit ? u01((el - p.hit) / (p.dur - p.hit)) : 0, a = u01(el / 0.05) * (1 - h * h), B = K.G, im = chFist(), size = 46 + 14 * k, hh = size * CHF[3] / CHF[2], d = 80 * (1 - k), i, t = V.calmN ? 0 : time; if (!B || !(a > 0)) return;
  g.save(); g.globalAlpha *= a; frame(g, x, y - 10, p.a, function () { g.translate(-d - 22, 0); if (cos(p.a) < -0.01) g.scale(1, -1); B.glow(g, 0, 0, size * 0.8, CH.g, 0.22);
    if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -size * 0.56, -hh / 2, size, hh); } else ball(g, CH.g, 0, 0, size * 0.4, hh * 0.44);
    if (!V.calmN) for (i = 0; i < 3; i++) { var sd = Math.floor(t * 16) + i * 5; B.bolt(g, (hs(i, sd) - 0.5) * size, (hs(i, sd + 1) - 0.5) * hh, (hs(i, sd + 2) - 0.5) * size * 1.3, (hs(i, sd + 3) - 0.5) * hh * 1.4, CH.g, 1, sd, { jit: 4, w: 1.2, fork: 1 }); }
    if (!hit) for (i = 0; i < 7; i++) B.streak(g, -size * 0.5 - 30 - 40 * hs(i, 6), (hs(i, 7) - 0.5) * hh * 1.4, -size * 0.4, (hs(i, 7) - 0.5) * hh, 1.2, CH.w, 0.5 * k); });
  g.restore(); } });
// 바람이 긁고 간 고랑 (바닥): 쏠 때마다 깊어지고, 끝난 뒤 초록 번개가 고랑을 타고 잠깐 긴다
X.kind('ch_trail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), n = 0, i, D = p.len, fin = el - p.fin, w, t = V.calmN ? 0 : time, Lx; p.at.forEach(function (T) { if (el >= T) n += u01((el - T) / 0.12); }); if (!B || n <= 0) return; w = 1.6 + 0.7 * n + (fin > 0 ? 2.6 * B.out(fin / 0.2) : 0); Lx = D * (0.5 + 0.5 * u01(n / p.at.length)) + (fin > 0 ? p.over * B.out(fin / 0.25) : 0);
  frame(g, x, y + 5, p.a, function () { var P = [], j, nn = 9; for (j = 0; j <= nn; j++) P.push([14 + (Lx - 14) * j / nn, (hs(j, 31) - 0.5) * 2.4]);
    g.globalAlpha = fade * 0.8; g.fillStyle = '#14120a'; band(g, P, function (q) { return (0.4 + w * 0.85 * sin(Math.min(1, q * 1.4 + 0.12) * PI * 0.5) * (1 - q * q * 0.75)) * (0.85 + 0.3 * hs(Math.round(q * nn), 33)); });
    g.globalAlpha = fade * 0.9; g.fillStyle = '#3a301c'; band(g, P, function (q) { return (0.2 + w * 0.45 * sin(Math.min(1, q * 1.4 + 0.12) * PI * 0.5) * (1 - q * q * 0.8)); });
    g.globalAlpha = fade * 0.8; g.fillStyle = '#c8b884'; band(g, P.map(function (v, j) { return [v[0], v[1] - w * 0.8 * (1 - j / nn * 0.6) - 0.6]; }), function (q) { return 0.35 * (1 - q); });
    for (i = 0; i < 12; i++) { var dx = 20 + (Lx - 30) * hs(i, 3), sd = i % 2 ? 1 : -1, dy = sd * (w * 1.5 + 1.5 + 5 * hs(i, 5)); if (i / 12 > n / p.at.length + 0.1) continue; g.globalAlpha = fade * 0.8; g.fillStyle = i % 3 ? '#4a3e26' : '#6a5a3a'; g.fillRect(dx, dy, 1.6 + 1.6 * hs(i, 7), 1.2 + hs(i, 8)); }
    if (fin > 0 && fin < 1.5 && !V.calmN && !V.lite) for (i = 0; i < 2; i++) { var k = Math.floor(t * 12) + i * 9, bx = 20 + (Lx - 50) * hs(i, k); g.globalAlpha = 1; B.bolt(g, bx, (hs(i, k + 1) - 0.5) * 6, bx + 16 + 18 * hs(i, k + 2), (hs(i, k + 3) - 0.5) * 8, CH.g, (1 - fin / 1.5) * fade, k, { jit: 3, w: 1, fork: 1 }); } });
  g.globalAlpha = 1; } });
// 주먹 바람이 쓸고 간 뒤: 먼지가 제자리에서 피지 않고 바람 쪽으로 길게 끌려가며 풀잎이 날린다
X.kind('ch_blow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, q = u01(el / p.dur), S2 = p.big ? 1.3 : 1; if (!B) return;
  frame(g, x, y - 2, p.a, function () { for (i = 0; i < (V.lite ? 4 : 8); i++) { var sp = 0.6 + 0.8 * hs(i, 2), d = (8 + 90 * B.out(q * sp * 1.5)) * S2 * (0.5 + 0.6 * hs(i, 4)), oy = (hs(i, 6) - 0.5) * 30 * S2 * (0.4 + q), a = 0.34 * (1 - q) * u01(el / 0.1); B.soft(g, d, oy + 6, (6 + 12 * q) * S2 * (0.7 + 0.6 * hs(i, 9)), i % 3 ? '#cfc6a4' : '#f0ecd8', a, 0.62); }
    if (el < 0.9) for (i = 0; i < (V.lite ? 5 : 10); i++) { var v = u01(el / 0.9 * (0.7 + 0.6 * hs(i, 12))), x0 = 10 + 110 * v * S2, yy = (hs(i, 13) - 0.5) * 44 * S2; B.streak(g, x0 - 22 * (1 - v), yy, x0, yy + 3 * sin(v * 7 + i), 0.8, i % 3 ? CH.w : CH.g, (1 - v) * 0.7); }
    if (!V.lite) for (i = 0; i < 9; i++) { var v2 = u01(el / (0.9 + 0.8 * hs(i, 15))), lx = 6 + (60 + 80 * hs(i, 16)) * v2 * S2, ly = (hs(i, 17) - 0.5) * 40 - 26 * sin(v2 * PI) * (0.4 + hs(i, 18)), ro = v2 * 9 + i; g.save(); g.translate(lx, ly); g.rotate(ro); g.globalAlpha = (1 - v2) * 0.9; g.fillStyle = i % 2 ? '#7fd86a' : '#3f9a4a'; g.fillRect(-1.8, -0.6, 3.6, 1.2); g.restore(); } });
  g.globalAlpha = 1; } });
// 뒤에서 꽂힌 주먹 자리 (각성, 바닥): 움푹 파인 땅과 들린 돌판, 초록으로 달았다 식는 금, 가장자리를 튀어 다니는 번개
X.kind('ch_crater', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), k = B ? B.out(el / 0.16) : 1, R = 30 * k, i, t = V.calmN ? 0 : time; if (!B) return;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, R * 1.7, '#0a0c08', 0.6, 0.62); g.globalAlpha = fade * 0.8; ball(g, '#16140c', x, y + 5, R, R * 0.6); g.globalAlpha = fade * 0.7; ball(g, '#2c2616', x, y + 7, R * 0.72, R * 0.4);
  g.globalAlpha = fade; B.crack(g, x, y + 2, R * 1.5, 11, 0.9, el < 1.4 ? CH.g : null);
  for (i = 0; i < 9; i++) { var an = i / 9 * 2 * PI + 0.3, px = x + cos(an) * R * 1.02, py = y + 5 + sin(an) * R * 0.62, s = 3 + 3 * hs(i, 4), up = (3 + 4 * hs(i, 6)) * k; g.globalAlpha = fade; g.fillStyle = '#0e0c08'; poly(g, [px - s, py + 1.4, px + s, py + 1.4, px + s * 0.7 + cos(an) * 3, py - up, px - s * 0.6 + cos(an) * 3, py - up * 0.7]); g.fillStyle = sin(an) < 0 ? '#8a7c58' : '#5a4e34'; poly(g, [px - s + 0.8, py + 0.6, px + s - 0.8, py + 0.6, px + s * 0.6 + cos(an) * 3, py - up + 0.9, px - s * 0.5 + cos(an) * 3, py - up * 0.7 + 0.8]); }
  g.globalAlpha = fade; if (el < 1.7 && !V.calmN) for (i = 0; i < (V.lite ? 1 : 3); i++) { var sd = Math.floor(t * 13) + i * 5, a0 = hs(i, sd) * 2 * PI, a1 = a0 + 0.8 + hs(i, sd + 1) * 1.6; B.bolt(g, x + cos(a0) * R, y + 4 + sin(a0) * R * 0.6, x + cos(a1) * R * 1.1, y + 4 + sin(a1) * R * 0.66 - 6 * hs(i, sd + 2), CH.g, (1 - el / 1.7), sd, { jit: 5, w: 1.2, fork: 1 }); }
  if (el < 0.5) { B.ring(g, x, y + 4, 12 + 60 * B.out(el / 0.5), CH.g, (1 - el / 0.5) * 0.8, { w: 2.4 * (1 - el / 0.5) + 0.5 }); }
  g.restore(); } });
// 맞는 순간 (유닛 위): 흰 덩이 대신 초록 번개 가지와 짧은 섬광, 튀는 돌
X.kind('ch_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.3 : 1, i; if (!B) return;
  if (el < 0.12) B.glow(g, x, y - 8, 34 * S2, CH.g, (1 - el / 0.12) * 0.4); if (el < 0.4) B.flare(g, x, y - 8, (14 + 14 * (1 - el / 0.4)) * S2, CH.g, (1 - el / 0.4) * 0.8, 0.5);
  if (!V.calmN && el < 0.5) for (i = 0; i < (p.big ? 7 : 4); i++) { var sd = Math.floor(el * 24) + i * 3, an = i * 0.93 + 0.4; B.bolt(g, x, y - 8, x + cos(an) * 46 * S2, y - 8 + sin(an) * 32 * S2, CH.g, 1 - el / 0.5, sd, { jit: 7, w: 1.5, fork: 1 }); }
  if (!V.lite && el < 0.85) { B.sparks(g, x, y - 8, el / 0.85, 5, CH.g, { n: 14, r: 46 * S2, up: 0.7, len: 8 }); B.debris(g, x, y + 2, el / 0.85, 8, '#6a5c40', { n: p.big ? 12 : 7, r: 40 * S2, h: 30, s: 3 }); } } });
both(function (big) { K.reg('choibaedal', big, { motion: big ? '한 덩어리 바람을 타고 날아가 치기' : '손가락을 하나씩 튕겨 바람 쏘기',
  cast: function (c) { open(c).dim(c.Z + 1.6).castPose(CH.g).sfx('charge'); c.q = tgt(c); if (K.G) K.G.buzz(c, 16); var D0 = Math.sqrt((c.q.x - c.ux) * (c.q.x - c.ux) + (c.q.y - c.uy) * (c.q.y - c.uy)) * 16; c.fx('ch_trail', { x: c.ux, y: c.uy, a: c.a0, len: D0, over: big ? 0 : 34, at: big ? [c.T[0]] : c.T.slice(0, 4), fin: big ? c.T[0] : c.Z, dur: c.Z + 2.3 }); c.fx('ch5_hand', on({ id: c.u.id, x: c.ux, y: c.uy }, { a: c.a0, at: big ? [c.T[0]] : c.T, big: big, dur: (big ? c.T[0] : c.Z) + 0.12 })); (big ? [0] : [0, 1, 2, 3]).forEach(function (i) { c.at(max(0, c.T[i] - 0.17), function () { var q = c.q, z = q.id != null && c.pos(q.id); c.sfx('swoosh'); if (!c.calm) c.lunge(cos(c.a0) * 0.4, sin(c.a0) * 0.4); c.fx('ch_shot', on(z ? { id: q.id, x: z[0], y: z[1] } : q, { ux: c.ux, uy: c.uy, i: i, r: big ? 30 : 16, big: big, go: 0.17, dur: 0.5 })); }); });
    if (big) c.at(c.Z - 0.2, function () { var q = c.q, z = q.id != null && c.pos(q.id) || [q.x, q.y]; c.fx('ch_fist', { x: z[0], y: z[1], a: Math.atan2(z[1] - c.uy, z[0] - c.ux) + PI, hit: 0.2, dur: 0.55 }); c.sfx('swoosh'); }); },
  beat: function (c, i, L) { var q = tgt(c), a = Math.atan2(q.y - c.uy, q.x - c.ux); if (!L) { c.boom('wind').shake(big ? 0.3 : 0.17).stop(0.03).light(q.x, q.y, 30, CH.g, 0.5, 0.2); if (K.G) K.G.buzz(c, big ? [40, 30, 60] : 24); chips(c, [CH.g, CH.w], 5); if (big) { c.ghost(0, 0, CH.g, 0.5, 0.6); c.sfx('leap'); } return; }
    c.fx('ch_boom', { x: q.x, y: q.y, big: big, dur: 0.9 }); c.fx('ch_blow', { x: q.x, y: q.y, a: big ? a + PI : a, big: big, dur: 1.9 }); if (big) c.fx('ch_crater', { x: q.x, y: q.y, dur: 2.6 }); bang(c, true, 'punch', q.x, q.y, CH.g, [CH.g, CH.w, CH.b], a, 1.3); c.boom('quakeHit'); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); });
    c.fx('ch_wave', { x: big ? q.x : c.ux, y: big ? q.y : c.uy, a: a, len: big ? 4.5 : 5, dur: 0.6 }); } }); });

// ───────── 네테로 ─────────
var AL = { g: '#ffd76a', d: '#a8701c', w: '#fffbe6', o: '#ffae3a', k: '#4a2e0c' };
// 8.9.32 잔손질 (붓은 K.G): 손바닥은 그림판의 금빛 손바닥으로 (그림이 아직 없으면 옛 손), 내려친 자리의 금빛 터짐과 금, 손뼉의 섬광과 고리, 먼지
var ALP = [186, 0, 93, 159];
function palm(g, s, c0, c1) {      // 아래로 내려오는 손바닥 (손가락이 위, 손바닥 아래가 원점)
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (im) { var h = 38 * s, w = h * ALP[2] / ALP[3]; g.imageSmoothingEnabled = true; g.drawImage(im, ALP[0], ALP[1], ALP[2], ALP[3], -w / 2, -h + 2 * s, w, h); return; }
  [[AL.d, 1.1], [c0, 1]].forEach(function (C) { var m = s * C[1]; g.fillStyle = C[0]; g.beginPath(); g.ellipse(0, -11 * m, 12 * m, 13 * m, 0, 0, 7); g.fill(); for (var i = 0; i < 4; i++) at(g, (-7.6 + i * 5) * m, -20 * m, (i - 1.5) * 0.07, 1, function () { g.beginPath(); g.ellipse(0, -10 * m, 2.7 * m, (11 - Math.abs(i - 1.4)) * m, 0, 0, 7); g.fill(); }); at(g, 11 * m, -12 * m, 0.9, 1, function () { g.beginPath(); g.ellipse(0, -7 * m, 2.9 * m, 8.6 * m, 0, 0, 7); g.fill(); }); });
  g.fillStyle = c1; g.beginPath(); g.ellipse(-1.5 * s, -10 * s, 6.4 * s, 7 * s, 0, 0, 7); g.fill();
}
// 8.9.48 에 다시 그렸다. 등 뒤에 해무리 같은 금빛 바퀴가 돌고, 손들이 두 겹으로 공작 깃처럼 펼쳐진다. 사람의 모습은 그리지 않는다. 칠 때마다 손들이 한 번 오므렸다 편다
function alHalo() { return bake('al_halo', 200, 200, function (q) { var i, gr; q.translate(100, 100); q.globalCompositeOperation = 'lighter'; gr = q.createRadialGradient(0, 0, 10, 0, 0, 98); gr.addColorStop(0, '#ffe08a70'); gr.addColorStop(0.5, '#ffb03048'); gr.addColorStop(1, '#ff8a1000'); q.fillStyle = gr; q.fillRect(-100, -100, 200, 200); for (i = 0; i < 48; i++) { q.save(); q.rotate(i * PI / 24); q.fillStyle = i % 2 ? '#ffd86a70' : '#ffb84088'; q.beginPath(); q.moveTo(46, -1.6); q.lineTo(i % 2 ? 72 : 94, 0); q.lineTo(46, 1.6); q.fill(); q.restore(); } [[44, 3.2, '#ffcf5a'], [44, 1.2, '#fffbe6'], [37, 1, '#ffd87a'], [66, 1.1, '#ffc850']].forEach(function (R) { q.strokeStyle = R[2]; q.lineWidth = R[1]; q.beginPath(); q.arc(0, 0, R[0], 0, 7); q.stroke(); }); for (i = 0; i < 24; i++) { q.save(); q.rotate(i * PI / 12); q.fillStyle = '#ffc85ab0'; q.beginPath(); q.ellipse(55, 0, 7, 3, 0, 0, 7); q.fill(); q.fillStyle = '#ffb030'; q.beginPath(); q.ellipse(56, 0, 4, 1.5, 0, 0, 7); q.fill(); q.restore(); } }); }
function alHand(g, h, a) { var im = DS.blImg ? DS.blImg('fx-palmwind') : null, w = h * ALP[2] / ALP[3]; g.save(); g.globalAlpha *= a; if (im && im.width) { g.imageSmoothingEnabled = true; g.drawImage(im, ALP[0], ALP[1], ALP[2], ALP[3], -w / 2, -h, w, h); } else palm(g, h / 38, AL.g, AL.w); g.restore(); }
X.kind('al_pray', { L: 0, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'al_pray'), q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.25, 0.7), big = st && st.e.big, n1 = big ? 11 : 7, n2 = big ? 14 : 0, i, t = V.calmN ? 0 : time, x = q[0], y = q[1] - 6, last = st && st.log && st.log.length ? st.log.length : 0, B = K.G; if (!B) return; if (p.seen !== last) { p.seen = last; p.hitT = el; } var pul = p.hitT != null ? 1 - u01((el - p.hitT) * 3.4) : 0, op = B.back(u01(el / 0.45)), R0 = big ? 1.25 : 1;
  g.save(); g.globalAlpha *= a; B.soft(g, x, y - 26, 110 * R0, '#2a1404', 0.5, 1); B.pool(g, x, y + 12, 56, AL.o, 0.75); at(g, x, y - 22, t * 0.35, 1, function () { g.globalCompositeOperation = 'lighter'; var s = 168 * R0 * op * (1 + 0.07 * pul); stamp(g, alHalo(), -s / 2, -s / 2, s, s); });
  [[n2, 82 * R0, 46], [n1, 54 * R0, 40]].forEach(function (T, j) { for (i = 0; i < T[0]; i++) { var z = -PI / 2 + (i - (T[0] - 1) / 2) * (j ? 2.9 : 3.3) / max(1, T[0] - 1) * op, R = T[1] * op * (1 - 0.16 * pul) + 2 * sin(t * 2.4 + i * 1.3 + j); at(g, x + cos(z) * R * 0.5, y - 14 + sin(z) * R * 0.5, z + PI / 2, 1, function () { g.fillStyle = grad(g, -4, 0, 4, 0, [0, '#8a4c10', 0.35, '#ffd870', 0.6, '#e89a28', 1, '#5c2e08']); g.globalAlpha = a * (j ? 0.95 : 0.7); g.beginPath(); g.moveTo(-2.4, R * 0.45); g.lineTo(-3.6, -R * 0.42); g.lineTo(3.6, -R * 0.42); g.lineTo(2.4, R * 0.45); g.fill(); g.translate(0, -R * 0.3); alHand(g, T[2] * (1 + 0.1 * pul), a * (j ? 1 : 0.72)); }); } });
  if (pul > 0) B.ring(g, x, y - 20, 40 + 60 * (1 - pul), '#fff0b0', pul, { w: 3 * pul + 0.4, sq: 1 }); if (!V.lite) B.embers(g, x, y + 14, 130, 120, t * 0.7, 9, AL.g, 16, 1); g.restore(); } });
// 금빛 손바닥이 하늘에서 떨어져 내리찍는다
X.kind('al_palm_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / 0.11), e = q * q * q, a = 1 - u01((f - 0.5) / 0.5), B = K.G, h, b = el - 0.11, H = 88, rz = p.rz || (p.rz = 1 + Math.floor(time * 11) % 97), ox = (hs(rz, 3) - 0.5) * 58, oy = (hs(rz, 5) - 0.5) * 30; if (!B) return; x += ox; y += oy; B.shadow(g, x, y + 6, 36 * q, 0.5 * a); if (q < 1) B.streak(g, x, y - 260, x, y - 200 * (1 - e), 22, AL.o, 0.7);
  g.globalAlpha = 1; at(g, x, y + 16 - 220 * (1 - e), 0, [1, b > 0 ? 0.92 + 0.08 * u01(b * 9) : 1.08], function () { B.glow(g, 0, -H * 0.5, H * 0.8, AL.o, 0.5 * a); alHand(g, H, a); });
  if (b > 0) { h = u01(b / (p.dur - 0.11)); B.hit(g, x, y + 4, 24, h, AL.g, 3); B.ring(g, x, y + 8, 18 + 60 * B.out(h), AL.w, (1 - h) * (1 - h), { w: 6 * (1 - h) + 0.5, sq: 0.46 }); if (!V.lite) { B.sparks(g, x, y, h, p.sd || 4, '#ffe08a', { n: 16, r: 64, up: 0.8, len: 10 }); B.puff(g, x, y + 8, h, 5, '#f0d8a0', 0.6, { n: 8, r: 46, s: 13, flat: 1 }); } } g.globalAlpha = 1; } });
// 손뼉: 집채만 한 두 손바닥이 양옆에서 마주친다. 금빛이 기둥으로 솟고 바퀴 무늬가 둘레로 퍼진다
X.kind('al_clap_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / 0.16), e = q * q * q, a = 1 - u01((f - 0.5) * 2), i, B = K.G, b = el - 0.16, H = 142; if (!B) return; if (b > 0) { var h = u01(b / (p.dur - 0.16)); B.pillar(g, x, y + 10, 46 * (1 - h * 0.7), 330, AL.g, (1 - h) * 0.95); at(g, x, y - 30, b * 1.5, 1, function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1 - h; var s = 90 + 210 * B.out(h * 1.3); stamp(g, alHalo(), -s / 2, -s / 2, s, s); }); for (i = 0; i < 2; i++) B.ring(g, x, y + 8, 18 + (120 - i * 34) * B.out(h), i ? AL.o : AL.w, (1 - h) * (1 - h), { w: 8 * (1 - h) + 0.5, sq: 0.48 }); }
  [-1, 1].forEach(function (s) { var px = x + s * (12 + 150 * (1 - e)) + (b > 0 && b < 0.15 ? s * 2 * sin(b * 130) : 0); if (q < 1) B.streak(g, px + s * 120, y - 40, px, y - 40, 34, AL.o, 0.6); at(g, px, y + 22, s * 0.1, [s * 0.72, 1], function () { alHand(g, H, a); }); }); g.globalAlpha = 1;
  if (b > 0) { if (b < 0.1) B.glow(g, x, y - 40, 90, '#ffffff', 1 - b / 0.1); B.lines(g, x, y - 40, 40 + 50 * h, 110 + 90 * h, 20, 6, '#fff0b8', (1 - h) * 0.9, 0.9); if (!V.lite) B.sparks(g, x, y - 30, h, 6, '#ffe08a', { n: 30, r: 120, up: 0.7, len: 13, w: 1.8 }); } g.globalAlpha = 1; } });
// 땅에 찍힌 손자국: 손바닥 모양으로 꺼진 자리의 가장자리가 금빛으로 달아올랐다가 오래 식는다. 손뼉 뒤에는 바퀴 무늬가 땅에 새겨진다
function alPrint(hot) { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || !(im.width > 0)) return null; return bake('al_print' + (hot ? 1 : 0), 113, 179, function (q) { var i; for (i = 0; i < 12; i++) q.drawImage(im, ALP[0], ALP[1], ALP[2], ALP[3], 10 + cos(i * 0.524) * (hot ? 5 : 2), 10 + sin(i * 0.524) * (hot ? 5 : 2), 93, 159); q.globalCompositeOperation = 'source-in'; q.fillStyle = hot ? '#ffb030' : '#160c06'; q.fillRect(0, 0, 113, 179); if (hot) { q.globalCompositeOperation = 'destination-out'; q.drawImage(im, ALP[0], ALP[1], ALP[2], ALP[3], 10, 10, 93, 159); } }); }
X.kind('al_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur - 0.12, a = 1 - u01((f * p.dur - p.dur + 1.2) / 1.2), t = V.calmN ? 0 : time, late = el - p.clap, hot = max(1 - u01(el / 1.6), late > 0 ? 1 - u01(late / 2) : 0.35 + 0.2 * sin(t * 6)), i; if (!B || el < 0) return; y += 8; g.save(); g.globalAlpha *= a; B.soft(g, x, y, 78, '#1a0c04', 0.65, 0.64); B.glow(g, x, y, 66, AL.o, 0.5 * hot, 0.62);
  at(g, x, y + 24, 0, [1, 0.62], function () { stamp(g, alPrint(0), -36, -96, 72, 114); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; stamp(g, alPrint(1), -36, -96, 72, 114); g.restore(); });
  if (late > 0) { at(g, x, y, 0, [1, 0.6], function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * (0.25 + 0.75 * hot); g.rotate(t * 0.12); var s = 190 * B.out(late / 0.3); stamp(g, alHalo(), -s / 2, -s / 2, s, s); }); } if (!V.lite) B.embers(g, x, y + 4, 110, 80, t, 5, AL.g, 12, hot); g.restore(); } });
both(function (big) { K.reg('ali', big, { motion: big ? '금빛 손바닥 비와 포갠 한 손' : '합장할 때마다 금빛 손이 내려오기',
  cast: function (c) { open(c).dim(big ? 4.4 : 4).castPose(AL.g).sfx('holy').light(c.ux, c.uy, 40, AL.g, 0.5, 0.6); if (K.G) K.G.buzz(c, 16); var q = tgt(c); if (big) c.wash(AL.d, 0.08, 1); },
  beat: function (c) { var q = tgt(c); c.boom('slam').shake(0.24).stop(0.05); if (K.G) K.G.buzz(c, [40, 30, 60]); chips(c, [AL.g, AL.w], 6); c.fx('al_palm_go', { x: q.x, y: q.y, dur: 0.55 }); c.fx('al_print', { x: q.x, y: q.y, clap: 2.68, dur: 6.4 }); c.wash('#7a4408', 0.26, 0.8); if (big) { for (var k = 0; k < 10; k++) c.at(0.35 + k * 0.16, function () { c.sfx('slam').shake(0.12); if (K.G) K.G.buzz(c, 14); }); c.at(2.6, function () { c.boom('quakeHit').shake(0.45).stop(0.08).flash(AL.w, 0.09); if (K.G) K.G.buzz(c, [90, 40, 160]); }); } else { c.at(1.3, function () { c.sfx('slam').shake(0.24); if (K.G) K.G.buzz(c, 30); }); c.at(2.6, function () { c.boom('slam').boom('quakeHit').shake(0.32).stop(0.06).flash(AL.w, 0.07); if (K.G) K.G.buzz(c, [80, 40, 150]); }); } } }); });

// ───────── 유지 ─────────
var KE = { b: '#4aa0ff', d: '#1c3a8a', w: '#f0f8ff', k: '#0c0a14', r: '#ff2a44', p: '#bfe0ff' };
// 8.9.48 에 다시 그렸다: 맨주먹 넷이 크게 꽂히고, 한 박자 뒤 그 자리에서 푸른 울림이 겹쳐 퍼진다. 남은 네 점이 서로 이어져 떨다가 울림의 고리가 화면 위까지 층층이 솟는다.
//   각성(흑섬)은 세상이 검붉게 꺼진 가운데 검은 번개가 주먹 둘레에서 화면 끝까지 뻗고, 땅에 검은 번개가 오래 기어 다닌다
var KEF = [161, 182, 157, 117], KED = [[-13, -11], [13, -5], [-9, 8], [11, 11]];
function keFist(big) { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || im.complete === false || !(im.width > 0)) return null;
  return bake('ke_fist' + (big ? 1 : 0), 157, 117, function (q) { q.drawImage(im, KEF[0], KEF[1], KEF[2], KEF[3], 0, 0, 157, 117); q.globalCompositeOperation = 'color'; q.fillStyle = '#d99a72'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 10, 0, 112, big ? [0, '#ffd8d0', 0.5, '#d89a98', 1, '#4a1420'] : [0, '#ffffff', 0.55, '#eaf0ff', 1, '#5670b8']); q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'screen'; q.fillStyle = grad(q, 0, 0, 157, 0, big ? [0, '#00000000', 0.6, '#00000000', 1, '#a0102a'] : [0, '#00000000', 0.6, '#00000000', 1, '#1a58c8']); q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, KEF[0], KEF[1], KEF[2], KEF[3], 0, 0, 157, 117); }); }
// 검은 번개: 붉은 번짐 · 붉은 테 · 검은 몸 · 흰 결
function keBolt(g, x0, y0, x1, y1, w, sd, a, n) { if (!(a > 0.02)) return; var P = [], i, m = n || 7, dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1; for (i = 0; i <= m; i++) { var v = i / m, o = i && i < m ? (hs(i, sd) - 0.5) * (10 + l * 0.2) : 0; P.push([x0 + dx * v - dy / l * o, y0 + dy * v + dx / l * o]); }
  function run(c, k, al, add) { g.save(); if (add) g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * a; g.fillStyle = c; band(g, P, function (v) { return w * k * (1.05 - v); }); if (w > 2) for (i = 1; i < 4; i++) { var B0 = P[i * 2 % m], z = Math.atan2(dy, dx) + (i % 2 ? 0.8 : -0.8), r = l * (0.14 + 0.16 * hs(i, sd + 3)); band(g, [B0, [B0[0] + cos(z) * r * 0.5 + dy / l * 4, B0[1] + sin(z) * r * 0.5 - dx / l * 4], [B0[0] + cos(z) * r, B0[1] + sin(z) * r]], function (v) { return w * k * 0.5 * (1.05 - v); }); } g.restore(); }
  run('#ff1030', 3.4, 0.28, 1); run('#ff2a44', 1.9, 0.95, 1); run('#08040a', 1.15, 1, 0); g.save(); g.globalAlpha *= a * 0.9; g.fillStyle = '#ffd0d8'; band(g, P.map(function (q) { return [q[0] - w * 0.25, q[1] - w * 0.35]; }), function (v) { return w * 0.14 * (1 - v); }); g.restore(); }
X.kind('ke_echo', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, x = q[0], y = q[1] - 6, i, k, t = V.calmN ? 0.3 : el, tail = el - p.boom, a = 1 - u01((el - p.dur + 0.2) * 5), B = K.G, C = p.big ? KE.r : KE.b, im = keFist(p.big), wait = u01((el - p.at[7]) / (p.boom - p.at[7])), n0 = 0; if (!B) return;
  for (i = 0; i < 4; i++) if (el > p.at[i * 2 + 1]) n0++;
  if (tail < 0) B.glow(g, x, y + 4, 24 + 9 * n0 + 14 * wait, C, (0.12 * n0 + 0.3 * wait), 0.8);
  if (n0 > 1 && tail < -0.2) for (i = 0; i < n0; i++) { var A0 = KED[i], A1 = KED[(i + 1) % n0], m0 = 0.5 + 0.5 * sin(t * 16 + i * 2); if (p.big) keBolt(g, x + A0[0], y + A0[1], x + A1[0], y + A1[1], 1.5 + wait, Math.floor(t * 14) + i * 5, 0.5 + 0.5 * m0, 5); else { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = KE.b; g.globalAlpha = 0.35 + 0.4 * m0; g.lineWidth = 2; g.beginPath(); for (k = 0; k <= 12; k++) { var vx = k / 12, wv = 5 * (0.4 + wait) * sin(vx * PI) * sin(vx * 18 - t * 30); g[k ? 'lineTo' : 'moveTo'](x + A0[0] + (A1[0] - A0[0]) * vx, y + A0[1] + (A1[1] - A0[1]) * vx + wv); } g.stroke(); g.strokeStyle = '#eaf6ff'; g.lineWidth = 0.8; g.stroke(); g.restore(); } }
  for (i = 0; i < 4; i++) { var A = el - p.at[i * 2], E = el - p.at[i * 2 + 1], X0 = x + KED[i][0], Y0 = y + KED[i][1], s = i % 2 ? -1 : 1, rot = (i - 1.5) * 0.16 * s;
    if (E > 0 && E < 0.55) for (k = 0; k < 3; k++) { var e2 = E - k * 0.07, r = 6 + 50 * B.out(e2 / 0.5); if (e2 <= 0) continue; B.ring(g, X0, Y0, r, C, (1 - e2 / 0.55) * (1 - k * 0.25), { w: (k ? 2 : 4) * (1 - e2 / 0.55) + 0.5, sq: 0.84 }); }
    if (E > 0 && E < 0.2) B.glow(g, X0, Y0, 34, C, (1 - E / 0.2));
    if (E > 0 && E < 0.3 && p.big && !V.calmN) for (k = 0; k < 4; k++) { var bz = k * 1.6 + i; keBolt(g, X0, Y0, X0 + cos(bz) * 46, Y0 + sin(bz) * 36, 2.2, k + i * 7 + Math.floor(E * 20), 1 - E / 0.3, 5); }
    if (A > -0.1 && A < 0.24) { var h = u01((A + 0.1) / 0.1), hk = h * h * h, fa = (1 - u01((A - 0.1) * 7.5)) * u01(h * 4), sz = 62 + 10 * hk - 4 * u01(A * 12);
      g.save(); g.globalAlpha *= fa; g.translate(X0 - s * 74 * (1 - hk), Y0); g.scale(s, 1); g.rotate(rot); B.streak(g, -130 * (0.4 + 0.6 * hk), 0, 6, 0, 17, p.big ? '#c01028' : KE.b, 0.55);
      if (!V.calmN) for (k = 0; k < 7; k++) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = k % 2 ? C : '#ffffff'; g.globalAlpha = fa * 0.7; g.translate(0, (hs(k, 4) - 0.5) * 46); lens(g, -60 - 70 * hs(k, 3), -10, 1.3); g.fill(); g.restore(); }
      if (im) stamp(g, im, -sz * 0.94, -sz * 0.375, sz, sz * 0.745); else { ball(g, KE.k, -12, 0, 15, 13); ball(g, '#f0c0a0', -13, -1, 13, 11); }
      g.restore(); if (A > 0) { var pv = A / 0.24; B.flare(g, X0 + s * 2, Y0, 30 * (1 - pv) + 5, C, 1 - pv, i); B.lines(g, X0, Y0, 12 + 12 * pv, 30 + 30 * pv, 9, i + 2, '#ffffff', (1 - pv) * 0.9, 0.8); if (!V.lite) B.sparks(g, X0, Y0, pv, i + 4, p.big ? '#ff6a7a' : KE.p, { n: 10, r: 38, up: 0.3, len: 9 }); } }
    if (E > 0 && tail < 0) { var pu = 1 + 0.3 * sin(t * (9 + 14 * wait) + i); g.save(); g.globalAlpha *= a; if (p.big) { B.soft(g, X0, Y0, 10 * pu, KE.k, 1); ball(g, KE.k, X0, Y0, 3.4 * pu); } B.orb(g, X0, Y0, (p.big ? 2.2 : 4) * pu, C, 0.95); g.restore(); } }
  if (tail > -0.25 && tail < 0) { var m = u01((tail + 0.25) / 0.25); m *= m; for (i = 0; i < 4; i++) B.streak(g, x + KED[i][0] * 2.4, y + KED[i][1] * 2.4, x + KED[i][0] * (1 - m), y + KED[i][1] * (1 - m), 3, C, 1); B.ring(g, x, y, 70 * (1 - m) + 3, C, m, { w: 3, sq: 0.84 }); B.orb(g, x, y, 4 + 9 * m, C, m); }
  if (tail < 0) return; var b = tail, fa2 = 1 - u01(b / 1.25);
  if (p.big) {
    if (b < 0.1) B.glow(g, x, y, 60, '#ffffff', (1 - b / 0.1) * 0.9);
    g.save(); g.globalAlpha *= fa2; B.soft(g, x, y, 62 * B.out(b * 7), KE.k, 1); B.glow(g, x, y, 84 * B.out(b * 6), '#ff1030', 0.7); ball(g, '#060208', x, y, 21 * B.out(b * 8) * (1 - u01(b / 1.1)), 19 * B.out(b * 8) * (1 - u01(b / 1.1))); g.restore();
    var top = V.cam ? V.cam.y : y - 240, N = V.lite ? 7 : 12; for (i = 0; i < N; i++) { var z = -PI / 2 + (i - (N - 1) / 2) * 2 * PI / N + (hs(i, 2) - 0.5) * 0.3, rr = (i === Math.floor(N / 2) || i === Math.floor(N / 2) - 1 ? max(150, y - top) : 76 + 66 * hs(i, 4)) * B.out(b * 7); keBolt(g, x, y, x + cos(z) * rr, y + sin(z) * rr * (sin(z) < 0 ? 1 : 0.7), (i % 3 ? 3.4 : 5.4) * (1 - u01(b / 1.2) * 0.6), i * 11 + (V.calmN ? 0 : Math.floor(b * 15)), fa2, 9); }
    B.ring(g, x, y, 22 + 110 * B.out(b / 0.7), KE.r, (1 - u01(b / 0.7)), { w: 7 * (1 - u01(b / 0.7)) + 0.5, sq: 0.84 }); B.flare(g, x, y, 62 * (1 - u01(b / 0.4)), '#ff4a60', 1 - u01(b / 0.4), 0.3);
  } else {
    if (b < 0.14) B.glow(g, x, y, 78, '#ffffff', (1 - b / 0.14) * 0.9); B.glow(g, x, y - 30, 80, KE.b, 0.55 * fa2, 1.5);
    for (i = 0; i < 9; i++) { var bb = b - i * 0.045; if (bb <= 0) continue; var up = i * 21 * B.out(bb / 0.3) + bb * 26, rr2 = (58 - i * 3.4) * B.back(u01(bb / 0.22)) * (1 + bb * 0.4); B.ring(g, x, y + 8 - up, rr2, i % 3 === 2 ? '#eaf6ff' : KE.b, (1 - u01(bb / 0.95)), { w: 6 * (1 - u01(bb / 0.95)) + 0.8, sq: 0.36 }); }      // 울림의 고리가 층층이 솟는다
    for (i = 0; i < 4; i++) { var e3 = b - i * 0.1; if (e3 > 0 && e3 < 0.8) B.ring(g, x, y + 6, 16 + 125 * B.out(e3 / 0.8), i % 2 ? '#ffffff' : KE.b, (1 - e3 / 0.8) * 0.9, { w: 6 * (1 - e3 / 0.8) + 0.5, sq: 0.62 }); }
    B.hit(g, x, y, 40, u01(b / 0.5), KE.b, 3); }
  if (!V.lite && b < 0.9) B.sparks(g, x, y, b / 0.9, 5, p.big ? '#ff5a70' : KE.p, { n: 26, r: 88, up: 0.8, len: 13, w: 1.8 }); } });
X.kind('ke_invert', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (!B) return; B.soft(g, x, y, 330, '#050106', (1 - f * f) * 0.95, 1.1); B.glow(g, x, y, 200, '#b00820', (1 - f) * 0.5, 0.9); B.lines(g, x, y, 40, 260, 20, 3, KE.r, 1 - f, 0.9); B.lines(g, x, y, 30, 170, 9, 7, KE.w, (1 - f) * 0.5, 0.9); } });
// 터진 자리의 여운. 기본: 울림이 밀어낸 물결 무늬의 땅이 겹겹이 남아 푸르게 식는다. 각성: 검은 번개가 땅 위를 기어 다닌다
X.kind('ke_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 2.6), i, j, k, t = V.calmN ? 0 : time; if (!B) return; y += 4;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y, 74, p.big ? '#080104' : '#040c22', 0.7, 0.64); B.glow(g, x, y, 66, p.big ? '#e01030' : KE.b, 0.4 * hot, 0.6);
  for (j = 0; j < 3; j++) { k = B.out(u01((el - j * 0.06) / 0.25)); if (k <= 0) continue; for (i = 0; i < 7 + j * 2; i++) { var z = i / (7 + j * 2) * PI * 2 + j * 0.4 + hs(i, j) * 0.3, r = (20 + j * 17) * k, wd = (PI / (7 + j * 2)) * 0.78, P = []; for (var m = 0; m <= 4; m++) { var zz = z - wd + wd * 2 * m / 4; P.push([x + cos(zz) * r, y + sin(zz) * r * 0.6]); } g.fillStyle = '#0b0a10'; g.globalAlpha = fade * 0.9; band(g, P.map(function (q) { return [q[0], q[1] + 1.4]; }), function (v) { return 2.6 * sin(PI * v) + 0.3; }); g.fillStyle = p.big ? '#5a4a4c' : '#7c8894'; band(g, P.map(function (q) { return [q[0], q[1] - 1]; }), function (v) { return 1.7 * sin(PI * v) + 0.2; }); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * hot * 0.8; g.fillStyle = p.big ? KE.r : KE.b; band(g, P, function (v) { return 1.1 * sin(PI * v); }); g.restore(); } } }
  g.globalAlpha = fade; if (p.big) for (i = 0; i < (V.lite ? 2 : 5); i++) { var tk = Math.floor(t * 7) + i * 3, z2 = hs(tk, 3) * 7, r2 = 14 + 44 * hs(tk, 5); keBolt(g, x + cos(z2) * r2, y + sin(z2) * r2 * 0.6, x + cos(z2 + 0.9) * (r2 + 14), y + sin(z2 + 0.9) * (r2 + 14) * 0.6, 1.7, tk, (0.35 + 0.65 * hot) * (1 - (t * 7) % 1 * 0.6), 5); }
  else for (i = 0; i < 3; i++) { var v = (t * 0.55 + i / 3) % 1; B.ring(g, x, y, 12 + 60 * v, KE.b, hot * (1 - v) * 0.7, { w: 1.6, sq: 0.6 }); }
  if (!V.lite) { if (el < 0.9) B.debris(g, x, y, el / 0.9, 7, '#77717c', { n: 12, r: 62, h: 46, s: 3.6, dark: '#1c1822' }); B.embers(g, x, y + 10, 90, 70, t, 9, p.big ? KE.r : KE.p, 12, hot); }
  g.restore(); } });
both(function (big) { K.reg('kenshiro', big, { motion: big ? '울림을 맞춰 검게 터뜨리기' : '엇박자로 두 번 울리는 주먹',
  cast: function (c) { var bm = big ? 1.5 : 2.6; open(c).dim(c.Z + bm + 1.6).castPose(big ? KE.r : KE.b).sfx('swoosh'); var q = tgt(c); c.q = q; if (K.G) K.G.buzz(c, 16); c.ring(q.x, q.y + 0.3, 26, big ? KE.r : KE.b, { dur: 0.4, inv: true }); c.fx('ke_echo', on(q, { at: c.T, big: big, boom: c.Z + bm, dur: c.Z + bm + 1.25 }));
    c.at(min(c.Z + bm - 0.25, 4.35), function () { c.sfx('charge'); if (K.G) K.G.buzz(c, [10, 40, 10, 40, 10]); });
    c.at(min(c.Z + bm, 4.6), function () { var z = q.id != null && c.pos(q.id) || [q.x, q.y]; if (big) c.fx('ke_invert', { x: z[0], y: z[1], dur: 0.34 }); c.fx('ke_after', { x: z[0], y: z[1], big: big, dur: 4 }); c.boom(big ? 'thunderBig' : 'quakeHit').shake(big ? 0.45 : 0.32).stop(0.09).flash(big ? '#ffd0d0' : KE.w, big ? 0.1 : 0.08).light(z[0], z[1], 44, big ? KE.r : KE.b, 0.8, 0.5).burst(z[0], z[1] - 0.4, big ? [KE.r, KE.k, KE.w] : [KE.b, KE.w], 14, { spd: 100, up: 40, life: 0.5 }); if (big) c.wash('#3a0408', 0.34, 1); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); }); },
  beat: function (c, i) { var q = tgt(c); if (i % 2) { c.sfx('heart').shake(0.1); if (K.G) K.G.buzz(c, 12); } else { c.boom('punch').shake(0.16).stop(0.02).light(q.x, q.y, 26, big ? KE.r : KE.b, 0.5, 0.2); if (K.G) K.G.buzz(c, 24); if (!c.calm) c.lunge(q.x >= c.ux ? 1 : -1, 0); } c.burst(q.x, q.y - 0.4, i % 2 ? [KE.b, KE.p] : [KE.w, KE.p], 3, { spd: 60, up: 26, life: 0.3 }); } }); });

// ───────── 윈리 ─────────
var SC = { y: '#ffb84a', w: '#fff4d8', b: '#8a5a30', d: '#4a3020', s: '#c3d0de', sd: '#4a5666', r: '#e05a3a' };
// 8.9.48 에 다시 그렸다: 뒤에서 큰 톱니바퀴들이 서로 물려 돌고, 펼친 연장 가방에서 기계 팔이 솟아 아군마다 조이고 때운다. 다 물리는 순간 쨍 하고 불티와 김이 오른다
// 톱니바퀴 (150×150). m: 0 놋쇠 · 1 쇠 · 2 구리
function scGear(m) { return bake('sc_gear' + m, 150, 150, function (q) { var i, n = [18, 14, 12][m], C = [['#4a2c0c', '#fff0b0', '#e8b44a', '#a8701c', '#6a4210'], ['#1c242e', '#ffffff', '#b8c6d4', '#71808f', '#3c4854'], ['#3a1408', '#ffd8b0', '#e08a50', '#a04c22', '#5e2610']][m]; q.translate(75, 75); function teeth(r0, r1, dx) { q.beginPath(); for (i = 0; i < n; i++) { var z = i / n * PI * 2, w = PI / n; q.lineTo(dx + cos(z - w * 0.95) * r0, dx + sin(z - w * 0.95) * r0); q.lineTo(dx + cos(z - w * 0.5) * r1, dx + sin(z - w * 0.5) * r1); q.lineTo(dx + cos(z + w * 0.5) * r1, dx + sin(z + w * 0.5) * r1); q.lineTo(dx + cos(z + w * 0.95) * r0, dx + sin(z + w * 0.95) * r0); } q.closePath(); }
  function holes() { var k = m === 1 ? 6 : 5; for (i = 0; i < k; i++) { q.save(); q.rotate(i / k * PI * 2); q.moveTo(50, 0); q.arc(0, 0, 50, PI / k * 0.62, -PI / k * 0.62, true); q.arc(0, 0, 25, -PI / k * 0.5, PI / k * 0.5); q.closePath(); q.restore(); } }
  teeth(62, 74, 0); holes(); q.fillStyle = C[0]; q.fill('evenodd'); teeth(61, 72.4, 0); holes(); q.fillStyle = grad(q, -60, -60, 60, 60, [0, C[1], 0.3, C[2], 0.65, C[3], 1, C[4]]); q.fill('evenodd'); q.strokeStyle = C[0]; q.lineWidth = 1.2; q.beginPath(); q.arc(0, 0, 57, 0, 7); q.stroke(); q.strokeStyle = C[1]; q.lineWidth = 1.4; q.beginPath(); q.arc(0, 0, 55.4, 2.4, 5.4); q.stroke(); q.fillStyle = C[0]; q.beginPath(); q.arc(0, 0, 17, 0, 7); q.fill(); q.fillStyle = grad(q, -14, -14, 14, 14, [0, C[1], 0.5, C[2], 1, C[4]]); q.beginPath(); q.arc(0, 0, 15, 0, 7); q.fill(); q.fillStyle = C[0]; q.beginPath(); for (i = 0; i < 6; i++) q.lineTo(cos(i * PI / 3) * 8, sin(i * PI / 3) * 8); q.fill(); q.fillStyle = C[3]; q.beginPath(); for (i = 0; i < 6; i++) q.lineTo(cos(i * PI / 3) * 6, sin(i * PI / 3) * 6); q.fill(); }); }
function gear(g, x, y, r, a, m) { g.save(); g.translate(x, y); g.rotate(a); stamp(g, scGear(m), -r, -r, r * 2, r * 2); g.restore(); }
function scWrench() { return bake('sc_wrench', 96, 30, function (q) { function sh(m) { q.beginPath(); q.moveTo(24, 10 - m); q.lineTo(70, 10 - m); q.lineTo(70, 20 + m); q.lineTo(24, 20 + m); q.closePath(); q.moveTo(28, 15); q.arc(15, 15, 13 + m, 0.9, PI * 2 - 0.9); q.closePath(); q.moveTo(95, 15); q.arc(82, 15, 12 + m, 0, 7); } q.fillStyle = '#141c26'; sh(1); q.fill(); q.fillStyle = grad(q, 0, 2, 0, 28, [0, '#ffffff', 0.35, '#c4d2e0', 0.6, '#8496a8', 1, '#3e4c5a']); sh(-0.6); q.fill(); q.fillStyle = '#141c26'; q.fillRect(0, 10.4, 15, 9.2); q.beginPath(); q.arc(82, 15, 5, 0, 7); q.fill(); q.fillStyle = '#5a6a7a'; q.fillRect(30, 13.4, 36, 3); q.fillStyle = '#ffffffa0'; q.fillRect(28, 11.2, 40, 1.1); }); }
function wrench(g, l) { stamp(g, scWrench(), -l * 0.16, -l * 0.155, l, l * 0.3125); }
function scBag() { return bake('sc_bag', 110, 64, function (q) { var i; q.fillStyle = '#24120a'; q.fillRect(4, 20, 102, 43); q.fillStyle = grad(q, 0, 21, 0, 62, [0, '#c88a50', 0.16, '#a8683a', 0.6, '#7c4826', 1, '#4a2814']); q.fillRect(6, 22, 98, 39); q.fillStyle = '#3a1e0e'; q.fillRect(6, 33, 98, 2.4); q.fillStyle = '#e0a868'; for (i = 0; i < 24; i++) q.fillRect(8 + i * 4, 25, 2.2, 0.9), q.fillRect(8 + i * 4, 57, 2.2, 0.9); [14, 84].forEach(function (x) { q.fillStyle = '#3a1e0e'; q.fillRect(x - 1, 20, 14, 43); q.fillStyle = grad(q, x, 0, x + 12, 0, [0, '#8a5230', 0.5, '#6a3c20', 1, '#4a2814']); q.fillRect(x, 21, 12, 41); q.fillStyle = '#4a2c0c'; q.fillRect(x - 1, 36, 14, 12); q.fillStyle = grad(q, 0, 37, 0, 47, [0, '#fff0b0', 0.5, '#e8b44a', 1, '#8a5a14']); q.fillRect(x + 0.4, 37.2, 11.2, 9.6); q.fillStyle = '#4a2c0c'; q.fillRect(x + 4, 39.6, 4, 5); }); for (i = 0; i < 7; i++) { var x = 22 + i * 10.4; q.save(); q.translate(x, 22); q.rotate((i - 3) * 0.1); q.fillStyle = '#141c26'; q.fillRect(-2.6, -18 + 4 * (i % 3), 5.2, 20); q.fillStyle = i % 2 ? '#d84a30' : '#b8c6d4'; q.fillRect(-1.6, -17 + 4 * (i % 3), 3.2, 18); q.fillStyle = '#ffffff90'; q.fillRect(-1.2, -17 + 4 * (i % 3), 0.9, 18); q.restore(); } }); }
// 기계 팔: 마디 둘과 놋쇠 관절, 끝에 연장
function scArm(g, x0, y0, jx, jy, ex, ey, w) { [['#141c26', 1.35], ['#7c8c9c', 1], ['#dce8f2', 0.42]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = w * C[1]; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x0 - (k > 1 ? 0.8 : 0), y0); g.lineTo(jx - (k > 1 ? 0.8 : 0), jy - (k > 1 ? 0.8 : 0)); g.lineTo(ex, ey - (k > 1 ? 0.8 : 0)); g.stroke(); }); ball(g, '#4a2c0c', jx, jy, w * 1.05); ball(g, '#e8b44a', jx, jy, w * 0.85); ball(g, '#fff0b0', jx - w * 0.25, jy - w * 0.3, w * 0.32); }
// 뒤에서 도는 톱니바퀴 셋과 바닥의 기름때 · 빛 (유닛 뒤). 처음에는 헛돌다 박자에 철컥 물려 함께 돈다
X.kind('sc_works', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 1.1), t = V.calmN ? 0 : el, b = el - p.hit, up = B && B.back(u01(el / 0.4)), lock = b > 0 ? 1 - u01(b / 0.5) : 0, j = V.calmN ? 0 : lock * 2 * sin(b * 90), sp = b > 0 ? 0.9 : 2.6, ph = V.calmN ? 0.3 : t * sp + (b > 0 ? p.hit * 1.7 : 0), s = p.big ? 1.2 : 1, i; if (!B) return; B.soft(g, x, y + 8, 96 * s, '#1c0f06', 0.6 * a, 0.56); B.glow(g, x, y - 20, 100 * s, SC.y, (0.3 + 0.5 * lock) * a, 1); g.globalAlpha = a;
  [[0, -64, 50, 1, 0], [-62, -28, 37, -50 / 37, 1], [63, -30, 36, -50 / 36, 2]].concat(p.big ? [[-44, -108, 24, -50 / 24, 2], [50, -104, 27, -50 / 27, 1]] : []).forEach(function (G2) { var r = G2[2] * s * up; gear(g, x + G2[0] * s * up + j, y + G2[1] * s * up, r, ph * G2[3], G2[4]); });
  if (b > 0 && b < 0.8) for (i = 0; i < 2; i++) { var px = x + (i ? 42 : -40) * s, py = y - 46 * s; B.sparks(g, px, py, b / 0.8, i + 3, '#ffe08a', { n: 16, r: 54, up: 0.5, grav: 60, len: 9, w: 1.5 }); B.flare(g, px, py, 40 * (1 - b / 0.8), SC.y, 1 - b / 0.8, 0.3); } for (i = 0; i < (V.lite ? 3 : 7); i++) { var v = (t * 0.55 + i / 7) % 1; B.soft(g, x + (hs(i, 3) - 0.5) * 150 * s, y - 20 - 70 * v, 8 + 15 * v, '#f0ece4', 0.3 * a * sin(PI * v)); } g.globalAlpha = 1; } });
X.kind('sc_open', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, a = env(el, p.dur, 0.08, 0.4), dn = u01(el / 0.16), o = B && B.back(u01((el - 0.18) / 0.3)), t = V.calmN ? 0.3 : el, Y0 = y + 2 - 70 * (1 - dn * dn), b = el - p.hit, i; if (!B) return; g.globalAlpha = a; B.shadow(g, x, y + 12, 44, 0.5 * a); stamp(g, scBag(), x - 37, Y0 - 24, 74, 43); if (el > 0.16 && el < 0.6) B.puff(g, x, y + 14, (el - 0.16) / 0.44, 3, '#d8c8a8', 0.6, { n: 9, r: 50, s: 12, flat: 1 });
  [-1, 1].forEach(function (s) { var jx = x + s * 46 * o, jy = Y0 - 20 - 34 * o, tw = b > -0.16 && b < 0.06 ? 1 : 0, ex = x + s * (20 + 5 * sin(t * 9 + s)) * o, ey = Y0 - 20 - (22 + 5 * cos(t * 11 + s)) * o; scArm(g, x + s * 24, Y0 - 14, jx, jy, ex, ey, 5.4); at(g, ex, ey, s > 0 ? PI - 0.7 + 0.9 * sin(t * 13) : 0.7 + 0.9 * sin(t * 13 + 1), max(0, o), function () { g.globalAlpha = a; wrench(g, 40); }); B.flare(g, ex - s * 4, ey + 4, (10 + 7 * sin(t * 40 + s)) * o, '#bfe8ff', a, t * 5); if (!V.lite) B.sparks(g, ex - s * 4, ey + 4, (t * 3 + (s > 0 ? 0.5 : 0)) % 1, Math.floor(t * 3) + s + 2, '#ffe08a', { n: 9, r: 30, up: 0.5, grav: 40, len: 7 }); });
  if (b > 0 && b < 0.7) { var k = b / 0.7; B.ring(g, x, y + 8, 16 + 100 * B.out(k), '#ffe8b0', (1 - k) * (1 - k), { w: 7 * (1 - k) + 0.5, sq: 0.52 }); B.glow(g, x, y - 20, 80, '#ffd070', (1 - k) * 0.7); for (i = 0; i < 12; i++) { var z = i * 0.524, r = 30 + 60 * B.out(k); B.soft(g, x + cos(z) * r, y + 8 + sin(z) * r * 0.5, 14, '#ffffff', 0.5 * (1 - k)); } } g.globalAlpha = 1; } });
// 기계 팔이 작업대에서 뻗어 나와 아군마다 조여 준다
X.kind('sc_fix', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, a = 1 - u01((f - 0.75) * 4), k, n = 0, t = V.calmN ? 0.3 : el, q = B && B.back(u01(el / 0.25)) * (1 - X.ease(u01((el - 0.8) / 0.25))); if (!B) return; for (k in V.vu) { var w = V.vu[k]; if (!w || !w.u || w.u.dead || w.gone || w.u.pet || w.u.side !== (V.vu[p.uid] && V.vu[p.uid].u ? V.vu[p.uid].u.side : 'ally') || Math.abs(w.x - p.x) + Math.abs(w.y - p.y) > 4.4 || n > 4) continue; n++; var X1 = w.x * 16 + 8, Y1 = w.y * 16 - 6, mx = (x + X1) / 2, my = min(y, Y1) - 32, ex = x + (X1 - x) * q, ey = y - 10 + (Y1 - y + 10) * q, jx = x + (mx - x) * q, jy = y - 10 + (my - y + 10) * q; g.globalAlpha = a; scArm(g, x, y - 8, jx, jy, ex, ey, 3.6); at(g, ex, ey, Math.atan2(ey - jy, ex - jx) + 0.5 * sin(t * 22), 1, function () { g.globalAlpha = a; wrench(g, 22); }); if (el > 0.2 && el < 0.9) { gear(g, X1 + 9, Y1 - 9, 8, t * 9, 0); gear(g, X1 - 9, Y1 - 5, 6, -t * 12, 1); B.sparks(g, X1, Y1, ((el - 0.2) * 3) % 1, n + Math.floor(el * 3), '#ffe08a', { n: 9, r: 24, up: 0.6, len: 6 }); B.glow(g, X1, Y1, 20, SC.y, 0.5 * a); } } g.globalAlpha = 1; } });
function scPad() { return bake('sc_pad', 40, 32, function (q) { for (var i = 2; i >= 0; i--) { q.fillStyle = '#141c26'; q.beginPath(); q.ellipse(20, 12 + i * 5, 18 - i * 2.4, 10, 0, 0, 7); q.fill(); q.fillStyle = grad(q, 4, 4, 34, 24, [0, '#ffffff', 0.35, '#c4d2e0', 0.7, '#7a8c9e', 1, '#3e4c5a']); q.beginPath(); q.ellipse(20, 12 + i * 5, 16.6 - i * 2.4, 8.8, 0, 0, 7); q.fill(); } q.fillStyle = '#4a2c0c'; q.beginPath(); q.arc(20, 11, 4, 0, 7); q.fill(); q.fillStyle = '#ffd468'; q.beginPath(); q.arc(19.6, 10.6, 2.8, 0, 7); q.fill(); }); }
X.kind('sc_plate', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), a = env(f * p.dur, p.dur, 0.2, 0.2); g.globalAlpha = a * 0.95; [-1, 1].forEach(function (s) { at(g, q[0] + s * 6, q[1] + 2.4, s * 0.25, [s, 1], function () { stamp(g, scPad(), -4.4, -3.6, 8.8, 7); }); }); g.globalAlpha = 1; } });
both(function (big) { K.reg('schweitzer', big, { motion: big ? '큰 작업대로 쇠 어깨받이 채우기' : '가방을 펼쳐 작업대 세우기',
  cast: function (c) { open(c).dim(c.Z + 2).castPose(SC.y).pose('sink', 0.5, 3).sfx('slam'); c.fx('sc_works', { x: c.ux, y: c.uy, big: big, hit: c.Z, dur: c.Z + 4.4 }); c.fx('sc_open', { x: c.ux, y: c.uy, hit: c.Z, dur: 1.5 }); },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 c.boom('shieldUp').shake(0.14).sfx('heal'); c.who(true, function (x, y, i) { c.at(i * 0.06, function () { c.burst(x, y - 0.4, [SC.y, SC.w, SC.s], 6, { spd: 40, up: 40, life: 0.6, grav: 90 }).ring(x, y + 0.2, 13, SC.y, { dur: 0.5, rise: 6 }); c.light(x, y, 26, SC.y, 0.5, 0.6); }); }, 6); c.flash(SC.w, 0.05); c.boom('slam').stop(0.05).wash('#8a5210', 0.24, 1); c.ring(c.ux, c.uy + 0.2, big ? 70 : 52, SC.y, { dur: 0.6, w: 3 }).light(c.ux, c.uy, 60, SC.y, 0.7, 0.7); c.at(0.16, function (c2) { c2.ring(c.ux, c.uy + 0.2, big ? 54 : 40, SC.w, { dur: 0.5, w: 2 }).sfx('tap'); c2.burst(c.ux, c.uy - 0.6, [SC.y, SC.w, SC.r], big ? 16 : 10, { spd: 70, up: 50, life: 0.6, grav: 120 }); }); } }); });

// ───────── 핸콕 ─────────
var MD = { p: '#ff75bc', d: '#c72163', k: '#401938', w: '#fff5dc', y: '#ffce69', s: '#8991a7', sd: '#302b45', sl: '#e5eaf6' };
// 8.9.48 에 다시 그렸다 (조각 이름과 칸은 그대로): 유리알 같은 큰 하트에서 사랑의 빛이 길을 훑고, 지나간 땅이 회색 돌로 굳는다. 맞은 이는 제 모습 그대로 석상이 되어 금이 가고, 때가 되면 분홍빛을 뿜으며 깨진다
function mdPath(q, s) { q.beginPath(); q.moveTo(0, s * 0.92); q.bezierCurveTo(-s * 0.5, s * 0.5, -s * 1.08, s * 0.12, -s * 0.98, -s * 0.42); q.bezierCurveTo(-s * 0.9, -s * 0.98, -s * 0.2, -s * 1.02, 0, -s * 0.44); q.bezierCurveTo(s * 0.2, -s * 1.02, s * 0.9, -s * 0.98, s * 0.98, -s * 0.42); q.bezierCurveTo(s * 1.08, s * 0.12, s * 0.5, s * 0.5, 0, s * 0.92); q.closePath(); }
// 하트 (100×100): 깊은 테 · 빛이 도는 몸 · 젖은 듯한 빛 두 점. gold 면 금테를 두른다
function mdHeart(gold) { return bake('md_heart' + (gold ? 1 : 0), 100, 100, function (q) { var gr; q.translate(50, 52); mdPath(q, 47); q.fillStyle = gold ? '#8a4a10' : '#6a0c3c'; q.fill(); if (gold) { mdPath(q, 45); q.fillStyle = grad(q, -40, -40, 40, 40, [0, '#fff6c8', 0.35, '#ffd060', 0.7, '#d08820', 1, '#ffe08a']); q.fill(); } mdPath(q, gold ? 38 : 44); gr = q.createRadialGradient(-14, -18, 2, 0, 0, 52); gr.addColorStop(0, '#ffe2f2'); gr.addColorStop(0.3, '#ff8ec8'); gr.addColorStop(0.68, '#f23c94'); gr.addColorStop(1, '#a0105c'); q.fillStyle = gr; q.fill(); q.save(); mdPath(q, gold ? 38 : 44); q.clip(); q.globalCompositeOperation = 'lighter'; q.fillStyle = '#ff9ad060'; q.beginPath(); q.ellipse(12, 24, 30, 15, -0.7, 0, 7); q.fill(); q.fillStyle = '#ffffffd0'; q.beginPath(); q.ellipse(-20, -20, 11, 6.5, -0.7, 0, 7); q.fill(); q.beginPath(); q.ellipse(-29, -6, 3.4, 2.4, -0.8, 0, 7); q.fill(); q.strokeStyle = '#ffffff70'; q.lineWidth = 2; q.beginPath(); q.arc(4, 0, 34, 0.5, 1.5); q.stroke(); q.restore(); }); }
function mdAt(g, x, y, s, rot, a, gold) { if (!(a > 0) || s < 0.5) return; g.save(); g.globalAlpha *= min(1, a); g.translate(x, y); if (rot) g.rotate(rot); stamp(g, mdHeart(gold), -s / 2, -s / 2, s, s); g.restore(); }
// 금빛 화살 (100×30, 촉이 오른쪽): 하트 촉 · 꼬인 대 · 깃
function mdArrow() { return bake('md_arrow', 100, 30, function (q) { q.fillStyle = '#5a2408'; q.fillRect(8, 12.6, 74, 4.8); q.fillStyle = grad(q, 0, 13, 0, 17, [0, '#fff8d8', 0.5, '#ffd060', 1, '#b06c14']); q.fillRect(8, 13.4, 74, 3.2); for (var i = 0; i < 9; i++) { q.fillStyle = '#c87a1c'; q.beginPath(); q.moveTo(24 + i * 6, 16.6); q.lineTo(26 + i * 6, 13.4); q.lineTo(27.6 + i * 6, 13.4); q.lineTo(25.6 + i * 6, 16.6); q.fill(); } [-1, 1].forEach(function (s) { for (i = 0; i < 3; i++) { q.fillStyle = ['#c02470', '#ff8ac8', '#ffe0f0'][i]; q.beginPath(); q.moveTo(20 - i, 15); q.lineTo(12 - i, 15 + s * (10 - i * 2.6)); q.lineTo(0 + i * 2, 15 + s * (10 - i * 2.6)); q.lineTo(7 + i, 15); q.fill(); } }); q.save(); q.translate(85, 15); q.rotate(-PI / 2); mdPath(q, 14); q.fillStyle = '#6a0c3c'; q.fill(); mdPath(q, 12.4); q.fillStyle = grad(q, -10, -10, 10, 12, [0, '#ffe2f2', 0.4, '#ff6ab4', 1, '#b0145e']); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(-5, -5, 3, 1.8, -0.6, 0, 7); q.fill(); q.restore(); }); }
// 하트에서 나온 빛이 길을 훑는다. 하트 고리가 차례로 밀려 나간다
X.kind('md_gaze', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var t = p.t, B = K.G, a = env(t, p.dur, 0.08, 0.4), q = u01((t - p.at[0] + 0.24) / 0.24), i, tm = V.calmN ? 0 : t, hx = x + cos(p.a) * 17, hy = y - 6 + sin(p.a) * 17, Lr = p.len * 16 + 10, pu = 1 + 0.07 * sin(tm * 16), gr = B && B.back(u01(t / 0.26)); if (!B) return;
  if (q > 0) { frame(g, hx, hy, p.a, function () { var e = B.out(q), wd = (17 + 3 * sin(tm * 21)) * (1 - u01((t - p.at[0] - 0.05) / 0.5)); g.globalAlpha = a; B.streak(g, Lr * e, 0, -6, 0, wd * 0.7, '#ff3c96', 0.55); B.beam(g, 2, 0, Lr * e - 12, 0, wd * 0.36, '#ff6ab8', 0.9, tm); });
    for (i = 0; i < (V.lite ? 4 : 7); i++) { var v = (tm * 1.9 + i / 7) % 1, d = Lr * v; if (d > Lr * q) continue; mdAt(g, hx + cos(p.a) * d, hy + sin(p.a) * d, 16 + 42 * v, 0, a * (1 - v) * 0.85); } }
  B.glow(g, hx, hy, 62, '#ff5aa8', 0.6 * a * u01(t * 5)); if (t < p.at[0]) for (i = 0; i < 8; i++) { var w = 1 - ((t * 2.6 + i / 8) % 1), z = i * 2.4; B.streak(g, hx + cos(z) * 60 * w, hy + sin(z) * 46 * w, hx + cos(z) * 48 * w, hy + sin(z) * 37 * w, 2, '#ffb0d8', 1 - w); }
  mdAt(g, hx, hy, 54 * gr * pu * (1 + 0.35 * (q > 0 ? sin(PI * u01(q * 1.2)) : 0)), 0, a); if (q > 0.6) B.flare(g, hx, hy, 34, '#ffd0e8', (1 - u01((t - p.at[0]) / 0.3)) * a, 0.2); if (!V.lite) B.sparks(g, hx, hy, (t * 2.2) % 1, Math.floor(t * 2.2), '#ffc0e0', { n: 9, r: 46, up: 0.5, len: 6 }); g.globalAlpha = 1; } });
// 시위와 화살은 겹이 달라서 앞 겹을 그릴 때의 좌표를 기억하면 한 프레임씩 어긋난다.
function mdPull(t, beats, i) { var start = i ? beats[0] : 0, release = beats[i] - (i ? .17 : .23); return out((t - start) / (release - start)) * (1 - out((t - release) * 24)); }
// 하트를 길게 늘인 활 (64×150): 금테 · 분홍 몸 · 끝의 말린 장식. 활은 유닛 뒤에, 시위에서 풀린 화살만 앞에 그린다
function mdBowArt() { return bake('md_bow', 64, 150, function (q) { var s; for (s = 0; s < 2; s++) { q.save(); q.translate(18, 75); if (s) q.scale(1, -1); q.lineCap = 'round'; [['#5a0c34', 15], ['#ffce5a', 12], ['#e03488', 8.6], ['#ff8cc8', 4.2], ['#ffe6f4', 1.4]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(36 - k * 0.7, 2); q.bezierCurveTo(46 - k * 0.8, -26, 26, -62, 4, -62); q.bezierCurveTo(-12, -62, -14, -44, -3, -42); q.stroke(); }); q.fillStyle = '#ffce5a'; q.beginPath(); q.arc(-3, -42, 4.6, 0, 7); q.fill(); q.fillStyle = '#fff6d8'; q.beginPath(); q.arc(-4, -43.4, 1.7, 0, 7); q.fill(); q.restore(); } q.save(); q.translate(53, 75); mdPath(q, 9.6); q.fillStyle = '#8a4a10'; q.fill(); mdPath(q, 8.2); q.fillStyle = grad(q, -8, -8, 8, 8, [0, '#fff6c8', 0.5, '#ffc040', 1, '#c07818']); q.fill(); q.restore(); }); }
X.kind('md_bow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var t = p.t, B = K.G, u = B && B.back(u01(t / 0.24)), d = mdPull(t, p.at, t < p.at[0] ? 0 : 1), a = env(t, p.dur, 0.08, 0.4); if (!B) return; B.glow(g, x + cos(p.a) * 20, y + sin(p.a) * 20, 80, '#ff5aa8', (0.35 + 0.35 * d) * a);
  at(g, x, y - 2, p.a, [u, u], function () { g.globalAlpha = a; var bx = 15 - d * 34; g.save(); g.globalCompositeOperation = 'lighter'; [['#ff6ab8', 3.4, 0.5], ['#ffffff', 1.1, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); g.moveTo(-4 + d * 5, -38 + d * 4); g.lineTo(bx, 0); g.lineTo(-4 + d * 5, 38 - d * 4); g.stroke(); }); g.restore(); g.globalAlpha = a; g.scale(1 + 0.06 * d, 1 - 0.08 * d); stamp(g, mdBowArt(), -8, -68, 58, 136); }); g.globalAlpha = 1; } });
X.kind('md_volley', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var t = p.t, i, j, B = K.G, Lr = p.len * 16, n = V.lite ? 2 : 3; if (!B) return;
  for (j = 0; j < 2; j++) { var fl = j ? 0.17 : 0.23, z = t - p.at[j], q = u01(1 + z / fl), d = mdPull(t, p.at, j); if ((j && t < p.at[0]) || z > 0.5) continue;
    for (i = -n; i <= n; i++) { if (i && !q) continue; var qq = u01(q * 1.25 - Math.abs(i) * 0.08), r0 = 24 - d * 32, r = r0 + (Lr - r0 - 11 * Math.abs(i)) * qq, b = i * (4 + (j ? 9 : 7) * sin(PI * qq) * 1.7), sz = (i ? 62 : 84) * (q ? 1 : 0.9), al = q >= 1 ? 1 - u01(z / 0.45) : u01(t * 6); frame(g, x, y - 2, p.a, function () { g.globalAlpha = al; if (qq > 0) B.streak(g, r - 120 * qq, b * 0.7, r, b, i ? 5 : 8, '#ff4a9e', 0.65 * al); at(g, r, b, i * 0.1 * cos(PI * qq), 1, function () { g.globalAlpha = al; stamp(g, mdArrow(), -sz, -sz * 0.15, sz, sz * 0.3); }); B.glow(g, r - 6, b, i ? 11 : 20, '#ff8ac8', 0.7 * al); }); }
    if (z > -0.02 && z < 0.5) { var k = u01(z / 0.5); for (i = 0; i < p.len; i++) { var hx = x + cos(p.a) * (i + 1) * 16, hy = y + sin(p.a) * (i + 1) * 16, v = u01(k * 1.5 - i * 0.06); if (v > 0 && v < 1) mdAt(g, hx, hy - 10 - 34 * B.out(v), 12 + 15 * v + (i % 2 ? 5 : 0), (i % 2 ? 0.25 : -0.25), 1 - v); } } } g.globalAlpha = 1; } });
// 적의 모습을 그대로 돌로: 빛깔을 빼고 돌결과 빛을 입힌다
var mdCache = {};
function mdStatue(V, id) { var w = V.vu[id], sp, k, cv, c, q, i; if (!w || !w.u || typeof document === 'undefined') return null; try { sp = DS.unitSprite(w.u); var fl = w.u.face < 0; k = sp[0] + '|' + (sp[1] ? JSON.stringify(sp[1]).slice(0, 60) : '') + (fl ? 1 : 0); if (mdCache[k]) return mdCache[k]; cv = DS.spriteCanvas(sp[0], sp[1], { flip: fl, hd: 1 }); c = document.createElement('canvas'); c.width = cv.width * 2; c.height = cv.height * 2; q = c.getContext('2d'); q.imageSmoothingEnabled = false; q.drawImage(cv, 0, 0, c.width, c.height); var W2 = c.width, H2 = c.height;
    q.globalCompositeOperation = 'saturation'; q.fillStyle = '#808080'; q.fillRect(0, 0, W2, H2); q.globalCompositeOperation = 'screen'; q.fillStyle = '#6c6e7c'; q.fillRect(0, 0, W2, H2); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, W2, H2, [0, '#ffffff', 0.5, '#d4d4de', 1, '#8a88a0']); q.fillRect(0, 0, W2, H2); for (i = 0; i < 40; i++) { q.fillStyle = i % 2 ? '#a8a6b4' : '#e8e6ee'; q.fillRect(hs(i, 3) * W2, hs(i, 4) * H2, W2 * 0.04, H2 * 0.03); } q.globalCompositeOperation = 'destination-in'; q.drawImage(cv, 0, 0, W2, H2); if (Object.keys(mdCache).length > 24) mdCache = {}; return mdCache[k] = { cv: c, w: cv.lw || cv.width / 2 }; } catch (e) { return null; } }
// 석상: 발밑부터 돌이 차오르고, 시간이 가면 금이 벌어져 분홍빛이 샌다. 큰 한 방에 먼저 깨진 돌은 곧 거둔다
X.kind('md_stone', { L: 1, ink: true, draw: function (g, p, f, time, V) { var v = V.vu[p.tid], u = v && v.u, st = K.has(u, 'md_stone'), B = K.G; if (!st || u.dead || (p.st && p.st !== st) || !B) return; p.st = st;
  var q = F(V, p), left = st.until - V.sim.t, k = u01(1 - left / st.e.dur), S = mdStatue(V, p.tid), x = q[0], y = q[1], up = u01(p.t / 0.35), i, j, sh = V.calmN || left > 0.5 ? 0 : sin(left * 90) * (0.5 - left) * 2.4, w = S ? S.w : 18, ht = w + 2;
  B.soft(g, x, y + 7, 13, '#14101c', 0.55, 0.45); if (S) { g.save(); g.beginPath(); g.rect(x - w, y + 9 - ht * up, w * 2, ht * up + 1); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(S.cv, x - w / 2 + sh, y + 8 - w, w, w); g.restore(); }
  if (up < 1) B.glow(g, x, y + 9 - ht * up, 13, '#ffb0d8', 0.9, 0.35);
  g.save(); g.lineCap = 'round'; for (i = 0; i < 4; i++) { var d = u01(k * 2.4 - 0.3 - 0.34 * i); if (!d) break; var cx = x + (i % 2 ? 2 : -3) + sh, cy = y - 4 + i * 2, an = i * 1.7 + 0.6 + 6 * hs(p.x * 3 + p.y, 5); g.beginPath(); g.moveTo(cx, cy); for (j = 0; j < 4; j++) { an += (hs(i * 4 + j, 6) - 0.5) * 1.5; cx += cos(an) * 3 * d; cy += sin(an) * 3.2 * d; g.lineTo(cx, cy); } g.strokeStyle = '#1c1426'; g.lineWidth = 0.9; g.stroke(); var hot = u01((k - 0.55) / 0.45); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; g.strokeStyle = '#ff5aae'; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.45; g.stroke(); g.restore(); } } g.restore();
  B.glow(g, x, y - 2, 20, '#ff5aae', u01((0.6 - left) / 0.6) * 0.8); mdAt(g, x, y - 18 - 2 * sin((V.calmN ? 0 : p.t) * 5), 9 * B.back(u01(p.t / 0.3)), 0, 0.95 * u01(left * 4), st.sid === DS.wiUlt('medusa', true)); } });
// 석상이 깨진다: 분홍 빛살이 터져 나오고 돌덩이가 포물선으로 흩어진다
X.kind('md_break_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i, n = V.calmN || V.lite ? 5 : 11, a = 1 - u01((f - 0.55) / 0.45), k; if (!B) return; k = B.out(f / 0.5);
  if (f < 0.25) B.glow(g, x, y - 4, 34, '#ffffff', (1 - f / 0.25) * 0.9); B.glow(g, x, y - 4, 40, '#ff4a9e', 0.8 * (1 - u01(f / 0.7))); B.lines(g, x, y - 4, 8 + 12 * k, 16 + 22 * k, 9, 5, '#ffb0d8', (1 - f) * 0.9, 0.9); B.ring(g, x, y + 5, 8 + 34 * k, '#ff7abc', (1 - f) * (1 - f), { w: 3.4 * (1 - f) + 0.4, sq: 0.5 }); B.pillar(g, x, y + 8, 9 * (1 - f), 90 * k, '#ff5aae', (1 - u01(f / 0.7)) * 0.7);
  for (i = 0; i < n; i++) { var z = i * 2.4 + p.x, r = (12 + 26 * hs(i, 5)) * k, h = (14 + 26 * hs(i, 6)) * 4 * f * (1 - f), s = 2.4 + 3.4 * hs(i, 7); at(g, x + cos(z) * r, y + 3 + sin(z) * r * 0.5 - h, i + f * 7, 1, function () { g.globalAlpha = a; col(g, '#2a2634', [-s - 0.8, s * 0.7 + 0.6, -s * 0.5, -s - 0.8, s + 0.8, -s * 0.4, s * 0.8, s + 0.6]); col(g, '#8c8a9c', [-s, s * 0.6, -s * 0.4, -s, s, -s * 0.3, s * 0.7, s * 0.8]); col(g, '#dcdae6', [-s * 0.8, s * 0.2, -s * 0.4, -s, s * 0.7, -s * 0.4, 0, 0]); }); }
  mdAt(g, x, y - 12 - 34 * k, 13 + 9 * k, 0, 1 - u01((f - 0.3) / 0.6)); B.puff(g, x, y + 5, f, 3, '#b8b4c4', 0.5, { n: 6, r: 24, s: 9, flat: 1 }); g.globalAlpha = 1; } });
// 길: 빛이 지나간 자리부터 풀밭이 회색 돌로 굳는다. 깨진 뒤에도 금 간 돌바닥이 남아 분홍빛이 식는다
function mdSlab() { return bake('md_slab', 140, 60, function (q) { var i, k, n = 0; for (k = 0; k < 4; k++) for (i = 0; i < 9; i++) { var x = i * 16 + (k % 2 ? -7 : 0) + 3 * hs(n, 3), y = 5 + k * 13 + 2 * hs(n, 4), e = Math.abs(k - 1.5) > 1 ? 0.55 : 1, w = 7.4 * (0.9 + 0.2 * hs(n, 5)), P = []; n++; for (var m = 0; m < 6; m++) { var z = m / 6 * PI * 2 + 0.3; P.push(x + 8 + cos(z) * w * (0.95 + 0.2 * hs(n + m, 6)), y + 5 + sin(z) * w * 0.8 * (0.9 + 0.2 * hs(n + m, 7))); } q.globalAlpha = e * (i === 0 || i === 8 ? 0.6 : 1); q.fillStyle = '#221e2c'; poly(q, P.map(function (v, t) { return v + (t % 2 ? 1.4 : 0); })); q.fillStyle = ['#8a8896', '#9c9aaa', '#7c7a8a'][n % 3]; poly(q, P); q.fillStyle = '#c8c6d4'; poly(q, [P[6], P[7], P[8], P[9], P[10], P[11], x + 9, y + 3, x + 4, y + 4]); q.strokeStyle = '#4c4858'; q.lineWidth = 0.7; if (n % 2) { q.beginPath(); q.moveTo(x + 4, y + 7); q.lineTo(x + 8, y + 4); q.lineTo(x + 12, y + 8); q.stroke(); } } }); }
X.kind('md_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), Lr = p.len * 16 + 6, t = V.calmN ? 0 : time, k, i, hot; if (!B) return; k = B.out(u01((el - p.at[0] + 0.22) / 0.3)); hot = 1 - u01((el - p.at[0]) / 1.4) + u01((el - p.pop + 0.5) / 0.5) * (1 - u01((el - p.pop - 0.1) / 1.6));
  g.save(); g.globalAlpha *= a; for (i = 0; i < 6; i++) { var px = x + cos(p.a) * Lr * (i + 0.5) / 6, py = y + 5 + sin(p.a) * Lr * (i + 0.5) / 6; if ((i + 0.5) / 6 > k + 0.1) continue; B.soft(g, px, py, 30, '#0e0814', 0.5, 0.85); }
  frame(g, x + cos(p.a) * 6, y + 5 + sin(p.a) * 6, p.a, function () { if (k > 0) { g.save(); g.beginPath(); g.rect(-8, -40, Lr * k + 8, 80); g.clip(); stamp(g, mdSlab(), -4, -24, Lr + 6, 50); g.restore(); if (k < 1) { B.glow(g, Lr * k, 0, 26, '#ffb0d8', 1); } } });
  for (i = 0; i < 6; i++) { px = x + cos(p.a) * Lr * (i + 0.5) / 6; py = y + 5 + sin(p.a) * Lr * (i + 0.5) / 6; if ((i + 0.5) / 6 < k) B.glow(g, px, py, 28, '#ff4a9e', 0.5 * min(1, hot) + 0.05 * sin(t * 4 + i), 0.8); }
  var pb = el - p.pop; if (pb > -0.35 && pb < 1.1) { var hx = x + cos(p.a) * Lr * 0.5, hy = y - 26 + sin(p.a) * Lr * 0.5, hk = pb < 0 ? 0.35 * u01((pb + 0.35) / 0.35) : 0.35 + 0.65 * B.back(u01(pb / 0.2)), ha = pb < 0 ? 0.35 : 1 - u01((pb - 0.25) / 0.85); B.glow(g, hx, hy, 130 * hk, '#ff3c96', 0.9 * ha); mdAt(g, hx, hy, (150 + 60 * max(0, pb)) * hk * 1.1, 0, ha * 0.85); if (pb > 0) { B.ring(g, hx, hy + 30, 30 + 120 * B.out(pb / 0.8), '#ffb0d8', 1 - u01(pb / 0.8), { w: 5, sq: 0.5 }); for (i = 0; i < 12; i++) { var mz = i * 0.52, mr = 40 + 80 * B.out(pb / 0.9); mdAt(g, hx + cos(mz) * mr, hy + sin(mz) * mr * 0.8, 9 + 8 * hs(i, 2), mz, ha); } } }      // 깨지는 때: 길 뒤로 커다란 하트가 부풀었다 흩어진다
  if (!V.lite && k > 0) { B.embers(g, x + cos(p.a) * Lr * 0.5, y + 10 + sin(p.a) * Lr * 0.5, Math.abs(cos(p.a)) * Lr + 30, 70, t, 9, '#ff9ad0', 12, min(1, 0.4 + hot)); for (i = 0; i < 5; i++) { var v = (t * 0.32 + i / 5) % 1, d = Lr * hs(i, 8); mdAt(g, x + cos(p.a) * d + 5 * sin(t * 2 + i) + (hs(i, 9) - 0.5) * 20, y + sin(p.a) * d - 66 * v, 6 + 5 * hs(i, 3), 0.3 * sin(t * 2 + i), 0.75 * sin(PI * v)); } }
  g.restore(); } });
both(function (big) { K.reg('medusa', big, { motion: big ? '하트를 활처럼 당겨 화살비 쏘기' : '손 창틀로 내다보아 돌 만들기',
  cast: function (c) {
    open(c).dim(c.Z + 2).castPose(MD.p).sfx(big ? 'charge' : 'blink'); c.fx('md_lane', { x: c.ux, y: c.uy, a: c.a0, len: c.S.len, at: c.T, pop: c.Z + (big ? 3 : 2.6), dur: c.Z + 5 }); if (K.G) K.G.buzz(c, 16);
    var o = { x:c.ux,y:c.uy,a:c.a0,len:c.S.len,at:c.T,dur:c.Z + .5 };
    if (big) c.bow = c.fx('md_bow',{ x:c.ux,y:c.uy,a:c.a0,dur:o.dur,at:c.T });
    c.shot = c.fx(big ? 'md_volley' : 'md_gaze',o);
  },
  cancel: function (c) { if (c.shot) c.shot.dur = c.shot.t; if (c.bow) c.bow.dur = c.bow.t; },
  beat: function (c, i, L) { c.boom(big ? 'arrow' : 'holy').shake(L ? 0.26 : 0.16).stop(L ? 0.05 : 0.02); if (K.G) K.G.buzz(c, L ? [60, 40, 110] : 22); chips(c, [MD.p, MD.w], 4); if (L) { c.sfx('press').light(c.cx, c.cy, 56, MD.p, 0.7, 0.5).flash('#ffe0f0', 0.1).wash('#8a1458', 0.34, 1); } } }); });
})();
