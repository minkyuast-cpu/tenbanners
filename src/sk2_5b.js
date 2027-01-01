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
    desc: '흰 가운 소매를 걷는다. 가장 다친 아군 위에 큰 상처 자국이 떠오르고 실이 한 땀씩 꿰매 닫는다. 다음으로 다친 아군에게도 차례로. 모두 마공의 140%만큼 고치고 상태 이상을 푼다. 그 싸움 동안 최대 체력 +8%. 고치는 3초 동안 움직이지 못한다.' },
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
function kind(name, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function path(g, P, c, w, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function S(id, big) { return DS.SKILLS[DS.wiUlt(id, big)]; }
function last(id, big) { var B = S(id, big).beats; return B[B.length - 1]; }
function open(c, col, dur, sfx) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.dim(dur).castPose(col).sfx(sfx || 'magic'); }
function both(id, fn) { [false, true].forEach(function (big) { K.reg(id, big, fn(big)); }); }
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

// ── 이제마: 병과마다 정해진 깃발의 빛을 두 번, 각성은 보따리를 풀며 네 번 보낸다. ──
var ljSilk = [['#8a1938','#f54142','#ff9882'],['#23378d','#3188fb','#8ae6ff'],['#ac5017','#ffb71c','#fff780'],['#62688e','#d4e9ff','#ffffff']];
var ljInk = '#2a182f', ljGold = '#ffc45b', ljLight = '#fffacd';
// wi3의 fourOf와 같은 차례. 같은 병과는 박자가 바뀌어도 같은 실을 받는다.
function ljType(v) {
  var j = { inf:1, pike:1, mar:1, cav:2, fly:2, arc:2, cle:0, sha:0, mon:3, mag:3 }[v.cls];
  if (j == null) j = { m_sword:1, m_pike:1, m_lancer:2, m_archer:2, m_templar:3, m_sister:3 }[v.type];
  if (j != null) return j;
  var h = 0, s = String(v.type || v.id || '');
  for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h) % 4;
}
function ljPx(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
function ljCross(g, x, y, c, r) { ljPx(g,c,x-r,y-1,2*r,2); ljPx(g,c,x-1,y-r,2,2*r); }
function ljPole(j) { return [(j % 2 ? -1 : 1) * (j < 2 ? 28 : 23), j < 2 ? -10 : -36]; }
kind('lj_flags', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, t = f * p.dur, calm = V.calmN, lite = DS.ultMotion.compact(V);
  if (a.cut) return;
  var b = t - a.at, beat = calm ? 0 : sin(PI * u01(b * 3)), big = p.big, i, j, col;
  var fadeOut = u01((p.dur - t) / 0.36), wind = calm ? 0 : t * (big ? 9 : 6);
  g.translate(x,y);
  for (i = 3; i >= 0; i--) {
    var pole = ljPole(i), s = i % 2 ? -1 : 1, foot = i < 2 ? 21 : 5, age = t - (3-i)*0.04;
    var up = calm ? 1 : out(age*5), fly = calm ? 1 : out((age-0.08)*4)*out(fadeOut);
    if (!up) continue;
    var top = Math.round(foot + (pole[1]-foot)*up), h = foot-top;
    g.save(); g.translate(pole[0],top); g.scale(s,1); g.globalAlpha = fadeOut * up;
    col = ljSilk[i]; g.lineJoin = 'round';
    // 8.9.33 다시 그림 (붓의 결): 네모로 짜던 깃발을 부드러운 비단으로. 금빛 깃대와 꼭지, 물결치는 천 (먹빛 테 · 짙은 그늘 · 밝은 윗단), 두 갈래 끝
    g.fillStyle = ljInk; g.fillRect(-2.2,-4,3.6,h+5); g.fillStyle = ljGold; g.fillRect(-1.2,-4,1.6,h+4); g.fillStyle = ljInk; g.fillRect(-3.4,h-2,6,3.4); g.fillStyle = ljGold; g.fillRect(-3,h-2,5.2,1.2);
    g.fillStyle = ljInk; g.beginPath(); g.arc(-0.4,-5.6,3.2,0,TAU); g.fill(); g.fillStyle = ljGold; g.beginPath(); g.arc(-0.4,-5.6,2.2,0,TAU); g.fill(); g.fillStyle = ljLight; g.beginPath(); g.arc(-1,-6.2,0.8,0,TAU); g.fill();
    var n = ((big ? 21 : 17) + (big ? 4 : 2)*beat) * fly * 1.3, T = [], B2 = [], M2 = [];
    if (n > 2) {
      for (j = 0; j <= 12; j++) { var u = j/12, xx = 1+u*n, wave = sin(xx*0.38/1.3-wind+i*0.7), v = u*(wave*(big ? 4 : 2)-5*beat)+1; T.push([xx,v]); M2.push([xx,v+8]); B2.push([xx,v+14]); }
      g.beginPath(); for (j = 0; j <= 12; j++) g.lineTo(T[j][0],T[j][1]); g.lineTo(T[12][0]-5,M2[12][1]-1); for (j = 12; j >= 0; j--) g.lineTo(B2[j][0],B2[j][1]); g.closePath();
      g.strokeStyle = ljInk; g.lineWidth = 2; g.stroke(); g.fillStyle = col[1]; g.fill();
      g.beginPath(); for (j = 0; j <= 11; j++) g.lineTo(M2[j][0],M2[j][1]+1.6); for (j = 11; j >= 0; j--) g.lineTo(B2[j][0],B2[j][1]-0.8); g.closePath(); g.fillStyle = col[0]; g.fill();      // 아래쪽 그늘
      g.strokeStyle = col[2]; g.lineWidth = 2; g.beginPath(); for (j = 0; j <= 12; j++) g.lineTo(T[j][0],T[j][1]+1.6); g.stroke();      // 밝은 윗단
      g.strokeStyle = ljGold; g.lineWidth = 1; g.beginPath(); for (j = 0; j <= 11; j++) g.lineTo(B2[j][0],B2[j][1]-1); g.stroke();
      if (n >= 11) { g.fillStyle = ljLight; g.beginPath(); g.arc(M2[5][0],M2[5][1]-1,2.6,0,TAU); g.fill(); g.fillStyle = col[0]; g.beginPath(); g.arc(M2[5][0],M2[5][1]-1,1.2,0,TAU); g.fill(); }      // 가운데의 둥근 점 (글자나 문양 없음)
    }
    if (beat && !lite && K.G) K.G.flare(g,-0.4,-5.6,5+beat*6,ljLight,0.9*beat,i);
    g.restore();
  }
  if (!big) return;
  // 약 보따리: 옥빛 보자기를 붉은 끈으로 묶었다. 풀리면 약초 잎과 붉은 꽃이 솟고, 박자마다 빛가루가 부채꼴로 날린다
  var op = calm ? 1 : out((t-0.29)*4), w = 10+3*op;
  g.translate(0,24+(calm ? 0 : (1-out(t*5))*10-2*beat)); g.globalAlpha = fadeOut*out(t*6); g.lineJoin = 'round';
  if (op) { for (j = -3; j <= 3; j++) { var lh = (10+beat*5)*op*(1-Math.abs(j)*0.14), lx = j*3.2; g.beginPath(); g.moveTo(lx,-2); g.quadraticCurveTo(lx-3+j*1.4,-lh*0.6,lx+j*2.2,-lh-2); g.quadraticCurveTo(lx+3+j*1.4,-lh*0.5,lx,-2); g.closePath(); g.strokeStyle = '#215946'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = j%2 ? '#72a946' : '#bff655'; g.fill(); }
    var lift = (14+beat*5)*op; g.strokeStyle = '#72a946'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0,-2); g.lineTo(0,-lift); g.stroke(); g.fillStyle = ljInk; g.beginPath(); g.arc(0,-lift-1,4,0,TAU); g.fill(); g.fillStyle = '#dd4532'; g.beginPath(); g.arc(0,-lift-1,3,0,TAU); g.fill(); g.fillStyle = '#ff9152'; g.beginPath(); g.arc(-0.6,-lift-1.8,1.5,0,TAU); g.fill(); }
  g.beginPath(); g.moveTo(-w,-3); g.quadraticCurveTo(-w-2,8,-w+4,9); g.lineTo(w-4,9); g.quadraticCurveTo(w+2,8,w,-3); g.quadraticCurveTo(0,-7+4*op,-w,-3); g.closePath(); g.strokeStyle = ljInk; g.lineWidth = 2; g.stroke(); g.fillStyle = '#11aaa2'; g.fill();
  g.fillStyle = '#065367'; g.beginPath(); g.moveTo(-w+1,3); g.quadraticCurveTo(-w,8,-w+4,8.4); g.lineTo(w-4,8.4); g.quadraticCurveTo(w,8,w-1,3); g.closePath(); g.fill(); g.strokeStyle = '#7ef2d4'; g.lineWidth = 1; g.beginPath(); g.moveTo(-w+2,-1.6); g.quadraticCurveTo(0,-5+4*op,w-2,-1.6); g.stroke();
  g.fillStyle = ljInk; g.fillRect(-3.6,-2,7.2,10); g.fillStyle = '#ff5443'; g.fillRect(-2.6,-1.4,5.2,8.8); g.fillStyle = ljGold; g.beginPath(); g.arc(0,3,2.2,0,TAU); g.fill(); g.fillStyle = ljLight; g.beginPath(); g.arc(-0.5,2.5,0.8,0,TAU); g.fill();
  if (!lite && b < 0.37 && K.G) for (j=0;j<8;j++) { var z = (j-3.5)*0.36, d = out(b/0.37); K.G.flare(g,sin(z)*29*d,-4-cos(z)*22*d,5*(1-d*0.5),a.clean ? ljLight : ljGold,1-d*d,j); }
} });
kind('lj_line', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var v = V.vu && V.vu[p.tid];
  if (p.a.cut || !v || v.gone || v.dying >= 0 || v.u.dead || v.u.veil) return;
  var c = ljSilk[p.j], x = v.x*16+13, y = v.y*16+2, calm = V.calmN, lite = DS.ultMotion.compact(V);
  var q = calm ? 1 : out(f*2.5), n = lite ? 18 : 54, dx = x-p.sx, dy = y-p.sy, i, u, px, py;
  var alpha = u01((1-f)*2.2), G = K.G; n = lite ? 8 : 16;      // 8.9.33: 점으로 잇던 빛의 실을 부드러운 세 겹의 줄로
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (var pass = 0; pass < 3; pass++) { g.globalAlpha = alpha*(pass === 0 ? 0.5 : pass === 1 ? 0.9 : 1); g.strokeStyle = pass === 0 ? c[0] : pass === 1 ? c[1] : c[2]; g.lineWidth = pass === 0 ? 4 : pass === 1 ? 2.2 : 0.8; g.beginPath();
    for (i=0;i<=n;i++) { u = q*i/n; px = p.sx+u*dx; py = p.sy+u*dy-38*u*(1-u); g.lineTo(px,py); } g.stroke(); }
  g.globalAlpha = alpha;
  if (q < 1) { if (G) { G.glow(g,px,py,9,c[1],0.8); G.flare(g,px,py,7,ljLight,0.9,f*9); } }
  else { px = x; py = y-(calm?2:7*f); if (G) { G.ring(g,x,y+14,4+12*out(f),c[1],(1-f)*(1-f),{ w:2 }); G.glow(g,px,py,10,c[1],0.7*(1-f)); G.flare(g,px,py,9*(1-f*0.5),ljLight,0.9*(1-f),0.3); } }
} });
both('leejema', function (big) { var L = last('leejema', big);
  return { motion: big ? '약 보따리를 열고 깃발 빛 네 번 보내기' : '네 빛깔 체질 깃발을 꽂기',
    cast: function (c) {
      open(c, '#e8b84a', L + 0.8, 'chant');
      var a = c.lj = { cast:c.v && c.v.cast, at:-1, x:c.ux, y:c.uy };
      c.flags = c.fx('lj_flags', { x:c.ux, y:c.uy, big:big, dur:L+0.69, a:a });
    },
    cancel: function (c) { if (c.lj) { c.lj.cut = true; DS.ultMotion.cancelPose(c,c.lj); } },
    beat: function (c, i, fin) {
      var a = c.lj; if (!a || a.cut) return;
      if (c.flags) { a.at = c.flags.t; a.clean = big && !i; }
      c.hits(function (x,y,n,v) {
        if (v.dead || v.veil || v.role === 'shade' || v.side !== c.u.side) return;
        var j = ljType(v), pole = ljPole(j);
        c.fx('lj_line', { x:x, y:y, tid:v.id, j:j, a:a, sx:a.x*16+8+pole[0], sy:a.y*16+14+pole[1], dur:fin?0.55:big?0.38:0.46 });
      }, c.lite ? 4 : 8);
      c.sfx('heal');
    } };
});

// ── 전우치: 비처럼 붙은 노란 부적과 펑 하고 바뀌는 두 연기 ──
function jwFold(g, pts, col, rim) {
  g.fillStyle = col; g.beginPath(); g.moveTo(pts[0], pts[1]);
  for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.closePath(); g.fill();
  if (rim) { g.lineJoin = 'round'; g.strokeStyle = rim; g.lineWidth = 0.7; g.stroke(); }
}
// 부챗살 사이로 번지는 주홍빛. 각성 때는 구름 위에서 푸른 뒷면을 펼친다.
kind('jw_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.calmN ? 1 : out(f * 3) * out((1 - f) * 3), a = fade(f, 0.12, 0.28), i;
  g.globalAlpha = a; g.translate(x, y);
  if (p.big) {
    for (i = -2; i <= 2; i++) {
      var v = 7 + Math.abs(i) * 0.6 + sin(i * 2) * 1.3;
      dot(g, i * 6, v, 5, '#418997', a * 0.85);
      dot(g, i * 6, v - 1.8, 4.7, '#d6ffef', a * 0.9);
      dot(g, i * 6 + 1, v - 3.7, 2.5, '#fffcea', a * 0.85);
    }
    g.globalAlpha = a;
  }
  g.translate(0, -11); g.rotate(p.dir * (0.58 + (V.calmN ? 0 : 0.45 * f)));
  for (i = -5; i < 5; i++) {
    var t = i * w * 0.26, h = (i + 1) * w * 0.26;
    jwFold(g, [0,0, 20*sin(t),-20*cos(t), 20*sin(h),-20*cos(h)], i % 2 ? '#ffe8ac' : '#d79948', '#5d2a23');
    jwFold(g, [8*sin(t),-8*cos(t), 19*sin(t),-19*cos(t), 19*sin(h),-19*cos(h), 8*sin(h),-8*cos(h)],
      p.big ? (i % 2 ? '#21707b' : '#48bda6') : (i % 2 ? '#ba2922' : '#f15d2b'));
  }
  dot(g, 0, -14, 3 * w, '#ffefa1', a); dot(g, 0, 0, 1.7, '#ffc450', a);
} });
kind('jw_tags', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var n = p.lean ? 5 : 8, el = f * p.dur, rip = u01((el - p.fin) / 0.36);
  for (var i = 0; i < n; i++) {
    var second = p.big && i % 2, delay = (second ? p.first : 0) + hs(i, 3) * 0.09;
    var q = u01((el - delay) / ((second ? p.next : p.first) - delay));
    if (!q) continue;
    var an = TAU * i / n + 0.24, z = V.calmN ? 0 : (1 - q), turn = i * 4 + q * 7;
    var bx = x + (29 + 14 * out(rip)) * cos(an) + 8 * sin(turn) * z;
    var by = y - 4 + 18 * sin(an) - (1 - q * q) * (V.calmN ? 8 : 38) - 9 * sin(rip * PI);
    g.save(); g.translate(bx, by); g.rotate(cos(an) * 0.32 + sin(turn) * z + (V.calmN ? 0 : 3 * rip));
    g.scale((1 - 0.65 * z * Math.abs(cos(turn))) * (1 - rip * 0.6), 1 - rip * 0.75);
    g.globalAlpha = u01(q * 5) * (1 - rip);
    jwFold(g, [-3.5,-7, 3.5,-7, 3.5,4, 1,7, -3.5,7], '#ffda58', '#672e21');
    jwFold(g, [-3,-6.5, 3,-6.5, 3,-3, -3,1], '#fff6b2');
    jwFold(g, [1,7, 1,4, 3.5,4], '#ba4b24');
    g.fillStyle = second ? '#11546b' : '#b71c1b'; g.fillRect(-2,-5.5,4,1.5);
    path(g, [[-1.8,-2.6],[1.6,-1.6],[-1.6,1],[1.6,1.6],[-1,4.8]], g.fillStyle, 1.2, g.globalAlpha);
    g.restore();
  }
} });
// 두 자리에서 맞물려 풀리는 구름과 한 가닥 실
kind('jw_puff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = 1 - f, r = V.calmN ? 10 : 5 + 10 * out(f), dx = p.tx * 16 + 8 - x, dy = p.ty * 16 + 8 - y;
  g.translate(x, y - 5);
  for (var i = 0; i < 2; i++) {
    g.save(); g.translate(i * dx, i * dy); g.scale(i ? -1 : 1, i ? -1 : 1);
    g.globalAlpha = a; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(dx / 2, dy / 2 - r * 1.6, dx, dy);
    g.strokeStyle = i ? '#ff873b' : '#fff7b3'; g.lineWidth = 1.8 * a; g.stroke();
    for (var j = 0; j < 5; j++) {
      var t = j * TAU / 5 + r * 0.13, u = r * cos(t), v = r * sin(t) * 0.6;
      dot(g, u, v, 4 * a + 1, '#74b1ae', a);
      dot(g, u, v - 1, 3.7 * a + 1, '#fffbe1', a);
    }
    g.restore();
  }
} });
kind('jw_straw', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var o = follow(V, p), a = fade(f, 0.09, 0.33), j = V.calmN ? 0 : sin(f * 15) * Math.pow(1 - f, 3);
  g.translate(o[0], o[1] + 8); g.scale(1 - j * 0.15, 1 + j * 0.15); g.rotate(j * 0.18);
  g.globalAlpha = a;
  jwFold(g, [-1,1,-1,-13,1,-13,1,1], '#71412b', '#411c1d');
  jwFold(g, [-8,-13,8,-13,8,-10,-8,-10], '#e7a752', '#572d20');
  jwFold(g, [-4,-17,-2,-12,-5,-3,-2,-5,0,-3,1,-6,4,-3,2,-13,4,-17], '#e6a63f', '#542716');
  path(g, [[-2,-15],[-1,-11],[-2,-6]], '#fff598', 1.3, a);
  jwFold(g, [-8,-16,0,-21,8,-16,0,-15], '#ffcf67', '#492117');
  jwFold(g, [0,-21,8,-16,2,-16], '#b7742b');
  jwFold(g, [-3,-13,3,-13,7,-9,2,-11,-3,-11], '#ed3427', '#761e14');
} });
both('jeonwoochi', function (big) { var Bt = S('jeonwoochi', big).beats, fin = Bt[Bt.length - 1];
  return { motion: big ? '구름 위에서 부적을 뿌리고 허수아비로' : '부적 비를 뿌리고 먼 적과 자리 바꾸기',
    cast: function (c) {
      open(c, '#ffd84a', fin + 0.8, 'wind');
      c.fx('jw_fan', { x: c.ux, y: c.uy, big: big, dir: c.dx < 0 ? -1 : 1, dur: Bt[Bt.length - 2] });
      c.fx('jw_tags', { x: c.cx, y: c.cy, lean: c.lite, big: big, first: Bt[0], next: Bt[1], fin: fin, dur: fin + 0.36 });
    },
    beat: function (c, i, L) {
      c.sfx(L ? 'boom' : 'swoosh').shake(L ? 0.22 : 0.06);
      if (!L) return;
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ffd84a', '#c8281a', '#fff8d0'], 6, { spd: 60, up: 30, life: 0.4 }); }, 8);
      if (big) (c.ids || []).slice(0, 5).forEach(function (id) { var q = c.pos(id); if (q) c.fx('jw_straw', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.9 }); });
    } };
});

