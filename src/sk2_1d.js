// 필살기 대개편 (sk2) 1번 몫 ④: 양만춘 · 사이타마 · 킹 · 무면 라이더 · 타츠마키 · 가로우 · 브리엔느 · 드로고 · 오베린 · 나이트 킹 · 나래 · 온유 · 무영
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-1.json. 붓은 sk2_1a.js 의 DS.sk2w
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx, Q = DS.sk2w, FX = DS.WI_FX2; if (!K || !Q) return;
var say = Q.say, by = Q.by, sub = K.sub;
function H(m, s, b, o) { var e = { t: 'dmg', m: m }; if (s) e.hitShare = s; if (b) e.b = b; for (var k in o) e[k] = o[k]; return e; }
function M(m, s, b, o) { var e = H(m, s, b, o); e.type = 'magic'; return e; }
function ids(a, b) { return a.id < b.id ? -1 : 1; }
// 흩어진 적을 한 덩어리로 (타츠마키): 고른 적들의 한가운데로 모아 세운다
FX.sk1Clump = FX.sk1Clump || function (sim, u, e, T, pw, c, tgt, top, tiles) {
  var L = T.filter(function (v) { return !v.dead && v.side !== u.side; }).sort(ids), x = 0, y = 0; if (L.length < 2) return;
  L.forEach(function (v) { x += v.x; y += v.y; }); x = Math.round(x / L.length); y = Math.round(y / L.length);
  L.sort(function (a, b) { return Math.abs(a.x - x) + Math.abs(a.y - y) - Math.abs(b.x - x) - Math.abs(b.y - y) || ids(a, b); }).forEach(function (v) { if (Math.abs(v.x - x) + Math.abs(v.y - y) > 1) Q.put(sim, v, x, y); });
  if (tiles) { tiles.length = 0; L.forEach(function (v) { tiles.push([v.x, v.y]); }); }      // 뒤의 박자는 뭉친 자리를 친다
};

// ───────── 양만춘 · 설치: 흙 성벽을 쌓고 그 위에 궁수를 세운다 ─────────
K.pet('ym_wall', { name: '성 위의 궁수', size: 1.5, base: 'm_archer', sprite: 'sk2_ym_wall', rise: 'ym_build', c: ['#d8a860', '#5a4024', '#fff0c8'], still: true, hp: 1.7, taunt: { r: 2, dur: 3, every: 4 } });
K.hero('yangmanchun', { arch: 'turret', c: ['#e8b45a', '#5a4024', '#fff6dc'],
  base: { name: '안시성의 화살', tg: 'enemy', rng: [2, 9], fx: 'mark', ic: 'mark', beats: [0.55, 1.25],
    eff: [H(1.75, 0, 1), { t: 'wPet', pet: 'ym_wall', n: 1, dur: 9, cap: 2, k: 0.6, ka: 0.42, kh: 1 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 1 }, { t: 'buff', s: 'atk', p: -30, dur: 10, b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '흙 가마니를 쌓아 성벽을 세우고 활 든 백성이 올라선다. 9초 동안 길을 막고 쏜다. 나는 멀리 있는 적의 눈을 겨눠 175%, 표식(+25%), 공격 −30% (10초), 게이지 −40.' },
  aw: { name: '여든여드레의 성', tg: 'enemy', rng: [2, 9], fx: 'mark', ic: 'mark', beats: [0.55, 1.6],
    eff: [H(2.45, 0, 1), { t: 'wPet', pet: 'ym_wall', n: 2, dur: 12, cap: 2, k: 0.6, ka: 0.24, kh: 1.2 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'buff', s: 'atk', p: -40, dur: 12, b: 1 }, { t: 'gauge', v: -50, b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2 }],
    desc: '해와 달이 성 위를 여러 번 지난다. 궁수가 선 성벽 둘이 12초 동안 버티며 쏜다. 내 화살은 245%, 표식(+30%), 공격 −40% (12초), 게이지 −50. 둘레 2칸 아군 방어 +20% (12초).' } });

// ───────── 사이타마 · 한 방: 툭 치고, 한 박자 뒤에 갈라진다 ─────────
var MX = { type: 'magic', stat: 'mix' };
K.state('sa_awe', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; K.near(sim, u, 2, u, true).sort(ids).forEach(function (v) { K.away(sim, u, v, 1); }); } });
K.hero('saita', { arch: 'snipe', c: ['#ffe14a', '#c8302a', '#ffffff'],
  base: { name: '보통 펀치', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [1.35],
    eff: [H(3.6, 0, 0, MX), { t: 'knock', n: 2 }],
    desc: '장바구니를 든 채 하품하며 툭. 아무 일도 없다. 어라? 한 박자 뒤 등 뒤 풀밭까지 화면 끝으로 갈라진다. 기공 360%, 두 칸 밀어낸다.' },
  aw: { name: '진심 펀치', tg: 'enemy', rng: [1, 3], fx: 'fist', ic: 'brace', beats: [0.4, 1.15],
    eff: [H(4.6, 0, 1, MX), { t: 'wState', s: 'sa_awe', dur: 0.4, to: 'self' }, { t: 'knock', n: 3, b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '장바구니를 살며시 내려놓는다. 둘레 2칸 적이 저도 모르게 한 걸음 물러선다. 1초를 모아 진심으로 한 방. 하늘이 두 쪽 난다. 기공 460%, 세 칸 밀어내고 게이지 −40.' } });

// ───────── 킹 · 울림: 심장 소리만으로 아군은 든든해지고 적은 물러선다 ─────────
K.state('kg_scare', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; K.near(sim, u, 3, u, true).sort(function (a, b) { return K.dist(u, b) - K.dist(u, a) || ids(a, b); }).forEach(function (v) { K.away(sim, u, v, 1); }); } });
function thump(m, n, g, a) { var L = [], i; for (i = 0; i < n; i++) L.push({ t: 'heal', m: m / n, b: i }); L.push({ t: 'gauge', v: g, b: n - 1 }, { t: 'buff', s: 'atk', p: a[0], dur: a[1], b: n - 1 }); return L; }
K.hero('king', { arch: 'hymn', c: ['#ffcf4a', '#6a1c1c', '#fff4d8'],
  base: { name: '킹 엔진', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.5, 1.0, 1.4, 1.8],
    eff: thump(1.1, 4, 30, [15, 10]).concat([{ t: 'wState', s: 'kg_scare', dur: 0.4, to: 'self' }]),
    desc: '쿵. 쿵. 가만히 서 있는데 심장 소리가 땅을 울린다. 네 번에 나눠 모든 아군을 마공의 110%만큼 회복, 게이지 +30, 공격 +15% (10초). 둘레 3칸 적은 겁먹고 한 칸 물러선다. (사실 무릎이 떨린다)' },
  aw: { name: '연옥무쌍폭열파동포', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.5, 0.9, 1.3, 1.6, 1.9, 2.2],
    eff: thump(1.5, 6, 40, [20, 12]).concat([{ t: 'cleanse', b: 5 }, { t: 'wHold', dur: 1, to: 'foe', r: 4, b: 5 }]),
    desc: '무서운 이름을 외친다. 하늘이 떨리고, 아무것도 안 나간다. 그런데 다들 힘이 난다! 여섯 번에 나눠 마공의 150%만큼 회복, 상태 이상 풀기, 게이지 +40, 공격 +20% (12초). 둘레 4칸 적은 1초 웅크린다.' } });

// ───────── 무면 라이더 · 되받기: 쓰러져도 한 번은 다시 일어난다 ─────────
K.state('mm_stand', { every: 0.1, k: 'mm_stand', tick: function (sim, u, st) { if (!st.n && !u._wEnd) { st.n = 1; st.up = 1; st.until = sim.t + 0.05; } },
  end: function (sim, u, st, why) { if (u.dead || why === 'dead' || sim.result) return; say(sim, u, st.sid, u, 'mm_rise', sub(sim, u, st.sid, u, { r: 1, eff: [H(st.e.m)], push: 1 })); } });
K.hero('mumen', { arch: 'counter', c: ['#6ab04a', '#3a3a30', '#fff6d0'],
  base: { name: '저스티스 크래시', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.75],
    eff: [H(2), { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'self' }, { t: 'wEndure', dur: 5, to: 'self' }, { t: 'wState', s: 'mm_stand', dur: 5, to: 'self', m: 1.3 }],
    desc: '따르릉! 자전거로 직선 5칸을 들이받아 200%. 두 팔 벌려 선다. 5초 도발, 보호막 80%. 그사이 쓰러질 피해를 한 번 버틴다. 일어나며 둘레 1칸에 130%.' },
  aw: { name: '저스티스 태클', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.55, 1.15, 1.7, 2.35],
    eff: [H(2.8, 0.28), H(2.8, 0.2, 1), H(2.8, 0.2, 2), H(2.8, 0.32, 3), { t: 'wHold', dur: 1.2, b: 3 }, { t: 'taunt', dur: 6, b: 3 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'self', b: 3 }, { t: 'wEndure', dur: 6, to: 'self' }, { t: 'wState', s: 'mm_stand', dur: 5, to: 'self', m: 0.9, b: 3 }],
    desc: '고장 난 자전거를 던지고 몸으로 민다. 직선 5칸에 모두 270%, 1.2초 묶고 6초 도발, 보호막 120%. 쓰러질 피해를 한 번 버티고, 일어나며 둘레 1칸에 90%.' } });

// ───────── 타츠마키 · 끌어모으기: 손가락 하나로 뭉쳐 비튼다 ─────────
var TM = { type: 'magic', stat: 'atk' };
K.hero('tatsumaki', { arch: 'gather', c: ['#5af0a0', '#14503a', '#eafff4'],
  base: { name: '염력 비틀기', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun', beats: [0.55, 0.95, 1.3, 1.85],
    eff: [H(2.1, 0.2, 0, TM), { t: 'wHold', dur: 1.3 }, { t: 'sk1Clump' }, H(2.1, 0.2, 1, TM), H(2.1, 0.2, 2, TM), H(2.1, 0.42, 3, TM), { t: 'buff', s: 'atk', p: -20, dur: 9, b: 3 }],
    desc: '손가락을 까딱. 적 넷까지 초록빛에 싸여 떠올라 한 덩어리로 뭉친다. 빨래 짜듯 두 번 비틀고 바닥에 내던진다. 바위도 톡. 모두 기공 215%, 공격 −20% (9초).' },
  aw: { name: '공포의 회오리', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun', beats: [0.6, 1.6, 2.4],
    eff: [H(2.5, 0.26, 0, TM), { t: 'wHold', dur: 1.5 }, { t: 'sk1Clump' }, H(2.5, 0.5, 1, TM), H(2.5, 0.26, 2, TM), { t: 'buff', s: 'atk', p: -25, dur: 10, b: 2 }, { t: 'heal', m: 0.8, to: 'ally', r: 3, b: 2 }],
    desc: '땅을 통째로 뜯어 올린다. 적 넷까지 땅덩이에 실어 하늘에서 손뼉 치듯 맞부딪치고, 돌을 쏟는다. 모두 기공 255%, 공격 −25% (10초). 돌은 아군을 비켜 간다. 둘레 3칸 아군 80% 회복.' } });

// ───────── 가로우 · 휩쓸기: 에워싼 적 사이를 물처럼 돌며 흘려 보낸다 ─────────
K.state('ga_flow', { every: 9, pre: function (sim, u, dmg, src, o, st) {
  if (!src || src.dead || o.soft || o.skill || K.dist(u, src) > 1) return dmg;
  var v = K.near(sim, u, 2, u, true).filter(function (w) { return w !== src; }).sort(function (a, b) { return K.dist(src, a) - K.dist(src, b) || ids(a, b); })[0]; if (!v) return dmg;
  K.deal(sim, u, v, dmg * 0.5, o.type); say(sim, u, st.sid, v, 'ga_pass', [v.id]); return dmg * 0.5; } });
K.hero('garou', { arch: 'sweep', c: ['#58c8f0', '#1c2a5a', '#f2fbff'],
  base: { name: '유수암쇄권', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'brace', beats: [0.45, 0.8, 1.15, 1.5, 2.1],
    eff: [H(1, 0.09), { t: 'wState', s: 'ga_flow', dur: 4, to: 'self' }, H(1, 0.09, 1), H(1, 0.09, 2), H(1, 0.09, 3), H(1, 0.22, 4)],
    desc: '물처럼 흘러 둘레 2칸의 적 사이를 한 바퀴 돈다. 네 번 스치고, 지나온 물길이 바위처럼 굳어 터진다. 모두 60%. 4초 동안 곁의 평타는 절반만 맞고, 절반은 옆 적에게 흘린다.' },
  aw: { name: '흐름을 거스르는 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'brace', beats: [0.4, 0.75, 1.1, 1.45, 2.2],
    eff: [H(1.2, 0.09), { t: 'wState', s: 'ga_flow', dur: 5, to: 'self' }, H(1.2, 0.09, 1), H(1.2, 0.09, 2), { t: 'wPullTo', r: 2, n: 1, b: 2 }, H(1.2, 0.09, 3), H(1.2, 0.26, 4)],
    desc: '물살이 붉어지고 거꾸로 돈다. 두 바퀴를 돌며 둘레 2칸 적을 1칸씩 끌어들이고 한가운데서 터뜨린다. 모두 75%. 5초 동안 곁의 평타는 절반만 맞고, 절반은 옆 적에게 흘린다.' } });

// ───────── 브리엔느 · 되받기: 한 사람과 실로 이어져 그 몫을 대신 받는다 ─────────
K.state('br_oath', { every: 9, k: 'br_oath', pre: function (sim, v, dmg, src, o, st) { var u = by(sim, st); if (!u || u === v || o.soft || K.dist(u, v) > 8) return dmg; K.deal(sim, src || v, u, dmg * st.e.p, o.type); say(sim, u, st.sid, u, 'br_block', [u.id]); return dmg * (1 - st.e.p); } });
K.state('br_kneel', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; K.near(sim, u, 7, u, false).filter(function (v) { return v !== u && v.role !== 'summon'; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || ids(a, b); }).slice(0, st.e.n).forEach(function (v) { K.put(sim, v, 'br_oath', { dur: st.e.sec, by: u, sid: st.sid, e: { p: st.e.p } }); }); } });
K.hero('brienne', { arch: 'counter', c: ['#7ab8ff', '#28406a', '#ffffff'],
  base: { name: '맹세를 지키는 칼', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.55, 1.5],
    eff: [H(1.8, 0.46), { t: 'wState', s: 'br_kneel', dur: 0.4, to: 'self', n: 1, p: 0.5, sec: 8 }, { t: 'taunt', dur: 5 }, { t: 'buff', s: 'shd', m: 0.9, stat: 'atk', dur: 10, to: 'ally', r: 2 }, H(1.8, 0.54, 1)],
    desc: '가장 다친 아군 앞에 무릎 꿇고 맹세한다. 8초 동안 그 아군이 받을 피해의 절반을 내가 받는다. 방패를 박고 크게 휘둘러 둘레 2칸에 모두 180%, 5초 도발. 둘레 2칸 아군 보호막 90%.' },
  aw: { name: '기사의 서약', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.55, 1.6],
    eff: [H(2.3, 0.36), { t: 'wState', s: 'br_kneel', dur: 0.4, to: 'self', n: 3, p: 0.3, sec: 10 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'shd', m: 1.26, stat: 'atk', dur: 12, to: 'ally', r: 3 }, H(2.3, 0.64, 1)],
    desc: '푸른 실이 아군 셋에게 이어진다. 10초 동안 저마다 받을 피해의 30%를 내가 받는다. 방패를 박고 달빛 칼을 휘둘러 둘레 2칸에 모두 230%, 6초 도발. 둘레 3칸 아군 보호막 125%.' } });

// ───────── 드로고 · 돌파: 한 적의 둘레를 빙빙 돌며 조여 든다 ─────────
K.state('dr_dust', { every: 9, k: 'dr_dust', pre: function (sim, u, dmg, src, o, st) { return src && K.dist(u, src) > 1 ? dmg * 0.6 : dmg; } });
K.hero('drogo', { arch: 'dash', c: ['#e8c890', '#6a3a1c', '#fffbe8'],
  base: { name: '초승달 칼', tg: 'enemy', rng: [1, 5], leap: true, fx: 'thrust', ic: 'hunt', beats: [0.45, 0.85, 1.2, 1.75],
    eff: [H(3.4, 0.18), { t: 'buff', s: 'def', p: -25, dur: 12 }, { t: 'wState', s: 'dr_dust', dur: 3, to: 'self' }, H(3.4, 0.18, 1), H(3.4, 0.18, 2), H(3.4, 0.46, 3)],
    desc: '휘파람을 불고 말을 달려 한 적의 둘레를 빙빙 돈다. 휜 칼로 세 번 스치고 뛰어내리며 내리긋는다. 모두 340%, 방어 −25% (12초). 먼지 벽이 3초 동안 먼 곳의 공격을 40% 막는다.' },
  aw: { name: '자르지 않은 머리', tg: 'enemy', rng: [1, 5], leap: true, fx: 'thrust', ic: 'hunt', beats: [0.4, 0.7, 0.95, 1.15, 1.35, 2.0],
    eff: [H(4.3, 0.1), { t: 'buff', s: 'def', p: -35, dur: 14 }, { t: 'wState', s: 'dr_dust', dur: 3, to: 'self' }, H(4.3, 0.1, 1), H(4.3, 0.1, 2), H(4.3, 0.1, 3), H(4.3, 0.1, 4), H(4.3, 0.5, 5), { t: 'gauge', v: -60, b: 5 }],
    desc: '방울이 짤랑인다. 점점 빠르게 다섯 번을 스치면 초승달들이 이어져 둥근 달로 닫힌다. 그 한가운데를 가른다. 모두 430%, 방어 −35% (14초), 게이지 −60. 먼 곳의 공격을 3초 동안 40% 막는다.' } });

// ───────── 오베린 · 난무: 춤추듯 찌르고 돌아서면 독이 돈다 ─────────
function dance(m, n, s, z) { var L = [], i; for (i = 0; i < n; i++) L.push(H(m, s, i)); L.push(H(m, z, n)); return L; }
K.hero('oberyn', { arch: 'flurry', c: ['#e0503a', '#6a1420', '#ffe08a'],
  base: { name: '독사의 춤', tg: 'dir', len: 5, fx: 'slash', ic: 'skewer', beats: [0.45, 0.65, 0.85, 1.05, 1.25, 1.45, 2.1],
    eff: dance(2.6, 6, 0.1, 0.42).concat([{ t: 'buff', s: 'def', p: -25, dur: 9, b: 6 }, { t: 'status', s: 'slow', dur: 6, b: 6 }]),
    desc: '창을 등 뒤로 돌려 받고 인사한다. 발끝으로 돌며 직선 5칸을 여섯 번 찌른다. 창을 꽂고 돌아서면 그제야 독이 한꺼번에 돈다. 모두 260%, 방어 −25% (9초), 6초 둔화.' },
  aw: { name: '누이의 이름을 불러라', tg: 'dir', len: 5, fx: 'slash', ic: 'skewer', beats: [0.4, 0.56, 0.72, 0.88, 1.2, 1.34, 1.48, 1.62, 2.3],
    eff: dance(3.2, 8, 0.08, 0.38).concat([{ t: 'buff', s: 'def', p: -30, dur: 12, b: 8 }, { t: 'status', s: 'slow', dur: 9, b: 8 }, { t: 'knock', n: 1, b: 8 }]),
    desc: '귀에 손을 대고 대답을 기다린다. 없으면 더 빨리 돈다. 직선 5칸을 여덟 번 찌르고, 붉은 비단 길이 뱀이 되어 문다. 모두 320%, 방어 −30% (12초), 9초 둔화, 한 칸 밀기.' } });

// ───────── 나이트 킹 · 군단: 두 팔을 들면 얼어붙은 망자가 일어선다 ─────────
K.state('nk_again', { every: 9, pre: function (sim, v, dmg, src, o, st) { if (st.n || dmg < v.hp) return dmg; st.n = 1; v.hp = Math.max(1, Math.round(v.mhp * 0.5)); say(sim, v, st.sid, v, 'nk_again', []); return 0; } });
K.state('nk_wake', { every: 0.1, tick: function (sim, u, st) { if (st.n++) return; K.pets(sim, u).forEach(function (m) { if (m.pet === 'nk_wight' || m.pet === 'nk_rider') K.put(sim, m, 'nk_again', { dur: 30, by: u, sid: st.sid }); }); } });
K.pet('nk_wight', { name: '망자', size: 1.2, base: 'm_sword', sprite: 'sk2_nk_wight', c: ['#8fe0ff', '#1c2c44', '#f0fbff'], over: { mv: 3 }, hp: 0.9 });
K.pet('nk_rider', { name: '망자 기수', size: 1.5, base: 'm_lancer', sprite: 'sk2_nk_rider', c: ['#8fe0ff', '#1c2c44', '#f0fbff'], over: { mv: 4 }, hp: 1.2 });
K.hero('nightking', { arch: 'legion', c: ['#8fe0ff', '#142238', '#f4fcff'],
  base: { name: '일어나는 망자', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.6, 1.6],
    eff: [H(1.45, 0.6), H(1.45, 0.4, 1), { t: 'wPet', pet: 'nk_wight', n: 2, dur: 18, cap: 3, k: 0.7, ka: 0.84, kh: 0.8, b: 1 }, { t: 'wState', s: 'nk_wake', dur: 0.3, to: 'self', b: 1 }, { t: 'blink', b: 1 }],
    desc: '소리가 사라지고 눈이 내린다. 얼음 창으로 땅을 그어 곁의 적에게 모두 145%. 두 팔을 들면 망자 둘이 일어나 18초 동안 싸운다. 망자는 처음 쓰러지면 한 번 다시 일어난다. 나는 다른 자리로 옮긴다.' },
  aw: { name: '긴 밤', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.6, 2.0],
    eff: [H(2, 0.55), H(2, 0.45, 1), { t: 'gauge', v: -30, b: 1 }, { t: 'wPet', pet: 'nk_wight', n: 2, dur: 22, cap: 4, k: 0.75, ka: 0.92, kh: 0.85, b: 1 }, { t: 'wPet', pet: 'nk_rider', n: 1, dur: 22, cap: 1, k: 0.75, ka: 0.92, kh: 0.9, b: 1 }, { t: 'wReap', pet: 'nk_wight', dur: 12, max: 1, r: 4, k: 0.6, ka: 0.6, kh: 0.5, b: 1 }, { t: 'wState', s: 'nk_wake', dur: 0.3, to: 'self', b: 1 }, { t: 'blink', b: 1 }],
    desc: '해가 진다. 푸른 눈이 하나씩 켜진다. 곁의 적에게 모두 195%, 게이지 −30. 망자 둘과 뼈 말을 탄 기수가 22초 동안 싸우고, 한 번씩 다시 일어난다. 12초 안에 쓰러진 적 하나도 망자가 된다. 나는 자리를 옮긴다.' } });

// ───────── 나래 · 분신: 검은 새가 된 내가 저마다 편지를 배달한다 ─────────
K.pet('nr_shade', { name: '그림자 심부름꾼', size: 1.2, base: 'm_griffin', sprite: 'sk2_nr_shade', c: ['#ff9ad0', '#1a1428', '#fff0fa'], hp: 0.7 });
K.hero('narae', { arch: 'clone', c: ['#ff9ad0', '#1a1428', '#fff4e0'],
  base: { name: '그림자 깃털', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust', beats: [0.7, 1.4],
    eff: [H(1.85, 0.34), H(1.85, 0.66, 1), { t: 'buff', s: 'atk', p: -20, dur: 9, b: 1 }, { t: 'blink', b: 1 }],
    desc: '검은 깃이 모여 나와 똑 닮은 새 셋이 된다. 넷이 저마다 다른 적에게 편지를 건넨다. 펼치면 깃털 칼이 튀어 오른다. 적 넷까지 모두 185%, 공격 −20% (9초). 진짜 나는 엉뚱한 자리에 있다.' },
  aw: { name: '달그늘 편지', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'gust', beats: [0.65, 1.25, 2.1],
    eff: [H(2.3, 0.24), H(2.3, 0.32, 1), H(2.3, 0.3, 2), { t: 'buff', s: 'atk', p: -25, dur: 10, b: 1 }, { t: 'gauge', v: -30, b: 2 }, { t: 'wPet', pet: 'nr_shade', n: 2, at: 'tgt', dur: 6, cap: 2, k: 0.5, ka: 0.42, kh: 0.4, b: 1 }, { t: 'blink', b: 2 }],
    desc: '편지를 건네고 답장을 기다린다. 없으면 콕. 달이 뜨면 모두 달을 가로질러 날며 깃을 쏟는다. 적 넷까지 모두 200%, 공격 −25% (10초), 게이지 −30. 그림자 둘은 6초 더 남아 쫀다.' } });

// ───────── 온유 · 진: 밤에만 피는 꽃밭 ─────────
K.state('on_field', { L: 0, every: 2.4, k: 'on_field', tick: function (sim, u, st) { if (st.n >= st.e.n) return; st.n++; if (!st.at) st.at = { x: u.x, y: u.y }; say(sim, u, st.sid, st.at, 'on_bloom', sub(sim, u, st.sid, st.at, { r: st.e.r, aid: [{ t: 'heal', m: st.e.m }] })); } });
FX.sk1Here = FX.sk1Here || function (sim, u, e) { var st = K.put(sim, u, e.s, { dur: e.dur, by: u, e: e }); if (st) st.at = { x: u.x, y: u.y }; };      // 지금 선 자리에 남는 상태
K.hero('onyu', { arch: 'field', c: ['#7af0d0', '#1c3048', '#fff8d8'],
  base: { name: '그늘 꽃비', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.9],
    eff: [{ t: 'heal', m: 0.8 }, { t: 'gauge', v: 25 }, { t: 'cleanse' }, { t: 'sk1Here', s: 'on_field', dur: 7.6, n: 3, m: 0.2, r: 3 }],
    desc: '까치발로 디딘 자리마다 초롱꽃이 켜진다. 모든 아군을 마공의 80%만큼 회복, 상태 이상 풀기, 게이지 +25. 둘레 3칸에 밤 꽃밭이 7초 남아, 그 위의 아군을 세 번 20%씩 더 고친다.' },
  aw: { name: '그림자 꽃밭', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [1.1],
    eff: [{ t: 'heal', m: 0.9 }, { t: 'gauge', v: 40 }, { t: 'cleanse' }, { t: 'buff', s: 'shd', m: 0.6, dur: 10 }, { t: 'sk1Here', s: 'on_field', dur: 10, n: 4, m: 0.24, r: 5, big: 1 }],
    desc: '해가 가려지고 나무 한 그루가 자란다. 모든 아군을 마공의 90%만큼 회복, 상태 이상 풀기, 게이지 +40, 꽃잎 보호막 60%. 둘레 5칸 꽃밭이 10초 남아, 그 위의 아군을 네 번 25%씩 더 고친다.' } });

// ───────── 무영 · 속임: 적의 그림자를 뜯어 세워 주인을 치게 한다 ─────────
function steal(m, L, z) { return L.map(function (s, i) { return M(m, s, i, { drain: z }); }); }
K.hero('muyeong', { arch: 'trick', c: ['#b48aff', '#120c20', '#fff0c8'],
  base: { name: '그림자 바늘', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.6, 1.2, 1.5, 1.8, 2.4],
    eff: steal(3.8, [0.27, 0.16, 0.16, 0.16, 0.25], 0.4).concat([{ t: 'gauge', v: -50, b: 0 }, { t: 'buff', s: 'atk', p: -20, dur: 8, b: 0 }]),
    desc: '적의 그림자를 종이 떼듯 북 뜯어낸다. 바늘로 꿰매 세우면 새까만 적이 일어나 제 주인을 세 번 때린다. 바늘을 뽑으면 끝. 모두 마법 380%, 준 피해의 40% 회복, 게이지 −50, 공격 −20% (8초).' },
  aw: { name: '해를 가린 손', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.8, 1.2, 1.5, 1.8, 2.6],
    eff: steal(4.65, [0.12, 0.12, 0.12, 0.12, 0.52], 0.5).concat([{ t: 'gauge', v: -70, b: 0 }, { t: 'buff', s: 'atk', p: -30, dur: 10, b: 0 }]),
    desc: '큰 손이 해를 쥐어 주머니에 넣는다. 적의 그림자 넷이 사방에서 일어나 차례로 주인을 때리고, 해를 돌려놓는 순간 한꺼번에 겹쳐진다. 모두 마법 465%, 준 피해의 절반 회복, 게이지 −70, 공격 −30% (10초).' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 성가퀴 틈의 활과 깃발. 무너지면 아래 두 단만 남는다.
  A.add('sk2_ym_wall', { g: 'pet', rim: '#ffe0a0', draw: function (g, pose, step) {
    var atk = pose === 'atk' || pose === 'cast', die = pose === 'die', i, j, d = '#321e29';
    if (!die) {
      box(g, d, 17, 4, 4, 39); box(g, '#ffca56', 17, 5, 2, 30);
      for (i = 0; i < 7; i++) {
        var h = i < 3 ? 12 : 14 - i + (step || 0);
        box(g, d, 17 - h, 8 + i * 2, h + 1, 2);
        box(g, i < 2 ? '#ffbd49' : i < 5 ? '#ef4632' : '#a52236', 19 - h, 8 + i * 2, h - 2, 2);
      }
      line(g, [38, 3, atk ? 22 : 34, 19, 38, 36], '#fff9d0', 2);
      A.curve(g, 37, 3, 58, 18, 37, 36, d, 8); A.curve(g, 37, 3, 58, 18, 37, 36, '#ffb52b', 4);
      box(g, d, atk ? 22 : 31, 17, atk ? 38 : 29, 5); box(g, '#fff4b5', atk ? 22 : 31, 17, atk ? 38 : 29, 2);
      col(g, '#fff4b5', [54, 13, 64, 19, 54, 25]);
    }
    for (j = 0; j < (die ? 2 : 4); j++) for (i = 0; i < 4 - j % 2; i++) {
      if (j === 3 && i === 1) continue;
      ymBag(g, 2 + i * 15 + j % 2 * 7, 51 - j * 8 + (die ? (i % 2) * 2 : 0));
    }
  } });
  function wight(g, atk, s) {      // 누더기를 걸친 마른 그림자. 눈은 하늘빛 점
    P(g, cap(28, 42, 25 + s, 58, 2.2), '#4a6078', 1, 0.4); P(g, cap(35, 42, 39 - s, 58, 2.2), '#3a4c62', 1, 0.4);
    P(g, V([23, 22, 40, 21, 43, 45, 38, 41, 35, 49, 31, 42, 26, 50, 24, 42, 19, 46]), '#2c3c52', 2.6, 1.2); for (var i = 0; i < 3; i++) A.curve(g, 27, 27 + i * 4, 32, 29 + i * 4, 37, 26 + i * 4, '#8aa6bc', 1.2);
    P(g, B([26, 14, 28, 6, 36, 5, 41, 11, 40, 18, 35, 21, 29, 19]), '#8aa6bc', 2.2, 1.6); P(g, V([26, 12, 24, 4, 29, 6, 32, 1, 35, 5, 40, 3, 40, 9, 33, 8]), '#dcecf6', 0.8, 0.6); dot(g, 34, 12.6, 1.9, '#5ae0ff'); dot(g, 39, 12.4, 1.7, '#5ae0ff'); dot(g, 34, 12.6, 0.8, '#ffffff'); dot(g, 39, 12.4, 0.7, '#ffffff');
  }
  A.add('sk2_nk_wight', { g: 'pet', rim: '#a8ecff', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([10, 60, 18, 53, 34, 51, 48, 54, 54, 60, 30, 63]), '#3a4c62', 2, 1); dot(g, 45, 56, 1.6, '#5ae0ff'); return; }
    A.lean(g, pose, 0.14, function () { var s = step === 1 ? 2 : step === 2 ? -2 : 0, atk = pose === 'atk'; if (!atk) { P(g, cap(25, 26, 16, 40, 1.8), '#8aa6bc', 0.8, 0.4); P(g, V([15, 38, 18, 39, 4, 60, 1, 59]), '#8a7a6a', 1, 0.8); }
      wight(g, atk, s); P(g, cap(38, 26, atk ? 52 : 47, atk ? 18 : 32, 1.8), '#8aa6bc', 0.8, 0.4); if (atk) P(g, V([50, 20, 53, 17, 63, 32, 60, 34]), '#8a7a6a', 1, 0.8); });
  } });
  A.add('sk2_nk_rider', { g: 'pet', rim: '#a8ecff', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([4, 60, 14, 50, 36, 48, 56, 53, 62, 60, 32, 63]), '#5a7088', 2, 1); return; }
    A.lean(g, pose, 0.08, function () { var s = step === 1 ? 3 : step === 2 ? -3 : 0, i, atk = pose === 'atk', b = '#b8ccd8', d = '#2c3c52';
      [[17, s], [23, -s], [43, -s], [48, s]].forEach(function (q) { P(g, cap(q[0], 45, q[0] + q[1], 58.6, 1.8), b, 0.8, 0.4); });
      P(g, B([11, 39, 20, 34, 36, 34, 50, 34, 52, 42, 44, 47, 26, 47, 13, 45]), d, 2, 1); for (i = 0; i < 6; i++) A.curve(g, 20 + i * 4.4, 35, 23 + i * 4.4, 41, 20 + i * 4.4, 46, b, 1.6); line(g, [12, 37, 50, 35], b, 2);
      P(g, V([46, 39, 49, 22, 55, 17, 63, 25, 61, 29, 54, 27, 52, 40]), d, 1.4, 0.8); P(g, V([51, 21, 55, 17, 63, 25, 61, 29, 55, 27]), b, 1.6, 1); dot(g, 56, 22.4, 1.8, '#5ae0ff'); g.globalAlpha *= 0.6; dot(g, 64, 32, 3, '#f0fbff'); dot(g, 61, 36, 2, '#f0fbff'); g.globalAlpha /= 0.6; A.curve(g, 11, 38, 3, 42, 5, 53, '#dcecf6', 1.8);
      g.save(); g.translate(5, 0); g.scale(0.8, 0.8); wight(g, atk, 0); g.restore(); line(g, atk ? [18, 26, 58, 32] : [30, 40, 52, -2], '#8fd8f0', 2.4); P(g, atk ? V([55, 28, 64, 33, 55, 36]) : V([48, 3, 54, -9, 56, 5]), '#f0fbff', 1, 0.8); });
  } });
  // 새까만 심부름꾼: 부리 달린 두건, 날개 끝만 연분홍, 손에는 접은 편지
  A.add('sk2_nr_shade', { g: 'pet', rim: '#ff9ad0', draw: function (g, pose, step) {
    if (pose === 'die') { [[18, 52, 0.5], [32, 56, -0.4], [44, 50, 1]].forEach(function (q) { P(g, V([q[0] - 8, q[1], q[0], q[1] - 3, q[0] + 9, q[1] - 1, q[0], q[1] + 3]), '#241a34', 1, 0.6); }); return; }
    A.lean(g, pose, 0.12, function () { var up = pose === 'atk' ? 6 : step === 1 ? -5 : step === 2 ? 5 : 0, K0 = '#1c142a', K1 = '#342648';
      [[-1, 26], [1, 38]].forEach(function (q) { var s = q[0], x = q[1]; P(g, V([x, 28, x + s * 14, 14 + up, x + s * 27, 12 + up * 1.6, x + s * 25, 22 + up, x + s * 20, 24 + up, x + s * 19, 32 + up * 0.6, x + s * 12, 32, x + s * 9, 40, x, 38]), K0, 2, 1.2); P(g, V([x + s * 20, 15 + up * 1.3, x + s * 27, 12 + up * 1.6, x + s * 25, 22 + up]), '#ff9ad0', 0.8, 0.6); });
      P(g, V([24, 26, 40, 26, 43, 50, 36, 46, 32, 54, 28, 46, 21, 50]), K1, 2.4, 1.2); P(g, B([24, 18, 27, 9, 37, 9, 41, 17, 37, 26, 27, 26]), K0, 2, 1); P(g, V([36, 15, 50, 20, 37, 22]), K1, 1, 0.8); dot(g, 36, 16, 1.5, '#ffd0ea'); P(g, V([40, 34, 53, 31, 54, 40, 41, 43]), '#fff6e8', 1, 0.8); line(g, [40, 34, 48, 38, 53, 31], '#c8a890', 1); });
  } });
})();

