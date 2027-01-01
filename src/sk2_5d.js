// 필살기 대개편 (sk2) 5번 몫 넷째 묶음. 설계는 docs/sk2/design-5.json, 만드는 법은 docs/sk2/BUILD.md
//   도우너(시간: 되감기) · 고길동(휩쓸기: 빗자루) · 둘리(속임수: 물건으로 바꾸기) · 희동이(연사: 장난감) · 또치(설치: 서커스 천막) · 머스탱(연쇄: 불씨)
//   · 알폰스(설치: 돌주먹 기둥) · 에드워드(수호수: 돌 거인) · 리자(한 방: 엄호 사격) · 포(한 방: 끝내기) · 타이렁(연쇄: 급소 찌르기) · 타이그리스(난무) · 시푸(분신: 작은 잔상)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function D(m, b, o) { var e = { t: 'dmg', m: m, b: b || 0 }; if (o) for (var k in o) e[k] = o[k]; return e; }
var MIX = { type: 'magic', stat: 'mix' }, MA = { type: 'magic', stat: 'atk' };

// ───────── 도우너: 치고, 시곗바늘이 거꾸로 돌아 같은 자리를 다시 친다 ─────────
K.hero('douner', { arch: 'time', c: ['#8ae0c8', '#102a24', '#e8fff8'],
  base: { name: '타임 코스모스', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'gust', beats: [0.2, 1.0],
    eff: [D(1.0, 0), { t: 'status', s: 'mark', dur: 10, p: 25 }, D(0.75, 1), { t: 'gauge', v: 20, to: 'ally', r: 3, b: 1 }],
    desc: '적 넷을 쳐 100%. 화면 가장자리에서 시곗바늘이 거꾸로 돌고, 맞은 자리가 다시 번쩍이며 한 번 더 75%. 표식 (10초, 피해 +25%). 둘레 3칸 아군 게이지 +20.' },
  aw: { name: '깐따삐야', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'gust', beats: [0.3, 0.9, 1.5],
    eff: [D(1.0, 0), { t: 'status', s: 'mark', dur: 12, p: 30 }, D(0.65, 1), D(0.65, 2), { t: 'gauge', v: 30, to: 'ally', r: 3, b: 2 }, { t: 'blink', b: 2 }],
    desc: '적 넷을 쳐 100%, 시간을 두 번 되감아 같은 자리를 다시 친다 (모두 130%). 표식 (12초, 피해 +30%). 둘레 3칸 아군 게이지 +30. 끝나면 나는 다른 자리로 옮긴다.' } });

// ───────── 고길동: 빗자루가 그리는 반원과 뒤집히는 밥상 ─────────
K.hero('gildong', { arch: 'sweep', c: ['#c8a05a', '#2a1e10', '#fff0d0'],
  base: { name: '빗자루 휘두르기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.3, 0.55, 0.85],
    eff: [D(0.673, 0), D(0.673, 1), D(1.346, 2), { t: 'knock', n: 1, b: 2 }],
    desc: '「이놈들이 남의 집에서!」 빗자루로 둘레 2칸을 이쪽저쪽 크게 쓸고 마지막에 내리친다. 모두 230%, 한 칸 밀어낸다 말이다.' },
  aw: { name: '이놈들 다 나가', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.25, 0.45, 0.65, 1.05],
    eff: [D(0.616, 0), D(0.616, 1), D(0.616, 2), D(1.723, 3), { t: 'knock', n: 2, b: 3 }, { t: 'status', s: 'slow', dur: 6, b: 3 }],
    desc: '빗자루를 세 번 휘두르고 둥근 밥상을 번쩍 들어 뒤집는다. 둘레 2칸 모두 300%, 두 칸 밀어내고 6초 동안 느리게 한다 말이다.' } });

// ───────── 둘리: 호이! 적이 깡통 · 냄비 · 고무공으로 바뀐다 ─────────
K.hero('dooly', { arch: 'trick', c: ['#5ac85a', '#0a2a0a', '#e0ffe0'],
  base: { name: '호이', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.05, 1.05],
    eff: [D(2.2, 1), { t: 'wHold', dur: 1.0, b: 0 }, { t: 'status', s: 'wet', dur: 10, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }],
    desc: '「호이!」 초록 손가락을 내밀면 5칸 안 둘레 2칸 적이 1초 동안 깡통 · 냄비 · 고무공으로 바뀌어 아무것도 못 한다. 돌아오는 순간 찬물을 끼얹어 220%, 10초 젖음, 6초 둔화다 말이다.' },
  aw: { name: '빙하 타고 내려와', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.05, 0.9, 1.45],
    eff: [D(1.5, 1), { t: 'wHold', dur: 1.4, b: 0 }, D(1.5, 2), { t: 'status', s: 'wet', dur: 14, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'gauge', v: -30, b: 2 }],
    desc: '빙하 조각을 타고 미끄러져 와 「호이 호이!」 적이 1.4초 동안 물건으로 바뀌고, 찬물이 두 번 쏟아진다. 모두 300%, 14초 젖음, 8초 둔화, 게이지 30 깎기다 말이다.' } });

// ───────── 희동이: 뒤집힌 장난감 상자에서 사방으로 튀는 장난감 ─────────
K.hero('huidong', { arch: 'barrage', c: ['#ffb0c8', '#3a1a24', '#fff0f4'],
  base: { name: '젖병 던지기', tg: 'multi', area: 'single', n: 5, fx: 'arrow', ic: 'volley', beats: [0.25, 0.4, 0.55, 0.7, 0.85],
    eff: [D(0.46, 0), D(0.46, 1), D(0.46, 2), D(0.46, 3), D(0.46, 4), { t: 'status', s: 'mark', dur: 8, p: 20, b: 4 }],
    desc: '장난감 상자를 뒤집으면 젖병, 딸랑이, 고무 오리가 사방으로 통통 튀어 적 다섯을 다섯 차례 맞힌다. 모두 230%, 맞은 적마다 표식 (8초, 피해 +20%).' },
  aw: { name: '으앙', tg: 'multi', area: 'single', n: 5, fx: 'arrow', ic: 'volley', beats: [0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2, 1.4],
    eff: [D(0.37, 0), D(0.37, 1), D(0.37, 2), D(0.37, 3), D(0.37, 4), D(0.37, 5), D(0.37, 6), D(0.42, 7), { t: 'status', s: 'mark', dur: 10, p: 25, b: 7 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 7 }],
    desc: '「으앙!」 울음이 터지자 장난감이 여덟 차례 쏟아진다. 적 다섯에게 모두 300%, 표식 (10초, 피해 +25%), 화상 6초.' } });

// ───────── 또치: 줄무늬 서커스 천막과 그 빛 속의 긴 다리 ─────────
K.pet('tc_tent', { name: '서커스 천막', size: 1.5, base: 'm_sister', sprite: 'sk2_tc_tent', still: 1, idle: 1, bare: 1, hp: 1.3, c: ['#e83a3a', '#2a0a0a', '#fff0f0'],
  pulse: { every: 3, r: 2, eff: [D(0.25, 0, MIX)], aid: [{ t: 'gauge', v: 12 }], k: 'tc_spot' } });
K.pet('tc_tent2', { name: '서커스 천막', size: 1.7, base: 'm_sister', sprite: 'sk2_tc_tent', still: 1, idle: 1, bare: 1, hp: 1.5, c: ['#e83a3a', '#2a0a0a', '#fff0f0'],
  pulse: { every: 3, r: 3, eff: [D(0.25, 0, MIX)], aid: [{ t: 'gauge', v: 12 }], k: 'tc_spot' } });
K.hero('ttochi', { arch: 'turret', c: ['#e83a3a', '#2a0a0a', '#fff0f0'],
  base: { name: '서커스 천막', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.3, 0.6, 0.9],
    eff: [D(0.53, 0, MIX), D(0.53, 1, MIX), D(0.98, 2, MIX), { t: 'knock', n: 1, b: 2 }, { t: 'wPet', pet: 'tc_tent', n: 1, dur: 8, k: 0.5, kh: 1, b: 0 }],
    desc: '빨강과 흰 줄무늬 천막이 펼쳐지고 꼭대기 조명이 켜진다. 긴 다리로 둘레 2칸을 세 차례 차서 모두 185%, 한 칸 밀기. 천막은 8초 동안 3초마다 조명을 비춰 둘레 적에게 25%, 아군 게이지 +12.' },
  aw: { name: '서커스의 별', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.3, 0.6, 0.9, 1.3],
    eff: [D(0.46, 0, MIX), D(0.46, 1, MIX), D(0.46, 2, MIX), D(1.42, 3, MIX), { t: 'knock', n: 2, b: 3 }, { t: 'status', s: 'slow', dur: 6, b: 3 }, { t: 'wPet', pet: 'tc_tent2', n: 1, dur: 10, k: 0.5, kh: 1, b: 0 }],
    desc: '천막 위로 별 조명이 돌고 긴 다리가 네 번 춤추듯 찬다. 둘레 2칸 모두 250%, 두 칸 밀기, 6초 둔화. 천막은 10초 동안 3초마다 둘레 3칸에 25%, 아군 게이지 +12.' } });

