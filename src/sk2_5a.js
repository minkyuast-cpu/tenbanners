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
function kind(name, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 자리를 주지 않고 부르면 (시험) 조각의 칸에서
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
  for (i = 0; i < C.length; i++) { var k = V.calmN ? 1 : out(u01((t - C[i][4]) / 0.1)), L = C[i][3] * 1.5, c = cos(C[i][2]), s = sin(C[i][2]) * 0.5, x0 = C[i][0] - c * L, y0 = C[i][1] + 7 - s * L; B.rib(g, [[x0, y0], [x0 + c * L * k, y0 + s * L * k], [x0 + c * 2 * L * k, y0 + s * 2 * L * k]], function (z) { return 4.4 * sin(PI * z) + 0.3; }, ['#3a2610', '#120a04', null], 0.9); B.rib(g, [[x0, y0], [x0 + c * L * k, y0 + s * L * k], [x0 + c * 2 * L * k, y0 + s * 2 * L * k]], function (z) { return 1.9 * sin(PI * z); }, ['#ff9a1a', HG.y, HG.yl], cool, 1); } if (fin < 0) return; B.crk(g, p.fx, p.fy + 7, 84, 301, 0.9, cool, HG.y, HG.yl, { n: 9, r0: V.calmN ? 1 : out(u01(fin / 0.13)) }); if (V.calmN) return; var Q = B.scr(V); for (i = 0; i < (V.lite ? 9 : 24); i++) { var v = (t * (0.18 + 0.13 * hs(i, 3)) + hs(i, 5)) % 1, X = Q.x0 + Q.w * hs(i, 7) + 16 * sin(t * 1.7 + i), Y = Q.y0 + (cy + 46 - Q.y0) * v, an = 1.2 * sin(t * 2 + i) + i; B.rib(g, [[X - cos(an) * 6, Y - sin(an) * 6], [X + cos(an) * 6, Y + sin(an) * 6]], function () { return 0.9; }, [HG.yd, HG.y, null], Math.min(1, fin * 3, v * 7, (1 - v) * 5)); }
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
  G.soft(g, p.qx, p.qy + 2, 78 * grow, '#04213a', a * 0.9, 0.5);                                   // 배가 뜬 물
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow + 0.01) break; G.soft(g, x + ca * q * p.len, y + 4 + sa * q * p.len, w * 1.9, '#04213a', a * 0.8, 0.62); }
  for (i = 0; i <= n; i++) { q = i / n; if (q > grow + 0.01) break; G.soft(g, x + ca * q * p.len, y + 4 + sa * q * p.len, w * 1.25, '#0e6fa3', a * 0.7, 0.55); }
  G.soft(g, p.qx, p.qy + 2, 52 * grow, '#0e6fa3', a * 0.7, 0.45);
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
both('yisunsin', function (big) { var B = S('yisunsin', big).beats, L = B[B.length - 1], PRE = 0.2;
  function px(q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }
  function each(c, fn) { (c.ysAll || []).forEach(function (o) { if (o) fn(o); }); }
  return { motion: big ? '판옥선과 거북선을 불러 함께 쏘기' : '거북선을 불러 줄을 따라 쏘기',
    cast: function (c) { open(c, '#7ac0e8', L + 0.9, 'water'); var s = c.dx < -0.01 ? -1 : 1; var mid = c.tiles[Math.min(c.tiles.length - 1, 2)] || [c.ux + s * 2, c.uy];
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
      c.sfx('water'); c.boom(last2 ? 'quakeHit' : 'boom');
      if (last2) { c.shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.06).flash('#eaffff', big ? 0.1 : 0.07); c.sfx('thunder'); K.G.buzz(c, [80, 40, 150]); }
      else { c.shake(0.16).stop(0.03); K.G.buzz(c, 26); } },
    cancel: function (c) { c.ysOff = true; each(c, function (o) { o.stop = true; o.dur = Math.min(o.dur, Math.max(0.01, o.t + 0.01)); }); } };
});

// ── 장영실 (이어받은 바퀴에 새로 그림): 사람 키 두 배의 화차가 굴러 들어와 멎고, 벌집 구멍마다 불이 옮겨 붙는다 → 박자마다 신기전 떼가 불꼬리를 끌고 하늘 높이 솟았다가 비처럼 쏟아져 터진다 (각성은 화차 셋) → 각성의 마지막은 통나무만 한 대신기전이 내리꽂혀 불기둥을 올린다
//    → 꽂힌 화살들이 타오르고 밤하늘에 불꽃이 차례로 터진다 ──
var jyInk = '#211727', jyRed = '#dc3926', jyFire = '#ff7823', jyGold = '#ffbf43', jyLit = '#fff6b0';
kind('jy_cart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 화차: 나무 수레와 비스듬히 세운 벌집 발사틀 (구멍 서른), 쇠테 두른 큰 바퀴, 펄럭이는 붉은 깃
  if (p.stop) return; var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = fade(f, 0.05, 0.16), back = 0, lit = 0, i, j, q, inn = V.calmN ? 1 : out(u01(t / 0.3)); for (i = 0; i < p.fire.length; i++) { q = t - p.fire[i]; if (q < -0.3 || q > 0.4) continue; if (q >= 0) { back = Math.max(back, 1 - out(q / 0.35)); lit = Math.max(lit, 1 - q / 0.4); } else lit = Math.max(lit, 0.35 + q); } g.save(); g.globalAlpha *= a; g.translate(x - p.s * ((V.calmN ? 0 : 60 * (1 - inn)) + 6 * back), y + 9); g.scale(p.s * p.z, p.z); g.lineJoin = 'round'; G.soft(g, 0, 2, 40, '#140a08', 0.7, 0.35); function pg(v, c, w) { g.beginPath(); for (var k = 0; k < v.length; k += 2) g.lineTo(v[k], v[k + 1]); g.closePath(); if (w) { g.strokeStyle = jyInk; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); }
  B.rib(g, [[-14, -12], [-34, -5], [-44, -4]], function () { return 2.3; }, [jyInk, '#a8602c', '#e0a060'], 1); pg([-22, -17, 24, -17, 22, -10, -20, -10], '#8a4420', 2.6); pg([-21, -16.4, 23, -16.4, 22.6, -14, -20.6, -14], '#e0924c'); B.rib(g, B.tr(function (u) { return [-16 - 19 * u, -50 + 5 * sin(u * 6 - time * 9) * u]; }, 0, 1, 9), function (u) { return 5.4 * (1 - 0.5 * u); }, [jyInk, jyRed, '#ff8a68'], 1); B.rib(g, [[-15, -14], [-15, -57]], function () { return 1.1; }, [jyInk, '#c8843c', null], 1); g.save(); g.translate(3, -18); g.rotate(-0.34 - 0.07 * back); pg([-20, -32, 20, -32, 20, 2, -20, 2], '#7a2c1c', 3.2); pg([-20, -32, 20, -32, 20, -28, -20, -28], '#ffcf68'); pg([-20, -2, 20, -2, 20, 2, -20, 2], '#c8781c'); pg([-20, -28, -16.4, -28, -16.4, -2, -20, -2], '#c8602c'); for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) { var hx = -13 + i * 5.7, hy = -25 + j * 5; g.fillStyle = '#e8a040'; g.beginPath(); g.arc(hx, hy, 2.5, 0, TAU); g.fill(); g.fillStyle = lit > 0.2 ? (hs(i * 5 + j, Math.floor(time * 20)) < lit ? jyLit : jyFire) : jyInk; g.beginPath(); g.arc(hx, hy, 1.7, 0, TAU); g.fill(); } if (lit > 0.3) { G.glow(g, 2, -15, 44 * lit, jyFire, 0.85 * lit); if (!V.calmN) for (i = 0; i < 7; i++) { var ry = -28 + i * 4.6, l = (26 + 24 * hs(i, Math.floor(time * 24))) * lit; B.rib(g, [[18, ry], [20 + l * 0.5, ry - 2], [20 + l, ry - 4]], function (z) { return 4 * (1 - z) + 0.4; }, [jyRed, jyFire, jyLit], lit, 1); } } g.restore();
  [-13, 15].forEach(function (wx) { var rt = V.calmN ? 0 : -(1 - inn) * 9 - back * 0.5, R = 12; g.fillStyle = jyInk; g.beginPath(); g.arc(wx, -8, R + 2, 0, TAU); g.fill(); g.fillStyle = '#b06a34'; g.beginPath(); g.arc(wx, -8, R, 0, TAU); g.fill(); g.fillStyle = '#3a1c18'; g.beginPath(); g.arc(wx, -8, R - 3.2, 0, TAU); g.fill(); g.strokeStyle = '#d08a48'; g.lineWidth = 2; g.beginPath(); for (j = 0; j < 4; j++) { q = rt + j * PI / 4; g.moveTo(wx + cos(q) * (R - 2), -8 + sin(q) * (R - 2)); g.lineTo(wx - cos(q) * (R - 2), -8 - sin(q) * (R - 2)); } g.stroke(); g.fillStyle = jyInk; g.beginPath(); g.arc(wx, -8, 3.8, 0, TAU); g.fill(); g.fillStyle = jyGold; g.beginPath(); g.arc(wx, -8, 2.6, 0, TAU); g.fill(); g.strokeStyle = '#ffd89a'; g.lineWidth = 1.2; g.beginPath(); g.arc(wx, -8, R - 0.8, PI * 1.05, PI * 1.8); g.stroke(); }); if (back > 0 || lit > 0.3) for (i = 0; i < (V.lite || V.calmN ? 2 : 6); i++) { q = (time * 0.9 + hs(i, 3)) % 1; G.soft(g, -16 - 40 * q, -24 - 26 * q * hs(i, 5), 8 + 15 * q, '#b8aca0', 0.5 * (1 - q) * Math.max(back, lit), 0.9); } g.restore();
} });
function jyArrow(g, k, time) {      // 신기전 한 대 (끝이 (0,0), 오른쪽이 앞): 살대, 붉은 약통과 심지 불, 쇠촉, 흰 깃
  var B = K.B5; g.scale(k, k); B.rib(g, [[-24, 0], [-3, 0]], function () { return 0.9; }, [jyInk, '#d8a860', null], 1); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-24, 0); g.lineTo(-29, -4); g.lineTo(-22, -3); g.lineTo(-18, 0); g.lineTo(-22, 3); g.lineTo(-29, 4); g.fill(); g.fillStyle = jyInk; g.fillRect(-15, -3.2, 10, 6.4); g.fillStyle = jyRed; g.fillRect(-14, -2.2, 8, 4.4); g.fillStyle = '#ff8a68'; g.fillRect(-14, -2.2, 8, 1.4); g.fillStyle = jyInk; g.beginPath(); g.moveTo(-4, -4); g.lineTo(6, 0); g.lineTo(-4, 4); g.fill(); g.fillStyle = '#e8f2ff'; g.beginPath(); g.moveTo(-3, -2.4); g.lineTo(3.6, 0); g.lineTo(-3, 1.4); g.fill(); }
kind('jy_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 신기전 떼: 포구에서 치솟아 꼭대기를 넘고 줄지어 내리꽂힌다. 대신기전은 통나무만 한 한 대
  if (p.stop) return; var G = K.G, B = K.B5; if (!G || !B) return; var big = p.giant, n = big ? 1 : V.calmN || p.lean || V.lite ? 4 : 11, i; for (i = 0; i < n; i++) { var k = big ? 0 : (i / (n - 1) - 0.5), dl = big ? 0 : 0.2 * hs(i, 3), u = (f - dl) / (1 - dl), ex = x + (big ? 0 : (hs(i, 5) - 0.5) * 72), ey = y + 6 + (big ? 0 : (hs(i, 7) - 0.5) * 30), H = (V.calmN ? 46 : 118) + 26 * hs(i, 9) + Math.max(0, p.sy - ey) * 0.3; if (u <= 0) continue; function at(v) { return [p.sx + (ex - p.sx) * v + k * 40 * sin(v * PI), p.sy + (ey - p.sy) * v - H * 4 * v * (1 - v)]; } var e = u * u * (1.6 - 0.6 * u), c = at(e), c0 = at(Math.max(0, e - 0.02)), an = e < 0.02 ? -0.9 : Math.atan2(c[1] - c0[1], c[0] - c0[0]); if (!V.calmN) { B.rib(g, B.tr(at, Math.max(0, e - (big ? 0.3 : 0.2)), e, 12), function (z) { return (big ? 13 : 4.2) * z; }, [jyRed, jyFire, jyLit], 0.95, 1); if (!V.lite) { var sm = at(Math.max(0, e - 0.28)); G.soft(g, sm[0], sm[1], big ? 15 : 6, '#b8aca0', 0.35, 1); } } g.save(); g.translate(c[0], c[1]); g.rotate(an); jyArrow(g, big ? 2.7 : 0.95, time); g.restore(); G.glow(g, c[0], c[1], big ? 27 : 10, jyFire, 0.6); }
} });
kind('jy_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내리꽂힌 자리마다 터지는 불. 대신기전은 불기둥
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, P = p.pts, n = V.lite || p.lean ? 3 : 5; if (V.calmN) { for (i = 0; i < P.length; i++) G.ring(g, P[i][0], P[i][1], 6 + 10 * f, jyGold, 1 - f, { w: 2 }); return; } for (i = 0; i < n; i++) { var X = x + (hs(i, p.i + 3) - 0.5) * 72, Y = y + 4 + (hs(i, p.i + 5) - 0.5) * 32; B.blast(g, X, Y, 25, u01((t - i * 0.03) / 0.48), i * 3 + p.i, null, 7); } for (i = 0; i < P.length; i++) { q = u01(t / 0.35); if (q < 1) G.flare(g, P[i][0], P[i][1] - 10, 27 * (1 - q), jyLit, 1, i); } q = u01(t / 0.5); if (q < 1) G.ring(g, x, y + 8, 14 + (p.giant ? 116 : 64) * out(q), jyGold, (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.6 }); if (!p.giant) return; B.blast(g, x, y, 62, u01(t / 0.62), 9, null, V.lite ? 8 : 16); var w = t < 0.07 ? t / 0.07 : 1 - G.io(u01((t - 0.2) / 0.4)), S2 = B.scr(V), H = y - S2.y0 + 10; B.rib(g, B.tr(function (u) { return [x + 5 * sin(u * 9 - time * 20) * u, y + 6 - H * u]; }, 0, 1, 16), function (z) { return w * (13 + 9 * z + 3 * sin(z * 19 - time * 30)); }, [jyRed, jyFire, '#ffd070'], 0.6, 1); B.rib(g, B.tr(function (u) { return [x, y + 6 - H * u]; }, 0, 1, 10), function (z) { return w * (6 + 4 * z); }, [jyFire, jyGold, jyLit], 0.85, 1); for (i = 0; i < 12; i++) { var an = i * 0.52, d = (30 + 70 * hs(i, 3)) * out(u01(t / 0.6)), z2 = u01(t / 0.6); B.rock(g, x + cos(an) * d, y + sin(an) * d * 0.5 - 80 * 4 * z2 * (1 - z2) * hs(i, 5), 6 * (1 - 0.5 * z2), i, z2 * 9, null); }
} });
both('jangyeongsil', function (big) {
  return { motion: big ? '화차 셋으로 불화살 하늘 덮기' : '화차를 끌어와 불화살 쏘기',
    cast: function (c) { open(c, '#ff8a3a', 2.2, 'fire'); K.G.buzz(c, 12); },
    mark: function (c, e) {
      var s = c.dx < -0.01 ? -1 : 1, beats = c.S.beats, i, carts = [], flight = 0.72;
      c.jy = [];
      for (i = big ? -1 : 0; i <= (big ? 1 : 0); i++) {
        var cart = { x: c.ux - s * (i ? 0.9 : 0), y: c.uy + i * 1.9 - 0.2, s: s, z: big ? (i ? 0.86 : 1) : 1.1, fire: [], dur: 2.7 };
        carts.push(cart); c.jy.push(c.fx('jy_cart', cart));
      }
      for (i = 0; i < beats.length; i++) {
        var from = carts[big ? (i === 3 ? 1 : i) : 0], fire = e.dur + beats[i] - beats[0] - flight;
        from.fire.push(fire);
        c.jy.push(c.fx('jy_fan', { x: c.cx, y: c.cy, sx: from.x * 16 + 8 + 22 * s, sy: from.y * 16 - 26,
          giant: big && i === 3, lean: c.lite, d: fire, dur: flight }));
        c.at(Math.max(0, fire), function (c2) { c2.sfx('fire').shake(0.08); });
      }
    },
    beat: function (c, i, last2) {
      var pts = [], giant = big && last2;
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 11]); }, 8);
      if (!i) c.fx('a5jy_stuck', { x: c.cx, y: c.cy, big: big, dur: c.S.beats[3] + 4.2 });
      c.fx('jy_hit', { x: c.cx, y: c.cy, pts: pts, i: i, giant: giant, lean: c.lite, dur: giant ? 0.75 : 0.62 });
      c.sfx(last2 ? 'boom' : 'emberPop').shake(last2 ? (big ? 0.5 : 0.38) : 0.24).stop(last2 ? 0.07 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 30);
      if (last2) { c.boom('fireRoar').boom('slam').flash(jyLit, 0.07).wash(jyFire, 0.06, 0.7); c.fx('a5jy_sky', { x: c.cx, y: c.cy, dur: 3.6 }); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); }
    },
    cancel: function (c) { if (c.jy) c.jy.forEach(function (p) { if (p) p.stop = true; }); } };
});

// ── 서산대사 (이어받은 바퀴에 새로 그림): 수박만 한 염주 한 벌이 하늘에서 빙글 돌며 커져 내려앉는다 → 닿는 순간 땅에 금빛 연꽃 무늬가 피고 큰 종 같은 금빛 막이 덮인다 (각성은 염주가 두 겹, 둘레에 승병의 그림자가 칼을 세우고 일어선다)
//    → 막은 옅어지고 염주와 승병은 지키는 동안 남는다. 되받아칠 때마다 칼이 번뜩인다 ──
var ssInk = '#201525', ssGold = '#ffc554', ssLight = '#fffad2', ssRed = '#da3330';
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
function ssStrand(g, R, sq, turn, n, size, part) {      // 염주 한 벌: 붉은 실에 꿴 알. 뒤쪽 (part 0) 과 앞쪽 (part 1) 을 나눠 그린다. 큰 어미알 하나에 술이 달린다
  var i, B = K.B5; B.rib(g, B.tr(function (u) { var an = (part ? 0 : PI) + u * PI; return [cos(an) * R, sin(an) * R * sq]; }, 0, 1, 24), function () { return 1.3; }, [ssInk, ssRed, null], 1); for (i = 0; i < n; i++) { var a = (i / n + 0.25) * TAU + turn, s = sin(a); if ((s >= 0) !== !!part) continue; var x = cos(a) * R, y = s * R * sq, k = size * (0.86 + 0.2 * s) * (i ? 1 : 1.5); if (!i) for (var j = -1; j <= 1; j++) B.rib(g, [[x + j * 2, y + k * 0.4], [x + j * 4, y + k * 0.5 + 8], [x + j * 5 + 2 * sin(turn * 9 + j), y + k * 0.5 + 16]], function (z) { return 1.9 * (1 - z * 0.5); }, [ssInk, ssRed, '#ff9a80'], 1); ssBead(g, x, y, k); } }
function ssMonk(g, k, s, a, lift) {      // 승병의 그림자: 삿갓, 잿빛 장삼과 붉은 가사, 앞에 세운 칼 (얼굴 없음)
  g.save(); g.scale(k * s, k); g.globalAlpha *= a; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-6, -26); g.lineTo(6, -26); g.quadraticCurveTo(12, -12, 12, 1); g.lineTo(-12, 1); g.quadraticCurveTo(-12, -12, -6, -26); g.closePath(); g.strokeStyle = ssGold; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = ssInk; g.lineWidth = 2; g.stroke(); g.fillStyle = '#5a5470'; g.fill(); g.fillStyle = '#8a84a4'; g.beginPath(); g.moveTo(-5, -25); g.lineTo(-1, -25); g.quadraticCurveTo(-4, -12, -4, 0); g.lineTo(-11, 0); g.quadraticCurveTo(-11, -12, -5, -25); g.fill(); g.fillStyle = '#c8302a'; g.beginPath(); g.moveTo(-6, -25); g.lineTo(1, -25); g.lineTo(11, -3); g.lineTo(7, 0); g.fill(); g.fillStyle = '#ff7a58'; g.beginPath(); g.moveTo(-5, -25); g.lineTo(-2, -25); g.lineTo(8, -2); g.lineTo(7, 0); g.fill(); g.fillStyle = ssInk; g.beginPath(); g.arc(0, -29, 5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-15, -30); g.quadraticCurveTo(0, -46, 15, -30); g.quadraticCurveTo(0, -26, -15, -30); g.closePath(); g.strokeStyle = ssInk; g.lineWidth = 2; g.stroke(); g.fillStyle = '#b8823a'; g.fill(); g.fillStyle = '#f0c070'; g.beginPath(); g.moveTo(-13, -30.6); g.quadraticCurveTo(-3, -42, 2, -38); g.quadraticCurveTo(-2, -33, -3, -29); g.quadraticCurveTo(-9, -29, -13, -30.6); g.fill(); g.save(); g.translate(9, -2 - 7 * lift); g.scale(0.66, 0.9); ssSword(g); g.restore(); g.fillStyle = '#e8b890'; g.beginPath(); g.arc(9, -6 - 7 * lift, 2.5, 0, TAU); g.fill(); g.restore(); }