if (!X || !U || !Q.b) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff', F = U.follow, G = Q.b;
var poly = G.poly, col = G.col, box = G.box, ball = G.ball, ring = G.ring, at = G.at, star = G.star, band = G.band, env = G.env, bolt = G.bolt, open = G.open, tgt = G.tgt, on = G.on, bang = G.bang, chips = G.chips, both = G.both, stOf = G.stOf, bake = G.bake, gstamp = G.stamp, grad = G.grad, tongue = G.tongue;
var lift = Q.lift;
// 유닛의 그림자: 그 유닛의 모습을 한 빛깔로 (그림만)
Q.shade = function (V, id, tint, flip) {
  var w = V.vu[id], C = Q._shC || (Q._shC = {}), sp, cv, oc, g, k; if (!w || !w.u || !DS.spriteCanvas || typeof document === 'undefined') return null;
  try { sp = DS.unitSprite(w.u); k = sp[0] + '|' + tint + '|' + (flip ? 1 : 0) + '|' + JSON.stringify(sp[1] || 0).slice(0, 60); if (C[k]) return C[k]; cv = DS.spriteCanvas(sp[0], sp[1], { flip: !!flip, hd: 1 }); oc = document.createElement('canvas'); oc.width = cv.width; oc.height = cv.height; g = oc.getContext('2d'); g.drawImage(cv, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = tint; g.fillRect(0, 0, oc.width, oc.height); if (Object.keys(C).length > 24) C = Q._shC = {}; return C[k] = { cv: oc, w: cv.lw || cv.width / 2 }; } catch (x) { return null; } };
function stamp(g, S, x, y, sc) { if (!S) return; var w = S.w * (sc || 1); g.drawImage(S.cv, x - w / 2, y + 8 - w, w, w); }      // (x, y) = 그 칸의 가운데
function tpts(c) { var T = []; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) T.push([q[0], q[1], id]); }); return T; }
function spline(P, n) { var R = [], i, j; for (i = 0; i < P.length - 1; i++) { var a = P[i ? i - 1 : 0], b = P[i], c = P[i + 1], d = P[min(P.length - 1, i + 2)]; for (j = 0; j < n; j++) { var t = j / n, u = t * t, v = u * t; R.push([0.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * u + (3 * b[0] - a[0] - 3 * c[0] + d[0]) * v), 0.5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * u + (3 * b[1] - a[1] - 3 * c[1] + d[1]) * v)]); } } R.push(P[P.length - 1]); return R; }

// ───────── 양만춘 ─────────
var YM = { d: '#261829', r: '#e93e28', y: '#ffbc38', w: '#fff8b8', m: '#92eeff' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 여든여드레의 하늘 아래 횃불 켠 성벽이 늘어서고, 커다란 뿔활에서 불붙은 화살이 날아가 땅에 꽂혀 오래 탄다
function ymRR(q, x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }
function ymBag(g, x, y) { gstamp(g, bake('ym_bag', 32, 22, function (q) { q.fillStyle = '#2a1810'; ymRR(q, 0.6, 1, 30.8, 20, 9); q.fill(); q.fillStyle = grad(q, 0, 2, 0, 20, [0, '#f6d49a', 0.4, '#cf9858', 1, '#7a4a28']); ymRR(q, 2, 2.6, 28, 16.8, 8); q.fill(); q.strokeStyle = '#8a5a3080'; q.lineWidth = 1; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(6 + i * 5, 4); q.quadraticCurveTo(4 + i * 5, 11, 7 + i * 5, 18); q.stroke(); } q.strokeStyle = '#5a2c14'; q.lineWidth = 2; q.beginPath(); q.moveTo(9, 3); q.quadraticCurveTo(12, 11, 9, 19); q.stroke(); q.fillStyle = '#ffffff70'; q.beginPath(); q.ellipse(20, 6, 7, 1.8, 0, 0, 7); q.fill(); }), x - 1, y - 1, 19, 13); }
// 빈 칸을 추측하지 않고 실제로 세워진 성벽마다 흙 가마니를 얹는다.
X.kind('ym_build', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu[p.uid]; if (!w || w.gone || w.u.dead) return;
  at(g, w.x * 16 + 8, w.y * 16 + 14, 0, 0.4, function () {
    g.globalAlpha *= u01((0.85 - f) * 3);
    for (var i = 0; i < 9; i++) {
      var j = Math.floor(i / 3), q = u01(f * 4 - i * 0.16), t = V.calmN ? 0 : 1 - q;
      if (q > 0) ymBag(g, Math.round(i % 3 * 15 - 23 + (j % 2) * 5 + (i % 2 ? 22 : -22) * t), -9 - j * 8 - Math.round(22 * t * t));
    }
  });
} });
// 산등성이를 지나는 해와 달. 성문과 하늘은 부대와 체력 줄 뒤에 둔다.
// 성벽 한 마디 (120×70): 돌을 하나하나 쌓고 위에 총안과 횃불 자리, 가운데 마디에는 기와 얹은 문루
function ymWall(gate) { return bake('ym_wall' + (gate ? 1 : 0), 120, 110, function (q) { var i, j, top = 52; q.fillStyle = '#17121e'; q.fillRect(0, top, 120, 58); for (j = 0; j < 7; j++) for (i = -1; i < 8; i++) { var x = i * 17 + (j % 2) * 8.5 + 1, y = top + 2 + j * 8.2, k = hs(i * 7 + j * 3, 5); q.fillStyle = grad(q, 0, y, 0, y + 7.4, [0, k > 0.5 ? '#a08a8c' : '#8c7880', 1, k > 0.5 ? '#54464e' : '#453a46']); ymRR(q, x, y, 15.6, 7.2, 1.8); q.fill(); q.fillStyle = '#ffffff22'; q.fillRect(x + 2, y + 0.8, 11, 1); } for (i = 0; i < 7; i++) { q.fillStyle = '#17121e'; q.fillRect(i * 17.2 + 1, top - 11, 12, 13); q.fillStyle = grad(q, 0, top - 10, 0, top + 2, [0, '#b8a29c', 1, '#5c4c54']); q.fillRect(i * 17.2 + 2.2, top - 9.8, 9.6, 11); q.fillStyle = '#17121e'; q.fillRect(i * 17.2 + 6, top - 6, 2, 5); } if (!gate) return; q.fillStyle = '#17121e'; q.fillRect(30, 20, 60, 34); q.fillStyle = grad(q, 0, 24, 0, 52, [0, '#8a2c20', 1, '#4a1410']); q.fillRect(33, 24, 54, 28); q.fillStyle = '#ffc85a'; [40, 53, 66].forEach(function (x) { q.fillRect(x, 30, 9, 15); q.fillStyle = '#7a2014'; q.fillRect(x + 4, 30, 1.2, 15); q.fillRect(x, 37, 9, 1.2); q.fillStyle = '#ffc85a'; }); [[24, 24, 60], [38, 10, 44]].forEach(function (R, k) { var x0 = R[0] - 8, w = R[2] + 24, y = R[1]; q.fillStyle = '#100c18'; q.beginPath(); q.moveTo(x0 - 4, y); q.quadraticCurveTo(x0 + 16, y - 2, x0 + 22, y - 13); q.lineTo(x0 + w - 22, y - 13); q.quadraticCurveTo(x0 + w - 16, y - 2, x0 + w + 4, y); q.quadraticCurveTo(x0 + w / 2, y + 7, x0 - 4, y); q.fill(); q.fillStyle = grad(q, 0, y - 12, 0, y + 3, [0, '#6a86a8', 1, '#26344e']); q.beginPath(); q.moveTo(x0 + 2, y - 1); q.quadraticCurveTo(x0 + 18, y - 3, x0 + 24, y - 11.6); q.lineTo(x0 + w - 24, y - 11.6); q.quadraticCurveTo(x0 + w - 18, y - 3, x0 + w - 2, y - 1); q.quadraticCurveTo(x0 + w / 2, y + 5, x0 + 2, y - 1); q.fill(); q.strokeStyle = '#14203a90'; q.lineWidth = 1; for (i = 0; i < 13; i++) { q.beginPath(); q.moveTo(x0 + 24 + i * (w - 48) / 12, y - 11); q.lineTo(x0 + 6 + i * (w - 12) / 12, y + 1); q.stroke(); } }); }); }
X.kind('ym_days', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, t = f * p.dur, a = env(t, p.dur, 0.3, 0.9), night = V.calmN ? 0.7 : Math.pow(sin(t * 2.3), 2), width = V.W / (V.k || 1), L0 = V.cam.x - 10, R0 = L0 + width + 20, i, j, u, X0, Y0, hz = y - 22, tp = y - 190; if (!B) return;
  [[1, ['#3a1c4a00', '#7a2c4e', '#d8503a', '#ff9a3e', '#ffe08a']], [night, ['#050a2400', '#0c1440', '#22347a', '#4a62b0', '#9aa8e0']]].forEach(function (S) { g.globalAlpha = a * S[0]; g.fillStyle = grad(g, 0, tp, 0, hz + 6, [0, S[1][0], 0.3, S[1][1], 0.62, S[1][2], 0.86, S[1][3], 1, S[1][4]]); g.fillRect(L0, tp, R0 - L0, hz + 6 - tp); });
  for (i = 0; i < (V.lite ? 14 : 46); i++) { var tw = 0.5 + 0.5 * sin(t * 5 + i * 2); g.globalAlpha = a * night * tw; X0 = L0 + hs(i, 2) * (R0 - L0); Y0 = tp + 40 + hs(i, 3) * 100; B.glow(g, X0, Y0, 5 + 3 * hs(i, 4), '#dfe8ff', a * night * tw); g.fillStyle = W; g.fillRect(X0 - 0.5, Y0 - 0.5, 1.1, 1.1); }
  g.globalAlpha = 1; for (j = 0; j < 2; j++) { u = V.calmN ? 0.28 + j * 0.44 : ((t * 0.37 + j * 0.5 + 0.34) % 1); X0 = x + p.s * (u * 190 - 60); Y0 = hz - 10 - 84 * sin(u * PI); var v = a * (j ? 0.25 + 0.75 * night : 1 - 0.75 * night); if (j) { B.glow(g, X0, Y0, 46, '#9ac0ff', 0.6 * v); g.globalAlpha = v; ball(g, '#f4f8ff', X0, Y0, 15); ball(g, '#d4e0f8', X0 + 4, Y0 - 4, 3.4); ball(g, '#d4e0f8', X0 - 5, Y0 + 4, 2.6); ball(g, '#dfe8fa', X0 + 1, Y0 + 7, 2); } else { B.glow(g, X0, Y0, 78, '#ff8a2a', 0.8 * v); B.orb(g, X0, Y0, 17, '#ffd060', v); } }
  for (j = 0; j < 2; j++) { g.globalAlpha = a; g.fillStyle = j ? '#241c34' : '#4a3656'; g.beginPath(); g.moveTo(L0, hz + 12); for (i = L0; i <= R0; i += 6) g.lineTo(i, hz - (j ? 9 : 22) - 9 * sin(i * 0.021 + j * 2) - 5 * sin(i * 0.057 + j)); g.lineTo(R0, hz + 12); g.fill(); }
  var n0 = Math.floor((L0 - x) / 84) - 1, n1 = Math.ceil((R0 - x) / 84) + 1; for (i = n0; i <= n1; i++) { X0 = x + i * 84 + 14; g.globalAlpha = a; gstamp(g, ymWall(i % 2 === 0), X0 - 42, hz - 48, 84.5, 77); } g.fillStyle = grad(g, 0, hz + 10, 0, hz + 30, [0, '#17121e00', 1, '#17121e']); g.globalAlpha = a * 0.6; g.fillRect(L0, hz + 10, R0 - L0, 19); for (i = n0 * 2; i <= n1 * 2; i++) { X0 = x + i * 42 + 14; if (X0 < L0 || X0 > R0) continue; B.glow(g, X0, hz - 20, 26, '#ffa03a', (0.5 + 0.2 * sin(t * 9 + i)) * a); g.globalAlpha = 1; tongue(g, X0, hz - 14, 9, 19, t, i, ['#e8480c', '#ff9a2a', '#fff0b0'], a); } g.globalAlpha = 1; } });
function ymEyeArt() { return bake('ym_eyeart', 130, 70, function (q) { function lid(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(3 + m, 35); q.quadraticCurveTo(38, -8 + m * 1.6, 65, 4 + m); q.quadraticCurveTo(100, 6 + m, 127 - m, 31); q.quadraticCurveTo(100, 62 - m, 65, 65 - m); q.quadraticCurveTo(34, 66 - m, 3 + m, 35); q.fill(); } lid(0, '#1a0c14'); lid(3, grad(q, 0, 4, 0, 64, [0, '#fff0a8', 0.5, '#ffb438', 1, '#b85414'])); lid(7, '#1a0c14'); lid(8.6, grad(q, 0, 10, 0, 60, [0, '#e8b070', 0.35, '#fff6d8', 1, '#e0a060'])); q.fillStyle = '#4a0c0c'; q.beginPath(); q.arc(65, 34, 22, 0, 7); q.fill(); var gr = q.createRadialGradient(65, 40, 2, 65, 34, 20); gr.addColorStop(0, '#fff0a0'); gr.addColorStop(0.35, '#ff9a2a'); gr.addColorStop(0.75, '#e03a1c'); gr.addColorStop(1, '#7a1010'); q.fillStyle = gr; q.beginPath(); q.arc(65, 34, 20.4, 0, 7); q.fill(); q.strokeStyle = '#ffd88a90'; q.lineWidth = 0.9; for (var i = 0; i < 26; i++) { var z = i / 26 * PI * 2; q.beginPath(); q.moveTo(65 + cos(z) * 8, 34 + sin(z) * 9); q.lineTo(65 + cos(z) * 18, 34 + sin(z) * 18); q.stroke(); } q.fillStyle = '#100608'; q.beginPath(); q.ellipse(65, 34, 4.2, 15, 0, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(57, 25, 4.4, 3, -0.5, 0, 7); q.fill(); }); }
X.kind('ym_eye', { L: 0, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, o = B && B.back(u01(f * 5)), w = 62 - 20 * u01(f), t = V.calmN ? 0 : el, i; if (!B) return; var x = q[0], y = q[1] + 3 - p.lift * u01((1 - f) * 6); B.soft(g, x, y, w * 1.3, '#1a0408', 0.55 * o, 0.6); B.glow(g, x, y, w * 1.1, '#ff5a1c', (0.5 + 0.12 * sin(t * 9)) * o, 0.6); at(g, x, y, 0, [1, max(0.05, o)], function () { g.globalAlpha = 0.96 * u01(f * 6); gstamp(g, ymEyeArt(), -w * 0.72, -w * 0.39, w * 1.44, w * 0.775); }); g.globalAlpha = 1; B.ring(g, x, y, w * 0.86, YM.y, 0.8 * o, { w: 1.6, sq: 0.62 }); for (i = 0; i < 4; i++) { var z = i * PI / 2 + t * 1.2, c = cos(z) * w * 0.86, s = sin(z) * w * 0.53; at(g, x + c, y + s, Math.atan2(s, c), 1, function () { g.fillStyle = YM.d; poly(g, [-11, 0, 6, -5.5, 6, 5.5]); g.fillStyle = YM.y; poly(g, [-8.4, 0, 4.6, -3.8, 4.6, 3.8]); }); } } });
// 불붙은 화살 (160×30, 촉이 오른쪽 끝)
function ymArrow(blue) { return bake('ym_arrow' + (blue ? 1 : 0), 160, 34, function (q) { q.fillStyle = '#2a140c'; q.fillRect(14, 14.6, 118, 5); q.fillStyle = grad(q, 0, 15, 0, 19, [0, '#ffe8b8', 0.5, '#c88a4a', 1, '#7a4420']); q.fillRect(14, 15.4, 118, 3.4); [-1, 1].forEach(function (s) { q.fillStyle = '#2a140c'; q.beginPath(); q.moveTo(8, 17 + s * 2); q.lineTo(0, 17 + s * 15); q.lineTo(26, 17 + s * 14); q.lineTo(44, 17 + s * 2); q.fill(); q.fillStyle = blue ? '#7adcf4' : '#f0503a'; q.beginPath(); q.moveTo(11, 17 + s * 3); q.lineTo(4, 17 + s * 13.4); q.lineTo(25, 17 + s * 12.4); q.lineTo(40, 17 + s * 3); q.fill(); q.strokeStyle = '#ffffff80'; q.lineWidth = 1; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(15 + i * 5, 17 + s * 3); q.lineTo(9 + i * 5, 17 + s * 12); q.stroke(); } }); q.fillStyle = '#1a1420'; q.beginPath(); q.moveTo(122, 17); q.lineTo(114, 3); q.lineTo(159, 17); q.lineTo(114, 31); q.fill(); q.fillStyle = grad(q, 0, 4, 0, 30, [0, '#ffffff', 0.49, '#dfe8f4', 0.5, '#8090a8', 1, '#4a586e']); q.beginPath(); q.moveTo(125, 17); q.lineTo(118, 6); q.lineTo(155, 17); q.lineTo(118, 28); q.fill(); q.fillStyle = '#d8402a'; q.fillRect(106, 12.6, 9, 8.8); q.fillStyle = '#ffd060'; q.fillRect(109, 12.6, 2, 8.8); }); }
// 활의 양 끝을 뒤로 굽히고 시위를 놓는 순간부터 화살촉이 실제 겨눈 자리까지 간다.
X.kind('ym_bow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, q = F(V, p), dx = q[0] - x, dy = q[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy), fly = u01((f - 0.70) / 0.28), pull = out(f * 1.9) * (1 - u01(fly * 3)), S0 = p.big ? 1.25 : 1.05, back = max(0, 44 - D * 0.4), t = V.calmN ? 0 : f * p.dur, twang = fly > 0 ? 3 * sin(fly * 40) * (1 - fly) : 0; if (!B) return;
  at(g, x, y - 4 - p.lift * (1 - fly), Math.atan2(dy, dx), 1, function () { g.translate(-back, 0); var A = u01(f * 6) * (1 - u01((fly - 0.75) * 4)), bx = 20 * S0, tipX = (16 - 15 * pull) * S0, H = (52 - 9 * pull) * S0, nock = (12 - 34 * pull) * S0 + twang, i; B.glow(g, 14, 0, 76, p.big ? '#6ac8ff' : '#ff7a2a', (0.2 + 0.2 * pull) * A); g.globalAlpha = A; g.lineCap = 'round';
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(tipX - 7, -H); g.lineTo(nock, 0); g.lineTo(tipX - 7, H); g.stroke();
    [-1, 1].forEach(function (s) { var P = []; for (i = 0; i <= 22; i++) { var v = i / 22, m = 1 - v; P.push([m * m * m * bx * 0.72 + 3 * m * m * v * (bx * 1.5) + 3 * m * v * v * (tipX + 16 * S0) + v * v * v * (tipX - 9), s * (3 * m * m * v * 20 * S0 + 3 * m * v * v * (H * 0.84) + v * v * v * (H + 1))]); } [['#1a0c10', 6.6], ['#8a1c14', 5], ['#e8482c', 3.6], ['#ffb08a', 1.1]].forEach(function (C, k) { g.fillStyle = C[0]; band(g, P.map(function (c) { return [c[0] + k * 0.5, c[1]]; }), function (v) { return C[1] * S0 * (1 - 0.68 * v) + (v > 0.94 ? 0.8 : 0); }); }); [3, 9, 15, 20].forEach(function (k) { var c = P[k], e = P[k + 1]; at(g, c[0], c[1], Math.atan2(e[1] - c[1], e[0] - c[0]), 1, function () { var w = 6 * S0 * (1 - 0.03 * k); g.fillStyle = '#1a0c10'; g.fillRect(-2.6, -w, 5.2, w * 2); g.fillStyle = grad(g, 0, -w, 0, w, [0, '#fff4b8', 0.5, '#f0b038', 1, '#8a5410']); g.fillRect(-1.7, -w + 0.9, 3.4, w * 2 - 1.8); }); }); }); g.fillStyle = '#1a0c10'; g.fillRect(bx * 0.72 - 5, -9, 11, 18); g.fillStyle = grad(g, 0, -8, 0, 8, [0, '#8a5430', 0.5, '#5a3018', 1, '#3a1c0c']); g.fillRect(bx * 0.72 - 4, -8, 9, 16);
    g.globalAlpha = u01(f * 6); var tip = nock + 82 * S0, goal = D + back; tip = tip + (goal - tip) * fly * fly; if (fly > 0) { B.streak(g, nock - 20, 0, tip, 0, 15, p.big ? '#8ae0ff' : '#ffb04a', 0.9); } gstamp(g, ymArrow(p.big), tip - 82 * S0, -8.7 * S0, 82 * S0, 17.4 * S0); B.glow(g, tip - 12, 0, 20 + 18 * pull, p.big ? '#7adcff' : '#ff9a2a', 0.5 * pull + 0.25); if (pull > 0.3 || fly > 0) for (i = 0; i < 3; i++) at(g, tip - 14 - i * 5, 0, -PI / 2 + PI * 0.5 * (fly ? 0 : 1), 1, function () { tongue(g, 0, 4, 13, fly ? 36 : 22, t, i, p.big ? ['#1c6ad8', '#5ac8ff', '#f0ffff'] : ['#e8480c', '#ff9a2a', '#fff0b0'], 0.9); }); if (pull > 0.6 && !fly) B.flare(g, tip - 3, 0, 26 * pull, '#ffffff', pull, t * 3); }); } });
X.kind('ym_shot', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, q = F(V, p), dx = q[0] - x, dy = q[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy) || 1, z = Math.atan2(dy, dx), C = p.big ? '#7adcff' : '#ffb04a', R = p.big ? 74 : 56, i, a = 1 - f; if (!B) return; B.streak(g, x - dx / D * 30, y - dy / D * 30, q[0] + dx / D * 50, q[1] + 3 + dy / D * 50, 16 * a, C, a); B.hit(g, q[0], q[1] + 2, R, f, C, 3); [0, 0.14, 0.3].forEach(function (d, k) { var h = u01((f - d) / 0.7); if (h > 0 && h < 1) at(g, q[0] - dx / D * 16 * k, q[1] + 2 - dy / D * 16 * k, z, [0.42, 1], function () { B.ring(g, 0, 0, 12 + R * B.out(h), k % 2 ? '#ffffff' : C, (1 - h) * (1 - h), { w: 7 * (1 - h) + 0.5, sq: 1 }); }); }); if (!V.lite) { B.sparks(g, q[0], q[1], f, 4, '#fff0b0', { n: p.big ? 34 : 22, r: R * 1.35, up: 0.5, len: 15 }); B.debris(g, q[0], q[1] + 4, f, 6, '#8a7454', { n: 14, r: R, h: 42, s: 4, dark: '#2a2018' }); } } });
// 꽂힌 화살: 땅을 갈라 놓고 박혀 꼬리를 떨다가 오래 탄다. 각성은 성벽에서 쏘아 준 화살이 둘레에 줄지어 박힌다
X.kind('ym_stick', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), t = V.calmN ? 0 : time, hot = 1 - u01(el / 3.4), i, n = p.big ? 10 : 3, A = []; if (!B) return; y += 7; B.soft(g, x, y, 84, '#120806', 0.62 * a, 0.62); B.glow(g, x, y, 76, p.big ? '#4aa8ff' : '#ff7a2a', (0.25 + 0.35 * hot) * a, 0.62); g.globalAlpha = a; g.save(); g.translate(x, y); g.scale(1, 0.62); for (i = 0; i < 11; i++) { var z9 = i * 0.571 + 0.3 * hs(i, 8), l9 = (26 + 34 * hs(i, 9)) * B.out(u01(el * 5)); g.save(); g.rotate(z9); [['#8a7050', 7], ['#1c100a', 5], [p.big ? '#3a9aff' : '#ff6a1c', 2]].forEach(function (C, k9) { g.globalAlpha = a * (k9 === 2 ? hot : 1); g.fillStyle = C[0]; poly(g, [6, -C[1], l9 * 0.55, -C[1] * 0.5 + 3 * (hs(i, 4) - 0.5), l9, 4 * (hs(i, 5) - 0.5), l9 * 0.5, C[1] * 0.6, 6, C[1]]); }); g.restore(); } g.globalAlpha = a; ball(g, '#8a7050', 0, 0, 15); ball(g, '#1c100a', 0, 1, 12.6); g.restore(); for (i = 0; i < n; i++) { var z = i * 2.4 + 0.6, r = i ? 30 + 36 * hs(i, 3) : 0, t0 = i ? 0.15 + i * 0.07 : 0, h = el - t0; if (h < 0) continue; A.push([x + cos(z) * r, y + sin(z) * r * 0.6, i, h]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (q) { var k = q[2], h = q[3], fall = u01(h / 0.1), L2 = k ? 58 : 82, wob = 0.12 * sin(h * 46) * Math.exp(-h * 5), an = PI / 2 + (p.s > 0 ? -1 : 1) * (0.42 + 0.14 * hs(k, 6)) * -1 + wob; if (k) { B.soft(g, q[0], q[1] + 1, 13, '#000000', 0.5 * a, 0.5); if (fall < 1) B.streak(g, q[0] - p.s * 60, q[1] - 130, q[0], q[1], 9, '#bfe8ff', 1 - fall); } g.globalAlpha = a; g.save(); g.beginPath(); g.rect(q[0] - 120, q[1] - 200, 240, 202); g.clip(); at(g, q[0] - cos(an) * 90 * (1 - fall), q[1] - sin(an) * 90 * (1 - fall), an, 1, function () { gstamp(g, ymArrow(p.big), -L2 + 9, -L2 * 0.106, L2, L2 * 0.2125); }); g.restore(); for (var j = 0; j < (k ? 1 : 4); j++) tongue(g, q[0] - cos(an) * L2 * 0.2 * j, q[1] + 2 - sin(an) * L2 * 0.2 * j, k ? 12 : 20, (k ? 20 : 36) * (0.5 + 0.5 * hot), t, k + j, p.big ? ['#1c6ad8', '#5ac8ff', '#f0ffff'] : ['#e8480c', '#ff9a2a', '#fff0b0'], a); }); g.globalAlpha = 1; B.embers(g, x, y, 120, 60, t, 4, p.big ? '#8ae0ff' : '#ffb04a', V.lite ? 5 : 16, a); } });
both(function (big) { K.reg('yangmanchun', big, { motion: big ? '성벽 둘을 세우고 여러 밤 버티기' : '성벽을 쌓고 눈을 겨눠 쏘기',
  cast: function (c) {
    open(c).castPose(YM.y).sfx('step');
    if (big) c.days = c.fx('ym_days', { x: c.ux, y: c.uy, s: c.s, dur: c.Z + 2.6 });
    c.ymLift = 20 * u01((4 - c.dist) * 0.6);
    c.eye = c.fx('ym_eye', on(tgt(c), { lift: c.ymLift, dur: c.Z }));
  },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
    if (i === c.S.beats.length - 1) { var fq = tgt(c); c.fx('ym_stick', { x: fq.x, y: fq.y, s: c.s || 1, big: big, dur: 4.4 }); c.wash(big ? '#123a7a' : '#8a3a10', 0.26, 0.9); }
    var q = tgt(c), o = on(q, { x: c.ux, y: c.uy, big: big, dur: c.Z - c.T[0] + 0.04 });
    if (!i) {
      c.boom('wallUp').shake(0.16).sfx('charge');
      o.lift = c.ymLift; c.bow = c.fx('ym_bow', o); return;
    }
    if (c.bow) c.bow.dur = 0;
    if (!c.ids || !c.ids.length) return;
    o.dur = big ? 0.65 : 0.48;
    c.fx('ym_shot', o); c.boom('arrow').shake(0.3).stop(0.06); chips(c, [YM.y, YM.w, YM.r], 7);
  },
  cancel: function (c) { [c.eye, c.days, c.bow].forEach(function (p) { if (p) p.dur = 0; }); }
}); });

