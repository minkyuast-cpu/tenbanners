// 필살기 대개편 (sk2) 4번 몫 ⑤: 인크레더블 · 엘라스티걸 · 대시 · 알렉산드로스 · 레오니다스 · 토르 · 아킬레우스 · 도우마 · 영희 · 칭기즈 칸 · 신비 · 뮬란 · 검은 수염
//   만드는 법은 docs/sk2/BUILD.md, 설계는 docs/sk2/design-4.json. 붓은 sk2_1a.js 의 DS.sk2w
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx, Q = DS.sk2w, FX = DS.WI_FX2; if (!K || !Q) return;
var say = Q.say, by = Q.by, sub = K.sub;
function H(m, s, b, o) { var e = { t: 'dmg', m: m }; if (s) e.hitShare = s; if (b) e.b = b; for (var k in o) e[k] = o[k]; return e; }
function M(m, s, b, o) { var e = H(m, s, b, o); e.type = 'magic'; return e; }
function ids(a, b) { return a.id < b.id ? -1 : 1; }
// 적에서 적으로 하나씩 튕겨 간다 (엘라스티걸의 팔, 토르의 망치). path 에 지나온 이의 번호가 남아 그림이 따라간다
FX.sk4Hop = FX.sk4Hop || function (sim, u, e, T, pw, c, tgt) { var st = K.put(sim, u, e.s, { dur: e.dur, by: u, e: e }); if (st) { st.at = tgt || T[0] || u; st.path = e.skip && tgt ? [tgt.id] : []; } };
function hop(sim, u, st) {
  var e = st.e; if (st.n >= e.n) return; st.n++;
  var L = K.near(sim, st.at, e.r || 3, u, true).filter(function (v) { return st.path.indexOf(v.id) < 0; }).sort(function (a, b) { return K.dist(st.at, a) - K.dist(st.at, b) || ids(a, b); }), v = L[0]; if (!v) { st.n = e.n; return; }
  st.path.push(v.id); st.at = { x: v.x, y: v.y }; say(sim, u, st.sid, v, e.s + '_hit', sub(sim, u, st.sid, v, { r: 0, eff: e.eff })); }

// ───────── 인크레더블 · 한 방: 허리를 짚고도 끝까지 젖혀 내지른다 ─────────
K.hero('incredible', { arch: 'snipe', c: ['#ff5a3a', '#5a1410', '#fff0c8'],
  base: { name: '아빠의 한 방', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [1.0],
    eff: [H(2.1), { t: 'wTop', m: 1.3 }, { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }],
    desc: '악! 큰 바위를 번쩍 들다 허리를 삐끗한다는 것이다. 이를 악물고 내리꽂는다는 것이다. 둘레 2칸에 모두 210%, 가장 센 적은 130% 더. 한 칸 밀어내고 5초 도발.' },
  aw: { name: '가족이 먼저다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [1.4],
    eff: [H(2.7), { t: 'wTop', m: 1.7 }, { t: 'knock', n: 2 }, { t: 'taunt', dur: 6 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }],
    desc: '악! 식구 생각에 빛이 세 번 번쩍인다는 것이다. 바위째 내려친다는 것이다. 둘레 2칸에 모두 270%, 가장 센 적은 170% 더. 두 칸 밀어내고 6초 도발, 내 방어 +30% (10초).' } });

// ───────── 엘라스티걸 · 연결: 팔이 늘어나 적에서 적으로 튕긴다 ─────────
var MX = { type: 'magic', stat: 'mix' };
K.state('q4es_arm', { every: 0.17, k: 'q4es_arm', tick: hop });
K.hero('elasti', { arch: 'chain', c: ['#ff5a4a', '#5a1420', '#fff0e8'],
  base: { name: '쭉 뻗는 주먹', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust', beats: [0.4, 1.7],
    eff: [H(1.6, 0.25, 0, MX), { t: 'sk4Hop', s: 'q4es_arm', dur: 1.3, n: 5, r: 4, eff: [H(1.6, 0.72, 0, MX), { t: 'status', s: 'slow', dur: 5 }] }, { t: 'blink', b: 1 }],
    desc: '팔이 쭉 늘어나 첫 적을 치고, 휘어져 다음 적, 또 다음 적. 다섯을 차례로 튕기며 치고 스프링처럼 감겨 돌아온다. 저마다 기공 155%, 5초 둔화. 나는 자리를 옮긴다.' },
  aw: { name: '엄마는 다 본다', tg: 'multi', n: 5, area: 'single', fx: 'dark', ic: 'gust', beats: [0.4, 1.8],
    eff: [H(2.1, 0.2, 0, MX), { t: 'sk4Hop', s: 'q4es_arm', dur: 1.35, n: 5, r: 4, two: 1, eff: [H(2.1, 0.5, 0, MX), { t: 'status', s: 'slow', dur: 7 }] }, H(2.1, 0.27, 1, MX), { t: 'gauge', v: -25, b: 1 }, { t: 'blink', b: 1 }],
    desc: '두 팔이 양쪽으로 늘어나 다섯을 차례로 튕기며 치고, 마지막에 모두 한꺼번에 되감아 친다. 저마다 기공 205%, 7초 둔화, 게이지 −25. 나는 자리를 옮긴다.' } });

// ───────── 대시 · 돌파: 다리가 안 보이게 달리다 꺾는다 ─────────
K.hero('dash', { arch: 'dash', c: ['#ffd24a', '#c8401c', '#fffbe8'],
  base: { name: '물 위 달리기', tg: 'dir', len: 6, dash: true, ride: 'turn', fx: 'charge', ic: 'hoof', beats: [0.5, 0.95],
    eff: [H(2.6, 0.5), H(2.6, 0.5, 1), { t: 'status', s: 'slow', dur: 6, b: 1 }],
    desc: '다리가 바퀴처럼 흐릿하다. 직선 6칸을 달려 앞의 적을 지나면 옆으로 휙 꺾는다. 먼지 줄이 뒤따라와 늦게 한 번 더 친다. 지나간 적 모두 255%, 6초 둔화.' },
  aw: { name: '엄마 몰래 전력 질주', tg: 'dir', len: 6, dash: true, ride: 'turn', fx: 'charge', ic: 'hoof', beats: [0.4, 0.75, 1.3],
    eff: [H(3.3, 0.34), H(3.3, 0.26, 1), H(3.3, 0.4, 2), { t: 'status', s: 'slow', dur: 9, b: 2 }, { t: 'knock', n: 1, b: 2 }],
    desc: '들키기 전에! 직선 6칸을 달려 꺾고, 온 길을 번개처럼 되짚는다. 멈춰 서면 뒤늦게 바람이 터진다. 지나간 적 모두 325%, 9초 둔화, 한 칸 밀기.' } });

// ───────── 알렉산드로스 · 한 방: 매듭째 끊는다 ─────────
K.hero('alexander', { arch: 'snipe', c: ['#ffcf5a', '#5a2a1c', '#fff6dc'],
  base: { name: '고르디우스 매듭', tg: 'enemy', rng: [1, 5], leap: true, fx: 'thrust', ic: 'hunt', beats: [0.5, 1.5],
    eff: [H(3.5, 0.08), { t: 'wHold', dur: 1.1 }, H(3.5, 0.9, 1), { t: 'buff', s: 'def', p: -25, dur: 12, b: 1 }],
    desc: '말을 달려 적 앞에 선다. 굵은 밧줄이 매듭으로 적을 감아 1초 묶는다. 풀 수 없으면 끊는다. 칼을 높이 들어 매듭째 한 칼. 모두 345%, 방어 −25% (12초).' },
  aw: { name: '세계의 끝까지', tg: 'enemy', rng: [1, 5], leap: true, fx: 'thrust', ic: 'hunt', beats: [0.45, 0.8, 1.05, 1.3, 2.0],
    eff: [H(4.65, 0.06), { t: 'wHold', dur: 1.6 }, H(4.65, 0.11, 1), H(4.65, 0.11, 2), H(4.65, 0.11, 3), H(4.65, 0.6, 4), { t: 'buff', s: 'def', p: -35, dur: 14, b: 4 }, { t: 'gauge', v: -50, b: 4 }],
    desc: '매듭이 세 겹으로 감겨 1.6초 묶는다. 긴 창으로 세 번 찌르고, 말과 함께 뛰어들어 매듭째 꿰뚫는다. 모두 460%, 방어 −35% (14초), 게이지 −50.' } });

// ───────── 레오니다스 · 군단: 둥근 방패로 벽을 세운다 ─────────
K.pet('le_hoplite', { name: '방패 병사', size: 1.25, base: 'm_pike', sprite: 'sk2_le_hoplite', c: ['#e0503a', '#7a4a1c', '#ffe0a0'], over: { mv: 2 }, hp: 1.4, taunt: { r: 2, dur: 3, every: 4 } });
K.hero('leonidas', { arch: 'legion', c: ['#e0503a', '#7a4a1c', '#ffe0a0'],
  base: { name: '테르모필레', tg: 'self', area: 'r2', side: 'ally', fx: 'brace', ic: 'brace', beats: [0.7],
    eff: [{ t: 'buff', s: 'def', p: 50, dur: 15 }, { t: 'buff', s: 'ctr', p: 60, dur: 15 }, { t: 'taunt', to: 'foe', r: 3, dur: 8 }, { t: 'wPet', pet: 'le_hoplite', n: 3, dur: 12, cap: 4, k: 0.5, ka: 0.3, kh: 0.8, kd: 1.2 }],
    desc: '창을 들어 외치면 붉은 깃 투구의 병사 셋이 달려와 방패를 겹친다. 12초 동안 길을 막고 찌른다. 둘레 2칸 아군 방어 +50%, 붙어 때린 적을 60%로 되찌른다 (15초). 둘레 3칸 적 8초 도발.' },
  aw: { name: '와서 가져가라', tg: 'self', area: 'r2', side: 'ally', fx: 'brace', ic: 'brace', beats: [0.7],
    eff: [{ t: 'buff', s: 'def', p: 65, dur: 16 }, { t: 'buff', s: 'ctr', p: 85, dur: 16 }, { t: 'taunt', to: 'foe', r: 4, dur: 10 }, { t: 'buff', s: 'atk', p: 25, dur: 16 }, { t: 'wPet', pet: 'le_hoplite', n: 4, dur: 14, cap: 4, k: 0.55, ka: 0.32, kh: 0.9, kd: 1.3 }],
    desc: '하늘을 덮은 화살이 방패에 튕긴다. 방패 병사 넷이 14초 동안 벽을 세운다. 둘레 2칸 아군 방어 +65%, 공격 +25%, 붙어 때린 적을 85%로 되찌른다 (16초). 둘레 4칸 적 10초 도발.' } });

// ───────── 토르 · 연결: 번개를 끄는 망치가 튕겨 다니다 돌아온다 ─────────
var TZ = { type: 'magic', stat: 'atk' };
K.state('q4th_hammer', { every: 0.2, k: 'q4th_hammer', tick: hop });
K.hero('thor', { arch: 'chain', c: ['#8ad8ff', '#1c2c5a', '#ffffff'],
  base: { name: '묠니르', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.55, 1.6],
    eff: [H(1.85, 0, 0, TZ), { t: 'wWetZap', m: 0.3 }, { t: 'sk4Hop', s: 'q4th_hammer', dur: 1.1, n: 4, r: 3, skip: 1, eff: [H(1, 0, 0, TZ)] }, { t: 'gauge', v: 30, to: 'self', b: 1 }],
    desc: '망치를 빙글 돌려 던진다. 기공 185%. 번개를 끌며 3칸 안의 다음 적, 또 다음 적으로 넷까지 튕기며 저마다 100%. 손으로 돌아와 탁! 내 게이지 +30.' },
  aw: { name: '천둥의 신', tg: 'enemy', rng: [1, 6], fx: 'thunder', ic: 'bolt', beats: [0.85, 2.3],
    eff: [H(2.3, 0, 0, TZ), { t: 'wWetZap', m: 0.3 }, { t: 'sk4Hop', s: 'q4th_hammer', dur: 1.45, n: 6, r: 3, skip: 1, big: 1, eff: [H(1.2, 0, 0, TZ)] }, { t: 'gauge', v: 40, to: 'self', b: 1 }],
    desc: '먹구름이 몰려온다. 망치가 기공 230%. 이어 여섯까지 튕기며 저마다 120%, 그때마다 하늘에서 번개가 함께 내리친다. 손으로 돌아와 내 게이지 +40.' } });

// ───────── 아킬레우스 · 난무: 한 적에게 쉬지 않고, 쓰러지면 다음 적에게 ─────────
function rage(m0, m, n) { var L = [H(m0)], i; for (i = 1; i <= n; i++) L.push({ t: 'wFlurry', n: 1, m: i === n ? m * 1.9 : m, r: 2, b: i }); return L; }
K.hero('achilles', { arch: 'flurry', c: ['#ffd060', '#6a2a1c', '#fffbe6'],
  base: { name: '분노의 창', tg: 'enemy', rng: [1, 2], fx: 'thrust', ic: 'skewer', beats: [0.4, 0.58, 0.74, 0.88, 1.3],
    eff: rage(0.7, 0.5, 4),
    desc: '분노한 창이 한 적에게 다섯 번 쉬지 않고 꽂힌다. 마지막은 온몸으로 꿰뚫는다. 모두 315%. 그 적이 쓰러지면 창끝을 돌려 둘레 2칸의 다음 적에게 이어 꽂는다.' },
  aw: { name: '트로이의 분노', tg: 'enemy', rng: [1, 2], fx: 'thrust', ic: 'skewer', beats: [0.4, 0.56, 0.7, 0.82, 0.92, 1.5],
    eff: rage(0.9, 0.6, 5),
    desc: '찌를 때마다 잔상이 겹쳐 창이 숲이 된다. 여섯 번째는 금빛 큰 창. 모두 445%. 그 적이 쓰러지면 둘레 2칸의 다음 적에게 이어 꽂는다.' } });

// ───────── 도우마 · 진: 얼음 안개 속에 연꽃이 핀다 ─────────
FX.sk1Here = FX.sk1Here || function (sim, u, e) { var st = K.put(sim, u, e.s, { dur: e.dur, by: u, e: e }); if (st) st.at = { x: u.x, y: u.y }; };
K.state('q4do_mist', { every: 1, k: 'q4do_mist', tick: function (sim, u, st) { if (st.n >= st.e.n || !st.at) return; st.n++; sub(sim, u, st.sid, st.at, { r: 2, eff: [M(1, st.e.m, 0, { drain: st.e.d }), { t: 'status', s: 'slow', dur: 2 }] }); },
  end: function (sim, u, st, why) { if (!st.e.end || why === 'dead' || u.dead || sim.result || !st.at) return; say(sim, u, st.sid, st.at, 'q4do_lotus', sub(sim, u, st.sid, st.at, { r: 2, eff: [M(1, st.e.end, 0, { drain: st.e.d })] })); } });
K.hero('douma', { arch: 'field', c: ['#bfefff', '#3a5a8a', '#ffe48a'],
  base: { name: '얼음 부채', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.8],
    eff: [M(1.1, 0, 0, { drain: 0.35 }), { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'status', s: 'slow', dur: 10 }, { t: 'sk1Here', s: 'q4do_mist', dur: 5, n: 4, m: 0.14, d: 0.35 }],
    desc: '금빛 부채를 부치면 하얀 얼음 안개가 깔리고 연꽃이 핀다. 둘레 2칸에 마법 110%, 5초 동안 안개 속의 적은 숨 쉴 때마다 15%씩 네 번. 준 피해의 35% 회복. 공격 −25%, 둔화 (10초).' },
  aw: { name: '얼음 아이', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.8],
    eff: [M(1.25, 0, 0, { drain: 0.45 }), { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -30 }, { t: 'sk1Here', s: 'q4do_mist', dur: 5, n: 4, m: 0.12, d: 0.45, end: 0.5, big: 1 }],
    desc: '안개 한가운데에 큰 얼음 연꽃이 자란다. 둘레 2칸에 마법 125%, 5초 동안 10%씩 네 번, 끝에 연꽃이 깨지며 50%. 준 피해의 45% 회복. 공격 −35%, 둔화 (12초), 게이지 −30.' } });

// ───────── 영희 · 설치: 돌아볼 때 움직이면 탈락 ─────────
K.pet('q4yo_doll', { name: '술래 인형', size: 1.25, base: 'm_spirit', sprite: 'sk2_yo_doll', c: ['#6ab8d0', '#1c3a4a', '#fff0c0'], over: { mt: 'foot' }, still: true, idle: true, hp: 1.3 });
K.state('q4yo_watch', { every: 0.3, tick: function (sim, u, st) {
  var d = K.pets(sim, u, 'q4yo_doll')[0]; st.c = (st.c || 0) + 1; if (!d) return; if (!st.pos) st.pos = {};
  if (st.c % 5 === 0 && st.n < st.e.n) { st.n++; say(sim, u, st.sid, d, 'q4yo_look', []); K.near(sim, d, 3, u, true).forEach(function (v) { var was = st.pos[v.id], mv = was && was !== v.x + ',' + v.y; sub(sim, u, st.sid, v, { r: 0, eff: [H(1, st.e.m * (mv ? 1.6 : 1)), { t: 'gauge', v: mv ? -20 : -8 }] }); say(sim, u, st.sid, v, mv ? 'q4yo_out' : 'q4yo_dot', [v.id]); }); }
  if (st.c % 5 === 2) { st.pos = {}; K.near(sim, d, 5, u, true).forEach(function (v) { st.pos[v.id] = v.x + ',' + v.y; }); } } });
K.hero('youngi', { arch: 'turret', c: ['#ff9a3a', '#5a2a1c', '#fff0c0'],
  base: { name: '무궁화 꽃이 피었습니다', tg: 'self', area: 'r3', side: 'enemy', fx: 'arrowRain', ic: 'hunt', beats: [0.6],
    eff: [H(1.05), { t: 'gauge', v: -20 }, { t: 'status', s: 'slow', dur: 7 }, { t: 'wPet', pet: 'q4yo_doll', n: 1, dur: 6, cap: 1, k: 0.6, kh: 1 }, { t: 'wState', s: 'q4yo_watch', dur: 6, to: 'self', n: 3, m: 0.27 }],
    desc: '큰 술래 인형이 솟아 등을 돌린다. 둘레 3칸에 105%, 게이지 −20, 7초 둔화. 6초 동안 세 번 홱 돌아보며 둘레 3칸을 25%씩 쏜다. 그사이 움직인 적은 1.6배로 맞고 게이지도 더 깎인다.' },
  aw: { name: '우산 모양 뽑기', tg: 'self', area: 'r3', side: 'enemy', fx: 'arrowRain', ic: 'hunt', beats: [0.6, 1.0, 1.4, 2.0],
    eff: [H(1.75, 0.16), { t: 'wPet', pet: 'q4yo_doll', n: 1, dur: 8, cap: 1, k: 0.6, kh: 1.2 }, H(1.75, 0.16, 1), H(1.75, 0.16, 2), H(1.75, 0.5, 3), { t: 'gauge', v: -35, b: 3 }, { t: 'status', s: 'slow', dur: 9, b: 3 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }, { t: 'wState', s: 'q4yo_watch', dur: 6, to: 'self', n: 4, m: 0.18, b: 3 }],
    desc: '큰 달고나를 바늘로 콕, 콕, 콕. 쩍 갈라진다. 둘레 3칸에 모두 170%, 게이지 −35, 9초 둔화, 표식(+20%). 술래 인형이 네 번 돌아보며 20%씩 쏘고, 움직인 적은 1.6배로 맞는다.' } });

// ───────── 칭기즈 칸 · 군단: 말 탄 궁수들이 둥글게 돌며 쏜다 ─────────
K.pet('q4ge_rider', { name: '말 탄 궁수', size: 1.3, base: 'm_archer', sprite: 'sk2_ge_rider', c: ['#c8a060', '#4a3020', '#fff0c8'], over: { mv: 6 }, hp: 0.9 });
K.hero('genghis', { arch: 'legion', c: ['#c8a060', '#4a3020', '#fff0c8'],
  base: { name: '초원의 바람', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'retreat', beats: [0.7, 1.2],
    eff: [H(1.55, 0.4), { t: 'wPet', pet: 'q4ge_rider', n: 2, dur: 8, cap: 3, k: 0.5, ka: 0.55, kh: 0.5 }, H(1.55, 0.6, 1), { t: 'status', s: 'slow', dur: 6, b: 1 }, { t: 'buff', s: 'quick', p: 30, dur: 10, to: 'self', b: 1 }],
    desc: '지평선에서 먼지가 인다. 말 탄 궁수들이 적을 둥글게 돌며 쏜다. 적 넷까지 모두 155%, 6초 둔화. 궁수 둘은 8초 동안 남아 싸운다. 내 행동 소모 −30% (10초).' },
  aw: { name: '푸른 늑대의 사냥', tg: 'multi', n: 6, area: 'single', fx: 'arrow', ic: 'retreat', beats: [0.7, 1.2, 1.8],
    eff: [H(1.8, 0.28), { t: 'wPet', pet: 'q4ge_rider', n: 3, dur: 10, cap: 4, k: 0.55, ka: 0.6, kh: 0.6 }, H(1.8, 0.28, 1), H(1.8, 0.44, 2), { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'buff', s: 'quick', p: 40, dur: 12, to: 'self', b: 2 }],
    desc: '푸른 늑대 그림자가 앞장선다. 기병이 두 바퀴를 돌며 활을 쏘고 늑대가 덮친다. 적 여섯까지 모두 180%, 8초 둔화. 궁수 셋은 10초 동안 싸운다. 내 행동 소모 −40% (12초).' } });

// ───────── 신비 · 속임: 무엇이 나올지 모르는 도깨비 선물 ─────────
K.state('q4si_gift', { every: 0.05, tick: function (sim, u, st) { if (st.n++) return; K.near(sim, u, 30, u, false).filter(function (v) { return v.role !== 'summon'; }).sort(ids).forEach(function (v) { var k = Math.min(2, Math.floor(sim.rand() * 3)), g = st.e.gold && sim.rand() < 0.34 ? 2 : 1; say(sim, u, st.sid, v, 'q4si_gift' + k + (g > 1 ? 'g' : ''), sub(sim, u, st.sid, v, { r: 0, aid: [k === 0 ? { t: 'gauge', v: 10 * g } : k === 1 ? { t: 'buff', s: 'def', p: 10 * g, dur: 10 } : { t: 'buff', s: 'shd', m: 0.15 * g, dur: 10 }] })); }); } });
K.hero('sinbi', { arch: 'trick', c: ['#5ad8ff', '#1c4a6a', '#ffe07a'],
  base: { name: '도깨비 방망이', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.7, 1.2],
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12 }, { t: 'gauge', v: 20 }, { t: 'cleanse' }, { t: 'wState', s: 'q4si_gift', dur: 0.4, to: 'self', b: 1 }],
    desc: '방망이를 뚝딱! 푸른 도깨비불이 아군마다 날아간다. 모든 아군 공격 +20% (12초), 게이지 +20, 상태 이상 풀기. 저마다 선물 하나가 더 나온다. 게이지 +10, 방어 +10%, 보호막 15% 가운데 무엇일까?' },
  aw: { name: '금 나와라 뚝딱', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.6, 0.95, 1.3, 1.8],
    eff: [{ t: 'heal', m: 0.32 }, { t: 'heal', m: 0.32, b: 1 }, { t: 'heal', m: 0.32, b: 2 }, { t: 'buff', s: 'atk', p: 25, dur: 14, b: 2 }, { t: 'gauge', v: 30, b: 2 }, { t: 'cleanse', b: 2 }, { t: 'wState', s: 'q4si_gift', dur: 0.4, to: 'self', gold: 1, b: 3 }],
    desc: '금 나와라 뚝딱 뚝딱 뚝딱! 세 번에 나눠 마공의 95% 회복. 모든 아군 공격 +25% (14초), 게이지 +30, 상태 이상 풀기. 저마다 도깨비 선물 하나. 금빛 불이 나온 아군은 선물이 두 배.' } });

