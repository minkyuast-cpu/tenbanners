// 기병 서른아홉 명의 평타. 틀은 hitfx.js, 쓰는 법은 docs/hero100/HITFX.md. 젠이츠는 본보기라 hitfx.js 에 있다.
//   한 사람의 첫 조각에 그 사람이 드는 것과 대표 빛깔을 담고, 1타 · 2타는 가볍게, 막타는 조금 무겁게 결을 바꾼다.
//   큰 것(폭발 · 기둥 · 떨어지는 것)은 막타나 치명타에만. 피해 · 난수 · 엔진은 건드리지 않는다: 그림과 얇은 소리만.
(function () {
'use strict';
var HF = DS.HITFX; if (!HF || !HF.set) return;
var S = HF.set;
// 없는 물건 둘: 칼 드로고의 초승달 칼(아라크), 기영이의 검정 고무신
HF.glyph('cav_arakh', ['b:1.2', 'M-11 0L-4 0', 'a', 'M-4-.8Q2-1.6 4.6-5.6Q6.6-1 3.6 2.6Q.6 1.4-4 .8Z', 'c:0.5', 'M-2.6-.2Q2-1 4.2-4.4']);
HF.glyph('cav_shoe', ['a', 'M-6-1.6Q-6-3.4-3.6-3.4L1-3.4Q2.6-1.4 5.4-1Q6.6 0 5.8 2L-5.4 2Q-6.4 1-6-1.6Z', 'c:0.6', 'M-5 1.2L5.2 1.2']);

// ── 옛 장수와 임금 ──
S('gwanggaeto', { c: ['#ffd86a', '#a8582a', '#fffbe8'], snd: 'heavy', body: 'lean', hit: [['chip', { n: 3 }]],
  hits: [['wide', { r: 12, w: 4, a: -15 }], ['stab', { g: 'spear', len: 22 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8402f', '#ffffff'], add: [['ring', { n: 2, d: 0.05 }]] }, crit: [['ring', { n: 2, sp: 1.3 }], ['chip', { n: 6 }]] });      // 넓게 쓸고, 찌르고, 말발굽으로 땅을 넓힌다
S('napoleon', { c: ['#ffcf7a', '#2f4a8a', '#ffffff'], snd: 'gun', body: 'back', hit: 'smoke',
  hits: [['bullet', { w: 2.4, muz: 7.5, len: 15 }], ['cut', { a: -24, len: 22, c: ['#e8ecf4', '#2f4a8a', '#fff'] }], [['bomb', { h: 10 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffe8a0', '#1f2f6a', '#ffffff'], add: [['smoke', { n: 3, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 총, 군도, 막타는 작은 포탄
S('alexander', { c: ['#f2e2a8', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 24, w: 3.4 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 28, w: 3.6 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#fff2b8', '#a8202a', '#ffffff'], add: [['cut', { a: -45, len: 24, d: 0.06 }]] }, crit: [['cut', { a: -45, len: 30, w: 3.4 }], 'crack'] });      // 창끝으로 파고들고, 치명타는 매듭을 베는 한 줄
S('gwakjaeu', { c: ['#ff6a5a', '#8a1c1c', '#fff0e8'], snd: 'blade', body: 'low', hit: [['slit', {}], ['smoke', { n: 2, c: ['#ff9a8a', '#a8302a', '#fff'] }]],
  hits: [['slash', { a: -10, r: 10 }], ['nick', { a: 30, flip: 1 }], [['spin', { r: 13, n: 2 }], ['smoke', { n: 3, c: ['#ff9a8a', '#a8302a', '#fff'], d: 0.06 }]]],
  aw: { c: ['#ff8a6a', '#6a0c14', '#ffffff'], add: [['nick', { a: -40, d: 0.07 }]] }, crit: [['cross', { len: 26 }], 'ring'] });      // 붉은 옷자락이 돌면서 벤다
S('lubu', { c: ['#ff7a3a', '#7a1414', '#ffe8c0'], snd: 'heavy', body: 'pull', hit: [['spark', { n: 4 }]],
  hits: [['axe', { g: 'halberd', r: 13 }], ['stab', { g: 'halberd', len: 24 }], [['wide', { r: 14, w: 4.4 }], ['crack', { d: 0.04 }]]],
  aw: { c: ['#ffa04a', '#5a0a0a', '#ffffff'], s: 1.1 }, crit: [['smash', { g: 'halberd', gs: 1.15 }], 'ring'] });      // 방천화극: 휘두르고, 찌르고, 가장 넓게
S('gangkamchan', { c: ['#8fd8ff', '#1f5a9a', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['cut', { a: -30, len: 24, c: ['#e0f0ff', '#1f5a9a', '#fff'] }], ['water', { w: 4 }], [['wave', { g: 'drop', n: 5 }], ['drop', { n: 5, d: 0.08 }]]],
  aw: { add: [['ring', { n: 2, c: ['#bfe8ff', '#1f5a9a', '#fff'] }]] }, crit: [['pillar', { h: 24, w: 8 }], ['drop', { n: 8, sp: 1.3 }]] });      // 칼 한 줄, 물길, 막타는 땅을 타고 쓸려 가는 물
S('ondal', { c: ['#d8c08a', '#5a4a2a', '#fffbe8'], snd: 'wood', hit: [['chip', { n: 3 }]],
  hits: [['swing', { g: 'club', r: 11 }], ['stab', { g: 'spear', len: 20, c: ['#e8dcc0', '#5a4a2a', '#fff'] }], [['smash', { g: 'club' }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ffe0a0', '#6a3a1a', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['smash', { g: 'rock', gs: 1.1 }], ['chip', { n: 6 }]] });      // 산에서 쓰던 몽둥이로 서툴지만 세게
S('mulan', { c: ['#ff9a5a', '#3a5aa8', '#ffffff'], snd: 'blade', hit: [['snow', { n: 3 }]],
  hits: [['nick', { a: -15, c: ['#e8ecf4', '#3a5aa8', '#fff'] }], ['arrow', { c: ['#ffb05a', '#c84a1a', '#fff'] }], [['cut', { a: 20, len: 26 }], ['snow', { n: 5, d: 0.08 }]]],
  aw: { c: ['#ffc07a', '#2a3a8a', '#ffffff'], add: [['snow', { n: 3, d: 0.05 }]] }, crit: [['drop', { g: 'snow', n: 4, gs: 1 }], ['snow', { n: 7, sp: 1.3 }]] });      // 칼, 불화살, 막타에 눈이 흩날린다
S('dalma', { c: ['#d8e8ff', '#3a5aa8', '#ffffff'], snd: 'wind', hit: [['shard', { n: 3 }]],
  hits: [['slash', { a: -30, r: 11, g: 'moon' }], ['stab', { g: 'spear', len: 22, c: ['#e8f0ff', '#3a5aa8', '#fff'] }], [['rise', { r: 12 }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff6c8', '#4a5ac8', '#ffffff'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['wide', { r: 14, g: 'moon' }], ['shard', { n: 6 }]] });      // 반달 꼴 베기, 달빛 창

// ── 만화와 이야기의 기수들 ──
S('hannibal', { c: ['#bfe6ff', '#3a5ab8', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['claw', { n: 3, a: 15 }], ['zap', { n: 1, jit: 4 }], [['dash', { n: 2 }], ['claw', { n: 3, a: -15, flip: 1, d: 0.05 }]]],
  aw: { c: ['#e0f4ff', '#6a8af0', '#ffffff'], add: [['zap', { n: 1, d: 0.04 }]] }, crit: [['zap', { n: 3, jit: 6 }], ['flash', { n: 5 }]] });      // 손톱처럼 세운 손과 파란 번개
S('donquixote', { c: ['#ffe86a', '#4a3a1a', '#ffffff'], snd: 'heavy', body: 'lean', hit: 'slit',
  hits: [['wide', { r: 13, w: 4.6, a: 10 }], ['smash', { g: 'bigsword' }], [['slash', { r: 14, w: 5, a: -25 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#2a1a0a', '#ffffff'], s: 1.12 }, crit: [['wide', { r: 14, w: 5.4 }], ['ring', { n: 2 }]] });      // 이 빠진 칼로 그냥 벤다. 노란 기운
S('taku', { c: ['#f4f4ee', '#2a2a34', '#7ad0ff'], snd: 'wind', body: 'dash', hit: [['smoke', { n: 3, c: ['#e8e8e0', '#8a8a94', '#fff'] }]],
  hits: [['dash', { n: 2, w: 2 }], ['gust', { r: 8 }], [['dash', { n: 3, over: 8 }], ['drop', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#16161e', '#9ae0ff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['gust', { r: 11, n: 2 }], ['smoke', { n: 5 }]] });      // 흰 그림자처럼 미끄러져 지나간다. 컵의 물 한 방울
S('skat', { c: ['#ff5a4a', '#2a2a34', '#d8f0ff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['swarm', { g: 'bug', n: 5, gs: 0.7 }], ['fist', { gs: 0.6 }], [['fist', { gs: 1.2 }], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a24', '#ffffff'], add: [['swarm', { g: 'bug', n: 3, gs: 0.6, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 개미 떼, 작은 주먹, 갑자기 커진 주먹
S('jjangi', { c: ['#ffd84a', '#d8342c', '#ffffff'], snd: 'pop', strike: 'Fist', body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['jab', { gs: 0.7 }], ['kick', { r: 9 }], [['beam', { w: 3, c: ['#ffe86a', '#d8342c', '#fff'] }], ['star', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffe86a', '#2a3aa8', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['beam', { w: 4.6 }], ['star', { n: 5 }]] });      // 작은 주먹, 엉덩이 치기, 액션 가면 빔
S('cassie', { c: ['#c8a0ff', '#5a2a8a', '#ffffff'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['fist', { gs: 0.7, c: ['#d8b8ff', '#5a2a8a', '#fff'] }], ['kick', { r: 10 }], [['stomp', { s: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e0c8ff', '#7a2aa8', '#ffffff'], s: 1.12 }, crit: [['stomp', { s: 1.2 }], ['pow', { n: 5 }]] });      // 작게 치다가 막타에 커져서 밟는다
S('dpool', { c: ['#ff4a4a', '#2a1a1a', '#ffffff'], snd: 'blade', hit: 'slit',
  hits: [['cross', { len: 22, w: 2.2 }], ['bullet', { n: 2, gap: 4 }], [['slash', { a: -30, r: 12 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ff6a5a', '#1a0a0a', '#ffffff'], add: [['heart', { n: 2, d: 0.07 }]] }, crit: [['cross', { len: 30, w: 3 }], ['pow', { n: 4 }]] });      // 두 칼, 권총 둘, 넓게 한 번
S('walker', { c: ['#e0e4f0', '#2a2a3a', '#a8b0c4'], snd: 'coin', strike: 'Fist', hit: 'spark',
  hits: [['bash', { g: 'shield', gs: 1 }], ['fist', { c: ['#c8ccd8', '#2a2a3a', '#fff'] }], [['bash', { g: 'shield', gs: 1.15, rch: 8 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f2fa', '#1a1a2a', '#c8ccd8'], add: [['spark', { n: 3, d: 0.05 }]] }, crit: [['smash', { g: 'shield', gs: 1.1 }], 'ring'] });      // 모서리 있는 방패로 민다
S('minato', { c: ['#ffe86a', '#2f4fa8', '#ffffff'], snd: 'wind', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'kunai', spin: 0 }], ['nick', { a: 10 }], [['dash', { n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff4a0', '#c8322c', '#ffffff'], add: [['throw', { g: 'kunai', spin: 0, d: 0.04 }]] }, crit: [['dash', { n: 3, over: 10 }], ['flash', { n: 5 }]] });      // 표식 단 칼을 던지고 그 자리로 번쩍
S('maitogai', { c: ['#4aa85a', '#1f4a2a', '#ffb070'], snd: 'wind', strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['front', { g: 'foot' }], ['kick', { r: 11 }], [['front', { g: 'foot', gs: 1.15 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#a8201a', '#ffe0c0'], add: [['flame', { n: 2, d: 0.05 }]] }, crit: [['kick', { r: 14, w: 4.6 }], ['pow', { n: 5 }]] });      // 날아 차기, 돌려차기. 각성은 붉은 김
S('buggy', { c: ['#ff5a5a', '#3f8fd8', '#ffffff'], snd: 'pop', hit: 'smoke',
  hits: [['knife', { n: 3, gap: 3 }], ['hand', {}], [['bomb', { h: 10 }], ['blast', { r: 10, d: 0.1 }]]],
  aw: { c: ['#ff7a7a', '#1f5ab8', '#ffffff'], add: [['knife', { n: 1, d: 0.06 }]] }, crit: [['blast', { r: 12 }], ['smoke', { n: 5 }]] });      // 칼 셋, 떨어져 날아가는 손, 막타는 버기 폭탄
S('yoruichi', { c: ['#d8b0ff', '#5a3a8a', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2, c: ['#e8d0ff', '#5a3a8a', '#fff'] }]],
  hits: [['kick', { r: 10 }], ['dash', { n: 2, c: ['#c8a0ff', '#3a2a6a', '#fff'] }], [['palm', { n: 2 }], ['zap', { n: 2, d: 0.04 }]]],
  aw: { c: ['#f0dcff', '#e8862a', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['palm', { n: 3, r: 12 }], ['flash', { n: 5 }]] });      // 발차기와 순보, 막타는 번개 두른 손바닥
S('denji', { c: ['#ff8a3a', '#5a2a1a', '#ffffff'], snd: 'saw', hit: [['spark', { n: 5 }]],
  hits: [['saw', { gs: 0.9 }], ['cut', { a: -40, len: 24 }], [['saw', { gs: 1.15 }], ['spark', { n: 5, d: 0.04 }]]],
  aw: { c: ['#ffa05a', '#3a0a0a', '#ffffff'], s: 1.1 }, crit: [['saw', { gs: 1.2, n: 2 }], ['spark', { n: 8, sp: 1.3 }]] });      // 머리와 팔의 전기톱
S('hani', { c: ['#ff5a5a', '#2a2a3a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'pow',
  hits: [['dash', { n: 2, c: ['#ff7a6a', '#8a1c1c', '#fff'] }], ['kick', { r: 10 }], [['stomp', {}], ['pow', { d: 0.04 }]]],
  aw: { c: ['#ff7a5a', '#1a1a2a', '#ffffff'], add: [['smoke', { n: 2, d: 0.05 }]] }, crit: [['stomp', { s: 1.15 }], ['pow', { n: 5 }]] });      // 달려 들어 차고, 마지막 바퀴처럼 구른다
S('rak', { c: ['#6ad86a', '#1f5a2a', '#ffffff'], snd: 'roar', hit: [['chip', { n: 3 }]],
  hits: [['bite', { r: 9, n: 5 }], ['stab', { g: 'spear', len: 22, c: ['#d8e8c8', '#1f5a2a', '#fff'] }], [['flurry', { n: 4 }], ['chip', { n: 4, d: 0.05 }]]],
  aw: { c: ['#8af08a', '#0f3a1a', '#ffffff'], s: 1.1 }, crit: [['bite', { r: 12, n: 6 }], ['chip', { n: 6 }]] });      // 악어 이빨, 창, 마구 찌르기
S('kiyoung', { c: ['#5a5a6a', '#16161e', '#ffe46a'], snd: 'pop', strike: 'Fist', hit: 'pow',
  hits: [['throw', { g: 'cav_shoe', spin: 1, h: 6 }], ['jab', { gs: 0.7, c: ['#f2d6b0', '#8a6a4a', '#fff'] }], [['kick', { r: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#101018', '#fff07a'], add: [['star', { n: 2, d: 0.06 }]] }, crit: [['throw', { g: 'cav_shoe', gs: 1.2, spin: 2 }], ['pow', { n: 5 }]] });      // 고무신 한 짝이 날아간다
S('flash', { c: ['#ffe45c', '#c8322c', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'rapid', hit: [['flash', { n: 3 }]],
  hits: [['rush', { n: 6, gs: 0.7 }], ['zap', { jit: 5, c: ['#fff6a0', '#c8322c', '#fff'] }], [['dash', { n: 3, c: ['#ff6a4a', '#8a1414', '#fff'] }], ['flash', { n: 4, d: 0.04 }]]],
  aw: { c: ['#fff6a0', '#a81414', '#ffffff'], add: [['zap', { n: 1, d: 0.03 }]] }, crit: [['rush', { n: 8, gs: 0.9 }], ['flash', { n: 6 }]] });      // 보이지 않는 주먹 연타와 붉은 번개
S('woody', { c: ['#f2c84a', '#7a4a2c', '#ffffff'], snd: 'whip', hit: [['star', { n: 2 }]],
  hits: [['whip', { g: 'hoop', amp: 6, w: 1.6 }], ['bind', { n: 2, w: 1 }], [['fist', { gs: 0.8, c: ['#f2d6b0', '#7a4a2c', '#fff'] }], ['star', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffe07a', '#5a2a14', '#ffffff'], add: [['star', { n: 2, d: 0.05 }]] }, crit: [['bind', { n: 3 }], ['star', { n: 5 }]] });      // 올가미를 던져 감고 주먹
S('donkey', { c: ['#c8c8d0', '#5a5a68', '#ffffff'], snd: 'roar', strike: 'Fist', hit: [['note', { n: 2 }]],
  hits: [['kick', { r: 10, g: 'foot' }], ['bite', { r: 8, n: 4 }], [['stomp', {}], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e0e0e8', '#3a3a48', '#fff6c0'], add: [['note', { n: 2, d: 0.06 }]] }, crit: [['kick', { r: 13, g: 'foot' }], ['pow', { n: 4 }]] });      // 뒷발로 차고, 물고, 떠든다

// ── 새로 온 열 명 ──
S('eomer', { c: ['#c8f0a0', '#3f6a3a', '#ffffff'], snd: 'heavy', body: 'lean', hit: [['spark', { n: 3 }]],
  hits: [['stab', { g: 'halberd', len: 24, c: ['#e8f0d8', '#3f6a3a', '#fff'] }], ['wide', { r: 12, a: -10 }], [['stab', { g: 'halberd', len: 28 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#e0ffc0', '#2a5a2a', '#fffbe0'], add: [['pulse', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['ring', { n: 2 }]] });      // 긴 창, 넓게 한 번, 막타에 뿔피리 소리
S('drogo', { c: ['#e8ecf4', '#6a4a30', '#f2cc5c'], snd: 'blade', body: 'pull', hit: 'slit',
  hits: [['swing', { g: 'cav_arakh', r: 11 }], ['rise', { r: 12, w: 3.6 }], [['swing', { g: 'cav_arakh', r: 13, a: 20 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#a8302c', '#f2cc5c'], add: [['spark', { n: 3, c: ['#f2cc5c', '#8a6a1a', '#fff8d8'], d: 0.06 }]] }, crit: [['rise', { r: 14, w: 4.6 }], 'crack'] });      // 초승달 칼을 아래에서 위로. 각성은 방울 소리
S('valkyrie', { c: ['#e8f0ff', '#5a6a9a', '#ffffff'], snd: 'blade', hit: [['feather', { n: 2 }]],
  hits: [['cut', { a: -50, len: 28, w: 3 }], ['slash', { a: 10, r: 11 }], [['cut', { a: -80, len: 30, w: 3.6 }], ['feather', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffffff', '#4a8ad8', '#e0f2ff'], add: [['feather', { n: 2, d: 0.05 }]] }, crit: [['cross', { len: 28, w: 3 }], ['feather', { n: 6 }]] });      // 긴 칼, 막타는 하늘에서 내리꽂고 흰 깃털
S('mumen', { c: ['#f4f0e8', '#3a4a44', '#e8862a'], snd: 'coin', strike: 'Fist', hit: 'pow',
  hits: [['jab', { gs: 0.8 }], ['jab', { gs: 0.8, y: -3, c: ['#e8862a', '#5a2a0a', '#fff'] }], [['disc', { g: 'hoop', gs: 1.1 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#ffffff', '#26302c', '#ff9a3a'], add: [['star', { n: 1, d: 0.06 }]] }, crit: [['disc', { g: 'hoop', gs: 1.2 }], ['pow', { n: 4 }]] });      // 힘없는 주먹 둘, 막타는 자전거 바퀴
S('iida', { c: ['#e8ecf0', '#3f6fd0', '#7ac8f8'], snd: 'wind', strike: 'Fist', body: 'dash', hit: [['flame', { n: 2, c: ['#9ad8ff', '#3f6fd0', '#fff'] }]],
  hits: [['front', { g: 'foot', c: ['#e8ecf0', '#3f6fd0', '#fff'] }], ['cut', { a: 0, len: 30, w: 2 }], [['dash', { n: 2, over: 10, c: ['#7ac8f8', '#1f4aa8', '#fff'] }], ['flame', { n: 3, c: ['#9ad8ff', '#3f6fd0', '#fff'], d: 0.05 }]]],
  aw: { c: ['#ffffff', '#1f4aa8', '#bfe8ff'], add: [['flame', { n: 2, c: ['#bfe8ff', '#3f6fd0', '#fff'], d: 0.04 }]] }, crit: [['front', { g: 'foot', gs: 1.15 }], ['ring', { n: 2 }]] });      // 엔진 발차기, 자로 그은 한 줄, 파란 불꽃
S('quicksilver', { c: ['#d8dce4', '#5a6a8a', '#bfe4ff'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: [['star', { n: 2, c: ['#e8f0ff', '#5a6a8a', '#fff'] }]],
  hits: [['jab', { gs: 0.7 }], ['rush', { n: 7, sp: 1.4, gs: 0.6 }], [['dash', { n: 3, c: ['#e8ecf4', '#5a6a8a', '#fff'] }], ['bubble', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0f4fa', '#3a4a6a', '#d8f0ff'], add: [['note', { n: 1, d: 0.06 }]] }, crit: [['rush', { n: 8, sp: 1.6, gs: 0.7 }], ['star', { n: 5 }]] });      // 은빛 주먹이 한꺼번에. 각성은 음표 하나
S('dash', { c: ['#ff5a4a', '#8a1c1c', '#ffe46a'], snd: 'wind', strike: 'Fist', body: 'rapid', hit: 'pow',
  hits: [['rush', { n: 6, gs: 0.6, sp: 0.8 }], ['front', { g: 'foot', c: ['#3a3a48', '#16161e', '#fff'] }], [['dash', { n: 2, c: ['#ff7a5a', '#8a1c1c', '#fff'] }], ['drop', { n: 4, d: 0.05 }]]],
  aw: { c: ['#ff7a5a', '#5a0a0a', '#fff07a'], add: [['drop', { n: 2, d: 0.04 }]] }, crit: [['rush', { n: 8, gs: 0.7 }], ['pow', { n: 5 }]] });      // 작은 주먹 연타, 앞차기, 물을 튀기며 지나간다
S('jessie', { c: ['#c8322c', '#5a0a14', '#f2c84a'], snd: 'note', hit: [['note', { n: 2 }]],
  hits: [['pulse', { n: 3, r: 6 }], ['kick', { r: 10, c: ['#f4f0e8', '#7a4a2c', '#fff'] }], [['whip', { g: 'hoop', amp: -6 }], ['note', { n: 3, d: 0.05 }]]],
  aw: { c: ['#e8423a', '#3a0a10', '#ffe07a'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['pulse', { n: 3, r: 10 }], ['note', { n: 6 }]] });      // 요들 소리 고리, 박차기, 막타는 올가미
S('grievous', { c: ['#7ac8f8', '#3a3a48', '#e8f8ff'], snd: 'laser', hit: 'slit',
  hits: [['cross', { len: 24, w: 2.4, c: ['#7ae08a', '#2a4a3a', '#efffef'] }], ['spin', { r: 12, n: 2 }], [['spin', { r: 13, n: 4 }], ['cross', { len: 26, a: 60, d: 0.05 }]]],
  aw: { c: ['#9ad8ff', '#2a2a38', '#ffffff'], add: [['nick', { a: 40, d: 0.06, c: ['#7ae08a', '#2a4a3a', '#fff'] }]] }, crit: [['spin', { r: 12, n: 4, w: 2.8 }], ['slit', { n: 3 }]] });      // 초록과 파란 광선검, 네 팔이 돈다
S('kakashi', { c: ['#cfeaff', '#2a3448', '#ffffff'], snd: 'zap', strike: 'Fist', body: 'dash', hit: [['flash', { n: 2 }]],
  hits: [['stab', { g: 'flash', len: 18, w: 3 }], ['throw', { g: 'kunai', spin: 0, c: ['#b8bcc4', '#2a3448', '#fff'] }], [['dash', { n: 1, c: ['#cfeaff', '#2a3448', '#fff'] }], ['bite', { r: 8, n: 4, c: ['#c8a070', '#6a4e34', '#fff'], d: 0.05 }]]],
  aw: { c: ['#e0d0ff', '#4a2a8a', '#ffffff'], add: [['zap', { n: 1, d: 0.04, c: ['#c8a8ff', '#4a2a8a', '#fff'] }]] }, crit: [['stab', { g: 'flash', len: 24, w: 4 }], ['flash', { n: 6 }]] });      // 번개 손 찌르기, 쿠나이, 막타는 닌자견이 문다
})();
