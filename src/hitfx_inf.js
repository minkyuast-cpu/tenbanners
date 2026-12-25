// 보병 서른아홉 명의 평타 (본보기 musashi · stibu 는 hitfx.js 에 있다). 틀과 쓰는 법은 docs/hero100/HITFX.md.
//   그 사람이 드는 것, 싸우는 버릇, 대표 빛깔을 첫 조각에 담는다. 1타 · 2타는 가볍게, 막타는 방향이나 도구를 바꿔 조금 무겁게.
//   필살기를 그대로 되풀이하지 않는다: 큰 것(기둥 · 폭발)은 막타나 치명타에만. 난수 · 엔진 · 저장은 건드리지 않는다.
(function () { 'use strict'; var X = DS.HITFX; if (!X || !X.set) return; var S = X.set;
// 잔 다르크의 깃발: 깃대와 휘날리는 천
X.glyph('inf_flag', ['b:1.4', 'M-12 0L5 0', 'a', 'M5-6L-2-5L0-2.4L-2 .2L5 .2Z']);

// ── 옛 장수와 임금 ──
S('kimyusin', { c: ['#f0d070', '#a8303a', '#fff8e0'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['cut', { a: -30, len: 24 }], ['nick', { a: 22 }], [['dash', { n: 2, over: 10 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffe8a0', '#c8402a', '#ffffff'], add: [['ring', { d: 0.06 }]] }, crit: [['dash', { n: 3, over: 14 }], 'spark'] });      // 말 탄 듯 곧게 베고 달려 꿰뚫는다 (필살기의 돌진을 막타에 줄여서)
S('jeanne', { c: ['#fff2c0', '#4a78c8', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['swing', { g: 'inf_flag', gs: 1, arc: 140 }], ['stab', { len: 18, w: 2.6 }], [['swing', { g: 'inf_flag', gs: 1.15, arc: 200, a: 20 }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff8d8', '#d8a83a', '#ffffff'] }, crit: [['ring', { n: 2 }], ['shard', { n: 6 }]] });      // 깃발을 휘두르고 칼로 찌른다. 막타는 깃발을 크게 한 바퀴
S('gyebaek', { c: ['#f0b8a8', '#7a1e1e', '#ffffff'], snd: 'heavy', body: 'pull', hit: 'slit',
  hits: [['wide', { a: -10, w: 4 }], ['wide', { a: -10, w: 4, flip: 1 }], [['spin', { r: 12, w: 3.6 }], ['chip', { d: 0.05 }]]],
  aw: { c: ['#ffd0c0', '#a8201e', '#ffffff'], add: [['nick', { a: 60, d: 0.07 }]] }, crit: [['spin', { r: 12, n: 1, w: 4 }], ['crack', {}]] });      // 물러설 곳 없는 넓은 베기, 막타는 둘레를 한 바퀴
S('liubei', { c: ['#d8ff9a', '#2a6a2a', '#fffbe0'], snd: 'blade', hit: [['leaf', { n: 2 }]],
  hits: [['cut', { a: -30, len: 22, w: 2.8 }], ['nick', { a: 30, flip: 1, w: 3.2 }], [['cross', { len: 24, w: 2.8 }], ['leaf', { n: 4, d: 0.05 }]]],
  aw: { c: ['#e8ffc8', '#c8a040', '#ffffff'] }, crit: [['cross', { len: 26, a: 60 }], ['leaf', { n: 6, sp: 1.3 }]] });      // 쌍고검을 가볍게 번갈아, 막타는 엇갈려. 짚신 장수의 풀잎
S('caesar', { c: ['#ffcf70', '#a8202a', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'spark',
  hits: [['stab', { len: 16, g: 'sword' }], ['bash', { g: 'shield', gs: 0.9 }], [['dash', { n: 1, over: 16, w: 3 }], ['coin', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#c8302a', '#ffffff'], add: [['pow', { d: 0.06 }]] }, crit: [['dash', { n: 2, over: 18 }], ['coin', { n: 5 }]] });      // 짧은 칼로 찌르고 방패로 밀친다. 막타는 앞으로 내달린다
S('cheokjungyeong', { c: ['#d8dce8', '#3a3a48', '#ffffff'], snd: 'heavy', body: 'dash', hit: 'chip',
  hits: [['nick', { a: -40, w: 3 }], ['dash', { n: 1, over: 10, w: 3 }], [['spin', { r: 12, n: 1, w: 3 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a5a74', '#ffd070'] }, crit: [['spin', { r: 12, n: 2 }], ['chip', { n: 6, sp: 1.3 }]] });      // 혼자 뛰어들어 짧게 끊고, 막타는 둘레를 모두 벤다
S('arthur', { c: ['#fff0a0', '#c8962e', '#ffffff'], snd: 'holy', hit: 'shard',
  hits: [['slash', { a: -25, glow: 1 }], ['cut', { a: 0, len: 28, glow: 1 }], [['rise', { r: 13, w: 4 }], ['pillar', { h: 20, w: 5, d: 0.06 }]]],
  aw: { c: ['#fffad8', '#e0b040', '#ffffff'], add: [['star', { n: 3, d: 0.05 }]] }, crit: [['pillar', { h: 26, w: 6 }], ['shard', { n: 6 }]] });      // 빛나는 성검: 두 번 긋고 막타에 작은 빛기둥

// ── 이야기 · 드라마 · 영화 ──
S('tanjiro', { c: ['#8fd8ff', '#2a6ab8', '#ffffff'], snd: 'water', hit: 'drop',
  hits: [['slash', { a: -20, r: 11 }], ['rise', { r: 11 }], [['wide', { r: 12 }], ['water', { w: 4, d: 0.04 }]]],
  aw: { c: ['#ffb060', '#c8401e', '#fff4c0'], hit: 'flame', snd: 'fire' }, crit: [['wide', { r: 14, a: 10 }], ['drop', { n: 6 }]] });      // 물결 같은 베기. 각성하면 불의 춤으로 바뀐다
S('jonsnow', { c: ['#d8f0ff', '#3a5a80', '#ffffff'], snd: 'ice', hit: 'snow',
  hits: [['cut', { a: -45, len: 26, w: 3 }], ['cut', { a: 45, len: 26, w: 3, flip: 1 }], [['wide', { r: 13, w: 4 }], ['frost', { n: 4, d: 0.05 }]]],
  aw: { c: ['#eef8ff', '#5a7aa8', '#ffffff'], add: [['snow', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, w: 5 }], ['frost', { n: 6 }]] });      // 두 손으로 쥔 긴 칼을 비스듬히 두 번, 막타는 눈보라 섞어 넓게
S('gandal', { c: ['#e0e8f0', '#4a5a4a', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['cut', { a: -25, len: 24 }], ['rise', { r: 12 }], [['wide', { r: 13 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#f0f8ff', '#3a6a5a', '#ffffff'], add: [['shard', { n: 3, d: 0.06 }]] }, crit: [['wide', { r: 14, a: -20 }], ['ring', { n: 2 }]] });      // 떠돌이 순찰자의 단정한 칼
S('brienne', { c: ['#c8d8f0', '#3a4a66', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['stab', { len: 20, w: 3.2 }], ['wide', { r: 12, w: 3.6 }], [['bash', { g: 'shield', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#e8f0ff', '#c8303a', '#ffffff'], add: [['nick', { a: -50, d: 0.07 }]] }, crit: [['bash', { g: 'shield', gs: 1.2, rch: 8 }], ['crack', {}]] });      // 긴 칼로 찌르고 휘두르고, 막타는 방패를 박는다
S('luke', { c: ['#7aff8a', '#1a6a2a', '#e8ffe8'], snd: 'laser', hit: 'slit',
  hits: [['slash', { a: -25, glow: 1, w: 3 }], ['slash', { a: -25, glow: 1, w: 3, flip: 1 }], [['cut', { a: 0, len: 30, glow: 1, w: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#c8fff0', '#2a8a6a', '#ffffff'], add: [['pulse', { n: 2, r: 7, d: 0.05 }]] }, crit: [['cut', { a: -60, len: 30, glow: 1 }], ['slit', {}]] });      // 초록 빛 칼을 오가며 긋고, 막타는 곧게. 각성하면 포스의 고리
S('boromir', { c: ['#e8cca0', '#7a2a2a', '#ffffff'], snd: 'heavy', hit: 'spark',
  hits: [['cut', { a: -20, w: 3.4, len: 22 }], ['bash', { g: 'shield', gs: 1 }], [['wide', { r: 13, w: 4 }], ['pulse', { n: 2, r: 8, d: 0.05 }]]],
  aw: { c: ['#fff0d0', '#a8302a', '#ffffff'] }, crit: [['wide', { r: 14, a: 15 }], ['pulse', { n: 3, r: 9 }]] });      // 칼과 둥근 방패, 막타에 뿔나팔의 울림
S('gamora', { c: ['#7ad88a', '#1a4a2a', '#f4f8ff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['dash', { n: 1, over: 8, w: 2 }], ['cross', { len: 22 }], [['cut', { a: -60, len: 30, w: 2 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#a8f0b4', '#c83a6a', '#ffffff'] }, crit: [['cross', { len: 28, a: 50 }], ['slit', {}]] });      // 그림자처럼 미끄러져 들어가 접는 칼을 엇갈린다
S('puss', { c: ['#ffe08a', '#a85a1a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['stab', { len: 16, w: 2 }], ['flurry', { n: 3, len: 14 }], [['stab', { len: 22, w: 2.2 }], ['feather', { n: 3, d: 0.05, c: ['#f0ece0', '#a89a80', '#ffffff'] }]]],
  aw: { c: ['#fff4c0', '#c8302a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 16 }], ['star', { n: 5 }]] });      // 가는 칼로 톡톡 찌르고, 막타는 깃털을 날리며 길게

// ── 만화 · 손님 영웅 ──
S('soro', { c: ['#b8f0c0', '#2f7f56', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['slash', { a: -20 }], ['slash', { a: -20, flip: 1 }], [['claw', { n: 3, r: 12, a: 0 }], ['cut', { a: 0, d: 0.06 }]]],
  aw: { c: ['#e0c8ff', '#4a2a78', '#ffffff'], add: [['cut', { a: 25, len: 30, d: 0.05 }]] }, crit: [['claw', { n: 3, a: 10, r: 13 }], 'slit'] });      // 세 칼: 막타에 줄이 셋
S('bucky', { c: ['#d8dce8', '#3a3a48', '#ffffff'], strike: 'Fist', hit: 'pow',
  hits: [['jab', {}], ['fist', { g: 'fist', gs: 1 }], [['fist', { gs: 1.2, rch: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#5a6a8a', '#ffffff'], add: [['spark', { n: 4, d: 0.05 }]] }, crit: [['fist', { gs: 1.2, rch: 8 }], ['pow', {}]] });      // 쇠팔: 짧게 끊어 치고 막타는 땅이 갈라지게
S('redg', { c: ['#e0443c', '#5a1c1c', '#fff0e8'], strike: 'Fist', snd: 'heavy', body: 'dash', hit: 'pow',
  hits: [['front', {}], ['jab', { gs: 1 }], [['stomp', {}], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff6a5a', '#7a2a1e', '#ffffff'] }, crit: [['stomp', { s: 1.1 }], ['chip', { n: 6 }]] });      // 배로 밀고 들어가는 사람: 앞차기, 짧은 주먹, 쿵 밟기
S('wolvie', { c: ['#e8eef8', '#c89a1e', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['claw', { n: 3, a: -20 }], ['claw', { n: 3, a: 20, flip: 1 }], [['cross', { len: 24, w: 3 }], ['claw', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0b020', '#fff8c0'] }, crit: [['claw', { n: 3, r: 13, a: 0 }], ['slit', {}]] });      // 세 갈래 발톱을 번갈아, 막타는 엇갈려 긋는다
S('mihawk', { c: ['#8a8a9a', '#101018', '#9af0c0'], snd: 'heavy', body: 'still', hit: 'slit',
  hits: [['wide', { r: 13, w: 3 }], ['cut', { a: 0, len: 30, w: 2 }], [['wide', { r: 14, w: 5, a: 0 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#6a6a7a', '#16161e', '#c0ffd8'] }, crit: [['cut', { a: -90, len: 32, w: 3 }], ['crack', {}]] });      // 검은 큰 칼 하나. 움직이지 않고 한 줄이면 된다 (치명타는 수직으로)
S('trunks', { c: ['#d8c8ff', '#6a4ab8', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['slash', { a: -30 }], ['flurry', { n: 4, len: 16 }], [['cross', { len: 26 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'] }, crit: [['cross', { len: 28, a: 30 }], ['blast', { r: 12 }]] });      // 잘게 썰고 나서 꼭 한 방 쏜다
S('himmel', { c: ['#bfe0ff', '#3a6ab8', '#ffffff'], snd: 'blade', hit: [['petal', { n: 3, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]],
  hits: [['slash', { a: -15, r: 11 }], ['stab', { len: 18, w: 2.6 }], [['wide', { r: 13 }], ['petal', { n: 5, d: 0.05, c: ['#d8e8ff', '#7a9ad8', '#ffffff'] }]]],
  aw: { c: ['#e8f4ff', '#5a8ae0', '#ffffff'] }, crit: [['wide', { r: 14, a: -10 }], ['petal', { n: 7, sp: 1.3 }]] });      // 용사의 검과 꽃잎 (꽃밭을 좋아한 사람)
S('ichigo', { c: ['#f4f0e8', '#22222c', '#7ad8ff'], snd: 'heavy', hit: 'slit',
  hits: [['swing', { g: 'bigsword', gs: 1 }], ['gust', { r: 8 }], [['slash', { r: 14, w: 5, glow: 1 }], ['gust', { r: 10, d: 0.05 }]]],
  aw: { c: ['#3a3a48', '#101018', '#ff5a5a'] }, crit: [['gust', { r: 12, n: 2 }], ['slit', {}]] });      // 제 키만 한 칼을 휘두르고 초승달 칼바람을 띄운다. 각성은 검은 달
S('giyu', { c: ['#9ad0ff', '#2a4a8a', '#ffffff'], snd: 'water', body: 'still', hit: 'drop',
  hits: [['cut', { a: -10, len: 28, w: 2 }], ['slash', { a: 10, r: 12, w: 2.4 }], [['wide', { r: 13, w: 2 }], ['ring', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8e8ff', '#8a2a3a', '#ffffff'] }, crit: [['wide', { r: 14, w: 2.4, a: 0 }], ['ring', { n: 3 }]] });      // 잔잔한 물: 얇고 고요한 줄, 막타는 물 위의 고리
S('rengoku', { c: ['#ffd04a', '#d8401e', '#fff6d0'], snd: 'fire', hit: 'flame',
  hits: [['slash', { a: -30, w: 4 }], ['rise', { r: 12, w: 4 }], [['spin', { r: 12, w: 4 }], ['ember', { n: 6, d: 0.05 }]]],
  aw: { c: ['#ffe88a', '#e0601e', '#ffffff'] }, crit: [['spin', { r: 12, n: 1, w: 5 }], ['flame', { n: 6 }]] });      // 불길을 두른 굵은 칼, 막타는 불이 한 바퀴
S('junghyuk', { c: ['#f7c75b', '#16161e', '#fff1b6'], snd: 'blade', body: 'dash', hit: 'shard',
  hits: [['cut', { a: -60, len: 30, w: 2.4 }], ['dash', { n: 1, over: 12 }], [['cross', { len: 28, w: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0b0', '#2a2a36', '#ffffff'] }, crit: [['cross', { len: 30, a: 70 }], ['shard', { n: 6 }]] });      // 수없이 되풀이한 한 칼: 비스듬히 긋고 꿰뚫고 엇갈린다
S('igris', { c: ['#e0443c', '#5a1c1c', '#ffd0c8'], snd: 'heavy', hit: 'slit',
  hits: [['smash', { g: 'bigsword', gs: 0.9 }], ['wide', { r: 12, w: 3.6 }], [['smash', { g: 'bigsword', gs: 1, h: 15 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#b08aff', '#3a2a5a', '#ffffff'] }, crit: [['smash', { g: 'bigsword', gs: 1.05, h: 16 }], ['crack', {}]] });      // 붉은 기사의 큰 칼을 내리찍는다. 각성하면 그림자 빛
S('hooni', { c: ['#fff8ea', '#3f6fd0', '#ffffff'], strike: 'Fist', body: 'hop', hit: 'pow',
  hits: [['kick', {}], ['jab', {}], [['fist', { gs: 1.2, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffffff', '#e0443c', '#ffffff'] }, crit: [['fist', { gs: 1.2, rch: 8, c: ['#6a9aff', '#27447a', '#ffffff'] }], ['ring', {}]] });      // 태권도 발차기와 주먹, 막타는 쇠 사람의 파란 주먹
S('batman', { c: ['#9a9aaa', '#16161e', '#f7c75b'], strike: 'Fist', body: 'low', hit: 'smoke',
  hits: [['throw', { g: 'bat', gs: 0.9, h: 4, spin: 1 }], ['fist', {}], [['kick', {}], ['smoke', { n: 4, d: 0.05 }]]],
  aw: { c: ['#7a7a8a', '#0e0e14', '#ffe07a'] }, crit: [['kick', { s: 1.1 }], ['smoke', { n: 6 }]] });      // 박쥐 꼴 표창을 던지고 다가가 치고, 연기 속에서 돌려찬다
S('wonder', { c: ['#f7c75b', '#c8302a', '#ffffff'], snd: 'whip', hit: 'shard',
  hits: [['whip', { amp: 6 }], ['cut', { a: -30, len: 24 }], [['bind', { n: 3 }], ['shard', { n: 4, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#2f5fb8', '#ffffff'] }, crit: [['bind', { n: 3, r: 11 }], ['ring', { n: 2 }]] });      // 빛나는 올가미를 휘두르고 칼로 벤다. 막타는 올가미로 감는다
S('gimli', { c: ['#d8dce8', '#8a4a2a', '#ffffff'], snd: 'heavy', hit: 'chip',
  hits: [['axe', { a: -20 }], ['stomp', {}], [['smash', { g: 'axe', gs: 1.1 }], ['chip', { n: 5, d: 0.05 }]]],
  aw: { c: ['#f0f4ff', '#c8642a', '#ffffff'] }, crit: [['smash', { g: 'axe', gs: 1.2, h: 16 }], ['crack', {}]] });      // 도끼를 휘두르고 짧은 다리로 쿵, 막타는 도끼를 내리찍는다
S('seongdol', { c: ['#d8c8a0', '#6a5a3a', '#fff8e0'], snd: 'heavy', hit: 'chip',
  hits: [['stomp', {}], ['bash', { g: 'shield', gs: 1 }], [['smash', { g: 'rock', gs: 1.1 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#f0e0b8', '#8a6a3a', '#ffffff'] }, crit: [['smash', { g: 'rock', gs: 1.2, h: 16 }], ['chip', { n: 6 }]] });      // 돌문 같은 사람: 밟고 밀치고, 막타에 바위를 내린다

// ── 새 얼굴 열 명 (docs/hero100/inf.md) ──
S('shanks', { c: ['#ff6a6a', '#5a1018', '#ffffff'], snd: 'blade', hit: 'spark',
  hits: [['nick', { a: -20 }], ['wide', { r: 12 }], [['wide', { r: 14, w: 4 }], ['ring', { n: 2, d: 0.05, c: ['#e0303a', '#1c1c24', '#ffffff'] }]]],
  aw: { c: ['#ff8a8a', '#1c1c24', '#ffffff'], add: [['pulse', { n: 2, r: 8, d: 0.05 }]] }, crit: [['ring', { n: 3, sp: 1.4 }], ['flash', { n: 3 }]] });      // 한 팔의 휜 칼, 막타에 패기의 고리
S('sasuke', { c: ['#7ac8ff', '#1a3a8a', '#ffffff'], snd: 'zap', hit: 'flash',
  hits: [['zap', { jit: 4, w: 2 }], ['cut', { a: -30, len: 24 }], [['stab', { len: 18, c: ['#a8e0ff', '#1a3a8a', '#ffffff'] }], ['flash', { n: 4, d: 0.05 }]]],
  aw: { c: ['#d0b0ff', '#5a3a8a', '#ffffff'] }, crit: [['zap', { n: 2, jit: 6 }], ['ring', {}]] });      // 손의 번개, 칼, 번개 실은 찌르기
S('yoriichi', { c: ['#ff7a4a', '#7a1010', '#fff0b0'], snd: 'fire', hit: 'ember',
  hits: [['wide', { r: 12, arc: 200 }], ['cut', { a: 0, len: 26, glow: 1 }], [['spin', { r: 11, n: 2, w: 2.6 }], ['ember', { n: 5, d: 0.05 }]]],
  aw: { c: ['#ffb070', '#a8201a', '#ffffff'], add: [['star', { n: 3, d: 0.06, c: ['#fff0b0', '#ff8a2a', '#ffffff'] }]] }, crit: [['ring', { n: 3, sp: 1.2, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }], ['star', { n: 5, c: ['#fff0b0', '#ff7a2a', '#ffffff'] }]] });      // 해가 그리는 둥근 칼길, 막타는 해의 고리
S('yuta', { c: ['#ece8f0', '#3a2a5a', '#b8a0ff'], snd: 'dark', hit: 'smoke',
  hits: [['cut', { a: -35, len: 24 }], ['hand', { gs: 1 }], [['grip', { r: 10 }], ['smoke', { n: 4, d: 0.05, c: '#d8d4dc' }]]],
  aw: { c: ['#ffffff', '#5a3a8a', '#9aa0ff'] }, crit: [['grip', { r: 12, n: 3 }], ['ring', { n: 2 }]] });      // 칼 한 번, 등 뒤의 하얀 손이 한 번, 막타는 그 손이 움켜쥔다
S('chahaein', { c: ['#ffd8f0', '#b84a7a', '#ffffff'], snd: 'blade', body: 'spin', hit: [['petal', { n: 2, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]],
  hits: [['nick', { a: -15 }], ['spin', { r: 11, n: 1 }], [['flurry', { n: 4, len: 18 }], ['petal', { n: 5, d: 0.05, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]]],
  aw: { c: ['#fff0f8', '#d8608a', '#ffffff'] }, crit: [['flurry', { n: 5, len: 20 }], ['petal', { n: 7, c: ['#ffc0dc', '#c85a8a', '#ffffff'] }]] });      // 검무: 돌며 베고, 막타는 꽃잎 속 찌르기
})();
