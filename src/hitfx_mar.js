// 해병 서른여덟 명의 평타 (징베는 hitfx.js 의 본보기). 한 줄이 한 사람: 1타 · 2타 · 막타.
//   그 사람이 드는 것, 싸우는 버릇, 대표 빛깔을 첫 조각에 담고, 막타에 필살기의 맛을 조금 남긴다. 큰 것(기둥 · 폭발 · 떨어지기)은 막타와 치명타에만.
//   그림만 더한다. 싸움의 셈, 난수, 저장은 건드리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.HITFX || !DS.HITFX.set) return;
var S = DS.HITFX.set, G = DS.HITFX.glyph;
// 없는 물건: 노 · 십수(스모커의 쇠몽둥이) · 뒤집개 · 사메하다 · 줄 달린 작살
G('mar_oar', ['b', 'M-13-.6L1-.6L1 .6L-13 .6Z', 'a', 'M1-1.2L7-2.6Q8.6 0 7 2.6L1 1.2Z', 'c:0.5', 'M2 0L7 0']);
G('mar_jitte', ['b', 'M-12-.8L-6-.8L-6 .8L-12 .8Z', 'a', 'M-6-1L7-.8L7 .8L-6 1Z', 'a:1', 'M-3 0L-3-4L1-4']);
G('mar_spat', ['b', 'M-12-.6L-1-.6L-1 .6L-12 .6Z', 'a', 'M-1-3L6-3.4L6 3.4L-1 3Z', 'b:0.6', 'M1-1.6L5-1.6M1 0L5 0M1 1.6L5 1.6']);
G('mar_same', ['b', 'M-12-1L-5-1L-5 1L-12 1Z', 'c:0.6', 'M-11-1L-10 1M-9-1L-8 1M-7-1L-6 1', 'a', 'M-5-3L5-3.6Q9 0 5 3.6L-5 3Z', 'b:0.5', 'M-3-3L-2-1.6M0-3.2L1-1.8M3-3.4L4-2M-3 3L-2 1.6M0 3.2L1 1.8M3 3.4L4 2']);
G('mar_harp', ['b:0.8', 'M-13 0L3 0', 'a', 'M3-2.6L8 0L3 2.6Z', 'a:0.8', 'M3-2.6L1-4M3 2.6L1 4']);
var W = '#ffffff';