// ───────── 머스탱: 장갑 낀 손가락에서 적과 적을 잇는 불씨 ─────────
K.hero('mustang', { arch: 'chain', c: ['#ff6a2a', '#2a0a04', '#ffe0a0'],
  base: { name: '불꽃의 연성', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.3, 0.55, 0.9],
    eff: [D(0.545, 0, MA), D(0.545, 1, MA), D(1.09, 2, MA), { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }],
    desc: '장갑 낀 손가락을 딱 튕기면 둘레 3칸의 적에서 적으로 불씨가 지그재그로 두 번 튀고, 마지막에 불이 한꺼번에 터진다. 모두 마법 200%, 화상 8초.' },
  aw: { name: '대령의 불꽃', tg: 'self', area: 'r3', side: 'enemy', fx: 'fire', ic: 'sun', beats: [0.3, 0.45, 0.6, 0.75, 1.3],
    eff: [D(0.449, 0, MA), D(0.449, 1, MA), D(0.449, 2, MA), D(0.449, 3, MA), D(1.256, 4, MA), { t: 'status', s: 'burn', dur: 10, p: 4, b: 4 }, { t: 'knock', n: 1, b: 4 }],
    desc: '손가락을 네 번 튕겨 불씨가 적에서 적으로 튀고, 마지막에 모두의 발밑에서 불기둥이 솟는다. 둘레 3칸 모두 마법 270%, 화상 10초, 한 칸 밀기.' } });

// ───────── 알폰스: 하얀 원 둘레에 솟는 돌주먹 기둥 ─────────
K.pet('al_pillar', { name: '돌주먹 기둥', size: 1.3, base: 'm_sword', sprite: 'sk2_al_pillar', still: 1, hp: 1.1, over: { mv: 0 }, c: ['#a8a8b0', '#2a2a30', '#f0f0f8'] });
K.pet('al_pillar2', { name: '돌주먹 기둥', size: 1.5, base: 'm_sword', sprite: 'sk2_al_pillar', still: 1, hp: 1.1, over: { mv: 0 }, c: ['#a8a8b0', '#2a2a30', '#f0f0f8'],
  end: { r: 1, eff: [D(0.4, 0)], k: 'al_crumble' } });
K.hero('alphonse', { arch: 'turret', c: ['#a8a8b0', '#2a2a30', '#f0f0f8'],
  base: { name: '돌 기둥', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.5],
    eff: [D(2.05, 0), { t: 'knock', n: 1 }, { t: 'taunt', dur: 5 }, { t: 'wPet', pet: 'al_pillar', n: 3, dur: 6, k: 0.5, ka: 0.4, kh: 0.8, kd: 1.4 }],
    desc: '손뼉을 마주치고 땅을 짚으면 하얀 원이 번지고 돌주먹 기둥 셋이 솟는다 말입니다. 둘레 2칸 195%, 한 칸 밀기. 기둥은 6초 동안 붙은 적을 때리고, 5초 동안 적이 나를 노린다.' },
  aw: { name: '피로 쓴 연성진', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.5, 1.0],
    eff: [D(1.3, 0), D(1.3, 1), { t: 'knock', n: 2, b: 1 }, { t: 'taunt', dur: 6, b: 1 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 1 }, { t: 'wPet', pet: 'al_pillar2', n: 5, dur: 8, k: 0.5, ka: 0.3, kh: 0.8, kd: 1.4, b: 0 }],
    desc: '붉은 연성진이 두 겹으로 번지고 돌주먹 기둥 다섯이 솟는다 말입니다. 둘레 2칸 두 번 모두 240%, 두 칸 밀기. 기둥은 8초 동안 붙은 적을 때리고 무너질 때 40%. 6초 도발, 내 방어 +30% (10초).' } });

// ───────── 에드워드: 두 겹 돌창 한가운데에서 일어서는 돌 거인 ─────────
K.pet('ed_golem', { name: '돌 거인', size: 1.6, base: 'm_sword', sprite: 'sk2_ed_golem', hp: 1.6, at: 1, c: ['#9a948a', '#2a2620', '#e8e4da'] });
K.hero('edward', { arch: 'beast', c: ['#e8c84a', '#2a2010', '#fff4d0'],
  base: { name: '돌 거인 연성', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.3, 0.6, 1.0],
    eff: [D(0.58, 0), D(0.58, 1), D(1.05, 2), { t: 'knock', n: 2, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'wPet', pet: 'ed_golem', n: 1, dur: 10, k: 0.6, ka: 0.7, kh: 1.1, kd: 1.3, b: 2 }],
    desc: '두 손을 모아 땅을 치면 둘레 2칸에 돌창이 두 겹으로 솟고, 한가운데 땅이 부풀어 돌 거인이 일어나 내려친다. 모두 200%, 두 칸 밀기, 게이지 30 깎기. 돌 거인은 10초 동안 싸운다.' },
  aw: { name: '누가 콩알이라고', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.3, 0.55, 0.8, 1.2],
    eff: [D(0.56, 0), D(0.56, 1), D(0.56, 2), D(1.25, 3), { t: 'knock', n: 2, b: 3 }, { t: 'gauge', v: -45, b: 3 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 3 }, { t: 'wPet', pet: 'ed_golem', n: 1, dur: 12, k: 0.6, ka: 0.72, kh: 1.2, kd: 1.3, b: 3 }],
    desc: '「누가 콩알이래!」 돌창이 세 겹으로 솟고 더 큰 돌 거인이 일어나 내려친다. 모두 255%, 두 칸 밀기, 게이지 45 깎기. 둘레 3칸 아군 게이지 +25. 돌 거인은 12초 동안 싸운다.' } });

// ───────── 리자: 좁아지는 화면 끝의 십자 겨눔과 한 줄기 총알 빛 ─────────
K.hero('riza', { arch: 'snipe', c: ['#d8c88a', '#1a1a20', '#ffffff'],
  base: { name: '엄호 사격', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.35],
    eff: [D(3.2, 0), { t: 'wMore', when: 'byAlly', m: 1, say: '정확히' }],
    desc: '화면 끝이 좁아지며 십자 겨눔이 2~8칸의 적 하나에 멈추고, 한 줄기 총알 빛이 지나간다. 320%. 아군 곁에 붙은 적이면 100% 더.' },
  aw: { name: '매의 눈', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.6],
    eff: [D(4.0, 0), { t: 'wMore', when: 'byAlly', m: 1.2, say: '정확히' }, { t: 'status', s: 'mark', dur: 10, p: 25 }],
    desc: '0.6초 숨을 고르며 겨눔이 두 번 좁혀진다. 2~8칸의 적 하나에 400%, 아군 곁이면 120% 더. 표식 (10초, 피해 +25%).' } });

// ───────── 포: 맞잡은 두 손과 퍼지는 금빛 고리 ─────────
K.hero('po', { arch: 'snipe', c: ['#ffd84a', '#2a2010', '#fff8e0'],
  base: { name: '새끼손가락', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.35],
    eff: [D(3.2, 0, MIX), { t: 'knock', n: 2 }, { t: 'wCull', th: 0.15 }],
    desc: '적의 손가락을 붙잡고 새끼손가락을 살짝 접으면 금빛 고리가 퍼진다. 2칸 안의 적 하나에 320%, 두 칸 밀기. 체력이 15% 아래인 보통 적이면 그대로 끝낸다.' },
  aw: { name: '마음의 평화', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.92],
    eff: [D(4.1, 0, MIX), { t: 'knock', n: 3 }, { t: 'gauge', v: -40 }, { t: 'wCull', th: 0.2 }],
    desc: '두 손을 모아 마음을 가라앉히고 0.92초 뒤 금빛 고리가 크게 퍼진다. 2칸 안의 적 하나에 410%, 세 칸 밀기, 게이지 40 깎기. 체력이 20% 아래인 보통 적이면 끝낸다.' } });

// ───────── 타이렁: 적과 적 사이를 튀는 회색 표범의 잔상 ─────────
K.hero('tailung', { arch: 'chain', c: ['#8a8e98', '#1a1c22', '#f0f2f8'],
  base: { name: '급소 찌르기', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.25, 0.45, 0.6, 0.75],
    eff: [D(0.454, 0, MIX), D(0.454, 1, MIX), D(0.454, 2, MIX), D(0.907, 3, MIX), { t: 'status', s: 'slow', dur: 8, b: 3 }, { t: 'gauge', v: -30, b: 3 }],
    desc: '회색 표범의 잔상이 둘레 3칸의 적에서 적으로 튀며 차례로 급소를 찌른다. 모두 마법 180%, 8초 둔화, 게이지 30 깎기.' },
  aw: { name: '용의 두루마리', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.4, 0.6, 0.8, 1.2],
    eff: [D(0.552, 0, MIX), D(0.552, 1, MIX), D(0.552, 2, MIX), D(1.104, 3, MIX), { t: 'status', s: 'slow', dur: 10, b: 3 }, { t: 'gauge', v: -40, b: 3 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 3 }],
    desc: '잔상이 둘레 3칸의 적을 두 바퀴 튀며 찌르고 한꺼번에 내리찍는다. 모두 마법 230%, 10초 둔화, 게이지 40 깎기. 둘레 3칸 아군 게이지 +20.' } });

