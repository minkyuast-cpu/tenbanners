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

// ── 장영실: 벌집 화차의 심지부터 땅에 박히는 대신기전까지 ──
var jyInk = '#211727', jyRed = '#dc3926', jyFire = '#ff7823', jyGold = '#ffbf43', jyLit = '#fff6b0';
function jyBox(g, c, x, y, w, h) {
  g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h);
}
// 체력 막대 뒤에 수레를 놓는다. 수레가 멈추면 심지 끝 불이 포구로 옮겨 붙는다.
kind('jy_cart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var r = jyBox, t = f * p.dur, a = fade(f, 0.08, 0.23), back = 0, lit = 0, i, j, q, u;
  for (i = 0; i < p.fire.length; i++) {
    q = t - p.fire[i];
    if (q < -0.2 || q > 0.22) continue;
    if (q >= 0) back = Math.max(back, 1 - out(q / 0.22));
    if (q < 0.08) lit = Math.max(lit, 1 - Math.abs(q) / 0.2);
  }
  // 8.9.33 다시 그림 (붓의 결): 네모로 찍던 화차를 부드러운 꼴로. 바퀴 둘, 나무 틀, 비스듬히 세운 벌집 발사틀 (구멍 열두 개), 쇠테와 금빛 모서리
  var G = K.G, R2 = 5.6; g.translate(x, y - 1); g.scale(p.s * 1.25, 1.25);
  g.translate(V.calmN ? 0 : -(12 * (1 - out(u01(t / 0.23))) + 3 * back), 0); g.lineJoin = 'round';
  if (G) G.shadow(g, 0, 4, 14, 0.4 * a);
  g.globalAlpha *= a;
  g.fillStyle = jyInk; g.fillRect(-13.6, -2.6, 25.2, 6.2); g.fillStyle = '#ac4820'; g.fillRect(-12.6, -1.6, 23.2, 4.2); g.fillStyle = jyGold; g.fillRect(-12.6, -1.6, 23.2, 1.2);      // 수레 바닥
  g.save(); g.translate(2, -2); g.rotate(-0.42);      // 발사틀
  g.fillStyle = jyInk; g.fillRect(-9.4, -12.4, 18.8, 13.8); g.fillStyle = '#9d3025'; g.fillRect(-8.4, -11.4, 16.8, 11.8); g.fillStyle = '#bd6024'; g.fillRect(-8.4, -11.4, 16.8, 3.4); g.fillStyle = jyGold; g.fillRect(-8.4, -11.4, 16.8, 1.1); g.fillRect(-8.4, -0.8, 16.8, 1.2);
  for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) { g.fillStyle = jyGold; g.beginPath(); g.arc(-5.6 + 3.8 * i, -7.8 + 3.2 * j, 1.5, 0, TAU); g.fill(); g.fillStyle = lit > 0.8 ? jyFire : jyInk; g.beginPath(); g.arc(-5.6 + 3.8 * i, -7.8 + 3.2 * j, 1, 0, TAU); g.fill(); }
  if (lit > 0 && G) { G.glow(g, 10, -6, 9 * lit, jyFire, 0.7 * lit); G.glow(g, 10, -6, 4 * lit, jyLit, 0.8 * lit); if (!V.calmN && !V.lite) G.sparks(g, 10, -6, 1 - lit, 5, jyLit, { n: 4, r: 10, up: 0.6, len: 3 }); }      // 포구의 불
  g.restore();
  for (i = -7; i <= 7; i += 14) {      // 바퀴: 쇠테, 나무 살 여섯, 금빛 굴대
    g.fillStyle = jyInk; g.beginPath(); g.arc(i, 3, R2 + 1.2, 0, TAU); g.fill(); g.fillStyle = '#bb592a'; g.beginPath(); g.arc(i, 3, R2, 0, TAU); g.fill(); g.fillStyle = jyInk; g.beginPath(); g.arc(i, 3, R2 - 1.6, 0, TAU); g.fill();
    g.strokeStyle = '#ac4820'; g.lineWidth = 1.1; g.beginPath(); for (j = 0; j < 3; j++) { q = j / 3 * PI + (V.calmN ? 0 : t * 4 * (1 - u01(t / 0.23))); g.moveTo(i + cos(q) * (R2 - 1.2), 3 + sin(q) * (R2 - 1.2)); g.lineTo(i - cos(q) * (R2 - 1.2), 3 - sin(q) * (R2 - 1.2)); } g.stroke();
    g.fillStyle = jyGold; g.beginPath(); g.arc(i, 3, 1.6, 0, TAU); g.fill(); g.strokeStyle = jyGold; g.lineWidth = 0.8; g.beginPath(); g.arc(i, 3, R2 - 0.3, PI * 1.1, PI * 1.9); g.stroke(); }
} });
kind('jy_fan', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.stop) return;
  var r = jyBox, big = p.giant, n = big ? 1 : V.calmN || p.lean ? 3 : 6, i, j;
  for (i = 0; i < n; i++) {
    var k = big ? 0 : i / (n - 1) - 0.5, delay = Math.abs(k) * 0.24;
    var u = u01((f - delay) / (1 - delay));
    if (!u) continue;
    // 포구에선 벌어지고, 꼭대기를 지나면 한 줄씩 속도를 올려 내리꽂힌다.
    var sx = p.sx + k * 9, sy = p.sy, dx = x + k * 48 - sx, dy = y - sy + (big ? 0 : i % 2 ? 6 : -6);
    var bow = k * 54, h = (V.calmN ? 42 : 115) + Math.max(-36, -dy) + k * 34;
    var bx = sx + dx * u + bow * u * (1 - u), by = sy + dy * u - h * u * (1 - u);
    var angle = Math.atan2(dy - h * (1 - 2 * u), dx + bow * (1 - 2 * u));
    g.save(); g.translate(Math.round(bx), Math.round(by)); g.rotate(angle);
    g.globalAlpha = u01(u * 8) * (V.calmN ? 0.76 : 1) * (big ? 1 : 1 - u01((u - 0.78) * 3));
    var G2 = K.G; g.lineJoin = 'round';      // 8.9.33 다시 그림: 불꼬리를 끄는 신기전 (작은 화살은 약통과 살촉, 대신기전은 붉은 약통과 넓은 쇠촉)
    if (big) {
      g.scale(Math.min(1, u * 3) * 1.15, Math.min(1, u * 3) * 1.15);
      if (G2 && !V.calmN) { G2.streak(g, -40, 0, -19, 0, 6, jyRed, 0.8); G2.streak(g, -34, 0, -19, 0, 3.4, jyFire, 0.9); G2.streak(g, -28, 0, -19, 0, 1.4, jyLit, 0.9); G2.glow(g, -21, 0, 8, jyFire, 0.6); }
      g.fillStyle = jyInk; g.fillRect(-20, -4.2, 19, 8.4); g.fillStyle = jyRed; g.fillRect(-19, -3.2, 17, 6.4); g.fillStyle = '#ff7a5a'; g.fillRect(-19, -3.2, 17, 1.6); g.fillStyle = jyGold; g.fillRect(-12, -3.2, 2.2, 6.4); g.fillRect(-19, -3.2, 2.2, 6.4);
      g.beginPath(); g.moveTo(-2, -6.4); g.lineTo(9, 0); g.lineTo(-2, 6.4); g.lineTo(0.6, 0); g.closePath(); g.strokeStyle = jyInk; g.lineWidth = 1.8; g.stroke(); g.fillStyle = '#95c1cd'; g.fill(); g.fillStyle = '#fffcec'; g.beginPath(); g.moveTo(-1.4, -5); g.lineTo(7.4, -0.4); g.lineTo(0.8, -0.4); g.fill();
    } else {
      g.scale(1.5, 1.5);
      if (G2 && !V.calmN) { G2.streak(g, -17, 0, -6, 0, 2.6, jyRed, 0.8); G2.streak(g, -13, 0, -6, 0, 1.4, jyFire, 0.9); G2.streak(g, -10, 0, -6, 0, 0.6, jyLit, 0.9); }
      g.strokeStyle = '#7a4a20'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(1, 0); g.stroke(); g.strokeStyle = jyLit; g.lineWidth = 0.6; g.beginPath(); g.moveTo(-8, -0.3); g.lineTo(1, -0.3); g.stroke();      // 살대
      g.fillStyle = jyInk; g.fillRect(-7, -1.6, 4.6, 3.2); g.fillStyle = jyRed; g.fillRect(-6.5, -1.1, 3.6, 2.2); g.fillStyle = jyGold; g.fillRect(-6.5, -1.1, 3.6, 0.7);      // 약통
      g.beginPath(); g.moveTo(0.4, -2.2); g.lineTo(4.6, 0); g.lineTo(0.4, 2.2); g.closePath(); g.fillStyle = jyInk; g.fill(); g.fillStyle = '#e8f4ff'; g.beginPath(); g.moveTo(1, -1.4); g.lineTo(3.6, 0); g.lineTo(1, 1.4); g.fill();      // 살촉
    }
    g.restore();
  }
} });
kind('jy_hit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.33 다시 그림: 꽂힌 자리마다 작은 불과 섬광. 대신기전은 한가운데에서 갈라져 불기둥이 둥글게 번진다
  var G = K.G, i, q, u = out(f), n = p.lean || V.calmN ? 6 : 10, a = fade(f, 0.06, 0.6); if (!G) return;
  g.globalAlpha *= a;
  for (i = 0; i < p.pts.length; i++) { q = p.pts[i]; G.soft(g, q[0], q[1] + 2, 11, '#140806', 0.6, 0.5);
    if (!V.calmN) G.fire(g, q[0], q[1] + 3, 8, 16 * (1 - f * 0.6), time, i + 3, 1); if (f < 0.4) G.flare(g, q[0], q[1] - 6, 8 * (1 - f), jyLit, (1 - f / 0.4) * 0.85, i);
    G.ring(g, q[0], q[1] + 3, 3 + 13 * u, jyGold, (1 - f) * (1 - f), { w: 1.8 }); }
  if (!p.giant) return;
  var l = 1 - f, d = V.calmN ? 22 : u * 37;
  G.soft(g, x, y + 2, 34, '#140806', 0.7, 0.5); G.crack(g, x, y + 2, 12 + 20 * u, 5, 1, jyFire);
  for (i = 0; i < n; i++) { q = TAU * i / n; if (!V.calmN) G.fire(g, x + cos(q) * d, y + sin(q) * d * 0.54 + 3, 10, l * (i % 2 ? 20 : 34), time, i + 7, Math.min(1, l * 1.6)); else G.glow(g, x + cos(q) * d, y + sin(q) * d * 0.54, 8, jyFire, 0.6); }
  if (!V.lite && !V.calmN && f < 0.6) G.debris(g, x, y, f / 0.6, 9, '#8a4a2a', { n: 10, r: 40, h: 26, s: 2.8, dark: jyInk });
} });
both('jangyeongsil', function (big) {
  return { motion: big ? '화차 셋으로 불화살 하늘 덮기' : '화차를 끌어와 불화살 쏘기',
    cast: function (c) { open(c, '#ff8a3a', 2.2, 'fire'); },
    mark: function (c, e) {
      var s = c.dx < -0.01 ? -1 : 1, beats = c.S.beats, i, carts = [], flight = 0.72;
      c.jy = [];
      for (i = big ? -1 : 0; i <= (big ? 1 : 0); i++) {
        var cart = { x: c.ux + s * 1.1, y: c.uy + i * 1.4, s: s, fire: [], dur: 2.15 };
        carts.push(cart); c.jy.push(c.fx('jy_cart', cart));
      }
      for (i = 0; i < beats.length; i++) {
        var from = carts[big ? (i === 3 ? 1 : i) : 0], fire = e.dur + beats[i] - beats[0] - flight;
        from.fire.push(fire);
        c.jy.push(c.fx('jy_fan', { x: c.cx, y: c.cy, sx: from.x * 16 + 8 + 4 * s, sy: from.y * 16,
          giant: big && i === 3, lean: c.lite, d: fire, dur: flight }));
      }
    },
    beat: function (c, i, last2) {
      var pts = [], giant = big && last2;
      c.hits(function (tx, ty) {
        pts.push([tx * 16 + 8, ty * 16 + 11]);
        c.burst(tx, ty - 0.2, ['#ffe8b0', '#ff8a3a', '#3a1a0a'], last2 ? 6 : 3, { spd: 50, up: 30, life: 0.4 });
      }, 8);
      c.fx('jy_hit', { x: c.cx, y: c.cy, pts: pts, giant: giant, lean: c.lite, dur: giant ? 0.56 : 0.27 });
      c.sfx(last2 ? 'boom' : 'emberPop').shake(last2 ? (big ? 0.34 : 0.2) : 0.08);
      if (giant) c.fx('shock', { x: c.cx, y: c.cy, r: 44, c: '#ff8a3a', c2: '#ffe8b0', w: 3, dur: 0.5 });
    },
    cancel: function (c) { if (c.jy) c.jy.forEach(function (p) { if (p) p.stop = true; }); } };
});