// 염주가 하늘에서 커지며 내려온다. 발동 박자에 땅의 결계로 바뀐다.
kind('ss_throw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.ss, w = DS.ultMotion.visibleCaster(V, a), G = K.G, B = K.B5; if (!w || a.lock != null || !G || !B) return; var q = V.calmN ? 0.8 : u01(p.t / a.span), X = w.x * 16 + 8, Y = w.y * 16 + 12, e = G.io(q), R = (a.big ? 54 : 44) * (0.25 + 0.75 * out(q)), h = 96 * sin(PI * (0.15 + 0.85 * q)) * (1 - e * 0.2) * (V.calmN ? 0.2 : 1), sz = (a.big ? 15 : 14) * (0.4 + 0.6 * q), i; g.save(); g.translate(X, Y - h); G.glow(g, 0, 0, R * 1.5, ssGold, 0.45); if (!V.calmN) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var an = i * 2.1 + q * 13 + u * 2.4; return [cos(an) * R * 1.12, sin(an) * R * 0.5]; }, 0, 1, 14), function (z) { return 4.4 * B.drop(z); }, ['#a86a10', ssGold, '#ffffff'], 0.85, 1); g.rotate(0.3 * (1 - q)); for (i = 0; i < 2; i++) { if (a.big) ssStrand(g, R * 0.68, 0.5, -q * 9, 13, sz * 0.72, i); ssStrand(g, R, 0.5, q * 8, 16, sz, i); } g.restore(); if (!V.calmN) B.rib(g, [[X, Y - 16], [X, Y - h * 0.9]], function (z) { return 3 * (1 - z); }, ['#a86a10', ssGold, '#ffffff'], 0.6 * (1 - q), 1);
} });
function ssLive(a) {
  if (a.cut) return false;
  for (var i = 0; i < a.gifts.length; i++) {
    var h = a.gifts[i];
    if (!h.u.dead && h.u.buffs.ctr === h.b && h.b.t > 0) return true;
  }
  return false;
}
kind('ss_beads', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 놓인 결계: 연꽃 무늬와 염주. 첫 몇 초는 밝고, 그 뒤에는 조용히 남는다
  if (!ssLive(p.ss)) return; var G = K.G, B = K.B5; if (!G || !B) return; var t = V.calmN ? 3 : p.t, big = p.ss.big, R = big ? 54 : 44, end = u01((p.dur - p.t) * 2), fl = 1 - u01((t - 0.6) / 2.6), k = V.calmN ? 1 : G.back(u01(t / 0.3)), i, l, tn = V.calmN ? 0 : p.t * 0.22, j = V.calmN ? 0 : sin(PI * u01(t / 0.3)) * 9; y += 5; g.globalAlpha *= end; G.glow(g, x, y, R * 1.35, ssGold, 0.18 + 0.4 * fl, 0.5); if (fl > 0.02) { g.save(); g.translate(x, y); g.scale(1, 0.48); g.globalAlpha *= fl; g.lineJoin = 'round'; for (l = 0; l < 2; l++) { var n = l ? 8 : 12, r = R * (l ? 0.58 : 0.96) * k; for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU + (l ? -tn : tn)); g.beginPath(); g.moveTo(r * 0.12, 0); g.bezierCurveTo(r * 0.45, -r * (l ? 0.34 : 0.26), r * 0.85, -r * 0.2, r, 0); g.bezierCurveTo(r * 0.85, r * 0.2, r * 0.45, r * (l ? 0.34 : 0.26), r * 0.12, 0); g.fillStyle = l ? 'rgba(255,220,130,0.5)' : 'rgba(255,170,50,0.34)'; g.fill(); g.strokeStyle = l ? ssLight : ssGold; g.lineWidth = 1.6; g.stroke(); g.restore(); } } g.restore(); } else G.ring(g, x, y, R * 0.8, ssGold, 0.35, { w: 1.4 }); g.save(); g.translate(x, y - j); g.globalAlpha *= 0.55 + 0.45 * fl; for (i = 0; i < 2; i++) { if (big) ssStrand(g, R * 0.68, 0.49, -tn * 1.4, 13, 6 + 4 * fl, i); ssStrand(g, R, 0.49, tn, 16, 7.4 + 6 * fl, i); } g.restore();
} });
kind('ss_dome', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발동: 큰 종 같은 금빛 막이 위에서 덮이고, 물결과 빛살이 퍼진다. 그 뒤 연꽃잎이 내린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, big = p.big, R = big ? 60 : 50, k = V.calmN ? 1 : G.back(u01(t / 0.22)), a = 1 - u01((t - 0.7) / 0.7), i, q, Y = y + 6; if (a > 0) { g.save(); g.globalAlpha *= a; var H = R * 1.5 * k; function bell() { g.beginPath(); g.moveTo(x - R, Y); g.bezierCurveTo(x - R * 0.96, Y - H * 0.75, x - R * 0.5, Y - H, x, Y - H); g.bezierCurveTo(x + R * 0.5, Y - H, x + R * 0.96, Y - H * 0.75, x + R, Y); g.ellipse(x, Y, R, R * 0.48, 0, 0, PI); g.closePath(); } g.save(); g.globalCompositeOperation = 'lighter'; bell(); g.fillStyle = 'rgba(255,190,70,0.2)'; g.fill(); g.clip(); G.glow(g, x, Y - H * 0.45, R * 1.1, ssGold, 0.5); for (i = 0; i < 3; i++) { var v2 = [0.2, 0.47, 0.74][i], w2 = R * Math.sqrt(1 - Math.pow(v2, 2.2)), pn = 7 - i * 2, pw = w2 * 2 / pn, ph = H * 0.27; for (var j = 0; j < pn; j++) { var px = x - w2 + pw * (j + 0.5), sq = Math.sqrt(Math.max(0, 1 - Math.pow((px - x) / w2, 2))), py = Y - H * v2 + 9 * sq; g.beginPath(); g.moveTo(px, py); g.bezierCurveTo(px - pw * 0.62, py - ph * 0.3, px - pw * 0.42, py - ph * 0.72, px + (x - px) * 0.1, py - ph); g.bezierCurveTo(px + pw * 0.42, py - ph * 0.72, px + pw * 0.62, py - ph * 0.3, px, py); g.globalAlpha = a * 0.2; g.fillStyle = ssGold; g.fill(); g.globalAlpha = a * 0.6; g.strokeStyle = ssGold; g.lineWidth = 1.3; g.stroke(); } } g.restore(); bell(); g.strokeStyle = '#8a5210'; g.lineWidth = 4.4; g.stroke(); g.strokeStyle = ssGold; g.lineWidth = 2.6; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.9; g.stroke(); ssBead(g, x, Y - H - 3, 15); G.flare(g, x, Y - H - 3, 34 * (1 - u01(t / 0.7)), ssLight, 1, 0.3); g.restore(); } if (!V.calmN) { for (i = 0; i < 3; i++) { q = u01((t - i * 0.1) / 0.75); if (q > 0 && q < 1) G.ring(g, x, Y, 14 + 130 * out(q), i === 1 ? '#ffffff' : ssGold, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } var S2 = B.scr(V), al = u01((p.dur - t) / 1) * u01(t * 1.5); for (i = 0; i < (V.lite ? 6 : 15); i++) { q = (t * (0.18 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1; g.save(); g.globalAlpha *= al * Math.min(1, q * 7, (1 - q) * 5); g.translate(S2.x0 + S2.w * hs(i, 7) + 13 * sin(t * 1.6 + i), S2.y0 + (y + 40 - S2.y0) * q); g.rotate(1.3 * sin(t * 1.6 + i) + i); g.scale(1, 0.4 + 0.6 * Math.abs(cos(t * 2.4 + i))); g.fillStyle = '#a85a18'; g.beginPath(); g.ellipse(0, 0, 6.6, 3.6, 0, 0, TAU); g.fill(); g.fillStyle = i % 2 ? '#ffe0a0' : '#ffb8a0'; g.beginPath(); g.ellipse(0.4, -0.3, 5.4, 2.6, 0, 0, TAU); g.fill(); g.restore(); } }
} });
kind('ss_swords', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 오천 승병: 둘레에 승병의 그림자가 땅에서 일어나 칼을 세운다
  var a = p.ss, ready = a.lock == null, w = ready && DS.ultMotion.visibleCaster(V, a), G = K.G; if ((ready ? !w : !ssLive(a)) || !G) return; var t = V.calmN ? 1 : p.t, lk = ready ? 0 : V.gclk - a.lock, lift = V.calmN ? 0 : sin(PI * u01(lk / 0.5)), N = DS.ultMotion.compact(V) ? 6 : 12, X = (w ? w.x : a.x) * 16 + 8, Y = (w ? w.y : a.y) * 16 + 12, i, D = [], end = u01((p.dur - p.t) * 1.2); for (i = 0; i < N; i++) { var an = (i + 0.5) / N * TAU; D.push([Y + sin(an) * 40, X + cos(an) * 82, i, cos(an) < 0 ? 1 : -1]); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (d) { var k = V.calmN ? 1 : G.back(u01((t - 0.03 * d[2]) / 0.25)); if (k <= 0) return; G.soft(g, d[1], d[0] + 1, 17, ssInk, 0.6 * end, 0.4); G.glow(g, d[1], d[0] - 16, 25, ssGold, (0.2 + 0.4 * lift) * end); g.save(); g.translate(d[1], d[0]); ssMonk(g, k * 1.02, d[3], 0.92 * end, lift); g.restore(); if (lift > 0.2) G.flare(g, d[1] + d[3] * 9, d[0] - 46, 20 * lift, '#ffffff', 1, 0.3); });
} });
// 각자 받은 되치기가 남은 동안만 발치에 알을 단다. 실제로 맞받은 쪽으로 칼날을 젖힌다.
function ssGuard(g, a, w, V, front) {
  if (!front || a.cut) return;
  var q = w.attire.riposte, t = q && (V.gclk - q.at) / 0.28;
  g.globalAlpha *= u01(w.attire.buff.t * 3);
  for (var i = -1; i <= 1; i += 2) ssBead(g, i * 6 + 0.5, -1.5, 5);
  if (!q || t >= 1 || V.calmN) return;
  g.translate(q.dx * 16 * (w.u.face < 0 ? -1 : 1), q.dy * 16 - 9);
  g.globalAlpha *= 1 - t * t; g.rotate(2.4 * out(t) - 0.94);
  g.save(); g.translate(0.2, 9.8); g.scale(0.9, 0.9); ssSword(g); g.restore();
  if (a.big) { g.rotate(-1.48); g.save(); g.translate(0.2, 9.8); g.scale(0.9, 0.9); ssSword(g); g.restore(); }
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
  return { motion: big ? '두 겹 염주 결계와 승병을 세우기' : '염주를 던져 결계 치기',
    cast: function (c) {
      open(c, '#d8b87a', 1.2, 'chant');
      var a = DS.ultMotion.bindCast(c, 'ss', ssRead, { big: big, span: c.S.beats[0], gifts: [] });
      if (big) c.swords = c.fx('ss_swords', { x: c.ux, y: c.uy, ss: a, dur: a.span + 5 });
      c.toss = c.fx('ss_throw', { x: c.ux, y: c.uy, ss: a, dur: a.span + 0.12 }); K.G.buzz(c, 14);
    },
    beat: function (c) {
      var a = c.ss; a.x = c.ux; a.y = c.uy; a.lock = c.V.gclk;
      c.fx('ss_beads', { x: a.x, y: a.y, ss: a, dur: c.S.eff[2].dur }); c.dome = c.fx('ss_dome', { x: a.x, y: a.y, big: big, dur: 4.3 });
      c.sfx('shieldUp').boom('cle_bell').light(a.x, a.y, 50, ssGold, 0.3, 0.6).flash(ssLight, 0.06).wash(ssGold, 0.06, 0.8).shake(big ? 0.34 : 0.26).stop(0.05); K.G.buzz(c, [40, 30, 110]);
    },
    cancel: function (c) {
      DS.ultMotion.cancelCast(c);
      if (c.swords) c.swords.t = c.swords.dur;
      if (c.toss) c.toss.t = c.toss.dur;
    } };
});

// ── 허준 (이어받은 바퀴에 새로 그림): 등 뒤에서 집채만 한 약탕관이 숯불 화로 위에 쿵 올라앉아 부글부글 끓는다 (각성은 그 위로 커다란 의서가 펼쳐지고 스물다섯 권이 떠서 돈다) → 뚜껑이 팡 튀어 오르고 쑥빛 김이 학의 날개처럼 퍼져 아군마다 감싼다, 머리 위에는 약초가 핀다
//    → 김이 오래 피어오르고 약초 잎이 둥실 내린다 ──
var hjInk = '#211627', hjGold = '#ffc551', hjMint = '#baff9b', hjG = ['#1c6a44', '#5ad07a', '#f4ffd8'];
function hjSteam(g, x, y, H, w, t, seed, a) {      // 쑥빛 김 한 줄기: 굽이쳐 오르며 넓어지고 끝이 말린다
  K.B5.rib(g, K.B5.tr(function (u) { return [x + sin(u * 5.4 - t * 3 + seed) * (5 + 15 * u) + (u > 0.7 ? 20 * (u - 0.7) * (seed % 2 ? 1 : -1) : 0), y - H * u]; }, 0, 1, 18), function (z) { return w * (0.4 + z) * sin(PI * (0.08 + 0.9 * z)); }, hjG, a, 1); }
function hjLeaf(g, x, y, k, r, a, c) { if (a <= 0 || k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.globalAlpha *= a; g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-1, -6, 8, 0); g.quadraticCurveTo(-1, 6, -7, 0); g.closePath(); g.strokeStyle = '#0d4936'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke(); g.fillStyle = c || '#5ad86a'; g.fill(); g.fillStyle = hjMint; g.beginPath(); g.moveTo(-6, -0.4); g.quadraticCurveTo(-1, -5, 7, -0.4); g.lineTo(-6, -0.4); g.fill(); g.strokeStyle = '#1c7a4a'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-6, 0); g.lineTo(6, 0); g.stroke(); g.restore(); }
function hjPot(g, lift, time, hot) {      // 약탕관 (밑이 (0,0)): 숯불이 이글거리는 질화로, 배가 부른 옹기, 부리와 긴 자루, 종이 덮개를 묶은 끈, 들썩이는 뚜껑
  var i, B = K.B5; g.lineJoin = 'round'; g.lineCap = 'round'; function pg(v, c, w) { g.beginPath(); for (var k = 0; k < v.length; k += 2) g.lineTo(v[k], v[k + 1]); g.closePath(); if (w) { g.strokeStyle = hjInk; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); } pg([-34, -20, 34, -20, 27, 0, -27, 0], '#4a5068', 3.4); pg([-34, -20, -22, -20, -18, 0, -27, 0], '#8a92ac'); pg([-36, -24, 36, -24, 35, -18, -35, -18], '#6a7290', 3); pg([-36, -24, 0, -24, 0, -21, -35.4, -21], '#b0b8d0'); g.fillStyle = hjInk; g.beginPath(); g.ellipse(2, -8, 11, 6, 0, 0, TAU); g.fill(); g.fillStyle = '#ff5a1a'; g.beginPath(); g.ellipse(2, -7.4, 8.6, 4.2, 0, 0, TAU); g.fill(); K.G.glow(g, 2, -8, 19, '#ff7a1a', 0.9); for (i = -4; i <= 4; i++) { g.fillStyle = i % 2 ? '#ff7a24' : '#e03a14'; g.beginPath(); g.ellipse(i * 6.6, -26, 4.4, 3, i, 0, TAU); g.fill(); } for (i = -2; i <= 2; i++) B.fire(g, i * 12, -23, 14, 17 + 8 * hot, time + i * 0.3, i + 5, 0.9, null, 3);
  B.rib(g, [[-22, -50], [-40, -54], [-54, -52]], function (z) { return 4.6 - 0.8 * z; }, [hjInk, '#a84a28', '#f0905a'], 1); B.rib(g, [[22, -46], [33, -52], [38, -64]], function (z) { return 6.4 - 2.6 * z; }, [hjInk, '#c05a2c', '#ffa868'], 1); function body(m) { g.beginPath(); g.ellipse(0, -47, 30 + m, 22 + m, 0, 0, TAU); g.fill(); } g.fillStyle = hjInk; body(1.9); g.fillStyle = '#8a3420'; body(0); g.fillStyle = '#c8602c'; g.beginPath(); g.ellipse(-3, -50, 25, 17, 0, 0, TAU); g.fill(); g.fillStyle = '#f08c44'; g.beginPath(); g.ellipse(-9, -55, 15, 8.4, -0.3, 0, TAU); g.fill(); g.fillStyle = '#fff0c4'; g.beginPath(); g.ellipse(-15, -58, 5.4, 2.4, -0.5, 0, TAU); g.fill(); for (i = -1; i <= 1; i++) { hjLeaf(g, i * 11 + 1, -42 + Math.abs(i) * 2, 1, i * 0.7 - PI / 2, 1, '#2c8a5a'); } g.fillStyle = hjInk; g.fillRect(-19, -71, 38, 6.4); g.fillStyle = '#e8a050'; g.fillRect(-17.6, -69.8, 35.2, 4); g.fillStyle = hjMint; g.fillRect(-17.6, -66.8, 35.2, 1.4); K.G.glow(g, 0, -71, 24, hjMint, 0.5 + 0.5 * hot); g.save(); g.translate(0, -72 - lift); g.rotate(0.05 * sin(time * 24) * (1 + lift * 0.1)); g.fillStyle = hjInk; g.beginPath(); g.ellipse(0, 0, 21, 6, 0, 0, TAU); g.ellipse(0, -7, 5.4, 4.6, 0, 0, TAU); g.fill(); g.fillStyle = '#c0582a'; g.beginPath(); g.ellipse(0, -0.6, 19, 4.4, 0, 0, TAU); g.fill(); g.fillStyle = '#ffa860'; g.beginPath(); g.ellipse(-4, -1.8, 11, 1.8, 0, 0, TAU); g.fill(); g.fillStyle = hjGold; g.beginPath(); g.ellipse(0, -7, 3.9, 3.2, 0, 0, TAU); g.fill(); g.restore(); }