// ───────── 타이그리스: 한 적 앞에서 교차하는 주황빛 주먹 자국 ─────────
K.hero('tigress', { arch: 'flurry', c: ['#ff8a2a', '#2a1004', '#ffe8c8'],
  base: { name: '호랑이 삼연권', tg: 'enemy', rng: [1, 1], fx: 'fist', ic: 'brace', beats: [0.25, 0.5, 0.85],
    eff: [D(1.1, 0), D(1.1, 1), D(1.6, 2), { t: 'gauge', v: -40, b: 2 }],
    desc: '붙은 적 하나 앞에서 왼 주먹, 오른 주먹, 내려치기. 주황빛 주먹 자국이 엇갈려 남는다. 모두 380%, 마지막 내려치기에 게이지 40 깎기.' },
  aw: { name: '철나무 꺾기', tg: 'enemy', rng: [1, 1], fx: 'fist', ic: 'brace', beats: [0.2, 0.36, 0.52, 0.68, 0.84, 1.15],
    eff: [D(0.75, 0), D(0.75, 1), D(0.75, 2), D(0.75, 3), D(0.75, 4), D(1.2, 5), { t: 'gauge', v: -50, b: 5 }, { t: 'knock', n: 2, b: 5 }],
    desc: '붙은 적 하나를 다섯 번 몰아치고 비틀어 쳐 두 칸 날려 보낸다. 모두 495%, 게이지 50 깎기.' } });

// ───────── 시푸: 적 둘레에 둥글게 선 작은 잔상들과 가운데로 내리치는 지팡이 ─────────
K.pet('sf_shade', { name: '작은 잔상', base: 'm_sword', sprite: 'sk2_sf_shade', hp: 0.5, bare: 1, taunt: { r: 2, dur: 3, every: 3 }, c: ['#c8c8d8', '#2a2a34', '#ffffff'] });
K.hero('shifu', { arch: 'clone', c: ['#c8c8d8', '#2a2a34', '#ffffff'],
  base: { name: '작은 몸의 가르침', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.2, 0.32, 0.44, 0.56, 0.8],
    eff: [D(0.45, 0), D(0.45, 1), D(0.45, 2), D(0.45, 3), D(1.3, 4), { t: 'knock', n: 2, b: 4 }, { t: 'wDodge', n: 2, ctr: 0.6, dur: 8, to: 'self', b: 4 }, { t: 'wPet', pet: 'sf_shade', n: 2, dur: 8, at: 'tgt', k: 0.4, ka: 0.25, kh: 0.5, b: 4 }],
    desc: '작은 잔상 넷이 적 둘레에 둥글게 서서 한 번씩 치고, 진짜 시푸가 지팡이로 가운데를 내리친다. 모두 310%, 두 칸 날려 보내기. 잔상 둘이 8초 남아 눈길을 끌고, 그동안 나는 공격 둘을 피해 60%로 되친다.' },
  aw: { name: '내면의 기', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.95],
    eff: [D(0.42, 0), D(0.42, 1), D(0.42, 2), D(0.42, 3), D(0.42, 4), D(0.42, 5), D(1.7, 6), { t: 'knock', n: 3, b: 6 }, { t: 'wDodge', n: 3, ctr: 0.8, dur: 10, to: 'self', b: 6 }, { t: 'wPet', pet: 'sf_shade', n: 3, dur: 10, at: 'tgt', k: 0.4, ka: 0.15, kh: 0.5, b: 6 }],
    desc: '잔상 여섯이 둥글게 돌며 치고, 기를 모은 지팡이가 내리친다. 모두 420%, 세 칸 날려 보내기. 잔상 셋이 10초 남아 눈길을 끌고, 그동안 나는 공격 셋을 피해 80%로 되친다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, R = A.R, cap = A.cap, dot = A.dot, line = A.line;
  // 서커스 천막: 빨강과 흰 줄무늬의 원뿔, 꼭대기의 둥근 조명
  A.add('sk2_tc_tent', { g: 'pet', rim: '#e83a3a', glow: function (g) { A.halo(g, 32, 10, 14, '#ffe08a', 0.45); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([10, 60, 22, 54, 42, 54, 54, 60, 32, 62]), '#a82a2a', 1, 0.4); return; }
    g.translate(32, 60); g.scale(1.25, 1.25); g.translate(-32, -60);
    for (var i = 0; i < 6; i++) { var x0 = 10 + i * 7.3, x1 = 10 + (i + 1) * 7.3; P(g, V([32, 14, x0, 58, x1, 58]), i % 2 ? '#f4f0f0' : '#e83a3a', 0.8, 0.4); }
    P(g, R(26, 46, 12, 12, 2), '#3a1010', 0.6, 0.2); line(g, [32, 14, 32, 8], '#5a3a20', 1.2);
    dot(g, 32, 7, 3, step === 1 ? '#fff4c0' : '#ffe08a'); P(g, V([34, 8, 42, 4, 36, 10]), '#ffd84a', 0, 0, 0);
  } });
  // 돌주먹 기둥: 사람 키만 한 회색 돌 기둥, 꼭대기에 주먹 모양 돌덩이
  A.add('sk2_al_pillar', { g: 'pet', rim: '#a8a8b0', draw: function (g, pose, step) {
    var C = '#8a8a90', C2 = '#5a5a60', C3 = '#c8c8d0';
    if (pose === 'die') { P(g, B([12, 60, 20, 52, 32, 54, 44, 52, 52, 60]), C2, 1.4, 0.4); dot(g, 24, 50, 3, C); dot(g, 40, 52, 2.4, C); return; }
    P(g, V([22, 60, 42, 60, 40, 28, 24, 28]), C, 2, 0.9); line(g, [26, 40, 38, 44], C2, 1); line(g, [28, 52, 36, 50], C2, 1);
    var up = pose === 'atk' ? -6 : 0; P(g, B([18, 26 + up, 20, 12 + up, 32, 8 + up, 44, 12 + up, 46, 26 + up, 32, 30 + up]), C3, 2, 0.9);
    for (var i = 0; i < 4; i++) line(g, [23 + i * 6, 12 + up, 23 + i * 6, 20 + up], C2, 1);
  } });
  // 돌 거인: 어깨가 넓은 회색 돌 사람. 몸에 금이 가 있고 두 주먹이 크다
  A.add('sk2_ed_golem', { g: 'pet', rim: '#9a948a', draw: function (g, pose, step) {
    var C = '#8a847a', C2 = '#5a564e', C3 = '#b8b2a6', s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, atk = pose === 'atk';
    if (pose === 'die') { P(g, B([6, 60, 16, 50, 32, 48, 48, 50, 58, 60]), C2, 1.6, 0.4); return; }
    g.translate(32, 60); g.scale(1.3, 1.3); g.translate(-32, -60);
    A.lean(g, pose, 0.12, function () {
      P(g, R(20 - s, 44, 9, 16, 2), C2, 1.2, 0.5); P(g, R(35 + s, 44, 9, 16, 2), C2, 1.2, 0.5);
      P(g, B([12, 24, 22, 16, 42, 16, 52, 24, 46, 46, 18, 46]), C, 2.4, 1);      // 넓은 어깨의 몸통
      line(g, [26, 22, 30, 32, 27, 40], C2, 1.1); line(g, [40, 26, 37, 34], C2, 1);
      P(g, B([24, 16, 26, 6, 38, 6, 40, 16]), C3, 1.6, 0.8); P(g, R(27, 10, 10, 2.4, 1), '#2a2620', 0, 0, 0);
      P(g, B(atk ? [44, 10, 56, 6, 62, 16, 52, 20] : [46, 36, 56, 34, 58, 46, 48, 48]), C3, 1.8, 0.8);      // 큰 주먹
      P(g, B([6, 36, 16, 34, 18, 46, 8, 48]), C3, 1.8, 0.8);
    });
  } });
  // 작은 잔상: 지팡이를 든 작은 몸의 반투명한 회색 그림자
  A.add('sk2_sf_shade', { g: 'pet', rim: '#c8c8d8', draw: function (g, pose, step) {
    var C = '#c8c8d8', C2 = '#8a8aa0', atk = pose === 'atk';
    if (pose === 'die') { P(g, B([18, 60, 26, 56, 38, 56, 46, 60, 32, 62]), C2, 1, 0.3); return; }
    A.lean(g, pose, 0.2, function () {
      P(g, B([22, 58, 22, 44, 32, 38, 42, 44, 42, 58]), C, 1.4, 0.6);
      P(g, B([24, 38, 26, 28, 38, 28, 40, 38, 32, 42]), C, 1.4, 0.6); dot(g, 27, 26, 3, C2); dot(g, 37, 26, 3, C2);      // 둥근 귀
      line(g, atk ? [38, 46, 58, 30] : [42, 58, 44, 30], '#a07850', 1.6);
    });
  } });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, hs = X.hs, out = U.out, u01 = U.u01, frame = U.frame;
