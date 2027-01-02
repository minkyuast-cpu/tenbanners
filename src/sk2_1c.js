// 필살기 대개편 (sk2) 1번 몫 ③: 스쿠나 · 무잔 · 오차코 · 올마이트 · 쇼토 · 이이다 · 츠유 · 리커버리 걸 · 엔데버 · 광개토대왕 · 주몽 · 을지문덕 · 온달
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-1.json. 붓은 sk2_1a.js 의 DS.sk2w
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx, Q = DS.sk2w, FX = DS.WI_FX2; if (!K || !Q) return;
var say = Q.say, by = Q.by, sub = K.sub;
function H(m, s, b, o) { var e = { t: 'dmg', m: m }; if (s) e.hitShare = s; if (b) e.b = b; for (var k in o) e[k] = o[k]; return e; }
function M(m, s, b, o) { var e = H(m, s, b, o); e.type = 'magic'; return e; }
function ids(a, b) { return a.id < b.id ? -1 : 1; }
function put(sim, v, x, y) { if (v.role === 'boss' || v.big || DS.fpBig && DS.fpBig(v)) { sim.emit({ t: 'resist', id: v.id, k: 'pull' }); return false; } var p = sim.freeNear(x, y, v.mt || 'foot', 2); if (!p) return false; sim.moveTo(v, p.x, p.y); sim.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 }); return true; }
Q.put = put; Q.H = H; Q.M = M;
FX.sk1At = FX.sk1At || function (sim, u, e, T, pw, c) { var st = K.put(sim, u, e.s, { dur: e.dur, by: u, e: e }); if (st) { st.at = { x: c.x, y: c.y }; st.dir = c.x >= u.x ? 1 : -1; } };      // 겨눈 자리를 기억하는 상태
// 길 양옆 한두 칸의 적을 길 위로 끌어 세운다 (이이다)
FX.sk1Line = FX.sk1Line || function (sim, u, e, T, pw, c, tgt, top, tiles) {
  if (!tiles || !tiles.length) return; var on = {}; tiles.forEach(function (t) { on[t[0] + ',' + t[1]] = 1; });
  sim.units.filter(function (v) { return !v.dead && v.side !== u.side && v.side !== 'neutral' && !on[v.x + ',' + v.y]; }).sort(ids).forEach(function (v) {
    if (v.role === 'boss' || v.big) return; var best = null, bd = 99; tiles.forEach(function (t) { var d = Math.abs(t[0] - v.x) + Math.abs(t[1] - v.y); if (d <= (e.w || 1) && d < bd && sim.pass(v.mt || 'foot', t[0], t[1]) && !sim.occ[t[1] * sim.w + t[0]]) { bd = d; best = t; } });
    if (best) { sim.moveTo(v, best[0], best[1]); sim.emit({ t: 'knock', id: v.id, x: v.x, y: v.y, pull: 1 }); } });
};

// ───────── 스쿠나 · 휩쓸기: 손가락만 까딱하면 둘레가 바둑판처럼 썰린다 ─────────
K.hero('jekyll', { arch: 'sweep', c: ['#ff3a4a', '#1a0a10', '#ffe6e0'],
  base: { name: '손가락을 삼킨다', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', wx: [{ k: 'healcut', k2: 0.5, dur: 12 }], beats: [0.6, 0.95, 1.45],
    eff: [H(2.2, 0.22), { t: 'buff', s: 'atk', p: 60, dur: 12, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 12, to: 'self' }, H(2.2, 0.22, 1), H(2.2, 0.46, 2), { t: 'knock', n: 1, b: 2 }],
    desc: '마른 손가락을 삼켜 힘이 돌아온다. 12초 동안 내 공격 +60%, 방어 −30%. 손을 까딱하면 둘레 2칸이 세로, 가로, 빗금으로 세 번 썰린다. 모두 195%, 밀어낸다.' },
  aw: { name: '복마어주자', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', wx: [{ k: 'healcut', k2: 0.5, dur: 14 }], beats: [0.6, 0.85, 1.1, 1.35, 1.6, 1.85, 2.1, 2.6],
    eff: [H(2.8, 0.07), { t: 'buff', s: 'atk', p: 80, dur: 14, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 14, to: 'self' }].concat([1, 2, 3, 4, 5, 6].map(function (b) { return b % 2 ? H(2.8, 0.12, b, { to: 'foe', r: 1 }) : H(2.8, 0.07, b); }), [H(2.8, 0.34, 7), { t: 'knock', n: 2, b: 7 }]),
    desc: '낡은 문 앞에 앉으면 둘레 3칸이 쉬지 않고 썰린다. 여덟 번, 곁 1칸은 더 촘촘하다. 모두 170%에서 270%, 2칸 밀어낸다. 14초 동안 내 공격 +80%, 방어 −30%.' } });

// ───────── 무잔 · 시간과 공간: 발밑의 문으로 떨어뜨려 엉뚱한 자리로 쏟는다 ─────────
K.state('ph_doors', { every: 0.05, tick: function (sim, u, st) {
  if (st.n++) return; var L = K.near(sim, u, 3, u, true).sort(function (a, b) { return K.dist(u, b) - K.dist(u, a) || ids(a, b); }).slice(0, st.e.n), s = (u.face || 1) > 0 ? 1 : -1, spot = null, i;
  for (i = 0; i < 3 && !spot; i++) { var q = [[s * 2, 0], [-s * 2, 0], [0, 2]][i]; if (sim.pass('foot', u.x + q[0], u.y + q[1])) spot = { x: u.x + q[0], y: u.y + q[1] }; } if (!spot) return; st.spot = spot;
  L.forEach(function (v) { var from = { x: v.x, y: v.y }; if (put(sim, v, spot.x, spot.y)) { say(sim, u, st.sid, from, 'ph_door', [v.id]); say(sim, u, st.sid, v, 'ph_drop', [v.id]); } });
} });
K.hero('phantom', { arch: 'time', c: ['#ff5a6a', '#1c1018', '#ffe0a8'],
  base: { name: '무한성', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'plague', beats: [0.6, 1.2, 1.55],
    eff: [M(2.2, 0.4), { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -30 }, { t: 'wState', s: 'ph_doors', dur: 0.4, to: 'self', n: 4 }, M(2.2, 0.28, 1), M(2.2, 0.3, 2), { t: 'buff', s: 'def', p: -20, dur: 8, b: 2 }],
    desc: '적의 발밑에 미닫이문이 열린다. 둘레 3칸의 적 넷까지가 떨어져 한자리로 쏟아지고, 문마다 뻗은 검은 채찍이 두 번 휘감는다. 둘레 3칸에 모두 220%, 둔화, 게이지 −30, 방어 −20% (8초).' },
  aw: { name: '뒤집힌 방', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'plague', beats: [0.55, 1.05, 1.55, 2.2],
    eff: [M(2.8, 0.2), { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'wState', s: 'ph_doors', dur: 0.4, to: 'self', n: 3 }, M(2.8, 0.2, 1), { t: 'wState', s: 'ph_doors', dur: 0.4, to: 'self', n: 3, b: 1 }, M(2.8, 0.2, 2), { t: 'wState', s: 'ph_doors', dur: 0.4, to: 'self', n: 6, b: 2 }, M(2.8, 0.42, 3), { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }],
    desc: '문에서 문으로 세 번 떨어지며 자리가 뒤섞이고, 마지막에 방이 뒤집혀 모두 한자리에 쏟아진다. 둘레 3칸에 모두 285%, 둔화, 게이지 −40, 방어 −25% (10초).' } });

// ───────── 오차코 · 낙하: 적과 돌을 띄워 두었다가 두 손을 모아 떨어뜨린다 ─────────
K.state('oc_float', { every: 9, k: 'oc_float' });
K.hero('ochako', { arch: 'fall', c: ['#ff9ac8', '#7a3a5c', '#fff0f8'],
  base: { name: '유성 호우', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', beats: [0.5, 1.6, 1.9],
    eff: [H(2.3, 0.05), { t: 'wHold', dur: 1.1 }, { t: 'wState', s: 'oc_float', dur: 1.1 }, H(2.3, 0.5, 1), H(2.3, 0.38, 2), { t: 'knock', n: 1, b: 2 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2, b: 2 }],
    desc: '손끝으로 건드리면 둥실. 2칸 반경의 적과 돌이 1초 동안 떠오른다. 두 손을 맞대면 적이 떨어지고 돌무더기가 뒤따라 쏟아진다. 모두 220%, 한 칸 밀기. 둘레 2칸 아군 보호막 60%.' },
  aw: { name: '전부 해제', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', beats: [0.5, 1.95, 2.3],
    eff: [H(3, 0.05), { t: 'wHold', dur: 1.45 }, { t: 'wState', s: 'oc_float', dur: 1.45, big: 1 }, H(3, 0.64, 1), H(3, 0.24, 2), { t: 'knock', n: 2, b: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3, b: 2 }],
    desc: '적도 돌도 울타리도 하늘에서 한 덩어리로 뭉친다. 1.4초 뒤 한꺼번에 놓아 떨어뜨린다. 2칸 반경에 모두 290%, 두 칸 밀기. 둘레 3칸 아군 보호막 100%.' } });

// ───────── 올마이트 · 돌파: 날아와 앞을 막아서고, 주먹 하나로 구름을 걷는다 ─────────
var MX = { type: 'magic', stat: 'mix' };
K.hero('allmight', { arch: 'dash', c: ['#ffd23a', '#1c3f8a', '#fffbe0'],
  base: { name: '디트로이트 스매시', tg: 'enemy', rng: [1, 6], leap: true, fx: 'fist', ic: 'brace', beats: [0.75],
    eff: [H(3.5, 0, 0, MX), { t: 'knock', n: 2 }, { t: 'wCover', r: 4, dur: 3, k: 1.2 }, { t: 'taunt', to: 'foe', r: 2, dur: 3 }],
    desc: '6칸 밖에서도 날아와 적 앞에 우뚝 선다. 주먹 한 번에 기공 350%, 두 칸 밀어낸다. 구름이 걷힌다. 3초 동안 가장 다친 아군 대신 맞고, 둘레 2칸 적은 나를 노린다.' },
  aw: { name: '유나이티드 스테이츠 스매시', tg: 'enemy', rng: [1, 7], leap: true, fx: 'fist', ic: 'brace', beats: [0.65, 1.5],
    eff: [H(4.6, 0.26, 0, MX), { t: 'wCover', r: 5, dur: 4, k: 1.2 }, { t: 'taunt', to: 'foe', r: 2, dur: 4 }, H(4.6, 0.72, 1, MX), { t: 'knock', n: 3, b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '7칸 밖에서 날아와 왼손으로 받아 내고, 남은 힘을 모은 오른손을 도장 찍듯 내리친다. 모두 기공 450%, 세 칸 밀기, 게이지 −40. 4초 동안 가장 다친 아군 대신 맞고, 둘레 2칸 적은 나를 노린다.' } });

// ───────── 쇼토 · 진: 땅을 반으로 갈라 한쪽은 얼리고 한쪽은 태운다. 줄을 넘으면 터진다 ─────────
K.state('sh_half', { L: 0, every: 0.25, k: 'sh_half', tick: function (sim, u, st) {
  var c = st.at, L, S = st.sd || (st.sd = {}); if (!c) return; st.n++; L = K.near(sim, c, 2, u, true);
  L.forEach(function (v) { var s = v.x === c.x ? 0 : (v.x > c.x ? 1 : -1) * st.dir; if (s && S[v.id] && S[v.id] !== s && S[v.id] < 5) { S[v.id] = 9; say(sim, u, st.sid, v, 'sh_steam', sub(sim, u, st.sid, v, { r: 0, eff: [M(2.1, 0.28)] })); } else if (s && !S[v.id]) S[v.id] = s;
    if (st.n % 6 === 0) { if (s < 0) sub(sim, u, st.sid, v, { r: 0, eff: [{ t: 'status', s: 'slow', dur: 3 }] }); else sub(sim, u, st.sid, v, { r: 0, eff: [M(2.1, 0.07)] }); } });
} });
K.hero('shoto', { arch: 'field', c: ['#8fdcff', '#c8402a', '#fff6e8'],
  base: { name: '천공 빙벽', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', beats: [0.55, 0.95],
    eff: [M(2.1, 0.42), { t: 'status', s: 'slow', dur: 8 }, M(2.1, 0.42, 1), { t: 'gauge', v: -25, b: 1 }, { t: 'sk1At', s: 'sh_half', dur: 6, b: 1 }],
    desc: '왼쪽은 불, 오른쪽은 얼음. 2칸 반경의 땅을 반으로 가른다. 모두 마법 180%, 8초 둔화, 게이지 −25. 6초 동안 얼음 쪽은 느려지고 불 쪽은 따끔하다. 가운데 줄을 넘는 적은 김이 터져 60% 더.' },
  aw: { name: '팽랭열파', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', beats: [0.6, 1.7],
    eff: [M(2.8, 0.26), { t: 'wHold', dur: 1 }, { t: 'status', s: 'slow', dur: 10 }, M(2.8, 0.68, 1), { t: 'gauge', v: -40, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'sk1At', s: 'sh_half', dur: 5, b: 1 }],
    desc: '얼음 산을 세워 2칸 반경을 1초 가둔다. 산 밑에 불씨 하나를 대면 통째로 터진다. 모두 마법 265%, 10초 둔화, 게이지 −40, 한 칸 밀기. 그 자리에 반은 얼음, 반은 불인 땅이 5초 남는다.' } });

// ───────── 이이다 · 끌어모으기: 적을 줄 세운 뒤 엔진 발차기로 꿰뚫는다 ─────────
K.hero('iida', { arch: 'gather', c: ['#4aa0ff', '#20304e', '#f2f8ff'],
  base: { name: '레시프로 버스트', tg: 'dir', len: 5, dash: true, ride: null, fx: 'charge', ic: 'hoof', beats: [0.5, 1.05, 1.3],
    eff: [H(2.5, 0.1), { t: 'sk1Line', w: 1 }, H(2.5, 0.42, 1), H(2.5, 0.42, 2), { t: 'knock', n: 2, b: 2 }],
    desc: '줄을 서십시오! 직선 5칸의 양옆 1칸 적까지 줄 위로 끌어 세운다. 엔진을 돌려 그 줄을 꿰뚫고 끝에서 돌려 찬다. 모두 240%, 두 칸 밀어낸다.' },
  aw: { name: '레시프로 엑스텐드', tg: 'dir', len: 5, dash: true, ride: null, fx: 'charge', ic: 'hoof', beats: [0.5, 1.0, 1.5],
    eff: [H(3.2, 0.1), { t: 'sk1Line', w: 2 }, H(3.2, 0.36, 1), H(3.2, 0.46, 2), { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'slow', dur: 7, b: 2 }],
    desc: '하얀 줄 두 가닥. 직선 5칸의 양옆 2칸 적까지 줄 위에 세운다. 갈 때는 왼발, 올 때는 오른발. 모두 300%, 두 칸 밀어내고 7초 둔화.' } });

// ───────── 츠유 · 휩쓸기: 혀로 적 하나를 감아 철퇴처럼 돌린다 ─────────
var WA = { type: 'magic', stat: 'atk' };
K.state('ts_hide', { every: 9, pre: function (sim, u, dmg, src, o, st) { return o && o.skill ? dmg : dmg * 0.6; } });
K.hero('tsuyu', { arch: 'sweep', c: ['#7fd86a', '#2c5a3a', '#ffd0dc'],
  base: { name: '개구리 혀 채찍', tg: 'self', area: 'r2', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.55, 0.95, 1.4],
    eff: [H(1.8, 0.23, 0, WA), H(1.8, 0.23, 1, WA), H(1.8, 0.4, 2, WA), { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'wet', dur: 10, b: 2 }],
    desc: '악! 개굴. 혀로 가까운 적 하나를 감아 철퇴처럼 두 바퀴 돌린다는 것이다. 둘레 2칸이 함께 맞는다는 것이다. 끝에 휙 던져 모두 180%, 2칸 밀기, 10초 젖음.' },
  aw: { name: '장마 물결', tg: 'self', area: 'r2', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.5, 0.9, 1.3, 1.7, 2.3],
    eff: [H(2.4, 0.15, 0, WA), { t: 'wState', s: 'ts_hide', dur: 3, to: 'self' }, H(2.4, 0.15, 1, WA), H(2.4, 0.15, 2, WA), H(2.4, 0.15, 3, WA), H(2.4, 0.27, 4, WA), { t: 'knock', n: 3, b: 4 }, { t: 'status', s: 'wet', dur: 12, b: 4 }, { t: 'gauge', v: -40, b: 4 }],
    desc: '악! 개굴. 비를 부르고 풀빛으로 숨는다는 것이다. 혀만 나와 적 둘을 번갈아 감아 네 번 부딪친다는 것이다. 둘레 2칸에 모두 240%, 3칸 밀기, 게이지 −40. 3초 동안 평타를 40% 덜 받는다는 것이다.' } });

// ───────── 리커버리 걸 · 살림: 많이 다친 순서대로 찾아가 볼에 쪽 ─────────
K.state('rg_bed', { every: 9, k: 'rg_bed', pre: function (sim, v, dmg) { return dmg * 0.15; } });
K.state('rg_visit', { every: 0.4, k: 'rg_visit', tick: function (sim, u, st) {
  if (!st.path) { st.path = [[u.x, u.y, sim.t]]; st.seen = {}; } if (st.n >= st.e.n) return; st.n++;
  var v = K.near(sim, u, 7, u, false).filter(function (o) { return !st.seen[o.id] && o.role !== 'summon'; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || ids(a, b); })[0]; if (!v) return; st.seen[v.id] = 1; st.path.push([v.x, v.y, sim.t]);
  if (st.e.bed && v.hp < v.mhp * 0.35) K.put(sim, v, 'rg_bed', { dur: 1.2, by: u, sid: st.sid }); say(sim, u, st.sid, v, 'rg_kiss', sub(sim, u, st.sid, v, { r: 0, aid: [{ t: 'heal', m: st.e.m }] }));
} });
K.hero('recoverygirl', { arch: 'heal', c: ['#ff8ab4', '#6a4a7a', '#fff4e0'],
  base: { name: '할머니 뽀뽀', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.5, 1.9],
    eff: [{ t: 'mend', r: 6, m: 2.1 }, { t: 'wState', s: 'rg_visit', dur: 1.6, to: 'self', n: 3, m: 0.75 }, { t: 'heal', m: 0.35, b: 1 }, { t: 'buff', s: 'quick', p: 20, dur: 12, b: 1 }],
    desc: '많이 다친 순서대로 콩콩 걸어가 볼에 쪽. 가장 다친 아군은 마공의 210%, 이어 셋까지 찾아가 75%씩 고친다. 끝에 사탕을 물려 모든 아군 35% 회복, 12초 동안 행동 소모 −20%.' },
  aw: { name: '보건실은 열려 있다', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.5, 2.4],
    eff: [{ t: 'mend', r: 7, m: 2.8 }, { t: 'cleanse' }, { t: 'wState', s: 'rg_visit', dur: 2.3, to: 'self', n: 5, m: 0.95, bed: 1 }, { t: 'heal', m: 0.45, b: 1 }, { t: 'buff', s: 'quick', p: 30, dur: 14, b: 1 }],
    desc: '침대가 줄지어 굴러 나온다. 가장 다친 아군은 280%, 이어 다섯까지 95%씩. 체력 35% 아래면 침대에 누워 1.2초 동안 거의 다치지 않는다. 상태 이상을 풀고, 모두 45% 더 회복, 행동 소모 −30% (14초).' } });

// ───────── 엔데버 · 변신: 칠수록 달아올라 주황에서 하양으로. 끝에 모두 내뿜는다 ─────────
K.hero('endeavor', { arch: 'form', c: ['#ff7a2a', '#7a1c0c', '#fff4c0'],
  base: { name: '제트 번', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', beats: [0.5, 1.0, 1.5, 2.2],
    eff: [M(2.3, 0.18), M(2.3, 0.18, 1), M(2.3, 0.18, 2), M(2.3, 0.38, 3), { t: 'knock', n: 1, b: 3 }, { t: 'status', s: 'burn', dur: 10, p: 3, b: 3 }, { t: 'wForm', dur: 7, r: 1, k: 'en_blaze', hit: [M(1, 0.16)] }],
    desc: '온몸에 불을 둘러 점점 달아오른다. 직선 6칸을 세 번 지지고, 하얗게 달아 한꺼번에 내뿜는다. 모두 마법 210%, 화상 10초, 한 칸 밀기. 7초 동안 불의 몸이라 평타가 둘레 1칸까지 지진다.' },
  aw: { name: '프로미넌스 번', tg: 'dir', len: 8, fx: 'fire', ic: 'gust', beats: [0.5, 0.95, 1.4, 2.2, 2.45, 2.7],
    eff: [M(3, 0.12), M(3, 0.12, 1), M(3, 0.12, 2), M(3, 0.18, 3), M(3, 0.18, 4), M(3, 0.2, 5), { t: 'knock', n: 1, b: 5 }, { t: 'status', s: 'burn', dur: 12, p: 4, b: 5 }, { t: 'gauge', v: -30, b: 5 }, { t: 'wForm', dur: 8, r: 1, k: 'en_blaze', big: 1, hit: [M(1, 0.2)] }],
    desc: '하늘에 해가 하나 더 뜬 듯 하얗게 탄다. 직선 8칸을 세 번 지지고, 모든 불을 한 줄로 모아 세 번 훑는다. 모두 마법 275%, 화상 12초, 게이지 −30. 8초 동안 평타가 둘레 1칸까지 지진다.' } });

// ───────── 광개토대왕 · 군단: 철갑 기병이 사방으로 달려 나가 땅의 금을 넓힌다 ─────────
K.pet('gw_rider', { name: '철갑 기병', size: 1.4, base: 'm_lancer', sprite: 'sk2_gw_rider', c: ['#d8503a', '#2a2e38', '#ffe0a0'], hp: 1.1 });
K.hero('gwanggaeto', { arch: 'legion', c: ['#d8503a', '#2a2e38', '#ffe0a0'],
  base: { name: '사방을 넓히다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'hoof', beats: [0.6, 1.1],
    eff: [H(2.1, 0.22), H(2.1, 0.42, 1), { t: 'knock', n: 1, b: 1 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 1 }, { t: 'wPet', pet: 'gw_rider', n: 2, dur: 10, cap: 3, k: 0.6, ka: 1, kh: 0.7, b: 1 }],
    desc: '붉은 금에서 철갑 기병이 솟아 사방으로 내달린다. 둘레 2칸을 두 번 밀어내며 모두 140%. 기병 둘은 10초 동안 남아 싸운다. 둘레 3칸 아군 게이지 +30.' },
  aw: { name: '광개토 영락', tg: 'self', area: 'r3', side: 'enemy', fx: 'quake', ic: 'hoof', beats: [0.6, 1.05, 1.5],
    eff: [H(2.7, 0.18, 0, { to: 'foe', r: 1 }), H(2.7, 0.2, 1, { to: 'foe', r: 2 }), H(2.7, 0.32, 2), { t: 'knock', n: 2, b: 2 }, { t: 'gauge', v: 45, to: 'ally', r: 4, b: 2 }, { t: 'wPet', pet: 'gw_rider', n: 3, dur: 12, cap: 4, k: 0.65, ka: 0.95, kh: 0.8, b: 2 }],
    desc: '금이 1칸, 2칸, 3칸으로 세 번 넓어진다. 가까운 적일수록 여러 번 맞아 모두 190%까지, 2칸 밀어낸다. 철갑 기병 셋이 12초 동안 싸운다. 둘레 4칸 아군 게이지 +45.' } });

// ───────── 주몽 · 한 방: 끝까지 당긴 긴 화살 하나 ─────────
K.hero('jumong', { arch: 'snipe', c: ['#ffd76a', '#2c5a8a', '#f6fbff'],
  base: { name: '신궁', tg: 'dir', len: 10, fx: 'arrow', ic: 'mark', beats: [1.0],
    eff: [H(2.45), { t: 'wFF', m: 0.3, say: '피해!' }],
    desc: '활을 끝까지 당겨 1초를 겨눈다. 화살 하나가 직선 10칸을 꿰뚫어 줄에 선 적 모두에게 245%.' },
  aw: { name: '하늘의 활', tg: 'dir', len: 10, fx: 'arrow', ic: 'mark', beats: [1.1, 1.5],
    eff: [H(3, 0.8), { t: 'status', s: 'mark', dur: 10, p: 20 }, { t: 'wFF', m: 0.3, say: '피해!' }, H(3, 0.22, 1)],
    desc: '물고기와 자라가 놓은 다리를 달려 해를 등지고 쏜다. 직선 10칸을 꿰뚫고, 뒤따라 물고기 떼가 뛰어오른다. 줄에 선 적 모두에게 305%, 표식(+20%).' } });

// ───────── 을지문덕 · 끌어모으기: 지는 척 불러들이고 둑을 튼다 ─────────
K.hero('euljimundeok', { arch: 'gather', c: ['#58b8e8', '#1c4a6a', '#f0fbff'],
  base: { name: '살수대첩', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'water', ic: 'wave', beats: [0.4, 1.5],
    eff: [{ t: 'status', s: 'wet', dur: 10 }, { t: 'wPullTo', n: 2, r: 4, g: 30 }, { t: 'wDmgN', m: 1.6, per: 0.15, cap: 6, type: 'magic', b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '깃발을 꽂아 두고 지는 척 물러난다. 4칸 안의 적이 얕은 강바닥으로 몰려든다. 1초 뒤 둑이 터져 2칸 반경을 쓸어 간다. 160%, 휩쓸린 적 하나마다 15%씩 세다. 젖음, 한 칸 밀기.' },
  aw: { name: '살수의 물길', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'water', ic: 'wave', beats: [0.4, 1.4, 1.8, 2.3],
    eff: [{ t: 'status', s: 'wet', dur: 12 }, { t: 'wPullTo', n: 3, r: 4, g: 30 }, { t: 'wDmgN', m: 0.55, per: 0.18, cap: 6, type: 'magic', b: 1 }, { t: 'wDmgN', m: 0.65, per: 0.18, cap: 6, type: 'magic', b: 2 }, { t: 'wDmgN', m: 1.05, per: 0.18, cap: 6, type: 'magic', b: 3 }, { t: 'knock', n: 1, b: 3 }, { t: 'gauge', v: -40, b: 3 }],
    desc: '깃발 셋에 적이 세 갈래로 몰려든다. 둑도 셋. 물이 무릎을 치고, 넘어뜨리고, 통째로 실어 간다. 2칸 반경에 모두 200%, 휩쓸린 적 하나마다 18%씩 세다. 게이지 −40, 한 칸 밀기.' } });

// ───────── 온달 · 돌파: 쓸수록 자세가 좋아진다 ─────────
K.hero('ondal', { arch: 'dash', c: ['#d8a860', '#5a3a1c', '#f8f0d8'],
  base: { name: '평강의 가르침', tg: 'dir', len: 5, dash: true, ride: null, fx: 'charge', ic: 'charge', beats: [0.5],
    eff: [H(2.2, 0, 0, { vs: 'low', vx: 1.5 }), { t: 'gauge', v: -30 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'self' }],
    desc: '처음엔 삐뚤빼뚤, 세 번째부터 곧게 달린다. 직선 5칸의 적 모두에게 220% (체력 절반 아래면 1.5배), 게이지 −30. 내 공격 +25% (12초).' },
  aw: { name: '아차산의 돌진', tg: 'dir', len: 6, dash: true, ride: null, fx: 'charge', ic: 'charge', beats: [0.6, 1.1],
    eff: [H(2.8, 0.58, 0, { vs: 'low', vx: 1.5 }), { t: 'buff', s: 'atk', p: 35, dur: 14, to: 'self' }, H(2.8, 0.36, 1, { vs: 'low', vx: 1.5 }), { t: 'gauge', v: -40, b: 1 }],
    desc: '비탈을 내려오며 산사태를 끌고 온다. 직선 6칸을 치고 흙더미가 또 덮친다. 모두 300% (체력 절반 아래면 1.5배), 게이지 −40. 내 공격 +35% (14초).' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 철갑 기병: 말도 사람도 짙은 잿빛 쇠비늘. 투구 꼭대기에 붉은 술, 아주 긴 창
  A.add('sk2_gw_rider', { g: 'pet', rim: '#ffb090', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([6, 60, 14, 50, 34, 47, 54, 52, 60, 60, 32, 63]), '#5a6478', 2, 1); line(g, [30, 48, 56, 42], '#c8d2e0', 1.8); return; }
    A.lean(g, pose, 0.1, function () { var s = step === 1 ? 4 : step === 2 ? -4 : 0, i, atk = pose === 'atk', S = '#5e6a82', D = '#444e64', L = '#8d9ab2';
      [[17, s], [23, -s], [42, -s], [47, s]].forEach(function (q) { P(g, cap(q[0], 46, q[0] + q[1], 58.6, 2.7), D, 1, 0.5); });
      P(g, B([11, 38, 20, 32, 36, 32, 50, 34, 53, 43, 44, 50, 26, 50, 13, 47]), S, 3.4, 1.4); for (i = 0; i < 9; i++) A.curve(g, 14 + i * 4, 45, 16 + i * 4, 48.6, 18 + i * 4, 45, D, 1); for (i = 0; i < 8; i++) A.curve(g, 16 + i * 4, 40, 18 + i * 4, 43.4, 20 + i * 4, 40, L, 1);
      P(g, V([44, 40, 48, 22, 55, 16, 62, 24, 61, 29, 54, 28, 52, 42]), S, 2.4, 1.2); P(g, V([51, 18, 53, 11, 56, 17]), S, 0.6, 0.4); dot(g, 56, 22.4, 1.3, '#ffd28a'); line(g, [48, 34, 58, 30], '#d8503a', 1.4); A.curve(g, 11, 38, 3, 44 + s * 0.4, 5, 54, '#2a2e38', 3);
      P(g, V([25, 20, 39, 20, 41, 37, 23, 37]), S, 2.6, 1.2); [24, 29, 34].forEach(function (y) { line(g, [25, y, 39, y], D, 1); }); P(g, V([26, 19, 26, 10, 32, 5.6, 38, 10, 38, 19, 32, 21]), L, 2.2, 1.6); P(g, V([28, 13.4, 38, 13.4, 37.4, 16.6, 28.6, 16.6]), '#161a24', 0, 0, 0); dot(g, 34.6, 15, 1.1, '#ffd28a'); A.curve(g, 32, 6, 27, -2, 19, 3, '#e0503a', 2.8);
      var x = atk ? 62 : 52, y = atk ? 25 : 2; line(g, [atk ? 12 : 30, atk ? 34 : 44, x, y], '#6a4a2c', 2); P(g, atk ? V([60, 22, 66, 24.6, 60, 27.6]) : V([49, 5, 53.6, -4, 55, 6]), '#e6eef6', 0.8, 0.8); P(g, cap(38, 24, 42, 31, 2.8), S, 1, 0.5); });
  } });
})();

if (!X || !U || !Q.b) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff', F = U.follow, G = Q.b;
var poly = G.poly, col = G.col, box = G.box, ball = G.ball, ring = G.ring, at = G.at, star = G.star, band = G.band, env = G.env, bolt = G.bolt, open = G.open, tgt = G.tgt, on = G.on, bang = G.bang, chips = G.chips, both = G.both, stOf = G.stOf, bake = G.bake, stamp = G.stamp, grad = G.grad, tongue = G.tongue;
// 적의 몸을 잠깐 띄운다 (그림만)
function lift(c, id, dur, amp) { var w = c.V.vu[id]; if (!w || c.calm) return; if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: dur, amp: amp, dx: 0, dy: 0, ox: 0, oy: 0 }; }
Q.lift = lift;
function near(c, x, y, r, n) { var T = []; c.near(x, y, r, function (px, py, i, u) { T.push([px, py]); }, n || 6); return T; }

// ───────── 스쿠나 ─────────
var JE = { r: '#ff2a40', d: '#5a0814', k: '#0e060a', w: '#fff0ec', b: '#d8cbb8', b2: '#7a6a5a' };
// 8.9.36 스쿠나를 다시 그렸다. 서 있는 사람 그림자(je_stand)는 거뒀다: 보이지 않는 칼금이 땅과 공기를 가른다.
// 칼금의 자리. m: 0 세로 · 1 가로 · 2 빗금. 돌려주는 것은 [x0, y0, x1, y1, 어긋나는 쪽]
function jeLines(m, n, R) { var L = [], i, Rx = R, Ry = R * 0.66; for (i = 0; i < n; i++) { var u = ((i + 0.5) / n * 2 - 1), h = Math.sqrt(max(0, 1 - u * u)), s = i % 2 ? 1 : -1, x0, y0, x1, y1, t; if (m === 0) { x0 = u * Rx; x1 = x0; y0 = -h * Ry - 12; y1 = h * Ry; } else if (m === 1) { y0 = u * Ry - 5; y1 = y0; x0 = -h * Rx; x1 = h * Rx; } else { x0 = u * Rx - h * Rx * 0.62; x1 = u * Rx + h * Rx * 0.62; y0 = -h * Ry * 0.85 - 6; y1 = h * Ry * 0.85 - 6; if (i % 2) { t = y0; y0 = y1; y1 = t; } } L.push([x0, y0, x1, y1, s]); } return L; }
// 공기를 가르는 줄: 가는 흰 실선이 먼저 지나가고, 맞는 순간 붉게 번쩍인다 (유닛 위)
X.kind('je_cuts', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, LN = p.ln || (p.ln = jeLines(p.m, p.n, p.r * 1.35)), i, b = el - p.hit; if (!B) return; g.save(); g.translate(x, y + 2);
  for (i = 0; i < LN.length; i++) { var l = LN[i], k = u01((el - i * 0.008) * 18), hx = l[0] + (l[2] - l[0]) * k, hy = l[1] + (l[3] - l[1]) * k;
    if (b < 0) { g.globalAlpha = 0.95; g.fillStyle = '#ffffff'; band(g, [[l[0], l[1]], [hx, hy]], function (q) { return 0.2 + 0.9 * q; }); if (k < 1 && i % 3 === 0) B.glow(g, hx, hy, 5, JE.w, 0.8); }
    else { var a = 1 - u01(b / 0.26), mx = (l[0] + l[2]) / 2, my = (l[1] + l[3]) / 2, w = 3.4 * a + 0.4, ex = (l[2] - l[0]) * 0.16, ey = (l[3] - l[1]) * 0.16; g.globalAlpha = 1; B.streak(g, mx, my, l[0] - ex, l[1] - ey, w, JE.r, a); B.streak(g, mx, my, l[2] + ex, l[3] + ey, w, JE.r, a); } }
  if (b >= 0 && b < 0.12) B.glow(g, 0, -4, p.r * 1.25, JE.r, (1 - b / 0.12) * 0.42, 0.66);
  g.restore(); g.globalAlpha = 1; } });
