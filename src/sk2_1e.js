// 필살기 대개편 (sk2) 1번 몫 ⑤: 덴지 · 아키 · 마키마 · 엘사 · 올라프 · 주디 · 닉 · 레오리오 · 히소카 · 닥터 둠 · 우르키오라 · 하니 · 훈이
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-1.json. 붓은 sk2_1a.js 의 DS.sk2w
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx, Q = DS.sk2w, FX = DS.WI_FX2; if (!K || !Q) return;
var say = Q.say, by = Q.by, sub = K.sub;
function H(m, s, b, o) { var e = { t: 'dmg', m: m }; if (s) e.hitShare = s; if (b) e.b = b; for (var k in o) e[k] = o[k]; return e; }
function M(m, s, b, o) { var e = H(m, s, b, o); e.type = 'magic'; return e; }
function ids(a, b) { return a.id < b.id ? -1 : 1; }
function weak(a, b) { return a.hp / a.mhp - b.hp / b.mhp || ids(a, b); }
// 겨눈 적들에게 상태를 건다 (T = 이 효과가 닿는 이들). rem 에 서로의 번호를 적어 둔다
FX.sk1Tag = FX.sk1Tag || function (sim, u, e, T) { var L = T.filter(function (v) { return !v.dead && v.side !== u.side; }).sort(function (a, b) { return K.dist(u, a) - K.dist(u, b) || ids(a, b); }).slice(0, e.n || 9), I = L.map(function (v) { return v.id; }); L.forEach(function (v, i) { var st = K.put(sim, v, e.s, { dur: e.dur, by: u, e: e }); if (st) { st.mates = I; st.i = i; } }); };

// ───────── 덴지 · 변신: 톱날로 벨 때마다 피를 되찾는다 ─────────
K.state('de_blood', { every: 9, k: 'de_blood', hit: function (sim, u, v, dmg, o, st) { if (o.skill || o.refl || o.soft) return; sim.heal(u, Math.max(1, Math.round(dmg * (st.e.v2 && u.hp < u.mhp / 2 ? st.e.v2 : st.e.v))), true, u); if (st.n < 5) { st.n++; sub(sim, u, st.sid, v, { r: 0, eff: [H(1, st.e.m)] }); } } });
K.hero('denji', { arch: 'form', c: ['#ff7a2a', '#3a1c1c', '#ffe8c0'],
  base: { name: '전기톱 돌진', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.75, 1.0, 1.25],
    eff: [H(2.4, 0.38), { t: 'wState', s: 'de_blood', dur: 8, to: 'self', v: 0.15, m: 0.25 }, H(2.4, 0.28, 1), H(2.4, 0.28, 2), { t: 'taunt', dur: 5, b: 2 }, { t: 'buff', s: 'shd', m: 0.72, stat: 'atk', dur: 10, to: 'self', b: 2 }],
    desc: '끈을 당겨 부릉! 톱날이 돋는다. 직선 5칸에 모두 225%, 5초 도발, 보호막 70%. 8초 동안 평타로 준 피해의 15%를 되찾고, 다섯 번은 25%씩 더 아프다.' },
  aw: { name: '피만 있으면 된다', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.65, 0.95, 1.25, 1.9],
    eff: [H(3.1, 0.22), { t: 'wState', s: 'de_blood', dur: 10, to: 'self', v: 0.2, v2: 0.3, m: 0.25 }, H(3.1, 0.18, 1), H(3.1, 0.18, 2), H(3.1, 0.35, 3), { t: 'knock', n: 1, b: 3 }, { t: 'taunt', dur: 6, b: 3 }, { t: 'buff', s: 'shd', m: 1.08, stat: 'atk', dur: 12, to: 'self', b: 3 }],
    desc: '톱 사슬을 타고 직선 5칸을 베며 돈다. 모두 290%, 한 칸 밀기, 6초 도발, 보호막 110%. 10초간 평타의 20% (체력 절반 아래면 30%)를 되찾고, 다섯 번은 25% 더.' } });

// ───────── 아키 · 수호수: 손 그림자를 부르면 산만 한 여우 머리가 문다 ─────────
K.state('aky_miss', { every: 9, k: 'aky_miss', hit: function () {} });
K.state('aky_eye', { every: 9, pre: function (sim, u, dmg, src, o, st) { if (st.n || !src || src.dead || o.soft || !K.has(src, 'aky_miss')) return dmg; st.n = 1; K.off(sim, src, 'aky_miss'); say(sim, u, st.sid, u, 'aky_slip', [u.id]); return 0; } });
K.hero('aki', { arch: 'beast', c: ['#ff9a3a', '#2a2438', '#fff4dc'],
  base: { name: '콩', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt', beats: [0.8, 1.15, 1.4, 1.65, 2.05],
    eff: [H(3.2, 0.42), { t: 'wHold', dur: 1.3 }, H(3.2, 0.1, 1), H(3.2, 0.1, 2), H(3.2, 0.1, 3), H(3.2, 0.3, 4), { t: 'gauge', v: -50, b: 4 }, { t: 'status', s: 'slow', dur: 8, b: 4 }],
    desc: '손으로 여우 그림자를 만든다. 구름을 뚫고 산만 한 여우 머리가 내려와 적 하나를 덥석 문다. 세 번 흔들고 툭 뱉는다. 모두 325%, 무는 동안 못 움직인다. 게이지 −50, 8초 둔화.' },
  aw: { name: '미래를 보는 눈', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt', beats: [0.7, 1.15, 1.45, 1.65, 1.85, 2.3],
    eff: [H(4.3, 0.26), { t: 'wHold', dur: 1.7 }, H(4.3, 0.3, 1), H(4.3, 0.07, 2), H(4.3, 0.07, 3), H(4.3, 0.07, 4), H(4.3, 0.24, 5), { t: 'gauge', v: -55, b: 5 }, { t: 'status', s: 'slow', dur: 10, b: 5 }, { t: 'wState', s: 'aky_miss', dur: 10, b: 5 }, { t: 'wState', s: 'aky_eye', dur: 10, to: 'self', b: 5 }, { t: 'blink', b: 5 }],
    desc: '눈이 노랗게 빛나며 앞일이 보인다. 적이 갈 자리에 여우의 앞발이 먼저 와서 누르고, 물고, 뱉는다. 모두 435%, 게이지 −55, 10초 둔화. 그 적이 나를 치는 다음 한 번은 빗나간다. 나는 자리를 옮긴다.' } });

// ───────── 마키마 · 속임: 줄을 걸어 명령한다. 그 적이 제 편을 친다 ─────────
K.state('mk_leash', { every: 0.7, k: 'mk_leash', tick: function (sim, v, st) { var u = by(sim, st); if (!u || st.n >= st.e.hits || v.role === 'boss') return; st.n++; var w = sim.units.filter(function (o) { return !o.dead && o !== v && o.side === v.side && o.role !== 'shade' && K.dist(o, v) <= 4; }).sort(function (a, b) { return K.dist(v, a) - K.dist(v, b) || ids(a, b); })[0]; if (w) say(sim, u, st.sid, w, 'mk_strike', sub(sim, u, st.sid, w, { r: 0, eff: [M(1, st.e.m)] })); else sub(sim, u, st.sid, v, { r: 0, eff: [M(1, st.e.m)] }); } });
K.hero('makima', { arch: 'trick', c: ['#ffb08a', '#5a1c2a', '#fff2e0'],
  base: { name: '이건 명령이야', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.6, 2.4],
    eff: [M(3.2, 0.3), { t: 'wHold', dur: 2, half: 1 }, { t: 'sk1Tag', s: 'mk_leash', dur: 2.2, hits: 2, m: 0.5 }, M(3.2, 0.42, 1), { t: 'buff', s: 'atk', p: -30, dur: 10, b: 1 }, { t: 'blink', b: 1 }],
    desc: '목에 가는 빛줄을 건다. 앉아. 적 하나가 2초 동안 꼼짝 못 하고, 손가락이 가리키는 제 편을 두 번 50%씩 친다. 줄이 끊기면 주저앉는다. 그 적에게 마법 230%, 공격 −30% (10초). 나는 자리를 옮긴다.' },
  aw: { name: '빵', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.6, 2.3],
    eff: [M(4, 0.18), { t: 'wHold', dur: 1.8 }, { t: 'sk1Tag', s: 'mk_leash', dur: 2, hits: 2, m: 0.5 }, M(4, 0.62, 1), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 1 }, { t: 'gauge', v: -40, b: 1 }, { t: 'blink', b: 1 }],
    desc: '멀리서 종소리가 난다. 손가락 끝이 가리키면 보이지 않는 무게가 적을 땅에 동그랗게 눌러 찍는다. 빵. 마법 320%. 그 전에 제 편을 두 번 50%씩 치게 한다. 공격 −35% (12초), 게이지 −40. 나는 자리를 옮긴다.' } });

// ───────── 엘사 · 설치: 얼음 탑이 자라 눈꽃을 흩뿌린다 ─────────
K.pet('el_spire', { name: '얼음 탑', size: 1.7, base: 'm_spirit', sprite: 'sk2_el_spire', c: ['#a8ecff', '#2c6a9a', '#ffffff'], over: { mt: 'foot' }, still: true, idle: true, bare: true, hp: 0.9, pulse: { every: 2.2, first: 1.4, r: 2, eff: [M(1, 0.13), { t: 'status', s: 'slow', dur: 3 }], k: 'el_flake' }, end: { r: 2, eff: [M(1, 0.3)], k: 'el_break' } });
K.pet('el_tower', { name: '궁전의 탑', size: 1.5, base: 'm_spirit', sprite: 'sk2_el_spire', c: ['#a8ecff', '#2c6a9a', '#ffffff'], over: { mt: 'foot' }, still: true, idle: true, bare: true, hp: 0.9, pulse: { every: 2.4, first: 1.4, r: 2, eff: [M(1, 0.06), { t: 'status', s: 'slow', dur: 3 }], k: 'el_flake' }, end: { r: 2, eff: [M(1, 0.18)], k: 'el_break' } });
K.hero('elssa', { arch: 'turret', c: ['#a8ecff', '#2c6a9a', '#ffffff'],
  base: { name: '렛 잇 고', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', beats: [0.9],
    eff: [M(1.5), { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -25 }, { t: 'wPet', pet: 'el_spire', n: 1, at: 'aim', dur: 7, cap: 1, k: 0.6, kh: 0.8 }],
    desc: '장갑 한 짝을 바람에 날린다. 노래하듯 얼음 탑이 자라며 2칸 반경에 마법 150%, 8초 둔화, 게이지 −25. 탑은 7초 동안 눈꽃을 흩뿌리고, 부서지며 한 번 더 30%.' },
  aw: { name: '얼음 궁전', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', beats: [0.8, 1.7],
    eff: [M(2.15, 0.45), { t: 'status', s: 'slow', dur: 12 }, { t: 'wPet', pet: 'el_tower', n: 3, at: 'aim', dur: 8, cap: 3, k: 0.6, kh: 0.8 }, M(2.15, 0.55, 1), { t: 'gauge', v: -40, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '탑 셋이 자라 얼음 계단으로 이어진다. 궁전의 문이 열리면 적은 미끄러진다. 2칸 반경에 모두 마법 215%, 12초 둔화, 게이지 −40, 한 칸 밀기. 탑 셋은 8초 동안 눈꽃을 흩뿌리고 부서지며 터진다.' } });

// ───────── 올라프 · 군단: 꼬마 눈사람이 달려가 안아 주고 녹는다 ─────────
K.state('ol_run', { every: 0.35, k: 'ol_run', tick: function (sim, u, st) {
  if (!st.path) { st.path = []; st.seen = {}; } if (st.n >= st.e.n) return; st.n++;
  var v = K.near(sim, u, 9, u, false).filter(function (o) { return o.role !== 'summon' && !st.seen[o.id]; }).sort(weak)[0]; if (!v) { st.seen = {}; v = K.near(sim, u, 9, u, false).filter(function (o) { return o.role !== 'summon'; }).sort(weak)[0]; } if (!v) return; st.seen[v.id] = 1;
  st.path.push([v.id, sim.t]); say(sim, u, st.sid, v, 'ol_hug', sub(sim, u, st.sid, v, { r: 0, aid: [{ t: 'heal', m: st.e.m }] })); } });
K.hero('olaf', { arch: 'legion', c: ['#dff4ff', '#4a6a8a', '#ff9a4a'],
  base: { name: '따뜻한 포옹', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.8, 2.1],
    eff: [{ t: 'heal', m: 0.6 }, { t: 'wState', s: 'ol_run', dur: 1.2, to: 'self', n: 3, m: 0.5 }, { t: 'heal', m: 0.2, b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 10, b: 1 }, { t: 'gauge', v: 20, b: 1 }],
    desc: '제 몸의 눈을 떼어 꼬마 눈사람 셋을 만든다. 뒤뚱뒤뚱 달려가 다친 아군부터 꼭 껴안고 녹는다. 한 번에 마공의 50% 회복. 모든 아군도 80% 회복, 방어 +20% (10초), 게이지 +20.' },
  aw: { name: '내 작은 눈구름', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.7, 2.7],
    eff: [{ t: 'heal', m: 0.45 }, { t: 'wState', s: 'ol_run', dur: 1.9, to: 'self', n: 5, m: 0.33 }, { t: 'heal', m: 0.7, b: 1 }, { t: 'cleanse', b: 1 }, { t: 'buff', s: 'def', p: 25, dur: 12, b: 1 }, { t: 'gauge', v: 30, b: 1 }],
    desc: '머리 위 눈구름에서 꼬마가 자꾸 나온다. 다섯이 차례로 안아 33%씩 고치고, 어깨를 타고 쌓여 큰 눈사람이 되어 모두를 안는다. 모든 아군 115% 회복, 상태 이상 풀기, 방어 +25% (12초), 게이지 +30.' } });

// ───────── 주디 · 표식: 당근 펜에 녹음해 되감아 들려준다 ─────────
K.state('ju_rec', { every: 9, k: 'ju_rec', took: function (sim, v, dmg, src, o, st) { var u = by(sim, st); if (u && src && src.side === u.side) st.v += dmg * st.e.p; },
  end: function (sim, v, st, why) { var u = by(sim, st); if (!u || v.dead || why === 'dead' || sim.result) return; sub(sim, u, st.sid, v, { r: 0, eff: [H(st.e.m), { t: 'gauge', v: st.e.g }] }); var cap = (u.atk || 0) * st.e.cap, d = Math.min(cap, st.v); if (d > 0 && !v.dead) K.deal(sim, u, v, d, 'phys'); say(sim, u, st.sid, v, 'ju_play', [v.id]); } });
K.hero('judy', { arch: 'mark', c: ['#ff9a3a', '#4a5a9a', '#f4f0ff'],
  base: { name: '당근 펜', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.75],
    eff: [H(1.25), { t: 'status', s: 'slow', dur: 8 }, { t: 'sk1Tag', s: 'ju_rec', dur: 4, p: 0.2, m: 1.7, cap: 1, g: -70 }],
    desc: '깡충 뛰어 적에게 당근 펜을 딱 붙인다. 125%, 8초 둔화. 4초 동안 우리 편이 준 피해를 녹음했다가 되감아 튼다. 170%에 녹음한 피해의 20%를 더 (내 공격의 100%까지), 게이지 −70.' },
  aw: { name: '누구나 뭐든 될 수 있어', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.75, 1.5],
    eff: [H(1.6, 0.75), { t: 'status', s: 'slow', dur: 10 }, { t: 'sk1Tag', s: 'ju_rec', trio: 1, dur: 4, p: 0.25, m: 1.9, cap: 1.3, g: -90 }, H(1.6, 0.12, 1, { to: 'foe', at: 'tgt', r: 1 }), { t: 'knock', n: 2, b: 1 }],
    desc: '펜 셋을 붙이고 세 바퀴 차로 부릉부릉 한 바퀴. 140%, 곁 1칸 적도 20%, 두 칸 밀기, 10초 둔화. 4초 뒤 녹음을 튼다. 190%에 녹음한 피해의 25%를 더 (내 공격의 130%까지), 게이지 −90.' } });

// ───────── 닉 · 속임: 얼음과자 셋 가운데 하나, 그리고 컵 셋 ─────────
FX.sk1Pop = FX.sk1Pop || function (sim, u, e, T, pw, c, tgt) { var v = tgt || T[0], k; if (!v || v.dead) return; k = Math.min(2, Math.floor(sim.rand() * 3)); say(sim, u, sim._sk2id, v, 'ni_pop' + k, [v.id]); sub(sim, u, sim._sk2id, v, { r: 0, eff: k === 0 ? [{ t: 'status', s: 'burn', dur: 5, p: 2 }] : k === 1 ? [{ t: 'wHold', dur: 1.2 }] : [{ t: 'gauge', v: -15 }], push: k === 2 ? 0 : 0 }); if (k === 2) K.away(sim, u, v, 2); };
K.hero('nick', { arch: 'trick', c: ['#ff8a4a', '#3a5a3a', '#fff0d8'],
  base: { name: '발바닥 얼음과자', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt', beats: [1.0, 1.5],
    eff: [H(3.1, 0.35), { t: 'sk1Pop' }, H(3.1, 0.67, 1), { t: 'gauge', v: -45, b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }],
    desc: '얼음과자 셋을 부채처럼 내민다. 빨강은 입에 불(화상), 파랑은 혀가 붙어 1초 묶임, 초록은 두 칸 미끄러짐. 무엇이 나올지는 모른다. 피해는 똑같이 310%, 게이지 −45, 8초 둔화. 값은 이미 받았다.' },
  aw: { name: '그걸 사기라고 해', tg: 'enemy', rng: [1, 5], fx: 'thunder', ic: 'hunt', beats: [0.5, 1.9],
    eff: [H(3.9, 0.36), { t: 'wHold', dur: 1.3 }, H(3.9, 0.66, 1), { t: 'gauge', v: -70, b: 1 }, { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'buff', s: 'def', p: -12, dur: 6, b: 1 }, { t: 'blink', b: 1 }],
    desc: '컵 셋을 엎고 빠르게 섞는다. 이것도 빈 컵, 저것도 빈 컵. 고개를 들면 투구가 없다. 뒤에서 그 투구가 날아온다. 모두 400%, 1.3초 멈칫, 게이지 −70, 10초 둔화, 방어 −12% (6초). 나는 자리를 옮긴다.' } });

// ───────── 레오리오 · 살림: 사람마다 다른 약을 골라 던진다 ─────────
K.state('le_care', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; K.near(sim, u, 30, u, false).filter(function (v) { return v.role !== 'summon'; }).sort(weak).forEach(function (v) {
  var bad = v.st && ['poison', 'slow', 'burn', 'wet', 'mark'].some(function (k) { return v.st[k]; }), k = v.hp < v.mhp * 0.6 ? 0 : bad ? 1 : 2; say(sim, u, st.sid, v, 'le_gift' + k, sub(sim, u, st.sid, v, { r: 0, aid: k === 0 ? [{ t: 'heal', m: st.e.m }] : k === 1 ? [{ t: 'cleanse' }, { t: 'heal', m: st.e.m * 0.6 }] : [{ t: 'gauge', v: 15 }, { t: 'heal', m: st.e.m * 0.6 }] })); }); } });
K.state('le_punch', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; var v = K.near(sim, u, 9, u, false).filter(function (o) { return o.role !== 'summon'; }).sort(weak)[0]; if (!v) return; var f = K.near(sim, v, 1, u, true).sort(ids)[0]; if (f) { K.away(sim, v, f, 1); say(sim, u, st.sid, f, 'le_fist', [f.id]); } } });
K.hero('leorio', { arch: 'heal', c: ['#4a7ad0', '#1c2848', '#fff8e8'],
  base: { name: '의사 가방', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.6, 1.3],
    eff: [{ t: 'heal', m: 0.95 }, { t: 'cleanse' }, { t: 'gauge', v: 20 }, { t: 'wState', s: 'le_care', dur: 0.4, to: 'self', m: 0.6, b: 1 }],
    desc: '가방을 쾅 연다. 모든 아군을 마공의 95%만큼 회복, 상태 이상 풀기, 게이지 +20. 이어 사람마다 골라 던진다. 많이 다쳤으면 붕대(60%), 아니면 알약이나 마실 것(35%, 게이지 +15).' },
  aw: { name: '멀리 가는 주먹', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.6, 1.4],
    eff: [{ t: 'heal', m: 1.25 }, { t: 'cleanse' }, { t: 'gauge', v: 35 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10 }, { t: 'wState', s: 'le_care', dur: 0.4, to: 'self', m: 0.8, b: 1 }, { t: 'wState', s: 'le_punch', dur: 0.4, to: 'self', b: 1 }],
    desc: '가방에 주먹을 넣으면 멀리 있는 아군 곁 허공에서 약봉지를 쥔 주먹이 튀어나온다. 모든 아군 125% 회복, 보호막 50%, 상태 이상 풀기, 게이지 +35. 맞춤 약으로 80%까지 더. 가장 다친 아군에게 붙은 적은 한 대 맞고 밀려난다.' } });

// ───────── 히소카 · 연결: 껌 줄로 이어 붙여 한데 부딪친다 ─────────
K.state('hi_gum', { every: 9, k: 'hi_gum', took: function (sim, v, dmg, src, o, st) { var u = by(sim, st); if (!u || !src || src.side !== u.side || src === u && o.skill || st.v >= u.mag * st.e.cap) return; var d = Math.min(dmg * 0.15, u.mag * st.e.cap - st.v); (st.mates || []).forEach(function (id) { var w = sim.byId[id], q = w && K.has(w, 'hi_gum'); if (!w || w === v || w.dead || !q || q.v >= u.mag * q.e.cap) return; q.v += d; K.deal(sim, u, w, d, 'magic'); }); } });
FX.sk1Snap = FX.sk1Snap || function (sim, u, e, T) { var L = sim.units.filter(function (v) { return !v.dead && K.has(v, 'hi_gum'); }).sort(ids), x = 0, y = 0; if (L.length < 2) return; L.forEach(function (v) { x += v.x; y += v.y; }); x = Math.round(x / L.length); y = Math.round(y / L.length); L.sort(function (a, b) { return Math.abs(a.x - x) + Math.abs(a.y - y) - Math.abs(b.x - x) - Math.abs(b.y - y) || ids(a, b); }).forEach(function (v) { if (Math.abs(v.x - x) + Math.abs(v.y - y) > 1) Q.put(sim, v, x, y); }); };
K.hero('hisoka', { arch: 'chain', c: ['#ff6ab8', '#4a1c5a', '#fff0fa'],
  base: { name: '번지 껌', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.7, 2.6],
    eff: [M(2, 0.35), { t: 'sk1Tag', s: 'hi_gum', dur: 2.15, n: 5, cap: 0.3 }, M(2, 0.6, 1), { t: 'sk1Snap', b: 1 }, { t: 'gauge', v: -40, b: 1 }],
    desc: '분홍 껌을 적에게 붙여 줄로 잇는다. 하나가 맞으면 피해의 15%가 줄을 타고 간다 (마공의 30%까지). 2초 뒤 손가락을 튕기면 고무처럼 줄어 한데 부딪친다. 둘레 3칸에 모두 마법 190%, 게이지 −40.' },
  aw: { name: '속임수 천', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.8, 2.7],
    eff: [M(2.6, 0.32), { t: 'sk1Tag', s: 'hi_gum', dur: 2.15, n: 7, cap: 0.4 }, M(2.6, 0.63, 1), { t: 'sk1Snap', b: 1 }, { t: 'gauge', v: -55, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '하얀 천을 덮었다 걷으면 모두의 등에 껌 줄이 붙어 있다. 하나가 맞으면 피해의 15%가 줄을 타고 간다 (마공의 40%까지). 바위째 당겨 한 점에 쿵. 둘레 3칸에 모두 마법 245%, 게이지 −55, 표식(+20%).' } });

// ───────── 닥터 둠 · 분신: 똑같은 쇠가면 인형이 에워싼다 ─────────
K.pet('dm_double', { name: '쇠 대역', size: 1.25, base: 'm2_abbess', sprite: 'sk2_dm_double', c: ['#6ae07a', '#1c3a24', '#eaffea'], over: { rng: [1, 4], dtype: 'magic' }, hp: 0.9, taunt: { r: 3, dur: 3, every: 4 }, end: { r: 1, eff: [M(1, 0.2)], k: 'dm_gears' } });
K.state('dm_throne', { every: 9, k: 'dm_throne', pre: function (sim, u, dmg) { return dmg * 0.75; } });
K.hero('doom', { arch: 'clone', c: ['#6ae07a', '#1c3a24', '#eaffea'],
  base: { name: '둠의 선고', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', beats: [1.0, 1.25, 1.5],
    eff: [M(1.95, 0.32), M(1.95, 0.32, 1), M(1.95, 0.38, 2), { t: 'gauge', v: -40, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }, { t: 'wPet', pet: 'dm_double', n: 2, at: 'aim', dur: 9, cap: 2, k: 0.6, ka: 0.5, kh: 0.6 }],
    desc: '초록 외투 뒤에서 똑같은 쇠 인형 둘이 걸어 나온다. 셋이 세모로 에워싸 초록 불 세 줄기를 모은다. 2칸 반경에 모두 마법 195%, 게이지 −40, 표식(+20%). 인형은 9초 동안 남아 눈길을 끌며 싸운다.' },
  aw: { name: '둠이 곧 세계다', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', beats: [0.8, 1.5, 2.6],
    eff: [M(2.75, 0.2), { t: 'status', s: 'slow', dur: 8 }, { t: 'wState', s: 'dm_throne', dur: 6, to: 'self' }, M(2.75, 0.24, 1), M(2.75, 0.56, 2), { t: 'gauge', v: -55, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 2 }, { t: 'wPet', pet: 'dm_double', n: 2, at: 'aim', dur: 8, cap: 2, k: 0.6, ka: 0.42, kh: 0.6, b: 2 }],
    desc: '인형 넷이 귀퉁이에서 땅을 다스리고, 나는 돌 의자에 앉는다. 인형 둘이 제 몸을 태워 기둥이 되고 땅이 내려앉는다. 2칸 반경에 모두 마법 275%, 게이지 −55, 표식(+25%), 둔화. 둘은 8초 더 싸운다. 나는 6초 동안 25% 덜 다친다.' } });