// ── 토도 (8.9.32 다듬기, 붓은 K.G): 머리 위에서 마주치는 큰 두 손바닥과 「짝!」의 충격, 바뀐 두 자리를 잇는 푸른 번개, 마지막 주먹의 내리꽂힘 (각성은 검붉은 불꽃) ──
var TD = { b: '#4a8ae8', bl: '#e0ecff', s: '#e0a880', sd: '#8a5030', sl: '#ffd8b8', k: '#1c100a', r: '#e81a2a' };
kind('td_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = p.t, R = 42, k = out(u01(t / 0.25)), i, q, age, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.4 ? 1 - u01((fin - 0.4) / 1.5) * 0.85 : 1, col = p.big && fin >= 0 ? TD.r : TD.b;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, R * 1.4 * k, '#0a0e18', 0.75, 0.55); G.glow(g, x, y, R * 1.1 * k, col, 0.28 * cool, 0.5); G.ring(g, x, y, R * k, col, 0.5 * cool, { w: 1.5 });
  for (q = 0; q < p.at.length; q++) { age = t - p.at[q]; if (age < 0 || age > 0.8) continue; for (i = 0; i < 2; i++) { var an = u01((age - i * 0.08) / 0.55); if (an > 0 && an < 1) G.ring(g, x, y, 8 + R * 1.5 * out(an), i ? TD.b : TD.bl, (1 - an) * (1 - an), { w: (4 - i) * (1 - an) + 1 }); } }
  if (fin >= 0) { G.crack(g, x, y - 4, R * (0.45 + 0.5 * out(u01(fin / 0.2))), 6, 0.9, col); if (!V.lite) { if (fin < 0.55) G.debris(g, x, y, fin / 0.55, 5, '#5a6478', { n: 12, r: R * 1.3, h: 22, s: 2.8 }); G.embers(g, x, y + R * 0.4, R * 2, R * 1.4, time * 1.3, 9, p.big ? TD.r : TD.bl, 10, cool); } }
} });
kind('td_clap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 머리 위의 큰 두 손바닥 (어두운 테 · 살빛 · 밝은 면): 벌렸다가 마주치는 순간 충격이 사방으로 튄다
  var G = K.G, q = f < 0.35 ? Math.pow(f / 0.35, 2.2) : 1, a = 1 - u01((f - 0.55) / 0.45), gap = 26 * (1 - q), k, j, s, pass, hit = f >= 0.35 ? (f - 0.35) / 0.65 : -1;
  g.translate(x, y - 36);
  if (G && hit >= 0) { if (hit < 0.3) G.glow(g, 0, 0, 30, '#ffffff', (1 - hit / 0.3) * 0.8); G.ring(g, 0, 0, 6 + 44 * out(hit), TD.bl, (1 - hit) * (1 - hit), { w: 3 * (1 - hit) + 1, sq: 1 }); G.lines(g, 0, 0, 10 + 14 * hit, 24 + 40 * hit, 14, 3, '#ffffff', (1 - hit) * 0.8); if (!V.lite) G.sparks(g, 0, 0, hit, 5, TD.bl, { n: 10, r: 30, up: 0.3, len: 6 }); }
  g.scale(1.55, 1.55); g.globalAlpha *= a;
  for (s = -1; s <= 1; s += 2) { g.save(); g.translate(s * (gap * 0.7 + 4), 0); g.scale(s, 1);
    for (pass = 0; pass < 3; pass++) { g.fillStyle = pass === 0 ? TD.k : pass === 1 ? (s < 0 ? TD.s : TD.sd) : (s < 0 ? TD.sl : TD.s); var m = pass === 0 ? 0.9 : pass === 2 ? -1.1 : 0;
      for (k = 0; k < 4; k++) { g.beginPath(); g.ellipse(-1.5 + k * 0.2, -10 + k * 3.6 - (pass === 2 ? 0.5 : 0), 6.4 - Math.abs(k - 1.5) * 0.8 + m, Math.max(0.4, 1.7 + m * 0.8), 0.15, 0, TAU); g.fill(); }
      g.beginPath(); g.ellipse(-5 - (pass === 2 ? 0.8 : 0), -2 - (pass === 2 ? 1 : 0), 4.6 + m, 7 + m, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-2, 5, 4 + m, Math.max(0.4, 1.8 + m * 0.8), -0.6, 0, TAU); g.fill(); }
    g.restore(); }
} });
kind('td_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 자리가 바뀌는 순간: 두 자리를 잇는 푸른 번개와 양쪽의 번쩍임, 남는 잔상의 테
  var G = K.G; if (!G) return; var a = 1 - f, x0 = x, y0 = y - 8, x1 = p.tx * 16 + 8, y1 = p.ty * 16 - 4, fk = Math.floor(f * 12);
  G.bolt(g, x0, y0, x1, y1, TD.b, a, 3 + fk, { w: 2.2, jit: 8, segs: 7, fork: 2 }); G.bolt(g, x0, y0, x1, y1, '#ffffff', a * 0.9, 7 + fk, { w: 0.9, jit: 5, segs: 7, fork: 0 });
  [[x0, y0], [x1, y1]].forEach(function (q, i) { G.hit(g, q[0], q[1], 12, f, TD.bl, i + 2); G.ring(g, q[0], q[1] + 12, 4 + 16 * out(f), TD.b, a * a, { w: 2 }); G.pillar(g, q[0], q[1] + 12, 6 * a, 40, TD.b, 0.6 * a); });
} });
kind('td_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 주먹이 내리꽂힌 자리의 기둥과 섬광. 각성은 검붉은 불꽃이 튄다
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, top = V.cam.y - 14, col = p.big ? TD.r : TD.b, fk = Math.floor(t * 24), i, an; y += 4;
  if (t < 0.5) { G.pillar(g, x, y, (p.big ? 20 : 15) * (1 - t / 0.5), y - top, col, 0.8 * (1 - t / 0.5)); G.pillar(g, x, y, 5 * (1 - t / 0.5), y - top, '#ffffff', 0.85 * (1 - t / 0.5)); }
  if (t < 0.16) G.glow(g, x, y - 10, 48, '#ffffff', (1 - t / 0.16) * 0.8);
  if (p.big && t < 0.6 && !V.lite) for (i = 0; i < 6; i++) { an = hs(fk, i + 2) * TAU; G.bolt(g, x, y - 8, x + cos(an) * (24 + 22 * hs(fk, i)), y - 8 + sin(an) * (14 + 12 * hs(fk, i)), i % 2 ? '#1a0a0e' : TD.r, 1 - t / 0.6, fk * 3 + i, { w: 1.6, jit: 5, segs: 6, fork: 1 }); }      // 검붉은 불꽃
  G.lines(g, x, y - 8, 14 + 40 * t, 40 + 90 * t, 16, 5, TD.bl, (1 - f) * 0.6, 0.6);
  if (!V.lite) G.sparks(g, x, y - 8, u01(t / 0.6), 7, p.big ? '#ffb0a0' : TD.bl, { n: 14, r: 48, up: 0.8, len: 7 });
} });
both('todo', function (big) { var Z = last('todo', big);
  return { motion: big ? '손뼉 세 번에 자리 섞고 검은 불꽃 주먹' : '손뼉 두 번에 자리 바꾸고 주먹',
    cast: function (c) { open(c, '#4a8ae8', Z + 1.6, 'qi'); c.tdF = c.fx('td_floor', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 2.4 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.tdF) c.tdF.t = c.tdF.dur; },
    beat: function (c, i, L) { if (c.tdF) { c.tdF.at.push(c.tdF.t); if (L) c.tdF.fat = c.tdF.t; }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, L && big ? ['#1a1a1a', '#e81a2a', '#ffffff'] : ['#e0ecff', '#4a8ae8'], 5, { spd: 60, up: 30, life: 0.4 }); }, 6);
      if (!L || !big) { c.fx('td_clap', { x: c.ux, y: c.uy, d: -0.17, dur: 0.5 }); if (!i) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '짝!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.6 }); }
      if (!L) { c.sfx('punch').shake(0.2).stop(0.03).light(c.ux, c.uy, 40, TD.bl, 0.6, 0.25); K.G.buzz(c, 30); return; }
      c.fx('td_fist', { x: c.ux, y: c.uy, big: big, dur: 0.8 });
      c.sfx('punch').boom('slam').boom('quakeHit').flash('#ffffff', 0.08).wash(big ? TD.r : TD.b, 0.07, 0.7).shake(big ? 0.45 : 0.34).stop(0.07).light(c.ux, c.uy, 50, TD.bl, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 판다 (8.9.32 다듬기, 붓은 K.G): 부풀어 오른 고릴라 몸 (검은 몸 · 흰 가슴 · 밝은 모서리, 얼굴 없음), 두 주먹이 땅을 칠 때마다 큰북처럼 퍼지는 물결과 튀는 흙. 마지막 내리치기에 땅이 갈라진다 ──
var PD = { k: '#111114', d: '#2c2c34', l: '#5a5a66', w: '#f0f0f0', wl: '#ffffff' };
kind('pd_ape', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, o = follow(V, p), up = V.calmN ? 1 : (G ? G.back(u01(p.t / 0.35)) : out(u01(p.t / 0.35))), a = fade(f, 0.06, 0.2) * 0.92, k = (p.big ? 1.3 : 1.05) * up, hit = p.hitT != null ? u01(1 - (p.t - p.hitT) / 0.2) : 0, lift = (1 - hit) * 9, s, pass;
  g.translate(o[0], o[1] + 4); if (G) G.glow(g, 0, -24 * k, 34 * k, '#ffffff', 0.18 * a);
  g.scale(k, k); g.globalAlpha *= a; g.lineCap = 'round';
  for (s = -1; s <= 1; s += 2) { g.strokeStyle = PD.k; g.lineWidth = 10; g.beginPath(); g.moveTo(s * 14, -34); g.quadraticCurveTo(s * 29, -24, s * 22, -4 - lift); g.stroke(); }      // 뒤쪽 테
  g.fillStyle = PD.k; g.beginPath(); g.moveTo(-15, -5); g.quadraticCurveTo(-24, -31, -9, -41.5); g.quadraticCurveTo(0, -46, 9, -41.5); g.quadraticCurveTo(24, -31, 15, -5); g.closePath(); g.fill(); g.beginPath(); g.arc(0, -44.5, 8.2, 0, TAU); g.fill();
  g.fillStyle = PD.d; g.beginPath(); g.moveTo(-13, -7); g.quadraticCurveTo(-21, -30, -8, -40); g.quadraticCurveTo(0, -44, 8, -40); g.quadraticCurveTo(21, -30, 13, -7); g.closePath(); g.fill(); g.beginPath(); g.arc(0, -44.5, 7, 0, TAU); g.fill();
  g.fillStyle = PD.l; g.beginPath(); g.moveTo(-12, -12); g.quadraticCurveTo(-18, -29, -8, -38.6); g.quadraticCurveTo(-11, -26, -9, -12); g.fill(); g.beginPath(); g.arc(-2.4, -46.6, 3, 0, TAU); g.fill();      // 밝은 모서리
  g.fillStyle = '#c8c8d0'; g.beginPath(); g.ellipse(0, -24, 7.6, 9.6, 0, 0, TAU); g.fill(); g.fillStyle = PD.w; g.beginPath(); g.ellipse(-0.8, -25, 6, 8, 0, 0, TAU); g.fill();      // 흰 가슴 (무늬 없음)
  g.fillStyle = PD.w; g.beginPath(); g.ellipse(0, -42.4, 4.4, 3.2, 0, 0, TAU); g.fill();
  for (s = -1; s <= 1; s += 2) { for (pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? PD.l : PD.d; g.lineWidth = pass ? 2 : 8; g.beginPath(); g.moveTo(s * 14, -34 - (pass ? 2.4 : 0)); g.quadraticCurveTo(s * 28, -24 - (pass ? 2.4 : 0), s * 22, -4 - lift - (pass ? 1 : 0)); g.stroke(); }
    g.fillStyle = PD.k; g.beginPath(); g.arc(s * 22, -2 - lift, 7.4, 0, TAU); g.fill(); g.fillStyle = PD.d; g.beginPath(); g.arc(s * 22, -2 - lift, 6.2, 0, TAU); g.fill(); g.fillStyle = PD.l; g.beginPath(); g.arc(s * 22 - 1.6, -4 - lift, 3, 0, TAU); g.fill();
    if (G && hit > 0) { G.glow(g, s * 22, 4, 14, '#ffffff', hit * 0.7); G.ring(g, s * 22, 5, 12 * (1.5 - hit), PD.wl, hit, { w: 2 }); } }
} });
kind('pd_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 두드린 물결: 검은 띠와 흰 띠가 겹쳐 큰북 가죽처럼 퍼진다. 흙이 튀고 먼지가 인다
  var G = K.G; if (!G) return; var R = (p.r + 0.6) * 16, a = 1 - f, i, q, an; y += 4;
  G.soft(g, x, y, R * 1.1, '#0e0e12', 0.55 * a, 0.5);
  for (i = 0; i < 3; i++) { q = u01(f * 1.2 - i * 0.12); if (q > 0 && q < 1) { G.soft(g, x, y, R * out(q) * 1.02, '#0e0e12', 0.18 * (1 - q), 0.46); G.ring(g, x, y, R * out(q), i % 2 ? '#b8b8c4' : PD.wl, (1 - q) * (1 - q), { w: (p.fin ? 5.5 : 4) * (1 - q) + 1 }); } }
  if (p.fin) { G.crack(g, x, y - 4, R * 0.6 * out(u01(f / 0.25)), 7, 0.9 * (1 - u01((f - 0.5) / 0.5))); if (f < 0.2) G.glow(g, x, y - 8, R, '#ffffff', (1 - f / 0.2) * 0.7); }
  if (!V.lite && !V.calmN) { G.debris(g, x, y, f, 5, '#6a6258', { n: p.fin ? 13 : 7, r: R * 1.1, h: p.fin ? 24 : 15, s: 2.6 }); for (i = 0; i < 6; i++) { an = (i + 0.5 * hs(i, 3)) / 6 * TAU; G.puff(g, x + cos(an) * R * 0.8 * out(f), y + sin(an) * R * 0.4 * out(f), f, i + 7, '#c8c0b0', 0.6, { n: 2, r: 8, s: 7, rise: 8, flat: 1 }); } }
} });
kind('pd_form', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신한 동안 발밑의 흑백 기운
  var G = K.G; if (!G) return; var o = follow(V, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), t = V.calmN ? 0 : time;
  G.soft(g, o[0], o[1] + 6, 17, '#0e0e12', 0.5 * a, 0.5); G.ring(g, o[0], o[1] + 6, 13 + sin(t * 6) * 1.5, PD.wl, 0.55 * a, { w: 1.4 }); G.ring(g, o[0], o[1] + 6, 9 + sin(t * 6 + 1) * 1.2, '#8a8a96', 0.4 * a, { w: 1, core: false });
} });
both('panda', function (big) { var Z = last('panda', big);
  return { motion: big ? '고릴라 몸으로 큰북 다섯 번 치기' : '고릴라 몸으로 땅을 두드리기',
    cast: function (c) { open(c, '#f0f0f0', Z + 1.4, 'qi'); c.ape = c.fx('pd_ape', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, big: big, dur: Z + 0.7 }); c.shake(0.12); K.G.buzz(c, [20, 40, 20]); },
    cancel: function (c) { if (c.ape) c.ape.t = c.ape.dur; },
    beat: function (c, i, L) { if (c.ape) c.ape.hitT = c.ape.t; c.fx('pd_ring', { x: c.ux, y: c.uy, r: L ? 2.4 : 1.8, fin: L, dur: L ? 1.1 : 0.55 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#f0f0f0', '#5a5a66', '#1a1a1a'], 4, { spd: 55, up: 34, life: 0.4 }); }, 8);
      if (!L) { c.sfx('punch').boom('quakeHit').shake(0.22).stop(0.03); K.G.buzz(c, 34); return; }
      c.sfx('slam').boom('slam').boom('quakeHit').flash('#ffffff', 0.08).shake(big ? 0.45 : 0.34).stop(0.07).light(c.ux, c.uy, 50, '#ffffff', 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 노바라: 세 못이 부채꼴로 박힌다. 짚단을 친 박자에만 세 머리가 함께 울린다. ──
var nbInk = '#210e25', nbPink = '#ff3869', nbGold = '#ffcc55', nbWhite = '#fff9ea';
function nbRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function nbSpike(g, x, y, ang, hot, big) {      // 8.9.33 다시 그림 (붓의 결): 못 하나. 끝으로 갈수록 가늘어지는 쇠못과 둥근 못머리, 달아오르면 분홍빛
  var G = K.G; g.save(); g.translate(x, y); g.rotate(ang); g.lineJoin = 'round';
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
kind('nb_echo', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var o = follow(V,p), a = 1 - f, calm = V.calmN, lite = V.lite || V.fxK < 1;
  var r = (calm ? 0.65 : 0.4 + out(f * 1.6) * 0.6) * (p.big ? p.fin ? 38 : 24 : 29), i, w = 0.6 + a * 1.7;
  g.translate(o[0],o[1]); g.lineJoin = 'bevel'; g.beginPath();
  var dx = p.sx - o[0], dy = p.sy - o[1];
  g.moveTo(dx,dy); g.lineTo(dx*0.55,dy*0.55-4); g.lineTo(dx*0.61,dy*0.61+2); g.lineTo(0,0);
  if (p.big) {
    var n = lite ? 3 : p.fin ? 7 : 4;
    for (i = 0; i < n; i++) {
      var len = r * (0.7 + hs(i,7)*0.5), j = len * (i % 3 ? -0.19 : 0.21), h = w * (i % 2 ? 0.65 : 1.2);
      g.save(); g.rotate(TAU * (i + hs(i,2)*0.38) / n + p.ang - 0.25);
      g.moveTo(len * f * 0.56,0); g.lineTo(len*0.43,j-h); g.lineTo(len*0.38,-h);
      g.lineTo(len*0.86,-j); g.lineTo(len*0.48,h); g.lineTo(len*0.52,j+h); g.closePath();
      if (!lite) {
        g.moveTo(len*0.43,j); g.lineTo(len*0.53,1.6*j); g.lineTo(len*0.61,1.4*j); g.lineTo(len*0.74,2*j);
        g.moveTo(len*0.96,-j); g.lineTo(len*1.08,-1.5*j);
      }
      g.restore();
    }
  } else for (i = 0; i < (lite ? 1 : 3); i++) {
    var rx = r * (1 - i * 0.26), phase = i * 2.3;
    g.moveTo(rx*cos(phase),rx*0.6*sin(phase)); g.ellipse(0,0,rx,rx*0.6,0,phase,phase+5.5);
  }
  g.globalAlpha = a * (calm ? 0.6 : 1); g.strokeStyle = nbPink; g.lineWidth = w * 1.9; g.stroke();
  g.strokeStyle = nbWhite; g.lineWidth = w * 1.25; g.stroke();
  g.strokeStyle = p.big ? nbInk : '#b82052'; g.lineWidth = w * 0.7; g.stroke();
  if (p.big) { g.fillStyle = nbInk; g.fill(); }
} });
// 8.9.32 다듬기 (붓은 K.G): 대상의 발밑이 어둡게 물들고, 못이 박힐 때마다 분홍 고리가 인다. 인형을 내리치면 박힌 자리에서 울림이 겹겹이 퍼지고 (각성은 검은 번개가 튄다), 분홍빛이 천천히 식는다
kind('nb_res', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || V.calmN) return; var o = follow(V, p), x = o[0], y = o[1] + 4, t = p.t, i, q, age, last = p.st.length ? t - p.st[p.st.length - 1] : -1, hot = last < 0 ? 0.6 : 1 - u01((last - 0.4) / 1.5) * 0.85, fk = Math.floor(time * 18), an;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6);
  G.soft(g, x, y, 36, '#14060e', 0.8, 0.55); G.soft(g, x, y, 22, '#14060e', 0.55, 0.55); G.glow(g, x, y, 30, nbPink, 0.32 * hot, 0.5);
  for (q = 0; q < p.nl.length; q++) { age = t - p.nl[q]; if (age >= 0 && age < 0.35) G.ring(g, x, y, 5 + 20 * out(age / 0.35), nbPink, Math.pow(1 - age / 0.35, 2), { w: 2 }); }
  for (q = 0; q < p.st.length; q++) { age = t - p.st[q]; if (age < 0 || age > 1) continue;
    for (i = 0; i < 4; i++) { an = u01((age - i * 0.08) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 6 + (p.big ? 74 : 58) * out(an), i % 2 ? nbWhite : nbPink, (1 - an) * (1 - an), { w: (5 - i) * (1 - an) + 1 }); }
    if (age < 0.16) G.glow(g, x, y - 8, 40, nbWhite, (1 - age / 0.16) * 0.7);
    if (p.big && age < 0.45 && !V.lite) for (i = 0; i < 5; i++) { an = hs(fk, i + q) * TAU; G.bolt(g, x, y - 8, x + cos(an) * (26 + 20 * hs(fk, i)), y - 8 + sin(an) * (16 + 10 * hs(fk, i)), i % 2 ? '#3a0a2a' : nbPink, 1 - age / 0.45, fk * 3 + i, { w: 1.5, jit: 5, segs: 6, fork: 1 }); } }
  if (p.st.length) { G.crack(g, x, y - 4, 16 + 12 * out(u01(last / 0.2)), 7, 0.85, nbPink); if (!V.lite) G.embers(g, x, y + 10, 60, 50, time * 1.3, 9, nbPink, 9, hot); }
} });
both('nobara', function (big) { var Bt = S('nobara', big).beats, fin = Bt[Bt.length - 1];
  return { motion: big ? '못 셋을 박고 인형을 두 번 내리치기' : '못 셋을 박고 짚 인형을 내리치기',
    cast: function (c) {
      open(c, '#e85a8a', fin + 1.6, 'swoosh'); c.nails = [];
      var t0 = DS.ultMotion && DS.ultMotion.castTarget ? DS.ultMotion.castTarget(c) : null; c.nbR = c.fx('nb_res', { x: c.cx, y: c.cy, tid: t0, lx: c.cx, ly: c.cy, big: big, nl: [], st: [], dur: fin + 2.4 }); K.G.buzz(c, 12);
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
      c.sfx(L ? 'slam' : 'hit').boom('slam').shake(L ? (big ? 0.45 : 0.34) : 0.24).stop(L ? 0.07 : 0.04).light(c.cx, c.cy, 44, nbWhite, 0.8, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) c.flash(nbWhite, 0.07).wash(nbPink, 0.06, 0.7);
      if (!q) return;
      c.nails.forEach(function (n) { if (n.tid === id) n.ring = n.t; });
      c.fx('nb_echo', { x:q[0], y:q[1], tid:id, lx:q[0], ly:q[1], ang:c.ang, sx:s ? s.x*16+8+s.dir*16 : c.ux*16+8, sy:s ? s.y*16+1 : c.uy*16+8, big:big, fin:L, dur:L ? 0.51 : 0.35 });
      c.burst(q[0], q[1] - 0.6, big ? ['#1a0a18', '#e85a8a', '#ffffff'] : ['#e85a8a', '#ffe0ec'], 8, { spd: 60, up: 30, life: 0.4 });
    } };
});

// ── 이누마키 (8.9.32 다듬기, 붓은 K.G): 확성기에서 겨눈 쪽으로 퍼지는 굵은 소리 고리, 말의 띠에 두 겹으로 조여 박자마다 금이 가는 적, 마지막 한마디에 띠가 깨져 튀는 조각과 빛기둥 ──
var IM = { w: '#ffffff', s: '#c8d0e0', g: '#a8acb4', gd: '#4a4e58', k: '#1c1e26', b: '#9ad0ff' };
kind('in_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var i, q, R, hx = x + cos(p.an) * 9, hy = y - 11;
  g.save(); g.translate(hx, hy); g.rotate(p.an); g.globalAlpha *= 1 - u01((f - 0.7) / 0.3);      // 확성기: 어두운 테 · 잿빛 나팔 · 밝은 테두리 (글자 없음)
  g.fillStyle = IM.k; g.beginPath(); g.moveTo(-5, -2.6); g.lineTo(5, -6.6); g.lineTo(5, 6.6); g.lineTo(-5, 2.6); g.closePath(); g.fill(); g.fillRect(-8, -2, 4, 4); g.fillStyle = IM.s; g.beginPath(); g.moveTo(-4, -1.8); g.lineTo(4, -5.4); g.lineTo(4, 0); g.lineTo(-4, 0); g.fill(); g.fillStyle = IM.g; g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.lineTo(4, 5.4); g.lineTo(-4, 1.8); g.fill(); g.fillStyle = IM.w; g.fillRect(4, -6, 1.2, 12);
  g.restore();
  for (i = 0; i < 3; i++) { q = u01(f * 1.4 - i * 0.16); if (q <= 0 || q >= 1) continue; R = 10 + (p.fin ? 96 : 76) * out(q);
    G.slash(g, hx - cos(p.an) * R * 0.15, hy - sin(p.an) * R * 0.15, p.an, R, 0.5, IM.gd, { arc: 1.5, w: 0.16 * (1 - q) + 0.04, stay: 0.01, lag: 0, tail: 0.02 }); g.save(); g.globalAlpha *= 1 - q; G.slash(g, hx - cos(p.an) * R * 0.15, hy - sin(p.an) * R * 0.15, p.an, R, 0.5, i % 2 ? IM.b : IM.w, { arc: 1.4, w: 0.1, stay: 0.01, lag: 0, tail: 0.02 }); g.restore(); }
  if (f < 0.25) G.glow(g, hx + cos(p.an) * 8, hy + sin(p.an) * 8, 18, IM.w, (1 - f / 0.25) * 0.8);
} });
kind('in_stone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 굳은 적 (8.9.33 다시 그림): 몸을 가리는 잿빛 껍질 대신, 몸을 두 겹으로 조이는 말의 띠. 박자마다 조여 들며 금이 가고, 마지막 한마디에 조각나 튀며 빛기둥이 선다
  var G = K.G, o = follow(V, p), el = f * p.dur, a = Math.min(1, el / 0.15), br = u01((el - p.brk) / 0.35), seg = p.brk / 3, cr = Math.min(3, Math.floor(el / seg)), pulse = 1 - u01((el - cr * seg) / 0.2), j, i, n = 18, cx = o[0], top = V.cam.y - 14; if (!G) return;
  if (!br) { G.soft(g, cx, o[1] + 5, 15, IM.k, 0.6 * a, 0.5); G.glow(g, cx, o[1] - 6, 18, IM.b, 0.3 * a);
    for (j = 0; j < 2; j++) { var cy = o[1] - 3 - j * 9, R = (12 - j * 1.4) * (1 + 0.25 * pulse), sp = (V.calmN ? 0 : time * (j ? -1.6 : 1.6));
      for (var pass = 0; pass < 2; pass++) { g.save(); g.globalAlpha *= a * (pass ? 1 : 0.45); g.lineCap = 'round';      // 뒤쪽 반은 흐리게, 앞쪽 반은 또렷이
        for (var lay = 0; lay < 3; lay++) { g.strokeStyle = lay === 0 ? IM.k : lay === 1 ? '#9aa8c4' : IM.w; g.lineWidth = lay === 0 ? 4.2 : lay === 1 ? 2.4 : 0.8; g.beginPath(); g.ellipse(cx, cy - (lay === 2 ? 0.8 : 0), R, R * 0.36, 0, pass ? 0 : PI, pass ? PI : TAU); g.stroke(); }
        if (pass) { g.fillStyle = IM.k; for (i = 0; i < n; i++) { var an = i / n * TAU + sp; if (sin(an) < 0.1) continue; if (i % 3 === 0) g.fillRect(cx + cos(an) * R - 0.7, cy + sin(an) * R * 0.36 - 1.5, 1.4, 3); } }      // 띠의 마디
        g.restore(); } }
    for (j = 0; j < cr; j++) G.crack(g, cx, o[1] - 8, 7 + j * 2, j + 3 + (p.sd || 0), 0.8 * a, IM.b);      // 박자마다 늘어나는 금
    if (pulse > 0 && cr > 0) G.flare(g, cx, o[1] - 8, 8 * pulse, IM.w, 0.8 * pulse, cr);
    return; }
  if (br < 1) { if (br < 0.6) { G.pillar(g, cx, o[1] + 5, 14 * (1 - br / 0.6), o[1] + 5 - top, IM.b, 0.8 * (1 - br / 0.6)); G.pillar(g, cx, o[1] + 5, 4.4 * (1 - br / 0.6), o[1] + 5 - top, IM.w, 0.9 * (1 - br / 0.6)); }
    G.ring(g, cx, o[1] + 5, 5 + 30 * out(br), IM.b, (1 - br) * (1 - br), { w: 3 }); G.ring(g, cx, o[1] - 6, 6 + 22 * out(br), IM.w, (1 - br) * 0.8, { w: 1.6, sq: 0.36 });
    G.debris(g, cx, o[1] - 4, br, (p.sd || 1) + 3, IM.s, { n: 10, r: 30, h: 24, s: 3, dark: IM.k }); if (!V.lite) G.sparks(g, cx, o[1] - 6, br, (p.sd || 1) + 6, IM.w, { n: 7, r: 24, up: 0.6, len: 5 }); }
} });
both('inumaki', function (big) { var Bt = S('inumaki', big).beats, hold = big ? 1.5 : 1.2, Z = Bt[Bt.length - 1];
  return { motion: big ? '확성기로 굳히고 한마디로 깨뜨리기' : '확성기 한마디로 적 넷을 굳히기',
    cast: function (c) { open(c, '#c8d0e0', Z + 1.2, 'chant'); K.G.buzz(c, 12); },
    beat: function (c, i, L) { c.fx('in_ring', { x: c.ux, y: c.uy, an: c.ang, fin: L, dur: 0.65 });
      if (!i) { c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '터져라!' : '멈춰!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.8 });
        (c.ids || []).slice(0, 4).forEach(function (id, k) { var q = c.pos(id); if (q) c.fx('in_stone', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sd: k + 1, brk: big ? Bt[2] - Bt[0] : hold, dur: (big ? Bt[2] - Bt[0] : hold) + 0.4 }); }); }
      c.sfx(L ? 'boom' : 'chant').shake(L ? (big ? 0.42 : 0.32) : 0.16).stop(L ? 0.06 : 0.03).light(c.cx, c.cy, 44, IM.w, L ? 0.8 : 0.5, 0.3); K.G.buzz(c, L ? [80, 40, 150] : 26);
      if (L) c.boom('slam').flash(IM.w, 0.07).wash(IM.b, 0.05, 0.6); } };
});