// 땅에 남는 칼금: 한 박자 뒤 검붉게 벌어지고, 붉은 기운이 오르다가 식는다 (바닥)
X.kind('je_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, LN = p.ln || (p.ln = jeLines(p.m, p.n, p.r * 1.35)), i, j, opn = out(el / 0.22), hot = 1 - u01(el / 2.6), a = 1 - u01((el - p.dur + 1) / 1), W3 = p.m === 2 ? 5.4 : 3.2; if (!B) return; g.save(); g.translate(x, y + 2); for (j = 0; j < 4; j++) for (i = 0; i < LN.length; i++) { var l = LN[i], P = []; for (var k = 0; k <= 8; k++) { var q = k / 8, jt = k && k < 8 ? (hs(i * 9 + k, 5) - 0.5) * 2.2 : 0; P.push([l[0] + (l[2] - l[0]) * q + (p.m === 1 ? 0 : jt), l[1] + (l[3] - l[1]) * q + (p.m === 1 ? jt : 0)]); } g.globalAlpha = a * (j === 0 ? 0.9 : j === 3 ? hot : 1); g.fillStyle = ['#b0a088', '#5a0814', '#0a0406', '#ff3a50'][j]; band(g, j ? P : P.map(function (v) { return [v[0] - 0.8, v[1] - 1.6]; }), function (v) { return W3 * [1.05, 1, 0.66, 0.24][j] * opn * Math.pow(sin(PI * v), 0.7) + 0.1; }); } g.restore(); g.globalAlpha = 1; } });
// 세상이 칼금을 따라 어긋났다가 제자리로 돌아온다: 이미 그려진 화면의 반쪽씩을 옮겨 찍는다 (느린 기기와 조용한 화면에서는 쉰다)
X.kind('je_slip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, k = el < 0.04 ? el / 0.04 : 1 - u01((el - p.hold) / 0.14), cv = g.canvas, T, sc, a = p.a, R = p.r, px, py, r2, sgn, dx, dy; if (V.lite || V.calmN || k <= 0 || !cv || !g.getTransform) return;
  T = g.getTransform(); sc = Math.sqrt(T.a * T.a + T.b * T.b); px = T.a * x + T.c * y + T.e; py = T.b * x + T.d * y + T.f; r2 = R * sc + 6;
  for (sgn = -1; sgn <= 1; sgn += 2) { g.save(); g.beginPath(); g.arc(x, y, R, a + (sgn > 0 ? 0 : PI), a + (sgn > 0 ? PI : 2 * PI)); g.closePath(); g.clip(); g.setTransform(1, 0, 0, 1, 0, 0); dx = cos(a) * p.off * k * sgn * sc; dy = sin(a) * p.off * k * sgn * sc; try { g.drawImage(cv, px - r2, py - r2, r2 * 2, r2 * 2, px - r2 + dx, py - r2 + dy, r2 * 2, r2 * 2); } catch (e) {} g.restore(); }
  g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = k; g.fillStyle = JE.k; poly(g, [-R, 0, 0, -1.6 * k - 0.4, R, 0, 0, 1.6 * k + 0.4]); g.globalAlpha = k * 0.9; g.fillStyle = JE.r; poly(g, [-R, 0, 0, -2.4 * k - 0.6, R, 0, 0, -1.4 * k - 0.4]); g.fillStyle = JE.w; g.globalAlpha = k * 0.7; poly(g, [-R * 0.8, 0, 0, 2.2 * k + 0.5, R * 0.8, 0, 0, 1.5 * k + 0.4]); g.restore(); g.globalAlpha = 1; } });
X.kind('je_finger', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, u = u01(el / 0.3), a = 1 - u01((el - 0.28) * 8); if (!B) return; B.glow(g, q[0], q[1] - 70 + 54 * u * u, 34, JE.r, 0.7 * a); at(g, q[0], q[1] - 70 + 54 * u * u, 0.5 - u, 2, function () { g.globalAlpha = a; g.fillStyle = JE.k; poly(g, [-4.4, 10, -5, -5, -2, -13, 2.4, -13, 4.4, -5, 4.4, 10]); g.fillStyle = grad(g, -4, 0, 4, 0, [0, '#b06a7a', 1, '#4a1a28']); poly(g, [-3, 9, -3.6, -5, -1.4, -11, 1.8, -11, 3, -5, 3, 9]); g.fillStyle = JE.d; g.fillRect(-3.4, -3, 6.4, 1.1); g.fillRect(-3.2, 3, 6, 1.1); poly(g, [-1.6, -11, 1.8, -11, 3.4, -17, 0, -13]); }); } });
// 힘이 돌아온다: 발밑에서 검붉은 불길이 솟아 몸을 감는다 (사람은 그리지 않는다)
X.kind('je_surge', { L: 0, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.35), i, t = V.calmN ? 0 : time; if (!B) return; B.soft(g, q[0], q[1] + 8, 62, JE.k, 0.8 * a, 0.55); B.glow(g, q[0], q[1] - 20, 84 + 6 * sin(t * 9), JE.r, 0.5 * a); for (i = 0; i < (V.lite ? 6 : 12); i++) { var z = i * 0.524; tongue(g, q[0] + cos(z) * 24, q[1] + 10 + sin(z) * 9, 22, 66 * (0.7 + 0.5 * hs(i, 3)), t, i, ['#2a0410', '#a80c24', '#ff5a5a'], 0.7 * a); } if (el < 0.6) B.ring(g, q[0], q[1] + 6, 12 + 80 * B.out(el / 0.6), JE.r, 1 - el / 0.6, { w: 6, sq: 0.6 }); } });
// 뼈와 기와로 된 사당 (한 장으로 구워 둔다). 지붕 밑의 어두운 안에서 붉은 빛이 샌다. 사람은 없다
function jeShrine() { return bake('je_shrine', 240, 190, function (q) { var s, j, i, R2 = ['#f2e8d4', '#b8a488', '#5a4a3e']; function rib(P, w) { q.lineCap = 'round'; [[JE.k, w + 3.4], [R2[2], w], [R2[1], w * 0.72], [R2[0], w * 0.3]].forEach(function (C, n) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(P[0], P[1] - n * 0.3); q.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); q.stroke(); }); } function roof(y, w, h, lift, n) { q.fillStyle = JE.k; q.beginPath(); q.moveTo(120 - w - 7, y + 3 - lift); q.quadraticCurveTo(120 - w * 0.6, y - 2, 120 - w * 0.5, y - h - 3); q.lineTo(120 + w * 0.5, y - h - 3); q.quadraticCurveTo(120 + w * 0.6, y - 2, 120 + w + 7, y + 3 - lift); q.quadraticCurveTo(120 + w * 0.7, y + 12, 120, y + 12); q.quadraticCurveTo(120 - w * 0.7, y + 12, 120 - w - 7, y + 3 - lift); q.fill(); q.save(); q.beginPath(); q.moveTo(120 - w - 2, y + 2 - lift); q.quadraticCurveTo(120 - w * 0.58, y - 2, 120 - w * 0.48, y - h); q.lineTo(120 + w * 0.48, y - h); q.quadraticCurveTo(120 + w * 0.58, y - 2, 120 + w + 2, y + 2 - lift); q.quadraticCurveTo(120 + w * 0.7, y + 9, 120, y + 9); q.quadraticCurveTo(120 - w * 0.7, y + 9, 120 - w - 2, y + 2 - lift); q.clip(); q.fillStyle = grad(q, 0, y - h, 0, y + 10, [0, '#7a5a5e', 0.5, '#4a2c34', 1, '#1e0c14']); q.fillRect(0, y - h - 4, 240, h + 20); for (i = -n; i <= n; i++) { q.strokeStyle = '#180a10'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(120 + i * w * 0.48 / n, y - h); q.quadraticCurveTo(120 + i * w * 0.6 / n, y - 4, 120 + i * w / n, y + 10 - Math.abs(i / n) * lift); q.stroke(); q.strokeStyle = '#a07a7c'; q.lineWidth = 1; q.beginPath(); q.moveTo(122 + i * w * 0.48 / n, y - h); q.quadraticCurveTo(122 + i * w * 0.6 / n, y - 4, 122 + i * w / n, y + 9 - Math.abs(i / n) * lift); q.stroke(); } q.restore(); for (i = -n; i <= n; i++) { var u = i / n; q.fillStyle = JE.k; q.beginPath(); q.arc(120 + u * w, y + 10 - u * u * (lift + 3), 5, 0, 7); q.fill(); q.fillStyle = R2[1]; q.beginPath(); q.arc(120 + u * w, y + 9.4 - u * u * (lift + 3), 3.6, 0, 7); q.fill(); q.fillStyle = R2[0]; q.beginPath(); q.arc(119 + u * w, y + 8.4 - u * u * (lift + 3), 1.5, 0, 7); q.fill(); } } q.fillStyle = JE.k; q.fillRect(62, 92, 116, 90); q.fillStyle = grad(q, 0, 92, 0, 182, [0, '#14060a', 0.6, '#5a0814', 1, '#d8203a']); q.fillRect(66, 92, 108, 88); [-52, -24, 24, 52].forEach(function (cx) { q.fillStyle = JE.k; q.fillRect(120 + cx - 7, 86, 14, 98); q.fillStyle = grad(q, 120 + cx - 5, 0, 120 + cx + 5, 0, [0, R2[2], 0.35, R2[0], 1, '#7a6858']); q.fillRect(120 + cx - 4.6, 88, 9.2, 94); for (i = 0; i < 6; i++) { q.fillStyle = JE.k; q.fillRect(120 + cx - 6, 98 + i * 15, 12, 2.4); q.fillStyle = R2[0]; q.fillRect(120 + cx - 5.4, 100.4 + i * 15, 10.8, 1.6); } }); for (s = -1; s <= 1; s += 2) for (j = 0; j < 4; j++) rib([120 + s * (58 + j * 5), 84, 120 + s * (92 + j * 10), 90 + j * 8, 120 + s * (98 + j * 7), 130 + j * 10, 120 + s * (62 + j * 5), 168 + j * 4], 6.4 - j * 0.7); q.fillStyle = JE.k; q.fillRect(48, 178, 144, 11); q.fillStyle = '#7a6858'; q.fillRect(50, 180, 140, 7); q.fillStyle = R2[0]; q.fillRect(50, 180, 140, 1.8); roof(78, 88, 24, 12, 9); roof(44, 58, 22, 10, 6); for (s = -1; s <= 1; s += 2) { rib([120 + s * 28, 22, 120 + s * 40, 20, 120 + s * 50, 14, 120 + s * 56, 2], 6); rib([120 + s * 84, 66, 120 + s * 98, 64, 120 + s * 108, 58, 120 + s * 113, 44], 6); } q.fillStyle = JE.k; q.fillRect(88, 13, 64, 11); q.fillStyle = R2[1]; q.fillRect(90, 15, 60, 7); q.fillStyle = R2[0]; q.fillRect(90, 15, 60, 2); }); }
X.kind('je_shrine', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.35, 0.7), up = B && B.back(u01(el / 0.5)), i, t = V.calmN ? 0 : el, H = 150; if (!B || up <= 0) return; B.soft(g, x, y + 4, 130, '#0a0204', 0.8 * a, 0.66); B.glow(g, x, y - 60, 150, JE.r, 0.55 * a); g.save(); g.beginPath(); g.rect(x - 150, y - 260, 300, 268); g.clip(); g.globalAlpha = a; stamp(g, jeShrine(), x - 95, y + 8 - H * up, 190, H); g.restore(); B.glow(g, x, y - 26 * up, 44, '#ff3a50', a * (0.55 + 0.2 * sin(t * 6))); for (i = 0; i < 5; i++) B.soft(g, x - 76 + i * 38, y + 8, 26, '#4a0812', 0.6 * a, 0.5); if (el < 0.7) B.dust(g, x, y + 8, u01(el / 0.7), 14, 0.8 * (1 - u01(el / 0.7)), false); } });
// 사당 아래로 쏟아지는 칼바람: 가는 흰 줄이 비스듬히 쉬지 않고 떨어지고, 닿는 자리에 붉은 틈이 잠깐 열린다
X.kind('je_wind', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.2, 0.25), i, n = V.lite ? 9 : 18, R = p.r; if (!B || V.calmN) return; g.save(); g.translate(x, y);
  for (i = 0; i < n; i++) { var sp = 2.6 + B.hs(i, 4) * 1.6, v = (el * sp + B.hs(i, 1)) % 1, ang = B.hs(i + Math.floor(el * sp + B.hs(i, 1)) * 7, 2) * 2 * PI, rr = Math.sqrt(B.hs(i + Math.floor(el * sp + B.hs(i, 1)) * 13, 6)) * R, gx = cos(ang) * rr, gy = sin(ang) * rr * 0.66, fall = 1 - u01(v / 0.55), sx = gx + 26 * fall, sy = gy - 44 * fall;
    if (v < 0.55) { g.globalAlpha = a * 0.85; g.fillStyle = i % 4 ? '#ffffff' : JE.w; band(g, [[sx + 7, sy - 12], [sx, sy]], function (q) { return 0.1 + 0.42 * q; }); }
    else { var b = (v - 0.55) / 0.45; g.globalAlpha = a * (1 - b); g.fillStyle = JE.k; poly(g, [gx - 6, gy + 3, gx, gy - 1.2 * (1 - b), gx + 6, gy - 3, gx, gy + 1.2 * (1 - b)]); g.fillStyle = JE.r; poly(g, [gx - 6, gy + 3, gx, gy - 0.5, gx + 6, gy - 3, gx, gy - 1.5]); } }
  g.restore(); g.globalAlpha = 1; } });
// 둘레에 번지는 검붉은 바닥과 테, 떠오르는 붉은 기운
X.kind('je_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), i, t = V.calmN ? 0 : time, R; if (!B) return; R = p.r * 1.6 * B.out(u01(el / 0.4)); y += 4; B.soft(g, x, y, R * 1.3, '#0a0204', 0.8 * a, 0.64); [['#ff2a40', 2.2], ['#16040a', 0], ['#3c0812', -7], ['#5c0c1a', -24]].forEach(function (C, n) { g.globalAlpha = a * (n > 2 ? 0.7 : 0.9); g.fillStyle = C[0]; g.beginPath(); for (i = 0; i <= 60; i++) { var z = i / 60 * PI * 2, m = max(0, R + C[1]) * (0.88 + 0.06 * sin(z * 5 + 0.6) + 0.05 * sin(z * 9 + 2)); g.lineTo(x + cos(z) * m, y + sin(z) * m * 0.6); } g.fill(); }); for (i = 0; i < 3; i++) { var v = (t * 0.5 + i / 3) % 1; B.ring(g, x, y, R * 0.9 * v, JE.r, a * (1 - v) * 0.5, { w: 1.8, sq: 0.6, core: false }); } B.embers(g, x, y + 6, R * 2, 100, t * 0.8, 13, '#ff4a5a', V.lite ? 5 : 17, a); } });
// 끝내기: 커다란 엇갈린 칼자국 둘이 하늘까지 번쩍이고 검붉은 고리와 피어오르는 불길
X.kind('je_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.25 : 1, i; if (!B) return; if (el < 0.6) { var q = el / 0.6, L3 = 150 * S2; [0.62, -0.62].forEach(function (z, n) { var h = u01((el - n * 0.07) / 0.5), w = 15 * (1 - h); if (h <= 0) return; g.globalAlpha = 1 - h; [['#4a0410', 1.5], [JE.r, 1], ['#ffffff', 0.42]].forEach(function (C) { g.fillStyle = C[0]; band(g, [[x - cos(z) * L3, y - 8 - sin(z) * L3], [x, y - 8], [x + cos(z) * L3, y - 8 + sin(z) * L3]], function (v) { return w * C[1] * sin(PI * v); }); }); g.globalAlpha = 1; B.glow(g, x, y - 8, 90 * S2, JE.r, 0.4 * (1 - h)); }); B.hit(g, x, y - 6, 64 * S2, q * 1.2, JE.r, 3); } [0, 0.12].forEach(function (d, j) { var h = (el - d) / 0.65; if (h > 0 && h < 1) B.ring(g, x, y + 5, (16 + 110 * B.out(h)) * S2, j ? '#ffffff' : JE.r, 1 - h, { w: 9 * (1 - h) + 0.5, sq: 0.6 }); }); if (!V.lite && el < 0.9) B.sparks(g, x, y - 6, el / 0.9, 8, '#ff6a7a', { n: 28, r: 110 * S2, up: 0.8, len: 14 }); } });
both(function (big) { K.reg('jekyll', big, { motion: big ? '뼈 사당을 세워 둘레를 쉬지 않고 썰기' : '손가락을 까딱해 세 번 썰기',
  cast: function (c) { open(c).dim(c.Z + 0.5).castPose(JE.r).sfx('dark'); var R = big ? 60 : 44; c.fx('je_field', { x: c.ux, y: c.uy, r: R, hit: c.Z, dur: c.Z + 4.4 }); if (K.G) K.G.buzz(c, 16);
    if (big) { c.fx('je_shrine', { x: c.ux, y: c.uy - 1.4, dur: c.Z + 2.6 }); c.fx('je_wind', { x: c.ux, y: c.uy, r: R, d: c.T[0] - 0.25, dur: c.Z - c.T[0] + 0.3 }); c.wash('#3a0408', 0.12, c.Z); }
    else { c.fx('je_finger', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: 0.6 })); c.fx('je_surge', on({ id: c.u.id, x: c.ux, y: c.uy }, { d: 0.26, dur: c.Z + 0.5 })); c.at(0.28, function (c2) { c2.sfx('buff').shake(0.1); }); }
    c.T.forEach(function (T, i) { var L = i === c.T.length - 1, near1 = big && i % 2 && !L, m = L ? 2 : i % 2, n = near1 ? 7 : L ? 12 : big ? 9 : 8, r = near1 ? 26 : R; c.at(T - 0.16, function () { c.fx('je_cuts', { x: c.ux, y: c.uy, m: m, n: n, r: r, hit: 0.16, dur: 0.44 }); }); }); },
  beat: function (c, i, L) { var R = big ? 60 : 44, near1 = big && i % 2 && !L, m = L ? 2 : i % 2, n = near1 ? 7 : L ? 12 : big ? 9 : 8, r = near1 ? 26 : R;
    c.boom(L ? 'slash' : 'sword').shake(L ? (big ? 0.45 : 0.36) : 0.16).stop(L ? 0.08 : 0.02).light(c.ux, c.uy, 44, JE.r, 0.5, 0.2); if (K.G) K.G.buzz(c, L ? [80, 40, 150] : 22); chips(c, [JE.r, JE.w], L ? 6 : 2);
    c.fx('je_scar', { x: c.ux, y: c.uy, m: m, n: n, r: r, dur: c.Z - c.T[i] + 4.4 });
    if (!near1) c.fx('je_slip', { x: c.ux, y: c.uy - 0.3, a: L ? 0.62 : m ? 0.04 : PI / 2 - 0.05, r: R + (L ? 22 : 10), off: L ? 7 : 3, hold: L ? 0.24 : 0.07, dur: L ? 0.42 : 0.24 });
    if (L) { c.fx('je_fin', { x: c.ux, y: c.uy, big: big, dur: 2.2 }); c.boom('quakeHit'); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.flash(JE.w, 0.08); c.wash('#7a0814', 0.34, 0.9); c.ring(c.ux, c.uy, R, JE.r, { dur: 0.35, w: 2 }); } } }); });

// ───────── 무잔 ─────────
var PH = { k: '#140c12', w: '#d8b070', wd: '#6a4424', p: '#fff4d4', y: '#ffcf6a', r: '#e02a44', d: '#5a0c1c' };
function shoji(g, w, h, o, a) {      // 종이 미닫이문이 양옆으로 열린다. 문살에는 무늬가 없다
  var i; g.globalAlpha = a; box(g, PH.k, -w - 2.4, -h - 2.4, w * 2 + 4.8, h * 2 + 4.8); box(g, PH.wd, -w - 1, -h - 1, w * 2 + 2, h * 2 + 2); box(g, PH.k, -w, -h, w * 2, h * 2); g.globalAlpha = a; box(g, PH.d, -w * o, -h, w * 2 * o, h * 2); if (o > 0.1) { box(g, PH.k, -w * o + 1.5, -h + 3, max(0, w * 2 * o - 3), h * 2 - 4); g.fillStyle = PH.y; g.fillRect(-w * o, -h, w * 2 * o, 1.6); } [-1, 1].forEach(function (s) { var x0 = s > 0 ? w * o : -w, ww = w * (1 - o); if (ww < 0.6) return; box(g, PH.p, x0, -h, ww, h * 2); g.fillStyle = PH.wd; for (i = 0; i <= 2; i++) g.fillRect(x0, -h + i * h - 0.5, ww, 1); for (i = 0; i <= 2; i++) g.fillRect(x0 + i * ww / 2 - 0.5, -h, 1, h * 2); }); }
// 8.9.32 잔손질 (붓은 K.G): 문틈의 금빛은 번지는 빛기둥으로, 채찍에는 붉은 빛과 끝의 반짝임, 바닥의 검붉은 그늘, 끝내기의 터짐과 흩날리는 종이
X.kind('ph_door_go', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (B) B.soft(g, x, y + 5, 24, '#0a0408', 0.55 * (1 - f), 0.6); at(g, x, y + 5, 0, [1, 0.62], function () { shoji(g, 14, 14, X.ease(u01(f * 3)) * (1 - u01((f - 0.7) * 4)), 1 - u01((f - 0.8) * 5)); }); g.globalAlpha = 1; if (B) { g.save(); g.globalAlpha = 0.7 * (1 - f); B.pillar(g, x, y + 5, 13, 48, PH.y, 1); g.restore(); B.ring(g, x, y + 5, 10 + 14 * f, PH.y, (1 - f) * 0.7, { w: 1.4, sq: 0.62 }); } g.globalAlpha = 1; } });
X.kind('ph_drop_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var h = 58; if (K.G) { K.G.glow(g, x, y - h, 22, PH.y, 0.5 * (1 - f)); if (f > 0.3) { K.G.dust(g, x, y + 6, u01((f - 0.3) / 0.7), 5, 0.45 * (1 - f), false); } } at(g, x, y - h, 0, [1, 0.5], function () { shoji(g, 13, 13, X.ease(u01(f * 4)) * (1 - u01((f - 0.7) * 4)), 1 - u01((f - 0.8) * 5)); }); g.globalAlpha = 0.8 * (1 - f); g.fillStyle = PH.p; for (var i = -1; i <= 1; i++) g.fillRect(x + i * 6 - 0.6, y - h + 6 + 26 * f, 1.2, 26 * (1 - f)); if (f > 0.3) { g.fillStyle = PH.w; ring(g, x, y + 6, 26 * (f - 0.3), 11 * (f - 0.3), 2); } g.globalAlpha = 1; } });
// 거꾸로 매달린 다다미방: 화면 위에 잠깐 비친다. 각성은 방이 한 바퀴 뒤집힌다
X.kind('ph_room', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.2, 0.3) * 0.86, i, t = V.calmN ? 0 : X.ease(u01((el - p.turn) / 0.45)) * PI; at(g, x, y - 4, p.big ? t : 0, 1, function () { g.globalAlpha = a * 0.75; box(g, PH.k, -84, -74, 168, 46); for (i = 0; i < 6; i++) { g.globalAlpha = a; box(g, i % 2 ? '#a8a060' : '#b8b070', -81 + i * 27, -72, 26, 13); box(g, PH.k, -81 + i * 27, -72, 1.6, 13); at(g, -67 + i * 27, -45, 0, 1, function () { shoji(g, 10.4, 12, i % 2 ? 0.25 + 0.2 * sin(el * 5 + i) : 0, a); }); } g.globalAlpha = a; for (i = 0; i < 3; i++) { box(g, PH.k, -56 + i * 56, -59, 1, 8); ball(g, PH.y, -56 + i * 56, -48 + 1.4 * sin(el * 4 + i), 4, 5); } if (p.big) { g.globalAlpha = a * 0.75; box(g, PH.k, -84, 34, 168, 34); for (i = 0; i < 6; i++) at(g, -67 + i * 27, 50, 0, 1, function () { shoji(g, 10.4, 12, 0.5 + 0.4 * sin(el * 4 + i * 2), a); }); } }); g.globalAlpha = 1; } });
X.kind('ph_whip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var n = p.n, i, j, u = out(f * 3.4), a = 1 - u01((f - 0.5) * 2), t = V.calmN ? 0 : f, B = K.G; if (B) { B.glow(g, x, y - 6, p.r * 1.2 * u, PH.r, 0.3 * a, 0.66); if (f < 0.5) B.ring(g, x, y + 2, p.r * u, PH.r, (1 - f * 2) * 0.8, { w: 2, sq: 0.66 }); } for (i = 0; i < n; i++) { var z = i / n * PI * 2 + p.sd, P = []; for (j = 0; j <= 10; j++) { var v = j / 10 * u, r = p.r * v; P.push([x + cos(z + 0.9 * sin(v * 4 + t * 5 + i)) * r, y - 6 + sin(z + 0.9 * sin(v * 4 + t * 5 + i)) * r * 0.66]); } g.globalAlpha = a; g.fillStyle = PH.r; band(g, P, function (v) { return 4.6 * (1 - v) + 0.7; }); g.fillStyle = PH.k; band(g, P, function (v) { return 3.3 * (1 - v) + 0.3; }); g.fillStyle = '#ff8a9a'; g.globalAlpha = a * 0.8; band(g, P.map(function (v) { return [v[0], v[1] - 1]; }), function (v) { return 0.7 * (1 - v); }); g.globalAlpha = 1; if (B && !V.lite) { B.glow(g, P[5][0], P[5][1], 9, PH.r, a * 0.5); B.glow(g, P[8][0], P[8][1], 7, PH.r, a * 0.5); } g.globalAlpha = a; for (j = 3; j < 10; j += 2) { var A = P[j]; g.fillStyle = PH.k; at(g, A[0], A[1], z + j, 1, function () { poly(g, [-2, 0, 0, -7, 2, 0]); }); } g.globalAlpha = 1; if (B && u > 0.5) { var E = P[10]; B.flare(g, E[0], E[1], 7, PH.r, a, i); if (!V.lite && i % 2 === 0) B.sparks(g, E[0], E[1], u01(f * 1.6), i + 3, PH.r, { n: 4, r: 14, up: 0.5, len: 5 }); } } g.globalAlpha = 1; } });
// 8.9.36 채찍이 땅에 남긴 자국 (바닥): 휘감고 간 길이 검붉게 패이고, 박힌 가시가 남았다가 스러진다
X.kind('ph_lash', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), hot = 1 - u01(el / 1.2), n = p.n, i, j, k = out(el * 6); for (i = 0; i < n; i++) { var z = i / n * PI * 2 + p.sd, P = []; for (j = 2; j <= 10; j++) { var v = j / 10 * k, r = p.r * v, w = z + 0.9 * sin(v * 4 + i); P.push([x + cos(w) * r, y + 3 + sin(w) * r * 0.66]); }
    g.globalAlpha = fade * 0.75; g.fillStyle = '#0e0408'; band(g, P, function (q) { return 1.8 * sin(q * PI) + 0.3; }); g.globalAlpha = fade * hot * 0.9; g.fillStyle = PH.r; band(g, P, function (q) { return 0.7 * sin(q * PI); });
    for (j = 2; j < P.length; j += 3) { g.globalAlpha = fade; g.fillStyle = PH.k; g.save(); g.translate(P[j][0], P[j][1]); g.rotate(z + j); poly(g, [-1.6, 1, 0, -5.4, 1.6, 1]); g.restore(); } }
  g.globalAlpha = 1; } });
// 맨 끝: 모두 쏟아진 자리 위로 바닥 문이 탁 닫힌다. 틈의 금빛이 한 줄로 사그라지고 문은 스러진다
X.kind('ph_shut', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, o = 1 - X.ease(u01((el - 0.25) / 0.16)), a = u01(el / 0.12) * (1 - u01((el - p.dur + 0.5) / 0.5)) * 0.82, b = el - 0.41; if (B) B.soft(g, x, y + 5, 40, '#0a0408', 0.55 * a, 0.6);
  at(g, x, y + 5, 0, [1, 0.62], function () { shoji(g, 24, 24, max(0, o), a); }); g.globalAlpha = 1;
  if (B && o > 0.05) { g.save(); g.globalAlpha = a * o; B.pillar(g, x, y + 5, 22 * o, 60, PH.y, 0.8); g.restore(); }
  if (B && b > 0 && b < 0.35) { B.glow(g, x, y + 5, 40, PH.y, (1 - b / 0.35) * 0.55, 0.4); B.ring(g, x, y + 5, 24 + 30 * B.out(b / 0.35), PH.p, (1 - b / 0.35) * 0.8, { w: 2, sq: 0.62 }); }
  g.globalAlpha = 1; } });
X.kind('ph_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.9) / 0.9), k, end = el - p.hit, t = V.calmN ? 0 : time, R = 56, i, q; if (!B) return; k = B.out(el / 0.35);
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 2, R * 1.5 * k, '#0a0408', 0.55, 0.66); B.glow(g, x, y + 2, R * 1.1 * k, PH.r, 0.16 + 0.05 * sin(t * 4), 0.66);
  if (end < 0) B.ring(g, x, y + 2, R * k, PH.y, 0.5, { w: 1.2, sq: 0.66 });
  else {
    if (end < 0.7) { q = end / 0.7; B.ring(g, x, y + 4, 10 + 66 * B.out(q), PH.p, (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); B.ring(g, x, y + 4, 8 + 46 * B.out(q), PH.r, (1 - q) * 0.7, { w: 2 }); } }
  g.restore();
  if (end > 0 && !V.lite) B.drift(g, x, y + 10, 120, 90, t, 9, [PH.p, '#e8d8b0', PH.w], 22, Math.min(1, end * 4) * (1 - u01((end - 1.3) / 0.9)), { s: 3.2, fall: 0.4, sway: 9 }); } });      // 흩날리는 문종이
both(function (big) { K.reg('phantom', big, { motion: big ? '문을 드나들게 하다 방을 뒤집기' : '발밑의 문으로 떨어뜨려 모으기',
  cast: function (c) { open(c).dim(c.Z + 1.8).castPose(PH.r).sfx('runeTick'); c.fx('ph_floor', { x: c.ux, y: c.uy, hit: c.Z, dur: c.Z + 2.6 }); if (K.G) K.G.buzz(c, 16); c.fx('ph_room', { x: c.ux, y: c.uy, big: big, turn: c.Z - 0.45, dur: c.Z + 0.55 }); },
  beat: function (c, i, L) { if (i < (big ? 3 : 1)) { c.sfx('open').boom('close').shake(0.18).light(c.ux, c.uy, 44, PH.y, 0.5, 0.3); if (K.G) K.G.buzz(c, [20, 30, 20]); return; } c.fx('ph_whip', { x: c.ux, y: c.uy, n: big ? 10 : 7, r: 58, sd: i * 0.5, dur: 0.6 }); c.fx('ph_lash', { x: c.ux, y: c.uy, n: big ? 10 : 7, r: 58, sd: i * 0.5, dur: c.Z - c.T[i] + 2.4 }); c.boom('slash').shake(L ? 0.34 : 0.2).stop(L ? 0.07 : 0.04); chips(c, [PH.r, PH.k, PH.p], 4); if (L) { bang(c, true, 'slam', c.ux, c.uy, PH.y, [PH.r, PH.y, PH.wd], -PI / 2, 3); c.boom('quakeHit'); if (big) c.wash('#3a0408', 0.1, 0.8); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.fx('ph_shut', { x: c.ux, y: c.uy, d: 0.25, dur: 1.05 }); c.at(0.66, function (c2) { c2.sfx('close').shake(0.16); if (K.G) K.G.buzz(c2, 30); }); } else if (K.G) K.G.buzz(c, 26); } }); });