// ───────── 우르키오라 · 한 방: 가장 고요한 한 줄기 ─────────
K.hero('ulquiorra', { arch: 'snipe', c: ['#5af0a0', '#101c18', '#f0fff8'],
  base: { name: '세로', tg: 'enemy', rng: [2, 7], leap: true, back: 4, fx: 'dive', ic: 'dive', wx: [{ k: 'self', hp: 0.15 }], beats: [1.4],
    eff: [H(3.8, 0, 0, { vs: 'mark', vx: 1.5 })],
    desc: '박쥐 날개를 펴고 소리 없이 솟는다. 흰 달이 뜬다. 손끝의 검은 테 초록 점이 아주 천천히 커진다. 굵은 빛 한 줄기가 적 하나를 지난다. 380% (표식이 있으면 1.5배). 내 체력 15%를 잃는다.' },
  aw: { name: '번개의 창', tg: 'enemy', rng: [2, 7], leap: true, back: 4, fx: 'dive', ic: 'dive', wx: [{ k: 'self', hp: 0.15 }], beats: [1.1, 2.2],
    eff: [H(4.55, 0.4, 0, { vs: 'mark', vx: 1.5 }), H(4.55, 0.54, 1, { vs: 'mark', vx: 1.5 }), H(4.55, 0.035, 1, { to: 'foe', at: 'tgt', r: 1 }), { t: 'status', s: 'burn', dur: 8, p: 3, b: 1 }],
    desc: '초록 번개를 키보다 긴 창으로 빚어 던진다. 소리가 사라진다. 한 박자 뒤 하얗게 부푼다. 모두 450% (표식이 있으면 1.5배), 곁 1칸 적도 15%, 화상 8초. 내 체력 15%를 잃는다.' } });

// ───────── 하니 · 돌파: 크게 한 바퀴 돌아 처음 자리로 ─────────
K.state('ha_down', { every: 9, pre: function () { return 0; } });
K.hero('hani', { arch: 'dash', c: ['#ff5a4a', '#8a2a1c', '#fff6e8'],
  base: { name: '달려라 하니', tg: 'dir', len: 5, ride: null, fx: 'charge', ic: 'hoof', beats: [0.75, 1.15, 1.5],
    eff: [H(2.5, 0.25), H(2.5, 0.32, 1), H(2.5, 0.42, 2), { t: 'knock', n: 2, b: 2 }],
    desc: '붉은 트랙이 발끝을 따라 깔린다. 크게 한 바퀴를 돌아 처음 자리로 돌아온다. 돌수록 빨라져 직선 5칸의 적을 세 번 친다. 모두 245%, 두 칸 밀어낸다. 결승 띠를 끊는다.' },
  aw: { name: '마지막 한 바퀴', tg: 'dir', len: 5, ride: null, fx: 'charge', ic: 'hoof', beats: [0.8, 1.6, 2.4],
    eff: [H(3.2, 0.36), { t: 'wState', s: 'ha_down', dur: 1, to: 'self', b: 0 }, H(3.2, 0.14, 1), H(3.2, 0.5, 2), { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'slow', dur: 7, b: 2 }],
    desc: '비가 와도 달린다. 넘어진다. 1초 동안은 아무도 못 건드린다. 일어나 마지막 한 바퀴! 직선 5칸의 적에게 모두 315%, 두 칸 밀어내고 7초 둔화. 처음 자리로 돌아온다.' } });

// ───────── 훈이 · 수호수: 뒤에 선 쇠 사람이 내 발차기를 따라 한다 ─────────
K.pet('hn_giant', { name: '쇠 사람', size: 1.5, base: 'm2_ogre', sprite: 'sk2_hn_giant', c: ['#5a7ac8', '#2a3048', '#ffe07a'], still: true, idle: true, hp: 1.5, taunt: { r: 2, dur: 3, every: 3 } });
K.hero('hooni', { arch: 'beast', c: ['#5a7ac8', '#2a3048', '#ffe07a'],
  base: { name: '태권브이 출동', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.8, 1.25, 1.85],
    eff: [H(2.2, 0.25), { t: 'wPet', pet: 'hn_giant', n: 1, dur: 10, cap: 1, k: 0.6, kh: 1 }, H(2.2, 0.25, 1), H(2.2, 0.46, 2), { t: 'knock', n: 2, b: 2 }, { t: 'taunt', dur: 6, b: 2 }, { t: 'buff', s: 'shd', m: 0.9, stat: 'atk', dur: 10, to: 'self', b: 2 }],
    desc: '땅의 문이 열리고 큰 쇠 사람이 뒤에 선다. 내가 앞차기, 쇠 사람도 앞차기. 옆차기, 돌려차기! 둘레 2칸에 모두 210%, 두 칸 밀기, 6초 도발, 보호막 90%. 쇠 사람은 10초 동안 길을 막아 준다.' },
  aw: { name: '로켓 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.7, 1.15, 2.1],
    eff: [H(2.9, 0.18), { t: 'wPet', pet: 'hn_giant', n: 1, dur: 10, cap: 1, k: 0.6, kh: 1.2 }, { t: 'wPullTo', r: 2, n: 1, b: 1 }, H(2.9, 0.18, 1), H(2.9, 0.6, 2), { t: 'knock', n: 2, b: 2 }, { t: 'taunt', dur: 7, b: 2 }, { t: 'buff', s: 'shd', m: 1.26, stat: 'atk', dur: 12, to: 'self', b: 2 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 2 }],
    desc: '쇠 사람의 두 주먹이 날아가 적을 몰아온다. 어깨에 올라타 함께 내려찍는다. 둘레 2칸에 모두 280%, 두 칸 밀기, 7초 도발, 보호막 125%, 둘레 3칸 아군 게이지 +25. 쇠 사람은 10초 동안 길을 막는다.' } });

// 도감 카드는 위인 표에 적힌 기술 이름을 읽는다. 1번 몫 65명의 새 이름을 거기에도 맞춘다
'icarus nelson wusong huatuo merlin faust nostradamus hannibal zhenghe williamtell hippocrates frankenstein donquixote earhart hook sindbad popeye hector lancelot spartacus odysseus choibaedal ali kenshiro schweitzer medusa jekyll phantom ochako allmight shoto iida tsuyu recoverygirl endeavor gwanggaeto jumong euljimundeok ondal yangmanchun saita king mumen tatsumaki garou brienne drogo oberyn nightking narae onyu muyeong denji aki makima elssa olaf judy nick leorio hisoka doom ulquiorra hani hooni'.split(' ').forEach(function (id) { var w = DS.WI && DS.WI[id], a = DS.SKILLS['w_' + id], b = DS.SKILLS['w_' + id + '_x']; if (w && w.sk && a && b) { w.sk.name = a.name; if (w.sk.aw) w.sk.aw.name = b.name; } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 속이 비치는 얼음 탑. 꼭대기에 눈꽃 하나가 돈다
  A.add('sk2_el_spire', { g: 'pet', rim: '#ffffff', draw: function (g, pose, step) {
    if (pose === 'die') { [[14, 54], [28, 50], [42, 55], [52, 51]].forEach(function (q, i) { P(g, V([q[0] - 5, 60, q[0] + (i % 2 ? 4 : -3), q[1] - 10, q[0] + 6, 60]), '#a8dcf4', 1.4, 1); }); return; }
    P(g, V([11, 60, 13, 40, 18, 28, 22, 42, 23, 60]), '#6ab4e0', 2, 1.6); P(g, V([42, 60, 43, 42, 48, 24, 53, 41, 54, 60]), '#6ab4e0', 2, 1.6); P(g, V([19, 60, 22, 30, 27, 20, 32, 4, 37, 19, 42, 31, 45, 60]), '#a8dcf4', 3, 2.4);
    P(g, V([32, 6, 27, 22, 24, 58, 31, 58]), '#e4f8ff', 0, 0, 0); P(g, V([36, 24, 40, 34, 42, 58, 38, 58]), '#7cc4ec', 0, 0, 0); P(g, V([28, 60, 28, 50, 32, 44, 36, 50, 36, 60]), '#2c6a9a', 1, 1); line(g, [23, 40, 41, 38], '#ffffff', 0.9); line(g, [21, 50, 43, 48], '#ffffff', 0.9);
    for (var i = 0; i < 3; i++) { var z = i * Math.PI / 3 + step * 0.35; line(g, [32 - Math.cos(z) * 7, 5 - Math.sin(z) * 7, 32 + Math.cos(z) * 7, 5 + Math.sin(z) * 7], '#ffffff', 1.5); }
  } });
  // 쇠가면에 초록 외투를 두른 인형. 틈새로 초록빛이 샌다
  A.add('sk2_dm_double', { g: 'pet', rim: '#8aff9a', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([10, 60, 20, 50, 40, 48, 54, 56, 40, 63]), '#2c5a38', 2, 1); [[18, 56], [48, 54]].forEach(function (q) { dot(g, q[0], q[1], 4.4, '#6a7480'); dot(g, q[0], q[1], 1.8, '#20262c'); }); return; }
    A.lean(g, pose, 0.08, function () { var s = step === 1 ? 2 : step === 2 ? -2 : 0, atk = pose === 'atk' || pose === 'cast', G = '#2f6a3e', D = '#1c4228', M = '#9aa4b0';
      P(g, cap(27, 48, 26 + s, 59, 3), M, 1.2, 0.8); P(g, cap(37, 48, 38 - s, 59, 3), M, 1.2, 0.8); P(g, B([17, 25, 30, 19, 46, 24, 51, 54, 41, 51, 34, 56, 25, 51, 14, 55]), G, 4, 2); P(g, V([28, 26, 38, 26, 40, 50, 33, 53, 26, 50]), D, 1.4, 0.8); line(g, [33, 28, 33, 50], '#7aff8a', 1.2); [33, 40].forEach(function (y) { line(g, [28, y, 38, y], '#7aff8a', 0.8); });
      P(g, B([20, 20, 23, 5, 33, 1, 43, 5, 46, 20, 40, 26, 26, 26]), G, 3, 1.6); P(g, B([26, 12, 30, 9, 37, 9, 41, 12, 41, 20, 34, 24, 27, 20]), '#0e2216', 1, 0.6); line(g, [33.6, 10, 33.6, 23], '#7aff8a', 1.3); P(g, V([16, 25, 26, 23, 25, 31, 14, 33]), M, 2, 1.4); P(g, V([50, 25, 40, 23, 41, 31, 52, 33]), M, 2, 1.4);
      P(g, cap(43, 30, atk ? 56 : 46, atk ? 25 : 42, 2.8), M, 1.2, 0.8); if (atk) { dot(g, 59, 24, 4.4, '#4aff6a'); dot(g, 59, 24, 2, '#f0fff0'); } });
  } });
  // 둥근 투구의 쇠 거인. 표식은 없다. 눈은 노란 빛 한 줄
  A.add('sk2_hn_giant', { g: 'pet', rim: '#ffe9a8', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([4, 60, 12, 46, 34, 42, 54, 48, 61, 60, 32, 63]), '#7a8698', 3, 1.6); return; }
    A.lean(g, pose, 0.04, function () { var M = '#8e9aae', N = '#34508e', D = '#5a667a', atk = pose === 'atk';
      [[23, -1], [41, 1]].forEach(function (q) { P(g, cap(q[0], 42, q[0] + q[1], 52, 5), N, 2, 1.2); P(g, B([q[0] - 8, 61, q[0] - 7, 52, q[0] + 7, 52, q[0] + 8, 61]), D, 2, 1.2); });
      P(g, B([14, 20, 32, 15, 50, 20, 48, 38, 40, 45, 24, 45, 16, 38]), M, 5, 2.4); line(g, [32, 20, 32, 42], D, 1); line(g, [18, 34, 46, 34], D, 1);
      [[12, -1], [52, 1]].forEach(function (q) { P(g, B([q[0] - 6, 17, q[0], 13, q[0] + 6, 17, q[0] + 5, 25, q[0] - 5, 25]), M, 2.4, 1.6); P(g, cap(q[0], 26, q[0] + q[1] * (atk ? 3 : 1), atk ? 18 : 36, 4.6), N, 2, 1); P(g, B([q[0] - 5.4 + q[1], 35, q[0] + 5.4 + q[1], 35, q[0] + 5.4 + q[1], 45, q[0] - 5.4 + q[1], 45]), M, 2.2, 1.4); });
      P(g, B([21, 14, 23, 3, 32, -1, 41, 3, 43, 14, 38, 19, 26, 19]), M, 3, 2.4); P(g, V([24, 7.6, 40, 7.6, 40, 12, 24, 12]), '#141a28', 0, 0, 0); P(g, V([26, 8.8, 38.4, 8.8, 38.4, 11, 26, 11]), '#ffe07a', 0, 0, 0); });
  } });
})();

if (!X || !U || !Q.b) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff', F = U.follow, G = Q.b;
var poly = G.poly, col = G.col, box = G.box, ball = G.ball, ring = G.ring, at = G.at, star = G.star, band = G.band, env = G.env, bolt = G.bolt, open = G.open, tgt = G.tgt, on = G.on, bang = G.bang, chips = G.chips, both = G.both, stOf = G.stOf, bake = G.bake, stamp = G.stamp, grad = G.grad, tongue = G.tongue;
var lift = Q.lift;
function tpts(c) { var T = []; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) T.push([q[0], q[1], id]); }); return T; }

// ───────── 덴지 ─────────
var DE = { o: '#ff7a2a', s: '#dfe6ee', k: '#241a1c', r: '#e02a34', y: '#ffe07a', g: '#8a949e' };
// 8.9.32 잔손질 (붓은 K.G): 톱날은 먹 테 · 어두운 등 · 밝은 날 · 흰 결, 시동의 연기와 떨림, 길에 남는 달궈진 톱자국, 맞은 자리의 불티, 끝내기의 큰 불티 분수와 돌아가는 칼바람
// 톱날 하나. 테두리의 이가 돌아간다. 뿌리에는 주황 몸통
// 8.9.48: 세 배로 또렷하게 구워 둔 전기톱 (132×48, 끝이 오른쪽). 주황 몸통과 배기구 · 쇠 날 · 테두리를 도는 이. n = 사슬이 돌아간 만큼 (네 벌)
function deSaw(n) { return bake('de_saw' + n, 132, 48, function (q) { var i, k, sd;
  function edge(k) { return 11.5 - 3.2 * k; }
  for (sd = -1; sd <= 1; sd += 2) for (i = 0; i < 13; i++) { k = ((i + (sd < 0 ? n / 4 : 1 - n / 4)) / 13) % 1; var x = 26 + 92 * k, yy = 24 + sd * edge(k), d = sd < 0 ? 1 : -1; q.fillStyle = '#140c10'; q.beginPath(); q.moveTo(x - 4.6 * d, yy - sd * 1); q.lineTo(x + 2.6 * d, yy + sd * 8.8); q.lineTo(x + 4.6 * d, yy - sd * 1); q.fill(); q.fillStyle = grad(q, 0, yy, 0, yy + sd * 7, [0, '#6b7784', 0.5, '#dbe4ec', 1, '#ffffff']); q.beginPath(); q.moveTo(x - 2.8 * d, yy); q.lineTo(x + 2.3 * d, yy + sd * 6.6); q.lineTo(x + 3.2 * d, yy); q.fill(); }
  function bar(m) { q.beginPath(); q.moveTo(20, 12 - m); q.lineTo(112, 15.2 - m); q.quadraticCurveTo(127 + m, 17, 127 + m, 24); q.quadraticCurveTo(127 + m, 31, 112, 32.8 + m); q.lineTo(20, 36 + m); q.closePath(); }
  bar(2); q.fillStyle = '#140c10'; q.fill(); bar(0.4); q.fillStyle = grad(q, 0, 12, 0, 36, [0, '#4a545f', 0.14, '#8b98a5', 0.16, '#f4f8fb', 0.42, '#c7d1da', 0.62, '#8f9ba7', 0.84, '#56616c', 1, '#2e363e']); q.fill();
  q.strokeStyle = '#3a434c'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(28, 17); q.lineTo(112, 18.8); q.moveTo(28, 31); q.lineTo(112, 29.2); q.stroke(); q.strokeStyle = '#ffffff90'; q.lineWidth = 0.7; q.beginPath(); q.moveTo(28, 18); q.lineTo(112, 19.8); q.stroke();
  q.fillStyle = '#39424b'; q.beginPath(); q.moveTo(44, 22.6); q.lineTo(100, 23); q.quadraticCurveTo(103, 24, 100, 25); q.lineTo(44, 25.4); q.quadraticCurveTo(41, 24, 44, 22.6); q.fill();
  for (i = 0; i < 5; i++) { q.fillStyle = '#7c8794'; q.beginPath(); q.arc(34 + i * 19, i % 2 ? 20.4 : 27.6, 1.3, 0, 7); q.fill(); }
  q.fillStyle = '#140c10'; q.beginPath(); q.moveTo(0, 8); q.lineTo(25, 3); q.lineTo(33, 12); q.lineTo(33, 36); q.lineTo(25, 45); q.lineTo(0, 40); q.closePath(); q.fill();
  q.fillStyle = grad(q, 0, 4, 0, 44, [0, '#ffd09a', 0.12, '#ff9a44', 0.45, '#f26a1c', 0.8, '#a83a0c', 1, '#5c1c08']); q.beginPath(); q.moveTo(2, 10); q.lineTo(24, 5.4); q.lineTo(30.6, 13); q.lineTo(30.6, 35); q.lineTo(24, 42.4); q.lineTo(2, 38); q.closePath(); q.fill();
  for (i = 0; i < 4; i++) { q.fillStyle = '#3a1208'; q.fillRect(6 + i * 4.6, 15, 2.4, 17); q.fillStyle = '#ffb87080'; q.fillRect(8.4 + i * 4.6, 15, 0.8, 17); } q.fillStyle = '#dfe6ec'; q.beginPath(); q.arc(27, 12, 1.8, 0, 7); q.arc(27, 36, 1.8, 0, 7); q.fill(); }); }
function saw(g, L, t) { var k = (L + 6) / 132; stamp(g, deSaw(Math.floor(t * 34) % 4), -6, -24 * k, L + 6, 48 * k); }
// 갈리는 불티 줄기: 저마다 튀어 올라 포물선으로 떨어진다. 흰빛 → 노랑 → 주황 → 붉은빛으로 식는다. sp = 튀는 빠르기, an · wd = 쏠린 방향과 벌어짐, D = 튀는 동안
function dePlume(g, x, y, el, n, sp, an, wd, D, sd) { var i, b, a0, v, T, px, py, q0, x0, y0, A; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; A = g.globalAlpha;
  for (i = 0; i < n; i++) { b = el - D * hs(i, sd); T = 0.55 + 0.75 * hs(i, sd + 1); if (b <= 0 || b >= T) continue; a0 = an + (hs(i, sd + 2) - 0.5) * wd; v = sp * (0.45 + 0.55 * hs(i, sd + 3)); q0 = max(0, b - 0.045); px = cos(a0) * v * b; py = sin(a0) * v * b + 210 * b * b; x0 = cos(a0) * v * q0; y0 = sin(a0) * v * q0 + 210 * q0 * q0; var c = b / T;
    g.globalAlpha = A * (1 - c * c); g.strokeStyle = c < 0.25 ? '#fff6d0' : c < 0.55 ? '#ffc23a' : c < 0.8 ? '#ff7a1c' : '#d8300c'; g.lineWidth = 0.7 + 1.1 * hs(i, sd + 4); g.beginPath(); g.moveTo(x + x0, y + y0); g.lineTo(x + px, y + py); g.stroke(); } g.restore(); }
X.kind('de_blood', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.3), t = V.calmN ? 0 : time, w = V.vu[p.tid], s = w && w.u && w.u.face < 0 ? -1 : 1, i, o = out(el * 4) * (1 - 0.42 * u01((el - 0.9) * 1.5)), j = V.calmN ? 0 : sin(t * 70) * 0.5, B = K.G;
  if (B) B.pool(g, q[0], q[1] + 2, 14 + 2 * sin(t * 6), DE.o, 0.4 * a);
  at(g, q[0], q[1] - 4 + j, 0, [s, 1], function () { g.globalAlpha = a; at(g, 5, 4, 0.35, o * 0.8, function () { saw(g, 23, t); }); at(g, -5, 4, PI - 0.5, o * 0.8, function () { saw(g, 21, t); }); at(g, 2, -9, -0.75, o * 0.7, function () { saw(g, 21, t); }); });
  g.globalAlpha = 1; if (B && !V.lite) { g.save(); g.globalAlpha = a; B.sparks(g, q[0] + s * 12, q[1] - 2, (t * 1.8) % 1, Math.floor(t * 1.8) + 3, DE.y, { n: 4, r: 14, up: 0.8, len: 4 }); g.restore(); } } });
// 시동: 끈을 당기면 검은 연기가 풀썩, 몸이 떨리고 불티가 튄다. 달려갈 길에 먼지가 인다
X.kind('de_rev', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), el = f * p.dur, B = K.G, a = env(el, p.dur, 0.06, 0.25), t = V.calmN ? 0 : time, i, k; if (!B) return;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < (V.lite ? 2 : 4); i++) { k = (el * 1.5 + i * 0.27) % 1; B.dust(g, q[0] - p.s * (7 + 6 * k), q[1] - 6 - 18 * k, k, 3 + i, 0.55 * (1 - k), false, ['#2a2628', '#55504e', '#8a8480']); }
  B.lines(g, q[0], q[1] - 8, 10 + 4 * sin(t * 40), 20 + 6 * sin(t * 33), 10, Math.floor(t * 20), DE.y, 0.5 * u01(el / 0.3), 0.8);
  if (el > 0.2 && el < 0.5) { k = (el - 0.2) / 0.3; B.flare(g, q[0] + p.s * 5, q[1] - 9, 8 + 12 * k, DE.y, 1 - k, t * 5); B.sparks(g, q[0] + p.s * 5, q[1] - 9, k, 7, DE.y, { n: 9, r: 24, up: 0.7, len: 6 }); }
  B.pool(g, q[0], q[1] + 3, 18, DE.o, 0.5 * u01(el / 0.4));
  g.restore();
} });
// 길에 남는 톱자국: 이가 물어뜯은 들쭉날쭉한 깊은 홈 셋, 속에서 달궈진 쇳빛이 식고, 옆으로 젖혀진 흙과 튄 핏방울이 남는다. ring 이면 팽이처럼 돈 둥근 홈
X.kind('de_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, fade = 1 - u01((el - p.dur + 1.1) / 1.1), hot = 1 - u01((el - p.go) / 2.1), t = V.calmN ? 0 : time, i, j; if (!B) return;
  function groove(P, k, w) { var n = Math.ceil((P.length - 1) * k), up = [], dn = []; if (n < 1) return; for (i = 0; i <= n; i++) { var A = P[max(0, i - 1)], C = P[min(P.length - 1, i + 1)], dx = C[0] - A[0], dy = C[1] - A[1], l = Math.sqrt(dx * dx + dy * dy) || 1, r = w * (i === 0 || i === n ? 0.15 : (i % 2 ? 1.25 : 0.7)); up.push([P[i][0] - dy / l * r, P[i][1] + dx / l * r]); dn.push([P[i][0] + dy / l * r, P[i][1] - dx / l * r]); }
    function path(m, oy) { g.beginPath(); g.moveTo(P[0][0], P[0][1] + oy); up.forEach(function (v, q) { g.lineTo(P[q][0] + (v[0] - P[q][0]) * m, P[q][1] + (v[1] - P[q][1]) * m + oy); }); for (i = n; i >= 0; i--) g.lineTo(P[i][0] + (dn[i][0] - P[i][0]) * m, P[i][1] + (dn[i][1] - P[i][1]) * m + oy); g.closePath(); g.fill(); }
    g.globalAlpha = fade * 0.85; g.fillStyle = '#6b5238'; path(1.7, -0.8); g.fillStyle = '#33231a'; path(1.35, 0.6); g.globalAlpha = fade * (0.72 + 0.28 * max(0, hot)); g.fillStyle = '#120a08'; path(0.9, 0);
    if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = fade * hot; g.fillStyle = '#c8380c'; path(0.72, 0.3); g.globalAlpha = fade * hot * hot; g.fillStyle = '#ffb02c'; path(0.34, 0.3); g.restore(); } }
  var P, k = X.ease(u01(el / p.go)), ca = cos(p.a || 0), sa = sin(p.a || 0);
  if (p.ring) { B.soft(g, x, y + 3, 58 * k, '#0a0506', 0.55, 0.8); B.glow(g, x, y + 3, 54 * k, '#ff5a14', 0.5 * hot * fade, 0.8); for (j = 0; j < 2; j++) { P = []; for (i = 0; i <= 34; i++) { var z = i / 34 * 5.7 + j * 2.4; P.push([x + cos(z) * (30 + j * 15), y + 3 + sin(z) * (24 + j * 12)]); } groove(P, k, 2.6); } }
  else { var Lr = p.len * 16 + 6; for (i = 0; i < 5; i++) { B.soft(g, x + ca * Lr * k * (i + 0.5) / 5, y + 4 + sa * Lr * k * (i + 0.5) / 5, 24, '#0a0506', 0.42 * fade, 0.8); B.glow(g, x + ca * Lr * k * (i + 0.5) / 5, y + 4 + sa * Lr * k * (i + 0.5) / 5, 24, '#ff5a14', 0.4 * hot * fade, 0.7); }
    for (j = -1; j <= 1; j++) { P = []; for (i = 0; i <= 26; i++) { var d = 6 + (Lr - 8 * Math.abs(j)) * i / 26, o = j * 9 + (hs(i, j + 5) - 0.5) * 2; P.push([x + ca * d - sa * o, y + 4 + sa * d + ca * o]); } groove(P, k, j ? 1.9 : 2.8); }
    g.fillStyle = '#7c1018'; for (i = 0; i < 12; i++) { var d2 = Lr * hs(i, 21); if (d2 > Lr * k) continue; var o2 = (hs(i, 22) - 0.5) * 44; g.globalAlpha = fade * 0.75; g.beginPath(); g.ellipse(x + ca * d2 - sa * o2, y + 4 + sa * d2 + ca * o2, 1.2 + 2.4 * hs(i, 23), 0.8 + 1.3 * hs(i, 23), (p.a || 0) + hs(i, 24), 0, 7); g.fill(); } }
  g.globalAlpha = fade; if (!V.lite && hot > 0) B.embers(g, x + (p.ring ? 0 : ca * 40), y + 8 + (p.ring ? 0 : sa * 40), p.ring ? 96 : 30 + Math.abs(ca) * 80, 60, t, 9, '#ff9a3a', 13, hot); g.globalAlpha = 1; } });