// ── 서산대사: 염주를 던져 펼치면 붉은 실이 팽팽해지고, 칼이 결계를 받친다. ──
var ssInk = '#201525', ssGold = '#ffc554', ssLight = '#fffad2', ssRed = '#da3330';
function ssBox(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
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
function ssStrand(g, R, lift, turn, n, size, swing) {
  var r = ssBox, d = Math.round(size / 2);
  g.save(); g.translate(0, -lift);
  g.beginPath(); g.ellipse(0, 0, R, R * 0.51, 0, 0, TAU);
  g.lineWidth = 3; g.strokeStyle = ssInk; g.stroke();
  g.lineWidth = 2; g.strokeStyle = ssRed; g.stroke();
  g.lineWidth = 1; g.strokeStyle = ssGold; g.stroke();
  for (var i = 0; i < n; i++) {
    var a = (i / n + 0.25) * TAU + turn, x = Math.round(cos(a) * R), y = Math.round(sin(a) * R * 0.51);
    if (!i && size > 8) {
      // 큰 알 아래 매듭, 세 갈래 술
      g.save(); g.translate(x, y + d - 1); g.rotate(swing);
      r(g, ssInk, -3, 0, 6, 7); r(g, ssRed, -2, 1, 4, 5); r(g, ssGold, -3, 2, 6, 2);
      for (var j = -1; j <= 1; j++) {
        r(g, '#841b39', j * 3 - 1, 5, 3, 6 - j * j);
        r(g, ssRed, j * 3 - 1, 5, 2, 5 - j * j); r(g, ssGold, j * 3, 6, 1, 2);
      }
      g.restore();
    }
    ssBead(g, x, y, size);
  }
  g.restore();
}
// 던진 줄 두 개가 서로 반대로 돌아 내려앉는다. 발동 박자에 바닥 그림으로 바꾼다.
kind('ss_throw', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.ss, w = DS.ultMotion.visibleCaster(V, a);
  if (!w || a.lock != null) return;
  var q = V.calmN ? 0.65 : u01(p.t / a.span), u = out(q), h = V.calmN ? 14 : 12 * (1 - q) + 24 * sin(PI * q);
  g.translate(w.x * 16 + 8, w.y * 16 + 12); g.imageSmoothingEnabled = false;
  g.globalAlpha = V.calmN ? 0.74 : 1;
  if (a.big) ssStrand(g, 14 + 34 * u, h, 1.3 * (q - 1), 16, Math.round(6 + u * 5), q - 1);
  ssStrand(g, 8 + (a.big ? 26 : 30) * u, a.big ? h * 0.46 : h, 1 - q, 12, Math.round(5 + u * (a.big ? 3 : 6)), 1 - q);
} });
function ssLive(a) {
  if (a.cut) return false;
  for (var i = 0; i < a.gifts.length; i++) {
    var h = a.gifts[i];
    if (!h.u.dead && h.u.buffs.ctr === h.b && h.b.t > 0) return true;
  }
  return false;
}
kind('ss_beads', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (!ssLive(p.ss)) return;
  var t = V.calmN ? 2 : p.t, big = p.ss.big, R = big ? 48 : 38, fadeOut = u01((p.dur - p.t) * 2);
  var jolt = sin(PI * u01(t / 0.31)), flare = 1 - u01(t / 1.3), rise = out(t / 0.31);
  var lean = DS.ultMotion.compact(V), t0 = V.calmN ? 0 : t;
  g.translate(x, y + 4); g.imageSmoothingEnabled = false;
  // 옥빛 막과 그 위에 비치는 칼빛
  g.beginPath(); g.ellipse(0, 0, R, R * (0.51 + 0.36 * rise), 0, PI, TAU);
  g.ellipse(0, 0, R, R * 0.51, 0, 0, PI);
  g.globalAlpha = fadeOut * (0.13 + 0.28 * flare); g.fillStyle = big ? '#41ffec' : ssGold; g.fill();
  g.globalAlpha = fadeOut * (0.52 + 0.48 * flare); g.strokeStyle = ssLight; g.lineWidth = 1 + 2 * flare; g.stroke();
  if (!lean && flare) for (var i = 0; i < 20; i++) {
    var ang = i * TAU / 20, d = R + 13 * rise, h = (i % 3 ? 8 : 16) * flare;
    ssBox(g, i % 2 ? ssLight : ssGold, d * cos(ang), d * sin(ang) * 0.5 - h, 2, h);
  }
  g.globalAlpha = fadeOut * (0.82 + 0.18 * flare);
  var swing = sin(t0 * 16) * flare * 0.46, turn = 0.12 * sin(t0 * 1.6);
  if (big) ssStrand(g, R, jolt * 10, turn, 16, Math.round(9 + 2 * flare), swing);
  ssStrand(g, big ? 34 : 38, jolt * 6, -turn, 12, Math.round((big ? 6 : 9) + 2 * flare), -swing);
} });
kind('ss_swords', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var a = p.ss, ready = a.lock == null, w = ready && DS.ultMotion.visibleCaster(V, a);
  if (ready ? !w : !ssLive(a)) return;
  var still = V.calmN, t = still ? 1 : ready ? p.t - a.span : V.gclk - a.lock;
  var fan = out((t + a.span) / a.span), settle = out(t / 0.4), lift = sin(PI * u01(t / 0.53));
  var lean = DS.ultMotion.compact(V), n = lean ? 6 : 10;
  g.translate((w ? w.x : a.x) * 16 + 8, (w ? w.y : a.y) * 16 + 12);
  g.imageSmoothingEnabled = false; g.globalAlpha = u01((p.dur - p.t) * 1.45) * (still ? 0.75 : 1);
  for (var i = 0; i < n; i++) {
    var angle = TAU * i / n, dx = cos(angle), dy = sin(angle), h = 1 - 0.25 * Math.abs(dy);
    g.save();
    g.translate(dx * (11 + 22 * fan + 8 * settle), dy * (8 + 13 * fan) - 4 * lift);
    g.rotate(dx * (0.13 + 0.53 * (1 - settle))); g.scale(1, h * (1 + 0.27 * lift));
    if (K.G && !still) K.G.glow(g, 0, -22, 10, '#aaffee', 0.35); ssSword(g);
    if (!lean) {
      var z = 2 + Math.round(4 * lift + 1.7 * sin(t * 8 + i));
      if (z > 2) { ssBox(g, ssGold, -2, -36, 5, 5); ssBox(g, ssLight, -1, -35, 3, 3); }
      ssBox(g, ssLight, -z, -34, z * 2 + 1, 1); ssBox(g, ssLight, 0, -34 - z, 1, z * 2);
    }
    g.restore();
  }
} });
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
  return { motion: big ? '두 겹 염주 결계와 승병을 세우기' : '염주를 던져 결계 치기',
    cast: function (c) {
      open(c, '#d8b87a', 1.2, 'chant');
      var a = DS.ultMotion.bindCast(c, 'ss', ssRead, { big: big, span: c.S.beats[0], gifts: [] });
      if (big) c.swords = c.fx('ss_swords', { x: c.ux, y: c.uy, ss: a, dur: a.span + 3 });
      c.toss = c.fx('ss_throw', { x: c.ux, y: c.uy, ss: a, dur: a.span + 0.12 });
    },
    beat: function (c) {
      var a = c.ss; a.x = c.ux; a.y = c.uy; a.lock = c.V.gclk;
      c.fx('ss_beads', { x: a.x, y: a.y, ss: a, dur: c.S.eff[2].dur });
      c.sfx('shieldUp').light(a.x, a.y, 50, ssLight, 0.5, 0.6);
    },
    cancel: function (c) {
      DS.ultMotion.cancelCast(c);
      if (c.swords) c.swords.t = c.swords.dur;
      if (c.toss) c.toss.t = c.toss.dur;
    } };
});

// ── 허준: 시전할 때와 전장에 남을 때 같은 옹기와 화로를 쓴다 ──
function hjBox(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); }
var hjInk = '#211627', hjGold = '#ffc551', hjMint = '#baff9b';
// 8.9.33 다시 그림 (붓의 결): 네모로 찍던 약탕관 · 김 · 약초 잎 · 책 더미를 부드러운 꼴로. 어두운 테 · 몸 · 밝은 면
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
kind('hj_leaf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu && V.vu[p.tid], calm = V.calmN, r = hjBox;
  if (w && (w.gone || w.u && w.u.dead)) return;
  g.translate(w ? w.x * 16 + 8 : x, (w ? w.y * 16 + 8 : y) - 14);
  g.globalAlpha = fade(f, 0.06, 0.36);
  if (!calm) g.translate(sin(f * 7 + p.sd) * 3, -10 * (1 - out(f)));
  g.lineJoin = 'round'; if (K.G) K.G.glow(g, 0, -4, 11, hjMint, 0.5);
  if (p.big) { g.strokeStyle = hjInk; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -12); g.stroke(); g.strokeStyle = hjGold; g.lineWidth = 1.2; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(0, -5); g.lineTo(0, -12); g.stroke(); if (K.G) K.G.flare(g, 0, -9, 6, '#fff8bc', 0.9, 0.2); }      // 각성: 금빛 침 한 대
  for (var i = -1; i <= 1; i += 2) { g.beginPath(); g.moveTo(0, -1.4); g.quadraticCurveTo(i * 3, -7.4, i * 7.4, -5.4); g.quadraticCurveTo(i * 5, -0.6, 0, -1.4); g.closePath(); g.strokeStyle = '#0d4936'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#53e876'; g.fill();
    g.fillStyle = hjMint; g.beginPath(); g.moveTo(i * 1, -2); g.quadraticCurveTo(i * 3.4, -5.6, i * 6, -4.8); g.quadraticCurveTo(i * 3.6, -3.4, i * 1, -2); g.fill(); }
} });
kind('hj_brew', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, q = calm ? 1 : out(u01(f * 5)), t = f * p.dur, beat = p.fire == null ? 0 : sin(PI * u01((t - p.fire) * 3));
  g.translate(x + p.s * p.gap, y + p.floor - (1 - q) * 6);
  g.scale(-p.s * p.size, p.size); g.globalAlpha = fade(f, 0.1, 0.25);
  g.save(); g.translate(0, -21); hjMist(g, calm ? 0 : t * 9, calm ? 13 : 8 + q * 10 + beat * 15, V.lite || calm ? 2 : 3); g.restore();
  hjPot(g, calm ? 0 : Math.round(beat * 4 + (1 + sin(t * 25)) * 0.6));
} });
kind('hj_books', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var r = hjBox, t = f * p.dur, calm = V.calmN, n = calm ? 25 : Math.min(25, Math.ceil(t * 30)), i, j;
  g.translate(x + p.gap * p.s, y + p.floor); g.scale(p.size, p.size); g.globalAlpha = fade(f, 0.08, 0.25);
  var covers = ['#da4e3f', '#267771', '#265696', '#b93a42', '#377988'], v; g.lineJoin = 'round'; g.lineCap = 'round';
  for (i = 0; i < n; i++) {      // 차례로 쌓이는 스물다섯 권: 표지와 종이 옆면, 금빛 책등
    var col = i % 5, u = col * 10 - 25; v = -4 - Math.floor(i / 5) * 4 - (col % 2) - (calm ? 0 : Math.max(0, 5 - (t * 30 - i) * 2));
    g.fillStyle = hjInk; g.fillRect(u - 0.4, v - 0.4, 10.8, 5.4); g.fillStyle = covers[col]; g.fillRect(u + 0.8, v + 0.7, 9.2, 3.4); g.fillStyle = '#ffe7ab'; g.fillRect(u + 3, v + 1.8, 6.6, 1.2); g.fillStyle = hjGold; g.fillRect(u + 0.8, v + 0.7, 1.3, 3.4);
  }
  if (!calm && p.fire != null) {      // 치료 박자에 붉은 책갈피가 화로 쪽으로 풀린다
    var q = out(u01((t - p.fire) * 3)), edge = 34 * q, ex = 0, ey = 3;
    g.strokeStyle = hjInk; g.lineWidth = 3.6; g.beginPath(); g.moveTo(0, 3); for (i = 0; i <= edge; i += 2) { ex = -i * p.s; ey = 4.4 + i * 0.15 + 5 * sin(i * 0.14); g.lineTo(ex, ey); } g.stroke(); g.strokeStyle = '#d24236'; g.lineWidth = 2.2; g.stroke(); g.strokeStyle = hjGold; g.lineWidth = 0.7; g.stroke();
    if (edge > 2 && !V.lite && K.G) K.G.flare(g, ex, ey, 6, '#fff8b6', 0.9, t * 6);
  }
  g.translate(0, calm ? -22 : -6 - 16 * out(u01(t / 0.8)));
  for (i = -1; i <= 1; i += 2) {      // 펼친 책: 양쪽으로 부푼 종이 (먹빛 테 · 푸른 표지 · 누런 종이), 왼쪽엔 약초 그림, 오른쪽엔 글 줄
    g.save(); g.scale(i, 1);
    g.beginPath(); g.moveTo(0, -15); g.quadraticCurveTo(12, -21, 24, -16); g.lineTo(24, 2); g.quadraticCurveTo(12, -3, 0, 3); g.closePath(); g.strokeStyle = hjInk; g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#2c6484'; g.fill();
    g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(11, -19.6, 22.6, -15); g.lineTo(22.6, 0); g.quadraticCurveTo(11, -4.4, 0, 1); g.closePath(); g.fillStyle = '#fff3bf'; g.fill();
    g.fillStyle = '#d69847'; g.beginPath(); g.moveTo(0, -0.6); g.quadraticCurveTo(11, -6, 22.6, -1.6); g.lineTo(22.6, 0); g.quadraticCurveTo(11, -4.4, 0, 1); g.fill();
    g.restore();
  }
  g.strokeStyle = '#945542'; g.lineWidth = 1; g.beginPath(); for (j = 0; j < 4; j++) { g.moveTo(6, -13.6 + j * 2.6 - 1.4); g.quadraticCurveTo(12, -16 + j * 2.6, 19 - j, -13.4 + j * 2.6 - 1); } g.stroke();      // 글 줄 (읽히는 글자 아님)
  g.strokeStyle = '#835630'; g.lineWidth = 1; g.beginPath(); g.moveTo(-12, -6); g.lineTo(-12, -14.6); g.stroke(); g.fillStyle = '#337956'; g.beginPath(); g.ellipse(-15, -11, 2.8, 1.5, 0.5, 0, TAU); g.fill(); g.fillStyle = '#60a337'; g.beginPath(); g.ellipse(-9, -12.6, 2.8, 1.5, -0.5, 0, TAU); g.fill(); g.fillStyle = '#d14329'; g.beginPath(); g.arc(-12, -15.6, 1.8, 0, TAU); g.fill();
  g.fillStyle = hjInk; g.fillRect(-1.6, -15, 3.2, 20); g.fillStyle = '#d24236'; g.fillRect(-1, -14, 2, 19); g.fillStyle = hjGold; g.fillRect(-1, 3, 2, 2);      // 책등과 책갈피
  if (calm || V.lite || V.fxK < 1) return;
  var ang = PI * u01((t * 2 % 1) * 1.5), width = cos(ang) * 21;
  if (Math.abs(width) >= 20.6) return;
  g.scale(width < 0 ? -1 : 1, 1); width = Math.abs(width);      // 넘어가는 한 장
  g.beginPath(); g.moveTo(0, -15); g.lineTo(width, -15 - sin(ang) * 10); g.lineTo(width, -1 - sin(ang) * 10); g.lineTo(0, 0); g.closePath(); g.strokeStyle = '#bf7d45'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#fffadf'; g.fill();
} });
both('heojun', function (big) {
  return { motion: big ? '책 더미 곁에서 약을 다섯 번 달이기' : '약탕관을 걸어 약 달이기',
    cast: function (c) { open(c, '#8ad08a', big ? 1.8 : 1.5, 'heal');
      // 넓은 쪽에 약상을 차리고, 그 자리에 부대가 있으면 체력 막대 뒤에 놓는다.
      var V = c.V, mid = (V.W / V.k || 192) / 2, dx = c.ux * 16 + 8 - (V.cam ? V.cam.x : 0) - mid, s = dx > 0 ? -1 : 1;
      var z = Math.min(1, (mid + Math.abs(dx)) / (big ? 97 : 72));
      // 위아래가 긴 본편에서는 줄지어 선 적의 뒷줄 밑으로 내려놓는다.
      var room = V.H / V.k + V.cam.y - c.uy * 16 - 6;
      var floor = room < 40 ? -12 : room > 100 ? (big ? 86 : 78) : 38;
      function place(key, gap, foot, w, h, size, dur) {
        var layer = 1;
        for (var id in V.vu) {
          var u = V.vu[id], row = (u.y - c.uy) * 16 - foot;
          if (u.dying < 0 && row > -h * z - 6 && row < 14 && Math.abs((u.x - c.ux) * 16 - s * gap * z) < w * z + 7) { layer = 0; break; }
        }
        return c.fx(key, { x: c.ux, y: c.uy, L: layer, s: s, gap: gap * z, floor: foot, size: size * z, dur: dur });
      }
      c.brew = place('hj_brew', big ? 31 : 40, big ? floor : floor - 10, big ? 20 : 25, big ? 25 : 34, big ? 1.08 : 1.4, big ? 2.2 : 1.2);
      if (big) c.books = place('hj_books', 63, floor - 20, 22, 37, 0.88, 2.2); },
    cancel: function (c) { if (c.brew) c.brew.t = c.brew.dur; if (c.books) c.books.t = c.books.dur; },
    beat: function (c) { if (c.brew) c.brew.fire = c.brew.t; if (c.books) c.books.fire = c.books.t;
      c.sfx('heal').light(c.ux, c.uy, 50, '#b8e8a8', 0.5, 0.8); (c.ids || []).slice(0, c.lite ? 4 : 8).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('hj_leaf', { x: q[0], y: q[1], tid: id, sd: j, big: big, dur: 1 }); }); } };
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