// ───────── 오차코 ─────────
var OC = { p: '#ff8ac0', d: '#a83a74', w: '#fff4fa', s: '#9a8f86', sd: '#5a5048', g: '#6fae5c', wd: '#8a5c34' };
// 8.9.48 에 다시 그렸다: 결이 살아 있는 바위와 부러진 기둥이 분홍 거품에 싸여 떠오르고, 한꺼번에 쏟아져 산처럼 쌓인다. 각성은 모두 한 덩어리 별똥별로 뭉쳐 떨어진다
function ocRock(n) { return bake('oc_rock' + n, 60, 56, function (q) { var i, P = [], m = 9; for (i = 0; i < m; i++) { var z = i / m * PI * 2 + 0.3; P.push([30 + cos(z) * 25 * (0.84 + 0.3 * hs(i, n)), 28 + sin(z) * 22 * (0.84 + 0.3 * hs(i, n + 5))]); } function path(k, dx, dy) { q.beginPath(); P.forEach(function (c) { q.lineTo(30 + (c[0] - 30) * k + dx, 28 + (c[1] - 28) * k + dy); }); q.closePath(); } path(1.06, 0, 0); q.fillStyle = '#1c1618'; q.fill(); path(0.98, 0, 0); q.save(); q.clip(); q.fillStyle = grad(q, 10, 4, 46, 54, [0, '#e8dcd0', 0.3, '#b0a296', 0.65, '#786a62', 1, '#3c3232']); q.fillRect(0, 0, 60, 56); q.fillStyle = '#ffffff40'; q.beginPath(); q.moveTo(4, 30); q.lineTo(16, 6); q.lineTo(40, 2); q.lineTo(34 + 6 * hs(n, 2), 17); q.lineTo(18, 24 + 4 * hs(n, 4)); q.fill(); q.fillStyle = '#ffffff20'; q.beginPath(); q.moveTo(34 + 6 * hs(n, 2), 17); q.lineTo(40, 2); q.lineTo(58, 16); q.lineTo(48, 30); q.fill(); q.fillStyle = '#1c141830'; q.beginPath(); q.moveTo(18, 24 + 4 * hs(n, 4)); q.lineTo(34 + 6 * hs(n, 2), 17); q.lineTo(48, 30); q.lineTo(34, 42); q.fill(); q.fillStyle = '#1c141860'; q.beginPath(); q.moveTo(48, 30); q.lineTo(60, 18); q.lineTo(56, 56); q.lineTo(20, 56); q.lineTo(34, 42); q.fill(); for (i = 0; i < 10; i++) { q.fillStyle = i % 2 ? '#1c141838' : '#ffffff48'; q.beginPath(); q.ellipse(8 + 44 * hs(i, n + 1), 6 + 42 * hs(i, n + 8), 1 + 1.6 * hs(i, 3), 0.8 + hs(i, 3), 0, 0, 7); q.fill(); } q.strokeStyle = '#2c242480'; q.lineWidth = 1.3; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(12 + 34 * hs(i, n + 2), 10 + 30 * hs(i, n + 3)); q.lineTo(20 + 30 * hs(i, n + 4), 20 + 26 * hs(i, n + 6)); q.stroke(); } q.restore(); q.fillStyle = '#7ac85a'; if (n % 2) { q.beginPath(); q.ellipse(24, 8 + 3 * hs(n, 7), 11, 3.6, -0.15, 0, 7); q.fill(); q.fillStyle = '#b8f08a'; q.beginPath(); q.ellipse(22, 7 + 3 * hs(n, 7), 7, 1.8, -0.15, 0, 7); q.fill(); } }); }
function stone(g, r, sd) { stamp(g, ocRock(Math.floor(sd) % 5), -r * 1.35, -r * 1.25, r * 2.7, r * 2.5); }
function ocBubble() { return bake('oc_bubble', 60, 60, function (q) { var gr = q.createRadialGradient(30, 30, 12, 30, 30, 28); gr.addColorStop(0, '#ff8ac010'); gr.addColorStop(0.7, '#ff8ac030'); gr.addColorStop(0.94, '#ffb0d8b0'); gr.addColorStop(1, '#ffffff'); q.fillStyle = gr; q.beginPath(); q.arc(30, 30, 28, 0, 7); q.fill(); q.strokeStyle = '#ffffffd0'; q.lineWidth = 3; q.lineCap = 'round'; q.beginPath(); q.arc(30, 30, 22, 3.5, 4.5); q.stroke(); q.strokeStyle = '#8ae8ff90'; q.lineWidth = 2; q.beginPath(); q.arc(30, 30, 24, 0.5, 1.5); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(20, 15, 4, 2.4, -0.6, 0, 7); q.fill(); }); }
function ocLog(g, l) { stamp(g, bake('oc_log', 90, 26, function (q) { q.fillStyle = '#24140a'; q.fillRect(4, 2, 78, 22); q.fillStyle = grad(q, 0, 3, 0, 23, [0, '#d8a468', 0.45, '#9a6434', 1, '#54300f']); q.fillRect(5, 3.4, 76, 19.2); q.strokeStyle = '#5a341480'; q.lineWidth = 1.2; for (var i = 0; i < 6; i++) { q.beginPath(); q.moveTo(6, 6 + i * 3); q.quadraticCurveTo(40, 4 + i * 3.4, 80, 6 + i * 2.8); q.stroke(); } q.fillStyle = '#24140a'; q.beginPath(); q.ellipse(82, 13, 6, 11, 0, 0, 7); q.fill(); q.fillStyle = '#f0cc94'; q.beginPath(); q.ellipse(82, 13, 4.6, 9.6, 0, 0, 7); q.fill(); q.strokeStyle = '#a8743c'; [3, 6].forEach(function (r) { q.beginPath(); q.ellipse(82, 13, r * 0.5, r, 0, 0, 7); q.stroke(); }); }), -l / 2, -l * 0.145, l, l * 0.29); }
X.kind('oc_float', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.15, 0.08), t = V.calmN ? 0 : el, y = q[1] - 15 - 2 * sin(t * 5), k; if (!B) return; k = B.back(u01(el * 4)); B.shadow(g, q[0], q[1] + 4, 14, 0.4 * a); B.glow(g, q[0], y, 32, OC.p, 0.4 * a); g.globalAlpha = a * 0.92; at(g, q[0], y, 0, [k * (1 + 0.04 * sin(t * 7)), k * (1 - 0.04 * sin(t * 7))], function () { stamp(g, ocBubble(), -21, -21, 42, 42); }); g.globalAlpha = 1; } });
X.kind('oc_rocks', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, n = p.lean ? 10 : 20, t = V.calmN ? 0 : el, T = p.fall, cl = p.big, mm = cl ? X.ease(u01((el - 0.5) / 0.8)) : 0, A = []; if (!B) return; for (i = 0; i < n; i++) { var z = i * 2.4, R = 66 * Math.sqrt((i + 0.6) / n), T1 = T + (cl ? 0 : 0.1 + 0.2 * hs(i, 7)), up = out(el * 2 - hs(i, 2) * 0.4), q = u01((el - T1 + 0.2) / 0.2), hx = x + cos(z) * R * (1 - 0.66 * mm), hy = y - (42 + 62 * hs(i, 3)) * up * (1 - mm) - 104 * mm * up + sin(z) * R * 0.5 * (1 - 0.3 * mm) + 4 * sin(t * 3 + i), gx = x + cos(z) * R * 0.8, gy = y + 4 + sin(z) * R * 0.5, b = el - T1, X0 = hx + (gx - hx) * q * q, Y0 = hy + (gy - hy) * q * q; if (b > 0) { X0 += cos(z) * 60 * b; Y0 -= 90 * b - 260 * b * b; } A.push([X0, Y0, i, b, q]); } if (cl && mm > 0.3) { var q0 = u01((el - T + 0.2) / 0.2), cy = y - 104 * (1 - q0 * q0); if (el < T) { B.glow(g, x, cy, 84 * mm, OC.p, 0.7 * mm); if (q0 > 0) B.streak(g, x, cy - 170, x, cy + 10, 52, '#ffb0d8', 0.8); } } A.forEach(function (c) { var i = c[2]; if (c[3] > 0.55) return; if (c[4] > 0 && c[3] < 0) B.streak(g, c[0], c[1] - 70, c[0], c[1], 9, '#ffc8e4', 0.7); g.globalAlpha = 1 - u01((c[3] - 0.25) * 4); at(g, c[0], c[1], i + t * (1.2 + hs(i, 5)) * (c[4] > 0 ? 3 : 1), 1, function () { if (i % 6 === 4) ocLog(g, 52); else stone(g, 11 + 9 * hs(i, 9), i); }); if (c[4] <= 0 && !cl) { g.globalAlpha = 0.55; stamp(g, ocBubble(), c[0] - 24, c[1] - 24, 48, 48); } }); g.globalAlpha = 1; if (cl && mm > 0.5 && el < T - 0.15) { g.globalAlpha = 0.8 * mm; stamp(g, ocBubble(), x - 74, y - 104 - 74, 148, 148); g.globalAlpha = 1; } var h = (el - T) / 0.5; if (h > 0 && h < 1) { B.hit(g, x, y, cl ? 92 : 70, h, '#ffb0d8', 3); B.ring(g, x, y + 6, 20 + 110 * B.out(h), '#ffffff', 1 - h, { w: 9 * (1 - h) + 0.5, sq: 0.6 }); B.debris(g, x, y + 4, h, 5, '#8a7a70', { n: 18, r: 96, h: 60, s: 5, dark: '#2a2024' }); } } });
X.kind('oc_tips', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.2), k = X.ease(u01((el - p.hit + 0.16) / 0.14)), i; [-1, 1].forEach(function (s) { at(g, q[0] + s * (19 - 15 * k), q[1] - 31, s * -0.1, [s, 1], function () { g.globalAlpha = a; for (i = 0; i < 4; i++) at(g, 2 + i * 1.2, -5 + i * 3.6, 0.1 * (i - 1.5), 1, function () { g.fillStyle = OC.d; g.beginPath(); g.ellipse(-4, 0, 7.4, 2.4, 0, 0, 7); g.fill(); g.fillStyle = '#ffdcc8'; g.beginPath(); g.ellipse(-4, 0, 6.4, 1.7, 0, 0, 7); g.fill(); ball(g, OC.p, -9.4, 0, 2.1); }); }); }); g.globalAlpha = 1; if (k >= 1 && el < p.hit + 0.3 && K.G) { var tq = (el - p.hit) / 0.3; K.G.flare(g, q[0], q[1] - 31, 26 * (1 - tq) + 4, OC.w, 1 - tq, 0.3); K.G.ring(g, q[0], q[1] - 31, 4 + 20 * tq, OC.p, 1 - tq, { w: 1.6, sq: 1 }); } g.globalAlpha = 1; } });
// 떨어지기 전에는 무게가 사라진 자리 (부스러기와 분홍 거품이 떠오른다), 떨어진 뒤에는 파인 땅에 바위가 산처럼 쌓여 오래 남고 거품이 다시 떠오른다
function ocPit() { return bake('oc_pit', 230, 148, function (q) { var i, k; q.translate(115, 74); [[104, 3, '#2a1c20', 0], [99, 4, '#9a8478', -2], [92, 5, '#5a4844', 1], [78, 6, '#3c2e30', 5], [58, 7, '#281c20', 8]].forEach(function (C) { q.fillStyle = C[2]; q.beginPath(); for (i = 0; i < 46; i++) { var z = i / 46 * PI * 2, m = C[0] * (0.9 + 0.13 * hs(i, C[1])); q.lineTo(cos(z) * m, sin(z) * m * 0.62 + C[3]); } q.fill(); }); for (k = 0; k < 30; k++) { var z2 = k * 2.4, r = 92 * Math.sqrt(hs(k, 8)); q.fillStyle = k % 2 ? '#8a766c' : '#1c1216'; q.beginPath(); q.ellipse(cos(z2) * r, sin(z2) * r * 0.6, 2 + 3 * hs(k, 9), 1.4 + 1.6 * hs(k, 9), 0, 0, 7); q.fill(); } }); }
X.kind('oc_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), b = el - p.hit, t = V.calmN ? 0 : time, R = p.big ? 84 : 72, i, k; if (!B) return; k = B.out(u01(el / 0.35)); y += 6; B.soft(g, x, y, R * 1.45 * k, '#1a0a14', 0.65 * a, 0.64); B.glow(g, x, y, R * 1.2 * k, OC.p, ((b < 0 ? 0.5 : 0.3) + 0.06 * sin(t * 4)) * a, 0.64); if (b < 0) { B.ring(g, x, y, R * k, '#ffc0e0', 0.8 * a, { w: 2.4, sq: 0.64 }); for (i = 0; i < 3; i++) { var w = (t * 0.5 + i / 3) % 1; B.ring(g, x, y - 30 * w, R * (1 - 0.3 * w), OC.p, 0.5 * (1 - w) * a, { w: 1.6, sq: 0.6 }); } } else { var W2 = R * 1.12 * B.out(u01(b / 0.15)), A = []; g.globalAlpha = a; stamp(g, ocPit(), x - W2, y - W2 * 0.643, W2 * 2, W2 * 1.287); for (i = 0; i < (p.big ? 24 : 17); i++) { var z = i * 2.4 + 0.7, r = R * (i < 7 && !p.big ? 0.35 + 0.1 * i / 7 : 0.62 + 0.3 * hs(i, 6)); A.push([x + cos(z) * r, y + sin(z) * r * 0.6, i]); } A.sort(function (q, w2) { return q[1] - w2[1]; }); A.forEach(function (c) { var bq = u01((b - 0.04 - 0.015 * c[2]) / 0.25), s = 7 + 8 * hs(c[2], 13); if (bq <= 0) return; B.soft(g, c[0], c[1] + s * 0.5, s * 1.5, '#0a0608', 0.6 * a, 0.5); g.globalAlpha = a; at(g, c[0], c[1] - 30 * sin(PI * bq) * (1 - bq), hs(c[2], 11) * 3, 1, function () { if (c[2] % 7 === 5) ocLog(g, 42); else stone(g, s, c[2] + 2); }); }); B.dust(g, x, y, b / 2.2, 3, a * (1 - u01(b / 2.2)) * 0.9, 1, ['#8a766c', '#c0aca0', '#f0e0d8']); } g.globalAlpha = 1; for (i = 0; i < (V.lite ? 5 : 13); i++) { var v = (t * (0.2 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1, px = x + (hs(i, 7) - 0.5) * R * 1.9 + 5 * sin(t * 2 + i), py = y - 96 * v + 20 * (hs(i, 8) - 0.5), s2 = 7 + 9 * hs(i, 9); g.globalAlpha = a * sin(PI * v); stamp(g, ocBubble(), px - s2, py - s2, s2 * 2, s2 * 2); } g.globalAlpha = 1; B.embers(g, x, y + 10, R * 2, 90, t * 0.7, 13, OC.p, V.lite ? 5 : 14, a); } });
both(function (big) { K.reg('ochako', big, { motion: big ? '모두 띄워 한 덩어리로 떨어뜨리기' : '손끝으로 띄웠다 떨어뜨리기',
  cast: function (c) { open(c).dim(c.Z + 0.6).castPose(OC.p).pose('rise', 1.4, big ? 14 : 8).sfx('holy'); c.fx('oc_zone', { x: c.cx, y: c.cy, hit: c.T[1], big: big, dur: c.T[1] + 4.6 }); if (K.G) K.G.buzz(c, 16); c.fx('oc_rocks', { x: c.cx, y: c.cy, fall: c.T[1], big: big, lean: c.lite, dur: c.Z + 0.5 }); c.fx('oc_tips', on({ id: c.u.id, x: c.ux, y: c.uy }, { hit: c.T[1] - 0.1, dur: c.T[1] + 0.35 })); },
  beat: function (c, i, L) { if (!i) { c.sfx('blink').shake(0.1).light(c.cx, c.cy, 40, OC.p, 0.5, 0.4); if (K.G) K.G.buzz(c, [20, 30, 20]); var d = c.T[1] - c.T[0]; (c.ids || []).slice(0, 7).forEach(function (id) { lift(c, id, d + 0.05, 17); }); c.ring(c.cx, c.cy + 0.2, 42, OC.p, { dur: 0.5, rise: 14 }); return; } bang(c, big && i === 1, i === 1 ? 'slam' : 'quakeHit', c.cx, c.cy, OC.w, [OC.s, OC.p, OC.w], -PI / 2, 3); if (K.G) K.G.buzz(c, L ? [80, 40, 150] : [60, 30, 90]); if (L) { if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } c.wash('#8a2c5a', 0.24, 0.8); if (L) c.who(true, function (x, y) { c.ring(x, y + 0.2, 14, OC.p, { dur: 0.5, rise: 7 }); }, 6); } }); });

// ───────── 올마이트 ─────────
var AM = { y: '#ffd23a', b: '#2a5ad0', d: '#142a6a', r: '#e03a34', w: '#fffdf0', c: '#dfe9f6' };
// 8.9.32 잔손질 (붓은 sk2_gfx.js 의 K.G): 외투는 곡선과 세 겹, 주먹은 그림판의 금빛 주먹, 맞는 자리의 터짐과 오래 남는 먼지, 구름은 세 빛깔 덩이와 쏟아지는 햇살
// 8.9.36 커다란 등 그림(am_back)은 거뒀다. 막아선 자리에는 금빛 바닥과 솟는 바람, 등 뒤로 날리는 망토 자락 한 조각만 남는다 (몸은 그리지 않는다)
function amCloth(g, x, y, s, t, len, w0) { var P = [], j, n = 7; for (j = 0; j <= n; j++) P.push([x - s * j * len / n, y + j * 1.2 + sin(t * 10 - j * 0.9) * (0.6 + j * 0.55)]);
  g.fillStyle = '#0a1638'; band(g, P, function (q) { return w0 * (1 - q * 0.55) + 1; }); g.fillStyle = AM.b; band(g, P, function (q) { return w0 * (1 - q * 0.55); });
  g.fillStyle = '#6a9aff'; band(g, P.map(function (v) { return [v[0], v[1] - w0 * 0.45]; }), function (q) { return 0.7 * (1 - q); }); g.fillStyle = AM.d; band(g, P.map(function (v, j) { return [v[0], v[1] + w0 * 0.4 * (1 - j / n * 0.5)]; }), function (q) { return 0.9 * (1 - q * 0.6); });
  g.fillStyle = AM.r; g.fillRect(x - s * 1.5 - 1.5, y - w0, 3, w0 * 2); }
X.kind('am_stand', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.1, 0.4), t = V.calmN ? 0 : time, i; if (!B) return;
  B.pool(g, q[0], q[1] + 4, 26, AM.y, 0.45 * a); g.save(); g.globalAlpha *= a; amCloth(g, q[0] - p.s * 4, q[1] - 9, p.s, t, 24, 5.5); g.restore();
  if (!V.lite) for (i = 0; i < 6; i++) { var v = (t * 1.1 + i / 6) % 1, px = q[0] + (hs(i, 3) - 0.5) * 30; B.streak(g, px, q[1] + 4 - 30 * v, px, q[1] - 6 - 38 * v, 0.8, i % 2 ? AM.w : AM.y, a * (1 - v) * 0.6); } } });
// 날아오는 금빛 줄기와 발 디딘 자리의 먼지
X.kind('am_come', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), k = q * q, a = 1 - u01((el - p.hit) * 5), X0 = x - p.s * 150 * (1 - k), Y0 = y - 150 * (1 - k), B = K.G; if (!B) return;
  if (q < 0.3) B.flare(g, x - p.s * 150, y - 150, 30 * sin(q / 0.3 * PI), AM.w, 1, time * 4);      // 하늘의 반짝임
  if (a > 0) { B.streak(g, X0 - p.s * 110 * q, Y0 - 110 * q, X0, Y0, 6, AM.y, a); B.streak(g, X0 - p.s * 70 * q, Y0 - 70 * q, X0, Y0, 2.4, AM.w, a); B.orb(g, X0, Y0, 6, AM.y, a); }
  if (el > p.hit) { var h = (el - p.hit) / (p.dur - p.hit); B.ring(g, x, y + 5, 8 + 40 * B.out(h), AM.w, (1 - h) * (1 - h), { w: 3 * (1 - h) + 0.5 }); B.crack(g, x, y, 16 + 8 * B.out(h * 3), 4, 1 - h); B.dust(g, x, y + 4, h, 7, 0.8 * (1 - h * h), false); if (!V.lite) B.debris(g, x, y + 2, h, 5, '#8a7456', { n: 8, r: 30, h: 22, s: 2.6 }); }
} });
// 주먹 바람이 하늘까지 올라가, 넓게 깔린 구름층에 둥근 구멍이 뚫린다. 구멍 가장자리가 말려 오르고 그 사이로 햇살 기둥이 내려온다
X.kind('am_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, i, a = env(el, p.dur, 0.12, 0.9), o = out((el - 0.1) * 2.6), Y = y - 84, B = K.G, t = V.calmN ? 0 : time, lite = V.lite, k, hole = 12 + 34 * o + 6 * el; if (!B) return;
  g.save(); g.globalAlpha *= a;
  var gr = g.createLinearGradient(0, Y, 0, y + 18); gr.addColorStop(0, '#fff6c8c8'); gr.addColorStop(0.6, '#fff2b058'); gr.addColorStop(1, '#fff2b000');
  g.fillStyle = gr; for (i = 0; i < 3; i++) { g.globalAlpha = a * o * (i ? 0.28 : 0.5); poly(g, [x - (hole * 0.8 + i * 4), Y + 4, x + (hole * 0.8 + i * 4), Y + 4, x + (hole * 1.15 + i * 10), y + 18, x - (hole * 1.15 + i * 10), y + 18]); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = AM.w; for (i = 0; i < (lite ? 2 : 5); i++) { g.globalAlpha = a * o * 0.12 * (0.6 + 0.4 * sin(t * 1.7 + i * 1.3)); var sp = (i - 2) * hole * 0.36; poly(g, [x + (i - 2) * hole * 0.3 - 2, Y + 4, x + (i - 2) * hole * 0.3 + 2, Y + 4, x + sp + 8, y + 16, x + sp - 8, y + 16]); } g.restore();
  g.globalAlpha = a * o * 0.85; ball(g, '#8fd0ff', x, Y + 2, hole * 1.02, hole * 0.41); g.globalAlpha = a * o * 0.8; ball(g, '#d8f2ff', x, Y + 4, hole * 0.8, hole * 0.28); g.globalAlpha = a; B.glow(g, x, Y + 2, hole * 1.3, '#fff6c8', 0.6 * o, 0.42); B.pool(g, x, y + 4, hole * 1.1, AM.y, 0.4 * o);      // 구멍 너머의 맑은 하늘
  for (i = 0; i < (lite ? 16 : 26); i++) { var row = i % 2, bx = x + (i / 25 - 0.5) * 250 + 6 * sin(t * 0.5 + i), by = Y + (row ? 6 : -5) + 3 * sin(i * 1.7), dx = bx - x, dy = (by - Y) / 0.4, d = Math.sqrt(dx * dx + dy * dy) || 1, push = d < hole * 1.5 ? (hole * 1.5 - d) : 0; bx += dx / d * push; by += dy / d * push * 0.4; k = 13 + 7 * hs(i, 3); var rim = push > 0 ? 1 : 0, far = u01((Math.abs(bx - x) - 90) / 40);      // 구름 덩이: 구멍 안쪽의 것은 가장자리로 밀려 말린다
    g.globalAlpha = a * (1 - far) * u01(el * 5); if (!lite) B.soft(g, bx, by + k * 0.5, k * 1.5, '#6f88a8', 0.4, 0.6);
    ball(g, '#b7c7da', bx, by + 2.4, k * 1.3, k * 0.78); ball(g, '#e8eff8', bx + 0.5, by + 0.4, k * 1.16, k * 0.66); ball(g, AM.w, bx + 0.8, by - 2.2 - rim * 2 * o, k, k * 0.5); ball(g, '#ffffff', bx - k * 0.4, by - k * 0.3, k * 0.45, k * 0.26);
    if (rim && !lite) B.glow(g, bx - dx / d * k * 0.6, by, k * 0.8, '#fff2b0', 0.4 * o); }
  g.globalAlpha = a; B.ring(g, x, Y + 2, hole * 1.02, '#fff6c8', 0.7 * o * (1 - u01((el - 0.8) / 1.2)), { w: 1.6, sq: 0.4 });
  for (i = 0; i < 5; i++) { k = u01(el * 2.2 - i * 0.08); if (k > 0 && k < 1) B.ring(g, x, y - 84 * out(el * 5) * (i / 5), 16 - i * 2 + 40 * el, AM.w, (1 - k) * 0.8, { w: 2.2 - i * 0.3, sq: 0.34 }); }
  if (!lite) B.embers(g, x, y + 10, hole * 1.6, 84, -t * 0.8, 9, '#fff2b0', 10, o * 0.9);
  g.restore();
} });
// 금빛 주먹 (그림판 fx-palmwind): 파란 소매를 달고 멀리서 한 번에 온다. up 이면 하늘에서 내리꽂는다
var AMF = [161, 182, 157, 117];
X.kind('am_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = u01(el / p.hit), k = q * q * q, hit = el >= p.hit, h = hit ? u01((el - p.hit) / (p.dur - p.hit)) : 0, a = u01(el / 0.05) * (1 - h * h), up = p.up, i, B = K.G, im = DS.blImg ? DS.blImg('fx-palmwind') : null;
  var far = up ? 170 : 96, d = far * (1 - k) + (hit ? 6 * sin(PI * u01(h * 2.4)) : 0), size = (up ? 58 : 44) + (up ? 26 : 16) * k, hh = size * AMF[3] / AMF[2], X0 = up ? x : x - p.s * (d + 20), Y0 = up ? y - 26 - d : y - 10;
  if (!(a > 0)) return;
  function fist(al) { g.save(); g.globalAlpha *= al; if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, AMF[0], AMF[1], AMF[2], AMF[3], -size * 0.56, -hh / 2, size, hh); } else { ball(g, '#a8780c', 0, 0, size * 0.42, hh * 0.46); ball(g, AM.y, -1, -1, size * 0.38, hh * 0.42); } g.restore(); }
  g.save(); g.globalAlpha *= a;
  if (B && !hit && k > 0.3) B.glow(g, X0, Y0, size * 0.9, AM.y, 0.4 * k); if (B) B.shadow(g, up ? x : X0, y + 3, size * (up ? 0.3 + 0.4 * k : 0.5), 0.35);
  at(g, X0, Y0, up ? PI / 2 : 0, [up ? 1 : p.s, 1], function () {
    if (!hit && !V.calmN && !V.lite) for (i = 3; i >= 1; i--) { g.save(); g.translate(-i * 22 * (1 - k * 0.5), 0); fist(0.14); g.restore(); }      // 잔상
    var x0 = -size * 0.44, y0 = hh * 0.34, sl = 150;                                                    // 파란 소매와 흰 띠
    g.fillStyle = '#0a1638'; poly(g, [x0 + 4, -y0 - 1.5, x0 - sl, -y0 * 1.3 - 1.5, x0 - sl, y0 * 1.3 + 1.5, x0 + 4, y0 + 1.5]);
    g.fillStyle = AM.b; poly(g, [x0 + 4, -y0, x0 - sl, -y0 * 1.3, x0 - sl, y0 * 1.3, x0 + 4, y0]); g.fillStyle = '#6a9aff'; poly(g, [x0 + 2, -y0 + 1.2, x0 - sl, -y0 * 1.3 + 1.6, x0 - sl, -y0 * 0.6, x0 + 2, -y0 * 0.45]);
    g.fillStyle = AM.d; poly(g, [x0 + 2, y0 * 0.4, x0 - sl, y0 * 0.6, x0 - sl, y0 * 1.3 - 0.4, x0 + 2, y0 - 0.4]);
    g.fillStyle = '#c8ccd8'; poly(g, [x0 + 5, -y0 - 0.6, x0 - 3, -y0 - 0.6, x0 - 3, y0 + 0.6, x0 + 5, y0 + 0.6]); g.fillStyle = AM.w; poly(g, [x0 + 5, -y0 - 0.6, x0 - 3, -y0 - 0.6, x0 - 3, y0 * 0.2, x0 + 5, y0 * 0.2]);
    amCloth(g, x0 - 14, -y0 * 1.3 - 2, 1, V.calmN ? 0 : time, 74, 7);      // 소매 뒤로 날리는 망토 자락
    fist(1);
    if (!hit && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter';                          // 가르는 바람
      for (i = 0; i < (V.lite ? 4 : 9); i++) { var ly = (hs(i, 6) - 0.5) * hh * 1.5, lx = size * 0.3 - hs(i, 7) * size * 1.5, ll = (24 + 50 * hs(i, 8)) * (0.4 + k); g.fillStyle = i % 3 ? AM.w : AM.y; g.globalAlpha = a * (0.25 + 0.5 * k) * (0.5 + 0.5 * hs(i, 9)); g.fillRect(lx - ll, ly, ll, 1.3); }
      g.strokeStyle = AM.w; g.lineWidth = 1.5; g.globalAlpha = a * 0.7 * k; for (i = 0; i < 2; i++) { g.beginPath(); g.ellipse(size * 0.5 + 5 + i * 8, 0, 4 + i * 3, hh * (0.5 + i * 0.16), 0, -1.2, 1.2); g.stroke(); }      // 주먹 앞에 눌린 공기
      g.restore(); }
  });
  g.restore();
} });
// 맞은 자리: 금빛 섬광과 고리, 밀려나는 쪽의 바람 줄기, 튀는 흙, 천천히 걷히는 먼지
X.kind('am_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var B = K.G, el = f * p.dur, S2 = p.sm ? 0.6 : 1, hy = y - 8, i, q; if (!B) return;
  q = u01(el / (p.dur - 0.1)); for (i = 0; i < (V.lite ? 6 : 12); i++) { var wa = i / 12 * PI * 2 + hs(i, 2), wr = (14 + 64 * B.out(q * 1.5)) * S2 * (0.8 + 0.4 * hs(i, 4)); B.soft(g, x + cos(wa) * wr, y + 5 + sin(wa) * wr * 0.55, (5 + 9 * q) * S2, i % 2 ? '#e8e0c4' : '#fff8e0', 0.36 * (1 - q) * (1 - q) * u01(el / 0.08), 0.6); }      // 바깥으로 쓸려 가는 바람
  if (!p.sm) { g.save(); g.globalAlpha *= (1 - u01((el - p.dur + 0.8) / 0.8)) * u01(el / 0.15) * 0.75; for (i = 0; i < 22; i++) { var ga = i / 22 * PI * 2 + hs(i, 12) * 0.25, g0 = 16 + 12 * hs(i, 13), g1 = g0 + 10 + 16 * hs(i, 14); g.fillStyle = i % 3 ? '#9ad878' : '#e8f4b0'; poly(g, [x + cos(ga) * g0, y + 5 + sin(ga) * g0 * 0.6, x + cos(ga + 0.03) * g1, y + 5 + sin(ga + 0.03) * g1 * 0.6, x + cos(ga - 0.03) * g1, y + 5 + sin(ga - 0.03) * g1 * 0.6]); } g.restore();      // 바람에 누운 풀
    if (!V.lite && el > 0.3) for (i = 0; i < 12; i++) { var sv = ((V.calmN ? 0 : time) * 0.35 + hs(i, 21)) % 1, sx = x + (hs(i, 22) - 0.5) * 70, sy = y - 70 + 76 * sv; B.glow(g, sx + 3 * sin(sv * 9 + i), sy, 1.6 + 1.2 * hs(i, 23), '#fff2b0', (1 - sv) * u01(sv * 6) * (1 - u01((el - p.dur + 0.9) / 0.9))); } }
  if (el < 0.55) B.hit(g, x, hy, 30 * S2, el / 0.55, AM.y, 3);
  if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 4, (10 + 64 * B.out(q)) * S2, AM.w, (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) B.ring(g, x, y + 4, (8 + 48 * B.out((el - 0.08) / 0.62)) * S2, AM.y, (1 - q) * 0.75, { w: 2 }); }
  if (p.a != null && el < 0.45) for (i = 0; i < (V.lite ? 4 : 9); i++) { var an = p.a + ((i + hs(i, 6) * 0.6) / 9 - 0.5) * 1.3, r0 = 16 + (36 + 36 * hs(i, 7)) * B.out(el / 0.3), r1 = r0 + 20 + 24 * hs(i, 8); B.streak(g, x + cos(an) * r0, hy + sin(an) * r0 * 0.85, x + cos(an) * r1, hy + sin(an) * r1 * 0.85, 2.2, i % 3 ? AM.w : AM.y, (1 - el / 0.45) * (1 - el / 0.45)); }
  if (!V.lite && el < 0.8) { B.sparks(g, x, hy, el / 0.8, 5, AM.y, { n: 14 * S2, r: 44 * S2, up: 0.6, len: 9 }); B.debris(g, x, y + 2, el / 0.8, 8, '#8a7456', { n: 9, r: 36 * S2, h: 24, s: 2.8 }); }
} });
both(function (big) { K.reg('allmight', big, { motion: big ? '받아 내고 하늘에서 내리치기' : '날아와 막아서고 한 주먹',
  cast: function (c) { open(c).dim(c.Z + 2).castPose(AM.y).sfx('swoosh'); var q = tgt(c), s = q.x < c.o[0] - 0.1 ? -1 : 1; c.q = q; c.fs = s; c.fx('am_come', { x: q.x - s, y: q.y, s: s, hit: 0.3, dur: 1.1 }); c.at(0.3, function () { c.sfx('slam').boom('quakeHit').shake(0.3).stop(0.04).light(q.x - s, q.y, 36, AM.y, 0.6, 0.3); if (K.G) K.G.buzz(c, [30, 30, 40]); c.fx('am_stand', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, dur: c.Z + 1.3 })); }); c.at(c.T[0] - 0.16, function () { c.fx('am_fist', { x: q.x, y: q.y, s: s, hit: 0.16, dur: 0.5 }); }); if (big) c.at(c.Z - 0.3, function () { c.sfx('charge'); var z = q.id != null && c.pos(q.id) || [q.x, q.y]; c.fx('am_fist', { x: z[0], y: z[1], s: s, up: 1, hit: 0.3, dur: 0.75 }); }); },
  beat: function (c, i, L) { var q = tgt(c), s = c.fs; if (!L) { c.boom('guard').shake(0.24).stop(0.06); c.fx('am_boom', { x: q.x, y: q.y, sm: 1, a: s > 0 ? 0 : PI, dur: 1 }); if (K.G) K.G.buzz(c, 30); chips(c, [AM.y, AM.w], 6); return; } c.fx('am_boom', { x: q.x, y: q.y, a: big ? null : (s > 0 ? 0 : PI), dur: 2.6 }); bang(c, true, 'quakeHit', q.x, q.y, AM.w, [AM.y, AM.w, AM.b], big ? -PI / 2 : (s > 0 ? 0 : PI), big ? 3 : 1.4); c.sfx('slam'); if (K.G) K.G.buzz(c, [80, 40, 150]); c.fx('am_sky', { x: q.x, y: q.y, dur: 3 }); c.fx('crack', { x: q.x, y: q.y + 0.3, r: big ? 46 : 32, n: 10, c: AM.y, dur: 2.6 }); if (big) c.fx('shock', { x: q.x, y: q.y + 0.2, r0: 10, r: 64, w: 7, c: AM.w, dust: AM.y, dur: 0.5 }); if (!c.calm) [0.3, 0.6].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.16 - 0.06 * j); }); }); } }); });