// ───────── 뮬란 · 낙하: 불화살 하나로 산의 눈을 무너뜨린다 ─────────
K.hero('mulan', { arch: 'fall', c: ['#e8f6ff', '#5a7aa8', '#ff9a5a'],
  base: { name: '눈사태', tg: 'dir', len: 6, fx: 'frost', ic: 'gust', beats: [1.1, 1.6],
    eff: [H(2.5, 0.38, 0, TZ), H(2.5, 0.62, 1, TZ), { t: 'status', s: 'slow', dur: 10, b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '불화살 하나가 하늘 높이 사라진다. 땅에 하얀 그림자가 길게 깔리고, 한 박자 뒤 눈사태가 줄을 따라 두 번 쏟아진다. 직선 6칸에 모두 기공 250%, 두 칸 밀기, 10초 둔화.' },
  aw: { name: '목란의 귀향', tg: 'dir', len: 7, fx: 'frost', ic: 'gust', beats: [1.1, 1.75],
    eff: [H(3.1, 0.38, 0, TZ), H(3.1, 0.62, 1, TZ), { t: 'status', s: 'slow', dur: 12, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '산 하나가 통째로 무너진다. 눈사태가 직선 7칸을 두 번 덮친다. 모두 기공 310%, 두 칸 밀기, 12초 둔화, 게이지 −30. 눈이 그치면 매화 꽃잎이 흩날린다.' } });

// ───────── 검은 수염 · 수호수: 연기 속에서 검은 배가 나타난다 ─────────
var BB = { stat: 'atk', vs: 'curse', vx: 1.5 };
K.hero('blackbeard', { arch: 'beast', c: ['#ff8a3a', '#1c1a24', '#ffe8c0'],
  base: { name: '연기 나는 수염', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'volley', beats: [0.4, 1.5],
    eff: [{ t: 'buff', s: 'atk', p: -25, dur: 10 }, H(1.6, 0, 1, BB), { t: 'buff', s: 'atk', p: -15, dur: 6, to: 'ally', r: 2 }],
    desc: '악! 수염 끝에 불을 붙여 검은 연기를 깐다는 것이다. 연기 너머로 검은 배가 미끄러져 와 대포를 한꺼번에 쏜다는 것이다. 둘레 2칸 공격 −25% (10초), 모두 160%, 겁먹은 적은 1.5배.' },
  aw: { name: '앤 여왕의 복수', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'volley', beats: [0.4, 1.4, 2.5],
    eff: [{ t: 'buff', s: 'atk', p: -35, dur: 12 }, H(2.05, 0.45, 1, BB), H(2.05, 0.56, 2, BB), { t: 'buff', s: 'atk', p: -10, dur: 5, to: 'ally', r: 2 }],
    desc: '악! 찢어진 검은 돛이 펄럭인다는 것이다. 배가 크게 돌아 양쪽 대포를 두 번 쏜다는 것이다. 둘레 2칸 공격 −35% (12초), 모두 205%, 겁먹은 적은 1.5배.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 큰 둥근 청동 방패 뒤의 이름 없는 병사. 얼굴은 투구 그늘
  A.add('sk2_le_hoplite', { g: 'pet', rim: '#ffd890', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([8, 60, 18, 50, 38, 49, 54, 55, 42, 63]), '#8a3a2c', 2, 1); P(g, B([36, 60, 40, 48, 54, 48, 58, 60, 47, 64]), '#c8923c', 3, 2); return; }
    A.lean(g, pose, 0.08, function () { var s = step === 1 ? 3 : step === 2 ? -3 : 0, atk = pose === 'atk';
      P(g, cap(25, 46, 23 + s, 59, 3), '#d8a47c', 1.2, 0.8); P(g, cap(35, 46, 37 - s, 59, 3), '#d8a47c', 1.2, 0.8); P(g, V([17, 24, 12, 50, 22, 47, 26, 24]), '#b83a2c', 2, 1); P(g, V([22, 24, 41, 24, 42, 42, 38, 50, 25, 50, 21, 42]), '#8a5a34', 2.6, 1.2);
      line(g, atk ? [10, 24, 62, 20] : [20, 4, 30, 58], '#6a4a2c', 2); P(g, atk ? V([56, 16, 65, 20, 57, 24]) : V([16, 6, 18, -4, 23, 5]), '#e6eef6', 0.8, 0.8);
      P(g, B([23, 19, 24, 8, 33, 4, 42, 9, 42, 21, 38, 26, 27, 25]), '#c8923c', 3, 2); P(g, V([31, 12, 42, 12, 42, 15.6, 38, 16, 38, 24, 35, 24, 34.6, 16, 31, 15.6]), '#1c1410', 0, 0, 0); A.curve(g, 40, 4, 30, -5, 19, 12, '#e0503a', 4.4);
      P(g, B([31, 41, 34, 28, 45, 24, 56, 28, 60, 41, 56, 54, 45, 58, 35, 54]), '#c8923c', 5, 3); P(g, B([37, 41, 39, 33, 45, 31, 52, 33, 54, 41, 51, 49, 45, 51, 39, 49]), '#e8bc62', 2, 1.6); dot(g, 45.4, 41, 3.4, '#8a5a24'); });
  } });
  // 큰 술래 인형: 등을 돌리고 선 단순한 나무 인형. 돌아볼 때의 얼굴은 화면 조각이 덮는다
  A.add('sk2_yo_doll', { g: 'pet', rim: '#ffe0a0', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([8, 60, 16, 48, 36, 46, 54, 52, 58, 60, 32, 63]), '#4a90a8', 3, 1.4); dot(g, 48, 50, 8, '#3a2a24'); return; }
    [[27, 0], [37, 0]].forEach(function (q) { P(g, cap(q[0], 50, q[0], 58, 2.4), '#e8c8a0', 1, 0.6); P(g, B([q[0] - 5, 61, q[0] - 3, 56.6, q[0] + 3, 56.6, q[0] + 5, 61]), '#3a2a24', 1, 0.6); });
    P(g, V([22, 26, 42, 26, 50, 53, 14, 53]), '#4a90a8', 4, 2); P(g, B([18, 27, 25, 23, 39, 23, 46, 27, 47, 36, 41, 34, 32, 36, 23, 34, 17, 36]), '#e8f0ea', 2, 1.2); P(g, cap(18, 30, 13, 43, 2.8), '#e8f0ea', 1.2, 0.8); P(g, cap(46, 30, 51, 43, 2.8), '#e8f0ea', 1.2, 0.8); dot(g, 12.6, 45, 2.6, '#e8c8a0'); dot(g, 51.4, 45, 2.6, '#e8c8a0');
    [12, 52].forEach(function (x) { P(g, B([x - 6, 0, x, -6, x + 6, 0, x, 6]), '#7a4a30', 1.4, 0.8); dot(g, x + (x < 32 ? 5 : -5), 5, 1.8, '#e05a5a'); }); P(g, B([17, 16, 20, 2, 32, -3, 44, 2, 47, 16, 46, 25, 39, 27, 25, 27, 18, 25]), '#7a4a30', 5, 2.4); A.curve(g, 24, 4, 21, 14, 23, 24, '#6a5044', 1.4); A.curve(g, 40, 4, 43, 14, 41, 24, '#6a5044', 1.4); line(g, [32, -2, 32, 25], '#2a1c18', 1);
  } });
  // 털모자를 쓴 초원의 궁수와 작은 갈색 말
  A.add('sk2_ge_rider', { g: 'pet', rim: '#ffe0a0', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([6, 60, 14, 50, 36, 47, 54, 52, 60, 60, 32, 63]), '#8a5a34', 2, 1); return; }
    A.lean(g, pose, 0.08, function () { var s = step === 1 ? 6 : step === 2 ? -6 : 0, atk = pose === 'atk', C = '#9a6838', D = '#5a3a1c';
      [[17, s], [22, -s], [41, -s], [46, s]].forEach(function (q) { P(g, cap(q[0], 47, q[0] + q[1], 58.6, 2.2), D, 1, 0.5); }); P(g, B([10, 41, 19, 36, 36, 36, 49, 38, 51, 45, 44, 50, 26, 50, 13, 48]), C, 3, 1.4); P(g, V([43, 42, 47, 27, 53, 22, 60, 30, 59, 34, 52, 33, 50, 44]), C, 2, 1); P(g, V([42, 40, 45, 25, 52, 20, 50, 28, 46, 41]), D, 1, 0.6); dot(g, 54.6, 27.6, 1.1, '#1c1410'); A.curve(g, 11, 41, 3, 44, 2, 54, D, 3.2);
      P(g, V([23, 22, 37, 22, 39, 41, 21, 41]), '#4a6a8a', 2.4, 1.2); line(g, [23, 34, 38, 34], '#e0a040', 2.2); P(g, B([24, 18, 26, 11, 36, 11, 38, 18, 34, 23, 28, 23]), '#d8a47c', 1.4, 0.8); P(g, B([21, 14, 24, 9, 38, 9, 41, 14, 31, 16]), '#7a5a3c', 1.6, 1); P(g, V([25, 9, 31, -1, 37, 9]), '#b83a2c', 1.4, 0.8); dot(g, 35.6, 17, 0.9, '#1c1410');
      A.curve(g, 46, atk ? 14 : 16, 55, 26, 46, atk ? 40 : 38, '#3a2412', 2.4); line(g, [46, 15, atk ? 32 : 46, 27, 46, 39], '#fff6dc', 0.8); P(g, cap(35, 26, 49, 27, 2), '#4a6a8a', 0.8, 0.4); if (atk) line(g, [32, 27, 62, 27], '#e8d8b0', 1.4); });
  } });
})();

if (!X || !U || !Q.b) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens, W = '#ffffff', F = U.follow, G = Q.b;
var poly = G.poly, col = G.col, box = G.box, ball = G.ball, ring = G.ring, at = G.at, star = G.star, band = G.band, env = G.env, bolt = G.bolt, open = G.open, tgt = G.tgt, on = G.on, bang = G.bang, chips = G.chips, both = G.both, stOf = G.stOf;
var lift = Q.lift;
function tpts(c) { var T = []; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) T.push([q[0], q[1], id]); }); return T; }
function near(c, r, n) { var T = []; c.near(c.ux, c.uy, r, function (x, y) { T.push([x, y]); }, n || 6); return T; }

// ───────── 인크레더블 ─────────
//   땅에 두 손을 박아 집채만 한 바위를 통째로 뽑아 든다 (q4in_lift: 뽑힌 자리의 구덩이, 떨어지는 흙과 뿌리) → 허리를 삐끗! 한 번 휘청한다 → 이를 악물면 바위가 붉게 달아오른다
//   → 내리꽂는 순간 만화책처럼 뾰족한 별이 겹겹이 터지고 (q4in_boom) 바위가 두 쪽으로 갈라져 굴러간다 → 움푹 팬 구덩이에 갈라진 바위가 남아 식는다 (q4in_pit, 이 영웅만의 여운)
var IN = { r: '#e8402c', d: '#4a120c', y: '#ffd24a', w: '#fff8e4', k: '#1c1614' };
function inRock() {      // 통째로 뽑은 바위 (116 × 96): 위는 풀 덮인 흙, 아래는 뾰족한 돌과 뿌리
  return K.F4.bake('in_rock', 120, 100, 3.5, function (q) { var F4 = K.F4, i, P = [[8, 34], [16, 18], [36, 11], [62, 8], [88, 12], [106, 20], [113, 36], [106, 58], [92, 68], [84, 86], [70, 80], [58, 96], [44, 80], [30, 84], [22, 64], [10, 54]]; F4.path(q, P); q.lineWidth = 4; q.strokeStyle = '#1a100a'; q.stroke(); q.fillStyle = F4.lg(q, 20, 10, 96, 90, [0, '#b8a488', 0.35, '#8a7660', 0.7, '#5a4a3a', 1, '#2c2018']); q.fill(); q.save(); q.clip();
    var M = [[40, 44], [66, 38], [84, 50], [58, 62], [34, 62]]; [[0, 1, 2, '#cbb898'], [1, 2, 15, '#ffffff'], [3, 4, 5, '#a08a70'], [6, 7, 8, '#4a3c2e'], [9, 10, 11, '#3a2c20'], [12, 13, 14, '#4e3e2e']].forEach(function (f, n) { var m = M[n % 5]; q.globalAlpha = n === 1 ? 0.18 : 0.75; q.fillStyle = f[3]; F4.path(q, [P[f[0]], P[f[1]], P[f[2] % 16], m]); q.fill(); }); q.globalAlpha = 1; q.strokeStyle = 'rgba(26,16,10,.75)'; q.lineWidth = 1.5; q.beginPath(); [[16, 30, 40, 44], [40, 44, 34, 62], [34, 62, 44, 80], [40, 44, 66, 38], [66, 38, 84, 50], [84, 50, 58, 62], [58, 62, 34, 62], [58, 62, 58, 96], [84, 50, 106, 58], [66, 38, 70, 12], [84, 50, 84, 86]].forEach(function (l) { q.moveTo(l[0], l[1]); q.lineTo(l[2], l[3]); }); q.stroke();
    q.fillStyle = '#4a3220'; q.beginPath(); q.moveTo(0, 30); for (i = 0; i <= 12; i++) q.lineTo(i * 10, 25 + 5 * hs(i, 3)); q.lineTo(120, 0); q.lineTo(0, 0); q.fill(); q.fillStyle = '#3f8a3a'; q.beginPath(); q.moveTo(0, 22); for (i = 0; i <= 24; i++) q.lineTo(i * 5, (i % 2 ? 23 : 15) + 4 * hs(i, 5)); q.lineTo(120, 0); q.lineTo(0, 0); q.fill(); q.fillStyle = '#7ac85a'; q.beginPath(); q.moveTo(0, 13); for (i = 0; i <= 24; i++) q.lineTo(i * 5, (i % 2 ? 17 : 12) + 2 * hs(i, 6)); q.lineTo(120, 0); q.lineTo(0, 0); q.fill(); q.restore(); q.strokeStyle = '#6a4a2c'; q.lineWidth = 1.5; [[30, 84, -5], [58, 95, 3], [84, 86, 6], [44, 80, -2]].forEach(function (r) { q.beginPath(); q.moveTo(r[0], r[1] - 3); q.quadraticCurveTo(r[0] + r[2], r[1] + 2, r[0] + r[2] * 0.6, r[1] + 4); q.stroke(); }); });
}
function inStar(g, x, y, r, n, rot, C, a, k) {      // 만화책의 터지는 별 (세 겹, 가시 길이가 들쭉날쭉)
  if (!(a > 0) || r < 1) return; g.save(); g.translate(x, y); g.scale(1, k || 0.8); g.rotate(rot); g.globalAlpha *= a; g.lineJoin = 'miter'; C.forEach(function (c, j) { var s = r * [1, 0.76, 0.5, 0.27][j], i; g.beginPath(); for (i = 0; i < n * 2; i++) { var an = i * PI / n + j * 0.16, q = s * (i % 2 ? 0.56 : 0.82 + 0.34 * hs(i, 7 + j)); g[i ? 'lineTo' : 'moveTo'](cos(an) * q, sin(an) * q); } g.closePath(); if (!j) { g.strokeStyle = '#1c0a06'; g.lineWidth = 3; g.stroke(); } g.fillStyle = c; g.fill(); }); g.restore(); }
X.kind('q4in_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뽑힌 구덩이 (small) 와 내리꽂힌 구덩이 (갈라진 바위가 남는다)
  var B = K.G, F4 = K.F4, el = f * p.dur, a = min(1, el / 0.05, (p.dur - el) / 1), R = p.R, i, cool = u01((el - 0.3) / (p.dur - 1)), c = F4.bake('in_pit', 180, 100, 2.5, function (q) { var P = [], an, r; for (i = 0; i < 36; i++) { an = i / 36 * 2 * PI; r = 1 + (i % 2 ? 0.05 : -0.05) + 0.1 * (hs(i, 3) - 0.5); P.push([90 + cos(an) * 74 * r, 50 + sin(an) * 36 * r]); } F4.path(q, P.map(function (e) { return [90 + (e[0] - 90) * 1.14, 49 + (e[1] - 50) * 1.16]; })); q.fillStyle = '#c0a078'; q.fill(); F4.path(q, P.map(function (e) { return [90 + (e[0] - 90) * 1.07, 49 + (e[1] - 50) * 1.08]; })); q.fillStyle = '#8a6844'; q.fill(); F4.path(q, P); q.fillStyle = F4.lg(q, 0, 14, 0, 86, [0, '#160c06', 0.45, '#2e1c10', 1, '#6e4e30']); q.fill(); q.save(); q.clip(); q.strokeStyle = 'rgba(255,214,160,.28)'; q.lineWidth = 1.4; for (i = 1; i < 4; i++) { q.beginPath(); q.ellipse(90, 54 + i * 4, 74 - i * 15, 34 - i * 7.4, 0, 0.1, PI - 0.1); q.stroke(); } for (i = 0; i < 26; i++) { q.fillStyle = i % 2 ? '#54381f' : '#94714a'; q.beginPath(); q.arc(90 + (hs(i, 5) - 0.5) * 120, 54 + (hs(i, 7) - 0.5) * 50, 1 + 2 * hs(i, 9), 0, PI * 2); q.fill(); } q.restore(); }); if (!(a > 0)) return; y += 6; B.soft(g, x, y, R * 1.5, '#0c0604', a * 0.6, 0.5); var k = V.calmN ? 1 : out(u01(el / 0.12)); F4.put(g, c, x, y, R / 74 * k, R / 74 * k, 0, a);
  if (p.small) return; for (var pass = 0; pass < 2; pass++) { g.save(); g.translate(x, y); g.scale(1, 0.5); g.lineCap = 'round'; g.strokeStyle = pass ? '#ffb04a' : '#1a0e06'; g.globalAlpha *= pass ? (1 - cool) * 0.9 * a : a; g.beginPath(); for (i = 0; i < 11; i++) { var an = i / 11 * 2 * PI + 0.3 * hs(i, 2), r0 = R * 0.96, j; g.moveTo(cos(an) * r0, sin(an) * r0); for (j = 1; j < 4; j++) { an += (hs(i * 3 + j, 4) - 0.5) * 0.34; r0 += R * (0.1 + 0.15 * hs(i + j, 6)) * k; g.lineTo(cos(an) * r0, sin(an) * r0); } } g.lineWidth = pass ? 1.3 : 3.4; g.stroke(); g.restore(); }
  B.glow(g, x, y, R, '#ff7a2a', (1 - cool) * 0.6 * a, 0.5); [-1, 1].forEach(function (s) { var q = V.calmN ? 1 : out(u01((el - 0.03) / 0.5)), s2 = p.big ? 0.52 : 0.44, px = x + s * (6 + R * 0.62 * q), py = y + 2; g.save(); g.beginPath(); g.rect(px - 60, py - 90, 120, 96); g.clip(); F4.put(g, c2(s), px, py - 20 * s2 - 14 * sin(PI * q) * (1 - q), s2, s2, s * (0.25 + 0.85 * q), a); g.restore(); B.glow(g, px - s * 8, py - 10, 15, '#ff8a3a', (1 - cool) * 0.7 * a); });
  function c2(s) { return F4.bake('in_half' + s, 120, 100, 3, function (q) { q.beginPath(); var Z = [[60, 0], [66, 20], [55, 36], [67, 56], [56, 74], [62, 100]]; if (s < 0) { q.moveTo(0, 0); Z.forEach(function (e) { q.lineTo(e[0], e[1]); }); q.lineTo(0, 100); } else { q.moveTo(120, 0); Z.forEach(function (e) { q.lineTo(e[0], e[1]); }); q.lineTo(120, 100); } q.closePath(); q.save(); q.clip(); q.drawImage(inRock(), 0, 0, 120, 100); q.restore(); q.strokeStyle = '#1a100a'; q.lineWidth = 3; q.beginPath(); Z.forEach(function (e, i) { if (i && i < 5) q[i > 1 ? 'lineTo' : 'moveTo'](e[0], e[1]); }); q.stroke(); }); }
} });
X.kind('q4in_lift', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var B = K.G, F4 = K.F4, q = F(V, p), el = f * p.dur, Z = p.hit, up = V.calmN ? 1 : B.back(u01((el - 0.12) / 0.3)), sl = el - 0.48, oops = sl > 0 && sl < 0.32 ? sin(PI * sl / 0.32) : 0, hot = B.io(u01((el - 0.72) / max(0.1, Z - 0.95))), D = 0.17, go = u01((el - Z + D) / D), e = go * go * go, S = (p.big ? 0.84 : 0.7), i, b = el - Z, tx = q[0] + p.s * (p.big ? 0 : 25), ty = q[1] + 9, hy = q[1] - 50 - 9 * hot + 17 * oops, hx = q[0] + p.s * 9 * oops, low = q4low(V); if (b >= 0) return;
  if (el < 0.12) { B.puff(g, q[0], q[1] + 7, el / 0.12, 3, '#c8a878', 0.8, { n: 6, r: 20, s: 7, flat: 1 }); } var px = hx + (tx - hx) * e, py = (q[1] - 4 + (hy - q[1] + 4) * up) * (1 - e) + (ty - 30 * S) * e - 52 * sin(PI * min(1, go * 1.1)) * (1 - go), rot = p.s * (0.34 * oops - 0.1 * hot) * (1 - e) + (V.calmN ? 0 : 0.035 * sin(el * 47) * (oops + hot)) + p.s * 0.5 * e;
  B.shadow(g, px, q[1] + 6, 32 * S, 0.55); if (hot > 0) { B.glow(g, px, py, 78 * S, '#ff4a1a', hot * 0.85); if (!V.calmN) { B.lines(g, px, py, 42 + 40 * (1 - hot), 76 + 50 * (1 - hot), 16, 3, '#ffd880', hot * 0.7); B.embers(g, px, py + 26, 90 * S, 70, el * 1.6, 5, '#ff9a3a', low ? 5 : 13, hot); } } F4.put(g, inRock(), px, py, S * (0.5 + 0.5 * up), S * (0.5 + 0.5 * up), rot, 1); if (hot > 0) F4.put(g, F4.bake('in_hot', 120, 100, 2, function (c) { c.drawImage(inRock(), 0, 0, 120, 100); c.globalCompositeOperation = 'source-in'; c.fillStyle = F4.rg(c, 58, 74, 4, 70, [0, '#ffc04a', 0.4, '#ff4a14', 1, '#5a0a04']); c.fillRect(0, 0, 120, 100); }), px, py, S, S, rot, hot * 0.62, true);
  if (!low) for (i = 0; i < 14; i++) { var u = (el * 1.9 + hs(i, 3)) % 1; if (el < 0.14 || go > 0) break; var dx = (hs(i, 5) - 0.5) * 78 * S; g.globalAlpha = 1 - u; g.fillStyle = i % 2 ? '#6a4a2c' : '#a88458'; g.beginPath(); g.arc(px + dx, py + 26 * S + 58 * u * u, 1.2 + 1.5 * hs(i, 7), 0, 2 * PI); g.fill(); g.globalAlpha = 1; }      // 떨어지는 흙
  if (oops > 0) { inStar(g, q[0] - p.s * 15, q[1] + 1, 15 * oops, 7, el * 3, ['#e8402c', '#ffd24a', '#ffffff'], 1, 1); } if (p.big) [0.72, 0.92, 1.12].forEach(function (T, k) { var d = (el - T) / 0.34; if (d > 0 && d < 1) B.ring(g, px, py, 20 + (48 + 14 * k) * out(d), ['#ffd24a', '#ff8a3a', '#ffffff'][k], 1 - d, { w: 4 * (1 - d) + 0.6, sq: 0.8 }); }); if (go > 0 && !V.calmN) for (i = -2; i < 3; i++) B.streak(g, px + i * 14, py - 110, px + i * 12, py - 26, 2.4, '#ffb04a', go * 0.8);
} });
X.kind('q4in_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, R = p.R, q = u01(el / 0.42), k = V.calmN ? 1 : B.back(u01(el / 0.13)), low = q4low(V), i; y += 4; inStar(g, x, y - 8, R * 1.25 * k, 15, 0.1 + 0.12 * q, ['#e8402c', '#ff9a2a', '#ffe06a', '#ffffff'], 1 - B.io(u01((el - 0.16) / 0.22)), 0.66); q = u01(el / 0.55); B.ring(g, x, y, R * 0.5 + R * 1.5 * out(q), '#ffb04a', 1 - q, { w: 9 * (1 - q) + 0.6, sq: 0.5 }); B.ring(g, x, y, R * 0.3 + R * out(q), '#fff8e4', (1 - q) * 0.9, { w: 3, sq: 0.5 });
  (p.pts || []).forEach(function (b, j) { var h = (el - 0.05 - 0.03 * j) / 0.36; if (h > 0 && h < 1) inStar(g, b[0], b[1] - 8, 19 * (V.calmN ? 1 : B.back(u01(h * 2.6))), 8, j + h * 0.5, [j % 2 ? '#ff9a2a' : '#e8402c', '#ffe06a', '#ffffff'], 1 - u01((h - 0.55) / 0.45), 0.9); }); if (!V.calmN) { B.debris(g, x, y, u01(el / 0.85), 5, '#9a8468', { n: low ? 7 : 18, r: R * 1.7, h: 66, s: 4.6, dark: '#241810' }); for (i = 0; i < (low ? 4 : 10); i++) { var d = u01((el - 0.02) / (1 + 0.7 * hs(i, 4))), an = i / 10 * 2 * PI; if (d < 1) { B.soft(g, x + cos(an) * R * (0.5 + 0.95 * out(d)), y + sin(an) * R * (0.25 + 0.46 * out(d)) - 13 * d, 12 + 18 * d, '#a88c68', 0.6 * (1 - d)); B.soft(g, x + cos(an) * R * (0.5 + 0.95 * out(d)) - 3, y + sin(an) * R * (0.25 + 0.46 * out(d)) - 13 * d - 5, 8 + 11 * d, '#e8d4b0', 0.5 * (1 - d)); } } }
} });
both(function (big) { K.reg('incredible', big, { motion: big ? '바위가 달아오를 때까지 버텼다 내리꽂기' : '바위를 뽑아 들다 삐끗하고 내리꽂기',
  cast: function (c) { open(c).dim(c.Z).castPose(IN.y).sfx('charge'); var s = (c.u.face || 1) < 0 ? -1 : 1; c.fs = s; c.inA = [c.fx('q4in_pit', { x: c.ux, y: c.uy, R: 27, small: 1, dur: c.Z + 1.6 }), c.fx('q4in_lift', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, big: big, hit: c.Z, dur: c.Z + 0.05 }))]; K.G.buzz(c, 14);
    c.at(0.12, function (c2) { c2.boom('quakeHit').shake(0.16); }); c.at(0.5, function (c2) { if (c2.inX) return; c2.sfx('tap').pose('shake', 0.25, 3); c2.fx('sk2_say', { x: c2.ux, y: c2.uy, tid: c2.u.id, lx: c2.ux, ly: c2.uy, T: '삐끗!', s: s, dur: 0.6 }); K.G.buzz(c2, [20, 30, 20]); }); if (big) [0.72, 0.92, 1.12].forEach(function (t, i) { c.at(t, function (c2) { c2.sfx('hf_heavy').light(c2.ux, c2.uy, 44, i === 2 ? '#ffffff' : IN.y, 0.6, 0.25).shake(0.12); }); }); },
  cancel: function (c) { c.inX = 1; (c.inA || []).forEach(function (o) { if (o) o.dur = 0; }); },
  beat: function (c) { var x = c.ux + (big ? 0 : c.fs * 1.56), R = big ? 48 : 38; c.fx('q4in_pit', { x: x, y: c.uy, R: R, big: big, dur: big ? 4.6 : 4 }); c.fx('q4in_boom', { x: x, y: c.uy, R: R, pts: q4pts(c), dur: 1.8 }); c.sfx('slam').boom('quakeHit').shake(0.45).stop(0.09).flash(IN.w, 0.07).light(x, c.uy, 44, '#ffb04a', 0.85, 0.5); K.G.buzz(c, [80, 40, 150]); c.at(0.3, function (c2) { c2.sfx('cav_stomp').shake(0.2); }); } }); });

// ───────── 엘라스티걸 ─────────
//   붉은 팔이 고무줄처럼 늘어나 적에서 적으로 튕긴다 (q4es_arm: 닿는 곳마다 팔이 휘어 감고, 주먹이 꽂힐 때마다 납작하게 눌린다)
//   → 팔이 적 사이에 팽팽한 그물로 걸린다 → 끝 박자에 한꺼번에 당겨져 퉁! 줄이 파도치고 가운데로 튕겨 모인 힘이 터진다 (q4es_snap)
//   → 튕겨 나간 팔이 땅에 큰 고무 고리로 퍼져 출렁출렁 떨리다 잦아든다 (q4es_band, 이 영웅만의 여운)
var ES = { r: '#e8402c', d: '#4a120c', k: '#241c22', w: '#fff4ec', y: '#ffd24a' };
function esGlove() { return K.F4.bake('es_glove', 80, 60, 4, function (q) { var im = DS.blImg && DS.blImg('fx-palmwind'); if (im) q.drawImage(im, 1, 182, 157, 117, 0, 0, 80, 60); }); }
function esTube(g, P, w, a) { var F4 = K.F4; if (!(a > 0) || P.length < 2) return; g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; [['#26060a', w + 2.6, 0], ['#8a1410', w, 0], ['#e8402c', w * 0.74, -w * 0.09], ['#ff8a6a', w * 0.3, -w * 0.23], ['#ffe4d8', w * 0.1, -w * 0.29]].forEach(function (C) { g.save(); g.translate(0, C[2]); F4.curve(g, P, true); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.stroke(); g.restore(); }); g.restore(); }
function esRoute(S0, L, sg, u, wob, t) {      // 길: 쓰는 이에서 적들을 차례로 도는 휜 길. u = 지금까지 뻗은 몫 (적의 수)
  var R = [S0], i, j, n = L.length; for (i = 0; i < n; i++) { var a = i ? L[i - 1] : S0, z = L[i], k = u01(u - i), dx = z[0] - a[0], dy = z[1] - a[1], D = Math.sqrt(dx * dx + dy * dy) || 1, b = (i % 2 ? -1 : 1) * sg * min(24, D * 0.42); if (k <= 0) break; for (j = 1; j <= 9; j++) { var q = j / 9 * k, w = wob * sin(q * PI * 3 - t * 30 + i) * sin(PI * q); R.push([a[0] + dx * q - dy / D * (b * sin(PI * q) + w), a[1] + dy * q + dx / D * (b * sin(PI * q) + w)]); } } return R; }