function kind(name, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V, x, y) { if (V && V.sim && V.sim.result) return; if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } g.save(); try { return d.call(this, g, p, f, time, V, x, y); } finally { g.restore(); } }; return X.kind(name, spec); }      // 판이 끝나면 그리지 않는다 · 자리 없이 부르면 칸에서
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function path(g, P, c, w, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function S(id, big) { return DS.SKILLS[DS.wiUlt(id, big)]; }
function last(id, big) { var B = S(id, big).beats; return B[B.length - 1]; }
function open(c, col, dur, sfx) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.dim(dur).castPose(col).sfx(sfx || 'magic'); }
function both(id, fn) { [false, true].forEach(function (big) { K.reg(id, big, fn(big)); }); }
function follow(V, p) { var w = p.tid != null && V && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function uid(c) { return c.u && c.u.id; }
function onIds(c, n, fn) { var k = 0; (c.ids || []).slice(0, n).forEach(function (id) { var q = c.pos(id); if (q) fn(id, q, k++); }); }

// ── 도우너: 화면 가장자리를 거꾸로 도는 시곗바늘과 다시 번쩍이는 맞은 자리 ──
kind('dn_clock', { L: 2, draw: function (g, p, f, time, V, x, y) {      // 화면에 붙은 큰 시계 테두리 (거꾸로 돈다)
  var W = g.canvas.width, H = g.canvas.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46, a = fade(f, 0.12, 0.25) * 0.55, an = -f * TAU * (p.big ? 2 : 1.2), i;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.strokeStyle = '#8ae0c8'; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
  for (i = 0; i < 12; i++) { var t = i / 12 * TAU; g.beginPath(); g.moveTo(cx + cos(t) * R * 0.92, cy + sin(t) * R * 0.92); g.lineTo(cx + cos(t) * R, cy + sin(t) * R); g.stroke(); }
  g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(an - PI / 2) * R * 0.8, cy + sin(an - PI / 2) * R * 0.8); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(an * 0.2) * R * 0.5, cy + sin(an * 0.2) * R * 0.5); g.stroke(); g.restore();
} });
kind('dn_echo', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 되감긴 자리: 같은 칸에 거꾸로 접히는 별빛
  var a = 1 - f, R = 16 * (1 - out(f)) + 4, i; g.save(); g.globalAlpha = a; g.strokeStyle = '#e8fff8'; g.lineWidth = 1.6;
  for (i = 0; i < 6; i++) { var t = i / 6 * TAU - f * 3; g.beginPath(); g.moveTo(x + cos(t) * R, y - 10 + sin(t) * R * 0.6); g.lineTo(x + cos(t) * (R + 6), y - 10 + sin(t) * (R + 6) * 0.6); g.stroke(); } g.restore();
} });
both('douner', function (big) {
  return { motion: big ? '시간을 두 번 되감아 같은 자리 치기' : '시곗바늘을 거꾸로 돌려 다시 치기',
    cast: function (c) { open(c, '#8ae0c8', last('douner', big) + 0.6, 'magic'); c.fx('dn_clock', { x: c.ux, y: c.uy, big: big, dur: last('douner', big) + 0.5 }); },
    beat: function (c, i) { onIds(c, 6, function (id, q) { c.fx('dn_echo', { x: q[0], y: q[1], dur: 0.5 }); }); c.sfx(i ? 'runeTick' : 'zap').shake(0.1); } };
});

// ── 고길동: 빗자루가 그리는 반원과 공중에서 뒤집히는 둥근 밥상 ──
kind('gd_broom', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var o = follow(V, p), q = out(f), an = p.a0 + p.s * q * 2.6, a = 1 - u01((f - 0.6) / 0.4), R = 30, i;
  g.save(); g.translate(o[0], o[1] - 8); g.globalAlpha = a * 0.5; g.strokeStyle = '#e8d8a0'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R, Math.min(p.a0, an), Math.max(p.a0, an)); g.stroke();
  g.rotate(an); g.globalAlpha = a; g.fillStyle = '#7a5030'; g.fillRect(0, -1.2, R - 8, 2.4); g.fillStyle = '#d8b860';
  g.beginPath(); g.moveTo(R - 9, -2); g.lineTo(R + 6, -7); g.lineTo(R + 7, 7); g.lineTo(R - 9, 2); g.fill(); g.strokeStyle = '#a88a40'; g.lineWidth = 0.8; for (i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(R - 4, i); g.lineTo(R + 6, i * 2.6); g.stroke(); } g.restore();
} });
kind('gd_table', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 번쩍 들려 뒤집히는 둥근 밥상
  var q = f, by = y - 10 - sin(q * PI) * 40, a = 1 - u01((f - 0.85) / 0.15); frame(g, x, by, q * PI, function () { g.globalAlpha = a; g.fillStyle = '#8a5a30'; g.beginPath(); g.ellipse(0, 0, 16, 5, 0, 0, TAU); g.fill();
    g.fillStyle = '#5a3a1a'; g.fillRect(-10, 2, 2, 6); g.fillRect(8, 2, 2, 6); dot(g, -6, -3, 2.4, '#f0f0e8', a); dot(g, 5, -3, 2.4, '#f0f0e8', a); });
} });
both('gildong', function (big) {
  return { motion: big ? '빗자루 세 번에 밥상 뒤집기' : '빗자루로 이쪽저쪽 쓸기',
    cast: function (c) { open(c, '#c8a05a', last('gildong', big) + 0.6, 'swoosh'); },
    beat: function (c, i, L) { if (L && big) c.fx('gd_table', { x: c.ux, y: c.uy, dur: 0.8 }); else c.fx('gd_broom', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a0: i % 2 ? 0.4 : PI - 0.4, s: i % 2 ? 1 : -1, dur: 0.35 });
      c.sfx(L ? 'slam' : 'swoosh').shake(L ? 0.26 : 0.08); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#d8b860', '#7a5030'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8); } };
});

// ── 둘리: 내민 초록 손가락과 통통 튀는 깡통 · 냄비 · 고무공 ──
kind('dl_thing', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적 자리에 물건 하나 (멈춘 동안)
  var o = follow(V, p), el = f * p.dur, a = Math.min(1, el / 0.12, (p.dur - el) / 0.15), b = Math.abs(sin(el * 7)) * 6, k = p.sd % 3; g.save(); g.translate(o[0], o[1] - 4 - b); g.globalAlpha = a;
  if (k === 0) { g.fillStyle = '#c8ccd4'; g.fillRect(-5, -12, 10, 12); g.fillStyle = '#e83a3a'; g.fillRect(-5, -9, 10, 4); }      // 깡통
  else if (k === 1) { g.fillStyle = '#5a5a60'; g.beginPath(); g.ellipse(0, -5, 9, 5, 0, 0, PI); g.fill(); g.fillRect(-9, -7, 18, 2); g.fillRect(9, -8, 5, 1.6); }      // 냄비
  else { dot(g, 0, -6, 6, '#3a8ae8', a); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.beginPath(); g.arc(0, -6, 6, 0.3, 1.6); g.stroke(); }      // 고무공
  var w = V && V.vu && V.vu[p.tid]; if (w) w.alpha = el < p.dur - 0.1 ? 0.15 : 1; g.restore();
} });
kind('dl_finger', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), q = out(u01(f / 0.3)), a = fade(f, 0.05, 0.3); frame(g, o[0], o[1] - 14, p.a, function () { g.globalAlpha = a; g.fillStyle = '#5ac85a';
  g.beginPath(); g.ellipse(4, 0, 5, 3.4, 0, 0, TAU); g.fill(); g.fillRect(6, -1.2, 8 * q, 2.4); dot(g, 14 * q + 6, 0, 2.6 * q, '#ffffff', a * 0.8); }); } });
kind('dl_ice', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = fade(f, 0.1, 0.3); g.save(); g.translate(x, y + 2); g.globalAlpha = a * 0.8; g.fillStyle = '#c8eeff';
  g.beginPath(); g.moveTo(-14, 4); g.lineTo(-10, -4); g.lineTo(8, -6); g.lineTo(14, 4); g.closePath(); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.stroke(); g.restore(); } });
both('dooly', function (big) { var Bt = S('dooly', big).beats, hold = big ? 1.4 : 1.0;
  return { motion: big ? '빙하 타고 와서 호이 호이' : '초록 손가락으로 호이',
    cast: function (c) { open(c, '#5ac85a', 2, 'magic'); c.fx('dl_finger', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a: c.ang, dur: 0.9 }); if (big) c.fx('dl_ice', { x: c.ux, y: c.uy, dur: 1.2 }); },
    beat: function (c, i, L) { if (!i) { onIds(c, 8, function (id, q, k) { c.fx('dl_thing', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sd: k + q[0], dur: hold }); }); c.sfx('magic'); return; }
      c.sfx('water').shake(L ? 0.2 : 0.1); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#8ad0ff', '#ffffff'], 6, { spd: 40, up: 50, grav: 160, life: 0.5 }); }, 8); } };
});

// ── 희동이: 바닥에 뒤집힌 장난감 상자와 사방으로 튀어 가는 장난감 ──
kind('hd_box', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = fade(f, 0.08, 0.2), tilt = out(u01(f / 0.2)) * 0.9; frame(g, x + 6, y + 2, tilt, function () { g.globalAlpha = a; g.fillStyle = '#ff8ab0'; g.fillRect(-8, -12, 16, 12);
  g.fillStyle = '#ffd84a'; g.fillRect(-8, -12, 16, 3); g.strokeStyle = '#3a1a24'; g.lineWidth = 0.8; g.strokeRect(-8, -12, 16, 12); }); } });
kind('hd_toy', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 통통 튀며 날아가는 장난감들 (p.toys 마다 하나, 조각 하나가 모두 날린다)
  if (f > 0.97) return; var T2 = p.toys || [p]; for (var j = 0; j < T2.length; j++) toy(g, V, p, T2[j], f);
} });
function toy(g, V, p, t, f) {
  var o = follow(V, t), q = f, bx = p.sx + (o[0] - p.sx) * q, by = p.sy + (o[1] - 8 - p.sy) * q - Math.abs(sin(q * PI * 2)) * 18, k = t.sd % 3;
  frame(g, bx, by, q * 8, function () { if (k === 0) { g.fillStyle = '#f0f0f0'; g.fillRect(-2, -5, 4, 8); g.fillStyle = '#ff8ab0'; g.fillRect(-1.4, -7, 2.8, 2); }      // 젖병
    else if (k === 1) { dot(g, 0, -3, 3, '#ffd84a', 1); g.fillStyle = '#c86a2a'; g.fillRect(-0.8, 0, 1.6, 4); }      // 딸랑이
    else { dot(g, 0, 0, 3.4, '#ffd84a', 1); dot(g, 2.6, -2.6, 1.8, '#ffd84a', 1); g.fillStyle = '#ff8a2a'; g.fillRect(4, -3, 2.4, 1.4); } });      // 고무 오리
}
both('huidong', function (big) {
  return { motion: big ? '으앙 울며 장난감 여덟 번 쏟기' : '장난감 상자를 뒤집어 던지기',
    cast: function (c) { open(c, '#ffb0c8', last('huidong', big) + 0.6, 'swoosh'); c.fx('hd_box', { x: c.ux, y: c.uy, dur: last('huidong', big) + 0.6 }); if (big) c.shake(0.1); },
    beat: function (c, i) { var T2 = []; onIds(c, 5, function (id, q, k) { T2.push({ tid: id, lx: q[0], ly: q[1], sd: i + k }); }); if (T2.length) c.fx('hd_toy', { x: T2[0].lx, y: T2[0].ly, toys: T2, sx: c.ux * 16 + 14, sy: c.uy * 16 - 6, dur: 0.3 }); c.sfx('tap'); } };
});

