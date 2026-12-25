// 법사 39명의 평타 (엘사는 본보기라 src/hitfx.js 에 있다). 틀과 쓰는 법은 docs/hero100/HITFX.md.
//   마법알 하나로 뭉뚱그리지 않는다: 첫 조각에 그 사람의 마법(글자 종이, 바람, 물, 바위, 사과, 부적, 별, 쇠, 칼, 불, 얼음, 카드 …)을 담는다.
//   1타와 2타는 가볍게, 막타는 도구를 바꿔 조금 무겁게. 큰 것(기둥, 폭발, 떨어지는 것)은 막타와 치명타에만 둔다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;
// 없는 그림 셋: 뉴턴의 사과, 자타나의 실크해트, 지라이야의 두꺼비
HF.glyph('mag_apple', ['a', 'M0-4C3-6 6-3 5 1C4 5 1 6 0 5C-1 6-4 5-5 1C-6-3-3-6 0-4Z', 'b:1.2', 'M0-4L1-7', '#5ac85a', 'M1-6C3-8 5-7 5-6C3-5 2-5 1-6Z']);
HF.glyph('mag_hat', ['a', 'M-6 3L6 3L6 4.6L-6 4.6Z', 'a', 'M-4 3L-4-5L4-5L4 3Z', 'b', 'M-4 1L4 1L4 2.4L-4 2.4Z']);
HF.glyph('mag_toad', ['a', 'M-6 2C-6-3-3-5 0-5C3-5 6-3 6 2C6 4 3 5 0 5C-3 5-6 4-6 2Z', '#ffe45c', 'M-5.6-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', '#ffe45c', 'M2.4-4a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0Z', 'b:0.8', 'M-3 2L3 2']);