// ───────── 사이타마 ─────────
var SA = { y: '#ffe14a', r: '#d8342a', w: '#ffffff', k: '#101010', g: '#8fe06a', gd: '#3a8a3a', p: '#f4e8d0' };
X.kind('sa_bag', { L: 1, draw: function (g, p, f, time, V) {      // 장바구니: 접힌 종이봉투, 대파 두 단, 토마토. 내려놓으면 살짝 튀고 먼지가 인다 (8.9.28 잔손질)
  var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.08, 0.3), dn = p.drop ? X.ease(u01((el - 0.1) / 0.3)) : 0, sw = p.drop ? 0 : 0.14 * sin(el * 7), bo = p.drop && el > 0.4 && el < 0.62 ? sin((el - 0.4) / 0.22 * PI) * 2.2 : 0;
  var x = q[0] - p.s * (24 + 5 * dn), y = q[1] + (p.drop ? -6 : 14) + 14 * dn - bo, GX2 = K.G, i;
  if (p.drop && GX2) { GX2.shadow(g, x, y + 21 + bo, 15, 0.3 * a * dn); if (el > 0.38 && el < 0.95) GX2.puff(g, x, y + 22, (el - 0.38) / 0.57, 4, '#d8cdb4', 0.5 * a, { n: 5, r: 15, s: 5, rise: 4, flat: 1 }); }
  at(g, x, y, sw, 1.55, function () {
    g.globalAlpha = a;
    [[-4, -0.35], [0, 0.05]].forEach(function (o) { at(g, o[0], 0, o[1], 1, function () {      // 대파
      box(g, SA.k, -2, -20, 4, 21); box(g, SA.w, -1.4, -12, 2.8, 12); box(g, '#e4efd2', -1.4, -12, 1, 12); box(g, SA.g, -1.4, -19, 2.8, 8); box(g, '#b6f08c', -1.4, -19, 0.9, 8);
      g.fillStyle = SA.k; poly(g, [-2, -18, -6, -27.4, -0.4, -21.4, 4.6, -28.4, 2, -18]); g.fillStyle = SA.gd; poly(g, [-1.4, -18, -5, -26, 0, -20, 4, -27, 1.4, -18]); g.fillStyle = SA.g; poly(g, [-1.2, -18, -4, -24.4, -0.6, -19.6]); }); });
    ball(g, SA.k, 5, -1.8, 4.2); ball(g, SA.r, 5, -1.8, 3.4); ball(g, '#ff8a78', 4, -3, 1.2, 0.9); box(g, SA.gd, 4.4, -5.4, 1.4, 1.2);                       // 토마토
    g.fillStyle = SA.k; poly(g, [-9.2, -1.2, -6.6, -2.8, -4, -1.2, -1.4, -2.8, 1.2, -1.2, 3.8, -2.8, 6.4, -1.2, 9.2, -1.2, 8.2, 15.2, -8.2, 15.2]);                // 봉투
    g.fillStyle = SA.p; poly(g, [-7.8, 0, -6.6, -1.4, -4, 0.2, -1.4, -1.4, 1.2, 0.2, 3.8, -1.4, 6.4, 0.2, 7.8, 0.2, 6.9, 13.8, -6.9, 13.8]);
    g.fillStyle = '#d8c8a8'; poly(g, [2.4, 0.2, 7.8, 0.2, 6.9, 13.8, 4, 13.8]); g.fillStyle = '#efe2c6'; poly(g, [-7.6, 1, -5.2, 1, -4.6, 13.8, -6.9, 13.8]);
    g.fillStyle = '#b8a582'; poly(g, [2.2, 0.4, 2.8, 0.4, 4.2, 13.8, 3.6, 13.8]); box(g, '#b8a582', -6.6, 10.6, 13.2, 0.6);
    g.fillStyle = SA.k; ring(g, 0, -3, 6.6, 6, 1.1);
  });
  if (!p.drop) for (i = 0; i < 3; i++) if (el > 0.75 + i * 0.13) { g.globalAlpha = a; ball(g, SA.k, q[0] - 7 + i * 7, q[1] - 36, 2.6); ball(g, SA.w, q[0] - 7 + i * 7, q[1] - 36, 1.7); }
  g.globalAlpha = 1;
} });
X.kind('sa_back', { L: 0, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.3), w = V.calmN ? 0 : 2 * sin(el * 4); at(g, q[0], q[1] + 40, 0, [p.s, 1], function () { g.globalAlpha = a; g.fillStyle = SA.k; poly(g, [-6, 0, -6, -16, 6, -16, 6, 0, 1, 0, 0, -9, -1, 0]); g.fillStyle = SA.r; poly(g, [-7, 1, -6, -5, -1, -5, -1, 1]); poly(g, [1, 1, 1, -5, 6, -5, 7, 1]); g.fillStyle = SA.k; g.beginPath(); g.moveTo(-11, -44); g.quadraticCurveTo(-17, -24, -17 + w, -7); g.quadraticCurveTo(-6, -3, 2 + w, -7); g.quadraticCurveTo(9, -3, 16 + w, -8); g.quadraticCurveTo(16, -26, 11, -44); g.closePath(); g.fill(); g.fillStyle = SA.w; g.beginPath(); g.moveTo(-9.6, -42); g.quadraticCurveTo(-15, -24, -15 + w, -8.6); g.quadraticCurveTo(-6, -5, 2 + w, -9); g.quadraticCurveTo(9, -5, 14 + w, -9.6); g.quadraticCurveTo(14, -26, 9.6, -42); g.closePath(); g.fill(); g.fillStyle = '#d4dce6'; band(g, [[-3, -38], [-5 + w * 0.5, -24], [-5 + w, -9]], function () { return 0.9; }); band(g, [[5, -38], [6 + w * 0.5, -24], [7 + w, -9]], function () { return 0.9; }); ball(g, SA.k, 0, -50, 7.2, 8); ball(g, '#f4cfae', 0, -50, 6, 6.8); ball(g, '#fff4e4', -2, -53, 2, 1.6); }); g.globalAlpha = 1; } });
X.kind('sa_tap', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = sin(PI * u01(f * 1.6)), a = 1 - u01((f - 0.6) * 3); at(g, x - p.s * (17 - 9 * u), y - 8, 0, [p.s, 1], function () { g.globalAlpha = a; ball(g, SA.k, 0, 0, 6, 5.4); ball(g, SA.r, 0, 0, 4.8, 4.2); box(g, SA.k, -11, -3.4, 7, 6.8); box(g, SA.y, -11, -2.4, 6.4, 4.8); }); g.globalAlpha = 1; } });
// ── 8.9.28 진심 펀치의 잔손질: 숨 고르기, 만화 칸의 주먹, 맞는 자리, 갈라지는 하늘, 바람길 (붓은 sk2_gfx.js 의 K.G) ──
var GX = K.G;
// 숨 고르기: 발밑에 실금이 가고, 잔돌과 풀잎이 떠오르고, 바람이 주먹으로 모인다
X.kind('sa_focus', { L: 1, draw: function (g, p, f, time, V) {
  var q = F(V, p), x = q[0] + p.s * 7, y = q[1] - 6, k = GX.io(f), a = env(f * p.dur, p.dur, 0.08, 0.1), t = GX.t(V, time), i;
  g.save(); g.globalAlpha *= a;
  GX.crack(g, q[0], q[1] + 8, 10 + 18 * k, 3, 0.75 * k);
  for (i = 0; i < (V.lite ? 6 : 13); i++) {
    var an = hs(i, 2) * PI * 2, d = 12 + 28 * hs(i, 3), px = q[0] + cos(an) * d, py = q[1] + 10 + sin(an) * d * 0.4 - k * (12 + 24 * hs(i, 5)) + sin(t * 3 + i) * 1.2;
    g.save(); g.translate(px, py); g.rotate(i + t * (i % 2 ? 1.2 : -1)); g.globalAlpha *= 0.9 * k;
    if (i % 3) { g.fillStyle = '#2a2420'; poly(g, [-2.3, 1.6, 0.2, -2.3, 2.4, 1.3]); g.fillStyle = '#8a7c6c'; poly(g, [-1.6, 1, 0.2, -1.7, 0.9, 0.8]); } else { g.fillStyle = SA.gd; poly(g, [-3.4, 0.9, 3.4, 0, -3.4, -0.9]); g.fillStyle = SA.g; poly(g, [-3, 0.4, 3, 0, -3, -0.5]); }
    g.restore();
  }
  GX.lines(g, x, y, 12 + 40 * (1 - k), 26 + 62 * (1 - k), 14, 5, SA.w, 0.25 + 0.5 * k, 0.8);
  GX.ring(g, q[0], q[1] + 8, 46 * (1 - k) + 6, SA.w, 0.4 * (1 - k), { w: 1.2 });
  GX.glow(g, x, y, 5 + 9 * k, SA.r, 0.45 + 0.45 * k);
  if (f > 0.7) GX.flare(g, x, y, 6 + 28 * (f - 0.7), SA.w, (f - 0.7) / 0.3, 0.4);
  g.restore();
} });
// 주먹 한 개 (오른쪽을 본다. 너클이 x 22 쯤): 노란 소매, 붉은 장갑, 굵은 먹선, 손가락 사이의 골과 빗금
function saFist(g, ink, paper) {
  var i;
  g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = ink;
  g.fillStyle = SA.y; g.beginPath(); g.moveTo(-64, -14); g.lineTo(-22, -19); g.lineTo(-22, 19); g.lineTo(-64, 13); g.closePath(); g.fill(); g.lineWidth = 2.6; g.stroke();      // 소매
  g.lineWidth = 1.1; g.beginPath(); g.moveTo(-52, -10); g.lineTo(-34, -6); g.moveTo(-56, 6); g.lineTo(-36, 9); g.moveTo(-44, -1); g.lineTo(-30, 1); g.stroke();
  g.fillStyle = '#a82018'; g.beginPath(); g.rect(-27, -21, 8, 42); g.fill(); g.lineWidth = 2.4; g.stroke();                                     // 장갑의 목
  g.beginPath(); g.moveTo(-19, -20); g.lineTo(7, -23); g.arc(15, -14.5, 8.6, -PI / 2 - 0.35, 0.55); g.arc(19, -4.5, 7.8, -0.95, 0.85); g.arc(18, 5.5, 7.2, -0.85, 0.95); g.arc(14, 14.5, 6.8, -0.75, 1.75);
  g.lineTo(-6, 23.5); g.quadraticCurveTo(-20, 23, -20, 10); g.closePath(); g.fillStyle = SA.r; g.fill(); g.lineWidth = 3.4; g.stroke();            // 주먹
  g.save(); g.clip(); g.fillStyle = '#8a1a14'; g.beginPath(); g.moveTo(-22, 12); g.quadraticCurveTo(0, 16, 24, 6); g.lineTo(24, 30); g.lineTo(-22, 30); g.fill();      // 아래쪽 그늘
  g.lineWidth = 1; for (i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-16 + i * 5, 24); g.lineTo(-11 + i * 5, 14 + (i % 2)); g.stroke(); } g.restore();
  g.lineWidth = 2; g.beginPath(); g.moveTo(22.5, -9.5); g.quadraticCurveTo(12, -7, 2, -9); g.moveTo(25, 0.5); g.quadraticCurveTo(14, 2.5, 3, 1.5); g.moveTo(23.5, 10); g.quadraticCurveTo(14, 11, 6, 10.5); g.stroke();      // 손가락 사이
  g.beginPath(); g.moveTo(-9, 7); g.lineTo(9, 6); g.quadraticCurveTo(16, 8, 13.5, 13); g.quadraticCurveTo(10, 18, -9, 16.5); g.closePath(); g.fillStyle = SA.r; g.fill(); g.lineWidth = 2.6; g.stroke();      // 엄지
  g.lineWidth = 1; g.beginPath(); g.moveTo(5, 9.5); g.lineTo(9.5, 10.5); g.stroke();
  g.strokeStyle = paper; g.lineWidth = 1.8; g.beginPath(); g.arc(14.5, -15, 5.4, -2.5, -1.25); g.stroke(); g.beginPath(); g.arc(19, -5, 4.6, -1.3, -0.5); g.stroke(); g.beginPath(); g.moveTo(-14, -16.5); g.lineTo(3, -18.5); g.stroke();      // 빛
}
// 머리 위의 말 한마디 「진심 펀치.」 는 붓의 말풍선(sk2_say)으로 띄운다
// 뒤에서 날아오는 주먹: 구워 둔 붉은 장갑 그림(fx-palmwind 의 붉은 주먹)에 노란 소매를 달아, 쓰는 이의 등 뒤 멀리서 대상 앞까지 한 번에 온다.
//   그림이 아직 안 읽혔으면 손으로 그린 주먹(saFist)으로 대신한다. 닿은 뒤에는 잠깐 머물다 흩어진다
var SA_BOX = [1, 182, 157, 117];
X.kind('sa_fist', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, hit = el >= p.hit, h = hit ? u01((el - p.hit) / (p.dur - p.hit)) : 0, k = Math.pow(u01(el / p.hit), 2.3), a = u01(el / 0.07) * (1 - h * h), calm = V.calmN, i;
  var ca = cos(p.a), sa = sin(p.a), far = 210, near = p.big ? 38 : 34, d = far + (near - far) * k - (hit ? 7 * sin(PI * u01(h * 2.2)) : 0), size = (p.big ? 56 : 50) + (p.big ? 44 : 36) * k, left = ca < -0.01;
  var px = x - ca * d, py = y - 8 - sa * d, im = DS.blImg ? DS.blImg('fx-palmwind') : null, w = size, hh = size * SA_BOX[3] / SA_BOX[2];
  function fist(al) {
    g.save(); g.globalAlpha *= al; if (left) g.scale(1, -1);
    if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, SA_BOX[0], SA_BOX[1], SA_BOX[2], SA_BOX[3], -w * 0.56, -hh / 2, w, hh); }
    else { g.scale(size / 64, size / 64); g.translate(-8, 0); saFist(g, SA.k, SA.w); }
    g.restore();
  }
  if (!(a > 0)) return;
  g.save(); g.globalAlpha *= a;
  if (!hit && !calm && !V.lite) for (i = 3; i >= 1; i--) at(g, px - ca * i * 26 * (1 - k * 0.5), py - sa * i * 26 * (1 - k * 0.5), p.a, 1 - i * 0.06, function () { fist(0.13); });      // 잔상
  at(g, px, py, p.a, 1, function () {
    var sl = 300, y0 = hh * 0.36, y1 = hh * 0.5, x0 = -w * 0.46;                                                                     // 노란 소매: 손목에서 화면 밖까지
    g.fillStyle = '#3a2a10'; poly(g, [x0 + 4, -y0 - 1.6, x0 - sl, -y1 - 1.6, x0 - sl, y1 + 1.6, x0 + 4, y0 + 1.6]);
    g.fillStyle = SA.y; poly(g, [x0 + 4, -y0, x0 - sl, -y1, x0 - sl, y1, x0 + 4, y0]);
    g.fillStyle = '#fff2a0'; poly(g, [x0 + 2, -y0 + 1.2, x0 - sl, -y1 + 1.6, x0 - sl, -y1 * 0.45, x0 + 2, -y0 * 0.5]);
    g.fillStyle = '#c99a1c'; poly(g, [x0 + 2, y0 * 0.42, x0 - sl, y1 * 0.5, x0 - sl, y1 - 0.4, x0 + 2, y0 - 0.4]);
    g.fillStyle = '#a87c12'; for (i = 0; i < 6; i++) { var fx = x0 - 14 - i * 34 - 10 * hs(i, 4); poly(g, [fx, -y0 * 0.9, fx - 5, 0, fx - 1, y0 * 0.85, fx - 3.4, y0 * 0.85, fx - 7.6, 0, fx - 2.6, -y0 * 0.9]); }      // 주름
    fist(1);
    if (!hit && !calm) { g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = SA.w;                                       // 가르는 바람
      for (i = 0; i < (V.lite ? 5 : 11); i++) { var ly = (hs(i, 6) - 0.5) * hh * 1.5, lx = w * 0.3 - hs(i, 7) * w * 1.6, ll = (30 + 70 * hs(i, 8)) * (0.4 + k); g.globalAlpha = a * (0.25 + 0.5 * k) * (0.5 + 0.5 * hs(i, 9)); g.fillRect(lx - ll, ly, ll, 1.3); }
      g.restore(); }
  });
  if (!hit && k > 0.45) { var fx2 = px + ca * w * 0.46, fy2 = py + sa * w * 0.46; GX.glow(g, fx2, fy2, 14 + 18 * k, SA.w, 0.35 * k); g.save(); g.translate(fx2, fy2); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; g.strokeStyle = SA.w; g.lineWidth = 1.6; g.globalAlpha *= 0.7 * k; for (i = 0; i < 2; i++) { g.beginPath(); g.ellipse(6 + i * 9, 0, 5 + i * 3, hh * (0.5 + i * 0.16), 0, -1.2, 1.2); g.stroke(); } g.restore(); }      // 주먹 앞에 눌린 공기
  g.restore();
} });
// 맞은 자리: 노란 섬광, 땅의 금, 퍼지는 고리
X.kind('sa_boom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = 1 - f;
  GX.crack(g, x, y, 14 + 22 * GX.out(f * 3), 5, a);
  GX.hit(g, x, y - 8, 28, f, SA.y, 3);
  GX.ring(g, x, y + 4, 12 + 58 * GX.out(f), SA.w, a * a, { w: 3.4 * a + 0.6 });
  if (!V.lite) { GX.sparks(g, x, y - 6, f, 5, SA.y, { n: 12, r: 40, up: 0.6, len: 9 }); GX.debris(g, x, y + 2, f, 8, '#8a7456', { n: 9, r: 34, h: 24, s: 2.8 }); }
} });
// 흙먼지 한 무더기: 뭉게뭉게 부풀어 오르며 천천히 떠올랐다가 옅어진다 (q 0~1 = 나이, a = 진하기). 뿌연 번짐이 아니라 또렷한 먼지 덩이로 그린다
function saDust(g, x, y, q, seed, a, big) {
  if (!(a > 0.01)) return; var n = big ? 8 : 5, k = 1 - Math.pow(1 - q, 3), i;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * PI * 2, d = (big ? 30 : 15) * k * (0.45 + 0.55 * hs(i, seed + 1)), r = (big ? 11 : 7) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q - r * 0.3;
    ball(g, '#a8946e', cx, cy + r * 0.22, r * 1.06, r * 0.9); ball(g, '#d2c09a', cx, cy, r, r * 0.84); ball(g, '#efe4c6', cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48); }
  g.restore();
}
// 뒤늦게 부채꼴로 눕는 풀밭과 화면 끝까지 난 바람길: 깊게 패인 골, 날리는 흙과 풀, 길가에 이는 먼지, 지나가는 바람 고리
X.kind('sa_wake', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, q = out(el * 4), a = 1 - u01((el - p.dur + 1.5) / 1.5), L = 230 * q, w = p.big ? 0.42 : 0.38, i, ca = cos(p.a), sa = sin(p.a);
  frame(g, x, y + 4, p.a, function () {
    g.globalAlpha = a * 0.6; g.fillStyle = '#6a4c2c'; poly(g, [-8, -4, L, -L * w * 0.42, L + 14, 0, L, L * w * 0.42, -8, 4]);
    g.globalAlpha = a * 0.78; g.fillStyle = '#c8b07a'; poly(g, [-6, -2, L, -L * w * 0.24, L + 8, 0, L, L * w * 0.24, -6, 2]);
    g.globalAlpha = a * 0.7; g.fillStyle = '#3a2816'; poly(g, [-4, -1, L * 0.96, -L * w * 0.07, L + 4, 0, L * 0.96, L * w * 0.07, -4, 1]);                       // 골의 깊은 곳
    g.globalAlpha = a * 0.9; g.fillStyle = '#f0e2b8'; poly(g, [0, -2.4, L, -L * w * 0.24, L, -L * w * 0.24 + 1.4, 0, -1.4]); poly(g, [0, 2.4, L, L * w * 0.24, L, L * w * 0.24 - 1.4, 0, 1.4]);      // 골의 밝은 턱
    for (i = 0; i < (p.lean ? 20 : 44); i++) { var u = hs(i, 3), s = i % 2 ? 1 : -1, d = 14 + u * 214; if (d > L) continue; at(g, d, s * d * w * (0.44 + 0.5 * hs(i, 5)), s * 0.25, 1, function () { g.globalAlpha = a; g.fillStyle = SA.gd; poly(g, [-3.6, 2.2, 9.6 + 7 * hs(i, 7), 0, -3.6, -2.2]); g.fillStyle = i % 3 ? SA.g : '#e8ffd0'; poly(g, [-3, 1.6, 9 + 7 * hs(i, 7), 0, -3, -1.6]); }); }
    g.fillStyle = SA.w; for (i = 0; i < 9; i++) { g.globalAlpha = (1 - u01(el * 2)) * 0.9; g.fillRect(L * hs(i, 8) * 0.7, (hs(i, 9) - 0.5) * L * w * 0.9, 24 + 26 * hs(i, 10), 1.6); }
    if (!p.lean) { g.strokeStyle = SA.w; g.lineWidth = 1.4; for (i = 0; i < 3; i++) { var rq = (el * 1.5 + i * 0.34) % 1, rd = 20 + rq * 200; if (rd > L) continue; g.globalAlpha = a * 0.55 * sin(PI * rq); g.beginPath(); g.ellipse(rd, 0, 3 + rd * 0.03, rd * w * 0.5, 0, 0, PI * 2); g.stroke(); } }      // 지나가는 바람 고리
  });
  g.globalAlpha = 1;
  if (p.lean) return;
  for (i = 0; i < 6; i++) { var dd = 26 + i * 34, tt = el - dd / 900; if (tt < 0 || dd > L) continue;                                                                     // 길가의 흙과 먼지
    if (tt < 0.8) GX.debris(g, x + ca * dd, y + 4 + sa * dd, u01(tt / 0.8), 11 + i, i % 2 ? '#7a5c38' : SA.gd, { n: 5, r: 16 + dd * 0.12, h: 16 + i * 2, s: 2.4 });
    var dl = p.dur - 0.5, dq = u01(tt / dl), side = i % 2 ? 1 : -1;                                                                        // 흙먼지: 크게 일어 오래 떠 있다가 천천히 걷힌다
    saDust(g, x + ca * dd - sa * dd * w * 0.3 * side, y + 2 + sa * dd + ca * dd * w * 0.3 * side, dq, 21 + i, 0.9 * (1 - Math.pow(dq, 2.2)), false);
    if (i % 2 === 0) saDust(g, x + ca * dd + sa * dd * w * 0.2 * side, y - 2 + sa * dd - ca * dd * w * 0.2 * side, u01(dq * 0.9), 41 + i, 0.75 * (1 - Math.pow(dq, 2.2)), false); }
  var bq = u01(el / (p.dur - 0.3));                                                                                                       // 맞은 자리에서 크게 이는 흙먼지
  saDust(g, x, y + 2, bq, 61, 0.92 * (1 - Math.pow(bq, 2.4)), true);
} });
// 하늘이 두 쪽 난다: 화면 위쪽을 덮은 구름이 대상의 머리 위에서 좌우로 갈라져 밀려나고, 벌어진 틈으로 깊은 하늘과 햇살이 쏟아진다.
//   구름은 화면의 위 끝에 붙는다 (싸움터의 어디에서 쓰든 하늘은 화면 위에 있다). 천천히 걷힌다
X.kind('sa_sky', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = env(el, p.dur, 0.12, 1.1), o = GX.out(el / 1.1), t = GX.t(V, time), k = V.k || 2, vw = V.W / k, vh = V.H / k, x0 = V.cam.x, y0 = V.cam.y + 58 / k, i, lite = V.lite;
  var gx = max(x0 + vw * 0.36, min(x0 + vw * 0.64, x + cos(p.a) * 30)), H = min(118, vh * 0.3), gap = 6 + min(60, vw * 0.2) * o, n = lite ? 16 : 30, step = (vw + 60) / n;
  g.save(); g.globalAlpha *= a;
  var sky = g.createLinearGradient(0, y0, 0, y0 + H * 1.3); sky.addColorStop(0, '#1c5fc8f0'); sky.addColorStop(0.5, '#4fa6ee90'); sky.addColorStop(1, '#8fd0ff00');      // 드러난 깊은 하늘 (가장자리는 세 겹으로 풀린다)
  g.fillStyle = sky; for (i = 0; i < 3; i++) { g.globalAlpha = a * (i ? 0.4 : 0.8); g.beginPath(); g.moveTo(gx - gap * (1.1 + i * 0.22), y0 - 4); g.lineTo(gx + gap * (1.1 + i * 0.22), y0 - 4); g.lineTo(gx + gap * (0.34 + i * 0.2), y0 + H * 1.3); g.lineTo(gx - gap * (0.34 + i * 0.2), y0 + H * 1.3); g.fill(); }
  g.globalAlpha = a;
  g.save(); g.globalCompositeOperation = 'lighter';                                                                                    // 쏟아지는 햇살
  for (i = 0; i < (lite ? 3 : 7); i++) { var rx = gx + (i - 3) * gap * 0.3, sp = (i - 3) * (16 + 10 * o), ra = 0.13 * o * (0.6 + 0.4 * sin(t * 1.7 + i * 1.3)); g.globalAlpha = a * ra; g.fillStyle = i % 2 ? '#fff6c8' : '#ffffff'; poly(g, [rx - 3, y0 + 4, rx + 3, y0 + 4, rx + sp + 18, y0 + H * 2.5, rx + sp - 18, y0 + H * 2.5]); }
  g.restore();
  GX.glow(g, gx, y0 + 6, gap * 2.2 + 30, '#fff6c8', 0.55 * o * (1 - u01((el - 1.2) / 1.5)), 0.5);
  for (var row = 0; row < 2; row++) for (i = 0; i < n; i++) {                                                                          // 구름 두 겹: 틈의 좌우로 밀려난다
    var bx = x0 - 30 + i * step + (row ? step * 0.5 : 0), side = bx < gx ? -1 : 1, dist = Math.abs(bx - gx), push = gap * (1 + 0.5 * u01(1 - dist / (vw * 0.6))) + 14 * row * o;
    var cx2 = bx + side * push + sin(t * 0.5 + i * 1.7 + row) * 2, r = (row ? 15 : 19) + 9 * hs(i + row * 40, 3), cy2 = y0 + (row ? H * 0.5 : H * 0.16) + 7 * hs(i + row * 40, 5) - 6 * o * (row ? 0.4 : 1);
    if (Math.abs(cx2 - gx) < gap * 0.62) continue;
    if (!lite) GX.soft(g, cx2, cy2 + r * 0.55, r * 1.7, '#6f88a8', 0.45, 0.62);
    ball(g, row ? '#b7c7da' : '#c6d4e6', cx2, cy2 + 3, r * 1.32, r * 0.92); ball(g, row ? '#d6e1ee' : '#e8eff8', cx2 + 0.6, cy2 + 0.6, r * 1.18, r * 0.78); ball(g, SA.w, cx2 + 1, cy2 - 2.6, r * 1.02, r * 0.6); ball(g, SA.w, cx2 - r * 0.46, cy2 - r * 0.4, r * 0.5, r * 0.34);
    if (dist < gap * 2.2 && !lite) GX.glow(g, cx2 - side * r * 0.8, cy2, r * 0.9, '#fff2b0', 0.35 * o);                                   // 틈 쪽 구름의 밝은 가장자리
  }
  g.fillStyle = SA.w; for (i = 0; i < (lite ? 5 : 14); i++) { var wq = (el * 0.55 + hs(i, 6)) % 1, ws = i % 2 ? 1 : -1; g.globalAlpha = a * 0.75 * (1 - wq) * o; g.fillRect(gx + ws * (gap * 0.5 + wq * gap * 1.3) - 6, y0 + 6 + H * hs(i, 7), 9 + 12 * hs(i, 8), 1.3); }      // 찢겨 날리는 구름 조각
  g.restore();
} });
both(function (big) { K.reg('saita', big, { motion: big ? '장바구니를 내려놓고 진심으로 한 방' : '하품하며 툭, 뒤늦게 갈라지기',
  cast: function (c) { open(c).sfx('step'); var q = tgt(c), s = q.x < c.ux - 0.05 ? -1 : 1; c.fs = s; c.fx('sa_bag', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, drop: big, dur: c.Z + (big ? 1.1 : 0.5) })); if (!big) c.fx('sa_back', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, dur: c.Z + 0.3 })); if (!big) c.at(0.55, function () { c.sfx('tap').lunge(); c.fx('sa_tap', { x: q.x, y: q.y, s: s, dur: 0.4 }); }); else { c.dim(c.Z + 0.5); c.at(0.12, function (c2) { c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '진심 펀치.', s: s, dur: Math.max(0.5, c.Z - 0.3) }); }); c.at(c.Z - 0.4, function (c2) { c2.fx('sa_fist', { x: q.x, y: q.y, a: c.a0, big: 1, hit: 0.4, dur: 0.82 }); c2.sfx('swoosh'); }); } },
  beat: function (c, i, L) { if (!L) { c.sfx('quakeHit').shake(0.1); c.ring(c.ux, c.uy + 0.3, 40, SA.y, { dur: 0.5 }); if (big) { c.fx('sa_focus', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: c.fs || 1, dur: Math.max(0.2, c.Z - 0.34 - c.S.beats[0]) })); c.sfx('wind'); } return; } var q = tgt(c); c.fx('sa_wake', { x: q.x, y: q.y, a: c.a0, big: big, lean: c.lite, dur: big ? 4.2 : 2.6 }); if (big) c.fx('sa_boom', { x: q.x, y: q.y, dur: 0.7 }); c.boom('quakeHit').shake(big ? 0.6 : 0.42).stop(big ? 0.12 : 0.05).flash(SA.w, 0.1); c.sfx('thunder'); if (big) c.at(0.16, function (c2) { c2.fx('sa_sky', { x: q.x, y: q.y, a: c.a0, dur: 3.6 }); }); chips(c, [SA.w, SA.g, SA.y], 7); } }); });

// ───────── 킹 ─────────
var KG = { y: '#ffcf4a', r: '#d8342a', d: '#5a1414', w: '#fff8e4', b: '#8fd8ff' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 번들거리는 커다란 심장이 쿵쿵 뛸 때마다 땅에 박동 줄이 새겨지고, 뒤로 검붉은 기운이 산처럼 선다. 끝나면 줄만 남아 가늘게 떨린다
function kgHeartArt() { return bake('kg_heartart', 90, 84, function (q) { function h(s, dx, dy) { q.beginPath(); q.moveTo(45 + dx, 80 * s + 42 * (1 - s) + dy); q.bezierCurveTo(45 - 62 * s + dx, 44 * s + 42 * (1 - s) + dy, 45 - 40 * s + dx, -6 * s + 42 * (1 - s) + dy, 45 + dx, 24 * s + 42 * (1 - s) + dy); q.bezierCurveTo(45 + 40 * s + dx, -6 * s + 42 * (1 - s) + dy, 45 + 62 * s + dx, 44 * s + 42 * (1 - s) + dy, 45 + dx, 80 * s + 42 * (1 - s) + dy); q.closePath(); } h(1, 0, 0); q.fillStyle = '#2c0408'; q.fill(); h(0.92, 0, 0); var gr = q.createRadialGradient(30, 22, 3, 45, 40, 44); gr.addColorStop(0, '#ffd0b8'); gr.addColorStop(0.25, '#ff6a5a'); gr.addColorStop(0.7, '#d01c28'); gr.addColorStop(1, '#6a0812'); q.fillStyle = gr; q.fill(); q.fillStyle = '#ffffffd0'; q.beginPath(); q.ellipse(27, 20, 9, 5, -0.6, 0, 7); q.fill(); q.fillStyle = '#ffffff70'; q.beginPath(); q.ellipse(18, 33, 3, 6, 0.3, 0, 7); q.fill(); }); }
function kgPath(p, x, y, el, W) { var P = [], i; for (i = -W; i <= W; i += 2.5) { var d = Math.abs(i), off = 0; p.at.concat(p.more || []).forEach(function (T) { var b = el - T, v = d - b * 150; if (b > 0 && v > -18 && v < 5) off += v > -4 ? -44 * (1 - Math.abs(v + 0.5) / 4.5) : v > -11 ? 24 * (1 - Math.abs(v + 7.5) / 3.5) : -9 * (1 - Math.abs(v + 14.5) / 4); }); P.push([x + i, y + 7 + off * (1 - d / (W * 1.25)) * (el > p.at[p.at.length - 1] + 1 ? 0.5 : 1)]); } return P; }
X.kind('kg_ecg', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.25, 1), W = 140, col = p.c, lastT = p.at[p.at.length - 1], t = V.calmN ? 0 : time, i, aura = 1 - u01((el - lastT - 0.5) / 1.2); if (!B) return; if (!p.more) p.more = [lastT + 1.1, lastT + 2, lastT + 2.9]; B.soft(g, x, y + 6, 130, '#0a0206', 0.7 * a, 0.6); B.glow(g, x, y + 6, 110, col, (0.25 + 0.2 * aura) * a, 0.55); if (aura > 0) { B.soft(g, x, y - 46, 110, '#1a0206', 0.8 * a * aura, 1.1); for (i = 0; i < (V.lite ? 7 : 15); i++) { var z = (i - 7) / 7, h = (128 - 66 * Math.abs(z)) * (0.85 + 0.15 * sin(t * 5 + i * 2)); tongue(g, x + z * 84, y + 12, 48, h, t * 0.6, i, [p.c === KG.r ? '#5a0410' : '#5a2404', p.c === KG.r ? '#b8142a' : '#b8641c', p.c === KG.r ? '#ff6a4a' : '#ffe07a'], a * aura * 0.8); } } [46, 82, 116].forEach(function (R, k) { B.ring(g, x, y + 7, R * B.out(u01(el * 2 - k * 0.3)), col, (0.55 - k * 0.12) * a, { w: 1.4, sq: 0.58 }); }); var P = kgPath(p, x, y, el, W); g.save(); g.globalAlpha *= a; [['#14040a', 7], [col, 4.4], ['#ffffff', 1.5]].forEach(function (C, k) { if (k) { g.save(); g.globalCompositeOperation = 'lighter'; } g.fillStyle = C[0]; band(g, P, function (q) { return C[1] * Math.pow(sin(q * PI), 0.6) + 0.2; }); if (k) g.restore(); }); p.at.concat(p.more).forEach(function (T) { var fr = (el - T) * 150; if (fr > 0 && fr < W) [-1, 1].forEach(function (s) { B.glow(g, x + s * fr, y + 3, 24, col, 1 - fr / W); B.flare(g, x + s * fr, y - 6, 18 * (1 - fr / W), '#ffffff', 1 - fr / W, 0.3); }); }); g.restore(); } });
// 끝: 안도의 한숨이 하얗게 피어오른다 (기본). 각성은 큰 빛무리가 꺼진 자리에서 불티 하나가 힘없이 떨어져 땅에 닿아 꺼진다
X.kind('kg_sigh', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, i, x = q[0], y = q[1]; if (!B) return;
  if (!p.big) { for (i = 0; i < 4; i++) { var v = u01((el - i * 0.12) / 1.1); if (v <= 0 || v >= 1) continue; B.soft(g, x + p.s * (8 + 14 * v) + 3 * sin(v * 6 + i), y - 14 - 12 * v, 4 + 7 * v, '#ffffff', 0.55 * (1 - v) * u01(v * 6), 0.9); } return; }
  var fall = u01(el / 0.9), sx = x + 6 * sin(fall * 7), sy = y - 42 + 48 * fall * fall, b = el - 0.9;
  if (b < 0) { B.streak(g, sx - 2 * cos(fall * 7), sy - 9, sx, sy, 0.9, KG.y, 0.8); B.orb(g, sx, sy, 1.5, KG.y, 0.9 - 0.4 * fall); }
  else { var w = u01(b / 0.9); if (b < 0.2) B.ring(g, x, y + 6, 2 + 7 * b / 0.2, KG.y, 1 - b / 0.2, { w: 0.9, sq: 0.5 }); for (i = 0; i < 3; i++) B.soft(g, x + 3 * sin(w * 5 + i * 2) + (i - 1) * 2, y + 4 - 26 * w - i * 5 * w, 3 + 5 * w, '#d8d0c8', 0.5 * (1 - w) * u01(w * 8), 0.9); } } });
