// 필살기 대개편 (sk2) 3번 몫의 넷째 묶음: 덴데 · 강감찬 · 왕건 · 최무선 · 척준경 · 죠타로 · 디오 · 폴나레프 · 죠스케 · 라크 · 밤 · 쿤 · 엔도르시
//   설계는 docs/sk2/design-3.json, 만드는 법은 docs/sk2/BUILD.md
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function seq(n, t0, step) { var b = []; for (var i = 0; i < n; i++) b.push(+(t0 + i * step).toFixed(3)); return b; }

// ───────── 덴데: 살림. 두 손을 내밀면 가장 위급한 아군부터 따뜻한 빛이 닿는다 ─────────
K.hero('dende', { arch: 'heal', c: ['#7ae07a', '#0a3a1a', '#fff8d0'],
  base: { name: '두 손의 빛', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.4, 0.95],
    eff: [{ t: 'mend', r: 8, m: 0.7, b: 0 }, { t: 'gauge', v: 30, b: 0 }, { t: 'buff', s: 'atk', p: 15, dur: 10, b: 0 }, { t: 'heal', m: 0.95, b: 1 }],
    desc: '두 손을 내밀자 가장 다친 아군에게 먼저 따뜻한 빛이 닿아 크게 고친다. 이어 빛이 번져 모든 아군을 메운다 (마공의 130%). 행동 게이지 +30, 다 나은 몸으로 10초 동안 공격 +15%.' },
  aw: { name: '신전의 빛', tg: 'self', area: 'all', side: 'ally', fx: 'holy', ic: 'horn', beats: [0.4, 0.9, 1.4],
    eff: [{ t: 'heal', m: 0.5, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'gauge', v: 40, b: 0 }, { t: 'buff', s: 'atk', p: 20, dur: 12, b: 0 }, { t: 'heal', m: 0.6, b: 1 }, { t: 'heal', m: 0.7, b: 2 }],
    desc: '신전의 빛이 세 번 내려 모든 아군을 메우고 (마공의 180%) 나쁜 상태를 푼다. 행동 게이지 +40, 12초 동안 공격 +20%.' } });

// ───────── 강감찬: 장판. 막아 둔 둑을 터뜨려 물길이 땅을 가로지르고 한동안 흐른다 ─────────
K.hero('gangkamchan', { arch: 'field', c: ['#3a9ae8', '#0a2a4a', '#dff4ff'],
  base: { name: '귀주대첩', tg: 'dir', len: 6, fx: 'water', ic: 'wave', beats: [0.4, 0.9],
    zone: { dur: 4, every: 1, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 2 }, { t: 'knock', n: 1 }] },
    eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'atk', b: 0 }, { t: 'status', s: 'wet', dur: 10, b: 0 }, { t: 'dmg', m: 1.4, type: 'magic', stat: 'atk', b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '막아 둔 둑을 터뜨려 직선 6칸에 물살을 두 번 쓸어 보낸다. 모두 260%, 젖게 하고 밀어낸다. 물길이 4초 동안 흘러 그 위의 적은 느려지고 1초마다 한 칸씩 떠밀린다.' },
  aw: { name: '귀주의 물길', tg: 'dir', len: 7, fx: 'water', ic: 'wave', beats: [0.4, 0.7, 1.25],
    zone: { dur: 5, every: 1, k: 'water', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 2 }, { t: 'knock', n: 1 }] },
    eff: [{ t: 'dmg', m: 1.18, type: 'magic', stat: 'atk', b: 0 }, { t: 'status', s: 'wet', dur: 12, b: 0 }, { t: 'dmg', m: 1.18, type: 'magic', stat: 'atk', b: 1 }, { t: 'dmg', m: 1.07, type: 'magic', stat: 'atk', b: 2 },
      { t: 'knock', n: 1, b: 2 }, { t: 'gauge', v: -40, b: 2 }],
    desc: '두 갈래 물살이 직선 7칸을 쓸고 (모두 220%) 모여서 한 번 더 덮친다 (100%). 젖게 하고 밀어내며 게이지를 40 깎는다. 물길이 5초 동안 흘러 적을 느리게 하고 떠민다.' } });

// ───────── 왕건: 군단. 배에서 뛰어내린 수군과 함께 적 한가운데로 상륙한다 ─────────
K.pet('wg_navy', { size: 1.2, name: '수군 병사', base: 'm_pike', sprite: 'sk2_wg_navy', hp: 0.8, c: ['#3a6ac8', '#0a1a3a', '#e8e0c8'] });
K.hero('wanggeon', { arch: 'legion', c: ['#3a6ac8', '#0a1a3a', '#e8e0c8'],
  base: { name: '나주 상륙', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'water', ic: 'wave', beats: [0.4],
    eff: [{ t: 'dmg', m: 1.55, stat: 'atk', b: 0 }, { t: 'wGather', n: 3, far: 1, p: 30, dur: 12, b: 0 }, { t: 'gauge', v: -30, b: 0 },
      { t: 'wPet', pet: 'wg_navy', n: 3, dur: 10, at: 'aim', k: 0.5, ka: 0.4, kh: 0.6, kd: 0.9, cap: 5, b: 0 }],
    desc: '아군을 이끌고 6칸 안 적 한가운데로 뛰어든다. 둘레 1칸 150%, 게이지를 깎는다. 배에서 뛰어내린 수군 병사 셋이 10초 동안 창을 들고 싸운다. 함께 뛴 아군의 방어 +30% (12초).' },
  aw: { name: '삼한을 묶다', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'water', ic: 'wave', beats: [0.45],
    eff: [{ t: 'dmg', m: 2.0, stat: 'atk', b: 0 }, { t: 'wGather', n: 4, far: 2, p: 40, dur: 14, b: 0 }, { t: 'gauge', v: -40, b: 0 },
      { t: 'wPet', pet: 'wg_navy', n: 5, dur: 12, at: 'aim', k: 0.5, ka: 0.32, kh: 0.6, kd: 0.9, cap: 5, b: 0 }],
    desc: '아군을 이끌고 뛰어들어 둘레 1칸 195%, 게이지를 깎는다. 수군 병사 다섯이 12초 동안 싸운다. 함께 뛴 아군의 방어 +40% (14초).' } });

// ───────── 최무선: 설치. 곁에 화포를 세우면 정해 둔 자리에 불화살이 쏟아진다 ─────────
K.pet('cm_cannon', { size: 1.5, name: '화포', base: 'm2_ballista', sprite: 'sk2_cm_cannon', still: 1, hp: 0.9, over: { mv: 0, kite: 0 }, on: ['burn', 3, 2], c: ['#ff7a2a', '#3a2010', '#ffe0a0'] });
K.hero('choemuseon', { arch: 'turret', c: ['#ff7a2a', '#3a2010', '#ffe0a0'],
  base: { name: '화통', tg: 'tile', rng: [2, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', beats: [0.6, 1.6, 2.6],
    eff: [{ t: 'dmg', m: 0.68, type: 'fire', b: 0 }, { t: 'wPet', pet: 'cm_cannon', n: 1, dur: 6, k: 0.5, ka: 0.4, kh: 0.6, kd: 1.0, cap: 3, b: 0 }, { t: 'dmg', m: 0.68, type: 'fire', b: 1 }, { t: 'dmg', m: 0.73, type: 'fire', b: 2 },
      { t: 'wMore', when: 'vWater', m: 0.6, b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }],
    desc: '곁에 나무 수레 화포를 세운다 (6초). 화포가 1초마다 2~7칸 밖 정해 둔 자리 둘레 2칸에 불화살 묶음을 쏘아 올린다 (세 번, 모두 200%). 불태우고, 배와 물가의 적에게는 60% 더. 화포는 가까운 적도 쏜다.' },
  aw: { name: '진포의 화포', tg: 'tile', rng: [2, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', beats: seq(5, 0.5, 0.55),
    eff: seq(5, 0, 1).map(function (i) { return { t: 'dmg', m: 0.55, type: 'fire', b: i }; }).concat([{ t: 'wPet', pet: 'cm_cannon', n: 3, dur: 8, k: 0.5, ka: 0.4, kh: 0.6, kd: 1.0, cap: 3, b: 0 }])
      .concat([{ t: 'wMore', when: 'vWater', m: 0.8, b: 4 }, { t: 'status', s: 'burn', dur: 10, p: 4, b: 4 }]),
    desc: '화포 셋을 나란히 세운다 (8초). 셋이 번갈아 정해 둔 자리에 불화살 묶음을 다섯 번 퍼붓는다 (모두 190%). 크게 불태우고, 물가의 적에게는 80% 더.' } });

// ───────── 척준경: 돌파. 홀로 적진을 꿰뚫고 등 뒤에 내려서서 둘레를 벤다 ─────────
K.hero('cheokjungyeong', { arch: 'dash', c: ['#c8b8a0', '#2a1a10', '#fff0d0'],
  base: { name: '홀로 적진으로', tg: 'enemy', rng: [1, 4], fx: 'slash', ic: 'charge', beats: [0.3, 0.6],
    eff: [{ t: 'dmg', m: 1.6, b: 0 }, { t: 'wBehind', b: 0 }, { t: 'wDmgN', m: 1, per: 0.2, cap: 6, to: 'foe', r: 1, at: 'tgt', b: 1 }, { t: 'buff', s: 'def', p: 25, dur: 10, to: 'self', b: 1 }],
    desc: '4칸 안의 적 하나를 꿰뚫고 지나가 160%, 그 적의 등 뒤에 내려선다. 돌아서며 둘레 1칸의 적 모두를 벤다 (100%, 벤 적이 많을수록 하나마다 20%씩 더). 내 방어 +25% (10초).' },
  aw: { name: '고려의 전신', tg: 'enemy', rng: [1, 4], fx: 'slash', ic: 'charge', beats: [0.3, 0.6, 0.95],
    eff: [{ t: 'dmg', m: 1.0, b: 0 }, { t: 'wBehind', b: 0 }, { t: 'dmg', m: 1.0, b: 1 }, { t: 'wBehind', b: 1 }, { t: 'wDmgN', m: 1.3, per: 0.25, cap: 6, to: 'foe', r: 1, at: 'tgt', b: 2 }, { t: 'buff', s: 'def', p: 35, dur: 12, to: 'self', b: 2 }],
    desc: '적 하나를 앞뒤로 두 번 꿰뚫고 (모두 200%), 둘레 1칸의 적 모두를 벤다 (130%, 하나마다 25%씩 더). 내 방어 +35% (12초).' } });

// ───────── 죠타로: 난무. 등 뒤의 푸른 투사가 한 적 앞에 붙어 주먹을 쏟아붓는다 ─────────
K.hero('jotaro', { arch: 'flurry', c: ['#4a6ae8', '#0a1030', '#e0e8ff'],
  base: { name: '오라오라 러시', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'gust', beats: seq(11, 0.3, 0.06).concat([1.05]),
    eff: seq(11, 0, 1).map(function (i) { return { t: 'dmg', m: 0.18, type: 'magic', stat: 'mix', b: i }; }).concat(seq(11, 0, 1).filter(function (i) { return i % 3 === 2; }).map(function (i) { return { t: 'dmg', m: 0.15, type: 'magic', stat: 'mix', to: 'foe', at: 'tgt', r: 1, b: i }; }))
      .concat([{ t: 'dmg', m: 0.6, type: 'magic', stat: 'mix', b: 11 }, { t: 'dmg', m: 0.45, type: 'magic', stat: 'mix', to: 'foe', at: 'tgt', r: 1, b: 11 }, { t: 'status', s: 'slow', dur: 5, b: 11 }, { t: 'knock', n: 2, b: 11 }]),
    desc: '모자 챙을 내리자 등 뒤에서 푸른 투사가 솟아 3칸 안의 적 하나에게 붙는다. 주먹을 열두 번 쏟아붓고 (모두 기공 150%) 주먹 바람이 곁의 적에게도 닿는다. 마지막 한 주먹에 두 칸 날아가고 5초 둔화.' },
  aw: { name: '스타 플래티나 더 월드', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'gust', beats: seq(6, 0.35, 0.16).concat([1.6]),
    eff: seq(6, 0, 1).map(function (i) { return { t: 'dmg', m: 0.29, type: 'magic', stat: 'mix', b: i }; }).concat([{ t: 'wHold', dur: 1.2, b: 0 }])
      .concat([{ t: 'dmg', m: 0.88, type: 'magic', stat: 'mix', b: 6 }, { t: 'status', s: 'slow', dur: 7, b: 6 }, { t: 'gauge', v: -25, b: 6 }, { t: 'knock', n: 1, b: 6 }]),
    desc: '화면 빛깔이 빠지며 둘레 3칸의 적이 1.2초 멈춘다. 멈춘 사이 투사가 적들 사이를 옮겨 다니며 주먹을 쏟고, 빛깔이 돌아오는 순간 한꺼번에 날아간다. 모두 기공 210%. 7초 둔화, 게이지를 25 깎는다.' } });

// ───────── 디오: 시간. 시간을 멈추고 칼을 둘레에 꽂아 둔 뒤, 흐르는 순간 모두 날아든다 ─────────
K.hero('dio', { arch: 'time', c: ['#ffd23a', '#2a1a40', '#fff6c8'],
  base: { name: '더 월드', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.3, 0.6, 0.9, 1.2, 1.75],
    eff: [{ t: 'dmg', m: 0.45, type: 'magic', b: 0 }, { t: 'wStasis', dur: 1.4, k: 0.1, b: 0 }, { t: 'dmg', m: 0.45, type: 'magic', b: 1 }, { t: 'dmg', m: 0.45, type: 'magic', b: 2 }, { t: 'dmg', m: 0.45, type: 'magic', b: 3 },
      { t: 'dmg', m: 0.77, type: 'magic', b: 4 }, { t: 'gauge', v: -40, b: 4 }],
    desc: '"멈춰라." 둘레 3칸의 적이 1.4초 멈춘다 (움직이지 못한다). 멈춘 사이 칼을 네 번 꽂아 두고, 시간이 흐르는 순간 쌓인 칼이 한꺼번에 날아든다 (10% 더). 손가락을 튕겨 한 번 더. 모두 마법 200%. 게이지를 40 깎는다.' },
  aw: { name: '로드 롤러다', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.3, 0.55, 0.8, 1.05, 1.3, 2.0],
    eff: [{ t: 'dmg', m: 0.4, type: 'magic', b: 0 }, { t: 'wStasis', dur: 1.5, k: 0.15, b: 0 }, { t: 'dmg', m: 0.4, type: 'magic', b: 1 }, { t: 'dmg', m: 0.4, type: 'magic', b: 2 }, { t: 'dmg', m: 0.4, type: 'magic', b: 3 }, { t: 'dmg', m: 0.4, type: 'magic', b: 4 },
      { t: 'dmg', m: 1.2, type: 'magic', b: 5 }, { t: 'gauge', v: -55, b: 5 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 5 }],
    desc: '1.5초 멈춘 사이 칼을 다섯 겹으로 둘러싸고 하늘에서 쇠 굴대를 내리꽂는다. 시간이 흐르는 순간 칼과 쇠 굴대가 함께 덮친다 (쌓인 피해 15% 더). 모두 마법 260%. 게이지를 55 깎고 표식 (+20%, 8초).' } });

// ───────── 폴나레프: 분신. 은빛 기사가 너무 빨라 잔상이 남고, 잔상들도 함께 찌른다 ─────────
K.pet('pn_ghost', { name: '은빛 잔상 기사', base: 'm_sword', sprite: 'sk2_pn_ghost', hp: 0.4, over: { mv: 4, spd: 1.4 }, c: ['#d8e0f0', '#3a4050', '#ffffff'] });
K.hero('polnareff', { arch: 'clone', c: ['#d8e0f0', '#3a4050', '#ffffff'],
  base: { name: '실버 채리엇', tg: 'enemy', rng: [1, 3], fx: 'thrust', ic: 'skewer', beats: seq(5, 0.25, 0.1),
    eff: seq(5, 0, 1).map(function (i) { return { t: 'dmg', m: 0.54, b: i }; }).concat([{ t: 'wPet', pet: 'pn_ghost', n: 2, dur: 6, at: 'tgt', k: 0.45, ka: 0.42, kh: 0.4, kd: 0.6, cap: 4, b: 0 }]).concat([{ t: 'wFlurry', n: 1, m: 0.3, r: 2, b: 4 }]),
    desc: '은빛 갑옷 기사가 가는 칼로 3칸 안의 적 하나를 다섯 번 찌른다 (모두 270%). 너무 빨라 은빛 잔상 둘이 남아 6초 동안 함께 찌른다. 쓰러지면 둘레 2칸의 다음 적을 찌른다.' },
  aw: { name: '갑옷을 벗어 던지고', tg: 'enemy', rng: [1, 3], fx: 'thrust', ic: 'skewer', beats: seq(6, 0.35, 0.09),
    eff: seq(6, 0, 1).map(function (i) { return { t: 'dmg', m: 0.57, b: i }; }).concat([{ t: 'wPet', pet: 'pn_ghost', n: 4, dur: 8, at: 'tgt', k: 0.5, ka: 0.45, kh: 0.4, kd: 0.6, cap: 4, b: 0 }]).concat([{ t: 'wFlurry', n: 1, m: 0.35, r: 2, b: 5 }]),
    desc: '갑옷을 벗어 던지자 은빛 판이 흩어지고 기사가 한 적을 여섯 번 찌른다 (모두 330%). 잔상 넷이 8초 동안 적을 둘러싸고 함께 찌른다. 쓰러지면 다음 적을 찌른다.' } });

// ───────── 죠스케: 살림. 분홍 투사의 주먹에 상처가 거꾸로 되감겨 붙는다 ─────────
K.hero('josuke', { arch: 'heal', c: ['#ff8ac8', '#2a0a2a', '#fff0f8'],
  base: { name: '크레이지 다이아몬드', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.35, 0.6, 0.85],
    eff: [{ t: 'heal', m: 0.7, b: 0 }, { t: 'mend', r: 6, m: 1.0, b: 0 }, { t: 'buff', s: 'atk', p: 30, dur: 10, to: 'self', b: 0 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 0 },
      { t: 'mend', r: 6, m: 0.45, b: 1 }, { t: 'mend', r: 6, m: 0.35, b: 2 }],
    desc: '등 뒤의 분홍 투사가 가장 다친 아군에게 주먹을 퍼붓자 상처가 거꾸로 날아와 붙는다. 모든 아군을 마공의 70%만큼, 6칸 안 가장 다친 아군을 세 번에 나눠 마공의 180%만큼 고친다. 내 공격 · 방어 +30% (10초).' },
  aw: { name: '도라라라', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: seq(8, 0.35, 0.2),
    eff: seq(8, 0, 1).map(function (i) { return i % 2 ? [{ t: 'mend', r: 6, m: 0.45, b: i }] : [{ t: 'heal', m: 0.16, b: i }, { t: 'mend', r: 6, m: 0.07, b: i }]; }).reduce(function (a, q) { return a.concat(q); }, [])
      .concat([{ t: 'buff', s: 'atk', p: 50, dur: 12, to: 'self', b: 0 }, { t: 'buff', s: 'def', p: 40, dur: 12, to: 'self', b: 0 }]),
    desc: '"도라라라!" 투사의 주먹이 여덟 번 이어지며 둘레가 조각조각 되감긴다. 모든 아군을 마공의 90%만큼, 가장 다친 아군을 마공의 240%만큼 고친다. 내 공격 +50%, 방어 +40% (12초).' } });

// ───────── 라크: 한 방. 창을 크게 젖혔다가, 줄에서 가장 센 놈(거북이)을 노려 던진다 ─────────
K.hero('rak', { arch: 'snipe', c: ['#5ac85a', '#0a2a0a', '#e0ffd0'],
  base: { name: '거북이 사냥', tg: 'dir', len: 6, fx: 'charge', ic: 'hoof', beats: [0.55],
    eff: [{ t: 'dmg', m: 2.11, b: 0 }, { t: 'wTop', m: 1.7, b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 0 }],
    desc: '창을 크게 젖혔다가 던져 직선 6칸을 꿰뚫는다. 길 위의 적 80%, 가장 센 적에게 170% 더. 한 칸 밀어내고 표식 (+20%).' },
  aw: { name: '바위 꿰뚫기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.8, 1.15],
    eff: [{ t: 'dmg', m: 2.09, b: 0 }, { t: 'wTop', m: 1.7, b: 0 }, { t: 'dmg', m: 0.93, b: 1 }, { t: 'wTop', m: 0.4, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }],
    desc: '단단해진 창이 직선 6칸을 꿰뚫어 90%, 가장 센 적에게 170% 더. 뒤따라 달려가 뽑으며 40% 더. 두 칸 밀어내고 6초 둔화.' } });

// ───────── 밤: 끌어모으기. 검은 신수 소용돌이로 빨아들이고, 빛나는 바늘로 한가운데를 꿰뚫는다 ─────────
K.hero('bam', { arch: 'gather', c: ['#3a3aa8', '#06061a', '#cfe0ff'],
  base: { name: '검은 삼월', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'thunder', ic: 'bolt', beats: [0.35, 0.85],
    eff: [{ t: 'dmg', m: 0.41, b: 0 }, { t: 'wPullTo', n: 2, r: 2, b: 0 }, { t: 'dmg', m: 1.96, b: 1 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 1 }, { t: 'gauge', v: 20, to: 'ally', r: 2, b: 1 }],
    desc: '손을 내밀자 6칸 안에 검은 신수 소용돌이가 생겨 둘레 2칸의 적을 빨아들인다 (40%). 엉킨 적들 한가운데를 빛나는 바늘이 꿰뚫는다 (210%). 방어 −20% (8초). 둘레 2칸 아군 게이지 +20.' },
  aw: { name: '푸른 꽃잎', tg: 'tile', rng: [1, 6], area: 'r3', fx: 'thunder', ic: 'bolt', beats: [0.35, 0.75, 0.9, 1.05, 1.2, 1.35],
    eff: [{ t: 'dmg', m: 0.67, b: 0 }, { t: 'wPullTo', n: 3, r: 3, b: 0 }].concat(seq(5, 1, 1).map(function (i) { return { t: 'dmg', m: 0.62, b: i }; }))
      .concat([{ t: 'buff', s: 'def', p: -25, dur: 10, b: 5 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 5 }]),
    desc: '소용돌이가 푸른 꽃잎으로 피어나며 둘레 3칸의 적을 더 세게 빨아들인다 (60%). 바늘이 다섯 번 연달아 꿰뚫는다 (모두 260%). 방어 −25% (10초). 둘레 3칸 아군 게이지 +30.' } });

// ───────── 쿤: 설치. 빛나는 네모 등대 넷을 공중에 띄워 계산대로 쏜다 ─────────
K.pet('khun_cube', { name: '네모 등대', base: 'm_archer', sprite: 'sk2_khun_cube', still: 1, hp: 0.5, over: { rng: [1, 3], mv: 0, kite: 0, dtype: 'magic' }, on: ['slow', 2, 0], c: ['#6ac8ff', '#0a2a4a', '#ffffff'] });
K.pet('khun_cube2', { name: '네모 등대', base: 'm_archer', sprite: 'sk2_khun_cube', still: 1, hp: 0.5, over: { rng: [1, 3], mv: 0, kite: 0, dtype: 'magic' }, on: ['slow', 2, 0], c: ['#6ac8ff', '#0a2a4a', '#ffffff'],
  end: { r: 2, eff: [{ t: 'dmg', m: 0.12, type: 'magic' }, { t: 'status', s: 'mark', dur: 8, p: 20 }] } });
K.hero('khun', { arch: 'turret', c: ['#6ac8ff', '#0a2a4a', '#ffffff'],
  base: { name: '등대 넷', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'arrow', ic: 'volley', beats: [0.5],
    eff: [{ t: 'dmg', m: 0.54, b: 0 }, { t: 'status', s: 'slow', dur: 6, b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'wPet', pet: 'khun_cube', n: 4, dur: 8, at: 'aim', k: 0.45, ka: 0.36, kh: 0.5, kd: 0.8, cap: 6, b: 0 }],
    desc: '손가락을 튕기자 빛나는 네모 등대 넷이 6칸 안 공중에 떠올라 자리 잡는다. 떠오를 때 둘레 1칸에 60%, 6초 둔화, 한 칸 밀어낸다. 등대들은 푸른 선으로 이어져 8초 동안 3칸 안의 적에게 빛줄기를 쏜다 (맞은 적이 느려진다).' },
  aw: { name: '가방 속의 가방', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'arrow', ic: 'volley', beats: [0.5],
    eff: [{ t: 'dmg', m: 0.6, b: 0 }, { t: 'status', s: 'slow', dur: 8, b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 0 }, { t: 'wPet', pet: 'khun_cube2', n: 6, dur: 10, at: 'aim', k: 0.45, ka: 0.27, kh: 0.5, kd: 0.8, cap: 6, b: 0 }],
    desc: '가방에서 등대를 더 꺼내 여섯을 띄운다 (10초). 떠오를 때 둘레 1칸에 70%, 8초 둔화, 밀어내고 표식. 등대가 꺼질 때 저마다 둘레 2칸에 모아 둔 빛을 쏟아 표식을 건다.' } });

// ───────── 엔도르시: 돌파. 신수를 두르고 줄을 꿰뚫고 달려간다. 각성은 돌아서 다시 꿰뚫는다 ─────────
K.hero('endorsi', { arch: 'dash', c: ['#ffffff', '#2a2a40', '#ffd0ec'],
  base: { name: '공주의 길', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.35],
    eff: [{ t: 'dmg', m: 2.6, b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 0 }],
    desc: '머리를 쓸어 넘기고 하얀 신수를 두른 몸으로 직선 5칸을 꿰뚫고 달려 260%. 줄 끝으로 옮긴다. 지나간 길에 신수 자국이 반짝인다. 한 칸 밀어내고 방어를 8초 동안 20% 낮춘다.' },
  aw: { name: '비켜, 내가 간다', tg: 'dir', len: 5, fx: 'charge', ic: 'charge', beats: [0.35, 0.8],
    eff: [{ t: 'dmg', m: 1.91, b: 0 }, { t: 'dmg', m: 1.59, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 1 }],
    desc: '"비켜, 내가 간다." 직선 5칸을 꿰뚫고 달려갔다가 (180%) 홱 돌아서 같은 길을 다시 꿰뚫고 돌아온다 (150%). 돌아올 때 신수 자국이 한꺼번에 터진다. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 수군 병사: 푸른 군복, 둥근 삿갓, 긴 창, 젖은 옷자락
  A.add('sk2_wg_navy', { g: 'pet', rim: '#8ab0ff', glow: function (g) { A.halo(g, 32, 40, 22, '#3a6ac8', 0.2); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([12, 60, 22, 56, 32, 55, 42, 56, 52, 60, 32, 62]), '#3a6ac8', 0.8, 0.4); P(g, B([18, 54, 32, 50, 46, 54, 32, 56]), '#c8b080', 0.6, 0.4); return; }
    var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, at = pose === 'atk';
    A.lean(g, pose, 0.14, function () {
      P(g, cap(28, 42, 26 - s, 58, 2.8), '#2a3a6a', 0.8, 0.4); P(g, cap(36, 42, 38 + s, 58, 2.8), '#2a3a6a', 0.8, 0.4);
      P(g, V([23, 25, 41, 25, 43, 46, 21, 46]), '#3a6ac8', 1.2, 0.7); line(g, [32, 26, 32, 46], '#e8e0c8', 0.8); dot(g, 30, 44, 0.9, '#bfe0ff'); dot(g, 38, 45, 0.9, '#bfe0ff');      // 젖은 옷자락
      P(g, B([26, 15, 32, 12, 38, 15, 37, 23, 32, 25, 27, 23]), '#e8c8a0', 0.6, 0.5); dot(g, 30, 19, 0.9, '#2a1a0a'); dot(g, 35, 19, 0.9, '#2a1a0a');
      P(g, B([14, 15, 22, 11, 32, 9, 42, 11, 50, 15, 32, 17]), '#c8b080', 0.8, 0.6);      // 둥근 삿갓
      var tx2 = at ? 62 : 46, ty = at ? 26 : 0; line(g, [at ? 24 : 40, at ? 34 : 56, tx2, ty], '#6a4a2a', 1.8); P(g, V(at ? [59, 23, 64, 26, 59, 29] : [44, 3, 46, -4, 48, 3]), '#e8e8f0', 0.6, 0.6);
      P(g, cap(41, 28, at ? 46 : 42, at ? 30 : 38, 2.2), '#3a6ac8', 0.6, 0.4);
    });
  } });
  A.add('sk2_cm_cannon', { g: 'pet', rim: '#ffc070', draw: function (g, pose) {
    g.save(); g.translate(32, 60); g.scale(2.6, 2.6); cmCart(g, pose); g.restore();
  } });
  // 은빛 잔상 기사: 흐릿한 은빛 갑옷 실루엣, 가는 칼만 뚜렷하다
  A.add('sk2_pn_ghost', { g: 'pet', rim: '#ffffff', glow: function (g) { A.halo(g, 32, 34, 22, '#d8e0f0', 0.35); }, draw: function (g, pose, step) {
    if (pose === 'die') { for (var k = 0; k < 6; k++) dot(g, 18 + k * 5, 57 - (k % 2) * 2, 1.2, '#d8e0f0'); return; }
    var s = step === 1 ? -1.6 : step === 2 ? 1.6 : 0, at = pose === 'atk';
    A.lean(g, pose, 0.18, function () {
      P(g, cap(28, 42, 26 - s, 58, 2.6), '#a8b0c0', 0, 0.4, 0); P(g, cap(36, 42, 38 + s, 58, 2.6), '#a8b0c0', 0, 0.4, 0);
      P(g, V([24, 25, 40, 25, 39, 44, 25, 44]), '#c8d0e0', 0, 0.6, 0);
      P(g, B([25, 11, 32, 6, 39, 11, 39, 22, 32, 25, 25, 22]), '#c8d0e0', 0, 0.6, 0); P(g, V([27, 15, 37, 15, 37, 17, 27, 17]), '#5a6070', 0, 0, 0);
      P(g, V([30, 5, 34, 5, 35, -2, 31, 1]), '#e8eef8', 0, 0.4, 0);      // 투구 깃
      var tx2 = at ? 64 : 50, ty = at ? 28 : 12; P(g, cap(40, 28, at ? 46 : 42, at ? 29 : 34, 2), '#c8d0e0', 0, 0.4, 0); line(g, [at ? 46 : 42, at ? 29 : 34, tx2, ty], '#ffffff', 1.2);      // 가는 칼
    });
  } });
  // 네모 등대: 손바닥만 한 하얀 네모 상자, 안에서 푸른 빛이 샌다
  A.add('sk2_khun_cube', { g: 'pet', rim: '#bfe8ff', glow: function (g) { A.halo(g, 32, 28, 18, '#6ac8ff', 0.4); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, V([24, 56, 40, 56, 42, 60, 22, 60]), '#e8f0f8', 0.6, 0.4); return; }
    var bob = step === 1 ? -1.5 : step === 2 ? 1.5 : 0, at = pose === 'atk';
    P(g, B([22, 58, 32, 56, 42, 58, 32, 60]), '#0a2a4a', 0, 0.2, 0);      // 공중에 뜬 그림자
    P(g, V([20, 20 + bob, 32, 14 + bob, 44, 20 + bob, 44, 36 + bob, 32, 42 + bob, 20, 36 + bob]), '#e8f0f8', 1, 0.7);      // 상자
    P(g, V([32, 26 + bob, 44, 20 + bob, 44, 36 + bob, 32, 42 + bob]), '#c8d8e8', 0, 0.3, 0);
    P(g, V([25, 24 + bob, 31, 27 + bob, 31, 36 + bob, 25, 33 + bob]), at ? '#ffffff' : '#6ac8ff', 0, 0.5, 0); P(g, V([34, 27 + bob, 40, 24 + bob, 40, 33 + bob, 34, 36 + bob]), '#6ac8ff', 0, 0.5, 0);
    if (at) line(g, [44, 26 + bob, 64, 22], '#6ac8ff', 1.6);
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2;
// 셋째 몫의 파일들이 함께 쓰는 손: 무거운 그림을 작은 캔버스에 한 번 구워 두고 찍는다 (모양은 영웅마다 제 것을 그린다)
if (!K.w3) K.w3 = { S: {}, bake: function (key, W, H, ox, oy, fn) { var c = K.w3.S[key], q; if (c || typeof document === 'undefined') return c || null; c = document.createElement('canvas'); c.width = Math.ceil(W * 2); c.height = Math.ceil(H * 2); q = c.getContext('2d'); q.scale(2, 2); q.translate(ox, oy); q.lineJoin = q.lineCap = 'round'; fn(q); c.ox = ox; c.oy = oy; c.w = W; c.h = H; return (K.w3.S[key] = c); },
  put: function (g, c, x, y, sx, sy, a, add) { if (!c || !(a > 0)) return; g.save(); g.globalAlpha *= Math.min(1, a); if (add) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.translate(x, y); g.scale(sx == null ? 1 : sx, sy == null ? sx == null ? 1 : sx : sy); g.drawImage(c, -c.ox, -c.oy, c.w, c.h); g.restore(); } };
var bake = K.w3.bake, put = K.w3.put;
function tx(t) { return t * 16 + 8; }
function ell(g, x, y, rx, ry, r, a0, a1) { g.ellipse(x, y, rx > 0.01 ? rx : 0.01, ry > 0.01 ? ry : 0.01, r, a0, a1); }      // 반지름이 0 아래로 내려가도 그리기가 멈추지 않게
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function blob(g, x, y, rx, ry, col, al, wob, t, n) {
  n = n || 18; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (var i = 0; i <= n; i++) { var an = i / n * PI * 2, k = 1 + (wob || 0) * sin(an * 5 + t * 3); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rx * k, y + sin(an) * ry * k); }
  g.fill();
}
function beam(g, x0, y0, x1, y1, w, c1, c2, a) {
  [[w * 2.4, c1, 0.3], [w, c1, 0.9], [w * 0.4, c2, 1]].forEach(function (q) { g.globalAlpha = a * q[2]; g.strokeStyle = q[1]; g.lineWidth = q[0]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); });
}

// ── 덴데 (8.9.34 다시 그림 · 붓은 K.G): 모은 두 손 사이에 따뜻한 빛의 씨앗이 맺힌다. 빛의 띠가 가장 다친 아군에게 먼저 닿고, 이어 가까운 아군부터 차례로 발밑에 새싹이 돋으며 빛이 오른다.
//   끝나면 떡잎이 떨어져 빛가루와 함께 천천히 떠오른다 (각성은 머리 위에서 빛의 고리가 세 번 내려앉는다). 조용한 기술이라 작게, 손이 간 그림으로. 화면을 어둡게 하지 않는다. 박자와 숫자는 그대로 ──
var DD = { g: '#7ae07a', d: '#0a3a1a', w: '#fff8d0', l: '#c8ffc0', k: '#123a1c' };
function ddLeaf(g, s, rot, a) {      // 잎 한 장: 어두운 테 · 풀빛 · 밝은 면과 잎맥. 밑동이 (0, 0)
  g.save(); g.rotate(rot); g.globalAlpha *= a;
  g.fillStyle = DD.d; g.beginPath(); g.moveTo(0, 0.6); g.quadraticCurveTo(s * 0.5, -s * 0.62, s * 1.12, -s * 0.12); g.quadraticCurveTo(s * 0.5, s * 0.5, 0, 0.6); g.fill();
  g.fillStyle = DD.g; g.beginPath(); g.moveTo(0.6, 0.2); g.quadraticCurveTo(s * 0.5, -s * 0.48, s, -s * 0.1); g.quadraticCurveTo(s * 0.5, s * 0.36, 0.6, 0.2); g.fill();
  g.fillStyle = DD.l; g.beginPath(); g.moveTo(1, 0); g.quadraticCurveTo(s * 0.5, -s * 0.4, s * 0.9, -s * 0.12); g.quadraticCurveTo(s * 0.5, -s * 0.12, 1, 0); g.fill();
  g.restore();
}
function ddSprout(g, G, x, y, s, grow, a) {      // 새싹: 줄기와 떡잎 둘이 벌어진다
  if (!(a > 0) || !(grow > 0)) return; var k = G.back(grow);
  G.glow(g, x, y - 3 * k, 7 * s, DD.l, 0.5 * a);
  g.save(); g.translate(x, y); g.globalAlpha *= a; g.strokeStyle = DD.d; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -4 * s * k); g.stroke(); g.strokeStyle = DD.g; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -4 * s * k); g.stroke();
  g.translate(0, -4 * s * k); ddLeaf(g, 5.4 * s * k, -0.35 - 0.3 * (1 - k), 1); g.scale(-1, 1); ddLeaf(g, 5.4 * s * k, -0.35 - 0.3 * (1 - k), 1); g.restore();
}
function ddHand(g, flip) {      // 빛으로 된 손바닥 하나 (얼굴이나 몸은 그리지 않는다): 테 · 따뜻한 빛깔 · 밝은 면
  g.save(); g.scale(flip, 1);
  function palm(m) { g.beginPath(); g.moveTo(-1 - m, 4 + m); g.quadraticCurveTo(-3.4 - m, 0, -2.4 - m, -3.6); g.quadraticCurveTo(-1.6, -6.4 - m, 0.6, -6 - m); g.quadraticCurveTo(3.2 + m, -5.4, 3.4 + m, -1.6); g.quadraticCurveTo(5.4 + m, -1.4, 4.6 + m, 1); g.quadraticCurveTo(3.4, 4.6 + m, -1 - m, 4 + m); g.closePath(); }
  g.fillStyle = '#2a6a32'; palm(0.9); g.fill(); var gr = g.createLinearGradient(0, -6, 0, 4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, DD.w); gr.addColorStop(1, '#bff0a8'); g.fillStyle = gr; palm(0); g.fill();
  g.strokeStyle = '#2a6a32'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(-0.8, -6.2); g.lineTo(-0.5, -2.4); g.moveTo(1.2, -6.1); g.lineTo(1.1, -2.6); g.moveTo(3.2, -1.8); g.lineTo(1.8, 0.2); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0.4, 1, 1.6, 1.1, 0, 0, PI * 2); g.fill(); g.restore();
}
// 바닥: 쓰는 이와 아군 발밑의 짙은 풀빛 자리, 퍼지는 고리, 아군마다 차례로 돋는 새싹. 끝나면 떡잎이 떨어져 떠오른다
X.kind('d3dd_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, now = V.gclk, al = u01(t * 6) * u01((p.dur - t) / 0.8), end = a.end != null, ue = end ? Math.max(0, now - a.end) : 0, i, j, k, k2, k3, kf, q, S = a.A || [], fy, sx, s, an, r, bx, by, h, sw, pass, n = V.lite ? 8 : 16;
  g.save(); g.globalAlpha *= al; g.lineCap = 'round';
  G.soft(g, x, y + 6, 40, DD.k, 0.62, 0.6); G.soft(g, x, y + 6, 18, DD.k, 0.3, 0.6); G.glow(g, x, y + 6, 26, DD.g, 0.4, 0.6);
  for (i = 0; i < 2; i++) { k = (t * 0.7 + i * 0.5) % 1; G.ring(g, x, y + 6, 8 + 44 * k, DD.g, (1 - k) * 0.5, { w: 1.2, core: false }); }
  for (i = 0; i < S.length; i++) { q = S[i]; k = u01((now - q.t) / 0.35); if (k <= 0) continue; fy = q.y + 16;
    G.soft(g, q.x, fy - 2, 34, DD.k, 0.7 * k, 0.6); G.glow(g, q.x, fy - 2, 20, DD.g, 0.4 * k, 0.6);
    kf = G.back(u01((now - q.t) / 0.5)); r = (q.me ? 30 : 25) * kf;      // 둥근 풀밭: 짙은 초록 바닥 위에 밝은 풀빛 자리. 끝까지 남는다
    if (r > 1) { g.save(); g.globalAlpha *= 0.66; g.fillStyle = '#0e4420'; g.beginPath(); for (j = 0; j <= 20; j++) { an = j / 20 * PI * 2; h = r * (1 + 0.09 * sin(an * 5 + i * 2) + 0.05 * sin(an * 9 + i)); g[j ? 'lineTo' : 'moveTo'](q.x + cos(an) * h, fy - 1 + sin(an) * h * 0.5); } g.fill();
      g.globalAlpha *= 0.8; g.fillStyle = '#2a8a3c'; g.beginPath(); ell(g, q.x, fy - 2, r * 0.78, r * 0.36, 0, 0, PI * 2); g.fill(); g.fillStyle = '#5ac860'; g.beginPath(); ell(g, q.x - r * 0.12, fy - 3, r * 0.45, r * 0.18, 0, 0, PI * 2); g.fill(); g.globalAlpha = al; g.fillStyle = '#d8ffc0'; for (j = 0; j < 7; j++) { an = j * 2.4 + i; h = r * (0.25 + 0.5 * hs(j, i + 11)); g.fillRect(q.x + cos(an) * h - 0.6, fy - 2 + sin(an) * h * 0.45 - 0.6, 1.3, 1.3); } g.restore(); }
    k3 = u01((now - q.t - 0.12) / 0.7);      // 발밑에 둥글게 돋는 풀 포기: 어두운 테 위에 풀빛, 끝은 옅은 빛. 바람에 조금 흔들린다
    if (k3 > 0) for (pass = 0; pass < 3; pass++) { g.fillStyle = pass === 2 ? '#f4ffd0' : pass ? '#a4f08c' : '#1c6a2c'; g.strokeStyle = '#0e4420'; g.lineWidth = 1.1; g.lineJoin = 'round'; g.beginPath();
      for (j = 0; j < n; j++) { h = (3.2 + 3.6 * hs(j, i + 4)) * G.back(u01(k3 * 1.5 - hs(j, i + 2) * 0.5)) * (q.me ? 1.2 : 1); if (!(h > 0.5)) continue; an = j / n * PI * 2 + i * 1.3; r = (q.me ? 9 : 7) + 17 * hs(j, i + 1); bx = q.x + cos(an) * r; by = fy + sin(an) * r * 0.5; sw = sin(tm * 2 + j + i) * 1.3 + (hs(j, i + 7) - 0.5) * 6;
        if (pass === 2) { g.moveTo(bx + sw * 0.6 - 0.5, by - h * 0.7); g.lineTo(bx + sw, by - h); g.lineTo(bx + sw * 0.6 + 0.5, by - h * 0.7); } else { g.moveTo(bx - 1.1, by); g.quadraticCurveTo(bx - 0.5 + sw * 0.3, by - h * 0.6, bx + sw, by - h); g.quadraticCurveTo(bx + 0.8 + sw * 0.3, by - h * 0.55, bx + 1.1, by); g.closePath(); } }
      if (!pass) g.stroke(); g.fill(); }
    if (q.me) continue;
    sx = q.x + (i % 2 ? 9 : -9); k2 = u01((now - q.t - 0.45) / 0.5); s = 1.15 + 0.35 * k2 + (end ? 0.35 * G.out(ue / 0.5) : 0); ddSprout(g, G, sx, q.y + 18, s, k, 1);      // 새싹은 끝까지 남아 자란다
    if (k2 > 0) { g.save(); g.translate(sx, q.y + 18 - 4 * s); ddLeaf(g, 7 * G.back(k2), -PI / 2 + sin(tm * 2 + i) * 0.12, 1); g.restore(); }      // 떡잎 사이로 작은 잎이 하나 더 편다
    kf = end ? G.back(u01((ue - 0.1 - i * 0.06) / 0.45)) : 0;      // 끝나면 잎 끝에 빛의 꽃이 핀다
    if (kf > 0) { bx = sx + sin(tm * 2 + i) * 0.8; by = q.y + 18 - 4 * s - 7.5; kf *= 1.45; G.glow(g, bx, by, 11 + 2 * sin(tm * 4 + i), DD.w, 0.75);
      for (j = 0; j < 5; j++) { an = j / 5 * PI * 2 - PI / 2 + tm * 0.5; g.fillStyle = '#2a6a32'; g.beginPath(); ell(g, bx + cos(an) * 2.7 * kf, by + sin(an) * 2.7 * kf, 2.5 * kf, 1.7 * kf, an, 0, PI * 2); g.fill(); g.fillStyle = j % 2 ? DD.w : '#ffffff'; g.beginPath(); ell(g, bx + cos(an) * 2.7 * kf, by + sin(an) * 2.7 * kf, 1.9 * kf, 1.1 * kf, an, 0, PI * 2); g.fill(); }
      g.fillStyle = '#ffd86a'; g.beginPath(); g.arc(bx, by, 1.3 * kf, 0, PI * 2); g.fill(); } }
  g.restore();
} });
// 넓은 풀밭 (한 번 구워 둔다): 먼 고향 별의 푸른 풀. 쓰는 이의 발밑에서 물결처럼 번져 우리 편의 땅을 모두 덮고, 풀숲 사이로 흰 꽃이 피어 끝까지 남는다
var DDM = (K.G && K.G.store ? K.G.store() : {});
function ddMeadow(R) {
  var o = DDM[R]; if (o) return o; if (typeof document === 'undefined') return null; var W = R + 14, H = Math.round(R * 0.6) + 16, cv = document.createElement('canvas'), q, i, a, r, x, y, h, w, L = [], gr, C = ['#0f6a62', '#1a8a78', '#2cae92', '#58d0aa', '#a0f0c8']; cv.width = W * 4; cv.height = H * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(W, H + 2); q.lineCap = 'round';
  q.save(); q.scale(1, 0.58); gr = q.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, '#1c8c7ce6'); gr.addColorStop(0.7, '#12705fd0'); gr.addColorStop(0.9, '#0e5a5070'); gr.addColorStop(1, '#0e5a5000'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R, 0, PI * 2); q.fill(); q.restore();
  for (i = 0; i < R * 5; i++) { a = hs(i, 1) * PI * 2; r = R * sqrt(hs(i, 2)) * 0.98; L.push([cos(a) * r, sin(a) * r * 0.58, r / R, i]); } L.sort(function (m, n) { return m[1] - n[1]; });
  L.forEach(function (b) { i = b[3]; x = b[0]; y = b[1]; h = (4 + 5 * hs(i, 3)) * (1.1 - b[2] * 0.55); w = (hs(i, 4) - 0.5) * 6; q.globalAlpha = 1 - Math.pow(b[2], 5) * 0.8; var c0 = Math.min(4, Math.floor(hs(i, 5) * 4.2)); q.strokeStyle = '#08403c'; q.lineWidth = 2; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo(x + w * 0.2, y - h * 0.6, x + w, y - h); q.stroke(); q.strokeStyle = C[c0]; q.lineWidth = 1.15; q.stroke();
    if (i % 23 === 0 && b[2] > 0.25) { x += w; y -= h + 1; q.fillStyle = '#0a4a44'; q.beginPath(); q.arc(x, y, 3.4, 0, PI * 2); q.fill(); for (var j = 0; j < 5; j++) { a = j * 1.257 + i; q.fillStyle = j % 2 ? '#ffffff' : '#e4fff0'; q.beginPath(); q.ellipse(x + cos(a) * 1.9, y + sin(a) * 1.6, 1.6, 1.2, a, 0, PI * 2); q.fill(); } q.fillStyle = '#ffd86a'; q.beginPath(); q.arc(x, y, 1, 0, PI * 2); q.fill(); } });
  return (DDM[R] = [cv, W, H]);
}
X.kind('d3dd_meadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = ddMeadow(p.R); if (!G || !B || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / 1.0)), al = u01((p.dur - t) / 1.1), r = p.R * 1.16 * k, i, e, q, a; y += 7;
  g.save(); g.globalAlpha *= al; g.imageSmoothingEnabled = true; g.beginPath(); g.ellipse(x, y, r, r * 0.62 + 4, 0, 0, PI * 2); g.clip(); g.drawImage(B[0], x - B[1], y - B[2] - 2, B[1] * 2, B[2] * 2); g.restore();
  if (k < 1) { G.ring(g, x, y, r, '#a8ffd8', (1 - k) * 1.2 + 0.1, { w: 4 * (1 - k) + 1, sq: 0.6 }); }
  for (i = 0; i < 3; i++) { q = (t * 0.42 + i / 3) % 1; if (t > 0.9) G.ring(g, x, y, p.R * q, '#a8ffd8', 0.4 * sin(PI * q) * al, { w: 1.6, sq: 0.58, core: false }); }      // 바람결처럼 번지는 잔물결
  G.glow(g, x, y, p.R * 1.05 * k, '#4af0b8', (0.22 + 0.06 * sin(tm * 2.4)) * al, 0.58);
  if (!V.lite) for (i = 0; i < 16; i++) { e = (tm * (0.22 + 0.16 * hs(i, 4)) + hs(i, 6)) % 1; a = i * 2.4; q = p.R * sqrt(hs(i, 8)) * 0.92; if (q > r) continue; G.glow(g, x + cos(a) * q + sin(tm * 1.4 + i) * 4, y + sin(a) * q * 0.55 - e * 62, 2.6 + 2.2 * hs(i, 3), i % 3 ? '#a8ffd8' : DD.w, 0.95 * sin(PI * e) * al); }      // 풀숲에서 떠오르는 빛가루
} });
// 두 손에서 펴지는 큰 빛의 잎 (얼굴이나 몸은 그리지 않는다): 손 높이에서 양옆으로 벌어져 머물다가 빛 방울로 흩어진다. 머리 위로는 올라가지 않는다
X.kind('d3dd_wings', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, k = G.back(u01((t - 0.1) / 0.45)), a = u01((p.dur - t) / 0.55), hx = x + p.dir * 9, hy = y - 8, s, i, L = (p.big ? 58 : 48) * k, W, gr, u;
  if (!(k > 0) || !(a > 0)) return;
  for (s = -1; s <= 1; s += 2) { g.save(); g.translate(hx + s * 5, hy); g.scale(s, 1); g.rotate(-0.34 + sin(tm * 1.8 + s) * 0.06); W = L * 0.3;
    function leaf(m) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(L * 0.42, -W - m, L + m, -W * 0.25); g.quadraticCurveTo(L * 0.5, W * 0.9 + m, 0, 0); g.closePath(); }
    g.save(); g.globalAlpha *= 0.42 * a; g.fillStyle = '#0c4a20'; leaf(2.2); g.fill(); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, DD.l); gr.addColorStop(1, '#7ae07a40'); g.fillStyle = gr; g.globalAlpha = a * 0.78; leaf(0); g.fill();
    g.strokeStyle = '#ffffff'; g.lineCap = 'round'; g.lineWidth = 1.3; g.globalAlpha = a * 0.9; g.beginPath(); g.moveTo(1, 0); g.quadraticCurveTo(L * 0.5, -W * 0.25, L * 0.96, -W * 0.25); g.stroke();
    g.lineWidth = 0.7; g.globalAlpha = a * 0.6; g.beginPath(); for (i = 1; i < 5; i++) { u = i / 5; g.moveTo(L * u, -W * 0.22 * u - 0.5); g.lineTo(L * (u + 0.1), -W * (0.25 + 0.55 * sin(PI * u))); g.moveTo(L * u, -W * 0.22 * u + 0.5); g.lineTo(L * (u + 0.1), W * 0.5 * sin(PI * u)); } g.stroke(); g.restore();
    if (!V.lite) for (i = 0; i < 4; i++) { u = (tm * 0.7 + i / 4) % 1; d3ddDrop(g, L * (0.5 + 0.5 * u) + 4 * u, -W * 0.3 - 12 * u * u + (i % 2 ? 3 : -3), 1.5 * (1 - u) + 0.3, a * (1 - u)); }      // 잎 끝에서 흩어지는 빛 방울
    g.restore(); }
} });
// 모은 두 손과 그 사이의 빛의 씨앗
X.kind('dd_hands', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, a = G.env(f, 0.1, 0.25), q = G.out(t / 0.5), hx = x + p.dir * 9, hy = y - 8 + sin(tm * 3) * 0.8, i, k, open = 1.8 + 2.2 * q;
  g.save(); g.globalAlpha *= a;
  G.soft(g, hx, hy, 15 + 3 * q, DD.k, 0.5); G.glow(g, hx, hy, 13 + 4 * q, DD.g, 0.5); if (!V.lite) for (i = 0; i < 6; i++) { k = (t * (0.8 + 0.3 * hs(i, 2)) + hs(i, 3)) % 1; G.glow(g, hx + cos(i * 1.05 + tm) * 16 * (1 - k), hy + sin(i * 1.05 + tm) * 11 * (1 - k), 1.8, DD.w, sin(PI * k)); }      // 손으로 모이는 빛 알갱이
  g.save(); g.translate(hx - open - 2, hy + 1); g.rotate(-0.25); g.scale(0.92, 0.92); ddHand(g, 1); g.restore(); g.save(); g.translate(hx + open + 2, hy + 1); g.rotate(0.25); g.scale(0.92, 0.92); ddHand(g, -1); g.restore();
  d3ddDrop(g, hx, hy - 1, (1.4 + 1.5 * q) * (1 + 0.1 * sin(tm * 9)), 1); G.ring(g, hx, hy - 1, 4.5 + 2.5 * q + sin(tm * 5), DD.w, 0.5, { w: 0.7, sq: 1 });
  g.restore();
} });
// 밝은 풀밭에서도 읽히게: 빛은 늘 어두운 밑줄 위에 세 겹(풀빛 · 옅은 풀빛 · 흰 심)으로 긋는다
function d3ddBand(g, P, a, w) {      // 점들을 잇는 굵은 빛의 띠
  if (!(a > 0)) return; var i;
  function path() { g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); }
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#0c4a20'; g.lineWidth = w * 1.9; g.globalAlpha *= 0.5 * a; path(); g.restore();
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalCompositeOperation = 'lighter'; [[DD.g, w * 1.5, 0.5], [DD.l, w * 0.8, 0.85], ['#ffffff', w * 0.3, 0.95]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = a * L[2]; path(); }); g.restore();
}
function d3ddDrop(g, x, y, r, a) {      // 둥근 빛 방울: 어두운 테 · 풀빛 · 옅은 속 · 흰 점
  if (!(a > 0) || !(r > 0.2)) return;
  g.save(); g.globalAlpha *= Math.min(1, a); g.fillStyle = '#0c4a20'; g.beginPath(); g.arc(x, y, r + 0.6, 0, PI * 2); g.fill(); g.fillStyle = DD.g; g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); g.fillStyle = DD.w; g.beginPath(); g.arc(x - r * 0.15, y - r * 0.15, r * 0.62, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.32, r * 0.26, 0, PI * 2); g.fill(); g.restore();
}
function d3ddLoop(g, G, x, y, R, a, w) {      // 발밑에서 번지는 둥근 고리 (어두운 밑줄 · 풀빛 · 흰 심)
  if (!(a > 0)) return;
  g.save(); g.strokeStyle = '#0c4a20'; g.lineWidth = w * 2.2; g.globalAlpha *= 0.45 * Math.min(1, a); g.beginPath(); ell(g, x, y, R, R * 0.5, 0, 0, PI * 2); g.stroke(); g.restore();
  G.ring(g, x, y, R, DD.g, a, { w: w * 1.3, core: false }); G.ring(g, x, y, R, DD.w, a * 0.9, { w: w * 0.5 });
}
var D3DDP = [null, null];
function d3ddPil(dark) {      // 빛기둥 한 장을 구워 둔다 (가장자리가 부드럽게 풀리고 위로 갈수록 옅다). dark 는 그 밑에 까는 어두운 기둥
  var c = D3DDP[dark], q, gr; if (c || typeof document === 'undefined') return c;
  c = document.createElement('canvas'); c.width = 64; c.height = 128; q = c.getContext('2d'); gr = q.createLinearGradient(0, 0, 64, 0);
  if (dark) { gr.addColorStop(0, '#0a3a1a00'); gr.addColorStop(0.5, '#0a3a1acc'); gr.addColorStop(1, '#0a3a1a00'); }
  else { gr.addColorStop(0, '#7ae07a00'); gr.addColorStop(0.24, '#7ae07a70'); gr.addColorStop(0.41, '#c8ffc0d0'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.59, '#c8ffc0d0'); gr.addColorStop(0.76, '#7ae07a70'); gr.addColorStop(1, '#7ae07a00'); }
  q.fillStyle = gr; q.fillRect(0, 0, 64, 128); q.globalCompositeOperation = 'destination-in'; gr = q.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.55, 'rgba(0,0,0,1)'); gr.addColorStop(0.92, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, 64, 128);
  return (D3DDP[dark] = c);
}
function d3ddBeam(g, x, y, w, h, a) {      // 하늘에서 내리는 빛기둥: 어두운 밑기둥 위에 빛. w 는 반 너비
  var im = d3ddPil(0), dk = d3ddPil(1); if (!(a > 0) || !(w > 0.3) || !im || !dk) return;
  g.save(); g.globalAlpha *= 0.5 * Math.min(1, a); g.drawImage(dk, x - w * 1.7, y - h, w * 3.4, h + 3); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a); g.drawImage(im, x - w * 1.35, y - h, w * 2.7, h + 3); g.restore();
}
// 빛의 띠: 두 손에서 가장 다친 아군에게 굵게 휘어 닿는다. 띠를 타고 빛 방울이 흐르고, 닿은 자리에서 둥근 방울이 작게 터진다
X.kind('dd_ray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var x0 = x + p.dir * 9, y0 = y - 9, x1 = tx(p.x1), y1 = tx(p.y1) - 4, k = G.out(f / 0.28), a = 1 - u01((f - 0.6) / 0.4), e = u01((f - 0.28) / 0.72), tm = V.calmN ? 0 : time, P = [], i, u, n = 14, bow = Math.min(22, 8 + Math.abs(x1 - x0) * 0.2), an, r;
  for (i = 0; i <= n; i++) { u = i / n * k; P.push([x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - sin(PI * u) * bow + sin(u * 9 + tm * 6) * 1.2]); }
  d3ddBand(g, P, a, 5.6); if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 1; i < P.length; i += 2) G.glow(g, P[i][0], P[i][1], 9, DD.g, 0.22 * a); g.restore(); }
  for (i = 0; i < 4; i++) { u = ((tm * 1.4 + i / 4) % 1) * k; d3ddDrop(g, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - sin(PI * u) * bow, 2.3, a); }
  if (e > 0) {
    G.soft(g, x1, y1 + 11, 17, DD.k, 0.55 * a, 0.6); G.glow(g, x1, y1, 14, DD.l, 0.5 * a * sin(PI * Math.min(1, e * 1.3 + 0.15)));
    d3ddLoop(g, G, x1, y1 + 12, 4 + 19 * G.out(e), (1 - e) * (1 - e) * 1.4, 1.5);
    for (i = 0; i < (V.lite ? 4 : 7); i++) { an = i * 0.9 + 0.3; r = 17 * G.out(e) * (0.6 + 0.4 * hs(i, 4)); d3ddDrop(g, x1 + cos(an) * r, y1 + 11 + sin(an) * r * 0.45 - 9 * sin(PI * e) * (0.5 + 0.5 * hs(i, 6)), 1.7 * (1 - e) + 0.3, 1 - e * e); }      // 둥근 방울이 튀어 오른다
    d3ddDrop(g, x1, y1, 2.8 * sin(PI * Math.min(1, e * 2.2)), 1 - u01(e * 2.2 - 0.6));
  }
} });
// 내리는 빛 (한 조각이 모두 그린다): 가까운 아군부터 차례로 발밑에서 빛 방울이 오른다. 각성은 하늘의 빛기둥이 박자마다 다르게 내린다 (가는 기둥 → 엇갈린 굵은 기둥 → 모두를 덮는 넓은 한 줄기).
//   끝에는 모두의 머리 위에서 빛 방울이 한꺼번에 내려앉아 발밑에 둥근 고리로 번지고, 떡잎이 빛가루와 함께 떠오른다
X.kind('dd_bless', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var A = p.A, t = f * p.dur, tm = V.calmN ? 0 : time, bi = p.bi || 0, i, e, a, q, k, j, w, mx = 0, my = -1e9, fy, tf;
  e = u01(t / 0.7); d3ddLoop(g, G, x, y + 6, 10 + 96 * G.out(e), (1 - e) * 0.8, 1.2 + 1.4 * (1 - e));      // 쓰는 이에게서 번지는 물결
  for (i = 0; i < A.length; i++) { mx += A[i][0] / A.length; my = Math.max(my, A[i][1]); }
  if (p.col && bi === 2 && A.length) { e = u01(t / 0.55); w = 30 * G.out(e / 0.35) * (1 - 0.55 * u01((e - 0.5) / 0.5)); d3ddBeam(g, mx, my + 16, w, 140, (1 - u01((e - 0.55) / 0.45)) * 0.22); G.glow(g, mx, my, 46, DD.g, 0.3 * (1 - e), 0.7); d3ddLoop(g, G, mx, my + 16, 8 + 46 * G.out(e), (1 - e) * 1.2, 2.2); }      // 셋째: 모두를 덮는 넓은 한 줄기
  for (i = 0; i < A.length; i++) {
    q = A[i]; e = u01((t - q[2]) / 0.6); if (e <= 0) continue; a = 1 - u01((t - q[2] - 0.45) / Math.max(0.2, p.dur - q[2] - 0.45)); fy = q[1] + 15;
    G.soft(g, q[0], fy, 14, DD.k, 0.5 * (1 - e) + 0.12 * a, 0.6);
    if (p.col && bi < 2) { w = bi ? 7.5 : 4; k = G.out(e / 0.3); d3ddBeam(g, q[0] + (bi ? (i % 2 ? 5 : -5) * (1 - k) : 0), fy, w * (1 - 0.6 * u01((e - 0.4) / 0.6)), bi ? 110 : 90, (1 - u01((e - 0.5) / 0.5)) * (bi ? 0.6 : 0.8)); if (bi) G.ring(g, q[0], fy, 5 + 9 * k, DD.w, (1 - e) * 0.8, { w: 1.2 }); }      // 첫째는 가늘게, 둘째는 굵게 옆에서 모여든다
    G.glow(g, q[0], q[1] - 2, 12, DD.l, (p.col ? 0.3 : 0.5) * a * sin(PI * Math.min(1, e * 1.5 + 0.2))); d3ddLoop(g, G, q[0], fy, 4 + 14 * G.out(e), (1 - e) * 1.1, 1.2);
    if (e < 1) for (j = 0; j < 4; j++) { k = u01(e * 1.25 - j * 0.08); d3ddDrop(g, q[0] + (j - 1.5) * 5.4 + sin(tm * 3 + j + i) * 1.2, fy - 2 - (7 + 14 * hs(j, i + 2)) * G.out(k), (1.6 - 0.4 * (j % 2)) * (1 - k * k) + 0.2, k > 0 ? 1 - k * k : 0); }      // 발밑에서 오르는 빛 방울
    if (!V.lite) G.embers(g, q[0], q[1] + 12, 18, 32, tm * 1.2, i + 5, i % 2 ? DD.l : DD.w, 4, a * u01((t - q[2]) * 5));
  }
  if (p.fin) {
    tf = t - 0.55;
    for (i = 0; i < A.length; i++) {
      q = A[i]; fy = q[1] + 15;
      if (tf > 0 && tf < 0.3) { k = tf / 0.3; k = k * k; j = q[1] - 30 + (fy - q[1] + 28) * k; G.streak(g, q[0], j - 9, q[0], j, 1.4, DD.l, 0.8); d3ddDrop(g, q[0], j, 2.4, 1); }      // 머리 위에서 한꺼번에 내려앉는 방울
      if (tf >= 0.3 && tf < 1.1) { e = (tf - 0.3) / 0.8; d3ddLoop(g, G, q[0], fy, 3 + 21 * G.out(e), (1 - e) * (1 - e) * 1.6, 1.8 * (1 - e) + 0.6); if (e < 0.5) d3ddLoop(g, G, q[0], fy, 2 + 11 * G.out(e * 2), (1 - e * 2), 1); G.glow(g, q[0], fy - 2, 12, DD.l, 0.4 * (1 - e) * (1 - e));
        for (j = 0; j < 4; j++) d3ddDrop(g, q[0] + (j - 1.5) * 7 * G.out(e), fy - 9 * sin(PI * u01(e * 1.6)) * (0.6 + 0.4 * hs(j, i)), 1.4 * (1 - u01(e * 1.6)), 1); }      // 발밑에 둥근 고리로 번진다
      k = u01((t - 0.75) / 1.2); if (k > 0 && k < 1) for (j = 0; j < 2; j++) { g.save(); g.translate(q[0] + (i % 2 ? 9 : -9) + (j ? 5 : -5) + sin(tm * 2.4 + i + j * 2) * 4, q[1] + 10 - 30 * k - j * 4); ddLeaf(g, 8, tm * (j ? 1.6 : -1.3) + i, 1 - k * k); g.restore(); }      // 떨어져 떠오르는 떡잎
      k = u01((t - 0.85) / (p.dur - 0.85)); if (k > 0 && k < 1) for (j = 0; j < (V.lite ? 3 : 6); j++) { e = (k * (0.7 + 0.5 * hs(j, i + 9)) + hs(j, i + 3) * 0.25) % 1; d3ddDrop(g, q[0] + (hs(j, i + 5) - 0.5) * 22 + sin(tm * 1.7 + j * 2 + i) * 2.5, fy - 4 - 34 * e, 0.9 + 0.5 * hs(j, i), sin(PI * e) * (1 - k * k)); }      // 오래 떠오르는 빛가루
    }
  }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dende', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('dende', big, { motion: big ? '신전의 빛을 세 번 내리기' : '두 손을 내밀어 위급한 아군부터 고치기',
    cast: function (c) { con(c); var a = c.dd = { dir: c.dx >= 0 ? 1 : -1, A: [] }; c.castPose(DD.g).sfx('holy'); K.G.buzz(c, 16);
      a.A.push({ x: tx(c.ux), y: tx(c.uy) - 7, t: c.V.gclk + 0.1, me: 1 });      // 쓰는 이 발밑에도 풀이 돋는다 (새싹은 아군 자리에만)
      c.ddm = c.fx('d3dd_meadow', { x: c.ux, y: c.uy, R: big ? 104 : 88, track: a, d: 0.15, dur: Z + 4.6 });
      c.ddp = [c.ddm, c.fx('d3dd_ground', { x: c.ux, y: c.uy, track: a, dur: Z + 4.4 }), c.fx('dd_hands', { x: c.ux, y: c.uy, dir: a.dir, track: a, dur: Z + 0.7 }), c.fx('d3dd_wings', { x: c.ux, y: c.uy, dir: a.dir, big: big, track: a, dur: Z + 1.5 })]; },
    cancel: function (c) { if (c.dd) c.dd.cancel = true; (c.ddp || []).forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, L) {
      var a = c.dd || (c.dd = { dir: 1, A: [], cancel: true }), A = [], w = null, wr = 2, now = c.V.gclk, px = tx(c.ux), py = tx(c.uy) - 7;
      c.who(true, function (x, y, k, u) { var r = u.hp / u.mhp, d = Math.abs(x - c.ux) + Math.abs(y - c.uy); A.push([tx(x), tx(y) - 7, Math.min(0.4, d * 0.07)]); if (r < wr) { wr = r; w = [x, y]; } }, 10);      // 가까운 아군부터 차례로
      if (!i && !big) { if (w) { c.fx('dd_ray', { x: c.ux, y: c.uy, x1: w[0], y1: w[1], dir: a.dir, track: a, dur: 1.15 }); a.A.push({ x: tx(w[0]), y: tx(w[1]) - 7, t: now + 0.2 }); } c.sfx('heal'); K.G.buzz(c, 18); return; }
      if (!a.sown) { a.sown = 1; A.forEach(function (q) { if (!a.A.some(function (o) { return Math.abs(o.x - q[0]) < 3 && Math.abs(o.y - q[1]) < 3; })) a.A.push({ x: q[0], y: q[1], t: now + q[2] }); }); }
      if (L) a.end = now + 0.5;
      if (L && big && c.ddp) c.ddp.push(c.fx('w3_prop', { x: c.ux, y: c.uy, track: a, key: 'p3_ajisa', way: 'rise', z: 0.98, dy: 15, gy: 70, gl: '#7af0d0', gr: 128, hot: 0.08, em: '#d8fff0', sway: 0.015, d: 0.05, dur: 4.2 }));
      c.fx('dd_bless', { x: c.ux, y: c.uy, A: A, col: big, fin: L, bi: i, track: a, dur: L ? 2.0 : 1.0 });
      c.who(true, function (x, y) { c.burst(x, y - 0.5, [DD.g, DD.w], c.lite ? 1 : 2, { spd: 14, up: 36, life: 0.6 }); }, 10);
      c.sfx(L ? 'heal' : 'buff'); K.G.buzz(c, L ? [30, 20, 60] : 18); if (L) c.light(c.ux, c.uy, 40, DD.g, big ? 0.35 : 0.5, 0.6);
    } });
});

// ── 강감찬: 두 둑의 자루가 풀리면 갈라졌던 물길이 한 줄기로 만난다 ──
(function () {
var R = Math.round, deep = '#092f62', blue = '#1264af', surf = '#1fb2de', mint = '#79f4f4', foam = '#f3ffff';
X.kind('gk_dam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var q = u01(p.t / p.hold), b = u01((p.t - p.hold) / 0.32), k = V.calmN ? 0 : b;
  g.save(); g.translate(R(x + p.dx * 11 + p.dy * p.off), R(y + 5 + p.dy * 11 + Math.abs(p.dx) * p.off));
  function box(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  g.globalAlpha = (1 - b) * u01(f * 7);
  var h = R(6 + q * 14);
  box(-8, -h, 16, h, blue); box(-8, -h, 16, 4, surf); box(-7, -h, 14, 1, foam); box(1, 2 - h, 4, 1, mint);
  for (var i = 0; i < 6; i++) {
    var j = i >> 1, a = R((i % 2 ? 1 : -1) * (4 + k * (8 + j * 3)) + p.dx * k * 11) - 4;
    var z = R(-4 - j * 5 - k * (12 - 3 * j) + k * k * 24 + p.dy * k * 11);
    a += j % 2 ? -1 : 0;
    box(a, z + 1, 9, 5, '#301e26'); box(a + 1, z, 7, 5, '#7f4935'); box(a + 2, z, 5, 3, '#c1844d');
    if (j === 2) { box(a, z - 2, 8, 3, '#4f2d22'); box(a, z - 2, 8, 1, '#d39759'); box(a + 6, z - 1, 1, 1, '#ffe3a5'); }
    box(a + 2, z, 4, 1, '#ffcd77'); box(a + 6, z + 2, 1, 1, '#4b3730');
    if (j === 2 && q > 0.54) {
      box(a + 1, z - 1, 4, R(q * 6), surf); box(a + 2, z - 1, 2, R(q * 4), mint);
    }
  }
  g.restore();
} });
// 물 밑은 발 아래로, 마루와 흰 거품만 발 앞으로 보낸다. 물길이 끝나면 잔물결도 그친다.
X.kind('gk_flood', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var zone = p.zid && V.skZone[p.zid], calm = V.calmN, t = p.t, w = p.ln, u = p.zid ? 1 : u01(t / 0.37);
  if (p.zid && !zone) return;
  var n = R(w * u), r = p.side * u01((p.dur - t - 0.1) / 0.25), speed = calm ? 12 : zone ? 30 : 88;
  var a = zone ? fade(f, 0.1, 0.1) * (0.56 + zone.pulse * 0.3) : u01((1 - f) * 4);
  g.save(); g.translate(x, y + (zone ? 0 : 2)); g.transform(p.dx, p.dy, p.dy, Math.abs(p.dx), 0, 0);
  function branch(k) { return R(r * (5 + 6 * sin(PI * k / w))); }
  var step = V.lite || zone ? 4 : 2;
  for (var i = 0; i < n; i += step) {
    var d = i - t * speed, mid = branch(i), h = zone ? 6 : (p.side ? 4 : 9) + R(1.4 * sin(d * 0.22) + sin(d * 0.47));
    var span = Math.min(step, n - i);
    g.globalAlpha = a; g.fillStyle = deep; g.fillRect(i, mid - h, span, h * 2 + 2);
    g.fillStyle = blue; g.fillRect(i, mid - h, span, h * 2);
    g.fillStyle = surf; g.fillRect(i, mid - h, span, h + R(2 * sin(d * 0.29)));
    g.fillStyle = mint; g.fillRect(i, mid - h, span, 1); g.fillRect(i, mid + h - 1, span, 1);
  }
  g.globalAlpha = a; g.fillStyle = foam;
  for (i = 0; i < (V.lite ? 8 : 22); i++) {
    var pos = R((hs(i, 4) * w + speed * t * (1 + hs(i, 1))) % w);
    if (pos < n) g.fillRect(pos, branch(pos) + R((hs(i, 3) - 0.5) * (p.side ? 6 : 11)), Math.min(n - pos, 2 + i % 7), 1);
  }
  g.restore();
} });
X.kind('gk_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var u = u01(p.t / 0.37), fall = u01((p.t - 0.28) / 0.27), calm = V.calmN;
  var size = (p.side ? 0.74 : p.big ? 1.23 : p.fin ? 1.05 : 0.88) * (calm ? 0.7 : 1);
  var head = R((p.ln - 8) * u), b = R(p.side * (5 + 6 * sin(PI * u)));
  g.save(); g.translate(x, y + 3); g.transform(p.dx, p.dy, p.dy, Math.abs(p.dx), 0, 0); // 뒤따르는 잔물결은 물길을 따라 발등에만 닿게 한다.
  g.globalAlpha = (1 - fall) * 0.85;
  for (var j = 0; j < (V.lite || calm ? 3 : 8); j++) {
    var m = R((hs(j, 5) * p.ln + p.t * 104) % p.ln);
    if (m >= head) continue;
    var v = R(p.side * (5 + 6 * sin(PI * m / p.ln)) + (p.side ? 3 : 5) + sin(j * 5 + m * 0.09) * 2);
    g.fillStyle = surf; g.fillRect(m, v - 2, 12, 3);
    g.fillStyle = mint; g.fillRect(m + 3, v - 2, 8, 1);
    g.fillStyle = foam; g.fillRect(m + 10, v - 3, 5, 1); g.fillRect(m + 13, v - 5, 1, 2);
  }
  g.translate(head, b);
  g.globalAlpha = (1 - fall * fall) * 0.34;
  var sy = size * (0.6 + 0.4 * sin(PI * u * 0.8)) * (1 - fall * 0.86), sx = Math.min(size, (head + 6) / 39);
  function fill(c, pts) {
    g.fillStyle = c; g.beginPath();
    for (var i = 0; i < pts.length; i += 2) g.lineTo(R((pts[i] - Math.min(0, pts[i + 1]) * (u - 0.58) * 0.43) * sx), R(pts[i+1] * sy));
    g.fill();
  }
  fill(deep, [-39,4,-28,1,-21,-3,-17,-8,-14,-15,-10,-18,-3,-19,4,-16,7,-10,3,-11,0,-8,1,-4,9,0,10,5,4,8,-18,7]);
  fill(blue, [-39,3,-23,-2,-14,-13,-5,-17,3,-14,-1,-12,-3,-7,1,-2,9,2,4,6,-12,6]);
  fill(surf, [-35,3,-23,-3,-15,-14,-8,-17,2,-14,-6,-11,-12,-4,-10,-10,-17,0,-9,-1,-17,3,-6,1,2,4,-20,5]);
  g.globalAlpha = (1 - fall * fall) * 0.95;
  fill(mint, [-30,0,-21,-5,-16,-14,-8,-19,-1,-18,6,-15,8,-10,4,-13,4,-9,0,-12,-6,-13,-14,-6,-10,-13,-18,-4]);
  fill(foam, [-24,-3,-17,-12,-16,-15,-12,-15,-11,-19,-5,-20,-4,-18,1,-19,3,-16,6,-16,8,-11,5,-14,2,-14,1,-16,-3,-15,-8,-17,-14,-12,-12,-15]);
  fill(surf, [-13,4,-8,0,-7,-7,-3,-10,-6,-6,-4,-2,0,0,-5,-1]);
  fill(mint, [-26,5,-12,4,-3,1,-6,4,3,1,6,-4,7,0,12,-2,8,5,4,7,-10,6]);
  fill(foam, [-17,6,0,4,4,2,3,4,10,1,7,5,3,6]);
  if (!calm) for (var l = 0; l < (V.lite ? 4 : 11); l++) {
    var roll = (hs(l, 14) + p.t * 2.44) % 1;
    g.fillStyle = l % 2 ? mint : foam;
    g.fillRect(R((8 + hs(l, 5) * 9 - roll * 39) * sx), R((6 - sin(roll * 5) * 2 - hs(l, 7) * 3) * sy), 2 + l % 4, 1 + l % 2);
  }
  if (!calm) for (var i = 0; i < (V.lite ? 5 : 15); i++) {
    var k = (hs(i, 9) + p.t * 2.3) % 1;
    g.fillStyle = i % 3 ? foam : mint;
    g.fillRect(R((2 + hs(i, 6) * 14 - k * 36) * sx), R(-(4 + (15 + 9 * hs(i, 8)) * 4 * k * (1-k)) * sy), 1 + i % 2, 1 + i % 3);
  }
  g.restore();
} });
// 덧그림 (8.9.31 뒤 · 붓은 K.G): 둑 틈으로 새는 물줄기, 물마루를 따라가는 흰 물안개, 맞은 자리마다 솟는 물보라. 앞서 다시 그린 물결 그림 위에 얹는다
X.kind('gk_spray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, i, e, q, fx, fy, E = p.E || []; if (!G) return;
  if (p.leak) {      // 터지기 전: 둑이 떨고 틈에서 물이 샌다
    q = u01(t / p.dur); for (i = 0; i < 3; i++) G.sparks(g, x + p.dx * 9 + (i - 1) * p.dy * 6, y - 6 + (i - 1) * p.dx * 6, (t * 2.2 + i * 0.33) % 1, i + 2, mint, { n: 4 + Math.round(4 * q), r: 12 + 10 * q, up: 0.2, len: 4, w: 1 });
    G.glow(g, x + p.dx * 8, y - 4, 12 + 8 * q, surf, 0.3 + 0.4 * q); return;
  }
  q = G.out(t / 0.45); fx = x + (tx(p.x1) - x) * q; fy = y + (tx(p.y1) - y) * q;
  if (t < 0.6) { e = 1 - u01((t - 0.3) / 0.3); G.glow(g, fx, fy - 8, p.fin ? 30 : 22, foam, 0.55 * e); G.glow(g, fx - p.dx * 14, fy - p.dy * 14 - 4, 18, mint, 0.4 * e); if (!V.lite) G.puff(g, fx, fy - 6, u01(t / 0.6), 3, '#eafcff', 0.45 * e, { n: 5, r: 16, s: 7, rise: 8 }); }
  for (i = 0; i < E.length; i++) { e = u01((t - 0.06 * i) / 0.55); if (e > 0 && e < 1) G.splash(g, E[i][0], E[i][1] + 2, p.fin ? 20 : 14, e, i + 5, mint, 0.9); }
  if (p.fin) { e = u01(t / 0.6); G.ring(g, tx(p.x1), tx(p.y1) + 4, 10 + 54 * G.out(e), foam, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); if (t > 0.2 && !V.lite) G.embers(g, (x + tx(p.x1)) / 2, (y + tx(p.y1)) / 2 + 10, Math.abs(tx(p.x1) - x) + 30, 34, (V.calmN ? 0 : time) * 1.1, 7, mint, 10, u01((t - 0.2) * 4) * u01((p.dur - t) / 0.7)); }
} });
function run(c, kind, dur, side, fin, big, zid) {
  var T = c.tiles, a = T[0], b = T[T.length - 1]; if (!a) return;
  var dx = T.length > 1 ? T[1][0] - a[0] : R(c.dx), dy = T.length > 1 ? T[1][1] - a[1] : R(c.dy);
  c.fx(kind, { x: a[0] - dx / 2, y: a[1] - dy / 2, x1: b[0], y1: b[1], dx: dx, dy: dy, ln: T.length * 16, side: side, fin: fin, big: big, zid: zid, dur: dur });
}
// 터진 물길 (한 번 구워 둔다 · 오른쪽으로 흐른다): 깊은 물, 휘도는 물결, 흰 거품 가장자리와 흙탕물 둑
function gkRiver(len) {
  return bake('gk_river' + len, len + 60, 96, 24, 48, function (q) { var i, n = Math.round(len / 6), gr; function bank(k, j, sd) { q.beginPath(); for (i = 0; i <= n; i++) { var u = i / n; q.lineTo(-14 + u * (len + 30), -27 * k * (0.62 + 0.38 * Math.min(1, u * 4)) - 4 * sin(u * 11 + sd) + (hs(i, sd) - 0.5) * j); } q.quadraticCurveTo(len + 34, 0, len + 16, 27 * k); for (i = n; i >= 0; i--) { u = i / n; q.lineTo(-14 + u * (len + 30), 27 * k * (0.62 + 0.38 * Math.min(1, u * 4)) + 4 * sin(u * 9 + sd) + (hs(i, sd + 1) - 0.5) * j); } q.closePath(); } q.fillStyle = '#1e160a70'; bank(1.42, 6, 1); q.fill(); q.fillStyle = '#6a4e2e'; bank(1.22, 6, 1); q.fill(); q.fillStyle = '#a8865a'; bank(1.12, 4, 1); q.fill(); q.fillStyle = '#f4fcff'; bank(1, 4, 1); q.fill(); gr = q.createLinearGradient(0, -27, 0, 27); gr.addColorStop(0, '#4ab8f0'); gr.addColorStop(0.3, '#1a78c8'); gr.addColorStop(0.6, '#0e4a92'); gr.addColorStop(1, '#3aa0e4'); q.fillStyle = gr; bank(0.88, 2.4, 1); q.fill(); q.save(); bank(0.88, 2.4, 1); q.clip(); for (i = 0; i < 44; i++) { var X0 = hs(i, 2) * len - 10, Y0 = (hs(i, 3) - 0.5) * 48, L = 18 + 34 * hs(i, 4); q.strokeStyle = i % 3 ? '#8adcff' : '#ffffff'; q.globalAlpha = 0.4 + 0.45 * hs(i, 5); q.lineWidth = 0.9 + 1.7 * hs(i, 6); q.beginPath(); q.moveTo(X0, Y0); q.bezierCurveTo(X0 + L * 0.3, Y0 - 5, X0 + L * 0.6, Y0 + 5, X0 + L, Y0 - 1); q.stroke(); } q.restore(); q.globalCompositeOperation = 'destination-out'; for (i = 0; i < 2; i++) { gr = q.createRadialGradient(44, 0, i ? 34 : 42, 44, 0, 66); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,1)'); q.fillStyle = gr; q.fillRect(-26, -50, 70, 100); } q.globalCompositeOperation = 'source-over'; });
}
function gkLog() {      // 둑에서 뜯겨 나와 떠내려가는 통나무
  return bake('gk_log', 54, 22, 27, 11, function (q) { var gr; q.fillStyle = '#1e120a'; q.beginPath(); q.ellipse(-20, 0, 5, 8, 0, 0, PI * 2); q.fill(); q.fillRect(-20, -8, 40, 16); q.beginPath(); q.ellipse(20, 0, 5.4, 8, 0, 0, PI * 2); q.fill(); gr = q.createLinearGradient(0, -7, 0, 7); gr.addColorStop(0, '#c8925a'); gr.addColorStop(0.4, '#8a5a30'); gr.addColorStop(1, '#4a2e18'); q.fillStyle = gr; q.fillRect(-21, -6.6, 41, 13.2); q.strokeStyle = '#3a2210'; q.lineWidth = 1; q.beginPath(); q.moveTo(-16, -2); q.lineTo(4, -3); q.moveTo(-10, 3); q.lineTo(14, 2); q.stroke(); q.fillStyle = '#e8c48c'; q.beginPath(); q.ellipse(20, 0, 4, 6.6, 0, 0, PI * 2); q.fill(); q.strokeStyle = '#a8763e'; q.beginPath(); q.ellipse(20, 0, 2, 3.6, 0, 0, PI * 2); q.stroke(); });
}
function gkPlume(k) {      // 솟구친 물기둥 하나 (한 번 구워 둔다 · 밑이 원점): 푸른 몸, 갈라지는 흰 물결, 위에서 부서지는 거품
  return bake('gk_plume' + k, 72, 180, 36, 166, function (q) { var i, gr; function bd(m) { q.beginPath(); q.moveTo(-18 - m, 4); q.bezierCurveTo(-13 - m, -40, -12 - m, -90, -19 - m, -126 - m); q.quadraticCurveTo(-12, -142 - m, -5, -130 - m); q.quadraticCurveTo(0, -158 - m, 7, -134 - m); q.quadraticCurveTo(15, -146 - m, 20 + m, -122 - m); q.bezierCurveTo(12 + m, -84, 13 + m, -40, 18 + m, 4); q.closePath(); } q.shadowColor = '#5ac0ff'; q.shadowBlur = 9; q.fillStyle = '#0c3a78'; bd(1.4); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(0, -150, 0, 4); gr.addColorStop(0, '#f4fcff'); gr.addColorStop(0.22, '#a4def8'); gr.addColorStop(0.55, '#3a9ce4'); gr.addColorStop(1, '#155aa8'); q.fillStyle = gr; bd(0); q.fill(); q.save(); bd(0); q.clip(); for (i = 0; i < 11; i++) { q.strokeStyle = i % 3 ? '#c8f0ff' : '#ffffff'; q.globalAlpha = 0.45 + 0.5 * hs(i, k); q.lineWidth = 1 + 2.4 * hs(i, k + 2); var X0 = -16 + 32 * hs(i, k + 4); q.beginPath(); q.moveTo(X0 * 0.9, 4 - 30 * hs(i, 5)); q.bezierCurveTo(X0 * 0.7, -50, X0 * 0.8, -90, X0 * 1.15, -140); q.stroke(); } q.restore(); q.globalAlpha = 1; for (i = 0; i < 30; i++) { var a = hs(i, k + 7) * PI * 2, r = 24 * sqrt(hs(i, k + 8)); q.fillStyle = i % 4 ? '#ffffff' : '#a8dcf8'; q.beginPath(); q.arc(cos(a) * r, -134 + sin(a) * r * 0.75, 1.2 + 3.6 * hs(i, k + 9), 0, PI * 2); q.fill(); } for (i = 0; i < 26; i++) { q.globalAlpha = 0.55 + 0.45 * hs(i, 3); q.fillStyle = i % 3 ? '#f4fcff' : '#8ad0f4'; q.beginPath(); q.ellipse(-27 + 54 * hs(i, k + 11), 3 - 13 * hs(i, k + 12) * hs(i, 6), 3 + 5 * hs(i, k + 13), 2.4 + 4 * hs(i, k + 14), 0, 0, PI * 2); q.fill(); } });      // 밑동은 부서지는 거품으로 감춘다
}
K.w3.plume = gkPlume;      // 왕건의 물보라도 같은 물기둥을 쓴다
X.kind('d3gk_surge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), D = p.len, k = V.calmN ? 1 : G.out(u01(t / 0.35)), ca = p.ca, sa = p.sa, i, e, a, h, px, py, an = atan2(sa / 0.86, ca), vs = Math.abs(ca); y += 6;
  if (!p.up) { for (i = 0; i < 5; i++) G.soft(g, x + ca * D * k * i / 4, y + sa * D * k * i / 4, 54, '#0a1420', 0.3 * al, 0.7); g.save(); g.translate(x, y); g.scale(1, 0.86); g.rotate(an); g.beginPath(); g.rect(-24, -48, (D + 60) * k, 96); g.clip(); put(g, gkRiver(D), 0, 0, 1, 1, al); if (!V.calmN) { g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 16; i++) { e = (tm * (0.9 + 0.5 * hs(i, 2)) + hs(i, 3)) % 1; a = (hs(i, 4) - 0.5) * 44; g.strokeStyle = i % 3 ? '#bfeaff' : '#ffffff'; g.globalAlpha = al * sin(PI * e) * 0.9; g.lineWidth = 1.4 + 1.4 * hs(i, 5); g.beginPath(); g.moveTo(e * D - 10, a); g.quadraticCurveTo(e * D + 6, a - 3, e * D + 24, a + 1); g.stroke(); } } g.restore(); if (!V.calmN) for (i = 0; i < 4; i++) { e = (tm * 0.42 + i * 0.27) % 1; a = (hs(i, 7) - 0.5) * 26; if (e > k) continue; g.save(); g.translate(x + ca * D * e - sa * a, y + sa * D * e + ca * a * 0.86 - 2 + 2 * sin(tm * 5 + i)); g.rotate(an + 0.35 * sin(tm * 2.2 + i * 2)); put(g, gkLog(), 0, 0, 0.8, 0.8, al * Math.min(1, sin(PI * e) * 4)); g.restore(); } if (!V.lite) G.drift(g, x + ca * D / 2, y + sa * D / 2 + 10, vs * D + 50, 50 + Math.abs(sa) * D, tm, 6, ['#ffffff', '#bfeaff'], 14, al * 0.8, { s: 1.6, fall: 0.5, sway: 2, round: 1 }); return; }      // 떠내려가는 통나무와 물살 (물길이 시작하는 쪽은 둥글게 옅어진다)
  if (V.calmN) return; var n = V.lite ? 7 : 10; for (i = 0; i <= n; i++) { e = (t - i / n * 0.32) / 0.66; if (e <= 0 || e >= 1) continue; a = i / n * D; h = (p.big ? 0.96 : 0.82) * (0.72 + 0.42 * hs(i, 2)) * Math.pow(sin(PI * Math.pow(e, 0.62)), 0.75); for (var s = -1; s <= 1; s += 2) { px = x + ca * a - sa * s * 24; py = y + sa * a + ca * s * 24 * 0.86; var nr = s * (ca >= 0 ? 1 : -1) > 0 && vs > 0.5; put(g, gkPlume(i % 2), px, py + 4, (i % 3 ? 1 : -1) * (0.72 + 0.3 * (1 - h)), h * (nr ? 0.26 : 1), 0.94 * (1 - Math.pow(e, 5))); } }      // 물길 양옆으로 차례차례 솟는 물벽
  e = u01(t / 0.55); px = x + ca * D; py = y + sa * D; a = u01((t - 0.3) / 0.6); if (a > 0 && a < 1) { G.ring(g, px, py, 12 + 90 * G.out(a), '#dff4ff', (1 - a) * (1 - a), { w: 7 * (1 - a) + 1, sq: 0.62 }); for (i = 0; i < 3; i++) G.splash(g, px + (i - 1) * 20, py, 46, a, i + 9, '#dff4ff', 1); }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('gangkamchan', big)].beats;
  K.reg('gangkamchan', big, { motion: big ? '두 갈래 물길을 터뜨려 모으기' : '막은 둑을 터뜨려 물길로 쓸기',
    cast: function (c) {
      con(c); c.dim(B[B.length - 1] + 0.6).castPose('#3a9ae8').sfx('water').shake(0.06); K.G.buzz(c, [10, 40, 10, 40, 10]);
      c.fx('gk_spray', { x: c.ux, y: c.uy, dx: c.dx, dy: c.dy, leak: 1, dur: B[0] });
      for (var i = 0; i < (big ? 2 : 1); i++) c.fx('gk_dam', { x: c.ux, y: c.uy, dx: c.dx, dy: c.dy, off: big ? i ? 9 : -9 : 0, hold: B[i], dur: B[i] + 0.32 });
    },
    beat: function (c, i, L) {
      var side = big && !L ? i ? 1 : -1 : 0;
      run(c, 'gk_flood', L ? 0.72 : B[B.length - 1] - B[i] + 0.1, side);
      run(c, 'gk_break', 0.55, side, L, big);
      var E = [], T = c.tiles, a0 = T[0], b0 = T[T.length - 1];
      c.hits(function (x, y) { E.push([tx(x), tx(y)]); c.burst(x, y, ['#3a9ae8', '#dff4ff'], c.lite ? 2 : 4, { spd: 50, up: 40, life: 0.45, grav: 120 }); }, 8);
      if (a0) c.fx('gk_spray', { x: a0[0], y: a0[1], x1: b0[0], y1: b0[1], dx: c.dx, dy: c.dy, E: E, fin: L, dur: L ? 1.6 : 0.7 });
      c.sfx('water').shake(L ? 0.32 : 0.16).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [70, 30, 130] : 26); if (L) { c.boom('quakeHit').flash('#dff4ff', 0.06).light(c.cx, c.cy, 44, '#3a9ae8', 0.6, 0.4); var gs = { x: c.ux + c.dx * 0.9, y: c.uy + c.dy * 0.9, ca: c.dx, sa: c.dy, len: (big ? 7 : 6) * 16 - 6, big: big }; c.fx('d3gk_surge', Object.assign({ dur: 4.8 }, gs)); c.fx('d3gk_surge', Object.assign({ dur: 1.3 }, gs, { L: 1, up: 1 })); c.at(0.3, function (c2) { c2.sfx('mar_splash').shake(0.26); K.G.buzz(c2, [50, 20, 50, 20, 100]); }); }
    },
    zone: function (c, e) { run(c, 'gk_flood', e.dur, 0, false, big, e.zid); } });
});
})();

// ── 왕건 (8.9.34 다시 그림 · 붓은 K.G): 물길이 먼저 밀려들고, 돛을 부풀린 배가 뱃머리로 물을 가르며 달려와 적 한가운데에 닿는다. 닿는 순간 물기둥과 두 갈래 물마루가 솟고
//   갑판에서 수군이 포물선을 그리며 뛰어내린다 (병사는 소환수 그림). 젖은 땅에 잔물결이 번지다 잦아든다. 각성은 푸른 돛의 큰 배와 작은 배 한 척. 박자와 숫자는 그대로 ──
(function () {
var WG = { ink: '#21172a', gold: '#ffbd4d', sky: '#64eff7', w: '#f5ffff', sea: '#1176b7', deep: '#0a2a4a', wood: '#a4582e', wd: '#5a2a20' };
// 돛 한 장: 앞으로 부푼 천 (밝은 면 · 제 빛깔 · 그늘), 가로 살, 돛대, 꼭대기의 붉은 깃발. (x, 0) 이 돛대 밑
function wgSail(g, x, h, w, t, royal) {
  var b = 3 + 1.2 * sin(t * 9), gr, i, y, k;
  g.strokeStyle = WG.ink; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, -4); g.lineTo(x, -h - 6); g.stroke(); g.strokeStyle = royal ? WG.gold : '#bf8052'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, -4); g.lineTo(x, -h - 6); g.stroke();
  function cloth(m) { g.beginPath(); g.moveTo(x - w * 0.34 - m, -h - m); g.quadraticCurveTo(x + w * 0.2, -h - 2 - m, x + w * 0.46 + m, -h + 2 - m); g.quadraticCurveTo(x + w * 0.7 + b + m, -h * 0.55, x + w * 0.58 + m, -13 + m); g.quadraticCurveTo(x + w * 0.1, -10 + m, x - w * 0.42 - m, -13 + m); g.quadraticCurveTo(x - w * 0.3 - m, -h * 0.55, x - w * 0.34 - m, -h - m); g.closePath(); }
  g.fillStyle = WG.ink; cloth(1.2); g.fill();
  gr = g.createLinearGradient(x - w * 0.4, 0, x + w * 0.7, 0); if (royal) { gr.addColorStop(0, '#15387e'); gr.addColorStop(0.45, '#2a66c4'); gr.addColorStop(0.8, '#58a8ee'); gr.addColorStop(1, '#2051b2'); } else { gr.addColorStop(0, '#d89a58'); gr.addColorStop(0.45, '#ffe4a0'); gr.addColorStop(0.8, '#fffcdf'); gr.addColorStop(1, '#e8ae68'); }
  g.fillStyle = gr; cloth(0); g.fill();
  g.save(); cloth(0); g.clip(); g.strokeStyle = royal ? WG.gold : '#bf8052'; g.lineWidth = 0.9; for (i = 1; i < 5; i++) { y = -13 - (h - 13) * i / 5; k = i / 5; g.beginPath(); g.moveTo(x - w * 0.5, y); g.quadraticCurveTo(x + w * 0.2, y + 2, x + w * 0.8 + b, y - 1); g.stroke(); }
  g.fillStyle = '#ffffff'; g.globalAlpha *= 0.28; g.beginPath(); g.ellipse(x + w * 0.38, -h * 0.6, w * 0.16, h * 0.3, 0.1, 0, PI * 2); g.fill(); g.restore();      // 부푼 자리의 빛
  g.fillStyle = WG.ink; g.beginPath(); g.moveTo(x, -h - 7); for (i = 0; i <= 6; i++) g.lineTo(x - i * 2.2, -h - 7 + sin(i * 0.8 - t * 12) * 1.4 - 1.6); for (i = 6; i >= 0; i--) g.lineTo(x - i * 2.2, -h - 7 + sin(i * 0.8 - t * 12) * 1.4 + (i > 4 ? 0.6 : 2.2)); g.closePath(); g.fill();
  g.fillStyle = '#d8283a'; g.beginPath(); g.moveTo(x, -h - 6.4); for (i = 0; i <= 6; i++) g.lineTo(x - i * 2.1, -h - 6.6 + sin(i * 0.8 - t * 12) * 1.4 - 1); for (i = 6; i >= 0; i--) g.lineTo(x - i * 2.1, -h - 6.8 + sin(i * 0.8 - t * 12) * 1.4 + (i > 4 ? 0 : 1.5)); g.closePath(); g.fill();
  g.fillStyle = WG.gold; g.beginPath(); g.arc(x, -h - 7, 1.5, 0, PI * 2); g.fill();
}
// 배 한 척 (오른쪽을 본다. 뱃머리가 x 0 쯤, 물 위의 선이 y 0): 휜 뱃전, 널판의 결, 금빛 난간, 옆에 건 방패, 뱃머리가 걷어 올리는 물
function wgHull(g, G, big, t, lite) {
  var w = big ? 58 : 45, i, gr, x, h;
  wgSail(g, big ? -36 : -25, big ? 44 : 36, big ? 23 : 20, t, big); if (big) wgSail(g, -14, 33, 14, t + 0.15, false);
  function side(m) { g.beginPath(); g.moveTo(-w - m, -13 - m); g.quadraticCurveTo(-w * 0.5, -10 - m, -2, -12 - m); g.quadraticCurveTo(5 + m, -14 - m, 9 + m * 1.4, -19 - m); g.quadraticCurveTo(7 + m, -6, -3, 2 + m); g.lineTo(-w + 8, 2 + m); g.quadraticCurveTo(-w - 2 - m, -2, -w - m, -13 - m); g.closePath(); }
  g.fillStyle = WG.ink; side(1.3); g.fill(); gr = g.createLinearGradient(0, -14, 0, 3); gr.addColorStop(0, '#c87a40'); gr.addColorStop(0.35, WG.wood); gr.addColorStop(1, WG.wd); g.fillStyle = gr; side(0); g.fill();
  g.save(); side(0); g.clip(); g.strokeStyle = '#411e29'; g.lineWidth = 0.7; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-w, -8 + i * 3.4); g.quadraticCurveTo(-w * 0.5, -5.4 + i * 3.4, 8, -9 + i * 3.6); g.stroke(); }
  g.strokeStyle = WG.gold; g.lineWidth = 2; g.beginPath(); g.moveTo(-w, -12.4); g.quadraticCurveTo(-w * 0.5, -9.4, -2, -11.4); g.quadraticCurveTo(5, -13.4, 9, -18.4); g.stroke(); g.strokeStyle = '#ffe8a8'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(-w, -13.2); g.quadraticCurveTo(-w * 0.5, -10.2, -2, -12.2); g.stroke(); g.restore();
  g.fillStyle = WG.ink; g.fillRect(-w - 1, -21, 13, 10); g.fillStyle = '#8e4530'; g.fillRect(-w, -20, 11, 8); g.fillStyle = '#c87a40'; g.fillRect(-w, -20, 11, 2); g.fillStyle = WG.gold; g.fillRect(-w - 2, -22.4, 15, 1.8);      // 고물의 작은 다락
  for (i = 0; i < (big ? 5 : 3); i++) { x = -12 - i * 8.4; g.fillStyle = WG.ink; g.beginPath(); g.arc(x, -7.4, 3.8, 0, PI * 2); g.fill(); g.fillStyle = big ? WG.gold : '#3a86d8'; g.beginPath(); g.arc(x, -7.4, 2.9, 0, PI * 2); g.fill(); g.fillStyle = big ? '#fff2b8' : '#a8dcff'; g.beginPath(); g.arc(x - 0.8, -8.3, 1.2, 0, PI * 2); g.fill(); }      // 뱃전의 방패
  g.save(); g.globalAlpha *= 0.85;      // 물: 배 밑의 띠와 뱃머리의 물마루, 뒤로 끌리는 흰 물살
  g.fillStyle = WG.sea; g.beginPath(); g.moveTo(-w - 14, 2); g.quadraticCurveTo(-w * 0.5, -1.4 + sin(t * 7), 4, 1); g.quadraticCurveTo(12, 4, 14, 6); g.lineTo(-w - 14, 6); g.closePath(); g.fill();
  g.fillStyle = WG.sky; for (i = 0; i < (lite ? 4 : 8); i++) { x = -i * 8 - 4 + ((t * 30) % 8); g.beginPath(); g.ellipse(x, 2.6 + sin(t * 9 + i) * 0.8, 4.4, 1, 0, 0, PI * 2); g.fill(); }
  g.restore();
  h = 9 + 2 * sin(t * 18); g.fillStyle = WG.sea; g.beginPath(); g.moveTo(2, 3); g.quadraticCurveTo(8, -h * 0.6, 15, -h); g.quadraticCurveTo(13, -2, 18, 4); g.closePath(); g.fill(); g.fillStyle = WG.sky; g.beginPath(); g.moveTo(5, 2); g.quadraticCurveTo(10, -h * 0.5, 15, -h); g.quadraticCurveTo(12, -3, 13, 3); g.closePath(); g.fill(); g.fillStyle = WG.w; g.beginPath(); g.ellipse(15, -h, 2.6, 1.8, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(18.4, -h + 3.4, 1.4, 1, 0, 0, PI * 2); g.fill();
  if (!lite) for (i = 0; i < 4; i++) G.streak(g, -w - 30 - i * 6, 3 + i * 1.2, -w - 6, 2 + i * 0.9, 0.9, WG.w, 0.5);
}
// 닻 한 개 (밑이 (0, 0), 위로 선다): 먹선 · 쇠빛 · 밝은 결. 상륙한 자리에 내리꽂혀 끝까지 남는다
function wgAnchor(g) {
  function shape(m, col) { g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 3.2 + m; g.beginPath(); g.moveTo(0, -22); g.lineTo(0, 0); g.stroke(); g.beginPath(); g.moveTo(-11, -8); g.quadraticCurveTo(-9, 2, 0, 1); g.quadraticCurveTo(9, 2, 11, -8); g.stroke();
    g.lineWidth = 2.2 + m; g.beginPath(); g.moveTo(-6, -18); g.lineTo(6, -18); g.stroke(); g.lineWidth = 1.6 + m; g.beginPath(); g.arc(0, -25, 3, 0, PI * 2); g.stroke();
    [[-11, -8, -1], [11, -8, 1]].forEach(function (q) { g.beginPath(); g.moveTo(q[0] - q[2] * (3.5 + m * 0.5), q[1] + 2 + m * 0.5); g.lineTo(q[0] + q[2] * 0.5, q[1] - 5 - m); g.lineTo(q[0] + q[2] * (3 + m * 0.5), q[1] + 2 + m * 0.5); g.fill(); }); }
  shape(2.4, WG.ink); shape(0, '#9ab0c8'); g.strokeStyle = '#f0f8ff'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-0.8, -21); g.lineTo(-0.8, -3); g.stroke(); g.beginPath(); g.moveTo(-10.4, -7); g.quadraticCurveTo(-8.6, 0.6, -2, 0.2); g.stroke();
}
// 배가 가른 물길 (바닥): 쓰는 이 자리에서 상륙한 자리까지 물이 길게 밀려들고, 흰 거품이 양옆을 따라 흐른다. 물이 빠진 뒤에도 젖은 자국이 남는다
X.kind('d3wg_wake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || (p.ship && p.ship.t >= p.ship.dur && !p.ship.land)) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, q = G.out(t / p.hold), x0 = x, y0 = y + 6, x1 = tx(p.x1), y1 = tx(p.y1) + 6, ex = x0 + (x1 - x0) * q, ey = y0 + (y1 - y0) * q, fo = u01((p.dur - t) / 0.8), wet = 1 - u01((t - p.hold - 1.0) / 1.3), D = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, nx = -(y1 - y0) / D, ny = (x1 - x0) / D, i, k, s, w = p.big ? 9 : 7.5, n;
  g.save(); g.globalAlpha *= fo; g.lineCap = 'round';
  g.strokeStyle = '#061420'; g.globalAlpha *= 0.3; g.lineWidth = w * 2 + 5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.globalAlpha /= 0.3;      // 젖은 자국
  if (wet > 0) { g.save(); g.globalAlpha *= wet;
    g.strokeStyle = WG.sea; g.globalAlpha *= 0.8; g.lineWidth = w * 2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = WG.sky; g.globalAlpha *= 0.5; g.lineWidth = w * 0.9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.globalAlpha /= 0.4;
    n = Math.max(4, Math.round(D * q / 7)); g.fillStyle = WG.w;
    for (i = 0; i < n; i++) { k = ((i + 0.5) / n + tm * 0.12) % 1; for (s = -1; s <= 1; s += 2) { g.globalAlpha = g.globalAlpha; g.beginPath(); ell(g, x0 + (ex - x0) * k + nx * s * (w + sin(tm * 6 + i * 1.7 + s) * 1.4), y0 + (ey - y0) * k + ny * s * (w + sin(tm * 6 + i * 1.7 + s) * 1.4), 3.2, 1.3, atan2(y1 - y0, x1 - x0), 0, PI * 2); g.fill(); } }      // 양옆의 흰 거품
    if (!V.lite) for (i = 0; i < 5; i++) { k = (i / 5 + tm * 0.3) % 1; G.streak(g, x0 + (ex - x0) * k, y0 + (ey - y0) * k + (i % 2 ? 2.5 : -2.5), x0 + (ex - x0) * Math.min(1, k + 0.12), y0 + (ey - y0) * Math.min(1, k + 0.12) + (i % 2 ? 2.5 : -2.5), 0.9, WG.w, 0.6 * (1 - k)); }
    g.restore(); }
  g.restore();
} });
X.kind('wg_ship', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var q = p.land ? 0 : 1 - u01(p.t / p.hold), t = V.calmN ? 0 : p.t + (p.land ? p.hold : 0), run = V.calmN ? 7 * q : (p.big ? 39 : 36) * q * (1.25 - 0.25 * q), dip = V.calmN ? 0 : p.land ? 3 * sin(PI * u01(f * 7)) + 2.5 * u01(f * 3) : -2 * sin(q * PI), al = p.land ? 1 - u01((f - 0.62) / 0.38) : 0.6 + 0.4 * u01(p.t / 0.09), i, k, e, ex, ey, n = p.big ? 5 : 3;
  g.save(); g.translate(x, y + 4); g.scale(p.dir, 1);
  if (!p.land) { g.save(); g.globalAlpha *= 0.5 * u01(p.t / 0.12); g.fillStyle = WG.sea; g.beginPath(); g.ellipse(-run * 0.5 - 20, 4 - p.slope * q * 0.5, 44 + run * 0.5, 7, 0, 0, PI * 2); g.fill(); g.fillStyle = WG.sky; g.beginPath(); g.ellipse(-run * 0.5 - 14, 3 - p.slope * q * 0.5, 34 + run * 0.4, 3, 0, 0, PI * 2); g.fill(); g.restore(); }      // 먼저 밀려드는 물길
  g.globalAlpha *= al;
  g.save(); g.translate(-run, dip - p.slope * q); if (p.land) g.rotate(-0.05 * u01(f * 3)); wgHull(g, G, p.big, t, V.lite); g.restore();
  if (p.big) { g.save(); g.translate(-(run * 1.13 + 10), dip + 24 - p.slope * q); g.scale(0.76, 0.76); wgHull(g, G, false, t + 0.12, true); g.restore(); }
  if (p.land) for (i = 0; i < n; i++) {      // 갑판에서 뛰어내리는 수군의 자취
    e = u01((p.t - i * 0.05) / 0.32); if (e <= 0 || e >= 1) continue; k = i / n * PI * 2 + 0.6; ex = 6 + cos(k) * 17; ey = -2 + sin(k) * 9;
    G.streak(g, -22 - i * 6 + (ex + 22 + i * 6) * Math.max(0, e - 0.3), -14 + (ey + 14) * Math.max(0, e - 0.3) - sin(PI * Math.max(0, e - 0.3)) * 18, -22 - i * 6 + (ex + 22 + i * 6) * e, -14 + (ey + 14) * e - sin(PI * e) * 18, 1.8, WG.sky, 0.9); G.flare(g, -22 - i * 6 + (ex + 22 + i * 6) * e, -14 + (ey + 14) * e - sin(PI * e) * 18, 4, WG.w, 1, i);
  }
  g.restore();
} });
// 닿는 순간: 물기둥과 양옆으로 갈라지는 물마루, 맞은 자리마다 왕관 꼴 물보라. 젖은 땅에 잔물결이 번지다 잦아든다
X.kind('wg_surf', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.6), size = p.big ? 42 : 33, fo = u01((p.dur - t) / 0.9), E = p.E || [], i, k, gr;
  g.save(); g.globalAlpha *= fo;
  G.soft(g, x, y + 4, size * 1.7, WG.deep, 0.75 * u01(t * 8), 0.6); G.glow(g, x, y + 4, size * 1.25, WG.sea, 0.6 * u01(t * 8) * (1 - 0.6 * u01((t - 1.6) / 1.2)), 0.6);      // 젖은 땅
  for (i = 0; i < 3; i++) { k = (t * 0.55 + i / 3) % 1; G.ring(g, x, y + 5, size * (0.3 + 1.1 * k), WG.sky, 0.5 * (1 - k) * u01((t - 0.3) * 3), { w: 1, core: false }); }      // 잔물결
  if (!V.lite) for (i = 0; i < 6; i++) G.glow(g, x + cos(i * 1.05 + 0.3) * size * 0.7, y + 5 + sin(i * 1.05 + 0.3) * size * 0.36, 2.4, WG.w, 0.6 * (0.5 + 0.5 * sin(tm * 5 + i * 2)));
  g.restore();
  if (t < 0.12) G.glow(g, x, y - 6, size * 1.4, '#ffffff', (1 - t / 0.12) * 0.6);
  if (t < 0.8) { k = 1 - u01((t - 0.3) / 0.5); G.pillar(g, x, y + 6, (p.big ? 19 : 15) * (1 - u01(t / 0.8) * 0.5), (p.big ? 96 : 78) * G.back(t / 0.16) * (1 - 0.35 * u01((t - 0.3) / 0.5)), WG.sky, k * 0.95); G.pillar(g, x, y + 6, (p.big ? 9 : 7), (p.big ? 80 : 64) * G.back(t / 0.14), WG.w, k * 0.8);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - u01((t - 0.15) / 0.4)) * 0.9; gr = g.createRadialGradient(x, y - 4, 0, x, y - 4, size * G.back(t / 0.2)); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#bff6ff'); gr.addColorStop(0.8, '#64eff790'); gr.addColorStop(1, '#1176b700'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 4, size * G.back(t / 0.2) + 0.5, 0, PI * 2); g.fill(); g.restore(); }      // 솟는 물기둥과 부푸는 물의 반구
  for (i = -1; i <= 1; i += 2) if (e < 1) {      // 양옆으로 갈라지는 물마루: 어두운 밑 · 푸른 몸 · 흰 마루
    k = G.out(e); var bx = x + i * size * (0.25 + 0.95 * k), h = size * 0.7 * sin(PI * Math.min(1, e * 1.15)) + 2, ww = 10 + 8 * k;
    g.save(); g.globalAlpha *= 1 - e * e; g.translate(bx, y + 6); g.scale(i, 1);
    g.fillStyle = WG.deep; g.globalAlpha *= 0.6; g.beginPath(); g.moveTo(-ww - 1, 1); g.quadraticCurveTo(-ww * 0.3, -h * 0.6 - 1, ww * 0.5, -h - 1.4); g.quadraticCurveTo(ww * 1.5 + 1, -h * 0.8, ww * 1.1 + 1, -h * 0.3); g.quadraticCurveTo(ww * 0.8, -h * 0.5, ww * 0.6 + 1, 1); g.closePath(); g.fill(); g.globalAlpha /= 0.6;
    gr = g.createLinearGradient(0, -h, 0, 0); gr.addColorStop(0, WG.w); gr.addColorStop(0.22, '#bff6ff'); gr.addColorStop(0.5, '#64eff7d0'); gr.addColorStop(1, '#1176b780'); g.fillStyle = gr; g.beginPath(); g.moveTo(-ww, 0); g.quadraticCurveTo(-ww * 0.3, -h * 0.6, ww * 0.5, -h); g.quadraticCurveTo(ww * 1.4, -h * 0.8, ww * 1.05, -h * 0.32); g.quadraticCurveTo(ww * 0.8, -h * 0.5, ww * 0.6, 0); g.closePath(); g.fill();
    g.strokeStyle = WG.w; g.lineWidth = 0.8; g.globalAlpha *= 0.7; for (k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-ww * (0.6 - 0.3 * k), -1); g.quadraticCurveTo(-ww * 0.1 + k * 3, -h * 0.5, ww * (0.3 + 0.1 * k), -h * 0.9); g.stroke(); } g.globalAlpha /= 0.7;      // 물결의 결
    g.fillStyle = WG.w; for (k = 0; k < 6; k++) { g.beginPath(); g.ellipse(ww * (0.45 + 0.13 * k) + sin(tm * 9 + k) * 1.2, -h - 0.6 + k * k * 0.5, 2.8 - k * 0.3, 2 - k * 0.15, 0, 0, PI * 2); g.fill(); }
    g.restore();
  }
  G.ring(g, x, y + 5, 8 + size * 1.8 * G.out(e), WG.sky, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 });
  if (t > 0.22) {      // 닻: 뱃머리에서 떨어져 한가운데에 꽂히고 쇠사슬이 팽팽해진다. 끝까지 남는다
    k = Math.pow(u01((t - 0.22) / 0.16), 2); var ax = x + (p.dir || 1) * 12, ay = y + 17 - 84 * (1 - k), ut = t - 0.38, sc = p.big ? 1.75 : 1.5, gy0 = y + 17;
    g.save(); g.globalAlpha *= fo;
    G.shadow(g, ax, gy0 + 1, 6 + 10 * k, 0.45 * k);
    for (i = 1; i < 9; i++) { var ck = i / 9, chx = ax - (p.dir || 1) * (2 + (36 + (ax - x) * (p.dir || 1)) * ck), chy = (ay - 24 * sc) + ((y - 10) - (ay - 24 * sc)) * ck + (ut < 0 ? 0 : 9 * sin(PI * ck)); g.fillStyle = WG.ink; g.beginPath(); ell(g, chx, chy, 2.7, 2, 0, 0, PI * 2); g.fill(); g.fillStyle = i % 2 ? '#c8d8e8' : '#8a9ab0'; g.beginPath(); ell(g, chx, chy, 1.7, 1.1, 0, 0, PI * 2); g.fill(); }      // 쇠사슬
    g.translate(ax, ay); g.rotate((p.dir || 1) * (ut < 0 ? 0 : 0.22 + (V.calmN ? 0 : 0.1 * sin(ut * 40) * Math.max(0, 1 - ut / 0.4)))); g.scale(sc, sc); wgAnchor(g); g.restore();
    if (ut >= 0 && ut < 0.5) { k = ut / 0.5; G.ring(g, ax, gy0, 6 + size * 1.3 * G.out(k), WG.w, (1 - k) * (1 - k), { w: 4 * (1 - k) + 0.8 }); G.splash(g, ax, gy0, 24, k, 21, WG.w, 0.95); if (ut < 0.1) G.glow(g, ax, gy0 - 8, 34, '#ffffff', (1 - ut / 0.1) * 0.6); if (!V.lite) { G.crack(g, ax, gy0, 26, 9, 0.8 * (1 - k)); G.sparks(g, ax, gy0 - 4, k, 17, WG.gold, { n: 8, r: 34, up: 0.6, len: 6 }); } }
    if (ut >= 0 && ut < 1.5) G.dust(g, ax, gy0 + 4, ut / 1.5, 5, 0.32 * (1 - ut / 1.5));
  }
  for (i = 0; i < E.length; i++) G.splash(g, E[i][0], E[i][1] + 8, 13, u01((t - 0.03 * i) / 0.6), i + 3, WG.sky, 0.95);
  if (!V.lite) { for (i = 0; i < 4; i++) G.splash(g, x + cos(i * 1.6 + 0.8) * size * 0.8, y + 5 + sin(i * 1.6 + 0.8) * size * 0.4, 10, u01((t - 0.08 - 0.05 * i) / 0.6), i + 9, WG.w, 0.8); if (e < 1) G.sparks(g, x, y - 4, e, 13, WG.w, { n: 14, r: size * 1.5, up: 0.9, len: 6, grav: 30 }); }
} });
// 고려 수군의 깃발 (한 번 구워 둔다 · 깃대 밑이 원점): 창날 깃대. 깃폭은 바람에 물결치게 따로 그린다. 땅에는 모래톱과 밀려온 물
function wgShore(R) {
  return bake('wg_shore' + R, R * 2.8, R * 1.9, R * 1.4, R * 0.95, function (q) { var i, a, r; q.scale(1, 0.62); function rim(k, j, sd) { q.beginPath(); for (i = 0; i < 80; i++) { a = i / 80 * PI * 2; r = R * k * (1 + j * (0.05 * sin(a * 5 + sd) + 0.04 * sin(a * 9 + sd * 2))); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); } [['#0a244a70', 1.26, 1, 1], ['#1a78b8', 1.18, 1, 1], ['#4ac0ec', 1.1, 1.3, 2], ['#f4fdff', 1.02, 1.5, 3], ['#c8a468', 0.96, 1.4, 3], ['#ecd29a', 0.9, 1.3, 3]].forEach(function (c) { q.fillStyle = c[0]; rim(c[1], c[2], c[3]); q.fill(); }); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 0.9); gr.addColorStop(0, '#f8e6b8'); gr.addColorStop(1, '#e0c082'); q.fillStyle = gr; rim(0.84, 1.2, 3); q.fill(); for (i = 0; i < 70; i++) { a = hs(i, 1) * PI * 2; r = R * 0.8 * sqrt(hs(i, 2)); q.fillStyle = i % 3 ? '#c09a5a' : '#fff6d8'; q.globalAlpha = 0.7; q.beginPath(); q.arc(cos(a) * r, sin(a) * r, 0.7 + 1.1 * hs(i, 3), 0, PI * 2); q.fill(); } q.globalAlpha = 1; for (i = 0; i < 5; i++) { a = i * 1.3 + 0.5; r = R * 0.62; q.save(); q.translate(cos(a) * r, sin(a) * r); q.scale(1, 1.3); q.fillStyle = '#9a6a4a'; q.beginPath(); q.arc(0, 0.8, 4.6, PI, 0); q.fill(); q.fillStyle = ['#ffd8c8', '#fff0e0', '#ffc8b0'][i % 3]; q.beginPath(); q.arc(0, 0, 4, PI, 0); q.fill(); q.restore(); } });
}
function wgPole() { return bake('wg_pole', 20, 160, 10, 156, function (q) { q.fillStyle = '#2a160c'; q.fillRect(-2.6, -136, 5.2, 138); var gr = q.createLinearGradient(-2, 0, 2, 0); gr.addColorStop(0, '#d8a468'); gr.addColorStop(1, '#7a4a24'); q.fillStyle = gr; q.fillRect(-1.5, -135, 3, 136); q.fillStyle = '#2a160c'; q.beginPath(); q.moveTo(-6, -134); q.lineTo(0, -155); q.lineTo(6, -134); q.fill(); q.fillStyle = '#eef6ff'; q.beginPath(); q.moveTo(-4, -135); q.lineTo(0, -151); q.lineTo(0, -135); q.fill(); q.fillStyle = '#9ab0c8'; q.beginPath(); q.moveTo(0, -151); q.lineTo(4, -135); q.lineTo(0, -135); q.fill(); q.fillStyle = '#e8383a'; q.beginPath(); q.ellipse(0, -131, 5.4, 4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffb040'; q.fillRect(-3, -133.4, 6, 2); }); }
function wgFlag(g, x, y, s, h, c1, c2, t, al) {      // 물결치는 깃폭: 톱니 가장자리와 가운데의 해
  var n = 13, i, L = 58 * h, H = 40 * h, P = [], Q2 = []; if (!(al > 0) || h < 0.1) return; for (i = 0; i <= n; i++) { var u = i / n, w = sin(u * 7 - t * 7) * 6 * u * h; P.push([x + s * u * L, y + w]); Q2.push([x + s * u * L * 0.96, y + H + w * 0.9 + 3 * u]); } function shp(m) { g.beginPath(); P.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0] + (i === n ? s * m : 0), p[1] - m); }); for (i = 1; i < 6; i++) { var a = P[n], b = Q2[n], v = i / 6; g.lineTo(a[0] + (b[0] - a[0]) * v + s * (i % 2 ? 7 * h + m : m), a[1] + (b[1] - a[1]) * v); } Q2.slice().reverse().forEach(function (p) { g.lineTo(p[0], p[1] + m); }); g.closePath(); } g.save(); g.globalAlpha *= al; g.fillStyle = '#1a1024'; shp(1.5); g.fill(); g.fillStyle = c1; shp(0); g.fill(); g.save(); shp(0); g.clip(); for (i = 0; i < n; i++) { g.fillStyle = cos(i / n * 7 - t * 7) > 0 ? '#ffffff' : '#000000'; g.globalAlpha = al * 0.15 * Math.abs(cos(i / n * 7 - t * 7)); g.fillRect(Math.min(P[i][0], P[i + 1][0]), y - 12, L / n + 1, H + 30); } g.globalAlpha = al; var m0 = P[6], cy = m0[1] + H * 0.5; g.fillStyle = c2; g.beginPath(); g.arc(m0[0], cy, 10 * h, 0, PI * 2); g.fill(); g.strokeStyle = c2; g.lineWidth = 2.4 * h; for (i = 0; i < 8; i++) { var an = i * PI / 4; g.beginPath(); g.moveTo(m0[0] + cos(an) * 12.5 * h, cy + sin(an) * 12.5 * h); g.lineTo(m0[0] + cos(an) * 16 * h, cy + sin(an) * 16 * h); g.stroke(); } g.restore(); g.restore();
}
X.kind('d3wg_host', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.4)), i, a, e, F = p.big ? [[-2.62, 1, '#f4f4f8', '#2a5ac0'], [-2.0, 1.1, '#c8303a', '#ffd060'], [-1.32, 1.16, '#2a5ac0', '#ffd060'], [-0.62, 1.02, '#ffc04a', '#c8303a'], [2.9, 0.82, '#2aa08a', '#f4f4f8']] : [[-2.45, 1, '#c8303a', '#ffd060'], [-1.57, 1.12, '#2a5ac0', '#ffd060'], [-0.7, 1, '#f4f4f8', '#2a5ac0']], h, px, py; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.6, '#06182c', 0.4 * al, 0.62); e = 1 + 0.03 * sin(tm * 1.8); put(g, wgShore(R), x, y, k * e, k * e, al); if (!V.calmN) for (i = 0; i < 2; i++) { e = (tm * 0.35 + i * 0.5) % 1; G.ring(g, x, y, R * (1.22 - 0.24 * e), '#ffffff', 0.8 * sin(PI * e) * al, { w: 2.6, sq: 0.62, core: false }); } for (i = 0; i < F.length; i++) { h = V.calmN ? 1 : G.back(u01((t - 0.32 - i * 0.1) / 0.2)); if (h <= 0) continue; a = F[i][0]; px = x + cos(a) * R * 0.94; py = y + sin(a) * R * 0.5; e = (1 - Math.min(1, h)) * 190; g.save(); g.globalAlpha *= al; G.shadow(g, px, py - 4, 12, 0.5); g.restore(); put(g, wgPole(), px, py - e, 0.8, F[i][1] * 0.5, al); wgFlag(g, px + (cos(a) < 0.1 ? -2 : 2), py - e - 126 * F[i][1] * 0.5, cos(a) < 0.1 ? -1 : 1, 0.68 * F[i][1] * u01((t - 0.42 - i * 0.1) * 5), F[i][2], F[i][3], tm + i, al); } return; }      // 상륙한 자리에 깃발이 줄지어 꽂혀 나부낀다
  if (V.calmN) return; for (i = 0; i < 9; i++) { e = (t - 0.03 * (i % 4)) / 0.62; if (e > 0 && e < 1) { a = i / 9 * PI * 2 + 0.3; put(g, K.w3.plume(i % 2), x + cos(a) * R * 1.02, y + sin(a) * R * 0.63, 0.7, (sin(a) > 0.1 ? 0.28 : 0.86) * (0.8 + 0.4 * hs(i, 3)) * Math.pow(sin(PI * Math.pow(e, 0.62)), 0.8), 0.95 * (1 - Math.pow(e, 5))); } } G.splash(g, x, y, 62, u01(t / 0.7), 4, '#eafaff', 1); e = u01(t / 0.55); G.ring(g, x, y, 14 + 112 * G.out(e), '#bff0ff', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); for (i = 0; i < F.length; i++) { e = (t - 0.48 - i * 0.1) / 0.35; if (e > 0 && e < 1) { a = F[i][0]; px = x + cos(a) * R * 0.94; py = y + sin(a) * R * 0.58; G.ring(g, px, py, 4 + 26 * G.out(e), '#ffe9b0', 1 - e, { w: 2.6, sq: 0.6 }); G.puff(g, px, py, e, i, '#e0c690', 0.6, { n: 5, r: 14, s: 6, flat: 1 }); } } if (!V.lite) G.embers(g, x, y, R * 2, 130, tm, 7, WG.gold, 12, u01((p.dur - t) / 0.5));
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('wanggeon', big)].beats;
  K.reg('wanggeon', big, { motion: big ? '수군 다섯과 함께 적진에 상륙하기' : '수군 셋과 함께 적 한가운데 상륙하기',
    cast: function (c) {
      con(c); c.dim(B[0] + 0.9).sfx('shout').sfx('water'); K.G.buzz(c, [12, 40, 12, 40, 12]);
      c.ship = c.fx('wg_ship', { x: c.cx, y: c.cy, dir: c.dx >= 0 ? 1 : -1, slope: c.calm ? 0 : c.dy * 27, big: big, hold: B[0], dur: B[0] + 0.9 });
      c.fx('d3wg_wake', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, ship: c.ship, big: big, hold: B[0], dur: B[0] + 3.3 });
      if (!c.calm) c.pose('hop', B[0], 3);
    },
    cancel: function (c) { if (c.ship) c.ship.t = c.ship.dur; },
    beat: function (c) {
      var p = c.ship, E = [];
      if (p) { p.land = true; p.x = c.cx; p.y = c.cy; p.t = 0; p.dur = big ? 2.4 : 2.2; }
      c.hits(function (x, y) { E.push([x * 16 + 8, y * 16 + 1]); c.burst(x, y, [WG.sky, WG.w, WG.gold], c.lite || c.calm ? 3 : 6, { spd: 60, up: 50, life: 0.5, grav: 120 }); }, 8);
      c.fx('d3wg_host', { x: c.cx, y: c.cy, R: big ? 72 : 62, big: big, dur: 4.9 }); c.fx('d3wg_host', { x: c.cx, y: c.cy, L: 1, up: 1, R: big ? 72 : 62, big: big, dur: 1.8 });
      c.fx('wg_surf', { x: c.cx, y: c.cy, big: big, E: E, dir: c.dx >= 0 ? 1 : -1, dur: big ? 3.5 : 3.3 });
      c.at(0.38, function (c2) { c2.boom('slam').sfx('sword').shake(0.26); K.G.buzz(c2, [40, 20, 80]); });
      c.boom('slam').sfx('mar_splash').shake(big ? 0.42 : 0.34).stop(0.06).flash(WG.w, 0.06).light(c.cx, c.cy, 44, WG.sky, 0.7, 0.4); K.G.buzz(c, [70, 30, 130]); c.at(0.22, function (c2) { c2.boom('quakeHit').shake(0.14); });
    } });
});
})();

// ── 최무선 (8.9.34 다시 그림 · 붓은 K.G): 겨눈 자리에 붉은 테가 그려지고, 나무 수레에 얹은 청동 화포가 불을 뿜는다. 불화살 묶음이 꼬리를 끌며 포물선으로 날아 꽂히면
//   자리마다 불길이 치솟고 그을음이 남는다. 마지막 묶음에는 화약이 한꺼번에 터져 큰 불덩이와 검은 연기가 오른다 (각성은 화포 셋, 가운데 화살은 푸른 불). 박자와 숫자는 그대로 ──
// 화포 한 대 (소환수 그림과 쏘는 모습이 함께 쓴다): 바큇살 달린 두 바퀴, 나무 받침, 테를 두른 청동 포신. 오른쪽을 본다. (0, 0) 이 바닥
function cmCart(g, pose) {
  var ink = '#231722', shot = pose === 'atk', die = pose === 'die', i, gr, k;
  function wheel(x) { g.fillStyle = ink; g.beginPath(); g.arc(x, -4.6, 5.2, 0, PI * 2); g.fill(); g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(x, -4.6, 4.2, 0, PI * 2); g.fill(); g.fillStyle = '#3a2414'; g.beginPath(); g.arc(x, -4.6, 2.9, 0, PI * 2); g.fill(); g.strokeStyle = '#c88a48'; g.lineWidth = 0.7; for (k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + cos(k * 0.785) * 3.6, -4.6 + sin(k * 0.785) * 3.6); g.lineTo(x - cos(k * 0.785) * 3.6, -4.6 - sin(k * 0.785) * 3.6); g.stroke(); } g.fillStyle = '#ed9433'; g.beginPath(); g.arc(x, -4.6, 1.3, 0, PI * 2); g.fill(); g.fillStyle = '#ffe882'; g.beginPath(); g.arc(x - 0.4, -5, 0.5, 0, PI * 2); g.fill(); }
  g.fillStyle = ink; g.fillRect(-10.6, -9, 20.4, 4.6); g.fillStyle = '#8a4a24'; g.fillRect(-9.8, -8.2, 18.8, 3); g.fillStyle = '#c87a40'; g.fillRect(-9.8, -8.2, 18.8, 0.9);      // 받침
  g.save(); g.translate(shot ? -3 : -1, die ? -6 : -10); g.rotate(die ? 0.1 : -0.48);
  function barrel(m) { g.beginPath(); g.moveTo(-8 - m, -3 - m); g.lineTo(9, -2.6 - m); g.lineTo(12 + m, -3.6 - m); g.lineTo(12 + m, 3.6 + m); g.lineTo(9, 2.6 + m); g.lineTo(-8 - m, 3 + m); g.quadraticCurveTo(-10.4 - m, 0, -8 - m, -3 - m); g.closePath(); }
  g.fillStyle = ink; barrel(1); g.fill(); gr = g.createLinearGradient(0, -3.6, 0, 3.6); gr.addColorStop(0, '#ffe09a'); gr.addColorStop(0.3, '#c8923a'); gr.addColorStop(0.7, '#8a5a20'); gr.addColorStop(1, '#4a2c10'); g.fillStyle = gr; barrel(0); g.fill();
  for (i = -5; i <= 7; i += 6) { g.fillStyle = ink; g.fillRect(i - 0.4, -3.8, 2.8, 7.6); g.fillStyle = '#ed9433'; g.fillRect(i, -3.4, 2, 6.8); g.fillStyle = '#ffe882'; g.fillRect(i, -3.4, 2, 1.6); }      // 포신의 테
  g.fillStyle = ink; g.beginPath(); g.ellipse(12, 0, 1.4, 2.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ff5a19'; g.beginPath(); g.ellipse(12, 0, 0.7, 1.6, 0, 0, PI * 2); g.fill();
  if (shot) { g.fillStyle = '#ff6518'; g.beginPath(); g.moveTo(12, -3); g.lineTo(21, 0); g.lineTo(12, 3); g.closePath(); g.fill(); g.fillStyle = '#ffe882'; g.beginPath(); g.moveTo(12, -1.8); g.lineTo(18.4, 0); g.lineTo(12, 1.8); g.closePath(); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(13.4, 0, 1.6, 1, 0, 0, PI * 2); g.fill(); }
  g.restore(); wheel(-5.4); wheel(5.4);
}
(function () {
var CM = { ink: '#321929', coal: '#812330', red: '#f2421e', fire: '#ffa91b', sun: '#fff47d', hot: '#ffffea', blue: '#4df5ff', sm: ['#2a2024', '#5a4a4c', '#9a8a84'] };
// 쏘기 전의 화포와 타들어 가는 심지 (첫 박자가 와야 소환수가 생긴다). 겨눈 자리의 붉은 테도 함께 그린다
X.kind('cm_prime', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = u01((p.dur - p.t) / 0.28), shot = !V.calmN && p.t > p.start && p.t < p.start + 0.11, k = u01(p.t / Math.max(0.05, p.start)), ax = tx(p.qx), ay = tx(p.qy) + 4, i, an;
  if (G) { g.save(); g.globalAlpha *= a; G.soft(g, ax, ay, 46, '#1a0c08', 0.5 * u01(p.t * 6), 0.62); G.ring(g, ax, ay, 40 - 6 * G.out(u01(p.t / 0.3)), CM.red, 0.7, { w: 1.3, sq: 0.62 }); for (i = 0; i < 4; i++) { an = i * PI / 2 + time * 0.8; G.streak(g, ax + cos(an) * 41, ay + sin(an) * 25, ax + cos(an) * 30, ay + sin(an) * 18.6, 1.5, CM.sun, 0.8); } g.restore();      // 정해 둔 자리
    if (p.t < 0.3) G.dust(g, x, y + 6, p.t / 0.3, 3, 0.3 * (1 - p.t / 0.3)); }
  g.save(); g.translate(x, y + 7); g.scale(p.side * 1.15, 1.15); g.globalAlpha *= a; cmCart(g, shot ? 'atk' : ''); g.restore();
  if (G && p.t < p.start) { G.flare(g, x - p.side * (9 - 8 * k), y - 5 - 3 * k, 4 + 2 * sin(time * 40), CM.sun, a, time * 6); if (!V.lite) G.sparks(g, x - p.side * (9 - 8 * k), y - 5 - 3 * k, (p.t * 5) % 1, Math.floor(p.t * 5), CM.sun, { n: 4, r: 8, up: 0.5, len: 3, w: 0.8 }); }      // 심지의 불씨
} });
// 불화살 한 자루 (오른쪽을 본다): 어두운 대 · 금빛 줄, 붉은 깃, 불붙은 촉
function cmArrow(g, G, core) {
  g.fillStyle = CM.ink; g.fillRect(-12.6, -1.3, 15.4, 2.6); g.fillStyle = '#c88a48'; g.fillRect(-12, -0.6, 14, 1.2); g.fillStyle = CM.sun; g.fillRect(-11, -0.6, 12, 0.5);
  g.fillStyle = CM.ink; g.beginPath(); g.moveTo(-13, 0); g.lineTo(-10, -3.8); g.lineTo(-6.4, -3.4); g.lineTo(-8, 0); g.lineTo(-6.4, 3.4); g.lineTo(-10, 3.8); g.closePath(); g.fill(); g.fillStyle = CM.red; g.beginPath(); g.moveTo(-12, 0); g.lineTo(-9.8, -2.8); g.lineTo(-7.4, -2.6); g.lineTo(-8.8, 0); g.lineTo(-7.4, 2.6); g.lineTo(-9.8, 2.8); g.closePath(); g.fill();
  g.fillStyle = CM.ink; g.beginPath(); g.moveTo(2, -3.2); g.lineTo(9, 0); g.lineTo(2, 3.2); g.closePath(); g.fill(); g.fillStyle = core ? '#bff8ff' : CM.sun; g.beginPath(); g.moveTo(3, -2); g.lineTo(7.6, 0); g.lineTo(3, 2); g.closePath(); g.fill();
}
X.kind('cm_volley', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var big = p.big, calm = V.calmN, lite = V.lite || V.fxK < 1, side = p.x1 >= p.x ? 1 : -1, n = big && !lite ? 2 : 1, i, j, b, lag, q, h, dx, dy, core, ax, ay, u, steps = lite ? 6 : 12, P, col;
  x += 10 * side; y -= 7;
  if (!calm && f < 0.7) {      // 포구의 불과 연기
    if (f < 0.25) { G.flare(g, x, y, 16 * (1 - f / 0.25) + 3, CM.sun, 1 - f / 0.25, 0.4); G.glow(g, x, y, 18, CM.red, (1 - f / 0.25) * 0.8); if (!lite) G.sparks(g, x, y, f / 0.25, p.sd + 3, CM.sun, { n: 7, r: 20, up: 0.6, len: 5 }); }
    G.dust(g, x + side * 3, y - 4 - 10 * f, f / 0.7, p.sd + 1, 0.24 * (1 - f / 0.7), 0, CM.sm);
  }
  for (b = n * 2; b >= 0; b--) {      // 높이와 출발이 다른 불화살도 모두 같은 박자에 닿는다
    i = (b % 2 ? -1 : 1) * Math.ceil(b / 2); lag = Math.abs(i) * 0.08; q = (f - lag) / (1 - lag); if (q <= 0) continue;
    h = (calm ? 21 : 41) - Math.abs(i) * 14 / n + 2 * i; dx = tx(p.x1) - x + side * i * 20 / n; dy = tx(p.y1) - y + 4 + (i % 2) * 6; core = big && !i; col = core ? CM.blue : CM.fire; P = [];
    for (j = steps; j >= 0; j--) { u = q - (calm ? 0.14 : 0.34) * j / steps; if (u < 0) continue; P.push([x + dx * u, y + dy * u - 4 * h * u * (1 - u)]); }
    if (P.length > 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round'; [[core ? '#0c7aa4' : CM.red, core ? 6 : 4.6, 0.3], [col, core ? 2.6 : 2, 0.85], ['#ffffff', 0.8, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = L[2]; g.beginPath(); for (j = 0; j < P.length; j++) g[j ? 'lineTo' : 'moveTo'](P[j][0], P[j][1]); g.stroke(); }); g.restore(); }      // 꼬리: 지나온 포물선
    ax = x + dx * q; ay = y + dy * q - 4 * h * q * (1 - q);
    G.glow(g, ax, ay, core ? 11 : 8, col, 0.8);
    g.save(); g.translate(ax, ay); g.rotate(atan2(dy - 4 * h * (1 - 2 * q), dx)); g.scale(core ? 1.3 : big ? 0.86 : 1, core ? 1.3 : big ? 0.86 : 1); cmArrow(g, G, core); g.restore();
    G.flare(g, ax, ay, core ? 7 : 5, core ? '#ffffff' : CM.sun, 0.9, time * 5 + b);
  }
} });
// 꽂힌 자리들 (바닥): 자리마다 치솟는 불길과 고리, 남는 그을음과 불씨. 마지막(fin)에는 화약이 터져 큰 불덩이와 검은 연기, 그을린 땅의 금이 빛나다 식는다
X.kind('cm_powder', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var calm = V.calmN, lite = V.lite || V.fxK < 1, n = p.big && !lite ? 2 : 1, t = f * p.dur, tm = calm ? 0 : time, fo = u01((p.dur - t) / (p.fin ? 0.9 : 0.35)), e = u01(t / 0.5), i, cx, cy, blue, cols, k, R = p.fin ? 44 : 30;
  y += 4; g.save(); g.globalAlpha *= fo;
  G.soft(g, x, y, R * 1.25, '#0c0604', (p.fin ? 0.75 : 0.5) * u01(t * 10), 0.62);
  if (p.fin) { k = 1 - u01((t - 0.3) / 1.5); G.crack(g, x, y - 4, R * 1.1, p.sd + 3, 0.8); if (k > 0) { g.save(); g.globalAlpha *= k; G.crack(g, x, y - 4, R * 1.1, p.sd + 3, 0.9, CM.fire); g.restore(); G.glow(g, x, y, R * 0.7, CM.red, 0.45 * k, 0.62); } }
  for (i = -n; i <= n; i++) {
    cx = x + p.side * i * 20 / n; cy = y + (i % 2) * 6; blue = p.big && !i; cols = blue ? ['#0c7aa4', CM.blue, '#eaffff'] : [CM.red, CM.fire, CM.sun];
    G.soft(g, cx, cy, 11, '#0c0604', 0.7, 0.6);
    G.fire(g, cx, cy + 1, p.fin ? 15 : 11, (p.fin ? 30 : 20) * (0.5 + 0.5 * G.back(u01(t / 0.16))) * (1 - 0.6 * u01((t - 0.25) / (p.dur - 0.25))), tm * 1.5, i + p.sd, (calm ? 0.6 : 0.9) * (1 - u01((t - p.dur * 0.55) / (p.dur * 0.45))), cols);
    if (e < 1) { G.ring(g, cx, cy, 4 + (p.fin ? 22 : 15) * G.out(e), cols[1], (1 - e) * (1 - e), { w: 2.4 * (1 - e) + 0.6 }); if (!lite && !calm) G.sparks(g, cx, cy - 4, e, i + 5 + p.sd, cols[2], { n: p.fin ? 7 : 4, r: p.fin ? 26 : 16, up: 0.9, len: 5 }); }
    if (!lite && t > 0.2) { k = u01((t - 0.2) / (p.dur - 0.2)); G.dust(g, cx, cy - 12 - 16 * k, k, i + 9, 0.17 * (1 - k), 0, CM.sm); }
  }
  g.restore();
  if (!p.fin) return;
  if (t < 0.12) G.glow(g, x, y - 8, 70, '#ffffff', (1 - t / 0.12) * 0.7);
  g.save(); g.globalCompositeOperation = 'lighter'; k = 1 - u01((t - 0.3) / 0.4); if (k > 0) { g.globalAlpha *= k; var RR = 42 * G.back(t / 0.22), gr = g.createRadialGradient(x, y - 8, 0, x, y - 8, RR); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, CM.sun); gr.addColorStop(0.72, '#ffa91be6'); gr.addColorStop(0.92, '#f2421e90'); gr.addColorStop(1, '#f2421e00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 8, RR + 0.5, 0, PI * 2); g.fill(); } g.restore();      // 화약의 큰 불덩이
  G.ring(g, x, y, 10 + 84 * G.out(e), CM.fire, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.62 });
  if (!lite && !calm) { if (e < 1) { G.sparks(g, x, y - 6, e, 21, CM.sun, { n: 16, r: 70, up: 0.8, len: 8, grav: 26 }); G.debris(g, x, y, u01(t / 0.9), 17, '#5a3a28', { n: 8, r: 56, h: 26, s: 2.8 }); }
    for (i = 0; i < 5; i++) { k = u01((t - 0.18 - i * 0.07) / 1.4); if (k > 0 && k < 1) G.dust(g, x + (i - 2) * 9 + sin(i * 2.1) * 4, y - 10 - (14 + i * 7) * k, k, i + 2, 0.24 * (1 - k) * fo, i === 2, CM.sm); }      // 위로 걷히는 검은 연기
    G.embers(g, x, y + 8, 80, 50, tm, 5, CM.fire, 10, u01((t - 0.3) * 3) * fo); }
} });
// 줄지어 솟는 작은 불화살과 꽂힌 자리 (그림만, 숫자는 큰 묶음이 맡는다): 박자마다 화통에서 여섯 자루가 잇달아 솟아 겨눈 자리 둘레에 흩어져 꽂힌다
function cmSpot(a, k, j) { var an = hs(k * 7 + j, 3) * PI * 2, r = 11 + 27 * Math.sqrt(hs(k * 5 + j, 9)); return [a.x1 + cos(an) * r, a.y1 + 4 + sin(an) * r * 0.6]; }
X.kind('d3cm_salvo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = V.gclk - a.t0, lite = V.lite || V.fxK < 1, m = lite ? 3 : a.big ? 4 : 6, k, j, i, tl, q, S, h, dx, dy, ax, ay, u, e, x0 = a.x0 + 10 * a.side, y0 = a.y0 - 7, P;
  for (k = 0; k < a.B.length; k++) { if (t < a.B[k] - 0.6 || t > a.B[k] + 1.0) continue;
    for (j = 0; j < m; j++) { tl = a.B[k] - 0.46 + j * 0.055; q = (t - tl) / 0.5; if (q <= 0) continue; S = cmSpot(a, k, j);
      if (q < 1) { h = 30 + 14 * hs(k + j, 5); dx = S[0] - x0; dy = S[1] - y0; P = [];
        for (i = 5; i >= 0; i--) { u = q - 0.24 * i / 5; if (u < 0) continue; P.push([x0 + dx * u, y0 + dy * u - 4 * h * u * (1 - u)]); }
        if (P.length > 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineJoin = 'round'; [[CM.red, 3.4, 0.3], [CM.fire, 1.5, 0.85], ['#ffffff', 0.6, 0.8]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = L[2]; g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); }); g.restore(); }
        ax = x0 + dx * q; ay = y0 + dy * q - 4 * h * q * (1 - q); G.glow(g, ax, ay, 6, CM.fire, 0.8);
        g.save(); g.translate(ax, ay); g.rotate(atan2(dy - 4 * h * (1 - 2 * q), dx)); g.scale(0.64, 0.64); cmArrow(g, G, 0); g.restore();
        if (q < 0.16) G.flare(g, x0, y0, 8 * (1 - q / 0.16) + 1, CM.sun, 1 - q / 0.16, j);
      } else { e = (t - tl - 0.5) / 0.3; if (e < 1) { G.flare(g, S[0], S[1] - 3, 10 * (1 - e) + 1, CM.sun, 1 - e, j); G.ring(g, S[0], S[1], 3 + 11 * G.out(e), CM.fire, (1 - e) * (1 - e), { w: 1.7 }); if (!lite) G.sparks(g, S[0], S[1] - 3, e, k * 9 + j, CM.sun, { n: 3, r: 11, up: 0.8, len: 4 }); } } } }
} });
// 타는 땅 (바닥): 꽂힌 화살대가 비스듬히 서서 타고, 자리마다 그을음이 쌓인다. 박자 사이에도 꺼지지 않고, 끝난 뒤에 천천히 잦아들어 그을음과 화살대만 남는다
X.kind('d3cm_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = V.gclk - a.t0, tm = V.calmN ? 0 : time, lite = V.lite || V.fxK < 1, m = lite ? 3 : a.big ? 4 : 6, Z = a.B[a.B.length - 1], fo = u01((p.dur - f * p.dur) / 0.9), hot = 1 - u01((t - Z - 1.5) / 1.7), k, j, S, age, fl, tl, ex, ey, sw;
  g.save(); g.globalAlpha *= fo; g.lineCap = 'round';
  if (t > a.B[0]) { G.soft(g, a.x1, a.y1 + 4, 50, '#0c0604', 0.45 * u01((t - a.B[0]) * 4), 0.62); if (hot > 0) G.glow(g, a.x1, a.y1 + 4, 44, CM.red, 0.2 * hot, 0.62); }
  for (k = 0; k < a.B.length; k++) for (j = 0; j < m; j++) { age = t - (a.B[k] + 0.04 + j * 0.055); if (age <= 0) continue; S = cmSpot(a, k, j);
    G.soft(g, S[0], S[1], 10, '#0c0604', 0.8 * u01(age * 8), 0.6);
    tl = (hs(k * 3 + j, 11) - 0.5) * 0.8 - a.side * 0.55; ex = S[0] + sin(tl) * 10; ey = S[1] - cos(tl) * 10;      // 날아온 쪽으로 기운 화살대
    g.strokeStyle = CM.ink; g.lineWidth = 2.6; g.beginPath(); g.moveTo(S[0], S[1]); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = hot > 0 ? '#c88a48' : '#6a4a38'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(S[0], S[1]); g.lineTo(ex, ey); g.stroke();
    g.fillStyle = CM.ink; g.beginPath(); g.arc(ex, ey, 2.3, 0, PI * 2); g.fill(); g.fillStyle = hot > 0 ? CM.red : CM.coal; g.beginPath(); g.arc(ex, ey, 1.4, 0, PI * 2); g.fill();
    if (hot > 0) { fl = (7 + 2.4 * sin(tm * 9 + j * 2.1 + k)) * (0.5 + 0.5 * hot) * u01(age * 6); sw = sin(tm * 6 + j + k * 2) * 1.6; G.glow(g, S[0], S[1] - 3, 9, CM.fire, 0.45 * hot);
      g.fillStyle = CM.red; g.beginPath(); g.moveTo(S[0] - 3.4, S[1]); g.quadraticCurveTo(S[0] - 3.6, S[1] - fl * 0.55, S[0] + sw, S[1] - fl); g.quadraticCurveTo(S[0] + 3.6, S[1] - fl * 0.55, S[0] + 3.4, S[1]); g.closePath(); g.fill();
      g.fillStyle = CM.fire; g.beginPath(); g.moveTo(S[0] - 2.3, S[1]); g.quadraticCurveTo(S[0] - 2.4, S[1] - fl * 0.42, S[0] + sw * 0.7, S[1] - fl * 0.74); g.quadraticCurveTo(S[0] + 2.4, S[1] - fl * 0.42, S[0] + 2.3, S[1]); g.closePath(); g.fill();
      g.fillStyle = CM.sun; g.beginPath(); g.moveTo(S[0] - 1.2, S[1]); g.quadraticCurveTo(S[0] - 1.2, S[1] - fl * 0.28, S[0] + sw * 0.4, S[1] - fl * 0.46); g.quadraticCurveTo(S[0] + 1.2, S[1] - fl * 0.28, S[0] + 1.2, S[1]); g.closePath(); g.fill(); }
    else if ((j + k) % 2) G.glow(g, S[0], S[1], 4, CM.red, 0.35); }
  if (!lite && hot > 0 && t > a.B[0]) G.embers(g, a.x1, a.y1 + 12, 76, 44, tm, 7, CM.fire, 9, hot * 0.8);
  g.restore();
} });
// 화약의 꽃: 마지막 묶음이 터진 뒤 불씨 하나가 하늘로 솟아 커다란 불꽃놀이로 핀다. 불똥은 버들가지처럼 늘어져 땅을 비춘다
X.kind('d3cm_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track && p.track.cancel || V.calmN) return; var t = f * p.dur, cx = x, top = Math.min(y - 92, Math.max(y - 128, V.cam.y + 96)), S2 = p.big ? [[0, 0, 0.3, 1.2, 0], [-52, 34, 0.55, 0.72, 1], [54, 26, 0.72, 0.78, 2], [-16, -40, 0.95, 0.66, 3]] : [[0, 0, 0.3, 1.1, 0], [44, 34, 0.62, 0.7, 1]], C = [['#ff9a2a', '#fff0a8'], ['#ff5a4a', '#ffd0b0'], ['#ffd84a', '#ffffff'], ['#6ad8ff', '#f0ffff']];
  S2.forEach(function (s, m) { var u = t - s[2], X0 = cx + s[0], Y0 = top + s[1], i, j, a, e, v, r, n, c = C[s[4]], al; if (u < 0) { e = u01((t - s[2] + 0.3) / 0.3); if (e > 0) { e = G.out(e); G.streak(g, cx + s[0] * 0.3, y - 10 + (Y0 - y + 10) * Math.max(0, e - 0.3), X0 - s[0] * 0.7 * (1 - e), y - 10 + (Y0 - y + 10) * e, 3.4, '#ffd27a', 0.95); G.glow(g, X0 - s[0] * 0.7 * (1 - e), y - 10 + (Y0 - y + 10) * e, 9, '#ffffff', 1); } return; } if (u > 1.5) return; e = G.out(u01(u / 0.55)); al = 1 - Math.pow(u01(u / 1.5), 2); if (u < 0.16) { G.glow(g, X0, Y0, 90 * s[3], '#ffffff', (1 - u / 0.16) * 0.9); } G.glow(g, X0, Y0, 105 * s[3], c[0], 0.42 * al); G.glow(g, x, y + 4, 110, c[0], 0.3 * al, 0.5);
    for (j = 0; j < 3; j++) { n = [26, 18, 11][j]; if (V.lite) n >>= 1; v = Math.max(0, e - 0.34 * (1 - u01((u - 0.3) / 1.2) * 0.45)); var dr = 46 * Math.pow(Math.max(0, u - 0.25), 1.7), d0 = 46 * Math.pow(Math.max(0, u - 0.42), 1.7), H, w = [2.5, 2.1, 1.8][j], P; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (H = 0; H < 2; H++) { P = []; for (i = H; i < n; i += 2) { a = (i + j * 0.5) / n * PI * 2 + 0.1 * hs(i, j); r = [86, 60, 34][j] * s[3] * (0.93 + 0.14 * hs(i, j + 3)); P.push([X0 + cos(a) * r * v, Y0 + sin(a) * r * v + d0, X0 + cos(a) * r * e, Y0 + sin(a) * r * e + dr]); } var A2 = al * (0.75 + 0.25 * sin(u * 40 + H * 3)), q;      // 불똥은 한 겹씩 묶어 한 번에 긋는다 (하나하나 칠하면 느린 기기가 멈칫한다)
        for (q = 0; q < 3; q++) { g.strokeStyle = q === 2 ? '#ffffff' : j === 1 ? c[1] : c[0]; g.globalAlpha = A2 * [0.3, 0.8, 0.9][q]; g.lineWidth = w * [2.6, 1, 0.5][q]; g.beginPath(); P.forEach(function (o) { var k = q === 2 ? 0.62 : q === 1 ? 0.3 : 0; g.moveTo(o[0] + (o[2] - o[0]) * k, o[1] + (o[3] - o[1]) * k); g.lineTo(o[2], o[3]); }); g.stroke(); } g.fillStyle = '#ffffff'; g.globalAlpha = A2; g.beginPath(); P.forEach(function (o) { g.moveTo(o[2] + w * 0.7, o[3]); g.arc(o[2], o[3], w * 0.7, 0, PI * 2); }); g.fill(); if (u > 0.3) P.forEach(function (o, m2) { if ((m2 + Math.floor(u * 16)) % 4 === 0) G.flare(g, o[2], o[3], 6.5, '#ffffff', al, m2); }); } g.restore(); } });
} });
// 화약에 그을린 땅에 남는 불꽃 무늬 (한 번 구워 둔다): 불똥이 떨어진 자리가 국화처럼 둥글게 타 들어갔다
function cmBurst(R, hot) {
  return bake('cm_burst' + R + hot, R * 2.6, R * 1.7, R * 1.3, R * 0.85, function (q) { var i, j, a, r; q.scale(1, 0.62); if (!hot) { var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.25); gr.addColorStop(0, '#0c0604f0'); gr.addColorStop(0.6, '#1a0c06c8'); gr.addColorStop(1, '#1a0c0600'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.25, 0, PI * 2); q.fill(); } else { q.globalCompositeOperation = 'lighter'; } for (j = 0; j < 3; j++) { var n = [12, 20, 28][j]; for (i = 0; i < n; i++) { a = (i + j * 0.5) / n * PI * 2; r = R * [0.34, 0.66, 1][j] * (0.94 + 0.12 * hs(i, j)); var r0 = r - R * 0.25; q.lineCap = 'round'; (hot ? [['#ff5a14', 7, 0.16], ['#ff5a14', 2.4, 0.75], ['#ffe08a', 0.8, 1]] : [['#2a1208', 3.4, 0.9], ['#080302', 2, 1]]).forEach(function (L) { q.strokeStyle = L[0]; q.lineWidth = L[1]; q.globalAlpha = L[2]; q.beginPath(); q.moveTo(cos(a) * r0, sin(a) * r0); q.lineTo(cos(a) * r, sin(a) * r); q.stroke(); }); q.fillStyle = hot ? '#ffe08a' : '#0a0403'; q.beginPath(); q.arc(cos(a) * r, sin(a) * r, hot ? 1.7 : 2, 0, PI * 2); q.fill(); } } });
}
X.kind('d3cm_char', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track && p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.35)), hot = 1 - u01((t - 1.4) / 2.4), R = p.R; y += 6; put(g, cmBurst(R, 0), x, y, k, k, al * 0.95); put(g, cmBurst(R, 1), x, y, k, k, al * (0.12 + 0.6 * hot) * (0.8 + 0.2 * sin(tm * 9)), 1); G.glow(g, x, y, R * 1.1, CM.fire, al * (0.1 + 0.35 * hot), 0.62); if (!V.lite) G.embers(g, x, y, R * 2, 110, tm * 1.1, 8, '#ffb04a', 15, al);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('choemuseon', big)], B = S.beats, n = B.length;
  K.reg('choemuseon', big, { motion: big ? '화포 셋을 세워 불화살을 다섯 번' : '화포를 세워 불화살을 세 번 쏘아 올리기',
    cast: function (c) {
      con(c); c.dim(big ? 0.3 : B[n - 1] + 2.0).castPose('#ff7a2a').sfx('fire'); K.G.buzz(c, 18); c.cmShots = [];
      var a = c.cmk = { t0: c.V.gclk, B: B, big: big, side: c.dx < 0 ? -1 : 1, x0: tx(c.ux), y0: tx(c.uy + 1), x1: tx(c.cx), y1: tx(c.cy) };
      if (big) c.fx('p3_cm_cart', { x: (c.ux + c.cx) / 2, y: Math.min(c.uy, c.cy) - 0.6, track: a, B: B, s: a.side, dur: B[n - 1] + 0.9 });
      c.fx('d3cm_scorch', { x: c.cx, y: c.cy, track: a, dur: B[n - 1] + 4.2 }); c.fx('d3cm_salvo', { x: c.ux, y: c.uy, track: a, dur: B[n - 1] + 1.2 });
      c.prime = c.fx('cm_prime', { x: c.ux, y: c.uy + 1, qx: c.cx, qy: c.cy, side: c.dx < 0 ? -1 : 1, start: B[0] - 0.5, dur: B[0] + 0.28 });
      for (var k = 0; k < n; k++) c.cmShots.push(c.fx('cm_volley', { x: c.ux, y: c.uy + 1, x1: c.cx, y1: c.cy, big: big, sd: k * 3, d: B[k] - 0.5, dur: 0.5 }));
      for (k = 0; k < n; k++) c.at(B[k] - 0.5, function (c2) { if (c.prime && c.prime.t < c.prime.dur || c2.i != null) { c2.sfx('boom').shake(0.1); K.G.buzz(c2, 26); } });      // 쏘는 순간의 울림
    },
    cancel: function (c) { if (c.cmk) c.cmk.cancel = true; if (c.prime) c.prime.t = c.prime.dur; c.cmShots.forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, L) {
      if (!i && c.V.sim) {
        var carts = K.pets(c.V.sim, c.u, 'cm_cannon').slice(big ? -3 : -1);
        for (var k = 1; k < n && carts.length; k++) { var p = c.cmShots[k], cart = carts[k % carts.length]; if (p) { p.x = cart.x; p.y = cart.y; } }
      }
      c.fx('cm_powder', { x: c.cx, y: c.cy, side: c.dx < 0 ? -1 : 1, big: big, fin: L, sd: i * 5, dur: L ? 2.4 : 1.0 });
      c.hits(function (x, y) { c.burst(x, y, ['#ff7a2a', '#ffe0a0', '#3a2010'], c.lite ? 2 : 4, { spd: 50, up: 40, life: 0.45 }); }, 8);
      c.boom(L ? 'boom' : 'emberPop').shake(L ? 0.4 : 0.16).stop(L ? 0.08 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) { c.fx('d3cm_char', { x: c.cx, y: c.cy, track: c.cmk, R: big ? 74 : 64, dur: 4.8 }); c.fx('d3cm_bloom', { x: c.cx, y: c.cy, track: c.cmk, big: big, dur: big ? 2.6 : 2.3 }); (big ? [0.3, 0.55, 0.72, 0.95] : [0.3, 0.62]).forEach(function (d, j) { c.at(d, function (c2) { if (c.cmk && c.cmk.cancel) return; c2.boom('emberPop').shake(j ? 0.12 : 0.24); K.G.buzz(c2, j ? 30 : [60, 30, 90]); }); }); c.flash('#ffe0a0', 0.08).wash('#ff7a2a', 0.07, 0.5).light(c.cx, c.cy, 44, '#ff7a2a', 0.8, 0.5); c.at(0.26, function (c2) { c2.boom('quakeHit').shake(0.16); }); }
    } });
});
})();

// ── 척준경 (8.9.34 다시 그림 · 붓은 K.G): 고리 자루의 큰 칼을 낮춰 뽑고 (날을 타고 빛이 흐른다), 한 줄의 금빛으로 적을 꿰뚫고 지나가 등 뒤에서 손목을 꺾는다.
//   돌아서며 크게 한 바퀴 베면 둘레에 둥근 칼자국이 남아 빛나다 식는다 (각성은 앞뒤로 두 번 꿰뚫고 붉은 날이 겹친다). 박자와 숫자는 그대로 ──
(function () {
var abs = Math.abs, CJ = { ink: '#281929', gold: '#ffb443', light: '#fffbd7', blood: '#b32630', red: '#ff6033', steel: '#b6dcf2' };
// 고리 자루의 큰 칼 (오른쪽을 본다, 자루 끝이 0): 고리와 붉은 술, 날은 붓의 칼날
function cjSword(g, G, big, t, len) {
  var d = sin(t * 7) * 2, i;
  for (i = 0; i < 2; i++) { g.fillStyle = i ? CJ.red : CJ.blood; g.beginPath(); g.moveTo(-3, i ? -0.6 : 0.6); g.quadraticCurveTo(-9, d + (i ? -3 : 3), -15 - i * 2, d * 1.4 + (i ? -1 : 5)); g.quadraticCurveTo(-9, d + (i ? -1 : 5), -3, i ? 0.8 : 2); g.closePath(); g.fill(); }      // 붉은 술 두 가닥
  g.strokeStyle = CJ.ink; g.lineWidth = 2.6; g.beginPath(); g.arc(-2.4, 0, 2.6, 0, PI * 2); g.stroke(); g.strokeStyle = CJ.gold; g.lineWidth = 1.2; g.beginPath(); g.arc(-2.4, 0, 2.6, 0, PI * 2); g.stroke();      // 고리
  G.blade(g, 0, 0, 0, len, big ? 2.5 : 2.1, big ? '#ffd08a' : CJ.steel, { hilt: '#6a2a2a', guard: CJ.gold });
}
// 큰 칼이 꽂힌 뒤의 둘레 (한 번 구워 둔다): 초승달처럼 한쪽이 두꺼운 골, 바깥으로 들린 흙 둔덕, 골 속의 벌건 빛. [식은 골, 단 빛, 반너비]
var CJB = (K.G && K.G.store ? K.G.store() : {});
function cjBake(R, col) {
  var key = R + col, o = CJB[key], S, pass, cv, q, i, n = 60, an, w, r; if (o) return o; if (typeof document === 'undefined') return null;
  S = R * 1.75; o = [];
  for (pass = 0; pass < 2; pass++) {
    cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(S * 4); q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S); q.lineJoin = 'round';
    function band(r0, k, jit) { q.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; w = 1.4 + 4.6 * Math.pow(0.5 + 0.5 * sin(an + 0.5), 1.6); r = r0 + w * k + (hs(i % n, 3) - 0.5) * jit; q[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r * 0.75); } for (i = n; i >= 0; i--) { an = i / n * PI * 2; w = 1.4 + 4.6 * Math.pow(0.5 + 0.5 * sin(an + 0.5), 1.6); r = r0 - w * k * 0.8 + (hs(i % n, 7) - 0.5) * jit; q.lineTo(cos(an) * r, sin(an) * r * 0.75); } q.closePath(); }
    if (!pass) {
      for (i = 0; i < 54; i++) { an = i / 54 * PI * 2 + hs(i, 1) * 0.1; w = 2.2 + 6.4 * Math.pow(0.5 + 0.5 * sin(an + 0.5), 1.6); r = R * 1.12 + w * 0.95 + hs(i, 2) * hs(i, 6) * 11; var s = 1.1 + w * 0.3 * (0.5 + 1.1 * hs(i, 4) * hs(i, 9)), X0 = cos(an) * r, Y0 = sin(an) * r * 0.75;
        q.fillStyle = '#23160e'; q.beginPath(); q.ellipse(X0, Y0 + s * 0.3, s * 1.35, s * 0.95, hs(i, 5) * 2, 0, PI * 2); q.fill(); q.fillStyle = '#6b4c34'; q.beginPath(); q.ellipse(X0, Y0 - s * 0.1, s * 1.05, s * 0.66, hs(i, 5) * 2, 0, PI * 2); q.fill(); q.fillStyle = '#a98258'; q.beginPath(); q.ellipse(X0 - s * 0.25, Y0 - s * 0.35, s * 0.5, s * 0.26, 0, 0, PI * 2); q.fill(); }
      q.fillStyle = '#2a1a10'; band(R * 1.12, 1.15, 1.6); q.fill(); q.fillStyle = '#0d0705'; band(R * 1.12, 0.78, 1.2); q.fill();
    } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = col; q.shadowBlur = 14; q.fillStyle = col; band(R * 1.12, 0.6, 1); q.globalAlpha = 0.85; q.fill(); q.shadowBlur = 5; q.fillStyle = '#ffe9a8'; band(R * 1.12, 0.26, 0.8); q.globalAlpha = 1; q.fill(); }
    o.push(cv);
  }
  o.push(S); return (CJB[key] = o);
}
// 부러진 창 한 자루: 홀로 적진에 든 자리에 적의 창이 튕겨 나가 둘레에 꽂힌다. (x, y) 는 꽂힌 자리, a 는 기운 각
function cjSpear(g, x, y, a, len, kind, tm) {
  var i; g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'butt';
  g.strokeStyle = '#1c1210'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -len); g.stroke(); g.strokeStyle = '#8a5e38'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(0, 1); g.lineTo(0, -len); g.stroke(); g.strokeStyle = '#d2a468'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(-0.6, 0); g.lineTo(-0.6, -len); g.stroke();
  if (kind % 2) { g.fillStyle = '#1c1210'; g.beginPath(); g.moveTo(-3.6, -len + 1); g.lineTo(0, -len - 10.5); g.lineTo(3.6, -len + 1); g.closePath(); g.fill(); g.fillStyle = '#8fa4b8'; g.beginPath(); g.moveTo(-2.4, -len); g.lineTo(0, -len - 8.4); g.lineTo(0, -len); g.closePath(); g.fill(); g.fillStyle = '#eef6ff'; g.beginPath(); g.moveTo(0, -len); g.lineTo(0, -len - 8.4); g.lineTo(2.4, -len); g.closePath(); g.fill(); }
  else { g.fillStyle = '#1c1210'; g.beginPath(); g.moveTo(-2, -len + 1); g.lineTo(-2.6, -len - 4); g.lineTo(-0.4, -len - 1.4); g.lineTo(0.8, -len - 5.4); g.lineTo(2.2, -len + 1); g.fill(); g.fillStyle = '#f0cf98'; g.beginPath(); g.moveTo(-1.2, -len + 1); g.lineTo(-1.5, -len - 2); g.lineTo(0, -len - 0.6); g.lineTo(0.7, -len - 3.4); g.lineTo(1.2, -len + 1); g.fill(); }      // 부러진 끝
  if (kind % 3 === 1) { var w = sin(tm * 3 + kind) * 1.6, y0 = -len + 2; for (i = 0; i < 2; i++) { g.fillStyle = i ? '#b8322c' : '#1c1210'; var m = i ? 0 : 0.9; g.beginPath(); g.moveTo(0, y0 - m); g.quadraticCurveTo(7, y0 - 2 + w - m, 14 + m, y0 + 1 + w); g.lineTo(10, y0 + 4 + w * 0.5); g.lineTo(13 + m, y0 + 8 + w + m); g.quadraticCurveTo(6, y0 + 6 - w + m, 0, y0 + 9 + m); g.closePath(); g.fill(); } }      // 찢긴 깃발
  g.restore();
}
function cjRim(g, G, V, x, y, R, t, hotc, tm) {
  if (t < 0) return; var B = cjBake(R, hotc), q = G.out(t / 0.18), hot = 1 - u01((t - 1.0) / 2.6), i, an, k, r, x1, y1, al = g.globalAlpha;
  G.soft(g, x, y, R * 2.1, '#0c0806', 0.5 * q, 0.75);
  if (B) { var S = B[2] * (0.72 + 0.28 * q); g.save(); g.imageSmoothingEnabled = true; g.globalAlpha = al * u01(t * 12); g.drawImage(B[0], x - S, y - S, S * 2, S * 2); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * (0.16 + 0.84 * hot) * (0.9 + 0.1 * sin(tm * 6)) * u01(t * 12); g.drawImage(B[1], x - S, y - S, S * 2, S * 2); g.restore(); }
  for (i = 0; i < 7; i++) { an = [-2.75, -2.15, -1.2, -0.5, 0.35, 2.3, 2.95][i]; k = V.calmN ? 1 : u01((t - 0.02 * i) / 0.42); if (k <= 0) continue; r = R * (1.42 + 0.16 * hs(i, 8)); x1 = x + cos(an) * r * k; y1 = y + sin(an) * r * 0.78 * k - 62 * sin(PI * k) * (0.7 + 0.5 * hs(i, 6));
    if (k >= 1) { G.soft(g, x1, y1 + 1, 7, '#0a0504', 0.85, 0.5); if (t < 0.9) G.puff(g, x1, y1, u01((t - 0.42) / 0.45), i, '#b89a70', 0.5, { n: 4, r: 8, s: 5, flat: 1 }); }
    cjSpear(g, x1, y1, cos(an) * 0.42 + (1 - k) * (i % 2 ? 9 : -9), 15 + 7 * hs(i, 4), i, tm); }
}
// 바닥: 꿰뚫고 간 길의 긁힌 자국, 마지막에는 둥근 칼자국과 금. 금빛(각성은 붉은빛)으로 빛나다 식고 흙먼지와 불티가 오른다
X.kind('d3cj_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || V.sim && V.sim.result) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.9), hotc = p.big ? CJ.red : CJ.gold, i, c, hot, R = p.big ? 37 : 34, k;
  g.save(); g.globalAlpha *= fo;
  G.pool(g, x, y + 4, 22, CJ.gold, 0.4 * (1 - u01(t / 0.5)));
  for (i = 0; i < a.cuts.length; i++) { c = a.cuts[i]; hot = 1 - u01((now - c.t - 1.6) / 2.4); for (k = 0; k <= 5; k++) G.soft(g, c.x0 + (c.x1 - c.x0) * k / 5, c.y0 + (c.y1 - c.y0) * k / 5 + 5, 10, '#0c0806', 0.75, 0.55); g.save(); g.strokeStyle = '#070403'; g.lineCap = 'round'; g.lineWidth = 5.6; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(c.x0, c.y0 + 5); g.lineTo(c.x1, c.y1 + 5); g.stroke(); g.restore(); G.streak(g, c.x0, c.y0 + 5, c.x1, c.y1 + 5, 1.6 + 3 * hot, hotc, 0.2 + 0.75 * hot); if (hot > 0) G.streak(g, c.x0, c.y0 + 5, c.x1, c.y1 + 5, 1, CJ.light, 0.85 * hot);
    if (!V.lite) for (k = 0; k < 6; k++) { var rx = c.x0 + (c.x1 - c.x0) * (k + 0.5) / 6 + (hs(k, i + 3) - 0.5) * 6, ry = c.y0 + (c.y1 - c.y0) * (k + 0.5) / 6 + 5 + (k % 2 ? 6 : -5); g.fillStyle = '#1a120c'; g.beginPath(); g.moveTo(rx - 3, ry + 1.5); g.lineTo(rx - 0.5, ry - 2.6); g.lineTo(rx + 3, ry + 1.5); g.closePath(); g.fill(); g.fillStyle = '#6a5040'; g.beginPath(); g.moveTo(rx - 1.6, ry + 0.8); g.lineTo(rx - 0.4, ry - 1.5); g.lineTo(rx + 0.6, ry + 0.8); g.closePath(); g.fill(); } }      // 골 곁에 들뜬 흙덩이
  if (a.end) { c = a.end; hot = 1 - u01((now - c.t - 1.8) / 2.4); k = u01((now - c.t) / 0.25);
    if (a.fin != null) cjRim(g, G, V, c.x, c.y + 6, R, now - a.fin, hotc, tm);
    G.soft(g, c.x, c.y + 5, R * 1.5, '#0c0806', 0.75, 0.75); G.ring(g, c.x, c.y + 5, R * k, '#070403', 0.9, { w: 3.6, sq: 0.75, core: false }); G.ring(g, c.x, c.y + 5, R * k, hotc, hot, { w: 1.2 + 2.2 * hot, sq: 0.75 });
    G.crack(g, c.x, c.y, R * 0.95, 7, 0.8); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, c.x, c.y, R * 0.95, 7, 0.9, hotc); g.restore(); if (!V.lite) G.embers(g, c.x, c.y + 12, R * 2.2, 40, tm, 9, hotc, 9, hot); } }
  g.restore();
} });
X.kind('cj_pierce', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.cancel || V.sim && V.sim.result) return;
  var b = p.big, hot = b ? CJ.red : CJ.gold, pale = b ? CJ.gold : CJ.steel, tm = V.calmN ? 0 : time, t, k, r, a, i, al, sx, sy, h, e;
  g.save(); g.translate(x, y - 1); g.rotate(p.ang); g.scale(1, p.flip); g.globalAlpha *= p.calm ? 0.8 : 1;
  if (p.drawBack) {      // 낮춰 뽑는다: 날을 타고 흐르는 빛, 발밑의 고리와 먼지
    k = out(f); g.save(); g.globalAlpha *= u01(f * 5); G.ring(g, 0, 7, 6 + 22 * k, hot, (1 - f) * 0.8, { w: 1.6 }); if (!p.lite) G.dust(g, -8, 8, f, 3, 0.26 * (1 - f));
    for (i = 0; i < 6; i++) { a = i * 1.05 + 0.4; G.streak(g, cos(a) * (30 - 16 * k), sin(a) * (22 - 12 * k), cos(a) * (18 - 12 * k), sin(a) * (13 - 9 * k), 0.8, CJ.light, 0.7 * (1 - f)); }      // 모이는 기운
    g.translate(-9 - k * 5, 3); g.rotate(-0.55 * (1 - k)); cjSword(g, G, b, f, 15 + k * 4); G.flare(g, 4 + (15 + k * 4) * f, 0.6, 5, CJ.light, sin(PI * f), f * 4); g.restore();      // 몸 옆으로 낮게 당긴 칼
  } else if (!p.last) {      // 꿰뚫는다: 한 줄의 빛, 곁을 달리는 가는 줄, 적을 지난 자리에서 꺾이는 칼
    t = out(f / 0.45); k = out((f - 0.5) / 0.49); sx = p.sx * (1 - t) + p.ex * t; sy = p.ey * t; h = p.back ? -1 : 1; al = 1 - u01((f - 0.8) * 5);
    g.save(); g.globalAlpha *= (1 - k * 0.9) * al;
    G.streak(g, p.sx - 10, 0, sx + 14, sy, 5, hot, 0.9); G.streak(g, p.sx - 10, 0, sx + 14, sy, 1.8, CJ.light, 1);
    if (!p.lite) for (i = -1; i <= 1; i += 2) G.streak(g, p.sx, i * 6, sx - 6, sy + i * 6, 0.8, pale, 0.6);
    g.restore();
    if (f < 0.5) { e = f / 0.5; G.slash(g, 0, -2, h * 0.5, 15, e, hot, { arc: 2.2, w: 0.3, dir: h, stay: 0.5 }); if (e < 0.35) G.glow(g, 0, -2, 14, CJ.light, (1 - e / 0.35) * 0.7); if (!p.lite) G.sparks(g, 2, -2, e, p.back ? 7 : 3, CJ.light, { n: 8, r: 26, up: 0.3, len: 6 }); }      // 꿰뚫린 자리
    g.save(); g.globalAlpha *= al; g.translate(sx + 4 - k * 6, sy + h); g.rotate((p.calm ? 0.35 : 1) * (h * k * 1.48 - 0.15)); cjSword(g, G, b, f, (b ? 25 : 20) - k * 4); G.flare(g, ((b ? 25 : 20) - k * 4) * 1.15, 0, 6, CJ.light, 0.9, tm * 4); g.restore();
  } else {      // 돌아서며 크게 한 바퀴: 굵은 초승달이 둘레를 돌고 (각성은 붉은 날이 안쪽에 겹친다), 칼이 그 끝을 따라간다
    t = 1 - Math.pow(1 - u01(f / 0.7), 2); a = -2.75 + (p.calm ? 4.8 : 7.4) * t; r = (b ? 37 : 34) + 5 * t; al = 1 - u01((f - 0.5) * 2);
    g.save(); g.scale(1, 0.75);
    G.slash(g, 0, 0, a - 1.4, r, Math.min(0.54, f * 0.9), pale, { arc: 3.2, w: 0.34, dir: 1, tail: 0.25 + 0.5 * f, stay: 0.45 });
    g.save(); g.globalAlpha *= al; G.slash(g, 0, 0, a - 1.5, r, 0.3, hot, { arc: 3.0, w: 0.3, dir: 1, tail: 0.18 }); if (b) G.slash(g, 0, 0, a - 1.8, r - 10, 0.3, CJ.red, { arc: 2.6, w: 0.26, dir: 1, tail: 0.2 }); g.restore();
    if (!p.lite) for (i = 0; i < 10; i++) { e = a - i * 0.5; if (i * 0.07 < f) G.glow(g, cos(e) * (r + 3 + 6 * f), sin(e) * (r + 3 + 6 * f), 2.4, i % 2 ? hot : CJ.light, al * (1 - i / 10)); }
    g.restore();
    g.save(); g.globalAlpha *= 1 - u01((f - 0.45) * 4); g.translate(cos(a) * 8, sin(a) * 6); g.scale(1, 0.75); g.rotate(a + 0.13); cjSword(g, G, b, f, r - 7); g.restore();
    e = u01(f / 0.6); g.scale(1, 0.75); if (f < 0.14) G.glow(g, 0, 0, r * 1.5, '#ffffff', (1 - f / 0.14) * 0.6); G.ring(g, 0, 6, 8 + (r * 2.1) * G.out(e), hot, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 1 });
    if (b && f > 0.1) { k = u01((f - 0.1) / 0.6); G.ring(g, 0, 6, 6 + r * 1.6 * G.out(k), CJ.red, (1 - k) * 0.8, { w: 2.2, sq: 1 }); }
    if (!p.lite && e < 1) { G.sparks(g, 0, 0, e, 11, CJ.light, { n: b ? 16 : 12, r: r * 1.8, up: 0.5, len: 7 }); G.debris(g, 0, 6, e, 5, '#5a4638', { n: 6, r: r * 1.4, h: 18, s: 2.4 }); }
  }
  g.restore();
} });
// 끝내기 (그림만): 둘레를 벤 뒤 큰 칼이 한가운데에 내리꽂힌다. 둥근 칼자국을 따라 금빛 기운이 솟고, 칼은 꽂힌 채 머물다 빛가루로 흩어진다
X.kind('d3cj_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || V.sim && V.sim.result) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, hot = p.big ? CJ.red : CJ.gold, R = p.big ? 37 : 34, T0 = 0.5, k = u01((t - 0.28) / (T0 - 0.28)), e = (t - T0) / 0.6, al = 1 - u01((t - (p.dur - 0.7)) / 0.7), i, an, h, N, ty = y + 8, L = 34, sc = 1.8;
  if (t < 0.28) return; k = k * k;
  if (t < T0) G.streak(g, x, ty - 150, x, ty - (1 - k) * 110 - L * sc, 3, hot, 0.6 * k);      // 떨어지는 칼의 꼬리
  g.save(); g.globalAlpha *= al; g.translate(x, ty - (1 - k) * 110 - (L + 3) * sc + (t >= T0 ? 9 : 0)); g.rotate(PI / 2); g.scale(sc, sc); cjSword(g, G, p.big, tm, L); g.restore();
  if (t >= T0) { G.soft(g, x, ty, 9, '#070403', 0.9 * al, 0.6); g.save(); g.globalAlpha *= al; G.debris(g, x, ty, 1, 9, '#5a4638', { n: 5, r: 10, h: 0, s: 2.6 }); g.restore();      // 꽂힌 자리의 흙
    if (e < 1) { if (t - T0 < 0.1) G.glow(g, x, ty - 10, 60, '#ffffff', (1 - (t - T0) / 0.1) * 0.7); G.ring(g, x, ty, 8 + R * 2.4 * G.out(e), hot, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.75 }); G.ring(g, x, ty, 6 + R * 1.5 * G.out(e), CJ.light, (1 - e) * 0.8, { w: 2, sq: 0.75 }); G.flare(g, x, ty - 6, 40 * (1 - e) + 4, CJ.light, 1 - e, 0.39);
      if (!V.lite) { G.sparks(g, x, ty - 4, e, 23, CJ.light, { n: 14, r: R * 2, up: 0.7, len: 8 }); G.dust(g, x, ty, e, 7, 0.4 * (1 - e)); } }
    h = 1 - u01((t - T0 - 0.45) / 1.35);      // 둥근 골을 따라 솟는 기운의 벽: 뒤쪽은 화면 위까지 높고 앞쪽은 낮아 적을 가리지 않는다
    if (h > 0) for (i = 0, N = V.lite ? 12 : 22; i < N; i++) { an = i / N * PI * 2 + 0.14; k = sin(an) < 0 ? 1 : 0.2; var ht = (70 + 80 * hs(i, 3)) * (0.25 + 0.75 * k * abs(sin(an))) * G.out(u01((t - T0) / 0.26 - hs(i, 5) * 0.4)) * (0.45 + 0.55 * h) * (0.82 + 0.18 * sin(tm * 7 + i * 1.7)), px = x + cos(an) * R * 1.12, py = ty + sin(an) * R * 0.84;
      G.streak(g, px, py + 2, px + sin(tm * 4 + i) * 2, py - ht, 4.2, p.big ? CJ.blood : '#ff8a22', 0.4 * h); G.streak(g, px, py + 2, px + sin(tm * 4 + i) * 2, py - ht * 0.8, 2.2, hot, 0.75 * h); }
    if (!V.lite) G.embers(g, x, ty + 6, R * 2.4, 56, tm * 1.2, 13, hot, 10, al * u01((t - T0) * 4)); }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('cheokjungyeong', big)].beats, Z = B[B.length - 1];
  K.reg('cheokjungyeong', big, { motion: big ? '앞뒤로 두 번 꿰뚫고 둘레를 베기' : '홀로 적을 꿰뚫고 등 뒤에서 둘레 베기',
    cast: function (c) {
      con(c); c.dim(Z + 2.2).sfx('sword'); K.G.buzz(c, [14, 30, 14]);
      c.cjx = c.u.x; c.cjy = c.u.y; c.cjt = { cuts: [] };
      c.cjg = c.fx('d3cj_ground', { x: c.cjx, y: c.cjy, track: c.cjt, big: big, dur: Z + 4.8 });
      c.cj = c.fx('cj_pierce', { x: c.cjx, y: c.cjy, ang: c.ang, flip: c.dx < 0 ? -1 : 1, big: big, drawBack: true, calm: c.calm, lite: c.lite, dur: B[0] });
      if (!c.calm) c.pose('sink', B[0], 3);
    },
    cancel: function (c) { if (c.cj) { c.cj.cancel = true; c.cj.t = c.cj.dur; } if (c.cjt) c.cjt.cancel = true; if (c.cjg) c.cjg.t = c.cjg.dur; },      // 끊기면 조각을 바로 거둔다 (t_sk2tide 가 본다)
    beat: function (c, i, L) {
      var v = c.ids && c.V.sim && c.V.sim.byId[c.ids[0]], x = v ? v.x : c.cx, y = v ? v.y : c.cy, T = c.cjt || (c.cjt = { cuts: [], cancel: true });
      var dx = x - c.cjx, dy = y - c.cjy, a = atan2(dy, dx), flip = dx < 0 ? -1 : 1;
      var ex = c.u.x - x, ey = c.u.y - y, moved = c.cjx !== c.u.x || c.cjy !== c.u.y;
      if (c.cj) c.cj.cancel = true;
      c.cj = c.fx('cj_pierce', { x: x, y: y, x1: c.cjx, y1: c.cjy, ang: a, flip: flip, big: big, back: i === 1, last: L,
        sx: -16 * sqrt(dx * dx + dy * dy), ex: moved ? 16 * (ex * cos(a) + ey * sin(a)) : -10, ey: moved ? 16 * (ey * cos(a) - ex * sin(a)) * flip : 0,
        calm: c.calm, lite: c.lite, dur: L ? big ? 0.95 : 0.9 : B[i + 1] - B[i] });
      if (!L) T.cuts.push({ x0: tx(c.cjx), y0: tx(c.cjy), x1: tx(c.u.x), y1: tx(c.u.y), t: c.V.gclk }); else { T.end = { x: tx(x), y: tx(y), t: c.V.gclk };
        if (!T.cancel) { c.fx('d3cj_fin', { x: x, y: y, L: 0, track: T, big: big, dur: 2.7 }); c.at(0.5, function (c2) { if (T.cancel) return; T.fin = c.V.gclk; c2.boom('slam').shake(0.3).stop(0.05).flash(CJ.light, 0.05).light(x, y, 44, big ? CJ.red : CJ.gold, 0.7, 0.5); K.G.buzz(c2, [60, 30, 120]); }); } }      // 끝내기: 큰 칼이 한가운데에 내리꽂힌다 (그림만, 숫자는 없다)
      if (!L && !c.calm) c.ghost(-cos(a) * 1.2, -sin(a) * 1.2, big ? CJ.red : CJ.gold, 0.28, 0.5);
      c.cjx = c.u.x; c.cjy = c.u.y;
      c.hits(function (hx, hy) { c.burst(hx, hy, [CJ.light, CJ.gold, big ? CJ.red : '#a0b6d4'], c.lite ? 2 : L ? 6 : 4, { spd: L ? 70 : 60, up: 24, life: L ? 0.45 : 0.35 }); }, L ? 8 : 2);
      K.G.buzz(c, L ? [80, 40, 150] : 30);
      if (!L) c.sfx('slash').shake(0.2).stop(0.03).light(x, y, 30, CJ.gold, 0.5, 0.3);
      else { c.boom('slash').sfx('whirl').shake(big ? 0.42 : 0.36).stop(0.08).flash(CJ.light, 0.07).light(x, y, 42, big ? CJ.red : CJ.gold, 0.75, 0.45); c.at(0.24, function (c2) { c2.boom('quakeHit').shake(0.14); }); }
    } });
});
})();

// ── 죠타로 (다시 그림 · 붓은 sk2_gfx.js 의 K.G): 등 뒤에서 푸른 투사의 그림자가 솟아 적 앞에 붙고, 푸른 주먹이 쉴 새 없이 꽂힌다. 마지막 한 주먹은 크게.
//   각성은 빛깔이 빠지며 시간이 멎고, 꽂아 둔 주먹 자국들이 빛깔이 돌아오는 순간 한꺼번에 터진다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var JT = { b: '#4a6ae8', d: '#141a5c', l: '#aebcff', w: '#e0e8ff', v: '#8a5cff' };
// 구워 둔 금빛 주먹(그림판 fx-palmwind)에 빛깔을 입혀 한 번 구워 둔다 (죠타로는 푸른, 죠스케는 분홍). 그림이 아직 안 읽혔으면 null
var D3F = (K.G && K.G.store ? K.G.store() : {});
function d3Fist(col) {
  var c = D3F[col]; if (c) return c; var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || !im.width || typeof document === 'undefined') return null;
  c = document.createElement('canvas'); c.width = 157; c.height = 117; var q = c.getContext('2d');
  q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'color'; q.fillStyle = col; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117);
  return (D3F[col] = c);
}
// 주먹 한 개를 (x, y) 에 너클이 닿게, an 쪽을 보게 그린다. sz 는 너비
function d3Punch(g, G, col, x, y, an, sz, al, glow) {
  var im = d3Fist(col), left = cos(an) < -0.01;
  if (!im) { G.orb(g, x, y, sz * 0.3, glow, al); return; }
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.rotate(an); if (left) g.scale(1, -1); g.imageSmoothingEnabled = true; g.drawImage(im, -sz * 0.92, -sz * 0.372, sz, sz * 117 / 157); g.restore();
}
// 투사의 그림자 (얼굴 없이): 넓은 어깨, 위로 타오르는 머리칼, 아래는 연기처럼 풀린다. 오른쪽을 본다. C = [어두운, 제 빛깔, 밝은]
function d3Ghost(g, G, C, a, time) {
  var i, w, gr;
  G.glow(g, 0, -16, 30, C[1], a * 0.4);
  g.save(); g.globalAlpha *= a * 0.9;
  gr = g.createLinearGradient(0, -24, 0, 9); gr.addColorStop(0, C[0]); gr.addColorStop(0.55, C[0]); gr.addColorStop(1, C[0] + '00');
  g.fillStyle = gr; g.beginPath(); g.moveTo(-12, -21); g.quadraticCurveTo(0, -25, 12, -21); g.quadraticCurveTo(9, -10, 5, -5); g.quadraticCurveTo(4 + sin(time * 5) * 2, 3, 0 + sin(time * 4) * 3, 9); g.quadraticCurveTo(-4 + sin(time * 5) * 2, 2, -5, -5); g.quadraticCurveTo(-9, -10, -12, -21); g.fill();      // 가슴에서 연기처럼 풀리는 허리
  gr = g.createLinearGradient(0, -23, 0, 2); gr.addColorStop(0, C[1]); gr.addColorStop(0.7, C[1] + 'b0'); gr.addColorStop(1, C[1] + '00');
  g.fillStyle = gr; g.beginPath(); g.moveTo(-9.6, -20); g.quadraticCurveTo(0, -23, 9.6, -20); g.quadraticCurveTo(7, -10, 3, -4); g.quadraticCurveTo(0, 2, -3, -4); g.quadraticCurveTo(-7, -10, -9.6, -20); g.fill();
  [[-12, -19, 5.2, 0.5], [12, -19, 5.2, -0.3]].forEach(function (q) { g.fillStyle = C[0]; g.beginPath(); ell(g, q[0], q[1], q[2], q[2] * 0.9, 0, 0, PI * 2); g.fill(); g.fillStyle = C[1]; g.beginPath(); ell(g, q[0] - 0.3, q[1] - 0.4, q[2] - 1.3, q[2] * 0.9 - 1.3, 0, 0, PI * 2); g.fill(); g.fillStyle = C[2]; g.beginPath(); ell(g, q[0] - 1.4, q[1] - 2, 2, 1.1, -0.4, 0, PI * 2); g.fill(); });      // 어깨
  g.fillStyle = C[0]; g.beginPath(); ell(g, 18, -16, 7.4, 3.6, 0.25, 0, PI * 2); g.fill(); g.beginPath(); ell(g, -14, -12.5, 3.4, 6, 0.5, 0, PI * 2); g.fill();      // 내뻗은 팔과 당긴 팔
  g.fillStyle = C[1]; g.beginPath(); ell(g, 18, -16.4, 6, 2.3, 0.25, 0, PI * 2); g.fill(); g.beginPath(); ell(g, -14, -13, 2.2, 4.6, 0.5, 0, PI * 2); g.fill();
  g.fillStyle = C[0]; for (i = 0; i < 5; i++) { w = sin(time * 7 + i * 1.7) * 1.6; g.beginPath(); g.moveTo(-4.4 + i * 2, -31); g.quadraticCurveTo(-6.4 + i * 2.6 + w, -35 - (i % 2) * 2, -7 + i * 3 + w * 1.5, -38 - (i % 2 ? 3 : 0)); g.quadraticCurveTo(-2.4 + i * 2.6 + w, -34, -1 + i * 2, -30); g.fill(); }      // 머리칼
  g.beginPath(); ell(g, 1, -28, 5.2, 5.8, 0, 0, PI * 2); g.fill(); g.fillStyle = C[1]; g.beginPath(); ell(g, 1, -28.3, 3.9, 4.5, 0, 0, PI * 2); g.fill();
  g.fillStyle = C[2]; g.beginPath(); ell(g, -0.6, -30.6, 2.2, 1.3, -0.3, 0, PI * 2); g.fill();
  g.fillStyle = C[0]; g.fillRect(-3, -29, 8, 1.4);      // 그늘 한 줄 (눈은 그리지 않는다)
  g.restore();
}
X.kind('jt_stand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, al = G.env(f, 0.1 / p.dur, 0.5 / p.dur), s = (0.5 + 0.5 * G.back(t / 0.22)) * 1.15 * (p.sc || 1), d, C = p.C || [JT.d, JT.b, JT.l];      // C · pc · blade: 다른 영웅(폴나레프, 죠스케)이 제 빛깔로 쓴다
  if (p.cx == null) { p.cx = x; p.cy = y; } p.cx += (a.sx - p.cx) * 0.4; p.cy += (a.sy - p.cy) * 0.4; d = a.dir;
  if (t < 0.35) { G.ring(g, x, y + 6, 6 + 30 * G.out(t / 0.35), C[1], (1 - t / 0.35), { w: 2 }); if (!V.lite) G.lines(g, x, y - 10, 10, 24 + 20 * t, 9, 2, C[2], (1 - t / 0.35) * 0.7); }
  G.pool(g, p.cx, p.cy + 4, 20, p.pc || JT.v, 0.5 * al);
  g.save(); g.translate(p.cx, p.cy + 2 + sin(tm * 6) * 1.5); g.scale(d * s, s); d3Ghost(g, G, C, al * (p.ga || 1), tm); if (p.blade) { g.globalAlpha *= al; G.blade(g, 20, -16, 0.04, 24, 0.9, '#f0f4ff', { hilt: C[0], guard: C[1], glint: 0.8 }); } g.restore();
  if (!V.lite) G.embers(g, p.cx, p.cy + 4, 24, 40, tm * 1.5, 5, C[2], 6, al * 0.9);
} });
// 주먹들 (한 조각이 모두 그린다): 투사 쪽에서 날아와 꽂히고, 맞은 자리에 작은 섬광과 고리. 멎은 시간 속에서는 자국이 얼어 있다가 한꺼번에 터진다
X.kind('jt_rush', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var now = V.gclk, H = a.hit, i, h, age, an, k, sz, ue = a.end != null ? now - a.end : -1, e;
  for (i = 0; i < H.length; i++) {
    h = H[i]; age = now - h.t; an = h.a; sz = h.big ? (a.stop ? 40 : 62) : a.stop ? 25 : 23;
    if (age < (h.big ? 0.5 : 0.2)) {
      k = Math.pow(u01(age / (h.big ? 0.07 : 0.045)), 2); e = 1 - u01((age - (h.big ? 0.22 : 0.09)) / (h.big ? 0.28 : 0.11));
      if (!V.lite && (k < 1 || (h.big && !a.stop && age < 0.3))) G.streak(g, h.x - cos(an) * (h.big && !a.stop ? 96 : 30), h.y - sin(an) * (h.big && !a.stop ? 96 : 30), h.x - cos(an) * 12 * (1 - k), h.y - sin(an) * 12 * (1 - k), sz * (h.big ? 0.3 : 0.16), p.c[1], 0.7 * (h.big ? 1 - age / 0.3 : 1));
      d3Punch(g, G, p.c[1], h.x - cos(an) * (16 * (1 - k) + 3), h.y - sin(an) * (16 * (1 - k) + 3), an, sz, e, p.c[1]);
      if (k >= 1) { e = u01((age - (h.big ? 0.07 : 0.045)) / (h.big ? 0.42 : 0.16)); G.hit(g, h.x + cos(an) * 3, h.y + sin(an) * 3, h.big ? 24 : 9, e, p.c[2], i + 1); if (h.big && !V.lite) { G.sparks(g, h.x, h.y, e, 9, p.c[2], { n: 14, r: 50, up: 0.5, len: 8 }); G.ring(g, h.x, h.y + 8, 10 + 60 * G.out(e), p.c[1], (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); if (!a.stop) { G.lines(g, h.x, h.y, 14 + 30 * e, 40 + 60 * e, 14, 5, p.c[2], (1 - e) * 0.9); G.ring(g, h.x, h.y, 6 + 44 * G.out(e), p.c[2], (1 - e) * 0.8, { w: 2, sq: 1, core: false }); } } }
    } else if (!a.stop && !h.big) { k = h.n * 2.4; sz = 9 + 2.3 * h.n; e = ue - 0.12 - h.n * 0.075;      // 찍힌 주먹 자국이 적 둘레에 소용돌이 꼴로 줄줄이 남았다가, 마지막 주먹 뒤에 하나씩 뒤늦게 터진다
      if (e < 0) { G.ring(g, a.tx + cos(k) * sz, a.ty + sin(k) * sz * 0.8, 5.2 + (ue >= 0 ? 1.2 * sin(now * 30 + i) : 0), p.c[2], 0.7, { w: 1.2, sq: 1, core: false }); G.glow(g, a.tx + cos(k) * sz, a.ty + sin(k) * sz * 0.8, 8, p.c[1], 0.5); }
      else if (e < 0.32) { e /= 0.32; G.hit(g, a.tx + cos(k) * sz, a.ty + sin(k) * sz * 0.8, 13, e, p.c[1], i + 5); G.ring(g, a.tx + cos(k) * sz, a.ty + sin(k) * sz * 0.8, 5 + 16 * G.out(e), p.c[2], (1 - e) * 0.9, { w: 1.6 * (1 - e) + 0.5, sq: 1, core: false }); if (!V.lite) G.sparks(g, a.tx + cos(k) * sz, a.ty + sin(k) * sz * 0.8, e, i * 7 + 2, p.c[2], { n: 4, r: 18, up: 0.4, len: 5, w: 1 }); } }
    else if (a.stop && ue < 0) { G.flare(g, h.x, h.y, 8, p.c[2], 0.95, 0.4 + i); G.glow(g, h.x, h.y, 9, p.c[1], 0.6); G.ring(g, h.x, h.y, 5.5, p.c[2], 0.6, { w: 0.8, sq: 1, core: false }); }      // 얼어 있는 자국
    if (a.stop && ue >= 0 && ue < 0.5 && !h.big) { e = ue / 0.5; G.hit(g, h.x, h.y, 12, e, p.c[1], i + 3); if (!V.lite) G.sparks(g, h.x, h.y, e, i * 3 + 1, p.c[2], { n: 6, r: 30, up: 0.5, len: 6 }); }
  }
  // 쏟아지는 주먹의 잔상: 맞는 자리 앞에 부채꼴로 여러 주먹이 번갈아 비친다 (멎은 시간에는 그리지 않는다)
  if (!a.stop && H.length && ue < 0 && !V.calmN) { h = H[H.length - 1]; k = Math.floor(now * 34); for (i = 0; i < (V.lite ? 3 : 6); i++) { an = h.a + (hs(k + i, 3) - 0.5) * 1.5; e = 12 + 16 * hs(k + i, 5);
      d3Punch(g, G, p.c[1], a.tx - cos(an) * e, a.ty - sin(an) * e, an, 17 + 8 * hs(k + i, 7), 0.28 + 0.3 * hs(k + i, 9), p.c[1]); if (i < 3) G.streak(g, a.tx - cos(an) * (e + 26), a.ty - sin(an) * (e + 26), a.tx - cos(an) * (e + 8), a.ty - sin(an) * (e + 8), 2.4, p.c[2], 0.45); } }
  if (ue >= 0 && ue < 1.6) { G.dust(g, a.fx, a.fy + 9, ue / 1.6, 4, 0.5 * (1 - ue / 1.6), !a.stop); if (!a.stop && a.ka != null) G.dust(g, a.fx + cos(a.ka) * 30, a.fy + 9 + sin(a.ka) * 30, u01((ue - 0.08) / 1.5), 11, 0.42 * (1 - u01((ue - 0.08) / 1.5))); }
} });
// 땅: 맞는 자리가 먼저 그늘지고, 마지막 주먹에 금이 가 푸르게 빛나다 식는다
X.kind('jt_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 0.8), ue = a.end != null ? V.gclk - a.end : -1, hot = ue >= 0 ? 1 - u01((ue - (p.trench ? 1.5 : 0)) / (p.trench ? 2.4 : 1.5)) : 0, R = p.r, i, an, e0;
  g.save(); g.globalAlpha *= u01(t * 8) * fo;
  G.soft(g, x, y + 4, R * 1.15, '#05060c', ue >= 0 ? 0.75 : 0.5, 0.7); if (ue >= 0) G.soft(g, x, y + 4, R * 0.7, '#05060c', 0.6, 0.7);
  if (p.ring && ue < 0.3) { e0 = ue >= 0 ? 1 - ue / 0.3 : 1; G.ring(g, x, y + 2, R * G.out(t / 0.3), p.c[1], 0.55 * e0, { w: 1.2, sq: 1 }); for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; G.streak(g, x + cos(an) * R * 0.86, y + 2 + sin(an) * R * 0.86, x + cos(an) * R * (i % 3 ? 0.94 : 1), y + 2 + sin(an) * R * (i % 3 ? 0.94 : 1), i % 3 ? 0.7 : 1.3, p.c[2], 0.7 * e0 * u01(t * 5 - i * 0.12)); } }      // 시계 눈금 (숫자는 없다)
  if (p.trench && a.tx != null) { var H = a.hit, j, h, q, rr, dx, dy, c1;      // 땅에 찍힌 주먹 자국: 맞을 때마다 하나씩, 푸르게 달았다가 식어도 검게 남는다
    for (j = 0; j < H.length; j++) { h = H[j]; if (h.big || h.n == null) continue; q = V.gclk - h.t; if (q < 0) continue; rr = (9 + 2.3 * h.n) * 1.25; dx = a.tx + cos(h.n * 2.4) * rr; dy = a.ty + 16 + sin(h.n * 2.4) * rr * 0.55; c1 = ue >= 0 ? 1 - u01((ue - 1.2 - h.n * 0.1) / 2.0) : 1;
      g.fillStyle = '#04050a'; g.beginPath(); ell(g, dx, dy, 5.4 * G.out(q / 0.08), 3.1 * G.out(q / 0.08), h.n * 2.4, 0, PI * 2); g.fill();
      if (c1 > 0) { G.glow(g, dx, dy, 8, p.c[1], 0.55 * c1); G.ring(g, dx, dy, 5.8, p.c[2], 0.9 * c1, { w: 1.5, sq: 0.58, core: false }); for (rr = -1; rr <= 1; rr++) { g.fillStyle = p.c[2]; g.globalAlpha *= c1 * 0.8; g.beginPath(); g.arc(dx + cos(h.n * 2.4) * rr * 2.4, dy + sin(h.n * 2.4) * rr * 1.4, 0.9, 0, PI * 2); g.fill(); g.globalAlpha /= c1 * 0.8; } if (q < 0.12) G.glow(g, dx, dy, 10, p.c[2], 1 - q / 0.12); } } }
  if (ue >= 0 && p.trench && a.ka != null && a.fx != null) { i = 84 * G.out(ue / 0.22); e0 = g.createLinearGradient(a.fx, a.fy + 6, a.fx + cos(a.ka) * 84, a.fy + 6 + sin(a.ka) * 84); e0.addColorStop(0, '#04050a'); e0.addColorStop(0.8, '#04050ac0'); e0.addColorStop(1, '#04050a00');
    G.soft(g, a.fx + cos(a.ka) * i * 0.9, a.fy + 6 + sin(a.ka) * i * 0.9, 20, '#05060c', 0.8, 0.62);      // 날아가 멈춘 자리의 패인 곳
    g.save(); g.lineCap = 'round'; g.strokeStyle = e0; g.lineWidth = 13; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(a.fx, a.fy + 6); g.lineTo(a.fx + cos(a.ka) * i, a.fy + 6 + sin(a.ka) * i); g.stroke(); g.restore();
    if (hot > 0) { G.streak(g, a.fx, a.fy + 6, a.fx + cos(a.ka) * i, a.fy + 6 + sin(a.ka) * i, 5, p.c[1], hot * 0.55); G.streak(g, a.fx, a.fy + 6, a.fx + cos(a.ka) * i, a.fy + 6 + sin(a.ka) * i, 1.8, p.c[2], hot * 0.9); if (!V.lite) G.embers(g, a.fx + cos(a.ka) * i * 0.5, a.fy + 8 + sin(a.ka) * i * 0.5, 50, 34, (V.calmN ? 0 : time) * 1.2, 10, p.c[2], 8, hot * 0.9); g.save(); g.globalAlpha *= hot; G.crack(g, a.fx + cos(a.ka) * i * 0.9, a.fy + 6 + sin(a.ka) * i * 0.9, 18, 23, 0.8, p.c[1]); g.restore(); } G.crack(g, a.fx + cos(a.ka) * i * 0.9, a.fy + 6 + sin(a.ka) * i * 0.9, 18, 23, 0.7); }      // 마지막 주먹에 날아간 쪽으로 땅이 패인다
  if (ue >= 0) { G.crack(g, a.fx != null && !p.ring ? a.fx : x, (a.fy != null && !p.ring ? a.fy : y) + 2, R * 0.9, 7, 0.85); if (hot > 0) { g.globalAlpha *= hot; G.crack(g, a.fx != null && !p.ring ? a.fx : x, (a.fy != null && !p.ring ? a.fy : y) + 2, R * 0.9, 7, 0.9, p.c[1]); } }
  g.restore();
} });
// 멎은 시간 (화면에 붙는다): 쓰는 이에게서 고리가 퍼지며 빛깔이 빠지고, 끝나는 순간 고리가 되돌아온다
X.kind('jt_stop', { L: 2, ink: true, draw: function (g, p, f, time, V) {
  var t = f * p.dur, W = V ? V.W : 390, H = V ? V.H : 240, k = V.k || 2, sx = (p.x * 16 + 8 - V.cam.x) * k, sy = (p.y * 16 + 8 - V.cam.y) * k, a = u01(t / 0.1) * u01((p.dur - t) / 0.16), D = Math.sqrt(W * W + H * H), r = t < 0.4 ? D * out(t / 0.4) : D * (1 - out(u01((t - (p.dur - 0.22)) / 0.22)));
  g.save(); g.globalAlpha = a * 0.34; g.fillStyle = p.wc || '#1c2240'; g.fillRect(0, 0, W, H);
  if (t < 0.4 || t > p.dur - 0.22) { g.globalAlpha = a * 0.8; g.strokeStyle = p.rc || '#e0e8ff'; g.lineWidth = 2.4 * k; g.beginPath(); g.arc(sx, sy, Math.max(1, r), 0, PI * 2); g.stroke(); g.globalAlpha = a * 0.3; g.lineWidth = 7 * k; g.beginPath(); g.arc(sx, sy, Math.max(1, r * 0.94), 0, PI * 2); g.stroke(); }
  g.restore();
} });
// 별 꼴로 패인 땅 (한 번 구워 둔다): 다섯 뿔의 층진 구덩이. 금마다 푸른 보랏빛이 샌다
function jtStar(R, hot) {
  return bake('jt_star' + R + hot, R * 2.9, R * 2, R * 1.45, R, function (q) { var L, i, a, r; q.scale(1, 0.64); function star(k, dy, j) { q.beginPath(); for (i = 0; i < 40; i++) { var m = Math.floor(i / 4), u = i / 4 - m, a0 = m * PI / 5 - PI / 2, a1 = a0 + PI / 5, r0 = m % 2 ? 0.56 : 1.24, r1 = m % 2 ? 1.24 : 0.56, z0 = R * k * (1 + (j ? 0.05 * (hs(i, j) - 0.5) : 0)); q[i ? 'lineTo' : 'moveTo']((cos(a0) * r0 * (1 - u) + cos(a1) * r1 * u) * z0, (sin(a0) * r0 * (1 - u) + sin(a1) * r1 * u) * z0 + dy); } q.closePath(); }
    if (!hot) { q.fillStyle = '#0e0c1c70'; star(1.24, 3, 1); q.fill(); [['#6a5e78', 1.1, 0], ['#b0a4c0', 1.04, 0], ['#4a4064', 0.95, 1], ['#332a52', 0.78, 3], ['#201a40', 0.6, 5], ['#100c28', 0.42, 7]].forEach(function (c, m) { q.fillStyle = c[0]; star(c[1], c[2], m + 2); q.fill(); }); for (i = 0; i < 34; i++) { a = hs(i, 1) * PI * 2; r = R * (0.95 + 0.38 * hs(i, 2)); var z = 1.5 + 3.8 * hs(i, 3) * hs(i, 4); q.fillStyle = '#14102a'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r + 1.2, z * 1.3, z * 1.2, 0, 0, PI * 2); q.fill(); q.fillStyle = '#9a8eac'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r, z, z * 0.8, 0, 0, PI * 2); q.fill(); } }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#5a6aff'; q.shadowBlur = 12; q.lineJoin = 'miter'; [[0.98, 3, '#6a7aff'], [0.98, 1, '#ffffff'], [0.72, 2, '#8a5cff'], [0.46, 2, '#aebcff']].forEach(function (c) { q.strokeStyle = c[2]; q.lineWidth = c[1]; star(c[0], 2, 0); q.stroke(); }); q.shadowBlur = 0; var gr = q.createRadialGradient(0, 6, 0, 0, 6, R * 0.6); gr.addColorStop(0, '#dce2ff'); gr.addColorStop(0.4, '#5a6aff90'); gr.addColorStop(1, '#5a3aff00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 6, R * 0.6, 0, PI * 2); q.fill(); } });
}
X.kind('d3jt_star', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), u = t - p.fin, k = V.calmN ? 1 : G.back(u01(u / 0.18)), hot = 1 - u01((u - 0.9) / 2.5), i, e, a, px, py, n; y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, R * 1.7, '#0a0818', 0.55 * al, 0.64); put(g, jtStar(R, 0), x, y, k, k, al); put(g, jtStar(R, 1), x, y, k, k, al * (0.22 + 0.78 * hot) * (0.9 + 0.1 * sin(tm * 6)), 1); if (!V.lite) G.embers(g, x, y, R * 2, 96, tm, 5, JT.l, 13, al * (0.3 + 0.7 * hot)); return; }
  if (V.calmN) return; n = 15; for (i = 0; i < n; i++) { e = (t - i * (p.fin - 0.16) / n) / 0.2; if (e <= 0 || e >= 1.6) continue; a = hs(i, 2) * PI * 2; px = x + cos(a) * R * 0.95 * sqrt(hs(i, 3)); py = y - 8 + sin(a) * R * 0.6 * sqrt(hs(i, 3)); var q = Math.pow(u01(e), 2), s = p.s, an = s > 0 ? 0.62 : PI - 0.62; d3Punch(g, G, JT.b, px - s * 110 * (1 - q), py - 78 * (1 - q), an, 58, Math.min(1, e * 3) * (1 - u01((e - 1) / 0.6)), JT.b); if (e > 0.9) { a = u01((e - 0.9) / 0.7); G.ring(g, px, py, 5 + 30 * G.out(a), JT.l, 1 - a, { w: 3.4 * (1 - a) + 0.5, sq: 0.7 }); G.flare(g, px, py, 24 * (1 - a) + 3, '#ffffff', 1 - a, i); } }      // 쉴 새 없이 내리꽂히는 푸른 주먹
  if (u > -0.16) { e = u01((u + 0.16) / 0.16); q = e * e; a = 1 - u01((u - 0.22) / 0.3); s = p.s; if (a > 0) { G.streak(g, x - s * 250 * (1 - q) - s * 130, y - 190 * (1 - q) - 110, x - s * 190 * (1 - q), y - 10 - 140 * (1 - q), 34, JT.b, 0.6 * a); d3Punch(g, G, JT.b, x - s * 190 * (1 - q), y - 4 - 140 * (1 - q), s > 0 ? 0.62 : PI - 0.62, p.big ? 176 : 152, a * 0.95, JT.b); } }      // 마지막 큰 한 주먹
  if (u > 0) { e = u01(u / 0.55); if (u < 0.13) G.glow(g, x, y - 10, 110, '#ffffff', (1 - u / 0.13) * 0.8); G.ring(g, x, y, 14 + 124 * G.out(e), JT.l, (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.64 }); for (i = 0; i < 10; i++) { a = i / 10 * PI * 2 - PI / 2; var r = (i % 2 ? 120 : 210) * G.out(e); G.streak(g, x + cos(a) * 20, y - 6 + sin(a) * 14, x + cos(a) * r, y - 6 + sin(a) * r * 0.74, (i % 2 ? 4 : 8) * (1 - e) + 0.3, i % 2 ? JT.v : JT.l, 1 - e); } if (!V.lite) G.debris(g, x, y, u01(u / 1.1), 7, '#9a8eac', { n: 13, r: R * 1.4, h: 84, s: 4.4, dark: '#14102a' }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('jotaro', big)], B = S.beats, n = B.length, Z = B[n - 1], C = [JT.d, JT.b, JT.l];
  K.reg('jotaro', big, { motion: big ? '시간을 멈추고 투사가 다섯 적에게 주먹' : '등 뒤의 푸른 투사가 주먹을 쏟아붓기',
    cast: function (c) {
      con(c); var d = c.dx >= 0 ? 1 : -1, a = c.jt = { hit: [], dir: d, sx: tx(c.ux) - d * 9, sy: tx(c.uy) - 2, stop: big };
      c.dim(Z + (big ? -0.3 : 2.6)).sfx('dark').pose('sink', 0.25, 3).shake(0.08); K.G.buzz(c, [16, 30, 16]);
      a.tx = tx(c.cx); a.ty = tx(c.cy) - 7; c.fx('jt_ground', { x: big ? c.ux : c.cx, y: big ? c.uy : c.cy, track: a, r: big ? 54 : 36, ring: big, trench: !big, c: C, dur: Z + (big ? 2.0 : 4.8) });
      c.fx('jt_stand', { x: c.ux, y: c.uy, track: a, ga: big ? 1 : 0.42, sc: big ? 1 : 0.86, dur: Z + 0.9 });
      c.fx('jt_rush', { x: c.ux, y: c.uy, track: a, c: C, dur: Z + (big ? 1.7 : 2.6) });
      if (!big) c.at(0.2, function () { a.sx = tx(c.cx) - d * 15; a.sy = tx(c.cy) - 2; });
      else if (!c.calm) c.at(B[0] - 0.08, function (c2) { if (!a.cancel) { c2.fx('jt_stop', { x: c.ux, y: c.uy, dur: Z - B[0] + 0.1 }); c2.sfx('blink'); } });
    },
    cancel: function (c) { if (c.jt) c.jt.cancel = true; },
    beat: function (c, i, L) {
      var a = c.jt || (c.jt = { hit: [], dir: 1, sx: tx(c.ux), sy: tx(c.uy), cancel: true }), now = c.V.gclk, first = true;
      c.hits(function (x, y, k) {
        if (big && !L && (k + i) % 2) return; if (!big && k > 0 && !L) return;
        var px = tx(x) + (L ? 0 : (hs(i * 3 + k, 3) - 0.5) * 12), py = tx(y) - 7 + (L ? 0 : (hs(i * 3 + k, 7) - 0.5) * 11), an;
        if (big && first) { a.sx = px - a.dir * 15; a.sy = tx(y) - 2; }
        an = Math.atan2(py - (a.sy - 12), px - a.sx); if (a.hit.length > 40) a.hit.shift(); a.hit.push({ t: now, x: px, y: py, a: an, big: L && first, n: big ? null : i });
        if (L && first) { a.fx = tx(x); a.fy = tx(y); a.ka = Math.atan2(y - c.uy, x - c.ux); } if (first && !big) { a.tx = tx(x); a.ty = tx(y) - 7; } first = false;
      }, big ? 5 : 3);
      if (L && big) c.fx('p3_jt_shower', { x: c.ux, y: c.uy, track: a, d: 0.15, dur: 4.5 });
      if (L) { var jx = big ? c.ux : a.fx != null ? (a.fx - 8) / 16 : c.cx, jy = big ? c.uy : a.fy != null ? (a.fy - 8) / 16 : c.cy, js = c.dx < -0.05 ? -1 : 1; c.fx('d3jt_star', { x: jx, y: jy, track: a, R: big ? 72 : 60, fin: 0.72, dur: 5.1 }); c.fx('d3jt_star', { x: jx, y: jy, L: 1, up: 1, track: a, s: js, R: big ? 72 : 60, big: big, fin: 0.72, dur: 2.0 }); c.at(0.72, function (c2) { if (a.cancel) return; c2.boom('quakeHit').shake(0.42).stop(0.07).flash(JT.w, 0.07); K.G.buzz(c2, [90, 40, 160]); }); }
      if (L) { a.end = now; c.hits(function (x, y) { c.burst(x, y, [JT.b, JT.w], c.lite ? 3 : 7, { spd: 80, up: 30, life: 0.45 }); }, 5); c.boom('punch').shake(big ? 0.42 : 0.32).stop(0.07).flash(JT.w, 0.07).light(c.cx, c.cy, 40, JT.b, 0.7, 0.4); K.G.buzz(c, [70, 30, 140]); c.at(0.2, function (c2) { c2.boom('quakeHit'); }); if (!big) [0.3, 0.55, 0.8].forEach(function (d) { c.at(d, function (c2) { if (!a.cancel) { c2.sfx('hit').shake(0.07); K.G.buzz(c2, 12); } }); }); return; }
      c.shake(big ? 0.12 : 0.05 + 0.006 * i); if (big || i % 2 === 0) { c.sfx('hit'); K.G.buzz(c, big ? 22 : 12); }
    } });
});

// ── 디오 (다시 그림 · 붓은 K.G): "멈춰라." 금빛 고리가 퍼지며 빛깔이 빠지고, 멎은 적들 둘레 공중에 칼이 겹겹이 꽂혀 떤다. 시간이 흐르는 순간 모두 날아든다.
//   각성은 하늘에서 큰 쇠 굴대가 떨어져 덮친다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var DO = { g: '#ffd23a', d: '#2a1a40', w: '#fff6c8', st: '#e8e8f0', v: '#7a4ad8' };
// 시계 바닥 (디오만 쓴다): 멎은 동안 금빛 눈금과 두 바늘이 떨며 서 있고, 시간이 흐르면 바늘이 돌기 시작해 마지막에 긴 바늘이 한 바퀴를 베어 돈다 (hand).
//   끝난 뒤에는 눈금과 바늘이 땅에 탄 자국으로 남아 금빛이 식는다
function d3doHand(g, x, y, an, len, w, col, al) {
  var ca = cos(an), sa = sin(an), nx = -sa, ny = ca;
  g.save(); g.globalAlpha *= al; g.fillStyle = col; g.beginPath(); g.moveTo(x - ca * len * 0.14 + nx * w * 0.6, y - sa * len * 0.14 + ny * w * 0.6); g.lineTo(x + ca * len * 0.62 + nx * w, y + sa * len * 0.62 + ny * w); g.lineTo(x + ca * len, y + sa * len);
  g.lineTo(x + ca * len * 0.62 - nx * w, y + sa * len * 0.62 - ny * w); g.lineTo(x - ca * len * 0.14 - nx * w * 0.6, y - sa * len * 0.14 - ny * w * 0.6); g.fill(); g.restore();
}
X.kind('d3do_clock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 0.9), R = p.r, now = V.gclk, rel = a.rel != null ? now - a.rel : -1, ue = a.end != null ? now - a.end : -1, hot = ue >= 0 ? 1 - u01((ue - 0.4) / 2.2) : 0, live = ue < 0 ? 1 : 1 - u01(ue / 0.5),
    tm = V.calmN ? 0 : time, cy = y + 2, i, an, r0, r1, la, sa, sw, e, grd, kx = p.hand || a.mx == null ? x : a.mx, ky = p.hand || a.my == null ? cy : a.my + 2;
  if (p.top) {      // 위층: 마지막에 한 바퀴 베어 도는 긴 바늘만 (어둠 위에서 빛난다)
    if (ue < 0 || ue > 0.95) return; sw = G.out(ue / 0.55); la = -1.05 + Math.pow(a.end - a.rel, 2) * 5 + sw * PI * 2.25; e = ue < 0.55 ? 1 : 1 - (ue - 0.55) / 0.4;
    grd = g.createRadialGradient(x, cy, R * 0.1, x, cy, R * 1.15); grd.addColorStop(0, p.c[2] + '00'); grd.addColorStop(0.5, p.c[1] + '90'); grd.addColorStop(1, p.c[2] + 'ff');
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= e * 0.8; g.fillStyle = grd; g.beginPath(); g.moveTo(x, cy); g.arc(x, cy, R * 1.15, la - 2.2 * Math.min(1, sw * 2.5), la); g.closePath(); g.fill(); g.restore();
    G.streak(g, x, cy, x + cos(la) * R * 1.2, cy + sin(la) * R * 1.2, 6 * e + 1.5, p.c[1], e); d3doHand(g, x, cy, la, R * 1.2, 3.2, '#ffffff', e); G.flare(g, x + cos(la) * R * 1.16, cy + sin(la) * R * 1.16, 26 * e + 3, p.c[2], e, la);
    if (ue < 0.12) G.glow(g, x, cy, R * 1.3, p.c[2], (1 - ue / 0.12) * 0.5);
    return; }
  g.save(); g.globalAlpha *= u01(t * 8) * fo;
  G.soft(g, x, cy, R * 1.25, '#07040e', ue >= 0 ? 0.82 : 0.6, 0.9); if (ue >= 0) G.soft(g, kx, ky, R * 0.7, '#07040e', 0.6, 0.9);
  r0 = R * G.out(t / 0.3);
  // 탄 자국 (끝난 뒤): 눈금과 테가 검게 남는다
  if (ue >= 0) { g.strokeStyle = '#0a0612'; g.lineWidth = 1.5; g.globalAlpha *= 0.6; g.beginPath(); g.arc(x, cy, R, 0, PI * 2); g.stroke(); for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; r1 = i % 3 ? 0.88 : 0.78; g.lineWidth = i % 3 ? 1.2 : 2.2; g.beginPath(); g.moveTo(x + cos(an) * R * r1, cy + sin(an) * R * r1); g.lineTo(x + cos(an) * R * 0.97, cy + sin(an) * R * 0.97); g.stroke(); } g.globalAlpha /= 0.6; }
  e = ue < 0 ? 1 : hot;
  if (e > 0) {
    G.ring(g, x, cy, r0, p.c[1], 0.75 * e, { w: 1.6, sq: 1 }); G.ring(g, x, cy, r0 * 0.9, p.c[2], 0.35 * e, { w: 0.7, sq: 1, core: false });
    for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; r1 = i % 3 ? 0.88 : 0.78; G.streak(g, x + cos(an) * R * r1, cy + sin(an) * R * r1, x + cos(an) * R * 0.97, cy + sin(an) * R * 0.97, i % 3 ? 1 : 2.2, i % 3 ? p.c[2] : p.c[1], 0.85 * e * u01(t * 5 - i * 0.12)); }
  }
  // 두 바늘: 멎은 동안은 떨고, 풀리면 돌기 시작하고, 끝에 긴 바늘이 한 바퀴를 벤다
  la = -1.05 + (rel < 0 ? sin(tm * 46) * 0.018 : 0) + (rel >= 0 ? Math.pow(Math.min(rel, ue >= 0 ? a.end - a.rel : rel), 2) * 5 : 0); sa = 2.2 + (rel >= 0 ? Math.min(rel, ue >= 0 ? a.end - a.rel : rel) * 0.5 : 0);
  if (p.hand && ue >= 0) la += G.out(ue / 0.55) * PI * 2.25;
  d3doHand(g, x + 0.8, cy + 1, sa, R * 0.5, 3.4, '#0a0612', 0.8); d3doHand(g, x + 0.8, cy + 1, la, R * 0.86, 2.6, '#0a0612', 0.8);
  e = ue < 0 ? u01(t * 4) : Math.max(hot * 0.9, 0); if (e > 0) { d3doHand(g, x, cy, sa, R * 0.5, 2.6, p.c[1], e); d3doHand(g, x, cy, la, R * 0.86, 1.9, p.c[1], e); d3doHand(g, x, cy, la, R * 0.8, 0.7, p.c[2], e); }
  g.fillStyle = '#0a0612'; g.beginPath(); g.arc(x, cy, 3.6, 0, PI * 2); g.fill(); if (e > 0) G.orb(g, x, cy, 2.6, p.c[1], e);
  if (ue >= 0) { G.crack(g, kx, ky, R * 0.95, 7, 0.9); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, kx, ky, R * 0.95, 7, 0.95, p.c[1]); g.restore(); if (!V.lite) G.embers(g, x, cy + 6, R * 1.5, 46, tm * 1.2, 5, p.c[1], 10, hot * 0.9); } }
  g.restore();
} });
// 칼들 (한 조각이 모두 그린다): 쓰는 이 손에서 날아와 적 둘레 공중에 멎고, 풀리는 순간 한꺼번에 꽂힌다. 꽂힌 뒤에는 잠깐 남아 옅어진다
X.kind('dio_knives', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var now = V.gclk, N = a.kn, rel = a.rel != null ? now - a.rel : -1, i, q, age, k, r, px, py, al, gl = V.calmN ? 0 : Math.floor(time * 9), e, E = a.foe;
  for (i = 0; i < N.length; i++) {
    q = N[i]; age = now - q.t; if (age < 0) continue; k = G.out(age / 0.13); r = rel < 0 ? q.r : q.r * (1 - Math.pow(u01(rel / 0.1), 2)) + 3; al = rel < 0.1 ? 1 : 1 - u01((rel - 0.1) / 0.55);
    if (!(al > 0)) continue;
    px = q.x + cos(q.an) * r; py = q.y + sin(q.an) * r * 0.75; if (k < 1) { px = x + (px - x) * k; py = y - 10 + (py - (y - 10)) * k; }
    g.save(); g.globalAlpha *= al; if (rel < 0.1) G.glow(g, px, py, 7, DO.g, 0.35); G.blade(g, px + cos(q.an) * 8, py + sin(q.an) * 8, q.an + PI, 11.5, 1.25, DO.st, { hilt: '#3a2a20', guard: DO.g, glint: rel < 0 ? 0.6 : 0 }); g.restore();
    if (k < 1) G.streak(g, x, y - 10, px, py, 0.9, DO.w, 0.6 * (1 - k)); else if (rel < 0 && (i + gl) % 7 === 0) G.flare(g, px - cos(q.an) * 2, py - sin(q.an) * 2, 6, DO.w, 0.9, i);      // 날의 반짝임
    if (rel >= 0 && rel < 0.1) G.streak(g, q.x + cos(q.an) * q.r, q.y + sin(q.an) * q.r * 0.75, px, py, 1, DO.g, 0.7);
  }
  if (rel >= 0.08 && rel < 0.5) for (i = 0; i < E.length; i++) { e = (rel - 0.08) / 0.42; G.hit(g, E[i][0], E[i][1], 16, e, DO.g, i + 2); if (!V.lite) G.sparks(g, E[i][0], E[i][1], e, i * 5 + 3, DO.w, { n: 8, r: 28, up: 0.5, len: 6 }); }
} });
// 손가락을 튕긴 마지막 한 번: 적마다 엇갈린 금빛 두 줄과 고리, 떠오르는 금가루
X.kind('dio_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, E = p.E, i, t = f * p.dur, e = u01(t / 0.45), an, px, py; if (!G || p.track.cancel) return;
  if (t < 0.3) { G.flare(g, x + p.s * 7, y - 16, 16 * (1 - t / 0.3) + 2, DO.w, 1 - t / 0.3, 0.4); G.ring(g, x + p.s * 7, y - 16, 4 + 26 * G.out(t / 0.3), DO.g, (1 - t / 0.3) * 0.8, { w: 1.2, sq: 1 }); }      // 튕긴 손끝
  for (i = 0; i < E.length; i++) {
    px = E[i][0]; py = E[i][1]; an = 0.7 + i * 1.1;
    if (e < 1) { G.streak(g, px - cos(an) * 26, py - sin(an) * 26, px + cos(an) * 26 * G.out(e * 3), py + sin(an) * 26 * G.out(e * 3), 2.2 * (1 - e) + 0.3, DO.g, 1 - e); G.streak(g, px + cos(an + 1.7) * 24, py + sin(an + 1.7) * 24, px - cos(an + 1.7) * 24 * G.out(e * 3), py - sin(an + 1.7) * 24 * G.out(e * 3), 1.8 * (1 - e) + 0.3, DO.w, 1 - e);
      G.ring(g, px, py + 8, 6 + 26 * G.out(e), DO.g, (1 - e) * (1 - e), { w: 2.4 * (1 - e) + 0.6 }); if (e < 0.3) G.glow(g, px, py, 16, DO.w, (1 - e / 0.3) * 0.8); }
    if (!V.lite && t > 0.15) G.embers(g, px, py + 12, 22, 30, (V.calmN ? 0 : time) * 1.3, i + 7, DO.g, 4, u01((t - 0.15) * 5) * u01((p.dur - t) / 0.6));
  }
} });
// 쇠 굴대: 하늘에서 떨어지는 큰 쇠 원통. 어두운 밑 · 쇠빛 몸 · 밝은 띠, 노란 테. 땅에 닿으면 금이 가고 흙먼지가 오래 남는다
X.kind('dio_roller', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, q = Math.pow(u01(t / p.hit), 2.4), top = Math.max(120, y - V.cam.y + 60), h = top * (1 - q), land = t >= p.hit, u = land ? t - p.hit : 0, a = 1 - u01((t - (p.dur - 0.5)) / 0.5), bo = land && u < 0.25 ? sin(u / 0.25 * PI) * 3 : 0, W2 = 34, H2 = 15, gr, i, cy = y - 6 - h - bo;
  if (land) a *= 1 - 0.68 * u01((u - 0.16) / 0.3);      // 떨어지는 순간만 진하고, 그 뒤에는 밑에 깔린 사람이 비친다
  G.shadow(g, x, y + 2, 14 + 26 * q, 0.5 * a);
  g.save(); g.globalAlpha *= a; g.translate(x, cy - 2); g.scale(1.16, 1.16);
  gr = g.createLinearGradient(0, -H2, 0, H2); gr.addColorStop(0, '#9aa2b4'); gr.addColorStop(0.18, '#e8ecf4'); gr.addColorStop(0.4, '#7c8496'); gr.addColorStop(0.8, '#3a3e4c'); gr.addColorStop(1, '#1c1e28');
  g.fillStyle = '#14141c'; g.fillRect(-W2 - 1.5, -H2 - 1.5, W2 * 2 + 3, H2 * 2 + 3); g.fillStyle = gr; g.fillRect(-W2, -H2, W2 * 2, H2 * 2);
  g.fillStyle = '#14141c'; for (i = -2; i <= 2; i++) g.fillRect(i * 13 - 0.6, -H2, 1.2, H2 * 2);      // 이음매
  g.fillStyle = DO.g; g.fillRect(-W2, -H2 - 4, W2 * 2, 4); g.fillStyle = '#fff2a0'; g.fillRect(-W2, -H2 - 4, W2 * 2, 1.2); g.fillStyle = '#14141c'; for (i = -4; i < 4; i++) { g.beginPath(); g.moveTo(i * 9 + 2, -H2 - 4); g.lineTo(i * 9 + 6, -H2 - 4); g.lineTo(i * 9 + 3, -H2); g.lineTo(i * 9 - 1, -H2); g.fill(); }      // 노란 테의 빗금
  [[-W2, 1], [W2, -1]].forEach(function (s) { g.fillStyle = '#14141c'; g.beginPath(); ell(g, s[0], 0, 5.4, H2 + 1.5, 0, 0, PI * 2); g.fill(); g.fillStyle = '#5a6070'; g.beginPath(); ell(g, s[0], 0, 4, H2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#b8c0d0'; g.beginPath(); ell(g, s[0] + s[1] * 0.6, -H2 * 0.3, 1.6, H2 * 0.5, 0, 0, PI * 2); g.fill(); });
  g.restore();
  if (!land) { if (!V.lite) for (i = -1; i <= 1; i++) G.streak(g, x + i * 20, cy - 60, x + i * 20, cy - H2 - 6, 1.4, DO.st, 0.5 * q); return; }
  i = u01(u / 0.5);
  if (u < 0.12) G.glow(g, x, y, 70, '#ffffff', (1 - u / 0.12) * 0.7);
  G.ring(g, x, y + 6, 20 + 80 * G.out(i), DO.g, (1 - i) * (1 - i), { w: 6 * (1 - i) + 1 }); if (!V.lite && i < 1) { G.debris(g, x, y + 4, u01(u / 0.8), 13, '#5a4a38', { n: 10, r: 66, h: 26, s: 3 }); G.sparks(g, x, y, i, 7, DO.w, { n: 14, r: 70, up: 0.5, len: 8 }); }
  G.dust(g, x - 26, y + 12, u01(u / 1.6), 3, 0.6 * Math.pow(1 - u01(u / 1.1), 2), 1); G.dust(g, x + 26, y + 12, u01(u / 1.6), 9, 0.6 * Math.pow(1 - u01(u / 1.1), 2), 1);
} });
// 하늘에 선 커다란 금빛 시계판 (한 번 구워 둔다 · 가운데가 원점): 톱니 테, 로마 숫자, 안쪽의 태엽
function doDial(b) {
  return bake('do_dial' + b, 120, 120, 60, 60, function (q) { var i, a, gr, T = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; q.fillStyle = '#1a0e06'; q.beginPath(); for (i = 0; i < 96; i++) { a = i / 96 * PI * 2; var r = i % 4 < 2 ? 58 : 53.5; q.lineTo(cos(a) * r, sin(a) * r); } q.closePath(); q.fill(); gr = q.createLinearGradient(-40, -50, 40, 50); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(0.3, '#e0a52a'); gr.addColorStop(0.55, '#8a5a10'); gr.addColorStop(0.8, '#ffd862'); gr.addColorStop(1, '#7a4a0a'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 53, 0, PI * 2); q.fill(); q.fillStyle = '#1a0e06'; q.beginPath(); q.arc(0, 0, 47, 0, PI * 2); q.fill(); gr = q.createRadialGradient(0, 0, 4, 0, 0, 46); gr.addColorStop(0, b ? '#4a2a70' : '#fff8dc'); gr.addColorStop(0.7, b ? '#2a1450' : '#f0d898'); gr.addColorStop(1, b ? '#120628' : '#b8883a'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 45.5, 0, PI * 2); q.fill();
    q.strokeStyle = b ? '#ffd23a' : '#4a2a0a'; q.lineWidth = 1.2; [43, 30].forEach(function (r) { q.beginPath(); q.arc(0, 0, r, 0, PI * 2); q.stroke(); }); for (i = 0; i < 60; i++) { a = i / 60 * PI * 2; q.lineWidth = i % 5 ? 0.7 : 2.2; q.beginPath(); q.moveTo(cos(a) * 43, sin(a) * 43); q.lineTo(cos(a) * (i % 5 ? 41 : 39.5), sin(a) * (i % 5 ? 41 : 39.5)); q.stroke(); } q.fillStyle = b ? '#ffe28a' : '#2a1406'; q.font = 'bold 8.5px serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (i = 0; i < 12; i++) { a = i / 12 * PI * 2; q.save(); q.rotate(a); q.translate(0, -35); q.fillText(T[i], 0, 0); q.restore(); }
    for (var k = 0; k < 3; k++) { var gx = [-9, 11, 3][k], gy = [8, 4, -12][k], gr2 = [12, 9, 8][k]; q.fillStyle = ['#b8801e', '#8a5a10', '#d8a83a'][k]; q.beginPath(); for (i = 0; i < 40; i++) { a = i / 40 * PI * 2; var rr = i % 4 < 2 ? gr2 : gr2 - 2.2; q.lineTo(gx + cos(a) * rr, gy + sin(a) * rr); } q.closePath(); q.fill(); q.strokeStyle = '#3a1e06'; q.lineWidth = 0.8; q.stroke(); q.fillStyle = '#3a1e06'; q.beginPath(); q.arc(gx, gy, gr2 * 0.36, 0, PI * 2); q.fill(); } });
}
function doHand(g, r, an, w) { g.save(); g.rotate(an); g.fillStyle = '#140a04'; g.beginPath(); g.moveTo(-w, 7); g.lineTo(-w * 0.6, -r * 0.7); g.lineTo(-w * 1.7, -r * 0.74); g.lineTo(0, -r); g.lineTo(w * 1.7, -r * 0.74); g.lineTo(w * 0.6, -r * 0.7); g.lineTo(w, 7); g.closePath(); g.fill(); g.strokeStyle = '#ffe28a'; g.lineWidth = 0.9; g.stroke(); g.restore(); }
X.kind('d3do_dial', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에 떠올라 바늘이 팽 돌다 멎고, 시간이 흐르는 순간 금이 가 조각조각 쏟아져 땅에 꽂힌다
  var G = K.G; if (!G || p.track.cancel) return; var now = V.gclk, t = f * p.dur, al = u01((p.dur - t) / 0.7), k = V.calmN ? 1 : G.back(u01(t / 0.3)), rel = p.track.rel, q = rel == null ? -1 : now - rel, cy = y - 64, i, a, e, N = 9, b = p.big ? 1 : 0, im = doDial(b), st = p.stop;
  if (q < 0) { G.glow(g, x, cy, 92, t < st ? '#ffd23a' : '#8a6aff', (t < st ? 0.8 : 0.4) * k); g.save(); g.translate(x, cy); g.scale(k, k); put(g, im, 0, 0, 1, 1, 1); e = Math.min(t, st); doHand(g, 26, e * 9, 2); doHand(g, 38, Math.pow(e / st, 0.6) * PI * 6, 1.5); g.fillStyle = '#ffd23a'; g.beginPath(); g.arc(0, 0, 3.4, 0, PI * 2); g.fill(); g.restore(); if (t >= st && t < st + 0.35) { e = (t - st) / 0.35; G.ring(g, x, cy, 50 + 70 * G.out(e), '#fff6c8', 1 - e, { w: 6 * (1 - e) + 1, sq: 1 }); } return; }
  if (q < 0.5) { G.glow(g, x, cy, 120, '#fff2b0', (1 - q * 2) * 1.2); G.sparks(g, x, cy, 100, u01(q * 2), 18, '#ffe28a', 5); }
  for (i = 0; i < N; i++) { var a0 = i / N * PI * 2, a1 = (i + 1) / N * PI * 2, am = (a0 + a1) / 2, T = 0.42 + 0.22 * hs(i, 2); e = V.calmN ? 1 : u01(q / T); var gx = x + cos(i * 0.698 + 0.3) * (40 + 30 * hs(i, 3)), gy = y + 8 + sin(i * 0.698 + 0.3) * (26 + 18 * hs(i, 5)), sx = x + cos(am) * 25, sy = cy + sin(am) * 25, px = sx + (gx - sx) * e, py = sy + (gy - sy) * e * e - 34 * sin(PI * e), ro = (hs(i, 7) * 5.6 + 0.6 * i) * e;
    if (e >= 1) G.soft(g, px, py + 3, 17, '#0a0610', 0.6 * al, 0.4); g.save(); g.globalAlpha *= al; g.translate(px, py); g.rotate(ro); g.scale(1 - 0.42 * e, 1 - 0.5 * e); g.translate(-cos(am) * 25, -sin(am) * 25); g.beginPath(); g.moveTo(cos(am) * 4, sin(am) * 4); g.lineTo(cos(a0) * 59, sin(a0) * 59); g.lineTo(cos(am) * 62, sin(am) * 62); g.lineTo(cos(a1) * 59, sin(a1) * 59); g.closePath(); g.clip(); put(g, im, 0, 0, 1, 1, 1); g.restore(); if (e >= 1 && q - T < 0.35 && !V.calmN) G.dust(g, px, py + 4, (q - T) / 0.35, i, 0.7 * (1 - (q - T) / 0.35)); if (e >= 1) G.flare(g, px, py - 8, 6 * (0.5 + 0.5 * sin(time * 3 + i * 2)), '#fff6c8', al * 0.9, i); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dio', big)], B = S.beats, n = B.length, Z = B[n - 1], stop = big ? 1.5 : 1.4, C = [DO.d, DO.g, DO.w];
  K.reg('dio', big, { motion: big ? '멈춘 시간 속에 칼과 쇠 굴대를 깔기' : '시간을 멈추고 칼을 둘레에 꽂아 두기',
    cast: function (c) {
      con(c); var a = c.dio = { kn: [], foe: [], hit: [], dir: c.dx >= 0 ? 1 : -1 }, id = c.u ? c.u.id : null;
      c.dim(Z + (big ? -0.3 : 0.7)).sfx('dark').castPose(DO.g).shake(0.08); K.G.buzz(c, [20, 40, 20]);
      c.fx('d3do_clock', { x: c.ux, y: c.uy, track: a, r: 56, hand: !big, c: C, dur: Z + 3.0 }); if (!big) c.fx('d3do_clock', { x: c.ux, y: c.uy, track: a, r: 56, top: 1, L: 1, c: C, dur: Z + 1.1 });
      c.fx('d3do_dial', { x: c.ux, y: c.uy, track: a, big: big, stop: B[0], dur: Z + 3.2 });
      c.fx('dio_knives', { x: c.ux, y: c.uy, track: a, dur: Z + 2.4 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: id, lx: c.ux, ly: c.uy, T: '멈춰라.', s: a.dir, dur: 0.8 });
      if (!c.calm) c.at(B[0] - 0.08, function (c2) { if (!a.cancel) { c2.fx('jt_stop', { x: c.ux, y: c.uy, wc: '#1a1030', rc: DO.g, dur: stop + 0.1 }); c2.sfx('blink'); } });
      c.at(B[0] + stop, function (c2) { if (a.cancel) return; a.rel = c2.V.gclk; c2.sfx('sword').shake(0.2); K.G.buzz(c2, [30, 20, 60]); });
      if (big) c.at(Z - 0.36, function (c2) { if (!a.cancel) c2.fx('dio_roller', { x: a.mx != null ? a.mx : c.ux + a.dir * 1.5, y: a.my != null ? a.my : c.uy, track: a, hit: 0.36, dur: 2.3 }); });
    },
    cancel: function (c) { if (c.dio) c.dio.cancel = true; },
    beat: function (c, i, L) {
      var a = c.dio || (c.dio = { kn: [], foe: [], hit: [], dir: 1, cancel: true }), now = c.V.gclk, E = [], sx = 0, sy = 0, m = 0;
      c.hits(function (x, y, k) { var px = tx(x), py = tx(y) - 7, j; E.push([px, py]); sx += x; sy += y; m++; if (L) return;
        for (j = 0; j < (big ? 1 : i % 2 ? 1 : 2); j++) a.kn.push({ t: now + j * 0.05, x: px, y: py, an: i * 1.26 + k * 0.7 + j * PI, r: 20 + 3 * (i % 3) + 2 * j }); }, big ? 5 : 6);
      if (!L) { a.foe = E; if (m && a.mx == null) { a.mx = sx / m; a.my = sy / m; } c.sfx('sword').shake(0.05); K.G.buzz(c, 14); return; }
      if (big) c.fx('p3_do_night', { x: c.ux, y: c.uy, track: a, d: 0.3, dur: 4.2 });
      a.end = now; c.fx('dio_snap', { x: c.ux, y: c.uy, E: E, s: a.dir, track: a, dur: 1.5 });
      c.hits(function (x, y) { c.burst(x, y, [DO.g, DO.st, DO.d], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 8);
      c.boom(big ? 'quakeHit' : 'slash').shake(big ? 0.45 : 0.28).stop(big ? 0.09 : 0.06).flash(DO.w, big ? 0.09 : 0.06).light(c.ux, c.uy, 44, DO.g, 0.7, 0.4); K.G.buzz(c, big ? [90, 30, 160, 40, 100] : [70, 30, 120]);
      if (big) [0.15, 0.32].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.24 - 0.08 * j); }); });
      else { c.at(0.25, function (c2) { c2.sfx('slash').shake(0.2); }); c.at(0.55, function (c2) { c2.boom('quakeHit').shake(0.3).flash(DO.g, 0.05); K.G.buzz(c2, [40, 20, 90]); }); }
    } });
});

// ── 폴나레프 (다시 그림 · 붓은 K.G): 은빛 기사의 그림자가 가는 칼을 겨누고 달려들어, 찌를 때마다 은빛 한 줄이 적을 꿰고 지나간다. 줄들이 별 꼴로 남았다가 마지막 찌르기에 함께 번쩍인다.
//   각성은 갑옷 조각을 벗어 던지고 네 쪽에서 한꺼번에 꿰뚫는다. 박자와 숫자는 그대로, 그림만 바꿨다 (잔상 기사는 소환수 그림) ──
var PN = { d: '#3a4050', s: '#d8e0f0', w: '#ffffff', b: '#9ab0d8' };
// 땅의 자국 (폴나레프만 쓴다): 찌를 때마다 가는 골이 한 줄씩 파여 별 꼴로 겹치고, 은빛이 식은 뒤에도 검게 남는다. 끝에는 금이 가고 별빛이 깜박인다
X.kind('d3pn_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 0.8), now = V.gclk, ue = a.end != null ? now - a.end : -1, hot = ue >= 0 ? 1 - u01((ue - 2.3) / 2.0) : 1, H = a.hit, i, h, age, k, R = 44, gx = a.fx, gy = a.fy + 9, tm = V.calmN ? 0 : time, a0 = -PI / 2 + a.dir * 0.22, n = Math.min(5, H.length), x0, y0, x1, y1, mx, my, nx, ny, L;
  g.save(); g.globalAlpha *= u01(t * 8) * fo; g.lineCap = 'round';
  G.soft(g, gx, gy, ue >= 0 ? 62 : 44, '#05060c', ue >= 0 ? 0.85 : 0.55, 0.7);
  // 별의 다섯 획: 찌를 때마다 한 획씩 땅에 파인다 (꼭짓점을 하나 건너 잇는다). 가운데가 굵고 끝이 가늘다
  for (i = 0; i < n; i++) { h = H[i]; age = now - h.t; if (age < 0) continue; k = G.out(age / 0.1);
    x0 = gx + cos(a0 + i * PI * 0.8) * R; y0 = gy + sin(a0 + i * PI * 0.8) * R * 0.6; x1 = gx + cos(a0 + (i + 1) * PI * 0.8) * R; y1 = gy + sin(a0 + (i + 1) * PI * 0.8) * R * 0.6;
    x1 = x0 + (x1 - x0) * k; y1 = y0 + (y1 - y0) * k; mx = (x0 + x1) / 2; my = (y0 + y1) / 2; L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1; nx = -(y1 - y0) / L * 2.6; ny = (x1 - x0) / L * 2.6;
    g.fillStyle = '#04050a'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(mx + nx, my + ny); g.lineTo(x1, y1); g.lineTo(mx - nx, my - ny); g.fill();
    if (hot > 0) { G.streak(g, x0, y0, x1, y1, age < 0.15 ? 2.2 : 1.1, PN.s, hot * (age < 0.15 ? 1 : 0.7)); G.flare(g, x1, y1, age < 0.2 ? 9 : 4 + 1.5 * sin(tm * 6 + i * 2), PN.w, hot * (age < 0.2 ? 1 : 0.75), i); }
    else { G.streak(g, x0, y0, x1, y1, 0.7, PN.b, 0.3); if (!V.lite && (i + Math.floor(tm * 4)) % 5 === 0) G.flare(g, x1, y1, 4, PN.s, 0.5, i); } }      // 식은 뒤에도 꼭짓점이 가끔 깜박인다
  if (ue >= 0) { G.soft(g, gx, gy, 15, '#020308', 0.9, 0.62); G.crack(g, gx, gy, 40, 12, 0.85); if (hot > 0) { g.globalAlpha *= hot; G.crack(g, gx, gy, 40, 12, 0.8, PN.b); G.ring(g, gx, gy, R + 5, PN.b, 0.35, { w: 1, sq: 0.6, core: false }); } }
  g.restore();
} });
// 남은 잔상들의 찌르기 (그림만): 마지막 찌르기 뒤에도 은빛 줄이 별의 꼭짓점을 돌며 한가운데를 잇달아 꿰고, 끝에 별이 한 번 크게 번쩍인다
X.kind('d3pn_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || a.end == null) return;
  var ue = V.gclk - a.end - 0.18, j, j0, age, an, k, e, ca, sa, cx = a.fx, cy = a.fy, a0 = -PI / 2 + a.dir * 0.22, R = 44, i, x0, y0, x1, y1;
  if (ue < 0) return;
  if (ue < 1.5) { j0 = Math.floor(ue / 0.115);
    for (j = Math.max(0, j0 - 3); j <= j0 && j < 12; j++) { age = ue - j * 0.115; an = a0 + j * PI * 0.8 + PI + (hs(j, 3) - 0.5) * 0.3; ca = cos(an); sa = sin(an) * 0.8; k = G.out(age / 0.07); e = 1 - u01(age / 0.42);
      G.streak(g, cx - ca * 62, cy - sa * 62, cx - ca * 62 + ca * 128 * k, cy - sa * 62 + sa * 128 * k, 2.6 * e + 0.4, PN.s, e);
      if (age < 0.26) { g.save(); g.globalAlpha *= (1 - age / 0.26) * 0.85; G.blade(g, cx - ca * (62 - 44 * k), cy - sa * (62 - 44 * k), atan2(sa, ca), 40, 1.2, '#f0f4ff', { hilt: PN.d, guard: PN.b, glint: 0.8 }); g.restore(); }
      if (age < 0.16) { G.flare(g, cx + ca * 66 * k, cy + sa * 66 * k, 12 * (1 - age / 0.16) + 1, PN.w, 1 - age / 0.16, an); G.hit(g, cx, cy, 11, age / 0.16, PN.s, j + 2); if (!V.lite) G.sparks(g, cx, cy, age / 0.16, j * 5 + 1, PN.w, { n: 4, r: 20, up: 0.3, len: 6, w: 1 }); } } }
  e = (ue - 1.45) / 0.9;
  if (e >= 0 && e < 1) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= (1 - e) * (1 - e); g.strokeStyle = PN.w; g.lineWidth = 2.2 * (1 - e) + 0.8; g.shadowColor = PN.b; g.shadowBlur = 5; k = 1 + 0.25 * G.out(e); g.beginPath();
    for (i = 0; i <= 5; i++) { x0 = cx + cos(a0 + i * PI * 0.8) * R * k; y0 = cy + 9 + sin(a0 + i * PI * 0.8) * R * 0.6 * k; if (i) g.lineTo(x0, y0); else g.moveTo(x0, y0); } g.stroke(); g.restore();
    G.flare(g, cx, cy + 4, 34 * (1 - e) + 5, PN.w, (1 - e) * 0.85, 0.39); G.ring(g, cx, cy + 9, 20 + 60 * G.out(e), PN.s, (1 - e) * (1 - e), { w: 2.6 * (1 - e) + 0.6, sq: 0.6 }); if (!V.lite) G.sparks(g, cx, cy, e, 31, PN.w, { n: 10, r: 52, up: 0.5, len: 7, w: 1 }); }
} });
// 찌르기들 (한 조각이 모두 그린다): 은빛 줄이 적을 꿰고 지나가 남는다. 끝에는 모두 함께 번쩍이고 사라진다
X.kind('pn_thrust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var now = V.gclk, H = a.hit, ue = a.end != null ? now - a.end : -1, i, h, age, k, ca, sa, L0, L1, al, w, e;
  for (i = 0; i < H.length; i++) {
    h = H[i]; age = now - h.t; if (age < 0) continue; ca = cos(h.a); sa = sin(h.a); L0 = h.big ? 96 : 52; L1 = h.big ? 120 : 58; k = G.out(age / (h.big ? 0.09 : 0.06));
    al = ue >= 0 ? (ue < 0.12 ? 1 : 1 - u01((ue - 0.12) / 0.8)) : age < 0.1 ? 1 : 0.65; w = (h.big ? 3.6 : 2.5) * (ue >= 0 && ue < 0.12 ? 1.5 : age < 0.1 ? 1 : 0.6);
    if (!(al > 0)) continue;
    G.streak(g, h.x - ca * L0, h.y - sa * L0, h.x - ca * L0 + ca * (L0 + L1) * k, h.y - sa * L0 + sa * (L0 + L1) * k, w, PN.s, al);
    if (h.big && age < 0.4) { e = 1 - u01((age - 0.22) / 0.18); g.save(); g.globalAlpha *= e; G.blade(g, h.x - ca * (L0 * (1 - k) + 30), h.y - sa * (L0 * (1 - k) + 30), h.a, 58, 1.5, '#f0f4ff', { hilt: PN.d, guard: PN.b, glint: 0.9 }); g.restore(); }      // 마지막 찌르기의 긴 칼
    if (age < 0.16) { e = age / 0.16; G.flare(g, h.x + ca * L1 * k, h.y + sa * L1 * k, (h.big ? 22 : 9) * (1 - e) + 1, PN.w, 1 - e, h.a); G.hit(g, h.x, h.y, h.big ? 18 : 9, e, PN.s, i + 1); if (!V.lite) G.sparks(g, h.x, h.y, e, i * 3 + 2, PN.w, { n: h.big ? 9 : 4, r: h.big ? 34 : 16, up: 0.3, len: 6, w: 1 }); }
  }
  if (ue >= 0 && ue < 0.5) { e = ue / 0.5; G.ring(g, a.fx, a.fy + 8, 8 + 66 * G.out(e), PN.s, (1 - e) * (1 - e), { w: 3.4 * (1 - e) + 0.8 }); if (ue < 0.1) G.glow(g, a.fx, a.fy, 40, PN.w, (1 - ue / 0.1) * 0.7); G.flare(g, a.fx, a.fy, 70 * (1 - e) + 4, PN.w, (1 - e), 0.39); G.flare(g, a.fx, a.fy, 46 * (1 - e) + 3, PN.s, (1 - e) * 0.9, 1.18); if (!V.lite) G.lines(g, a.fx, a.fy, 16 + 30 * e, 44 + 50 * e, 12, 3, PN.w, (1 - e) * 0.8); }
  if (ue >= 0 && ue < 1.7) G.dust(g, a.fx, a.fy + 10, ue / 1.7, 6, 0.4 * (1 - ue / 1.7));
  if (ue >= 0.1 && !V.lite) G.embers(g, a.fx, a.fy + 12, 40, 40, (V.calmN ? 0 : time) * 1.2, 9, PN.s, 8, u01((ue - 0.1) * 5) * (1 - u01((ue - 0.9) / 0.9)));
} });
// 벗어 던진 갑옷 조각: 은빛 판이 포물선으로 날아 돌며 떨어지고, 닿은 자리에 먼지가 인다
X.kind('pn_plates', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, an, d, px, py, land, s, t = f * p.dur, q = u01(t / 0.55), a = 1 - u01((t - (p.dur - 0.4)) / 0.4); if (!G) return;
  if (t < 0.3) { G.ring(g, x, y + 6, 8 + 30 * G.out(t / 0.3), PN.s, 1 - t / 0.3, { w: 2 }); G.glow(g, x, y - 8, 22, PN.w, (1 - t / 0.3) * 0.6); }
  for (i = 0; i < 7; i++) {
    an = i / 7 * PI * 2 + 0.4; d = 20 + 16 * hs(i, 3); px = x + cos(an) * d * q; land = y + 8 + sin(an) * d * 0.5; py = y - 10 + (land - (y - 10)) * q - (14 + 10 * hs(i, 5)) * 4 * q * (1 - q); s = 3.4 + 2 * hs(i, 7);
    if (q >= 1 && i % 3 === 0) G.dust(g, px, land + 2, u01((t - 0.55) / 0.6), i, 0.32 * (1 - u01((t - 0.55) / 0.6)));
    g.save(); g.globalAlpha *= a; G.shadow(g, px, land - 3, s * 1.3, 0.25 * q); g.translate(px, py); g.rotate(q < 1 ? t * (9 + i) : i * 0.8);
    g.fillStyle = '#1c2230'; g.beginPath(); g.moveTo(-s - 1, -s * 0.7 - 1); g.lineTo(s + 1, -s * 0.5 - 1); g.lineTo(s * 0.8 + 1, s * 0.7 + 1); g.lineTo(-s * 0.7 - 1, s * 0.8 + 1); g.fill();
    g.fillStyle = PN.b; g.beginPath(); g.moveTo(-s, -s * 0.7); g.lineTo(s, -s * 0.5); g.lineTo(s * 0.8, s * 0.7); g.lineTo(-s * 0.7, s * 0.8); g.fill();
    g.fillStyle = PN.s; g.beginPath(); g.moveTo(-s, -s * 0.7); g.lineTo(s, -s * 0.5); g.lineTo(s * 0.6, 0); g.lineTo(-s * 0.8, 0); g.fill(); g.fillStyle = PN.w; g.fillRect(-s * 0.8, -s * 0.6, s * 1.4, 0.8);
    g.restore();
  }
} });
// 은빛 세검 (한 번 구워 둔다 · 칼끝이 원점, 자루가 위) 과 찌른 자국이 그린 장미
function pnFoil() {
  return bake('pn_foil', 50, 170, 25, 166, function (q) { var gr; q.fillStyle = '#1a2230'; q.beginPath(); q.moveTo(0, 2); q.lineTo(-4, -118); q.lineTo(4, -118); q.fill(); gr = q.createLinearGradient(-3, 0, 3, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#d0dcf0'); gr.addColorStop(1, '#7a8aa8'); q.fillStyle = gr; q.beginPath(); q.moveTo(0, 0); q.lineTo(-2.7, -117); q.lineTo(2.7, -117); q.fill(); q.fillStyle = '#1a2230'; q.beginPath(); q.arc(0, -117, 15, PI, 0); q.quadraticCurveTo(0, -108, -15, -117); q.fill(); gr = q.createLinearGradient(-13, -130, 13, -112); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#b8c6de'); gr.addColorStop(1, '#5a6a88'); q.fillStyle = gr; q.beginPath(); q.arc(0, -117.6, 13.4, PI, 0); q.quadraticCurveTo(0, -110, -13.4, -117.6); q.fill(); q.fillStyle = '#1a2230'; q.fillRect(-3.8, -158, 7.6, 28); q.fillStyle = '#d8b04a'; for (var i = 0; i < 6; i++) q.fillRect(-2.8, -134 - i * 4, 5.6, 2.4); q.strokeStyle = '#1a2230'; q.lineWidth = 3.6; q.beginPath(); q.moveTo(13, -120); q.quadraticCurveTo(19, -146, 2, -158); q.stroke(); q.strokeStyle = '#e8f0ff'; q.lineWidth = 1.8; q.stroke(); q.fillStyle = '#1a2230'; q.beginPath(); q.arc(0, -160, 5, 0, PI * 2); q.fill(); q.fillStyle = '#e8f0ff'; q.beginPath(); q.arc(-0.6, -160.6, 3.6, 0, PI * 2); q.fill(); });
}
function pnRose(R) {
  return bake('pn_rose' + R, R * 2.6, R * 1.7, R * 1.3, R * 0.85, function (q) { var m, i, j, a; q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.2); gr.addColorStop(0, '#0c1220e0'); gr.addColorStop(0.75, '#141c2cc0'); gr.addColorStop(1, '#141c2c00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.2, 0, PI * 2); q.fill(); for (m = 3; m >= 0; m--) { var n = [3, 5, 6, 8][m], r = R * [0.2, 0.44, 0.7, 0.98][m]; for (i = 0; i < n; i++) { q.save(); q.rotate(i / n * PI * 2 + m * 0.5); q.beginPath(); q.moveTo(r * 0.3, -r * 0.1); q.bezierCurveTo(r * 0.55, -r * 0.72, r * 1.08, -r * 0.5, r * 1.02, 0.02 * r); q.bezierCurveTo(r * 1.06, r * 0.46, r * 0.6, r * 0.62, r * 0.3, r * 0.1); q.closePath(); var g2 = q.createLinearGradient(r * 0.3, 0, r, 0); g2.addColorStop(0, '#2c3a56'); g2.addColorStop(0.7, ['#dce6f8', '#b8c8e4', '#98aacc', '#8094b8'][m]); g2.addColorStop(1, '#f4f9ff'); q.fillStyle = g2; q.fill(); q.strokeStyle = '#0e1626'; q.lineWidth = 2.4; q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 0.8; q.stroke(); q.restore(); } } });
}
X.kind('d3pn_rose', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), n = p.big ? 11 : 8, k = V.calmN ? 1 : G.back(u01((t - 0.15) / 0.5)), i, a, e, h, px, py; y += 6;
  if (!p.up) { if (k > 0) { G.soft(g, x, y, R * 1.6, '#0c1220', 0.45 * al, 0.62); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate((1 - Math.min(1, k)) * 1.6); g.scale(1, 1 / 0.62); put(g, pnRose(R), 0, 0, k, k, al); g.restore(); G.soft(g, x, y, R * 1.5, '#060a14', 0.62 * al * u01((t - 0.5) / 0.9), 0.62); if (!V.calmN) for (i = 0; i < 6; i++) { e = Math.pow(sin(PI * ((tm * 0.55 + hs(i, 3)) % 1)), 3); a = i * 1.05; G.flare(g, x + cos(a) * R * 0.66, y + sin(a) * R * 0.41, 3 + 11 * e, '#ffffff', e * al, 0.3); } } for (i = 0; i < n; i++) { a = (i + 0.5) / n * PI * 2; if (sin(a) > 0.02) continue; h = V.calmN ? 1 : u01((t - 0.1 - i * 0.035) / 0.16); foil(i, a, h); } return; }
  function foil(i, a, h) { if (h <= 0) return; e = Math.pow(1 - h, 1.6); px = x + cos(a) * R * 1.06; py = y + sin(a) * R * 0.66; var lx = cos(a) * 0.3; if (h < 1) G.streak(g, px + lx * 260 * e + lx * 190, py - 260 * e - 190, px + lx * 260 * e, py - 260 * e, 5, '#dce8ff', 0.9); g.save(); g.translate(px + lx * 260 * e, py - 260 * e + 5); g.rotate(lx + (h >= 1 ? 0.05 * sin(tm * 30) * Math.max(0, 1 - (t - 0.3) * 2) : 0)); g.beginPath(); g.rect(-60, -200, 120, h < 1 ? 206 : 196); g.clip(); put(g, K.w3.lit(pnFoil(), 0.3), 0, 0, 0.72, sin(a) > 0.02 ? 0.36 : 0.62, al); g.restore(); }      // 둘레에 차례로 꽂히는 은빛 세검 (앞쪽은 깊이 박혀 낮다)
  for (i = 0; i < n; i++) { a = (i + 0.5) / n * PI * 2; if (sin(a) <= 0.02) continue; foil(i, a, V.calmN ? 1 : u01((t - 0.1 - i * 0.035) / 0.16)); } if (V.calmN) return; for (i = 0; i < 18; i++) { e = (t - i * 0.022) / 0.3; if (e <= 0 || e >= 1) continue; a = hs(i, 4) * PI * 2; h = 60 + 130 * hs(i, 5); G.streak(g, x + cos(a) * 12, y - 12 + sin(a) * 9, x + cos(a) * h * Math.min(1, e * 4), y - 12 + sin(a) * h * 0.8 * Math.min(1, e * 4), 3.6 * (1 - e) + 0.3, i % 3 ? PN.s : '#ffffff', 1 - e); } e = u01((t - 0.2) / 0.55); if (e > 0 && e < 1) { G.ring(g, x, y, 14 + 108 * G.out(e), '#e8f0ff', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.62 }); G.glow(g, x, y - 10, 80, '#ffffff', 0.7 * (1 - e) * (1 - e)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('polnareff', big)], B = S.beats, n = B.length, Z = B[n - 1], C = [PN.d, PN.s, PN.w];
  K.reg('polnareff', big, { motion: big ? '갑옷을 벗어 던지고 잔상 넷과 찌르기' : '은빛 기사가 다섯 번 찌르고 잔상이 남기',
    cast: function (c) {
      con(c); var d = c.dx >= 0 ? 1 : -1, a = c.pnf = { hit: [], dir: d, sx: tx(c.ux) - d * 9, sy: tx(c.uy) - 2, fx: tx(c.cx), fy: tx(c.cy) - 7 };
      c.dim(Z + 2.5).sfx('sword').shake(0.06); K.G.buzz(c, [14, 30, 14]);
      c.fx('d3pn_scar', { x: c.cx, y: c.cy, track: a, dur: Z + 5.0 });
      c.fx('d3pn_after', { x: c.cx, y: c.cy, track: a, dur: Z + 2.8 });
      c.fx('jt_stand', { x: c.ux, y: c.uy, track: a, C: C, pc: PN.b, blade: 1, ga: 0.7, dur: Z + 1.9 });
      c.fx('pn_thrust', { x: c.ux, y: c.uy, track: a, dur: Z + 2.2 });
      if (big) c.fx('pn_plates', { x: c.ux, y: c.uy, dur: Z + 2.6 });
      c.at(Math.max(0.05, B[0] - 0.12), function () { a.sx = tx(c.cx) - d * 26; a.sy = tx(c.cy) - 2; });
    },
    cancel: function (c) { if (c.pnf) c.pnf.cancel = true; },
    beat: function (c, i, L) {
      var a = c.pnf || (c.pnf = { hit: [], dir: 1, sx: tx(c.ux), sy: tx(c.uy), cancel: true }), now = c.V.gclk, base = atan2(c.cy - c.uy, c.cx - c.ux), first = true, k;
      c.hits(function (x, y) { if (!first) return; first = false; var px = tx(x), py = tx(y) - 7; a.fx = px; a.fy = py;
        a.hit.push({ t: now, x: px + (L ? 0 : (hs(i, 3) - 0.5) * 6), y: py + (L ? 0 : (hs(i, 5) - 0.5) * 6), a: base + (L ? 0 : (i % 2 ? 1 : -1) * (0.25 + 0.2 * (i >> 1))), big: L });
        if (L && big) for (k = 1; k < 4; k++) a.hit.push({ t: now + k * 0.03, x: px, y: py, a: base + k * PI / 2 + 0.3, big: true });      // 잔상들도 네 쪽에서 함께
        if (L) c.burst(x, y, [PN.s, PN.w], c.lite ? 3 : 6, { spd: 70, up: 20, life: 0.4 }); }, 2);
      c.sfx(L ? 'slash' : 'hit').shake(L ? 0.3 : 0.08); K.G.buzz(c, L ? [50, 20, 100] : 16);
      if (L) { var ro = c.cx, rp = c.cy; c.fx('d3pn_rose', { x: ro, y: rp, track: a, R: big ? 66 : 56, big: big, d: 0.1, dur: 4.7 }); c.fx('d3pn_rose', { x: ro, y: rp, L: 1, up: 1, track: a, R: big ? 66 : 56, big: big, d: 0.1, dur: 4.7 }); a.end = now; c.boom('slash').stop(0.06).flash(PN.w, 0.06).light(c.cx, c.cy, 36, PN.s, 0.7, 0.4);
        [0.3, 0.65, 1.0, 1.35].forEach(function (d, q) { c.at(d, function (c2) { if (!a.cancel) { c2.sfx('hit').shake(0.06); K.G.buzz(c2, 12); } }); });      // 잔상들의 찌르기 소리 (그림만, 숫자는 없다)
        c.at(1.63, function (c2) { if (!a.cancel) { c2.sfx('slash').shake(0.16).light(c.cx, c.cy, 40, PN.w, 0.6, 0.4); K.G.buzz(c2, [30, 20, 60]); } }); }
    } });
});

// ── 죠스케 (8.9.34 다시 그림 · 붓은 K.G): 가장 다친 아군 발밑에 분홍 마름모 빛이 돌고, 땅의 금이 거꾸로 오므라든다. 그 옆에 작고 옅은 빛의 투사가 서서 발치에 분홍 주먹을 툭툭 꽂으면
//   흩어졌던 돌과 갑옷 조각이 분홍 자취를 끌며 돌아와 붙는다. 끝에 보석 꼴의 빛이 반짝 터지고 풀빛 가루가 오른다 (각성은 주먹 여덟 번, 둘레 아군 모두에게 마름모). 투사는 빛이라 아군을 가리지 않는다. 박자와 숫자는 그대로 ──
var JS = { d: '#5a1040', p: '#ff8ac8', l: '#ffd8ec', w: '#fff0f8', g: '#8af0c0', k: '#2a0a22' };
function jsDia(g, x, y, R, rot, col, a, w) {      // 바닥의 마름모 테 (세 겹). rot 으로 돈다
  if (!(a > 0)) return; var i, P = []; for (i = 0; i < 4; i++) P.push([x + cos(rot + i * PI / 2) * R, y + sin(rot + i * PI / 2) * R * 0.56]);
  g.save(); g.lineJoin = 'round'; [['#5a1040', w * 2.4, 0.55, 0], [col, w * 1.3, 0.95, 0], [col, w * 3, 0.3, 1], ['#ffffff', w * 0.4, 0.9, 1]].forEach(function (L) { g.globalCompositeOperation = L[3] ? 'lighter' : 'source-over'; g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = Math.min(1, a) * L[2]; g.beginPath(); for (i = 0; i < 4; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.closePath(); g.stroke(); }); g.restore();      // 어두운 밑줄 · 제 빛깔 · 번짐 · 흰 심
}
function jsGem(g, x, y, s, a) {      // 보석 꼴의 빛: 깎인 면마다 밝기가 다르다 (무늬나 글자는 없다)
  if (!(a > 0)) return; var F = [[[-10, -4], [-6, -9], [0, -9], [-3, -4]], [[0, -9], [6, -9], [10, -4], [3, -4]], [[-3, -4], [0, -9], [3, -4]], [[-10, -4], [-3, -4], [0, 10]], [[-3, -4], [3, -4], [0, 10]], [[3, -4], [10, -4], [0, 10]]], C = ['#ffd8ec', '#ffffff', '#fff0f8', '#ff8ac8', '#ffc0e0', '#ff6ab4'], i, j;
  K.G.glow(g, x, y, 16 * s, '#ff8ac8', 0.6 * Math.min(1, a));
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#5a1040'; g.globalAlpha = Math.min(1, a) * 0.9; g.beginPath(); g.moveTo(-11.4, -4.4); g.lineTo(-6.8, -10.4); g.lineTo(6.8, -10.4); g.lineTo(11.4, -4.4); g.lineTo(0, 12); g.closePath(); g.fill();
  for (i = 0; i < F.length; i++) { g.fillStyle = C[i]; g.globalAlpha = Math.min(1, a) * 0.95; g.beginPath(); for (j = 0; j < F[i].length; j++) g[j ? 'lineTo' : 'moveTo'](F[i][j][0], F[i][j][1]); g.closePath(); g.fill(); }
  g.strokeStyle = '#ffffff'; g.lineWidth = 0.5; g.globalAlpha = Math.min(1, a); g.beginPath(); g.moveTo(-10, -4); g.lineTo(-6, -9); g.lineTo(6, -9); g.lineTo(10, -4); g.lineTo(0, 10); g.closePath(); g.moveTo(-10, -4); g.lineTo(10, -4); g.stroke(); g.restore();
}
// 바닥: 가장 다친 아군 발밑의 어두운 자리와 도는 마름모 둘, 박자마다 거꾸로 오므라드는 금. 다른 아군 발밑에는 작은 마름모. 끝에 크게 퍼졌다 옅어진다
X.kind('js_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, now = V.gclk, al = u01(t * 8) * u01((p.dur - t) / 0.9), end = a.end != null, ue = end ? now - a.end : 0, rew = a.at != null ? u01((now - a.at) / 0.24) : 1, i, A = a.all || [], R = p.big ? 30 : 25, k;
  if (p.fx == null) { p.fx = a.tx; p.fy = a.ty; } p.fx += (a.tx - p.fx) * 0.35; p.fy += (a.ty - p.fy) * 0.35;
  g.save(); g.globalAlpha *= al;
  G.soft(g, p.fx, p.fy + 8, R * 1.7, JS.k, 0.6, 0.62); G.soft(g, p.fx, p.fy + 8, R * 1.0, JS.k, 0.4, 0.62); G.glow(g, p.fx, p.fy + 8, R * (0.8 + 0.3 * (1 - rew)), JS.p, 0.3 + 0.35 * (1 - rew), 0.6);
  if (!end && rew < 1) { g.save(); g.globalAlpha *= 1 - rew; G.crack(g, p.fx, p.fy + 4, R * 1.1 * (1 - G.out(rew)) + 2, 3 + (a.n || 0), 0.9, JS.l); g.restore(); }      // 갈라졌던 금이 가운데로 오므라든다
  jsDia(g, p.fx, p.fy + 8, R * (end ? 1 + 0.9 * G.out(ue / 0.5) : 1 - 0.12 * (1 - rew)), -tm * 0.9, JS.p, al * (end ? 1 - u01(ue / 0.9) : 0.9), 1.3 + 1.2 * (1 - rew));
  jsDia(g, p.fx, p.fy + 8, R * 0.62 * (end ? 1 + 1.4 * G.out(ue / 0.6) : 1), tm * 1.4 + 0.6, JS.l, al * (end ? 1 - u01(ue / 0.9) : 0.7), 0.9);
  for (i = 0; i < A.length; i++) { k = end ? 1 + 0.8 * G.out(ue / 0.5) : 1; jsDia(g, A[i][0], A[i][1] + 15, 11 * k, tm * (i % 2 ? 1.1 : -1.1) + i, i % 2 ? JS.l : JS.p, al * (end ? 1 - u01(ue / 0.9) : 0.6), 0.9); if (end && !V.lite) G.embers(g, A[i][0], A[i][1] + 18, 18, 30, tm * 1.3, i + 11, JS.g, 4, al * (1 - u01(ue / 1.6))); }
  if (end && !V.lite) G.embers(g, p.fx, p.fy + 14, R * 1.8, 40, tm * 1.3, 5, JS.g, 9, al * (1 - u01(ue / 1.6)));
  g.restore();
} });
// 빛으로 된 투사: 작고 옅게, 아군의 옆(쓰는 이 쪽)에 같은 높이로 서서 발치에 주먹을 꽂는다. 어두운 면 없이 빛으로만 그려(더하는 겹) 뒤의 아군과 체력 줄이 그대로 비친다
function d3jsLight(g, G, tm, a) {      // 오른쪽을 보는 투사의 윤곽: 풀리는 몸 · 어깨선 · 어깨와 머리의 빛 · 타오르는 머리칼 (얼굴은 없다)
  var gr, i, k;
  g.save(); g.globalCompositeOperation = 'lighter';
  gr = g.createLinearGradient(0, -24, 0, 10); gr.addColorStop(0, '#ff6ab8'); gr.addColorStop(0.55, '#ff8ac8a0'); gr.addColorStop(1, '#ff8ac800'); g.fillStyle = gr; g.globalAlpha = a * 0.5;
  g.beginPath(); g.moveTo(-12, -20); g.quadraticCurveTo(0, -25, 12, -20); g.quadraticCurveTo(9, -9, 5, -4); g.quadraticCurveTo(4 + sin(tm * 5) * 2, 4, sin(tm * 4) * 3, 10); g.quadraticCurveTo(-4 + sin(tm * 5) * 2, 3, -5, -4); g.quadraticCurveTo(-9, -9, -12, -20); g.fill();
  g.fillStyle = '#ff8ac8'; g.globalAlpha = a * 0.55; [[-12, -19, 4.6], [12, -19, 4.6], [1, -28, 4.6]].forEach(function (q) { g.beginPath(); g.arc(q[0], q[1], q[2], 0, PI * 2); g.fill(); });
  g.fillStyle = '#ffd8ec'; g.globalAlpha = a * 0.4; [[-13, -20.5, 2], [11, -20.5, 2], [0, -29.6, 2]].forEach(function (q) { g.beginPath(); g.arc(q[0], q[1], q[2], 0, PI * 2); g.fill(); });
  g.fillStyle = '#ff6ab8'; g.globalAlpha = a * 0.6; for (i = 0; i < 4; i++) { k = sin(tm * 7 + i * 1.7) * 1.3; g.beginPath(); g.moveTo(-3.6 + i * 2.2, -31); g.quadraticCurveTo(-5 + i * 2.8 + k, -34.5, -5.4 + i * 3.2 + k * 1.5, -37 - (i % 2 ? 2.4 : 0)); g.quadraticCurveTo(-1.6 + i * 2.8 + k, -33.5, -0.6 + i * 2.2, -30.4); g.fill(); }
  g.strokeStyle = '#fff0f8'; g.lineWidth = 1.1; g.lineCap = 'round'; g.globalAlpha = a * 0.8; g.beginPath(); g.moveTo(-12, -20); g.quadraticCurveTo(0, -25, 12, -20); g.moveTo(12, -20); g.quadraticCurveTo(9, -9, 5, -4); g.moveTo(-12, -20); g.quadraticCurveTo(-9, -9, -5, -4); g.stroke();
  g.restore();
}
X.kind('js_spirit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, now = V.gclk, al = G.env(f, 0.12 / p.dur, 0.5 / p.dur), s = (0.5 + 0.5 * G.back(t / 0.22)) * 0.74, d = a.dir, i, h, e, sx, sy, fx, fy, k, ax, ay;
  if (p.cx == null) { p.cx = x; p.cy = y; } p.cx += (a.tx - d * 15 - p.cx) * 0.35; p.cy += (a.ty + 11 - p.cy) * 0.35; sx = p.cx; sy = p.cy + sin(tm * 5) * 1.2;
  if (t < 0.35) G.ring(g, x, y + 6, 6 + 26 * G.out(t / 0.35), JS.p, 1 - t / 0.35, { w: 1.6 });
  G.glow(g, sx, sy - 12 * s, 17 * s, JS.p, 0.22 * al);
  g.save(); g.translate(sx, sy); g.scale(d * s, s); d3jsLight(g, G, tm, al); g.restore();
  ax = sx + d * 9 * s; ay = sy - 18 * s;
  for (i = 0; i < a.hit.length; i++) {      // 주먹들: 어깨에서 나가 아군의 발치에 꽂힌다. 맞은 자리에는 분홍 고리와 작은 반짝임 (흰 덩어리가 되지 않게 작게)
    h = a.hit[i]; e = now - h.t; if (e < -0.12 || e > 0.34) continue; k = e < 0 ? 1 + e / 0.12 : 1; fx = ax + (h.x - ax) * G.out(k); fy = ay + (h.y - ay) * G.out(k);
    G.streak(g, ax, ay, fx - d * 3, fy, 1.8, JS.p, al * (e < 0 ? 0.7 : 0.7 * (1 - e / 0.34)));
    d3Punch(g, G, JS.p, fx, fy, Math.atan2(h.y - ay, h.x - ax), h.big ? 15 : 12, al * (e < 0.16 ? 1 : 1 - (e - 0.16) / 0.18), JS.p);
    if (e >= 0) { G.ring(g, h.x, h.y + 2, 3 + 11 * G.out(e / 0.34), JS.l, (1 - e / 0.34), { w: 1.5 }); if (e < 0.14) G.flare(g, h.x, h.y, 5, JS.w, 1 - e / 0.14, i); }
  }
  if (!V.lite) G.embers(g, sx, sy + 2, 14, 26, tm * 1.5, 5, JS.l, 4, al * 0.7);
} });
// 되감기 (한 조각이 모두 그린다): 흩어졌던 돌과 갑옷 조각이 분홍 자취를 끌며 거꾸로 돌아와 몸에 붙고, 붙는 순간 반짝인다. 발밑에는 거꾸로 도는 가는 빛 줄 둘.
//   끝내기(big)에는 보석 꼴의 빛이 머리 위에 잠깐 떴다 풀린다. 다른 아군들에게는 작은 반짝임
var D3JSP = [[[-4.6, -2.8], [3.8, -4.2], [5, 1.2], [-1.6, 4.4]], [[-4.2, -3.6], [4.4, -2], [2.6, 4.2], [-4.8, 2.2]], [[-5, -1], [0.6, -4.6], [5, 0.4], [-0.8, 4.4]]],      // 조각의 꼴 셋
  D3JSC = [['#7a6a72', '#c8b6bc', '#f4e8ea'], ['#5a6a94', '#9cb0d8', '#e6eeff'], ['#8a4a74', '#ff9ad0', '#fff0f8']];      // 돌 · 갑옷 · 빛이 밴 조각: 어두운 면 · 제 빛깔 · 밝은 면
function d3jsShard(g, x, y, rot, sc, ki, a) {      // 조각 하나: 어두운 테 · 제 빛깔 · 밝게 깎인 면
  var P = D3JSP[ki % 3], C = D3JSC[ki % 3], j; if (!(a > 0)) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha *= Math.min(1, a); g.lineJoin = 'round';
  g.strokeStyle = JS.k; g.lineWidth = 1.7; g.fillStyle = C[0]; g.beginPath(); for (j = 0; j < 4; j++) g[j ? 'lineTo' : 'moveTo'](P[j][0], P[j][1]); g.closePath(); g.stroke(); g.fill();
  g.fillStyle = C[1]; g.beginPath(); g.moveTo(P[0][0] * 0.8, P[0][1] * 0.8); g.lineTo(P[1][0] * 0.82, P[1][1] * 0.82); g.lineTo(P[2][0] * 0.7, P[2][1] * 0.7); g.lineTo(P[3][0] * 0.5, P[3][1] * 0.5); g.closePath(); g.fill();
  g.fillStyle = C[2]; g.beginPath(); g.moveTo(P[0][0] * 0.74, P[0][1] * 0.74); g.lineTo(P[1][0] * 0.76, P[1][1] * 0.76); g.lineTo(0.4, -0.4); g.closePath(); g.fill();
  g.restore();
}
X.kind('js_mend', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, a = G.env(f, 0.06, 0.25), cy = y - 7, i, j, k, an, r, px, py, qx, qy, A = p.all || [], e = u01((t - 0.34) / Math.max(0.2, p.dur - 0.34)), tm = V.calmN ? 0 : time, R = p.big ? 40 : 32, n = V.lite || (p.awk && !p.big) ? 5 : 7, T = 0.3, d, at, kk;      // 각성은 박자가 촘촘해 한 번에 다섯 조각
  function at2(i, k) { var an = hs(i, p.sd) * PI * 2 + (1 - k) * (1.3 + 0.5 * hs(i, p.sd + 4)), r = (R * (0.7 + 0.45 * hs(i, p.sd + 2))) * (1 - G.out(k)) + 8; return [x + cos(an) * r, cy + 3 + sin(an) * r * 0.72]; }
  g.save(); g.globalAlpha *= a;
  if (t < 0.5) { k = 1 - t / 0.5; g.save(); g.lineCap = 'round'; for (i = 0; i < 2; i++) { an = -t * 9 + i * PI; [[JS.k, 3, 0.4], [JS.p, 1.6, 0.9], ['#ffffff', 0.5, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = a * k * L[2]; g.beginPath(); ell(g, x, cy + 16, 17, 8, 0, an, an + 1.5); g.stroke(); }); } g.restore(); }      // 발밑에서 거꾸로 도는 가는 빛 줄
  for (i = 0; i < n; i++) {
    d = i * 0.04; k = u01((t - d) / T); at = t - d - T; if (k <= 0) continue;
    if (k < 1) {
      px = at2(i, k); for (j = 3; j >= 1; j--) { kk = Math.max(0, k - j * 0.07); qx = at2(i, kk); kk = Math.max(0, k - (j - 1) * 0.07); qy = at2(i, kk); G.streak(g, qx[0], qx[1], qy[0], qy[1], 3.2 - j * 0.6, JS.p, 0.3 + 0.2 * (3 - j)); }      // 돌아오는 길의 분홍 자취
      kk = Math.max(0, k - 0.1); qx = at2(i, kk); G.streak(g, qx[0], qx[1], px[0], px[1], 0.8, JS.w, 0.8);
      d3jsShard(g, px[0], px[1], (1 - k) * (i % 2 ? 7 : -7) + i, (0.92 - 0.34 * k) * (p.big ? 1.12 : 1), i, u01(k * 6));
    } else if (at < 0.16) { px = at2(i, 1); d3jsShard(g, px[0], px[1], i, 0.58 * (1 - at / 0.16 * 0.5), i, 1 - at / 0.16); G.flare(g, px[0], px[1], 6.5 * sin(PI * u01(at / 0.16 + 0.15)), JS.w, 1 - at / 0.16, i); G.ring(g, px[0], px[1], 1.5 + 4 * (at / 0.16), JS.p, (1 - at / 0.16) * 0.8, { w: 0.9, sq: 1, core: false }); }      // 붙는 순간의 반짝임
  }
  if (e > 0) {
    if (p.big) { k = p.awk ? 1.2 : 1; jsGem(g, x, cy - 25 - 5 * e, k * G.back(e / 0.3), 1 - u01((e - 0.4) / 0.45)); G.flare(g, x, cy - 26 - 5 * e, 15 * k * sin(PI * Math.min(1, e * 1.5)), JS.w, (1 - e) * 0.8, 0.78); G.ring(g, x, cy + 15, 8 + (p.awk ? 54 : 40) * G.out(e), JS.p, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8 }); if (!V.lite) G.sparks(g, x, cy - 24, e, p.sd + 5, JS.l, { n: 10, r: 26, up: 0.5, len: 4, w: 1 }); }
    G.ring(g, x, cy + 15, 6 + (p.big ? 30 : 18) * G.out(e), JS.g, (1 - e) * 0.8, { w: 1.4 }); if (!V.lite) G.embers(g, x, cy + 12, 22, 30, tm * 1.5, p.sd + 3, JS.g, 5, sin(PI * e));
  }
  for (i = 0; i < A.length; i++) if (e > 0) { if (p.big) jsGem(g, A[i][0], A[i][1] - 22, 0.45 * G.back(e / 0.3), 1 - u01((e - 0.35) / 0.45)); else G.flare(g, A[i][0], A[i][1] + 12, 5 * sin(PI * Math.min(1, e * 1.3)), JS.l, 1 - e, i); }
  g.restore();
} });
// 깎은 보석 (옆모습 · 한 번 구워 둔다): 윗면과 허리와 뾰족한 아래, 면마다 다른 분홍. 조각 열둘이 거꾸로 날아와 이것이 된다
var JSF = null;
function jsFacets() { if (JSF) return JSF; var T = [[-24, -34], [-8, -34], [8, -34], [24, -34]], M = [[-46, -12], [-24, -10], [0, -9], [24, -10], [46, -12]], B = [0, 46], F = [], C = ['#ffffff', '#ffd6ec', '#ff9ed2', '#ff6ab8', '#d83a92', '#ffc0e2']; F.push([T[0], M[0], M[1]], [T[0], M[1], T[1]], [T[1], M[1], M[2]], [T[1], M[2], T[2]], [T[2], M[2], M[3]], [T[2], M[3], T[3]], [T[3], M[3], M[4]], [M[0], B, M[1]], [M[1], B, M[2]], [M[2], B, M[3]], [M[3], B, M[4]]); JSF = F.map(function (v, i) { return { v: v, c: C[[1, 2, 0, 5, 2, 1, 3, 3, 1, 2, 4][i]] }; }); return JSF; }
function jsTri(g, v, c) { g.beginPath(); g.moveTo(v[0][0], v[0][1]); g.lineTo(v[1][0], v[1][1]); g.lineTo(v[2][0], v[2][1]); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#fff6fb'; g.lineWidth = 1; g.stroke(); }
function jsMosaic(R) {      // 땅에 박힌 보석 무늬: 마름모와 하트가 둥글게 돌아가며 놓인다
  return bake('js_mos' + R, R * 2.5, R * 1.7, R * 1.25, R * 0.85, function (q) { var i, a, k; q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.15); gr.addColorStop(0, '#3a102850'); gr.addColorStop(0.6, '#3a102830'); gr.addColorStop(1, '#3a102800'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.15, 0, PI * 2); q.fill();
    function tile(x, y, rot, s, heart, c) { q.save(); q.translate(x, y); q.rotate(rot); function pth(m) { q.beginPath(); if (heart) { q.moveTo(0, s * 0.95 + m); q.bezierCurveTo(-s * 1.5 - m, -s * 0.1, -s * 0.8, -s * 1.2 - m, 0, -s * 0.42 - m * 0.6); q.bezierCurveTo(s * 0.8, -s * 1.2 - m, s * 1.5 + m, -s * 0.1, 0, s * 0.95 + m); } else { q.moveTo(0, -s * 1.25 - m); q.lineTo(s * 0.8 + m, 0); q.lineTo(0, s * 1.25 + m); q.lineTo(-s * 0.8 - m, 0); } q.closePath(); } q.fillStyle = '#5a1040'; pth(1.8); q.fill(); var g2 = q.createLinearGradient(-s, -s, s, s); g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.45, c); g2.addColorStop(1, '#a82a74'); q.fillStyle = g2; pth(0); q.fill(); q.strokeStyle = '#ffffff'; q.globalAlpha = 0.8; q.lineWidth = 0.9; if (!heart) { q.beginPath(); q.moveTo(-s * 0.8, 0); q.lineTo(s * 0.8, 0); q.moveTo(0, -s * 1.25); q.lineTo(-s * 0.3, 0); q.lineTo(0, s * 1.25); q.moveTo(0, -s * 1.25); q.lineTo(s * 0.3, 0); q.lineTo(0, s * 1.25); q.stroke(); } q.restore(); }
    for (i = 0; i < 17; i++) { a = i * 2.4 + hs(i, 31); var r = R * (0.26 + 0.9 * sqrt((i + 0.4) / 17)) * (0.85 + 0.3 * hs(i, 32)), s = 6 + 9 * hs(i, 33), px = cos(a) * r, py = sin(a) * r; q.fillStyle = 'rgba(40,18,26,.5)'; q.beginPath(); q.ellipse(px + 1, py + s * 0.5, s * 1.5, s * 1.15, 0, 0, PI * 2); q.fill(); q.fillStyle = 'rgba(146,112,84,.8)'; for (k = 0; k < 5; k++) { var b = hs(i, k + 34) * PI * 2; q.beginPath(); q.arc(px + cos(b) * s * 1.6, py + s * 0.4 + sin(b) * s * 1.3, 1.2 + 1.5 * hs(i, k + 44), 0, PI * 2); q.fill(); } tile(px, py, (hs(i, 38) - 0.5) * 2.4, s, i % 3 !== 1, ['#ff8ac8', '#ffb8de', '#e85aa8'][i % 3]); } });      // 하트와 보석이 튄 대로 흩어져 땅에 박혔다
}
X.kind('d3js_gem', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 1.0), i, e, a, F = jsFacets(), S, cy, o, v, fl; y += 7;
  if (!p.up) { e = V.calmN ? 1 : G.back(u01(t / 0.5)); G.soft(g, x, y, R * 1.6, '#2a0a22', 0.35 * al, 0.62); put(g, jsMosaic(R), x, y, e, e, al); G.glow(g, x, y, R * 1.15, JS.p, al * 0.3 * (1 - u01(t / 1.4)), 0.62); if (!V.lite) { for (i = 0; i < 8; i++) { a = i * 0.79; o = Math.pow(sin(PI * ((tm * 0.5 + hs(i, 6)) % 1)), 3); G.flare(g, x + cos(a) * R * 0.92, y + sin(a) * R * 0.57, 3 + 8 * o, '#ffffff', o * al, 0.4); } G.embers(g, x, y, R * 1.9, 76, tm * 0.8, 6, JS.l, 12, al); } return; }
  if (V.calmN) return; S = (p.big ? 1.1 : 0.9); cy = y - 84 - 5 * sin(t * 3); fl = 1 - u01((t - p.dur + 0.5) / 0.45); if (fl <= 0) return;      // 흩어진 조각들이 되감기듯 모여 커다란 보석이 된다
  if (t > 0.4) { o = u01((t - 0.4) / 0.3); for (i = 0; i < 12; i++) { a = i / 12 * PI * 2 + t * 0.5; G.streak(g, x + cos(a) * 40, cy + sin(a) * 40, x + cos(a) * (70 + 60 * o + (i % 2) * 34), cy + sin(a) * (70 + 60 * o + (i % 2) * 34), 4, i % 2 ? JS.l : JS.p, 0.55 * fl * o); } G.glow(g, x, cy, 90, JS.p, 0.55 * fl); }
  for (i = 0; i < F.length; i++) { v = F[i].v; e = 1 - Math.pow(1 - u01((t - 0.02 * i) / 0.42), 2); e = e * e; a = hs(i, 2) * PI * 2; o = (1 - e) * (90 + 60 * hs(i, 3)); g.save(); g.globalAlpha *= fl * u01(t * 8); g.translate(x + cos(a) * o, cy + sin(a) * o * 0.8 + 60 * (1 - e)); g.rotate((1 - e) * (hs(i, 5) - 0.5) * 9); g.scale(S, S); jsTri(g, v, F[i].c); g.restore(); }
  if (t > 0.44) { o = u01((t - 0.44) / 0.5); G.ring(g, x, cy, 30 + 130 * G.out(o), '#ffffff', (1 - o) * (1 - o), { w: 6 * (1 - o) + 1, sq: 1 }); G.ring(g, x, y, 20 + 110 * G.out(o), JS.p, (1 - o) * (1 - o), { w: 6 * (1 - o) + 1, sq: 0.62 }); G.glow(g, x, cy, 80, '#ffffff', 0.9 * (1 - o) * (1 - o)); var sx = ((t - 0.5) * 1.6) % 1; g.save(); g.translate(x, cy); g.scale(S, S); g.beginPath(); g.moveTo(-24, -34); g.lineTo(24, -34); g.lineTo(46, -12); g.lineTo(0, 46); g.lineTo(-46, -12); g.closePath(); g.clip(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.6 * fl; g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-90 + 190 * sx, -40); g.lineTo(-76 + 190 * sx, -40); g.lineTo(-106 + 190 * sx, 50); g.lineTo(-120 + 190 * sx, 50); g.fill(); g.restore(); G.flare(g, x - 22 * S, cy - 24 * S, 24 + 6 * sin(t * 12), '#ffffff', fl, t); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('josuke', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('josuke', big, { motion: big ? '주먹이 여덟 번 이어지며 둘레를 되감기' : '분홍 투사의 주먹으로 상처를 되감기',
    cast: function (c) {
      con(c); var d = c.dx >= 0 ? 1 : -1, a = c.js = { hit: [], dir: d, tx: tx(c.ux), ty: tx(c.uy) - 7, all: [], n: 0 };
      c.sfx('punch').castPose(JS.p); K.G.buzz(c, [14, 30, 14]);
      c.jsp = [c.fx('js_floor', { x: c.ux, y: c.uy, track: a, big: big, dur: Z + 1.9 }), c.fx('js_spirit', { x: c.ux, y: c.uy, track: a, dur: Z + 0.9 })];
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '도라라라!', s: d, c: [JS.d, '#fff0f8', JS.d], dur: 0.9 });
    },
    cancel: function (c) { if (c.js) c.js.cancel = true; (c.jsp || []).forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, L) {
      var a = c.js || (c.js = { hit: [], dir: 1, tx: tx(c.ux), ty: tx(c.uy) - 7, all: [], n: 0, cancel: true }), w = null, wr = 2, all = [], px, py;
      c.who(true, function (x, y, k, u) { var r = u.hp / u.mhp; all.push([tx(x), tx(y) - 7]); if (r < wr) { wr = r; w = [x, y]; } }, 10);
      if (!w) w = [c.ux, c.uy]; px = tx(w[0]); py = tx(w[1]) - 7;
      a.tx = px; a.ty = py; a.n = i; a.at = c.V.gclk; a.all = all.filter(function (q) { return Math.abs(q[0] - px) + Math.abs(q[1] - py) > 4; }); if (L) a.end = c.V.gclk + 0.3;
      if (a.hit.length > 20) a.hit.shift();
      a.hit.push({ t: c.V.gclk + 0.05, x: px - a.dir * (5 + 3 * hs(i, 3)), y: py + 15 + (hs(i, 7) - 0.5) * 5, big: L });      // 주먹은 아군의 몸이 아니라 발치 옆에 꽂힌다
      c.fx('js_mend', { x: w[0], y: w[1], track: a, sd: i * 7 + 1, big: L, awk: big, all: (L || (big ? i % 2 === 0 : !i)) ? a.all : null, dur: L ? 1.1 : 0.6 });
      c.sfx(i % 2 ? 'heal' : 'punch').shake(L ? 0.12 : 0.05); K.G.buzz(c, L ? [40, 20, 80] : 16);
      if (L && c.jsp) { c.jsp.push(c.fx('d3js_gem', { x: c.ux, y: c.uy, track: a, R: big ? 72 : 62, dur: 4.6 }), c.fx('d3js_gem', { x: c.ux, y: c.uy, L: 0, up: 1, track: a, big: big, dur: big ? 3.4 : 1.85 })); c.at(0.44, function (c2) { if (!a.cancel) c2.sfx('cle_bell'); }); }
      if (L) c.sfx('holy').light(w[0], w[1], 34, JS.p, 0.6, 0.5).flash(JS.l, 0.04);
    } });
});

// ── 라크 (다시 그림 · 붓은 K.G): 가장 센 놈 발밑에 사냥 표시가 조여 들고, 어깨 뒤로 크게 젖힌 창에 힘이 모인다. 던진 창은 줄을 꿰뚫고 날아가 그놈에게 박혀 떤다.
//   각성은 바위처럼 굵은 창을 던지고 뒤따라 달려가 뽑으며 벤다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var RK = { g: '#5ac85a', d: '#0a2a0a', l: '#e0ffd0', wd: '#6a4a2a', st: '#e8e8f0', rock: '#a8a8b0' };
// 창 한 자루 (끝이 오른쪽, 길이 L): 먹선 · 나무 자루와 밝은 결 · 세 겹 창날 · 풀빛 술
function rkSpear(g, L, big) {
  var hw = big ? 5 : 3.6, hl = big ? 15 : 11, c = big ? RK.rock : RK.st;
  g.fillStyle = '#1a120a'; g.fillRect(-L, -1.9, L, 3.8); g.fillStyle = RK.wd; g.fillRect(-L, -1.1, L, 2.2); g.fillStyle = '#a07a4a'; g.fillRect(-L, -1.1, L, 0.7);
  g.fillStyle = '#1a120a'; g.beginPath(); g.moveTo(-1.5, -hw - 1.2); g.lineTo(hl + 2, 0); g.lineTo(-1.5, hw + 1.2); g.fill();
  g.fillStyle = K.G.tone(c, -0.35); g.beginPath(); g.moveTo(0, -hw); g.lineTo(hl, 0); g.lineTo(0, hw); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(0, -hw); g.lineTo(hl, 0); g.lineTo(0, 0); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(1, -hw * 0.7); g.lineTo(hl * 0.8, -0.3); g.lineTo(1, -hw * 0.35); g.fill();
  g.fillStyle = RK.d; g.fillRect(-5, -2.8, 4, 5.6); g.fillStyle = RK.g; g.fillRect(-4.4, -2.2, 2.8, 4.4); g.beginPath(); g.moveTo(-4, 2); g.lineTo(-9, 7); g.lineTo(-2, 4); g.fill();
}
// 젖힌 창과 모이는 힘: 발밑에 금이 가고, 빛줄이 창끝으로 모인다
X.kind('rk_aim', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var a = f < 0.92 ? 1 : (1 - f) / 0.08, d = p.dir, back = G.out(f / 0.6), rot = d > 0 ? -0.3 - back * 0.35 : PI + 0.3 + back * 0.35, L = p.big ? 34 : 30, bx = x - d * 5 * back, by = y - 15, tipx = bx + cos(rot) * 14, tipy = by + sin(rot) * 14, sh = V.calmN ? 0 : sin(time * 50) * 0.8 * back;
  g.save(); g.globalAlpha *= a;
  G.crack(g, x, y + 2, 8 + 12 * back, 3, 0.7 * back); G.pool(g, x, y + 4, 18 + 8 * back, RK.g, 0.4 + 0.3 * back);
  if (!V.lite) G.lines(g, tipx, tipy, 8 + 26 * (1 - back), 16 + 40 * (1 - back), 10, 4, RK.l, 0.3 + 0.4 * back);
  g.save(); g.translate(bx + sh, by); g.rotate(rot); g.translate(14, 0); rkSpear(g, L, p.big); g.restore();
  G.glow(g, tipx, tipy, 5 + 8 * back, RK.g, 0.5 + 0.4 * back); if (f > 0.7) G.flare(g, tipx, tipy, 6 + 24 * (f - 0.7), RK.l, (f - 0.7) / 0.3, 0.3);
  g.restore();
} });
// 사냥 표시 (바닥): 가장 센 적 발밑에 조여 드는 고리와 네 눈금. 박힌 뒤에는 금이 가 풀빛으로 빛나다 식는다
X.kind('rk_mark', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w) { p.lx = w.x; p.ly = w.y; }
  var x = tx(p.lx), y = tx(p.ly) + 2, t = f * p.dur, fo = u01((p.dur - t) / 0.8), ue = a.end != null ? V.gclk - a.end : -1, k = 1 - G.io(u01(t / p.z)), hot = ue >= 0 ? 1 - u01(ue / 2.2) : 0, i, an, tm = V.calmN ? 0 : time;
  g.save(); g.globalAlpha *= u01(t * 8) * fo;
  G.soft(g, x, y, 26, '#040a04', ue >= 0 ? 0.75 : 0.5, 0.7);
  if (ue < 0.3) { G.ring(g, x, y, 11 + 22 * k, RK.g, 0.75, { w: 1.3, sq: 0.7 }); for (i = 0; i < 4; i++) { an = tm * 1.2 + i * PI / 2; G.streak(g, x + cos(an) * (18 + 24 * k), y + sin(an) * (18 + 24 * k) * 0.7, x + cos(an) * (10 + 22 * k), y + sin(an) * (10 + 22 * k) * 0.7, 1.4, RK.l, 0.85); } }
  if (ue >= 0) { G.soft(g, x, y, 40, '#040a04', 0.6, 0.7); G.crack(g, x, y - 4, p.big ? 46 : 40, 5, 0.9); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y - 4, p.big ? 46 : 40, 5, 0.95, RK.g); g.restore(); if (!V.lite) G.embers(g, x, y + 8, 40, 36, tm * 1.1, 5, RK.l, 6, hot); } }
  g.restore();
} });
// 창이 지나간 골 (바닥): 던진 자리에서 박힌 자리까지 땅이 길게 패이고, 양옆으로 흙이 밀려 오른다. 풀빛이 식은 뒤에도 골은 남는다
X.kind('d3rk_furrow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 0.8), q = G.out(t / 0.12), x0 = x, y0 = y + 6, x1 = tx(p.x1), y1 = tx(p.y1) + 6, ex = x0 + (x1 - x0) * q, ey = y0 + (y1 - y0) * q, hot = 1 - u01((t - 0.3) / 2.0), D = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, nx = -(y1 - y0) / D, ny = (x1 - x0) / D, i, k, px, py, n = Math.max(3, Math.round(D / 14)), s;
  g.save(); g.globalAlpha *= fo; g.lineCap = 'round';
  g.strokeStyle = '#04080a'; g.globalAlpha *= 0.4; g.lineWidth = p.big ? 17 : 14; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.globalAlpha /= 0.4;
  g.globalAlpha *= 0.85; g.lineWidth = p.big ? 8 : 6.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(ex, ey); g.stroke(); g.globalAlpha /= 0.85;
  for (i = 0; i < n; i++) { k = (i + 0.5) / n; if (k > q) break; for (s = -1; s <= 1; s += 2) { px = x0 + (x1 - x0) * (k + (hs(i, 9 + s) - 0.5) * 0.08) + nx * s * (5.5 + 3 * hs(i, 3 + s)); py = y0 + (y1 - y0) * (k + (hs(i, 9 + s) - 0.5) * 0.08) + ny * s * (5.5 + 3 * hs(i, 3 + s));
      g.fillStyle = '#1c1408'; g.beginPath(); ell(g, px, py, 2.6 + 1.4 * hs(i, 5 + s), 1.5 + 0.8 * hs(i, 7 + s), 0, 0, PI * 2); g.fill(); g.fillStyle = '#4a4028'; g.beginPath(); ell(g, px - 0.3, py - 0.5, 1.7 + hs(i, 5 + s), 0.8 + 0.5 * hs(i, 7 + s), 0, 0, PI * 2); g.fill(); } }      // 밀려 오른 흙
  if (hot > 0) { G.streak(g, x0, y0, ex, ey, p.big ? 3 : 2.4, RK.g, hot * 0.9); G.streak(g, x0, y0, ex, ey, 0.9, RK.l, hot); }
  if (t < 1.8 && !V.lite) for (i = 0; i < 3; i++) G.dust(g, x0 + (x1 - x0) * (0.2 + 0.3 * i), y0 + (y1 - y0) * (0.2 + 0.3 * i) + 4, u01((t - 0.04 * i) / 1.7), i + 3, 0.34 * (1 - u01(t / 1.8)));
  g.restore();
} });
// 날아가 박히는 창: 길게 남는 풀빛 줄, 꿰뚫린 자리마다 불티, 박힌 창은 부르르 떤다. 각성은 뒤따라 뽑으며 긋는 초승달
X.kind('rk_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, x1 = tx(p.x1), y1 = tx(p.y1) - 8, q = Math.pow(u01(t / 0.1), 1.4), y0 = y - 12, cx = x + (x1 - x) * q, cy = y0 + (y1 - y0) * q, an = atan2(y1 - y0, x1 - x), hit = t >= 0.1, h = hit ? t - 0.1 : 0, al = 1 - u01((t - (p.dur - 0.4)) / 0.4), sh = hit && !V.calmN ? sin(h * 70) * 0.09 * Math.max(0, 1 - h / 0.5) : 0, E = p.E || [], i, e, pull = p.pull != null && t >= p.pull ? u01((t - p.pull) / 0.12) : 0;
  G.streak(g, x, y0, cx, cy, (p.big ? 9 : 7) * (hit ? Math.max(0.2, 1 - h / 0.35) : 1), RK.g, hit ? Math.max(0, 1 - h / 0.45) : 1); G.streak(g, x, y0, cx, cy, 2.4 * (hit ? Math.max(0.2, 1 - h / 0.35) : 1), '#ffffff', hit ? Math.max(0, 1 - h / 0.3) : 1);
  if (!V.lite && !hit) for (i = -2; i <= 2; i++) if (i) G.streak(g, x - sin(an) * i * 7, y0 + cos(an) * i * 7, cx - sin(an) * i * 7 - cos(an) * 12 * Math.abs(i), cy + cos(an) * i * 7 - sin(an) * 12 * Math.abs(i), 1.1, RK.l, 0.6);
  if (pull < 1) { g.save(); g.globalAlpha *= al * (1 - pull); g.translate(cx - cos(an) * (p.big ? 6 : 4) - cos(an) * 14 * pull, cy - sin(an) * 4 - sin(an) * 14 * pull); g.rotate(an + sh + (hit ? 0.12 : 0)); g.scale(p.big ? 2 : 1.7, p.big ? 2 : 1.7); rkSpear(g, p.big ? 34 : 30, p.big); g.restore(); }
  for (i = 0; i < E.length; i++) { e = u01((t - 0.02 - 0.015 * i) / 0.3); if (e > 0 && e < 1) { G.hit(g, E[i][0], E[i][1], 10, e, RK.l, i + 1); if (!V.lite) G.sparks(g, E[i][0], E[i][1], e, i * 3 + 2, RK.l, { n: 5, r: 18, up: 0.3, len: 5, w: 1 }); } }
  if (hit && h < 0.55) { e = h / 0.55; G.hit(g, x1, y1, p.big ? 30 : 26, e, RK.g, 7); G.ring(g, x1, y1 + 10, 8 + (p.big ? 84 : 70) * G.out(e), RK.g, (1 - e) * (1 - e), { w: 5 * (1 - e) + 0.8 }); if (h < 0.1) G.glow(g, x1, y1, 50, '#ffffff', (1 - h / 0.1) * 0.7); if (!V.lite) { G.lines(g, x1, y1, 16 + 30 * e, 46 + 56 * e, 14, 5, RK.l, (1 - e) * 0.85); G.sparks(g, x1, y1, e, 11, RK.l, { n: 14, r: 60, up: 0.5, len: 8 }); G.debris(g, x1, y1 + 8, u01(h / 0.8), 13, '#4a5a3a', { n: 10, r: 50, h: 26, s: 3 }); } }
  if (hit && h < 1.8) G.dust(g, x1, y1 + 14, h / 1.8, 6, 0.55 * (1 - h / 1.8), 1);
  if (p.pull != null && t >= p.pull && t < p.pull + 0.5) { e = (t - p.pull) / 0.5; G.slash(g, x1, y1, an + PI, 24, e, RK.l, { arc: 2.6, w: 0.34, dir: 1, stay: 0.5 }); G.ring(g, x1, y1 + 10, 8 + 40 * G.out(e), RK.l, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.6 }); if (e < 0.2) G.glow(g, x1, y1, 30, '#ffffff', (1 - e / 0.2) * 0.6); }
} });
// 초록 빛으로 된 악어의 큰 턱 (한 번 구워 둔다 · 오른쪽을 본다 · 이 줄이 원점): up 은 위턱과 눈, 아래턱은 따로. 맞물리며 물어뜯는다
function rkJaw(up) {
  return bake('rk_jaw' + up, 196, 96, 98, up ? 78 : 18, function (q) { var i, gr, ink = '#06200c'; function sk(m) { q.beginPath(); if (up) { q.moveTo(-92 - m, 2 + m); q.quadraticCurveTo(-96 - m, -34, -74, -44 - m); q.quadraticCurveTo(-62, -66 - m, -44, -52 - m); q.quadraticCurveTo(-30, -46 - m, -18, -36 - m); q.lineTo(-8, -40 - m); q.lineTo(2, -32 - m); q.lineTo(14, -35 - m); q.lineTo(24, -27 - m); q.lineTo(38, -29 - m); q.lineTo(50, -22 - m); q.quadraticCurveTo(66, -38 - m, 82, -24 - m); q.quadraticCurveTo(96 + m, -12, 91 + m, 2 + m); q.quadraticCurveTo(60, -4 + m, 30, 1 + m); q.quadraticCurveTo(-20, 7 + m, -92 - m, 2 + m); } else { q.moveTo(-92 - m, -2 - m); q.quadraticCurveTo(-20, 3 - m, 30, 1 - m); q.quadraticCurveTo(62, -3 - m, 88 + m, 1 - m); q.quadraticCurveTo(90 + m, 15, 70, 21 + m); q.quadraticCurveTo(10, 30 + m, -50, 34 + m); q.quadraticCurveTo(-88 - m, 32 + m, -92 - m, -2 - m); } q.closePath(); }
    function teeth() { for (i = 0; i < 12; i++) { var X0 = -62 + i * 12.6 + (up ? 0 : 6), L = (i % 3 === 1 ? 19 : 12) * (up ? 1 : -0.9), yb = up ? 0 : 0, w = 4.6; q.fillStyle = ink; q.beginPath(); q.moveTo(X0 - w - 1.2, yb); q.lineTo(X0 + 1, yb + L * 1.14); q.lineTo(X0 + w + 1.2, yb); q.fill(); gr = q.createLinearGradient(X0 - w, 0, X0 + w, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#c8dcb0'); q.fillStyle = gr; q.beginPath(); q.moveTo(X0 - w, yb); q.lineTo(X0 + 1, yb + L); q.lineTo(X0 + w, yb); q.fill(); } }
    q.shadowColor = '#7aff7a'; q.shadowBlur = 15; q.fillStyle = ink; sk(1.6); q.fill(); q.fill(); q.shadowBlur = 0; teeth(); gr = q.createLinearGradient(0, up ? -50 : 0, 0, up ? 4 : 32); gr.addColorStop(0, up ? '#a8f08a' : '#4aa84a'); gr.addColorStop(0.45, up ? '#4ab04a' : '#c8e8a0'); gr.addColorStop(1, up ? '#1a6a2a' : '#6a9a5a'); q.fillStyle = gr; sk(0); q.fill(); q.save(); sk(0); q.clip(); for (i = 0; i < 40; i++) { var px = -88 + (i % 10) * 18 + (Math.floor(i / 10) % 2) * 9, py = (up ? -44 : 8) + Math.floor(i / 10) * (up ? 11 : 8); q.strokeStyle = '#0c4018'; q.globalAlpha = 0.5; q.lineWidth = 1.3; q.beginPath(); q.arc(px, py, 6, 0.2, PI - 0.2); q.stroke(); } q.restore(); q.globalAlpha = 1; if (!up) return;
    q.fillStyle = ink; q.beginPath(); q.ellipse(-55, -46, 12, 9.4, -0.1, 0, PI * 2); q.fill(); q.shadowColor = '#fff05a'; q.shadowBlur = 9; q.fillStyle = '#ffe83a'; q.beginPath(); q.ellipse(-54, -46, 9, 6.8, -0.1, 0, PI * 2); q.fill(); q.fill(); q.shadowBlur = 0; q.fillStyle = ink; q.beginPath(); q.ellipse(-53, -46, 1.9, 6.4, 0, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(-72, -55); q.lineTo(-40, -48); q.lineTo(-44, -56); q.lineTo(-58, -63); q.fill(); q.fillStyle = ink; q.beginPath(); q.ellipse(78, -23, 4.6, 2.6, -0.3, 0, PI * 2); q.fill(); });
}
function rkBite(R) {      // 물린 자리: 위아래 이빨 자국이 둥글게 마주 보고 깊이 박힌 땅
  return bake('rk_bite' + R, R * 2.8, R * 2, R * 1.4, R * 0.95, function (q) { var i, s, a; q.scale(1, 0.66); for (var ps = 0; ps < 4; ps++) for (s = -1; s <= 1; s += 2) for (i = 0; i < 8; i++) { a = s * (0.34 + i / 7 * 2.46); var r = R * (1 + 0.05 * (i % 2)), L = (i % 3 === 1 ? 11 : 7) * [1.5, 1.2, 1.08, 0.85][ps], w = (i % 3 === 1 ? 9 : 7) * [1.6, 1.3, 1.12, 0.78][ps]; q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(a + PI); q.fillStyle = ['#140e0870', '#7a5a38', '#c8a26a', '#0c0704'][ps]; q.beginPath(); q.moveTo(-6, -w); q.quadraticCurveTo(-13, 0, -6, w); q.quadraticCurveTo(L * 0.5, w * 0.7, L, 0); q.quadraticCurveTo(L * 0.5, -w * 0.7, -6, -w); q.fill(); q.restore(); } for (i = 0; i < 30; i++) { a = hs(i, 1) * PI * 2; r = R * (1.18 + 0.16 * hs(i, 2)); var z = 1.5 + 3.6 * hs(i, 3) * hs(i, 4); q.fillStyle = '#22160c'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r + 1, z * 1.3, z * 1.2, 0, 0, PI * 2); q.fill(); q.fillStyle = '#a07a4a'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r, z, z * 0.8, 0, 0, PI * 2); q.fill(); } });
}
X.kind('d3rk_bite', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.34, u = t - HIT, s = p.s, sc = p.big ? 0.84 : 0.74, e, o, i, a; y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, R * 1.7, '#0c1006', 0.6 * al, 0.64); put(g, rkBite(R), x, y, 1, 1, al); e = 1 - u01((u - 0.5) / 2.4); G.glow(g, x, y, R * 1.3, RK.g, al * (0.14 + 0.5 * e), 0.64); for (i = 0; i < 10; i++) { a = (i % 2 ? 1 : -1) * (0.5 + Math.floor(i / 2) * 0.55); G.glow(g, x + cos(a) * R * 0.95, y + sin(a) * R * 0.63, 9, '#a8ff8a', al * (0.25 + 0.75 * e) * (0.8 + 0.2 * sin(tm * 6 + i)), 0.7); } if (!V.lite) G.embers(g, x, y, R * 2, 80, tm, 5, '#a8ff8a', 11, al); return; }
  if (V.calmN) return; o = u < 0 ? (t < HIT * 0.55 ? G.back(t / (HIT * 0.55)) : 1 - Math.pow(u01((t - HIT * 0.55) / (HIT * 0.45)), 3)) : 0.04 * Math.abs(sin(u * 40)) * (1 - u01(u / 0.3)); a = u01(t / 0.1) * (1 - u01((u - 0.5) / 0.35)); if (a <= 0) return; var cy = y - 16 - 22 * u01((u - 0.45) / 0.4);      // 턱이 쩍 벌어졌다가 세게 다물린다
  G.glow(g, x, cy, 120, RK.g, 0.4 * a); g.save(); g.translate(x, cy); g.scale(s * sc, sc); g.save(); g.translate(0, 6 + 34 * o); g.rotate(0.24 * o); put(g, rkJaw(0), 0, 0, 1, 1, a * 0.95); g.restore(); g.save(); g.translate(0, -4 - 62 * o); g.rotate(-0.36 * o); put(g, rkJaw(1), 0, 0, 1, 1, a * 0.95); g.restore(); g.restore();
  if (u > 0) { e = u01(u / 0.5); G.ring(g, x, y, 14 + 112 * G.out(e), '#a8ff8a', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.64 }); if (u < 0.12) G.glow(g, x, y - 12, 92, '#ffffff', (1 - u / 0.12) * 0.75); for (i = -1; i <= 1; i += 2) G.streak(g, x + i * 30, cy, x + i * (60 + 120 * G.out(e)), cy, 8 * (1 - e) + 0.4, '#e0ffd0', 1 - e); if (!V.lite) { G.debris(g, x, y, u01(u / 1.0), 5, '#a07a4a', { n: 13, r: R * 1.4, h: 78, s: 4.4, dark: '#22160c' }); G.sparks(g, x, cy, e, 9, '#e0ffd0', { n: 16, r: 110, up: 0.3, len: 10 }); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('rak', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('rak', big, { motion: big ? '바위 같은 창을 던지고 뒤따라 뽑아 찌르기' : '창을 크게 젖혔다가 가장 센 적을 노려 던지기',
    cast: function (c) {
      con(c); var a = c.rk = {}, top = null, hp = -1;
      c.who(false, function (x, y, k, u) { if (u && u.hp > hp) { hp = u.hp; top = [x, y, u.id]; } }, 8);
      c.dim(Z + (big ? -0.3 : 0.7)).sfx('charge'); K.G.buzz(c, [10, 50, 10, 50, 10, 50, 10]);
      if (top) c.fx('rk_mark', { x: top[0], y: top[1], tid: top[2], lx: top[0], ly: top[1], z: B[0], big: big, track: a, dur: Z + 2.9 });
      c.fx('rk_aim', { x: c.ux, y: c.uy, dir: c.dx >= 0 ? 1 : -1, big: big, track: a, dur: B[0] }); if (!c.calm) c.pose('back', B[0] - 0.05, 2);
    },
    cancel: function (c) { if (c.rk) c.rk.cancel = true; },
    beat: function (c, i, L) {
      var a = c.rk || (c.rk = {}), E = [], far, top = null, hp = -1;
      if (!i) { far = [c.ux + c.dx * 6, c.uy + c.dy * 6]; c.hits(function (x, y, k, u) { E.push([tx(x), tx(y) - 8]); if (u && u.hp > hp) { hp = u.hp; top = [x, y]; } }, 8);
        a.top = top || far; c.fx('rk_spear', { x: c.ux, y: c.uy, x1: a.top[0], y1: a.top[1], big: big, E: E, pull: big ? B[1] - B[0] + 0.1 : null, track: a, d: -0.1, dur: big ? B[1] - B[0] + 0.8 : 2.8 }); c.fx('d3rk_furrow', { x: c.ux, y: c.uy, x1: a.top[0], y1: a.top[1], big: big, track: a, d: -0.1, dur: Z - B[0] + 3.0 }); if (!big) a.end = c.V.gclk; }
      else a.end = c.V.gclk;
      c.hits(function (x, y) { c.burst(x, y, [RK.g, RK.l, RK.wd], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.4 }); }, 6);
      c.boom(i ? 'slash' : 'slam').shake(L ? 0.36 : 0.26).stop(L ? 0.08 : 0.05).light(a.top ? a.top[0] : c.cx, a.top ? a.top[1] : c.cy, 40, RK.g, 0.7, 0.4); K.G.buzz(c, L ? [80, 40, 150] : [50, 20, 80]); if (L) { c.flash(RK.l, 0.06); var bt = a.top || [c.cx, c.cy]; if (big) c.fx('w3_prop', { x: bt[0], y: bt[1], track: a, key: 'p3_rspear', way: 'fall', z: 0.84, dy: 0, flip: c.dx < -0.05, gy: 56, gl: '#6ad86a', gr: 104, hot: 0.06, d: 0.62, dur: 3.9 }); c.fx('d3rk_bite', { x: bt[0], y: bt[1], track: a, R: big ? 54 : 48, dur: big ? 2.4 : 4.6 }); c.fx('d3rk_bite', { x: bt[0], y: bt[1], L: 0, up: 1, track: a, s: c.dx < -0.05 ? -1 : 1, big: big, R: big ? 54 : 48, dur: 1.3 }); c.at(0.34, function (c2) { if (a.cancel) return; c2.boom('slam').shake(0.4).stop(0.07); K.G.buzz(c2, [90, 40, 150]); }); }
    } });
});

// ── 밤 (다시 그림 · 붓은 K.G): 땅에 검푸른 소용돌이가 열려 별가루와 함께 적을 빨아들이고, 하늘에서 가늘고 눈부신 바늘이 한가운데를 꿰뚫는다.
//   각성은 소용돌이 둘레에 푸른 꽃잎이 피고 바늘 다섯이 비스듬히 잇달아 꽂힌 뒤 꽃잎이 흩날린다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var BM = { k: '#04041a', d: '#1c1c70', b: '#3a3aa8', l: '#6aa0ff', p: '#cfe0ff', w: '#ffffff' };
X.kind('bm_vortex', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, ue = a.end != null ? V.gclk - a.end : -1, grow = G.out(t / 0.3), shut = ue >= 0 ? G.out(ue / 0.25) : 0, R = p.r * grow * (1 - 0.75 * shut), fo = u01((p.dur - t) / 0.8), hot = ue >= 0 ? 1 - u01(ue / 1.6) : 0, cy = y + 4, i, k, q, rr, b, gr, A, pass, n = V.lite ? 3 : 5;
  g.save(); g.globalAlpha *= fo;
  G.soft(g, x, cy, p.r * 1.25, BM.k, ue >= 0 ? 0.7 : 0.55 * grow, 0.62);
  if (R > 3) {
    g.save(); g.translate(x, cy); g.scale(1, 0.55); gr = g.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, '#000008'); gr.addColorStop(0.5, '#04041af0'); gr.addColorStop(0.82, '#1c1c70b0'); gr.addColorStop(1, '#1c1c7000'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill();
    g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';
    for (pass = 0; pass < 3; pass++) { g.strokeStyle = pass === 2 ? BM.p : pass ? BM.l : BM.b; g.lineWidth = pass === 0 ? 5 : pass === 1 ? 2 : 0.7; g.globalAlpha = A * (pass === 0 ? 0.35 : 0.85); g.beginPath();
      for (i = 0; i < n; i++) { b = -tm * 3.4 + i / n * PI * 2; for (k = 0; k <= 12; k++) { q = k / 12; rr = R * (1 - q * 0.94); g[k ? 'lineTo' : 'moveTo'](cos(b + q * 3.4) * rr, sin(b + q * 3.4) * rr); } } g.stroke(); }
    g.restore();
    G.ring(g, x, cy, R, p.big ? BM.l : BM.b, 0.7, { w: 1.4, sq: 0.55 });
    if (!V.lite) for (i = 0; i < 12; i++) { q = (tm * 0.9 + hs(i, 3)) % 1; b = hs(i, 5) * PI * 2 - q * 3; rr = R * 1.15 * (1 - q); G.glow(g, x + cos(b) * rr, cy + sin(b) * rr * 0.55, 1.6 + 1.4 * hs(i, 7), i % 3 ? BM.p : BM.w, sin(PI * q)); }      // 빨려 드는 별가루
    if (p.big && ue < 0) for (i = 0; i < 8; i++) {      // 푸른 꽃잎: 둘레에서 바깥으로 피어난다
      b = i / 8 * PI * 2 + tm * 0.5; k = G.back(u01(t / 0.45 - i * 0.04)); g.save(); g.translate(x + cos(b) * R * 0.92, cy + sin(b) * R * 0.92 * 0.55); g.rotate(Math.atan2(sin(b) * 0.55, cos(b))); g.scale(k, k);
      g.fillStyle = BM.d; g.beginPath(); g.ellipse(7, 0, 9.4, 4.4, 0, 0, PI * 2); g.fill(); g.fillStyle = BM.l; g.beginPath(); g.ellipse(7, 0, 8, 3.2, 0, 0, PI * 2); g.fill(); g.fillStyle = BM.p; g.beginPath(); g.ellipse(8, -0.8, 5, 1.3, 0, 0, PI * 2); g.fill(); g.restore(); }
  }
  if (ue >= 0) { G.crack(g, x, cy - 4, p.r * 0.8, 5, 0.8); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, cy - 4, p.r * 0.8, 5, 0.9, BM.l); g.restore(); if (!V.lite) G.embers(g, x, cy + 6, p.r * 1.6, 40, tm * 1.1, 9, BM.p, 9, hot); } }
  g.restore();
} });
// 바늘들 (한 조각이 모두 그린다): 하늘에서 내려꽂히는 가늘고 눈부신 빛. 꽂히면 납작한 고리와 불티. 각성은 끝에 꽃잎이 흩날린다
X.kind('bm_needle', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var now = V.gclk, N = a.nd, i, q, age, k, top, tx0, ty0, e, al, ue = a.end != null ? now - a.end : -1, cy = y - 2;
  for (i = 0; i < N.length; i++) {
    q = N[i]; age = now - q.t; if (age < 0 || age > 0.8) continue; top = Math.max(110, cy - V.cam.y + 30); tx0 = x + q.o - sin(q.r) * top; ty0 = cy - cos(q.r) * top; k = Math.pow(u01(age / 0.07), 2); al = age < 0.3 ? 1 : 1 - u01((age - 0.3) / 0.5);
    G.beam(g, tx0, ty0, tx0 + (x + q.o * 0.2 - tx0) * k, ty0 + (cy - ty0) * k, (q.big ? 1.5 : 1) * (0.5 + 0.5 * al), BM.p, al, V.calmN ? 0 : time);
    if (k >= 1) { e = u01((age - 0.07) / 0.5); G.hit(g, x + q.o * 0.2, cy, q.big ? 30 : 16, e, BM.l, i + 2); G.ring(g, x + q.o * 0.2, cy + 6, 8 + (q.big ? 64 : 34) * G.out(e), BM.p, (1 - e) * (1 - e), { w: (q.big ? 5 : 3) * (1 - e) + 0.8 }); if (!V.lite) G.sparks(g, x + q.o * 0.2, cy, e, i * 3 + 1, BM.w, { n: q.big ? 14 : 7, r: q.big ? 56 : 30, up: 0.7, len: 7 }); if (q.big && age < 0.2) G.glow(g, x, cy, 50, BM.w, (1 - age / 0.2) * 0.7); }
  }
  if (p.big && ue >= 0 && ue < 2 && !V.lite) G.drift(g, x, y + 10, p.r * 2.4, 70, V.calmN ? 0 : time, 5, [BM.l, BM.p, BM.b], 12, u01(ue * 4) * (1 - u01((ue - 1) / 1)), { s: 3, fall: 0.3, sway: 8 });
} });
// 땅에 남는 신수의 소용돌이 (한 번 구워 둔다): 짙은 밤빛 물 위에 팔 넷이 감기고 별 같은 빛가루가 흩어져 있다
function bmSwirl(R) {
  return bake('bm_swirl' + R, R * 2.6, R * 1.7, R * 1.3, R * 0.85, function (q) { var i, m, a, r; q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.15); gr.addColorStop(0, '#02020af8'); gr.addColorStop(0.5, '#0a0c34f0'); gr.addColorStop(0.82, '#141c5cd0'); gr.addColorStop(1, '#141c5c00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.15, 0, PI * 2); q.fill(); q.globalCompositeOperation = 'lighter';
    for (m = 0; m < 4; m++) for (i = 0; i < 130; i++) { var u = i / 130; a = m * PI / 2 + u * 4.6 + (hs(i, m) - 0.5) * 0.34 * (1 - u * 0.4); r = R * (0.08 + 0.98 * u) + (hs(i, m + 5) - 0.5) * 7; q.fillStyle = ['#4a6aff', '#7a5aff', '#8ac0ff', '#ffffff'][Math.floor(hs(i, m + 9) * 3.9)]; q.globalAlpha = (0.25 + 0.6 * hs(i, m + 2)) * (1 - u * 0.55); q.beginPath(); q.arc(cos(a) * r, sin(a) * r, (0.7 + 3.6 * Math.pow(hs(i, m + 3), 3)) * (1.2 - u * 0.5), 0, PI * 2); q.fill(); }
    for (m = 0; m < 4; m++) { q.strokeStyle = '#6a8aff'; for (i = 1; i < 44; i++) { u = i / 44; var u0 = (i - 1) / 44; q.globalAlpha = 0.5 * (1 - u); q.lineWidth = 7 * (1 - u) + 1; q.beginPath(); q.moveTo(cos(m * PI / 2 + u0 * 4.6) * R * (0.08 + 0.98 * u0), sin(m * PI / 2 + u0 * 4.6) * R * (0.08 + 0.98 * u0)); q.lineTo(cos(m * PI / 2 + u * 4.6) * R * (0.08 + 0.98 * u), sin(m * PI / 2 + u * 4.6) * R * (0.08 + 0.98 * u)); q.stroke(); } } });
}
X.kind('d3bm_hole', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 1.0), k = V.calmN ? 1 : G.out(u01(t / 0.35)), i, a, q, r, h, w; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.5, '#04040e', 0.55 * al, 0.62); var up = V.calmN ? 0 : t - 1.35; for (i = 2; i >= 0; i--) { q = G.io(u01((up - i * 0.22) / 1.9)); if (i && up <= 0) continue; w = al * (i ? 0.55 : 1) * (1 - q * q); if (w <= 0) continue; g.save(); g.translate(x + 7 * sin(q * 9 + i), y - 135 * q * q - (i ? 0 : 20 * q)); g.scale(1 - 0.72 * q, 0.62 * (1 - 0.55 * q)); g.rotate(-tm * 0.5 - q * (7 + i)); g.scale(1, 1 / 0.62); put(g, bmSwirl(R), 0, 0, k, k, w, i ? 1 : 0); g.restore(); }      // 은하가 땅에서 떨어져 회오리처럼 말려 올라가며 사라진다
    if (up > 0) for (i = 0; i < (V.lite ? 10 : 26); i++) { q = (up * 0.5 + hs(i, 11)) % 1; a = i * 0.9 + q * 9; r = R * 0.95 * (1 - q * 0.8); G.glow(g, x + cos(a) * r, y - 150 * q + sin(a) * r * 0.4, 3.4 - 1.6 * q, i % 3 ? '#8ac0ff' : '#ffffff', al * sin(PI * q) * u01(up * 2)); } al *= 1 - u01((up - 0.4) / 1.2); G.glow(g, x, y, 30, BM.w, 0.6 * al * (0.8 + 0.2 * sin(tm * 5)), 0.62); if (!V.lite) for (i = 0; i < 12; i++) { q = (tm * 0.3 + hs(i, 2)) % 1; a = i * 2.1 + tm * 1.2 + q * 2; r = R * (1 - q); G.glow(g, x + cos(a) * r, y + sin(a) * r * 0.62 - 5, 2.6, i % 3 ? '#8ac0ff' : '#ffffff', sin(PI * q) * al); } return; }
  if (V.calmN) return;      // 검은 신수의 구슬: 둘레의 빛을 빨아들이며 부풀었다가 한 점으로 꺼지고, 흰 푸른 빛이 사방으로 터진다
  function rim(g, r) { G.ring(g, 0, 0, r * 1.5, '#8ab0ff', 0.95, { w: 5, sq: 0.24 }); G.ring(g, 0, 0, r * 1.84, '#7a5aff', 0.7, { w: 2.4, sq: 0.24 }); G.ring(g, 0, 0, r * 1.26, '#dce8ff', 0.5, { w: 1.4, sq: 0.24 }); }
  h = t < 0.55 ? G.back(u01(t / 0.3)) : 1 - Math.pow(u01((t - 0.55) / 0.14), 2); r = (p.big ? 46 : 38) * h; var cy = y - (p.big ? 88 : 80); if (r > 1) { G.glow(g, x, cy, r * 2.6, '#4a5aff', 0.7); for (i = 0; i < 14; i++) { q = (t * 2.2 + hs(i, 4)) % 1; a = i / 14 * PI * 2 + 1.6 * q; w = r + 110 * (1 - q); G.streak(g, x + cos(a) * (w + 20), cy + sin(a) * (w + 20) * 0.8, x + cos(a + 0.12) * w, cy + sin(a + 0.12) * w * 0.8, 1.9, i % 3 ? '#8ac0ff' : '#ffffff', sin(PI * q)); }
    g.save(); g.translate(x, cy); g.rotate(-0.32); g.beginPath(); g.rect(-r * 3, -r * 2, r * 6, r * 2); g.clip(); rim(g, r); g.restore(); g.save(); var gr = g.createRadialGradient(x - r * 0.2, cy - r * 0.25, 0, x, cy, r); gr.addColorStop(0, '#0c0c30'); gr.addColorStop(0.7, '#020208'); gr.addColorStop(0.9, '#141a6a'); gr.addColorStop(1, '#a8c8ff'); g.fillStyle = gr; g.beginPath(); g.arc(x, cy, r, 0, PI * 2); g.fill(); g.restore(); g.save(); g.translate(x, cy); g.rotate(-0.32); g.beginPath(); g.rect(-r * 3, 0, r * 6, r * 2); g.clip(); rim(g, r); g.restore(); }      // 고리가 구슬 앞뒤를 두른다
  q = u01((t - 0.67) / 0.55); if (q > 0 && q < 1) { G.glow(g, x, cy, 130 * (1 - q * 0.4), '#dce8ff', 0.95 * (1 - q) * (1 - q)); for (i = 0; i < 16; i++) { a = i / 16 * PI * 2 + 0.1; r = (i % 2 ? 150 : 210) * G.out(q); G.streak(g, x + cos(a) * r * 0.25, cy + sin(a) * r * 0.25, x + cos(a) * r, cy + sin(a) * r * 0.9, (i % 2 ? 4 : 6) * (1 - q) + 0.3, i % 2 ? '#8ac0ff' : '#4a5aff', 1 - q); } G.ring(g, x, y, 14 + 120 * G.out(q), '#8ac0ff', (1 - q) * (1 - q), { w: 8 * (1 - q) + 1, sq: 0.62 }); if (!V.lite) G.sparks(g, x, cy, q, 7, '#ffffff', { n: 18, r: 120, up: 0.2, len: 11 }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('bam', big)], B = S.beats, n = B.length, Z = B[n - 1], R0 = (big ? 3.2 : 2.4) * 16;
  K.reg('bam', big, { motion: big ? '푸른 꽃잎 소용돌이와 바늘 다섯' : '검은 신수 소용돌이와 빛나는 바늘',
    cast: function (c) {
      con(c); var a = c.bm = { nd: [] };
      c.dim(Z + (big ? -0.3 : 0.7)).castPose(BM.b).sfx('dark').shake(0.06); K.G.buzz(c, [14, 40, 14]);
      c.fx('bm_vortex', { x: c.cx, y: c.cy, r: R0, big: big, track: a, dur: Z + 2.0 });
      c.fx('bm_needle', { x: c.cx, y: c.cy, r: R0, big: big, track: a, dur: Z + 2.2 });
    },
    cancel: function (c) { if (c.bm) c.bm.cancel = true; },
    beat: function (c, i, L) {
      var a = c.bm || (c.bm = { nd: [], cancel: true }), now = c.V.gclk;
      if (!i) { c.hits(function (x, y) { c.burst(x, y, [BM.b, BM.p], c.lite ? 1 : 3, { spd: 20, up: 10, life: 0.4 }); }, 8); c.sfx('whirl').shake(0.14); K.G.buzz(c, [10, 30, 10, 30, 10, 30, 10]); return; }
      a.nd.push({ t: now - 0.07, o: big ? (hs(i, 3) - 0.5) * 50 : 0, r: big ? (i % 2 ? 1 : -1) * (0.12 + 0.1 * (i % 3)) : 0, big: L });
      c.hits(function (x, y) { c.burst(x, y, [BM.p, BM.w], c.lite ? 1 : 3, { spd: 50, up: 20, life: 0.35 }); }, 6);
      c.sfx(L ? 'thunder' : 'zap').shake(L ? 0.34 : 0.14).stop(L ? 0.07 : 0.02); K.G.buzz(c, L ? [70, 30, 130] : 22);
      if (L && big) c.fx('p3_bm_gate', { x: c.cx, y: c.cy, track: a, d: 0.62, dur: 4 });
      if (L) { c.fx('d3bm_hole', { x: c.cx, y: c.cy, track: a, R: big ? 76 : 64, dur: 4.7 }); c.fx('d3bm_hole', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, R: big ? 76 : 64, big: big, d: 0.14, dur: 1.25 }); c.at(0.82, function (c2) { if (a.cancel) return; c2.boom('thunder').shake(0.34).stop(0.05); K.G.buzz(c2, [70, 30, 120]); }); a.end = now; c.flash(BM.p, 0.07).light(c.cx, c.cy, 44, BM.l, 0.7, 0.4).boom('quakeHit'); }
    } });
});

// ── 쿤 (8.9.34 다시 그림 · 붓은 K.G): 손가락을 튕기면 겨눈 자리에 푸른 모눈이 깔리고 훑는 줄이 지나간다. 작은 빛 상자들이 휘어 날아가 꽂히면 빛기둥과 함께 등대가 떠오르고,
//   등대마다 바닥을 훑는 빛살이 돌며 서로 푸른 선으로 이어진다 (이어지는 순간 그 안쪽이 한 번 번쩍인다). 각성은 발치의 가방에서 빛이 새며 상자가 쏟아진다. 박자와 숫자는 그대로 ──
var KH = { b: '#6ac8ff', d: '#0a2a4a', w: '#ffffff', l: '#bfe8ff', k: '#04101c' };
function khCube(g, x, y, s, rot, a) {      // 작은 빛 상자: 윗면 · 왼쪽 면 · 오른쪽 면의 밝기가 다르고 모서리가 희다
  if (!(a > 0)) return; var w = s * (0.75 + 0.25 * Math.abs(cos(rot))), h = s * 0.5;
  g.save(); g.translate(x, y); g.globalAlpha *= a;
  g.fillStyle = KH.d; g.beginPath(); g.moveTo(0, -s - 1.2); g.lineTo(w + 1.2, -h); g.lineTo(w + 1.2, h); g.lineTo(0, s + 1.2); g.lineTo(-w - 1.2, h); g.lineTo(-w - 1.2, -h); g.closePath(); g.fill();
  g.fillStyle = '#f4fbff'; g.beginPath(); g.moveTo(0, -s); g.lineTo(w, -h); g.lineTo(0, 0); g.lineTo(-w, -h); g.closePath(); g.fill();
  g.fillStyle = KH.l; g.beginPath(); g.moveTo(-w, -h); g.lineTo(0, 0); g.lineTo(0, s); g.lineTo(-w, h); g.closePath(); g.fill();
  g.fillStyle = KH.b; g.beginPath(); g.moveTo(w, -h); g.lineTo(0, 0); g.lineTo(0, s); g.lineTo(w, h); g.closePath(); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(-w, -h); g.lineTo(0, 0); g.lineTo(w, -h); g.moveTo(0, 0); g.lineTo(0, s); g.stroke(); g.restore();
}
function khLine(g, x0, y0, x1, y1, w, a) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[KH.b, w * 3.4, 0.22], [KH.b, w * 1.4, 0.8], ['#ffffff', w * 0.5, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = Math.min(1, a) * L[2]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }); g.restore(); }      // 세 겹 줄
// 바닥의 모눈: 어두운 바탕 위의 푸른 줄과 교차점의 빛, 훑고 지나가는 밝은 줄, 모서리의 꺾쇠. 떠오른 뒤에는 한 번 번쩍이고 옅어진다
X.kind('kh_plan', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a0 = p.track, G = K.G; if (!G || a0.cancel) return;
  var t = f * p.dur, a = G.env(f, 0.06, 0.35), grow = G.out(t / 0.3), R = 46 * grow, i, j, d, sc = ((t * 1.5) % 1) * 2 - 1, lock = a0.at != null ? 1 - u01((V.gclk - a0.at) / 0.5) : 0, k;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 2, 62, KH.k, 0.7, 0.85); G.glow(g, x, y + 2, 50 * grow, KH.b, 0.14 + 0.3 * lock, 0.85);
  for (i = -2; i <= 2; i++) { d = Math.sqrt(Math.max(0, 1 - (i * 16 / 48) * (i * 16 / 48))) * R; if (d < 2) continue; khLine(g, x + i * 16, y - d * 0.9, x + i * 16, y + d * 0.9, 0.5 + 0.5 * lock, 0.55 + 0.4 * lock); khLine(g, x - d, y + i * 16, x + d, y + i * 16, 0.5 + 0.5 * lock, 0.55 + 0.4 * lock); }
  if (!V.lite) for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) if (i * i + j * j <= 5) G.glow(g, x + i * 16, y + j * 16, 2.2 + 2 * lock, KH.l, (0.5 + 0.5 * lock) * grow * (0.6 + 0.4 * sin(time * 4 + i * 2 + j)));      // 교차점
  if (lock <= 0.01 && a0.at == null) G.streak(g, x - R * 0.9, y + sc * R * 0.8, x + R * 0.9, y + sc * R * 0.8, 1.1, KH.w, 0.7 * (1 - Math.abs(sc)));      // 훑는 줄
  for (i = 0; i < 4; i++) { k = i * PI / 2 + PI / 4; d = 34 * grow * (1 - 0.18 * lock); khLine(g, x + cos(k) * d, y + sin(k) * d, x + cos(k) * d - (cos(k) > 0 ? 8 : -8), y + sin(k) * d, 0.8, 0.9); khLine(g, x + cos(k) * d, y + sin(k) * d, x + cos(k) * d, y + sin(k) * d - (sin(k) > 0 ? 8 : -8), 0.8, 0.9); }      // 모서리의 꺾쇠
  G.ring(g, x, y, 24 * grow * (1 - 0.3 * lock), KH.l, 0.7, { w: 1.1 + lock, sq: 1 });
  g.restore();
} });
// 튕긴 손끝과 날아가는 빛 상자들 (각성은 발치의 가방이 열리며 빛이 샌다)
X.kind('kh_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, hx = x + p.s * 7, hy = y - 15, i, q, q0, ex, ey, bow, bx = x - p.s * 10, by = y + 4, open;
  if (p.big) {      // 가방: 어두운 테 · 가죽빛 · 밝은 윗면, 열린 입에서 푸른 빛
    open = G.back(u01(t / 0.2)); G.shadow(g, bx, by + 2, 9, 0.35);
    g.save(); g.translate(bx, by + 2); g.scale(0.72, 0.72); g.fillStyle = '#20140c'; g.beginPath(); g.moveTo(-8.4, -9); g.lineTo(8.4, -9); g.lineTo(9.6, 5.6); g.lineTo(-9.6, 5.6); g.closePath(); g.fill(); g.fillStyle = '#8a5a30'; g.beginPath(); g.moveTo(-7, -7.6); g.lineTo(7, -7.6); g.lineTo(8, 4.4); g.lineTo(-8, 4.4); g.closePath(); g.fill(); g.fillStyle = '#b8824a'; g.fillRect(-6.4, -7, 4, 10.6); g.fillStyle = '#5a3a1c'; g.fillRect(-8, 1.4, 16, 1.2);
    g.fillStyle = '#20140c'; g.beginPath(); g.moveTo(-8.4, -9); g.lineTo(8.4, -9); g.lineTo(6 + 3 * open, -9 - 7 * open); g.lineTo(-6 - 3 * open, -9 - 7 * open); g.closePath(); g.fill(); g.fillStyle = '#a06c38'; g.beginPath(); g.moveTo(-7, -9.6); g.lineTo(7, -9.6); g.lineTo(5 + 3 * open, -9 - 6 * open); g.lineTo(-5 - 3 * open, -9 - 6 * open); g.closePath(); g.fill(); g.fillStyle = '#e0c060'; g.fillRect(-1.4, -3.6, 2.8, 2.8); g.restore();
    G.glow(g, bx, by - 10, 12 * open, KH.b, 0.8); G.pillar(g, bx, by - 6, 5, 26 * open, KH.l, 0.5 * (1 - u01((t - 0.3) / 0.3))); hx = bx; hy = by - 12;
  } else if (t < 0.3) { G.flare(g, hx, hy, 15 * (1 - t / 0.3) + 2, KH.w, 1 - t / 0.3, 0.4); G.ring(g, hx, hy, 3 + 22 * G.out(t / 0.3), KH.b, (1 - t / 0.3) * 0.9, { w: 1.1, sq: 1 }); if (!V.lite) G.sparks(g, hx, hy, t / 0.3, 3, KH.w, { n: 6, r: 16, up: 0.3, len: 4, w: 0.9 }); }
  for (i = 0; i < p.n; i++) { q = Math.pow(u01((t - 0.06 - i * 0.03) / (p.dur - 0.1 - i * 0.03)), 1.6); if (q <= 0 || q >= 1) continue; q0 = Math.max(0, q - 0.25); ex = tx(p.qx) + cos(i / p.n * PI * 2 + 0.3) * 26; ey = tx(p.qy) - 8 + sin(i / p.n * PI * 2 + 0.3) * 14; bow = 18 + 6 * (i % 3);
    G.streak(g, hx + (ex - hx) * q0, hy + (ey - hy) * q0 - sin(PI * q0) * bow, hx + (ex - hx) * q, hy + (ey - hy) * q - sin(PI * q) * bow, 2, KH.b, 0.9); G.glow(g, hx + (ex - hx) * q, hy + (ey - hy) * q - sin(PI * q) * bow, 7, KH.b, 0.7); khCube(g, hx + (ex - hx) * q, hy + (ey - hy) * q - sin(PI * q) * bow, 3.6, time * 9 + i, 1); }
} });
// 떠오른 등대들 (등대가 서 있는 동안 내내): 빛기둥과 한가운데의 터짐 → 푸른 선으로 이어지고 그 안쪽이 번쩍 → 등대마다 바닥을 훑는 빛살이 돌고 선을 타고 빛이 흐른다
X.kind('kh_net', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, a = u01((p.dur - t) / 0.7), Q = [], id, w, i, j, e, cx = 0, cy = 0, q, fl, an, live = 0;
  for (id in V.vu) { w = V.vu[id]; if (w && w.u && !w.u.dead && w.u.owner === p.uid && (w.u.pet === 'khun_cube' || w.u.pet === 'khun_cube2')) { Q.push([w.x * 16 + 8, w.y * 16 + 10]); live = 1; } }
  if (!Q.length) { if (t > 1.2) return; for (i = 0; i < p.n; i++) Q.push([x + cos(i / p.n * PI * 2 + 0.3) * 26, y + 8 + sin(i / p.n * PI * 2 + 0.3) * 14]); }
  Q.forEach(function (c2) { cx += c2[0] / Q.length; cy += c2[1] / Q.length; }); Q.sort(function (A, B) { return Math.atan2(A[1] - cy, A[0] - cx) - Math.atan2(B[1] - cy, B[0] - cx); });
  e = u01(t / 0.5);
  if (t < 0.12) G.glow(g, x, y - 4, 50, '#ffffff', (1 - t / 0.12) * 0.6);
  if (t < 0.6) { G.hit(g, x, y - 4, 22, e, KH.b, 3); G.ring(g, x, y + 4, 8 + 56 * G.out(e), KH.l, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); if (!V.lite) { G.sparks(g, x, y - 4, e, 5, KH.w, { n: 12, r: 46, up: 0.6, len: 7 }); G.debris(g, x, y + 4, e, 9, '#5a6a7a', { n: 5, r: 30, h: 16, s: 2.2 }); } }
  g.save(); g.globalAlpha *= a;
  fl = 1 - u01((t - 0.5) / 0.45);      // 이어지는 순간 안쪽이 번쩍인다
  if (t > 0.5 && fl > 0 && Q.length > 2) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.4 * fl; g.fillStyle = KH.b; g.beginPath(); for (i = 0; i < Q.length; i++) g[i ? 'lineTo' : 'moveTo'](Q[i][0], Q[i][1] + 7); g.closePath(); g.fill(); g.restore(); G.ring(g, cx, cy + 7, 10 + 50 * G.out(1 - fl), KH.w, fl * 0.8, { w: 2 }); }
  for (i = 0; i < Q.length; i++) {
    if (t < 0.5) { G.pillar(g, Q[i][0], Q[i][1], 6 * (1 - e) + 1, 70 * G.back(t / 0.14), KH.b, (1 - e) * 0.9); G.beam(g, Q[i][0], Q[i][1], x, y - 4, 1.1 * (1 - e) + 0.2, KH.b, 1 - e, tm); }
    else if (!V.lite || i % 2 === 0) { an = tm * 1.7 + i * (PI * 2 / Q.length); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(Q[i][0], Q[i][1] + 7); g.scale(1, 0.6); [[0.36, 0.16], [0.17, 0.24]].forEach(function (L) { g.globalAlpha = a * L[1] * u01((t - 0.5) * 3); g.fillStyle = KH.l; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 38, an - L[0], an + L[0]); g.closePath(); g.fill(); }); g.restore(); }      // 바닥을 훑는 등대의 빛살
    G.glow(g, Q[i][0], Q[i][1], 12 + 2.5 * sin(tm * 5 + i), KH.b, 0.55); G.pool(g, Q[i][0], Q[i][1] + 7, 12, KH.b, 0.5);
    if (t > 0.3) khCube(g, Q[i][0], Q[i][1] + sin(tm * 3 + i * 1.3) * 1.2, 5, tm * 0.8 + i, u01((t - 0.3) * 5));      // 등대 상자를 붓의 결로 크게
    if (t > 0.25 && Q.length > 1) { j = (i + 1) % Q.length; q = u01((t - 0.25) / 0.25); khLine(g, Q[i][0], Q[i][1], Q[i][0] + (Q[j][0] - Q[i][0]) * q, Q[i][1] + (Q[j][1] - Q[i][1]) * q, 0.9 + 0.8 * fl, 0.85); e = (tm * 0.9 + i / Q.length) % 1; if (q >= 1) G.orb(g, Q[i][0] + (Q[j][0] - Q[i][0]) * e, Q[i][1] + (Q[j][1] - Q[i][1]) * e, 1.8, KH.l, 0.9); }
  }
  if (!V.lite && live) G.embers(g, cx, cy + 8, 70, 40, tm * 0.8, 7, KH.l, 7, 0.6);
  g.restore();
} });
// 빛으로 짠 큰 네모 (등대): 모서리 열둘과 비치는 면. 하늘에서 돌며 내려와 땅을 딱 가둔다. 땅에는 설계도 같은 빛의 모눈이 남는다
function khGrid(R) {
  return bake('kh_grid' + R, R * 2.6, R * 1.8, R * 1.3, R * 0.9, function (q) { var i, n = 8, sq = 0.62; function P(u, v) { return [(u - v) * R, (u + v) * R * sq]; } q.beginPath(); [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].forEach(function (c, i) { var p = P(c[0], c[1]); q[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, '#2a8ac8b0'); gr.addColorStop(1, '#0a2a5ad8'); q.fillStyle = gr; q.fill(); q.shadowColor = '#4ac8ff'; for (i = 0; i <= n; i++) { var u = i / n - 0.5, a = P(u, -0.5), b = P(u, 0.5), c = P(-0.5, u), d = P(0.5, u), ed = i === 0 || i === n; q.shadowBlur = ed ? 9 : 3; q.strokeStyle = ed ? '#d8f8ff' : '#6ad0ff'; q.lineWidth = ed ? 2.2 : 0.9; q.globalAlpha = ed ? 1 : 0.75; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.moveTo(c[0], c[1]); q.lineTo(d[0], d[1]); q.stroke(); } q.globalAlpha = 1; for (i = 0; i < 26; i++) { var uu = Math.floor(hs(i, 1) * n) / n - 0.5, vv = Math.floor(hs(i, 2) * n) / n - 0.5, k = 1 / n; q.fillStyle = i % 3 ? '#5ac8ff' : '#e8fcff'; q.globalAlpha = 0.2 + 0.35 * hs(i, 3); q.beginPath(); [[0, 0], [k, 0], [k, k], [0, k]].forEach(function (c, j) { var p = P(uu + c[0], vv + c[1]); q[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.fill(); } });
}
X.kind('d3kh_cube', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, sq = 0.62, al = u01((p.dur - t) / 0.9), HIT = 0.3, u = t - HIT, i, e, rot, H, by, C = [], a, k, fl; y += 6;
  if (!p.up) { k = V.calmN ? 1 : G.out(u01((t - 0.1) / 0.3)); if (k > 0) { G.soft(g, x, y, R * 1.5, '#04101e', 0.45 * al, 0.62); al *= 1 - 0.62 * u01((t - 1.9) / 0.9); put(g, khGrid(R), x, y, k, k, al); G.glow(g, x, y, R, KH.b, al * (0.25 + 0.08 * sin(tm * 4)), 0.62); if (!V.calmN) { e = (tm * 0.55) % 1; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.globalAlpha *= al * 0.8 * sin(PI * e); g.beginPath(); g.moveTo(x + (e - 1) * R + R * 0.5 - R * 0.5, y + (e - 0.5) * R * sq - 0.5 * R * sq + R * 0.31); g.moveTo(x + (e - 0.5 + 0.5) * R, y + (e - 0.5 - 0.5) * R * sq); g.lineTo(x + (e - 0.5 - 0.5) * R, y + (e - 0.5 + 0.5) * R * sq); g.stroke(); g.restore(); } if (!V.lite) G.embers(g, x, y, R * 1.7, 96, tm * 0.7, 5, KH.l, 12, al); } return; }      // 모눈을 훑는 빛 한 줄
  if (V.calmN) return; fl = 1 - u01((u - 0.95) / 0.5); if (fl <= 0) return; rot = PI / 4 + (u < 0 ? (1 - t / HIT) * 2.6 : 0); by = u < 0 ? y - 240 * (1 - Math.pow(t / HIT, 2)) : y; H = R * (p.big ? 1.55 : 1.3) * (u > 0.95 ? 1 + 0.8 * G.io((u - 0.95) / 0.5) : 1); k = R * 0.99; for (i = 0; i < 4; i++) { a = rot + i * PI / 2 - PI / 4; C.push([x + cos(a) * k, by + sin(a) * k * sq]); }
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { var A = C[i], B2 = C[(i + 1) % 4], gr = g.createLinearGradient(0, by, 0, by - H); gr.addColorStop(0, '#4ac0ff70'); gr.addColorStop(1, '#4ac0ff10'); g.fillStyle = gr; g.globalAlpha = fl * 0.9; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B2[0], B2[1]); g.lineTo(B2[0], B2[1] - H); g.lineTo(A[0], A[1] - H); g.fill(); } g.fillStyle = '#8ae0ff'; g.globalAlpha = fl * 0.22; g.beginPath(); C.forEach(function (c, i) { g[i ? 'lineTo' : 'moveTo'](c[0], c[1] - H); }); g.fill();
  [['#3aa8ff', 7, 0.35], ['#8ae4ff', 3, 0.9], ['#ffffff', 1.2, 1]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = fl * L[2]; g.beginPath(); C.forEach(function (c, i) { var d = C[(i + 1) % 4]; g.moveTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.moveTo(c[0], c[1] - H); g.lineTo(d[0], d[1] - H); g.moveTo(c[0], c[1]); g.lineTo(c[0], c[1] - H); }); g.stroke(); }); g.restore(); C.forEach(function (c, i) { G.flare(g, c[0], c[1] - H, 11 + 3 * sin(tm * 9 + i), '#ffffff', fl, tm); G.flare(g, c[0], c[1], 8, KH.l, fl, tm); });      // 모서리마다 맺힌 빛
  if (u > 0) { e = u01(u / 0.5); for (i = 0; i < 2; i++) { k = R * (1 + (1 + i * 0.5) * G.out(e)); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i ? KH.b : '#ffffff'; g.globalAlpha *= (1 - e) * (1 - e); g.lineWidth = 7 * (1 - e) + 1; g.beginPath(); g.moveTo(x, y - k * sq); g.lineTo(x + k, y); g.lineTo(x, y + k * sq); g.lineTo(x - k, y); g.closePath(); g.stroke(); g.restore(); } if (u < 0.12) G.glow(g, x, y - 20, 100, '#ffffff', (1 - u / 0.12) * 0.8); for (i = 0; i < 5; i++) { a = ((u * 1.3 + i / 5) % 1); G.streak(g, x + (hs(i, 2) - 0.5) * R * 1.1, y - H * a * 0.7, x + (hs(i, 2) - 0.5) * R * 1.1, y - H * (a * 0.7 + 0.3), 1.8, KH.l, fl * sin(PI * a)); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('khun', big)], B = S.beats, N = big ? 6 : 4, LIFE = big ? 10 : 8;
  K.reg('khun', big, { motion: big ? '가방에서 등대를 더 꺼내 여섯을 띄우기' : '손가락을 튕겨 네모 등대 넷을 띄우기',
    cast: function (c) {
      con(c); var a = c.kh = {}, s = c.dx >= 0 ? 1 : -1;
      c.dim(B[0] + 0.9).sfx('ward').castPose(KH.b); K.G.buzz(c, big ? [14, 30, 14, 30, 14] : 20);
      c.khp = [c.fx('kh_plan', { x: c.cx, y: c.cy, track: a, dur: B[0] + 1.7 })];
      c.khp[1] = c.fx('kh_snap', { x: c.ux, y: c.uy, qx: c.cx, qy: c.cy, s: s, n: N, big: big, track: a, dur: B[0] + 0.02 });
    },
    cancel: function (c) { if (c.kh) c.kh.cancel = true; (c.khp || []).forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c) {
      var a = c.kh || (c.kh = {}); a.at = c.V.gclk;
      c.khp && c.khp.push(c.fx('d3kh_cube', { x: c.cx, y: c.cy, track: a, R: big ? 80 : 68, dur: 4.6 }), c.fx('d3kh_cube', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, R: big ? 80 : 68, big: big, dur: 1.85 })); c.at(0.3, function (c2) { if (a.cancel) return; c2.boom('slam').shake(0.3).stop(0.04); K.G.buzz(c2, [50, 30, 90]); });
      c.fx('kh_net', { x: c.cx, y: c.cy, uid: c.u ? c.u.id : null, n: N, track: a, dur: LIFE });
      c.hits(function (x, y) { c.burst(x, y, [KH.b, KH.w], c.lite ? 2 : 4, { spd: 50, up: 20, life: 0.4 }); }, 6);
      c.sfx('zap').boom('slam').shake(0.28).stop(0.06).flash(KH.l, 0.06).light(c.cx, c.cy, 42, KH.b, 0.7, 0.4); K.G.buzz(c, [50, 20, 90]);
      c.at(0.5, function (c2) { if (!a.cancel) { c2.sfx('blink').shake(0.1); K.G.buzz(c2, 24); } });      // 이어지는 순간
    } });
});

// ── 엔도르시 (8.9.34 다시 그림 · 붓은 K.G): 머리를 쓸어 넘기면 손에 흰 빛이 모여 가늘고 긴 바늘이 된다. 바늘이 줄을 꿰뚫고 달리면 분홍 실이 적들 사이를 위아래로 누비고,
//   실을 팽 당기는 순간 곧게 펴지며 매듭마다 터진다. 길에는 꿰맨 자국이 빛나다 옅어진다 (각성은 바늘이 되돌아오며 당긴다). 박자와 숫자는 그대로 ──
var QE = (DS.sk2w || {}).b, ED = { k: '#2a2a40', p: '#ff9ad0', l: '#ffd0ec', w: '#ffffff' };
function edNeedle(g, L) {      // 바늘 한 자루 (오른쪽을 본다): 어두운 테 · 진주빛 몸 · 밝은 줄, 귀에 꿴 구멍. 가늘고 길다
  var h = 3.1, gr = g.createLinearGradient(0, -h, 0, h); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#fff0f8'); gr.addColorStop(0.75, '#ffb8dc'); gr.addColorStop(1, '#9a6a9a');
  function body(m) { g.beginPath(); g.moveTo(L * 0.5 + m * 2, 0); g.quadraticCurveTo(L * 0.2, -h - m, L * 0.02, -h - m); g.lineTo(-L * 0.5 + 5, -h * 0.8 - m); g.quadraticCurveTo(-L * 0.5 - 2 - m, 0, -L * 0.5 + 5, h * 0.8 + m); g.lineTo(L * 0.02, h + m); g.quadraticCurveTo(L * 0.2, h + m, L * 0.5 + m * 2, 0); g.closePath(); }
  g.fillStyle = ED.k; body(1.1); g.fill(); g.fillStyle = gr; body(0); g.fill();
  g.fillStyle = '#ffffff'; g.fillRect(-L * 0.3, -h * 0.55, L * 0.66, 0.8);
  g.fillStyle = ED.k; g.beginPath(); g.ellipse(-L * 0.5 + 7, 0, 3.6, 1.2, 0, 0, PI * 2); g.fill(); g.strokeStyle = ED.l; g.lineWidth = 0.5; g.stroke();
}
X.kind('ed_trail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, D = p.len, T = p.at, go = X.ease(u01((el - T[0] + 0.14) / 0.2)), fin = p.big ? T[1] : T[0] + 0.32, tight = X.ease(u01((el - fin + 0.16) / 0.2)), bk = p.big ? X.ease(u01((el - fin + 0.16) / 0.22)) : 0, a = 1 - u01((el - p.dur + 0.4) / 0.4), t = V.calmN ? 0 : el, i, v, P = [], m = 40, hot, q, NL = p.big ? 60 : 52;
  QE.at(g, x, y - 3, p.a, 1, function () {
    hot = Math.max(go < 1 ? go : 1 - u01((el - T[0] - 0.06) * 4), p.big && bk > 0 ? 1 - u01((el - fin - 0.06) * 4) : 0);
    if (hot > 0) { G.streak(g, 0, 0, D * go, 0, 3.6, ED.p, 0.4 * hot); G.streak(g, 0, 0, D * go, 0, 1.2, ED.w, 0.5 * hot); }      // 바늘 끝을 따라가는 빛의 길
    for (i = 0; i <= m; i++) { v = i / m * go; P.push([D * v, sin(v * PI * 5) * 11 * (1 - tight)]); }
    if (go > 0) {      // 실: 어두운 밑줄 · 번짐 · 분홍 몸 · 흰 심
      g.globalAlpha = a * 0.7; g.fillStyle = ED.k; QE.band(g, P, function () { return 2.2; });
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.3; g.fillStyle = ED.p; QE.band(g, P, function () { return 4.4; }); g.restore();
      g.globalAlpha = a; g.fillStyle = tight > 0 && tight < 1 ? ED.w : ED.p; QE.band(g, P, function () { return 1.5; }); g.fillStyle = ED.w; QE.band(g, P, function () { return 0.5; });
      g.globalAlpha = 1; for (i = 1; i < 10; i++) { v = i / 10; if (v > go) break; G.flare(g, D * v, sin(v * PI * 5) * 11 * (1 - tight), 3.4 + 1.6 * sin(t * 9 + i), i % 2 ? ED.l : ED.w, a * (0.55 + 0.45 * sin(t * 9 + i * 2)), t * 2 + i); }      // 누빈 자리의 반짝임
      if (tight > 0 && tight < 1) G.streak(g, 0, 0, D, 0, 1.8 * (1 - tight) + 0.5, ED.w, a * (1 - tight));      // 팽 당겨지는 순간
    }
    var show = 1 - u01((el - fin - 0.2) * 5), N = p.big && bk > 0 ? D * (1 - bk) : -14 + (D + 14) * go, back = p.big && el > fin - 0.3, moving = (go > 0 && go < 1) || (bk > 0 && bk < 1), s = back ? -1 : 1;
    if (el < T[0] - 0.14) N = -16 * u01(el / 0.14); if (!p.big && el > fin - 0.16) N -= 5 * sin(PI * tight);      // 기본: 끝에서 실을 한 번 당긴다
    g.globalAlpha = 1; q = show * u01(el * 9);
    if (q > 0) {
      G.glow(g, N, 0, 20, ED.p, 0.45 * q); if (moving && !V.lite) for (i = 2; i >= 1; i--) QE.at(g, N - s * i * 12, 0, 0, [s * 1.2, 1.2], function () { g.globalAlpha = 0.16 * q; edNeedle(g, NL); });      // 잔상
      QE.at(g, N, 0, 0, [s * 1.25, 1.25], function () { g.globalAlpha = q; edNeedle(g, NL); }); g.globalAlpha = 1;
      G.flare(g, N + s * NL * 0.62, 0, 6 + 2 * sin(t * 30), ED.w, q, t * 4);      // 바늘 끝의 빛
      if (el < T[0] - 0.1 && !V.lite) for (i = 0; i < 7; i++) { v = u01(el / (T[0] - 0.1)); G.glow(g, N + cos(i * 0.9) * 26 * (1 - v), sin(i * 0.9) * 18 * (1 - v), 2.4, ED.w, v); }      // 손에 모이는 흰 빛
    }
    if (el > fin) { q = (el - fin) * 2.2; if (q < 1) { G.streak(g, -8, 0, D + 8, 0, 20 * (1 - q) * (1 - q) + 1, ED.p, 0.55 * (1 - q)); G.streak(g, -8, 0, D + 8, 0, 6 * (1 - q) + 0.5, ED.w, 0.9 * (1 - q)); if (!V.lite) G.lines(g, D * 0.5, 0, 20 + 30 * q, 60 + 50 * q, 12, 7, ED.l, (1 - q) * 0.6); }      // 당기는 순간 줄 전체가 번쩍
      if (q < 1) for (i = 0; i < 5; i++) { v = D * (i + 1) / 5; G.slash(g, v, 0, i * 1.9 + 0.4, p.big ? 11 : 9, q, i % 2 ? ED.l : ED.p, { arc: 2.4, w: 0.26, dir: i % 2 ? 1 : -1, stay: 0.5 }); G.ring(g, v, 0, 3 + (p.big ? 16 : 11) * out(q), ED.p, (1 - q) * (1 - q) * 0.8, { w: 1.3, sq: 1, core: false }); if (!V.lite) G.sparks(g, v, 0, q, i * 3 + 2, ED.w, { n: p.big ? 6 : 4, r: p.big ? 22 : 14, up: 0.3, len: 4, w: 1 }); } }      // 매듭마다 터진다
  }); g.globalAlpha = 1;
} });
// 바닥의 꿰맨 자국: 어두운 길 위에 비스듬한 땀이 차례로 돋아 빛나다가 천천히 옅어지고, 빛가루가 오른다
X.kind('ed_seam', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, D = p.len, al = u01(t * 8) * u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.5) / 2.3), ca = cos(p.a), sa = sin(p.a), n = 11, i, k, mx, my, e, bx, by, bs, e2, m, vx, vy;
  y += 5; g.save(); g.globalAlpha *= al;      // 발에 가리지 않게 길을 조금 내려 긋는다
  if (!p.q) for (i = 0; i < 7; i++) G.soft(g, x + ca * D * (i + 0.5) / 7, y + sa * D * (i + 0.5) / 7 + 5, 20, '#1a0c1c', 0.75, 0.6);
  g.save(); g.strokeStyle = '#0c0610'; g.lineCap = 'round'; g.lineWidth = 5.6; g.globalAlpha *= 0.8; g.beginPath(); g.moveTo(x, y + 5); g.lineTo(x + ca * D, y + sa * D + 5); g.stroke(); g.restore();      // 꿰맨 골
  G.streak(g, x, y + 5, x + ca * D, y + sa * D + 5, 1.2 + 2.8 * hot, ED.p, 0.35 + 0.6 * hot); if (hot > 0) G.streak(g, x, y + 5, x + ca * D, y + sa * D + 5, 0.9, ED.w, 0.8 * hot);
  for (i = 0; i < (p.q ? 0 : n); i++) { e = u01((t - i * 0.025) * 9); if (e <= 0) continue; k = (i + 0.5) / n; mx = x + ca * D * k; my = y + sa * D * k + 5; e2 = (t - 0.2 - (p.rev ? n - 1 - i : i) * 0.06) / 0.32;      // 열십자 땀: 차례로 돋고, 실이 조여들 때 하나씩 반짝 터진다
    for (m = -1; m <= 1; m += 2) { vx = (ca * 0.75 - sa * m * 0.66) * 8.5 * e; vy = (sa * 0.75 + ca * m * 0.66) * 8.5 * e * 0.8;
      g.save(); g.strokeStyle = ED.k; g.lineWidth = 3.8; g.lineCap = 'round'; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(mx - vx, my - vy); g.lineTo(mx + vx, my + vy); g.stroke(); g.restore();
      G.streak(g, mx - vx, my - vy, mx + vx, my + vy, 1.7, m > 0 ? ED.l : ED.p, 0.6 + 0.4 * hot); }
    if (hot > 0.3) G.glow(g, mx, my, 5, ED.w, (hot - 0.3) * 1.1, 0.6);
    if (e2 > 0 && e2 < 1) { G.flare(g, mx, my, 10 * (1 - e2) + 1, ED.w, 1 - e2, i); G.ring(g, mx, my, 3 + 12 * G.out(e2), ED.p, (1 - e2) * (1 - e2), { w: 1.6, sq: 0.6, core: false }); if (!V.lite) G.sparks(g, mx, my, e2, i * 5 + 3, ED.l, { n: 3, r: 12, up: 0.6, len: 4, w: 1 }); } }
  for (m = 0; m < 3; m++) { e2 = (t - 0.95 - m * 0.7) / 0.55; if (e2 > 0 && e2 < 1 && hot > 0) { k = p.rev ? 1 - e2 : e2; G.flare(g, x + ca * D * k, y + sa * D * k + 5, 11, ED.w, sin(PI * e2) * hot, m); G.streak(g, x + ca * D * Math.max(0, k - 0.16), y + sa * D * Math.max(0, k - 0.16) + 5, x + ca * D * Math.min(1, k + 0.16), y + sa * D * Math.min(1, k + 0.16) + 5, 3.4, ED.l, sin(PI * e2) * 0.7 * hot); } }      // 실을 타고 흐르는 빛
  if (!V.lite) G.embers(g, x + ca * D / 2, y + sa * D / 2 + 12, Math.abs(ca) * D + 24, 30 + Math.abs(sa) * D, (V.calmN ? 0 : time) * 1.1, 5, ED.l, 10, u01(t * 3));
  // 끝매듭: 줄 끝(각성은 돌아온 자리)에 분홍 리본이 묶여 남는다
  bs = G.back(u01((t - 0.06) / 0.22)); if (bs > 0) { bx = p.rev ? x : x + ca * D; by = (p.rev ? y : y + sa * D) - 1; g.save(); g.translate(bx, by); g.scale(bs * 1.5, bs * 1.5);
    [[2.2, ED.k], [0, ED.p]].forEach(function (q) { g.fillStyle = q[1]; g.beginPath(); ell(g, -6.4, -2, 5.6 + q[0] * 0.5, 3.4 + q[0] * 0.5, 0.45, 0, PI * 2); g.fill(); g.beginPath(); ell(g, 6.4, -2, 5.6 + q[0] * 0.5, 3.4 + q[0] * 0.5, -0.45, 0, PI * 2); g.fill();
      g.beginPath(); g.moveTo(-1.6 - q[0] * 0.4, 0); g.lineTo(-6 - q[0] * 0.5, 9 + q[0] * 0.4); g.lineTo(-2, 7.4); g.lineTo(0, 2); g.lineTo(2, 7.4); g.lineTo(6 + q[0] * 0.5, 9 + q[0] * 0.4); g.lineTo(1.6 + q[0] * 0.4, 0); g.fill(); });
    g.fillStyle = ED.l; g.beginPath(); ell(g, -6.8, -3, 3, 1.3, 0.45, 0, PI * 2); g.fill(); g.beginPath(); ell(g, 6, -3, 3, 1.3, -0.45, 0, PI * 2); g.fill(); g.fillStyle = ED.k; g.beginPath(); g.arc(0, -0.6, 2.9, 0, PI * 2); g.fill(); g.fillStyle = ED.w; g.beginPath(); g.arc(0, -0.6, 1.9, 0, PI * 2); g.fill();
    g.restore(); if (hot > 0.3) G.flare(g, bx, by - 1, 14 * hot, ED.w, (hot - 0.3) * 1.2, t * 2); }
  g.restore();
} });
// 길에 남는 비단 띠 (오른쪽으로 뻗는다 · 한 번 구워 둔다): 레이스 가장자리, 윤이 흐르는 분홍 몸, 가운데의 흰 땀
var EDS = (K.G && K.G.store ? K.G.store() : {});
function edSilk(len) {
  var o = EDS[len], W = len + 16, H = 18, cv, q, gr, i, m, n = Math.round(W / 7.4), u; if (o) return o; if (typeof document === 'undefined') return null; cv = document.createElement('canvas'); cv.width = Math.ceil(W * 2); cv.height = H * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(0, H); u = W / n;
  for (m = -1; m <= 1; m += 2) for (i = 0; i < n; i++) { q.fillStyle = '#5a1848'; q.beginPath(); q.arc((i + 0.5) * u, m * 10.5, 4.9, 0, PI * 2); q.fill(); q.fillStyle = '#fff4fb'; q.beginPath(); q.arc((i + 0.5) * u, m * 10.5, 3.9, 0, PI * 2); q.fill(); q.fillStyle = '#e87ab8'; q.beginPath(); q.arc((i + 0.5) * u, m * 12, 1.1, 0, PI * 2); q.fill(); }      // 레이스
  q.fillStyle = '#5a1848'; q.fillRect(0, -10.6, W, 21.2); gr = q.createLinearGradient(0, -10, 0, 10); gr.addColorStop(0, '#d04a94'); gr.addColorStop(0.2, '#ff9ed0'); gr.addColorStop(0.4, '#ffe2f2'); gr.addColorStop(0.58, '#ff94cb'); gr.addColorStop(1, '#b83a86'); q.fillStyle = gr; q.fillRect(0, -9.6, W, 19.2);
  for (i = 0; i < n; i += 2) { gr = q.createLinearGradient(i * u - 7, 0, i * u + 9, 0); gr.addColorStop(0, '#8a246800'); gr.addColorStop(0.5, i % 4 ? '#8a246838' : '#ffffff50'); gr.addColorStop(1, '#8a246800'); q.fillStyle = gr; q.beginPath(); q.moveTo(i * u - 7, -9.6); q.lineTo(i * u + 4, -9.6); q.lineTo(i * u + 9, 9.6); q.lineTo(i * u - 3, 9.6); q.fill(); }      // 잔주름의 윤
  q.strokeStyle = '#ffffff'; q.lineWidth = 1.1; q.setLineDash([4, 3.4]); q.beginPath(); q.moveTo(3, -7); q.lineTo(W - 3, -7); q.moveTo(3, 7); q.lineTo(W - 3, 7); q.stroke();
  return (EDS[len] = [cv, W, H]);
}
// 넓은 누빔 띠 (8.9.43 더함): 바늘이 지나간 길 양옆 땅을 큰 땀이 지그재그로 꿰맨다. 실을 당기면 띠가 주름지며 좁아졌다가 땀마다 터지고, 맑은 분홍 실의 꿰맨 자국이 끝까지 남는다 (각성은 실이 두 겹)
X.kind('d3ed_quilt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, D = p.len, ca = cos(p.a), sa = sin(p.a), px = -sa, py = ca * 0.8, al = u01(t * 8) * u01((p.dur - t) / 0.9), go = G.out(u01(t / 0.24)), tp = t - p.pull, tight = X.ease(u01((tp + 0.12) / 0.22)), hot = 1 - u01((tp - 0.5) / 2.2), amp = 15 - 8 * tight, w = 19 - 7 * tight, n = 10, B, i, u, q, e, lay, s, P, m, tm = V.calmN ? 0 : time;
  y += 6;
  function pt(u, off) { return [x + ca * D * u + px * off, y + sa * D * u + py * off]; }
  function line(P, col, lw, a) { if (P.length < 2 || !(a > 0)) return; g.save(); g.globalAlpha *= Math.min(1, a); g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (var j = 0; j < P.length; j++) g[j ? 'lineTo' : 'moveTo'](P[j][0], P[j][1]); g.stroke(); g.restore(); }
  if (!(go > 0)) return;
  g.save(); g.globalAlpha *= al; g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < 8; i++) { q = pt((i + 0.5) / 8 * go, 0); G.soft(g, q[0], q[1], 27, '#2c0e2c', 0.36, 0.6); }
  g.save(); g.globalAlpha *= 0.34; g.fillStyle = '#b8509a'; g.beginPath(); q = pt(0, -w); g.moveTo(q[0], q[1]); q = pt(go, -w); g.lineTo(q[0], q[1]); q = pt(go, w); g.lineTo(q[0], q[1]); q = pt(0, w); g.lineTo(q[0], q[1]); g.closePath(); g.fill(); g.restore();      // 꿰매는 천 같은 땅의 띠
  for (m = -1; m <= 1; m += 2) { line([pt(0, m * w), pt(go, m * w)], '#12060f', 2.6, 0.8); line([pt(0, m * w), pt(go, m * w)], ED.p, 1, 0.55 + 0.4 * hot); }
  if (tight > 0) for (i = 0; i < 14; i++) { u = (i + 0.5) / 14; for (m = -1; m <= 1; m += 2) { e = (0.35 + 0.25 * hs(i, m + 3)) * w;      // 당겨진 자리의 주름
      line([pt(u, m * w), pt(u + 0.012 * m, m * e)], '#12060f', 2.2, 0.75 * tight); line([pt(u + 0.016, m * w), pt(u + 0.016 + 0.012 * m, m * e)], ED.l, 0.9, 0.55 * tight); } }
  for (lay = 0; lay < (p.big ? 2 : 1); lay++) { s = lay ? -1 : 1; P = [];      // 지그재그 큰 땀: 어두운 밑줄 · 맑은 분홍 · 흰 심
    for (i = 0; i <= n; i++) { u = i / n; if (u > go + 0.001) break; P.push(pt(u, (i % 2 ? 1 : -1) * s * amp)); }
    line(P, '#1a0a1c', 5, 0.9); if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; line(P, ED.p, 7, 0.32 * hot); g.restore(); }
    line(P, lay ? '#ffc4e6' : '#ff6fbe', 2.7, 1); line(P, ED.w, 0.9, 0.95);
    for (i = 0; i < P.length; i++) { g.fillStyle = '#1a0a1c'; g.beginPath(); g.arc(P[i][0], P[i][1], 2.9, 0, PI * 2); g.fill(); g.fillStyle = lay ? '#ff6fbe' : ED.w; g.beginPath(); g.arc(P[i][0], P[i][1], 1.7, 0, PI * 2); g.fill();
      e = (tp - 0.08 - (p.rev ? n - i : i) * 0.035) / 0.4;      // 조여든 땀이 차례로 터진다
      if (e > 0 && e < 1) { G.flare(g, P[i][0], P[i][1], 13 * (1 - e) + 1, ED.w, 1 - e, i); G.ring(g, P[i][0], P[i][1], 3 + 15 * G.out(e), ED.p, (1 - e) * (1 - e), { w: 1.8, sq: 0.6, core: false }); if (!V.lite) G.sparks(g, P[i][0], P[i][1], e, i * 5 + 3 + lay, ED.l, { n: 3, r: 14, up: 0.7, len: 4, w: 1 }); } } }
  e = tp / 0.5; if (e > 0 && e < 1) { q = pt(0, 0); u = pt(1, 0); G.streak(g, q[0], q[1], u[0], u[1], 26 * (1 - e) * (1 - e) + 1, ED.p, 0.5 * (1 - e)); G.streak(g, q[0], q[1], u[0], u[1], 5 * (1 - e) + 0.5, ED.w, 0.85 * (1 - e)); }
  e = V.calmN ? (tp > 0 ? 1 : 0) : G.out(u01(tp / 0.3)); B = edSilk(D);      // 당긴 실이 비단 띠가 되어 길 위에 펼쳐져 남는다
  if (e > 0 && B) { g.save(); g.translate(x, y); g.scale(1, 0.86); g.rotate(Math.atan2(sa / 0.86, ca)); g.beginPath(); u = D + 16; if (p.rev) g.rect(D + 8 - u * e, -20, u * e, 40); else g.rect(-8, -20, u * e, 40); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(B[0], -8, -B[2], B[1], B[2] * 2); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.55; g.drawImage(B[0], -8, -B[2], B[1], B[2] * 2); } g.restore();
    for (m = 0; m < 2; m++) { u = (tm * 0.5 + m * 0.5) % 1; q = pt(u, -5); P = pt(Math.min(1, u + 0.12), 5); G.streak(g, q[0], q[1], P[0], P[1], 3, ED.w, 0.55 * sin(PI * u) * e); } }
  if (hot <= 0 && !V.lite) for (i = 0; i < 4; i++) { u = (tm * 0.35 + i / 4) % 1; q = pt(u, (i % 2 ? 1 : -1) * amp * 0.6); G.flare(g, q[0], q[1], 4 + 1.5 * sin(tm * 6 + i), ED.w, 0.7 * sin(PI * u), tm + i); }      // 식은 뒤에도 실이 이따금 반짝인다
  g.restore();
} });
// 끝내기: 실을 당기면 길 한가운데에서 커다란 비단 리본이 매듭지어 활짝 펴지고, 매듭이 풀리며 두 자락이 너울너울 하늘로 날아오른다
var EDB = (K.G && K.G.store ? K.G.store() : {});
function edBow() {      // 오른쪽 반쪽 고리 (왼쪽은 뒤집어 쓴다 · 한 번 구워 둔다)
  if (EDB.k) return EDB.k; if (typeof document === 'undefined') return null; var W = 92, H = 84, cv = document.createElement('canvas'), q, gr; cv.width = W * 2; cv.height = H * 2; q = cv.getContext('2d'); q.scale(2, 2); q.translate(2, H / 2); q.lineJoin = 'round';
  function loop() { q.beginPath(); q.moveTo(0, -3); q.bezierCurveTo(22, -40, 66, -44, 82, -22); q.bezierCurveTo(90, -6, 84, 16, 70, 22); q.bezierCurveTo(44, 30, 16, 14, 0, 4); q.closePath(); }
  function inner() { q.beginPath(); q.moveTo(8, -3); q.bezierCurveTo(28, -24, 58, -30, 72, -20); q.bezierCurveTo(78, -8, 74, 6, 64, 10); q.bezierCurveTo(44, 14, 24, 8, 8, 0); q.closePath(); }
  q.shadowColor = '#ff70c0'; q.shadowBlur = 12; loop(); q.fillStyle = '#7a1e5a'; q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(0, -38, 20, 26); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.28, '#ffd0ec'); gr.addColorStop(0.62, '#ff7cc4'); gr.addColorStop(1, '#c83c92'); q.fillStyle = gr; loop(); q.fill(); q.strokeStyle = '#7a1e5a'; q.lineWidth = 1.4; q.stroke();
  gr = q.createLinearGradient(10, -24, 60, 12); gr.addColorStop(0, '#8a2468'); gr.addColorStop(0.6, '#d8549e'); gr.addColorStop(1, '#ffa8d8'); q.fillStyle = gr; inner(); q.fill();      // 고리 안쪽의 그늘
  q.strokeStyle = '#ffffff'; q.globalAlpha = 0.85; q.lineWidth = 1.6; q.beginPath(); q.moveTo(10, -12); q.bezierCurveTo(30, -36, 60, -38, 76, -24); q.stroke(); q.globalAlpha = 0.5; q.strokeStyle = '#8a2468'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(3, 2); q.quadraticCurveTo(26, 12, 46, 20); q.moveTo(4, -5); q.quadraticCurveTo(18, -22, 30, -30); q.moveTo(3, 3); q.quadraticCurveTo(20, 16, 34, 22); q.stroke();
  return (EDB.k = [cv, W, H]);
}
X.kind('d3ed_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = edBow(); if (!G || !B) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.24)), un = G.io(u01((t - 0.62) / 0.5)), al = 0.72 * (1 - un), s, i, j, n = 22, cx = x, cy = y - 66 + 20 * (p.v || 0), S = (p.big ? 0.84 : 0.72) * k, P, u, wd, lx, ly;
  if (t < 0.3) { G.glow(g, cx, cy, 90, ED.w, 0.7 * (1 - t / 0.3)); } u = u01(t / 0.55); G.ring(g, cx, cy + 16, 12 + 120 * G.out(u), ED.p, (1 - u) * (1 - u), { w: 5 * (1 - u) + 1 });
  for (s = -1; s <= 1; s += 2) {      // 자락: 아래로 늘어졌다가 매듭이 풀리면 위로 날아오른다
    P = []; for (i = 0; i <= n; i++) { u = i / n; lx = cx + s * (4 + u * (34 + 26 * un) + sin(u * 5 - tm * 5 + s) * (3 + 9 * un) * u) * k; ly = cy + (u * (40 - 10 * sin(PI * u)) * (1 - un) - un * (u * 120 + 130 * un * un) + sin(u * 6 - tm * 6) * 5 * un) * k; P.push([lx, ly]); }
    g.save(); g.globalAlpha *= 1 - u01((t - 1.05) / (p.dur - 1.05)); for (j = 0; j < 3; j++) { wd = [8, 6, 1.8][j]; g.fillStyle = ['#7a1e5a', '#ff8ccc', '#ffe6f5'][j]; g.beginPath(); for (i = 0; i <= n; i++) { u = wd * (0.45 + 0.55 * u01(i / 6)) * (0.75 + 0.25 * sin(i * 0.7 - tm * 5)); g[i ? 'lineTo' : 'moveTo'](P[i][0] - u / 2 - (j === 2 ? 1 : 0), P[i][1] - u * 0.22); } for (i = n; i >= 0; i--) { u = wd * (0.45 + 0.55 * u01(i / 6)) * (0.75 + 0.25 * sin(i * 0.7 - tm * 5)); g.lineTo(P[i][0] + u / 2 - (j === 2 ? 1 : 0), P[i][1] + u * 0.22 + (i === n && j < 2 ? 5 : 0)); } g.closePath(); g.fill(); } g.restore();
    if (al > 0) { g.save(); g.globalAlpha *= al; g.translate(cx, cy); g.rotate(s * (0.05 * sin(tm * 6) - 0.5 * un)); g.scale(s * S * (1 - 0.5 * un), S * (1 - 0.3 * un)); g.imageSmoothingEnabled = true; g.drawImage(B[0], -2, -B[2] / 2, B[1], B[2]); g.restore(); }
  }
  if (al > 0) { g.save(); g.globalAlpha *= al; g.translate(cx, cy); g.scale(S, S); g.fillStyle = '#7a1e5a'; g.beginPath(); g.ellipse(0, 0, 9.4, 11, 0, 0, PI * 2); g.fill(); var gr = g.createLinearGradient(-8, -9, 6, 10); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#ffb4de'); gr.addColorStop(1, '#d84a9a'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 7.8, 9.4, 0, 0, PI * 2); g.fill(); g.restore(); G.flare(g, cx - 3, cy - 4, 20 * k, ED.w, al * (0.6 + 0.4 * sin(tm * 12)), tm); }
  if (!V.lite) { u = u01(t / 0.7); if (u < 1) G.sparks(g, cx, cy, u, 8, ED.l, { n: 18, r: 110, up: 0.5, len: 9, w: 1.5 }); G.embers(g, cx, cy + 20, 150, 110, tm, 31, ED.l, 14, u01(t * 3) * u01((p.dur - t) / 0.6)); }
} });
// 머리를 쓸어 넘기는 순간의 반짝임, 바늘이 지나는 줄의 분홍 빛, 꿰인 자리마다 작은 터짐
X.kind('ed_shine', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), D = p.len, E = p.E || [], i, e, k = G.out(t / 0.14), al = 1 - u01((t - 0.12) / 0.3), x0 = p.rev ? x + ca * D : x, y0 = (p.rev ? y + sa * D : y) - 4, s = p.rev ? -1 : 1;
  if (p.open) { e = u01(t / p.dur); G.flare(g, x - ca * 2, y - 19, 12 * sin(PI * e) + 1, ED.w, sin(PI * e), e * 2); G.ring(g, x, y + 6, 6 + 26 * G.out(e), ED.l, (1 - e) * 0.8, { w: 1.6 }); G.glow(g, x, y - 8, 18, ED.p, 0.4 * sin(PI * e)); if (!V.lite) for (i = 0; i < 4; i++) G.streak(g, x - ca * (4 + i * 3), y - 20 + i, x - ca * (12 + i * 4), y - 22 - i * 2 + 6 * e, 0.8, ED.l, sin(PI * e) * 0.8); return; }
  if (al > 0) { G.streak(g, x0, y0, x0 + s * ca * D * k, y0 + s * sa * D * k, p.fin ? 3 : 2.4, ED.p, al * 0.7); G.streak(g, x0, y0, x0 + s * ca * D * k, y0 + s * sa * D * k, 0.9, ED.w, al * 0.8); }
  for (i = 0; i < E.length; i++) { e = u01((t - 0.02 * i) / 0.4); if (e > 0 && e < 1) { G.slash(g, E[i][0], E[i][1], p.a + (i % 2 ? 1.2 : -1.2), p.fin ? 12 : 11, e, i % 2 ? ED.l : ED.p, { arc: 2.3, w: 0.28, dir: i % 2 ? 1 : -1, stay: 0.5 }); if (e < 0.3) G.glow(g, E[i][0], E[i][1], 9, ED.w, (1 - e / 0.3) * 0.6); if (p.fin) G.ring(g, E[i][0], E[i][1] + 8, 5 + 22 * G.out(e), ED.p, (1 - e) * (1 - e), { w: 2 }); if (!V.lite) G.sparks(g, E[i][0], E[i][1], e, i * 3 + 1, ED.l, { n: 5, r: p.fin ? 24 : 18, up: 0.4, len: 5, w: 1 }); } }
} });
K.w3.P.edneedle = function () {      // 길 끝에 꽂힌 커다란 은빛 바늘과 바늘귀에 걸린 분홍 실 (바늘 끝이 원점)
  return bake('ed_needle', 96, 132, 70, 128, function (q) { var gr, i; function nd(m) { q.beginPath(); q.moveTo(0, m); q.bezierCurveTo(-5 - m, -30, -6.4 - m, -84, -6.4 - m, -104); q.quadraticCurveTo(-6 - m, -122 - m, 0, -123 - m); q.quadraticCurveTo(6 + m, -122 - m, 6.4 + m, -104); q.bezierCurveTo(6.4 + m, -84, 5 + m, -30, 0, m); q.closePath(); } q.shadowColor = '#ff9ad8'; q.shadowBlur = 10; q.fillStyle = '#4a2048'; nd(1.6); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-6, 0, 6, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#e4dcf0'); gr.addColorStop(0.7, '#a890bc'); gr.addColorStop(1, '#f4ecff'); q.fillStyle = gr; nd(0); q.fill(); q.fillStyle = '#3a1438'; q.beginPath(); q.ellipse(0, -106, 2.7, 9.5, 0, 0, PI * 2); q.fill(); [['#8a2468', 5], ['#ff7cc4', 3.2], ['#ffe0f2', 1]].forEach(function (L) { q.strokeStyle = L[0]; q.lineWidth = L[1]; q.beginPath(); q.moveTo(1, -106); q.bezierCurveTo(-24, -120, -34, -84, -22, -70); q.bezierCurveTo(-10, -56, -2, -78, -18, -82); q.bezierCurveTo(-46, -88, -58, -44, -44, -26); q.quadraticCurveTo(-36, -14, -60, -2); q.stroke(); }); });
};
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('endorsi', big)], B = S.beats, FIN = big ? B[1] : B[0] + 0.32;
  K.reg('endorsi', big, { motion: big ? '빛 바늘로 꿰뚫고 되돌아오며 실 당기기' : '하얀 빛 바늘로 줄을 꿰뚫기',
    cast: function (c) {
      QE.open(c); c.dim(FIN + (big ? -0.3 : 1.8)).sfx('charge'); K.G.buzz(c, [14, 30, 14]); c.edo = [c.ux, c.uy];
      c.edp = [c.fx('ed_seam', { x: c.ux, y: c.uy, a: c.a0, len: 5.4 * 16, rev: big, q: 1, d: FIN, dur: 4.6 }), c.fx('ed_shine', { x: c.ux, y: c.uy, a: c.a0, open: 1, dur: Math.max(0.2, B[0] - 0.05) })];
      c.edp[3] = c.fx('d3ed_quilt', { x: c.ux, y: c.uy, a: c.a0, len: 5.4 * 16, rev: big, big: big, pull: FIN - B[0] + 0.1, d: Math.max(0, B[0] - 0.1), dur: FIN - B[0] + 0.1 + 4.6 });
      c.edp[2] = c.fx('ed_trail', { x: c.ux, y: c.uy, a: c.a0, len: 5.4 * 16, at: B, big: big, dur: FIN + 1.0 });
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '비켜.', s: c.dx < -0.05 ? -1 : 1, dur: 0.7 });
      if (!big) c.at(FIN, function (c2) { if (c.edx) return; c2.sfx('blink').boom('slash').shake(0.2).stop(0.03).flash(ED.l, 0.05); K.G.buzz(c2, [40, 20, 80]); });      // 기본: 실을 팽 당기는 끝 (피해 박자는 그대로, 그림만)
    },
    cancel: function (c) { c.edx = 1; (c.edp || []).forEach(function (p) { if (p) p.t = p.dur; }); },      // 끊기면 조각을 바로 거둔다
    beat: function (c, i, L) {
      if (!c.calm) { if (big) c.ghost(c.dx * (i ? 1 : 3), c.dy * (i ? 1 : 3), ED.w, 0.25, 0.5); }
      var E = [], o = c.edo || (c.edo = [c.ux, c.uy]);
      c.hits(function (x, y) { E.push([tx(x), tx(y) - 7]); c.burst(x, y, [ED.w, ED.l], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.4 }); }, 6);
      if (L) c.at(big ? 0.3 : 0.5, function (c2) { if (c.edx) return; var nd = c2.fx('w3_prop', { x: o[0] + cos(c.a0) * 6.1, y: o[1] + sin(c.a0) * 6.1, key: 'edneedle', way: 'fall', z: big ? 0.92 : 0.8, dy: 7, flip: cos(c.a0) < -0.05, tilt: cos(c.a0) < -0.05 ? -0.16 : 0.16, hot: 0.5, gl: '#ff9ad8', gr: 84, em: '#ffd0ec', dur: 3.7 }); if (c.edp) c.edp.push(nd); c2.at(0.2, function (c3) { c3.sfx('sword').shake(0.2); K.G.buzz(c3, 40); }); });
      if (L && big) { var er = c.fx('p3_ed_rain', { x: o[0] + cos(c.a0) * 2.9, y: o[1] + sin(c.a0) * 2.9, vt: Math.abs(sin(c.a0)) > 0.7 ? 1 : 0, c: c, d: 0.35, dur: 4.1 }); if (c.edp) c.edp.push(er); [0.9, 1.3, 1.7].forEach(function (d) { c.at(d, function (c2) { if (!c.edx) { c2.sfx('sword').shake(0.1); K.G.buzz(c2, 16); } }); }); }
      if (L) c.at(big ? 0.08 : 0.34, function (c2) { if (c.edx) return; var bw = c2.fx('d3ed_bow', { x: o[0] + cos(c.a0) * 2.9, y: o[1] + sin(c.a0) * 2.9, big: big, v: Math.abs(sin(c.a0)), dur: 1.75 }); if (c.edp) c.edp.push(bw); });
      c.fx('ed_shine', { x: o[0], y: o[1], a: c.a0, len: 5.4 * 16, E: E, rev: i > 0, fin: L, dur: L ? 0.8 : 0.5 });
      c.boom(L ? 'slam' : 'slash').shake(L ? 0.34 : 0.16).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [70, 30, 130] : 26); if (L) c.flash(ED.l, 0.06).light(c.cx, c.cy, 40, ED.p, 0.6, 0.4);
    } });
});
})();