// ── 메구미 (8.9.32 다듬기, 붓은 K.G): 쓰는 이의 발밑에서 그림자가 길게 흘러가 웅덩이가 되고, 웅덩이가 끓다가 짐승이 솟는 순간 검은 물기둥과 푸른 테가 터진다 ──
var MGS = { k: '#06070f', d: '#14182e', b: '#5a6aa8', l: '#e8f0ff' };
kind('mg_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, grow = V.calmN ? 1 : out(u01(t / 0.3)), a = Math.min(1, t * 8) * u01((p.dur - t) / 0.6), R = p.r * grow, tm = V.calmN ? 0 : time, i, an, rr, q, fin = p.fat != null ? t - p.fat : -1, fx0 = p.from[0], fy0 = p.from[1];
  g.globalAlpha *= a; y += 4;
  if (t < 0.9) { q = 1 - u01((t - 0.4) / 0.5); g.save(); g.globalAlpha *= q; g.lineCap = 'round'; g.strokeStyle = MGS.k; g.lineWidth = 7; g.beginPath(); g.moveTo(fx0, fy0); g.quadraticCurveTo((fx0 + x) / 2, (fy0 + y) / 2 + 8, fx0 + (x - fx0) * grow, fy0 + (y - fy0) * grow); g.stroke(); g.strokeStyle = MGS.b; g.lineWidth = 1; g.stroke(); g.restore(); }      // 흘러가는 그림자
  G.soft(g, x, y, R * 1.35, MGS.k, 0.9, 0.5);
  g.fillStyle = MGS.k; g.beginPath(); for (i = 0; i <= 26; i++) { an = i / 26 * TAU; rr = R * (1 + 0.07 * sin(an * 5 + tm * 2.4) + 0.04 * sin(an * 9 - tm * 3)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * 0.46); } g.fill();
  g.fillStyle = MGS.d; g.beginPath(); g.ellipse(x - R * 0.12, y - R * 0.06, R * 0.62, R * 0.24, 0, 0, TAU); g.fill();
  G.ring(g, x, y, R * 1.02, MGS.b, 0.55 + 0.2 * sin(tm * 5), { w: 1.5 });
  if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 6); i++) { q = (tm * 0.9 + hs(i, 3)) % 1; an = hs(i, 5) * TAU; rr = R * 0.7 * hs(i, 7); G.ring(g, x + cos(an) * rr, y + sin(an) * rr * 0.46, 1.5 + 4 * q, MGS.b, (1 - q) * 0.8, { w: 1 }); }      // 끓는 거품
  if (fin >= 0) { q = u01(fin / 0.6); for (i = 0; i < 3; i++) { an = u01((fin - i * 0.09) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 8 + R * 1.7 * out(an), i ? MGS.b : MGS.l, (1 - an) * (1 - an), { w: (5 - i) * (1 - an) + 1 }); }
    if (!V.lite && !V.calmN) G.embers(g, x, y + R * 0.4, R * 2, R * 1.5, tm * 1.3, 9, MGS.b, 10, 1 - u01((fin - 0.6) / 1)); }
} });
kind('mg_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 짐승이 솟는 순간: 검은 물기둥이 튀어 오르고 푸른 빛이 샌다
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, i, an, h, k = t < 0.14 ? t / 0.14 : 1 - G.io(u01((t - 0.14) / 0.5)), R = p.r; y += 4;
  for (i = 0; i < (V.lite ? 7 : 13); i++) { an = i / 13 * TAU; h = (30 + 26 * hs(i, 3)) * k; var bx = x + cos(an) * R * 0.75, by = y + sin(an) * R * 0.34;
    g.fillStyle = MGS.k; g.beginPath(); g.moveTo(bx - 5, by); g.quadraticCurveTo(bx - 2 + cos(an) * 4, by - h * 0.6, bx + cos(an) * 7, by - h); g.quadraticCurveTo(bx + 3 + cos(an) * 3, by - h * 0.5, bx + 5, by); g.fill();
    g.fillStyle = MGS.d; g.beginPath(); g.moveTo(bx - 1, by); g.quadraticCurveTo(bx + cos(an) * 4, by - h * 0.55, bx + cos(an) * 6, by - h * 0.9); g.quadraticCurveTo(bx + 2.4, by - h * 0.4, bx + 3, by); g.fill(); }
  if (t < 0.2) G.glow(g, x, y - 10, R, MGS.l, (1 - t / 0.2) * 0.6);
  G.pillar(g, x, y, 12 * k, 90 * k, MGS.b, 0.6 * k);
  if (!V.lite) { G.sparks(g, x, y - 10, u01(t / 0.6), 5, MGS.l, { n: 12, r: R * 1.1, up: 0.9, len: 6 }); G.debris(g, x, y, u01(t / 0.6), 7, MGS.d, { n: 10, r: R * 1.2, h: 26, s: 2.6, dark: MGS.k }); }
} });
kind('mg_tongue', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 두꺼비가 박자마다 혀를 뻗는다: 끌어당기는 고리가 안으로 조여 든다
  var G = K.G; if (!G) return; var R = (p.r + 0.4) * 16, a = 1 - f, q = sin(f * PI);
  G.ring(g, x, y + 4, R * (1 - 0.6 * out(f)), MGS.b, a * 0.8, { w: 2 * a + 1 }); G.ring(g, x, y + 4, R * (0.7 - 0.5 * out(f)), MGS.l, a * 0.5, { w: 1 });
  G.streak(g, x + 5, y - 7, x + 5 + R * 0.8 * q, y - 3, 2.2, '#ff9ab0', a); G.glow(g, x + 5 + R * 0.8 * q, y - 3, 6, MGS.l, a * 0.8);
} });
both('megumi', function (big) {
  return { motion: big ? '그림자 늑대와 두꺼비를 부르기' : '그림자 웅덩이에서 늑대를 부르기',
    cast: function (c) { open(c, '#5a6aa8', 2.2, 'dark'); K.G.buzz(c, 14); },
    mark: function (c, e) { c.mgP = c.fx('mg_pool', { x: c.cx, y: c.cy, r: big ? 44 : 34, from: [c.ux * 16 + 8, c.uy * 16 + 8], dur: e.dur + 2.4 }); },
    cancel: function (c) { if (c.mgP) c.mgP.t = c.mgP.dur; },
    beat: function (c, i, L) { if (c.mgP) c.mgP.fat = c.mgP.t; c.fx('mg_burst', { x: c.cx, y: c.cy, r: big ? 44 : 34, dur: 0.8 });
      c.sfx(L ? 'slam' : 'dark').boom('slam').shake(L ? (big ? 0.45 : 0.34) : 0.26).stop(L ? 0.07 : 0.04).light(c.cx, c.cy, 44, MGS.l, 0.7, 0.4); if (L) c.flash(MGS.l, 0.07).wash(MGS.b, 0.06, 0.7); K.G.buzz(c, L ? [80, 40, 150] : 40);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#0a0c18', '#5a6aa8', '#e8f0ff'], 5, { spd: 50, up: 30, life: 0.4 }); }, 8); } };
});

// ── 죠고 (8.9.32 다듬기, 붓은 K.G): 발밑에서 번지는 갈라진 용암 밭 (그을린 땅 · 붉은 틈 · 흰 심, 한 번 구워 둔다), 틈에서 솟는 세 겹 불기둥, 각성은 화면 위 끝에서 꽂히는 큰 별똥 ──
var JG2 = { r: '#ff5a2a', rd: '#a81c08', y: '#ffd8a0', k: '#160804' };
function jgLines(q, R) { var i, j, an, d, px, py; q.beginPath(); for (i = 0; i < 11; i++) { an = hs(i, 2) * TAU; px = cos(an) * R * 0.1; py = sin(an) * R * 0.1; q.moveTo(px, py); for (j = 1; j <= 4; j++) { an += (hs(i * 7 + j, 3) - 0.5) * 0.7; d = R * (0.1 + 0.9 * j / 4 * (0.7 + 0.3 * hs(i, 5))); q.lineTo(cos(an) * d, sin(an) * d); } } }
kind('jg_crack', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 붉게 갈라져 끓는 용암 밭
  var G = K.G; if (!G || typeof document === 'undefined') return; var el = f * p.dur, up = V.calmN ? 1 : out(u01(el / 0.35)), a = Math.min(1, el * 8, (p.dur - el) / 0.8), R = 3.4 * 16, i, fl = V.calmN ? 0.8 : 0.7 + 0.3 * sin(time * 5), an, q;
  if (!p.cv) { var cv = document.createElement('canvas'), S2 = R + 10; cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round'; q.globalCompositeOperation = 'lighter';
    q.strokeStyle = JG2.rd; q.globalAlpha = 0.55; q.lineWidth = 7; jgLines(q, R); q.stroke(); q.strokeStyle = JG2.r; q.globalAlpha = 0.95; q.lineWidth = 2.8; jgLines(q, R); q.stroke(); q.strokeStyle = JG2.y; q.globalAlpha = 0.9; q.lineWidth = 0.9; jgLines(q, R); q.stroke(); p.cv = cv; p.cvR = S2; }
  g.globalAlpha *= a; y += 4;
  G.soft(g, x, y, R * 1.3 * up, JG2.k, 0.85, 0.5); G.soft(g, x, y, R * 0.85 * up, JG2.k, 0.6, 0.5); G.glow(g, x, y, R * 1.1 * up, JG2.r, 0.35 * fl, 0.5);
  g.save(); g.translate(x, y); g.scale(up, up * 0.46); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= fl; g.drawImage(p.cv, -p.cvR, -p.cvR, p.cvR * 2, p.cvR * 2); g.restore();
  G.ring(g, x, y, R * up, JG2.r, 0.45 * fl, { w: 1.5 });
  if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 7); i++) { an = hs(i, 9) * TAU; q = R * (0.3 + 0.6 * hs(i, 11)); G.glow(g, x + cos(an) * q, y + sin(an) * q * 0.46, 7 + 4 * sin(time * 3 + i * 2), JG2.r, 0.6 * up); }      // 끓는 웅덩이
  if (!V.calmN && !V.lite) G.embers(g, x, y + R * 0.4, R * 2, R * 1.5, time, 13, '#ffb050', 12, 0.9);
} });
kind('jg_pillar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 틈에서 솟는 불기둥들 (한 조각이 모두)
  var G = K.G; if (!G) return; var P = p.pts || [[x, y]], j, k = f < 0.25 ? (V.calmN ? 1 : G.back(f / 0.25)) : 1 - G.io(u01((f - 0.4) / 0.6)), h = p.h || 34;
  for (j = 0; j < P.length; j++) { G.glow(g, P[j][0], P[j][1] - h * 0.3, h * 0.55 * k, JG2.rd, 0.6 * k); G.fire(g, P[j][0], P[j][1] + 6, 11, h * k * (0.85 + 0.3 * hs(j, 3)), time, j + 3, Math.min(1, k * 1.5));
    G.ring(g, P[j][0], P[j][1] + 5, 4 + 14 * out(f), JG2.y, (1 - f) * (1 - f), { w: 2 }); if (!V.lite && !V.calmN && j < 4) G.sparks(g, P[j][0], P[j][1] - 6, f, j + 7, JG2.y, { n: 5, r: 18, up: 1.1, len: 5 }); }
} });
kind('jg_star', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 화면 위 끝에서 꽂히는 큰 별똥 (검은 돌 · 붉은 불 · 흰 심) 과 꽂힌 자리의 터짐
  var G = K.G; if (!G) return; var t = f * p.dur, fall = u01(t / p.hit), q = fall * fall, top = V.cam.y - 30, bx = x + 70 * (1 - q), by = y + (top - y) * (1 - q), hit = t - p.hit, i, an; y += 4;
  if (hit < 0) { G.ring(g, x, y, 40 - 26 * fall, JG2.y, 0.3 + 0.5 * fall, { w: 1.2 + fall }); G.streak(g, bx + 46, by - 82, bx, by, 9, JG2.r, 0.9); G.streak(g, bx + 24, by - 42, bx, by, 5, JG2.y, 0.9);
    G.glow(g, bx, by, 24, JG2.r, 0.8); g.fillStyle = JG2.k; g.beginPath(); g.arc(bx, by, 9.4, 0, TAU); g.fill(); g.fillStyle = '#5a2a1c'; g.beginPath(); g.arc(bx - 1, by - 1, 7.4, 0, TAU); g.fill(); g.fillStyle = JG2.r; g.beginPath(); g.arc(bx + 2.4, by + 2.4, 4.4, 0, TAU); g.fill(); g.fillStyle = JG2.y; g.beginPath(); g.arc(bx + 3.4, by + 3.4, 2, 0, TAU); g.fill(); return; }
  if (hit < 0.6) { G.pillar(g, x, y, 24 * (1 - hit / 0.6), y - top, JG2.r, 0.85 * (1 - hit / 0.6)); G.pillar(g, x, y, 9 * (1 - hit / 0.6), y - top, JG2.y, 0.9 * (1 - hit / 0.6)); }
  if (hit < 0.18) G.glow(g, x, y - 10, 70, '#ffffff', (1 - hit / 0.18) * 0.85);
  for (i = 0; i < 3; i++) { an = u01((hit - i * 0.09) / 0.7); if (an > 0 && an < 1) G.ring(g, x, y, 10 + 80 * out(an), i === 1 ? JG2.y : JG2.r, (1 - an) * (1 - an), { w: (7 - i * 2) * (1 - an) + 1 }); }
  if (!V.calmN) { for (i = 0; i < (V.lite ? 5 : 9); i++) { an = i / 9 * TAU; var k = hit < 0.15 ? hit / 0.15 : 1 - G.io(u01((hit - 0.3) / 0.8)); G.fire(g, x + cos(an) * 26, y + sin(an) * 12 + 4, 10, 34 * k * (0.7 + 0.5 * hs(i, 3)), time, i + 3, Math.min(1, k * 1.5)); }
    if (!V.lite) { if (hit < 0.6) G.debris(g, x, y, hit / 0.6, 5, '#5a2a1c', { n: 14, r: 60, h: 30, s: 3.2, dark: JG2.k }); G.puff(g, x, y - 10, u01(hit / 1.4), 7, '#3a2c28', 0.6, { n: 8, r: 34, s: 12, rise: 26 }); } }
} });
both('jogo', function (big) { var Bt = S('jogo', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '별똥을 떨어뜨려 용암 밭 넓히기' : '땅을 굴러 용암 밭 만들기',
    cast: function (c) { open(c, '#ff5a2a', Z + 1.8, 'fire'); if (big) c.fx('jg_star', { x: c.ux, y: c.uy, hit: Bt[3], dur: Bt[3] + 1.5 }); c.shake(0.14).light(c.ux, c.uy, 34, JG2.r, 0.6, 0.4); K.G.buzz(c, [16, 40, 16]); },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { if (pts.length < (c.lite ? 3 : 6)) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 10);
      if (pts.length) c.fx('jg_pillar', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, h: L ? 50 : 34, dur: 0.7 });
      c.sfx(L ? 'boom' : 'fire').boom(L ? 'fireRoar' : 'quakeHit').shake(L ? (big ? 0.45 : 0.34) : 0.2).stop(L ? 0.07 : 0.03).light(c.ux, c.uy, 60, JG2.r, 0.7, 0.6); K.G.buzz(c, L ? [80, 40, 150] : 30);
      if (L) { c.flash(JG2.y, 0.08).wash(JG2.r, 0.08, 0.8); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } },
    zone: function (c, e) { c.fx('jg_crack', { x: c.ux, y: c.uy, dur: e.dur }); },
    zoneTick: function (c, e) { var pts = []; (e.ids || []).slice(0, 4).forEach(function (id) { var q = c.pos(id); if (q) pts.push([q[0] * 16 + 8, q[1] * 16 + 4]); }); if (pts.length) c.fx('jg_pillar', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, h: 24, dur: 0.5 }); } };
});