X.kind('kg_beat', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, a = 1 - f, k, i; if (!B) return; for (k = 0; k < 2; k++) { var R = (p.r + 42) * out(u01(f * 1.6 - k * 0.14)), P = [], n = 96; if (R < 4) continue; for (i = 0; i <= n; i++) { var z = i / n * PI * 2, j = i % 24, b = j === 10 ? -14 : j === 11 ? 22 : j === 12 ? -9 : 0, r = R + b * (1 - f * 0.4); P.push([x + cos(z) * r, y + 6 + sin(z) * r * 0.6]); } g.save(); g.globalAlpha = a * (k ? 0.5 : 1); g.fillStyle = '#1a0408'; band(g, P, function () { return 5.4 * a + 0.6; }); g.globalCompositeOperation = 'lighter'; g.fillStyle = p.c || KG.y; band(g, P, function () { return 3.6 * a + 0.4; }); g.fillStyle = '#ffffff'; band(g, P, function () { return 1.2 * a + 0.2; }); g.restore(); } B.glow(g, x, y + 6, p.r + 30, p.c || KG.y, 0.5 * a * a, 0.6); } });
X.kind('kg_heart', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.25), k = 0, i, t = V.calmN ? 0 : el; if (!B) return; p.at.forEach(function (T) { var b = el - T; if (b > -0.05 && b < 0.3) k = max(k, 1 - Math.abs(b) * 3.4); }); if (!p.big) { var s = 1 + 0.45 * k, y = q[1] - 62; B.glow(g, q[0], y, 52 + 30 * k, KG.r, (0.5 + 0.5 * k) * a); if (k > 0.05) B.lines(g, q[0], y, 34 + 24 * (1 - k), 50 + 54 * (1 - k), 12, 3, '#ffd0b0', k, 1); g.globalAlpha = a; stamp2(g, kgHeartArt(), q[0] - 24 * s, y - 22 * s * (1 - 0.1 * k), 48 * s, 45 * s * (1 - 0.1 * k)); } for (i = 0; i < 5; i++) { var v = (t * 1.3 + i * 0.23) % 1, sx = q[0] + (i % 2 ? 11 : -11) * (1 + 0.5 * v), sy = q[1] - 15 + 17 * v; g.globalAlpha = a * (1 - v); g.fillStyle = '#1c4a7a'; poly(g, [sx, sy - 8, sx + 3.6, sy, sx - 3.6, sy]); ball(g, '#1c4a7a', sx, sy + 0.8, 3.6); g.fillStyle = '#a8e4ff'; poly(g, [sx, sy - 6, sx + 2.5, sy, sx - 2.5, sy]); ball(g, '#a8e4ff', sx, sy + 0.6, 2.5); } g.globalAlpha = a; g.fillStyle = KG.w; for (i = 0; i < 4; i++) { var s2 = i % 2 ? 1 : -1, w = V.calmN ? 0 : sin(el * 60 + i); g.fillRect(q[0] + s2 * (11 + (i > 1 ? 4 : 0)) + w, q[1] + 2, 1.5, 9); } g.globalAlpha = 1; } });
function stamp2(g, c, x, y, w, h) { gstamp(g, c, x, y, w, h); }
// 두 손 사이의 아주 큰 빛무리. 끝내 아무것도 안 나가고 연기만 폭
function kgOrbArt() { return bake('kg_orbart', 200, 200, function (q) { var i, gr; q.translate(100, 100); for (i = 0; i < 20; i++) { q.save(); q.rotate(i * PI / 10); q.fillStyle = i % 2 ? '#ff5a1c90' : '#ffc84a90'; q.beginPath(); q.moveTo(56, -9); q.quadraticCurveTo(78, -6, i % 2 ? 84 : 98, 6); q.quadraticCurveTo(74, 8, 56, 9); q.fill(); q.restore(); } gr = q.createRadialGradient(-8, -10, 4, 0, 0, 64); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, '#fff0a0'); gr.addColorStop(0.62, '#ffb02a'); gr.addColorStop(0.85, '#f0401c'); gr.addColorStop(1, '#7a0c10'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 64, 0, 7); q.fill(); q.lineCap = 'round'; for (i = 0; i < 16; i++) { var z = i * 2.4, r = 20 + 34 * hs(i, 3); q.strokeStyle = i % 2 ? '#fff6c090' : '#c82c1060'; q.lineWidth = 2 + 2 * hs(i, 4); q.beginPath(); q.arc(0, 0, r, z, z + 0.7 + hs(i, 5)); q.stroke(); } }); }
X.kind('kg_orb', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, k = X.ease(u01(el / p.hit)), b = el - p.hit, x = q[0], y = q[1] - 76, R = 8 + 52 * k, t = V.calmN ? 0 : el, i; if (!B) return; if (b < 0) { B.glow(g, x, y, R * 3, '#ff3a1c', 0.6); B.glow(g, x, y, R * 1.8, '#ffc84a', 0.7); B.pool(g, x, y + 82, R * 1.6, KG.r, 0.7); B.lines(g, x, y, R * 1.9 + 50 * (1 - k), R * 2.6 + 90 * (1 - k), 18, 3, KG.y, 0.4 + 0.5 * k, 0.95); for (i = 0; i < 3; i++) { var w = 1 - (t * 0.9 + i / 3) % 1; B.ring(g, x, y, R * (1.1 + 1.3 * w), i % 2 ? KG.y : KG.r, (1 - w) * k, { w: 3, sq: 1 }); } at(g, x + (V.calmN ? 0 : 1.6 * k * sin(t * 70)), y, t * 1.4, 1, function () { var w2 = R * 1.56 * (1 + 0.04 * sin(t * 22)); gstamp(g, kgOrbArt(), -w2, -w2, w2 * 2, w2 * 2); }); if (!V.calmN) for (i = 0; i < 6; i++) { var sd = Math.floor(t * 14) + i * 3, z = hs(i, sd) * 6.28; B.bolt(g, x + cos(z) * R * 0.8, y + sin(z) * R * 0.8, x + cos(z) * R * 2, y + sin(z) * R * 1.9, '#ffe08a', k, sd, { jit: 8, w: 2, fork: 1 }); } } else { var u = u01(b / 0.16), w3 = u01((b - 0.1) / 0.6), cl = Q.b.cloud; if (u < 1) { g.globalAlpha = 1 - u; var r2 = R * 1.56 * (1 - u); gstamp(g, kgOrbArt(), x - r2, y - r2, r2 * 2, r2 * 2); } if (cl) for (i = 0; i < 7; i++) { var rr = (13 + 9 * w3) * (i ? 1 : 1.3); g.globalAlpha = (1 - w3) * u; gstamp(g, cl(i & 3), x + cos(i * 0.9) * (i ? 12 + 20 * w3 : 0) - rr, y + sin(i * 0.9) * (i ? 9 + 13 * w3 : 0) - 16 * w3 - rr * 0.9, rr * 2, rr * 1.75); } } g.globalAlpha = 1; } });
both(function (big) { K.reg('king', big, { motion: big ? '무서운 이름을 외치고 아무 일도 없기' : '가만히 서서 심장 소리로 울리기',
  cast: function (c) { open(c).dim(c.Z + 1).castPose(KG.y); c.fx('kg_ecg', { x: c.ux, y: c.uy, c: big ? KG.r : KG.y, at: c.T, dur: c.Z + 4.4 }); if (big) { c.wash('#8a1a1a', 0.16, c.Z).sfx('charge'); c.fx('kg_orb', on({ id: c.u.id, x: c.ux, y: c.uy }, { hit: c.Z, dur: c.Z + 0.75 })); } c.fx('kg_heart', on({ id: c.u.id, x: c.ux, y: c.uy }, { big: big, at: c.T, dur: c.Z + 0.6 })); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 c.boom('quakeHit').shake(big ? 0.12 + i * 0.05 : 0.14).light(c.ux, c.uy, 44, i % 2 ? KG.r : KG.y, 0.5, 0.3); if (L) { c.fx('kg_sigh', on({ id: c.u.id, x: c.ux, y: c.uy }, { big: big, s: c.s || 1, d: big ? 0.3 : 0.25, dur: big ? 1.9 : 1.6 })); if (big) c.at(1.2, function (c2) { c2.sfx('tap'); }); c.flash(KG.w, 0.05); } c.fx('kg_beat', { x: c.ux, y: c.uy, r: 52 + i * 11, c: i % 2 ? KG.r : KG.y, dur: 0.75 }); c.who(true, function (x, y, j, u) { c.ring(x, y + 0.2, 13, KG.y, { dur: 0.4, rise: 8 }); c.burst(x, y - 0.3, [KG.y, KG.w], 2, { spd: 14, up: 34, life: 0.6, grav: -4 }); }, 6); if (L && big) c.sfx('blink'); } }); });

// ───────── 무면 라이더 ─────────
var MM = { g: '#6ab04a', k: '#22261c', w: '#fff8dc', s: '#c8d0d8', y: '#ffe07a' };
// 8.9.48 에 다시 그렸다: 반짝이는 초록 자전거가 불티를 끌며 들이받고, 막아선 등 뒤로 커다란 아침 해가 떠올라 빛살을 편다. 넘어진 자전거는 바퀴가 헛돈다
function mmWheel() { return bake('mm_wheel', 60, 60, function (q) { var i; q.translate(30, 30); [['#14160f', 7, 25.5], ['#3c4236', 4.6, 25.5], ['#7c8474', 1.2, 27], ['#e4ecf2', 2, 21.6]].forEach(function (R) { q.strokeStyle = R[0]; q.lineWidth = R[1]; q.beginPath(); q.arc(0, 0, R[2], 0, 7); q.stroke(); }); q.strokeStyle = '#ffffff'; q.lineWidth = 0.9; q.beginPath(); q.arc(0, 0, 22, 3.4, 4.6); q.stroke(); q.strokeStyle = '#d4dce4'; q.lineWidth = 0.8; for (i = 0; i < 14; i++) { q.beginPath(); q.moveTo(cos(i * 0.449) * 3, sin(i * 0.449) * 3); q.lineTo(cos(i * 0.449 + 0.2) * 21, sin(i * 0.449 + 0.2) * 21); q.stroke(); } q.fillStyle = '#14160f'; q.beginPath(); q.arc(0, 0, 4.6, 0, 7); q.fill(); q.fillStyle = '#ffe07a'; q.beginPath(); q.arc(-0.6, -0.6, 2.8, 0, 7); q.fill(); q.fillStyle = '#ff7a3a'; q.fillRect(9, -2, 6, 3.4); }); }
function mmFrame() { return bake('mm_frame', 130, 96, function (q) { var i, P = [[26, 66, 46, 30], [46, 30, 84, 32], [84, 32, 60, 66], [60, 66, 26, 66], [46, 30, 60, 66], [88, 20, 104, 66]]; q.lineCap = 'round'; function pipes(c, w, dx, dy) { q.strokeStyle = c; q.lineWidth = w; P.forEach(function (v) { q.beginPath(); q.moveTo(v[0] + dx, v[1] + dy); q.lineTo(v[2] + dx, v[3] + dy); q.stroke(); }); } pipes('#14141f', 8, 0, 0); pipes('#50506a', 5.4, 0, 0); pipes('#a4a4c0', 2.8, -0.6, -1); pipes('#ffffff', 0.9, -1, -1.8); function bar(a, c, w) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); for (i = 2; i < a.length; i += 2) q.lineTo(a[i], a[i + 1]); q.stroke(); } bar([88, 20, 86, 12, 98, 9, 104, 14], '#14160f', 6.4); bar([88, 20, 86, 12, 98, 9, 104, 14], '#dfe8f0', 3.2); bar([46, 30, 43, 20], '#14160f', 6); bar([46, 30, 43, 20], '#dfe8f0', 2.8); q.fillStyle = '#14160f'; q.beginPath(); q.ellipse(41, 17, 15, 5.4, 0.08, 0, 7); q.fill(); q.fillStyle = '#7a4a2c'; q.beginPath(); q.ellipse(40.6, 15.8, 13, 3.4, 0.08, 0, 7); q.fill(); q.fillStyle = '#14160f'; q.beginPath(); q.arc(60, 66, 10, 0, 7); q.fill(); q.strokeStyle = '#dfe8f0'; q.lineWidth = 2.4; q.beginPath(); q.arc(60, 66, 7.4, 0, 7); q.stroke(); bar([60, 66, 68, 80], '#dfe8f0', 3); q.fillStyle = '#14160f'; q.fillRect(62, 78, 13, 5); q.fillStyle = '#14160f'; q.beginPath(); q.arc(108, 20, 7.6, 0, 7); q.fill(); q.fillStyle = '#fff6c0'; q.beginPath(); q.arc(109, 19.6, 5.6, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(107.6, 18, 2, 0, 7); q.fill(); [[70, 44, 24, 15]].forEach(function (b) { q.strokeStyle = '#8a5a30'; }); q.fillStyle = '#14160f'; q.fillRect(88, 24, 22, 17); q.fillStyle = grad(q, 0, 25, 0, 40, [0, '#e0b070', 1, '#8a5a30']); q.fillRect(89.4, 25.4, 19.2, 14.2); q.strokeStyle = '#6a4020'; q.lineWidth = 1; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(89.4, 28 + i * 3.4); q.lineTo(108.6, 28 + i * 3.4); q.stroke(); } }); }
function bike(g, s, spin) { [26, 104].forEach(function (wx) { g.save(); g.translate((wx - 65) * s, (66 - 90) * s); g.rotate(spin); gstamp(g, mmWheel(), -27 * s, -27 * s, 54 * s, 54 * s); g.restore(); }); gstamp(g, mmFrame(), -65 * s, -90 * s, 130 * s, 96 * s); }
function mmSun() { return bake('mm_sun', 240, 240, function (q) { var i, gr; q.translate(120, 120); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 16; i++) { q.save(); q.rotate(i * PI / 8); q.fillStyle = grad(q, 30, 0, 118, 0, [0, '#ffe48a', 0.5, i % 2 ? '#ffb83a70' : '#fff0b080', 1, '#ffb83a00']); q.beginPath(); q.moveTo(30, -4); q.lineTo(118, -14); q.lineTo(118, 14); q.lineTo(30, 4); q.fill(); q.restore(); } gr = q.createRadialGradient(0, 0, 4, 0, 0, 62); q.globalCompositeOperation = 'source-over'; gr.addColorStop(0, '#fff8d8'); gr.addColorStop(0.4, '#ffe48a'); gr.addColorStop(0.66, '#ffb83a'); gr.addColorStop(0.7, '#ff8a1ca0'); gr.addColorStop(1, '#ff8a1c00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 62, 0, 7); q.fill(); }); }
// 막아서기: 등 뒤로 아침 해가 떠오른다 (유닛 뒤)
X.kind('mm_dawn', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.15, 1.1), t = V.calmN ? 0 : el, k = B && B.back(u01(el / 0.5)), R = (p.big ? 132 : 104) * (0.4 + 0.6 * k), y = q[1] + 6 - 34 * k; if (!B) return; B.soft(g, q[0], q[1] - 20, 140, '#2a1404', 0.45 * a, 1); g.save(); g.beginPath(); g.rect(q[0] - 220, q[1] - 330, 440, 342); g.clip(); at(g, q[0], y, t * 0.22, 1, function () { g.globalAlpha = a * 0.96; gstamp(g, mmSun(), -R, -R, R * 2, R * 2); }); g.restore(); B.glow(g, q[0], q[1] + 10, 110, '#ffc84a', 0.55 * a, 0.2); B.streak(g, q[0], q[1] + 11, q[0] + 120 * k, q[1] + 11, 2.4, '#ffe8a0', 0.9 * a); B.streak(g, q[0], q[1] + 11, q[0] - 120 * k, q[1] + 11, 2.4, '#ffe8a0', 0.9 * a); if (!V.lite) B.embers(g, q[0], q[1] + 10, 170, 110, t, 5, '#ffd868', 16, a); } });
X.kind('mm_ride', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = X.ease(u01(el / p.go)), a = 1 - u01((el - p.go) * 6), l = (p.len * 16 - 20) * q, s = cos(p.a) < -0.1 ? -1 : 1, X0 = x + cos(p.a) * l, Y0 = y + sin(p.a) * l, t = V.calmN ? 0 : el, i, ud = Math.abs(sin(p.a)) > 0.5, sz = 0.66; if (!B) return; B.shadow(g, X0, Y0 + 9, 34, 0.5 * a); for (i = 1; i < 8; i++) B.soft(g, X0 - cos(p.a) * i * 15 * q, Y0 + 8 - sin(p.a) * i * 15 * q - 2 * i, 8 + i * 2, i % 2 ? '#d8c49a' : '#f0e4c8', 0.6 * a * (1 - i / 8)); if (!p.fling) B.streak(g, X0 - cos(p.a) * 150 * q, Y0 - 14 - sin(p.a) * 150 * q, X0, Y0 - 14, 12, '#ffd24a', 0.55 * a * q); at(g, X0, Y0 + 10 - (p.fling ? 34 * sin(PI * q) : 2 * Math.abs(sin(t * 30))), p.fling ? s * el * 15 : ud ? 0 : s * -0.2 * q, [s, 1], function () { g.globalAlpha = a; if (p.fling) { g.translate(0, 28); bike(g, sz, el * 22); } else { for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.25 : 1); g.save(); g.translate(-i * 14 * q, 0); drHorse(g, V, p.uid, false, 74, Math.floor(el * 14) % 3); g.restore(); } } }); g.globalAlpha = 1; if (el > p.go - 0.04) { var b = u01((el - p.go + 0.04) / 0.29); B.hit(g, X0 + cos(p.a) * 30, Y0 - 8 + sin(p.a) * 30, 46, b, '#ffd24a', 3); } } });
// 꽂혀 넘어진 자전거: 바퀴가 헛돌다 멎는다. 팔 벌린 이의 둘레에 빛의 테가 감돈다
X.kind('mm_stand', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.1, 0.3), t = V.calmN ? 0 : el; if (!B) return; if (p.bx == null) { p.bx = q[0] - 26; p.by = q[1] + 12; } B.soft(g, p.bx, p.by + 2, 26, '#0c0a04', 0.5 * a, 0.35); at(g, p.bx, p.by + 2, 0.1, [0.95, 0.52], function () { g.globalAlpha = a; bike(g, 0.5, 9 * (1 - Math.exp(-t * 0.8))); }); g.globalAlpha = 1; B.ring(g, q[0], q[1] + 8, 19 + 1.5 * sin(t * 5), MM.y, 0.8 * a, { w: 2, sq: 0.45 }); B.pool(g, q[0], q[1] + 6, 26, '#ffd24a', 0.6 * a); } });
X.kind('mm_rise_go', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, k, a = 1 - f; if (!B) return; k = B.back(u01(f * 3)); at(g, x, y - 8, f * 1.2, 1, function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; var R = 96 * k; gstamp(g, mmSun(), -R, -R, R * 2, R * 2); }); B.ring(g, x, y + 6, 12 + 70 * B.out(f), '#fff0b0', a * a, { w: 6 * a + 0.4, sq: 0.5 }); B.pillar(g, x, y + 10, 16 * a, 170 * k, MM.y, a); } });
// 몸으로 부딪치기: 헬멧이 앞장서고 부딪칠 때마다 노란 충격이 크게 벌어진다
X.kind('mm_tack', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = u01(el / 0.15), e = q * q, a = 1 - u01((el - 0.24) / 0.22), l = (p.len * 16 + 6) * e, i; if (!B || a <= 0) return; frame(g, x, y - 4, p.a, function () { var fl = cos(p.a) < -0.1 ? -1 : 1; g.scale(1, fl); B.streak(g, l - 150 * e, 0, l + 8, 0, 20, '#ffd24a', 0.75 * a); B.streak(g, l - 110 * e, 4, l, 2, 9, '#8fd868', 0.8 * a); for (i = 0; i < 7; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.8; g.fillStyle = i % 2 ? '#fff6d0' : '#ffd24a'; g.translate(0, (hs(i, 4) - 0.5) * 54); lens(g, l - 50 - 70 * hs(i, 5), l + 10 * hs(i, 6), 1.5); g.fill(); g.restore(); } for (i = 2; i >= 0; i--) { g.globalAlpha = a * (i ? 0.25 : 1); g.save(); g.translate(l - i * 15 * e, 0); g.rotate(0.28); g.lineCap = 'round'; g.rotate(0.3); g.translate(0, 24); drHorse(g, V, p.uid, false, 66, 0); g.restore(); } g.globalAlpha = 1;
    if (q >= 1) { var b = el - 0.15; for (i = 0; i < 3; i++) { var h = u01((b - i * 0.05) / 0.3); if (h <= 0 || h >= 1) continue; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i ? '#ffd24a' : '#ffffff'; g.globalAlpha = 1 - h; g.lineWidth = 7 * (1 - h) + 0.5; g.beginPath(); g.ellipse(l + 14 + 30 * h, 0, 9 + 12 * h, (22 + 40 * h) * (p.fin ? 1.4 : 1), 0, -1.4, 1.4); g.stroke(); g.restore(); } B.hit(g, l + 22, 0, p.fin ? 52 : 38, u01(b / 0.35), '#ffd24a', 4); if (!V.lite) B.sparks(g, l + 20, 0, u01(b / 0.35), 5, '#fff0a8', { n: 16, r: 66, up: 0.4, len: 11 }); } }); g.globalAlpha = 1; } });
both(function (big) { K.reg('mumen', big, { motion: big ? '자전거를 던지고 세 번 부딪치기' : '자전거로 들이받고 막아서기',
  cast: function (c) { open(c).dim(c.Z + 0.1).castPose(MM.g).sfx('tap'); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '따르릉!', s: c.s, dur: 0.7, c: ['#22541a', '#fffbe8', '#22541a'] }); c.at(0.12, function () { c.sfx('tap'); }); c.fx('mm_ride', { x: c.o[0], y: c.o[1], a: c.a0, len: 5, fling: big, uid: c.u.id, go: c.T[0], dur: c.T[0] + 0.25 }); if (big) c.T.slice(1).forEach(function (T, i) { c.at(T - 0.16, function () { c.sfx('swoosh'); c.fx('mm_tack', { x: c.o[0], y: c.o[1], a: c.a0, uid: c.u.id, len: 4 + i * 0.5, fin: i === 2, dur: 0.5 }); if (i === 2) c.who(true, function (x, y, j, u) { if (u && u.id === c.u.id) return; c.fx('orb', { x: x, y: y - 0.4, x1: c.ux, y1: c.uy - 0.3, h: 14, head: 'ember', s: 2, dur: 0.3 }); }, 6); }); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 c.boom(i ? 'hit' : 'slam').shake(L ? 0.34 : 0.24).stop(L ? 0.07 : 0.05).light(c.cx, c.cy, 40, MM.y, 0.6, 0.3); chips(c, [MM.y, MM.w, MM.g], 5); if (L) { c.fx('mm_dawn', { x: c.ux, y: c.uy, lx: c.ux, ly: c.uy, tid: c.u.id, big: big, dur: 4.6 }); c.wash('#8a5a08', 0.3, 1); c.boom('quakeHit').flash(MM.w, 0.06); } } }); });

// ───────── 타츠마키 ─────────
var TA = { g: '#5af0a0', d: '#0c5a3c', w: '#eafff4', e: '#7a5a3a', el: '#a8845a', gr: '#6fc85a', s: '#8a8f94' };
// 8.9.32 잔손질 (붓은 K.G): 초록 기운은 번짐과 고리로, 손은 세 겹으로, 비트는 띠에 흰 심과 불티, 내던진 자리의 터짐과 먼지, 맞부딪치는 땅덩이의 섬광
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 초록 회오리 탑이 적을 비틀고 하늘에서 바위가 떨어진다. 각성은 통째로 뜯긴 땅 두 덩이가 하늘에서 손뼉을 쳐 산산이 부서진다. 꺼진 땅 위에는 염력에 붙들린 돌들이 오래 떠 있다
function taRock(n) { return bake('ta_rockart' + n, 60, 56, function (q) { var i, P = [], m = 10; for (i = 0; i < m; i++) { var z = i / m * PI * 2 + 0.2; P.push([30 + cos(z) * 25 * (0.82 + 0.32 * hs(i, n + 20)), 28 + sin(z) * 22 * (0.82 + 0.32 * hs(i, n + 25))]); } function path(k) { q.beginPath(); P.forEach(function (c) { q.lineTo(30 + (c[0] - 30) * k, 28 + (c[1] - 28) * k); }); q.closePath(); } path(1.07); q.fillStyle = '#0c1a14'; q.fill(); path(0.98); q.save(); q.clip(); q.fillStyle = n % 2 ? grad(q, 0, 4, 0, 54, [0, '#d8b484', 0.5, '#8a6440', 1, '#3c2818']) : grad(q, 0, 4, 0, 54, [0, '#d4dcdc', 0.5, '#848c90', 1, '#343c44']); q.fillRect(0, 0, 60, 56); q.fillStyle = '#ffffff44'; q.beginPath(); q.moveTo(4, 28); q.lineTo(18, 4); q.lineTo(42, 3); q.lineTo(34, 18); q.lineTo(16, 24); q.fill(); q.fillStyle = '#00000040'; q.beginPath(); q.moveTo(50, 20); q.lineTo(60, 20); q.lineTo(54, 56); q.lineTo(18, 56); q.lineTo(34, 40); q.fill(); q.fillStyle = '#5af0a040'; q.beginPath(); q.moveTo(8, 50); q.lineTo(30, 44); q.lineTo(52, 50); q.lineTo(50, 56); q.lineTo(10, 56); q.fill(); q.strokeStyle = '#0c1a1470'; q.lineWidth = 1.3; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(12 + 30 * hs(i, n), 10 + 28 * hs(i, n + 1)); q.lineTo(20 + 30 * hs(i, n + 2), 18 + 26 * hs(i, n + 3)); q.stroke(); } q.restore(); }); }
function taStone(g, x, y, s, n, r, a) { K.G.glow(g, x, y, s * 2, TA.g, 0.5 * a); at(g, x, y, r, 1, function () { g.globalAlpha = a; gstamp(g, taRock(n % 4), -s * 1.2, -s * 1.12, s * 2.4, s * 2.24); }); g.globalAlpha = 1; }
X.kind('ta_aura', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.15), t = V.calmN ? 0 : el, i, B = K.G; if (!B) return; B.shadow(g, q[0], q[1] + 6, 16, 0.45 * a); B.glow(g, q[0], q[1] - 12, 30, TA.g, 0.3 * a); for (i = 0; i < 3; i++) { var z = t * 5 + i * 2.1; g.save(); g.translate(q[0], q[1] - 12); g.rotate(z * 0.2 + i); B.ring(g, 0, 0, 20, i ? TA.g : '#ffffff', 0.85 * a, { w: 2.2, sq: 0.25 + 0.7 * Math.abs(sin(z)) }); g.restore(); } if (!V.lite) B.embers(g, q[0], q[1] + 8, 34, 52, t, 3 + (p.tid % 5 || 0), TA.g, 7, a); } });
// 까딱하는 손가락 대신: 머리 위에서 도는 초록 별과, 까딱일 때마다 그쪽으로 그어지는 빛줄기
X.kind('ta_finger', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.15), t = V.calmN ? 0 : el, x = q[0], y = q[1] - 40, i; if (!B) return; B.glow(g, x, q[1] - 8, 54, TA.g, 0.6 * a); for (i = 0; i < 3; i++) { g.save(); g.translate(x, q[1] - 10); g.rotate(0.5 * sin(t * 2 + i * 2)); B.ring(g, 0, 0, 26 + i * 6, i ? TA.g : '#ffffff', 0.7 * a, { w: 2, sq: 0.28 + 0.1 * i }); g.restore(); } B.orb(g, x, y, 6 + sin(t * 12), TA.g, a); B.flare(g, x, y, 28 + 5 * sin(t * 15), '#ffffff', a, t * 3); p.at.forEach(function (T, k) { var b = (el - T + 0.08) / 0.35; if (b > 0 && b < 1) { B.ring(g, x, y, 6 + 60 * B.out(b), k % 2 ? '#ffffff' : TA.g, 1 - b, { w: 5 * (1 - b) + 0.4, sq: 1 }); B.slash(g, x, y, k % 2 ? 0.6 : -0.6, 40, b, TA.g, { arc: 2.4, w: 0.3 }); } }); } });
// 뭉친 덩어리를 빨래처럼 비튼다: 땅에서 하늘까지 뒤틀린 회오리 탑
X.kind('ta_wring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.15, 0.1), i, j, t = V.calmN ? 0.4 : el, k = u01(el / p.hit), sq = 1 - 0.5 * k * k, H = 120, n = 26; if (!B) return; B.shadow(g, x, y + 6, 60, 0.5 * a); B.glow(g, x, y - 40, 110 * sq, TA.g, 0.5 * a, 1); function W2(v) { return (20 + 44 * Math.pow(v, 1.3)) * sq * (1 - 0.35 * k * sin(PI * v)); } function C(v) { return [x + sin(t * 8 + v * 5) * (3 + 13 * v) * sq, y + 10 - H * v]; } for (j = 0; j < 2; j++) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < n; i++) { var v = i / (n - 1), c = C(v), w = W2(v), ph = t * (13 - 5 * v) + v * 9; g.strokeStyle = i % 4 === 0 ? '#ffffff' : i % 2 ? TA.g : '#1c8a5a'; g.globalAlpha = a * (j ? 0.85 : 0.4) * (0.5 + 0.5 * v); g.lineWidth = (i % 4 === 0 ? 1.4 : 4.6) * (0.7 + 0.5 * v); g.beginPath(); g.ellipse(c[0], c[1], w, w * 0.3, 0.08 * sin(t * 6 + i), j ? 0.1 + ph * 0 : PI, j ? PI - 0.1 : PI * 2); g.stroke(); } g.restore(); for (i = j; i < (V.lite ? 8 : 20); i += 2) { var dv = (hs(i, 3) + t * 0.3) % 1, c2 = C(dv), w2 = W2(dv) * 1.06, da = t * (7 - 2 * dv) + i * 1.3, front = sin(da) > 0; if (front !== !!j) continue; taStone(g, c2[0] + cos(da) * w2, c2[1] + sin(da) * w2 * 0.3, 4 + 5 * hs(i, 5), i, da * 2, a * (j ? 1 : 0.6)); } } for (i = 0; i < 3; i++) { var h = (t * 1.4 + i / 3) % 1; B.ring(g, x, y + 8, 20 + 60 * (1 - h), TA.g, h * a, { w: 3, sq: 0.55 }); } if (!V.lite) B.sparks(g, x, y - 30, (el * 2.5) % 1, Math.floor(el * 2.5) + 2, '#ffffff', { n: 14, r: 90 * sq, up: 0.5, len: 10 }); } });
X.kind('ta_rock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, q = u01(f * 4), b = f - 0.25, a = 1 - u01((f - 0.7) * 3.3), Y = y - 210 * (1 - q * q) - 24; if (!B) return; B.shadow(g, x, y + 6, 44 * q, 0.6 * a); if (b < 0) B.streak(g, x, Y - 150, x, Y, 40, TA.g, 0.8); taStone(g, x, Y, 31, 2, 0.3 + max(0, b) * 0.2, a); if (b > 0) { var h = u01(b / 0.5); B.hit(g, x, y, 62, h, TA.g, 3); B.ring(g, x, y + 6, 20 + 100 * B.out(h), '#ffffff', 1 - h, { w: 8 * (1 - h) + 0.5, sq: 0.58 }); B.debris(g, x, y + 4, h, 9, '#8a6a48', { n: 16, r: 84, h: 54, s: 4.6, dark: '#1c140c' }); } } });
// 뜯긴 땅 (150×110): 위는 풀밭, 아래로 흙과 뿌리, 바위가 매달린다
function taTurf() { return bake('ta_turf', 150, 110, function (q) { var i, D = [[0, 30], [8, 60], [24, 78], [40, 72], [54, 98], [72, 86], [88, 106], [104, 78], [120, 84], [138, 58], [150, 28]]; q.fillStyle = '#14100a'; q.beginPath(); q.moveTo(0, 14); D.forEach(function (c) { q.lineTo(c[0], c[1] + 2); }); q.lineTo(150, 12); q.fill(); q.fillStyle = grad(q, 0, 14, 0, 106, [0, '#b88a54', 0.35, '#8a5f38', 0.7, '#5a3a20', 1, '#2c1a0e']); q.beginPath(); q.moveTo(3, 16); D.forEach(function (c) { q.lineTo(3 + c[0] * 0.96, c[1] - 2); }); q.lineTo(147, 16); q.fill(); for (i = 0; i < 26; i++) { q.fillStyle = i % 2 ? '#3c2614' : '#d8ae78'; q.beginPath(); q.ellipse(12 + 126 * hs(i, 3), 32 + 40 * hs(i, 4), 3 + 5 * hs(i, 5), 2 + 2.4 * hs(i, 5), 0, 0, 7); q.fill(); } q.strokeStyle = '#3c2614'; q.lineWidth = 1.7; for (i = 0; i < 9; i++) { var x = 14 + i * 15; q.beginPath(); q.moveTo(x, 60); q.quadraticCurveTo(x + 9 * (hs(i, 6) - 0.5), 84, x + 20 * (hs(i, 7) - 0.5), 92 + 14 * hs(i, 8)); q.stroke(); } q.fillStyle = '#143c18'; q.beginPath(); q.moveTo(-2, 10); q.lineTo(152, 8); for (i = 15; i >= 0; i--) q.lineTo(i * 10, 24 + 9 * (i % 2) + 4 * hs(i, 9)); q.fill(); q.fillStyle = grad(q, 0, 4, 0, 30, [0, '#c0f08a', 0.5, '#6ac85a', 1, '#2c7a34']); q.beginPath(); q.moveTo(0, 8); q.lineTo(150, 6); for (i = 15; i >= 0; i--) q.lineTo(i * 10, 21 + 8 * (i % 2) + 4 * hs(i, 9)); q.fill(); for (i = 0; i < 40; i++) { q.fillStyle = i % 2 ? '#d8ffa0' : '#3a8a3c'; q.fillRect(2 + 144 * hs(i, 11), 2 + 10 * hs(i, 12), 1.5, 7); } }); }
// 네모나게 뜯긴 땅 두 덩이가 손뼉을 친다
X.kind('ta_slab', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, up = X.ease(u01((el - 0.1) / 0.45)), cl = u01((el - p.hit + 0.24) / 0.24), b = el - p.hit, i, t = V.calmN ? 0 : el; if (!B) return; cl = cl * cl; if (b < 0) { B.soft(g, x, y + 6, 110 * up, '#0c0804', 0.7, 0.55); B.glow(g, x, y + 4, 100, TA.g, 0.6 * up, 0.55); [-1, 1].forEach(function (s) { var X0 = x + s * (70 + 24 * up - 74 * cl), Y0 = y + 10 - 84 * up; B.glow(g, X0, Y0 + 20, 80, TA.g, 0.6 * up); for (i = 0; i < 4; i++) B.streak(g, X0 + (i - 1.5) * 24, y + 14, X0 + (i - 1.5) * 18, Y0 + 30, 9, TA.g, 0.6 * up); at(g, X0, Y0, s * (0.12 * up + (PI / 2 - 0.12) * cl) + 0.03 * sin(t * 9 + s), [s, 1], function () { gstamp(g, taTurf(), -62, -28, 124, 91); }); }); for (i = 0; i < (V.lite ? 6 : 16); i++) { var z = i * 2.4, r = 40 + 70 * hs(i, 3); taStone(g, x + cos(z + t) * r, y + 10 - (30 + 90 * hs(i, 5)) * up + 4 * sin(t * 4 + i), 3 + 5 * hs(i, 6), i, i + t, up); } } else { if (b < 0.6) { var h = b / 0.6; B.hit(g, x, y - 64, 92, h, TA.g, 5); [0, 0.14].forEach(function (d, j) { var h2 = u01((h - d) / (1 - d)); if (h2 > 0) B.ring(g, x, y - 64, 14 + 130 * B.out(h2), j ? TA.g : '#ffffff', 1 - h2, { w: 9 * (1 - h2) + 0.5, sq: 1 }); }); } for (i = 0; i < (p.lean ? 16 : 38); i++) { var z2 = i * 2.4, r2 = 96 * Math.sqrt(hs(i, 3)) + 8, fall = u01((b - 0.1 - hs(i, 5) * 0.2) / 0.45), k = out(b * 4), yy = y - (74 + 46 * (hs(i, 8) - 0.5)) * (1 - fall * fall) + sin(z2) * r2 * k * 0.55; taStone(g, x + cos(z2) * r2 * k, yy, 5 + 9 * hs(i, 7), i, i + b * 5 * (1 - fall), 1 - u01((b - p.dur + p.hit + 0.25) * 4)); } } } });
// 내던진 자리: 둥글게 꺼진 땅, 초록 빛이 배어나는 틈, 그 위에 붙들려 천천히 도는 돌들이 하나씩 떨어진다
function taPit() { return bake('ta_pit', 240, 154, function (q) { var i, k; q.translate(120, 77); [[106, 3, '#14180c', 0], [101, 4, '#a88a5c', -2], [95, 5, '#5c4a30', 2], [80, 6, '#40341f', 6], [60, 7, '#2a2214', 10], [38, 8, '#14110a', 13]].forEach(function (C) { q.fillStyle = C[2]; q.beginPath(); for (i = 0; i < 52; i++) { var z = i / 52 * PI * 2, m = C[0] * (0.93 + 0.1 * hs(i, C[1])); q.lineTo(cos(z) * m, sin(z) * m * 0.62 + C[3]); } q.fill(); }); q.lineCap = 'round'; for (k = 0; k < 9; k++) { var z = k * 0.698 + 0.2, x = cos(z) * 20, y = sin(z) * 12 + 9; [['#0c0a06', 5], ['#2c8a5a', 2.2]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(x, y); for (i = 1; i < 5; i++) q.lineTo(cos(z + (hs(k, i) - 0.5) * 0.5) * (20 + i * 17), sin(z + (hs(k, i) - 0.5) * 0.5) * (12 + i * 10.4) + 9 - i * 2); q.stroke(); }); } }); }
X.kind('ta_slam', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k, i, t = V.calmN ? 0 : time, W2, A = []; if (!B) return; k = B.out(u01(el / 0.16)); W2 = 92 * k; y += 6; B.soft(g, x, y, 124, '#0a1408', 0.65 * a, 0.62); g.globalAlpha = a; gstamp(g, taPit(), x - W2, y - W2 * 0.642, W2 * 2, W2 * 1.283); g.globalAlpha = 1; B.glow(g, x, y + 6, 80, TA.g, (0.55 + 0.1 * sin(t * 4)) * a, 0.6); [0, 0.1].forEach(function (d, j) { var h = (el - d) / 0.65; if (h > 0 && h < 1) B.ring(g, x, y, 16 + 116 * B.out(h), j ? TA.g : '#ffffff', 1 - h, { w: 8 * (1 - h) + 0.5, sq: 0.6 }); }); for (i = 0; i < 2; i++) B.ring(g, x, y - 24 - i * 22, 74 - i * 18 + 3 * sin(t * 3 + i), TA.g, 0.5 * a, { w: 1.8, sq: 0.4 }); for (i = 0; i < (V.lite ? 9 : 20); i++) { var rise = B.out(u01(el / 0.4)), t0 = 2 + i * 0.07, b = el - t0, an = i * 2.4 + t * 0.35 * (b < 0 ? 1 : 0) + (b < 0 ? 0 : t0 * 0.0), rr = 34 + 56 * hs(i, 5), hh = (26 + 56 * hs(i, 7)) * rise * (b < 0 ? 1 : 1 - u01(b / 0.22) * u01(b / 0.22)); if (b >= 0) { if (p['z' + i] == null) p['z' + i] = an + t * 0.35; an = p['z' + i]; } A.push([x + cos(an) * rr, y + sin(an) * rr * 0.58, hh + (b < 0 ? 3 * sin(t * 3 + i) : 0), i]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (c) { var s = 5 + 7 * hs(c[3], 9); B.soft(g, c[0], c[1] + 2, s * 1.3, '#000000', 0.5 * a, 0.45); if (c[2] > 6) B.streak(g, c[0], c[1], c[0], c[1] - c[2], s * 0.5, TA.g, 0.35 * a); taStone(g, c[0], c[1] - c[2], s, c[3], c[3] + (c[2] > 6 ? t * 0.8 : 0), a); }); B.embers(g, x, y + 10, 170, 100, -t * 0.5, 5, TA.g, V.lite ? 5 : 16, a); } });
both(function (big) { K.reg('tatsumaki', big, { motion: big ? '땅을 뜯어 하늘에서 맞부딪치기' : '손가락 하나로 뭉쳐 비틀기',
  cast: function (c) { open(c).dim(c.Z + 0.3).castPose(TA.g).pose('rise', c.Z, 9).sfx('charge'); c.fx('ta_finger', on({ id: c.u.id, x: c.ux, y: c.uy }, { at: c.T, dur: c.Z + 0.3 })); c.dim(c.Z + 0.6).light(c.ux, c.uy, 30, TA.g, 0.5, 0.4); if (K.G) K.G.buzz(c, 16); },
  beat: function (c, i, L) { var d; if (!i) { var T = tpts(c), x = 0, y = 0; T.forEach(function (q) { x += q[0]; y += q[1]; }); c.m = T.length ? [Math.round(x / T.length), Math.round(y / T.length)] : [c.cx, c.cy]; d = c.Z - c.T[0]; T.forEach(function (q) { lift(c, q[2], big ? c.T[1] - c.T[0] : d, big ? 26 : 18); c.fx('ta_aura', on({ id: q[2], x: q[0], y: q[1] }, { dur: big ? c.T[1] - c.T[0] : d })); }); if (big) c.fx('ta_slab', { x: c.m[0], y: c.m[1], hit: c.T[1] - c.T[0], lean: c.lite, dur: d + 0.75 }); else c.fx('ta_wring', { x: c.m[0], y: c.m[1], hit: d, dur: d + 0.1 }); c.boom('swoosh').shake(0.18).light(c.m[0], c.m[1], 40, TA.g, 0.6, 0.4); if (K.G) K.G.buzz(c, [20, 30, 20]); return; } var m = c.m || [c.cx, c.cy]; if (L) { c.fx('ta_slam', { x: m[0], y: m[1], dur: 4.6 }); c.wash('#0c5a34', 0.28, 0.9); [0.5, 0.72, 0.95, 1.2].forEach(function (d) { c.at(d, function (c2) { if (!c2.calm) c2.sfx('tap'); }); }); bang(c, true, 'quakeHit', m[0], m[1], TA.w, [TA.g, TA.el, TA.w], -PI / 2, 3); c.sfx('slam'); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); if (!big) c.at(0.1, function () { c.fx('ta_rock', { x: m[0], y: m[1] - 0.3, dur: 1.1 }); c.at(0.27, function () { c.sfx('quakeHit').shake(0.12); }); }); } else { c.boom(big ? 'slam' : 'close').shake(big ? 0.36 : 0.16).stop(0.05); if (big) c.fx('impact', { x: m[0], y: m[1] - 2.4, r: 34, n: 12, k: 'slash', c: TA.g, dur: 0.4 }); chips(c, [TA.g, TA.w], 4); if (K.G) K.G.buzz(c, big ? [50, 30, 90] : 24); } } }); });