// 돌진: 큰 전기톱 하나가 앞장서고 두 팔의 톱이 위아래로 벤다. 갈리는 불티가 뒤로 쏟아진다
X.kind('de_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = X.ease(u01(el / p.go)), a = 1 - u01((el - p.go) * 5), Lr = (p.len - 0.6) * 16 * q, i, t = V.calmN ? 0 : el, B = K.G, j = V.calmN ? 0 : sin(el * 130) * 0.9, sw = sin(el * 15); if (!B || a <= 0) return;
  frame(g, x, y - 4, p.a, function () { var fl = cos(p.a) < -0.1 ? -1 : 1; g.scale(1, fl); g.globalAlpha = a;
    if (p.chain) for (i = 0; i < (Lr + 20) / 7; i++) { var cx = i * 7 - 6, cy = 4 * sin(i * 0.6 - el * 16); g.fillStyle = '#120c0e'; g.beginPath(); g.ellipse(cx, cy, 5, i % 2 ? 2.2 : 3.5, 0, 0, 7); g.fill(); g.strokeStyle = i % 2 ? '#8e9aa6' : '#dfe7ee'; g.lineWidth = 1.7; g.beginPath(); g.ellipse(cx, cy, 3.5, i % 2 ? 0.9 : 2.1, 0, 0, 7); g.stroke(); }
    B.streak(g, Lr - 120 * q, 0, Lr + 30, 0, 13, '#ff6a1c', 0.45 * a); for (i = 0; i < 7; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.6; g.fillStyle = i % 2 ? '#ffb050' : '#fff0d0'; g.translate(0, (hs(i, 3) - 0.5) * 56); lens(g, Lr - 30 - (40 + 60 * hs(i, 5)) * q, Lr + 20 * hs(i, 8), 1.3); g.fill(); g.restore(); }
    at(g, Lr - 4, -13 + j, -0.5 * sw - 0.08, 1, function () { saw(g, 54, el); }); at(g, Lr - 4, 13 - j, 0.5 * sw + 0.08, 1, function () { saw(g, 54, el + 0.01); });
    at(g, Lr - 2, j, 0, 1, function () { saw(g, 84, el); }); g.globalAlpha = a;
    B.glow(g, Lr + 76, 0, 22, '#fff0c0', 0.8 * a); });
  var hx = x + cos(p.a) * (Lr + 60), hy = y - 4 + sin(p.a) * (Lr + 60); g.globalAlpha = a; if (!V.lite) dePlume(g, hx, hy, el, 46, 190, p.a + PI + (cos(p.a) < 0 ? 0.5 : -0.5), 1.7, p.go, 3); g.globalAlpha = 1; } });
// 팽이: 톱 다섯이 사슬 끝에서 돌고, 벤 자리마다 둥근 칼바람이 남는다
X.kind('de_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.1, 0.16), t = V.calmN ? 0.2 : el, i, B = K.G, r = 4 + 20 * (B ? B.out(el / 0.3) : 1); if (!B) return;
  B.glow(g, x, y - 4, 74, '#ff5a14', 0.45 * a); for (i = 0; i < 3; i++) B.slash(g, x, y - 4, t * 20 + i * 2.1, 62, (el * 3.4 + i * 0.33) % 1, i ? '#ffb040' : '#ff5a1c', { arc: 2.4, w: 0.26, sq: 0.84, stay: 0.3 });
  for (var gh = V.lite ? 0 : 1; gh >= 0; gh--) for (i = 0; i < 5; i++) at(g, x, y - 4, 0, [1, 0.86], function () { g.rotate(t * 19 - gh * 0.22 + i * PI * 2 / 5); g.globalAlpha = a * (gh ? 0.28 : 1); at(g, r - 12, 0, 0.12, 1, function () { saw(g, 62, el); }); });
  g.globalAlpha = a; dePlume(g, x, y - 4, el, V.lite ? 20 : 50, 230, -PI / 2, 5.6, p.dur, 11); g.globalAlpha = 1; } });
// 맞은 자리들 (한 조각이 모두 그린다): 톱니에 갈리는 불티와 어긋난 칼금
X.kind('de_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, P = p.pts, j; if (!B) return;
  for (j = 0; j < P.length; j++) { var px = P[j][0] * 16 + 8, py = P[j][1] * 16 - 2, an = p.i * 1.1 + j * 0.9 + 0.5, ca = cos(an) * 13, sa = sin(an) * 10;
    B.glow(g, px, py, 9 + 8 * f, DE.o, (1 - f) * 0.6); if (f < 0.7) { B.streak(g, px - ca, py - sa, px + ca, py + sa, 2.2, DE.o, 1 - f / 0.7); B.streak(g, px - ca, py - sa, px + ca, py + sa, 1, '#ffffff', 1 - f / 0.7); }
    if (!V.lite) B.sparks(g, px, py, f, j + p.i * 3, DE.y, { n: 7, r: 22, up: 0.9, len: 7 }); } } });
// 끝내기: 두 전기톱이 엇갈려 내려오며 ×자로 가르고, 갈린 자리에서 불티가 화면 위까지 솟아 비처럼 떨어진다
X.kind('de_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.3 : 1, hy = y - 6, q, i, a; if (!B) return;
  if (el < 0.62) { a = 1 - u01((el - 0.34) / 0.28); for (i = -1; i <= 1; i += 2) { q = B.out(u01(el / 0.2)); var an = PI / 2 - i * (1.35 - 1.05 * q), px = x + i * (46 - 74 * q) * S2, py = hy - 64 + 42 * q; if (p.big) continue; at(g, px, py, 0, [1, 1], function () { g.rotate(an); g.globalAlpha = a; saw(g, 78, el); }); }
    for (i = -1; i <= 1; i += 2) { q = u01(el / 0.5); var l = 54 * S2, c2 = cos(0.9) * i, s2 = sin(0.9); B.streak(g, x - c2 * l, hy - s2 * l, x + c2 * l, hy + s2 * l, 9 * (1 - q) + 1, '#ff5a14', a); B.streak(g, x + c2 * l * 0.9, hy + s2 * l * 0.9, x - c2 * l * 0.9, hy - s2 * l * 0.9, 4 * (1 - q) + 0.6, '#ffd060', a); } }
  if (el < 0.16) B.glow(g, x, hy, 54 * S2, '#ffffff', (1 - el / 0.16) * 0.8); B.glow(g, x, hy, 74 * S2, '#ff6a1c', 0.7 * (1 - u01(el / 0.9)));
  if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 5, (12 + 78 * B.out(q)) * S2, '#ffb040', (1 - q) * (1 - q), { w: 5 * (1 - q) + 0.6 }); }
  dePlume(g, x, y, el, V.lite ? 60 : 170, 340, -PI / 2, 1.15, 0.75, 5); dePlume(g, x, y, el, V.lite ? 20 : 50, 210, -PI / 2, 2.9, 0.5, 15);
  if (!V.lite && el < 1) { g.save(); g.fillStyle = DE.r; for (i = 0; i < 16; i++) { var b = el, v = 60 + 90 * hs(i, 2), z = -PI / 2 + (hs(i, 1) - 0.5) * 3, xx = x + cos(z) * v * b, yy = hy + sin(z) * v * b + 150 * b * b; if (yy > y + 14) continue; g.globalAlpha = 1 - b; g.beginPath(); g.ellipse(xx, yy, 2.5 * (1 - b * 0.5), 1.7, z, 0, 7); g.fill(); } g.restore(); B.debris(g, x, y + 2, el, 8, '#7a6048', { n: 9, r: 46 * S2, h: 30, s: 3 }); } } });
// 거꾸로 날아와 붙는 붉은 방울
X.kind('de_back', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var q = F(V, { tid: p.uid, x: p.ux, y: p.uy }), i; for (i = 0; i < 6; i++) { var u = X.ease(u01(f * 1.5 - i * 0.08)); if (u >= 1) continue; var bx = x + (q[0] - x) * u + 10 * sin(i * 2 + u * 3) * (1 - u), by = y - 6 + (q[1] - y) * u - 18 * sin(PI * u); g.globalAlpha = 0.95; ball(g, DE.k, bx, by, 2.8); ball(g, DE.r, bx, by, 2); ball(g, '#ff9a9a', bx - 0.6, by - 0.7, 0.8); } g.globalAlpha = 1; } });
both(function (big) { K.reg('denji', big, { motion: big ? '톱 사슬을 타고 날아 팽이처럼 돌기' : '끈을 당겨 톱날을 돋우고 달려들기',
  cast: function (c) { open(c).dim(c.Z + 1.8).castPose(DE.o).pose('shake', c.T[0] - 0.15, 3).sfx('tap'); var go = c.T[2] - c.T[0] + 0.24;
    c.fx('de_rev', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: c.s, dur: c.T[0] + 0.1 })); if (!c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '부릉!', s: c.s, c: [DE.k, '#fff2dc', DE.k], d: 0.2, dur: 0.7 });
    c.at(0.22, function () { c.sfx('charge'); if (K.G) K.G.buzz(c, [12, 20, 12, 20, 12, 20, 30]); c.burst(c.ux, c.uy - 0.3, ['#8a8a8a', '#5a5a5a'], 6, { spd: 20, up: 30, life: 0.6 }); });
    c.at(c.T[0] - 0.24, function () { c.fx('de_scar', { x: c.o[0], y: c.o[1], a: c.a0, len: 5, go: go, dur: go + 4.2 }); c.fx('de_run', { x: c.o[0], y: c.o[1], a: c.a0, len: 5, go: go, chain: big, lean: c.lite, dur: go + 0.21 }); c.sfx('swoosh'); });
    if (big) c.at(c.Z - 0.4, function () { c.fx('de_scar', { x: c.cx, y: c.cy, ring: 1, go: 0.5, dur: 4.6 }); c.fx('de_spin', { x: c.cx, y: c.cy, dur: 0.72 }); c.wash('#701008', 0.3, 0.9); c.sfx('charge'); if (K.G) K.G.buzz(c, [10, 30, 10, 30, 10, 30, 10]); }); },
  beat: function (c, i, L) { c.boom(L ? 'slash' : 'sword').shake(L ? (big ? 0.45 : 0.34) : 0.2).stop(L ? 0.07 : 0.02); chips(c, [DE.y, DE.o, DE.s], 5); var T = tpts(c);
    if (L) { c.fx('de_fin', { x: c.cx, y: c.cy, a: c.a0, big: big, dur: 2.2 }); c.flash('#ffffff', 0.1).wash('#8a1a08', 0.34, 1).boom('quakeHit').light(c.cx, c.cy, 44, DE.o, 0.75, 0.4); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } else if (K.G) K.G.buzz(c, 26);
    if (T.length) c.fx('de_cut', { x: c.cx, y: c.cy, pts: T, i: i, dur: 0.4 });
    T.slice(0, L ? 3 : 2).forEach(function (q) { c.fx('de_back', { x: q[0], y: q[1], uid: c.u.id, ux: c.ux, uy: c.uy, dur: 0.55 }); }); } }); });

// ───────── 아키 ─────────
var AK = { o: '#ff9a3a', d: '#8a3c10', w: '#fff6e4', k: '#1c1626', y: '#ffe07a', l: '#ffc27a' };
X.kind('aky_hand', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.15, 0.2) * 0.62, op = 0.1 + 0.25 * Math.abs(sin(el * 8)); at(g, x, y + 6, 0, [p.s * 1.7, 0.9], function () { g.globalAlpha = a; g.fillStyle = AK.k; poly(g, [-30, 12, -22, -4, -12, -8, -15, -26, -7, -11, -1, -10, 1, -28, 6, -9, 14, -6]); at(g, 10, -4, -op, 1, function () { poly(g, [-8, -4, 22, -2, 24, 0, -6, 3]); }); at(g, 10, 0, op, 1, function () { poly(g, [-10, 0, 20, 1, 21, 3, -10, 8]); }); poly(g, [-30, 12, -10, 10, 4, 6, 4, -7, -16, -6]); }); g.globalAlpha = 1; } });
// 구름을 뚫고 내려온 산만 한 여우 머리. o = 입 벌림
function fox(g, o) {
  g.fillStyle = AK.d; poly(g, [-40, -30, -36, -66, -14, -46, 14, -46, 36, -66, 40, -30, 47, -8, 34, 8, 14, 20, -14, 20, -34, 8, -47, -8]); g.fillStyle = AK.o; poly(g, [-37, -30, -33.6, -60, -14, -43, 14, -43, 33.6, -60, 37, -30, 43, -8, 31, 6, 12, 17, -12, 17, -31, 6, -43, -8]);
  g.fillStyle = AK.k; poly(g, [-31, -38, -31, -53, -19, -42]); poly(g, [31, -38, 31, -53, 19, -42]); g.fillStyle = AK.l; poly(g, [0, -42, 9, -20, 0, 4, -9, -20]); g.fillStyle = AK.w; poly(g, [-43, -8, -26, -14, -12, 2, -9, 17, -31, 6]); poly(g, [43, -8, 26, -14, 12, 2, 9, 17, 31, 6]);
  [-1, 1].forEach(function (s) { at(g, 0, 0, 0, [s, 1], function () { g.fillStyle = AK.k; poly(g, [9, -13, 26, -23, 25, -14, 14, -8]); g.fillStyle = AK.y; poly(g, [12.6, -12.6, 23.4, -19, 22.6, -14, 15, -10]); g.fillStyle = AK.k; poly(g, [17, -15, 19, -16, 18.4, -11.6, 17, -11.4]); }); });
  at(g, 0, 12, 0, 1, function () { g.fillStyle = AK.d; poly(g, [-17, -8, 17, -8, 19, 9, 0, 14, -19, 9]); g.fillStyle = AK.w; poly(g, [-15, -7, 15, -7, 17, 7, 0, 11, -17, 7]); ball(g, AK.k, 0, 2, 5.6, 4); if (o > 0.05) { g.fillStyle = AK.k; poly(g, [-17, 9, 0, 13, 17, 9, 14, 13 + 27 * o, 0, 18 + 30 * o, -14, 13 + 27 * o]); g.fillStyle = '#d84a5a'; poly(g, [-7, 14 + 14 * o, 7, 14 + 14 * o, 5, 16 + 25 * o, -5, 16 + 25 * o]); } g.fillStyle = AK.w; [-13, -5, 5, 13].forEach(function (d) { poly(g, [d - 3, 9.4 + (Math.abs(d) < 6 ? 2 : 0), d + 3, 9.4 + (Math.abs(d) < 6 ? 2 : 0), d, 19]); }); if (o > 0.05) { g.fillStyle = AK.d; poly(g, [-15, 11 + 27 * o, 0, 15 + 30 * o, 15, 11 + 27 * o, 11, 21 + 28 * o, 0, 26 + 30 * o, -11, 21 + 28 * o]); g.fillStyle = AK.w; [-9, 9].forEach(function (d) { poly(g, [d - 2.6, 14 + 27 * o, d + 2.6, 14 + 27 * o, d, 6 + 27 * o]); }); } });
}
X.kind('aky_fox', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, T = p.at, i, b = el - T[0], up = u01((el - T[T.length - 1] - 0.05) * 3), q0 = u01(el / T[0]), y = q[1] - 30 - 120 * (1 - q0 * q0) - 130 * up * up, o = b < -0.03 ? 1 : max(0, 1 - (b + 0.03) * 14) * 0.9 + 0.12, sh = 0; for (i = 1; i < T.length - 1; i++) { var d = el - T[i] + 0.1; if (d > 0 && d < 0.26) sh = (i % 2 ? 1 : -1) * sin(d / 0.26 * PI); } if (up > 0) o = 0.6; at(g, q[0] + sh * 13, y, sh * 0.26, p.sc || 1, function () { g.globalAlpha = 1 - up * 0.5; fox(g, o); g.globalAlpha = 0.96 * (1 - up * 0.5); for (i = 0; i < 9; i++) { ball(g, '#e8ecf6', -52 + i * 13, -58 - 7 * hs(i, 3), 13 + 4 * hs(i, 5), 10); } for (i = 0; i < 8; i++) ball(g, AK.w, -46 + i * 13, -65 - 5 * hs(i, 7), 11, 8); }); g.globalAlpha = 1; } });
X.kind('aky_paw', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), up = u01((el - p.dur + 0.3) * 3.4), Y = y - 110 * (1 - q * q * q) - 100 * up * up; at(g, x, Y + 2, 0, 1, function () { g.globalAlpha = 1 - up; col(g, AK.d, [-14, -100, 14, -100, 18, -12, 25, 2, 18, 12, -18, 12, -25, 2, -18, -12]); col(g, AK.o, [-12, -100, 12, -100, 15, -12, 21.6, 1, 16, 9.6, -16, 9.6, -21.6, 1, -15, -12]); col(g, AK.k, [-14, -30, 14, -30, 15.4, -12, 21.6, 1, 16, 9.6, -16, 9.6, -21.6, 1, -15.4, -12]); g.fillStyle = AK.w; [-14, -5, 5, 14].forEach(function (d) { poly(g, [d - 2.6, 6, d + 2.6, 6, d, 16]); }); }); g.globalAlpha = 1; } });
X.kind('aky_eye', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.2), o = X.ease(u01(el * 5)), i; at(g, q[0], q[1] - 33, 0, 1, function () { g.globalAlpha = a; g.fillStyle = AK.k; g.beginPath(); g.moveTo(-19, 0); g.quadraticCurveTo(0, -17 * o, 19, 0); g.quadraticCurveTo(0, 17 * o, -19, 0); g.fill(); g.fillStyle = AK.w; g.beginPath(); g.moveTo(-16, 0); g.quadraticCurveTo(0, -13.6 * o, 16, 0); g.quadraticCurveTo(0, 13.6 * o, -16, 0); g.fill(); ball(g, AK.d, 0, 0, 6.6, 6.6 * o); ball(g, AK.y, 0, 0, 5.4, 5.4 * o); ball(g, AK.k, 0, 0, 2.2, 2.2 * o); g.fillStyle = AK.y; for (i = 0; i < 7; i++) at(g, 0, 0, -PI + i * PI / 6, 1, function () { g.fillRect(19, -0.7, 6 + 5 * sin(el * 8 + i), 1.4); }); }); g.globalAlpha = 1; } });
// 겹쳐 보이는 앞일: 적의 흐릿한 모습이 먼저 움직인다
X.kind('aky_miss', { L: 0, draw: function (g, p, f, time, V) { var q = F(V, p), S = Q.shade(V, p.tid, AK.y, V.vu[p.tid] && V.vu[p.tid].u.face < 0), t = V.calmN ? 0.6 : (time * 0.9) % 1; if (!S) return; g.globalAlpha = 0.42 * sin(PI * t) * env(f * p.dur, p.dur, 0.2, 0.3); var w = S.w; g.drawImage(S.cv, q[0] - w / 2 - 7 * t, q[1] + 8 - w, w, w); g.globalAlpha = 1; } });
X.kind('aky_slip_go', { L: 1, draw: function (g, p, f, time, V, x, y) { g.globalAlpha = 1 - f; g.fillStyle = AK.y; ring(g, x, y - 3, 8 + 13 * f, 10 + 13 * f, 1.8); g.fillStyle = AK.w; at(g, x + 14 * f, y - 5, -0.5, 1, function () { lens(g, -18, 18, 2); g.fill(); }); g.globalAlpha = 1; } });
// 8.9.32 잔손질: 이 파일의 영웅들이 함께 쓰는 바닥과 여운 조각 (붓은 K.G).
//   f1e_field: 범위에 깔리는 어두운 바닥과 빛, 테, 떠오르는 가루. p: r 반지름(px) · c 빛깔 · hit 끝나는 때(초) · sq 납작함
//   f1e_after: 그을린 바닥과 금, 퍼지는 고리, 튀는 불티와 돌, 천천히 걷히는 먼지. p: c · w · dc 먼지 빛깔 셋 · big · bd 큰 먼지 · quiet 섬광 없이 · nocrack 금 없이
X.kind('f1e_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.9) / 0.9), k, t = V.calmN ? 0 : time, R = p.r, sq = p.sq || 0.66, end = p.hit != null ? el - p.hit : -1; if (!B) return; k = B.out(el / 0.35);
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 3, R * 1.5 * k, '#08060c', 0.5, sq); B.glow(g, x, y + 3, R * 1.15 * k, p.c, 0.2 + 0.05 * Math.sin(t * 4), sq);
  if (end < 0) B.ring(g, x, y + 3, R * k, p.c, 0.55, { w: 1.3, sq: sq });
  if (!V.lite) B.embers(g, x, y + R * 0.4, R * 2, R * 0.9, t * 0.8, 13, p.c, 10, end < 0 ? 0.85 : 1 - u01(end / 1.5));
  g.restore(); } });
X.kind('f1e_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.35 : 1, q, fade = 1 - u01((el - p.dur + 0.8) / 0.8); if (!B) return;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, 50 * S2, '#0a0608', 0.5, 0.5); if (!p.nocrack) B.crack(g, x, y, (20 + 18 * B.out(el * 3)) * S2, 6, 0.9, el < 1.3 ? p.c : null); g.restore();
  q = u01(el / (p.dur - 0.1)); B.dust(g, x, y + 4, q, 23, 0.55 * (1 - Math.pow(q, 2.2)), !!p.bd, p.dc);
  if (!p.quiet && el < 0.14) B.glow(g, x, y - 8, 56 * S2, '#ffffff', (1 - el / 0.14) * 0.45);
  if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 4, (10 + 66 * B.out(q)) * S2, p.w || '#ffffff', (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) B.ring(g, x, y + 4, (8 + 48 * B.out((el - 0.08) / 0.62)) * S2, p.c, (1 - q) * 0.75, { w: 2 }); }
  if (!V.lite) { if (el < 0.9) { B.sparks(g, x, y - 8, el / 0.9, 5, p.w || p.c, { n: 14, r: 48 * S2, up: 0.8, len: 8 }); if (!p.nocrack) B.debris(g, x, y + 2, el / 0.9, 8, '#6a5c50', { n: 9, r: 38 * S2, h: 26, s: 2.8 }); } B.embers(g, x, y + 8, 60 * S2, 44, time, 7, p.c, 8, 1 - u01(el / 1.6)); } } });
both(function (big) { K.reg('aki', big, { motion: big ? '앞일을 보고 앞발로 먼저 누르기' : '손 그림자로 큰 여우 머리 부르기',
  cast: function (c) { open(c).dim(c.Z + 1.2).castPose(AK.o).sfx('runeTick'); var q = tgt(c); c.fx('f1e_field', { x: q.x, y: q.y, r: 34, c: AK.o, hit: c.Z, dur: c.Z + 1.7 }); var  s = q.x < c.ux ? -1 : 1, T = big ? c.T.slice(1) : c.T, t0 = big ? c.T[0] : 0; c.fx('aky_hand', { x: q.x - s * 0.3, y: q.y + 0.2, s: s, dur: c.T[0] + 0.1 }); if (big) { c.fx('aky_eye', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.T[0] + 0.25 })); c.at(c.T[0] - 0.2, function () { c.fx('aky_paw', { x: q.x, y: q.y, hit: 0.2, dur: c.T[1] - c.T[0] + 0.1 }); }); } var st = T[0] - 0.36; c.at(st, function () { c.sfx('swoosh'); c.fx('aky_fox', on(q, { at: T.map(function (t) { return t - st; }), sc: big ? 1.06 : 0.92, dur: c.Z - st + 0.42 })); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 var bite = i === (big ? 1 : 0), q = tgt(c); if (big && !i) { c.boom('slam').shake(0.3).stop(0.05); c.fx('crack', { x: q.x, y: q.y + 0.4, r: 30, n: 8, c: AK.o, dur: 1.2 }); return; } c.boom(bite ? 'close' : L ? 'slam' : 'hit').shake(bite ? 0.4 : L ? 0.3 : 0.18).stop(bite ? 0.08 : 0.02); chips(c, [AK.o, AK.w, AK.y], bite ? 8 : 3); c.light(q.x, q.y, bite ? 56 : 34, AK.o, 0.7, 0.3); if (bite) c.flash(AK.w, 0.06); if (L) { c.fx('f1e_after', { x: q.x, y: q.y, c: AK.o, w: AK.w, big: big, dur: 2 }); c.boom('quakeHit'); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } } }); });

// ───────── 마키마 ─────────
var MK = { y: '#ffd890', r: '#c83a4a', d: '#4a1420', w: '#fff6ea', p: '#e8a07a' };
// 8.9.32 잔손질 (붓은 K.G): 빛나는 목줄과 고리, 어둠 속에 번지는 눈동자, 세 겹으로 칠한 손, 줄이 끊기는 순간의 조각, 눌러 찍는 무게의 기둥과 갈라진 구덩이
X.kind('mk_leash', { L: 1, ink: true, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'mk_leash'), q = F(V, p), w = st && V.vu[st.by], el = f * p.dur, a = env(el, p.dur, 0.12, 0.15), i, P = [], t = V.calmN ? 0 : el, B = K.G; if (!w) return; var x0 = w.x * 16 + 14, y0 = w.y * 16 + 3;
  for (i = 0; i <= 12; i++) { var v = i / 12; P.push([x0 + (q[0] - x0) * v, y0 + (q[1] - 5 - y0) * v + 9 * sin(PI * v) * (0.6 + 0.4 * cos(t * 9))]); }
  g.save(); g.globalAlpha *= a;
  if (B) { for (i = 2; i <= 12; i += 2) B.glow(g, P[i][0], P[i][1], 7, MK.y, 0.35); B.pool(g, q[0], q[1] + 4, 16 + 2 * sin(t * 7), MK.r, 0.45); }
  g.fillStyle = MK.d; band(g, P, function () { return 2.1; }); g.fillStyle = MK.y; band(g, P, function () { return 1.1; }); g.fillStyle = '#fff6d0'; band(g, P, function () { return 0.35; });
  g.fillStyle = MK.d; ring(g, q[0], q[1] - 4, 8, 4, 2.8); g.fillStyle = MK.y; ring(g, q[0], q[1] - 4, 7.4, 3.5, 1.5); g.fillStyle = '#fff6d0'; ring(g, q[0], q[1] - 4.5, 7.2, 3.3, 0.5); ball(g, MK.d, q[0], q[1] - 0.6, 2.6); ball(g, MK.y, q[0], q[1] - 0.6, 1.8); ball(g, '#fff6d0', q[0] - 0.5, q[1] - 1.1, 0.7);
  if (B && !V.lite) B.embers(g, q[0], q[1] + 2, 18, 26, t, 3, MK.y, 5, 0.9);
  g.restore(); } });