// ── 또치: 줄무늬 천막 꼭대기의 둥근 조명과 그 빛 속의 긴 다리 ──
kind('tc_spot', { L: 0, draw: function (g, p, f, time, V, x, y) { var R = (p.r + 0.4) * 16, a = fade(f, 0.15, 0.4) * 0.35; g.save(); g.globalAlpha = a; g.fillStyle = '#ffe08a'; g.beginPath(); g.moveTo(x, y - 40);
  g.lineTo(x - R, y + 4); g.lineTo(x + R, y + 4); g.closePath(); g.fill(); g.globalAlpha = a * 1.5; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.4, 0, 0, TAU); g.fill(); g.restore(); } });
kind('tc_kick', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), q = out(f), a = 1 - f; frame(g, o[0], o[1] - 4, p.a0 + p.s * q * 2.2, function () { g.globalAlpha = a; g.strokeStyle = '#ffd84a'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(24, 0); g.stroke(); g.fillStyle = '#e83a3a'; g.beginPath(); g.ellipse(26, 0, 4, 2.6, 0, 0, TAU); g.fill(); g.globalAlpha = a * 0.4; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 26, -0.5, 0.5); g.stroke(); }); } });
both('ttochi', function (big) {
  return { motion: big ? '별 조명 아래 긴 다리로 네 번 차기' : '서커스 천막을 펴고 긴 다리로 차기',
    cast: function (c) { open(c, '#e83a3a', last('ttochi', big) + 0.6, 'chant'); c.fx('tc_spot', { x: c.ux, y: c.uy, r: 1.2, dur: last('ttochi', big) + 0.6 }); },
    beat: function (c, i, L) { c.fx('tc_kick', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a0: i % 2 ? -0.6 : PI + 0.6, s: i % 2 ? 1 : -1, dur: 0.35 }); c.sfx(L ? 'slam' : 'punch').shake(L ? 0.24 : 0.08);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, big ? ['#ffd84a', '#e83a3a', '#ffffff'] : ['#e83a3a', '#ffffff'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8); } };
});

// ── 머스탱: 장갑 낀 손가락에서 적과 적을 잇는 불씨의 지그재그 줄 ──
kind('ms_snap', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), a = 1 - f, R = 4 + 10 * out(f); g.save(); g.translate(o[0] + 6 * p.s, o[1] - 14); g.globalAlpha = a; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0, 0, 4, 3, 0, 0, TAU); g.fill();
  g.strokeStyle = '#ffe0a0'; g.lineWidth = 1.4; for (var i = 0; i < 6; i++) { var t = i / 6 * TAU; g.beginPath(); g.moveTo(cos(t) * R * 0.6, sin(t) * R * 0.6); g.lineTo(cos(t) * R, sin(t) * R); g.stroke(); } g.restore(); } });
kind('ms_zig', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 점을 잇는 불씨 지그재그 (chain 사건마다)
  var a = 1 - f, q = out(u01(f / 0.25)), x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 4, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 4, P2 = [], i, n = 6;
  for (i = 0; i <= n; i++) { var t = i / n * q; P2.push([x0 + (x1 - x0) * t + (i % 2 ? 4 : -4) * (i && i < n ? 1 : 0), y0 + (y1 - y0) * t - (i % 2 ? 3 : -3) * (i && i < n ? 1 : 0)]); }
  path(g, P2, '#ff6a2a', 3, a); path(g, P2, '#ffe0a0', 1, a); dot(g, P2[P2.length - 1][0], P2[P2.length - 1][1], 4 * a + 1, '#ffb040', a);
} });
kind('ms_pillar', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적 자리에서 터지는 둥근 폭발: 흰 섬광, 불꽃 공, 사방으로 뻗는 불살, 검은 연기 고리
  var q = out(u01(f / 0.35)), a = f < 0.5 ? 1 : (1 - f) / 0.5, i, R = 4 + q * 20; g.save();
  dot(g, x, y - 8, R * 1.3, '#2a1a14', a * 0.3 * q); dot(g, x, y - 8, R, '#ff6a2a', a * 0.85); dot(g, x, y - 8, R * 0.6, '#ffb040', a); dot(g, x, y - 8, R * 0.3 * (1 - f), '#ffffff', a);
  g.globalAlpha = a; g.strokeStyle = '#ffe0a0'; g.lineWidth = 1.6; for (i = 0; i < 10; i++) { var an = i / 10 * TAU + 0.3; g.beginPath(); g.moveTo(x + cos(an) * R * 0.8, y - 8 + sin(an) * R * 0.8); g.lineTo(x + cos(an) * (R + 8 * q), y - 8 + sin(an) * (R + 8 * q)); g.stroke(); }
  g.restore();
} });
both('mustang', function (big) {
  return { motion: big ? '손가락을 두 번 튕겨 불씨 다섯 번' : '손가락을 튕겨 불씨를 튀기기',
    cast: function (c) { open(c, '#ff6a2a', last('mustang', big) + 0.6, 'fire'); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: 0.4 }); },
    beat: function (c, i, L) { c.sfx(L ? 'boom' : 'emberPop').shake(L ? 0.24 : 0.08); if (L) c.hits(function (tx, ty) { c.fx('ms_pillar', { x: tx, y: ty, dur: 0.6 }); }, 6); else { zig(c, 'ms_zig', 0.04); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: 0.3 }); } } };
});
// 연쇄의 그림: 박자마다 맞은 적을 가까운 차례로 이어 줄을 긋는다 (엔진은 둘레를 한꺼번에 친다)
function zig(c, k, sh) { var P2 = []; onIds(c, 7, function (id, q) { P2.push(q); }); if (!P2.length) return; var cur = [c.ux, c.uy], left = P2.slice(), i = 0;
  while (left.length) { left.sort(function (a, b) { return Math.abs(a[0] - cur[0]) + Math.abs(a[1] - cur[1]) - Math.abs(b[0] - cur[0]) - Math.abs(b[1] - cur[1]); }); var nx = left.shift(); c.fx(k, { x: nx[0], y: nx[1], ax: cur[0], ay: cur[1], bx: nx[0], by: nx[1], d: i * sh, dur: 0.45 }); cur = nx; i++; } }

// ── 알폰스: 하얀 원 둘레에 솟은 돌 기둥들과 그 사이의 커다란 갑옷 실루엣 ──
kind('al_circle', { L: 0, draw: function (g, p, f, time, V, x, y) { var q = out(u01(f / 0.3)), a = fade(f, 0.05, 0.3), R = 2.6 * 16 * q, i; g.save(); g.globalAlpha = a * 0.9; g.strokeStyle = p.big ? '#e83a3a' : '#f4f4ff'; g.lineWidth = 2;
  for (i = 0; i < (p.big ? 2 : 1); i++) { var RR = R * (1 - i * 0.25); g.beginPath(); g.ellipse(x, y + 4, RR, RR * 0.46, 0, 0, TAU); g.stroke(); }
  g.beginPath(); for (i = 0; i < 3; i++) { var t = i / 3 * TAU - PI / 2; g[i ? 'lineTo' : 'moveTo'](x + cos(t) * R * 0.7, y + 4 + sin(t) * R * 0.32); } g.closePath(); g.stroke(); g.restore(); } });
kind('al_armor', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), a = fade(f, 0.15, 0.3) * 0.35; g.save(); g.translate(o[0], o[1] + 4); g.globalAlpha = a; g.fillStyle = '#8a8a96';
  g.beginPath(); g.moveTo(-16, 0); g.lineTo(-18, -30); g.lineTo(-10, -40); g.lineTo(10, -40); g.lineTo(18, -30); g.lineTo(16, 0); g.fill(); g.fillRect(-7, -52, 14, 12); g.fillStyle = '#ffe0a0'; g.fillRect(-4, -47, 2, 2); g.fillRect(2, -47, 2, 2); g.restore(); } });