kind('hj_steam', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 전장에 남은 약탕관의 맥박: 둘레로 퍼지는 쑥빛 물결과 김
  var w = V.vu && V.vu[p.uid], R = (p.r + 0.4) * 16 * out(f), G = K.G, B = K.B5, i; if (w && (w.gone || w.u && w.u.dead) || !G || !B) return; y += 5; g.globalAlpha *= 1 - f; G.ring(g, x, y, R, hjMint, 0.9, { w: 3.4 }); G.ring(g, x, y, R * 0.8, '#fffbbc', 0.6, { w: 1.2 }); G.glow(g, x, y, R * 0.8, hjMint, 0.3, 0.45); if (V.calmN) return; for (i = 0; i < (V.lite ? 2 : 3); i++) hjSteam(g, x + (i - 1) * 6, y - 18, 44 * out(u01(f * 1.6)), 3.4, time, i, 0.8); for (i = 0; i < 6; i++) { var an = i * 1.05 + 0.3; hjLeaf(g, x + cos(an) * R * 0.85, y + sin(an) * R * 0.4 - 10 * sin(f * PI), 0.6, an + f * 3, 1); }
} });
kind('hj_leaf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군마다: 쑥빛 김 두 가닥이 감아 오르고 머리 위에 약초 한 포기가 핀다
  var w = V.vu && V.vu[p.tid], G = K.G, B = K.B5, i, t = p.t; if (w && (w.gone || w.u && w.u.dead) || !G || !B) return; var X = w ? w.x * 16 + 8 : x, Y = (w ? w.y * 16 : y - 8) + 12, a = 1 - u01((t - p.dur + 0.35) / 0.35), hd = V.calmN ? 1 : out(u01((t - 0.02 * p.sd) / 0.35)), tl = V.calmN ? 0 : u01((t - 0.45) / 0.5); G.glow(g, X, Y - 4, 25, hjMint, 0.45 * a); for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { var an = u * 6.4 + i * PI - t * 2; return [X + cos(an) * (15 - 6 * u), Y - 40 * u + sin(an) * 4.6]; }, tl, Math.max(tl + 0.03, hd), 18), function (z) { return 2.3 * B.drop(z); }, hjG, 0.85 * a, 1); var k = V.calmN ? 1 : G.back(u01((t - 0.15) / 0.25)), hy = Y - 42; if (k > 0) { g.save(); g.globalAlpha *= a; g.translate(X, hy); g.scale(k, k); G.glow(g, 0, -4, 19, '#fffbbc', 0.6); B.rib(g, [[0, 8], [0, -6]], function () { return 1.1; }, ['#0d4936', '#3aa858', null], 1); for (i = -1; i <= 1; i += 2) { hjLeaf(g, i * 7, 1, 0.95, i > 0 ? -0.5 : PI + 0.5, 1); hjLeaf(g, i * 5.4, -6, 0.7, i > 0 ? -0.9 : PI + 0.9, 1); } for (i = 0; i < 5; i++) { g.fillStyle = '#a8401c'; g.beginPath(); g.arc(cos(i * 1.26) * 3.2, -10 + sin(i * 1.26) * 3, 2.5, 0, TAU); g.fill(); g.fillStyle = p.big ? hjGold : '#ff8a6a'; g.beginPath(); g.arc(cos(i * 1.26) * 3.2, -10.3 + sin(i * 1.26) * 3, 1.8, 0, TAU); g.fill(); } g.restore(); }
} });
kind('hj_brew', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 약탕관 (사람들 뒤): 떨어져 앉고, 끓고, 박자에 뚜껑이 튀며 김이 터져 나온다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, dn = V.calmN ? 1 : u01(t / 0.16), sq = V.calmN || t < 0.16 ? 1 : 1 - 0.16 * Math.exp(-(t - 0.16) * 9) * cos((t - 0.16) * 24), a = u01((p.dur - t) / 0.9), b = p.fire == null ? -1 : t - p.fire, hot = b < 0 ? u01(t / p.w) : 1 - u01((b - 0.6) / 2), lift = V.calmN ? 0 : b < 0 ? Math.abs(sin(t * 21)) * 4 * hot : 40 * Math.max(0, sin(u01(b / 0.5) * PI)) + Math.abs(sin(t * 15)) * 2 * hot, i, q, z = p.big ? 1 : 1.12, Y = y + 4, tm = V.calmN ? 0 : time; g.globalAlpha *= a * Math.min(1, t * 14); G.soft(g, x, Y + 5, 62, '#0c1410', 0.65, 0.5); G.glow(g, x, Y + 5, 72, hjMint, 0.15 + 0.3 * hot, 0.5); for (i = 0; i < 3; i++) hjSteam(g, x + (i - 1) * 11, Y - 72 * z, 42 + 30 * hot, 4.4, tm, i, 0.55 + 0.3 * hot); if (b >= 0 && !V.calmN) { var s, e = out(u01(b / 0.5)), fa = 1 - u01((b - 1.2) / 1.2); for (s = -1; s <= 1; s += 2) for (i = 0; i < 5; i++) B.rib(g, B.tr(function (u) { var L = (62 + 15 * (4 - i)) * e; return [x + s * L * u * (1 - 0.1 * i), Y - 74 * z - (54 - 16 * i) * sin(u * 2.2) * e + 5 * sin(u * 7 - tm * 5 + i) * u]; }, 0, 1, 16), function (v) { return 7.4 * sin(PI * (0.1 + 0.86 * v)); }, hjG, 0.5 * fa, 1); for (i = 0; i < 3; i++) { q = u01((b - i * 0.1) / 0.8); if (q > 0 && q < 1) G.ring(g, x, Y + 5, 16 + 130 * out(q), i === 1 ? '#ffffff' : hjMint, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } } g.save(); g.translate(x, Y - 190 * (1 - dn * dn)); g.scale(z * (2 - sq), z * sq); hjPot(g, lift, tm, Math.max(0, hot)); g.restore(); if (t > 0.14 && t < 0.7 && !V.calmN) for (i = 0; i < 8; i++) { var an = i / 8 * TAU; q = (t - 0.14) / 0.56; G.puff(g, x + cos(an) * (30 + 34 * out(q)), Y + 4 + sin(an) * (12 + 14 * out(q)), q, i + 3, '#d8dcc8', 0.6, { n: 2, r: 10, s: 9, rise: 7, flat: 1 }); }
} });
kind('hj_books', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 약탕관 위로 펼쳐진 큰 의서와, 둘레를 떠서 도는 스물다섯 권
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 0.8), tm = V.calmN ? 0 : t, i, D = [], n = V.lite ? 13 : 25, CV = ['#da4e3f', '#267771', '#265696', '#b93a42', '#377988'], cy = y - 96; g.globalAlpha *= a; for (i = 0; i < n; i++) { var k = V.calmN ? 1 : G.back(u01((t - 0.012 * i) / 0.25)), an = i / n * TAU + tm * 0.9, r = (i % 2 ? 84 : 70) * k; D.push([sin(an), x + cos(an) * r, cy + 30 + sin(an) * 19 + 9 * (i % 2), i, k]); } function bk(d) { if (d[4] <= 0) return; g.save(); g.translate(d[1], d[2]); g.scale(d[4] * (0.9 + 0.2 * d[0]), d[4] * (0.9 + 0.2 * d[0])); g.rotate(0.16 * sin(tm * 2 + d[3])); g.fillStyle = hjInk; g.fillRect(-7.4, -9.4, 14.8, 18.8); g.fillStyle = CV[d[3] % 5]; g.fillRect(-6.2, -8.2, 12.4, 16.4); g.fillStyle = '#fff0c4'; g.fillRect(-3.6, -6.2, 3.6, 9); g.fillStyle = hjGold; for (var j = 0; j < 4; j++) g.fillRect(4, -7 + j * 4.2, 2.2, 1); g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(-6.2, -8.2, 2, 16.4); g.restore(); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (d) { if (d[0] < 0) bk(d); }); var op = V.calmN ? 1 : G.back(u01((t - 0.15) / 0.3)), s; if (op > 0) { G.glow(g, x, cy, 74 * op, '#fff0b0', 0.55); g.save(); g.translate(x, cy + 3 * sin(tm * 2)); g.lineJoin = 'round'; for (s = -1; s <= 1; s += 2) { var w = 47 * op * s; function pg(m, c, st) { g.beginPath(); g.moveTo(0, -25 - m); g.quadraticCurveTo(w * 0.5, -37 - m, w + s * m, -28 - m); g.lineTo(w + s * m, 20 + m); g.quadraticCurveTo(w * 0.5, 11 + m, 0, 24 + m); g.closePath(); if (st) { g.strokeStyle = hjInk; g.lineWidth = 3; g.stroke(); } g.fillStyle = c; g.fill(); } pg(3, '#2c6484', 1); pg(0, '#fff6d4'); g.fillStyle = 'rgba(190,130,60,0.28)'; g.beginPath(); g.moveTo(0, -25); g.quadraticCurveTo(w * 0.12, -29, w * 0.2, -30); g.lineTo(w * 0.2, 17); g.lineTo(0, 24); g.fill(); if (s < 0) { B.rib(g, [[w * 0.5, 9], [w * 0.52, -22]], function () { return 1; }, ['#5a3a20', '#3a8a4c', null], 1); for (i = 0; i < 5; i++) hjLeaf(g, w * 0.5 + (i % 2 ? 7 : -7), 3 - i * 6, 0.8, i % 2 ? -0.5 : PI + 0.5, op); g.fillStyle = '#e0503a'; g.beginPath(); g.arc(w * 0.52, -24, 3, 0, TAU); g.fill(); } else { g.strokeStyle = '#8a5a3c'; g.lineWidth = 1.6; g.lineCap = 'round'; for (i = 0; i < 5; i++) { g.beginPath(); for (var j = 0; j < 7; j++) g.lineTo(w * (0.28 + i * 0.13), -22 + j * (i % 2 ? 4.4 : 5.4) + (j % 2)); g.stroke(); } } } if (!V.calmN) for (i = 0; i < 2; i++) { var c2 = (t * 1.6 + i * 0.5) % 1, cc = cos(c2 * PI), lf = 15 * sin(c2 * PI); g.beginPath(); g.moveTo(0, -25); g.quadraticCurveTo(22 * cc, -36 - lf, 45 * cc, -28 - lf); g.lineTo(45 * cc, 18 - lf); g.quadraticCurveTo(22 * cc, 11 - lf, 0, 24); g.closePath(); g.fillStyle = '#fffbe8'; g.fill(); g.strokeStyle = '#bf7d45'; g.lineWidth = 1.1; g.stroke(); } g.restore(); } D.forEach(function (d) { if (d[0] >= 0) bk(d); });
} });
both('heojun', function (big) { var Z = last('heojun', big);
  return { motion: big ? '책 더미 곁에서 약을 다섯 번 달이기' : '약탕관을 걸어 약 달이기',
    cast: function (c) { open(c, '#8ad08a', big ? 1.8 : 1.5, 'heal'); if (big) c.books = c.fx('hj_books', { x: c.ux, y: c.uy, dur: Z + 2.9 }); c.brew = c.fx('hj_brew', { x: c.ux, y: c.uy, w: Z, big: big, dur: Z + 3.2 }); c.at(0.16, function (c2) { c2.boom('slam').shake(0.24); }); K.G.buzz(c, [14, 90, 40]); },
    cancel: function (c) { if (c.brew) c.brew.t = c.brew.dur; if (c.books) c.books.t = c.books.dur; },
    beat: function (c) { if (c.brew) c.brew.fire = c.brew.t; if (c.books) c.books.fire = c.books.t; c.fx('a5hj_herb', { x: c.ux, y: c.uy, dur: 4.5 });
      c.sfx('heal').boom('cle_bell').light(c.ux, c.uy, 50, hjMint, 0.3, 0.7).flash('#f3ffcf', 0.06).wash(hjMint, 0.06, 0.9).shake(0.2); K.G.buzz(c, [40, 30, 90]); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('hj_leaf', { x: q[0], y: q[1], tid: id, sd: j, big: big, dur: 1.6 }); }); } };
});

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
      open(c,sjGold,Bt[Bt.length-1]+2.4,'chant'); book.cast=c.v&&c.v.cast;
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
      if(last2)book.pieces.push(c.fx('sj_line',{x:c.cx,y:c.cy,book:book,ids:ids,dur:2.2}));
      ids.forEach(function(id,j){
        var q=c.pos(id);if(!q)return;
        var old=book.marks[id];if(old)old.t=old.dur;
        var p=c.fx('sj_glyph',{x:q[0],y:q[1],tid:id,a:{book:book},sd:j%17,dur:last2?2.8:Bt[1]-Bt[0]+0.05});
        if(p){book.marks[id]=p;book.pieces.push(p);}
      });
    }};
});

// ── 곽재우 (이어받은 바퀴에 새로 그림): 붉은 옷의 장군이 백마를 몰아 줄을 번개처럼 가르고, 집채만 한 붉은 도포 자락이 불길처럼 뒤따른다 (각성은 붉은 잔상 넷이 엇갈려 세 번) → 끝에서 한 사람으로 겹치며 하늘까지 닿는 붉은 초승달로 벤다
//    → 지나간 칸마다 붉은 비단이 서서 펄럭이고, 잘린 비단 조각이 오래 흩날린다 ──
var gjInk = '#500e30', gjRed = '#ed1638', gjFire = '#ff6040', gjGold = '#ffc051', gjIvory = '#fff9d6';
var GJH = { c: ['#2a1a2c', '#d8d4e4', '#ffffff'], far: '#8a86a4', b: '#e8e4f0', d: '#a8a4c0', h: '#ffffff', f: ['#500e30', '#ed1638', '#ff9a68'], e: '#3a1020', r: '#ffc44d', solid: 1 };
// 줄을 따라 달리는 길. step 1 은 되짚어 온다
function gjAt(p, u, j) { var q = p.step === 1 ? 1 - u : u, n = p.big ? (j - 1.5) * 17 * sin(q * PI * (p.step === 2 ? 0.5 : 1) + (p.step === 2 ? PI / 2 : 0)) : 0, c = cos(p.an), s = sin(p.an), d = -14 + (p.len + 30) * q; return [c * d - s * n, s * d + c * n]; }
kind('gj_silk', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤따르는 붉은 도포 자락: 길 전체를 덮는 비단 (달리는 사람은 gj_ride 가 그린다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t - p.at, n = p.big ? 4 : 1, hd = p.fin || V.calmN ? 1 : Math.pow(u01(t / p.span), p.step ? 0.8 : 1.7), a = p.fin ? 1 - u01((t - 0.1) / 0.5) : 1, j, i; if (a <= 0) return; g.translate(x, y + 9); for (j = 0; j < n; j++) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var v = Math.max(0, hd - (p.big ? 0.75 : 1.05) * (1 - u)), c = gjAt(p, v, j), w = (1 - u) * (9 + 7 * i) * sin(u * 8 - time * 15 + i * 2 + j) * (V.calmN ? 0 : 1); return [c[0] + w * 0.5 * Math.abs(sin(p.an)), c[1] + w * (0.3 + 0.7 * Math.abs(cos(p.an))) - 6 + i * 5]; }, 0, 1, 24), function (z) { return ((p.big ? 9 : 14) - 3 * i) * Math.pow(z, 0.5) * (1 - 0.4 * z); }, [gjInk, [gjRed, '#b80c34', gjFire][i], i === 1 ? gjGold : '#ff9a88'], a * 0.96);
} });
kind('gj_ride', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 달리는 장군: 백마와 붉은 도포, 금빛 투구와 환도. p.silk 의 박자를 그대로 따른다
  var G = K.G, B = K.B5, q = p.silk; if (!G || !B || !q || V.calmN || !K.luSteed) return; var t = q.t - q.at, n = q.big ? 4 : 1, hd = q.fin ? 1 : Math.pow(u01(t / q.span), q.step ? 0.8 : 1.7), a = q.fin ? 1 - u01((t - 0.35) / 0.25) : Math.min(1, q.t * 10), j, dir = (cos(q.an) < -0.01 ? -1 : 1) * (q.step === 1 ? -1 : 1), ex = q.fin ? 9 * out(u01(t / 0.3)) : 0; if (a <= 0) return; for (j = 0; j < n; j++) { var c = gjAt(q, hd, j), ph = q.big && !q.fin; if (q.fin && j) break; if (q.fin) c = gjAt(q, hd, 1.5); g.save(); g.globalAlpha *= a * (ph && j ? 0.82 : 1); g.translate(x + c[0] + dir * (ex + (ph ? (j % 2 ? 17 : -13) - j * 3 : 0)), y + c[1] + 3 - 4 * Math.abs(sin(q.t * 19 + j))); g.rotate(dir * 0.35 * sin(q.an) * (q.step === 1 ? -1 : 1)); g.scale(dir * (q.big ? 0.82 : 1), q.big ? 0.82 : 1); G.glow(g, 0, -18, 46, gjRed, 0.5); K.luSteed(g, q.t * 32 + j, time, GJH); B.rib(g, B.tr(function (u) { return [-2 - 42 * u, -33 + 7 * u + 7 * sin(u * 5 - time * 17) * u]; }, 0, 1, 12), function (z) { return 5 + 8 * z; }, [gjInk, gjRed, '#ff8a78'], 1); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-6, -44); g.lineTo(7, -44); g.quadraticCurveTo(13, -30, 12, -16); g.lineTo(-9, -15); g.quadraticCurveTo(-11, -32, -6, -44); g.closePath(); g.strokeStyle = gjInk; g.lineWidth = 2.8; g.stroke(); g.fillStyle = gjRed; g.fill(); g.fillStyle = '#ff6a60'; g.beginPath(); g.moveTo(-4, -43); g.lineTo(1, -43); g.quadraticCurveTo(0, -30, -2, -17); g.lineTo(-8, -17); g.quadraticCurveTo(-9, -32, -4, -43); g.fill(); g.fillStyle = gjGold; g.fillRect(-9, -27, 20, 3); B.rib(g, [[6, -40], [16, -40], [23, -46]], function () { return 4.4; }, [gjInk, '#c80c30', '#ff7a70'], 1); g.fillStyle = gjInk; g.beginPath(); g.arc(1.6, -50, 7.2, 0, TAU); g.fill(); g.fillStyle = '#f0c8a0'; g.beginPath(); g.arc(3, -49, 5, 0, TAU); g.fill(); g.fillStyle = gjInk; g.beginPath(); g.moveTo(-8, -51); g.quadraticCurveTo(-7, -62, 2, -62); g.quadraticCurveTo(10, -61, 10, -52); g.lineTo(13, -50); g.lineTo(-10, -49); g.fill(); g.fillStyle = gjGold; g.beginPath(); g.moveTo(-6, -52); g.quadraticCurveTo(-5, -60, 2, -60.4); g.quadraticCurveTo(8, -60, 8.6, -52.6); g.fill(); B.rib(g, [[1, -61], [-1, -70], [-9, -74]], function (z) { return 3 * (1 - 0.6 * z); }, [gjInk, gjRed, '#ff9a80'], 1); B.rib(g, [[23, -46], [42, -56], [62, -72]], function (z) { return 2 * (1 - z * 0.7); }, [gjInk, '#b8cce8', '#ffffff'], 1); g.fillStyle = gjGold; g.beginPath(); g.arc(25, -47, 3.8, 0, TAU); g.fill(); G.flare(g, 60, -70, 15, '#ffffff', 1, time * 6); g.restore(); if (!V.lite) for (var i = 0; i < 4; i++) { var e = (q.t * 3 + i * 0.25) % 1, v = gjAt(q, Math.max(0, hd - 0.16 * e), j); G.soft(g, x + v[0] + (hs(i, j) - 0.5) * 12, y + v[1] + 12 - 8 * e, 5 + 9 * e, '#e0ccb8', 0.45 * (1 - e) * a, 0.7); } }
} });
// 길에 서는 붉은 잔상: 한 칸에 한 폭씩 비단이 서서 펄럭이다 타듯이 풀린다
kind('gj_ghost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B) return; var t = V.calmN ? 0.5 : p.t, k = V.calmN ? 1 : G.back(u01(t / 0.2)), a = u01((p.dur - p.t) / 0.8), i, H = (p.big ? 42 : 36) * k, tm = V.calmN ? 0 : time; y += 8; G.soft(g, x, y, 15, gjInk, 0.6 * a, 0.45); G.glow(g, x, y - 12, 24, gjRed, 0.4 * a); for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { return [x - p.s * (i * 4 + 21 * u * u) + 4.4 * sin(u * 6 - tm * 8 + p.sd * 1.3 + i) * u, y - H * u * (1 - 0.2 * i)]; }, 0, 1, 14), function (z) { return (7.6 - 2 * i) * Math.sqrt(sin(PI * (0.12 + 0.84 * z))); }, [gjInk, i ? gjFire : gjRed, i ? gjGold : '#ff9a88'], a * 0.92);
} });
// 옆으로 늘어진 매듭의 수는 실제로 남은 회피 횟수다. 빗나간 뒤에만 한 올이 풀린다.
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
kind('gj_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 벤 자리의 붉은 초승달. 마지막은 길 전체를 덮는 하늘만 한 초승달
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, q = u01(t / p.dur), i, a = 1 - q; if (!p.fin) { var s = p.s, an = -0.6 * s; y -= 3; if (V.calmN) { G.ring(g, x, y, 12, gjRed, a, { w: 2, sq: 1 }); return; } B.rib(g, B.tr(function (u) { var b = an + s * 3.6 * (u - 0.5), r = 24 + 8 * out(q); return [x + cos(b) * r - 9 * cos(an), y + sin(b) * r * 0.8 - 6 * sin(an)]; }, q * 0.7, Math.min(1, t / 0.05 + 0.1), 16), function (z) { return 7 * B.drop(z); }, ['#8a0a2c', gjRed, '#ffffff'], a, 1); G.flare(g, x, y, 25 * a, '#ffffff', 1, an); if (q > 0.12) for (i = 0; i < 3; i++) { var fa = an + i * 2.1, d1 = 14 + 26 * out(q); B.rib(g, B.tr(function (u) { return [x + cos(fa) * d1 + (u - 0.5) * 15, y + sin(fa) * d1 * 0.75 + 12 * q * q + 2.4 * sin(u * 6 + q * 9 + i)]; }, 0, 1, 6), function (z) { return 1.9 * sin(PI * z); }, [gjInk, i % 2 ? gjFire : gjRed, null], a); } return; }
  var c = cos(p.an), sn = sin(p.an), fl = c < -0.01 ? -1 : 1, R = p.w * 1.35 + 24; g.save(); g.translate(x, y); g.rotate(Math.abs(c) < 0.5 ? p.an : 0); g.scale(Math.abs(c) < 0.5 ? 1 : fl, 1); if (!V.calmN) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var b = PI * 1.12 + PI * 0.98 * u, r = 1 - 0.13 * i; return [cos(b) * R * r, 15 + sin(b) * R * 0.95 * r]; }, u01((t - 0.12 - 0.03 * i) / 0.3), Math.min(1, (t - 0.02 * i) / 0.09 + 0.04), 30), function (z) { return [22, 11, 5][i] * B.drop(z); }, [['#8a0a2c', gjRed, '#ffffff'], ['#a86a10', gjGold, '#ffffff'], ['#8a0a2c', gjFire, '#ffffff']][i], 1 - u01((t - 0.15) / 0.3), 1); B.rib(g, [[-R, 9], [0, 7], [R, 9]], function (z) { return 7 * sin(PI * z) * (1 - q); }, [gjInk, gjRed, '#ffffff'], 1 - q, 1); g.restore();
} });
both('gwakjaeu', function (big) { var beats = S('gwakjaeu', big).beats, L = last('gwakjaeu', big);
  return { motion: big ? '붉은 잔상 넷과 엇갈려 달리기' : '붉은 옷으로 줄을 가르며 달리기',
    cast: function (c) {
      open(c, '#e0283a', L + 1, 'swoosh');
      c.readBeat = gjRead;
      var end = c.tiles[c.tiles.length - 1], n = end ? Math.hypot(end[0] - c.ux, end[1] - c.uy) : c.dist;
      var a = c.gj = { cast: c.v && c.v.cast, pieces: [], len: Math.max(1, n) * 16, an: c.ang };
      a.silk = c.fx('gj_silk', { x: c.ux, y: c.uy, len: a.len, an: a.an, big: big, step: 0, at: 0, span: beats[0], dur: L + 0.7 });
      a.pieces.push(a.silk); if (a.silk) a.pieces.push(c.fx('gj_ride', { x: c.ux, y: c.uy, silk: a.silk, dur: L + 0.7 })); K.G.buzz(c, [12, 30, 12, 30, 12]);
    },
    cancel: function (c) {
      if (!c.gj) return;
      DS.ultMotion.cancelPose(c, c.gj);
      c.gj.pieces.forEach(function (p) { if (p) p.t = p.dur; });
    },
    beat: function (c, i, fin) {
      var a = c.gj, p = a.silk, s = c.dx < -0.01 ? -1 : 1;
      if (p) { p.step = fin ? i : i + 1; p.at = p.t; p.fin = fin; if (!fin) p.span = beats[i + 1] - beats[i]; }
      c.sfx('slash').shake(fin ? (big ? 0.46 : 0.4) : 0.24).stop(fin ? 0.07 : 0.03); K.G.buzz(c, fin ? [80, 40, 150] : 30);
      c.hits(function (tx, ty) {
        a.pieces.push(c.fx('gj_cut', { x: tx, y: ty, an: 0, w: 10, s: i % 2 ? s : -s, dur: fin ? 0.4 : 0.32 }));
      }, 8);
      if (!fin) return;
      if (big) a.pieces.push(c.fx('gj_cut', { x: c.cx, y: c.cy, L: 1, an: a.an, w: Math.round(a.len / 2) + 8, fin: true, dur: 0.5 }));
      c.each(function (tx, ty, j) {
        a.pieces.push(c.fx('gj_ghost', { x: tx, y: ty, big: big, s: s, sd: j, d: j * 0.035, dur: 3.4 - j * 0.06 }));
      });
      c.boom('slam').flash(gjIvory, 0.07).wash(gjRed, 0.07, 0.7); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); c.fx('a5gj_rise', { x: c.cx, y: c.cy, an: a.an, len: a.len, dur: 4.3 });
    } };
});