// ───────── 가로우 ─────────
var GA = { b: '#58c8f0', d: '#143a78', w: '#f2fbff', r: '#ff4a4a', rd: '#6a0c1c' };
// 적들 사이를 굽이굽이 잇는 한 줄기 물길. in = 가운데로 말려드는 두 바퀴
X.kind('ga_stream', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), b = el - p.hit, i, n, C = p.red ? [GA.rd, GA.r, '#ffd8d0'] : [GA.d, GA.b, GA.w], a = 1 - u01((b - 0.05) * 4), P = p.path; n = max(2, Math.floor(P.length * q)); var S = P.slice(0, n), t = V.calmN ? 0 : el, B = K.G; if (B) for (i = 0; i < n; i += 4) B.glow(g, S[i][0], S[i][1], 15, C[1], 0.3 * a); g.globalAlpha = a * 0.4; g.fillStyle = '#04101c'; band(g, S.map(function (z) { return [z[0] + 2, z[1] + 6]; }), function (u) { return 8 * (0.35 + 0.65 * Math.pow(u, 0.6)); });      /* 8.9.36 물길 밑의 그늘 */ [[C[0], 9.5], [C[1], 6.8], [C[2], 2.2]].forEach(function (c, k) { g.globalAlpha = a * (k ? 0.95 : 0.6); g.fillStyle = b > 0 && k === 1 ? C[2] : c[0]; band(g, S.map(function (z, j) { return [z[0] + (k === 2 ? 1.6 * sin(j * 0.5 - t * 14) : 0), z[1] + (k === 2 ? 1.6 * cos(j * 0.5 - t * 14) : 0)]; }), function (u) { return c[1] * (0.35 + 0.65 * Math.pow(u, 0.6)) * (1 + 0.16 * sin(u * 30 - t * 12)); }); }); g.globalAlpha = a * 0.55; g.fillStyle = p.red ? '#ff9a90' : '#9fe4ff'; band(g, S.map(function (z, j) { return [z[0] - 1.5, z[1] - 3 - 1.2 * sin(j * 0.7 - t * 10)]; }), function (u) { return 1.5 * Math.pow(u, 0.6); });      /* 윗면의 밝은 결 */
  for (i = 2; i < n - 1; i += 3) { var za = S[i], zb = S[i + 1], dxx = zb[0] - za[0], dyy = zb[1] - za[1], dl = Math.sqrt(dxx * dxx + dyy * dyy) || 1, sd2 = i % 2 ? 1 : -1, wv = (t * 3 + hs(i, 3)) % 1, ux2 = i / n; g.globalAlpha = a * (1 - wv) * 0.95; g.fillStyle = C[2]; g.beginPath(); g.ellipse(za[0] - dyy / dl * sd2 * (6 * ux2 + 3 * wv), za[1] + dxx / dl * sd2 * (6 * ux2 + 3 * wv) - 2, 2.6 * (1 - wv * 0.5), 1.2, Math.atan2(dyy, dxx), 0, 7); g.fill();      /* 물마루 */
    if (!V.lite && i % 2) { var px2 = za[0] - dyy / dl * sd2 * (8 + 16 * wv), py2 = za[1] + dxx / dl * sd2 * (8 + 16 * wv) - 14 * sin(PI * wv); g.globalAlpha = a * (1 - wv); ball(g, C[0], px2, py2, 1.9, 1.9); ball(g, C[2], px2 - 0.4, py2 - 0.4, 1.1, 1.1); } }      /* 튀는 물방울 */
  g.globalAlpha = 1; var H = S[n - 1]; if (b < 0) { g.globalAlpha = 1; at(g, H[0], H[1], el * 9, 1, function () { g.fillStyle = C[2]; for (i = 0; i < 3; i++) at(g, 0, 0, i * 2.09, 1, function () { band(g, [[0, 0], [7, -5], [14, -2]], function (u) { return 3 * (1 - u); }); }); }); ball(g, C[2], H[0], H[1], 4.6); if (B) { B.flare(g, H[0], H[1], 13, C[2], 0.9, el * 7); if (!V.lite) B.sparks(g, H[0], H[1], (el * 5) % 1, Math.floor(el * 5) + 1, C[2], { n: 6, r: 18, up: 0.6, len: 5 }); } } if (B && !V.lite && b < 0) for (i = 3; i < n; i += 6) { var dq = (t * 1.6 + hs(i, 4)) % 1; g.globalAlpha = a * (1 - dq); ball(g, C[2], S[i][0] + (hs(i, 5) - 0.5) * 10, S[i][1] - 4 - 12 * dq + 20 * dq * dq, 1.3, 2); } g.globalAlpha = 1; } });
X.kind('ga_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var i, P = p.path, a = 1 - u01((f - 0.45) * 2), C = p.red ? [GA.rd, GA.r, '#ffd8d0'] : [GA.d, GA.b, GA.w], B = K.G, el = f * p.dur, q; if (B) { q = u01(el / (p.dur - 0.1)); for (i = 0; i < P.length; i += 9) { var wq = (1 - u01((el - p.dur + 1) / 1)) * 0.7, pw = 4 + 3 * hs(i, 3); g.globalAlpha = wq * 0.5; ball(g, p.red ? '#2a060c' : '#0a2038', P[i][0], P[i][1] + 5, pw + 1, pw * 0.45 + 0.8); g.globalAlpha = wq * 0.55; ball(g, C[1], P[i][0], P[i][1] + 5, pw, pw * 0.45); g.globalAlpha = wq * 0.6; ball(g, C[2], P[i][0] - pw * 0.3, P[i][1] + 4, pw * 0.3, pw * 0.12); var rq = (el * 0.8 + hs(i, 5)) % 1; g.globalAlpha = 1; if (i % 18 === 0) B.ring(g, P[i][0], P[i][1] + 5, pw * (0.3 + 0.9 * rq), C[2], wq * (1 - rq) * 0.5, { w: 0.9, sq: 0.45, core: false }); }      /* 8.9.36 지나온 길에 남는 젖은 자국 */
    if (!V.lite) for (i = 0; i < 16; i++) { var dq2 = u01((el - 0.05 - 0.25 * hs(i, 7)) / (0.7 + 0.4 * hs(i, 9))); if (dq2 <= 0 || dq2 >= 1) continue; var pp = P[Math.floor(hs(i, 11) * (P.length - 1))], ddx = pp[0] + (hs(i, 13) - 0.5) * 30 * dq2, ddy = pp[1] - 46 * sin(PI * dq2) * (0.5 + hs(i, 15)) + 6 * dq2; g.globalAlpha = 1 - dq2 * dq2; ball(g, C[0], ddx, ddy, 2.1, 2.5); ball(g, C[2], ddx - 0.4, ddy - 0.5, 1.2, 1.4); if (dq2 > 0.9) B.ring(g, ddx, pp[1] + 6, 5 * (dq2 - 0.9) * 10, C[2], 0.6, { w: 0.8, sq: 0.45, core: false }); }      /* 솟았다 떨어지는 물방울 */
    g.globalAlpha = 1; if (el < 0.16) B.glow(g, x, y - 6, 50, C[1], (1 - el / 0.16) * 0.5); if (el < 0.5) { B.pillar(g, x, y + 6, 20, 90 * B.back(el / 0.2) * (1 - el), C[1], 1 - el / 0.5); B.hit(g, x, y - 6, 30, el / 0.5, C[1], 3); } if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 4, 10 + 60 * B.out(q), C[2], (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); } if (!V.lite && el < 0.8) B.sparks(g, x, y - 6, el / 0.8, 6, C[2], { n: 14, r: 46, up: 0.8, len: 8 }); } f = u01(el / 0.75); a = 1 - u01((f - 0.45) * 2); for (i = 0; i < P.length; i += 5) { var z = i * 2.4, r = 24 * out(f * 2) * (0.4 + hs(i, 3)); at(g, P[i][0] + cos(z) * r, P[i][1] + sin(z) * r * 0.7 - 16 * f + 34 * f * f, z + f * 7, 1.2, function () { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, -10); g.quadraticCurveTo(7, 0, 0, 7); g.quadraticCurveTo(-7, 0, 0, -10); g.fill(); g.fillStyle = C[1]; g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(5.4, 0, 0, 5.6); g.quadraticCurveTo(-5.4, 0, 0, -8); g.fill(); g.fillStyle = C[2]; g.beginPath(); g.moveTo(-0.6, -6.4); g.quadraticCurveTo(-4, 0, -0.8, 4); g.quadraticCurveTo(-2, 0, -0.6, -6.4); g.fill(); }); } g.globalAlpha = 1; } });
X.kind('ga_pass_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { g.globalAlpha = 1 - f; [[GA.d, 5], [GA.b, 3.4], [GA.w, 1.1]].forEach(function (C) { g.fillStyle = C[0]; band(g, [[x - 22, y + 4], [x - 9, y - 9], [x + 2, y - 5], [x + 8 * f, y]], function (u) { return C[1] * u; }); }); g.globalAlpha = 1; } });
// 등 뒤로 자라는 뿔 그림자 (각성)
X.kind('ga_horn', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.5, 0.3) * 0.85, u = out(el * 1.4); at(g, q[0], q[1] - 14, 0, 1, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { g.fillStyle = GA.rd; band(g, [[s * 4, 0], [s * 16, -8 * u], [s * 21, -24 * u], [s * 12, -42 * u]], function (v) { return 7 * (1 - v) + 0.6; }); g.fillStyle = GA.r; band(g, [[s * 5, 0], [s * 15, -8 * u], [s * 19.6, -24 * u], [s * 12, -40 * u]], function (v) { return 2 * (1 - v) + 0.3; }); }); }); g.globalAlpha = 1; } });
// 8.9.32 잔손질: 둘레 2칸에 깔리는 물거울과 잔물결 (각성은 붉은 물살). 터진 뒤에는 젖은 금이 남아 잦아든다
X.kind('ga_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, C = p.red ? [GA.rd, GA.r, '#ffd8d0'] : [GA.d, GA.b, GA.w], fade = 1 - u01((el - p.dur + 0.9) / 0.9), k, t = V.calmN ? 0 : time, end = el - p.hit, i, q; if (!B) return; k = B.out(el / 0.35);
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 2, 62 * k, p.red ? '#1a0408' : '#04142a', 0.5, 0.8); B.glow(g, x, y + 2, 52 * k, C[1], 0.25 + 0.06 * sin(t * 4), 0.8);
  if (end < 0) B.ring(g, x, y + 2, 42 * k, C[1], 0.6, { w: 1.4, sq: 0.8 });
  for (i = 0; i < 3; i++) { q = (el * 0.8 + i / 3) % 1; B.ring(g, x, y + 2, (p.red ? 44 * (1 - q) : 6 + 40 * q), C[2], (p.red ? q : 1 - q) * 0.45 * k, { w: 1.1, sq: 0.8, core: false }); }
  if (end > 0) B.crack(g, x, y, 24 + 14 * B.out(end * 3), 8, 0.9, end < 1.2 ? C[1] : null);
  g.restore(); } });
// 스친 자리들 (한 조각이 모두 그린다)
X.kind('ga_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, P = p.pts, j, C = p.red ? GA.r : GA.b; if (!B) return; for (j = 0; j < P.length; j++) { var px = P[j][0] * 16 + 8, py = P[j][1] * 16 - 2, an = p.i * 1.2 + j, ca = cos(an) * 12, sa = sin(an) * 9; B.splash(g, px, py + 8, 10, f, j + p.i, C, 0.9); if (f < 0.7) B.streak(g, px - ca, py - sa, px + ca, py + sa, 1.6, '#ffffff', 1 - f / 0.7); } } });
both(function (big) { K.reg('garou', big, { motion: big ? '거꾸로 도는 물살로 말아 터뜨리기' : '적들 사이를 물길로 한 바퀴 돌기',
  cast: function (c) { open(c).dim(c.Z + 0.3).castPose(big ? GA.r : GA.b).sfx('water'); var T = [], P, i, x = c.ux * 16 + 8, y = c.uy * 16 + 6; c.near(c.ux, c.uy, 2, function (px, py) { T.push([px * 16 + 8, py * 16 + 6]); }, 5); T.sort(function (a, b) { return Math.atan2(a[1] - y, a[0] - x) - Math.atan2(b[1] - y, b[0] - x); }); if (T.length < 3 || big) { var R = []; for (i = 0; i <= (big ? 18 : 9); i++) { var z = (big ? -1 : 1) * i / 9 * PI * 2 - PI / 2, r = big ? 44 * (1 - i / 21) : 33; R.push([x + cos(z) * r, y + sin(z) * r * 0.7]); } P = R; } else { P = [[x, y]]; T.forEach(function (q, j) { var s = j % 2 ? 1 : -1, dx = q[0] - x, dy = q[1] - y, d = Math.sqrt(dx * dx + dy * dy) || 1; P.push([q[0] - dy / d * 11 * s + dx / d * 7 * s, q[1] + dx / d * 11 * s + dy / d * 7 * s]); P.push([q[0] + dy / d * 9 * s, q[1] - dx / d * 9 * s]); }); P.push(T[0]); } P = spline(P, 7); c.path = P; c.dim(c.Z + 1.1); c.fx('ga_pool', { x: c.ux, y: c.uy, red: big, hit: c.Z, dur: c.Z + 2.2 }); if (K.G) K.G.buzz(c, 16); c.fx('ga_stream', { x: c.ux, y: c.uy, path: P, red: big, hit: c.Z - 0.1, dur: c.Z + 0.2 }); if (big) c.fx('ga_horn', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z + 0.3 })); c.pose('spin', c.Z - 0.2, 3); },
  beat: function (c, i, L) { if (!L) { c.boom('swoosh').shake(0.13).stop(0.02); var T = []; c.hits(function (tx, ty) { T.push([tx, ty]); }, 6); if (T.length) c.fx('ga_nick', { x: c.ux, y: c.uy, pts: T, i: i, red: big, dur: 0.4 }); if (K.G) K.G.buzz(c, 22); chips(c, big ? [GA.r, GA.w] : [GA.b, GA.w], 3); return; } c.fx('ga_break', { x: c.ux, y: c.uy, path: c.path, red: big, dur: 2.6 }); c.boom('iceBreak').boom('quakeHit').shake(big ? 0.45 : 0.36).stop(0.07).flash(GA.w, 0.08).light(c.ux, c.uy, 44, big ? GA.r : GA.b, 0.75, 0.4); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); c.ring(c.ux, c.uy, 46, big ? GA.r : GA.b, { dur: 0.4, w: 3 }); if (big) bang(c, true, 'boom', c.ux, c.uy, GA.w, [GA.r, GA.w, GA.rd], -PI / 2, 3); } }); });

// ───────── 브리엔느 ─────────
var BR = { b: '#7ab8ff', d: '#1c3460', w: '#ffffff', s: '#c8d6ea', k: '#141c30', y: '#ffe6a8' };
// 8.9.48 에 다시 그렸다: 보름달빛 아래 긴 칼을 땅에 꽂고 맹세한다. 방패가 쿵 내려앉고, 칼이 크게 한 바퀴를 돌면 등 뒤에 산만 한 빛의 방패가 서서 오래 지킨다
// 긴 칼 (230×46, 칼끝이 오른쪽): 가운데 홈이 있는 푸른 빛 날 · 해와 달 무늬 대신 둥근 사파이어 · 금 코등이
function brSword() { return bake('br_sword', 230, 46, function (q) { q.fillStyle = '#10182c'; q.beginPath(); q.moveTo(56, 14.6); q.lineTo(206, 17); q.lineTo(229, 23); q.lineTo(206, 29); q.lineTo(56, 31.4); q.fill(); q.fillStyle = grad(q, 0, 16, 0, 30, [0, '#ffffff', 0.44, '#dbe8fa', 0.5, '#8fa8cc', 0.56, '#b8cce8', 1, '#5c7aa8']); q.beginPath(); q.moveTo(57, 16.2); q.lineTo(205, 18.2); q.lineTo(225, 23); q.lineTo(205, 27.8); q.lineTo(57, 29.8); q.fill(); q.fillStyle = '#4a6a9c'; q.fillRect(60, 21.6, 110, 2.8); q.fillStyle = '#cfe4ff'; q.fillRect(60, 21.6, 110, 0.9); q.fillStyle = '#10182c'; q.beginPath(); q.moveTo(46, 1); q.lineTo(56, 3); q.lineTo(58, 23); q.lineTo(56, 43); q.lineTo(46, 45); q.lineTo(49, 23); q.fill(); q.fillStyle = grad(q, 0, 2, 0, 44, [0, '#fff6cc', 0.3, '#ffd468', 0.7, '#c8881c', 1, '#ffe08a']); q.beginPath(); q.moveTo(48, 3); q.lineTo(54.6, 4.8); q.lineTo(56, 23); q.lineTo(54.6, 41.2); q.lineTo(48, 43); q.lineTo(50.6, 23); q.fill(); q.fillStyle = '#10182c'; q.fillRect(14, 18, 36, 10); q.fillStyle = grad(q, 0, 19, 0, 27, [0, '#6a8ac0', 0.5, '#2c4a80', 1, '#16284c']); q.fillRect(15, 19.2, 34, 7.6); q.strokeStyle = '#ffd468'; q.lineWidth = 1; for (var i = 0; i < 7; i++) { q.beginPath(); q.moveTo(17 + i * 4.6, 19.2); q.lineTo(20 + i * 4.6, 26.8); q.stroke(); } q.fillStyle = '#10182c'; q.beginPath(); q.arc(9, 23, 8.4, 0, 7); q.fill(); q.fillStyle = '#ffd468'; q.beginPath(); q.arc(9, 23, 7, 0, 7); q.fill(); q.fillStyle = '#1c5ab8'; q.beginPath(); q.arc(9, 23, 4.8, 0, 7); q.fill(); q.fillStyle = '#9fd4ff'; q.beginPath(); q.arc(7.6, 21.4, 2, 0, 7); q.fill(); }); }
function sword(g, l) { gstamp(g, brSword(), -l * 0.24, -l * 0.1, l * 1.24, l * 0.248); }
// 방패 (110×140): 은 테 · 푸른 바탕을 둘로 가른 면 · 박은 못
function brShield() { return bake('br_shieldart', 110, 140, function (q) { var i; function sh(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(3 + m, 12 + m * 0.8); q.quadraticCurveTo(30, 12 + m, 55, 1 + m); q.quadraticCurveTo(80, 12 + m, 107 - m, 12 + m * 0.8); q.bezierCurveTo(109 - m, 74, 92 - m * 0.7, 112 - m * 0.5, 55, 139 - m * 1.3); q.bezierCurveTo(18 + m * 0.7, 112 - m * 0.5, 1 + m, 74, 3 + m, 12 + m * 0.8); q.fill(); } sh(0, '#10182c'); sh(2, grad(q, 0, 0, 110, 140, [0, '#ffffff', 0.3, '#c4d4ea', 0.6, '#7c94b8', 1, '#dce8f8'])); sh(10, '#10182c'); sh(11.6, grad(q, 12, 0, 98, 0, [0, '#9fd0ff', 0.49, '#4a8ce0', 0.5, '#2a5cb0', 1, '#163670'])); q.save(); sh(11.6, '#00000000'); q.clip(); q.fillStyle = '#ffffff28'; q.beginPath(); q.moveTo(10, 10); q.lineTo(52, 10); q.lineTo(12, 84); q.fill(); q.restore(); q.fillStyle = grad(q, 50, 0, 60, 0, [0, '#ffffff', 0.5, '#d4e2f4', 1, '#7c94b8']); q.fillRect(51, 12, 8, 114); q.fillRect(14, 46, 82, 8); q.fillStyle = '#10182c'; q.beginPath(); q.arc(55, 50, 14, 0, 7); q.fill(); var gr = q.createRadialGradient(50, 45, 1, 55, 50, 12); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#ffe08a'); gr.addColorStop(1, '#a8701c'); q.fillStyle = gr; q.beginPath(); q.arc(55, 50, 12, 0, 7); q.fill(); for (i = 0; i < 12; i++) { var z = i / 12; q.fillStyle = '#ffe08a'; q.beginPath(); q.arc(i < 6 ? 7.6 + i * 1.6 * (i > 3 ? 2.4 : 0.3) : 102.4 - (i - 6) * 1.6 * (i > 9 ? 2.4 : 0.3), 22 + (i % 6) * 15, 1.9, 0, 7); q.fill(); } }); }
X.kind('br_oath', { L: 0, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'br_oath'), q = F(V, p), w = st && V.vu[st.by], B = K.G, el = f * p.dur, a = env(el, p.dur, 0.4, 0.4), i, t = V.calmN ? 0 : el; if (!w || !B) return; var x0 = w.x * 16 + 8, y0 = w.y * 16 + 2, P = [], k = out(el * 2.2); for (i = 0; i <= 20; i++) { var v = i / 20; P.push([x0 + (q[0] - x0) * v * k, y0 + (q[1] - 5 - y0) * v * k + 9 * sin(PI * v) + 1.8 * sin(v * 9 + t * 5)]); } g.save(); g.globalCompositeOperation = 'lighter'; [['#2a6ce0', 2, 0.35], [BR.b, 0.9, 0.9], ['#ffffff', 0.35, 0.9]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function () { return C[1]; }); }); g.restore(); for (i = 0; i < 3; i++) { var z = P[Math.floor(((t * 0.7 + i / 3) % 1) * 20)]; B.glow(g, z[0], z[1], 5, '#dff0ff', a); } B.ring(g, q[0], q[1] + 8, 13, BR.b, 0.85 * a, { w: 1.8, sq: 0.46 }); B.pool(g, q[0], q[1] + 6, 18, BR.b, 0.5 * a); } });
X.kind('br_block_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (!B) return; g.globalAlpha = (1 - f) * 0.9; gstamp(g, brShield(), x + 4, y - 22, 26, 33); g.globalAlpha = 1; B.hit(g, x + 16, y - 6, 20, f, BR.b, 3); } });
// 달빛: 하늘에서 비스듬히 내리는 푸른 빛기둥과 떠다니는 가루, 등 뒤의 큰 빛 방패 (유닛 뒤)
X.kind('br_light', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.3, 1.1), t = V.calmN ? 0 : time, i, b = el - p.hit, top = V.cam ? V.cam.y - 10 : y - 240, W2 = p.big ? 84 : 62; if (!B) return; B.soft(g, x, y + 6, W2 * 1.5, '#050c20', 0.62 * a, 0.64); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { var ox = (i - 1.5) * W2 * 0.5, w = 13 + 8 * hs(i, 3), gr = grad(g, 0, top, 0, y + 10, [0, '#8fc4ff00', 0.25, '#8fc4ff38', 0.85, '#b8dcff50', 1, '#b8dcff00']); g.globalAlpha = a * (0.7 + 0.3 * sin(t * 1.4 + i * 2)); g.fillStyle = gr; g.beginPath(); g.moveTo(x + ox * 0.5 + 46 - w * 0.5, top); g.lineTo(x + ox * 0.5 + 46 + w * 0.5, top); g.lineTo(x + ox + w, y + 10); g.lineTo(x + ox - w, y + 10); g.fill(); } g.restore(); B.ring(g, x, y + 6, W2 * B.out(el / 0.4), BR.b, 0.75 * a, { w: 1.8, sq: 0.62 });
  for (i = 0; i < (V.lite ? 6 : 16); i++) { var v = (t * 0.12 + hs(i, 4)) % 1; B.glow(g, x + (hs(i, 5) - 0.5) * W2 * 2 + 6 * sin(t + i), y + 10 - 120 * v, 2.4 + 2 * hs(i, 6), '#dff0ff', a * sin(PI * v)); }
  if (b > 0) { var k = B.back(u01(b / 0.3)), h = (p.big ? 142 : 124) * k; B.glow(g, x, y - h * 0.42, h * 0.8, '#4a9aff', 0.55 * a); g.save(); g.globalAlpha = a * (0.5 + 0.06 * sin(t * 3)); gstamp(g, brShield(), x - h * 0.393, y + 6 - h, h * 0.786, h); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.28; gstamp(g, brShield(), x - h * 0.393, y + 6 - h, h * 0.786, h); g.restore(); var sh = ((t * 0.45) % 1.6); if (sh < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.5 * sin(PI * sh); g.fillStyle = '#ffffff'; g.beginPath(); var sx = x - h * 0.34 + h * 0.6 * sh; g.moveTo(sx, y - h * 0.86); g.lineTo(sx + 7, y - h * 0.86); g.lineTo(sx - 9, y - h * 0.24); g.lineTo(sx - 16, y - h * 0.24); g.fill(); g.restore(); } } } });
// 땅에 꽂은 긴 칼
X.kind('br_vow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.08, 0.2), e = u01(el / 0.15), d = 1 - e * e, X0 = x + p.s * 17, b = el - 0.15; if (!B) return; if (e < 1) B.streak(g, X0, y - 250, X0, y - 40 - 150 * d, 9, BR.b, 0.9); at(g, X0, y + 15 - 170 * d + (b > 0 && b < 0.14 ? 1.6 * sin(b * 110) : 0), PI / 2, 1, function () { g.globalAlpha = a; g.beginPath(); g.rect(-140, -40, 140, 80); g.clip(); g.translate(-76, 0); sword(g, 88); }); g.globalAlpha = 1; if (b > 0) { var h = u01(b / 0.5); B.ring(g, X0, y + 14, 8 + 44 * B.out(h), BR.b, (1 - h), { w: 4 * (1 - h) + 0.4, sq: 0.46 }); B.flare(g, X0, y - 46, (p.big ? 30 : 20) * sin(PI * u01(b / 0.5)), '#dff0ff', a, 0.3); B.debris(g, X0, y + 12, h, 5, '#8a94a8', { n: 7, r: 26, h: 20, s: 2.4 }); } } });
X.kind('br_shield', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = u01(el / 0.11), a = 1 - u01((f - 0.65) * 3), b = el - 0.11, X0 = x - p.s * 15; if (!B) return; g.globalAlpha = a; gstamp(g, brShield(), X0 - 24, y + 14 - 61 - 90 * (1 - q * q), 48, 61); g.globalAlpha = 1; if (b > 0) { var h = u01(b / 0.55); B.hit(g, X0, y + 8, 34, h, BR.b, 4); B.ring(g, X0, y + 12, 14 + 80 * B.out(h), '#dff0ff', (1 - h) * (1 - h), { w: 6 * (1 - h) + 0.4, sq: 0.5 }); B.puff(g, X0, y + 13, h, 4, '#c8d0dc', 0.6, { n: 8, r: 50, s: 12, flat: 1 }); } } });
// 크게 한 바퀴: 칼이 지나간 자리에 달빛 호가 굵게 남는다
X.kind('br_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, u = B && B.out(u01(el / 0.3)), R = p.r * 1.12, i, a = 1 - u01((el - 0.3) / (p.dur - 0.3)), d = cos(p.a) < 0 ? -1 : 1; if (!B) return; y += 2; B.slash(g, x, y, p.a, R + 6, u01(el / p.dur) * 0.98, '#5aa4ff', { arc: 6, w: 0.44, dir: d, sq: 0.66, tail: 0.4, stay: 0.5 }); B.slash(g, x, y, p.a, R - 8, u01(el / p.dur * 1.1) * 0.98, '#dff0ff', { arc: 5.7, w: 0.2, dir: d, sq: 0.66, tail: 0.5, stay: 0.5 }); for (i = 3; i >= 0; i--) { var z = p.a + d * (-3 + 6 * max(0, u - i * 0.06)); at(g, x, y, 0, [1, 0.66], function () { g.rotate(z); g.scale(1, d); g.globalAlpha = (i ? 0.22 : 1) * (1 - u01((el - 0.3) / 0.16)); g.translate(R * 0.26, 0); sword(g, R * 0.84); }); } g.globalAlpha = 1; if (el < 0.12) B.glow(g, x, y, 60, '#ffffff', 1 - el / 0.12); B.ring(g, x, y + 4, 16 + (R + 46) * B.out(el / 0.6), '#9fd0ff', 1 - u01(el / 0.6), { w: 7 * (1 - u01(el / 0.6)) + 0.4, sq: 0.6 }); if (!V.lite) B.sparks(g, x, y, u01(el / p.dur), 8, '#dff0ff', { n: 26, r: 110, up: 0.3, len: 12, w: 1.6 }); } });
both(function (big) { K.reg('brienne', big, { motion: big ? '세 사람과 실로 이어져 달빛 칼 휘두르기' : '무릎 꿇고 맹세한 뒤 방패로 막기',
  cast: function (c) { open(c).dim(c.Z + 0.6).castPose(BR.b).pose('sink', c.T[0], 7).sfx('holy'); c.fx('br_light', { x: c.ux, y: c.uy, big: big, hit: c.Z, dur: c.Z + 4.6 }); var s = (c.u.face || 1) < 0 ? -1 : 1; c.fs = s; c.fx('br_vow', { x: c.ux, y: c.uy, s: s, big: big, dur: c.T[0] + 0.35 }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!i) { c.fx('br_shield', { x: c.ux, y: c.uy, s: -c.fs, dur: 0.75 }); c.boom('guard').shake(0.24).stop(0.04); return; } c.fx('br_sweep', { x: c.ux, y: c.uy, a: c.fs > 0 ? 0 : PI, r: big ? 66 : 54, dur: 0.9 }); c.boom('slash').boom('quakeHit').shake(0.36).stop(0.07).flash(BR.w, 0.07); c.wash('#123a8a', 0.32, 1); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); chips(c, [BR.b, BR.w], 6); c.light(c.ux, c.uy, 60, BR.b, 0.6, 0.4); } }); });

