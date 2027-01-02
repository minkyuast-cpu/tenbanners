// 필살기 대개편 (sk2) 5번 몫 둘째 묶음. 설계는 docs/sk2/design-5.json, 만드는 법은 docs/sk2/BUILD.md
//   이제마(북돋움) · 전우치(속임수: 적과 자리 바꾸기) · 토도(속임수: 손뼉으로 적과 아군 바꾸기) · 판다(변신) · 노바라(표식) · 이누마키(시간: 멈춤)
//   · 메구미(수호수: 그림자 늑대 · 두꺼비) · 죠고(진: 용암 밭) · 마히토(군단: 회색 꼭두각시) · 유타(반격: 검은 두 팔) · 카모(한 방) · 쇼코(살림: 꿰매기) · 간달(휩쓸기)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function D(m, b, o) { var e = { t: 'dmg', m: m, b: b || 0 }; if (o) for (var k in o) e[k] = o[k]; return e; }
var MAG = { type: 'magic' };
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
// 두 유닛의 자리를 맞바꾼다 (엔진의 wSwap 과 같은 손. 보스와 큰 몸은 바꾸지 않는다)
function swap(sim, a, b) {
  if (!a || !b || a.dead || b.dead || a.big || b.big || b.role === 'boss') return false;
  var ax = a.x, ay = a.y, bx = b.x, by = b.y;
  sim.unplace(a); sim.unplace(b); a.x = bx; a.y = by; b.x = ax; b.y = ay; sim.place(a); sim.place(b); a._stT = b._stT = sim.t;
  sim.emit({ t: 'blink', id: a.id, x: bx, y: by, from: [ax, ay], to: [bx, by] }); sim.emit({ t: 'blink', id: b.id, x: ax, y: ay, from: [bx, by], to: [ax, ay] });
  return true;
}
function byFar(u) { return function (a, b) { return dist(b, u) - dist(a, u) || (a.id < b.id ? -1 : 1); }; }
// 전우치: 부적을 붙인 뒤 가장 먼 적과 펑 하고 자리를 바꾼다 (한 번)
K.state('jwc_swap', { every: 0.05, tick: function (sim, u, st) {
  if (st.n) return; st.n = 1;
  var L = K.near(sim, u, st.e.r || 6, u, true).filter(function (v) { return !v.big && v.role !== 'boss'; }).sort(byFar(u));
  if (L[0] && swap(sim, u, L[0])) sim.emit({ t: 'sk2Swap', id: u.id, pid: L[0].id, from: [L[0].x, L[0].y], to: [u.x, u.y] });
  K.off(sim, u, 'jwc_swap');
} });
// 토도: 손뼉 한 번에 둘레 2칸의 적 하나와 가까운 아군 하나의 자리가 바뀐다 (아군이 없으면 토도와 바뀐다)
K.state('todo_clap', { every: 0.05, tick: function (sim, u, st) {
  if (st.n) return; st.n = 1;
  var foes = K.near(sim, u, 2, u, true).filter(function (v) { return !v.big && v.role !== 'boss'; }).sort(function (a, b) { return dist(a, u) - dist(b, u) || (a.id < b.id ? -1 : 1); });
  var f = foes[sim.rand() < 0.5 || foes.length < 2 ? 0 : 1]; if (!f) { K.off(sim, u, 'todo_clap'); return; }
  var pals = K.near(sim, f, 3, u, false).filter(function (v) { return v !== u && !v.big && v.role !== 'summon'; }).sort(function (a, b) { return dist(a, f) - dist(b, f) || (a.id < b.id ? -1 : 1); });
  if (swap(sim, pals[0] || u, f)) sim.emit({ t: 'sk2Swap', id: u.id, pid: f.id, from: [f.x, f.y], to: [(pals[0] || u).x, (pals[0] || u).y] });
  K.off(sim, u, 'todo_clap');
} });

// ───────── 이제마: 네 빛깔 체질 깃발 ─────────
K.hero('leejema', { arch: 'hymn', c: ['#e8b84a', '#2a1e10', '#fff4d0'],
  base: { name: '사상체질', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.6, 1.2],
    eff: [{ t: 'heal', m: 0.55 }, { t: 'heal', m: 0.55, b: 1 }, { t: 'wFour', p: 20, dur: 12, b: 1 }],
    desc: '맥을 짚듯 손끝을 모으고 붉은 · 푸른 · 노란 · 흰 깃발 넷을 둘레에 꽂는다. 깃발 빛이 아군마다 다른 빛깔로 이어져 두 번 채운다. 체질(병과)에 맞춰 공격 · 방어 · 빠르기 · 회복 가운데 하나 +20% (12초).' },
  aw: { name: '동의수세보원', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 0.9, 1.3, 1.7],
    eff: [{ t: 'heal', m: 0.375 }, { t: 'cleanse' }, { t: 'heal', m: 0.375, b: 1 }, { t: 'heal', m: 0.375, b: 2 }, { t: 'heal', m: 0.375, b: 3 }, { t: 'wFour', p: 30, dur: 14, b: 3 }],
    desc: '깃발 넷 가운데에 약 보따리가 열리고, 깃발이 크게 펄럭이며 빛줄기가 네 번 아군에게 간다. 모두 크게 채우고 상태 이상을 푼다. 체질에 맞춰 하나 +30% (14초).' } });

// ───────── 전우치: 부적 비와 자리 바꾸기 ─────────
K.hero('jeonwoochi', { arch: 'trick', swapFx: 'jw_puff', c: ['#ffd84a', '#3a2a10', '#fff8d0'],
  base: { name: '부적 비', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'holy', ic: 'gust', beats: [0.5, 1.0], wx: [{ k: 'sour', v: 15 }],
    eff: [D(1.0, 0, MAG), { t: 'status', s: 'slow', dur: 8 }, D(1.5, 1, MAG), { t: 'wState', s: 'jwc_swap', dur: 0.3, r: 6, to: 'self', b: 0 }],
    desc: '부채를 펴면 노란 부적이 2칸 반경에 비처럼 내려 붙어 둔화시키고 100%. 손가락을 튕기면 가장 먼 적과 펑 하고 자리가 바뀌고, 붙은 부적이 한꺼번에 터져 150%.' },
  aw: { name: '전우치전', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'holy', ic: 'gust', beats: [0.4, 0.75, 1.1], wx: [{ k: 'sour', v: 15 }],
    eff: [D(0.75, 0, MAG), { t: 'status', s: 'slow', dur: 10 }, D(0.75, 1, MAG), D(1.95, 2, MAG), { t: 'buff', s: 'atk', p: -20, dur: 8, b: 2 }, { t: 'wState', s: 'jwc_swap', dur: 0.3, r: 6, to: 'self', b: 1 }],
    desc: '구름을 타고 떠올라 부적을 두 번 뿌려 150%, 가장 먼 적과 자리를 바꾼 뒤 한꺼번에 터뜨려 195%. 터진 적은 잠깐 짚 허수아비로 보이고 공격 −20% (8초).' } });

// ───────── 토도: 짝! 자리가 바뀌고 주먹이 꽂힌다 ─────────
K.hero('todo', { arch: 'trick', swapFx: 'td_cross', c: ['#4a8ae8', '#101a30', '#e0ecff'],
  base: { name: '짝', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.35, 0.75],
    eff: [D(1.097, 0), { t: 'wState', s: 'todo_clap', dur: 0.3, to: 'self', b: 0 }, D(1.341, 1), { t: 'wState', s: 'todo_clap', dur: 0.3, to: 'self', b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '두 손을 크게 벌렸다가 짝! 둘레 적 하나와 가까운 아군의 자리가 번쩍 바뀌고, 두리번거리는 틈에 주먹을 꽂는다. 한 번 더 짝! 둘레 2칸 적에게 모두 230%, 한 칸 밀어낸다. 친구는 믿는 겁니다!' },
  aw: { name: '두 번 짝', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3, 0.55, 0.8, 1.15],
    eff: [D(0.86, 0), D(0.86, 1), D(0.86, 2), D(0.95, 3), { t: 'wState', s: 'todo_clap', dur: 0.2, to: 'self', b: 0 }, { t: 'wState', s: 'todo_clap', dur: 0.2, to: 'self', b: 1 }, { t: 'wState', s: 'todo_clap', dur: 0.2, to: 'self', b: 2 }, { t: 'knock', n: 2, b: 3 }, { t: 'status', s: 'slow', dur: 6, b: 3 }],
    desc: '손뼉이 빨라지며 자리가 세 번 뒤섞이고, 마지막 손뼉 뒤에 검은 불꽃이 튀는 주먹이 내리꽂힙니다. 둘레 2칸 적에게 모두 320%, 두 칸 밀어내고 6초 동안 느리게 합니다.' } });

// ───────── 판다: 고릴라 몸으로 바뀌고 평타가 땅 두드리기가 된다 ─────────
K.hero('panda', { arch: 'form', c: ['#f0f0f0', '#1a1a1a', '#ffffff'],
  base: { name: '고릴라 모드', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.35, 0.7],
    eff: [D(1.15, 0), D(1.41, 1), { t: 'knock', n: 1, b: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self', b: 1 }, { t: 'wForm', dur: 10, r: 1, k: 'pd_form', hit: [D(0.15, 0)], to: 'self', b: 1 }],
    desc: '가슴을 두 번 두드리면 몸이 부풀어 고릴라 팔이 된다. 땅을 북처럼 두 차례 두드려 둘레 2칸에 모두 195%, 한 칸 밀어낸다 말입니다. 10초 동안 평타가 둘레 1칸을 치는 땅 두드리기가 되고 공격 +25%.' },
  aw: { name: '북 치기', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.3, 0.55, 0.8, 1.05, 1.45],
    eff: [D(0.62, 0), D(0.62, 1), D(0.62, 2), D(0.62, 3), D(1.3, 4), { t: 'knock', n: 2, b: 4 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self', b: 4 }, { t: 'wForm', dur: 12, r: 1, k: 'pd_form', hit: [D(0.18, 0)], to: 'self', b: 4 }],
    desc: '고릴라 몸이 더 커지고 땅이 큰북처럼 네 번 울린 뒤 두 주먹으로 내리친다 말입니다. 둘레 2칸에 모두 285%, 두 칸 밀어낸다. 12초 동안 평타가 땅 두드리기가 되고 공격 +35%.' } });

// ───────── 노바라: 못 셋을 박고 짚 인형을 내리친다 ─────────
K.hero('nobara', { arch: 'mark', c: ['#e85a8a', '#2a0a18', '#ffe0ec'],
  base: { name: '공명', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.3, 0.44, 0.58, 1.12],
    eff: [D(0.613, 0), D(0.613, 1), D(0.613, 2), D(1.84, 3), { t: 'gauge', v: -70, b: 3 }, { t: 'status', s: 'slow', dur: 8, b: 3 }],
    desc: '못 셋을 망치로 쳐 날려 6칸 안의 적 하나에 차례로 박는다. 짚 인형을 꺼내 그 못을 내리치면 박힌 못이 한꺼번에 울린다. 모두 320%, 게이지 70 깎기, 8초 둔화. 멀리 있어도 아프다.' },
  aw: { name: '검은 공명', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.3, 0.42, 0.54, 1.05, 1.45],
    eff: [D(0.646, 0), D(0.646, 1), D(0.646, 2), D(1.2, 3), D(1.383, 4), { t: 'gauge', v: -90, b: 4 }, { t: 'status', s: 'slow', dur: 10, b: 4 }, { t: 'knock', n: 2, b: 4 }],
    desc: '못이 박힌 자리마다 검은 번개가 튀고, 짚 인형을 망치로 두 번 내리친다. 모두 400%, 게이지 90 깎기, 10초 둔화. 두 번째에 적이 두 칸 날아간다.' } });

// ───────── 이누마키: 「멈춰」 한마디에 적 넷이 굳는다 ─────────
K.hero('inumaki', { arch: 'time', c: ['#c8d0e0', '#2a2e3a', '#ffffff'],
  base: { name: '움직이지 마', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'volley', beats: [0.35, 0.75, 1.15],
    eff: [D(0.5, 0), { t: 'wHold', dur: 1.2, b: 0 }, D(0.5, 1), D(1.1, 2), { t: 'status', s: 'slow', dur: 6, b: 2 }, { t: 'knock', n: 1, b: 2 }],
    desc: '목깃을 내리고 확성기를 든다. 둥근 소리 고리가 적 넷에 닿아 1.2초 동안 회색으로 굳고, 그동안 소리가 세 번 울려 금이 간다. 모두 165%. 풀릴 때 6초 둔화, 한 칸 밀기.' },
  aw: { name: '터져라', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'volley', beats: [0.35, 0.8, 1.5],
    eff: [D(0.55, 0), { t: 'wHold', dur: 1.5, b: 0 }, D(0.55, 1), D(1.6, 2), { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'knock', n: 1, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }],
    desc: '굳은 적들 위로 확성기 소리가 두 번 더 퍼지고, 마지막 한마디에 굳은 껍질이 한꺼번에 깨진다. 적 넷 1.5초 멈춤, 모두 225%. 8초 둔화, 한 칸 밀기, 표식.' } });

// ───────── 메구미: 그림자 웅덩이에서 늑대가 솟는다 ─────────
K.pet('mg_wolf', { name: '그림자 늑대', size: 1.3, base: 'm_sword', sprite: 'sk2_mg_wolf', over: { mv: 4 }, c: ['#5a6aa8', '#0a0c18', '#e8f0ff'] });
K.pet('mg_toad', { name: '그림자 두꺼비', size: 1.5, base: 'm_archer', sprite: 'sk2_mg_toad', still: 1, idle: 1, hp: 1.2, c: ['#5a6aa8', '#0a0c18', '#e8f0ff'],
  pulse: { every: 2, r: 3, eff: [D(0.2, 0, MAG), { t: 'pull', n: 1 }], k: 'mg_tongue' } });
K.hero('megumi', { arch: 'beast', c: ['#5a6aa8', '#0a0c18', '#e8f0ff'],
  base: { name: '그림자 늑대', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', fall: { delay: 0.5 }, beats: [0.1],
    eff: [D(1.8, 0, MAG), { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }, { t: 'wPet', pet: 'mg_wolf', n: 1, dur: 8, at: 'aim', k: 0.6, ka: 1.0, kh: 1, kd: 1.1 }],
    desc: '두 손으로 짐승 머리 모양을 만들면 그림자가 6칸 안에 웅덩이를 만들고, 큰 검은 늑대가 솟아 둘레 2칸을 물어뜯는다. 마법 180%, 6초 둔화, 한 칸 밀기. 늑대는 8초 동안 남아 싸운다.' },
  aw: { name: '그림자 숲', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', fall: { delay: 0.5 }, beats: [0.1, 0.7],
    eff: [D(1.3, 0, MAG), D(1.34, 1, MAG), { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'wPet', pet: 'mg_wolf', n: 1, dur: 10, at: 'aim', k: 0.6, ka: 0.9, kh: 1, kd: 1.1 }, { t: 'wPet', pet: 'mg_toad', n: 1, dur: 6, at: 'aim', k: 0.6, kh: 1, b: 1 }],
    desc: '그림자 웅덩이가 넓어지고 늑대와 함께 큰 그림자 두꺼비가 떠오른다. 둘레 2칸에 마법 265%, 게이지 30 깎기, 두 칸 밀기, 8초 둔화. 늑대는 10초, 두꺼비는 6초 동안 혀로 적을 끌어당긴다.' } });

// ───────── 죠고: 발밑이 갈라져 용암 밭이 된다 ─────────
K.hero('jogo', { arch: 'field', c: ['#ff5a2a', '#2a0a04', '#ffd8a0'],
  base: { name: '끓는 땅', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.3, 0.6, 0.9],
    zone: { dur: 6, every: 2, to: 'foe', eff: [D(0.45, 0, MAG)] },
    eff: [D(0.35, 0, MAG), D(0.35, 1, MAG), D(0.5, 2, MAG), { t: 'knock', n: 1, b: 1 }, { t: 'knock', n: 1, b: 2 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 2 }],
    desc: '머리의 분화구에서 연기가 솟고, 발을 구르자 둘레 3칸이 갈라져 붉은 용암 밭이 된다. 틈에서 불길이 세 번 솟아 모두 마법 110%, 두 칸 밀기, 방어 −25% (8초). 용암 밭은 6초 동안 2초마다 45%.' },
  aw: { name: '별똥 떨어진 땅', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.5, 0.75, 1.0, 1.5],
    zone: { dur: 8, every: 2, to: 'foe', eff: [D(0.4, 0, MAG)] },
    eff: [D(0.32, 0, MAG), D(0.32, 1, MAG), D(0.32, 2, MAG), D(0.9, 3, MAG), { t: 'knock', n: 1, b: 1 }, { t: 'knock', n: 1, b: 3 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 3 }, { t: 'gauge', v: -30, b: 3 }],
    desc: '용암 밭 한가운데로 큰 별똥이 떨어져 꽂히고 밭이 더 넓게 끓는다. 둘레 3칸에 모두 마법 175%, 두 칸 밀기, 방어 −30% (10초), 게이지 30 깎기. 용암 밭은 8초 동안 2초마다 40%.' } });

// ───────── 마히토: 손으로 빚은 회색 꼭두각시들 ─────────
K.pet('mh_clay', { name: '회색 꼭두각시', size: 1.2, base: 'm_sword', sprite: 'sk2_mh_clay', rise: 'mh_rise', hp: 0.7, over: { mv: 2 }, c: ['#9a9a9a', '#2a2a2e', '#e8e8e8'] });
K.pet('mh_clay2', { name: '회색 꼭두각시', size: 1.3, base: 'm_sword', sprite: 'sk2_mh_clay', rise: 'mh_rise', hp: 0.7, over: { mv: 2 }, c: ['#9a9a9a', '#2a2a2e', '#e8e8e8'],
  end: { r: 1, eff: [{ t: 'status', s: 'slow', dur: 4 }], k: 'mh_pop' } });
K.hero('mahito', { arch: 'legion', c: ['#9aa8b8', '#1a1e2a', '#e8f0f8'],
  base: { name: '빚어 만든 것들', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain', beats: [0.5],
    eff: [D(1.8, 0, { type: 'magic', drain: 0.3 }), { t: 'status', s: 'slow', dur: 6 }, { t: 'wPet', pet: 'mh_clay', n: 3, dur: 12, k: 0.5, ka: 0.6, kh: 0.6, kd: 0.8 }],
    desc: '두 손을 맞대 반죽하듯 비비고 땅에 대면 회색 꼭두각시 셋이 흙처럼 부풀어 일어난다. 마히토는 직선 5칸을 손으로 훑고 지나가 마법 180%, 준 피해의 30% 회복, 6초 둔화. 꼭두각시는 12초 동안 비틀거리며 싸운다.' },
  aw: { name: '빚어진 무리', tg: 'dir', len: 5, dash: true, fx: 'dark', ic: 'drain', beats: [0.6],
    eff: [D(2.6, 0, { type: 'magic', drain: 0.4 }), { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -30 }, { t: 'wPet', pet: 'mh_clay2', n: 5, dur: 14, k: 0.5, ka: 0.45, kh: 0.6, kd: 0.8 }],
    desc: '꼭두각시 다섯이 일어나 줄지어 걷는다. 직선 5칸 마법 260%, 준 피해의 40% 회복, 8초 둔화, 게이지 30 깎기. 꼭두각시는 14초 동안 싸우고, 쓰러지면 터져 둘레를 느리게 한다.' } });

// ───────── 유타: 등 뒤의 검은 두 팔이 감싸고 후려친다 ─────────
K.hero('yuta', { arch: 'counter', c: ['#3a3a5a', '#08080e', '#e8e8ff'],
  base: { name: '지켜 줘', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.55, 1.05, 1.6],
    eff: [D(0.562, 0), D(0.562, 1), D(1.236, 2), { t: 'knock', n: 2, b: 2 }, { t: 'taunt', dur: 6, b: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self', b: 2 }],
    desc: '칼을 땅에 꽂으면 등 뒤에서 커다란 검은 두 팔이 솟아 둘레 2칸을 감싼다. 한 손씩 후려치고 두 손으로 내려찍어 모두 200%, 두 칸 밀기. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막 (10초).' },
  aw: { name: '다 모아서', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.5, 0.9, 1.3, 2.0],
    eff: [D(0.461, 0), D(0.461, 1), D(0.461, 2), D(1.842, 3), { t: 'knock', n: 2, b: 3 }, { t: 'taunt', dur: 7, b: 3 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self', b: 3 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 3 }],
    desc: '두 팔이 커지며 둘레의 힘을 끌어모아 세 번 할퀴고 한꺼번에 터뜨린다. 모두 260%, 두 칸 밀기. 7초 동안 나를 노리게 하고 보호막 (공격의 140%, 12초). 두 팔이 감싼 둘레 3칸 아군은 게이지 +25.' } });

// ───────── 카모: 손끝에 모은 피 한 점이 줄을 꿰뚫는다 ─────────
K.hero('kamo', { arch: 'snipe', c: ['#d81a2a', '#2a0408', '#ffc8c8'],
  base: { name: '천혈', tg: 'dir', len: 10, fx: 'arrow', ic: 'mark', beats: [0.4],
    eff: [D(2.4, 0), { t: 'wFF', m: 0.3, say: '피해!' }],
    desc: '두 손바닥을 맞대면 붉은 점 하나가 손끝에 모여 점점 커진다. 손을 펴는 순간 붉은 줄 하나가 직선 10칸을 꿰뚫어 줄에 선 적 모두에게 240%. 줄에 선 아군도 30% 다친다.' },
  aw: { name: '모은 피의 화살', tg: 'dir', len: 10, fx: 'arrow', ic: 'mark', beats: [0.6],
    eff: [D(3.0, 0), { t: 'status', s: 'mark', dur: 10, p: 20 }, { t: 'wFF', m: 0.3, say: '피해!' }],
    desc: '피가 화살 모양으로 굳고 모으는 동안 둘레에 붉은 방울이 떠오른다. 직선 10칸을 꿰뚫어 300%, 맞은 적에 붉은 표식 (10초 동안 피해 +20%). 줄에 선 아군도 30% 다친다.' } });

// ───────── 쇼코: 가장 다친 아군부터 상처를 꿰맨다 ─────────
K.hero('shoko', { arch: 'heal', c: ['#e8e8f0', '#2a2a34', '#ffffff'],
  base: { name: '반전술식', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.6, 1.4], wx: [{ k: 'busy', v: 3 }],
    eff: [{ t: 'heal', m: 0.7 }, { t: 'cleanse' }, { t: 'heal', m: 0.7, b: 1 }, { t: 'wMhp', p: 8, b: 1 }],
    desc: '흰 가운 소매를 걷는다. 가장 다친 아군 위에 금 간 하트가 떠오르고, 청진기를 댄 뒤 붕대로 감싼다. 다음으로 다친 아군에게도 차례로. 모두 마공의 140%만큼 고치고 상태 이상을 푼다. 그 싸움 동안 최대 체력 +8%. 고치는 3초 동안 움직이지 못한다.' },
  aw: { name: '밤샘 진료', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 1.1, 1.7], wx: [{ k: 'busy', v: 2 }],
    eff: [{ t: 'heal', m: 0.7 }, { t: 'cleanse' }, { t: 'heal', m: 0.6, b: 1 }, { t: 'heal', m: 0.6, b: 2 }, { t: 'wMhp', p: 12, b: 2 }, { t: 'buff', s: 'def', p: 15, dur: 12, b: 2 }],
    desc: '책상 등불이 켜지고 상처를 꿰매는 손이 빨라진다. 모두 마공의 190%만큼 세 번에 나눠 고치고 상태 이상을 푼다. 최대 체력 +12%, 방어 +15% (12초). 고치는 2초 동안 움직이지 못한다.' } });