// ── 사명대사 (이어받은 바퀴에 새로 그림): 등 뒤에 금빛 둥근 빛이 뜨고 두 손을 모은다 → 박자마다 사람만 한 금빛 주먹이 왼쪽, 오른쪽에서 번갈아 날아가 적마다 꽂힌다 (각성은 떠돌던 염주 알이 하나씩 주먹이 된다) → 마지막에는 하늘에서 집채만 한 금빛 손바닥이 내려와 땅을 누른다
//    → 손바닥 자국이 땅에 남아 식고, 금빛 가루가 오래 내린다 ──
var SM5 = { y: '#ffcc50', o: '#c87a1c', w: '#fff8dc', k: '#2a1608', b: '#7a4420' };
function symBead(g, x, y, r) { g.fillStyle = SM5.k; g.beginPath(); g.arc(x, y, r + 1.2, 0, TAU); g.fill(); g.fillStyle = SM5.b; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = '#c87a38'; g.beginPath(); g.arc(x - r * 0.2, y - r * 0.24, r * 0.6, 0, TAU); g.fill(); g.fillStyle = SM5.w; g.beginPath(); g.arc(x - r * 0.36, y - r * 0.42, r * 0.22, 0, TAU); g.fill(); }
function symHand(g, im, w, al) { if (!im) return; g.globalAlpha *= al; g.drawImage(im, -w / 2, -w * im.height / im.width / 2, w, w * im.height / im.width); }
kind('sm_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤의 둥근 빛과 땅의 둘레, 끝에는 눌린 손바닥 자국
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, i, q, n, fin = p.fat != null ? t - p.fat : -1, hot = fin > 0.5 ? 1 - u01((fin - 0.5) / 2.2) : 1, up = V.calmN ? 1 : G.back(u01(t / 0.25)), a = Math.min(1, t * 9) * u01((p.dur - t) / 0.9), Y = y + 6, hy = y - 22, al = fin < 0 ? 1 : 1 - u01((fin - 0.2) / 0.4); g.globalAlpha *= a; G.soft(g, x, Y, 52, SM5.k, 0.65, 0.5); G.glow(g, x, Y, 58, SM5.y, 0.4 * hot, 0.5); if (al > 0) { g.save(); g.globalAlpha *= al; G.glow(g, x, hy, 72 * up, SM5.y, 0.55); for (i = 0; i < 20; i++) { var an = i / 20 * TAU + tm * 0.35, l = (i % 2 ? 62 : 51) * up; B.rib(g, [[x + cos(an) * 35 * up, hy + sin(an) * 35 * up], [x + cos(an) * l, hy + sin(an) * l]], function (z) { return 3.6 * (1 - z) + 0.3; }, [SM5.o, SM5.y, SM5.w], 0.8, 1); } [[SM5.k, 7.4], [SM5.o, 5.4], [SM5.y, 3], [SM5.w, 1]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.arc(x, hy, 34 * up, 0, TAU); g.stroke(); }); g.restore(); }
  for (i = 0; i < p.at.length; i++) { q = (t - p.at[i]) / 0.5; if (q < 1 && i < p.n - 1) G.ring(g, x, Y, 12 + 62 * out(q), i % 2 ? '#ffffff' : SM5.y, (1 - q) * (1 - q), { w: 6 * (1 - q) + 0.7 }); } n = p.big ? 12 : 0; if (n && !V.calmN) for (i = Math.min(n, p.at.length * 2); i < n && fin < 0; i++) { var b = i / n * TAU + tm * 2; symBead(g, x + cos(b) * 42 * up, y - 6 + sin(b) * 21 * up, 5.4); } if (fin < 0) return; B.crk(g, x, Y, 84, 321, 0.9, hot, SM5.y, SM5.w, { n: 9, r0: V.calmN ? 1 : out(u01(fin / 0.13)) }); var im = B.pw('palm', '#ffc860', 0.5); g.save(); g.translate(x, Y); g.scale(1, 0.5); g.rotate(PI / 2 + 0.2); g.globalAlpha *= 0.5 * Math.max(0.25, hot); g.globalCompositeOperation = 'lighter'; symHand(g, im, 62, 1); g.restore();
} });
kind('sm_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 금빛 주먹: 번갈아 왼쪽과 오른쪽에서 굽어 날아가 적마다 꽂힌다 (한 조각이 모두)
  var G = K.G, B = K.B5, P = p.pts || [], j, i, t = p.t; if (!G || !B) return; var im = B.pw('fist', '#ffc860', 0.55); for (j = 0; j < P.length; j++) { var X = P[j][0], Y = P[j][1] - 3, sd = (p.i + j) % 2 ? 1 : -1, dx = X - p.sx, dy = Y - p.sy, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, x0 = X - ux * 62 - uy * 32 * sd, y0 = Y - uy * 62 + ux * 32 * sd - 18, hd = V.calmN ? 1 : u01((t + 0.05) / 0.09), fa = 1 - u01((t - 0.14) / 0.16); function at(u) { return [x0 + (X - x0) * u + (-uy) * 12 * sd * sin(u * PI), y0 + (Y - y0) * u + ux * 12 * sd * sin(u * PI)]; } if (fa > 0) { var c = at(hd), c0 = at(Math.max(0, hd - 0.1)), an = Math.atan2(Y - y0, X - x0), fl = cos(an) < 0 ? -1 : 1; if (!V.calmN) B.rib(g, B.tr(at, u01((t - 0.02) / 0.2) * 0.8, hd, 10), function (z) { return 12 * z * fa; }, [SM5.o, SM5.y, '#ffffff'], fa * 0.7, 1); g.save(); g.translate(c[0] - cos(an) * 10, c[1] - sin(an) * 10); g.scale(fl, 1); g.rotate(Math.atan2(sin(an), cos(an) * fl)); symHand(g, im, p.bead ? 47 : 53, fa); g.restore(); } var b = u01((t - 0.03) / 0.4); if (b > 0 && b < 1 && !V.calmN) { if (j < 3) B.blast(g, X, Y, 22, b, j * 3 + p.i, null, V.lite ? 4 : 6); G.flare(g, X, Y, 30 * (1 - b), '#ffffff', 1, j + p.i * 0.7); G.ring(g, X, Y + 9, 6 + 30 * out(b), SM5.y, 1 - b, { w: 4.4 * (1 - b) + 0.6 }); if (p.bead) for (i = 0; i < 2; i++) symBead(g, X + cos(i * 3 + j) * 34 * out(b), Y + sin(i * 3 + j) * 24 * out(b) + 22 * b * b - 9 * sin(b * PI), 4.6 * (1 - b * 0.5)); } }
} });
kind('sm_palm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 하늘에서 내려오는 큰 금빛 손바닥. 눌렀다가 빛으로 흩어지고 금가루가 내린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, im = B.pw('palm', '#ffc860', 0.55), fl = V.calmN ? 1 : u01((t + 0.05) / 0.1), a = 1 - u01((t - 0.5) / 0.35), W = p.big ? 104 : 86, S2 = B.scr(V); if (!V.calmN && t < 0.6) { var w = 1 - G.io(u01((t - 0.15) / 0.4)); B.rib(g, [[x, S2.y0 - 10], [x, y + 6]], function (z) { return (p.big ? 40 : 32) * w * (0.7 + 0.3 * z); }, [SM5.o, SM5.y, '#ffe9a8'], 0.5 * w, 1); } if (a > 0) { g.save(); g.translate(x, y - 10 - 170 * (1 - fl * fl) - 16 * (t > 0.06 ? 0 : 0)); g.scale(1 + 0.1 * u01((t - 0.5) / 0.35), (t > 0.04 && !V.calmN ? 0.66 + 0.1 * Math.exp(-t * 9) : 0.9)); g.rotate(PI); G.glow(g, 0, 0, W * 0.9, SM5.y, 0.6 * a); symHand(g, im, W, a); g.restore(); } if (t > 0.03 && !V.calmN) { B.blast(g, x, y + 2, p.big ? 56 : 46, u01((t - 0.03) / 0.55), 11, null, V.lite ? 7 : 13); for (i = 0; i < 3; i++) { q = u01((t - 0.03 - i * 0.08) / 0.65); if (q > 0 && q < 1) G.ring(g, x, y + 7, 16 + 118 * out(q), i === 1 ? '#ffffff' : SM5.y, (1 - q) * (1 - q), { w: 10 * (1 - q) + 0.7 }); } q = u01((t - 0.03) / 0.6); if (q < 1) for (i = 0; i < 12; i++) { var an = i * 0.52, d = (30 + 64 * hs(i, 3)) * out(q); B.rock(g, x + cos(an) * d, y + 4 + sin(an) * d * 0.5 - 70 * 4 * q * (1 - q) * hs(i, 5), 5.6 * (1 - 0.5 * q), i, q * 8, null); } var al = u01((p.dur - t) / 1) * u01(t * 2); for (i = 0; i < (V.lite ? 9 : 24); i++) { q = (t * (0.2 + 0.14 * hs(i, 7)) + hs(i, 9)) % 1; G.flare(g, S2.x0 + S2.w * hs(i, 11) + 9 * sin(t * 1.8 + i), S2.y0 + (y + 40 - S2.y0) * q, 5 + 5 * hs(i, 13), i % 3 ? SM5.y : SM5.w, al * Math.min(1, q * 7, (1 - q) * 5) * (0.6 + 0.4 * sin(t * 7 + i)), t + i); } }
} });
both('samyeong', function (big) { var Z = last('samyeong', big), N = S('samyeong', big).beats.length;
  return { motion: big ? '염주 알마다 주먹 몰아치기' : '맨주먹 세 번 몰아치고 막아서기',
    cast: function (c) { open(c, '#c8a060', Z + 0.6, 'qi'); c.smF = c.fx('sm_floor', { x: c.ux, y: c.uy, big: big, at: [], n: N, dur: Z + 3.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.smF) c.smF.t = c.smF.dur; },
    beat: function (c, i, last2) { var pts = []; c.hits(function (tx, ty) { if (pts.length < 6) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 6);
      if (c.smF) { c.smF.at.push(c.smF.t); if (last2) c.smF.fat = c.smF.t; }
      if (last2) c.fx('sm_palm', { x: c.ux, y: c.uy, big: big, dur: 4.2 }); else if (pts.length) c.fx('sm_fist', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, sx: c.ux * 16 + 8, sy: c.uy * 16 - 4, i: i, bead: big, dur: 0.44 });
      c.sfx(last2 ? 'slam' : 'punch').shake(last2 ? (big ? 0.5 : 0.42) : 0.22).stop(last2 ? 0.08 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 26);
      if (last2) { c.boom('quakeHit').boom('cle_bell').flash(SM5.w, 0.07).wash(SM5.y, 0.06, 0.7); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } } };
});

// ── 장금 (이어받은 바퀴에 새로 그림): 커다란 도마 위에서 식칼이 춤추고 썬 채소가 튀어 오른다 → 등 뒤에 집채만 한 수라상이 차려지고 박자마다 그릇이 통통 내려앉는다 (각성은 아홉 첩과 숯불 신선로) → 따끈한 김이 금빛 띠로 흘러가 아군마다 소반 한 상이 된다
//    → 김과 꽃잎이 오래 피어오른다. 따뜻하고 조용하게 남는다 ──
var jgFood = ['#f45428', '#9dda51', '#ffbe37', '#ef667c', '#83ce57', '#ff862c', '#ffec88', '#3db18a', '#db452b'], jgInk = '#351421', jgGold = '#ffdc7b';
function jgOval(g, x, y, w, h, col, edge, lw) { g.beginPath(); g.ellipse(x, y, w, h, 0, 0, TAU); if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.stroke(); } g.fillStyle = col; g.fill(); }
function jgBowl(g, x, y, k, i, kind2) {      // 그릇: 0 반찬 접시 · 1 밥 · 2 국 · 3 신선로
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = 'round'; function cup(w, h, c1, c2) { g.beginPath(); g.moveTo(-w, -h); g.quadraticCurveTo(-w * 0.9, h * 0.7, -w * 0.4, h); g.lineTo(w * 0.4, h); g.quadraticCurveTo(w * 0.9, h * 0.7, w, -h); g.closePath(); g.strokeStyle = jgInk; g.lineWidth = 2.2; g.stroke(); g.fillStyle = c1; g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(-w * 0.92, -h); g.quadraticCurveTo(-w * 0.84, h * 0.5, -w * 0.4, h * 0.86); g.lineTo(-w * 0.1, h * 0.86); g.lineTo(-w * 0.2, -h); g.fill(); } if (!kind2) { cup(8.6, 3.4, '#e8eef8', '#ffffff'); jgOval(g, 0, -3.6, 8.6, 3.2, '#ffffff', jgInk, 1.6); jgOval(g, 0, -4.2, 6.6, 2.5, jgFood[i % 9]); for (var j = 0; j < 4; j++) jgOval(g, -3.6 + j * 2.4, -5.4 + (j % 2) * 1.4, 1.7, 1.2, j % 2 ? '#fff0b0' : jgFood[(i + 3) % 9]); } else if (kind2 === 1) { cup(10, 5, '#2c9a94', '#8af0dc'); jgOval(g, 0, -5, 10, 3.4, '#1c6a6c', jgInk, 1.6); g.fillStyle = '#e8e0cc'; g.beginPath(); g.ellipse(0, -7.6, 8.4, 6.6, 0, PI, TAU); g.ellipse(0, -7.6, 8.4, 2.4, 0, 0, PI); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-1, -8.4, 7, 5.4, 0, PI, TAU); g.fill(); } else if (kind2 === 2) { cup(9.4, 4.6, '#b8742c', '#f0b060'); jgOval(g, 0, -4.6, 9.4, 3.2, '#e8a050', jgInk, 1.6); jgOval(g, 1, -4.8, 3.6, 1.3, '#fff0c0'); jgOval(g, -4, -4.8, 2, 1, '#6ab84a'); } else { K.B5.rib(g, [[0, -4], [0, -19]], function () { return 3.4; }, [jgInk, '#d8a030', '#fff0a0'], 1); cup(15, 7, '#c8902c', '#ffe08a'); jgOval(g, 0, -7, 15, 5, '#ffe9a0', jgInk, 2); jgOval(g, 0, -7, 12.4, 3.8, '#e87030'); for (j = 0; j < 9; j++) { var a = j / 9 * TAU; jgOval(g, cos(a) * 8.6, -7.4 + sin(a) * 2.6, 2.6, 1.5, jgFood[j]); } K.B5.rib(g, [[0, -6], [0, -20]], function (z) { return 3.6 - z; }, [jgInk, '#d8a030', '#fff0a0'], 1); } g.restore(); }
kind('jg_table', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 수라상 (사람들 뒤): 처음엔 도마와 식칼, 박자마다 그릇이 놓인다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, big = p.big, calm = V.calmN, tm = calm ? 0 : time, st = p.step, b = t - p.at, a = Math.min(1, t * 9) * u01((p.dur - t) / 0.9), W = big ? 76 : 66, H = W * 0.36, cy = y - 46, up = calm ? 1 : G.back(u01(t / 0.24)), i, k, q; g.globalAlpha *= a; G.soft(g, x, y + 9, 66, '#1c0c08', 0.5, 0.5); G.glow(g, x, y + 8, 76, '#ffb050', 0.35, 0.5); G.glow(g, x, cy, 92, '#ffd890', 0.35 + 0.15 * Math.max(0, st)); g.save(); g.translate(x, cy + 50 * (1 - up)); g.lineJoin = 'round'; for (i = -1; i <= 1; i += 2) B.rib(g, [[i * W * 0.62, 6], [i * W * 0.7, 20], [i * W * 0.58, 30], [i * W * 0.66, 40]], function (z) { return 5.4 - 2 * sin(z * PI); }, [jgInk, '#a83c28', '#f08a5a'], 1); jgOval(g, 0, 7, W, H, '#5a1620', jgInk, 4); jgOval(g, 0, 0, W, H, '#b83a28', jgInk, 3); jgOval(g, 0, 0, W - 3, H - 2, '#d85a38'); jgOval(g, 0, 1, W - 7, H - 4, big ? '#8a1c2c' : '#8a3420', jgGold, 1.8);
  if (st < 0) { var c = calm ? 0.3 : Math.abs(sin(t * 15)), n = Math.floor(t * 15 / PI); jgOval(g, 0, 2, 41, 13, '#7a4a20', jgInk, 2.6); jgOval(g, 0, -1, 40, 12, '#f0c48a'); jgOval(g, 0, -1, 33, 9, '#e0ac6a'); B.rib(g, [[-4, -3], [27, -5]], function () { return 4.4; }, [jgInk, '#58b048', '#c8f090'], 1); for (i = 0; i < 9; i++) jgOval(g, -6 - i * 3.3, -2 + (i % 3) * 2 - 1, 3, 2.3, i % 2 ? '#e8ffb0' : '#a0dc60', '#3a7a30', 1); if (!calm) for (i = 0; i < 8; i++) { q = (t * 2.4 + i * 0.125) % 1; jgOval(g, -4 + (hs(i, n) - 0.5) * 76 * q, -8 - 58 * 4 * q * (1 - q) * (0.5 + 0.5 * hs(i, 5)), 3.2, 2.6, jgFood[i], jgInk, 1.2); } g.save(); g.translate(0, -7 - 34 * c); g.rotate(-0.34 * c); g.beginPath(); g.moveTo(-34, -15); g.lineTo(13, -18); g.lineTo(13, 4); g.quadraticCurveTo(-27, 6, -34, -15); g.closePath(); g.strokeStyle = jgInk; g.lineWidth = 3; g.stroke(); g.fillStyle = '#9ab0c8'; g.fill(); g.fillStyle = '#eef6ff'; g.beginPath(); g.moveTo(-31, -9); g.quadraticCurveTo(-24, 3.4, 12, 2.6); g.lineTo(12, -3); g.quadraticCurveTo(-18, -2, -31, -9); g.fill(); B.rib(g, [[13, -12], [34, -15]], function () { return 4; }, [jgInk, '#8a4a24', '#d89058'], 1); g.fillStyle = jgGold; g.fillRect(12, -17, 4, 10); g.restore(); if (c < 0.3 && !calm) for (i = -1; i <= 1; i += 2) G.flare(g, i * 9 - 4, -6, 12, '#ffffff', 0.9, i); g.restore(); return; }
  var N = big ? 9 : 5; for (i = 0; i < N; i++) { var s0 = big ? (i < 4 ? 0 : 1) : (i < 3 ? 0 : 1), an = -PI / 2 + (i + 0.5) / N * TAU; if (st < s0) continue; k = calm || st > s0 ? 1 : u01((b - 0.035 * i) / 0.25); if (k <= 0) continue; jgBowl(g, cos(an) * W * 0.67, sin(an) * H * 0.64 - (calm ? 0 : 62 * (1 - k) * (1 - k)) + (k < 1 ? 0 : 0), 1.15, i, 0); } k = calm || st > 0 ? 1 : G.back(u01(b / 0.25)); jgBowl(g, -19, 3, 1.25 * k, 0, 1); jgBowl(g, 18, 4, 1.15 * k, 0, 2); if (big && st > 0) jgBowl(g, 0, -4, 1.05 * (calm || st > 1 ? 1 : G.back(u01(b / 0.28))), 0, 3); if (big && st > 0 && !calm) B.fire(g, 0, -23, 11, 19, time, 5, 1, null, 3); g.restore(); for (i = 0; i < (V.lite ? 2 : 5); i++) B.rib(g, B.tr(function (u) { return [x + (i - 2) * 17 + (7 + 9 * u) * sin(u * 5 - tm * 2.6 + i * 1.7), cy - 11 - (48 + 12 * st) * u]; }, 0, 1, 16), function (z) { return 4 * sin(PI * (0.08 + 0.9 * z)); }, [st >= (big ? 2 : 1) ? '#c88a20' : '#a88a70', st >= (big ? 2 : 1) ? jgGold : '#fff0d8', '#ffffff'], 0.55, 1); q = u01(b / 0.75); if (q < 1) { G.ring(g, x, y + 8, 14 + 126 * out(q), jgGold, (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.7 }); G.ring(g, x, y + 8, 10 + 96 * out(q), '#ffffff', (1 - q) * (1 - q), { w: 3 * (1 - q) + 0.5 }); }
} });
kind('jg_portion', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 소반 한 상: 수라상에서 금빛 김이 흘러와 밥상이 되고 하트 (끝에는 방패) 가 떠오른다
  var w = V.vu && V.vu[p.tid], G = K.G, B = K.B5; if (!w || w.gone || w.dying >= 0 || !G || !B) return; var X = w.x * 16 + 8, Y = w.y * 16 + 12, t = p.t, calm = V.calmN, hd = calm ? 1 : out(u01(t / 0.25)), tl = calm ? 1 : u01((t - 0.12) / 0.3), a = 1 - u01((t - p.dur + 0.25) / 0.25), i; if (tl < 1) B.rib(g, B.tr(function (u) { return [p.sx + (X - p.sx) * u, p.sy + (Y - 30 - p.sy) * u - 26 * sin(u * PI) + 5 * sin(u * 12 - time * 9)]; }, tl, Math.max(tl + 0.03, hd), 16), function (z) { return 3 * B.drop(z); }, ['#c88a20', jgGold, '#ffffff'], 0.6, 1); var k = calm ? 1 : G.back(u01((t - 0.18) / 0.2)); if (k <= 0) return; G.glow(g, X, Y - 4, 25, '#ffc870', 0.45 * a); g.save(); g.globalAlpha *= a; g.translate(X, Y - 36 - 3 * sin(time * 4 + p.sd)); g.scale(k, k); G.glow(g, 0, 0, 23, '#ffe0a0', 0.6); for (i = -1; i <= 1; i += 2) B.rib(g, [[i * 9, 3], [i * 11, 9]], function () { return 1.7; }, [jgInk, '#b84a30', null], 1); jgOval(g, 0, 3, 15, 5, '#6a1a20', jgInk, 2); jgOval(g, 0, 1.4, 15, 5, '#d8583a'); jgOval(g, 0, 1.4, 13, 4, '#8a3020', jgGold, 1); jgBowl(g, -4.6, 0.6, 0.62, 0, 1); jgBowl(g, 6, 1.4, 0.56, p.sd, p.big ? 2 : 0); if (!calm) for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { return [-4 + i * 9 + 3 * sin(u * 5 - time * 5 + i), -8 - 16 * u]; }, 0, 1, 7), function (z) { return 1.5 * sin(PI * z); }, ['#a88a70', '#fff0d8', '#ffffff'], 0.8, 1); g.restore(); var q = u01((t - 0.3) / 0.5), guard = p.big && p.fin; if (q > 0 && (guard || p.heart)) { g.save(); g.globalAlpha *= a; g.translate(X + 13, Y - 46 - 11 * out(q)); var z2 = 1.7 * (calm ? 1 : G.back(u01(q * 2))); g.scale(z2, z2); g.beginPath(); if (guard) { g.moveTo(-4, -3); g.lineTo(0, -4.5); g.lineTo(4, -3); g.quadraticCurveTo(4, 2, 0, 4); g.quadraticCurveTo(-4, 2, -4, -3); } else { g.moveTo(0, 3); g.bezierCurveTo(-9, -2, -2, -6, 0, -2); g.bezierCurveTo(2, -6, 9, -2, 0, 3); } g.strokeStyle = guard ? '#803615' : '#8a1c34'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = guard ? '#ffdf78' : '#ff6a80'; g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-2.5, -2.4, 1.6, 1.3); g.restore(); }
} });
both('janggeum', function (big) { var Z = last('janggeum', big);
  return { motion: big ? '아홉 첩 반상을 차리기' : '아군마다 소반을 차리기',
    cast: function (c) { open(c, '#ffb07a', big ? 2.2 : 2, 'heal'); c.soban = c.fx('jg_table', { x: c.ux, y: c.uy, big: big, step: -1, at: 0, dur: Z + 3.2 }); [0.1, 0.31].forEach(function (d) { c.at(d, function (c2) { c2.sfx('tap'); }); }); K.G.buzz(c, [10, 60, 10, 60, 10]); },
    beat: function (c, i, fin) {
      if (c.soban) { c.soban.step = i; c.soban.at = c.soban.t; }
      c.sfx('heal').light(c.ux, c.uy, 50, '#ffc870', 0.3, 0.5).shake(fin ? 0.2 : 0.12); K.G.buzz(c, fin ? [40, 30, 90] : 20);
      c.hits(function (x, y, n, w) {
        if (w.role !== 'shade') c.fx('jg_portion', { x: x, y: y, tid: w.id, big: big, fin: fin, sd: n || 0, heart: w.hp < w.mhp, sx: c.ux * 16 + 8, sy: c.uy * 16 - 46, dur: fin ? 1.6 : big ? 0.62 : 1.05 });
      }, c.lite ? 4 : 9); if (fin) { c.boom('cle_bell').flash('#fff4d8', 0.06).wash('#ffd08a', 0.06, 0.9); c.fx('a5jg_steam', { x: c.ux, y: c.uy, dur: 4.4 }); }
    },
    cancel: function (c) { if (c.soban) c.soban.t = c.soban.dur; } };
});