// 8.9.36 큰 눈동자 한 쌍(mk_eyes)은 거뒀다. 발밑에 겹겹의 금빛 고리가 번지고, 위에서 가는 사슬 넷이 내려와 목에 걸려 팽팽해진다. 끊길 때까지 잡고 있다
X.kind('mk_bind', { L: 1, ink: true, draw: function (g, p, f, time, V) { var q = F(V, p), B = K.G, el = f * p.dur, a = env(el, p.dur, 0.1, 0.12), t = V.calmN ? 0 : time, i, j, x = q[0], y = q[1], drop = out(el / 0.32), taut = u01((el - 0.32) / 0.12); if (!B) return;
  g.save(); g.globalAlpha *= a; B.soft(g, x, y + 5, 34, '#14060c', 0.5, 0.55);
  for (i = 0; i < 4; i++) { var rq = (t * 0.45 + i / 4) % 1; B.ring(g, x, y + 5, 6 + 30 * rq, i % 2 ? MK.r : MK.y, (1 - rq) * 0.75, { w: 1.3, sq: 0.55, core: false }); } B.ring(g, x, y + 5, 30, MK.y, 0.5, { w: 1, sq: 0.55 });
  for (i = 0; i < 4; i++) { var sx = x + (i - 1.5) * 34 + (i % 2 ? 8 : -8), sy = y - 120, ex = x + (i - 1.5) * 3, ey = y - 6, n = 24, sag = (1 - taut) * 10 + 1.5 * sin(t * 6 + i);
    for (j = 0; j <= n * drop; j++) { var v = j / n, lx = sx + (ex - sx) * v + sag * sin(PI * v) * (i % 2 ? 1 : -1), ly = sy + (ey - sy) * v, ang = Math.atan2(ey - sy, ex - sx) + (j % 2 ? 0 : PI / 2); g.save(); g.translate(lx, ly); g.rotate(ang); g.globalAlpha = a * (0.5 + 0.5 * v); g.fillStyle = MK.d; ring(g, 0, 0, 3.4, 1.9, 1.5); g.fillStyle = j % 2 ? MK.y : '#fff0c0'; ring(g, 0, 0, 3, 1.5, 0.8); g.restore(); }
    if (drop >= 1 && i % 2 === 0) B.glow(g, ex, ey, 7, MK.y, 0.5 * a * (0.6 + 0.4 * sin(t * 9 + i))); }
  if (taut > 0 && taut < 1) B.flare(g, x, y - 6, 12 * (1 - taut) + 4, MK.y, 1 - taut, 0.4);
  g.restore(); g.globalAlpha = 1; } });
// 끊긴 목걸이 고리가 떨어져 두어 번 튀고 누워 반짝이다 스러진다 (바닥)
X.kind('mk_drop', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.6) / 0.6), v = u01(el / 0.7), h = 18 * Math.abs(cos(v * PI * 2.5)) * (1 - v), rx = x + 14 * v * p.s, ry = y + 6 - h, tilt = (1 - v) * sin(el * 18) * 0.7, gl = (el * 0.9) % 1; if (!B) return;
  g.save(); g.globalAlpha *= fade; B.shadow(g, rx, y + 5, 7, 0.35); g.translate(rx, ry); g.rotate(tilt); g.fillStyle = MK.d; ring(g, 0, 0, 8, 4 + 3 * (1 - v), 2.8); g.fillStyle = MK.y; ring(g, 0, 0, 7.4, 3.5 + 3 * (1 - v), 1.5); g.fillStyle = '#fff6d0'; ring(g, 0, -0.5, 7.2, 3.3 + 3 * (1 - v), 0.5); g.restore();
  if (v >= 1 && gl < 0.2) B.flare(g, rx - 5, ry - 2, 4 + 6 * sin(PI * gl / 0.2), MK.w, fade * sin(PI * gl / 0.2), 0.3); if (!V.lite) B.embers(g, rx, y + 6, 26, 22, -time * 0.4, 4, MK.y, 5, fade * 0.8); } });
function pointer(g) { var i;
  [['#2a0c14', 1.3], ['#f6e2d2', 0]].forEach(function (C) { var o = C[1]; g.fillStyle = C[0]; poly(g, [-22, -5 - o, -4, -6 - o, 1, -4 - o, 21 + o, -3.4 - o, 22 + o, -0.6 + o, 2, 0.6 + o, 1, 7 + o, -8, 8 + o, -22, 6 + o]); band(g, [[-4, -5], [-1, -13], [1, -14]], function (v) { return 2.2 - 0.6 * v + o; }); });
  g.fillStyle = '#d8a890'; poly(g, [-22, 3, -8, 4.6, 1, 4, 2, 0.6, 21, -0.8, 22, -0.6, 2, 0.6, 1, 7, -8, 8, -22, 6]);      // 아랫면의 그늘
  g.fillStyle = '#ffffff'; poly(g, [-20, -4.2, -4, -5.2, 1, -3.2, 20, -2.8, 20, -2.2, 1, -2.4, -4, -4.2, -20, -3.4]);      // 윗면의 빛
  g.fillStyle = MK.p; for (i = 0; i < 3; i++) g.fillRect(-7, 1.4 + i * 2.1, 7, 0.7);
  g.fillStyle = '#0c0e14'; g.fillRect(-42, -7.4, 23, 15.6); g.fillStyle = '#20242c'; g.fillRect(-42, -6.4, 22, 13.6); g.fillStyle = '#3a404c'; g.fillRect(-42, -6.4, 22, 3.4); g.fillStyle = '#ffffff'; g.fillRect(-21.4, -6, 2.6, 12.8); g.fillStyle = '#c8ccd8'; g.fillRect(-21.4, 2.4, 2.6, 4.4); }
X.kind('mk_point', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, k = p.hit != null ? max(0, 1 - Math.abs(el - p.hit) * 8) : 0, a = env(el, p.dur, 0.1, 0.2), B = K.G;
  frame(g, x, y - 13, p.a, function () { if (B) B.glow(g, 30, 0, 26, MK.r, 0.3 * a); at(g, 25 - 7 * k, 0, -0.35 * k, [1.05, cos(p.a) < -0.1 ? -1.05 : 1.05], function () { g.globalAlpha = a; pointer(g); g.globalAlpha = 1; if (B) { B.orb(g, 24, -2, 1.6 + 1.2 * sin(time * 9), MK.y, 0.7 * a); if (k > 0.1) B.flare(g, 27, -2, 18 * k, MK.y, k, 0.4); } }); });
  g.globalAlpha = 1; } });
X.kind('mk_strike_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, i; if (!B) return; for (i = 0; i < 3; i++) { var an = 0.9 + i * 0.5, c0 = cos(an) * (15 + 7 * f), s0 = sin(an) * (15 + 7 * f); B.streak(g, x - c0, y - 5 - s0, x + c0, y - 5 + s0, 2.2, MK.r, 1 - f); } B.flare(g, x, y - 5, 13 * (1 - f) + 3, MK.w, 1 - f, 0.5); if (!V.lite) B.sparks(g, x, y - 5, f, 3, MK.y, { n: 6, r: 18, up: 0.5, len: 5 }); } });
// 줄이 끊긴다: 금빛 고리 조각이 흩어지고 붉은 금이 간다. 금빛 가루가 천천히 가라앉는다
X.kind('mk_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, hy = y - 6, i, q; if (!B) return;
  if (el < 0.5) B.hit(g, x, hy, 24, el / 0.5, MK.y, 2);
  if (el < 0.6) { q = el / 0.6; B.ring(g, x, y + 4, 8 + 44 * B.out(q), MK.r, (1 - q) * (1 - q), { w: 2.6 * (1 - q) + 0.5 }); for (i = 0; i < 2; i++) B.streak(g, x - (18 + 10 * q) * (i ? 1 : -1), hy - 12, x + (18 + 10 * q) * (i ? 1 : -1), hy + 12, 2.4, i ? MK.w : MK.r, 1 - q); }
  if (el < 0.9) for (i = 0; i < (V.lite ? 4 : 9); i++) { q = el / 0.9; var an = hs(i, 3) * PI * 2, d = (14 + 26 * hs(i, 4)) * B.out(q), lx = x + cos(an) * d, ly = hy + sin(an) * d * 0.6 - 26 * q * (1 - q) * 4 * hs(i, 5) + 10 * q * q; g.save(); g.globalAlpha *= 1 - q * q; g.translate(lx, ly); g.rotate(q * 9 + i); g.fillStyle = MK.d; ring(g, 0, 0, 3.4, 2.2, 1.6); g.fillStyle = MK.y; ring(g, 0, 0, 3, 1.9, 0.9); g.restore(); }      // 흩어지는 고리 조각
  q = u01(el / p.dur); if (!V.lite) B.embers(g, x, y + 8, 50, 44, -time * 0.5, 6, MK.y, 10, sin(PI * q)); } });
// 보이지 않는 무게: 위에서 눌러 오는 공기의 기둥, 동그랗게 찍힌 구덩이와 갈라진 땅, 천천히 걷히는 먼지
X.kind('mk_press', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), b = el - p.hit, a = 1 - u01((el - p.dur + 0.6) * 1.7), i, R = 27, B = K.G;
  if (b < 0) { if (B) { B.soft(g, x, y + 6, R * 1.5, '#0a0406', 0.5 * q, 0.6); B.ring(g, x, y + 6, R * (1.6 - 0.6 * q), MK.r, 0.7 * q, { w: 1.4 + q }); g.save(); g.globalAlpha *= 0.35 * q; B.pillar(g, x, y + 6, R * 0.9, 120, '#ffffff', 1); g.restore(); }
    for (i = 0; i < 5; i++) { var h = (1 - q) * 100 + i * 13 * (1 - q); if (B) B.ring(g, x, y + 5 - h, R * 0.8, MK.w, 0.6 * q, { w: 1.5, sq: 0.52 }); } g.globalAlpha = 1; return; }
  g.save(); g.globalAlpha *= a;
  if (B) B.soft(g, x, y + 7, R * 1.8, '#0a0604', 0.55, 0.6);
  ball(g, '#1a1008', x, y + 6, R + 1.5, R * 0.6 + 1.2); ball(g, '#2c1c10', x, y + 6, R, R * 0.6); ball(g, '#5a3e24', x, y + 9, R - 4, R * 0.6 - 4); ball(g, '#3a2614', x, y + 10, R - 13, R * 0.6 - 10); ball(g, '#1a1008', x, y + 11, R - 19, R * 0.6 - 13);
  g.fillStyle = '#a88458'; ring(g, x, y + 6, R + 3, R * 0.6 + 2, 3); g.fillStyle = '#d8bc8c'; ring(g, x, y + 5, R + 3.4, R * 0.6 + 2.2, 0.9);
  for (i = 0; i < 14; i++) { var z = i / 14 * PI * 2; at(g, x + cos(z) * (R + 7), y + 6 + sin(z) * (R * 0.6 + 5), z, 1, function () { g.fillStyle = '#2a1a0c'; g.fillRect(0, -1.2, 9 + 10 * hs(i, 3), 2.4); g.fillStyle = '#6a4c2c'; g.fillRect(0, -0.5, 7 + 8 * hs(i, 3), 1); }); }
  if (B) { if (b < 0.7) { B.ring(g, x, y + 6, R + 50 * B.out(b / 0.7), MK.w, (1 - b / 0.7) * (1 - b / 0.7), { w: 3.4 * (1 - b / 0.7) + 0.5 }); if (!V.lite) B.debris(g, x, y + 4, b / 0.7, 6, '#7a5c38', { n: 10, r: 44, h: 26, s: 2.8 }); }
    for (i = 0; i < 3; i++) { var bq = u01((b - 0.2 - i * 0.28) / 0.9); if (bq > 0 && bq < 1) B.ring(g, x, y + 6, (R - 4) * (1 - 0.5 * bq), MK.r, (1 - bq) * 0.5, { w: 1.2, sq: 0.6, core: false }); }      // 무게가 가시며 안으로 조여드는 고리
    B.glow(g, x, y + 8, R, MK.r, 0.3 * (1 - u01(b / 1.2)), 0.6); }
  g.restore(); } });
both(function (big) { K.reg('makima', big, { motion: big ? '손가락 끝으로 눌러 찍기' : '목줄을 걸어 제 편을 치게 하기',
  cast: function (c) { open(c).dim(c.Z + 1.8).castPose(MK.r).sfx('holy'); var q = tgt(c); c.q0 = q; c.wash('#4a1420', 0.16, c.Z); c.fx('mk_bind', on(q.id != null ? { id: q.id, x: q.x, y: q.y } : { x: q.x, y: q.y }, { dur: c.Z + 0.08 })); c.at(0.34, function (c2) { c2.sfx('runeTick').shake(0.1); }); c.ring(q.x, q.y + 0.3, 30, MK.r, { dur: 0.5, inv: true }); if (K.G) K.G.buzz(c, [16, 40, 16]);
    c.at(c.T[0], function () { c.fx('mk_point', { x: c.ux, y: c.uy, a: c.a0, hit: c.Z - c.T[0], dur: c.Z - c.T[0] + 0.3 }); }); if (big) c.at(c.Z - 0.5, function () { c.sfx('runeTick'); var z = q.id != null && c.pos(q.id) || [q.x, q.y]; c.fx('mk_press', { x: z[0], y: z[1], hit: 0.5, dur: 2.8 }); if (K.G) K.G.buzz(c, [10, 50, 10, 50, 10]); }); },
  beat: function (c, i, L) { var q = tgt(c); if (!L) { c.boom('guard').shake(0.14).stop(0.04); c.ring(q.x, q.y, 18, MK.y, { dur: 0.35 }); c.light(q.x, q.y, 28, MK.y, 0.5, 0.3); if (K.G) K.G.buzz(c, 24); return; }
    if (big) { c.boom('quakeHit').shake(0.5).stop(0.1); c.flash(MK.w, 0.06); if (!c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '빵.', s: c.s, c: [MK.d, MK.w, MK.d], dur: 0.9 }); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.16); }); } else { c.boom('sword').shake(0.3).stop(0.06); }
    c.fx('mk_snap', { x: q.x, y: q.y, dur: big ? 1.6 : 1.9 }); if (!big) c.fx('mk_drop', { x: q.x, y: q.y, s: c.s || 1, dur: 2.2 }); if (K.G) K.G.buzz(c, big ? [90, 40, 160] : [60, 40, 110]);
    chips(c, [MK.y, MK.r, MK.w], 6); c.fx('impact', { x: q.x, y: q.y - 0.2, r: big ? 34 : 22, n: 12, k: 'slash', c: MK.y, dur: 0.4 }); } }); });

// ───────── 엘사 ─────────
var EL = { b: '#a8ecff', d: '#2c6a9a', w: '#ffffff', m: '#6ab4e0', g: '#8affc8' };
function flake(g, r, w) { for (var i = 0; i < 6; i++) at(g, 0, 0, i * PI / 3, 1, function () { g.fillRect(0, -w / 2, r, w); at(g, r * 0.55, 0, 0.9, 1, function () { g.fillRect(0, -w / 2, r * 0.36, w); }); at(g, r * 0.55, 0, -0.9, 1, function () { g.fillRect(0, -w / 2, r * 0.36, w); }); }); }
// 바람에 날아가는 장갑 한 짝과 그 뒤를 따르는 눈꽃
function elGlove() { return bake('el_glove', 34, 44, function (q) { var i; q.lineCap = 'round'; function fing(c, w, o) { q.strokeStyle = c; q.lineWidth = w; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(9 + i * 4.4 + o, 22); q.quadraticCurveTo(8 + i * 5 + o, 14, 6.5 + i * 6 + o, 8 - (i === 1 || i === 2 ? 3 : 0)); q.stroke(); } q.beginPath(); q.moveTo(23 + o, 27); q.quadraticCurveTo(28 + o, 24, 31 + o * 0.5, 19); q.stroke(); }
  fing('#1c4f80', 6.4, 0); q.fillStyle = '#1c4f80'; q.beginPath(); q.moveTo(5, 20); q.lineTo(27, 20); q.lineTo(25, 43); q.lineTo(8, 43); q.fill(); fing('#8fd2f0', 4.4, 0); q.fillStyle = grad(q, 6, 0, 26, 0, [0, '#d8f4ff', 0.45, '#8fd2f0', 1, '#4a9ccc']); q.beginPath(); q.moveTo(6.4, 20); q.lineTo(25.6, 20); q.lineTo(23.8, 41.6); q.lineTo(9.2, 41.6); q.fill(); fing('#e4f8ff', 1.5, -0.9); q.fillStyle = '#f4fdff'; q.fillRect(8.4, 33, 16, 2.2); q.fillRect(8.8, 38, 15.4, 1.4); }); }
X.kind('el_glove', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var u = f, i; function P(u) { return [x + p.s * 100 * u, y - 16 - 62 * u + 13 * sin(u * 9)]; } for (i = 0; i < 9; i++) { var v = u - i * 0.045 - 0.04; if (v <= 0) continue; var q = P(v), w = 13 - i; at(g, q[0] + 5 * sin(i * 2), q[1] + 5 * cos(i * 3), v * 7 + i, 1, function () { g.globalAlpha = (1 - u) * (1 - i / 10); stamp(g, elCrystal(), -w / 2, -w / 2, w, w); }); } q = P(u); if (K.G) K.G.glow(g, q[0], q[1], 22, EL.b, 0.6 * (1 - u)); at(g, q[0], q[1], u * 5.5 - 0.4, [p.s, 1], function () { g.globalAlpha = 1 - u01((u - 0.7) * 3.3); stamp(g, elGlove(), -12, -15, 24, 31); }); g.globalAlpha = 1; } });
// 8.9.48 에 다시 그렸다: 커다란 눈꽃 무늬가 땅에 피고, 그 뒤로 얼음 성이 밑동부터 자라 오른다 (유닛의 뒤에 서서 적을 가리지 않는다). 각성은 하늘에 빛의 커튼이 걸리고 문이 열리며 빛이 쏟아진다
// 잔가지까지 깎은 눈꽃 (120×120)
function elCrystal() { return bake('el_crystal', 120, 120, function (q) { var i, k, s, pass; q.translate(60, 60); q.lineCap = 'round'; for (pass = 0; pass < 3; pass++) { q.strokeStyle = ['#1f6fb080', '#9be4ff', '#ffffff'][pass]; var m = [3.6, 1.9, 0.8][pass]; for (i = 0; i < 6; i++) { q.save(); q.rotate(i * PI / 3); q.lineWidth = m * 1.5; q.beginPath(); q.moveTo(0, 0); q.lineTo(54, 0); q.stroke(); q.lineWidth = m; for (k = 0; k < 4; k++) for (s = -1; s <= 1; s += 2) { var x = 16 + k * 10, l = [13, 17, 12, 7][k]; q.beginPath(); q.moveTo(x, 0); q.lineTo(x + l * 0.6, s * l * 0.85); q.stroke(); if (k < 3) { q.beginPath(); q.moveTo(x + l * 0.33, s * l * 0.47); q.lineTo(x + l * 0.75, s * l * 0.42); q.stroke(); } } q.beginPath(); q.moveTo(13, -7.5); q.lineTo(15, 0); q.lineTo(13, 7.5); q.stroke(); q.fillStyle = q.strokeStyle; q.beginPath(); q.moveTo(50, 0); q.lineTo(54, -3 * m / 1.2); q.lineTo(59, 0); q.lineTo(54, 3 * m / 1.2); q.fill(); q.restore(); } } }); }
// 얼음 성 (220×210, 밑동이 y 206). big = 탑 일곱과 큰 문, 아니면 홀로 선 높은 탑
function elCastle(big) { return bake('el_castle' + (big ? 1 : 0), 220, 210, function (q) { var i;
  function pol(P, f) { q.fillStyle = f; q.beginPath(); q.moveTo(P[0], P[1]); for (i = 2; i < P.length; i += 2) q.lineTo(P[i], P[i + 1]); q.closePath(); q.fill(); }
  function arch(x, y, w, h, f) { q.fillStyle = f; q.beginPath(); q.moveTo(x - w, y); q.lineTo(x - w, y - h * 0.55); q.quadraticCurveTo(x - w, y - h * 0.9, x, y - h); q.quadraticCurveTo(x + w, y - h * 0.9, x + w, y - h * 0.55); q.lineTo(x + w, y); q.fill(); }
  function tower(x, y, w, h, sp, win) { var t = y - h, k, n; pol([x - w - 1.5, y, x - w * 0.84 - 1.5, t - 2, x, t - sp - 4, x + w * 0.84 + 1.5, t - 2, x + w + 1.5, y], '#123f74');
    pol([x - w, y, x - w * 0.84, t, x - w * 0.2, t, x - w * 0.3, y], grad(q, 0, t, 0, y, [0, '#ffffff', 0.5, '#c8f2ff', 1, '#7ccdf0'])); pol([x - w * 0.3, y, x - w * 0.2, t, x + w * 0.36, t, x + w * 0.44, y], grad(q, 0, t, 0, y, [0, '#dff8ff', 0.5, '#8fdcf8', 1, '#3f9cd4'])); pol([x + w * 0.44, y, x + w * 0.36, t, x + w * 0.84, t, x + w, y], grad(q, 0, t, 0, y, [0, '#8acdf0', 0.5, '#3f8fd0', 1, '#1d56a0']));
    n = Math.max(1, Math.floor(h / 34)); for (k = 0; k < n; k++) { var yy = t + 14 + k * 32; if (yy < y - 20 && win) { arch(x, yy + 13, w * 0.24, 15, '#0f4684'); arch(x, yy + 12.4, w * 0.16, 12.6, '#f6ffe8'); } pol([x - w * 1.02, yy + 21, x + w * 1.02, yy + 21, x + w * 0.94, yy + 24, x - w * 0.94, yy + 24], '#eafcff'); pol([x + w * 0.3, yy + 21, x + w * 1.02, yy + 21, x + w * 0.94, yy + 24, x + w * 0.3, yy + 24], '#7fc4ec'); }
    pol([x - w * 1.15, t + 1, x - w * 1.02, t - 4, x + w * 1.02, t - 4, x + w * 1.15, t + 1], '#f4feff'); pol([x + w * 0.2, t + 1, x + w * 0.2, t - 4, x + w * 1.02, t - 4, x + w * 1.15, t + 1], '#8ccdf0');
    pol([x - w, t - 4, x, t - sp, x - w * 0.1, t - 4], grad(q, 0, t - sp, 0, t, [0, '#ffffff', 1, '#a8e8ff'])); pol([x - w * 0.1, t - 4, x, t - sp, x + w * 0.45, t - 4], '#6cc4ee'); pol([x + w * 0.45, t - 4, x, t - sp, x + w, t - 4], '#2f7cc4'); q.strokeStyle = '#ffffff'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(x, t - sp); q.lineTo(x - w * 0.1, t - 4); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(x, t - sp - 1, 1.6, 0, 7); q.fill(); }
  if (big) { tower(38, 196, 9, 64, 34, 1); tower(182, 196, 9, 64, 34, 1); tower(62, 200, 12, 92, 44, 1); tower(158, 200, 12, 92, 44, 1); tower(110, 190, 19, 118, 66, 1); tower(86, 202, 11, 76, 38, 1); tower(134, 202, 11, 76, 38, 1);
    pol([58, 206, 62, 164, 158, 164, 162, 206], grad(q, 58, 0, 162, 0, [0, '#e4faff', 0.5, '#9fe0f8', 1, '#3f90cc'])); for (i = 0; i < 12; i++) { q.fillStyle = i % 2 ? '#d4f4ff' : '#ffffff'; q.fillRect(62 + i * 8, 158, 5.4, 8); } arch(110, 206, 19, 40, '#0f4684'); arch(110, 206, 16, 36, '#fffbe0'); for (i = 0; i < 6; i++) { q.fillStyle = i % 2 ? '#eefcff' : '#9fdcf6'; q.fillRect(84 - i * 3, 200 + i * 1.4, 52 + i * 6, 1.5); }
  } else { tower(92, 198, 8, 46, 30, 1); tower(128, 200, 8, 54, 32, 1); tower(110, 204, 15, 128, 66, 1); pol([86, 206, 92, 188, 128, 188, 134, 206], grad(q, 86, 0, 134, 0, [0, '#f0fdff', 0.5, '#a8e4fa', 1, '#3c8cca'])); arch(110, 206, 9, 22, '#0f4684'); arch(110, 206, 7, 19, '#fffbe0'); } }); }
// 하늘의 커튼 한 폭 (12×120): 아래 끝이 또렷하고 위로 풀린다
function elVeil(n) { return bake('el_veil' + n, 12, 120, function (q) { q.fillStyle = grad(q, 0, 0, 0, 120, n ? [0, '#6a4cff00', 0.35, '#5a7cff40', 0.75, '#4ae8ff90', 0.95, '#c8fff0c0', 1, '#c8fff000'] : [0, '#2a6cff00', 0.3, '#2ab0d840', 0.7, '#3cf0a8a0', 0.94, '#d8ffe0d0', 1, '#d8ffe000']); q.fillRect(0, 0, 12, 120); }); }
X.kind('el_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), B = K.G, k = B && B.out(el / 0.45), R = 60 * k, t = V.calmN ? 0 : time, i; if (!B) return; y += 5;
  g.save(); g.globalAlpha *= a; B.soft(g, x, y, R * 1.45, '#08203c', 0.62, 0.64); B.soft(g, x, y, R * 1.1, '#8fd8f4', 0.55, 0.62); B.soft(g, x, y, R * 0.7, '#e8fbff', 0.4, 0.6); B.glow(g, x, y, R * 1.3, EL.b, 0.25 + 0.06 * sin(t * 3), 0.64);
  at(g, x, y, 0, [1, 0.62], function () { g.rotate(0.26 + (1 - k) * 0.9); var s = 148 * k; stamp(g, elCrystal(), -s / 2, -s / 2, s, s); }); B.ring(g, x, y, R, EL.w, 0.6, { w: 1.3, sq: 0.62 });
  if (!V.lite) for (i = 0; i < 12; i++) { var q = (t * 0.6 + hs(i, 2)) % 1, an = hs(i, 3) * PI * 2, r = R * (0.2 + 0.8 * hs(i, 4)); B.flare(g, x + cos(an) * r, y + sin(an) * r * 0.62, 2 + 6 * sin(PI * q), EL.w, sin(PI * q), i); } g.restore(); } });