kind('al_crumble', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = 1 - f, i; g.save(); for (i = 0; i < 7; i++) { var t = hs(i, 4) * TAU, d = out(f) * 18; dot(g, x + cos(t) * d, y - 6 + sin(t) * d * 0.5 + f * 10, 2.4, '#8a8a90', a); } g.restore(); } });
both('alphonse', function (big) {
  return { motion: big ? '붉은 연성진에 돌기둥 다섯' : '하얀 원에서 돌주먹 기둥 셋',
    cast: function (c) { open(c, '#a8a8b0', last('alphonse', big) + 0.8, 'quakeHit'); c.fx('al_circle', { x: c.ux, y: c.uy, big: big, dur: last('alphonse', big) + 0.8 }); c.fx('al_armor', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, dur: last('alphonse', big) + 0.6 }); },
    beat: function (c, i, L) { c.sfx('slam').shake(L ? 0.28 : 0.14); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#c8c8d0', '#5a5a60'], 5, { spd: 50, up: 40, life: 0.4 }); }, 8); } };
});

// ── 에드워드: 두 겹의 돌창 한가운데에서 땅이 부풀어 일어서는 돌 거인 ──
kind('ed_spikes', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둘레에 두 겹으로 솟는 돌창
  var a = 1 - u01((f - 0.6) / 0.4), i, n = 14; g.save();
  for (var ring = 0; ring < p.n; ring++) { var R = (1.2 + ring * 0.9) * 16, up = out(u01((f - ring * 0.12) / 0.25)); for (i = 0; i < n; i++) { var t = (i + ring * 0.5) / n * TAU, bx = x + cos(t) * R, by = y + 4 + sin(t) * R * 0.46, h = 16 * up;
    g.globalAlpha = a; g.fillStyle = sin(t) > 0 ? '#9a948a' : '#6a645a'; g.beginPath(); g.moveTo(bx - 3, by); g.lineTo(bx + cos(t) * 2, by - h); g.lineTo(bx + 3, by); g.fill(); } }
  g.restore();
} });
kind('ed_clap', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), a = 1 - f, R = 6 + 18 * out(f); g.save(); g.globalAlpha = a; g.strokeStyle = '#6ac8ff'; g.lineWidth = 1.6; for (var i = 0; i < 5; i++) { var t = hs(i, 3) * TAU;
  g.beginPath(); g.moveTo(o[0] + cos(t) * R * 0.3, o[1] - 10 + sin(t) * R * 0.3); g.lineTo(o[0] + cos(t + 0.3) * R * 0.7, o[1] - 10 + sin(t - 0.3) * R * 0.7); g.lineTo(o[0] + cos(t) * R, o[1] - 10 + sin(t) * R); g.stroke(); } g.restore(); } });
both('edward', function (big) {
  return { motion: big ? '돌창 세 겹과 더 큰 돌 거인' : '돌창 두 겹 속에서 돌 거인 일으키기',
    cast: function (c) { open(c, '#e8c84a', last('edward', big) + 0.7, 'quakeHit'); c.fx('ed_clap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, dur: 0.5 }); },
    beat: function (c, i, L) { if (!i) c.fx('ed_spikes', { x: c.ux, y: c.uy, n: big ? 3 : 2, dur: last('edward', big) + 0.4 }); c.sfx(L ? 'slam' : 'quakeHit').shake(L ? 0.32 : 0.1); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#9a948a', '#e8c84a'], 4, { spd: 50, up: 40, life: 0.4 }); }, 8); } };
});

// ── 리자: 좁아지는 화면 끝의 십자 겨눔과 한 줄기 총알 빛 ──
kind('rz_scope', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 대상 위에서 좁혀지는 십자 겨눔
  var o = follow(V, p), q = out(u01(f / 0.8)), R = 40 - 28 * q, a = fade(f, 0.1, 0.15); g.save(); g.translate(o[0], o[1] - 8); g.globalAlpha = a; g.strokeStyle = '#ff4a3a'; g.lineWidth = 1.4;
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); for (var i = 0; i < 4; i++) { var t = i * PI / 2; g.beginPath(); g.moveTo(cos(t) * (R - 6), sin(t) * (R - 6)); g.lineTo(cos(t) * (R + 8), sin(t) * (R + 8)); g.stroke(); } dot(g, 0, 0, 1.2, '#ff4a3a', a); g.restore();
} });
kind('rz_vign', { L: 2, draw: function (g, p, f, time, V, x, y) { var W = g.canvas.width, H = g.canvas.height, a = fade(f, 0.2, 0.2) * 0.5, k = out(u01(f / 0.6)); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = '#000000';
  var bw = W * 0.12 * k, bh = H * 0.1 * k; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh); g.fillRect(0, 0, bw, H); g.fillRect(W - bw, 0, bw, H); g.restore(); } });
kind('rz_shot', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = 1 - f; g.save(); path(g, [[p.sx, p.sy], [p.ex, p.ey]], '#fff4c0', 2.4 * (1 - f) + 0.4, a); g.restore(); } });
kind('rz_hawk', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 각성: 대상 위를 크게 도는 매의 그림자와 땅에 비친 그림자
  var a = fade(f, 0.15, 0.25), an = f * TAU * 1.2, bx = x + cos(an) * 26, by = y - 34 + sin(an) * 8, fl = V && V.calmN ? 0 : sin(time * 12) * 0.25; g.save();
  g.globalAlpha = a * 0.3; g.fillStyle = '#000'; g.beginPath(); g.ellipse(bx, y + 4, 9, 2.4, 0, 0, TAU); g.fill();
  g.translate(bx, by); g.rotate(an + PI / 2); g.globalAlpha = a; g.fillStyle = '#3a2a1a'; for (var s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(fl); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(8, -6, 16, -2); g.lineTo(9, 1); g.lineTo(13, 3); g.lineTo(2, 3); g.fill(); g.restore(); }
  g.beginPath(); g.ellipse(0, 1, 2.6, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-3, 6); g.lineTo(0, 10); g.lineTo(3, 6); g.fill(); g.restore();
} });
both('riza', function (big) { var Bt = S('riza', big).beats;
  return { motion: big ? '숨을 고르고 두 번 좁혀 쏘기' : '십자 겨눔으로 엄호 사격',
    cast: function (c) { open(c, '#d8c88a', Bt[0] + 0.5, 'magic'); c.fx('rz_vign', { x: c.ux, y: c.uy, dur: Bt[0] + 0.4 }); },
    beat: function (c) { onIds(c, 1, function (id, q) { c.fx('rz_shot', { x: q[0], y: q[1], sx: c.ux * 16 + 8, sy: c.uy * 16 - 8, ex: q[0] * 16 + 8, ey: q[1] * 16 - 8, dur: 0.25 }); }); c.sfx('arrow').shake(0.18).stop(0.05); } };
});
// 겨눔은 맞는 순간보다 먼저 보여야 한다: 시전 사건의 대상에 바로 건다
(function () { var F = [DS.SKFX && DS.SKFX.w_riza, DS.SKFX && DS.SKFX.w_riza_x]; F.forEach(function (F1, k) { if (!F1) return; var c0 = F1.cast; F1.cast = function (c) { c0(c); var T0 = c.e && c.e.tiles && c.e.tiles[0]; if (k && T0) c.fx('rz_hawk', { x: T0[0], y: T0[1], dur: 1.3 }); var T = c.e && c.e.tiles && c.e.tiles[0]; if (T) c.fx('rz_scope', { x: T[0], y: T[1], lx: T[0], ly: T[1], dur: (k ? 0.6 : 0.35) + 0.15 }); }; }); })();