// ── 정약용 (이어받은 바퀴에 새로 그림): 땅에서 집채만 한 거중기가 일어서고 도르래가 돈다 → 밧줄 갈고리 넷이 날아가 적을 한가운데로 끌어온다 → 황소만 한 바위가 매달려 올라갔다가 줄이 풀리며 떨어진다 (각성은 거중기 둘이 마주 서서 성돌과 성가퀴를 차례로 떨어뜨린다)
//    → 떨어진 자리에 성벽 한 토막이 서고 흙먼지가 오래 가라앉는다 ──
var jkInk = '#211626', jkGold = '#ffbd44', jkPale = '#fff4bb', jkJade = '#78ffdf', jkC = ['#211626', '#8a8ca8', '#e4ecf4', '#565876'];
function jkBlock(g, x, y, k, n, rot) {      // 매달린 짐: 0 거친 바위 · 1 다듬은 성돌 · 2 성가퀴가 달린 성벽 토막
  var B = K.B5, i; g.save(); g.translate(x, y); g.rotate(rot || 0); g.scale(k, k); g.lineJoin = 'round'; if (!n) { B.rock(g, 0, 0, 27, 5, 0.3, jkC); g.strokeStyle = jkC[3]; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-9, -4); g.lineTo(-1, 6); g.lineTo(-5, 17); g.moveTo(7, -11); g.lineTo(13, 2); g.stroke(); } else { var W = n === 2 ? 40 : 30, H = 17; function bx(X, Y, w, h) { g.beginPath(); g.rect(X, Y, w, h); g.strokeStyle = jkInk; g.lineWidth = 3.4; g.stroke(); g.fillStyle = jkC[1]; g.fill(); g.fillStyle = jkC[2]; g.fillRect(X, Y, w, 3.4); g.fillStyle = jkC[3]; g.fillRect(X, Y + h - 4, w, 4); } bx(-W, -H, W * 2, H * 2); if (n === 2) { for (i = -1; i <= 1; i++) bx(i * 27 - 8, -H - 15, 16, 15); g.fillStyle = '#1c8a88'; g.fillRect(-W, -H, W * 2, 4.4); g.fillStyle = jkJade; g.fillRect(-W, -H, W * 2, 1.4); } g.strokeStyle = jkC[3]; g.lineWidth = 1.7; g.beginPath(); g.moveTo(-W, 0); g.lineTo(W, 0); for (i = -2; i <= 2; i++) { g.moveTo(i * W * 0.4, -H + 4); g.lineTo(i * W * 0.4, 0); g.moveTo(i * W * 0.4 + W * 0.2, 0); g.lineTo(i * W * 0.4 + W * 0.2, H - 3); } g.stroke(); } for (i = -1; i <= 1; i += 2) { var sx = i * (n ? 16 : 11); B.rib(g, [[sx, -23], [sx, 21]], function () { return 2.1; }, [jkInk, '#d8963a', '#ffe0a0'], 1); } g.restore(); }
function jkRope(g, x, y, u, v, bend, col, w) { K.B5.rib(g, K.B5.tr(function (q) { return [x + (u - x) * q + bend * sin(q * PI), y + (v - y) * q + Math.abs(bend) * 0.6 * sin(q * PI)]; }, 0, 1, 12), function () { return w || 1.5; }, [jkInk, col, null], 1); }
function jkFrame(g, big, turn, a, lit) {      // 거중기 (밑이 (0,0), 높이 112): 굵은 기둥 넷과 가새, 들보, 도르래 여덟, 양쪽의 얼레
  var B = K.B5, i, s, j, W = ['#3a1a18', big ? '#b83424' : '#a8582a', big ? '#ff9a68' : '#f0b070']; for (s = -1; s <= 1; s += 2) { B.rib(g, [[s * 17, -106], [s * 27, -2]], function () { return 3; }, [jkInk, '#7a3a24', null], 1); B.rib(g, [[s * 27, -106], [s * 46, 2]], function (z) { return 4.6 + z; }, W, 1); for (i = 0; i < 4; i++) { var q = 0.16 + i * 0.24, bx = s * (27 + 19 * q), by = -106 + 108 * q; B.rib(g, [[bx - 6.4, by], [bx + 6.4, by]], function () { return 2; }, [jkInk, jkGold, '#fff0b0'], 1); } } for (i = 0; i < 2; i++) B.rib(g, [[-30 - i * 9, -84 + i * 48], [30 + i * 9, -84 + i * 48]], function () { return 2.9; }, W, 1); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(s * 46, -24); g.fillStyle = jkInk; g.beginPath(); g.arc(0, 0, 14.6, 0, TAU); g.fill(); g.fillStyle = '#a8582a'; g.beginPath(); g.arc(0, 0, 13, 0, TAU); g.fill(); g.fillStyle = '#5a2a1c'; g.beginPath(); g.arc(0, 0, 9, 0, TAU); g.fill(); g.strokeStyle = '#f0b070'; g.lineWidth = 2.4; g.beginPath(); for (j = 0; j < 4; j++) { var an = turn * s + j * PI / 4; g.moveTo(cos(an) * 12, sin(an) * 12); g.lineTo(-cos(an) * 12, -sin(an) * 12); } g.stroke(); g.fillStyle = jkGold; g.beginPath(); g.arc(0, 0, 3.4, 0, TAU); g.fill(); g.restore(); } B.rib(g, [[-42, -108], [42, -108]], function () { return 6.4; }, W, 1); B.rib(g, [[-34, -94], [34, -94]], function () { return 3; }, W, 1); if (big) { g.beginPath(); g.moveTo(-54, -113); g.quadraticCurveTo(0, -126, 54, -113); g.lineTo(44, -124); g.quadraticCurveTo(0, -136, -44, -124); g.closePath(); g.strokeStyle = jkInk; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); g.fillStyle = '#1c8a88'; g.fill(); g.strokeStyle = jkJade; g.lineWidth = 1.5; for (i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(i * 9.5, -131 + Math.abs(i) * 1.6); g.lineTo(i * 11.5, -120 + Math.abs(i) * 1.5); g.stroke(); } } for (i = 0; i < 4; i++) { var px = -24 + i * 16; g.fillStyle = jkInk; g.beginPath(); g.arc(px, -97, 7.6, 0, TAU); g.fill(); g.fillStyle = jkGold; g.beginPath(); g.arc(px, -97, 6.2, 0, TAU); g.fill(); g.fillStyle = '#6a3a18'; g.beginPath(); g.arc(px, -97, 3.8, 0, TAU); g.fill(); g.strokeStyle = jkPale; g.lineWidth = 1.3; g.beginPath(); g.moveTo(px + cos(turn * 2) * 5, -97 + sin(turn * 2) * 5); g.lineTo(px - cos(turn * 2) * 5, -97 - sin(turn * 2) * 5); g.stroke(); } }
kind('jk_crane', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 겹 0 은 틀 (사람들 뒤), 겹 1 은 줄과 매달린 짐 (앞)
  var G = K.G, B = K.B5, a = p.rig; if (!G || !B) return; var t = p.t, calm = V.calmN, up = calm ? 1 : G.back(u01((t - (p.order - 1) * 0.08) / 0.28)), q = u01(1 + (Math.max(t, V.gclk - a.at) - p.drop) / 0.2), s = p.side, ax = x + s * 47, Y = y + 9, al = u01(t / 0.09) * u01((p.dur - t) / 0.5), z = a.big ? 0.84 : 1; if (up <= 0) return; g.globalAlpha *= al; if (!p.L) { G.soft(g, ax, Y + 1, 52, jkInk, 0.6, 0.4); g.save(); g.translate(ax, Y - 7); g.scale(z * (s > 0 ? -1 : 1), z * up); jkFrame(g, a.big, calm ? 0 : t * (q > 0 && a.step < p.order ? 9 : 2.4), 1); g.restore(); return; } if (a.step >= p.order) return; var hx = x + s * 47 * (1 - (calm ? 0 : G.io(u01((t - p.drop + 0.34) / 0.2)))), lift = calm ? 0 : 26 * (1 - out(u01((t - 0.12) / 0.3))), top = Y - 104 * z * up, by = Y - 66 * z - 10 + lift, sw = calm ? 0 : 0.07 * sin(t * 7) * (1 - q); by += (Y - 17 - by) * q * q; if (q < 0.15) for (var i = -1; i <= 1; i += 2) jkRope(g, ax + i * 8, top + 6, hx + i * 13 * z, by - 22 * z, 0, jkGold, 1.6); else if (!calm) for (i = -1; i <= 1; i += 2) { jkRope(g, ax + i * 8, top + 6, ax + i * (11 + 12 * q), top + 34 + 18 * sin(q * 9), i * 12, jkGold, 1.4); B.rib(g, [[hx + i * 16, by - 86 * q], [hx + i * 15, by - 12]], function (v) { return 5 * v; }, ['#8a6a30', a.big && p.order === 2 ? jkJade : jkPale, '#ffffff'], 0.8, 1); } jkBlock(g, hx, by, z * 1.02, a.big ? p.order : 0, sw);
} });
// 첫 박자 ids는 피해 범위(1칸)다. 끌기는 셋째 칸까지 닿으므로 실제로 움직인 적을 따로 읽는다.
function jkPull(c,ev,i) {
  if (ev[i].i!==0) return;
  var ids=c.jk.ids;
  ids.length=0;
  while (++i<ev.length) {
    var e=ev[i];
    if (DS.ultMotion.beatBoundary(e.t)||e.t==='wiPull') break;
    if (e.t==='knock'&&e.pull&&ids.length<4) ids.push(e.id);
  }
}
kind('jk_hook', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 갈고리 밧줄: 거중기에서 휘어 날아가 적을 걸고, 팽팽해지며 끌어온다
  var G = K.G, B = K.B5, a = p.rig; if (!G || !B) return; var t = p.t, q = V.calmN ? 1 : out(u01((t - 0.15) / 0.2)), taut = a.step >= 0; if (!q) return; g.globalAlpha *= u01((p.dur - t) / 0.2); for (var i = 0; i < a.ids.length; i++) { var w = V.vu[a.ids[i]]; if (!w || w.gone || w.dying >= 0 || w.u.veil) continue; var tx = w.x * 16 + 8, ty = w.y * 16 + 3, side = tx === x ? (i % 2 ? 1 : -1) : tx > x ? 1 : -1, sx = x + (a.big ? -side * 40 : side * 12), sy = y - 82, ex = sx + (tx - sx) * q, ey = sy + (ty - sy) * q; jkRope(g, sx, sy, ex, ey - 7, taut || V.calmN ? 0 : side * 34 * sin(q * PI), taut ? jkPale : a.big ? jkJade : jkGold, 1.8); g.save(); g.translate(ex, ey); g.scale(side * 1.7, 1.7); B.rib(g, B.tr(function (u) { if (u < 0.3) return [0, -5 + u * 20]; var an = PI - (u - 0.3) / 0.7 * 3.9; return [4.6 + cos(an) * 4.6, 1 + sin(an) * 4.6]; }, 0, 1, 14), function (z) { return 1.9 * (1 - 0.6 * z * z); }, [jkInk, '#a8b8cc', '#ffffff'], 1); g.fillStyle = jkGold; g.fillRect(-2.2, -7.4, 4.4, 3); g.restore(); if (taut && !V.calmN) { G.flare(g, ex, ey, 20 * u01((p.dur - t) / 0.27), '#ffffff', 1, i); for (var j = 0; j < 3; j++) G.soft(g, ex + (hs(i, j) - 0.5) * 16, ey + 12, 7, '#d8c8a8', 0.5, 0.7); } }
} });
kind('jk_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바위가 떨어진 자리: 짐이 박히고 땅이 솟구친다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, col = p.big && p.fin ? jkJade : jkGold, Y = y + 6, a = u01((p.dur - t) / 0.5), sq = V.calmN ? 1 : 1 - 0.14 * Math.exp(-t * 14) * cos(t * 40); g.save(); g.globalAlpha *= a; g.translate(x, Y - 15); g.scale(2 - sq, sq); jkBlock(g, 0, 0, p.big ? 0.86 : 1.02, p.big ? (p.fin ? 2 : 1) : 0, 0.05); g.restore(); if (V.calmN) return; B.blast(g, x, Y - 4, p.fin ? 52 : 40, u01(t / 0.5), 9, ['#ffffff', col, '#a8742c', '#4a3c34'], V.lite ? 7 : 12); for (i = 0; i < 3; i++) { q = u01((t - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, x, Y, 14 + (p.fin ? 112 : 80) * out(q), i === 1 ? '#ffffff' : col, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } q = u01(t / 0.65); if (q < 1) for (i = 0; i < (V.lite ? 7 : 15); i++) { var an = i * 0.42, d = (26 + 66 * hs(i, 3)) * out(q); B.rock(g, x + cos(an) * d, Y + sin(an) * d * 0.5 - 80 * 4 * q * (1 - q) * hs(i, 5), (3.4 + 5 * hs(i, 7)) * (1 - 0.4 * q), i, q * 9, jkC); } q = u01(t / 1); if (q < 1) for (i = 0; i < 12; i++) { var b = i / 12 * TAU, e = 22 + 76 * out(q); G.puff(g, x + cos(b) * e, Y + sin(b) * e * 0.48, q, i + 3, '#d8c4a0', 0.65, { n: 2, r: 13, s: 12, rise: 13, flat: 1 }); }
} });
both('jeongyakyong', function (big) { var Bt = S('jeongyakyong', big).beats;
  return { motion: big ? '거중기 둘로 끌어모아 성돌 떨어뜨리기' : '거중기로 끌어모아 바위 떨어뜨리기',
    cast: function (c) {
      var end = Bt[Bt.length - 1];
      open(c, '#c8a46a', end + 0.8, 'magic'); K.G.buzz(c, [12, 40, 12]);
      var a = c.jk = { x: Math.round(c.cx), y: Math.round(c.cy), cast: c.v && c.v.cast, big: big, ids: [], step: -1, at: c.t0 };
      c.jkParts = [];
      c.readBeat = jkPull;
      c.near(a.x, a.y, 3, function (tx, ty, n, w) {
        if (!w.veil && w.role !== 'boss' && !(w.fw > 1 || w.fh > 1) && a.ids.length < 4) a.ids.push(w.id);
      }, 24);
      c.jkParts.push(c.fx('jk_hook', { x: a.x, y: a.y, rig: a, dur: Bt[0] + 0.27 }));
      for (var i = 1; i < Bt.length; i++) for (var j = 0; j <= 1; j++)
        c.jkParts.push(c.fx('jk_crane', { x: a.x, y: a.y, rig: a, L: j, side: big ? (i === 1 ? -1 : 1) : 0, order: i, drop: Bt[i], dur: end + 1.3 }));
    },
    cancel: function (c) {
      if (!c.jk) return;
      DS.ultMotion.cancelPose(c, c.jk);
      c.jkParts.forEach(function (p) { if (p) p.t = p.dur; });
    },
    beat: function (c, i, fin) {
      var a = c.jk; a.step = i;
      if (!i) { c.sfx('hook').shake(0.16); K.G.buzz(c, 26); return; }
      c.boom('slam').boom('quakeHit').shake(big && fin ? 0.5 : 0.42).stop(0.07); K.G.buzz(c, [80, 40, 150]);
      c.jkParts.push(c.fx('jk_land', { x: a.x, y: a.y, big: big, fin: fin, dur: fin ? 1.9 : Bt[2] - Bt[1] + 0.06 }));
      if (!fin) return; c.fx('a5jk_dust', { x: a.x, y: a.y, big: big, col: big ? jkJade : jkGold, dur: 4.4 }); c.flash(jkPale, 0.07).wash(big ? jkJade : jkGold, 0.05, 0.6); [0.22, 0.44].forEach(function (d, j2) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j2); }); });
    } };
});