// ── 마히토 (8.9.32 다듬기, 붓은 K.G): 줄을 따라 훑고 가는 큰 잿빛 손 (어두운 테 · 잿빛 · 밝은 손등), 손이 지나간 길에 남는 푸른 잿빛 자국, 꼭두각시가 흙처럼 부풀어 일어나는 자리 ──
var MH = { g: '#9aa8b8', gd: '#4a5468', gl: '#e8f0f8', k: '#141822', b: '#7ad0e8' };
kind('mh_trail', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, P = p.pts, n = P && P.length; if (!G || !n || V.calmN) return; var t = p.t, i, k, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.5) : 1;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6);
  for (i = 0; i < n; i++) { k = out(u01((t - i * 0.03) / 0.2)); G.soft(g, P[i][0], P[i][1], 14 * k, '#0c0e14', 0.62, 0.55); }
  if (fin >= 0.18 && fin < 1.1) { var ex = P[n - 1][0], ey = P[n - 1][1] + 2, q = fin - 0.18;      // 끝내기 (그림만): 손이 멈춘 줄 끝에서 푸른 잿빛 기둥과 고리
    if (q < 0.55) { G.pillar(g, ex, ey, 30 * (1 - q / 0.55), ey - (V.cam.y - 14), MH.gd, 0.7 * (1 - q / 0.55)); G.pillar(g, ex, ey, 22 * (1 - q / 0.55), ey - (V.cam.y - 14), MH.b, 0.9 * (1 - q / 0.55)); G.pillar(g, ex, ey, 9 * (1 - q / 0.55), ey - (V.cam.y - 14), MH.gl, 0.85 * (1 - q / 0.55)); }
    for (i = 0; i < 3; i++) { k = u01((q - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, ex, ey, 8 + 60 * out(k), i === 1 ? MH.gl : MH.b, (1 - k) * (1 - k), { w: (6 - i * 1.6) * (1 - k) + 1 }); }
    if (!V.lite && q < 0.6) G.debris(g, ex, ey, q / 0.6, 9, MH.g, { n: 10, r: 44, h: 26, s: 3, dark: MH.k }); }
  if (fin >= 0) { G.streak(g, P[0][0], P[0][1] + 1, P[n - 1][0], P[n - 1][1] + 1, 7, MH.gd, 0.7 * cool); G.streak(g, P[0][0], P[0][1] + 1, P[n - 1][0], P[n - 1][1] + 1, 2 + 2 * cool, MH.b, 0.3 + 0.7 * cool); G.streak(g, P[0][0], P[0][1] + 1, P[n - 1][0], P[n - 1][1] + 1, 1, MH.gl, 0.9 * cool); G.crack(g, P[n - 1][0], P[n - 1][1] + 2, 26, 7, 0.8 * cool, MH.b); for (i = 0; i < n; i++) { G.glow(g, P[i][0], P[i][1], 16, MH.b, 0.55 * cool, 0.5); if (!V.lite && i % 2 === 0) G.puff(g, P[i][0], P[i][1] + 3, u01((fin - 0.04 * i) / 1.6), i + 5, '#8a92a0', 0.55, { n: 2, r: 9, s: 7, rise: 9, flat: 1 }); } }
} });
kind('mh_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 훑고 가는 큰 잿빛 손: 손바닥과 손가락 넷, 엄지. 지나간 자리에 잿빛 줄기
  var G = K.G, q = out(f), d = p.len * q, a = fade(f, 0.08, 0.3), pass, k, m;
  if (G) { G.streak(g, x + cos(p.a) * Math.max(0, d - 60), y - 6 + sin(p.a) * Math.max(0, d - 60), x + cos(p.a) * d, y - 6 + sin(p.a) * d, 9, MH.gd, a * 0.8); G.streak(g, x + cos(p.a) * Math.max(0, d - 40), y - 6 + sin(p.a) * Math.max(0, d - 40), x + cos(p.a) * d, y - 6 + sin(p.a) * d, 4, MH.b, a * 0.8); G.glow(g, x + cos(p.a) * d, y - 6 + sin(p.a) * d, 24, MH.b, 0.4 * a); }
  frame(g, x, y - 6, p.a, function () { g.globalAlpha *= a * 0.95; g.scale(1.25, 1.25); g.translate(d / 1.25, 0);
    for (pass = 0; pass < 3; pass++) { g.fillStyle = pass === 0 ? MH.k : pass === 1 ? MH.gd : MH.g; m = pass === 0 ? 1.2 : pass === 2 ? -1.4 : 0;
      g.beginPath(); g.ellipse(pass === 2 ? -1 : 0, pass === 2 ? -1.4 : 0, 11 + m, 8.4 + m, 0, 0, TAU); g.fill(); for (k = 0; k < 4; k++) { g.beginPath(); g.ellipse(11, -7.4 + k * 4.8 - (pass === 2 ? 0.6 : 0), 7.2 + m, Math.max(0.5, 2.3 + m * 0.7), 0.06 * (k - 1.5), 0, TAU); g.fill(); }
      g.beginPath(); g.ellipse(2, 9.4, 5.6 + m, Math.max(0.5, 2.4 + m * 0.7), 0.5, 0, TAU); g.fill(); }
    g.fillStyle = MH.gl; g.beginPath(); g.ellipse(-3, -3.4, 4.4, 1.6, -0.3, 0, TAU); g.fill(); });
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
    cast: function (c) { open(c, '#9aa8b8', Z + 1.5, 'dark'); var T = c.tiles || []; if (T.length) c.mhT = c.fx('mh_trail', { x: T[0][0], y: T[0][1], x1: T[T.length - 1][0], y1: T[T.length - 1][1], pts: T.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), dur: Z + 2.4 }); K.G.buzz(c, [12, 60, 12]); },
    cancel: function (c) { if (c.mhT) c.mhT.t = c.mhT.dur; },
    beat: function (c) { if (c.mhT) c.mhT.fat = c.mhT.t; c.fx('mh_hand', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, dur: 0.55 });
      c.sfx('slash').boom('slam').flash(MH.gl, 0.07).wash(MH.b, 0.06, 0.7).shake(big ? 0.42 : 0.32).stop(0.06).light(c.cx, c.cy, 44, MH.gl, 0.7, 0.4); K.G.buzz(c, [80, 40, 150]);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#9aa8b8', '#2a2a2e'], 5, { spd: 50, up: 30, life: 0.4 }); }, 8); 
      c.at(0.18, function (c2) { c2.boom('quakeHit').shake(0.22).light(c2.cx, c2.cy, 50, MH.b, 0.6, 0.5); }); } };
});