// 성이 자란다: 밑동부터 얼음이 차오르고, 다 서면 꼭대기가 반짝인다. 사라질 때는 눈가루로 흩어진다
X.kind('el_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, t = V.calmN ? 0 : time, big = p.pt.length > 1, k, h, w, oy = y - 8, top, go = u01((el - p.dur + 0.9) / 0.9), im = elCastle(big), i; if (!B) return; k = X.ease(u01(el / (big ? 0.5 : 0.3))); k = k < 1 ? k : 1 + 0.03 * sin(min(1, (el - 0.3) * 4) * PI); h = big ? 150 : 138; w = h * 220 / 210; top = oy - h * k;
  B.glow(g, x, oy - h * 0.4, big ? 130 : 90, EL.b, 0.35 * (1 - go), 1.2); B.soft(g, x, oy - h * 0.3, big ? 120 : 70, '#05162e', 0.5 * (1 - go), 1);
  if (im) { g.save(); g.globalAlpha *= 1 - go; g.beginPath(); g.rect(x - w, top - 4, w * 2, h * k + 8); g.clip(); stamp(g, im, x - w / 2, oy - h + 4 * (1 - min(1, k)), w, h * max(1, k)); g.restore(); }
  if (k < 1) { B.glow(g, x, top + 8, big ? 74 : 34, '#ffffff', 0.8, 0.4); if (!V.lite) B.sparks(g, x, top + 12, (el * 4) % 1, Math.floor(el * 4), EL.w, { n: 14, r: big ? 74 : 40, up: 0.8, len: 8 }); }
  else { var P = big ? [[0, 0.965], [-48, 0.7], [48, 0.7], [-24, 0.58], [24, 0.58], [-72, 0.53], [72, 0.53]] : [[0, 0.96], [-17, 0.4], [17, 0.44]]; for (i = 0; i < P.length; i++) B.flare(g, x + P[i][0] * (h / 210), oy - h * P[i][1], (i ? 7 : 15) * (0.7 + 0.4 * sin(t * 5 + i * 1.7)), EL.w, (0.95) * (1 - go), t * 0.6 + i); if (p.open) { var b = u01((el - p.open) / 0.2); B.glow(g, x, oy - 16, 46 * b, '#fff6d0', 0.9 * b * (1 - u01((el - p.open - 0.6) / 1.5)), 0.9); } }
  B.soft(g, x, oy + 4, big ? 118 : 60, '#e4f8ff', 0.5 * u01(el * 5) * (1 - go), 0.24); } });
// 하늘에 걸린 빛의 커튼: 화면 위쪽을 물결치며 가로지른다
X.kind('el_hall', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.5, 1.2), i, j, t = V.calmN ? 0 : el, B = K.G, vk = V.k || 2, x0 = V.cam ? V.cam.x : x - 90, vw = V.cam ? V.W / vk : 180, top = V.cam ? V.cam.y + 58 / vk : y - 200, n = V.lite ? 16 : 34; if (!B) return;
  B.soft(g, x, top + 30, vw * 0.9, '#041024', 0.6 * a, 0.7); g.save(); g.globalCompositeOperation = 'lighter'; for (j = 0; j < 2; j++) for (i = -1; i <= n; i++) { var v = i / n, bx = x0 + v * vw + 6 * sin(t * 1.2 + i * 0.5 + j), by = top + 16 + j * 20 + 15 * sin(v * 8 + t * 1.4 + j * 2) + 7 * sin(v * 17 - t * 2), hh = 74 + 22 * sin(v * 11 + t * 1.7 + j); g.globalAlpha = a * (0.36 + 0.24 * sin(v * 23 - t * 2.6 + j)) * B.out(el * 1.4 - v * 0.5); stamp(g, elVeil(j), bx, by - hh + 46, vw / n + 3, hh); } g.restore(); } });
// 문이 열리는 순간: 큰 눈꽃이 활짝 펴지며 흩어지고 얼음 가시와 눈보라가 둘레로 밀려난다
X.kind('el_flake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, B = K.G, k, a = 1 - u01((el - (p.main ? 0.22 : 0.3)) / ((p.main ? 0.95 : p.dur) - 0.3)), i, s, q; if (!B) return; k = B.out(el / 0.3);
  if (!p.main) { B.ring(g, x, y + 5, 8 + 34 * k, EL.w, a * a, { w: 2 * a + 0.4, sq: 0.6 }); B.glow(g, x, y - 10, 26, EL.b, 0.5 * a); for (i = 0; i < 7; i++) { var z0 = i * 0.9 + 0.3, r0 = 38 * k; at(g, x + cos(z0) * r0, y - 24 * (1 - k) + sin(z0) * r0 * 0.66, el * 4 + i, 1, function () { g.globalAlpha = a; stamp(g, elCrystal(), -8, -8, 16, 16); }); } return; }
  if (el < 0.12) B.glow(g, x, y - 16, 84, '#ffffff', (1 - el / 0.12) * 0.75); B.glow(g, x, y - 16, 100, EL.b, 0.5 * a);
  at(g, x, y - 18, 0, 1, function () { g.globalCompositeOperation = 'lighter'; g.rotate(0.4 - 0.5 * k); s = (p.big ? 190 : 150) * B.back(u01(el / 0.32)) * (1 + el * 0.25); g.globalAlpha = a * 0.7; stamp(g, elCrystal(), -s / 2, -s / 2, s, s); g.rotate(PI / 6); s *= 0.55; stamp(g, elCrystal(), -s / 2, -s / 2, s, s); });
  for (i = 0; i < 2; i++) { q = u01((el - i * 0.1) / 0.8); B.ring(g, x, y + 5, 14 + (96 - i * 24) * B.out(q), i ? EL.b : EL.w, (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.5, sq: 0.56 }); }
  for (i = 0; i < (V.lite ? 8 : 18); i++) { var z = i * 2.4, r = 30 + 78 * k * (0.5 + 0.5 * hs(i, 3)), px = x + cos(z) * r, py = y - 8 + sin(z) * r * 0.55 - 20 * hs(i, 5) * k + 34 * el * el; at(g, px, py, i + el * 3, 1, function () { var w = 9 + 11 * hs(i, 6); g.globalAlpha = a; stamp(g, elCrystal(), -w / 2, -w / 2, w, w); }); }
  B.puff(g, x, y + 6, u01(el / p.dur), 6, '#eefaff', 0.55, { n: V.lite ? 6 : 12, r: 92, s: 20, rise: 12, flat: 1 }); if (!V.lite) B.sparks(g, x, y - 10, u01(el / 0.8), 6, EL.w, { n: 22, r: 88, up: 0.7, len: 10 }); } });
X.kind('el_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var i, u = out(f * 2), a = 1 - u01((f - 0.4) * 1.8), B = K.G; for (i = 0; i < 16; i++) { var z = i * 2.4, r = 42 * Math.sqrt(hs(i, 3)) * u; at(g, x + cos(z) * r, y - 14 + sin(z) * r * 0.7 - 24 * f + 46 * f * f, i + f * 7, 1, function () { g.globalAlpha = a; col(g, '#123a5c', [-5, 5, 0, -8.4, 5, 4]); col(g, i % 3 ? EL.b : EL.w, [-4, 4, 0, -7, 4, 3]); col(g, EL.w, [-3, 3, 0, -7, -0.6, 3]); }); } g.globalAlpha = 1; if (B) { B.ring(g, x, y + 4, 42 * u, EL.w, a * 0.8, { w: 2, sq: 0.62 }); if (f < 0.4) B.hit(g, x, y - 12, 24, f / 0.4, EL.b, 4); } g.globalAlpha = 1; } });
// 내리는 눈과 서리 안개 (여운)
X.kind('el_snow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, a = env(f * p.dur, p.dur, 0.3, 1), t = V.calmN ? 0 : time, i; if (!B) return;
  B.drift(g, x, y + 40, 190, 240, t, 8, [EL.w, '#d4f4ff'], V.lite ? 14 : 44, a, { s: 1.7, fall: 0.35, sway: 5, round: 1 });
  if (!V.lite) for (i = 0; i < 4; i++) B.soft(g, x + (hs(i, 3) - 0.5) * 90 + sin(t * 0.6 + i) * 5, y + 8 - 6 * hs(i, 4), 20, '#e8f8ff', 0.22 * a, 0.5); } });
both(function (big) { K.reg('elssa', big, { motion: big ? '얼음 계단으로 이은 궁전 짓기' : '장갑을 날리고 얼음 탑 세우기',
  cast: function (c) { open(c).dim(c.Z + 2).castPose(EL.b).sfx('iceShot'); c.fx('el_glove', { x: c.ux, y: c.uy, s: c.cx < c.ux ? -1 : 1, dur: 1.3 }); if (K.G) K.G.buzz(c, 16); c.at(c.T[0] - 0.5, function () { c.fx('el_floor', { x: c.cx, y: c.cy, dur: c.Z - c.T[0] + 5 }); c.sfx('freeze'); }); },
  beat: function (c, i, L) { if (!i) { if (big) c.fx('el_hall', { x: c.cx, y: c.cy, dur: 5.4 }); c.fx('el_rise', { x: c.cx, y: c.cy, pt: big ? [[0, -32], [-34, 8], [34, 8]] : [[0, 0]], open: big ? c.Z - c.T[0] : 0.35, dur: big ? 5 : 4.2 }); c.boom('freeze').shake(big ? 0.24 : 0.3).stop(0.05).light(c.cx, c.cy, 44, EL.b, 0.7, 0.4); chips(c, [EL.b, EL.w], 5); if (K.G) K.G.buzz(c, big ? 30 : [70, 40, 120]); if (!big) { c.flash(EL.w, 0.09).wash('#0a3a70', 0.32, 1.1); c.fx('el_flake', { x: c.cx, y: c.cy, main: 1, dur: 1.1 }); c.fx('el_snow', { x: c.cx, y: c.cy, d: 0.3, dur: 4 }); } return; }
    c.fx('el_flake', { x: c.cx, y: c.cy, big: 1, main: 1, dur: 1.2 }); c.fx('el_snow', { x: c.cx, y: c.cy, d: 0.2, dur: 4.4 }); c.boom('iceBreak').boom('quakeHit').shake(0.4).stop(0.08); c.flash(EL.w, 0.09).wash('#0a3a70', 0.34, 1.2); chips(c, [EL.b, EL.w], 6); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); } }); });

// ───────── 올라프 ─────────
var OL = { w: '#ffffff', b: '#cfe4f4', d: '#4a6a8a', o: '#ff9a4a', k: '#2a2430', p: '#ffb0c8', br: '#7a5230' };
function kid(g, s, t, hug) { at(g, 0, 0, 0, s, function () { var hp = hug ? 0 : sin(t * 16); at(g, 0, -4, 0.14 * hp, 1, function () { ball(g, OL.d, 0, 0, 8.6, 7.6); ball(g, OL.w, 0, -0.4, 7.4, 6.4); ball(g, OL.b, 2.4, 1.6, 4, 3); g.fillStyle = OL.br; [-1, 1].forEach(function (d) { band(g, [[d * 6, -2], [d * 11, hug ? -5 : -4 - 4 * hp * d], [d * (hug ? 9 : 14), hug ? -9 : -7 - 5 * hp * d]], function () { return 0.9; }); }); ball(g, OL.d, 1 * hp, -11, 6.6, 6); ball(g, OL.w, 1 * hp, -11.4, 5.5, 5); ball(g, OL.k, 1 * hp + 0.6, -12.4, 0.9); ball(g, OL.k, 1 * hp + 3.6, -12.2, 0.9); }); }); }
X.kind('ol_run', { L: 1, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'ol_run'), w = V.vu[p.tid], el = f * p.dur, i; if (!w) return; var P = st && st.path || p.path || [], t = V.calmN ? 0 : el; p.path = P; P.forEach(function (q, i) { if (p.s0 == null) p.s0 = []; if (p.s0[i] == null) p.s0[i] = el; var u = X.ease(u01((el - p.s0[i]) / 0.3)), b = el - p.s0[i] - 0.3, v = V.vu[q[0]]; if (!v || b > 0.85) return; var x0 = w.x * 16 + 8, y0 = w.y * 16 + 13, x1 = v.x * 16 + 8 - 10, y1 = v.y * 16 + 14, m = u01((b - 0.35) * 2), X0 = x0 + (x1 - x0) * u, Y0 = y0 + (y1 - y0) * u - 8 * Math.abs(sin(u * PI * 3)); g.globalAlpha = 1 - m * 0.4; if (m < 1) at(g, X0, Y0, 0, [1 + m * 0.7, 1 - m * 0.85], function () { kid(g, 1.15, t + i, b > 0); }); g.globalAlpha = 0.7 * m * (1 - u01((b - 0.6) * 4)); ball(g, '#8ac8ec', x1, y1, 11 * m, 4 * m); }); g.globalAlpha = 1; } });
X.kind('ol_hug_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, a = u01(f * 6 - 0.8) * (1 - u01((f - 0.6) * 2.5)); for (i = 0; i < 3; i++) at(g, x - 8 + i * 8, y - 17 - 16 * f - (i % 2) * 5, 0.2 * (i - 1), 0.8 + 0.3 * (i % 2), function () { g.globalAlpha = a; g.fillStyle = OL.p; g.beginPath(); g.moveTo(0, 5); g.bezierCurveTo(-9, -1, -5, -7, 0, -2.6); g.bezierCurveTo(5, -7, 9, -1, 0, 5); g.fill(); }); g.globalAlpha = 1; } });
X.kind('ol_roll', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, el = f * p.dur; for (i = 0; i < p.n; i++) { var u = out((el - i * 0.12) * 2.6), a = 1 - u01((el - p.dur + 0.2) * 5), s = i % 2 ? 1 : -1, r = 3 + 4.6 * u; if (u <= 0) continue; g.globalAlpha = a; ball(g, OL.d, x + s * (6 + (10 + 7 * (i >> 1)) * u), y + 9 - r, r + 1); ball(g, OL.w, x + s * (6 + (10 + 7 * (i >> 1)) * u), y + 8.6 - r, r); at(g, x + s * (6 + (10 + 7 * (i >> 1)) * u), y + 9 - r, el * 12 * s, 1, function () { g.fillStyle = OL.b; g.fillRect(-r * 0.7, -0.6, r * 1.2, 1.2); }); } g.globalAlpha = 1; } });
// 어깨를 타고 쌓여 된 큰 눈사람이 팔을 벌린다
X.kind('ol_big', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 0.35) * 2.8), k = out(el * 3), h = X.ease(u01((el - p.hit + 0.25) / 0.25)), i, t = V.calmN ? 0 : el; at(g, x, y + 12, 0, [k * (1 + 0.04 * sin(t * 9)), k], function () { g.globalAlpha = a; [[26, 0, 24], [20, -34, 18], [14, -60, 14]].forEach(function (q) { ball(g, OL.d, 0, q[1] - q[2] * 0.7, q[0] + 2.4, q[2] + 2.2); ball(g, OL.w, 0, q[1] - q[2] * 0.7, q[0], q[2]); ball(g, OL.b, 6, q[1] - q[2] * 0.5, q[0] * 0.58, q[2] * 0.58); ball(g, OL.w, 2, q[1] - q[2] * 0.7, q[0] * 0.7, q[2] * 0.7); }); g.fillStyle = OL.br; [-1, 1].forEach(function (s) { band(g, [[s * 17, -46], [s * (36 + 7 * (1 - h)), -56 + 22 * h], [s * (52 - 24 * h), -70 + 44 * h]], function (v) { return 2.4 - 1.2 * v; }); band(g, [[s * (44 - 14 * h), -62 + 31 * h], [s * (50 - 12 * h), -54 + 27 * h]], function () { return 1.1; }); }); ball(g, OL.k, -5, -72, 1.9); ball(g, OL.k, 6, -72, 1.9); [-9, -2, 5].forEach(function (d) { ball(g, OL.k, 0, -34 + d, 1.4); }); }); g.globalAlpha = a; for (i = 0; i < 5; i++) { var v = (t * 0.5 + i / 5) % 1; g.globalAlpha = a * 0.4 * (1 - v); ball(g, '#f4e8ec', x - 20 + i * 10 + 4 * sin(t * 3 + i), y - 72 - 24 * v, 5 + 5 * v); } g.globalAlpha = 1; } });
X.kind('ol_cloud', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.3), i, t = V.calmN ? 0.3 : el, x = q[0], y = q[1] - 41; g.globalAlpha = a; [[-11, 1, 8], [0, -3, 11], [12, 0, 8]].forEach(function (c) { ball(g, OL.d, x + c[0], y + c[1], c[2] + 1.6, c[2] * 0.8 + 1.4); }); [[-11, 1, 8], [0, -3, 11], [12, 0, 8]].forEach(function (c) { ball(g, '#eef6fc', x + c[0], y + c[1], c[2], c[2] * 0.8); }); for (i = 0; i < 10; i++) { var v = (t * 0.9 + hs(i, 3)) % 1; g.globalAlpha = a * (1 - v); ball(g, OL.w, x - 16 + 32 * hs(i, 5) + 3 * sin(t * 4 + i), y + 9 + 30 * v, 1.5); } g.globalAlpha = 1; } });
both(function (big) { K.reg('olaf', big, { motion: big ? '꼬마들이 쌓여 큰 눈사람으로 안기' : '꼬마 눈사람을 보내 껴안기',
  cast: function (c) { open(c).castPose(OL.w).pose('shake', 0.4, 2).sfx('step').dim(c.Z + 0.9); c.fx('f1e_field', { x: c.ux, y: c.uy, r: 50, c: OL.b, hit: c.Z, dur: c.Z + 1.6 }); c.fx('ol_roll', { x: c.ux, y: c.uy, n: big ? 5 : 3, dur: c.T[0] + 0.1 }); if (big) { c.fx('ol_cloud', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z - 0.4 })); c.at(c.Z - 0.55, function () { c.sfx('quakeHit'); c.fx('ol_big', { x: c.ux, y: c.uy, hit: 0.55, dur: 1.5 }); }); } },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!i) { c.boom('heal').shake(0.06); return; } c.boom('heal').shake(big ? 0.18 : 0.08); c.sfx('holy'); c.who(true, function (x, y, j) { c.burst(x, y - 0.4, [OL.p, OL.w, '#bfe8ff'], 6, { spd: 28, up: 30, life: 0.8, grav: 10 }); c.ring(x, y + 0.2, 13, OL.p, { dur: 0.5, rise: 6 }); c.light(x, y, 26, OL.p, 0.5, 0.5); }, 6); if (L) { c.fx('f1e_after', { x: c.ux, y: c.uy, c: OL.b, w: OL.w, nocrack: 1, quiet: 1, dc: ['#8aa8c8', '#cfe4f4', '#ffffff'], dur: 1.8 }); c.flash(OL.w, 0.05); } } }); });

// ───────── 주디 ─────────
var JU = { o: '#ff8a2a', d: '#8a3c10', g: '#5aba4a', b: '#3a5ab0', w: '#ffffff', r: '#ff3a3a', k: '#1c2038' };
function pen(g, on1) { col(g, JU.d, [-5.4, -10, 5.4, -10, 3, 9, 0, 17, -3, 9]); col(g, JU.o, [-4, -9, 4, -9, 2, 8.4, 0, 14, -2, 8.4]); g.fillStyle = '#ffb870'; poly(g, [-3, -8, -0.6, -8, -0.8, 7, -1.6, 7]); [-0.5, 0, 0.5].forEach(function (z) { at(g, 0, -9, z, 1, function () { col(g, '#2c5a24', [-2.2, 1, 0, -11, 2.2, 1]); col(g, JU.g, [-1.3, 0, 0, -9, 1.3, 0]); }); }); ball(g, JU.k, 0, -3, 2.7); ball(g, on1 ? JU.r : '#6a2020', 0, -3, 1.8); }
X.kind('ju_rec', { L: 1, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'ju_rec'), q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.08, 0.1), t = V.calmN ? 0 : el, i, P = [], v = st ? min(1, st.v / 60) : 0, rw = el > p.dur - 0.5; if (rw) { t = -el * 3; } var big = st && st.e.trio, nP = big ? 3 : 1; for (i = 0; i < 3; i++) { var wv = (el * (rw ? -1.6 : 0.8) + i / 3 + 9) % 1; g.globalAlpha = a * (1 - wv) * 0.85; g.fillStyle = rw ? JU.r : JU.o; ring(g, q[0], q[1] - 6, 11 + 25 * wv, 9 + 20 * wv, 2.2); } for (i = 0; i < nP; i++) at(g, q[0] + (big ? (i - 1) * 15 : 10), q[1] - 13 + (big && i === 1 ? -6 : 0), big ? (i - 1) * 0.45 : 0.4, big ? 0.95 : 1.35, function () { g.globalAlpha = a; pen(g, ((el * 3 + i / 3) % 1) < 0.55); }); for (i = 0; i <= 18; i++) P.push([q[0] - 15 + i * 1.7, q[1] - (big ? 47 : 41) + sin(i * 1.1 + t * 16) * (1.4 + 6 * v + (rw ? 3 : 0)) * sin(PI * i / 18)]); g.globalAlpha = a; box(g, JU.k, q[0] - 17, q[1] - (big ? 57 : 51), 34, 19); box(g, '#2c3a6a', q[0] - 16, q[1] - (big ? 56 : 50), 32, 17); g.fillStyle = rw ? JU.r : JU.o; band(g, P, function () { return 0.9; }); g.globalAlpha = 1; } });
X.kind('ju_stick', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f * 1.05), X0 = x + (p.tx - x) * u, Y0 = y - 10 + (p.ty - y) * u - 34 * sin(PI * u); g.globalAlpha = 1; at(g, X0, Y0, u * 13, 1.1, function () { pen(g, true); }); g.globalAlpha = 1; } });
// 방금 들어간 주먹과 칼질이 빛그림으로 되풀이된다
X.kind('ju_play_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, a = 1 - u01((f - 0.55) * 2.3); g.save(); g.translate(x, y); g.scale(1.45, 1.45); g.translate(-x, -y); for (i = 0; i < 6; i++) { var b = u01(f * 3.4 - i * 0.32), z = i * 2.3; if (b <= 0) continue; at(g, x + cos(z) * 9, y - 5 + sin(z) * 7, z, 1, function () { g.globalAlpha = a * (1 - b * 0.5); if (i % 2) { g.fillStyle = JU.o; lens(g, -24 * b, 24 * b, 4); g.fill(); g.fillStyle = JU.w; lens(g, -21 * b, 21 * b, 1.6); g.fill(); } else { g.fillStyle = JU.w; star(g, 0, 0, 19 * b); ball(g, JU.o, 0, 0, 5 * b); } }); } g.globalAlpha = a; for (i = 0; i < 3; i++) { g.fillStyle = i % 2 ? JU.w : JU.o; ring(g, x, y - 5, 12 + 34 * u01(f * 1.5 - i * 0.16), 10 + 27 * u01(f * 1.5 - i * 0.16), 1.8); } g.restore(); g.globalAlpha = 1; } });
X.kind('ju_car', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, z = -PI / 2 + f * PI * 2.1, a = env(el, p.dur, 0.08, 0.15), X0 = x + cos(z) * 44, Y0 = y + 2 + sin(z) * 27, s = -sin(z) > 0 ? 1 : -1, bl = Math.floor(el * 9) % 2; g.globalAlpha = a * 0.5; for (var i = 1; i < 5; i++) ball(g, '#d8d0c0', x + cos(z - i * 0.13) * 44, y + 11 + sin(z - i * 0.13) * 27, 5 - i * 0.6, 3); at(g, X0, Y0 + 1 * Math.abs(sin(el * 30)), 0, [s * 1.15, 1.15], function () { g.globalAlpha = a; ball(g, JU.k, -8, 8, 4.4); ball(g, JU.k, 9, 8, 4.4); ball(g, '#aab4c4', -8, 8, 2); ball(g, '#aab4c4', 9, 8, 2); col(g, JU.k, [-15, 7, -14, -5, -7, -15, 7, -15, 13, -3, 16, 0, 16, 7]); col(g, '#ffe0a8', [-13.6, 5.6, -12.6, -4, -6.4, -13.6, 6, -13.6, 11.6, -2, 14.6, 1, 14.6, 5.6]); col(g, JU.g, [-13.6, 5.6, -13.4, 0.6, 13.4, 0.6, 14.6, 5.6]); col(g, '#9ad8f0', [-5, -11.6, 5, -11.6, 9, -3, -5, -3]); ball(g, JU.k, 15.6, 1.4, 3); ball(g, '#fff2a0', 15.6, 1.4, 2); g.globalAlpha = a * 0.3; g.fillStyle = '#fff2a0'; poly(g, [16, 0, 38, -7 + bl, 38, 10 + bl]); }); g.globalAlpha = 1; } });
both(function (big) { K.reg('judy', big, { motion: big ? '펜 셋을 붙이고 세 바퀴 차로 한 바퀴' : '당근 펜을 붙여 되감아 틀기',
  cast: function (c) { open(c).dim(c.Z + 1).castPose(JU.o).pose('hop', 0.45, 13).sfx('step'); var q = tgt(c); c.fx('f1e_field', { x: q.x, y: q.y, r: 30, c: JU.o, hit: c.Z, dur: c.Z + 1.6 }); c.at(0.28, function () { c.sfx('swoosh'); c.fx('ju_stick', { x: c.ux, y: c.uy, tx: q.x * 16 + 17, ty: q.y * 16 + 4, dur: c.T[0] - 0.26 }); }); if (big) c.at(c.T[0] + 0.05, function () { c.sfx('charge'); c.fx('ju_car', { x: q.x, y: q.y, dur: c.Z - c.T[0] + 0.25 }); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 var q = tgt(c); c.boom(i ? 'slam' : 'tap').shake(i ? 0.28 : 0.14).stop(0.03); chips(c, [JU.o, JU.w, JU.b], 5); c.light(q.x, q.y, 36, JU.o, 0.6, 0.3); if (!i) c.ring(q.x, q.y, 16, JU.r, { dur: 0.35 }); if (L) { c.fx('f1e_after', { x: q.x, y: q.y, c: JU.o, w: JU.w, big: big, dur: 1.9 }); c.flash(JU.w, 0.06).stop(0.05); } } }); });

// ───────── 닉 ─────────
var NI = { o: '#e8742c', d: '#6a2c10', w: '#fff6e4', r: '#ff4a4a', b: '#4aa8ff', g: '#5ad06a', k: '#241a14', y: '#ffd23a', wd: '#d8a868' };
// 발바닥 모양 얼음과자
function pop(g, c) { box(g, NI.k, -2, 6, 4, 13); box(g, NI.wd, -1.1, 6, 2.2, 12); ball(g, NI.k, 0, 0, 8.6, 8); ball(g, c, 0, 0, 7.4, 6.8); [-6.4, -2.2, 2.2, 6.4].forEach(function (d) { var y = Math.abs(d) > 3 ? -8.4 : -11; ball(g, NI.k, d, y, 3.2, 3.8); ball(g, c, d, y, 2.3, 2.9); }); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-3, -2.6, 2, 1.2, -0.6, 0, 7); g.fill(); }
X.kind('ni_fan', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.12, 0.2), o = X.ease(u01(el * 3)), C = [NI.r, NI.b, NI.g], k = Math.floor(el * 9) % 3; C.forEach(function (c, i) { at(g, q[0], q[1] - 6, (i - 1) * 0.72 * o, 1, function () { at(g, 0, -29 - (i === k ? 4 : 0), 0, i === k ? 1.2 : 1, function () { g.globalAlpha = a; pop(g, c); }); }); }); g.globalAlpha = 1; } });
function popGo(name, c, draw) { X.kind(name, { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f * 3.4); if (u < 1) at(g, x, y - 34 + 24 * u, 0, 1.15 - 0.7 * u, function () { g.globalAlpha = 1; pop(g, c); }); g.globalAlpha = 1 - u01((f - 0.7) * 3.3); if (f > 0.24) draw(g, x, y, (f - 0.24) / 0.76, V); g.globalAlpha = 1; } }); }
popGo('ni_pop0_go', NI.r, function (g, x, y, f) { for (var i = 0; i < 9; i++) { var v = (f * 2 + i / 9) % 1; ball(g, i % 2 ? NI.r : NI.y, x + 5 + 26 * v, y - 7 - 5 * v + (hs(i, 3) - 0.5) * 18 * v, 2 + 5 * v, 2 + 4 * v); } });
popGo('ni_pop1_go', NI.b, function (g, x, y, f) { col(g, '#1c4a8a', [x - 13, y + 8, x - 15, y - 6, x - 7, y - 19, x + 8, y - 20, x + 15, y - 5, x + 12, y + 8]); g.globalAlpha *= 0.75; col(g, '#a8dcff', [x - 11, y + 7, x - 13, y - 6, x - 6, y - 17, x + 7, y - 18, x + 13, y - 5, x + 10.6, y + 7]); g.fillStyle = '#ffffff'; poly(g, [x - 9, y - 5, x - 4, y - 14, x - 1, y - 14, x - 6, y - 3]); });
popGo('ni_pop2_go', NI.g, function (g, x, y, f) { ball(g, '#2c7a3a', x, y + 8, 22, 8); ball(g, NI.g, x, y + 7.4, 20, 6.6); ball(g, '#c8ffd0', x - 6, y + 6, 5, 1.6); g.fillStyle = NI.w; for (var i = 0; i < 3; i++) g.fillRect(x - 27 - i * 5, y - 7 + i * 5, 18 * (1 - f) + 3, 1.6); });
X.kind('ni_coin', { L: 1, draw: function (g, p, f, time, V, x, y) { var i; for (i = 0; i < 4; i++) { var u = u01(f * 1.5 - i * 0.12); if (u <= 0 || u >= 1) continue; var X0 = p.fx * 16 + 8 + (x - p.fx * 16 - 8) * u, Y0 = p.fy * 16 + 2 + (y - p.fy * 16 - 8) * u - 36 * sin(PI * u); at(g, X0, Y0, 0, [Math.abs(cos(u * 12 + i)) * 0.8 + 0.2, 1], function () { g.globalAlpha = 1; ball(g, '#7a5010', 0, 0, 5); ball(g, NI.y, 0, 0, 3.9); ball(g, '#fff4b0', -1, -1, 1.5); }); } g.globalAlpha = 1; } });
// 컵 셋을 엎고 섞는다. 하나씩 열리지만 모두 비어 있다
X.kind('ni_cups', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.12, 0.15), i, sh = u01((el - 0.2) / (p.op - 0.2)), t = V.calmN ? 0 : sh * 9, Y = y - 23; g.globalAlpha = a; box(g, NI.k, x - 40, Y + 9, 80, 5); box(g, NI.wd, x - 39, Y + 10, 78, 3); box(g, NI.k, x - 33, Y + 14, 3, 12); box(g, NI.k, x + 30, Y + 14, 3, 12); [0, 1, 2].map(function (i) { return [i, t * PI * 0.66 + i * PI * 2 / 3]; }).sort(function (a, b) { return cos(a[1]) - cos(b[1]); }).forEach(function (q) { i = q[0]; var X0 = sh < 1 ? x + sin(q[1]) * 25 : x + (i - 1) * 25, dy = sh < 1 ? cos(q[1]) * 3 : 0, up = sh >= 1 && i < 2 ? 15 * X.ease(u01((el - p.op - i * 0.22) * 6)) : 0; at(g, X0, Y + dy - up, up ? 0.3 : 0, 1, function () { col(g, NI.k, [-10, 8, -8, -8, -5, -12, 5, -12, 8, -8, 10, 8]); ball(g, NI.k, 0, 8, 10, 3.6); col(g, '#9aa8bc', [-8.6, 7.4, -6.8, -7.4, -4.4, -10.6, 4.4, -10.6, 6.8, -7.4, 8.6, 7.4]); ball(g, '#9aa8bc', 0, 7.6, 8.6, 2.6); col(g, '#dfe8f2', [-6.6, 6.6, -5.2, -7, -3, -9, -1.6, -9, -3, 7]); g.fillStyle = '#5a6880'; g.fillRect(-7.4, -6.6, 14.8, 1.2); }); if (up > 6) { g.fillStyle = '#c8b8a0'; for (var k = 0; k < 3; k++) at(g, X0, Y + 7, -0.9 + k * 0.9, 1, function () { g.fillRect(-0.6, -12, 1.2, 6); }); } }); g.globalAlpha = 1; } });
X.kind('ni_tail', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = env(f, 1, 0.15, 0.25), w = V.calmN ? 0 : 0.3 * sin(f * 18), P = [[x, y + 6], [x + p.s * 11, y + 2], [x + p.s * 19, y - 11 + 8 * w], [x + p.s * 16 + 16 * w, y - 28]]; g.globalAlpha = a; g.fillStyle = NI.d; band(g, P, function (v) { return 3 + 8 * sin(PI * min(1, v * 0.86 + 0.08)); }); g.fillStyle = NI.o; band(g, P, function (v) { return 1.8 + 7.4 * sin(PI * min(1, v * 0.86 + 0.08)); }); ball(g, NI.w, P[3][0], P[3][1] + 2, 3.6, 5); g.globalAlpha = 1; } });
X.kind('ni_helm', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f / 0.6), b = u01((f - 0.6) / 0.4), X0 = p.fx * 16 + 8 + (x - p.fx * 16 - 8) * u + 20 * b * (x > p.fx * 16 ? 1 : -1), Y0 = p.fy * 16 - 2 + (y - 8 - p.fy * 16) * u - 24 * sin(PI * u) - 20 * sin(PI * b * 0.8); at(g, X0, Y0, f * 20, 1.2, function () { g.globalAlpha = 1 - u01((b - 0.5) * 2); g.fillStyle = NI.k; g.beginPath(); g.arc(0, 1, 9.4, PI, 0); g.lineTo(11, 5); g.lineTo(-11, 5); g.closePath(); g.fill(); g.fillStyle = '#a8b2c2'; g.beginPath(); g.arc(0, 1, 8, PI, 0); g.lineTo(8, 2); g.lineTo(-8, 2); g.closePath(); g.fill(); g.fillStyle = '#6a7484'; g.fillRect(-10, 1.6, 20, 2.4); g.fillStyle = NI.r; poly(g, [-1.6, -7, 1.6, -7, 0, -15]); }); g.globalAlpha = 1; } });
both(function (big) { K.reg('nick', big, { motion: big ? '컵 셋을 섞고 투구를 훔쳐 던지기' : '얼음과자 셋을 내밀고 값 챙기기',
  cast: function (c) { open(c).dim(c.Z + 1).castPose(NI.o).sfx('step'); var q = tgt(c), s = q.x < c.ux ? -1 : 1; c.q0 = q; c.fx('f1e_field', { x: q.x, y: q.y, r: 28, c: NI.y, hit: c.Z, dur: c.Z + 1.6 }); if (big) { c.at(0.1, function () { c.fx('ni_cups', { x: (c.ux + q.x) / 2, y: (c.uy + q.y) / 2, op: 0.95, dur: c.Z - 0.3 }); }); [0.3, 0.5, 0.7, 0.9].forEach(function (t) { c.at(t, function () { c.sfx('tap'); }); }); c.at(c.Z - 0.36, function () { c.sfx('swoosh'); c.fx('ni_tail', { x: q.x + s * 2, y: q.y, s: s, dur: 0.9 }); c.fx('ni_helm', { x: q.x, y: q.y, fx: q.x + s * 2, fy: q.y, dur: 0.6 }); }); } else c.fx('ni_fan', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.T[0] + 0.05 })); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 var q = c.q0; if (big && !i) { c.boom('guard').shake(0.08); c.ring(q.x, q.y - 0.4, 14, NI.y, { dur: 0.3 }); return; } c.boom(L ? 'slam' : 'hit').shake(L ? 0.28 : 0.14).stop(L ? 0.05 : 0.02); chips(c, [NI.y, NI.o, NI.w], L ? 6 : 3); if (L) { c.sfx('coin'); c.fx('ni_coin', { x: c.ux, y: c.uy, fx: q.x, fy: q.y, dur: 0.85 }); if (big) c.fx('impact', { x: q.x, y: q.y - 0.4, r: 28, n: 10, k: 'slash', c: NI.y, dur: 0.4 }); c.fx('f1e_after', { x: q.x, y: q.y, c: NI.y, w: NI.w, big: big, dur: 1.9 }); c.flash(NI.w, 0.06).light(q.x, q.y, 44, NI.y, 0.7, 0.4); } } }); });