// ── 정평구: 나무 날개를 펴고 성벽을 선회하는 비거 ──
(function () {
var G=K.G, M=DS.ultMotion, r=M.pen.rect, round=Math.round, heavySpan=0.33;
var ink='#261b30', wood='#8a4028', gold='#ffbc49', silk='#fff4bb', jade='#56f6dc', red='#ec392c';
// 이어받은 바퀴 (새로 그림): 사람 여럿을 태울 만큼 큰 나무 새가 비단 날개를 퍼덕이며 하늘을 돈다 (각성은 진주성의 성벽과 누각이 뒤에 솟는다) → 땅의 그림자 위로 바위가 꼬리를 끌고 차례로 떨어져 터진다 → 각성의 마지막은 밧줄에 매단 집채만 한 바위
// 날개 끝까지 이어지는 대나무 살. 오른쪽과 왼쪽이 따로 기울고 땅에도 같은 모양이 비친다.
var JPC=['#261b30','#7a80a4','#dce6f4','#4a4e70'];
function cart(g,big,t,bank,shadow) {      // 비거 (날개폭 130): 새머리 뱃머리, 비단 날개 둘, 부채 꼬리, 바퀴 둘, 탄 사람의 삿갓
  var B=K.B5,s,i,fl=0.5*sin(t*9); g.save(); g.lineJoin='round'; for (s=-1;s<=1;s+=2) { g.save(); g.scale(s,1); var T=[],E=[],n=7; for (i=0;i<=n;i++) { var u=i/n; T.push([6+59*u,-7-13*sin(u*2.4)-u*(9*bank*s+15*fl)]); E.push([4+55*u,15-4*u*u*4-u*(9*bank*s+13*fl)+(i%2?3:0)]); } g.beginPath(); T.forEach(function(c){ g.lineTo(c[0],c[1]); }); for (i=n;i>=0;i--) { if (i<n) g.quadraticCurveTo((E[i][0]+E[i+1][0])/2,(E[i][1]+E[i+1][1])/2-4,E[i][0],E[i][1]); else g.lineTo(E[i][0],E[i][1]); } g.closePath(); if (shadow) { g.fillStyle=ink; g.fill(); g.restore(); continue; } g.strokeStyle=ink; g.lineWidth=3.4; g.stroke(); g.fillStyle=silk; g.fill(); g.save(); g.clip(); g.fillStyle=red; g.beginPath(); g.moveTo(T[5][0],T[5][1]-4); g.lineTo(80,T[7][1]-10); g.lineTo(80,40); g.lineTo(E[5][0]+4,40); g.fill(); g.fillStyle=big?'#1c9a98':'#f08a30'; g.beginPath(); E.forEach(function(c){ g.lineTo(c[0],c[1]-6); }); for (i=n;i>=0;i--) g.lineTo(E[i][0],E[i][1]+8); g.fill(); g.fillStyle='rgba(90,40,30,0.16)'; for (i=0;i<n;i+=2) { g.beginPath(); g.moveTo(T[i][0],T[i][1]); g.lineTo(T[i+1][0],T[i+1][1]); g.lineTo(E[i+1][0],E[i+1][1]+6); g.lineTo(E[i][0],E[i][1]+6); g.fill(); } g.restore(); for (i=1;i<=n;i++) B.rib(g,[[T[i][0],T[i][1]],[E[i][0],E[i][1]-1]],function(){ return 0.8; },[big?'#0c5a60':'#6a2a1c',big?jade:wood,null],1); B.rib(g,T,function(z){ return 2.9-1.4*z; },[ink,'#d8963a','#ffe9a8'],1); B.rib(g,B.tr(function(v){ return [66+3*sin(v*6-t*9),T[7][1]+22*v]; },0,1,8),function(z){ return 2.4*(1-0.5*z); },[ink,red,'#ff9a80'],1); g.restore(); }
  if (shadow) { g.fillStyle=ink; g.beginPath(); g.ellipse(0,4,13,20,0,0,TAU); g.fill(); g.restore(); return; }
  for (i=-2;i<=2;i++) B.rib(g,[[0,-12],[i*6,-26-3*(2-Math.abs(i))]],function(z){ return 1.6+3*z; },[ink,i%2?'#f08a30':red,i%2?'#ffd070':'#ff8a70'],1); for (s=-1;s<=1;s+=2) { g.fillStyle=ink; g.beginPath(); g.arc(s*12,20,7.4,0,TAU); g.fill(); g.fillStyle='#c87a3a'; g.beginPath(); g.arc(s*12,20,5.8,0,TAU); g.fill(); g.fillStyle=ink; g.beginPath(); g.arc(s*12,20,3.6,0,TAU); g.fill(); g.fillStyle=gold; g.beginPath(); g.arc(s*12,20,1.8,0,TAU); g.fill(); } g.beginPath(); g.moveTo(-13,-9); g.quadraticCurveTo(0,-16,13,-9); g.lineTo(15,9); g.quadraticCurveTo(0,26,-15,9); g.closePath(); g.strokeStyle=ink; g.lineWidth=3.4; g.stroke(); g.fillStyle='#a8522c'; g.fill(); g.fillStyle='#e0924c'; g.beginPath(); g.moveTo(-11,-8); g.quadraticCurveTo(0,-14,11,-8); g.lineTo(12,-2); g.quadraticCurveTo(0,-5,-12,-2); g.fill(); g.fillStyle=gold; g.fillRect(-14,2,28,3); g.fillStyle=big?jade:silk; g.fillRect(-14,2,28,1); B.rib(g,[[0,14],[0,23],[0,31]],function(z){ return 6-1.4*z; },[ink,'#d8963a','#ffe0a0'],1); g.fillStyle=ink; g.beginPath(); g.moveTo(-4.4,31); g.lineTo(4.4,31); g.lineTo(0,42); g.fill(); g.fillStyle=red; g.beginPath(); g.moveTo(-2.8,32); g.lineTo(2.8,32); g.lineTo(0,39); g.fill(); for (s=-1;s<=1;s+=2) { g.fillStyle='#ffffff'; g.beginPath(); g.arc(s*3.4,27,2.2,0,TAU); g.fill(); g.fillStyle=ink; g.beginPath(); g.arc(s*3.4,27.6,1.1,0,TAU); g.fill(); } g.fillStyle=ink; g.beginPath(); g.ellipse(0,-7,10,5.4,0,0,TAU); g.fill(); g.fillStyle='#e8c070'; g.beginPath(); g.ellipse(0,-7.4,8.6,4.2,0,0,TAU); g.fill(); g.fillStyle='#fff0b8'; g.beginPath(); g.ellipse(-1,-8.4,3.6,1.8,0,0,TAU); g.fill(); g.restore();
}
function stone(g,x,y,size,rot) { K.B5.rock(g,x,y,size,7,rot||0,JPC); if (size>17) { K.B5.rib(g,[[x-size*0.5,y-size*0.9],[x-size*0.42,y+size*0.9]],function(){ return 2; },[ink,'#d8963a','#ffe0a0'],1); K.B5.rib(g,[[x+size*0.5,y-size*0.9],[x+size*0.42,y+size*0.9]],function(){ return 2; },[ink,'#d8963a','#ffe0a0'],1); } }
// 돌이 떠나는 순간의 수레 자리에서 출발한다. 예고가 끝날 때가 첫 타다.
function flight(a,t,calm) {
  if (calm) return [0,-84,0];
  var q=t*(a.big?4.5:3.2), up=out(u01(t/0.7)), exit=u01((t-a.last+0.05)/1.5);
  return [a.dir*((a.big?30:20)*sin(q)*(1-exit)-90*(1-up)+exit*exit*210),
    -32-58*up+5*cos(q*1.3)-exit*exit*70,a.dir*0.42*cos(q)];
}
kind('jp_wing',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {      // 겹 0 은 땅의 그림자와 (각성) 진주성, 겹 1 은 하늘의 비거
  var a=p.rig,t=V.gclk-a.at,calm=V.calmN,b=flight(a,t,calm),al=Math.min(1,p.t*6)*u01((p.dur-p.t)/0.5),B=K.B5,i,j; if (a.cut||a.u.dead||!G||!B) return;
  if (!p.L) { if (a.big) { var up=calm?1:G.back(u01(p.t/0.35)),fa=Math.min(1,p.t*6)*u01((p.dur-p.t)/0.9),Y=y-20; g.save(); g.globalAlpha*=fa; G.soft(g,x,Y+2,98,ink,0.5,0.25); g.beginPath(); g.rect(x-130,V.cam.y-20,260,Y-V.cam.y+22); g.clip(); g.translate(x,Y+66*(1-up)); function bx(X,Yy,w,h,c) { g.fillStyle=ink; g.fillRect(X-2,Yy-2,w+4,h+4); g.fillStyle=c; g.fillRect(X,Yy,w,h); g.fillStyle='rgba(255,255,255,0.45)'; g.fillRect(X,Yy,w,2.6); } bx(-96,-36,192,40,'#7a86a4'); for (i=0;i<12;i++) bx(-96+i*17,-47,10,13,'#9aa8c4'); g.strokeStyle='rgba(38,27,48,0.55)'; g.lineWidth=1.5; g.beginPath(); for (i=0;i<3;i++) { g.moveTo(-96,-24+i*10); g.lineTo(96,-24+i*10); for (j=0;j<9;j++) { var qx=-90+j*22+(i%2)*11; g.moveTo(qx,-24+i*10); g.lineTo(qx,-14+i*10); } } g.stroke(); for (i=-1;i<=1;i++) { var tx=i*66,w=i?21:33,h=i?24:32; bx(tx-w*0.72,-47-h,w*1.44,h,i?'#a83c2c':'#b8442e'); for (j=-1;j<=1;j++) { g.fillStyle='#ffce6a'; g.fillRect(tx+j*w*0.44-3,-40-h+6,6,10); } for (j=0;j<(i?1:2);j++) { var ry=-47-h-j*17,rw=w*(1.15-j*0.25); g.beginPath(); g.moveTo(tx-rw-5,ry-1); g.quadraticCurveTo(tx-rw*0.5,ry-5,tx-rw*0.45,ry-15); g.lineTo(tx+rw*0.45,ry-15); g.quadraticCurveTo(tx+rw*0.5,ry-5,tx+rw+5,ry-1); g.closePath(); g.strokeStyle=ink; g.lineWidth=3; g.lineJoin='round'; g.stroke(); g.fillStyle='#1c7a80'; g.fill(); g.strokeStyle=jade; g.lineWidth=1.4; g.beginPath(); g.moveTo(tx-rw-2,ry-2); g.quadraticCurveTo(tx,ry-6,tx+rw+2,ry-2); g.stroke(); } } g.restore(); } g.globalAlpha*=al*0.5; g.translate(x+b[0],y+8); g.scale(1,0.5); cart(g,a.big,calm?0:t,b[2],true); return; }
  g.globalAlpha*=al; g.translate(x+b[0],y+b[1]); G.glow(g,0,0,74,a.big?jade:gold,0.35); if (!calm) for (i=-1;i<=1;i+=2) B.rib(g,B.tr(function(u){ return [i*64-a.dir*52*u,-8+6*sin(u*6-t*8+i)]; },0,1,10),function(z){ return 3*(1-z); },['#8a90a8',a.big?jade:'#fff4d8','#ffffff'],0.6,1); g.rotate(b[2]*0.45); cart(g,a.big,calm?0:t,b[2],false); if (a.big&&t<a.last-heavySpan&&a.step<a.n-1) { var sw=calm?0:0.12*sin(t*6); g.rotate(sw); for (i=-1;i<=1;i+=2) B.rib(g,[[i*9,16],[i*13,42]],function(){ return 1.4; },[ink,'#d8963a',null],1); stone(g,0,58,23); }
} });
kind('jp_rock',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {      // 떨어지는 바위: 굵은 꼬리와 바람 줄
  var a=p.rig,calm=V.calmN,B=K.B5; if (a.cut||a.u.dead||a.step>=p.i||V.gclk-a.at<p.release||!B) return;
  var b=flight(a,p.release,calm),q=calm?0.68:u01((V.gclk-a.at-p.release)/p.span),sx=x+b[0]+(p.heavy?0:p.side*16),sy=y+b[1]+(p.heavy?58:18),dx=x+p.dx-sx,dy=y-sy,R=p.heavy?25:13; function at(v){ return [sx+dx*v,sy+dy*v*v]; } var c=at(q); if (!calm) B.rib(g,B.tr(at,Math.max(0,q-0.55),q,10),function(z){ return R*0.95*z; },[a.big?'#0c6a70':'#a8641c',a.big?jade:gold,'#ffffff'],0.8,1); stone(g,c[0],c[1],R,q*5+p.i);
} });
kind('jp_land',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {      // 떨어진 자리: 터지는 흙과 돌. 끝내기는 온 땅이 솟는다
  var B=K.B5,i,q,t=p.t,col=p.rig.big?jade:gold; if (p.rig.cut||!G||!B) return; x+=p.dx; y+=5; if (V.calmN) { G.ring(g,x,y,8+20*f,col,1-f,{w:2}); return; } var R=p.fin?(p.rig.big?60:50):31; B.blast(g,x,y-4,R,u01(t/0.52),p.i*3+5,['#ffffff',col,'#a8742c','#4a3c34'],V.lite?5:p.fin?14:8); for (i=0;i<(p.fin?3:1);i++) { q=u01((t-i*0.08)/0.55); if (q>0&&q<1) G.ring(g,x,y,10+(p.fin?116:50)*out(q),i===1?'#ffffff':col,(1-q)*(1-q),{w:(p.fin?10:6)*(1-q)+0.7}); } q=u01(t/0.6); if (q<1) for (i=0;i<(p.fin?15:7);i++) { var an=i*(p.fin?0.42:0.9)+p.i,d=(18+(p.fin?72:34)*hs(i,3))*out(q); B.rock(g,x+cos(an)*d,y+sin(an)*d*0.5-(p.fin?86:48)*4*q*(1-q)*hs(i,5),(p.fin?6.4:4.4)*(1-0.4*q),i,q*9,JPC); } if (p.fin) for (i=0;i<12;i++) { q=u01(t/0.9); var b=i/12*TAU,e=24+84*out(q); G.puff(g,x+cos(b)*e,y+sin(b)*e*0.48,q,i+3,'#e0c8a0',0.65,{n:2,r:14,s:12,rise:13,flat:1}); }
} });
both('jeongpyeonggu',function (big) {
  var B=S('jeongpyeonggu',big).beats, n=B.length;
  return { motion: big ? '비거로 성벽 위를 돌며 큰 바위 떨구기' : '비거를 띄워 돌 떨구기',
    cast:function (c) {
      open(c,'#b8946a',2.6,'wind');
      M.bindCast(c,'jp',null,{big:big,u:c.u,dir:c.dx<0?-1:1,n:n,step:-1,drops:[]});
    },
    mark:function (c,e) {
      var a=c.jp,d=e.dur-B[0],x=round(c.cx),y=round(c.cy);
      a.last=d+B[n-1];
      for (var j=0;j<2;j++) c.fx('jp_wing',{x:x,y:y,L:j,rig:a,dur:a.last+(j?1.7:1.9)});
      for (var i=0;i<n;i++) {
        var heavy=big&&i===n-1,side=i%2?1:-1,span=heavy?heavySpan:0.29,release=d+B[i]-span;
        a.drops[i]=i===n-1?0:side*(i<2?9:5);
        c.fx('jp_rock',{x:x,y:y,rig:a,i:i,side:side,dx:a.drops[i],heavy:heavy,release:release,span:span,d:release,dur:span+0.13});
      }
    },
    beat:function (c,i,fin) {
      var a=c.jp,x=round(c.cx),y=round(c.cy);
      a.step=i;
      c.fx('jp_land',{x:x,y:y,rig:a,i:i,dx:a.drops[i],fin:fin,dur:fin?0.95:0.62});
      c.sfx(fin?'slam':'hit').shake(fin?big?0.5:0.42:0.26).stop(fin?0.07:0.03); K.G.buzz(c,fin?[80,40,150]:28); if (fin) { c.boom('slam').boom('quakeHit').flash(silk,0.07).wash(big?jade:gold,0.05,0.6); c.fx('a5jp_trail',{x:x,y:y,col:big?jade:gold,dur:4.4}); [0.22,0.44].forEach(function (d,j){ c.at(d,function (c2){ c2.shake(0.2-0.07*j); }); }); }
      if (fin&&!M.compact(c.V)) c.light(c.ux,c.uy,46,'#f0e4c8',0.4,0.5);
    },
    cancel:function (c) {
      M.cancelCast(c);
      c.V.skfx.forEach(function (p) { if (p.rig===c.jp) p.t=p.dur; });
    } };
});
})();

// ── 안용복 (이어받은 바퀴에 새로 그림): 발밑에서 바닷길이 줄을 따라 쫙 깔린다 (각성은 뒤로 두 바위섬이 우뚝 솟고 갈매기가 돈다) → 집채만 한 물결이 고깃배를 머리에 이고 밀려가고, 돌아오고, 또 밀려간다 → 마지막 큰 파도가 줄 끝에서 무너지며 하늘까지 물기둥이 솟는다
//    → 바닷물이 출렁이다 빠지고 물보라에 빛이 오래 반짝인다 ──
var AY5 = { d: '#0a2a50', b: '#1f78c8', l: '#62c4f0', w: '#f0fbff', k: '#06121e' };
function ayBoat(g, k, tm) {      // 고깃배: 나무 뱃전, 누런 돛 (대나무 살), 노 젓는 사람의 삿갓
  var B = K.B5, i; g.save(); g.scale(k, k); g.lineJoin = 'round'; B.rib(g, [[2, -2], [1, -48]], function () { return 1.7; }, [AY5.k, '#a86a38', null], 1); g.beginPath(); g.moveTo(-15, -46); g.lineTo(13, -43); g.quadraticCurveTo(21 + 2 * sin(tm * 5), -27, 16, -9); g.lineTo(-14, -11); g.quadraticCurveTo(-8, -28, -15, -46); g.closePath(); g.strokeStyle = AY5.k; g.lineWidth = 3; g.stroke(); g.fillStyle = '#f0dcb0'; g.fill(); g.save(); g.clip(); g.fillStyle = 'rgba(150,100,50,0.35)'; g.fillRect(5, -50, 20, 46); g.fillStyle = '#d8402c'; g.fillRect(-20, -33, 44, 7); g.restore(); g.strokeStyle = '#8a5a30'; g.lineWidth = 1.5; for (i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-13 + i * 0.6, -39 + i * 8.5); g.lineTo(16, -37 + i * 8.5); g.stroke(); } g.beginPath(); g.moveTo(-31, -9); g.quadraticCurveTo(0, -1, 32, -14); g.quadraticCurveTo(27, 6, 16, 9); g.lineTo(-19, 9); g.quadraticCurveTo(-28, 5, -31, -9); g.closePath(); g.strokeStyle = AY5.k; g.lineWidth = 3; g.stroke(); g.fillStyle = '#8a4c26'; g.fill(); g.fillStyle = '#d08c50'; g.beginPath(); g.moveTo(-30, -8); g.quadraticCurveTo(0, 0, 31, -13); g.lineTo(29, -7); g.quadraticCurveTo(0, 5, -28, -3); g.fill(); g.fillStyle = AY5.k; g.beginPath(); g.ellipse(-16, -14, 4.4, 7, 0, 0, TAU); g.fill(); g.fillStyle = '#f4f4f0'; g.beginPath(); g.ellipse(-16, -13, 3.2, 5.8, 0, 0, TAU); g.fill(); g.fillStyle = AY5.k; g.beginPath(); g.moveTo(-26, -19); g.lineTo(-16, -28); g.lineTo(-6, -19); g.fill(); g.fillStyle = '#e8b858'; g.beginPath(); g.moveTo(-24, -20); g.lineTo(-16, -26.6); g.lineTo(-8, -20); g.fill(); B.rib(g, [[-13, -14], [-24, 4 + 3 * sin(tm * 9)], [-33, 13 + 3 * sin(tm * 9)]], function (z) { return 1.1 + 1.5 * z; }, [AY5.k, '#c8884c', null], 1); g.restore(); }