// ───────── 드로고 ─────────
var DG = { b: '#8a4a24', d: '#3a1c0c', m: '#c89a68', s: '#e8ecf4', y: '#ffe08a', w: '#fffbe8' };
// 8.9.48 에 다시 그렸다: 모래바람이 벽처럼 돌고 말 탄 이가 그 속을 달린다. 스칠 때마다 금빛 초승달이 허공에 남고, 큰 반달칼이 떨어져 달을 둘로 가른다
// 반달칼 (150×110, 손잡이가 왼쪽 아래)
function drArakh() { return bake('dr_arakh', 150, 110, function (q) { function bl(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(30, 84 - m); q.bezierCurveTo(52, 74, 56 + m, 30 + m, 84, 12 + m); q.bezierCurveTo(108, 2 + m, 132, 8 + m * 1.4, 147 - m * 2.4, 30 + m * 0.6); q.bezierCurveTo(128, 20 + m, 108, 24 - m, 94, 40 - m); q.bezierCurveTo(78, 60 - m, 70, 88 - m, 40, 95 - m * 1.4); q.closePath(); q.fill(); } bl(-1.2, '#1c0e06'); bl(1, grad(q, 50, 20, 100, 70, [0, '#ffffff', 0.35, '#dfe6ee', 0.55, '#9aa8b8', 1, '#4c5866'])); q.strokeStyle = '#ffffff'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(36, 82); q.bezierCurveTo(56, 72, 62, 32, 87, 16); q.bezierCurveTo(108, 6, 128, 12, 141, 27); q.stroke(); q.strokeStyle = '#5c6876'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(46, 86); q.bezierCurveTo(68, 74, 74, 44, 92, 30); q.stroke(); q.save(); q.translate(34, 90); q.rotate(-0.62 + PI); q.fillStyle = '#1c0e06'; q.fillRect(-3, -6, 38, 12); q.fillStyle = grad(q, 0, -5, 0, 5, [0, '#c87c44', 0.5, '#8a4a24', 1, '#4a220e']); q.fillRect(-2, -4.6, 35, 9.2); q.fillStyle = '#ffe08a'; for (var i = 0; i < 6; i++) q.fillRect(3 + i * 5, -4.6, 1.5, 9.2); q.fillStyle = '#1c0e06'; q.fillRect(-5, -9, 5, 18); q.fillStyle = '#ffd468'; q.fillRect(-4, -7.8, 3, 15.6); q.beginPath(); q.arc(35, 0, 5, 0, 7); q.fill(); q.restore(); }); }
function drMoon() { return bake('dr_moon', 200, 200, function (q) { var i, gr = q.createRadialGradient(78, 72, 6, 100, 100, 98); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#fff4c8'); gr.addColorStop(0.85, '#ffdc80'); gr.addColorStop(0.97, '#e8a83c'); gr.addColorStop(1, '#b0701c'); q.fillStyle = gr; q.beginPath(); q.arc(100, 100, 97, 0, 7); q.fill(); q.save(); q.clip(); for (i = 0; i < 15; i++) { var x = 20 + 160 * hs(i, 3), y = 20 + 160 * hs(i, 4), r = 6 + 20 * hs(i, 5) * hs(i, 6); q.fillStyle = '#d8a04838'; q.beginPath(); q.ellipse(x, y, r, r * 0.86, 0, 0, 7); q.fill(); q.strokeStyle = '#fff8dc70'; q.lineWidth = 1.5; q.beginPath(); q.ellipse(x + 1, y + 1, r, r * 0.86, 0, 0.3, 2.3); q.stroke(); } q.restore(); }); }
function drSand(n) { var s = Q.b.cloud && Q.b.cloud(n); return s && bake('dr_sand' + n, 64, 56, function (q) { gstamp(q, s, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = grad(q, 0, 0, 0, 56, [0, '#f4d8a4', 0.6, '#d0a468', 1, '#8a5c30']); q.fillRect(0, 0, 64, 56); q.globalCompositeOperation = 'destination-in'; gstamp(q, s, 0, 0); }); }
function drHorse(g, V, id, fl, sz, step) { var w = V.vu[id], sp, cv; try { sp = DS.unitSprite(w.u); cv = DS.spriteCanvas(w.u.side === 'ally' && !sp[1] && DS.unitSpriteName ? DS.unitSpriteName(w.u) : sp[0], sp[1], { hd: 1, flip: fl, step: step }); } catch (e) { return; } if (!cv) return; g.imageSmoothingEnabled = true; g.drawImage(cv, -sz / 2, -sz * 0.86, sz, sz); }
Q.b.rider = drHorse;
X.kind('dr_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.12, 0.3), T = p.at, n = T.length - 1, i, k = u01(el / T[n]), R = 62 - 16 * k, z = p.a + PI + (V.calmN ? k * PI * 2 : (0.6 * k + 0.4 * k * k) * PI * 2 * (n * 0.7)), Y = y + 5, N = p.lean ? 12 : 24; if (!B) return; function dust(front) { for (var i = 0; i < N; i++) { var q = i / N * PI * 2 + el * 2.8, s = sin(q); if ((s > 0) !== front) continue; var r = 13 + 6 * hs(i, 5), c = drSand(i & 3); g.globalAlpha = a * (front ? 0.5 : 0.85) * (0.75 + 0.25 * hs(i, 8)); if (c) gstamp(g, c, x + cos(q) * (R + 8) - r, Y + s * (R + 8) * 0.6 - 6 - 14 * hs(i, 3) - r * 0.87, r * 2, r * 1.75); } g.globalAlpha = 1; }
  B.soft(g, x, Y, R * 1.5, '#2a1608', 0.4 * a, 0.62); dust(false);
  for (i = 0; i < n; i++) { var b = el - T[i]; if (b < 0) continue; var an = p.a + (p.big ? i / n * PI * 2 : i * 2.3); B.slash(g, x, y - 7, an, 46, min(0.97, b / 0.9), '#ffcf5a', { arc: 2.6, w: 0.42, sq: 0.86, tail: 0.3, stay: p.big ? 0.2 : 0.5 }); if (p.big) { at(g, x, y - 7, an, 1, function () { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * (0.6 + 0.4 * (1 - u01(b * 3))); g.fillStyle = '#ffdc80'; g.beginPath(); g.arc(0, 0, 41, -0.75, 0.75); g.quadraticCurveTo(22, 0, 41 * cos(-0.75), 41 * sin(-0.75)); g.fill(); g.restore(); }); } }
  if (el < T[n] - 0.2) for (i = 3; i >= 0; i--) { var zz = z - i * 0.17, s2 = -sin(zz) < 0; at(g, x + cos(zz) * R, Y + sin(zz) * R * 0.6 + 6 - 4 * Math.abs(sin(el * 20 - i)), 0, 1, function () { g.globalAlpha = a * (i ? 0.2 : 1); drHorse(g, V, p.uid, s2, 46, Math.floor(el * 12) % 3); }); } if (!V.lite && el < T[n] - 0.2) { var hx = x + cos(z) * R, hy = Y + sin(z) * R * 0.6; B.sparks(g, hx, hy + 8, (el * 5) % 1, Math.floor(el * 5), '#ffe0a0', { n: 8, r: 26, up: 0.6, len: 6 }); } dust(true); } });
X.kind('dr_fall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, q = u01(el / p.hit), e = q * q * q, b = el - p.hit, a = 1 - u01((b - 0.16) * 4), s = p.big ? 1.15 : 1; if (!B) return; at(g, x - 30 * (1 - e), y - 150 * (1 - e) - 20 + 26 * e, -1.9 + 2.5 * e, s, function () { g.globalAlpha = a; gstamp(g, drArakh(), -36, -70, 130, 95); }); g.globalAlpha = 1; } });
// 내려친 순간: 각성은 등 뒤에 떠오른 둥근 달이 비스듬히 갈라져 두 쪽이 미끄러진다. 기본은 큰 금빛 초승달이 땅까지 벤다
X.kind('dr_cut', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur * 0.45) / (p.dur * 0.55)), i, an = -0.62, s; if (!B) return; y -= 14; if (p.big) { var R = 82, sl = 34 * X.ease(u01((el - 0.12) / 0.8)); B.glow(g, x, y, R * 1.9, '#ffcf5a', 0.6 * a); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x, y); g.rotate(an); g.translate(s * sl * 0.7, s * (2 + sl * 0.45)); g.beginPath(); g.rect(-R * 2, s < 0 ? -R * 2 : 0, R * 4, R * 2); g.clip(); g.rotate(-an); g.globalAlpha = a * 0.95; gstamp(g, drMoon(), -R, -R, R * 2, R * 2); g.restore(); } at(g, x, y, an, 1, function () { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; g.fillStyle = '#ffffff'; lens(g, -150 * u01(el * 12), 150 * u01(el * 12), 7 * (1 - u01(el / 0.7))); g.fill(); }); } else { B.slash(g, x + 6, y - 10, 2.5, 74, u01(el / p.dur), '#ffcf5a', { arc: 2.5, w: 0.5, sq: 1, tail: 0.35, stay: 0.55 }); B.slash(g, x + 6, y - 10, 2.5, 66, u01(el / p.dur * 1.1), '#ffffff', { arc: 2.3, w: 0.22, sq: 1, tail: 0.45, stay: 0.55 }); B.glow(g, x, y, 90, '#ffcf5a', 0.5 * a); } } });
X.kind('dr_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i, q; if (!B) return; if (el < 0.12) B.glow(g, x, y - 6, 74, '#ffffff', 1 - el / 0.12); at(g, x, y - 6, p.big ? -0.62 : 0.95, 1, function () { g.globalCompositeOperation = 'lighter'; var l = 96 * u01(el * 11), w = 1 - u01(el / 0.5); [['#ffb03a', 13, 0.5], ['#ffdc80', 7, 0.9], ['#ffffff', 3, 1]].forEach(function (C) { g.globalAlpha = w * C[2]; g.fillStyle = C[0]; lens(g, -l, l, C[1] * w); g.fill(); }); }); B.hit(g, x, y - 4, 42, u01(el / 0.5), '#ffd060', 3); q = u01(el / 0.9); B.ring(g, x, y + 6, 14 + 92 * B.out(q), '#fff0c0', (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.5, sq: 0.52 }); for (i = 0; i < (V.lite ? 7 : 15); i++) { var z = i * 0.419, v = u01(el / (p.dur * (0.6 + 0.4 * hs(i, 2)))), r = 20 + 76 * B.out(v * 1.4), s = (12 + 9 * hs(i, 3)) * (0.7 + 0.5 * v), c = drSand(i & 3); if (v >= 1 || !c) continue; g.globalAlpha = 0.85 * (1 - v); gstamp(g, c, x + cos(z) * r - s, y + 6 + sin(z) * r * 0.5 - 20 * v * hs(i, 4) - s, s * 2, s * 1.75); } g.globalAlpha = 1; if (!V.lite) { B.sparks(g, x, y - 6, u01(el / 1), 5, '#ffe08a', { n: 26, r: 104, up: 0.8, len: 12, w: 1.7 }); B.debris(g, x, y + 2, u01(el / 0.9), 8, '#b08a58', { n: 11, r: 54, h: 40, s: 3.4, dark: '#3a2410' }); } } });
// 남는 땅: 말발굽이 돌며 판 둥근 모랫길과 가운데의 벤 자국, 금빛이 식는다
X.kind('dr_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.3, 1.1), t = V.calmN ? 0 : time, b = el - p.hit, hot = b > 0 ? 1 - u01(b / 2.8) : 0, i, R = 52, k = u01(el / p.hit); if (!B) return; y += 7; B.soft(g, x, y, 78, '#1c0f06', 0.5 * a, 0.62); B.glow(g, x, y, 62, '#ffc850', (0.15 + 0.5 * hot) * a, 0.6); for (i = 0; i < 46; i++) { if (i / 46 > k) break; var z = p.a + PI + i / 46 * PI * 2 * 2, r = R + (i % 2 ? 5 : -5) + 3 * hs(i, 3); at(g, x + cos(z) * r, y + sin(z) * r * 0.6, Math.atan2(cos(z) * 0.6, -sin(z)), 1, function () { g.globalAlpha = a * 0.75; g.strokeStyle = '#e0c48c'; g.lineWidth = 2.2; g.beginPath(); g.ellipse(0, -0.8, 3, 2.3, 0, 0.7, 5.6); g.stroke(); g.strokeStyle = '#3a2410'; g.lineWidth = 1.7; g.beginPath(); g.ellipse(0, 0, 3, 2.3, 0, 0.7, 5.6); g.stroke(); }); } g.globalAlpha = 1; if (b > 0) at(g, x, y, p.big ? -0.4 : 0.6, 1, function () { var l = 62 * u01(b * 9); g.globalAlpha = a * 0.9; g.fillStyle = '#d8b880'; lens(g, -l, l, 7); g.fill(); g.globalAlpha = a * (0.3 + 0.6 * hot); g.fillStyle = '#5a3c1c'; lens(g, -l, l, 4.6); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; g.fillStyle = '#ffb83a'; lens(g, -l, l, 3); g.fill(); g.fillStyle = '#fff4d0'; lens(g, -l * 0.8, l * 0.8, 1.1); g.fill(); g.restore(); }); if (!V.lite) B.embers(g, x, y + 4, 110, 70, t, 6, '#ffe0a0', 12, a * (0.3 + 0.7 * hot)); g.globalAlpha = 1; } });
both(function (big) { K.reg('drogo', big, { motion: big ? '초승달 다섯으로 달을 닫고 가르기' : '한 적의 둘레를 돌며 스쳐 베기',
  cast: function (c) { open(c).dim(c.Z).castPose(DG.y).sfx('swoosh'); var q = tgt(c); c.q0 = q; c.fx('dr_scar', { x: q.x, y: q.y, a: c.a0, big: big, hit: c.Z, dur: c.Z + 4.4 }); c.sfx('charge'); c.fx('dr_ring', { x: q.x, y: q.y, a: c.a0, uid: c.u.id, at: c.T, big: big, lean: c.lite, dur: c.Z + 0.35 }); c.at(c.Z - 0.22, function () { c.fx('dr_fall', { x: q.x, y: q.y, hit: 0.22, big: big, dur: 0.66 }); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 var q = c.q0; if (!L) { c.boom('sword').shake(0.13).stop(0.02).light(q.x, q.y, 30, DG.y, 0.5, 0.2); chips(c, [DG.y, DG.w], 3); return; } c.fx('dr_cut', { x: q.x, y: q.y, big: big, dur: big ? 2 : 1 }); c.fx('dr_boom', { x: q.x, y: q.y, big: big, dur: 1.9 }); c.wash('#8a5a10', 0.34, 1); bang(c, true, 'slash', q.x, q.y, DG.w, [DG.y, DG.m, DG.w], PI / 2, 1.6); c.boom('quakeHit'); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } }); });

// ───────── 오베린 ─────────
var OB = { r: '#e0303a', d: '#6a0c1c', l: '#ff9a8a', y: '#ffd76a', g: '#8fe04a', gd: '#2c5a1c', w: '#fff6e0' };
// 8.9.48 에 다시 그렸다: 붉은 술을 단 긴 창이 몸 둘레에서 바람개비처럼 돌고, 찌를 때마다 비단이 길을 따라 구불구불 늘어난다. 기본은 창을 꽂고 돌아서면 초록 독이 땅에서 끓어오르고, 각성은 비단이 커다란 뱀이 되어 문다
// 창 (220×34, 창끝이 오른쪽)
function obSpear() { return bake('ob_spear', 220, 34, function (q) { var i; q.fillStyle = '#2a0e08'; q.fillRect(0, 13.4, 168, 7.2); q.fillStyle = grad(q, 0, 14, 0, 20, [0, '#e8a868', 0.4, '#a8622c', 1, '#54280e']); q.fillRect(1, 14.4, 166, 5.2); for (i = 0; i < 5; i++) { q.fillStyle = '#ffd76a'; q.fillRect(8 + i * 34, 13.6, 4, 6.8); q.fillStyle = '#a8701c'; q.fillRect(8 + i * 34, 17.6, 4, 2.8); } for (i = 0; i < 4; i++) { q.fillStyle = ['#6a0c1c', '#b01c2c', '#e8404a', '#ff8a80'][i]; q.beginPath(); q.moveTo(166, 17); q.quadraticCurveTo(150, 30 - i * 2, 128 + i * 5, 33 - i * 3); q.quadraticCurveTo(146, 24 - i, 158, 17); q.fill(); } q.fillStyle = '#2a1404'; q.beginPath(); q.moveTo(162, 9); q.lineTo(178, 6); q.quadraticCurveTo(200, 8, 219, 17); q.quadraticCurveTo(200, 26, 178, 28); q.lineTo(162, 25); q.fill(); q.fillStyle = grad(q, 0, 7, 0, 27, [0, '#fffbe0', 0.48, '#ffe08a', 0.5, '#c88a24', 1, '#8a5a10']); q.beginPath(); q.moveTo(164, 11); q.lineTo(178, 8); q.quadraticCurveTo(199, 10, 214, 17); q.quadraticCurveTo(199, 24, 178, 26); q.lineTo(164, 23); q.fill(); q.fillStyle = '#8fe04a'; q.beginPath(); q.moveTo(196, 15.6); q.lineTo(214, 17); q.lineTo(196, 18.4); q.fill(); }); }
function obPole(g, l) { gstamp(g, obSpear(), -l * 0.5, -l * 0.0773, l, l * 0.1546); }
function silk(p, k, n) { var P = [], i, L = p.len * 16; for (i = 0; i <= n; i++) { var u = i / n, z = u * PI * 2 * p.lp; P.push([8 + L * u * 0.98 + 9 * sin(z), (17 + 6 * sin(u * 5)) * sin(z * 0.5 + 0.6) * (u < 0.06 ? u * 16 : 1)]); } return P.slice(0, max(2, Math.ceil((n + 1) * k))); }
// 뱀 머리 (위턱 · 아래턱). 비단 비늘에 금테
function obJaw(top) { return bake('ob_jaw' + (top ? 1 : 0), 96, 60, function (q) { var i; if (top) { q.fillStyle = '#3a0610'; q.beginPath(); q.moveTo(0, 50); q.bezierCurveTo(2, 14, 30, 2, 52, 8); q.bezierCurveTo(74, 13, 92, 28, 95, 46); q.lineTo(90, 52); q.quadraticCurveTo(48, 40, 0, 50); q.fill(); q.fillStyle = grad(q, 0, 4, 20, 50, [0, '#ff9a8a', 0.35, '#e83444', 0.75, '#a81428', 1, '#5c0a18']); q.beginPath(); q.moveTo(3, 47); q.bezierCurveTo(5, 16, 31, 5, 51, 11); q.bezierCurveTo(72, 16, 88, 29, 91.6, 45); q.quadraticCurveTo(48, 36, 3, 47); q.fill(); q.strokeStyle = '#ffd76a90'; q.lineWidth = 1.1; for (i = 0; i < 11; i++) { q.beginPath(); q.arc(8 + (i % 6) * 9 + (i > 5 ? 4 : 0), 32 - (i > 5 ? 11 : 0), 5, 0.3, 2.8); q.stroke(); } q.strokeStyle = '#ffd76a'; q.lineWidth = 2; q.beginPath(); q.moveTo(3, 46); q.quadraticCurveTo(48, 35, 91, 44); q.stroke(); q.fillStyle = '#3a0610'; q.beginPath(); q.ellipse(60, 24, 10, 6.4, 0.3, 0, 7); q.fill(); q.fillStyle = '#ffe44a'; q.beginPath(); q.ellipse(60, 24, 8, 4.8, 0.3, 0, 7); q.fill(); q.fillStyle = '#14040a'; q.beginPath(); q.ellipse(61, 24, 1.6, 4.6, 0.1, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(57.6, 21.8, 1.4, 0, 7); q.fill(); q.fillStyle = '#3a0610'; q.beginPath(); q.ellipse(85, 33, 2.4, 1.6, 0.5, 0, 7); q.fill(); [[74, 42, 16], [82, 43, 11]].forEach(function (t) { q.fillStyle = '#3a0610'; q.beginPath(); q.moveTo(t[0] - 4.6, t[1] - 1); q.lineTo(t[0] + 4.6, t[1]); q.quadraticCurveTo(t[0] + 2, t[1] + t[2] * 0.7, t[0] - 2, t[1] + t[2] + 1.6); q.fill(); q.fillStyle = '#fffbe6'; q.beginPath(); q.moveTo(t[0] - 3, t[1]); q.lineTo(t[0] + 3.2, t[1] + 0.6); q.quadraticCurveTo(t[0] + 1, t[1] + t[2] * 0.6, t[0] - 1.6, t[1] + t[2] - 0.6); q.fill(); }); } else { q.fillStyle = '#3a0610'; q.beginPath(); q.moveTo(0, 8); q.quadraticCurveTo(50, 18, 88, 12); q.quadraticCurveTo(82, 32, 48, 34); q.quadraticCurveTo(10, 34, 0, 8); q.fill(); q.fillStyle = grad(q, 0, 10, 0, 33, [0, '#8a1020', 0.4, '#c8202e', 1, '#5c0a18']); q.beginPath(); q.moveTo(4, 11); q.quadraticCurveTo(50, 20, 84, 14); q.quadraticCurveTo(78, 29, 48, 31.4); q.quadraticCurveTo(14, 31, 4, 11); q.fill(); q.fillStyle = '#ffb0b8'; q.beginPath(); q.moveTo(10, 12); q.quadraticCurveTo(46, 20, 74, 15); q.quadraticCurveTo(50, 24, 10, 12); q.fill(); q.fillStyle = '#fffbe6'; q.beginPath(); q.moveTo(74, 15); q.lineTo(80, 14.4); q.lineTo(78, 5); q.fill(); } }); }
X.kind('ob_silk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.hit - 0.3) / 0.45), k = 0, i, T = p.at, n = T.length - 1, near = -1; if (!B) return; for (i = 0; i < n; i++) { k += X.ease(u01((el - T[i] + 0.1) / 0.14)) / n; if (el > T[i] - 0.1) near = i; }
  frame(g, x, y - 4, p.a, function () { var P = silk(p, max(0.04, k), 60), H = P[P.length - 1], Hp = P[max(0, P.length - 3)], han = Math.atan2(H[1] - Hp[1], H[0] - Hp[0]), sn = p.big && el > p.hit - 0.5; function W2(u) { return (sn ? 1.35 : 1) * (0.55 + 0.45 * sin(u * 17 + el * 6)) + 0.1; } [['#3a0610', 8.6, 0], ['#a8142a', 7.2, 0], ['#ee3a48', 5.6, -0.6], ['#ff9a90', 2.2, -1.8], ['#ffd76a', 0.9, 2.4]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; band(g, P.map(function (q) { return [q[0], q[1] + C[2]]; }), function (u) { return C[1] * W2(u); }); });
    if (near >= 0 && el < T[n] - 0.35) { var b = el - T[near], e = u01((b + 0.1) / 0.1), th = e * (1 - u01((b - 0.06) / 0.14)), tx = p.len * 16 * ((near + 1) / n) + 6, ty = (near % 2 ? 1 : -1) * 12, an = Math.atan2(ty * 0.5, tx); at(g, 0, 0, an, 1, function () { var d = tx * th; B.streak(g, d - 110, 0, d + 16, 0, 9, '#ff5a4a', 0.75 * th); g.globalAlpha = 0.3 + 0.7 * th; g.translate(d - 46, 0); obPole(g, 128); }); if (b > -0.02 && b < 0.2) { B.hit(g, tx, ty * 0.5, 25, u01((b + 0.02) / 0.22), '#ffd060', near); if (!V.lite) B.sparks(g, tx, ty * 0.5, u01((b + 0.02) / 0.22), near + 3, '#fff0c0', { n: 9, r: 36, grav: 0, up: 0, len: 9 }); } }
    if (sn) { var bt = el - p.hit, lunge = u01((bt + 0.16) / 0.16), o = bt < 0 ? 0.75 * u01((bt + 0.5) / 0.28) : 0.75 * (1 - u01(bt / 0.06)) + 0.05, hx = H[0] + 14 - 40 * u01((bt + 0.5) / 0.3) * (1 - lunge * lunge) + 12 * lunge * lunge, s = 1.05, fl = cos(p.a) < -0.1 ? -1 : 1; at(g, hx, H[1] * (1 - lunge), 0, [s, s * fl], function () { g.globalAlpha = a; B.glow(g, 20, 0, 60, '#ff3a48', 0.5 * a); at(g, -22, 2, o * 0.7, 1, function () { gstamp(g, obJaw(0), 0, -8, 82, 51); }); if (o > 0.2) { g.strokeStyle = '#ff5a6a'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(14, 6); g.quadraticCurveTo(44, 8 + 4 * sin(el * 30), 66, 2); g.lineTo(74, -3); g.moveTo(66, 2); g.lineTo(75, 6); g.stroke(); } at(g, -22, 2, -o, 1, function () { gstamp(g, obJaw(1), -2, -47, 88, 55); }); }); if (bt > 0) { B.hit(g, hx + 46, 0, 50, u01(bt / 0.5), '#8fe04a', 4); } } }); g.globalAlpha = 1; } });
// 몸 둘레에서 도는 창: 바람개비 같은 잔상과 발밑의 흙먼지
X.kind('ob_dancer', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.08, 0.2), t = V.calmN ? 0 : el, i; if (!B) return; B.puff(g, q[0], q[1] + 9, (el * 2) % 1, 3, '#e0c89a', 0.5 * a, { n: 6, r: 32, s: 8, flat: 1 }); at(g, q[0], q[1] - 2, 0, [1, 0.5], function () { for (i = 0; i < 2; i++) B.slash(g, 0, 0, t * 15 + i * PI, 46, 0.3, i ? '#ffd76a' : '#ff4a4a', { arc: 2, w: 0.24, lag: 0.2, stay: 0.4 }); for (i = 3; i >= 0; i--) { g.save(); g.rotate(t * 15 - i * 0.16); g.globalAlpha = a * (i ? 0.2 : 1); obPole(g, 96); g.restore(); } }); g.globalAlpha = 1; } });
// 땅에 꽂힌 창: 부르르 떨고 술이 흔들린다
X.kind('ob_plant', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = env(el, p.dur, 0.05, 0.5), e = u01(el / 0.12), d = 1 - e * e, sh = V.calmN ? 0 : 0.13 * sin(el * 46) * (1 - u01(el / 0.7)); if (!B) return; B.soft(g, x + 12, y + 13, 14, '#0c0604', 0.6 * a, 0.4); at(g, x + 12, y + 13 - 150 * d, PI / 2 + 0.16 + sh, 1, function () { g.globalAlpha = a; g.beginPath(); g.rect(-140, -30, 138, 60); g.clip(); g.translate(-40, 0); obPole(g, 86); }); g.globalAlpha = 1; if (el > 0.12) { var h = u01((el - 0.12) / 0.4); B.ring(g, x + 12, y + 13, 6 + 34 * B.out(h), '#ffe08a', 1 - h, { w: 3 * (1 - h) + 0.4, sq: 0.46 }); B.debris(g, x + 12, y + 12, h, 4, '#a08058', { n: 7, r: 22, h: 18, s: 2.2 }); } } });
// 독이 한꺼번에 돈다: 맞은 이마다 초록 핏줄이 번지고 방울과 김이 솟는다
X.kind('ob_venom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i, j, a = 1 - u01((f - 0.5) * 2), u = out(f * 3), S = Q.shade(V, p.tid, '#5ab42a', V.vu[p.tid] && V.vu[p.tid].u.face < 0), t = V.calmN ? 0 : time; if (!B) return; B.glow(g, x, y - 4, 32, '#8fe04a', 0.7 * a); B.pillar(g, x, y + 10, 11 * a, 100 * u, '#6fd02a', 0.75 * a); g.globalAlpha = a * 0.6; stamp(g, S, x, y); for (i = 0; i < 5; i++) { var z = i * 1.257 + 0.5, P = []; for (j = 0; j <= 8; j++) { var v = j / 8 * u, w = z + sin(v * 6 + i) * 0.5; P.push([x + cos(w) * 22 * v, y - 2 + sin(w) * 19 * v]); } g.globalAlpha = a; g.fillStyle = '#163a0c'; band(g, P, function (k) { return 2.6 * (1 - k) + 0.5; }); g.fillStyle = '#a8f05a'; band(g, P, function (k) { return 1.3 * (1 - k) + 0.25; }); } g.globalAlpha = 1; for (i = 0; i < (V.lite ? 4 : 9); i++) { var b = (f * 1.5 + hs(i, 3)) % 1, r = (2 + 3 * hs(i, 4)) * sin(PI * b), bx = x + (hs(i, 5) - 0.5) * 30, by = y + 6 - 44 * b; if (r < 0.5) continue; g.globalAlpha = a; ball(g, '#163a0c', bx, by, r + 0.9); ball(g, '#7fd83a', bx, by, r); ball(g, '#f0ffd0', bx - r * 0.3, by - r * 0.35, r * 0.34); } g.globalAlpha = 1; } });
// 독 웅덩이 (바닥): 길을 따라 초록 독이 번져 부글거리며 오래 끓다 마른다
function obPool() { return bake('ob_pool', 220, 90, function (q) { var k, i; q.translate(110, 45); [['#0e2608', 1], ['#2c6a14', 0.95], ['#55b424', 0.84], ['#8fe04a', 0.6]].forEach(function (C) { q.fillStyle = C[0]; q.beginPath(); for (i = 0; i <= 80; i++) { var z = i / 80 * PI * 2, r = (0.84 + 0.1 * sin(z * 5 + 1) + 0.06 * sin(z * 9)) * C[1]; q.lineTo(cos(z) * 106 * r, sin(z) * 42 * r - (1 - C[1]) * 6); } q.fill(); }); for (i = 0; i < 12; i++) { var x = (hs(i, 3) - 0.5) * 160, y = (hs(i, 4) - 0.5) * 50, s = 2 + 5 * hs(i, 5); q.strokeStyle = '#d4ff90'; q.lineWidth = 1; q.beginPath(); q.ellipse(x, y, s * 1.5, s, 0, 0, 7); q.stroke(); } }); }
X.kind('ob_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), k = B && B.back(u01(el / 0.35)), l = p.len * 16, t = V.calmN ? 0 : time, i, cx = x + cos(p.a) * l * 0.55, cy = y + 7 + sin(p.a) * l * 0.55; if (!B) return; for (i = 0; i < 4; i++) B.soft(g, x + cos(p.a) * l * (i + 0.5) / 4, y + 7 + sin(p.a) * l * (i + 0.5) / 4, 34, '#081404', 0.55 * a, 0.8); at(g, cx, cy, p.a, k, function () { g.globalAlpha = a * 0.88; gstamp(g, obPool(), -l * 0.62, -24, l * 1.24, 48); }); g.globalAlpha = 1; for (i = 0; i < 4; i++) B.glow(g, x + cos(p.a) * l * (i + 0.6) / 4.4, y + 7 + sin(p.a) * l * (i + 0.6) / 4.4, 28, '#7fd83a', (0.35 + 0.1 * sin(t * 4 + i)) * a, 0.8); for (i = 0; i < (V.lite ? 5 : 13); i++) { var v = (t * 0.7 + hs(i, 3)) % 1, d = l * (0.05 + hs(i, 4)), o = (hs(i, 5) - 0.5) * 30, px = x + cos(p.a) * d - sin(p.a) * o, py = y + 7 + sin(p.a) * d + cos(p.a) * o, s = 4.6 * sin(PI * min(1, v * 1.2)) * (0.5 + hs(i, 6)); if (v < 0.83) { if (s > 0.6) { g.globalAlpha = a; ball(g, '#163a0c', px, py - s * 0.5, s + 0.8); ball(g, '#7fd83a', px, py - s * 0.5, s); ball(g, '#f0ffd0', px - s * 0.3, py - s * 0.9, s * 0.32); g.globalAlpha = 1; } } else B.ring(g, px, py, 3 + 50 * (v - 0.83), '#c8ff80', (1 - (v - 0.83) / 0.17) * a, { w: 1.1, sq: 0.6 }); } for (i = 0; i < (V.lite ? 3 : 8); i++) { v = (t * 0.28 + i / 8) % 1; d = l * hs(i, 7); B.soft(g, x + cos(p.a) * d + 7 * sin(t + i), y + sin(p.a) * d - 74 * v, 9 + 15 * v, i % 2 ? '#a8f05a' : '#4a9a24', 0.34 * a * sin(PI * v)); } } });
both(function (big) { K.reg('oberyn', big, { motion: big ? '붉은 비단 길이 뱀이 되어 물기' : '춤추듯 찌르고 돌아서면 독이 돌기',
  cast: function (c) { open(c).castPose(OB.r).sfx('swoosh').dim(c.Z + 1.9); c.fx('ob_dancer', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z - 0.5 })); c.fx('ob_silk', { x: c.ux, y: c.uy, a: c.a0, len: 5, lp: big ? 4 : 3, at: c.T, hit: c.Z, big: big, dur: c.Z + 0.75 }); c.at(c.Z - 0.5, function () { if (!big) c.fx('ob_plant', { x: c.ux, y: c.uy, dur: 4 }); c.sfx('pike_thrust'); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!L) { c.boom('sword').shake(0.09).stop(0.012); chips(c, [OB.r, OB.y], 2); return; } tpts(c).slice(0, 6).forEach(function (q) { c.fx('ob_venom', { x: q[0], y: q[1], tid: q[2], dur: 1.1 }); }); c.boom(big ? 'slam' : 'poison').shake(0.32).stop(0.06).flash(OB.y, 0.06).light(c.cx, c.cy, 44, OB.g, 0.7, 0.4); c.fx('ob_pool', { x: c.o[0], y: c.o[1], a: c.a0, len: 5, dur: 4.6 }); c.wash('#1c5a10', 0.34, 1.1); chips(c, [OB.g, OB.r], 5); } }); });

// ───────── 나이트 킹 ─────────
var NK = { b: '#8fe0ff', d: '#0c1a30', m: '#2c5a8a', w: '#f4fcff', e: '#4adcff' };
// 8.9.32 잔손질 (붓은 K.G): 밤의 바닥은 가장자리가 풀리는 어둠과 서리빛으로, 푸른 눈에는 빛을, 얼음 가시에는 고리와 반짝임을, 끝에는 서리 고리와 눈안개를
X.kind('nk_night', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.5, 0.7), i; if (K.G) { K.G.soft(g, x, y + 4, p.big ? 130 : 84, NK.d, a * (p.big ? 0.7 : 0.5), 0.66); K.G.glow(g, x, y + 4, p.big ? 96 : 60, NK.m, 0.25 * a, 0.66); K.G.ring(g, x, y + 4, (p.big ? 88 : 56) * out(el * 2), NK.b, 0.35 * a, { w: 1.2, sq: 0.66, core: false }); } else { g.globalAlpha = a * (p.big ? 0.62 : 0.4); ball(g, NK.d, x, y + 4, p.big ? 92 : 58, p.big ? 60 : 38); } g.globalAlpha = a * 0.7; for (i = 0; i < 26; i++) { var z = i * 2.4, r = (p.big ? 84 : 52) * Math.sqrt((i + 0.5) / 26); ball(g, i % 3 ? NK.w : NK.b, x + cos(z) * r, y + 6 + sin(z) * r * 0.62, 7 + 6 * hs(i, 3), 2.2 + 1.6 * hs(i, 5)); } g.globalAlpha = 1; } });
// 하나씩 켜지는 푸른 눈 한 쌍씩
X.kind('nk_eyes', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 0.5) * 2), i, n = p.n; for (i = 0; i < n; i++) { var k = u01((el - 0.1 - i * p.dur * 0.55 / n) * 6); if (k <= 0) continue; var row = i % 3, X0 = x + (hs(i, 3) - 0.5) * 176, Y0 = y - 44 - row * 11 + 5 * hs(i, 5), s = 1.1 - row * 0.22, bl = V.calmN ? 1 : (el * 0.7 + hs(i, 9)) % 1 < 0.05 ? 0.1 : 1; g.globalAlpha = a * k * 0.75; g.fillStyle = NK.d; poly(g, [X0 - 8 * s, Y0 + 17 * s, X0 - 6 * s, Y0 - 5 * s, X0, Y0 - 9 * s, X0 + 6 * s, Y0 - 4 * s, X0 + 9 * s, Y0 + 17 * s]); g.globalAlpha = 1; if (K.G) K.G.glow(g, X0, Y0, 9 * s, NK.e, 0.6 * a * k * bl); g.globalAlpha = a * k; [-1, 1].forEach(function (q) { ball(g, NK.e, X0 + q * 2.7 * s, Y0, 2.2 * s, 2.2 * s * bl); ball(g, NK.w, X0 + q * 2.7 * s, Y0, 1 * s, 1 * s * bl); }); } g.globalAlpha = 1; } });
X.kind('nk_snow', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.4, 0.5), i, t = V.calmN ? 0.4 : el; for (i = 0; i < (p.lean ? 18 : 40); i++) { var v = (t * (0.2 + 0.16 * hs(i, 3)) + hs(i, 5)) % 1; g.globalAlpha = a * 0.9 * sin(PI * v); ball(g, NK.w, x + (hs(i, 7) - 0.5) * 190 + 8 * sin(t * 1.5 + i), y - 78 + 132 * v, 1 + 1.3 * hs(i, 9)); } g.globalAlpha = 1; } });
// 8.9.36 뿔관을 쓴 키 큰 뒷모습은 거뒀다 (큰 사람 그림). 몸 둘레에서 얼음 가시가 왕관처럼 천천히 솟고, 가운데로 찬 빛이 선다
X.kind('nk_arms', { L: 0, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.35, 0.3) * 0.95, k = X.ease(u01((el - p.from) / (p.hit - p.from))), x = q[0], y = q[1] + 9, i, t = V.calmN ? 0 : time; if (!B) return;
  B.soft(g, x, y, 26, '#060c18', 0.5 * a, 0.5); g.save(); g.globalAlpha *= a; B.pillar(g, x, y, 7 + 3 * k, 30 + 50 * k, NK.e, 0.35 + 0.25 * k); g.restore();
  for (i = 0; i < 9; i++) { var z = i / 9 * PI * 2 + 0.35, back = sin(z) < 0, px = x + cos(z) * 17, py = y + sin(z) * 9, h = (10 + (i % 2 ? 26 : 16) * k) * (0.8 + 0.3 * hs(i, 3)) * (0.3 + 0.7 * u01(el * 3 - i * 0.08)), w = 3.4; g.globalAlpha = a * (back ? 0.55 : 0.95); g.fillStyle = '#123a5c'; poly(g, [px - w - 0.8, py + 1, px + cos(z) * 2, py - h - 1.6, px + w + 0.8, py + 1]); g.fillStyle = NK.m; poly(g, [px, py, px + cos(z) * 2, py - h, px + w, py]); g.fillStyle = NK.b; poly(g, [px - w, py, px + cos(z) * 2, py - h, px + 0.6, py]); g.fillStyle = NK.w; poly(g, [px - w * 0.8, py, px + cos(z) * 2, py - h, px - w * 0.3, py]); if (!back && k > 0.7 && i % 2) { g.globalAlpha = 1; B.flare(g, px + cos(z) * 2, py - h, 4 + 2 * sin(t * 7 + i), NK.w, a * (k - 0.7) / 0.3, i); } }
  g.globalAlpha = 1; } });