// ───────── 간달: 깃발을 가운데 꽂고 칼로 두 바퀴 ─────────
K.hero('gandal', { arch: 'sweep', c: ['#e8e8e0', '#1a1e24', '#ffffff'],
  base: { name: '곤도르를 위하여', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.35, 0.8, 1.25],
    eff: [D(0.519, 0), D(0.519, 1), D(1.142, 2), { t: 'knock', n: 2, b: 2 }, { t: 'taunt', dur: 6, b: 2 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self', b: 2 }],
    desc: '흰 깃발을 땅에 꽂고 칼을 들어 둘레를 한 바퀴, 다시 한 바퀴 쓴다. 마지막에 칼끝을 꽂아 밀어낸다. 둘레 2칸 모두 200%, 두 칸 밀기. 6초 동안 나를 노리게 하고 공격의 100%만큼 보호막.' },
  aw: { name: '죽은 자들의 맹세', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.4, 0.8, 1.2, 1.7],
    eff: [D(0.428, 0), D(0.428, 1), D(0.428, 2), D(1.627, 3), { t: 'knock', n: 2, b: 3 }, { t: 'taunt', dur: 7, b: 3 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self', b: 3 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 3 }],
    desc: '깃발 둘레로 푸른 망령 병사들이 빙 둘러서서 함께 세 바퀴 휘두르고, 마지막에 큰 칼 하나가 둘레를 쓸어 낸다. 모두 260%, 두 칸 밀기. 7초 도발, 보호막 (공격의 140%). 둘레 3칸 아군 게이지 +25.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 그림자 늑대: 어깨가 높고 몸이 먹물처럼 흐른다. 두 눈만 희다
  A.add('sk2_mg_wolf', { g: 'pet', rim: '#5a6aa8', glow: function (g) { A.halo(g, 32, 44, 26, '#3a4a8a', 0.3); }, draw: function (g, pose, step) {
    var C = '#0e1020', C2 = '#1e2440', s = step === 1 ? -1.6 : step === 2 ? 1.6 : 0, atk = pose === 'atk';
    P(g, B([8, 60, 20, 56, 32, 55, 46, 56, 58, 60, 32, 63]), '#1a1e3a', 1, 0.3, 0);
    if (pose === 'die') { P(g, B([10, 60, 20, 52, 40, 50, 54, 56, 56, 60]), C, 1.6, 0.5); return; }
    g.translate(32, 60); g.scale(1.3, 1.3); g.translate(-32, -60);
    A.lean(g, pose, 0.14, function () {
      P(g, cap(18, 44, 16 + s, 58, 3), C, 1, 0.4); P(g, cap(24, 44, 25 - s, 58, 3), C, 1, 0.4); P(g, cap(40, 42, 39 - s, 58, 3), C, 1, 0.4); P(g, cap(46, 42, 48 + s, 58, 3), C, 1, 0.4);
      P(g, B([10, 40, 14, 30, 30, 26, 46, 24, 54, 30, 50, 46, 32, 48, 14, 48]), C, 2.4, 1);      // 몸통 (어깨가 높다)
      P(g, V([4, 36, 10, 34, 12, 42, 2, 46]), C2, 1, 0.5);      // 꼬리
      P(g, V(atk ? [46, 22, 64, 26, 62, 34, 48, 34] : [46, 20, 60, 22, 60, 30, 48, 32]), C, 2, 1);      // 머리와 주둥이
      P(g, V([48, 22, 50, 12, 54, 20]), C, 1, 0.6); P(g, V([53, 21, 56, 12, 58, 22]), C, 1, 0.6);      // 귀
      if (atk) { P(g, V([52, 30, 64, 30, 60, 35]), '#ffffff', 0, 0, 0); } dot(g, 54, 24, 1.6, '#ffffff');
      for (var i = 0; i < 4; i++) dot(g, 16 + i * 9, 49 + (i % 2) * 2 + s * 0.3, 1.6, C2);      // 흘러내리는 먹물 방울
    });
  } });
  // 그림자 두꺼비: 둥근 검은 몸과 흰빛 혀
  A.add('sk2_mg_toad', { g: 'pet', rim: '#5a6aa8', glow: function (g) { A.halo(g, 32, 46, 24, '#3a4a8a', 0.3); }, draw: function (g, pose, step) {
    var C = '#0e1020', C2 = '#242a4a', atk = pose === 'atk' || pose === 'cast';
    P(g, B([6, 60, 18, 56, 32, 55, 46, 56, 58, 60, 32, 63]), '#1a1e3a', 1, 0.3, 0);
    if (pose === 'die') { P(g, B([12, 60, 20, 54, 44, 54, 52, 60]), C, 1.4, 0.5); return; }
    g.translate(32, 60); g.scale(1.25, 1.25); g.translate(-32, -60);
    P(g, B([10, 58, 8, 44, 18, 32, 32, 28, 46, 32, 56, 44, 54, 58, 32, 60]), C, 2.4, 1);
    P(g, B([16, 46, 32, 40, 48, 46, 32, 56]), C2, 1, 0.4);
    dot(g, 22, 32, 4, C); dot(g, 42, 32, 4, C); dot(g, 22, 31, 1.8, '#ffffff'); dot(g, 42, 31, 1.8, '#ffffff');
    if (atk) { line(g, [40, 40, 62, 36], '#e8f0ff', 2.4); dot(g, 62, 36, 2.6, '#e8f0ff'); } else line(g, [24, 42, 40, 42], '#3a4470', 1);
  } });
  // 회색 꼭두각시: 팔다리가 조금씩 어긋난 진흙 사람. 얼굴은 매끈하다
  A.add('sk2_mh_clay', { g: 'pet', rim: '#9aa8b8', draw: function (g, pose, step) {
    var C = '#8a8a8e', C2 = '#5a5a60', C3 = '#b8b8bc', s = step === 1 ? -1.6 : step === 2 ? 1.6 : 0;
    P(g, B([14, 60, 22, 57, 32, 56, 42, 57, 50, 60, 32, 62]), '#4a4a50', 1, 0.3, 0);
    if (pose === 'die') { P(g, B([12, 60, 18, 53, 30, 50, 44, 53, 52, 60]), C2, 1.6, 0.5); dot(g, 24, 54, 2, C3); return; }
    A.lean(g, pose, 0.2, function () {
      P(g, cap(28, 42, 24 - s, 58, 3.2), C2, 1.2, 0.4); P(g, cap(36, 42, 40 + s, 57, 3.6), C2, 1.2, 0.4);
      P(g, B([22, 26, 30, 22, 40, 24, 44, 34, 40, 44, 26, 44, 22, 36]), C, 2.4, 0.9);
      P(g, cap(23, 28, 14, pose === 'atk' ? 30 : 40, 2.8), C, 1, 0.4); P(g, cap(42, 28, pose === 'atk' ? 56 : 48, pose === 'atk' ? 28 : 42, 3.4), C, 1, 0.4);      // 길이가 다른 두 팔
      P(g, B([26, 18, 27, 9, 33, 6, 39, 10, 39, 18, 32, 22]), C3, 2, 0.8);      // 매끈한 얼굴 (눈 코 입이 없다)
      line(g, [30, 30, 34, 36, 31, 41], C2, 0.9);      // 꿰맨 자국 하나
    });
  } });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame;
function kind(name, spec) { var d = spec.src = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function path(g, P, c, w, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function S(id, big) { return DS.SKILLS[DS.wiUlt(id, big)]; }
function last(id, big) { var B = S(id, big).beats; return B[B.length - 1]; }
function open(c, col, dur, sfx) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.dim(dur).castPose(col).sfx(sfx || 'magic'); }
function both(id, fn) { [false, true].forEach(function (big) { K.reg(id, big, fn(big)); }); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

// ── 이제마: 네 칸 큰 약장과 사람마다 다른 네 빛깔 (j4 다시 그림) ──
//   뒤에 집채만 한 약장이 서고, 박자마다 태양 · 태음 · 소양 · 소음 서랍이 하나씩 열려 약재와 빛이 솟는다 (lj_flags)
//   → 사람마다 제 체질의 서랍에서 빛의 실이 날아와 감싼다 (lj_line)
//   → 아군 발밑에 네 빛깔 태극이 천천히 돌고, 머리 위에는 저마다의 꽃이 핀다 (j4lj_wheel · j4lj_bloom, 이 영웅만의 여운)
var ljSilk = [['#8a1938','#f54142','#ff9882'],['#23378d','#3188fb','#8ae6ff'],['#ac5017','#ffb71c','#fff780'],['#62688e','#d4e9ff','#ffffff']];
// wi3의 fourOf와 같은 차례. 같은 병과는 박자가 바뀌어도 같은 실을 받는다.
function ljType(v) {
  var j = { inf:1, pike:1, mar:1, cav:2, fly:2, arc:2, cle:0, sha:0, mon:3, mag:3 }[v.cls];
  if (j == null) j = { m_sword:1, m_pike:1, m_lancer:2, m_archer:2, m_templar:3, m_sister:3 }[v.type];
  if (j != null) return j;
  var h = 0, s = String(v.type || v.id || '');
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h) % 4;
}
function j4ljLow(V) { return V.calmN || V.lite || V.fxK < 1; }
function j4ljSh(q, P, fill, w, edge, soft) { var F = K.F4; if (soft) F.curve(q, P); else F.path(q, P); q.lineJoin = 'round'; q.lineWidth = w || 3.4; q.strokeStyle = edge || '#1c120c'; q.stroke(); q.fillStyle = fill; q.fill(); }
function j4ljChest() { return K.F4.bake('j4lj_chest', 184, 130, 3, function (q) { var F = K.F4, i, j; j4ljSh(q, [[14, 116], [30, 116], [28, 128], [16, 128]], '#4a2210', 3); j4ljSh(q, [[154, 116], [170, 116], [168, 128], [156, 128]], '#4a2210', 3); j4ljSh(q, [[6, 14], [178, 14], [178, 118], [6, 118]], F.lg(q, 0, 14, 0, 118, [0, '#b86c34', 0.5, '#8a4a22', 1, '#5a2a12']), 4.4); j4ljSh(q, [[0, 6], [184, 6], [180, 16], [4, 16]], F.lg(q, 0, 6, 0, 16, [0, '#e8a860', 1, '#9a5a2a']), 3.4); q.strokeStyle = '#ffd24a'; q.lineWidth = 2; q.strokeRect(10, 19, 164, 95); for (j = 0; j < 2; j++) for (i = 0; i < 8; i++) { var x = 14 + i * 19.6, y = [22, 103][j]; q.fillStyle = '#2a120a'; q.fillRect(x, y, 18, 10); q.fillStyle = '#c87c40'; q.fillRect(x + 1.4, y + 1.2, 15.2, 7.4); q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(x + 9, y + 5.4, 1.9, 0, TAU); q.fill(); } q.fillStyle = '#1a0a06'; for (j = 0; j < 2; j++) for (i = 0; i < 2; i++) q.fillRect(14 + i * 79, 35 + j * 34, 77, 31.6); }); }
function j4ljDrawer(k) { return K.F4.bake('j4lj_drawer' + k, 80, 34, 4, function (q) { var F = K.F4, c = ljSilk[k], T = ['태양', '태음', '소양', '소음'][k]; j4ljSh(q, [[2, 2], [78, 2], [78, 32], [2, 32]], F.lg(q, 0, 2, 0, 32, [0, '#f0b470', 0.5, '#c47a3c', 1, '#8a4a20']), 3.4); q.fillStyle = c[0]; q.fillRect(5, 5, 70, 24); q.fillStyle = F.lg(q, 0, 6, 0, 28, [0, c[2], 0.5, c[1], 1, c[1]]); q.fillRect(6.4, 6.4, 67.2, 21.2); q.fillStyle = '#fffaea'; q.fillRect(21, 8, 38, 17); q.strokeStyle = c[0]; q.lineWidth = 1.6; q.strokeRect(21, 8, 38, 17); q.font = '900 14px Pretendard, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillStyle = k === 3 ? '#3a4468' : c[0]; q.fillText(T, 40, 17); [13, 67].forEach(function (x) { q.strokeStyle = '#2a120a'; q.lineWidth = 5; q.beginPath(); q.arc(x, 15, 4, 0.2, PI - 0.2); q.stroke(); q.strokeStyle = '#ffd24a'; q.lineWidth = 2.6; q.stroke(); }); }); }
function j4ljHerb(k) { return K.F4.bake('j4lj_herb' + k, 40, 44, 4, function (q) { var F = K.F4, i, c = ljSilk[k]; q.lineCap = 'round'; q.strokeStyle = '#163a1c'; q.lineWidth = 4.4; q.beginPath(); q.moveTo(20, 42); q.quadraticCurveTo(18, 30, 20, 18); q.stroke(); q.strokeStyle = '#6ab84a'; q.lineWidth = 2.2; q.stroke(); [-1, 1].forEach(function (s) { j4ljSh(q, [[20, 34], [20 + s * 7, 25], [20 + s * 16, 26], [20 + s * 10, 34]], '#5ab04a', 2, '#163a1c', true); }); var n = [6, 5, 8, 6][k]; for (i = 0; i < n; i++) { q.save(); q.translate(20, 14); q.rotate(i * TAU / n); q.fillStyle = k === 3 ? '#5a6690' : c[0]; q.beginPath(); q.ellipse(7, 0, 6.6, [4.6, 5.4, 3, 4][k], 0, 0, TAU); q.fill(); q.fillStyle = i % 2 ? c[1] : c[2]; q.beginPath(); q.ellipse(7, 0, 5.2, [3.4, 4.2, 2, 2.9][k], 0, 0, TAU); q.fill(); q.restore(); } q.fillStyle = '#7a3a08'; q.beginPath(); q.arc(20, 14, 4, 0, TAU); q.fill(); q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(19.6, 13.6, 2.8, 0, TAU); q.fill(); }); }
function j4ljAt(a, j) { return [a.sx + [-32, 32, -32, 32][j], a.sy - [67, 67, 36, 36][j]]; }      // 서랍 자리 (그림점)
kind('lj_flags', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, t = p.t, al = Math.min(1, t / 0.12, (p.dur - t) / 0.6), a = p.a, k = V.calmN ? 1 : G.back(u01(t / 0.32)), s = 0.8, i, j, cx = a.sx, cy = a.sy, low = j4ljLow(V); if (a.cut || !(al > 0)) return; G.soft(g, cx, cy + 2, 88, '#120a06', 0.65 * al, 0.22); g.save(); g.translate(cx, cy); g.scale(1, k); F.put(g, j4ljChest(), 0, -65 * s, s, s, 0, al); g.restore(); if (k < 0.96) return;
  for (j = 0; j < 4; j++) { var bi = p.big ? j : j >> 1, age = t - p.B[bi], o = V.calmN ? (age > -0.1 ? 1 : 0) : age > -0.1 ? G.back(u01((age + 0.1) / 0.22)) : 0, b = j4ljAt(a, j), c = ljSilk[j], sh = V.calmN ? 0 : 1.5 * sin(t * 50) * u01(1 - Math.abs(age + 0.25) * 5); if (o > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.55 * al * Math.min(1, o); g.fillStyle = F.lg(g, 0, b[1] - 50, 0, b[1], [0, 'rgba(0,0,0,0)', 1, c[1]]); g.beginPath(); g.moveTo(b[0] - 26, b[1]); g.lineTo(b[0] - 36, b[1] - 46 * o); g.lineTo(b[0] + 36, b[1] - 46 * o); g.lineTo(b[0] + 26, b[1]); g.fill(); g.restore(); for (i = 0; i < (low ? 2 : 4); i++) F.put(g, j4ljHerb(j), b[0] + (i - (low ? 0.5 : 1.5)) * 14, b[1] - (j > 1 ? 5 + 5 * o : 9 + 9 * o) + 1.6 * sin((V.calmN ? 0 : time) * 3 + i + j), (j > 1 ? 0.42 : 0.6) * Math.min(1, o), (j > 1 ? 0.42 : 0.6) * o, 0.15 * (i - 1.5), al); }
    F.put(g, j4ljDrawer(j), b[0] + sh, b[1] + 7 * o, 0.79 * (1 + 0.1 * o), 0.79 * (1 + 0.14 * o), 0, al); if (age >= 0 && age < 0.5) { var h = age / 0.5; G.flare(g, b[0], b[1] - 8, 42 * (1 - h), c[2], 1 - h, 0.3); G.ring(g, b[0], b[1], 10 + 42 * out(h), c[1], 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.6 }); } if (o > 0 && !low) for (i = 0; i < 3; i++) { var q = (time * 0.7 + i / 3 + j * 0.2) % 1; G.glow(g, b[0] + sin(q * 6 + i * 2) * 20, b[1] - 16 - 46 * q, 6, c[2], al * sin(PI * q)); } } } });
kind('lj_line', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var v = V.vu && V.vu[p.tid], G = K.G, F = K.F4, i; if (p.a.cut || !v || v.gone || v.dying >= 0 || v.u.dead || v.u.veil) return; var c = ljSilk[p.j], x = v.x * 16 + 8, y = v.y * 16 + 6, el = f * p.dur, q = V.calmN ? 1 : out(u01(el / 0.24)), tail = u01((el - 0.2) / 0.32), al = 1 - u01((f - 0.7) / 0.3), h = u01((el - 0.18) / 0.5), P = [], n = 12; for (i = 0; i <= n; i++) { var u = tail + (q - tail) * i / n; P.push([p.sx + (x - p.sx) * u + 9 * sin(u * 7 + p.j * 2) * (1 - u), p.sy + (y - p.sy) * u - 46 * u * (1 - u)]); }
  if (q - tail > 0.02) { F.neon(g, function (gr) { gr.beginPath(); for (i = 0; i <= n; i++) gr.lineTo(P[i][0], P[i][1]); }, 2, c[1], al * 0.85, c[2]); F.put(g, j4ljHerb(p.j), P[n][0], P[n][1], 0.5, 0.5, el * 9, al * (1 - h)); G.glow(g, P[n][0], P[n][1], 12, c[1], 0.6 * al); }
  if (h > 0) { G.glow(g, x, y, 24, c[1], 0.5 * (1 - h)); G.ring(g, x, y + 10, 5 + 23 * out(h), c[2], 1 - h, { w: 3.6 * (1 - h) + 0.5, sq: 0.5 }); if (!j4ljLow(V)) for (i = 0; i < 3; i++) { var z = h * 5 + i * 2.09; G.glow(g, x + cos(z) * 14, y + 12 - 34 * h + sin(z) * 5, 7, c[2], 1 - h); } } } });
kind('j4lj_wheel', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 네 빛깔 태극
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.9), R = (p.big ? 54 : 44) * (V.calmN ? 1 : G.back(u01(el / 0.4))), i, e; if (!(a > 0) || p.a.cut) return; y += 7; G.glow(g, x, y, R * 1.5, '#fff0b8', 0.5 * a, 0.5); g.save(); g.translate(x, y); g.scale(1, 0.52); g.rotate(V.calmN ? 0.4 : el * 0.9); g.globalAlpha *= a * 0.86; g.fillStyle = '#2a182f'; g.beginPath(); g.arc(0, 0, R + 3.4, 0, TAU); g.fill(); g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(0, 0, R + 1.8, 0, TAU); g.fill(); for (i = 0; i < 4; i++) { g.save(); g.rotate(i * PI / 2); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(R * 0.42, -R * 0.46, R, 0); g.arc(0, 0, R, 0, PI / 2); g.quadraticCurveTo(R * 0.46, R * 0.42, 0, 0); g.closePath(); g.fillStyle = ljSilk[i][1]; g.fill(); g.restore(); } for (i = 0; i < 4; i++) { e = i * PI / 2 + 0.95; g.fillStyle = ljSilk[i][0]; g.beginPath(); g.arc(cos(e) * R * 0.66, sin(e) * R * 0.66, R * 0.12, 0, TAU); g.fill(); g.fillStyle = ljSilk[i][2]; g.beginPath(); g.arc(cos(e) * R * 0.66, sin(e) * R * 0.66, R * 0.08, 0, TAU); g.fill(); } g.restore(); } });
kind('j4lj_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V) { var v = V.vu && V.vu[p.tid]; if (p.a.cut || !v || v.gone || v.dying >= 0 || v.u.dead || v.u.veil) return; var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.6), k = V.calmN ? 1 : G.back(u01(el / 0.35)), c = ljSilk[p.j], x = v.x * 16 + 8, y = v.y * 16 - 21 + (V.calmN ? 0 : 1.8 * sin(time * 3 + p.j)), i; G.glow(g, x, y, 19, c[1], 0.7 * a); K.F4.put(g, j4ljHerb(p.j), x, y, 0.56 * k, 0.56 * k, V.calmN ? 0 : 0.12 * sin(time * 2 + p.j), a); if (!j4ljLow(V)) for (i = 0; i < 4; i++) { var q = (el * 0.5 + i / 4) % 1; g.save(); g.globalAlpha *= a * sin(PI * q); g.fillStyle = i % 2 ? c[1] : c[2]; g.translate(x + sin(q * 6 + i * 2) * 11, y + 32 * q); g.rotate(q * 7 + i); g.beginPath(); g.ellipse(0, 0, 2.8, 1.5, 0, 0, TAU); g.fill(); g.restore(); } } });
K.F4.mist('lj_flags', { at: function (p) { return p.dur - 1.9; }, H: 112, W: 150, c: function (p, x, y) { return [p.a.sx, p.a.sy + 6]; } });
both('leejema', function (big) { var B = S('leejema', big).beats, L = B[B.length - 1];
  return { motion: big ? '네 칸 약장을 차례로 열기' : '큰 약장에서 체질 약 꺼내기',
    cast: function (c) { var V = c.V, mid = (V.cam ? V.cam.x : 0) + (V.W / V.k || 192) / 2, x = c.ux * 16 + 8, lim = Math.max(0, (V.W / V.k || 192) / 2 - 76); open(c, '#e8b84a', L + 0.8, 'chant'); var a = c.lj = { cast: c.v && c.v.cast, at: -1, x: c.ux, y: c.uy, sx: Math.min(mid + lim, Math.max(mid - lim, x)), sy: c.uy * 16 - 17 }; c.flags = c.fx('lj_flags', { x: c.ux, y: c.uy, big: big, B: B, dur: L + 3.1, a: a }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.lj) { c.lj.cut = true; DS.ultMotion.cancelPose(c, c.lj); } },
    beat: function (c, i, fin) { var a = c.lj; if (!a || a.cut) return; if (c.flags) { a.at = c.flags.t; a.clean = big && !i; }
      c.hits(function (x, y, n, v) { if (v.dead || v.veil || v.role === 'shade' || v.side !== c.u.side) return; var j = ljType(v), o = j4ljAt(a, j); c.fx('lj_line', { x: x, y: y, tid: v.id, j: j, a: a, sx: o[0], sy: o[1] - 8, dur: 0.75 }); if (fin) c.fx('j4lj_bloom', { x: x, y: y, tid: v.id, j: j, a: a, d: 0.3, dur: 3.6 }); }, c.lite ? 4 : 8);
      c.sfx('heal').shake(0.1).light(c.ux, c.uy, 46, '#ffe8a0', 0.6, 0.4); K.G.buzz(c, fin ? [40, 30, 90] : 18); if (fin) { c.fx('j4lj_wheel', { x: c.ux, y: c.uy, big: big, a: a, dur: 4.1 }); c.sfx('magic').flash('#fff8dc', 0.05); } } };
});

// ── 전우치: 비처럼 붙은 노란 부적과 펑 하고 바뀌는 두 연기 ──
// 이어받은 바퀴 (새로 그림): 사람보다 큰 부채가 활짝 펴져 바람을 일으키고 (각성은 오색 구름을 탄다) → 누런 부적 떼가 회오리로 휘몰아쳐 적 둘레에 붙는다 → 손가락을 튕기면 펑 자리가 바뀌고, 하늘에서 집채만 한 부적이 내려와 박히며 둘레의 부적이 한꺼번에 푸른 불과 금빛 불로 터진다
var JW = { y: '#ffd040', yl: '#fff6c8', r: '#c8201a', k: '#2c120a', b: '#3ab8d8', bl: '#d8fbff' };
function jwTag(g, x, y, k, r, w, a, blue) {      // 부적 한 장: 먹빛 테, 누런 종이, 붉은 해와 굽이치는 물결 (읽히는 글자 아님). w 는 돌아 보이는 너비
  if (a <= 0 || k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k * Math.max(0.12, Math.abs(w)), k); g.globalAlpha *= a; g.fillStyle = JW.k; g.fillRect(-5.6, -11.2, 11.2, 22.4); g.fillStyle = w < 0 ? '#d8a020' : JW.y; g.fillRect(-4.6, -10.2, 9.2, 20.4); g.fillStyle = JW.yl; g.fillRect(-4.6, -10.2, 2, 20.4); var c = blue ? '#0c5a84' : JW.r; g.fillStyle = c; g.beginPath(); g.arc(0, -6.4, 2.1, 0, TAU); g.fill(); g.strokeStyle = c; g.lineWidth = 1.5; g.lineCap = 'round'; for (var i = 0; i < 3; i++) { g.beginPath(); for (var j = 0; j <= 6; j++) g.lineTo(-3.2 + j * 6.4 / 6, -0.6 + i * 3.6 + sin(j * 1.05 + i * 1.6)); g.stroke(); } g.restore(); }
function jwCloud(g, x, y, k, a) { if (k <= 0 || a <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(k, k); [['#2a7a94', 1.8, 0], ['#c8f4f0', 0, 0], ['#ffffff', -2, -2]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); [[-20, 2, 8], [-9, -4, 10], [4, -6, 11], [16, -1, 9], [25, 3, 6]].forEach(function (q) { var r = q[2] + c[1]; g.moveTo(q[0] + r, q[1] + c[2]); g.arc(q[0], q[1] + c[2], r, 0, TAU); }); g.fill(); }); g.strokeStyle = '#5ac0c8'; g.lineWidth = 1.5; g.beginPath(); g.arc(-9, -2, 4.6, 0.4, 4.6); g.moveTo(11, -3); g.arc(6, -4, 5, 0.2, 4.6); g.stroke(); g.restore(); }
kind('jw_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 부채: 살마다 주름 잡힌 종이. 펴지며 크게 휘둘러 바람 띠를 보낸다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, op = V.calmN ? 1 : G.back(u01(t / 0.2)), a = Math.min(1, t * 12) * u01((p.dur - t) / 0.16), i, N = 13, R = 62, sw = V.calmN ? 0 : -0.9 + 1.9 * G.io(u01((t - 0.16) / 0.2)), X = x + p.dir * 4, Y = y - 10; g.globalAlpha *= a; if (p.big) for (i = 0; i < 3; i++) jwCloud(g, x + (i - 1) * 21, y + 13 - 3 * (i % 2) + (V.calmN ? 0 : sin(time * 3 + i)), 0.85 * out(u01(t / 0.25)), 1); g.save(); g.translate(X, Y); g.scale(p.dir, 1); g.rotate(0.35 + sw * 0.55); function pt(u, r) { var an = -PI / 2 + (u - 0.5) * 2.5 * op; return [cos(an) * r, sin(an) * r]; } for (i = 0; i < N; i++) { var A = pt(i / N, R), C = pt((i + 1) / N, R), A0 = pt(i / N, R * 0.34), C0 = pt((i + 1) / N, R * 0.34); g.beginPath(); g.moveTo(A0[0], A0[1]); g.lineTo(A[0], A[1]); g.lineTo(C[0], C[1]); g.lineTo(C0[0], C0[1]); g.closePath(); g.strokeStyle = JW.k; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); } for (i = 0; i < N; i++) { var A1 = pt(i / N, R), C1 = pt((i + 1) / N, R), A2 = pt(i / N, R * 0.34), C2 = pt((i + 1) / N, R * 0.34), D1 = pt(i / N, R * 0.86), D2 = pt((i + 1) / N, R * 0.86); g.fillStyle = p.big ? (i % 2 ? '#2a98b0' : '#5ad0d0') : (i % 2 ? '#d8402c' : '#f87048'); g.beginPath(); g.moveTo(A2[0], A2[1]); g.lineTo(A1[0], A1[1]); g.lineTo(C1[0], C1[1]); g.lineTo(C2[0], C2[1]); g.fill(); g.fillStyle = i % 2 ? '#ffe8a0' : JW.y; g.beginPath(); g.moveTo(D1[0], D1[1]); g.lineTo(A1[0], A1[1]); g.lineTo(C1[0], C1[1]); g.lineTo(D2[0], D2[1]); g.fill(); } G.glow(g, 0, -R * 0.62, 15, JW.yl, 0.5); g.fillStyle = JW.yl; g.beginPath(); g.arc(0, -R * 0.6, 8.4 * op, 0, TAU); g.fill(); for (i = 0; i <= N; i += 1) B.rib(g, [[0, 0], pt(i / N, R * 0.4)], function () { return 1; }, [JW.k, '#a86a30', null], 1); g.fillStyle = JW.k; g.beginPath(); g.arc(0, 0, 4, 0, TAU); g.fill(); g.fillStyle = JW.y; g.beginPath(); g.arc(0, 0, 2.6, 0, TAU); g.fill(); g.restore(); if (!V.calmN && t > 0.14) for (i = 0; i < 5; i++) { var q = u01((t - 0.14 - i * 0.03) / 0.35); if (q <= 0 || q >= 1) continue; var hx = p.hx, hy = p.hy; B.rib(g, B.tr(function (u) { return [X + p.dir * 26 + (hx - X - p.dir * 26) * u, Y - 20 + (hy - Y + 20) * u + (i - 2) * 13 * (1 - u * 0.4) + 8 * sin(u * 8 + i)]; }, Math.max(0, q * 1.3 - 0.4), Math.min(1, q * 1.3), 16), function (z) { return 3.6 * sin(PI * z); }, ['#3a98a8', '#a8f0ec', '#ffffff'], 0.85 * (1 - q * 0.5), 1); }
} });
kind('jw_tags', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 부적 떼: 시전자 쪽에서 휘몰아쳐 와 겨눈 자리를 둥글게 둘러 돌다가, 끝에 한꺼번에 조여 들며 터진다
  var G = K.G, B = K.B5; if (!G || !B) return; var n = p.lean || V.lite ? 10 : 24, t = p.t, rip = t - p.fin, i, tm = V.calmN ? 0 : t, Y = y + 2; if (rip < 0) { if (!V.calmN && t > p.first * 0.5) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var an = i * 2.1 + tm * 6 + u * 3.4, r = 40 + 8 * i; return [x + cos(an) * r, Y - 4 - 11 * i + sin(an) * r * 0.48]; }, 0, 1, 16), function (z) { return 3 * B.drop(z); }, ['#b87a10', i === 1 && p.big ? JW.b : JW.y, '#ffffff'], 0.55 * u01((t - p.first * 0.5) * 4), 1); for (i = 0; i < n; i++) { var second = p.big && i % 2, t0 = second ? p.first : 0.08, t1 = (second ? p.next : p.first), d = hs(i, 3) * 0.1, q = V.calmN ? 1 : G.io(u01((t - t0 - d) / Math.max(0.05, t1 - t0 - 0.1))), an = i * 2.4 + tm * (3.2 - q * 1.2) + (1 - q) * 3, ly = i % 3, sq = rip > -0.16 && !V.calmN ? 1 + 0.35 * sin((rip + 0.16) / 0.16 * PI) : 1, r = (26 + 9 * ly) * q * sq + (1 - q) * 14, bx = p.sx + (x - p.sx) * q, by = p.sy + (Y - p.sy) * q - 30 * sin(q * PI), al = t < t0 + d ? 0 : Math.min(1, (t - t0 - d) * 10); jwTag(g, bx + cos(an) * r, by + sin(an) * r * 0.5 - 8 - ly * 11 * q, 0.92, 0.24 * sin(t * 6 + i), cos(t * 5 + i * 1.7) * (1 - q * 0.45) + 0.45 * q, al, second); } return; }
  if (V.calmN) return; for (i = 0; i < n; i++) { var b = u01((rip - 0.006 * i) / 0.42), a2 = i * 2.4 + p.fin * 2, r2 = (28 + 9 * (i % 3)) + 62 * out(b) * (0.5 + 0.6 * hs(i, 5)), X2 = x + cos(a2) * r2, Y2 = Y + sin(a2) * r2 * 0.5 - 8 - (i % 3) * 11 - 22 * sin(b * PI); if (b >= 1) continue; B.fire(g, X2, Y2 + 9, 13, 27 * (1 - b), time + i, i + 3, 1 - b, p.big && i % 2 ? ['#ffffff', JW.b, '#0c5a84'] : null, 3); jwTag(g, X2, Y2, 0.9 * (1 - b * 0.5), b * 7 + i, cos(b * 11 + i), 1 - b * 1.2, p.big && i % 2); }
} });
// 자리가 바뀌는 두 곳: 오색 연기가 펑 터지고, 둘 사이를 금빛 실 두 가닥이 엇갈려 지난다
kind('jw_puff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var ex = p.tx * 16 + 8, ey = p.ty * 16 + 8, i, s, a = 1 - f; for (s = 0; s < 2; s++) { var X = s ? ex : x, Y = (s ? ey : y) - 5; if (V.calmN) { G.ring(g, X, Y, 12, JW.y, a, { w: 2, sq: 1 }); continue; } B.rib(g, B.tr(function (u) { return [x + (ex - x) * u, y - 5 + (ey - y) * u - (s ? -1 : 1) * 30 * sin(u * PI)]; }, u01(f * 2.4 - 0.5), u01(f * 4), 20), function (z) { return 4.4 * sin(PI * z); }, ['#b87a10', s ? JW.b : JW.y, '#ffffff'], a, 1); G.puff(g, X, Y, f, 5 + s, s ? '#c8f4f0' : '#ffe8b0', 0.95, { n: V.lite ? 6 : 11, r: 30, s: 12, rise: 13 }); if (f < 0.35) G.flare(g, X, Y, 36 * (1 - f / 0.35), '#ffffff', 1, 0.4); for (i = 0; i < 5; i++) jwTag(g, X + cos(i * 1.26) * 34 * out(f), Y - 8 + sin(i * 1.26) * 26 * out(f) + 14 * f * f, 0.6, f * 9 + i, cos(f * 14 + i), a); }
} });
kind('jw_straw', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 짚 허수아비로 둔갑한 적: 펑 나타나 흔들거리다 짚으로 흩어진다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, k = V.calmN ? 1 : G.back(u01(t / 0.14)), a = u01((p.dur - t) / 0.25), sw = V.calmN ? 0 : 0.3 * sin(t * 15) * Math.exp(-t * 2.4), i; if (t < 0.3 && !V.calmN) G.puff(g, o[0], o[1] - 4, t / 0.3, 3, '#ffffff', 0.9, { n: 7, r: 24, s: 9, rise: 7 }); g.save(); g.globalAlpha *= a; g.translate(o[0], o[1] + 9); g.rotate(sw); g.scale(k * 1.35, k * 1.35); B.rib(g, [[0, 2], [0, -24]], function () { return 1.6; }, [JW.k, '#8a5428', '#c88a4c'], 1); B.rib(g, [[-14, -15], [0, -16], [14, -15]], function () { return 1.6; }, [JW.k, '#8a5428', '#c88a4c'], 1); for (i = 0; i < 7; i++) { var q = i - 3; B.rib(g, [[q * 0.9, -18], [q * 1.5, -9], [q * 2.3, -1]], function (z) { return 1.5 * (1 - 0.5 * z); }, [JW.k, i % 2 ? '#ffd870' : '#e0a440', null], 1); } for (i = -1; i <= 1; i += 2) for (var j = 0; j < 3; j++) B.rib(g, [[i * 11, -15], [i * 17, -18 + j * 3.4]], function (z) { return 1.1 * (1 - 0.5 * z); }, [JW.k, '#ffd870', null], 1); g.fillStyle = JW.r; g.fillRect(-5, -12.4, 10, 2.4); g.fillStyle = JW.k; g.beginPath(); g.arc(0, -23, 6.2, 0, TAU); g.fill(); g.fillStyle = '#ffe49a'; g.beginPath(); g.arc(0, -23, 5.1, 0, TAU); g.fill(); g.strokeStyle = JW.k; g.lineWidth = 1.1; g.beginPath(); [-2.2, 2.2].forEach(function (e) { g.moveTo(e - 1, -24.4); g.lineTo(e + 1, -22.6); g.moveTo(e + 1, -24.4); g.lineTo(e - 1, -22.6); }); g.moveTo(-1.6, -20.6); g.lineTo(1.6, -20.6); g.stroke(); g.fillStyle = JW.k; g.beginPath(); g.moveTo(-12, -25.6); g.lineTo(0, -35); g.lineTo(12, -25.6); g.quadraticCurveTo(0, -23, -12, -25.6); g.fill(); g.fillStyle = '#e8b048'; g.beginPath(); g.moveTo(-10, -26.4); g.lineTo(0, -33.6); g.lineTo(10, -26.4); g.quadraticCurveTo(0, -24.6, -10, -26.4); g.fill(); g.restore();
} });
both('jeonwoochi', function (big) { var Bt = S('jeonwoochi', big).beats, fin = Bt[Bt.length - 1];
  return { motion: big ? '구름 위에서 부적을 뿌리고 허수아비로' : '부적 비를 뿌리고 먼 적과 자리 바꾸기',
    cast: function (c) {
      open(c, '#ffd84a', fin + 0.8, 'wind');
      c.fx('jw_fan', { x: c.ux, y: c.uy, big: big, dir: c.dx < 0 ? -1 : 1, hx: c.cx * 16 + 8, hy: c.cy * 16 + 4, dur: Bt[Bt.length - 2] + 0.12 }); K.G.buzz(c, 14);
      c.fx('jw_tags', { x: c.cx, y: c.cy, lean: c.lite, big: big, first: Bt[0], next: Bt[1], fin: fin, sx: c.ux * 16 + 8, sy: c.uy * 16 - 14, dur: fin + 0.6 });
    },
    beat: function (c, i, L) {
      c.sfx(L ? 'boom' : 'swoosh').shake(L ? (big ? 0.46 : 0.38) : 0.16).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 24);
      if (!L) return; c.boom('slam').flash(JW.yl, 0.07).wash(JW.y, 0.06, 0.6);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ffd84a', '#c8281a', '#fff8d0'], 6, { spd: 60, up: 30, life: 0.4 }); }, 8);
      if (big) (c.ids || []).slice(0, 5).forEach(function (id) { var q = c.pos(id); if (q) c.fx('jw_straw', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.9 }); });
    } };
});