function ayCurl(g, x, y, H, s, tm, a, seed) {      // 말려 넘어지는 물결 (오른쪽이 앞, s 로 뒤집는다): 짙은 등, 푸른 몸, 옥빛 속, 흰 물마루와 거품
  var B = K.B5, i, j = 2 * sin(tm * 9 + seed); g.save(); g.translate(x, y); g.scale(s, 1); g.globalAlpha *= a; g.lineJoin = 'round'; function w(m) { g.beginPath(); g.moveTo(-H * 1.5 - m, 9); g.bezierCurveTo(-H * 0.9, 2 - m, -H * 0.72, -H * 0.88 - m, -H * 0.02, -H - m + j); g.bezierCurveTo(H * 0.42 + m, -H * 1.02 - m, H * 0.72 + m, -H * 0.72, H * 0.6 + m, -H * 0.42 + m); g.bezierCurveTo(H * 0.5, -H * 0.62 + m, H * 0.2, -H * 0.66 + m, H * 0.14 + m, -H * 0.3); g.bezierCurveTo(H * 0.14 + m, -H * 0.1, H * 0.38 + m, 2, H * 0.72 + m, 9); g.closePath(); } w(3); g.fillStyle = AY5.d; g.fill(); w(0); g.fillStyle = AY5.b; g.fill(); g.save(); g.clip(); for (i = 0; i < 6; i++) B.rib(g, B.tr(function (u) { return [-H * (1.35 - i * 0.2) + H * (1.35 - i * 0.07) * u, 7 - (H * (0.98 - i * 0.14)) * Math.pow(u, 1.25) + 2 * sin(u * 9 - tm * 12 + i)]; }, 0, 1, 14), function (z) { return 2.9 * sin(PI * (0.1 + 0.85 * z)); }, [i % 2 ? AY5.l : '#3a9ae0', i % 2 ? AY5.l : '#3a9ae0', i % 2 ? AY5.w : null], 0.9); g.restore(); B.rib(g, B.tr(function (u) { return [-H * 0.66 + H * 1.3 * u, -H * 0.72 - H * 0.31 * sin(u * 2.5) + H * 0.34 * u * u + j]; }, 0, 1, 16), function (z) { return H * 0.075 * (0.5 + z); }, [AY5.l, AY5.w, null], 1); for (i = 0; i < 9; i++) { var an = i / 8 * 2.6 - 0.9, r = H * (0.09 + 0.06 * hs(i, seed)); g.fillStyle = AY5.w; g.beginPath(); g.arc(H * 0.42 + cos(an) * H * 0.24 + 2 * sin(tm * 11 + i), -H * 0.66 + sin(an) * H * 0.25, r, 0, TAU); g.fill(); } for (i = 0; i < 11; i++) { g.fillStyle = i % 3 ? AY5.w : AY5.l; g.beginPath(); g.arc(-H * 0.9 + i * H * 0.165, 8 - 3 * Math.abs(sin(tm * 7 + i)), H * 0.08 + 2 * hs(i, 3), 0, TAU); g.fill(); } g.restore(); }