// 끝 (바닥): 서리꽃이 가운데에서 바깥으로 번져 땅을 덮고, 오래 남았다가 녹는다
X.kind('nk_frost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 1) / 1), R = p.big ? 96 : 66, i, j, n = V.lite ? 14 : 30; if (!B) return;
  g.save(); g.globalAlpha *= fade; B.glow(g, x, y + 5, R * 0.9 * u01(el / 0.8), NK.b, 0.18, 0.62);
  for (i = 0; i < n; i++) { var rr = R * Math.sqrt((i + 0.5) / n), an = i * 2.4, k = B.out((el - rr / R * 0.9) / 0.35), px = x + cos(an) * rr, py = y + 6 + sin(an) * rr * 0.6, s = (3.4 + 3.6 * hs(i, 3)) * k; if (k <= 0) continue;
    g.globalAlpha = fade * 0.3; ball(g, NK.w, px, py, s * 1.5, s * 0.8); g.globalAlpha = fade * 0.9; g.fillStyle = i % 3 ? NK.w : NK.b; for (j = 0; j < 3; j++) { g.save(); g.translate(px, py); g.scale(1, 0.62); g.rotate(j * PI / 3 + hs(i, 5)); g.fillRect(-s, -0.45, s * 2, 0.9); g.fillRect(s * 0.5, -1.6, 0.9, 3.2); g.fillRect(-s * 0.5 - 0.9, -1.6, 0.9, 3.2); g.restore(); }
    if (!V.lite && i % 5 === 0) { var tw = ((V.calmN ? 0 : time) * 0.6 + hs(i, 7)) % 1; if (tw < 0.18) { g.globalAlpha = 1; B.flare(g, px, py, 3 + 4 * sin(PI * tw / 0.18), NK.w, fade * sin(PI * tw / 0.18), i); } } }
  g.restore(); g.globalAlpha = 1; } });
X.kind('nk_line', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var u = out(f * 4), a = 1 - u01((f - 0.55) * 2.2), i, n = 16; if (K.G) { K.G.ring(g, x, y + 7, 24 + 22 * out(f * 2), NK.w, a * (1 - f), { w: 2.4 * (1 - f) + 0.5, sq: 0.62 }); K.G.glow(g, x, y + 4, 40, NK.b, 0.4 * a, 0.62); if (!V.lite && f < 0.6) K.G.sparks(g, x, y - 4, f / 0.6, 5, NK.w, { n: 12, r: 40, up: 0.8, len: 7 }); } for (i = 0; i < n * u; i++) { var z = -0.4 + i / n * PI * 2, r = 24, h = (9 + 13 * hs(i, 3)) * out(f * 6 - i * 0.1); at(g, x + cos(z) * r, y + 7 + sin(z) * r * 0.62, cos(z) * 0.5, 1, function () { g.globalAlpha = a; g.fillStyle = NK.m; poly(g, [-4.2, 1, 0, -h - 1.6, 4.2, 1]); g.fillStyle = NK.b; poly(g, [-3.2, 0, 0, -h, 3.2, 0]); g.fillStyle = NK.w; poly(g, [-2.4, 0, 0, -h, -0.4, 0]); }); } g.globalAlpha = 1; } });
X.kind('nk_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var u = out(f * 2.4), a = 1 - u01((f - 0.6) * 2.6), i; if (K.G) { K.G.soft(g, x, y + 9, 16, '#060c18', 0.6 * a, 0.5); K.G.pool(g, x, y + 7, 18, NK.e, 0.6 * a); K.G.crack(g, x, y + 4, 8 + 8 * u, 3 + Math.round(x), 0.8 * a, NK.e); } at(g, x, y + 9, 0, 1, function () { g.globalAlpha = a; g.beginPath(); g.save(); g.rect(-20, -60, 40, 60); g.clip(); at(g, 0, 24 * (1 - u), 0.1 * sin(f * 12), 1, function () { [[NK.d, 1.3], [NK.b, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; band(g, [[1, 2], [0, -8], [-1, -15]], function (v) { return 1.7 + 1.3 * v + o; }); ball(g, C[0], -1, -18, 4.4 + o, 4 + o); for (i = 0; i < 4; i++) { var z = -2.5 + i * 0.5, l = i === 0 || i === 3 ? 6 : 8; band(g, [[-1 + cos(z) * 3.4, -18 + sin(z) * 3.4], [-1 + cos(z) * (3 + l), -18 + sin(z) * (3 + l)], [2 + cos(z + 0.55) * (4 + l), -18 + sin(z + 0.55) * (5 + l)]], function (v) { return 1.4 - 0.9 * v + o * 0.7; }); } band(g, [[2, -16], [6, -17], [8, -21]], function (v) { return 1.4 - 0.7 * v + o * 0.7; }); g.fillStyle = C[0]; }); }); g.restore(); ball(g, NK.w, 0, 0, 10, 3.4); }); g.globalAlpha = 1; } });
X.kind('nk_again_go', { L: 1, draw: function (g, p, f, time, V, x, y) { g.globalAlpha = 1 - f; g.fillStyle = NK.b; ring(g, x, y + 6, 6 + 18 * out(f * 2), 3 + 9 * out(f * 2), 2); [-1, 1].forEach(function (s) { g.fillStyle = NK.e; star(g, x + s * 3, y - 10, 9 * (1 - f)); }); g.globalAlpha = 1; } });
both(function (big) { K.reg('nightking', big, { motion: big ? '긴 밤을 부르고 망자 무리 일으키기' : '눈 속에서 천천히 두 팔 들기',
  cast: function (c) { open(c).castPose(NK.b).sfx('iceShot').dim(c.Z + 3); c.wash('#1c3a6a', big ? 0.24 : 0.12, c.Z + 2.6); c.fx('nk_night', { x: c.ux, y: c.uy, big: big, dur: c.Z + 3.4 }); c.fx('nk_snow', { x: c.ux, y: c.uy, lean: c.lite, dur: c.Z + 3.6 }); c.fx('nk_arms', on({ id: c.u.id, x: c.ux, y: c.uy }, { from: c.T[0] + 0.05, hit: c.Z, dur: c.Z + 0.15 })); c.at(c.T[0], function () { c.fx('nk_eyes', { x: c.ux, y: c.uy, n: big ? (c.lite ? 9 : 17) : 5, dur: c.Z - c.T[0] + 2.4 }); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!i) { c.fx('nk_line', { x: c.ux, y: c.uy, dur: 1 }); c.boom('freeze').shake(0.2).stop(0.04); chips(c, [NK.b, NK.w], 5); return; } var n = big ? 3 : 2, k; for (k = 0; k < n; k++) { var z = k / n * PI * 2 + 0.5; c.fx('nk_hand', { x: c.ux + cos(z) * 1.2, y: c.uy + sin(z) * 0.9, dur: 0.9 }); } c.boom('dark').boom('quakeHit').shake(0.3).stop(0.05).flash(NK.w, 0.06).light(c.ux, c.uy, 44, NK.e, 0.7, 0.5); c.fx('nk_frost', { x: c.ux, y: c.uy, big: big, dur: 4.4 }); c.ring(c.ux, c.uy + 0.2, 50, NK.b, { dur: 0.6, w: 2 }); } }); });

// ───────── 나래 ─────────
var NR = { k: '#1c142a', m: '#4a3466', p: '#ff9ad0', w: '#fff6ec', y: '#fff0b8', l: '#d8a0ff' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 깃이 한 장 한 장 살아 있는 밤 까마귀가 밀랍 봉인한 편지를 물고 날고, 끝에는 검은 깃이 비처럼 꽂혀 달빛 아래 오래 남는다
function nrFeather(big) { return bake('nr_feather' + (big ? 1 : 0), 120, 34, function (q) { var i; function P(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(119 - m * 2, 15); q.quadraticCurveTo(90, 1 + m, 48, 2 + m); q.quadraticCurveTo(26, 4 + m, 20 + m, 15); q.quadraticCurveTo(30, 29 - m, 60, 30 - m); q.quadraticCurveTo(96, 29 - m, 119 - m * 2, 15); q.fill(); } P(0, big ? '#ffe9a0' : '#ff9ad0'); P(1.4, '#150e22'); P(2.8, grad(q, 0, 2, 0, 30, [0, '#8a6ac8', 0.45, '#3a2858', 0.5, '#1c1430', 1, '#5a3e88'])); q.strokeStyle = '#0c0816'; q.lineWidth = 1; for (i = 0; i < 17; i++) { q.globalAlpha = 0.7; q.beginPath(); q.moveTo(28 + i * 5, 15); q.quadraticCurveTo(34 + i * 5, 8, 42 + i * 4.4, 4); q.moveTo(28 + i * 5, 16); q.quadraticCurveTo(34 + i * 5, 23, 42 + i * 4.4, 27); q.stroke(); } q.globalAlpha = 1; q.fillStyle = '#150e22'; [[52, 2], [74, 30], [88, 4]].forEach(function (c) { q.beginPath(); q.moveTo(c[0], c[1]); q.lineTo(c[0] + 4, 14); q.lineTo(c[0] + 7, c[1]); q.fill(); }); q.strokeStyle = '#1c1430'; q.lineWidth = 4; q.beginPath(); q.moveTo(2, 17); q.quadraticCurveTo(50, 13, 112, 15); q.stroke(); q.strokeStyle = '#fff6ec'; q.lineWidth = 1.7; q.beginPath(); q.moveTo(3, 17); q.quadraticCurveTo(50, 13, 112, 15); q.stroke(); }); }
// 까마귀: 몸은 한 장으로 굽고 날개는 깃 여덟 장을 부채로 편다. 날개를 내릴 때엔 몸이 솟는다.
function nrBody(big) { return bake('nr_body' + (big ? 1 : 0), 90, 50, function (q) { function P(c, d) { q.fillStyle = c; q.beginPath(); q.moveTo(88 - d * 2, 19); q.quadraticCurveTo(76, 13 + d, 70, 9 + d); q.quadraticCurveTo(58, 1 + d, 50, 12 + d); q.quadraticCurveTo(34, 14 + d, 22, 24 + d); q.lineTo(1 + d * 2, 22 + d); q.lineTo(7 + d, 29); q.lineTo(2 + d * 2, 36 - d); q.lineTo(24, 33); q.quadraticCurveTo(44, 46 - d, 62, 34 - d); q.quadraticCurveTo(72, 28 - d, 74, 23); q.closePath(); q.fill(); } P(big ? '#ffe9a0' : '#d8a0ff', 0); P('#150e22', 1); P(grad(q, 0, 6, 0, 42, [0, '#7a5cb4', 0.4, '#34244e', 1, '#1a1228']), 2.6); q.fillStyle = '#3a2410'; q.beginPath(); q.moveTo(72, 12); q.quadraticCurveTo(84, 13, 89, 19.6); q.lineTo(72, 23); q.fill(); q.fillStyle = grad(q, 0, 12, 0, 22, [0, '#ffe0a0', 1, '#d07a2c']); q.beginPath(); q.moveTo(73, 13.6); q.quadraticCurveTo(82, 14.6, 86.4, 19); q.lineTo(73, 21); q.fill(); q.fillStyle = '#150e22'; q.beginPath(); q.arc(65, 15, 4, 0, 7); q.fill(); q.fillStyle = big ? '#ffe070' : '#ff8ad0'; q.beginPath(); q.arc(65, 15, 2.9, 0, 7); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(66, 14, 1.1, 0, 7); q.fill(); q.strokeStyle = '#9a7ad060'; q.lineWidth = 1.2; for (var i = 0; i < 9; i++) { q.beginPath(); q.arc(30 + (i % 5) * 7, 24 + (i > 4 ? 6 : 0), 4, 0.2, 2.2); q.stroke(); } }); }
function crow(g, t, big) { var C = nrFeather(big); function wing(near, v) { var i, n = 8, up = v; for (i = n - 1; i >= 0; i--) { var u = i / (n - 1), an = -PI / 2 * up * (0.9 - 0.25 * u) + PI + (1 - u) * 0.0 + (u - 0.5) * 1.1 * (up > 0 ? 1 : -1), l = (near ? 30 : 26) * (0.62 + 0.38 * sin(PI * (0.25 + 0.6 * (1 - u)))); at(g, 3 - u * 7 + (near ? 0 : 3), -2, an, 1, function () { gstamp(g, C, -3, -l * 0.16, l, l * 0.3); }); } } var A = g.globalAlpha; g.globalAlpha = A * 0.75; wing(false, sin(t + 0.42)); g.globalAlpha = A; gstamp(g, nrBody(big), -17, -9 - 1.6 * sin(t), 34, 19); wing(true, sin(t)); }
// 밀랍으로 봉한 편지 (90×64). o 는 뚜껑이 열린 만큼
function nrMailArt(open2, big) { return bake('nr_mailart' + (open2 ? 1 : 0) + (big ? 1 : 0), 90, 96, function (q) { var y = 34; function R(m, c) { q.fillStyle = c; ymRR(q, 2 + m, y + m, 86 - 2 * m, 58 - 2 * m, 4); q.fill(); } if (open2) { q.fillStyle = '#1c142a'; q.beginPath(); q.moveTo(3, y + 4); q.lineTo(45, 0); q.lineTo(87, y + 4); q.fill(); q.fillStyle = grad(q, 0, 0, 0, y, [0, '#c8949c', 1, '#f0ccc4']); q.beginPath(); q.moveTo(7, y + 2); q.lineTo(45, 4); q.lineTo(83, y + 2); q.fill(); q.fillStyle = '#1c142a'; q.fillRect(13, 10, 64, 50); q.fillStyle = grad(q, 0, 12, 0, 50, [0, '#ffffff', 1, '#f4e4cc']); q.fillRect(15, 12, 60, 46); q.fillStyle = '#9a86b8'; for (var i = 0; i < 4; i++) q.fillRect(21, 18 + i * 5.4, 48 - (i === 3 ? 20 : hs(i, 3) * 8), 1.8); } R(0, '#1c142a'); R(1.8, grad(q, 0, y, 0, y + 58, [0, '#fff8ee', 1, '#e8c4bc'])); q.strokeStyle = '#b08a98'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(4, y + 56); q.lineTo(38, y + 26); q.moveTo(86, y + 56); q.lineTo(52, y + 26); q.stroke(); if (!open2) { q.fillStyle = '#1c142a60'; q.beginPath(); q.moveTo(3, y + 3); q.lineTo(45, y + 38); q.lineTo(87, y + 3); q.fill(); q.fillStyle = grad(q, 0, y, 0, y + 34, [0, '#fff6ea', 1, '#e0b8b4']); q.beginPath(); q.moveTo(4, y + 2); q.lineTo(45, y + 34); q.lineTo(86, y + 2); q.fill(); q.strokeStyle = '#8a6478'; q.lineWidth = 1.2; q.stroke(); } if (!open2) { q.fillStyle = big ? '#6a3c08' : '#5a0c34'; q.beginPath(); for (i = 0; i <= 24; i++) { var z = i / 24 * PI * 2; q.lineTo(45 + cos(z) * (11 + 1.2 * sin(i * 2.1)), y + 31 + sin(z) * (11 + 1.2 * cos(i * 1.7))); } q.fill(); q.fillStyle = grad(q, 36, y + 22, 54, y + 40, big ? [0, '#fff0a8', 0.5, '#e8a83a', 1, '#a86818'] : [0, '#ffb0dc', 0.5, '#e03a8a', 1, '#8a1450']); q.beginPath(); q.arc(45, y + 31, 9.4, 0, 7); q.fill(); q.fillStyle = '#ffffffb0'; q.beginPath(); q.ellipse(41, y + 27, 3, 1.5, -0.6, 0, 7); q.fill(); } }); }
function mail(g, o, big) { gstamp(g, nrMailArt(o > 0.5, big), -13, -16.4, 26, 27.7); }
// 깃 한 장 (예전 칼깃과 같은 자리와 크기)
function nrQuill(g, big) { gstamp(g, nrFeather(big), -11, -3.6, 25, 7.1); }
X.kind('nr_fly', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.seq.cancel) return;
  var el = f * p.dur, b = el - p.hit, i = p.i, s = p.tx < x ? -1 : 1, t = V.calmN ? 1 : el * 24 + i * 1.7,
    r = out(el * 6), q = X.ease(u01((el - 0.16) / (p.hit - 0.16))), u = 1 - q, z = out(b * 3),
    X0 = x + s * (i % 2 ? 17 : -9) * r * u * (1 + 2 * q) + (p.tx - x) * q + s * (19 * z - 5 * q),
    Y0 = y - 9 + (p.ty - y + 6) * q - u * r * (6 + 18 * (i >> 1) + (i % 2 ? 71 : 115) * q) - 24 * z + 1.6 * sin(t);
  if (K.G) { for (var j = 1; j < 5; j++) K.G.soft(g, X0 - s * j * 7 * q, Y0 + j * 3 * q * u * 3, 13 - j * 2, '#2a1848', 0.35 * env(el, p.dur, 0.12, 0.24), 0.8); K.G.glow(g, X0, Y0, 26, p.big ? '#ffe08a' : '#c87aff', 0.35 * env(el, p.dur, 0.12, 0.24)); }
  at(g, X0, Y0, s * (0.35 * q - 1.1 * z - 0.18), [s * 1.05, 1.05], function () {
    g.globalAlpha = env(el, p.dur, 0.12, 0.24);
    crow(g, t, p.big);
    if (b < 0) at(g, 12, 2 + 6 * out((b + 0.1) * 10), 0.1 + 0.12 * sin(t), 0.69, function () { mail(g, 0, p.big); });
  });
} });
X.kind('nr_mail', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  if (p.seq.cancel || !p.cut && p.seq.cut) return;
  var q = F(V,p), el = f * p.dur, b = p.cut ? el : min(0, el - p.hit), o = p.cut ? 1 : X.ease(u01((b + 0.26) * 6)), d = out(b * 3.2),
    x = q[0], y = q[1] + 12 - (p.cut ? 0 : 5 * (1 - out(el * 8))), i, n = p.lean ? 1 : 2;
  if (K.G && b < 0.14) K.G.glow(g, x, y, 26, p.big ? '#ffe08a' : '#ff9ad0', 0.5);
  if (b < 0.14) at(g, x, y - 2 + o + d * 5, V.calmN ? 0 : -0.16 * sin(el * 11), [1 + 0.12 * o, 1 - d * 0.5], function () {
    g.globalAlpha = 1 - u01(b * 7.2); mail(g, o, p.big);
  });
  if (!p.cut || !K.G) return; var B = K.G; B.hit(g, x, y - 4, p.big ? 34 : 46, b / 0.5, p.big ? '#ffd868' : '#c87aff', i); B.ring(g, x, y + 2, 10 + 46 * d, '#fff0ff', 1 - u01(b * 2), { w: 4 * (1 - u01(b * 2)) + 0.4, sq: 0.6 }); n = p.lean ? 2 : 4;
  for (i = -n; i <= n; i++) { var j = i / n, a = -PI / 2 + j * 1.5, r = (p.big ? 46 : 64) * (1 - Math.abs(j) * 0.3) * d; if (b < 0.2) B.streak(g, x, y, x + cos(a) * r, y + sin(a) * r, 7, '#a86aff', 1 - b * 5); at(g, x + cos(a) * r, y + sin(a) * r + 40 * b * b, a + j * b * 2, 1.5 + 0.3 * d, function () { g.globalAlpha = 1 - u01((b - 0.28) * 3.1); nrQuill(g, p.big); }); }
  g.globalAlpha = 1;
} });
// 달그늘: 하늘 뒤에 큰 달이 뜨고 그림자가 가렸다가 비켜난다. 까마귀 떼가 달 앞을 가로지른다
function nrMoonArt() { return bake('nr_moonart', 130, 130, function (q) { var i, gr = q.createRadialGradient(50, 46, 6, 65, 65, 62); gr.addColorStop(0, '#fffef0'); gr.addColorStop(0.6, '#fff0b8'); gr.addColorStop(1, '#e0b868'); q.fillStyle = '#7a5a2c'; q.beginPath(); q.arc(65, 65, 62, 0, 7); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(65, 65, 60.6, 0, 7); q.fill(); q.save(); q.beginPath(); q.arc(65, 65, 60, 0, 7); q.clip(); for (i = 0; i < 13; i++) { var x = 65 + cos(i * 2.4) * 50 * Math.sqrt(hs(i, 3)), y = 65 + sin(i * 2.4) * 50 * Math.sqrt(hs(i, 3)), r = 4 + 9 * hs(i, 4); q.fillStyle = '#c89c5430'; q.beginPath(); q.ellipse(x, y, r, r * 0.86, 0, 0, 7); q.fill(); q.strokeStyle = '#ffffff70'; q.lineWidth = 1; q.beginPath(); q.arc(x, y, r, 0.4, 2.4); q.stroke(); } q.restore(); }); }
X.kind('nr_moon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (p.seq.cancel || !B) return; var el = f * p.dur, i, b = u01((el - p.hit + 0.81) / 0.89), a = env(el, p.dur, 0.5, 0.9), t = V.calmN ? 0 : el, r = 40 + 10 * out((el - 1.22) * 2.5), s = p.dir, Y = y - 74 - 8 * out(el * 2); x += 14 * s; B.glow(g, x, Y, r * 2.5, '#b08aff', 0.45 * a); B.glow(g, x, Y, r * 1.6, '#ffe8a0', (0.35 + 0.4 * b) * a); g.globalAlpha = a; gstamp(g, nrMoonArt(), x - r, Y - r, r * 2, r * 2); g.save(); g.beginPath(); g.arc(x, Y, r + 0.6, 0, 7); g.clip(); var o = r * (0.12 + 1.9 * b); g.fillStyle = '#2a1c48'; g.beginPath(); g.arc(x + o * s, Y - o * 0.5, r * 0.97, 0, 7); g.fill(); g.fillStyle = '#150e26'; g.beginPath(); g.arc(x + o * s + 2, Y - o * 0.5 - 1, r * 0.9, 0, 7); g.fill(); g.restore(); if (b < 0.35) B.flare(g, x - r * 0.72 * s, Y + r * 0.62, 30 * (1 - b * 2.8), '#fff6d0', a, 0.5); B.ring(g, x, Y, r + 5, '#ffe8b0', 0.5 * a, { w: 1.2, sq: 1 }); for (i = 0; i < 9; i++) B.soft(g, x - 90 + i * 24 + 6 * sin(t + i), Y + r * 0.72 + 8 * hs(i, 3), 22, '#2a1c48', 0.45 * a, 0.45); for (i = 0; i < (p.lean ? 3 : 8); i++) { var v = b + t * 0.04; if (b > 0) at(g, x + s * (190 * v - 110 - i * 15), Y + 20 - 34 * v + (i % 3 - 1) * 15 + 3 * sin(t * 5 + i), -0.26 * s, [s * (0.62 + 0.2 * hs(i, 3)), 0.62 + 0.2 * hs(i, 3)], function () { g.globalAlpha = a * u01(b * 6); crow(g, V.calmN ? 1 : el * 19 + i * 2, true); }); } g.globalAlpha = 1; } });
X.kind('nr_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (p.seq.cancel || !B) return; var i, el = f * p.dur, s = p.dir, n = p.lean ? 3 : 7; for (i = 0; i < n; i++) { var t = el - i * 0.045, q = u01(t / 0.15), b = t - 0.15, X0 = x + (i ? (hs(i, 3) - 0.5) * 42 : 0), Y0 = y + 6 + (i ? (hs(i, 4) - 0.5) * 22 : 0); if (t <= 0) continue; var w = 1 - q * q; if (q < 1) B.streak(g, X0 - s * (60 * w + 24), Y0 - 210 * w - 60, X0 - s * 34 * w, Y0 - 120 * w, 12, '#ffd868', 0.9); at(g, X0 - s * 34 * w, Y0 - 120 * w, 0, [s, 1], function () { g.rotate(1.27 + (b > 0 ? 0.16 * sin(b * 42) * Math.exp(-b * 6) : 0)); g.translate(-22, 0); g.globalAlpha = 1 - u01((b - 0.3) * 4); g.scale(1.9, 1.9); nrQuill(g, true); }); g.globalAlpha = 1; if (b > 0 && b < 0.3) { if (!i) B.hit(g, X0, Y0, 26, b / 0.3, '#c89aff', i); B.ring(g, X0, Y0 + 2, 4 + 20 * B.out(b / 0.3), '#fff0c8', 1 - b / 0.3, { w: 2.4, sq: 0.5 }); } } } });
// 깃이 꽂힌 자리: 달빛이 고인 바닥에 검은 깃이 줄줄이 꽂혀 떨고, 흩어진 편지 위로 깃털이 하늘하늘 내린다
X.kind('nr_rest', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; if (p.seq.cancel || !B) return; var el = f * p.dur, a = env(el, p.dur, 0.12, 1), t = V.calmN ? 0 : time, i, n = V.lite ? 8 : p.big ? 19 : 13, R = p.big ? 78 : 66, A = []; y += 6; B.soft(g, x, y, R * 1.4, '#0c0618', 0.7 * a, 0.62); B.glow(g, x, y, R * 1.15, p.big ? '#ffe0a0' : '#a86aff', (0.34 + 0.05 * sin(t * 2)) * a, 0.62); B.ring(g, x, y, R * B.out(u01(el * 3)), p.big ? '#ffe8b0' : '#d8a0ff', 0.7 * a, { w: 1.6, sq: 0.62 }); B.ring(g, x, y, R * 0.66 * B.out(u01(el * 3)), '#8a5ae0', 0.5 * a, { w: 1, sq: 0.62 }); for (i = 0; i < 7; i++) { var z0 = i * 0.9 + 0.3, r0 = R * (0.35 + 0.5 * hs(i, 7)); at(g, x + cos(z0) * r0, y + sin(z0) * r0 * 0.6, hs(i, 8) * 2 - 1, [0.72, 0.46], function () { g.globalAlpha = a * 0.95; mail(g, i % 2, p.big); }); } for (i = 0; i < n; i++) { var z = i / n * PI * 2 + 0.25 * hs(i, 6), r = R * (0.72 + 0.34 * hs(i, 1)); A.push([x + cos(z) * r, y + sin(z) * r * 0.6, i]); } A.sort(function (q, w) { return q[1] - w[1]; }); A.forEach(function (q) { var k = q[2], h = el - 0.02 * k, u = u01(h / 0.1), an = 1.2 + 0.7 * (hs(k, 3) - 0.5) + 0.2 * sin(h * 40) * Math.exp(-h * 5) + 0.02 * sin(t * 2 + k); if (h < 0) return; B.soft(g, q[0] + 5, q[1] + 1, 10, '#000000', 0.5 * a, 0.4); g.globalAlpha = a; g.save(); g.beginPath(); g.rect(q[0] - 60, q[1] - 120, 120, 121.5); g.clip(); at(g, q[0], q[1] - 40 * (1 - u), 0, [hs(k, 4) > 0.5 ? 1 : -1, 1], function () { g.rotate(an); g.translate(-15, 0); g.scale(1.25 + 0.4 * hs(k, 5), 1.25 + 0.4 * hs(k, 5)); nrQuill(g, p.big); }); g.restore(); }); for (i = 0; i < (V.lite ? 4 : 11); i++) { var v = (t * 0.22 + hs(i, 9)) % 1; at(g, x + (hs(i, 2) - 0.5) * R * 2.2 + 12 * sin(t * 1.6 + i), y + 10 - 120 * (1 - v), 0.9 * sin(t * 1.6 + i * 2), [1, 0.5 + 0.5 * Math.abs(cos(t * 1.6 + i))], function () { g.globalAlpha = a * sin(PI * v); nrQuill(g, p.big); }); } g.globalAlpha = 1; B.embers(g, x, y, R * 2, 60, t, 4, p.big ? '#ffe8a0' : '#c89aff', V.lite ? 4 : 12, a); } });
both(function (big) { K.reg('narae', big, { motion: big ? '달을 가로질러 답장 받으러 날기' : '검은 새 넷으로 편지 배달하기',
  cancel: function (c) { if (c.nr) c.nr.cancel = true; if (c.nrMoon) c.nrMoon.dur = 0; },
  cast: function (c) {
    open(c).dim(c.Z + 0.3).castPose(NR.p).pose('rise', c.Z, 8).sfx('swoosh');
    c.nr = {}; c.burst(c.ux, c.uy - 0.5, [NR.k, NR.m, NR.p], 14, { spd: 42, up: 20, life: 0.8, grav: 20 });
    if (big) c.nrMoon = c.fx('nr_moon', { x: c.ux, y: c.uy, dir: c.s, lean: c.lite, hit: c.Z, dur: c.Z + 2.2, seq: c.nr });
    var T = c.tiles && c.tiles.length ? c.tiles : tpts(c);
    if (!T.length) T = [[c.cx, c.cy]];
    T.slice(0, 4).forEach(function (q, i) { c.fx('nr_fly', { x: c.ux, y: c.uy, tx: q[0] * 16 + 8, ty: q[1] * 16 + 8, i: i, big: big, hit: c.T[0], dur: c.T[0] + 0.35, seq: c.nr }); });
  },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
    if (i === c.S.beats.length - 1) c.wash('#3a1c6a', 0.26, 0.9).fx('nr_rest', { x: c.cx, y: c.cy, big: big, dur: 4.4, seq: c.nr });
    var T = tpts(c).slice(0, 4), h = c.T[1] - c.T[0];
    if (i < 2) {
      if (!i) c.boom('tap').shake(0.08);
      else { c.nr.cut = true; c.boom('slash').shake(0.24).stop(0.05); chips(c, [NR.p, NR.w, NR.k], 4); }
      T.forEach(function (q) { c.fx('nr_mail', on({ id: q[2], x: q[0], y: q[1] }, { big: big, lean: c.lite, hit: h, dur: i ? 0.6 : h + 0.1, cut: i, seq: c.nr })); });
      return;
    }
    T.forEach(function (q) { c.fx('nr_rain', { x: q[0], y: q[1], dir: c.s, lean: c.lite, dur: 0.75, seq: c.nr }); });
    c.at(0.1, function () { if (!c.nr.cancel) c.boom('arrow').shake(0.26); });
  }
}); });