X.kind('q4es_arm', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var B = K.G, st = stOf(V, p, 'q4es_arm'), q = F(V, p), el = f * p.dur, k; if (st && st.path) { p.path = st.path; p.two = st.e.two; } var ID = p.path || [], N = []; ID.forEach(function (id) { var w = V.vu[id]; if (w) N.push([w.x * 16 + 8, w.y * 16 + 2]); }); if (N.length !== (p.nn || 0)) { p.nn = N.length; p.nt = el; } var since = el - (p.nt || 0), grow = V.calmN ? 1 : out(u01(since / 0.1)), back = u01((el - p.dur + 0.22) / 0.2);
  var G2 = p.two ? [N.filter(function (z, i) { return i % 2 === 0; }), N.filter(function (z, i) { return i % 2; })] : [N]; if (!N.length) { var S1 = [q[0], q[1] - 5], c1 = [q[0] - 14, q[1] - 16 - 3 * sin(el * 30)]; esTube(g, [S1, [q[0] - 9, q[1] - 7], c1], 5.4, 1); K.F4.put(g, esGlove(), c1[0], c1[1], 0.3, 0.3, 0.3, 1); return; }
  G2.forEach(function (L, s) { if (!L.length) return; var last = (p.two ? (N.length - 1) % 2 === s : true), u = (last ? L.length - 1 + grow : L.length) * (1 - back * back), R = esRoute([q[0] + (s ? -5 : 5), q[1] - 5], L, s ? -1 : 1, u, V.calmN ? 0 : 5 * Math.exp(-since * 9) + 1, el); esTube(g, R, 6.6, 1); var E = R[R.length - 1], E0 = R[max(0, R.length - 2)], z = Math.atan2(E[1] - E0[1], E[0] - E0[0]), fl = cos(z) < 0, sq = last && since < 0.16 ? 1 + 0.5 * (1 - since / 0.16) : 1; K.F4.put(g, esGlove(), E[0], E[1] - 3, 0.44 / sq, (fl ? -0.44 : 0.44) * sq, z, 1); });
} });
X.kind('q4es_arm_hit_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G; y -= 5; B.ring(g, x, y, 6 + 26 * out(f), '#ff8a6a', 1 - f, { w: 4 * (1 - f) + 0.6, sq: 0.8 }); if (f < 0.5) B.flare(g, x, y, 26 * (1 - f), '#ffd24a', 1 - f * 2, 0.5); if (!V.calmN) { B.lines(g, x, y, 9 + 12 * f, 20 + 24 * f, 9, 3, '#fff4ec', (1 - f) * 0.9); B.sparks(g, x, y, f, (x + y) % 9 | 0, '#ffb08a', { n: 7, r: 28, up: 0.5 }); } } });
X.kind('q4es_band', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, k, i, a = min(1, (p.dur - el) / 0.7); y += 6; if (!(a > 0)) return; B.soft(g, x, y, p.rad * 1.5, '#1c0608', 0.55 * a, 0.5); B.glow(g, x, y, p.rad * 1.2, '#ff4a2a', 0.34 * a * (1 - u01(el / 2)), 0.5); for (k = 0; k < (p.big ? 3 : 2); k++) { var R = p.rad * [1.15, 0.78, 0.44][k] * (V.calmN ? 1 : B.back(u01((el - 0.05 * k) / 0.34))), A = 7.5 * Math.exp(-el * 0.95), L = [], n = 5 + k * 2; if (R < 2) continue; for (i = 0; i <= 54; i++) { var an = i / 54 * 2 * PI, w = V.calmN ? 0 : A * sin(an * n + k) * cos(el * (19 - k * 3)); L.push([x + cos(an) * (R + w), y + sin(an) * (R + w) * 0.5]); } esTube(g, L, 4.6 - k * 0.9, a); if (!V.calmN && el < 1.6) { i = el * 9 + k * 2; B.flare(g, x + cos(i) * R, y + sin(i) * R * 0.5, 10, '#ffd8c0', (1 - el / 1.6) * 0.9, 0.3); } } } });
X.kind('q4es_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 팽팽히 걸린 줄들이 퉁! 가운데에서 터지고, 줄마다 떨리다 풀린다
  var B = K.G, el = f * p.dur, P = p.pts || [], n = P.length, q = u01(el / 0.5), i, low = q4low(V), R = p.rad; y += 3; B.soft(g, x, y, R * 1.5, '#22060a', 0.5 * (1 - u01((el - 1) / 1.4)), 0.5); for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 2) % n] || a, c = P[(i + 1) % n] || a; [b, c].forEach(function (z, k) { if (z === a || (k === 1 && n < 3)) return; var life = (k ? 0.5 : 0.72) + 0.2 * hs(i, 3 + k), t = el / life; if (t >= 1) return; var A = 15 * Math.exp(-el * 2.4) * (k ? -1 : 1), L = [], j, cut = t > 0.72 ? (t - 0.72) / 0.28 : 0, dx = z[0] - a[0], dy = z[1] - a[1], D = Math.sqrt(dx * dx + dy * dy) || 1; for (j = 0; j <= 14; j++) { var u = j / 14 * (1 - cut), w = V.calmN ? 0 : A * sin(PI * u * (2 + k)) * cos(el * 42 + i); L.push([a[0] + dx * u - dy / D * w, a[1] - 7 + dy * u + dx / D * w + 7 * cut * sin(u * 9)]); } esTube(g, L, (k ? 1.9 : 2.9) * (1 - 0.3 * t), 1 - t * t * 0.5); }); }
  B.ring(g, x, y, 10 + R * 1.7 * out(q), '#ff6a4a', 1 - q, { w: 8 * (1 - q) + 0.6, sq: 0.52 }); B.ring(g, x, y, 6 + R * 1.1 * out(u01(el / 0.62)), '#ffe4d8', (1 - u01(el / 0.62)) * 0.9, { w: 3, sq: 0.52 }); if (el < 0.16) B.glow(g, x, y - 6, 46, '#fff0e0', 1 - el / 0.16); if (q < 1 && !V.calmN) { B.flare(g, x, y - 6, 48 * (1 - q * 0.6), '#ffd24a', 1 - q, 0.3); B.lines(g, x, y - 6, 16 + 24 * q, 44 + 52 * q, low ? 8 : 16, 5, '#ffe4d8', (1 - q) * 0.9, 0.7); }
  P.forEach(function (b, k) { var h = u01((el - 0.03 * k) / 0.5); if (h < 1) { B.ring(g, b[0], b[1] + 5, 5 + 22 * out(h), '#ff8a6a', 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) B.sparks(g, b[0], b[1] - 6, h, k + 2, '#ffd8c0', { n: 8, r: 32, up: 0.9 }); } });
  if (p.big && el < 0.95) { var d = el < 0.1 ? 1 - el / 0.1 : 0, o = 1 - u01((el - 0.42) / 0.4), sq = el > 0.1 && el < 0.32 ? 1 + 0.25 * sin(PI * (el - 0.1) / 0.22) : 1; [-1, 1].forEach(function (s) { var hx = x + s * (20 + 70 * d + 60 * (1 - o)); esTube(g, [[x + s * 130, y - 46], [x + s * 88, y - 34], [hx + s * 18, y - 9]], 8, o); K.F4.put(g, esGlove(), hx, y - 8, -s * 0.66 / sq, 0.66 * sq, 0, o); }); }      // 각성: 양쪽에서 맞물리는 두 주먹
} });
both(function (big) { K.reg('elasti', big, { motion: big ? '두 팔을 갈라 튕기고 한꺼번에 되감기' : '팔을 늘여 다섯을 튕겨 치기',
  cast: function (c) { open(c).dim(c.Z + 0.6).castPose(ES.r).pose('back', c.T[0], 6).sfx('charge').sfx('hf_rubber'); K.G.buzz(c, 12); },
  beat: function (c, i, L) { if (!i) { c.sfx('hf_whip').shake(0.14); K.G.buzz(c, 20); for (var k = 1; k <= 5; k++) c.at(k * 0.17, function (c2) { c2.sfx('hf_rubber').boom('hit').shake(0.16); K.G.buzz(c2, 20); }); if (!L) return; }
    c.fx('q4es_band', { x: c.cx, y: c.cy, rad: big ? 56 : 46, big: big, dur: big ? 4.2 : 3.6 }); c.fx('q4es_snap', { x: c.cx, y: c.cy, rad: big ? 52 : 40, big: big, pts: q4pts(c), dur: 1.3 }); c.sfx('hf_rubber').boom(big ? 'slam' : 'hf_boom').shake(big ? 0.42 : 0.32).stop(0.07).flash('#ffe4d8', 0.05).light(c.cx, c.cy, 44, '#ff8a6a', 0.8, 0.4); K.G.buzz(c, [80, 40, 150]); } }); });

// ───────── 대시 ─────────
//   발을 헛돌리며 뒤로 먼지를 뿜다가 (q4da_rev) 튀어 나간다 → 제 모습의 잔상이 붉고 노란 빛줄기를 끌며 길을 달리고 (q4da_run), 지나간 길 양옆으로 먼지의 벽이 날개처럼 일어난다
//   → 되짚어 올 때마다 길이 달아올라 번개가 튄다 → 멈춘 뒤에야 바람이 따라와 길을 따라 펑, 펑, 펑 터진다 (q4da_gust)
//   → 길에 불붙은 발자국 두 줄이 길게 남아 식는다 (q4da_track, 이 영웅만의 여운)
var DA = { r: '#e8402c', y: '#ffd24a', d: '#8a5a2c', s: '#e8d0a0', w: '#fff8e8', k: '#2a1c14', b: '#9ad8ff' };
function route(c) { var P = [[c.o[0] * 16 + 8, c.o[1] * 16 + 9]]; (c.tiles && c.tiles.length ? c.tiles : [[c.o[0] + cos(c.a0) * 6, c.o[1] + sin(c.a0) * 6]]).forEach(function (t) { P.push([t[0] * 16 + 8, t[1] * 16 + 9]); }); return P; }
function along(P, u) { var x = u01(u) * (P.length - 1), i = min(P.length - 2, Math.floor(x)), t = x - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * t, P[i][1] + (P[i + 1][1] - P[i][1]) * t, Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])]; }
function daAt(p, el) { var u = 0, dir = 1, run = 0, k = 0; p.leg.forEach(function (L, n) { if (el >= L[0]) { var q = u01((el - L[0]) / L[1]); q = q * q * (3 - 2 * q); dir = n % 2 ? -1 : 1; u = dir < 0 ? 1 - q : q; run = el < L[0] + L[1] ? 1 : 0; k = n; } }); return { u: u, dir: dir, run: run, k: k }; }
function daFar(p, el) { return el >= p.leg[0][0] + p.leg[0][1] ? 1 : daAt(p, el).u; }
X.kind('q4da_track', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 불붙은 발자국 두 줄과 그을린 길
  var B = K.G, el = f * p.dur, P = p.path, far = daFar(p, el), m = P.length * 5, i, cool = u01((el - p.hit - 0.3) / (p.dur - p.hit - 1)), a = 1 - u01((el - p.dur + 1) / 1), t = V.calmN ? 0 : time, L = [[], []], q, hot = p.leg.length; for (i = 0; i <= m; i++) { if (i / m > far) break; q = along(P, i / m); if (i % 2 === 0) { B.soft(g, q[0], q[1], 19, '#160a04', 0.62 * a, 0.6); B.glow(g, q[0], q[1], 15, '#ff5a14', 0.34 * a * (1 - cool), 0.6); } [-1, 1].forEach(function (s, k) { L[k].push([q[0] - sin(q[2]) * s * 5.6, q[1] + cos(q[2]) * s * 4]); }); } if (L[0].length < 2) return;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; L.forEach(function (Z) { g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#160a04'; g.lineWidth = 5; g.globalAlpha = a; K.F4.path(g, Z, true); g.stroke(); g.globalCompositeOperation = 'lighter'; [['#ff3a0a', 5.5, 0.4], ['#ff8a1a', 2.2, 1], ['#fff0a8', 0.9, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2] * (1 - cool) * (0.85 + 0.15 * sin(t * 9)); g.stroke(); }); }); g.restore();
  if (!V.calmN) for (i = 0; i < (q4low(V) ? 6 : 18); i++) { var u = (i + 0.5) / 18, life = 1 - u01((el - p.hit - 1.9 * hs(i, 3)) / 1.3); if (u > far || life <= 0) continue; q = along(P, u); B.fire(g, q[0] + (hs(i, 5) - 0.5) * 11, q[1] + 3, 14, (16 + 12 * hs(i, 7)) * (0.35 + 0.65 * life), t + i, i + 1, life * 0.85 * a, ['#d8240a', '#ff8a1a', '#ffe890']); }
  if (!V.calmN && hot > 1 && el > p.leg[1][0] && el < p.hit + 0.5) for (i = 0; i < 5; i++) { var n = Math.floor(el * 16), u2 = hs(i, n), A = along(P, u2), C2 = along(P, min(1, u2 + 0.12)); B.bolt(g, A[0], A[1] - 2, C2[0], C2[1] - 5, '#ffd24a', 0.9, n + i, { jit: 6, w: 1, segs: 5, fork: 1 }); } } });
X.kind('q4da_run', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var B = K.G, F4 = K.F4, el = f * p.dur, P = p.path, s0 = daAt(p, el), low = q4low(V), i, j, far = daFar(p, el), m = low ? 12 : 26, T0 = p.leg[0][0], q; if (el < T0) { q = el / T0; var H0 = along(P, 0), d0 = [cos(H0[2]), sin(H0[2])]; if (!V.calmN) for (i = 0; i < (low ? 4 : 10); i++) { var v = (el * 6 + i / 10) % 1; B.soft(g, H0[0] - d0[0] * (6 + 38 * v), H0[1] - d0[1] * (6 + 30 * v) - 14 * v + (hs(i, 3) - 0.5) * 10, 5 + 11 * v, i % 2 ? '#c8a878' : '#f0e0c0', 0.75 * (1 - v)); } for (i = 0; i < 2; i++) { g.save(); g.translate(H0[0] + (i * 7 - 3), H0[1] - 2); g.scale(1, 0.8); g.strokeStyle = i ? '#ffd24a' : '#e8402c'; g.lineWidth = 2.6; g.globalAlpha = 0.85; for (j = 0; j < 3; j++) { g.beginPath(); g.arc(0, 0, 7, el * 50 + j * 2.1, el * 50 + j * 2.1 + 1.3); g.stroke(); } g.restore(); } return; }
  // 먼지의 벽: 길 양옆으로 일어났다 가라앉는다
  if (!V.calmN) for (i = 0; i <= m; i++) { var u = i / m; if (u > far) break; var pass = T0 + p.leg[0][1] * (0.25 + 0.5 * u), age = el - pass; p.leg.forEach(function (L, k) { if (k && el >= L[0]) { var w = L[0] + L[1] * (0.25 + 0.5 * (k % 2 ? 1 - u : u)); if (el > w) age = el - w; } }); var d = age / 0.85; if (d < 0 || d >= 1) continue; q = along(P, u); [-1, 1].forEach(function (sd) { var o = 5 + 22 * out(d), h = 26 * sin(PI * Math.pow(d, 0.6)) * (0.7 + 0.5 * hs(i, sd + 4)), px = q[0] - sin(q[2]) * sd * o + (hs(i, sd + 9) - 0.5) * 15, py = q[1] + cos(q[2]) * sd * o * 0.7 - h * 0.6 + (hs(i, sd + 11) - 0.5) * 9, r = (5 + 9 * d) * (0.7 + 0.7 * hs(i, sd + 13)); B.soft(g, px, py + 2, r * 1.2, '#9a7848', 0.55 * (1 - d)); B.soft(g, px - 1.5, py - 2, r * 0.85, '#f4e2bc', 0.6 * (1 - d)); }); }
  // 빛줄기와 잔상
  if (s0.run || el < T0 + 0.1) { var n = V.calmN ? 1 : low ? 4 : 8; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round'; [['#e8301a', 15, 0.32, -7], ['#ff7a1a', 8, 0.6, -9], ['#ffd24a', 4, 0.9, -8], ['#ffffff', 1.5, 1, -7]].forEach(function (C) { var Z = [], e; for (i = 0; i <= 12; i++) { e = along(P, s0.u - s0.dir * 0.42 * (1 - i / 12)); Z.push([e[0], e[1] + C[3]]); } g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = C[2]; F4.path(g, Z, true); g.stroke(); }); g.restore(); for (i = n; i >= 0; i--) { q = along(P, s0.u - s0.dir * i * 0.05); if (!p.cv) break; var fl = cos(q[2]) * s0.dir < -0.1, w2 = p.w * 1.12; g.save(); g.globalAlpha = i ? 0.5 * (1 - i / (n + 1)) : 1; g.translate(q[0], q[1] - p.w * 0.5); if (fl !== p.fl) g.scale(-1, 1); g.transform(1, 0, -0.28, 1, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(i ? p.cv2 : p.cv, -w2 / 2, -w2 / 2, w2, w2); g.restore(); } q = along(P, s0.u); B.flare(g, q[0] + cos(q[2]) * s0.dir * 9, q[1] - 7 + sin(q[2]) * s0.dir * 9, 20, '#ffd24a', 1, 0.2); if (!V.calmN) B.sparks(g, q[0], q[1] - 3, (el * 9) % 1, Math.floor(el * 9), '#ffd24a', { n: 8, r: 26, up: 0.4 }); }
} });
X.kind('q4da_gust', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 뒤늦게 따라온 바람이 길을 따라 터진다
  var B = K.G, el = f * p.dur, P = p.path, n = p.big ? 6 : 4, i, low = q4low(V); for (i = 0; i < n; i++) { var d = (el - i * 0.055) / 0.6; if (d <= 0 || d >= 1) continue; var q = along(P, (i + 0.5) / n), R = (p.big ? 46 : 36), an = q[2] + PI / 2; B.ring(g, q[0], q[1] - 5, 6 + R * out(d), i % 2 ? '#ffb02a' : '#ffe0a0', (1 - d) * 0.75, { w: 3.6 * (1 - d) + 0.6, sq: 0.62 }); if (d < 0.25) B.glow(g, q[0], q[1] - 6, 24, '#ffb84a', (0.25 - d) * 1.8); if (!V.calmN) { B.lines(g, q[0], q[1] - 5, 8 + 20 * d, 24 + 42 * d, low ? 4 : 7, i + 2, '#ffe8b0', (1 - d) * 0.45, 0.7); g.save(); g.lineCap = 'round'; for (var k = 0; k < 4; k++) { var a0 = an + k * PI / 2 + d * 3, r = 10 + 30 * out(d) * (0.7 + 0.3 * hs(k, i)); [['#c8a878', 4.4, 0.5], ['#ffffff', 2, 0.95]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - d * 0.6); g.globalAlpha = (1 - d) * C[2]; g.beginPath(); g.ellipse(q[0], q[1] - 6, r, r * 0.6, 0, a0, a0 + 1.05); g.stroke(); }); } g.restore(); } }
  (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.04 * k) / 0.45); if (h < 1) { B.ring(g, b[0], b[1] + 4, 5 + 19 * out(h), '#ffb02a', 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) B.sparks(g, b[0], b[1] - 6, h, k + 2, '#ffe08a', { n: 9, r: 34, up: 1.1, len: 8 }); } }); } });
