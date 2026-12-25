// 신관 서른여덟 명의 평타 (김독자는 본보기라 src/hitfx.js 에 있다). 안내서는 docs/hero100/HITFX.md.
//   고치는 사람들이 때리는 법: 침, 등불, 약병, 책장, 지팡이, 빛, 꽃처럼 그 사람이 늘 드는 물건으로 친다.
//   1타 · 2타는 가볍게, 막타는 그 물건이 조금 크게 터진다. 큰 빛 기둥이나 떨어지는 것은 막타와 치명타에만.
//   그림 크기와 수는 안내서의 한도 안: r 14 · gs 1.2 · n 8 · 한 동작에 조각 둘(막타 셋).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;
// ── 새로 그린 작은 물건 (앞이 +x, 자루는 -x) ──
G('mon_needle', ['b:0.8', 'M-7 0L-4 0', 'a', 'M-4-.7L6.4 0L-4 .7Z', 'c:0.4', 'M-3 0L4 0']);      // 침: 가늘고 긴 바늘과 손잡이
G('mon_lamp', ['b:1', 'M-9 0L-3 0', 'b', 'M-3-4.4L3-4.4L2.4-3.4L-2.4-3.4Z', 'a', 'M-2.6-3.4L2.6-3.4L3.2 2.6L-3.2 2.6Z', 'c', 'M-1-2L1-2L1.2 1.2L-1.2 1.2Z', 'b', 'M-3.6 2.6L3.6 2.6L3.6 3.8L-3.6 3.8Z']);      // 손등불: 자루 끝에 매단 유리 등
G('mon_cup', ['b', 'M-3.4-3L3.4-3L2.8 3.6L-2.8 3.6Z', 'a', 'M-3-3.6L3-3.6L3-2.4L-3-2.4Z', 'b:1', 'M3.2-1.6Q6-1.4 5.4 1Q5 2.6 3 2.2']);      // 나무 술잔: 둥근 손잡이
G('mon_syringe', ['b:1.2', 'M-10 0L-5 0', 'c', 'M-5-2.2L2-2.2L2 2.2L-5 2.2Z', 'a', 'M-4-1.4L1-1.4L1 1.4L-4 1.4Z', 'b', 'M2-1L4-1L4 1L2 1Z', 'b:0.6', 'M4 0L7 0']);      // 주사기 꼴 지팡이 끝
G('mon_peanut', ['a', 'M-4.6 0Q-4.6-2.6-2.4-2.6Q-.6-2.6 0-1.4Q.6-2.6 2.4-2.6Q4.6-2.6 4.6 0Q4.6 2.6 2.4 2.6Q.6 2.6 0 1.4Q-.6 2.6-2.4 2.6Q-4.6 2.6-4.6 0Z', 'b:0.4', 'M-3-1L-2 1M2-1L3 1']);      // 땅콩 꼬투리
G('mon_bag', ['b', 'M-1.6-5L1.6-5L1.6-3.6L-1.6-3.6Z', 'a', 'M-5-3.6L5-3.6L5 3.6L-5 3.6Z', 'c', 'M-.6-2.4L.6-2.4L.6 2.4L-.6 2.4ZM-2.4-.6L2.4-.6L2.4 .6L-2.4 .6Z']);      // 의사 가방: 손잡이와 십자 대신 흰 띠 둘