// ── 마지막 타 뒤에 서는 저마다의 세상 (솟는 틀은 sk2_5e.js 의 K.B5.rise, 면 하나는 K.B5.pg): 사람들 뒤에서 솟아 화면 절반에 머문다 ──
function im5(what, mul, lit) { return K.B5.pw(what, mul, 0, lit); }
kind('jw_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 전우치: 하늘에 커다란 두루마리 그림이 펼쳐지고, 그림 속 폭포와 구름이 밖으로 쏟아져 내린다 (각성은 그림 속 까치 떼가 날아 나온다)
  var G = K.G, B = K.B5; if (!G || !B || !B.pg) return; var t = p.t, tm = V.calmN ? 0 : t, a = Math.min(1, t * 8) * u01((p.dur - t) / 0.9), op = V.calmN ? 1 : out(u01((t - 0.15) / 0.5)), W = (p.big ? 92 : 82) * (0.08 + 0.92 * op), H = 37, cy = y - 94 + 2 * sin(tm * 1.6), i, s, q; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(0.72, 0.78); g.translate(-x, -y); G.glow(g, x, cy, 112, JW.y, 0.5); B.pg(g, [x - W, cy - H - 7, x + W, cy - H - 7, x + W, cy + H + 7, x - W, cy + H + 7], '#b8863a', 4, JW.k); for (i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#e8c068' : '#a8702a'; g.fillRect(x - W + i * W / 6, cy - H - 6, W / 6, 4); g.fillRect(x - W + i * W / 6, cy + H + 2, W / 6, 4); } g.save(); g.beginPath(); g.rect(x - W + 2, cy - H, 2 * W - 4, 2 * H); g.clip(); g.fillStyle = '#fbf0d0'; g.fillRect(x - 100, cy - H, 200, 2 * H); g.fillStyle = '#e8503a'; g.beginPath(); g.arc(x + 46, cy - 17, 11, 0, TAU); g.fill(); [[-62, 42, 34, '#7ab0a8', '#b8dccc'], [64, 46, 32, '#6aa0a8', '#b0d4d4'], [-32, 62, 32, '#3c8078', '#80bca8'], [34, 58, 30, '#3a7880', '#7cb4b4']].forEach(function (m) { var X = x + m[0], b = cy + H + 3; B.pg(g, [X - m[2], b, X - m[2] * 0.6, b - m[1] * 0.5, X - m[2] * 0.32, b - m[1] * 0.82, X, b - m[1], X + m[2] * 0.3, b - m[1] * 0.76, X + m[2] * 0.62, b - m[1] * 0.46, X + m[2], b], m[3], 1.8, '#1c3a3c'); B.pg(g, [X - m[2], b, X - m[2] * 0.6, b - m[1] * 0.5, X - m[2] * 0.32, b - m[1] * 0.82, X, b - m[1], X - m[2] * 0.1, b - m[1] * 0.4, X - m[2] * 0.3, b], m[4]); }); for (i = 0; i < 5; i++) { g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(x - 80 + i * 40 + 6 * sin(tm * 0.7 + i), cy + 4 + 8 * (i % 2), 18, 4.4, 0, 0, TAU); g.fill(); } g.restore();
  var fl = V.calmN ? 1 : G.io(u01((t - 0.55) / 0.4)); if (fl > 0) { for (i = -3; i <= 3; i++) B.rib(g, B.tr(function (u) { return [x + i * (4 + 5.5 * u) + 1.5 * sin(u * 15 - tm * 15 + i * 2), cy - 12 + (y - 8 - cy + 12) * u]; }, 0, fl, 20), function (z) { return 4.6 + 0.8 * sin(z * 20 - tm * 18 + i); }, ['#1c6a9a', i % 2 ? '#5ac0f0' : '#a8e8ff', i % 2 ? null : '#ffffff'], 1); if (fl >= 1) for (i = 0; i < 11; i++) { q = (tm * 0.55 + hs(i, 3)) % 1; var X = x + (i - 5) * 15 * (0.6 + 0.5 * q), Y = y - 8 - 13 * q * hs(i, 5); for (s = 0; s < 2; s++) { g.fillStyle = s ? (i % 3 ? '#ffffff' : '#d8f2ff') : '#5a98b8'; g.beginPath(); g.ellipse(X, Y, (10 + 8 * q) * (1 - 0.5 * q) + (s ? 0 : 1.6), (6 + 4 * q) * (1 - 0.5 * q) + (s ? 0 : 1.6), 0, 0, TAU); g.fill(); } } }
  for (s = -1; s <= 1; s += 2) { var rx = x + s * W; g.fillStyle = JW.k; g.fillRect(rx - 7, cy - H - 15, 14, 2 * H + 30); g.fillStyle = '#8a3a1c'; g.fillRect(rx - 5.4, cy - H - 13.4, 10.8, 2 * H + 26.8); g.fillStyle = '#d87a44'; g.fillRect(rx - 5.4, cy - H - 13.4, 3.6, 2 * H + 26.8); g.fillStyle = JW.y; g.fillRect(rx - 5.4, cy - H - 7, 10.8, 3); g.fillRect(rx - 5.4, cy + H + 4, 10.8, 3); for (i = -1; i <= 1; i += 2) { g.fillStyle = JW.k; g.beginPath(); g.arc(rx, cy + i * (H + 17), 5.6, 0, TAU); g.fill(); g.fillStyle = JW.y; g.beginPath(); g.arc(rx, cy + i * (H + 17), 4, 0, TAU); g.fill(); } for (i = -1; i <= 1; i++) B.rib(g, [[rx, cy + H + 21], [rx + i * 2, cy + H + 31], [rx + i * 3 + 2 * sin(tm * 2.5 + s), cy + H + 41]], function () { return 1.2; }, [JW.k, JW.r, null], 1); }
  if (p.big) for (i = 0; i < (V.lite ? 3 : 7); i++) { var s0 = V.calmN ? 0.5 : (t - 0.7 - 0.13 * i) / 2.2; if (s0 <= 0 || s0 >= 1) continue; var an = -2.9 + i * 0.44, d = 20 + 108 * out(s0), bx = x + cos(an) * d, by = cy + 6 + sin(an) * d * 0.55 + 7 * sin(s0 * 9 + i), fw = 9 * sin(t * 15 + i * 2), dr = cos(an) < 0 ? -1 : 1, z = 0.6 + 0.7 * out(s0); g.save(); g.globalAlpha *= Math.min(1, s0 * 8, (1 - s0) * 5); g.translate(bx, by); g.scale(dr * z, z); B.rib(g, [[-7, 1], [-18, 4], [-29, 5]], function (v) { return 2.6 * (1 - 0.6 * v); }, ['#06060c', '#20304c', null], 1); for (s = 0; s < 2; s++) B.rib(g, [[0, -1], [-5 - s * 5, -6 - fw * 0.6], [-11 - s * 9, -4 - fw * (1.4 - s * 0.4)]], function (v) { return 4.6 * sin(PI * (0.25 + 0.68 * v)); }, ['#06060c', s ? '#ffffff' : '#20304c', null], 1); B.rib(g, [[-8, 1], [0, 1], [8, -3]], function (v) { return 5 * sin(PI * (0.15 + 0.7 * v)); }, ['#06060c', '#ffffff', null], 1); g.fillStyle = '#06060c'; g.beginPath(); g.arc(9, -5, 4.6, 0, TAU); g.fill(); g.beginPath(); g.moveTo(12, -7); g.lineTo(19, -4); g.lineTo(12, -3); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(9.4, -6.6, 1.6, 1.6); g.restore(); } g.restore();
} });
kind('mh_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마히토: 누덕누덕 기운 천막의 인형극 무대. 헝겊 인형 넷이 무대 위에 서서 웃으며 저마다 깡충거린다
  var G = K.G, B = K.B5; if (!G || !B || !B.rise) return; B.rise(g, p, V, x, y - 17, 84, function (tm, g) { var i, s, pg = B.pg, C = ['#4a6a7c', '#6c8a9c', '#3a5468', '#7c7494', '#54708a', '#8aa4b0'], D = ['#e8584a', '#f0b83a', '#4ab87a', '#a86ae0']; pg(g, [-86, 2, -86, -104, 86, -104, 86, 2], '#101824', 4); G.glow(g, 0, -46, 84, MH.b, 0.6); for (i = 0; i < 9; i++) B.rib(g, B.tr(function (u) { return [-72 + i * 18 + 3 * sin(u * 7 + tm + i), -100 + 100 * u]; }, 0, 1, 8), function () { return 6; }, ['#16222e', i % 2 ? '#1c3042' : '#223a50', null], 0.9); for (i = 0; i < 4; i++) { var X = -48 + i * 32, sw = 2.5 * sin(tm * 3 + i * 1.7), hop = Math.abs(sin(tm * 3.2 + i * 0.9)), Y = -41 - 9 * hop; G.soft(g, X, -10, 15 - 4 * hop, '#06080c', 0.5, 0.3); g.save(); g.translate(X + sw, Y); g.rotate(sw * 0.03); for (s = -1; s <= 1; s += 2) { B.rib(g, [[0, 6], [s * 12, 8 - 10 * hop]], function () { return 2.6; }, ['#0c0a10', D[i], null], 1); B.rib(g, [[s * 2, 16], [s * 5, 30]], function () { return 2.8; }, ['#0c0a10', C[i], null], 1); } pg(g, [-7, 2, 7, 2, 8, 19, -8, 19], D[i], 2.4); g.fillStyle = '#0c0a10'; g.beginPath(); g.arc(0, -4, 9.6, 0, TAU); g.fill(); g.fillStyle = '#f4e0c0'; g.beginPath(); g.arc(0, -4, 8.2, 0, TAU); g.fill(); g.fillStyle = '#ff9a8a'; g.beginPath(); g.arc(-5.4, -1.4, 1.8, 0, TAU); g.arc(5.4, -1.4, 1.8, 0, TAU); g.fill(); for (s = -1; s <= 1; s += 2) { g.strokeStyle = '#2a2430'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.arc(s * 3.4, -3.8, 1.9, PI * 1.05, PI * 1.95); g.stroke(); } g.strokeStyle = '#2a2430'; g.lineWidth = 1.3; g.beginPath(); g.arc(0, -2.4, 3.6, 0.35, PI - 0.35); g.stroke(); pg(g, [-9.4, -9, 0, -23, 9.4, -9], D[(i + 2) % 4], 2.4); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, -23, 2.8, 0, TAU); g.fill(); g.restore(); } for (s = -1; s <= 1; s += 2) { for (i = 0; i < 5; i++) { var q = [s * 92, -108 + i * 22, s * (56 - 4 * Math.abs(i - 2) + 2 * sin(tm * 1.5 + i)), -108 + i * 22, s * (54 - 4 * Math.abs(i - 1.2) + 2 * sin(tm * 1.5 + i + 1)), -84 + i * 22, s * 92, -84 + i * 22]; pg(g, q, C[(i * 2 + (s > 0 ? 1 : 0)) % 6], 2.6); g.strokeStyle = '#e8f0f4'; g.lineWidth = 1.3; g.beginPath(); for (var j = 0; j < 4; j++) { var ex = s * (62 + j * 8); g.moveTo(ex - 2, -86.5 + i * 22); g.lineTo(ex + 2, -81.5 + i * 22); } g.stroke(); } } for (i = 0; i < 8; i++) { var a = -94 + i * 23.5; g.beginPath(); g.moveTo(a, -126); g.lineTo(a + 23.5, -126); g.lineTo(a + 23.5, -102); g.quadraticCurveTo(a + 11.7, -84 + 2 * sin(tm * 2 + i), a, -102); g.closePath(); g.strokeStyle = '#0c0a10'; g.lineWidth = 2.6; g.stroke(); g.fillStyle = C[(i * 5 + 1) % 6]; g.fill(); g.strokeStyle = '#e8f0f4'; g.lineWidth = 1.3; g.beginPath(); for (j = 0; j < 4; j++) { g.moveTo(a - 2.4, -123 + j * 6); g.lineTo(a + 2.4, -121 + j * 6); } g.stroke(); } pg(g, [-96, 3, -92, -11, 92, -11, 96, 3], '#8a5a34', 3); pg(g, [-92, -11, 92, -11, 92.6, -7.4, -92.6, -7.4], '#d09a60'); }); if (p.big && !V.calmN) for (var n = 0; n < (V.lite ? 5 : 9); n++) { var an = n / 9 * TAU + p.t * 1.3, al = Math.min(1, p.t * 2) * u01((p.dur - p.t) / 1), X = x + cos(an) * 88, Y = y - 96 + sin(an) * 27 - 7 * sin(p.t * 3 + n); B.rib(g, B.tr(function (u) { var b = an - (1 - u) * 0.62; return [x + cos(b) * 88, y - 96 + sin(b) * 27]; }, 0, 1, 10), function (z) { return 4.4 * z; }, MHC, 0.8 * al); B.fire(g, X, Y + 9, 15, 27, time + n * 0.3, n + 3, al, MHF, 4); }      // 각성: 지붕 위를 도는 넋 불
} });
kind('td_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 토도: 마주 선 두 손바닥 바위산. 손바닥 사이에서 번개가 튀고 구름이 걸렸다
  var G = K.G, B = K.B5; if (!G || !B || !B.rise) return; B.rise(g, p, V, x, y - 16, 86, function (tm, g) { var i, s, col = p.big ? TD.r : TD.b, l2 = p.big ? '#ffd0d4' : '#dff0ff', im = im5('palm', '#b8b4b0', '#2a2c38'), cl = 3 * sin(tm * 5); G.glow(g, 0, -78, 90, col, 0.7); for (s = -1; s <= 1; s += 2) { B.pg(g, [s * 16, 3, s * 24, -22, s * 40, -34, s * 62, -32, s * 82, -16, s * 98, 3], '#4c5262', 3.4); B.pg(g, [s * 16, 3, s * 24, -22, s * 40, -34, s * 46, -12, s * 40, 3], '#98a2b8'); g.save(); g.translate(s * (48 - cl), -22); g.scale(-s, 1); g.rotate(-0.1); if (im) { var h = 112, w = h * im.width / im.height; g.imageSmoothingEnabled = true; g.drawImage(im, -w / 2, -h, w, h); } g.restore(); for (i = 0; i < 4; i++) { g.fillStyle = '#14301c'; g.beginPath(); g.ellipse(s * (36 + i * 15), -24 + 5 * Math.abs(i - 1), 10, 6, 0, 0, TAU); g.fill(); g.fillStyle = i % 2 ? '#3c8a4a' : '#62b85a'; g.beginPath(); g.ellipse(s * (36 + i * 15), -25.4 + 5 * Math.abs(i - 1), 8.4, 4.4, 0, 0, TAU); g.fill(); } } var fk = Math.floor(tm * 14); if (!V.calmN) for (i = 0; i < 4; i++) B.rib(g, B.zig(-26, -60 - i * 17, 26, -56 - i * 17 + 8 * (hs(fk, i) - 0.5), fk * 3 + i, 9, 9), function (z) { return 2.8 * sin(PI * (0.15 + 0.7 * z)) + 0.4; }, [col, col, '#ffffff'], 0.6 + 0.4 * hs(fk, i + 5), 1); G.flare(g, 0, -84, 27 + 7 * sin(tm * 17), l2, 0.9, 0.4); for (i = 0; i < 6; i++) { var X = -86 + i * 34 + 6 * sin(tm * 0.8 + i), Y = -40 - 20 * (i % 3); if (Math.abs(X) < 24) continue; g.fillStyle = 'rgba(20,24,40,0.55)'; for (var k = 0; k < 2; k++) { if (k) g.fillStyle = '#f0f4ff'; g.beginPath(); g.ellipse(X - 9, Y, 9 + (k ? 0 : 1.6), 5 + (k ? 0 : 1.6), 0, 0, TAU); g.ellipse(X + 2, Y - 4, 10 + (k ? 0 : 1.6), 7 + (k ? 0 : 1.6), 0, 0, TAU); g.ellipse(X + 13, Y, 9 + (k ? 0 : 1.6), 5 + (k ? 0 : 1.6), 0, 0, TAU); g.fill(); } } }); if (p.big && !V.calmN) { var S3 = B.scr(V), fk = Math.floor(p.t * 9), al = u01((p.dur - p.t) / 1), n; for (n = 0; n < 3; n++) if (hs(fk, n + 3) > 0.35) { B.rib(g, B.zig(x + (hs(fk, n) - 0.5) * 150, S3.y0 - 10, x + (n - 1) * 42, y - 30, fk + n * 5, 14, 15), function (z) { return 5.4 * (1 - 0.5 * z); }, [TD.r, '#0a0408', null], al); } G.glow(g, x, S3.y0 + 8, 90, TD.r, 0.5 * al * hs(fk, 9), 0.5); }      // 각성: 하늘에서 내리치는 검붉은 번개
} });
kind('km_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 카모: 커다란 붓이 하늘을 가로지르며 먹을 긋고, 그 획에서 먹 두루미들이 붉은 끈을 물고 날아 나온다 (각성은 붉은 해가 뜨고 더 많이)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = V.calmN ? 1.2 : p.t, a = Math.min(1, t * 8) * u01((p.dur - p.t) / 0.9), q = V.calmN ? 1 : G.io(u01(t / 0.55)), S2 = B.scr(V), W = Math.min(210, S2.w), x0 = x - W / 2 - 6, i, k, m; function arc(u) { return [x0 + (W + 20) * u, y - 42 - 24 * sin(u * PI) + 11 * sin(u * 9)]; } g.globalAlpha *= a; if (p.big) { var rs = V.calmN ? 1 : G.back(u01((t - 0.2) / 0.4)); G.glow(g, x, y - 92, 66 * rs, '#ff5a4a', 0.6); g.fillStyle = '#3a0c12'; g.beginPath(); g.arc(x, y - 92, 33 * rs, 0, TAU); g.fill(); g.fillStyle = '#e03a3a'; g.beginPath(); g.arc(x, y - 92, 31 * rs, 0, TAU); g.fill(); g.fillStyle = '#ff7a5a'; g.beginPath(); g.arc(x - 5, y - 97, 23 * rs, 0, TAU); g.fill(); } for (i = -4; i <= 4; i++) B.rib(g, B.tr(function (u) { var c = arc(u); return [c[0], c[1] + i * 2.9 + 1.4 * sin(u * 13 + i * 2)]; }, 0.02 * hs(i + 5, 3), Math.max(0.04, q - 0.07 * hs(i + 5, 5)), 30), function (z) { return 2.4 * (1 - 0.4 * z) * (0.75 + 0.3 * sin(z * 27 + i * 3)); }, ['#06050a', i % 2 ? '#1c1828' : '#12101c', i === -3 ? '#5a5474' : null], 0.95);
  for (i = 0; i < (V.lite ? 5 : 11); i++) { var dd = u01((t - 0.3 - 0.06 * i) / 0.9), c0 = arc((i + 0.5) / 11); if (dd > 0 && dd < 1) kmDrop(g, c0[0], c0[1] + 12 + 90 * dd * dd, 2.6 + 2 * hs(i, 3), 1 - dd * 0.6); } var N = p.big ? 5 : 3; for (i = 0; i < N; i++) { var s0 = V.calmN ? 0.2 + 0.2 * i : (t - 0.35 - 0.3 * i) / 3; if (s0 <= 0 || s0 >= 1) continue; var cx = x0 + 14 + (W - 34) * s0, cy = y - 78 - 27 * (i % 3 - 0.6) - 15 * sin(s0 * 5 + i), z = (0.82 + 0.3 * hs(i, 7)) * Math.min(1, s0 * 9) * Math.min(1, (1 - s0) * 5), fl = sin(t * 7 + i * 1.7); g.save(); g.translate(cx, cy); g.scale(z, z); g.rotate(-0.12); for (k = -1; k <= 1; k += 2) { for (m = 4; m >= 0; m--) { var wa = -PI / 2 + k * (0.25 + 0.25 * m) + 0.5 * fl * -0.5, L = 29 - 2.6 * m; B.rib(g, [[-2 + k * 2, 0], [-2 + k * 4 + cos(wa) * L * 0.55, sin(wa) * L * (0.6 + 0.35 * fl)], [-4 + cos(wa) * L, sin(wa) * L * (0.62 + 0.4 * fl) - 2]], function (v) { return 3.2 * sin(PI * (0.18 + 0.72 * v)); }, ['#0c0a12', m > 2 ? '#2a2638' : '#ffffff', null], 1); } } B.rib(g, [[-15, 4], [-4, 1], [8, -1], [17, -9], [27, -8]], function (v) { return 4.6 * sin(PI * Math.min(0.93, 0.2 + 0.66 * v)); }, ['#0c0a12', '#ffffff', null], 1); B.rib(g, [[27, -8], [36, -6]], function (v) { return 1.7 * (1 - v); }, ['#0c0a12', '#f0b040', null], 1); g.fillStyle = '#e03a3a'; g.beginPath(); g.ellipse(25, -10.4, 3.4, 1.9, 0.1, 0, TAU); g.fill(); B.rib(g, [[-12, 4], [-24, 9], [-34, 8]], function () { return 1.1; }, ['#0c0a12', '#2a2638', null], 1); g.restore(); B.rib(g, B.tr(function (u) { return [cx + z * 33 - 64 * u * z, cy - 8 * z + z * (16 * u + 6 * sin(u * 8 - t * 6 + i))]; }, 0, 1, 14), function (v) { return 2 * (1 - 0.5 * v); }, KMC, Math.min(1, s0 * 9) * Math.min(1, (1 - s0) * 5)); }
  if (q < 1 || t < 0.9) { var e = arc(q), ba = 1 - u01((t - 0.6) / 0.3); g.save(); g.globalAlpha *= ba; g.translate(e[0], e[1]); g.rotate(0.5); B.rib(g, [[0, -34], [0, -74], [0, -118]], function () { return 5.4; }, ['#1a0e0a', '#a8642e', '#f0b070'], 1); B.rib(g, [[0, -30], [0, -40]], function () { return 7.4; }, ['#1a0e0a', '#d81a3a', '#ff9ab0'], 1); g.beginPath(); g.moveTo(-9, -30); g.quadraticCurveTo(-17, -8, 0, 13); g.quadraticCurveTo(17, -8, 9, -30); g.closePath(); g.strokeStyle = '#06050a'; g.lineWidth = 3; g.stroke(); g.fillStyle = '#f0e8dc'; g.fill(); g.beginPath(); g.moveTo(-12.6, -14); g.quadraticCurveTo(-11, -2, 0, 12); g.quadraticCurveTo(11, -2, 12.6, -14); g.quadraticCurveTo(0, -7, -12.6, -14); g.fillStyle = '#14101e'; g.fill(); g.restore(); }
} });
kind('in_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 이누마키: 하늘에 걸린 보랏빛 유리 종 다섯이 차례로 흔들리며 소리 물결을 내린다 (각성은 가운데 종이 크게 울려 유리 비가 쏟아진다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = V.calmN ? 0 : p.t, S2 = B.scr(V), a = Math.min(1, p.t * 7) * u01((p.dur - p.t) / 0.9), i, j, L5 = [[-76, -84, 0.78], [76, -88, 0.8], [-40, -104, 1], [41, -108, 0.98], [0, -74, p.big ? 1.62 : 1.36]]; g.globalAlpha *= a; G.glow(g, x, y - 88, 110, IM.v, 0.45); L5.forEach(function (q, n) { var dn = V.calmN ? 1 : out(u01((p.t - 0.06 * n) / 0.35)), top = S2.y0 - 20, X = x + q[0], Y = y + q[1] - 130 * (1 - dn), sw = V.calmN ? 0 : 0.34 * sin(t * 5.2 + n * 1.2) * Math.exp(-t * 0.25), z = q[2], ca = X + sw * -30; B.rib(g, [[X, top], [(X + X) / 2, (top + Y) / 2], [X, Y - 27 * z]], function () { return 1.6; }, [IM.k, '#ffd86a', null], 1); g.save(); g.translate(X, Y - 27 * z); g.rotate(sw); g.scale(z, z); g.lineJoin = 'round'; B.rib(g, [[0, 20], [0, 54]], function () { return 1.5; }, [IM.k, '#ffd86a', null], 1); g.fillStyle = IM.k; g.beginPath(); g.arc(0, 57, 6.6, 0, TAU); g.fill(); g.fillStyle = '#ffd86a'; g.beginPath(); g.arc(0, 57, 5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-7, 2); g.bezierCurveTo(-19, 7, -17, 28, -21, 38); g.quadraticCurveTo(-24, 45, -30, 49); g.lineTo(30, 49); g.quadraticCurveTo(24, 45, 21, 38); g.bezierCurveTo(17, 28, 19, 7, 7, 2); g.closePath(); g.strokeStyle = IM.k; g.lineWidth = 3.4; g.stroke(); g.fillStyle = '#6a4ad8'; g.fill(); g.save(); g.clip(); g.fillStyle = '#a890ff'; g.fillRect(-34, 0, 26, 52); g.fillStyle = '#f4eeff'; g.beginPath(); g.ellipse(-11, 21, 3.4, 15, 0.14, 0, TAU); g.fill(); g.fillStyle = '#3c2490'; g.fillRect(13, 0, 24, 52); g.fillStyle = '#ffd86a'; g.fillRect(-34, 35, 68, 4); g.fillRect(-34, 12, 68, 2.4); g.restore(); g.fillStyle = IM.k; g.beginPath(); g.ellipse(0, 49, 30, 5.4, 0, 0, TAU); g.fill(); g.fillStyle = '#c0a8ff'; g.beginPath(); g.ellipse(0, 48.6, 28, 3.8, 0, 0, TAU); g.fill(); g.fillStyle = '#2c1c5a'; g.beginPath(); g.ellipse(0, 49.6, 23, 2.4, 0, 0, TAU); g.fill(); g.strokeStyle = IM.k; g.lineWidth = 4.4; g.beginPath(); g.arc(0, -3, 6, 0, TAU); g.stroke(); g.strokeStyle = '#ffd86a'; g.lineWidth = 2.2; g.stroke(); g.restore(); if (!V.calmN) for (j = 0; j < 2; j++) { var w = (t * 0.9 + n * 0.21 + j * 0.5) % 1; B.rib(g, B.tr(function (u) { var an = PI * (0.18 + 0.64 * u), r = (16 + 46 * w) * z; return [X + sw * -22 + cos(an) * r, Y + 16 * z + sin(an) * r * 0.55]; }, 0, 1, 16), function (v) { return 2.6 * (1 - w) * sin(PI * v) + 0.3; }, [IM.v, '#d8c8ff', '#ffffff'], (1 - w) * 0.9); } });
  if (p.big && !V.calmN) for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (t * (0.55 + 0.3 * hs(i, 3)) + hs(i, 5)) % 1; imShard(g, S2.x0 + S2.w * hs(i, 7), S2.y0 + (y + 30 - S2.y0) * q, 3.6 + 4 * hs(i, 9), t * 4 + i, i, Math.min(1, q * 8, (1 - q) * 5, t * 2)); }
} });
kind('nb_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 노바라: 땅에 박힌 집채만 한 쇠망치와 기울어 꽂힌 큰 못들. 못 머리마다 분홍 불이 탄다
  var G = K.G, B = K.B5; if (!G || !B || !B.rise) return; B.rise(g, p, V, x, y - 16, 84, function (tm, g) { var i, P = '#ff4a8a', NL = [[-70, -72, -0.3, 1], [-38, -96, -0.12, 1.15], [64, -84, 0.26, 1.1], [86, -52, 0.42, 0.85]]; G.glow(g, 0, -60, 100, P, 0.5); function nail(q, j) { g.save(); g.translate(q[0], 3); g.rotate(q[2]); g.scale(q[3], q[3]); var h = -q[1] / q[3] * 0.96; B.pg(g, [-5.4, 2, -5.4, -h, 5.4, -h, 5.4, 2], '#6a7088', 3.4); B.pg(g, [-5.4, 2, -5.4, -h, -1, -h, -1, 2], '#d8e0f0'); B.pg(g, [2.6, 2, 2.6, -h, 5.4, -h, 5.4, 2], '#3e4258'); g.fillStyle = '#0e0c14'; g.beginPath(); g.ellipse(0, -h, 16.6, 6.6, 0, 0, TAU); g.fill(); g.fillStyle = '#8a92ac'; g.beginPath(); g.ellipse(0, -h, 15, 5.2, 0, 0, TAU); g.fill(); g.fillStyle = '#f0f4ff'; g.beginPath(); g.ellipse(-3, -h - 1.2, 9, 2.6, 0, 0, TAU); g.fill(); B.fire(g, 0, -h, 19, 30, tm + j * 0.4, j + 3, 1, ['#ffffff', '#ff8ab8', '#c81a5a'], 4); g.restore(); } NL.slice(0, 2).forEach(nail); nail(NL[3], 3); g.save(); g.translate(15, 4); g.rotate(0.2); B.rib(g, [[0, -34], [0, -84], [0, -138]], function (z) { return 7.4 - 1.5 * sin(z * PI); }, ['#1a0e0a', '#b8743a', '#f0b878'], 1); for (i = 0; i < 4; i++) B.rib(g, [[-7.6, -98 - i * 9], [7.6, -102 - i * 9]], function () { return 2.1; }, ['#1a0e0a', '#d83a6a', '#ffb0c8'], 1); B.pg(g, [-46, 2, -48, -36, -40, -42, 40, -42, 48, -36, 46, 2], '#565c74', 4); B.pg(g, [-46, 2, -48, -36, -40, -42, 40, -42, 45, -37, -40, -32, -40, 2], '#c0c8dc'); B.pg(g, [-28, 2, -28, -42, -20, -42, -20, 2], '#2e3244'); B.pg(g, [20, 2, 20, -42, 28, -42, 28, 2], '#2e3244'); B.pg(g, [-38, -30, 42, -32, 42, -27, -38, -25], 'rgba(255,255,255,0.4)'); g.restore(); nail(NL[2], 2);  if (p.big) { for (i = 0; i < 7; i++) B.fire(g, -32 + i * 14, -38 + 2 * (i % 2), 13, 46 + 14 * hs(i, 5), tm + i * 0.33, i + 9, 0.6, ['#ffffff', '#ff8ab8', '#c81a5a'], 4); for (i = 0; i < 4; i++) B.fire(g, 24 + i * 5.4, -72 - i * 17, 14, 30, tm + i * 0.4, i + 3, 0.9, ['#ffffff', '#ff8ab8', '#c81a5a'], 3); } });
} });
kind('yt_world', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 유타: 은빛 고리 같은 큰 달과 그 앞에 선 검은 벚나무. 분홍 꽃이 만발해 흩날린다
  var G = K.G, B = K.B5; if (!G || !B || !B.rise) return; B.rise(g, p, V, x, y - 16, 84, function (tm, g) { var i, L5 = []; G.glow(g, 0, -76, 108, YT.v, 0.6); [[30, 60, '#14101e'], [60, 7, '#14101e'], [60, 4.4, '#a8a4d0'], [61, 1.8, '#ffffff']].forEach(function (c, j) { if (!j) return; g.strokeStyle = c[2]; g.lineWidth = c[1] + (j === 1 ? 3 : 0); g.beginPath(); g.arc(0, -76, c[0], 0, TAU); g.stroke(); }); g.fillStyle = 'rgba(232,226,255,0.3)'; g.beginPath(); g.arc(0, -76, 56, 0, TAU); g.fill(); if (p.big) for (i = 0; i < 2; i++) { g.save(); g.translate(0, -76); g.rotate(tm * (i ? -0.5 : 0.5) + i * 1.3); g.scale(1, 0.34); [[9, '#14101e'], [5.4, i ? '#ff8ac8' : '#c8c0f0'], [1.8, '#ffffff']].forEach(function (c) { g.strokeStyle = c[1]; g.lineWidth = c[0]; g.beginPath(); g.arc(0, 0, 82, 0, TAU); g.stroke(); }); g.restore(); } G.flare(g, -42, -118, 24 + 5 * sin(tm * 4), '#ffffff', 1, 0.4); function br(x0, y0, an, len, w, d) { var P = B.tr(function (u) { return [x0 + cos(an + 0.5 * sin(u * 3 + d * 2) * u) * len * u, y0 + sin(an + 0.5 * sin(u * 3 + d * 2) * u) * len * u]; }, 0, 1, 8), e = P[8]; B.rib(g, P, function (z) { return w * (1 - 0.55 * z); }, ['#0a0812', '#2c2440', d < 2 ? '#7a6aa8' : null], 1); if (d > 0) L5.push(e); if (d < 3) for (var n = 0; n < (d ? 2 : 3); n++) br(e[0], e[1], an + (d ? [-0.55, 0.5][n] : [-0.95, 0, 0.9][n]) + 0.2 * (hs(n, d + 3) - 0.5), len * 0.66, w * 0.5, d + 1); } br(-4, 3, -PI / 2, 54, 11, 0); for (i = -2; i <= 2; i++) B.rib(g, [[-4 + i * 4, -8], [-4 + i * 13, 4]], function (z) { return 5 * (1 - 0.7 * z); }, ['#0a0812', '#2c2440', null], 1); [['#3a0c2c', 9.6], ['#d84a94', 8], ['#ff8ac0', 5.4], ['#ffd4ea', 2.5]].forEach(function (c, k) { g.fillStyle = c[0]; L5.forEach(function (q, j) { for (var m = 0; m < 5; m++) { g.beginPath(); g.arc(q[0] + 13 * (hs(j, m + 3) - 0.5) * 2 - k, q[1] + 10 * (hs(j, m + 7) - 0.5) * 2 - k * 1.6, c[1] * (0.7 + 0.5 * hs(j, m + 11)), 0, TAU); g.fill(); } }); }); });
  if (!V.calmN) { var S2 = B.scr(V), a = Math.min(1, p.t * 2) * u01((p.dur - p.t) / 1), i; for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (p.t * (0.24 + 0.14 * hs(i, 3)) + hs(i, 5)) % 1; g.save(); g.globalAlpha *= a * Math.min(1, q * 7, (1 - q) * 5); g.translate(S2.x0 + S2.w * hs(i, 7) + 14 * sin(p.t * 2 + i), S2.y0 + (y + 40 - S2.y0) * q); g.rotate(p.t * 2 + i); g.fillStyle = '#7a1c50'; g.beginPath(); g.ellipse(0, 0, 4.6, 3, 0, 0, TAU); g.fill(); g.fillStyle = i % 3 ? '#ff9acb' : '#ffe0f0'; g.beginPath(); g.ellipse(-0.3, -0.3, 3.6, 2.1, 0, 0, TAU); g.fill(); g.restore(); } }
} });

// ── 토도 (이어받은 바퀴에 새로 그림): 큰 두 손바닥이 양옆에서 날아와 마주친다 → 「짝!」 소리가 둥근 결로 화면을 밀고 지나가고, 바뀐 두 자리를 푸른 띠 두 가닥이 맞물려 돈다 → 큰 주먹이 비스듬히 내리꽂힌다
//    → 금 위로 잔 번개가 기어 다니다 잦아든다. 각성의 주먹은 검은 번개가 화면을 가른다 ──
var TD = { b: '#3f8cff', bl: '#e0ecff', r: '#ff1f3a', k: '#0a0408' }, tdCv = {};
function tdSpr(kd) {      // 그림판 fx-palmwind 의 손바닥과 주먹에 살빛을 입혀 한 번 구워 둔다
  if (tdCv[kd]) return tdCv[kd]; var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || typeof document === 'undefined') return null; var b = kd === 'palm' ? [186, 0, 93, 159] : [161, 182, 157, 117], c = document.createElement('canvas'), q; c.width = b[2]; c.height = b[3]; q = c.getContext('2d'); try { q.drawImage(im, b[0], b[1], b[2], b[3], 0, 0, b[2], b[3]); } catch (e) { return null; }
  q.globalCompositeOperation = 'source-atop'; q.globalAlpha = 0.5; q.fillStyle = '#c87a54'; q.fillRect(0, 0, b[2], b[3]); q.globalAlpha = 0.35; var gr = q.createLinearGradient(0, 0, b[2], b[3]); gr.addColorStop(0, '#fff0e0'); gr.addColorStop(0.5, 'rgba(255,220,190,0)'); gr.addColorStop(1, '#3a1420'); q.fillStyle = gr; q.fillRect(0, 0, b[2], b[3]); return (tdCv[kd] = c); }
kind('td_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = 46, i, q, age, fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 0.9), col = p.big ? TD.r : TD.b, hot = fin < 0 ? 0 : 1 - u01((fin - 0.7) / 2.6), fk = Math.floor(time * 13), j; y += 5; g.globalAlpha *= Math.min(1, t * 9) * end;
  G.soft(g, x, y, R * 1.45, '#070912', 0.7, 0.5);
  for (q = 0; q < p.at.length; q++) { age = t - p.at[q]; if (age < 0 || age > 0.7) continue; for (i = 0; i < 3; i++) { var k = u01((age - i * 0.07) / 0.55); if (k > 0 && k < 1) { var RR = 12 + 120 * out(k); g.save(); g.globalAlpha *= (1 - k) * (1 - k); g.strokeStyle = i === 1 ? TD.bl : TD.b; g.globalCompositeOperation = 'lighter'; g.lineWidth = (7 - i * 2) * (1 - k) + 0.6; g.beginPath(); for (j = 0; j <= 60; j++) { var an = j / 60 * TAU, rr = RR * (1 + 0.035 * sin(an * 12 + q) * (1 - k)); g.lineTo(x + cos(an) * rr, y + sin(an) * rr * 0.5); } g.stroke(); g.restore(); } } }
  if (fin >= 0) { var pk = V.calmN ? 1 : G.back(u01(fin / 0.16)), D5 = [], sd; G.glow(g, x, y, R * 1.2, col, 0.45 * hot, 0.5); for (i = 0; i < 11; i++) { var b5 = i / 11 * TAU + 0.2, r5 = R * (1.12 + 0.22 * hs(i, 3)); D5.push([y + sin(b5) * r5 * 0.5, x + cos(b5) * r5, i]); } D5.sort(function (u, v) { return u[0] - v[0]; }); D5.forEach(function (c) { B.rock(g, c[1], c[0] - 3, (8 + 5 * hs(c[2], 5)) * (c[0] > y ? 0.6 : 1) * pk, c[2] + 2, c[2], ['#10121c', '#5c6480', '#b8c4e0', '#383e56']); });
    for (sd = -1; sd <= 1; sd += 2) { g.save(); g.translate(x + sd * 21, y + 3); g.scale(sd * pk, 0.6 * pk); g.rotate(0.12); [[col, 1.8, 0.5 + 0.5 * hot], ['#0a0c16', 0, 1]].forEach(function (c) { g.save(); g.globalAlpha *= c[2]; g.fillStyle = c[0]; g.strokeStyle = c[0]; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 6, 13 + c[1], 14 + c[1], 0, 0, TAU); g.fill(); g.lineWidth = 6 + 2 * c[1]; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-9 + i * 6.2, -4); g.lineTo(-12 + i * 8, -25 + 4 * Math.abs(i - 1.4)); } g.moveTo(-10, 6); g.lineTo(-20, -5); g.stroke(); g.restore(); }); g.restore(); }
    if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 7); i++) { if (hs(i + fk, 3) > 0.35 + 0.65 * hot) continue; var a0 = hs(i, 5) * TAU, d0 = R * 0.4 * hs(i + fk, 7), d1 = d0 + 16 + 26 * hs(i + fk, 9), P = B.zig(x + cos(a0) * d0, y + sin(a0) * d0 * 0.5, x + cos(a0 + 0.4) * d1, y + sin(a0 + 0.4) * d1 * 0.5 - 6 * hs(fk, i), fk + i, 5, 6); if (p.big) B.rib(g, P, function (z) { return 2 * (1 - z) + 0.3; }, [TD.r, TD.k, null], 1); else B.rib(g, P, function (z) { return 1.3 * (1 - z) + 0.2; }, [TD.b, TD.b, '#ffffff'], 1, 1); } }      // 금 위를 기는 잔 번개
} });
kind('td_hands', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마주치는 두 손바닥. p.hits = 손뼉을 치는 박자들
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, im = tdSpr('palm'), i, s, cy = o[1] - 20, hh = p.big ? 84 : 78, ww = hh * 93 / 159;
  for (i = 0; i < p.n; i++) { var d = t - p.hits[i], pre = p.hits[i] - (i ? p.hits[i - 1] : 0), ld = Math.min(0.3, pre * 0.75); if (d < -ld || d > 0.34) continue; var c = d < 0 ? Math.pow(1 + d / ld, 3) : 1, off = (1 - c) * 62 + (d > 0.07 ? 46 * G.io((d - 0.07) / 0.27) : 0), al = d < 0 ? u01((1 + d / ld) * 4) : 1 - u01((d - 0.12) / 0.2), sq = d >= 0 && d < 0.07 ? 1.07 : 1;
    for (s = -1; s <= 1; s += 2) { g.save(); g.globalAlpha *= al; if (d < 0 && !V.calmN) for (var j = 1; j < 4; j++) { g.save(); g.globalAlpha *= 0.16 * (4 - j); g.translate(o[0] + s * (off + ww * 0.33 + j * 9 * (1 - c * 0.3)), cy); g.scale(-s * 0.78, 1); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -ww / 2, -hh / 2, ww, hh); } g.restore(); }
      g.translate(o[0] + s * (off + ww * 0.33), cy); g.rotate(s * 0.34 * (1 - c)); g.scale(-s * 0.78 * (2 - sq), sq); G.glow(g, 0, 0, hh * 0.62, TD.b, 0.3); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -ww / 2, -hh / 2, ww, hh); } else { g.fillStyle = '#c88a64'; g.beginPath(); g.ellipse(0, 0, ww * 0.4, hh * 0.45, 0, 0, TAU); g.fill(); } g.restore(); }
    if (d >= 0 && !V.calmN) { var q = d / 0.34; B.rib(g, [[o[0], cy - hh * 0.95 * (1 - q * 0.3)], [o[0], cy - hh * 0.3], [o[0], cy + hh * 0.3], [o[0], cy + hh * 0.85 * (1 - q * 0.3)]], function (z) { return 5 * sin(PI * z) * (1 - q); }, [TD.b, TD.bl, '#ffffff'], 1 - q, 1); G.glow(g, o[0], cy, 42 * (1 - q * 0.5), TD.b, (1 - q) * (1 - q) * 0.8);
      for (j = 0; j < 12; j++) { var an = (j + 0.5) / 12 * TAU, r0 = 20 + 54 * out(q), r1 = r0 + 26 * (1 - q) * (0.6 + 0.8 * hs(j, 3)); B.rib(g, [[o[0] + cos(an) * r0, cy + sin(an) * r0 * 0.9], [o[0] + cos(an) * (r0 + r1) / 2, cy + sin(an) * (r0 + r1) * 0.45], [o[0] + cos(an) * r1, cy + sin(an) * r1 * 0.9]], function (z) { return 2.6 * sin(PI * (0.1 + 0.8 * z)); }, [TD.b, TD.bl, '#ffffff'], 1 - q, 1); } } }
} });
kind('td_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 자리가 바뀌는 순간: 두 자리를 태극처럼 맞물려 도는 푸른 띠와 흰 띠, 양 끝의 빛 기둥과 남은 그림자
  var G = K.G, B = K.B5; if (!G || !B) return; var x0 = x, y0 = y - 4, x1 = p.tx * 16 + 8, y1 = p.ty * 16 + 4, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, s, a = 1 - u01((f - 0.45) / 0.55), hd = out(u01(f / 0.4)), tl = out(u01((f - 0.3) / 0.6));
  for (s = -1; s <= 1; s += 2) { var P = B.tr(function (u) { if (s < 0) u = 1 - u; var b = (16 + L * 0.3) * sin(u * PI) * s; return [x0 + dx * u - dy / L * b, y0 + dy * u + dx / L * b * 0.6 - 6]; }, tl, hd, 16); if (hd > tl + 0.02) { B.rib(g, P, function (z) { return 6.5 * B.drop(z); }, s > 0 ? [TD.b, TD.b, '#ffffff'] : [TD.bl, TD.bl, '#ffffff'], a, 1); var h = P[16]; G.flare(g, h[0], h[1], 11, TD.bl, a, time * 5); } }
  [[x0, y0], [x1, y1]].forEach(function (q, i) { G.ring(g, q[0], q[1] + 8, 4 + 20 * out(f), i ? TD.bl : TD.b, (1 - f) * (1 - f), { w: 3 }); B.rib(g, [[q[0], q[1] + 9], [q[0], q[1] - 14], [q[0], q[1] - 52 * (1 - f * 0.4)]], function (z) { return 7 * (1 - z) * (1 - f); }, [TD.b, TD.b, '#ffffff'], 1 - f, 1); G.sparks(g, q[0], q[1] - 4, f, i + 4, TD.bl, { n: 8, r: 24, up: 0.6, len: 6 }); });
} });
kind('td_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 등 뒤 위에서 비스듬히 내리꽂히는 큰 주먹. p.hit = 꽂히는 때. 각성은 검은 번개
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, r = t - p.hit, im = tdSpr('fist'), s = p.s, S = B.scr(V), i, j, q, col = p.big ? TD.r : TD.b, an = PI / 2 + 0.42, w = p.big ? 92 : 80, fk = Math.floor(time * 17), k = u01(1 + r / 0.17), e = r < 0 ? 1 - Math.pow(k, 2.6) : 0, lift = r > 0.3 ? 40 * G.io((r - 0.3) / 0.3) : 0, a = r < 0 ? u01(k * 5) : 1 - u01((r - 0.3) / 0.28); y += 5; if (k <= 0) return; if (V.calmN) { if (r < 0) return; }
  var D = e * 190 + lift + 21, fx1 = x - s * cos(an) * -D * 1, fy1 = y - sin(an) * D; fx1 = x - s * 0.42 * D;
  if (r < 0) for (i = -2; i <= 2; i++) B.rib(g, B.tr(function (u) { var q2 = D + 130 * (1 - u); return [x - s * 0.42 * q2 + i * 13, y - q2 * 0.92 + Math.abs(i) * 6]; }, 0, 1, 8), function (z) { return (i ? 4 : 9) * z; }, [col, col, '#ffffff'], 0.8 * k, 1);
  if (a > 0) { g.save(); g.translate(fx1, fy1); g.globalAlpha *= a; G.glow(g, 0, 0, w * 0.8, col, 0.6); g.scale(s, 1); g.rotate(an - 0.84); g.rotate(0.84 - 0.02); if (im) { g.imageSmoothingEnabled = true; var sh = r >= 0 && r < 0.06 ? 0.86 : 1; g.drawImage(im, -w * 0.62 * sh, -w * 0.37 / sh, w * sh, w * 0.745 / sh); } g.restore(); }
  if (r < 0) return; q = u01(r / 0.75);
  if (r < 0.17) G.glow(g, x, y - 8, 78, '#ffffff', (1 - r / 0.17) * 0.95);
  if (p.big && r < 0.62 && !V.calmN) { var ba = 1 - u01((r - 0.34) / 0.28), n = V.lite ? 5 : 9; for (i = 0; i < n; i++) { var aa = i / n * TAU + (hs(fk, i) - 0.5) * 0.5, ln = (i % 3 ? 62 : 118) * (0.8 + 0.5 * hs(fk, i + 9)); B.rib(g, B.zig(x + cos(aa) * 8, y - 12 + sin(aa) * 6, x + cos(aa) * ln, y - 12 + sin(aa) * ln * 0.8, fk * 5 + i, 11, 9), function (z) { return 5.6 * Math.pow(1 - z, 0.8) + 0.4; }, [TD.r, TD.k, null], ba); } B.rib(g, B.zig(S.x0 - 10, y - 30 + 40 * hs(fk, 1), S.x1 + 10, y - 20 - 40 * hs(fk, 2), fk + 77, 17, 15), function (z) { return 7 * Math.pow(sin(PI * z), 0.6); }, [TD.r, TD.k, null], ba); G.glow(g, x, y - 12, 54, TD.r, 0.7 * ba); }      // 검은 번개: 붉은 테의 검은 줄이 화면을 가른다
  else if (!p.big && r < 0.5 && !V.calmN) for (i = 0; i < 7; i++) { var ab = i / 7 * TAU + (hs(fk, i) - 0.5) * 0.4, l2 = 48 + 30 * hs(fk, i + 9); B.rib(g, B.zig(x + cos(ab) * 8, y - 10 + sin(ab) * 6, x + cos(ab) * l2, y - 10 + sin(ab) * l2 * 0.75, fk * 5 + i, 8, 8), function (z) { return 2.8 * (1 - z) + 0.3; }, [TD.b, TD.b, '#ffffff'], 1 - r / 0.5, 1); }
  for (i = 0; i < 2; i++) { var q3 = u01((r - i * 0.1) / 0.65); if (q3 > 0 && q3 < 1) G.ring(g, x, y, 14 + 112 * out(q3), i ? col : '#ffffff', (1 - q3) * (1 - q3), { w: (8 - i * 3) * (1 - q3) + 0.7 }); }
  if (q < 1 && !V.calmN) for (i = 0; i < (V.lite ? 5 : 11); i++) { var ar = i / 11 * TAU, dd = 22 + (34 + 42 * hs(i, 3)) * q, rz = (34 + 36 * hs(i, 5)) * 4 * q * (1 - q); B.rock(g, x + cos(ar) * dd, y + sin(ar) * dd * 0.48 - rz, (3.4 + 3.6 * hs(i, 7)) * (1 - 0.3 * q), i, q * 7, p.big ? ['#14080c', '#4a3a44', '#9a8088', '#2a1c24'] : ['#0c1018', '#4a5468', '#9aa8c0', '#283040']); }
} });
both('todo', function (big) { var Bt = S('todo', big).beats, N = Bt.length, Z = Bt[N - 1];
  return { motion: big ? '손뼉 세 번에 자리 섞고 검은 불꽃 주먹' : '손뼉 두 번에 자리 바꾸고 주먹',
    cast: function (c) { open(c, '#4a8ae8', Z + 1.6, 'qi'); c.tdF = c.fx('td_floor', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 4.2 }); c.tdH = c.fx('td_hands', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, big: big, hits: Bt, n: big ? N - 1 : N, dur: Z + 0.5 }); if (big) c.tdP = c.fx('td_fist', { x: c.ux, y: c.uy, s: c.u.face < 0 ? -1 : 1, big: 1, hit: Z, dur: Z + 1 }); K.G.buzz(c, 14); },
    cancel: function (c) { [c.tdF, c.tdH, c.tdP].forEach(function (q) { if (q) q.t = q.dur; }); },
    beat: function (c, i, L) { K.B5.sync(c.tdH, Bt, i); if (c.tdP) c.tdP.hit = c.tdP.t + Z - Bt[i]; if (c.tdF && !(L && big)) c.tdF.at.push(c.tdF.t);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, L && big ? ['#0a0408', '#ff1f3a', '#ffffff'] : ['#e0ecff', '#3f8cff'], 5, { spd: 70, up: 30, life: 0.4 }); }, 6);
      if (!i) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '짝!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.6 });
      function slam(c2) { c.fx('td_world', { x: c.ux, y: c.uy, big: big, m: 'stone', dust: '#c8ccd8', dur: 3.8 }); if (c2.tdF) c2.tdF.fat = c2.tdF.t; c2.sfx('punch').boom('slam').boom('quakeHit').flash('#ffffff', 0.08).wash(big ? TD.r : TD.b, 0.08, 0.8).shake(big ? 0.5 : 0.4).stop(0.08).light(c2.ux, c2.uy, 60, big ? TD.r : TD.bl, 0.9, 0.6); K.G.buzz(c2, [80, 40, 150]); }
      if (!(L && big)) { c.sfx('punch').boom('hf_boom').shake(0.24).stop(0.05).light(c.ux, c.uy, 44, TD.bl, 0.7, 0.3); K.G.buzz(c, 34); }
      if (L && big) slam(c); if (L && !big) { c.fx('td_fist', { x: c.ux, y: c.uy, s: c.u.face < 0 ? -1 : 1, hit: 0.26, dur: 1.3 }); c.at(0.26, slam); }
      if (L) [0.5, 0.72].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 판다 (이어받은 바퀴에 새로 그림): 땅이 큰북의 가죽이 된다 (붉은 테와 놋쇠 못) → 까맣고 큰 두 주먹이 번갈아 내려칠 때마다 가죽이 출렁이고 흰 물결이 튄다 → 두 주먹을 함께 내리찍으면 가죽이 찢어지고 대나무가 둘레에서 솟구친다