// ───────── 온유 ─────────
var ON = { t: '#71ffda', d: '#136969', n: '#0d1638', y: '#ffe692', w: '#fffde1', p: '#ff9bc5' };
// 안쪽 꽃잎 사이로 불씨가 내려온다. 잔꽃과 큰 꽃은 같은 무늬를 쓴다.
function bell(g, k) {
  box(g,ON.n,-3,-4,6,8); box(g,ON.n,-4,-2,8,5);
  box(g,ON.d,-3,-2,6,5); box(g,ON.t,-2,-3,4,5);
  box(g,ON.w,-1,-3,1,3); box(g,ON.d,-1,-5,2,2);
  for (var s = -1; s < 2; s += 2) {
    box(g,ON.n,s*(2+k)-1,0,2,4);
    box(g,ON.t,s*(2+k)-1,0,2,3); box(g,ON.w,s*(2+k)-1,2,2,1);
  }
  box(g,'#ff994c',-1,1,2,2+k*3); box(g,ON.y,-1-k,1,2+2*k,1+3*k); box(g,ON.w,-1,1,2,1+k*2);
}
function onSpark(g,x,y,r) {
  box(g,ON.y,x-r,y-0.5,2*r,1); box(g,ON.w,x-0.5,y-r*1.5,1,3*r);
}
X.kind('on_step', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  if (p.seq.cancel) return;
  var t=f*p.dur, i, a=env(t,p.dur,0.09,0.45);
  for (i=0;i<6;i++) {
    var u=u01(t/p.hit*1.45-i*0.15), k=out(u*3), h=x+p.s*(i*12-38), v=y+17+10*sin(i*0.65)+(i%2?4:-3);
    if (!u) continue;
    g.globalAlpha=a*k;
    box(g,ON.n,h-4,v,6,3); box(g,ON.y,h-3,v,4,1); box(g,ON.y,h+4*p.s-1,v-1,2,2);
    at(g,h,v,0,V.calmN?1:k,function () {
      box(g,ON.d,-1,-8,2,8); box(g,ON.t,-4,-4,4,2);
      g.translate(2,-10); bell(g,k);
      if (!V.calmN && u<0.42) onSpark(g,5,-4,3*sin(PI*u/0.42));
    });
  }
  g.globalAlpha=1;
} });
// 같은 줄기가 기본은 한 송이로 휘고 각성은 해를 감싸는 나무로 갈라진다.
X.kind('on_tree', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  if (p.seq.cancel || p.seq.bloom) return;
  onTree(g,x,y,p.s,p.big,u01(f*p.dur/p.hit),0,u01(f*p.dur/0.17),V);
} });
function onTree(g,x,y,s,b,u,q,a,V) {
  var t=u+q, calm=V.calmN;
  var grow=calm?1:out((u-0.12)*1.3), k=out(q*4), puff=calm?0:sin(k*PI), i, j;
  at(g,x,y,0,[s,1],function () {
    g.globalAlpha=a;
    if (b) {
      var m=calm?1:X.ease(u01(u*1.18));
      ball(g,'#f69251',34,-26,16); ball(g,ON.y,34,-26,15); ball(g,ON.w,34,-26,12);
      ball(g,ON.n,34+29*(1-m)+3,-28,14);
      onSpark(g,24,-16,2+5*puff);
    }
    if (!grow) return;
    at(g,b?54:59,b?7:2,0,[grow,grow],function () {
      var P=b?[[10,10],[3,-10],[6,-20],[17,-31],[14,-42],[4,-50],[-14,-53],[-35,-47]]:[[9,12],[2,-10],[6,-21],[7,-34],[2,-42],[-7,-45],[-14,-40],[-14,-35]];
      for (j=0;j<3;j++) {
        g.fillStyle=[ON.n,b?'#554166':ON.d,b?'#cb8299':ON.t][j];
        band(g,P,function(v){return (b?8:4)*(1-v*0.75)*[1,0.72,0.19][j];});
        g.translate(-0.65,0);
      }
      g.translate(1.95,0);
      for (i=0;i<5;i++) {
        at(g,5,5-i*4,(i%2?1:-1)*(0.32+i*0.08),i%2?[-1,1]:1,function(){
          col(g,ON.d,[0,0,6,-9,15,-10,11,-3,4,0]);
          col(g,ON.t,[0,0,6,-9,15,-10,8,-6]);
        });
      }
      if (b) {
        for(i=0;i<9;i++) {
          var h=i*9-41, v=-46-Math.round(7*sin(i*0.38)), len=18+(i*7)%11, side=i<1||i>4;
          var sway=calm?0:2*sin(t*4+i)+puff*(i-3);
          g.fillStyle=ON.n; band(g,[[13,-39],[h*0.5+7,v-5],[h,v],[h+sway,v+(side?len:4)]],function(z){return 4-3.5*z;});
          box(g,ON.n,h-8,v-2,16,7); box(g,ON.d,h-7,v-3,14,6);
          box(g,'#28b6a3',h-4,v-5,9,5); box(g,ON.t,h-3,v-5,5,2);
          if (!side) continue;
          for(j=0;j<len-3;j+=4) box(g,j%8?ON.d:ON.t,h+sway*j/len-(j%8?4:0),v+j,4,3);
          at(g,h+sway,v+len,0,0.7+0.32*k,function(){bell(g,k);});
        }
      } else {
        g.globalAlpha=a*(0.14+0.1*k); ball(g,ON.y,-14,-24,14+6*k);
        g.globalAlpha=a;
        at(g,-14,-33,0,[2+1.1*k+0.5*puff,2.4+0.5*k],function(){bell(g,k);});
      }
    });
    if (!calm && !V.lite && q>0) for(i=0;i<14;i++) {
      var r=out(q*1.1), z=i*2.4;
      g.globalAlpha=a*(1-r)*0.9;
      onSpark(g,40+cos(z)*r*45,-13+sin(z)*r*32+r*r*17,2+i%3);
    }
  });
}
X.kind('on_field', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var st=stOf(V,p,'on_field');
  if (!st || !st.at) return;
  var t=f*p.dur, x=st.at.x*16+8, y=st.at.y*16+12, R=st.e.r*16+6, n=V.lite?10:st.e.big?25:17;
  var a=env(t,min(st.e.dur,p.dur),0.14,0.55)*(1-0.34*u01(t-1.2)), up=V.calmN?1:out(t*2.4), i;
  g.globalAlpha=a*0.76; ball(g,ON.n,x,y,R*up,R*0.66*up);
  g.globalAlpha=a*0.35; ball(g,ON.d,x,y,R*up*0.82,R*0.51*up);
  for (i=0;i<n;i++) {
    var z=i*2.4, d=0.45+0.53*hs(i,12), k=V.calmN?1:out((t-d*0.26)*5);
    if (!k) continue;
    var h=x+Math.round(cos(z)*R*d), v=y+Math.round(sin(z)*R*d*0.66);
    g.globalAlpha=a;
    at(g,h,v,0,k*(0.58+0.55*hs(i,7)),function(){
      box(g,ON.d,-3,-8,1,9); box(g,'#30bca1',-6,-4,4,2);
      g.translate(0,-11); bell(g,1);
    });
    if (!V.calmN && i%2===0) {
      var l=(time*0.25+hs(i,5))%1;
      g.globalAlpha=a*sin(PI*l); onSpark(g,h+5*sin(i+time),v-27*l,1.5);
    }
  }
  // 피는 순간부터는 풀밭 위, 아군 뒤에서 가지가 잦아들게 한다.
  var dur=st.e.big?1.9:1.35;
  if (t<dur) {
    if (!p.bend) p.bend=V.vu[p.tid] && V.vu[p.tid].u.face<0?-1:1;
    onTree(g,x,y-4,p.bend,st.e.big,1,t,u01((dur-t)/0.72),V);
  }
  g.globalAlpha=1;
} });
X.kind('on_bloom_go', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  for (var i=0;i<(V.lite?5:12);i++) {
    var z=i*2.4,r=44*Math.sqrt((i+1)/12);
    g.globalAlpha=sin(PI*f);
    onSpark(g,x+cos(z)*r,y+sin(z)*r*0.66-(V.calmN?9:29*f),2.5);
  }
  g.globalAlpha=1;
} });
X.kind('on_petal', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  if (p.seq.cancel) return;
  var q=F(V,p), u=V.calmN?1:out(f*2.3), a=env(f,1,0.06,0.32);
  for (var i=-2;i<=2;i++) {
    at(g,q[0]+i*(3+1.3*u),q[1]+14-i*i+3*(1-u),i*(0.28+0.22*u),p.big?0.76:0.63,function(){
      g.globalAlpha=a;
      col(g,ON.d,[-5,-2,-3,-8,0,-11,4,-6,5,-1,0,5]);
      col(g,p.big?ON.t:ON.p,[-4,-2,0,-10,3,-5,3,0,0,3]);
      box(g,ON.w,-1,-6,2,6);
    });
  }
} });
both(function (big) { K.reg('onyu', big, { motion: big ? '해를 가리고 온 들에 밤 꽃밭 피우기' : '까치발로 초롱꽃을 켜며 걷기',
  cancel: function(c) { if (c.onSeq) c.onSeq.cancel=true; },
  cast: function(c) {
    open(c).dim(c.Z+1).castPose(ON.t).pose('hop',0.5,4).sfx('step');
    c.onSeq={};
    var s=(c.u.face||1)<0?-1:1;
    c.fx('on_step',{x:c.ux,y:c.uy,s:s,hit:c.Z,dur:c.Z+0.42,seq:c.onSeq});
    c.fx('on_tree',{x:c.ux,y:c.uy,s:s,hit:c.Z,big:big,dur:c.Z+0.18,seq:c.onSeq});
    if (big) c.wash('#142a4a',0.24,c.Z+1.2);
  },
  beat: function (c, i) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동

    c.onSeq.bloom=true;
    c.boom('heal').shake(0.08); c.sfx('holy');
    // 바닥이 깔린 다음 프레임에 발밑의 꽃받침을 펴서 밤빛에 묻히지 않게 한다.
    c.at(0.04,function(){
      if (!c.onSeq.cancel) c.hits(function(x,y,j,u){
        c.fx('on_petal',on({id:u.id,x:x,y:y},{dur:1,big:big,seq:c.onSeq}));
      },6);
    });
  }
}); });

// ───────── 무영 ─────────
var MY = { k: '#100c23', d: '#402568', m: '#8652d0', v: '#ce9bff', l: '#f4deff', r: '#ed743e', y: '#ffd362', w: '#fffadc' };
// 8.9.48 에 결을 다시 그렸다 (조각 이름과 칸은 그대로): 번쩍이는 바늘에 보랏빛 실을 꿰고, 땅에서 일어난 그림자 손이 주인을 할퀸다. 끝에는 땅에 커다란 꿰맨 자국이 남고(기본), 해가 되살아나 그림자를 태운다(각성)
function myNeedleArt() { return bake('my_needle', 120, 20, function (q) { q.fillStyle = '#150c26'; q.beginPath(); q.moveTo(0, 10); q.quadraticCurveTo(40, 5, 96, 3); q.quadraticCurveTo(118, 2, 119, 10); q.quadraticCurveTo(118, 18, 96, 17); q.quadraticCurveTo(40, 15, 0, 10); q.fill(); q.fillStyle = grad(q, 0, 4, 0, 17, [0, '#ffffff', 0.42, '#e8ddff', 0.5, '#9a84c8', 1, '#4a3474']); q.beginPath(); q.moveTo(4, 10); q.quadraticCurveTo(40, 6.4, 96, 4.6); q.quadraticCurveTo(116, 4, 117, 10); q.quadraticCurveTo(116, 16, 96, 15.4); q.quadraticCurveTo(40, 13.6, 4, 10); q.fill(); q.fillStyle = '#ffd362'; q.fillRect(88, 4.6, 4, 10.8); q.fillStyle = '#150c26'; ymRR(q, 97, 7, 15, 6, 3); q.fill(); q.fillStyle = '#ffffffd0'; q.beginPath(); q.moveTo(12, 9.2); q.lineTo(86, 6); q.lineTo(86, 7.4); q.fill(); }); }
// 실이 바늘귀를 꿰고 있다. 마지막에 실부터 팽팽해지고 바늘이 뒤로 빠진다.
function myNeedle(g, pull) {
  g.lineCap = 'round'; [['#1c0c38', 4], ['#8a4ae8', 2.6], ['#e8c8ff', 0.9]].forEach(function (C) { g.beginPath(); g.moveTo(42,0); g.bezierCurveTo(66,16,58,-20,34+pull*30,-14); g.bezierCurveTo(8+pull*40,-9,24,-28,46,-24); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.stroke(); });
  gstamp(g, myNeedleArt(), 0, -4, 48, 8);
}
// 그림자 손 (130×100): 땅에서 뻗은 손목, 벌린 손가락 다섯 끝의 긴 손톱. 손바닥에 눈 대신 꿰맨 자국
function myClaw(big, shut) { return bake('my_claw' + (big ? 1 : 0) + (shut ? 1 : 0), 140, 110, function (q) { var T = shut ? [[-0.55, 52, 0.9], [-0.28, 62, 0.95], [0.0, 64, 1], [0.28, 58, 0.95], [0.95, 38, 1]] : [[-1.05, 52, 0.25], [-0.55, 64, 0.2], [-0.1, 68, 0.15], [0.36, 62, -0.1], [1.15, 46, -0.35]], k, i; function P(m, c) { q.fillStyle = c; T.forEach(function (F2, n) { var z = F2[0], l = F2[1], b = F2[2], x0 = 56 + (n === 4 ? 2 : 10) * 1, y0 = 54 + (n - 2) * 9 * (n === 4 ? 1.1 : 1), P2 = []; for (i = 0; i <= 14; i++) { var v = i / 14, an = z + b * v * v * (n === 4 ? -1 : 1) * (shut ? 1 : 1), r = l * v; P2.push([x0 + cos(an) * r, y0 + sin(an) * r]); } q.beginPath(); for (i = 0; i <= 14; i++) { v = i / 14; var A = P2[max(0, i - 1)], B2 = P2[min(14, i + 1)], D = Math.atan2(B2[1] - A[1], B2[0] - A[0]), w = (v < 0.62 ? 7.6 - 2.2 * v + 1.3 * Math.abs(sin(v * 9)) : 6.4 * (1 - v) / 0.38) * (n === 4 ? 1.1 : 1) + (i < 14 ? m : 0); q.lineTo(P2[i][0] - sin(D) * w, P2[i][1] + cos(D) * w); } for (i = 14; i >= 0; i--) { v = i / 14; A = P2[max(0, i - 1)]; B2 = P2[min(14, i + 1)]; D = Math.atan2(B2[1] - A[1], B2[0] - A[0]); w = (v < 0.62 ? 7.6 - 2.2 * v + 1.3 * Math.abs(sin(v * 9)) : 6.4 * (1 - v) / 0.38) * (n === 4 ? 1.1 : 1) + (i < 14 ? m : 0); q.lineTo(P2[i][0] + sin(D) * w, P2[i][1] - cos(D) * w); } q.fill(); }); q.beginPath(); q.moveTo(0, 46 - m); q.quadraticCurveTo(24, 46 - m, 40, 32 - m); q.quadraticCurveTo(62, 22 - m, 74 + m, 40); q.quadraticCurveTo(80 + m, 58, 70, 76 + m); q.quadraticCurveTo(50, 88 + m, 34, 74 + m); q.quadraticCurveTo(20, 66 + m, 0, 66 + m); q.fill(); } P(3, big ? '#ffb84a' : '#c48aff'); P(1.4, '#0c0818'); P(-0.8, grad(q, 0, 10, 0, 100, [0, '#6a42a8', 0.35, '#2c1a50', 1, '#120a24'])); q.strokeStyle = '#a87ae890'; q.lineWidth = 1.4; for (k = 0; k < 4; k++) { q.beginPath(); q.moveTo(28 + k * 3, 48 + k * 5); q.quadraticCurveTo(44, 42 + k * 7, 60, 44 + k * 7); q.stroke(); } q.strokeStyle = big ? '#ffd362' : '#e8c8ff'; q.lineWidth = 2; q.beginPath(); q.moveTo(40, 68); q.lineTo(66, 46); q.stroke(); for (k = 0; k < 4; k++) { var x = 43 + k * 7, y = 65.4 - k * 6; q.beginPath(); q.moveTo(x - 3.4, y - 4); q.lineTo(x + 3.4, y + 4); q.stroke(); } q.globalCompositeOperation = 'destination-out'; q.fillStyle = grad(q, 0, 0, 34, 0, [0, '#000000', 0.25, '#000000', 1, '#00000000']); q.fillRect(0, 0, 34, 110); }); }
// 발밑에서 일어나는 그림자 손. bite 만큼 오므려 할퀸다
function myFold(g, big, bite, lean) { var c = myClaw(big, bite > 0.55); gstamp(g, c, -32, -18, 52, 41); if (bite > 0.3 && K.G) { K.G.slash(g, 8, 2, 0.3, 22, 1 - bite * 0.7, big ? '#ffd362' : '#c48aff', { arc: 2.2, w: 0.3 }); } }
// 첫 박자는 기본에서 뜯기, 각성에서 첫 그림자의 타격. 다음 박자 전에는 뒤로 몸을 젖힌다.
X.kind('my_shade', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var s=p.seq; if (s.cancel) return;
  var q=F(V,p), b=s.big, el=f*p.dur, calm=V.calmN, lean=V.lite || calm, n=b?4:1,
    dt=(V.gclk||0)-s.mark, next=s.T[s.i+1], left=next==null ? 1 : next-(s.T[s.i]||0)-dt,
    fold=s.last ? out(dt*5) : 0, charge=s.i===3 ? u01(1-left*2.5) : 0, i;
  for (i=0;i<n;i++) {
    var a=b ? PI*(0.25+0.5*i) : PI+0.36, dx=cos(a)*s.dir, dy=sin(a),
      up=b ? out((el-0.19-0.055*i)*3.2) : s.i<0 ? 0 : out(dt*3+(s.i>0?1:0)),
      turn=b ? i===s.i+1 : s.i>=0, struck=b ? i===s.i : s.i>0,
      wind=(turn || s.i===3) ? u01(1-left*4.4) : 0,
      bite=s.last ? 1 : max(struck ? 1-out(dt*4) : 0, wind*wind*wind*wind),
      span=b ? up : out(el*3.4), r=(b?45:34)*span*(1-fold)*(1-(calm?0.25:0.68)*bite+(calm?0:0.11)*sin(PI*wind)+0.13*charge),
      x=dx*r, y=dy*(b?(i===2?0.41:0.83):1)*r, flap=lean ? 0 : sin(el*7+i)*1.3*up;
    if (!span) continue;
    at(g,q[0],q[1]+7,0,1,function () {
      g.globalAlpha=env(el,p.dur,0.14,0.2)*(1-fold);
      // 끝을 주인의 발밑에 묶어 둬서 네 방향에서 돌아오는 길도 보인다.
      var h=y-9*up+flap, w=4+3*bite;
      if (K.G) { K.G.soft(g,x*0.5,h*0.5+4,r*0.8+10,'#0c0620',0.55,0.5); K.G.glow(g,x,h,30,b?'#ff9a3a':'#8a4ae8',0.35+0.4*bite); }
      [['#8a5ad8',w*1.5+2.4],['#0c0818',w*1.5+1],['#3a2468',w*0.7]].forEach(function (C) { g.fillStyle=C[0]; band(g,[[0,0],[x*0.35-3,h*0.3+2],[x*0.7+3,h*0.7],[x,h]],function (v) { return C[1]*(0.5+0.7*v); }); });
      if (!b) {
        for (var j=0;j<3;j++) {
          var t=u01(el*7-j-0.5), z=0.22+j*0.2;
          if (t) at(g,x*z,h*z,-1.05,1,function () {
            box(g,MY.v,-3*t,-0.8,6*t,1.6); box(g,MY.w,-2*t,-0.8,4*t,0.6);
          });
        }
      }
      var sc=b ? 1.02 : 1.32;
      at(g,x,h,-0.2+0.6*dy*bite,[(dx<0?-1:1)*sc*(1+0.22*bite)*(b?-1:1)*(b?-1:1),sc*(0.24+0.76*up)],function () {
        myFold(g,b,bite,lean);
      });
    });
  }
} });
X.kind('my_thread', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var s=p.seq; if (s.cancel) return;
  var q=F(V,p), el=f*p.dur, loose=s.last ? out(((V.gclk||0)-s.mark)*3.5) : 0,
    draw=out(el/s.T[0]), lift=s.i<0 ? 0 : out((el-s.T[0])*4), pull=u01((el-s.T[3])/(s.T[4]-s.T[3])),
    x=draw*16+loose*15, y=7-12*draw-19*(1-draw)-5*lift-17*loose;
  at(g,q[0],q[1],0,[-s.dir,1],function () {
    g.globalAlpha=env(el,p.dur,0.1,0.2)*(1-loose);
    g.beginPath(); g.moveTo(0,7); g.quadraticCurveTo(25*(1-pull),-12,x,y);
    g.strokeStyle='#1c0c38'; g.lineWidth=4; g.stroke(); g.strokeStyle='#8a4ae8'; g.lineWidth=2.6; g.stroke(); g.strokeStyle='#e8c8ff'; g.lineWidth=0.9; g.stroke();
    if (K.G) { K.G.glow(g,x+10,y-28,40,'#a86aff',0.5); K.G.flare(g,x,y,18+10*sin(el*9),'#f0e0ff',0.9,el*2); }
    at(g,x,y,-1.26+0.35*lift-0.32*pull,1.25,function () { myNeedle(g,pull); });
  });
} });
// 해의 가장자리부터 오므리는 그림자 손. 넷을 모으는 동안에는 손가락 사이로 금빛이 샌다.
function mySunArt() { return bake('my_sunart', 120, 120, function (q) { var i, gr = q.createRadialGradient(54, 50, 4, 60, 60, 38); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#fff4b0'); gr.addColorStop(0.75, '#ffc840'); gr.addColorStop(1, '#f07a1c'); for (i = 0; i < 24; i++) { q.save(); q.translate(60, 60); q.rotate(i / 24 * PI * 2); q.fillStyle = i % 2 ? '#f0701c' : '#ffb83a'; q.beginPath(); q.moveTo(32, -5); q.quadraticCurveTo(44, -3, i % 2 ? 50 : 59, 4); q.quadraticCurveTo(42, 5, 32, 5); q.fill(); q.restore(); } q.fillStyle = '#c84a10'; q.beginPath(); q.arc(60, 60, 38.6, 0, 7); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(60, 60, 37, 0, 7); q.fill(); for (i = 0; i < 12; i++) { q.strokeStyle = '#ffa83a2c'; q.lineWidth = 2; q.beginPath(); q.arc(60 + cos(i * 2.4) * 20, 60 + sin(i * 2.4) * 20, 5 + 5 * hs(i, 3), i, i + 2.4); q.stroke(); } }); }
X.kind('my_sun', { L: 0, ink: true, draw: function (g,p,f,time,V) { var s=p.seq, B=K.G; if (s.cancel || !B) return; var q=F(V,p), el=f*p.dur, dt=(V.gclk||0)-s.mark, rel=s.last ? out(dt*4) : 0, close=out((el-0.16)*2.2)*(1-rel), t=V.calmN?0:el, i, gain=s.i===3 ? u01(dt/(s.T[4]-s.T[3])) : 0, a=env(el,p.dur,0.14,0.9), r=30+6*gain+12*rel, X0=q[0]-s.dir*16, Y0=q[1]-84+2*close;
  B.soft(g,X0,Y0,r*3.4,'#0c0620',0.5*a*close); B.glow(g,X0,Y0,r*(2+1.4*rel),'#ff7a1c',(0.4+0.5*rel+0.3*gain)*a); B.glow(g,X0,Y0,r*1.5,'#ffe08a',(0.35+0.5*rel+0.4*gain)*a); if (rel>0) for (i=0;i<14;i++) { var z=i*0.449+t*0.3; B.streak(g,X0+cos(z)*r,Y0+sin(z)*r,X0+cos(z)*(r+60*rel+16*hs(i,3)),Y0+sin(z)*(r+60*rel+16*hs(i,3)),9,'#ffe08a',0.55*a*rel); }
  g.globalAlpha=a; at(g,X0,Y0,t*0.5,1,function () { var w=r*1.58; gstamp(g,mySunArt(),-w,-w,w*2,w*2); }); g.globalAlpha=a*Math.pow(close,5)*0.92; if (close>0.3) ball(g,'#1a0e30',X0,Y0,r*0.98*close); g.globalAlpha=a; if (close>0.3) B.ring(g,X0,Y0,r+1,'#ffd362',a*(0.7+0.3*gain),{w:1.6+2.4*gain,sq:1}); if (gain>0) B.flare(g,X0+r*0.7*s.dir,Y0-r*0.6,24+50*gain,'#fff6c0',gain*a,0.3);
  // 그림자 손 둘이 양옆에서 해를 움켜쥔다. 놓치면 타 없어진다
  [-1,1].forEach(function (d) { at(g,X0-d*(74-32*close+40*rel),Y0+12-4*d,d>0?-0.16:0.16,[d*1.25,1.25],function () { g.globalAlpha=a*(1-rel); gstamp(g,myClaw(true,close>0.75),-28,-34,70,55); }); }); g.globalAlpha=1; if (rel>0&&rel<1) B.ring(g,X0,Y0,r+110*rel,'#fff0b0',1-rel,{w:8*(1-rel)+0.4,sq:1}); } });
// 실밥이 풀리는 세 갈래와 해가 돌아와 비추는 네 갈래는 실제 타격에서만 뻗는다.
X.kind('my_splinter', { L: 0, ink: true, draw: function (g,p,f,time,V) { var B=K.G; if (p.seq.cancel || !B) return; var q=F(V,p), b=p.seq.big, end=p.fin, u=B.out(f*1.4), n=end?(b?8:3):1, i, C=b?'#ffc84a':'#b06aff', R=(end?84:44)*(V.calmN?0.65:1); at(g,q[0],q[1],0,[p.seq.dir,1],function () { for (i=0;i<n;i++) { var z=b ? PI*(0.25+(end?0.25*i:0.5*p.i)) : PI+0.36+(end?i-1:0)*0.54, c=cos(z), k=sin(z); if (end) { B.streak(g,0,0,c*R*u,k*R*u*0.8,17*(1-f),C,1-f); } else B.streak(g,c*R*(1-u*0.6),k*R*(1-u*0.6),0,0,13*(1-f),C,1-f); } if (!b && end) for (i=-1;i<2;i++) B.streak(g,i*15-24,-52,i*15+24,46,13*(1-f),C,1-f); }); } });
// 뻗는 조각은 체력 막대 뒤에, 맞는 자리의 불꽃만 앞에 둔다.
X.kind('my_snap', { L: 1, ink: true, draw: function (g,p,f,time,V) { var B=K.G; if (p.seq.cancel || !B) return; var q=F(V,p), b=p.seq.big, C=b?'#ffc84a':'#b06aff'; B.hit(g,q[0],q[1]-2,p.fin?(b?46:34):20,f,C,p.i||0); if (p.fin) { B.ring(g,q[0],q[1]+5,14+86*B.out(f),'#ffffff',1-f,{w:7*(1-f)+0.4,sq:0.6}); if (!V.lite) B.sparks(g,q[0],q[1],f,5,b?'#fff0b0':'#e8c8ff',{n:26,r:82,up:0.5,len:12}); } } });
// 남는 자리. 기본: 찢긴 그림자를 보랏빛 실로 꿰맨 커다란 자국. 각성: 햇살 무늬가 땅에 타들고 그림자 손 넷이 재가 되어 흩어진다
X.kind('my_scar', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) { var B=K.G, el=f*p.dur, a=1-u01((el-p.dur+1)/1), t=V.calmN?0:time, k=B?B.out(u01(el*3)):1, i, j; if (p.seq.cancel || !B) return; y+=6; B.soft(g,x,y,92,'#0a0618',0.72*a,0.62); g.save(); g.translate(x,y); g.scale(1,0.62);
  if (!p.seq.big) { B.glow(g,0,0,86,'#8a4ae8',(0.4+0.06*sin(t*3))*a); [[-0.5,74,0],[0.62,66,0.12]].forEach(function (S2,n) { var z=S2[0], l=S2[1]*k, h=u01((el-S2[2])*2.2); g.save(); g.rotate(z); g.globalAlpha=a; [['#a87af0',13],['#0c0818',10.4],['#2a1650',5]].forEach(function (C) { g.fillStyle=C[0]; g.beginPath(); for (i=-20;i<=20;i++) g.lineTo(i/20*l,-C[1]*(1-Math.pow(i/20,2))*(0.8+0.35*hs(i+30,n))); for (i=20;i>=-20;i--) g.lineTo(i/20*l,C[1]*(1-Math.pow(i/20,2))*(0.8+0.35*hs(i+30,n+4))); g.fill(); }); g.lineCap='round'; for (i=-5;i<=5;i++) { var v=(i+5)/10; if (v>h) continue; var w=15*(1-Math.pow(i/6,2))+4; [['#1c0c38',5],['#b06aff',3.2],['#f4e4ff',1.1]].forEach(function (C) { g.strokeStyle=C[0]; g.lineWidth=C[1]; g.beginPath(); g.moveTo(i*l/5.6-3,-w); g.lineTo(i*l/5.6+3,w); g.stroke(); }); } g.restore(); }); }
  else { B.glow(g,0,0,110*k,'#ffb03a',(0.5+0.06*sin(t*3))*a); for (i=0;i<16;i++) { g.save(); g.rotate(i*PI/8+0.1); var L2=(i%2?66:92)*k; [['#6a3410',8],['#1c0c08',6],['#ff9a2a',2.6],['#fff0b0',1]].forEach(function (C,n) { g.globalAlpha=a*(n>1?0.55+0.4*sin(t*3+i):1); g.fillStyle=C[0]; g.beginPath(); g.moveTo(26,-C[1]); g.lineTo(L2,0); g.lineTo(26,C[1]); g.fill(); }); g.restore(); } g.globalAlpha=a; B.ring(g,0,0,30*k,'#ffd362',a,{w:3,sq:1}); B.ring(g,0,0,22*k,'#fff0b0',0.7*a,{w:1.4,sq:1}); } g.restore(); g.globalAlpha=1;
  if (p.seq.big) for (i=0;i<4;i++) { var z2=PI*(0.25+0.5*i), h2=u01(el/2.2), xx=x+cos(z2)*64, yy=y+sin(z2)*38; at(g,xx,yy-10*h2,0,[cos(z2)<0?-1:1,1],function () { g.globalAlpha=a*(1-h2); gstamp(g,myClaw(true,false),-30,-20,52,41); }); B.embers(g,xx,yy,40,60,t,i,'#ffb04a',V.lite?2:5,a*(1-h2*0.5)); for (j=0;j<2;j++) tongue(g,xx-6+j*12,yy+6,13,26*(1-h2)+5,t,i+j,['#e8480c','#ff9a2a','#fff0b0'],a*(1-h2)); } B.embers(g,x,y,150,70,t,7,p.seq.big?'#ffd060':'#b88aff',V.lite?5:16,a); } });
both(function (big) { K.reg('muyeong', big, { motion: big ? '해를 쥐고 그림자 넷으로 에워싸기' : '그림자를 뜯어 주인을 치게 하기',
  cancel: function (c) {
    var s=c.my; if (!s) return;
    s.cancel=true;
    if (s.wash && s.wash===c.V.skWash) c.V.skWash=null;
    if (s.dim && s.dim===c.V.ultDim) c.V.ultDim=null;
  },
  cast: function (c) {
    open(c).castPose(MY.v).sfx('dark');
    var q=tgt(c), s=c.my={ big:big, dir:q.x>=c.ux?1:-1, T:c.T, i:-1, mark:c.V.gclk||0, q:q };
    if (big) { c.wash('#0c0820',0.1,c.Z,true); if (c.on) s.wash=c.V.skWash; }
    c.dim(0.54);
    if (c.on && c.mine && c.v) s.dim=c.V.ultDim;
    c.fx('my_shade',on(q,{ seq:s, dur:c.Z+0.28, battleOnly:true }));
    c.fx(big?'my_sun':'my_thread',on(q,{ seq:s, dur:c.Z+(big?2.4:0.48), battleOnly:true }));
  },
  beat: function (c,i,L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
    if (i === c.S.beats.length - 1) { var fq = c.ids && c.ids.length ? tgt(c) : c.my.q; c.fx('my_scar', { x: fq.x, y: fq.y, seq: c.my, dur: 4.4 }); c.wash(big ? '#a86010' : '#3a1470', 0.28, 0.9); }
    var s=c.my, q=c.ids && c.ids.length ? tgt(c) : s.q;
    s.i=i; s.last=L; s.mark=c.V.gclk||0;
    c.fx('my_splinter',on(q,{ seq:s, i:i, fin:L, dur:L?0.44:0.23, battleOnly:true }));
    c.fx('my_snap',on(q,{ seq:s, i:i, fin:L, dur:L?0.32:0.19, battleOnly:true }));
    if (!i) { c.boom('blink').shake(0.16).stop(0.04); return; }
    c.boom(L?'dark':'hit').shake(L?0.34:0.15).stop(L?0.07:0.03);
    chips(c,[MY.v,MY.k,MY.w],L?7:3);
    if (L) {
      if (big && !c.calm) c.flash(MY.y,0.08);
      c.fx('orb',{x:q.x,y:q.y-0.4,x1:c.ux,y1:c.uy-0.3,h:14,head:'ember',s:2.4,dur:0.4});
    }
  }
}); });
})();
