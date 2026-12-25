// 사교 39명의 평타 (본보기 도플라밍고는 hitfx.js 에 있다). 어둠 한 가지로 뭉뚱그리지 않고 그 사람의 것으로 1타 · 2타 · 막타를 짓는다.
//   첫 조각이 주인공이다: 드는 것 · 싸우는 버릇 · 대표 빛깔 가운데 둘 이상을 거기에 담았다. 큰 것(떨어지기 · 기둥 · 폭발)은 막타와 치명타에만.
//   피는 그리지 않는다 (붉은 것은 기운 · 번개 · 불빛이다). 글자 · 표식은 그리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set, G = HF.glyph;
// 새 그림 셋: 도우마의 쥘부채 · 아우라의 천칭 · 류크의 사과
G('sha_fan', ['a', 'M0 0L-5.4-4.6Q0-7.4 5.4-4.6Z', 'b:0.6', 'M0 0L-3-6M0 0L0-6.6M0 0L3-6', 'c', 'M-1 0L1 0L1 1.6L-1 1.6Z']);
G('sha_scale', ['b:1.1', 'M0 5L0-5M-5-3.4L5-3.4M-5-3.4L-6.4 0M-5-3.4L-3.6 0M5-3.4L3.6 0M5-3.4L6.4 0', 'a', 'M-6.6 0L-3.4 0Q-5 1.8-6.6 0ZM3.4 0L6.6 0Q5 1.8 3.4 0Z', 'c', 'M-1.2-6.4L1.2-6.4L1.2-4.8L-1.2-4.8Z']);
G('sha_apple', ['a', 'M0-2.4Q3.6-4 4-0.4Q4.2 3.4 0 4Q-4.2 3.4-4-0.4Q-3.6-4 0-2.4Z', 'b:0.8', 'M0-2.4L0.6-4.6', 'c', 'M1-4.4Q3-5.6 3.4-4Q2-3.4 1-4.4Z']);