//    → 대나무가 한동안 서서 잎을 날린다 ──
var PD = { k: '#111114', w: '#f4f4f0', r: '#d83a2a', rd: '#6a1410', g: '#4ab848' };
kind('pd_drum', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 펼쳐진 큰북: 출렁이는 가죽, 붉은 테, 놋쇠 못. 마지막에 가죽이 찢어진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = (p.big ? 62 : 56) * (V.calmN ? 1 : G.back(u01(t / 0.25))), fin = p.fat != null ? t - p.fat : -1, al = fin < 0 ? 1 : 1 - u01((fin - 1.5) / 1.6), i, j, last = p.at.length ? t - p.at[p.at.length - 1] : 9, bounce = last < 0.5 ? sin(last * 30) * Math.exp(-last * 7) * 5 : 0; y += 6; g.globalAlpha *= al; G.soft(g, x, y + 5, R * 1.35, '#0a0806', 0.75, 0.5);
  function el(r, c, dy) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y + (dy || 0), r, r * 0.5, 0, 0, TAU); g.fill(); } el(R + 3, '#1c0806', 7); el(R + 1.4, PD.rd, 6); el(R + 3, '#1c0806', 0); el(R + 1.4, PD.r, -0.6); el(R - 5, '#1c0806', 0); el(R - 6.2, '#d8c49a', 0.4 + bounce * 0.3); el(R * 0.72, '#efe0bc', bounce); el(R * 0.3, '#c8ac7c', bounce * 1.4);
  for (i = 0; i < 24; i++) { var an = i / 24 * TAU; g.fillStyle = '#3a1c08'; g.beginPath(); g.arc(x + cos(an) * (R - 2), y - 0.5 + sin(an) * (R - 2) * 0.5, 2, 0, TAU); g.fill(); g.fillStyle = '#ffd86a'; g.beginPath(); g.arc(x + cos(an) * (R - 2) - 0.3, y - 0.9 + sin(an) * (R - 2) * 0.5, 1.3, 0, TAU); g.fill(); }
  for (j = 0; j < p.at.length; j++) { var ag = t - p.at[j]; if (ag > 0.6) continue; for (i = 0; i < 4; i++) { var q = u01((ag - i * 0.07) / 0.4); if (q > 0 && q < 1) { g.save(); g.globalAlpha *= 1 - q; g.strokeStyle = i % 2 ? '#8a6a3c' : '#ffffff'; g.lineWidth = 4 * (1 - q) + 0.6; g.beginPath(); g.ellipse(x + p.sd[j] * 24 * (1 - q), y + bounce, (R - 8) * q + 3, (R - 8) * q * 0.5 + 1.5, 0, 0, TAU); g.stroke(); g.restore(); } } var o = u01(ag / 0.55); G.ring(g, x, y, R + 84 * out(o), PD.w, (1 - o) * (1 - o), { w: 7 * (1 - o) + 0.8 }); G.ring(g, x, y, R + 60 * out(o), '#b8b8b0', (1 - o) * (1 - o), { w: 3 }); }
  if (fin >= 0) { B.crk(g, x, y, R * 1.55, 131, 0.95, (1 - u01((fin - 0.3) / 1.6)) * 0.9, '#ffb040', '#fff0c0', { n: 10, r0: out(u01(fin / 0.13)) }); for (i = 0; i < 7; i++) { an = i / 7 * TAU + 0.3; var op = out(u01(fin / 0.2)), r1 = R * 0.16, r2 = R * (0.55 + 0.25 * hs(i, 3)); g.fillStyle = '#1a0e08'; g.beginPath(); g.moveTo(x + cos(an - 0.35) * r1, y + sin(an - 0.35) * r1 * 0.5); g.lineTo(x + cos(an) * r2 * op, y + sin(an) * r2 * op * 0.5); g.lineTo(x + cos(an + 0.35) * r1, y + sin(an + 0.35) * r1 * 0.5); g.fill(); } }      // 찢어진 가죽
} });
kind('pd_ape', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 까맣고 큰 두 주먹 (팔은 먹빛으로 풀린다). p.hits = 박자들. 마지막은 둘이 함께
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, H = p.hits, Z = H.length - 1, im = B.pw('fist', '#5c5c66', 0, '#08080a'), w = p.big ? 84 : 74, s, i, j, up = V.calmN ? 1 : out(u01(t / 0.25)), gone = u01((t - H[Z] - 0.35) / 0.3); if (gone >= 1) return;
  for (s = -1; s <= 1; s += 2) { var down = 0, imp = 0; for (i = 0; i <= Z; i++) { if (i !== Z && (i % 2 ? 1 : -1) !== s) continue; var d = t - H[i], pre = Math.min(0.17, i ? (H[i] - H[i - 1]) * 0.7 : 0.17); if (d < -pre || d > 0.42) continue; down = Math.max(down, d < 0 ? Math.pow(1 + d / pre, 2.6) : i === Z ? 1 : 1 - G.io(u01((d - 0.07) / 0.22))); if (d >= 0) imp = Math.max(imp, 1 - u01(d / 0.25)); }
    var hx = o[0] + s * (52 - 22 * down) * (p.big ? 1.08 : 1), hy = o[1] - 62 + 66 * down + 4 * sin(time * 5 + s) * (1 - down) + 70 * (1 - up), sx = o[0] + s * 30, sy = o[1] - 112; g.save(); g.globalAlpha *= (1 - gone) * up; B.rib(g, B.tr(function (u) { return [sx + (hx + s * 10 - sx) * u + s * 26 * sin(u * PI) * (1 - 0.5 * down), sy + (hy - 16 - sy) * u]; }, 0, 1, 12), function (z) { return 19 - 3 * z; }, ['#3e3e48', PD.k, '#2c2c34'], 1); G.soft(g, sx, sy, 30, '#0c0c10', 0.9);
    for (j = 0; j < 9; j++) { var q = 0.35 + j * 0.07, fx1 = sx + (hx + s * 10 - sx) * q + s * (26 * sin(q * PI) * (1 - 0.5 * down) + 13), fy1 = sy + (hy - 16 - sy) * q; B.rib(g, [[fx1 - s * 4, fy1], [fx1 + s * 3, fy1 + 4], [fx1 + s * 7, fy1 + 11]], function (z) { return 3.4 * (1 - z); }, [PD.k, PD.k, null], 1); }      // 팔의 털
    if (down > 0.1 && down < 0.98 && !imp) for (j = -1; j <= 1; j++) B.rib(g, [[hx + j * 15 + s * 8, hy - 78], [hx + j * 15, hy - 20]], function (z) { return 3 * z; }, [PD.w, PD.w, '#ffffff'], 0.7 * down, 1);
    g.translate(hx, hy); G.glow(g, 0, 0, w * 0.55, PD.w, 0.2 + 0.4 * imp); g.scale(s * (1 + 0.12 * imp), 1 - 0.12 * imp); g.rotate(PI / 2 - 0.25); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -w * 0.55, -w * 0.37, w, w * 0.745); } g.restore(); if (imp > 0) { G.flare(g, hx, o[1] + 12, 34 * imp, '#ffffff', imp, 0.4); G.glow(g, hx, o[1] + 10, 40, PD.w, imp * 0.7, 0.6); } }
} });
kind('pd_bamboo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기와 여운: 북 둘레에서 대나무가 솟구쳐 화면 위까지 자란다. 마디가 또렷하고 잎이 날린다 (적이 선 앞쪽은 비운다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, S = B.scr(V), n = V.lite ? 5 : 10, i, j, end = u01((p.dur - t) / 0.9), tm = V.calmN ? 0 : time, L = []; if (t < 0.18) G.glow(g, x, y - 6, 78, '#ffffff', (1 - t / 0.18) * 0.8);
  for (i = 0; i < n; i++) { var an = PI * 1.02 + i / (n - 1) * PI * 0.96, R = 66 + 15 * (i % 2); L.push([x + cos(an) * R * 1.05, y + 8 + sin(an) * R * 0.55 + (i === 0 || i === n - 1 ? 12 : 0), i]); } L.sort(function (a, b) { return a[1] - b[1]; });
  L.forEach(function (q) { var i = q[2], gr = V.calmN ? 1 : G.back(u01((t - 0.02 * i) / 0.22)), H = (q[1] - S.y0) * (0.62 + 0.42 * hs(i, 3)) * gr * (0.25 + 0.75 * end), w = 4.2 + 1.5 * hs(i, 5), ln = (hs(i, 7) - 0.5) * 20 + 3 * sin(tm * 1.3 + i), seg = 8, al = Math.min(1, end * 2); if (gr <= 0) return; g.save(); g.globalAlpha *= al; for (j = 0; j < seg; j++) { var a0 = j / seg, a1 = (j + 1) / seg, x0 = q[0] + ln * a0 * a0, x1 = q[0] + ln * a1 * a1, y0 = q[1] - H * a0, y1 = q[1] - H * a1, ww = w * (1 - 0.35 * a0); g.fillStyle = '#0e2410'; g.beginPath(); g.moveTo(x0 - ww - 1.2, y0 + 0.5); g.lineTo(x1 - ww * 0.94 - 1.2, y1); g.lineTo(x1 + ww * 0.94 + 1.2, y1); g.lineTo(x0 + ww + 1.2, y0 + 0.5); g.fill(); g.fillStyle = '#3c9a3a'; g.beginPath(); g.moveTo(x0 - ww, y0); g.lineTo(x1 - ww * 0.9, y1 + 1.5); g.lineTo(x1 + ww * 0.9, y1 + 1.5); g.lineTo(x0 + ww, y0); g.fill(); g.fillStyle = '#a4e06a'; g.fillRect(Math.min(x0, x1) - ww * 0.62, y1 + 2, ww * 0.55, y0 - y1 - 3); g.fillStyle = '#1e5a22'; g.fillRect(Math.min(x0, x1) + ww * 0.45, y1 + 2, ww * 0.42, y0 - y1 - 3); g.fillStyle = '#d8f09a'; g.fillRect(x1 - ww - 0.8, y1 - 0.4, ww * 2 + 1.6, 1.7);
      if (j > 2) for (var k = -1; k <= 1; k += 2) { var la = k * (0.5 + 0.3 * hs(j, i)) + 0.12 * sin(tm * 2.4 + j + i), ll = (11 + 7 * hs(j, i + 5)) * gr; B.rib(g, [[x1, y1], [x1 + cos(la) * ll * 0.5 * k, y1 - 3 + Math.abs(sin(la)) * ll * 0.3], [x1 + cos(la) * ll * k, y1 + Math.abs(sin(la)) * ll * 0.8]], function (z) { return 2.5 * sin(PI * (0.12 + 0.88 * z)); }, ['#0e2410', '#56b848', '#b8ec80'], 1); } } g.restore(); });
  if (V.calmN) return; var qq = u01(t / 0.8); if (qq < 1) for (i = 0; i < 13; i++) { var aa = i / 13 * TAU, d = 20 + (40 + 50 * hs(i, 3)) * qq; B.rock(g, x + cos(aa) * d, y + 6 + sin(aa) * d * 0.5 - (36 + 44 * hs(i, 5)) * 4 * qq * (1 - qq), 3 + 3.4 * hs(i, 7), i, qq * 8, i % 3 ? undefined : ['#2a1408', '#d8c49a', '#fff0d0', '#a88a58']); }
  for (i = 0; i < (V.lite ? 8 : 22); i++) { var z = (time * (0.14 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1, px = S.x0 + S.w * hs(i, 7) + 15 * sin(time * 1.2 + i), py = S.y0 + (S.y1 - S.y0) * 0.72 * z, r = time * 1.6 + i; B.rib(g, [[px - cos(r) * 6, py - sin(r) * 3], [px, py], [px + cos(r) * 6, py + sin(r) * 3]], function (v) { return 1.7 * sin(PI * (0.1 + 0.8 * v)); }, ['#0e2410', i % 2 ? '#56b848' : '#9ad85a', '#d8f4a0'], Math.min(1, t * 2) * end * Math.min(1, (1 - z) * 5)); }
} });
kind('pd_form', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신한 동안 발밑의 흑백 기운
  var G = K.G; if (!G) return; var o = follow(V, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), t = V.calmN ? 0 : time;
  G.soft(g, o[0], o[1] + 6, 17, '#0e0e12', 0.5 * a, 0.5); G.ring(g, o[0], o[1] + 6, 13 + sin(t * 6) * 1.5, '#ffffff', 0.55 * a, { w: 1.4 }); G.ring(g, o[0], o[1] + 6, 9 + sin(t * 6 + 1) * 1.2, '#8a8a96', 0.4 * a, { w: 1, core: false });
} });
both('panda', function (big) { var Bt = S('panda', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '고릴라 몸으로 큰북 다섯 번 치기' : '고릴라 몸으로 땅을 두드리기',
    cast: function (c) { open(c, '#f0f0f0', Z + 1.5, 'qi'); c.pdD = c.fx('pd_drum', { x: c.ux, y: c.uy, big: big, at: [], sd: [], dur: Z + 3.4 }); c.ape = c.fx('pd_ape', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, big: big, hits: Bt, dur: Z + 0.75 }); c.shake(0.12); K.G.buzz(c, [20, 40, 20]); },
    cancel: function (c) { if (c.ape) c.ape.t = c.ape.dur; if (c.pdD) c.pdD.t = c.pdD.dur; },
    beat: function (c, i, L) { K.B5.sync(c.ape, Bt, i); if (c.pdD) { c.pdD.at.push(c.pdD.t); c.pdD.sd.push(L ? 0 : i % 2 ? 1 : -1); if (L) c.pdD.fat = c.pdD.t; } if (L) c.fx('pd_bamboo', { x: c.ux, y: c.uy, dur: 4.3 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#f4f4f0', '#5a5a66', '#d8c49a'], 4, { spd: 65, up: 40, life: 0.4 }); }, 6);
      if (!L) { c.sfx('punch').boom('quakeHit').shake(0.28).stop(0.04).light(c.ux, c.uy, 46, '#ffffff', 0.6, 0.25); K.G.buzz(c, 40); return; }
      c.sfx('slam').boom('slam').boom('hf_wood').flash('#ffffff', 0.08).wash('#d8f0b0', 0.05, 0.7).shake(big ? 0.5 : 0.4).stop(0.08).light(c.ux, c.uy, 60, '#ffffff', 0.9, 0.6); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.07 * j); }); }); } };
});

// ── 노바라: 세 못이 부채꼴로 박힌다. 짚단을 친 박자에만 세 머리가 함께 울린다. ──
var nbInk = '#210e25', nbPink = '#ff3869', nbGold = '#ffcc55', nbWhite = '#fff9ea';
function nbRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function nbSpike(g, x, y, ang, hot, big) {      // 8.9.33 다시 그림 (붓의 결): 못 하나. 끝으로 갈수록 가늘어지는 쇠못과 둥근 못머리, 달아오르면 분홍빛
  var G = K.G; g.save(); g.translate(x, y); g.rotate(ang); g.scale(1.55, 1.55); g.lineJoin = 'round';
  if (hot && G) { G.streak(g, -30, 0, -12, 0, 4, nbPink, 0.7); G.glow(g, -6, 0, 11, nbPink, 0.6); }
  g.beginPath(); g.moveTo(-12, -2.2); g.lineTo(-2, -1.3); g.lineTo(2.4, 0); g.lineTo(-2, 1.3); g.lineTo(-12, 2.2); g.closePath(); g.strokeStyle = nbInk; g.lineWidth = 1.8; g.stroke(); g.fillStyle = hot ? nbPink : '#8c9ac0'; g.fill();
  g.fillStyle = nbWhite; g.beginPath(); g.moveTo(-12, -1.6); g.lineTo(-2, -0.9); g.lineTo(1.4, -0.1); g.lineTo(-12, -0.2); g.fill();
  nbRR(g, -16, -4.6, 4.6, 9.2, 1.6); g.strokeStyle = nbInk; g.lineWidth = 1.8; g.stroke(); g.fillStyle = big ? nbPink : nbGold; g.fill(); g.fillStyle = nbWhite; g.fillRect(-15.2, -3.6, 1.4, 3.4);
  g.restore();
}
kind('nb_nail', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var o = follow(V,p), a = p.ang, t = p.t, h = p.ring == null ? t : t - p.ring;
  g.translate(o[0],o[1]); g.rotate(a);
  g.globalAlpha = u01((p.dur - t) * 5);
  if (!V.calmN && t < 0.16) {
    if (K.G) { K.G.streak(g,-30,0,-10,0,4.4,nbPink,0.9); K.G.streak(g,-26,0,-10,0,1.4,nbWhite,0.9); }
    if (p.big && !V.lite) path(g,[[-14,-3],[-18,-8],[-20,-6],[-23,-11]],nbInk,1.5,g.globalAlpha);
  }
  nbSpike(g,-2 - (V.calmN ? 0 : 4 * (1 - out(h * 6))),0,0,h < 0.15,p.big);
} });
kind('nb_doll', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var t = p.t, i, b = p.bt, dir = p.dir, calm = V.calmN, a = fade(f,0.07,0.22);
  var dt = p.strike == null ? -1 : t - p.strike, hit = dt < 0 ? 0 : u01(1 - dt * 5);
  var lift = p.next < 3 ? 0.3 + (calm ? 0 : 0.36 * u01((b[p.next] - t) * 8)) :
    p.fin ? 0.38 * out((dt - 0.1) * 5) : out((t - (p.strike || b[2]) - 0.08) * 5.8) * out((b[p.next] - t) * 5);
  var angle = -(calm ? 0.42 : 1.35) * lift;
  g.translate(x,y); g.scale(dir,1); g.globalAlpha = a;
  for (i = p.next; i < 3; i++) {
    var q = calm ? 0 : u01((t - b[i] + 0.13) / 0.13), dy = (i - 1) * 8 - 8, start = Math.min(31, p.tx - 5);
    nbSpike(g,start + (p.tx - start) * q,dy + (p.ty - dy) * q,Math.atan2(p.ty - dy,p.tx) + (1 - i) * 0.25,q > 0,p.big);
  }
  // 붉은 실로 묶은 짚단. 마지막에만 실이 풀리며 짚이 흩어진다.
  if (p.next >= 3) {
    var rip = p.fin && !calm ? out(dt * 2.6) : 0;
    g.save(); g.translate(16,-7 + hit * 2); g.scale(1, (1 - hit * 0.28) * (calm ? 1 : out((t - b[2]) * 7)));
    g.fillStyle = nbInk; g.fillRect(-9,4,18,5); g.fillStyle = nbGold; g.fillRect(-8,5,16,3);
    g.fillStyle = '#ffefaf'; g.fillRect(-8,5,16,1);
    for (i = -4; i <= 4; i++) {
      g.save(); g.translate(i * (1.2 + rip * 4),rip * (16 - 34 * hs(i,6))); g.rotate(i * (-0.025 + rip));
      g.fillStyle = nbInk; g.fillRect(-1.6,0,3.2,16 + i % 3);
      g.fillStyle = i % 2 ? nbGold : '#c7742f'; g.fillRect(-1,1,2,14 + i % 3);
      g.fillStyle = '#fff4ab'; g.fillRect(-1,1,1,8); g.restore();
    }
    g.globalAlpha = a * (1 - rip); g.fillStyle = nbInk; g.fillRect(-6,5,12,4);
    g.fillStyle = nbPink; g.fillRect(-5,6,10,2); g.fillStyle = nbWhite; g.fillRect(-4,6,4,1); g.restore();
  }
  g.translate(-5,-17);
  if (!calm && !V.lite && (hit || p.next >= 3 && !p.fin && t > b[p.next] - 0.16)) {
    g.beginPath(); g.arc(0,0,27,-1.48,angle); g.lineTo(18*cos(angle),18*sin(angle)); g.quadraticCurveTo(25,-17,2,-27); g.closePath();
    g.globalAlpha = a * 0.5 * (hit || 1); g.fillStyle = p.big ? nbInk : nbPink; g.fill();
    g.lineWidth = 1.4; g.strokeStyle = nbWhite; g.stroke(); g.globalAlpha = a;
  }
  g.rotate(angle);
  // 쇠망치 (8.9.33 붓의 결): 감개 두른 나무 자루와 양쪽으로 벌어진 쇠머리. 어두운 테 · 쇳빛 · 밝은 모서리
  g.lineJoin = 'round'; var hc = p.big ? '#6a3a62' : '#697199', hl = p.big ? nbPink : '#ccedff';
  if (K.G && hit) K.G.glow(g, 21, 0, 22, p.big ? nbPink : nbWhite, 0.6 * hit);
  nbRR(g, -7, -3, 25, 6, 2.4); g.strokeStyle = nbInk; g.lineWidth = 2; g.stroke(); g.fillStyle = '#b85036'; g.fill(); g.fillStyle = '#ffac79'; g.fillRect(-5, -2.2, 21, 1.4);
  g.fillStyle = nbGold; g.fillRect(-5, -2.4, 2.4, 4.8); g.fillRect(10, -2.4, 3, 4.8); g.fillStyle = nbInk; for (i = -1; i < 9; i += 3) g.fillRect(i, -2.4, 0.9, 4.8);
  g.beginPath(); g.moveTo(16, -7); g.lineTo(13, -9); g.lineTo(13, -13.4); g.lineTo(29, -13.4); g.lineTo(29, -9); g.lineTo(26.4, -7); g.lineTo(26.4, 7); g.lineTo(29, 9); g.lineTo(29, 13.4); g.lineTo(13, 13.4); g.lineTo(13, 9); g.lineTo(16, 7); g.closePath();
  g.strokeStyle = nbInk; g.lineWidth = 2.2; g.stroke(); g.fillStyle = hc; g.fill();
  g.fillStyle = hl; g.fillRect(14, -12.4, 14, 1.8); g.fillRect(14, 9.6, 14, 1.4); g.fillRect(17, -7, 2, 14); g.fillStyle = nbInk; g.globalAlpha *= 0.35; g.fillRect(23, -12, 5, 24); g.globalAlpha /= 0.35;
  nbRR(g, 18.6, -3.4, 6, 6.8, 1.6); g.fillStyle = nbInk; g.fill(); nbRR(g, 19.6, -2.4, 4, 4.8, 1); g.fillStyle = nbGold; g.fill();
} });
// 타격점에서 울리는 세 겹의 파문. 각성의 두 번째 벼락은 밀려난 몸까지 이어진다.
// 이어받은 바퀴: 못을 크게. 인형과 적을 잇는 붉은 줄이 팽팽하게 떨리고, 내리치면 몸속에서 가시 못이 사방으로 터져 나온다. 각성은 검은 번개가 겹친다. 뒤에는 짚이 흩날려 내리고 붉은 자리가 심장처럼 뛴다
kind('nb_echo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5, o = follow(V, p), t = f * p.dur, cx = o[0], cy = o[1] - 4, i, calm = V.calmN, R = (p.fin ? (p.big ? 82 : 72) : 48), k = calm ? 1 : G.back(u01(t / 0.08)), a = 1 - u01((t - p.dur * 0.5) / (p.dur * 0.5)), n = V.lite ? 7 : 13; if (!G || !B) return;
  var am = 9 * Math.max(0, 1 - t / 0.35); B.rib(g, B.tr(function (u) { return [p.sx + (cx - p.sx) * u, p.sy + (cy - p.sy) * u + sin(u * PI * 5) * am * sin(time * 90) - 6 * sin(u * PI)]; }, 0, 1, 24), function (z) { return 1.4 + 0.6 * sin(z * 20); }, [nbPink, '#ff8aa8', nbWhite], a, 1);      // 팽팽히 떨리는 줄
  if (t < 0.16) G.glow(g, cx, cy, R * 0.9, '#ffd0dc', (1 - t / 0.16) * 0.8); G.glow(g, cx, cy, R * 0.8, nbPink, 0.6 * a);
  for (i = 0; i < n; i++) { var an = i / n * TAU + 0.3 * hs(i, 3) + p.ang, L = R * (0.6 + 0.55 * hs(i, 5)) * k * (1 + 0.25 * (1 - a)), c = cos(an), s = sin(an) * 0.88, w = (p.fin ? 5.4 : 3.8) * (0.7 + 0.5 * hs(i, 7)); g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; g.beginPath(); g.moveTo(cx - s * w, cy + c * w); g.lineTo(cx + c * L * 0.5 - s * w * 0.7, cy + s * L * 0.5 + c * w * 0.7); g.lineTo(cx + c * L, cy + s * L); g.lineTo(cx + c * L * 0.5 + s * w * 0.7, cy + s * L * 0.5 - c * w * 0.7); g.lineTo(cx + s * w, cy - c * w); g.closePath(); g.strokeStyle = nbPink; g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#1c0c18'; g.fill(); g.fillStyle = '#8a98b8'; g.beginPath(); g.moveTo(cx - s * w * 0.5, cy + c * w * 0.5); g.lineTo(cx + c * L * 0.5 - s * w * 0.5, cy + s * L * 0.5 + c * w * 0.5); g.lineTo(cx + c * L * 0.96, cy + s * L * 0.96); g.lineTo(cx + c * L * 0.5, cy + s * L * 0.5); g.closePath(); g.fill(); g.restore(); if (t < 0.25) G.flare(g, cx + c * L, cy + s * L, 9 * (1 - t / 0.25), nbWhite, 1 - t / 0.25, i); }      // 몸속에서 터져 나오는 가시 못
  if (calm) return; if (p.big && t < 0.5) { var fk = Math.floor(time * 17); for (i = 0; i < (p.fin ? 7 : 4); i++) { var aa = i / (p.fin ? 7 : 4) * TAU + hs(fk, i), l2 = (p.fin ? 104 : 62) * (0.7 + 0.5 * hs(fk, i + 9)); B.rib(g, B.zig(cx, cy, cx + cos(aa) * l2, cy + sin(aa) * l2 * 0.85, fk * 5 + i, 10, 8), function (z) { return 4.4 * (1 - z) + 0.4; }, [nbPink, '#0a0408', null], 1 - t / 0.5); } }
  for (i = 0; i < 2; i++) { var q = u01((t - i * 0.07) / 0.45); if (q < 1) G.ring(g, cx, cy, 10 + R * 1.5 * out(q), i ? nbPink : nbWhite, (1 - q) * (1 - q), { w: (p.fin ? 6 : 4) * (1 - q) + 0.7, sq: 0 }); } G.sparks(g, cx, cy, u01(t / 0.5), 7, '#ff9ab8', { n: V.lite ? 7 : 16, r: R, up: 0.5, len: 8, w: 1.5 });
} });
// 8.9.32 다듬기 (붓은 K.G): 대상의 발밑이 어둡게 물들고, 못이 박힐 때마다 분홍 고리가 인다. 인형을 내리치면 박힌 자리에서 울림이 겹겹이 퍼지고 (각성은 검은 번개가 튄다), 분홍빛이 천천히 식는다
kind('nb_res', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 적의 발밑: 저주가 번진 붉은 자리. 못이 박힐 때마다 번지고, 울린 뒤에는 심장처럼 뛰며 식는다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), x = o[0], y = o[1] + 6, t = p.t, i, n = p.nl.length, last = p.st.length ? t - p.st[p.st.length - 1] : -1, hot = last < 0 ? 0.5 : 1 - u01((last - 0.8) / 2.6), end = u01((p.dur - t) / 0.9), R = last >= 0 ? 48 : 12 + 9 * n, bt = V.calmN ? 0 : Math.pow(Math.max(0, sin(t * 6.4)), 8) + 0.6 * Math.pow(Math.max(0, sin(t * 6.4 - 0.8)), 8); g.globalAlpha *= Math.min(1, t * 9) * end;
  B.blot(g, x, y, R * (1 + 0.05 * bt), V.calmN ? 0 : time, 8, ['#14040c', '#1e0712'], 0.78 * (0.35 + 0.65 * hot), 0.14); G.glow(g, x, y, R * (1 + 0.25 * bt), nbPink, (0.3 + 0.4 * bt) * hot, 0.5); for (i = 0; i < n; i++) { var ag = t - p.nl[i]; if (ag < 0.35) G.ring(g, x, y, 6 + 34 * out(ag / 0.35), nbPink, Math.pow(1 - ag / 0.35, 2), { w: 3 }); }
  if (last >= 0) { B.crk(g, x, y, 66, 101, 0.9 * (0.4 + 0.6 * hot), hot * (0.6 + 0.4 * bt), nbPink, '#ffe0e8', { n: 9, r0: out(u01(last / 0.12)) }); if (last > 0.4) G.ring(g, x, y, 20 + 46 * ((t * 1.02) % 1), nbPink, (1 - (t * 1.02) % 1) * 0.7 * hot, { w: 2 }); }
} });
both('nobara', function (big) { var Bt = S('nobara', big).beats, fin = Bt[Bt.length - 1];
  return { motion: big ? '못 셋을 박고 인형을 두 번 내리치기' : '못 셋을 박고 짚 인형을 내리치기',
    cast: function (c) {
      open(c, '#e85a8a', fin + 1.6, 'swoosh'); c.nails = [];
      var t0 = DS.ultMotion && DS.ultMotion.castTarget ? DS.ultMotion.castTarget(c) : null; c.nbR = c.fx('nb_res', { x: c.cx, y: c.cy, tid: t0, lx: c.cx, ly: c.cy, big: big, nl: [], st: [], dur: fin + 4.4 }); K.G.buzz(c, 12);
      var dir = c.dx < 0 ? -1 : 1;
      c.straw = c.fx('nb_doll', { x:c.ux, y:c.uy, dir:dir, bt:Bt, next:0, big:big, tx:(c.cx-c.ux)*16*dir, ty:(c.cy-c.uy)*16-4, dur:fin+0.5 });
    },
    cancel: function (c) { if (c.straw) c.straw.dur = c.straw.t; c.nails.forEach(function (n) { n.dur = n.t; }); if (c.nbR) c.nbR.t = c.nbR.dur; },
    beat: function (c, i, L) {
      var id = (c.ids || [])[0], q = id != null ? c.pos(id) : null, s = c.straw;
      if (s) s.next = i + 1;
      if (i < 3) {
        if (q) {
          var n = c.fx('nb_nail', { x:q[0], y:q[1], tid:id, lx:q[0], ly:q[1], ang:c.ang+(1-i)*0.65*(c.dx < 0 ? -1 : 1), big:big, dur:fin-Bt[i]+0.36 });
          if (n) c.nails.push(n);
        }
        if (c.nbR) { c.nbR.nl.push(c.nbR.t); if (id != null) c.nbR.tid = id; }
        c.sfx('tap').shake(0.1).stop(0.02); K.G.buzz(c, 18); return;
      }
      if (s) { s.strike = s.t; s.fin = L; }
      if (c.nbR) c.nbR.st.push(c.nbR.t);
      c.sfx(L ? 'slam' : 'hit').boom('slam').shake(L ? (big ? 0.45 : 0.34) : 0.24).stop(L ? 0.07 : 0.04).light(c.cx, c.cy, 44, nbWhite, 0.8, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) c.fx('nb_world', { x: c.cx, y: c.cy, big: big, m: 'nail', dust: '#e8d0c8', dur: 3.8 }); if (L) c.flash(nbWhite, 0.07).wash(nbPink, 0.06, 0.7);
      if (!q) return;
      c.nails.forEach(function (n) { if (n.tid === id) n.ring = n.t; });
      c.fx('nb_echo', { x:q[0], y:q[1], tid:id, lx:q[0], ly:q[1], ang:c.ang, sx:s ? s.x*16+8+s.dir*16 : c.ux*16+8, sy:s ? s.y*16+1 : c.uy*16+8, big:big, fin:L, dur:L ? 0.62 : 0.4 });
      c.burst(q[0], q[1] - 0.6, big ? ['#1a0a18', '#e85a8a', '#ffffff'] : ['#e85a8a', '#ffe0ec'], 8, { spd: 60, up: 30, life: 0.4 });
    } };
});