// ── 조선 · 옛이야기의 의원들 ──
S('heojun', { c: ['#a6eab4', '#2f7a52', '#ffffff'], snd: 'wood', body: 'back', hit: [['leaf', { n: 3 }]],
  hits: [['throw', { g: 'leaf', gs: 0.9, spin: 8, h: 4 }], ['throw', { g: 'mon_needle', gs: 0.8, n: 2, gap: 4, h: 1 }], [['palm', { n: 2 }], ['leaf', { n: 5, d: 0.05 }]]],
  aw: { c: ['#fff0a8', '#2f7a52', '#ffffff'], add: [['page', { n: 2, d: 0.05 }]] }, crit: [['page', { n: 4 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 약초 잎과 침, 막타는 손바닥으로 기운을 민다
S('nightingale', { c: ['#ffe39a', '#9a5a22', '#fffbe8'], snd: 'holy', body: 'lean', hit: 'ember',
  hits: [['swing', { g: 'mon_lamp', gs: 0.9, r: 9 }], ['orb', { r: 3 }], [['swing', { g: 'mon_lamp', gs: 1, r: 11, flip: 1 }], ['ember', { n: 5, d: 0.04 }]]],
  aw: { add: [['ring', { n: 1, c: ['#fff0b0', '#9a5a22', '#fff'] }]] }, crit: [['pillar', { h: 18, w: 5 }], 'ember'] });      // 손등불을 휘두르고 등불 빛을 던진다
S('huatuo', { c: ['#e8c8ff', '#7a4ab0', '#ffffff'], snd: 'blade', body: 'dash', hit: [['butterfly', { n: 2 }]],
  hits: [['stab', { len: 22, w: 1.6 }], ['stab', { len: 24, w: 1.4, a: -12 }], [['flurry', { n: 3, w: 1.3 }], ['butterfly', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd0f0', '#7a4ab0', '#ffffff'], add: [['butterfly', { n: 2, d: 0.03 }]] }, crit: [['stab', { len: 26, w: 1.8 }], ['butterfly', { n: 5 }]] });      // 가는 칼로 찌르기만: 독을 넣는 칼
S('janggeum', { c: ['#ffcf8a', '#a8582a', '#fffbe8'], snd: 'coin', body: 'lean', hit: [['smoke', { n: 3, c: '#f4f0e8' }]],
  hits: [['swing', { g: 'pan', gs: 0.8, r: 9 }], ['throw', { g: 'carrot', gs: 0.8, spin: 10 }], [['smash', { g: 'pan', gs: 0.9, h: 10 }], ['smoke', { n: 4, c: '#f4f0e8', d: 0.05 }]]],
  aw: { add: [['star', { n: 2, d: 0.05 }]] }, crit: [['smash', { g: 'pan', gs: 1.1, h: 12 }], 'pow'] });      // 수라간의 솥뚜껑과 당근: 밥 냄새가 김으로 오른다
S('leejema', { c: ['#ffd86a', '#7a5a2a', '#ffffff'], snd: 'wood', body: 'back', hit: 'ring',
  hits: [['throw', { g: 'mon_needle', gs: 0.8, h: 2, rot: 0 }], ['orb', { r: 2.6, n: 2, gap: 5, c: ['#8ab8ff', '#2a4a8a', '#fff'] }], [['pulse', { n: 4, r: 6 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['orb', { r: 2.2, d: 0.04, c: ['#ff9a8a', '#8a2a2a', '#fff'] }]] }, crit: [['pulse', { n: 4, r: 8, w: 2.4 }], ['star', { n: 4 }]] });      // 침 한 대, 네 체질의 빛알, 막타는 네 겹 고리
S('simcheong', { c: ['#ffc0d8', '#3f7ac8', '#ffffff'], snd: 'water', body: 'float', hit: [['drop', { n: 3 }]],
  hits: [['water', { w: 3.4 }], ['throw', { g: 'petal', gs: 0.9, spin: 6 }], [['pillar', { h: 18, w: 6, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 5, d: 0.05 }]]],
  aw: { add: [['petal', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#9ad0ff', '#3f7ac8', '#fff'] }], ['petal', { n: 6 }]] });      // 인당수의 물과 연꽃잎
S('seondeok', { c: ['#ffe57a', '#9a6a2a', '#fffbe0'], snd: 'wind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'star', gs: 0.8, spin: 6 }], [['drop', { g: 'star', gs: 0.8, n: 3, h: 24 }], ['star', { n: 4, d: 0.06 }]]],
  aw: { c: ['#fff4b0', '#6a4ab0', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['drop', { g: 'star', gs: 1.1, n: 4, h: 26 }], 'ring'] });      // 부채 바람, 별 하나, 막타는 별이 내린다
S('onyu', { c: ['#c8a8ff', '#4a3a78', '#ffffff'], snd: 'wind', body: 'low', hit: [['petal', { n: 3, c: ['#d8b8ff', '#4a3a78', '#fff'] }]],
  hits: [['swarm', { g: 'petal', n: 4, gs: 0.7 }], ['whip', { g: 'leaf', amp: 6, w: 1.6, c: ['#7ac45a', '#2a5a2a', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.8 }], ['petal', { n: 5, d: 0.06 }]]],
  aw: { add: [['swarm', { g: 'petal', n: 2, gs: 0.6, d: 0.05 }]] }, crit: [['spike', { n: 4, g: 'thorn', gs: 1 }], ['petal', { n: 6 }]] });      // 그늘에서 피는 꽃잎 떼와 넝쿨

// ── 만화 · 영화 · 소설에서 온 의원들 ──
S('hippocrates', { c: ['#ffb070', '#d0502a', '#ffffff'], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['throw', { g: 'shard', gs: 0.8, tr: 1, spin: 0 }], ['orb', { r: 2.8 }], [['dash', { n: 1, w: 2 }], ['shard', { n: 4, d: 0.04 }]]],
  aw: { c: ['#ffd8a0', '#d0502a', '#ffffff'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['dash', { n: 2, w: 2.4 }], ['shard', { n: 6 }]] });      // 머리핀의 작은 요정이 빛 조각으로 날아간다
S('schweitzer', { c: ['#ffd86a', '#3f6fb0', '#ffffff'], snd: 'coin', body: 'lean', hit: [['gear', { n: 2 }]],
  hits: [['swing', { g: 'wrench', gs: 0.9, r: 10 }], ['throw', { g: 'wrench', gs: 0.8, spin: 14 }], [['smash', { g: 'wrench', gs: 1, h: 11 }], ['gear', { n: 3, d: 0.04 }]]],
  aw: { add: [['spark', { n: 3, d: 0.04 }]] }, crit: [['smash', { g: 'wrench', gs: 1.15, h: 13 }], ['gear', { n: 5 }]] });      // 스패너: 휘두르고, 던지고, 내려친다
S('chopper', { c: ['#ffa0c4', '#8a4a2a', '#ffffff'], snd: 'pop', body: 'hop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { g: 'paw', gs: 0.9 }], ['jab', { g: 'paw', gs: 0.8 }], [['palm', { g: 'paw', n: 2 }], ['pow', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['fist', { g: 'paw', gs: 1.2 }], 'ring'] });      // 작은 발굽 주먹, 막타는 발굽으로 꽃처럼 민다
S('dokkaebi', { c: ['#e6ecff', '#2a2a48', '#ffffff'], snd: 'ice', body: 'still', hit: [['snow', { n: 3 }]],
  hits: [['throw', { g: 'snow', gs: 0.9, spin: 6 }], ['slash', { a: -25, w: 2.6, r: 10 }], [['wide', { r: 13, w: 3 }], ['snow', { n: 6, d: 0.05 }]]],
  aw: { add: [['snow', { n: 3, d: 0.04 }]] }, crit: [['cross', { len: 26 }], ['snow', { n: 7, sp: 1.3 }]] });      // 첫눈 한 송이, 가슴의 칼을 뽑아 벤다
S('grut', { c: ['#a8d870', '#6a4a2c', '#f4ffe0'], snd: 'wood', body: 'pull', hit: [['leaf', { n: 3 }], ['chip', { n: 2 }]],
  hits: [['whip', { g: 'leaf', amp: 5, w: 2.6 }], ['swing', { g: 'club', gs: 0.9, c: ['#a8784a', '#5a3a1c', '#fff'] }], [['spike', { n: 3, g: 'thorn', gs: 0.9 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { s: 1.1, add: [['leaf', { n: 2, d: 0.04 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 4 }]] });      // 늘어나는 가지 팔, 나무 몸통, 땅에서 솟는 뿌리
S('doraeng', { c: ['#7ac8ff', '#2a5fa8', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'bell', gs: 0.9, spin: 6 }], ['pulse', { n: 2, r: 6 }], [['throw', { g: 'rocket', gs: 0.9, rot: 0, h: 3 }], ['blast', { r: 6, d: 0.08 }]]],
  aw: { c: ['#a8e0ff', '#d8342c', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['blast', { r: 8 }], ['star', { n: 4 }]] });      // 방울, 공기포, 주머니에서 나온 작은 로켓
S('sue', { c: ['#bfe0ff', '#3f6fd0', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['bash', { g: 'shield', gs: 0.9 }], ['grip', { r: 8 }], [['blast', { r: 8 }], ['ring', { d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.03 }]] }, crit: [['grip', { r: 9, n: 2 }], ['ring', { n: 2 }]] });      // 보이지 않는 방패로 밀고, 조이고, 터뜨린다
S('profx', { c: ['#d8b8ff', '#5a3a9a', '#ffffff'], snd: 'mind', body: 'still', hit: [['star', { n: 3 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['eyebeam', { w: 2 }], [['grip', { n: 3 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#f0e0ff', '#5a3a9a', '#ffffff'], add: [['pulse', { n: 1, r: 5, d: 0.04 }]] }, crit: [['pulse', { n: 3, r: 8, w: 2.2 }], ['star', { n: 5 }]] });      // 머리에서 퍼지는 고리, 눈빛, 조여 드는 생각
S('peggy', { c: ['#ffd0a0', '#8a2a2a', '#ffffff'], snd: 'gun', body: 'back', hit: [['spark', { n: 3 }]],
  hits: [['bullet', { n: 1 }], ['fist', { c: ['#e8c0a0', '#7a2a2a', '#fff'] }], [['bullet', { n: 2, dur: 0.18 }], ['smoke', { n: 3, c: '#d8d8dc', d: 0.05 }]]],
  aw: { add: [['spark', { n: 2, d: 0.04 }]] }, crit: [['bullet', { n: 3 }], 'pow'] });      // 권총 한 발, 주먹 한 번, 두 발
S('tsunade', { c: ['#9ee8a0', '#3f6a4a', '#ffffff'], snd: 'heavy', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['palm', { n: 2 }], [['stomp', {}], ['crack', { d: 0.04 }]]],
  aw: { s: 1.12, add: [['chip', { n: 3, d: 0.04 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });      // 손가락 하나로 땅을 가르는 주먹
S('brook', { c: ['#eef0ff', '#22222c', '#ffffff'], snd: 'note', body: 'dash', hit: [['note', { n: 2 }]],
  hits: [['nick', { a: -15, w: 2 }], ['note', { n: 2 }], [['cut', { len: 30, w: 1.6, a: 0 }], ['frost', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4ff', '#3a6ad8', '#ffffff'], add: [['note', { n: 2, d: 0.04 }]] }, crit: [['cut', { len: 32, w: 2, a: 0 }], ['frost', { n: 5 }]] });      // 지팡이 칼로 스치고, 음표, 막타는 얼어붙는 칼
S('king', { c: ['#ffe08a', '#22222c', '#ffffff'], snd: 'boom', body: 'still', hit: [['heart', { n: 2 }]],
  hits: [['pulse', { n: 2, r: 6, w: 2.4 }], ['jab', { gs: 0.8 }], [['pulse', { n: 4, r: 8, w: 3 }], ['heart', { n: 2, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['heart', { n: 4 }]] });      // 쿵쿵 울리는 심장 소리만으로 적이 물러선다
S('unohana', { c: ['#e8eef8', '#2a2a3a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['slash', { a: -18, r: 11, w: 2.6 }], ['rise', { r: 11, w: 3 }], [['cross', { len: 26, w: 2 }], ['bubble', { n: 4, d: 0.05 }]]],
  aw: { c: ['#f4f6ff', '#8a1e2a', '#ffffff'], add: [['cut', { a: 20, len: 26, w: 1.4, d: 0.05 }]] }, crit: [['wide', { r: 14, w: 3.4 }], ['bubble', { n: 5 }]] });      // 웃으며 베는 칼, 막타에 가오리의 거품
S('anya', { c: ['#ffb8d0', '#a8682a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'mon_peanut', gs: 0.8, spin: 10 }], ['jab', { gs: 0.7 }], [['throw', { g: 'mon_peanut', gs: 0.8, n: 3, gap: 4, spin: 10 }], ['heart', { n: 2, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.04 }]] }, crit: [['throw', { g: 'mon_peanut', gs: 1.1, spin: 12 }], ['star', { n: 4 }]] });      // 땅콩 던지기, 작은 주먹, 땅콩 세 알
S('leorio', { c: ['#a8c0ff', '#1c3566', '#ffffff'], snd: 'heavy', body: 'pull', strike: 'Fist', hit: 'pow',
  hits: [['swing', { g: 'mon_bag', gs: 0.9, r: 10 }], ['fist', { gs: 0.9 }], [['palm', { n: 2, c: ['#c8d8ff', '#1c3566', '#fff'] }], ['fist', { gs: 1, d: 0.06 }]]],
  aw: { add: [['ring', { n: 1, d: 0.05 }]] }, crit: [['fist', { gs: 1.2 }], 'ring'] });      // 의사 가방으로 한 대, 주먹, 멀리서 오는 주먹
S('dukchun', { c: ['#ffd0a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: [['butterfly', { n: 2, c: ['#ff9db8', '#c8322c', '#fff'] }]],
  hits: [['charm', { gs: 0.9 }], ['throw', { g: 'butterfly', gs: 0.8, spin: 0 }], [['bind', { n: 3, w: 0.9 }], ['charm', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#c8322c', '#ffffff'], add: [['butterfly', { n: 1, d: 0.04 }]] }, crit: [['charm', { n: 3, gs: 1 }], ['butterfly', { n: 4 }]] });      // 저승의 부적과 나비, 막타는 붉은 끈으로 묶는다
S('sinbi', { c: ['#ffe45c', '#8a5a2c', '#ffffff'], snd: 'coin', body: 'hop', hit: [['coin', { n: 3 }]],
  hits: [['swing', { g: 'club', gs: 1 }], ['coin', { n: 2 }], [['smash', { g: 'club', gs: 1, h: 11 }], ['coin', { n: 5, d: 0.04 }]]],
  aw: { c: ['#fff0a0', '#3f8a4a', '#ffffff'], add: [['star', { n: 2, d: 0.04 }]] }, crit: [['smash', { g: 'club', gs: 1.2, h: 13 }], ['coin', { n: 7 }]] });      // 도깨비 방망이: 뚝딱 하면 금이 튄다
S('genie', { c: ['#8fe0ff', '#2f6fa8', '#ffffff'], snd: 'mind', body: 'float', hit: [['star', { n: 3, c: ['#ffe45c', '#b8862a', '#fff'] }]],
  hits: [['orb', { r: 3, h: 6 }], ['hand', { gs: 1 }], [['blast', { r: 8 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#a8f0ff', '#d8a42a', '#ffffff'], add: [['smoke', { n: 3, c: '#8fe0ff', d: 0.04 }]] }, crit: [['blast', { r: 9 }], ['star', { n: 6 }]] });      // 손가락 튕기는 마법알, 커다란 손, 펑
S('olaf', { c: ['#f4f8ff', '#7a90c0', '#ffa040'], snd: 'ice', body: 'hop', hit: [['snow', { n: 3 }]],
  hits: [['swing', { g: 'carrot', gs: 0.9, r: 9, c: ['#ffa040', '#a8582a', '#fff'] }], ['throw', { g: 'snow', gs: 0.8, n: 2, gap: 4, spin: 6 }], [['drop', { g: 'snow', gs: 0.9, n: 3, h: 22 }], ['snow', { n: 6, d: 0.06 }]]],
  aw: { add: [['heart', { n: 1, d: 0.05 }]] }, crit: [['drop', { g: 'snow', gs: 1.1, n: 4, h: 24 }], 'snow'] });      // 당근 코로 콕, 눈뭉치, 머리 위의 눈구름
S('grogu', { c: ['#a8e08a', '#4a7a3a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 7 }], ['throw', { g: 'ball', gs: 0.7, spin: 8 }], [['grip', { r: 8, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { add: [['star', { n: 1, d: 0.05 }]] }, crit: [['grip', { r: 9, n: 2 }], ['pow', {}]] });      // 작은 손을 들어 조이고, 훔친 쇠구슬을 던진다
S('heiter', { c: ['#fff2b0', '#2f4fa8', '#ffffff'], snd: 'holy', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['throw', { g: 'feather', gs: 0.9, h: 4, spin: 3 }], ['swing', { g: 'mon_cup', gs: 0.8, r: 9, c: ['#c8904a', '#6a3a1c', '#fff8d0'] }], [['pillar', { h: 18, w: 5 }], ['feather', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fffbe0', '#6a7ac8', '#ffffff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 6 }], ['feather', { n: 6 }]] });      // 여신의 깃털, 술잔으로 꽁, 막타는 빛 기둥
S('recoverygirl', { c: ['#ffc0d8', '#d84a5a', '#ffffff'], snd: 'pop', body: 'lean', hit: [['heart', { n: 2 }]],
  hits: [['stab', { g: 'mon_syringe', len: 16, w: 1.6 }], ['throw', { g: 'candy', gs: 0.8, spin: 10 }], [['swing', { g: 'mon_syringe', gs: 1, r: 10 }], ['heart', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffd8e8', '#d84a5a', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['swing', { g: 'mon_syringe', gs: 1.15, r: 12, flip: 1 }], ['heart', { n: 5 }]] });      // 주사기 지팡이로 콕, 사탕, 휘둘러 쪽
S('shoko', { c: ['#a0e8d8', '#2f6a7a', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['nick', { a: -35, w: 1.6, r: 9 }], ['throw', { g: 'knife', gs: 0.7, spin: 0 }], [['cross', { len: 22, w: 1.4 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2f6a7a', '#ffffff'], add: [['shard', { n: 2, d: 0.04 }]] }, crit: [['cross', { len: 26, w: 1.8 }], ['shard', { n: 4 }]] });      // 메스: 짧게 긋고, 던지고, 엇갈려 연다
S('mantis', { c: ['#e8f4a0', '#3f6a4a', '#ffffff'], snd: 'mind', body: 'lean', hit: [['star', { n: 2, c: ['#fff4b0', '#7a8a2a', '#fff'] }]],
  hits: [['palm', { g: 'palm', gs: 0.65, n: 2, r: 6 }], ['pulse', { n: 2, r: 5, w: 1.6 }], [['palm', { g: 'palm', gs: 0.75, n: 3, r: 8 }], ['star', { n: 3, d: 0.06 }]]],
  aw: { add: [['pulse', { n: 1, r: 4, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2 }], ['star', { n: 5 }]] });      // 손을 대어 재우기: 손바닥과 잠의 물결
S('tamayo', { c: ['#ffa0c0', '#6a2a5a', '#ffffff'], snd: 'wind', body: 'still', hit: [['petal', { n: 3, c: ['#ff9ab8', '#a82a4a', '#fff'] }]],
  hits: [['gust', { r: 7 }], ['throw', { g: 'potion', gs: 0.7, spin: 8, c: ['#e8d8f0', '#c8506a', '#fff'] }], [['swarm', { g: 'petal', n: 6, gs: 0.7 }], ['petal', { n: 4, d: 0.06 }]]],
  aw: { add: [['petal', { n: 2, d: 0.04 }]] }, crit: [['swarm', { g: 'petal', n: 8, gs: 0.8 }], 'smoke'] });      // 향이 바람으로 가고, 약병, 꽃잎 떼
S('seolhwa', { c: ['#8ad8a0', '#2f7a5a', '#ffffff'], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }]],
  hits: [['throw', { g: 'potion', gs: 0.8, spin: 10, h: 8 }], ['orb', { r: 2.6, c: ['#c8a0ff', '#5a2a8a', '#fff'] }], [['blast', { r: 4.6 }], ['drop', { n: 5, c: '#8ad8a0', d: 0.04 }]]],
  aw: { add: [['bubble', { n: 2, d: 0.04, c: ['#c8a0ff', '#5a2a8a', '#fff'] }]] }, crit: [['bubble', { n: 5, gs: 0.8 }], ['drop', { n: 6, c: '#8ad8a0' }]] });      // 약병을 던져 깨뜨리고, 독 한 방울
S('byunggu', { c: ['#fffbe0', '#4a4e58', '#ffffff'], snd: 'holy', body: 'lean', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 3 }], ['palm', { n: 2, c: ['#fffbe0', '#8a8a96', '#fff'] }], [['pillar', { h: 20, w: 6 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a7a3a', '#fff8d0'], add: [['ring', { n: 1, d: 0.04 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 6 }]] });      // 손에 감긴 흰 빛: 곧게, 밀고, 기둥으로
S('galadriel', { c: ['#c8ecff', '#4a6aa8', '#ffffff'], snd: 'holy', body: 'float', hit: [['star', { n: 3, c: ['#ffffff', '#8ab0e0', '#fff'] }]],
  hits: [['throw', { g: 'star', gs: 0.8, tr: 1, spin: 4 }], ['water', { w: 3 }], [['pulse', { n: 3, r: 7 }], ['star', { n: 5, d: 0.05 }]]],
  aw: { c: ['#e0f8ff', '#4a6aa8', '#ffffff'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['pulse', { n: 4, r: 10, w: 2.4 }], ['star', { n: 7 }]] });      // 별빛 하나, 물의 반지, 막타는 별빛이 번진다
S('dende', { c: ['#f8f0a0', '#3f8a3a', '#ffffff'], snd: 'holy', body: 'hop', hit: [['flash', { n: 2 }]],
  hits: [['orb', { r: 3.2 }], ['palm', { n: 2, c: ['#a8e08a', '#3f8a3a', '#fff'] }], [['blast', { r: 7 }], ['leaf', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff8c8', '#c8322c', '#ffffff'], add: [['star', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 8 }], ['flash', { n: 4 }]] });      // 두 손바닥의 노란 빛
S('josuke', { c: ['#ff9ad0', '#2a3a6a', '#ffffff'], snd: 'heavy', body: 'rapid', strike: 'Fist', hit: 'pow',
  hits: [['rush', { n: 5 }], ['fist', { gs: 1 }], [['rush', { n: 7 }], ['shard', { n: 4, c: ['#c8f0ff', '#4a6aa8', '#fff'], d: 0.04 }]]],
  aw: { add: [['shard', { n: 2, d: 0.03, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] }, crit: [['fist', { gs: 1.2 }], ['shard', { n: 6, c: ['#c8f0ff', '#4a6aa8', '#fff'] }]] });      // 등 뒤 분신의 주먹 연타, 막타에 조각이 튄다
})();