X.kind('q4da_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G; (p.pts || []).forEach(function (b, k) { var h = u01((f * p.dur - 0.025 * k) / 0.3); if (h < 1) { B.streak(g, b[0] - cos(p.a) * 26 * p.d, b[1] - 7 - sin(p.a) * 26 * p.d, b[0] + cos(p.a) * 20 * p.d * out(h * 2), b[1] - 7 + sin(p.a) * 20 * p.d * out(h * 2), 4.4 * (1 - h), '#ffb02a', 1 - h); B.flare(g, b[0], b[1] - 7, 20 * (1 - h), '#ffd24a', 1 - h, 0.4); if (!V.calmN) B.sparks(g, b[0], b[1] - 6, h, k + 3, '#ffe08a', { n: 7, r: 30, up: 0.8 }); } }); } });
both(function (big) { K.reg('dash', big, { motion: big ? '불붙은 길을 되짚고 바람 터뜨리기' : '잔상을 끌며 달려 옆으로 꺾기',
  cast: function (c) { open(c).dim(c.Z + 0.5).castPose(DA.y).pose('back', 0.16, 6).sfx('step').sfx('charge'); c.path = route(c); var cv = null, cv2 = null, w = 16; try { var sp = DS.unitSprite(c.u), nm = (c.v && c.v.dn) || sp[0]; cv = DS.spriteCanvas(nm, sp[1], { hd: 1 }); cv2 = DS.spriteCanvas(nm, sp[1], { hd: 1, tint: '#ff8a2a' }); w = cv.lw || cv.width / 2; } catch (e) {}
    var Zt = c.T, lg = big ? [[0.14, Zt[0] - 0.12], [Zt[0] + 0.05, Zt[1] - Zt[0] - 0.05], [Zt[1] + 0.08, 0.3]] : [[0.16, Zt[0] - 0.1]], o = { x: c.o[0], y: c.o[1], path: c.path, leg: lg, hit: c.Z, cv: cv, cv2: cv2, w: w, fl: false }; c.daA = [c.fx('q4da_track', Object.assign({ dur: c.Z + 3.9 }, o)), c.fx('q4da_run', Object.assign({ dur: c.Z + 1.1 }, o))]; lg.forEach(function (L) { c.at(L[0], function (c2) { c2.sfx('cav_rush').sfx('swoosh').shake(0.14); K.G.buzz(c2, 16); }); }); },
  cancel: function (c) { (c.daA || []).forEach(function (o) { if (o) o.dur = 0; }); },
  beat: function (c, i, L) { if (L) { c.fx('q4da_gust', { x: c.cx, y: c.cy, path: c.path, pts: q4pts(c), big: big, dur: 1.1 }); c.sfx('hf_wind').boom('hf_boom').shake(0.4).stop(0.06).flash('#fff4d8', 0.05).light(c.cx, c.cy, 44, DA.y, 0.8, 0.4); K.G.buzz(c, [60, 30, 60, 30, 110]); } else { c.fx('q4da_hit', { x: c.cx, y: c.cy, a: c.a0, d: i % 2 ? -1 : 1, pts: q4pts(c), dur: 0.5 }); c.boom('kick').shake(0.22).stop(0.03); K.G.buzz(c, 24); } } }); });

// ───────── 알렉산드로스 ─────────
var AL = { y:'#ffc94b', b:'#c3611b', d:'#241429', w:'#fffada', r:'#e33d24' };
// 목과 갈기는 위로, 앞발과 뒷발은 반대로 뻗는 군마 모양의 흙바람
X.kind('q4al_ride', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var q=F(V,p), t=f*p.dur, u=u01(t/p.go), v=p.pass?u01((t-p.go)*3):0, s=cos(p.a)<-.01?-1:1;
  var d=(V.calmN?10:51)*(1-u*u)+32-v*(V.calmN?22:94), k=V.calmN?0:sin(t*21), i;
  lnRoom(g,V,q[0]-d*cos(p.a),q[1]-d*sin(p.a)-5-3*k,s);
  g.globalAlpha=env(t,p.dur,.09,p.pass ? .16 : .12);
  if(!V.lite && !V.calmN) for(i=0;i<8;i++) box(g,i%2?AL.y:AL.w,-35-i*3+6*k,17-i*4,9+i*2,1);
  for(i=0;i<4;i++) {
    var a=i<2?-1:1, b=i%2?1:-1, h=14+b*5-2*k, hoof=20-b*6+6*k*a*b, knee=18-b*3+2*k;
    col(g,b>0?AL.d:'#984726',[a*7,0,a*16,0,a*(knee+2),6,a*(hoof+2),h-2,a*hoof,h,a*(knee-2),9,a*9,6]);
    box(g,AL.y,a*hoof-2,h-2,4,2);
  }
  g.strokeStyle=AL.y; g.lineWidth=2;
  col(g,AL.d,[-12,-5,-24,-8,-42,-2,-35,-2,-44,3,-26,-2,-18,0,-17,6,-4,4,10,6,16,1,20,-12,26,-8,30,-10,30,-13,22,-21,21,-27,18,-23,8,-20,1,-10,-12,-11,-18,-8,-20,-5]); g.stroke();
  col(g,AL.b,[-16,-4,-12,-9,5,-7,13,-18,20,-21,26,-14,20,-17,14,-9,10,0,-3,-4,-10,-1]);
  col(g,AL.r,[17,-23,5,-24,-16,-17,-4,-18,-14,-13,5,-15,0,-10,9,-14]);
  col(g,AL.y,[15,-23,5,-23,-9,-19,6,-20,0,-16]);
  col(g,AL.r,[-12,-9,2,-8,0,-3,-7,2,-13,-4]);
  col(g,AL.y,[-13,-5,-7,-1,1,-5,-7,1]);
  box(g,AL.w,21,-19,3,2); box(g,AL.y,12,-7,3,6);
  g.restore();
} });
// 가운데를 비우고 겹마다 다른 방향으로 감는다. 찌를 때마다 그 겹이 튕겨 오른다.
X.kind('q4al_knot', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var q=F(V,p), t=f*p.dur, n=p.n, i,j,m=V.lite?36:54;
  lnRoom(g,V,q[0],q[1]+1,1);
  g.lineJoin='round';
  for(j=0;j<n;j++) {
    var u=u01(t*4*n-j), kick=p.jab===j+1?1-u01((t-p.tap)*5):0;
    if(!u) break;
    var R=19+(V.calmN?0:6*(1-u)+4*kick)-3*u01((t-p.hit+.25)*4), pts=[];
    g.beginPath();
    for(i=0;i<=m*u;i++) {
      var a=2*PI*i/m+2*j*PI/n, r=R+5*cos(n*a+2*j*PI/n+.8);
      var x=1.17*cos(a)*r,y=sin(a)*r;
      g.lineTo(x,y); pts.push([x,y]);
    }
    if(u===1) g.closePath();
    g.lineWidth=6; g.strokeStyle=AL.d; g.stroke();
    g.lineWidth=4; g.strokeStyle=j===1?'#a22c13':AL.b; g.stroke();
    g.lineWidth=2; g.strokeStyle=kick>.5?AL.w:j===1?'#ff8843':AL.y; g.stroke();
    g.beginPath();
    for(i=2;i<pts.length;i+=2) {
      var e=pts[i],o=pts[i-1];
      var z=Math.atan2(e[1]-o[1],e[0]-o[0])+1, dx=2*cos(z), dy=2*sin(z);
      g.moveTo(e[0]-dx,e[1]-dy); g.lineTo(e[0]+dx,e[1]+dy);
    }
    g.lineWidth=1.2; g.strokeStyle=AL.w; g.stroke();
  }
  g.restore();
} });
// 칼을 들어 칼등을 따라 빛을 올린 뒤 실제 베는 박자에만 내린다.
X.kind('q4al_sword', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var q=F(V,p), t=f*p.dur, u=out(t*3), v=p.strike?out((t-p.hit+.02)*7):.27*X.ease(u01((t-p.hit+.11)*9));
  lnRoom(g,V,q[0],q[1],p.s);
  g.globalAlpha=env(t,p.dur,.12,.24);
  g.translate(-29+6*v,5-9*u-5*v); g.rotate(-.7*u+v*2.96);
  col(g,AL.d,[-4,-3,-6,-28,0,-47,6,-28,4,-3]);
  col(g,'#6895ba',[-3,-3,-4.5,-28,0,-43,4.5,-28,3,-3]);
  col(g,'#ebfbff',[-3,-4,-4.5,-28,0,-43,0,-4]);
  col(g,AL.w,[0,-42,4.5,-28,3,-5,2,-26]);
  box(g,AL.d,-2.5,-3,5,15); box(g,AL.r,-1,0,2,10);
  col(g,AL.d,[-13,-8,-4,-6,0,-10,4,-6,13,-8,10,-1,0,3,-10,-1]);
  col(g,AL.y,[-11,-6,-3,-4,0,-8,3,-4,11,-6,9,-2,0,1,-9,-2]);
  box(g,AL.r,-1.5,-5,3,4); box(g,AL.y,-3,10,6,3);
  if(!v && !V.calmN) { g.fillStyle=AL.w; star(g,0,-8-31*X.ease(u01((t-.2)*2)),9*u); }
  g.restore();
} });
// 창끝이 판정점에서 시작한다. 마지막 창은 군마와 함께 반대편까지 달려나간다.
X.kind('q4al_stab', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var q=F(V,p), t=f*p.dur, b=p.big, u=out(f*2.2);
  lnRoom(g,V,q[0],q[1],1); g.rotate(p.a);
  g.globalAlpha=env(t,p.dur,0.01,p.dur*.52);
  g.translate(((b?64:24)*u-(b?0:47*out((f-.45)*1.9)))*(V.calmN ? .5 : 1),0);
  if(b) g.scale(1.5,1.5);
  box(g,AL.d,-85,-2,68,4); box(g,AL.y,-83,-1,68,1.5);
  col(g,AL.r,[-21,-3,-38,-9,-34,-4,-52,-5,-36,-1,-24,0]);
  col(g,AL.d,[-23,0,-26,-7,-17,-5,0,0,-17,5,-26,7]);
  col(g,AL.b,[-21,0,-24,-5,-17,-4,0,0,-17,4,-24,5]);
  col(g,AL.w,[-21,0,-24,-5,-17,-4,0,0]);
  col(g,AL.y,[-21,0,-1,0,-17,2,-24,5]); box(g,AL.y,-28,-3,2,6);
  g.restore();
} });
// 한 칼은 휘어지는 초승달, 관통은 앞뒤로 벌어지는 쐐기와 끊어진 밧줄
X.kind('q4al_cut', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var t=f*p.dur, b=p.big, u=out(t*4), i,j, a=p.a;
  lnRoom(g,V,p.x*16+8,p.y*16+4,1); g.rotate(a);
  g.globalAlpha=(1-u01((t-.12)*2.6))*(V.calmN ? .65 : 1);
  for(i=0;i<3;i++) {
    var w=[12,8,4][i]*(1-.65*u), l=(b?89:63)*(.44+.56*u);
    g.fillStyle=[AL.d,AL.y,AL.w][i];
    if(b) {
      poly(g,[-l,0,-24,-w,4,-w*.8,l,0,4,w*.8,-24,w]);
      for(j=-1;j<=1;j+=2) {
        var h=(18+30*u)*j;
        poly(g,[0,0,-25,h,-9,h*.48,-12,h*.76,w+8*u,0]);
      }
    } else {
      g.beginPath(); g.moveTo(-l,17*p.s); g.quadraticCurveTo(3,(-17-2*w)*p.s,l,14*p.s);
      g.quadraticCurveTo(2,(-17+2*w)*p.s,-l,17*p.s); g.fill();
    }
  }
  if(b && !V.calmN && !V.lite) for(i=0;i<8;i++) {
    var y=(i%2?1:-1)*(10+i*2), x=94*u-77-28*hs(i,9);
    box(g,i%3?AL.w:AL.y,x,y,25+37*hs(i,7),1.5);
  }
  g.fillStyle=AL.w; star(g,0,0,24*(1-u));
  for(i=0;i<(V.calmN?4:V.lite?6:b?12:8);i++) {
    var z=i*2.4, r=14+(V.calmN?9:22+hs(i,3)*32)*out(f*1.55), v=V.calmN?0:f*6;
    g.save(); g.rotate(-a); g.translate(r*cos(z),r*sin(z)*.82-20*f+43*f*f); g.rotate(z+(i%2?v:-v));
    var scale=.55+.6*hs(i,10); g.scale(scale,scale);
    g.globalAlpha=env(t,p.dur,.08,.37);
    g.beginPath(); g.moveTo(-8,3); g.quadraticCurveTo(-3,-4,6,0);
    g.lineWidth=5; g.strokeStyle=AL.d; g.stroke(); g.lineWidth=3; g.strokeStyle=i%2?AL.y:AL.b; g.stroke();
    for(j=-1;j<=1;j++) {
      box(g,AL.w,j*3,-2,1,2);
      box(g,AL.y,5,j*1.4,3+hs(i,j)*5,1);
    }
    g.restore();
  }
  g.restore();
} });
// ── 둘째 마당 다시 그리기: 함께 쓰던 타격 · 여운 조각(q4_after · q4_pop · q4_mend · q4_zip · q4hit)을 걷고 영웅마다 제 것을 그린다. 붓은 sk2_gfx.js 의 K.G ──
function q4low(V) { return V.calmN || V.lite || V.fxK < 1; }
// 모난 조각 하나 (바위 · 얼음 · 달고나): 어두운 테, 면, 밝은 윗면
function q4chip(g, x, y, s, rot, C, a) { if (!(a > 0)) return; at(g, x, y, rot, 1, function () { g.globalAlpha = a; q4P(g, C[0], [-s - 1, s * 0.5 + 1, -s * 0.6 - 0.6, -s - 1, s * 0.7 + 0.8, -s * 0.8 - 1, s + 1, s * 0.4 + 0.6, s * 0.1, s + 1]); q4P(g, C[1], [-s, s * 0.5, -s * 0.6, -s, s * 0.7, -s * 0.8, s, s * 0.4, s * 0.1, s]); q4P(g, C[2], [-s * 0.6, -s, s * 0.7, -s * 0.8, s * 0.1, -s * 0.2, -s * 0.8, 0]); }); g.globalAlpha = 1; }
// 튀어 올랐다 땅에 내려앉아 남는 조각 무리
function q4scatter(g, x, y, el, n, R, H, C, a, sd) { var i; for (i = 0; i < n; i++) { var u = u01(el / 0.6), an = i / n * 2 * PI + hs(i, sd), d = R * (0.45 + 0.55 * hs(i, sd + 1)) * out(u), hh = H * (0.5 + 0.5 * hs(i, sd + 2)) * sin(PI * min(1, u * 1.15)) * (1 - u * 0.5) * (u < 1 ? 1 : 0); q4chip(g, x + cos(an) * d, y + sin(an) * d * 0.5 - hh, 1.8 + 2.2 * hs(i, sd + 3), u < 1 ? u * 7 + i : hs(i, sd + 4) * 3, C, a); } }
// 인크레더블: 바위가 부서져 튄 돌 조각이 주먹 자국 둘레에 내려앉고, 맞은 적의 발밑이 노랗게 울린다
// 엘라스티걸: 튕겨 맞은 자리의 말랑한 출렁임과 노란 별, 적에서 적으로 옮겨 가는 붉은 팔의 자취, 끝에 스프링처럼 조여드는 고리
// 대시: 스쳐 맞은 적 둘레에 도는 바람 초승달과 발밑의 미끄러진 자국. 끝 박자에는 회오리 바람이 풀리며 퍼진다
// 도우마: 서리 낀 바닥과 맞은 적 발밑에 피는 얼음 연꽃. 큰 연꽃이 깨질 때는 얼음 조각이 튀어 내려앉는다
function doPetals(g, x, y, r, n, a, rot) { var i; if (!(a > 0) || r < 1) return; for (i = 0; i < n; i++) { var an = rot + i / n * 2 * PI; at(g, x + cos(an) * r * 0.5, y + sin(an) * r * 0.25, 0, 1, function () { g.globalAlpha = a; var dx = cos(an) * r * 0.6, dy = sin(an) * r * 0.3 - r * 0.3, nx = -sin(an) * r * 0.22, ny = cos(an) * r * 0.11; q4P(g, DO.id, [-nx * 1.3, -ny * 1.3, dx * 1.15, dy * 1.15, nx * 1.3, ny * 1.3]); q4P(g, DO.i, [-nx, -ny, dx, dy, nx, ny]); q4P(g, DO.w, [-nx * 0.3, -ny * 0.3, dx * 0.8, dy * 0.8, nx * 0.1, ny * 0.1]); }); } g.globalAlpha = 1; }
X.kind('q4do_hit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, low = q4low(V), R = p.rad, cool = u01((el - 0.6) / (p.dur - 0.6)), a = 1 - cool * cool, q, i; y += 4;
  g.save(); g.globalAlpha = a * 0.34; ball(g, DO.id, x, y, R * (V.calmN ? 1 : out(el / 0.3)) + 2, (R * (V.calmN ? 1 : out(el / 0.3)) + 2) * 0.5); g.globalAlpha = a * 0.3; ball(g, DO.i, x, y, R * (V.calmN ? 1 : out(el / 0.3)), R * (V.calmN ? 1 : out(el / 0.3)) * 0.5); g.restore();      // 서리 낀 바닥
  B.crack(g, x, y - 4, R * (V.calmN ? 1 : out(el * 7)), p.sd || 11, a * 0.8, DO.i);
  q = u01(el / 0.5); B.ring(g, x, y, 8 + R * 1.2 * out(q), DO.i, (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.8, sq: 0.5 });
  (p.pts || []).forEach(function (b, k) { var h = K.G.back(u01(el / 0.35 - k * 0.1)); doPetals(g, b[0], b[1] + 6, 11 * h, 6, a, k); });      // 맞은 적 발밑의 얼음 연꽃
  if (p.brk) { q4scatter(g, x, y, el, low ? 7 : 14, R, 34, [DO.id, DO.i, DO.w], a, 5); if (el < 0.35 && !V.calmN) B.pillar(g, x, y, 12 * (1 - el / 0.35), 110, DO.i, (1 - el / 0.35) * 0.6); }      // 깨진 큰 연꽃의 조각
  if (!low) B.embers(g, x, y, R * 1.4, 26, time, 4, DO.w, 8, a * 0.8);
} });
// 영희: 쏘인 적에게 붉은 과녁 고리가 조여들고, 달고나가 갈라질 때는 달고나 조각이 튀어 내려앉는다
X.kind('q4yo_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, low = q4low(V), a = 1 - u01((el - (p.dur - 0.5)) / 0.5), i, q;
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.4 - k * 0.04); if (h <= 0 || h >= 1) return; g.save(); g.globalAlpha = (1 - h * h) * 0.95; g.fillStyle = YO.k; ring(g, b[0], b[1] - 5, 16 - 9 * out(h) + 1, 16 - 9 * out(h) + 1, 3.2); g.fillStyle = YO.r; ring(g, b[0], b[1] - 5, 16 - 9 * out(h), 16 - 9 * out(h), 1.6); for (i = 0; i < 4; i++) at(g, b[0], b[1] - 5, i * PI / 2, 1, function () { g.fillStyle = YO.r; g.fillRect(17 - 9 * out(h), -0.8, 4, 1.6); }); g.restore();      // 조여드는 붉은 과녁
    if (!V.calmN) for (i = 0; i < 3; i++) q4chip(g, b[0] + (i - 1) * 7 * out(h), b[1] - 4 - 12 * sin(PI * h), 1.5, h * 6 + i, [YO.gd, YO.g, YO.y], 1 - h); });
  if (!p.fin) return; q = u01(el / 0.5); B.ring(g, x, y + 4, 8 + p.rad * 1.2 * out(q), YO.y, (1 - q) * 0.9, { w: 3.6 * (1 - q) + 0.8, sq: 0.5 });
  if (p.candy) q4scatter(g, x, y + 4, el, low ? 7 : 14, p.rad, 32, [YO.gd, YO.g, YO.y], a, 7);
} });
// 신비: 선물이 닿은 아군. 발밑의 고리, 떠오르는 작은 도깨비불 둘, 머리 위에서 반짝이는 별
function q4P(g, c, a) { g.fillStyle = c; poly(g, a); }
// 알렉산더: 끊긴 매듭. 한 줄의 곧은 칼자국이 땅에 남고, 끊긴 밧줄 토막이 양쪽으로 튀어 땅에 떨어져 남는다. 금빛 월계수 잎이 내린다
X.kind('q4al_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var B = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6), ca = cos(p.a), sa = sin(p.a), Lc = (p.big ? 58 : 44) * (V.calmN ? 1 : out(el / 0.1)), i, q;
  B.soft(g, x, y + 5, 30, '#161008', a * 0.55, 0.5);
  g.save(); g.lineCap = 'round'; g.globalAlpha = a * 0.8; g.strokeStyle = '#1c1008'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - ca * Lc, y + 5 - sa * Lc * 0.6); g.lineTo(x + ca * Lc, y + 5 + sa * Lc * 0.6); g.stroke();      // 곧은 칼자국
  if (cool < 0.6) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - cool / 0.6) * 0.9; g.strokeStyle = AL.y; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = AL.w; g.lineWidth = 0.7; g.stroke(); } g.restore();
  q = u01(el / 0.5); B.ring(g, x, y + 4, 8 + (p.big ? 50 : 38) * out(q), AL.y, (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.8, sq: 0.5 });
  for (i = 0; i < (low ? 4 : 8); i++) { var sd = i % 2 ? 1 : -1, u = u01(el / 0.5), d = (12 + 18 * hs(i, 3)) * out(u), ox = x + sd * (-sa) * d + ca * (hs(i, 4) - 0.5) * 30, oy = y + 6 + sd * ca * d * 0.55 + (hs(i, 5) - 0.5) * 8, hh = 16 * sin(PI * Math.min(1, u * 1.2)) * (1 - u), rot = u < 1 ? u * (5 + 4 * hs(i, 6)) * sd : hs(i, 7) * 3, len = 5 + 4 * hs(i, 8);      // 끊긴 밧줄 토막
    g.save(); g.translate(ox, oy - hh); g.rotate(rot); g.globalAlpha = tail; g.lineCap = 'round'; g.strokeStyle = AL.d; g.lineWidth = 4.6; g.beginPath(); g.moveTo(-len, 0); g.quadraticCurveTo(0, -2.5, len, 0); g.stroke(); g.strokeStyle = i % 3 ? AL.b : AL.r; g.lineWidth = 2.8; g.stroke(); g.strokeStyle = AL.w; g.lineWidth = 0.8; g.setLineDash([1.6, 2.4]); g.stroke(); g.restore(); }
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.42); if (h >= 1 || V.calmN) return; g.save(); g.lineCap = 'round'; [[AL.d, 3.4, 0.7], [AL.y, 1.9, 1], [AL.w, 0.7, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); g.moveTo(b[0] - ca * 10 * out(h * 3), b[1] - 6 - sa * 6 * out(h * 3)); g.lineTo(b[0] + ca * 10 * out(h * 3), b[1] - 6 + sa * 6 * out(h * 3)); g.stroke(); }); g.restore(); });      // 맞은 자리의 곧은 칼자국
  q = u01((el - 0.15) / (p.dur - 0.15)); if (q > 0 && !V.calmN) B.drift(g, x, y + 10, 90, 64, time * 0.8, 6, [AL.y, AL.w, '#a8c84a'], low ? 6 : 14, Math.min(1, (1 - q) * 1.8), { s: 2.6, fall: 0.45, sway: 6 });      // 월계수 잎
} });
// 레오니다스: 방패를 내리찍은 자리. 방패 밑동이 줄지어 찍은 반달 자국이 땅에 남고, 곧은 충격의 벽이 앞으로 밀고 나간다. 붉은 깃털이 내린다
X.kind('q4ln_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var B = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, cool = u01((el - 1.6) / (p.dur - 1.6)), a = 1 - cool * cool, i, q, n = p.big ? 5 : 4, s = p.s; y += 5;
  B.soft(g, x, y, 46, '#1c1008', a * 0.6, 0.5);
  for (i = 0; i < n; i++) { var oy = (i - (n - 1) / 2) * 11, ox = -Math.abs(i - (n - 1) / 2) * 3 * s; g.save(); g.translate(x + ox, y + oy * 0.62); g.globalAlpha = a * 0.85; g.lineCap = 'round'; g.strokeStyle = '#1c1008'; g.lineWidth = 3.4; g.beginPath(); g.ellipse(0, 0, 8, 4.4, 0, s > 0 ? -PI / 2 : PI / 2, s > 0 ? PI / 2 : PI * 1.5); g.stroke();      // 줄지어 찍힌 반달 자국
    if (el < 1.4) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - el / 1.4) * 0.8; g.strokeStyle = LN.l; g.lineWidth = 1.2; g.stroke(); } g.restore(); }
  q = u01(el / 0.45); if (q < 1 && !V.calmN) { var d = 44 + 60 * out(q), hh = 52 * (1 - q * 0.4); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[LN.r, 7, 0.25], [LN.l, 3, 0.8], [LN.w, 1, 0.9]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - q * 0.5); g.globalAlpha = (1 - q) * C[2]; g.beginPath(); g.moveTo(x + s * d, y - hh * 0.5); g.quadraticCurveTo(x + s * (d + 7), y, x + s * d, y + hh * 0.5); g.stroke(); }); g.restore();      // 앞으로 밀고 나가는 곧은 충격의 벽
    for (i = 0; i < (low ? 2 : 4); i++) B.dust(g, x + s * d * 0.8, y + (i - 1.5) * 9, q, i * 3 + 2, 0.5 * (1 - q * q), false, ['#6a5030', '#a88a5a', '#d8c090']); }
  q = u01(el / 0.5); B.ring(g, x, y, 8 + 40 * out(q), LN.l, (1 - q) * 0.8, { w: 3 * (1 - q) + 0.8, sq: 0.5 });
  q = u01((el - 0.2) / (p.dur - 0.2)); if (q > 0 && !V.calmN) B.drift(g, x + s * 10, y + 4, 80, 60, time * 0.7, 9, [LN.r, '#a82a1c', LN.l], low ? 5 : 11, Math.min(1, (1 - q) * 1.8), { s: 3, fall: 0.4, sway: 8 });      // 붉은 투구 깃털
} });
// 아킬레우스: 끝의 한 창. 창이 땅에 깊이 박혀 파르르 떨고, 별 모양으로 갈라진 땅이 붉게 달아올랐다 식는다. 깨진 청동 조각이 튄다
X.kind('q4ac_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var B = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6), i, q, R = p.big ? 44 : 32, gy = y + 5;
  B.soft(g, x, gy, R * 1.2, '#161008', a * 0.62, 0.5);
  for (i = 0; i < 5; i++) { var an = -PI / 2 + i * PI * 0.4 + 0.2, Lc = R * (0.55 + 0.3 * hs(i, 3)) * (V.calmN ? 1 : out(el / 0.12)), k2, ex = x + cos(an) * Lc, ey = gy + sin(an) * Lc * 0.55; g.save(); g.lineCap = 'round'; g.lineJoin = 'bevel'; g.globalAlpha = a * 0.85; g.strokeStyle = '#1c0c06'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, gy); for (k2 = 1; k2 <= 4; k2++) g.lineTo(x + cos(an) * Lc * k2 / 4 + cos(an + PI / 2) * (k2 < 4 ? (hs(k2, i + 5) - 0.5) * 7 : 0), gy + (sin(an) * Lc * k2 / 4 + sin(an + PI / 2) * (k2 < 4 ? (hs(k2, i + 5) - 0.5) * 7 : 0)) * 0.55); g.stroke(); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + cos(an) * Lc * 0.5, gy + sin(an) * Lc * 0.5 * 0.55); g.lineTo(x + cos(an + 0.7) * Lc * 0.75, gy + sin(an + 0.7) * Lc * 0.75 * 0.55); g.stroke();      // 별 모양으로 갈라진 땅
    if (cool < 0.7) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - cool / 0.7) * 0.6; g.strokeStyle = AC.r; g.lineWidth = 0.9; g.stroke(); } g.restore(); }
  q = u01(el / 0.5); B.ring(g, x, gy, 8 + R * 1.25 * out(q), AC.y, (1 - q) * 0.9, { w: 3.6 * (1 - q) + 0.8, sq: 0.5 });
  var sw = el < 0.8 && !V.calmN ? sin(el * 46) * 0.12 * (1 - el / 0.8) : 0, lean = p.s * 0.42;      // 박혀서 떠는 창과 붉은 술
  g.save(); g.translate(x, gy - 1); g.rotate(lean + sw); g.globalAlpha = tail; g.fillStyle = '#1c0c06'; g.fillRect(-1.9, -44, 3.8, 44); g.fillStyle = AC.b; g.fillRect(-1.1, -43.4, 2.2, 43); g.fillStyle = AC.y; g.fillRect(-1.1, -43.4, 0.8, 43); g.fillStyle = '#1c0c06'; g.fillRect(-3.4, -47, 6.8, 4.6); g.fillStyle = AC.y; g.fillRect(-2.6, -46.2, 5.2, 3); q4P(g, AC.r, [-1.2, -42, -7 + sin(time * 9) * 1.6, -34, -2.4, -36]); q4P(g, AC.r, [1.2, -42, 6 + sin(time * 9 + 1) * 1.6, -32, 2, -35]); g.restore();
  for (i = 0; i < (low ? 3 : 7); i++) { var u = u01(el / 0.55), an2 = i / 7 * 2 * PI + hs(i, 2), d = (10 + 16 * hs(i, 4)) * out(u), hh = 14 * sin(PI * Math.min(1, u * 1.2)) * (1 - u), bx = x + cos(an2) * d, by = gy + sin(an2) * d * 0.55 - hh, ss = 2 + 1.6 * hs(i, 6); g.save(); g.translate(bx, by); g.rotate(u < 1 ? u * 7 + i : hs(i, 8) * 3); g.globalAlpha = tail; q4P(g, '#1c0c06', [-ss, ss * 0.4, 0, -ss, ss, ss * 0.5]); q4P(g, i % 2 ? AC.y : AC.b, [-ss * 0.7, ss * 0.26, 0, -ss * 0.7, ss * 0.7, ss * 0.34]); g.restore(); }      // 깨진 청동 조각
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.42); if (h >= 1 || V.calmN) return; B.ring(g, b[0], b[1] + 4, 4 + 11 * out(h), AC.r, (1 - h) * 0.85, { w: 1.7, sq: 0.5 }); if (!low) B.sparks(g, b[0], b[1] - 5, h, k + 9, AC.y, { n: 5, r: 18, up: 0.5 }); });
  if (!low) B.embers(g, x, gy, R * 1.4, 28, time, 4, AC.r, 7, a * (1 - cool) * 0.9);
} });
function q4pts(c) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, 8); return o; }
both(function (big) { K.reg('alexander', big, { motion: big ? '세 겹 매듭을 말과 함께 꿰뚫기' : '매듭으로 묶고 매듭째 한 칼에 끊기',
  cast:function (c) {
    open(c).dim(c.Z).castPose(AL.y).sfx('charge');
    c.ride=c.fx('q4al_ride',on(tgt(c),{ a:c.a0, go:c.T[0], dur:c.T[0]+.1, battleOnly:true }));
  },
  beat:function (c,i,L) {
    var q=tgt(c), a=c.a0, rem=c.Z-c.T[i];
    K.G.buzz(c, L ? [80,40,150] : 24);      // 둘째 마당: 박자마다 진동, 끝 박자의 여운
    if(L) { c.fx('q4al_after',{ x:q.x, y:q.y, a:a, big:big, pts:q4pts(c), dur:2.6 }); c.boom('quakeHit'); }
    if(!i) {
      c.knot=c.fx('q4al_knot',on(q,{ n:big?3:2, hit:rem, dur:rem+.3, battleOnly:true }));
      if(!big) c.sword=c.fx('q4al_sword',on(q,{ s:c.s, hit:rem, dur:rem+.37, battleOnly:true }));
      c.boom('close').shake(.18).stop(.03); return;
    }
    if(!L) {
      if(c.knot) { c.knot.jab=i; c.knot.tap=c.knot.t; }
      c.jab=c.fx('q4al_stab',on(q,{ a:a+(i===1 ? .35 : i===2 ? -.35 : 0), dur:.24, battleOnly:true }));
      if(i===3) {
        c.ride=c.fx('q4al_ride',on(q,{ a:a, pass:true, go:rem, dur:rem+.32, battleOnly:true }));
        c.sfx('charge');
      }
      c.boom('hit').shake(.16).stop(.02); chips(c,[AL.y,AL.w],3); return;
    }
    if(c.knot) c.knot.t=c.knot.dur;
    if(c.sword) { c.sword.strike=true; c.sword.t=c.sword.hit; }
    if(big) {
      if(c.ride) c.ride.t=c.ride.go;
      c.fx('q4al_stab',on(q,{ a:a, big:true, dur:.49, battleOnly:true }));
    }
    c.fx('q4al_cut',{ x:q.x, y:q.y, a:big?a:.72*c.s, s:c.s, big:big, dur:.89, battleOnly:true });
    bang(c,big,'slash',q.x,q.y,AL.w,[AL.y,AL.b,AL.w],a,1.6);
  },
  cancel:function (c) { [c.ride,c.knot,c.sword,c.jab].forEach(function (p) { if(p) p.t=p.dur; }); }
}); });

// ───────── 레오니다스 ─────────
var LN = { r: '#e0503a', d: '#4a1c10', b: '#c8923c', l: '#f0c870', k: '#1c1410', w: '#fff4d8' };
// 방패가 겹치는 동안에도 싸움터의 체력 막대만큼은 남긴다.
function lnRoom(g,V,x,y,s) {
  g.save(); g.beginPath(); g.rect(x-160,y-140,320,280);
  for (var id in V.vu) {
    var v=V.vu[id], u=v.u;
    if (!u || v.dying>=0 || Math.abs(v.x*16-x)>140 || Math.abs(v.y*16-y)>120) continue;
    if (u.hp>=u.mhp && !(u.side==='ally' ? u.role==='cmd' : u.aggro)) continue;
    var h=v.y*16-(u.big?13:5)-(u.tags && u.tags.indexOf('fly')>=0?3:0)-Math.round(38*((v.bz||1)-1))/2;
    g.rect(v.x*16+(u.big?19:15),h,u.big?-22:-14,2);
  }
  g.clip(); g.translate(x,y); g.scale(s,1); g.imageSmoothingEnabled=false;
}
// 두드려 낸 청동 테와 붉은 가죽, 가운데 솟은 쇠못. 앞뒤 두 벌만 한 번씩 찍어 둔다.
var lnFaces=[];
function lnBronze(row) {
  var c=document.createElement('canvas'), g=c.getContext('2d'), j;
  c.width=c.height=29; g.translate(14,14);
  function disk(r,dx,dy,hi,lo) {
    for (var i=-r;i<=r;i++) {
      var w=Math.floor(Math.sqrt((r+.4)*(r+.4)-i*i));
      box(g,i<=0?hi:lo,dx-w,dy+i,2*w+1,1);
    }
  }
  disk(14,0,0,LN.k,LN.k); disk(13,0,0,LN.l,'#963f21'); disk(12,0,0,LN.w,LN.b);
  disk(11,0,0,LN.d,LN.k); disk(10,0,0,row?'#904622':'#dc3926',row?'#542121':'#841c2c');
  for (j=0;j<8;j++) {
    var x=Math.round(9*cos(PI*j/4)),y=Math.round(9*sin(PI*j/4));
    box(g,LN.d,x-1,y-1,3,3); box(g,LN.l,x-1,y-1,2,2);
  }
  disk(7,0,0,LN.k,LN.k); disk(6,0,0,LN.l,'#ae5526'); disk(5,0,0,'#e88a31',LN.b);
  disk(3,0,0,LN.d,LN.k); disk(2,0,-1,LN.w,LN.l);
  box(g,W,-4,-4,3,1); box(g,LN.w,-4,-3,1,2); box(g,W,-10,-8,3,1);
  return lnFaces[row]=c;
}
function lnPike(g) {
  box(g,LN.k,-12,-2,46,4); box(g,'#99532c',-11,-1,42,2); box(g,LN.l,-10,-1,39,1);
  box(g,'#a72024',22,-2,7,4); box(g,LN.r,23,-2,4,2); box(g,LN.l,28,-2,2,4);
  for (var i=0;i<7;i++) {
    var w=[2,4,5,4,3,2,1][i],x=30+2*i;
    box(g,LN.k,x,-w,2,w*2);
    if (w>1) { box(g,LN.w,x,1-w,2,w-1); box(g,'#7e9bb5',x,0,2,w-1); }
  }
  box(g,W,34,-1,9,1);
}
X.kind('q4ln_wall', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var t=f*p.dur,b=t-p.hit,calm=V.calmN,lite=V.lite||V.fxK<1,i,j,r,n=p.big?4:3;
  lnRoom(g,V,x,y,p.s);
  // 1열은 한꺼번에 창끝을 내리고, 뒷줄은 그 사이를 받친다.
  for (r=0;r<=(p.big?1:0);r++) for (i=0;i<n-r;i++) {
    var m=i-(n-r-1)/2, a=env(t,p.dur,.15,.44), u=X.ease(u01((t-.06*i-.05*r)/.45));
    var thrust=out((b+.13)*7)*(1-.44*out((b-.09)*4)), recoil=calm?0:sin(PI*u01(b*6));
    var X0=(p.big?42:36)-r*21-(1-u)*(calm?7:68)+3*recoil, Y0=m*(p.big?21:24)-2-(calm?0:4*sin(u*PI));
    g.globalAlpha=a*(r ? .95 : 1);
    g.save(); g.translate(Math.round(X0),Math.round(Y0));
    if (!r) {
      g.save(); g.rotate(-.5*(1-u01((b+.18)*6))*(calm ? .2 : 1));
      g.translate(-10+12*thrust,-4); lnPike(g); g.restore();
    }
    var size=r?22:p.big?26:29;
    g.drawImage(lnFaces[r]||lnBronze(r),-size/2,-size/2,size,size);
    var z=(b-.055*i)*5;
    if (!r && !calm && z>0 && z<1) {
      g.globalAlpha=a*sin(PI*z); g.fillStyle=LN.w; star(g,9,-7,7);
      if (!lite) for (j=0;j<4;j++) box(g,j%2?LN.l:W,12+(6+j*3)*z,3+(j-2)*z*7,4-3*z,1.5);
    }
    g.restore();
  }
  g.restore();
} });
// 화살촉이 방패 테에 닿는 순간을 기준으로 부러진 깃대가 되튄다.
X.kind('q4ln_arrows', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var calm=V.calmN,n=calm?4:p.lean?8:16;
  lnRoom(g,V,x,y,p.s);
  for (var i=0;i<n;i++) {
    var t=f*p.dur-.26-i*.78/n;
    if (t<-.26 || t>.36) continue;
    var u=max(0,-t/.26),v=max(0,t/.36),d=calm?12:46,s=hs(i,9),a=54,h=((3*i+1)%4-1.5)*21-2+(s-.5)*9;
    g.globalAlpha=(1-v*v)*(calm?.72:1);
    g.save(); g.translate(a+d*(u+v*.6),h-d*(u*.84+v*.72-v*v*1.1));
    g.rotate(-.7+(calm?0:v*(3+s*4)));
    box(g,LN.k,0,-1,20,2); box(g,'#da9860',3,-.5,16,1);
    box(g,LN.k,15,-2,5,4); box(g,'#ed6641',16,-2,3,1); box(g,LN.w,15,1,4,1);
    if (!v) { box(g,LN.k,2,-2,3,4); box(g,LN.w,0,-1,4,2); }
    g.restore();
    if (v>0 && v<.48 && !calm) {
      g.globalAlpha=1-v*2; g.fillStyle=LN.l; star(g,a,h,8); g.fillStyle=W; star(g,a,h,5);
      box(g,LN.w,a+v*13,h+v*24,2,3);
    }
  }
  g.restore();
} });
X.kind('q4ln_spear', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var q=F(V,p),t=f*p.dur,r=out(t*4),i;
  lnRoom(g,V,q[0],q[1],p.s);
  g.globalAlpha=env(t,p.dur,.1,.25); g.translate(-7,-6+(V.calmN?3:16)*(1-r));
  g.rotate(-.45);
  g.save(); g.rotate(-PI/2); lnPike(g); g.restore();
  box(g,LN.k,-2,12,4,8); box(g,'#99532c',-1,12,2,7);
  g.translate(-2,-28); g.rotate(.45);
  for (i=0;i<14*r;i++) {
    var h=V.calmN?0:Math.round(sin(i*.44-t*10)*i*.17), x=-2-i*2, cut=max(0,i-8);
    if (cut) {
      box(g,LN.r,x,h,2,5-cut*.5); box(g,'#ac1f2c',x,h+5+cut*.5,2,5-cut*.5); continue;
    }
    box(g,'#611528',x,h,2,10); box(g,i>6&&i<10?'#ac1f2c':LN.r,x,h+1,2,7);
    box(g,i<2?LN.l:'#ff9b51',x,h+1,2,1);
  }
  g.restore();
} });
both(function (big) { K.reg('leonidas', big, { motion: big ? '두 줄 방패로 쏟아지는 화살 막기' : '창을 들어 방패 벽 세우기',
  cast: function (c) {
    open(c).dim(c.Z + 0.4).castPose(LN.r).sfx('shout');
    c.fs = (c.u.face || 1) < 0 ? -1 : 1;
    c.spear = c.fx('q4ln_spear', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: c.fs, dur: c.Z + 0.6, battleOnly: true }));
    c.wall = c.fx('q4ln_wall', { x: c.ux, y: c.uy, s: c.fs, big: big, hit: c.Z, dur: c.Z + (big ? 1.5 : 1), battleOnly: true });
  },
  cancel: function (c) { if (c.spear) c.spear.t = c.spear.dur; if (c.wall) c.wall.t = c.wall.dur; },
  beat: function (c) {
    if (big) { c.sfx('arrow'); c.fx('q4ln_arrows', { x: c.ux, y: c.uy, s: c.fs, lean: c.lite, dur: 1.4, battleOnly: true }); }
    c.fx('q4ln_after', { x: c.ux + c.fs * 1.5, y: c.uy, s: c.fs, big: big, dur: 3.4 }); c.boom('quakeHit').flash(LN.l, 0.04); K.G.buzz(c, [80, 40, 150]);      // 둘째 마당: 방패를 내리찍는 순간의 고리와 흙먼지
    c.boom('guard').shake(big ? 0.42 : 0.34).stop(0.06); c.sfx('slam'); c.fx('shock', { x: c.ux + c.fs * 1.5, y: c.uy + 0.3, r0: 8, r: 44, w: 4, c: LN.l, dust: '#c8b08a', dur: 0.45 }); c.who(true, function (x, y) { c.ring(x, y + 0.2, 13, LN.b, { dur: 0.5, rise: 9 }); }, 6); } }); });