// ───────── 쇼토 ─────────
// 8.9.48: 점으로 찍은 얼음과 불을 거두고 다시 그렸다. 얼음은 면마다 빛이 다른 수정 기둥, 불은 구워 둔 불 혀. 조각 이름과 칸은 그대로다.
var SH = { i: '#73eaff', iw: '#f4ffff', f: '#ff5229', fy: '#ffdc58' }, SHF = ['#e82a0c', '#ff7a1c', '#ffc04a'];
// 얼음 기둥 한 자루 (44×130, 밑동 가운데가 (22,128)). n 으로 여섯 모양. 왼쪽은 밝은 면, 오른쪽은 깊은 면, 모서리에 흰 결
Q.b.ice = function (n) { return shIce(n); };
function shIce(n) { return bake('sh_ice' + n, 44, 130, function (q) { var w = 15 + 4 * hs(n, 3), m = (hs(n, 5) - 0.5) * 7, h1 = 34 + 16 * hs(n, 6), i;
  function face(P, f) { q.fillStyle = f; q.beginPath(); q.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 2) q.lineTo(P[i], P[i + 1]); q.closePath(); q.fill(); }
  face([22 - w * 0.8 - 1, 129, 22 - w - 1, h1 + 11, 21 + m, 1, 23 + m, 1, 22 + w + 1, h1 + 17, 22 + w * 0.8 + 1, 129], '#0e3566');
  face([22 - w * 0.8, 128, 22 - w, h1 + 12, 22 + m, 3, 22 + m * 0.4 - 3, h1 + 4, 18, 128], grad(q, 0, 0, 0, 128, [0, '#ffffff', 0.25, '#cdf6ff', 0.7, '#7fd8f6', 1, '#3b9fd6']));
  face([22 + m, 3, 22 + m * 0.4 - 3, h1 + 4, 18, 128, 27, 128, 22 + m * 0.4 + 6, h1 + 10], grad(q, 0, 0, 0, 128, [0, '#e6fbff', 0.3, '#8fe0fa', 0.75, '#45aee4', 1, '#1f6cb4']));
  face([22 + m, 3, 22 + w, h1 + 18, 22 + w * 0.8, 128, 27, 128, 22 + m * 0.4 + 6, h1 + 10], grad(q, 0, 0, 0, 128, [0, '#8fd6f4', 0.3, '#3f9fdc', 0.7, '#2167b2', 1, '#123f80']));
  q.globalCompositeOperation = 'lighter'; for (i = 0; i < 6; i++) { var yy = h1 + 16 + i * 13; q.fillStyle = i % 2 ? '#ffffff38' : '#9fe8ff40'; face([22 - w * 0.7, yy, 22 + w * 0.5 * hs(i, n), yy - 10 - 8 * hs(i, 7), 22 + w * 0.6, yy + 3, 20, yy + 5], i % 2 ? '#ffffff30' : '#9fe8ff38'); }
  q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.beginPath(); q.moveTo(22 + m, 4); q.lineTo(22 + m * 0.4 - 3, h1 + 4); q.lineTo(18, 124); q.stroke(); q.lineWidth = 0.7; q.strokeStyle = '#ffffffa0'; q.beginPath(); q.moveTo(22 - w, h1 + 12); q.lineTo(22 + m * 0.4 - 3, h1 + 4); q.lineTo(22 + m * 0.4 + 6, h1 + 10); q.lineTo(22 + w, h1 + 18); q.stroke(); }); }
function shSpike(g, x, y, w, h, lean, n, a) { if (h < 2 || !(a > 0)) return; g.save(); g.translate(x, y); g.rotate(Math.atan2(lean, h)); g.globalAlpha *= a == null ? 1 : a; stamp(g, shIce(n % 6), -w / 2, -h, w, h * 1.02); g.restore(); }
// 바닥: 한쪽은 서리 낀 얼음판에 작은 기둥, 한쪽은 달궈진 땅에 낮은 불. 가운데에서는 김이 오른다. 가장자리는 풀린다
function shFloor(d) { return bake('sh_floor' + d, 120, 84, function (q) { var i, s, x, y; for (s = -1; s <= 1; s += 2) { var ice = s !== d, gr; q.save(); q.beginPath(); q.rect(s < 0 ? 0 : 60, 0, 60, 84); q.clip(); q.translate(60, 42); q.scale(1, 0.68); gr = q.createRadialGradient(0, 0, 0, 0, 0, 58); (ice ? [0, '#bff2ffd8', 0.5, '#62c6eecc', 0.8, '#2f86c490', 1, '#1c5aa000'] : [0, '#3a0d08e8', 0.5, '#4a1008dc', 0.8, '#7a200c90', 1, '#a0300c00']).forEach(function (v, k, A) { if (k % 2) gr.addColorStop(A[k - 1], v); }); q.fillStyle = gr; q.fillRect(-60, -62, 120, 124); q.lineCap = 'round';
    for (i = 0; i < 9; i++) { var z = (ice ? (s < 0 ? PI : 0) : (s < 0 ? PI : 0)) + (i / 8 - 0.5) * 2.9, r0 = 3, P = [[0, 0]]; for (var k = 1; k < 6; k++) { r0 += 9.5; z += (hs(i * 7 + k, 3) - 0.5) * 0.5; P.push([cos(z) * r0, sin(z) * r0]); }
      q.beginPath(); q.moveTo(0, 0); P.forEach(function (v) { q.lineTo(v[0], v[1]); }); if (ice) { q.strokeStyle = '#ffffff90'; q.lineWidth = 0.9; q.stroke(); for (k = 2; k < 5; k++) { q.beginPath(); q.moveTo(P[k][0], P[k][1]); q.lineTo(P[k][0] + cos(z + 0.9) * 8, P[k][1] + sin(z + 0.9) * 8); q.moveTo(P[k][0], P[k][1]); q.lineTo(P[k][0] + cos(z - 0.9) * 8, P[k][1] + sin(z - 0.9) * 8); q.stroke(); } } else { q.globalCompositeOperation = 'lighter'; q.strokeStyle = '#ff4a1270'; q.lineWidth = 5; q.stroke(); q.strokeStyle = '#ff8a24'; q.lineWidth = 2; q.stroke(); q.strokeStyle = '#ffe48a'; q.lineWidth = 0.7; q.stroke(); q.globalCompositeOperation = 'source-over'; } } q.restore(); } }); }
X.kind('sh_half', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var u = V.sim.byId[p.tid], st = K.has(u, 'sh_half'), B = K.G; if (!st || !st.at || u.dead || !B) return;
  var x = st.at.x * 16 + 8, y = st.at.y * 16 + 10, d = st.dir < 0 ? -1 : 1, a = env(p.t, p.dur, 0.22, 0.8), t = V.calmN ? 0 : p.t, i, k = B.out(p.t / 0.3);
  g.save(); g.globalAlpha *= a; B.soft(g, x, y, 64, '#05070e', 0.5, 0.7); g.save(); g.translate(x, y); g.scale(k, k); stamp(g, shFloor(d), -60, -42); g.restore();
  B.glow(g, x + 28 * d, y, 34, SH.f, 0.4 + 0.1 * sin(t * 5), 0.8); B.glow(g, x - 28 * d, y, 34, SH.i, 0.28, 0.8);
  for (i = 0; i < 7; i++) { var z = (i / 6 - 0.5) * 2.7, ex = cos(z) * 48, ey = sin(z) * 31, gr = B.back(u01(p.t * 3 - i * 0.12)); shSpike(g, x - d * ex, y + ey + 3, 10 + 5 * hs(i, 3), (20 + 16 * hs(i, 5)) * gr, -d * 6 * cos(z), i); }
  for (i = 0; i < (V.lite ? 5 : 9); i++) { z = (i / 8 - 0.5) * 2.8; var rr = i % 2 ? 46 : 33; tongue(g, x + d * cos(z) * rr, y + sin(z) * rr * 0.66 + 3, 17, (20 + 12 * hs(i, 4)) * k, t, i, SHF, 0.95); }
  for (i = 0; i < (V.lite ? 3 : 6); i++) { var v = (t * 0.5 + i / 6) % 1; B.soft(g, x + (hs(i, 2) - 0.5) * 8 + 5 * sin(v * 5 + i), y + 24 - i * 9 - 34 * v, 6 + 10 * v, '#eef8ff', 0.4 * sin(PI * v)); }
  if (!V.lite) B.embers(g, x + 26 * d, y + 14, 50, 50, t, 5, SH.fy, 8, 0.9); g.restore(); } });
// 발밑에서부터 얼음 기둥이 줄지어 솟아 끝에서 산만 한 벽이 되고, 그 뒤로 불길이 반대쪽을 덮으며 달려온다
X.kind('sh_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.owner.dead) return; var i, B = K.G, n = V.lite ? 6 : 10, t = V.calmN ? 0 : p.t, dx = p.tx * 16 + 8 - x, dy = p.ty * 16 + 5 - y, X1 = x + dx, Y1 = y + dy, v, b, up, W0; if (!B) return;
  for (i = 1; i <= n; i++) { v = i / n; b = p.t - p.go * v + 0.16; if (b <= 0) continue; up = B.back(u01(b / 0.16)); shSpike(g, x + dx * v * 0.86 + (i % 2 ? 7 : -7), y + 8 + dy * v * 0.86 + (i % 2 ? 4 : -3), 13 + 12 * v, (20 + 46 * v) * up, p.dir * (5 + 10 * v), i, 0.96); }
  b = p.t - p.go + 0.1; if (b > 0) { B.glow(g, X1, Y1 - 30, 78, SH.i, 0.5 * (1 - u01(b / 0.5)), 1.4); W0 = [[-34, 74, 26, -12], [30, 84, 27, 12], [-16, 122, 31, -7], [14, 150, 34, 5], [-46, 42, 19, -14], [44, 48, 20, 15], [-2, 92, 32, 0], [-24, 52, 22, -8], [24, 50, 22, 9]]; W0.forEach(function (q, k) { up = B.back(u01(b / 0.17 - k * 0.07)); shSpike(g, X1 + q[0] * up, Y1 + 8 + (k > 5 ? 11 : 4 - Math.abs(q[0]) * 0.1), q[2], q[1] * up, q[3], k, k > 5 ? 0.78 : 0.93); }); if (b < 0.5 && !V.lite) { B.puff(g, X1, Y1 + 6, b / 0.5, 3, '#dff6ff', 0.6, { n: 9, r: 62, s: 15, flat: 1 }); B.sparks(g, X1, Y1 - 20, b / 0.5, 5, SH.iw, { n: 16, r: 70, up: 0.7, len: 8 }); } }
  v = u01((p.t - p.go - 0.06) / (p.hit - p.go - 0.06)); if (v > 0) { for (i = 0; i < (V.lite ? 6 : 11); i++) { b = v - i / 11; if (b < 0) continue; var q = i / 10; tongue(g, x + dx * q + p.dir * 24 * q, y + 10 + dy * q + 12 * sin(PI * q), 26 + 20 * q, (34 + 70 * q) * u01(b * 6), t, i, SHF, 1); } B.orb(g, x + (dx + p.dir * 24) * v, y + dy * v + 2, 15, SH.f, 0.9); } } });
// 각성: 하늘을 찌르는 얼음 산. 불씨가 날아와 닿은 밑동부터 속이 붉게 달아오르고 금이 벌어진다
X.kind('sh_berg', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.owner.dead) return; var B = K.G, v = (p.t - p.go) / (p.hit - p.go), heat = u01((v - 0.34) * 1.6), i, t = V.calmN ? 0 : p.t, j = V.calmN ? 0 : heat * heat * sin(p.t * 90) * 1.6, up, M = [[-50, 88, 30, -14], [48, 98, 31, 14], [-30, 142, 37, -9], [28, 160, 38, 8], [-2, 218, 48, 1], [-62, 48, 22, -18], [60, 54, 23, 18], [-38, 64, 27, -9], [36, 66, 27, 9], [-15, 96, 34, -4], [15, 88, 33, 5], [-2, 54, 30, 0]]; if (!B) return;
  B.soft(g, x, y + 8, 84 * B.out(p.t / p.go), '#06142c', 0.6, 0.5); B.glow(g, x, y - 50, 110, SH.i, 0.42 * (1 - heat), 1.5);
  M.forEach(function (q, k) { up = B.back(u01(p.t / (p.go * 0.8) - Math.abs(q[0]) / 130)); shSpike(g, x + q[0] * up + j, y + 9 + (k > 8 ? 12 : k > 4 ? 7 : 0), q[2], q[1] * up, q[3], k, k > 4 ? 0.74 : 0.95); });
  if (p.t < p.go + 0.3 && !V.lite) { B.puff(g, x, y + 8, u01(p.t / (p.go + 0.3)), 3, '#dff6ff', 0.6, { n: 11, r: 84, s: 18, flat: 1 }); }
  if (v <= 0) return; var w = u01(v / 0.34), cx = x + (p.tx - p.x) * 16 * (1 - w), cy = y + (p.ty - p.y) * 16 * (1 - w) + 6 * w - 26 * sin(w * PI);
  if (w < 1) { B.streak(g, cx - (cx - x < 0 ? 1 : -1) * 26, cy + 4, cx, cy, 5, SH.f, 0.8); B.orb(g, cx, cy, 6, SH.f, 1); return; }
  B.glow(g, x, y - 6, 40 + 60 * heat, '#ff5a14', 0.5 + 0.5 * heat, 1.3); B.glow(g, x, y - 20 - 60 * heat, 26 + 30 * heat, '#ff9a30', 0.5 * heat, 2);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 9; i++) { var px = x + (i - 4) * 5, py = y + 6, z = -PI / 2 + (i - 4) * 0.19, L2 = (150 - Math.abs(i - 4) * 20) * heat, m; g.beginPath(); g.moveTo(px, py); for (m = 1; m <= 6; m++) { z += (hs(i * 5 + m, 4) - 0.5) * 0.9; px += cos(z) * L2 / 6; py += sin(z) * L2 / 6; g.lineTo(px, py); } g.globalAlpha = 0.5; g.strokeStyle = '#ff4a12'; g.lineWidth = 5; g.stroke(); g.globalAlpha = 1; g.strokeStyle = '#ffb648'; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = '#fff6d8'; g.lineWidth = 0.7; g.stroke(); } g.restore();
  for (i = 0; i < 5; i++) tongue(g, x + (i - 2) * 15, y + 14, 24, (20 + 44 * heat) * (0.7 + 0.5 * hs(i, 2)), t, i, SHF, 1); } });
// 터짐: 가른 쪽대로 한쪽은 얼음 조각, 한쪽은 불길이 벽처럼 솟는다. 각성은 산이 통째로 터져 불기둥과 얼음 덩이가 사방으로 난다
X.kind('sh_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, big = p.big, S2 = big ? 1.5 : 1, i, z, r, a = 1 - u01((el - 0.5) / (p.dur - 0.5)), t = V.calmN ? 0 : time, k = B && B.out(el / 0.35), n = V.lite ? 9 : big ? 24 : 15, hot = 1 - u01(el / 0.9); if (!B) return;
  if (el < 0.16) B.glow(g, x, y - 14, 92 * S2, '#ffffff', (1 - el / 0.16) * 0.85); B.glow(g, x + p.dir * (big ? 0 : 24), y - 20, 80 * S2, SH.f, 0.7 * hot, 1.3); if (!big) B.glow(g, x - p.dir * 26, y - 10, 60, SH.i, 0.5 * hot);
  var N = V.lite ? 7 : 13, tall = u01(el / 0.14) * (1 - u01((el - 0.25) / 0.85)); for (i = 0; i < N; i++) { z = (i + 0.5) / N; var bx = big ? x + (z - 0.5) * 112 : x + p.dir * (4 + 52 * z), hh = ((big ? 170 : 104) + 50 * hs(i, 3)) * (big ? 1 - Math.abs(z - 0.5) * 1.1 : 1 - Math.abs(z - 0.4) * 0.7) * tall; tongue(g, bx, y + 2 + 15 * cos((z - 0.5) * 3.1) - (i % 2) * 8, 30 * S2, hh, t, i, SHF, a * 0.5); }
  for (i = 0; i < n; i++) { z = big ? i * 2.4 : (p.dir > 0 ? PI : 0) + (hs(i, 1) - 0.5) * 2.6; r = (46 + 62 * hs(i, 4)) * S2 * (1 - Math.pow(1 - u01(el / 0.9), 2)); var px = x + cos(z) * r, py = y + sin(z) * r * 0.55 - (70 + 60 * hs(i, 5)) * S2 * 1.0 * el * 1.9 + 210 * el * el, s = 5 + 8 * hs(i, 6); if (py > y + 34) py = y + 34; g.save(); g.globalAlpha *= 1 - u01((el - 0.4) / 0.35); g.translate(px, py); g.rotate(i + el * (i % 2 ? 7 : -7)); stamp(g, shIce(i % 6), -s / 2, -s * 1.3, s, s * 2.6); g.restore(); }
  if (el < 0.7) { var q = el / 0.7; B.ring(g, x, y + 5, (14 + 84 * B.out(q)) * S2, SH.iw, (1 - q) * (1 - q), { w: 6 * (1 - q) + 0.6 }); B.ring(g, x, y + 5, (8 + 58 * B.out(q)) * S2, SH.f, 1 - q, { w: 3 }); }
  if (!V.lite) { B.sparks(g, x, y - 8, u01(el / 1), 7, SH.fy, { n: 24, r: 90 * S2, up: 0.9, len: 11, w: 1.7 }); B.sparks(g, x, y - 8, u01(el / 0.8), 17, SH.iw, { n: 14, r: 80 * S2, up: 0.6, len: 8 }); } } });
// 가운데 줄을 넘은 적의 발밑에서 터지는 김
X.kind('sh_steam_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i; if (!B) return; B.hit(g, x, y, 20, u01(f * 2), SH.iw, 4); for (i = 0; i < 7; i++) { var z = i * 0.9, r = 20 * B.out(f); B.soft(g, x + cos(z) * r, y - 4 + sin(z) * r * 0.5 - 26 * f, 9 + 9 * f, i % 2 ? '#cfe2f2' : '#ffffff', 0.7 * (1 - f)); } } });
// 여운: 얼음과 불이 만난 자리에서 흰 김이 기둥처럼 솟아 화면 위까지 천천히 흩어진다
X.kind('sh_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.45 : 1, i, n = V.lite ? 10 : 22; if (!B) return;
  for (i = 0; i < n; i++) { var q = u01((el - 0.1 - 0.9 * hs(i, 1)) / (p.dur - 1.1)); if (q <= 0 || q >= 1) continue; var k = B.out(q), px = x + (hs(i, 2) - 0.5) * (40 + 70 * k) * S2 + 8 * sin(q * 5 + i), py = y - 8 - (70 + 110 * hs(i, 3)) * k * S2, r = (12 + 24 * k) * S2; B.soft(g, px, py + r * 0.25, r, '#8fa4b8', 0.3 * sin(PI * Math.pow(q, 0.6))); B.soft(g, px - r * 0.15, py - r * 0.1, r * 0.8, i % 4 ? '#eef7ff' : '#ffe6d4', 0.42 * sin(PI * Math.pow(q, 0.6))); } } });
both(function (big) { K.reg('shoto', big, { motion: big ? '얼음 산에 불씨를 대어 터뜨리기' : '땅을 반으로 갈라 얼리고 태우기',
  cast: function (c) {
    open(c).dim(c.Z + 2).castPose(SH.i).pose('sink', 0.4, 3).sfx('iceShot'); if (K.G) K.G.buzz(c, 16);
    c.shDir = c.cx < c.u.x ? -1 : 1;
    c.sh = c.fx(big ? 'sh_berg' : 'sh_run', { x: big ? c.cx : c.ux, y: big ? c.cy : c.uy, tx: big ? c.ux : c.cx, ty: big ? c.uy : c.cy, owner: c.u, dir: c.shDir, go: c.T[0], hit: c.Z, dur: c.Z + 0.25 });
  },
  cancel: function (c) { if (c.sh) c.sh.dur = 0; },
  beat: function (c, i, L) {
    if (L) {
      if (c.sh) c.sh.dur = 0;
      c.fx('sh_burst', { x: c.cx, y: c.cy, big: big, dir: c.shDir, dur: 1.5 }); c.fx('sh_steam', { x: c.cx, y: c.cy, big: big, dur: 3.4 }); c.flash(SH.iw, 0.1).wash(big ? '#8a2a0a' : '#0a3a6a', 0.3, 0.9); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); });
      if (big) { bang(c, true, 'boom', c.cx, c.cy, SH.iw, [SH.f, SH.i, SH.fy], -PI / 2, 3); c.sfx('iceBreak'); return; }
    }
    c.boom(i ? 'fire' : 'freeze').shake(L ? 0.32 : 0.2).stop(L ? 0.07 : 0.04); if (!L && K.G) K.G.buzz(c, 26); chips(c, i ? [SH.f, SH.fy] : [SH.i, SH.iw], 5); c.light(c.cx + (i ? 1.4 : -1.4) * c.shDir, c.cy, 32, i ? SH.f : SH.i, 0.6, 0.4);
  }
}); });

// ───────── 이이다 ─────────
// 8.9.48 에 다시 그렸다: 흰 출발선과 두 가닥 길을 땅에 긋고, 종아리의 배기구가 푸른 불을 뿜고, 갑옷 다리가 길을 꿰뚫고 돌려 찬다. 지나간 길에서는 푸른 불의 벽이 차례로 솟았다가 두 줄 자국으로 오래 식는다.
var II = { b: '#4aa0ff', d: '#1c3c7a', w: '#f8fbff', s: '#c8d4e4', k: '#1a2234', y: '#ffd24a' }, IIF = ['#1f5cff', '#3fa4ff', '#dff4ff'], IIB = ['#0f3fe0', '#2f86ff', '#8fd4ff'], IIH = ['#ff4a14', '#ff9a2c', '#fff2c0'];
// 갑옷을 입은 다리 (160×64, 발바닥이 오른쪽). 무릎에서 발끝까지: 짙은 옷 → 무릎 덮개 → 은빛 정강이 → 장화. 종아리 뒤에 배기구 셋
function iiLeg() {
  return bake('ii_leg', 160, 64, function (q) { var i, st = [0, '#ffffff', 0.3, '#eef3fa', 0.58, '#b9c6d8', 0.82, '#66788f', 1, '#2b374b'];
    function shape(P, fill, lw) { q.beginPath(); q.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 4) q.quadraticCurveTo(P[i], P[i + 1], P[i + 2], P[i + 3]); q.closePath(); if (lw) { q.strokeStyle = '#0d1422'; q.lineWidth = lw; q.stroke(); } q.fillStyle = fill; q.fill(); }
    shape([2, 24, 24, 15, 52, 17, 56, 32, 50, 47, 22, 50, 2, 42], grad(q, 0, 16, 0, 50, [0, '#4d6290', 0.45, '#263555', 1, '#0e1526']), 3);      // 허벅지
    for (i = 0; i < 3; i++) { q.save(); q.translate(72 + i * 13, 45); q.rotate(2.55); q.fillStyle = '#0d1422'; q.fillRect(-2, -6, 20, 12); q.fillStyle = grad(q, 0, -5, 0, 5, [0, '#f4f8ff', 0.4, '#a9b7ca', 1, '#3b475c']); q.fillRect(-2, -4.6, 18.4, 9.2); q.fillStyle = '#0a101c'; q.beginPath(); q.ellipse(16.5, 0, 2.6, 4.8, 0, 0, 7); q.fill(); q.fillStyle = '#7fd0ff'; q.beginPath(); q.ellipse(16.8, 0, 1.6, 3.4, 0, 0, 7); q.fill(); q.restore(); }      // 배기구
    shape([58, 20, 84, 13, 112, 22, 124, 24, 126, 32, 124, 42, 104, 44, 84, 53, 58, 46, 52, 33, 58, 20], grad(q, 0, 15, 0, 51, st), 3);      // 정강이
    shape([62, 24, 86, 17, 114, 26, 86, 22, 64, 29, 61, 27, 62, 24], '#ffffff');
    q.strokeStyle = '#5b6b84'; q.lineWidth = 1; q.beginPath(); q.moveTo(70, 19); q.quadraticCurveTo(65, 32, 70, 48); q.moveTo(103, 21.5); q.quadraticCurveTo(99, 32, 103, 44); q.stroke();
    shape([72, 31, 88, 27, 101, 32, 88, 38, 72, 36, 70, 34, 72, 31], grad(q, 72, 0, 101, 0, [0, '#123a8e', 0.5, '#3d8dff', 1, '#123a8e']));      // 푸른 줄
    shape([46, 22, 54, 13, 64, 19, 69, 33, 64, 47, 54, 52, 46, 44, 42, 33, 46, 22], grad(q, 0, 14, 0, 51, st), 2.6); shape([51, 24, 57, 19, 62, 25, 57, 30, 51, 31, 49, 28, 51, 24], '#ffffffc0');      // 무릎 덮개
    shape([120, 25, 130, 24, 133, 14, 136, 1, 146, 2, 154, 5, 152, 26, 151, 46, 144, 49, 132, 50, 120, 42, 117, 33, 120, 25], grad(q, 122, 0, 153, 20, [0, '#8a9ab2', 0.35, '#f6f9ff', 0.75, '#dde6f2', 1, '#7787a0']), 3);      // 장화
    shape([147, 4, 156, 6, 155, 26, 153, 47, 147, 49, 149, 26, 147, 4], grad(q, 0, 4, 0, 48, [0, '#5db4ff', 0.5, '#1f62d8', 1, '#102e6e']), 1.6); });      // 밑창
}
// 배기구의 불줄기 (150×40, 뿌리가 오른쪽). 겹겹이 가늘어지며 끝이 풀린다
function iiJet(cols, key) { return bake('ii_jet' + key, 150, 40, function (q) { var L, s; q.globalCompositeOperation = 'lighter'; for (L = 0; L < 3; L++) for (s = 0; s < 5; s++) { var h = [18, 11, 5][L] * (1 - s * 0.14), l = [146, 112, 70][L] * (1 - s * 0.07); q.fillStyle = grad(q, 150, 0, 150 - l, 0, [0, cols[L] + '60', 0.3, cols[L] + '55', 0.75, cols[L] + '20', 1, cols[L] + '00']); q.beginPath(); q.moveTo(150, 20 - h * 0.55); q.bezierCurveTo(132, 20 - h * 1.2, 150 - l * 0.45, 20 - h * 0.8, 150 - l, 20); q.bezierCurveTo(150 - l * 0.45, 20 + h * 0.8, 132, 20 + h * 1.2, 150, 20 + h * 0.55); q.closePath(); q.fill(); } for (s = 0; s < 4; s++) { q.fillStyle = '#ffffff66'; q.beginPath(); q.ellipse(134 - s * 17, 20, 6 - s, 3.2 - s * 0.6, 0, 0, 7); q.fill(); } }); }
function iiJets(g, x, y, len, w, t, hot, a) { var c = iiJet(hot ? IIH : IIF, hot ? 'h' : 'b'), k = 1 + 0.12 * sin(t * 61) + 0.07 * sin(t * 97), A = g.globalAlpha; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * a; stamp(g, c, x - len * k, y - w / 2, len * k, w); g.restore(); }
// 땅 (유닛 뒤): 출발선과 두 가닥 길 → 달린 뒤에는 그 두 줄이 푸르게 달아올랐다가 4초에 걸쳐 식는다. 불의 벽도 여기서 선다 (적의 뒤에 서므로 적을 가리지 않는다)
X.kind('ii_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 1.1) / 1.1), t = V.calmN ? 0 : time, Lr = p.len * 16 + 12, k = X.ease(u01(el / 0.3)), b = el - p.hit, r1 = el - p.run, hot = b < 0 ? 0 : 1 - u01(b / 3.4), rows = p.two ? [-15, 15] : [0], i, s, ca = cos(p.a), sa = sin(p.a); if (!B) return;
  function pt(d, o) { return [x + ca * d - sa * o, y + 5 + sa * d + ca * o]; }
  for (i = 0; i <= 6; i++) { var c0 = pt(Lr * k * i / 6, 0); B.soft(g, c0[0], c0[1], p.two ? 34 : 24, '#060a16', 0.34 * fade, 0.85); }
  frame(g, x, y + 5, p.a, function () { rows.forEach(function (o) { for (s = -1; s <= 1; s += 2) { var oy = o + s * 9, c = u01(1 - r1 * 1.4);
      if (r1 < 0.8) { g.globalAlpha = fade * 0.9 * c; g.fillStyle = '#ffffff'; g.fillRect(6, oy - 0.9, Lr * k, 1.8); B.glow(g, 6 + Lr * k, oy, 9, II.b, (1 - u01(el / 0.45)) * 0.9); }
      if (b > -0.25) { var v = u01((b + 0.25) / 0.25); g.globalAlpha = fade; g.strokeStyle = '#0b0f1c'; g.lineWidth = 4.6; g.beginPath(); g.moveTo(6, oy); for (i = 1; i <= 8; i++) g.lineTo(6 + Lr * v * i / 8, oy + (hs(i, s + o) - 0.5) * 1.6); g.stroke(); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * (0.18 + 0.82 * hot); g.strokeStyle = II.b; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#e8f7ff'; g.globalAlpha = fade * hot * hot; g.lineWidth = 1.2; g.stroke(); g.restore(); } }
      if (r1 < 0.5) { g.globalAlpha = fade * 0.8 * u01(1 - r1 * 2); g.fillStyle = II.w; for (i = 0; i < 11; i++) if (i * 9 + 14 < Lr * k) g.fillRect(14 + i * 9, o - 0.6, 5, 1.2); for (i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#223250'; g.fillRect(2, o - 9 + i * 3, 4, 3); g.fillStyle = i % 2 ? '#223250' : '#ffffff'; g.fillRect(6, o - 9 + i * 3, 4, 3); } } });
    if (el > 0.12 && el < p.run - 0.3) for (i = 0; i < p.len; i++) for (s = -1; s <= 1; s += 2) { var z = u01((el - 0.14 - i * 0.03) / 0.3); if (z > 0 && z < 1) { g.globalAlpha = sin(PI * z); var yy = s * (44 - 26 * B.out(z)); g.strokeStyle = II.y; g.lineWidth = 2; g.beginPath(); g.moveTo(16 + i * 16 - 5, yy); g.lineTo(16 + i * 16, yy - s * 5); g.lineTo(16 + i * 16 + 5, yy); g.stroke(); } } });
  g.globalAlpha = 1; if (b < 0) return;
  for (i = 0; i < 6; i++) { var gp = pt(Lr * (i + 0.5) / 6, 0); B.glow(g, gp[0], gp[1], 30, II.b, 0.42 * hot * fade, 0.7); }
  for (i = 0; i < 5; i++) { var dk = pt(Lr * (i + 0.5) / 5, 0); B.soft(g, dk[0], dk[1] - 46, 44, '#03081c', 0.62 * (1 - u01((b - 0.35) / 0.9)) * u01(b / 0.1 - i * 0.2), 1.7); }
  var N = V.lite ? 7 : 12; rows.forEach(function (o, ri) { for (i = 0; i < N; i++) { var d = p.back && ri ? 1 - i / N : i / N, b2 = b - d * 0.22; if (b2 < 0) continue; var q = pt(8 + Lr * (i + 0.5) / N, o + (i % 2 ? 7 : -7)), up = B.out(b2 / 0.16), big = (1 - u01((b2 - 0.12) / 0.75)), h = up * ((118 + 60 * hs(i, 4)) * big * big + (17 + 15 * hs(i, 6)) * (1 - u01((b2 - 0.4) / 3))); tongue(g, q[0], q[1] + 3, 18 + 16 * big, h, t, i + ri * 20, IIB, fade * (0.55 + 0.45 * big)); } });
  if (!V.lite) { var m = pt(Lr / 2, 0); B.embers(g, m[0], m[1] + 6, Math.abs(ca) * Lr + 24, 70, t, 9, '#7cc4ff', 14, hot * fade); } } });
// 출발 준비: 종아리의 배기구가 부릉부릉 불을 토하고 뒤로 흙이 날린다
X.kind('ii_rev', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, k = el / p.dur, a = env(el, p.dur, 0.06, 0.06), t = V.calmN ? 0 : time, s, pu = 0.5 + 0.5 * Math.abs(sin(el * 15)), i; if (!B) return;
  B.glow(g, q[0], q[1] + 4, 26 + 16 * k, II.b, 0.6 * a, 0.5);
  frame(g, q[0], q[1] + 4, p.a, function () { g.globalAlpha = 1; for (s = -1; s <= 1; s++) iiJets(g, -3, s * 4, (16 + 40 * k) * pu + 10, 12 + 4 * k, t + s, 0, a * 0.95); });
  B.puff(g, q[0] - cos(p.a) * 20, q[1] + 8 - sin(p.a) * 20, (el * 3) % 1, 4, '#cfd8e6', 0.4 * a, { n: 6, r: 24, s: 9, rise: 10 });
  if (!V.lite) B.sparks(g, q[0] - cos(p.a) * 8, q[1] + 5 - sin(p.a) * 8, (el * 4) % 1, Math.floor(el * 4), '#9fd6ff', { n: 8, r: 26, up: 0.4 });
  for (i = 0; i < 2; i++) { var v = (el * 2.4 + i * 0.5) % 1; B.ring(g, q[0], q[1] + 6, 34 * (1 - v) + 4, II.b, v * 0.6 * a, { w: 1.4 }); } } });
// 날아 차기: 다리가 길을 꿰뚫는다. 돌아올 때는 배기구의 불이 주황으로 달아올라 있다
X.kind('ii_dash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = X.ease(u01(el / p.go)), a = 1 - u01((el - p.go - 0.05) * 6), Lr = p.len * 16 + 6, D = p.back ? Lr * (1 - q) : Lr * q, t = V.calmN ? 0 : time, i, ho = p.back, lr = min(1, q * 2.2); if (!B || a <= 0) return;
  frame(g, x, y - 3, p.back ? p.a + PI : p.a, function () { var X0 = p.back ? -D : D, fl = cos(p.back ? p.a + PI : p.a) < -0.1 ? -1 : 1; g.scale(1, fl); g.globalAlpha = a;
    B.streak(g, X0 - 190 * lr, 0, X0 + 20, 0, 15, ho ? '#ff7a24' : II.b, 0.5);
    for (i = 0; i < 9; i++) { var yy = (hs(i, 3) - 0.5) * 66, l = 50 + 90 * hs(i, 5), xx = X0 + 16 - 90 * hs(i, 7); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = i % 3 ? (ho ? '#ffb070' : '#8fd0ff') : '#ffffff'; g.globalAlpha = a * 0.7; lens(g, xx - l * lr, xx, 1.5); g.translate(0, yy); lens(g, xx - l * lr, xx, 1.5); g.fill(); g.restore(); }
    for (i = 2; i > 0; i--) { g.globalAlpha = a * 0.2 * (3 - i); stamp(g, iiLeg(), X0 - 104 - i * 17 * lr, -26, 124, 50); }
    g.globalAlpha = a; iiJets(g, X0 - 60, 17, 150 * lr + 24, 44, t, ho, 1); iiJets(g, X0 - 40, 15, 120 * lr + 18, 30, t + 1, ho, 1); stamp(g, iiLeg(), X0 - 104, -26, 124, 50);
    B.glow(g, X0 + 18, 0, 30, '#ffffff', 0.55 * a, 1.3); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = ho ? '#ffd9a8' : '#cdeaff'; for (i = 0; i < 3; i++) { g.globalAlpha = a * (0.9 - i * 0.28); g.lineWidth = 2.6 - i * 0.7; g.beginPath(); g.ellipse(X0 + 8 - i * 9, 0, 16 + i * 2, 30 + i * 8, 0, -1.25, 1.25); g.stroke(); } g.restore(); }); g.globalAlpha = 1; } });