// ── 이누마키 (이어받은 바퀴에 새로 그림): 한마디가 겹겹의 굵은 소리 결이 되어 겨눈 쪽으로 밀려간다 → 닿은 적 둘레의 공기가 보랏빛 유리처럼 굳는다 → 소리가 다시 울릴 때마다 유리에 금이 간다 → 마지막 한마디에 모두 산산이 깨져 조각이 흩날린다
//    → 허공에 금 간 자국이 남았다 아문다 ──
var IM = { w: '#ffffff', v: '#9a7aff', vd: '#2c1c5a', vl: '#e8deff', k: '#120c22' };
function imShard(g, x, y, r, rot, i, a) { g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; var P = [[-r * 0.9, r * 0.25], [-r * 0.2, -r * (0.8 + 0.4 * hs(i, 3))], [r * (0.7 + 0.4 * hs(i, 5)), -r * 0.1], [r * 0.15, r * 0.8]]; g.beginPath(); P.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); g.fillStyle = 'rgba(154,122,255,0.55)'; g.fill(); g.strokeStyle = '#e8deff'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.moveTo(P[0][0], P[0][1]); g.lineTo(P[1][0], P[1][1]); g.lineTo(0, 0); g.fill(); g.restore(); }
kind('in_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 소리 결: 입 앞에서 부채꼴로 밀려가는 굵은 호 다섯 (가장자리가 떨린다). 마지막은 화면 끝까지
  var G = K.G, B = K.B5; if (!G || !B) return; var hx = x + cos(p.an) * 8, hy = y - 11, i, n = p.fin ? 7 : 5, RR = p.fin ? 215 : 128; for (i = 0; i < n; i++) { var q = u01(f * 1.35 - i * (p.fin ? 0.07 : 0.085)); if (q <= 0 || q >= 1) continue; var R = 12 + RR * out(q), sp = (p.fin ? 1.25 : 0.82) * (0.7 + 0.3 * q), al = (1 - q) * (1 - 0.5 * q), P = B.tr(function (u) { var an = p.an - sp + 2 * sp * u, r = R + 2.2 * (1 - q) * sin(u * 15 + time * 30 + i); return [hx + cos(an) * r, hy + sin(an) * r * 0.86]; }, 0, 1, 40); var wf = function (z) { return (8.5 * (1 - q) + 1.2) * Math.pow(sin(PI * z), 0.8); }; B.rib(g, P, function (z) { return wf(z) + 1.6; }, [IM.k, IM.vd, null], 0.5 * al); B.rib(g, P, wf, [IM.v, i % 2 ? IM.v : '#c8b4ff', '#ffffff'], 0.95 * al, 1); }
  if (f < 0.3) { G.glow(g, hx, hy, 34, IM.vl, (1 - f / 0.3) * 0.9); G.flare(g, hx + cos(p.an) * 6, hy + sin(p.an) * 6, 26 * (1 - f / 0.3), '#ffffff', 1 - f / 0.3, 0.4); }
} });
kind('in_stone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 굳은 공기: 적을 가둔 육각 유리 기둥 (속이 비친다). 박자마다 금이 번지고, p.brk 에 산산이 깨진다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, cx = o[0], by = o[1] + 12, br = t - p.brk, k = V.calmN ? 1 : G.back(u01(t / 0.14)), W = 15, H = 44 * k, i, j, seg = p.brk / 3, cr = Math.min(3, 1 + Math.floor(t / seg)), pl = 1 - u01((t - Math.floor(t / seg) * seg) / 0.16);
  if (br < 0) { g.save(); G.soft(g, cx, by, 23, IM.k, 0.7, 0.45); G.glow(g, cx, by, 24, IM.v, 0.3 + 0.3 * pl, 0.5); var X = [[-W, -3], [-W * 0.5, 4], [W * 0.5, 4], [W, -3], [W * 0.5, -9], [-W * 0.5, -9]], F = [[0, 1, 0.3], [1, 2, 0.13], [2, 3, 0.36]], sh = pl * 1.6 * sin(time * 90); g.translate(cx + sh, by); g.lineJoin = 'round';
    F.forEach(function (q) { var a = X[q[0]], b = X[q[1]], gr = g.createLinearGradient(0, -H, 0, 0); gr.addColorStop(0, 'rgba(232,222,255,' + (q[2] * 0.2 + 0.04) + ')'); gr.addColorStop(1, 'rgba(110,80,220,' + q[2] * 0.35 + ')'); g.fillStyle = gr; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(b[0], b[1] - H); g.lineTo(a[0], a[1] - H); g.closePath(); g.fill(); g.strokeStyle = '#d8c8ff'; g.lineWidth = 1.1; g.stroke(); }); g.beginPath(); X.forEach(function (q) { g.lineTo(q[0], q[1] - H); }); g.closePath(); g.fillStyle = 'rgba(226,214,255,0.14)'; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-W * 0.38, -H + 7, 2.6, H - 12); g.fillRect(-W * 0.14, -H + 7, 1, H - 16);
    for (j = 0; j < cr * 2; j++) { var ax = (hs(j, p.sd) - 0.5) * W * 1.1, ay = -H * (0.25 + 0.5 * hs(j, p.sd + 3)); for (i = 0; i < 3; i++) { var an = hs(i + j * 3, p.sd + 5) * TAU; B.rib(g, B.zig(ax, ay, ax + cos(an) * 12, ay + sin(an) * 15, i + j * 3 + p.sd, 3, 4), function (z) { return 0.95 * (1 - z) + 0.2; }, [IM.vd, '#ffffff', null], 0.95); } } g.restore(); if (pl > 0) G.ring(g, cx, by - H * 0.5, 12 + 30 * (1 - pl), IM.vl, pl, { w: 2.4, sq: 0 }); return; }
  var q = u01(br / 0.85); if (q >= 1 || V.calmN) return; if (br < 0.13) G.glow(g, cx, by - 20, 34, IM.v, (1 - br / 0.13) * 0.6); for (i = 0; i < (V.lite ? 7 : 15); i++) { var a2 = hs(i, p.sd + 1) * TAU, D = (20 + 50 * hs(i, p.sd + 3)) * out(q), hh = 16 + 44 * hs(i, p.sd + 5); imShard(g, cx + cos(a2) * D, by - 18 + sin(a2) * D * 0.5 - hh * 4 * q * (1 - q) * 0.8 + 24 * q * q, 3.6 + 5.6 * hs(i, p.sd + 7), a2 + q * (5 + 6 * hs(i, 9)), i, 1 - q * q); } G.ring(g, cx, by, 8 + 46 * out(q), IM.v, (1 - q) * (1 - q), { w: 5 * (1 - q) + 0.6 }); G.sparks(g, cx, by - 18, q, p.sd + 6, '#ffffff', { n: 9, r: 46, up: 0.6, len: 7, w: 1.4 });
} });
kind('b5in_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 땅에 보랏빛 유리가 거미줄처럼 깨져 깔렸다가 아물고, 유리 조각이 천천히 떠올라 사라진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, a = u01(t / 0.08) * (1 - u01((t - 2.2) / 1.6)), i, j, k = out(u01(t / 0.14)), S = B.scr(V), cy = y + 7; G.soft(g, x, y + 6, 60, IM.k, 0.45 * a, 0.5); G.glow(g, x, cy, 70, IM.v, 0.45 * a, 0.48); for (i = 1; i < 4; i++) { var P6 = []; for (j = 0; j <= 9; j++) { var a6 = j / 9 * TAU + 0.5 * hs(j % 9, 3), r6 = i * 19 * k * (0.85 + 0.3 * hs(j % 9, i)); P6.push([x + cos(a6) * r6, cy + sin(a6) * r6 * 0.46]); } B.rib(g, P6, function () { return 1; }, [IM.vd, '#c4b2ff', null], a * 0.8); } for (i = 0; i < 9; i++) { var an = i / 9 * TAU + 0.5 * hs(i, 3), L = (58 + 46 * hs(i, 5)) * k * (0.3 + 0.7 * a), P = B.zig(x + cos(an) * 5, cy + sin(an) * 5, x + cos(an) * L, cy + sin(an) * L * 0.46, i + 11, 10, 7); B.rib(g, P, function (z) { return 1.9 * (1 - z) + 0.2; }, [IM.vd, '#c4b2ff', '#ffffff'], a * 0.85); for (j = 3; j < 8; j += 3) { var c = P[j], a2 = an + (j % 2 ? 0.9 : -0.9), l2 = L * 0.28; B.rib(g, B.zig(c[0], c[1], c[0] + cos(a2) * l2, c[1] + sin(a2) * l2 * 0.46, i * 3 + j, 4, 4), function (z) { return 0.9 * (1 - z) + 0.15; }, [IM.vd, '#c4b2ff', null], a * 0.8); } }
  if (!V.calmN) for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (t * (0.18 + 0.14 * hs(i, 7)) + 0.15 * hs(i, 9)), px = x + (hs(i, 11) - 0.5) * 190, py = y + 8 - 30 * hs(i, 13) - (y - S.y0) * 1.1 * q; imShard(g, px + 6 * sin(time + i), py, 2.4 + 3.6 * hs(i, 15), time * (0.6 + hs(i, 17)) + i, i, Math.min(1, t * 4) * u01((p.dur - t) / 1) * 0.9); }
} });
both('inumaki', function (big) { var Bt = S('inumaki', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '확성기로 굳히고 한마디로 깨뜨리기' : '확성기 한마디로 적 넷을 굳히기',
    cast: function (c) { open(c, '#c8d0e0', Z + 1.4, 'chant'); K.G.buzz(c, 12); },
    beat: function (c, i, L) { c.fx('in_ring', { x: c.ux, y: c.uy, an: c.ang, fin: L, dur: L ? 0.95 : 0.7 }); if (L) c.fx('in_world', { x: c.cx, y: c.cy, big: big, dust: '#d8c8ff', dur: 3.8 }); if (L) c.fx('b5in_wave', { x: c.cx, y: c.cy, dur: 4.2 });
      if (!i) { c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '터져라!' : '멈춰!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.8 }); c.inS = [];
        (c.ids || []).slice(0, 4).forEach(function (id, k) { var q = c.pos(id); if (q) c.inS.push(c.fx('in_stone', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sd: k + 1, brk: Z - Bt[0], dur: Z - Bt[0] + 0.95 })); }); }
      else (c.inS || []).forEach(function (s) { if (s) s.brk = s.t + Z - Bt[i]; });
      c.sfx(L ? 'boom' : 'chant').boom(L ? 'iceBreak' : 'hf_note').shake(L ? (big ? 0.46 : 0.36) : 0.18).stop(L ? 0.08 : 0.03).light(c.cx, c.cy, 50, IM.v, L ? 0.9 : 0.5, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) { c.boom('slam').flash(IM.w, 0.07).wash(IM.v, 0.08, 0.9); c.at(0.24, function (c2) { c2.shake(0.18); }); } } };
});

// ── 메구미 (이어받은 바퀴에 새로 그림): 그림자가 발밑에서 흘러가 고이고, 그 안에서 두 눈이 뜬다 → 그림자 늑대의 큰 머리가 솟구쳐 이빨로 문다 → 먹물이 왕관처럼 튄다
//    → 웅덩이가 남아 눈이 떴다 감고 발자국이 둘레로 번진다. 각성은 두꺼비가 뛰어올라 혀로 후리고, 웅덩이 둘레에 그림자 나무가 자란다 ──
var MGS = { k: '#05060d', d: '#151a33', m: '#2b3566', b: '#6f86ff', l: '#e8f0ff' }, MGC = ['#4a5cc0', '#07080f', '#232b55'];
kind('mg_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, grow = V.calmN ? 1 : out(u01(t / 0.35)), fin = p.fat != null ? t - p.fat : -1, tm = V.calmN ? 0 : time, i, q, an, R = p.r * (grow + (fin >= 0 ? 0.32 * out(u01(fin / 0.3)) : 0)), end = u01((p.dur - t) / 1.1), fx0 = p.from[0], fy0 = p.from[1] + 2, j;
  y += 4; g.globalAlpha *= Math.min(1, t * 8);
  if (t < 1.1) { var P = [], dx = x - fx0, dy = y - fy0, hd = out(u01(t / 0.32)), tl = u01((t - 0.45) / 0.6); for (i = 0; i <= 14; i++) { q = tl + (hd - tl) * i / 14; P.push([fx0 + dx * q + sin(q * 9 + tm * 5) * 4 * sin(q * PI), fy0 + dy * q + sin(q * 7 - tm * 4) * 3 * sin(q * PI)]); } if (hd > tl + 0.02) B.rib(g, P, function (k) { return 2.5 + 6 * k; }, MGC, 0.95); }
  B.blot(g, x, y, R * (0.4 + 0.6 * end), tm, 3, [MGS.k, MGS.k], 0.9 * end, 0.12);
  g.save(); g.globalAlpha *= end; G.glow(g, x, y, R * 0.95, MGS.b, 0.16 + (fin >= 0 ? 0.3 * (1 - u01(fin / 1.2)) : 0), 0.45);
  for (i = 0; i < 3; i++) { q = ((tm * 0.45 + i / 3) % 1); G.ring(g, x, y, R * (0.12 + 0.8 * q), MGS.b, (1 - q) * 0.5, { w: 1, core: false }); }
  // 웅덩이 속에서 떴다 감는 두 눈
  for (i = 0; i < (V.lite ? 2 : 4); i++) { q = fin < 0 ? (i ? 0 : sin(u01((t - 0.18) / 0.4) * PI)) : sin(u01(((fin * 0.55 + i * 0.27) % 1) / 0.7) * PI); if (!(q > 0.02) || (fin >= 0 && fin < 0.5)) continue; an = i * 2.3 + 0.4; var ex = x + (fin < 0 ? 0 : cos(an) * R * 0.5), ey = y + (fin < 0 ? 0 : sin(an) * R * 0.22), es = fin < 0 ? 1.7 : 1; for (j = -1; j <= 1; j += 2) { G.glow(g, ex + j * 5 * es, ey, 6 * es, MGS.b, 0.7 * q); g.fillStyle = MGS.l; g.beginPath(); g.moveTo(ex + j * 2 * es, ey + 1.2 * es * q); g.lineTo(ex + j * 7.6 * es, ey - 2.4 * es * q); g.lineTo(ex + j * 6 * es, ey + 1.4 * es * q); g.closePath(); g.fill(); } }
  // 둘레로 번져 나가는 발자국
  if (fin > 0.35) for (i = 0; i < (V.lite ? 6 : 11); i++) { q = fin - 0.35 - i * 0.11; if (q < 0) continue; an = -0.5 + i * 0.62; var pr = R * (1.12 + (i % 2) * 0.1 + i * 0.012), px = x + cos(an) * pr, py = y + sin(an) * pr * 0.5, al = Math.min(1, q * 6) * (1 - u01((q - 1.5) / 1.4)); g.save(); g.globalAlpha *= 0.85 * al; g.translate(px, py); g.scale(1.25, 0.85); g.rotate(an + PI); g.fillStyle = MGS.k; g.beginPath(); g.ellipse(0, 1.5, 2.9, 2.5, 0, 0, TAU); g.fill(); for (j = -1.5; j <= 1.5; j++) { g.beginPath(); g.ellipse(j * 1.9, -2.6 + Math.abs(j) * 0.7, 0.95, 1.5, j * 0.2, 0, TAU); g.fill(); } g.restore(); if (q < 0.25) G.glow(g, px, py, 8, MGS.b, (1 - q / 0.25) * 0.6, 0.5); }
  g.restore();
  if (fin >= 0) for (i = 0; i < 2; i++) { q = u01((fin - i * 0.1) / 0.55); if (q > 0 && q < 1) G.ring(g, x, y, R * (0.5 + 1.5 * out(q)), i ? MGS.b : MGS.l, (1 - q) * (1 - q), { w: (5 - i * 2) * (1 - q) + 0.6 }); }
  if (!V.lite && !V.calmN && fin > 0.3) G.embers(g, x, y + R * 0.3, R * 2, R * 2.4, tm, 9, MGS.b, 14, 0.8 * end);
} });
// 늑대 머리 (오른쪽을 본다. 목 밑동이 0, 0): 어두운 몸에 푸른 테, 곤두선 털, 벌어지는 아래턱, 흰 이빨과 가늘게 뜬 눈
function mgFoot(g, x, y, w, a) { var i; for (i = -2; i <= 2; i++) K.G.soft(g, x + i * w * 0.42, y - (i % 2 ? 3 : 0), w * 0.5, MGS.k, a, 0.5); }      // 몸의 밑동이 웅덩이에 잠기게 먹빛으로 푼다
function mgHead(g, jaw, k, glow) {
  var i, H = [[-30, 2], [-36, -14], [-27, -19], [-37, -30], [-25, -34], [-33, -47], [-19, -49], [-20, -62], [-22, -80], [-7, -65], [-3, -66], [3, -83], [9, -61], [19, -56], [30, -51], [45, -46], [54, -45], [58, -41], [56, -36], [48, -35], [34, -34], [20, -33], [8, -29], [6, -20], [13, -14], [8, -8], [16, 2]];
  function shp(P) { g.beginPath(); P.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
  g.save(); g.lineJoin = 'round';
  g.save(); g.translate(8, -31); g.rotate(jaw); var J = [[-8, -4], [6, 0], [22, 1], [38, 0], [43, 2], [41, 7], [26, 10], [10, 12], [-4, 13], [-10, 6]]; shp(J); g.strokeStyle = MGS.b; g.lineWidth = 1.7; g.stroke(); g.fillStyle = MGS.k; g.fill(); g.fillStyle = '#5a1838'; g.beginPath(); g.moveTo(-2, 1); g.lineTo(30, 2); g.lineTo(12, 6); g.closePath(); g.fill();
  g.fillStyle = '#f4f8ff'; for (i = 0; i < 5; i++) { var bx = 10 + i * 6.6, th = i === 4 ? 9 : 5 + (i % 2) * 1.5; g.beginPath(); g.moveTo(bx - 2.3, 1.5); g.lineTo(bx + 0.6, 1 - th); g.lineTo(bx + 2.3, 1.5); g.closePath(); g.fill(); } g.restore();
  shp(H); g.strokeStyle = MGS.b; g.lineWidth = 1.8; g.stroke(); g.fillStyle = MGS.k; g.fill();
  g.fillStyle = MGS.d; shp([[-24, -4], [-28, -18], [-20, -24], [-26, -36], [-16, -40], [-14, -54], [4, -57], [18, -52], [10, -46], [-4, -42], [-6, -28], [-12, -18], [-10, -4]]); g.fill();
  g.fillStyle = MGS.m; shp([[10, -58], [20, -54.5], [46, -45], [54, -43], [40, -42], [22, -49], [10, -54]]); g.fill(); shp([[-19, -76], [-15, -62], [-9, -64]]); g.fill(); shp([[3, -79], [1, -64], [7, -62]]); g.fill();
  g.strokeStyle = MGS.m; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(-26 + i * 4, -12 - i * 6); g.lineTo(-18 + i * 4, -18 - i * 6.5); } g.stroke();      // 털결
  g.fillStyle = '#f4f8ff'; for (i = 0; i < 5; i++) { var ux = 21 + i * 7.2, uh = i === 4 ? 12 : i === 3 ? 7 : 5 + (i % 2); g.beginPath(); g.moveTo(ux - 2.6, -35); g.lineTo(ux + 0.4, -35 + uh); g.lineTo(ux + 2.6, -35.6); g.closePath(); g.fill(); }
  if (glow) K.G.glow(g, 21, -50, 15, MGS.b, glow); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(14, -49); g.lineTo(26, -49.5); g.lineTo(21, -46.4); g.closePath(); g.fill(); g.restore();
}
kind('mg_maw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 웅덩이에서 솟구친 늑대 머리가 문다. hit = 무는 때
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, h = p.hit, s = p.s, k = p.big ? 1.42 : 1.26, up = out(u01((t - h + 0.3) / 0.22)), bite = u01((t - h + 0.06) / 0.07), sink = u01((t - h - (p.big ? 0.14 : 0.24)) / (p.big ? 0.22 : 0.28)), i, q, an; if (t < h - 0.3) return; y += 6;
  if (V.calmN) { up = 1; bite = 1; }
  if (sink < 1) { g.save(); g.beginPath(); g.rect(x - 200, V.cam.y - 20, 400, y + 10 - V.cam.y + 20); g.clip();      // 땅 아래는 가린다 (웅덩이 속으로 가라앉는다)
    g.translate(x - s * 32, y + 90 * (1 - up) + 100 * sink * sink); g.scale(s * k, k * (1 + 0.16 * (1 - bite) * up)); g.rotate(-0.34 * (1 - bite) * up + 0.24 * bite); g.globalAlpha *= 1 - sink * 0.5;
    for (i = 0; i < 5; i++) { var P = [], j; for (j = 0; j <= 8; j++) { q = j / 8; P.push([-34 + i * 11 + sin(q * 5 + time * 7 + i) * 4 * q - 14 * q, 4 - q * (26 + 9 * (i % 3))]); } B.rib(g, P, function (z) { return 5 * (1 - z); }, [MGS.b, MGS.k, null], 0.9); }
    mgHead(g, 0.86 * (1 - bite) * up + 0.05 + (bite >= 1 && !sink ? 0.05 * sin(time * 30) : 0), k, 0.9); g.restore(); mgFoot(g, x - s * 36, y + 4, 46, (1 - sink) * up); }
  q = (t - h + 0.06) / 0.5; if (q > 0 && q < 1) { var c = u01(q / 0.14), al = 1 - u01((q - 0.3) / 0.7), cy = y - 16; g.save(); g.globalAlpha *= al; for (an = -1; an <= 1; an += 2) for (i = -3; i <= 3; i++) { var fx1 = x + i * 11.5, off = (22 + (3 - Math.abs(i)) * 5) * (1 - c * c) + 1, len = 17 - Math.abs(i) * 2.4, fy = cy + an * off; G.glow(g, fx1, fy + an * len * 0.5, 8, MGS.b, 0.5); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(fx1 - 4.4, fy + an * len); g.quadraticCurveTo(fx1 - 1, fy + an * len * 0.4, fx1 + (i < 0 ? 1 : -1), fy - an * 3); g.quadraticCurveTo(fx1 + 1.6, fy + an * len * 0.4, fx1 + 4.4, fy + an * len); g.closePath(); g.fill(); } g.restore(); }      // 맞물리는 이빨
  q = (t - h) / 0.75; if (q > 0 && q < 1 && !V.calmN) { var R = p.r, n = V.lite ? 9 : 19;
    if (q < 0.22) G.glow(g, x, y - 14, 46, MGS.l, (1 - q / 0.22) * 0.7);
    for (i = 0; i < n; i++) { an = i / n * TAU + hs(i, 2) * 0.3; var d = R * (0.75 + (0.5 + 0.7 * hs(i, 3)) * q), hh = (46 + 50 * hs(i, 5)), z0 = Math.max(0, q - 0.13), D = []; for (j = 0; j <= 6; j++) { var qq = z0 + (q - z0) * j / 6, dd = R * (0.75 + (0.5 + 0.7 * hs(i, 3)) * qq); D.push([x + cos(an) * dd, y + sin(an) * dd * 0.46 - hh * 4 * qq * (1 - qq)]); } B.rib(g, D, function (z) { return (1.2 + 3.6 * hs(i, 7)) * z * (1 - q * 0.6); }, [MGS.b, MGS.k, MGS.m], 1 - q * q); } }
} });
kind('mg_leap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성 둘째 박: 그림자 두꺼비가 뛰어올라 혀를 후린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, h = p.hit, s = p.s; if (t < h - 0.26) return; var up = out(u01((t - h + 0.26) / 0.22)), sink = u01((t - h - 0.2) / 0.24), lick = u01((t - h + 0.05) / 0.09) * (1 - u01((t - h - 0.16) / 0.16)), i, j, q, an; y += 6; if (V.calmN) up = 1;
  if (sink < 1) { g.save(); g.beginPath(); g.rect(x - 200, V.cam.y - 20, 400, y + 12 - V.cam.y + 20); g.clip(); g.translate(x, y - 12 + 84 * (1 - up) + 90 * sink * sink - 14 * sin(up * PI)); g.scale(s * 1.05, 1.05 * (1 + 0.1 * (1 - up))); g.globalAlpha *= 1 - sink * 0.5; g.lineJoin = 'round';
    function body(m) { g.beginPath(); g.moveTo(-44 - m, 26); g.bezierCurveTo(-54 - m, -8, -42, -40 - m, -26, -45 - m); g.bezierCurveTo(-26, -58 - m, -10, -60 - m, -8, -48 - m); g.lineTo(8, -48 - m); g.bezierCurveTo(10, -60 - m, 26, -58 - m, 26, -45 - m); g.bezierCurveTo(42, -40 - m, 54 + m, -8, 44 + m, 26); g.closePath(); }
    body(0); g.strokeStyle = MGS.b; g.lineWidth = 1.8; g.stroke(); g.fillStyle = MGS.k; g.fill(); g.fillStyle = MGS.d; g.beginPath(); g.ellipse(0, -12, 30, 17, 0, 0, TAU); g.fill();
    g.fillStyle = MGS.m; for (i = 0; i < 9; i++) { g.beginPath(); g.ellipse(-36 + 72 * hs(i, 3), -38 + 22 * hs(i, 5), 2.4, 1.7, 0, 0, TAU); g.fill(); }
    for (i = -1; i <= 1; i += 2) { G.glow(g, i * 17, -49, 12, MGS.b, 0.7); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(i * 17, -49, 5.2, 4.6, 0, 0, TAU); g.fill(); g.fillStyle = MGS.k; g.beginPath(); g.ellipse(i * 17, -49, 4.4, 1.3, 0, 0, TAU); g.fill(); }
    var mo = 3 + 12 * Math.max(lick, u01((t - h + 0.1) / 0.08) * (1 - u01((t - h - 0.3) / 0.1))); g.fillStyle = '#3a1024'; g.beginPath(); g.ellipse(0, -28, 25, mo, 0, 0, TAU); g.fill(); g.strokeStyle = MGS.b; g.lineWidth = 1.2; g.stroke(); g.restore(); mgFoot(g, x, y - 8, 54, (1 - sink) * up); }
  if (lick > 0) { var T = [], sw = u01((t - h + 0.05) / 0.28), ex = x + s * (-54 + 112 * sw), ey = y - 4 + 10 * sin(sw * PI); for (j = 0; j <= 14; j++) { q = j / 14; T.push([x + (ex - x) * q * lick, y - 42 + (ey - y + 42) * q * q * lick - 16 * sin(q * PI) * lick]); } B.rib(g, T, function (z) { return 4.4 - 2 * z + (z > 0.9 ? 3.4 : 0); }, ['#4a1430', '#ff7aa0', '#ffd0dc'], 1); q = T[14]; G.flare(g, q[0], q[1], 16, MGS.l, lick, 0.5); G.glow(g, q[0], q[1], 22, '#ff9ab8', 0.7 * lick); }
  q = (t - h) / 0.7; if (q > 0 && q < 1 && !V.calmN) for (i = 0; i < 14; i++) { an = i / 14 * TAU; var D = [], z0 = Math.max(0, q - 0.12); for (j = 0; j <= 5; j++) { var qq = z0 + (q - z0) * j / 5, dd = p.r * (0.9 + 0.8 * qq); D.push([x + cos(an) * dd, y + sin(an) * dd * 0.46 - (36 + 40 * hs(i, 5)) * 4 * qq * (1 - qq)]); } B.rib(g, D, function (z) { return 3.4 * z; }, [MGS.b, MGS.k, MGS.m], 1 - q * q); }
} });
kind('mg_wood', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성 끝: 웅덩이 둘레에 그림자 나무가 화면 위까지 자라 한동안 숲을 이룬다 (적이 선 가운데는 비운다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, end = u01((p.dur - t) / 1), n = V.lite ? 4 : 7, i, j, q, S = B.scr(V); y += 2;
  for (i = 0; i < n; i++) { var sd = i % 2 ? 1 : -1, bx = x + sd * (52 + 13 * ((i >> 1) % 2) + 9 * (i >> 1)), by = y - 14 + (i % 3) * 13, H = (y - S.y0) * (0.62 + 0.45 * hs(i, 3)), gr = V.calmN ? 1 : out(u01((t - i * 0.05) / 0.5)), bend = sd * (10 + 12 * hs(i, 5)), P = [], al = 0.9 * end; if (gr <= 0) continue;
    for (j = 0; j <= 12; j++) { q = j / 12 * gr; P.push([bx - bend * q * q + sin(q * 6 + i * 2) * 3.4 + sin(time * 1.1 + i) * 2 * q, by - H * q]); }
    B.rib(g, P, function (z) { return 6.4 * (1 - z * gr) + (z < 0.1 ? 4 * (1 - z * 10) : 0) + 0.3; }, MGC, al);
    for (j = 3; j < 12; j += 1) { if (V.lite && j % 2) continue; var b = P[j], dir = j % 2 ? 1 : -1, ln = (30 - j * 1.5) * gr * u01((gr - j / 14) * 4), Q = [], m; if (ln < 3) continue; for (m = 0; m <= 5; m++) { q = m / 5; Q.push([b[0] + dir * ln * q, b[1] - ln * 0.62 * q * q - 4 * q + sin(time * 1.5 + j + i) * 1.4 * q]); } B.rib(g, Q, function (z) { return (2.5 - j * 0.14) * (1 - z) + 0.2; }, MGC, al); B.rib(g, [Q[2], [Q[2][0] + dir * ln * 0.2, Q[2][1] - ln * 0.3], [Q[2][0] + dir * ln * 0.3, Q[2][1] - ln * 0.55]], function (z) { return 1.2 * (1 - z); }, MGC, al); } }
  if (!V.lite && !V.calmN) G.embers(g, x, y, 170, y - S.y0, time * 0.7, 21, MGS.b, 22, 0.9 * end);
} });
kind('mg_tongue', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 두꺼비가 박자마다 혀를 뻗는다: 끌어당기는 고리가 안으로 조여 든다
  var G = K.G, B = K.B5; if (!G || !B) return; var R = (p.r + 0.4) * 16, a = 1 - f, q = sin(f * PI), P = [], i;
  G.ring(g, x, y + 4, R * (1 - 0.6 * out(f)), MGS.b, a * 0.8, { w: 2 * a + 1 }); G.ring(g, x, y + 4, R * (0.7 - 0.5 * out(f)), MGS.l, a * 0.5, { w: 1 });
  for (i = 0; i <= 8; i++) P.push([x + 5 + R * 0.8 * q * i / 8, y - 7 + 4 * i / 8 - 7 * sin(i / 8 * PI)]); B.rib(g, P, function (z) { return 1.7 + (z > 0.9 ? 1.6 : 0); }, ['#4a1430', '#ff7aa0', '#ffd0dc'], a); G.glow(g, P[8][0], P[8][1], 7, MGS.l, a * 0.8);
} });
both('megumi', function (big) { var Bt = S('megumi', big).beats, R = big ? 50 : 42;
  return { motion: big ? '그림자 늑대와 두꺼비를 부르기' : '그림자 웅덩이에서 늑대를 부르기',
    cast: function (c) { open(c, '#5a6aa8', big ? 3 : 2.4, 'dark'); K.G.buzz(c, 14); },
    mark: function (c, e) { var s = c.cx < c.ux ? -1 : 1, h = e.dur + Bt[0]; c.mgP = c.fx('mg_pool', { x: c.cx, y: c.cy, r: R, from: [c.ux * 16 + 8, c.uy * 16 + 8], dur: e.dur + Bt[Bt.length - 1] + 4.6 });
      c.mgW = c.fx('mg_maw', { x: c.cx, y: c.cy, r: R, s: s, big: big, hit: h, dur: h + 0.85 }); if (big) c.mgT = c.fx('mg_leap', { x: c.cx, y: c.cy, r: R, s: s, hit: e.dur + Bt[1], dur: e.dur + Bt[1] + 0.9 }); },
    cancel: function (c) { [c.mgP, c.mgW, c.mgT].forEach(function (q) { if (q) q.t = q.dur; }); },
    beat: function (c, i, L) { if (c.mgP && (!i || L)) c.mgP.fat = c.mgP.t; if (L && big) c.fx('mg_wood', { x: c.cx, y: c.cy, dur: 4 });
      c.sfx(i ? 'slam' : 'hf_roar').boom('slam').shake(L ? (big ? 0.45 : 0.36) : 0.3).stop(L ? 0.08 : 0.05).light(c.cx, c.cy, 50, MGS.b, 0.8, 0.5); if (L) c.flash(MGS.l, 0.06).wash(MGS.b, 0.07, 0.8); K.G.buzz(c, L ? [80, 40, 150] : 44);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#05060d', '#2b3566', '#e8f0ff'], 5, { spd: 60, up: 40, life: 0.45 }); }, 6); } };
});

// ── 죠고 (이어받은 바퀴에 새로 그림): 발을 구르면 땅이 갈라져 용암이 샌다 → 박자마다 적의 발밑에서 작은 화산이 솟아 불을 뿜는다 → 한가운데가 터져 불기둥이 화면 위를 넘고 불덩이가 사방으로 떨어진다
//    → 용암 밭이 부글부글 끓는다. 각성은 불타는 큰 별똥이 하늘에서 내려와 꽂힌다 ──
var JG2 = { r: '#ff4a12', rd: '#a81c08', y: '#ffe08a', k: '#120604' }, JGR = ['#160806', '#4a2a22', '#a86a4c', '#2a1410'];
kind('jg_crack', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 붉게 갈라져 끓는 용암 밭. 거품이 부풀었다 터진다
  var G = K.G, B = K.B5; if (!G || !B) return; var el = f * p.dur, up = V.calmN ? 1 : out(u01(el / 0.4)), a = Math.min(1, el * 8, (p.dur - el) / 0.9), R = 58, i, an, q, tm = V.calmN ? 0 : time, fl = 0.85 + 0.15 * sin(tm * 4); y += 4; g.globalAlpha *= a;
  B.blot(g, x, y, R * 0.95 * up, 0, 7, [JG2.k, '#120806'], 0.84, 0.08); G.glow(g, x, y, R * 1.25 * up, JG2.r, 0.2 * fl, 0.5);
  B.crk(g, x, y, R * 1.25, 12, 1, fl, '#ff4a12', '#ffe9a0', { n: 10, r0: up }); G.glow(g, x, y, R * 0.5, '#ff8a20', 0.35 * fl, 0.5);
  if (V.calmN) return;
  for (i = 0; i < (V.lite ? 4 : 9); i++) { an = hs(i, 9) * TAU; var d = R * (0.25 + 0.6 * hs(i, 11)), bx = x + cos(an) * d, by = y + sin(an) * d * 0.47; q = (tm * (0.5 + 0.35 * hs(i, 13)) + hs(i, 15)) % 1; if (q < 0.75) { var r = (3 + 4 * hs(i, 17)) * out(q / 0.75); G.glow(g, bx, by, r * 2.6, JG2.r, 0.6); g.fillStyle = '#ff6a18'; g.beginPath(); g.ellipse(bx, by, r, r * 0.8, 0, PI, TAU); g.ellipse(bx, by, r, r * 0.35, 0, 0, PI); g.fill(); g.fillStyle = JG2.y; g.beginPath(); g.ellipse(bx - r * 0.3, by - r * 0.4, r * 0.34, r * 0.22, -0.4, 0, TAU); g.fill(); } else { q = (q - 0.75) / 0.25; G.ring(g, bx, by, 3 + 9 * q, JG2.y, 1 - q, { w: 1.4 }); G.sparks(g, bx, by - 2, q, i + 3, JG2.y, { n: 5, r: 13, up: 1.5, len: 4 }); } }
  if (!V.lite) G.embers(g, x, y + R * 0.4, R * 2.2, R * 2.2, time, 13, '#ffb050', 16, 0.9);
} });
function jgCone(g, x, y, h, k, glow) {      // 작은 화산: 깎인 비탈 (어두운 쪽 · 밝은 쪽), 벌어진 주둥이와 흘러내리는 용암
  var w = h * 0.78, t = h * 0.27; h *= k; g.save(); g.translate(x, y); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-w, 3); g.lineTo(-w * 0.62, -h * 0.32); g.lineTo(-w * 0.5, -h * 0.4); g.lineTo(-t, -h); g.lineTo(t, -h * 0.96); g.lineTo(w * 0.44, -h * 0.44); g.lineTo(w * 0.7, -h * 0.3); g.lineTo(w, 3); g.quadraticCurveTo(0, 8, -w, 3); g.closePath(); g.strokeStyle = JGR[0]; g.lineWidth = 2.2; g.stroke(); g.fillStyle = JGR[1]; g.fill();
  g.fillStyle = JGR[2]; g.beginPath(); g.moveTo(-w * 0.9, 2); g.lineTo(-w * 0.58, -h * 0.3); g.lineTo(-t * 0.95, -h * 0.97); g.lineTo(-t * 0.35, -h * 0.94); g.lineTo(-w * 0.3, -h * 0.35); g.lineTo(-w * 0.42, 3); g.closePath(); g.fill(); g.fillStyle = JGR[3]; g.beginPath(); g.moveTo(t * 0.9, -h * 0.93); g.lineTo(w * 0.42, -h * 0.42); g.lineTo(w * 0.94, 2); g.lineTo(w * 0.3, 4); g.lineTo(t * 0.5, -h * 0.4); g.closePath(); g.fill();
  var B = K.B5; [[-0.1, -0.35, 0.9], [0.5, 0.35, 0.65], [0.1, 0.02, 1.05]].forEach(function (q, i) { B.rib(g, [[t * q[0], -h * 0.96], [t * q[0] + w * q[1] * 0.25, -h * 0.7], [w * q[1] * 0.75, -h * 0.4], [w * q[1], -h + h * q[2]]], function (z) { return 2.3 - 1.2 * z + 0.8 * sin(z * 8 + i); }, [JG2.r, JG2.r, JG2.y], glow, 1); }); g.fillStyle = JG2.y; g.beginPath(); g.ellipse(0, -h * 0.97, t * 0.85, t * 0.3, 0, 0, TAU); g.fill(); g.restore(); K.G.glow(g, x, y - h, t * 3, JG2.r, 0.9 * glow); }