// ───────── 레오리오 ─────────
var LE = { b: '#4a7ad0', d: '#2a1c14', br: '#8a5a34', l: '#b88454', w: '#ffffff', r: '#e84a4a', y: '#ffe07a', s: '#ffd8b8' };
function gift(g, k) { if (k === 0) { ball(g, '#6a7080', 0, 0, 6.6, 6.6); ball(g, LE.w, 0, 0, 5.4, 5.4); g.fillStyle = '#c8ccd6'; ring(g, 0, 0, 3.6, 3.6, 0.8); ball(g, '#8a90a0', 0, 0, 1.6); g.fillStyle = LE.w; g.fillRect(4, 1, 9, 4); } else if (k === 1) { at(g, 0, 0, 0.6, 1, function () { ball(g, LE.d, -3.6, 0, 5); ball(g, LE.d, 3.6, 0, 5); g.fillStyle = LE.d; g.fillRect(-3.6, -5, 7.2, 10); ball(g, LE.r, -3.6, 0, 3.8); ball(g, LE.w, 3.6, 0, 3.8); g.fillStyle = LE.r; g.fillRect(-3.6, -3.8, 3.6, 7.6); g.fillStyle = LE.w; g.fillRect(0, -3.8, 3.6, 7.6); }); } else { box(g, LE.d, -4.4, -6, 8.8, 14); box(g, '#8adcf0', -3.4, -1, 6.8, 8); box(g, '#dff6fc', -3.4, -5, 6.8, 4); box(g, LE.d, -2.4, -10, 4.8, 4.4); box(g, LE.y, -1.6, -9.4, 3.2, 3.4); } }
X.kind('le_bag', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.08, 0.25), o = X.ease(u01((el - 0.18) * 6)), i; at(g, q[0], q[1] - 28 + 2 * sin(el * 16) * (1 - u01(el * 2)), 0, 1.15, function () { g.globalAlpha = a; at(g, 0, 0, 0, [1, max(0.12, o)], function () { col(g, LE.d, [-21, 0, -19, -22, 19, -22, 21, 0]); col(g, LE.br, [-19, -1, -17.4, -20, 17.4, -20, 19, -1]); col(g, '#5a3820', [-16, -3, -15, -17, 15, -17, 16, -3]); }); if (o > 0.5) for (i = 0; i < 3; i++) at(g, -11 + i * 11, -7 - 5 * sin(el * 5 + i * 2), 0.2 * (i - 1), 0.9, function () { gift(g, i); }); col(g, LE.d, [-22, -1, 22, -1, 20, 18, -20, 18]); col(g, LE.br, [-20, 0.6, 20, 0.6, 18.4, 16.4, -18.4, 16.4]); col(g, LE.l, [-20, 0.6, 20, 0.6, 19.6, 4, -19.6, 4]); box(g, LE.w, -5.4, 6, 10.8, 8.4); g.fillStyle = LE.r; g.fillRect(-1.1, 7, 2.2, 6.4); g.fillRect(-3.4, 9.1, 6.8, 2.2); }); g.globalAlpha = 1; } });
[0, 1, 2].forEach(function (k) { X.kind('le_gift' + k + '_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f * 2.6), a = 1 - u01((f - 0.7) * 3.3), h = -30 + 18 * u; if (p.uid == null) p.uid = 1; g.globalAlpha = a; if (u < 1) at(g, x - 24 * (1 - u), y + h - 16 * sin(PI * u), u * 7, 1, function () { gift(g, k); }); else if (k === 0) { for (var i = 0; i < 4; i++) { g.fillStyle = '#8a90a0'; ring(g, x, y - 9 + i * 4.4, 10, 4, 3); g.fillStyle = LE.w; ring(g, x, y - 9 + i * 4.4, 9.4, 3.5, 2); } } else { g.fillStyle = k === 1 ? LE.r : '#8adcf0'; star(g, x, y - 12, 15 * (1 - f)); at(g, x, y - 23, 0, 0.8, function () { gift(g, k); }); } g.globalAlpha = 1; } }); });
// 허공에 열린 동그란 구멍에서 튀어나온 주먹
X.kind('le_hole', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.12, 0.2), o = out(el * 7), u = X.ease(u01((el - 0.1) * 6)) * (1 - u01((el - p.dur + 0.25) * 5)), op = u01((el - 0.4) * 5); at(g, x - p.s * 24, y - 17, 0, [p.s, 1], function () { g.globalAlpha = a; ball(g, LE.b, 0, 0, 7.5 * o, 13 * o); ball(g, '#141c34', 0, 0, 5.6 * o, 11 * o); g.fillStyle = LE.w; ring(g, 0, 0, 8.6 * o, 14 * o, 0.9); if (u > 0.05) { box(g, LE.d, 0, -5, 15 * u, 10); box(g, LE.b, 0, -4, 15 * u, 8); box(g, LE.w, 12 * u, -4.4, 4, 8.8); ball(g, LE.d, 16 * u + 4, 0, 7); ball(g, LE.s, 16 * u + 4, 0, 5.8); if (op > 0 && !p.hit) at(g, 16 * u + 10, -4 - 5 * op, 0, 0.8 * op, function () { gift(g, 1); }); else for (var i = 0; i < 3; i++) box(g, '#c89070', 16 * u + 6, -3.6 + i * 2.8, 3.6, 0.8); } }); g.globalAlpha = 1; } });
X.kind('le_fist_go', { L: 1, draw: function (g, p, f, time, V, x, y) { g.globalAlpha = 1 - f; g.fillStyle = LE.y; star(g, x, y - 7, 22 * (1 - f * 0.5)); g.fillStyle = LE.w; star(g, x, y - 7, 12 * (1 - f)); g.globalAlpha = 1; } });
both(function (big) { K.reg('leorio', big, { motion: big ? '가방에 넣은 주먹이 멀리서 나오기' : '가방에서 맞는 약을 골라 던지기',
  cast: function (c) { open(c).dim(c.Z + 0.9).castPose(LE.b).sfx('step'); c.fx('f1e_field', { x: c.ux, y: c.uy, r: 50, c: LE.b, hit: c.Z, dur: c.Z + 1.6 }); c.fx('le_bag', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z + 0.5 })); c.at(0.2, function () { c.sfx('open').shake(0.12); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (!i) { c.boom('heal').shake(0.08).ring(c.ux, c.uy + 0.2, 56, LE.b, { dur: 0.6, w: 3 }).light(c.ux, c.uy, 56, LE.b, 0.6, 0.6); c.who(true, function (x, y) { c.ring(x, y + 0.2, 13, LE.b, { dur: 0.45, rise: 7 }); c.burst(x, y - 0.4, [LE.b, LE.w, LE.y], 5, { spd: 24, up: 34, life: 0.7, grav: -6 }); }, 6); if (big) c.at(c.Z - c.T[0] - 0.2, function () { c.who(true, function (x, y, j, u) { if (u && u.id === c.u.id) return; c.fx('le_hole', { x: x, y: y, s: j % 2 ? -1 : 1, dur: 0.95 }); }, 5); c.sfx('blink'); }); return; } c.boom('buff').shake(0.1); c.sfx('swoosh'); if (L) { c.fx('f1e_after', { x: c.ux, y: c.uy, c: LE.b, w: LE.w, nocrack: 1, quiet: 1, dc: ['#3a5a9a', '#8ab0ec', '#ffffff'], dur: 1.8 }); c.flash(LE.w, 0.05); c.who(true, function (x, y) { c.light(x, y, 26, LE.y, 0.5, 0.5); }, 6); } } }); });

// ───────── 히소카 ─────────
var HI = { p: '#ff479e', d: '#53103f', l: '#ffbfde', w: '#ffffff', y: '#ffe38a', s: '#85798e' };
// 줄이 늘어날수록 가늘어지고 양쪽 매듭에만 두께가 남는다.
function hiThread(g, P, w, silk) {
  function edge(c, k) { g.fillStyle = c; band(g, P, function (v) { return w(v) * k; }); }
  edge(HI.d, 1.45); edge(silk ? '#bfa1dc' : HI.p, 1);
  edge(silk ? HI.w : HI.l, silk ? 0.68 : 0.34);
}
function gum(g, A, B, sag, t, lite) {
  var dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy), P = [], n = lite ? 7 : 12;
  if (d < 1) return;
  for (var i = 0; i <= n; i++) {
    var v = i / n, r = sag * sin(PI * v) * (1 + 0.24 * sin(v * 9 - t * 12)) / d;
    P.push([A[0] + dx * v + dy * r, A[1] + dy * v - dx * r]);
  }
  hiThread(g, P, function (v) { return 0.58 + 0.55 * u01(1 - d / 68) + 6 * (v - 0.5) * (v - 0.5); });
  if (!lite && t && d > 12) { var q = P[Math.floor((t % 1) * n)]; ball(g, HI.w, q[0], q[1], 1.3); }
}
function hiBead(g, x, y, r) {
  ball(g, HI.d, x, y, r + 0.95, r * 0.85 + 0.95); ball(g, HI.p, x, y, r, r * 0.85);
  ball(g, HI.w, x - r * 0.35, y - r * 0.36, r * 0.42, r * 0.24);
}
// 남은 이 중 첫 조각만 매듭과 줄을 모두 그린다. 상태가 풀리거나 주인이 바뀐 이는 그 자리에서 뺀다.
X.kind('hi_gum', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = V.vu[p.tid], st = w && K.has(w.u, 'hi_gum'), P = [], i, j, x = 0, y = 0;
  if (!st || !st.mates || w.u.dead || V.sim.result || p.st0 && p.st0 !== st) return;
  p.st0 = st;
  for (i = 0; i < st.mates.length; i++) {
    w = V.vu[st.mates[i]];
    var s = w && K.has(w.u, 'hi_gum');
    if (!s || s.until !== st.until || s.by !== st.by || w.u.dead) continue;
    if (!P.length && w.u.id !== p.tid) return;
    x += w.x; y += w.y; P.push([w.x * 16 + 8, w.y * 16 + 6]);
  }
  var n = P.length, first = P[0], left = st.until - V.sim.t, el = max(0, st.e.dur - left), t = V.calmN ? 0 : el, lite = V.lite || V.fxK < 1;
  if (!n || left <= 0) return;
  x = x * 16 / n + 8; y = y * 16 / n + 6;
  P.forEach(function (q) { q[2] = Math.atan2(q[1] - y, q[0] - x); });
  P.sort(function (a, b) { return a[2] - b[2]; });
  g.globalAlpha = u01((el + 0.04) * 10) * u01(left * 5);
  var slack = u01((left - 0.4) * 1.6);
  for (i = 0; i < (n === 2 ? 1 : n); i++) {
    j = (i + 1) % n;
    gum(g, P[i], P[j], slack * (7 + 4 * sin(t * 6 + i)), t && t * 1.7 + i * 0.3, lite);
  }
  w = V.vu[st.by];
  var cast = V.skLast[st.by], tip = cast && cast.hiFinger;
  if (w && !w.u.dead && tip && tip.t < tip.hit + 0.05) {
    var k = u01((tip.t - tip.hit + 0.14) / 0.14), a = 0.5 - 1.1 * k, h = 3 + 4 * k;
    gum(g, [w.x * 16 + 22 + h * cos(a) + 14 * sin(a), w.y * 16 - 13 + h * sin(a) - 14 * cos(a)], first, 14 * slack, t, lite);
  }
  P.forEach(function (q, i) { hiBead(g, q[0], q[1], 3.6 + (t ? 0.65 * sin(t * 8 - i) : 0)); });
  g.globalAlpha = 1;
} });
// 들고 있는 줄을 양쪽으로 휘감고 첫 박자에 놓는다.
X.kind('hi_reel', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), u = V.calmN ? 0.8 : X.ease(f), n = V.lite || V.fxK < 1 ? 14 : 22;
  g.globalAlpha = env(f, 1, 0.13, 0.22) * (p.big ? 0.74 : 1);
  for (var s = -1; s <= 1; s += 2) {
    var P = [];
    for (var i = 0; i <= n; i++) {
      var v = i / n, z = v * (1.5 + 4.1 * u), r = (26 + 17 * u) * sin(z * 0.5);
      P.push([q[0] + s * (17 + r * cos(z - 1.8)), q[1] - 22 + 22 * u * sin(z - 1.1) + 18 * u]);
    }
    hiThread(g, P, function (v) { return 0.9 + 1.3 * v * v; }); hiBead(g, P[n][0], P[n][1], 3.8);
  }
  g.globalAlpha = 1;
} });
X.kind('hi_finger', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.2), k = u01((el - p.hit + 0.14) / 0.14); at(g, q[0] + 14, q[1] - 17, 0.5 - 1.1 * k, 1, function () { g.globalAlpha = a; [[HI.d, 1.2], ['#ffe6da', 0]].forEach(function (C) { var o = C[1]; ball(g, C[0], 0, 4, 5 + o, 5 + o); g.fillStyle = C[0]; band(g, [[1, 2], [4, -6], [3 + 4 * k, -13]], function (v) { return 2 - 0.6 * v + o; }); band(g, [[-2, 2], [-4, -2]], function () { return 1.6 + o; }); }); ball(g, HI.p, 3 + 4 * k, -14, 3.2); }); g.globalAlpha = 1; } });
// 카드 한 장: 무늬 없는 뒷면
X.kind('hi_card', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), a = env(f, 1, 0.12, 0.2); at(g, q[0] - 13, q[1] - 19 - (V.calmN ? 0 : 3 * sin(f * 6)), -0.25, [V.calmN ? 1 : Math.max(0.15, Math.abs(cos(f * 7))), 1], function () { g.globalAlpha = a; box(g, HI.d, -7, -10, 14, 20); box(g, HI.w, -6, -9, 12, 18); box(g, HI.p, -4.6, -7.6, 9.2, 15.2); g.fillStyle = HI.l; poly(g, [0, -6, 3.6, 0, 0, 6, -3.6, 0]); }); g.globalAlpha = 1; } });
// 가운데 비치는 천은 윗단부터 걷고, 늦게 따라오는 주름만 양쪽에 남긴다.
X.kind('hi_cloth', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), el = p.t, u = out(el / 0.48), o = X.ease(u01((el - p.off) / 0.42)), a = env(el, p.dur, 0.14, 0.38);
  var n = V.lite || V.fxK < 1 ? 10 : 22, t = V.calmN ? 0 : el, i, v;
  for (var s = -1; s <= 1; s += 2) {
    var A = [], B = [];
    for (i = 0; i <= n; i++) {
      v = i / n;
      var z = 13 * v - 5 * t + s, r = sin(v * PI), x = (14 + 37 * u) * v + o * (36 - 32 * v + 2 * sin(t * 5));
      var y = 19 * r - 17 * v + 4 * sin(z) * r - 24 * (1 - u);
      A.push([q[0] + s * x, q[1] + y - 24 - 8 * o]);
      B.push([q[0] + s * (x + 4 * v + 6 * r * (1 - o) + 3 * o * sin(5 * t + s)), q[1] + y + 12 + 10 * v + 5 * sin(z + 2) * r + 10 * o]);
    }
    for (i = 1; i <= n; i++) {
      v = i / n;
      g.globalAlpha = a * (0.18 + 0.56 * v * v + 0.18 * o);
      var m = A[i - 1], b = B[i - 1], h = A[i], d = B[i];
      col(g, cos(13 * v - 5 * t + s) < -0.2 ? '#b294d6' : HI.w, [m[0],m[1],h[0],h[1],d[0],d[1],b[0],b[1]]);
    }
    for (i = 2; i < n; i += 4) {
      m = A[i]; b = B[i]; d = B[i + 1];
      g.globalAlpha = a * (0.2 + 0.42 * o);
      col(g, HI.w, [m[0], m[1], d[0], d[1], b[0], b[1]]);
    }
    g.globalAlpha = a;
    hiThread(g, A, function (v) { return 1.4 + 2.4 * sin(PI * v); }, true);
    hiThread(g, B, function (v) { return 1.35 + 0.75 * sin(v * PI * 3); });
    g.fillStyle = HI.y;
    for (i = 0; i <= n; i += n / 2) star(g, B[i][0], B[i][1], i === n ? 5 : 3);
  }
  g.globalAlpha = 1;
} });
// 바위는 줄에 매단 채 멈췄다가 마지막에만 함께 끌려간다.
X.kind('hi_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = V.calmN ? 0 : f, pull = u01((f - 0.44) / 0.56), r = 1 - pull * pull * pull;
  g.globalAlpha = u01(f * 5);
  for (var s = -1; s <= 1; s += 2) {
    var X0 = x + s * (V.calmN ? 36 : 42 + 7 * sin(t * PI)) * r, Y0 = y - 5 - (14 + s * 12 + 8 * sin(6 * t)) * r;
    gum(g, [X0, Y0], [x, y - 3], s * 11 * (1 - pull), t, true);
    at(g, X0, Y0, s * (t * 2 + pull), 0.88, function () {
      col(g, '#2c1739', [-17,9,-19,-5,-8,-17,8,-17,18,-5,16,10,0,15]);
      col(g, HI.s, [-15,8,-17,-4,-7,-15,7,-15,16,-4,14,8,0,13]);
      col(g, '#ede2f4', [-17,-4,-7,-15,7,-15,0,-5]);
      col(g, '#483555', [0,-5,16,-4,14,8,0,13,-4,3]);
      hiThread(g, [[-17,-3],[0,3],[16,-2]], function () { return 2.6; });
      hiThread(g, [[-7,-15],[0,3],[2,13]], function () { return 1.6; });
      hiBead(g, 0, 3, 4);
    });
  }
  g.globalAlpha = 1;
} });
X.kind('hi_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var lite = V.lite || V.fxK < 1 || V.calmN, n = lite ? 8 : 11, u = out(f * 3.8), back = out((f - 0.38) * 1.9), a = u01((1 - f) * 3.5), t = V.calmN ? 0 : f;
  y -= 4;
  for (var i = 0; i < n; i++) {
    var z = i * PI * 2 / n + 0.16 + t * 0.5, r = (34 + 20 * hs(i, 3)) * (p.big ? 1.2 : 0.9) * (V.calmN ? 0.75 : 1);
    var R = r * u * (1 - 0.94 * back), dx = cos(z), dy = sin(z) * 0.74, h = (i % 2 ? 1 : -1) * R * (0.24 - 0.5 * t);
    g.globalAlpha = a;
    if (R > 3) {
      hiThread(g, [[x,y],[x+dx*R*0.42-dy*h,y+dy*R*0.42+dx*h],[x+dx*R,y+dy*R]], function (v) { return 1.2 + (1 - v) * (p.big ? 6.4 : 4.6); }, p.big && i % 2);
      hiBead(g, x + dx * R, y + dy * R, 3.8 - 2 * back);
    }
    if (!V.calmN && f > 0.2 && (!lite || i % 2)) {
      var d = r * (0.75 + t * 0.46), b = 56 * t * t - 37 * t;
      if (p.big && i % 2) U.facet(g, 1, [HI.d,'#574669',HI.s,HI.w], x + dx * d, y + dy * d + b, 7, t * 4 + i, t, a);
      else hiBead(g, x + dx * d, y + dy * d + b, 1.8);
    }
  }
  g.globalAlpha = a;
  g.fillStyle = p.big ? HI.y : HI.w; star(g, x, y, (p.big ? 29 : 21) * (1 - f));
  g.globalAlpha = 1;
} });
// 마지막 박자에 새로 범위에 들어온 이와 실제로 서로 당겨지는 이를 구별한다.
function hiFocus(c) {
  var x = 0, y = 0, n = 0;
  (c.linked || []).forEach(function (id) {
    var w = c.V.vu[id], s = w && K.has(w.u, 'hi_gum');
    if (!s || s.by !== c.u.id || w.u.dead) return;
    x += w.x; y += w.y; n++;
  });
  if (!n) tpts(c).forEach(function (q) { x += q[0]; y += q[1]; n++; });
  return { x: n ? x / n : c.ux, y: n ? y / n : c.uy };
}
// 8.9.32 잔손질: 튕긴 뒤의 여운. 분홍 섬광과 고리, 바닥의 끈적한 자국, 튀어 오른 껌 방울이 천천히 가라앉는다
X.kind('hi_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, S2 = p.big ? 1.3 : 1, i, q; if (!B) return;
  q = 1 - u01((el - p.dur + 0.8) / 0.8); B.soft(g, x, y + 5, 40 * S2, '#1a0614', 0.4 * q, 0.5); B.glow(g, x, y + 5, 34 * S2, HI.p, 0.3 * q * (1 - u01(el / 1.6)), 0.5);
  if (el < 0.16) B.glow(g, x, y - 6, 60 * S2, '#ffffff', (1 - el / 0.16) * 0.6);
  if (el < 0.7) { q = el / 0.7; B.ring(g, x, y + 4, (10 + 62 * B.out(q)) * S2, HI.w, (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) B.ring(g, x, y + 4, (8 + 46 * B.out((el - 0.08) / 0.62)) * S2, HI.p, (1 - q) * 0.75, { w: 2 }); }
  for (i = 0; i < (V.lite ? 5 : 11); i++) { q = u01(el / (0.9 + 0.8 * hs(i, 2))); if (q >= 1) continue; var an = hs(i, 3) * PI * 2, d = (16 + 34 * hs(i, 4)) * S2 * B.out(q), bx = x + cos(an) * d, by = y - 4 + sin(an) * d * 0.55 - 40 * hs(i, 5) * 4 * q * (1 - q); g.save(); g.globalAlpha *= 1 - q * q; hiBead(g, bx, by, 1.8 + 1.8 * hs(i, 6)); g.restore(); }      // 튀어 오른 껌 방울
  if (!V.lite) B.embers(g, x, y + 8, 60 * S2, 40, time * 0.6, 7, HI.l, 8, sin(PI * u01(el / p.dur))); } });