// ── 유타 (8.9.32 다듬기, 붓은 K.G): 땅에 꽂은 칼, 등 뒤에서 솟는 커다란 검은 두 팔 (어두운 몸 · 보랏빛 테 · 밝은 모서리), 후려칠 때마다 할퀸 자국, 두 손으로 내려찍는 끝내기 ──
var YT = { k: '#08080e', d: '#1c1c34', v: '#6a5ad8', l: '#e8e8ff', p: '#ff7ad0' };
kind('yt_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, R = p.big ? 50 : 42, k = V.calmN ? 1 : out(u01(t / 0.3)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.4 ? 1 - u01((fin - 0.4) / 1.5) * 0.85 : 1, i, an;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, R * 1.45 * k, YT.k, 0.85, 0.55); G.soft(g, x, y, R * 0.9 * k, YT.k, 0.6, 0.55);
  G.glow(g, x, y, R * 1.1 * k, YT.v, 0.3 * cool, 0.5); G.ring(g, x, y, R * k, YT.v, (0.45 + 0.15 * sin(time * 5)) * cool, { w: 1.5 });
  if (p.big && fin < 0 && !V.calmN) for (i = 0; i < 10; i++) { an = hs(i, 3) * TAU; var q = R * 1.4 * (1 - ((t * 0.9 + hs(i, 5)) % 1)); G.glow(g, x + cos(an) * q, y - 4 + sin(an) * q * 0.5, 2.4, i % 2 ? YT.l : YT.p, 0.85); }      // 둘레의 힘을 끌어모은다
  if (fin >= 0) { G.crack(g, x, y - 4, R * (0.45 + 0.5 * out(u01(fin / 0.2))), 5, 0.9, YT.v);
    for (i = 0; i < 3; i++) { an = u01((fin - i * 0.09) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 8 + R * 1.7 * out(an), i === 1 ? YT.l : YT.v, (1 - an) * (1 - an), { w: (6 - i * 1.5) * (1 - an) + 1 }); }
    if (!V.lite && !V.calmN) { if (fin < 0.55) G.debris(g, x, y, fin / 0.55, 5, '#3a3a5a', { n: 12, r: R * 1.3, h: 22, s: 2.8 }); for (i = 0; i < 8; i++) { an = (i + 0.5 * hs(i, 3)) / 8 * TAU; G.puff(g, x + cos(an) * R * (0.9 + 0.5 * out(u01(fin / 0.7))), y + sin(an) * R * 0.5 * (0.9 + 0.5 * out(u01(fin / 0.7))), u01(fin / 1.7), i + 7, '#8a86a8', 0.6, { n: 2, r: 9, s: 7.5, rise: 9, flat: 1 }); } G.embers(g, x, y + R * 0.4, R * 2, R * 1.5, time * 1.2, 11, YT.v, 10, cool); } }
} });
kind('yt_arms', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에서 솟는 커다란 검은 두 팔: 어깨, 팔꿈치, 펼친 손 (날개로 읽히지 않게). 발 앞에는 꽂힌 칼
  var G = K.G, o = follow(V, p), el = f * p.dur, up = V.calmN ? 1 : (G ? G.back(u01(el / 0.4)) : out(u01(el / 0.4))), a = Math.min(1, (p.dur - el) / 0.4) * 0.95, sw = 0, hs2 = p.hits, i, d, pass;
  for (i = 0; i < hs2.length; i++) { d = el - hs2[i]; if (d > -0.18 && d < 0.12) sw = Math.max(sw, 1 - Math.abs(d) / 0.18) * (i % 2 ? -1 : 1) * (i === hs2.length - 1 ? 0 : 1); }
  var slam = 0; d = el - hs2[hs2.length - 1]; if (d > -0.2 && d < 0.15) slam = 1 - Math.abs(d) / 0.2;
  if (G) { g.save(); g.translate(o[0] + 7, o[1] + 5); g.globalAlpha *= a; G.blade(g, 0, -26, PI / 2, 20, 1.4, '#d8dcf0', { glint: up > 0.8 ? 0.7 : 0 }); g.restore(); G.glow(g, o[0], o[1] - 26, 34 * up, YT.v, 0.35 * a); }
  g.translate(o[0], o[1] - 10); var k = (p.big ? 1.3 : 1.05) * up; g.lineCap = 'round'; g.lineJoin = 'round';
  for (var s = -1; s <= 1; s += 2) { var hit = sw * s > 0 ? Math.abs(sw) : 0, ex = s * 22 * k, ey = -26 * k, hx = s * (30 - hit * 10 - slam * 8) * k, hy = (-10 + hit * 14 + slam * 22) * k;
    for (pass = 0; pass < 3; pass++) {      // 보랏빛 테 · 검은 몸 · 밝은 모서리
      g.globalAlpha = a * (pass === 2 ? 0.8 : 1); g.strokeStyle = pass === 0 ? YT.v : pass === 1 ? YT.k : YT.d; g.fillStyle = g.strokeStyle; var m = pass === 0 ? 2 : pass === 2 ? -5.5 : 0, off = pass === 2 ? -1.6 * k : 0;
      g.lineWidth = Math.max(1, (9 + m) * k); g.beginPath(); g.moveTo(s * 4, -6 + off); g.lineTo(ex, ey + off); g.lineTo(hx, hy + off); g.stroke();
      if (pass < 2) { g.beginPath(); g.arc(hx, hy, (6 + m * 0.5) * k, 0, TAU); g.fill(); g.lineWidth = (2.4 + m * 0.7) * k; for (var j = 0; j < 5; j++) { var fa = (s > 0 ? -1.2 : PI + 1.2) + s * j * 0.45 + (slam ? s * 0.6 : 0); g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + cos(fa) * 11 * k, hy + sin(fa) * 11 * k); g.stroke(); } }
    }
    if (G && hit > 0.2) { g.save(); g.globalAlpha = a; for (j = 0; j < 3; j++) G.streak(g, hx - s * 6 * k, hy - 16 * k + j * 5, hx + s * 12 * k, hy + 6 * k + j * 5, 1.8, j === 1 ? YT.l : YT.p, hit); g.restore(); }      // 할퀸 자국 셋
  }
} });
kind('yt_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 두 손이 내려찍힌 자리에서 보랏빛 기둥과 섬광
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, top = V.cam.y - 14; y += 4;
  if (t < 0.5) { G.pillar(g, x, y, (p.big ? 22 : 16) * (1 - t / 0.5), y - top, YT.v, 0.8 * (1 - t / 0.5)); G.pillar(g, x, y, 6 * (1 - t / 0.5), y - top, YT.l, 0.85 * (1 - t / 0.5)); }
  if (t < 0.16) G.glow(g, x, y - 10, 50, YT.l, (1 - t / 0.16) * 0.8);
  G.lines(g, x, y - 8, 14 + 40 * t, 40 + 90 * t, 18, 5, YT.l, (1 - f) * 0.6, 0.6);
  if (!V.lite) G.sparks(g, x, y - 8, u01(t / 0.6), 7, YT.p, { n: 14, r: 50, up: 0.8, len: 7 });
} });
both('yuta', function (big) { var Bt = S('yuta', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '검은 두 팔로 힘을 모아 터뜨리기' : '등 뒤의 검은 두 팔로 감싸 치기',
    cast: function (c) { open(c, '#3a3a5a', Z + 1.7, 'dark'); c.ytG = c.fx('yt_ground', { x: c.ux, y: c.uy, big: big, dur: Z + 2.5 }); c.ytA = c.fx('yt_arms', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, big: big, hits: Bt, dur: Z + 0.7 }); c.light(c.ux, c.uy, 30, YT.v, 0.5, 0.4).shake(0.12); K.G.buzz(c, [16, 50, 16]); },
    cancel: function (c) { if (c.ytG) c.ytG.t = c.ytG.dur; if (c.ytA) c.ytA.t = c.ytA.dur; },
    beat: function (c, i, L) { c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#08080e', '#3a3a5a', '#e8e8ff'], 5, { spd: 60, up: 30, life: 0.4 }); }, 8);
      if (!L) { c.sfx('slash').shake(0.2).stop(0.03).light(c.ux, c.uy, 40, YT.p, 0.5, 0.25); K.G.buzz(c, 26); return; }
      if (c.ytG) c.ytG.fat = c.ytG.t; c.fx('yt_slam', { x: c.ux, y: c.uy, big: big, dur: 0.8 });
      c.sfx('slam').boom('slam').boom('quakeHit').flash(YT.l, 0.08).wash(YT.v, 0.07, 0.7).shake(big ? 0.45 : 0.34).stop(0.07).light(c.ux, c.uy, 54, YT.l, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 카모 (8.9.32 다듬기, 붓은 K.G): 손끝에 모여 커지는 붉은 구슬과 겨눈 줄의 가는 빛, 줄을 꿰뚫는 세 겹의 붉은 한 줄, 줄 끝에 서는 붉은 기둥과 땅에 남는 붉은 금 ──
var KM = { r: '#d81a2a', d: '#6a0410', p: '#ffc8c8', w: '#fff0f0', k: '#14040a' };
kind('km_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 손끝에 모이는 붉은 구슬 (각성은 둘레의 방울이 빨려 든다)
  var G = K.G, q = out(f), a = 1 - u01((f - 0.92) / 0.08), i, hx = x + cos(p.a) * 9, hy = y - 10 + sin(p.a) * 5, n = p.big ? 8 : 5; if (!G) return;
  G.streak(g, hx, hy, hx + cos(p.a) * p.len, hy + 2 + sin(p.a) * p.len, 1.2, KM.p, 0.25 + 0.45 * f);      // 겨눈 줄
  G.glow(g, hx, hy, 12 + 14 * q, KM.r, 0.6 * a); G.ring(g, hx, hy, 22 * (1 - q) + 5, KM.p, 0.7 * q * a, { w: 1.4 });
  if (!V.calmN) for (i = 0; i < (V.lite ? 3 : n); i++) { var an = i / n * TAU + time * 2.4, r = 24 * (1 - q * 0.85) + 3; g.fillStyle = KM.k; g.beginPath(); g.arc(hx + cos(an) * r, hy + sin(an) * r * 0.6, 3, 0, TAU); g.fill(); g.fillStyle = KM.r; g.beginPath(); g.arc(hx + cos(an) * r, hy + sin(an) * r * 0.6, 2.2, 0, TAU); g.fill(); }
  g.globalAlpha *= a; g.fillStyle = KM.k; g.beginPath(); g.arc(hx, hy, 2.8 + 5.4 * q, 0, TAU); g.fill(); g.fillStyle = KM.r; g.beginPath(); g.arc(hx, hy, 2 + 4.6 * q, 0, TAU); g.fill(); g.fillStyle = KM.p; g.beginPath(); g.arc(hx - 1 - q, hy - 1 - q, 0.8 + 1.6 * q, 0, TAU); g.fill();
} });
kind('km_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄이 지나간 땅: 그을린 띠와 식어 가는 붉은 금, 맞은 자리의 붉은 웅덩이
  var G = K.G, t = p.t, cool = t > 0.9 ? 1 - u01((t - 0.9) / 1.6) : 1, n = Math.max(1, Math.round(p.len / 16)), i, k, P = p.pts || []; if (!G) return;
  g.globalAlpha *= Math.min(1, t * 12) * u01((p.dur - t) / 0.5); y += 6;
  for (i = 0; i <= n; i += V.lite ? 2 : 1) { k = out(u01((t - i * 0.012) / 0.15)); G.soft(g, x + cos(p.a) * i * 16, y + sin(p.a) * i * 16, 12 * k, KM.k, 0.7, 0.55); }
  G.streak(g, x, y, x + cos(p.a) * p.len, y + sin(p.a) * p.len, 6, KM.d, 0.8 * (0.4 + 0.6 * cool)); G.streak(g, x, y, x + cos(p.a) * p.len, y + sin(p.a) * p.len, 2.4, KM.r, 0.9 * cool); G.streak(g, x, y, x + cos(p.a) * p.len, y + sin(p.a) * p.len, 0.9, KM.p, 0.9 * cool);
  for (i = 0; i < P.length; i++) { G.glow(g, P[i][0], P[i][1] + 2, 15, KM.r, 0.55 * cool, 0.5); G.crack(g, P[i][0], P[i][1], 12, i + 3, 0.8 * cool, KM.r); if (!V.lite && t < 0.6) G.splash(g, P[i][0], P[i][1], 14, t / 0.6, i + 5, KM.r, 0.9); }
  var ex = x + cos(p.a) * p.len, ey = y + sin(p.a) * p.len - 2;      // 끝내기 (그림만): 줄 끝의 붉은 기둥과 고리
  if (t < 0.6) { G.pillar(g, ex, ey, (p.big ? 28 : 20) * (1 - t / 0.6), ey - (V.cam.y - 14), KM.d, 0.7 * (1 - t / 0.6)); G.pillar(g, ex, ey, (p.big ? 18 : 13) * (1 - t / 0.6), ey - (V.cam.y - 14), KM.r, 0.9 * (1 - t / 0.6)); G.pillar(g, ex, ey, 5 * (1 - t / 0.6), ey - (V.cam.y - 14), KM.w, 0.9 * (1 - t / 0.6)); }
  for (i = 0; i < 3; i++) { k = u01((t - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, ex, ey, 8 + 56 * out(k), i === 1 ? KM.p : KM.r, (1 - k) * (1 - k), { w: (6 - i * 1.6) * (1 - k) + 1 }); }
  if (!V.lite && !V.calmN && t < 0.6) G.debris(g, ex, ey, t / 0.6, 9, KM.d, { n: 9, r: 40, h: 24, s: 2.8, dark: KM.k });
} });
kind('km_line', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꿰뚫는 한 줄: 어두운 붉은 테 · 붉은 몸 · 흰 심. 각성은 화살촉이 달린다
  var G = K.G, L = p.len * out(u01(f / 0.1)), a = f < 0.35 ? 1 : (1 - f) / 0.65, w = 1 - f * 0.8, ex = x + cos(p.a) * L, ey = y - 8 + sin(p.a) * L, P = p.pts || [], i; if (!G) return;
  G.streak(g, x, y - 8, ex, ey, 15 * w, KM.d, 0.85 * a); G.streak(g, x, y - 8, ex, ey, 8 * w, KM.r, a); G.streak(g, x, y - 8, ex, ey, 2.6 * w + 0.6, KM.w, a);
  if (f < 0.2) G.glow(g, x + cos(p.a) * 8, y - 8 + sin(p.a) * 8, 26, KM.w, (1 - f / 0.2) * 0.85);
  for (i = 0; i < P.length; i++) { G.flare(g, P[i][0], P[i][1] - 10, 13 * (1 - f * 0.5), KM.w, (1 - f) * 0.9, i); if (!V.lite && !V.calmN && i < 5) G.sparks(g, P[i][0], P[i][1] - 10, f, i + 3, KM.p, { n: 5, r: 18, up: 0.7, len: 5 }); }
  if (p.big) frame(g, ex, ey, p.a, function () { g.globalAlpha *= a; g.fillStyle = KM.k; g.beginPath(); g.moveTo(-5, -9); g.lineTo(15, 0); g.lineTo(-5, 9); g.lineTo(-1, 0); g.fill(); g.fillStyle = KM.r; g.beginPath(); g.moveTo(-3, -6.6); g.lineTo(12, 0); g.lineTo(-3, 6.6); g.lineTo(0, 0); g.fill(); g.fillStyle = KM.p; g.beginPath(); g.moveTo(-2, -5); g.lineTo(9, -0.6); g.lineTo(0, -0.6); g.fill(); });
} });
both('kamo', function (big) { var Bt = S('kamo', big).beats;
  return { motion: big ? '피를 화살로 굳혀 한 줄 꿰뚫기' : '손끝에 피를 모아 한 줄 꿰뚫기',
    cast: function (c) { open(c, '#d81a2a', Bt[0] + 0.6, 'dark'); c.kmD = c.fx('km_drop', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: Bt[0] }); K.G.buzz(c, [12, 50, 12]); },
    cancel: function (c) { if (c.kmD) c.kmD.t = c.kmD.dur; },
    beat: function (c) { var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#d81a2a', '#ffc8c8'], 6, { spd: 70, up: 20, life: 0.4 }); }, 10);
      c.fx('km_scar', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, pts: pts, big: big, dur: 2.6 }); c.fx('km_line', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, pts: pts, big: big, dur: 0.6 });
      c.sfx('arrow').boom('slam').flash(KM.w, 0.07).wash(KM.r, 0.07, 0.7).shake(big ? 0.44 : 0.32).stop(0.07).light(c.cx, c.cy, 50, KM.r, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      c.at(0.2, function (c2) { c2.shake(0.18); }); } };
});