// ── 앞선 법사들 ──
S('sejong', { c: ['#ffe08a', '#8a4a2a', '#ffffff'], snd: 'paper', body: 'still', hit: [['page', { n: 2 }], 'star'],
  hits: [['page', { n: 2 }], ['pulse', { n: 2, r: 9, w: 2.4 }], [['throw', { g: 'book', gs: 0.9, h: 8 }], ['page', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#c8322c', '#ffffff'], add: [['star', { n: 3 }]] }, crit: [['ring', { n: 2 }], ['star', { n: 5 }]] });      // 스물여덟 글자가 적힌 종이(글자는 그리지 않는다)와 책
S('zhugeliang', { c: ['#ffcf6a', '#c8402a', '#ffffff'], snd: 'wind', body: 'back', hit: ['feather', 'ember'],
  hits: [['gust', { r: 7 }], ['throw', { g: 'feather', gs: 1, h: 6 }], [['gust', { n: 2, r: 9 }], ['fire', { d: 0.05 }]]],
  aw: { c: ['#ffe08a', '#e8501a', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['fire', { gs: 1.2 }], ['ember', { n: 6 }]] });      // 깃털 부채의 동남풍, 막타에 바람이 불을 싣는다
S('merlin', { c: ['#c88aff', '#4a2a98', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['orb', { c: ['#7ab8ff', '#2a4ab8', '#ffffff'] }], ['orb', { c: ['#ff6a6a', '#a82a2a', '#ffffff'], h: -4 }], [['orb', { r: 4.6 }], ['blast', { r: 9, d: 0.06 }]]],
  aw: { c: ['#e0c0ff', '#2a2aa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['grip', { r: 10 }], 'ring'] });      // 푸른 구슬, 붉은 구슬, 둘을 합친 보랏빛
S('euljimundeok', { c: ['#8ad8ff', '#1f5a8a', '#ffffff'], snd: 'water', body: 'pull', hit: 'drop',
  hits: [['water', { w: 4 }], ['pulse', { n: 2, r: 7, c: ['#bfe8ff', '#1f5a8a', '#ffffff'] }], [['spike', { g: 'drop', n: 3 }], ['drop', { n: 6, d: 0.05 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], ['bubble', { n: 5 }]] });      // 끌어들였다가 물을 터뜨린다
S('jeongyakyong', { c: ['#d8c09a', '#6a4a2a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 8 }], ['chain', { g: 'ball', gs: 0.8 }], [['drop', { g: 'rock', gs: 1.1 }], ['crack', {}]]],
  aw: { c: ['#f0d8a8', '#4a3a2a', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 도르래로 든 바위
S('newton', { c: ['#e84a3a', '#6a2a1a', '#ffffff'], snd: 'pop', body: 'still', hit: 'pow',
  hits: [['drop', { g: 'mag_apple', h: 22, gs: 0.9 }], ['throw', { g: 'mag_apple', gs: 0.9, h: 10 }], [['grip', { r: 10, c: ['#ffd27a', '#8a5a2a', '#ffffff'] }], ['drop', { g: 'mag_apple', gs: 1.1, d: 0.06 }]]],
  aw: { add: [['star', { n: 3 }]] }, crit: [['ring', { n: 3 }], ['star', { n: 4 }]] });      // 떨어지는 사과, 막타는 한가운데로 끌어당겼다가 큰 사과
S('yoda', { c: ['#b8f08a', '#3a7a2a', '#ffffff'], snd: 'mind', body: 'hop', hit: 'pow',
  hits: [['grip', { r: 8 }], ['palm', { n: 2 }], [['throw', { g: 'rock', gs: 0.9, h: 12 }], ['pulse', { n: 2, d: 0.05 }]]],
  aw: { add: [['cut', { a: -30, len: 22, w: 2, c: ['#8aff6a', '#2a8a2a', '#ffffff'], d: 0.04 }]] }, crit: [['palm', { n: 3, r: 10 }], 'ring'] });      // 포스로 잡고 밀고 던진다. 각성하면 풀빛 칼이 한 줄
S('jeonwoochi', { c: ['#fff2a0', '#c8322c', '#ffffff'], snd: 'paper', body: 'float', hit: 'smoke',
  hits: [['charm', {}], ['charm', { n: 3, gap: 5 }], [['blast', { r: 9 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#ffffff', '#3a6ab8', '#fff2a0'], add: [['smoke', { n: 2 }]] }, crit: [['charm', { n: 4 }], ['smoke', { n: 6 }]] });      // 부적 비, 막타에 부적이 터진다
S('curie', { c: ['#a8ff8a', '#2a7a4a', '#ffffff'], snd: 'pop', body: 'back', hit: 'bubble',
  hits: [['throw', { g: 'potion', gs: 0.9, h: 10 }], ['orb', { r: 2.6, n: 2, gap: 4 }], [['blast', { r: 10 }], ['smoke', { c: '#a8ff8a', n: 4 }]]],
  aw: { c: ['#d0ffb0', '#1a6a5a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3 }], ['shard', { n: 5 }]] });      // 빛나는 돌의 병과 푸른 빛
S('gandalf', { c: ['#e8e8f8', '#5a5a78', '#ffffff'], snd: 'holy', body: 'lean', hit: 'shard',
  hits: [['swing', { g: 'staff', gs: 1 }], ['beam', { w: 3 }], [['smash', { g: 'staff' }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#8a8ab8', '#fff8d0'], add: [['ring', { n: 1 }]] }, crit: [['pillar', { h: 24, w: 7 }], 'shard'] });      // 지팡이로 치고 흰빛을 쏘고 땅을 내리친다
S('byeol', { c: ['#9ae0ff', '#3e5ed4', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['throw', { g: 'star', gs: 0.9, h: 10 }], ['throw', { g: 'star', n: 2, gap: 5, h: 6 }], [['drop', { g: 'star', n: 2, gap: 7 }], ['star', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#464de1', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'star', n: 3, gap: 5 }], 'ring'] });      // 별을 던지고, 막타에 별 둘이 떨어진다
S('youngu', { c: ['#8ac8ff', '#27447a', '#ffffff'], snd: 'water', body: 'still', hit: 'bubble',
  hits: [['throw', { g: 'fish', gs: 1, h: 12 }], ['wave', { g: 'drop', n: 4 }], [['pillar', { h: 20, w: 8 }], ['drop', { n: 6 }]]],
  aw: { add: [['bubble', { n: 3 }]] }, crit: [['swarm', { g: 'fish', n: 4 }], 'bubble'] });      // 좋은 생각이 나면 고래가 솟는다
S('toru', { c: ['#ffb03a', '#a8401a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ember',
  hits: [['pulse', { n: 2, r: 7 }], ['beam', { w: 2.5 }], [['disc', { g: 'hoop', gs: 1 }], ['ember', { n: 5 }]]],
  aw: { c: ['#ffd27a', '#2f4fa8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], 'ember'] });      // 손가락으로 그린 불꽃 고리
S('reed', { c: ['#5a8ae8', '#1c3566', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'lean', hit: 'pow',
  hits: [['whip', { g: 'fist', gs: 0.8, amp: 4 }], ['whip', { g: 'palm', gs: 0.8, amp: -5 }], [['bind', { n: 3, w: 1.6 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#8ab0ff', '#1c3566', '#ffffff'], s: 1.1 }, crit: [['grip', { r: 10 }], 'pow'] });      // 늘어나는 팔: 주먹, 손바닥, 휘감기
S('magneto', { c: ['#c9d2e4', '#a8322c', '#ffffff'], snd: 'coin', body: 'float', hit: 'gear',
  hits: [['throw', { g: 'gear', gs: 0.9, spin: 1, h: 6 }], ['coin', { n: 3, gap: 4 }], [['grip', { r: 10, c: ['#e0b0ff', '#5a2a6a', '#ffffff'] }], ['spike', { g: 'shard', n: 3 }]]],
  aw: { c: ['#e8eef8', '#7a2a8a', '#ffffff'], add: [['gear', { n: 2 }]] }, crit: [['blast', { r: 10 }], 'gear'] });      // 쇠붙이를 띄워 던지고, 막타에 쇠 조각이 솟는다
S('sentry', { c: ['#ffe07a', '#c88a1a', '#ffffff'], snd: 'holy', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['fist', { gs: 1 }], ['beam', { w: 3, c: ['#fff0b0', '#c88a1a', '#ffffff'] }], [['fist', { gs: 1.2, rch: 6 }], ['blast', { r: 10, d: 0.05 }]]],
  aw: { c: ['#fff6c0', '#e8a01a', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['pillar', { h: 24 }], 'shard'] });      // 금빛 주먹
S('frieren', { c: ['#f4f8ff', '#6a7ab8', '#ffffff'], snd: 'laser', body: 'still', hit: ['shard', ['petal', { n: 2 }]],
  hits: [['beam', { w: 2.4 }], ['beam', { n: 2, gap: 5, w: 2 }], [['beam', { w: 5 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#c8a03a', '#fff8d0'], add: [['petal', { n: 3 }]] }, crit: [['beam', { w: 6, n: 3, gap: 4 }], 'shard'] });      // 이제는 누구나 쓰는 졸트라크, 꽃밭의 꽃잎 하나
S('law', { c: ['#8ad8ff', '#2a5a9a', '#ffffff'], snd: 'blade', body: 'low', hit: 'cube',
  hits: [['cut', { a: -10, len: 28, w: 1.6 }], ['cross', { len: 22, w: 1.4 }], [['pulse', { n: 1, r: 12 }], ['cube', { n: 5 }]]],
  aw: { c: ['#bfe8ff', '#c8a01a', '#ffffff'], add: [['cube', { n: 2 }]] }, crit: [['spin', { r: 13, w: 1.6 }], ['cube', { n: 6 }]] });      // 푸른 막 안에서 썰고, 네모 조각으로 뒤섞는다
S('shoto', { c: ['#ff8a5a', '#2f4fa8', '#ffffff'], snd: 'fire', body: 'still', hit: ['frost', 'ember'],
  hits: [['fire', {}], ['ice', { c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], [['spike', { g: 'shard', n: 3, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], ['fire', { d: 0.05 }]]],
  aw: { add: [['flame', { n: 2 }]] }, crit: [['wave', { g: 'shard', n: 5, c: ['#bdeeff', '#2f4fa8', '#ffffff'] }], 'flame'] });      // 왼손은 불, 오른손은 얼음, 막타는 얼음 위에 불
S('megumi', { c: ['#6a7aaa', '#14141f', '#c8d8ff'], snd: 'dark', body: 'low', hit: 'smoke',
  hits: [['bite', { r: 8 }], ['swarm', { g: 'bird', n: 3 }], [['bite', { r: 10 }], ['smoke', { n: 5 }]]],
  aw: { c: ['#8a9aca', '#0a0a14', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['grip', { r: 10 }], 'smoke'] });      // 그림자 개가 물고, 새가 쪼고, 다시 문다
S('jogo', { c: ['#ff7a2a', '#3a2a2a', '#ffd04a'], snd: 'boom', body: 'lean', hit: 'ember',
  hits: [['blast', { r: 8 }], ['fire', { gs: 1 }], [['spike', { g: 'flame', n: 3 }], ['ember', { n: 6 }]]],
  aw: { c: ['#ffa04a', '#2a1a1a', '#ffe07a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], ['flame', { n: 5 }]] });      // 머리의 화산: 터지고, 던지고, 땅에서 불이 솟는다
S('rukia', { c: ['#e8f8ff', '#5a8ac8', '#ffffff'], snd: 'ice', body: 'low', hit: 'snow',
  hits: [['slash', { a: -20, w: 2 }], ['nick', { a: 20 }], [['pulse', { n: 1, r: 10 }], ['pillar', { h: 20, w: 7 }]]],
  aw: { c: ['#ffffff', '#7a9ae8', '#e8f8ff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 4 }], 'snow'] });      // 흰 칼로 베고, 막타는 둥근 달을 그려 얼린다
S('jongin', { c: ['#ff8a3a', '#c8322c', '#ffffff'], snd: 'fire', body: 'back', hit: 'flame',
  hits: [['spear', {}], ['fire', { gs: 0.9 }], [['spear', { gs: 1.1 }], ['blast', { r: 9, d: 0.05 }]]],
  aw: { c: ['#ffb05a', '#a8221a', '#fff0b0'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 22 }], 'ember'] });      // 불로 빚은 창
S('rai', { c: ['#ff4a5a', '#5a0a1a', '#ffffff'], snd: 'dark', body: 'still', hit: 'slit',
  hits: [['whip', { amp: 6, w: 2 }], ['claw', { n: 3, w: 1.6 }], [['grip', { r: 10 }], ['spike', { g: 'thorn', n: 3 }]]],
  aw: { c: ['#ff6a7a', '#3a0010', '#ffe0e8'], add: [['slit', {}]] }, crit: [['pulse', { n: 3 }], 'slit'] });      // 붉은 기운의 채찍과 손톱, 막타는 땅에서 붉은 가시
S('gangrim', { c: ['#ff5a4a', '#22222c', '#ffffff'], snd: 'whip', body: 'lean', hit: 'slit',
  hits: [['bind', { n: 2, w: 1.4 }], ['cut', { a: -40, len: 26 }], [['bind', { n: 4, w: 1.2 }], ['cut', { a: 30, d: 0.05 }]]],
  aw: { add: [['ring', { n: 1, c: ['#ff8a7a', '#22222c', '#ffffff'] }]] }, crit: [['cross', {}], 'ring'] });      // 저승 차사의 붉은 밧줄과 칼
S('harry', { c: ['#ff6a5a', '#7a1c20', '#ffffff'], snd: 'zap', body: 'back', hit: 'spark',
  hits: [['zap', { w: 1.6 }], ['beam', { w: 2 }], [['zap', { n: 2 }], ['star', { n: 3 }]]],
  aw: { c: ['#d8f6ff', '#5a7ab8', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 4, c: ['#d8f6ff', '#5a7ab8', '#ffffff'] }], 'ring'] });      // 지팡이 끝의 붉은 빛, 각성하면 은빛
S('hermione', { c: ['#c8a8ff', '#5a3a8a', '#ffffff'], snd: 'paper', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', gs: 0.9, h: 14 }], ['zap', { w: 1.2 }], [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['chip', { n: 4 }]]],
  aw: { c: ['#e0c8ff', '#8a2a2a', '#ffffff'], add: [['page', { n: 2 }]] }, crit: [['bind', { n: 3 }], 'star'] });      // 깃털을 띄우고, 막타에 띄운 돌을 떨어뜨린다. 치명타는 몸을 굳히는 주문
S('dumbledore', { c: ['#ffb03a', '#c8322c', '#ffffff'], snd: 'fire', body: 'still', hit: 'ember',
  hits: [['throw', { g: 'bird', gs: 1, h: 10 }], ['fire', {}], [['swarm', { g: 'bird', n: 2 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd06a', '#7a5ad8', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['ring', { n: 2 }], ['feather', { n: 4 }]] });      // 불새와 불

// ── 새로 온 열 명 (docs/hero100/mag.md) ──
S('wanda', { c: ['#ff4a6a', '#7a1a2a', '#ffffff'], snd: 'mind', body: 'float', hit: 'shard',
  hits: [['thread', { n: 3, fan: 12 }], ['grip', { r: 9 }], [['blast', { r: 10 }], ['chip', { n: 4 }]]],
  aw: { c: ['#ff2a4a', '#4a0a1a', '#ffd0d8'], add: [['chip', { n: 2 }]] }, crit: [['drop', { g: 'rock', n: 2, gap: 6 }], 'chip'] });      // 붉은 실, 조이기, 떠오른 돌이 터진다
S('jeangrey', { c: ['#ff8ad0', '#7a2a5a', '#ffffff'], snd: 'mind', body: 'float', hit: 'ring',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.9, h: 14 }], [['fire', { c: ['#ff9a3a', '#c8401a', '#ffe45c'] }], ['feather', { n: 3, c: ['#ffb03a', '#c8401a', '#fff'] }]]],
  aw: { c: ['#ffb03a', '#c8401a', '#ffe45c'], add: [['feather', { n: 2, c: ['#ffb03a', '#c8401a', '#fff'] }]] }, crit: [['grip', { r: 11 }], ['flame', { n: 4 }]] });      // 마음의 힘으로 쥐고 던진다. 막타는 불새의 불
S('endeavor', { c: ['#ff6a1a', '#a8321a', '#ffd04a'], snd: 'fire', strike: 'Fist', body: 'dash', hit: 'flame',
  hits: [['fist', { gs: 1 }], ['fire', { gs: 1 }], [['dash', { n: 2, w: 3 }], ['flame', { n: 5 }]]],
  aw: { c: ['#fff0d0', '#c8501a', '#ffb03a'], add: [['ember', { n: 3 }]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불주먹, 불덩이, 막타는 몸째 불줄
S('zatanna', { c: ['#c8a0ff', '#4a2a7a', '#ffffff'], snd: 'paper', body: 'still', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['bind', { n: 2, w: 1.4, c: ['#c8a05a', '#5a3a1a', '#ffffff'] }], [['throw', { g: 'mag_hat', gs: 1, h: 10, c: ['#22222c', '#c8322c', '#ffffff'] }], ['feather', { n: 3, c: ['#ffffff', '#8a8aa0', '#ffffff'] }]]],
  aw: { c: ['#e0c8ff', '#9a5ae8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['card', { n: 4, gap: 3 }], 'star'] });      // 카드, 밧줄, 막타는 모자에서 비둘기 깃털
S('saruman', { c: ['#b89aff', '#3a2a6a', '#ffffff'], snd: 'mind', body: 'still', hit: 'ring',
  hits: [['pulse', { n: 3, r: 7 }], ['zap', { w: 1.4 }], [['swing', { g: 'staff', gs: 1, c: ['#5a5a68', '#22222c', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#ff7a3a', '#a8221a', '#ffe07a'] }]]],
  aw: { c: ['#e0d0ff', '#7a5ad8', '#ffffff'], add: [['flame', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['flame', { n: 4 }]] });      // 목소리의 물결, 번개, 막타는 쇠 지팡이와 땅 밑의 불
S('mcgonagall', { c: ['#c8c8d4', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['swing', { g: 'sword', gs: 0.9 }], ['bash', { g: 'shield', gs: 0.9 }], [['smash', { g: 'mace', gs: 1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#e0e0e8', '#a8282c', '#ffffff'], add: [['chip', { n: 2 }]] }, crit: [['smash', { g: 'mace', gs: 1.2 }], 'crack'] });      // 돌 기사의 칼, 방패, 철퇴
S('denken', { c: ['#9ad0e8', '#2a5a6a', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { n: 2, r: 7 }], ['fist', { gs: 0.9, c: ['#e4ccb4', '#8a6a4a', '#ffffff'] }], [['spin', { r: 12, w: 2 }], ['leaf', { n: 4 }]]],
  aw: { add: [['fist', { gs: 0.8, c: ['#e4ccb4', '#8a6a4a', '#ffffff'], d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }], 'pow'] });      // 돌개바람, 마력이 없으면 주먹, 막타는 회오리
S('mera', { c: ['#4ac8e8', '#145a66', '#ffffff'], snd: 'water', body: 'float', hit: 'drop',
  hits: [['throw', { g: 'shard', gs: 1, h: 8 }], ['water', { w: 4 }], [['spike', { g: 'shard', n: 3 }], ['drop', { n: 6 }]]],
  aw: { c: ['#8ae0ff', '#0a4a5a', '#ffffff'], add: [['drop', { n: 3 }]] }, crit: [['pillar', { h: 22, w: 8 }], 'drop'] });      // 모서리 진 굳은 물
S('yamamoto', { c: ['#ff6a1a', '#3a1a1a', '#ffd04a'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 3 }], ['flame', { n: 6 }]]],
  aw: { c: ['#3a2a2a', '#ff6a1a', '#ffd04a'], add: [['crack', {}]] }, crit: [['pillar', { h: 24, w: 9 }], 'ember'] });      // 불붙은 칼, 막타는 둘레를 감는 불. 각성하면 칼이 검게 그을린다
S('jiraiya', { c: ['#c8702a', '#5a2a1a', '#ffffff'], snd: 'boom', body: 'lean', hit: 'smoke',
  hits: [['throw', { g: 'mag_toad', gs: 1, h: 14 }], ['spike', { g: 'thorn', n: 3, c: ['#f4f4f8', '#8a8aa0', '#ffffff'] }], [['orb', { r: 5, c: ['#7ac8ff', '#2a6ad8', '#ffffff'] }], ['blast', { r: 9, d: 0.05, c: ['#bfe8ff', '#2a6ad8', '#ffffff'] }]]],
  aw: { add: [['ring', { n: 1, c: ['#ffb03a', '#c8702a', '#ffffff'] }]] }, crit: [['drop', { g: 'mag_toad', gs: 1.2, h: 30 }], 'smoke'] });      // 두꺼비, 흰 머리카락 바늘, 막타는 푸른 소용돌이 공
})();