both(function (big) { K.reg('hisoka', big, { motion: big ? '천으로 가려 붙이고 바위째 당기기' : '껌 줄로 이어 손가락으로 튕기기',
  cast: function (c) {
    open(c).castPose(HI.p).sfx('swoosh').dim(c.Z + 1); if (K.G) K.G.buzz(c, 16);
    var q = { id: c.u.id, x: c.ux, y: c.uy };
    c.hi = [];
    function add(k, o) { o.battleOnly = 1; var p = c.fx(k, on(q, o)); c.hi.push(p); return p; }
    add('hi_reel', { big: big, dur: c.T[0] + 0.12 });
    if (big) add('hi_cloth', { off: c.T[0] - 0.2, dur: c.Z - 0.47 });
    c.hiFinger = add('hi_finger', { hit: c.Z - 0.05, dur: c.Z + 0.35 });
    add('hi_card', { dur: c.Z + 0.3 });
    if (big) c.at(c.Z - 0.8, function () {
      if (!c.hi) return;
      var aim = hiFocus(c);
      c.sfx('charge'); c.hi.push(c.fx('hi_rock', { x: aim.x, y: aim.y, dur: 0.8, battleOnly: 1 }));
    });
  },
  cancel: function (c) { c.hi.forEach(function (p) { if (p) p.t = p.dur; }); c.hi = null; },
  beat: function (c, i, L) {
    if (!L) { c.linked = c.ids; c.boom('close').shake(0.14).light(c.ux, c.uy, 40, HI.p, 0.5, 0.3); if (K.G) K.G.buzz(c, [20, 30, 20]); chips(c, [HI.p, HI.l], 3); return; }
    var aim = hiFocus(c);
    c.fx('hi_snap', { x: aim.x, y: aim.y, big: big, dur: 0.75 });
    c.fx('hi_after', { x: aim.x, y: aim.y, big: big, dur: 2 }); c.boom('slam').boom('quakeHit').shake(big ? 0.45 : 0.32).stop(0.08).flash(HI.w, 0.08).light(aim.x, aim.y, 44, HI.p, 0.75, 0.4); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); chips(c, [HI.p, HI.l, HI.w], 7);
  } }); });

// ───────── 닥터 둠 ─────────
var DM = { g: '#5aff7a', d: '#143a20', c: '#2f6a3e', m: '#9aa4b0', w: '#f0fff0', k: '#10181a', y: '#ffd86a' };
function cloak(g, look, fire) { g.fillStyle = DM.k; g.beginPath(); g.moveTo(-6, -36); g.quadraticCurveTo(-22, -18, -21, 12); g.lineTo(-12, 7); g.lineTo(-4, 13); g.lineTo(5, 7); g.lineTo(14, 13); g.lineTo(20, 9); g.quadraticCurveTo(20, -18, 6, -36); g.closePath(); g.fill(); g.fillStyle = DM.c; g.beginPath(); g.moveTo(-5, -34); g.quadraticCurveTo(-19, -18, -18.6, 8); g.lineTo(-12, 4); g.lineTo(-4, 10); g.lineTo(5, 4); g.lineTo(14, 10); g.lineTo(17.6, 7); g.quadraticCurveTo(17, -18, 5, -34); g.closePath(); g.fill(); ball(g, DM.k, 0, -36, 9.6, 10.4); ball(g, DM.c, 0, -36.6, 8.2, 9); g.fillStyle = DM.k; band(g, [[0, -46], [1 + look, -37], [0, -28]], function () { return 1; }); g.fillStyle = DM.g; band(g, [[-8, -30], [0, -27.4], [8, -30]], function () { return 0.9; }); [-1, 1].forEach(function (q) { col(g, DM.k, [q * 7, -30, q * 19, -28, q * 21, -19, q * 9, -21]); col(g, DM.m, [q * 8.6, -28.6, q * 17.6, -26.8, q * 19, -20.8, q * 10, -22.4]); }); if (fire > 0) { ball(g, DM.m, 13, -26, 3.4); var a = g.globalAlpha; g.globalAlpha = a * 0.4; ball(g, DM.g, 14, -31, 11 * fire); g.globalAlpha = a; ball(g, DM.g, 14, -31, 6 * fire); ball(g, DM.w, 14, -31, 3 * fire); } }
X.kind('dm_three', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.12, 0.3), i, n = p.pt.length; p.pt.forEach(function (o, i) { var u = X.ease(u01((el - 0.05) / (p.at[0] - 0.4))), X0 = p.sx * 16 + 8 + (x + o[0] - p.sx * 16 - 8) * u, Y0 = p.sy * 16 + 8 + (y + o[1] - p.sy * 16 - 8) * u, s = o[0] > 0 ? -1 : 1, fi = u01((el - p.at[0] + 0.35) * 4), T = p.at[min(i, p.at.length - 1)], b = el - T; if (b > -0.04 && b < 0.34) { var bx = X0 + s * 10, by = Y0 - 21; [[DM.d, 6], [DM.g, 4.2], [DM.w, 1.8]].forEach(function (C) { g.globalAlpha = a * (1 - u01((b - 0.12) * 5)); g.fillStyle = C[0]; band(g, [[bx, by], [(bx + x) / 2, (by + y) / 2], [x, y]], function (v) { return C[1] * (0.7 + 0.5 * v); }); }); } at(g, X0, Y0 + 2 * Math.abs(sin(u * PI * 4)), 0, [s * 0.7, 0.7], function () { g.globalAlpha = a; cloak(g, i === 1 && el > p.at[0] - 0.2 ? 2 : 0, fi); }); }); g.globalAlpha = 1; } });
// 네 귀퉁이가 다스리는 땅: 초록 기계 무늬와 내려앉는 가운데
X.kind('dm_land', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.3, 0.6), i, R = 46, Ry = 32, b = el - p.hit, t = V.calmN ? 0 : el; g.globalAlpha = a * 0.62; box(g, DM.d, x - R, y + 5 - Ry, R * 2, Ry * 2); if (b > 0) { var s = out(b * 5); g.globalAlpha = a * 0.95; box(g, DM.k, x - 34 * s, y + 5 - 22 * s, 68 * s, 44 * s); box(g, '#1c5a2c', x - 34 * s + 4, y + 9 - 22 * s, 68 * s - 8, max(0, 44 * s - 6)); } g.fillStyle = DM.g; g.globalAlpha = a * (0.75 + 0.2 * sin(t * 6)); [[R, 1.6], [R - 7, 0.9]].forEach(function (q) { var r = q[0], ry = Ry - (R - r) * 0.7; g.fillRect(x - r, y + 5 - ry, r * 2, q[1]); g.fillRect(x - r, y + 5 + ry - q[1], r * 2, q[1]); g.fillRect(x - r, y + 5 - ry, q[1], ry * 2); g.fillRect(x + r - q[1], y + 5 - ry, q[1], ry * 2); }); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s, k) { at(g, x + s[0] * 20, y + 5 + s[1] * 13, 0, [1, 0.68], function () { at(g, 0, 0, (k % 2 ? -1 : 1) * t * 1.4, 1, function () { ring(g, 0, 0, 10, 10, 1.6); for (i = 0; i < 8; i++) at(g, 0, 0, i * PI / 4, 1, function () { g.fillRect(9, -1.4, 4, 2.8); }); }); }); }); g.globalAlpha = 1; } });
X.kind('dm_throne', { L: 0, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.2, 0.4) * (1 - 0.45 * u01((el - 2) * 1.5)), up = out(el * 4); at(g, q[0], q[1] + 11, 0, [0.8, up * 0.8], function () { g.globalAlpha = a; col(g, DM.k, [-19, 3, -19, -40, -13, -54, -8, -46, 0, -60, 8, -46, 13, -54, 19, -40, 19, 3]); col(g, '#5a6a62', [-17, 1.6, -17, -39, -12.8, -49, -8, -42.6, 0, -55, 8, -42.6, 12.8, -49, 17, -39, 17, 1.6]); col(g, '#7c8c84', [-15, 0, -15, -38, -12, -43, -11, 0]); col(g, DM.c, [-9, -4, -9, -36, 0, -44, 9, -36, 9, -4]); box(g, DM.k, -23, -15, 8, 18); box(g, DM.k, 15, -15, 8, 18); box(g, '#7c8c84', -21.6, -13.6, 5.2, 15); box(g, '#7c8c84', 16.4, -13.6, 5.2, 15); }); g.globalAlpha = 1; } });
X.kind('dm_pillar', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 5), a = 1 - u01((f - 0.45) * 1.9), t = V.calmN ? 0 : f; p.pt.forEach(function (o, i) { var X0 = x + o[0], Y0 = y + o[1] + 8; [[DM.d, 12], [DM.g, 9], [DM.w, 4]].forEach(function (C) { g.globalAlpha = a * 0.92; g.fillStyle = C[0]; g.beginPath(); g.moveTo(X0 - C[1], Y0); for (var k = 1; k <= 6; k++) g.lineTo(X0 - C[1] * (0.9 + 0.2 * sin(k * 2 + t * 30 + i)), Y0 - 16 * k * u); for (k = 6; k >= 0; k--) g.lineTo(X0 + C[1] * (0.9 + 0.2 * sin(k * 2.4 + t * 30)), Y0 - 16 * k * u); g.closePath(); g.fill(); }); }); g.globalAlpha = 1; } });
X.kind('dm_gears', { L: 1, draw: function (g, p, f, time, V, x, y) { for (var i = 0; i < 6; i++) { var z = -PI / 2 + (i - 2.5) * 0.55, r = 34 * out(f * 1.6), Y0 = y - 6 + sin(z) * r + 60 * f * f; at(g, x + cos(z) * r, Y0, f * 9 + i, 1, function () { g.globalAlpha = 1 - u01((f - 0.6) * 2.5); g.fillStyle = DM.k; for (var k = 0; k < 6; k++) at(g, 0, 0, k * PI / 3, 1, function () { g.fillRect(2, -1.7, 5, 3.4); }); ball(g, DM.k, 0, 0, 5); ball(g, i % 2 ? DM.m : DM.y, 0, 0, 3.8); ball(g, DM.k, 0, 0, 1.4); }); } g.globalAlpha = 1; } });
// 8.9.36 공용 바닥과 여운을 거두고 둠의 것으로 (바닥): 인형들이 선 자리를 잇는 초록 불줄이 땅에 그어지고, 터진 뒤에는 그 줄이 낙인처럼 검게 타서 식는다. 튄 톱니와 나사가 흩어져 남는다
X.kind('dm_brand', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8), k = u01(el / 0.5), b = el - p.hit, hot = b < 0 ? 1 : 1 - u01(b / 1.6), n = p.pt.length, i, j, t = V.calmN ? 0 : time; if (!B) return;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, 64, '#04100a', 0.5, 0.62); B.glow(g, x, y + 5, 50, DM.g, 0.16 * hot + 0.04, 0.62);
  for (i = 0; i < n; i++) { var A = p.pt[i], C = p.pt[(i + 1) % n], ax = x + A[0], ay = y + 6 + A[1] * 0.8, cx = x + C[0], cy = y + 6 + C[1] * 0.8, ex = ax + (cx - ax) * k, ey = ay + (cy - ay) * k, P = [[ax, ay], [(ax + ex) / 2, (ay + ey) / 2], [ex, ey]];
    g.globalAlpha = fade * 0.85; g.fillStyle = '#060c08'; band(g, P, function () { return 2.4; }); g.globalAlpha = fade * (0.25 + 0.75 * hot); g.fillStyle = DM.g; band(g, P, function () { return 1.1 + 0.3 * sin(t * 9 + i); }); g.globalAlpha = fade * hot * 0.9; g.fillStyle = DM.w; band(g, P, function () { return 0.35; });
    g.globalAlpha = fade; B.glow(g, ax, ay, 9, DM.g, 0.6 * hot + 0.1); if (b < 0) { var rv = (t * 0.8 + i / n) % 1; B.glow(g, ax + (cx - ax) * rv * k, ay + (cy - ay) * rv * k, 6, DM.w, 0.8); } }
  if (b > 0) { for (j = 0; j < 9; j++) { var an = j * 2.4, rr = 14 + 36 * hs(j, 3), v = u01(b / 0.5), gx = x + cos(an) * rr * B.out(v), gy = y + 6 + sin(an) * rr * 0.6 * B.out(v) - 14 * sin(PI * v) * (1 - v), al = 1 - u01((b - 1.6) / 1); g.save(); g.translate(gx, gy); g.rotate(j + v * 7); g.scale(1, v >= 1 ? 0.6 : 1); g.globalAlpha = fade * al; g.fillStyle = DM.k; if (j % 3) { for (i = 0; i < 6; i++) { g.save(); g.rotate(i * PI / 3); g.fillRect(1.4, -1.1, 3, 2.2); g.restore(); } ball(g, DM.k, 0, 0, 3.2); ball(g, j % 2 ? DM.m : DM.y, 0, 0, 2.3); ball(g, DM.k, 0, 0, 0.9); } else { g.fillRect(-3, -1, 6, 2); g.fillStyle = DM.m; g.fillRect(-2.4, -0.5, 4.8, 1); } g.restore(); }
    g.globalAlpha = fade; if (!V.lite) B.embers(g, x, y + 10, 90, 50, t, 9, DM.g, 10, hot); }
  g.restore(); } });
both(function (big) { K.reg('doom', big, { motion: big ? '의자에 앉아 네 기둥으로 땅 다스리기' : '똑같은 셋이 에워싸 초록 불 모으기',
  cast: function (c) { open(c).dim(c.Z + 2.2).castPose(DM.g).sfx('dark'); var P = big ? [[-46, -26], [46, -26], [46, 38], [-46, 38]] : [[-44, 22], [0, -36], [44, 22]]; c.P = P; c.fx('dm_brand', { x: c.cx, y: c.cy, pt: P, hit: c.Z, dur: c.Z + 2.6 }); if (big) { c.fx('dm_land', { x: c.cx, y: c.cy, hit: c.Z, dur: c.Z + 1.1 }); c.wash('#143a20', 0.2, c.Z); } c.fx('dm_three', { x: c.cx, y: c.cy, sx: c.ux, sy: c.uy, pt: P, at: big ? [c.T[1]] : c.T, dur: big ? c.Z + 0.1 : c.Z + 0.35 }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (big && !i) { c.boom('press').shake(0.16); return; } if (big && L) { c.fx('dm_pillar', { x: c.cx, y: c.cy, pt: c.P, dur: 0.9 }); bang(c, true, 'boom', c.cx, c.cy, DM.w, [DM.g, DM.w, DM.c], -PI / 2, 3); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.16); }); return; } c.boom('thunder').shake(L ? 0.28 : 0.18).stop(0.03); chips(c, [DM.g, DM.w], 4); c.light(c.cx, c.cy, 50, DM.g, 0.7, 0.3); if (L) { c.fx('shock', { x: c.cx, y: c.cy + 0.2, r0: 8, r: 44, w: 5, c: DM.g, dust: DM.w, dur: 0.45 }); c.boom('quakeHit').flash(DM.w, 0.06).stop(0.06); } } }); });

// ───────── 우르키오라 ─────────
var UQ = { g: '#5af0a0', d: '#0e2a20', k: '#0c1214', w: '#f4fffa', m: '#e8ece8' };
// 8.9.32 잔손질 (붓은 K.G): 달무리와 달빛, 손끝 점의 빛과 모여드는 줄, 굵은 빛줄기의 번짐과 흰 심, 번개 창의 빛, 하얗게 부푼 뒤의 고리와 재
X.kind('uq_moon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.5, 0.45), Y = y - 48; if (K.G) { K.G.glow(g, x, Y, 84, UQ.m, 0.3 * a); K.G.glow(g, x, Y, 52, '#ffffff', 0.25 * a); K.G.pool(g, x, y + 6, 44, UQ.g, 0.3 * a); } else { g.globalAlpha = a * 0.16; ball(g, UQ.m, x, Y, 60); } g.globalAlpha = a * 0.94; ball(g, '#c4ccc4', x, Y, 39); ball(g, UQ.m, x - 1, Y - 1, 37.4); g.globalAlpha = a * 0.5; ball(g, '#ffffff', x - 10, Y - 12, 20, 16); g.globalAlpha = a * 0.94; g.globalAlpha = a * 0.35; ball(g, '#a8b4ac', x - 12, Y - 9, 8, 6); ball(g, '#a8b4ac', x + 14, Y + 12, 6, 5); g.globalAlpha = 1; } });
// 달 앞에 멈춘 박쥐 날개의 가는 그림자
X.kind('uq_wings', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.35, 0.3), o = X.ease(u01(el * 1.6)), Y = y - 41 - 5 * sin(el * 1.4); at(g, x, Y, 0, 1, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { at(g, 0, 0, 0, [s * (0.25 + 0.75 * o), 1], function () { g.fillStyle = UQ.k; g.beginPath(); g.moveTo(3, -5); g.quadraticCurveTo(24, -34, 56, -29); g.quadraticCurveTo(50, -14, 56, 4); g.quadraticCurveTo(43, -5, 37, 11); g.quadraticCurveTo(28, -1, 20, 13); g.quadraticCurveTo(15, 3, 3, 9); g.closePath(); g.fill(); g.fillStyle = '#2c4038'; band(g, [[4, -4], [26, -27], [54, -28]], function () { return 0.8; }); band(g, [[26, -26], [34, -8], [37, 8]], function () { return 0.6; }); band(g, [[22, -23], [22, -4], [20, 10]], function () { return 0.6; }); }); }); if (K.G) K.G.glow(g, 0, 2, 9, UQ.g, 0.5); g.fillStyle = UQ.k; g.beginPath(); g.ellipse(0, 2, 3.4, 7, 0, 0, 7); g.fill(); });      /* 8.9.36 몸과 머리는 그리지 않는다: 날개와 날개 뿌리의 작은 어둠만 */ g.globalAlpha = 1; } });
X.kind('uq_dot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, k = X.ease(u01(el / p.hit)), a = env(el, p.dur, 0.2, 0.06), X0 = x + 24 * p.s, Y0 = y - 43 - 5 * sin(el * 1.4), r = 2 + 10 * k, i; if (K.G) { K.G.glow(g, X0, Y0, r * 3.4, UQ.g, 0.5 * a); K.G.lines(g, X0, Y0, r + 6 + 30 * (1 - k), r + 14 + 50 * (1 - k), 12, 3, UQ.g, a * (0.2 + 0.5 * k), 1); if (k > 0.8) K.G.flare(g, X0, Y0, r + 40 * (k - 0.8), UQ.w, (k - 0.8) / 0.2, 0.3); } g.globalAlpha = a; ball(g, UQ.k, X0, Y0, r + 3); ball(g, UQ.g, X0, Y0, r); ball(g, UQ.w, X0, Y0, r * 0.5); g.fillStyle = UQ.k; ring(g, X0, Y0, r + 7 * (1 - k) + 4, r + 7 * (1 - k) + 4, 1.4); for (i = 0; i < 2; i++) { g.fillStyle = UQ.g; g.globalAlpha = a * k; g.fillRect(x - 3 + i * 4.6, Y0 - 12, 1, 8); } g.globalAlpha = 1; } });
X.kind('uq_beam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, x0 = p.fx * 16 + 8 + 24 * p.s, y0 = p.fy * 16 - 37, dx = x - x0, dy = y - 2 - y0, D = Math.sqrt(dx * dx + dy * dy), q = u01(el / 0.09), a = 1 - u01((el - 0.42) * 3), L = (D + 58) * q, w = 13 * (1 - 0.7 * u01((el - 0.3) * 3)); frame(g, x0, y0, Math.atan2(dy, dx), function () { if (K.G) { var i2; for (i2 = 0; i2 < 5; i2++) K.G.glow(g, L * (i2 + 0.5) / 5, 0, w * 3, UQ.g, 0.4 * a); K.G.flare(g, 0, 0, 24 * a + 4, UQ.w, a, el * 9); if (!V.lite) K.G.sparks(g, D, 0, u01(el / 0.6), 5, UQ.g, { n: 14, r: 44, grav: 0, up: 0, len: 9 }); } [[UQ.k, 1.4], [UQ.d, 1.15], [UQ.g, 0.9], [UQ.w, 0.42]].forEach(function (C) { g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, -w * C[1] * 0.5); g.lineTo(L - 12, -w * C[1]); g.quadraticCurveTo(L + 8 * C[1], 0, L - 12, w * C[1]); g.lineTo(0, w * C[1] * 0.5); g.closePath(); g.fill(); }); }); g.globalAlpha = 1; } });
X.kind('uq_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var a = 1 - u01((f - 0.5) * 2), u = out(f * 8); if (K.G) { g.save(); g.globalAlpha *= a; K.G.soft(g, x, y + 7, 44, '#060c0a', 0.5, 0.5); K.G.glow(g, x + cos(p.a) * 26, y + 7 + sin(p.a) * 26, 40, UQ.g, 0.3 * (1 - f), 0.4); if (!V.lite) { K.G.embers(g, x + cos(p.a) * 26, y + 12, 80, 40, time, 5, UQ.g, 9, 1 - f); } g.restore(); } frame(g, x, y + 7, p.a, function () { g.globalAlpha = a * 0.9; g.fillStyle = UQ.k; poly(g, [-16, 0, 6, -6, 58 * u, -3, 70 * u, 0, 58 * u, 3, 6, 6]); g.fillStyle = UQ.g; poly(g, [-10, 0, 6, -2.6, 54 * u, -1, 62 * u, 0, 54 * u, 1, 6, 2.6]); }); g.globalAlpha = 1; } });
function spear(g, L, t) { bolt(g, -L / 2, 0, L / 2, 0, 5.6, [UQ.d, UQ.d], 3 + Math.floor(t * 14), 9); bolt(g, -L / 2, 0, L / 2, 0, 3.4, [UQ.g, UQ.w], 3 + Math.floor(t * 14), 9); g.fillStyle = UQ.g; poly(g, [L / 2 - 12, -7, L / 2 + 14, 0, L / 2 - 12, 7, L / 2 - 6, 0]); g.fillStyle = UQ.w; poly(g, [L / 2 - 6, -3, L / 2 + 10, 0, L / 2 - 6, 3]); }
X.kind('uq_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, x0 = p.fx * 16 + 8, y0 = p.fy * 16 - 39, th = p.hit - 0.16, k = X.ease(u01(el / (th - 0.2))), q = u01((el - th) / 0.16), z = Math.atan2(y - 6 - y0, x - x0), b = el - p.hit, t = V.calmN ? 0 : el; if (K.G) { var sa = 1 - u01((b - p.stay) * 9), sx = x0 + (x - x0) * q * q, sy = y0 + (y - 14 - y0) * q * q; K.G.glow(g, sx, sy, 20 + 30 * k, UQ.g, 0.45 * sa); if (b > 0 && b < 0.3) K.G.ring(g, x, y + 4, 6 + 30 * K.G.out(b / 0.3), UQ.w, 1 - b / 0.3, { w: 1.6 }); } g.globalAlpha = 1 - u01((b - p.stay) * 9); at(g, x0 + (x - x0) * q * q, y0 + (y - 14 - y0) * q * q, b > 0 ? z + 0.03 * sin(t * 60) : z, 1, function () { spear(g, 12 + 66 * k, t); }); g.globalAlpha = 1; } });
// 소리 없이 하얗게 부푸는 먼 곳, 늦게 오는 바람
X.kind('uq_white', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, u = out(el * 3.4), a = 1 - u01((el - 0.35) * 1.7), i, R = 52 * u; if (K.G) { K.G.glow(g, x, y - 4, R * 2, UQ.g, 0.5 * a); if (el < 0.9) { var rq = el / 0.9; K.G.ring(g, x, y + 4, 20 + 90 * K.G.out(rq), UQ.w, (1 - rq) * (1 - rq), { w: 4 * (1 - rq) + 0.6 }); K.G.ring(g, x, y + 4, 12 + 60 * K.G.out(rq), UQ.g, (1 - rq) * 0.7, { w: 2.4 }); } var top = Math.max(120, y + 6 - (V.cam.y - 20)); if (el < 0.7) K.G.pillar(g, x, y + 6, 26 * (1 - el / 0.7), top * K.G.back(el / 0.2), UQ.g, 1 - el / 0.7); } g.globalAlpha = a * 0.5; ball(g, UQ.d, x, y - 4, R + 9, (R + 9) * 0.86); g.globalAlpha = a * 0.92; ball(g, UQ.g, x, y - 4, R + 3, (R + 3) * 0.86); ball(g, UQ.w, x, y - 4, R, R * 0.86); for (i = 0; i < 22; i++) { var z = i * 2.4, r = 40 + 90 * u01((el - 0.12) * 1.8); g.globalAlpha = u01((el - 0.12) * 8) * (1 - u01((el - 0.3) * 1.8)); at(g, x + cos(z) * r, y + sin(z) * r * 0.66 + 4, z * 1, 1, function () { g.fillStyle = i % 2 ? '#8fd87a' : UQ.w; lens(g, -12, 12, 1.6); g.fill(); }); } g.globalAlpha = 1; } });
// 8.9.36 끝: 먼지 대신 재가 천천히 내린다 (검은 조각과 드문 초록 불티). 땅에는 초록으로 달았다 식는 금이 남는다
X.kind('uq_ash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.25, 0.8), i, n = V.lite ? 12 : 28; for (i = 0; i < n; i++) { var v = (el * (0.28 + 0.16 * hs(i, 3)) + hs(i, 5)) % 1, px = x + (hs(i, 7) - 0.5) * 130 + 7 * sin(v * 6 + i), py = y - 78 + 92 * v, s = 1.2 + 1.8 * hs(i, 9); g.save(); g.translate(px, py); g.rotate(v * 5 + i); g.globalAlpha = a * (1 - v * v) * 0.9; g.fillStyle = i % 7 === 0 ? UQ.g : i % 2 ? '#1c2420' : '#46524c'; g.fillRect(-s, -s * 0.45, s * 2, s * 0.9); g.restore(); if (K.G && i % 7 === 0) K.G.glow(g, px, py, 4, UQ.g, a * (1 - v) * 0.6); } g.globalAlpha = 1; } });
X.kind('uq_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, fade = 1 - u01((el - p.dur + 0.8) / 0.8); if (!B) return;
  g.save(); g.globalAlpha *= fade; B.soft(g, x, y + 5, 56, '#060c0a', 0.6, 0.5); g.globalAlpha = fade * 0.75; ball(g, '#0a1410', x, y + 6, 26 * B.out(el / 0.2), 14 * B.out(el / 0.2)); g.globalAlpha = fade; B.crack(g, x, y, 24 + 20 * B.out(el * 3), 7, 0.9, el < 1.6 ? UQ.g : null); B.glow(g, x, y + 5, 30, UQ.g, 0.3 * (1 - u01(el / 1.6)), 0.55);
  if (!V.lite) B.embers(g, x, y + 8, 80, 60, time, 7, UQ.g, 12, 1 - u01(el / 1.8)); g.restore(); } });
both(function (big) { K.reg('ulquiorra', big, { motion: big ? '번개로 빚은 긴 창을 던지기' : '달 앞에 멈춰 한 줄기로 긋기',
  cast: function (c) { open(c).castPose(UQ.g).dim(c.Z + 2.4); if (K.G) K.G.buzz(c, 16); var q = tgt(c), s = q.x < c.ux ? -1 : 1; c.q0 = q; c.fs = s; c.wash('#4a5652', 0.32, c.Z + 0.3); c.fx('uq_moon', { x: c.ux, y: c.uy, dur: c.Z + 1.6 }); c.fx('uq_wings', { x: c.ux, y: c.uy, s: s, spear: big, dur: c.Z + 0.45 }); if (big) c.fx('uq_spear', { x: q.x, y: q.y, fx: c.ux, fy: c.uy, hit: c.T[0], stay: c.Z - c.T[0] - 0.05, dur: c.Z + 0.1 }); else c.fx('uq_dot', { x: c.ux, y: c.uy, s: s, hit: c.Z - 0.05, dur: c.Z }); },
  beat: function (c, i, L) { var q = c.q0, a = Math.atan2(q.y - c.uy + 2.8, q.x - c.ux); if (!big) { c.fx('uq_beam', { x: q.x, y: q.y, fx: c.ux, fy: c.uy, s: c.fs, dur: 0.8 }); c.fx('uq_scar', { x: q.x, y: q.y, a: a, dur: 2.6 }); c.fx('uq_ash', { x: q.x, y: q.y, d: 0.2, dur: 2.6 }); c.boom('dark').boom('quakeHit').shake(0.36).stop(0.08).flash(UQ.w, 0.07).light(q.x, q.y, 44, UQ.g, 0.8, 0.5); if (K.G) K.G.buzz(c, [80, 40, 150]); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.14); }); chips(c, [UQ.g, UQ.w, UQ.k], 6); return; } if (!i) { c.stop(0.14); if (K.G) K.G.buzz(c, 30); c.ring(q.x, q.y, 20, UQ.w, { dur: 0.6, w: 1 }); return; } c.fx('uq_white', { x: q.x, y: q.y, dur: 1 }); c.fx('uq_after', { x: q.x, y: q.y, d: 0.2, dur: 2.8 }); c.fx('uq_ash', { x: q.x, y: q.y, d: 0.5, dur: 2.8 }); c.flash(UQ.w, 0.09); c.at(0.18, function () { c.boom('thunder').boom('quakeHit').shake(0.5); if (K.G) K.G.buzz(c, [90, 40, 160, 40, 100]); }); c.fx('stain', { x: q.x, y: q.y + 0.4, r: 38, c: UQ.k, c2: UQ.g, dur: 1.8 }); } }); });

