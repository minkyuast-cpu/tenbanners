// 창병 39명의 평타. 관우는 본보기(hitfx.js)에 있어 여기 없다.
//   그 사람이 드는 것, 싸우는 버릇, 대표 빛깔을 첫 조각에 담는다. 1타 · 2타는 가볍게, 막타는 조금 무겁게, 큰 것은 막타와 치명타에만.
//   각성은 빛깔이나 덧조각 하나로만 바꾼다. 글자, 숫자, 가슴 문양은 그리지 않는다.
(function () { 'use strict'; var H = DS.HITFX; if (!H || !H.set) return; var S = H.set;
var GOLD = ['#ffe08a', '#a8742a', '#fffbe8'], POI = ['#9af07a', '#2f6a2a', '#eaffd8'], FIRE = ['#ffb048', '#b8402a', '#fff4c8'], ICE = ['#c8f0ff', '#2a5a8a', '#ffffff'];
// ── 삼국지와 옛 장수 ──
// 조자룡: 흰 갑옷과 은빛 창, 홀로 꿰뚫고 달린다
S('zhaoyun', { c: ['#e4ecff', '#26407e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['stab', { g: 'spear', len: 22, w: 3.4, glow: 1 }], ['stab', { a: -14, len: 20, w: 3.2, glow: 1 }], [['dash', { n: 3, over: 6 }], ['stab', { len: 26, w: 3.4, d: 0.05 }]]],
  aw: { c: ['#fff6d8', '#5a7ac8', '#ffffff'], add: [['ring', { n: 2, sp: 0.8 }]] }, crit: [['pow', { n: 4 }]] });
// 레오니다스: 청동 방패로 밀치고 그 틈으로 찌른다
S('leonidas', { c: ['#e8c070', '#8a2a24', '#fff6d8'], snd: 'heavy', body: 'lean', hit: 'chip',
  hits: [['bash', { g: 'shield', gs: 0.85 }], ['stab', { g: 'spear', len: 18, a: 8 }], [['bash', { gs: 0.95, rch: 6 }], ['stab', { len: 22, d: 0.06 }]]],
  aw: { add: [['spark', { n: 3, c: ['#ffe0a0', '#a8202a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });
// 장비: 구불구불한 장팔사모와 호령
S('zhangfei', { c: ['#d0d0e0', '#2a2a36', '#ffffff'], snd: 'roar', body: 'pull', hit: 'crack',
  hits: [['whip', { g: 'spear', amp: 5, w: 2.4 }], ['pulse', { n: 2, r: 8 }], [['stab', { len: 24, w: 4 }], ['pulse', { n: 3, r: 9, d: 0.04 }]]],
  aw: { c: ['#f0e0c0', '#3a2a22', '#ffffff'], add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });
// 항우: 땅을 들어 올리듯 내리찍는 패왕
S('xiangyu', { c: ['#ff8a6a', '#2a1a24', '#ffe0d0'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['smash', { g: 'halberd', h: 12 }], ['wide', { r: 13, a: 10, w: 4.4 }], [['smash', { g: 'halberd', h: 14, gs: 1.1 }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3 }]] }, crit: [['crack', { n: 6 }]] });
// 아킬레우스: 금빛 창을 쉬지 않고 꽂는다
S('achilles', { c: ['#ffe08a', '#a8282e', '#ffffff'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 3, len: 18 }], ['stab', { g: 'spear', a: -8, len: 20 }], [['flurry', { n: 5, len: 20 }], ['star', { n: 2 }]]],
  aw: { c: ['#fff0b0', '#c8282e', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['pow', { n: 4 }]] });
// 권율: 행주치마의 돌을 던지고 창으로 막는다
S('gwonyul', { c: ['#c8d0e8', '#2f4f8a', '#ffffff'], snd: 'wood', body: 'lean', hit: 'chip',
  hits: [['throw', { g: 'rock', gs: 0.9, h: 6 }], ['stab', { g: 'spear', len: 18, c: ['#dfe6f0', '#2f4f8a', '#fff'] }], [['drop', { g: 'rock', gs: 1, n: 2, gap: 6 }], ['chip', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#e0443c', '#7a1a1a', '#fff'] }]] }, crit: [['crack', { n: 4 }]] });
// ── 만화와 영화 ──
// 흰 수염: 큰 언월도와 금이 가는 하늘
S('hector', { c: ['#f4f0e4', '#8a7a5a', '#ffffff'], snd: 'boom', body: 'pull', hit: 'crack',
  hits: [['axe', { g: 'halberd', r: 12 }], ['palm', { n: 2, r: 9 }], [['fist', { gs: 0.95, y: 3 }], ['crack', { n: 5 }], ['pulse', { n: 2, r: 10, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#b8a070', '#fff8e0'], add: [['shard', { n: 3 }]] }, crit: [['blast', { r: 11 }]] });
// 젠인 마키: 저주 깃든 창을 짧고 빠르게
S('lancelot', { c: ['#a8b8e8', '#1a1d2e', '#ffffff'], snd: 'blade', body: 'dash', hit: 'slit',
  hits: [['nick', { a: -30, w: 3.4, glow: 1 }], ['stab', { g: 'spear', len: 24, w: 2.6 }], [['dash', { n: 2, over: 6 }], ['cut', { a: 20, len: 24 }]]],
  aw: { c: ['#e0e8ff', '#3a2a5a', '#ffffff'], add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });
// 에렌 예거: 두 칼로 엇갈려 베다 거인의 주먹
S('spartacus', { c: ['#d8e8e0', '#3a6a4a', '#ffffff'], snd: 'blade', body: 'hop', hit: 'slit',
  hits: [['cross', { len: 22 }], ['slash', { a: 20, flip: 1 }], [['fist', { gs: 0.95, y: 3, c: ['#f0c8a0', '#8a5a3a', '#fff'] }], ['crack', { n: 4 }]]],
  aw: { add: [['ember', { n: 3, c: ['#ffd080', '#c84a2a', '#fff'] }]] }, crit: [['pow', { n: 4 }]] });
// 바람결: 풀잎을 단 창과 바람
S('baram', { c: ['#c8f08a', '#315345', '#ffffff'], snd: 'wind', body: 'lean', hit: 'leaf',
  hits: [['gust', { r: 7 }], ['stab', { g: 'spear', len: 20, c: ['#e0f0d0', '#315345', '#fff'] }], [['cut', { a: 0, len: 28 }], ['leaf', { n: 5 }]]],
  aw: { c: ['#ffe890', '#3a6a3a', '#ffffff'], add: [['petal', { n: 2 }]] }, crit: [['leaf', { n: 6, sp: 1.2 }]] });
// 이노스케: 들쭉날쭉한 두 칼로 할퀴며 들이받는다
S('tanjiru', { c: ['#a8c8f0', '#3a4a6a', '#ffffff'], snd: 'roar', body: 'low', hit: 'slit',
  hits: [['claw', { n: 2, a: -20 }], ['cross', { len: 20, a: 30 }], [['dash', { n: 2, over: 8 }], ['claw', { n: 3, a: 10, d: 0.05 }]]],
  aw: { add: [['chip', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });
// 로키: 단검을 던지고 홀창으로 찌른다. 막타는 가짜가 둘
S('rokki', { c: ['#9ae8a0', '#1f4a2a', '#f7c75b'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['knife', { n: 2, gap: 4 }], ['stab', { g: 'spear', len: 18, c: GOLD }], [['orb', { r: 3, n: 2 }], ['knife', { n: 2, d: 0.05 }]]],
  aw: { c: ['#c8ffb0', '#2a5a2a', '#ffe08a'], add: [['smoke', { n: 2 }]] }, crit: [['shard', { n: 5 }]] });
// 아쿠아맨: 주황 비늘과 삼지창, 물살
S('akua', { c: ['#ffb05a', '#2f7a5a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['stab', { g: 'trident', len: 22 }], ['water', { w: 4 }], [['stab', { g: 'trident', len: 26 }], ['bubble', { n: 4 }]]],
  aw: { c: ['#ffd070', '#2f8a6a', '#ffffff'], add: [['bubble', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });
// 음바쿠: 나무 봉을 크게 돌리고 땅을 구른다
S('mbaku', { c: ['#d8b080', '#3a2d26', '#fff4e0'], snd: 'wood', body: 'pull', hit: 'chip',
  hits: [['swing', { g: 'staff', r: 10 }], ['smash', { g: 'staff', h: 12 }], [['stomp', {}], ['pulse', { n: 2, r: 8 }]]],
  aw: { add: [['snow', { n: 2 }]] }, crit: [['crack', { n: 4 }]] });
// 슈리: 손등 대포의 푸른 빛
S('shuri', { c: ['#a8d8ff', '#3a2a5a', '#ffffff'], snd: 'laser', body: 'back', hit: 'flash',
  hits: [['beam', { w: 3 }], ['palm', { n: 2, r: 8 }], [['blast', { r: 8, y: 3 }], ['flash', { n: 3 }]]],
  aw: { c: ['#d0b8ff', '#22222c', '#ffffff'], add: [['shard', { n: 2 }]] }, crit: [['ring', { n: 3 }]] });
// 갬빗: 빛나는 카드와 봉
S('gambit', { c: ['#ff8ad0', '#6a1a4a', '#ffffff'], snd: 'paper', body: 'back', hit: 'card',
  hits: [['card', { n: 2, gap: 4 }], ['swing', { g: 'staff', r: 10, c: ['#c8a070', '#4a2a1a', '#fff'] }], [['card', { n: 3 }], ['blast', { r: 7, y: 3, d: 0.06 }]]],
  aw: { add: [['ember', { n: 2, c: ['#ff8ad0', '#6a1a4a', '#fff'] }]] }, crit: [['blast', { r: 10 }]] });
// 카이도: 쇠몽둥이와 번개
S('kaido', { c: ['#c8a8ff', '#3a2a5a', '#ffe86a'], snd: 'heavy', body: 'pull', hit: 'flash',
  hits: [['swing', { g: 'club', r: 12 }], ['zap', { n: 2 }], [['smash', { g: 'club', h: 14, gs: 1.1 }], ['flash', { n: 3 }]]],
  aw: { c: ['#ffb048', '#5a2a3a', '#ffe86a'], add: [['flame', { n: 2 }]] }, crit: [['crack', { n: 5 }]] });
// 사보: 용의 발톱으로 할퀴고 불을 던진다
S('sabo', { c: FIRE, snd: 'fire', strike: 'Fist', body: 'lean', hit: 'ember',
  hits: [['claw', { n: 3, a: -10 }], ['fire', { gs: 1 }], [['fist', { gs: 1.1 }], ['flame', { n: 4 }]]],
  aw: { c: ['#ffd060', '#2f4fa8', '#fff8d8'], add: [['flame', { n: 2 }]] }, crit: [['blast', { r: 10 }]] });
// 슈타르크: 떨리는 손으로 내리치는 큰 도끼
S('stark', { c: ['#ff9a7a', '#5a1a1a', '#ffffff'], snd: 'heavy', body: 'low', hit: 'chip',
  hits: [['axe', { g: 'axe', r: 11 }], ['rise', { r: 11, w: 4 }], [['smash', { g: 'axe', h: 13 }], ['crack', { n: 4 }]]],
  aw: { c: ['#ffc070', '#7a2a1a', '#ffffff'], add: [['spark', { n: 3 }]] }, crit: [['pow', { n: 5 }]] });
// 쿠치키 뱌쿠야: 칼이 꽃잎으로 흩어진다
S('byakuya', { c: ['#ffc8e0', '#22222c', '#ffffff'], snd: 'blade', body: 'still', hit: 'petal',
  hits: [['swarm', { g: 'petal', n: 5, gs: 0.8 }], ['cut', { a: -20, len: 24 }], [['swarm', { g: 'petal', n: 7, gs: 0.9 }], ['petal', { n: 5 }]]],
  aw: { add: [['slit', { n: 2 }]] }, crit: [['petal', { n: 8, sp: 1.2 }]] });
// 에드워드 엘릭: 쇠 팔로 치고 손뼉 치면 돌창이 솟는다
S('edward', { c: ['#ff8a6a', '#22222c', '#f7e08a'], snd: 'heavy', strike: 'Fist', body: 'lean', hit: 'chip',
  hits: [['jab', { c: ['#dfe6f0', '#5a6478', '#fff'] }], ['spike', { n: 2, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], [['spike', { n: 4, g: 'thorn', c: ['#c8b8a0', '#5a4a3a', '#fff'] }], ['flash', { n: 3, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]]],
  aw: { add: [['flash', { n: 2, c: ['#a8e0ff', '#2a5a8a', '#fff'] }]] }, crit: [['chip', { n: 6 }]] });
// 엘빈 스미스: 두 칼을 들고 앞장서 베어 나간다
S('erwin', { c: ['#e8f0d0', '#4a6b52', '#ffffff'], snd: 'blade', body: 'dash', hit: ['slit', ['feather', { n: 2, c: ['#f4f0e8', '#4a6b52', '#fff'] }]],
  hits: [['slash', { a: -30 }], ['slash', { a: 30, flip: 1 }], [['dash', { n: 2, over: 6 }], ['cross', { len: 22, d: 0.05 }]]],
  aw: { c: ['#fff0c8', '#4a6b52', '#ffffff'], add: [['feather', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });
// 성진우: 그림자 단검을 엇갈려 그는다
S('jinwoo', { c: ['#b08aff', '#14141f', '#ffffff'], snd: 'dark', body: 'dash', hit: [['smoke', { n: 2, gs: 0.8 }]],
  hits: [['nick', { a: -40 }], ['knife', { n: 2, gap: 3, c: ['#d0b8ff', '#22183a', '#fff'] }], [['dash', { n: 3 }], ['cross', { len: 20, d: 0.05 }]]],
  aw: { c: ['#d0b8ff', '#22183a', '#ffffff'], add: [['smoke', { n: 3, c: ['#7a5ad8', '#14141f', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });
// 밤: 빛나는 바늘을 곧게 찌른다
S('bam', { c: ['#e8f0ff', '#2a2a3a', '#8ac8ff'], snd: 'mind', body: 'lean', hit: 'shard',
  hits: [['stab', { len: 24, w: 1.6, glow: 1 }], ['pulse', { n: 2, r: 7 }], [['beam', { w: 3 }], ['shard', { n: 3 }]]],
  aw: { c: ['#a8e0ff', '#1a1a2a', '#ffffff'], add: [['petal', { n: 2, c: ['#8ac8ff', '#2a4a8a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });
// 차현수: 날개로 바뀐 팔로 할퀴고 휩쓴다
S('hyunsu', { c: ['#c8a8ff', '#22222c', '#ffffff'], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['claw', { n: 3, a: 20, r: 10 }], ['wide', { r: 12, a: -10 }], [['spin', { r: 13 }], ['feather', { n: 3, c: ['#3a3a48', '#14141f', '#c8a8ff'] }]]],
  aw: { add: [['smoke', { n: 2 }]] }, crit: [['slit', { n: 3 }]] });
// 로빈: 긴 봉으로 찌르고 뛰어 찬다
S('robin', { c: ['#ffd84a', '#c8322c', '#ffffff'], snd: 'wood', body: 'hop', hit: 'pow',
  hits: [['stab', { g: 'staff', len: 20 }], ['kick', {}], [['swing', { g: 'staff', r: 11 }], ['pow', { n: 3 }]]],
  aw: { add: [['star', { n: 2 }]] }, crit: [['pow', { n: 5 }]] });
// 만달로리안: 쇠 창을 휘두르고 짧게 쏜다
S('mando', { c: ['#dfe6f0', '#5a6478', '#ffffff'], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['swing', { g: 'spear', r: 11 }], ['bullet', { n: 1 }], [['smash', { g: 'spear', h: 12 }], ['spark', { n: 4 }]]],
  aw: { add: [['ring', { n: 2, c: ['#c8d0e0', '#5a6478', '#fff'] }]] }, crit: [['spark', { n: 6 }]] });
// 프로도: 푸르게 빛나는 작은 칼
S('frodo', { c: ['#a8d8ff', '#3f6a3a', '#ffffff'], snd: 'blade', body: 'lean', hit: 'star',
  hits: [['nick', { a: -20, glow: 1 }], ['stab', { g: 'sword', len: 16 }], [['cut', { a: -40, glow: 1 }], ['star', { n: 2 }]]],
  aw: { c: ['#d8f0ff', '#3f6a3a', '#fff8c8'], add: [['ring', { n: 2, c: GOLD }]] }, crit: [['star', { n: 4 }]] });
// ── 새로 온 열 명 ──
// 오코예: 비브라늄 창을 앞세운 짧은 돌진
S('okoye', { c: ['#ff8a6a', '#6e1a1e', '#f7e08a'], snd: 'blade', body: 'dash', hit: 'spark',
  hits: [['stab', { g: 'spear', len: 24, w: 2.8 }], ['rise', { r: 11 }], [['stab', { g: 'spear', len: 26 }], ['ring', { n: 2, c: GOLD }]]],
  aw: { add: [['shard', { n: 2, c: ['#b8a8ff', '#4a3a8a', '#fff'] }]] }, crit: [['spark', { n: 5, c: GOLD }]] });
// 오베린 마르텔: 창을 돌리고 독 묻은 끝으로 찌른다
S('oberyn', { c: ['#f0d060', '#7a4a1a', '#ffffff'], snd: 'blade', body: 'spin', hit: ['slit', ['bubble', { n: 2, c: POI }]],
  hits: [['spin', { r: 11, n: 2 }], ['stab', { g: 'spear', len: 22, c: POI }], [['flurry', { n: 3, c: POI }], ['bubble', { n: 3, c: POI }]]],
  aw: { add: [['bubble', { n: 2, c: POI }]] }, crit: [['bubble', { n: 5, c: POI }]] });
// 샬롯 카타쿠리: 하얀 떡 주먹과 삼지창, 떨어지는 떡
S('katakuri', { c: ['#f4f0e8', '#a8323a', '#ffffff'], snd: 'rubber', strike: 'Fist', body: 'still', hit: 'smoke',
  hits: [['fist', { gs: 1.1 }], ['stab', { g: 'trident', len: 22, c: ['#c8c8d8', '#3a3a48', '#fff'] }], [['drop', { g: 'fist', gs: 1, n: 2, gap: 6 }], ['smoke', { n: 3 }]]],
  aw: { add: [['ring', { n: 2, c: ['#ff5a5a', '#7a1a1a', '#fff'] }]] }, crit: [['smoke', { n: 5 }]] });
// 다스 몰: 붉은 양날 칼이 바퀴처럼 돈다
S('maul', { c: ['#ff5a4a', '#5a1010', '#ffe0d8'], snd: 'laser', body: 'spin', hit: 'slit',
  hits: [['spin', { r: 12, n: 2, w: 2.6 }], ['cut', { a: 30, glow: 1 }], [['cross', { len: 24, glow: 1 }], ['spin', { r: 14, d: 0.05 }]]],
  aw: { c: ['#ff7a6a', '#3a0808', '#ffffff'], add: [['ember', { n: 2 }]] }, crit: [['slit', { n: 4 }]] });
// 아바라이 렌지: 마디 칼이 뱀처럼 늘어나고 막타는 뼈 뱀
S('renji', { c: ['#e8e8f0', '#c8322c', '#ffffff'], snd: 'chain', body: 'pull', hit: 'slit',
  hits: [['whip', { g: 'sword', amp: 6, w: 2.2 }], ['cut', { a: -20, len: 24 }], [['chain', { g: 'skull', gs: 0.75, y: 3 }], ['bone', { n: 3 }]]],
  aw: { c: ['#f0e4c8', '#c8322c', '#ffffff'], add: [['bone', { n: 2 }]] }, crit: [['bone', { n: 5 }]] });
// 오션 마스터: 삼지창을 휘두르고 물기둥을 세운다
S('orm', { c: ['#8ae0f8', '#1e3a6a', '#ffffff'], snd: 'water', body: 'lean', hit: 'drop',
  hits: [['swing', { g: 'trident', r: 11 }], ['water', { w: 3.6, amp: 3 }], [['pillar', { h: 22, w: 6 }], ['bubble', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#2a4a8a', '#ffffff'], add: [['drop', { n: 2 }]] }, crit: [['drop', { n: 6 }]] });
// 엔도르시 자하드: 신수를 두른 몸으로 차고 꿰뚫는다
S('endorsi', { c: ['#a8d8ff', '#4a3a8a', '#ffffff'], snd: 'wind', strike: 'Fist', body: 'dash', hit: 'star',
  hits: [['front', {}], ['kick', {}], [['dash', { n: 3, over: 6 }], ['star', { n: 3 }]]],
  aw: { c: ['#c8f0ff', '#7a5ab8', '#ffffff'], add: [['ring', { n: 2 }]] }, crit: [['star', { n: 5 }]] });
// 세일러 새턴: 긴 낫창과 조용한 벽
S('saturn', { c: ['#d8c8ff', '#3a1e5a', '#ffffff'], snd: 'mind', body: 'still', hit: 'shard',
  hits: [['scythe', { g: 'scythe', r: 11 }], ['pulse', { n: 2, r: 8 }], [['scythe', { g: 'scythe', r: 13, flip: 1 }], ['ring', { n: 2, sp: 0.8 }]]],
  aw: { c: ['#e8d8ff', '#4a2a7a', '#ffffff'], add: [['feather', { n: 2, c: ['#e8d8ff', '#6a4a9a', '#fff'] }]] }, crit: [['shard', { n: 4 }]] });
// 폴나레프: 은빛 기사가 가는 칼로 눈 깜짝할 새 찌른다
S('polnareff', { c: ['#e8ecf8', '#5a6078', '#c8b8f0'], snd: 'blade', body: 'rapid', hit: 'spark',
  hits: [['flurry', { n: 4, len: 20, w: 1.6 }], ['stab', { g: 'sword', len: 22, w: 1.6 }], [['rush', { g: 'sword', n: 5, gs: 0.8 }], ['star', { n: 3 }]]],
  aw: { add: [['shard', { n: 2 }]] }, crit: [['star', { n: 5 }]] });
// 나이트 킹: 얼음 창과 서리
S('nightking', { c: ICE, snd: 'ice', body: 'still', hit: 'frost',
  hits: [['stab', { g: 'spear', len: 22, c: ['#e0f8ff', '#3a5a7a', '#fff'] }], ['ice', {}], [['spike', { g: 'shard', n: 3 }], ['frost', { n: 4 }]]],
  aw: { c: ['#e0f8ff', '#1e2a40', '#5ac8ff'], add: [['snow', { n: 2 }]] }, crit: [['frost', { n: 6 }]] });
})();