// 돌려 차기: 다리가 한 바퀴 돌며 푸른 불의 호를 남긴다
X.kind('ii_kick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, u = B && B.out(u01(el / 0.26)), a = 1 - u01((el - 0.3) / (p.dur - 0.3)), t = V.calmN ? 0 : time, R = 47, d = p.dir || 1, a0 = p.a - d * 2.5, h = a0 + d * 4.9 * u, i, n = V.lite ? 9 : 16, cols = p.hot ? IIH : IIF; if (!B) return; y -= 2;
  B.glow(g, x, y, 62, cols[1], (p.out ? 0.14 : 0.3) * a); B.slash(g, x, y, p.a, R + 5, min(0.99, el / p.dur), cols[1], { arc: 4.6, w: p.out ? 0.24 : 0.42, dir: d, sq: 0.82, tail: 0.5, stay: 0.5 });
  for (i = 0; i < n; i++) { var z = i / (n - 1); if (z > u) break; var an = a0 + d * 4.9 * z, age = el - 0.26 * z * z, hh = 30 * (1 - u01(age / 0.5)) + 5; at(g, x + cos(an) * R, y + sin(an) * R * 0.82, an + PI / 2 + d * -0.7, 1, function () { tongue(g, 0, 6, 26, hh * 1.25, t, i, cols, a); }); }
  if (el < 0.34) for (i = 2; i >= 0; i--) { var an2 = h - d * i * 0.34 * (1 - u * 0.7); at(g, x, y, 0, [1, 0.82], function () { g.rotate(an2); g.scale(1, d); g.globalAlpha = (i ? 0.26 : 1) * (1 - u01((el - 0.24) / 0.1)); stamp(g, iiLeg(), -46, -20, 102, 41); }); }
  g.globalAlpha = 1; B.hit(g, x + cos(p.a) * (p.out || 30), y + sin(p.a) * (p.out || 30) * 0.86, p.out ? 17 : 24, u01(el / 0.42), cols[1], 6); if (!V.lite) B.sparks(g, x, y, u01(el / p.dur), 8, cols[2], { n: 18, r: 74, up: 0.3, len: 11, w: 1.6 }); } });
both(function (big) { K.reg('iida', big, { motion: big ? '두 줄을 세워 갔다가 돌아오기' : '줄을 세우고 엔진으로 꿰뚫기',
  cast: function (c) { open(c).dim(c.Z + 2).castPose(II.b).sfx('shout'); if (K.G) K.G.buzz(c, 16); var o = { x: c.o[0], y: c.o[1], a: c.a0, len: 5 }, two = big; function ox(k) { for (var i in o) k[i] = o[i]; return k; }
    c.fx('ii_lane', ox({ two: two, run: c.T[1] - 0.2, hit: c.Z, back: big, dur: c.Z + 4.6 })); c.fx('ii_rev', { x: c.ux, y: c.uy, a: c.a0, lx: c.ux, ly: c.uy, tid: c.u.id, dur: c.T[1] - 0.2 }); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '줄을 서!', dur: 0.8, s: c.s, c: ['#1c3c7a', '#ffffff', '#1c3c7a'] });
    c.at(c.T[0] + 0.1, function () { c.sfx('charge'); }); c.at(c.T[1] - 0.2, function () { c.fx('ii_dash', ox({ go: 0.22, dur: 0.44 })); c.wash('#0a2a70', 0.3, 0.5); }); if (big) c.at(c.T[2] - 0.2, function () { c.fx('ii_dash', ox({ back: 1, go: 0.22, dur: 0.44 })); c.sfx('charge'); c.wash('#702a0a', 0.24, 0.4); }); },
  beat: function (c, i, L) { if (!i) { c.boom('press').shake(0.16).stop(0.02); if (K.G) K.G.buzz(c, 22); chips(c, [II.y, II.w], 3); return; }
    c.boom(L ? 'kick' : 'swoosh').shake(L ? 0.42 : 0.28).stop(L ? 0.09 : 0.05).streak(8, c.a0, II.b, 0.35, 0.4); if (K.G) K.G.buzz(c, L ? [80, 40, 150] : [40, 30, 60]); var ex = c.o[0] + cos(c.a0) * 5, ey = c.o[1] + sin(c.a0) * 5;
    if (L) { c.boom('quakeHit').flash(II.w, 0.1).wash('#0b3aa0', 0.36, 0.9); c.fx('ii_kick', big ? { x: c.o[0], y: c.o[1], a: c.a0, hot: 1, dir: -1, out: -34, dur: 0.75 } : { x: ex, y: ey, a: c.a0, dur: 0.75 }); if (big) c.fx('ii_kick', { x: ex, y: ey, a: c.a0 + PI, out: -34, dur: 0.8 }); c.light(c.cx, c.cy, 60, II.b, 0.8, 0.6); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.16); }); }
    chips(c, [II.b, II.w, II.y], L ? 6 : 4); } }); });

// ───────── 츠유 ─────────
var TS = { t: '#ff9ab4', td: '#a83a5c', tl: '#ffd8e2', g: '#6fc85a', d: '#2c5a34', w: '#9fdcff', wl: '#f0fbff' };
// 8.9.48 에 다시 그렸다: 매끈하게 젖은 혀가 적을 감은 물덩이를 철퇴처럼 돌리고, 맞부딪치는 순간 물기둥이 왕관처럼 솟는다. 발밑은 연꽃과 연잎이 뜬 넓은 연못이 되어 오래 남는다
function tsBall() { return bake('ts_ball', 60, 60, function (q) { q.fillStyle = '#0c2c48'; q.beginPath(); q.arc(30, 30, 29, 0, 7); q.fill(); var gr = q.createRadialGradient(22, 18, 2, 30, 30, 28); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, '#bfeaff'); gr.addColorStop(0.7, '#4aa8e8'); gr.addColorStop(1, '#1c5a9a'); q.fillStyle = gr; q.beginPath(); q.arc(30, 30, 27, 0, 7); q.fill(); q.fillStyle = '#1c1838c0'; q.beginPath(); q.moveTo(20, 46); q.quadraticCurveTo(16, 20, 30, 12); q.quadraticCurveTo(44, 20, 40, 46); q.fill(); q.fillStyle = '#ffe07a'; q.beginPath(); q.arc(26, 27, 2, 0, 7); q.arc(34, 27, 2, 0, 7); q.fill(); [14, 27, 40].forEach(function (y, i) { [['#8a2448', 9], ['#ff8aa8', 6.6], ['#ffd8e2', 1.8]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(3, y + 6 - (k > 1 ? 2 : 0)); q.quadraticCurveTo(30, y + 15 - (k > 1 ? 2 : 0), 57, y + 2 - (k > 1 ? 2 : 0)); q.stroke(); }); }); q.fillStyle = '#ffffffc0'; q.beginPath(); q.ellipse(18, 13, 6, 3, -0.7, 0, 7); q.fill(); }); }
X.kind('ts_swing', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, x = q[0], y = q[1] - 10, a = env(el, p.dur, 0.06, 0.14), i, k, n = p.two ? 2 : 1, T = p.at, sp = u01((el - T[0] + 0.2) / (T[T.length - 1] - T[0] + 0.2)), z0 = p.a0 + sp * PI * 2 * p.turns, fly = u01((el - T[T.length - 1]) * 5); if (!B) return; for (k = 0; k < n; k++) { var dr = k ? -1 : 1, z = k ? -z0 + PI : z0, R = (el < T[0] - 0.2 ? 62 * out(el / max(0.05, T[0] - 0.2)) : 62) + 40 * fly, P = []; for (i = 0; i <= 20; i++) { var t = i / 20, zz = z - dr * 1.2 * (1 - t) * (sp > 0 && sp < 1 ? 1 : 0.2); P.push([x + cos(zz) * R * t, y + sin(zz) * R * 0.66 * t]); } if (sp > 0 && !fly) { for (i = 1; i < 15; i++) { var w = z - dr * i * 0.13; B.glow(g, x + cos(w) * R, y + sin(w) * R * 0.66, 22 - i, i % 2 ? '#8ad8ff' : '#ffffff', a * 0.6 * (1 - i / 15)); } B.slash(g, x, y, z - dr * 0.9, R + 8, 0.45, '#8ad8ff', { arc: 1.8, w: 0.28, sq: 0.66, dir: dr, stay: 0.5 }); } [['#6a1434', 9.4], ['#d84a78', 7.6], ['#ff9ab4', 5.2], ['#ffe4ec', 1.5]].forEach(function (C, j) { g.globalAlpha = a * (1 - fly * 0.7); g.fillStyle = C[0]; band(g, P.map(function (c) { return [c[0], c[1] - (j > 2 ? 1.8 : 0)]; }), function (v) { return C[1] * (1 - 0.35 * v); }); }); var E = P[20]; B.glow(g, E[0], E[1], 38, TS.w, 0.7 * a); at(g, E[0], E[1], sp * 9, 1, function () { g.globalAlpha = a; stamp(g, tsBall(), -21, -21, 42, 42); }); if (!V.lite) B.sparks(g, E[0], E[1], (el * 5) % 1, Math.floor(el * 5) + k, '#dff6ff', { n: 9, r: 40, up: 0.4, len: 8 }); } g.globalAlpha = 1; } });
X.kind('ts_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.3, 0.5), i, t = V.calmN ? 0.2 : el, cl = Q.b.cloud; if (!B) return; if (cl) { B.soft(g, x, y - 118, 170, '#12243c', 0.8 * a, 0.3); for (i = 0; i < 12; i++) { var r = 20 + 10 * hs(i, 3); g.globalAlpha = a * 0.9; stamp(g, cl(i & 3), x - 124 + i * 22 - r, y - 148 + 10 * hs(i, 4), r * 2, r * 1.75); } } g.lineCap = 'round'; for (i = 0; i < (p.lean ? 20 : 64); i++) { var v = (t * 2.2 + hs(i, 3)) % 1, Y1 = y + (hs(i, 7) - 0.5) * 110, X0 = x + (hs(i, 5) - 0.5) * 230 - 24 * v, Y0 = Y1 - 130 * (1 - v); g.globalAlpha = a * 0.65; g.strokeStyle = i % 3 ? '#9fdcff' : '#ffffff'; g.lineWidth = 1 + 0.7 * hs(i, 8); g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0 + 3, Y0 - 17); g.stroke(); if (v > 0.88) { g.beginPath(); g.ellipse(X0, Y1, (v - 0.88) * 76, (v - 0.88) * 32, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1; } });
function tsPad(n) { return bake('ts_padart' + n, 90, 62, function (q) { var i, z0 = 0.5 + n * 1.7; q.translate(45, 31); q.scale(1, 0.64); function P(r, c) { q.fillStyle = c; q.beginPath(); q.arc(0, 0, r, z0 + 0.22, z0 + PI * 2 - 0.22); q.lineTo(0, 0); q.fill(); } q.translate(0, 4); P(43, '#06281c'); q.translate(0, -4); P(43, '#1c5a2c'); var gr = q.createRadialGradient(-10, -14, 4, 0, 0, 42); gr.addColorStop(0, '#c8f49a'); gr.addColorStop(0.5, '#6fc85a'); gr.addColorStop(1, '#3a8a3c'); P(40.4, gr); q.strokeStyle = '#2c6a30'; q.lineWidth = 1.5; for (i = 0; i < 11; i++) { var z = z0 + 0.45 + i * 0.54; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(z) * 36, sin(z) * 36); q.stroke(); } q.fillStyle = '#ffffff60'; q.beginPath(); q.ellipse(-16, -20, 12, 4, -0.7, 0, 7); q.fill(); }); }
function tsLotus() { return bake('ts_lotus', 60, 46, function (q) { var i, k; [[27, '#8a2450', '#ff9ac0', '#ffe0ec', 9, 30], [20, '#8a2450', '#ffb8d4', '#fff4f8', 7, 30], [13, '#8a2450', '#ffd8e6', '#ffffff', 5, 29]].forEach(function (L2) { for (i = 0; i < L2[4]; i++) { k = (i - (L2[4] - 1) / 2) * 2.7 / L2[4]; q.save(); q.translate(30, L2[5] + 6); q.rotate(k); [[1.2, L2[1]], [0, null]].forEach(function (m) { q.fillStyle = m[1] || grad(q, 0, 0, 0, -L2[0], [0, L2[2], 1, L2[3]]); q.beginPath(); q.moveTo(0, 2 + m[0]); q.quadraticCurveTo(-7 - m[0], -L2[0] * 0.5, 0, -L2[0] - m[0]); q.quadraticCurveTo(7 + m[0], -L2[0] * 0.5, 0, 2 + m[0]); q.fill(); }); q.restore(); } }); q.fillStyle = '#ffd24a'; q.beginPath(); q.ellipse(30, 29, 6, 4, 0, 0, 7); q.fill(); q.fillStyle = '#fff2b0'; q.beginPath(); q.ellipse(29, 28, 3, 1.6, 0, 0, 7); q.fill(); }); }
X.kind('ts_pad', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.2, 0.4), B = K.G, k; if (!B) return; k = B.back(u01(el * 3)); g.globalAlpha = a; stamp(g, tsPad(0), x - 33 * k, y + 8 - 22 * k, 66 * k, 45 * k); g.globalAlpha = 1; } });
// 발밑이 연못이 된다 (바닥): 깊고 맑은 물에 물결이 번지고 연잎과 연꽃이 흔들린다. 끝나는 순간 물기둥이 둘레로 솟는다
X.kind('ts_pond', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k, R = 88, i, t = V.calmN ? 0 : time, b = el - p.hit; if (!B) return; k = B.out(u01(el / 0.4)); y += 6; B.soft(g, x, y, R * 1.3, '#04141c', 0.6 * a, 0.62); [['#d8c89a', 3], ['#1c6a8a', 0], ['#2a9ac8', -5], ['#5ac4e8', -18]].forEach(function (C, n) { g.globalAlpha = a * (n > 2 ? 0.55 : 1); g.fillStyle = n === 1 ? grad(g, 0, y - 50, 0, y + 50, [0, '#0c3a5a', 1, '#1c7aa0']) : C[0]; g.beginPath(); for (i = 0; i <= 70; i++) { var z = i / 70 * PI * 2, m = (R + C[1]) * k * (0.93 + 0.05 * sin(z * 5 + 1) + 0.03 * sin(z * 9 + t * 1.2)); g.lineTo(x + cos(z) * m, y + (n > 2 ? -3 : 0) + sin(z) * m * 0.6); } g.fill(); }); for (i = 0; i < 5; i++) { var rq = (t * 0.35 + i / 5) % 1; B.ring(g, x, y, R * (0.1 + 0.85 * rq) * k, '#e4f8ff', (1 - rq) * 0.6 * a, { w: 1.8, sq: 0.6, core: false }); } p.at.forEach(function (T) { var bq = u01((el - T) / 0.6); if (bq > 0 && bq < 1) B.ring(g, x, y, R * (0.2 + 0.9 * bq), '#ffffff', (1 - bq) * a, { w: 6 * (1 - bq) + 0.4, sq: 0.6 }); }); for (i = 0; i < 9; i++) { var v = (t * 0.5 + hs(i, 4)) % 1; B.glow(g, x + (hs(i, 5) - 0.5) * R * 1.5, y + (hs(i, 6) - 0.5) * R * 0.8, 10, '#ffffff', 0.5 * sin(PI * v) * a, 0.3); } var A = []; for (i = 0; i < 11; i++) { var an = i * 2.4 + 0.4, rr = R * (0.55 + 0.34 * hs(i, 7)) * k; A.push([x + cos(an) * rr, y + sin(an) * rr * 0.6 + 1.6 * sin(t * 2 + i), i]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (c) { var i = c[2], s = 15 + 9 * hs(i, 3), ro = 0.05 * sin(t * 1.6 + i); g.globalAlpha = a; at(g, c[0], c[1], ro, 1, function () { stamp(g, tsPad(i % 3), -s, -s * 0.69, s * 2, s * 1.38); if (i % 3 === 1) stamp(g, tsLotus(), -14, -20, 28, 21.5); }); }); g.globalAlpha = 1; if (b > 0) for (i = 0; i < 6; i++) { var sq = (b - 0.5 - i * 0.4) / 0.6; if (sq > 0 && sq < 1) B.splash(g, x + (hs(i, 7) - 0.5) * R * 1.3, y + (hs(i, 9) - 0.5) * R * 0.6, 17, sq, i + 3, TS.wl, 0.9 * a); } } });
// 맞부딪치는 순간: 물기둥이 왕관처럼 둘러 솟았다 떨어진다
X.kind('ts_crown', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, h = sin(PI * u01(el / 0.95)), R = 50 + 26 * u01(el / 0.95), A = [], n = V.lite ? 10 : 18; if (!B) return; B.hit(g, x, y, 66, el / 0.4, '#8ad8ff', 3); [0, 0.12].forEach(function (d, j) { var q = (el - d) / 0.7; if (q > 0 && q < 1) B.ring(g, x, y + 6, 18 + 110 * B.out(q), j ? '#8ad8ff' : '#ffffff', 1 - q, { w: 8 * (1 - q) + 0.5, sq: 0.6 }); }); [false, true].forEach(function (fr) { Q.b.crown(g, x, y + 7, R, 112 * h * (fr ? 0.62 : 1), 13, ['#1c6aa8', '#4ab4ec', '#f0fbff'], 1 - u01((el - 0.7) / 0.3), fr); }); g.globalAlpha = 1; if (!V.lite) B.sparks(g, x, y - 4, el / 0.9, 6, '#ffffff', { n: 30, r: 104, up: 1.1, len: 9 }); } });
both(function (big) { K.reg('tsuyu', big, { motion: big ? '빗속에 숨어 적 둘을 맞부딪치기' : '혀로 감아 철퇴처럼 돌리기',
  cast: function (c) { open(c).dim(c.Z + 0.5).castPose(TS.g).pose('sink', 0.4, 5).sfx('swoosh'); c.fx('ts_pond', { x: c.ux, y: c.uy, at: c.T, hit: c.Z, dur: c.Z + 4.4 }); if (K.G) K.G.buzz(c, 16); var T = near(c, c.ux, c.uy, 2, 1)[0], a0 = T ? Math.atan2(T[1] - c.uy, T[0] - c.ux) : 0; c.fx('ts_pad', { x: c.ux, y: c.uy, dur: c.Z + 0.6 }); if (big) { c.fx('ts_rain', { x: c.ux, y: c.uy, lean: c.lite, dur: c.Z + 0.8 }); c.wash('#2c4a5a', 0.08, 2); } c.fx('ts_swing', on({ id: c.u.id, x: c.ux, y: c.uy }, { a0: a0, at: c.T, two: big, turns: big ? 3 : 2, dur: c.Z + 0.3 })); },
  beat: function (c, i, L) { c.boom(L ? 'water' : 'hit').shake(L ? 0.32 : 0.17).stop(L ? 0.06 : 0.03).light(c.ux, c.uy, 40, TS.w, 0.5, 0.25); if (K.G) K.G.buzz(c, L ? [80, 40, 150] : 26); chips(c, [TS.w, TS.wl, TS.g], 5); if (L) { [0.45, 0.8, 1.1].forEach(function (d) { c.at(d, function (c2) { if (!c2.calm) c2.sfx('mar_splash'); }); }); c.flash(TS.wl, 0.06); c.fx('ts_crown', { x: c.ux, y: c.uy, dur: 1 }); c.wash('#0c4a6a', 0.26, 0.9); c.sfx('mar_splash'); } } }); });

// ───────── 리커버리 걸 ─────────
var RG = { p: '#ff7aa8', d: '#a83a68', w: '#fff6ee', y: '#ffd98a', s: '#e8eef6', g: '#8fe0b8' };
// 8.9.48 에 다시 그렸다: 한 땀씩 꿰맨 조각 이불이 땅에 펼쳐지고, 주사기 지팡이가 콩콩 뛰어 다친 차례로 찾아간다. 쪽 하고 남는 반들반들한 입술 자국, 끝에는 하늘에서 사탕이 쏟아진다
function rgLips() { return bake('rg_lips', 92, 60, function (q) { function top(m) { q.moveTo(46 - 42 * m, 29); q.bezierCurveTo(46 - 30 * m, 29 - 14 * m, 46 - 16 * m, 29 - 26 * m, 46 - 8 * m, 29 - 23 * m); q.quadraticCurveTo(46, 29 - 19 * m, 46, 29 - 19 * m); q.quadraticCurveTo(46, 29 - 19 * m, 46 + 8 * m, 29 - 23 * m); q.bezierCurveTo(46 + 16 * m, 29 - 26 * m, 46 + 30 * m, 29 - 14 * m, 46 + 42 * m, 29); } function bot(m) { q.bezierCurveTo(46 + 30 * m, 29 + 20 * m, 46 + 16 * m, 29 + 27 * m, 46, 29 + 27 * m); q.bezierCurveTo(46 - 16 * m, 29 + 27 * m, 46 - 30 * m, 29 + 20 * m, 46 - 42 * m, 29); } q.beginPath(); top(1.04); bot(1.04); q.fillStyle = '#7a0f3c'; q.fill(); q.beginPath(); top(0.97); bot(0.97); q.fillStyle = grad(q, 0, 4, 0, 56, [0, '#ff9ac0', 0.3, '#f5487e', 0.5, '#d42a62', 0.55, '#ff5f92', 0.8, '#f0427a', 1, '#a81a50']); q.fill(); q.strokeStyle = '#7a0f3c'; q.lineWidth = 2; q.beginPath(); q.moveTo(5, 29); q.quadraticCurveTo(28, 25, 46, 29.6); q.quadraticCurveTo(64, 25, 87, 29); q.stroke(); q.fillStyle = '#ffffffc0'; q.beginPath(); q.ellipse(38, 42, 11, 3.2, 0.1, 0, 7); q.fill(); q.beginPath(); q.ellipse(33, 14.6, 5, 2, -0.5, 0, 7); q.fill(); q.beginPath(); q.ellipse(57, 13.6, 4, 1.6, 0.4, 0, 7); q.fill(); }); }
function rgCane() { return bake('rg_cane', 40, 96, function (q) { q.fillStyle = '#3a2a48'; q.fillRect(9, 20, 22, 48); q.fillStyle = grad(q, 10, 0, 30, 0, [0, '#ffffff', 0.25, '#dff8ec', 0.55, '#a8ecca', 1, '#58a888']); q.fillRect(10.6, 21.6, 18.8, 44.8); q.fillStyle = grad(q, 10, 0, 30, 0, [0, '#ffc0dc', 0.4, '#ff7ab0', 1, '#c83a78']); q.fillRect(10.6, 40, 18.8, 26.4); q.fillStyle = '#ffffffb0'; q.fillRect(13, 24, 2.6, 40); q.fillStyle = '#3a2a48'; for (var i = 0; i < 6; i++) q.fillRect(22, 26 + i * 6.4, i % 2 ? 5 : 8, 1.1); q.fillRect(13, 68, 14, 7); q.fillRect(18.6, 75, 2.8, 20); q.fillStyle = '#dfe8f2'; q.fillRect(14.4, 69, 11.2, 5); q.fillRect(19.4, 75, 1.2, 19); q.fillStyle = '#3a2a48'; q.fillRect(5, 15, 30, 6.4); q.fillRect(16, 4, 8, 12); q.fillRect(8, 0, 24, 6); q.fillStyle = '#dfe8f2'; q.fillRect(6.4, 16.4, 27.2, 3.6); q.fillRect(17.4, 5, 5.2, 11); q.fillStyle = '#ff8ab4'; q.fillRect(9.4, 1.2, 21.2, 3.6); }); }
function rgHeart(q, s, c) { q.fillStyle = c; q.beginPath(); q.moveTo(0, s * 0.9); q.bezierCurveTo(-s * 1.2, s * 0.1, -s * 0.9, -s, 0, -s * 0.4); q.bezierCurveTo(s * 0.9, -s, s * 1.2, s * 0.1, 0, s * 0.9); q.fill(); }
// 조각 이불 (200×200): 마름모 조각마다 무늬와 빛깔이 다르고, 둘레는 물결 프릴
function rgQuilt() { return bake('rg_quilt', 200, 200, function (q) { var i, j, n = 0, C = ['#ffb4cc', '#fff0dc', '#b8ecd0', '#ffd98a', '#c8b8f0', '#ff8ab4']; q.translate(100, 100); q.beginPath(); for (i = 0; i <= 96; i++) { var z = i / 96 * PI * 2, r = 94 + 4 * sin(z * 24); q.lineTo(cos(z) * r, sin(z) * r); } q.fillStyle = '#7a3a5a'; q.fill(); q.beginPath(); for (i = 0; i <= 96; i++) { z = i / 96 * PI * 2; r = 91 + 4 * sin(z * 24); q.lineTo(cos(z) * r, sin(z) * r); } q.fillStyle = '#fff4ec'; q.fill(); q.save(); q.beginPath(); q.arc(0, 0, 82, 0, 7); q.fillStyle = '#c86a8e'; q.fill(); q.beginPath(); q.arc(0, 0, 80, 0, 7); q.clip(); q.rotate(PI / 4); for (j = -4; j < 4; j++) for (i = -4; i < 4; i++) { var x = i * 27, y = j * 27, c = C[(i * 2 + j * 3 + 40) % 6]; q.fillStyle = c; q.fillRect(x + 0.6, y + 0.6, 25.8, 25.8); q.fillStyle = '#ffffff40'; q.fillRect(x + 0.6, y + 0.6, 25.8, 7); q.fillStyle = '#7a3a5a22'; q.fillRect(x + 0.6, y + 19, 25.8, 7.4); n = (i * 5 + j * 7 + 90) % 4; q.save(); q.translate(x + 13.5, y + 13.5); q.rotate(-PI / 4); if (n === 0) rgHeart(q, 7, '#f0508a'); else if (n === 1) { q.fillStyle = '#ffffffc0'; for (var k = 0; k < 5; k++) { q.beginPath(); q.arc(cos(k * 1.57) * 6 * (k < 4), sin(k * 1.57) * 6 * (k < 4), 1.9, 0, 7); q.fill(); } } else if (n === 2) { q.fillStyle = '#4ab888'; q.fillRect(-2, -7, 4, 14); q.fillRect(-7, -2, 14, 4); } q.restore(); q.strokeStyle = '#a8506e'; q.lineWidth = 0.9; q.setLineDash([2.6, 2]); q.strokeRect(x + 3, y + 3, 21, 21); q.setLineDash([]); } q.restore(); q.strokeStyle = '#f0709a'; q.lineWidth = 1.4; q.setLineDash([4, 3]); q.beginPath(); q.arc(0, 0, 86, 0, 7); q.stroke(); q.setLineDash([]); }); }
X.kind('rg_quilt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.15, 1), t = V.calmN ? 0 : time, k = B && B.back(u01(el / 0.45)), R = (p.big ? 100 : 74) * k, b = el - p.hit, i; if (!B) return; y += 6; B.soft(g, x, y + 4, R * 1.2, '#2a1020', 0.5 * a, 0.62); at(g, x, y, 0, [1, 0.62], function () { g.rotate((1 - u01(el / 0.45)) * 1.4); g.globalAlpha = a * 0.94; stamp(g, rgQuilt(), -R, -R, R * 2, R * 2); }); B.glow(g, x, y, R * 1.05, '#ffb0cc', (0.22 + 0.06 * sin(t * 3)) * a, 0.62); if (b > 0 && b < 0.9) { var h = b / 0.9; B.ring(g, x, y, 14 + R * 1.3 * B.out(h), '#fff0f6', (1 - h) * (1 - h), { w: 6 * (1 - h) + 0.5, sq: 0.62 }); }
  for (i = 0; i < (V.lite ? 5 : 11); i++) { var v = (t * 0.3 + hs(i, 3)) % 1; at(g, x + (hs(i, 4) - 0.5) * R * 1.7 + 5 * sin(t * 2 + i), y + 10 - 78 * v, 0.3 * sin(t * 2 + i), 1, function () { g.globalAlpha = a * sin(PI * v) * 0.9; rgHeart(g, 3.6 + 2.4 * hs(i, 5), i % 2 ? '#ff7aa8' : '#ffd0e2'); }); } g.globalAlpha = 1; } });