// ── 곽재우: 금실로 감친 옷단이 바람을 가르고 풀린 매듭만 길에 남는다 ──
var gjInk = '#500e30', gjRed = '#ed1638', gjFire = '#ff6040', gjGold = '#ffc051', gjIvory = '#fff9d6';
// 말머리에서 불어오는 바람을 거슬러 옷자락이 먼저 들린다. 각성의 네 줄기는 셋째에 한 점으로 모인다.
kind('gj_silk', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t - p.at, calm = V.calmN, lite = DS.ultMotion.compact(V), n = p.big ? 4 : 1, back = p.step === 1;
  var q = p.fin || calm ? 1 : u01(t / p.span), pull = !p.step ? u01(q * 3) : 1, run = !p.step ? u01((q - 0.32) / 0.68) : q;
  var d = p.len, tip = calm ? d : (d + 5) * run * (1.45 - 0.45 * run) - 5 * pull;
  var fadeOut = p.fin ? u01(t / 0.34) : 0, stride = lite ? 3 : 2;
  g.translate(Math.round(x), Math.round(y) + (p.big ? 16 : 11)); g.rotate(p.an);
  if (back) { g.translate(d, 0); g.scale(-1, 1); }
  g.globalAlpha = (calm ? 0.58 : 0.97) * (1 - fadeOut);
  for (var j = 0; j < n; j++) {
    var lane = p.big ? (j - 1.5) * 13 : 0, reach = p.big ? 42 : 56;
    var h = calm ? 0 : p.t * 18 + j, start = Math.max(-26, tip - reach) + (calm ? 0 : fadeOut * reach);
    // 8.9.33 다시 그림 (붓의 결): 네모를 줄지어 찍던 옷자락을 한 장의 부드러운 띠로. 먹빛 테 · 붉은 비단 · 금실 단 · 상아빛 끝
    var T = [], B = [], mid = [], k, tv = 0;
    for (k = tip; k >= start; k -= stride) {
      var u = u01(k / d), r = (tip - k) / reach, crest = sin(k * 0.145 + h);
      var a = lane * cos(u * PI) * pull * (p.step === 2 ? 1 - u : 1);
      var v = a + (p.big ? 2 : 7) * crest * (0.3 + r), w = Math.max(1, (p.big ? 5.4 : 9.6) * (1 - r) * (0.8 + 0.2 * crest));
      if (k === tip) tv = v; T.push([k, v - w / 2]); B.push([k, v + w / 2]); mid.push([k, v]);
    }
    if (T.length < 2) continue;
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); for (k = 0; k < T.length; k++) g.lineTo(T[k][0], T[k][1]); for (k = B.length - 1; k >= 0; k--) g.lineTo(B[k][0], B[k][1]); g.closePath();
    g.strokeStyle = gjInk; g.lineWidth = 2.4; g.stroke(); g.fillStyle = j % 2 ? gjFire : gjRed; g.fill();
    g.beginPath(); for (k = 0; k < mid.length; k++) g.lineTo(mid[k][0], mid[k][1]); for (k = B.length - 1; k >= 0; k--) g.lineTo(B[k][0], B[k][1]); g.closePath(); g.fillStyle = '#ac0935'; g.fill();      // 아래쪽 그늘
    g.strokeStyle = gjGold; g.lineWidth = 1.3; g.beginPath(); for (k = 0; k < T.length; k++) g.lineTo(T[k][0], T[k][1] + 0.7); g.stroke();      // 금실로 감친 단
    if (!lite) { g.strokeStyle = '#ff9863'; g.lineWidth = 0.8; g.beginPath(); for (k = 0; k < mid.length; k++) g.lineTo(mid[k][0], mid[k][1] + 0.6); g.stroke(); }
    if (K.G) { K.G.glow(g, tip + 3, tv, 11, gjFire, 0.7); K.G.flare(g, tip + 4, tv, 8, gjIvory, 0.9, 0.3); }      // 옷자락 끝의 불빛
  }
} });
// 길에 걸린 잔상은 한 칸에 한 올씩. 찢어진 두 끝이 서로 다른 박자로 들린다.
kind('gj_ghost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, lite = DS.ultMotion.compact(V), t = calm ? 0 : p.t;
  var loose = u01((t - 0.81 + p.sd * 0.055) * 1.6), h = t * 9 + p.sd * 1.7;
  g.translate(Math.round(x + p.s * (5 + loose * 8)), Math.round(y + 10 + sin(h) * 1.6));
  g.scale(p.s, 1); g.globalAlpha = fade(f, 0.12, 0.42) * (calm ? 0.68 : 0.95);
  var T = [], B = [], j, alp = 1 - loose * 0.8; g.lineJoin = 'round';      // 8.9.33: 길에 걸린 비단 자락도 부드러운 띠로. 풀릴수록 옅어진다
  for (j = 0; j < 12; j++) { var wave = sin(h + j * 0.4), top = j * (0.48 - wave * 0.38 + loose * 0.65), w = Math.min(5, j + 1, 12 - j); T.push([-j, top]); B.push([-j, top + w]); }
  g.globalAlpha *= alp; g.beginPath(); for (j = 0; j < 12; j++) g.lineTo(T[j][0], T[j][1]); for (j = 11; j >= 0; j--) g.lineTo(B[j][0], B[j][1]); g.closePath();
  g.strokeStyle = gjInk; g.lineWidth = 1.8; g.stroke(); g.fillStyle = gjRed; g.fill();
  g.strokeStyle = p.big ? gjGold : gjFire; g.lineWidth = 1; g.beginPath(); for (j = 0; j < 12; j++) g.lineTo(T[j][0], T[j][1] + 0.5); g.stroke();
  if (!lite) { g.strokeStyle = gjFire; g.lineWidth = 1; g.beginPath(); for (j = 2; j < 10; j++) { g.moveTo(-j, 3 + j * (1.05 + loose - sin(h - 0.4 * j) * 0.3)); g.lineTo(-j, 5.4 + j * (1.05 + loose - sin(h - 0.4 * j) * 0.3)); } g.stroke(); }      // 늘어진 올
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
// 벤 자리만 희게 벌어진다. 세 번 엇갈린 뒤엔 길 전체를 한 획으로 쓸어 낸다.
kind('gj_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var calm = V.calmN, q = calm ? 0.7 : out(f * 2), r = p.w, wide = p.fin, step = wide || V.lite ? 2 : 1;
  g.translate(Math.round(x), Math.round(y)); g.rotate(p.an);
  if (wide && cos(p.an) < 0) g.scale(1, -1);
  g.globalAlpha = u01((1 - f) * 1.6) * (calm ? 0.64 : 1);
  var T = [], B = [], j; g.lineJoin = 'round';      // 8.9.33: 벤 자리를 부드러운 초승달로. 붉은 날빛 · 금실 · 상아빛 심
  for (j = -r; j <= r; j += step) { var u = j / r, v = 1 - u * u, z = wide ? -5 + v * (9 + 14 * q) : u * p.s * 7 + v * (5 * q - 2), w = v * (wide ? 7 : 3.6) * (1 - f) + 0.4; T.push([j, z - w]); B.push([j, z + (wide ? 2 : 1)]); }
  g.beginPath(); for (j = 0; j < T.length; j++) g.lineTo(T[j][0], T[j][1]); for (j = B.length - 1; j >= 0; j--) g.lineTo(B[j][0], B[j][1]); g.closePath(); g.strokeStyle = gjInk; g.lineWidth = wide ? 2.4 : 1.6; g.stroke(); g.fillStyle = gjRed; g.fill();
  g.strokeStyle = gjGold; g.lineWidth = 1.2; g.beginPath(); for (j = 0; j < T.length; j++) g.lineTo(T[j][0], T[j][1] + 0.6); g.stroke();
  g.strokeStyle = gjIvory; g.lineWidth = wide ? 1.8 : 1; g.beginPath(); for (j = 0; j < B.length; j++) g.lineTo(B[j][0], B[j][1] - 0.6); g.stroke();
  if (K.G && !calm && f < 0.5) K.G.flare(g, 0, B[B.length >> 1][1] - 2, wide ? 12 : 7, gjIvory, (1 - f / 0.5) * 0.8, 0.5);
} });
both('gwakjaeu', function (big) { var beats = S('gwakjaeu', big).beats, L = last('gwakjaeu', big);
  return { motion: big ? '붉은 잔상 넷과 엇갈려 달리기' : '붉은 옷으로 줄을 가르며 달리기',
    cast: function (c) {
      open(c, '#e0283a', L + 1, 'swoosh');
      c.readBeat = gjRead;
      var end = c.tiles[c.tiles.length - 1], n = end ? Math.hypot(end[0] - c.ux, end[1] - c.uy) : c.dist;
      var a = c.gj = { cast: c.v && c.v.cast, pieces: [], len: Math.max(1, n) * 16, an: c.ang };
      a.silk = c.fx('gj_silk', { x: c.ux, y: c.uy, len: a.len, an: a.an, big: big, step: 0, at: 0, span: beats[0], dur: L + 0.4 });
      a.pieces.push(a.silk);
    },
    cancel: function (c) {
      if (!c.gj) return;
      DS.ultMotion.cancelPose(c, c.gj);
      c.gj.pieces.forEach(function (p) { if (p) p.t = p.dur; });
    },
    beat: function (c, i, fin) {
      var a = c.gj, p = a.silk, s = c.dx < -0.01 ? -1 : 1;
      if (p) { p.step = fin ? i : i + 1; p.at = p.t; p.fin = fin; if (!fin) p.span = beats[i + 1] - beats[i]; }
      c.sfx('slash').shake(fin ? 0.26 : 0.12);
      c.hits(function (tx, ty) {
        a.pieces.push(c.fx('gj_cut', { x: tx, y: ty, an: 0, w: 10, s: i % 2 ? s : -s, dur: fin ? 0.32 : 0.22 }));
      }, 8);
      if (!fin) return;
      if (big) a.pieces.push(c.fx('gj_cut', { x: c.cx, y: c.cy, L: Math.abs(c.dy) > 0.5 ? 0 : 1, an: a.an, w: Math.round(a.len / 2) + 8, fin: true, dur: 0.44 }));
      c.each(function (tx, ty, j) {
        a.pieces.push(c.fx('gj_ghost', { x: tx, y: ty, big: big, s: s, sd: j, d: j * 0.035, dur: 1.6 - j * 0.06 }));
      });
    } };
});

// ── 사명대사 (8.9.32 다듬기, 붓은 K.G): 발밑의 금빛 둘레, 박자마다 적에게 꽂히는 굵은 금빛 주먹 줄기와 맞은 자리의 섬광, 각성은 둘레를 돌던 큰 염주 알이 하나씩 날아가 친다. 끝의 바닥치기에 금빛 기둥이 서고 막아서는 고리가 남는다 ──
var SM5 = { y: '#ffd88a', o: '#c8843a', w: '#fff6dc', k: '#1e1208', b: '#5a3a20' };
kind('sm_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, A = p.at || [], R = 26, i, q, an, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.5) : 1, up = V.calmN ? 1 : out(u01(t / 0.25)), n = 12; y += 4;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); G.soft(g, x, y, R * 1.5 * up, SM5.k, 0.7, 0.5); G.glow(g, x, y, R * 1.3 * up, SM5.o, 0.35 * cool, 0.5); G.ring(g, x, y, R * up, SM5.y, 0.8 * cool, { w: 1.8 });
  for (i = 0; i < A.length; i++) { q = u01((t - A[i]) / 0.4); if (q < 1) G.ring(g, x, y, 8 + (R + 6) * out(q), i % 2 ? SM5.w : SM5.y, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); }
  if (p.big && !V.calmN) for (i = 0; i < (V.lite ? 6 : n); i++) { if (i < A.length * 2 && fin < 0) continue; an = i / n * TAU + time * 1.8; q = fin >= 0 ? 1 - u01(fin / 0.3) : up; if (q <= 0) continue; var bx = x + cos(an) * R * up, by = y + sin(an) * R * 0.5 * up - 8;      // 둘레를 도는 큰 염주 알 (친 만큼 줄어든다)
    g.fillStyle = SM5.k; g.beginPath(); g.arc(bx, by, 4.2 * q, 0, TAU); g.fill(); g.fillStyle = SM5.b; g.beginPath(); g.arc(bx, by, 3.3 * q, 0, TAU); g.fill(); g.fillStyle = SM5.y; g.beginPath(); g.arc(bx - 1, by - 1, 1.2 * q, 0, TAU); g.fill(); }
  if (fin >= 0) { if (fin < 0.6) { G.pillar(g, x, y, (p.big ? 24 : 18) * (1 - fin / 0.6), y - (V.cam.y - 14), SM5.o, 0.6 * (1 - fin / 0.6)); G.pillar(g, x, y, (p.big ? 14 : 10) * (1 - fin / 0.6), y - (V.cam.y - 14), SM5.y, 0.7 * (1 - fin / 0.6)); G.pillar(g, x, y, 3 * (1 - fin / 0.6), y - (V.cam.y - 14), SM5.w, 0.8 * (1 - fin / 0.6)); }
    for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y, 10 + 64 * out(q), i === 1 ? SM5.w : SM5.y, (1 - q) * (1 - q), { w: (7 - i * 2) * (1 - q) + 1 }); }
    G.crack(g, x, y, R * 1.2, 5, 0.9 * cool, SM5.y); if (!V.lite && !V.calmN) { if (fin < 0.6) G.debris(g, x, y, fin / 0.6, 7, SM5.b, { n: 10, r: 44, h: 24, s: 3, dark: SM5.k }); G.embers(g, x, y + 10, 70, 56, time, 5, SM5.y, 9, 0.8 * cool); }
    g.save(); g.translate(x, y - 10); g.globalAlpha *= 0.75 * cool * u01(fin / 0.3); g.strokeStyle = SM5.y; g.lineWidth = 2.2; g.beginPath(); g.ellipse(0, 0, 15, 19, 0, 0, TAU); g.stroke(); g.strokeStyle = SM5.w; g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, 12.4, 16.4, 0, 0, TAU); g.stroke(); g.restore(); }      // 막아서는 고리
} });
kind('sm_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 박자의 주먹 줄기들 (한 조각이 모두). 손은 그리지 않고 굵은 금빛 줄기와 섬광으로
  var G = K.G, P = p.pts || [], j, q = out(u01(f / 0.25)), hit = u01((f - 0.2) / 0.8), a = 1 - u01((f - 0.3) / 0.35); if (!G) return;
  for (j = 0; j < P.length; j++) { var ex = P[j][0], ey = P[j][1] - 8, sx = p.sx + (j % 2 ? 4 : -4), sy = p.sy, hx = sx + (ex - sx) * q, hy = sy + (ey - sy) * q, tx = sx + (ex - sx) * q * 0.35, ty = sy + (ey - sy) * q * 0.35;
    if (a > 0) { G.streak(g, tx, ty, hx, hy, p.fin ? 10 : 7, SM5.b, 0.8 * a); G.streak(g, tx, ty, hx, hy, p.fin ? 5 : 3.4, SM5.o, 0.95 * a); G.streak(g, tx, ty, hx, hy, 1.4, SM5.w, a);
      if (p.bead) { g.fillStyle = SM5.k; g.beginPath(); g.arc(hx, hy, 4.4, 0, TAU); g.fill(); g.fillStyle = SM5.b; g.beginPath(); g.arc(hx, hy, 3.4, 0, TAU); g.fill(); g.fillStyle = SM5.y; g.beginPath(); g.arc(hx - 1, hy - 1, 1.2, 0, TAU); g.fill(); } }
    if (f > 0.2) { var an2 = Math.atan2(ey - sy, ex - sx), ca2 = 1 - u01((hit - 0.45) / 0.55), L4 = (p.fin ? 15 : 10) * out(u01(hit / 0.3)); g.save(); g.translate(ex, ey); g.rotate(an2 + PI / 2); g.globalAlpha *= ca2; g.lineJoin = 'round';      // 손바닥이 밀고 간 자리의 금빛 초승달 (보통 붓)
      g.beginPath(); g.moveTo(-L4, 2.4); g.quadraticCurveTo(0, -8, L4, 2.4); g.quadraticCurveTo(0, -1.6, -L4, 2.4); g.closePath(); g.strokeStyle = SM5.k; g.lineWidth = 2.2; g.stroke(); g.fillStyle = SM5.o; g.fill(); g.beginPath(); g.moveTo(-L4 * 0.7, 0.6); g.quadraticCurveTo(0, -5.6, L4 * 0.7, 0.6); g.quadraticCurveTo(0, -3, -L4 * 0.7, 0.6); g.fillStyle = SM5.y; g.fill(); g.restore();
      if (j < 3) G.flare(g, ex, ey, (p.fin ? 8 : 6) * (1 - hit * 0.5), SM5.w, (1 - hit) * 0.7, j + p.i); if (j < 3) G.ring(g, ex, ey + 12, 4 + (p.fin ? 22 : 14) * out(hit), SM5.y, (1 - hit) * (1 - hit), { w: 2 }); if (!V.lite && !V.calmN && j < 4) G.sparks(g, ex, ey, hit, j + 3 + p.i * 7, SM5.y, { n: 4, r: 18, up: 0.7, len: 5 }); } }
} });
both('samyeong', function (big) { var Z = last('samyeong', big);
  return { motion: big ? '염주 알마다 주먹 몰아치기' : '맨주먹 세 번 몰아치고 막아서기',
    cast: function (c) { open(c, '#c8a060', Z + 0.6, 'qi'); c.smF = c.fx('sm_floor', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 2.8 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.smF) c.smF.t = c.smF.dur; },
    beat: function (c, i, last2) { var pts = []; c.hits(function (tx, ty) { if (pts.length < 6) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 6);
      if (c.smF) { c.smF.at.push(c.smF.t); if (last2) c.smF.fat = c.smF.t; }
      if (pts.length) c.fx('sm_fist', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, sx: c.ux * 16 + 8, sy: c.uy * 16 - 4, i: i, bead: big && !last2, fin: last2, d: -0.05, dur: last2 ? 0.7 : 0.45 });
      c.sfx(last2 ? 'slam' : 'punch').shake(last2 ? (big ? 0.44 : 0.32) : 0.14).stop(last2 ? 0.07 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 26);
      if (last2) c.boom('quakeHit').flash(SM5.w, 0.07).wash(SM5.y, 0.06, 0.7).light(c.ux, c.uy, 56, SM5.y, 0.7, 0.5); } };
});