kind('jg_pillar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적의 발밑에서 솟아 불을 뿜는 작은 화산들 (한 조각이 모두)
  var G = K.G, B = K.B5; if (!G || !B) return; var P = p.pts || [[x, y]], j, i, q, t = f * p.dur, k = t < 0.12 ? (V.calmN ? 1 : G.back(t / 0.12)) : 1 - G.io(u01((t - p.dur + 0.28) / 0.28)), h = p.h || 34, big = h > 30;
  for (j = 0; j < P.length; j++) { var px = P[j][0], py = P[j][1] + 9, jet = Math.max(0, Math.min(1, t / 0.08)) * (1 - u01((t - p.dur * 0.55) / (p.dur * 0.4)));
    G.soft(g, px, py, h * 0.7, JG2.k, 0.6 * k, 0.45); if (big) { jgCone(g, px, py, h * 0.46, k, k); B.fire(g, px, py - h * 0.42 * k, 15, h * 1.55 * jet * (0.85 + 0.3 * hs(j, 3)), time + j * 0.37, j + 3, jet, null, V.lite ? 4 : 7); } else B.fire(g, px, py, 15, h * 1.3 * jet, time + j * 0.37, j + 3, jet, null, V.lite ? 3 : 5);
    if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 6); i++) { q = u01(t / (0.45 + 0.25 * hs(i, j + 5))); if (q >= 1) continue; var vx = (hs(i, j + 7) - 0.5) * 62, ht = h * (0.5 + 0.9 * hs(i, j + 9)); B.rib(g, B.tr(function (u) { return [px + vx * u, py - h * 0.4 + h * 0.4 * u - ht * 4 * u * (1 - u)]; }, Math.max(0, q - 0.13), q), function (z) { return 2.2 * B.drop(z); }, [JG2.r, JG2.r, JG2.y], 1, 1); } }
} });
kind('jg_erupt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 한가운데가 터진다. 굵은 불기둥이 화면 위를 넘고, 불덩이가 연기 꼬리를 끌며 사방에 떨어져 탄다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, S = B.scr(V), H = y - S.y0 + 30, w = t < 0.08 ? t / 0.08 : 1 - G.io(u01((t - 0.45) / 0.65)), i, j, q, n, an; y += 5; if (V.calmN) { B.fire(g, x, y, 40, 70, 0, 3, 1 - f); return; }
  G.glow(g, (S.x0 + S.x1) / 2, S.y0, S.w * 0.8, JG2.r, 0.34 * (1 - f) * Math.min(1, t * 8), 0.55);
  B.smoke(g, x, y - 30, 120, H * 0.9, time * 1.3, 5, ['#1a0e0c', '#5a3226'], 0.55 * Math.min(1, t * 4) * (1 - u01((t - 1.6) / 1)), V.lite ? 6 : 15);
  if (w > 0) { var mk = function (sd, am) { var P = []; for (j = 0; j <= 18; j++) { q = j / 18; P.push([x + sin(q * 9 - time * 17 + sd) * am * q, y - H * q * Math.min(1, t / 0.1)]); } return P; };
    B.rib(g, mk(0, 5), function (z) { return w * (19 + 15 * z + 4 * sin(z * 17 - time * 26)); }, [JG2.rd, JG2.rd, JG2.r], 0.6, 1); B.rib(g, mk(2, 6), function (z) { return w * (13 + 8 * z + 3.4 * sin(z * 22 - time * 31)); }, [JG2.r, JG2.r, '#ff9a2a'], 0.85, 1); B.rib(g, mk(4, 7), function (z) { return w * (6.5 + 2 * z + 2 * sin(z * 27 - time * 37)); }, ['#ffb040', '#ffb040', '#fff4c8'], 0.95, 1);
    for (i = 0; i < 4; i++) B.fire(g, x + (i - 1.5) * 15 * w, y + 4, 24, (58 + 24 * (i % 2)) * w, time + i * 0.3, i + 21, w * 0.7, null, 6);
    for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var h2 = u * 7 - time * 11 + i * 2.1; return [x + cos(h2) * (19 + 17 * u) * w, y - 6 - H * u + sin(h2) * 9]; }, 0, 1, 40), function (z) { return w * 3.6 * Math.max(0, 0.35 + 0.65 * sin(z * 44 - time * 69 + i * 13)); }, [JG2.r, '#ff8a20', '#fff0b0'], 0.9, 1); }
  if (t < 0.2) G.glow(g, x, y - 10, 76, '#fff4d0', (1 - t / 0.2) * 0.9);
  n = V.lite ? 5 : 11; for (i = 0; i < n; i++) { var T = 0.55 + 0.5 * hs(i, 51), a = t - 0.03 - i * 0.02, sd = i % 2 ? 1 : -1, X1 = x + sd * (26 + 74 * hs(i, 53)), Y1 = y + (hs(i, 55) - 0.45) * 62, ht = 70 + 90 * hs(i, 57); if (a < 0) continue; q = a / T; var at = function (u) { return [x + (X1 - x) * u, y - 20 * (1 - u) + (Y1 - y) * u - ht * 4 * u * (1 - u)]; };
    if (q < 1) { B.rib(g, B.tr(at, Math.max(0, q - 0.24), q, 12), function (z) { return 6 * B.drop(z); }, [JG2.rd, JG2.r, '#ffb040'], 0.85, 1); var c = at(q); G.glow(g, c[0], c[1], 17, JG2.r, 0.9); B.rock(g, c[0], c[1], 4.6 + 2.4 * hs(i, 59), i, a * 9, ['#ff9a30', '#3a1a12', '#c8603a', '#1c0a08']); }
    else { q = a - T; var al = 1 - u01((q - 0.5) / 1.3); if (q < 0.4) { G.ring(g, X1, Y1, 4 + 26 * out(q / 0.4), JG2.y, 1 - q / 0.4, { w: 2.4 * (1 - q / 0.4) + 0.5 }); G.sparks(g, X1, Y1 - 3, q / 0.4, i + 5, JG2.y, { n: 7, r: 26, up: 1.1, len: 6 }); } G.soft(g, X1, Y1, 15, JG2.k, 0.7 * al, 0.5); B.fire(g, X1, Y1 + 2, 13, 26 * al, time + i * 0.4, i + 61, al, null, V.lite ? 3 : 4); } }
} });
kind('jg_star', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 불타는 큰 별똥. 하늘이 먼저 붉어지고, 땅에 그림자가 짙어지고, 꽂히면 바위판이 들린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, h = p.hits[3], S = B.scr(V), fall = u01((t - h + 0.5) / 0.5), q = fall * fall * (0.55 + 0.45 * fall), bx = x + 92 * (1 - q), by = y - 12 - (y - S.y0 + 54) * (1 - q), hit = t - h, i, j, an, r = 25; y += 5;
  var red = u01(t / 0.6) * (hit < 0 ? 1 : 1 - u01(hit / 1.4)); G.glow(g, (S.x0 + S.x1) / 2 + 30, S.y0 - 6, S.w * 0.85, JG2.r, 0.42 * red, 0.6);
  if (hit < 0) { G.soft(g, x, y, 20 + 34 * fall, '#000000', 0.25 + 0.5 * fall, 0.46); if (fall <= 0) return; for (i = 0; i < 3; i++) { var P = []; for (j = 0; j <= 10; j++) { var z0 = 1 - j / 10; P.push([bx + 92 * z0 * (1 + i * 0.12) + sin(z0 * 9 + time * 20 + i) * 7 * z0, by - 132 * z0 + (i - 1) * 9 * z0]); } B.rib(g, P, function (z) { return [24, 17, 9][i] * Math.pow(z, 0.8); }, [[JG2.rd, JG2.rd, JG2.r], [JG2.r, JG2.r, '#ff9a2a'], ['#ffb040', '#ffb040', '#fff4c8']][i], 0.8, 1); }
    G.glow(g, bx, by, r * 2.2, JG2.r, 0.9); B.rock(g, bx, by, r, 5, time * 2.2, ['#ffb040', '#5a2a1c', '#d07a4a', '#22100c']); B.crk(g, bx, by, r * 0.9, 3, 0.2, 1, '#ff6a18', '#ffe9a0', { n: 5, sq: 0.9, rot: time * 2.2 }); for (i = 0; i < 5; i++) { an = 0.9 + (i - 2) * 0.5; B.fire(g, bx - cos(an) * r * 0.5 + 6, by - r * 0.2 - sin(an) * 4, 18, 44, time + i * 0.3, i + 5, 0.8, null, 3); } return; }
  for (i = 0; i < (V.lite ? 6 : 10); i++) { an = i / 10 * TAU + 0.2; var k = V.calmN ? 1 : G.back(u01(hit / 0.14)), sk = 1 - u01((hit - 1) / 0.7), sx = x + cos(an) * 42, sy = y + sin(an) * 20, hh = (15 + 13 * hs(i, 3)) * k * sk, ln = cos(an) * 12 * k; if (hh < 1) continue; g.fillStyle = JGR[0]; g.beginPath(); g.moveTo(sx - 9, sy + 3); g.lineTo(sx + ln - 4, sy - hh - 1.4); g.lineTo(sx + ln + 5, sy - hh * 0.8); g.lineTo(sx + 9, sy + 3); g.fill(); g.fillStyle = JGR[1]; g.beginPath(); g.moveTo(sx - 7.6, sy + 2); g.lineTo(sx + ln - 3.4, sy - hh); g.lineTo(sx + ln + 4, sy - hh * 0.78); g.lineTo(sx + 7.6, sy + 2); g.fill(); g.fillStyle = JGR[2]; g.beginPath(); g.moveTo(sx - 7.6, sy + 2); g.lineTo(sx + ln - 3.4, sy - hh); g.lineTo(sx + ln - 0.5, sy - hh * 0.9); g.lineTo(sx - 2, sy + 2); g.fill(); }      // 들린 바위판
} });
both('jogo', function (big) { var Bt = S('jogo', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '별똥을 떨어뜨려 용암 밭 넓히기' : '땅을 굴러 용암 밭 만들기',
    cast: function (c) { open(c, '#ff5a2a', Z + 1.9, 'fire'); if (big) c.jgS = c.fx('jg_star', { x: c.ux, y: c.uy, hits: Bt, dur: Z + 1.9 }); c.sfx('quakeHit').shake(0.18).light(c.ux, c.uy, 34, JG2.r, 0.6, 0.4); K.G.buzz(c, [16, 40, 16]); },
    cancel: function (c) { if (c.jgS) c.jgS.t = c.jgS.dur; },
    beat: function (c, i, L) { var pts = []; K.B5.sync(c.jgS, Bt, i); if (L) c.fx('jg_erupt', { x: c.ux, y: c.uy, big: big, dur: 2.9 }); c.hits(function (tx, ty) { if (pts.length < (c.lite ? 3 : 6)) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 10);
      if (pts.length) c.fx('jg_pillar', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, h: 38 + 6 * i, dur: 0.62 });
      c.sfx(L ? 'boom' : 'fire').boom(L ? 'fireRoar' : 'quakeHit').shake(L ? (big ? 0.5 : 0.38) : 0.24).stop(L ? 0.08 : 0.03).light(c.ux, c.uy, 64, JG2.r, 0.8, 0.7); K.G.buzz(c, L ? [80, 40, 150] : 30);
      if (L) { if (big) c.boom('meteorHit'); c.flash(JG2.y, 0.08).wash(JG2.r, 0.1, 1); [0.22, 0.44, 0.7].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.05 * j); }); }); } },
    zone: function (c, e) { c.fx('jg_crack', { x: c.ux, y: c.uy, dur: e.dur }); },
    zoneTick: function (c, e) { var pts = []; (e.ids || []).slice(0, 4).forEach(function (id) { var q = c.pos(id); if (q) pts.push([q[0] * 16 + 8, q[1] * 16 + 4]); }); if (pts.length) c.fx('jg_pillar', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, h: 24, dur: 0.6 }); } };
});

// ── 마히토 (이어받은 바퀴에 새로 그림): 땅에 꿰맨 자국이 벌어진다 → 잿빛 큰 손이 줄을 따라 미끄러지며 적의 넋(푸른 불꽃)을 몸 밖으로 길게 잡아 늘인다 → 줄 끝에서 손이 주먹을 쥐면 넋이 한꺼번에 터진다
//    → 꿰맨 상처가 천천히 아물고 작은 넋불이 떠오른다 ──
var MH = { g: '#9aa8b8', gd: '#4a5468', gl: '#e8f0f8', k: '#10141c', b: '#4ad0f0' }, MHC = ['#0e3a5a', '#3ab8e0', '#e8fcff'], MHF = ['#f0feff', '#4ad0f0', '#1a5ac8'];
function mhSoul(g, x0, y0, x1, y1, w, a, time, i) {      // 길게 늘어난 넋: 비틀리는 푸른 띠, 끝에 뭉친 머리와 텅 빈 두 눈
  var B = K.B5, G = K.G, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1; for (var k = 0; k < 2; k++) B.rib(g, B.tr(function (u) { var b = (4 + 5 * u) * sin(u * 8 - time * 11 + i + k * PI) * sin(u * PI); return [x0 + dx * u - dy / L * b, y0 + dy * u + dx / L * b]; }, 0, 1, 16), function (z) { return w * (0.3 + 0.55 * z); }, MHC, a * 0.75, 1); G.glow(g, x1, y1, w * 3, MH.b, 0.7 * a); B.fire(g, x1, y1 + w, w * 2.1, w * 4.4, time + i, i + 3, a, MHF, 4); g.save(); g.globalAlpha *= a; g.fillStyle = '#062030'; [[-0.4, -0.3, 0.17, 0.26], [0.4, -0.3, 0.17, 0.26], [0, 0.42, 0.16, 0.34]].forEach(function (q) { g.beginPath(); g.ellipse(x1 + w * q[0], y1 + w * q[1], w * q[2], w * q[3], 0, 0, TAU); g.fill(); }); g.restore(); }
kind('mh_trail', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 땅의 꿰맨 상처: 벌어졌다가 푸른 속이 비치고, 실이 당겨지며 아문다
  var G = K.G, B = K.B5, P = p.pts, n = P && P.length; if (!G || !B || !n || V.calmN) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 0.9), x0 = P[0][0], y0 = P[0][1] + 5, x1 = P[n - 1][0], y1 = P[n - 1][1] + 5, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, op = fin < 0 ? 0.75 * out(u01(t / 0.4)) : Math.max(0.4, 1 - u01((fin - 0.6) / 2.6)), i, gr = V.calmN ? 1 : u01(t / 0.35), hot = fin < 0 ? 0.6 : 1 - u01((fin - 2) / 2.2); x0 -= ux * 10; y0 -= uy * 10; L += 20; g.globalAlpha *= Math.min(1, t * 9) * end;
  for (i = 0; i < n; i++) G.soft(g, P[i][0], P[i][1] + 4, 20 * gr, '#080c12', 0.62, 0.55); var wf = function (z) { return 11 * op * Math.pow(sin(PI * (0.02 + 0.96 * z)), 0.7) * (0.8 + 0.3 * sin(z * 23)); }, W = B.tr(function (u) { var b = 4 * sin(u * 7); return [x0 + ux * L * u - uy * b, y0 + uy * L * u + ux * b * 0.6]; }, 0, gr, 30); B.rib(g, W, function (z) { return wf(z) + 2.4; }, ['#1a1218', '#5a3a44', null], 0.9); B.rib(g, W, wf, ['#050a12', '#07121e', null], 1); B.rib(g, W, function (z) { return wf(z) * 0.55; }, MHC, hot * (0.7 + 0.3 * sin(time * 6)), 1);
  for (i = 0; i < 22; i++) { var u = (i + 0.5) / 22; if (u > gr) break; var q = W[Math.min(30, Math.round(u / Math.max(0.01, gr) * 30))], h = 5 + wf(u) * 1.15, sk = (hs(i, 3) - 0.5) * 6; B.rib(g, [[q[0] - uy * h + ux * sk, q[1] + ux * h * 0.75 + uy * sk], [q[0], q[1] - 2], [q[0] + uy * h - ux * sk, q[1] - ux * h * 0.75 - uy * sk]], function () { return 0.55; }, ['#0c0a10', '#9fb0c4', null], 0.9); }
  if (fin > 0.5 || fin < 0) for (i = 0; i < (V.lite ? 5 : 15); i++) { var z = (time * (0.2 + 0.1 * hs(i, 5)) + hs(i, 7)) % 1, c = W[Math.floor(hs(i + Math.floor(time * (0.2 + 0.1 * hs(i, 5)) + hs(i, 7)) * 3, 9) * 30)]; B.fire(g, c[0] + 6 * sin(z * 6 + i), c[1] - 92 * z, 13, 29 * (1 - 0.5 * z), time + i * 0.3, i + 3, hot * Math.min(1, z * 6) * (1 - z), MHF, 3); }
} });
kind('mh_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 잿빛 큰 손: 줄을 훑고, 끝에서 주먹을 쥔다. p.pts 는 맞은 적들
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, D = 0.3, q = u01(t / D), e = q * q * (3 - 2 * q), ca = cos(p.a), sa = sin(p.a), L = p.len + 12, d = -24 + (L + 24) * e, px = x + ca * d, py = y - 12 + sa * d, fist = t > D + 0.05, a = Math.min(1, t * 14) * (1 - u01((t - 0.72) / 0.25)), fl = ca < -0.01 ? -1 : 1, i, palm = B.pw('palm', '#a8b8cc', 0.04), fi = B.pw('fist', '#a8b8cc', 0.04), P = p.pts || [], ex = x + ca * L, ey = y - 12 + sa * L, boom = t - D - 0.06, calm = V.calmN;
  if (!calm) for (i = 0; i < 6; i++) { var of = (i - 2.5) * 10; B.rib(g, B.tr(function (u) { var dd = d - 78 * (1 - u); return [x + ca * dd - sa * of, y - 12 + sa * dd + ca * of * 0.8 + 3 * sin(u * 6 + time * 12 + i)]; }, 0, 1, 8), function (z) { return (1.5 + 2.4 * hs(i, 3)) * z; }, [MH.gd, i % 2 ? MH.b : MH.g, MH.gl], a * (1 - u01((t - D) / 0.15)) * 0.8, 1); }
  for (i = 0; i < P.length; i++) { var sx = P[i][0], sy = P[i][1] - 4, pd = (sx - x) * ca + (sy - y) * sa; if (d < pd || boom > 0) continue; mhSoul(g, sx, sy, sx + (px - sx) * 0.82, sy + (py - sy) * 0.82 - 15 - (i % 3) * 8, 6.5, 1, time, i); }      // 몸 밖으로 끌려 나오는 넋
  if (a > 0) { g.save(); g.translate(px, py); g.rotate(fl > 0 ? p.a : p.a - PI); g.scale(fl, 1); g.globalAlpha *= a; var k = (p.big ? 1.18 : 1) * (fist ? 1 : 1 + 0.06 * sin(t * 40)); G.glow(g, 0, 0, 50, MH.b, 0.45); g.imageSmoothingEnabled = true; if (!fist && palm) { g.rotate(PI / 2); g.drawImage(palm, -27 * k, -50 * k, 54 * k, 92 * k); } else if (fi) { g.drawImage(fi, -44 * k, -28 * k, 74 * k, 55 * k); } g.restore(); }
  if (boom <= 0 || calm) return; if (boom < 0.16) G.glow(g, ex, ey, 54, MH.b, (1 - boom / 0.16) * 0.8); q = u01(boom / 0.75); for (i = 0; i < 2; i++) { var r = u01((boom - i * 0.08) / 0.5); if (r > 0 && r < 1) G.ring(g, ex, ey, 12 + 96 * out(r), i ? MH.b : '#ffffff', (1 - r) * (1 - r), { w: 7 * (1 - r) + 0.8, sq: 0 }); }
  if (q < 1) for (i = 0; i < (V.lite ? 6 : 12); i++) { var an = i / 12 * TAU + 0.2, d0 = (18 + (60 + 50 * hs(i, 3)) * out(q)), hx = ex + cos(an) * d0, hy = ey + sin(an) * d0 * 0.85 - 30 * q * q; mhSoul(g, ex + cos(an) * d0 * 0.35, ey + sin(an) * d0 * 0.3, hx, hy, 6.5 * (1 - 0.4 * q), 1 - q * q, time, i); }
  G.sparks(g, ex, ey, q, 7, MH.gl, { n: V.lite ? 8 : 18, r: 86, up: 0.5, len: 9, w: 1.6 });
} });
kind('mh_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꼭두각시가 서는 자리: 흙이 부풀어 터지고 잿빛 덩이가 튄다
  var G = K.G, w = V.vu[p.uid]; if (!G || V.calmN || (w && (w.gone || (w.u && w.u.dead)))) return;
  G.soft(g, x, y + 4, 14, '#0c0e14', 0.6 * (1 - f), 0.5); if (f < 0.4) { g.fillStyle = MH.gd; g.beginPath(); g.ellipse(x, y + 4 - 6 * sin(f / 0.4 * PI), 9, 4 + 8 * sin(f / 0.4 * PI), 0, 0, TAU); g.fill(); g.fillStyle = MH.g; g.beginPath(); g.ellipse(x - 1.6, y + 2 - 7 * sin(f / 0.4 * PI), 6, 2.4 + 6 * sin(f / 0.4 * PI), 0, 0, TAU); g.fill(); }
  G.ring(g, x, y + 4, 4 + 16 * out(f), MH.b, (1 - f) * (1 - f), { w: 2 }); G.debris(g, x, y + 2, f, (p.sd || 1) + 3, MH.g, { n: 7, r: 18, h: 18, s: 2.6, dark: MH.k }); G.puff(g, x, y + 2, f, (p.sd || 1) + 6, '#8a92a0', 0.6, { n: 5, r: 13, s: 6.5, rise: 8, flat: 1 });
} });
kind('mh_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꼭두각시가 터질 때: 잿빛 덩이와 느리게 하는 푸른 고리
  var G = K.G; if (!G) return; G.debris(g, x, y - 4, f, 4, MH.g, { n: 9, r: 24, h: 16, s: 3, dark: MH.k }); G.ring(g, x, y + 4, 4 + 22 * out(f), MH.b, (1 - f) * (1 - f), { w: 2.4 }); G.puff(g, x, y, f, 7, '#8a92a0', 0.7, { n: 6, r: 16, s: 8, rise: 8 }); if (f < 0.3) G.glow(g, x, y - 4, 16, MH.gl, (1 - f / 0.3) * 0.6);
} });
both('mahito', function (big) { var Z = last('mahito', big);
  return { motion: big ? '꼭두각시 다섯을 빚어 일으키기' : '손으로 빚은 꼭두각시 셋을 일으키기',
    cast: function (c) { open(c, '#9aa8b8', Z + 1.6, 'dark'); var T = c.tiles || []; if (T.length) c.mhT = c.fx('mh_trail', { x: T[0][0], y: T[0][1], x1: T[T.length - 1][0], y1: T[T.length - 1][1], pts: T.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), dur: Z + 4.4 }); K.G.buzz(c, [12, 60, 12]); },
    cancel: function (c) { if (c.mhT) c.mhT.t = c.mhT.dur; },
    beat: function (c) { var pts = []; if (c.mhT) c.mhT.fat = c.mhT.t; c.hits(function (tx, ty) { if (pts.length < 6) pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#4ad0f0', '#e8fcff'], 4, { spd: 50, up: 40, life: 0.4 }); }, 6);
      c.fx('mh_hand', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, pts: pts, dur: 1.15 }); c.sfx('hf_dark').boom('slash').shake(0.2).stop(0.05).light(c.cx, c.cy, 44, MH.b, 0.6, 0.4); K.G.buzz(c, 36);
      c.at(0.36, function (c2) { c.fx('mh_world', { x: c.cx, y: c.cy, big: big, m: 'cloth', dust: '#a8c8d8', dur: 3.8 }); c2.sfx('slam').boom('slam').boom('sha_soul').flash(MH.gl, 0.07).wash(MH.b, 0.08, 0.8).shake(big ? 0.46 : 0.36).stop(0.07).light(c2.cx, c2.cy, 60, MH.b, 0.9, 0.6); K.G.buzz(c2, [80, 40, 150]); }); } };
});