// ── 포: 두 손 사이로 모인 바람이 손가락 하나를 접자 풀린다 ──
function poArc(g, r, h, dy, lo, hi, w, c, a) {
  g.globalAlpha = a; g.lineWidth = w; g.strokeStyle = c;
  g.beginPath(); g.ellipse(0, dy, r, h, 0, lo, hi); g.stroke();
}
function poPetal(g, x, y, t, a) {
  g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(t); g.scale(0.7 + 0.3 * cos(t * 2), 1);
  g.globalAlpha = a; g.fillStyle = '#cb5051'; g.fillRect(-2, -1, 4, 3); g.fillRect(-1, 2, 2, 1);
  g.fillStyle = '#ff9894'; g.fillRect(-2, -2, 4, 3); g.fillRect(-1, 1, 2, 1);
  g.fillStyle = '#fff4d9'; g.fillRect(-2, -2, 2, 1); g.fillRect(1, -2, 1, 2); g.restore();
}
kind('po_hands', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var o = follow(V, p), z = follow(V, p.aim), big = p.big, calm = V.calmN, n = V.lite || calm ? 4 : 9;
  var q = u01(f * p.dur / p.wait), a = u01(q * 6), k = out(q / (big ? 0.88 : 0.65)), bend = u01((q - 0.72) / 0.2);
  var i, t, r = 9 + (1 - k) * (big ? 20 : 9), u = (big ? 0.18 : 0.42) + (big ? 0.37 : 0.13) * k;
  g.translate(o[0] + (z[0] - o[0]) * u, o[1] + (z[1] - o[1]) * u + 3);
  if (z[0] < o[0]) g.scale(-1, 1);
  if (big) for (i = 0; i < n; i++) {
    t = TAU * i / n + (calm ? 0 : k * 2.6);
    poPetal(g, cos(t) * (r + 4), sin(t) * r * 0.62 + 9 - 14 * k, t + (calm ? 0 : k * 2), a * (1 - bend * 0.85));
  }
  for (i = 0; i < 2; i++) {
    t = i * PI + (calm ? 0 : k * 2.2);
    poArc(g, r, r * 0.76, 0, t, t + 2.4, 2, '#f99526', a * 0.75);
    poArc(g, r, r * 0.76, -0.5, t + 1, t + 2.4, 1, '#fffaaa', a);
  }
  dot(g, 0, 0, 9, '#ffb826', a * 0.3);
  // 두 손이 맞물리면 오른쪽에 선 작은 손가락만 안으로 꺾인다.
  g.save(); g.translate(5 + (1 - k) * 4, 0); g.rotate(-1.6 * bend);
  g.fillStyle = '#70341f'; g.globalAlpha = a; g.fillRect(-2, -8, 4, 9);
  g.fillStyle = '#ffcc56'; g.fillRect(-1, -7, 2, 7); g.fillStyle = '#fffada'; g.fillRect(-1, -7, 1, 3); g.restore();
  for (i = -1; i <= 1; i += 2) {
    g.save(); g.scale(i, 1); g.translate((1 - k) * 4, 0); g.globalAlpha = a;
    g.fillStyle = '#70341f'; g.fillRect(-1, -4, 6, 9); g.fillRect(4, -2, 3, 6);
    g.fillStyle = '#ffaf36'; g.fillRect(0, -3, 4, 7); g.fillRect(4, -1, 2, 4);
    g.fillStyle = '#fff5c7'; g.fillRect(0, -3, 3, 5); g.fillRect(3, -1, 2, 2);
    g.fillStyle = '#cc6627'; g.fillRect(1, 0, 2, 1); g.fillRect(1, 2, 3, 1); g.restore();
  }
  if (bend) {
    var tip = u01((q - 0.87) / 0.13) * (1 - u);
    dot(g, Math.abs(z[0] - o[0]) * tip, (z[1] - o[1]) * tip - 1, 1 + 1.5 * bend, '#fffef3', bend);
  }
} });
// 금빛 물결은 맞은 자리에 남긴다. 적이 밀려도 중심은 따라가지 않는다.
kind('po_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var big = p.big, calm = V.calmN, lite = V.lite || calm, i, t, q, r, h, a, R = (big ? 73 : 52) * (calm ? 0.7 : 1);
  g.translate(x, y - 2);
  for (i = 0; i < (lite ? 1 : big ? 3 : 2); i++) {
    q = f * (big ? 1.5 : 1.22) - i * (big ? 0.24 : 0.18);
    if (q < 0 || q >= 1) continue;
    r = 4 + (R - i * 10) * (1 - (1 - q) * (1 - q));
    h = r * (0.56 - q * 0.18); a = (1 - q * q) * (i ? 0.8 : 1);
    poArc(g, r, h, 2, 0, TAU, 4 - q * 3, '#802f11', a * 0.74);
    poArc(g, r, h, 0, 0, TAU, 4.8 - q * 4, '#ffac22', a);
    poArc(g, r, h, -1, 0, TAU, 3 - q * 2, '#fff18c', a);
    for (t = 0; t < TAU; t += PI) poArc(g, r, h, -1, t + q, t + q + 1.3, 1.5, '#fffff4', a);
    if (!lite && !i) {
      poArc(g, r + 4, h + 3, 0, 0, TAU, 1, '#ffd442', a);
      // 앞쪽 물결에 실려가며 잘게 갈라지는 금빛.
      g.save(); g.scale(1, h / r); g.globalAlpha = a;
      for (var j = 0; j < 16; j++) {
        g.rotate(PI / 8); g.fillStyle = j % 2 ? '#ffca41' : '#fffccf';
        g.fillRect(r + 2, -1, (1 - q) * (j % 3 ? 6 : 13), 2.5);
        g.fillRect(r - 6, 1, 2, 2);
      }
      g.restore();
    }
  }
  if (big) for (i = 0; i < (lite ? 5 : 15); i++) {
    t = i * TAU / (lite ? 5 : 15) + f * (calm ? 0 : 0.6);
    r = 5 + (R - i % 3 * 13) * out(f * 0.89);
    poPetal(g, cos(t) * r, sin(t) * r * 0.48 - sin(f * PI) * (i % 4) * 5 + f * 7, t + (calm ? 0 : f * 5), u01((1 - f) * 3));
  }
  if (big && f > 0.22) {
    a = fade((f - 0.22) / 0.78, 0.16, 0.4);
    for (i = 0; i < 5; i++) {
      t = i * TAU / 5; r = 2 + 3 * out((f - 0.22) * 2);
      poPetal(g, sin(t) * r, -cos(t) * r, t, a);
    }
    dot(g, 0, 0, 2, '#fff280', a);
  }
} });
kind('po_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = 1 - f, r = (p.big ? 26 : 18) * (V.calmN ? 0.5 : 1), i;
  g.translate(x, y - 2); dot(g, 0, 0, r * a * 0.6, '#ffb21c', a * 0.5);
  for (i = 0; i < (V.lite || V.calmN ? 2 : 4); i++) {
    if (i === 2) g.rotate(PI / 4);
    U.slit(g, r * (i ? 0.82 : 2.1) * (1 - f * f), (i > 1 ? 2 : 5) * a, '#ffffff', '#ffe763', '#ff8e15', a);
    g.rotate(PI / 2);
  }
} });
function poClose(c) { if (c.po) c.po.t = c.po.dur; }
both('po', function (big) { var Bt = S('po', big).beats;
  return { motion: big ? '마음을 모아 금빛 고리 크게' : '새끼손가락을 접어 금빛 고리',
    cast: function (c) {
      open(c, '#ffd84a', Bt[0] + 0.6, 'qi');
      var aim = { lx: c.cx, ly: c.cy };
      c.who(false, function (x, y, i, u) { aim.tid = u.id; }, 1);
      c.po = c.fx('po_hands', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, aim: aim, big: big, wait: Bt[0], dur: Bt[0] + 0.3 });
    },
    cancel: poClose,
    beat: function (c) {
      poClose(c);
      onIds(c, 1, function (id, q) {
        c.fx('po_ring', { x: q[0], y: q[1], big: big, dur: big ? 1.12 : 0.8 });
        c.fx('po_snap', { x: q[0], y: q[1], big: big, dur: 0.28 });
      });
      c.sfx('boom').shake(0.3).stop(0.06).flash('#ffd84a', 0.06);
    } };
});

// ── 타이렁: 적과 적 사이를 튀는 회색 표범의 잔상 줄 ──
kind('tl_dash', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = 1 - f, x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 6, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 6, q = out(u01(f / 0.3)), ex = x0 + (x1 - x0) * q, ey = y0 + (y1 - y0) * q;
  path(g, [[x0, y0], [ex, ey]], '#8a8e98', 5, a * 0.5); path(g, [[x0, y0], [ex, ey]], '#f0f2f8', 1.2, a);
  frame(g, ex, ey, Math.atan2(y1 - y0, x1 - x0), function () { g.globalAlpha = a; g.fillStyle = '#6a6e78'; g.beginPath(); g.ellipse(0, 0, 8, 3.4, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(8, -1, 3, 2.4, 0, 0, TAU); g.fill(); g.fillRect(-14, -0.6, 7, 1.2); }); } });