kind('ay_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바닷길: 줄을 따라 깔리는 물과 물결, 끝에는 무너진 파도의 큰 물웅덩이
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : out(u01(t / 0.3)), ca = cos(p.a), sa = sin(p.a), a = Math.min(1, t * 9) * u01((p.dur - t) / 1), i, L = (p.len + 26) * k, ex = x + ca * p.len, ey = y + 7 + sa * p.len, fin = p.fat != null ? t - p.fat : -1, q; y += 7; g.globalAlpha *= a; var P = B.tr(function (u) { return [x - ca * 14 + ca * (L + 14) * u, y - sa * 14 + sa * (L + 14) * u]; }, 0, 1, 20), W = 16 + 11 * Math.abs(sa), nx = -sa, ny = ca; B.rib(g, P, function (z) { return (W + 4) * Math.sqrt(sin(PI * (0.06 + 0.88 * z))) + 1.6 * sin(z * 23 + tm * 4); }, ['#041c34', AY5.d, null], 0.75); B.rib(g, P, function (z) { return W * Math.sqrt(sin(PI * (0.06 + 0.88 * z))) + 1.6 * sin(z * 23 + tm * 4); }, [AY5.b, AY5.b, null], 0.85); for (i = -2; i <= 2; i++) B.rib(g, B.tr(function (u) { var w = i * W * 0.36 * Math.sqrt(sin(PI * (0.06 + 0.88 * u))) + 2.2 * sin(u * 19 - tm * 6 + i * 2), d = -14 + (L + 14) * u; return [x + ca * d + nx * w, y + sa * d + ny * w * (Math.abs(sa) > 0.5 ? 1 : 0.9)]; }, 0.05, 0.95, 26), function (z) { return 1.7 * (0.5 + 0.5 * sin(z * 27 - tm * 5 + i)); }, [AY5.l, i % 2 ? AY5.l : '#9ae0f8', AY5.w], 0.95); if (fin < 0) return; B.blot(g, ex, ey, 56 * out(u01(fin / 0.35)), tm * 0.8, 51, [AY5.d, AY5.b], 0.85, 0.08); for (i = 0; i < (V.lite ? 3 : 6); i++) { q = (tm * 0.35 + i / 6) % 1; B.rib(g, B.tr(function (u) { var b = u * TAU, r = 54 * q * out(u01(fin / 0.35)); return [ex + cos(b) * r, ey + sin(b) * r * 0.48 + 1.4 * sin(u * 25 + tm * 4)]; }, 0, 1, 30), function (z) { return 1.9 * (0.5 + 0.5 * sin(z * 19 + i)); }, [AY5.l, '#9ae0f8', AY5.w], 1 - q); }
} });
kind('ay_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 밀려가는 (p.back 이면 돌아오는) 물결과 고깃배. 끝내기는 줄 끝에서 무너지며 물기둥이 된다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, ca = cos(p.a), sa = sin(p.a), e = V.calmN ? 0.6 : G.io(u01((t + 0.08) / 0.4)), q = p.back ? 1 - e : e, d = -10 + (p.len + 10) * q, X = x + ca * d, Y = y + 9 + sa * d, s = (p.s < 0 ? -1 : 1) * (p.back ? -1 : 1), H = p.h, fa = Math.min(1, (t + 0.08) * 16) * (1 - u01((t - 0.36) / 0.16)), i, P = p.pts || []; if (fa > 0) { if (Math.abs(sa) > 0.5) ayCurl(g, X + 27, Y - 5, H * 0.8, -s, tm, fa, 3); ayCurl(g, X, Y, H, s, tm, fa, 1); g.save(); g.globalAlpha *= fa; g.translate(X - s * H * 0.16, Y - H * 1.0 + 3 * sin(tm * 9)); g.scale(s, 1); g.rotate(-0.22 + 0.1 * sin(tm * 7)); ayBoat(g, H > 60 ? 1.15 : 0.86, tm); g.restore(); if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 11); i++) { var v = (tm * 3 + hs(i, 3)) % 1; g.fillStyle = i % 2 ? AY5.w : AY5.l; g.globalAlpha = fa * (1 - v); g.beginPath(); g.arc(X + s * (H * 0.55 - 26 * v + 15 * hs(i, 5)), Y - H * (0.5 + 0.6 * hs(i, 7)) - 27 * v + 42 * v * v, 3.4 * (1 - v * 0.5), 0, TAU); g.fill(); } g.globalAlpha = 1; }
  if (V.calmN) return; for (i = 0; i < P.length; i++) { var h = u01((t - 0.03 * i) / 0.45), j; if (h <= 0 || h >= 1) continue; for (j = 0; j < 6; j++) { var b = j / 6 * TAU + i, r = 9 + 17 * out(h), hh = (13 + 9 * hs(j, i)) * sin(Math.min(1, h * 1.2) * PI), dx5 = P[i][0] + cos(b) * r * 1.25, dy5 = P[i][1] + 3 + sin(b) * r * 0.5 - hh, rr5 = 3.2 * (1 - h * 0.6); g.fillStyle = AY5.b; g.globalAlpha = 1 - h * h; g.beginPath(); g.arc(dx5, dy5, rr5 + 1.1, 0, TAU); g.fill(); g.fillStyle = j % 2 ? '#bfeaff' : AY5.w; g.beginPath(); g.arc(dx5, dy5, rr5, 0, TAU); g.fill(); g.globalAlpha = 1; } if (i % 2 === 0) G.flare(g, P[i][0], P[i][1] - 3, 17 * (1 - h), '#ffffff', 0.8, i); }
  if (!p.fin) return; var z0 = t - 0.3; if (z0 < 0) return; var ex = x + ca * p.len, ey = y + 9 + sa * p.len, w2 = z0 < 0.08 ? z0 / 0.08 : 1 - G.io(u01((z0 - 0.3) / 0.5)), TH = p.big ? 150 : 108; for (i = 0; i < 5; i++) B.rib(g, B.tr(function (u) { return [ex + (i - 2) * (8 + 15 * u * u) * w2 + 3 * sin(u * 11 - tm * 19 + i), ey - TH * (1 - 0.16 * Math.abs(i - 2)) * u * w2]; }, 0, 1, 16), function (u) { return (p.big ? 16 : 12) * w2 * (0.75 + 0.25 * sin(u * PI)) * (0.94 + 0.08 * sin(u * 17 - tm * 25)); }, [AY5.d, i % 2 ? '#48aee8' : AY5.b, i % 2 ? AY5.w : AY5.l], 0.95); for (i = 0; i < 24; i++) { var c = i * 2.4, rr = (18 + 62 * hs(i, 5)) * out(u01(z0 / 0.6)), zz = u01(z0 / 0.75), fy = ey + sin(c) * rr * 0.46 - (52 + 74 * hs(i, 3)) * 4 * zz * (1 - zz), fr = (4 + 7 * hs(i, 7)) * (1 - zz * 0.7); g.globalAlpha = 1 - zz * zz; g.fillStyle = AY5.b; g.beginPath(); g.arc(ex + cos(c) * rr, fy, fr + 1.3, 0, TAU); g.fill(); g.fillStyle = i % 3 ? AY5.w : '#a8e4ff'; g.beginPath(); g.arc(ex + cos(c) * rr, fy, fr, 0, TAU); g.fill(); } g.globalAlpha = 1; for (i = 0; i < 9; i++) { g.fillStyle = i % 3 ? AY5.w : '#a8e4ff'; g.beginPath(); g.arc(ex + (i - 4) * 9.5 * w2, ey - TH * w2 * (1 - 0.06 * Math.abs(i - 4)) + 3 * sin(tm * 13 + i), (10 + 5 * hs(i, 2)) * w2, 0, TAU); g.fill(); } for (i = 0; i < 3; i++) { q = u01((z0 - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, ex, ey, 14 + 112 * out(q), i === 1 ? '#ffffff' : AY5.l, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); }
} });
kind('ay_isles', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤에 솟은 두 바위섬: 깎인 절벽과 풀, 발치의 물거품, 도는 갈매기
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, up = V.calmN ? 1 : G.back(u01(t / 0.4)), a = Math.min(1, t * 8) * u01((p.dur - t) / 0.9), i, j; y -= 16; g.globalAlpha *= a; G.glow(g, x, y - 40, 110, '#bfe8ff', 0.35); B.blot(g, x, y + 2, 92, tm * 0.6, 61, [AY5.d, AY5.b], 0.8, 0.05); g.save(); g.beginPath(); g.rect(x - 130, y - 170, 260, 175); g.clip(); [[-42, 92, 42, 3], [39, 74, 40, 8]].forEach(function (q) { var X = x + q[0], h = q[1], w = q[2], Y = y + 4 + h * (1 - up); function pg(v, c, lw) { g.beginPath(); for (i = 0; i < v.length; i += 2) g.lineTo(X + v[i] * w, Y - v[i + 1] * h); g.closePath(); if (lw) { g.strokeStyle = AY5.k; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } g.fillStyle = c; g.fill(); } pg([-1, 0, -0.86, 0.34, -0.66, 0.46, -0.52, 0.76, -0.2, 0.92, -0.05, 1, 0.2, 0.9, 0.36, 0.62, 0.62, 0.5, 0.8, 0.22, 1, 0], '#3a4c5c', 3.6); pg([-1, 0, -0.86, 0.34, -0.66, 0.46, -0.52, 0.76, -0.2, 0.92, -0.05, 1, 0.02, 0.6, -0.16, 0.34, -0.06, 0], '#8ca4b4'); pg([-0.66, 0.46, -0.52, 0.76, -0.2, 0.92, -0.05, 1, -0.2, 0.62, -0.4, 0.5], '#c8dce8'); pg([-0.5, 0.78, -0.2, 0.93, -0.05, 1.01, 0.2, 0.91, 0.3, 0.72, 0.1, 0.78, -0.1, 0.86, -0.3, 0.78], '#5a9a50'); pg([-0.4, 0.83, -0.05, 1.01, 0.08, 0.95, -0.14, 0.9], '#a8d87a'); pg([0.3, 0.5, 0.5, 0.34, 0.42, 0.12, 0.66, 0.02, 0.2, 0.02], '#26343f'); }); g.restore(); for (i = 0; i < 15; i++) { var wx = x - 88 + i * 12.6; B.rib(g, B.tr(function (u) { return [wx - 9 + 18 * u, y + 7 - 6 * sin(u * PI) - 1.6 * sin(tm * 4 + i)]; }, 0, 1, 7), function (z) { return 2.5 * sin(PI * z) + 0.4; }, [AY5.b, i % 2 ? '#9ae0f8' : AY5.w, '#ffffff'], 0.95); } if (!V.calmN) for (i = 0; i < 5; i++) { var an = tm * 0.8 + i * 1.3, gx = x + cos(an) * (64 + 9 * i), gy = y - 88 - 9 * (i % 3) + sin(an) * 17, fl = 5 * sin(tm * 9 + i * 2); for (j = -1; j <= 1; j += 2) B.rib(g, [[gx, gy], [gx + j * 7, gy - 4 - fl * 0.6], [gx + j * 14, gy - 1 - fl]], function (z) { return 2 * (1 - z * 0.8); }, [AY5.k, '#ffffff', null], 1); }
} });
both('anyongbok', function (big) { var Bt = S('anyongbok', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '두 바위섬 앞에서 물결과 큰 파도로 덮치기' : '고깃배를 태운 물결로 세 번 쓸기',
    cast: function (c) { open(c, '#5ab0e8', Z + 0.8, 'water'); if (big) c.ayI = c.fx('ay_isles', { x: c.ux, y: c.uy, dur: Z + 3.4 }); c.ayS = c.fx('ay_sea', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: Z + 4.2 });
      if (!big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '우리 바다다!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.ayS) c.ayS.t = c.ayS.dur; if (c.ayI) c.ayI.t = c.ayI.dur; },
    beat: function (c, i, last2) { var s = c.dx < -0.01 ? -1 : 1, pts = [], len = c.tiles.length * 16; c.hits(function (tx, ty) { if (pts.length < 6) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (c.ayS && last2) c.ayS.fat = c.ayS.t + 0.3;
      c.fx('ay_wave', { x: c.ux, y: c.uy, a: c.ang, s: s, len: len, back: i % 2 === 1 && !last2, h: last2 ? (big ? 82 : 60) : 48, pts: pts, fin: last2, big: big, dur: last2 ? 1.1 : 0.52 });
      c.sfx('water').shake(last2 ? 0.34 : 0.26).stop(last2 ? 0.05 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 28);
      if (last2) { c.boom('slam').flash(AY5.w, 0.07).wash(AY5.l, 0.07, 0.7); c.at(0.3, function (c2) { c2.boom('slam').sfx('water').shake(big ? 0.48 : 0.4); }); c.fx('a5ay_tide', { x: c.ux + cos(c.ang) * len / 16, y: c.uy + sin(c.ang) * len / 16, dur: 4.4 }); } } };
});

// ── 권율 (이어받은 바퀴에 새로 그림): 겨눈 자리 둘레에서 성벽이 쿵쿵 차례로 솟아 둥근 산성이 된다, 성가퀴마다 깃발이 펄럭인다 (각성은 두 겹 성벽과 누각) → 성벽 위에서 행주치마에 담은 돌이 하늘을 덮으며 쏟아진다 → 마지막에는 집채만 한 바위가 한가운데에 떨어져 터진다
//    → 산성은 남아 2.5초마다 돌을 던진다. 가운데에는 금과 흙먼지가 오래 남는다 ──
var GW = { s: '#a89478', d: '#6a5a44', l: '#f0e4c8', k: '#1e1810', y: '#ffd88a' }, GWC = ['#1e1810', '#9a866a', '#f0e4c8', '#5a4a36'];
function gwSeg(g, x, y, h, w, dep, i) {      // 성벽 한 토막: 쌓은 돌, 밝은 윗면, 성가퀴
  if (h < 2) return; var c1 = dep > 0 ? '#b8a484' : '#8a785e', c2 = dep > 0 ? '#8a765a' : '#64543e', j; g.fillStyle = GW.k; g.fillRect(x - w - 1.8, y - h - 1.8, w * 2 + 3.6, h + 4); g.fillStyle = c1; g.fillRect(x - w, y - h, w * 2, h); g.fillStyle = c2; g.fillRect(x - w, y - h * 0.3, w * 2, h * 0.3); g.strokeStyle = 'rgba(30,24,16,0.6)'; g.lineWidth = 1.1; g.beginPath(); for (j = 1; j * 6.4 < h; j++) { g.moveTo(x - w, y - j * 6.4); g.lineTo(x + w, y - j * 6.4); g.moveTo(x + ((i + j) % 2 ? -w * 0.3 : w * 0.34), y - j * 6.4); g.lineTo(x + ((i + j) % 2 ? -w * 0.3 : w * 0.34), y - j * 6.4 + 6.4); } g.stroke(); g.fillStyle = GW.l; g.fillRect(x - w, y - h, w * 2, 2.4); g.fillStyle = GW.k; g.fillRect(x - w * 0.62 - 1.6, y - h - 7.4, w * 1.24 + 3.2, 7); g.fillStyle = c1; g.fillRect(x - w * 0.62, y - h - 6, w * 1.24, 6); g.fillStyle = GW.l; g.fillRect(x - w * 0.62, y - h - 6, w * 1.24, 2); }
kind('gw_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 산성: 겨눈 칸 둘레의 돌담 (길은 막지 않는다). 앞쪽은 낮게, 뒤쪽은 높게
  var G = K.G, B = K.B5; if (!G || !B) return; var el = p.t + (p.old || 0), a = p.pre ? 1 : Math.min(1, (p.dur - p.t) / 0.5), R = 50, n = 20, i, tm = V.calmN ? 0 : time, hot = 1 - u01((el - 1) / 3), D = [], rg; y += 7; g.globalAlpha *= a; G.soft(g, x, y, 64, GW.k, 0.6, 0.5); G.glow(g, x, y, 56, GW.y, 0.14 + 0.25 * hot, 0.48); for (rg = 0; rg < (p.big ? 2 : 1); rg++) for (i = 0; i < n; i++) { var an = (i + (rg ? 0.5 : 0)) / n * TAU, r = R + rg * 15, b = sin(an); D.push([y + b * r * 0.5, x + cos(an) * r, (b > 0 ? 11 : 23) + rg * (b > 0 ? 2 : 11) + 3 * hs(i, 3), i, rg, b, an]); } D.sort(function (u, v) { return u[0] - v[0]; }); D.forEach(function (d) { var k = V.calmN ? 1 : G.back(u01((el - 0.018 * d[3] - 0.15 * d[4]) / 0.18)); if (k <= 0) return; gwSeg(g, d[1], d[0], d[2] * k, 8.4, d[5], d[3]); if (d[3] % 4 === 2 && d[5] < 0.3) { var fx = d[1], fy = d[0] - d[2] * k - 6; B.rib(g, [[fx, fy], [fx, fy - 27 * k]], function () { return 1; }, [GW.k, '#c89a5a', null], 1); var FT = [], FB = [], jj, rd = d[3] % 8 === 2; for (jj = 0; jj <= 6; jj++) { var wv = 2.2 * sin(jj * 0.9 - tm * 7 + d[3]) * jj / 6; FT.push([fx + 1 + 3.3 * jj, fy - 27 * k + wv]); FB.push([fx + 1 + 3.3 * jj, fy - 14 * k + wv]); } g.beginPath(); FT.forEach(function (v) { g.lineTo(v[0], v[1]); }); g.lineTo(FT[6][0] - 6, (FT[6][1] + FB[6][1]) / 2); for (jj = 6; jj >= 0; jj--) g.lineTo(FB[jj][0], FB[jj][1]); g.closePath(); g.strokeStyle = GW.k; g.lineWidth = 2.6; g.lineJoin = 'round'; g.stroke(); g.fillStyle = rd ? '#d8402c' : '#3a7ac8'; g.fill(); g.strokeStyle = GW.y; g.lineWidth = 1.4; g.beginPath(); FT.forEach(function (v) { g.lineTo(v[0], v[1] + 2.4); }); g.stroke(); g.beginPath(); FB.forEach(function (v) { g.lineTo(v[0], v[1] - 2.4); }); g.stroke(); } var q = (el - 0.018 * d[3] - 0.15 * d[4]) / 0.7; if (q > 0 && q < 1 && !V.calmN && d[3] % 2 === 0) G.puff(g, d[1], d[0] + 2, q, d[3] + 3, '#d8c4a0', 0.6, { n: 2, r: 12, s: 9, rise: 10, flat: 1 }); }); if (p.big) { var up = V.calmN ? 1 : G.back(u01((el - 0.35) / 0.3)), Y = y - 33, s; if (up > 0) { g.save(); g.translate(x, Y); g.scale(1, up); g.lineJoin = 'round'; g.fillStyle = GW.k; g.fillRect(-27, -42, 54, 44); g.fillStyle = '#a83c2c'; g.fillRect(-25, -40, 50, 40); g.fillStyle = '#e8c080'; for (i = -1; i <= 1; i++) g.fillRect(i * 15 - 5, -33, 10, 15); g.fillStyle = '#6a2018'; for (i = -2; i <= 2; i++) g.fillRect(i * 11.5 - 1.5, -40, 3, 40); for (i = 0; i < 2; i++) { var ry = -39 - i * 19, rw = 43 - i * 11; g.beginPath(); g.moveTo(-rw - 4, ry - 2); g.quadraticCurveTo(-rw * 0.55, ry - 5, -rw * 0.5, ry - 17); g.lineTo(rw * 0.5, ry - 17); g.quadraticCurveTo(rw * 0.55, ry - 5, rw + 4, ry - 2); g.closePath(); g.strokeStyle = GW.k; g.lineWidth = 3; g.stroke(); g.fillStyle = '#3c5a6a'; g.fill(); g.strokeStyle = '#8ab8c8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-rw, ry - 3); g.quadraticCurveTo(0, ry - 7, rw, ry - 3); g.stroke(); } g.restore(); } }
} });
kind('gw_stone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 포물선으로 쏟아지는 돌들 (한 조각이 모두). 끝내기는 하늘에서 떨어지는 큰 바위
  var G = K.G, B = K.B5; if (!G || !B) return; var P = p.pts || [], j, t = p.t, n = V.lite || V.calmN ? P.length : P.length + (p.i < 9 ? 6 : 0), cx = p.ctr ? p.ctr[0] : x, cy = p.ctr ? p.ctr[1] : y, i, q, h; for (j = 0; j < n; j++) { var own = j < P.length, ex = own ? P[j][0] : cx + (hs(j, p.i + 3) - 0.5) * 84, ey = own ? P[j][1] + 4 : cy + (hs(j, p.i + 5) - 0.5) * 38, an = hs(j, p.i) * TAU, sx = p.ring ? cx + cos(an) * 58 : p.sx + (hs(j, 2) - 0.5) * 44, sy = p.ring ? cy - 24 + sin(an) * 28 : p.sy, t0 = own ? 0 : 0.07 * hs(j, 9), r = (own ? 9.4 : 6) + 3 * hs(j, 4); q = u01((t - t0) / p.fly); function at(v) { return [sx + (ex - sx) * v, sy + (ey - sy) * v - 84 * 4 * v * (1 - v) * 0.62]; } if (q < 1) { var c = at(q); if (!V.calmN) B.rib(g, B.tr(at, Math.max(0, q - 0.25), q, 8), function (z) { return r * 0.7 * z; }, [GW.d, '#d8c49c', GW.l], 0.6); B.rock(g, c[0], c[1], r, j + p.i * 7, q * 9 + j, GWC); continue; } h = (t - t0 - p.fly) / 0.45; if (h >= 1 || V.calmN) continue; if (own && j < 3) B.blast(g, ex, ey - 3, 22, h, j * 3 + p.i, ['#ffffff', GW.y, '#b07a34', '#5a4a36'], V.lite ? 4 : 6); if (own) G.ring(g, ex, ey + 4, 5 + 24 * out(h), GW.y, 0.7 * (1 - h), { w: 2.6 * (1 - h) + 0.5 }); for (i = 0; i < 4; i++) { var b = i * 1.6 + j, d = (9 + 21 * hs(i, j)) * out(h); B.rock(g, ex + cos(b) * d, ey + sin(b) * d * 0.5 - 30 * 4 * h * (1 - h) * hs(i, j + 3), 3.6 * (1 - 0.5 * h), i + j, h * 8, GWC); } }
  if (!p.fin || V.calmN) return; var S2 = B.scr(V), fl = u01(t / p.fly), R = p.big ? 40 : 33; if (fl < 1) { var yy = S2.y0 - 50 + (cy - 12 - S2.y0 + 50) * fl * fl; B.rib(g, [[cx, yy - 120], [cx, yy]], function (z) { return R * 0.95 * z; }, ['#8a5a24', GW.y, '#ffffff'], 0.7, 1); G.soft(g, cx, cy, R * (0.5 + 0.8 * fl), GW.k, 0.6 * fl, 0.48); B.rock(g, cx, yy, R, 11, fl * 2, GWC); return; } h = t - p.fly; var s = 1 - u01((h - 0.3) / 0.3); if (s > 0) { g.save(); g.globalAlpha *= s; B.rock(g, cx, cy - 12, R, 11, 2, GWC); g.restore(); } B.blast(g, cx, cy, p.big ? 60 : 50, u01(h / 0.55), 13, ['#ffffff', GW.y, '#b07a34', '#5a4a36'], V.lite ? 7 : 14); for (i = 0; i < 3; i++) { q = u01((h - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, cx, cy, 16 + 114 * out(q), i === 1 ? '#ffffff' : GW.y, (1 - q) * (1 - q), { w: 10 * (1 - q) + 0.7 }); } q = u01(h / 0.65); if (q < 1) for (i = 0; i < (V.lite ? 7 : 15); i++) { var a2 = i * 0.42, d2 = (28 + 68 * hs(i, 3)) * out(q); B.rock(g, cx + cos(a2) * d2, cy + sin(a2) * d2 * 0.5 - 86 * 4 * q * (1 - q) * hs(i, 5), (4 + 5 * hs(i, 7)) * (1 - 0.4 * q), i, q * 9, GWC); }
} });
both('gwonyul', function (big) { var Bt = S('gwonyul', big).beats;
  return { motion: big ? '두 겹 산성에서 백성과 돌 던지기' : '산성을 세우고 돌을 쏟기',
    cast: function (c) { open(c, '#a89478', 1.8, 'quakeHit'); K.G.buzz(c, [12, 40, 12]); },
    mark: function (c, e) { c.gwP = c.fx('gw_zone', { x: c.cx, y: c.cy, big: big, pre: 1, dur: (e && e.dur || 0.6) + Bt[Bt.length - 1] + 0.5 }); c.boom('quakeHit').shake(0.22); },
    cancel: function (c) { if (c.gwP) c.gwP.t = c.gwP.dur; },
    zone: function (c, e) { var P = c.gwP, o = P ? P.t : 0; c.fx('gw_zone', { x: c.cx, y: c.cy, big: big, old: o, dur: e.dur }); if (P) P.t = P.dur; },
    zoneTick: function (c, e) { var pts = []; (e.ids || []).slice(0, 4).forEach(function (id) { var q = c.pos(id); if (q) pts.push([q[0] * 16 + 8, q[1] * 16 + 4]); });
      if (pts.length) c.fx('gw_stone', { x: c.cx, y: c.cy, pts: pts, ctr: [c.cx * 16 + 8, c.cy * 16 + 12], ring: 1, i: 9, fly: 0.4, dur: 0.9 }); },
    beat: function (c, i, last2) { var pts = []; c.hits(function (tx, ty) { if (pts.length < (c.lite ? 3 : 6)) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (pts.length || last2) c.fx('gw_stone', { x: c.cx, y: c.cy, pts: pts, ring: i > 0, sx: c.ux * 16 + 8, sy: c.uy * 16 - 10, i: i, fin: last2, big: big, ctr: [c.cx * 16 + 8, c.cy * 16 + 12], d: -0.28, fly: 0.3, dur: last2 ? 1.75 : 0.85 });
      c.sfx('hit').shake(last2 ? (big ? 0.5 : 0.42) : 0.26).stop(last2 ? 0.07 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 28);
      if (last2) { c.boom('slam').boom('quakeHit').flash(GW.l, 0.07).wash(GW.y, 0.05, 0.6); c.fx('a5gw_rain', { x: c.cx, y: c.cy, dur: 4.4 }); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } } };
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
// 장영실: 마지막 화살 뒤, 땅에 꽂힌 신기전들이 한동안 타오른다 (그을린 자리와 불티).
kind('a5jy_stuck', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 꽂힌 신기전들: 박자마다 늘어나고, 약통이 타며 그을린 땅에 금이 붉게 식는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, n = V.lite || V.calmN ? 6 : 15, i, a = u01((p.dur - t) / 1), hot = 1 - u01((t - 2) / 2.4), D = []; y += 6; G.soft(g, x, y, 62, '#140806', 0.75 * a, 0.5); G.glow(g, x, y, 60, jyFire, 0.4 * hot, 0.5); B.crk(g, x, y, 80, 311, 0.9 * a, hot, jyFire, jyLit, { n: 9, r0: out(u01(t / 0.3)) }); for (i = 0; i < n; i++) { var an = i * 2.4, d = 12 + 42 * hs(i, 7); D.push([y + sin(an) * d * 0.46, x + cos(an) * d, i]); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (e) { var t1 = t - (e[2] % 4) * 0.27; if (t1 < 0) return; var ln = (hs(e[2], 9) - 0.5) * 0.9, k = 1 - Math.exp(-t1 * 20); g.save(); g.globalAlpha *= a; g.translate(e[1], e[0]); g.rotate(PI / 2 + ln + 0.1 * sin(t1 * 40) * Math.exp(-t1 * 9)); g.translate(-4, 0); jyArrow(g, 1.05 * k, time); g.restore(); if (!V.calmN) B.fire(g, e[1] - sin(ln) * -9, e[0] - 8, 9, 23 * hot * (0.7 + 0.5 * hs(e[2], 5)), time + e[2] * 0.3, e[2] + 3, a * hot, null, 3); });
} });

// 곽재우: 줄 끝에서 붉은 옷자락 두 가닥이 하늘로 풀려 오르고, 땅에는 붉은 금이 남는다.
kind('a5gj_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 줄을 따라 갈라진 땅이 붉게 식고, 잘린 비단 조각이 온 하늘에 흩날린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, hot = 1 - u01((t - 0.6) / 2), c = cos(p.an), s = sin(p.an), L = p.len / 2 + 22; B.rib(g, B.tr(function (u) { return [x - c * L + c * 2 * L * u, y + 11 - s * L + s * 2 * L * u + 2 * sin(u * 31)]; }, 0, V.calmN ? 1 : out(u01(t / 0.16)), 22), function (z) { return 2.3 * sin(PI * z) + 0.3; }, ['#8a0a2c', gjRed, '#ffd0c0'], 0.85 * hot, 1); if (V.calmN) return; var S2 = B.scr(V); for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (t * (0.18 + 0.12 * hs(i, 3)) + hs(i, 5)) % 1, X = S2.x0 + S2.w * ((hs(i, 7) + 0.12 * t) % 1) + 15 * sin(t * 1.8 + i), Y = S2.y0 + (y + 44 - S2.y0) * q, l = 7 + 7 * hs(i, 9); B.rib(g, B.tr(function (u) { return [X + (u - 0.5) * 2 * l, Y + 4 * sin(u * 5 + t * 6 + i)]; }, 0, 1, 7), function (z) { return 2.9 * sin(PI * (0.1 + 0.8 * z)); }, [gjInk, i % 3 ? gjRed : gjFire, i % 2 ? gjGold : '#ffb0a0'], a * Math.min(1, t * 2.5, q * 7, (1 - q) * 5)); }
} });






// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다
kind('a5jy_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 남은 신기전이 하늘로 솟아 차례로 불꽃이 된다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, j, i, C = [jyGold, jyFire, '#ff5a4a', '#ffe890'], N = V.lite ? 3 : 6; for (j = 0; j < N; j++) { var t1 = t - 0.25 - j * 0.38, X = x + (hs(j, 3) - 0.5) * 140, Y = y - 88 - 46 * hs(j, 5), c = C[j % 4], x0 = x + (hs(j, 7) - 0.5) * 50; if (t1 < 0) continue; if (t1 < 0.25) { var u = out(t1 / 0.25), u0 = out(Math.max(0, t1 / 0.25 - 0.4)); B.rib(g, [[x0 + (X - x0) * u0, y + (Y - y) * u0], [x0 + (X - x0) * u, y + (Y - y) * u]], function (z) { return 3.4 * z; }, [jyRed, jyFire, jyLit], 1, 1); continue; } var q = u01((t1 - 0.25) / 0.95); if (q >= 1) continue; var n = V.lite ? 9 : 17, R = (36 + 16 * hs(j, 9)) * out(q); G.glow(g, X, Y, 46 * (1 - q), c, 0.9 * (1 - q)); for (i = 0; i < n; i++) { var an = i / n * TAU, k = 0.6 + 0.4 * hs(i, j), dx = cos(an) * R * k, dy = sin(an) * R * k; B.rib(g, [[X + dx * (0.4 + 0.35 * q), Y + dy * (0.4 + 0.35 * q) + 10 * q * q], [X + dx, Y + dy + 22 * q * q]], function (z) { return 2.5 * z * (1 - 0.6 * q); }, [jyRed, c, '#ffffff'], 1 - q * q, 1); } }
} });
kind('a5hj_herb', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 약초 잎과 꽃이 김을 타고 오르다 천천히 내린다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2) * u01((p.dur - t) / 1), i, S2 = B.scr(V); for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (t * (0.18 + 0.11 * hs(i, 3)) + hs(i, 5)) % 1, X = S2.x0 + S2.w * hs(i, 7) + 15 * sin(t * 1.7 + i), Y = S2.y0 + (y + 42 - S2.y0) * q, al = a * Math.min(1, q * 7, (1 - q) * 5); if (i % 5) hjLeaf(g, X, Y, 0.72, 1.4 * sin(t * 1.7 + i) + i, al, i % 3 ? '#5ad86a' : '#a8e04a'); else G.flare(g, X, Y, 9, '#fffbbc', al, t * 2 + i); }
} });
kind('a5jg_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 따뜻한 빛 속에 살구꽃과 깨소금이 내린다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2) * u01((p.dur - t) / 1), i, j, S2 = B.scr(V); for (i = 0; i < (V.lite ? 7 : 18); i++) { var q = (t * (0.18 + 0.11 * hs(i, 3)) + hs(i, 5)) % 1, X = S2.x0 + S2.w * hs(i, 7) + 13 * sin(t * 1.7 + i), Y = S2.y0 + (y + 42 - S2.y0) * q, al = a * Math.min(1, q * 7, (1 - q) * 5); if (i % 3 === 0) { g.save(); g.globalAlpha *= al; g.translate(X, Y); g.rotate(t + i); for (j = 0; j < 5; j++) jgOval(g, cos(j * 1.257) * 4.2, sin(j * 1.257) * 4.2, 3.1, 3.1, '#ffe4d0', '#c8785a', 1.4); jgOval(g, 0, 0, 2, 2, '#ffb040'); g.restore(); } else G.flare(g, X, Y, 7, i % 2 ? jgGold : '#ffffff', al * (0.6 + 0.4 * sin(t * 6 + i)), t + i); }
} });
kind('a5jk_dust', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 움푹 팬 땅과 금, 둘레에 박힌 성돌, 천천히 가라앉는 흙먼지
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, hot = 1 - u01((t - 0.7) / 2.2), D = []; y += 7; G.soft(g, x, y, 62, '#140e08', 0.75 * a, 0.5); B.crk(g, x, y, 90, 331, 0.95 * a, hot, p.col, jkPale, { n: 9, r0: V.calmN ? 1 : out(u01(t / 0.13)) }); for (i = 0; i < 9; i++) { var an = i / 9 * TAU + 0.2, d = 44 + 15 * hs(i, 3); D.push([y + sin(an) * d * 0.48, x + cos(an) * d, i]); } D.sort(function (b, c) { return b[0] - c[0]; }); g.save(); g.globalAlpha *= a; D.forEach(function (d2) { var k = V.calmN ? 1 : G.back(u01((t - 0.03 * d2[2]) / 0.2)); if (k > 0) B.rock(g, d2[1], d2[0] - 2, (7 + 5 * hs(d2[2], 5)) * k, d2[2] + 3, d2[2], jkC); }); g.restore(); if (!V.calmN) for (i = 0; i < (V.lite ? 4 : 9); i++) { var q = (t * 0.3 + hs(i, 7)) % 1; G.soft(g, x + (hs(i, 9) - 0.5) * 130 + 8 * sin(q * 5 + i), y - 76 * q, 12 + 20 * q, '#d8c4a0', 0.42 * a * (1 - q) * Math.min(1, q * 6), 0.8); }
} });
kind('a5gw_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 산성 가운데의 깊은 금과 흙먼지
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, hot = 1 - u01((t - 0.7) / 2.3); y += 8; B.crk(g, x, y, 84, 351, 0.95 * a, hot, '#ffae3a', GW.l, { n: 9, r0: V.calmN ? 1 : out(u01(t / 0.13)) }); G.glow(g, x, y, 50, '#ffae3a', 0.35 * hot, 0.5); if (!V.calmN) for (i = 0; i < (V.lite ? 4 : 10); i++) { var q = (t * 0.28 + hs(i, 7)) % 1; G.soft(g, x + (hs(i, 9) - 0.5) * 110 + 8 * sin(q * 5 + i), y - 92 * q, 12 + 21 * q, '#dcc8a4', 0.44 * a * (1 - q) * Math.min(1, q * 6), 0.8); }
} });
kind('a5ay_tide', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 튀어 오른 물방울이 빛나며 내리고, 작은 물고기가 웅덩이에서 뛰어오른다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2.5) * u01((p.dur - t) / 1), i, S2 = B.scr(V); for (i = 0; i < (V.lite ? 9 : 24); i++) { var q = (t * (0.3 + 0.2 * hs(i, 3)) + hs(i, 5)) % 1, X = S2.x0 + S2.w * hs(i, 7) + 5 * sin(t * 2 + i), Y = S2.y0 + (y + 40 - S2.y0) * q * q, al = a * Math.min(1, q * 7, (1 - q) * 5); if (i % 4 === 0) { G.flare(g, X, Y, 8, '#ffffff', al, t * 2 + i); continue; } g.save(); g.globalAlpha *= al; g.fillStyle = AY5.b; g.beginPath(); g.moveTo(X, Y - 8); g.quadraticCurveTo(X + 4.4, Y, X, Y + 3); g.quadraticCurveTo(X - 4.4, Y, X, Y - 8); g.fill(); g.fillStyle = '#bff0ff'; g.beginPath(); g.ellipse(X - 0.8, Y - 0.6, 1.3, 2.2, 0, 0, TAU); g.fill(); g.restore(); } for (i = 0; i < 4; i++) { var t1 = (t - 0.7 - i * 0.62) / 0.7; if (t1 <= 0 || t1 >= 1) continue; var s = i % 2 ? -1 : 1, fx = x + (hs(i, 9) - 0.5) * 60 + s * 30 * (t1 - 0.5), fy = y + 9 - 46 * 4 * t1 * (1 - t1); g.save(); g.globalAlpha *= a; g.translate(fx, fy); g.scale(s, 1); g.rotate(-1.1 + 2.2 * t1); B.rib(g, [[-9, 0], [0, 0], [10, 0]], function (z) { return 4.4 * sin(PI * (0.06 + 0.84 * z)); }, [AY5.k, '#8ac0e0', '#ffffff'], 1); B.rib(g, [[-8, 0], [-15, -5]], function (z) { return 1 + 2 * z; }, [AY5.k, '#8ac0e0', null], 1); B.rib(g, [[-8, 0], [-15, 5]], function (z) { return 1 + 2 * z; }, [AY5.k, '#8ac0e0', null], 1); g.fillStyle = AY5.k; g.beginPath(); g.arc(6, -1, 1.1, 0, TAU); g.fill(); g.restore(); }
} });
kind('a5jp_trail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 팬 땅과 금, 박힌 바위들, 피어오르는 흙먼지
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, hot = 1 - u01((t - 0.6) / 2.2), C = ['#261b30', '#7a80a4', '#dce6f4', '#4a4e70']; y += 7; G.soft(g, x, y, 62, '#140e08', 0.75 * a, 0.5); G.glow(g, x, y, 56, p.col, 0.3 * hot, 0.5); B.crk(g, x, y, 86, 341, 0.95 * a, hot, p.col, '#ffffff', { n: 9, r0: V.calmN ? 1 : out(u01(t / 0.13)) }); g.save(); g.globalAlpha *= a; for (i = 0; i < 8; i++) { var an = -PI + (i + 0.5) / 8 * TAU, d = 20 + 30 * hs(i, 3); B.rock(g, x + cos(an) * d, y + sin(an) * d * 0.48 - 2, 7 + 6 * hs(i, 5), i + 2, i, C); } g.restore(); if (V.calmN) return; for (i = 0; i < (V.lite ? 4 : 9); i++) { var q = (t * 0.3 + hs(i, 7)) % 1; G.soft(g, x + (hs(i, 9) - 0.5) * 120 + 8 * sin(q * 5 + i), y - 88 * q, 11 + 20 * q, '#dcc8a4', 0.42 * a * (1 - q) * Math.min(1, q * 6), 0.8); } for (i = 0; i < 9; i++) { q = (t * 0.25 + hs(i, 2)) % 1; var X = x + (hs(i, 4) - 0.5) * 170 + 14 * sin(t * 2 + i), Y = y - 130 + 150 * q; B.rib(g, B.tr(function (u) { return [X + 11 * u, Y + 3 * sin(u * 5 + t * 5 + i)]; }, 0, 1, 6), function (z) { return 2.4 * sin(PI * z) + 0.3; }, ['#261b30', i % 2 ? '#ec392c' : '#fff4bb', null], a * Math.min(1, t * 2, q * 7, (1 - q) * 5)); }
} });







})();