// 드라큘라: 박쥐 떼, 송곳니, 막타는 박쥐가 몰려와 문다
S('dracula', { c: ['#ff5a6e', '#4a0f1c', '#ffe0e6'], snd: 'dark', body: 'float', hit: [['bat', { n: 3 }]],
  hits: [['swarm', { g: 'bat', n: 4 }], ['bite', { r: 6, n: 4 }], [['swarm', { g: 'bat', n: 6, amp: 10 }], ['bite', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a9a', '#2a0610', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['bite', { r: 8.5, n: 6 }], ['bat', { n: 5 }]] });
// 쿠라피카: 끝에 추가 달린 사슬, 감는 사슬, 막타는 갈고리 사슬. 각성하면 눈빛처럼 붉어진다
S('faust', { c: ['#f2d25c', '#8a5a1a', '#fff6cc'], snd: 'chain', body: 'pull', hit: 'spark',
  hits: [['chain', { g: 'ball', gs: 0.7 }], ['bind', { n: 3, w: 1 }], [['chain', { g: 'hook', gs: 0.9 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ff5a4a', '#8a1410', '#ffe0d0'], add: [['flash', { n: 2 }]] }, crit: [['bind', { n: 5, w: 1.2 }], 'pow'] });
// 아이젠: 짧고 빠른 칼, 보랏빛 귀도, 막타는 검은 관처럼 조여 드는 힘
S('nostradamus', { c: ['#b89af0', '#1e1430', '#efe6ff'], snd: 'blade', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['nick', { a: -14, w: 2.4 }], ['beam', { w: 2.4, c: ['#c8a8ff', '#3a1f6a', '#fff'] }], [['grip', { r: 10, n: 4, c: ['#3a3048', '#0e0a16', '#b89af0'] }], ['shard', { n: 4, d: 0.08 }]]],
  aw: { c: ['#d8c8ff', '#2a1a48', '#ffffff'], add: [['cube', { n: 3 }]] }, crit: [['grip', { r: 12, n: 6 }], ['cube', { n: 5 }]] });
// 다스 베이더: 보이지 않는 손으로 조이고, 붉은 광선검으로 벤다
S('darthvader', { c: ['#ff4040', '#4a0606', '#ffe8e8'], snd: 'mind', body: 'still', hit: 'slit',
  hits: [['grip', { r: 8, n: 3 }], ['slash', { a: -30, w: 2.6, glow: 1 }], [['slash', { a: 20, w: 3, glow: 1, flip: 1 }], ['grip', { r: 9, d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#2a0404', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['cross', { glow: 1, len: 28 }], ['grip', { r: 11, n: 5 }]] });
// 게토 스구루: 부리던 저주령(눈 달린 떼), 무는 저주령, 막타는 길게 뻗는 저주령
S('frankenstein', { c: ['#9a8ab8', '#2a2038', '#e0d8f0'], snd: 'dark', body: 'back', hit: [['smoke', { n: 3 }]],
  hits: [['swarm', { g: 'eye', n: 3, gs: 0.9 }], ['throw', { g: 'eye', gs: 1, h: 6, spin: 0 }], [['whip', { g: 'fang', amp: 10, w: 3 }], ['smoke', { n: 4, d: 0.08 }]]],
  aw: { c: ['#b8a8e0', '#1a1428', '#ffffff'], add: [['skull', { n: 1 }]] }, crit: [['swarm', { g: 'bug', n: 6, gs: 1 }], ['skull', { n: 2 }]] });
// 웬즈데이: 걸어다니는 손을 던지고, 칼을 던지고, 막타는 손이 묶고 독이 남는다
S('wednesday', { c: ['#e8e8e4', '#22222c', '#ffffff'], snd: 'pop', body: 'still', hit: [['ink', { n: 3 }]],
  hits: [['hand', { gs: 0.9, spin: 0 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['bind', { n: 3, w: 1, c: ['#e8e8e4', '#22222c', '#fff'] }], ['bubble', { n: 3, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffffff', '#14141f', '#e8e8e4'], add: [['ink', { n: 2 }]] }, crit: [['hand', { gs: 1.2 }], ['bubble', { n: 5, c: ['#9a5ad8', '#3a1a5a', '#fff'] }]] });
// 구미호: 여우 구슬, 여우 발톱, 막타는 여우불
S('gumiho', { c: ['#ffb0d8', '#a83a7a', '#fff4fa'], snd: 'fire', body: 'float', hit: [['ember', { n: 3, c: ['#ff9ad0', '#a83a7a', '#fff'] }]],
  hits: [['orb', { r: 3.4, h: 6 }], ['claw', { n: 3, a: -10 }], [['fire', { gs: 1, c: ['#a8e0ff', '#3a5ad8', '#fff'] }], ['ember', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffffff', '#c83a8a', '#ffe8f4'], add: [['orb', { r: 2.4, n: 2, d: 0.05 }]] }, crit: [['claw', { n: 5, r: 12 }], ['heart', { n: 2 }]] });
// 보아 핸콕: 사랑의 빛, 매서운 발차기, 막타는 하트 빛에 돌처럼 굳어 금 간다
S('medusa', { c: ['#ff8ad0', '#c8306a', '#ffffff'], snd: 'holy', body: 'still', hit: [['heart', { n: 3 }]],
  hits: [['beam', { w: 3, c: ['#ff9ad8', '#c8306a', '#fff'] }], ['kick', { r: 11, c: ['#ffd0e8', '#a8204a', '#fff'] }], [['throw', { g: 'heart', gs: 1.1 }], ['chip', { n: 5, c: ['#b8b0a8', '#5a5048', '#fff'] }]]],
  aw: { c: ['#ffb0e0', '#e0207a', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['throw', { g: 'heart', gs: 1.2 }], ['crack', {}]] });
// 료멘스쿠나: 보이지 않는 칼날(해), 엇갈려 쪼개기(팔), 막타는 넓게 베고 불이 붙는다
S('jekyll', { c: ['#ff5a6a', '#3a0812', '#ffe4e8'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, r: 11, w: 2.2, a: -20 }], ['cross', { len: 26, w: 2.2 }], [['wide', { r: 13, w: 3.6 }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff8a8a', '#2a040a', '#ffffff'], add: [['cut', { a: 30, len: 28, w: 1.6, d: 0.05 }]] }, crit: [['claw', { n: 4, r: 13 }], ['fire', { gs: 1.1, d: 0.06 }]] });
// 키부츠지 무잔: 가시 돋은 검붉은 채찍, 되돌아오는 채찍, 막타는 땅에서 솟는 가시
S('phantom', { c: ['#e03a5a', '#2a0410', '#ffc8d4'], snd: 'whip', body: 'still', hit: [['spark', { n: 3 }]],
  hits: [['whip', { g: 'thorn', amp: 10, w: 2.2 }], ['whip', { g: 'thorn', amp: -10, w: 2.2, y: -2 }], [['spike', { n: 3, g: 'thorn' }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ff5a7a', '#14020a', '#ffffff'], add: [['whip', { g: 'thorn', amp: 6, w: 1.4, d: 0.05 }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], 'ring'] });
// 무영: 그림자 바늘 두 개, 등 뒤로 지나가는 그림자, 막타는 바늘 셋과 연기
S('muyeong', { c: ['#c87af0', '#2a1640', '#ffe0f8'], snd: 'blade', body: 'dash', hit: [['smoke', { n: 2, c: ['#5a3a7a', '#221534', '#fff'] }]],
  hits: [['throw', { g: 'kunai', n: 2, gap: 4, h: 2 }], ['dash', { n: 1, w: 2 }], [['throw', { g: 'kunai', n: 3, gap: 4 }], ['smoke', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ee6aad', '#221534', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 3 }], ['smoke', { n: 6 }]] });
// 우치하 이타치: 까마귀 떼, 검은 불, 막타는 수리검과 까마귀 깃털
S('narutto', { c: ['#7a7a8a', '#0e0e16', '#ff4a4a'], snd: 'wind', body: 'still', hit: [['feather', { n: 3, c: ['#3a3a48', '#0e0e16', '#fff'] }]],
  hits: [['swarm', { g: 'bird', n: 4, c: ['#7a7a8a', '#0e0e16', '#ff4a4a'] }], ['fire', { c: ['#3a2a3a', '#0e0a10', '#ff5a5a'] }], [['shuriken', { n: 2, gap: 4 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ffd0d0'], add: [['flame', { n: 2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }]] }, crit: [['fire', { gs: 1.2, c: ['#2a1a2a', '#0e0a10', '#ff5a5a'] }], ['feather', { n: 4, c: ['#3a3a48', '#0e0e16', '#fff'] }]] });
// 타노스: 금빛 건틀릿 주먹, 손바닥으로 밀기, 막타는 내려찍는 주먹
S('tanosu', { c: ['#f2c84a', '#5a3a8a', '#fff6cc'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['fist', { gs: 1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['palm', { n: 2, c: ['#b88af0', '#3a2a5a', '#fff'] }], [['smash', { g: 'fist', gs: 1.1, c: ['#f2c84a', '#8a6a1a', '#fff'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#7a4fa8', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['blast', { r: 10, d: 0.05 }]] });
// 볼드모트: 지팡이 끝의 초록 빛줄기, 휘는 저주알, 막타는 해골 연기
S('beida', { c: ['#5ae07a', '#0e4a1e', '#e8ffe8'], snd: 'zap', body: 'still', hit: [['flash', { n: 2, c: ['#7af09a', '#0e4a1e', '#fff'] }]],
  hits: [['beam', { w: 2.2 }], ['orb', { r: 3, h: -8, c: ['#5ae07a', '#0e4a1e', '#fff'] }], [['beam', { w: 3.6, n: 2, gap: 4 }], ['skull', { n: 1, d: 0.06, c: ['#7af09a', '#0e4a1e', '#fff'] }]]],
  aw: { c: ['#8aff9a', '#0a3a14', '#ffffff'], add: [['smoke', { n: 2, c: ['#3f8a4a', '#0e2a14', '#fff'] }]] }, crit: [['zap', { w: 2.6, jit: 6, c: ['#7af09a', '#0e4a1e', '#fff'] }], ['skull', { n: 2 }]] });
// 닥터 둠: 쇠장갑에서 터지는 초록 마법, 쇠주먹, 막타는 초록 빛 기둥
S('doom', { c: ['#7af09a', '#1f4a2a', '#f0fff4'], snd: 'boom', body: 'still', hit: [['shard', { n: 3, c: ['#7af09a', '#1f4a2a', '#fff'] }]],
  hits: [['blast', { r: 8, n: 2 }], ['fist', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 4, n: 2 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#a8ffb8', '#0e2a14', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pillar', { h: 24, w: 7 }], ['shard', { n: 5 }]] });
// 미스틱: 파란 몸의 돌려차기, 짧은 주먹, 막타는 앞차기와 비늘처럼 흩어지는 파란 조각
S('mystique', { c: ['#4a7ae8', '#14245a', '#f2c84a'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', { r: 11 }], ['jab', {}], [['front', { gs: 1 }], ['cube', { n: 4, d: 0.05, c: ['#4a7ae8', '#14245a', '#fff'] }]]],
  aw: { c: ['#6a9aff', '#0e1a48', '#ffd84a'], add: [['cube', { n: 2 }]] }, crit: [['kick', { r: 13 }], ['ring', { n: 2 }]] });
// 고스트: 몸째로 지나가는 흐린 줄, 짧게 끊겨 비치는 몸, 막타는 겹쳐 지나가며 친다
S('ghost', { c: ['#d8e0f0', '#4a4a5a', '#ffffff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#d8e0f0', '#4a4a5a', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2.4 }], ['glitch', { n: 3, len: 18 }], [['dash', { n: 3, w: 3 }], ['jab', { d: 0.06, c: ['#5a5a66', '#22222c', '#fff'] }]]],
  aw: { c: ['#f4f8ff', '#3a3a48', '#c9d2e4'], add: [['shard', { n: 2 }]] }, crit: [['dash', { n: 4, over: 10 }], ['ring', {}]] });
// 야가미 라이토: 공책의 책장, 가볍게 끄적인 줄, 막타는 책장이 날고 붉은 시계 바늘 같은 줄
S('light', { c: ['#3a3a48', '#14141f', '#f4f0e8'], snd: 'paper', body: 'still', hit: [['page', { n: 2, c: ['#f4f0e8', '#3a3a48', '#fff'] }]],
  hits: [['page', { n: 2, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: -6, len: 22, w: 1.2, c: ['#f4f0e8', '#3a3a48', '#fff'] }], [['page', { n: 4, c: ['#e8e4dc', '#14141f', '#ff4a4a'] }], ['cut', { a: 60, len: 20, w: 1.6, d: 0.08, c: ['#ff4a4a', '#6a0a0a', '#fff'] }]]],
  aw: { c: ['#4a4a58', '#0e0e16', '#ff6a6a'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['page', { n: 6 }], ['skull', { n: 1, c: ['#e8e4dc', '#3a3a48', '#fff'] }]] });
// 디오: 금빛 던지는 칼, 쉬지 않는 주먹질, 막타는 칼 넷이 한꺼번에
S('dio', { c: ['#f2d25c', '#3f8a4a', '#fffbe0'], snd: 'coin', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2 }]],
  hits: [['knife', { n: 2, gap: 4, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['rush', { n: 5, c: ['#f2d25c', '#8a6a1a', '#fff'] }], [['knife', { n: 4, gap: 3, c: ['#f2e8b0', '#8a7a2a', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#fff08a', '#2f7a3a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['rush', { n: 7 }], ['pow', {}]] });
// 우치하 마다라: 불덩이, 부채 같은 군배로 휘두르기, 막타는 하늘에서 떨어지는 돌
S('madara', { c: ['#ff8a3a', '#5a1c1c', '#ffe8c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['fire', { gs: 1 }], ['swing', { g: 'pan', gs: 0.9, c: ['#c84a3a', '#3a1a1a', '#fff'] }], [['smash', { g: 'rock', gs: 1, h: 14, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffb05a', '#3a0e0e', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16, c: ['#8a6a5a', '#3a2a24', '#ff8a3a'] }], ['crack', {}]] });
// 마키마: 손가락으로 겨눈 「빵」, 보이지 않는 힘에 눌리기, 막타는 두 발
S('makima', { c: ['#ff6a6a', '#5a1a1a', '#ffeedd'], snd: 'gun', body: 'still', hit: [['ring', { n: 1 }]],
  hits: [['bullet', { muz: 2, len: 8, w: 1.2 }], ['grip', { r: 7, n: 2, c: ['#e8d0c0', '#5a1a1a', '#fff'] }], [['bullet', { n: 2, muz: 3 }], ['pulse', { n: 2, r: 6, d: 0.06 }]]],
  aw: { c: ['#ff8a7a', '#3a0a0a', '#ffffff'], add: [['pulse', { n: 1, r: 5 }]] }, crit: [['bullet', { n: 3, muz: 3 }], ['ring', { n: 2 }]] });
// 마히토: 혼을 주무르는 손바닥, 늘어나는 팔, 막타는 몸에서 솟는 가시
S('mahito', { c: ['#8ab8c8', '#2a3a48', '#e8f4f8'], snd: 'mind', strike: 'Fist', body: 'low', hit: [['cube', { n: 3, c: ['#8ab8c8', '#2a3a48', '#fff'] }]],
  hits: [['palm', { n: 2, r: 8 }], ['whip', { g: 'hand', amp: 6, w: 2.6 }], [['spike', { n: 3, g: 'thorn', c: ['#a8c8d8', '#2a3a48', '#fff'] }], ['palm', { d: 0.05 }]]],
  aw: { c: ['#a8e0f0', '#1a2a38', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['palm', { n: 3, r: 11 }], ['bone', { n: 3 }]] });
// 히소카: 날리는 카드, 붙었다 줄어드는 분홍 끈, 막타는 카드 셋
S('hisoka', { c: ['#ff7aa8', '#8a2a5a', '#fff0f6'], snd: 'paper', body: 'float', hit: [['card', { n: 2 }]],
  hits: [['card', { spin: 1 }], ['whip', { g: 'heart', amp: -8, w: 1.6, c: ['#ff9ac8', '#c83a80', '#fff'] }], [['card', { n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#f4f0e8', '#c83a80', '#fff'] }]]],
  aw: { c: ['#ffa8c8', '#c84a9a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], ['heart', { n: 3 }]] });
// 한수영: 검은 불꽃이 감긴 단검, 검은 불덩이, 막타는 분신이 함께 찌른다
S('sooyoung', { c: ['#4a4a5a', '#14141f', '#f4f0e8'], snd: 'fire', body: 'dash', hit: [['flame', { n: 3, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]],
  hits: [['stab', { g: 'knife', len: 18, c: ['#c9d2e4', '#22222c', '#fff'] }], ['fire', { c: ['#2a2a34', '#0e0e16', '#c9d2e4'] }], [['flurry', { n: 3, len: 16, c: ['#c9d2e4', '#22222c', '#fff'] }], ['stab', { g: 'knife', d: 0.06, y: 4 }]]],
  aw: { c: ['#5a5a6a', '#0e0e16', '#ffffff'], add: [['ember', { n: 2, c: ['#3a3a48', '#0e0e16', '#fff'] }]] }, crit: [['flurry', { n: 5 }], ['flame', { n: 5, c: ['#3a3a48', '#14141f', '#c9d2e4'] }]] });
// 프랑켄슈타인: 보랏빛 어둠의 창, 웃으며 휘두르기, 막타는 창이 땅에서 솟는다
S('frank', { c: ['#a86ae8', '#2a1448', '#f2e4ff'], snd: 'dark', body: 'lean', hit: [['shard', { n: 3, c: ['#a86ae8', '#2a1448', '#fff'] }]],
  hits: [['spear', { gs: 1 }], ['rise', { r: 12, w: 3.6 }], [['spike', { n: 3, g: 'spear', gs: 0.9 }], ['shard', { n: 4, d: 0.06 }]]],
  aw: { c: ['#c88aff', '#1a0a30', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['spike', { n: 5, g: 'spear', gs: 1.1 }], ['ring', {}]] });
// 아귀: 화투 패를 던진다, 손목을 내리치는 손날, 막타는 패가 흩어진다
S('agwi', { c: ['#e8c64a', '#3a3a48', '#fff8e0'], snd: 'paper', body: 'still', hit: [['card', { n: 2, c: ['#d8342c', '#3a3a48', '#fff'] }]],
  hits: [['throw', { g: 'tile', gs: 0.9, h: 2, spin: 0 }], ['cut', { a: 70, len: 18, w: 3, c: ['#c9c2b4', '#3a3a48', '#fff'] }], [['throw', { g: 'tile', n: 3, gap: 4 }], ['card', { n: 3, d: 0.06, c: ['#d8342c', '#3a3a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#22222c', '#ffffff'], add: [['coin', { n: 2 }]] }, crit: [['throw', { g: 'tile', gs: 1.2 }], ['card', { n: 5, c: ['#d8342c', '#3a3a48', '#fff'] }]] });
// 조커: 옷깃 꽃에서 뿜는 초록 웃음 가스, 던지는 폭탄, 막타는 터지는 폭죽
S('joker', { c: ['#9ad85a', '#5a2a8a', '#f8ffe8'], snd: 'pop', body: 'hop', hit: [['smoke', { n: 3, c: ['#9ad85a', '#3a5a1a', '#fff'] }]],
  hits: [['gust', { r: 8, n: 2, c: ['#9ad85a', '#3a5a1a', '#fff'] }], ['bomb', { gs: 0.9, c: ['#7a4fa8', '#3a2a5a', '#fff'] }], [['blast', { r: 10, c: ['#9ad85a', '#7a4fa8', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#c8ff7a', '#3a1a5a', '#ffffff'], add: [['pow', { n: 1 }]] }, crit: [['blast', { r: 12 }], ['petal', { n: 4, c: ['#ff9db8', '#7a4fa8', '#fff'] }]] });
// 스네이프: 지팡이로 그은 보이지 않는 칼, 엇갈린 칼, 막타는 약병이 깨진다
S('snape', { c: ['#d8f0e0', '#16161e', '#ffffff'], snd: 'blade', body: 'still', hit: 'slit',
  hits: [['cut', { a: -40, len: 24, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['throw', { g: 'potion', gs: 1, c: ['#7ac45a', '#2a4a1a', '#fff'] }], ['bubble', { n: 4, d: 0.06, c: ['#7ac45a', '#2a4a1a', '#fff'] }]]],
  aw: { c: ['#e8fff0', '#0e0e16', '#c9d2e4'], add: [['cut', { a: 35, len: 22, w: 1.2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 2 }], ['bubble', { n: 5, c: ['#7ac45a', '#2a4a1a', '#fff'] }]] });
// 사우론: 불타는 눈의 빛, 큰 철퇴, 막타는 불기둥
S('sauron', { c: ['#ff9a3a', '#3a1a14', '#fff0c8'], snd: 'fire', body: 'lean', hit: [['ember', { n: 3 }]],
  hits: [['eyebeam', { w: 2.4 }], ['smash', { g: 'mace', gs: 1, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], [['swing', { g: 'mace', gs: 1.05, c: ['#4a4a58', '#22222c', '#ff9a3a'] }], ['flame', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffc85a', '#2a0e08', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['pillar', { h: 26, w: 7, c: ['#ff9a3a', '#5a1a0a', '#fff'] }], ['ember', { n: 6 }]] });
// 오로치마루: 소매에서 나온 뱀이 뻗어 문다, 뱀의 이빨, 막타는 입에서 꺼낸 칼로 찌른다
S('orochimaru', { c: ['#d8c8ff', '#3a2052', '#f2d25c'], snd: 'whip', body: 'low', hit: [['spark', { n: 2 }]],
  hits: [['whip', { g: 'fang', amp: 7, w: 2.6 }], ['whip', { g: 'fang', amp: -9, w: 2, y: -2, c: ['#ece6e0', '#3a2052', '#f2d25c'] }], [['stab', { g: 'katana', len: 22, c: ['#c9d2e4', '#3a3a48', '#fff'] }], ['whip', { g: 'fang', amp: -7, w: 2, d: 0.06 }]]],
  aw: { c: ['#f0e8ff', '#2a1040', '#f2d25c'], add: [['whip', { g: 'fang', amp: 9, w: 1.6, d: 0.05 }]] }, crit: [['bite', { r: 8.5, n: 6, c: ['#ece6e0', '#3a2052', '#fff'] }], ['ring', {}]] });
// 클로로 루실후르: 칼을 휘두르고, 훔친 책장이 날고, 막타는 훔친 능력의 빛알 셋
S('chrollo', { c: ['#c8a0e8', '#22222c', '#f4ecd8'], snd: 'paper', body: 'lean', hit: [['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]],
  hits: [['swing', { g: 'knife', gs: 0.9, r: 10 }], ['page', { n: 2, c: ['#f4ecd8', '#8a5a3a', '#fff'] }], [['orb', { n: 3, gap: 4, r: 2.6, c: ['#e0342c', '#4a8ae8', '#5ac85a'] }], ['page', { n: 2, d: 0.06, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]]],
  aw: { c: ['#e8d8ff', '#14141f', '#f4ecd8'], add: [['page', { n: 1, d: 0.05 }]] }, crit: [['orb', { n: 4, r: 3 }], ['page', { n: 5, c: ['#f4ecd8', '#8a5a3a', '#fff'] }]] });
// 도우마: 금빛 쥘부채로 베고, 얼음 조각, 막타는 얼음 바람과 서리
S('douma', { c: ['#e8c64a', '#3a5a7a', '#fff8e0'], snd: 'ice', body: 'spin', hit: [['frost', { n: 3, c: ['#a8e0f0', '#3a5a7a', '#fff'] }]],
  hits: [['swing', { g: 'sha_fan', gs: 1, r: 10, c: ['#e8c64a', '#8a6a1a', '#fff'] }], ['ice', { c: ['#a8e0f0', '#3a5a7a', '#fff'] }], [['gust', { r: 9, n: 2, c: ['#d8f4ff', '#3a5a7a', '#fff'] }], ['snow', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffe08a', '#2a4a6a', '#ffffff'], add: [['frost', { n: 2 }]] }, crit: [['swing', { g: 'sha_fan', gs: 1.2, r: 12 }], ['frost', { n: 6, sp: 1.3 }]] });
// 팰퍼틴: 손끝의 푸른 번개, 붉은 광선검, 막타는 번개가 세 갈래
S('palpatine', { c: ['#a8c8ff', '#2a3a6a', '#ffffff'], snd: 'zap', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.8, jit: 5 }], ['nick', { a: 25, w: 2.4, glow: 1, c: ['#ff4a4a', '#5a0606', '#fff'] }], [['zap', { w: 2.4, jit: 6, n: 3 }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d8e8ff', '#1a2a5a', '#ffffff'], add: [['zap', { w: 1, jit: 4, d: 0.05 }]] }, crit: [['zap', { w: 3, jit: 7, n: 3 }], ['ring', { n: 2 }]] });
// 벨라트릭스: 휘어 날아가는 분홍 저주알, 단검, 막타는 지그재그 저주와 보랏빛 거품
S('bellatrix', { c: ['#f080c0', '#5a2a4a', '#fff0f8'], snd: 'dark', body: 'spin', hit: [['star', { n: 2, c: ['#f080c0', '#5a2a4a', '#fff'] }]],
  hits: [['orb', { r: 2.8, h: 10 }], ['knife', { c: ['#c9d2e4', '#3a3a48', '#fff'] }], [['zap', { w: 2, jit: 8, c: ['#f080c0', '#5a2a4a', '#fff'] }], ['bubble', { n: 3, d: 0.06, c: ['#b86ae8', '#3a1a5a', '#fff'] }]]],
  aw: { c: ['#ffa8e0', '#3a1030', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 3.6, n: 3, h: 12 }], ['skull', { n: 1, c: ['#f080c0', '#5a2a4a', '#fff'] }]] });
// 레이븐: 검은 새 모양의 혼을 날리고, 검은 기운의 할퀴기, 막타는 검은 기운이 터지며 깃털이 진다
S('raven', { c: ['#7a5ad8', '#1a1030', '#e8e0ff'], snd: 'dark', body: 'float', hit: [['feather', { n: 3, c: ['#2a2a6a', '#0e0a20', '#fff'] }]],
  hits: [['throw', { g: 'bird', gs: 1, h: 4, c: ['#2a2a6a', '#0e0a20', '#9a7aff'] }], ['claw', { n: 3, r: 10, c: ['#7a5ad8', '#1a1030', '#fff'] }], [['blast', { r: 10, c: ['#4a2a8a', '#0e0a20', '#c8b0ff'] }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#9a7aff', '#0e0a20', '#ff4a4a'], add: [['star', { n: 2, c: ['#c8322c', '#2a0a0a', '#fff'] }]] }, crit: [['throw', { g: 'bird', gs: 1.2 }], ['blast', { r: 12 }]] });
// 아우라: 금빛 천칭을 휘두르고, 빈 갑옷 병사의 칼, 막타는 천칭이 떨어지며 연둣빛 혼불
S('aura', { c: ['#e8c64a', '#5a3a6a', '#fff8d8'], snd: 'holy', body: 'still', hit: [['ember', { n: 3, c: ['#a8e0c8', '#2a5a48', '#fff'] }]],
  hits: [['swing', { g: 'sha_scale', gs: 1, r: 10 }], ['stab', { g: 'sword', len: 18, c: ['#8a8a98', '#3a3a48', '#fff'] }], [['smash', { g: 'sha_scale', gs: 1, h: 14 }], ['ember', { n: 4, d: 0.08, c: ['#a8e0c8', '#2a5a48', '#fff'] }]]],
  aw: { c: ['#ffe08a', '#3a2448', '#ffffff'], add: [['ember', { n: 2, c: ['#a8e0c8', '#2a5a48', '#fff'] }]] }, crit: [['smash', { g: 'sha_scale', gs: 1.2, h: 16 }], ['ring', { c: ['#a8e0c8', '#2a5a48', '#fff'] }]] });
// 헬라: 검은 칼을 던지고, 손에서 자란 칼로 베고, 막타는 칼이 땅에서 솟는다
S('hela', { c: ['#7ac88a', '#16141c', '#e8fff0'], snd: 'heavy', body: 'lean', hit: [['shard', { n: 3, c: ['#3a3a48', '#16141c', '#7ac88a'] }]],
  hits: [['throw', { g: 'sword', gs: 1, h: 0, spin: 0, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['slash', { a: -26, w: 3, c: ['#3a3a48', '#16141c', '#a8f0b8'] }], [['spike', { n: 3, g: 'sword', gs: 0.9, c: ['#3a3a48', '#16141c', '#7ac88a'] }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#a8f0b8', '#0e0e14', '#ffffff'], add: [['throw', { g: 'sword', gs: 0.8, d: 0.05, spin: 0 }]] }, crit: [['spike', { n: 5, g: 'sword', gs: 1.1 }], ['shard', { n: 5 }]] });
// 류크: 사과를 던지고, 긴 손톱으로 할퀴고, 막타는 검은 깃털 떼
S('ryuk', { c: ['#e83a3a', '#22222c', '#f2d25c'], snd: 'pop', body: 'float', hit: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]],
  hits: [['throw', { g: 'sha_apple', gs: 1, h: 6, spin: 1 }], ['claw', { n: 3, r: 10, c: ['#5a5a6a', '#14141f', '#fff'] }], [['swarm', { g: 'feather', n: 5, c: ['#22222c', '#0e0e16', '#5a5a6a'] }], ['claw', { n: 2, d: 0.06, c: ['#5a5a6a', '#14141f', '#fff'] }]]],
  aw: { c: ['#ff5a5a', '#14141f', '#f2d25c'], add: [['feather', { n: 2, c: ['#22222c', '#0e0e16', '#fff'] }]] }, crit: [['throw', { g: 'sha_apple', gs: 1.2 }], ['feather', { n: 6, c: ['#22222c', '#0e0e16', '#fff'] }]] });
})();