// ───────── 토르 ─────────
var TH = { b:'#64f5ff', d:'#226af3', k:'#10132e', y:'#ffd24d', v:'#946aff' };
// 망치 머리를 중심으로 돌려, 날이 닿은 자리에서 다음 호를 시작한다.
function thunderHead(g, big) {
  var rim = big ? TH.y : TH.b, hi = big ? '#fffac6' : '#dcffff';
  box(g,TH.k,-2,4,5,19); box(g,'#ae4835',-1,5,3,16);
  for (var i=0;i<4;i++) box(g,'#ffb054',-1,9+i*3,3,1);
  box(g,TH.k,-3,20,7,4); box(g,rim,-2,21,5,2);
  box(g,TH.k,-10,-7,20,14); box(g,'#45619a',-9,-6,18,11);
  box(g,'#9cd7fa',-8,-6,16,3); box(g,hi,-8,-6,12,1); box(g,'#243370',-8,2,16,3);
  for (var s=-1;s<=1;s+=2) at(g,0,0,0,[s,1],function () {
    if (big) {
      col(g,TH.k,[5,-6,11,-12,16,-13,13,-6,8,-3]);
      col(g,TH.y,[7,-6,12,-11,15,-12,11,-5]);
    }
    box(g,TH.k,7,-8,6,16); box(g,TH.k,12,-6,3,12);
    box(g,rim,8,-7,4,14); box(g,hi,11,-5,3,10); box(g,W,8,-7,4,2);
    box(g,big?'#dc6719':TH.d,8,3,3,4); box(g,TH.k,5,-3,1,6);
  });
  col(g,TH.k,[0,-8,6,0,0,8,-6,0]); col(g,rim,[0,-6,4,0,0,6,-4,0]);
  col(g,W,[0,-4,2,0,0,4,-2,0]);
}
// 아래쪽 가장자리에만 벼락 빛이 새는 층구름.
function thunderBank(g) {
  col(g,TH.k,[-19,-12,18,-12,18,0,14,0,14,4,9,4,9,8,6,8,6,10,-3,10,-3,8,-8,8,-8,5,-15,5,-15,1,-19,1]);
  col(g,'#423a80',[-18,-5,-11,-5,-11,-8,-5,-8,-5,-11,5,-11,5,-7,10,-7,10,-4,16,-4,16,0,12,0,12,3,8,3,8,7,5,7,5,9,-2,9,-2,7,-6,7,-6,4,-14,4,-14,0,-18,0]);
  col(g,'#292451',[-16,-7,12,-7,12,-2,7,-2,7,2,4,2,4,4,-4,4,-4,1,-11,1,-11,-2,-16,-2]);
  box(g,'#6550aa',-5,4,4,2); box(g,TH.v,-2,6,7,2);
  box(g,TH.b,4,6,3,1); box(g,'#6550aa',7,2,4,1);
  box(g,'#5c539e',-13,-2,6,1); box(g,'#827cd0',-10,-4,5,1);
}
// 8.9.30 다듬기: 먹구름은 화면 위쪽을 넓게 덮는다 (부드러운 세 겹). 구름 속에서 번쩍이고 비가 비스듬히 내린다. 끝나면 천천히 걷힌다.
//   가벼운 화면과 붓(K.G)이 없을 때는 앞서 그린 층구름(thunderBank)을 쓴다
X.kind('q4th_cloud', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  var t=f*p.dur, a=env(t,p.dur,0.34,p.wane||0.45), drift=V.calmN?0:t*2, B=K.G, i, j;
  if (!B || p.lean || !V.cam) {
    y-=54-9*a;
    g.globalAlpha=a;
    for (i=-4;i<=4;i++) {
      var d=i*20*(1.5-a*0.5)+3*sin(i+drift), h=5*sin(i*3.4+drift*0.63), r=0.74+0.49*hs(i,4);
      at(g,Math.round(x+d),Math.round(y+h),0,[i%2?-r:r,r],function () { thunderBank(g); });
    }
    g.globalAlpha=1; return;
  }
  var vk=V.k||2, x0=V.cam.x, wd=V.W/vk, top=V.cam.y, cy=top+58/vk+20, n=9, fl, px, py, u;
  g.save(); g.globalAlpha*=a;
  for (j=0;j<3;j++) for (i=0;i<n;i++) {      // 뒤 · 가운데 · 아랫배
    px=x0+wd*((i+0.5)/n)+(hs(i,j+2)-0.5)*18+sin(drift*0.5+i+j)*4; py=cy+j*7+(hs(i,j+5)-0.5)*9-(1-a)*18;
    B.soft(g,px,py,(j===2?21:30)+9*hs(i,j+8),j===0?'#0e0c24':j===1?'#262250':'#3c3478',j===2?0.55:0.9,0.5);
  }
  for (i=0;i<3;i++) {      // 구름 속의 번쩍임
    fl=(t*(1.3+0.5*i)+hs(i,3))%1; if (fl>0.16 || V.calmN) continue;
    px=x0+wd*hs(Math.floor(t*(1.3+0.5*i)+hs(i,3)),i+9); B.glow(g,px,cy+6,34,i%2?TH.v:'#cfe8ff',(1-fl/0.16)*0.8,0.5);
  }
  B.glow(g,x0+wd/2,cy+16,wd*0.6,TH.v,0.16,0.3);
  if (!V.calmN) {      // 비
    g.strokeStyle='#bfe6ff'; g.lineWidth=0.7; g.globalAlpha*=0.34; g.beginPath();
    for (i=0;i<34;i++) { u=(t*1.5+hs(i,1))%1; px=x0+wd*hs(i,2)-u*16; py=cy+14+u*(V.H/vk-40); g.moveTo(px,py); g.lineTo(px-2.4,py+8); }
    g.stroke();
  }
  g.restore();
} });
// 땅에 남는 것 (한 조각이 모두 그린다): 돌리는 동안 발밑에 전기가 기어 다니고, 망치가 친 자리마다 그을린 금이 남아 끝난 뒤 천천히 식는다
X.kind('q4th_scar', { L:0, ink:true, draw:function (g,p,f,time,V) {
  var B=K.G; if (!B) return;
  var t=f*p.dur, q=F(V,p), st=stOf(V,p,'q4th_hammer'), P=st && st.path, col2=p.big?TH.v:TH.b, tm=B.t(V,time), fk=Math.floor(tm*16), i, m, w, age, al, an, k, fadeAll=u01((p.dur-t)/0.8);
  g.save(); g.globalAlpha*=fadeAll;
  if (P) { if (!p.m) p.m=[]; for (i=p.m.length;i<P.length;i++) { w=V.vu[P[i]]; p.m.push(w?[w.x*16+8,w.y*16+8,t]:null); } }
  if (p.m) for (i=0;i<p.m.length;i++) {
    m=p.m[i]; if (!m) continue; age=t-m[2]; al=1-u01((age-0.5)/1.6)*0.75;
    B.soft(g,m[0],m[1],26,'#06081a',0.85,0.55); B.soft(g,m[0],m[1],17,'#06081a',0.7,0.55);
    B.glow(g,m[0],m[1],20,col2,0.22+0.3*al,0.5);
    B.crack(g,m[0],m[1]-4,11+5*out(u01(age/0.2)),i+3,0.55+0.45*al,col2);
    if (age<0.35) B.ring(g,m[0],m[1],6+34*out(age/0.35),TH.b,Math.pow(1-age/0.35,2),{ w:3 });
    if (!V.lite && age<0.9 && (fk+i)%3===0) { an=hs(fk,i)*PI*2; B.bolt(g,m[0],m[1]-2,m[0]+cos(an)*13,m[1]-2+sin(an)*7,col2,0.8*(1-age/0.9),fk+i,{ w:0.9,jit:3,segs:4,fork:0 }); }
  }
  k=t<p.z ? u01(t/0.25) : 1-u01((t-p.z-0.2)/0.9);      // 쓰는 이의 발밑
  if (k>0) {
    B.soft(g,q[0],q[1]+4,22,'#0a0c1c',0.5*k,0.55);
    B.glow(g,q[0],q[1]+4,24,col2,(0.25+0.12*sin(tm*9))*k,0.5);
    B.ring(g,q[0],q[1]+4,17+2*sin(tm*7),TH.b,0.55*k,{ w:1.2 });
    if (!V.lite) for (i=0;i<3;i++) { an=hs(fk,i+5)*PI*2; B.bolt(g,q[0],q[1]+3,q[0]+cos(an)*(16+9*hs(fk,i)),q[1]+3+sin(an)*(8+4*hs(fk,i)),i?TH.b:col2,0.85*k,fk*3+i,{ w:1,jit:3.5,segs:5,fork:1 }); }
    if (t>p.z && t<p.z+0.7) {      // 되받는 순간: 번개가 사방으로 땅을 긴다
      al=(t-p.z)/0.7; B.soft(g,q[0],q[1]+4,p.big?64:46,'#06081a',0.7*(1-al),0.55);
      for (i=0;i<(V.lite?5:p.big?12:9);i++) { an=(i+hs(i,7)*0.6)/(p.big?12:9)*PI*2; m=(p.big?70:50)*(0.6+0.4*hs(i,9))*out(u01(al*2.2)); B.bolt(g,q[0],q[1]+4,q[0]+cos(an)*m,q[1]+4+sin(an)*m*0.5,i%2?TH.b:col2,1-al,i*3+(fk&1),{ w:1.7,jit:5,segs:7,fork:1 }); }
    }
    if (t>p.z && t<p.z+0.5) { al=(t-p.z)/0.5; B.ring(g,q[0],q[1]+4,8+(p.big?62:44)*out(al),TH.b,(1-al)*(1-al),{ w:4*(1-al)+1 }); B.crack(g,q[0],q[1],p.big?24:17,11,0.8*(1-al),col2); }
    if (!V.lite) B.embers(g,q[0],q[1]+6,36,30,tm*1.4,13,TH.b,6,0.8*k);
  }
  g.restore();
} });
// 상태가 알린 실제 경로만 잇는다. 더 튕길 곳이 없으면 벼락도 멎는다.
X.kind('q4th_hammer', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var st=stOf(V,p,'q4th_hammer'), n=st && st.path && st.path.length;
  if (!n) return;
  var t=f*p.dur, big=st.e.big, lean=V.calmN||V.lite||V.fxK<0.8;
  if (n!==p.count) {
    var w=V.vu[st.path[n-1]] || st.at;
    if (!w) return;
    p.prev=p.tip; p.tip=[w.x*16+8,w.y*16+1]; p.count=n; p.when=t;
  }
  var u=u01((t-p.when)/0.23), x=p.tip[0], y=p.tip[1], s=n%2?1:-1;
  if (u>=1) return;
  g.globalAlpha=(1-u*u)*(V.calmN?0.58:1);
  var B=K.G;
  if (B && !V.calmN) {      // 8.9.30 다듬기: 붓의 번개 (바깥 번짐 · 몸 · 흰 심) 와 섬광. 각성은 먹구름에서 화면을 가로질러 내리친다
    var top=V.cam?V.cam.y-12:y-150, fk=Math.floor(t*30);
    g.globalAlpha=1;
    if (p.prev) { B.bolt(g,p.prev[0],p.prev[1]-6,x,y-6,big?TH.v:TH.d,1-u,n*7+(fk&1),{ w:2.3,jit:8,segs:7,fork:lean?0:2 }); B.bolt(g,p.prev[0],p.prev[1]-6,x,y-6,TH.b,(1-u)*0.9,n*7+3,{ w:1,jit:5,segs:6,fork:0 }); }
    if (big) {
      B.pillar(g,x,y+6,9,y-top+10,TH.v,(1-u)*(1-u)*0.8);
      B.bolt(g,x+s*(22+8*hs(n,2)),top,x,y-4,TH.v,1-u*u,n*5+(fk&1),{ w:3,jit:11,segs:9,fork:lean?1:3 });
      B.bolt(g,x+s*(22+8*hs(n,2)),top,x,y-4,'#dff6ff',1-u,n*5+2,{ w:1.3,jit:8,segs:9,fork:0 });
    }
    B.hit(g,x,y-6,big?28:24,u,big?TH.y:TH.b,n+1);
    if (u<0.3) B.glow(g,x,y-6,big?36:30,W,(1-u/0.3)*0.85);
    if (!lean) B.sparks(g,x,y-6,u,n+4,big?TH.y:TH.b,{ n:12,r:34,up:0.6,len:7 });
    return;
  }
  if (p.prev) bolt(g,p.prev[0],p.prev[1],x,y,2.5,[big?TH.v:TH.d,TH.b],n,5);
  if (big) {
    var H=max(32,y-p.ly*16+41);
    at(g,x,y,0,[s,H/46],function () {
      col(g,TH.v,[9,-49,-13,-25,-3,-25,-10,-11,-3,-13,0,2,5,-20,1,-19,13,-32,2,-31,20,-49]);
      col(g,TH.b,[10,-49,-10,-26,1,-27,-7,-13,-1,-15,0,1,3,-18,-2,-17,8,-30,-2,-29,18,-49]);
      col(g,W,[13,-49,-6,-27,3,-28,-5,-14,0,-16,0,0,2,-17,-3,-16,6,-30,-3,-28,16,-49]);
      if (!lean) {
        bolt(g,-4,-30,-22,-17,1.4,[TH.v,TH.b],n,5);
        bolt(g,6,-29,23,-9,1.6,[TH.b,W],n+1,5);
      }
    });
  }
  g.fillStyle=big?TH.y:TH.b; star(g,x,y,(1-u)*20);
  g.fillStyle=W; star(g,x,y,(1-u)*13); g.globalAlpha=1;
} });
X.kind('q4th_hammer_hit_go', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var B=K.G;
  if (B && !V.calmN) { B.ring(g,x,y+4,8+36*out(f),TH.b,(1-f)*(1-f),{ w:3.4*(1-f)+1 }); if (!V.lite) { B.puff(g,x,y+6,f,5,'#3a4466',0.45,{ n:4,r:13,s:6,rise:7,flat:1 }); B.debris(g,x,y+3,f,7,'#5a6a8a',{ n:5,r:17,h:13,s:2 }); } }
  if (f>0.7) return;
  var u=f/0.7;
  g.globalAlpha=1-u*u;
  for (var i=0;i<(V.calmN||V.lite||V.fxK<0.8?4:9);i++) {
    var a=i*2.4, r=7+(12+12*hs(i,6))*X.ease(u);
    at(g,x+r*cos(a),y-4+r*sin(a)*0.73+7*u*u,a,1,function () {
      box(g,i%2?TH.b:TH.y,0,-1,6-5*u,2); box(g,W,0,-1,2,1);
    });
  } g.globalAlpha=1;
} });
X.kind('q4th_wind', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var t=f*p.dur, q=F(V,p), s=p.s, big=p.big, lean=p.lean||V.calmN, calm=p.calm||V.calmN;
  var h=q[0]+s*8, k=q[1]-5, A=h, B=k-15, z=u01(t/(p.hit-0.21)), v=u01((t-p.hit+0.21)/0.21);
  var spin=(calm?0.38:big?2:1)*PI*2, r=spin*(0.45*z+0.55*z*z-1), x=A+s*19*cos(r), y=B+9*sin(r);
  var angle=s*(r+1.32), scale=0.84, a=u01(t*10), i, P=[];
  if (z<1) {
    for (i=0;i<=14;i++) {
      var b=r-i*0.36*z;
      P.push([A+s*19*cos(b),B+9*sin(b)]);
    }
    g.globalAlpha=a*0.88; g.fillStyle=big?TH.v:TH.d; band(g,P,function(u){return 6*(1-u);});
    g.fillStyle=big?TH.y:TH.b; band(g,P,function(u){return 3*(1-u);});
    g.fillStyle=W; band(g,P,function(u){return 1-u;});
  } else {
    var st=stOf(V,p,'q4th_hammer'), n=st && st.path && st.path.length, target=V.vu[p.q.id] || p.q;
    var tx=target.x*16+8, ty=target.y*16+1;
    if (n) {
      if (p.count!==n) {
        var w=V.vu[st.path[n-1]] || st.at || target;
        p.px=p.tx; p.py=p.ty; p.count=n; p.last=t; p.tx=w.x*16+8; p.ty=w.y*16+1;
      }
      tx=p.tx; ty=p.ty; v=1;
    }
    var age=n?t-p.last:0, phase=u01(age/0.2);
    var span=n && st.n>=st.e.n ? min(0.52,max(0.19,p.catchAt-p.last-0.08)) : 0.19;
    var back=u01(1+(t-p.catchAt)/span);
    var arc=sin(PI*phase), roll=calm?0:PI*2;
    x=A+s*19+(tx-A-s*19)*v-s*5*arc; y=B+(ty-B)*v-6*sin(PI*v)-10*arc;
    angle=s*(1.32+(0.55+roll)*v+roll*phase);
    if (p.px!=null && age<0.075) {
      var step=0.67*(1-X.ease(u01(age/0.075)));
      x+=(p.px-tx)*step; y+=(p.py-ty)*step;
    }
    if (age>0.2) {
      var hold=sin(u01((age-0.2)/max(0.1,p.catchAt-p.last-0.2))*PI);
      y-=10*hold; angle+=s*hold;
    }
    if (back>0) {
      var home=back*back*(3-2*back);
      x+= (h+s*4-x)*home; y+=(k-14-y)*home-15*sin(PI*back);
      angle+=s*(roll-1.58)*home;
      scale-=0.14*home;
    }
    if (K.G && !calm && p.px!=null && age<0.2 && !(back>0)) K.G.streak(g,x+(p.px-x)*0.75*(1-phase),y+(p.py-y)*0.75*(1-phase),x,y,big?6.5:5.5,big?TH.v:TH.b,0.8*(1-phase));      // 8.9.30: 튕겨 날 때의 빛 꼬리
    if (v<1 || back>0 && back<1) {
      var ax=back?tx:A, ay=back?ty:B;
      g.globalAlpha=a;
      if (K.G && !calm) { var qd=Math.sqrt((x-ax)*(x-ax)+(y-ay)*(y-ay))||1, ql=min(qd,46); K.G.streak(g,x-(x-ax)/qd*ql,y-(y-ay)/qd*ql,x,y,big?6.5:5.5,big?TH.v:TH.b,0.8*a); }      // 8.9.30: 날아갈 때의 굵은 빛 꼬리
      if (K.G && !calm) { K.G.bolt(g,ax,ay,x,y,big?TH.v:TH.d,a,8+(Math.floor(t*30)&1),{ w:2.4,jit:8,segs:8,fork:lean?0:2 }); K.G.bolt(g,ax,ay,x,y,TH.b,a*0.9,5,{ w:1,jit:5,segs:7,fork:0 }); }
      else { bolt(g,ax,ay,x,y,3.5,[big?TH.v:TH.d,TH.b],8,7); if (!lean) bolt(g,ax,ay,x,y,1.25,[big?TH.y:TH.b,W],5,5); }
    }
    if (t>=p.catchAt) {
      var end=u01((t-p.catchAt)/0.32);
      x=h+s*(4-3*sin(PI*end)); y=k-14+end*5; angle=s*(0.29-0.3*sin(PI*end));
      a=1-u01((end-0.42)*1.73);
      g.globalAlpha=a; g.fillStyle=big?TH.y:TH.b; star(g,h,k,15*(1-end));
      if (K.G && !calm) {      // 8.9.30 다듬기: 받는 순간, 망치에 남은 번개가 하늘로 빠져나간다
        var te=u01((t-p.catchAt)/0.6), sky=V.cam?V.cam.y-12:k-150, fq=Math.floor(t*28);
        g.globalAlpha=1;
        var hx0=h+s*4, hy0=k-12, pw=(big?21:15)*(1-0.7*te)*(1+0.08*sin(t*70)), bi, bx, by;      // 굵은 벼락 기둥 (세 겹) 과 곁가지
        K.G.pillar(g,hx0,k+6,pw*1.6,k+6-sky,big?TH.v:TH.d,(1-te)*0.8); K.G.pillar(g,hx0,k+6,pw,k+6-sky,TH.b,1-te*te); K.G.pillar(g,hx0,k+6,pw*0.45,k+6-sky,W,1-te);
        K.G.bolt(g,hx0+s*(8+6*hs(fq,1)),sky,hx0,hy0,big?TH.v:TH.d,1-te,fq,{ w:big?4.4:3.6,jit:12,segs:10,fork:lean?1:4 });
        K.G.bolt(g,hx0-s*(6+6*hs(fq,2)),sky,hx0,hy0,'#e6faff',(1-te)*0.95,fq+3,{ w:1.8,jit:9,segs:10,fork:lean?0:2 });
        if (te<0.2) K.G.glow(g,hx0,hy0,big?52:44,W,(1-te/0.2)*0.8);
        if (big) for (bi=0;bi<(lean?3:6);bi++) {      // 천둥의 신: 둘레에 벼락 여러 줄이 한꺼번에 떨어진다
          bx=h+cos(bi*1.05+0.4)*(38+22*hs(bi,3)); by=k+8+sin(bi*1.05+0.4)*(20+10*hs(bi,5)); var bt=u01((t-p.catchAt-0.04*bi)/0.45); if (bt<=0||bt>=1) continue;
          K.G.pillar(g,bx,by,5,by-sky,TH.v,(1-bt)*(1-bt)*0.55); K.G.bolt(g,bx+(hs(bi,7)-0.5)*40,sky,bx,by-2,TH.v,1-bt,bi*5+(fq&1),{ w:2.6,jit:10,segs:9,fork:2 }); K.G.bolt(g,bx+(hs(bi,7)-0.5)*40,sky,bx,by-2,'#e6faff',(1-bt)*0.9,bi*5+2,{ w:1.1,jit:7,segs:9,fork:0 });
          K.G.hit(g,bx,by-2,16,bt,TH.y,bi+2);
        }
        if (big && te<0.3 && V.cam) K.G.glow(g,V.cam.x+V.W/(V.k||2)/2,V.cam.y+58/(V.k||2)+24,V.W/(V.k||2)*0.7,'#e8e0ff',(1-te/0.3)*0.7,0.35);      // 하늘 전체가 한 번 번쩍인다
        K.G.hit(g,hx0,hy0,big?30:24,te,big?TH.y:TH.b,6);
        if (!lean) K.G.sparks(g,h+s*4,k-12,te,9,TH.b,{ n:14,r:40,up:0.7,len:7 });
      }
    }
  }
  g.globalAlpha=a;
  if (K.G && !calm && a>0) {      // 8.9.30 다듬기: 망치 머리의 빛과 튀는 전기 (머리 그림 밑에 깐다)
    var hq=Math.floor(t*22);
    K.G.glow(g,x,y,big?19:15,big?TH.y:TH.b,0.55*a); K.G.glow(g,x,y,8,W,0.5*a);
    if (!lean) for (i=0;i<2;i++) { var ha=hs(hq,i+1)*PI*2; K.G.bolt(g,x,y,x+cos(ha)*(11+7*hs(hq,i+4)),y+sin(ha)*(11+7*hs(hq,i+4)),i?TH.b:(big?TH.v:TH.d),0.85*a,hq+i,{ w:0.9,jit:3,segs:4,fork:0 }); }
    g.globalAlpha=a;
  }
  at(g,Math.round(x),Math.round(y),angle,scale*(big?1.12:1),function () { thunderHead(g,big); });
  g.globalAlpha=1;
} });
both(function (big) { K.reg('thor', big, { motion: big ? '먹구름 아래 망치와 벼락 함께 튕기기' : '망치를 던져 튕기고 되받기',
  cast: function (c) {
    open(c).dim(c.Z+0.2).castPose(TH.b).sfx('charge');
    var q=tgt(c), lean=c.lite||c.calm;
    if (big) c.cloud=c.fx('q4th_cloud',{ x:(c.ux+q.x)/2,y:(c.uy+q.y)/2,lean:lean,wane:lean?0.45:1.3,dur:c.Z+(lean?0.27:1.7) });
    c.scar=c.fx('q4th_scar',on({ id:c.u.id,x:c.ux,y:c.uy },{ big:big,z:c.Z,dur:c.Z+2.3 }));      // 발밑의 전기와 남는 자국 (8.9.30)
    c.hammer=c.fx('q4th_wind',on({ id:c.u.id,x:c.ux,y:c.uy },{ q:q,s:c.s,big:big,lean:lean,calm:c.calm,hit:c.T[0],catchAt:c.Z,dur:c.Z+0.62 }));
    c.light(c.ux,c.uy,26,big?TH.v:TH.b,0.5,c.T[0]); K.G.buzz(c,14);
    if (big) c.at(0.3,function (c2) { if (c.cut) return; c2.boom('thunder').shake(0.14); K.G.buzz(c2,[20,60,20]); });
  },
  cancel: function (c) {
    c.cut=true;
    if (c.hammer) c.hammer.t=c.hammer.dur;
    if (c.cloud) c.cloud.t=c.cloud.dur;
    if (c.scar) c.scar.t=c.scar.dur;
  },
  beat: function (c,i,L) {
    if (L) {
      c.boom('guard').boom('thunder').shake(big?0.45:0.32).stop(big?0.08:0.07).flash(W,big?0.1:0.08).wash(big?TH.v:TH.b,0.06,0.6).light(c.ux,c.uy,44,big?TH.y:TH.b,0.8,0.45);
      K.G.buzz(c,big?[80,40,150,40,120]:[80,40,150]);
      if (big) [0.15,0.3].forEach(function (d,j) { c.at(d,function (c2) { if (!c.cut) c2.shake(0.28-0.1*j).boom('thunder'); }); });
      return;
    }
    c.boom('thunder').shake(big?0.34:0.23).stop(0.04).flash(W,0.06); K.G.buzz(c,40);
    for (var j=1;j<=(big?6:4);j++) (function (k) {
      c.at(k*0.2+0.03,function () {
        var st=K.has(c.u,'q4th_hammer');
        if (!c.cut && st && st.path && st.path[k]!=null) { c.boom('thunder').shake(big?0.2:0.13); K.G.buzz(c,22); }
      });
    })(j);
  } }); });