// ── 장금: 칼질한 자리에서 소반을 차리고, 한 술씩 뜰 때마다 아군의 밥 김이 오른다 ──
var jgFood = ['#f45428','#9dda51','#ffbe37','#ef667c','#83ce57','#ff862c','#ffec88','#3db18a','#db452b'];
function jgOval(g, x, y, w, h, col, edge) {
  g.beginPath(); g.ellipse(x, y, w, h, 0, 0, TAU); g.fillStyle = col; g.fill();
  if (edge) { g.strokeStyle = edge; g.lineWidth = 0.7; g.stroke(); }
}
kind('jg_table', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = p.t, big = p.big, calm = V.calmN, beat = p.step, b = t - p.at, a = fade(f, 0.06, 0.15);
  var ink = '#351421', gold = '#ffdc7b', i, u, h, k, r = big ? 26 : 21;
  g.translate(x + p.sx, y + p.sy + (calm ? 0 : 6 * (1 - out(t * 4))));
  g.scale(0.92, 0.92);
  g.lineJoin = g.lineCap = 'round'; g.globalAlpha = a;
  jgOval(g, 0, 14, r, 4, 'rgba(36,15,13,.44)');
  jgOval(g, 0, 14, r * 0.8, 1.7, 'rgba(40,7,21,.42)');
  // 옻칠한 상의 굽은 다리와 놋쇠 테
  for (i = -1; i <= 1; i += 2) {
    g.save(); g.scale(i, 1); g.translate(r * 0.65, 0);
    g.beginPath(); g.moveTo(0, 4); g.bezierCurveTo(-4, 9, 3, 10, 0, 14); g.lineTo(2, 14);
    g.strokeStyle = ink; g.lineWidth = 4; g.stroke(); g.strokeStyle = '#bb5231'; g.lineWidth = 2; g.stroke();
    g.fillStyle = gold; g.fillRect(-0.8, 12, 3.6, 1); g.restore();
  }
  jgOval(g, 0, 2.8, r, 9, '#4e1322', ink);
  jgOval(g, 0, 1.8, r, 9, '#a33728');
  jgOval(g, 0, 0, r, 9, big ? '#ac2929' : '#b85c32', gold);
  jgOval(g, 0, 0, r - 2, 7.6, big ? '#7e1827' : '#763324', '#ed9657');
  if (beat < 0) {
    // 두 번 내리칠 때마다 도마 왼쪽으로 파가 한 쪽씩 튄다.
    u = u01(t * 2); h = calm ? 3 : 9 * Math.abs(sin(2 * PI * u));
    g.fillStyle = '#e7a461'; g.fillRect(-14, -5, 28, 10); g.fillStyle = '#ffdc92'; g.fillRect(-14, -5, 28, 8);
    g.fillStyle = '#eeb46a'; g.fillRect(-12, 1.8, 17, 0.5); g.fillRect(-9, -4, 20, 0.5);
    g.fillStyle = '#297139'; g.fillRect(-2, -3, 14, 4); g.fillStyle = '#9ed643'; g.fillRect(-2, -3, 14, 2.5);
    g.fillStyle = '#e5ff9f'; g.fillRect(-2, -3, 7, 1.5);
    for (i = 0; i < 3; i++) {
      k = u01(u * 2 - i + 0.65);
      if (k) jgOval(g, -3 - 4 * (i + k), -1 - (calm ? 0 : 6 * sin(k * PI)), 1.4, 2.1, '#e2ffb5', '#489740');
    }
    g.translate(0, -1 - h); g.rotate(h * 0.034);
    g.fillStyle = ink; g.fillRect(5, -8, 13, 3); g.fillStyle = gold; g.fillRect(8, -8, 2, 3);
    g.beginPath(); g.moveTo(-13, -8); g.lineTo(7, -8); g.lineTo(7, 0); g.quadraticCurveTo(-13, 2, -13, -8);
    g.fillStyle = '#b3ced9'; g.fill(); g.lineWidth = 0.8; g.strokeStyle = ink; g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-10, -2); g.quadraticCurveTo(-6, -0.5, 6, -1); g.stroke();
    return;
  }
  // 뒤의 네 접시는 첫 술, 앞의 다섯 접시는 두 번째 회복 때. 각성의 세 번째는 김이 금빛으로 바뀐다.
  for (i = 0; i < (big ? (beat ? 9 : 4) : 2); i++) {
    u = i < 4 ? i * 0.033 : (i - 4) * 0.03;
    k = calm || (beat && i < 4) || beat === 2 ? 1 : out((b - u) * 5);
    if (!k) continue;
    var dx = !big ? (i ? -13 : 13) : i < 4 ? (i < 2 ? -1 : 1) * (10 + i % 2 * 8) : (i - 6) * 8;
    var dy = (!big ? 0 : i < 4 ? i % 2 * 3 - 4 : 6 - Math.abs(i - 6) * 1.7) - 9 * (1 - k);
    jgOval(g, dx, dy, 3.7, 2.3, '#fffacc', ink);
    jgOval(g, dx, dy - 1, 3, 1.6, jgFood[i], '#ffdc88');
    g.fillStyle = '#fff6cd'; g.fillRect(dx - 1.6, dy - 2, 1.8, 0.8);
    if (!V.lite) { g.fillStyle = jgFood[(i + 3) % 9]; g.fillRect(dx + 0.8, dy - 1.8, 1.1, 1.2); }
  }
  k = calm ? 0 : sin(PI * u01(b * 3));
  g.translate(0, -1 - k * 2);
  // 청자 사발에 고봉밥, 숟가락이 사발 안에서 비스듬히 들린다.
  g.fillStyle = gold; g.fillRect(-3, 1, 6, 2);
  g.beginPath(); g.moveTo(-8, -5); g.bezierCurveTo(-7, 5, 7, 5, 8, -5); g.closePath();
  g.fillStyle = '#187172'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke();
  g.beginPath(); g.moveTo(-7, -5); g.quadraticCurveTo(-6, 4, 5, -1); g.lineTo(7, -5);
  g.fillStyle = '#61d3c1'; g.fill();
  jgOval(g, -3, -1.5, 2, 0.8, '#cbfff2');
  jgOval(g, 0, -5, 8.3, 2.6, '#38777b', gold);
  jgOval(g, 0, -6, 7, 3.2, '#fff0cf');
  jgOval(g, -1, -7.5, 5.4, 2.4, '#ffffff');
  if (!V.lite) {
    g.fillStyle = '#eeddbf';
    for (i = 0; i < 5; i++) g.fillRect(i * 2 - 5, -7 + sin(i * 5), 1, 0.7);
  }
  u = calm ? 0.65 : sin(PI * u01(b * 2.2)); h = -6 - u * 7;
  g.beginPath(); g.moveTo(4 + u * 4, h); g.lineTo(16 + u * 3, h - 10 + u * 5);
  g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke(); g.strokeStyle = gold; g.lineWidth = 1.4; g.stroke();
  jgOval(g, 4 + u * 4, h, 3.2, 1.6, '#e19335', '#fff6c6');
  if (u > 0.1) jgOval(g, 4 + u * 4, h - 1, 2.6, 1.4, '#ffffff');
  g.globalAlpha = a * 0.8; h = calm ? 10 : 10 + 7 * k;
  for (i = -1; i <= 1; i += V.lite ? 2 : 1) {
    g.beginPath(); g.moveTo(i * 4, -9);
    var curl = calm ? 4 : 4 + sin(t * 8 + i) * 2;
    g.bezierCurveTo(i * 4 + curl, -13, i * 4 - curl, -7 - h, i * 5, -9 - h);
    g.bezierCurveTo(i * 4 - curl * 0.6, -7 - h, i * 4 + curl + 4, -12, i * 4, -9);
    g.fillStyle = beat === 2 ? gold : '#fffbe6'; g.fill();
  }
} });
// 회복한 이의 발치에만 작은 상을 놓고, 마지막 방어 증가는 금빛 방패로 보인다.
kind('jg_portion', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = V.vu && V.vu[p.tid]; if (!w || w.gone || w.dying >= 0) return;
  var a = fade(f, 0.14, 0.36), u = V.calmN ? 0.6 : out(f), guard = p.big && p.fin;
  var gold = '#ffdf78', fill = guard ? gold : '#8bffb8';
  g.translate(w.x * 16 + 6, w.y * 16 + 13); g.scale(0.72, 0.72);
  g.globalAlpha = a;
  g.fillStyle = '#551c1b'; g.fillRect(-5, 1, 1.4, 3.5); g.fillRect(3.6, 1, 1.4, 3.5);
  jgOval(g, 0, 0, 6, 1.7, '#912b26', gold);
  jgOval(g, 0, -1, 3.6, 2, '#49adac', '#313337');
  jgOval(g, 0, -2.6 - (1 - u) * 2, 3.6, 1.6, '#fffde4', gold);
  if (!guard && !p.heart) return;
  g.translate(9 + u * 3, -3 - u * 5); g.scale(0.6 + u * 0.3, 0.6 + u * 0.3);
  g.beginPath();
  if (guard) { g.moveTo(-4, -3); g.lineTo(0, -4.5); g.lineTo(4, -3); g.quadraticCurveTo(4, 2, 0, 4); g.quadraticCurveTo(-4, 2, -4, -3); }
  else { g.moveTo(0, 3); g.bezierCurveTo(-9, -2, -2, -6, 0, -2); g.bezierCurveTo(2, -6, 9, -2, 0, 3); }
  g.strokeStyle = guard ? '#803615' : '#164936'; g.lineWidth = 1.2; g.stroke(); g.fillStyle = fill; g.fill();
  g.fillStyle = '#ffffe7'; g.fillRect(-2.5, -2, 1.6, 1.5);
} });
both('janggeum', function (big) {
  return { motion: big ? '아홉 첩 반상을 차리기' : '아군마다 소반을 차리기',
    cast: function (c) {
      open(c, '#ffb07a', big ? 2.2 : 2, 'heal');
      // 아군과 숫자를 가리지 않게 덜 붐비는 쪽에 한 번만 자리를 잡는다.
      var V = c.V, sx = 28, sy = 25, best = Infinity;
      for (var j = 0; j < 4; j++) {
        var dx = j % 2 ? -28 : 28, dy = j < 2 ? 25 : -32, cost = j < 2 ? 0 : 4;
        var x = c.ux * 16 + 8 + dx, y = c.uy * 16 + 8 + dy;
        if (V.cam && (x - V.cam.x < 25 || x - V.cam.x > V.W / V.k - 25 || y - V.cam.y < 25 || y - V.cam.y > V.H / V.k - 17)) cost += 100;
        for (var id in V.vu) {
          var w = V.vu[id];
          if (!w.gone && Math.abs(w.x * 16 + 8 - x) < 29 && Math.abs(w.y * 16 + 5 - y) < 18) cost += w.u.side === c.u.side ? 3 : 1;
        }
        if (cost < best) { best = cost; sx = dx; sy = dy; }
      }
      c.soban = c.fx('jg_table', { x: c.ux, y: c.uy, big: big, step: -1, at: 0, sx: sx, sy: sy, dur: last('janggeum', big) + 0.68 });
    },
    beat: function (c, i, fin) {
      if (c.soban) { c.soban.step = i; c.soban.at = c.soban.t; }
      c.sfx('heal').light(c.ux, c.uy + 0.9, 34, big && fin ? '#ffdc80' : '#bdffb8', 0.32, 0.5);
      c.hits(function (x, y, n, w) {
        if (w.role !== 'shade') c.fx('jg_portion', { x: x, y: y, tid: w.id, big: big, fin: fin, heart: w.hp < w.mhp, dur: fin ? 0.64 : big ? 0.49 : 0.79 });
      }, c.lite ? 4 : 9);
    } };
});