X.kind('rg_visit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'rg_visit'), el = f * p.dur, B = K.G, i, a = u01(el * 5) * u01((p.dur - el) * 4); if (!st || !st.path || !B) return; var P = st.path, n = P.length - 1, k = min(n, 1 + Math.floor(max(0, el - 0.4) / 0.4)), A = P[max(0, k - 1)], C = P[k], q = X.ease(u01((el - 0.4 * k) / 0.26)); if (n < 1) { A = C = P[0]; q = 0; } function pos(v) { return [(A[0] + (C[0] - A[0]) * v) * 16 - 8, (A[1] + (C[1] - A[1]) * v) * 16 + 12 - 30 * Math.abs(sin(v * PI * 2))]; } var H = pos(q), la = q < 1 ? 0.22 * cos(q * PI * 4) : 0, sq = q >= 1 || q <= 0 ? 1 + 0.05 * sin(el * 20) : 1.08; for (i = 1; i < 6; i++) { var h = q - i * 0.07; if (h < 0) break; var z = pos(h); g.globalAlpha = a * (0.4 - i * 0.06); B.glow(g, z[0], z[1] - 20, 9, i % 2 ? RG.p : RG.g, 0.9); } g.globalAlpha = a; B.soft(g, H[0], (A[1] + (C[1] - A[1]) * q) * 16 + 13, 10, '#2a1020', 0.5, 0.4); at(g, H[0], H[1], la, [1 / sq, sq], function () { g.globalAlpha = a; stamp(g, rgCane(), -10, -48, 20, 48); }); g.globalAlpha = 1; } });
X.kind('rg_kiss_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, u = B && B.back(u01(f / 0.22)), a = 1 - u01((f - 0.65) * 2.8), i; if (!B) return; B.glow(g, x, y - 10, 40, '#ff7ab0', 0.6 * (1 - f)); at(g, x + 3, y - 15, -0.2, (2.1 - 1.1 * u01(f / 0.16)) * (0.6 + 0.4 * u), function () { g.globalAlpha = a * u01(f * 12); stamp(g, rgLips(), -18, -11.7, 36, 23.4); }); g.globalAlpha = 1; if (f > 0.14) { var h = (f - 0.14) / 0.86; B.ring(g, x, y - 13, 10 + 30 * B.out(h), '#ffd0e2', (1 - h) * (1 - h), { w: 3 * (1 - h) + 0.4, sq: 0.9 }); B.lines(g, x, y - 13, 18 + 12 * h, 32 + 20 * h, 10, 4, '#fff0f6', 1 - h, 0.9); for (i = 0; i < 7; i++) { var z = -PI / 2 + (i - 3) * 0.55, r = 14 + 34 * B.out(h); at(g, x + cos(z) * r, y - 14 + sin(z) * r - 10 * h, (i - 3) * 0.2, 1, function () { g.globalAlpha = 1 - h; rgHeart(g, 4.6 + 3 * hs(i, 3), i % 2 ? '#ff5a92' : '#ffb8d2'); }); } } B.pillar(g, x, y + 10, 8 * (1 - f), 80, '#8ff0c0', (1 - f) * 0.8); g.globalAlpha = 1; } });
function rgBedArt() { return bake('rg_bedart', 92, 60, function (q) { q.fillStyle = '#3a4458'; [[4, 4, 5, 50], [82, 18, 5, 36], [4, 36, 83, 5]].forEach(function (b) { q.fillRect(b[0], b[1], b[2], b[3]); }); q.fillStyle = '#dfe8f2'; [[5.4, 5.4, 2.2, 47], [83.4, 19.4, 2.2, 33], [6, 37, 79, 1.8]].forEach(function (b) { q.fillRect(b[0], b[1], b[2], b[3]); }); [10, 82].forEach(function (x) { q.fillStyle = '#3a4458'; q.beginPath(); q.arc(x - 3, 55, 4.4, 0, 7); q.fill(); q.fillStyle = '#9aa8b8'; q.beginPath(); q.arc(x - 3, 55, 2.2, 0, 7); q.fill(); }); q.fillStyle = '#3a4458'; q.fillRect(9, 22, 74, 15); q.fillStyle = grad(q, 0, 23, 0, 36, [0, '#ffffff', 1, '#d4dcea']); q.fillRect(10, 23, 72, 13); q.fillStyle = grad(q, 0, 21, 0, 38, [0, '#d8ffea', 0.4, '#8fe0b8', 1, '#4aa880']); q.beginPath(); q.moveTo(34, 22); q.quadraticCurveTo(58, 17, 83, 22); q.lineTo(84, 40); q.quadraticCurveTo(60, 44, 33, 39); q.fill(); q.fillStyle = '#ffffff'; q.fillRect(33, 21.6, 6, 18); q.fillStyle = '#3a4458'; q.beginPath(); q.ellipse(21, 20, 12, 7, 0, 0, 7); q.fill(); q.fillStyle = grad(q, 0, 13, 0, 27, [0, '#ffffff', 1, '#ccd6e6']); q.beginPath(); q.ellipse(21, 20, 10.8, 5.8, 0, 0, 7); q.fill(); }); }
X.kind('rg_bed', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.15), s = (1 - out(el * 5)) * 70; g.globalAlpha = a; if (K.G) K.G.shadow(g, q[0] - s, q[1] + 12, 24, 0.4); stamp(g, rgBedArt(), q[0] - s - 23, q[1] - 17, 46, 30); g.globalAlpha = 1; } });
// 보건실: 줄무늬 차양과 커튼이 달린 문이 열리고 안에서 따뜻한 빛이 쏟아진다 (유닛 뒤)
function rgRoom() { return bake('rg_room', 200, 170, function (q) { var i; q.fillStyle = '#3a3048'; q.fillRect(10, 46, 180, 124); q.fillStyle = grad(q, 10, 0, 190, 0, [0, '#fffaf0', 0.5, '#f4e8e0', 1, '#d8c4c8']); q.fillRect(13, 48, 174, 122); q.fillStyle = '#8fe0b8'; q.fillRect(13, 148, 174, 4); [26, 148].forEach(function (x) { q.fillStyle = '#3a3048'; q.fillRect(x - 2, 78, 30, 42); q.fillStyle = grad(q, 0, 80, 0, 118, [0, '#fff4c0', 1, '#ffd070']); q.fillRect(x, 80, 26, 38); q.fillStyle = '#3a3048'; q.fillRect(x + 12, 80, 2, 38); q.fillRect(x, 98, 26, 2); q.fillStyle = '#ffb4cc'; q.beginPath(); q.moveTo(x, 80); q.quadraticCurveTo(x + 3, 98, x + 1, 104); q.lineTo(x, 118); q.fill(); }); q.fillStyle = '#3a3048'; q.fillRect(66, 70, 68, 100); var gr = q.createRadialGradient(100, 130, 4, 100, 120, 60); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.6, '#ffe08a'); gr.addColorStop(1, '#f0a850'); q.fillStyle = gr; q.fillRect(69, 73, 62, 97); [[69, 1], [131, -1]].forEach(function (c) { for (i = 0; i < 3; i++) { q.fillStyle = i % 2 ? '#8fe0b8' : '#c8f6dc'; q.beginPath(); q.moveTo(c[0] + c[1] * i * 5, 73); q.quadraticCurveTo(c[0] + c[1] * (8 + i * 5), 110, c[0] + c[1] * (1 + i * 3), 136); q.lineTo(c[0] + c[1] * i * 3, 170); q.lineTo(c[0], 170); q.lineTo(c[0], 73); q.fill(); } }); q.fillStyle = '#3a3048'; q.beginPath(); q.moveTo(0, 62); q.lineTo(16, 30); q.lineTo(184, 30); q.lineTo(200, 62); q.fill(); for (i = 0; i < 12; i++) { q.fillStyle = i % 2 ? '#fff8f0' : '#ff8ab4'; q.beginPath(); q.moveTo(18 + i * 13.7, 32); q.lineTo(18 + (i + 1) * 13.7, 32); q.lineTo(3 + (i + 1) * 16.2, 56); q.arc(3 + (i + 0.5) * 16.2, 56, 8.1, 0, PI); q.fill(); } q.fillStyle = '#3a3048'; q.beginPath(); q.arc(100, 20, 20, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(100, 20, 17.6, 0, 7); q.fill(); q.save(); q.translate(100, 21); rgHeart(q, 12, '#f0508a'); q.fillStyle = '#ffffff'; q.fillRect(-1.6, -6, 3.2, 11); q.fillRect(-5.4, -2.2, 10.8, 3.2); q.restore(); }); }
X.kind('rg_tent', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, a = env(el, p.dur, 0.1, 0.8), up = B && B.back(u01(el / 0.34)), w = 150, h = w * 0.85; if (!B) return; y -= 6; B.glow(g, x, y - 40, 130, '#ffe0a0', 0.5 * a); at(g, x, y, 0, [0.85 + 0.15 * up, up], function () { g.globalAlpha = a; stamp(g, rgRoom(), -w / 2, -h, w, h); }); B.glow(g, x, y - 22, 46, '#fff0b0', 0.7 * a * u01((el - 0.3) * 3)); g.globalAlpha = 1; } });
// 사탕: 아군마다 포장지를 두른 사탕이 위에서 떨어져 톡 터지며 반짝인다
function rgCandy(n) { return bake('rg_candy' + n, 52, 30, function (q) { var C = [['#7a1038', '#ff5a92', '#ffd0e2'], ['#0f5a40', '#3fcf98', '#d4ffe8'], ['#8a5208', '#ffc03a', '#fff2c0']][n], s, i; for (s = -1; s <= 1; s += 2) { q.save(); q.translate(26, 15); q.scale(s, 1); q.fillStyle = C[0]; q.beginPath(); q.moveTo(9, 0); q.lineTo(25, -11); q.lineTo(22, 0); q.lineTo(25, 11); q.fill(); q.fillStyle = C[1]; q.beginPath(); q.moveTo(11, 0); q.lineTo(23, -8.4); q.lineTo(20.4, 0); q.lineTo(23, 8.4); q.fill(); q.fillStyle = C[2]; q.beginPath(); q.moveTo(12, 0); q.lineTo(22, -6); q.lineTo(19, -0.6); q.fill(); q.restore(); } q.fillStyle = C[0]; q.beginPath(); q.arc(26, 15, 12.6, 0, 7); q.fill(); var gr = q.createRadialGradient(22, 11, 1, 26, 15, 12); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, C[2]); gr.addColorStop(0.7, C[1]); gr.addColorStop(1, C[0]); q.fillStyle = gr; q.beginPath(); q.arc(26, 15, 11.2, 0, 7); q.fill(); q.strokeStyle = '#ffffff90'; q.lineWidth = 2.2; for (i = 0; i < 3; i++) { q.beginPath(); q.arc(26, 15, 7.4, i * 2.1, i * 2.1 + 0.9); q.stroke(); } }); }
X.kind('rg_sweets', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, n = V.lite ? 9 : p.big ? 24 : 15, i; if (!B) return; for (i = 0; i < n; i++) { var P = p.pts[i % p.pts.length], main = i < p.pts.length, T = main ? 0.03 * i : 0.08 + 0.6 * hs(i, 7), e = (el - T) / 0.34, px = P[0] * 16 + 8 + (main ? 0 : (hs(i, 3) - 0.5) * 80), py = P[1] * 16 - 2 + (main ? 0 : (hs(i, 4) - 0.5) * 44 + 12); if (e < 0) continue; if (e < 1) { at(g, px + 14 * (1 - e), py - 190 * (1 - e * e), e * 6 + i, 1, function () { stamp(g, rgCandy(i % 3), -11, -6.4, 22, 12.7); }); } else { var b = (e - 1) * 0.34; if (main) { if (b < 0.7) { B.hit(g, px, py, 20, b / 0.7, ['#ff7aa8', '#6fe8b4', '#ffd05a'][i % 3], i); B.sparks(g, px, py, b / 0.7, i, '#fff6e0', { n: 10, r: 32, up: 0.9, len: 5 }); } } else { var j = b < 0.5 ? Math.abs(sin(b * 12)) * 10 * (1 - b * 2) : 0; at(g, px, py - j, i * 1.3 + (b < 0.5 ? b * 5 : 2.5), 1, function () { g.globalAlpha = 1 - u01((el - p.dur + 0.8) / 0.8); stamp(g, rgCandy(i % 3), -8, -4.6, 16, 9.2); }); } } } g.globalAlpha = 1; } });
both(function (big) { K.reg('recoverygirl', big, { motion: big ? '보건실을 열고 침대에 눕히기' : '다친 차례로 찾아가 볼에 쪽',
  cast: function (c) { open(c).dim(c.Z + 1.4).castPose(RG.p).sfx('step').light(c.ux, c.uy, 34, RG.y, 0.5, 0.5); c.fx('rg_quilt', { x: c.ux, y: c.uy, big: big, hit: c.Z, dur: c.Z + 3.4 }); if (K.G) K.G.buzz(c, 14); if (big) c.fx('rg_tent', { x: c.ux, y: c.uy, dur: c.Z + 2.2 }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!i) { c.boom('heal').shake(0.08); var n = big ? 5 : 3; for (var k = 1; k <= n; k++) c.at(k * 0.4, function () { c.sfx('tap'); }); var best = null, lo = 2; for (var id in c.V.vu) { var w = c.V.vu[id]; if (w && w.u && !w.u.dead && w.u.side === c.u.side && w.u !== c.u && w.u.role !== 'summon') { var r = w.u.hp / w.u.mhp; if (r < lo) { lo = r; best = w; } } } if (best) c.fx('rg_kiss_go', { x: best.x, y: best.y, dur: 0.7 }); return; } c.sfx('buff').boom('heal').flash('#fff0f6', 0.07).wash('#8a2a58', 0.22, 0.9).shake(0.12); var sw = []; c.who(true, function (x, y) { sw.push([x, y]); c.light(x, y, 26, RG.p, 0.5, 0.6); }, 6); if (sw.length) c.fx('rg_sweets', { x: c.ux, y: c.uy, pts: sw, big: big, dur: 2.6 }); } }); });

// ───────── 엔데버 ─────────
var EN = { o: '#ff7a2a', d: '#a82a0c', y: '#ffd24a', w: '#fffbe2', k: '#3a120a' }, HEAT = [['#a82a0c', '#ff6a1c', '#ffb03a'], ['#c84a10', '#ffa02c', '#ffe06a'], ['#ff9a2a', '#ffe27a', '#ffffff']];
function heatOf(p, V) { var w = V.vu[p.tid]; return w; }
// 8.9.36 엔데버의 불을 다시 그렸다. 톱니 모양 대신 일렁이는 불의 혀(겹쳐 빛나는 띠)와 빛 덩이로.
// 불의 혀 여럿: 밑동 (x, y) 에서 위로. w 퍼짐 · h 높이 · cols = [붉은, 주황, 속빛]
function enTongues(g, x, y, w, h, t, n, cols, seed, a) { var i, j; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < n; i++) { var u = (i + 0.5) / n * 2 - 1, bx = x + u * w, hh = h * (1 - 0.55 * u * u) * (0.7 + 0.5 * hs(i, seed)) * (0.85 + 0.15 * sin(t * 11 + i * 2.3)), P = []; for (j = 0; j <= 5; j++) P.push([bx + sin(t * 8 + i * 1.9 + j * 1.1) * (0.6 + j * 0.9) - u * w * 0.3 * j / 5, y - hh * j / 5]);
    g.globalAlpha = a * 0.55; g.fillStyle = cols[0]; band(g, P, function (q) { return w * 0.42 * (1 - q) * (1 - q * 0.4) + 0.3; }); g.globalAlpha = a * 0.7; g.fillStyle = cols[1]; band(g, P, function (q) { return w * 0.27 * (1 - q) * (1 - q * 0.3) + 0.2; }); g.globalAlpha = a * 0.8; g.fillStyle = cols[2]; band(g, P.slice(0, 4), function (q) { return w * 0.12 * (1 - q); }); } g.restore(); }
// 불의 몸 (wForm): 발밑의 달아오른 자리와 몸을 감싼 불의 혀. 각성은 어깨에서 양옆으로 뻗는 불줄기가 더 붙는다
X.kind('en_blaze', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.25, 0.5), t = V.calmN ? 0.3 : time, w = V.vu[p.tid], u = w && w.u, big = u && u.sk2F ? u.sk2F.e.big : p.big, i, h; p.big = big; h = HEAT[el < 0.4 ? 1 : 2]; if (el > 2.2) h = HEAT[1]; var x = q[0], y = q[1] + 8, S = big ? 1.25 : 1; if (!B) return;
  g.save(); g.globalAlpha *= a; B.soft(g, x, y, 30 * S, '#1a0604', 0.45, 0.45); B.glow(g, x, y - 14, 44 * S, h[1], 0.4); B.pool(g, x, y - 2, 30 * S, h[1], 0.6); if (!V.lite) B.embers(g, x, y, 34 * S, 60 * S, t, 5, h[2], 8, 0.9); g.restore();
  enTongues(g, x, y, 17 * S, 42 * S, t, V.lite ? 4 : 6, HEAT[el < 0.4 || el > 2.2 ? 0 : 1], 3, a);
  if (big) [-1, 1].forEach(function (s) { for (i = 0; i < 3; i++) { var an = -0.5 - i * 0.3, len = (34 - i * 6) * (1 + 0.1 * sin(t * 9 + i)), P = [], j; for (j = 0; j <= 5; j++) P.push([x + s * (6 + cos(an) * len * j / 5), y - 22 + sin(an) * len * j / 5 + sin(t * 10 + j + i) * (0.4 + j * 0.5)]); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.6; g.fillStyle = h[0]; band(g, P, function (v) { return 4.4 * (1 - v) + 0.3; }); g.fillStyle = h[2]; g.globalAlpha = a * 0.7; band(g, P, function (v) { return 1.8 * (1 - v); }); g.restore(); } });
  g.globalAlpha = 1; } });
// 줄지어 뿜는 불길. h = 달아오른 단계 (0 붉은 · 1 주황 · 2 하양). 속 줄기의 빛과 그 둘레로 휘말리는 불덩이, 옆으로 떨어져 나가는 혀
X.kind('en_jet', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = out(el * 6), a = 1 - u01((el - p.dur + 0.18) * 5.5), h = HEAT[p.h], L = p.len * 16 * q, i, t = V.calmN ? 0.3 : el, B = K.G, n = V.lite ? 6 : 12; if (!B) return;
  frame(g, x, y - 4, p.a, function () { g.save(); g.globalAlpha = a;
    for (i = 0; i < n; i++) { var u = (i + ((t * 5) % 1)) / n, r = p.w * (0.5 + 0.9 * u) * (0.8 + 0.4 * hs(i, 3)); B.soft(g, 8 + L * u, sin(t * 14 + i * 1.7) * p.w * 0.35 * u, r, h[0], 0.5 * (1 - u * 0.5), 1); }
    for (i = 0; i < n; i++) { var u2 = (i + ((t * 7) % 1)) / n, r2 = p.w * (0.45 + 0.6 * u2); B.glow(g, 8 + L * u2, sin(t * 17 + i * 2.1) * p.w * 0.25 * u2, r2, i % 2 ? h[1] : h[0], p.h === 2 ? 0.22 : 0.45); }
    var PB = [], jb; for (jb = 0; jb <= 12; jb++) PB.push([8 + L * jb / 12, sin(t * 16 + jb * 0.9) * p.w * 0.12 * jb / 12]);      // 불길의 몸: 끝으로 갈수록 넓어지며 일렁인다
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * (p.h === 2 ? 0.3 : 0.5); g.fillStyle = h[0]; band(g, PB, function (v) { return p.w * (0.3 + 0.8 * v) * (1 + 0.16 * sin(t * 24 + v * 14)) * (1 - 0.5 * v * v * v); }); g.globalAlpha = a * (p.h === 2 ? 0.3 : 0.6); g.fillStyle = h[1]; band(g, PB, function (v) { return p.w * (0.2 + 0.5 * v) * (1 + 0.14 * sin(t * 28 + v * 17)) * (1 - 0.5 * v * v * v); }); g.restore();
    B.beam(g, 8, 0, 8 + L, 0, p.w * (p.h === 2 ? 0.1 : 0.16), h[2], p.h === 2 ? 0.85 : 0.6, t * 3); B.glow(g, 8 + L, 0, p.w * 1.5, h[1], 0.7); B.flare(g, 8 + L + 4, 0, p.w * 1.0, h[2], 0.9, t * 20);
    if (!V.lite) { for (i = 0; i < 7; i++) { var tu = (t * 3 + hs(i, 5)) % 1, bx = 14 + L * (0.15 + 0.8 * hs(i, 7)), sd = i % 2 ? 1 : -1, P = [], j; for (j = 0; j <= 4; j++) P.push([bx + j * 5 * (0.5 + tu), sd * (p.w * 0.4 + j * (2 + 5 * tu)) + sin(t * 12 + i + j) * 1.2]); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * (1 - tu) * 0.7; g.fillStyle = i % 3 ? h[1] : h[0]; band(g, P, function (v) { return p.w * 0.22 * (1 - v) + 0.2; }); g.restore(); } B.sparks(g, 8 + L, 0, (t * 4) % 1, Math.floor(t * 4) + p.h, h[2], { n: 9, r: 30, grav: 0, up: 0, len: 8 }); }
    g.restore(); }); g.globalAlpha = 1; } });
// 머리 위의 해 (각성): 흰 심과 겹 빛, 둘레에서 고리처럼 솟았다 돌아오는 홍염
X.kind('en_sun', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.4, 0.25), i, j, t = V.calmN ? 0 : el, r = 15 + 9 * u01(el / p.dur), Y = y - 58; if (!B) return;
  B.glow(g, x, Y, r * 3.6, EN.o, 0.5 * a); B.glow(g, x, Y, r * 2, EN.y, 0.6 * a); B.pool(g, x, y + 4, 36, EN.o, 0.5 * a);
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < (V.lite ? 3 : 6); i++) { var an = i * 1.047 + t * 0.5, k = 0.6 + 0.4 * sin(t * 2.4 + i * 1.7), P = []; for (j = 0; j <= 8; j++) { var v = j / 8, aa = an + (v - 0.5) * 0.9, rr = r * (1 + 0.75 * k * sin(v * PI)); P.push([x + cos(aa) * rr, Y + sin(aa) * rr]); } g.globalAlpha = a * 0.75; g.fillStyle = i % 2 ? EN.o : EN.d; band(g, P, function (q) { return 2.6 * sin(q * PI) + 0.3; }); g.fillStyle = EN.y; g.globalAlpha = a * 0.7; band(g, P, function (q) { return 1 * sin(q * PI); }); } g.restore();
  g.globalAlpha = a; ball(g, EN.d, x, Y, r + 1.2); ball(g, EN.o, x, Y, r); ball(g, EN.y, x, Y, r * 0.84); g.globalAlpha = 1; B.glow(g, x - r * 0.1, Y - r * 0.1, r * 0.9, EN.w, 0.9 * a); g.globalAlpha = 1; } });
// 8.9.32 잔손질: 불길이 지나간 길의 그을음과 식어 가는 불빛, 끝내기의 하얀 터짐과 검은 연기
X.kind('en_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 1) / 1), L = p.len * 16, k, hot = p.fin != null ? 1 - u01((el - p.fin) / 1.6) : 1, t = V.calmN ? 0 : time, i; if (!B) return; k = B.out(el / 0.3);
  g.save(); g.globalAlpha *= fade;
  frame(g, x, y + 2, p.a, function () { for (i = 0; i < 6; i++) B.soft(g, 8 + L * k * (i + 0.5) / 6, 0, 22, '#120604', 0.45, 0.5); B.streak(g, 8 + L * k, 0, 8, 0, 3, EN.o, 0.5 * hot); B.streak(g, 8 + L * k, -7, 8, -4, 1, EN.y, 0.4 * hot); B.streak(g, 8 + L * k, 7, 8, 4, 1, EN.y, 0.4 * hot);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.8; for (i = 0; i < (V.lite ? 4 : 9); i++) { var lx = 14 + L * k * (i + 0.5) / 9, hh = (7 + 6 * hs(i, 3)) * (0.7 + 0.3 * Math.abs(sin(t * 6 + i))), sw = sin(t * 7 + i * 2) * 2; g.fillStyle = i % 2 ? EN.y : EN.o; g.beginPath(); g.moveTo(lx - 3, (hs(i, 5) - 0.5) * 8); g.quadraticCurveTo(lx - 2 + sw, -hh * 0.5, lx + sw, -hh); g.quadraticCurveTo(lx + 2 + sw, -hh * 0.5, lx + 3, (hs(i, 5) - 0.5) * 8); g.fill(); } g.restore(); });
  g.restore(); } });
// 끝내기 (유닛 위): 하얗게 터졌다가 노랑, 주황으로 식는 불덩이와 솟는 불기둥, 아지랑이
X.kind('en_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q, i, t = V.calmN ? 0 : time; if (!B) return;
  if (el < 0.7) { q = el / 0.7; for (i = 0; i < (V.lite ? 3 : 5); i++) { var an = i * 1.26 + 0.3, rr = (10 + 30 * B.out(q * 1.5)) * (0.6 + 0.6 * hs(i, 3)); B.glow(g, x + cos(an) * rr, y - 8 + sin(an) * rr * 0.75, 18 + 8 * q, q < 0.3 ? EN.y : i % 2 ? EN.o : EN.d, (1 - q) * 0.45); } B.glow(g, x, y - 8, 22 * (1 - q * 0.5), EN.w, (1 - q) * (1 - q) * 0.7); }
  if (el < 0.6) { q = el / 0.6; B.ring(g, x, y + 4, 10 + 70 * B.out(q), EN.w, (1 - q) * (1 - q), { w: 3.6 * (1 - q) + 0.6 }); B.lines(g, x, y - 8, 20 + 26 * q, 40 + 56 * q, 12, 4, EN.y, (1 - q) * 0.7, 0.8); }
  if (el < 1.5) enTongues(g, x, y + 5, 20, 52 * (1 - el / 1.5) + 4, t, V.lite ? 4 : 7, HEAT[el < 0.7 ? 1 : 0], 9, (1 - u01((el - 0.9) / 0.6)) * 0.8);
  if (!V.lite) { if (el < 0.9) { B.sparks(g, x, y - 8, el / 0.9, 6, EN.y, { n: 16, r: 52, up: 1, len: 9 }); B.debris(g, x, y + 2, el / 0.9, 9, '#5a2a1a', { n: 8, r: 36, h: 24, s: 2.6 }); }
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffe9c0'; for (i = 0; i < 7; i++) { var hv = (t * 0.6 + hs(i, 11)) % 1, hx = x + (hs(i, 13) - 0.5) * 60, P = [], j; for (j = 0; j <= 4; j++) P.push([hx + sin(t * 6 + i + j * 1.3) * 2.4, y - 10 - 56 * hv - j * 5]); g.globalAlpha = 0.28 * (1 - hv) * u01(hv * 5) * (1 - u01((el - p.dur + 0.8) / 0.8)); band(g, P, function () { return 0.6; }); } g.restore(); } } });
// 녹은 자리 (바닥): 하얗게 달아오른 땅이 주황으로, 다시 검은 껍질로 식으며 갈라진 틈에만 불빛이 남는다
X.kind('en_melt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.9) / 0.9), k, i, cool = u01(el / 1.8), R = 34, t = V.calmN ? 0 : time; if (!B) return; k = B.out(el / 0.2);
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, R * 1.6 * k, '#0c0402', 0.7, 0.6);
  for (i = 0; i < 9; i++) { var an = i * 0.7 + hs(i, 3), rr = R * 0.55 * hs(i, 5) * k, bw = (10 + 9 * hs(i, 7)) * k; g.globalAlpha = fade * 0.9; ball(g, cool < 0.5 ? '#3a0c04' : '#160806', x + cos(an) * rr, y + 5 + sin(an) * rr * 0.6, bw, bw * 0.55); }
  g.globalAlpha = fade; B.glow(g, x, y + 5, R * 1.1 * k, cool < 0.25 ? EN.y : EN.o, (1 - cool) * 0.75, 0.58); if (cool < 0.3) B.glow(g, x, y + 5, R * 0.6, EN.w, (1 - cool / 0.3) * 0.7, 0.58);
  B.crack(g, x, y + 2, R * 1.15 * k, 13, 0.9, EN.o); if (!V.lite) B.embers(g, x, y + 10, R * 2, 40, t, 11, EN.y, 9, 1 - cool * 0.7);
  g.restore(); } });
both(function (big) { K.reg('endeavor', big, { motion: big ? '해처럼 타올라 한 줄로 쏟기' : '주황에서 하양까지 달아올라 내뿜기',
  cast: function (c) { open(c).dim(c.Z + 1.9).castPose(EN.o).sfx('fireRoar'); c.burst(c.ux, c.uy, [EN.o, EN.y], 10, { spd: 60, up: 40, life: 0.5, grav: -20 }); c.fx('en_scorch', { x: c.ux, y: c.uy, a: c.a0, len: c.S.len, fin: c.Z, dur: c.Z + 2.4 }); c.light(c.ux, c.uy, 34, EN.o, 0.6, 0.4); if (K.G) K.G.buzz(c, [20, 30, 20]); if (big) c.fx('en_sun', { x: c.ux, y: c.uy, dur: c.T[3] }); },
  beat: function (c, i, L) { var n = big ? 3 : 3, end = i >= n, h = end ? 2 : i; c.fx('en_jet', { x: c.ux, y: c.uy, a: c.a0, len: end ? c.S.len : c.S.len * (0.72 + 0.1 * i), w: end ? 19 : 9 + i * 2.5, h: h, dur: end && !big ? 0.75 : 0.42 }); c.boom('fire').shake(end ? 0.3 : 0.16).stop(end ? 0.05 : 0.02); if (K.G && !L) K.G.buzz(c, end ? 40 : 24); chips(c, HEAT[h], 4); if (L) { c.fx('en_blast', { x: c.cx, y: c.cy, dur: 2.3 }); bang(c, true, 'boom', c.cx, c.cy, EN.y, [EN.o, EN.y, EN.w], c.a0, 1); c.boom('quakeHit').wash(EN.o, 0.08, 0.8); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.fx('en_melt', { x: c.cx, y: c.cy, dur: 2.8 }); } } }); });