// ───────── 아킬레우스 ─────────
var AC = { y: '#ffd060', d: '#5a2410', w: '#fffbe6', r: '#e0402c', b: '#a86a2c' };
// 창끝이 원점. 붉은 술과 두 금테는 창을 거둬들일 때도 남긴다.
function pike(g, gold, light) {
  col(g, AC.d, [-48,0,-41,-1.6,-12,-1.6,-12,1.6,-41,1.6]);
  col(g, gold ? AC.y : AC.b, [-47,0,-14,-1,-14,1]);
  if (!light) {
    col(g, '#851f27', [-17,0,-26,1,-35,7,-27,5,-30,8,-22,5]);
    col(g, AC.r, [-17,0,-26,1,-35,7,-25,3,-22,4]);
    box(g, AC.y, -19,-2.2,1,4.4); box(g, AC.w, -16.5,-2,1,4);
  }
  col(g, AC.d, [0,0,-12,-4.5,-17,-3,-15,0,-17,3,-12,4.5]);
  col(g, gold ? '#f59721' : '#7194ae', [-1,0,-12,-3.6,-15,-2.5,-14,0,-15,2.5,-12,3.6]);
  col(g, gold ? AC.y : '#dff6ff', [-1,0,-12,-3.6,-15,-2.5,-11,0,-14,2.4]);
  col(g, AC.w, [0,0,-12,-1.3,-14,0,-12,0.7]);
  if (gold) col(g, AC.r, [-15,0,-12,-1.2,-8,0,-12,1.2]);
}
// 기본은 한 번마다 거두고 각성은 다섯 방향에 잔상을 세운다.
X.kind('q4ac_thrust', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), t = f * p.dur, go = out(t * 14), back = out((t - 0.08) * 6), tail = u01((p.dur - t) * 7), x = 9 - 25 * (1 - go) - (p.big ? 14 : 24) * back;
  frame(g, q[0], q[1] - 3, p.a, function () {
    g.globalAlpha = tail * (1 - back * 0.5);
    g.fillStyle = AC.r; lens(g, x - 57, 15, 4 - 3 * back); g.fill();
    g.fillStyle = AC.y; lens(g, x - 52, 19, 1.8 - back); g.fill();
    at(g, x, 0, 0, 0.88, function () { pike(g, false, V.lite || back > 0.6); });
    if (!V.calmN && !V.lite) { g.fillStyle = AC.w; star(g, 2, 0, 8 * go * (1 - back)); }
  });
} });
X.kind('q4ac_plume', { L: 0, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.25), t = V.calmN ? 0 : el, i; g.globalAlpha = a * 0.8; for (i = 0; i < 3; i++) { g.fillStyle = i === 1 ? AC.y : AC.r; band(g, [[q[0], q[1] - 13], [q[0] - p.s * 13, q[1] - 21 - i * 3 + 3 * sin(t * 13 + i)], [q[0] - p.s * 30, q[1] - 15 - i * 5 + 5 * sin(t * 11 + i)]], function (v) { return (5 - i) * (1 - v * 0.8); }); } g.globalAlpha = 1; } });
// 첫 동작과 마지막에 같은 창을 당긴다. 마지막 방향은 실제로 맞은 적을 보고 고친다.
X.kind('q4ac_final', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var q = F(V, p), t = f * p.dur, b = t - p.hit, back = X.ease(u01(t / (p.hit - 0.08))), go = p.strike ? out((b + 0.025) * 10) : 0, fade = env(t, p.dur, 0.12, p.first ? 0.04 : 0.24);
  var x = -10 - 12 * back + (p.big ? 58 : 48) * go, s = p.first ? 0.95 : p.big ? 1.85 : 1.35, r = out(b * 3.5);
  frame(g, q[0], q[1] - 3, p.a, function () {
    g.globalAlpha = fade;
    if (go > 0) {
      g.globalAlpha *= (1 - r * 0.82) * (V.calmN ? 0.55 : 1);
      g.fillStyle = AC.r; lens(g, -60, x + 29, 6 * s); g.fill();
      g.fillStyle = AC.y; lens(g, -52, x + 25, 3.7 * s); g.fill();
      g.fillStyle = AC.w; lens(g, -47, x + 21, 2 * s); g.fill();
      if (!V.calmN && !V.lite) {
        // 각성의 다섯 잔상이 모인 점에서 창날 양옆으로 충격이 갈라진다.
        if (p.big) for (var side = -1; side <= 1; side += 2) {
          var tip = 24 + r * 32, dy = side * (11 + r * 17);
          col(g, AC.r, [3,0, tip,dy, 12,side*9, 21,side*16, -2,side*4]);
          col(g, AC.y, [0,0, tip,dy, 8,side*6, 17,side*14, -1,side*3]);
          col(g, AC.w, [0,0, tip*.81,dy*.81, 6,side*4]);
        }
        g.fillStyle = AC.y; ring(g, 9 * r, 0, 3 + 8 * r, 8 + 27 * r, 2.2 - r);
        g.fillStyle = AC.w; star(g, 0, 0, 21 * (1 - r));
      }
    }
    g.globalAlpha = fade;
    at(g, x, 0, 0, s, function () { pike(g, p.big, false); });
    if (go === 0 && !V.calmN) { g.fillStyle = AC.w; star(g, x - 1, 0, 8 * back); }
  });
} });
both(function (big) { K.reg('achilles', big, { motion: big ? '창의 숲 끝에 금빛 창 꿰뚫기' : '한 적에게 다섯 번 쉬지 않고 찌르기',
  cast: function (c) {
    open(c).dim(c.Z).castPose(AC.r).sfx('shout');
    c.fx('q4ac_plume', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: c.s, dur: c.Z + 0.4 }));
    c.ready = c.fx('q4ac_final', on(tgt(c), { a: c.a0, first: true, hit: c.T[0], dur: c.T[0] + 0.08 }));
  },
  beat: function (c, i, L) {
    var q = tgt(c), a = Math.atan2(q.y - c.uy, q.x - c.ux), last = c.Z - c.T[i], fan = big ? [-0.64,0.64,-0.33,0.33,0] : [-0.15,0.17,-0.26,0.1];
    K.G.buzz(c, L ? [80, 40, 150] : 22);      // 둘째 마당: 박자마다 진동, 끝 박자의 여운
    if (L) { c.fx('q4ac_after', { x: q.x, y: q.y, s: c.s || 1, big: big, pts: q4pts(c), dur: 2.6 }); c.boom('quakeHit'); }
    if (!L) {
      if (!i && c.ready) c.ready.t = c.ready.dur;
      c.fx('q4ac_thrust', on(q, { a: a + fan[i % fan.length], big: big, dur: big ? last + 0.05 : 0.24 }));
      c.boom('pike_thrust').shake(0.15).stop(0.02); chips(c, [AC.y, AC.r], 3);
      if (i === c.T.length - 2) {
        c.spear = c.fx('q4ac_final', on(q, { a: a, big: big, hit: last, dur: last + 0.55 }));
        c.at(last - 0.4, function () { c.sfx('charge'); });
      }
      return;
    }
    if (c.spear) { on(q, c.spear); c.spear.a = a; c.spear.strike = true; c.spear.t = c.spear.hit; }
    bang(c, big, 'slash', q.x, q.y, AC.w, [AC.y, AC.r, AC.w], a, 0.9);
  },
  cancel: function (c) { if (c.ready) c.ready.t = c.ready.dur; if (c.spear) c.spear.t = c.spear.dur; }
}); });

// ───────── 도우마 ─────────
var DO = { y: '#ffd86a', d: '#7a5a1c', i: '#bfefff', id: '#4a86b8', w: '#ffffff', p: '#ffc8d8' };
function fan(g, o) { var i, n = 9; for (i = 0; i < n; i++) { var z = -PI / 2 + (i - (n - 1) / 2) * 0.3 * o; at(g, 0, 0, z, 1, function () { g.fillStyle = DO.d; poly(g, [0, -1, 30, -5.4, 32, 0, 30, 5.4, 0, 1]); g.fillStyle = i % 2 ? DO.y : '#fff0b0'; poly(g, [3, -0.8, 28.6, -4, 30, 0, 28.6, 4, 3, 0.8]); }); } ball(g, DO.d, 0, 0, 2.6); }
function lotus(g, r, o, a) { var i, k; for (k = 0; k < 2; k++) for (i = 0; i < 7; i++) { var z = -PI + (i + (k ? 0.5 : 0)) * PI / 6.5, L = r * (k ? 0.82 : 1) * o; if (k && i === 6) continue; at(g, 0, 0, z, 1, function () { g.globalAlpha = a; g.fillStyle = DO.id; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.5, -L * 0.3, L, 0); g.quadraticCurveTo(L * 0.5, L * 0.3, 0, 0); g.fill(); g.fillStyle = k ? DO.w : DO.i; g.beginPath(); g.moveTo(L * 0.06, 0); g.quadraticCurveTo(L * 0.5, -L * 0.23, L * 0.93, 0); g.quadraticCurveTo(L * 0.5, L * 0.23, L * 0.06, 0); g.fill(); }); } g.globalAlpha = a; ball(g, DO.y, 0, -r * 0.05, r * 0.13 * o, r * 0.09 * o); }
X.kind('q4do_mist', { L: 0, draw: function (g, p, f, time, V) { var st = stOf(V, p, 'q4do_mist'), el = f * p.dur, a = env(el, p.dur, 0.4, 0.5), i, t = V.calmN ? 0 : el; if (!st || !st.at) return; var x = st.at.x * 16 + 8, y = st.at.y * 16 + 10, u = out(el * 2), dim = 1 - 0.4 * u01((el - 1) * 1.3); for (i = 0; i < 13; i++) { var z = i * 2.4 + t * 0.25, r = 40 * Math.sqrt((i + 0.5) / 13) * u; g.globalAlpha = a * 0.3 * dim; ball(g, i % 2 ? DO.w : DO.i, x + cos(z) * r, y + sin(z) * r * 0.66, 17 + 5 * hs(i, 3), 10); } for (i = 0; i < 7; i++) { var k = out((el - 0.25 - i * 0.14) * 2.4), z2 = i * 0.9 + 0.3, r2 = 25 + 14 * (i % 2); if (k <= 0) continue; at(g, x + cos(z2) * r2, y + sin(z2) * r2 * 0.66, 0, 1, function () { lotus(g, 10, k, a * dim); }); } if (st.e.big) at(g, x, y + 1, 0, 1, function () { lotus(g, 16 + 34 * u01(el / (p.dur - 0.3)), 1, a * 0.38); }); g.globalAlpha = 1; } });
X.kind('q4do_fans', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.08, 0.2), o = X.ease(u01(el * 4)), sw = el > p.hit - 0.25 ? sin((el - p.hit + 0.25) * 9) : 0; [-1, 1].forEach(function (s) { at(g, q[0] + s * 15, q[1] - 5, 0, [s, 1], function () { at(g, 0, 0, 0.45 + 0.75 * sw, 1, function () { g.globalAlpha = a; fan(g, 0.12 + 0.88 * o); }); }); }); g.globalAlpha = 1; } });
X.kind('q4do_wind', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, a = 1 - f, u = out(f * 1.8); for (i = 0; i < 10; i++) { var z = i * PI / 5, r = 48 * u; at(g, x + cos(z) * r * 0.6, y - 2 + sin(z) * r * 0.42, z, 1, function () { g.globalAlpha = a; g.fillStyle = i % 2 ? DO.w : DO.i; band(g, [[-15, 5], [0, -5], [15, 0], [19, 6]], function (v) { return 3 * sin(PI * v) + 0.3; }); }); at(g, x + cos(z + 0.3) * r, y + sin(z + 0.3) * r * 0.68, f * 6 + i, 1, function () { g.globalAlpha = a; col(g, DO.i, [-3, 3, 0, -6, 3, 3]); }); } g.globalAlpha = 1; } });
X.kind('q4do_lotus_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, b = u01((f - 0.3) / 0.7); if (b <= 0) at(g, x, y + 5, 0, 1, function () { lotus(g, 56 + 22 * out(f * 4), 1, 0.95); }); else for (i = 0; i < 24; i++) { var z = i * 2.4, r = (22 + 56 * hs(i, 3)) * out(b * 2); at(g, x + cos(z) * r, y - 12 + sin(z) * r * 0.66 + 26 * b * b, i + b * 5, 1.4, function () { g.globalAlpha = 1 - b; col(g, i % 3 ? DO.i : DO.w, [-5, 5, 0, -11, 5, 4]); }); } g.globalAlpha = 1; } });
both(function (big) { K.reg('douma', big, { motion: big ? '안개 속에 큰 얼음 연꽃 키워 깨기' : '금빛 부채로 얼음 안개 부치기',
  cast: function (c) { open(c).dim(c.Z + 0.5).castPose(DO.y).sfx('iceShot'); c.fx('q4do_fans', on({ id: c.u.id, x: c.ux, y: c.uy }, { hit: c.Z, dur: c.Z + 0.55 })); },
  beat: function (c) { K.G.buzz(c, [80, 40, 150]); c.fx('q4do_hit', { x: c.ux, y: c.uy, rad: 44, sd: 11, pts: q4pts(c), dur: 2.6 }); c.flash(DO.i, 0.04); c.fx('q4do_wind', { x: c.ux, y: c.uy, dur: 0.8 }); c.boom('freeze').shake(0.3).stop(0.05); chips(c, [DO.i, DO.w], 5); if (big) c.at(4.95, function () { c.boom('iceBreak').boom('quakeHit').shake(0.42).flash(DO.i, 0.05); K.G.buzz(c, [80, 40, 150]); c.fx('q4do_hit', { x: c.ux, y: c.uy, rad: 50, sd: 13, brk: 1, dur: 2.4 }); }); } }); });

// ───────── 영희 ─────────
var YO = { o: '#ff9a3a', y: '#ffd870', r: '#ff2a2a', k: '#3a2a24', s: '#f4dcb8', w: '#fff6e0', g: '#e0a040', gd: '#a86a1c' };
function doll(V, uid) { for (var id in V.vu) { var w = V.vu[id]; if (w && w.u && w.u.pet === 'q4yo_doll' && !w.u.dead && (uid == null || w.u.owner === uid)) return w; } return null; }
// 크게 본 술래 인형. t 0 뒷모습 · 1 돌아본 얼굴 (단순한 동그라미, 눈만 붉다)
function bigDoll(g, t) { [-6, 6].forEach(function (d) { box(g, YO.k, d - 2.4, -8, 4.8, 9); box(g, YO.s, d - 1.4, -8, 2.8, 7); ball(g, YO.k, d, 1, 4, 2.6); }); col(g, YO.k, [-9, -33, 9, -33, 19, -5, -19, -5]); col(g, '#4a90a8', [-7.6, -31.6, 7.6, -31.6, 17, -6.4, -17, -6.4]); [-1, 1].forEach(function (s) { g.fillStyle = YO.k; band(g, [[s * 8, -31], [s * 15, -22], [s * 16, -13]], function () { return 3.6; }); g.fillStyle = '#e8f0ea'; band(g, [[s * 8, -31], [s * 15, -22], [s * 16, -14]], function () { return 2.4; }); ball(g, YO.s, s * 16, -11, 2.2); }); col(g, '#e8f0ea', [-9, -33, 9, -33, 11, -25, -11, -25]); [-1, 1].forEach(function (s) { ball(g, YO.k, s * 12, -54, 6.4); ball(g, '#7a4a30', s * 12, -54.6, 4.8); ball(g, YO.k, s * 9.4, -50.4, 2.8); ball(g, '#e05a5a', s * 9.4, -50.4, 1.8); }); ball(g, YO.k, 0, -44, 14, 13); ball(g, '#7a4a30', 0, -44, 12.6, 11.6); at(g, 0, -44, 0, [max(0.08, Math.abs(cos(PI * t))), 1], function () { if (t < 0.5) { g.fillStyle = '#6a5044'; band(g, [[-6, -9], [-8, 0], [-6, 11]], function () { return 0.9; }); band(g, [[6, -9], [8, 0], [6, 11]], function () { return 0.9; }); g.fillStyle = '#1c1410'; g.fillRect(-0.6, -12, 1.2, 24); } else { ball(g, YO.s, 0, 2, 10.6, 9.4); g.fillStyle = YO.k; g.fillRect(-10, -8, 20, 5.4); ball(g, YO.r, -4.2, 2, 2.6); ball(g, YO.r, 4.2, 2, 2.6); g.fillRect(-2.2, 7, 4.4, 1.2); } }); }
X.kind('q4yo_rise', { L: 1, draw: function (g, p, f, time, V, x, y) { var d = doll(V, p.uid), el = f * p.dur, a = env(el, p.dur, 0.1, 0.3); if (d) { x = d.x * 16 + 8; y = d.y * 16 + 8; } g.globalAlpha = a; g.save(); g.beginPath(); g.rect(x - 40, y - 90, 80, 99); g.clip(); at(g, x, y + 8 + 50 * (1 - out(el * 3)), 0, 0.95, function () { bigDoll(g, 0); }); g.restore(); g.globalAlpha = 1; } });
// 홱 돌아본다
X.kind('q4yo_look_go', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = X.ease(u01((f - 0.12) * 6)), b = 1 - u01((f - 0.8) * 5), i, Y = y - 7; g.globalAlpha = min(1, b * 1.5) * u01(f * 12); at(g, x, y + 8, 0, 0.95, function () { bigDoll(g, u); }); Y = y - 33; g.globalAlpha = b * 0.35; ball(g, YO.r, x, Y + 1, 17 + 3 * sin(f * 40)); g.fillStyle = YO.r; g.globalAlpha = b * 0.14; for (i = 0; i < 2; i++) at(g, x, Y + 1, f * 5 * (i ? 1 : -1) + i * PI, [1, 0.7], function () { poly(g, [0, 0, 52, -13, 52, 13]); }); g.globalAlpha = 1; } });
function ray(name, hard) { X.kind(name, { L: 1, draw: function (g, p, f, time, V, x, y) { var d = doll(V), a = 1 - u01((f - 0.35) * 1.6); if (d) { var x0 = d.x * 16 + 8, y0 = d.y * 16 - 24; g.globalAlpha = a; g.fillStyle = YO.r; band(g, [[x0, y0], [x, y - 5]], function () { return hard ? 1.8 : 0.8; }); g.fillStyle = YO.w; band(g, [[x0, y0], [x, y - 5]], function () { return hard ? 0.7 : 0.3; }); } g.globalAlpha = a; ball(g, YO.r, x, y - 5, hard ? 4 : 2.4); if (hard) { g.fillStyle = YO.w; star(g, x, y - 5, 20 * (1 - f)); g.fillStyle = YO.r; at(g, x, y - 23, PI / 4, 1, function () { g.fillRect(-8, -1.6, 16, 3.2); g.fillRect(-1.6, -8, 3.2, 16); }); } g.globalAlpha = 1; } }); }
ray('q4yo_dot_go', false); ray('q4yo_out_go', true);
X.kind('q4yo_yard', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.3, 0.5), u = out(el * 3), i; g.globalAlpha = a * 0.22; ball(g, '#d8b070', x, y + 5, 60 * u, 40 * u); g.globalAlpha = a * 0.9; g.fillStyle = YO.w; ring(g, x, y + 5, 58 * u, 38.4 * u, 1.6); for (i = 0; i < 8; i++) { var z = i * PI / 4; at(g, x + cos(z) * 48 * u, y + 5 + sin(z) * 31 * u, el * 0.5 + i, 1, function () { g.fillStyle = '#ff8ab0'; for (var k = 0; k < 5; k++) at(g, 0, 0, k * 1.257, 1, function () { g.beginPath(); g.ellipse(3, 0, 2.6, 1.9, 0, 0, 7); g.fill(); }); ball(g, YO.y, 0, 0, 1.7); }); } g.globalAlpha = 1; } });
function umb(g, s) { g.beginPath(); g.moveTo(-19 * s, 1 * s); g.quadraticCurveTo(-16 * s, -19 * s, 0, -19 * s); g.quadraticCurveTo(16 * s, -19 * s, 19 * s, 1 * s); g.quadraticCurveTo(14 * s, -4 * s, 9.5 * s, 1 * s); g.quadraticCurveTo(4.7 * s, -4 * s, 1.4 * s, 0.4 * s); g.lineTo(1.4 * s, 14 * s); g.quadraticCurveTo(1 * s, 19 * s, -4 * s, 18 * s); g.quadraticCurveTo(-7 * s, 17 * s, -6.4 * s, 13 * s); g.lineTo(-3.6 * s, 13 * s); g.quadraticCurveTo(-3.8 * s, 15.6 * s, -1.4 * s, 14.6 * s); g.lineTo(-1.4 * s, 0.4 * s); g.quadraticCurveTo(-4.7 * s, -4 * s, -9.5 * s, 1 * s); g.quadraticCurveTo(-14 * s, -4 * s, -19 * s, 1 * s); g.closePath(); }
X.kind('q4yo_candy', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, b = el - p.at[3], i, R = 25, n = 0; y -= 45; p.at.slice(0, 3).forEach(function (T) { if (el > T) n++; }); if (b < 0) at(g, x, y + 4, 0, out(el * 4), function () { g.globalAlpha = 0.97; ball(g, YO.gd, 0, 3, R, R); ball(g, YO.g, 0, 0, R, R); ball(g, '#f4c468', -2, -2, R - 4, R - 4); g.fillStyle = YO.gd; umb(g, 0.92); g.fill(); g.fillStyle = '#ecb858'; umb(g, 0.8); g.fill(); g.fillStyle = YO.k; for (i = 0; i < n; i++) { var z = i * 2.1 + 0.5; for (var k = 0; k < 3; k++) band(g, [[cos(z) * 6, sin(z) * 6], [cos(z + 0.3 * (k - 1)) * 14, sin(z + 0.3 * (k - 1)) * 14], [cos(z + 0.42 * (k - 1)) * 23, sin(z + 0.42 * (k - 1)) * 23]], function (v) { return 1.4 * (1 - v) + 0.3; }); } }); else for (i = 0; i < 16; i++) { var z2 = i * 2.4, r = R * Math.sqrt((i + 0.5) / 16) * (1 + 1.6 * out(b * 2)); at(g, x + cos(z2) * r, y + 4 + sin(z2) * r * 0.9 - 30 * b + 130 * b * b, i + b * 5, 0.75, function () { g.globalAlpha = 1 - u01((b - 0.35) * 2.5); col(g, YO.gd, [-9, 7, -7, -8, 6, -9, 10, 4, 1, 10]); col(g, i % 3 ? YO.g : '#f4c468', [-7, 5, -5.6, -6.4, 4.6, -7, 7.6, 3, 1, 7]); }); } g.globalAlpha = 1; } });
X.kind('q4yo_pin', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = u01(f * 3), up = u01((f - 0.5) * 2.4); at(g, x + 5, y - 40 * (1 - u * u) - 30 * up, 0.18, 0.72, function () { g.globalAlpha = 1 - up; g.fillStyle = YO.k; poly(g, [-2.6, -40, 2.6, -40, 0, 2]); g.fillStyle = '#dfe6ee'; poly(g, [-1.4, -39, 1.4, -39, 0, 0]); ball(g, YO.k, 0, -43, 5.4); ball(g, YO.r, 0, -43, 4.2); }); g.globalAlpha = 1; } });
both(function (big) { K.reg('youngi', big, { motion: big ? '큰 달고나를 바늘로 찔러 가르기' : '술래 인형을 세워 움직인 적 쏘기',
  cast: function (c) { open(c).castPose(YO.o).sfx('tap'); [0.15, 0.3, 0.45].forEach(function (t) { c.at(t, function () { c.sfx('step'); }); }); if (big) c.fx('q4yo_candy', { x: c.ux, y: c.uy, at: c.T, dur: c.Z + 0.75 }); else c.fx('q4yo_yard', { x: c.ux, y: c.uy, dur: 2.2 }); if (big) [0, 1, 2].forEach(function (i) { c.at(c.T[i] - 0.16, function () { var z = i * 2.1 + 0.5; c.fx('q4yo_pin', { x: c.ux + cos(z) * 0.4, y: c.uy - 2.8 + sin(z) * 0.4, dur: 0.5 }); }); }); },
  beat: function (c, i, L) { if (!i) c.fx('q4yo_rise', { x: c.ux, y: c.uy, uid: c.u.id, dur: 1.25 }); if (big && !L) { c.boom('pike_thrust').shake(0.15).stop(0.02); chips(c, [YO.g, YO.w], 2); K.G.buzz(c, 24); c.fx('q4yo_hit', { x: c.ux, y: c.uy, pts: q4pts(c), dur: 0.5 }); return; } K.G.buzz(c, [80, 40, 150]); c.fx('q4yo_hit', { x: c.ux, y: c.uy, rad: big ? 52 : 38, pts: q4pts(c), fin: 1, candy: big, dur: 2.2 }); c.flash(YO.y, 0.04); if (big) { c.boom('quakeHit').shake(0.4).stop(0.06); c.sfx('iceBreak'); chips(c, [YO.g, YO.y, YO.w], 7); c.ring(c.ux, c.uy, 58, YO.y, { dur: 0.45, w: 3 }); return; } c.boom('quakeHit').shake(0.24); chips(c, [YO.o, YO.y], 4); c.ring(c.ux, c.uy, 52, YO.y, { dur: 0.45, w: 2 }); } }); });

