// 궁병 39명의 평타 (틀은 hitfx.js · 안내는 docs/hero100/HITFX.md). 리자는 본보기라 hitfx.js 에 있다.
//   활은 화살, 총은 총알, 던지는 사람은 제 물건을 던진다. 첫 조각에 그 사람이 드는 것과 빛깔을 싣고,
//   막타에는 필살기를 줄인 한 수를 둔다. 각성은 빛깔과 덧조각 하나만 바꾼다.
(function () { 'use strict'; var S = DS.HITFX && DS.HITFX.set; if (!S) return;
var W = '#ffffff';
// ── 옛 이야기와 역사 ──
// 칭기즈 칸: 말 위에서 둘씩 쏘는 화살, 초원의 바람이 따라온다
S('genghis', { c: ['#cfe0f0', '#3a5a8a', W], snd: 'wind', body: 'back', hit: [['feather', { n: 2 }]],
  hits: [['arrow', { n: 2, gap: 3 }], [['gust', { r: 6 }], ['arrow', { n: 2, gap: 3, d: 0.04, y: -3 }]], [['arrow', { n: 3, gap: 3 }], ['gust', { r: 7, d: 0.05 }]]],
  aw: { c: ['#a8d0ff', '#2a4a8a', W], add: [['gust', { r: 5, d: 0.04 }]] }, crit: [['ring', {}], ['feather', { n: 4 }]] });
// 로빈 후드: 숲빛 화살이 꽂히고 막타에서 갈라진다. 치명타엔 빼앗은 금화
S('robinhood', { c: ['#a8e080', '#2f6a2a', W], body: 'back', hit: [['leaf', { n: 2 }]],
  hits: [['arrow', { len: 12, wood: '#8a5a2a' }], [['arrow', { len: 12, wood: '#8a5a2a', g: 'leaf', gs: 0.6, y: -3 }], ['leaf', { n: 2, d: 0.05 }]], [['arrow', { len: 14, w: 2 }], ['arrow', { len: 8, d: 0.06, y: -5 }]]],
  aw: { c: ['#d8f0a0', '#3a7a2a', W], add: [['leaf', { n: 2, d: 0.05 }]] }, crit: [['coin', { n: 3 }]] });
// 장영실: 불화살 수레의 작은 불화살, 막타엔 하늘에서 떨어진다
S('jangyeongsil', { c: ['#ffb070', '#c84a2a', '#fff0d0'], snd: 'fire', body: 'back', hit: [['ember', { n: 3 }]],
  hits: [['throw', { g: 'rocket', gs: 0.7, h: 4, tr: 1 }], ['throw', { g: 'rocket', gs: 0.7, h: 8, n: 2, gap: 3, tr: 1 }], [['drop', { g: 'rocket', gs: 0.7, n: 3, gap: 5, h: 24 }], ['ember', { n: 4, d: 0.1 }]]],
  aw: { c: ['#ffd890', '#e06a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['blast', { r: 9 }]] });
// 주몽: 길게 꿰뚫는 금빛 화살 한 대
S('jumong', { c: ['#fff0c0', '#b8862a', W], body: 'back', hit: [['shard', { n: 2 }]],
  hits: [['arrow', { len: 16, w: 2 }], ['arrow', { len: 16, w: 2, y: -3 }], [['dash', { n: 1, over: 14, w: 2 }], ['arrow', { len: 20, d: 0.03 }]]],
  aw: { c: ['#ffe070', '#c08a1a', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });
// 최무선: 화약. 불덩이를 던지고 막타에 포탄이 터진다
S('choemuseon', { c: ['#ff9a4a', '#8a3a1a', '#ffe0a0'], snd: 'boom', body: 'back', hit: [['smoke', {}], ['ember', { n: 2 }]],
  hits: [['bomb', { h: 8 }], ['throw', { g: 'flame', gs: 0.8, h: 6 }], [['bomb', { h: 14, n: 2, gap: 4 }], ['blast', { r: 9, d: 0.12 }]]],
  aw: { c: ['#ffc060', '#a84a1a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['crack', {}]] });
// 양만춘: 성 위에서 쏘는 붉은 깃 화살, 막타엔 성돌이 떨어진다
S('yangmanchun', { c: ['#ffc8a0', '#a8322c', W], body: 'still', hit: [['chip', { n: 3 }]],
  hits: [['arrow', { len: 11, w: 1.8, wood: '#5a3a2a' }], ['arrow', { len: 11, w: 1.8, wood: '#5a3a2a', flip: 1 }], [['drop', { g: 'rock', gs: 0.8, h: 24 }], ['chip', { n: 4, d: 0.08 }]]],
  aw: { c: ['#ffe0b0', '#c84a2a', W], add: [['chip', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['pow', {}]] });
// 이야기 속 궁수 ──
// 레골라스: 은빛 화살을 쉬지 않고 연달아
S('legolas', { c: ['#e0f4d8', '#4a7a5a', W], body: 'rapid', hit: [['leaf', { n: 2, c: ['#c8f0a0', '#4a7a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 2, len: 9 }], ['arrow', { n: 3, gap: 2, len: 9 }], [['cross', { len: 16, w: 2, c: ['#e8f0f0', '#4a6a6a', W] }], ['arrow', { n: 3, gap: 2, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a9a7a', '#e8fff0'], add: [['shard', { n: 2 }]] }, crit: [['ring', {}], ['leaf', { n: 4 }]] });
// 링크: 푸른 빛 화살, 맞은 자리에 시간이 멈춘 네모
S('link', { c: ['#9adcff', '#2a6a9a', W], body: 'back', hit: [['cube', { n: 3 }]],
  hits: [['arrow', { g: 'shard', gs: 0.6 }], ['arrow', { len: 12, y: -3 }], [['arrow', { len: 14 }], ['ring', { d: 0.06 }]]],
  aw: { c: ['#c8f4ff', '#3a8a6a', W], add: [['cube', { n: 2, d: 0.06 }]] }, crit: [['cube', { n: 5, sp: 1.2 }]] });
// 노을: 붉은 돛 해적단의 불화살
S('nol', { c: ['#ff8a5a', '#a83a2a', '#ffe0b0'], snd: 'fire', body: 'back', hit: [['flame', { n: 2 }]],
  hits: [['arrow', { g: 'flame', gs: 0.7 }], ['arrow', { g: 'flame', gs: 0.7, flip: 1, y: -2 }], [['fire', {}], ['ember', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#c8402a', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['blast', { r: 8 }]] });
// 영희: 고개를 돌린 눈빛. 움직이면 걸린다
S('youngi', { c: ['#ffd8a8', '#e8862a', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2 }]],
  hits: [['eyebeam', { w: 1.8 }], ['pulse', { n: 2, r: 6 }], [['eyebeam', { w: 3 }], ['ring', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#d8424a', W], add: [['petal', { n: 2 }]] }, crit: [['pulse', { n: 3, r: 9 }]] });
// 호크아이: 보라 깃 화살, 막타는 터지는 화살
S('klintu', { c: ['#c8a8f0', '#4a2a78', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11 }], ['arrow', { n: 2, gap: 3 }], [['arrow', { len: 12, g: 'bomb', gs: 0.5 }], ['blast', { r: 7, d: 0.06 }]]],
  aw: { c: ['#ffb070', '#7a2a58', W], add: [['ember', { n: 2, d: 0.06 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });
// 케이트 비숍: 가벼운 보라 화살 여러 대, 무엇이 터질지 모른다
S('kate', { c: ['#e0b0ff', '#6a2a98', W], body: 'hop', hit: [['star', { n: 2 }]],
  hits: [['arrow', { len: 9, w: 1.4 }], ['arrow', { len: 9, w: 1.4, y: -4, g: 'star', gs: 0.6 }], [['arrow', { n: 3, gap: 3, len: 9 }], ['spark', { n: 4, d: 0.06 }]]],
  aw: { c: ['#ffd0f0', '#8a3aa8', W], add: [['star', { n: 2 }]] }, crit: [['heart', { n: 3 }]] });
// 사이클롭스: 안경 너머의 붉은 빛줄기
S('cyclops', { c: ['#ff6a5a', '#8a1a2a', '#ffd0c0'], snd: 'laser', body: 'still', hit: 'pow',
  hits: [['beam', { w: 4 }], ['eyebeam', { w: 2 }], [['beam', { w: 6 }], ['crack', { d: 0.05 }]]],
  aw: { c: ['#ff9a6a', '#a8202a', W], add: [['pow', { d: 0.05 }]] }, crit: [['blast', { r: 8 }]] });
// 아르민: 신호탄을 쏘고, 막타엔 연기 기둥이 선다
S('odysseus', { c: ['#a8f0a0', '#3a6a3a', W], body: 'back', hit: [['smoke', {}]],
  hits: [['orb', { r: 2.6, h: 10 }], ['cut', { a: -30, len: 18, c: ['#d8e0e8', '#5a6a7a', W] }], [['pillar', { h: 22, w: 5 }], ['smoke', { d: 0.06 }]]],
  aw: { c: ['#f0d080', '#8a6a2a', W], add: [['spark', { n: 2 }]] }, crit: [['ring', {}], ['smoke', { n: 3 }]] });
// 이시다 우류: 푸른 빛의 화살이 여러 줄
S('williamtell', { c: ['#e8f4ff', '#4a7ac8', W], snd: 'holy', body: 'still', hit: [['shard', { n: 3 }]],
  hits: [['beam', { w: 1.8 }], ['thread', { n: 3, fan: 6 }], [['beam', { w: 3, n: 3, gap: 3 }], ['shard', { n: 3, d: 0.05 }]]],
  aw: { c: ['#ffffff', '#6a90e0', '#dfefff'], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });
// ── 만화와 영화 ──
// 코난: 손목시계의 마취침, 막타는 공을 찬다
S('gonan', { c: ['#c8d8ff', '#2a3a8a', W], snd: 'pop', body: 'back', hit: [['star', { n: 2 }]],
  hits: [['knife', { gs: 0.7, h: 2 }], ['knife', { gs: 0.7, h: 2, flip: 1 }], [['throw', { g: 'ball', gs: 0.9, h: 4, spin: 1 }], ['pow', { d: 0.1 }]]],
  aw: { c: ['#ffe080', '#2a3a8a', W], add: [['pow', { d: 0.08 }]] }, crit: [['ring', {}], ['star', { n: 4 }]] });
// 옐레나: 찌릿한 침
S('yelena', { c: ['#ffe070', '#3a3a48', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['zap', { w: 1.4, jit: 3 }], ['knife', { gs: 0.7 }], [['zap', { w: 2, n: 2 }], ['flash', { n: 3, d: 0.05 }]]],
  aw: { c: ['#fff0a0', '#5a3a6a', W], add: [['spark', { n: 2 }]] }, crit: [['zap', { w: 2.4, n: 3 }]] });
// 우솝: 새총의 씨앗과 별
S('usopp', { c: ['#c8f080', '#5a8a2a', W], snd: 'pop', body: 'back', hit: [['leaf', { n: 2, c: ['#a8e070', '#4a7a2a', W] }]],
  hits: [['throw', { g: 'star', gs: 0.6, h: 3 }], ['throw', { g: 'leaf', gs: 0.7, h: 5 }], [['throw', { g: 'bomb', gs: 0.7, h: 8 }], ['smoke', { d: 0.12 }]]],
  aw: { c: ['#ffb060', '#a8502a', W], add: [['ember', { n: 2, d: 0.08 }]] }, crit: [['blast', { r: 8 }]] });
// 크리링: 기로 만든 톱날 원반
S('krillin', { c: ['#ffe8a0', '#e8862a', W], snd: 'saw', body: 'back', hit: 'slit',
  hits: [['disc', { gs: 0.8, h: 4 }], ['orb', { r: 2.6 }], [['disc', { gs: 1, h: -6 }], ['slit', { d: 0.08 }]]],
  aw: { c: ['#fff4c0', '#f0a040', W], add: [['slit', { d: 0.06 }]] }, crit: [['saw', { gs: 0.8 }]] });
// 페른: 흔한 공격 마법을 아주 빠르게
S('fern', { c: ['#d0b0ff', '#5a3a9a', W], snd: 'laser', body: 'rapid', hit: [['shard', { n: 2, c: ['#e8d8ff', '#5a3a9a', W] }]],
  hits: [['orb', { r: 2.2, n: 2, gap: 2 }], ['beam', { w: 1.6, n: 2, gap: 3 }], [['orb', { r: 2.6, n: 4, gap: 2 }], ['shard', { n: 3 }]]],
  aw: { c: ['#ffb0d0', '#8a3a7a', W], add: [['star', { n: 1 }]] }, crit: [['ring', {}], ['shard', { n: 5 }]] });
// 쿠기사키 노바라: 못을 날리고 망치로 친다. 막타는 공명
S('nobara', { c: ['#ffb07a', '#a84a2a', W], snd: 'coin', body: 'lean', hit: 'spark',
  hits: [['knife', { n: 3, gap: 3, gs: 0.45 }], ['smash', { g: 'hammer', gs: 0.8, h: 10 }], [['knife', { n: 2, gs: 0.5 }], ['blast', { r: 7, d: 0.08 }]]],
  aw: { c: ['#ff8a8a', '#5a1a3a', '#ffe0e0'], add: [['flash', { n: 2 }]] }, crit: [['crack', {}], ['blast', { r: 8 }]] });
// 하야카와 아키: 여우가 문다, 칼로 마무리
S('aki', { c: ['#ffd090', '#c86a2a', W], snd: 'roar', body: 'lean', hit: 'slit',
  hits: [['bite', { r: 7, dur: 0.12 }], ['cut', { a: -30, len: 22, c: ['#dce4f0', '#3a3a4a', W] }], [['bite', { r: 8, n: 6, dur: 0.12 }], ['slit', { d: 0.05 }]]],
  aw: { c: ['#ffe8c0', '#3a3a5a', W], add: [['smoke', { d: 0.06 }]] }, crit: [['claw', { n: 3 }]] });
// 이누마키 토게: 한마디가 고리가 되어 간다
S('inumaki', { c: ['#e8ecff', '#5a5a98', W], snd: 'mind', body: 'still', hit: [['flash', { n: 2, c: ['#e8ecff', '#5a5a98', W] }]],
  hits: [['pulse', { n: 2, r: 6 }], ['pulse', { n: 3, r: 7 }], [['pulse', { n: 4, r: 8, w: 2 }], ['crack', { d: 0.06 }]]],
  aw: { c: ['#ffe0f0', '#8a4a8a', W], add: [['ring', { d: 0.05 }]] }, crit: [['grip', { r: 9 }]] });
// 쿤: 빛나는 네모 등대
S('khun', { c: ['#a8e8ff', '#2a5ab0', W], snd: 'zap', body: 'back', hit: [['flash', { n: 2 }]],
  hits: [['throw', { g: 'cube', gs: 0.7, h: 10 }], ['beam', { w: 2, c: ['#e0f8ff', '#2a5ab0', W] }], [['drop', { g: 'cube', gs: 0.8, h: 22 }], ['zap', { d: 0.08, w: 1.4 }]]],
  aw: { c: ['#d0f4ff', '#3a6ad0', W], add: [['cube', { n: 2 }]] }, crit: [['cube', { n: 4 }]] });
// 희동이: 젖병과 사탕을 던지고 막타는 깨문다
S('huidong', { c: ['#fff0a0', '#e8862a', W], snd: 'pop', body: 'hop', hit: [['star', { n: 2, c: ['#ffe060', '#e8862a', W] }]],
  hits: [['throw', { g: 'potion', gs: 0.7, h: 8 }], ['throw', { g: 'candy', gs: 0.7, h: 6 }], [['bite', { r: 6, dur: 0.12 }], ['pow', { d: 0.05 }]]],
  aw: { c: ['#ffd0e0', '#e8604a', W], add: [['drop', { n: 2 }]] }, crit: [['bite', { r: 7, n: 8, dur: 0.12 }]] });
// 고니: 화투장을 날린다
S('goni', { c: ['#ff7a6a', '#22222c', W], snd: 'paper', body: 'back', hit: [['card', { n: 2 }]],
  hits: [['card', {}], ['card', { n: 2, gap: 3 }], [['card', { n: 3, gap: 3, spin: 1 }], ['slit', { d: 0.06 }]]],
  aw: { c: ['#ffe080', '#22222c', W], add: [['card', { n: 1 }]] }, crit: [['card', { n: 5, sp: 1.2 }]] });
// 주디: 당근 펜을 던지고 토끼 발로 찬다
S('judy', { c: ['#ffb060', '#2f4fa8', W], snd: 'pop', body: 'hop', hit: 'pow',
  hits: [['throw', { g: 'carrot', gs: 0.8, h: 4 }], ['front', { g: 'foot', gs: 0.8, c: ['#c8c8d0', '#5a5a68', W] }], [['throw', { g: 'carrot', gs: 0.9, h: 2 }], ['pulse', { n: 2, d: 0.06 }]]],
  aw: { c: ['#ffd090', '#3a6ad0', W], add: [['star', { n: 2 }]] }, crit: [['ring', {}], ['star', { n: 3 }]] });
// 캣우먼: 채찍과 손톱, 막타에 주머니가 가벼워진다
S('catwoman', { c: ['#d8d0f0', '#2a2238', W], snd: 'whip', body: 'low', hit: 'slit',
  hits: [['whip', { amp: 6 }], ['claw', { n: 3 }], [['whip', { amp: -8 }], ['coin', { n: 2, d: 0.06 }]]],
  aw: { c: ['#b8f0ff', '#2a2238', W], add: [['shard', { n: 2 }]] }, crit: [['claw', { n: 4 }], ['coin', { n: 3 }]] });
// 닉: 발바닥 얼음과자를 던진다. 값은 이미 받았다
S('nick', { c: ['#ffb0a0', '#3f8a4a', W], snd: 'ice', body: 'back', hit: [['frost', { n: 2 }]],
  hits: [['ice', { gs: 0.7 }], ['throw', { g: 'candy', gs: 0.7, h: 4, c: ['#ff6a5a', '#a8302a', W] }], [['ice', { n: 2 }], ['coin', { n: 3, d: 0.06 }]]],
  aw: { c: ['#ffd0b0', '#2a5a3a', W], add: [['coin', { n: 1 }]] }, crit: [['frost', { n: 5 }]] });
// ── 새 얼굴 ──
// 한 솔로: 빨간 광선총, 먼저 쏜다
S('hansolo', { c: ['#ff6a5a', '#a8202a', '#ffd0c8'], snd: 'laser', body: 'back', hit: 'spark',
  hits: [['bullet', { muz: 1.2 }], ['fist', { c: ['#eac6a4', '#6a4a30', W] }], [['bullet', { n: 3, dur: 0.2 }], ['smoke', { d: 0.08 }]]],
  aw: { c: ['#ff9a7a', '#7a1a2a', W], add: [['smoke', { d: 0.1 }]] }, crit: [['ring', {}], ['spark', { n: 6 }]] });
// 사샤 브라우스: 사냥꾼의 활 두 번씩. 치명타엔 한입 문다
S('sasha', { c: ['#e0c080', '#3e6a3a', W], body: 'back', hit: [['feather', { n: 2, c: ['#e8e0cc', '#6a5a3a', W] }]],
  hits: [['arrow', { n: 2, gap: 3, wood: '#9a6a3a' }], ['knife', { gs: 0.6, h: 2, c: ['#d8dce4', '#4a5a6a', W] }], [['arrow', { n: 3, gap: 3, wood: '#9a6a3a' }], ['leaf', { n: 3, d: 0.06 }]]],
  aw: { c: ['#f0d090', '#2e5a2a', W], add: [['leaf', { n: 2 }]] }, crit: [['bite', { r: 6, dur: 0.1 }], ['leaf', { n: 3 }]] });
// 스타로드: 쌍권총과 음표
S('quill', { c: ['#7ad0ff', '#a8342a', W], snd: 'laser', body: 'float', hit: 'spark',
  hits: [['bullet', { n: 2, muz: 0.8 }], ['note', {}], [['bullet', { n: 4 }], ['note', { n: 2, d: 0.05 }]]],
  aw: { c: ['#a8e8ff', '#c84a3a', W], add: [['note', { n: 1, d: 0.05 }]] }, crit: [['star', { n: 4 }]] });
// 로켓: 큰 총과 폭탄
S('rocket', { c: ['#ffa040', '#3a3a48', '#fff0c0'], snd: 'boom', body: 'back', hit: [['smoke', {}]],
  hits: [['bullet', { w: 2.6, muz: 1.4 }], ['bomb', { h: 10 }], [['beam', { w: 5 }], ['blast', { r: 10, d: 0.06 }]]],
  aw: { c: ['#7ad0ff', '#3a3a48', W], add: [['spark', { n: 2 }]] }, crit: [['blast', { r: 11 }]] });
// 그린 애로우: 꼼수 화살. 그물, 그리고 권투 장갑
S('greenarrow', { c: ['#9aff7a', '#1e4a26', W], body: 'back', hit: 'spark',
  hits: [['arrow', { len: 11, wood: '#5a4028' }], ['arrow', { g: 'web', gs: 0.7 }], [['arrow', { g: 'fist', gs: 0.8 }], ['pow', { d: 0.06 }]]],
  aw: { c: ['#c8ffb0', '#1e4a26', W], add: [['leaf', { n: 2 }]] }, crit: [['web', { gs: 0.9 }]] });
// 아카이 슈이치: 소리 없는 은빛 저격 한 발
S('akai', { c: ['#e0e8ff', '#4a5a7a', W], snd: 'gun', body: 'still', hit: [['shard', { n: 2, c: ['#e0e8ff', '#4a5a7a', W] }]],
  hits: [['bullet', { len: 16, w: 1.4, muz: 0.6 }], ['bullet', { len: 16, w: 1.4, muz: 0.6, y: -2 }], [['dash', { n: 1, over: 20, w: 1.6 }], ['ring', { d: 0.04 }]]],
  aw: { c: ['#ffffff', '#8a9ab8', '#dfe8ff'], add: [['star', { n: 1, d: 0.05 }]] }, crit: [['ring', {}], ['shard', { n: 4 }]] });
// 카모 노리토시: 피 방울과 피의 화살, 막타는 꿰뚫는 피
S('kamo', { c: ['#e83a3a', '#5a0a10', '#ffb0b0'], snd: 'water', body: 'still', hit: [['drop', { n: 3, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]],
  hits: [['orb', { r: 2.2 }], ['arrow', { len: 12, wood: '#c8202a' }], [['beam', { w: 2.4 }], ['drop', { n: 3, d: 0.05, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]]],
  aw: { c: ['#ff5a5a', '#5a0a10', W], add: [['spark', { n: 3, c: ['#ff5a5a', '#5a0a10', '#ffb0b0'] }]] }, crit: [['ring', {}], ['drop', { n: 5, c: ['#e83a3a', '#5a0a10', '#ffb0b0'] }]] });
// 해원맥: 붉은 끈과 명부의 종이, 막타엔 감아 묶는다
S('haewonmaek', { c: ['#e84a4a', '#3a2a5a', '#ffd0d0'], snd: 'dark', body: 'lean', hit: [['page', { n: 2 }]],
  hits: [['whip', { amp: 5, w: 1.6 }], ['page', {}], [['bind', { n: 3 }], ['pulse', { d: 0.06, c: ['#b8a0ff', '#4a3a8a', W] }]]],
  aw: { c: ['#ff6a6a', '#5a3a9a', W], add: [['pulse', { n: 1, c: ['#b8a0ff', '#4a3a8a', W] }]] }, crit: [['grip', { r: 9, c: ['#b8a0ff', '#4a3a8a', W] }]] });
// 텐텐: 쿠나이와 표창, 막타엔 칼이 쏟아진다
S('tenten', { c: ['#e8e8f0', '#b8607a', W], snd: 'blade', body: 'hop', hit: 'spark',
  hits: [['throw', { g: 'kunai', gs: 0.8 }], ['shuriken', { n: 2 }], [['drop', { g: 'sword', gs: 0.8, n: 3, gap: 5 }], ['spark', { n: 4, d: 0.1 }]]],
  aw: { c: ['#f0e4b0', '#c84a3a', W], add: [['ember', { n: 2, d: 0.1 }]] }, crit: [['drop', { g: 'kunai', gs: 0.7, n: 4, gap: 4 }]] });
})();