// ───────── 하니 ─────────
var HA = { r: '#e8583a', d: '#8a2a1c', w: '#fff8ee', y: '#ffe07a', k: '#2a1c1c', b: '#8ac8ff' };
function lap(x, y, u, big) { var z = PI + u * PI * 2, R = 60; return [x + (R + cos(z) * R) * 1, y + 4 + sin(z) * 31, -sin(z) * R, cos(z) * 31]; }      // 앞으로 나갔다 둥글게 돌아온다
function track(p, u) { var q = lap(0, 0, u), c = cos(p.a), s = sin(p.a); return Math.abs(s) > 0.7 ? [q[1] * 1.15, q[0] * (s > 0 ? 1 : -1) * 0.92] : [q[0] * (c < 0 ? -1 : 1), q[1]]; }
X.kind('ha_track', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.08, 0.5), u = u01(el / 0.5), i, n = 48, P = []; for (i = 0; i <= n * u; i++) { var q = track(p, i / n); P.push([x + q[0], y + q[1]]); } if (P.length < 2) return; g.globalAlpha = a * 0.92; [[HA.d, 10], [HA.r, 8.6]].forEach(function (C) { g.fillStyle = C[0]; band(g, P, function () { return C[1]; }); }); g.fillStyle = HA.w; band(g, P, function () { return 0.55; }); [-8, 8].forEach(function (o) { band(g, P.map(function (q, k) { var A = P[max(0, k - 1)], B = P[min(P.length - 1, k + 1)], dx = B[0] - A[0], dy = B[1] - A[1], D = Math.sqrt(dx * dx + dy * dy) || 1; return [q[0] - dy / D * o, q[1] + dx / D * o]; }), function () { return 0.6; }); }); g.globalAlpha = 1; } });
function runner(g, t, st) { var k = sin(t), h = Math.abs(cos(t)) * 2; at(g, 0, -h, st === 1 ? 1.35 : 0.22, 1, function () { [[HA.k, 1.2], [HA.r, 0]].forEach(function (C) { var o = C[1]; g.fillStyle = o ? C[0] : HA.w; band(g, [[0, 0], [7 * k + 2, 7], [12 * k - 3, 14]], function (v) { return 2.2 - 0.5 * v + o; }); band(g, [[0, 0], [-7 * k + 2, 7], [-12 * k - 3, 14]], function (v) { return 2.2 - 0.5 * v + o; }); g.fillStyle = o ? C[0] : HA.r; poly(g, [-4 - o, 2 + o, -4 - o, -13 - o, 5 + o, -13 - o, 4 + o, 2 + o]); g.fillStyle = o ? C[0] : '#ffd8bc'; band(g, [[1, -11], [-7 * k, -7], [-9 * k + 4, -10]], function () { return 1.7 + o; }); band(g, [[1, -11], [7 * k, -7], [9 * k + 4, -10]], function () { return 1.7 + o; }); ball(g, o ? C[0] : '#ffd8bc', 2, -18, 5 + o); }); g.fillStyle = HA.k; g.beginPath(); g.arc(1.4, -19, 5.6, PI * 0.75, PI * 1.95); g.closePath(); g.fill(); band(g, [[-3, -20], [-10, -18 - 3 * k], [-15, -21 + 3 * k]], function (v) { return 3 * (1 - v * 0.7); }); g.fillStyle = HA.w; g.fillRect(-4, -22, 10, 1.7); }); }
X.kind('ha_run', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, u, st = 0, i, fall = p.fall; if (fall && el > fall[0] && el < fall[1]) { u = 0.62; st = 1; } else if (fall && el >= fall[1]) u = 0.62 + (p.laps - 0.62) * Math.pow(u01((el - fall[1]) / (p.hit - fall[1])), 1.4); else u = (fall ? 0.62 * X.ease(u01(el - p.t0) / 1 / (fall[0] - p.t0)) : p.laps * Math.pow(u01((el - p.t0) / (p.hit - p.t0)), 1.5)); if (u > 1) u -= Math.floor(u) === p.laps ? p.laps - 1 : Math.floor(u); var q = track(p, u), q2 = track(p, min(1, u + 0.02)), s = q2[0] < q[0] ? -1 : 1, a = env(el, p.dur, 0.05, 0.2); for (i = 1; i < 6; i++) { var w = track(p, max(0, u - i * 0.03)); g.globalAlpha = a * (0.55 - i * 0.09); ball(g, i % 2 ? HA.w : HA.r, x + w[0], y + w[1] - 7, 6 - i * 0.7, 4 - i * 0.4); } at(g, x + q[0], y + q[1] - 9, 0, [s * 1.1, 1.1], function () { g.globalAlpha = a; runner(g, el * 24, st); }); if (!st) for (i = 0; i < 3; i++) { var v = (el * 3 + i / 3) % 1; g.globalAlpha = a * (1 - v); ball(g, HA.b, x + q[0] - s * (6 + 18 * v), y + q[1] - 29 + 5 * v, 1.8, 1.2); } g.globalAlpha = 1; } });
X.kind('ha_tape', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, b = el - p.hit, a = env(el, p.dur, 0.2, 0.3), i, u = max(0, b); g.globalAlpha = a; box(g, HA.k, x - 2, y - 30, 2.4, 30); box(g, HA.k, x - 2, y - 4, 2.4, 30); if (b < 0) box(g, HA.w, x - 1.6, y - 20, 1.8, 34); else { [-1, 1].forEach(function (s) { var P = []; for (i = 0; i <= 8; i++) P.push([x + 5 * i * out(u * 4) * 0.9, y - 2 + s * (18 - i * 1.4) + 5 * sin(i * 1.2 + el * 10)]); g.fillStyle = HA.d; band(g, P, function () { return 2.4; }); g.fillStyle = HA.w; band(g, P, function () { return 1.6; }); }); } g.globalAlpha = 1; } });
X.kind('ha_rain', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, i, t = V.calmN ? 0.3 : el, a = env(el, p.dur, 0.2, 0.05) * (1 - u01((el - p.stop) * 4)); g.fillStyle = '#a8c8e8'; for (i = 0; i < (p.lean ? 12 : 26); i++) { var v = (t * 2.4 + hs(i, 3)) % 1; g.globalAlpha = a * 0.7; at(g, x + (hs(i, 5) - 0.2) * 190, y - 90 + 130 * v, 0.2, 1, function () { g.fillRect(-0.5, -7, 1.1, 11); }); } g.globalAlpha = 1; } });
X.kind('ha_crowd', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, i, t = V.calmN ? 0 : el, a = env(el, p.dur, 0.1, 0.4); for (i = 0; i < 11; i++) { var k = u01((el - 0.2 - i * 0.12) * 4), u = i / 11 + 0.05, q = track(p, u), z = u * PI * 2 + PI, X0 = x + q[0] * 1.2 - (q[0] ? 0.1 * 60 * (q[0] > 0 ? 1 : -1) : 0), Y0 = y + (q[1] - 4) * 1.62 + 4 - 4 * Math.abs(sin(t * 9 + i)); if (k <= 0) continue; g.globalAlpha = a * k * 0.7; g.fillStyle = HA.k; poly(g, [X0 - 5, Y0 + 8, X0 - 4, Y0 - 6, X0 + 4, Y0 - 6, X0 + 5, Y0 + 8]); ball(g, HA.k, X0, Y0 - 9, 4); band(g, [[X0 - 3, Y0 - 5], [X0 - 7, Y0 - 13]], function () { return 1.4; }); band(g, [[X0 + 3, Y0 - 5], [X0 + 7, Y0 - 13]], function () { return 1.4; }); } g.globalAlpha = 1; } });
both(function (big) { K.reg('hani', big, { motion: big ? '빗속에서 넘어졌다 일어나 완주하기' : '붉은 트랙을 한 바퀴 돌아오기',
  cast: function (c) { open(c).dim(c.Z + 1).castPose(HA.r).pose('sink', 0.25, 6).sfx('tap'); var o = { x: c.ux, y: c.uy, a: c.a0 }; c.fx('ha_track', { x: c.ux, y: c.uy, a: c.a0, dur: c.Z + 0.7 }); c.at(0.22, function () { c.sfx('charge'); }); c.fx('ha_run', { x: c.ux, y: c.uy, a: c.a0, t0: 0.2, hit: c.Z, laps: 1, fall: big ? [1.0, 1.6] : null, dur: c.Z + 0.15 }); c.fx('ha_tape', { x: c.ux + 0.9 * (cos(c.a0) < -0.1 ? -1 : 1), y: c.uy, hit: c.Z - 0.08, dur: c.Z + 0.7 }); if (big) { c.fx('ha_rain', { x: c.ux, y: c.uy, stop: 1.55, lean: c.lite, dur: 1.9 }); c.wash('#3a5a7a', 0.16, 1.5); c.fx('ha_crowd', { x: c.ux, y: c.uy, a: c.a0, dur: c.Z + 0.6 }); } },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (big && i === 1) { c.boom('quakeHit').shake(0.2); c.fx('shock', { x: c.cx, y: c.cy + 0.3, r0: 6, r: 28, w: 3, c: HA.w, dust: HA.r, dur: 0.4 }); return; } c.boom(L ? 'slam' : 'swoosh').shake(L ? 0.34 : 0.18).stop(L ? 0.05 : 0.02); chips(c, [HA.r, HA.w, HA.y], 4); if (L) { c.sfx('crit'); c.burst(c.ux, c.uy - 1.5, [HA.y, HA.r, HA.b, HA.w, '#8fe06a'], big ? 26 : 12, { spd: 80, up: 60, life: 1.2, grav: 90 }); c.fx('f1e_after', { x: c.ux, y: c.uy, c: HA.y, w: HA.w, nocrack: 1, dc: ['#8a4a34', '#d89a7a', '#fff0dc'], dur: 1.9 }); c.flash(HA.w, 0.06).light(c.ux, c.uy, 60, HA.y, 0.7, 0.5); } } }); });

// ───────── 훈이 ─────────
var HN = { m: '#8e9aae', l: '#c4cede', n: '#34508e', d: '#1c2438', y: '#ffe07a', w: '#ffffff' };
// 자세를 그대로 따라 하는 큰 쇠 사람. k 0 선 자세 · 1 앞차기 · 2 옆차기 · 3 돌려차기 · 4 내려찍기
function robo(g, k, u, arm) {
  function limb(P, w, c) { g.fillStyle = HN.d; band(g, P, function () { return w + 1.6; }); g.fillStyle = c; band(g, P, function () { return w; }); }
  var lean = k === 1 ? -0.16 * u : k === 2 ? -0.42 * u : k === 3 ? -0.3 * u : 0, hipY = -34;
  limb([[-7, hipY], [-8, -16], [-9, -2]], 6.4, HN.n); col(g, HN.d, [-20, 3, -19, -7, 0, -7, 1, 3]); col(g, HN.m, [-18, 1.4, -17, -5.4, -1.6, -5.4, -0.8, 1.4]);
  var K1 = k === 1 ? [[7, hipY], [7 + 17 * u, hipY + 9 - 11 * u], [8 + 40 * u, -2 - 32 * u]] : k === 2 ? [[7, hipY], [7 + 22 * u, hipY + 10 - 17 * u], [8 + 46 * u, -2 - 44 * u]] : k === 3 ? [[7, hipY], [7 + 24 * u, hipY + 9 - 5 * u], [8 + 48 * u, -2 - 26 * u]] : [[7, hipY], [8, -16], [9, -2]]; limb(K1, 6.4, HN.n); var ft = K1[2]; at(g, ft[0], ft[1], k && k < 4 ? -1.2 * u : 0, 1, function () { col(g, HN.d, [-9, 5, -8, -5, 9, -5, 12, 5]); col(g, HN.m, [-7.4, 3.6, -6.6, -3.6, 8, -3.6, 10, 3.6]); });
  at(g, 0, hipY, lean, 1, function () { col(g, HN.d, [-16, 2, -23, -31, -14, -39, 14, -39, 23, -31, 16, 2]); col(g, HN.m, [-14, 0.4, -21, -30, -13, -37, 13, -37, 21, -30, 14, 0.4]); col(g, HN.l, [-12, -3, -18, -29, -12, -35, -5, -35, -7, -3]); g.fillStyle = HN.d; g.fillRect(-14, -10, 28, 1.4); if (arm !== 0) [-1, 1].forEach(function (s) { var up = k === 4 ? -26 : 0, A = [[s * 22, -32], [s * 28, -21 + up * 0.7], [s * 19, -12 + up * 1.6]]; limb(A, 5.4, HN.n); ball(g, HN.d, A[2][0], A[2][1], 8); ball(g, HN.m, A[2][0], A[2][1], 6.4); }); ball(g, HN.d, -21, -34, 8); ball(g, HN.l, -21, -34, 6.4); ball(g, HN.d, 21, -34, 8); ball(g, HN.l, 21, -34, 6.4); ball(g, HN.d, 0, -47, 12, 12.6); ball(g, HN.m, 0, -47, 10.4, 11); ball(g, HN.l, -4, -51, 4, 4); g.fillStyle = HN.d; g.fillRect(-9, -49, 18, 6); g.fillStyle = HN.y; g.fillRect(-7, -47.6, 14, 2.8); });
}
X.kind('hn_robo', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = 1 - u01((el - p.dur + 0.3) * 3.4), up = X.ease(u01(el / 0.45)), i, k = 0, u = 0, T = p.at; for (i = 0; i < T.length; i++) { var b = el - T[i]; if (b > -0.2 && b < 0.26) { k = p.big ? (i === 2 ? 4 : 0) : i + 1; u = b < 0 ? X.ease((b + 0.2) / 0.2) : 1 - u01((b - 0.1) * 6); } } g.globalAlpha = a * 0.85; box(g, HN.d, x - 34, y - 1, 68, 14); box(g, '#0c101c', x - 31 , y + 1, 62, 10); g.fillStyle = HN.y; g.fillRect(x - 34, y - 1, 68, 1.2); var hop = p.big && k === 4 ? (el < T[2] ? 34 * u : 0) : 0; g.save(); g.beginPath(); g.rect(x - 130, y - 150, 260, 160); g.clip(); at(g, x, y + 7 + 104 * (1 - up) - hop, 0, [p.s * 0.8, 0.8], function () { g.globalAlpha = a * 0.96; robo(g, k, u, p.big && el > T[0] - 0.25 && el < T[2] - 0.35 ? 0 : 1); }); g.restore(); for (i = 0; i < 6; i++) { var v = (el * 0.9 + i / 6) % 1; g.globalAlpha = a * 0.4 * (1 - v) * (1 - u01((el - 0.9) * 2)); ball(g, HN.w, x - 32 + i * 12.8, y - 22 * v, 5 + 7 * v, 4 + 6 * v); } g.globalAlpha = 1; } });
X.kind('hn_kick', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 3), a = 1 - u01((f - 0.35) * 1.7), R = p.r, z0 = p.k === 3 ? -2.6 : -0.7, z1 = p.k === 3 ? z0 + 5.6 * u : z0 + 1.4 * u; at(g, x, y + 2, 0, [p.s, 0.7], function () { [[HN.d, R + 2, R - 17], [HN.y, R, R - 13], [HN.w, R - 2, R - 7]].forEach(function (C) { g.globalAlpha = a * 0.92; g.fillStyle = C[0]; g.beginPath(); g.arc(0, 0, C[1], z0, z1); g.arc(0, 0, C[2], z1, z0, true); g.closePath(); g.fill(); }); }); g.globalAlpha = 1; } });
// 불을 뿜으며 도는 두 주먹
X.kind('hn_fist', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.1, 0.1); [0, PI].forEach(function (o) { var z = o + el / p.dur * PI * 3, R = 46 - 14 * f, X0 = x + cos(z) * R, Y0 = y - 6 + sin(z) * R * 0.64, d = Math.atan2(cos(z) * 0.64, -sin(z)); at(g, X0, Y0, d, 1.1, function () { g.globalAlpha = a; [['#c83a1c', 9], ['#ff9a3a', 6.6], ['#fff2b0', 3.4]].forEach(function (C) { g.fillStyle = C[0]; poly(g, [-14, -C[1] * 0.7, -26 - C[1] * 1.6 - 4 * sin(el * 50), 0, -14, C[1] * 0.7]); }); col(g, HN.d, [-16, -8, 2, -9, 2, 9, -16, 8]); col(g, HN.n, [-14.6, -6.4, 2, -7.4, 2, 7.4, -14.6, 6.4]); col(g, HN.d, [1, -10, 14, -9, 18, -3, 17, 7, 11, 10, 1, 10]); col(g, HN.m, [2.4, -8.4, 13, -7.6, 16.2, -2.6, 15.4, 6, 10.4, 8.4, 2.4, 8.4]); g.fillStyle = HN.d; for (var i = 0; i < 3; i++) g.fillRect(9, -4.6 + i * 4, 6.6, 1); }); }); g.globalAlpha = 1; } });
X.kind('hn_dish', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = 1 - u01((f - 0.55) * 2.2), i, R = 50; g.globalAlpha = a * 0.92; ball(g, '#c8a878', x, y + 7, R + 5, (R + 5) * 0.62); ball(g, '#3a2818', x, y + 8, R, R * 0.6); ball(g, '#6a4c2e', x, y + 12, R - 6, R * 0.6 - 6); ball(g, '#4a3420', x, y + 13, R - 20, R * 0.6 - 13); for (i = 0; i < 16; i++) { var z = i / 16 * PI * 2; at(g, x + cos(z) * (R + 3), y + 7 + sin(z) * (R + 3) * 0.62, z, 1, function () { col(g, '#3a2818', [0, -4, 10 + 7 * hs(i, 3), -1, 0, 4]); }); } g.globalAlpha = 1; } });
both(function (big) { K.reg('hooni', big, { motion: big ? '로켓 주먹으로 몰고 함께 내려찍기' : '쇠 사람과 똑같이 세 번 차기',
  cast: function (c) { open(c).castPose(HN.y).pose('sink', 0.3, 4).sfx('open').dim(c.Z + 1.2); var s = (c.u.face || 1) < 0 ? -1 : 1; c.fs = s; c.shake(0.2); c.fx('hn_robo', { x: c.ux, y: c.uy - 0.8, s: s, big: big, at: c.T, dur: c.Z + 0.6 }); if (big) { c.at(c.T[0] - 0.25, function () { c.sfx('charge'); c.fx('hn_fist', { x: c.ux, y: c.uy, dur: c.Z - c.T[0] - 0.1 }); }); c.at(c.Z - 0.5, function () { c.pose('hop', 0.5, 30); }); } else c.T.forEach(function (T) { c.at(T - 0.16, function () { c.pose('hop', 0.3, 7); }); }); },
  beat: function (c, i, L) { if (K.G) K.G.buzz(c, i === c.S.beats.length - 1 ? [70, 40, 130] : 24);      // 8.9.32: 박자마다 진동
 if (big) { if (!L) { c.boom('hit').shake(0.18); chips(c, [HN.y, HN.w], 4); return; } c.fx('hn_dish', { x: c.ux, y: c.uy, dur: 2.2 }); bang(c, true, 'quakeHit', c.ux, c.uy, HN.w, [HN.y, HN.w, '#c8a878'], -PI / 2, 3); c.fx('f1e_after', { x: c.ux, y: c.uy, c: HN.y, w: HN.w, big: 1, bd: 1, dur: 2.2 }); if (!c.calm) c.at(0.3, function (c2) { c2.shake(0.16); }); return; } c.fx('hn_kick', { x: c.ux, y: c.uy, s: c.fs, k: i + 1, r: 32 + i * 8, dur: 0.5 }); c.boom(L ? 'quakeHit' : 'kick').shake(L ? 0.4 : 0.26).stop(L ? 0.06 : 0.03).light(c.ux, c.uy, 44, HN.y, 0.6, 0.3); chips(c, [HN.y, HN.w], 4); if (L) { c.fx('f1e_after', { x: c.ux, y: c.uy, c: HN.y, w: HN.w, dur: 2 }); c.flash(HN.w, 0.06); } } }); });
})();