// ── 쇼코 (8.9.32 다듬기, 붓은 K.G): 발밑에 퍼지는 흰 둘레, 다친 아군 위의 상처를 한 땀씩 꿰매는 큰 바늘과 실, 다 꿰매면 상처가 빛으로 닫히고 끝에는 고친 아군마다 흰 기둥이 선다. 각성은 책상 등불이 둘레를 비춘다 ──
var SK5 = { w: '#ffffff', g: '#9af0c0', gd: '#2a8a5a', r: '#d81a2a', k: '#10141a', y: '#ffe8a0' };
kind('sk_ward', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑의 흰 둘레. 박자마다 고리가 번지고 끝에는 크게 번진다
  var G = K.G; if (!G) return; var t = p.t, A = p.at || [], i, q, R = 30, up = V.calmN ? 1 : out(u01(t / 0.3)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.7 ? 1 - u01((fin - 0.7) / 1.4) : 1; y += 4;
  g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.5); G.soft(g, x, y, R * 1.3 * up, SK5.k, 0.55, 0.5); G.glow(g, x, y, R * 1.2 * up, SK5.g, 0.4 * cool, 0.5); G.ring(g, x, y, R * up, SK5.w, 0.8 * cool, { w: 1.8 }); G.ring(g, x, y, (R - 5) * up, SK5.g, 0.5 * cool, { w: 0.9 });
  for (i = 0; i < A.length; i++) { q = u01((t - A[i]) / 0.7); if (q < 1) G.ring(g, x, y, 10 + 90 * out(q), i % 2 ? SK5.g : SK5.w, (1 - q) * (1 - q), { w: 5 * (1 - q) + 1 }); }
  if (fin >= 0) for (i = 0; i < 3; i++) { q = u01((fin - i * 0.1) / 0.8); if (q > 0 && q < 1) G.ring(g, x, y, 12 + 120 * out(q), i === 1 ? SK5.g : SK5.w, (1 - q) * (1 - q), { w: (7 - i * 2) * (1 - q) + 1 }); }
  if (!V.lite && !V.calmN) G.embers(g, x, y + 12, 80, 60, time, 5, SK5.g, 9, 0.8 * cool);
} });
kind('sk_stitch', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군 몸 가운데에 떠오른 상처 자국을 바늘이 한 땀씩 꿰맨다. 다 꿰매면 빛으로 닫힌다
  var G = K.G, o = follow(V, p), el = f * p.dur - p.wait; if (el < 0) return; var T = p.dur - p.wait, q = u01(el / (T * 0.62)), a = Math.min(1, el / 0.15, (T - el) / 0.25), n = 5, i, m = Math.floor(q * n), done = u01((el - T * 0.62) / (T * 0.38));
  if (G) { G.glow(g, o[0], o[1] + 5, 17, SK5.g, 0.55 * a, 0.5); G.ring(g, o[0], o[1] + 5, 13, SK5.g, 0.7 * a, { w: 1.5 }); G.glow(g, o[0], o[1] - 8, 20, SK5.g, 0.35 * a); G.pillar(g, o[0], o[1] + 5, 9, 34, SK5.g, 0.3 * a); if (!V.calmN && !V.lite) G.embers(g, o[0], o[1] - 2, 18, 30, time * 1.4 + (p.sd || 0), (p.sd || 1) + 3, SK5.g, 4, 0.9 * a); }
  g.save(); g.translate(o[0], o[1] - 9); g.lineCap = 'round';      // 8.9.33: 상처와 땀을 작고 가늘게 (아군을 가리지 않게). 꿰맨 자리는 흰 실밥으로 바뀌며 붉은 빛이 가신다
  g.globalAlpha *= a; g.strokeStyle = SK5.k; g.lineWidth = 3; g.beginPath(); g.moveTo(-7, -2.4); g.lineTo(7, 2.4); g.stroke();
  g.save(); g.globalAlpha *= 1 - q * 0.85; g.strokeStyle = SK5.r; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-7, -2.4); g.lineTo(7, 2.4); g.stroke(); g.restore();
  g.strokeStyle = SK5.w; g.lineWidth = 1; g.globalAlpha *= 0.4 + 0.6 * q; g.beginPath(); g.moveTo(-7, -2.4); g.lineTo(-7 + 14 * q, -2.4 + 4.8 * q); g.stroke(); g.globalAlpha /= 0.4 + 0.6 * q;      // 닫힌 자리의 흰 실
  for (i = 0; i < m; i++) { var t = -6 + i * 3; g.strokeStyle = SK5.k; g.lineWidth = 1.8; g.beginPath(); g.moveTo(t - 0.9, t / 3 - 2.4); g.lineTo(t + 0.9, t / 3 + 2.4); g.stroke(); g.strokeStyle = SK5.w; g.lineWidth = 0.9; g.stroke(); }      // 꿰맨 땀
  if (q < 1) { var nx = -6 + q * 12, ny = nx / 3 + sin(el * 26) * 2.4; g.strokeStyle = SK5.w; g.lineWidth = 0.7; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo(nx - 3, ny - 7, nx - 8, ny - 3); g.stroke();      // 따라오는 실
    g.save(); g.translate(nx, ny); g.rotate(-0.9); g.strokeStyle = SK5.k; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -10); g.stroke(); g.strokeStyle = '#eef2f8'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -9.4); g.stroke(); g.restore(); if (G) G.flare(g, nx, ny, 4, SK5.w, 0.8, el * 9); }      // 바늘과 바늘 끝의 반짝임
  g.restore();
  if (G && done > 0 && done < 1) { G.flare(g, o[0], o[1] - 8, 16 * (1 - done * 0.5), SK5.w, (1 - done) * 0.95, 0.3); G.ring(g, o[0], o[1] + 5, 6 + 18 * out(done), SK5.w, (1 - done) * (1 - done), { w: 2.2 }); if (!V.lite && !V.calmN) G.sparks(g, o[0], o[1] - 8, done, (p.sd || 1) + 3, SK5.g, { n: 6, r: 18, up: 1.2, len: 5 }); }
} });
kind('sk_mend', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 끝내기: 고친 아군마다 서는 흰 기둥과 떠오르는 초록 빛 (한 조각이 모두)
  var G = K.G, M = p.m || [], j, o; if (!G) return;
  for (j = 0; j < M.length; j++) { o = follow(V, M[j]); var x = o[0], y = o[1] + 5;
    if (f < 0.6) { G.pillar(g, x, y, 15 * (1 - f / 0.6), y - (V.cam.y - 14), SK5.g, 0.75 * (1 - f / 0.6)); G.pillar(g, x, y, 5 * (1 - f / 0.6), y - (V.cam.y - 14), SK5.w, 0.9 * (1 - f / 0.6)); }
    G.ring(g, x, y, 5 + 22 * out(f), SK5.w, (1 - f) * (1 - f), { w: 2.6 }); G.glow(g, x, y - 12, 20, SK5.g, 0.6 * (1 - f)); if (!V.lite && !V.calmN) G.sparks(g, x, y - 6, f, j + 5, SK5.w, { n: 6, r: 20, up: 1.4, len: 6 }); }
} });
kind('sk_lamp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 책상 등불 (어두운 테 · 갈색 대 · 노란 갓) 과 내리비치는 빛
  var G = K.G, a = fade(f, 0.12, 0.2), fl = V.calmN ? 1 : 0.9 + 0.1 * sin(time * 9); if (G) { G.glow(g, x - 16, y - 20, 34, SK5.y, 0.5 * a * fl); G.glow(g, x - 4, y + 4, 46, SK5.y, 0.4 * a * fl, 0.45); }
  g.translate(x - 16, y - 2); g.globalAlpha *= a; g.scale(0.95, 0.95); g.fillStyle = SK5.k; g.fillRect(-2, -15, 4, 16); g.fillRect(-6.4, -1, 12.8, 4); g.beginPath(); g.moveTo(-7.6, -13); g.lineTo(7.6, -13); g.lineTo(4, -21.4); g.lineTo(-4, -21.4); g.fill();
  g.fillStyle = '#7a6248'; g.fillRect(-1, -14, 2, 14); g.fillRect(-5, 0, 10, 2); g.fillStyle = SK5.y; g.beginPath(); g.moveTo(-6, -14); g.lineTo(6, -14); g.lineTo(3, -20); g.lineTo(-3, -20); g.fill(); g.fillStyle = SK5.w; g.beginPath(); g.moveTo(-5, -14.6); g.lineTo(-1, -14.6); g.lineTo(-1.6, -19.4); g.lineTo(-2.8, -19.4); g.fill();
} });
both('shoko', function (big) { var L = last('shoko', big);
  return { motion: big ? '등불 아래 위급한 아군부터 꿰매기' : '가장 다친 아군부터 상처 꿰매기',
    cast: function (c) { open(c, '#e8e8f0', L + 0.8, 'heal'); if (big) c.fx('sk_lamp', { x: c.ux, y: c.uy, dur: L + 0.8 }); c.skW = c.fx('sk_ward', { x: c.ux, y: c.uy, at: [], dur: L + 2.4 });
      var sim = c.V.sim, me = c.u, L2 = []; if (sim && me) L2 = sim.units.filter(function (v) { return !v.dead && v.side === me.side && v.role !== 'summon' && v.role !== 'shade'; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp; }).slice(0, c.lite ? 3 : 6);
      c.skM = L2.map(function (v) { return { tid: v.id, lx: v.x, ly: v.y }; });
      L2.forEach(function (v, j) { c.fx('sk_stitch', { x: v.x, y: v.y, tid: v.id, lx: v.x, ly: v.y, sd: j + 1, wait: j * 0.28, dur: j * 0.28 + 1.1 }); }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.skW) c.skW.t = c.skW.dur; },
    beat: function (c, i, Lb) { c.sfx('heal'); if (c.skW) { c.skW.at.push(c.skW.t); if (Lb) c.skW.fat = c.skW.t; } K.G.buzz(c, Lb ? [40, 30, 90] : 20);
      if (Lb) { var M = c.skM || []; if (M.length) c.fx('sk_mend', { x: M[0].lx, y: M[0].ly, m: M, dur: 0.9 }); c.sfx('cle_bell').flash(SK5.w, 0.06).wash(SK5.g, 0.05, 0.7).shake(0.12).light(c.ux, c.uy, 60, SK5.g, 0.7, 0.6); } } };
});