// ── 유타 (이어받은 바퀴에 새로 그림): 등 뒤 어둠에서 거대한 검은 손이 하나씩 뻗어 나와 내리긋는다 → 땅에 다섯 줄 손톱 골이 분홍으로 달아오른 채 남는다 → 두 손이 함께 내려찍는 순간 모든 골이 터진다
//    → 골이 식고 반지의 빛만 남아 돈다. 각성은 두 손 사이에 모은 검은 사랑의 힘이 화면 위까지 터진다 ──
var YT = { k: '#06050c', d: '#1b1730', m: '#3a2f66', v: '#8a6aff', l: '#f2ecff', p: '#ff5ab0' }, YTC = ['#ff5ab0', '#ff5ab0', '#ffe6f4'];
// 큰 손: (0, 0) 이 손목, 손끝은 아래(+y)로. open 은 손가락 벌림, k 는 크기, s 는 왼손 오른손
function ytHand(g, k, s, op, curl) {
  var B = K.B5, i, j, q, F = [[-15, 12, 0.5, 30], [-8, 21, 0.2, 38], [0, 24, -0.02, 42], [8, 21, -0.24, 37]], P, an;
  g.save(); g.scale(k * s, k); g.lineJoin = 'round';
  for (i = 0; i < 5; i++) { P = []; if (i < 4) { an = F[i][2] * op; for (j = 0; j <= 9; j++) { q = j / 9; P.push([F[i][0] + sin(an) * -F[i][3] * q - curl * 3 * q * q * (i - 1.5), F[i][1] - 4 + cos(an) * F[i][3] * q * (1 - 0.25 * curl) + sin(q * PI) * -2]); } } else for (j = 0; j <= 9; j++) { q = j / 9; P.push([15 + 16 * q * op - 4 * q * q, 2 + 27 * q]); }
    B.rib(g, P, function (z) { return z < 0.62 ? 4.3 - 1.2 * z + 0.9 * Math.abs(sin(z * 7)) : 3.6 * (1 - (z - 0.62) / 0.38); }, [YT.v, YT.k, YT.m], 1);
    B.rib(g, P.slice(6), function (z) { return 2.4 * (1 - z); }, [YT.k, '#e8dcff', '#ffffff'], 1); }      // 하얀 손톱
  g.beginPath(); g.moveTo(-9, -12); g.bezierCurveTo(-20, 0, -22, 14, -13, 22); g.quadraticCurveTo(0, 30, 13, 22); g.bezierCurveTo(22, 12, 18, -2, 9, -12); g.closePath(); g.strokeStyle = YT.v; g.lineWidth = 1.8; g.stroke(); g.fillStyle = YT.k; g.fill();
  g.fillStyle = YT.d; g.beginPath(); g.ellipse(-3, 6, 9, 11, 0.2, 0, TAU); g.fill(); g.strokeStyle = YT.m; g.lineWidth = 1.4; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(i * 2, -8); g.quadraticCurveTo(i * 4.4, 4, i * 6, 16); } g.stroke(); g.restore();      // 힘줄
}
function ytArm(g, x0, y0, x1, y1, bend, k, time) { var B = K.B5, P = [], i, q; for (i = 0; i <= 12; i++) { q = i / 12; P.push([x0 + (x1 - x0) * q + bend * sin(q * PI), y0 + (y1 - y0) * q - 20 * sin(q * PI)]); } B.rib(g, P, function (z) { return k * (5 + 7 * sin(Math.min(1, z * 1.3) * PI * 0.5) - 3.4 * z * z + 1.2 * sin(z * 15 + time * 3)); }, [YT.v, YT.k, YT.d], 1); return P; }
kind('yt_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = p.big ? 54 : 46, k = V.calmN ? 1 : out(u01(t / 0.35)), fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 0.9), tm = V.calmN ? 0 : time, i, j, q, an;
  g.globalAlpha *= Math.min(1, t * 8) * end; y += 4;
  B.blot(g, x, y, R * 1.05 * k, tm, 5, [YT.k, '#0b0814'], 0.72 * (fin < 0 ? 1 : 1 - 0.6 * u01((fin - 0.6) / 1.6)), 0.09); G.glow(g, x, y, R * 1.1 * k, YT.v, fin >= 0 ? 0.35 * (1 - u01(fin / 2)) + 0.12 : 0.22, 0.46);
  if (fin < 0 && !V.calmN) for (i = 0; i < (p.big ? 16 : 8); i++) { an = hs(i, 3) * TAU + tm * 0.5; q = ((t * 1.1 + hs(i, 5)) % 1); var r0 = R * 1.7 * (1 - q), P = []; for (j = 0; j <= 4; j++) P.push([x + cos(an + j * 0.07) * (r0 + j * 5), y + sin(an + j * 0.07) * (r0 + j * 5) * 0.48]); P.reverse(); B.rib(g, P, function (z) { return 1.5 * z; }, [YT.v, i % 2 ? YT.p : YT.v, YT.l], q * 0.9, 1); }      // 둘레의 힘을 끌어모은다
  // 손톱 골: 박자마다 다섯 줄. 달아올랐다 식는다
  for (i = 0; i < p.cuts.length; i++) { var c = p.cuts[i], age = t - c.t, gr = V.calmN ? 1 : u01(age / 0.1), hot = fin >= 0 ? 1 - u01((fin - 0.5) / 2.2) : 0.75, L = c.L; if (age < 0) continue; for (j = -1.5; j <= 1.5; j++) { var W = [], m, off = j * 13.5, len = L * (1 - Math.abs(j) * 0.16); for (m = 0; m <= 10; m++) { q = m / 10 * gr; var u = (q - 0.5) * len * 2, vv = off * (0.7 + 0.5 * q) + 7 * sin(q * PI) * c.b; W.push([c.x + cos(c.a) * u - sin(c.a) * vv, c.y + (sin(c.a) * u + cos(c.a) * vv) * 0.52]); } var wf = function (z) { return 2.3 * Math.pow(sin(PI * Math.min(1, z * 0.92 + 0.06)), 0.7); }; B.rib(g, W, function (z) { return wf(z) + 1.3; }, ['#050208', '#050208', null], 0.3 + 0.65 * hot); if (hot > 0) B.rib(g, W, wf, YTC, hot * (0.8 + 0.2 * sin(tm * 7 + j + i * 2)), 1); } }
  if (fin >= 0) { B.crk(g, x, y, R * 1.35, 31, 0.9 - 0.55 * u01((fin - 0.6) / 2), 1 - u01((fin - 0.3) / 2), YT.p, '#ffe6f4', { r0: out(u01(fin / 0.18)), n: 9 });
    for (i = 0; i < 2; i++) { q = u01((fin - i * 0.1) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 12 + R * 2 * out(q), i ? YT.p : YT.l, (1 - q) * (1 - q), { w: (6 - i * 2) * (1 - q) + 0.8 }); }
    if (!V.calmN) { G.embers(g, x, y + 10, R * 2.6, R * 3, tm * 1.1, 11, YT.p, V.lite ? 9 : 20, 1 - u01((fin - 1.5) / 2)); if (fin > 0.5) { q = u01((fin - 0.5) / 0.5) * (1 - u01((fin - 2.6) / 0.8)); G.ring(g, x, y - 1, R * 0.52, '#ffe2a0', 0.75 * q, { w: 1.6 }); G.flare(g, x + cos(tm * 1.6) * R * 0.52, y - 1 + sin(tm * 1.6) * R * 0.24, 9, '#fff2cc', q, tm); } } }      // 식은 자리에 반지의 빛 한 줄
} });
kind('yt_hands', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤의 어둠과 거기서 나오는 두 손. p.hits = 박자들
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, Z = p.hits.length - 1, H = p.hits, k = (p.big ? 1.2 : 1.05), a = 1, up = V.calmN ? 1 : out(u01(t / 0.3)) * (1 - G.io(u01((t - p.dur + 0.36) / 0.34))), i, s, q, tm = V.calmN ? 0 : time, bx = o[0], by = o[1] - 34;
  g.globalAlpha *= a; for (i = 0; i < 6; i++) { q = (tm * 0.5 + i / 6) % 1; G.soft(g, bx + sin(i * 2.4 + tm) * 15, by + 14 - 30 * q, 20 * up * (1 - q * 0.4), YT.k, 0.55 * (1 - q) * Math.min(1, q * 5)); } G.glow(g, bx, by, 40 * up, YT.v, 0.3);
  if (p.big) { var hold = H[Z] - t, ch = u01((t - H[Z - 1] - 0.12) / (H[Z] - H[Z - 1] - 0.16)); if (ch > 0 && hold > -0.02) { var cy = o[1] - 92, r = 5 + 15 * ch; G.glow(g, bx, cy, r * 3.4, YT.p, 0.6 * ch); G.glow(g, bx, cy, r * 2.1, YT.v, 0.9 * ch); g.fillStyle = YT.k; g.beginPath(); g.arc(bx, cy, r, 0, TAU); g.fill(); G.ring(g, bx, cy, r * 1.08, YT.l, ch, { w: 1.8, sq: 0 }); for (i = 0; i < 3; i++) G.ring(g, bx, cy, r * (1.3 + 0.9 * ((1 - (tm * 2.2 + i / 3) % 1))), YT.p, ((tm * 2.2 + i / 3) % 1) * 0.8 * ch, { w: 1.2, sq: 0.3 + 0.3 * i, core: false }); } }
  for (s = -1; s <= 1; s += 2) { var tx = bx + s * 54 * k, ty = by - 52 * k + sin(tm * 3 + s) * 3, rot = -s * 0.35, op = 1, curl = 0, near = 0, tr = null;      // 쉴 때: 양옆 위에서 손을 벌리고 기다린다
    for (i = 0; i <= Z; i++) { var mine = i === Z || (i % 2 ? -1 : 1) === s, d = t - H[i]; if (!mine || d < -0.2 || d > 0.34) continue; var w = d < 0 ? Math.pow(1 + d / 0.2, 2.4) : 1 - G.io(u01((d - 0.1) / 0.24)); near = Math.max(near, w);
      if (i === Z) { tx += (bx + s * 23 * k - tx) * w; ty += (o[1] - 34 * k - ty) * w; rot += (s * 0.12 - rot) * w; } else { var wind = d < 0 ? u01(-d / 0.1) : 0, go = u01((d + 0.06) / 0.12); tx += (bx + s * (52 - 84 * go) * k - tx) * w; ty += (o[1] - 28 * k - 30 * wind - ty) * w; rot += (s * (0.9 - 1.5 * go) - rot) * w; tr = go > 0.2 && d < 0.16 ? [d, go] : null; } curl = Math.max(curl, w * 0.6); }
    tx = bx + (tx - bx) * up; ty = by + 20 + (ty - by - 20) * up; g.save(); g.globalAlpha *= 0.34 + 0.66 * near; if (V.calmN) g.globalAlpha *= 0.7; ytArm(g, bx + s * 7, by + 8, tx, ty, s * 15 * k, k * 0.85 * up, tm);
    g.save(); g.translate(tx, ty); g.rotate(rot); G.glow(g, 0, 14, 34 * k, near > 0.5 ? YT.p : YT.v, 0.25 + 0.4 * near); ytHand(g, k * up * (1 + 0.14 * near), s, op, curl); g.restore(); g.restore();
    if (tr) for (i = 0; i < 5; i++) G.slash(g, bx, o[1] - 12 + i * 5, s > 0 ? 0.2 : PI - 0.2, (40 + i * 3) * k, u01((tr[0] + 0.06) / 0.34), i % 2 ? YT.p : YT.v, { arc: 2.5, w: 0.1, sq: 0.55, dir: s, stay: 0.5 }); }
} });
kind('yt_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 내려찍힌 자리에서 분홍 결이 부챗살로 터지고, 각성은 검은 심지를 품은 빛이 화면 위까지 솟는다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = f * p.dur, i, j, q, S = B.scr(V), an; y += 4;
  if (t < 0.2) G.glow(g, x, y - 8, 64, YT.l, (1 - t / 0.2) * 0.9);
  if (p.big) { var w = t < 0.07 ? t / 0.07 : t < 0.5 ? 1 : 1 - u01((t - 0.5) / 0.55), Hh = y - S.y0 + 20; if (w > 0) { var mk = function (m, seed) { var P = []; for (j = 0; j <= 16; j++) { q = j / 16; P.push([x + sin(q * 11 - time * 22 + seed) * 3.2 * q * m, y - Hh * q]); } return P; }; B.rib(g, mk(1, 0), function (z) { return w * (26 - 9 * z + 3 * sin(z * 20 - time * 30)); }, [YT.v, YT.v, YT.p], 0.75, 1); B.rib(g, mk(1.4, 2), function (z) { return w * (15 - 5 * z + 2.4 * sin(z * 24 - time * 34)); }, [YT.p, YT.p, YT.p], 0.8, 1); G.glow(g, x, y, 48 * w, YT.p, 0.9, 0.5); G.glow(g, x, y - 4, 26 * w, YT.l, 0.9, 0.6); B.rib(g, mk(2, 4), function (z) { return w * (6.5 - 2 * z + 1.4 * sin(z * 28 - time * 40)); }, [YT.k, YT.k, null], 0.95);
      for (i = 0; i < 4; i++) { var P2 = []; for (j = 0; j <= 20; j++) { q = j / 20; an = q * 9 - time * 9 + i * PI / 2; P2.push([x + cos(an) * (30 - 8 * q), y - Hh * q + sin(an) * 7]); } B.rib(g, P2, function (z) { return w * 1.8 * (0.5 + 0.5 * sin(z * 30 + i)); }, [YT.p, i % 2 ? YT.p : YT.v, YT.l], 0.8, 1); } } }
  q = u01(t / 0.6); var n = V.lite ? 8 : 15; if (q < 1) for (i = 0; i < n; i++) { an = -PI * (i + 0.5) / n + (hs(i, 3) - 0.5) * 0.2; var L = (40 + 46 * hs(i, 5)) * out(q), Q = []; for (j = 0; j <= 6; j++) Q.push([x + cos(an) * (14 + L * j / 6), y - 4 + sin(an) * (8 + L * j / 6) * 0.85 + 26 * q * q * (j / 6)]); B.rib(g, Q, function (z) { return 4.6 * sin(PI * Math.pow(z, 0.6)) * (1 - q); }, [YT.v, i % 3 ? YT.p : YT.v, YT.l], 1 - q * q, 1); }
  if (!V.lite) { G.debris(g, x, y, u01(t / 0.7), 5, YT.m, { n: 14, r: 62, h: 34, s: 3.4, dark: YT.k }); G.sparks(g, x, y - 8, u01(t / 0.7), 7, YT.p, { n: 18, r: 66, up: 0.9, len: 9, w: 1.6 }); }
} });
both('yuta', function (big) { var Bt = S('yuta', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '검은 두 팔로 힘을 모아 터뜨리기' : '등 뒤의 검은 두 팔로 감싸 치기',
    cast: function (c) { open(c, '#3a3a5a', Z + 1.7, 'dark'); c.ytG = c.fx('yt_ground', { x: c.ux, y: c.uy, big: big, cuts: [], dur: Z + 4.6 }); c.ytA = c.fx('yt_hands', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, big: big, hits: Bt, dur: Z + 0.75 }); c.light(c.ux, c.uy, 30, YT.v, 0.5, 0.4).shake(0.12); K.G.buzz(c, [16, 50, 16]); },
    cancel: function (c) { if (c.ytG) c.ytG.t = c.ytG.dur; if (c.ytA) c.ytA.t = c.ytA.dur; },
    beat: function (c, i, L) { var s = i % 2 ? -1 : 1, q = c.ytG; K.B5.sync(c.ytA, Bt, i); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#06050c', '#ff5ab0', '#f2ecff'], 5, { spd: 70, up: 30, life: 0.4 }); }, 6);
      if (q) { if (!L) q.cuts.push({ t: q.t, x: c.ux * 16 + 8, y: c.uy * 16 + 12 + (i - 0.5) * 5, a: s > 0 ? 0.72 : PI - 0.72, b: s, L: big ? 46 : 42 }); else q.fat = q.t; }
      if (!L) { c.sfx('slash').boom('hf_blade').shake(0.24).stop(0.04).light(c.ux, c.uy, 44, YT.p, 0.6, 0.3); K.G.buzz(c, 30); return; }
      c.fx('yt_world', { x: c.ux, y: c.uy, big: big, m: 'petal', dust: '#c8b8e8', dur: 3.8 }); c.fx('yt_slam', { x: c.ux, y: c.uy, big: big, dur: 1.1 });
      c.sfx('slam').boom('slam').boom(big ? 'hf_boom' : 'quakeHit').flash(YT.l, 0.08).wash(YT.p, 0.08, 0.8).shake(big ? 0.5 : 0.38).stop(0.08).light(c.ux, c.uy, 64, YT.p, 0.9, 0.7); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.07 * j); }); }); } };
});

// ── 카모 (다시 그림): 붉은 끈이 사방에서 풀려 나와 손끝으로 감겨들고, 눌리고 눌려 작은 먹 구슬이 된다 → 가는 줄이 먼저 지나가고, 뒤이어 굵은 먹 줄기가 붉은 끈 두 가닥을 감고 줄을 꿰뚫는다 → 맞은 적마다 등 뒤로 먹이 튄다
//    → 길에는 마른 붓 자국과 꼬인 붉은 끈이 매듭지어 남고 먹 연기가 오른다. 각성은 먹과 끈이 날개 달린 화살이 된다 ──
var KM = { r: '#e01426', d: '#5a0410', p: '#ff98a0', w: '#fff0f0', k: '#14040a' }, KMC = ['#3a0418', '#d81a3a', '#ff9ab0'], KMG = ['#a80828', '#ff2a4c', '#ffe4ec'], KMI = ['#06050c', '#1e1a2c', '#8a80b8'];      // 붉은 끈과 검은 먹
function kmDrop(g, x, y, r, a) { if (!(a > 0) || r < 0.3) return; g.save(); g.globalAlpha *= Math.min(1, a); g.fillStyle = KMI[0]; g.beginPath(); g.arc(x, y, r + 0.9, 0, TAU); g.fill(); g.fillStyle = KMI[1]; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = KMI[2]; g.beginPath(); g.ellipse(x - r * 0.35, y - r * 0.4, r * 0.35, r * 0.22, -0.6, 0, TAU); g.fill(); g.restore(); }
kind('km_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 모으기: 피의 실이 사방에서 감겨들어 손끝의 구슬이 된다. 눌릴수록 작고 밝아진다
  var G = K.G, B = K.B5; if (!G || !B) return; var hx = x + cos(p.a) * 13, hy = y - 9 + sin(p.a) * 11, n = V.lite ? 5 : p.big ? 12 : 9, i, q = f, tm = V.calmN ? 0.3 : time; G.glow(g, hx, hy, 30 + 20 * f, KM.r, 0.5 + 0.4 * f);
  for (i = 0; i < n; i++) { var a0 = i / n * TAU + hs(i, 3), R = (54 + 22 * hs(i, 5)) * (1 - 0.75 * q * q), hd = u01(q * 1.6 - 0.3 * hs(i, 7)); B.rib(g, B.tr(function (u) { var an = a0 + u * 2.3 + tm * 2.5, r = R * (1 - u) + 3; return [hx + cos(an) * r, hy + sin(an) * r * 0.62 + 24 * (1 - u) * (1 - u) * (1 - q)]; }, 0, hd, 14), function (z) { return 0.6 + 2.1 * z * (1 - 0.4 * q); }, KMC, Math.min(1, q * 6)); }
  var rr = q < 0.7 ? 3 + 9 * out(q / 0.7) : 12 - 7 * G.io((q - 0.7) / 0.3); kmDrop(g, hx, hy, rr, 1); G.ring(g, hx, hy, 34 * (1 - q) + rr, KM.p, 0.8 * q, { w: 1.8, sq: 0 }); if (q > 0.7) G.flare(g, hx, hy, 26 * (q - 0.7) / 0.3, KM.w, 1, tm * 2); B.rib(g, [[hx, hy], [hx + cos(p.a) * p.len * 0.5, hy + sin(p.a) * p.len * 0.5], [hx + cos(p.a) * p.len, hy + sin(p.a) * p.len]], function () { return 0.35; }, KMG, 0.25 + 0.5 * q, 1);
} });
kind('km_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지나간 길: 마른 붓으로 그은 먹 자국과, 그 위에 두 가닥으로 꼬여 놓인 붉은 끈. 끝은 매듭과 술
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, end = u01((p.dur - t) / 1), ca = cos(p.a), sa = sin(p.a), L = p.len + 10, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : out(u01(t / 0.22)), i, j, s; y += 6; g.globalAlpha *= end; function at(d, o) { return [x + ca * d - sa * o, y + sa * d + ca * o * 0.7]; } for (i = -3; i <= 3; i++) B.rib(g, B.tr(function (u) { return at(6 + 5 * hs(i + 4, 3) + (L - 14 * hs(i + 4, 5)) * u, i * 3.7 + 1.4 * sin(u * 9 + i)); }, 0, k, 14), function (z) { return (2.9 - 0.3 * Math.abs(i)) * (1 - 0.55 * z * z) * (0.75 + 0.35 * sin(z * 23 + i * 3)); }, ['#0a0812', i % 2 ? '#1a1628' : '#100d1a', null], 0.85);
  for (s = -1; s <= 1; s += 2) B.rib(g, B.tr(function (u) { return at(10 + (L - 8) * u, s * 6.4 * sin(u * L * 0.11 + 0.4) + 0.8 * sin(tm * 3 + u * 9)); }, 0, k, 40), function () { return 1.7; }, KMC, 1); if (k < 1) return; for (j = 0; j < 2; j++) { var c = at(j ? L + 3 : 10, 0), dr = j ? 1 : -1; for (i = -1; i <= 1; i += 2) { g.strokeStyle = KMC[0]; g.lineWidth = 4.4; g.beginPath(); g.ellipse(c[0] + i * 4.6, c[1] - 2, 4.8, 3, i * 0.5, 0, TAU); g.stroke(); g.strokeStyle = KMC[1]; g.lineWidth = 2.4; g.stroke(); } for (i = -2; i <= 2; i++) B.rib(g, [[c[0], c[1]], [c[0] + dr * ca * 9 + i * 1.6, c[1] + 6 + dr * sa * 5], [c[0] + dr * ca * 12 + i * 3 + sin(tm * 3 + i), c[1] + 13 + dr * sa * 6]], function () { return 1; }, KMC, 1); G.flare(g, c[0], c[1] - 3, 7, '#ffe4ec', 0.7 * u01((2.6 - t) / 1), tm); }
  if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 12); i++) { var z2 = (tm * 0.3 + hs(i, 11)) % 1, e = at(L * hs(i, 13), 0); G.soft(g, e[0] + 7 * sin(z2 * 7 + i), e[1] - 66 * z2, 5 + 10 * z2, '#1a1628', 0.5 * (1 - z2) * Math.min(1, z2 * 7), 0.9); }
} });
kind('km_line', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꿰뚫는 핏줄기: 어두운 겉 · 붉은 몸 · 흰 심, 감아 도는 가닥 둘. 맞은 적의 등 뒤로 튀는 피
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), L = p.len + 26, hd = out(u01(t / 0.09)), w = t < 0.34 ? 1 : 1 - G.io(u01((t - 0.34) / 0.36)), x0 = x + ca * 12, y0 = y - 9 + sa * 11, i, j, P = p.pts || [], tl = u01((t - 0.4) / 0.35), W = function (of, ph) { return B.tr(function (u) { var d = L * u, b = of * sin(u * 17 - time * 30 + ph) * Math.min(1, u * 6) + 1.3 * sin(u * 40 - time * 50); return [x0 + ca * d - sa * b, y0 + sa * d + ca * b]; }, tl, Math.max(tl + 0.02, hd), 44); };
  if (w > 0) { B.rib(g, W(0, 0), function (z) { return w * (10.5 + 1.8 * sin(z * 30 - time * 40)); }, ['#06050c', '#14101e', null], 0.95); B.rib(g, W(0, 0), function (z) { return w * (7.5 + 1.5 * sin(z * 34 - time * 44)); }, ['#06050c', '#2c2444', '#8a7ac8'], 1); B.rib(g, W(0, 0), function () { return 2.3 * w; }, ['#c8b0ff', '#f0e8ff', '#ffffff'], 1, 1); for (i = 0; i < 2; i++) B.rib(g, W(15, i * PI), function (z) { return w * (1.5 + 0.7 * sin(z * PI) + 0.4 * sin(z * 50 + i)); }, KMC, 0.95); }
  G.glow(g, x0, y0, 36 * (1 - f), KM.w, t < 0.14 ? 0.9 : 0.35 * (1 - f)); if (p.big && hd > 0 && t < 0.75) { var ex = x0 + ca * L * (hd + 0.25 * u01((t - 0.09) / 0.3)) * 0.92, ey = y0 + sa * L * (hd + 0.25 * u01((t - 0.09) / 0.3)) * 0.92, a = 1 - u01((t - 0.45) / 0.3); g.save(); g.translate(ex, ey); g.rotate(p.a); g.globalAlpha *= a; g.lineJoin = 'round'; for (j = -1; j <= 1; j += 2) for (i = 0; i < 4; i++) B.rib(g, B.tr(function (u) { return [-16 - i * 9 - 34 * u, j * (5 + (30 - i * 5) * Math.pow(u, 0.7)) + 2 * sin(time * 20 + i)]; }, 0, 1, 7), function (z) { return 4.6 * sin(PI * (0.2 + 0.8 * z)); }, KMC, 1); g.beginPath(); g.moveTo(-20, -17); g.quadraticCurveTo(4, -9, 32, 0); g.quadraticCurveTo(4, 9, -20, 17); g.lineTo(-8, 0); g.closePath(); g.strokeStyle = KMC[0]; g.lineWidth = 2.6; g.stroke(); g.fillStyle = KMC[1]; g.fill(); g.fillStyle = KMC[2]; g.beginPath(); g.moveTo(-17, -14); g.quadraticCurveTo(4, -7, 28, -0.6); g.lineTo(-6, -0.6); g.closePath(); g.fill(); g.restore(); }
  for (i = 0; i < P.length; i++) { var q = u01((t - 0.02 * i) / 0.6), cx = P[i][0], cy = P[i][1] - 10; if (q >= 1) continue; if (q < 0.2) G.flare(g, cx, cy, 24 * (1 - q * 4), KM.w, 1 - q * 5, i); for (j = 0; j < (V.lite ? 3 : 7); j++) { var an = p.a + (hs(j, i + 3) - 0.5) * 2.4, D = 24 + 34 * hs(j, i + 5), h = 10 + 22 * hs(j, i + 7); B.rib(g, B.tr(function (u) { return [cx + cos(an) * D * u, cy + sin(an) * D * u * 0.8 - h * 4 * u * (1 - u) + 20 * u * u]; }, Math.max(0, q - 0.22), q, 9), function (z) { return (1.6 + 2.6 * hs(j, i + 9)) * B.drop(z) * (1 - 0.5 * q); }, KMI, 1 - q * q); } }      // 등 뒤로 튀는 먹
  if (!V.calmN) for (i = 0; i < 3; i++) { q = u01((t - 0.03 - i * 0.06) / 0.45); if (q > 0 && q < 1) { var dd = L * (0.25 + 0.33 * i); g.save(); g.translate(x0 + ca * dd, y0 + sa * dd); g.rotate(p.a); g.scale(0.32, 1); G.ring(g, 0, 0, 10 + 42 * out(q), i === 1 ? KM.p : KM.r, 1 - q, { w: 5 * (1 - q) + 0.8, sq: 0 }); g.restore(); } }
} });
both('kamo', function (big) { var Bt = S('kamo', big).beats;
  return { motion: big ? '피를 화살로 굳혀 한 줄 꿰뚫기' : '손끝에 피를 모아 한 줄 꿰뚫기',
    cast: function (c) { open(c, '#d81a2a', Bt[0] + 0.9, 'dark'); c.kmD = c.fx('km_drop', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: Bt[0] + 0.02 }); K.G.buzz(c, [12, 50, 12]); },
    cancel: function (c) { if (c.kmD) c.kmD.t = c.kmD.dur; },
    beat: function (c) { var pts = []; c.hits(function (tx, ty) { if (pts.length < 7) pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#1e1a2c', '#d81a3a'], 4, { spd: 80, up: 20, life: 0.4 }); }, 7);
      c.fx('km_world', { x: c.cx, y: c.cy, big: big, dust: '#e8dcc8', dur: 3.8 }); c.fx('km_scar', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: 4.7 }); c.fx('km_line', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, pts: pts, big: big, dur: 0.9 });
      c.sfx('hf_laser').boom('slam').boom('mar_surge').flash(KM.w, 0.07).wash(KM.r, 0.1, 0.9).shake(big ? 0.46 : 0.36).stop(0.09).light(c.cx, c.cy, 60, KM.r, 0.9, 0.6); K.G.buzz(c, [80, 40, 150]);
      c.at(0.2, function (c2) { c2.shake(0.2); }); } };
});

// ── 쇼코: 머리 위에 폭신한 하트 쿠션이 떠오른다. 금이 가 있다 → 커다란 청진기가 내려와 두근두근 소리를 듣고, 흰 붕대가 한 겹씩 하트를 감싼다 (각성은 큰 등불이 비춘다). 아군마다 붕대가 몸을 감고 반창고가 붙는다
//    → 마지막 매듭을 묶으면 금이 사라지고 푸른 초록 빛이 터져 모두를 감싼다 → 그 빛이 나비처럼 날아간다 ──
var SK5 = { w: '#ffffff', g: '#5af0a8', gd: '#0c6a4a', gl: '#d8ffec', r: '#6a54f0', rd: '#140c40', k: '#10141a', y: '#ffe8a0' };
function skHeart(g, s) { g.beginPath(); g.moveTo(0, 40 * s); g.bezierCurveTo(-62 * s, 4 * s, -56 * s, -44 * s, -26 * s, -43 * s); g.bezierCurveTo(-10 * s, -43 * s, -2 * s, -32 * s, 0, -24 * s); g.bezierCurveTo(2 * s, -32 * s, 10 * s, -43 * s, 26 * s, -43 * s); g.bezierCurveTo(56 * s, -44 * s, 62 * s, 4 * s, 0, 40 * s); g.closePath(); }
function skBand(g, C, w) {      // 붕대 한 가닥: 흰 천과 올 무늬
  g.lineCap = 'butt'; g.lineJoin = 'round'; [[SK5.k, w + 2.6], ['#d4dce0', w], ['#ffffff', w - 2.4]].forEach(function (k) { g.strokeStyle = k[0]; g.lineWidth = k[1]; g.beginPath(); C.forEach(function (c) { g.lineTo(c[0], c[1]); }); g.stroke(); }); g.strokeStyle = '#b8c8cc'; g.lineWidth = 0.8; g.setLineDash([2.4, 2.4]); g.beginPath(); C.forEach(function (c) { g.lineTo(c[0], c[1]); }); g.stroke(); g.setLineDash([]); }
function skPlaster(g, k) {      // 반창고 한 장
  g.save(); g.scale(k, k); [[SK5.k, 1.3], ['#f0b88a', 0]].forEach(function (c) { g.strokeStyle = c[0]; g.lineCap = 'round'; g.lineWidth = 7.4 + 2 * c[1]; g.beginPath(); g.moveTo(-7.4, 0); g.lineTo(7.4, 0); g.stroke(); }); g.fillStyle = '#fff0dc'; g.fillRect(-3.4, -3, 6.8, 6); g.fillStyle = '#c88a5c'; [-7, 7].forEach(function (x) { g.fillRect(x - 0.7, -1.8, 1.4, 1.4); g.fillRect(x - 0.7, 0.8, 1.4, 1.4); }); g.restore(); }
kind('sk_ward', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 초록 빛의 둘레와 심장 박동 줄이 한 바퀴 돈다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, A = p.at || [], i, q, tm = V.calmN ? 0 : time, a = Math.min(1, t * 8) * u01((p.dur - t) / 1), R = 58 * (V.calmN ? 1 : out(u01(t / 0.35))); y += 6; g.globalAlpha *= a; G.soft(g, x, y, 66, '#0a1814', 0.5, 0.5); G.glow(g, x, y, 68, SK5.g, 0.4, 0.5); G.ring(g, x, y, R, SK5.g, 0.9, { w: 2.6 }); B.rib(g, B.tr(function (u) { var an = u * TAU + tm * 0.5, z = (u * 6) % 1, h = z > 0.4 && z < 0.6 ? 11 * sin((z - 0.4) / 0.2 * TAU) : 0; return [x + cos(an) * R * 0.8, y + sin(an) * R * 0.385 - h]; }, 0, 1, 120), function () { return 1.2; }, [SK5.gd, SK5.g, '#ffffff'], 0.95, 1); for (i = 0; i < A.length; i++) { q = u01((t - A[i]) / 0.75); if (q < 1) { G.ring(g, x, y, 14 + 126 * out(q), SK5.g, (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.7 }); G.ring(g, x, y, 10 + 98 * out(q), '#ffffff', (1 - q) * (1 - q), { w: 3 * (1 - q) + 0.5 }); } }
} });
kind('sk_wound', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하트 쿠션과 청진기, 한 겹씩 감기는 붕대. 끝 박자에 매듭이 묶이고 금이 사라진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, calm = V.calmN, Z = p.z, S0 = p.big ? 1.02 : 0.86, cy = y - 80, opn = calm ? 1 : G.back(u01(t / 0.28)), n = p.big ? 4 : 3, pr = calm ? 1 : u01((t - 0.2) / (Z - 0.28)), ok = calm ? 1 : u01((t - Z) / 0.15), a = t > Z ? 1 - u01((t - Z - 0.75) / 0.5) : 1, i, bt = calm ? 0 : Math.pow(Math.max(0, sin(t * 9)), 4), s = S0 * opn * (1 + 0.05 * bt); if (a <= 0 || opn <= 0) return; g.save(); g.globalAlpha *= a; g.translate(x, cy); G.glow(g, 0, 0, 78 * S0, ok ? SK5.g : '#ff9ab8', 0.5); g.lineJoin = 'round';
  skHeart(g, s); g.strokeStyle = SK5.k; g.lineWidth = 5; g.stroke(); g.fillStyle = '#e8607e'; g.fill(); g.save(); g.clip(); g.fillStyle = '#ff8aa2'; g.beginPath(); g.ellipse(-4 * s, -12 * s, 44 * s, 32 * s, 0, 0, TAU); g.fill(); g.fillStyle = '#ffc4d0'; g.beginPath(); g.ellipse(-28 * s, -26 * s, 12 * s, 7 * s, -0.6, 0, TAU); g.fill(); if (ok < 1) B.rib(g, [[2 * s, -26 * s], [-7 * s, -14 * s], [5 * s, -3 * s], [-5 * s, 9 * s], [2 * s, 20 * s]], function (z) { return 2 * (1 - 0.6 * z); }, ['#8a2440', '#8a2440', null], 1 - ok);
  for (i = 0; i < n; i++) { var q = calm ? 1 : u01(pr * n - i), d = i % 2 ? -1 : 1, yy = (-24 + i * (54 / n)) * s, e = -62 + 124 * G.io(q); if (q > 0) skBand(g, [[-62 * s * d, yy - 9 * s], [e * s * d, yy - 9 * s + (e + 62) / 124 * 20 * s]], 11 * s); } g.restore(); skHeart(g, s); g.strokeStyle = '#fff0f4'; g.lineWidth = 1.2; g.setLineDash([4, 3.4]); g.stroke(); g.setLineDash([]);
  if (pr < 1 && !calm) { i = Math.min(n - 1, Math.floor(pr * n)); q = G.io(u01(pr * n - i)); d = i % 2 ? -1 : 1; var rx = (-62 + 124 * q) * s * d, ry = (-24 + i * (54 / n) - 9 + 20 * q) * s; g.save(); g.translate(rx, ry); g.rotate(q * 9 * d); g.fillStyle = SK5.k; g.beginPath(); g.arc(0, 0, 11.4, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 10, 0, TAU); g.fill(); g.strokeStyle = '#b8c8cc'; g.lineWidth = 1.2; [7, 4].forEach(function (r) { g.beginPath(); g.arc(0, 0, r, 0.4, 5.6); g.stroke(); }); g.restore(); }      // 구르는 붕대 뭉치
  if (pr >= 1) { var kn = calm ? 1 : G.back(u01((t - Z + 0.1) / 0.18)); if (kn > 0) { g.save(); g.translate(18 * s, 6 * s); g.scale(kn, kn); g.lineJoin = 'round'; [[-1, -0.5], [1, -0.5]].forEach(function (k) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(k[0] * 8, -15, k[0] * 18, -6); g.quadraticCurveTo(k[0] * 14, 5, 0, 0); g.strokeStyle = SK5.k; g.lineWidth = 3; g.stroke(); g.fillStyle = '#ffffff'; g.fill(); }); skBand(g, [[0, 0], [-5, 15]], 6); skBand(g, [[0, 0], [7, 14]], 6); g.restore(); } }      // 리본 매듭
  var st = calm ? 1 : G.io(u01(t / 0.3)) * (1 - u01((t - Z + 0.05) / 0.2)); if (st > 0) { var cx = -30 * s, c2 = (-2 - 76 * (1 - st)) * s - 3 * bt; g.save(); g.globalAlpha *= Math.min(1, st * 2); B.rib(g, B.tr(function (u) { return [cx - 54 * u * (1 - 0.5 * u) - 4, c2 - 78 * u + 20 * sin(u * PI)]; }, 0, 1, 16), function () { return 2.6; }, [SK5.k, '#2a7a6a', '#7ae0c0'], 1); B.rib(g, [[cx - 31, c2 - 78], [cx - 45, c2 - 96], [cx - 42, c2 - 112]], function () { return 2; }, [SK5.k, '#b8c8d4', '#ffffff'], 1); B.rib(g, [[cx - 31, c2 - 78], [cx - 17, c2 - 96], [cx - 20, c2 - 112]], function () { return 2; }, [SK5.k, '#b8c8d4', '#ffffff'], 1); [[15, SK5.k], [13.4, '#a8b8c8'], [11, '#f4f8fc'], [7.4, '#c8d8e4']].forEach(function (c) { g.fillStyle = c[1]; g.beginPath(); g.arc(cx, c2, c[0], 0, TAU); g.fill(); }); if (!calm) { q = (t * 1.43) % 1; G.ring(g, cx, c2, 14 + 26 * q, '#ffffff', 0.9 * (1 - q), { w: 2.4, sq: 1 }); } g.restore(); }      // 청진기: 두근거릴 때마다 고리가 퍼진다
  g.restore();
  var b = t - Z; if (b > 0 && !calm) { var q = u01(b / 0.6), e = out(q); if (q < 1) { G.flare(g, x, cy, 88 * (1 - q), '#ffffff', 1, 0.3); for (i = 0; i < 18; i++) { var an = i / 18 * TAU; B.rib(g, [[x + cos(an) * 28 * e, cy + sin(an) * 28 * e], [x + cos(an) * (62 + 52 * hs(i, 3)) * e, cy + sin(an) * (62 + 52 * hs(i, 3)) * e]], function (v) { return 5 * (1 - v) * (1 - q) + 0.3; }, [SK5.gd, i % 3 ? SK5.g : '#ffffff', '#ffffff'], 1 - q, 1); } } }
} });
kind('sk_stitch', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군마다: 흰 붕대가 몸을 돌아 감고 머리 위에 반창고가 척 붙는다. 다 감으면 초록 십자가 켜진다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), el = p.t - p.wait, T = p.dur - p.wait, q = u01(el / (T * 0.66)), a = Math.min(1, el / 0.12) * u01((T - el) / 0.25), i, X = o[0], Y = o[1] + 8, hy = o[1] - 32, dn = u01((el - T * 0.66) / 0.3), calm = V.calmN; if (el < 0 || a <= 0) return; G.glow(g, X, Y - 6, 25, SK5.g, 0.45 * a); for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { var an = u * 6.6 + i * PI - el * 4; return [X + cos(an) * (15 - 6 * u), Y - 36 * u + sin(an) * 4.6]; }, 0, calm ? 1 : out(u01(el / 0.4)), 18), function (z) { return 2.3 * B.drop(z); }, ['#5a7c74', '#ffffff', null], 0.8 * a); g.save(); g.translate(X, hy); g.rotate(-0.25); g.scale(1.1, 1.1); g.globalAlpha *= a; if (dn < 1) { g.globalAlpha *= 1 - dn; skPlaster(g, (calm ? 1 : G.back(u01((el - 0.1) / 0.22))) * 1.05); g.rotate(1.4); if (q > 0.45) skPlaster(g, (calm ? 1 : G.back(u01((q - 0.45) * 5))) * 1.05); g.rotate(-1.4); g.globalAlpha = a; } if (dn > 0) { g.rotate(0.25); var k = (calm ? 1 : G.back(dn)) * 1.25; g.scale(k, k); [[SK5.k, 1.2], ['#ffffff', 0]].forEach(function (c) { g.fillStyle = c[0]; g.fillRect(-2.6 - c[1], -7.4 - c[1], 5.2 + 2 * c[1], 14.8 + 2 * c[1]); g.fillRect(-7.4 - c[1], -2.6 - c[1], 14.8 + 2 * c[1], 5.2 + 2 * c[1]); }); g.fillStyle = SK5.g; g.fillRect(-1.5, -6.2, 3, 12.4); g.fillRect(-6.2, -1.5, 12.4, 3); } g.restore(); if (dn > 0 && dn < 1) { G.flare(g, X, hy, 25 * (1 - dn), '#ffffff', 1, 0.3); G.ring(g, X, Y, 6 + 26 * dn, SK5.g, 1 - dn, { w: 3.4 * (1 - dn) + 0.5 }); }
} });
kind('sk_mend', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 끝내기: 하트에서 쏟아진 빛이 아군마다 흘러내려 감싼다 (한 조각이 모두)
  var G = K.G, B = K.B5, M = p.m || [], j; if (!G || !B) return; var t = p.t; for (j = 0; j < M.length; j++) { var o = follow(V, M[j]), X = o[0], Y = o[1] + 8, hd = V.calmN ? 1 : G.io(u01((t - 0.02 * j) / 0.25)), tl = V.calmN ? 0.9 : G.io(u01((t - 0.3) / 0.4)), q = u01((t - 0.2) / 0.6); B.rib(g, B.tr(function (u) { return [p.sx + (X - p.sx) * u + 7 * sin(u * 8 - time * 9 + j) * sin(u * PI), p.sy + (Y - p.sy) * u - 24 * sin(u * PI)]; }, tl * 0.97, Math.max(tl * 0.97 + 0.03, hd), 16), function (z) { return 6.4 * sin(PI * (0.1 + 0.85 * z)); }, [SK5.gd, SK5.g, '#ffffff'], 0.9 * (1 - tl), 1); if (q > 0 && q < 1) { G.glow(g, X, Y - 8, 31 * (1 - q * 0.5), SK5.g, 0.8 * (1 - q)); G.ring(g, X, Y, 7 + 32 * out(q), '#ffffff', 1 - q, { w: 5 * (1 - q) + 0.6 }); } }
} });
kind('sk_lamp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 하늘에서 내려오는 큰 등불과 내리비치는 빛
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, dn = V.calmN ? 1 : out(u01(t / 0.35)), a = Math.min(1, t * 9) * u01((p.dur - t) / 0.5), X = x - p.s * 52, Y = y - 148 + 30 * dn - 30, i; g.globalAlpha *= a; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.11; g.fillStyle = '#fff6d0'; g.beginPath(); g.moveTo(X - 17, Y + 9); g.lineTo(X + 17, Y + 9); g.lineTo(x + 58, y + 20); g.lineTo(x - 58, y + 20); g.fill(); g.restore(); G.glow(g, x, y + 7, 60, SK5.y, 0.4, 0.48); B.rib(g, [[X - p.s * 31, Y - 66], [X - p.s * 23, Y - 29], [X, Y - 8]], function () { return 3.2; }, [SK5.k, '#a8b4c4', '#ffffff'], 1); g.save(); g.translate(X, Y); g.rotate(-p.s * 0.3); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-29, 7); g.quadraticCurveTo(-25, -13, 0, -14); g.quadraticCurveTo(25, -13, 29, 7); g.closePath(); g.strokeStyle = SK5.k; g.lineWidth = 3.4; g.stroke(); g.fillStyle = '#c8d4e0'; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-25, 4); g.quadraticCurveTo(-20, -10, -3, -11.4); g.quadraticCurveTo(-14, -4, -15, 5); g.fill(); g.fillStyle = SK5.k; g.beginPath(); g.ellipse(0, 7, 30, 7.4, 0, 0, TAU); g.fill(); g.fillStyle = '#fff8dc'; g.beginPath(); g.ellipse(0, 7, 27.4, 5.6, 0, 0, TAU); g.fill(); for (i = -1; i <= 1; i++) { G.glow(g, i * 15, 7, 17, '#fff0b0', 0.9); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(i * 15, 7, 5.4, 3, 0, 0, TAU); g.fill(); } g.restore();
} });
both('shoko', function (big) { var L = last('shoko', big);
  return { motion: big ? '등불 아래 위급한 아군부터 붕대로 감싸기' : '가장 다친 아군부터 붕대로 감싸기',
    cast: function (c) { open(c, '#e8e8f0', L + 0.8, 'heal'); c.skW = c.fx('sk_ward', { x: c.ux, y: c.uy, at: [], dur: L + 3.6 }); if (big) c.skL = c.fx('sk_lamp', { x: c.ux, y: c.uy, s: c.u && c.u.face < 0 ? -1 : 1, dur: L + 1.6 }); c.skG = c.fx('sk_wound', { x: c.ux, y: c.uy, big: big, z: L, dur: L + 1.3 });
      var sim = c.V.sim, me = c.u, L2 = []; if (sim && me) L2 = sim.units.filter(function (v) { return !v.dead && v.side === me.side && v.role !== 'summon' && v.role !== 'shade'; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp; }).slice(0, c.lite ? 3 : 6);
      c.skM = L2.map(function (v) { return { tid: v.id, lx: v.x, ly: v.y }; });
      L2.forEach(function (v, j) { c.fx('sk_stitch', { x: v.x, y: v.y, tid: v.id, lx: v.x, ly: v.y, sd: j + 1, wait: j * 0.16, dur: L + 1.1 }); }); K.G.buzz(c, 12); },
    cancel: function (c) { [c.skW, c.skL, c.skG].forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, Lb) { c.sfx('heal').shake(Lb ? 0.24 : 0.1); if (c.skW) { c.skW.at.push(c.skW.t); } K.G.buzz(c, Lb ? [40, 30, 90] : 20);
      if (Lb) { if (c.skG) c.skG.z = c.skG.t; var M = c.skM || []; if (M.length) c.fx('sk_mend', { x: M[0].lx, y: M[0].ly, m: M, sx: c.ux * 16 + 8, sy: c.uy * 16 - 78, dur: 0.9 }); c.boom('cle_bell').flash(SK5.gl, 0.07).wash(SK5.g, 0.06, 0.9).stop(0.04); c.fx('b5sk_glow', { x: c.ux, y: c.uy, dur: 4.4 }); } } };
});