// ── 바다의 옛사람들 ──
// 이순신: 칼로 한 번, 배의 포 한 발, 막타는 넓게 벤 자리에 물보라. 남빛 갑옷
S('yisunsin', { c: ['#cfe0ff', '#1c3566', W], snd: 'heavy', body: 'lean', hit: 'drop', hits: [['cut', { a: -42, len: 26, w: 2.8 }], ['bullet', { muz: 4.5, len: 12 }], [['wide', { r: 13, a: -15 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#e4eeff', '#2f4a9a', '#ffe9a0'], add: [['ring', { n: 2, c: ['#ffe9a0', '#c8962e', W] }]] }, crit: [['bomb', { h: 8 }], ['blast', { r: 9 }]] });      // 판옥선의 포
// 장보고: 바닷길의 장사꾼 장수. 짧은 칼로 찌르고 엽전을 튕기고, 막타는 둥글게 벤다
S('jangbogo', { c: ['#ffd77a', '#7a4a1c', W], snd: 'coin', hit: [['coin', { n: 3 }]], hits: [['nick', { a: -28, r: 9 }], ['coin', { n: 2 }], [['slash', { a: 10, r: 12 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#9a5a1c', W], add: [['ring', { n: 1 }]] }, crit: [['spin', { r: 13 }], ['coin', { n: 5 }]] });
// 왕건: 앞장서 뛰어드는 임금. 올려베고 찌르고, 막타는 물살을 타고 들어간다
S('wanggeon', { c: ['#e8c45a', '#2f5a3a', W], snd: 'blade', body: 'dash', hit: 'spark', hits: [['rise', { r: 11, w: 3.6 }], ['stab', { len: 22 }], [['dash', { n: 2 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#ffe080', '#1f6a4a', W], add: [['ring', { n: 2 }]] }, crit: [['wide', { r: 14 }], ['bubble', { n: 5 }]] });
// 안용복: 노를 휘두르는 뱃사람. 노로 치고, 물을 끼얹고, 막타는 노를 뒤집어 내려친다
S('anyongbok', { c: ['#7ac4f0', '#1c3a66', W], snd: 'wood', strike: 'Fist', hit: 'drop', hits: [['swing', { g: 'mar_oar', gs: 1 }], ['water', { w: 4 }], [['smash', { g: 'mar_oar', gs: 1.05 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#a8e0ff', '#1c4a8a', W], add: [['water', { w: 3, d: 0.05 }]] }, crit: [['pillar', { h: 22, w: 7 }], ['bubble', { n: 6 }]] });
// 검은 수염: 굵은 칼과 권총, 수염의 연기
S('blackbeard', { c: ['#6a6a78', '#16161e', '#ffb04a'], snd: 'gun', hit: [['smoke', { n: 3 }]], hits: [['slash', { a: -30, w: 4.4, r: 11 }], ['bullet', { muz: 4 }], [['bullet', { n: 2, gap: 4 }], ['smoke', { n: 4 }]]],
  aw: { c: ['#7a6a7a', '#16161e', '#ff6a2a'], add: [['ember', { n: 3 }]] }, crit: [['cross', { len: 26, w: 3 }], ['blast', { r: 9 }]] });
// 해솔: 붉은 돛 해적단의 선장. 굽은 칼과 물살
S('haesol', { c: ['#ff7a6a', '#8a1c2a', W], snd: 'water', body: 'lean', hit: 'drop', hits: [['slash', { a: 30, r: 10, w: 3, flip: 1 }], ['water', { w: 3.6, amp: 3 }], [['cross', { len: 24 }], ['bubble', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffa08a', '#a81c2a', '#fff0d8'], add: [['bubble', { n: 3 }]] }, crit: [['wave', { g: 'drop', n: 5, c: ['#8ad8ff', '#1c4a8a', W] }], ['bubble', { n: 6 }]] });

// ── 원피스의 바다 ──
// 후지토라: 눈을 감은 칼잡이. 빠른 칼, 내리긋는 칼, 막타는 하늘에서 돌이 떨어진다
S('nelson', { c: ['#c8a8ff', '#4a2a78', W], snd: 'heavy', body: 'still', hit: 'chip', hits: [['nick', { a: -8, r: 9, w: 2.4 }], ['cut', { a: 82, len: 26, w: 2.2 }], [['drop', { g: 'rock', gs: 0.9, n: 2, gap: 6 }], ['crack', {}]]],
  aw: { c: ['#dcc4ff', '#5a2a9a', W], add: [['ring', { n: 2, c: ['#b08aff', '#3a1c6a', W] }]] }, crit: [['drop', { g: 'rock', gs: 1.1, n: 3 }], ['crack', {}]] });
// 나미: 날씨 막대. 막대로 치고, 날씨 방울을 띄우고, 막타는 번개
S('zhenghe', { c: ['#ffb45a', '#c8601e', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]], hits: [['swing', { g: 'staff', gs: 0.9, r: 10 }], ['orb', { r: 3, h: 4, c: ['#bfe8ff', '#3a7ab8', W] }], [['zap', { jit: 5 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffc87a', '#d8601e', '#fff8d0'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3 }], ['ring', {}]] });
// 스모커: 흰 연기와 쇠몽둥이. 연기 뱀으로 감고, 십수로 친다
S('hook', { c: ['#f0f0f4', '#5a5a68', W], snd: 'wind', hit: [['smoke', { n: 3 }]], hits: [['whip', { amp: 7, w: 3.4 }], ['swing', { g: 'mar_jitte', gs: 1 }], [['bind', { n: 3, w: 1.2 }], ['smash', { g: 'mar_jitte', gs: 1, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#3a3a48', '#d8d8e0'], add: [['smoke', { n: 4 }]] }, crit: [['grip', { r: 10 }], ['smoke', { n: 6 }]] });
// 아오키지: 얼음 주먹과 얼음 칼날
S('sindbad', { c: ['#c8f0ff', '#3a7ab8', W], snd: 'ice', hit: 'frost', hits: [['fist', { c: ['#c8f0ff', '#3a7ab8', W] }], ['ice', { n: 2 }], [['spike', { n: 3, g: 'shard' }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8faff', '#2f5aa8', W], add: [['snow', { n: 3 }]] }, crit: [['spike', { n: 5, g: 'shard', gs: 1.1 }], ['snow', { n: 6 }]] });
// 프랑키: 쇠주먹과 손바닥의 빛
S('popeye', { c: ['#7ad8ff', '#2f5fb8', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['fist', { gs: 1.05, rch: 4 }], ['jab', { c: ['#c9d2e4', '#4a5468', W] }], [['fist', { gs: 1.1 }], ['beam', { w: 4, d: 0.06 }]]],
  aw: { c: ['#a8e8ff', '#1f4aa8', '#fff0a0'], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 6 }], ['blast', { r: 9 }]] });
// 가프: 사랑의 주먹. 짧게 치고, 포탄을 손으로 던지고, 막타는 땅이 갈라지는 주먹
S('nupi', { c: ['#f4e4c8', '#2f4aa0', W], snd: 'boom', strike: 'Fist', hit: 'pow', hits: [['jab', { gs: 0.95 }], ['throw', { g: 'ball', gs: 0.9, h: 7, c: ['#5a5a66', '#22222c', W] }], [['fist', { gs: 1.2 }], ['crack', {}]]],
  aw: { c: ['#fff0d8', '#1f3a90', W], add: [['ring', { n: 1 }]] }, crit: [['fist', { gs: 1.2 }], ['pow', { n: 6 }]] });
// 아카이누: 끓는 돌주먹
S('akainu', { c: ['#ff6a2a', '#8a1c1a', '#ffe08a'], snd: 'fire', strike: 'Fist', hit: [['ember', { n: 4 }]], hits: [['fist', { c: ['#ff6a2a', '#5a1a1a', '#ffe08a'], gs: 1 }], ['fire', { gs: 0.9 }], [['palm', { n: 2, r: 9 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ff8a3a', '#6a0f0f', '#fff0a0'], add: [['flame', { n: 2 }]] }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a3a', '#8a1c1a', '#ffe08a'] }], ['ember', { n: 6 }]] });
// 코비: 손끝 찌르기와 발차기 (몸놀림 여섯 가지의 맛)
S('koby', { c: ['#ffb0c8', '#2f4aa0', W], body: 'dash', strike: 'Fist', hit: 'pow', hits: [['flurry', { n: 3, len: 14, w: 2 }], ['kick', { r: 10 }], [['dash', { n: 2, w: 2 }], ['fist', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#1f3a90', W], add: [['pulse', { n: 1 }]] }, crit: [['fist', { gs: 1.15 }], ['ring', { n: 2 }]] });

// ── 다른 세계의 큰 몸들 ──
// 헐크: 내려찍는 주먹, 밟기
S('hunk', { c: ['#7ac45a', '#2f6a2a', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'chip', hits: [['smash', { g: 'fist', gs: 1.1, h: 12 }], ['fist', { c: ['#7ac45a', '#2f6a2a', W] }], [['stomp', { r: 12 }], ['crack', {}]]],
  aw: { c: ['#9ad86a', '#1f5a1f', W], add: [['chip', { n: 3 }]] }, crit: [['smash', { g: 'fist', gs: 1.2, h: 14 }], ['crack', {}]] });
// 스폰지밥: 뒤집개와 비눗방울
S('ppopa', { c: ['#ffe45c', '#a8801c', W], snd: 'pop', body: 'hop', hit: [['bubble', { n: 3 }]], hits: [['swing', { g: 'mar_spat', gs: 0.95, r: 10 }], ['orb', { r: 3.2, c: ['#d8f4ff', '#5aa8d8', W] }], [['smash', { g: 'mar_spat', gs: 1 }], ['bubble', { n: 5 }]]],
  aw: { c: ['#fff07a', '#c8901c', W], add: [['bubble', { n: 2 }]] }, crit: [['blast', { r: 8, c: ['#d8f4ff', '#5aa8d8', W] }], ['bubble', { n: 7 }]] });
// 네이머: 떠서 창으로 찌른다
S('namor', { c: ['#3ad0b8', '#16405a', W], snd: 'water', body: 'float', hit: 'drop', hits: [['stab', { g: 'spear', len: 22, w: 2.6 }], ['flurry', { n: 3, len: 18 }], [['dash', { n: 2 }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#6ae8d0', '#0f4a6a', W], add: [['bubble', { n: 3 }]] }, crit: [['flurry', { n: 5, len: 20 }], ['bubble', { n: 6 }]] });
// 네이모라: 던지는 물기둥. 물줄기, 짧은 칼, 막타는 솟는 물
S('namora', { c: ['#7ae0e8', '#1a6a7a', W], snd: 'water', body: 'back', hit: [['bubble', { n: 3 }], ['bubble', { n: 2 }]], hits: [['water', { w: 4.6, amp: 5 }], ['nick', { a: 20, r: 9 }], [['throw', { g: 'drop', gs: 1, h: 8 }], ['pillar', { h: 18, w: 6, d: 0.06 }]]],
  aw: { c: ['#a8f0f4', '#0f5a6a', W], add: [['bubble', { n: 2 }]] }, crit: [['throw', { g: 'drop', gs: 1.2, h: 11 }], ['bubble', { n: 6 }]] });
// 벤 그림: 돌 주먹
S('thing', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], snd: 'heavy', strike: 'Fist', hit: [['chip', { n: 4 }]], hits: [['jab', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1 }], ['fist', { c: ['#e8862a', '#7a3a1a', '#ffe0a0'], gs: 1.1 }], [['bash', { g: 'fist', gs: 1.1 }], ['chip', { n: 5 }]]],
  aw: { c: ['#ff9a3a', '#6a2a0f', '#fff0c0'], add: [['crack', {}]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });
// 알폰스: 갑옷 주먹과 땅에서 솟는 연성
S('alphonse', { c: ['#c9d2e4', '#4a5468', W], snd: 'heavy', strike: 'Fist', hit: 'spark', hits: [['bash', { g: 'fist', gs: 0.95, rch: 3 }], ['spike', { n: 2, g: 'thorn', c: ['#b8a888', '#5a4a3a', W] }], [['fist', { gs: 1.1 }], ['spike', { n: 3, g: 'thorn', c: ['#b8a888', '#5a4a3a', W], d: 0.05 }]]],
  aw: { c: ['#e0e6f4', '#3a4458', '#ffd0a0'], add: [['flash', { n: 2, c: ['#9ad8ff', '#2f6ab8', W] }]] }, crit: [['spike', { n: 5, g: 'thorn', gs: 1.1 }], ['chip', { n: 5 }]] });
// 토도: 손뼉 한 번에 자리가 바뀐다. 손뼉의 고리, 주먹, 막타는 검은 불꽃
S('todo', { c: ['#a88ae8', '#2a1c4a', W], snd: 'pop', strike: 'Fist', hit: 'pow', hits: [['pulse', { n: 2, r: 6 }], ['fist', { c: ['#e8b890', '#4a3a6a', W] }], [['fist', { gs: 1.1, c: ['#22222c', '#a82a3a', '#ff6a6a'] }], ['flash', { n: 3, c: ['#22222c', '#d8343c', W] }]]],
  aw: { c: ['#c0a8ff', '#1a0f3a', W], add: [['pulse', { n: 1, d: 0.04 }]] }, crit: [['blast', { r: 9, c: ['#22222c', '#d8343c', W] }], ['flash', { n: 5, c: ['#22222c', '#d8343c', W] }]] });
// 판다: 곰 발바닥, 막타는 고릴라 연타
S('panda', { c: ['#f4f0e8', '#22222c', W], snd: 'roar', strike: 'Fist', body: 'hop', hit: 'pow', hits: [['palm', { g: 'paw', n: 1 }], ['fist', { g: 'paw', gs: 0.9, c: ['#22222c', '#5a5a66', W] }], [['rush', { g: 'paw', n: 4, gs: 0.8 }], ['pow', { n: 3 }]]],
  aw: { c: ['#ffffff', '#16161e', '#ffe0a0'], add: [['ring', { n: 1 }]] }, crit: [['smash', { g: 'paw', gs: 1.15 }], ['crack', {}]] });
// 고길동: 빗자루
S('gildong', { c: ['#d8b070', '#7a4a2c', W], snd: 'wood', strike: 'Fist', hit: [['smoke', { n: 3, c: ['#d8c8a8', '#8a7a5a', W] }]], hits: [['swing', { g: 'broom', gs: 1, a: -10 }], ['swing', { g: 'broom', gs: 1, a: 20, flip: 1 }], [['smash', { g: 'broom', gs: 1.05 }], ['smoke', { n: 4, c: ['#d8c8a8', '#8a7a5a', W] }]]],
  aw: { c: ['#ffe08a', '#8a5a2c', W], add: [['pulse', { n: 1, c: ['#ffe08a', '#8a5a2c', W] }]] }, crit: [['spin', { r: 13 }], ['smoke', { n: 6 }]] });
// 크롱: 꼬리로 치고 입에 문 돌멩이를 뱉는다
S('crong', { c: ['#a8f07a', '#1f5a2a', '#f2e08a'], snd: 'pop', body: 'hop', hit: 'star', hits: [['kick', { r: 9, c: ['#a8f07a', '#1f5a2a', '#f2e08a'] }], ['throw', { g: 'rock', gs: 0.7, h: 6 }], [['stomp', { r: 10 }], ['star', { n: 3 }]]],
  aw: { c: ['#b0f07a', '#2f6a2a', '#fff0a0'], add: [['star', { n: 2 }]] }, crit: [['throw', { g: 'rock', gs: 1, h: 10 }], ['chip', { n: 5 }]] });
// 둘리: 호이! 손끝의 별과 빙하 녹은 물
S('dooly', { c: ['#8fdcff', '#2f6fa8', '#ffe45c'], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe45c', '#c8901c', W] }], 'drop'], hits: [['throw', { g: 'star', gs: 0.8, h: 5, c: ['#ffe45c', '#c8901c', W] }], ['water', { w: 3.6, amp: 4 }], [['orb', { r: 3.4, n: 2, gap: 4 }], ['frost', { n: 3 }]]],
  aw: { c: ['#c0ecff', '#1f5a98', '#fff07a'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'drop', n: 3, gs: 1 }], ['frost', { n: 5 }]] });
// 슈렉: 늪지기의 맨손. 큰 손바닥, 으르렁, 막타는 밟기
S('shrek', { c: ['#c8e05a', '#2a3a0a', W], snd: 'roar', strike: 'Fist', hit: [['leaf', { n: 3, c: ['#8aa83a', '#3a4a1a', W] }]], hits: [['palm', { n: 1, r: 9, c: ['#c8e05a', '#2a3a0a', '#fff8c0'] }], ['pulse', { n: 3, r: 7, c: ['#e8e8a0', '#4a5a1a', W] }], [['stomp', { r: 12 }], ['smoke', { n: 4, c: ['#8a7a4a', '#4a3a1a', W] }]]],
  aw: { c: ['#c0e06a', '#3a4a0f', W], add: [['leaf', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.15 }], ['crack', {}]] });
// 인크레더블: 힘센 아빠. 주먹, 들어 던지기, 막타는 땅 내려치기
S('incredible', { c: ['#e0443c', '#22222c', '#ffe45c'], snd: 'heavy', strike: 'Fist', body: 'pull', hit: 'pow', hits: [['fist', { gs: 1.05, c: ['#e0443c', '#22222c', '#ffe45c'] }], ['throw', { g: 'rock', gs: 1, h: 9 }], [['stomp', { r: 13 }], ['crack', {}]]],
  aw: { c: ['#ff6a4a', '#16161e', '#fff07a'], add: [['pow', { n: 2 }]] }, crit: [['smash', { g: 'fist', gs: 1.2 }], ['crack', {}]] });
// 츄바카: 쇠뇌 총의 빛 화살과 크게 휘두르는 팔
S('chewie', { c: ['#ff7a5a', '#5a3a1c', '#fff0d8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['bullet', { len: 16, w: 3.2, muz: 4, c: ['#ff4a2a', '#7a1a0a', '#fff0d8'] }], ['claw', { n: 2, c: ['#c88a4a', '#5a3a1c', W] }], [['bullet', { n: 2, gap: 5, len: 16, w: 3 }], ['blast', { r: 7 }]]],
  aw: { c: ['#ffa07a', '#6a3a1c', W], add: [['spark', { n: 3 }]] }, crit: [['beam', { w: 5 }], ['blast', { r: 9 }]] });

// ── 새로 온 열 명 (docs/hero100/mar.md) ──
// 키자루: 빛의 발차기와 빛 구슬
S('kizaru', { c: ['#fff6a0', '#a88a2c', W], snd: 'laser', body: 'dash', hit: [['star', { n: 3, c: ['#fff6a0', '#c8a82c', W] }]], hits: [['kick', { r: 10, c: ['#fff6a0', '#a88a2c', W] }], ['beam', { w: 2.6 }], [['orb', { n: 3, gap: 4, r: 2.6 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffffff', '#c8a82c', '#fff6a0'], add: [['cut', { a: -40, len: 28, w: 2, d: 0.05 }]] }, crit: [['drop', { g: 'star', n: 3, gs: 0.9 }], ['star', { n: 6 }]] });
// 센고쿠: 금빛 손바닥의 충격파
S('sengoku', { c: ['#f2c84a', '#8a6a1c', '#fffbe0'], snd: 'holy', strike: 'Fist', body: 'still', hit: 'ring', hits: [['palm', { n: 2, r: 9 }], ['jab', { c: ['#f2c84a', '#8a6a1c', W] }], [['palm', { n: 3, r: 12 }], ['ring', { n: 2 }]]],
  aw: { c: ['#ffe27a', '#a8801c', W], add: [['shard', { n: 3 }]] }, crit: [['pulse', { n: 3, r: 9 }], ['shard', { n: 6 }]] });
// 호시가키 키사메: 사메하다로 휘두르고 내려치고, 막타는 물 상어
S('kisame', { c: ['#8aa0b8', '#1c3a5a', '#d8f6ff'], snd: 'heavy', body: 'pull', hit: 'drop', hits: [['swing', { g: 'mar_same', gs: 1.1, r: 11 }], ['smash', { g: 'mar_same', gs: 1.1 }], [['bite', { r: 9, n: 5, c: ['#5ab4e8', '#1c4a7a', W] }], ['water', { w: 4.4, d: 0.05 }]]],
  aw: { c: ['#a8c4e0', '#16304a', W], add: [['bubble', { n: 3 }]] }, crit: [['bite', { r: 11, n: 6, c: ['#5ab4e8', '#1c4a7a', W] }], ['bubble', { n: 6 }]] });
// 아투마: 이 박힌 뼈 칼을 넓게, 내려찍고, 물살
S('attuma', { c: ['#e8dcc0', '#1a3a4a', '#7ad8e8'], snd: 'heavy', body: 'lean', hit: [['bubble', { n: 2 }], 'chip'], hits: [['wide', { r: 12, w: 4, a: -20 }], ['axe', { r: 11, a: 30 }], [['wide', { r: 13, a: 15, flip: 1 }], ['water', { w: 4, d: 0.05 }]]],
  aw: { c: ['#f4ecd8', '#0f2a3a', '#a8f0ff'], add: [['bubble', { n: 2 }]] }, crit: [['wave', { g: 'drop', n: 5 }], ['bubble', { n: 6 }]] });
// 블랙 만타: 줄 달린 작살과 투구의 붉은 빛
S('blackmanta', { c: ['#ff4a4a', '#22222c', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark', hits: [['whip', { g: 'mar_harp', amp: 3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 2.6 }], [['whip', { g: 'mar_harp', amp: -3, w: 1.4, c: ['#8a8a9a', '#22222c', W] }], ['eyebeam', { w: 3.4, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#16161e', W], add: [['ring', { n: 1 }]] }, crit: [['eyebeam', { w: 5 }], ['blast', { r: 8 }]] });
// 후크 선장: 쇠갈고리, 권총, 막타는 갈고리와 보랏빛 화약 연기
S('captainhook', { c: ['#d8404a', '#5a1a2a', '#e0c8ff'], snd: 'blade', hit: 'slit', hits: [['swing', { g: 'hook', gs: 1, r: 10, c: ['#c9d2e4', '#5a1a2a', W] }], ['bullet', { muz: 3.5, c: ['#e0c8ff', '#7a4aa8', W] }], [['claw', { n: 1, r: 11, w: 3 }], ['smoke', { n: 4, c: ['#c8a8ff', '#5a3a8a', W] }]]],
  aw: { c: ['#ff5a5a', '#4a0f1a', '#fff0a0'], add: [['spark', { n: 2 }]] }, crit: [['bomb', { h: 9 }], ['blast', { r: 9, c: ['#c8a8ff', '#5a3a8a', W] }]] });
// 아스이 츠유: 개구리 혀
S('tsuyu', { c: ['#ff8aa8', '#2a5a3a', W], snd: 'whip', body: 'hop', hit: 'drop', hits: [['whip', { amp: 5, w: 2.6 }], ['front', { c: ['#4a9a5a', '#2a5a3a', W] }], [['whip', { amp: -6, w: 3 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffa8c0', '#1f4a2a', '#d8f6ff'], add: [['bubble', { n: 2 }]] }, crit: [['whip', { amp: 8, w: 3.4 }], ['leaf', { n: 4, c: ['#7ac45a', '#2a5a3a', W] }]] });
// 라이너 브라운: 어깨로 밀고, 주먹, 막타는 하얀 갑옷 어깨
S('reiner', { c: ['#f2e8c8', '#8a6a4a', W], snd: 'heavy', strike: 'Fist', body: 'dash', hit: [['chip', { n: 3 }]], hits: [['bash', { g: 'shield', gs: 0.9, rch: 4, c: ['#e8dcc0', '#8a7a5a', W] }], ['fist', { c: ['#f2d6b0', '#8a6a4a', W] }], [['bash', { g: 'shield', gs: 1.1, c: ['#e8dcc0', '#8a7a5a', W] }], ['crack', {}]]],
  aw: { c: ['#ffffff', '#6a5a3a', '#f2e8c8'], add: [['smoke', { n: 2, c: ['#f4f0e8', '#a89a7a', W] }]] }, crit: [['bash', { g: 'shield', gs: 1.2 }], ['crack', {}]] });
// 콜로서스: 강철 주먹, 막타는 동료를 공처럼 던진다
S('colossus', { c: ['#d8e0ec', '#5a6474', '#c8102e'], snd: 'coin', strike: 'Fist', hit: 'spark', hits: [['fist', { gs: 1.1, c: ['#d8e0ec', '#5a6474', W] }], ['smash', { g: 'fist', gs: 1, c: ['#d8e0ec', '#5a6474', W] }], [['throw', { g: 'ball', gs: 1, h: 10, c: ['#c8102e', '#f2c84a', W] }], ['pow', { n: 3 }]]],
  aw: { c: ['#f0f4fa', '#4a5464', '#c8102e'], add: [['shard', { n: 2 }]] }, crit: [['fist', { gs: 1.2 }], ['crack', {}]] });
// 해그리드: 분홍 우산과 분홍 불티
S('hagrid', { c: ['#f08ab8', '#6a4a2c', '#ffe0f0'], snd: 'wood', strike: 'Fist', body: 'lean', hit: [['star', { n: 3, c: ['#ffb0d8', '#c8608a', W] }]], hits: [['swing', { g: 'umbrella', gs: 1.05, r: 11 }], ['orb', { r: 2.8, c: ['#ffb0d8', '#c8608a', W] }], [['smash', { g: 'umbrella', gs: 1.1 }], ['star', { n: 4 }]]],
  aw: { c: ['#ffa8d0', '#5a3a1c', W], add: [['coin', { n: 2 }]] }, crit: [['fist', { gs: 1.2, c: ['#e8b090', '#6a4a2c', W] }], ['coin', { n: 5 }]] });
})();