both('tailung', function (big) {
  return { motion: big ? '잔상이 두 바퀴 튀며 찌르기' : '표범 잔상이 적에서 적으로 튀기',
    cast: function (c) { open(c, '#8a8e98', last('tailung', big) + 0.6, 'qi'); },
    beat: function (c, i, L) { if (!L) zig(c, 'tl_dash', 0.05); c.sfx(L ? 'slam' : 'punch').shake(L ? 0.22 : 0.08); c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#f0f2f8', '#8a8e98'], 4, { spd: 60, up: 20, life: 0.4 }); }, 6); } };
});

// ── 타이그리스: 주먹 마디 넷에 남는 자국. 내리찍을 때는 땅으로, 비틀 때는 밀려간 길로 힘이 빠진다 ──
var tgInk = '#371526', tgRed = '#d9341d', tgOrange = '#ff8423', tgGold = '#ffce42', tgWhite = '#fffbdc', tgPrint = [];
function tgBox(g,c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); }
// 빠른 연타에도 마디 사이의 먹선이 뭉개지지 않게 한 번씩만 찍어 둔다.
function tgSeal(big) {
  var k=big?1:0;
  if (tgPrint[k]) return tgPrint[k];
  var cv=document.createElement('canvas'), g=cv.getContext('2d'), r=big?tgRed:tgOrange;
  cv.width=15; cv.height=16;
  tgBox(g,tgInk,3,2,8,12); tgBox(g,tgRed,2,3,8,10);
  for (var i=0;i<4;i++) {
    var x=i===0?7:i===1?9:i===2?8:6, y=i*4;
    tgBox(g,tgInk,x-1,y,6,4); tgBox(g,r,x-3,y+1,7,3);
    tgBox(g,tgGold,x,y+1,4,2); tgBox(g,tgWhite,x+1,y,3,2);
    tgBox(g,tgInk,x-1,y+3,5,1);
  }
  tgBox(g,tgOrange,2,5,5,7); tgBox(g,tgInk,0,5,4,1);
  tgBox(g,tgInk,2,8,4,1); tgBox(g,tgInk,1,11,3,1);
  tgBox(g,big?tgWhite:tgGold,4,6,2,2); tgBox(g,tgWhite,6,4,2,2);
  return tgPrint[k]=cv;
}
// 꼬리 두 줄을 반 바퀴 어긋나게 감는다. 뒤로 넘어간 줄은 가늘고 어둡게.
function tgTwist(g,len,r,turn,low) {
  var step=low?2:1;
  for (var j=0;j<2;j++) for (var i=0;i<len;i+=step) {
    var q=i/len, a=turn+j*PI+q*TAU, h=cos(a)>0, w=sin(q*PI), y=sin(a)*r*(0.65+0.35*w);
    if (low && !h) continue;
    tgBox(g,h?tgRed:tgInk,i-len,y-1,step+1,Math.ceil(w*4)+1);
    tgBox(g,h?tgGold:tgOrange,i-len,y-1,step+1,h?3:1);
    if (h&&!low) tgBox(g,tgWhite,i-len,y-1,2,1);
  }
}
kind('tg_wind', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var o=follow(V,p), q=V.calmN?0.6:u01(p.t/p.span), low=DS.ultMotion.compact(V);
  g.translate(Math.round(o[0]),Math.round(o[1])); g.rotate(p.an);
  g.globalAlpha=V.calmN?0.55:0.4+0.6*out(q);
  if (p.big) {
    g.translate(p.coil?7:10,0); tgTwist(g,21,11-q*5,q*PI,low);
  } else {
    for (var i=-1;i<=1;i++) {
      var x=-18+q*9-Math.abs(i)*3, y=i*(8-4*q);
      tgBox(g,tgRed,x-3,y,9,2); tgBox(g,tgGold,x,y,6,1); tgBox(g,tgWhite,x+5,y-1,2,2);
    }
  }
} });
kind('tg_mark', { L:1, ink:true, draw:function (g,p,f,time,V) {
  var o=follow(V,p), calm=V.calmN, low=DS.ultMotion.compact(V), q=calm?0.6:out(f*2);
  var down=p.fin&&!p.big, twist=p.fin&&p.big, t=calm?0.45:f, an=p.an;
  var len=down?22:18, dx=o[0]-p.x*16-8, dy=o[1]-p.y*16-4;
  // 벽에 막히면 제자리에 감고, 밀릴 때는 이동한 만큼만 길게 푼다.
  if (twist&&p.push) {
    var d=Math.min(p.push,Math.hypot(dx,dy));
    if (d>0.5) { len=9+d; an=Math.atan2(dy,dx); }
  }
  g.translate(Math.round(o[0]),Math.round(o[1]+(down?4:0)));
  g.rotate(an); g.imageSmoothingEnabled=false;
  var fade=u01(1.4-1.55*f), reach=calm?0:down?0:q*4-1;
  g.globalAlpha=fade*(calm?0.66:0.96);
  if (twist) tgTwist(g,len+2,11-t*5,-t*TAU,low);
  g.translate(Math.round(reach),0);
  var trail=Math.round((twist?len*0.65:len)*(1-0.72*t));
  for (var j=-1;j<=1;j++) {
    var w=trail-(j?5+j:0), y=j*3;
    if (w<3) continue;
    tgBox(g,tgRed,2-w,y-1,w-2,3);
    tgBox(g,j?tgOrange:tgGold,-w,y-1,w,2);
    if (!low) {
      tgBox(g,j?tgGold:tgWhite,-w+2,y-1,w-2,1);
      tgBox(g,tgOrange,-w-4,y,3,1);
    }
  }
  var size=p.fin?16:13;
  g.drawImage(tgSeal(p.big),-Math.round(size*0.62),-Math.round(size/2),size,size);
  if (low||t>0.65||down) return;
  g.globalAlpha=u01(1.4-t*2.3);
  for (var i=-1;i<=1;i++) {
    var a=i*0.83, r=7+q*(i?6:8);
    g.save(); g.rotate(a);
    tgBox(g,tgOrange,r-3,-1,5,2); tgBox(g,tgWhite,r-2,-1,3,1);
    tgBox(g,tgGold,r+3,1,1,1); g.restore();
  }
} });
kind('tg_ground', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {
  var low=DS.ultMotion.compact(V), t=V.calmN?0.5:f, q=out(t*2), w=Math.round(q*18);
  g.translate(Math.round(x),Math.round(y)+5);
  g.globalAlpha=u01(1.5-1.6*f);
  for (var s=-1;s<=1;s+=2) {
    g.scale(-1,1);
    for (var i=0;i<w;i+=2) {
      var v=(i<6?i:i<10?i-5:17-i)*s*0.48;
      tgBox(g,tgInk,i,v,3,3); tgBox(g,t<0.25?tgWhite:tgOrange,i,v,2,1);
    }
    if (low) continue;
    if (t<0.45) {
      tgBox(g,tgOrange,w-7,-1,10,2); tgBox(g,tgWhite,w-5,-1,9,1);
      tgBox(g,tgGold,w+3,-4,3,1);
    }
    for (i=0;i<4;i++) {
      var a=u01(t*(1.2+i*0.15)), bx=3+(8+i*3)*out(a), by=-4*a*(1-a)*(i%2?7:15)+i-2;
      tgBox(g,tgInk,bx,by,3,3); tgBox(g,'#ab5634',bx,by,2,2); tgBox(g,tgGold,bx,by,2,1);
    }
  }
} });
function tgRead(c,ev,i) {
  var p=c.tg.launch;
  if (!p||!ev[i].last) return;
  while (++i<ev.length) {
    var e=ev[i]; if (DS.ultMotion.beatBoundary(e.t)) break;
    if (e.t==='knock'&&e.id===p.tid&&!e.pull) {
      var w=c.V.vu[p.tid];
      if (w) p.push=Math.hypot(e.x-w.tx,e.y-w.ty)*16;
      break;
    }
  }
}
both('tigress', function (big) {
  var beats=S('tigress',big).beats;
  return { motion: big ? '다섯 번 몰아치고 비틀어 날리기' : '한 적 앞에서 주먹 세 번',
    cast: function (c) {
      open(c, '#ff8a2a', last('tigress', big) + 0.5, 'qi');
      var a=c.tg={cast:c.v&&c.v.cast,pieces:[]};
      if (big) c.readBeat=tgRead;
      a.wind=c.fx('tg_wind',{x:c.ux,y:c.uy,lx:c.ux,ly:c.uy,tid:uid(c),big:big,an:c.ang,span:beats[0],dur:beats[0]+0.15});
      a.pieces.push(a.wind);
    },
    cancel: function (c) {
      if (!c.tg) return;
      DS.ultMotion.cancelPose(c,c.tg);
      c.tg.pieces.forEach(function (p) { if (p) p.t=p.dur; });
    },
    beat: function (c,i,fin) {
      var a=c.tg;
      if (a.wind) a.wind.t=a.wind.dur;
      onIds(c,1,function (id,q) {
        var x=q[0],y=q[1],an=Math.atan2(y-c.uy,x-c.ux);
        if (fin&&!big) a.pieces.push(c.fx('tg_ground',{x:x,y:y,dur:0.58}));
        var p=c.fx('tg_mark',{x:x,y:y,lx:x,ly:y,tid:id,big:big,fin:fin,
          an:fin?(big?an:PI/2):an+[-0.58,0.58,-0.9,0.9,0][i],dur:fin?0.49:big?0.23:0.45});
        a.pieces.push(p);
        if (fin&&big) a.launch=p;
        if (i===beats.length-2) {
          var span=beats[i+1]-beats[i]-0.12;
          a.wind=c.fx('tg_wind',{x:x,y:y,lx:x,ly:y,tid:id,big:big,coil:true,d:0.12,an:big?an:PI/2,span:span,dur:span+0.12});
          a.pieces.push(a.wind);
        }
      });
      c.sfx(fin?'slam':'punch').shake(fin?0.3:0.1);
      if (fin) c.stop(0.06);
    } };
});

// ── 시푸: 적 둘레에 둥글게 선 작은 잔상들과 가운데로 내리치는 지팡이 ──
kind('sf_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 대상 둘레에 둥글게 서서 차례로 뛰어드는 작은 잔상들
  var o = follow(V, p), n = p.n, i, a = fade(f, 0.08, 0.25) * 0.7; g.save();
  for (i = 0; i < n; i++) { var t = i / n * TAU + f * 2, hit = u01(1 - Math.abs(f * p.dur - p.hits[i % p.hits.length]) / 0.1), R = 22 * (1 - hit * 0.6), bx = o[0] + cos(t) * R, by = o[1] - 4 + sin(t) * R * 0.5;
    g.globalAlpha = a; g.fillStyle = '#c8c8d8'; g.beginPath(); g.ellipse(bx, by, 4, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(bx, by - 8, 3.4, 0, TAU); g.fill(); dot(g, bx - 2.4, by - 10.6, 1.4, '#c8c8d8', a); dot(g, bx + 2.4, by - 10.6, 1.4, '#c8c8d8', a);
    g.strokeStyle = '#a07850'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx + 3, by + 4); g.lineTo(bx + 5, by - 10); g.stroke(); }
  g.restore();
} });
kind('sf_staff', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), q = out(u01(f / 0.4)), a = 1 - u01((f - 0.6) / 0.4); g.save(); g.translate(o[0], o[1] - 8); g.globalAlpha = a; g.strokeStyle = '#a07850'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(0, -40 + q * 30); g.lineTo(0, -10 + q * 18); g.stroke(); if (q >= 1) { g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 10, 18 * f, 6 * f, 0, 0, TAU); g.stroke(); } g.restore(); } });
both('shifu', function (big) { var Bt = S('shifu', big).beats;
  return { motion: big ? '잔상 여섯이 돌고 기를 모은 지팡이' : '작은 잔상 넷과 지팡이 내려치기',
    cast: function (c) { open(c, '#c8c8d8', Bt[Bt.length - 1] + 0.6, 'qi'); var T = c.e && c.e.tiles && c.e.tiles[0]; if (T) c.fx('sf_ring', { x: T[0], y: T[1], lx: T[0], ly: T[1], n: big ? 6 : 4, hits: Bt.slice(0, -1), dur: Bt[Bt.length - 1] + 0.3 }); },
    beat: function (c, i, L) { if (L) onIds(c, 1, function (id, q) { c.fx('sf_staff', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.6 }); }); c.sfx(L ? 'slam' : 'punch').shake(L ? 0.28 : 0.06); } };
});
})();
