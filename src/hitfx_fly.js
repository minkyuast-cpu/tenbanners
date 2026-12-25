// 비병 39명의 평타 (틀은 hitfx.js · 안내는 docs/hero100/HITFX.md). 토니 스타크는 본보기라 hitfx.js 에 있다.
//   첫 조각에 그 사람이 드는 것 · 나는 법 · 대표 빛깔을 담는다. 1타와 2타는 가볍게, 막타는 조금 무겁게. 큰 것(기둥 · 폭발 · 떨어지기)은 막타나 치명타에만.
//   평타는 필살기의 줄임말이다: 필살기의 손맛을 짧게 떼어 온다. 각성은 빛깔과 덧조각 하나.
(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;
// ── 옛 비병 ──
S('davinci', { c: ['#e8c890', '#7a5230', '#fff6dc'], snd: 'pop', body: 'float', hit: 'smoke',
  hits: [['bomb', { gs: 0.8 }], ['throw', { g: 'gear', spin: 1, gs: 0.8 }], [['drop', { g: 'bomb', h: 22, gs: 0.9 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffe0a0', '#8a4a20', '#ffffff'], add: [['ember', { n: 3 }]] }, crit: [['blast', { r: 10 }], 'chip'] });      // 날틀에서 떨어뜨리는 작은 폭탄, 톱니
S('icarus', { c: ['#ffb060', '#c84a1a', '#fff0c8'], snd: 'boom', body: 'dash', strike: 'Fist', hit: 'ember',
  hits: [['blast', { r: 7 }], ['palm', { g: 'palm', n: 2 }], [['blast', { r: 9 }], ['blast', { r: 6, x: 6, d: 0.06 }]]],
  aw: { c: ['#ffd080', '#e0401a', '#ffffff'], add: [['smoke', { n: 3 }]] }, crit: [['blast', { r: 12 }], 'pow'] });      // 손바닥 폭발, 터지고 또 터지기
S('honggildong', { c: ['#c8d8f8', '#2a3a6a', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30 }], ['cut', { a: 30 }], [['dash', { n: 2 }], ['slit', { n: 2 }]]],
  aw: { c: ['#e8e0ff', '#4a2a7a', '#ffffff'], add: [['leaf', { n: 3 }]] }, crit: [['cross', { len: 22 }]] });      // 번쩍 베고 사라지는 의적
S('daenerys', { c: ['#ff8a4a', '#a81c1c', '#fff0b0'], snd: 'fire', body: 'float', hit: 'ember',
  hits: [['fire', { gs: 0.9 }], ['fire', { gs: 0.8, y: -3 }], [['fire', { gs: 1.1 }], ['flame', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffc060', '#c8201c', '#ffffff'], s: 1.08 }, crit: [['pillar', { h: 22, w: 7, c: ['#ff8a4a', '#a81c1c', '#fff0b0'] }]] });      // 용의 불덩이
S('peterpan', { c: ['#9ae07a', '#2f6a2a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'star',
  hits: [['nick', { a: -35, r: 9 }], ['stab', { len: 14, g: 'knife' }], [['stab', { len: 16, g: 'knife' }], ['star', { n: 4, d: 0.05 }]]],
  aw: { c: ['#c8ff9a', '#2f7a3a', '#fff6c0'], add: [['star', { n: 2, c: ['#fff6a0', '#d8a83a', '#ffffff'] }]] }, crit: [['spin', { r: 12, n: 2 }]] });      // 작은 칼과 요정 가루
S('thor', { c: ['#bfe4ff', '#3a5a9a', '#ffffff'], snd: 'zap', body: 'pull', hit: 'flash',
  hits: [['throw', { g: 'hammer', spin: 1, gs: 0.9 }], ['zap', { jit: 4 }], [['smash', { g: 'hammer' }], ['flash', { n: 3, d: 0.06 }]]],
  aw: { c: ['#e8f4ff', '#4a6ad8', '#fff6a0'], add: [['zap', { w: 1, d: 0.05 }]] }, crit: [['smash', { g: 'hammer', gs: 1.15 }], 'crack'] });      // 던지고 돌아오는 망치, 번개
S('jeongpyeonggu', { c: ['#d8b878', '#6a4a2a', '#fff2d0'], snd: 'wood', body: 'float', hit: 'chip',
  hits: [['drop', { g: 'rock', gs: 0.8, h: 22 }], ['throw', { g: 'rock', gs: 0.75, spin: 1 }], [['drop', { g: 'rock', n: 2, gap: 6, gs: 0.85, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#f0d090', '#7a5226', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, h: 28, c: ['#d8b878', '#6a4a2a', '#fff2d0'] }], 'crack'] });      // 비거에서 떨어뜨리는 돌
S('seonnyeo', { c: ['#ffc8e0', '#a8507a', '#ffffff'], snd: 'wind', body: 'float', hit: 'petal',
  hits: [['gust', { r: 7 }], ['wide', { r: 11, w: 2.4, a: 20 }], [['gust', { n: 2 }], ['petal', { n: 5 }]]],
  aw: { c: ['#fff0f8', '#c86a9a', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }]] });      // 날개옷 소매의 바람
S('aladdin', { c: ['#ffd870', '#6a3aa8', '#fff8d0'], snd: 'blade', body: 'dash', hit: 'coin',
  hits: [['slash', { a: -30, r: 10, glow: 1 }], ['orb', { r: 3, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], [['spin', { r: 12 }], ['smoke', { n: 3, c: '#c8a8f0' }]]],
  aw: { c: ['#fff0a0', '#8a4ad8', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['orb', { r: 4, c: ['#8fd0ff', '#2f5fb8', '#ffffff'] }], 'ring'] });      // 굽은 칼과 지니의 빛
S('earhart', { c: ['#ff5a4a', '#8a1c1c', '#ffe0d0'], snd: 'wind', body: 'back', hit: 'feather',
  hits: [['throw', { g: 'feather', n: 2, gap: 4, gs: 0.85 }], ['nick', { a: 25 }], [['throw', { g: 'feather', n: 3, gap: 4 }], ['feather', { n: 4 }]]],
  aw: { c: ['#ff8a6a', '#a81c1c', '#ffffff'], add: [['gust', { r: 6, d: 0.05 }]] }, crit: [['dash', { n: 3 }]] });      // 붉은 깃털을 쏘고, 깃털 칼로 벤다
S('narae', { c: ['#ff9cc0', '#6a2a5a', '#fff2f8'], snd: 'dark', body: 'dash', hit: 'feather',
  hits: [['dash', { n: 2, w: 2 }], ['throw', { g: 'feather', gs: 0.8, c: ['#5a2a5a', '#2a1230', '#ff9cc0'] }], [['claw', { n: 2 }], ['smoke', { n: 3, c: '#6a2a5a' }]]],
  aw: { c: ['#ffc8dc', '#8a3a7a', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['cross', { len: 20 }]] });      // 그림자로 스쳐 가는 심부름꾼
S('ribawi', { c: ['#dfe6ee', '#3a5a48', '#ffffff'], snd: 'blade', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2 }], ['nick', { a: 20, w: 2.8 }], [['cross', { len: 24 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#2a4a38', '#d8ffe8'], add: [['cut', { a: -10, len: 20, d: 0.06 }]] }, crit: [['spin', { r: 14, n: 3 }]] });      // 줄을 감고 도는 회전 베기
S('sera', { c: ['#ffe070', '#d8342c', '#ffffff'], snd: 'holy', body: 'float', hit: 'heart',
  hits: [['disc', { g: 'hoop', gs: 0.85 }], ['orb', { r: 3, c: ['#ffb8d8', '#c84a8a', '#ffffff'] }], [['disc', { g: 'hoop', gs: 1 }], ['star', { n: 4 }]]],
  aw: { c: ['#fff4b0', '#3f6fd0', '#ffffff'], add: [['heart', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 8, c: ['#ffe070', '#d8342c', '#ffffff'] }]] });      // 던졌다 돌아오는 머리띠
S('sam', { c: ['#f4f4f8', '#3a4a8a', '#ffffff'], snd: 'wind', body: 'dash', hit: 'feather',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['wide', { r: 12, w: 3, a: -15 }], [['disc', { g: 'shield', gs: 0.9 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#e8f0ff'], add: [['feather', { n: 2, c: ['#f4f4f8', '#3a4a8a', '#ffffff'] }]] }, crit: [['bash', { g: 'shield', gs: 1.1 }], 'pow'] });      // 방패 밀치기와 날개 끝
S('joaquin', { c: ['#a8e8a0', '#2f6a3a', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['swarm', { g: 'bird', n: 3, gs: 0.7 }], ['bullet', { n: 2, gap: 4 }], [['swarm', { g: 'bird', n: 5, gs: 0.75 }], ['spark', { n: 5 }]]],
  aw: { c: ['#d0ffc8', '#c8322c', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['beam', { w: 3 }], 'ring'] });      // 작은 정찰기 떼
S('johnny', { c: ['#ffd04a', '#e0501a', '#fffbe0'], snd: 'fire', body: 'float', hit: 'flame',
  hits: [['beam', { w: 4 }], ['fire', { gs: 0.7 }], [['beam', { w: 5 }], ['ember', { n: 5 }]]],
  aw: { c: ['#fff0a0', '#ff6a1a', '#ffffff'], s: 1.1 }, crit: [['pillar', { h: 22, w: 7 }], 'ember'] });      // 손끝에서 뿜는 불줄기
S('vegeta', { c: ['#bfe0ff', '#2f4fa8', '#ffffff'], snd: 'zap', body: 'pull', strike: 'Fist', hit: 'spark',
  hits: [['orb', { r: 3.2 }], ['fist', { c: ['#f4f0e8', '#2f4fa8', '#ffffff'] }], [['beam', { w: 6 }], ['blast', { r: 8, d: 0.07 }]]],
  aw: { c: ['#fff0a0', '#d8a020', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });      // 기 알갱이, 주먹, 한 방 빛
S('frieza', { c: ['#e8a0ff', '#6a2a8a', '#ffffff'], snd: 'laser', body: 'still', hit: 'shard',
  hits: [['beam', { w: 1.6 }], ['whip', { w: 2.6, amp: 6, c: ['#f4f0e8', '#7a4fa8', '#ffffff'] }], [['beam', { w: 1.8, n: 2, gap: 3 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ffe070', '#a86a1a', '#ffffff'], add: [['ring', { n: 1 }]] }, crit: [['orb', { r: 4 }], 'blast'] });      // 손가락 끝의 가는 빛, 꼬리 채찍
S('ochako', { c: ['#ffb8cc', '#a8506a', '#ffffff'], snd: 'pop', body: 'float', hit: 'chip',
  hits: [['palm', { g: 'palm', n: 1 }], ['throw', { g: 'rock', gs: 0.8, h: 6 }], [['drop', { g: 'rock', n: 3, gap: 5, gs: 0.75, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], ['chip', { n: 4 }]]],
  aw: { c: ['#ffd8e4', '#c84a7a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'rock', gs: 1.1, c: ['#ffb8cc', '#a8506a', '#ffffff'] }], 'crack'] });      // 손끝으로 띄우고 떨어뜨리기
S('mikasa', { c: ['#e6ecf2', '#8a2a2a', '#ffffff'], snd: 'blade', body: 'low', hit: 'slit',
  hits: [['wide', { r: 12, w: 3, a: -10 }], ['rise', { r: 11 }], [['dash', { n: 2, w: 2.4 }], ['slit', { n: 2 }]]],
  aw: { c: ['#ffffff', '#c8322c', '#ffe8e8'], add: [['cut', { a: 15, len: 18, d: 0.06 }]] }, crit: [['cross', { len: 26 }]] });      // 낮게 파고드는 두 칼
S('hitsugaya', { c: ['#bff0ff', '#2f7ab0', '#ffffff'], snd: 'ice', body: 'float', hit: 'frost',
  hits: [['ice', { gs: 0.9 }], ['slash', { a: -20, r: 10, glow: 1 }], [['spike', { g: 'shard', n: 3, gs: 0.85 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e8fbff', '#4a9ad8', '#ffffff'], add: [['snow', { n: 3 }]] }, crit: [['spike', { g: 'shard', n: 3, gs: 1.1 }]] });      // 얼음 조각과 칼끝의 서리
S('mustang', { c: ['#ffa040', '#a8301a', '#fff4c8'], snd: 'fire', body: 'still', hit: 'flame',
  hits: [['wave', { g: 'flame', n: 4, gs: 0.8 }], ['blast', { r: 7 }], [['wave', { g: 'flame', n: 6, gs: 0.85 }], ['ember', { n: 4 }]]],
  aw: { c: ['#ffd070', '#c8401a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pillar', { h: 20, w: 6 }]] });      // 손가락을 튕기면 땅을 타고 번지는 불
S('pororo', { c: ['#8fc0ff', '#27447a', '#ffffff'], snd: 'pop', body: 'hop', hit: 'snow',
  hits: [['throw', { g: 'snow', gs: 0.8, h: 7 }], ['stomp', { }], [['drop', { g: 'snow', gs: 0.9, h: 20 }], ['snow', { n: 5 }]]],
  aw: { c: ['#c8e0ff', '#3f6fd0', '#fff6a0'], add: [['star', { n: 2 }]] }, crit: [['drop', { g: 'snow', gs: 1.15, h: 26 }], 'pow'] });      // 눈덩이와 서툰 착지
S('douner', { c: ['#ffe45c', '#a85a2c', '#ffffff'], snd: 'note', body: 'float', hit: 'note',
  hits: [['note', { gs: 0.85 }], ['pulse', { n: 2, r: 6 }], [['note', { n: 3, gap: 4 }], ['star', { n: 3 }]]],
  aw: { c: ['#fff6a0', '#c8322c', '#ffffff'], add: [['note', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });      // 바이올린 음표
S('beru', { c: ['#8fc8ff', '#2a2a40', '#ffffff'], snd: 'roar', body: 'dash', hit: 'slit',
  hits: [['claw', { n: 3, r: 9 }], ['bite', { r: 8 }], [['pulse', { n: 3, r: 8 }], ['claw', { n: 3, d: 0.06 }]]],
  aw: { c: ['#b8ffb0', '#2a2a40', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['claw', { n: 4, r: 11 }]] });      // 개미 임금의 손톱과 포효
S('superman', { c: ['#ff6a4a', '#2f4fa8', '#fff0e0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'ember',
  hits: [['eyebeam', { w: 3 }], ['fist', { c: ['#2f4fa8', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], ['eyebeam', { w: 2.4, d: 0.06 }]]],
  aw: { c: ['#ffd070', '#2f4fa8', '#ffffff'], add: [['gust', { r: 6 }]] }, crit: [['fist', { gs: 1.2, c: ['#2f4fa8', '#c8322c', '#ffffff'] }], 'ring'] });      // 두 눈의 붉은 빛
S('buzz', { c: ['#ff5a5a', '#7a4fa8', '#ffffff'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['beam', { w: 2.2 }], ['palm', { g: 'hand', n: 1, c: ['#f4f0e8', '#3f8a4a', '#ffffff'] }], [['beam', { w: 3, n: 2, gap: 3 }], ['spark', { n: 4 }]]],
  aw: { c: ['#ff9a9a', '#3f8a4a', '#ffffff'], add: [['star', { n: 2 }]] }, crit: [['beam', { w: 4 }], 'ring'] });      // 손목의 빨간 광선
S('tinker', { c: ['#fff6a0', '#3f8a4a', '#ffffff'], snd: 'holy', body: 'float', hit: 'star',
  hits: [['swarm', { g: 'star', n: 4, gs: 0.55 }], ['orb', { r: 2.4 }], [['swarm', { g: 'star', n: 6, gs: 0.6 }], ['star', { n: 5 }]]],
  aw: { c: ['#ffffd8', '#7ac45a', '#ffffff'], add: [['butterfly', { n: 2 }]] }, crit: [['pulse', { n: 2, r: 8 }], 'star'] });      // 반짝이는 가루
// ── 새 비병 열 명 ──
S('carol', { c: ['#ffd84a', '#c8322c', '#fffbe0'], snd: 'laser', body: 'float', strike: 'Fist', hit: 'star',
  hits: [['fist', { c: ['#ffd84a', '#c8322c', '#ffffff'] }], ['beam', { w: 3.5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], [['beam', { w: 5, c: ['#ffe98a', '#d8a020', '#ffffff'] }], ['star', { n: 4 }]]],
  aw: { c: ['#fff6c8', '#e0a020', '#ffffff'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 10, c: ['#ffd84a', '#c8322c', '#ffffff'] }], 'star'] });      // 별빛 주먹, 주먹에서 나가는 빛
S('storm', { c: ['#e8f6ff', '#3a3a58', '#fff6a0'], snd: 'zap', body: 'float', hit: 'flash',
  hits: [['zap', { w: 1.6, jit: 5 }], ['gust', { r: 8, c: ['#bfe4ff', '#3a3a58', '#ffffff'] }], [['zap', { n: 2, w: 1.8 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffffff', '#2a2a48', '#bfe4ff'], add: [['drop', { n: 2 }]] }, crit: [['zap', { n: 3, w: 2.4 }], 'crack'] });      // 손끝의 번개와 바람
S('kara', { c: ['#8ab8ff', '#c8322c', '#ffffff'], snd: 'wind', body: 'dash', strike: 'Fist', hit: 'pow',
  hits: [['dash', { n: 1, w: 3 }], ['fist', { c: ['#2f6fe0', '#c8322c', '#ffffff'] }], [['fist', { gs: 1.05, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], ['frost', { n: 3 }]]],
  aw: { c: ['#bfd8ff', '#c8322c', '#ffffff'], add: [['eyebeam', { w: 2, c: ['#ff6a4a', '#a81c1c', '#ffffff'] }]] }, crit: [['fist', { gs: 1.2, c: ['#2f6fe0', '#c8322c', '#ffffff'] }], 'crack'] });      // 곧장 날아든 주먹, 막타에 얼리는 입김
S('marco', { c: ['#4ad8ff', '#1f5aa8', '#f2e05a'], snd: 'fire', body: 'hop', hit: [['ember', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]],
  hits: [['kick', { c: ['#8ae8ff', '#1f5aa8', '#ffffff'] }], ['fire', { gs: 0.75, c: ['#4ad8ff', '#1f5aa8', '#f2e05a'] }], [['kick', { r: 12 }], ['feather', { n: 3, c: ['#4ad8ff', '#1f5aa8', '#ffffff'] }]]],
  aw: { c: ['#8ae8ff', '#2f7ad8', '#f2e05a'], s: 1.08 }, crit: [['pulse', { n: 2, r: 9 }], 'feather'] });      // 푸른 불꽃 발차기
S('boba', { c: ['#ff9a3a', '#4a6b52', '#fff2c8'], snd: 'gun', body: 'back', hit: 'spark',
  hits: [['bullet', { n: 1, muz: 3 }], ['fire', { gs: 0.65 }], [['throw', { g: 'rocket', gs: 0.8, h: 4 }], ['blast', { r: 8, d: 0.08 }]]],
  aw: { c: ['#ffc87a', '#2a3a2e', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['throw', { g: 'rocket', gs: 1, h: 4 }], 'blast'] });      // 블래스터, 손목 불, 손목 로켓
S('tatsumaki', { c: ['#7af08a', '#1f6a3a', '#e8ffe8'], snd: 'mind', body: 'still', hit: 'chip',
  hits: [['grip', { r: 8 }], ['throw', { g: 'rock', gs: 0.7, spin: 1, h: 10 }], [['grip', { r: 11, n: 3 }], ['chip', { n: 5 }]]],
  aw: { c: ['#b8ffc8', '#2f8a48', '#ffffff'], add: [['ring', { n: 1, c: ['#7af08a', '#1f6a3a', '#ffffff'] }]] }, crit: [['spin', { r: 13, n: 3 }], 'chip'] });      // 손가락 하나로 조이고 비튼다
S('hange', { c: ['#e6ecf2', '#6a4a2c', '#ffffff'], snd: 'blade', body: 'dash', hit: [['slit', {}], ['page', { n: 1 }]],
  hits: [['cut', { a: -30, w: 2.4 }], ['whip', { w: 1.2, amp: 4, c: ['#c9d2e4', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.85, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 7, d: 0.1, c: ['#ffb45a', '#c8401a', '#ffffff'] }]]],
  aw: { c: ['#ffffff', '#3f6b42', '#e8ffe8'], add: [['smoke', { n: 2 }]] }, crit: [['spear', { gs: 1, c: ['#c9d2e4', '#4a4a58', '#ffb45a'] }], ['blast', { r: 10, c: ['#ffb45a', '#c8401a', '#ffffff'] }]] });      // 칼, 줄, 막타에 늦게 터지는 뇌창
S('kaitokid', { c: ['#ffffff', '#c8322c', '#3a6fd0'], snd: 'paper', body: 'float', hit: 'card',
  hits: [['card', { gs: 0.85 }], ['bullet', { n: 1, muz: 1.6, c: ['#ffffff', '#3a6fd0', '#ffffff'] }], [['card', { n: 3, gap: 4 }], ['smoke', { n: 3, c: '#e8e8e8' }]]],
  aw: { c: ['#fff6c8', '#c8322c', '#3a6fd0'], add: [['feather', { n: 2, c: ['#ffffff', '#c8c8c4', '#ffffff'] }]] }, crit: [['card', { n: 4, gap: 3 }], 'smoke'] });      // 카드 총과 연기
S('gohan', { c: ['#f2e05a', '#6a4a9a', '#ffffff'], snd: 'zap', body: 'lean', strike: 'Fist', hit: 'pow',
  hits: [['fist', { c: ['#f0c8a0', '#6a4a9a', '#ffffff'] }], ['kick', { c: ['#c8a8f0', '#4a2f6a', '#ffffff'] }], [['beam', { w: 6 }], ['ring', { d: 0.07 }]]],
  aw: { c: ['#e8f8ff', '#9fe8ff', '#ffffff'], add: [['flash', { n: 2 }]] }, crit: [['beam', { w: 7 }], 'blast'] });      // 도복의 주먹과 발, 막타에 노란 빛줄기
S('ulquiorra', { c: ['#4ad86a', '#0e2a16', '#d8ffe0'], snd: 'dark', body: 'still', hit: 'shard',
  hits: [['beam', { w: 2.6 }], ['jab', { c: ['#eef0ec', '#3a3a48', '#ffffff'] }], [['spear', { gs: 0.9 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#9affb0', '#16161e', '#ffffff'], add: [['bat', { n: 2 }]] }, crit: [['beam', { w: 4.5 }], ['spear', { gs: 1 }]] });      // 손끝의 초록 빛, 막타에 번개 창
})();