// ───────── 광개토대왕 ─────────
var GW = { r:'#e9342f', d:'#7b1427', k:'#25172b', s:'#596476', l:'#c0d9e4', y:'#ffbb41', w:'#fff5af' };
// 제비꼬리 깃발의 해 무늬가 찌그러지지 않게 한다. 천이 다 펴진 뒤에도 끝자락 두 폭만 따로 물결친다.
function gwBanner(g,x,y,s,h,t,big,lite) {
  var w = Math.round(1.6*sin(t)), v = Math.round(2*sin(t-1)), c = big ? GW.y : GW.r;
  g.save(); g.translate(x,y); g.scale(s,1);
  box(g,GW.k,-4,-2,9,4); box(g,c,-3,-2,7,2);
  box(g,GW.k,-1,-h,3,h); box(g,GW.y,0,-h,1,h-3);
  g.translate(0,-h);
  box(g,GW.k,-2,-3,5,6); box(g,GW.y,-1,-4,3,6); box(g,GW.w,0,-6,1,6);
  box(g,GW.k,1,1,14,14); box(g,GW.d,2,2,12,12);
  box(g,GW.r,3,2,9,10); box(g,c,2,2,12,1); box(g,c,2,13,12,1);
  box(g,GW.k,13,w+1,6,14); box(g,GW.r,13,w+2,5,12);
  box(g,c,17,v+1,5,4); box(g,c,17,v+10,5,4);
  if (!lite) {
    box(g,GW.r,19,v,6,2); box(g,GW.d,19,v+13,5,2);
    box(g,'#ff7540',3,3,2,9); box(g,GW.d,11,3,2,10);
    if (big) { box(g,GW.k,4,6,12,3); box(g,GW.y,5,5,9,1); }
  }
  box(g,GW.y,6,6,6,4); box(g,GW.y,7,5,4,6); box(g,GW.w,8,6,2,3);
  g.restore();
}
// 각성 때 펼친 해의 날개가 마지막에 비석에 새겨진다.
function gwSun(g,x,y,wing) {
  var i,s;
  for (s=-1;s<=1;s+=2) for (i=0;i<3;i++) {
    var w = Math.round((17-4*i)*wing);
    box(g,GW.k,x+s*4,y-6+4*i,s*(w+1),4);
    box(g,GW.y,x+s*4,y-6+4*i,s*w,3);
    box(g,GW.w,x+s*4,y-6+4*i,s*w,1);
  }
  box(g,GW.d,x-7,y-4,15,9); box(g,GW.d,x-4,y-7,9,15);
  box(g,GW.y,x-6,y-3,13,7); box(g,GW.y,x-4,y-5,9,11);
  box(g,GW.r,x-4,y-2,9,5); box(g,GW.r,x-2,y-4,5,9); box(g,GW.w,x-2,y-3,3,2);
}
// 성가퀴가 솟는 국경선. 다음 박자가 실제로 올 때까지 마지막 너비에 멈춘다.
X.kind('gw_land',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var t=p.t, a=env(t,p.dur,.16,.56), q=V.calmN?1:out((t-p.start)*5);
  var r=Math.round(p.from+(p.to-p.from)*q), h=Math.round(r*.68), i,j,s;
  x=Math.round(x); y=Math.round(y)+5;
  g.globalAlpha=a*.2; box(g,GW.r,x-r,y-h,2*r,2*h);
  g.globalAlpha=a;
  for (i=-2;i<=0;i++) {
    var w=1-2*i, c=i===-2?GW.k:i===-1?GW.r:p.big?GW.w:GW.y;
    for (s=-1;s<=1;s+=2) {
      box(g,c,x-r+i,y+s*h+i,2*r+w,w);
      box(g,c,x+s*r+i,y-h+i,w,2*h+w);
    }
  }
  if (!p.lite && p.start) for (s=-1;s<=1;s+=2) {
    for (j=-r+6;j<r-5;j+=8) {
      box(g,GW.d,x+j,y+s*h,5,s*5); box(g,GW.y,x+j+1,y+s*h,3,s*4);
    }
    for (j=-h+6;j<h-5;j+=8) {
      box(g,GW.d,x+s*r,y+j,s*5,5); box(g,GW.y,x+s*r,y+j+1,s*4,3);
    }
  }
  for (i=0;i<(p.start?4:p.big?0:2);i++) {
    s=i%2?1:-1;
    g.globalAlpha=a*(p.start && (p.big || i>=2)?u01((t-.55)*7):1);
    gwBanner(g,x+s*r,y+(i<2?-h:h),s,Math.round((i<2?21:29)*(V.calmN?1:out(t*3))),V.calmN?0:t*9+i,p.big,p.lite);
  }
  if (p.big && !p.fin) {
    var spread=V.calmN?1:out(t*2);
    g.globalAlpha=a;
    if (!p.start) {
      for (s=-1;s<=1;s+=2) for (i=0;i<4;i++) {
        var u=x+s*(14-i*2), v=y-31+i*5, len=Math.round((24-i*3)*spread);
        box(g,GW.k,u,v,s*len,6); box(g,GW.r,u,v,s*(len-1),4); box(g,GW.y,u,v,s*len,2);
        box(g,GW.y,u+s*len,v-2,-s*5,2);
      }
    }
    gwSun(g,x,y-35,spread);
  }
}});
// 사방으로 내닫는 창끝. 기병은 마지막에 실제로 불러낸 수만 남긴다.
X.kind('gw_charge',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var q=V.calmN?.66:out(f*1.3), r=21+(p.r-5)*q, a=u01((p.dur-p.t)/.2), i;
  for(i=0;i<p.n;i++) {
    var z=i*2*PI/p.n+p.rot, dx=cos(z), dy=sin(z)*.68, im=V.calmN?null:gwRider(dx<-.01||(Math.abs(dx)<=.01&&i%4===3)), rb=r-23;
    if (!V.calmN) GWB.puff(g,x+(rb-12)*dx,y+11+(rb-12)*dy,u01(f*1.2),i*3+2,'#c9b38a',.55*a,{n:p.lite?2:4,r:13,s:6,rise:5,flat:1});
    if (im) { g.globalAlpha=a; g.imageSmoothingEnabled=false; g.drawImage(im,Math.round(x+rb*dx-15),Math.round(y+5+rb*dy-23),30,30); }
    g.save(); g.translate(x+r*dx,y+5+r*dy); g.rotate(Math.atan2(dy,dx));
    g.scale(.8+.2*q,p.fin?1.1:1);
    if (!p.lite && !V.calmN) {
      g.globalAlpha=a*.46;
      box(g,GW.k,-34,-5,23,12); box(g,GW.d,-40,-4,29,8);
      g.globalAlpha=a*.86;
      box(g,GW.r,-37,-2,26,4); box(g,GW.y,-32,-6,21,1); box(g,GW.w,-24,6,13,1);
    }
    g.globalAlpha=a;
    box(g,GW.k,-27,-2,21,5); box(g,GW.y,-26,-1,22,2);
    box(g,GW.d,-24,2,11,4); box(g,GW.r,-20,1,7,4); box(g,GW.r,-26,4,6,2);
    // 창날을 둘러싼 검은 테와 빛을 받는 등, 그늘진 아랫면을 각각 한 번씩 잇는다.
    for(var j=-1;j<6;j++) {
      var w=j<0?5:7-j, u=3*j-9;
      box(g,GW.k,u-1,-w-1,5,2*w+2);
    }
    for(j=-1;j<6;j++) {
      w=j<0?5:7-j; u=3*j-9;
      box(g,p.fin?'#be5024':'#47526e',u,-w,3,2*w);
      box(g,p.fin?GW.y:GW.l,u,-w,3,w); box(g,GW.w,u,-w,3,1);
    }
    box(g,GW.w,-10,-1,21,2); box(g,GW.k,-16,-6,5,12);
    box(g,GW.y,-15,-5,3,10); box(g,GW.w,-15,-5,1,6); g.restore();
  }
}});
X.kind('gw_stele',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var a=env(p.t,p.dur,.1,.6), q=V.calmN?1:out(p.t*3.6), i,j;
  g.save(); g.translate(Math.round(x),Math.round(y)+5); g.globalAlpha=a;
  g.beginPath(); g.rect(-23,-70,46,74); g.clip(); g.translate(0,Math.round(62*(1-q)));
  box(g,GW.k,-14,-52,29,51); box(g,GW.k,-11,-56,22,4); box(g,GW.k,-7,-59,13,3);
  box(g,GW.s,-12,-50,25,47); box(g,GW.s,-9,-54,18,5); box(g,GW.s,-6,-57,11,4);
  box(g,GW.l,-11,-49,2,43); box(g,GW.l,-9,-53,4,5); box(g,GW.l,-6,-56,8,3);
  box(g,'#303749',-7,-47,17,42); box(g,'#39455b',-6,-46,14,40);
  gwSun(g,0,-39,q);
  for (i=0;i<5;i++) for (j=0;j<3;j++) {
    var d=4+(i*5+j)%3;
    box(g,p.t>.25+.06*i?GW.y:GW.s,5-j*4,i*5-29,2,3);
    box(g,GW.l,5-j*4,i*5-29,d-3,1);
  }
  box(g,GW.k,-17,-5,35,7); box(g,GW.s,-15,-4,31,4); box(g,GW.y,-14,-4,29,1);
  g.restore();
}});
// ── 8.9.29 뒤 다듬기: 붉은 금이 먼저 갈라지고 (gw_rift), 창끝 뒤로 철갑 기병이 흙먼지를 끌며 달리고 (gw_charge 안),
//   박자마다 국경이 밀려나며 맞은 자리가 번쩍이고, 끝 박자에는 국경을 따라 금빛 성벽이 솟았다가 흙먼지로 가라앉는다 (gw_wave). 붓은 sk2_gfx.js 의 K.G
var GWB = K.G;
function gwRider(flip) { try { return DS.spriteCanvas('sk2_gw_rider', null, { hd: 1, flip: !!flip }); } catch (x) { return null; } }
X.kind('gw_rift',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var t=p.t, T=p.at, n=T.length, last=T[n-1], calm=V.calmN, low=calm||p.lite, R=4+9*(calm?1:out(t/T[0]*1.4)), pulse=0, i, q, r0;
  for (i=0;i<n;i++) if (t>=T[i]) { r0=i?p.rr[i-1]:13; q=calm?1:out((t-T[i])*6); R=r0+(p.rr[i]-r0)*q; pulse=max(pulse,1-u01((t-T[i])/.45)); }
  var a=min(1,t/.12)*u01((p.dur-t)/.9), cool=u01((t-last-.3)/1.8), gq=t<last?u01((t-last+.32)/.32):0;
  if (!(a>0)) return; y+=5;
  GWB.soft(g,x,y,R*1.55,'#1c0f14',a*.62,.68);                                             // 그을린 땅
  GWB.crack(g,x,y-4,R*1.02,7,a*(.95-.45*cool),cool<1?'#ff4a2a':null);                        // 붉은 금
  GWB.crack(g,x,y-4,R*.7,19,a*(.8-.4*cool),cool<1?'#ffbb41':null);
  GWB.glow(g,x,y,R*(.8+.5*pulse),GW.r,a*(.22+.5*pulse)*(1-cool),.68);
  if (gq>0 && !calm) {                                                                     // 끝 박자 앞의 숨 고르기: 빛이 가운데로 모인다
    GWB.lines(g,x,y,R*(1.5-.9*gq),R*(2.2-1.2*gq),10,5,GW.y,a*gq*.8,.68);
    GWB.orb(g,x,y-9,2.5+5*gq,GW.y,gq);
  }
  if (!low && t>T[0]) GWB.embers(g,x,y+2,R*1.7,34,t,5,'#ff7a3a',10,a*(1-cool)*.9);
}});
X.kind('gw_wave',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var t=p.t, R=p.rad, h=R*.68, fin=p.fin, calm=V.calmN, low=calm||p.lite, q=u01(t/.45), i, s, d, a2, q2, n;
  y+=5;
  GWB.ring(g,x,y,R*1.3*(.45+.55*out(q)),fin?GW.y:GW.r,(1-q)*.9,{w:3.2*(1-q)+.8,sq:.68});
  if (fin && t<.3 && !calm) GWB.glow(g,x,y,R*1.5,GW.w,(1-t/.3)*.55,.68);
  (p.pts||[]).forEach(function(b,k){
    d=u01(t/.42); if (d>=1) return;
    GWB.hit(g,b[0],b[1]-4,fin?21:15,d,fin?GW.y:'#ff6a3a',k+3);
    if (!low) GWB.debris(g,b[0],b[1]+3,d,k+7,'#8a6a4a',{n:4,r:17,h:15,s:2.2,dark:'#3a2a20'});
  });
  if (!fin) return;
  // 국경을 따라 솟는 금빛 성벽
  a2=1-u01((t-.32)/.95); q2=calm?1:out(t/.22);
  if (a2>0) {
    n=Math.ceil(R/(low?9:5));
    for (i=-n;i<=n;i++) for (s=-1;s<=1;s+=2) {
      GWB.glow(g,x+i/n*R,y+s*h-9*q2,6.5,s<0?GW.y:'#ffd98a',a2*.5,2.3*q2+.3);
      if (Math.abs(i)<n*.7) GWB.glow(g,x+s*R,y+i/n*h/.7-9*q2,6.5,GW.y,a2*.5,2.3*q2+.3);
    }
    for (s=0;s<4;s++) GWB.flare(g,x+(s%2?R:-R),y+(s<2?-h:h)-10*q2,15*q2,GW.w,a2,.2);
  }
  // 여운: 국경에 인 흙먼지가 천천히 가라앉는다
  d=u01((t-.12)/(p.dur-.12));
  if (d>0 && !calm) for (i=0;i<(low?6:12);i++) { q=i/(low?6:12)*2*PI; GWB.puff(g,x+R*max(-1,min(1,cos(q)*1.45)),y+h*max(-1,min(1,sin(q)*1.45)),d,i*5+2,'#cbb48c',.5,{n:3,r:13,s:8,rise:12}); }
}});
both(function (big) { K.reg('gwanggaeto', big, { motion: big ? '금을 세 번 넓히고 돌기둥 세우기' : '철갑 기병을 사방으로 내보내기',
  cast:function(c){
    open(c).dim(c.Z+.3).castPose(GW.r).pose('hop',c.T[0],8).sfx('shout');
    c.gw=c.fx('gw_land',{x:c.ux,y:c.uy,big:big,lite:c.lite,start:0,from:7,to:15,dur:c.Z+1.6});
    c.gwR=big?[22,40,58]:[26,42];
    c.gwAll=[c.fx('gw_rift',{x:c.ux,y:c.uy,at:c.T,rr:c.gwR,lite:c.lite,dur:c.Z+2.7}),
      c.fx('sk2_say',{x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:big?'더 넓혀라!':'넓혀라!',s:c.dx<0?-1:1,c:[GW.k,GW.w,GW.d],dur:.95})];
    c.sfx('quakeHit'); GWB.buzz(c,16);
  },
  beat:function(c,i,L){
    var p=c.gw;
    if (p) { p.from=p.to; p.to=big?22+18*i:26+16*i; p.start=p.t; p.fin=L; }
    var pts=[]; c.hits(function(tx,ty){ pts.push([tx*16+8,ty*16+8]); },10);
    (c.gwAll=c.gwAll||[]).push(c.fx('gw_wave',{x:c.ux,y:c.uy,rad:(c.gwR||[26,42,58])[i],pts:pts,fin:L,lite:c.lite,dur:L?2.4:.6}));
    c.sfx('charge').boom('quakeHit').shake(L?(big?.45:.36):.22).stop(L?.08:.04); GWB.buzz(c,L?[80,40,150]:26);
    if (L) c.flash(GW.w,big?.1:.07).sfx('thunder');
    c.gwRush=c.fx('gw_charge',{x:c.ux,y:c.uy,n:big&&L?8:4,r:big?[30,48,74][i]:[38,58][i],rot:big&&i===1?PI/4:0,fin:L,lite:c.lite,dur:.44});
    chips(c,[GW.r,GW.y,GW.l],4);
    if (L) {
      c.sfx('guard'); c.ring(c.ux,c.uy+.2,60,GW.y,{dur:.5,w:3});
      if (big) { c.fx('gw_stele',{x:c.ux-1.3,y:c.uy,dur:2.2}); c.flash(GW.y,.07); }
    }
  },
  cancel:function(c){ if (c.gw) c.gw.dur=0; if (c.gwRush) c.gwRush.dur=0; (c.gwAll||[]).forEach(function(o){ if (o) o.dur=0; }); }
}); });

// ───────── 주몽 · 시위에 건 화살을 그대로 날린다 ─────────
var JU = { y: '#ffd36a', w: '#ffffec', d: '#22192b', r: '#bc3923', b: '#54e5ed', n: '#124361' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 뿔과 물소 힘줄을 댄 커다란 활, 햇살을 두른 화살 한 발이 줄지어 꿰뚫고, 지나간 자리에는 금빛 고랑과 깃털이 오래 남는다. 각성은 붉은 해와 자라 다리
function juArrowArt(big) { return bake('ju_arrowart' + (big ? 1 : 0), 180, 40, function (q) { var C = big ? ['#0c3a5a', '#54e5ed', '#e8ffff'] : ['#6a3408', '#ffd36a', '#fffbe0'], i; q.fillStyle = '#1c1018'; q.fillRect(18, 17, 136, 6); q.fillStyle = grad(q, 0, 17, 0, 23, [0, '#ffe0a0', 0.45, '#c88a3c', 1, '#6a3c14']); q.fillRect(18, 18, 136, 4); [60, 92, 124].forEach(function (x) { q.fillStyle = '#6a3c14'; q.fillRect(x, 17.6, 2, 4.8); }); [-1, 1].forEach(function (s) { q.fillStyle = '#1c1018'; q.beginPath(); q.moveTo(8, 20 + s * 2); q.lineTo(1, 20 + s * 18); q.lineTo(34, 20 + s * 16); q.lineTo(56, 20 + s * 2); q.fill(); q.fillStyle = grad(q, 0, 20, 0, 20 + s * 17, [0, C[2], 0.5, C[1], 1, C[0]]); q.beginPath(); q.moveTo(11, 20 + s * 3); q.lineTo(5, 20 + s * 16); q.lineTo(33, 20 + s * 14.4); q.lineTo(51, 20 + s * 3); q.fill(); q.strokeStyle = '#1c101870'; q.lineWidth = 1; for (i = 0; i < 7; i++) { q.beginPath(); q.moveTo(16 + i * 5, 20 + s * 3); q.lineTo(9 + i * 4.6, 20 + s * 15); q.stroke(); } }); q.fillStyle = '#c8321c'; q.fillRect(52, 16, 7, 8); q.fillRect(130, 15.6, 9, 8.8); q.fillStyle = '#ffe08a'; q.fillRect(133, 15.6, 2.4, 8.8); q.fillStyle = '#1c1018'; q.beginPath(); q.moveTo(142, 20); q.lineTo(134, 4); q.quadraticCurveTo(160, 10, 179, 20); q.quadraticCurveTo(160, 30, 134, 36); q.fill(); q.fillStyle = grad(q, 0, 5, 0, 35, [0, '#ffffff', 0.49, C[2], 0.5, C[1], 1, C[0]]); q.beginPath(); q.moveTo(145, 20); q.lineTo(138, 7); q.quadraticCurveTo(160, 12, 175, 20); q.quadraticCurveTo(160, 28, 138, 33); q.fill(); }); }
function juArrow(g, big) { if (K.G) K.G.glow(g, -8, 0, 26, big ? JU.b : JU.y, 0.7); stamp(g, juArrowArt(big), -84, -9.4, 85, 18.9); }
// 햇살 (240×240)
function juSun() { return bake('ju_sun', 240, 240, function (q) { var i; q.translate(120, 120); for (i = 0; i < 36; i++) { q.save(); q.rotate(i / 36 * PI * 2); q.fillStyle = i % 3 ? '#ff9a3a50' : '#ffd36a80'; q.beginPath(); q.moveTo(60, -4); q.lineTo(i % 3 ? 98 : 118, 0); q.lineTo(60, 4); q.fill(); q.restore(); } var gr = q.createRadialGradient(-12, -16, 6, 0, 0, 64); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.45, '#ffd36a'); gr.addColorStop(0.8, '#ff8a2a'); gr.addColorStop(1, '#d8401c'); q.fillStyle = '#7a1c0c'; q.beginPath(); q.arc(0, 0, 64, 0, 7); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 62, 0, 7); q.fill(); }); }
X.kind('ju_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, k = u01(p.t / p.hit), t = p.go == null ? -1 : p.t - p.go, quiet = V.calmN; if (!B) return;
  var pull = t < 0 ? X.ease(u01(k*1.22)) : 1-out(t*17), shake = quiet || t < 0 ? 0 : 7*sin(t*98)*Math.exp(-t*12), a = env(p.t,p.dur,.12,.22)*u01(1-t*3), S0 = p.big ? 1.3 : 1.15, tip = (10-20*pull)*S0, tail = (8-44*pull)*S0+shake, h = (54-10*pull)*S0, bx = 24*S0, rise = p.big && !quiet ? 14*4*k*(1-k)*(1+.2*u01((k-.5)*5)) : 0, side = Math.abs(sin(p.a)), i;
  at(g, x+8*side, y+1-rise, p.a, [1,p.s], function () { g.rotate(.23*sin(p.a)-.12*Math.abs(cos(p.a))+(quiet || side>.5 ? 0 : (p.big ? .36 : -.48)*(1-X.ease(u01(1.48*k))))); B.glow(g, 20, 0, 88, p.big ? JU.b : JU.y, (.25+.35*pull)*a); g.globalAlpha = a; g.lineCap = 'round'; [[JU.d,2.6],['#ffffff',1.2]].forEach(function (C) { g.beginPath(); g.moveTo(tip-6,-h); g.lineTo(tail,0); g.lineTo(tip-6,h); g.strokeStyle=C[0]; g.lineWidth=C[1]; g.stroke(); });
    [-1,1].forEach(function (s) { var P = []; for (i = 0; i <= 24; i++) { var v = i/24, m = 1-v; P.push([m*m*m*bx*.7+3*m*m*v*bx*1.55+3*m*v*v*(tip+20*S0)+v*v*v*(tip-10), s*(3*m*m*v*18*S0+3*m*v*v*h*.84+v*v*v*(h+2))]); } [['#14080c',7.4],[p.big ? '#0c3a5a' : '#5a1c0c',6],[p.big ? '#1c8ab0' : '#c8502a',4.2],[p.big ? '#a8f4ff' : '#ffc08a',1.3]].forEach(function (C,j) { g.fillStyle = C[0]; band(g, P.map(function (c) { return [c[0]+j*.6,c[1]]; }), function (v) { return C[1]*S0*(1-.66*v)+(v>.95?1:0); }); }); [2,7,12,17,21].forEach(function (j) { var c = P[j], e = P[j+1]; at(g,c[0],c[1],Math.atan2(e[1]-c[1],e[0]-c[0]),1,function () { var w = 7*S0*(1-.03*j); g.fillStyle = '#14080c'; g.fillRect(-2.8,-w,5.6,w*2); g.fillStyle = grad(g,0,-w,0,w,[0,'#fffbd0',.5,'#ffc84a',1,'#a8640c']); g.fillRect(-1.9,-w+1,3.8,w*2-2); }); }); var E = P[24]; ball(g, '#14080c', E[0], E[1], 4.2); ball(g, '#f4ecdc', E[0], E[1], 3); });
    g.fillStyle = '#14080c'; g.fillRect(bx*.7-6,-11,13,22); g.fillStyle = grad(g,0,-10,0,10,[0,'#b87a48',.5,'#7a4424',1,'#3a1c0c']); g.fillRect(bx*.7-5,-10,11,20); g.fillStyle = '#ffd36a'; g.fillRect(bx*.7-5,-10,11,2); g.fillRect(bx*.7-5,8,11,2);
    if (t >= 0) return; g.globalAlpha = a; g.translate(tail+84,0); juArrow(g,p.big); var lock = u01((k-.5)*2.4); B.flare(g,0,0,40*lock,'#ffffff',lock*a,p.t*2); if (!V.lite) B.lines(g,0,0,60-40*lock,100-50*lock,12,3,p.big?JU.b:JU.y,lock*.8,.8); }); g.globalAlpha = 1; } });
X.kind('ju_aim', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) { var B = K.G, u = out(f*2), a = env(p.t,p.dur,.24,.18); if (!B) return; B.soft(g,x,y-10,120,'#1c0c08',.5*a,.8); frame(g,x,y+7,p.a,function () { B.streak(g,4,0,20+176*u,0,12,p.big?JU.b:JU.y,.5*a); B.streak(g,4,0,20+176*u,0,3,'#ffffff',.8*a); }); g.globalAlpha=1; } });
// 해가 뜨고 화살이 지나간 고랑이 남는다: 바람에 눌린 금빛 고랑, 둘레로 흩어진 깃털과 흙덩이
X.kind('ju_trail', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) { var B = K.G, el = f*p.dur, a = env(el,p.dur,.08,1), t = V.calmN ? 0 : time, D = 190*out(el*7), hot = 1-u01(el/3.2), c = p.big ? JU.b : JU.y, i; if (!B) return;
  if (p.big) { var sk = B.back(u01(el/.5)), R = 92*sk, sy = y-64*sk; B.glow(g,x,sy,150,'#ff7a2a',.6*a); g.globalAlpha = a; at(g,x,sy,t*.1,1,function () { stamp(g,juSun(),-R,-R,R*2,R*2); }); g.globalAlpha = 1; for (i=0;i<4;i++) { g.globalAlpha = a*.85; g.fillStyle = i%2 ? '#ffe0a0' : '#ffb06a'; g.beginPath(); g.ellipse(x-50+i*34+7*sin(t*.6+i),sy+20+i*9,34,3.4,0,0,7); g.fill(); } g.globalAlpha = 1; }
  frame(g,x,y+7,p.a,function () { var P = [], nn = 30; for (i=0;i<=nn;i++) P.push([14+(D-14)*i/nn,(hs(i,31)-.5)*2]); function W2(m) { return function (v) { return m*Math.pow(sin(PI*min(1,.004+v*.98)),.5)*(1.1-.45*v)*(.85+.3*hs(Math.round(v*nn),33)); }; } for (i=0;i<4;i++) B.soft(g,14+(D-14)*(i+.5)/4,0,36,'#0c0804',.5*a,.8); [['#d8bc88',19],['#7a5c34',16],['#33220f',12],['#150c06',7]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; band(g,P,W2(C[1])); }); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a*(.35+.65*hot); g.fillStyle = c; band(g,P,W2(5)); g.fillStyle = '#ffffff'; band(g,P,W2(1.6)); g.restore(); for (i=0;i<6;i++) { var v = (t*.5+i/6)%1; B.glow(g,14+(D-14)*v,0,20,c,(.3+.5*hot)*a*sin(PI*v)); } for (i=0;i<22;i++) { var q = (i+.5)/22, s = i%2?1:-1, w = 2.4+3.4*hs(i,7); g.globalAlpha = a; at(g,14+(D-14)*q,s*(17+10*hs(i,5))*(1.1-.45*q),hs(i,8)*3,1,function () { g.fillStyle = '#2a1c0e'; poly(g,[-w-1,w*.6,-w*.4,-w-.6,w+1,-w*.1,w*.5,w*.9]); g.fillStyle = i%3?'#a8864e':'#dcc08a'; poly(g,[-w,w*.3,-w*.4,-w*.7,w*.7,-w*.1,w*.3,w*.5]); }); } });
  for (i=0;i<(V.lite?4:11);i++) { var z = (t*.2+hs(i,9))%1, d = 190*hs(i,2), fx = x+cos(p.a)*d-sin(p.a)*(hs(i,3)-.5)*80+10*sin(t*1.5+i), fy = y+sin(p.a)*d+cos(p.a)*(hs(i,3)-.5)*50-80*(1-z); at(g,fx,fy,.8*sin(t*1.5+i*2),1,function () { g.globalAlpha = a*sin(PI*z); g.fillStyle = JU.d; g.beginPath(); g.ellipse(0,0,8,2.8,0,0,7); g.fill(); g.fillStyle = i%2?c:'#ffffff'; g.beginPath(); g.ellipse(0,0,7,2,0,0,7); g.fill(); g.fillStyle = '#7a4a1c'; g.fillRect(-9,-.4,16,.8); }); } g.globalAlpha = 1; B.embers(g,x+cos(p.a)*95,y+sin(p.a)*95,180,80,t,4,c,V.lite?4:12,a); } });
// 화살촉이 실제로 맞은 몸을 지날 때만 빛이 터진다.
X.kind('ju_shot', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) { var B = K.G, t=p.t, q=u01(t/.16), D=34+132*q+300*u01((t-.16)/.3), a=u01((.5-t)*4), c=p.big ? JU.b : JU.y, i; if (!B) return;
  frame(g,x,y-4,p.a,function () { B.streak(g,-10,0,min(D,210),0,(p.big?30:22)*a,c,a); B.streak(g,0,0,min(D,210),0,9*a,'#ffffff',a); if (!V.calmN) for (i=0;i<6;i++) { var d=min(D,200)*(i+.6)/6, h=u01(t*3-i*.06); if (h>0&&h<1) { g.save(); g.globalCompositeOperation='lighter'; g.globalAlpha=(1-h)*.9; g.strokeStyle=i%2?'#ffffff':c; g.lineWidth=5*(1-h)+.5; g.beginPath(); g.ellipse(d,0,5+9*h,12+40*h,0,0,7); g.stroke(); g.restore(); } } });
  p.marks.forEach(function (m,j) { var u=D-m.dist, h=u01((t-.16*(m.dist-34)/132)*3.4), A=F(V,m); if (u<0 || h>=1) return; B.hit(g,A[0],A[1],20,h,c,j); if (!V.lite&&!V.calmN) B.sparks(g,A[0],A[1],h,j+3,'#ffffff',{n:10,r:44,up:.3,len:10}); });
  g.globalAlpha=a; if (D<260) frame(g,x+D*cos(p.a),y-4+D*sin(p.a),p.a,function () { juArrow(g,p.big); }); g.globalAlpha=1; } });
// 등딱지 하나씩 옆 물결을 헤치며 이어진다.
function juTurtle() { return bake('ju_turtle', 60, 44, function (q) { var i; q.fillStyle = '#0c2a1c'; q.beginPath(); q.ellipse(52, 22, 9, 6.4, 0, 0, 7); q.fill(); [[14, 6], [14, 38], [38, 5], [38, 39]].forEach(function (c) { q.fillStyle = '#0c2a1c'; q.beginPath(); q.ellipse(c[0], c[1], 8, 5.4, c[1] < 20 ? 0.6 : -0.6, 0, 7); q.fill(); q.fillStyle = '#8ac85a'; q.beginPath(); q.ellipse(c[0], c[1], 6.4, 4, c[1] < 20 ? 0.6 : -0.6, 0, 7); q.fill(); }); q.fillStyle = '#a8e06a'; q.beginPath(); q.ellipse(52, 21.6, 7.4, 5, 0, 0, 7); q.fill(); q.fillStyle = '#0c1a14'; q.beginPath(); q.arc(55, 19.4, 1.3, 0, 7); q.fill(); q.fillStyle = '#0c2a1c'; q.beginPath(); q.ellipse(26, 22, 23, 17.4, 0, 0, 7); q.fill(); var gr = q.createRadialGradient(20, 13, 2, 26, 22, 22); gr.addColorStop(0, '#e8ffb0'); gr.addColorStop(0.35, '#8ac86a'); gr.addColorStop(1, '#2c6a48'); q.fillStyle = gr; q.beginPath(); q.ellipse(26, 22, 21, 15.6, 0, 0, 7); q.fill(); q.strokeStyle = '#1c4a34'; q.lineWidth = 1.7; q.beginPath(); for (i = 0; i <= 6; i++) q.lineTo(26 + cos(i * PI / 3) * 9, 22 + sin(i * PI / 3) * 7); q.stroke(); for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(26 + cos(i * PI / 3) * 9, 22 + sin(i * PI / 3) * 7); q.lineTo(26 + cos(i * PI / 3) * 20, 22 + sin(i * PI / 3) * 15); q.stroke(); } q.fillStyle = '#ffffff80'; q.beginPath(); q.ellipse(18, 13, 7, 2.4, -0.4, 0, 7); q.fill(); }); }
X.kind('ju_bridge', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) { var B = K.G, a=env(p.t,p.dur,.14,.8), t=V.calmN ? 0 : p.t; if (!B) return; at(g,x,y+9,p.a,[1,p.s],function () { var z=190*out(p.t*2), i, j; B.glow(g,z*.5,0,90,'#2aa8e0',.4*a,.5); [['#bfeaf4',27],['#0c3a5a',24],['#1c7aa8',20],['#3ab0d8',11]].forEach(function (C) { g.globalAlpha=a; g.fillStyle=C[0]; var P=[]; for (i=0;i<=20;i++) P.push([-20+(z+26)*i/20,2*sin(i*.9+t*3)]); band(g,P,function (v) { return C[1]*Math.pow(sin(PI*min(1,.06+v*.9)),.4); }); }); g.strokeStyle='#dffaff'; g.lineWidth=1.2; for (i=0;i<14;i++) { var u=((i*.137+t*.35)%1)*z, w=(hs(i,3)-.5)*34; g.globalAlpha=a*.7; g.beginPath(); g.moveTo(u,w); g.quadraticCurveTo(u+9,w-3,u+18,w); g.stroke(); } for (i=0;i<9;i++) { var b=B.back(u01(p.t*4-i*.3)); if (b<=0) break; at(g,i*20+4,2*sin(t*4+i),.05*sin(t*3+i),b,function () { g.globalAlpha=a*.5; ball(g,'#04202c',0,5,17,9); g.globalAlpha=a; stamp(g,juTurtle(),-16,-13,34,25); }); } }); g.globalAlpha=1; } });
// 두 번째 박자에는 물살을 박차고 솟아오른다. 가로로 쏠 때는 언제나 하늘 쪽으로.
function juFish(k) { return bake('ju_fish' + k, 60, 34, function (q) { var C = k ? ['#0c3a5a', '#dffaff', '#54c8ed', '#1c6aa8'] : ['#6a1c0c', '#fff4d0', '#ffb04a', '#e8502a'], i; function b(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(58 - m, 17); q.quadraticCurveTo(40, 2 + m, 18, 14); q.lineTo(2 + m, 4 + m); q.quadraticCurveTo(9, 17, 2 + m, 30 - m); q.lineTo(18, 20); q.quadraticCurveTo(40, 32 - m, 58 - m, 17); q.fill(); } q.fillStyle = C[0]; q.beginPath(); q.moveTo(26, 9); q.lineTo(32, 0); q.lineTo(44, 8); q.fill(); q.beginPath(); q.moveTo(32, 24); q.lineTo(30, 34); q.lineTo(42, 26); q.fill(); b(0, C[0]); b(1.5, grad(q, 0, 4, 0, 30, [0, C[3], 0.45, C[2], 1, C[1]])); q.strokeStyle = C[0] + '80'; q.lineWidth = 1; for (i = 0; i < 9; i++) { q.beginPath(); q.arc(24 + (i % 5) * 5, 14 + (i > 4 ? 5 : 0), 3, -1.2, 1.2); q.stroke(); } q.fillStyle = '#ffffff'; q.beginPath(); q.arc(50, 14, 2.8, 0, 7); q.fill(); q.fillStyle = '#14080c'; q.beginPath(); q.arc(50.6, 14, 1.5, 0, 7); q.fill(); }); }
X.kind('ju_leap', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) { var B = K.G; if (!B) return; at(g,x,y+7,p.a,[1,p.s],function () { for (var i=0;i<12;i++) { var h=hs(i,11), b=(p.t-.14*h)/(.45+.2*h), v=V.calmN ? 16 : 30+26*(i%2)+12*h, X0=i*16+2; if (b<0 || b>1 || (p.lite && i%2)) continue; if (b<.5) B.splash(g,X0,0,20,b*2,i,'#dffaff',1); at(g,X0+22*b,-v*4*b*(1-b),2.6*(b-.5),1,function () { g.globalAlpha=u01((1-b)*5); B.glow(g,0,0,16,'#8ae8ff',.5); stamp(g,juFish(i%2),-16,-9,32,18); }); } }); g.globalAlpha=1; } });
both(function (big) { K.reg('jumong', big, { motion: big ? '자라 다리 위에서 해를 등지고 쏘기' : '활을 끝까지 당겨 한 줄 꿰기',
  cast: function (c) {
    open(c).dim(c.Z+.2).castPose(JU.y).pose(big ? 'hop' : 'sink', c.T[0], c.calm ? 0 : big ? 14 : 3).sfx('charge');
    if (big) c.fx('ju_bridge',{ x:c.ux,y:c.uy,a:c.a0,s:c.s,dur:c.Z+3.4 });
    c.fx('ju_aim',{ x:c.ux,y:c.uy,a:c.a0,big:big,dur:c.T[0]+.1 });
    c.bow=c.fx('ju_bow',{ x:c.ux,y:c.uy,a:c.a0,s:c.s,big:big,hit:c.T[0],dur:c.T[0]+.35 });
  },
  beat: function (c,i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동

    if (i) {
      c.fx('ju_leap',{ x:c.ux,y:c.uy,a:c.a0,s:c.s,lite:c.lite,dur:.64 });
      c.boom('water').shake(.2); return;
    }
    if (c.bow) c.bow.go=c.bow.t;
    var marks=[];
    c.hits(function (x,y,n,u) { marks.push({ tid:u.id,lx:x,ly:y,dist:16*((x-c.ux)*cos(c.a0)+(y-c.uy)*sin(c.a0)) }); },10);
    marks.sort(function (a,b) { return a.dist-b.dist; });
    c.fx('ju_shot',{ x:c.ux,y:c.uy,a:c.a0,marks:marks,lite:c.lite,big:big,dur:big ? .48 : .81 });
    c.fx('ju_trail',{ x:c.ux,y:c.uy,a:c.a0,big:big,dur:4.4 }); c.wash(big?'#8a2c0c':'#8a5a0c',.28,.9).flash('#ffffff',.06);
    c.boom('arrow').shake(.32).stop(.08).sfx('thunder');
  }
}); });