// ── 정약용: 거중기 네 다리 뒤로 적이 숨지 않도록 틀은 땅에, 줄과 짐은 그 앞에 놓는다 ──
var jkInk = '#211626', jkGold = '#ffbd44', jkPale = '#fff4bb', jkJade = '#78ffdf', jkPrint = [];
// 8.9.33 다시 그림 (붓의 결): 점으로 새기던 거중기 틀과 성돌을 부드러운 꼴로. 틀은 네 배로 구워 두고 (43 × 56 칸) 그릴 때 줄여 쓴다.
function jkFrame(big) {
  var n = big ? 1 : 0;
  if (jkPrint[n]) return jkPrint[n];
  var cv = document.createElement('canvas'), g = cv.getContext('2d'), i, wood = big ? '#981c31' : '#92411f', lit = big ? '#ff6031' : '#f39642';
  cv.width = 172; cv.height = 224; g.scale(4, 4); g.translate(21.5, 0); g.lineJoin = 'round'; g.lineCap = 'round';
  for (var s = -1; s <= 1; s += 2) {
    g.save(); g.scale(s, 1);
    g.strokeStyle = jkInk; g.lineWidth = 3.4; g.beginPath(); g.moveTo(8, 6); g.lineTo(13.4, 47); g.stroke(); g.strokeStyle = '#824431'; g.lineWidth = 1.6; g.stroke();      // 안쪽 버팀대
    g.strokeStyle = jkInk; g.lineWidth = 5.6; g.beginPath(); g.moveTo(10.4, 6); g.lineTo(17.4, 47); g.stroke(); g.strokeStyle = wood; g.lineWidth = 3.6; g.stroke(); g.strokeStyle = lit; g.lineWidth = 1.1; g.beginPath(); g.moveTo(11.2, 6); g.lineTo(18, 46); g.stroke();      // 기둥
    for (i = 0; i < 4; i++) { var q = 0.14 + i * 0.24, bx = 10.4 + 7 * q, by = 6 + 41 * q; g.fillStyle = jkInk; g.fillRect(bx - 3, by - 1.4, 6.2, 2.8); g.fillStyle = jkGold; g.fillRect(bx - 2.4, by - 0.8, 5, 1.4); }      // 쇠띠
    g.fillStyle = jkInk; g.fillRect(10, 45.4, 11, 9); g.fillStyle = '#563448'; g.fillRect(11, 46.4, 9, 7); g.fillStyle = jkGold; g.fillRect(12, 47.4, 7, 1.2);      // 주춧돌
    g.fillStyle = jkInk; g.fillRect(-0.4, 2.6, 16, 6.8); g.fillStyle = '#88392a'; g.fillRect(0, 3.6, 15, 4.8); g.fillStyle = jkGold; g.fillRect(0, 3.6, 15, 1.2);      // 들보
    g.fillStyle = jkInk; g.fillRect(8, 1.6, 4.4, 8.8); g.fillStyle = jkGold; g.fillRect(9, 2.6, 2.4, 6.8); g.fillStyle = jkPale; g.fillRect(9, 3.4, 2.4, 2);
    if (big) { g.fillStyle = jkInk; g.fillRect(13, 6, 3.4, 10); g.fillStyle = '#f83622'; g.fillRect(13.6, 10.6, 2.2, 5); g.fillStyle = jkGold; g.fillRect(14, 7, 1.2, 4);      // 붉은 술
      g.fillStyle = jkInk; g.beginPath(); g.moveTo(-0.4, 3); g.quadraticCurveTo(9, 1.4, 19, -0.8); g.lineTo(19, 3.6); g.quadraticCurveTo(9, 6, -0.4, 7.6); g.closePath(); g.fill();      // 화성의 옥빛 처마
      g.fillStyle = '#168584'; g.beginPath(); g.moveTo(0, 3.8); g.quadraticCurveTo(9, 2.4, 18.2, 0.2); g.lineTo(18.2, 2.8); g.quadraticCurveTo(9, 5, 0, 6.6); g.closePath(); g.fill(); g.strokeStyle = jkJade; g.lineWidth = 0.9; g.beginPath(); g.moveTo(0, 4.2); g.quadraticCurveTo(9, 2.8, 18, 0.6); g.stroke(); }
    g.restore();
  }
  return jkPrint[n] = cv;
}
function jkStone(g, n) {      // 매달린 짐: 0 거친 바위 · 1 다듬은 성돌 · 2 여장 (성가퀴 돌). 어두운 테 · 돌빛 · 밝은 윗면, 줄을 무는 금빛 쇠
  var slate = '#646784', rim = '#e8f3e7', face = '#acb5c6', i; g.lineJoin = 'round';
  if (!n) { g.beginPath(); g.moveTo(-11, 0); g.lineTo(-8, -7); g.lineTo(-1, -9.4); g.lineTo(7, -7); g.lineTo(11, -1); g.lineTo(9, 6); g.lineTo(1, 8); g.lineTo(-8, 6); g.closePath(); g.strokeStyle = jkInk; g.lineWidth = 2.2; g.stroke(); g.fillStyle = slate; g.fill();
    g.fillStyle = face; g.beginPath(); g.moveTo(-9.4, -0.6); g.lineTo(-7, -6); g.lineTo(-1, -8.2); g.lineTo(6, -6); g.lineTo(2, -2); g.lineTo(-5, -1); g.fill(); g.fillStyle = rim; g.beginPath(); g.moveTo(-6.4, -5.6); g.lineTo(-1, -7.6); g.lineTo(3.4, -6.4); g.lineTo(-3, -4.6); g.fill();
    g.strokeStyle = '#46415b'; g.lineWidth = 1; g.beginPath(); g.moveTo(-2, -1.6); g.lineTo(0, 2); g.lineTo(-1, 6.6); g.moveTo(4, -1); g.lineTo(8, 2.6); g.stroke(); }
  else { g.fillStyle = jkInk; g.fillRect(-12.4, -6.4, 24.8, 12.8); g.fillStyle = slate; g.fillRect(-11.2, -5.2, 22.4, 10.4); g.fillStyle = face; g.fillRect(-11.2, -5.2, 22.4, 7); g.fillStyle = rim; g.fillRect(-11.2, -5.2, 22.4, 1.8);
    g.fillStyle = '#4c4762'; for (i = -7; i <= 7; i += 7) g.fillRect(i - 0.6, -3, 1.2, 7.6);
    if (n === 2) for (i = -7; i <= 7; i += 7) { g.fillStyle = jkInk; g.fillRect(i - 3.4, -10.6, 6.8, 5.6); g.fillStyle = face; g.fillRect(i - 2.4, -9.6, 4.8, 4.6); g.fillStyle = rim; g.fillRect(i - 2.4, -9.6, 4.8, 1.2); }
    g.fillStyle = jkInk; g.fillRect(-12.4, 2.4, 24.8, 3); g.fillStyle = n === 2 ? jkJade : jkGold; g.fillRect(-11.2, 3.2, 22.4, 1.2); }
  for (i = -6; i <= 6; i += 12) { g.fillStyle = '#4a2731'; g.fillRect(i - 1.4, -6.4, 3.2, 12.4); g.fillStyle = jkGold; g.fillRect(i - 0.5, -6, 1.4, 11.4); g.fillStyle = jkInk; g.beginPath(); g.arc(i + 0.2, 0.6, 2.8, 0, TAU); g.fill(); g.fillStyle = '#df6031'; g.beginPath(); g.arc(i + 0.2, 0.6, 1.7, 0, TAU); g.fill(); }
}
function jkRope(g,x,y,u,v,bend,col) {
  g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo((x+u)/2+bend,(y+v)/2+Math.abs(bend),u,v);
  g.lineWidth=2.3; g.strokeStyle=jkInk; g.stroke(); g.lineWidth=1.1; g.strokeStyle=col; g.stroke();
}
kind('jk_crane', { L: 1, ink: true, draw: function (g,p,f,time,V,x,y) {
  var a=p.rig, t=f*p.dur, calm=V.calmN, up=calm?1:out(t/0.25), h=Math.round(54*up);
  var s=p.side, ax=s*20, top=6-h, i, j;
  // 첫 충격으로 그림이 멈춰도 다음 성돌은 실제 두 번째 박자에 닿는다.
  var q=u01(1+(Math.max(t,V.gclk-a.at)-p.drop)/0.23);
  g.translate(x,y); g.imageSmoothingEnabled=true;
  g.globalAlpha=u01(t/0.11)*u01((p.dur-t)/0.26);
  if (!p.L) { g.drawImage(jkFrame(a.big),ax-21.5,top,43,h+2); return; }
  if (up===1) g.drawImage(jkFrame(a.big),0,0,172,40,ax-21.5,top,43,10);
  // 1타는 왼쪽 성돌, 2타는 여장. 줄을 당겨 안쪽으로 휘두른 뒤 정중앙에 놓는다.
  if (a.step < p.order) {
    var swing=calm?0:out(q), bx=Math.round(ax*(1-swing));
    var by=Math.round(top+24+(calm?0:4*(1-out((t-0.16)/0.36))+(h-30)*q*q));
    for (i=-1;i<=1;i+=2) {
      jkRope(g,ax+i*3,top+6,bx+i*6,by-5,0,jkGold);
      if (!calm && q>0.45 && !DS.ultMotion.compact(V)) {
        if (K.G) for (j=0;j<3;j++) K.G.streak(g,bx+i*(9+2*j),by-3*j-11*q-q*10,bx+i*(9+2*j),by-3*j-11*q,1.4,p.order===2?jkJade:jkPale,0.8);
      }
    }
    g.save(); g.translate(bx,by); jkStone(g,a.big?p.order:0); g.restore();
  }
  g.translate(ax,top+6);
  g.fillStyle=jkInk; g.beginPath(); g.arc(0,0,6.6,0,TAU); g.fill(); g.fillStyle=jkGold; g.beginPath(); g.arc(0,0,5.4,0,TAU); g.fill(); g.fillStyle='#572539'; g.beginPath(); g.arc(0,0,3.8,0,TAU); g.fill();      // 도르래
  g.strokeStyle=jkPale; g.lineWidth=1.1; g.beginPath(); for (i=0;i<2;i++) { var an=i*PI/2+(calm?0:(s||1)*(up*3+q*5+t*4)); g.moveTo(cos(an)*3.6,sin(an)*3.6); g.lineTo(-cos(an)*3.6,-sin(an)*3.6); } g.stroke();
  g.fillStyle=a.big?jkJade:jkGold; g.beginPath(); g.arc(0,0,1.3,0,TAU); g.fill();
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
kind('jk_hook', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var a=p.rig,t=f*p.dur,q=V.calmN?1:out((t-0.15)/0.25),taut=a.step>=0;
  if (!q) return;
  g.globalAlpha=fade(f,0.4,0.22);
  for (var i=0;i<a.ids.length;i++) {
    var w=V.vu[a.ids[i]];
    if (!w||w.gone||w.dying>=0||w.u.veil) continue;
    var tx=w.x*16+8, side=tx===x?(i%2?1:-1):tx>x?1:-1;
    var sx=x+(a.big?-side*20:side*3), sy=y-42, ex=Math.round(sx+(tx-sx)*q), ey=Math.round(sy+(w.y*16+5-sy)*q);
    jkRope(g,sx,sy,ex,ey,taut||V.calmN?0:side*10*sin(q*PI),taut?jkPale:a.big?jkJade:jkGold);
    g.save(); g.translate(ex,ey); g.scale(side,1);
    g.lineCap='round'; g.lineJoin='round'; g.strokeStyle=jkInk; g.lineWidth=3.6; g.beginPath(); g.moveTo(0,-3); g.lineTo(0,1.6); g.quadraticCurveTo(0.4,4.4,3,4); g.quadraticCurveTo(5,3.4,4.6,0.4); g.stroke(); g.strokeStyle='#eaf6ff'; g.lineWidth=1.6; g.stroke();      // 쇠갈고리
    g.fillStyle=jkInk; g.fillRect(-2.4,-5,4.8,3); g.fillStyle=jkGold; g.fillRect(-1.6,-4.4,3.2,1.6); g.restore();
  }
} });
kind('jk_land', { L:1, ink:true, draw:function (g,p,f,time,V,x,y) {
  var low=DS.ultMotion.compact(V), u=V.calmN?0.55:out(f), a=u01((1-f)/0.53), i,j;
  var r=p.fin?28:19, col=p.big&&p.fin?jkJade:jkGold;
  g.translate(x,y+4);
  if (!p.fin) { g.globalAlpha=a; g.save(); g.translate(0,-4); jkStone(g,1); g.restore(); }
  var G=K.G; if (!G) return;      // 8.9.33: 내려앉은 자리에 튀는 돌과 흙먼지를 붓으로
  g.globalAlpha=a; G.soft(g,0,0,r*1.1,'#140e0a',0.7,0.5); G.crack(g,0,0,8+r*0.8*u,5,1,col); 
  for (i=0;i<2;i++) { var q2=u01((f-i*0.12)/0.8); if (q2>0&&q2<1) G.ring(g,0,0,6+(r+14)*out(q2),i?jkPale:col,(1-q2)*(1-q2),{ w:(5-i*2)*(1-q2)+1 }); }
  if (f<0.3) G.flare(g,0,-6,(p.fin?13:9)*(1-f),jkPale,(1-f/0.3)*0.85,0.3);
  if (!V.calmN) { G.debris(g,0,0,f,7,'#939ab2',{ n:low?5:(p.fin?12:8),r:r*1.3,h:p.fin?28:18,s:3,dark:jkInk }); if (!low) for (i=-1;i<=1;i+=2) G.dust(g,i*r*0.7,2,f,i+4,0.5,0); }
  if (p.fin&&f<0.6) { G.pillar(g,0,0,(p.big?20:14)*(1-f/0.6),y+4-(V.cam.y-14),col,0.7*(1-f/0.6)); G.pillar(g,0,0,5*(1-f/0.6),y+4-(V.cam.y-14),jkPale,0.85*(1-f/0.6)); }
} });
both('jeongyakyong', function (big) { var Bt = S('jeongyakyong', big).beats;
  return { motion: big ? '거중기 둘로 끌어모아 성돌 떨어뜨리기' : '거중기로 끌어모아 바위 떨어뜨리기',
    cast: function (c) {
      var end=Bt[Bt.length-1];
      open(c, '#c8a46a', end+0.8, 'magic');
      var a=c.jk={x:Math.round(c.cx),y:Math.round(c.cy),cast:c.v&&c.v.cast,big:big,ids:[],step:-1,at:c.t0};
      c.jkParts=[];
      c.readBeat=jkPull;
      c.near(a.x,a.y,3,function (tx,ty,n,w) {
        if (!w.veil && w.role!=='boss' && !(w.fw>1||w.fh>1) && a.ids.length<4) a.ids.push(w.id);
      },24);
      c.jkParts.push(c.fx('jk_hook',{x:a.x,y:a.y,rig:a,dur:Bt[0]+0.27}));
      for (var i=1;i<Bt.length;i++) for (var j=0;j<=1;j++)
        c.jkParts.push(c.fx('jk_crane',{x:a.x,y:a.y,rig:a,L:j,side:big?(i===1?-1:1):0,order:i,drop:Bt[i],dur:end+0.37}));
    },
    cancel:function (c) {
      if (!c.jk) return;
      DS.ultMotion.cancelPose(c,c.jk);
      c.jkParts.forEach(function (p) { if (p) p.t=p.dur; });
    },
    beat: function (c, i, fin) {
      var a=c.jk; a.step=i;
      if (!i) { c.sfx('hook'); return; }
      c.boom('slam').shake(big&&fin?0.4:0.3).stop(0.05);
      if (!DS.ultMotion.compact(c.V)) c.light(a.x,a.y,fin?32:20,big&&fin?jkJade:jkGold,0.38,0.23);
      c.jkParts.push(c.fx('jk_land',{x:a.x,y:a.y,big:big,fin:fin,dur:fin?0.56:Bt[2]-Bt[1]}));
      c.jkParts.push(c.fx('crack',{x:a.x,y:a.y+0.3,r:26,c:'#4a3a2a',dur:1.2,battleOnly:true}));
    } };
});

// ── 정평구: 나무 날개를 펴고 성벽을 선회하는 비거 ──
(function () {
var G=K.G, M=DS.ultMotion, r=M.pen.rect, round=Math.round, heavySpan=0.33;
var ink='#261b30', wood='#8a4028', gold='#ffbc49', silk='#fff4bb', jade='#56f6dc', red='#ec392c';
// 날개 끝까지 이어지는 대나무 살. 오른쪽과 왼쪽이 따로 기울고 땅에도 같은 모양이 비친다.
// 8.9.33 다시 그림 (붓의 결): 네모로 찍던 비거와 돌을 부드러운 꼴로. 어두운 테 · 몸 · 밝은 면
function cart(g,big,t,bank,shadow,low) {      // 비거: 대나무 살을 댄 비단 날개 한 쌍 (끝은 붉고, 각성은 옥빛 살), 가운데의 나무 몸통과 붉은 돛대, 아래의 바구니
  var s,i,T,B; g.lineJoin='round'; g.lineCap='round';
  for (s=-1;s<=1;s+=2) {
    g.save(); g.scale(s,1); T=[]; B=[];
    for (i=0;i<9;i++) { var x=6+3.4*i, y=-3-i*(0.74+bank*s+0.43*sin(t*11)), h=10-i*i/10; T.push([x,y]); B.push([x+1.6,y+h+1]); }
    g.beginPath(); g.moveTo(4,-4); for (i=0;i<9;i++) g.lineTo(T[i][0],T[i][1]); g.lineTo(T[8][0]+4,T[8][1]+1); for (i=8;i>=0;i--) g.lineTo(B[i][0],B[i][1]); g.lineTo(4,9); g.closePath();
    if (shadow) { g.fillStyle=ink; g.fill(); g.restore(); continue; }
    g.strokeStyle=ink; g.lineWidth=2.2; g.stroke(); g.fillStyle=silk; g.fill();
    g.beginPath(); g.moveTo(T[6][0],T[6][1]); g.lineTo(T[8][0]+4,T[8][1]+1); g.lineTo(B[8][0],B[8][1]); g.lineTo(B[6][0],B[6][1]); g.closePath(); g.fillStyle=red; g.fill();      // 붉은 날개 끝
    g.beginPath(); for (i=0;i<9;i++) g.lineTo(B[i][0]-0.6,B[i][1]-2.4); for (i=8;i>=0;i--) g.lineTo(B[i][0],B[i][1]-0.6); g.closePath(); g.fillStyle=big?'#188e93':'#e37b2c'; g.fill();      // 아랫단
    g.strokeStyle=big?jade:wood; g.lineWidth=0.9; g.beginPath(); for (i=1;i<9;i+=big?1:2) { g.moveTo(T[i][0]+0.8,T[i][1]+1); g.lineTo(B[i][0]-0.4,B[i][1]-1); } g.stroke();      // 대나무 살
    g.strokeStyle=gold; g.lineWidth=1.6; g.beginPath(); g.moveTo(4,-3); for (i=0;i<9;i++) g.lineTo(T[i][0],T[i][1]+1); g.stroke();      // 날개 앞단
    if (big&&!low) { g.strokeStyle=red; g.lineWidth=2.2; g.beginPath(); for (i=0;i<6;i++) g.lineTo(T[8][0]+4+2*sin(t*9-i*0.88),B[8][1]-4+2.2*i); g.stroke(); g.strokeStyle=silk; g.lineWidth=0.7; g.stroke(); }      // 날개 끝의 붉은 띠
    g.restore();
  }
  if (shadow) { g.fillStyle=ink; g.beginPath(); g.ellipse(0,2,8,8,0,0,TAU); g.fill(); return; }
  g.beginPath(); g.moveTo(-7,-5); g.quadraticCurveTo(0,-8,7,-5); g.lineTo(9,4); g.quadraticCurveTo(0,10,-9,4); g.closePath(); g.strokeStyle=ink; g.lineWidth=2.2; g.stroke(); g.fillStyle=wood; g.fill();      // 몸통
  g.fillStyle='#b8623a'; g.beginPath(); g.moveTo(-6,-4.4); g.quadraticCurveTo(0,-6.6,6,-4.4); g.lineTo(6.6,-1); g.lineTo(-6.6,-1); g.fill(); g.fillStyle=gold; g.fillRect(-8,0,16,1.8); g.fillStyle='#de7432'; g.fillRect(-7,3,14,1);
  g.fillStyle=ink; g.fillRect(-2,-9,4,12); g.fillStyle=gold; g.fillRect(-0.7,-8,1.4,10); g.fillStyle=red; g.beginPath(); g.moveTo(-3.6,-10); g.lineTo(3.6,-10); g.lineTo(0,-6.4); g.fill();      // 돛대
  g.fillStyle=ink; g.beginPath(); g.arc(0,8,4.6,0,TAU); g.fill(); g.fillStyle=gold; g.beginPath(); g.arc(0,8,3.4,0,TAU); g.fill(); g.fillStyle=wood; g.beginPath(); g.arc(0,8,1.8,0,TAU); g.fill();      // 바구니의 고리
  g.fillStyle=big?jade:silk; g.fillRect(-1.6,-2,3.2,4.6);
}
function stone(g,x,y,size) {      // 떨어뜨리는 돌: 모난 바위 (어두운 테 · 돌빛 · 밝은 윗면). 큰 돌은 옥빛 줄이 돈다
  g.save(); g.translate(x,y); g.scale(size,size); g.lineJoin='round';
  g.beginPath(); g.moveTo(-5,0); g.lineTo(-3.6,-3.6); g.lineTo(0,-5); g.lineTo(3.6,-3.4); g.lineTo(5,0.4); g.lineTo(3,4); g.lineTo(-2,4.6); g.lineTo(-4.4,2.6); g.closePath(); g.strokeStyle=ink; g.lineWidth=1.8; g.stroke(); g.fillStyle='#515779'; g.fill();
  g.fillStyle='#8997bc'; g.beginPath(); g.moveTo(-4,-0.4); g.lineTo(-3,-3.2); g.lineTo(0,-4.2); g.lineTo(2.6,-3); g.lineTo(0.6,-0.8); g.fill(); g.fillStyle='#d4e0ee'; g.beginPath(); g.moveTo(-2.6,-2.8); g.lineTo(0,-3.8); g.lineTo(1.4,-3); g.lineTo(-1,-2); g.fill();
  if (size>1) { g.strokeStyle=jade; g.lineWidth=0.8; g.beginPath(); g.moveTo(-3.6,2.2); g.lineTo(0.4,2.8); g.lineTo(3.6,0.4); g.stroke(); }
  g.restore();
}
// 돌이 떠나는 순간의 수레 자리에서 출발한다. 예고가 끝날 때가 첫 타다.
function flight(a,t,calm) {
  if (calm) return [0,-39,0];
  var q=t*(a.big?4.5:3.2), up=out(t/0.7), exit=out((t-a.last+0.15)/0.75);
  return [round(a.dir*((a.big?16:11)*sin(q)-24*(1-up)+exit*24)),
    round(-18-(a.big?23:20)*up+3*cos(q)-exit*16),a.dir*0.42*cos(q)];
}
kind('jp_wing',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {
  var a=p.rig,t=V.gclk-a.at,calm=V.calmN,b=flight(a,t,calm),alpha=fade(f,0.11,0.22);
  if (a.cut||a.u.dead) return;
  if (!p.L) {
    if (a.big) {
      g.globalAlpha=alpha*0.8; g.lineJoin='round';      // 진주성의 성벽: 성가퀴가 이어진 돌담과 양 끝의 누각 (부드러운 꼴, 글자나 문양 없음)
      g.beginPath(); g.moveTo(x-38,y-7); g.lineTo(x-38,y-15); for (var i=-5;i<=5;i++) { var d=i*7+x; g.lineTo(d-3.5,y-15); g.lineTo(d-3.5,y-19); g.lineTo(d+1.5,y-19); g.lineTo(d+1.5,y-15); } g.lineTo(x+38,y-15); g.lineTo(x+38,y-7); g.closePath();
      g.strokeStyle=ink; g.lineWidth=2; g.stroke(); g.fillStyle='#556078'; g.fill(); g.fillStyle='#6183a5'; g.fillRect(x-37,y-15,74,3); g.fillStyle='#a4b3c2'; g.fillRect(x-37,y-12,74,1); g.fillStyle=jade; for (i=-5;i<=5;i++) g.fillRect(i*7+x-3,y-19,4,1);
      for (i=-1;i<=1;i+=2) { var tx=x+i*35; g.fillStyle=ink; g.fillRect(tx-4,y-25,8,8); g.fillStyle=red; g.fillRect(tx-3,y-24,6,6); g.fillStyle=gold; g.fillRect(tx-1,y-24,2,6); g.beginPath(); g.moveTo(tx-8,y-24.6); g.quadraticCurveTo(tx,y-31,tx+8,y-24.6); g.closePath(); g.fillStyle=ink; g.fill(); g.beginPath(); g.moveTo(tx-6.4,y-25.4); g.quadraticCurveTo(tx,y-30,tx+6.4,y-25.4); g.closePath(); g.fillStyle='#258e91'; g.fill(); }
    }
    g.globalAlpha=alpha*0.48; g.translate(x+b[0],y+4); g.scale(1,0.55);
    cart(g,a.big,calm?0:t,b[2],true); return;
  }
  g.globalAlpha=alpha; g.translate(x+b[0],y+b[1]);
  if (!M.compact(V)) G.glow(g,0,0,31,a.big?jade:gold,0.34,0.47);
  cart(g,a.big,calm?0:t,b[2],false,M.compact(V));
  if (a.big&&t<a.last-heavySpan&&a.step<a.n-1) {
    g.strokeStyle=gold; g.lineWidth=1.2; g.beginPath(); g.moveTo(-4.4,8); g.lineTo(-3,17); g.moveTo(4.4,8); g.lineTo(3,17); g.stroke(); stone(g,0,19,1.7);
    if (!M.compact(V)) G.flare(g,5,21,9,jade,u01((t-a.last+0.67)*3),0.13);
  }
} });
kind('jp_rock',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {
  var a=p.rig, calm=V.calmN;
  if (a.cut||a.u.dead||a.step>=p.i||V.gclk-a.at<p.release) return;
  var b=flight(a,p.release,calm), q=calm?0.68:u01((V.gclk-a.at-p.release)/p.span);
  var sx=x+b[0]+(p.heavy?0:p.side*12),sy=y+b[1]+(p.heavy?19:8);
  var dx=x+p.dx-sx,dy=y-sy,px=sx+q*dx,py=sy+q*q*dy;
  if (!calm) {
    var z=Math.max(0,q-0.53);
    G.streak(g,sx+dx*z,sy+dy*z*z,px,py,p.heavy?6:2.5,a.big?jade:gold,0.86);
  }
  stone(g,px,py,p.heavy?1.7:1);
} });
// 착지한 돌 대신 잘게 갈라진 조각만 남기고, 마지막 타에 먼지를 양옆으로 밀어낸다.
kind('jp_land',{L:1,ink:true,draw:function (g,p,f,time,V,x,y) {
  if (p.rig.cut) return;
  var calm=V.calmN,low=M.compact(V),R=p.fin?p.rig.big?36:26:13,col=p.rig.big?jade:gold;
  var q=calm?0.52:out(f),k=1-f;
  g.translate(x+p.dx,y+3);
  if (!low) G.puff(g,0,0,f,p.i,'#efbd81',0.64,{flat:true,r:R,s:11});
  if (p.fin&&!calm) {
    G.ring(g,0,0,R*q,col,k,{sq:0.36});
    G.lines(g,0,-2,4,R*1.25,12,5,col,k*k,0.75);
  }
  g.globalAlpha=u01(k*2.2);      // 8.9.33: 튀는 돌 조각과 흙을 붓으로
  G.soft(g,0,1,R*0.9,'#140e0a',0.6,0.5); G.crack(g,0,1,6+R*0.7*q,5,1,col); if (f<0.3) G.flare(g,0,-5,(p.fin?12:7)*(1-f),silk,(1-f/0.3)*0.85,0.3);
  if (!calm) G.debris(g,0,0,f,p.i+5,'#879ac1',{ n:low?4:(p.fin?12:6),r:R*1.2,h:p.fin?28:16,s:2.8,dark:ink });
  if (p.fin&&f<0.6) { G.pillar(g,0,1,(p.rig.big?20:14)*(1-f/0.6),y+4-(V.cam.y-14),col,0.7*(1-f/0.6)); G.pillar(g,0,1,5*(1-f/0.6),y+4-(V.cam.y-14),silk,0.85*(1-f/0.6)); }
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
      for (var j=0;j<2;j++) c.fx('jp_wing',{x:x,y:y,L:j,rig:a,dur:a.last+0.45});
      for (var i=0;i<n;i++) {
        var heavy=big&&i===n-1,side=i%2?1:-1,span=heavy?heavySpan:0.29,release=d+B[i]-span;
        a.drops[i]=i===n-1?0:side*(i<2?9:5);
        c.fx('jp_rock',{x:x,y:y,rig:a,i:i,side:side,dx:a.drops[i],heavy:heavy,release:release,span:span,d:release,dur:span+0.13});
      }
    },
    beat:function (c,i,fin) {
      var a=c.jp,x=round(c.cx),y=round(c.cy);
      a.step=i;
      c.fx('jp_land',{x:x,y:y,rig:a,i:i,dx:a.drops[i],fin:fin,dur:fin?0.62:0.27});
      c.sfx(fin?'slam':'hit').shake(fin?big?0.36:0.25:0.12);
      if (fin&&!M.compact(c.V)) c.light(c.ux,c.uy,46,'#f0e4c8',0.4,0.5);
    },
    cancel:function (c) {
      M.cancelCast(c);
      c.V.skfx.forEach(function (p) { if (p.rig===c.jp) p.t=p.dur; });
    } };
});
})();