// ───────── 칭기즈 칸 ─────────
var GE = { s: '#d8bc88', b: '#8a5a30', d: '#3a2414', w: '#fff4d8', bl: '#6aa8e8', bd: '#1c3a6a', r: '#c83a2c' };
function hrider(g, t, k) { var s = sin(t * 18 + k); g.fillStyle = GE.d; g.beginPath(); g.moveTo(-19, 4); g.lineTo(-16, -7); g.quadraticCurveTo(-2, -11, 9, -8); g.lineTo(16, -19); g.lineTo(26, -13); g.lineTo(23, -8); g.lineTo(17, -7); g.lineTo(16, 2); g.lineTo(26, 6 + 4 * s); g.lineTo(23, 9 + 4 * s); g.lineTo(11, 4); g.lineTo(-6, 5); g.lineTo(-20, 12 - 4 * s); g.lineTo(-23, 8 - 4 * s); g.closePath(); g.fill(); g.fillStyle = GE.b; poly(g, [-15, 2, -13, -5, 9, -6, 16, -15.6, 22, -12, 15, -7, 13, 1]); g.fillStyle = GE.d; poly(g, [-6, -6, -5, -21, 5, -21, 6, -6]); g.fillStyle = '#4a6a8a'; poly(g, [-4.4, -7.4, -3.6, -19.4, 3.6, -19.4, 4.4, -7.4]); ball(g, GE.d, 0, -24.4, 5); ball(g, '#d8a47c', 0.6, -23.6, 3.6); g.fillStyle = GE.d; poly(g, [-6, -25, 6, -25, 0, -34]); g.fillStyle = GE.r; poly(g, [-3.6, -26, 3.6, -26, 0, -32]); }
// 적 무리를 둥글게 도는 기병들
X.kind('q4ge_circle', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.15, 0.3), i, n = p.n, R = 52, t = V.calmN ? 0.2 : el; for (i = 0; i < (p.lean ? 12 : 24); i++) { var z0 = i / 24 * PI * 2 + t * 2.4; g.globalAlpha = a * 0.42; ball(g, GE.s, x + cos(z0) * (R + 3), y + 10 + sin(z0) * R * 0.6, 9 + 5 * hs(i, 3), 5 + 3 * hs(i, 5)); } var L = []; for (i = 0; i < n; i++) L.push(i / n * PI * 2 + t * 2.7 + p.a); L.sort(function (a, b) { return sin(a) - sin(b); }); L.forEach(function (z, i) { var X0 = x + cos(z) * R, Y0 = y + 3 + sin(z) * R * 0.6, s = -sin(z) >= 0 ? 1 : -1, u = (el * 2.2 + i / n) % 1; at(g, X0, Y0 - 2 * Math.abs(sin(el * 20 + i)), 0, [s * 0.86, 0.86], function () { g.globalAlpha = a; hrider(g, el, i); }); if (u < 0.55) { var q = u / 0.55; at(g, X0 + (x - X0) * q * 0.85, Y0 - 13 + (y - Y0 + 11) * q * 0.85, Math.atan2(y - Y0 + 11, x - X0), 1, function () { g.globalAlpha = a; box(g, GE.d, -9, -0.9, 17, 1.8); g.fillStyle = GE.w; poly(g, [7, -2.6, 13, 0, 7, 2.6]); }); } }); g.globalAlpha = 1; } });
function wolf(g, t) { var k = sin(t * 15), i; [[-20, -1], [-14, 1], [15, 1], [21, -1]].forEach(function (q) { band(g, [[q[0], -4], [q[0] + 6 * k * q[1] - 2, 7], [q[0] + 13 * k * q[1], 17], [q[0] + 13 * k * q[1] + 4, 18]], function (v) { return 4.4 - 3 * v; }); }); g.beginPath(); g.moveTo(-26, -10); g.quadraticCurveTo(-8, -17, 6, -17); g.lineTo(9, -23); g.lineTo(14, -19); g.lineTo(18, -26); g.lineTo(22, -20); g.lineTo(23, -32); g.lineTo(29, -24); g.lineTo(32, -31); g.lineTo(35, -20); g.lineTo(47, -14); g.lineTo(48, -10); g.lineTo(37, -8); g.lineTo(45, -5); g.lineTo(33, -3); g.quadraticCurveTo(28, 5, 17, 5); g.quadraticCurveTo(0, -1, -12, 0); g.quadraticCurveTo(-24, 4, -28, -3); g.closePath(); g.fill(); band(g, [[-25, -8], [-36, -14], [-46, -9 + 4 * k], [-57, -15 + 6 * k]], function (v) { return 2.4 + 5.4 * sin(PI * min(1, v * 0.95 + 0.05)); }); }
X.kind('q4ge_wolf', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, q = u01(el / p.hit), b = u01((el - p.hit) * 3), z = p.a + q * PI * 1.6, R = 64 * (1 - 0.85 * q * q * q), X0 = x + cos(z) * R, Y0 = y - 4 + sin(z) * R * 0.6, s = q > 0.8 ? (cos(z) > 0 ? -1 : 1) : (-sin(z) >= 0 ? 1 : -1); at(g, X0, Y0 - 10 * sin(PI * q), 0, [s * 1.1, 1.1], function () { g.globalAlpha = (1 - b) * u01(el * 6) * 0.9; g.save(); g.scale(1.06, 1.1); g.fillStyle = GE.bd; wolf(g, el); g.restore(); g.fillStyle = GE.bl; wolf(g, el); g.fillStyle = GE.w; star(g, 34, -16, 5); }); g.globalAlpha = 1; } });
// 둘째 마당 다시 그리기: 칭기즈 칸의 타격과 여운. 맞은 적마다 화살이 비스듬히 꽂혀 떨고, 돌며 달린 자리에는 말발굽 자국이 둥글게 남는다. 각성의 끝은 푸른 발톱 자국 셋
X.kind('q4ge_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, tail = 1 - u01((el - (p.dur - 0.5)) / 0.5), i;
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.14 - k * 0.12), sd = k % 2 ? 1 : -1, sw = el < 0.7 && !V.calmN ? sin(el * 50 + k) * 0.1 * (1 - el / 0.7) : 0; if (h <= 0) return;
    g.save(); g.translate(b[0] + sd * 3, b[1] + 4 - 30 * (1 - h)); g.rotate(PI / 2 + sd * 0.45 + sw); g.globalAlpha = tail; g.fillStyle = GE.d; g.fillRect(-14, -1.2, 14, 2.4); g.fillStyle = GE.b; g.fillRect(-13.4, -0.6, 13, 1.2); g.fillStyle = GE.d; poly(g, [-14, 0, -18, -3.2, -11.6, 0, -18, 3.2]); g.fillStyle = p.wolf ? GE.bl : GE.r; poly(g, [-13.6, 0, -16.8, -2.2, -12, 0, -16.8, 2.2]); g.restore();      // 꽂혀서 떠는 화살
    var ih = u01((el - 0.14 - k * 0.017) / 0.4); if (ih > 0 && ih < 1 && !V.calmN) { B.ring(g, b[0], b[1] + 5, 3 + 10 * out(ih), GE.s, (1 - ih) * 0.85, { w: 1.6, sq: 0.5 }); B.dust(g, b[0], b[1] + 6, ih, k + 2, 0.45 * (1 - ih), false, ['#6a5030', '#a88a5a', '#d8c090']); } });
  if (p.fin) { var R = p.rad, n = V.lite ? 8 : 14; for (i = 0; i < n; i++) { var an = i / n * 2 * PI + 0.2, hx = x + cos(an) * R, hy = y + 5 + sin(an) * R * 0.5, d = u01(el * 3 - i * 0.06); if (d <= 0) continue; g.save(); g.translate(hx, hy); g.rotate(an + PI / 2); g.scale(1, 0.6); g.globalAlpha = tail * 0.7 * d; g.strokeStyle = GE.d; g.lineWidth = 1.8; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 3.2, 0.5, PI * 2 - 0.5); g.stroke(); g.restore(); }      // 둥글게 남는 말발굽 자국
    if (p.wolf) { var q = u01(el / 0.3), wa = 1 - u01((el - 0.5) / 0.6); g.save(); g.lineCap = 'round'; for (i = -1; i <= 1; i++) { var x0 = x - 18 + i * 9, y0 = y - 22, x1 = x0 + 26 * out(q), y1 = y0 + 30 * out(q); [[GE.bd, 4.4, 0.8], [GE.bl, 2.4, 1], [GE.w, 0.8, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = wa * C[2]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + 5, (y0 + y1) / 2 - 4, x1, y1); g.stroke(); }); } g.restore(); }      // 푸른 늑대의 발톱 자국 셋
    var rq = u01(el / 0.5); B.ring(g, x, y + 5, 8 + R * 1.1 * out(rq), p.wolf ? GE.bl : GE.s, (1 - rq) * 0.85, { w: 3 * (1 - rq) + 0.8, sq: 0.5 });
    rq = u01((el - 0.1) / 0.6); if (rq > 0 && rq < 1 && !V.calmN) for (i = 0; i < (V.lite ? 3 : 6); i++) B.dust(g, x + cos(i * 1.05) * R * 0.9, y + 6 + sin(i * 1.05) * R * 0.45, rq, i * 3 + 1, 0.45 * (1 - rq * rq), false, ['#6a5030', '#a88a5a', '#d8c090']); }
} });
both(function (big) { K.reg('genghis', big, { motion: big ? '푸른 늑대를 앞세워 두 바퀴 돌며 쏘기' : '말 탄 궁수들과 둥글게 돌며 쏘기',
  cast: function (c) { open(c).castPose(GE.s).sfx('charge').dim(0.7); var T = c.tiles && c.tiles.length ? c.tiles : [[c.cx, c.cy]], x = 0, y = 0; T.forEach(function (t) { x += t[0]; y += t[1]; }); x /= T.length; y /= T.length; c.m = [x, y]; c.at(0.15, function () { c.fx('q4ge_circle', { x: x, y: y, n: big ? 5 : 3, a: c.a0 + PI, lean: c.lite, dur: c.Z + 0.3 }); }); if (big) c.at(0.5, function () { c.sfx('dark'); c.fx('q4ge_wolf', { x: x, y: y, a: c.a0 + PI, hit: c.Z - 0.5, dur: c.Z - 0.1 }); }); },
  beat: function (c, i, L) { K.G.buzz(c, L ? [80, 40, 150] : 24); c.fx('q4ge_hit', { x: c.m[0], y: c.m[1], pts: q4pts(c), fin: L, wolf: big && L, rad: big ? 50 : 40, dur: L ? 2.4 : 1.2 }); if (L) c.flash(big ? GE.bl : GE.s, 0.04); c.boom('arrow').shake(L ? (big ? 0.4 : 0.32) : 0.15).stop(L ? 0.06 : 0.03); chips(c, [GE.w, GE.s], 4); if (L && big) { c.boom('slash'); c.fx('impact', { x: c.m[0], y: c.m[1], r: 40, n: 13, k: 'slash', c: GE.bl, dur: 0.45 }); } } }); });

// ───────── 신비 ─────────
//   도깨비 방망이가 커다랗게 떠올라 (q4si_club) 뚝, 딱! 땅을 두드린다. 칠 때마다 글씨가 튀고 금화가 분수처럼 솟는다 (q4si_bang) → 푸른 도깨비불이 아군마다 날아가 돈다 (q4si_wisp)
//   → 각성은 세 번 두드린 끝에 하늘에서 금화가 쏟아진다 → 저마다 선물이 통통 튀며 떨어지고 (q4si_gift…), 땅에 쌓인 금화가 반짝이며 도깨비불이 떠다닌다 (q4si_hoard, 이 영웅만의 여운)
var SI = { b: '#5ad8ff', d: '#1c4a8a', w: '#f0fdff', y: '#ffd84a', yd: '#a86a10', br: '#9a6a3a', k: '#3a2414' };
function siClub() {      // 가시 돋친 도깨비 방망이 (52 × 110, 머리가 위)
  return K.F4.bake('si_club', 56, 114, 4, function (q) { var F4 = K.F4, i; q.translate(28, 4); q.beginPath(); q.moveTo(-5, 106); q.lineTo(-6, 66); q.bezierCurveTo(-20, 50, -22, 20, -14, 6); q.quadraticCurveTo(0, -4, 14, 6); q.bezierCurveTo(22, 20, 20, 50, 6, 66); q.lineTo(5, 106); q.closePath(); q.lineWidth = 3.4; q.strokeStyle = '#1e0e04'; q.stroke(); q.fillStyle = F4.lg(q, -20, 0, 20, 0, [0, '#e0a868', 0.3, '#b87838', 0.65, '#7a4618', 1, '#3e2008']); q.fill(); q.save(); q.clip(); q.strokeStyle = 'rgba(60,28,8,.5)'; q.lineWidth = 1; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(-14 + i * 5.6, 0); q.bezierCurveTo(-18 + i * 7, 26, -12 + i * 5, 50, -4 + i * 1.6, 106); q.stroke(); } q.fillStyle = 'rgba(255,236,200,.35)'; q.beginPath(); q.ellipse(-10, 26, 3.4, 20, 0.1, 0, 2 * PI); q.fill(); q.restore(); [[-13, 12], [0, 6], [13, 12], [-16, 27], [-3, 23], [9, 25], [17, 30], [-11, 41], [3, 40], [13, 45], [-5, 54], [6, 57]].forEach(function (e) { q.fillStyle = '#3a2004'; q.beginPath(); q.arc(e[0], e[1], 4, 0, 2 * PI); q.fill(); q.fillStyle = F4.rg(q, e[0] - 1, e[1] - 1.4, 0, 3.6, [0, '#fffbd8', 0.4, '#ffd84a', 1, '#b07408']); q.beginPath(); q.arc(e[0], e[1], 3, 0, 2 * PI); q.fill(); }); [70, 76].forEach(function (y) { q.fillStyle = '#2a1002'; q.fillRect(-7.6, y - 0.8, 15.2, 5); q.fillStyle = '#ffd84a'; q.fillRect(-6.8, y, 13.6, 3.2); }); q.strokeStyle = '#2a6ab8'; q.lineWidth = 2.6; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-5.4, 86 + i * 5); q.lineTo(5.4, 83 + i * 5); q.stroke(); } });
}
function siCoin(k) { return K.F4.bake('si_coin' + k, 24, 24, 3, function (q) { var F4 = K.F4, w = [11, 7.4, 3][k]; q.fillStyle = '#5a3404'; q.beginPath(); q.ellipse(12, 12, w, 11, 0, 0, 2 * PI); q.fill(); q.fillStyle = F4.lg(q, 12 - w, 0, 12 + w, 24, [0, '#fff6b0', 0.4, '#ffd02a', 1, '#c8860a']); q.beginPath(); q.ellipse(12, 12, w - 1.3, 9.7, 0, 0, 2 * PI); q.fill(); if (k < 2) { q.strokeStyle = '#b87808'; q.lineWidth = 1.2; q.beginPath(); q.ellipse(12, 12, w - 3.6, 7.2, 0, 0, 2 * PI); q.stroke(); q.fillStyle = '#7a4a04'; q.fillRect(12 - w * 0.27, 9, w * 0.54, 6); } q.fillStyle = 'rgba(255,255,255,.8)'; q.beginPath(); q.ellipse(12 - w * 0.4, 6.5, w * 0.2, 2.6, 0.5, 0, 2 * PI); q.fill(); }); }
function siPut(g, x, y, s, sp, a) { var c = Math.abs(cos(sp)); K.F4.put(g, siCoin(c > 0.72 ? 0 : c > 0.36 ? 1 : 2), x, y, s, s, 0.3 * sin(sp * 0.7), a); }
function siFire(g, x, y, r, t, k, gold, a) {      // 도깨비불: 일렁이는 네 겹의 불과 장난스러운 두 눈
  var C = gold ? ['#a85a04', '#ffb01a', '#ffe06a', '#fffbe0'] : ['#123a9a', '#2a8aff', '#6ae0ff', '#f4ffff'], B = K.G; if (!(a > 0)) return; B.glow(g, x, y - r * 0.5, r * 3.2, C[1], a * 0.75); g.save(); g.globalAlpha *= a; C.forEach(function (c, j) { var R = r * [1.25, 1, 0.7, 0.38][j], s = sin(t * 9 + k + j * 0.8) * R * 0.45, s2 = cos(t * 7 + k) * R * 0.25; g.fillStyle = c; g.beginPath(); g.moveTo(x - R, y); g.bezierCurveTo(x - R * 1.15, y - R * 1.1, x - R * 0.35 + s2, y - R * 1.3, x + s, y - R * 2.7); g.bezierCurveTo(x + R * 0.3 + s2, y - R * 1.5, x + R * 1.15, y - R * 1.1, x + R, y); g.bezierCurveTo(x + R, y + R * 1.05, x - R, y + R * 1.05, x - R, y); g.fill(); }); g.fillStyle = C[0]; g.beginPath(); g.ellipse(x - r * 0.33, y - r * 0.05, r * 0.13, r * 0.25, 0, 0, 2 * PI); g.ellipse(x + r * 0.33, y - r * 0.05, r * 0.13, r * 0.25, 0, 0, 2 * PI); g.fill(); g.restore(); }