// ── 간달 (8.9.32 다듬기, 붓은 K.G): 땅에 꽂힌 흰 깃발, 둘레를 도는 굵은 칼빛, 마지막에 꽂히는 큰 칼. 각성은 푸른 망령 병사들이 둘러서서 함께 휘두르고 빛가루로 흩어진다 ──
var GD = { w: '#f6f6f0', s: '#cfe2f2', b: '#6ac8d8', bd: '#1c5a6a', k: '#141820', y: '#ffe9a8' };
kind('gd_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, R = 42, k = V.calmN ? 1 : out(u01(t / 0.28)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.4 ? 1 - u01((fin - 0.4) / 1.5) : 1, col = p.big ? GD.b : GD.s, i, an;
  g.globalAlpha *= Math.min(1, t * 10) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, R * 1.4 * k, '#0a0e16', 0.75, 0.55); G.soft(g, x, y, R * 0.9 * k, '#0a0e16', 0.5, 0.55);
  G.glow(g, x, y, R * 1.1 * k, col, 0.22 * cool, 0.5);
  G.ring(g, x, y, R * k, col, (0.35 + 0.15 * sin(time * 5)) * cool, { w: 1.4 });
  if (fin >= 0) {
    G.crack(g, x, y - 4, R * (0.4 + 0.5 * out(u01(fin / 0.2))), 6, 0.9, col);
    for (i = 0; i < 3; i++) { an = u01((fin - i * 0.1) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 8 + (R * 1.7) * out(an), i ? col : '#ffffff', (1 - an) * (1 - an), { w: (5 - i) * (1 - an) + 1 }); }
    if (!V.lite && !V.calmN) { if (fin < 0.55) G.debris(g, x, y, fin / 0.55, 5, '#6a7080', { n: 11, r: R * 1.3, h: 20, s: 2.6 }); for (i = 0; i < 8; i++) { an = (i + 0.5 * hs(i, 3)) / 8 * TAU; G.puff(g, x + cos(an) * R * (0.9 + 0.5 * out(u01(fin / 0.7))), y + sin(an) * R * 0.5 * (0.9 + 0.5 * out(u01(fin / 0.7))), u01(fin / 1.7), i + 7, '#c8ccd8', 0.65, { n: 2, r: 9, s: 7.5, rise: 9, flat: 1 }); } }
  }
  if (!V.lite && !V.calmN) G.embers(g, x, y + R * 0.4, R * 2, R * 1.4, time, 17, p.big ? GD.b : '#ffffff', p.big ? 12 : 7, 0.8 * cool);
} });
kind('gd_flag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = fade(f, 0.05, 0.16), up = V.calmN ? 1 : (G ? G.back(u01(p.t / 0.28)) : out(u01(p.t / 0.28))), w = V.calmN ? 0 : sin(time * 7), w2 = V.calmN ? 0 : sin(time * 7 + 1.3), H = 46 * up, i;
  g.translate(x - 5, y + 5); g.globalAlpha *= a;
  if (G) { G.shadow(g, 0, -2, 8, 0.35); G.glow(g, 8, -H + 10, 22, '#ffffff', 0.3); }
  g.fillStyle = GD.k; g.fillRect(-1.6, -H - 1, 3.2, H + 2); g.fillStyle = '#6a5440'; g.fillRect(-0.9, -H, 1.8, H); g.fillStyle = '#b89a72'; g.fillRect(-0.9, -H, 0.7, H); g.fillStyle = GD.y; g.fillRect(-1.6, -H - 3, 3.2, 3);
  for (i = 0; i < 3; i++) {      // 어두운 테 · 흰 천 · 그늘진 주름
    g.fillStyle = i === 0 ? GD.k : i === 1 ? GD.w : '#c4ccd8'; var m = i === 0 ? 1 : 0, y0 = -H + (i === 2 ? 10 : 0);
    g.beginPath(); g.moveTo(1 - m, y0 - m); g.quadraticCurveTo(10, y0 - 3 + w * 2.4 - m, 22 + m, y0 + 2 + w2 * 2.4 - m); g.lineTo(21 + m, -H + 17 + w2 * 2.4 + m); g.quadraticCurveTo(10, -H + 13 + w * 2.4 + m, 1 - m, -H + 17 + m); g.closePath(); g.fill();
  }
} });
kind('gd_arc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘레를 한 바퀴 도는 굵은 칼빛 (맞은 자리의 섬광도 이 조각이 그린다)
  var G = K.G; if (!G) return; var R = (p.r + 0.5) * 16, P = p.pts || [], j;
  G.slash(g, x, y - 4, p.a0 + p.s * 3.1, R, f, p.col || '#ffffff', { arc: 6.3, w: 0.3, sq: 0.46, dir: p.s, stay: 0.5, tail: 0.6 });
  if (p.col2) G.slash(g, x, y - 4, p.a0 + PI + p.s * 3.1, R * 0.72, u01(f * 1.2), p.col2, { arc: 6.3, w: 0.26, sq: 0.46, dir: -p.s, stay: 0.5, tail: 0.6 });
  for (j = 0; j < P.length; j++) { G.hit(g, P[j][0], P[j][1] - 8, 10, f, p.col || '#ffffff', j + 2); if (!V.lite) G.sparks(g, P[j][0], P[j][1] - 8, f, j + 5, '#ffffff', { n: 5, r: 15, up: 0.5, len: 5 }); }
} });
kind('gd_ghost', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘러선 망령 병사들 (한 조각이 모두): 얼굴 없는 푸른 그림자, 박자마다 칼을 휘두른다
  var G = K.G; if (!G) return; var t = p.t, n = V.lite ? 5 : 8, i, an, px, py, k, sw = p.tick != null ? u01((t - p.tick) / 0.3) : 1, gone = p.fat != null ? u01((t - p.fat - 0.15) / 0.7) : 0, a = fade(f, 0.06, 0.1) * (1 - gone);
  for (i = 0; i < n; i++) {
    an = i / n * TAU + 0.3; px = x + cos(an) * 38; py = y + 4 + sin(an) * 19; k = V.calmN ? 1 : G.back(u01((t - i * 0.03) / 0.3)); if (k <= 0) continue;
    g.save(); g.translate(px, py - gone * 14); g.globalAlpha *= a;
    G.glow(g, 0, -10, 13, GD.b, 0.45); G.pool(g, 0, -2, 9, GD.b, 0.5);
    g.scale(cos(an) > 0 ? -k : k, k); g.globalAlpha *= 0.82;
    g.fillStyle = GD.bd; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-8.5, -13, -5.5, -19); g.lineTo(5.5, -19); g.quadraticCurveTo(8.5, -13, 6, 0); g.quadraticCurveTo(3, -2.5, 0, 0); g.quadraticCurveTo(-3, -2.5, -6, 0); g.fill(); g.beginPath(); g.arc(0, -22.5, 4.6, 0, TAU); g.fill();
    g.fillStyle = GD.b; g.beginPath(); g.moveTo(-4.6, -1.5); g.quadraticCurveTo(-6.6, -12, -4.2, -18); g.lineTo(2, -18); g.quadraticCurveTo(3, -10, 1, -1.5); g.fill(); g.beginPath(); g.arc(-0.8, -22.8, 3.5, 0, TAU); g.fill();
    g.fillStyle = '#e8ffff'; g.fillRect(-3, -23.6, 4.4, 1.1);      // 투구의 눈구멍 빛
    g.save(); g.translate(5, -12); g.rotate(-1.9 + 2.3 * out(sw)); G.blade(g, 0, 0, 0, 15, 1.1, '#d8f6ff', {}); g.restore();
    g.restore();
    if (sw < 1) G.slash(g, px, py - 12, an + PI, 15, sw, '#d8f6ff', { arc: 2.4, w: 0.3, sq: 0.7, dir: i % 2 ? 1 : -1 });
    if (gone > 0 && !V.lite) G.embers(g, px, py, 14, 40, time * 2 + i, i + 3, GD.b, 3, (1 - gone) * 1);
  }
} });
kind('gd_stab', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 큰 칼이 깃발 앞 땅에 꽂히고 흰 빛이 화면 위 끝까지 선다
  var G = K.G; if (!G) return; var t = p.t, top = V.cam.y - 16, px = x + 7, py = y + 7, drop = V.calmN ? 1 : Math.pow(u01(t / 0.1), 2), hold = u01((t - 0.1) / 0.5), a = u01((p.dur - t) / 0.3), col = p.big ? GD.b : GD.s, L = p.big ? 40 : 32;
  g.globalAlpha *= a;
  if (t > 0.1) { G.pillar(g, px, py, (p.big ? 15 : 11) * (1 - 0.8 * hold), py - top, col, 0.8 * (1 - hold)); G.pillar(g, px, py, 5 * (1 - hold), py - top, '#ffffff', 0.9 * (1 - hold)); if (t < 0.3) G.glow(g, px, py - 6, 40, '#ffffff', (1 - (t - 0.1) / 0.2) * 0.8); }
  g.save(); g.translate(px, py - L * 1.25 - 90 * (1 - drop)); G.blade(g, 0, 0, PI / 2, L, 2.6, '#e6eef8', { glint: t > 0.1 ? 1 - hold : 0 }); g.restore();
  if (t > 0.1 && !V.lite) G.sparks(g, px, py, u01((t - 0.1) / 0.5), 7, '#ffffff', { n: 12, r: 34, up: 0.9, len: 7 });
} });
both('gandal', function (big) { var L = last('gandal', big);
  return { motion: big ? '푸른 망령들과 깃발 둘레를 쓸기' : '깃발을 꽂고 칼로 두 바퀴 쓸기',
    cast: function (c) { open(c, '#e8e8e0', L + 1.7, 'swoosh');
      c.gdG = c.fx('gd_ground', { x: c.ux, y: c.uy, big: big, dur: L + 2.5 }); c.fx('gd_flag', { x: c.ux, y: c.uy, dur: L + 1.9 });
      if (big) c.gdGh = c.fx('gd_ghost', { x: c.ux, y: c.uy, dur: L + 1.1 });
      c.light(c.ux, c.uy, 28, big ? GD.b : '#ffffff', 0.5, 0.4); K.G.buzz(c, 16); },
    beat: function (c, i, last2) { var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); c.burst(tx, ty - 0.3, ['#ffffff', '#e8e8e0'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8);
      c.fx('gd_arc', { x: c.ux, y: c.uy, r: last2 && big ? 2.6 : 2, s: i % 2 ? -1 : 1, a0: i * 1.3, col: big && !last2 ? GD.b : '#ffffff', col2: big ? (last2 ? GD.b : '#ffffff') : null, pts: pts, dur: 0.5 });
      if (c.gdGh) { c.gdGh.tick = c.gdGh.t; if (last2) c.gdGh.fat = c.gdGh.t; }
      if (!last2) { c.sfx('slash').shake(0.16).stop(0.03); K.G.buzz(c, 24); return; }
      if (c.gdG) c.gdG.fat = c.gdG.t;
      c.fx('gd_stab', { x: c.ux, y: c.uy, big: big, dur: 1 });
      c.sfx('slam').boom('quakeHit').flash('#ffffff', 0.08).wash(big ? GD.b : '#dfe8f4', 0.06, 0.6).light(c.ux, c.uy, 44, '#ffffff', 0.8, 0.5).shake(big ? 0.45 : 0.32).stop(0.07); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.42].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// 8.9.39 뒤: 같은 덧그림은 거두고 그 영웅의 물건으로 끝낸다 (K.w5last 는 sk2_5a.js: 마지막 박자에만 한 번 더 부른다).
// 전우치: 마지막에 큰 부적 한 장이 하늘에서 내려와 가운데 땅에 붙고, 불이 붙어 타오르며 재가 날린다.
kind('b5jw_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, top = V.cam.y - 14, fall = u01(t / 0.16), by = y - 6 - (y - top) * (1 - fall * fall), hit = t - 0.16, burn = u01((hit - 0.25) / 0.7), cool = 1 - u01((t - 1) / (p.dur - 1)), i, k; y += 4;
  G.soft(g, x, y, 34, '#14100a', 0.7 * cool, 0.5); if (hit > 0) { G.crack(g, x, y, 26, 5, 0.9 * cool, '#ffd84a'); G.glow(g, x, y, 26, '#ffd84a', 0.4 * cool, 0.5); for (i = 0; i < 3; i++) { k = u01((hit - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, x, y, 10 + 70 * out(k), i === 1 ? '#fff8d0' : '#ffd84a', (1 - k) * (1 - k), { w: (7 - i * 2) * (1 - k) + 1 }); } }
  if (burn < 1) { g.save(); g.translate(x, hit > 0 ? y - 16 : by); g.rotate(hit > 0 ? 0 : (1 - fall) * 2); g.scale(1.6, 1.6); g.globalAlpha *= 1 - burn; g.lineJoin = 'round';      // 큰 부적: 먹빛 테 · 누런 종이 · 붉은 물결 줄 (읽히는 글자 아님)
    g.fillStyle = '#2a1408'; g.fillRect(-6.4, -12.4, 12.8, 24.8); g.fillStyle = '#ffd84a'; g.fillRect(-5.4, -11.4, 10.8, 22.8 * (1 - burn)); g.fillStyle = '#fff8d0'; g.fillRect(-5.4, -11.4, 3, 22.8 * (1 - burn));
    g.strokeStyle = '#c8281a'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 6; i++) g.lineTo(i % 2 ? 3 : -3, -8 + i * 3.4); g.stroke(); g.restore();
    if (hit > 0 && !V.calmN) G.fire(g, x, y - 2, 16, 44 * Math.min(1, burn * 2 + 0.2), time, 5, 1 - burn * 0.5); }
  if (hit > 0 && hit < 0.3) G.flare(g, x, y - 14, 16 * (1 - hit / 0.3), '#fff8d0', (1 - hit / 0.3) * 0.9, 0.4);
  if (!V.lite && !V.calmN && hit > 0.2) G.embers(g, x, y + 6, 80, 70, time * 1.4, 7, '#ffd84a', 12, 0.9 * cool);
} });
// 이누마키와 쇼코가 쓰던 없는 소리 이름은 cle_bell 로 바꿨다.
if (K.w5last) { K.w5last('leejema', function (c) { K.w5calm(c, '#e8b84a', '#fffacd'); });
  K.w5last('jeonwoochi', function (c, big) { c.fx('b5jw_seal', { x: c.cx, y: c.cy, dur: 4.4 }); c.fx('b5jw_rain', { x: c.cx, y: c.cy, dur: 4.2 }); c.at(0.16, function (c2) { K.w5hit(c2, '#ffd84a', '#fff8d0', big); c2.boom('slam'); }); }); }

kind('b5gd_dawn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 간달프: 끝내기에 화면 위 모서리에서 새벽빛 다섯 줄기가 내려와 오래 비추고, 흰 금과 빛 알갱이가 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = out(u01(t / 0.3)), ox = p.dir < 0 ? L0 + W0 : L0, oy = V.cam.y - 10;
  G.soft(g, x, y + 4, 50, '#10141c', 0.55 * cool, 0.5); G.crack(g, x, y + 2, 40, 9, 0.9 * cool, '#e8f4ff'); G.glow(g, x, y + 4, 46, '#e8f4ff', 0.4 * cool, 0.5);
  for (i = 0; i < 3; i++) { q = u01((t - i * 0.09) / 0.8); if (q > 0 && q < 1) G.ring(g, x, y + 4, 10 + 100 * out(q), '#ffffff', (1 - q) * (1 - q), { w: (8 - i * 2) * (1 - q) + 1 }); }
  if (V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < (V.lite ? 3 : 5); i++) { var tx = x + (i - 2) * 34 + sin(time * 0.7 + i) * 6, w = 15 + 5 * hs(i, 3), gr = g.createLinearGradient(ox, oy, tx, y + 6); gr.addColorStop(0, 'rgba(255,250,225,' + (0.34 * k * cool).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,250,225,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(ox - 4, oy); g.lineTo(ox + 4, oy); g.lineTo(tx + w, y + 6); g.lineTo(tx - w, y + 6); g.closePath(); g.fill(); }
  g.restore(); if (!V.lite) G.embers(g, x, y - 30, 170, 170, time, 6, '#ffffff', 16, cool);
} });
if (K.w5last) K.w5last('gandal', function (c) { c.fx('b5gd_dawn', { x: c.cx, y: c.cy, dir: c.dx < 0 ? -1 : 1, dur: 4.2 }); });