// ── 안용복 (8.9.32 다듬기, 붓은 K.G): 줄을 따라 깔리는 젖은 바닷길, 그 위를 밀려가는 큰 물결 (어두운 밑 · 푸른 몸 · 흰 물마루) 과 고깃배, 맞은 자리의 물보라, 끝에는 줄 끝에서 솟는 물기둥. 각성은 뒤에 두 바위섬이 선다 ──
var AY5 = { d: '#0a2a44', b: '#2a7ac0', l: '#5ab0e8', w: '#eaf8ff', k: '#06121e' };
kind('ay_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 젖은 바닷길: 어두운 띠 위의 푸른 물과 흰 물결 줄. 끝난 뒤 천천히 마른다
  var G = K.G; if (!G) return; var t = p.t, n = Math.max(1, Math.round(p.len / 16)), i, k, ca = cos(p.a), sa = sin(p.a), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.9 ? 1 - u01((fin - 0.9) / 1.5) : 1, ex = x + ca * p.len, ey = y + 6 + sa * p.len; y += 6;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6);
  for (i = 0; i <= n; i++) { k = out(u01((t - i * 0.03) / 0.25)); G.soft(g, x + ca * i * 16, y + sa * i * 16, 15 * k, AY5.k, 0.7, 0.55); G.glow(g, x + ca * i * 16, y + sa * i * 16, 15 * k, AY5.b, 0.5 * cool, 0.5); }
  if (!V.calmN) for (i = 0; i < (V.lite ? 2 : 4); i++) { k = (time * 0.5 + i / 4) % 1; G.streak(g, x + ca * p.len * k - sa * 7 * (i % 2 ? 1 : -1), y + sa * p.len * k + ca * 3 * (i % 2 ? 1 : -1), x + ca * (p.len * k + 12) - sa * 7 * (i % 2 ? 1 : -1), y + sa * (p.len * k + 12) + ca * 3 * (i % 2 ? 1 : -1), 1.4, AY5.w, 0.6 * cool * sin(k * PI)); }
  if (fin >= 0) { if (fin < 0.65) { G.pillar(g, ex, ey, (p.big ? 32 : 22) * (1 - fin / 0.65), ey - (V.cam.y - 14), AY5.b, 0.8 * (1 - fin / 0.65)); G.pillar(g, ex, ey, (p.big ? 20 : 13) * (1 - fin / 0.65), ey - (V.cam.y - 14), AY5.l, 0.85 * (1 - fin / 0.65)); G.pillar(g, ex, ey, 6 * (1 - fin / 0.65), ey - (V.cam.y - 14), AY5.w, 0.9 * (1 - fin / 0.65)); }
    for (i = 0; i < 3; i++) { k = u01((fin - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, ex, ey, 10 + 64 * out(k), i === 1 ? AY5.w : AY5.l, (1 - k) * (1 - k), { w: (7 - i * 2) * (1 - k) + 1 }); }
    if (fin < 0.7) G.splash(g, ex, ey, p.big ? 34 : 24, fin / 0.7, 7, AY5.w, 0.95); if (!V.lite && !V.calmN) G.embers(g, ex, ey, 60, 70, time, 5, AY5.w, 8, 0.7 * cool); }
} });
kind('ay_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄을 따라 밀려가는 (p.back 이면 돌아오는) 큰 물결과 고깃배
  var G = K.G, q = p.back ? 1 - out(f) : out(f), d = p.len * q, a = fade(f, 0.1, 0.25), H = p.h, P = p.pts || [], i;
  frame(g, x, y + 2, p.a, function () { if (p.s < 0) g.scale(1, -1); g.globalAlpha *= a; g.lineJoin = 'round';
    g.fillStyle = AY5.d; g.beginPath(); g.moveTo(d - 40, 7); g.quadraticCurveTo(d - 14, -H - 3, d + 6, -H * 0.72 - 2); g.quadraticCurveTo(d + 14, -H * 0.3, d + 18, 7); g.fill();
    g.fillStyle = AY5.b; g.beginPath(); g.moveTo(d - 36, 6); g.quadraticCurveTo(d - 12, -H, d + 4, -H * 0.7); g.quadraticCurveTo(d + 10, -H * 0.3, d + 14, 6); g.fill();
    g.fillStyle = AY5.l; g.beginPath(); g.moveTo(d - 26, 6); g.quadraticCurveTo(d - 8, -H * 0.62, d + 2, -H * 0.5); g.quadraticCurveTo(d + 6, -H * 0.2, d + 8, 6); g.fill();
    g.strokeStyle = AY5.w; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(d - 14, -H * 0.86); g.quadraticCurveTo(d + 6, -H, d + 11, -H * 0.4); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.moveTo(d - 22, -H * 0.3); g.quadraticCurveTo(d - 8, -H * 0.5, d + 2, -H * 0.2); g.stroke();
    frame(g, d - 8, -H * 0.88, -0.2, function () { g.scale(1.25, p.s < 0 ? -1.25 : 1.25); g.fillStyle = AY5.k; g.beginPath(); g.moveTo(-9.4, -1); g.lineTo(9.4, -1); g.lineTo(6, 5.2); g.lineTo(-6, 5.2); g.fill(); g.fillRect(-1.4, -10.4, 2.8, 10); g.fillStyle = '#7a5030'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(5, 4); g.lineTo(-5, 4); g.fill(); g.fillStyle = '#b07a48'; g.fillRect(-7, 0, 14, 1.2);
      g.fillStyle = AY5.k; g.beginPath(); g.moveTo(0.4, -10.4); g.lineTo(7.6, -2.6); g.lineTo(0.4, -1.2); g.fill(); g.fillStyle = '#f4ecdc'; g.fillRect(-0.6, -9, 1.2, 9); g.beginPath(); g.moveTo(0.6, -9); g.lineTo(6, -3); g.lineTo(0.6, -2); g.fill(); }); });
  if (G) for (i = 0; i < P.length; i++) { var hit = u01((f - 0.15 - 0.05 * i) / 0.6); if (hit > 0 && hit < 1) { G.splash(g, P[i][0], P[i][1], p.fin ? 18 : 12, hit, i + 3, AY5.w, 0.9); G.ring(g, P[i][0], P[i][1] + 4, 4 + 14 * out(hit), AY5.l, (1 - hit) * (1 - hit), { w: 2 }); } }
} });
kind('ay_isles', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤에 솟은 두 바위섬: 어두운 테 · 짙은 바위 · 밝은 면, 발치의 흰 물거품
  var G = K.G, up = G && !V.calmN ? G.back(u01(f * p.dur / 0.35)) : 1, a = fade(f, 0.08, 0.25); g.globalAlpha *= a; g.lineJoin = 'round';
  [[-15, 30, 12], [13, 23, 10]].forEach(function (q, j) { var bx = x + q[0], by = y + 5, h = q[1] * up, w = q[2];
    g.beginPath(); g.moveTo(bx - w, by); g.lineTo(bx - w * 0.5, by - h * 0.55); g.lineTo(bx - 2, by - h); g.lineTo(bx + 3, by - h * 0.86); g.lineTo(bx + w * 0.6, by - h * 0.4); g.lineTo(bx + w, by); g.closePath(); g.strokeStyle = AY5.k; g.lineWidth = 2.4; g.stroke(); g.fillStyle = '#2c3c48'; g.fill();
    g.fillStyle = '#5a7080'; g.beginPath(); g.moveTo(bx - w * 0.5, by - h * 0.55); g.lineTo(bx - 2, by - h); g.lineTo(bx + 1, by - h * 0.5); g.lineTo(bx - 3, by); g.lineTo(bx - w, by); g.fill(); g.fillStyle = '#3a6a4a'; g.beginPath(); g.moveTo(bx - 4, by - h * 0.93); g.lineTo(bx - 2, by - h); g.lineTo(bx + 3, by - h * 0.86); g.lineTo(bx, by - h * 0.82); g.fill();
    if (G) { G.glow(g, bx, by + 1, w * 1.5, AY5.w, 0.5, 0.35); G.ring(g, bx, by + 1, w + 2 + 1.5 * sin(time * 3 + j), AY5.w, 0.7, { w: 1.4 }); } });
} });
both('anyongbok', function (big) { var Bt = S('anyongbok', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '두 바위섬 앞에서 물결과 큰 파도로 덮치기' : '고깃배를 태운 물결로 세 번 쓸기',
    cast: function (c) { open(c, '#5ab0e8', Z + 0.8, 'water'); if (big) c.fx('ay_isles', { x: c.ux - (c.dx < -0.01 ? -2 : 2), y: c.uy - 1, dur: Z + 0.8 }); c.ayS = c.fx('ay_sea', { x: c.ux, y: c.uy, a: c.ang, len: c.tiles.length * 16, big: big, dur: Z + 2.8 });
      if (!big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '우리 바다다!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.ayS) c.ayS.t = c.ayS.dur; },
    beat: function (c, i, last2) { var s = c.dx < -0.01 ? -1 : 1, huge = big && last2, pts = []; c.hits(function (tx, ty) { if (pts.length < 6) pts.push([tx * 16 + 8, ty * 16 + 4]); c.burst(tx, ty - 0.3, ['#eaf8ff', '#5ab0e8'], last2 ? 6 : 3, { spd: 50, up: 40, grav: 120, life: 0.5 }); }, 8);
      if (c.ayS && last2) c.ayS.fat = c.ayS.t + 0.18;
      c.fx('ay_wave', { x: c.ux, y: c.uy, a: c.ang, s: s, len: c.tiles.length * 16, back: !big && i === 1, h: huge ? 46 : last2 ? 32 : 24, pts: pts, fin: last2, dur: 0.6 });
      c.sfx('water').shake(last2 ? (huge ? 0.44 : 0.32) : 0.14).stop(last2 ? 0.06 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 28);
      if (last2) c.boom('slam').flash(AY5.w, 0.07).wash(AY5.l, 0.07, 0.7).light(c.cx, c.cy, 56, AY5.l, 0.7, 0.5); } };
});

// ── 권율 (8.9.32 다듬기, 붓은 K.G): 그을린 터 위에 흙먼지를 일으키며 솟는 낮은 돌담, 꼬리를 끌며 쏟아지는 큼직한 돌과 맞은 자리에 튀는 흙, 마지막 돌무더기에는 흙먼지 기둥이 서고 금이 남는다 ──
var GW = { s: '#a89478', d: '#6a5a44', l: '#e6d8b8', k: '#1e1810', y: '#ffe4a8' };
kind('gw_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 겨눈 칸 둘레의 낮은 돌담 (길은 막지 않는다)
  var G = K.G, el = f * p.dur, up = out(u01(el / 0.4)), a = Math.min(1, (p.dur - el) / 0.5), R = 2.6 * 16, n = 22, i; g.globalAlpha *= a;
  if (G) { G.soft(g, x, y + 4, R * 1.25, GW.k, 0.7, 0.48); G.soft(g, x, y + 4, R * 0.8, GW.k, 0.45, 0.48); G.glow(g, x, y + 4, R, GW.y, 0.22, 0.46); G.ring(g, x, y + 4, R * up, GW.y, 0.35, { w: 1.2 }); G.crack(g, x, y + 4, R * 0.8, 5, 0.5 + 0.4 * (1 - u01(el / 2.5)), GW.y);
    if (el < 0.7 && !V.calmN) for (i = 0; i < (V.lite ? 4 : 8); i++) G.dust(g, x + cos(i / 8 * TAU) * R, y + 4 + sin(i / 8 * TAU) * R * 0.46, el / 0.7, i + 3, 0.55, 0); }
  for (var ring = 0; ring < (p.big ? 2 : 1); ring++) { var RR = R + ring * 8; for (i = 0; i < n; i++) { var an = (i + (n >> 1) + 6) % n / n * TAU - PI, bx = x + cos(an) * RR, by = y + 4 + sin(an) * RR * 0.46, h = (6 + hs(i, 3) * 3.4) * up * (1 + ring * 0.5);
    g.fillStyle = GW.k; g.fillRect(bx - 4.6, by - h - 1.2, 9.2, h + 2.4); g.fillStyle = sin(an) > 0 ? GW.s : GW.d; g.fillRect(bx - 3.6, by - h, 7.2, h); g.fillStyle = GW.l; g.fillRect(bx - 3.6, by - h, 7.2, 1.8); g.fillStyle = GW.k; g.fillRect(bx - 3.6, by - h * 0.5, 7.2, 0.7); } }
} });
function gwRock(g, x, y, r, rot) {      // 던지는 돌: 둥글둥글한 바위 (어두운 테 · 흙빛 · 밝은 윗면)
  var i, an, d; g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = 'round';
  g.beginPath(); for (i = 0; i < 8; i++) { an = i / 8 * TAU; d = r * (0.86 + 0.22 * hs(i, 3)); g.lineTo(cos(an) * d, sin(an) * d); } g.closePath(); g.strokeStyle = GW.k; g.lineWidth = 2; g.stroke(); g.fillStyle = GW.d; g.fill();
  g.fillStyle = GW.s; g.beginPath(); g.ellipse(-r * 0.12, -r * 0.2, r * 0.62, r * 0.48, 0, 0, TAU); g.fill(); g.fillStyle = GW.l; g.beginPath(); g.ellipse(-r * 0.26, -r * 0.4, r * 0.28, r * 0.16, -0.3, 0, TAU); g.fill(); g.restore(); }