X.kind('q4si_hoard', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, a = min(1, (p.dur - el) / 0.9), i, n = q4low(V) ? 16 : p.gold ? 62 : 30, t = V.calmN ? 0 : time, R = p.gold ? 78 : 54; if (!(a > 0)) return; y += 7; B.glow(g, x, y, R * 1.1, p.gold ? '#ffb82a' : '#3a9aff', a * 0.4 * u01(el / 0.4), 0.5); for (i = 0; i < n; i++) { var T = p.at[i % p.at.length] + 0.35 + 0.5 * hs(i, 3); if (el < T) continue; var an = i * 2.4, d = R * Math.sqrt(hs(i, 5)), px = x + cos(an) * d, py = y + sin(an) * d * 0.48; B.soft(g, px, py + 1.5, 6, '#1a0e02', 0.5 * a, 0.5); g.save(); g.translate(px, py); g.scale(1, 0.55); K.F4.put(g, siCoin(0), 0, 0, 0.42, 0.42, i, a); g.restore(); if (!V.calmN && i % 5 === 0) B.flare(g, px, py - 1, 8, '#fff6b0', a * u01(sin(t * 3 + i * 1.7) * 2 - 1), 0.3); } } });
X.kind('q4si_club', { L: 1, ink: true, draw: function (g, p, f, time, V) { var B = K.G, q = F(V, p), el = f * p.dur, a = min(1, el / 0.12, (p.dur - el) / 0.3), z = -1.2, i, n = p.at.length, last = 9, S = p.big ? 0.92 : 0.84, hitn = -1; p.at.forEach(function (T, k) { var d = el - T; if (d > -0.15 && d <= 0) { var u = (d + 0.15) / 0.15; z = -1.2 - 0.35 * sin(PI * u) + 2.55 * u * u * u; } else if (d > 0 && d < 0.3) z = 1.35 - 2.55 * B.io(u01((d - 0.08) / 0.2)); if (d >= 0) { last = d; hitn = k; } }); var gx = q[0] + p.s * 2, gy = q[1] - 9 - 5 * (V.calmN ? 0 : sin(el * 4)); if (!(a > 0)) return; if (last < 0.12 && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(gx, gy); g.scale(p.s, 1); for (i = 0; i < 3; i++) { g.strokeStyle = ['#2a6aff', '#8ae0ff', '#ffffff'][i]; g.lineWidth = [22, 11, 3][i]; g.globalAlpha = (1 - last / 0.12) * [0.4, 0.6, 0.9][i]; g.beginPath(); g.arc(0, 0, 52 * S, -PI / 2 - 1.3, 0.05); g.stroke(); } g.restore(); } B.glow(g, gx + p.s * sin(z) * 50 * S, gy - cos(z) * 50 * S, 38, p.big ? '#ffc82a' : '#4ab8ff', a * 0.6); g.save(); g.translate(gx, gy); g.scale(p.s, 1); g.rotate(z); K.F4.put(g, siClub(), 0, -38 * S, S, S, 0, a); g.restore(); } });
X.kind('q4si_bang', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뚝! 딱! 글씨와 금화의 분수
  var B = K.G, el = f * p.dur, q = u01(el / 0.45), i, low = q4low(V), C = p.gold ? '#ffc82a' : '#5ad8ff', n = low ? 9 : p.gold ? 24 : 18, k; y += 7; B.ring(g, x, y, 8 + 62 * out(q), C, 1 - q, { w: 6 * (1 - q) + 0.6, sq: 0.5 }); B.ring(g, x, y, 5 + 40 * out(u01(q * 1.2)), '#ffffff', (1 - q) * 0.9, { w: 2.4, sq: 0.5 }); if (el < 0.14) B.glow(g, x, y - 6, 40, '#fffbe0', 1 - el / 0.14); if (!V.calmN) { B.lines(g, x, y - 4, 12 + 20 * q, 34 + 44 * q, 12, p.n + 3, '#fffbe0', (1 - q) * 0.85, 0.6); for (i = 0; i < n; i++) { k = el / (0.75 + 0.35 * hs(i, 3)); if (k >= 1) continue; var vx = (hs(i, 5 + p.n) - 0.5) * 120, h = 50 + 62 * hs(i, 7); siPut(g, x + vx * k, y - 4 * h * k * (1 - k) * 1.05, 0.34 + 0.22 * hs(i, 9), el * 16 + i, k > 0.9 ? (1 - k) * 10 : 1); } }
  k = V.calmN ? 1 : B.back(u01(el / 0.14)); var a = 1 - u01((el - 0.42) / 0.2); if (a > 0) { g.save(); g.translate(x + p.s * 20, y - 44 - 9 * out(el * 2)); g.rotate(p.n % 2 ? 0.14 : -0.14); g.scale(k, k); g.globalAlpha *= a; g.font = '700 21px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 6.5; g.strokeStyle = '#1c2a5a'; g.strokeText(p.T, 0, 0); g.lineWidth = 2.6; g.strokeStyle = '#ffffff'; g.strokeText(p.T, 0, 0); g.fillStyle = p.gold ? '#ffb01a' : '#2a9aff'; g.fillText(p.T, 0, 0); g.restore(); } } });
X.kind('q4si_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { if (V.calmN) return; var S = K.F4.scr(V), el = f * p.dur, n = q4low(V) ? 16 : 58, i; for (i = 0; i < n; i++) { var T = 0.62 + 0.3 * hs(i, 3), d = (el - 1.15 * hs(i, 5)) / T; if (d <= 0 || d >= 1.28) continue; var gx = x + (hs(i, 7) - 0.5) * 156, gy = y + 8 + (hs(i, 9) - 0.5) * 72, py = d < 1 ? S.y0 - 20 + (gy - S.y0 + 20) * d * d : gy - 40 * (d - 1) * (1.28 - d) * 9; siPut(g, gx, py, 0.38 + 0.3 * hs(i, 11), el * 13 + i, d > 1 ? (1.28 - d) / 0.28 : 1); if (d < 1 && i % 3 === 0) K.G.streak(g, gx, py - 34, gx, py, 1.4, '#ffd84a', 0.5); } } });
X.kind('q4si_wisp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군에게 날아가 둘레를 돌다 머무는 도깨비불
  var el = f * p.dur, w = V.vu && p.tid != null ? V.vu[p.tid] : null, tx = w ? w.x * 16 + 8 : x, ty = w ? w.y * 16 + 2 : y, FT = 0.45, t = V.calmN ? 0 : time, a = min(1, el / 0.05, (p.dur - el) / 0.6), i, X0 = p.fx * 16 + 8, Y0 = p.fy * 16 + 6; function at2(e) { var u = u01(e / FT), k = u * u * (3 - 2 * u), an = p.i * 1.3 + e * 3.4, ox = tx + cos(an) * 17, oy = ty - 5 + sin(an) * 7 - 5; return [X0 + (ox - X0) * k + 20 * sin(PI * u) * (p.i % 2 ? 1 : -1), Y0 + (oy - Y0) * k - 42 * sin(PI * u)]; } for (i = q4low(V) ? 2 : 6; i > 0; i--) { var z = at2(max(0, el - i * 0.035)); K.G.glow(g, z[0], z[1] - 4, 9 - i, p.gold ? '#ffb82a' : '#3aa8ff', a * 0.6 * (1 - i / 7)); } z = at2(el); siFire(g, z[0], z[1], el < FT ? 6.4 : 5, t, p.i, p.gold, a); if (el > FT && el < FT + 0.4) { i = (el - FT) / 0.4; K.G.ring(g, tx, ty + 7, 5 + 20 * out(i), p.gold ? '#ffd84a' : '#8ae8ff', 1 - i, { w: 2.6 * (1 - i) + 0.5, sq: 0.5 }); } } });
function siGift(k) {      // 선물 셋: 번개 부적(게이지) · 방패(방어) · 물방울 구슬(보호막)
  return K.F4.bake('si_gift' + k, 40, 40, 4, function (q) { var F4 = K.F4; q.lineJoin = 'round'; q.lineWidth = 2.6; if (k === 0) { F4.path(q, [[24, 2], [8, 22], [18, 22], [13, 38], [33, 16], [22, 16]]); q.strokeStyle = '#5a3404'; q.stroke(); q.fillStyle = F4.lg(q, 8, 2, 32, 38, [0, '#fffbd0', 0.5, '#ffd02a', 1, '#f08a0a']); q.fill(); } else if (k === 1) { q.beginPath(); q.moveTo(6, 6); q.quadraticCurveTo(20, 2, 34, 6); q.quadraticCurveTo(36, 26, 20, 38); q.quadraticCurveTo(4, 26, 6, 6); q.closePath(); q.strokeStyle = '#14264a'; q.stroke(); q.fillStyle = F4.lg(q, 6, 4, 34, 36, [0, '#e0f0ff', 0.45, '#7ab0ec', 1, '#2a569a']); q.fill(); q.fillStyle = '#ffd84a'; F4.path(q, [[20, 10], [23, 17], [30, 17], [24.5, 21.5], [27, 29], [20, 24.5], [13, 29], [15.5, 21.5], [10, 17], [17, 17]]); q.fill(); } else { q.beginPath(); q.arc(20, 20, 16, 0, 2 * PI); q.strokeStyle = '#123a6a'; q.stroke(); q.fillStyle = F4.rg(q, 14, 13, 1, 20, [0, '#ffffff', 0.35, '#b0f0ff', 0.8, '#3aa8e8', 1, '#a8f4ff']); q.fill(); q.fillStyle = 'rgba(255,255,255,.95)'; q.beginPath(); q.ellipse(13, 12, 4.4, 2.6, -0.6, 0, 2 * PI); q.fill(); } }); }
[0, 1, 2].forEach(function (k) { ['', 'g'].forEach(function (gd) { X.kind('q4si_gift' + k + gd + '_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, u = V.calmN ? 1 : u01(f * 2.2), a = 1 - u01((f - 0.78) / 0.22), hop = Math.abs(cos(u * PI * 2.5)) * (1 - u) * 46, py = y - 25 - hop, c = gd ? '#ffc82a' : ['#ffd84a', '#8ac0ff', '#8af0ff'][k]; B.glow(g, x, py, gd ? 34 : 25, c, a * 0.85); if (gd && !V.calmN) B.lines(g, x, py, 11, 25 + 5 * sin(time * 9), 10, 3, '#fff0a0', a * 0.8); K.F4.put(g, siGift(k), x, py, gd ? 0.66 : 0.52, gd ? 0.66 : 0.52, 0.35 * sin(f * 13) * (1 - u), a); if (u >= 1) { var h = u01((f - 0.45) * 3.4); B.ring(g, x, py, 7 + 21 * out(h), c, (1 - h) * a, { w: 2, sq: 1 }); } if (gd) for (var i = 0; i < 4; i++) siPut(g, x + cos(time * 3 + i * 1.57) * 19, py + sin(time * 3 + i * 1.57) * 8, 0.3, time * 8 + i, a); } }); }); });
both(function (big) { K.reg('sinbi', big, { motion: big ? '세 번 두드려 하늘에서 금화 쏟기' : '방망이를 뚝딱 두드려 도깨비불 보내기',
  cast: function (c) { open(c).castPose(SI.b).sfx('magic').dim(c.Z); var s = (c.u.face || 1) < 0 ? -1 : 1, A = big ? c.T.slice(0, 3) : [c.T[0] - 0.28, c.T[0]]; c.fs = s; c.siA = [c.fx('q4si_hoard', { x: c.ux, y: c.uy, at: A, gold: big, dur: c.Z + 3.9 }), c.fx('q4si_club', on({ id: c.u.id, x: c.ux, y: c.uy }, { s: s, at: A, big: big, dur: A[A.length - 1] + 0.6 }))];
    if (!big) c.at(A[0], function (c2) { if (c2.siX) return; c2.fx('q4si_bang', { x: c2.ux + s * 2.9, y: c2.uy, s: s, n: 0, T: '뚝', dur: 1.15 }); c2.boom('quakeHit').sfx('coinTick').shake(0.18); K.G.buzz(c2, 24); }); K.G.buzz(c, 12); },
  cancel: function (c) { c.siX = 1; (c.siA || []).forEach(function (o) { if (o) o.dur = 0; }); },
  beat: function (c, i, L) { var s = c.fs, x = c.ux + s * 2.9; if (L) { c.sfx('coinLand').sfx('buff').shake(0.14).light(c.ux, c.uy, 44, big ? SI.y : SI.b, 0.7, 0.8); K.G.buzz(c, [30, 40, 60]); return; }
    c.fx('q4si_bang', { x: x, y: c.uy, s: s, n: i + (big ? 0 : 1), gold: big, T: big ? (i % 2 ? '딱' : '뚝') : '딱', dur: 1.15 }); c.boom('quakeHit').sfx('coin').shake(0.26).stop(0.04).light(x, c.uy, 44, big ? SI.y : SI.b, 0.7, 0.3); K.G.buzz(c, 28); if (big && i === 2) { c.fx('q4si_rain', { x: c.ux, y: c.uy, dur: 2.5 }); c.at(0.35, function (c2) { c2.sfx('coinLand'); }); }
    if (!big || i === 2) c.who(true, function (X1, Y1, j, v) { c.fx('q4si_wisp', { x: X1 * 16 / 16, y: Y1, tid: v && v.id, fx: x, fy: c.uy, i: j, gold: big && j % 2 === 0, dur: 3.4 }); }, 6); } }); });

// ───────── 뮬란 ─────────
var MU = { w: '#ffffff', b: '#d7f8ff', m: '#83d8f1', d: '#498dbe', k: '#294b79', r: '#172f57', f: '#ff7021', y: '#ffda56' };
// 화살촉이 닿은 자리에서 설벽이 갈라진다. 눈마루는 유닛의 뒤, 불똥만 앞.
X.kind('q4mu_arrow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = f * p.dur, u = u01((t - 0.32) / 0.22), pull = u01(t / 0.3) * (1 - u01(u * 6)), n = 14 - 6 * pull + 18 * u;
  at(g, x + p.s * 3, y - 17, 0, [p.s, 1], function () {
    frame(g, 0, 0, -0.71, function () {
      g.globalAlpha = env(t, 0.44, 0.09, 0.11);
      for (var j = -1; j <= 1; j += 2) at(g, 0, 0, 0, [1, j], function () {
        col(g, '#421c24', [-8,14, -6,10, -5,6, -2,3, -2,-1, 2,-1, 2,4, -3,8, -4,12]);
        col(g, '#d55a35', [-6,12, -5,8, 0,1, 1,3, -4,8]); box(g, MU.y, -2, 1, 4, 1.5);
        col(g, MU.b, [-7,13, n-16,0, n-15,0, -6,13]);
      });
      g.globalAlpha = env(t, 0.6, 0.09, 0.08);
      box(g, '#6f2917', n-17,-1,17,2); box(g, MU.y, n-16,-0.6,16,0.9);
      col(g, '#ef3925', [n-12,0,n-17,-2,n-19,-2,n-17,0,n-19,2,n-17,2]);
      frame(g, n, 0, 0, function () {
        var h = 5 + 11*u + 2*sin(t*41);
        col(g, '#cb3226', [6,0,1,-4,-h,-3,-4,-1,-h-3,1,-3,3,1,4]);
        col(g, MU.f, [5,0,1,-3,-h+2,-3,-3,-1,-h,1,0,3]);
        col(g, MU.y, [4,0,0,-2,-h,0,0,2]); box(g, W, -2,-1,4,2);
      });
    });
  }); g.globalAlpha = 1;
} });
function muIce(g, x, y, r, s) {
  at(g,x,y,r,s,function () {
    col(g,MU.k,[-5,-1,-1,-5,5,-3,4,3,-2,5,-5,2]);
    col(g,MU.m,[-4,-1,0,-4,4,-3,3,2,-2,4,-4,2]);
    col(g,MU.d,[0,0,4,-3,3,2,-2,4]); col(g,W,[-4,-1,0,-4,4,-3,0,0]); box(g,MU.b,-3,0,1,2);
  });
}
// 양쪽 능선이 따로 미끄러지고 마지막으로 빙하 꼭대기가 꺾여 내려온다.
function muPeak(g, t, x, s, drop, big) {
  var d = u01((t - drop) / 0.44), h = d*d, z = u01((t - 0.5) * 6);
  if (d >= 1) return;
  at(g,x + h*21,4,0,[s,Math.abs(s)*(1-0.91*h)],function () {
    g.globalAlpha = u01(t * 4) * u01((1-d)*4);
    col(g,MU.r,[-35,0,-24,-20,-20,-21,-10,-36,-6,-37,-2,-44,3,-44,8,-36,16,-30,23,-17,27,-16,38,0]);
    col(g,MU.k,[-32,0,-22,-19,-17,-20,-7,-35,1,-43,15,-29,23,-15,27,-14,36,0]);
    col(g,MU.d,[-32,-1,-12,-25,-13,-20,1,-43,1,-29,6,-22,1,-23,14,-4,-7,-17,-10,-7,-11,-16]);
    col(g,MU.m,[-32,-2,-19,-21,-15,-22,-9,-35,-1,-43,4,-39,1,-36,5,-27,-1,-32,-4,-22,-6,-24,-18,-10,-15,-17]);
    col(g,MU.b,[-30,-6,-23,-20,-19,-21,-10,-35,-6,-36,-2,-44,3,-44,8,-36,15,-30,21,-19,10,-29,13,-22,2,-35,-3,-30,0,-36,-15,-20,-14,-24]);
    col(g,W,[-19,-21,-10,-35,-6,-36,-2,-44,3,-44,6,-38,1,-41,-6,-31,-5,-35]);
    col(g,MU.m,[9,-31,22,-16,26,-16,35,-3,24,-13,22,-10]);
    col(g,MU.b,[6,-21,12,-14,17,-13,29,-2,16,-9,15,-7]);
    col(g,MU.d,[1,-35,3,-38,6,-34,5,-34,10,-27,5,-31,6,-28]);
    col(g,MU.b,[-16,-13,-7,-25,-8,-22,-2,-27,-8,-18,-7,-21]);
    box(g,W,-11,-30,4,1); box(g,MU.m,8,-25,2,1); box(g,MU.b,-3,-38,3,1);
    if (z) {
      g.globalAlpha *= z;
      col(g,MU.r,[0,-42,1,-34,-3,-29,4,-25,19,-5,1,-22,-7,-28,-2,-35]);
      col(g,big ? MU.y : W,[0,-42,0,-34,-4,-29,3,-24,16,-7,1,-23,-6,-29,-1,-34]);
      col(g,W,[-4,-29,-12,-27,-24,-12,-13,-29]);
    }
  });
}
X.kind('q4mu_shade', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = f*p.dur, L = p.len*16*u01((t-0.42)*3), b = p.big, i;
  at(g,x,y,0,[p.s,1],function () {
    if (b) { muPeak(g,t,64,-0.89,0.97,true); muPeak(g,t,7,0.74,0.58,true); }
    muPeak(g,t,27,b ? 1.17 : 0.9,b ? 1.19 : 0.62,b);
    var u = u01((t-0.49)*2.4);
    if (u > 0 && u < 1) {
      g.globalAlpha = 1-u;
      for (i=0;i<(p.lean?6:13);i++) {
        var a = i*2.4, d = (9+hs(i,3)*20)*u;
        box(g,i%2?MU.y:MU.f,26+d*cos(a),-38+d*sin(a)+16*u*u,2,2);
      }
      g.fillStyle = MU.f; star(g,26,-37,16*(1-u)); g.fillStyle = W; star(g,26,-37,10*(1-u));
    }
    if (t>0.57) for (i=0;i<(p.lean?4:b?16:9);i++) {
      var v = (t-0.57-hs(i,2)*(b?0.81:0.35))*2.05;
      if (v<0 || v>1) continue;
      g.globalAlpha = sin(v*PI); muIce(g,24+19*cos(i*4)+v*22,-32+39*v*v+8*sin(i),v*5+i,0.4+hs(i,7)*(b?1:0.5));
    }
  });
  if (L>0) frame(g,x,y+5,p.a,function () {
    g.globalAlpha = env(t-0.42,0.79,0.2,0.19)*0.43;
    box(g,MU.b,8,-10,L,20); box(g,W,8,10,L,1); box(g,W,8,-11,L,1);
  }); g.globalAlpha = 1;
} });
// 1차의 낮은 눈보라 뒤로 2차의 무거운 얼음이 쌓이고, 마루가 부서져 가루로 흩어진다.
X.kind('q4mu_slide', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t=f*p.dur, L=p.len*16, q=u01(t/0.45), D=10+L*q*(1.85-0.72*q), a=env(t,p.dur,0.1,0.39), b=p.big, i;
  at(g,x,y+5,p.a,[1,p.s],function () {
    g.globalAlpha = a;
    col(g,MU.d,[3,4,D*0.7,-16,D,0,D-5,13,D*0.6,17,22,12]);
    col(g,MU.m,[4,3,D*0.7,-16,D,0,D-7,11,D*0.6,15,21,10]);
    for (i=0;i<(p.lean?4:7);i++) {
      var k = (i/(p.lean?4:7)+t*0.76)%1, l = D*(1-k), w = min(1,l/32);
      at(g,l,4*sin(i*5+t*12),0,[w,(p.last?1.22:0.79)*(b?1.21:1)*w*(0.8+0.23*sin(t*16+i))],function () {
        col(g,MU.d,[-33,5,-24,1,-22,-6,-16,-9,-14,-15,-10,-18,-4,-18,2,-14,3,-9,8,-8,12,-3,12,4,8,9,-6,12]);
        col(g,MU.b,[-33,4,-24,-2,-22,-7,-16,-10,-14,-15,-10,-18,-4,-18,2,-14,3,-9,8,-8,12,-3,11,3,5,7,-10,9]);
        col(g,MU.m,[-31,4,-17,0,-8,1,-13,3,2,2,6,-2,7,3,11,1,8,6,-7,10]);
        col(g,W,[-26,-1,-22,-7,-16,-10,-14,-15,-10,-18,-4,-18,2,-14,2,-10,-3,-13,-9,-12,-15,-6,-11,-6,-15,-2]);
        col(g,W,[-10,-1,-5,-6,2,-10,8,-8,11,-4,4,-6,0,-3]); box(g,W,-15,5,13,1);
      });
    }
    for (i=0;i<(p.lean?7:16);i++) {
      var j = (t*1.7 + hs(i,8))%1;
      box(g,i%3?W:MU.b,j*D,7+hs(i,6)*(p.last?15:9),min(3+hs(i,4)*7,D*j*0.6),1);
    }
    for (i=0;i<(p.lean?3:b?7:5);i++) {
      j = (t*1.6+hs(i,3))%1; muIce(g,D*((i+t*3.4)%(p.lean?3:b?7:5))/(p.lean?3:b?7:5),10+7*sin(j*7+i),i+t*8,(b?1.18:0.92)*(0.4+0.6*sin(j*PI)));
    }
  }); g.globalAlpha = 1;
} });
X.kind('q4mu_spray', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var n=p.lean?7:p.big?24:16;
  for (var i=0;i<n;i++) {
    var k=hs(i,4), v=u01((f-0.29*k)*1.42), h=4*v*(1-v);
    if (!h) continue;
    var d=12+k*(p.len*16-12)+v*17, X0=x+d*cos(p.a), Y0=y+d*sin(p.a)+11;
    g.globalAlpha = h*0.92;
    if (i%3) box(g,W,X0,Y0-h*(6+hs(i,5)*28),1.4,1+i%2);
    else muIce(g,X0,Y0-8*h,i+v*5,(p.big?0.74:0.52)*h);
  } g.globalAlpha = 1;
} });
X.kind('q4mu_snow', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  var L=p.len*16;
  at(g,x,y+6,p.a,[1,p.s],function () {
    for (var i=0;i<9;i++) {
      var d=10+L*i/9, h=hs(i,8)*6;
      g.globalAlpha=0.84*env(f,0.78+hs(i,4)*0.22,0.09,0.35);
      col(g,MU.m,[d-5,1,d+8,-7,d+21,4,d+15,9+h,d+3,9+h]);
      col(g,MU.b,[d-5,1,d+8,-8,d+21,3,d+14,7+h,d+1,6+h]);
      col(g,W,[d-5,1,d+4,-9,d+10,-8,d+16,-1,d+8,-3,d+4,2]);
      box(g,W,d+4,5+h,7,1);
    }
  }); g.globalAlpha=1;
} });
X.kind('q4mu_petal', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  for (var i=0;i<(p.lean?9:24);i++) {
    var u=u01((f-0.31*hs(i,3))*1.46), r=i+u*7, d=hs(i,5)*128-64, h=sin(PI*u);
    if (!h) continue;
    at(g,x+d*cos(p.a)+p.s*(21*u+10*sin(r)),y+d*sin(p.a)-55+u*71+6*cos(r),r,[0.82,0.64+0.41*sin(r*2)],function () {
      g.globalAlpha = min(1,h*2);
      col(g,'#c24675',[-4,-2,-2,-3,1,-3,4,0,2,3,-3,3,-4,2,-3,0]);
      col(g,'#ff92b2',[-4,-2,-2,-3,1,-3,3,0,1,2,-3,2,-2,0]);
      box(g,'#ffe4e9',-3,-2,4,1.4);
    });
  } g.globalAlpha = 1;
} });
// 둘째 마당 다시 그리기: 눈사태에 맞은 적. 함께 쓰던 번쩍임 대신 몸에 눈덩이가 터지고 발밑에 눈 더미가 쌓였다가 녹는다 (끝 박자는 크게)
X.kind('q4mu_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, i;
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.4 - k * 0.04), melt = u01((el - 0.5) / (p.dur - 0.5)), n = p.fin ? 7 : 4; if (h <= 0) return;
    g.save(); g.globalAlpha = (1 - melt) * Math.min(1, h * 3); var mw = (p.fin ? 11 : 8) * (1 - melt * 0.4), mh = (p.fin ? 6 : 4) * (1 - melt); g.fillStyle = MU.d; g.beginPath(); g.ellipse(b[0], b[1] + 6, mw + 1, mh + 1, 0, PI, 2 * PI); g.fill(); g.fillStyle = MU.b; g.beginPath(); g.ellipse(b[0], b[1] + 6, mw, mh, 0, PI, 2 * PI); g.fill(); g.fillStyle = MU.w; g.beginPath(); g.ellipse(b[0] - mw * 0.25, b[1] + 6, mw * 0.5, mh * 0.6, 0, PI, 2 * PI); g.fill(); g.restore();      // 발밑에 쌓였다 녹는 눈 더미
    if (h >= 1 || V.calmN) return;
    g.save(); g.globalAlpha = 1 - h * h; for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) * 0.55 + (hs(i, k) - 0.5) * 0.3, d = (p.fin ? 17 : 12) * out(h), px = b[0] + cos(an) * d, py = b[1] - 4 + sin(an) * d + 12 * h * h, r = (2.2 + 1.8 * hs(i, k + 3)) * (1 - h * 0.4); g.fillStyle = MU.d; g.beginPath(); g.arc(px, py, r + 0.9, 0, 7); g.fill(); g.fillStyle = i % 2 ? MU.w : MU.b; g.beginPath(); g.arc(px, py, r, 0, 7); g.fill(); } g.restore();      // 터지는 눈덩이
    B.ring(g, b[0], b[1] + 5, 4 + (p.fin ? 14 : 9) * out(h), MU.b, (1 - h) * 0.8, { w: 1.6, sq: 0.5 }); });
} });
both(function (big) { K.reg('mulan', big, { motion: big ? '산 하나를 무너뜨리고 꽃잎 날리기' : '불화살로 눈사태 부르기',
  cast: function (c) {
    open(c).castPose(MU.f).sfx('charge');
    c.flurry = [];
    function snow(k, dur, i) {
      if (c.cut) return;
      var p = c.fx(k, { x:c.ux, y:c.uy, s:c.s, a:c.a0, len:c.S.len, big:big, last:i, lean:c.lite || c.calm, dur:dur });
      if (p) c.flurry.push(p);
    }
    snow('q4mu_shade', big ? 1.68 : 1.24); snow('q4mu_arrow',0.78);
    c.at(0.32, function () { if (!c.cut) c.sfx('arrow'); }); c.at(0.5, function () { if (!c.cut) c.sfx('quakeHit').shake(0.12); });
    c.T.forEach(function (T,i) { c.at(T-0.2, function () { snow('q4mu_slide',i ? 1.05 : 0.8,i); snow('q4mu_spray',i ? 0.85 : 0.68,i); }); });
  },
  cancel: function (c) {
    c.cut = true;
    if (c.flurry) c.flurry.forEach(function (p) { p.t = p.dur; });
  },
  beat: function (c,i,L) {
    K.G.buzz(c, L ? [80,40,150] : 26); var muP = q4pts(c); if (muP.length) c.fx('q4mu_hit', { x:c.cx, y:c.cy, pts:muP, fin:L, dur:L ? 2 : 1.1 }); if (L) c.flash(MU.b, 0.04);      // 둘째 마당: 박자마다 진동과 터지는 눈덩이
    c.boom(L ? 'quakeHit' : 'slam').shake(L ? 0.45 : 0.26).stop(L ? 0.06 : 0.03); chips(c,[MU.w,MU.b],6);
    if (L) {
      c.fx('q4mu_snow',{ x:c.ux, y:c.uy, a:c.a0, s:c.s, len:c.S.len, dur:big ? 3 : 1.8 });
      if (big) c.at(0.5,function () { if (!c.cut) c.fx('q4mu_petal',{ x:c.cx, y:c.cy, a:c.a0, s:c.s, lean:c.lite || c.calm, dur:2 }); });
    }
  } }); });

// ───────── 검은 수염 ─────────
var BK = { k: '#14121c', h: '#3a2a24', hl: '#6a4c38', s: '#2a2634', o: '#ff8a3a', y: '#ffe08a', g: '#5a5666', w: '#fff4d8' };
function ship(g, t, torn) { var i; g.fillStyle = BK.k; g.beginPath(); g.moveTo(-52, -12); g.lineTo(-46, 13); g.quadraticCurveTo(0, 22, 42, 12); g.lineTo(60, -13); g.lineTo(38, -7); g.lineTo(-34, -7); g.lineTo(-38, -20); g.lineTo(-54, -20); g.closePath(); g.fill(); g.fillStyle = BK.h; g.beginPath(); g.moveTo(-49, -10); g.lineTo(-44, 11); g.quadraticCurveTo(0, 19, 40, 10); g.lineTo(54, -9); g.lineTo(37, -5); g.lineTo(-36, -5); g.lineTo(-40, -17); g.lineTo(-51, -17); g.closePath(); g.fill(); g.fillStyle = BK.hl; g.fillRect(-45, -2.4, 90, 1.3); g.fillRect(-42, 6.6, 82, 1.2); for (i = 0; i < 5; i++) { box(g, BK.k, -34 + i * 15, -0.6, 7.6, 6.2); ball(g, BK.y, -30.2 + i * 15, 2.6, 1.3); } [[-24, 48], [4, 58], [30, 44]].forEach(function (m, j) { box(g, BK.k, m[0] - 1.3, -m[1], 2.6, m[1] - 5); [0, 1].forEach(function (r) { var y0 = -m[1] + 5 + r * (m[1] * 0.42), h = m[1] * 0.37, w = 11 + r * 3, b = 4 + 2 * sin(t * 3 + j); g.fillStyle = BK.k; g.beginPath(); g.moveTo(m[0] - w, y0); g.lineTo(m[0] + w, y0); g.quadraticCurveTo(m[0] + w + b, y0 + h * 0.5, m[0] + w, y0 + h); if (torn) { g.lineTo(m[0] + w * 0.5, y0 + h - 5); g.lineTo(m[0] + w * 0.2, y0 + h + 1); g.lineTo(m[0] - w * 0.3, y0 + h - 6); } g.lineTo(m[0] - w, y0 + h); g.quadraticCurveTo(m[0] - w + b, y0 + h * 0.5, m[0] - w, y0); g.closePath(); g.fill(); g.fillStyle = BK.g; g.fillRect(m[0] - w, y0 - 0.8, w * 2, 1.5); g.globalAlpha *= 0.4; g.fillRect(m[0] - w + 2 + b * 0.5, y0 + 2, 2, h - 5); g.globalAlpha /= 0.4; }); }); }
X.kind('q4bk_smoke', { L: 0, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = env(el, p.dur, 0.35, 0.7), i, t = V.calmN ? 0 : el, u = out(el * 1.8); for (i = 0; i < 26; i++) { var z = i * 2.4 + t * 0.2, r = 50 * Math.sqrt((i + 0.5) / 26) * u; g.globalAlpha = a * 0.36; ball(g, i % 3 ? BK.s : BK.g, x + cos(z) * r, y + 2 + sin(z) * r * 0.66 - 3 * sin(t * 2 + i), 16 + 6 * hs(i, 3), 11 + 4 * hs(i, 5)); } g.globalAlpha = 1; } });
// 수염 끝에서 타들어 가는 심지들
X.kind('q4bk_fuse', { L: 1, draw: function (g, p, f, time, V) { var q = F(V, p), el = f * p.dur, a = env(el, p.dur, 0.1, 0.25), t = V.calmN ? 0 : el, i; for (i = 0; i < 5; i++) { var o = i - 2, k = 1 - 0.5 * u01(el / p.dur), P = [[q[0] + o * 2, q[1] - 2], [q[0] + o * 4.6, q[1] + 6 * k], [q[0] + o * 6 + 2 * sin(t * 5 + i), q[1] + 13 * k]]; g.globalAlpha = a; g.fillStyle = BK.k; band(g, P, function (v) { return 2.7 - 1.2 * v; }); ball(g, BK.o, P[2][0], P[2][1], 3 + sin(t * 30 + i)); ball(g, BK.y, P[2][0], P[2][1], 1.6); for (var j = 0; j < 4; j++) { var v2 = (t * 0.9 + j / 4 + i * 0.13) % 1; g.globalAlpha = a * 0.55 * (1 - v2); ball(g, BK.g, P[2][0] + o * 5 * v2, P[2][1] - 34 * v2, 3 + 8 * v2, 3 + 6 * v2); } } g.globalAlpha = 1; } });
X.kind('q4bk_ship', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, n = p.at.length, i, k = n > 1 && el > (p.at[0] + p.at[1]) / 2 ? 1 : 0, s = k ? -1 : 1, T = p.at[k], b = el - T, X0, Y0 = y - (k ? -28 : 45), al = env(el, p.dur, 0.35, 0.45); if (n > 1) { var mid = (p.at[0] + p.at[1]) / 2; X0 = k ? 78 - 78 * u01((el - mid) / (T - mid)) - 60 * max(0, b) : -130 + 130 * u01(el / T) + 60 * max(0, b); al *= 1 - 0.85 * (1 - u01(Math.abs(el - mid) * 6)); } else X0 = -120 + 120 * X.ease(u01(el / T)) + 55 * max(0, b); X0 += x; var bob = V.calmN ? 0 : 2 * sin(el * 4); at(g, X0, Y0 + bob, 0.03 * sin(el * 3) - (b > 0 && b < 0.25 ? 0.05 : 0), [s, 1], function () { g.globalAlpha = al * 0.95; ship(g, el, n > 1); }); for (i = 0; i < 9; i++) { g.globalAlpha = al * 0.55; ball(g, BK.g, X0 - 52 + i * 13 + 4 * sin(el * 2 + i), Y0 + 17 + 3 * sin(el * 3 + i), 13, 8); } if (b > -0.02 && b < 0.42) for (i = 0; i < 5; i++) { var bb = b - i * 0.03; if (bb < 0) continue; var gx = X0 + s * (-30 + i * 15), gy = Y0 + 3, dn = k ? -1 : 1, tx = x - 32 + i * 16, ty = y + (i % 2 ? 7 : -7), u = u01(bb / 0.16); g.globalAlpha = 1 - u01(bb * 4); ball(g, BK.o, gx, gy + dn * 6, 9); ball(g, BK.y, gx, gy + dn * 6, 5.4); g.globalAlpha = 1; if (u < 1) { ball(g, BK.k, gx + (tx - gx) * u, gy + (ty - gy) * u, 3.8); ball(g, BK.g, gx + (tx - gx) * u - 1, gy + (ty - gy) * u - 1, 1.3); } else { var w = u01((bb - 0.16) * 4); g.globalAlpha = 1 - w; ball(g, BK.o, tx, ty, 5 + 12 * w); ball(g, BK.y, tx, ty, 3 + 7 * w); ball(g, BK.w, tx, ty, 4 * (1 - w)); } } g.globalAlpha = 1; } });
// 둘째 마당 다시 그리기: 검은 수염의 타격과 여운. 대포알이 떨어진 자리마다 둥근 구덩이가 파여 검은 연기가 오르고, 맞은 적에게서 불티가 튄다. 끝에는 찢긴 돛 조각이 내려앉는다
X.kind('q4bk_hit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var B = K.G, el = f * p.dur, cool = u01((el - 0.5) / (p.dur - 0.5)), a = 1 - cool * cool, low = V.calmN || V.lite || V.fxK < 1, i, q;
  (p.pts || []).forEach(function (b, k) { var d = el - k * 0.03, h = u01(d / 0.45); if (d <= 0) return;
    g.save(); g.globalAlpha = a; g.fillStyle = BK.k; g.beginPath(); g.ellipse(b[0], b[1] + 6, 9.4, 4.8, 0, 0, 7); g.fill(); g.fillStyle = BK.h; g.beginPath(); g.ellipse(b[0], b[1] + 6.6, 7.4, 3.4, 0, 0, 7); g.fill(); g.fillStyle = BK.k; g.beginPath(); g.ellipse(b[0], b[1] + 7.2, 5, 2.2, 0, 0, 7); g.fill(); g.restore();      // 대포알이 판 구덩이
    if (cool < 0.6) B.glow(g, b[0], b[1] + 6, 6, BK.o, (1 - cool / 0.6) * 0.6, 0.5);
    if (h < 1 && !V.calmN) { B.fire(g, b[0], b[1] + 5, 7, 16 * (1 - h * h) + 3, time, k + 2, 1 - h * h); B.ring(g, b[0], b[1] + 5, 4 + 13 * out(h), BK.o, (1 - h) * 0.85, { w: 2, sq: 0.5 }); if (!low) B.debris(g, b[0], b[1] + 4, h, k + 4, BK.hl, { n: 4, r: 16, h: 14, s: 2, dark: BK.k }); }
    q = u01((d - 0.2) / 1.4); if (q > 0 && q < 1 && !V.calmN) B.puff(g, b[0], b[1] - 2, q, k * 3 + 1, BK.s, 0.5, { n: 3, r: 9, s: 7, rise: 26 }); });      // 구덩이에서 오르는 검은 연기
  q = u01(el / 0.5); B.ring(g, x, y + 5, 10 + 50 * out(q), BK.o, (1 - q) * 0.85, { w: 3.4 * (1 - q) + 0.8, sq: 0.5 });
  if (p.fin && !V.calmN) { q = u01((el - 0.2) / (p.dur - 0.2)); if (q > 0) B.drift(g, x, y + 8, 100, 70, time * 0.6, 7, [BK.k, BK.s, BK.g], low ? 5 : 11, Math.min(1, (1 - q) * 1.8), { s: 3.4, fall: 0.4, sway: 8 }); }      // 찢긴 돛 조각
} });
both(function (big) { K.reg('blackbeard', big, { motion: big ? '검은 배가 크게 돌아 두 번 쏘기' : '연기 속에서 검은 배 불러 일제 사격',
  cast: function (c) { open(c).castPose(BK.o).sfx('fire').dim(c.Z + 0.4); c.fx('q4bk_fuse', on({ id: c.u.id, x: c.ux, y: c.uy }, { dur: c.Z + 0.3 })); c.fx('q4bk_smoke', { x: c.ux, y: c.uy, dur: c.Z + 1.1 }); c.at(0.25, function () { c.sfx('water'); c.fx('q4bk_ship', { x: c.ux, y: c.uy, at: c.T.slice(1).map(function (t) { return t - 0.41; }), dur: c.Z + 0.75 }); }); },
  beat: function (c, i, L) { if (!i) { c.boom('dark').shake(0.12); K.G.buzz(c, 16); return; } K.G.buzz(c, L ? [80, 40, 150] : 26); c.fx('q4bk_hit', { x: c.cx, y: c.cy, pts: q4pts(c), fin: L, dur: L ? 2.6 : 1.8 }); if (L) c.flash(BK.o, 0.04); c.boom('boom').shake(0.42).stop(0.06); c.sfx('quakeHit'); chips(c, [BK.o, BK.y, BK.g], 6); if (L) c.fx('stain', { x: c.ux, y: c.uy + 0.3, r: 42, c: BK.k, c2: BK.o, dur: 1.8 }); } }); });
})();