kind('b5yt_well', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 유타: 터진 자리에 검붉은 기운이 우물처럼 고여 오래 끓고, 검은 줄기와 분홍 불티가 화면 위까지 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 3 : 6;
  G.soft(g, x, y + 4, 60, '#0c0410', 0.8 * cool, 0.5); G.soft(g, x, y + 4, 36, '#0c0410', 0.6 * cool, 0.5); G.crack(g, x, y + 2, 44, 15, 0.9 * cool, '#ff5aa0'); G.glow(g, x, y + 4, 50, '#c81a6a', 0.4 * cool, 0.5);
  if (V.calmN) return; g.save(); g.lineCap = 'round'; g.globalAlpha *= cool * Math.min(1, t * 4);
  for (i = 0; i < n; i++) { var bx = x + (hs(i, 3) - 0.5) * 70, H = (y - V.cam.y + 20) * (0.55 + 0.45 * hs(i, 5)) * out(u01(t / 0.5)), j; for (var ps = 0; ps < 2; ps++) { g.beginPath(); for (j = 0; j <= 10; j++) { q = j / 10; g.lineTo(bx + sin(q * 5 + time * 3 + i) * (3 + 7 * q), y + 4 - H * q); } g.strokeStyle = ps ? '#ff7ab8' : '#14060f'; g.lineWidth = ps ? 2.2 : 8 * (1 - 0.08 * i); g.stroke(); } }
  g.restore(); G.embers(g, x, y - 30, 160, 200, time * 1.4, 9, '#ff7ab8', V.lite ? 10 : 20, cool);
} });
kind('b5mg_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 메구미: 그림자 웅덩이가 넓게 번져 오래 남고, 가장자리에서 그림자 가닥이 일렁인다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var R = 60 * out(u01(t / 0.5)), n = 28; y += 4;
  g.save(); g.globalAlpha *= 0.82 * cool; g.fillStyle = '#0a0814'; g.beginPath(); for (i = 0; i <= n; i++) { q = i / n * TAU; var r = R * (1 + 0.1 * sin(q * 5 + time * 1.6) + 0.06 * sin(q * 9 - time * 2.2)); g.lineTo(x + cos(q) * r, y + sin(q) * r * 0.46); } g.closePath(); g.fill();
  g.strokeStyle = '#5a4ac8'; g.lineWidth = 1.6; g.stroke(); g.restore(); G.glow(g, x, y, R * 0.8, '#3a2a9a', 0.3 * cool, 0.5);
  for (i = 0; i < 3; i++) { q = ((time * 0.5 + i / 3) % 1); G.ring(g, x, y, 6 + R * 0.8 * q, '#8a7aff', (1 - q) * 0.5 * cool, { w: 1.2 }); }
} });
kind('b5mg_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 웅덩이에서 화면 위까지 오르는 그림자 가닥 (보랏빛 테) 과 보랏빛 알갱이
  var G = K.G; if (!G || V.calmN) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 3 : 5, j;
  g.save(); g.lineCap = 'round'; g.globalAlpha *= 0.6 * cool * Math.min(1, t * 4);
  for (i = 0; i < n; i++) { q = i / n * TAU; var bx = x + cos(q) * 46, by = y + 4 + sin(q) * 20, H = (y - V.cam.y + 20) * (0.4 + 0.6 * hs(i, 3)) * out(u01((t - i * 0.05) / 0.6)); for (var ps = 0; ps < 2; ps++) { g.beginPath(); for (j = 0; j <= 10; j++) { var k = j / 10; g.lineTo(bx + sin(k * 4 + time * 2.4 + i) * (2 + 9 * k), by - H * k); } g.strokeStyle = ps ? '#0a0814' : '#5a4ac8'; g.lineWidth = ps ? 3.6 : 5.6; g.stroke(); } }
  g.restore(); G.embers(g, x, y - 30, 150, 190, time, 12, '#8a7aff', V.lite ? 8 : 16, cool);
} });
if (K.w5last) { K.w5last('yuta', function (c) { c.fx('b5yt_well', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('megumi', function (c) { c.fx('b5mg_pool', { x: c.cx, y: c.cy, dur: 4.6 }); c.fx('b5mg_rise', { x: c.cx, y: c.cy, dur: 4.6 }); }); }

kind('b5jw_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 전우치: 부적 종이가 화면 위에서 오래 팔랑이며 내린다 (누런 종이에 붉은 물결 줄)
  var G = K.G; if (!G || V.calmN) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 7 : 14;
  g.save(); for (i = 0; i < n; i++) { var sp = 0.45 + 0.35 * hs(i, 3), cyc = (time * sp + hs(i, 5)) % 1, fx = L0 + W0 * hs(i, 7) + sin(time * 2 + i) * 5, fy = top + (y + 14 - top) * cyc; g.globalAlpha = cool * Math.min(1, t * 3); g.save(); g.translate(fx, fy); g.rotate(sin(time * 3 + i) * 0.7); g.scale(1, 0.5 + 0.5 * Math.abs(cos(time * 4 + i))); g.fillStyle = '#2a1408'; g.fillRect(-3.4, -6.4, 6.8, 12.8); g.fillStyle = '#ffd84a'; g.fillRect(-2.6, -5.6, 5.2, 11.2); g.fillStyle = '#c8281a'; g.fillRect(-1.4, -3.6, 2.8, 1.2); g.fillRect(-1.4, -0.6, 2.8, 1.2); g.fillRect(-1.4, 2.4, 2.8, 1.2); g.restore(); } g.restore();
} });
function b5nail(g, x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = '#14100c'; g.fillRect(-4.6, -15, 9.2, 4.4); g.beginPath(); g.moveTo(-2.4, -11); g.lineTo(2.4, -11); g.lineTo(0, 2); g.closePath(); g.fill(); g.fillStyle = '#8a8890'; g.fillRect(-3.6, -14, 7.2, 2.6); g.beginPath(); g.moveTo(-1.4, -11); g.lineTo(1.4, -11); g.lineTo(0, 0); g.closePath(); g.fill(); g.fillStyle = '#e0e0e8'; g.fillRect(-3.6, -14, 2.4, 2.6); g.restore(); }
kind('b5nb_nails', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 노바라: 큰 못이 화면 위에서 한동안 쏟아져 땅에 박혀 남고, 박힌 자리마다 푸른 불티가 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 6 : 10;
  G.soft(g, x, y + 4, 60, '#0c0a14', 0.7 * cool, 0.5); G.crack(g, x, y + 2, 44, 77, 0.9 * cool, '#6ab0ff'); G.glow(g, x, y + 4, 46, '#3a7ae8', 0.35 * cool, 0.5);
  g.save(); for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 8 + 42 * hs(i, 5), nx = x + cos(q) * d, ny = y + 6 + sin(q) * d * 0.45, a = t - (0.1 + i * 0.16), fall = u01(a / 0.16); if (a < 0) continue; g.globalAlpha = a < 0.16 ? 1 : cool; b5nail(g, nx, a < 0.16 ? top + (ny - top) * fall * fall : ny, 1.5, (hs(i, 7) - 0.5) * 0.5);
    if (a >= 0.16 && a < 0.5 && !V.calmN) { g.restore(); G.ring(g, nx, ny, 4 + 26 * (a - 0.16) / 0.34, '#9ad0ff', 1 - (a - 0.16) / 0.34, { w: 2 }); G.streak(g, nx, Math.max(top, ny - 70), nx, ny - 14, 3, '#9ad0ff', 0.6 * (1 - (a - 0.16) / 0.34)); g.save(); } } g.restore();
  if (!V.calmN) G.embers(g, x, y - 20, 140, 180, time * 1.3, 79, '#9ad0ff', V.lite ? 10 : 20, cool);
} });
kind('b5td_clap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 토도: 손뼉의 울림이 화면 끝까지 거듭 퍼지고, 주먹이 꽂힌 자리에 푸른 (각성은 검붉은) 불꽃이 오래 튄다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var col = p.big ? '#e81a2a' : '#4a8ae8', pale = p.big ? '#ffd0d0' : '#e0ecff', n = V.lite ? 4 : 8;
  G.soft(g, x, y + 4, 62, '#0a0a14', 0.75 * cool, 0.5); G.crack(g, x, y + 2, 50, 81, 0.9 * cool, col); G.glow(g, x, y + 4, 50, col, 0.4 * cool, 0.5);
  for (i = 0; i < 4; i++) { q = ((t * 0.55 + i / 4) % 1); G.ring(g, x, y + 4, 12 + 210 * q, i % 2 ? pale : col, (1 - q) * (1 - q) * 0.8 * cool, { w: 6 * (1 - q) + 1, sq: 0.75 }); }
  if (V.calmN) return; for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 10 + 36 * hs(i, 5); G.fire(g, x + cos(q) * d, y + 4 + sin(q) * d * 0.45, 7, (16 + 12 * hs(i, 7)) * cool, time * 1.4, i + 10, Math.min(1, cool * 1.5), p.big ? ['#14060a', '#c81a2a', '#ff9aa0'] : ['#1a3a9a', '#4a9aff', '#e0f0ff']); }
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= cool; for (i = 0; i < (V.lite ? 2 : 4); i++) { q = i / 4 * TAU + Math.floor(time * 5 + i) * 1.7; var d = 26 + 26 * hs(i + Math.floor(time * 5), 5), j; for (var ps = 0; ps < 2; ps++) { g.beginPath(); g.moveTo(x, y + 4); for (j = 1; j <= 5; j++) { var kk = j / 5, jt = (hs(j + Math.floor(time * 10), i + 7) - 0.5) * 16; g.lineTo(x + cos(q) * d * kk + jt, y + 4 + sin(q) * d * kk * 0.5 + jt * 0.4 - 10 * sin(kk * PI)); } g.strokeStyle = ps ? pale : (p.big ? '#14060a' : '#0a1430'); g.lineWidth = ps ? 0.9 : 3; g.stroke(); } } g.restore();
  G.embers(g, x, y - 10, 150, 110, time * 1.4, 83, pale, V.lite ? 10 : 20, cool);
} });
kind('b5pd_quake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 판다: 두드린 땅에서 길게 갈라진 금이 달아오른 채 남고, 돌멩이가 박자에 맞춰 거듭 튀어 오른다. 대나무 잎이 내린다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = 9, k = out(u01(t / 0.25));
  G.soft(g, x, y + 4, 66, '#140e06', 0.75 * cool, 0.5); g.save(); g.lineCap = 'round'; g.globalAlpha *= 0.5 + 0.5 * cool; for (i = 0; i < n; i++) { q = i / n * TAU + 0.2; var len = (30 + 34 * hs(i, 3)) * k, mx = x + cos(q + 0.2) * len * 0.5, my = y + 4 + sin(q + 0.2) * len * 0.25; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(mx, my); g.lineTo(x + cos(q) * len, y + 4 + sin(q) * len * 0.5); g.strokeStyle = '#140a04'; g.lineWidth = 4.4; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = '#ff9a30'; g.lineWidth = 1.1 * cool + 0.3; g.stroke(); } g.restore();
  G.glow(g, x, y + 4, 44, '#ff9a20', 0.35 * cool, 0.5); if (V.calmN) return;
  g.save(); g.globalAlpha *= cool; for (i = 0; i < (V.lite ? 5 : 10); i++) { var ph = (t * 1.6 + hs(i, 5)) % 1, hop = 4 * ph * (1 - ph) * (34 + 50 * hs(i, 7)) * cool; q = hs(i, 9) * TAU; var d = 14 + 60 * hs(i, 11), rx = x + cos(q) * d, ry = y + 6 + sin(q) * d * 0.45 - hop, r = 3 + 3 * hs(i, 13); g.fillStyle = '#1c1610'; g.beginPath(); g.arc(rx, ry, r + 1.2, 0, TAU); g.fill(); g.fillStyle = '#8a7a68'; g.beginPath(); g.arc(rx, ry, r, 0, TAU); g.fill(); g.fillStyle = '#c8b8a0'; g.beginPath(); g.arc(rx - r * 0.3, ry - r * 0.3, r * 0.4, 0, TAU); g.fill(); } g.restore();
} });
kind('b5in_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 이누마키: 한마디의 소리 겹이 화면 끝까지 거듭 퍼지고, 깨진 굳음의 조각이 화면 위로 오래 떠오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 7 : 14;
  G.soft(g, x, y + 4, 58, '#0c0a14', 0.65 * cool, 0.5); G.crack(g, x, y + 2, 44, 87, 0.9 * cool, '#c8b0ff'); G.glow(g, x, y + 4, 48, '#8a6ae8', 0.35 * cool, 0.5);
  for (i = 0; i < 4; i++) { q = ((t * 0.5 + i / 4) % 1); var r = 14 + 200 * q, al = (1 - q) * (1 - q) * cool; g.save(); g.lineCap = 'round'; g.globalAlpha *= al; for (var sd = 0; sd < 2; sd++) { var a0 = (sd ? PI : 0) - 1.1; g.strokeStyle = '#2a2040'; g.lineWidth = 7 * (1 - q) + 2; g.beginPath(); g.ellipse(x, y - 6, r, r * 0.8, 0, a0, a0 + 2.2); g.stroke(); g.strokeStyle = '#e8e0ff'; g.lineWidth = 3 * (1 - q) + 1; g.stroke(); } g.restore(); }
  if (V.calmN) return; g.save(); for (i = 0; i < n; i++) { q = ((time * (0.2 + 0.14 * hs(i, 3)) + hs(i, 5)) % 1); var sx = x + (hs(i, 7) - 0.5) * 160, sy = y - (y - top + 20) * q, r2 = 4 + 4 * hs(i, 9); g.globalAlpha = cool * Math.min(1, q * 8) * (1 - q * 0.5) * Math.min(1, t * 3); g.save(); g.translate(sx, sy); g.rotate(time + i); g.fillStyle = '#2a2040'; g.beginPath(); g.moveTo(0, -r2 - 1); g.lineTo(r2 * 0.7 + 1, 0); g.lineTo(0, r2 + 1); g.lineTo(-r2 * 0.7 - 1, 0); g.closePath(); g.fill(); g.fillStyle = i % 2 ? '#c8b0ff' : '#f0e8ff'; g.beginPath(); g.moveTo(0, -r2); g.lineTo(r2 * 0.7, 0); g.lineTo(0, r2); g.lineTo(-r2 * 0.7, 0); g.closePath(); g.fill(); g.restore(); } g.restore();
} });
kind('b5jg_ash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 조고: 작은 별똥이 화면 위에서 한동안 더 떨어지고, 용암 밭 위로 불티와 재가 화면 가득 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 3 : 6;
  G.glow(g, x, y + 4, 60, '#ff5a10', 0.4 * cool, 0.5); if (V.calmN) return;
  for (i = 0; i < n; i++) { var a = t - (0.2 + i * 0.36); if (a < 0 || a > 0.9) continue; var tx = x + (hs(i, 3) - 0.5) * 110, ty = y + 4 + (hs(i, 5) - 0.5) * 30, fall = u01(a / 0.3), mx = tx + 60 * (1 - fall), my = top - 20 + (ty - top + 20) * fall * fall;
    if (fall < 1) { G.streak(g, mx + 26, my - 44, mx, my, 9, '#ff6a1c', 0.8); G.streak(g, mx + 14, my - 24, mx, my, 3.4, '#ffe890', 1); g.fillStyle = '#2a0e04'; g.beginPath(); g.arc(mx, my, 5.4, 0, TAU); g.fill(); g.fillStyle = '#ff9a30'; g.beginPath(); g.arc(mx, my, 4, 0, TAU); g.fill(); }
    else { q = u01((a - 0.3) / 0.6); G.ring(g, tx, ty, 6 + 44 * out(q), '#ffb040', (1 - q) * (1 - q), { w: 5 * (1 - q) + 1 }); G.flare(g, tx, ty - 4, 18 * (1 - q), '#ffe890', 1 - q, i); G.fire(g, tx, ty, 12, 36 * (1 - q), time, i + 2, 1 - q); } }
  G.glow(g, L0 + W0 / 2, top - 10, W0 * 0.7, '#ff4a10', 0.25 * cool, 0.3); G.embers(g, L0 + W0 / 2, top + 120, W0, 240, time * 1.5, 89, '#ffb040', V.lite ? 14 : 30, cool);
} });
kind('b5mh_wisp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마히토: 빚어진 자리에서 푸르스름한 넋의 불이 화면 위까지 오래 떠오르고, 땅에 꿰맨 자국이 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 5 : 10, j;
  G.soft(g, x, y + 4, 60, '#0a1014', 0.7 * cool, 0.5); G.glow(g, x, y + 4, 50, '#5ab0c8', 0.35 * cool, 0.5);
  g.save(); g.globalAlpha *= cool; g.lineCap = 'round'; for (i = 0; i < 3; i++) { q = i * 1.05 + 0.3; var ca = cos(q), sa = sin(q) * 0.5; g.strokeStyle = '#141c24'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x - ca * 40, y + 4 - sa * 40); g.lineTo(x + ca * 40, y + 4 + sa * 40); g.stroke(); for (j = -3; j <= 3; j++) { g.strokeStyle = '#a8e0f0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + ca * j * 11 - sa * 6, y + 4 + sa * j * 11 + ca * 3); g.lineTo(x + ca * j * 11 + sa * 6, y + 4 + sa * j * 11 - ca * 3); g.stroke(); } } g.restore();
  if (V.calmN) return; for (i = 0; i < n; i++) { q = ((time * (0.16 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1); var wx = x + (hs(i, 7) - 0.5) * 150 + sin(q * 6 + i) * 10, wy = y - (y - top + 20) * q, al = cool * Math.min(1, q * 8) * (1 - q * 0.6) * Math.min(1, t * 3); G.glow(g, wx, wy, 12, '#5ab0c8', 0.5 * al); G.fire(g, wx, wy + 7, 8, 20, time, i + 12, al, ['#1a4a5a', '#6ac8e0', '#e8fbff']); }
} });
kind('b5km_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 카모: 꿰뚫고 간 줄이 붉게 달아오른 채 남고, 붉은 빗방울이 화면 위에서 그 줄 위로 오래 떨어진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var ca = cos(p.a), sa = sin(p.a), D = 170 * out(u01(t / 0.2)), n = V.lite ? 8 : 16;
  g.save(); g.lineCap = 'round'; g.globalAlpha *= 0.5 + 0.5 * cool; g.strokeStyle = '#1a0608'; g.lineWidth = 7; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + ca * D, y + 4 + sa * D); g.stroke(); g.strokeStyle = '#e01a2a'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#ffb0b0'; g.lineWidth = 1; g.globalAlpha *= cool; g.stroke(); g.restore();
  for (i = 0; i < 4; i++) { q = ((time * 0.7 + i / 4) % 1); G.ring(g, x + ca * (30 + i * 36), y + 4 + sa * (30 + i * 36), 3 + 18 * q, '#ff8a90', (1 - q) * 0.7 * cool, { w: 1.4 }); }
  g.save(); g.globalAlpha *= cool; for (i = 0; i < 9; i++) { var d = 16 + i * 18, gx = x + ca * d, gy = y + 4 + sa * d, gr = out(u01((t - 0.05 - i * 0.04) / 0.18)), hh = (12 + 12 * hs(i, 3)) * gr, ww = 4 + 2 * hs(i, 5), ln = (hs(i, 7) - 0.5) * 8; if (gr <= 0) continue; g.fillStyle = '#2a0408'; g.beginPath(); g.moveTo(gx - ww - 1, gy + 1); g.lineTo(gx + ln, gy - hh - 1.4); g.lineTo(gx + ww + 1, gy + 1); g.closePath(); g.fill(); g.fillStyle = '#c8141e'; g.beginPath(); g.moveTo(gx - ww, gy); g.lineTo(gx + ln, gy - hh); g.lineTo(gx + ww, gy); g.closePath(); g.fill(); g.fillStyle = '#ff8a90'; g.beginPath(); g.moveTo(gx - ww, gy); g.lineTo(gx + ln, gy - hh); g.lineTo(gx - ww * 0.3, gy); g.closePath(); g.fill(); } g.restore();
  if (!V.calmN) G.embers(g, x + ca * 85, y + sa * 85, 190, 60, time * 1.4, 115, '#ff8a90', V.lite ? 8 : 16, cool);
} });
kind('b5sk_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쇼코: 등불의 따뜻한 빛이 화면 위에서 오래 내려 비추고, 초록 빛 알갱이가 아군 위로 떠오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = Math.min(1, t * 3) * cool;
  G.soft(g, x, y + 4, 52, '#08140c', 0.45 * cool, 0.5); G.glow(g, x, y + 4, 56, '#6ae890', 0.4 * cool, 0.5); G.ring(g, x, y + 4, 46, '#d8ffe0', 0.6 * cool, { w: 1.8 });
  for (i = 0; i < 3; i++) { q = ((time * 0.5 + i / 3) % 1); G.ring(g, x, y + 4, 8 + 38 * q, '#9af0b0', (1 - q) * 0.5 * cool, { w: 1.2 }); }
  if (V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createLinearGradient(x, V.cam.y - 10, x, y + 8); gr.addColorStop(0, 'rgba(255,224,150,' + (0.45 * k).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,224,150,0.03)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 8, V.cam.y - 10); g.lineTo(x + 8, V.cam.y - 10); g.lineTo(x + 54, y + 8); g.lineTo(x - 54, y + 8); g.closePath(); g.fill(); g.restore();
  G.embers(g, x, y - 40, 130, 200, time, 91, '#9af0b0', V.lite ? 10 : 20, cool); for (i = 0; i < (V.lite ? 3 : 6); i++) { q = ((time * 0.35 + hs(i, 3)) % 1); G.flare(g, x + (hs(i, 5) - 0.5) * 100, y - (y - top) * q, 5 + 3 * hs(i, 7), '#fff4d0', cool * (1 - q) * Math.min(1, q * 8), time * 2 + i); }
} });
kind('b5lj_four', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 이제마: 네 빛깔의 기운이 발밑에서 네 갈래로 돌아 남고, 네 빛깔 띠가 화면 위까지 오래 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var C = ['#e8b84a', '#e84a4a', '#4a9ae8', '#f0f0f0'], j, H = (y + 4 - (V.cam.y - 14)) * out(u01(t / 0.6));
  G.soft(g, x, y + 4, 54, '#141008', 0.5 * cool, 0.5);
  g.save(); g.translate(x, y + 4); g.scale(1, 0.46); g.globalAlpha *= 0.8 * cool; g.lineCap = 'round'; for (i = 0; i < 4; i++) { var a0 = i * PI / 2 + time * 0.5; g.strokeStyle = '#1c140a'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 44, a0, a0 + 1.2); g.stroke(); g.strokeStyle = C[i]; g.lineWidth = 5; g.stroke(); } g.restore();
  if (V.calmN) return; g.save(); g.lineCap = 'round'; for (i = 0; i < 4; i++) for (var ps = 0; ps < 2; ps++) { g.beginPath(); for (j = 0; j <= 16; j++) { q = j / 16; var an = q * 6 + i * PI / 2 + time * 2, r = 40 * (1 - q * 0.7); g.lineTo(x + cos(an) * r, y + 4 - H * q + sin(an) * r * 0.4); } g.globalAlpha = cool * (ps ? 0.9 : 0.6); g.strokeStyle = ps ? C[i] : '#1c140a'; g.lineWidth = ps ? 3.4 : 6; g.stroke(); } g.restore();
} });
if (K.w5last) { K.w5last('nobara', function (c) { c.fx('b5nb_nails', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('todo', function (c, big) { c.fx('b5td_clap', { x: c.cx, y: c.cy, big: big, dur: 4.4 }); });
  K.w5last('panda', function (c) { c.fx('b5pd_quake', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('inumaki', function (c) { c.fx('b5in_wave', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('jogo', function (c) { c.fx('b5jg_ash', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('mahito', function (c) { c.fx('b5mh_wisp', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('kamo', function (c) { c.fx('b5km_rain', { x: c.ux, y: c.uy, a: c.ang, dur: 4.6 }); });
  K.w5last('shoko', function (c) { c.fx('b5sk_glow', { x: c.ux, y: c.uy, dur: 4.4 }); });
  K.w5last('leejema', function (c) { c.fx('b5lj_four', { x: c.ux, y: c.uy, dur: 4.4 }); }); }
})();
