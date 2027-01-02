// 필살기 대개편 (sk2) 5번 몫 첫 묶음: 조선의 열셋. 설계는 docs/sk2/design-5.json, 만드는 법은 docs/sk2/BUILD.md
//   홍길동(분신) · 이순신(수호수) · 장영실(연사) · 서산대사(반격) · 허준(설치) · 세종(표식) · 곽재우(돌파) · 사명대사(난무) · 장금(살림) · 정약용(끌어모으기) · 정평구(낙하) · 안용복(휩쓸기) · 권율(진)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function D(m, b, o) { var e = { t: 'dmg', m: m, b: b || 0 }; if (o) for (var k in o) e[k] = o[k]; return e; }
var MAG = { type: 'magic' }, MA = { type: 'magic', stat: 'atk' };

// ───────── 홍길동: 짚 인형이 홍길동으로 변해 동쪽과 서쪽에서 번갈아 뛰어든다 ─────────
K.pet('hg_straw', { name: '짚 분신', base: 'm_sword', sprite: 'sk2_hg_straw', rise: 'hg_poof', clone: 1, hp: 0.5, c: ['#e8c86a', '#5a4320', '#fff2c0'] });
K.hero('honggildong', { arch: 'clone', c: ['#e8c86a', '#3a2a14', '#fff6d8'],
  base: { name: '동에 번쩍 서에 번쩍', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'retreat', beats: [0.3, 0.42, 0.54, 0.7],
    eff: [D(0.42, 0), D(0.42, 1), D(0.42, 2), D(0.7, 3), { t: 'wPet', pet: 'hg_straw', n: 2, dur: 4, k: 0.5, ka: 0.55, kh: 0.4, kd: 0.6, b: 0 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 3 }, { t: 'blink', b: 3 }],
    desc: '짚 인형 둘을 던지면 홍길동이 되어 양 끝에 선다. 셋이 번갈아 번쩍이며 적 넷을 벤다. 모두 155%, 표식. 짚 분신 둘은 4초 동안 더 벤다. 다 벤 뒤 다른 자리로 사라진다.' },
  aw: { name: '짚 인형 일곱', tg: 'multi', area: 'single', n: 6, fx: 'arrow', ic: 'retreat', beats: [0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.25],
    eff: [D(0.33, 0), D(0.33, 1), D(0.33, 2), D(0.33, 3), D(0.33, 4), D(0.33, 5), D(0.78, 6), { t: 'wPet', pet: 'hg_straw', n: 3, dur: 5, k: 0.5, ka: 0.55, kh: 0.4, kd: 0.6, b: 0 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 6 }, { t: 'blink', b: 6 }],
    desc: '짚 인형 일곱을 하늘에 뿌린다. 모두 홍길동이 되어 사방에서 하나씩 뛰어들어 적 여섯을 베고, 진짜가 마지막에 한가운데로 떨어진다. 모두 220%, 표식(+25%). 분신 셋은 5초 동안 남는다.' } });

// ───────── 이순신: 거북선이 와서 머물며 포를 쏜다 ─────────
K.pet('ys_ship', { name: '거북선', size: 1.5, base: 'm2_ballista', sprite: 'sk2_ys_ship', still: 1, idle: 1, bare: 1, hp: 1.4, c: ['#7ac0e8', '#2a1e14', '#e8f6ff'],
  pulse: { every: 2, r: 4, eff: [D(0.4, 0, MA)], k: 'ys_volley' } });
K.pet('ys_ship2', { name: '거북선', size: 1.7, base: 'm2_ballista', sprite: 'sk2_ys_ship', still: 1, idle: 1, bare: 1, hp: 1.6, c: ['#7ac0e8', '#2a1e14', '#e8f6ff'],
  pulse: { every: 2, r: 4, eff: [D(0.45, 0, MA)], k: 'ys_volley' } });
K.hero('yisunsin', { arch: 'beast', c: ['#7ac0e8', '#2a1e14', '#e8f6ff'],
  base: { name: '거북선이 온다', tg: 'dir', len: 6, fx: 'water', ic: 'wave', beats: [0.6, 1.1],
    eff: [D(0.9, 0, MA), { t: 'status', s: 'wet', dur: 12 }, D(0.9, 1, MA), { t: 'gauge', v: -40, b: 1 }, { t: 'wPet', pet: 'ys_ship', n: 1, dur: 6, k: 0.6, ka: 0.6, kh: 1, kd: 1.2, b: 0 }],
    desc: '북이 울리고 거북선이 물결을 가르고 와 직선 6칸에 두 번 쏜다. 모두 180%, 젖게 하고 게이지를 깎는다. 거북선은 6초 동안 머물며 가까운 적에게 포를 쏜다.' },
  aw: { name: '열두 척의 바다', tg: 'dir', len: 7, fx: 'water', ic: 'wave', beats: [0.6, 1.1, 1.6],
    eff: [D(0.8, 0, MA), { t: 'status', s: 'wet', dur: 14 }, D(0.8, 1, MA), D(0.8, 2, MA), { t: 'gauge', v: -50, b: 2 }, { t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', b: 2 }, { t: 'wPet', pet: 'ys_ship2', n: 1, dur: 8, k: 0.6, ka: 0.65, kh: 1, kd: 1.2, b: 0 }],
    desc: '판옥선 열둘이 학의 날개처럼 늘어서 함께 쏘고, 거북선이 앞장서 들이받는다. 직선 7칸에 세 번 모두 240%, 젖게 하고 게이지를 크게 깎는다. 모든 아군의 공격 +20% (12초). 거북선은 8초 머문다.' } });

// ───────── 장영실: 화차 수레의 불화살이 부채꼴로 흩뿌려진다 ─────────
K.hero('jangyeongsil', { arch: 'barrage', c: ['#ff8a3a', '#3a1a0a', '#ffe8b0'],
  base: { name: '신기전', tg: 'tile', rng: [3, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', fall: { delay: 0.9 }, beats: [0.05, 0.3, 0.55, 0.8],
    eff: [D(0.5, 0), D(0.5, 1), D(0.5, 2), D(0.5, 3), { t: 'status', s: 'burn', dur: 8, p: 2, b: 3 }],
    desc: '바퀴 달린 화차를 끌어다 심지에 불을 붙인다. 벌집 같은 구멍에서 불화살이 줄줄이 솟아 2칸 반경에 네 차례 쏟아진다. 모두 200%, 화상.' },
  aw: { name: '대신기전', tg: 'tile', rng: [3, 7], area: 'r2', fx: 'arrowRain', ic: 'volley', fall: { delay: 0.9 }, beats: [0.05, 0.35, 0.65, 1.0],
    eff: [D(0.52, 0), D(0.52, 1), D(0.52, 2), D(0.88, 3), { t: 'status', s: 'burn', dur: 10, p: 3, b: 3 }, { t: 'gauge', v: -30, b: 3 }],
    desc: '화차 셋이 나란히 서서 차례로 불을 뿜고, 마지막에 큰 불화살 하나가 한가운데에 꽂혀 터진다. 2칸 반경에 모두 245%, 긴 화상과 게이지 깎기.' } });

// ───────── 서산대사: 염주 결계를 치고, 결계를 친 적을 승병의 칼이 되친다 ─────────
K.hero('seosan', { arch: 'counter', c: ['#d8b87a', '#3a2a18', '#fff4d8'],
  base: { name: '승병의 바람', tg: 'self', area: 'r2', side: 'ally', fx: 'chi', ic: 'brace', beats: [0.4],
    eff: [{ t: 'aura', r: 2, m: 1.8 }, { t: 'buff', s: 'def', p: 35, dur: 15 }, { t: 'buff', s: 'ctr', p: 60, dur: 15 }],
    desc: '염주를 던지면 알이 커지며 둘레에 둥근 결계로 내려앉는다. 둘레 2칸 아군을 회복하고, 방어 +35%, 결계 안 아군을 붙어 때린 적은 승병의 칼에 60%로 되맞는다 (15초).' },
  aw: { name: '오천 승병', tg: 'self', area: 'r2', side: 'ally', fx: 'chi', ic: 'brace', beats: [0.5],
    eff: [{ t: 'aura', r: 3, m: 2.3 }, { t: 'buff', s: 'def', p: 45, dur: 16 }, { t: 'buff', s: 'ctr', p: 90, dur: 16 }],
    desc: '결계가 두 겹이 되고 둘레에 승복 그림자들이 칼을 세우고 선다. 둘레 3칸 아군을 크게 회복하고, 둘레 2칸 아군의 방어 +45%, 되치기 90% (16초).' } });

// ───────── 허준: 약탕관을 걸어 두면 김이 오를 때마다 둘레 아군이 낫는다 ─────────
K.pet('hj_pot', { name: '약탕관', size: 1.3, base: 'm_sister', sprite: 'sk2_hj_pot', still: 1, idle: 1, bare: 1, hp: 1.2, c: ['#8ad08a', '#3a2a1a', '#e8ffe0'],
  pulse: { every: 3, r: 4, aid: [{ t: 'heal', m: 0.16 }], k: 'hj_steam' } });
K.pet('hj_pot2', { name: '약탕관', size: 1.5, base: 'm_sister', sprite: 'sk2_hj_pot', still: 1, idle: 1, bare: 1, hp: 1.4, c: ['#8ad08a', '#3a2a1a', '#e8ffe0'],
  pulse: { every: 2.5, r: 4, aid: [{ t: 'heal', m: 0.12 }], k: 'hj_steam' } });
K.hero('heojun', { arch: 'turret', c: ['#8ad08a', '#3a2a1a', '#e8ffe0'],
  base: { name: '약탕관', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.8],
    eff: [{ t: 'heal', m: 0.8 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 20, dur: 12 }, { t: 'wPet', pet: 'hj_pot', n: 1, dur: 9.4, k: 0.5, kh: 1 }],
    desc: '숯불 화로에 약탕관을 올린다. 모든 아군을 바로 절반 회복하고 상태 이상을 푼다. 방어 +20% (12초). 약탕관은 9초 동안 3초마다 쑥빛 김을 올려 둘레 4칸 아군을 나머지만큼 고친다.' },
  aw: { name: '스물다섯 권의 책', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [1.0],
    eff: [{ t: 'heal', m: 1.0 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 30, dur: 14 }, { t: 'buff', s: 'shd', m: 0.6, dur: 12 }, { t: 'wPet', pet: 'hj_pot2', n: 1, dur: 12.6, k: 0.5, kh: 1 }],
    desc: '약탕관 곁에 책 스물다섯 권이 쌓이고 책장이 넘어간다. 모든 아군을 크게 회복하고 상태 이상을 푼다. 방어 +30% (14초), 보호막(마공의 60%). 약탕관은 12초 동안 김을 다섯 번 올린다.' } });

// ───────── 세종: 글자가 적마다 붙고, 모여 한 줄이 되면 한꺼번에 터진다 ─────────
K.hero('sejong', { arch: 'mark', c: ['#ffd86a', '#1a1410', '#fff8e0'],
  base: { name: '훈민정음', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'thunder', ic: 'bolt', beats: [0.5], wx: [{ k: 'uc', v: 15 }],
    eff: [D(0.8, 0, MAG), { t: 'wDoom', m: 1.2, dur: 2, type: 'magic' }, { t: 'status', s: 'mark', dur: 10, p: 20 }],
    desc: '붓으로 허공에 획을 긋자 먹빛 글자가 2칸 반경의 적마다 한 자씩 붙는다. 붙을 때 80%, 2초 뒤 글자가 금빛으로 이어지며 터져 120%. 표식. 다른 모든 아군의 필살 게이지 +15.' },
  aw: { name: '집현전의 밤', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'thunder', ic: 'bolt', beats: [0.6, 1.1], wx: [{ k: 'uc', v: 25 }],
    eff: [D(0.5, 0, MAG), D(0.5, 1, MAG), { t: 'wDoom', m: 1.4, dur: 2, type: 'magic', b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 25, b: 1 }, { t: 'buff', s: 'atk', p: 15, dur: 12, to: 'ally', b: 1 }],
    desc: '집현전 창이 비치고 학자들의 그림자가 붓을 놀린다. 글자가 두 줄로 붙어 100%, 2초 뒤 한꺼번에 터져 140%. 표식(+25%). 다른 모든 아군의 필살 게이지 +25, 공격 +15% (12초).' } });

// ───────── 곽재우: 붉은 옷의 기병이 줄을 가르며 지나가고 잔상이 남는다 ─────────
K.hero('gwakjaeu', { arch: 'dash', c: ['#e0283a', '#3a0a12', '#ffd0c8'],
  base: { name: '홍의장군', tg: 'dir', len: 4, dash: true, fx: 'slash', ic: 'retreat', beats: [0.3],
    eff: [D(2.0, 0), { t: 'wDodge', n: 3, ctr: 0.8, dur: 12, expose: 0.15, to: 'self' }],
    desc: '붉은 옷자락을 휘날리며 직선 4칸을 번개처럼 지나가 벤다. 200%. 지나간 칸마다 붉은 잔상이 서서, 12초 동안 공격을 세 번 대신 맞고 80%로 되친다.' },
  aw: { name: '천강홍의', tg: 'dir', len: 5, dash: true, fx: 'slash', ic: 'retreat', beats: [0.3, 0.55, 0.85],
    eff: [D(0.75, 0), D(0.75, 1), D(0.86, 2), { t: 'wDodge', n: 4, ctr: 1, dur: 14, expose: 0.15, to: 'self', b: 2 }],
    desc: '붉은 잔상 넷이 함께 말을 달려 직선 5칸을 엇갈려 세 번 지나가고, 끝에 한 사람으로 겹치며 크게 벤다. 모두 235%. 14초 동안 공격을 네 번 피하고 100%로 되친다.' } });

// ───────── 사명대사: 맨주먹을 몰아친 뒤 가장 다친 아군 앞을 막아선다 ─────────
K.hero('samyeong', { arch: 'flurry', c: ['#c8a060', '#2a1a10', '#fff0d0'],
  base: { name: '승병의 주먹', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.2, 0.36, 0.56],
    eff: [D(0.8, 0), D(0.8, 1), D(1.0, 2), { t: 'wCover', dur: 10, k: 1.3, r: 3, b: 2 }],
    desc: '염주를 손목에 감고 왼 주먹, 오른 주먹, 두 손 바닥치기로 둘레 적을 몰아친다. 모두 260%. 친 뒤 몸을 돌려 10초 동안 3칸 안의 가장 다친 아군 하나가 받는 피해를 대신 받는다.' },
  aw: { name: '송운의 주먹', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.16, 0.3, 0.44, 0.58, 0.72, 0.98],
    eff: [D(0.57, 0), D(0.57, 1), D(0.57, 2), D(0.57, 3), D(0.57, 4), D(1.2, 5), { t: 'knock', n: 1, b: 5 }, { t: 'wCover', dur: 12, k: 1.3, r: 3, b: 5 }, { t: 'buff', s: 'def', p: 25, dur: 12, to: 'self', b: 5 }],
    desc: '흩어진 염주 알 하나하나가 주먹이 되어 둘레 적을 여섯 번 몰아치고, 바닥치기로 밀어낸다. 모두 405%. 12초 동안 가장 다친 아군의 피해를 대신 받고 내 방어 +25%.' } });

// ───────── 장금: 아군마다 한 상씩 밥상이 차려진다 ─────────
K.hero('janggeum', { arch: 'heal', c: ['#ffb07a', '#3a2418', '#fff4e0'],
  base: { name: '수라간의 손', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 1.5], wx: [{ k: 'busy', v: 3 }],
    eff: [{ t: 'heal', m: 0.9 }, { t: 'cleanse' }, { t: 'heal', m: 0.5, b: 1 }, { t: 'wMhp', p: 8, b: 1 }],
    desc: '앞치마를 두르고 칼질을 하면 아군 발치마다 작은 소반이 놓인다. 한 숟갈에 절반 넘게, 다 먹으면 나머지를 채우고 상태 이상을 푼다. 다음 싸움까지 최대 체력 +8%.' },
  aw: { name: '임금님의 밥상', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 1.0, 1.6], wx: [{ k: 'busy', v: 2 }],
    eff: [{ t: 'heal', m: 0.8 }, { t: 'cleanse' }, { t: 'heal', m: 0.6, b: 1 }, { t: 'heal', m: 0.5, b: 2 }, { t: 'wMhp', p: 12, b: 2 }, { t: 'buff', s: 'def', p: 15, dur: 12, b: 2 }],
    desc: '아군마다 아홉 첩 반상이 차려지고 마지막 그릇에서 금빛 김이 오른다. 세 번에 나눠 크게 채우고 상태 이상을 푼다. 다음 싸움까지 최대 체력 +12%, 방어 +15% (12초).' } });

// ───────── 정약용: 도르래 갈고리로 끌어모은 뒤 큰 바위를 떨어뜨린다 ─────────
K.hero('jeongyakyong', { arch: 'gather', c: ['#c8a46a', '#3a2a18', '#fff0c8'],
  base: { name: '거중기', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'meteor', ic: 'meteor', beats: [0.4, 1.0],
    eff: [D(2.2, 1, MAG), { t: 'wPullTo', r: 3, n: 2, b: 0 }, { t: 'gauge', v: -30, b: 1 }, { t: 'wWall', dur: 4, b: 1 }],
    desc: '나무 기둥 거중기가 서고 도르래의 밧줄 갈고리 넷이 날아가 둘레 3칸 적을 한가운데로 끌어당긴다. 다 모이면 큰 바위를 놓아 둘레 1칸에 220%, 게이지를 깎는다. 바위는 4초 동안 벽이 된다.' },
  aw: { name: '수원 화성', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'meteor', ic: 'meteor', beats: [0.4, 1.0, 1.4],
    eff: [D(1.4, 1, MAG), { t: 'wPullTo', r: 3, n: 2, b: 0 }, D(1.4, 2, MAG), { t: 'gauge', v: -40, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'wWall', dur: 5, b: 2 }],
    desc: '거중기 둘이 마주 서서 갈고리를 엇갈려 던져 끌어모으고, 성돌이 두 번 떨어진다. 둘레 1칸에 모두 280%, 게이지를 깎고 둔화. 바위는 5초 동안 벽이 된다.' } });

// ───────── 정평구: 비거가 떠올라 예고한 자리에 돌을 떨어뜨린다 ─────────
K.hero('jeongpyeonggu', { arch: 'fall', c: ['#b8946a', '#2a1e14', '#f0e4c8'],
  base: { name: '비거', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'quake', ic: 'gust', fall: { delay: 1.0 }, beats: [0.05, 0.27, 0.49],
    eff: [D(0.75, 0, MA), D(0.75, 1, MA), D(1.0, 2, MA), { t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2, b: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 2, b: 2 }],
    desc: '나무 날개를 단 수레가 덜컹이며 떠오른다. 땅에 그림자가 드리운 자리 둘레 1칸에 돌 셋이 차례로 떨어진다. 모두 225%. 둘레 2칸 아군에게 보호막(공격의 80%)을 씌우고 게이지 +20.' },
  aw: { name: '진주성의 하늘', tg: 'tile', rng: [2, 6], area: 'r1', fx: 'quake', ic: 'gust', fall: { delay: 1.0 }, beats: [0.05, 0.23, 0.41, 0.59, 0.95],
    eff: [D(0.52, 0, MA), D(0.52, 1, MA), D(0.52, 2, MA), D(0.52, 3, MA), D(1.23, 4, MA), { t: 'buff', s: 'shd', m: 1.1, stat: 'atk', dur: 12, to: 'ally', r: 3, b: 4 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 4 }],
    desc: '비거가 성벽 위를 크게 돌며 돌 넷을 흩뿌리고, 마지막에 매단 큰 바위를 통째로 떨어뜨린다. 모두 285%. 둘레 3칸 아군에게 보호막(공격의 110%), 게이지 +30.' } });

// ───────── 안용복: 고깃배를 태운 물결이 줄을 세 번 쓸어 밀어낸다 ─────────
K.hero('anyongbok', { arch: 'sweep', c: ['#5ab0e8', '#0a2a44', '#eaf8ff'],
  base: { name: '우리 바다다', tg: 'dir', len: 5, fx: 'water', ic: 'wave', beats: [0.3, 0.6, 0.9],
    eff: [D(0.566, 0, MA), D(0.566, 1, MA), D(0.849, 2, MA), { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'wet', dur: 10, b: 2 }],
    desc: '「여기는 우리 바다 말입니다!」 노를 들자 고깃배를 태운 물결이 직선 5칸을 밀려갔다 돌아오고 다시 밀려간다. 모두 180%, 2칸 밀어내고 젖게 합니다.' },
  aw: { name: '독도의 파도', tg: 'dir', len: 6, fx: 'water', ic: 'wave', beats: [0.4, 0.8, 1.2, 1.75],
    eff: [D(0.448, 0, MA), D(0.448, 1, MA), D(0.448, 2, MA), D(1.344, 3, MA), { t: 'knock', n: 3, b: 3 }, { t: 'status', s: 'wet', dur: 12, b: 3 }, { t: 'gauge', v: -40, b: 3 }],
    desc: '두 바위섬 앞에서 물결이 직선 6칸을 세 번 쓸고, 큰 파도가 배째로 덮칩니다. 모두 240%, 3칸 밀어내고 젖게 하며 게이지를 깎습니다. 우리 바다는 우리가 지킵니다!' } });

// ───────── 권율: 겨눈 자리에 돌담 산성이 솟고, 그 안의 적은 돌을 맞는다 ─────────
K.hero('gwonyul', { arch: 'field', c: ['#a89478', '#2a2218', '#f0e8d8'],
  base: { name: '행주산성', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'quake', ic: 'meteor', fall: { delay: 0.6 }, beats: [0.05, 0.35, 0.65],
    zone: { dur: 8, every: 2.5, to: 'foe', k: 'gw_zone', eff: [D(0.5, 0)] },
    eff: [D(0.52, 0), D(0.52, 1), D(0.56, 2), { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 2 }],
    desc: '창을 꽂으면 겨눈 자리 둘레 2칸에 낮은 돌담 산성이 솟고, 치마폭의 돌이 세 차례 쏟아져 모두 160%, 둔화. 산성은 8초 남아 그 안의 적에게 2.5초마다 돌이 날아가 50%. 둘레 2칸 아군의 방어 +20%.' },
  aw: { name: '행주대첩', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'quake', ic: 'meteor', fall: { delay: 0.6 }, beats: [0.05, 0.4, 0.75],
    zone: { dur: 12, every: 2.5, to: 'foe', k: 'gw_zone', eff: [D(0.5, 0)] },
    eff: [D(0.57, 0), D(0.57, 1), D(0.62, 2), { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 2, b: 2 }],
    desc: '돌담이 두 겹으로 높아지고 담 위에 백성의 그림자가 늘어서서 돌을 던진다. 돌이 세 차례 모두 175%, 둔화, 게이지 깎기. 산성은 12초 남아 2.5초마다 50%. 둘레 2칸 아군의 방어 +30%.' } });

// 큰 배와 전장에 남는 배는 같은 원화를 두 크기로 쓴다. 등판과 판옥선은 처음 한 번만 굽는다.
var ysHull, ysWing;
function ysPrint(wing) {
  if (wing ? ysWing : ysHull) return wing ? ysWing : ysHull;
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), i, j, x, y;
  var ink = '#101629', red = '#d33a27', gold = '#ffbf49', lit = '#fff3a5', oak = '#8b3b22', deep = '#472032';
  function r(c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
  if (wing) {
    cv.width = 15; cv.height = 13;
    r(ink, 6, 0, 2, 8); r(red, 2, 0, 5, 2); r(gold, 6, 0, 1, 2);
    r(ink, 3, 4, 9, 4); r('#34768d', 4, 4, 7, 1); r(ink, 2, 5, 11, 1);
    r(lit, 4, 6, 7, 1); r(red, 7, 6, 1, 1); r(ink, 0, 7, 15, 2);
    r(ink, 1, 9, 13, 2); r(ink, 3, 11, 9, 1); r(gold, 1, 8, 13, 1);
    r(oak, 2, 9, 11, 2); for (i = 3; i < 13; i += 4) r(ink, i, 9, 2, 1);
    r('#5edfe6', 2, 12, 11, 1); return ysWing = cv;
  }
  cv.width = 76; cv.height = 36;
  // 깃대와 꼬리가 갈라진 군기
  r(ink, 14, 1, 3, 22); r(gold, 15, 1, 1, 17); r(lit, 14, 0, 3, 2);
  r(ink, 5, 3, 10, 8); r(red, 4, 4, 10, 5); r('#ff7741', 3, 4, 10, 1);
  r(red, 1, 3, 4, 1); r('#ab2034', 2, 8, 11, 2); r(gold, 11, 4, 2, 5);
  // 검은 철판을 층층이 포개고 등성이에 쇠못을 박는다.
  r(ink, 8, 17, 49, 7); r(ink, 12, 13, 41, 6); r(ink, 17, 10, 31, 7); r(ink, 22, 8, 21, 3);
  for (j = 0; j < 3; j++) for (i = 0; i < 5 + j; i++) {
    x = 15 - j * 4 + i * 7; y = 10 + j * 4 + (i === 0 || i === 4 + j ? 2 : 0);
    r(['#4485a1','#25536e','#19324d'][j], x, y, 6, 4);
    r(['#aff9ff','#64c3ce','#337994'][j], x, y, 6, 1);
    r('#152b43', x + 1, y + 3, 4, 1);
    if (j !== 1) {
      r(ink, x + 2, y - 3, 3, 5); r('#7093ac', x + 3, y - 3, 1, 4);
      r('#ecffff', x + 2, y - 2, 1, 3); r('#afdfec', x + 3, y - 4, 1, 2);
    }
  }
  // 물에 닿는 밑판, 붉은 난간, 놋쇠 테를 두른 포문 여섯
  r(ink, 4, 21, 58, 7); r(ink, 6, 28, 54, 4); r(ink, 9, 32, 48, 4);
  r(oak, 6, 23, 54, 5); r(deep, 8, 28, 50, 3); r('#ba6430', 9, 30, 48, 1);
  r(deep, 11, 32, 44, 3); r(oak, 11, 32, 44, 1); r(red, 5, 22, 56, 2); r(gold, 5, 22, 56, 1);
  for (i = 0; i < 6; i++) {
    x = 9 + i * 8; r(ink, x, 24, 6, 6); r('#dc8136', x + 1, 24, 4, 5);
    r(gold, x + 1, 24, 4, 1); r(ink, x, 26, 6, 2); r(ink, x + 1, 25, 4, 4);
    r('#58768a', x + 1, 25, 4, 1); r(lit, x + 6, 25, 1, 1);
    r('#b67232', x + 5, 31, 2, 3);
  }
  // 용두의 뿔과 붉은 눈, 벌어진 입
  var pal = { b: ink, d: deep, r: red, o: oak, g: gold, w: lit };
  ['bb   b',' bgb bg     bb','  bgwbg   bbgb','   bgwwbbbggb',' bbbbggggwwgb','  bggwwwggggbb    bbb','   bogggbbggggbbbbgwb',' bbboggbwrbgggggggggb','  boggggbbbggggggbogb','   booggogggwwwwwwwwb','  bboggoggbbwbbbbbwbb','   boggoggbbrrobbbb','  boggooggbbrrrrobbb','  bogggoggbggggggggb',' bogggooggbbbbbbbbb',' boggggowb',' boggggob','bbogggoob','bgggggob','boooobb','bbbbb'].forEach(function (s, j) {
    for (var i = 0; i < s.length; i++) if (pal[s[i]]) r(pal[s[i]], 54 + i, 3 + j, 1, 1);
  });
  return ysHull = cv;
}

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, R = A.R, cap = A.cap, dot = A.dot, line = A.line;
  // 짚 분신: 삿갓 쓴 사람의 짚빛 실루엣. 테두리가 지푸라기처럼 삐죽하다 (보통은 부른 이의 모습으로 보인다)
  A.add('sk2_hg_straw', { g: 'pet', rim: '#e8c86a', draw: function (g, pose, step) {
    var S = '#d8b45a', S2 = '#8a6a2a', s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0;
    if (pose === 'die') { P(g, B([12, 60, 22, 55, 32, 54, 44, 55, 52, 60, 32, 62]), S2, 1, 0.3); for (var i = 0; i < 6; i++) line(g, [16 + i * 6, 58, 19 + i * 6, 52], S, 1); return; }
    A.lean(g, pose, 0.18, function () {
      P(g, cap(28, 44, 26 - s, 58, 3), S2, 1, 0.4); P(g, cap(36, 44, 38 + s, 58, 3), S2, 1, 0.4);
      P(g, V([22, 26, 42, 26, 40, 46, 24, 46]), S, 2, 0.8);
      for (var j = 0; j < 5; j++) line(g, [24 + j * 4, 28, 23 + j * 4, 45], S2, 0.8);
      P(g, B([30, 14, 34, 14, 36, 22, 28, 22]), S, 1.4, 0.6);
      P(g, V([12, 16, 32, 6, 52, 16, 40, 18, 24, 18]), S2, 2, 0.6);
      line(g, pose === 'atk' ? [40, 34, 60, 30] : [42, 30, 50, 12], '#e8e0c8', 2); });
  } });
  A.add('sk2_ys_ship', { g: 'pet', rim: '#7ac0e8', glow: function (g) { A.halo(g, 32, 50, 28, '#4a90c8', 0.25); }, draw: function (g, pose, step) {
    var bob = step === 1 ? -1 : step === 2 ? 1 : 0;
    g.save(); g.imageSmoothingEnabled = false;
    g.fillStyle = '#12618e'; g.fillRect(6, 57, 50, 4);
    if (pose === 'die') P(g, V([10, 60, 54, 60, 46, 52, 18, 52]), '#2a1c10', 1, 0.4);
    else g.drawImage(ysPrint(false), 0, 27 + bob, 64, 32);
    g.fillStyle = '#8efaff'; g.fillRect(4, 58, 14, 2); g.fillRect(42, 57, 16, 2); g.fillRect(22, 60, 14, 1); g.restore();
  } });
  // 약탕관: 숯불 화로 위의 둥근 흙빛 관. 뚜껑과 쑥빛 김
  A.add('sk2_hj_pot', { g: 'pet', rim: '#8ad08a', glow: function (g) { A.halo(g, 32, 48, 18, '#ff8a3a', 0.25); }, draw: function (g, pose, step) {
    g.translate(32, 60); g.scale(1.75, 1.75);
    hjPot(g, pose === 'die' ? -1 : step === 1 ? 1 : 0);
  } });
})();

if (!X || !U) return;
// 판이 끝나면 (sim.result) 남은 수명이 있어도 그리지 않는다 (tools/t_impactend.js)
function kind(name, spec) { var d = spec.src = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame;
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function lineTo(g, P, c, w, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function S(id, big) { return DS.SKILLS[DS.wiUlt(id, big)]; }
function last(id, big) { var B = S(id, big).beats; return B[B.length - 1]; }
function open(c, col, dur, sfx) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.dim(dur).castPose(col).sfx(sfx || 'magic'); }
function both(id, fn) { [false, true].forEach(function (big) { K.reg(id, big, fn(big)); }); }

// ── 홍길동 (이어받은 바퀴에 새로 그림): 큰 보름달이 뜨고, 던진 짚 인형이 펑 하며 삿갓 쓴 그림자가 된다 → 박자마다 그림자가 동쪽 끝에서, 서쪽 끝에서 번쩍 나타나 적 사이를 가로지르며 금빛 칼빛을 긋는다 → 마지막에는 달에서 진짜가 곧장 떨어지며 하늘과 땅을 십자로 가른다
//    → 땅에 달아오른 칼자국이 남고 짚과 달빛이 오래 흩날린다 ──
var HG = { y: '#ffcf4a', yd: '#9a6210', yl: '#fff6d0', k: '#14101c', b: '#2c3c78' };
function hgHat(g, run) {      // 삿갓 쓴 그림자 (얼굴 없음): 푸른 도포 자락과 긴 띠가 바람에 날리고, 환한 칼을 앞으로 겨눈다
  var B = K.B5, w = run || 0; B.rib(g, [[-3, -15], [-16, -13 + 2 * sin(w)], [-27, -17 + 4 * sin(w + 1)], [-37, -12 + 5 * sin(w + 2)]], function (z) { return 2.6 * (1 - 0.6 * z); }, [HG.k, '#e83a2a', '#ff9a80'], 1); g.lineJoin = 'round'; B.rib(g, [[3, -6], [9, 0], [14, 3]], function (z) { return 3.6 - z; }, [HG.k, '#3a4888', null], 1); B.rib(g, [[-3, -6], [-11, -3], [-18, 2]], function (z) { return 3.6 - z; }, [HG.k, '#2a3468', null], 1); g.beginPath(); g.moveTo(-5, -23); g.lineTo(6, -23); g.quadraticCurveTo(9, -14, 9, -5); g.quadraticCurveTo(0, -1, -8, -3); g.quadraticCurveTo(-18, 0 + 2 * sin(w), -25, -6); g.quadraticCurveTo(-13, -10, -8, -16); g.closePath(); g.strokeStyle = HG.yl; g.lineWidth = 3; g.stroke(); g.strokeStyle = HG.k; g.lineWidth = 1.6; g.stroke(); g.fillStyle = HG.b; g.fill(); g.fillStyle = '#6a80d0'; g.beginPath(); g.moveTo(-3, -22); g.lineTo(2, -22); g.quadraticCurveTo(3, -12, 0, -4); g.quadraticCurveTo(-8, -3, -17, -6); g.quadraticCurveTo(-8, -10, -5, -16); g.fill(); B.rib(g, [[4, -20], [12, -17], [15, -13]], function () { return 3.8; }, [HG.k, '#4458a8', '#8aa0e8'], 1); B.rib(g, [[14, -13], [32, -21], [47, -28]], function (z) { return 2.5 * (1 - z * 0.8); }, [HG.k, '#dfeaff', '#ffffff'], 1); B.rib(g, [[9, -11], [15, -13.4]], function () { return 1.8; }, [HG.k, HG.y, null], 1); g.fillStyle = HG.k; g.beginPath(); g.arc(1, -26, 4.4, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-14, -27); g.lineTo(2, -39); g.lineTo(17, -26); g.quadraticCurveTo(2, -22.6, -14, -27); g.closePath(); g.strokeStyle = HG.k; g.lineWidth = 2.6; g.stroke(); g.fillStyle = HG.yd; g.fill(); g.fillStyle = HG.y; g.beginPath(); g.moveTo(-12.6, -27.4); g.lineTo(2, -38.4); g.lineTo(4, -26); g.quadraticCurveTo(-4, -25, -12.6, -27.4); g.fill(); g.strokeStyle = HG.yl; g.lineWidth = 1; g.beginPath(); g.moveTo(-11, -28); g.lineTo(1.6, -37.6); g.stroke(); }
kind('hg_poof', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 짚 분신이 서는 자리: 짚 인형이 날아와 펑
  var G = K.G, w = V.vu[p.uid]; if (!G || (w && (w.gone || (w.u && w.u.dead)))) return; var q = (f - 0.25) / 0.75, k;
  if (f < 0.25) { k = f / 0.25; g.save(); g.translate(x, y - 6 - 40 * (1 - k) * (1 - k)); g.rotate(k * 9); g.fillStyle = HG.k; g.fillRect(-3, -5, 6, 10); g.fillStyle = HG.y; g.fillRect(-2.2, -4.2, 4.4, 8.4); g.fillStyle = HG.yd; g.fillRect(-2.2, -0.8, 4.4, 1.4); g.restore(); return; }
  if (q < 0.3) G.glow(g, x, y - 8, 16, HG.yl, (1 - q / 0.3) * 0.8);
  G.puff(g, x, y - 7, q, (p.sd || 1) + 2, '#f4ecd8', 0.9, { n: V.lite ? 5 : 8, r: 18, s: 9, rise: 10 });
  G.ring(g, x, y + 4, 5 + 18 * out(q), HG.y, (1 - q) * (1 - q), { w: 2 });
  if (!V.lite) G.debris(g, x, y - 6, q, (p.sd || 1) + 5, HG.y, { n: 7, r: 20, h: 16, s: 1.8, dark: HG.yd });
} });
kind('hg_hat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 그림자들: 짚 인형이 떨어져 펑 하고 서고, 제 차례가 오면 사라진다 (한 조각이 모두)
  var G = K.G, B = K.B5; if (!G || !B) return; var P = p.pts, t = p.t, j; for (j = 0; j < P.length; j++) { var q = P[j], s = q[0] > x ? -1 : 1, t1 = t - j * 0.03, go = q[2] != null ? t - q[2] : -1; if (t1 < 0) continue; if (t1 < 0.13 && !V.calmN) { var k = t1 / 0.13; g.save(); g.translate(q[0], q[1] - 8 - 130 * (1 - k)); g.rotate(k * 11); g.scale(1.5, 1.5); B.rib(g, [[0, -7], [0, 7]], function () { return 3; }, [HG.k, HG.y, HG.yl], 1); B.rib(g, [[-6, -2], [6, -2]], function () { return 1.9; }, [HG.k, HG.y, null], 1); g.restore(); continue; } var e = (t1 - 0.13) / 0.35; if (e < 1 && !V.calmN) G.puff(g, q[0], q[1] - 6, e, j + 3, '#fff4dc', 0.95, { n: 6, r: 24, s: 10, rise: 9 }); if (go < 0.05) { g.save(); g.translate(q[0], q[1] + 7); g.scale(s * 0.95, 0.95); g.globalAlpha *= u01((p.dur - t) / 0.3); G.soft(g, 0, 1, 15, HG.k, 0.6, 0.4); G.glow(g, 0, -16, 28, HG.y, 0.35); hgHat(g, time * 7 + j); g.restore(); } else if (go < 0.4 && !V.calmN) { G.puff(g, q[0], q[1] - 8, go / 0.4, j + 9, HG.y, 0.8, { n: 5, r: 18, s: 7, rise: 8 }); } }
} });
kind('hg_flash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 번쩍: 화면 끝에서 끝까지 가로지르는 그림자와 길고 굵은 칼빛. 맞은 자리마다 초승달 하나
  var G = K.G, B = K.B5; if (!G || !B) return; var P2 = p.pts || [], j, t = p.t, Q = B.scr(V), a = 1 - u01((t - 0.1) / 0.24), n = P2.length; if (!n) return; if (!p.fin) { var cx = 0, cy = 0; for (j = 0; j < n; j++) { cx += P2[j][0] / n; cy += P2[j][1] / n; } cx = x + cx * 16; cy = y + cy * 16 - 6; var s = p.i % 2 ? -1 : 1, tl = [-0.22, 0.3, 0.06, -0.42, 0.46, -0.1][p.i % 6], R = 128, hd = V.calmN ? 1 : u01((t + 0.05) / 0.1), c = cos(tl) * s, d = sin(tl), X0 = cx - c * R, Y0 = cy - d * R, hx = X0 + c * 2 * R * hd, hy = Y0 + d * 2 * R * hd; if (!V.calmN) { B.rib(g, [[X0 + c * 2 * R * u01((t - 0.06) / 0.25), Y0 + d * 2 * R * u01((t - 0.06) / 0.25)], [(X0 + hx) / 2, (Y0 + hy) / 2 - 5], [hx, hy]], function (z) { return 8 * sin(PI * (0.06 + 0.9 * z)); }, [HG.yd, HG.y, '#fffbe8'], a * 0.95); B.rib(g, [[X0, Y0 + 13], [hx, hy + 9]], function (z) { return 3 * z; }, [HG.b, '#6a90ff', '#ffffff'], a * 0.8, 1); } g.save(); g.globalAlpha *= a; g.translate(hx, hy + 19); g.scale(s * 1.2, 1.2); g.rotate(tl * s * 0.6); hgHat(g, time * 20); g.restore(); }
  for (j = 0; j < n; j++) { var px = x + P2[j][0] * 16, py = y + P2[j][1] * 16 - 6, an = P2[j][2], q = u01(t / 0.3), sd = j % 2 ? 1 : -1; if (!V.calmN) B.rib(g, B.tr(function (u) { var b = an + sd * 2.8 * (u - 0.5), r = 24 + 9 * out(q); return [px + cos(b) * r - cos(an) * 12, py + sin(b) * r - sin(an) * 12]; }, q * 0.6, Math.min(1, t / 0.06 + 0.1), 14), function (z) { return 3.2 * B.drop(z); }, [HG.yd, HG.y, '#ffffff'], a * 0.6, 1); if (q < 1) G.flare(g, px, py, (p.fin ? 27 : 19) * (1 - q), '#ffffff', 1, an); for (var i = 0; i < 4; i++) B.rib(g, [[px + cos(i * 1.6 + an) * 30 * out(q), py + sin(i * 1.6 + an) * 22 * out(q) + 12 * q * q], [px + cos(i * 1.6 + an) * 38 * out(q), py + sin(i * 1.6 + an) * 28 * out(q) + 12 * q * q]], function () { return 0.9; }, [HG.yd, HG.y, null], 1 - q); }
} });
kind('hg_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마지막 한 칼: 달에서 곧장 떨어지는 진짜와, 하늘과 땅을 가르는 십자 칼빛
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fl = V.calmN ? 1 : u01((t + 0.04) / 0.08), a = 1 - u01((t - 0.3) / 0.3), i, q, top = B.scr(V).y0 - 10, R = p.big ? 150 : 120, hy = y - 2 - 130 * (1 - fl * fl); if (!V.calmN) { B.rib(g, [[x, top], [x, (top + y) / 2], [x, y + 7]], function (z) { return (p.big ? 17 : 13) * (0.25 + 0.75 * z) * a; }, [HG.yd, HG.y, '#ffffff'], a, 1); var k = u01((t - 0.04) / 0.07); for (i = -1; i <= 1; i += 2) B.rib(g, [[x - R * k, y - i * R * 0.34 * k], [x, y], [x + R * k, y + i * R * 0.34 * k]], function (z) { return 8 * sin(PI * z) * a; }, [HG.yd, i < 0 ? HG.y : '#7aa0ff', '#ffffff'], a, 1); if (t > 0.03) B.blast(g, x, y, p.big ? 44 : 37, u01((t - 0.03) / 0.55), 7, null, V.lite ? 7 : 13); for (i = 0; i < 3; i++) { q = u01((t - 0.03 - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y + 7, 12 + 114 * out(q), i === 1 ? '#ffffff' : HG.y, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } } g.save(); g.globalAlpha *= 1 - u01((t - 0.5) / 0.3); g.translate(x - 4, hy + 11); g.scale(1.25, 1.25); g.rotate(fl < 1 ? 0.9 : 0.12); hgHat(g, time * 9); g.restore();
} });
kind('hg_land', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 달과 안개, 벨 때마다 땅에 남는 칼자국, 끝에는 금과 흩날리는 짚
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, a = Math.min(1, t * 6) * u01((p.dur - t) / 0.9), i, cx = p.cx, cy = p.cy, C = p.cuts || [], cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 2.2) : 1, tm = V.calmN ? 0 : time, mk = V.calmN ? 1 : G.back(u01(t / 0.3)), my = cy - 94; g.globalAlpha *= a; G.glow(g, cx, my, 88 * mk, HG.yl, 0.5); g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(cx, my, 40 * mk, 0, TAU); g.fill(); g.fillStyle = '#fffbe4'; g.beginPath(); g.arc(cx - 3, my - 4, 34 * mk, 0, TAU); g.fill(); g.fillStyle = 'rgba(232,200,120,0.5)'; [[-13, -7, 7], [10, 8, 9], [11, -16, 5], [-8, 15, 5]].forEach(function (q) { g.beginPath(); g.arc(cx + q[0] * mk, my + q[1] * mk, q[2] * mk, 0, TAU); g.fill(); }); for (i = 0; i < 4; i++) B.rib(g, B.tr(function (u) { return [cx - 78 + 156 * u + 12 * sin(tm * 0.5 + i * 2), my + 12 + 9 * i + 3 * sin(u * 7 + tm + i)]; }, 0, 1, 14), function (z) { return 5 * sin(PI * z); }, ['#5a5478', '#c8c0d8', null], 0.55); G.soft(g, cx, cy + 7, 74, '#14100c', 0.6, 0.5);
  for (i = 0; i < C.length; i++) { var k = V.calmN ? 1 : out(u01((t - C[i][4]) / 0.1)), L = C[i][3] * 1.5, c = cos(C[i][2]), s = sin(C[i][2]) * 0.5, x0 = C[i][0] - c * L, y0 = C[i][1] + 7 - s * L; B.rib(g, [[x0, y0], [x0 + c * L * k, y0 + s * L * k], [x0 + c * 2 * L * k, y0 + s * 2 * L * k]], function (z) { return 4.4 * sin(PI * z) + 0.3; }, ['#3a2610', '#120a04', null], 0.9); B.rib(g, [[x0, y0], [x0 + c * L * k, y0 + s * L * k], [x0 + c * 2 * L * k, y0 + s * 2 * L * k]], function (z) { return 1.9 * sin(PI * z); }, ['#ff9a1a', HG.y, HG.yl], cool, 1); } if (fin < 0) return; var k5 = V.calmN ? 1 : out(u01(fin / 0.14)); for (i = -1; i <= 1; i += 2) { var X5 = B.tr(function (u) { var v = u * 2 - 1; return [p.fx + v * 96 * k5, p.fy + 8 + i * v * 37 * k5 + 9 * (1 - v * v)]; }, 0, 1, 24); B.rib(g, X5, function (z) { return 7.5 * Math.sqrt(sin(PI * z)) + 0.3; }, ['#3a2610', '#120a04', null], 0.95); B.rib(g, X5, function (z) { return 2.6 * sin(PI * z) + 0.2; }, ['#ff9a1a', HG.y, HG.yl], cool, 1); } for (i = 0; i < 7; i++) { var a5 = i * 0.9 + 0.45, d5 = 40 + 22 * hs(i, 3), bx5 = p.fx + cos(a5) * d5, by5 = p.fy + 9 + sin(a5) * d5 * 0.5, h5 = (11 + 7 * hs(i, 5)) * k5; for (var j5 = -3; j5 <= 3; j5++) { var lean = 3 * (hs(i, 9) - 0.5), tp = by5 - h5 * 1.25 + Math.abs(j5) * 1.5 + 2 * hs(j5 + 4, i); B.rib(g, [[bx5 + j5 * 1.9, by5 + 1], [bx5 + j5 * 0.7 + lean * 0.4, by5 - h5 * 0.55], [bx5 + j5 * 2.5 + lean, tp]], function (z) { return 1.1 * (1 - 0.45 * z); }, ['#4a3414', j5 % 2 ? '#a88848' : '#c8ac68', j5 === 0 ? '#e0cc94' : null], 1); g.fillStyle = '#8a6a30'; g.beginPath(); g.ellipse(bx5 + j5 * 2.5 + lean, tp - 1, 1.1, 2.3, j5 * 0.2, 0, TAU); g.fill(); } for (j5 = 0; j5 < 2; j5++) B.rib(g, [[bx5 - 3.4, by5 - h5 * 0.5 - j5 * 2.4], [bx5, by5 - h5 * 0.5 + 1 - j5 * 2.4], [bx5 + 3.6, by5 - h5 * 0.5 - j5 * 2.4]], function () { return 1; }, ['#3a2810', '#7a5a2c', null], 1); } if (V.calmN) return;      // 달빛 십자 칼자국과 꽂힌 짚단 var Q = B.scr(V); for (i = 0; i < (V.lite ? 9 : 24); i++) { var v = (t * (0.18 + 0.13 * hs(i, 3)) + hs(i, 5)) % 1, X = Q.x0 + Q.w * hs(i, 7) + 16 * sin(t * 1.7 + i), Y = Q.y0 + (cy + 46 - Q.y0) * v, an = 1.2 * sin(t * 2 + i) + i; B.rib(g, [[X - cos(an) * 6, Y - sin(an) * 6], [X + cos(an) * 6, Y + sin(an) * 6]], function () { return 0.9; }, [HG.yd, HG.y, null], Math.min(1, fin * 3, v * 7, (1 - v) * 5)); }
} });
both('honggildong', function (big) { var B = S('honggildong', big).beats, L = B[B.length - 1];
  return { motion: big ? '짚 인형 일곱을 뿌려 사방에서 베기' : '짚 인형 둘을 던져 양 끝에서 베기',
    cast: function (c) { open(c, '#e8c86a', L + 1.6, 'swoosh'); var n = big ? 7 : 2, i, P = [], s = c.u && c.u.face < 0 ? -1 : 1, an;
      if (c.lite) n = Math.min(4, n); for (i = 0; i < n; i++) { an = big ? i / n * TAU + 0.3 : i * PI; P.push([c.cx * 16 + 8 + cos(an) * (big ? 62 : 58), c.cy * 16 + 4 + sin(an) * 34, null]); } P.sort(function (a, b) { return a[1] - b[1]; });
      c.hgL = c.fx('hg_land', { x: c.cx, y: c.cy, cx: c.cx * 16 + 8, cy: c.cy * 16 + 4, big: big, cuts: [], dur: L + 4.2 }); c.hgH = c.fx('hg_hat', { x: c.cx, y: c.cy, pts: P, dur: L + 0.5 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '서에 번쩍!' : '동에 번쩍!', s: s, dur: 0.8 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.hgL) c.hgL.t = c.hgL.dur; if (c.hgH) c.hgH.t = c.hgH.dur; },
    beat: function (c, i, last2) { var k = 0, P2 = []; c.hits(function (tx, ty) { k++; P2.push([tx, ty, (k % 2 ? 0.5 : -0.5) + i * 1.1, i + k]); }, 6);
      if (c.hgH) { if (last2) c.hgH.pts.forEach(function (q) { if (q[2] == null) q[2] = c.hgH.t; }); else if (c.hgH.pts[i % c.hgH.pts.length]) c.hgH.pts[i % c.hgH.pts.length][2] = c.hgH.t; }
      if (P2.length) { var x0 = P2[0][0], y0 = P2[0][1], sx = 0, sy = 0; P2.forEach(function (q) { sx += q[0] / P2.length; sy += q[1] / P2.length; }); c.fx('hg_flash', { x: x0, y: y0, fin: last2, i: i, pts: P2.map(function (q) { return [q[0] - x0, q[1] - y0, q[2], q[3]]; }), dur: 0.36 });
        if (c.hgL) P2.slice(0, 3).forEach(function (q) { if (c.hgL.cuts.length < 14) c.hgL.cuts.push([q[0] * 16 + 8, q[1] * 16 + 4, q[2], last2 ? 30 : 22, c.hgL.t]); });
        if (last2) { c.fx('hg_drop', { x: sx, y: sy, big: big, dur: 0.85 }); if (c.hgL) { c.hgL.fat = c.hgL.t; c.hgL.fx = sx * 16 + 8; c.hgL.fy = sy * 16 + 4; } } }
      if (!last2) { c.sfx('swoosh').shake(0.16).stop(0.02); K.G.buzz(c, 18); return; }
      c.sfx('slash').boom('slam').flash(HG.yl, 0.07).wash(HG.y, 0.05, 0.6).shake(big ? 0.46 : 0.38).stop(0.07); K.G.buzz(c, [60, 30, 120]); c.at(0.22, function (c2) { c2.shake(0.17); }); } };
});

// ── 이순신: 포격은 실제 박자에서만 터지고, 배와 학익진은 체력 표시 뒤에 둔다. ──
//   8.9.29 뒤 다듬기: 바다가 먼저 줄을 따라 깔리고 (ys_sea), 북이 울리고 (ys_drum), 포탄이 포물선으로 날아가 (ys_balls)
//   박자에 물기둥으로 터지고 (ys_shot), 포연이 천천히 걷힌다 (ys_smoke). 거북선과 판옥선의 그림은 그대로 쓴다. 붓은 sk2_gfx.js 의 K.G
function ysFire(g, x, y, h) {
  g.fillStyle = '#f64a1c'; g.fillRect(x - h, y - 1, 2 * h, 3); g.fillRect(x - 2, y - h, 4, h + 3);
  g.fillStyle = '#ffbb34'; g.fillRect(x - 1, y - h, 2, h + 2); g.fillRect(x - 3, y - 1, 6, 2);
  g.fillStyle = '#fff7cc'; g.fillRect(x - 1, y - 2, 2, 4);
}
// 줄을 따라 깔리는 바다: 검푸른 깊은 물 · 옥빛 얕은 물 · 흰 물마루. 가장자리는 풀어서 땅에 스민다. 끝난 뒤 천천히 빠진다
kind('ys_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var G = K.G, t = f * p.dur, calm = V.calmN, low = calm || V.lite || V.fxK < 1, grow = calm ? 1 : out(t / 0.5), a = Math.min(1, t / 0.18) * u01((p.dur - t) / 1.3);
  var ca = cos(p.a), sa = sin(p.a), n = Math.ceil(p.len / 9), w = p.big ? 33 : 28, i, q, px, py, d, lat, al, ww;
  if (!(a > 0)) return;
  if (grow > 0.995 && K.w3) {      // 다 퍼진 물은 한 장으로 구워 두고 쓴다 (번짐 서른 장을 겹치던 자리)
    var bx = p.len + w * 2 + 90, dx = p.qx - x, dy = p.qy - y; if (!p.bk) p.bk = K.w3.bake('ys_sea' + [Math.round(p.a * 50), Math.round(p.len), w, Math.round(dx), Math.round(dy)].join('_'), bx * 2, bx * 2, bx, bx, function (q2) { var j; q2.scale(1, 1);
      G.soft(q2, dx, dy + 2, 78, '#04213a', 0.9, 0.5); for (j = 0; j <= n; j++) G.soft(q2, ca * j / n * p.len, 4 + sa * j / n * p.len, w * 1.9, '#04213a', 0.8, 0.62); for (j = 0; j <= n; j++) G.soft(q2, ca * j / n * p.len, 4 + sa * j / n * p.len, w * 1.25, '#0e6fa3', 0.7, 0.55); G.soft(q2, dx, dy + 2, 52, '#0e6fa3', 0.7, 0.45); });
    K.w3.put(g, p.bk, x, y, 1, 1, a);
  } else {
  G.soft(g, p.qx, p.qy + 2, 78 * grow, '#04213a', a * 0.9, 0.5);                                   // 배가 뜬 물
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow + 0.01) break; G.soft(g, x + ca * q * p.len, y + 4 + sa * q * p.len, w * 1.9, '#04213a', a * 0.8, 0.62); }
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow + 0.01) break; G.soft(g, x + ca * q * p.len, y + 4 + sa * q * p.len, w * 1.25, '#0e6fa3', a * 0.7, 0.55); }
  G.soft(g, p.qx, p.qy + 2, 52 * grow, '#0e6fa3', a * 0.7, 0.45);
  }
  // 물마루: 줄을 따라 앞으로 밀려가는 짧은 물결. 포가 터진 뒤에는 더 빨리 달린다
  g.lineCap = 'round';
  for (i = 0; i < (low ? 9 : 20); i++) {
    q = (hs(i, 3) + (calm ? 0 : t * (0.16 + 0.1 * hs(i, 4)))) % 1; if (q > grow) continue;
    lat = (hs(i, 5) - 0.5) * w * 1.25; d = q * p.len; px = x + ca * d - sa * lat; py = y + 4 + sa * d + ca * lat * 0.6; ww = 4 + 5 * hs(i, 6); al = a * sin(PI * q) * (0.5 + 0.5 * hs(i, 7));
    g.globalAlpha = al * 0.55; g.strokeStyle = '#4fd0ee'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(px - ww, py + 1); g.quadraticCurveTo(px, py - 2.4, px + ww, py + 1); g.stroke();
    g.globalAlpha = al; g.strokeStyle = '#eaffff'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(px - ww * 0.7, py); g.quadraticCurveTo(px, py - 2.6, px + ww * 0.7, py); g.stroke();
  }
  // 물 위의 잔빛
  if (!low) for (i = 0; i < 8; i++) { q = hs(i, 11); if (q > grow) continue; lat = (hs(i, 12) - 0.5) * w; G.glow(g, x + ca * q * p.len - sa * lat, y + 4 + sa * q * p.len + ca * lat * 0.6, 5, '#9ff0ff', a * 0.5 * (0.5 + 0.5 * sin(t * 5 + i * 2.1)), 0.5); }
  g.globalAlpha = 1;
} });
// 북: 쓰는 이 곁의 큰북. 울릴 때마다 가죽이 떨리고 소리의 고리가 퍼진다
kind('ys_drum', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var G = K.G, t = f * p.dur, a = fade(f, 0.1, 0.25), i, dt, kick = 0, bx = x - p.s * 13, by = y + 9, k;
  for (i = 0; i < p.hit.length; i++) { dt = t - p.hit[i]; if (dt >= 0 && dt < 0.5) { if (dt < 0.16) kick = Math.max(kick, 1 - dt / 0.16); if (!V.calmN) G.ring(g, bx, by - 5, 5 + 34 * out(dt / 0.5), '#ffe6a0', a * (1 - dt / 0.5) * 0.6, { w: 2.2 * (1 - dt / 0.5) + 0.5, sq: 0.55 }); } }
  k = V.calmN ? 1 : G.back(u01(t / 0.16));
  G.shadow(g, bx, by + 2, 9, 0.35 * a);
  g.globalAlpha = a; g.translate(bx, by); g.scale(k * 0.72, k * 0.72);
  g.fillStyle = '#3a2418'; g.fillRect(-7, -1, 2, 5); g.fillRect(5, -1, 2, 5); g.fillRect(-8, 3, 16, 1.6);                          // 북틀
  g.fillStyle = '#14101a'; g.beginPath(); g.ellipse(0, -7, 8.6 + kick, 7.6 + kick * 0.6, 0, 0, TAU); g.fill();
  g.fillStyle = '#7d1a1c'; g.beginPath(); g.ellipse(0, -7, 7.6 + kick, 6.6 + kick * 0.6, 0, 0, TAU); g.fill();                    // 붉은 북통
  g.fillStyle = '#c8362c'; g.beginPath(); g.ellipse(-0.6, -7.6, 6.6, 5.6, 0, 0, TAU); g.fill();
  g.fillStyle = '#e8c878'; g.beginPath(); g.ellipse(0, -7, 5.2 + kick * 0.5, 4.4 + kick * 0.4, 0, 0, TAU); g.fill();              // 가죽
  g.fillStyle = '#fff4d0'; g.beginPath(); g.ellipse(-1, -8, 3.4, 2.6, 0, 0, TAU); g.fill();
  g.fillStyle = '#ffd25a'; for (i = 0; i < 8; i++) g.fillRect(cos(i / 8 * TAU) * 6.4 - 0.5, -7 + sin(i / 8 * TAU) * 5.5 - 0.5, 1, 1);      // 놋쇠 못
  g.strokeStyle = '#14101a'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(9, -15 + kick * 5); g.lineTo(2.5, -9 + kick * 1.5); g.stroke();
  g.strokeStyle = '#e8d4a8'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(9, -15 + kick * 5); g.lineTo(2.5, -9 + kick * 1.5); g.stroke();
  g.fillStyle = '#d33a27'; g.fillRect(1.6, -10 + kick * 1.5, 2, 2);                                                                 // 북채 끝의 붉은 솜
  g.globalAlpha = 1;
} });
// 학익진의 자리: 가운데를 감싸는 굽은 날개. 화면 폭 안에 넣는다
function ysWingAt(V, x, y, i, j) {
  var cam = V.cam, span = cam && V.W && V.k ? V.W / V.k : 0, rx = span ? Math.min(82, span / 2 - 9) : 82, an = (0.16 + 0.68 * (i + 0.5) / 6) * PI / 2;
  var cx = span ? Math.max(cam.x + rx + 9, Math.min(x, cam.x + span - rx - 9)) : x, top = cam ? Math.max(cam.y + 15, y - 58) : y - 58;
  return [cx + j * rx * sin(an), top + 40 * (1 - cos(an))];
}
kind('ys_ship', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var G = K.G, t = f * p.dur, a = fade(f, 0.07, 0.3), calm = V.calmN, low = calm || V.lite || V.lowFx || V.fxK < 1;
  var dt = p.fire == null ? 9 : t - p.fire, kick = calm ? 0 : u01(1 - dt / 0.27) * out(dt / 0.06);
  var k = p.big ? 0.85 : 0.79, s = p.s, i, j, q, u, v, w, h, P;
  var cam = V.cam, span = cam && V.W && V.k ? V.W / V.k : 0;
  g.imageSmoothingEnabled = false;
  if (p.big) {
    // 양쪽 여섯 척씩 학의 날개처럼 굽혀 펼친다. 바깥 배일수록 앞으로 나와 줄을 감싼다.
    p.fl = [];
    for (i = 0; i < 6; i++) {
      q = calm ? 1 : out((t - i * 0.05) / 0.42);
      for (j = -1; j <= 1; j += 2) {
        P = ysWingAt(V, x, y, i, j); u = Math.round(P[0] + j * 26 * (1 - q)); v = Math.round(P[1] - 8 * (1 - q) + (calm ? 0 : sin(t * 5 + i * 1.7 + j)) * 0.8 - 1.5 * kick);
        p.fl.push([u, v - 5]);
        g.globalAlpha = a * q * 0.55; g.fillStyle = '#0a345a'; g.fillRect(u - 10, v - 1, 20, 3);
        g.globalAlpha = a * q;
        g.drawImage(ysPrint(true), u - 7, v - 12);
        g.fillStyle = '#d6faff'; g.fillRect(u - 9, v, 5, 1); g.fillRect(u + 4, v, 5, 1);
        if (!calm && dt < 0.16) ysFire(g, u, v - 5, p.fin ? 5 : 4);
        else if (!low && dt < 0.35) { g.globalAlpha *= 1 - dt / 0.35; g.fillStyle = '#e0fdff'; g.fillRect(u - 3, v - 8 - dt * 15, 6, 2); }
      }
    }
  }
  // 먼저 물을 가르며 들어온다. 끝 박자는 용두가 파도를 뚫고 한 번 더 나간다.
  var rt = p.ram == null ? -1 : t - p.ram, ram = rt >= 0 && !calm ? out(rt / 0.2) * (1 - 0.4 * u01((rt - 0.5) / 0.8)) : 0, bob = calm ? 0 : sin(t * 7);
  var coast = calm ? 0 : (1 - out(t / 0.59)) * 66, far = p.big ? 24 : 15;
  var cx = x - s * (coast + 4 * kick) + ram * p.dx * far, cy = y + 35 + bob + 2 * kick + ram * (p.dy * far * 0.6 - 2);
  if (span) {
    cx = Math.max(cam.x + 32 - coast, Math.min(cx, cam.x + span - 32 + coast));
    cy = Math.min(cy, cam.y + V.H / V.k - 8);
  }
  p.cxs = cx; p.cys = cy; p.ks = k;
  g.translate(cx, cy); g.scale(s * k, k);
  g.globalAlpha = a * 0.76; g.fillStyle = '#0a345a'; g.fillRect(-49, -2, 86, 6); g.fillRect(-36, 3, 65, 3);
  g.globalAlpha = a; g.drawImage(ysPrint(false), -38, -36);
  // 포문은 고물에서 이물 순서로 열고 반동이 가라앉으면 닫는다.
  for (i = 0; i < 6; i++) {
    u = -26 + i * 8; q = dt - i * 0.014;
    if (t < 0.19 + i * 0.05) { g.fillStyle = '#a7522b'; g.fillRect(u - 2, -11, 4, 4); }
    if (q < 0 || q > 0.37) continue;
    if (calm || q < 0.14) {
      g.fillStyle = '#ffb23b'; g.fillRect(u - 2, -10, 4, 2);
      if (!calm) { ysFire(g, u, -9, (p.fin ? 8 : 5) * (1 - q * 3)); G.glow(g, u, -10, 9, '#ffb23b', 0.8 * (1 - q / 0.14)); }
    } else if (!low) {
      g.globalAlpha = a * (0.37 - q) * 3; g.fillStyle = '#caf1ff'; g.fillRect(u - 3, -9 - q * 18, 6, 4); g.globalAlpha = a;
    }
  }
  // 용두에 모이는 불빛 (끝 박자 앞의 숨 고르기)과 끝 박자의 불
  if (p.chg != null && t >= p.chg && rt < 0.3 && !calm) { q = u01((t - p.chg) / 0.3); G.orb(g, 37, -22, 2.5 + 4.5 * q, '#ffb23b', a * q * (rt < 0 ? 1 : 1 - rt / 0.3)); }
  if (!calm && rt >= 0 && rt < 0.21) ysFire(g, 37 + rt * 30, -21, 8 - 16 * rt);
  if (!low) for (i = 0; i < 3; i++) {
    q = (i / 3 + t * 1.6) % 1; w = 2 + q * 5;
    g.globalAlpha = a * (1 - q) * 0.8; g.fillStyle = '#d6faff'; g.fillRect(36 + 7 * q, -22 - 12 * q, w, w);
  }
  // 얇은 물결은 선미로 흘려 보내고 뱃머리에는 앞으로 갈라지는 두 갈래 포말을 세운다.
  for (i = 0; i < (low ? 8 : 16); i++) {
    q = (i * 0.31 + (calm ? 0 : t * 1.5)) % 1;
    u = 25 - q * 78; v = 1 + i % 5;
    g.globalAlpha = a * Math.min(1, (1 - q) * 3);
    g.fillStyle = i % 2 ? '#2dafd4' : '#1679ad'; g.fillRect(u - 8, v - 3, 13, 3);
    g.fillStyle = '#b9ffff'; g.fillRect(u - 5, v - 4, 8, 1.4);
  }
  var crest = 6 + ram * 9 + kick * 6;
  g.globalAlpha = a;
  for (i = 0; i < 7; i++) {
    q = i / 7; u = 17 + 3 * i; h = Math.round(crest * q * q); v = 3 - h;
    g.fillStyle = '#0d78b8'; g.fillRect(u - 3, v, 5, 3);
    g.fillStyle = '#4ed4ef'; g.fillRect(u, v - 2, 4, 3);
    g.fillStyle = '#efffff'; g.fillRect(u + 1, v - 3, 4, 1.5);
    if (i < 4) { g.fillStyle = '#229bca'; g.fillRect(31 - 2 * i, -i * 2, 3, 4); g.fillStyle = '#ccffff'; g.fillRect(31 - 2 * i, -i * 2, 2, 1); }
  }
  if (!low) for (i = 0; i < 7; i++) {
    q = (i / 7 + t * 1.9) % 1; u = 33 + q * (i % 2 ? 13 : -7);
    g.globalAlpha = a * (1 - q); g.fillStyle = '#efffff';
    g.fillRect(u, -crest * 0.6 - (9 + i) * q + 15 * q * q, 2, 2);
  }
} });
// 포가 나가는 자리들 (화면 좌표): 거북선의 포문 여섯, 각성이면 판옥선 열둘도
function ysPorts(sh, fleet) {
  var o = [], i, k = sh.ks || 0.8;
  if (sh.cxs == null) return [[sh.x * 16 + 8, sh.y * 16 + 36]];
  for (i = 0; i < 6; i++) o.push([sh.cxs + sh.s * k * (-26 + i * 8), sh.cys - k * 10]);
  if (fleet && sh.fl) for (i = 0; i < sh.fl.length; i++) o.push(sh.fl[i]);
  return o;
}
// 포탄: 포문에서 줄의 칸까지 포물선으로 난다. 검은 쇠알, 주황 꼬리, 땅의 그림자
kind('ys_balls', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  if (p.stop) return;
  var G = K.G, t = f * p.dur, S0 = p.src, T = p.to, n = p.n, i, q, q0, a, b, H, px, py, ox, oy;
  for (i = 0; i < n; i++) {
    a = S0[i % S0.length]; b = T[i % T.length]; q = (t - (i % 6) * 0.012 - (i >= 6 ? 0.03 : 0)) / p.fly; if (q <= 0 || q >= 1) continue;
    H = 16 + 0.12 * Math.abs(b[0] - a[0]) + (a[1] < b[1] ? 12 : 0); q0 = Math.max(0, q - 0.22);
    px = a[0] + (b[0] - a[0]) * q; py = a[1] + (b[1] - a[1]) * q - sin(PI * q) * H; ox = a[0] + (b[0] - a[0]) * q0; oy = a[1] + (b[1] - a[1]) * q0 - sin(PI * q0) * H;
    G.shadow(g, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + 2, 4, 0.3);
    if (!V.calmN) G.streak(g, ox, oy, px, py, 1.7, '#ff9a2a', 0.85);
    g.fillStyle = '#0c0f1c'; g.beginPath(); g.arc(px, py, 2.5, 0, TAU); g.fill();
    g.fillStyle = '#5a6a86'; g.beginPath(); g.arc(px - 0.6, py - 0.7, 1.2, 0, TAU); g.fill();
    g.fillStyle = '#fff1b0'; g.fillRect(px - 1.2, py - 1.5, 1, 1);
  }
} });
// 물기둥 하나: 짙은 물 · 옥빛 · 흰 거품의 세 겹. 솟았다가 가늘어지며 무너지고, 꼭대기에서 물방울이 튄다
function ysSpout(g, x, y, w, h, q, seed) {
  var rise = out(q * 3.2), fall = u01((q - 0.42) / 0.58), hh = h * rise * (1 - 0.3 * fall), ww = w * (1 - 0.55 * fall), a = 1 - fall * fall, L, k, i, dq, px, py;
  if (!(a > 0) || hh < 1) return;
  var cols = ['#1478ad', '#6fd8f2', '#f4ffff'], ks = [1, 0.62, 0.26], as = [0.5, 0.72, 0.95], wob = sin(q * 9 + seed) * w * 0.25;
  for (L = 0; L < 3; L++) {
    k = ks[L]; g.globalAlpha = a * as[L]; g.fillStyle = cols[L];
    g.beginPath(); g.moveTo(x - ww * k * 1.25, y); g.quadraticCurveTo(x - ww * k * 0.45 + wob, y - hh * 0.5, x - ww * k * 0.95, y - hh * (0.84 + 0.1 * k));
    g.quadraticCurveTo(x - ww * k * 0.4, y - hh * (1.04 - 0.1 * L), x, y - hh * (1 - 0.06 * L)); g.quadraticCurveTo(x + ww * k * 0.4, y - hh * (1.04 - 0.1 * L), x + ww * k * 0.95, y - hh * (0.84 + 0.1 * k));
    g.quadraticCurveTo(x + ww * k * 0.45 + wob, y - hh * 0.5, x + ww * k * 1.25, y); g.fill();
  }
  for (i = 0; i < 4; i++) { g.globalAlpha = a * 0.9; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + (hs(i, seed + 5) - 0.5) * ww * 1.9, y - hh * (0.9 + 0.12 * hs(i, seed + 6)), ww * (0.32 + 0.3 * hs(i, seed + 7)), 0, TAU); g.fill(); }      // 꼭대기의 거품
  for (i = 0; i < 6; i++) {      // 꼭대기에서 튀는 물방울
    dq = q * (0.8 + 0.5 * hs(i, seed)); px = x + (hs(i, seed + 1) - 0.5) * w * 4.4 * dq; py = y - hh * 0.9 - h * 0.5 * hs(i, seed + 2) * dq * 2 + h * 1.3 * dq * dq;
    if (py > y) continue; g.globalAlpha = a; g.fillStyle = '#8fe4f6'; g.fillRect(px - 1.5, py - 1.5, 3, 3); g.fillStyle = '#ffffff'; g.fillRect(px - 1.5, py - 1.5, 1.5, 1.5);
  }
  g.globalAlpha = 1;
}
// 박자의 착탄: 줄의 칸마다 불꽃이 번쩍이고 물기둥이 선다. 끝 박자는 물기둥이 크고, 물마루가 줄을 따라 달리고, 물안개와 물방울이 오래 남는다
kind('ys_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var G = K.G, t = f * p.dur, T = p.pts || [], fin = p.fin, big = p.big, calm = V.calmN, low = calm || V.lite || V.fxK < 1, i, q, b, H, W, life = fin ? 0.95 : 0.7, ca = cos(p.a), sa = sin(p.a), a, d, m;
  // 끝 박자: 쓰는 이에게서 줄 끝까지 달리는 물마루
  if (fin && !calm && t < 0.5) {
    q = out(t / 0.42); a = 1 - u01((t - 0.25) / 0.25); d = 6 + q * (p.len + 10);
    for (i = -3; i <= 3; i++) {
      m = i / 3; b = [x + ca * (d - 9 * m * m) - sa * m * 24, y + 4 + sa * (d - 9 * m * m) + ca * m * 15];
      G.soft(g, b[0], b[1], 11, '#0e6fa3', a * 0.7, 0.8); G.glow(g, b[0], b[1] - 3, 8, '#bff6ff', a * 0.8, 0.8); G.glow(g, b[0], b[1] - 5, 4, '#ffffff', a);
    }
  }
  if (fin && t < 0.6) { a = 1 - t / 0.6; m = T[T.length >> 1] || [x, y]; for (i = 0; i < T.length; i++) G.glow(g, T[i][0], T[i][1] + 2, (big ? 34 : 27) * (0.7 + 0.6 * out(t * 3)), i % 2 ? '#7fdcf2' : '#eaffff', a * 0.55, 0.6); }
  for (i = 0; i < T.length; i++) {
    b = T[i]; q = (t - (calm ? 0 : i * (fin ? 0.035 : 0.02))) / life; if (q < 0 || q >= 1) continue;
    H = (fin ? (big ? 78 : 56) : 27) * (b[2] ? 1 : 0.72) * (0.8 + 0.4 * hs(i, 2 + (p.sd || 0))); W = (fin ? 8 : 6) * (b[2] ? 1 : 0.8);
    if (q < 0.3 && !calm) { a = 1 - q / 0.3; G.glow(g, b[0], b[1] - 3, (fin ? 30 : 20) * (0.5 + q * 1.6), '#ff9a2a', a * 0.85); G.glow(g, b[0], b[1] - 3, (fin ? 15 : 10) * (0.5 + q), '#ffffff', a); }
    G.splash(g, b[0], b[1] + 3, fin ? 17 : 12, u01(q * 1.15), 7 + i, '#9fe8ff', 0.55);
    ysSpout(g, b[0], b[1] + 5, W, H, q, 31 + i * 3);
    if (!low) G.sparks(g, b[0], b[1] - 4, u01(q * 1.5), 11 + i, '#ffb23b', { n: fin ? 6 : 4, r: fin ? 26 : 18, up: 0.9, grav: 26 });
    if (b[2] && q < 0.5 && !calm) G.flare(g, b[0], b[1] - 6, (fin ? 13 : 9) * (1 + q), '#eaffff', 1 - q * 2, 0.5);
  }
  // 여운: 떠오르는 물안개와 늦게 떨어지는 물방울
  if (t > 0.25) {
    q = u01((t - 0.25) / (p.dur - 0.25)); a = (fin ? 0.5 : 0.32) * (1 - q) * (1 - q);
    for (i = 0; i < T.length; i += low ? 2 : 1) G.puff(g, T[i][0], T[i][1] - 4, q, 51 + i, '#dff6ff', a, { n: fin ? 4 : 3, r: fin ? 17 : 12, s: fin ? 9 : 7, rise: fin ? 30 : 16 });
    if (fin && !low && q < 0.75) { m = T[T.length >> 1] || [x, y]; G.drift(g, m[0], m[1] + 8, p.len + 40, big ? 110 : 84, t + 2, 5, ['#bff2ff', '#ffffff', '#7fd4f0'], 26, (1 - q / 0.75) * 0.9, { s: 1.5, fall: 1.1, sway: 1.5, round: 1 }); }
  }
} });
// 포연: 포문마다 흰 연기가 뭉쳐 올라 천천히 흩어진다
kind('ys_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  if (p.stop || V.calmN) return;
  var G = K.G, P = p.pts, i, q = out(f * 0.9), a = (1 - f) * (1 - f), step = V.lite || V.fxK < 1 ? 2 : 1;
  for (i = 0; i < P.length; i += step) {
    G.soft(g, P[i][0] + p.wx * 16 * q + (hs(i, 3) - 0.5) * 6, P[i][1] - 3 - 20 * q * (0.6 + 0.6 * hs(i, 4)), (5 + 9 * q) * (0.8 + 0.4 * hs(i, 5)), '#5f6c80', a * 0.5);
    G.soft(g, P[i][0] + p.wx * 16 * q + (hs(i, 3) - 0.5) * 6 - 1.5, P[i][1] - 5 - 20 * q * (0.6 + 0.6 * hs(i, 4)), (4 + 7.5 * q) * (0.8 + 0.4 * hs(i, 5)), '#e6edf4', a * 0.62);
    if (f < 0.12) G.glow(g, P[i][0], P[i][1], 10, '#ffb23b', (1 - f / 0.12) * 0.9);
  }
} });
// 머무는 거북선의 포격: 둘레로 퍼지는 물결 고리와 양쪽 포문의 불, 고리 끝의 작은 물보라
kind('ys_volley', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, R = (p.r + 0.4) * 16 * out(f), a = 1 - f, w = V.vu && V.vu[p.uid], i, an;
  if (w && (w.gone || w.u && w.u.dead)) return;
  G.ring(g, x, y + 4, R, '#7fdcf2', a * 0.75, { w: 2.2 * a + 0.6 });
  if (V.calmN) return;
  if (f < 0.4) for (i = -1; i <= 1; i += 2) { ysFire(g, x + i * (8 + f * 14), y - 5, 4); G.glow(g, x + i * (8 + f * 14), y - 5, 9, '#ffb23b', 1 - f / 0.4); }
  if (!V.lite) for (i = 0; i < 6; i++) { an = (i + hs(i, p.sd || 1)) / 6 * TAU; G.glow(g, x + cos(an) * R, y + 4 + sin(an) * R * 0.46 - 2, 3.2, '#eaffff', a * 0.9); }
  if (f < 0.5) G.puff(g, x, y - 8, f * 2, 9, '#e6edf4', 0.4, { n: 3, r: 10, s: 5, rise: 10 });
} });
kind('ys_float', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 물길 위에 부서진 널과 통이 떠서 흔들리고, 흰 물결과 포연이 천천히 가신다
  var G = K.G, B = K.B5; if (!G || !B || p.stop) return; var t = p.t, a = Math.min(1, t * 3) * u01((p.dur - t) / 1), ca = cos(p.a), sa = sin(p.a), i, tm = V.calmN ? 0 : time, N = V.lite ? 6 : 11; y += 6; g.globalAlpha *= a; for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var d = -6 + (p.len + 20) * u, o = (i - 1) * 15 + 2.4 * sin(u * 17 - tm * 3 + i * 2); return [x + ca * d - sa * o, y + sa * d + ca * o * 0.7]; }, 0, 1, 26), function (z) { return 1.9 * sin(PI * z) * (0.5 + 0.5 * sin(z * 31 - tm * 4 + i)); }, ['#1a7ab0', '#8ae0ff', '#ffffff'], 0.9); for (i = 0; i < N; i++) { var d = p.len * (i + 0.5) / N, o = (i % 2 ? 1 : -1) * (15 + 9 * hs(i, 3)), X = x + ca * d - sa * o, Y = y + sa * d + ca * o * 0.7 + 1.6 * sin(tm * 2.4 + i * 2), r = (hs(i, 5) - 0.5) * 1.4 + 0.12 * sin(tm * 2 + i); G.ring(g, X, Y + 2, 9 + 5 * ((tm * 0.7 + hs(i, 7)) % 1), '#c8f4ff', 0.6 * (1 - (tm * 0.7 + hs(i, 7)) % 1), { w: 1.2 }); g.save(); g.translate(X, Y); g.rotate(r); if (i % 4 === 2) { g.fillStyle = '#1a0e08'; g.fillRect(-6, -8, 12, 12); g.fillStyle = '#b8743a'; g.fillRect(-4.6, -6.6, 9.2, 9.2); g.fillStyle = '#e8b070'; g.fillRect(-4.6, -6.6, 2.6, 9.2); g.fillStyle = '#3a2a22'; g.fillRect(-4.6, -4, 9.2, 1.5); g.fillRect(-4.6, 0, 9.2, 1.5); } else { var l = 9 + 6 * hs(i, 9); g.fillStyle = '#1a0e08'; g.fillRect(-l - 1.4, -3.6, 2 * l + 2.8, 6.8); g.fillStyle = '#a8642e'; g.fillRect(-l, -2.2, 2 * l, 4); g.fillStyle = '#e0a060'; g.fillRect(-l, -2.2, 2 * l, 1.2); } g.restore(); } if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 7); i++) { var q = (t * 0.28 + hs(i, 11)) % 1, e = p.len * hs(i, 13); G.soft(g, x + ca * e + 10 * q, y + sa * e - 72 * q, 10 + 18 * q, '#dce8f0', 0.4 * (1 - q) * Math.min(1, q * 6), 0.85); }
} });
both('yisunsin', function (big) { var B = S('yisunsin', big).beats, L = B[B.length - 1], PRE = 0.2;
  function px(q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }
  function each(c, fn) { (c.ysAll || []).forEach(function (o) { if (o) fn(o); }); }
  return { motion: big ? '판옥선과 거북선을 불러 함께 쏘기' : '거북선을 불러 줄을 따라 쏘기',
    cast: function (c) { open(c, '#7ac0e8', L - 0.4, 'water'); var s = c.dx < -0.01 ? -1 : 1; var mid = c.tiles[Math.min(c.tiles.length - 1, 2)] || [c.ux + s * 2, c.uy];
      // 배 뒤에 다른 부대가 있으면 체력 막대를 위해 함대를 땅의 겹으로 내린다.
      var layer = 1;
      for (var id in c.V.vu) {
        var unit = c.V.vu[id], row = unit.y - mid[1];
        if ((row > 0.4 && row < 3.7 && Math.abs(unit.x - mid[0]) < 3.5) || (big && row < -1 && row > -4.6 && Math.abs(unit.x - mid[0]) < 6)) { layer = 0; break; }
      }
      c.ysAll = [];
      // 여는 장면: 바다가 줄을 따라 깔리고 북이 두 번 울린다
      c.ysAll.push(c.fx('ys_sea', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16 + 6, qx: mid[0] * 16 + 8, qy: mid[1] * 16 + 8 + 37, big: big, dur: L + 2.6 }));
      c.ship = c.fx('ys_ship', { x: mid[0], y: mid[1], L: layer, s: s, dx: c.dx, dy: c.dy, big: big, chg: L - 0.42, dur: L + 1.9 }); c.ysAll.push(c.ship);
      var hit = [0.06, 0.3]; B.forEach(function (b) { hit.push(b - PRE); });
      c.ysAll.push(c.fx('ys_drum', { x: c.ux, y: c.uy, s: s, hit: hit, dur: L + 0.7 }));
      c.sfx('slam'); c.at(0.3, function (c2) { if (!c.ysOff) { c2.sfx('slam'); K.G.buzz(c, 14); } }); K.G.buzz(c, 14);
      // 박자보다 조금 먼저 쏜다: 포문의 불, 포연, 날아가는 포탄
      B.forEach(function (b, i) { c.at(b - PRE, function (c2) {
        if (c.ysOff || !c.ship) return; var fin = i === B.length - 1, src = ysPorts(c.ship, big), to = c.tiles.map(px);
        c.ship.fire = c.ship.t; c2.sfx('boom'); if (!c.calm) c2.shake(0.08);
        c.ysAll.push(c2.fx('ys_balls', { x: mid[0], y: mid[1], src: big && !fin && src.length > 6 ? src.slice(6) : src, to: to, n: fin ? (big ? 18 : 9) : big ? 12 : 6, fly: PRE - 0.03, dur: PRE + 0.12 }));
        c.ysAll.push(c2.fx('ys_smoke', { x: mid[0], y: mid[1], pts: big && !fin && src.length > 6 ? src.slice(6) : src.length > 6 ? src.filter(function (q, j) { return j < 6 || j % 2; }) : src, wx: -s * 0.5, dur: fin ? 2.4 : 1.7 }));
      }); });
    },
    beat: function (c, i, last2) { if (c.ship) { c.ship.fin = last2; if (last2) c.ship.ram = c.ship.t; }
      var T = c.tiles.map(px), hitAt = {};
      c.hits(function (tx, ty) { hitAt[Math.round(tx) + ',' + Math.round(ty)] = 1; c.burst(tx, ty - 0.3, ['#e8f6ff', '#7ac0e8', '#ffb23b'], last2 ? 7 : 5, { spd: 60, up: 50, life: 0.55 }); }, 8);
      c.tiles.forEach(function (q, j) { T[j][2] = hitAt[q[0] + ',' + q[1]] ? 1 : 0; });
      c.shot = c.fx('ys_shot', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, pts: T, fin: last2, big: big, dur: last2 ? (big ? 2.6 : 2.2) : 1.1 }); (c.ysAll = c.ysAll || []).push(c.shot);
      if (last2) (c.ysAll = c.ysAll || []).push(c.fx('ys_float', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: 4 }));
      c.sfx('water'); c.boom(last2 ? 'quakeHit' : 'boom');
      if (last2 && big) { var yn = c.tiles[Math.min(c.tiles.length - 1, 2)] || [c.ux, c.uy]; c.ysAll.push(c.fx('p3_trace', { x: c.ux, y: c.uy, key: 'p3_sea', a: c.ang, zx: (c.tiles.length * 16 + 18) / 196, z: 1.1, dur: 4 }), c.fx('p3_ys_fleet', { x: yn[0], y: c.dy > 0.7 ? c.uy + 0.3 : yn[1], c: c, d: 0.05, dur: 3.9 })); }
      if (last2 && !big) { var ym = c.tiles[Math.min(c.tiles.length - 1, 2)] || [c.ux, c.uy]; c.ysAll.push(c.fx('p3_trace', { x: c.ux, y: c.uy, key: 'p3_sea', a: c.ang, zx: (c.tiles.length * 16 + 12) / 196, dur: 3.5 }), c.fx('w3_prop', { x: ym[0], y: c.dy > 0.7 ? c.uy + 0.3 : ym[1], key: 'p3_turtle', way: 'rise', z: 0.76, dy: 12, gy: 50, gl: '#5ac0f0', gr: 118, hot: 0.08, sway: 0.025, sink: 40, d: 0.06, dur: 3.24 })); }      // 그림은 sk2_3e 의 p3_ 조각
      if (last2) { c.shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.06).flash('#eaffff', big ? 0.1 : 0.07); c.sfx('thunder'); K.G.buzz(c, [80, 40, 150]); }
      else { c.shake(0.16).stop(0.03); K.G.buzz(c, 26); } },
    cancel: function (c) { c.ysOff = true; each(c, function (o) { o.stop = true; o.dur = Math.min(o.dur, Math.max(0.01, o.t + 0.01)); }); } };
});

// ── (다시 그림 묶음 j4) 이 묶음의 작은 손 ──
function j4low(V) { return V.calmN || V.lite || V.fxK < 1; }
function j4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }
function j4sh(q, P, fill, w, edge, soft) { var F = K.F4; if (soft) F.curve(q, P); else F.path(q, P); q.lineJoin = 'round'; q.lineWidth = w || 3.4; q.strokeStyle = edge || '#1c120c'; q.stroke(); q.fillStyle = fill; q.fill(); }      // 어두운 테를 두른 면 하나
function j4cut(c, keys) { keys.forEach(function (k) { (c[k] || []).forEach(function (o) { if (o) o.dur = 0; }); }); }

// ── 장영실: 벌집 화차 · 연기 꼬리를 끄는 신기전 · 하늘만 한 대신기전 (j4 다시 그림) ──
//   벌집 구멍마다 불이 튀는 큰 화차 (jy_cart) → 불화살 떼가 연기 꼬리를 끌며 높이 휘어 쏟아진다 (jy_fan) → 박자마다 적이 불에 휩싸인다 (jy_hit). 각성의 끝은 통나무만 한 대신기전이 내리꽂혀 터진다
//   → 하늘에 그려진 연기의 활들이 바람에 번지며 오래 남고 (j4jy_arc), 땅에는 꽂힌 불화살이 숲처럼 탄다 (j4jy_stuck)
function j4jyCart() { return K.F4.bake('j4jy_cart', 110, 92, 4, function (q) { var F = K.F4, i, j; q.save(); q.translate(56, 40); q.rotate(-0.42); j4sh(q, [[-34, -25], [36, -25], [36, 23], [-34, 23]], F.lg(q, 0, -25, 0, 23, [0, '#d8a060', 0.5, '#a86a34', 1, '#6a3a1a']), 4, '#24120a'); q.fillStyle = '#24120a'; q.fillRect(28, -27, 8, 52); q.fillStyle = '#c83a24'; q.fillRect(29.6, -25, 5, 48); for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) { var x = -26 + i * 12.4, y = -18.4 + j * 11.4; q.fillStyle = '#24120a'; q.beginPath(); q.arc(x, y, 5.2, 0, TAU); q.fill(); q.fillStyle = '#4a2410'; q.beginPath(); q.arc(x, y, 3.8, 0, TAU); q.fill(); j4sh(q, [[x - 2.6, y + 2], [x + 4.6, y], [x - 2.6, y - 2]], '#e8ecf4', 1.2, '#24120a'); } q.strokeStyle = '#ffd24a'; q.lineWidth = 2; q.strokeRect(-32, -23, 60, 44); q.restore(); j4sh(q, [[6, 66], [70, 60], [104, 74], [102, 80], [66, 70], [8, 74]], '#8a5428', 3.4, '#24120a'); [[34, 70, 19], [74, 72, 17]].forEach(function (w) { q.fillStyle = '#24120a'; q.beginPath(); q.arc(w[0], w[1], w[2] + 1.6, 0, TAU); q.fill(); q.fillStyle = '#b87838'; q.beginPath(); q.arc(w[0], w[1], w[2], 0, TAU); q.fill(); q.fillStyle = '#3a1e10'; q.beginPath(); q.arc(w[0], w[1], w[2] - 4.4, 0, TAU); q.fill(); q.strokeStyle = '#d89a50'; q.lineWidth = 3; for (i = 0; i < 4; i++) { var z = i * PI / 4; q.beginPath(); q.moveTo(w[0] - cos(z) * (w[2] - 4), w[1] - sin(z) * (w[2] - 4)); q.lineTo(w[0] + cos(z) * (w[2] - 4), w[1] + sin(z) * (w[2] - 4)); q.stroke(); } q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(w[0], w[1], 4, 0, TAU); q.fill(); }); }); }
function j4jyArrow() { return K.F4.bake('j4jy_arrow', 56, 16, 4, function (q) { var F = K.F4; q.fillStyle = '#24120a'; q.fillRect(4, 6.2, 44, 3.6); q.fillStyle = '#d8b078'; q.fillRect(4, 7, 44, 2); j4sh(q, [[44, 3], [55, 8], [44, 13], [47, 8]], '#eef2fa', 2, '#24120a'); q.fillStyle = '#24120a'; q.fillRect(26, 2.4, 15, 11.2); q.fillStyle = F.lg(q, 0, 3, 0, 13, [0, '#ff8a5a', 0.5, '#d83a20', 1, '#8a1a10']); q.fillRect(27.2, 3.6, 12.6, 8.8); [1, -1].forEach(function (s) { j4sh(q, [[4, 8], [0, 8 + s * 6], [10, 8 + s * 6], [15, 8]], s > 0 ? '#c83a24' : '#ff9a5a', 1.6, '#24120a'); }); }); }
function j4jyGiant() { return K.F4.bake('j4jy_giant', 190, 44, 4, function (q) { var F = K.F4, i; q.fillStyle = '#24120a'; q.fillRect(4, 17, 130, 10); q.fillStyle = F.lg(q, 0, 18, 0, 26, [0, '#f0cc90', 0.5, '#b87a3c', 1, '#6a3c18']); q.fillRect(5, 18.4, 128, 7.2); j4sh(q, [[84, 5], [158, 5], [164, 22], [158, 39], [84, 39]], F.lg(q, 0, 5, 0, 39, [0, '#ffb07a', 0.3, '#e8482a', 0.7, '#b0241a', 1, '#6a100c']), 4, '#24120a'); for (i = 0; i < 4; i++) { q.fillStyle = '#24120a'; q.fillRect(90 + i * 19, 5, 6, 34); q.fillStyle = '#ffd24a'; q.fillRect(91.2 + i * 19, 6, 3.6, 32); } j4sh(q, [[158, 7], [188, 22], [158, 37], [164, 22]], F.lg(q, 0, 7, 0, 37, [0, '#ffffff', 0.5, '#c8d0e0', 1, '#7a84a0']), 3.6, '#24120a'); [1, -1].forEach(function (s) { j4sh(q, [[6, 22], [0, 22 + s * 20], [26, 22 + s * 18], [44, 22]], s > 0 ? '#b0241a' : '#ff8a4a', 3, '#24120a'); }); }); }
function j4jyWay(p, i, q, V) { var S = K.F4.scr(V), ox = p.giant ? 0 : (hs(i, p.sd0 + 2) - 0.5) * 74, oy = p.giant ? 0 : (hs(i, p.sd0 + 5) - 0.5) * 50, tx = p.x * 16 + 8 + ox, ty = p.y * 16 + 10 + oy, H = Math.min(150, Math.max(60, Math.min(p.sy, ty) - S.y0 - 6)) * (0.8 + 0.3 * hs(i, 7)); return [p.sx + (tx - p.sx) * q, p.sy - 10 + (ty - p.sy + 10) * q - 4 * H * q * (1 - q)]; }
kind('jy_cart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { if (p.stop) return; var G = K.G, F = K.F4, t = f * p.dur, s = p.s, a = Math.min(1, t / 0.12, (p.dur - t) / 0.4), kick = 0, lit = 0, i, sc = p.sc || 0.8, roll = V.calmN ? 0 : (1 - out(u01(t / 0.3))) * 46, bx, by; if (!(a > 0)) return; p.fire.forEach(function (T) { var d = t - T; if (d > 0 && d < 0.3) kick = Math.max(kick, 1 - d / 0.3); if (d > -0.3 && d < 0.45) lit = Math.max(lit, d < 0 ? 1 + d / 0.3 : 1 - d / 0.45); }); if (V.calmN) kick = 0; x -= s * (roll + 7 * kick); G.soft(g, x, y + 12, 42 * sc, '#140806', 0.7 * a, 0.35); g.save(); g.translate(x, y - 14 * sc); g.scale(s * sc, sc); g.rotate(-0.06 * kick); F.put(g, j4jyCart(), 0, 0, 1, 1, 0, a); g.restore(); bx = x + s * 30 * sc; by = y - 38 * sc; if (lit > 0) { G.glow(g, bx, by, 46 * sc * lit + 8, '#ff8a2a', lit * a); G.flare(g, bx, by, 30 * lit, '#fff2c0', lit * a, 0.3); if (!V.calmN) { for (i = 0; i < (j4low(V) ? 2 : 5); i++) { g.save(); g.translate(x + s * (-10 + i * 9) * sc, y - (6 + i * 8) * sc); g.rotate(s * 0.9); F.flame(g, 0, 0, 15, 36 * lit, time, i, lit * a); g.restore(); } G.sparks(g, bx, by, 1 - lit, 3, '#ffd88a', { n: 9, r: 34, up: 0.6 }); } } if (kick > 0) for (i = 0; i < 4; i++) G.dust(g, x - s * (22 + i * 9), y + 12, 1 - kick, i + 3, 0.5 * kick, 0, ['#6a5a50', '#b8a898', '#e8dccc']); } });
kind('jy_fan', { L: 1, ink: true, draw: function (g, p, f, time, V) { if (p.stop) return; var G = K.G, F = K.F4, n = p.giant ? 1 : V.calmN ? 3 : V.lite || p.lean ? 5 : 13, i, j, low = j4low(V); for (i = 0; i < n; i++) { var de = p.giant ? 0 : 0.34 * hs(i, 3), q = V.calmN ? f : u01((f - de) / (0.98 - de)), b, c, an, k, P; if (q <= 0) continue; b = j4jyWay(p, i, q, V); c = j4jyWay(p, i, Math.min(1, q + 0.02), V); an = q > 0.97 ? Math.atan2(b[1] - j4jyWay(p, i, q - 0.02, V)[1], b[0] - j4jyWay(p, i, q - 0.02, V)[0]) : Math.atan2(c[1] - b[1], c[0] - b[0]); P = []; for (j = 0; j <= 7; j++) { k = q - (7 - j) * 0.03; if (k > 0) P.push(j4jyWay(p, i, k, V)); } if (P.length > 1) { g.save(); g.lineCap = 'round'; [['rgba(214,200,186,.34)', p.giant ? 26 : 8], ['rgba(255,150,60,.7)', p.giant ? 12 : 3.4], ['rgba(255,240,190,.9)', p.giant ? 5 : 1.3]].forEach(function (C) { g.strokeStyle = C[0]; for (j = 1; j < P.length; j++) { g.lineWidth = C[1] * j / P.length; g.beginPath(); g.moveTo(P[j - 1][0], P[j - 1][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); } }); g.restore(); } g.save(); g.translate(b[0], b[1]); g.rotate(an); if (!V.calmN) { g.save(); g.translate(p.giant ? -160 : -16, 0); g.rotate(-PI / 2); F.flame(g, 0, 4, p.giant ? 36 : 14, p.giant ? 90 : 34, time, i, 1); g.restore(); } F.put(g, p.giant ? j4jyGiant() : j4jyArrow(), p.giant ? -84 : -6, 0, p.giant ? 0.94 : 0.54, p.giant ? 0.94 : 0.54, 0, 1); g.restore(); if (p.giant) G.glow(g, b[0], b[1], 60, '#ff7a2a', 0.7); } } });
kind('jy_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, i, h, low = j4low(V); (p.pts || []).forEach(function (b, k) { h = u01((el - 0.025 * k) / 0.5); if (h >= 1) return; G.flare(g, b[0], b[1] - 9, 30 * (1 - h), '#fff0c0', 1 - h, 0.4 + k); G.ring(g, b[0], b[1] + 3, 5 + 24 * out(h), '#ff9a3a', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) { F.flame(g, b[0] - 5, b[1] + 6, 17, 34 * (1 - h * h), time, k, 1 - h * h); F.flame(g, b[0] + 6, b[1] + 7, 15, 27 * (1 - h * h), time, k + 2, 1 - h * h); G.sparks(g, b[0], b[1] - 8, h, k + 3, '#ffd88a', { n: low ? 4 : 9, r: 32, up: 1 }); } }); if (!p.giant) return; y += 6; h = u01(el / 0.85); if (el < 0.13) G.glow(g, x, y - 14, 112, '#fff6d8', 1 - el / 0.13); G.ring(g, x, y, 16 + 104 * out(h), '#ff8a2a', 1 - h, { w: 11 * (1 - h) + 0.6, sq: 0.5 }); G.ring(g, x, y, 10 + 72 * out(h), '#ffffff', 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.5 }); G.pillar(g, x, y, 30 * (1 - h), 230, '#ff7a2a', 1 - h); if (!V.calmN && h < 1) { for (i = 0; i < (low ? 6 : 17); i++) { var z = i * 2.4, r = 54 * Math.sqrt(hs(i, 3)) * out(h * 2); F.flame(g, x + cos(z) * r, y + 4 + sin(z) * r * 0.5, 34, (60 + 50 * hs(i, 5)) * (1 - h * h), time, i, 1 - h * h); } for (i = 0; i < (low ? 4 : 11); i++) { z = i * 0.57; G.dust(g, x + cos(z) * 62 * out(h), y - 16 - 60 * h + sin(z) * 30 * out(h), h, i, 0.6 * (1 - h), 1, ['#3a2a26', '#6a524a', '#a88a7a']); } G.sparks(g, x, y - 10, h, 9, '#ffe09a', { n: low ? 8 : 26, r: 108, up: 1.1, len: 12 }); } } });
kind('j4jy_arc', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 하늘에 남은 연기의 활
  var G = K.G, n = V.calmN ? 2 : V.lite ? 3 : p.giant ? 1 : 5, i, j, a = Math.min(1, f / 0.05) * (1 - Math.pow(f, 1.4)) * 0.85, W = (p.giant ? 15 : 6) + 15 * f, dr = 16 * f; if (!(a > 0)) return; g.save(); g.lineCap = g.lineJoin = 'round'; for (i = 0; i < n; i++) for (var s = 0; s < 2; s++) { g.strokeStyle = s ? 'rgba(244,234,220,' + (0.34 * a).toFixed(3) + ')' : 'rgba(126,110,100,' + (0.3 * a).toFixed(3) + ')'; g.lineWidth = W * (s ? 0.5 : 1); g.beginPath(); for (j = 0; j <= 18; j++) { var b = j4jyWay(p, i * 2, 0.04 + 0.9 * j / 18, V); g[j ? 'lineTo' : 'moveTo'](b[0] + 7 * f * sin(j * 1.1 + i) + dr, b[1] - dr + (s ? -W * 0.14 : 0)); } g.stroke(); } g.restore(); } });
kind('j4jy_stuck', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꽂혀 타는 불화살의 숲
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.7), n = V.calmN ? 7 : V.lite ? 7 : p.big ? 16 : 12, i, L = []; if (!(a > 0)) return; y += 6; G.soft(g, x, y, 72, '#140806', 0.6 * a, 0.52); for (i = 0; i < n; i++) { var z = i * 2.4 + 0.4, r = 62 * Math.sqrt((i + 0.5) / n); L.push([x + cos(z) * r, y + sin(z) * r * 0.56, i]); } L.sort(function (b, c) { return b[1] - c[1]; }); L.forEach(function (b) { var i = b[2], life = 1 - u01((el - 1.4 - 1.5 * hs(i, 3)) / 1.1), an = PI / 2 + (hs(i, 5) - 0.5) * 0.7; G.soft(g, b[0], b[1] + 1, 10, '#140806', 0.8 * a, 0.5); G.glow(g, b[0], b[1], 18, '#ff6a1a', 0.7 * life * a, 0.6); g.save(); g.beginPath(); g.rect(b[0] - 50, b[1] - 80, 100, 81); g.clip(); F.put(g, j4jyArrow(), b[0] - cos(an) * 15, b[1] - sin(an) * 15, 0.74, 0.74, an, a); g.restore(); if (!V.calmN) F.flame(g, b[0] - cos(an) * 12, b[1] - 8, 11 + 6 * life, (20 + 16 * hs(i, 7)) * life, time, i, life * a); }); if (!j4low(V)) G.embers(g, x, y, 130, 90, time, 5, '#ffb05a', 14, a); } });
both('jangyeongsil', function (big) {
  return { motion: big ? '화차 셋으로 불화살 하늘 덮고 대신기전 꽂기' : '큰 화차로 불화살 떼 쏘기',
    cast: function (c) { open(c, '#ff8a3a', 2.2, 'fire'); K.G.buzz(c, 14); },
    mark: function (c, e) {
      var s = c.dx < -0.01 ? -1 : 1, beats = c.S.beats, i, carts = [], flight = 0.72;
      c.jy = [];
      for (i = big ? -1 : 0; i <= (big ? 1 : 0); i++) {
        var cart = { x: c.ux + s * (big ? 0.6 + (i ? 0 : 0.7) : 1.1), y: c.uy + i * 2.1, s: s, fire: [], sc: big ? 0.66 : 0.9, dur: 2.4 };
        carts.push(cart); c.jy.push(c.fx('jy_cart', cart));
      }
      for (i = 0; i < beats.length; i++) {
        var from = carts[big ? (i === 3 ? 1 : i) : 0], fire = e.dur + beats[i] - beats[0] - flight, o = { x: c.cx, y: c.cy, sx: from.x * 16 + 8 + 20 * s, sy: from.y * 16 - 22, sd0: i * 3, giant: big && i === 3, lean: c.lite };
        from.fire.push(fire);
        c.jy.push(c.fx('jy_fan', Object.assign({ d: fire, dur: flight }, o)), c.fx('j4jy_arc', Object.assign({ d: fire + flight * 0.5, dur: 3.2 }, o)));
        c.at(Math.max(0, fire), function (c2) { c2.sfx('fire'); K.G.buzz(c, 16); });
      }
    },
    beat: function (c, i, last2) {
      var giant = big && last2;
      c.fx('jy_hit', { x: c.cx, y: c.cy, pts: j4pts(c, 8), giant: giant, lean: c.lite, dur: giant ? 1 : 0.62 }); if (last2) c.fx('j4jy_stuck', { x: c.cx, y: c.cy, big: big, dur: big ? 4.4 : 3.9 });
      c.sfx(last2 ? 'boom' : 'emberPop').shake(last2 ? (giant ? 0.55 : 0.4) : 0.2).stop(last2 ? 0.08 : 0.03).light(c.cx, c.cy, 50, '#ff8a2a', 0.8, last2 ? 0.9 : 0.25); K.G.buzz(c, last2 ? [80, 40, 150] : 24); if (last2) c.boom('fireRoar').boom('quakeHit').flash('#ffe0a0', 0.05);
    },
    cancel: function (c) { if (c.jy) c.jy.forEach(function (p) { if (p) { p.stop = true; p.dur = 0; } }); } };
});

// ── 서산대사: 하늘만 한 염주와 안개 속의 오천 승병 (j4 다시 그림) ──
//   커다란 나무 염주가 머리 위에서 돌며 커져 (ss_throw) 둘레에 내려앉고 (ss_beads · 앞쪽 알은 j4ss_front), 기본은 승병의 칼 넷이 꽂힌다
//   → 각성은 뒤의 안개 낀 묘향산에서 삿갓 쓴 승병이 줄줄이 일어서 창을 든다 (ss_swords)
//   → 승병들이 한 줄씩 안개로 돌아가고 솔바람이 지나간다 (이 영웅만의 여운)
var ssInk = '#201525', ssGold = '#ffc554', ssLight = '#fffad2', ssRed = '#da3330';
// 8.9.33 다시 그림 (붓의 결): 점으로 찍던 염주 알과 칼을 부드러운 꼴로. 어두운 테 · 몸 · 밝은 면
function ssBead(g, x, y, size) {      // 나무 염주 알 하나: 둥근 알, 위쪽의 주황빛과 금빛 반짝임, 실이 지나는 구멍
  var r = size / 2; g.fillStyle = ssInk; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = '#8a3624'; g.beginPath(); g.arc(x, y, r - 0.9, 0, TAU); g.fill();
  g.fillStyle = '#e5792c'; g.beginPath(); g.arc(x - r * 0.16, y - r * 0.2, r * 0.62, 0, TAU); g.fill(); g.fillStyle = ssGold; g.beginPath(); g.arc(x - r * 0.32, y - r * 0.38, r * 0.26, 0, TAU); g.fill();
  if (size > 6) { g.fillStyle = ssLight; g.beginPath(); g.arc(x - r * 0.4, y - r * 0.46, r * 0.11, 0, TAU); g.fill(); g.fillStyle = ssInk; g.beginPath(); g.arc(x + r * 0.42, y + r * 0.1, r * 0.16, 0, TAU); g.fill(); } }
function ssSword(g) {      // 곧게 선 칼 (자루 끝이 (0,0), 칼끝이 위): 옥빛 날과 흰 등, 금빛 코등이, 붉은 실을 감은 자루
  g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-3.2, -12); g.lineTo(-3.2, -28); g.lineTo(0.4, -34); g.lineTo(3.4, -28); g.lineTo(3.4, -12); g.closePath(); g.strokeStyle = ssInk; g.lineWidth = 1.8; g.stroke(); g.fillStyle = '#439bba'; g.fill();
  g.fillStyle = '#aaffee'; g.beginPath(); g.moveTo(-2.4, -12.6); g.lineTo(-2.4, -27.6); g.lineTo(0.4, -32.4); g.lineTo(0.4, -12.6); g.fill(); g.fillStyle = ssLight; g.fillRect(-2, -27, 1.2, 14);
  g.fillStyle = ssInk; g.fillRect(-6.8, -13.4, 14, 4.8); g.fillRect(-2.6, -9, 5.6, 9.4); g.fillStyle = ssGold; g.fillRect(-5.8, -12.4, 12, 2.6); g.fillStyle = ssLight; g.fillRect(-5.8, -12.4, 12, 0.9);
  g.fillStyle = ssRed; g.fillRect(-1.6, -8.6, 3.6, 8); g.fillStyle = ssGold; g.fillRect(-1.6, -6.6, 3.6, 0.9); g.fillRect(-1.6, -3.8, 3.6, 0.9); g.fillRect(-1.6, -1.2, 3.6, 1.2); }
function j4ssBead(k) { return K.F4.bake('j4ss_bead' + (k ? 1 : 0), 34, 34, 4, function (q) { var F = K.F4, i; q.fillStyle = '#1e0c06'; q.beginPath(); q.arc(17, 17, 16, 0, TAU); q.fill(); q.fillStyle = k ? F.rg(q, 12, 11, 1, 20, [0, '#f4fff0', 0.35, '#7ae0b0', 1, '#1a6a58']) : F.rg(q, 12, 11, 1, 20, [0, '#ffc890', 0.35, '#c8743a', 1, '#4e200c']); q.beginPath(); q.arc(17, 17, 13.8, 0, TAU); q.fill(); q.strokeStyle = k ? 'rgba(10,70,60,.5)' : 'rgba(70,26,8,.55)'; q.lineWidth = 1.4; for (i = 0; i < 3; i++) { q.beginPath(); q.arc(20, 20, 4 + i * 4, 0.1, 1.7); q.stroke(); } q.fillStyle = 'rgba(255,255,255,.9)'; q.beginPath(); q.ellipse(11.4, 10, 3.8, 2.3, -0.6, 0, TAU); q.fill(); }); }
function j4ssTassel() { return K.F4.bake('j4ss_tas', 24, 50, 4, function (q) { var i; for (i = -2; i <= 2; i++) { q.strokeStyle = '#3a060a'; q.lineWidth = 4.6; q.lineCap = 'round'; q.beginPath(); q.moveTo(12 + i, 20); q.quadraticCurveTo(12 + i * 3.4, 34, 12 + i * 3.2, 46); q.stroke(); } for (i = -2; i <= 2; i++) { q.strokeStyle = i % 2 ? '#ff6a4a' : '#d82a2a'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(12 + i, 20); q.quadraticCurveTo(12 + i * 3.4, 34, 12 + i * 3.2, 45); q.stroke(); } j4sh(q, [[12, 2], [20, 11], [12, 21], [4, 11]], '#ffd24a', 2.6, '#3a1604'); q.fillStyle = '#d82a2a'; q.beginPath(); q.arc(12, 11, 3.4, 0, TAU); q.fill(); }); }
function j4ssMonk(k) { return K.F4.bake('j4ss_monk' + k, 60, 92, 4, function (q) { var F = K.F4, i; q.lineCap = 'round'; var up = k === 1; q.save(); if (up) { q.translate(46, 50); q.rotate(0.12); q.translate(-46, -50); } q.strokeStyle = '#1a0e08'; q.lineWidth = 5; q.beginPath(); q.moveTo(46, 88); q.lineTo(46, 18); q.stroke(); q.strokeStyle = '#a86a34'; q.lineWidth = 2.6; q.stroke(); j4sh(q, [[46, 0], [51.4, 11], [48, 20], [44, 20], [40.6, 11]], F.lg(q, 41, 0, 51, 0, [0, '#ffffff', 0.5, '#c8d8ea', 1, '#7a8aa4']), 2.6, '#14161e'); j4sh(q, [[41, 20], [51, 20], [49, 31], [46, 26], [43, 32]], '#d82a2a', 2, '#3a060a'); q.restore();
  j4sh(q, [[14, 40], [26, 34], [38, 40], [44, 60], [46, 90], [8, 90], [8, 62]], F.lg(q, 6, 0, 48, 0, [0, '#c8c4bc', 0.5, '#9a968e', 1, '#5a5650']), 3.4, '#1c1a1c'); q.strokeStyle = 'rgba(60,56,54,.6)'; q.lineWidth = 1.8; [[20, 58, 16, 88], [28, 62, 28, 89], [35, 60, 39, 88]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(b[2], b[3]); q.stroke(); }); j4sh(q, [[15, 39], [24, 36], [43, 70], [45, 84], [38, 84]], F.lg(q, 0, 36, 0, 84, [0, '#e84a2a', 1, '#9a1a18']), 2.4, '#3a0a0a'); q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(22, 44, 2.6, 0, TAU); q.fill(); for (i = 0; i < 7; i++) { q.fillStyle = '#3a1604'; q.beginPath(); q.arc(18 + i * 2.8, 49 + 5 * sin(i * 0.52), 2.6, 0, TAU); q.fill(); q.fillStyle = '#c8743a'; q.beginPath(); q.arc(17.7 + i * 2.8, 48.7 + 5 * sin(i * 0.52), 1.7, 0, TAU); q.fill(); } j4sh(q, [[34, 44], [48, 50], [49, 56], [44, 58], [32, 54]], '#a8a49c', 2.6, '#1c1a1c'); q.fillStyle = '#e8b888'; q.strokeStyle = '#3a1e10'; q.lineWidth = 1.8; q.beginPath(); q.arc(47, 53, 3.4, 0, TAU); q.fill(); q.stroke(); q.fillStyle = '#3a2216'; q.beginPath(); q.ellipse(26, 32, 8.6, 8, 0, 0, TAU); q.fill(); q.fillStyle = '#c8946a'; q.beginPath(); q.ellipse(26, 35, 6.6, 4.4, 0, 0, TAU); q.fill(); j4sh(q, [[26, 10], [48, 30], [44, 34], [26, 36], [8, 34], [4, 30]], F.lg(q, 4, 0, 48, 0, [0, '#f4dca0', 0.5, '#d8a858', 1, '#8a5c28']), 3.2, '#2a1608'); q.strokeStyle = 'rgba(110,66,24,.6)'; q.lineWidth = 1.3; for (i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(26, 12); q.lineTo(26 + i * 6.2, 34 - Math.abs(i) * 0.6); q.stroke(); } }); }
function j4ssHill() { return K.F4.bake('j4ss_hill', 240, 96, 2, function (q) { var F = K.F4, i; j4sh(q, [[0, 96], [0, 52], [28, 30], [48, 44], [78, 10], [104, 38], [130, 4], [158, 40], [184, 20], [214, 48], [240, 34], [240, 96]], F.lg(q, 0, 4, 0, 96, [0, '#7a9ab0', 0.5, '#4a6e84', 1, 'rgba(50,86,90,0)']), 2, 'rgba(20,34,50,.5)'); j4sh(q, [[0, 96], [0, 70], [36, 50], [70, 66], [110, 42], [150, 64], [196, 46], [240, 66], [240, 96]], F.lg(q, 0, 42, 0, 96, [0, '#3a6a5a', 0.6, '#27504a', 1, 'rgba(30,60,50,0)']), 2, 'rgba(12,30,34,.5)'); for (i = 0; i < 17; i++) { var x = 6 + i * 14.4, y = 62 + 9 * sin(i * 2.2); j4sh(q, [[x, y - 16], [x + 7, y], [x - 7, y]], '#1c4a3c', 1.4, '#0c2420'); j4sh(q, [[x, y - 9], [x + 9, y + 9], [x - 9, y + 9]], '#24594a', 1.4, '#0c2420'); } }); }
function j4ssRing(g, x, y, R, lift, turn, n, s, a, half) {      // 염주 한 줄의 뒤쪽 (half 0) 또는 앞쪽 (1)
  var F = K.F4, i, sq = 0.5; g.save(); g.globalAlpha *= a; [['#2a060a', 4.4], ['#d8302a', 2.4]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1] * (0.4 + s); g.beginPath(); g.ellipse(x, y - lift, R, R * sq, 0, half ? 0 : PI, half ? PI : TAU); g.stroke(); }); for (i = 0; i < n; i++) { var z = i * TAU / n + turn, e = sin(z); if ((e >= 0) !== !!half) continue; var px = x + cos(z) * R, py = y - lift + e * R * sq, k = s * (0.9 + 0.16 * e); F.put(g, j4ssBead(i % 6 === 0), px, py, k, k, 0, 1); if (!i) F.put(g, j4ssTassel(), px, py + 34 * k, k * 0.9, k * 0.9, 0.14 * sin(turn * 9), 1); } g.restore(); }
kind('ss_throw', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.ss, w = DS.ultMotion.visibleCaster(V, a), G = K.G; if (!w || a.lock != null) return; var q = V.calmN ? 0.8 : u01(p.t / a.span), x = w.x * 16 + 8, y = w.y * 16 + 12, u = out(q), e = q * q * q, lift = 62 * sin(PI * Math.min(1, q * 0.62 + 0.12)) * (1 - e), R = (a.big ? 56 : 44) * (0.25 + 0.75 * u), i; G.glow(g, x, y - lift, R * 1.2, '#ffc86a', 0.55 * u, 0.6); for (i = 0; i < 2; i++) { if (a.big) j4ssRing(g, x, y, R * 0.66, lift * 1.5, -2.6 * u, 12, 0.34 + 0.1 * u, 1, i); j4ssRing(g, x, y, R, lift, 3.4 * u, a.big ? 18 : 15, 0.36 + 0.2 * u, 1, i); } } });
function ssLive(a) {
  if (a.cut) return false;
  for (var i = 0; i < a.gifts.length; i++) {
    var h = a.gifts[i];
    if (!h.u.dead && h.u.buffs.ctr === h.b && h.b.t > 0) return true;
  }
  return false;
}
function j4ssBeads(g, p, V, x, y, half) { if (!ssLive(p.ss)) return; var G = K.G, t = V.calmN ? 2 : p.t, big = p.ss.big, R = big ? 56 : 44, a = Math.min(1, (p.dur - p.t) / 0.5), set = 1 - 0.42 * u01((t - 2.6) / 0.8), jolt = V.calmN ? 0 : 7 * Math.exp(-5 * t) * Math.abs(sin(t * 15)), turn = 3.4 + (V.calmN ? 0 : t * 0.3); if (!(a > 0)) return; y += 4; if (!half) { G.soft(g, x, y, R * 1.15, '#140a06', 0.45 * a * set, 0.5); G.glow(g, x, y, R * 1.3, big ? '#8ae8c0' : '#ffc86a', (0.28 + 0.5 * (1 - u01(t / 1.2))) * a, 0.5); var h = u01(t / 0.7); if (h < 1) { G.ring(g, x, y, R + 46 * out(h), '#fffad2', 1 - h, { w: 7 * (1 - h) + 0.5, sq: 0.5 }); G.ring(g, x, y, R * 0.5 + 40 * out(h), big ? '#7ae0b0' : '#ffc554', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); } } else if (t < 0.8 && !V.calmN) { h = t / 0.8; for (var i = 0; i < (j4low(V) ? 4 : 9); i++) G.dust(g, x + cos(i * 0.4 + 0.1) * R * (1 + 0.3 * h), y + 5 + sin(i * 0.4 + 0.1) * R * 0.5, h, i, 0.42 * (1 - h), 0); } if (big) j4ssRing(g, x, y, R * 0.66, jolt * 1.4, -turn, 12, 0.4 * set, a, half); j4ssRing(g, x, y, R, jolt, turn, big ? 18 : 15, 0.56 * set, a, half); }
kind('ss_beads', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { j4ssBeads(g, p, V, x, y, 0); } });
kind('j4ss_front', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { j4ssBeads(g, p, V, x, y, 1); } });
kind('j4ss_stand', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기본: 결계 네 귀퉁이에 꽂히는 승병의 칼과 뒤에 선 승병 셋
  var G = K.G, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.7), i; if (!(a > 0)) return; for (i = 0; i < 3; i++) { var k = V.calmN ? 1 : out(u01((el - 0.05 - 0.08 * i) / 0.35)), mx = x + (i - 1) * 42, my = y - 20 - (i === 1 ? 9 : 0); G.soft(g, mx, my + 2, 22, '#140a06', 0.5 * a * k, 0.35); g.save(); g.beginPath(); g.rect(mx - 50, my - 90, 100, 92); g.clip(); K.F4.put(g, j4ssMonk(el < p.B + 0.5 && el > p.B ? 1 : 0), mx, my - 30 + 50 * (1 - k), 0.68, 0.68, 0, a * k); g.restore(); } } });
kind('ss_swords', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var a = p.ss, ready = a.lock == null, w = ready && DS.ultMotion.visibleCaster(V, a), G = K.G, F = K.F4; if (ready ? !w : !ssLive(a)) return; var S = F.scr(V), el = p.t, B = a.span, left = p.dur - el, al = Math.min(1, el / 0.15, left / 0.5), x = (w ? w.x : a.x) * 16 + 8, y = (w ? w.y : a.y) * 16 + 8, i, r, mid = Math.min(S.x1 - 78, Math.max(S.x0 + 78, x)), low = j4low(V), hit = V.calmN ? -1 : el - B, cry = hit > 0 ? Math.exp(-3 * hit) * Math.abs(sin(hit * 11)) : 0, base = y - 18, go = u01((2.6 - left) / 1.7);
  var melt = 1 - 0.75 * u01((hit - 2.6) / 0.9); F.put(g, j4ssHill(), mid, base - 48, 0.96, 1.04, 0, al * 0.9 * melt); for (r = 0; r < 3; r++) { var n = [11, 9, 8][r], s = [0.42, 0.54, 0.68][r], by = base - 34 + r * 17, out2 = u01((go - r * 0.22) / 0.4); for (i = 0; i < n; i++) { var k = V.calmN ? 1 : out(u01((el - 0.03 - r * 0.07 - 0.02 * Math.abs(i - n / 2)) / 0.28)) * (1 - out2), mx = mid + (i - (n - 1) / 2) * [17, 21, 25][r], lift = cry * 9; if (!(k > 0)) continue; g.save(); g.beginPath(); g.rect(mx - 40, by - 90, 80, 92); g.clip(); F.put(g, j4ssMonk(hit > 0 && hit < 1.1 ? 1 : 0), mx, by - 42 * s + 46 * s * (1 - k) - lift, s, s, 0, al * k * [0.72, 0.88, 1][r]); g.restore(); } if (!low || r === 2) for (i = 0; i < 5; i++) G.glow(g, mid + (i - 2) * 40 + 9 * sin(el * 0.9 + i + r), by + 3, 34, '#e4eef0', 0.3 * al, 0.28); }
  if (hit > 0 && hit < 0.7) for (i = 0; i < 2; i++) { r = u01(hit / 0.7 - i * 0.15); G.ring(g, mid, base - 36, 24 + 86 * out(r), '#fff4c8', 0.8 * (1 - r), { w: 4 * (1 - r) + 0.5, sq: 0.5 }); } if (go > 0 && !V.calmN) for (i = 0; i < (low ? 6 : 20); i++) { var q = (go * 1.2 + hs(i, 3)) % 1, lx = S.x0 - 10 + (S.x1 - S.x0 + 20) * q, ly = base - 60 + 96 * hs(i, 5) + 8 * sin(q * 9 + i), z = q * 8 + i; g.save(); g.translate(lx, ly); g.rotate(z); g.globalAlpha *= sin(PI * q); g.strokeStyle = '#10382a'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-4, -2); g.lineTo(0, 0); g.lineTo(-4, 2); g.stroke(); g.strokeStyle = '#7ad09a'; g.lineWidth = 1.2; g.stroke(); g.restore(); } } });
// 각자 받은 되치기가 남은 동안만 발치에 알을 단다. 실제로 맞받은 쪽으로 칼날을 젖힌다.
function ssGuard(g, a, w, V, front) {
  if (!front || a.cut) return;
  var q = w.attire.riposte, t = q && (V.gclk - q.at) / 0.28;
  g.globalAlpha *= u01(w.attire.buff.t * 3); g.imageSmoothingEnabled = false;
  for (var i = -1; i <= 1; i += 2) ssBead(g, i * 6 + 0.5, -1.5, 5);
  if (!q || t >= 1 || V.calmN) return;
  g.translate(q.dx * 16 * (w.u.face < 0 ? -1 : 1), q.dy * 16 - 9);
  g.globalAlpha *= 1 - t * t; g.rotate(2.4 * out(t) - 0.94);
  g.save(); g.translate(0.2, 9.8); g.scale(0.7, 0.7); ssSword(g); g.restore();
  if (a.big) { g.rotate(-1.48); g.save(); g.translate(0.2, 9.8); g.scale(0.7, 0.7); ssSword(g); g.restore(); }
}
function ssRead(c, events, i) {
  var M = DS.ultMotion;
  while (++i < events.length && !M.beatBoundary(events[i].t)) {
    var e = events[i], w = c.V.vu[e.id];
    if (e.t !== 'buff' || e.s !== 'ctr' || !w || w.u.side !== c.u.side) continue;
    var gift = { V: c.V, u: w.u, motionState: c.ss }, b = M.selfBuff(gift, events, i, 'ctr');
    if (!b) continue;
    c.ss.gifts.push({ u: w.u, b: b });
    if (w.attire) M.worn(c.V, w);
    if (!w.attire) M.wear(gift, 'ctr', ssGuard);
  }
}
both('seosan', function (big) {
  return { motion: big ? '두 겹 염주와 안개 속 승병 세우기' : '큰 염주를 던져 결계 치기',
    cast: function (c) { open(c, '#d8b87a', 1.2, 'chant');
      var a = DS.ultMotion.bindCast(c, 'ss', ssRead, { big: big, span: c.S.beats[0], gifts: [] }); c.ssA = [];
      if (big) c.swords = c.fx('ss_swords', { x: c.ux, y: c.uy, ss: a, dur: a.span + 4.6 }); else c.ssA.push(c.fx('j4ss_stand', { x: c.ux, y: c.uy, B: a.span, dur: a.span + 3.2 }));
      c.toss = c.fx('ss_throw', { x: c.ux, y: c.uy, ss: a, dur: a.span + 0.12 }); K.G.buzz(c, 12); },
    beat: function (c) { var a = c.ss; a.x = c.ux; a.y = c.uy; a.lock = c.V.gclk;
      c.fx('ss_beads', { x: a.x, y: a.y, ss: a, dur: c.S.eff[2].dur }); c.fx('j4ss_front', { x: a.x, y: a.y, ss: a, dur: c.S.eff[2].dur });
      c.sfx('shieldUp').sfx('slam').flash('#fffad2', 0.05).shake(big ? 0.34 : 0.24).stop(0.05).light(a.x, a.y, 56, ssLight, 0.7, 0.8); K.G.buzz(c, [50, 30, 110]); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); j4cut(c, ['ssA']); if (c.swords) c.swords.t = c.swords.dur; if (c.toss) c.toss.t = c.toss.dur; } };
});

// ── 허준: 집채만 한 약탕관과 스물다섯 권의 책 (j4 다시 그림) ──
//   뒤에서 숯불 이글거리는 화로 위의 커다란 약탕관이 끓어 뚜껑이 들썩이고 (hj_brew) → 쑥빛 김이 굵은 띠로 피어 아군을 하나씩 감싼다 (hj_leaf). 각성은 책 더미 위로 커다란 책이 펼쳐져 책장이 넘어간다 (hj_books)
//   → 책에 그려진 약초 그림들이 빛이 되어 떠올라 아군 머리 위로 천천히 날아온다 (j4hj_draw, 이 영웅만의 여운)
function j4hjPot() { return K.F4.bake('j4hj_pot', 130, 126, 3, function (q) { var F = K.F4, i; j4sh(q, [[30, 92], [100, 92], [108, 120], [22, 120]], F.lg(q, 0, 92, 0, 120, [0, '#8a8078', 1, '#3a3230']), 4); q.fillStyle = '#1c0a06'; q.beginPath(); q.ellipse(65, 108, 25, 9.4, 0, 0, TAU); q.fill(); for (i = 0; i < 13; i++) { q.fillStyle = ['#ff5a1a', '#ffb03a', '#c82a10'][i % 3]; q.beginPath(); q.arc(45 + i * 3.3, 109 + 3.4 * sin(i * 2), 3.8, 0, TAU); q.fill(); } j4sh(q, [[98, 52], [128, 38], [130, 46], [102, 62]], '#7a3e1c', 3.4, null, true); j4sh(q, [[26, 50], [8, 36], [2, 40], [20, 64]], '#8a4a24', 3.4, null, true); j4sh(q, [[26, 46], [20, 62], [26, 82], [42, 95], [65, 98], [88, 95], [104, 82], [110, 62], [104, 46]], F.rg(q, 50, 58, 4, 62, [0, '#e8a060', 0.4, '#b0622c', 0.8, '#7a3a18', 1, '#4a2010']), 4.4, null, true); q.strokeStyle = 'rgba(70,30,12,.6)'; q.lineWidth = 2; q.beginPath(); q.ellipse(65, 64, 43, 8, 0, 0.1, PI - 0.1); q.stroke(); q.fillStyle = 'rgba(255,230,190,.8)'; q.beginPath(); q.ellipse(40, 62, 4.6, 12, 0.3, 0, TAU); q.fill(); q.fillStyle = '#1c120c'; q.beginPath(); q.ellipse(65, 46, 41, 9, 0, 0, TAU); q.fill(); q.fillStyle = '#5a8a4a'; q.beginPath(); q.ellipse(65, 46.6, 37, 6.6, 0, 0, TAU); q.fill(); q.fillStyle = '#a8e08a'; for (i = 0; i < 7; i++) { q.beginPath(); q.arc(36 + i * 9.6, 46 + 2.6 * sin(i * 2.4), 2.6, 0, TAU); q.fill(); } }); }
function j4hjLid() { return K.F4.bake('j4hj_lid', 96, 40, 3, function (q) { var F = K.F4; j4sh(q, [[6, 32], [14, 18], [34, 11], [62, 11], [82, 18], [90, 32], [70, 36], [26, 36]], F.lg(q, 0, 10, 0, 36, [0, '#fff8e8', 0.5, '#e8d8b8', 1, '#a8906a']), 3.6, null, true); q.strokeStyle = '#8a7048'; q.lineWidth = 1.4; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(48, 12); q.lineTo(16 + i * 16, 33); q.stroke(); } j4sh(q, [[42, 12], [43, 3], [53, 3], [54, 12]], '#c83a24', 2.6); q.strokeStyle = '#c83a24'; q.lineWidth = 3; q.beginPath(); q.moveTo(10, 30); q.quadraticCurveTo(48, 24, 86, 30); q.stroke(); }); }
function j4hjHerb(k) { return K.F4.bake('j4hj_herb' + k, 50, 60, 4, function (q) { var F = K.F4, i, s; q.lineCap = q.lineJoin = 'round'; function leaf(x, y, an, l, c0, c1) { q.save(); q.translate(x, y); q.rotate(an); q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(l * 0.5, -l * 0.42, l, 0); q.quadraticCurveTo(l * 0.5, l * 0.42, 0, 0); q.lineWidth = 2.4; q.strokeStyle = '#163a1c'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, l, 0, [0, c0, 1, c1]); q.fill(); q.strokeStyle = 'rgba(255,255,230,.7)'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(2, 0); q.lineTo(l * 0.9, 0); q.stroke(); q.restore(); } function stem(P, w, c) { q.strokeStyle = '#163a1c'; q.lineWidth = w + 2.4; F.curve(q, P, true); q.stroke(); q.strokeStyle = c; q.lineWidth = w; q.stroke(); }
  if (k === 0) { stem([[25, 34], [24, 22], [25, 12]], 2, '#6ab04a'); for (i = 0; i < 5; i++) leaf(25, 14, -PI / 2 + (i - 2) * 0.72, 18, '#4a9a3a', '#a8e06a'); [[22, 8], [28, 8], [25, 5]].forEach(function (b) { q.fillStyle = '#7a0a14'; q.beginPath(); q.arc(b[0], b[1], 3.6, 0, TAU); q.fill(); q.fillStyle = '#ff4a3a'; q.beginPath(); q.arc(b[0], b[1], 2.6, 0, TAU); q.fill(); }); [[[25, 32], [26, 46], [24, 57]], [[24, 42], [16, 50], [12, 58]], [[26, 42], [34, 49], [39, 57]], [[25, 36], [33, 38], [40, 42]]].forEach(function (P, j) { q.strokeStyle = '#6a3a14'; q.lineWidth = (j ? 4 : 8.4) + 2.4; F.curve(q, P, true); q.stroke(); q.strokeStyle = '#f0cc8a'; q.lineWidth = j ? 4 : 8.4; q.stroke(); }); }
  else if (k === 1) { stem([[25, 58], [24, 36], [26, 10]], 2.4, '#7ab85a'); for (i = 0; i < 4; i++) for (s = -1; s <= 1; s += 2) leaf(25, 48 - i * 11, -PI / 2 + s * (1.05 - i * 0.1), 19 - i * 2, '#5aa84a', '#c8f09a'); leaf(26, 12, -PI / 2, 12, '#5aa84a', '#c8f09a'); }
  else { stem([[25, 58], [26, 40], [24, 26]], 2.2, '#6ab04a'); leaf(25, 46, -2.5, 17, '#3a8a4a', '#8ad87a'); leaf(25, 42, -0.6, 17, '#3a8a4a', '#8ad87a'); for (i = 0; i < 9; i++) { q.save(); q.translate(24, 20); q.rotate(i * TAU / 9); q.fillStyle = '#7a4a0a'; q.beginPath(); q.ellipse(10, 0, 8, 4.2, 0, 0, TAU); q.fill(); q.fillStyle = i % 2 ? '#ffe27a' : '#fff6c8'; q.beginPath(); q.ellipse(10, 0, 6.8, 3.1, 0, 0, TAU); q.fill(); q.restore(); } q.fillStyle = '#b8600a'; q.beginPath(); q.arc(24, 20, 5.4, 0, TAU); q.fill(); q.fillStyle = '#ffb02a'; q.beginPath(); q.arc(23.4, 19.4, 3.8, 0, TAU); q.fill(); } }); }
function j4hjBook() { return K.F4.bake('j4hj_book', 170, 104, 3, function (q) { var F = K.F4, i, s; j4sh(q, [[4, 18], [85, 28], [166, 18], [166, 92], [85, 102], [4, 92]], '#2a4a7a', 4.4); for (s = -1; s <= 1; s += 2) { j4sh(q, [[85, 22], [85 + s * 30, 10], [85 + s * 76, 14], [85 + s * 76, 86], [85 + s * 30, 84], [85, 94]], F.lg(q, 85, 0, 85 + s * 76, 0, [0, '#c8b488', 0.16, '#fff8e4', 0.7, '#fff4d8', 1, '#e0cc9c']), 2.6, '#5a4424'); q.strokeStyle = 'rgba(90,68,36,.55)'; q.lineWidth = 1.3; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(85 + s * (48 + i * 4.8), 20); q.lineTo(85 + s * (48 + i * 4.8), 20 + 46 + 16 * hs(i, s + 3)); q.stroke(); } } F.put(q, j4hjHerb(0), 62, 52, 0.9, 0.9, 0, 1); F.put(q, j4hjHerb(2), 108, 52, 0.9, 0.9, 0, 1); }); }
function j4hjVol(k) { return K.F4.bake('j4hj_vol' + k, 54, 12, 3, function (q) { var C = ['#2a5a8a', '#3a7a5a', '#8a3a3a', '#6a4a8a', '#b8802a'][k]; q.fillStyle = '#1c120c'; q.fillRect(0, 0, 54, 12); q.fillStyle = C; q.fillRect(1.4, 1.4, 51, 9.2); q.fillStyle = '#fff4d8'; q.fillRect(1.4, 3.6, 46, 5); q.fillStyle = 'rgba(90,68,36,.6)'; q.fillRect(1.4, 5.8, 46, 0.9); q.fillStyle = '#ffd24a'; for (var i = 0; i < 4; i++) q.fillRect(8 + i * 11, 1.2, 1.6, 9.6); }); }
function j4hjWisp(g, x, y, H, w, t, sd, a) { var F = K.F4, P = [], i; for (i = 0; i <= 12; i++) { var u = i / 12; P.push([x + sin(u * 5.5 - t * 2.4 + sd) * w * (0.25 + u), y - H * u, u]); } g.save(); g.lineCap = 'round'; for (var s = 0; s < 3; s++) for (i = 1; i <= 12; i++) { u = i / 12; g.globalAlpha = a * sin(PI * Math.min(1, u * 0.9 + 0.12)) * [0.34, 0.55, 0.8][s]; g.strokeStyle = ['#3a8a5a', '#8ae0a0', '#f0fff0'][s]; g.lineWidth = (3 + 11 * u) * [1.5, 0.9, 0.34][s]; g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); } g.restore(); }
kind('hj_brew', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, t = f * p.dur, a = Math.min(1, t / 0.15, (p.dur - t) / 0.7), s = p.size, px = x + p.s * p.gap, py = y + p.floor, up = V.calmN ? 1 : G.back(u01(t / 0.35)), boil = p.fire != null ? 1 : u01(t / 0.7), ob = p.fire != null ? t - p.fire : -1, lid = V.calmN ? 0 : (ob >= 0 ? 34 * Math.exp(-1.6 * ob) + 5 : 4 * boil) + 2.4 * boil * Math.abs(sin(t * 21)), i, tm = V.calmN ? 0.4 : time; if (!(a > 0)) return; g.save(); g.translate(px, py); g.scale(s * (0.6 + 0.4 * up), s * up); G.soft(g, 0, 2, 64, '#0c0a06', 0.7 * a, 0.35); G.glow(g, 0, -14, 60, '#ff7a2a', 0.55 * a); F.put(g, j4hjPot(), 0, -58, 1, 1, 0, a); if (!V.calmN) for (i = 0; i < (j4low(V) ? 3 : 7); i++) F.flame(g, (i - 3) * 10, 3, 17, 24 + 10 * hs(i, 3), time, i, a); for (i = 0; i < (j4low(V) ? 2 : 4); i++) j4hjWisp(g, (i - 1.5) * 17, -78, (70 + 20 * hs(i, 3)) * (0.35 + 0.65 * boil), 9, tm, i * 1.9, a * boil * 0.8); F.put(g, j4hjLid(), lid * 0.16, -88 - lid, 1, 1, 0.1 * sin(t * 19) * boil + lid * 0.006, a); g.restore(); if (ob >= 0 && ob < 0.6) { i = ob / 0.6; G.ring(g, px, py - 70 * s, 12 + 76 * out(i), '#baff9b', 1 - i, { w: 7 * (1 - i) + 0.5, sq: 0.6 }); G.flare(g, px, py - 76 * s, 60 * (1 - i), '#f4ffe8', 1 - i, 0.2); } } });
kind('hj_books', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, t = f * p.dur, a = Math.min(1, t / 0.15, (p.dur - t) / 0.7), px = x + p.s * p.gap, py = y + p.floor, i, n = V.calmN ? 25 : Math.floor(25 * u01(t / 0.7)), s = p.size, op = V.calmN ? 1 : out(u01((t - 0.35) / 0.35)); if (!(a > 0)) return; g.save(); g.translate(px, py); g.scale(s, s); G.soft(g, 0, 2, 74, '#0c0a06', 0.65 * a, 0.3); for (i = 0; i < n; i++) { var c = i % 4, r = Math.floor(i / 4), d = V.calmN ? 1 : u01((t - i * 0.028) / 0.12); F.put(g, j4hjVol((i * 7) % 5), (c - 1.5) * 40 + 4 * (hs(i, 3) - 0.5), -5 - r * 9 - 30 * (1 - d), 0.74, 0.82, 0.03 * (hs(i, 5) - 0.5), a * d); } if (op > 0) { var by = -102 + 3 * sin((V.calmN ? 0 : time) * 1.8); G.glow(g, 0, by, 96, '#fff0b0', 0.6 * a * op); F.put(g, j4hjBook(), 0, by, op, 0.9 + 0.1 * op, 0, a); if (!V.calmN) for (i = 0; i < 2; i++) { var q = (time * 0.8 + i * 0.5) % 1, w = 76 * cos(PI * q), h = 24 * sin(PI * q); g.save(); g.globalAlpha *= a * op; F.path(g, [[0, by - 30], [w * 0.5, by - 40 - h], [w, by - 37 - h * 0.7], [w, by + 33 - h * 0.7], [w * 0.5, by + 30 - h], [0, by + 41]]); g.lineWidth = 1.6; g.strokeStyle = '#8a7044'; g.stroke(); g.fillStyle = q < 0.5 ? '#fffaea' : '#f0e0b8'; g.fill(); g.restore(); } } g.restore(); } });
kind('hj_leaf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, w = p.tid != null && V.vu ? V.vu[p.tid] : null, el = f * p.dur, a = Math.min(1, el / 0.12) * (1 - u01((f - 0.65) / 0.35)), i, t = V.calmN ? 0.3 : time, h = u01(el / 0.55); if (w && !w.gone) { x = w.x * 16 + 8; y = w.y * 16 + 8; } G.glow(g, x, y + 3, 26, '#7aff8a', 0.6 * a, 0.6); for (i = 0; i < (j4low(V) ? 1 : 3); i++) j4hjWisp(g, x + (i - 1) * 8, y + 8, 54 * out(u01(el / 0.5)), 6, t, i * 2 + p.sd, a * 0.75); if (h < 1) G.ring(g, x, y + 7, 5 + 28 * out(h), '#baff9b', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); for (i = 0; i < (j4low(V) ? 2 : 4); i++) { var q = V.calmN ? 0.4 : (el * 0.6 + i * 0.25) % 1, z = i * 1.6 + el * 2.4; F.put(g, j4hjHerb(1), x + cos(z) * 15, y + 4 - 44 * q + sin(z) * 4, 0.24, 0.24, z, a * sin(PI * q)); } } });
kind('j4hj_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 책과 약탕관에서 떠올라 아군에게 날아오는 약초의 빛
  var G = K.G, F = K.F4, el = f * p.dur, n = V.calmN ? p.pts.length : V.lite ? 4 : Math.max(8, p.pts.length * 2), i; for (i = 0; i < n; i++) { var b = p.pts[i % p.pts.length], d = el - i * 0.2, T = 2.3, q = V.calmN ? 0.85 : u01(d / T), e = G.io(q), tx = b[0] + (hs(i, 3) - 0.5) * 20, ty = b[1] - 30, px = p.sx + (tx - p.sx) * e + 20 * sin(q * 6 + i) * (1 - q), py = p.sy + (ty - p.sy) * e - 46 * sin(PI * q), a = Math.min(1, d / 0.25) * (1 - u01((q - 0.86) / 0.14)), s = 0.34 + 0.24 * sin(PI * q); if (d <= 0 || !(a > 0)) continue; G.glow(g, px, py, 24, '#c8ff9a', 0.75 * a); F.put(g, j4hjHerb(i % 3), px, py, s, s, 0.3 * sin(el * 2 + i), a); if (q > 0.86) { var h = (q - 0.86) / 0.14; G.ring(g, tx, ty + 30, 6 + 22 * h, '#baff9b', 1 - h, { w: 3, sq: 0.5 }); } } } });
both('heojun', function (big) {
  return { motion: big ? '책 스물다섯 권과 큰 약탕관으로 약 달이기' : '큰 약탕관으로 약 달이기',
    cast: function (c) { var V = c.V, mid = (V.W / V.k || 192) / 2, dx = c.ux * 16 + 8 - (V.cam ? V.cam.x : 0) - mid, s = dx > 0 ? -1 : 1, D = c.S.beats[0]; open(c, '#8ad08a', big ? 1.8 : 1.5, 'heal'); c.hjS = s;
      c.brew = c.fx('hj_brew', { x: c.ux, y: c.uy, s: s, gap: big ? -14 : 34, floor: -22, size: big ? 0.64 : 0.8, dur: D + (big ? 4 : 3.6) });
      if (big) c.books = c.fx('hj_books', { x: c.ux, y: c.uy, s: s, gap: 72, floor: -22, size: 0.62, dur: D + 4 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.brew) c.brew.t = c.brew.dur; if (c.books) c.books.t = c.books.dur; },
    beat: function (c) { var P = [], s = c.hjS || 1; if (c.brew) c.brew.fire = c.brew.t; if (c.books) c.books.fire = c.books.t;
      (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (!q) return; P.push([q[0] * 16 + 8, q[1] * 16 + 8]); c.fx('hj_leaf', { x: q[0], y: q[1], tid: id, sd: j, big: big, dur: 1.9 }); });
      if (P.length) c.fx('j4hj_draw', { x: c.ux, y: c.uy, pts: P, sx: c.ux * 16 + 8 + s * (big ? 62 : 34), sy: c.uy * 16 - 74, d: 0.3, dur: big ? 4.6 : 4 });
      c.sfx('heal').sfx('magic').flash('#e0ffd0', 0.05).shake(0.14).light(c.ux, c.uy, 54, '#a8f08a', 0.7, 0.9); K.G.buzz(c, [40, 30, 90]); } };
});

var hjInk = '#211627', hjGold = '#ffc551', hjMint = '#baff9b';

function hjPot(g, lift) {      // 화로 위의 약탕관: 숯불이 비치는 화로, 긴 자루와 위로 꺾인 부리가 달린 둥근 옹기, 끓을 때 들썩이는 뚜껑
  var i; g.lineJoin = 'round'; g.lineCap = 'round';
  g.fillStyle = hjInk; g.beginPath(); g.moveTo(-11, -6.4); g.lineTo(11, -6.4); g.lineTo(9, -0.6); g.lineTo(-9, -0.6); g.closePath(); g.fill(); g.fillStyle = '#47506b'; g.fillRect(-9.6, -5.4, 19.2, 3);      // 화로
  if (lift < 0) return;
  for (i = -7; i <= 6; i += 4) { g.fillStyle = '#ff5a21'; g.beginPath(); g.arc(i + 1.5, -5, 1.9, 0, TAU); g.fill(); g.fillStyle = '#ffec73'; g.beginPath(); g.arc(i + 1.5, -5.4 - (lift % 2) * 0.5, 0.9, 0, TAU); g.fill(); }      // 숯불
  g.strokeStyle = hjInk; g.lineWidth = 5; g.beginPath(); g.moveTo(-8, -14); g.lineTo(-17, -14.6); g.stroke(); g.strokeStyle = '#bc5430'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-8, -14); g.lineTo(-16.4, -14.6); g.stroke();      // 자루
  g.strokeStyle = hjInk; g.lineWidth = 5.4; g.beginPath(); g.moveTo(8, -11); g.quadraticCurveTo(12, -13, 15, -18); g.stroke(); g.strokeStyle = '#d56b32'; g.lineWidth = 3; g.beginPath(); g.moveTo(8, -11); g.quadraticCurveTo(12, -13, 14.6, -17.4); g.stroke(); g.fillStyle = hjGold; g.beginPath(); g.arc(15, -18, 1.5, 0, TAU); g.fill();      // 부리
  g.fillStyle = hjInk; g.beginPath(); g.ellipse(0, -12, 11.6, 7.2, 0, 0, TAU); g.fill(); g.fillStyle = '#903832'; g.beginPath(); g.ellipse(0, -12, 10.4, 6, 0, 0, TAU); g.fill();      // 옹기
  g.fillStyle = '#ce5b29'; g.beginPath(); g.ellipse(-1, -13, 8.4, 4.4, 0, 0, TAU); g.fill(); g.fillStyle = '#f9973a'; g.beginPath(); g.ellipse(-2.4, -14.4, 5, 2, -0.2, 0, TAU); g.fill(); g.fillStyle = '#fff4bd'; g.beginPath(); g.ellipse(-4.4, -15, 1.6, 0.7, -0.3, 0, TAU); g.fill();
  for (i = -1; i <= 1; i++) { g.fillStyle = '#155a52'; g.beginPath(); g.ellipse(i * 3.4, -10.6 + i * i, 2.2, 1.3, i * 0.5, 0, TAU); g.fill(); g.fillStyle = hjMint; g.beginPath(); g.ellipse(i * 3.4 - 0.3, -10.9 + i * i, 1.2, 0.6, i * 0.5, 0, TAU); g.fill(); }      // 옹기의 잎 무늬
  g.fillStyle = hjInk; g.fillRect(-8.6, -18.6, 17.2, 2.4); g.fillStyle = hjMint; g.fillRect(-7.6, -18.2, 15.2, 1);      // 주둥이의 옥빛 테
  i = -19.4 - lift; g.fillStyle = hjInk; g.beginPath(); g.ellipse(0, i, 9.6, 2.4, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, i - 3, 2.4, 0, TAU); g.fill();      // 뚜껑
  g.fillStyle = '#c75a29'; g.beginPath(); g.ellipse(0, i, 8.4, 1.5, 0, 0, TAU); g.fill(); g.fillStyle = hjGold; g.beginPath(); g.ellipse(-1, i - 0.4, 5, 0.6, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, i - 3, 1.4, 0, TAU); g.fill();
}

function hjMist(g, t, h, n) {      // 옥빛 김: 굽이치며 오르다 옅어지는 줄기
  var a = g.globalAlpha, i, j, q; g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < n; i++) for (var pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? '#f3ffcf' : '#53eda4'; g.lineWidth = pass ? 1.6 : 4.4;
    for (j = 0; j < h - 2; j += 4) { q = j / h; g.globalAlpha = a * (1 - q) * (pass ? 0.9 : 0.7); g.beginPath(); g.moveTo(i * 5 - 5 + sin(t + i * 2 - q * 7) * (2 + q * 3), -j); q = (j + 4.6) / h; g.lineTo(i * 5 - 5 + sin(t + i * 2 - q * 7) * (2 + q * 3), -j - 4.6); g.stroke(); } }
  g.globalAlpha = a;
}

kind('hj_steam', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu && V.vu[p.uid], R = (p.r + 0.4) * 16 * out(f), calm = V.calmN;
  if (w && (w.gone || w.u && w.u.dead)) return;
  g.translate(x, y + 4); g.globalAlpha = 1 - f;
  if (K.G) { K.G.ring(g, 0, 0, R, hjMint, 0.9, { w: 2.4 }); K.G.ring(g, 0, 0, R * 0.8, '#fffbbc', 0.6, { w: 1 }); K.G.glow(g, 0, 0, R * 0.8, hjMint, 0.25, 0.45); }
  g.translate(0, -14); hjMist(g, calm ? 0 : f * 6, calm ? 14 : 12 + out(f) * 24, V.lite || calm ? 2 : 3);
} });


// ── 세종: 두루마리에서 떼어 낸 글자를 금실로 잇는다. 닿소리 열일곱, 홀소리 열하나. ──
var sjBlack = '#171326', sjGold = '#ffba42', sjPaper = '#fff3c5', sjRed = '#c23838', sjJade = '#56dbc6';
var sjRows = [
  [31,1,1,1,1],[16,16,16,16,31],[31,16,16,16,31],[31,1,31,16,31],[31,17,17,17,31],
  [17,17,31,17,31],[4,4,10,10,17],[14,17,17,17,14],[31,4,4,10,17],[4,31,4,10,17],
  [31,1,31,1,1],[31,16,31,16,31],[31,10,10,10,31],[4,31,14,17,14],[4,10,10,17,31],
  [4,14,17,17,14],[31,14,17,17,14],[0,0,4,0,0],[0,0,31,0,0],[4,4,4,4,4],
  [0,4,4,31,0],[4,4,7,4,4],[0,31,4,4,0],[4,4,28,4,4],
  [0,10,10,31,0],[4,7,4,7,4],[0,31,10,10,0],[4,28,4,28,4]
];
function sjLetter(g, n, x, y, col) {
  g.fillStyle = col;
  var rows = sjRows[n];
  for (var j = 0; j < 5; j++) for (var i = 0; i < 5; i++)
    if (rows[j] & (16 >> i)) g.fillRect(x + i - 2, y + j - 2, 1, 1);
}
function sjBox(g, x, y, w, h, c) {
  g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h);
}
// 유리 기와 아래 창살과 청사초롱. 문이 열리는 양쪽으로 빛이 번진다.
function sjHall(g, w, u) {
  var i, y, b = sjBox;
  b(g,-w,-12,w*2,25,sjBlack);
  for (i=-w+2; i<w-4; i+=6) {
    b(g,i,-9,5,19,Math.abs(i)<w*u ? sjGold : '#ba5634');
    b(g,i,-6,5,12,sjPaper);
  }
  for (i=-6;i<=6;i+=4) b(g,-w,i,w*2,1,'#993d2d');
  for (i=-w;i<=w;i+=2*w) {
    b(g,i-2,-12,5,25,sjBlack); b(g,i-1,-10,2,22,sjRed);
    b(g,i-7,-14,15,2,sjJade); b(g,i-4,-12,9,2,sjGold);
    var lamp = i+(i>0?6:-6);
    b(g,lamp,-12,1,22,sjBlack); b(g,lamp-4,-4,9,12,sjBlack);
    b(g,lamp-3,-3,7,6,sjRed); b(g,lamp-3,3,7,4,'#1a6390');
    b(g,lamp-2,-2,4,6,sjGold); b(g,lamp-1,-1,2,4,sjPaper);
    b(g,lamp-1,8,3,5,sjRed); b(g,lamp,8,1,4,sjGold);
  }
  for (i=-w-9;i<w+10;i++) {
    y=Math.round(Math.pow(Math.abs(i)/(w+9),5)*6);
    b(g,i,-21-y,1,7,sjBlack); b(g,i,-20-y,1,4,i%4?'#286281':'#26415a');
    b(g,i,-20-y,1,1,sjJade); b(g,i,-16-y,1,1,i%4?sjJade:sjGold);
  }
  b(g,-w,11,w*2,1,sjGold);
}
kind('sj_brush', { L: 0, ink: true, draw: function (g,p,f,time,V,x,y) {
  var t=f*p.dur, a=p.book, big=a.big, b=sjBox, still=V.calmN;
  if (a.cut) return;
  var u=still?1:out(u01((t+0.04)/0.33)), w=Math.round((big?37:44)*u);
  g.translate(Math.round(x+p.gap),Math.round(y+p.floor));
  g.globalAlpha*=u01((p.dur-t)/0.36);
  if (big) sjHall(g,w,u01(t/0.6));
  else {
    b(g,-w,-11,2*w,23,sjBlack); b(g,-w,-10,2*w,21,sjGold);
    b(g,-w,-9,2*w,18,sjPaper);
    for(var i=-w;i<=w;i+=2*w){
      b(g,i-3,-15,7,31,sjBlack); b(g,i-2,-13,5,27,sjRed);
      b(g,i-1,-12,2,25,'#ff7542'); b(g,i-2,-11,5,2,sjGold); b(g,i-2,10,5,2,sjGold);
    }
  }
  var first=a.beats[0], second=big&&t>first, q=still?1:u01((t-(second?first:0))/(second?a.beats[1]-first:first));
  var r=second?1-q:q, z=Math.round((2*r-1)*(w-3));
  for(var row=0;row<2;row++) for(var j=0;j<14;j++){
    var dx=Math.round((j-6.5)*(big?5:6));
    if(Math.abs(dx)>w-2 || (big&&row&&!second) || (!still&&(second?row&&dx<z:dx>z)))continue;
    if(big)b(g,dx-2,row*7-5,5,6,sjPaper);
    sjLetter(g,14*row+j,dx,row*7-3,row?sjRed:sjBlack);
  }
  if(t>a.beats[a.beats.length-1]+0.18)return;
  // 눌러 쓴 획 끝에서 먹 머금은 붓이 들린다.
  var bend=still?0:Math.round(2*sin(q*PI)), h=8-bend+(second?3:0);
  for(var k=0;k<Math.round(q*44);k++){
    var lx=(second?1:-1)*(w-3)*(1-k/22), ly=9-2*sin(k/44*PI)+(second?3:0);
    b(g,lx,ly,2,2,sjBlack); if(k%4)b(g,lx,ly+2,2,1,sjGold);
  }
  for(i=37;i>=0;i--){
    var tx=z+Math.round(i*(second?-0.53:0.53)), ty=h-i;
    var m=i<11?Math.min(5,1+Math.floor(i/2)):3;
    b(g,tx-m-1,ty,2*m+3,2,sjBlack);
    b(g,tx-m,ty,2*m+1,1,i<6?sjBlack:i<11?'#f5deb3':i<15||i>33?sjGold:sjRed);
    if(i>9)b(g,tx-1,ty,1,1,sjPaper);
  }
} });
// ── 세종 (8.9.29 뒤 다듬기): 먹이 번진 자리 둘레에 활자 스물여덟이 놓이고 (sj_ink), 박자마다 큰 붓획이 지나가고 (sj_stamp),
//   두 해(2초) 동안 활자가 하나씩 금빛으로 바뀌다가, 터질 때 붉은 도장이 찍히고 금박이 흩날린다 (sj_seal). 붓은 sk2_gfx.js 의 K.G
function sjType(g, n, x, y, gold, k) {      // 활자 한 개: 검은 테 · 종이(금) 바탕 · 글자
  g.save(); g.translate(Math.round(x), Math.round(y)); if (k) g.scale(k, k);
  sjBox(g, -4, -4, 9, 9, sjBlack); sjBox(g, -3, -3, 7, 7, gold ? sjGold : sjPaper); sjBox(g, -3, 3, 7, 1, gold ? '#b86123' : '#cdb98a');
  sjLetter(g, n, 0, 0, gold ? '#61233a' : sjBlack); g.restore();
}
kind('sj_ink', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, book = p.book, t = f * p.dur, still = V.calmN, low = still || V.lite || V.fxK < 1, R = 50, sq = 0.7, i, an, q, px, py, n;
  if (book.cut) return;
  var B = book.beats, last = B[B.length - 1], grow = still ? 1 : out(t / 0.42), bt = book.burstAt == null ? -1 : V.gclk - book.burstAt;
  var a = Math.min(1, t / 0.15) * u01((p.dur - t) / 0.5) * (bt < 0 ? 1 : 1 - u01((bt - 0.8) / 1.7)), gq = u01((t - last) / 1.9), fly = bt < 0 ? 0 : out(bt / 0.7);
  if (!(a > 0)) return; y += 3;
  // 번지는 먹: 가운데 짙고 가장자리는 풀린다. 터지면 금빛이 밑에서 비친다
  G.soft(g, x, y, R * 1.75 * grow, sjBlack, a * 0.85, sq); G.soft(g, x, y, R * 1.1 * grow, sjBlack, a * 0.5, sq);
  for (i = 0; i < 7; i++) { an = i / 7 * TAU + 0.4; G.soft(g, x + cos(an) * R * 0.78 * grow, y + sin(an) * R * 0.78 * sq * grow, R * (0.55 + 0.2 * hs(i, 3)), sjBlack, a * 0.6, sq); }
  if (gq > 0 || bt >= 0) G.glow(g, x, y, R * (0.9 + 0.5 * fly), book.big ? sjJade : sjGold, a * (bt < 0 ? 0.3 * gq : 0.55 * (1 - fly * 0.6)), sq);
  // 마른 붓으로 돌린 테: 굵기가 들쭉날쭉하다
  g.save(); g.translate(x, y); g.scale(1, sq); g.lineCap = 'round'; n = 26;
  for (i = 0; i < n; i++) {
    q = i / n; if (q > grow) break; an = -PI / 2 + q * TAU;
    g.globalAlpha = a * (0.55 + 0.45 * hs(i, 5)); g.strokeStyle = q < gq ? sjGold : sjBlack; g.lineWidth = 1.2 + 2.4 * hs(i, 6);
    g.beginPath(); g.arc(0, 0, R - 7 + 1.5 * hs(i, 7), an, an + TAU / n * (0.6 + 0.5 * hs(i, 8))); g.stroke();
  }
  g.restore();
  // 활자 스물여덟: 붓이 지나가며 하나씩 놓인다. 두 해 동안 차례로 금빛이 된다. 터지면 밖으로 튄다
  for (i = 0; i < 28; i += low ? 2 : 1) {
    q = i / 28; if (!still && t < q * (B[0] - 0.1)) break; an = -PI / 2 + q * TAU;
    var pop = still ? 1 : G.back(u01((t - q * (B[0] - 0.1)) / 0.14)), d = R + (bt < 0 ? 0 : fly * (26 + 14 * hs(i, 9))), gold = bt >= 0 || q < gq;
    px = x + cos(an) * d; py = y + sin(an) * d * sq - (bt < 0 ? 0 : 18 * sin(PI * Math.min(1, bt / 0.7)));
    g.globalAlpha = a * (bt < 0 ? 1 : 1 - u01((bt - 0.3) / 0.6));
    if (gold && !still) G.glow(g, px, py, 8, book.big ? sjJade : sjGold, a * 0.6 * (bt < 0 ? u01((gq - q) * 28) * (1 - u01((gq - q) * 6)) + 0.25 : 1 - fly));
    sjType(g, i, px, py, gold, pop * (bt < 0 ? 1 : 1 + 0.5 * fly));
  }
  // 모이는 동안 금가루가 떠오른다
  if (gq > 0 && bt < 0.3 && !low) G.embers(g, x, y + 4, R * 1.5, 30, t, 3, book.big ? sjJade : sjGold, 9, a * Math.min(1, gq * 2.5));
  g.globalAlpha = 1;
} });
// 큰 붓획: 먹을 듬뿍 머금고 자리 위를 한 번에 긋는다. 끝은 갈라져 가늘어진다. 글자가 찍힌 적마다 먹이 튀고 금빛이 번쩍인다
kind('sj_stamp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, still = V.calmN, low = still || V.lite || V.fxK < 1, dir = p.back ? -1 : 1, col = p.back ? sjRed : sjBlack, i, j, s, q, w, P0, a, n = 22, L = [], Rr = [];
  if (p.book.cut) return;
  q = still ? 1 : out(t / 0.16); a = 1 - u01((t - 0.22) / 0.33);
  if (a > 0) {
    for (i = 0; i <= n; i++) {
      s = i / n; if (s > q) break;
      var bx = x + dir * (-46 + 92 * s), by = y - 4 + dir * (-9 + 18 * s) - 20 * sin(PI * s) * (p.back ? -0.5 : 1), nx = dir * 0.28, ny = 1;
      w = (1.5 + 8 * Math.pow(sin(PI * Math.min(1, s * 1.25 + 0.04)), 0.7)) * (1 - 0.55 * s);
      L.push([bx - nx * w, by - ny * w]); Rr.push([bx + nx * w, by + ny * w]);
    }
    if (L.length > 1) {
      g.globalAlpha = a * 0.9; g.fillStyle = col; g.beginPath(); L.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0], v[1]); }); for (i = Rr.length - 1; i >= 0; i--) g.lineTo(Rr[i][0], Rr[i][1]); g.fill();
      g.globalAlpha = a * 0.8; g.strokeStyle = p.back ? '#ff9a7a' : '#6a5f86'; g.lineWidth = 1; g.beginPath(); L.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0], v[1] + 1.2); }); g.stroke();      // 젖은 먹의 윤기
      g.strokeStyle = col; g.lineWidth = 0.9; g.globalAlpha = a * 0.7;      // 갈라진 붓끝
      if (!low) for (j = -2; j <= 2; j++) { P0 = Rr[Rr.length - 1]; g.beginPath(); g.moveTo(P0[0] - dir * 10, P0[1] + j * 1.6 - 5); g.lineTo(P0[0] + dir * (6 + 5 * hs(j + 3, 4)), P0[1] + j * 2.2 - 4); g.stroke(); }
      if (!still && q < 1) G.glow(g, L[L.length - 1][0], L[L.length - 1][1], 12, sjGold, 0.8);
    }
  }
  // 찍힌 자리
  (p.pts || []).forEach(function (b, k) {
    var d = u01((t - 0.06) / 0.4); if (d <= 0 || d >= 1) return;
    g.fillStyle = col;
    for (j = 0; j < (low ? 4 : 8); j++) { var an = hs(j, k + 2) * TAU, r = 5 + 13 * out(d) * (0.4 + 0.6 * hs(j, k + 5)); g.globalAlpha = (1 - d) * 0.9; g.beginPath(); g.arc(b[0] + cos(an) * r, b[1] - 8 + sin(an) * r * 0.7 + 10 * d * d, 0.8 + 1.6 * hs(j, k + 8) * (1 - d), 0, TAU); g.fill(); }
    g.globalAlpha = 1;
    if (!still) { G.flare(g, b[0], b[1] - 9, 11 * (1 + d), p.book.big ? sjJade : sjGold, 1 - d, 0.4); G.ring(g, b[0], b[1] + 4, 4 + 13 * out(d), sjGold, (1 - d) * 0.8, { w: 1.6 }); }
  });
} });
// 터지는 순간: 금빛 섬광과 두 겹 고리, 네 글자를 새긴 붉은 도장이 눌러 찍히고, 금박과 종이가 천천히 내려앉는다
kind('sj_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, book = p.book, t = f * p.dur, still = V.calmN, low = still || V.lite || V.fxK < 1, big = book.big, c1 = big ? sjJade : sjGold, a, q, i, k;
  if (book.cut) return; y += 2;
  if (t < 0.5 && !still) {
    q = t / 0.5; a = 1 - q;
    G.glow(g, x, y, 70 * (0.6 + 0.7 * out(q)), c1, a * 0.8, 0.75); G.glow(g, x, y, 40 * (0.6 + 0.6 * out(q)), '#ffffff', a * a, 0.75);
    G.lines(g, x, y - 2, 18 + 30 * out(q), 50 + 60 * out(q), low ? 8 : 16, 7, sjPaper, a * 0.9, 0.72);
  }
  q = u01(t / 0.7); G.ring(g, x, y + 2, 14 + 66 * out(q), c1, (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.8, sq: 0.7 });
  q = u01((t - 0.12) / 0.8); if (q > 0) G.ring(g, x, y + 2, 10 + 48 * out(q), sjGold, (1 - q) * 0.7, { w: 2, sq: 0.7 });
  // 도장: 위에서 눌러 찍고, 잠깐 머문 뒤 옅어진다
  a = u01((0.95 - t) / 0.45);
  if (a > 0) {
    k = 0.8 * (still ? 1 : t < 0.14 ? 1.45 - 0.45 * out(t / 0.14) : 1 + 0.05 * sin(PI * u01((t - 0.14) / 0.2)));
    g.save(); g.translate(Math.round(x), Math.round(y - 6 - (still ? 0 : 14 * (1 - out(t / 0.14))))); g.scale(k, k * 0.86); g.globalAlpha = a * 0.85;
    sjBox(g, -19, -19, 38, 38, sjBlack); sjBox(g, -18, -18, 36, 36, '#8e2020'); sjBox(g, -17, -17, 34, 33, sjRed); sjBox(g, -15, -15, 30, 30, '#8e2020'); sjBox(g, -14, -14, 28, 28, sjRed);
    sjBox(g, -17, -17, 34, 1, '#ff7a5a');
    for (i = 0; i < 4; i++) { g.save(); g.translate((i % 2 ? 7 : -7), (i > 1 ? 7 : -7)); g.scale(2, 2); sjLetter(g, [13, 20, 1, 18][i] + (big ? 2 : 0), 0, 0.5, '#8e2020'); sjLetter(g, [13, 20, 1, 18][i] + (big ? 2 : 0), 0, 0, sjPaper); g.restore(); }
    g.restore();
    if (t > 0.1 && t < 0.5 && !still) G.puff(g, x, y + 10, (t - 0.1) / 0.4, 5, '#3a3350', 0.5, { n: 6, r: 30, s: 7, rise: 3, flat: 1 });
  }
  // 여운: 금박과 종이 조각이 천천히 내려앉는다
  q = u01((t - 0.15) / (p.dur - 0.15));
  if (q > 0 && !still) G.drift(g, x, y + 14, 120, 90, t * 0.8 + 3, 9, [sjGold, sjPaper, big ? sjJade : sjRed, '#fff684'], low ? 10 : 26, Math.min(1, (1 - q) * 1.8), { s: 2.7, fall: 0.42, sway: 6 });
} });
// 2초를 다시 세지 않는다. 설치된 표식 하나마다 원래 전투의 wiDoomEnd를 기다린다.
function sjRelease(c,w,a) {
  if(a.book.sounded)return;
  a.book.sounded=true; a.book.burstAt=c.V.gclk;
  a.book.pieces.push(c.fx('sj_seal',{x:c.cx,y:c.cy,book:a.book,dur:2.6}));      // 끝내기의 큰 조각을 먼저
  c.sfx('thunder'); c.boom('quakeHit'); c.flash(sjPaper,a.book.big?0.1:0.08).stop(a.book.big?0.09:0.06); K.G.buzz(c,[80,40,150]);
  if(!c.V.calmN)c.shake(a.book.big?0.42:0.3).light(w.x,w.y,42,sjGold,0.54,0.38);
}
function sjRead(c,events,i){
  if(!events[i].last)return;
  var list=c.V.sim._wDmL||[];
  while(++i<events.length){
    var e=events[i];
    if(DS.ultMotion.beatBoundary(e.t))break;
    if(e.t!=='wiDoom'||e.by!==c.u.id)continue;
    var glyph=c.book.marks[e.id];
    if(!glyph)continue;
    for(var j=list.length-1;j>=0;j--)if(list[j].v.id===e.id&&list[j].by===c.u){
      glyph.a.seed=e; glyph.burst=sjRelease; glyph.ctx=c; glyph.mark=list[j]; break;
    }
  }
}
function sjLive(V,p){
  var w=V.vu[p.tid];
  return w&&!w.gone&&!w.u.dead&&!w.u.veil&&(!p.mark||(V.sim._wDmL||[]).indexOf(p.mark)>=0)?w:null;
}
kind('sj_line',{L:1,ink:true,draw:function(g,p,f,time,V){
  var t=f*p.dur, prev, q=u01((t-1.32)/0.56);
  if(!q||p.book.cut)return;
  if(V.calmN)q=1;
  p.ids.forEach(function(id){
    var mark=p.book.marks[id], w=mark&&sjLive(V,mark);
    if(!w)return;
    var x=w.x*16+8,y=w.y*16-11;
    if(prev){
      var dx=x-prev[0],dy=y-prev[1],n=Math.min(90,Math.ceil(Math.hypot(dx,dy)/2));
      for(var i=0;i<n*q;i++){
        var r=i/n,ax=prev[0]+dx*r,ay=prev[1]+dy*r-6*sin(PI*r)*(1-q);
        sjBox(g,ax-1,ay-1,3,3,'#b86123');sjBox(g,ax,ay,2,2,sjGold);
        if(q>0.8)sjBox(g,ax,ay,2,1,sjPaper);
      }
    }
    prev=[x,y];
  });
}});
kind('sj_glyph',{L:1,ink:true,draw:function(g,p,f,time,V){
  var a=p.a,book=a.book,b=sjBox,t=f*p.dur,still=V.calmN,small=still||V.lite||V.fxK<1;
  if(book.cut)return;
  if(a.breakAt!=null){
    var d=u01((V.gclk-a.breakAt)/0.69),u=out(d);
    g.translate(Math.round(a.x),Math.round(a.y-6));
    g.globalAlpha*=1-d*d;
    if(!still){K.G.hit(g,0,-2,book.big?26:21,d,book.big?sjJade:sjGold,p.sd+3);if(!small)K.G.sparks(g,0,-2,d,p.sd+9,sjGold,{n:7,r:30,up:0.7});}
    // 각성의 두 활자는 서로 다른 길로 튀며 붓끝처럼 가늘어지는 금박을 끌고 간다.
    if(book.big&&!still&&d<0.72){
      var angle=Math.atan2(a.y-book.cy,a.x-book.cx);
      for(var side=-1;side<=1;side+=2){
        var dir=angle+side*0.65,dist=(side>0?44:31)*out(d/0.72);
        var px=Math.round(cos(dir)*dist),py=Math.round(sin(dir)*dist*0.85);
        for(var l=0;l<dist;l+=small?3:2){
          var t2=l/dist,sw=Math.ceil((1-t2)*3*(1-d));
          b(g,t2*px-sw,t2*py-sw,2*sw+1,2*sw+1,side>0?sjJade:sjGold);
          b(g,t2*px,t2*py,2,2,sjPaper);
        }
        var letter=side>0?p.sd:20+p.sd%8;
        g.save();g.translate(px,py);g.scale(2,2);
        sjLetter(g,letter,0,1,sjBlack);sjLetter(g,letter,0,0,side>0?'#affffa':'#fff684');
        g.restore();
        if(V.fxK<1)break;
      }
    }
    if(!still&&d<0.42){
      var h=Math.round((book.big?25:19)*(1-d*2.2));
      for(var j=-h;j<h;j++){
        var width=Math.max(1,Math.ceil((1-Math.abs(j/h))*4));
        var ax=Math.round(j*(p.sd%2?0.27:-0.27));
        b(g,ax-width,j,2*width+1,1,sjGold);
        b(g,ax-width+1,j,2*width-1,1,sjPaper);
        if(j%2 && Math.abs(j)<h*0.6)b(g,j,ax,2,2,book.big?sjJade:sjGold);
      }
    }
    for(var k=0;k<(small?4:9);k++){
      var an=k*2.4+p.sd,m=still?6:u*(15+hs(k,p.sd)*23);
      var dx=Math.round(cos(an)*m),dy=Math.round(sin(an)*m*0.75+(still?0:30*d*d-28*d));
      var col=k%2?sjPaper:book.big?sjJade:sjGold;
      if(k===0||k===3)sjLetter(g,(p.sd+k)%28,dx,dy,col);
      else b(g,dx,dy,k%3+1,3,col);
    }
    return;
  }
  var w=sjLive(V,p); if(!w)return;
  var gold=p.mark&&p.mark.t-V.sim.t<0.53,open=book.big&&p.mark;
  // 적이 앞뒤로 붙어도 두 글자가 다음 줄의 체력 막대까지 내려오지 않게 나란히 찍는다.
  var lift=still?0:Math.round(5*(1-u01(t/0.2))), half=open?7:4;
  var press=still||!p.mark?0:u01((0.5-p.mark.t+V.sim.t)*2);
  g.translate(Math.round(w.x*16+8),Math.round(w.y*16-11-lift));
  b(g,-half,-4,2*half+1,9,sjBlack);
  b(g,1-half,-3,2*half-1,7,gold?sjGold:book.big?sjJade:sjRed);
  b(g,2-half,-2,2*half-3,5,gold?'#61233a':sjPaper);
  sjLetter(g,p.sd,open?-3:0,0,gold?sjPaper:sjBlack);
  if(open)sjLetter(g,20+p.sd%8,3,0,gold?sjGold:sjRed);
  b(g,-1,4,3,1,sjGold);
  if(press>0){
    var span=Math.round(10-press*6);
    b(g,-2,-span,4,1,sjGold);b(g,-2,span,4,1,sjGold);
  }
} });
both('sejong',function(big){var Bt=S('sejong',big).beats;
  return {motion:big?'집현전의 글자 두 줄을 붙여 터뜨리기':'스물여덟 글자를 붙여 터뜨리기',
    cast:function(c){
      var V=c.V, span=V.W/V.k||160, x=c.ux*16+8-V.cam.x,y=c.uy*16+8-V.cam.y;
      var book=c.book={big:big,beats:Bt,marks:{},pieces:[]};
      open(c,sjGold,big?Bt[Bt.length-1]-0.4:0.1,'chant'); book.cast=c.v&&c.v.cast;
      c.readBeat=sjRead;
      var gap=Math.max(50,Math.min(span-50,x+9*c.dx))-x;
      book.pieces.push(c.fx('sj_ink',{x:c.cx,y:c.cy,book:book,dur:Bt[Bt.length-1]+4.2}));      // 여는 장면: 겨눈 자리에 먹이 번지고 활자가 놓인다
      book.pieces.push(c.fx('sj_brush',{x:c.ux,y:c.uy,book:book,gap:gap,
        floor:V.H/V.k-y>=41?25:-34,dur:Bt[Bt.length-1]+0.62}));
    },
    cancel:function(c){
      var a=c.book;if(!a)return;
      a.cut=true;DS.ultMotion.cancelPose(c,a);
      a.pieces.forEach(function(p){if(p)p.t=p.dur;});
    },
    beat:function(c,i,last2){
      var book=c.book,ids=c.ids||[];
      book.cx=c.cx*16+8; book.cy=c.cy*16+8;
      c.sfx('runeTick').sfx('slash');if(!c.calm)c.shake(0.14);c.stop(0.03);K.G.buzz(c,24);
      var pts=[];c.hits(function(tx,ty){pts.push([tx*16+8,ty*16+8]);},12);
      book.pieces.push(c.fx('sj_stamp',{x:c.cx,y:c.cy,book:book,back:i%2===1,pts:pts,dur:0.6}));
      if(last2&&big)book.pieces.push(c.fx('p3_sj_sphere',{x:c.cx,y:c.cy,book:book,d:0.05,dur:3.95}),c.fx('p3_sj_rays',{x:c.cx,y:c.cy,book:book,d:0.3,dur:3.6}));
      if(last2&&!big)book.pieces.push(c.fx('w3_prop',{x:c.cx,y:c.cy,key:'p3_hangul',way:'rise',z:0.86,dy:22,gy:60,gl:'#ffc83a',gr:122,hot:0.12,dur:3.6}),c.fx('p3_sj_rays',{x:c.cx,y:c.cy,book:book,d:0.2,dur:3.4}));
      if(last2)book.pieces.push(c.fx('sj_line',{x:c.cx,y:c.cy,book:book,ids:ids,dur:2.2}));
      ids.forEach(function(id,j){
        var q=c.pos(id);if(!q)return;
        var old=book.marks[id];if(old)old.t=old.dur;
        var p=c.fx('sj_glyph',{x:q[0],y:q[1],tid:id,a:{book:book},sd:j%17,dur:last2?2.8:Bt[1]-Bt[0]+0.05});
        if(p){book.marks[id]=p;book.pieces.push(p);}
      });
    }};
});

// ── 곽재우: 붉은 옷의 기병 떼와 언덕 위의 홍의장군들 (j4 다시 그림) ──
//   붉은 도포 자락을 길게 끌며 말 탄 장군이 줄을 꿰뚫고 달린다 (gj_silk). 각성은 넷이 엇갈려 오가다 끝에서 하나로 겹친다 → 지나간 적마다 붉은 칼자국 (gj_cut)
//   → 지나간 칸마다 붉은 옷의 가짜 장군이 서고 (gj_ghost), 뒤 언덕에도 똑같은 홍의장군들이 깃발을 들고 나타났다 사라진다 (j4gj_ridge. 적을 속였다는 이야기, 이 영웅만의 여운)
var gjInk = '#500e30', gjRed = '#ed1638', gjFire = '#ff6040', gjGold = '#ffc051', gjIvory = '#fff9d6';
function gjGuard(g, a, w, V) {
  var n = a.guard.n, t = V.calmN ? 0 : V.gclk - a.at;
  var q = a.turn && !V.calmN ? u01((V.gclk - a.turn.at) / 0.3) : 1;
  for (var j = 0; j < n; j++) {
    var x = -5 - j * 2, y = -7 + j + Math.round(sin(t * 7 + j * 0.8));
    g.fillStyle = gjInk; g.fillRect(x - 1, y - 1, 2, 5);
    g.fillStyle = gjRed; g.fillRect(x - 1, y, 2, 3);
    g.fillStyle = gjGold; g.fillRect(x, y, 1, 2);
  }
  if (q < 1) {
    g.globalAlpha *= 1 - q; g.fillStyle = a.turn.back ? gjGold : gjFire;
    g.fillRect(-6 - n * 2 - Math.round(q * 5), -6 + n - Math.round(q * 4), 3, 2);
  }
}
function gjRead(c, events, i) {
  if (!events[i].last || !c.v) return;
  for (var j = i + 1; j < events.length; j++) {
    var e = events[j];
    if (DS.ultMotion.beatBoundary(e.t)) break;
    if (e.t === 'wiMark' && e.k === 'dodge' && e.id === c.u.id && e.ids.indexOf(e.id) >= 0) {
      DS.ultMotion.dodgeGear(c, events, j, gjGuard, c.v); break;
    }
  }
}
function j4gjRider() { return K.F4.bake('j4gj_rider', 150, 104, 4, function (q) { var F = K.F4, i; function leg(P, w, c) { q.lineCap = q.lineJoin = 'round'; q.strokeStyle = '#14080a'; q.lineWidth = w + 3.4; F.path(q, P, true); q.stroke(); q.strokeStyle = c; q.lineWidth = w; q.stroke(); } j4sh(q, [[78, 26], [60, 22], [34, 30], [4, 24], [14, 36], [0, 46], [20, 50], [8, 62], [34, 60], [58, 54], [76, 50]], F.lg(q, 0, 0, 78, 0, [0, '#ff7a5a', 0.4, '#f02a3a', 1, '#a80c20']), 4, '#3a0410', true); q.strokeStyle = '#ffc051'; q.lineWidth = 2; [[[66, 30], [40, 38], [12, 32]], [[66, 42], [42, 50], [16, 56]]].forEach(function (P) { F.curve(q, P, true); q.stroke(); }); leg([[56, 66], [40, 76], [26, 88]], 7, '#5a3020'); leg([[102, 66], [118, 76], [132, 84]], 7, '#5a3020'); j4sh(q, [[42, 54], [30, 58], [14, 74], [26, 74], [44, 66]], '#1c0e0c', 2.4, '#0c0406', true); j4sh(q, [[44, 54], [60, 48], [86, 50], [104, 44], [116, 26], [124, 18], [138, 24], [147, 34], [144, 40], [132, 38], [124, 46], [116, 62], [102, 72], [74, 72], [54, 72], [44, 66]], F.lg(q, 0, 18, 0, 74, [0, '#b8704a', 0.5, '#8a4a2c', 1, '#4a2212']), 4, '#14080a', true); j4sh(q, [[122, 18], [112, 22], [100, 38], [96, 50], [106, 46], [116, 32], [124, 24]], '#1c0e0c', 2.4, '#0c0406', true); j4sh(q, [[124, 19], [126, 9], [131, 18]], '#8a4a2c', 2.4, '#14080a'); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(134, 27, 2, 0, TAU); q.fill(); leg([[60, 68], [52, 82], [38, 96]], 8, '#8a4a2c'); leg([[106, 66], [124, 70], [142, 66]], 8, '#8a4a2c'); q.strokeStyle = '#ffc051'; q.lineWidth = 2.4; q.beginPath(); q.moveTo(140, 36); q.lineTo(98, 42); q.stroke(); j4sh(q, [[66, 46], [98, 46], [96, 58], [70, 60]], '#ffb02a', 2.6, '#3a0410');
  j4sh(q, [[72, 26], [84, 20], [94, 26], [98, 46], [94, 64], [80, 66], [68, 50]], F.lg(q, 66, 0, 98, 0, [0, '#b80c24', 0.5, '#f4283e', 1, '#ff7a5a']), 3.6, '#3a0410', true); q.fillStyle = '#ffc051'; q.fillRect(70, 43, 27, 4); leg([[88, 30], [102, 34], [112, 28]], 6, '#f4283e'); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(112, 28, 3, 0, TAU); q.fill(); j4sh(q, [[108, 32], [112, 24], [128, 8], [146, 0], [136, 14], [116, 30]], F.lg(q, 110, 30, 146, 0, [0, '#a8b8cc', 1, '#ffffff']), 2.8, '#14161e', true); q.fillStyle = '#14080a'; q.beginPath(); q.arc(84, 14, 9, 0, TAU); q.fill(); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(86, 15, 6.8, 0, TAU); q.fill(); j4sh(q, [[66, 19], [76, 14], [79, 4], [91, 4], [95, 14], [105, 18], [86, 21]], '#1c1016', 2.6, '#0c0406'); q.fillStyle = '#f02a3a'; q.fillRect(77, 12, 17, 3); j4sh(q, [[78, 8], [66, 3], [58, 9], [70, 12]], '#ffc051', 2, '#3a0410', true); }); }
function j4gjMan() { return K.F4.bake('j4gj_man', 60, 74, 4, function (q) { var F = K.F4; j4sh(q, [[20, 26], [38, 26], [52, 70], [34, 66], [26, 71], [6, 68]], F.lg(q, 6, 0, 52, 0, [0, '#ff6a4a', 0.5, '#f0283a', 1, '#960a1e']), 3.6, '#3a0410', true); q.strokeStyle = '#ffc051'; q.lineWidth = 2; q.beginPath(); q.moveTo(22, 27); q.lineTo(31, 41); q.moveTo(37, 27); q.lineTo(28, 41); q.stroke(); q.fillStyle = '#3a1016'; q.fillRect(17, 42, 25, 5); q.fillStyle = '#ffc051'; q.fillRect(26, 42, 6, 5); j4sh(q, [[36, 30], [50, 36], [56, 48], [46, 50], [38, 42]], '#c8142a', 2.8, '#3a0410', true); j4sh(q, [[20, 30], [8, 40], [4, 52], [14, 52], [22, 42]], '#ff5a44', 2.8, '#3a0410', true); q.fillStyle = '#14080a'; q.beginPath(); q.arc(29, 17, 9.6, 0, TAU); q.fill(); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(29, 19, 7, 0, TAU); q.fill(); q.fillStyle = '#14080a'; q.fillRect(25, 18, 2.4, 2.6); q.fillRect(31, 18, 2.4, 2.6); q.fillRect(26, 23, 6, 1.6); j4sh(q, [[9, 14], [20, 10], [23, 1], [35, 1], [38, 10], [49, 14], [29, 17]], '#1c1016', 2.8, '#0c0406'); q.fillStyle = '#f02a3a'; q.fillRect(20.6, 8, 17, 3); }); }
function j4gjBanner() { return K.F4.bake('j4gj_banner', 48, 96, 4, function (q) { var F = K.F4, T = ['홍', '의', '장', '군'], i; q.fillStyle = '#14080a'; q.fillRect(3, 0, 6, 96); q.fillStyle = '#c8843a'; q.fillRect(4.4, 1, 3.2, 95); j4sh(q, [[9, 5], [42, 5], [44, 30], [41, 56], [45, 82], [34, 76], [26, 84], [18, 77], [9, 82]], F.lg(q, 9, 0, 44, 0, [0, '#c8142a', 0.5, '#f4303e', 1, '#b80c24']), 3.2, '#3a0410'); q.strokeStyle = '#ffc051'; q.lineWidth = 2; q.strokeRect(13, 9, 26, 63); q.font = '900 15px Pretendard, sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (i = 0; i < 4; i++) { q.fillStyle = '#fff6d0'; q.fillText(T[i], 26, 18.6 + i * 15); } }); }
kind('gj_silk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, t = p.t - p.at, st = p.step, n = p.big ? 4 : 1, sp = p.fin ? 0.5 : Math.max(0.2, p.span), i, j, rest = p.dur - p.t, al = Math.min(1, rest / 0.3); if (!(al > 0)) return; var D = p.len + 26, ca = cos(p.an), sa = sin(p.an), s0 = ca < -0.01 ? -1 : 1, back = p.big && st === 1; y += 2;
  if (p.fin && t > 0.5) return; for (i = 0; i < n; i++) { var off = n > 1 ? (i - 1.5) * 13 * (p.fin ? 1 - out(u01(t / 0.16)) : 1) : 0, q = V.calmN ? 0.7 : p.fin ? 0.94 + 0.3 * u01(t / 0.5) : u01((t / sp) * (1 + 0.12 * i) - 0.05 * i), rv = back ? i % 2 === 0 : st === 2 && i % 2 ? false : false, e = rv ? 1 - q : q, d = -14 + D * e, px = x + ca * d - sa * off, py = y + sa * d + ca * off, sg = s0 * (rv ? -1 : 1), a = al * (p.fin ? 1 - u01(t / 0.45) : u01(q * 6)), bob = V.calmN ? 0 : 3 * Math.abs(sin(time * 17 + i * 1.3)), s = p.big ? 0.5 : 0.62; if (p.big && !p.fin && st > 0) a *= 0.4; if (!(a > 0)) continue;      // 첫 박자만 또렷이, 그 뒤는 잔상으로
    if (!V.calmN) { var L = (rv ? D - d - 14 : d + 14), W = p.big ? 7 : 12, P = [], m = 9; for (j = 0; j <= m; j++) { var u = j / m, dd = d - (rv ? -1 : 1) * u * Math.min(L, 92); P.push([x + ca * dd - sa * off + 2 * sin(u * 9 - time * 16), y - 15 * s + sa * dd + ca * off + 5 * sin(u * 7 - time * 13) * u]); } g.save(); g.globalAlpha *= a; g.lineCap = 'round'; [[W * 1.3, '#a80c22'], [W * 0.8, '#f4304a'], [W * 0.24, '#ffd08a']].forEach(function (C) { for (j = 1; j <= m; j++) { g.strokeStyle = C[1]; g.lineWidth = C[0] * (1 - j / (m + 1)); g.beginPath(); g.moveTo(P[j - 1][0], P[j - 1][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); } }); g.restore(); for (j = 0; j < (j4low(V) ? 1 : 3); j++) G.dust(g, px - sg * (20 + j * 13), py + 10, (time * 2.4 + j / 3) % 1, j + i, 0.5 * a, 0, ['#6a4a3a', '#b8967a', '#ecdcc4']); }
    G.soft(g, px, py + 10, 34 * s, '#1a0408', 0.55 * a, 0.3); g.save(); g.translate(px, py - 22 * s - bob); g.scale(sg * s, s); F.put(g, j4gjRider(), 0, 0, 1, 1, -0.05 + 0.05 * sin(time * 17 + i), a); g.restore(); } } });
kind('gj_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, h = f, low = j4low(V), k = out(u01(h * 4)), a = 1 - u01((h - 0.35) / 0.65), L = p.fin ? p.w : 21, i; y -= 2; g.save(); g.translate(x, y); g.rotate(p.fin ? p.an : p.s * 0.62); g.scale(k, 1); function blade(w, c) { g.fillStyle = c; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -w, L, 0); g.quadraticCurveTo(0, w * 0.5, -L, 0); g.fill(); } g.globalAlpha *= a; blade((p.fin ? 21 : 12) * a + 1, '#5a0414'); blade((p.fin ? 16 : 9) * a + 1, '#f4243c'); blade((p.fin ? 7 : 4.4) * a + 0.6, '#ffffff'); g.restore(); if (p.fin) { G.glow(g, x, y, 86 * (1 - h), '#ff4a4a', 1 - h); G.ring(g, x, y + 7, 14 + 76 * out(h), '#ff6a5a', 1 - h, { w: 8 * (1 - h) + 0.5, sq: 0.45 }); } else { G.flare(g, x, y, 21 * (1 - h), '#fff0d8', 1 - h, 0.5); } if (!V.calmN) G.sparks(g, x, y, h, p.fin ? 5 : 2, '#ffb07a', { n: low ? 3 : p.fin ? 18 : 6, r: p.fin ? 70 : 26, up: 0.8 }); } });
kind('gj_ghost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1) * (1 - u01((f - 0.72) / 0.28)) * 0.9, k = V.calmN ? 1 : G.back(u01(el / 0.25)), w = V.calmN ? 0 : sin(time * 5 + p.sd); if (!(a > 0)) return; G.soft(g, x, y + 8, 17, '#1a0408', 0.6 * a, 0.4); G.glow(g, x, y - 4, 26, '#ff3a4a', 0.4 * a); g.save(); g.translate(x, y + 9); g.transform(1, 0, 0.06 * w, 1, 0, 0); K.F4.put(g, j4gjMan(), 0, -25 * k, (p.sd % 2 ? -1 : 1) * 0.62, 0.68 * k, 0, a); g.restore(); if (f > 0.72 && !V.calmN) { var h = (f - 0.72) / 0.28; G.dust(g, x, y, h, p.sd, 0.8 * (1 - h), 0, ['#8a1a24', '#f05a5a', '#ffd0c0']); } } });
function j4gjHill() { return K.F4.bake('j4gj_hill', 230, 60, 2, function (q) { var i; j4sh(q, [[0, 60], [0, 40], [30, 26], [66, 32], [104, 10], [142, 14], [176, 30], [206, 24], [230, 40], [230, 60]], K.F4.lg(q, 0, 10, 0, 60, [0, '#8a6a4a', 0.3, '#5a5a38', 1, '#30402a']), 3, '#161a10', true); for (i = 0; i < 22; i++) { q.strokeStyle = i % 2 ? '#a8a860' : '#6a8448'; q.lineWidth = 1.8; var x = 8 + i * 10, y = 40 + 9 * hs(i, 3); q.beginPath(); q.moveTo(x, y); q.lineTo(x + 2, y - 6); q.moveTo(x + 2, y); q.lineTo(x + 6, y - 5); q.stroke(); } }); }
kind('j4gj_ridge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.7), n = p.big ? 7 : 4, i, mx = Math.min(S.x1 - 84, Math.max(S.x0 + 84, x)), hy = [26, 28, 15, 10, 15, 28, 26]; if (!(a > 0)) return; y -= 20; G.soft(g, mx, y, 104, '#14080a', 0.55 * a, 0.2); F.put(g, j4gjHill(), mx, y - 27, 0.84, 0.94, 0, a); for (i = 0; i < n; i++) { var j = p.big ? i : [1, 2, 4, 5][i], d = el - 0.25 - 0.09 * ((i * 3) % n), k = V.calmN ? 1 : G.back(u01(d / 0.24)), go = u01((el - p.dur + 1.5 - 0.13 * ((i * 5) % n)) / 0.28), px = mx + (j - 3) * 26, py = y - 52 + hy[j] + 4, w = V.calmN ? 0 : sin(time * 4 + i); if (d <= 0) continue; var b = a * (1 - go); if (b > 0) { G.glow(g, px, py - 18, 30, '#ff3a3a', 0.5 * b); if (j % 2 || !p.big && i === 1) { g.save(); g.translate(px + 13, py - 14); g.transform(1, 0, 0.05 * w, 1, 0, 0); F.put(g, j4gjBanner(), 0, -36 * k, 0.74, 0.76 * k, 0, b); g.restore(); } F.put(g, j4gjMan(), px, py - 23 * k, (i % 2 ? -1 : 1) * 0.66, 0.68 * k, 0.03 * w, b); } if (go > 0 && go < 1 && !V.calmN) for (var z = 0; z < 2; z++) G.dust(g, px + z * 8 - 4, py - 16, go, i + z, 0.8 * (1 - go), 0, ['#8a1a24', '#f05a5a', '#ffd0c0']); } } });
K.F4.mist('j4gj_ridge', { at: function (p) { return p.dur - 1.7; }, H: 110, W: 190, c: function (p, x, y) { return [x, y - 14]; } });
both('gwakjaeu', function (big) { var beats = S('gwakjaeu', big).beats, L = beats[beats.length - 1];
  return { motion: big ? '붉은 기병 넷과 엇갈려 달리기' : '붉은 옷으로 줄을 가르며 달리기',
    cast: function (c) { open(c, '#e0283a', L + 1, 'swoosh'); c.readBeat = gjRead; var end = c.tiles[c.tiles.length - 1], n = end ? Math.hypot(end[0] - c.ux, end[1] - c.uy) : c.dist, a = c.gj = { cast: c.v && c.v.cast, pieces: [], len: Math.max(1, n) * 16, an: c.ang }; a.silk = c.fx('gj_silk', { x: c.ux, y: c.uy, len: a.len, an: a.an, big: big, step: 0, at: 0, span: beats[0], dur: L + 0.6 }); a.pieces.push(a.silk); K.G.buzz(c, 12); },
    cancel: function (c) { if (!c.gj) return; DS.ultMotion.cancelPose(c, c.gj); c.gj.pieces.forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, fin) { var a = c.gj, p = a.silk, s = c.dx < -0.01 ? -1 : 1; if (p) { p.step = fin ? i : i + 1; p.at = p.t; p.fin = fin; if (!fin) p.span = beats[i + 1] - beats[i]; }
      c.sfx('slash').shake(fin ? 0.42 : 0.2).stop(fin ? 0.07 : 0.03); K.G.buzz(c, fin ? [80, 40, 150] : 28); c.hits(function (tx, ty) { a.pieces.push(c.fx('gj_cut', { x: tx, y: ty, an: 0, w: 10, s: i % 2 ? s : -s, dur: fin ? 0.6 : 0.4 })); }, 8); if (!fin) { c.sfx('swoosh'); return; }
      if (big) a.pieces.push(c.fx('gj_cut', { x: c.cx, y: c.cy, L: Math.abs(c.dy) > 0.5 ? 0 : 1, an: a.an, w: Math.round(a.len / 2) + 18, fin: true, dur: 0.7 }));
      c.each(function (tx, ty, j) { a.pieces.push(c.fx('gj_ghost', { x: tx, y: ty, big: big, s: s, sd: j, d: 0.1 + j * 0.06, dur: 2.6 - j * 0.1 })); });
      a.pieces.push(c.fx('j4gj_ridge', { x: c.cx, y: Math.min(c.cy, c.uy), big: big, d: 0.25, dur: big ? 4.1 : 3.5 })); c.boom('slam').flash('#ffe0d0', 0.05).light(c.cx, c.cy, 60, '#ff4a4a', 0.8, 0.5); } };
});

// ── 사명대사: 염주가 주먹이 되고 손바닥이 땅에 찍힌다 (j4 다시 그림) ──
//   나무 염주가 사명대사를 크게 감고 돈다 (sm_floor) → 박자마다 염주 알이 커다란 금빛 주먹으로 변해 왼쪽, 오른쪽에서 번갈아 내리꽂힌다 (sm_fist)
//   → 하늘에서 금빛 손바닥이 내려와 땅을 친다 (j4sm_palm) → 땅에 커다란 손바닥 자국이 금빛으로 남고, 흩어진 염주 알이 도로 모여 가장 다친 아군을 지킨다 (j4sm_print, 이 영웅만의 여운)
function j4smBead(k) { return K.F4.bake('j4sm_bead' + (k ? 1 : 0), 28, 28, 4, function (q) { var F = K.F4; q.fillStyle = '#1e0c04'; q.beginPath(); q.arc(14, 14, 13, 0, TAU); q.fill(); q.fillStyle = k ? F.rg(q, 10, 9, 1, 17, [0, '#fffbe0', 0.4, '#ffd24a', 1, '#a86410']) : F.rg(q, 10, 9, 1, 17, [0, '#f0b070', 0.4, '#a85a24', 1, '#4a1e0a']); q.beginPath(); q.arc(14, 14, 11, 0, TAU); q.fill(); q.strokeStyle = k ? 'rgba(140,80,10,.5)' : 'rgba(60,20,6,.5)'; q.lineWidth = 1.2; q.beginPath(); q.arc(14, 14, 7, 0.4, 2.6); q.stroke(); q.fillStyle = 'rgba(255,255,255,.9)'; q.beginPath(); q.ellipse(9.6, 8.4, 3, 1.9, -0.6, 0, TAU); q.fill(); }); }
function j4smFist() { return K.F4.bake('j4sm_fist', 96, 84, 4, function (q) { var F = K.F4, i, sk = F.lg(q, 0, 8, 0, 80, [0, '#fffce4', 0.3, '#ffdc7a', 0.7, '#e89a2a', 1, '#8a4a10']); j4sh(q, [[2, 24], [30, 20], [34, 62], [4, 66]], F.lg(q, 0, 20, 0, 66, [0, '#d89a5a', 0.5, '#9a5a2a', 1, '#5a2c10']), 4, '#3a1604', false); for (i = 0; i < 4; i++) F.put(q, j4smBead(1), 20 + (i % 2), 25 + i * 11.6, 0.5, 0.5, 0, 1); j4sh(q, [[30, 16], [50, 8], [76, 10], [90, 24], [92, 46], [86, 66], [66, 78], [42, 74], [30, 62]], sk, 4.4, '#3a1604', true); for (i = 0; i < 4; i++) { j4sh(q, [[66, 10 + i * 16], [84, 9 + i * 16], [94, 17 + i * 15.4], [84, 26 + i * 15.4], [66, 25 + i * 16]], F.lg(q, 0, 8 + i * 16, 0, 27 + i * 16, [0, '#fffdf0', 0.5, '#ffd868', 1, '#c87a1a']), 3.2, '#5a2806', true); } j4sh(q, [[38, 44], [56, 38], [74, 42], [78, 51], [66, 57], [46, 58]], F.lg(q, 0, 38, 0, 58, [0, '#fff6cc', 1, '#e09a2a']), 3.2, '#5a2806', true); q.strokeStyle = 'rgba(255,255,255,.8)'; q.lineWidth = 2.4; q.lineCap = 'round'; q.beginPath(); q.moveTo(40, 18); q.quadraticCurveTo(50, 13, 62, 13); q.stroke(); }); }
function j4smHand(q, fill, edge, w, tip) { var F = K.F4, i; [[30, 50, -0.34, 48, 15], [50, 38, -0.11, 60, 16], [72, 37, 0.1, 58, 16], [92, 48, 0.32, 46, 14]].forEach(function (b) { q.save(); q.translate(b[0], b[1] + 30); q.rotate(b[2]); j4sh(q, [[-b[4] / 2, 8], [-b[4] / 2, -b[3] + 12], [-b[4] * 0.36, -b[3] + 2], [0, -b[3]], [b[4] * 0.36, -b[3] + 2], [b[4] / 2, -b[3] + 12], [b[4] / 2, 8]], tip ? F.lg(q, 0, -60, 0, 12, [0, '#fffff0', 0.4, '#ffe69a', 1, '#ffcf62']) : fill, w, edge); q.restore(); }); j4sh(q, [[26, 92], [10, 76], [2, 62], [6, 54], [16, 58], [28, 72]], fill, w, edge, true); j4sh(q, [[24, 64], [44, 56], [78, 56], [98, 66], [100, 94], [90, 120], [66, 128], [42, 124], [26, 104]], fill, w, edge, true); [[30, 50, -0.34, 15], [50, 38, -0.11, 16], [72, 37, 0.1, 16], [92, 48, 0.32, 14]].forEach(function (b) { q.save(); q.translate(b[0], b[1] + 30); q.rotate(b[2]); q.fillStyle = tip ? '#ffd26a' : fill; q.fillRect(-b[3] / 2 + 1.4, -6, b[3] - 2.8, 12); q.restore(); }); }
function j4smPalm() { return K.F4.bake('j4sm_palm', 122, 136, 3, function (q) { var F = K.F4, i; j4smHand(q, F.lg(q, 0, 0, 0, 130, [0, '#fffff0', 0.35, '#ffe48a', 0.75, '#f0a832', 1, '#a86014']), '#4a1e04', 4.4, 1); q.strokeStyle = 'rgba(160,90,16,.85)'; q.lineWidth = 2.6; q.lineCap = 'round'; [[[34, 80], [56, 88], [80, 76]], [[32, 94], [54, 98], [74, 112]], [[38, 78], [44, 98], [58, 118]]].forEach(function (P) { F.curve(q, P, true); q.stroke(); }); q.save(); q.translate(66, 96); q.fillStyle = '#d85a1a'; for (i = 0; i < 8; i++) { q.save(); q.rotate(i * TAU / 8); q.beginPath(); q.moveTo(0, -4); q.quadraticCurveTo(6, -11, 0, -19); q.quadraticCurveTo(-6, -11, 0, -4); q.fill(); q.restore(); } q.beginPath(); q.arc(0, 0, 4.4, 0, TAU); q.fill(); q.restore(); }); }
function j4smMark(hot) { return K.F4.bake('j4sm_mark' + (hot ? 1 : 0), 122, 136, 3, function (q) { if (hot) { q.shadowColor = '#ffb02a'; q.shadowBlur = 16; } j4smHand(q, hot ? '#ffd24a' : '#1c0e06', hot ? '#ffd86a' : '#0c0602', hot ? 11 : 9); if (hot) { q.shadowBlur = 0; q.globalCompositeOperation = 'destination-out'; j4smHand(q, 'rgba(0,0,0,.86)', 'rgba(0,0,0,0)', 0.1); q.globalCompositeOperation = 'source-over'; q.save(); q.translate(64, 94); q.fillStyle = '#ffe08a'; for (var i = 0; i < 8; i++) { q.save(); q.rotate(i * TAU / 8); q.beginPath(); q.moveTo(0, -5); q.quadraticCurveTo(7, -13, 0, -22); q.quadraticCurveTo(-7, -13, 0, -5); q.fill(); q.restore(); } q.restore(); } }); }
function j4smRing(g, p, x, y, t, a, V, front) { var n = V.calmN ? 14 : 20, R = 46, k = V.calmN ? 1 : out(u01(t / 0.35)), i, used = (p.at || []).length * (p.big ? 3 : 4); for (i = 0; i < n; i++) { var z = i * TAU / n + (V.calmN ? 0 : t * 1.9), s = sin(z); if ((s > 0) !== front || (i * 7) % n < used) continue; K.F4.put(g, j4smBead(i % 5 === 0), x + cos(z) * R * k, y - 4 + s * 19 * k, (0.42 + 0.1 * s) * k, (0.42 + 0.1 * s) * k, 0, a); } }
kind('sm_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, a = Math.min(1, t / 0.12, (p.dur - t) / 0.3); if (!(a > 0)) return; if (!p.top) { G.soft(g, x, y + 7, 46, '#1a0c04', 0.5 * a, 0.5); G.glow(g, x, y + 4, 54, '#ffb84a', 0.5 * a, 0.5); } j4smRing(g, p.top ? p.own || p : p, x, y, t, a, V, !!p.top); } });
kind('sm_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, T = p.lead, low = j4low(V), C = ['#ffe49a', '#fff8e0']; p.pts.forEach(function (b, i) { var sd = (i + p.i) % 2 ? 1 : -1, an = PI / 2 + sd * (0.62 + 0.14 * hs(i, p.i)), D = 78, q = V.calmN ? 1 : u01(el / T), e = q * q, d = D * (1 - e), h = u01((el - T) / 0.42), fx = b[0] - cos(an) * (d + 15), fy = b[1] - 2 - sin(an) * (d + 15), s = 0.58 * (V.calmN ? 1 : 0.35 + 0.65 * out(q)), rec = h > 0 ? 5 * sin(PI * u01(h * 2)) : 0; if (h >= 1) return; if (h <= 0 && !low) { g.save(); g.globalCompositeOperation = 'lighter'; for (var j = 1; j < 4; j++) F.put(g, j4smFist(), fx - cos(an) * j * 9, fy - sin(an) * j * 9, s, s * (Math.cos(an) < 0 ? -1 : 1), an, 0.2 / j + 0.05); g.restore(); } F.put(g, j4smFist(), fx - cos(an) * rec, fy - sin(an) * rec, s * (h > 0 && h < 0.2 ? 0.9 : 1), s * (Math.cos(an) < 0 ? -1 : 1), an, 1 - u01((h - 0.35) / 0.4)); if (h > 0) { G.flare(g, b[0], b[1] - 2, 22 * (1 - h), '#fff0b8', 0.8 * (1 - h), i * 0.7 + p.i); G.ring(g, b[0], b[1] + 4, 6 + 28 * out(h), C[0], 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.55 }); if (!V.calmN) { G.lines(g, b[0], b[1], 14 + 10 * h, 34 + 14 * h, C[1], 0.55 * (1 - h), { n: 6, sd: i + p.i, w: 1.8 }); G.debris(g, b[0], b[1] + 5, h, i + p.i * 3, '#a8845a', { n: low ? 2 : 5, r: 24, h: 20, s: 2.6, dark: '#2a180c' }); } } }); } });
kind('j4sm_palm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, T = p.lead, q = V.calmN ? 1 : u01(el / T), h = u01((el - T) / 0.75), low = j4low(V), S = F.scr(V), y0 = Math.min(S.y0 + 20, y - 90), e = q * q * q, s = p.big ? 0.95 : 0.76, py = y0 + (y - y0) * e, i, sq = 1 - 0.38 * e; if (h <= 0) { G.glow(g, x, py, 84 * s, '#ffc84a', 0.8 * u01(q * 4)); if (!low) for (i = 0; i < 6; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.3 * q; g.fillStyle = '#ffe49a'; g.fillRect(x + (i - 2.5) * 17 * s - 2, S.y0 - 10, 3 + i % 2 * 3, py - S.y0 - 30); g.restore(); } F.put(g, j4smPalm(), x, py, s * (1.2 - 0.2 * e), s * (1.2 - 0.2 * e) * sq, 0, Math.min(1, q * 5)); return; } if (h < 0.3) F.put(g, j4smPalm(), x, y, s * (1 + 0.3 * h), s * 0.62, 0, 1 - h / 0.3); if (h < 1) { G.glow(g, x, y, 104 * (1 - h), '#fff0b0', 1 - h); G.pillar(g, x, y + 4, 40 * (1 - h), 230, '#ffc84a', (1 - h) * 0.9); G.ring(g, x, y + 5, 20 + 100 * out(h), '#ffd24a', 1 - h, { w: 11 * (1 - h) + 0.5, sq: 0.5 }); G.ring(g, x, y + 5, 12 + 68 * out(h), '#ffffff', 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) { G.debris(g, x, y + 4, h, 3, '#a8845a', { n: low ? 8 : 20, r: 96, h: 64, s: 4, dark: '#2a180c' }); for (i = 0; i < (low ? 5 : 12); i++) G.dust(g, x + cos(i * 0.53) * (30 + 66 * out(h)), y + 8 + sin(i * 0.53) * 26 * out(h) - 10 * h, h, i, 0.5 * (1 - h), 0); for (i = 0; i < (low ? 8 : 20); i++) { var z = i * 2.4, r = (40 + 66 * hs(i, 3)) * out(h); F.put(g, j4smBead(i % 4 === 0), x + cos(z) * r, y + sin(z) * r * 0.5 - 74 * hs(i, 5) * 4 * h * (1 - h), 0.36, 0.36, 0, 1); } } } } });
kind('j4sm_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.06, (p.dur - el) / 0.8), s = p.big ? 0.95 : 0.76, cool = 1 - 0.8 * u01((el - 1.6) / 1), i; if (!(a > 0)) return; G.soft(g, x, y + 4, 80 * s, '#140a04', 0.55 * a, 0.5); G.crack(g, x, y + 3, 76 * s, 7, 0.9 * a, '#ffb84a'); F.put(g, j4smMark(0), x, y - 6, s * 1.06, s * 0.86, 0, a * (0.5 + 0.42 * cool)); G.glow(g, x, y + 4, 66 * s, '#ffb02a', 0.5 * a * cool, 0.6); F.put(g, j4smMark(1), x, y - 6, s * 1.06, s * 0.86, 0, a * cool * (0.86 + 0.14 * sin((V.calmN ? 0 : time) * 4))); if (!j4low(V)) for (i = 0; i < 12; i++) { var q = (time * 0.4 + hs(i, 3)) % 1; G.glow(g, x + (hs(i, 5) - 0.5) * 84 * s, y + 10 - 56 * q, 5, '#ffd88a', a * sin(PI * q) * 0.9); } } });
kind('j4sm_keep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.6), w = V.vu && V.vu[p.tid], n = 11, i, k = V.calmN ? 1 : G.io(u01(el / 0.7)); if (!(a > 0)) return; if (w && !w.gone) { x = w.x * 16 + 8; y = w.y * 16 + 8; } if (k >= 1) { G.glow(g, x, y, 24, '#ffd24a', 0.35 * a); var h = u01((el - 0.7) / 0.5); if (h < 1) G.ring(g, x, y + 2, 10 + 24 * h, '#fff0b0', 1 - h, { w: 3, sq: 0.6 }); } for (i = 0; i < n; i++) { var z = i * TAU / n + (V.calmN ? 0 : el * 1.3), ex = x + cos(z) * 19, ey = y + 7 + sin(z) * 9, sx = p.sx + cos(i * 2.4) * 74, sy = p.sy + sin(i * 2.4) * 40; F.put(g, j4smBead(i === 0), sx + (ex - sx) * k, sy + (ey - sy) * k - 44 * sin(PI * k), i ? 0.3 : 0.42, i ? 0.3 : 0.42, 0, a); } } });
both('samyeong', function (big) { var Bt = S('samyeong', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '염주 알마다 주먹, 끝에 큰 손바닥' : '염주 주먹 둘과 손바닥 치기',
    cast: function (c) { var o = { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 0.1 }; open(c, '#c8a060', Z + 0.6, 'qi'); c.smF = c.fx('sm_floor', o); c.smG = c.fx('sm_floor', { x: c.ux, y: c.uy, L: 1, top: 1, own: c.smF, big: big, at: [], dur: Z + 0.1 }); c.smA = [];
      var foe = []; c.near(c.ux, c.uy, 1.5, function (tx, ty) { if (foe.length < 6) foe.push([tx * 16 + 8, ty * 16 + 8]); }, 8); if (!foe.length) foe.push([c.cx * 16 + 8, c.cy * 16 + 8]);
      Bt.forEach(function (T, i) { var end = i === Bt.length - 1, lead = Math.min(end ? 0.26 : 0.14, T); c.smA.push(end ? c.fx('j4sm_palm', { x: c.ux, y: c.uy + 0.3, big: big, lead: lead, d: T - lead, dur: lead + 0.8 }) : c.fx('sm_fist', { x: c.ux, y: c.uy, pts: foe, i: i, lead: lead, d: T - lead, dur: lead + 0.42 })); }); K.G.buzz(c, 12); },
    cancel: function (c) { j4cut(c, ['smA']); if (c.smF) c.smF.dur = 0; if (c.smG) c.smG.dur = 0; },
    beat: function (c, i, last2) { if (c.smF) c.smF.at.push(c.smF.t); c.sfx(last2 ? 'slam' : 'punch').shake(last2 ? (big ? 0.58 : 0.46) : 0.2).stop(last2 ? 0.1 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 30); if (!last2) return;
      c.fx('j4sm_print', { x: c.ux, y: c.uy + 0.3, big: big, dur: big ? 4.6 : 4 }); var V = c.V, best = null, low = 9; for (var id in V.vu) { var w = V.vu[id]; if (w.gone || w.dying >= 0 || !w.u || w.u.side !== c.u.side || w.u.id === c.u.id || Math.hypot(w.x - c.ux, w.y - c.uy) > 3.6) continue; var r = w.u.hp / Math.max(1, w.u.mhp); if (r < low) { low = r; best = w; } }
      if (best) c.smA.push(c.fx('j4sm_keep', { x: best.x, y: best.y, tid: best.u.id, sx: c.ux * 16 + 8, sy: c.uy * 16 + 12, d: 0.55, dur: 3.6 }));
      c.boom('quakeHit').boom('slam').flash('#fff4cc', 0.07).light(c.ux, c.uy, 60, '#ffc84a', 0.9, 0.7); } };
});

// ── 장금: 도마 위의 칼질과 임금님의 수라상 (j4 다시 그림) ──
//   기본은 큰 도마 위에서 부엌칼이 척척 내려가 꽃으로 썬 당근과 무가 아군의 소반으로 날아간다. 각성은 해와 달과 다섯 봉우리 병풍 앞에 붉은 큰상이 놓이고 그릇이 하나씩 내려앉는다 (jg_table)
//   → 박자마다 아군 발치의 소반에서 숟가락이 떠지고 김이 오른다 (jg_portion)
//   → 병풍의 해와 달이 그림에서 빠져나와 아군 위를 넘어간다 (j4jg_sky). 기본은 꽃 모양 나물이 흩날린다 (이 영웅만의 여운)
function j4jgScreen() { return K.F4.bake('j4jg_screen', 190, 104, 3, function (q) { var F = K.F4, i, j; q.fillStyle = '#2a0c0a'; q.fillRect(0, 2, 190, 100); q.fillStyle = '#b8281e'; q.fillRect(3, 5, 184, 94); q.fillStyle = '#ffd24a'; q.fillRect(6, 8, 178, 88); q.save(); q.beginPath(); q.rect(8, 10, 174, 84); q.clip(); q.fillStyle = F.lg(q, 0, 10, 0, 94, [0, '#123a86', 0.55, '#3a7ad0', 1, '#9ad8f4']); q.fillRect(8, 10, 174, 84);
  [[18, 62], [172, 62]].forEach(function (b, s) { j4sh(q, [[b[0] - 30, 94], [b[0] - 12, 54], [b[0], 36], [b[0] + 12, 56], [b[0] + 30, 94]], F.lg(q, 0, 36, 0, 94, [0, '#4ad0a0', 0.5, '#1e8a6a', 1, '#0e4a46']), 2.4, '#0a2a30', false); }); [[58, 30], [132, 30]].forEach(function (b) { j4sh(q, [[b[0] - 32, 94], [b[0] - 14, 50], [b[0], b[1]], [b[0] + 14, 50], [b[0] + 32, 94]], F.lg(q, 0, 28, 0, 94, [0, '#6ae8b8', 0.5, '#2a9a78', 1, '#115048']), 2.4, '#0a2a30'); }); j4sh(q, [[50, 94], [80, 44], [95, 18], [110, 44], [140, 94]], F.lg(q, 0, 18, 0, 94, [0, '#a0ffd0', 0.4, '#38b488', 1, '#125a4a']), 2.6, '#0a2a30');
  q.strokeStyle = 'rgba(230,255,240,.55)'; q.lineWidth = 1.4; [[95, 18], [58, 30], [132, 30]].forEach(function (b) { for (i = -1; i <= 1; i++) { q.beginPath(); q.moveTo(b[0], b[1] + 5); q.quadraticCurveTo(b[0] + i * 8, b[1] + 22, b[0] + i * 15, b[1] + 44); q.stroke(); } }); [[30, 1], [160, -1]].forEach(function (b) { q.strokeStyle = '#3a0e08'; q.lineWidth = 6; q.beginPath(); q.moveTo(b[0], 94); q.quadraticCurveTo(b[0] + b[1] * 9, 72, b[0], 54); q.stroke(); q.strokeStyle = '#d8502a'; q.lineWidth = 3.4; q.stroke(); [[0, 52], [-11, 60], [11, 62], [3, 72]].forEach(function (e) { q.fillStyle = '#0a3a2a'; q.beginPath(); q.ellipse(b[0] + e[0], e[1], 12, 5.4, 0, 0, TAU); q.fill(); q.fillStyle = '#2aa04a'; q.beginPath(); q.ellipse(b[0] + e[0], e[1] - 1, 10.4, 4, 0, 0, TAU); q.fill(); }); });
  for (j = 0; j < 3; j++) for (i = 0; i < 13; i++) { var wx = 8 + i * 15 + (j % 2) * 7, wy = 84 + j * 5; q.fillStyle = '#0e3a7a'; q.beginPath(); q.arc(wx, wy + 5, 9, PI, 0); q.fill(); q.fillStyle = '#e8f8ff'; q.beginPath(); q.arc(wx, wy + 5, 7.4, PI, 0); q.fill(); q.fillStyle = '#4a9ae0'; q.beginPath(); q.arc(wx, wy + 5.6, 5.2, PI, 0); q.fill(); } q.restore(); q.fillStyle = 'rgba(40,10,8,.5)'; for (i = 1; i < 6; i++) q.fillRect(8 + i * 29 - 0.8, 8, 1.8, 88); }); }
function j4jgOrb(moon) { return K.F4.bake('j4jg_orb' + (moon ? 1 : 0), 44, 44, 4, function (q) { var F = K.F4; q.fillStyle = moon ? '#5a6a9a' : '#5a0a08'; q.beginPath(); q.arc(22, 22, 20, 0, TAU); q.fill(); q.fillStyle = moon ? F.rg(q, 16, 15, 2, 24, [0, '#ffffff', 0.6, '#eef4ff', 1, '#b8c8ee']) : F.rg(q, 16, 15, 2, 24, [0, '#ffb07a', 0.5, '#f0482a', 1, '#b81810']); q.beginPath(); q.arc(22, 22, 17.6, 0, TAU); q.fill(); }); }
function j4jgTable() { return K.F4.bake('j4jg_tab', 170, 84, 3, function (q) { var F = K.F4, i; [[30, 44], [140, 44], [62, 52], [108, 52]].forEach(function (b) { j4sh(q, [[b[0] - 7, b[1]], [b[0] + 7, b[1]], [b[0] + 4, b[1] + 18], [b[0] + 10, b[1] + 27], [b[0] - 10, b[1] + 27], [b[0] - 4, b[1] + 18]], F.lg(q, b[0] - 8, 0, b[0] + 8, 0, [0, '#e0482a', 1, '#6a100e']), 3, '#2a0806'); }); [[50, '#2a0806', 82, 29], [46, '#8a1812', 80, 27], [38, '#ffcf5a', 80, 27], [36.6, '#d8301e', 77.6, 25.4]].forEach(function (b) { q.fillStyle = b[1]; q.beginPath(); q.ellipse(85, b[0] - 6, b[2], b[3], 0, 0, TAU); q.fill(); }); q.fillStyle = F.rg(q, 60, 20, 4, 90, [0, 'rgba(255,190,140,.65)', 0.5, 'rgba(255,120,80,.15)', 1, 'rgba(90,0,0,.35)']); q.beginPath(); q.ellipse(85, 30.6, 77, 25, 0, 0, TAU); q.fill(); }); }
var J4JG_FOOD = ['#fffdf0', '#8ac83a', '#ffb02a', '#e8482a', '#fff2c8', '#b8703a', '#ff8a4a', '#4aa05a', '#f0d070', '#c83a5a'];
function j4jgBowl(k) { return K.F4.bake('j4jg_bowl' + k, 34, 28, 4, function (q) { var F = K.F4, br = k % 3 === 2, i, C = J4JG_FOOD[k % 10]; j4sh(q, [[4, 13], [7, 23], [12, 26], [22, 26], [27, 23], [30, 13]], F.lg(q, 4, 0, 30, 0, br ? [0, '#fff0a8', 0.5, '#e0a83a', 1, '#8a5a18'] : [0, '#ffffff', 0.55, '#dce8ee', 1, '#8aa0b0']), 2.6, '#1c1410'); if (!br) { q.strokeStyle = '#3a7ac0'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(7, 19); q.quadraticCurveTo(17, 22.6, 27, 19); q.stroke(); } q.fillStyle = '#1c1410'; q.beginPath(); q.ellipse(17, 12.4, 14.4, 5.2, 0, 0, TAU); q.fill(); q.fillStyle = br ? '#ffe28a' : '#ffffff'; q.beginPath(); q.ellipse(17, 12.2, 13, 4.2, 0, 0, TAU); q.fill(); q.fillStyle = '#3a1a10'; q.beginPath(); q.ellipse(17, 10.4, 11.2, k ? 5.6 : 8, 0, 0, TAU); q.fill(); q.fillStyle = C; q.beginPath(); q.ellipse(17, 9.8, 10, k ? 4.6 : 7, 0, 0, TAU); q.fill(); for (i = 0; i < 9; i++) { q.fillStyle = i % 3 ? 'rgba(255,255,255,.55)' : ['#c83a2a', '#3a8a3a', '#ffd24a'][k % 3]; if (!k && i % 3 === 0) continue; q.beginPath(); q.ellipse(9 + hs(i, k) * 16, 7 + hs(i, k + 5) * 5, 1.9, 1, i, 0, TAU); q.fill(); } }); }
function j4jgPot() { return K.F4.bake('j4jg_pot', 46, 48, 4, function (q) { var F = K.F4, i; j4sh(q, [[14, 36], [32, 36], [36, 46], [10, 46]], '#b07a28', 2.8, '#1c1410'); j4sh(q, [[3, 20], [7, 33], [16, 38], [30, 38], [39, 33], [43, 20]], F.lg(q, 3, 0, 43, 0, [0, '#fff4b8', 0.4, '#f0b83a', 1, '#8a5a14']), 3, '#1c1410'); q.fillStyle = '#1c1410'; q.beginPath(); q.ellipse(23, 19, 21, 7, 0, 0, TAU); q.fill(); for (i = 0; i < 14; i++) { q.fillStyle = J4JG_FOOD[i % 10]; q.beginPath(); q.ellipse(23 + cos(i * TAU / 14) * 15, 18.4 + sin(i * TAU / 14) * 4.6, 4, 2.6, 0, 0, TAU); q.fill(); } j4sh(q, [[16, 20], [18, 3], [28, 3], [30, 20]], F.lg(q, 16, 0, 30, 0, [0, '#fff4b8', 0.5, '#e8a82a', 1, '#8a5a14']), 2.8, '#1c1410'); q.fillStyle = '#ff5a1a'; q.beginPath(); q.ellipse(23, 4, 4, 1.8, 0, 0, TAU); q.fill(); }); }
function j4jgBoard() { return K.F4.bake('j4jg_board', 150, 56, 3, function (q) { var F = K.F4, i; j4sh(q, [[14, 6], [136, 6], [148, 36], [2, 36]], F.lg(q, 0, 6, 0, 36, [0, '#f0c888', 1, '#d8a058']), 4, '#3a1e0c'); j4sh(q, [[2, 36], [148, 36], [146, 50], [4, 50]], F.lg(q, 0, 36, 0, 50, [0, '#a86a30', 1, '#6a3c18']), 4, '#3a1e0c'); q.strokeStyle = 'rgba(150,90,40,.6)'; q.lineWidth = 1.6; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(14 - i * 2, 12 + i * 5); q.quadraticCurveTo(75, 8 + i * 6, 136 + i * 2, 12 + i * 5); q.stroke(); } }); }
function j4jgKnife() { return K.F4.bake('j4jg_knife', 92, 44, 4, function (q) { var F = K.F4; j4sh(q, [[56, 8], [88, 6], [91, 14], [88, 20], [56, 20]], F.lg(q, 0, 6, 0, 20, [0, '#a86a3a', 1, '#4a2410']), 3.4, '#1c0e08'); j4sh(q, [[4, 10], [56, 6], [58, 36], [14, 38], [3, 26]], F.lg(q, 0, 6, 0, 38, [0, '#8a96aa', 0.6, '#d0dae8', 0.84, '#ffffff', 1, '#b8c4d4']), 3.4, '#1c1e28'); q.fillStyle = '#ffd24a'; q.fillRect(55, 7, 4, 14); q.fillStyle = 'rgba(255,255,255,.7)'; q.fillRect(10, 31, 44, 2.4); }); }
function j4jgCut(k) { return K.F4.bake('j4jg_cut' + k, 26, 26, 4, function (q) { var i, C = [['#ff8a2a', '#ffc27a', '#a8400a'], ['#fffef4', '#e8f4dc', '#8aa06a'], ['#8ad85a', '#d8ffb0', '#2a6a1a']][k]; for (var s = 0; s < 2; s++) { q.fillStyle = s ? C[0] : C[2]; for (i = 0; i < 5; i++) { q.beginPath(); q.arc(13 + cos(i * TAU / 5 - 1.57) * 6, 13 + sin(i * TAU / 5 - 1.57) * 6, s ? 4.6 : 6.2, 0, TAU); q.fill(); } } q.fillStyle = C[1]; q.beginPath(); q.arc(13, 13, 4.4, 0, TAU); q.fill(); }); }
function j4jgSoban() { return K.F4.bake('j4jg_soban', 46, 30, 4, function (q) { var F = K.F4; [[10, 14], [36, 14], [23, 18]].forEach(function (b) { j4sh(q, [[b[0] - 2, b[1]], [b[0] + 2, b[1]], [b[0] + 3, b[1] + 10], [b[0] - 3, b[1] + 10]], '#7a3a1a', 2, '#1c0e08'); }); q.fillStyle = '#1c0e08'; q.beginPath(); q.ellipse(23, 14, 22, 8.4, 0, 0, TAU); q.fill(); q.fillStyle = '#8a3a1e'; q.beginPath(); q.ellipse(23, 13.6, 20.4, 7, 0, 0, TAU); q.fill(); q.fillStyle = '#d8743a'; q.beginPath(); q.ellipse(23, 12, 20.4, 6.8, 0, 0, TAU); q.fill(); F.put(q, j4jgBowl(0), 15, 8, 0.5, 0.5, 0, 1); F.put(q, j4jgBowl(3), 31, 9, 0.46, 0.46, 0, 1); F.put(q, j4jgBowl(7), 23, 14, 0.36, 0.36, 0, 1); }); }
function j4jgSteam(g, x, y, H, w, t, sd, a, gold) { var i, s; g.save(); g.lineCap = 'round'; for (s = 0; s < 2; s++) for (i = 1; i <= 9; i++) { var u = i / 9, v = (i - 1) / 9; g.globalAlpha = a * sin(PI * (0.1 + 0.9 * u)) * (s ? 0.75 : 0.3); g.strokeStyle = s ? '#fffdf4' : gold ? '#ffd88a' : '#f0e4d0'; g.lineWidth = (2 + 8 * u) * (s ? 0.4 : 1.1); g.beginPath(); g.moveTo(x + sin(v * 5 - t * 2.2 + sd) * w * v, y - H * v); g.lineTo(x + sin(u * 5 - t * 2.2 + sd) * w * u, y - H * u); g.stroke(); } g.restore(); }
kind('jg_table', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, t = f * p.dur, a = Math.min(1, t / 0.12, (p.dur - t) / 0.6), i, k, B = p.B, low = j4low(V), tm = V.calmN ? 0.5 : time, s = p.s, sc = p.sc || 0.66; if (!(a > 0)) return; x += p.sx; y += p.sy;
  if (p.big) { var op = V.calmN ? 1 : out(u01(t / 0.35)), n = 11, end = B[B.length - 1]; G.glow(g, x, y - 46 * sc, 130 * sc, '#ffd88a', 0.5 * a); F.put(g, j4jgScreen(), x, y - 88 * sc, sc * op, sc, 0, a); [[132, 0], [58, 1]].forEach(function (b) { if (t < end + 0.35) F.put(g, j4jgOrb(b[1]), x + (b[0] - 95) * sc * op, y - 118 * sc, 0.5 * sc * op, 0.5 * sc, 0, a); }); k = V.calmN ? 1 : G.back(u01((t - 0.08) / 0.3)); G.soft(g, x, y + 6, 74 * sc, '#140806', 0.7 * a, 0.3); F.put(g, j4jgTable(), x, y - 34 * sc + 20 * (1 - k), sc * k, sc * k, 0, a);
    for (i = 0; i < n; i++) { var T = 0.3 + (end - 0.45) * i / n, d = V.calmN ? 1 : u01((t - T) / 0.22), z = -2.5 + i * TAU / n, bx = x + cos(z) * 54 * sc, by = y + (-50 + sin(z) * 14) * sc; if (d <= 0) continue; F.put(g, j4jgBowl(i), bx, by - (1 - d * d) * 60, 0.86 * sc, 0.86 * sc * (d < 1 ? 1.1 : 1), 0, a); if (d >= 1 && t - T > 0.22 && t - T < 0.5) G.flare(g, bx, by, 16 * (1 - (t - T - 0.22) / 0.28), '#fff4c8', 0.9, 0.2); if (d >= 1 && !low && i % 3 === 0) j4jgSteam(g, bx, by - 8 * sc, 24, 4, tm, i, 0.6 * a); }
    F.put(g, j4jgPot(), x, y - 62 * sc, sc, sc, 0, a * u01(t / 0.3)); for (i = 0; i < (low ? 1 : 3); i++) j4jgSteam(g, x + (i - 1) * 7, y - 84 * sc, 54 + 10 * i, 8, tm, i * 2, a * 0.9, true); return; }
  k = V.calmN ? 1 : G.back(u01(t / 0.25)); G.soft(g, x, y + 4, 56 * sc * 1.4, '#140806', 0.7 * a, 0.3); F.put(g, j4jgBoard(), x, y - 20 * sc * 1.3, sc * 1.3 * k, sc * 1.3 * k, 0, a); var chop = V.calmN ? 0.4 : Math.abs(sin(t * 15)), on = t < B[B.length - 1] + 0.1, kx = on && !V.calmN ? 30 - ((t * 0.9) % 1) * 60 : 34; for (i = 0; i < 9; i++) { var q = (i - 4) * 9; if (q > kx - 6 && on) { F.put(g, [j4jgCut(0), j4jgCut(1), j4jgCut(2)][i % 3], x + q * sc * 1.5, y - 27 * sc * 1.3, 0.56, 0.4, i, a); } else { g.fillStyle = '#5a2408'; g.globalAlpha = a; g.fillRect(x + (q - 5) * sc * 1.5, y - 42 * sc * 1.3, 9, 11); g.fillStyle = i % 2 ? '#ff9a3a' : '#ffb25a'; g.fillRect(x + (q - 5) * sc * 1.5, y - 41 * sc * 1.3, 8.6, 9.4); g.globalAlpha = 1; } }
  F.put(g, j4jgKnife(), x + kx * sc * 1.5 + 18, y - (on ? 50 + 30 * chop : 30) * sc * 1.3, sc * 1.25, sc * 1.25, on ? -0.16 * chop : 0.1, a); if (on && chop < 0.25 && !V.calmN) { G.flare(g, x + kx * sc * 1.5, y - 28, 18, '#ffffff', 0.9, 0.3); } if (!V.calmN && on) for (i = 0; i < (low ? 3 : 8); i++) { var e = (t * 1.4 + i / 8) % 1; F.put(g, j4jgCut(i % 3), x + (hs(i, 3) - 0.5) * 90 * e, y - 36 - 70 * e * (1 - e) * 2 * (0.6 + hs(i, 5) * 0.6), 0.42, 0.42, e * 9, a * sin(PI * e)); } } });
kind('jg_portion', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, w = p.tid != null && V.vu ? V.vu[p.tid] : null, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.4), h = u01(el / 0.55), d, tm = V.calmN ? 0.4 : time; if (w && !w.gone) { x = w.x * 16 + 8; y = w.y * 16 + 8; } if (!(a > 0)) return; if (h < 1) { G.ring(g, x, y + 8, 6 + 26 * out(h), '#ffe0a0', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); G.glow(g, x, y, 30, '#ffcf7a', 0.7 * (1 - h)); } d = V.calmN ? 1 : u01(el / 0.18); if (p.fst) F.put(g, j4jgSoban(), x, y + 9 - 34 * (1 - d) * (1 - d), 0.72, 0.72, 0, a); if (!j4low(V)) { j4jgSteam(g, x - 5, y + 2, 32, 4, tm, p.sd, a * 0.9, p.fin); j4jgSteam(g, x + 6, y + 3, 27, 4, tm, p.sd + 2, a * 0.8, p.fin); } if (el < 0.7) { h = el / 0.7; var sy = y + 2 - 26 * G.io(Math.min(1, h * 1.5)); g.save(); g.globalAlpha *= 1 - u01((h - 0.75) / 0.25); g.translate(x + 9, sy); g.rotate(-0.5 + 0.3 * h); g.lineCap = 'round'; g.strokeStyle = '#3a2408'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(2, 0); g.lineTo(15, -3); g.stroke(); g.strokeStyle = '#ffd24a'; g.lineWidth = 1.8; g.stroke(); g.fillStyle = '#3a2408'; g.beginPath(); g.ellipse(-2, 0.6, 6, 3.6, 0, 0, TAU); g.fill(); g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(-2, 0.4, 4.8, 2.5, 0, 0, TAU); g.fill(); g.fillStyle = '#fffdf4'; g.beginPath(); g.ellipse(-2, -1.4, 4, 2.6, 0, 0, TAU); g.fill(); g.restore(); } } });
kind('j4jg_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.7), i; if (!(a > 0)) return;
  if (p.big) { for (i = 0; i < 2; i++) { var q = V.calmN ? 0.6 : G.io(u01(el / (p.dur - 0.5))), sg = i ? -1 : 1, ax = x + p.sx + (i ? -37 : 37) * p.sc, ay = y + p.sy - 118 * p.sc, tx = x + sg * 62, ty = Math.max(S.y0 + 46, y - 92) + 10 * i, px = ax + (tx - ax) * q, py = ay + (ty - ay) * q - 26 * sin(PI * q), s = 0.5 * p.sc + 0.72 * out(q); G.glow(g, px, py, 62 * s + 10, i ? '#d8e8ff' : '#ff9a5a', 0.85 * a); if (!j4low(V)) for (var j = 0; j < 8; j++) { var z = j * TAU / 8 + el * 0.3 * sg; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.32 * a * u01(q * 2); g.fillStyle = i ? '#cfe0ff' : '#ffb05a'; g.beginPath(); g.moveTo(px + cos(z - 0.06) * 24 * s, py + sin(z - 0.06) * 24 * s); g.lineTo(px + cos(z) * (44 + 9 * sin(el * 3 + j)) * s, py + sin(z) * (44 + 9 * sin(el * 3 + j)) * s); g.lineTo(px + cos(z + 0.06) * 24 * s, py + sin(z + 0.06) * 24 * s); g.fill(); g.restore(); } F.put(g, j4jgOrb(i), px, py, s, s, 0, a); } }
  if (!V.calmN) for (i = 0; i < (V.lite ? 7 : 18); i++) { var v = (el * 0.3 + hs(i, 3)) % 1; F.put(g, j4jgCut(i % 3), x + (hs(i, 5) - 0.5) * 150 + 9 * sin(el * 2 + i), y - 96 + 120 * v, 0.34 + 0.2 * hs(i, 7), (0.34 + 0.2 * hs(i, 7)) * (0.5 + 0.5 * Math.abs(cos(el * 3 + i))), el * 2 + i, a * sin(PI * v) * (p.big ? 0.8 : 1)); } } });
both('janggeum', function (big) { var B = S('janggeum', big).beats;
  return { motion: big ? '병풍 앞에 수라상 차리기' : '칼질로 아군의 소반 차리기',
    cast: function (c) { var V = c.V, mid = (V.W / V.k || 192) / 2, s = c.ux * 16 + 8 - (V.cam ? V.cam.x : 0) > mid ? -1 : 1; open(c, '#ffb07a', big ? 2.2 : 2, 'heal');
      c.soban = c.fx('jg_table', { x: c.ux, y: c.uy, big: big, step: -1, at: 0, s: s, B: B, sc: 0.72, sx: s * (big ? 34 : 40), sy: -24, dur: B[B.length - 1] + (big ? 3.2 : 2) }); c.jgs = s; if (!big) for (var i = 0; i < 6; i++) c.at(0.12 + i * 0.21, function (c2) { c2.sfx('hit'); }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.soban) c.soban.dur = 0; },
    beat: function (c, i, fin) { var n = 0; if (c.soban) { c.soban.step = i; c.soban.at = c.soban.t; }
      c.hits(function (x, y, k, w) { if (w.role !== 'shade') c.fx('jg_portion', { x: x, y: y, tid: w.id, sd: n++, big: big, fin: fin, fst: !i, heart: w.hp < w.mhp, dur: !i ? (big ? 3.4 : 3) : 1.3 }); }, c.lite ? 4 : 9);
      c.sfx('heal').shake(0.1).light(c.ux, c.uy, 46, '#ffd08a', 0.7, 0.5); K.G.buzz(c, fin ? [40, 30, 90] : 18);
      if (fin) { c.fx('j4jg_sky', { x: c.ux, y: c.uy, big: big, sc: 0.72, sx: (c.jgs || 1) * 34, sy: -24, d: big ? 0.35 : 0, dur: big ? 4 : 3.2 }); c.flash('#fff4d8', 0.05).sfx('magic'); } } };
});

// ── 정약용: 하늘만 한 거중기와 수원 화성 (j4 다시 그림) ──
//   통나무 틀에 도르래가 줄줄이 달린 거중기가 서고 (jk_crane), 밧줄 갈고리가 적을 한가운데로 끌어온다 (jk_hook) → 매달린 큰 성돌이 줄을 놓고 떨어진다 (jk_land)
//   → 각성은 떨어진 성돌이 저절로 쌓여 적 뒤에 수원 화성의 성문과 깃발이 선다 (j4jk_fort, 이 영웅만의 여운). 기본은 큰 바위가 남고 빈 갈고리가 흔들린다
function j4jkBlock(k) { return K.F4.bake('j4jk_block' + k, 66, 50, 4, function (q) { var F = K.F4, i; j4sh(q, [[3, 14], [14, 3], [63, 3], [63, 34], [52, 47], [3, 47]], '#4a4650', 4, '#17141c'); j4sh(q, [[3, 14], [52, 14], [52, 47], [3, 47]], F.lg(q, 0, 14, 0, 47, k ? [0, '#e0dce0', 1, '#8a8690'] : [0, '#c8b494', 1, '#7a6a58']), 1.6, '#2a2630'); j4sh(q, [[3, 14], [14, 3], [63, 3], [52, 14]], k ? '#ffffff' : '#f0e0c0', 1.6, '#2a2630'); q.strokeStyle = 'rgba(50,44,56,.5)'; q.lineWidth = 1.6; for (i = 0; i < 7; i++) { var x = 8 + hs(i, 3) * 38, y = 19 + hs(i, 5) * 22; q.beginPath(); q.moveTo(x, y); q.lineTo(x + 5, y + 2); q.stroke(); } [[17, 1], [40, 1]].forEach(function (b) { q.fillStyle = '#3a1e0c'; q.beginPath(); q.moveTo(b[0], 14); q.lineTo(b[0] + 6, 14); q.lineTo(b[0] + 6, 47); q.lineTo(b[0], 47); q.fill(); q.fillStyle = '#d8a458'; q.fillRect(b[0] + 1, 14, 4, 32); for (i = 0; i < 6; i++) { q.fillStyle = '#8a5a28'; q.fillRect(b[0] + 1, 16 + i * 5.4, 4, 1.4); } }); }); }
function j4jkWheel() { return K.F4.bake('j4jk_wheel', 24, 24, 4, function (q) { var i; q.fillStyle = '#1c0e08'; q.beginPath(); q.arc(12, 12, 11, 0, TAU); q.fill(); q.fillStyle = '#e0a04a'; q.beginPath(); q.arc(12, 12, 9.2, 0, TAU); q.fill(); q.fillStyle = '#6a3a18'; q.beginPath(); q.arc(12, 12, 6.4, 0, TAU); q.fill(); q.strokeStyle = '#ffd088'; q.lineWidth = 2; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(12 - cos(i * 1.05) * 6, 12 - sin(i * 1.05) * 6); q.lineTo(12 + cos(i * 1.05) * 6, 12 + sin(i * 1.05) * 6); q.stroke(); } q.fillStyle = '#ffe28a'; q.beginPath(); q.arc(12, 12, 2.6, 0, TAU); q.fill(); }); }
function j4jkFrame() { return K.F4.bake('j4jk_frame', 150, 170, 3, function (q) { var F = K.F4, i; function log(x0, y0, x1, y1, w) { var an = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); q.save(); q.translate(x0, y0); q.rotate(an); q.fillStyle = '#1c0e08'; q.fillRect(-2, -w / 2 - 2, L + 4, w + 4); q.fillStyle = F.lg(q, 0, -w / 2, 0, w / 2, [0, '#e8b070', 0.45, '#b0713a', 1, '#5a3014']); q.fillRect(0, -w / 2, L, w); q.strokeStyle = 'rgba(70,34,12,.55)'; q.lineWidth = 1; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(L * (0.06 + 0.3 * i), -w * 0.1); q.lineTo(L * (0.26 + 0.3 * i), w * 0.1 - 1); q.stroke(); } q.restore(); }
  log(32, 24, 44, 150, 7); log(118, 24, 106, 150, 7); log(30, 22, 10, 166, 11); log(120, 22, 140, 166, 11); log(14, 126, 136, 126, 8); log(6, 20, 144, 20, 14); log(22, 52, 128, 52, 9); [[6, 20], [144, 20]].forEach(function (b) { q.fillStyle = '#1c0e08'; q.beginPath(); q.arc(b[0], b[1], 9, 0, TAU); q.fill(); q.fillStyle = '#f0c080'; q.beginPath(); q.arc(b[0], b[1], 7, 0, TAU); q.fill(); q.strokeStyle = '#a06a34'; q.lineWidth = 1.4; q.beginPath(); q.arc(b[0], b[1], 4, 0, TAU); q.stroke(); }); [30, 120, 22, 128].forEach(function (b, i) { q.fillStyle = '#e8c88a'; q.fillRect(b - 8, i < 2 ? 12 : 46, 16, 3); q.fillRect(b - 8, i < 2 ? 18 : 52, 16, 3); }); [[14, 126], [136, 126]].forEach(function (b) { q.fillStyle = '#1c0e08'; q.beginPath(); q.arc(b[0], b[1], 15, 0, TAU); q.fill(); q.fillStyle = '#c8843a'; q.beginPath(); q.arc(b[0], b[1], 13, 0, TAU); q.fill(); q.fillStyle = '#3a1e0c'; q.beginPath(); q.arc(b[0], b[1], 8.6, 0, TAU); q.fill(); q.strokeStyle = '#ffd088'; q.lineWidth = 2.6; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(b[0] - cos(i * PI / 4) * 12, b[1] - sin(i * PI / 4) * 12); q.lineTo(b[0] + cos(i * PI / 4) * 12, b[1] + sin(i * PI / 4) * 12); q.stroke(); } }); }); }
function j4jkRope(g, x0, y0, x1, y1, sag, a, w) { g.save(); g.lineCap = 'round'; [['#2a1408', (w || 2.6) + 1.8], ['#d8a458', w || 2.6], ['#fff0c0', (w || 2.6) * 0.3]].forEach(function (c) { g.globalAlpha = a; g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); g.stroke(); }); g.restore(); }
function j4jkTop(p, V, y) { return Math.max(K.F4.scr(V).y0 + 12, y - 122 * p.sc); }
kind('jk_crane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.6), sc = p.sc, up = V.calmN ? 1 : G.back(u01((el - (p.side > 0 ? 0.1 : 0)) / 0.3)), cx = x + p.side * 46, top = j4jkTop(p, V, y), i, dn = el - p.drop, H = y + 14 - top; if (!(a > 0)) return;
  if (!p.L) { G.soft(g, cx, y + 12, 62 * sc, '#140c08', 0.7 * a, 0.3); g.save(); g.translate(cx, y + 16); g.scale(sc, H / 150 * up); F.put(g, j4jkFrame(), 0, -85, 1, 1, 0, a); g.restore(); if (el < 0.4 && !V.calmN) for (i = 0; i < 5; i++) G.dust(g, cx + (i - 2) * 24 * sc, y + 14, el / 0.4, i + 3, 0.5 * (1 - el / 0.4), 0); return; }
  var wy = top + 15, w2 = wy + 20 + (dn < 0 ? 0 : 3 * sin(el * 9) * Math.exp(-2 * dn)), spin = V.calmN ? 0 : dn < 0 ? el * 5 : p.drop * 5 + 14 * (1 - Math.exp(-3 * dn)), ox = V.calmN ? 0 : (dn < 0 ? 3 * sin(el * 4 + p.side) : 12 * sin(dn * 5) * Math.exp(-0.7 * dn)); g.save(); g.globalAlpha *= up; for (i = -1; i <= 1; i++) { j4jkRope(g, cx + i * 19 * sc, wy, cx + i * 19 * sc * 0.9 + ox * 0.5, w2 + 12, 0, a, 1.6); F.put(g, j4jkWheel(), cx + i * 19 * sc, wy, 0.66 * sc + 0.1, 0.66 * sc + 0.1, spin * (i % 2 ? 1 : -1), a); F.put(g, j4jkWheel(), cx + i * 17 * sc + ox * 0.5, w2 + 12, 0.54 * sc + 0.1, 0.54 * sc + 0.1, -spin, a); } j4jkRope(g, cx + 19 * sc, wy, cx + 58 * sc, y - 24 * sc, 0, a, 1.8); j4jkRope(g, cx - 19 * sc, wy, cx - 58 * sc, y - 24 * sc, 0, a, 1.8);
  var tx = cx + (x - cx) * (V.calmN ? 1 : G.io(u01((el - p.drop + 0.34) / 0.24))) + ox, lift = V.calmN ? 1 : 0.3 + 0.7 * out(u01(el / Math.max(0.3, p.drop - 0.12))), by = y - 8 - (y - 8 - w2 - 34) * lift; if (dn < 0) { j4jkRope(g, cx - 12 * sc + ox * 0.5, w2 + 16, tx - 15, by - 14, 0, a, 2); j4jkRope(g, cx + 12 * sc + ox * 0.5, w2 + 16, tx + 15, by - 14, 0, a, 2); F.put(g, j4jkBlock(p.big ? 1 : 0), tx, by, 0.92, 0.92, 0.05 * sin(el * 4), a); } else if (dn < 0.12 && !V.calmN) { i = dn / 0.12; F.put(g, j4jkBlock(p.big ? 1 : 0), x, by + (y - 10 - by) * i * i, 0.96, 1.04, 0, a); } else if (!p.big && dn > 1) { by = y - 8 - (y - 8 - w2 - 34) * (V.calmN ? 1 : G.io(u01((dn - 1) / 0.9))); ox = V.calmN ? 0 : 4 * sin(dn * 3) * u01(dn - 1); j4jkRope(g, cx - 12, w2 + 16, x + ox - 15, by - 14, 0, a, 2); j4jkRope(g, cx + 12, w2 + 16, x + ox + 15, by - 14, 0, a, 2); F.put(g, j4jkBlock(0), x + ox, by, 0.92, 0.92, 0.04 * sin(dn * 3), a); } else { j4jkRope(g, cx + ox * 0.4, w2 + 16, cx + ox * 1.6, w2 + 44, 0, a, 2); g.strokeStyle = '#1a1c28'; g.lineWidth = 4.4; g.lineCap = 'round'; g.globalAlpha *= a; g.beginPath(); g.arc(cx + ox * 1.6, w2 + 49, 5, -1.57, 2.4); g.stroke(); g.strokeStyle = '#d0dcec'; g.lineWidth = 2; g.stroke(); } g.restore(); } });
kind('jk_hook', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, T = p.T, a = Math.min(1, (p.dur - el) / 0.2); if (!(a > 0)) return; (p.rig.ids || []).forEach(function (id, i) { var w = V.vu && V.vu[id]; if (!w || w.gone) return; var tx = w.x * 16 + 8, ty = w.y * 16 + 4, sx = x + (p.rig.big ? (i % 2 ? 46 : -46) : 0), sy = j4jkTop(p, V, y) + 46, q = V.calmN ? 1 : out(u01((el - 0.03 * i) / (T * 0.72))), hx = sx + (tx - sx) * q, hy = sy + (ty - sy) * q, an = Math.atan2(ty - sy, tx - sx), ten = u01((el - T) / 0.05); j4jkRope(g, sx, sy, hx, hy, 22 * (1 - ten) * (1 - q * 0.4), a, 2.8); g.save(); g.translate(hx, hy); g.rotate(an); g.globalAlpha *= a; g.lineCap = 'round'; [['#14141c', 7], ['#a8b8cc', 4], ['#ffffff', 1.3]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.moveTo(-4, 0); g.lineTo(3, 0); g.arc(4, 6, 6, -1.57, 1.9); g.stroke(); }); g.restore(); if (ten > 0 && el - T < 0.25) { var h = (el - T) / 0.25; G.ring(g, tx, ty + 4, 6 + 20 * h, '#ffe0a0', 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.6 }); G.flare(g, tx, ty, 20 * (1 - h), '#fff6d8', 1 - h, 0.4); if (!V.calmN) G.lines(g, tx, ty, 20, 30, '#fff0c8', 0.7 * (1 - h), { n: 6, sd: i, w: 2 }); } }); } });
kind('jk_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, h = u01(el / 0.7), i, low = j4low(V), a = Math.min(1, (p.dur - el) / 0.5), C = p.big ? '#a8ffe8' : '#ffd88a'; y += 4; (p.pts || []).forEach(function (b, k) { var v = u01((el - 0.02 * k) / 0.35); if (v < 1) { G.flare(g, b[0], b[1] - 4, 24 * (1 - v), '#ffffff', 1 - v, k); if (!V.calmN) G.sparks(g, b[0], b[1], v, k + 5, C, { n: low ? 3 : 7, r: 26, up: 0.8 }); } }); if (h < 1) { if (el < 0.1) G.glow(g, x, y - 6, 88, '#fff8e0', 1 - el / 0.1); G.ring(g, x, y + 4, 14 + 82 * out(h), C, 1 - h, { w: 9 * (1 - h) + 0.5, sq: 0.45 }); G.ring(g, x, y + 4, 10 + 54 * out(h), '#ffffff', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.45 }); if (!V.calmN) { G.debris(g, x, y, h, 5, '#b8a894', { n: low ? 7 : 18, r: 74, h: 50, s: 4, dark: '#2a242c' }); for (i = 0; i < (low ? 5 : 12); i++) G.dust(g, x + cos(i * 0.53) * (22 + 54 * out(h)), y + 8 + sin(i * 0.53) * 16 * out(h) - 12 * h, h, i, 0.55 * (1 - h), 0, ['#6a5c50', '#b8a590', '#f0e4d0']); } } if (p.keep && el < 1) F.put(g, j4jkBlock(p.big ? 1 : 0), x, y - 12 + (V.calmN ? 0 : 3 * Math.exp(-9 * el) * sin(el * 60)), 0.92, 0.92, 0, 1); } });
kind('j4jk_crack', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.05, (p.dur - el) / 0.8); G.soft(g, x, y + 7, 54, '#120c0a', 0.6 * a, 0.5); G.crack(g, x, y + 7, p.r * (V.calmN ? 1 : out(u01(el / 0.2))), p.sd, a, '#c8a070'); } });
function j4jkGate() { return K.F4.bake('j4jk_gate', 210, 128, 3, function (q) { var F = K.F4, i, j; for (j = 0; j < 5; j++) for (i = 0; i < 11; i++) { var x = i * 20 - (j % 2) * 10, y = 72 + j * 11; if (x < -6 || (x > 76 && x < 116 && j > 1)) continue; var w = Math.min(20, 210 - x); q.fillStyle = '#1e1a22'; q.fillRect(Math.max(0, x), y, w, 11); q.fillStyle = ['#c0bac0', '#a8a2aa', '#d8d2d4', '#b4aeb4'][Math.floor(hs(i, j + 2) * 4)]; q.fillRect(Math.max(1, x + 1), y + 1, w - 2, 9); q.fillStyle = 'rgba(255,255,255,.4)'; q.fillRect(Math.max(1, x + 1), y + 1, w - 2, 2); } for (i = 0; i < 11; i++) { q.fillStyle = '#1e1a22'; q.fillRect(i * 19.4, 60, 15, 13); q.fillStyle = '#9a4a34'; q.fillRect(i * 19.4 + 1.4, 61.4, 12.2, 11); q.fillStyle = '#2a1410'; q.fillRect(i * 19.4 + 6, 65, 3, 5); } q.fillStyle = '#1e1a22'; q.beginPath(); q.moveTo(78, 127); q.lineTo(78, 98); q.arc(105, 98, 27, PI, 0); q.lineTo(132, 127); q.fill(); q.fillStyle = '#e8e2e0'; q.beginPath(); q.moveTo(81, 127); q.lineTo(81, 98); q.arc(105, 98, 24, PI, 0); q.lineTo(129, 127); q.fill(); q.fillStyle = '#3a1408'; q.beginPath(); q.moveTo(86, 127); q.lineTo(86, 99); q.arc(105, 99, 19, PI, 0); q.lineTo(124, 127); q.fill(); q.fillStyle = '#8a3018'; q.fillRect(88, 100, 16, 27); q.fillRect(106, 100, 16, 27); q.fillStyle = '#ffd24a'; for (i = 0; i < 9; i++) { q.beginPath(); q.arc([92, 98, 110, 116][i % 4], 104 + Math.floor(i / 4) * 8, 1.5, 0, TAU); q.fill(); }
  q.fillStyle = '#1e1a22'; q.fillRect(50, 34, 110, 30); q.fillStyle = '#2a6a5a'; q.fillRect(52, 36, 106, 6); q.fillStyle = '#4a1a10'; q.fillRect(52, 42, 106, 20); for (i = 0; i < 7; i++) { q.fillStyle = '#1e0a06'; q.fillRect(52 + i * 16.6, 36, 7, 27); q.fillStyle = '#d83a24'; q.fillRect(53 + i * 16.6, 36, 5, 26); } q.fillStyle = '#ffb04a'; for (i = 0; i < 6; i++) { q.globalAlpha = 0.8; q.fillRect(61 + i * 16.6, 46, 6.4, 12); } q.globalAlpha = 1; function roof(y, w, h) { j4sh(q, [[105 - w, y + h], [105 - w - 9, y + h - 7], [105 - w * 0.62, y + 2], [105 + w * 0.62, y + 2], [105 + w + 9, y + h - 7], [105 + w, y + h], [105, y + h - 3]], F.lg(q, 0, y, 0, y + h, [0, '#6a7088', 1, '#2e3244']), 3, '#14141c'); q.strokeStyle = 'rgba(190,200,225,.6)'; q.lineWidth = 1.2; for (i = -7; i <= 7; i++) { q.beginPath(); q.moveTo(105 + i * w * 0.083, y + 3); q.lineTo(105 + i * w * 0.137, y + h - 4); q.stroke(); } q.fillStyle = '#14141c'; q.fillRect(105 - w * 0.64, y - 1.6, w * 1.28, 4.6); q.fillStyle = '#e8e4ec'; q.fillRect(105 - w * 0.62, y - 0.6, w * 1.24, 2); q.fillStyle = '#4ac0a0'; q.fillRect(105 - w, y + h - 1, w * 2, 2); } roof(20, 62, 18); q.fillStyle = '#4a1a10'; q.fillRect(66, 12, 78, 10); for (i = 0; i < 6; i++) { q.fillStyle = '#d83a24'; q.fillRect(68 + i * 14, 11, 4.4, 11); } roof(1, 48, 13); }); }
kind('j4jk_fort', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.8), i, j, s = 0.86, gt = j4jkGate(), W = 210, H = 128, cols = 10, rows = 6, px = x - W * s / 2, py = y - 4 - H * s, bw = gt.width / cols, bh = gt.height / rows; if (!(a > 0)) return; G.soft(g, x, y - 2, 104, '#120c0a', 0.6 * a, 0.22); G.glow(g, x, y - 50, 110, '#a8ffe8', 0.4 * a * (1 - u01(el / 2))); if (gt.width < 9) return; var mist = u01((el - 2) / 1.1), keep = H * s * (1 - mist); g.save(); g.globalAlpha *= a * (1 - 0.45 * mist); g.imageSmoothingEnabled = true; if (mist > 0) { g.beginPath(); g.rect(px - 10, py - 40, W * s + 20, keep + 40); g.clip(); } if (V.calmN || el > 1.35) g.drawImage(gt, px, py, W * s, H * s); else for (j = rows - 1; j >= 0; j--) for (i = 0; i < cols; i++) { var T = (rows - 1 - j) * 0.16 + 0.12 * hs(i, j + 3), q = u01((el - T) / 0.22), dy = -(1 - q * q) * 90; if (q <= 0) continue; g.globalAlpha = a * Math.min(1, q * 2); g.drawImage(gt, i * bw, j * bh, bw, bh, px + i * W * s / cols + (1 - q) * (hs(i, j) - 0.5) * 50, py + j * H * s / rows + dy, W * s / cols + 0.3, H * s / rows + 0.3); } g.restore(); if (mist > 0 && mist < 1) for (i = 0; i < 7; i++) G.soft(g, x + (i - 3) * 30 + 8 * sin(el * 2 + i), py + keep, 30, '#dfe8ea', 0.55 * a * Math.min(1, mist * 5), 0.5); if (el > 1.1) for (i = 0; i < 6; i++) { var fx = px + [6, 30, 54, 126, 152, 176][i] * s * 1.06 + 4, fy = py + 60 * s, k = V.calmN ? 1 : G.back(u01((el - 1.15 - 0.06 * i) / 0.25)), c = ['#e0382a', '#3a7ae0', '#ffd24a', '#e0382a', '#3a7ae0', '#ffd24a'][i]; g.save(); g.globalAlpha *= a * u01(1 - mist * 1.5); g.strokeStyle = '#1c0e08'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy - 30 * k); g.stroke(); g.fillStyle = '#1c0e08'; j4jkFlag(g, fx, fy - 30 * k, 17 * k, V.calmN ? 0 : time + i, c); g.restore(); } if (el < 1.5 && !j4low(V)) for (i = 0; i < 7; i++) G.dust(g, x + (i - 3) * 27, y + 2, (el * 1.1 + i * 0.2) % 1, i, 0.4 * (1 - el / 1.5), 0); if (el > 1.15 && el < 1.9) { i = (el - 1.15) / 0.75; G.flare(g, x, py + 20, 70 * (1 - i), '#e8fff8', 1 - i, 0); } } });
function j4jkFlag(g, x, y, w, t, c) { var i, P = [[x, y]]; if (!(w > 0)) return; for (i = 1; i <= 5; i++) P.push([x + w * i / 5, y + 1.6 * sin(t * 6 - i * 1.1) * i / 5]); for (i = 5; i >= 0; i--) P.push([x + w * i / 5, y + 11 + 1.6 * sin(t * 6 - i * 1.1) * i / 5]); K.F4.path(g, P); g.lineWidth = 2; g.strokeStyle = '#1c0e08'; g.stroke(); g.fillStyle = c; g.fill(); }
function j4jkPull(c, ev, i) {
  if (ev[i].i !== 0) return;
  var ids = c.jk.ids; ids.length = 0;
  while (++i < ev.length) { var e = ev[i]; if (DS.ultMotion.beatBoundary(e.t) || e.t === 'wiPull') break; if (e.t === 'knock' && e.pull && ids.length < 4) ids.push(e.id); }
}
K.F4.foot('j4jk_fort', { y: -4, tone: 0, at: function () { return 2; } });
both('jeongyakyong', function (big) { var Bt = S('jeongyakyong', big).beats;
  return { motion: big ? '거중기 둘로 성돌을 쌓아 화성 세우기' : '거중기로 끌어모아 큰 돌 떨어뜨리기',
    cast: function (c) { var end = Bt[Bt.length - 1], sc = big ? 0.72 : 1; open(c, '#c8a46a', end + 0.8, 'magic');
      var a = c.jk = { x: Math.round(c.cx), y: Math.round(c.cy), cast: c.v && c.v.cast, big: big, ids: [], step: -1, at: c.t0 }; c.jkParts = []; c.readBeat = j4jkPull;
      c.near(a.x, a.y, 3, function (tx, ty, n, w) { if (!w.veil && w.role !== 'boss' && !(w.fw > 1 || w.fh > 1) && a.ids.length < 4) a.ids.push(w.id); }, 24);
      for (var i = 1; i < Bt.length; i++) for (var j = 0; j <= 1; j++) c.jkParts.push(c.fx('jk_crane', { x: a.x, y: a.y, rig: a, L: j, big: big, sc: sc, side: big ? (i === 1 ? -1 : 1) : 0, order: i, drop: Bt[i], dur: end + (big ? 0.9 : 3) }));
      c.jkParts.push(c.fx('jk_hook', { x: a.x, y: a.y, rig: a, sc: sc, T: Bt[0], dur: Bt[0] + 0.5 })); c.sfx('slam'); K.G.buzz(c, 14); },
    cancel: function (c) { if (!c.jk) return; DS.ultMotion.cancelPose(c, c.jk); c.jkParts.forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, fin) { var a = c.jk; a.step = i; if (!i) { c.sfx('hook').shake(0.16); K.G.buzz(c, 24); return; }
      c.jkParts.push(c.fx('jk_land', { x: a.x, y: a.y, big: big, fin: fin, pts: j4pts(c, 8), keep: !big && fin, dur: !big && fin ? 1.1 : 0.9 })); c.fx('j4jk_crack', { x: a.x, y: a.y, r: fin ? 54 : 36, sd: i + 3, dur: fin ? 4 : 1.4 });
      c.boom('slam').shake(fin ? 0.5 : 0.34).stop(fin ? 0.09 : 0.05).light(a.x, a.y, 46, big ? '#a8ffe8' : '#ffd88a', 0.8, 0.4); K.G.buzz(c, fin ? [80, 40, 150] : 50);
      if (fin) { c.boom('quakeHit').flash('#fff4d8', 0.06); if (big) { c.jkParts.push(c.fx('j4jk_fort', { x: a.x, y: a.y - 1, d: 0.15, dur: 4.4 })); [0.3, 0.6, 0.9].forEach(function (t) { c.at(t, function (c2) { c2.sfx('quakeHit').shake(0.12); }); }); } } } };
});

// ── 정평구: 진주성 하늘을 도는 큰 비거 (j4 다시 그림) ──
//   커다란 비단 날개의 비거가 날갯짓하며 떠올라 적 위를 돈다 (jp_wing, 땅에 그림자. 각성은 뒤에 진주성 성벽) → 돌을 하나씩 떨어뜨리고 (jp_rock · jp_land) 각성의 끝은 매단 큰 바위를 통째로 놓는다
//   → 비거가 아군 위로 날아가며 종이 우산을 단 쌀섬을 내려 준다 (j4jp_gift, 성에 양식을 날랐다는 이야기. 이 영웅만의 여운)
function j4jpBird(jade) { return K.F4.bake('j4jp_bird' + (jade ? 1 : 0), 190, 92, 3, function (q) { var F = K.F4, i, s; for (s = -1; s <= 1; s += 2) { q.save(); q.translate(95, 0); q.scale(s, 1); j4sh(q, [[6, 26], [30, 14], [62, 8], [92, 18], [86, 34], [78, 30], [72, 44], [60, 38], [52, 52], [40, 44], [30, 56], [20, 46], [6, 52]], F.lg(q, 0, 8, 0, 56, [0, '#fffdf0', 0.45, '#f4e2b4', 1, '#c89a58']), 4, '#2a140a'); j4sh(q, [[66, 9], [92, 18], [86, 34], [78, 30], [72, 44], [68, 40]], F.lg(q, 66, 0, 92, 0, jade ? [0, '#3ac8b0', 1, '#0e6a68'] : [0, '#f0583a', 1, '#a81c18']), 2.4, '#2a140a'); q.strokeStyle = jade ? '#1a8a84' : '#a8622a'; q.lineWidth = 2; [[30, 14, 30, 55], [46, 11, 51, 51], [60, 9, 60, 38], [74, 11, 72, 43], [84, 15, 85, 33], [18, 20, 20, 46]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(b[2], b[3]); q.stroke(); }); q.strokeStyle = '#5a2c10'; q.lineWidth = 5; q.beginPath(); q.moveTo(4, 28); q.quadraticCurveTo(44, 2, 92, 18); q.stroke(); q.strokeStyle = '#e8a850'; q.lineWidth = 2.4; q.stroke(); q.restore(); }
  j4sh(q, [[80, 66], [110, 66], [122, 88], [68, 88]], F.lg(q, 0, 66, 0, 88, [0, '#fff4d0', 1, '#d8a458']), 3, '#2a140a'); q.strokeStyle = '#a8622a'; q.lineWidth = 1.6; for (i = -1; i <= 1; i++) { q.beginPath(); q.moveTo(95 + i * 8, 67); q.lineTo(95 + i * 15, 87); q.stroke(); } j4sh(q, [[95, 4], [104, 14], [110, 34], [108, 58], [95, 70], [82, 58], [80, 34], [86, 14]], F.lg(q, 80, 0, 110, 0, [0, '#e8a050', 0.5, '#b06a30', 1, '#5a2c10']), 4, '#2a140a', true); q.fillStyle = '#c8302a'; q.fillRect(81, 32, 28, 5); q.fillStyle = '#ffd24a'; q.fillRect(81, 37, 28, 2.4); q.fillStyle = '#2a140a'; q.beginPath(); q.ellipse(95, 24, 7.4, 8, 0, 0, TAU); q.fill(); q.fillStyle = '#f0c090'; q.beginPath(); q.ellipse(95, 25, 5.4, 5.8, 0, 0, TAU); q.fill(); q.fillStyle = '#f4f0e4'; q.fillRect(88.6, 19, 12.8, 3.4); [[88, 12], [102, 12]].forEach(function (b) { q.fillStyle = '#2a140a'; q.beginPath(); q.arc(b[0], b[1], 3.4, 0, TAU); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(b[0], b[1], 2.2, 0, TAU); q.fill(); q.fillStyle = '#2a140a'; q.beginPath(); q.arc(b[0], b[1] + 0.6, 1, 0, TAU); q.fill(); }); }); }
function j4jpShade() { return K.F4.bake('j4jp_shade', 190, 92, 1.5, function (q) { F4shade(q); }); function F4shade(q) { q.fillStyle = '#0a0c14'; for (var s = -1; s <= 1; s += 2) { q.save(); q.translate(95, 0); q.scale(s, 1); K.F4.path(q, [[0, 10], [30, 14], [62, 8], [92, 18], [86, 34], [72, 44], [52, 52], [30, 56], [14, 60], [26, 88], [0, 88]]); q.fill(); q.restore(); } } }
function j4jpCastle() { return K.F4.bake('j4jp_castle', 220, 92, 3, function (q) { var F = K.F4, i, j; for (j = 0; j < 4; j++) for (i = 0; i < 13; i++) { var x = i * 18 - (j % 2) * 9, y = 46 + j * 11.4; j4sh(q, [[x + 1, y + 1], [x + 17, y + 1], [x + 17, y + 11], [x + 1, y + 11]], ['#a8b0c0', '#8a92a6', '#98a0b4', '#7c8498'][Math.floor(hs(i, j + 3) * 4)], 2, '#1c202e'); q.fillStyle = 'rgba(240,246,255,.4)'; q.fillRect(x + 2, y + 2, 14, 2); } for (i = 0; i < 12; i++) j4sh(q, [[i * 19, 36], [i * 19 + 13, 36], [i * 19 + 13, 47], [i * 19, 47]], '#b8c0d0', 2.2, '#1c202e'); function house(cx, w) { q.fillStyle = '#1c0e0a'; q.fillRect(cx - w * 0.7, 18, w * 1.4, 28); for (var k = 0; k < 5; k++) { q.fillStyle = '#d83a24'; q.fillRect(cx - w * 0.68 + k * w * 0.32, 18, 4, 27); } q.fillStyle = '#2a8a70'; q.fillRect(cx - w * 0.7, 18, w * 1.4, 4); j4sh(q, [[cx - w - 7, 15], [cx - w * 0.6, 4], [cx + w * 0.6, 4], [cx + w + 7, 15], [cx + w, 21], [cx, 18], [cx - w, 21]], F.lg(q, 0, 4, 0, 21, [0, '#6a7690', 1, '#2a3046']), 3, '#10131e'); q.fillStyle = '#e0e6f0'; q.fillRect(cx - w * 0.6, 2.4, w * 1.2, 2.4); } house(110, 42); house(28, 20); house(192, 20); }); }
function j4jpSack() { return K.F4.bake('j4jp_sack', 60, 78, 4, function (q) { var F = K.F4, i; j4sh(q, [[4, 26], [14, 10], [30, 3], [46, 10], [56, 26], [43, 23], [30, 27], [17, 23]], F.lg(q, 4, 0, 56, 0, [0, '#ff8a6a', 0.5, '#e8402e', 1, '#98201c']), 3, '#2a0c0a', false); q.strokeStyle = '#fff0d0'; q.lineWidth = 1.8; [[30, 4, 17, 23], [30, 4, 43, 23], [30, 4, 30, 26]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(b[2], b[3]); q.stroke(); }); q.strokeStyle = '#3a2010'; q.lineWidth = 1.5; [[5, 26], [17, 23], [43, 23], [55, 26]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(30, 52); q.stroke(); }); j4sh(q, [[16, 54], [22, 50], [38, 50], [44, 54], [46, 66], [42, 75], [18, 75], [14, 66]], F.lg(q, 0, 50, 0, 75, [0, '#ffe8a8', 0.6, '#e0b458', 1, '#9a6a24']), 3.2, '#2a1608', true); q.strokeStyle = '#8a5a20'; q.lineWidth = 2; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(15, 57 + i * 6); q.lineTo(45, 57 + i * 6); q.stroke(); } }); }
function j4jpFly(a, t, V, x, y) { var S = K.F4.scr(V), hi = Math.min(y - 30, Math.max(S.y0 + 34, y - 84)); if (V.calmN) return [x, hi, 0, 1]; var up = out(u01(t / 0.6)), z = t * (a.big ? 3.4 : 2.9), ex = u01((t - a.last - 0.1) / 2.2), px = x + a.dir * (-96 * (1 - up)) + (a.big ? 34 : 24) * sin(z) * up * (1 - ex), e = K.G.io(ex); return [px - a.dir * 150 * e, y - 16 + (hi - y + 16) * up + 5 * cos(z * 2) - 14 * e, a.dir * 0.2 * cos(z) * (1 - ex) - a.dir * 0.12 * ex, 1]; }
kind('jp_wing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.rig, G = K.G, F = K.F4, t = V.gclk - a.at, b = j4jpFly(a, t, V, x, y), al = Math.min(1, f * p.dur / 0.12, (p.dur - f * p.dur) / 0.35), fl = V.calmN ? 0 : sin(t * 9), s = a.big ? 0.8 : 0.66; if (a.cut || a.u.dead || !(al > 0)) return;
  if (!p.L) { if (a.big) { var k = V.calmN ? 1 : out(u01(t / 0.4)); g.save(); g.beginPath(); g.rect(x - 130, y - 130, 260, 112); g.clip(); G.soft(g, x, y - 20, 100, '#0a0c14', 0.6 * al, 0.2); F.put(g, j4jpCastle(), x, y - 18 - 39 + 82 * (1 - k), 0.84, 0.84, 0, al * (1 - u01((t - a.last - 1.5) / 1))); g.restore(); } F.put(g, j4jpShade(), b[0], y + 10, s * 0.7, s * 0.34, b[2] * 0.4, al * 0.42); return; }
  G.glow(g, b[0], b[1], 66 * s, a.big ? '#8affe8' : '#ffd88a', 0.5 * al); g.save(); g.translate(b[0], b[1]); g.rotate(b[2]); F.put(g, j4jpBird(a.big), 0, 2 * fl, s * (1 - 0.1 * (fl > 0 ? fl : 0)), s * (1 + 0.14 * fl), 0, al); if (a.big && t < a.last - 0.33) { g.globalAlpha *= al; g.strokeStyle = '#2a140a'; g.lineWidth = 2; [-10, 10].forEach(function (e) { g.beginPath(); g.moveTo(e, 24); g.lineTo(e * 0.9, 42); g.stroke(); }); F.put(g, j4gwRock(1), 0, 52, 0.94, 0.9, 0, 1); } g.restore(); if (!j4low(V)) for (var i = 0; i < 4; i++) { var q = (time * 2.2 + i / 4) % 1; G.streak(g, b[0] - a.dir * (50 + 30 * q) * s, b[1] - 12 + i * 9, b[0] - a.dir * (74 + 44 * q) * s, b[1] - 12 + i * 9, 2, '#eaffff', al * (1 - q) * 0.7); } } });
kind('jp_rock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var a = p.rig, G = K.G, el = f * p.dur, q = V.calmN ? 1 : u01(el / p.span), b; if (a.cut || a.u.dead || el > p.span) return; b = j4jpFly(a, p.release, V, x, y); var sy = b[1] + (p.heavy ? 46 : 22), px = b[0] + (x + p.dx - b[0]) * q, py = sy + (y + 2 - sy) * q * q, s = p.heavy ? 1.1 + 0.5 * q : 0.56; if (!V.calmN) { g.save(); g.globalAlpha *= 0.36 * q; g.strokeStyle = a.big ? '#c8fff4' : '#fff0c8'; g.lineCap = 'round'; g.lineWidth = 22 * s; g.beginPath(); g.moveTo(px, py - 8); g.lineTo(px - (x + p.dx - b[0]) * 0.2, py - 50 * q - 10); g.stroke(); g.restore(); } K.F4.put(g, j4gwRock(p.i % 3), px, py, s, s, p.heavy ? q * 2 : q * 6, 1); } });
kind('jp_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var a = p.rig, G = K.G, h = f, hv = a.big && p.fin, R = hv ? 100 : p.fin ? 62 : 40, C = a.big ? '#8affe8' : '#ffc86a', low = j4low(V), i; x += p.dx; y += 5; if (h < 0.16) G.glow(g, x, y - 6, R * 0.9, '#fffbe8', 1 - h / 0.16); G.flare(g, x, y - 8, R * 0.6 * (1 - h), '#ffffff', 1 - h, 0.3 + p.i); G.ring(g, x, y, 8 + R * out(h), C, 1 - h, { w: (hv ? 10 : 5) * (1 - h) + 0.5, sq: 0.5 }); if (p.fin) G.ring(g, x, y, 6 + R * 0.66 * out(h), '#ffffff', 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.5 }); if (V.calmN) return; G.debris(g, x, y, h, p.i + 3, '#a8a8b8', { n: low ? 4 : hv ? 22 : 10, r: R * 0.9, h: R * 0.7, s: hv ? 4.4 : 3, dark: '#1e1c26' }); for (i = 0; i < (low ? 2 : hv ? 12 : 5); i++) G.dust(g, x + cos(i * 0.9 + p.i) * R * 0.55 * out(h), y + 3 + sin(i * 0.9 + p.i) * R * 0.22 * out(h), h, i, 0.55 * (1 - h), 0, ['#5a5660', '#a8a2a4', '#ece6dc']); } });
kind('j4jp_hole', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.05, (p.dur - el) / 0.8), i; G.soft(g, x, y + 7, p.r * 1.1, '#0e0c12', 0.6 * a, 0.5); G.crack(g, x, y + 7, p.r, 4, a, '#c8b498'); for (i = 0; i < (V.lite ? 3 : 7); i++) { var z = i * 2.4 + 0.5, r = p.r * (0.3 + 0.6 * hs(i, 3)), s = 0.24 + 0.24 * hs(i, 5); K.F4.put(g, j4gwRock(i % 3), x + cos(z) * r, y + 7 + sin(z) * r * 0.5, s, s, i, a); } if (p.big) K.F4.put(g, j4gwRock(1), x + 2, y - 2, 0.86, 0.74, 2, a); } });
kind('j4jp_gift', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur; p.pts.forEach(function (b, i) { var d = el - 0.28 * i, q = V.calmN ? 1 : u01(d / 1.7), a = Math.min(1, d / 0.15, (p.dur - el) / 0.5), sy = Math.max(K.F4.scr(V).y0 + 40, b[1] - 92), px = b[0] + 11 * sin(d * 3.2 + i) * (1 - q), py = sy + (b[1] - 20 - sy) * q, h = u01((d - 1.7) / 0.5); if (d <= 0 || !(a > 0)) return; G.glow(g, px, py + 8, 28, '#ffe8a0', 0.5 * a); K.F4.put(g, j4jpSack(), px, py, 0.56, 0.56 * (1 - 0.2 * sin(PI * u01(h * 2))), 0.16 * sin(d * 3.2 + i + 1) * (1 - q), a); if (h > 0 && h < 1) { G.ring(g, b[0], b[1] + 5, 5 + 24 * out(h), '#ffe8a0', 1 - h, { w: 3.4 * (1 - h) + 0.5, sq: 0.5 }); G.flare(g, b[0], b[1] - 8, 20 * (1 - h), '#fff8d8', 1 - h, 0.2); } }); } });
both('jeongpyeonggu', function (big) { var B = S('jeongpyeonggu', big).beats, n = B.length, M = DS.ultMotion;
  return { motion: big ? '비거로 성벽 위를 돌며 큰 바위 떨구기' : '비거를 띄워 돌 떨구기',
    cast: function (c) { open(c, '#b8946a', 2.6, 'wind'); M.bindCast(c, 'jp', null, { big: big, u: c.u, dir: c.dx < 0 ? -1 : 1, n: n, step: -1, drops: [] }); K.G.buzz(c, 12); },
    mark: function (c, e) { var a = c.jp, d = e.dur - B[0], x = Math.round(c.cx), y = Math.round(c.cy), span = 0.33; a.last = d + B[n - 1]; for (var j = 0; j < 2; j++) c.fx('jp_wing', { x: x, y: y, L: j, rig: a, dur: a.last + 2.4 });
      for (var i = 0; i < n; i++) { var end = i === n - 1, side = i % 2 ? 1 : -1; a.drops[i] = end ? 0 : side * (i < 2 ? 15 : 8); c.fx('jp_rock', { x: x, y: y, rig: a, i: i, side: side, dx: a.drops[i], heavy: big && end, release: d + B[i] - span, span: span, d: d + B[i] - span, dur: span + 0.13 }); } },
    beat: function (c, i, fin) { var a = c.jp, x = Math.round(c.cx), y = Math.round(c.cy), P = []; a.step = i; c.fx('jp_land', { x: x, y: y, rig: a, i: i, dx: a.drops[i], fin: fin, dur: fin ? 0.85 : 0.5 }); c.sfx(fin ? 'slam' : 'hit').shake(fin ? (big ? 0.54 : 0.4) : 0.2).stop(fin ? 0.08 : 0.03); K.G.buzz(c, fin ? [80, 40, 150] : 28); if (!fin) return;
      c.fx('j4jp_hole', { x: x, y: y, r: big ? 54 : 38, rig: a, big: big, dur: 4 }); for (var id in c.V.vu) { var w = c.V.vu[id]; if (P.length < (c.lite ? 2 : 5) && !w.gone && w.u && !w.u.dead && w.u.side === c.u.side && Math.hypot(w.x - c.ux, w.y - c.uy) < 5) P.push([w.x * 16 + 8, w.y * 16 + 8]); } if (P.length) c.fx('j4jp_gift', { x: c.ux, y: c.uy, rig: a, pts: P, d: 0.5, dur: 3.6 });
      c.boom('quakeHit').flash('#fff8dc', 0.06).light(c.cx, c.cy, 60, big ? '#8affe8' : '#ffd88a', 0.8, 0.5); },
    cancel: function (c) { M.cancelCast(c); c.V.skfx.forEach(function (p) { if (p.rig && p.rig === c.jp) p.t = p.dur; }); } };
});

// ── 안용복: 고깃배를 태운 큰 파도와 독도 (j4 다시 그림) ──
//   발밑에서 줄을 따라 바다가 열린다 (ay_sea) → 하얀 물거품 손가락을 세운 파도가 고깃배를 태우고 달려간다 (ay_wave). 각성은 두 바위섬이 솟고 (ay_isles) 끝에 집채만 한 파도가 덮친다
//   → 물이 빠진 뒤 고깃배가 물 위에서 까딱이고 갈매기 떼가 섬을 돌아 난다 (j4ay_gull, 이 영웅만의 여운)
function j4ayWave() { return K.F4.bake('j4ay_wave', 130, 96, 3, function (q) { var F = K.F4, i; j4sh(q, [[0, 94], [4, 78], [22, 62], [38, 38], [56, 16], [80, 4], [104, 8], [120, 24], [122, 40], [112, 32], [100, 30], [92, 40], [92, 56], [102, 74], [126, 90], [128, 94]], F.lg(q, 0, 4, 0, 94, [0, '#9ae8ff', 0.3, '#3aa4ea', 0.65, '#1a62b8', 1, '#0c3474']), 4, '#08204a', true); [[10, 86, 40, 62, 62, 22], [26, 88, 52, 66, 70, 30], [46, 90, 64, 72, 78, 44], [66, 92, 76, 80, 84, 60]].forEach(function (b, k) { q.strokeStyle = k % 2 ? 'rgba(220,250,255,.85)' : 'rgba(120,214,255,.85)'; q.lineWidth = 3.4 - k * 0.3; q.lineCap = 'round'; q.beginPath(); q.moveTo(b[0], b[1]); q.quadraticCurveTo(b[2], b[3], b[4], b[5]); q.stroke(); }); var W = [[50, 20, 8], [60, 11, 9], [72, 5, 9], [85, 3, 9], [98, 5, 9], [109, 11, 9], [118, 20, 8], [122, 31, 7], [121, 42, 5.4], [114, 38, 6], [105, 33, 6], [126, 50, 3.4], [112, 48, 3.6], [103, 43, 3.6], [41, 32, 6]]; W.forEach(function (b) { q.fillStyle = '#08204a'; q.beginPath(); q.arc(b[0], b[1], b[2] + 1.8, 0, TAU); q.fill(); }); W.forEach(function (b) { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(b[0], b[1], b[2], 0, TAU); q.fill(); q.fillStyle = 'rgba(150,214,244,.5)'; q.beginPath(); q.arc(b[0] + b[2] * 0.2, b[1] + b[2] * 0.4, b[2] * 0.55, 0, TAU); q.fill(); }); for (i = 0; i < 10; i++) { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(4 + i * 13, 92 - 2.4 * (i % 2), 5.4, 0, TAU); q.fill(); } }); }
function j4ayBoat() { return K.F4.bake('j4ay_boat', 92, 84, 4, function (q) { var F = K.F4, i; q.strokeStyle = '#1c0e08'; q.lineWidth = 6; q.beginPath(); q.moveTo(44, 62); q.lineTo(44, 4); q.stroke(); q.strokeStyle = '#a86a34'; q.lineWidth = 3; q.stroke(); j4sh(q, [[46, 6], [76, 12], [80, 46], [47, 50]], F.lg(q, 46, 0, 80, 0, [0, '#fff8e4', 1, '#d8c094']), 3.2, '#2a1a0e'); q.strokeStyle = '#8a6a40'; q.lineWidth = 2; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(46, 15 + i * 9); q.lineTo(77 + i, 20 + i * 7.4); q.stroke(); } j4sh(q, [[4, 54], [16, 60], [70, 60], [90, 50], [80, 74], [66, 80], [22, 80], [10, 70]], F.lg(q, 0, 50, 0, 80, [0, '#e0a050', 0.5, '#9a5a28', 1, '#4a260e']), 3.8, '#1c0e08'); q.strokeStyle = 'rgba(60,28,8,.7)'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(10, 66); q.quadraticCurveTo(46, 71, 84, 62); q.stroke(); q.fillStyle = '#1c1216'; q.beginPath(); q.arc(24, 40, 7.4, 0, TAU); q.fill(); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(24, 41, 5.6, 0, TAU); q.fill(); j4sh(q, [[12, 37], [24, 29], [36, 37], [24, 39]], '#e8c880', 2.2, '#2a1a0e'); j4sh(q, [[16, 48], [32, 48], [34, 62], [14, 62]], '#f4f0e4', 2.6, '#1c1216'); q.strokeStyle = '#1c0e08'; q.lineWidth = 5; q.lineCap = 'round'; q.beginPath(); q.moveTo(36, 46); q.lineTo(4, 78); q.stroke(); q.strokeStyle = '#d8a050'; q.lineWidth = 2.6; q.stroke(); }); }
function j4ayIsle(k) { return K.F4.bake('j4ay_isle' + k, 120, 116, 3, function (q) { var F = K.F4, i, P = k ? [[6, 114], [12, 84], [24, 62], [32, 36], [44, 14], [54, 4], [66, 20], [76, 44], [90, 62], [104, 88], [114, 114]] : [[4, 114], [10, 92], [22, 74], [30, 56], [46, 44], [60, 32], [78, 36], [92, 54], [102, 78], [116, 114]]; j4sh(q, P, F.lg(q, 0, 0, 120, 0, [0, '#d8c8a8', 0.45, '#948468', 1, '#4a4238']), 4.4, '#1a1614'); q.save(); F.path(q, P); q.clip(); q.fillStyle = 'rgba(40,34,32,.5)'; F.path(q, k ? [[54, 4], [60, 40], [56, 70], [70, 114], [120, 114], [90, 40]] : [[66, 32], [66, 60], [76, 84], [78, 114], [120, 114], [96, 50]]); q.fill(); q.strokeStyle = 'rgba(255,246,220,.55)'; q.lineWidth = 2.4; for (i = 0; i < 6; i++) { q.beginPath(); q.moveTo(20 + i * 8, 108 - i * 3); q.lineTo(28 + i * 7, 74 - i * 8); q.stroke(); } q.fillStyle = '#2e7a3e'; (k ? [[54, 8, 13, 7], [44, 26, 11, 5], [66, 32, 9, 4], [30, 60, 9, 4]] : [[62, 36, 24, 8], [36, 56, 14, 5], [88, 56, 12, 5]]).forEach(function (b) { q.fillStyle = '#1e5a2e'; q.beginPath(); q.ellipse(b[0], b[1] + 2, b[2], b[3], 0, 0, TAU); q.fill(); q.fillStyle = '#5ac05a'; q.beginPath(); q.ellipse(b[0] - 1, b[1], b[2] * 0.86, b[3] * 0.7, 0, 0, TAU); q.fill(); }); q.restore(); }); }
function j4ayFoam(g, x0, y0, x1, y1, w, t, a, n) { var i, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; for (i = 0; i < n; i++) { var q = (hs(i, 3) + t * 0.28) % 1, s = (hs(i, 5) - 0.5) * w * 1.6, l = 8 + 12 * hs(i, 7), px = x0 + dx * q + nx * s, py = y0 + dy * q + ny * s * 0.8; g.strokeStyle = i % 3 ? '#8ad8ff' : '#ffffff'; g.lineWidth = i % 3 ? 2 : 1.6; g.beginPath(); g.moveTo(px - l / 2, py); g.quadraticCurveTo(px - l / 4, py - 3, px, py); g.quadraticCurveTo(px + l / 4, py + 3, px + l / 2, py); g.stroke(); } g.restore(); }
function j4aySea(g, x, y, an, L, w, t, a) { var n = 22, i, P = [], sd; for (sd = -1; sd <= 1; sd += 2) for (i = 0; i <= n; i++) { var q = (sd < 0 ? i : n - i) / n, ww = w * (0.72 + 0.28 * sin(PI * Math.min(1, q * 1.1 + 0.05))) * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * q - 1), 7))) + 2.6 * sin(t * 3 + q * 14 + sd), d = -12 + (L + 24) * q; P.push([x + cos(an) * d - sin(an) * ww * sd, y + sin(an) * d + cos(an) * ww * sd]); } g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; K.F4.path(g, P); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.stroke(); g.fillStyle = '#124a90'; g.fill(); g.strokeStyle = '#7ad8ff'; g.lineWidth = 2; g.stroke(); K.F4.path(g, P.map(function (b) { return [x + (b[0] - x) * 0.96 + cos(an) * L * 0.02, y + (b[1] - y) * 0.7]; })); g.globalAlpha *= 0.6; g.fillStyle = '#2a84d0'; g.fill(); g.restore(); }
kind('ay_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = Math.min(1, (p.dur - el) / 1), q = V.calmN ? 1 : out(u01(el / 0.35)), t = V.calmN ? 0.4 : time, w = (p.big ? 23 : 19) * (1 - 0.5 * u01((el - p.dur + 1.4) / 1.4)), L = p.len * q; if (!(a > 0)) return; y += 5; j4aySea(g, x, y, p.a, L, w, t, a * 0.92); j4ayFoam(g, x, y, x + cos(p.a) * L, y + sin(p.a) * L, w * 0.86, t, a, V.lite ? 8 : 20); if (!p.big || el < p.Z + 0.3) return; } });
kind('ay_isles', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.8), i, t = V.calmN ? 0.4 : time; if (!(a > 0)) return; G.soft(g, x, y, 116, '#08204a', 0.5 * a, 0.3); [[46, 1, 0.1, 0.84], [-38, 0, 0, 0.94]].forEach(function (b) { var k = V.calmN ? 1 : out(u01((el - b[2]) / 0.45)), h = 116 * b[3]; g.save(); g.beginPath(); g.rect(x + b[0] - 80, y - 150, 160, 152); g.clip(); F.put(g, j4ayIsle(b[1]), x + b[0] + (k < 1 ? sin(el * 60) : 0), y - h / 2 + 4 + h * (1 - k), b[3], b[3], 0, a); g.restore(); if (!V.calmN && el < b[2] + 0.7) G.splash(g, x + b[0], y, 50, u01((el - b[2]) / 0.7), 3, '#dff6ff', 1); }); g.save(); g.globalAlpha *= a; for (i = 0; i < 17; i++) { var fx = x - 96 + i * 12, fy = y + 2 + 2 * sin(t * 3 + i); g.fillStyle = '#1a5aa0'; g.beginPath(); g.arc(fx, fy + 4, 8.4, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(fx, fy + 2, 6, PI, 0); g.fill(); g.fillStyle = '#3a9ae0'; g.beginPath(); g.arc(fx, fy + 4, 6, PI, 0); g.fill(); } g.restore(); } });
kind('ay_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, T = p.lead, run = p.run, q = V.calmN ? 0.6 : u01(el / run), e = p.back ? 1 - q : q, d = -14 + (p.len + 22) * e, px = x + cos(p.a) * d, py = y + 9 + sin(p.a) * d, s = p.s * (p.back ? -1 : 1), k = p.h * (V.calmN ? 1 : sin(PI * Math.min(1, 0.16 + q * 0.62)) * 1.06), a = Math.min(1, el / 0.06) * (1 - u01((el - run) / 0.22)), i, low = j4low(V), cr = u01((el - run) / 0.5); if (a > 0) { G.soft(g, px, py, 52 * k, '#08204a', 0.5 * a, 0.3); g.save(); g.translate(px, py); g.scale(s, 1); F.put(g, j4ayWave(), 0, -44 * k * (1 - 0.5 * cr), k, k * (1 - 0.5 * cr), 0.12 * cr, a); F.put(g, j4ayBoat(), -9 * k, -84 * k * (1 - 0.35 * cr) - 10, p.bs, p.bs, -0.34 + 0.16 * sin(el * 11) + 0.5 * cr, a); g.restore(); if (!low) for (i = 0; i < 9; i++) { var z = (el * 2.6 + i * 0.37) % 1; G.glow(g, px + s * (38 * k + 26 * z), py - 66 * k + 50 * z * z - 22 * z + 9 * (i % 3), 4.4, '#ffffff', a * (1 - z)); } } (p.pts || []).forEach(function (b, j) { var di = (b[0] - x) * cos(p.a) + (b[1] - y) * sin(p.a), at = run * u01((p.back ? p.len + 8 - di : di + 14) / (p.len + 22)), h = u01((el - at) / 0.5); if (h <= 0 || h >= 1) return; if (!V.calmN) G.splash(g, b[0], b[1] + 5, 26, h, j + 3, '#e8faff', 1); G.ring(g, b[0], b[1] + 5, 5 + 24 * out(h), '#c8f0ff', 1 - h, { w: 3.6 * (1 - h) + 0.5, sq: 0.5 }); }); if (p.fin && cr > 0 && cr < 1) { G.ring(g, px, py, 12 + 84 * out(cr), '#ffffff', 1 - cr, { w: 8 * (1 - cr) + 0.5, sq: 0.45 }); if (!V.calmN) { G.splash(g, px, py, 78, cr, 9, '#ffffff', 1); for (i = 0; i < (low ? 3 : 8); i++) G.dust(g, px + (i - 3.5) * 16, py + 2, cr, i, 0.6 * (1 - cr), 0, ['#7ac0e8', '#d8f2ff', '#ffffff']); } } } });
kind('j4ay_float', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.6), t = V.calmN ? 0 : el; if (!(a > 0)) return; var d = -14 * p.s * K.G.io(u01(el / p.dur)); g.save(); g.translate(x + d, y - 20 + 3 * sin(t * 3)); g.scale(p.s, 1); K.F4.put(g, j4ayBoat(), 0, 0, 0.6, 0.6, 0.09 * sin(t * 2.3), a); g.restore(); K.G.ring(g, x + d, y + 3, 24 + 3 * sin(t * 3), '#ffffff', 0.7 * a, { w: 1.8, sq: 0.3 }); } });
kind('j4ay_gull', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, a = Math.min(1, el / 0.3, (p.dur - el) / 0.6), n = V.calmN ? 4 : V.lite ? 4 : p.big ? 9 : 5, i; for (i = 0; i < n; i++) { var z = (V.calmN ? 1 : el * (0.9 + 0.3 * hs(i, 3))) + i * 2.1, R = 48 + 34 * hs(i, 5), px = x + cos(z) * R, py = y - 62 - 26 * hs(i, 7) + sin(z) * 15, s = (0.7 + 0.5 * hs(i, 9)) * (1 + 0.24 * sin(z)), w = V.calmN ? 0.4 : sin(el * 10 + i * 2), fl = sin(z) > 0 ? -1 : 1; g.save(); g.translate(px, py); g.scale(s * fl, s); g.globalAlpha *= a; g.lineJoin = g.lineCap = 'round'; for (var b = 0; b < 2; b++) { g.fillStyle = b ? '#ffffff' : '#14202e'; g.strokeStyle = '#14202e'; g.lineWidth = b ? 0.1 : 2.6; g.beginPath(); g.ellipse(0, 0, 6, 2.7, 0.1, 0, TAU); g.fill(); g.stroke(); [-1, 1].forEach(function (e) { g.beginPath(); g.moveTo(-2, 0); g.quadraticCurveTo(e * 5, -7 * w - 3, e * 13, -6 * w); g.quadraticCurveTo(e * 6, -3 * w + 1, 3, 1); g.fillStyle = b ? (e < 0 ? '#c8d4e4' : '#f4f8ff') : '#14202e'; g.fill(); g.stroke(); }); } g.fillStyle = '#ffb02a'; g.fillRect(6, -0.8, 3, 1.6); g.restore(); } } });
K.F4.mist('ay_isles', { at: function (p) { return p.dur - 2.2; }, H: 130, W: 190, c: function (p, x, y) { return [x, y + 14]; } });
both('anyongbok', function (big) { var Bt = S('anyongbok', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '독도 앞 큰 파도로 덮치기' : '고깃배를 태운 파도로 세 번 쓸기',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1, L = Math.max(3, c.tiles.length) * 16, foe = []; open(c, '#5ab0e8', Z + 0.8, 'water'); c.ayA = []; c.ayL = L; c.ayS1 = s;
      (c.tiles || []).forEach(function (t) { c.near(t[0], t[1], 0.8, function (tx, ty) { if (foe.length < 8 && !foe.some(function (b) { return b[0] === tx * 16 + 8 && b[1] === ty * 16 + 8; })) foe.push([tx * 16 + 8, ty * 16 + 8]); }, 8); });
      if (big) c.ayA.push(c.fx('ay_isles', { x: c.ux + cos(c.ang) * L / 32, y: c.uy + Math.min(0, sin(c.ang) * L / 32) - 1.1, dur: Z + 3.8 }));
      c.ayA.push(c.fx('ay_sea', { x: c.ux, y: c.uy, a: c.ang, len: L, big: big, Z: Z, dur: Z + 3.2 }));
      Bt.forEach(function (T, i) { var end = i === Bt.length - 1, hg = big && end, run = hg ? 0.5 : 0.34, lead = Math.min(T, run * (hg ? 0.6 : 0.5)); c.ayA.push(c.fx('ay_wave', { x: c.ux, y: c.uy, a: c.ang, s: s, len: L, back: i % 2 === 1 && !end, h: hg ? 1.5 : end ? 1.05 : 0.72, bs: hg ? 0.74 : 0.5, pts: foe, fin: end, lead: lead, run: run, d: T - lead, dur: run + 0.6 })); });
      if (!big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '우리 바다다!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { j4cut(c, ['ayA']); },
    beat: function (c, i, last2) { c.sfx('water').shake(last2 ? (big ? 0.5 : 0.38) : 0.2).stop(last2 ? 0.07 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 28); if (!last2) return; var L = c.ayL || 80, s = c.ayS1 || 1, ex = c.ux + cos(c.ang) * L / 16 * 0.8, ey = c.uy + sin(c.ang) * L / 16 * 0.8; (c.ayA = c.ayA || []).push(c.fx('j4ay_float', { x: ex, y: ey, s: -s, d: 0.6, dur: 2.7 }), c.fx('j4ay_gull', { x: c.ux + cos(c.ang) * L / 32, y: c.uy + sin(c.ang) * L / 32, big: big, d: 0.25, dur: big ? 3.8 : 3.3 }));
      c.boom('slam').boom('quakeHit').flash('#eaf8ff', 0.06).light(c.cx, c.cy, 60, '#8ad8ff', 0.8, 0.5); } };
});

// ── 권율: 행주치마의 돌비와 솟아오르는 산성 (j4 다시 그림) ──
//   겨눈 자리 뒤로 산성이 우르르 솟고 그 위에 백성들이 늘어선다 (gw_zone) → 하늘에 하얀 행주치마가 커다랗게 펼쳐져 기울 때마다 돌이 쏟아진다 (j4gw_apron · gw_stone). 끝은 집채만 한 바위
//   → 돌무더기가 쌓이고 (j4gw_pile) 빈 행주치마가 나풀나풀 내려온다 (이 영웅만의 여운). 산성은 남아 돌을 계속 던진다
function j4gwRock(k) { return K.F4.bake('j4gw_rock' + k, 48, 44, 4, function (q) { var F = K.F4, i, P = [], n = 9, R = []; for (i = 0; i < n; i++) { var z = i * TAU / n + 0.3 * hs(i, k), r = 0.8 + 0.24 * hs(i, k + 4); P.push([24 + cos(z) * 21 * r, 22 + sin(z) * 19 * r]); R.push([22 + cos(z) * 14 * r, 17 + sin(z) * 10 * r]); } j4sh(q, P, F.lg(q, 0, 2, 0, 42, [0, '#d8ccb8', 0.45, '#9a8a76', 1, '#50443a']), 4, '#1e1814'); F.path(q, R); q.fillStyle = 'rgba(255,250,234,.55)'; q.fill(); q.strokeStyle = 'rgba(50,40,34,.6)'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(12, 24); q.lineTo(20, 29); q.lineTo(24, 38); q.moveTo(30, 12); q.lineTo(34, 20); q.lineTo(42, 22); q.stroke(); }); }
function j4gwWoman(k) { return K.F4.bake('j4gw_wom' + k, 44, 64, 4, function (q) { var F = K.F4, up = k % 2, man = k > 3, C = ['#e8607a', '#3a8ad0', '#e8b03a', '#5ab06a', '#e8e0d0', '#b8a078'][k]; j4sh(q, [[14, 30], [30, 30], [40, 62], [4, 62]], F.lg(q, 4, 0, 40, 0, [0, C, 1, '#4a3040']), 3, '#1c1216'); if (!man) { j4sh(q, [[14, 32], [30, 32], [33, 56], [11, 56]], F.lg(q, 0, 32, 0, 56, [0, '#ffffff', 1, '#d0d8e8']), 2.4, '#3a3a4a'); q.fillStyle = '#ffffff'; q.fillRect(11, 30, 22, 4); } j4sh(q, [[13, 20], [31, 20], [32, 32], [12, 32]], man ? '#f4ecd8' : '#fff4d0', 2.8, '#1c1216'); q.lineCap = 'round'; (up ? [[13, 23, 6, 9], [31, 23, 38, 8]] : [[13, 24, 6, 34], [31, 23, 39, 12]]).forEach(function (b) { q.strokeStyle = '#1c1216'; q.lineWidth = 7; q.beginPath(); q.moveTo(b[0], b[1]); q.lineTo(b[2], b[3]); q.stroke(); q.strokeStyle = '#fff4d0'; q.lineWidth = 4; q.stroke(); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(b[2], b[3], 2.8, 0, TAU); q.fill(); }); if (up) F.put(q, j4gwRock(0), 22, 5, 0.42, 0.34, 0, 1); q.fillStyle = '#1c1216'; q.beginPath(); q.arc(22, 14, 8.4, 0, TAU); q.fill(); q.fillStyle = '#f0c090'; q.beginPath(); q.arc(22, 15, 6.6, 0, TAU); q.fill(); q.fillStyle = '#1c1216'; q.beginPath(); q.arc(22, 12, 7, PI, 0); q.fill(); if (man) { q.fillStyle = '#ffffff'; q.fillRect(14.4, 10, 15.2, 3); } else { q.beginPath(); q.arc(29, 14, 3.4, 0, TAU); q.fill(); q.fillStyle = '#e8302a'; q.fillRect(27, 15, 5, 2); } }); }
function j4gwWall() { return K.F4.bake('j4gw_wall', 220, 96, 3, function (q) { var F = K.F4, i, j; j4sh(q, [[0, 96], [0, 62], [26, 40], [80, 26], [140, 26], [194, 40], [220, 62], [220, 96]], F.lg(q, 0, 26, 0, 96, [0, '#8a9a5a', 0.4, '#5a7040', 1, '#3a4a2a']), 3, '#1a2014', false); for (j = 0; j < 5; j++) for (i = 0; i < 13; i++) { var x = i * 18 - (j % 2) * 9, u = (x + 9 - 110) / 110, y = 34 + 22 * u * u + j * 11.4, k = Math.floor(hs(i, j + 7) * 4), w = 18; if (x < -8 || x > 214) continue; j4sh(q, [[x + 1, y + 2], [x + w - 2, y + 1 - hs(i, j) * 2], [x + w, y + 10], [x + 1, y + 11]], ['#c8b898', '#a89878', '#b8a888', '#98886c'][k], 2, '#2a2218'); q.fillStyle = 'rgba(255,248,226,.45)'; q.fillRect(x + 2.4, y + 2.4, w - 6, 2); } for (i = 0; i < 11; i++) { x = 4 + i * 20; u = (x + 6 - 110) / 110; y = 23 + 22 * u * u; j4sh(q, [[x, y], [x + 13, y], [x + 13, y + 12], [x, y + 12]], '#d8c8a8', 2.4, '#2a2218'); q.fillStyle = '#2a2218'; q.fillRect(x + 5, y + 4, 3, 5); } }); }
function j4gwApron() { return K.F4.bake('j4gw_apron', 180, 116, 3, function (q) { var F = K.F4, i; j4sh(q, [[14, 8], [60, 14], [120, 14], [166, 8], [160, 52], [138, 88], [90, 108], [42, 88], [20, 52]], F.lg(q, 0, 8, 0, 108, [0, '#e6ecf8', 0.35, '#ffffff', 0.75, '#dfe6f4', 1, '#a8b4cc']), 4.4, '#2a2c3c', true); q.strokeStyle = 'rgba(120,132,164,.5)'; q.lineWidth = 2.4; for (i = -3; i <= 3; i++) { q.beginPath(); q.moveTo(90 + i * 20, 18); q.quadraticCurveTo(90 + i * 17, 60, 90 + i * 8, 98 - Math.abs(i) * 5); q.stroke(); } [[14, 8, -14], [166, 8, 14]].forEach(function (b) { q.strokeStyle = '#2a2c3c'; q.lineWidth = 9; q.lineCap = 'round'; q.beginPath(); q.moveTo(b[0], b[1]); q.quadraticCurveTo(b[0] + b[2] * 0.6, b[1] + 12, b[0] + b[2] * 0.3, b[1] + 32); q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 5; q.stroke(); q.fillStyle = '#2a2c3c'; q.beginPath(); q.arc(b[0], b[1], 8, 0, TAU); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(b[0], b[1], 5.6, 0, TAU); q.fill(); }); [[62, 50, '#e8607a'], [118, 50, '#e8607a']].forEach(function (b) { for (i = 0; i < 5; i++) { q.fillStyle = b[2]; q.beginPath(); q.arc(b[0] + cos(i * 1.257) * 5, b[1] + sin(i * 1.257) * 5, 3.4, 0, TAU); q.fill(); } q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(b[0], b[1], 2.8, 0, TAU); q.fill(); }); }); }
kind('gw_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.6), up = V.calmN ? 1 : out(u01(el / 0.45)), i, s = p.big ? 0.84 : 0.7, H = 96 * s, lowr = V.calmN ? 0 : G.io(u01((el - 2.2) / 1)), by = y - 12, rise = H * (1 - up) + H * 0.4 * lowr, n = j4low(V) ? 5 : p.big ? 10 : 7, sh = el < 0.5 && !V.calmN ? 1.4 * sin(el * 70) * (1 - el / 0.5) : 0; if (!(a > 0)) return; G.soft(g, x, y + 4, 60, '#1a140e', 0.5 * a, 0.5); G.soft(g, x, by, 96 * s, '#14100a', 0.6 * a, 0.22); g.save(); g.beginPath(); g.rect(x - 130, by - 190, 260, 190); g.clip(); for (i = 0; i < n; i++) { var u = (i - (n - 1) / 2) / n * 2, wx = x + u * 88 * s, wy = by - H + (28 + 22 * u * u) * s + rise, th = V.calmN ? 0 : Math.max(0, sin(time * 5.4 + i * 2.1)); F.put(g, j4gwWoman(((i * 5) % 6 & 6) % 6 + (th > 0.5 ? 1 : 0)), wx, wy - 13 - 3 * th, 0.62, 0.62, 0, a * u01(el * 3 - 0.9)); } F.put(g, j4gwWall(), x + sh, by - H / 2 + rise, s, s, 0, a); g.restore(); if (up > 0.7) for (i = -1; i <= 1; i += 2) { wx = x + i * 92 * s; wy = by - H * 0.5 + rise; g.save(); g.globalAlpha *= a; g.strokeStyle = '#1c0e08'; g.lineWidth = 3; g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx, wy - 42); g.stroke(); j4jkFlag(g, wx, wy - 42, 20, V.calmN ? 0 : time + i, i < 0 ? '#e0382a' : '#3a7ae0'); g.restore(); } if (el < 0.9 && !V.calmN) for (i = 0; i < (j4low(V) ? 4 : 11); i++) G.dust(g, x + (i - 5) * 18, by + 3, el / 0.9, i, 0.6 * (1 - el / 0.9), 0, ['#6a5c48', '#b8a888', '#f0e4cc']); } });
kind('j4gw_apron', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, a = Math.min(1, el / 0.12, ((V.calmN ? p.T[p.T.length - 1] + 1 : p.dur) - el) / 0.5), i, tip = 0, top = Math.max(S.y0 + 26, y - 118), T = p.T, end = T[T.length - 1], fall = V.calmN ? 0 : u01((el - end - 0.2) / (p.dur - end - 0.2)), s = p.big ? 0.82 : 0.66, tt = V.calmN ? 0.3 : time; if (!(a > 0)) return; T.forEach(function (t, i) { var d = el - t + 0.3; if (d > 0 && d < 0.36) tip = (i % 2 ? -1 : 1) * sin(PI * d / 0.36); }); var px = x + 26 * sin(fall * 7) * fall, py = top + (y - 30 - top) * G.io(fall) + 2 * sin(tt * 3), op = V.calmN ? 1 : G.back(u01(el / 0.3)), rot = 0.34 * tip + 0.34 * sin(fall * 7 + 1) * fall, sy = s * (fall ? 0.62 + 0.16 * sin(el * 5) : 1); G.glow(g, px, py, 96 * s, '#fffaf0', 0.5 * a * (1 - fall)); if (!fall) for (i = 0; i < 7; i++) if (i < 7 - T.filter(function (t) { return el > t - 0.2; }).length * 2.2) F.put(g, j4gwRock(i % 3), px + (i - 3) * 15 * s, py - 42 * s - 6 * (1 - Math.abs(i - 3) / 3), 0.56 * s, 0.56 * s, i, a * op); F.put(g, j4gwApron(), px, py, s * op, sy * op, rot, a); } });
kind('gw_stone', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, F = K.F4, el = f * p.dur, T = p.fly, low = j4low(V); p.pts.forEach(function (b, i) { var de = p.zone ? 0.05 * i : 0.018 * i, q = V.calmN ? 1 : u01((el - de) / (T - de)), hg = b[2], s = hg ? (p.big ? 1.9 : 1.4) : 0.44 + 0.2 * hs(i, p.i), sx = p.sx + (b[0] - p.sx) * 0.55 * (p.zone ? 0 : 1), px = sx + (b[0] - sx) * q, py = p.zone ? p.sy + (b[1] - p.sy) * q - 44 * 4 * q * (1 - q) * 0.5 : p.sy + (b[1] - p.sy) * q * q, h = u01((el - T) / (hg ? 0.8 : 0.45)); if (q < 1) { if (q > 0.05 && !V.calmN) { g.save(); g.strokeStyle = '#fff6e0'; g.globalAlpha *= 0.34; g.lineWidth = 13 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py - 10 * s); g.lineTo(px - (b[0] - sx) * 0.12, py - (30 + 26 * q) * (p.zone ? 0.2 : 1)); g.stroke(); g.restore(); } F.put(g, j4gwRock(i % 3), px, py, s, s, q * 5 + i, 1); return; } if (h >= 1) return; if (h < 0.25) F.put(g, j4gwRock(i % 3), b[0], b[1] - 2 - 7 * h * (hg ? 0 : 4), s, s * 0.94, 5 + i, 1 - u01((h - 0.15) / 0.1)); G.flare(g, b[0], b[1] - 4, (hg ? 52 : 12) * (1 - h), '#fff0d0', (hg ? 1 : 0.7) * (1 - h), i); G.ring(g, b[0], b[1] + 4, 5 + (hg ? 92 : 20) * out(h), '#ffe8c0', 1 - h, { w: (hg ? 9 : 3.4) * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) { G.debris(g, b[0], b[1] + 2, h, i + p.i * 5, '#b8a48a', { n: hg ? (low ? 8 : 20) : low ? 2 : 5, r: hg ? 84 : 26, h: hg ? 60 : 22, s: hg ? 4.4 : 2.8, dark: '#2a2018' }); for (var j = 0; j < (hg ? (low ? 4 : 11) : low ? 0 : 1); j++) G.dust(g, b[0] + (hg ? cos(j * 0.57) * 56 * out(h) : 0), b[1] + 5 + (hg ? sin(j * 0.57) * 22 * out(h) : 0), h, j + i, 0.5 * (1 - h), 0, ['#6a5c48', '#b8a888', '#f0e4cc']); } }); } });
kind('j4gw_pile', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.05, (p.dur - el) / 0.7), i, n = V.lite || V.calmN ? 9 : p.big ? 19 : 14, L = []; G.soft(g, x, y + 7, 60, '#17110c', 0.55 * a, 0.5); G.crack(g, x, y + 6, 52, 9, 0.9 * a, '#a88a68'); for (i = 0; i < n; i++) { var z = i * 2.4, r = 52 * Math.sqrt((i + 0.6) / n); L.push([x + cos(z) * r, y + 6 + sin(z) * r * 0.55, i]); } L.sort(function (b, c) { return b[1] - c[1]; }); L.forEach(function (b) { var i = b[2], s = 0.3 + 0.3 * hs(i, 3), k = V.calmN ? 1 : u01(el / 0.3 - 0.4 * hs(i, 5)); G.soft(g, b[0], b[1] + 5, 15 * s * 2, '#17110c', 0.6 * a, 0.4); K.F4.put(g, j4gwRock(i % 3), b[0], b[1] - 20 * sin(PI * k) * (1 - k), s, s * 0.9, i * 1.3, a * u01(k * 4)); }); } });
both('gwonyul', function (big) { var Bt = S('gwonyul', big).beats;
  return { motion: big ? '행주치마의 돌비와 큰 산성' : '산성을 세우고 치마폭의 돌 쏟기',
    cast: function (c) { open(c, '#a89478', 1.8, 'quakeHit'); K.G.buzz(c, [12, 40, 12]); },
    mark: function (c, e) { var T = Bt.map(function (b) { return e.dur + b - Bt[0]; }), foe = [], S0 = K.F4.scr(c.V), sy = Math.max(S0.y0 + 30, c.cy * 16 - 104); c.near(c.cx, c.cy, 2.4, function (tx, ty) { if (foe.length < 6) foe.push([tx * 16 + 8, ty * 16 + 8]); }, 8); c.gwA = [c.fx('j4gw_apron', { x: c.cx, y: c.cy, T: T, big: big, dur: T[T.length - 1] + 2.6 })];
      T.forEach(function (t, i) { var end = i === T.length - 1, P = foe.map(function (b) { return b.slice(); }), n = c.lite ? 2 : 7, j; for (j = 0; j < n; j++) { var z = j * 2.4 + i * 1.3, r = 42 * Math.sqrt((j + 0.5) / n); P.push([c.cx * 16 + 8 + cos(z) * r, c.cy * 16 + 10 + sin(z) * r * 0.6]); } if (end) P.push([c.cx * 16 + 8, c.cy * 16 + 4, 1]); var fly = Math.min(0.3, t); c.gwA.push(c.fx('gw_stone', { x: c.cx, y: c.cy, pts: P, sx: c.cx * 16 + 8, sy: sy, i: i, fin: end, big: big, d: t - fly, fly: fly, dur: fly + (end ? 0.85 : 0.5) })); }); },
    zone: function (c, e) { c.fx('gw_zone', { x: c.cx, y: c.cy, big: big, dur: e.dur }); c.sfx('quakeHit').shake(0.2); },
    zoneTick: function (c, e) { var pts = []; (e.ids || []).slice(0, 4).forEach(function (id) { var q = c.pos(id); if (q) pts.push([q[0] * 16 + 8, q[1] * 16 + 8]); }); if (pts.length) c.fx('gw_stone', { x: c.cx, y: c.cy, pts: pts, zone: 1, sx: c.cx * 16 + 8, sy: c.cy * 16 - 44, i: 9, fly: 0.4, dur: 0.95 }); },
    cancel: function (c) { j4cut(c, ['gwA']); },
    beat: function (c, i, last2) { c.sfx(last2 ? 'slam' : 'hit').shake(last2 ? (big ? 0.52 : 0.42) : 0.24).stop(last2 ? 0.09 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 34); if (!last2) return; c.fx('j4gw_pile', { x: c.cx, y: c.cy, big: big, dur: big ? 4.6 : 4 }); c.boom('quakeHit').boom('slam').flash('#fff4d8', 0.06).light(c.cx, c.cy, 60, '#ffe0a8', 0.8, 0.5); } };
});

// ── 8.9.39 뒤: 같은 덧그림(K.w5over)은 거뒀다. 열한 명이 모두 같은 기둥과 고리로 닮아 보였기 때문이다. 끝내기와 여운은 그 영웅의 물건으로 따로 그린다.
// K.w5last(영웅, fn): 그 영웅의 beat 를 감싸 마지막 박자에만 fn(c, big) 을 한 번 더 부른다 (원래 함수를 먼저 그대로 부른다). 그림은 넣지 않는다: 울림과 그 영웅만의 조각을 부르는 자리다.
K.w5last = function (id, fn) { [false, true].forEach(function (big) { var sp = DS.SKFX[DS.wiUlt(id, big)]; if (!sp) return; var b0 = sp.beat;
  sp.beat = function (c, i, L) { var r = b0 ? b0.apply(this, arguments) : undefined; if (L) fn(c, big); return r; }; }); };
function w5hit(c, col, pale, big) { c.flash(pale, 0.07).wash(col, 0.06, 0.7).shake(big ? 0.42 : 0.32).stop(0.06).light(c.cx, c.cy, 60, col, 0.7, 0.6); K.G.buzz(c, [80, 40, 150]); c.at(0.22, function (c2) { c2.shake(0.18); }); }
function w5calm(c, col, pale) { c.flash(pale, 0.05).wash(col, 0.04, 0.7).shake(0.1).light(c.ux, c.uy, 60, col, 0.6, 0.6); K.G.buzz(c, [40, 30, 90]); }
K.w5hit = w5hit; K.w5calm = w5calm;
// ── 5번 몫의 붓 (이어받은 바퀴). 물체와 불, 금을 손으로 그린 결로 낸다. 장면은 나누지 않는다: 붓만 함께 쓰고 그림은 영웅마다 따로 짠다.
//   rib  끝이 가늘어지는 띠 (P 는 [x, y] 여럿, wf(q) 는 반쪽 굵기, C 는 [테, 몸, 밝은 면]). glow 를 주면 빛나는 띠 [번짐, 몸, 심]
//   crk  가지 치는 금: 굵은 줄기가 꺾이며 가늘어지고 곁가지가 난다. 한 번 구워 두고 식는다 (hot 0~1). r0 까지만 드러난다
//   fire 겹불꽃: 밑동의 뭉친 빛, 떨어져 나가 오르는 혀, 불티. C 는 [속, 몸, 바깥]
//   smoke 몸 있는 연기, rock 깎인 돌 한 덩이
K.B5 = (function () {
  var B = {}, CK = {}, TG = {}, NO = typeof document === 'undefined', max = Math.max, min = Math.min;
  function poly(g, P, wf, grow) { var n = P.length, i, L = [], R = [], dx, dy, m, w, a, b, T = []; for (i = 0; i < n; i++) { a = P[max(0, i - 1)]; b = P[min(n - 1, i + 1)]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = wf(i / (n - 1)); w = w > 0.02 ? w + (grow ? grow(w) : 0) : 0; L.push(P[i][0] - dy / m * w, P[i][1] + dx / m * w); R.push(P[i][0] + dy / m * w, P[i][1] - dx / m * w); if (!i || i === n - 1) T.push(P[i][0] + (i ? 1 : -1) * dx / m * w * 1.5, P[i][1] + (i ? 1 : -1) * dy / m * w * 1.5); }
    i = n * 2 - 2; g.beginPath(); g.moveTo(R[0], R[1]); g.quadraticCurveTo(T[0], T[1], L[0], L[1]); for (a = 1; a < n; a++) g.lineTo(L[a * 2], L[a * 2 + 1]); g.quadraticCurveTo(T[2], T[3], R[i], R[i + 1]); for (a = n - 2; a >= 0; a--) g.lineTo(R[a * 2], R[a * 2 + 1]); g.closePath(); g.fill(); }      // 양 끝은 둥글게 맺는다
  function gEdge(w) { return min(1.1, 0.25 + w * 0.3); } function gWide(w) { return min(5, 1 + w * 1.1); } function gNear(w) { return min(2, 0.5 + w * 0.45); }
  B.rib = function (g, P, wf, C, a, glow) { if (!(a > 0) || P.length < 2) return; g.save(); g.globalAlpha *= min(1, a); var A = g.globalAlpha;
    if (glow) { g.globalCompositeOperation = 'lighter'; g.fillStyle = C[0]; g.globalAlpha = A * 0.16; poly(g, P, wf, gWide); g.globalAlpha = A * 0.3; poly(g, P, wf, gNear); g.globalAlpha = A * 0.9; g.fillStyle = C[1]; poly(g, P, wf, 0); g.globalAlpha = A; g.fillStyle = C[2]; poly(g, P, function (q) { return wf(q) * 0.42; }, 0); }
    else { g.fillStyle = C[0]; poly(g, P, wf, gEdge); g.fillStyle = C[1]; poly(g, P, wf, 0); if (C[2]) { g.fillStyle = C[2]; g.translate(-0.3, -0.5); poly(g, P.map(function (q, i) { var w = wf(i / (P.length - 1)) * 0.45; return [q[0] - w, q[1] - w * 0.6]; }), function (q) { return wf(q) * 0.3; }, 0); } }
    g.restore(); };
  // 굽는 금: 땅의 평면에서 걷는 가지를 그리고, 놓을 때 납작하게 누른다
  function bake(seed, n, col, lit) {
    var S = 128, sc = 2, mk = function () { var c = document.createElement('canvas'); c.width = c.height = S * 2 * sc; var q = c.getContext('2d'); q.scale(sc, sc); q.translate(S, S); q.lineCap = 'round'; return [c, q]; }, D = mk(), H = mk(), id = 0;
    function walk(x, y, an, len, w, dep) { var k, m = max(3, Math.round(len / 9)), s = seed * 13 + (++id) * 17, x1, y1, ww; for (k = 0; k < m; k++) { an += (hs(k, s) - 0.5) * 1.15; x1 = x + cos(an) * 9 * (0.7 + 0.6 * hs(k, s + 1)); y1 = y + sin(an) * 9 * (0.7 + 0.6 * hs(k, s + 1)); ww = w * (1 - k / m) + 0.3;
        D[1].strokeStyle = '#0d080a'; D[1].lineWidth = ww * 2.1 + 1.4; D[1].beginPath(); D[1].moveTo(x, y); D[1].lineTo(x1, y1); D[1].stroke();
        H[1].globalCompositeOperation = 'lighter'; H[1].strokeStyle = col; H[1].globalAlpha = 0.2; H[1].lineWidth = ww * 5 + 3; H[1].beginPath(); H[1].moveTo(x, y); H[1].lineTo(x1, y1); H[1].stroke(); H[1].globalAlpha = 0.95; H[1].lineWidth = ww * 1.35; H[1].stroke(); H[1].strokeStyle = lit; H[1].lineWidth = ww * 0.55; H[1].stroke();
        if (dep < 2 && k > 0 && hs(k, s + 2) < 0.3) walk(x1, y1, an + (hs(k, s + 3) < 0.5 ? -1 : 1) * (0.5 + 0.6 * hs(k, s + 4)), len * (1 - k / m) * 0.6, ww * 0.62, dep + 1); x = x1; y = y1; } }
    for (var i = 0; i < n; i++) { var an = (i + (hs(i, seed) - 0.5) * 0.9) / n * TAU; walk(cos(an) * 5, sin(an) * 5, an, 62 + 56 * hs(i, seed + 1), 2.8 + 3 * hs(i, seed + 2), 0); }
    return [D[0], H[0]]; }
  B.crk = function (g, x, y, R, seed, a, hot, col, lit, o) { if (NO || !(a > 0)) return; o = o || {}; var key = seed + col + (o.n || 7), c = CK[key] || (CK[key] = bake(seed, o.n || 7, col, lit || '#ffffff')), s = R * 2.1, sq = o.sq || 0.48, k = o.r0 == null ? 1 : o.r0;
    g.save(); g.translate(x, y); g.scale(1, sq); if (o.rot) g.rotate(o.rot); g.imageSmoothingEnabled = true; if (k < 1) { g.beginPath(); g.arc(0, 0, max(0.1, R * 1.05 * k), 0, TAU); g.clip(); } g.globalAlpha *= min(1, a); g.drawImage(c[0], -s / 2, -s / 2, s, s); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= min(1, hot); g.drawImage(c[1], -s / 2, -s / 2, s, s); } g.restore(); };
  // 불꽃 혀 한 장 (밑이 둥글고 끝이 휘는 물방울꼴, 세 겹). 밑동이 (24, 88)
  function tongue(C) { var k = C.join(''); if (TG[k]) return TG[k]; var c = document.createElement('canvas'); c.width = 96; c.height = 192; var q = c.getContext('2d'), i, gr; q.scale(2, 2); q.globalCompositeOperation = 'lighter';
    for (i = 0; i < 5; i++) { var s = [1.15, 1, 0.84, 0.6, 0.36][i], h = 84 * (i < 2 ? 1 : 1 - i * 0.14), w = 15 * s; gr = q.createLinearGradient(0, 88, 0, 88 - h); gr.addColorStop(0, i > 2 ? C[0] : C[1]); gr.addColorStop(0.45, i > 3 ? C[0] : i > 1 ? C[1] : C[2]); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.globalAlpha = [0.18, 0.4, 0.55, 0.7, 0.85][i];
      q.beginPath(); q.moveTo(24, 91); q.bezierCurveTo(24 - w * 1.5, 90, 24 - w * 1.25, 88 - h * 0.42, 24 + w * 0.1, 88 - h * 0.66); q.bezierCurveTo(24 + w * 0.5, 88 - h * 0.8, 24 + w * 0.1, 88 - h * 0.9, 24 + w * 0.55, 88 - h); q.bezierCurveTo(24 + w * 0.95, 88 - h * 0.74, 24 + w * 1.5, 88 - h * 0.45, 24 + w * 1.12, 88 - h * 0.16); q.bezierCurveTo(24 + w * 0.9, 90, 24 + w * 0.4, 91, 24, 91); q.fill(); }
    return (TG[k] = c); }
  B.FIRE = ['#fff6c8', '#ffa62c', '#ff3c0a'];
  B.fire = function (g, x, y, w, h, time, seed, a, C, n) { if (NO || !(a > 0) || !(h > 1)) return; C = C || B.FIRE; n = n || 6; var t = tongue(C), i, q, s, hh, ww, px; g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; var A = g.globalAlpha * min(1, a);
    var wb = min(w, h * 0.55); g.globalAlpha = A; K.G.glow(g, x, y - h * 0.12, wb * 1.1 + 3, C[2], 0.5, 0.8); K.G.glow(g, x, y - h * 0.1, wb * 0.6 + 1, C[1], 0.35, 0.9);
    for (i = 0; i < n; i++) { s = 1.5 + 1.1 * hs(i, seed); q = (time * s + hs(i, seed + 1)) % 1; px = (i / max(1, n - 1) - 0.5) * w * 0.85 * (1 - 0.35 * q) + sin(time * 6 + i * 2.1) * w * 0.06; hh = h * (0.5 + 0.6 * hs(i, seed + 2)) * (0.45 + 0.75 * q) * (1 - 0.5 * Math.abs(i / max(1, n - 1) - 0.5)); ww = min((w * 0.34 + 4) * (1.15 - 0.6 * q), hh * 0.3 + 1); g.globalAlpha = A * (q < 0.15 ? q / 0.15 : 1 - Math.pow((q - 0.15) / 0.85, 2)) * 0.8;
      g.save(); g.translate(x + px, y - h * 0.3 * q * q); g.scale((hs(i + Math.floor(time * s + hs(i, seed + 1)), seed + 3) < 0.5 ? -1 : 1) * ww / 15, hh / 84); g.drawImage(t, -24, -88, 48, 96); g.restore(); }
    g.restore(); };
  B.smoke = function (g, x, y, w, H, time, seed, C, a, n) { var i, q, r, px, py, al; for (i = 0; i < n; i++) { q = (time * (0.22 + 0.16 * hs(i, seed)) + hs(i, seed + 1)) % 1; r = (7 + 12 * hs(i, seed + 2)) * (0.5 + 1.1 * q); px = x + (hs(i, seed + 3) - 0.5) * w * (0.6 + q) + sin(q * 5 + i) * 6; py = y - H * q; al = a * min(1, q * 6) * (1 - q); K.G.soft(g, px, py, r * 1.5, C[0], al * 0.9); K.G.soft(g, px - r * 0.3, py - r * 0.35, r * 0.95, C[1], al * 0.75); } };
  B.rock = function (g, x, y, r, seed, rot, C) { C = C || ['#1a1412', '#6a5a4e', '#b09c86', '#3c302a']; var n = 7, i, P = [], an; for (i = 0; i < n; i++) { an = (i + 0.5 * hs(i, seed)) / n * TAU + (rot || 0); P.push([cos(an) * r * (0.75 + 0.4 * hs(i, seed + 1)), sin(an) * r * (0.68 + 0.34 * hs(i, seed + 2))]); }
    g.save(); g.translate(x, y); g.lineJoin = 'round'; g.beginPath(); P.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); g.strokeStyle = C[0]; g.lineWidth = max(1, min(2.2, r * 0.22)); g.stroke(); g.fillStyle = C[1]; g.fill(); g.clip(); g.fillStyle = C[3]; g.beginPath(); g.moveTo(r * 1.3, -r * 0.5); g.lineTo(r * 0.1, r * 0.15); g.lineTo(-r * 1.3, r * 0.45); g.lineTo(-r * 1.3, r * 1.4); g.lineTo(r * 1.3, r * 1.4); g.fill(); g.fillStyle = C[2]; g.beginPath(); g.moveTo(-r * 1.2, -r * 1.2); g.lineTo(r * 0.5, -r * 1.2); g.lineTo(-r * 0.05, -r * 0.35); g.lineTo(-r * 0.8, -r * 0.05); g.fill(); g.restore(); };
  // 물결치는 가장자리의 둥근 자리 (그림자, 물, 그을음). C 는 [바깥 번짐, 몸]
  B.blot = function (g, x, y, R, time, seed, C, a, amp) { if (!(a > 0)) return; var i, q, r, n = 40; g.save(); g.globalAlpha *= min(1, a); K.G.soft(g, x, y, R * 1.5, C[0], 0.8, 0.5); g.fillStyle = C[1]; g.beginPath(); for (i = 0; i <= n; i++) { q = i / n * TAU; r = R * (1 + (amp || 0.1) * (sin(q * 3 + seed + time * 1.1) * 0.6 + sin(q * 7 - time * 1.7 + seed) * 0.35 + sin(q * 13 + seed * 2) * 0.3)); g.lineTo(x + cos(q) * r, y + sin(q) * r * 0.47); } g.closePath(); g.fill(); g.restore(); };
  // 터지는 불덩이: 흰 속에서 주황, 붉은빛, 검은 연기로 식으며 뭉게뭉게 퍼진다 (q 0~1). C 는 [속, 몸, 바깥, 연기]
  B.blast = function (g, x, y, R, q, seed, C, n) { if (!(q > 0 && q < 1)) return; C = C || ['#fff6d0', '#ffb030', '#ff4210', '#241410']; n = n || 13; var i, k = 1 - Math.pow(1 - q, 3), an, d, r, px, py, A = K.G; if (q > 0.18) for (i = 0; i < n; i++) { an = hs(i, seed) * TAU; d = R * k * (0.25 + 0.75 * hs(i, seed + 1)); r = R * (0.34 + 0.3 * hs(i, seed + 2)) * (0.7 + 0.6 * q); A.soft(g, x + cos(an) * d, y + sin(an) * d * 0.8 - R * 0.5 * q * q, r * 1.25, C[3], 0.6 * u01((q - 0.18) * 5) * (1 - q)); }
    for (i = 0; i < n; i++) { an = hs(i, seed) * TAU; d = R * k * (0.2 + 0.8 * hs(i, seed + 1)) * 0.9; r = R * (0.3 + 0.3 * hs(i, seed + 2)) * (1 - 0.55 * q); px = x + cos(an) * d; py = y + sin(an) * d * 0.8 - R * 0.35 * q * q; A.glow(g, px, py, r * 1.5, C[2], (1 - q) * 0.75); A.glow(g, px, py, r, C[1], u01(1.15 - q * 1.5) * 0.7); } if (q < 0.4) A.glow(g, x, y, R * (0.6 + q), C[0], (1 - q / 0.4) * 0.7);
    for (i = 0; i < n * 0.7; i++) { an = (i + hs(i, seed + 5)) / (n * 0.7) * TAU; B.rib(g, B.tr(function (u) { var w = R * (0.35 + 1.25 * u * (0.7 + 0.5 * hs(i, seed + 6))); return [x + cos(an) * w, y + sin(an) * w * 0.8 + R * 0.5 * u * u * q]; }, max(0, k - 0.35), k, 6), function (z) { return R * 0.05 * B.drop(z) * (1 - q); }, [C[2], C[1], C[0]], 1, 1); } };
  // 그림판 fx-palmwind 의 물건 (fist 금빛 주먹 · palm 손바닥) 에 다른 재질의 빛깔을 입혀 구워 둔다. mul 은 곱할 빛깔, sat 은 본디 빛깔을 남길 몫
  var PW = {}; B.pw = function (what, mul, sat, lit) { var key = what + mul, c = PW[key], b, q, im; if (c) return c; im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || NO) return null; b = what === 'palm' ? [186, 0, 93, 159] : [161, 182, 157, 117]; c = document.createElement('canvas'); c.width = b[2]; c.height = b[3]; q = c.getContext('2d'); function dr() { q.drawImage(im, b[0], b[1], b[2], b[3], 0, 0, b[2], b[3]); }
    try { dr(); q.globalCompositeOperation = 'saturation'; q.globalAlpha = 1 - (sat || 0); q.fillStyle = '#808080'; q.fillRect(0, 0, b[2], b[3]); q.globalAlpha = 1; if (lit) { q.globalCompositeOperation = 'screen'; q.fillStyle = lit; q.fillRect(0, 0, b[2], b[3]); } q.globalCompositeOperation = 'multiply'; q.fillStyle = mul; q.fillRect(0, 0, b[2], b[3]); q.globalCompositeOperation = 'destination-in'; dr(); } catch (e) { return null; } return (PW[key] = c); };
  B.scr = function (V) { return { x0: V.cam.x, x1: V.cam.x + V.W / V.k, y0: V.cam.y, top: V.cam.y + 58 / V.k, y1: V.cam.y + V.H / V.k, w: V.W / V.k }; };      // 화면의 네 끝 (top 은 HUD 아래)
  B.zig = function (x0, y0, x1, y1, seed, jit, n) { var P = [], i, q, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, j; n = n || 8; for (i = 0; i <= n; i++) { q = i / n; j = i && i < n ? (hs(i, seed) - 0.5) * 2 * jit : 0; P.push([x0 + dx * q - dy / L * j, y0 + dy * q + dx / L * j]); } return P; };      // 꺾이는 번개 길 (rib 로 긋는다)
  B.drop = function (z) { return z < 0.58 ? z / 0.58 : Math.sqrt(max(0, 1 - Math.pow((z - 0.58) / 0.42, 2))); };      // 꼬리는 뾰족하고 머리는 둥근 물방울 굵기
  B.tr = function (fn, q0, q1, n) { var P = [], i; n = n || 10; for (i = 0; i <= n; i++) P.push(fn(q0 + (q1 - q0) * i / n)); return P; };      // 길 위의 한 토막
  B.sync = function (q, Bt, i) { if (!q) return; if (q.hits === Bt) q.hits = Bt.slice(); var j; for (j = i; j < Bt.length; j++) q.hits[j] = q.t + Bt[j] - Bt[i]; };      // 멈칫으로 밀린 만큼 남은 박자를 다시 맞춘다 (p.hits)
  return B;
})();

// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다
function a5puffs(g, x, y, top, time, n, col, a, wide) { var i, q; for (i = 0; i < n; i++) { q = ((time * (0.16 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1); K.G.soft(g, x + (hs(i, 7) - 0.5) * wide + sin(q * 4 + i) * 8, y - (y - top + 20) * q, 10 + 22 * q, col, a * 0.5 * (1 - q) * Math.min(1, q * 6), 0.9); } }
})();