// ───────── 을지문덕 ─────────
var EU={d:'#102849',b:'#1688c0',l:'#6be9e7',w:'#f1fffa',g:'#ffdc80',k:'#301d23'};
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 갈고리처럼 말리는 물마루가 깃발을 넘어 덮치고, 물이 빠지지 않은 강이 포말을 띄운 채 오래 흐른다
// 물마루 (260×190, 물가가 아래). 겹겹의 물결선과 손가락 같은 포말
function euCrestArt() { return bake('eu_crest', 260, 190, function (q) { var i, k; function wave(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(0, 190); q.bezierCurveTo(40, 176, 76, 130 + m, 92, 84 + m); q.bezierCurveTo(108, 36 + m, 150, 8 + m, 190, 14 + m); q.bezierCurveTo(226, 20 + m, 244, 46 + m * 0.6, 238 - m * 0.4, 74); q.bezierCurveTo(226, 54 + m * 0.5, 204, 48 + m * 0.5, 188, 60 + m * 0.3); q.bezierCurveTo(168, 76, 164, 116, 184, 146); q.bezierCurveTo(200, 168, 230, 180, 260, 186); q.lineTo(260, 190); q.closePath(); q.fill(); } wave(-4, '#0c2849'); wave(0, '#eafcff'); wave(7, grad(q, 0, 16, 0, 190, [0, '#8af0f4', 0.3, '#2ab4dc', 0.65, '#1570b4', 1, '#0c3a78'])); q.save(); q.beginPath(); q.moveTo(0, 190); q.bezierCurveTo(40, 176, 76, 137, 92, 91); q.bezierCurveTo(108, 43, 150, 15, 190, 21); q.bezierCurveTo(226, 27, 240, 50, 235, 74); q.bezierCurveTo(226, 58, 204, 52, 188, 62); q.bezierCurveTo(168, 76, 164, 116, 184, 146); q.bezierCurveTo(200, 168, 230, 180, 260, 186); q.lineTo(260, 190); q.clip(); q.lineCap = 'round'; for (i = 0; i < 9; i++) { q.strokeStyle = i % 2 ? '#dffcff' : '#0c4a8a'; q.globalAlpha = i % 2 ? 0.75 : 0.55; q.lineWidth = i % 2 ? 2 : 3; q.beginPath(); q.moveTo(10 + i * 15, 196); q.bezierCurveTo(56 + i * 9, 170 - i * 2, 90 + i * 7, 130 - i * 1, 104 + i * 6.4, 92 + i * 2); q.bezierCurveTo(118 + i * 5, 56 + i * 2.4, 152 + i * 2, 30 + i * 3.4, 190, 30 + i * 4); q.stroke(); } q.restore(); q.globalAlpha = 1; for (i = 0; i < 46; i++) { var u = i / 45, a = PI * (1.08 + 1.02 * u), cx = 184, cy = 66, rx = 62, ry = 54, x = cx + cos(a) * rx, y = cy + sin(a) * ry, l = 7 + 10 * hs(i, 3) + 8 * u, an = a + 0.9 + 0.5 * hs(i, 4); q.fillStyle = '#0c2849'; q.beginPath(); q.arc(x, y, 7.4, 0, 7); q.fill(); q.save(); q.translate(x, y); q.rotate(an); q.beginPath(); q.moveTo(0, -5); q.quadraticCurveTo(l * 0.7, -6, l + 3, 2); q.quadraticCurveTo(l * 0.5, 1, 0, 5); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(0, -3.4); q.quadraticCurveTo(l * 0.7, -4, l + 1, 1.6); q.quadraticCurveTo(l * 0.5, 0, 0, 3.6); q.fill(); q.restore(); } for (i = 0; i < 46; i++) { u = i / 45; a = PI * (1.08 + 1.02 * u); x = 184 + cos(a) * 62; y = 66 + sin(a) * 54; q.fillStyle = i % 3 ? '#ffffff' : '#c8f4fc'; q.beginPath(); q.arc(x, y, 4.6 + 2 * hs(i, 6), 0, 7); q.fill(); } for (i = 0; i < 26; i++) { q.fillStyle = '#ffffffd0'; q.beginPath(); q.arc(20 + 230 * hs(i, 8), 184 - 10 * hs(i, 9), 4 + 5 * hs(i, 7), 0, 7); q.fill(); } for (i = 0; i < 16; i++) { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(196 + 60 * hs(i, 11), 6 + 74 * hs(i, 12), 1 + 2 * hs(i, 13), 0, 7); q.fill(); } }); }
function euFlag() { return bake('eu_flag', 90, 130, function (q) { var i; q.fillStyle = '#1c1018'; q.fillRect(6, 6, 7, 122); q.fillStyle = grad(q, 7, 0, 12, 0, [0, '#ffe0a0', 0.5, '#b87a3c', 1, '#5a3414']); q.fillRect(7.4, 8, 4.2, 118); q.fillStyle = '#1c1018'; q.beginPath(); q.moveTo(9.5, 0); q.lineTo(15, 12); q.lineTo(4, 12); q.fill(); q.fillStyle = '#ffe9a0'; q.beginPath(); q.moveTo(9.5, 2); q.lineTo(13.4, 11); q.lineTo(5.6, 11); q.fill(); function cl(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(13, 14 + m); q.quadraticCurveTo(36, 4 + m, 54, 16 + m); q.quadraticCurveTo(70, 24 + m, 88 - m * 1.4, 14 + m); q.lineTo(76 - m, 36); q.lineTo(88 - m * 1.4, 62 - m); q.quadraticCurveTo(68, 72 - m, 52, 62 - m); q.quadraticCurveTo(34, 52 - m, 13, 64 - m); q.fill(); } cl(0, '#1c1018'); cl(2, '#ffdc80'); cl(5, grad(q, 13, 0, 88, 0, [0, '#a81c24', 0.3, '#f04a3a', 0.55, '#b81c2c', 0.8, '#ee4a34', 1, '#a81c24'])); q.strokeStyle = '#ffdc80'; q.lineWidth = 2.4; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(24 + i * 15, 24 + i * 3); q.quadraticCurveTo(31 + i * 15, 34 + i * 2, 24 + i * 15, 44 + i * 2); q.stroke(); } }); }
X.kind('eu_bed',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,a=env(p.t,p.dur,.18,.42),t=V.calmN?0:p.t,i; if(!B)return; euWater(g,B,x,y+6,92*out(p.t*3),a,t,V,p.s);
  p.gates.forEach(function(h,j){ var z=p.t-h.hit,up=B.back(u01(p.t*4-j*.3)),rise=u01((z+.92)*1.7),fall=out((z+.32)*4); if(up<=0||z>.3)return; at(g,x+p.s*(h.side?-42*h.s:-14),y+6+(h.side?10:-10),.06*sin(t*3+j)+h.s*1.2*u01(z*5+.6),[h.s*p.s*up,up],function(){ g.globalAlpha=a*(1-u01(z*4)); stamp(g,euFlag(),-6,-74,54,78); }); if(!rise)return; at(g,x-p.s*56*h.s,y+6+h.row,0,[h.s*p.s,rise],function(){ g.globalAlpha=a*(1-fall); for(var k=0;k<5;k++){ g.fillStyle='#1c1018'; g.fillRect(-9,-9*k-11,17,10.4); g.fillStyle=grad(g,-8,0,8,0,[0,'#e0a060',.5,'#a8642c',1,'#5a3014']); g.fillRect(-8,-9*k-10,15,8.4); g.fillStyle='#ffe0a0'; g.fillRect(-8,-9*k-10,15,1.4); } B.glow(g,-18,-24,26,'#2aa8e0',.8); }); }); g.globalAlpha=1; }});
// 넓은 강물: 어두운 물길 위로 물결선과 포말이 흐른다
function euWater(g,B,x,y,R,a,t,V,s){ var i,j; B.soft(g,x,y,R*1.3,'#04142c',.6*a,.6); [['#f0fcff',4],['#0c3a70',0],['#1570a8',-7],['#2a9ac8',-24]].forEach(function(C,n){ g.globalAlpha=a*(n>2?.6:1); g.fillStyle=C[0]; g.beginPath(); for(i=0;i<=72;i++){ var z=i/72*PI*2,m=max(0,(R+C[1]))*(.92+.05*sin(z*6+t*2)+.03*sin(z*11-t*3)); g.lineTo(x+cos(z)*m*1.08,y+sin(z)*m*.58); } g.fill(); }); g.lineCap='round'; for(i=0;i<(V.lite?9:20);i++){ var yy=(hs(i,3)-.5)*R*.92,w=Math.sqrt(max(0,1-Math.pow(yy/(R*.58),2)))*R*.95,u=((hs(i,4)+t*(.22+.14*hs(i,5)))%1),X0=x+s*(-w+2*w*u),l=14+16*hs(i,6); g.globalAlpha=a*sin(PI*u)*.9; g.strokeStyle=i%3?'#a8f0fc':'#ffffff'; g.lineWidth=1.3+hs(i,7); g.beginPath(); g.moveTo(X0-l*.5,y+yy); g.quadraticCurveTo(X0-l*.2,y+yy-4,X0,y+yy); g.quadraticCurveTo(X0+l*.2,y+yy+3,X0+l*.5,y+yy-1); g.stroke(); } g.globalAlpha=1; }
X.kind('eu_wave',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,z=p.go==null?min(-.02,p.t-p.hit):p.t-p.go,q=u01(1+z/.36); if(!B||!q||z>.8)return; var b=out((z-(p.fin?.16:.06))*2.2),a=u01((.8-z)*3)*u01(q*5),H=p.h*(p.fin?2.15:1.75)*(.4+.6*out(q))*(1-b*.9),W2=H/(1-b*.9)*1.5*(1+b*.35),front=-(V.calmN?24:96)*(1-q*q)+62*b; B.glow(g,x+p.s*front,y-H*.3,H*.8,'#2ab4e8',.4*a); at(g,x+p.s*front,y+18+p.row*(1-q),0,[p.s,1],function(){ g.globalAlpha=a*.55; stamp(g,euCrestArt(),-W2*.86,-H*.84,W2,H); g.globalAlpha=a; stamp(g,euCrestArt(),-W2*.68,-H,W2,H); }); g.globalAlpha=1; if(z>=0&&z<.6)B.ring(g,x,y+8,20+100*out(z/.6),'#ffffff',1-z/.6,{w:6*(1-z/.6)+.4,sq:.56}); if(p.lite||V.calmN)return; for(var i=0;i<34;i++){ var r2=hs(i,17),k=u01((z+.12)/(.5+.3*hs(i,9))); if(k<=0||k>=1)continue; var X0=x+p.s*(front+20+(r2-.3)*110*k),Y0=y-H*(.9-.5*hs(i,5))*(1-k)-60*k*(1-k)*(1+r2)*2; ball(g,'#8ae8fc',X0,Y0,(2+2.6*hs(i,4))*(1-k*.5)); ball(g,'#ffffff',X0-.5,Y0-.6,(1.2+1.5*hs(i,4))*(1-k*.5)); } }});
// 밀려난 자리까지 흰 포말이 꼬리를 남긴다.
X.kind('eu_wake',{L:1,ink:true,draw:function(g,p,f,time,V){ var B=K.G; if(!B)return; p.pts.forEach(function(o,n){ var A=F(V,o); B.streak(g,o.ax,o.ay+8,A[0],A[1]+8,9*(1-f),'#a8f0ff',1-f); B.splash(g,A[0],A[1]+6,22,f,n,'#eafcff',1); }); g.globalAlpha=1; }});
// 물이 차오른 벌판: 강이 넘쳐 오래 흐르고, 부러진 말뚝과 깃발이 떠다닌다. 왕관처럼 솟은 물기둥이 먼저 친다
X.kind('eu_flood',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,el=f*p.dur,a=env(el,p.dur,.15,1),t=V.calmN?0:time,i,R=(p.big?108:98)*(.8+.2*out(el*3)); if(!B)return; euWater(g,B,x,y+6,R,a,t,V,p.s); for(i=0;i<4;i++){ var h=(t*.4+i/4)%1; B.ring(g,x,y+6,R*h,'#dffaff',(1-h)*.5*a,{w:2,sq:.56}); } for(i=0;i<7;i++){ var z=i*2.4+.5,r2=R*(.4+.45*hs(i,3)),X0=x+cos(z)*r2+5*sin(t+i),Y0=y+6+sin(z)*r2*.52+2*sin(t*2+i); g.globalAlpha=a*.5; ball(g,'#04203c',X0,Y0+4,14,4); g.globalAlpha=a; at(g,X0,Y0,.5*sin(i*3)+.07*sin(t*2+i),1,function(){ if(i%3===1){ g.rotate(1.35); stamp(g,euFlag(),-4,-26,26,38); } else { g.fillStyle='#1c1018'; g.fillRect(-15,-4,30,8); g.fillStyle=grad(g,0,-3,0,3,[0,'#ffd08a',.5,'#b8743a',1,'#6a3c18']); g.fillRect(-14,-3,28,6); } }); g.globalAlpha=a*.8; g.strokeStyle='#ffffff'; g.lineWidth=1.3; g.beginPath(); g.ellipse(X0,Y0+4,17+2*sin(t*3+i),4.4,0,0,7); g.stroke(); } g.globalAlpha=1; }});
X.kind('eu_crown',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){ var el=f*p.dur,h=sin(PI*f),R=52+38*f; if(!K.G||!Q.b.crown)return; [false,true].forEach(function(fr){ Q.b.crown(g,x,y+8,R,(p.big?104:88)*h*(fr?.5:1),15,['#0c3a78','#2a9ad8','#f0fcff'],1-u01((f-.7)/.3),fr); }); }});
both(function(big){ K.reg('euljimundeok',big,{ motion: big ? '깃발 셋으로 부르고 둑 셋 트기' : '물러나 불러들이고 둑 트기',
  cast:function(c){
    open(c).dim(c.Z-.1).castPose(EU.b).pose('back',.6,7).sfx('open');
    c.gates=c.T.slice(1).map(function(T,i){
      var h={s:i===1?-1:1,row:big?[13,4,-10][i]:6,side:big&&i<2,hit:T};
      c.at(T-.36,function(){
        if(c.cancelled||c.V.skOver)return;
        c.sfx('water');
        h.wave=c.fx('eu_wave',{x:c.cx,y:c.cy,s:c.s*h.s,h:big?[32,45,70][i]:63,row:h.row,fin:!h.side,lite:c.lite,hit:.36,dur:1.1,battleOnly:true});
      });
      return h;
    });
    c.bed=c.fx('eu_bed',{x:c.cx,y:c.cy,s:c.s,lite:c.lite,gates:c.gates,dur:c.Z+.61,battleOnly:true});
  },
  beat:function(c,i,L){ if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동

    if(!i){c.boom('shout').shake(.12);return;}
    var h=c.gates[i-1],pts=[];
    if(h.wave)h.wave.go=h.wave.t;
    if(L){
      bang(c,big,'water',c.cx,c.cy,EU.w,[EU.b,EU.l,EU.w],c.s>0?0:PI,1.3);
      c.sfx('quakeHit');
      c.hits(function(x,y,n,u){pts.push({tid:u.id,lx:x,ly:y,ax:16*x+8,ay:16*y+4});},8);
      c.fx('eu_wake',{pts:pts,dur:.7,battleOnly:true}); c.fx('eu_flood',{x:c.cx,y:c.cy,s:c.s,big:big,dur:4.4,battleOnly:true}); c.fx('eu_crown',{x:c.cx,y:c.cy,big:big,dur:.95,battleOnly:true}); c.wash('#0c3a7a',.3,.9).flash('#eafcff',.06);
    }else c.boom('water').shake(.22);
    chips(c,[EU.l,EU.w],5);
  },
  cancel:function(c){
    c.cancelled=true;
    if(c.bed)c.bed.dur=c.bed.t+.12;
    c.gates.forEach(function(h){if(h.wave&&h.wave.go==null)h.wave.dur=h.wave.t;});
  }
}); });

// ───────── 온달 ─────────
var ON={k:'#251c2d',d:'#683945',e:'#ac6040',b:'#f29e4f',g:'#ffda75',w:'#fffae3',r:'#ed3f30',s:'#88dae7'};
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 제 말을 크게 달려 결이 살아 있는 나무칼로 들이받고, 말발굽 자리마다 들꽃이 피어 꽃길이 오래 남는다. 각성은 산비탈이 통째로 무너져 바위가 굴러 쌓인다
function onSword(big) { return bake('on_sword' + (big ? 1 : 0), 190, 44, function (q) { var C = big ? ['#123a4a', '#eaffff', '#8ae4f0', '#3a8aa0'] : ['#2c140a', '#ffe8c0', '#d89a58', '#8a5024'], i; function b(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(48, 10 + m); q.lineTo(150, 8 + m); q.quadraticCurveTo(178, 12 + m, 189 - m * 1.6, 22); q.quadraticCurveTo(178, 32 - m, 150, 36 - m); q.lineTo(48, 34 - m); q.fill(); } b(0, C[0]); b(2, grad(q, 0, 10, 0, 34, [0, C[1], 0.3, C[2], 1, C[3]])); q.strokeStyle = C[3]; q.lineWidth = 1.3; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(52, 13 + i * 3.6); q.bezierCurveTo(90, 11 + i * 4 + 3 * hs(i, 2), 130, 16 + i * 2.6, 172, 17 + i * 2); q.stroke(); } [[88, 22], [132, 20]].forEach(function (c) { q.beginPath(); q.ellipse(c[0], c[1], 6, 3, 0, 0, 7); q.stroke(); q.beginPath(); q.ellipse(c[0], c[1], 3, 1.4, 0, 0, 7); q.stroke(); }); q.fillStyle = '#ffffff90'; q.fillRect(54, 12, 94, 1.6); q.fillStyle = C[0]; q.fillRect(40, 1, 11, 42); q.fillStyle = grad(q, 0, 2, 0, 42, [0, '#fff0a8', 0.5, '#e8a83a', 1, '#8a5410']); q.fillRect(42, 3, 7, 38); q.fillStyle = C[0]; q.fillRect(2, 15, 40, 14); q.fillStyle = '#c8321c'; q.fillRect(4, 17, 36, 10); q.fillStyle = '#ffb08a'; for (i = 0; i < 5; i++) { q.save(); q.translate(8 + i * 7, 22); q.rotate(0.6); q.fillRect(-1, -6, 2, 12); q.restore(); } }); }
function onGallop(g,p,r,q,V){ var B=K.G,i; if(!B)return; B.glow(g,10,-6,64,p.big?ON.s:ON.g,.3+.3*q); g.save(); g.translate(0,26); var A=g.globalAlpha; for(i=2;i>=0;i--){ g.globalAlpha=A*(i?.22:1); g.save(); g.translate(-i*17*q,0); if(Q.b.rider&&V&&V.vu[p.uid])Q.b.rider(g,V,p.uid,false,64,Math.floor(r*1.4)%4); g.restore(); } g.globalAlpha=A; g.restore(); at(g,16,0,-(1.24-p.st*.56)*(1-out((q-.72)*4))*.8+.1*q,1,function(){ if(q>.3)B.streak(g,-60*q,0,92,0,18,p.big?'#bff6ff':'#ffd98a',.8*q); stamp(g,onSword(p.big),-16,-11,96,22); B.flare(g,74,0,26*q,'#ffffff',q,.4); }); }
function onRun(p){var t=u01((p.t/p.go-.22)/.78);return t*(.65+.35*t);}
function onBend(p,q){return (2-p.st)*5.5*sin(3*PI*q);}
X.kind('on_ride',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var q=onRun(p),t=p.t,hold=u01(t/p.go*4)*(1-q),s=cos(p.a)<-.1?-1:1,w=onBend(p,q),
    r=V.calmN?0:q*14,a=env(t,p.dur,.08,.18),d=q*p.len-5*hold;
  var X0=x+cos(p.a)*d-sin(p.a)*w,Y0=y+sin(p.a)*d+cos(p.a)*w-24-(p.big?11:0)*hold-2*sin(r);
  at(g,X0,Y0,sin(p.a)*.64,[s,1],function(){
    g.globalAlpha=a;
    if(!p.lite&&!V.calmN&&q>0)for(var i=0;i<8;i++){
      var z=hs(i,22);
      if(K.G)K.G.streak(g,-60-60*z,-20+48*hs(i,32),-20-30*z,-20+48*hs(i,32),3,i%2?ON.g:ON.w,.7*q);
    }
    g.rotate(V.calmN?0:-.3*hold+.02*w);onGallop(g,p,r,q,V);
  });
}});
// 길이 꺾여도 말발굽은 늘 달린 자리 뒤에 찍힌다. 발을 뗀 자리에서 들꽃이 핀다.
function onFlower(k){ return bake('on_flower'+k,30,44,function(q){ var C=[['#8a1c3a','#ff8aa4','#ffe0e8'],['#8a5a0c','#ffd24a','#fffbd0'],['#3a3a8a','#a8b4ff','#f0f4ff'],['#8a3a0c','#ff9a4a','#fff0d0']][k],i; q.strokeStyle='#1c4a24'; q.lineWidth=3.4; q.lineCap='round'; q.beginPath(); q.moveTo(15,43); q.quadraticCurveTo(12,30,15,16); q.stroke(); q.strokeStyle='#6ac85a'; q.lineWidth=1.8; q.stroke(); [[7,32,.7],[22,35,-.7]].forEach(function(c){ q.fillStyle='#1c4a24'; q.beginPath(); q.ellipse(c[0],c[1],8,3.6,c[2],0,7); q.fill(); q.fillStyle='#8ae06a'; q.beginPath(); q.ellipse(c[0],c[1],6.4,2.4,c[2],0,7); q.fill(); }); for(i=0;i<6;i++){ q.save(); q.translate(15,14); q.rotate(i*PI/3); q.fillStyle=C[0]; q.beginPath(); q.ellipse(0,-7.4,4.6,6.4,0,0,7); q.fill(); q.fillStyle=grad(q,0,-13,0,0,[0,C[2],1,C[1]]); q.beginPath(); q.ellipse(0,-7.4,3.5,5.3,0,0,7); q.fill(); q.restore(); } q.fillStyle='#8a4a0c'; q.beginPath(); q.arc(15,14,4.2,0,7); q.fill(); q.fillStyle='#ffe07a'; q.beginPath(); q.arc(14.6,13.5,3,0,7); q.fill(); }); }
X.kind('on_tracks',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,q=onRun(p),n=Math.ceil(p.len/9),a=env(p.t,p.dur,.06,.9),t=V.calmN?0:time,i,A=[]; if(!B)return; frame(g,x,y+10,p.a,function(){ var P=[]; for(i=0;i<=24;i++){ var u=i/24; if(u>q+.02)break; P.push([p.len*u,onBend(p,u)]); } if(P.length>1)[['#d8b87a',13],['#8a6438',11],['#4a3018',7]].forEach(function(C){ g.globalAlpha=a*.85; g.fillStyle=C[0]; band(g,P,function(v){ return C[1]*Math.pow(sin(PI*min(1,.08+v*.9)),.4)*(.9+.2*hs(Math.round(v*24),5)); }); }); for(i=0;i<=n;i++){ u=i/n; var h=u01((q-u)*5+max(0,p.t-p.go)*6); if(!h)break; var w=onBend(p,u); g.globalAlpha=a*h; at(g,p.len*u,w+(i%2?5:-5),Math.atan2(onBend(p,u+.04)-w,p.len*.04),1,function(){ [['#1c0e06',3.6],['#c89a5a',1.3]].forEach(function(C){ g.strokeStyle=C[0]; g.lineWidth=C[1]; g.beginPath(); g.arc(0,0,4.6,-2.2,2.2); g.stroke(); }); }); } });
  if(p.big)return; for(i=0;i<(p.lite?14:46);i++){ var u2=hs(i,3),g2=B.back(u01((p.t-p.go*.5-u2*p.go*.6)*3)); if(g2<=0)continue; var d=p.len*(.02+u2*1.04),w2=(i%2?1:-1)*(13+34*hs(i,5)); A.push([x+cos(p.a)*d-sin(p.a)*w2,y+10+sin(p.a)*d+cos(p.a)*w2*.8,i,g2]); } A.sort(function(q,w){ return q[1]-w[1]; }); A.forEach(function(c){ var s=(.7+.35*hs(c[2],6))*c[3]; B.soft(g,c[0],c[1],8,'#0c1c08',.5*a,.4); at(g,c[0],c[1],.09*sin(t*2+c[2]),1,function(){ g.globalAlpha=a; stamp(g,onFlower(c[2]%4),-15*s*.52,-43*s*.52,30*s*.52,44*s*.52); }); }); g.globalAlpha=1; B.drift(g,x+cos(p.a)*p.len*.5,y+20+sin(p.a)*p.len*.5,p.len+40,90,t,5,['#ffb0c4','#fff4d0','#ffd98a'],V.lite?5:15,a,{s:2.6,fall:.3,sway:9}); }});
// 비탈의 켜를 드러낸 뒤, 첫 타격에서 돌이 굴러간다. 다음 타격에서만 깨뜨린다.
function onSlope(){ return bake('on_slope',260,130,function(q){ var i,k,C=[['#1c1018',0],['#8a5a34',4],['#b87a44',14],['#6a4024',30],['#a86a3a',42],['#54301a',58]]; C.forEach(function(c){ q.fillStyle=c[0]; q.beginPath(); q.moveTo(0,20+c[1]*.9); for(i=0;i<=26;i++) q.lineTo(i*10,8+c[1]+i*2.3+5*hs(i,c[1]+1)-(i<5?0:0)); q.lineTo(260,100); for(i=26;i>=0;i--) q.lineTo(i*10,118-3*hs(i,7)-(c[1]?3:0)); q.fill(); }); for(i=0;i<26;i++){ var x=10+236*hs(i,3),y=20+x*.22+10*hs(i,4); q.fillStyle='#1c3a1c'; q.beginPath(); q.ellipse(x,y,9+6*hs(i,5),4,0,0,7); q.fill(); q.fillStyle=i%2?'#8ac84a':'#b8e06a'; q.beginPath(); q.ellipse(x-1,y-1.4,7+5*hs(i,5),2.6,0,0,7); q.fill(); } for(k=0;k<20;k++){ q.fillStyle=k%2?'#2c180c':'#d8a868'; q.beginPath(); q.ellipse(14+232*hs(k,8),52+50*hs(k,9),3+4*hs(k,6),1.8+2*hs(k,6),0,0,7); q.fill(); } q.globalCompositeOperation='destination-out'; q.fillStyle=grad(q,0,0,70,0,[0,'#000000',1,'#00000000']); q.fillRect(0,0,70,130); q.fillStyle=grad(q,180,0,260,0,[0,'#00000000',1,'#000000']); q.fillRect(180,0,80,130); }); }
X.kind('on_slide',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,q=out(p.t/p.go),L2=p.len*1.12; if(!B)return; B.soft(g,x+cos(p.a)*p.len*.5,y+sin(p.a)*p.len*.5,110,'#140a04',.6*env(p.t,p.dur,.1,.8),.6); frame(g,x,y+6,p.a,function(){ var a=env(p.t,p.dur,.1,.8),C=onSlope(); g.globalAlpha=a; if(C&&q>.01)g.drawImage(C,0,0,C.width*q,C.height,-34,-38,(L2+34)*q,86); }); g.globalAlpha=1; }});
function onStone(g){ stamp(g,bake('on_rock',60,56,function(q){ stamp(q,ocRock(1),0,0); q.globalCompositeOperation='multiply'; q.fillStyle=grad(q,0,0,0,56,[0,'#ffe0b0',.6,'#d8a068',1,'#8a5a34']); q.fillRect(0,0,60,56); q.globalCompositeOperation='destination-in'; stamp(q,ocRock(1),0,0); }),-13,-12,26,24); }
X.kind('on_rocks',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,t=p.t,q=u01(t/p.go),a=env(t,p.dur,.06,.15),n=p.lite?6:14; if(!B)return; frame(g,x,y,p.a,function(){ for(var i=0;i<n;i++){ var z=hs(i,6),k=u01((q-z*.22)/.78),d=-20+(p.len+30-p.len*i/n)*k,w=(hs(i,11)-.4)*44-40*(1-k)-(V.calmN?0:18*Math.abs(sin(PI*k*2))),s=(i===0?2.6:.9+z*1.3); B.soft(g,d-16,w+10,16*s*.6,'#c8a070',.6*a,.7); g.globalAlpha=a; at(g,d,w,V.calmN?0:k*9+i,s*a,function(){onStone(g);}); } }); g.globalAlpha=1; }});
X.kind('on_break',{L:1,ink:true,draw:function(g,p,f,time,V){ var B=K.G; if(!B)return; p.pts.forEach(function(P,i){ B.hit(g,P[0],P[1],p.rock?26:24,f,p.big?ON.s:'#ffc86a',i); if(!p.rock)B.slash(g,P[0],P[1],-.5,36,f,'#ffe0a0',{arc:2.3,w:.34}); for(var j=0;j<(p.lite?2:5);j++){ var k=i*6+j,z=hs(k,7),X0=P[0]+(z-.5)*80*out(f),Y0=P[1]+10*f-4*f*(1-f)*(V.calmN?4:20+hs(k,5)*40); g.globalAlpha=u01((1-f)*2); if(p.rock)at(g,X0,Y0,V.calmN?0:f*7+j,.5+.5*z,function(){onStone(g);}); else { g.fillStyle=j%2?'#8a5024':'#ffe0a0'; at(g,X0,Y0,f*9+j,1,function(){ g.fillRect(-5,-1.4,10,2.8); }); } } g.globalAlpha=1; }); }});
// 남는 자리. 기본: 나무칼이 그은 자국과 꽃길 (on_tracks). 각성: 무너진 비탈 끝에 바위가 둑처럼 쌓이고 흙먼지가 걷힌다
X.kind('on_rubble',{L:0,ink:true,battleOnly:true,draw:function(g,p,f,time,V,x,y){ var B=K.G,el=f*p.dur,a=1-u01((el-p.dur+1)/1),i,A=[],R=76,t=V.calmN?0:time; if(!B)return; y+=6; B.soft(g,x,y,R*1.4,'#140a04',.7*a,.62); [['#2c180c',1.02],['#9a6a3c',.98],['#6a4224',.9]].forEach(function(C,n){ g.globalAlpha=a; g.fillStyle=C[0]; g.beginPath(); for(i=0;i<=40;i++){ var z=i/40*PI*2,m=R*C[1]*out(el*6)*(.9+.14*hs(i%40,n)); g.lineTo(x+cos(z)*m*1.1,y+sin(z)*m*.6); } g.fill(); }); for(i=0;i<22;i++){ var z2=i*2.4,r2=R*(i<5?.3:.55+.42*hs(i,4)); A.push([x+cos(z2)*r2*1.08,y+sin(z2)*r2*.58,i]); } A.sort(function(q,w){ return q[1]-w[1]; }); A.forEach(function(c){ var b=u01((el-.01*c[2])*4),s=.7+.9*hs(c[2],6); if(b<=0)return; B.soft(g,c[0],c[1]+6*s,15*s,'#0c0604',.6*a,.5); g.globalAlpha=a; at(g,c[0],c[1]-50*(1-b*b),hs(c[2],8)*6,s,function(){onStone(g);}); }); B.dust(g,x,y,el/2.4,3,a*(1-u01(el/2.4)),1,['#8a6a44','#c8a474','#f0dcb8']); g.globalAlpha=1; }});
both(function(big){K.reg('ondal',big,{motion:big?'산비탈을 타고 산사태 몰고 오기':'쓸수록 곧아지는 나무칼 돌진',
  cast:function(c){
    open(c).castPose(ON.b).dim(.19).sfx('step');
    var st=big?2:min(2,(c.u._wiN||1)-1),go=c.T[0];
    c.onPieces=[];
    c.onPiece=function(k,span,dur){
      var p=c.fx(k,{uid:c.u.id,x:c.o[0],y:c.o[1],a:c.a0,len:16*(c.tiles.length||c.S.len),st:st,big:big,lite:c.lite,go:span,dur:dur,battleOnly:true});
      if(p)c.onPieces.push(p);
      return p;
    };
    if(big){c.sfx('quakeHit');c.onPiece('on_slide',go,c.Z+2.6);}
    c.onPiece('on_tracks',go,big?c.Z+2.4:go+4.4);
    c.onPiece('on_ride',go,go+.22);
  },
  beat:function(c,i,L){ if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동

    var pts=[],rock=big&&L;
    c.boom(rock?'quakeHit':'slash').shake(L ? .34 : .26).stop(.05);
    if(big&&!L){c.sfx('boom');c.onRocks=c.onPiece('on_rocks',c.Z-c.T[0],c.Z-c.T[0]+.25);}
    if(rock&&c.onRocks)c.onRocks.dur=c.onRocks.t+.15;
    c.hits(function(x,y){pts.push([16*x+8,16*y+8]);},6);
    var mark=c.fx('on_break',{pts:pts,rock:rock,big:big,lite:c.lite||c.calm,dur:rock ? .7 : .45,battleOnly:true});
    if(mark)c.onPieces.push(mark);
    if(rock){ c.onPiece('on_rubble',0,0); var rb=c.onPieces[c.onPieces.length-1]; if(rb&&rb.kind!==0){ rb.x=c.cx; rb.y=c.cy; rb.dur=4.4; } c.wash('#6a3c14',.28,.9); } else if(L)c.wash('#8a5a14',.22,.8);
  },
  cancel:function(c){c.onPieces.forEach(function(p){p.dur=p.t;});}
});});
})();