kind('gw_stone', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 포물선으로 쏟아지는 큼직한 돌들 (한 조각이 모두): 꼬리 · 맞은 자리에 튀는 흙. 마지막은 흙먼지 기둥
  var G = K.G, P = p.pts || [[x, y]], j, t = f * p.dur, q = u01(t / p.fly), hit = u01((t - p.fly) / (p.dur - p.fly));
  for (j = 0; j < P.length; j++) { var ex = P[j][0], ey = P[j][1], sx = p.sx + (hs(j + p.i * 5, 2) - 0.5) * 40, sy = p.sy, bx = sx + (ex - sx) * q, by = sy + (ey - sy) * q - sin(q * PI) * 44, q0 = Math.max(0, q - 0.18), px = sx + (ex - sx) * q0, py = sy + (ey - sy) * q0 - sin(q0 * PI) * 44;
    if (q < 1) { if (G) G.streak(g, px, py - 6, bx, by - 6, 2.4, GW.s, 0.45); gwRock(g, bx, by - 6, p.fin ? 8 : 6.4, q * 7 + j); }
    else if (G) { G.flare(g, ex, ey - 4, (p.fin ? 11 : 8) * (1 - hit * 0.5), GW.y, (1 - hit) * 0.8, j); G.ring(g, ex, ey + 5, 4 + 16 * out(hit), GW.l, (1 - hit) * (1 - hit), { w: 2.2 }); if (!V.calmN) { if (j < 3) G.debris(g, ex, ey + 2, hit, j + 3 + p.i * 7, GW.d, { n: 3, r: 16, h: 14, s: 2.2, dark: GW.k }); if (!V.lite && p.fin && j < 3) G.dust(g, ex, ey + 6, hit, j + 5, 0.4, 0); } } }
  if (G && p.fin && t > p.fly) { var c2 = p.ctr, h2 = u01((t - p.fly) / 0.6), i;      // 끝내기: 산성 한가운데의 흙먼지 기둥과 고리
    if (h2 < 1) { G.pillar(g, c2[0], c2[1], (p.big ? 30 : 22) * (1 - h2), c2[1] - (V.cam.y - 14), GW.s, 0.7 * (1 - h2)); G.pillar(g, c2[0], c2[1], 8 * (1 - h2), c2[1] - (V.cam.y - 14), GW.y, 0.85 * (1 - h2)); }
    for (i = 0; i < 3; i++) { var k = u01((t - p.fly - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, c2[0], c2[1], 10 + 70 * out(k), i === 1 ? GW.y : GW.l, (1 - k) * (1 - k), { w: (7 - i * 2) * (1 - k) + 1 }); } }
} });
both('gwonyul', function (big) { var Bt = S('gwonyul', big).beats;
  return { motion: big ? '두 겹 산성에서 백성과 돌 던지기' : '산성을 세우고 돌을 쏟기',
    cast: function (c) { open(c, '#a89478', 1.8, 'quakeHit'); K.G.buzz(c, [12, 40, 12]); },
    zone: function (c, e) { c.fx('gw_zone', { x: c.cx, y: c.cy, big: big, dur: e.dur }); },
    zoneTick: function (c, e) { var pts = []; (e.ids || []).slice(0, 4).forEach(function (id) { var q = c.pos(id); if (q) pts.push([q[0] * 16 + 8, q[1] * 16 + 4]); });
      if (pts.length) c.fx('gw_stone', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, sx: c.cx * 16 + 8, sy: c.cy * 16 - 30, i: 9, fly: 0.4, dur: 0.9 }); },
    beat: function (c, i, last2) { var pts = []; c.hits(function (tx, ty) { if (pts.length < (c.lite ? 3 : 6)) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (pts.length || last2) c.fx('gw_stone', { x: c.cx, y: c.cy, pts: pts, sx: c.ux * 16 + 8, sy: c.uy * 16 - 10, i: i, fin: last2, big: big, ctr: [c.cx * 16 + 8, c.cy * 16 + 8], d: -0.28, fly: 0.3, dur: last2 ? 1.05 : 0.8 });
      c.sfx('hit').shake(last2 ? (big ? 0.44 : 0.32) : 0.14).stop(last2 ? 0.07 : 0.03); K.G.buzz(c, last2 ? [80, 40, 150] : 28);
      if (last2) c.boom('quakeHit').flash(GW.y, 0.07).wash(GW.s, 0.05, 0.6).light(c.cx, c.cy, 60, GW.y, 0.7, 0.5); } };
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
kind('a5jy_stuck', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, i, an, d, cool = 1 - u01((t - 0.9) / (p.dur - 0.9)), R = 40, n = V.lite ? 5 : 9, k = out(u01(t / 0.15)); y += 4;
  g.globalAlpha *= u01((p.dur - t) / 0.5); G.soft(g, x, y, R * 1.2, '#140806', 0.75, 0.5); G.soft(g, x, y, R * 0.7, '#140806', 0.5, 0.5); G.glow(g, x, y, R, jyFire, 0.3 * cool, 0.5); G.crack(g, x, y, R * 0.8, 5, 0.8 * cool, jyFire);
  for (i = 0; i < 3; i++) { an = u01((t - i * 0.09) / 0.7); if (an > 0 && an < 1) G.ring(g, x, y, 10 + (R + 30) * out(an), i === 1 ? jyLit : jyFire, (1 - an) * (1 - an), { w: (7 - i * 2) * (1 - an) + 1 }); }
  for (i = 0; i < n; i++) { an = hs(i, 3) * TAU; d = R * (0.25 + 0.7 * hs(i, 7)); var ax = x + cos(an) * d, ay = y + sin(an) * d * 0.46, lean = (hs(i, 9) - 0.5) * 0.9;      // 비스듬히 꽂힌 화살: 살대와 깃, 타는 약통
    g.save(); g.translate(ax, ay); g.rotate(lean); g.scale(k, k); g.strokeStyle = jyInk; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -13); g.stroke(); g.strokeStyle = '#c89a5a'; g.lineWidth = 1.1; g.stroke();
    g.fillStyle = jyInk; g.fillRect(-1.8, -9, 3.6, 4.4); g.fillStyle = jyRed; g.fillRect(-1.2, -8.4, 2.4, 3.2); g.fillStyle = jyLit; g.beginPath(); g.moveTo(-2.4, -13); g.lineTo(0, -16); g.lineTo(2.4, -13); g.lineTo(0, -11.4); g.fill(); g.restore();
    if (!V.calmN) G.fire(g, ax + sin(lean) * 8, ay - 8, 5, 12 * cool * (0.7 + 0.5 * hs(i, 5)), time, i + 3, Math.min(1, cool * 1.4)); }
  if (!V.lite && !V.calmN) G.embers(g, x, y + 8, R * 2, R * 1.5, time * 1.4, 7, '#ffb050', 10, 0.9 * cool);
} });
K.w5last('jangyeongsil', function (c, big) { c.fx('a5jy_stuck', { x: c.cx, y: c.cy, dur: 4.4 }); c.fx('a5jy_sky', { x: c.cx, y: c.cy, dur: 3.2 }); w5hit(c, jyFire, jyLit, big); c.boom('fireRoar'); });
// 곽재우: 줄 끝에서 붉은 옷자락 두 가닥이 하늘로 풀려 오르고, 땅에는 붉은 금이 남는다.
kind('a5gj_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, top = V.cam.y - 14, H = (y + 4 - top) * out(u01(t / 0.3)), a = 1 - u01((t - 0.5) / 0.5), i, j, k, cool = 1 - u01((t - 0.9) / (p.dur - 0.9)); y += 4;
  G.soft(g, x, y, 24, '#14060a', 0.7 * cool, 0.5); G.crack(g, x, y, 22, 5, 0.9 * cool, gjRed); G.glow(g, x, y, 20, gjRed, 0.4 * cool, 0.5);
  for (i = 0; i < 3; i++) { k = u01((t - i * 0.09) / 0.7); if (k > 0 && k < 1) G.ring(g, x, y, 8 + 60 * out(k), i === 1 ? gjIvory : gjRed, (1 - k) * (1 - k), { w: (7 - i * 2) * (1 - k) + 1 }); }
  if (!V.calmN) { G.drift(g, V.cam.x + V.W / V.k / 2, V.cam.y + 60 / V.k + 110, V.W / V.k + 20, 240, time, 37, [gjRed, gjFire, gjIvory], V.lite ? 10 : 22, Math.min(1, t * 3) * cool, { s: 5, fall: 0.5, sway: 16 }); G.embers(g, x, y, 120, 100, time * 1.3, 6, gjFire, 12, cool); }
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; g.lineCap = 'round';
  for (j = 0; j < 2; j++) { var T = [], B2 = [], n = 14; for (i = 0; i <= n; i++) { var q = i / n, w = (j ? 6 : 9) * (1 - q * 0.7), sx = x + sin(q * 7 + time * 6 + j * PI) * (5 + 9 * q) * (j ? -1 : 1), sy = y - H * q; T.push([sx - w / 2, sy]); B2.push([sx + w / 2, sy]); }
    g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(T[i][0], T[i][1]); for (i = n; i >= 0; i--) g.lineTo(B2[i][0], B2[i][1]); g.closePath(); g.strokeStyle = gjInk; g.lineWidth = 2; g.stroke(); g.fillStyle = j ? gjFire : gjRed; g.fill();
    g.strokeStyle = gjGold; g.lineWidth = 1.1; g.beginPath(); for (i = 0; i <= n; i++) g.lineTo(T[i][0] + 0.8, T[i][1]); g.stroke(); }
  g.restore();
} });
K.w5last('gwakjaeu', function (c, big) { var T = c.tiles || [], e = T.length ? T[T.length - 1] : [c.cx, c.cy]; c.fx('a5gj_rise', { x: e[0], y: e[1], dur: 4.4 }); w5hit(c, gjRed, gjIvory, big); c.boom('slam'); });
K.w5last('seosan', function (c) { w5calm(c, ssGold, ssLight); });
K.w5last('heojun', function (c) { w5calm(c, hjMint, '#f3ffcf'); });
K.w5last('janggeum', function (c) { w5calm(c, '#ffd08a', '#fff4d8'); });
K.w5last('jeongyakyong', function (c, big) { w5hit(c, big ? jkJade : jkGold, jkPale, big); c.boom('quakeHit'); });
K.w5last('jeongpyeonggu', function (c, big) { w5hit(c, big ? '#56f6dc' : '#ffbc49', '#fff4bb', big); c.boom('quakeHit'); });

// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다
function a5puffs(g, x, y, top, time, n, col, a, wide) { var i, q; for (i = 0; i < n; i++) { q = ((time * (0.16 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1); K.G.soft(g, x + (hs(i, 7) - 0.5) * wide + sin(q * 4 + i) * 8, y - (y - top + 20) * q, 10 + 22 * q, col, a * 0.5 * (1 - q) * Math.min(1, q * 6), 0.9); } }
kind('a5jy_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 장영실: 남은 신기전 몇 발이 화면 위로 솟구쳐 불꽃 꼬리를 끌고 터진다
  var G = K.G; if (!G || V.calmN) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  for (i = 0; i < (V.lite ? 3 : 6); i++) { var st = 0.1 + i * 0.32, a = t - st; if (a < 0 || a > 1.3) continue; var sx = x + (hs(i, 3) - 0.5) * 120, ty = top + 10 + 40 * hs(i, 5), up = u01(a / 0.45), ry = y - (y - ty) * out(up);
    if (up < 1) { G.streak(g, sx - 4, ry + 40, sx, ry, 5, jyFire, 0.8); G.streak(g, sx - 2, ry + 26, sx, ry, 1.8, jyLit, 1); }
    else { q = u01((a - 0.45) / 0.85); G.flare(g, sx, ty, 22 * (1 - q) + 4, jyLit, (1 - q), i); G.ring(g, sx, ty, 6 + 40 * out(q), jyFire, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); G.sparks(g, sx, ty, q, i + 4, jyLit, { n: 10, r: 46, len: 7, w: 1.6 }); } }
} });
kind('a5hj_herb', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 허준: 약탕기의 김이 화면 위까지 오래 오르고 약초 잎이 흩날린다. 발밑에 옥빛이 고인다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  G.soft(g, x, y + 4, 52, '#08140e', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 84, hjMint, 0.4 * cool, 0.5); G.ring(g, x, y + 4, 78, '#f3ffcf', 0.6 * cool, { w: 1.6 });
  for (i = 0; i < 3; i++) { q = ((time * 0.5 + i / 3) % 1); G.ring(g, x, y + 4, 8 + 70 * q, hjMint, (1 - q) * 0.5 * cool, { w: 1.2 }); }
  if (V.calmN) return; a5puffs(g, x, y - 8, top, time, V.lite ? 5 : 9, '#f4fff0', cool, 50);
} });
kind('a5sm_halo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 사명대사: 큰 염주 한 벌이 땅에 둥글게 놓여 천천히 돌고, 금빛 세 줄기가 화면 위에서 오래 내려온다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = 18, R = 50 * out(u01(t / 0.3));
  G.soft(g, x, y + 4, 62, '#141004', 0.6 * cool, 0.5); G.glow(g, x, y + 4, 52, '#ffc840', 0.35 * cool, 0.5); G.crack(g, x, y + 2, 34, 17, 0.8 * cool, '#ffd870');
  g.save(); g.globalAlpha *= cool; for (i = 0; i < n; i++) { q = i / n * TAU + time * 0.35; var bx = x + cos(q) * R, by = y + 4 + sin(q) * R * 0.46, r = i % 6 ? 3.2 : 4.6; g.fillStyle = '#2a1608'; g.beginPath(); g.arc(bx, by, r + 1, 0, TAU); g.fill(); g.fillStyle = i % 6 ? '#8a4a1c' : '#ffc840'; g.beginPath(); g.arc(bx, by, r, 0, TAU); g.fill(); g.fillStyle = '#ffe8b0'; g.beginPath(); g.arc(bx - 1, by - 1, r * 0.35, 0, TAU); g.fill(); } g.restore();
  if (V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var sx = x + (i - 1) * 40, w = 12 + 4 * sin(time + i), gr = g.createLinearGradient(0, V.cam.y - 10, 0, y + 6); gr.addColorStop(0, 'rgba(255,216,112,' + (0.32 * cool * Math.min(1, t * 3)).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,216,112,0)'); g.fillStyle = gr; g.fillRect(sx - w, V.cam.y - 10, w * 2, y + 16 - V.cam.y); } g.restore();
  G.embers(g, x, y - 30, 150, 170, time, 14, '#ffe090', V.lite ? 8 : 16, cool);
} });
kind('a5jg_steam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 장금: 수라상의 따뜻한 김이 화면 위까지 오래 피어오르고 밥 짓는 빛이 발밑에 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  G.soft(g, x, y + 4, 52, '#140c04', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 80, '#ffb050', 0.45 * cool, 0.5); G.ring(g, x, y + 4, 72, '#ffe0a8', 0.6 * cool, { w: 1.8 });
  for (i = 0; i < 3; i++) { q = ((time * 0.5 + i / 3) % 1); G.ring(g, x, y + 4, 8 + 36 * q, '#ffd08a', (1 - q) * 0.5 * cool, { w: 1.2 }); }
  if (V.calmN) return; a5puffs(g, x, y - 6, top, time, V.lite ? 6 : 12, '#fff6e6', cool * 1.7, 90);
  for (i = 0; i < (V.lite ? 4 : 8); i++) { q = ((time * 0.3 + hs(i, 3)) % 1); G.flare(g, x + (hs(i, 5) - 0.5) * 150, y - (y - top) * q, 4 + 3 * hs(i, 7), '#fff0c0', cool * (1 - q) * Math.min(1, q * 8), time * 2 + i); }
} });
kind('a5jk_dust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 정약용: 돌이 내려앉은 자리에 흙먼지가 크게 일어 오래 남고, 돌가루가 화면 위에서 떨어진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  G.soft(g, x, y + 4, 62, '#141008', 0.7 * cool, 0.5); G.crack(g, x, y + 2, 50, 19, 0.9 * cool, p.col); G.glow(g, x, y + 4, 50, p.col, 0.3 * cool, 0.5);
  if (V.calmN) return; if (G.dust) { G.dust(g, x - 26, y + 6, u01(t / 2.8), 3, 0.75 * cool, 1.5); G.dust(g, x + 28, y + 2, u01((t - 0.15) / 2.8), 8, 0.7 * cool, 1.3); }
} });
kind('a5ss_lotus', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 서산대사: 연꽃잎이 화면 위에서 오래 내리고, 발밑에 금빛 연꽃 자리가 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = 12, R = 58 * out(u01(t / 0.5));
  G.soft(g, x, y + 4, 52, '#140c08', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 50, ssGold, 0.4 * cool, 0.5);
  g.save(); g.translate(x, y + 4); g.scale(1, 0.46); g.globalAlpha *= 0.85 * cool; for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU + time * 0.15); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(R * 0.5, -R * 0.34, R, 0); g.quadraticCurveTo(R * 0.5, R * 0.34, 0, 0); g.strokeStyle = '#6a3a10'; g.lineWidth = 2.4; g.stroke(); g.fillStyle = i % 2 ? '#ffd0dc' : '#fff0f4'; g.fill(); g.restore(); } g.fillStyle = ssGold; g.beginPath(); g.arc(0, 0, 7, 0, TAU); g.fill(); g.restore();
} });
kind('a5gw_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 권율: 돌이 화면 위에서 한동안 더 쏟아지고, 흙먼지와 박힌 돌이 오래 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 5 : 9;
  G.soft(g, x, y + 4, 64, '#14100a', 0.7 * cool, 0.5); G.crack(g, x, y + 2, 48, 23, 0.8 * cool, '#d8b070');
  g.save(); g.globalAlpha *= cool; for (i = 0; i < 7; i++) { q = hs(i, 3) * TAU; var d = 12 + 40 * hs(i, 5), sx = x + cos(q) * d, sy = y + 6 + sin(q) * d * 0.45, r = 4 + 4 * hs(i, 7); g.fillStyle = '#1c1610'; g.beginPath(); g.ellipse(sx, sy, r + 1.2, r * 0.8 + 1.2, 0, 0, TAU); g.fill(); g.fillStyle = '#7a6a58'; g.beginPath(); g.ellipse(sx, sy, r, r * 0.8, 0, 0, TAU); g.fill(); g.fillStyle = '#b8a890'; g.beginPath(); g.ellipse(sx - r * 0.25, sy - r * 0.3, r * 0.45, r * 0.3, 0, 0, TAU); g.fill(); } g.restore();
  if (V.calmN) return; if (G.dust) G.dust(g, x, y + 6, u01(t / 2.8), 11, 0.7 * cool, 1.5);
  g.save(); for (i = 0; i < n; i++) { var ph = time * (0.9 + 0.5 * hs(i, 9)) + hs(i, 11), cyc = ph % 1; if (t > 2.4 + hs(i, 13)) continue; var fx = x + (hs(i + Math.floor(ph) * 7, 15) - 0.5) * 130, fy = top + (y + 4 - top) * cyc * cyc, rr = 5 + 3 * hs(i, 17); g.globalAlpha = Math.min(1, t * 4);
    g.fillStyle = '#1c1610'; g.beginPath(); g.arc(fx, fy, rr + 1.2, 0, TAU); g.fill(); g.fillStyle = '#7a6a58'; g.beginPath(); g.arc(fx, fy, rr, 0, TAU); g.fill(); g.fillStyle = '#b8a890'; g.beginPath(); g.arc(fx - rr * 0.3, fy - rr * 0.3, rr * 0.4, 0, TAU); g.fill(); g.strokeStyle = 'rgba(216,200,168,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(fx, fy - rr); g.lineTo(fx, fy - rr - 18 * cyc); g.stroke(); } g.restore();
} });
kind('a5ay_tide', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 안용복: 파도가 화면 끝에서 끝까지 오래 밀려왔다 빠지고, 물보라가 화면 위에서 내린다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var j, k = Math.min(1, t * 3) * cool;
  G.soft(g, x, y + 4, 60, '#06101c', 0.55 * cool, 0.5);
  g.save(); for (i = 0; i < 3; i++) { var by = y + 14 - i * 12 + 4 * sin(time * 1.1 + i), amp = 4 + i; g.globalAlpha = k * (0.5 - i * 0.1); g.beginPath(); g.moveTo(L0, by + 16); for (j = 0; j <= 24; j++) { var wx = L0 + W0 * j / 24; g.lineTo(wx, by + sin(j * 0.9 + time * (2 + i * 0.6) + i * 2) * amp); } g.lineTo(L0 + W0, by + 16); g.closePath(); g.fillStyle = ['#1a5a8a', '#2a7ab0', '#5aa8d8'][i]; g.fill();
    g.globalAlpha = k * 0.85; g.strokeStyle = '#eaf8ff'; g.lineWidth = 1.6; g.beginPath(); for (j = 0; j <= 24; j++) { wx = L0 + W0 * j / 24; g.lineTo(wx, by + sin(j * 0.9 + time * (2 + i * 0.6) + i * 2) * amp); } g.stroke(); } g.restore();
  if (V.calmN) return; G.embers(g, L0 + W0 / 2, top + 120, W0, 240, -time * 1.2, 33, '#d8f0ff', V.lite ? 10 : 22, cool);
} });
kind('a5jp_trail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 정평구: 나는 수레가 화면 위쪽을 가로질러 떠나며 연기 자국을 남기고, 떨어진 자리에 흙먼지가 오래 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var q2 = out(u01(t / 1.2)), n = 14;
  G.soft(g, x, y + 4, 60, '#141008', 0.7 * cool, 0.5); G.crack(g, x, y + 2, 46, 27, 0.9 * cool, p.col); G.glow(g, x, y + 4, 46, p.col, 0.3 * cool, 0.5);
  if (V.calmN) return; for (i = 0; i < n; i++) { q = i / n; if (q > q2) break; var sx = L0 + W0 * (p.dir < 0 ? 1 - q : q), sy = top + 40 - 30 * sin(q * PI), age = q2 - q; g.save(); g.globalAlpha *= 0.5 * cool * (1 - age * 0.5); g.fillStyle = i % 2 ? '#e8e0d0' : '#c8bca8'; g.beginPath(); g.arc(sx, sy + age * 8, 6 + 10 * age, 0, TAU); g.fill(); g.restore(); }
  if (q2 < 1) { var hx = L0 + W0 * (p.dir < 0 ? 1 - q2 : q2), hy = top + 40 - 30 * sin(q2 * PI); G.streak(g, hx - p.dir * 26, hy + 2, hx, hy, 6, p.col, 0.8); G.flare(g, hx, hy, 9, '#fff4bb', 0.9, time); }
} });
K.w5last('heojun', function (c) { c.fx('a5hj_herb', { x: c.ux, y: c.uy, dur: 4.4 }); });
K.w5last('samyeong', function (c) { c.fx('a5sm_halo', { x: c.cx, y: c.cy, dur: 4.4 }); });
K.w5last('janggeum', function (c) { c.fx('a5jg_steam', { x: c.ux, y: c.uy, dur: 4.4 }); });
K.w5last('jeongyakyong', function (c, big) { c.fx('a5jk_dust', { x: c.cx, y: c.cy, col: big ? jkJade : jkGold, dur: 4.4 }); });
K.w5last('seosan', function (c) { c.fx('a5ss_lotus', { x: c.ux, y: c.uy, dur: 4.4 }); });
K.w5last('gwonyul', function (c) { c.fx('a5gw_rain', { x: c.cx, y: c.cy, dur: 4.6 }); });
K.w5last('anyongbok', function (c) { c.fx('a5ay_tide', { x: c.cx, y: c.cy, dur: 4.6 }); });
K.w5last('jeongpyeonggu', function (c, big) { c.fx('a5jp_trail', { x: c.cx, y: c.cy, col: big ? '#56f6dc' : '#ffbc49', dir: c.dx < 0 ? -1 : 1, dur: 4.4 }); });
})();