// ── 아라고른 (이어받은 바퀴에 새로 그림): 흰 깃발을 꽂고, 큰 칼이 제 몸 둘레를 통째로 돈다 (박자마다 반대로, 땅에 둥근 칼골이 남는다) → 칼을 치켜들어 빛을 모은다 → 내리꽂으면 땅의 금에서 빛의 날이 솟는다
//    → 꽂힌 칼 위로 새벽빛이 비스듬히 내려 오래 비춘다. 각성은 푸른 망령 군대가 둘레를 달리다가 마지막에 화면 양쪽 끝까지 쏟아져 나간다 ──
var GD = { w: '#f6f6f0', s: '#bcdcff', b: '#5fe8c8', bd: '#0e3c3c', k: '#101620', y: '#ffe9a8' };
kind('gd_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = 46, fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 1), col = p.big ? GD.b : GD.s, i, q, age, hot = fin >= 0 ? 1 - u01((fin - 0.8) / 2.4) : 1; y += 5; g.globalAlpha *= Math.min(1, t * 9) * end;
  G.soft(g, x, y, R * 1.5 * (V.calmN ? 1 : out(u01(t / 0.3))), '#070b12', 0.72, 0.5);
  for (i = 0; i < p.cuts.length; i++) { age = t - p.cuts[i]; var s = i % 2 ? -1 : 1, hd = out(u01(age / 0.26)), rr = R * (1 - 0.13 * i), P = B.tr(function (u) { var an = -1.2 + s * u * TAU * 0.97; return [x + cos(an) * rr * (1 + 0.02 * sin(u * 23)), y + sin(an) * rr * 0.48]; }, 0, hd, 44); B.rib(g, P, function (z) { return 3.4 * Math.pow(sin(PI * (0.04 + 0.92 * z)), 0.5); }, ['#05070c', '#05070c', null], 0.25 + 0.55 * hot); B.rib(g, P, function (z) { return 1.5 * sin(PI * (0.04 + 0.92 * z)); }, [col, col, '#ffffff'], hot * (0.55 + 0.45 * Math.max(0, 1 - age * 2)), 1); }      // 칼이 돌며 판 둥근 골
  if (fin >= 0) { B.crk(g, x, y, R * 1.5, 23, 0.85 * (0.5 + 0.5 * hot), hot, p.big ? '#3ad8b0' : '#8ac4ff', '#ffffff', { n: 9, r0: out(u01(fin / 0.16)) }); G.glow(g, x, y, R * 1.2, col, 0.35 * hot, 0.5);
    for (i = 0; i < 2; i++) { q = u01((fin - i * 0.12) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y, 10 + R * 2.1 * out(q), i ? col : '#ffffff', (1 - q) * (1 - q), { w: (6 - i * 2.5) * (1 - q) + 0.7 }); }
    if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 10); i++) { var an = i / 10 * TAU, d = R * (0.9 + 0.9 * out(u01(fin / 1.2))); G.soft(g, x + cos(an) * d, y + sin(an) * d * 0.48 - 8 * u01(fin / 1.4), 11 + 8 * u01(fin), '#c8ccd0', 0.5 * (1 - u01(fin / 1.5)), 0.7); } }
  if (!V.lite && !V.calmN) G.embers(g, x, y + R * 0.3, R * 2.4, R * 2.4, time * 0.8, 17, p.big ? GD.b : GD.y, 12, 0.8);
} });
kind('gd_flag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 흰 깃발 (무늬 없음): 바람에 크게 물결치는 천, 해진 끝
  var G = K.G, a = Math.min(1, f * 20, (1 - f) * 5), up = V.calmN ? 1 : (G ? G.back(u01(p.t / 0.28)) : 1), tm = V.calmN ? 0 : time, H = 58 * up, i, T = [], M = [], Bo = [], n = 14, q; g.translate(x - 15, y + 6); g.globalAlpha *= a;
  if (G) G.shadow(g, 0, -2, 9, 0.4); g.fillStyle = GD.k; g.fillRect(-1.8, -H - 2, 3.6, H + 3); g.fillStyle = '#6a5440'; g.fillRect(-1, -H, 2, H); g.fillStyle = '#b89a72'; g.fillRect(-1, -H, 0.8, H); g.fillStyle = GD.y; g.beginPath(); g.moveTo(-2, -H - 1); g.lineTo(0, -H - 7); g.lineTo(2, -H - 1); g.fill();
  for (i = 0; i <= n; i++) { q = i / n; var w = sin(q * 7 - tm * 7.5) * 4.2 * q, w2 = sin(q * 7 - tm * 7.5 - 0.6) * 4.2 * q; T.push([1 - 31 * q * up, -H + 2 + w]); M.push([1 - 30 * q * up, -H + 13 + w * 0.5 + w2 * 0.5]); Bo.push([1 - 29 * q * up + (i === n ? 4 : 0), -H + 23 + w2 - (i % 2 && i > 9 ? 2.5 : 0)]); }
  g.lineJoin = 'round'; g.beginPath(); T.forEach(function (c) { g.lineTo(c[0], c[1]); }); g.lineTo(M[n][0] + 7, M[n][1]); for (i = n; i >= 0; i--) g.lineTo(Bo[i][0], Bo[i][1]); g.closePath(); g.strokeStyle = GD.k; g.lineWidth = 2; g.stroke(); g.fillStyle = GD.w; g.fill(); g.save(); g.clip();
  for (i = 0; i < n; i++) { var sl = (T[i + 1][1] - T[i][1]); g.fillStyle = sl > 0 ? '#8e9cb4' : '#ffffff'; g.globalAlpha = a * Math.min(0.75, Math.abs(sl) * 0.42); g.beginPath(); g.moveTo(T[i][0], T[i][1]); g.lineTo(T[i + 1][0], T[i + 1][1]); g.lineTo(Bo[i + 1][0], Bo[i + 1][1] + 4); g.lineTo(Bo[i][0], Bo[i][1] + 4); g.fill(); } g.restore();
} });
kind('gd_sword', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 칼 한 자루가 처음부터 끝까지: 돌고, 치켜들고, 꽂힌다. p.hits = 박자들
  var G = K.G, B = K.B5; if (!G || !B) return; var o = p.tid != null ? follow(V, p) : [x, y - 4], t = p.t, H = p.hits, Z = H.length - 1, i, q, col = p.big ? GD.b : GD.s, cx = o[0], cy = o[1] - 3, L = p.big ? 60 : 54, S = B.scr(V); if (V.calmN) { if (t > H[Z]) G.blade(g, x + 10, y - 42, PI / 2, 38, 3, '#e6eef8', {}); return; }
  for (i = 0; i < Z; i++) { var d = t - H[i] + 0.12; if (d < 0 || d > 0.5) continue; var s = i % 2 ? -1 : 1, k = G.io(u01(d / 0.3)), a0 = (i ? 0.6 : -2.4) + s * k * TAU * 1.02, al = 1 - u01((d - 0.3) / 0.2), tl = Math.max(0, G.io(u01((d - 0.13) / 0.36)));
    g.save(); g.translate(cx, cy); g.scale(1, 0.52); g.globalAlpha *= al;
    var AR = function (r) { return B.tr(function (u) { var an = (i ? 0.6 : -2.4) + s * u * TAU * 1.02; return [cos(an) * r, sin(an) * r]; }, tl, k, 36); };
    if (k > tl + 0.01) { B.rib(g, AR(L * 0.74), function (z) { return L * 0.27 * Math.pow(z, 1.3); }, [col, col, col], 0.55, 1); B.rib(g, AR(L * 0.95), function (z) { return 5.2 * z; }, [col, '#e8f6ff', '#ffffff'], 1, 1); B.rib(g, AR(L * 0.6), function (z) { return 2 * z; }, [col, col, '#ffffff'], 0.8, 1); }
    g.rotate(a0); G.glow(g, L * 0.6, 0, 26, col, 0.5); G.blade(g, 6, 0, 0, L * 0.86, 4.6, '#dce8f6', { glint: 1 }); g.restore();
    if (!V.lite) for (var j = 0; j < 9; j++) { var z0 = j / 9 * k, an = (i ? 0.6 : -2.4) + s * z0 * TAU, ag = k - z0; if (ag < 0.5) G.glow(g, cx + cos(an) * L * (1 + ag), cy + sin(an) * L * 0.52 * (1 + ag) - ag * 12, 4, '#ffffff', (0.5 - ag) * 1.6 * al); } }
  var r = t - H[Z], up = u01((r + 0.36) / 0.2), dr = u01((r + 0.07) / 0.07), px = x + 11, py = y + 9, BL = p.big ? 54 : 46;
  if (up > 0) { var ho = r > 0 ? 1 - u01((t - p.dur + 0.5) / 0.5) : 1, by = py - BL * 1.16 - 50 * out(up) * (1 - dr * dr) - 6 * sin(up * PI); g.save(); g.globalAlpha *= Math.min(1, up * 4) * ho;
    if (r < 0) { G.glow(g, px, by + BL * 0.6, 30 * up, col, 0.7 * up); for (i = 0; i < 9; i++) { q = (time * 2.4 + i / 9) % 1; var aa = i * 2.4, rr = 44 * (1 - q); G.glow(g, px + cos(aa) * rr, by + BL * 0.6 + sin(aa) * rr, 3, '#ffffff', q); } }
    G.blade(g, px, by, PI / 2, BL, 3.8, '#e6eef8', { glint: r < 0 ? up : Math.max(0.25, 1 - r * 1.5) }); if (r > 0) { G.glow(g, px, by + BL * 0.7, 20, col, 0.5); G.soft(g, px, py, 9, '#05070c', 0.8, 0.5); } g.restore(); }
  if (r > 0 && r < 0.9) { var w = r < 0.06 ? r / 0.06 : 1 - G.io(u01((r - 0.12) / 0.7)), n = V.lite ? 7 : 13; if (r < 0.16) G.glow(g, px, py - 10, 50, '#ffffff', (1 - r / 0.16) * 0.7);
    for (i = 0; i < n; i++) { var a1 = i / n * TAU + 0.25, rd = 30 + 22 * hs(i, 3), bx = x + cos(a1) * rd, bz = y + 6 + sin(a1) * rd * 0.48, hh = (40 + 62 * hs(i, 5)) * w, ln = cos(a1) * 15 * w; B.rib(g, B.tr(function (u) { return [bx + ln * u * u, bz + 3 - hh * u]; }, 0, 1, 12), function (z) { return 4 * Math.min(1, 0.15 + z * 5) * Math.pow(1 - z, 0.7) * w; }, [col, col, col], 0.8, 1); }      // 금에서 솟는 빛의 날
    B.rib(g, [[px, py], [px, (py + S.y0) / 2], [px, S.y0 - 10]], function (z) { return (5.5 - 3 * z) * w; }, [col, col, '#ffffff'], 0.85, 1);
    if (!V.lite) { G.debris(g, px, py, u01(r / 0.7), 5, '#7a8090', { n: 13, r: 56, h: 30, s: 3.2, dark: '#1a1e28' }); G.sparks(g, px, py - 6, u01(r / 0.6), 7, '#ffffff', { n: 16, r: 54, up: 0.9, len: 8, w: 1.5 }); } }
} });
function gdGhost(g, x, y, k, dir, tm, a, i) {      // 망령 하나: 해진 망토가 안개로 풀리는 몸, 눈만 빛나는 투구, 든 칼
  var G = K.G, B = K.B5, j; if (!(a > 0.02)) return; g.save(); g.translate(x, y); g.scale(dir * k, k); g.globalAlpha *= a; G.glow(g, 0, -14, 19, GD.b, 0.38);
  for (j = 0; j < 4; j++) B.rib(g, B.tr(function (u) { return [-3 + j * 2 - u * (20 + 6 * j), -10 + j * 3.2 + sin(u * 5 - tm * 9 + j + i) * 3.5 * u + 4 * u]; }, 0, 1, 8), function (z) { return (4.2 - j * 0.5) * (1 - z); }, [GD.b, GD.b, '#d8fff2'], 0.26, 1);
  g.fillStyle = GD.bd; g.globalAlpha *= 0.92; g.beginPath(); g.moveTo(5, -20); g.quadraticCurveTo(8.5, -10, 4.5, -1); g.lineTo(1.5, -4); g.lineTo(-1.5, 1); g.lineTo(-4, -4); g.lineTo(-8, 0); g.quadraticCurveTo(-9, -13, -4, -20); g.closePath(); g.fill(); g.strokeStyle = GD.b; g.lineWidth = 1; g.stroke();
  g.fillStyle = '#1f6a62'; g.beginPath(); g.moveTo(3.6, -19); g.quadraticCurveTo(5.6, -12, 3, -7); g.quadraticCurveTo(0, -12, -1, -19); g.fill();
  g.fillStyle = GD.bd; g.beginPath(); g.moveTo(-4.6, -18.5); g.quadraticCurveTo(-5.6, -28, 1, -28.5); g.quadraticCurveTo(6.4, -28, 6, -22); g.lineTo(4.6, -18); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-3, -27); g.quadraticCurveTo(-9, -31, -10, -25); g.quadraticCurveTo(-7, -25, -4.6, -23); g.fill(); g.stroke();
  G.glow(g, 3, -23.4, 4.5, '#eafff8', 1); g.fillStyle = '#ffffff'; g.fillRect(0.8, -24.2, 4.6, 1.3); G.blade(g, 5, -13, -0.75 + 0.35 * sin(tm * 11 + i), 17, 1.3, '#c8fff0', { guard: GD.b, hilt: GD.bd }); g.restore(); }
kind('gd_ghost', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성의 망령 군대: 둘레를 달리다가 마지막 박자에 양쪽으로 쏟아져 나간다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, H = p.hits, Z = H.length - 1, r = t - H[Z], n = V.lite ? 5 : 8, i, S = B.scr(V), tm = V.calmN ? 0 : time, L = [], q;
  if (r < 0) { for (i = 0; i < n; i++) { var an = i / n * TAU + tm * 3.1, born = V.calmN ? 1 : u01((t - i * 0.03) / 0.3); L.push([x + cos(an) * 52, y + 8 + sin(an) * 25, sin(an) < 0 ? 1 : -1, born, i]); } L.sort(function (a, b) { return a[1] - b[1]; }); L.forEach(function (q) { gdGhost(g, q[0], q[1] + 14 * (1 - q[3]), 1.1 * q[3], q[2], tm, 0.9 * q[3], q[4]); }); }
  else { var W = S.w / 2 + 60, mm = V.lite ? 8 : 16, e = u01(r / 1.1), al = 1 - u01((r - 0.75) / 0.5); for (i = 0; i < mm; i++) { var s = i % 2 ? 1 : -1, sp = 0.72 + 0.5 * hs(i, 3), d = 30 + W * 1.25 * Math.pow(e, 0.85) * sp; L.push([x + s * d, y + 8 + (hs(i, 5) - 0.5) * 92, s, i]); } L.sort(function (a, b) { return a[1] - b[1]; });
    for (i = 0; i < 6; i++) { var s2 = i % 2 ? 1 : -1, yy = y - 2 + (i - 2.5) * 15, hd = W * Math.pow(e, 0.8); B.rib(g, B.tr(function (u) { return [x + s2 * hd * u, yy + sin(u * 8 - tm * 8 + i) * 5]; }, Math.max(0, e - 0.35), 1, 14), function (z) { return 9 * sin(PI * z); }, [GD.b, GD.b, '#d8fff2'], 0.45 * al, 1); }
    L.forEach(function (q) { gdGhost(g, q[0], q[1], 1.3, q[2], tm, 0.95 * al, q[3]); }); }
} });
kind('gd_dawn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 쓰는 이의 등 쪽 위에서 새벽빛이 비스듬히 내려 오래 비추고, 빛 속에 먼지가 떠다닌다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 2.5) * u01((p.dur - t) / 1.6), ox = x - p.dir * 120, oy = S.y0 - 20, i; g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < (V.lite ? 3 : 6); i++) { var tx = x - 62 + i * 25 + sin(time * 0.5 + i * 1.7) * 6, w = 8 + 9 * hs(i, 3), gr = g.createLinearGradient(ox, oy, tx, y + 12), m = a * (0.2 + 0.16 * hs(i, 7)) * (0.8 + 0.2 * sin(time * 0.9 + i * 2)); gr.addColorStop(0, 'rgba(255,240,196,' + m.toFixed(3) + ')'); gr.addColorStop(0.75, 'rgba(255,240,196,' + (m * 0.45).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,240,196,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(ox - 3, oy); g.lineTo(ox + 3, oy); g.lineTo(tx + w, y + 14); g.lineTo(tx - w, y + 14); g.closePath(); g.fill(); }
  g.restore(); for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (time * 0.07 * (0.6 + hs(i, 11)) + hs(i, 13)) % 1; G.glow(g, x + (hs(i, 15) - 0.5) * 150 + sin(time * 0.8 + i) * 8, y + 10 - 130 * q, 1.5 + 1.5 * hs(i, 17), '#fff4d0', a * sin(PI * q)); }
} });
both('gandal', function (big) { var Bt = S('gandal', big).beats, L = Bt[Bt.length - 1];
  return { motion: big ? '푸른 망령들과 깃발 둘레를 쓸기' : '깃발을 꽂고 칼로 두 바퀴 쓸기',
    cast: function (c) { open(c, '#e8e8e0', L + 1.7, 'swoosh');
      c.gdG = c.fx('gd_ground', { x: c.ux, y: c.uy, big: big, cuts: [], dur: L + 4.4 }); c.fx('gd_flag', { x: c.ux, y: c.uy, dur: L + 3.6 });
      c.gdS = c.fx('gd_sword', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, big: big, hits: Bt, dur: L + 3.4 }); if (big) c.gdGh = c.fx('gd_ghost', { x: c.ux, y: c.uy, hits: Bt, dur: L + 1.3 });
      c.light(c.ux, c.uy, 28, big ? GD.b : '#ffffff', 0.5, 0.4); K.G.buzz(c, 16); },
    cancel: function (c) { [c.gdG, c.gdS, c.gdGh].forEach(function (q) { if (q) q.t = q.dur; }); },
    beat: function (c, i, last2) { K.B5.sync(c.gdS, Bt, i); K.B5.sync(c.gdGh, Bt, i); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ffffff', big ? GD.b : '#bcdcff'], 5, { spd: 75, up: 24, life: 0.4 }); }, 6);
      if (!last2) { if (c.gdG) c.gdG.cuts.push(c.gdG.t - 0.08); c.sfx('slash').boom('hf_blade').shake(0.22).stop(0.04).light(c.ux, c.uy, 40, '#ffffff', 0.5, 0.3); K.G.buzz(c, 28); return; }
      if (c.gdG) c.gdG.fat = c.gdG.t; c.fx('gd_dawn', { x: c.ux, y: c.uy, dir: c.u.face < 0 ? -1 : 1, dur: 4.2 });
      c.sfx('slam').boom('quakeHit').boom(big ? 'sha_soul' : 'hf_holy').flash('#ffffff', 0.08).wash(big ? GD.b : '#ffe9c0', 0.07, 0.9).light(c.ux, c.uy, 60, '#ffffff', 0.9, 0.7).shake(big ? 0.5 : 0.38).stop(0.08); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.42].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// 8.9.39 뒤: 같은 덧그림은 거두고 그 영웅의 물건으로 끝낸다 (K.w5last 는 sk2_5a.js: 마지막 박자에만 한 번 더 부른다).
// 전우치: 마지막에 큰 부적 한 장이 하늘에서 내려와 가운데 땅에 붙고, 불이 붙어 타오르며 재가 날린다.
kind('b5jw_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 하늘에서 집채만 한 부적이 내려와 박히고, 아래부터 타오르며 금빛 불기둥이 선다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, fl = V.calmN ? 1 : u01(t / 0.08), burn = V.calmN ? 0 : u01((t - 0.4) / 0.6), a = V.calmN ? 1 - u01((t - 1) / 0.5) : 1, H = 88, W = 44, cy = y + 6 - H / 2 - 170 * (1 - fl * fl), j; if (t > 0.07 && !V.calmN) { B.blast(g, x, y - 4, p.big ? 60 : 48, u01((t - 0.07) / 0.55), 9, p.big ? ['#ffffff', JW.y, JW.b, '#14384a'] : null, V.lite ? 7 : 14); for (i = 0; i < 3; i++) { q = u01((t - 0.07 - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y + 6, 12 + 108 * out(q), i === 1 ? '#ffffff' : p.big && i ? JW.b : JW.y, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } }
  if (burn < 1) { g.save(); g.globalAlpha *= a; g.translate(x, cy); G.glow(g, 0, 0, 66, JW.y, 0.5); var bl = W * 0.1 * sin(time * 9) * (V.calmN ? 0 : 1), vis = H * (1 - burn); g.beginPath(); g.rect(-W, -H / 2 - 6, W * 2, vis + 6 + (burn ? 0 : 6)); g.clip(); function sh(m) { g.beginPath(); g.moveTo(-W / 2 - m, -H / 2 - m); g.lineTo(W / 2 + m, -H / 2 - m); g.quadraticCurveTo(W / 2 + m + bl, 0, W / 2 + m, H / 2 + m); g.lineTo(-W / 2 - m, H / 2 + m); g.quadraticCurveTo(-W / 2 - m + bl, 0, -W / 2 - m, -H / 2 - m); g.closePath(); } sh(3); g.fillStyle = JW.k; g.fill(); sh(0); g.fillStyle = JW.y; g.fill(); g.fillStyle = JW.yl; g.fillRect(-W / 2, -H / 2, 7, H); g.strokeStyle = JW.r; g.lineWidth = 2; g.strokeRect(-W / 2 + 5, -H / 2 + 5, W - 10, H - 10); g.lineCap = 'round'; g.fillStyle = JW.r; g.beginPath(); g.arc(0, -24, 7.4, 0, TAU); g.fill(); g.lineWidth = 2.4; g.beginPath(); for (i = 0; i < 8; i++) { var ra = i * PI / 4; g.moveTo(cos(ra) * 9.6, -24 + sin(ra) * 9.6); g.lineTo(cos(ra) * 12.6, -24 + sin(ra) * 12.6); } g.stroke(); g.lineWidth = 3.6; for (i = 0; i < 4; i++) { g.beginPath(); for (var wv = 0; wv <= 12; wv++) g.lineTo(-13 + wv * 26 / 12, -1 + i * 9 + 2.8 * sin(wv * 1.05 + i * 1.6)); g.stroke(); } g.restore(); if (burn > 0) for (i = 0; i < 6; i++) B.fire(g, x + (i - 2.5) * 8, cy - H / 2 + vis + 8, 15, 36, time + i * 0.3, i + 3, 1, null, 3); }
  for (i = 0; i < (V.lite ? 4 : 7); i++) { var an = i / 7 * TAU + 0.2, al = Math.min(1, Math.max(0, t - 0.15) * 4) * u01((p.dur - t) / 1.1); B.fire(g, x + cos(an) * 33, y + 8 + sin(an) * 15, 14, 27 * al, time + i * 0.3, i + 5, al, p.big && i % 2 ? ['#ffffff', JW.b, '#0c5a84'] : null, 3); }
} });
// 이누마키와 쇼코가 쓰던 없는 소리 이름은 cle_bell 로 바꿨다.
if (K.w5last) { 
  K.w5last('jeonwoochi', function (c, big) { c.fx('jw_world', { x: c.cx, y: c.cy, big: big, dur: 4.1 }); c.fx('b5jw_rain', { x: c.cx, y: c.cy, big: big, dur: 4.3 }); c.fx('b5jw_seal', { x: c.cx, y: c.cy, big: big, dur: 4.2 }); }); }



if (K.w5last) { 
  }

kind('b5jw_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅의 금과, 하늘에서 끝까지 팔랑이며 내리는 부적
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), hot = 1 - u01((t - 0.8) / 2.2), i, Q = B.scr(V); G.soft(g, x, y + 7, 62, '#1c0e06', 0.7 * a, 0.5); B.crk(g, x, y + 7, 84, 291, 0.9 * a, hot, p.big ? JW.b : JW.y, JW.yl, { n: 9, r0: out(u01((t - 0.06) / 0.13)) }); if (V.calmN) return; for (i = 0; i < (V.lite ? 7 : 17); i++) { var q = (t * (0.2 + 0.13 * hs(i, 3)) + hs(i, 5)) % 1; jwTag(g, Q.x0 + Q.w * hs(i, 7) + 15 * sin(t * 1.9 + i), Q.y0 + (y + 44 - Q.y0) * q, 0.68, 0.6 * sin(t * 1.9 + i), cos(t * 3 + i), a * Math.min(1, t * 2.5, q * 7, (1 - q) * 5), p.big && i % 2); }
} });
function b5nail(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#14100c'; g.fillRect(-4.6, -15, 9.2, 4.4); g.beginPath(); g.moveTo(-2.4, -11); g.lineTo(2.4, -11); g.lineTo(0, 2); g.closePath(); g.fill(); g.fillStyle = '#8a8890'; g.fillRect(-3.6, -14, 7.2, 2.6); g.beginPath(); g.moveTo(-1.4, -11); g.lineTo(1.4, -11); g.lineTo(0, 0); g.closePath(); g.fill(); g.fillStyle = '#e0e0e8'; g.fillRect(-3.6, -14, 2.4, 2.6); g.restore(); }
kind('b5nb_nails', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 터진 인형의 짚이 높이 솟았다가 하늘하늘 내려온다
  var B = K.B5; if (!B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 3) * u01((p.dur - t) / 1), n = V.lite ? 10 : 26, i; for (i = 0; i < n; i++) { var sp = 0.2 + 0.16 * hs(i, 3), q = (t * sp + 0.12 * hs(i, 5)), up = out(u01(t / 0.5)), px = x + (hs(i, 7) - 0.5) * 170 * up + 9 * sin(time * 1.7 + i), py = y - 6 - (y - S.y0) * (0.35 + 0.6 * hs(i, 9)) * up + (S.y1 - S.y0) * 0.5 * q, an = time * (1 + hs(i, 11)) + i, L = 6 + 5 * hs(i, 13); if (py > y + 22 + 18 * hs(i, 15)) { py = y + 22 + 18 * hs(i, 15); an = i; } B.rib(g, [[px - cos(an) * L, py - sin(an) * L * 0.6], [px, py], [px + cos(an) * L, py + sin(an) * L * 0.6]], function (z) { return 0.3 + 0.55 * z; }, ['#3a2208', i % 4 ? '#e0a840' : nbPink, '#fff0a8'], a); }
} });
kind('b5sk_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 풀린 실이 빛의 나비가 되어 천천히 날아오른다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2) * u01((p.dur - t) / 1), i, j; for (i = 0; i < (V.lite ? 5 : 12); i++) { var q = u01((t - 0.1 - 0.09 * i) / 3.4), an = i * 2.4; if (q <= 0) continue; var X = x + cos(an) * (18 + 66 * out(q)) * (0.7 + 0.5 * hs(i, 3)) + 9 * sin(t * 2.2 + i), Y = y - 60 + sin(an) * 30 * out(q) - 76 * q * hs(i, 5) + 50 * (1 - q) * hs(i, 7) + 5 * sin(t * 3.4 + i), al = a * Math.min(1, q * 9), fl = 0.35 + 0.65 * Math.abs(sin(t * 9 + i * 2)), k = 0.9 + 0.5 * hs(i, 9); G.glow(g, X, Y, 17, SK5.g, 0.6 * al); g.save(); g.globalAlpha *= al; g.translate(X, Y); g.rotate(0.4 * sin(t * 1.4 + i)); g.scale(k, k); for (j = -1; j <= 1; j += 2) { g.save(); g.scale(j * fl, 1); [[SK5.gd, 1.3], [i % 3 ? SK5.g : '#ffffff', 0]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); g.ellipse(6, -4, 6.4 + c[1], 4.6 + c[1], -0.6, 0, TAU); g.fill(); g.beginPath(); g.ellipse(4.6, 4, 4.4 + c[1], 3.2 + c[1], 0.6, 0, TAU); g.fill(); }); g.fillStyle = SK5.gl; g.beginPath(); g.ellipse(7, -4.6, 3, 1.8, -0.6, 0, TAU); g.fill(); g.restore(); } B.rib(g, [[0, -6], [0, 6]], function () { return 1; }, [SK5.gd, '#ffffff', null], 1); g.restore(); }
} });
if (K.w5last) { K.w5last('nobara', function (c) { c.fx('b5nb_nails', { x: c.cx, y: c.cy, dur: 4.4 }); });
  
  
  
  
  
  
  
  }
})();
