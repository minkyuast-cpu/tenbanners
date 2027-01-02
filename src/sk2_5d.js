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
K.pet('tc_tent', { name: '서커스 천막', size: 1.5, base: 'm_sister', sprite: 'sk2_tc_tent', rise: 'tc_rise', still: 1, idle: 1, bare: 1, hp: 1.3, c: ['#e83a3a', '#2a0a0a', '#fff0f0'],
  pulse: { every: 3, r: 2, eff: [D(0.25, 0, MIX)], aid: [{ t: 'gauge', v: 12 }], k: 'tc_spot' } });
K.pet('tc_tent2', { name: '서커스 천막', size: 1.7, base: 'm_sister', sprite: 'sk2_tc_tent', rise: 'tc_rise', still: 1, idle: 1, bare: 1, hp: 1.5, c: ['#e83a3a', '#2a0a0a', '#fff0f0'],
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
K.pet('al_pillar', { name: '돌주먹 기둥', size: 1.3, base: 'm_sword', sprite: 'sk2_al_pillar', rise: 'al_rise', still: 1, hp: 1.1, over: { mv: 0 }, c: ['#a8a8b0', '#2a2a30', '#f0f0f8'] });
K.pet('al_pillar2', { name: '돌주먹 기둥', size: 1.5, base: 'm_sword', sprite: 'sk2_al_pillar', rise: 'al_rise', still: 1, hp: 1.1, over: { mv: 0 }, c: ['#a8a8b0', '#2a2a30', '#f0f0f8'],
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

// ── 도우너 (8.9.32 다듬기, 붓은 K.G): 화면 가장자리를 거꾸로 도는 큰 시계, 맞은 적 발밑마다 남아 거꾸로 도는 작은 시계, 되감길 때마다 안으로 접혔다 터지는 청록 고리, 끝에는 자리마다 서는 빛기둥 ──
var DN = { c: '#8ae0c8', d: '#1c6a5c', w: '#e8fff8', k: '#08201c' };
kind('dn_clock', { L: 2, draw: function (g, p, f, time, V, x, y) {      // 화면에 붙은 큰 시계 테두리 (거꾸로 돈다): 어두운 테 · 청록 · 흰 심
  var W = g.canvas.width, H = g.canvas.height, cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.46, a = fade(f, 0.12, 0.25) * 0.6, an = -f * TAU * (p.big ? 2 : 1.2), i, pass, t;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.lineCap = 'round';
  for (pass = 0; pass < 3; pass++) { g.globalAlpha = a * (pass ? 1 : 0.6); g.strokeStyle = pass === 0 ? DN.k : pass === 1 ? DN.c : DN.w; var w = pass === 0 ? 7 : pass === 1 ? 3.4 : 1;
    g.lineWidth = w; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.beginPath(); for (i = 0; i < 12; i++) { t = i / 12 * TAU; g.moveTo(cx + cos(t) * R * (i % 3 ? 0.94 : 0.89), cy + sin(t) * R * (i % 3 ? 0.94 : 0.89)); g.lineTo(cx + cos(t) * R, cy + sin(t) * R); } g.stroke();
    g.lineWidth = w + 1.4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(an - PI / 2) * R * 0.8, cy + sin(an - PI / 2) * R * 0.8); g.stroke(); g.lineWidth = w; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + cos(an * 0.2) * R * 0.5, cy + sin(an * 0.2) * R * 0.5); g.stroke(); }
  g.restore();
} });
kind('dn_marks', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 맞은 적 발밑의 작은 시계 (남는 자리). 박자마다 밝아지고 끝나면 천천히 식는다
  var G = K.G, M = p.m || [], j, i, o, t = p.t, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.7 ? 1 - u01((fin - 0.7) / 1.4) : 1, an = -time * 2.4, R = 15, lastAt = p.at && p.at.length ? t - p.at[p.at.length - 1] : 9, hot = 1 - u01(lastAt / 0.4);
  if (!G) return; g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.5);
  for (j = 0; j < M.length; j++) { o = follow(V, M[j]); var x = o[0], y = o[1] + 5;
    G.soft(g, x, y, R * 1.5, DN.k, 0.75, 0.5); G.glow(g, x, y, R * 1.3, DN.c, (0.3 + 0.4 * hot) * cool, 0.5); G.ring(g, x, y, R, DN.c, 0.85 * cool, { w: 2 }); G.ring(g, x, y, R - 3.4, DN.w, 0.5 * cool, { w: 0.8 });
    if (V.calmN) continue; g.save(); g.translate(x, y); g.scale(1, 0.5); g.globalAlpha *= cool; g.strokeStyle = DN.w; g.lineCap = 'round'; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 12; i += V.lite ? 3 : 1) { g.moveTo(cos(i / 12 * TAU) * (R - 2.6), sin(i / 12 * TAU) * (R - 2.6)); g.lineTo(cos(i / 12 * TAU) * (R - 0.6), sin(i / 12 * TAU) * (R - 0.6)); }
    g.moveTo(0, 0); g.lineTo(cos(an + j) * (R - 4), sin(an + j) * (R - 4)); g.moveTo(0, 0); g.lineTo(cos(an * 0.25 + j) * (R - 8), sin(an * 0.25 + j) * (R - 8)); g.stroke(); g.restore(); }
} });
kind('dn_echo', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 한 박자: 첫 박자는 청록 별, 되감는 박자는 고리가 안으로 접혔다 터진다. 마지막은 빛기둥 (한 조각이 모두)
  var G = K.G, M = p.m || [], j, o, q; if (!G) return;
  for (j = 0; j < M.length; j++) { o = follow(V, M[j]); var x = o[0], y = o[1] - 6;
    if (p.i) { q = u01(f / 0.35); if (q < 1) { G.ring(g, x, y + 10, 30 * (1 - out(q)) + 3, DN.w, q, { w: 1 + 3 * q }); G.slash(g, x, y, -f * 9 + j, 17, 0.5, DN.c, { arc: 2.4, w: 0.16, stay: 0.01, lag: 0, tail: 0.02 }); } }
    q = p.i ? u01((f - 0.3) / 0.7) : f; if (p.i && f < 0.3) continue;
    G.flare(g, x, y, (p.fin ? 19 : 14) * (1 - q * 0.6), DN.w, (1 - q) * 0.95, 0.4 + j); G.glow(g, x, y, 18, DN.c, (1 - q) * 0.7); G.ring(g, x, y + 10, 5 + 20 * out(q), DN.c, (1 - q) * (1 - q), { w: 2.4 });
    if (!V.lite && !V.calmN) G.sparks(g, x, y, q, j + 3 + p.i * 5, DN.w, { n: 6, r: 20, up: 0.7, len: 5 });
    if (p.fin && q < 0.7) { G.pillar(g, x, y + 10, 15 * (1 - q / 0.7), y + 10 - (V.cam.y - 14), DN.d, 0.7 * (1 - q / 0.7)); G.pillar(g, x, y + 10, 10 * (1 - q / 0.7), y + 10 - (V.cam.y - 14), DN.c, 0.9 * (1 - q / 0.7)); G.pillar(g, x, y + 10, 4 * (1 - q / 0.7), y + 10 - (V.cam.y - 14), DN.w, 0.9 * (1 - q / 0.7)); } }
} });
both('douner', function (big) { var Z = last('douner', big);
  return { motion: big ? '시간을 두 번 되감아 같은 자리 치기' : '시곗바늘을 거꾸로 돌려 다시 치기',
    cast: function (c) { open(c, '#8ae0c8', Z + 0.6, 'magic'); c.fx('dn_clock', { x: c.ux, y: c.uy, big: big, dur: Z + 0.5 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.dnM) c.dnM.t = c.dnM.dur; },
    beat: function (c, i, L) { var M = []; onIds(c, 4, function (id, q) { M.push({ tid: id, lx: q[0], ly: q[1] }); }); if (!M.length) return;
      if (!c.dnM) c.dnM = c.fx('dn_marks', { x: M[0].lx, y: M[0].ly, m: M.map(function (q) { return { tid: q.tid, lx: q.lx, ly: q.ly }; }), at: [], dur: Z + 2.6 });
      if (c.dnM) { c.dnM.at.push(c.dnM.t); if (L) c.dnM.fat = c.dnM.t; }
      c.fx('dn_echo', { x: M[0].lx, y: M[0].ly, m: M, i: i, fin: L, dur: L ? 0.85 : 0.6 });
      c.sfx(i ? 'runeTick' : 'zap').shake(L ? (big ? 0.42 : 0.32) : 0.14).stop(L ? 0.06 : 0.03).light(M[0].lx, M[0].ly, 44, DN.c, L ? 0.8 : 0.5, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) c.boom('slam').flash(DN.w, 0.07).wash(DN.c, 0.06, 0.7); } };
});

// ── 고길동 (이어받은 바퀴에 새로 그림): 사람 키 세 배의 싸리비가 땅을 긁으며 반원을 그린다. 솔 자국이 겹겹이 남고 먼지와 지푸라기가 날린다 → 기본의 마지막은 빗자루를 번쩍 들어 내리친다 → 각성의 마지막은 커다란 둥근 밥상이 번쩍 들려 뒤집히고, 밥그릇과 국, 숟가락과 반찬이 온 하늘로 날아간다
//    → 그릇이 땅에서 팽이처럼 돌다 멎고 지푸라기가 오래 내린다 ──
var GD2 = { b: '#d8a84a', d: '#6a4010', w: '#fff0d0', k: '#24160a', s: '#f0d070' };
function gdBroom(g, x, y, an, L, sp) {      // 싸리비: 대나무 자루, 끈 두 줄, 부챗살로 퍼진 솔. sp 는 솔이 뒤로 눕는 정도
  var B = K.B5, c = cos(an), s = sin(an), i, H = L * 0.58, hx = x + c * H, hy = y + s * H; B.rib(g, [[x - c * 12, y - s * 12], [hx, hy]], function () { return 3; }, [GD2.k, '#a87434', '#e8bc74'], 1); for (i = 1; i < 5; i++) { var q = H * i / 5; B.rib(g, [[x + c * q + s * 3.4, y + s * q - c * 3.4], [x + c * q - s * 3.4, y + s * q + c * 3.4]], function () { return 0.9; }, [GD2.d, GD2.d, null], 1); } var N = 13; for (i = 0; i < N; i++) { var u = i / (N - 1) * 2 - 1, a2 = an + u * 0.43 - sp * 0.3, l = (L - H) * (1 - 0.14 * u * u) * (0.94 + 0.1 * hs(i, 3)); B.rib(g, [[hx - c * 5 - s * u * 3, hy - s * 5 + c * u * 3], [hx + cos(an + u * 0.3) * l * 0.5, hy + sin(an + u * 0.3) * l * 0.5], [hx + cos(a2) * l, hy + sin(a2) * l]], function (z) { return 2.9 * (1 - 0.72 * z); }, [GD2.k, i % 3 === 0 ? '#b8842c' : i % 3 === 1 ? GD2.b : GD2.s, i % 2 ? '#fff0b0' : null], 1); } for (i = 0; i < 2; i++) { var e = 2 + i * 7; B.rib(g, [[hx + c * e + s * (5 + i * 2.4), hy + s * e - c * (5 + i * 2.4)], [hx + c * e - s * (5 + i * 2.4), hy + s * e + c * (5 + i * 2.4)]], function () { return 1.9; }, [GD2.k, '#d83a2a', '#ff9a80'], 1); } }
function gdStraw(g, x, y, l, r, a) { if (a <= 0) return; K.B5.rib(g, [[x - cos(r) * l, y - sin(r) * l], [x + cos(r) * l, y + sin(r) * l]], function () { return 0.9; }, [GD2.d, GD2.s, null], a); }
function gdDish(g, x, y, k, r, n, a) {      // 밥상 위의 것들: 0 밥그릇 · 1 국그릇 · 2 김치 접시 · 3 숟가락 · 4 생선
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.globalAlpha *= a; g.lineJoin = 'round'; function el(X, Y, A, C, c, w) { g.beginPath(); g.ellipse(X, Y, A, C, 0, 0, TAU); if (w) { g.strokeStyle = GD2.k; g.lineWidth = 2; g.stroke(); } g.fillStyle = c; g.fill(); } if (n < 2) { if (!n) { el(0, -4, 7.4, 6.4, '#ffffff', 1); g.fillStyle = '#e4e4ee'; for (var i = 0; i < 6; i++) g.fillRect(-5 + i * 1.9, -6 + (i % 3) * 1.6, 1.3, 0.9); } g.beginPath(); g.moveTo(-9, -3); g.lineTo(9, -3); g.quadraticCurveTo(7.4, 6, 3.4, 7); g.lineTo(-3.4, 7); g.quadraticCurveTo(-7.4, 6, -9, -3); g.closePath(); g.strokeStyle = GD2.k; g.lineWidth = 2; g.stroke(); g.fillStyle = n ? '#c87a34' : '#e8f0ff'; g.fill(); g.fillStyle = n ? '#f0b070' : '#3a6ad0'; g.fillRect(-7.6, -0.6, 15, 1.6); if (n) { el(0, -3, 9, 2.6, '#e8a048', 1); el(1, -3, 3, 1, '#fff0c0'); } } else if (n === 2) { el(0, 1, 11, 4.6, '#f4f6ff', 1); el(0, 0, 7.6, 3, '#e03a24'); el(-3, -1.4, 3.4, 1.8, '#ff7a50'); el(3, -1, 2.6, 1.5, '#ffe0a0'); } else if (n === 3) { K.B5.rib(g, [[-12, 0], [6, 0]], function () { return 1.3; }, [GD2.k, '#c8d0e0', '#ffffff'], 1); el(9, 0, 4.6, 3.2, '#dce4f4', 1); el(8, -0.8, 2, 1, '#ffffff'); } else { g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(-3, -6, 7, 0); g.lineTo(13, -5); g.lineTo(12, 5); g.lineTo(7, 0); g.quadraticCurveTo(-3, 6, -11, 0); g.closePath(); g.strokeStyle = GD2.k; g.lineWidth = 2; g.stroke(); g.fillStyle = '#c8843a'; g.fill(); g.strokeStyle = '#7a4414'; g.lineWidth = 1; g.beginPath(); g.moveTo(-4, -2.6); g.lineTo(-2, 2.6); g.moveTo(0, -2.8); g.lineTo(2, 2.6); g.stroke(); el(-7, -0.6, 1, 1, GD2.k); } g.restore(); }
kind('gd_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쓸린 자리: 겹겹의 솔 자국과 먼지, 끝의 금과 도는 그릇
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, j, q, fin = p.fat != null ? t - p.fat : -1, R = 50; y += 6; g.globalAlpha *= a; G.soft(g, x, y, 62, '#2a1c0c', 0.55 * Math.min(1, p.at.length), 0.5); for (i = 0; i < p.at.length; i++) { var d = t - p.at[i], s = i % 2 ? 1 : -1, hd = V.calmN ? 1 : out(u01((d + 0.06) / 0.2)); for (j = 0; j < 7; j++) B.rib(g, B.tr(function (u) { var an = (s > 0 ? -2.7 : -0.44) + s * 4.1 * u + i * 0.5, r = R * (0.62 + 0.085 * j); return [x + cos(an) * r, y + sin(an) * r * 0.5]; }, 0.02 * j, hd, 18), function (z) { return 1.5 * sin(PI * z) + 0.3; }, [GD2.d, j % 2 ? '#e0bc78' : '#8a5c20', null], 0.75); if (d < 0.9 && !V.calmN) for (j = 0; j < (V.lite ? 3 : 7); j++) { var b = (s > 0 ? -2.7 : -0.44) + s * 4.1 * j / 7 + i * 0.5; if (d > j * 0.02) G.puff(g, x + cos(b) * R * 1.05, y + sin(b) * R * 0.5, u01((d - j * 0.02) / 0.8), j + i * 7, '#e0cca0', 0.6, { n: 3, r: 17, s: 9, rise: 12, flat: 1 }); } } if (fin < 0) return; B.crk(g, x, y, 80, 261, 0.9, 1 - u01((fin - 0.3) / 1.5), '#ffb040', GD2.w, { n: 9, r0: V.calmN ? 1 : out(u01(fin / 0.13)) }); for (i = 0; i < 3; i++) { q = u01((fin - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 14 + 112 * out(q), i === 1 ? '#ffffff' : GD2.s, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.7 }); } if (!V.calmN && fin < 1.3) for (i = 0; i < (V.lite ? 6 : 14); i++) { var an2 = i / 14 * TAU, dd = 24 + 92 * out(u01(fin / 1)); G.puff(g, x + cos(an2) * dd, y + sin(an2) * dd * 0.48, u01(fin / 1.3), i + 3, '#e0cca0', 0.7, { n: 2, r: 14, s: 13, rise: 15, flat: 1 }); }
} });
kind('gd_broom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 빗자루: 반원을 쓸고 지나간다. slam 이면 높이 들었다 내리친다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, X = o[0], Y = o[1] - 2, a = Math.min(1, (t + 0.05) * 20) * (1 - u01((t - 0.24) / 0.16)), s = p.s, i, L = p.slam ? 124 : 100, an, q; if (p.slam) { q = V.calmN ? 1 : Math.pow(u01((t + 0.01) / 0.07), 2); var a0 = -PI / 2 - s * 0.5, a1 = s > 0 ? 0.24 : PI - 0.24; an = a0 + (a1 - a0) * q; if (!V.calmN) B.rib(g, B.tr(function (u) { var b = a0 + (an - a0) * u; return [X + cos(b) * L, Y + sin(b) * L]; }, 0, 1, 18), function (z) { return 19 * B.drop(z) * a; }, [GD2.d, GD2.b, '#ffffff'], a, 1); g.save(); g.globalAlpha *= a; gdBroom(g, X, Y, an, L, 0); g.restore(); if (t > 0.05 && !V.calmN) B.blast(g, X + cos(a1) * L * 0.8, Y + sin(a1) * L * 0.8, 44, u01((t - 0.05) / 0.5), 7, ['#ffffff', GD2.s, '#b07a2c', '#5a4020'], V.lite ? 6 : 12); } else { q = V.calmN ? 0.5 : out(u01((t + 0.06) / 0.2)); var w0 = (s > 0 ? -2.7 : -0.44) + p.i * 0.5, rot = w0 + s * 4.1 * q, tx = X + cos(rot) * L * 0.78, ty = Y + 9 + sin(rot) * L * 0.42, ex = X + cos(rot) * 7, ey = Y - 17 + sin(rot) * 4, dx = tx - ex, dy = ty - ey, l2 = Math.sqrt(dx * dx + dy * dy); if (!V.calmN) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var b = w0 + s * 4.1 * u, r = L * (0.8 - 0.13 * i); return [X + cos(b) * r, Y + 8 + sin(b) * r * 0.54]; }, Math.max(0, u01((t - 0.06) / 0.28)), Math.max(0.03, q), 26), function (z) { return [9, 5, 3][i] * B.drop(z); }, [GD2.d, i ? GD2.s : GD2.b, '#fff6dc'], a * (i ? 0.5 : 0.7), i ? 1 : 0); g.save(); g.globalAlpha *= a; gdBroom(g, ex, ey, Math.atan2(dy, dx), Math.max(46, l2 + 12), -s); g.restore(); } if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 12); i++) { var z2 = u01(t / 0.45), b3 = i * 0.52, r3 = (34 + 52 * hs(i, 3)) * out(z2); gdStraw(g, X + cos(b3) * r3, Y + sin(b3) * r3 * 0.5 - 42 * 4 * z2 * (1 - z2) * hs(i, 5), 5, z2 * 8 + i, 1 - z2); }
} });
kind('gd_table', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둥근 밥상: 번쩍 들렸다 뒤집혀 쾅 떨어진다. 차려 놓은 것이 온 하늘로 날아간다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, h = p.hit, up = V.calmN ? 0 : t < h ? out(u01(t / (h * 0.62))) * (t > h - 0.09 ? 1 - Math.pow((t - h + 0.09) / 0.09, 2) : 1) : 0, rot = V.calmN ? PI : PI * G.io(u01((t - h * 0.35) / (h * 0.6))), a = Math.min(1, t * 14) * (1 - u01((t - h - 0.45) / 0.3)), Y = y + 4 - 96 * up, i, W = 56, sq = Math.abs(cos(rot)) * 0.3 + 0.14, fl = cos(rot) > 0 ? 1 : -1, n = t - h; G.soft(g, x, y + 9, 56 * (1 - 0.4 * up), '#1c0f06', 0.6 * a, 0.45); g.save(); g.globalAlpha *= a; g.translate(x, Y); for (i = -1; i <= 1; i += 2) B.rib(g, [[i * 34, 0], [i * 39, fl * 21]], function () { return 4; }, [GD2.k, '#7a3c14', '#c87a3c'], 1); [[GD2.k, 2.6, 5], ['#6a3010', 0, 5], [fl > 0 ? '#c8783a' : '#8a4818', 0, 0]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); g.ellipse(0, c[2] * fl, W + c[1], W * sq + c[1], 0, 0, TAU); g.fill(); }); g.strokeStyle = fl > 0 ? '#f0b474' : '#b06a30'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, W - 5, (W - 5) * sq, 0, 0, TAU); g.stroke(); g.beginPath(); g.ellipse(0, 0, W * 0.6, W * 0.6 * sq, 0, 0, TAU); g.stroke(); g.restore(); var N = V.lite ? 7 : 14; for (i = 0; i < N; i++) { var an = i / N * TAU, t1 = t - h * 0.45, r = W * 0.6; if (t1 < 0 || V.calmN) { if (!V.calmN) gdDish(g, x + cos(an) * r, Y - 4 + sin(an) * r * sq, 1, 0, i % 5, a); continue; } var d = r + 112 * (1 - Math.exp(-t1 * 1.9)) * (0.5 + 0.8 * hs(i, 3)), T = 0.95 + 0.35 * hs(i, 5), q = t1 / T, z = q < 1 ? 1 - q : 0, gy = y + 8 + sin(an) * d * 0.5, yy = q < 1 ? (Y * z * 0 + gy - (118 + 62 * hs(i, 7)) * 4 * q * (1 - q) - 80 * z * z * up) : gy - 9 * Math.abs(sin((q - 1) * 11)) * Math.max(0, 1 - (q - 1) * 2); gdDish(g, x + cos(an) * d, yy, 1.45, q < 1 ? t1 * 9 * (i % 2 ? 1 : -1) + i : 0.2 * sin(t1 * 16 + i) * Math.max(0, 1 - (q - 1) * 1.1), i % 5, u01((p.dur - t) / 0.7)); if (i % 5 === 1 && q < 0.8) for (var j = 0; j < 4; j++) G.soft(g, x + cos(an) * (d - 7 * j), yy + 5 + 4 * j, 4.4 - j * 0.7, '#e8a048', 0.9 * (1 - q), 1); } if (n > 0 && n < 0.5 && !V.calmN) { B.blast(g, x, y + 2, 60, u01(n / 0.5), 13, ['#ffffff', GD2.s, '#b07a2c', '#5a4020'], V.lite ? 7 : 15); for (i = 0; i < 12; i++) { var b = i * 0.52, e = out(u01(n / 0.5)), rr = (34 + 74 * hs(i, 9)) * e; B.rock(g, x + cos(b) * rr, y + sin(b) * rr * 0.5 - 74 * 4 * u01(n / 0.5) * (1 - u01(n / 0.5)) * hs(i, 2), 5 * (1 - n), i, n * 15, [GD2.k, '#8a4818', '#e0a060', '#5a2c0c']); } }
} });
kind('gd_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 지푸라기가 나풀나풀 내린다
  var B = K.B5; if (!B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2) * u01((p.dur - t) / 1), i, Q = B.scr(V); for (i = 0; i < (V.lite ? 9 : 24); i++) { var q = (t * (0.24 + 0.14 * hs(i, 3)) + hs(i, 5)) % 1; gdStraw(g, Q.x0 + Q.w * hs(i, 7) + 15 * sin(t * 2.2 + i), Q.y0 + (y + 44 - Q.y0) * q, 4 + 4 * hs(i, 9), 1.2 * sin(t * 2.2 + i) + i, a * Math.min(1, q * 7, (1 - q) * 5)); }
} });
both('gildong', function (big) { var Bt = S('gildong', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '빗자루 세 번에 밥상 뒤집기' : '빗자루로 이쪽저쪽 쓸기',
    cast: function (c) { open(c, '#c8a05a', Z + 0.6, 'swoosh'); c.gdF = c.fx('gd_floor', { x: c.ux, y: c.uy, at: [], dur: Z + 4 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '다 나가!' : '이놈들!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.gdF) c.gdF.t = c.gdF.dur; if (c.gdT) c.gdT.t = c.gdT.dur; },
    beat: function (c, i, L) { if (c.gdF) { if (!L) c.gdF.at.push(c.gdF.t); else c.gdF.fat = c.gdF.t; } var s = L ? (c.u.face < 0 ? -1 : 1) : i % 2 ? 1 : -1;
      if (!(L && big)) c.fx('gd_broom', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: s, i: i, slam: L, dur: L ? 0.6 : 0.46 }); else if (c.gdT) c.gdT.hit = c.gdT.t; if (big && i === Bt.length - 2) c.gdT = c.fx('gd_table', { x: c.ux, y: c.uy, hit: Bt[i + 1] - Bt[i], dur: 3.6 }); if (L) c.fx('gd_rain', { x: c.ux, y: c.uy, dur: 4.2 });
      c.sfx(L ? 'slam' : 'swoosh').shake(L ? (big ? 0.5 : 0.4) : 0.22).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) { c.boom('quakeHit').flash(GD2.w, 0.07).wash(GD2.b, 0.05, 0.6); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } } };
});

// ── 둘리 (이어받은 바퀴에 새로 그림): 통통한 초록 손가락이 쑥 나와 끝에서 무지갯빛 별 회오리가 날아간다 → 펑! 적이 커다란 깡통 · 냄비 · 고무공이 되어 통통 튄다 → 하늘에서 커다란 양동이가 기울어 얼음 섞인 찬물이 폭포처럼 쏟아진다 (각성은 빙하를 타고 미끄러져 오고, 양동이가 두 번 쏟는다)
//    → 물웅덩이가 출렁이고 얼음 조각과 별이 오래 반짝인다 ──
var DL = { g: '#5ad85a', gd: '#1c7a2a', gl: '#d0ffb8', y: '#ffe04a', k: '#0e2414', w: '#3aa8f0', wl: '#d8f6ff', wd: '#1450a0' };
function dlStar(g, x, y, r, rot, c, a) { if (r <= 0 || a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.48 : r; g.lineTo(cos(i * PI / 5 - PI / 2) * q, sin(i * PI / 5 - PI / 2) * q); } g.closePath(); g.lineJoin = 'round'; g.strokeStyle = DL.k; g.lineWidth = 2; g.stroke(); g.fillStyle = c; g.fill(); g.restore(); }
function dlIce(g, x, y, r, rot, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; function P(q, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < q.length; i += 2) g.lineTo(q[i] * r, q[i + 1] * r); g.fill(); } P([-1.15, -0.6, 0.2, -1.2, 1.2, -0.4, 1, 0.9, -0.3, 1.2, -1.2, 0.5], '#1a5a9a'); P([-0.9, -0.5, 0.2, -0.95, 0.95, -0.3, 0.8, 0.7, -0.25, 0.95, -0.95, 0.4], '#8ad8ff'); P([-0.9, -0.5, 0.2, -0.95, 0.95, -0.3, -0.1, 0], '#f4fdff'); g.restore(); }
var DLC = ['#ff5a7a', '#ffb040', '#ffe04a', '#5ad85a', '#5ac0ff', '#b07aff'];
kind('dl_thing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적 자리에 커다란 물건 하나 (멈춘 동안). 나타날 때와 돌아올 때 펑
  var G = K.G, o = follow(V, p), el = p.t, a = Math.min(1, el / 0.06) * u01((p.dur - el) / 0.06), ph = V.calmN ? PI / 2 : el * 7.5 + (p.sd % 5), h = Math.abs(sin(ph)), b = V.calmN ? 0 : h * 15, sq = 1 - 0.3 * Math.pow(1 - h, 4), k = p.sd % 3, w = V && V.vu && V.vu[p.tid], i, pk = V.calmN ? 1 : G ? G.back(u01(el / 0.16)) : 1; if (w) w.alpha = el < p.dur - 0.1 ? 0.06 : 1; if (!G) return; G.soft(g, o[0], o[1] + 8, 15 - b * 0.3, DL.k, 0.6 * a, 0.45); [el / 0.35, (el - p.dur + 0.22) / 0.22].forEach(function (q, n) { if (q <= 0 || q >= 1 || V.calmN) return; G.puff(g, o[0], o[1] - 4, q, p.sd + n * 3, '#ffffff', 0.95, { n: 8, r: 25, s: 10, rise: 6 }); for (i = 0; i < 6; i++) dlStar(g, o[0] + cos(i * 1.05) * 32 * out(q), o[1] - 6 + sin(i * 1.05) * 24 * out(q), 5 * (1 - q), q * 4 + i, DLC[i], 1); });
  g.save(); g.globalAlpha *= a; g.translate(o[0], o[1] + 8 - b); g.rotate(V.calmN ? 0 : 0.28 * sin(ph * 0.5 + p.sd)); g.scale((2 - sq) * 1.75 * pk, sq * 1.75 * pk); g.lineJoin = 'round';
  if (k === 0) { g.fillStyle = DL.k; g.beginPath(); g.ellipse(0, -1.4, 7.4, 3, 0, 0, TAU); g.ellipse(0, -15, 7.4, 3, 0, 0, TAU); g.fill(); g.fillRect(-7.4, -15, 14.8, 13.6); g.fillStyle = '#8a98b0'; g.beginPath(); g.ellipse(0, -1.8, 6.4, 2.2, 0, 0, TAU); g.fill(); g.fillRect(-6.4, -15, 12.8, 13.2); g.fillStyle = '#e03048'; g.fillRect(-6.4, -12, 12.8, 8); g.fillStyle = '#ff7a88'; g.fillRect(-6.4, -12, 4, 8); g.fillStyle = '#d8e0ee'; g.fillRect(-6.4, -15, 3, 3); g.fillRect(-6.4, -4, 3, 2.6); g.fillStyle = '#ffe070'; g.beginPath(); g.arc(1.4, -8, 2.7, 0, TAU); g.fill(); g.fillStyle = '#e8eef8'; g.beginPath(); g.ellipse(0, -15, 6.4, 2.1, 0, 0, TAU); g.fill(); g.fillStyle = '#8a98b0'; g.beginPath(); g.ellipse(0.4, -15, 4.4, 1.2, 0, 0, TAU); g.fill(); g.fillStyle = DL.k; g.fillRect(-1, -15.6, 3.4, 1); }      // 깡통
  else if (k === 1) { g.fillStyle = DL.k; g.beginPath(); g.moveTo(-10, -10); g.lineTo(10, -10); g.quadraticCurveTo(9.4, 1, 4, 1); g.lineTo(-4, 1); g.quadraticCurveTo(-9.4, 1, -10, -10); g.fill(); g.fillRect(-14.4, -9.4, 28.8, 3.4); g.fillStyle = '#e8b030'; g.beginPath(); g.moveTo(-9, -9); g.lineTo(9, -9); g.quadraticCurveTo(8.4, 0, 3.6, 0); g.lineTo(-3.6, 0); g.quadraticCurveTo(-8.4, 0, -9, -9); g.fill(); g.fillStyle = '#ffe48a'; g.beginPath(); g.moveTo(-8, -9); g.lineTo(-4, -9); g.quadraticCurveTo(-5, -2, -3.4, -0.6); g.quadraticCurveTo(-7.6, -1, -8, -9); g.fill(); g.fillStyle = '#b87a14'; g.fillRect(-13.4, -8.6, 4, 1.8); g.fillRect(9.4, -8.6, 4, 1.8); g.fillStyle = DL.k; g.beginPath(); g.ellipse(0, -10.4, 10.6, 4.4, 0, PI, TAU); g.fill(); g.fillStyle = '#ffd060'; g.beginPath(); g.ellipse(0, -10.8, 9.4, 3.4, 0, PI, TAU); g.fill(); g.fillStyle = DL.k; g.beginPath(); g.arc(0, -15, 2.4, 0, TAU); g.fill(); g.fillStyle = '#e03048'; g.beginPath(); g.arc(0, -15, 1.5, 0, TAU); g.fill(); }      // 냄비
  else { g.fillStyle = DL.k; g.beginPath(); g.arc(0, -8, 9.2, 0, TAU); g.fill(); g.save(); g.beginPath(); g.arc(0, -8, 8.1, 0, TAU); g.clip(); g.translate(0, -8); g.rotate(V.calmN ? 0 : el * 5); for (i = 0; i < 6; i++) { g.fillStyle = ['#ff4a5a', '#ffffff', '#3a9af0', '#ffffff', '#ffd040', '#ffffff'][i]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 9, i * PI / 3, (i + 1) * PI / 3); g.fill(); } g.restore(); g.fillStyle = 'rgba(20,40,90,0.25)'; g.beginPath(); g.ellipse(3, -5, 5, 6, 0.5, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(-3.4, -12, 2.6, 1.6, -0.6, 0, TAU); g.fill(); }      // 고무공
  g.restore();
} });
kind('dl_finger', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 통통한 초록 손: 검지를 내밀고, 끝에서 무지개 별 회오리가 겨눈 자리로 날아간다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, k = V.calmN ? 1 : G.back(u01(t / 0.1)), a = 1 - u01((t - 0.5) / 0.25), ca = cos(p.a), sa = sin(p.a), fl = ca < -0.01 ? -1 : 1, hx = o[0] + ca * 20, hy = o[1] - 12 + sa * 20, tx = p.tx, ty = p.ty, i, L = Math.sqrt((tx - hx) * (tx - hx) + (ty - hy) * (ty - hy)) || 1, ux = (tx - hx) / L, uy = (ty - hy) / L; if (a <= 0) return;
  if (!V.calmN) { var hd = u01(t / 0.16), tl = u01((t - 0.14) / 0.3); for (i = 0; i < 6; i++) B.rib(g, B.tr(function (u) { var w = 15 * sin(u * 12 - t * 16 + i * 1.05) * sin(PI * Math.min(1, u * 0.9 + 0.1)); return [hx + ux * (22 + (L - 22) * u) - uy * w, hy + uy * (22 + (L - 22) * u) + ux * w]; }, tl, Math.max(tl + 0.03, hd), 26), function (z) { return 2.8 * (0.5 + 0.5 * z); }, ['#ffffff', DLC[i], null], a * 0.95); for (i = 0; i < 8; i++) { var q = u01(t * 4.5 - i * 0.12); if (q > 0 && q < 1) dlStar(g, hx + ux * L * q - uy * 15 * sin(i * 2), hy + uy * L * q + ux * 15 * sin(i * 2), 5.6, t * 9 + i, DLC[i % 6], 1); } }
  g.save(); g.globalAlpha *= a; g.translate(hx, hy); g.scale(fl, 1); g.rotate(Math.atan2(sa, ca * fl)); g.scale(k * 1.5, k * 1.5); var C = [DL.k, DL.g, DL.gl]; B.rib(g, [[-20, 3], [-10, 1], [-3, 0]], function () { return 5.6; }, C, 1); B.rib(g, [[2, -3], [11, -4], [19, -4]], function (z) { return 3.5 - 0.3 * z; }, C, 1); g.fillStyle = DL.k; g.beginPath(); g.ellipse(0, 1, 8.4, 7.6, 0, 0, TAU); g.fill(); g.fillStyle = DL.g; g.beginPath(); g.ellipse(0, 1, 7.2, 6.4, 0, 0, TAU); g.fill(); g.fillStyle = DL.gl; g.beginPath(); g.ellipse(-2, -2, 3.6, 2, -0.4, 0, TAU); g.fill(); for (i = 0; i < 2; i++) { g.fillStyle = DL.k; g.beginPath(); g.ellipse(6 - i, 2 + i * 4, 3.6, 2.9, 0, 0, TAU); g.fill(); g.fillStyle = i ? '#3aa83e' : '#4cc44e'; g.beginPath(); g.ellipse(6 - i, 2 + i * 4, 2.6, 1.9, 0, 0, TAU); g.fill(); } B.rib(g, [[-2, -4], [2, -9], [1, -12]], function () { return 2.6; }, C, 1); G.flare(g, 23, -4, 17 * sin(u01(t / 0.3) * PI), '#ffffff', 1, 0.3); g.restore();
} });
kind('dl_ice', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 빙하: 옆에서 미끄러져 와 발밑에 선다. 깎인 면과 흰 마루, 튀는 얼음
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, q = V.calmN ? 1 : out(u01(t / 0.4)), X = x - p.s * 190 * (1 - q), Y = y + 10, a = Math.min(1, t * 9) * u01((p.dur - t) / 0.6), i; g.globalAlpha *= a; for (i = 0; i < 3 && q < 1; i++) B.rib(g, [[X - p.s * (140 - 20 * i), Y + 2 - 5 * i], [X - p.s * 30, Y + 2 - 5 * i]], function (z) { return 5 * z; }, ['#3aa8f0', '#a8e4ff', '#ffffff'], 1 - q, 1); G.soft(g, X, Y + 8, 58, '#0a2a4a', 0.5, 0.4); g.save(); g.translate(X, Y); g.scale(p.s * 1.15, 1.15); function P(c, v, w) { g.beginPath(); for (var j = 0; j < v.length; j += 2) g.lineTo(v[j], v[j + 1]); g.closePath(); if (w) { g.strokeStyle = '#12406a'; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); } g.fillStyle = c; g.fill(); } P('#4aa8e0', [-50, -12, -40, -30, -28, -22, -14, -52, 0, -34, 12, -64, 26, -30, 38, -38, 52, -10, 38, 10, 6, 15, -30, 11], 3.4); P('#a8e8ff', [-50, -12, -40, -30, -36, -8, -28, -22, -14, -52, -10, -14, 0, -34, 12, -64, 10, -12, -24, -4]); P('#ffffff', [-40, -30, -28, -22, -34, -18, -38, -14]); P('#ffffff', [-14, -52, -4, -38, -11, -30, -19, -38]); P('#ffffff', [12, -64, 20, -42, 11, -38, 5, -46]); P('#ffffff', [38, -38, 45, -25, 37, -22, 32, -33]); P('#2a7ab8', [26, -30, 38, -22, 52, -10, 38, 10, 20, 6]); P('#dcf6ff', [-46, -9, -8, -4, 30, -7, 46, -9, 34, 1, -2, 5, -34, 1]); g.restore(); if (!V.calmN && t < 0.9) for (i = 0; i < 9; i++) { var z = t / 0.9, d = 30 + 50 * hs(i, 3) * out(z); dlIce(g, X + p.s * (20 + d * (hs(i, 5) - 0.2)), Y - 56 * 4 * z * (1 - z) * hs(i, 7), 4.4, z * 7 + i, 1 - z); }
} });
kind('dl_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 겨눈 자리의 별 둘레 → 출렁이는 물웅덩이와 떠다니는 얼음
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, tm = V.calmN ? 0 : time, w = p.wat == null ? -1 : t - p.wat; y += 6; g.globalAlpha *= a; if (w < 0) { G.glow(g, x, y, 48, DL.g, 0.4 * Math.min(1, t * 6), 0.5); for (i = 0; i < 10; i++) { var an = i / 10 * TAU + tm * 1.6; dlStar(g, x + cos(an) * 42, y + sin(an) * 20, 4.4 * out(u01(t / 0.25)), tm * 3 + i, DLC[i % 6], 0.95); } return; } var R = 56 * out(u01(w / 0.3)); B.blot(g, x, y, R, tm * 0.9, 31, [DL.wd, DL.w], 0.85, 0.08); for (i = 0; i < (V.lite ? 3 : 6); i++) { var q = (tm * 0.4 + i / 6) % 1; B.rib(g, B.tr(function (u) { var b = u * TAU, r = R * (0.1 + 0.84 * q); return [x + cos(b) * r, y + sin(b) * r * 0.48 + 1.6 * sin(u * 25 + tm * 5)]; }, 0, 1, 30), function (z) { return 1.9 * (0.5 + 0.5 * sin(z * 19 + i)); }, [DL.w, '#8ae0ff', '#ffffff'], (1 - q) * 0.95); } for (i = 0; i < 6; i++) { var b2 = i * 1.05 + 0.4; dlIce(g, x + cos(b2) * R * 0.7, y + sin(b2) * R * 0.33 + 1.6 * sin(tm * 3 + i), 5 + 2 * hs(i, 3), 0.3 * sin(tm * 1.4 + i), 1); }
} });
kind('dl_water', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 커다란 양동이가 기울어 얼음 섞인 찬물을 쏟고, 땅에서 왕관처럼 튄다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, s = p.i % 2 ? -1 : 1, pr = u01((t + 0.06) / 0.07), en = 1 - u01((t - 0.34) / 0.3), bx = x - s * 24, by = y - 104, i, W = (p.big ? 30 : 25) * en, j; if (en > 0) { for (i = 0; i < 4; i++) B.rib(g, B.tr(function (u) { return [bx + s * 19 + (x - bx - s * 19) * Math.min(1, u * 1.7) + (i - 1.5) * W * 0.36 * (0.4 + u) + 2.6 * sin(u * 17 - t * 44 + i * 2), by + 11 + (y + 5 - by - 11) * u]; }, u01((t - 0.3) / 0.3), pr, 16), function (z) { return W * (0.34 + 0.24 * z) * (0.9 + 0.1 * sin(z * 15 - t * 38 + i)); }, [DL.wd, i % 2 ? '#6ac8f8' : DL.w, DL.wl], 0.92); for (i = 0; i < 9; i++) { var v = (t * 3.4 + hs(i, 3)) % 1; dlIce(g, x + (hs(i, 5) - 0.5) * W * 1.9, by + 15 + (y - by) * v * 0.95, 5, v * 7 + i, en); } }
  g.save(); g.globalAlpha *= 1 - u01((t - 0.5) / 0.2); g.translate(bx, by - 5); g.rotate(s * 1.95 * pr); g.scale(1.5, 1.5); g.lineJoin = 'round'; g.strokeStyle = DL.k; g.lineWidth = 3; g.beginPath(); g.arc(0, -11, 15, PI * 0.96, PI * 0.04); g.stroke(); g.strokeStyle = '#d8e0ee'; g.lineWidth = 1.3; g.stroke(); function bk(m, c) { g.fillStyle = c; g.beginPath(); g.moveTo(-15 - m, -11); g.lineTo(15 + m, -11); g.lineTo(11 + m, 15 + m); g.lineTo(-11 - m, 15 + m); g.fill(); g.beginPath(); g.ellipse(0, -11, 15 + m, 4.6 + m, 0, 0, TAU); g.fill(); } bk(1.5, DL.k); bk(0, '#f04858'); g.fillStyle = '#ff98a0'; g.beginPath(); g.moveTo(-13, -8); g.lineTo(-7, -7); g.lineTo(-6, 15); g.lineTo(-10.4, 15); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-13.6, -2); g.lineTo(13.6, -2); g.lineTo(13, 3); g.lineTo(-13, 3); g.fill(); g.fillStyle = DL.wd; g.beginPath(); g.ellipse(0, -11, 13.4, 3.5, 0, 0, TAU); g.fill(); g.restore();
  var q = u01(t / 0.6); if (q < 1) { G.glow(g, x, y, 62 * (1 - q), DL.wl, 0.7); for (i = 0; i < (V.lite ? 9 : 17); i++) { var an = i / 17 * TAU, R = 22 + 48 * out(q), h = (40 + 34 * hs(i, 7)) * sin(Math.min(1, q * 1.5) * PI); if (h > 1) B.rib(g, [[x + cos(an) * R * 0.8, y + 6 + sin(an) * R * 0.38], [x + cos(an) * R, y + 4 + sin(an) * R * 0.46 - h * 0.6], [x + cos(an) * R * 1.22, y + 4 + sin(an) * R * 0.52 - h]], function (z) { return 7.5 * (1 - z) + 0.6; }, [DL.wd, i % 2 ? '#8ae0ff' : DL.w, '#ffffff'], 1 - q * q); } for (i = 0; i < 2; i++) { j = u01((t - i * 0.09) / 0.6); if (j > 0 && j < 1) G.ring(g, x, y + 6, 14 + 106 * out(j), i ? '#ffffff' : '#8ae0ff', (1 - j) * (1 - j), { w: 9 * (1 - j) + 0.7 }); } for (i = 0; i < p.pts.length; i++) G.flare(g, p.pts[i][0], p.pts[i][1] - 4, 27 * (1 - q), '#ffffff', 1, i); }
} });
kind('dl_twk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 물 위로 떠오르는 별과 물방울
  var G = K.G; if (!G || V.calmN) return; var t = p.t, a = Math.min(1, t * 3) * u01((p.dur - t) / 1), i; for (i = 0; i < (V.lite ? 8 : 18); i++) { var q = (t * (0.22 + 0.12 * hs(i, 3)) + hs(i, 5)) % 1, X = x + (hs(i, 7) - 0.5) * 150 + 7 * sin(t * 2 + i), Y = y + 14 - 145 * q, al = a * Math.min(1, q * 7, (1 - q) * 4); if (i % 3) dlStar(g, X, Y, 3.6 + 2.6 * hs(i, 9), t * 2 + i, DLC[i % 6], al); else { g.save(); g.globalAlpha *= al; g.strokeStyle = '#8ae0ff'; g.lineWidth = 1.4; g.beginPath(); g.arc(X, Y, 4.6, 0, TAU); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(X - 1.6, Y - 1.6, 1.2, 0, TAU); g.fill(); g.restore(); } }
} });
both('dooly', function (big) { var Bt = S('dooly', big).beats, hold = big ? 1.4 : 1.0, Z = Bt[Bt.length - 1];
  return { motion: big ? '빙하 타고 와서 호이 호이' : '초록 손가락으로 호이',
    cast: function (c) { var s = c.dx < 0 ? -1 : 1; open(c, '#5ac85a', Z + 2, 'magic');
      c.dlP = c.fx('dl_pool', { x: c.cx, y: c.cy, dur: Z + 4.2 }); if (big) c.fx('dl_ice', { x: c.ux, y: c.uy, s: s, dur: Z + 1.2 });
      c.fx('dl_finger', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a: c.ang, tx: c.cx * 16 + 8, ty: c.cy * 16, dur: 0.76 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '호이 호이!' : '호이!', s: s, c: [DL.k, '#ffffff', DL.gd], dur: 0.9 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.dlP) c.dlP.t = c.dlP.dur; },
    beat: function (c, i, L) { if (!i) { onIds(c, 8, function (id, q, k) { c.fx('dl_thing', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sd: k + Math.abs(Math.round(q[0])), dur: hold }); }); c.sfx('magic').shake(0.16); K.G.buzz(c, [20, 30, 20]); return; }
      var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (c.dlP && c.dlP.wat == null) c.dlP.wat = c.dlP.t;
      c.fx('dl_water', { x: c.cx, y: c.cy, pts: pts, i: i, big: big && L, dur: 0.75 }); if (L) c.fx('dl_twk', { x: c.cx, y: c.cy, dur: 4.3 });
      c.sfx('water').boom('slam').shake(L ? (big ? 0.45 : 0.38) : 0.3).stop(L ? 0.06 : 0.04); if (L) c.flash(DL.wl, 0.07).wash(DL.w, 0.06, 0.7); K.G.buzz(c, L ? [80, 40, 150] : 40); c.at(0.22, function (c2) { c2.shake(0.16); }); } };
});

// ── 희동이 (8.9.32 다듬기, 붓은 K.G): 뒤집힌 큰 장난감 상자, 꼬리를 끌며 통통 튀어 가는 큼직한 장난감 (젖병 · 딸랑이 · 고무 오리), 맞은 자리의 별, 끝에는 울음이 고리로 번지고 색종이가 남는다 ──
var HD = { p: '#ff8ab0', pd: '#c84a7a', y: '#ffd84a', w: '#fff0f4', k: '#3a1a24', b: '#8ad0ff' };
function hdStar(g, x, y, r, col, rot) { var i; g.fillStyle = col; g.beginPath(); for (i = 0; i < 10; i++) { var an = rot + i * PI / 5, d = i % 2 ? r * 0.45 : r; g.lineTo(x + cos(an) * d, y + sin(an) * d); } g.closePath(); g.fill(); }
kind('hd_box', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤집힌 장난감 상자: 어두운 테 · 분홍 · 노란 띠 · 밝은 면. 박자마다 들썩인다
  var G = K.G, a = fade(f, 0.06, 0.15), tilt = G ? G.back(u01(f / 0.15)) * 1.0 : 0.9, t = p.t, A = p.at || [], hop = A.length ? Math.max(0, 1 - (t - A[A.length - 1]) / 0.12) : 0;
  if (G) G.shadow(g, x + 8, y + 2, 11, 0.4 * a);
  frame(g, x + 9, y + 3 - hop * 3, tilt, function () { g.globalAlpha *= a; g.scale(1.1, 1.1); g.fillStyle = HD.k; g.fillRect(-9.2, -13.2, 18.4, 14.4); g.fillStyle = HD.p; g.fillRect(-8, -12, 16, 12); g.fillStyle = HD.pd; g.fillRect(2, -12, 6, 12); g.fillStyle = HD.y; g.fillRect(-8, -12, 16, 3.4); g.fillStyle = HD.w; g.fillRect(-7, -8, 2, 7); hdStar(g, -1, -4.4, 3, HD.w, time); });
} });
kind('hd_toy', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 통통 튀며 날아가는 장난감들 (조각 하나가 모두 날린다). 닿으면 별이 터진다
  var T2 = p.toys || [p], G = K.G, j, fl = u01(f / 0.55), hit = (f - 0.55) / 0.45;
  for (j = 0; j < T2.length; j++) { var o = follow(V, T2[j]), ex = o[0], ey = o[1] - 8;
    if (hit < 0) toy(g, V, p, T2[j], fl, G);
    else if (G) { G.flare(g, ex, ey, (p.fin ? 15 : 11) * (1 - hit * 0.5), HD.w, (1 - hit) * 0.9, j); g.save(); g.globalAlpha *= 1 - hit; hdStar(g, ex, ey, (p.fin ? 11 : 8) * (0.5 + 0.5 * out(hit)), j % 2 ? HD.y : HD.p, hit * 3); hdStar(g, ex, ey, (p.fin ? 6 : 4.4) * (0.5 + 0.5 * out(hit)), HD.w, hit * 3); g.restore(); G.ring(g, ex, ey + 10, 4 + 16 * out(hit), j % 2 ? HD.y : HD.p, (1 - hit) * (1 - hit), { w: 2.2 }); g.save(); g.globalAlpha *= 1 - hit; for (var i = 0; i < (V.lite ? 2 : 4); i++) { var an = i / 4 * TAU + j; hdStar(g, ex + cos(an) * 15 * out(hit), ey + sin(an) * 11 * out(hit) - 5 * hit, 3.6, i % 2 ? HD.y : HD.p, hit * 4 + i); } g.restore(); } }
} });
function toy(g, V, p, t, q, G) {
  var o = follow(V, t), bx = p.sx + (o[0] - p.sx) * q, by = p.sy + (o[1] - 8 - p.sy) * q - Math.abs(sin(q * PI * 2)) * 20, k = t.sd % 3, q0 = Math.max(0, q - 0.16), px = p.sx + (o[0] - p.sx) * q0, py = p.sy + (o[1] - 8 - p.sy) * q0 - Math.abs(sin(q0 * PI * 2)) * 20;
  if (G) { G.streak(g, px, py, bx, by, 9, k === 0 ? '#2a6aa8' : k === 1 ? HD.pd : '#c89a1a', 0.7); G.streak(g, px, py, bx, by, 5, k === 0 ? HD.b : k === 1 ? HD.p : HD.y, 0.9); G.glow(g, bx, by, 12, HD.w, 0.5); }
  if (G) G.shadow(g, bx, o[1] + 4 + (p.sy + 12 - o[1]) * (1 - q), 5, 0.3);
  frame(g, bx, by, q * 8, function () { g.scale(2.5, 2.5); if (k === 0) { g.fillStyle = HD.k; g.fillRect(-3, -8, 6, 12); g.fillStyle = '#f4f4f4'; g.fillRect(-2, -5, 4, 8); g.fillStyle = HD.b; g.fillRect(-2, -1, 4, 4); g.fillStyle = HD.p; g.fillRect(-1.4, -7, 2.8, 2); }      // 젖병
    else if (k === 1) { dot(g, 0, -3, 4, HD.k, 1); dot(g, 0, -3, 3, HD.y, 1); dot(g, -1, -4, 1, HD.w, 1); g.fillStyle = HD.k; g.fillRect(-1.4, 0, 2.8, 5); g.fillStyle = '#c86a2a'; g.fillRect(-0.8, 0, 1.6, 4); }      // 딸랑이
    else { dot(g, 0, 0, 4.4, HD.k, 1); dot(g, 2.6, -2.6, 2.8, HD.k, 1); dot(g, 0, 0, 3.4, HD.y, 1); dot(g, 2.6, -2.6, 1.8, HD.y, 1); dot(g, -1, -1, 1.2, HD.w, 1); g.fillStyle = '#ff8a2a'; g.fillRect(4, -3, 2.4, 1.4); } });      // 고무 오리
}
kind('hd_cry', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바닥: 분홍 둘레와 흩어진 색종이, 끝에 번지는 울음 고리와 분홍 기둥
  var G = K.G; if (!G) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.4) : 1, i, q, n = V.lite ? 8 : 18, A = p.at || []; y += 4;
  g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.5); G.soft(g, x, y, 34, HD.k, 0.5, 0.5); G.glow(g, x, y, 30, HD.p, 0.3 * cool, 0.5);
  for (i = 0; i < n; i++) { var born = A[Math.min(A.length - 1, i % Math.max(1, S('huidong', p.big).beats.length))]; if (born == null) continue; q = u01((t - born) / 0.4); var an = hs(i, 3) * TAU, d = (14 + 44 * hs(i, 7)) * out(q), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.5 - sin(q * PI) * 14;
    g.save(); g.translate(cx, cy); g.rotate(hs(i, 9) * 6 + (1 - q) * 6); g.globalAlpha *= cool; g.fillStyle = [HD.p, HD.y, HD.b, HD.w][i % 4]; g.fillRect(-2.2, -1.2, 4.4, 2.4); g.restore(); }
  if (fin >= 0) { for (i = 0; i < 3; i++) { q = u01((fin - i * 0.1) / 0.75); if (q > 0 && q < 1) G.ring(g, x, y, 10 + (p.big ? 90 : 64) * out(q), i === 1 ? HD.w : HD.p, (1 - q) * (1 - q), { w: (7 - i * 2) * (1 - q) + 1 }); }
    if (fin < 0.55) { G.pillar(g, x, y, (p.big ? 22 : 16) * (1 - fin / 0.55), y - (V.cam.y - 14), HD.p, 0.8 * (1 - fin / 0.55)); G.pillar(g, x, y, 7 * (1 - fin / 0.55), y - (V.cam.y - 14), HD.w, 0.85 * (1 - fin / 0.55)); }
    if (!V.lite && !V.calmN) G.embers(g, x, y + 10, 90, 60, time, 5, HD.y, 9, 0.8 * cool); }
} });
both('huidong', function (big) { var Z = last('huidong', big);
  return { motion: big ? '으앙 울며 장난감 여덟 번 쏟기' : '장난감 상자를 뒤집어 던지기',
    cast: function (c) { open(c, '#ffb0c8', Z + 0.6, 'swoosh'); c.hdB = c.fx('hd_box', { x: c.ux, y: c.uy, at: [], dur: Z + 0.8 }); c.hdC = c.fx('hd_cry', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 2.6 });
      if (big) { c.shake(0.1); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '으앙!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 }); } K.G.buzz(c, 12); },
    cancel: function (c) { if (c.hdB) c.hdB.t = c.hdB.dur; if (c.hdC) c.hdC.t = c.hdC.dur; },
    beat: function (c, i, L) { var T2 = []; onIds(c, 5, function (id, q, k) { T2.push({ tid: id, lx: q[0], ly: q[1], sd: i + k }); });
      if (c.hdB) c.hdB.at.push(c.hdB.t); if (c.hdC) { c.hdC.at.push(c.hdC.t); if (L) c.hdC.fat = c.hdC.t; }
      if (T2.length) c.fx('hd_toy', { x: T2[0].lx, y: T2[0].ly, toys: T2, fin: L, sx: c.ux * 16 + 16, sy: c.uy * 16 - 8, d: -0.14, dur: 0.44 });
      c.sfx(L ? 'boom' : 'tap').shake(L ? (big ? 0.4 : 0.3) : 0.08); K.G.buzz(c, L ? [80, 40, 150] : 18);
      if (L) c.boom('slam').stop(0.06).flash(HD.w, 0.07).wash(HD.p, 0.05, 0.6).light(c.ux, c.uy, 56, HD.p, 0.7, 0.5); } };
});

// ── 또치 (8.9.32 다듬기, 붓은 K.G): 위에서 내리비추는 조명과 바닥의 둥근 빛, 빨강과 흰 줄무늬의 둥근 무대, 굵은 호를 남기는 긴 다리 차기, 끝에는 조명이 기둥으로 서고 색종이가 남는다 ──
var TC = { r: '#e83a3a', y: '#ffe08a', w: '#fff8e8', k: '#2a0a0a' };
kind('tc_spot', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 조명: 위에서 좁게 내려와 바닥에 둥글게 퍼진다 (천막의 3초 박자에도 쓴다)
  var G = K.G, R = (p.r + 0.4) * 16, a = fade(f, 0.15, 0.4); if (!G) return; y += 4;
  g.save(); g.globalAlpha *= a * 0.3; g.globalCompositeOperation = 'lighter'; g.fillStyle = TC.y; g.beginPath(); g.moveTo(x - 5, y - 64); g.lineTo(x + 5, y - 64); g.lineTo(x + R, y); g.lineTo(x - R, y); g.closePath(); g.fill(); g.restore();
  G.glow(g, x, y, R * 1.25, TC.y, 0.55 * a, 0.45); G.ring(g, x, y, R, TC.w, 0.7 * a, { w: 1.6 }); G.ring(g, x, y, R * (0.3 + 0.7 * out(u01(f * 2.5))), TC.y, 0.6 * a * (1 - u01(f * 2.5)), { w: 3 });
} });
kind('tc_stage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둥근 무대: 어두운 바닥에 빨강과 흰 줄무늬 테. 끝난 뒤 천천히 식는다
  var G = K.G; if (!G) return; var t = p.t, R = 2.5 * 16, i, q, A = p.at || [], fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.5) : 1, up = V.calmN ? 1 : out(u01(t / 0.3)), n = V.lite ? 12 : 24; y += 4;
  g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.6); G.soft(g, x, y, R * 1.25 * up, TC.k, 0.75, 0.5); G.soft(g, x, y, R * 0.8 * up, TC.k, 0.45, 0.5);
  g.save(); g.translate(x, y); g.scale(up, up * 0.5); g.lineWidth = 5; g.globalAlpha *= 0.55 + 0.45 * cool; for (i = 0; i < n; i++) { g.strokeStyle = i % 2 ? TC.w : TC.r; g.beginPath(); g.arc(0, 0, R, i / n * TAU + time * 0.3, (i + 1) / n * TAU + time * 0.3 + 0.01); g.stroke(); } g.restore();
  for (i = 0; i < A.length; i++) { q = u01((t - A[i]) / 0.45); if (q < 1) G.ring(g, x, y, 8 + (R + 4) * out(q), i % 2 ? TC.w : TC.y, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); }
  if (p.big && !V.calmN) for (i = 0; i < (V.lite ? 3 : 5); i++) { q = i / 5 * TAU + time * 1.6; hdStar(g, x + cos(q) * R * 1.05 * up, y + sin(q) * R * 0.52 * up - 22 - 4 * sin(time * 3 + i), 4.4, i % 2 ? TC.y : TC.w, time * 2 + i); }      // 각성: 무대 위를 도는 별 조명
  if (fin >= 0) { if (fin < 0.6) { G.pillar(g, x, y, (p.big ? 30 : 22) * (1 - fin / 0.6), y - (V.cam.y - 14), TC.y, 0.75 * (1 - fin / 0.6)); G.pillar(g, x, y, 9 * (1 - fin / 0.6), y - (V.cam.y - 14), TC.w, 0.85 * (1 - fin / 0.6)); }
    for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y, 10 + (R + 30) * out(q), i === 1 ? TC.w : TC.r, (1 - q) * (1 - q), { w: (7 - i * 2) * (1 - q) + 1 }); }
    if (!V.calmN) for (i = 0; i < (V.lite ? 6 : 14); i++) { q = u01((fin - 0.03 * i) / 0.6); if (q <= 0) continue; var an = hs(i, 3) * TAU, d = (16 + 50 * hs(i, 7)) * out(q); g.save(); g.translate(x + cos(an) * d, y + sin(an) * d * 0.5 - sin(q * PI) * 22); g.rotate(hs(i, 9) * 6 + (1 - q) * 7); g.globalAlpha *= cool; g.fillStyle = [TC.r, TC.y, TC.w][i % 3]; g.fillRect(-2.4, -1.3, 4.8, 2.6); g.restore(); } }
} });
kind('tc_kick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 긴 다리 차기: 어두운 테 · 노란 다리 · 빨간 신. 굵은 호가 0.3초 남는다
  var G = K.G, o = follow(V, p), q = out(u01(f / 0.5)), a = 1 - u01((f - 0.7) / 0.3), R = p.fin ? 38 : 32;
  g.translate(o[0], o[1] - 4); if (G) { G.slash(g, 0, 0, p.a0 + p.s * 1.1, R + 3, Math.min(0.99, f * 1.25), TC.r, { arc: 2.3 * p.s, w: 0.4, stay: 0.3 }); G.slash(g, 0, 0, p.a0 + p.s * 1.1, R + 3, Math.min(0.99, f * 1.25), TC.w, { arc: 2.2 * p.s, w: 0.18, stay: 0.3 }); }
  g.rotate(p.a0 + p.s * q * 2.2); g.globalAlpha *= a; g.lineCap = 'round'; g.strokeStyle = TC.k; g.lineWidth = 6.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(R - 6, 0); g.stroke(); g.strokeStyle = '#ffd84a'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(R - 6, 0); g.stroke(); g.strokeStyle = TC.w; g.lineWidth = 1.2; g.beginPath(); g.moveTo(2, -1); g.lineTo(R - 8, -1); g.stroke();
  g.fillStyle = TC.k; g.beginPath(); g.ellipse(R - 2, 0, 7, 4.6, 0, 0, TAU); g.fill(); g.fillStyle = TC.r; g.beginPath(); g.ellipse(R - 2, 0, 5.8, 3.4, 0, 0, TAU); g.fill(); g.fillStyle = '#ff9a8a'; g.beginPath(); g.ellipse(R - 3, -1.2, 3, 1.1, 0, 0, TAU); g.fill();
} });
kind('tc_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 천막이 서는 자리: 흰 먼지와 별
  var G = K.G; if (!G || V.calmN) return; G.ring(g, x, y + 4, 5 + 22 * out(f), TC.y, (1 - f) * (1 - f), { w: 2.4 }); G.puff(g, x, y + 2, f, (p.sd || 1) + 4, '#f4e8d8', 0.65, { n: 6, r: 18, s: 8, rise: 8, flat: 1 });
  g.globalAlpha *= 1 - f; for (var i = 0; i < 5; i++) hdStar(g, x + cos(i / 5 * TAU) * 20 * out(f), y - 8 + sin(i / 5 * TAU) * 12 * out(f) - 8 * f, 3.6, i % 2 ? TC.y : TC.w, f * 5 + i);
} });
both('ttochi', function (big) { var Z = last('ttochi', big);
  return { motion: big ? '별 조명 아래 긴 다리로 네 번 차기' : '서커스 천막을 펴고 긴 다리로 차기',
    cast: function (c) { open(c, '#e83a3a', Z + 0.6, 'chant'); c.tcS = c.fx('tc_stage', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 2.7 }); c.fx('tc_spot', { x: c.ux, y: c.uy, r: 1.2, dur: Z + 0.6 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.tcS) c.tcS.t = c.tcS.dur; },
    beat: function (c, i, L) { if (c.tcS) { c.tcS.at.push(c.tcS.t); if (L) c.tcS.fat = c.tcS.t; }
      c.fx('tc_kick', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a0: i % 2 ? -0.6 : PI + 0.6, s: i % 2 ? 1 : -1, fin: L, dur: 0.5 });
      c.sfx(L ? 'slam' : 'punch').shake(L ? (big ? 0.44 : 0.32) : 0.14).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) c.boom('quakeHit').flash(TC.w, 0.07).wash(TC.y, 0.05, 0.6).light(c.ux, c.uy, 60, TC.y, 0.7, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, big ? ['#ffd84a', '#e83a3a', '#ffffff'] : ['#e83a3a', '#ffffff'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8); } };
});

// ── 머스탱 (이어받은 바퀴에 새로 그림): 손가락을 튕기면 가느다란 불씨 줄이 적에서 적으로 달리고, 지나간 자리마다 공기가 오므라들었다가 불덩이로 터진다 → 모든 자리에 빛의 점이 맺힌다 → 한꺼번에 폭발하며 불의 벽이 둥글게 밀려 나간다
//    → 검은 연기 아래 땅이 낮게 탄다 ──
var MU = { r: '#ff4a14', y: '#ffb040', yl: '#fff0c0', k: '#160a06' };
kind('ms_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 마른 땅 위의 붉은 둘레, 터진 자리마다 남는 그을음과 낮은 불
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 1), i, q, R = 58, tm = V.calmN ? 0 : time, P = p.spots; g.globalAlpha *= Math.min(1, t * 8); y += 5;
  G.soft(g, x, y, R * 1.3, MU.k, 0.5 * end, 0.5); if (fin < 0) { G.ring(g, x, y, R * (V.calmN ? 1 : out(u01(t / 0.3))), MU.r, 0.5 + 0.2 * sin(tm * 9), { w: 1.5 }); }
  for (i = 0; i < P.length; i++) { q = t - P[i][2]; if (q < 0.06) continue; var al = Math.min(1, (q - 0.06) * 8) * end; B.blot(g, P[i][0], P[i][1] + 5, 15 + (P[i][3] ? 7 : 0), 0, i * 3, [MU.k, '#0c0604'], 0.8 * al, 0.2); G.glow(g, P[i][0], P[i][1] + 5, 20, MU.r, 0.5 * al * (1 - u01((q - 1.5) / 2)), 0.5); }
  if (fin >= 0) { B.crk(g, x, y, R * 1.3, 71, 0.5 * end, 1 - u01((fin - 0.4) / 2.4), MU.r, MU.yl, { n: 8, r0: out(u01(fin / 0.2)) });
    var w = u01(fin / 0.62); if (w < 1 && !V.calmN) { var n = V.lite ? 14 : 30, RR = 18 + 112 * out(w); for (i = 0; i < n; i++) { var an = i / n * TAU; B.fire(g, x + cos(an) * RR, y + sin(an) * RR * 0.5 + 3, 17, (58 - 14 * w) * (0.7 + 0.5 * hs(i, 3)) * (1 - w * w * 0.6), time + i * 0.21, i, 1 - w * w, null, 3); } } }      // 둥글게 밀려 나가는 불의 벽
} });
kind('ms_low', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 그을린 자리마다 낮은 불이 오래 타고, 검은 연기가 화면 위까지 오른다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, S = B.scr(V), a = Math.min(1, t * 2) * (1 - u01((t - p.dur + 1.5) / 1.5)), i, P = p.pts; for (i = 0; i < P.length; i++) { B.fire(g, P[i][0] + 7 * (hs(i, 3) - 0.5), P[i][1] + 8, 20, (20 + 9 * hs(i, 5)) * a, time + i * 0.4, i + 3, a, null, V.lite ? 3 : 5); B.fire(g, P[i][0] - 9, P[i][1] + 11, 11, 13 * a, time + i, i + 13, a, null, 3); }
  if (V.calmN) return; B.smoke(g, x, y - 16, 130, (y - S.y0) * 1.05, time, 7, ['#140e0c', '#4a3c36'], 0.5 * a, V.lite ? 7 : 16); G.embers(g, x, y, 150, y - S.y0, time * 1.1, 13, MU.y, V.lite ? 10 : 24, a);
} });
kind('ms_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 튕긴 손가락 끝: 흰 불꽃 한 점과 둥글게 도는 작은 붉은 진
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), hx = o[0] + p.s * 11, hy = o[1] - 12, a = 1 - f, i; G.flare(g, hx, hy, 24 * a + 5, MU.yl, a, 0.4 + f); G.glow(g, hx, hy, 30, MU.r, a * 0.8); G.ring(g, hx, hy, 5 + 22 * out(f), MU.y, a * a, { w: 2, sq: 0 });
  for (i = 0; i < 9; i++) { var an = hs(i, 3) * TAU; B.rib(g, B.tr(function (u) { return [hx + cos(an) * 40 * u * (0.5 + 0.6 * hs(i, 5)), hy + sin(an) * 32 * u * (0.5 + 0.6 * hs(i, 5)) + 20 * u * u]; }, Math.max(0, out(f) - 0.3), out(f), 6), function (z) { return 1.5 * B.drop(z); }, [MU.r, MU.y, '#ffffff'], a, 1); }
} });
kind('ms_zig', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 불씨 줄이 달려가 닿으면 공기가 오므라들었다가 불덩이로 터진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 4, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 2, hd = u01(t / 0.07), tl = u01((t - 0.06) / 0.16), q = (t - 0.07) / (p.dur - 0.07), P = B.zig(x0, y0, x1, y1, p.n * 7 + 3, 9, 9), i;
  if (tl < 1) { var A = Math.floor(tl * 9), Z = Math.max(A + 1, Math.ceil(hd * 9)); B.rib(g, P.slice(A, Z + 1), function (z) { return 0.8 + 2 * z; }, [MU.r, MU.y, '#ffffff'], 1, 1); var h = P[Math.min(9, Z)]; if (hd < 1) G.flare(g, h[0], h[1], 14, MU.yl, 1, time * 9); }
  if (q > 0 && q < 0.12) { G.ring(g, x1, y1, 30 * (1 - q / 0.12) + 3, MU.y, q / 0.12, { w: 2, sq: 0 }); } B.blast(g, x1, y1 - 2, 23, (q - 0.1) / 0.9, p.n * 5 + 1, null, V.lite ? 7 : 11);
} });
kind('ms_pillar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 맺힌 점들이 차례로 (0.03초씩) 터진다. 각성은 자리마다 불기둥이 화면 위로 솟는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, P = p.pts, i, j, q, S = B.scr(V); for (i = 0; i < P.length; i++) { q = (t - i * 0.03) / 0.85; if (q <= 0 || q >= 1) continue; var px = P[i][0], py = P[i][1];
    if (p.big && !V.calmN) { var w = q < 0.08 ? q / 0.08 : 1 - G.io(u01((q - 0.3) / 0.6)), H = (py - S.y0 + 20) * Math.min(1, q / 0.1) * (i % 2 ? 1 : 0.72); if (w > 0) { [[7.5, MU.r, MU.r, '#ff7a20', 0.5], [3.2, MU.y, MU.y, '#fff0c0', 0.75]].forEach(function (L, k) { B.rib(g, B.tr(function (u) { return [px + sin(u * 8 - time * 19 + i * 2 + k) * 6 * u, py + 8 - H * u]; }, 0, 1, 14), function (z) { return w * (L[0] * (1 + 0.6 * z) + 2.6 * sin(z * 20 - time * 30 + i)); }, [L[1], L[2], L[3]], L[4], 1); }); B.fire(g, px, py + 9, 26 * w, 60 * w, time + i * 0.3, i + 5, w, null, 5); } }
    B.blast(g, px, py - 6, p.big ? 28 : 36, q, i * 7 + 3, null, V.lite ? 8 : 14); if (q < 0.5) G.ring(g, px, py + 7, 6 + 40 * out(q / 0.5), MU.yl, 1 - q / 0.5, { w: 3 * (1 - q / 0.5) + 0.6 }); }
} });
both('mustang', function (big) { var Bt = S('mustang', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '손가락을 두 번 튕겨 불씨 다섯 번' : '손가락을 튕겨 불씨를 튀기기',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1; open(c, '#ff6a2a', Z + 1.8, 'fire'); c.muF = c.fx('ms_floor', { x: c.ux, y: c.uy, spots: [], dur: Z + 4.4 }); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: s, dur: 0.45 }); K.G.buzz(c, 16); },
    cancel: function (c) { if (c.muF) c.muF.t = c.muF.dur; },
    beat: function (c, i, L) { var pts = [], F = c.muF; c.hits(function (tx, ty) { if (pts.length < 8) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8); if (F && pts.length) { if (!i || L) pts.forEach(function (q) { if (F.spots.length < 14) F.spots.push([q[0], q[1], F.t, L]); }); }
      if (!L) { zig(c, 'ms_zig', 0.03); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: 0.3 }); c.sfx('emberPop').boom('hf_boom').shake(0.2).stop(0.03).light(c.ux, c.uy, 44, MU.y, 0.6, 0.25); K.G.buzz(c, 26); return; }
      if (pts.length) { c.fx('ms_pillar', { x: c.ux, y: c.uy, pts: pts, big: big, dur: 1.2 }); c.fx('ms_low', { x: c.ux, y: c.uy, pts: pts.slice(0, 6), d: 0.35, dur: 3.9 }); }
      if (F) F.fat = F.t;
      c.sfx('boom').boom('fireRoar').flash(MU.yl, 0.08).wash(MU.r, 0.1, 1).shake(big ? 0.5 : 0.4).stop(0.08).light(c.ux, c.uy, 64, MU.y, 0.9, 0.7); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.07 * j); }); }); } };
});
// 연쇄의 그림: 박자마다 맞은 적을 가까운 차례로 이어 줄을 긋는다 (엔진은 둘레를 한꺼번에 친다)
function zig(c, k, sh) { var P2 = []; onIds(c, 7, function (id, q) { P2.push(q); }); if (!P2.length) return; var cur = [c.ux, c.uy], left = P2.slice(), i = 0;
  while (left.length) { left.sort(function (a, b) { return Math.abs(a[0] - cur[0]) + Math.abs(a[1] - cur[1]) - Math.abs(b[0] - cur[0]) - Math.abs(b[1] - cur[1]); }); var nx = left.shift(); c.fx(k, { x: nx[0], y: nx[1], ax: cur[0], ay: cur[1], bx: nx[0], by: nx[1], n: i, d: i * sh, dur: 0.45 }); cur = nx; i++; } }

// ── 알폰스 (이어받은 바퀴에 새로 그림): 커다란 쇠장갑 두 손이 머리 위에서 마주쳐 번개가 튄다 → 땅에 연성진이 그려진다 (기본은 흰빛, 각성은 붉은빛 두 겹) → 맞은 자리와 둘레에서 사람 키 세 배의 돌주먹이 땅을 뚫고 솟구친다
//    → 주먹은 오래 서 있다가 금이 가며 가라앉고 먼지가 깔린다 ──
var AL = { w: '#f4f4ff', b: '#7ac4ff', r: '#ff3a3a', rl: '#ffc0b0', k: '#16161e' };
kind('al_circle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 연성진: 둘레 둘, 다섯 모 별과 네모, 작은 동그라미 (글자 없음)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = 50, dr = V.calmN ? 1 : out(u01(t / 0.32)), last = p.at.length ? t - p.at[p.at.length - 1] : -1, hot = last > 0.6 ? 1 - u01((last - 0.6) / 2.4) : 1, c1 = p.big ? AL.r : AL.b, c2 = p.big ? AL.rl : AL.w, end = u01((p.dur - t) / 0.9), tm = V.calmN ? 0 : time, i, j, ps, A, an; y += 5; g.globalAlpha *= Math.min(1, t * 10) * end; G.soft(g, x, y, R * 1.5, '#0a0a12', 0.9 * (0.4 + 0.6 * hot), 0.5); G.glow(g, x, y, R * 1.25, c1, 0.34 * hot, 0.5); g.save(); g.translate(x, y); g.scale(1, 0.48); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; A = g.globalAlpha * hot; for (j = 0; j < (p.big ? 2 : 1); j++) { g.save(); g.rotate(tm * (j ? 0.4 : -0.3)); var r = R * (j ? 1.45 : 1) * dr; for (ps = 0; ps < 3; ps++) { g.globalCompositeOperation = ps ? 'lighter' : 'source-over'; g.globalAlpha = A * [0.9, 0.55, 0.9][ps]; g.strokeStyle = ps === 2 ? c2 : c1; g.lineWidth = [3.6, 6, 1][ps]; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.88, 0, TAU); g.stroke(); g.beginPath(); for (i = 0; i < 5; i++) { an = i * 2 / 5 * TAU - PI / 2; g.lineTo(cos(an) * r * 0.88, sin(an) * r * 0.88); } g.closePath(); g.stroke(); if (!j) { g.beginPath(); g.arc(0, 0, r * 0.34, 0, TAU); g.stroke(); } for (i = 0; i < 5; i++) { an = i / 5 * TAU - PI / 2; g.beginPath(); g.arc(cos(an) * r * 0.94, sin(an) * r * 0.94, r * 0.1, 0, TAU); g.stroke(); } } g.restore(); } g.restore();
  var fk = Math.floor(time * 15); if (!V.calmN && hot > 0.3) for (i = 0; i < (V.lite ? 3 : 7); i++) { an = hs(fk + i, 2) * TAU; var d = R * (0.6 + 0.7 * hs(fk, i)); B.rib(g, B.zig(x + cos(an) * 12, y + sin(an) * 6, x + cos(an) * d, y + sin(an) * d * 0.48 - 10 * hs(fk, i + 9), fk * 3 + i, 6, 7), function (z) { return 1.6 * (1 - z) + 0.3; }, [c1, c2, '#ffffff'], hot, 1); } for (i = 0; i < p.at.length; i++) { var q = u01((t - p.at[i]) / 0.6); if (q < 1) { G.ring(g, x, y, 14 + 100 * out(q), '#ffffff', (1 - q) * (1 - q), { w: 8 * (1 - q) + 0.7 }); G.ring(g, x, y, 10 + 74 * out(q), c1, (1 - q) * (1 - q), { w: 5 * (1 - q) + 0.7 }); } } if (last >= 0) B.crk(g, x, y, 80, 201, 0.85 * (0.5 + 0.5 * hot), hot, c1, c2, { n: 8, r0: out(u01(last / 0.14)) });
} });
function alFist(g, x, y, h, w, sd, c) {      // 돌주먹 기둥: 네모난 돌을 쌓은 팔, 쇠테 같은 손목, 네 손가락을 접은 주먹과 가로지른 엄지. 왼쪽이 밝고 오른쪽이 그늘
  if (h < 3) return; var tp = y - h, i; g.save(); g.lineJoin = 'round'; g.beginPath(); g.rect(x - 60, tp - 60, 120, h + 62); g.clip(); function pg(q, col, ln) { g.beginPath(); for (var j = 0; j < q.length; j += 2) g.lineTo(x + q[j] * w, tp + q[j + 1] * w); g.closePath(); if (ln) { g.strokeStyle = AL.k; g.lineWidth = ln; g.stroke(); } g.fillStyle = col; g.fill(); }
  var b = h / w + 0.6; pg([-0.78, 1.3, 0.78, 1.3, 1, b, -1, b], '#8c8a94', 3.2); pg([0.15, 1.3, 0.78, 1.3, 1, b, 0.25, b], '#565460'); pg([-0.78, 1.3, -0.42, 1.3, -0.6, b, -1, b], '#cac8d2'); g.strokeStyle = 'rgba(22,22,30,0.75)'; g.lineWidth = 1.1; for (i = 1; i * 0.9 + 1.7 < b; i++) { var yy = tp + (1.7 + i * 0.9) * w, ww = w * 0.9; g.beginPath(); g.moveTo(x - ww, yy); g.lineTo(x + ww, yy + 1); g.moveTo(x + (i % 2 ? -0.2 : 0.3) * w, yy); g.lineTo(x + (i % 2 ? -0.2 : 0.3) * w, yy - 0.9 * w); g.stroke(); }
  pg([-1, 1, 1, 1, 0.94, 1.66, -0.94, 1.66], '#a4a2b0', 2.6); pg([-1, 1, -0.3, 1, -0.3, 1.66, -0.94, 1.66], '#e4e2ee'); pg([-1, 1.42, 1, 1.42, 0.94, 1.66, -0.94, 1.66], 'rgba(30,28,44,0.5)');
  pg([-1.28, -0.5, -1.1, -1, 1.1, -1, 1.28, -0.5, 1.2, 0.6, 0.86, 1.06, -0.86, 1.06, -1.2, 0.6], '#84828e', 3.2); for (i = 0; i < 4; i++) { var fx = -1.24 + i * 0.62, lo = i === 0 || i === 3 ? 0.1 : 0; pg([fx + 0.03, -0.84 + lo, fx + 0.14, -1.04 + lo, fx + 0.48, -1.04 + lo, fx + 0.59, -0.84 + lo, fx + 0.57, 0.08, fx + 0.05, 0.08], ['#dcdae6', '#c4c2ce', '#a8a6b4', '#82808e'][i], 1.6); pg([fx + 0.12, -0.96 + lo, fx + 0.46, -0.96 + lo, fx + 0.42, -0.72 + lo, fx + 0.14, -0.72 + lo], ['#ffffff', '#ecebf4', '#d4d2de', '#aeacba'][i]); } pg([-1.16, 0.16, 0.34, 0.1, 0.52, 0.34, 0.36, 0.64, -0.9, 0.76, -1.16, 0.56], '#b8b6c4', 2); pg([-1.06, 0.2, 0.28, 0.16, 0.34, 0.3, -1.04, 0.4], '#f0eef8'); g.restore(); K.G.glow(g, x, y, w * 2.1, c, 0.5, 0.45); }
kind('d5al_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 박자의 주먹들 (한 조각이 모두): 뒤쪽 것부터 그린다
  var G = K.G, B = K.B5, P = p.pts, j, t = p.t, c1 = p.big ? AL.r : AL.b; if (!G || !B) return; for (j = 0; j < P.length; j++) { var q = P[j], t1 = t - q[3], X = q[0], Y = q[1]; if (t1 < 0) continue; var up = V.calmN ? 1 : G.back(u01(t1 / 0.15)), dn = Math.pow(u01((t1 - p.hold - 0.06 * j) / 0.5), 2), h = q[2] * up * (1 - dn) * (dn > 0 && dn < 1 ? 1 + 0.03 * sin(time * 60) : 1); G.soft(g, X, Y + 2, 24, AL.k, 0.7 * Math.min(1, up) * (1 - dn), 0.45); alFist(g, X, Y, h, q[4], j + 3, c1); if (V.calmN) continue; if (t1 < 0.55) { B.rock && [0, 1, 2, 3, 4, 5].forEach(function (i) { var z = t1 / 0.55, an = i * 1.05 + j, d = (16 + 22 * hs(i, j)) * out(z); B.rock(g, X + cos(an) * d, Y + sin(an) * d * 0.4 - 58 * 4 * z * (1 - z) * (0.4 + 0.6 * hs(i, j + 4)), 4.4 * (1 - z * 0.5), i + j * 5, z * 9, [AL.k, '#84828e', '#dcdae6', '#4a4854']); }); if (t1 < 0.18) { G.glow(g, X, Y - h * 0.5, 40 * (1 - t1 / 0.18), c1, 0.7); } } var du = t1 < 0.9 ? u01(t1 / 0.9) : dn > 0 ? dn : 0; if (du > 0 && du < 1 && !V.lite) G.puff(g, X, Y + 2, du, j + 7, '#c8c6d0', 0.55, { n: 4, r: 24, s: 9, rise: 7, flat: 1 }); }
} });
kind('al_clap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쇠장갑 두 손: 양옆에서 날아와 머리 위에서 마주친다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, cl = Math.pow(u01(t / 0.2), 3), a = Math.min(1, t * 14) * (1 - u01((t - 0.36) / 0.1)), s, i, c1 = p.big ? AL.r : AL.b, c2 = p.big ? AL.rl : AL.w, cy = y - 44; g.globalAlpha *= a; for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * (4 + 50 * (1 - cl)), cy); g.scale(-s, 1); g.rotate(-0.16); g.lineJoin = 'round'; for (i = 0; i < 4; i++) B.rib(g, [[-3 - i * 1, -2 + i * 0.6], [0.5 - i * 2.4, -15 + i * 1.5], [3 - i * 3.4, -32 + Math.abs(i - 1) * 2.5]], function (z) { return 3.9 - 0.9 * z; }, [AL.k, i % 2 ? '#8c98b0' : '#a8b4cc', '#f0f6ff'], 1); B.rib(g, [[-6, 3], [-16, -6], [-15, -15]], function (z) { return 4 - 1 * z; }, [AL.k, '#8c98b0', '#f0f6ff'], 1); B.rib(g, [[-5, -3], [-6, 11]], function () { return 9.5; }, [AL.k, '#9aa6be', null], 1); g.fillStyle = '#e4ecfa'; g.beginPath(); g.ellipse(-10, 0, 3, 7.6, 0.1, 0, TAU); g.fill(); B.rib(g, [[-6, 16], [-9, 38]], function (z) { return 9 + 5 * z; }, [AL.k, '#6e7a94', null], 1); B.rib(g, [[-12, 18], [-17, 37]], function () { return 2.4; }, ['#dce6f6', '#dce6f6', null], 1); g.fillStyle = AL.k; g.fillRect(-18, 15, 24, 3); g.restore(); }
  var q = (t - 0.2) / 0.3; if (q >= 0 && q < 1) { G.glow(g, x, cy - 10, 54 * (1 - q), c1, 1); G.flare(g, x, cy - 12, 44 * (1 - q), '#ffffff', 1, 0.4); var fk = Math.floor(time * 20); for (i = 0; i < 9; i++) { var an = i / 9 * TAU + fk, l = 30 + 40 * hs(fk, i); B.rib(g, B.zig(x, cy - 10, x + cos(an) * l, cy - 10 + sin(an) * l, fk * 2 + i, 8, 6), function (z) { return 2.4 * (1 - z) + 0.3; }, [c1, c2, '#ffffff'], 1 - q, 1); } }
} });
kind('al_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 돌주먹 기둥이 솟는 자리: 흙이 터지고 먼지가 인다
  var G = K.G, w = V.vu[p.uid]; if (!G || V.calmN || (w && (w.gone || (w.u && w.u.dead)))) return;
  if (f < 0.25) G.glow(g, x, y - 4, 16, AL.w, (1 - f / 0.25) * 0.7);
  G.ring(g, x, y + 4, 4 + 18 * out(f), AL.b, (1 - f) * (1 - f), { w: 2 }); G.debris(g, x, y + 2, f, (p.sd || 1) + 3, '#8a8a96', { n: 8, r: 20, h: 22, s: 2.6 });
  G.puff(g, x, y + 3, f, (p.sd || 1) + 6, '#c4c4cc', 0.7, { n: 6, r: 15, s: 7, rise: 8, flat: 1 });
} });
kind('al_crumble', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기둥이 무너질 때: 돌 조각과 먼지
  var G = K.G; if (!G) return; G.debris(g, x, y - 4, f, 4, '#8a8a96', { n: 9, r: 22, h: 16, s: 2.8 }); G.puff(g, x, y, f, 7, '#c4c4cc', 0.7, { n: 6, r: 16, s: 8, rise: 8 }); G.ring(g, x, y + 4, 4 + 16 * out(f), '#a8a8b0', (1 - f) * (1 - f), { w: 2 });
} });
both('alphonse', function (big) { var Z = last('alphonse', big);
  return { motion: big ? '붉은 연성진에 돌기둥 다섯' : '하얀 원에서 돌주먹 기둥 셋',
    cast: function (c) { open(c, '#a8a8b0', Z + 1.6, 'quakeHit'); c.alC = c.fx('al_circle', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 4 }); c.alK = c.fx('al_clap', { x: c.ux, y: c.uy, big: big, dur: 0.58 }); c.at(0.2, function (c2) { c2.sfx('zap').shake(0.14).light(c2.ux, c2.uy, 40, big ? AL.r : AL.b, 0.6, 0.3); }); K.G.buzz(c, [16, 40, 16]); },
    cancel: function (c) { if (c.alC) c.alC.t = c.alC.dur; if (c.alK) c.alK.t = c.alK.dur; },
    beat: function (c, i, L) { if (c.alC) c.alC.at.push(c.alC.t); var P = [], n = L && big ? 9 : 7, R = L && big ? 56 : 42, j, an, X = c.ux * 16 + 8, Y = c.uy * 16 + 12; c.hits(function (tx, ty) { if (P.length < 4) P.push([tx * 16 + 8, ty * 16 + 15, 36, 0, 8]); }, 4); for (j = 0; j < (c.lite ? 4 : n); j++) { an = (j + (i ? 0.5 : 0)) / (c.lite ? 4 : n) * TAU + 0.35; P.push([X + cos(an) * R, Y + sin(an) * R * 0.52, (L ? 52 : 40) * (sin(an) > 0.3 ? 0.42 : 1), 0.02 + 0.016 * j, L && big ? 11.5 : 10]); } P.sort(function (a, b) { return a[1] - b[1]; }); c.fx('d5al_fist', { x: c.ux, y: c.uy, pts: P, big: big, hold: L ? 0.75 : 0.25, dur: L ? 2.2 : 1.4 });
      c.sfx('slam').boom('quakeHit').shake(L ? (big ? 0.48 : 0.38) : 0.28).stop(L ? 0.07 : 0.04).light(c.ux, c.uy, 44, big ? AL.rl : AL.w, 0.5, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) { c.flash('#ffffff', 0.07).wash(big ? AL.r : AL.b, 0.06, 0.6); [0.22, 0.44].forEach(function (d, j2) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j2); }); }); c.at(0.9, function (c2) { c2.boom('quakeHit').shake(0.12); }); } } };
});

// ── 에드워드 (이어받은 바퀴에 새로 그림): 두 손을 마주치면 땅에 연성진이 새겨지고 푸른 번개가 달린다 → 박자마다 깎인 돌기둥이 한 겹씩 솟구친다 → 땅에서 거대한 돌팔이 일어나 (그림자가 드리운다) 통째로 내려친다
//    → 깨진 돌판이 들려 남고 연성진의 빛이 금을 따라 식는다 ──
var ED = { b: '#4ab4ff', bl: '#dcf4ff', k: '#17130f' }, EDR = ['#17130f', '#7d7367', '#cfc4b2', '#453d35'];
kind('ed_circle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 연성진: 두 겹 둘레, 맞물린 세모 둘, 작은 동그라미 여섯, 눈금 (글자 없음)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = 52, dr = V.calmN ? 1 : u01(t / 0.3), fin = p.fat != null ? t - p.fat : -1, hot = fin > 0.3 ? 1 - u01((fin - 0.3) / 2.6) : 1, end = u01((p.dur - t) / 0.9), fk = Math.floor(time * 15), i, j, an, A, tm = V.calmN ? 0 : time; y += 5; g.globalAlpha *= Math.min(1, t * 10) * end;
  G.soft(g, x, y, R * 1.45, '#080b10', 0.7 * (0.4 + 0.6 * hot), 0.5); G.glow(g, x, y, R * 1.2, ED.b, 0.24 * hot, 0.5);
  g.save(); g.translate(x, y); g.scale(1, 0.48); g.rotate(tm * 0.35); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha * hot; g.lineJoin = 'round';
  for (var ps = 0; ps < 3; ps++) { g.strokeStyle = ps === 2 ? '#ffffff' : ED.b; g.lineWidth = [6, 2, 0.8][ps]; g.globalAlpha = A * [0.2, 0.85, 0.9][ps]; g.beginPath(); g.arc(0, 0, R, 0, TAU * dr); g.stroke(); g.beginPath(); g.arc(0, 0, R * 0.9, 0, TAU * dr); g.stroke(); g.beginPath(); g.arc(0, 0, R * 0.36, 0, TAU * dr); g.stroke();
    for (j = 0; j < 2; j++) { g.beginPath(); for (i = 0; i < 3; i++) { an = i / 3 * TAU + j * PI / 3; g.lineTo(cos(an) * R * 0.9 * dr, sin(an) * R * 0.9 * dr); } g.closePath(); g.stroke(); }
    for (i = 0; i < 6; i++) { an = i / 6 * TAU + PI / 6; g.beginPath(); g.arc(cos(an) * R * 0.66, sin(an) * R * 0.66, R * 0.11 * dr, 0, TAU); g.stroke(); } if (ps) { g.beginPath(); for (i = 0; i < 36; i++) { an = i / 36 * TAU; g.moveTo(cos(an) * R * 0.9, sin(an) * R * 0.9); g.lineTo(cos(an) * R * (i % 3 ? 0.94 : 1), sin(an) * R * (i % 3 ? 0.94 : 1)); } g.stroke(); } }
  g.restore();
  if (!V.calmN && hot > 0.25) for (i = 0; i < (V.lite ? 3 : 7); i++) { an = hs(fk + i, 2) * TAU; var d = R * (0.5 + 0.6 * hs(fk + i, 4)); B.rib(g, B.zig(x + cos(an) * 10, y + sin(an) * 5, x + cos(an) * d, y + sin(an) * d * 0.48 - 8 * hs(fk, i), fk * 3 + i, 6, 7), function (z) { return 1.5 * (1 - z) + 0.3; }, [ED.b, ED.b, '#ffffff'], hot, 1); }
  if (fin >= 0) { B.crk(g, p.hx, y, R * 1.35, 61, 0.9 * (0.5 + 0.5 * hot), hot, ED.b, '#ffffff', { n: 8, r0: out(u01(fin / 0.14)) }); for (i = 0; i < 2; i++) { var q = u01((fin - i * 0.1) / 0.65); if (q > 0 && q < 1) G.ring(g, p.hx, y, 14 + 105 * out(q), i ? ED.b : '#f0e8d8', (1 - q) * (1 - q), { w: (8 - 3 * i) * (1 - q) + 0.7 }); } }
} });
function edSpire(g, x, y, h, w, ln, sd) {      // 깎인 돌기둥: 밝은 왼쪽 면 · 그늘진 오른쪽 면 · 꺾인 모서리 · 가로 금
  if (h < 2) return; var kx = ln * 0.45, a = 0.58 + 0.14 * hs(sd, 2), b = 0.5 + 0.18 * hs(sd, 3); g.lineJoin = 'round';
  function P(q) { g.beginPath(); for (var i = 0; i < q.length; i++) g.lineTo(x + q[i][0], y - q[i][1]); g.closePath(); }
  P([[-w, -2], [-w * 0.92 + kx * 0.5, h * b], [ln - w * 0.14, h], [ln + w * 0.1, h * 0.97], [w * 0.8 + kx * 0.6, h * a], [w, -2]]); g.strokeStyle = ED.k; g.lineWidth = 2; g.stroke(); g.fillStyle = EDR[1]; g.fill();
  P([[w * 0.06, -2], [w * 0.14 + kx * 0.5, h * 0.52], [ln + w * 0.02, h], [w * 0.8 + kx * 0.6, h * a], [w, -2]]); g.fillStyle = EDR[3]; g.fill(); P([[-w * 0.86, 0], [-w * 0.8 + kx * 0.5, h * b], [ln - w * 0.12, h * 0.98], [-w * 0.1 + kx * 0.5, h * b * 0.94], [-w * 0.34, h * 0.06]]); g.fillStyle = EDR[2]; g.fill();
  g.strokeStyle = ED.k; g.globalAlpha *= 0.5; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x - w * 0.8, y - h * 0.24); g.lineTo(x - w * 0.1, y - h * 0.2); g.lineTo(x + w * 0.8, y - h * 0.28); g.stroke(); g.globalAlpha /= 0.5; }
kind('ed_spikes', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자마다 한 겹씩 솟구치는 돌기둥 (뒤쪽은 높고, 앞쪽은 적이 보이게 낮다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, L = [], r, i, sink = p.fat != null ? u01((t - p.fat - 0.12 - 0) / 0.5) : 0; y += 5; if (sink >= 1) return;
  for (r = 0; r < p.at.length && r < p.n; r++) { var n = 9 + r * 3; for (i = 0; i < n; i++) { var an = (i + r * 0.5 + 0.4 * hs(i, r)) / n * TAU, R = 19 + r * 15; L.push([x + cos(an) * R, y + sin(an) * R * 0.5, sin(an), cos(an), r, i]); } } L.sort(function (a, b) { return a[1] - b[1]; });
  L.forEach(function (q) { var age = t - p.at[q[4]] - 0.012 * q[5]; if (age < 0) return; var up = (V.calmN ? 1 : G.back(u01(age / 0.13))) * (1 - G.io(sink)), h = (q[2] < 0 ? 30 + q[4] * 11 + 16 * hs(q[5], q[4] + 3) : 15 + q[4] * 4 + 7 * hs(q[5], q[4] + 3)) * up; G.soft(g, q[0], q[1] + 1, 9, '#080604', 0.5, 0.45); edSpire(g, q[0], q[1], h, 4.6 + q[4] * 1.1 + 1.6 * hs(q[5], 5), q[3] * (6 + q[4] * 3) * up, q[5] + q[4] * 7); if (age < 0.2) G.glow(g, q[0], q[1] - h * 0.5, 13, ED.b, (1 - age / 0.2) * 0.7); });
  for (r = 0; r < p.at.length; r++) { var a = t - p.at[r]; if (a < 0.4 && !V.calmN) { G.ring(g, x, y, (19 + r * 15) * (1 + 0.5 * out(a / 0.4)), ED.b, 1 - a / 0.4, { w: 2.4 }); for (i = 0; i < (V.lite ? 4 : 9); i++) { var aa = i / 9 * TAU + r, q2 = a / 0.4, dd = 22 + r * 15 + 26 * q2 * hs(i, 7); B.rock(g, x + cos(aa) * dd, y + sin(aa) * dd * 0.5 - (22 + 20 * hs(i, 9)) * 4 * q2 * (1 - q2), 2 + 2 * hs(i, 11), i, q2 * 8, EDR); } } }
} });
kind('ed_arm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 땅에서 일어난 거대한 돌팔이 호를 그리며 내려친다. p.hit = 내려치는 때
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, r = t - p.hit, s = p.s, k = p.big ? 1.2 : 1, im = B.pw('fist', '#b8ac98', 0.05), i, j, q; if (r < -0.4) return; y += 5; var bx = x - s * 46 * k, by = y - 12, up = out(u01((r + 0.4) / 0.2)), sw = Math.pow(u01((r + 0.16) / 0.16), 2.3), gone = u01((r - 0.5) / 0.35), th = -1.92 + (1.92 - 0.12) * sw, L = (74 + 12 * sin(sw * PI)) * k * up, w = 74 * k; if (V.calmN && r < 0) return;
  if (r < 0.1) G.soft(g, x + s * 12, y, 52 * k * (0.4 + 0.6 * sw), '#000000', 0.5 * up, 0.46);
  if (sw > 0 && r < 0.22 && !V.calmN) for (i = 0; i < 4; i++) { var a1 = th, a0 = Math.max(-1.92, th - 1.5 * (1 - u01(r / 0.22))); B.rib(g, B.tr(function (u) { return [bx + s * cos(u) * (L + 10 - i * 13), by + sin(u) * (L + 10 - i * 13)]; }, a0, a1, 14), function (z) { return (9 - i * 1.6) * z; }, i ? [ED.b, '#9ad8ff', '#ffffff'] : ['#d8ccb4', '#d8ccb4', '#ffffff'], 0.6 * (1 - u01(r / 0.22)), 1); }
  if (gone < 1) { g.save(); g.globalAlpha *= 1 - gone; var fx1 = bx + s * cos(th) * L, fy1 = by + sin(th) * L, mx = bx + s * cos(th - 0.5 * (1 - sw)) * L * 0.5, my = by + sin(th - 0.5 * (1 - sw)) * L * 0.5 - 12 * sw;
    for (i = 0; i < 6; i++) { q = i / 6.4; var ax = bx * (1 - q) * (1 - q) + 2 * mx * q * (1 - q) + fx1 * q * q, ay = by * (1 - q) * (1 - q) + 2 * my * q * (1 - q) + fy1 * q * q; if (gone > 0) { ax += (hs(i, 3) - 0.5) * 30 * gone; ay += 34 * gone * gone; } B.rock(g, ax, ay, (16 - i * 0.7 + (i % 2) * 2) * k, i + 31, i * 1.3, EDR); if (i && i < 5) G.glow(g, ax, ay, 11, ED.b, 0.5 * (1 - sw)); }
    g.translate(fx1, fy1 + (gone ? 14 * gone : 0)); g.scale(s, 1); g.rotate(th + 0.55 * sw + 0.1); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -w * 0.42, -w * 0.39, w, w * 0.745); } g.restore(); }
  if (r < 0) return; var hx = x + s * 26 * k; q = u01(r / 0.8); if (r < 0.16) G.glow(g, hx, y - 8, 70, '#ffffff', (1 - r / 0.16) * 0.85);
  if (r < 0.55 && !V.calmN) { var S = B.scr(V), fk = Math.floor(time * 18), ba = 1 - u01((r - 0.2) / 0.35); for (i = 0; i < (V.lite ? 2 : 4); i++) B.rib(g, B.zig(hx + (i - 1.5) * 16, y, hx + (i - 1.5) * 46 + 20 * (hs(fk, i) - 0.5), S.y0 - 10, fk * 5 + i, 15, 13), function (z) { return 3.6 * (1 - z * 0.6); }, [ED.b, ED.b, '#ffffff'], ba, 1); }
  for (i = 0; i < (V.lite ? 5 : 9); i++) { var an = i / 9 * TAU + 0.3, kk = V.calmN ? 1 : G.back(u01(r / 0.13)), sk = 1 - G.io(u01((t - p.dur + 0.9) / 0.9)), sx = hx + cos(an) * (34 + 14 * hs(i, 3)), sy = y + sin(an) * (17 + 7 * hs(i, 3)), hh = (7 + 9 * hs(i, 5)) * kk * sk * (sin(an) > 0.3 ? 0.7 : 1.1); edSpire(g, sx, sy, hh, 6 + 2.4 * hs(i, 7), cos(an) * 13 * kk * sk, i + 40); }      // 들린 돌판 (끝까지 남았다 가라앉는다)
  if (q < 1 && !V.calmN) { for (i = 0; i < (V.lite ? 6 : 14); i++) { var ar = i / 14 * TAU, dd = 18 + (30 + 52 * hs(i, 13)) * q; B.rock(g, hx + cos(ar) * dd, y + sin(ar) * dd * 0.48 - (30 + 48 * hs(i, 15)) * 4 * q * (1 - q), (3 + 4 * hs(i, 17)) * (1 - 0.3 * q), i + 9, q * 8, EDR); } for (i = 0; i < 10; i++) { an = i / 10 * TAU; j = 30 + 55 * out(q); G.soft(g, hx + cos(an) * j, y + sin(an) * j * 0.48 - 10 * q, 14 + 10 * q, '#b8ab94', 0.5 * (1 - q), 0.75); } }
} });
kind('ed_clap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞댄 두 손에서 튀는 푸른 번개
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), a = 1 - f, fk = Math.floor(time * 20), i, an, cy = o[1] - 8; G.glow(g, o[0], cy, 34, ED.b, a * 0.8); G.flare(g, o[0], cy, 22 * a + 6, '#ffffff', a, 0.4); G.ring(g, o[0], cy, 6 + 46 * out(f), ED.bl, a * a, { w: 3, sq: 0 });
  for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * TAU + hs(fk, i); var d = 26 + 26 * hs(fk, i + 9); B.rib(g, B.zig(o[0], cy, o[0] + cos(an) * d, cy + sin(an) * d * 0.9, fk * 7 + i, 7, 7), function (z) { return 2.2 * (1 - z) + 0.3; }, [ED.b, ED.b, '#ffffff'], a, 1); }
} });
both('edward', function (big) { var Bt = S('edward', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '돌창 세 겹과 더 큰 돌 거인' : '돌창 두 겹 속에서 돌 거인 일으키기',
    cast: function (c) { open(c, '#e8c84a', Z + 1.6, 'quakeHit'); var s = c.u.face < 0 ? -1 : 1; c.edC = c.fx('ed_circle', { x: c.ux, y: c.uy, hx: c.ux * 16 + 8 + s * 24, dur: Z + 4.4 }); c.edS = c.fx('ed_spikes', { x: c.ux, y: c.uy, n: big ? 3 : 2, at: [], dur: Z + 1 }); c.edA = c.fx('ed_arm', { x: c.ux, y: c.uy, s: s, big: big, hit: Z, dur: Z + 3.4 });
      c.fx('ed_clap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, dur: 0.5 }); c.light(c.ux, c.uy, 34, ED.b, 0.7, 0.35).sfx('zap'); K.G.buzz(c, [16, 40, 16]);
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '누가 콩알이래!', s: s, dur: 1 }); },
    cancel: function (c) { [c.edC, c.edS, c.edA].forEach(function (q) { if (q) q.t = q.dur; }); },
    beat: function (c, i, L) { if (c.edS && !L) c.edS.at.push(c.edS.t); if (c.edA) c.edA.hit = c.edA.t + Z - Bt[i];
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#cfc4b2', '#4ab4ff'], 4, { spd: 60, up: 40, life: 0.4 }); }, 6);
      if (!L) { c.sfx('quakeHit').boom('zap').shake(0.24).stop(0.04).light(c.ux, c.uy, 44, ED.b, 0.7, 0.3); K.G.buzz(c, 30); return; }
      if (c.edC) c.edC.fat = c.edC.t; if (c.edS) c.edS.fat = c.edS.t;
      c.sfx('slam').boom('slam').boom('thunder').flash('#ffffff', 0.07).wash(ED.b, 0.07, 0.8).shake(big ? 0.5 : 0.4).stop(0.08).light(c.ux, c.uy, 60, ED.bl, 0.9, 0.6); K.G.buzz(c, [80, 40, 150]);
      [0.25, 0.5].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.07 * j); }); }); } };
});

// ── 리자 (이어받은 바퀴에 새로 그림): 긴 저격총이 대상을 겨누고, 화면이 어두워지며 둥근 조준경이 조여 든다 (각성은 하늘에서 커다란 매의 눈이 뜬다) → 숨이 멎는 한순간 → 회오리를 감은 커다란 탄이 날아가 꿰뚫고 화면 끝까지 땅을 가른다
//    → 놋쇠 탄피가 튀어 굴러 떨어지고 총구에서 연기가 오래 오른다 ──
var RZ = { r: '#ff3a2a', y: '#ffc040', yl: '#fff4d0', k: '#120e14' };
kind('rz_vign', { L: 2, draw: function (g, p, f, time, V, x, y) { var W = g.canvas.width, H = g.canvas.height, a = fade(f, 0.2, 0.2) * 0.5, k = out(u01(f / 0.6)); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = '#000000';
  var bw = W * 0.12 * k, bh = H * 0.1 * k; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh); g.fillRect(0, 0, bw, H); g.fillRect(W - bw, 0, bw, H); g.restore(); } });
kind('rz_scope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 조준경: 두꺼운 검은 테와 눈금, 가는 십자, 가운데의 붉은 점. 숨을 고를 때마다 한 번 조인다
  var G = K.G; if (!G) return; var o = follow(V, p), t = p.t, q = V.calmN ? 1 : p.big ? 0.55 * out(u01(t / 0.2)) + 0.45 * out(u01((t - p.w * 0.6) / 0.12)) : out(u01(t / (p.w * 0.75))), R = 78 - 48 * q, a = Math.min(1, t * 14) * (1 - u01((t - p.w - 0.05) / 0.12)), i, jx = V.calmN ? 0 : (1 - q) * 9 * sin(time * 9), jy = V.calmN ? 0 : (1 - q) * 6 * cos(time * 7), A; g.save(); g.translate(o[0] + jx, o[1] - 8 + jy); g.globalAlpha *= a; A = g.globalAlpha; g.globalAlpha = A * 0.16; g.fillStyle = '#8ad0ff'; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill(); g.globalAlpha = A; g.strokeStyle = RZ.k; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, R + 4, 0, TAU); g.stroke(); g.strokeStyle = '#4a4650'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R + 6, 0, TAU); g.stroke(); g.strokeStyle = '#d8d4e0'; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, R + 6, 3.5, 5.2); g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R - 4, 3.6, 4.5); g.stroke(); g.strokeStyle = RZ.k; g.lineWidth = 1.3; g.beginPath(); for (i = 0; i < 4; i++) { var c = cos(i * PI / 2), s = sin(i * PI / 2); g.moveTo(c * 5, s * 5); g.lineTo(c * R, s * R); for (var j = 1; j < 5; j++) { var d = 5 + j * (R - 5) / 6; g.moveTo(c * d - s * 2.6, s * d + c * 2.6); g.lineTo(c * d + s * 2.6, s * d - c * 2.6); } } g.stroke(); g.lineWidth = 3.4; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(cos(i * PI / 2) * R * 0.66, sin(i * PI / 2) * R * 0.66); g.lineTo(cos(i * PI / 2) * R, sin(i * PI / 2) * R); } g.stroke(); G.glow(g, 0, 0, 11, RZ.r, 0.9 * q); g.fillStyle = RZ.r; g.beginPath(); g.arc(0, 0, 2.2, 0, TAU); g.fill(); g.restore(); if (t > p.w - 0.12 && t < p.w + 0.04 && !V.calmN) G.flare(g, o[0], o[1] - 8, 26 * sin(u01((t - p.w + 0.12) / 0.16) * PI), '#ffffff', 1, 0.78);
} });
kind('rz_rifle', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 저격총: 나무 몸통, 푸른 쇠의 긴 총열, 위의 조준경. 쏘면 뒤로 튀고 총구에서 불과 연기가 난다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, sh = t - p.w, a = Math.min(1, t * 12) * u01((p.dur - t) / 0.4), an = p.an, fl = cos(an) < 0 ? -1 : 1, rc = sh > 0 && !V.calmN ? 9 * (1 - out(u01(sh / 0.35))) * u01(sh / 0.02) : 0, inn = V.calmN ? 1 : out(u01(t / 0.14)), mx = x + cos(an) * 46, my = y - 9 + sin(an) * 46; g.save(); g.globalAlpha *= a; g.translate(x - cos(an) * (rc + 12 * (1 - inn)), y - 9 - sin(an) * (rc + 12 * (1 - inn))); g.rotate(an - fl * 0.18 * rc / 9); g.scale(1, fl); g.lineJoin = 'round'; function pg(q, c, k) { g.beginPath(); for (var i = 0; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); g.closePath(); if (k) { g.strokeStyle = RZ.k; g.lineWidth = 2.4; g.stroke(); } g.fillStyle = c; g.fill(); }
  pg([-27, 1, -12, -2.4, 12, -2.4, 24, -1, 24, 2.4, 5, 3, -2, 4, -9, 4, -26, 11], '#7a4420', 1); pg([-26, 2, -11, -1.6, 22, -1, 22, 0, -11, 0, -26, 4.4], '#c8843e'); pg([-5, 3, 1, 3, -2, 11, -7, 10], '#5a3018', 1); pg([-4, -4.4, 46, -3.2, 46, -0.6, -4, -0.2], '#4a5670', 1); pg([-4, -4.2, 46, -3, 46, -2.2, -4, -3], '#c8d8f0'); pg([43, -4.6, 49, -4.6, 49, 0.8, 43, 0.8], '#2a3040', 1); pg([-6, -10, -2, -11, 15, -11, 20, -12.4, 20, -5.6, 15, -7, -2, -7, -6, -8], '#262a38', 1); pg([-5, -9.6, 19, -11.4, 19, -10.4, -5, -8.8], '#9ab0d0'); g.fillStyle = '#7ad8ff'; g.fillRect(19, -11.4, 1.6, 5); g.restore();
  if (sh >= 0 && sh < 0.3) { var q = sh / 0.3; G.glow(g, mx + cos(an) * 6, my + sin(an) * 6, 40 * (1 - q), RZ.y, 1 - q); for (var i = -2; i <= 2; i++) { var b = an + i * 0.62, l = (i ? 26 - 4 * Math.abs(i) : 46) * (1 - q * q); B.rib(g, [[mx, my], [mx + cos(b) * l, my + sin(b) * l]], function (z) { return (i ? 3.4 : 6.5) * sin(PI * (0.15 + 0.85 * z)) * (1 - q * 0.6); }, ['#ff6a10', RZ.y, '#ffffff'], 1, 1); } } if (sh > 0.05 && !V.calmN) for (i = 0; i < (V.lite ? 3 : 6); i++) { q = (sh - 0.05) * 0.45 - i * 0.12; if (q <= 0) continue; G.soft(g, mx + 7 * sin(q * 8 + i) + 9 * q, my - 74 * q, 5 + 17 * q, '#d8d4d0', 0.5 * (1 - u01(q / 1.1)) * a, 0.9); }
} });
kind('rz_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탄: 회오리를 감고 날아가 꿰뚫고, 지나간 뒤에 원뿔 물결이 차례로 벌어진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, dx = p.ex - p.sx, dy = p.ey - p.sy, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, an = Math.atan2(uy, ux), L2 = L + 210, hd = V.calmN ? 1 : u01(t / 0.14), hl = L2 * hd, tl = L2 * u01((t - 0.12) / 0.3), a = 1 - u01((t - 0.2) / 0.3), i, j, s = u01((t - 0.04) / 0.62); function at(d, o) { return [p.sx + ux * d - uy * o, p.sy + uy * d + ux * o]; }
  if (a > 0) { B.rib(g, [at(tl, 0), at((tl + hl) / 2, 0), at(hl, 0)], function (z) { return (p.big ? 6.6 : 5) * (0.25 + 0.75 * z) * (0.3 + 0.7 * a); }, ['#ff7a14', RZ.y, '#ffffff'], a, 1); for (j = 0; j < 2; j++) B.rib(g, B.tr(function (u) { var d = tl + (hl - tl) * u; return at(d, (p.big ? 13 : 10) * sin(d * 0.11 - time * 16 + j * PI) * (0.4 + 0.6 * u)); }, 0, 1, 36), function (z) { return 1.9 * z * a; }, ['#4a8ac8', '#b0dcff', '#ffffff'], a * 0.9, 1); }
  if (hd < 1) { var b = at(hl, 0); g.save(); g.translate(b[0], b[1]); g.rotate(an); g.scale(1.5, 1.5); g.fillStyle = RZ.k; g.beginPath(); g.moveTo(-11, -5); g.lineTo(2, -5); g.quadraticCurveTo(12, -3.4, 15, 0); g.quadraticCurveTo(12, 3.4, 2, 5); g.lineTo(-11, 5); g.fill(); g.fillStyle = '#e08a2a'; g.beginPath(); g.moveTo(-10, -4); g.lineTo(2, -4); g.quadraticCurveTo(11, -2.6, 13.4, 0); g.quadraticCurveTo(11, 2.6, 2, 4); g.lineTo(-10, 4); g.fill(); g.fillStyle = RZ.yl; g.fillRect(-9, -3, 14, 1.8); g.restore(); }
  for (i = 0; i < 5; i++) { var q = u01((t - 0.03 - i * 0.035) / 0.5); if (q <= 0 || q >= 1 || V.calmN) continue; var c = at(L + 8 + i * 30, 0); g.save(); g.translate(c[0], c[1]); g.rotate(an); g.scale(0.36, 1); G.ring(g, 0, 0, (10 + 32 * out(q)) * (1 - i * 0.1), i % 2 ? '#bfe4ff' : '#ffffff', (1 - q) * (1 - q), { w: 4 * (1 - q) + 0.6, sq: 1 }); g.restore(); }
  if (t > 0.03) { B.blast(g, p.ex, p.ey, p.big ? 44 : 36, s, 7, null, V.lite ? 6 : 11); if (!V.calmN) for (i = 0; i < 12; i++) { var sp = (hs(i, 3) - 0.5) * 1.3, d2 = (40 + 90 * hs(i, 5)) * out(s), e = [p.ex + cos(an + sp) * d2, p.ey + sin(an + sp) * d2]; if (s < 1) B.rib(g, [[e[0] - cos(an + sp) * 20, e[1] - sin(an + sp) * 20], e], function (z) { return 2.6 * z * (1 - s); }, ['#ff6a10', RZ.y, '#ffffff'], 1, 1); } }
} });
kind('rz_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탄이 가르고 지나간 땅: 길게 패인 골과 달아오른 금
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, an = p.an, c = cos(an), s = sin(an), hot = 1 - u01((t - 0.5) / 2.2), a = u01((p.dur - t) / 1), k = out(u01(t / 0.14)), P = B.tr(function (u) { return [x - c * 16 + c * 190 * u, y + 7 - s * 16 + s * 190 * u + 2.4 * sin(u * 23) + 2 * (hs(Math.round(u * 40), 5) - 0.5)]; }, 0, k, 30); g.globalAlpha *= a; B.rib(g, P, function (z) { return (7.5 * Math.pow(1 - z, 0.6) + 1) * (0.75 + 0.5 * hs(Math.round(z * 30), 9)); }, ['#3a2a18', '#120a06', null], 0.8); B.rib(g, P, function (z) { return (2.1 * (1 - z) + 0.3) * (0.5 + hs(Math.round(z * 30), 3)); }, ['#ff5a10', '#ff9a2a', RZ.yl], 0.95 * hot, 1); B.crk(g, x, y + 7, 40, 191, 0.9, hot, '#ff7a1a', RZ.yl, { n: 7, r0: k });
} });
kind('rz_case', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 놋쇠 탄피가 빙글 돌며 튀어 올라 땅에 두 번 튕긴다
  var G = K.G; if (!G || V.calmN) return; var i, t = p.t; for (i = 0; i < (p.big ? 3 : 2); i++) { var q = t - i * 0.07, z, h; if (q < 0) continue; var T = q / 0.75, x1 = x - p.s * (8 + 26 * Math.min(1, q / 1.35) + i * 9); if (T < 1) h = 62 * 4 * T * (1 - T) * (1 - i * 0.2); else if (q < 1.15) { z = (q - 0.75) / 0.4; h = 13 * 4 * z * (1 - z); } else if (q < 1.35) { z = (q - 1.15) / 0.2; h = 4 * 4 * z * (1 - z); } else h = 0; var r = q < 1.35 ? q * 17 + i : 1.35 * 17 + i + 0; G.soft(g, x1, y + 11 + i * 3, 6, '#0c0806', 0.5, 0.5); g.save(); g.globalAlpha *= u01((p.dur - t) / 0.6); g.translate(x1, y + 8 + i * 3 - h - (q < 0.3 ? 12 * (1 - q / 0.3) : 0)); g.rotate(h ? r : 0.25 * (i - 1)); g.fillStyle = RZ.k; g.fillRect(-7.4, -3.4, 14.8, 6.8); g.fillStyle = '#c8862a'; g.fillRect(-6.4, -2.4, 12.8, 4.8); g.fillStyle = '#ffe08a'; g.fillRect(-6.4, -1.8, 12.8, 1.5); g.fillStyle = '#7a4a14'; g.fillRect(-5, -2.4, 1.3, 4.8); g.restore(); if (h && h % 9 > 5) G.flare(g, x1, y + 6 - h, 7, '#fff4d0', 0.8, r); }
} });
kind('rz_hawk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 하늘에 펼친 매. 깃마다 갈라진 두 날개와 금빛 눈. 쏘는 순간 대상으로 내리꽂힌다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, dv = Math.pow(u01((t - p.w + 0.12) / 0.16), 2), a = Math.min(1, t * 6) * (1 - u01((t - p.w - 0.02) / 0.1)), cx = x - p.s * 26 * (1 - dv), cy = y - 74 * (1 - dv) - 10, sp = (1 - 0.7 * dv) * (0.86 + 0.14 * sin(time * 5)), s, i; g.save(); g.globalAlpha *= a; g.translate(cx, cy); g.scale(1.1, 1.1 * (1 + 0.5 * dv)); G.glow(g, 0, 0, 74, RZ.y, 0.35); for (s = -1; s <= 1; s += 2) for (i = 8; i >= 0; i--) { var u = i / 8, bx = s * (5 + 30 * u) * sp, by = -4 - 15 * sin(u * 2.3), th = PI / 2 - s * (0.15 + 1.25 * u) + 0, l = 24 + 20 * sin(u * 2.6); B.rib(g, [[bx, by], [bx + cos(th) * l * 0.55 * sp, by + sin(th) * l * 0.55], [bx + cos(th - s * 0.12) * l * sp, by + sin(th - s * 0.12) * l]], function (z) { return 4.6 * (1 - z * z * 0.85); }, ['#1a100a', i % 2 ? '#6a4422' : '#8a5c30', '#e0b070'], 1); } for (s = -1; s <= 1; s += 2) B.rib(g, B.tr(function (q) { return [s * (3 + 36 * q) * sp, -6 - 17 * sin(q * 2.3)]; }, 0, 1, 10), function (z) { return 5.4 - 2.6 * z; }, ['#1a100a', '#4a2e18', '#c89858'], 1); for (i = -2; i <= 2; i++) B.rib(g, [[i * 1.6, 12], [i * 5, 34]], function (z) { return 2.6 + 1.4 * z; }, ['#1a100a', '#8a5c30', '#e8c490'], 1); B.rib(g, [[0, -14], [0, 2], [0, 18]], function (z) { return 8.5 * sin(PI * (0.22 + 0.66 * z)); }, ['#1a100a', '#c89c66', '#fff0d4'], 1); g.fillStyle = '#1a100a'; g.beginPath(); g.arc(0, -17, 9, 0, TAU); g.fill(); g.fillStyle = '#5a3a1e'; g.beginPath(); g.arc(0, -17, 7.8, 0, TAU); g.fill(); for (s = -1; s <= 1; s += 2) { G.glow(g, s * 3.8, -17, 7, RZ.y, 0.9); g.fillStyle = '#ffd040'; g.beginPath(); g.ellipse(s * 3.8, -17, 2.7, 2.2, s * 0.35, 0, TAU); g.fill(); g.fillStyle = '#1a100a'; g.beginPath(); g.arc(s * 3.6, -16.8, 1.1, 0, TAU); g.fill(); g.strokeStyle = '#1a100a'; g.lineWidth = 1.7; g.beginPath(); g.moveTo(s * 1.2, -18.2); g.lineTo(s * 7, -20.6); g.stroke(); } g.fillStyle = '#1a100a'; g.beginPath(); g.moveTo(-3.4, -14.6); g.lineTo(3.4, -14.6); g.lineTo(0, -6.6); g.fill(); g.fillStyle = '#ffb030'; g.beginPath(); g.moveTo(-2.2, -14); g.lineTo(2.2, -14); g.lineTo(0, -8.4); g.fill(); g.restore();
} });
both('riza', function (big) { var Bt = S('riza', big).beats, W = Bt[0];
  return { motion: big ? '숨을 고르고 두 번 좁혀 쏘기' : '십자 겨눔으로 엄호 사격',
    cast: function (c) { open(c, '#d8c88a', W + 1.2, 'magic'); var T = c.e && c.e.tiles && c.e.tiles[0]; c.rz = []; c.rz.push(c.fx('rz_vign', { x: c.ux, y: c.uy, dur: W + 0.4 })); K.G.buzz(c, big ? [10, 80, 10, 80, 10] : 12); if (!T) return; c.rzA = Math.atan2(T[1] - c.uy, T[0] - c.ux); c.rzR = c.fx('rz_rifle', { x: c.ux, y: c.uy, an: c.rzA, w: W, dur: W + 2.6 }); c.rz.push(c.rzR, c.fx('rz_scope', { x: T[0], y: T[1], tid: c.e.tid, lx: T[0], ly: T[1], w: W, big: big, dur: W + 0.18 })); if (big) c.rz.push(c.fx('rz_hawk', { x: T[0], y: T[1], w: W, s: c.dx < 0 ? -1 : 1, dur: W + 0.15 })); c.sfx('tap'); },
    cancel: function (c) { (c.rz || []).forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c) { if (c.rzR) c.rzR.w = c.rzR.t; onIds(c, 1, function (id, q) { var an = Math.atan2(q[1] - c.uy, q[0] - c.ux); c.fx('rz_scar', { x: q[0], y: q[1], an: an, dur: 4 }); c.fx('rz_shot', { x: q[0], y: q[1], sx: c.ux * 16 + 8 + cos(an) * 46, sy: c.uy * 16 - 1 + sin(an) * 46, ex: q[0] * 16 + 8, ey: q[1] * 16 - 2, big: big, dur: 0.75 }); c.fx('rz_case', { x: c.ux, y: c.uy, s: cos(an) < 0 ? -1 : 1, big: big, dur: 3.2 }); });
      c.sfx('arrow').boom('slam').flash('#fff4d0', 0.08).wash(RZ.y, 0.06, 0.4).shake(big ? 0.46 : 0.36).stop(big ? 0.1 : 0.08); K.G.buzz(c, [80, 40, 150]); c.at(0.2, function (c2) { c2.shake(0.16); }); c.at(0.75, function (c2) { c2.sfx('tap'); }); } };
});

// ── 포 (이어받은 바퀴에 새로 그림): 숨을 고르면 금빛 기운이 둥글게 말려 든다 → 까만 앞발이 적의 손끝을 살짝 쥐고 새끼손가락을 든다 → 소리가 멎는다 → 새끼손가락을 접는 순간 금빛 반구가 부풀어 화면을 삼키고 금빛 구름이 솟는다
//    → 땅에 두 기운이 맞물려 도는 금빛 소용돌이가 남고 복숭아 꽃잎이 내린다. 각성은 물방울 하나가 먼저 떨어진다 ──
var PO = { y: '#ffc42a', yl: '#fff4c8', o: '#ff8a14', k: '#16120e', w: '#f4f0e6' };
function poFloor(g, p, f, time, V, x, y) {      // 맞물려 도는 두 기운: 금빛과 흰빛. 처음엔 안으로 모이고, 터진 뒤엔 넓게 퍼져 천천히 돈다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.hit == null ? t : -1, tm = V.calmN ? 0 : time, end = fin < 0 ? 1 : u01((p.dur - t) / 1), hot = fin < 0 ? 0.7 : 1 - u01((fin - 1) / 2.6), R = fin < 0 ? 44 * (1 - 0.35 * u01(t / p.hit)) : 30 + 46 * out(u01(fin / 0.5)), i, s, rot = tm * (fin < 0 ? 4.5 : 1.3); y += 6; g.globalAlpha *= (fin < 0 ? Math.min(1, t * 7) : 1) * end; G.soft(g, x, y, R * 1.4, '#120c04', 0.6, 0.5); G.glow(g, x, y, R * 1.2, PO.y, 0.35 * hot, 0.5);
  for (s = 0; s < 2; s++) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var an = rot + s * PI + u * 3.3 + i * 0.16, r = R * (1 - Math.pow(u, 1.4)) * (1 - i * 0.13); return [x + cos(an) * r, y + sin(an) * r * 0.48]; }, 0, 1, 22), function (z) { return (i ? 1.8 : 7.5) * sin(PI * Math.pow(z, 0.55)); }, s ? ['#c8b070', '#f4e4b0', '#ffffff'] : [PO.o, PO.y, PO.yl], (0.35 + 0.6 * hot) * (i ? 0.8 : 1), 1); G.ring(g, x, y, R, PO.y, 0.6 * hot, { w: 2 });
  if (fin >= 0) { B.crk(g, x, y, 84, 113, 0.7 * (0.4 + 0.6 * hot), hot, PO.o, PO.yl, { n: 9, r0: out(u01(fin / 0.16)) }); if (!V.calmN) for (i = 0; i < 14; i++) { var an2 = i / 14 * TAU, d = 30 + 120 * out(u01(fin / 1)), q = u01(fin / 1.3); G.soft(g, x + cos(an2) * d, y + sin(an2) * d * 0.48 - 12 * q, 16 + 12 * q, '#e8cf96', 0.6 * (1 - q), 0.75); } }
}
kind('d5po_floor', { L: 0, ink: true, draw: poFloor });
kind('po_ring', { L: 0, ink: true, draw: poFloor });      // 터진 뒤에 남는 소용돌이
function poPaw(g, k, s, curl) {      // 까만 앞발: 엄지와 세 손가락이 적의 손끝을 동그랗게 쥐고, 새끼손가락만 위로 들린다. curl 0 은 편 것, 1 은 접은 것
  var B = K.B5, C = ['#ffd24a', PO.k, '#5a5048'], F; g.save(); g.scale(s * k, k); function fin(P, w) { B.rib(g, P, function (z) { return w * (1 - 0.18 * z + 0.12 * sin(z * 9)); }, C, 1); }
  fin([[-34, 6], [-26, 4], [-16, 1]], 7.5); fin([[-10, -6], [1, -13], [12, -12], [19, -5]], 4.2); g.beginPath(); g.ellipse(-10, 0, 13, 11, 0, 0, TAU); g.strokeStyle = C[0]; g.lineWidth = 2; g.stroke(); g.fillStyle = PO.k; g.fill(); g.fillStyle = '#3e362e'; g.beginPath(); g.ellipse(-13, -4, 8, 4.4, -0.3, 0, TAU); g.fill();
  fin([[-6, 7], [5, 11], [14, 8], [18, 2]], 4.4); fin([[-5, -2], [7, -7], [16, -6], [21, 0]], 4); var an = -1.5 + 1.45 * curl; fin([[-9, -8], [-9 + 9 * cos(an), -8 + 9 * sin(an)], [-9 + 17 * cos(an + 0.3 + curl), -8 + 17 * sin(an + 0.3 + curl)], [-9 + 23 * cos(an + 0.7 + 1.3 * curl), -8 + 23 * sin(an + 0.7 + 1.3 * curl)]], 3.6); g.fillStyle = '#8a7a6a'; g.beginPath(); g.ellipse(-4, 3, 4, 3.2, 0, 0, TAU); g.fill(); g.restore(); }
kind('po_hands', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쥐고, 들고, 접는다. p.hit = 접는 때. 각성은 앞서 물방울이 떨어져 물결이 인다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, h = p.wait, A = p.aim, o = t < h ? follow(V, A) : [A.lx * 16 + 8, A.ly * 16 + 4], cx = o[0], cy = o[1] - 7, s = p.s, inn = out(u01((t - Math.max(0, h - 0.5)) / 0.16)), curl = u01((t - h + 0.05) / 0.05), a = (1 - u01((t - h - 0.16) / 0.2)), i, tm = V.calmN ? 0 : time; if (p.big && t < h - 0.4) { var q = u01(t / (h * 0.42)), dy = -130 * (1 - q * q); if (q < 1) { G.glow(g, p.ux, p.uy - 22 + dy, 14, PO.y, 0.8); g.fillStyle = PO.yl; g.beginPath(); g.moveTo(p.ux, p.uy - 32 + dy); g.quadraticCurveTo(p.ux + 5, p.uy - 20 + dy, p.ux, p.uy - 17 + dy); g.quadraticCurveTo(p.ux - 5, p.uy - 20 + dy, p.ux, p.uy - 32 + dy); g.fill(); } }
  if (p.big) for (i = 0; i < 4; i++) { var w = u01((t - h * 0.42 - i * 0.09) / 0.55); if (w > 0 && w < 1) G.ring(g, p.ux, p.uy + 6, 6 + 92 * w, i % 2 ? PO.yl : PO.y, (1 - w) * 0.9, { w: 2.4 * (1 - w) + 0.6 }); }
  if (t < h && !V.calmN) for (i = 0; i < (V.lite ? 6 : 14); i++) { var z = (tm * 1.7 + i / 14) % 1, an = i * 2.39, r = 66 * (1 - z) + 6; B.rib(g, B.tr(function (u) { var a2 = an + z * 1.6 - u * 0.4, r2 = r + 15 * (1 - u); return [cx + cos(a2) * r2, cy + sin(a2) * r2 * 0.7]; }, 0, 1, 6), function (v) { return 1.8 * v; }, [PO.o, PO.y, PO.yl], z * u01(t * 4), 1); }
  if (a <= 0 || inn <= 0) return; g.save(); g.globalAlpha *= a; g.translate(cx - s * (20 + 34 * (1 - inn)), cy); G.glow(g, 0, -4, 36, PO.y, 0.5); poPaw(g, 1.15, s, curl); g.restore(); if (t > h - 0.24 && t < h + 0.05) G.flare(g, cx - s * 20, cy - 34, 21 * sin(PI * u01((t - h + 0.24) / 0.29)), PO.yl, 1, 0.3);      // 새끼손가락 끝의 반짝임
} });
kind('po_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 금빛 반구: 얇은 껍질이 부풀며 화면을 삼키고, 가운데에서 금빛 구름이 버섯처럼 솟는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, S = B.scr(V), k = out(u01(t / 0.55)), R = (p.big ? 150 : 118) * k, a = 1 - u01((t - 0.2) / 0.5), i, j; y += 6; if (V.calmN) { G.ring(g, x, y, R * 0.6, PO.y, a, { w: 3 }); return; }
  if (t < 0.15) G.glow(g, x, y - 14, 84, '#ffffff', (1 - t / 0.15) * 0.9); var ca = 1 - u01((t - 0.75) / 0.75), up = out(u01(t / 0.9)), H = (p.big ? 128 : 100) * up, C = ['#fff8d8', PO.y, PO.o, '#c89a50'];
  if (ca > 0) { g.save(); g.globalAlpha *= ca; B.rib(g, B.tr(function (u) { return [x + 2.5 * sin(u * 9 - time * 9), y - H * 0.86 * u]; }, 0, 1, 14), function (z) { return 15 - 9 * sin(PI * Math.min(1, z * 1.15)) + 2 * sin(z * 15 - time * 14); }, [PO.o, PO.y, PO.yl], 0.75, 1); for (j = 0; j < 2; j++) for (i = 0; i < (V.lite ? 7 : 13); i++) { var an = i / 13 * TAU + j, q = (time * 0.9 + hs(i, 3)) % 1, rr = (18 + 27 * up) * (j ? 0.6 : 1), cx = x + cos(an) * rr, cy = y - H + sin(an) * 9 - 7 * sin(q * PI) - j * 11, r = (13 + 5 * hs(i, 5)) * (0.5 + 0.5 * up); G.soft(g, cx, cy + 5, r * 1.3, C[3], 0.6); G.glow(g, cx, cy, r * 1.25, C[2], 0.45); G.glow(g, cx - 2, cy - 3, r * 0.8, C[1], 0.5); } G.glow(g, x, y - H - 4, 40 * up + 12, C[0], 0.35); g.restore(); }
  if (a > 0) { var gr = g.createRadialGradient(x, y - R * 0.1, R * 0.55, x, y - R * 0.1, R); gr.addColorStop(0, 'rgba(255,196,42,0)'); gr.addColorStop(0.75, 'rgba(255,170,30,' + (0.22 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,244,200,' + (0.6 * a).toFixed(3) + ')'); g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.arc(x, y, R, PI, TAU); g.ellipse(x, y, R, R * 0.46, 0, 0, PI); g.closePath(); g.fillStyle = gr; g.fill(); g.restore();
    B.rib(g, B.tr(function (u) { return [x - cos(u * PI) * R, y - sin(u * PI) * R]; }, 0, 1, 34), function (z) { return (1.5 + 3.5 * (1 - k)) * (0.6 + 0.4 * sin(z * 40 + time * 20)); }, [PO.o, PO.y, '#ffffff'], a, 1); G.ring(g, x, y, R, PO.yl, a, { w: 5 * (1 - k) + 2 }); for (i = 1; i < 4; i++) B.rib(g, B.tr(function (u) { var la = i * 0.38; return [x - cos(u * PI) * R * cos(la), y - R * sin(la) + sin(u * PI) * R * 0.46 * cos(la) * -0.5]; }, 0.05, 0.95, 18), function (z) { return 1.3 * sin(PI * z); }, [PO.o, PO.y, PO.yl], 0.5 * a, 1); }
  G.sparks(g, x, y - 12, u01(t / 0.8), 5, PO.yl, { n: V.lite ? 9 : 24, r: 120, up: 0.7, len: 12, w: 1.7 });
} });
kind('d5po_petal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 복숭아 꽃잎이 빙글빙글 돌며 내린다
  var B = K.B5; if (!B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 2) * u01((p.dur - t) / 1.1), n = V.lite ? 11 : 28, i; for (i = 0; i < n; i++) { var q = (time * (0.13 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1, px = S.x0 + S.w * hs(i, 7) + 16 * sin(time * 1.1 + i * 2), py = S.y0 + (S.y1 - S.y0) * 0.74 * q, w = Math.abs(cos(time * 2.2 + i * 1.3)); g.save(); g.globalAlpha *= a * Math.min(1, q * 8) * Math.min(1, (1 - q) * 6); g.translate(px, py); g.rotate(time + i); g.scale(1, 0.35 + 0.65 * w); g.fillStyle = '#c8506a'; g.beginPath(); g.moveTo(-4.6, 0); g.quadraticCurveTo(0, -5, 5, -1.2); g.lineTo(3.6, 0); g.lineTo(5, 1.2); g.quadraticCurveTo(0, 5, -4.6, 0); g.fill(); g.fillStyle = i % 3 ? '#ffb8c4' : '#ffe2b8'; g.beginPath(); g.moveTo(-3.8, 0); g.quadraticCurveTo(0, -3.8, 4, -0.9); g.lineTo(2.8, 0); g.lineTo(4, 0.9); g.quadraticCurveTo(0, 3.8, -3.8, 0); g.fill(); g.restore(); }
} });
both('po', function (big) { var Z = last('po', big);
  return { motion: big ? '물방울 뒤에 새끼손가락 접기' : '손끝을 쥐고 새끼손가락 접기',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1, id = DS.ultMotion && DS.ultMotion.castTarget ? DS.ultMotion.castTarget(c) : null; open(c, '#ffd84a', Z + 1.9, 'qi'); c.poF = c.fx('d5po_floor', { x: c.cx, y: c.cy, big: big, hit: Z, dur: Z + 0.3 }); c.poH = c.fx('po_hands', { x: c.cx, y: c.cy, tid: uid(c), aim: { tid: id, lx: c.cx, ly: c.cy }, ux: c.ux * 16 + 8, uy: c.uy * 16 + 4, s: s, big: big, wait: Z, dur: Z + 0.5 }); c.light(c.cx, c.cy, 30, PO.y, 0.5, 0.3); K.G.buzz(c, big ? [10, 90, 10, 90, 10] : 12); },
    cancel: function (c) { if (c.poF) c.poF.t = c.poF.dur; if (c.poH) c.poH.t = c.poH.dur; },
    beat: function (c) { if (c.poF) c.poF.t = c.poF.dur; var q = c.pos((c.ids || [])[0]) || [c.cx, c.cy]; c.fx('po_ring', { x: q[0], y: q[1], big: big, dur: 4.6 }); c.fx('po_snap', { x: q[0], y: q[1], big: big, dur: 1.55 }); c.fx('d5po_petal', { x: q[0], y: q[1], d: 0.3, dur: 4 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#ffc42a', '#fff4c8'], 8, { spd: 90, up: 40, life: 0.5 }); }, 2); c.sfx('cle_bell').boom('slam').boom('hf_boom').flash(PO.yl, 0.09).wash(PO.y, 0.1, 1).shake(big ? 0.5 : 0.4).stop(big ? 0.13 : 0.1).light(c.cx, c.cy, 70, PO.y, 1, 0.8); K.G.buzz(c, [80, 40, 150]); [0.24, 0.48, 0.72].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.05 * j); }); }); } };
});

// ── 타이렁 (이어받은 바퀴에 새로 그림): 잿빛 눈표범의 잔상이 길게 몸을 뻗어 적에서 적으로 튀며 앞발로 급소를 찌른다 → 찍힌 자리마다 푸른 혈점이 켜지고 몸속 길을 따라 빛이 번진다 → 손바닥 하나가 떨어지면 모든 혈점이 한꺼번에 터진다
//    → 막힌 기가 푸른 연기로 새어 오른다. 각성은 금빛 두루마리가 몸을 감아 오르며 펼쳐진다 ──
var TL = { b: '#4ab0ff', bd: '#1a4a9a', l: '#eaf6ff', g: '#8e96a8', k: '#14161e', y: '#ffc848', yl: '#fff4c8' };
function tlCat(g, k, t, i) {      // 뛰는 눈표범 (오른쪽을 본다): 길게 뻗은 몸, 점무늬, 굵은 꼬리, 내민 앞발과 발톱
  var B = K.B5, C = ['#1c2236', '#6c768e', '#c4cede'], j; g.save(); g.scale(k, k); g.lineJoin = 'round'; function leg(P, w) { B.rib(g, P, function (z) { return w * (1 - 0.45 * z) + (z > 0.85 ? 1.6 : 0); }, C, 1); } B.rib(g, B.tr(function (u) { return [-25 - 42 * u, -4 - 13 * sin(u * 3.2) + 5 * sin(u * 5 + t * 9)]; }, 0, 1, 11), function (z) { return 2 + 1.5 * z; }, C, 1); leg([[-21, 1], [-30, 7], [-41, 6], [-50, 10]], 4.4); leg([[-17, 3], [-25, 11], [-35, 12], [-43, 16]], 3.8); leg([[18, 2], [28, 7], [36, 13]], 3.2);
  g.beginPath(); g.moveTo(-27, -3); g.bezierCurveTo(-24, -14, -8, -12, 4, -12); g.bezierCurveTo(12, -13, 18, -15, 25, -16); g.lineTo(26, -22); g.lineTo(31, -17); g.lineTo(36, -21); g.lineTo(37, -15); g.bezierCurveTo(44, -12, 48, -8, 47, -4); g.bezierCurveTo(44, -1, 36, 0, 30, -1); g.bezierCurveTo(24, 6, 12, 8, 0, 5); g.bezierCurveTo(-12, 4, -20, 9, -26, 5); g.closePath(); g.strokeStyle = TL.b; g.lineWidth = 2.2; g.stroke(); g.fillStyle = '#8c95a8'; g.fill(); g.save(); g.clip(); g.fillStyle = '#d4dce8'; g.beginPath(); g.moveTo(-26, 8); g.quadraticCurveTo(0, 0, 30, -2); g.lineTo(48, -4); g.lineTo(44, 10); g.lineTo(-26, 12); g.fill(); g.fillStyle = '#2c3040'; for (j = 0; j < 15; j++) { g.beginPath(); g.ellipse(-23 + 46 * hs(j, 3), -11 + 11 * hs(j, 5), 2.3, 1.5, hs(j, 7) * 3, 0, TAU); g.fill(); } g.restore(); g.fillStyle = TL.yl; g.beginPath(); g.moveTo(36, -11); g.lineTo(42, -10); g.lineTo(38, -8.2); g.fill(); leg([[20, -3], [34, -3], [48, -6], [60, -6]], 3.9); g.fillStyle = '#ffffff'; for (j = -1; j <= 1; j++) { g.beginPath(); g.moveTo(61, -8 + j * 2.6); g.lineTo(70, -8 + j * 3.6); g.lineTo(61, -6.4 + j * 2.6); g.fill(); } g.restore(); }
kind('tl_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 혈점을 잇는 기의 길. 찍힌 차례대로 빛이 흐르고, 터진 뒤 갈라져 식는다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, fin = p.fat != null ? t - p.fat : -1, hot = fin < 0 ? 0.8 : 1 - u01((fin - 0.9) / 2.4), end = u01((p.dur - t) / 0.9), i, P = p.pts || [], c1 = p.big ? TL.y : TL.b, c2 = p.big ? TL.yl : TL.l; y += 5; g.globalAlpha *= Math.min(1, t * 8) * end; G.soft(g, x, y, 74, '#0a0d18', 0.62, 0.5); G.ring(g, x, y, 58 * (V.calmN ? 1 : out(u01(t / 0.3))), c1, 0.45 * hot, { w: 1.5 });
  for (i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length], a = P[i], mx = (a[0] + q[0]) / 2 + (hs(i, 3) - 0.5) * 30, my = (a[1] + q[1]) / 2 + (hs(i, 5) - 0.5) * 16, W = B.tr(function (u) { return [a[0] * (1 - u) * (1 - u) + 2 * mx * u * (1 - u) + q[0] * u * u, 7 + a[1] * (1 - u) * (1 - u) + 2 * my * u * (1 - u) + q[1] * u * u]; }, 0, 1, 14); B.rib(g, W, function () { return 2; }, ['#0a1024', '#0a1024', null], 0.8 * hot + 0.1); B.rib(g, W, function () { return 0.9; }, [c1, c1, c2], hot * 0.75, 1); var z = (time * 1.3 + i * 0.37) % 1, e = W[Math.floor(z * 14)]; G.glow(g, e[0], e[1], 9, c2, hot); if (fin >= 0) B.crk(g, a[0], a[1] + 7, 32, 141 + i % 3, 0.85 * (0.4 + 0.6 * hot), hot, c1, '#ffffff', { n: 6, r0: out(u01(fin / 0.14)) }); }
  if (fin >= 0) for (i = 0; i < 2; i++) { z = u01((fin - i * 0.1) / 0.65); if (z > 0 && z < 1) G.ring(g, x, y, 14 + 124 * out(z), i ? c1 : '#ffffff', (1 - z) * (1 - z), { w: 7 * (1 - z) + 0.7 }); }
} });
kind('tl_dash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 잔상이 한 적에서 다음 적으로 튄다: 뻗은 몸과 뒤따르는 그림자 둘, 찍힌 자리의 푸른 혈점
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 2, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 2, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, e = out(u01(t / 0.13)), a = 1 - u01((t - 0.1) / 0.08), s = ux < -0.01 ? -1 : 1, rot = Math.max(-0.5, Math.min(0.5, Math.atan2(uy, Math.abs(ux)) * 0.45)), i; if (V.calmN) e = 1;
  if (a > 0) { B.rib(g, [[x0 - ux * 24, y0 - 8 - uy * 24], [x0 + dx * e * 0.5, y0 - 8 + dy * e * 0.5], [x0 + dx * e, y0 - 8 + dy * e]], function (z) { return 8 * z; }, [TL.bd, TL.b, TL.l], a * 0.6, 1); if (p.n % 3 === 0) for (i = 1; i >= 0; i--) { var d = e - i * 0.34; if (d < 0 && i) continue; g.save(); g.globalAlpha *= a * (i ? 0.28 : 1); g.translate(x0 + dx * d - ux * 20, y0 - 8 + dy * d - uy * 20 - 15 * sin(Math.max(0, d) * PI)); g.scale(s, 1); g.rotate(rot); tlCat(g, 0.86, time, p.n); g.restore(); } }
  var q = u01((t - 0.07) / (p.dur - 0.07)); if (q > 0) { var b = 1 - q; G.glow(g, x1, y1 - 8, 20, TL.b, b * 0.5); G.flare(g, x1, y1 - 8, 16 * b + 3, TL.l, b, p.n + 0.4); G.ring(g, x1, y1 - 8, 4 + 24 * out(q), TL.b, b, { w: 2.6, sq: 0 }); for (i = 0; i < 5; i++) { var an = i / 5 * TAU + p.n, l = 22 * out(q); B.rib(g, B.zig(x1, y1 - 8, x1 + cos(an) * l, y1 - 8 + sin(an) * l, i + p.n * 5, 4, 5), function (z) { return 1.3 * (1 - z) + 0.2; }, [TL.b, TL.b, '#ffffff'], b, 1); } }
} });
kind('tl_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 하늘에서 큰 손바닥이 떨어지고, 모든 혈점이 기둥으로 터진다. 각성은 금빛 두루마리가 감아 오른다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, S = B.scr(V), P = p.pts, i, j, c1 = p.big ? TL.y : TL.b, c2 = p.big ? TL.yl : TL.l, palm = B.pw('palm', p.big ? '#ffd88a' : '#9ab8dc', p.big ? 0.5 : 0.05), fall = u01(t / 0.07), w = t < 0.1 ? t / 0.1 : 1 - G.io(u01((t - 0.3) / 0.5)), hx = p.hx, hy = p.hy; if (V.calmN) fall = 1;
  if (p.big && t < 1.35) { var gr = out(u01(t / 0.5)), al = 1 - u01((t - 0.95) / 0.4), N = 46, front = [], k; for (k = 0; k < 2; k++) { g.save(); g.globalAlpha *= al * (k ? 1 : 0.6); for (i = 0; i < N * gr; i++) { var u = i / N, an = u * 11 + time * 1.4, z = sin(an); if ((z > 0) !== !!k) continue; var R = 50 - 12 * u, h = (hy - S.y0) * 0.94, xx = hx + cos(an) * R, yy = hy + 8 - h * u + z * 11, an2 = (i + 1.15) / N * 11 + time * 1.4, x2 = hx + cos(an2) * R, y2 = hy + 8 - h * (i + 1.15) / N + sin(an2) * 11; g.fillStyle = '#5a3208'; g.beginPath(); g.moveTo(xx, yy - 10.5); g.lineTo(x2, y2 - 10.5); g.lineTo(x2, y2 + 10.5); g.lineTo(xx, yy + 10.5); g.fill(); g.fillStyle = k ? '#ffe2a0' : '#b88434'; g.beginPath(); g.moveTo(xx, yy - 8.5); g.lineTo(x2, y2 - 8.5); g.lineTo(x2, y2 + 8.5); g.lineTo(xx, yy + 8.5); g.fill(); g.fillStyle = k ? '#d8882a' : '#8a5a1c'; g.fillRect(Math.min(xx, x2), (yy + y2) / 2 - 7.4, Math.abs(x2 - xx) + 0.6, 1.5); g.fillRect(Math.min(xx, x2), (yy + y2) / 2 + 5.9, Math.abs(x2 - xx) + 0.6, 1.5); if (k && i % 2) { B.rib(g, [[(xx + x2) / 2 - 1.6, yy - 3.4], [(xx + x2) / 2 + 1.4, yy], [(xx + x2) / 2 - 1.2, yy + 3.6]], function () { return 0.8; }, ['#ff8a1c', '#ffb030', '#ffffff'], 1, 1); } } g.restore(); } }
  var pa = 1 - u01((t - 0.3) / 0.25); if (pa > 0 && palm) { var ph = 94, pw2 = ph * 93 / 159; g.save(); g.globalAlpha *= pa; g.translate(hx, hy - 22 - 210 * (1 - fall * fall)); G.glow(g, 0, 0, 62, c1, 0.6); if (fall < 1) for (i = -2; i <= 2; i++) B.rib(g, [[i * 12, -150], [i * 10, -20]], function (z) { return 3.4 * z; }, [c1, c1, c2], 0.9, 1); g.scale(1, -1); g.imageSmoothingEnabled = true; g.drawImage(palm, -pw2 / 2, -ph / 2, pw2, ph); g.restore(); }
  if (t < 0.06) return; if (t < 0.22) G.glow(g, hx, hy, 74, c2, (1 - (t - 0.06) / 0.16) * 0.8); for (i = 0; i < P.length; i++) { var px = P[i][0], py = P[i][1] + 7, h2 = (64 + 50 * hs(i, 3)) * w; B.rib(g, B.tr(function (u) { return [px + 2 * sin(u * 12 - time * 22 + i), py - h2 * u]; }, 0, 1, 9), function (z) { return 7.5 * w * (1 - z) * Math.min(1, z * 6 + 0.3); }, [c1, c1, '#ffffff'], 0.9, 1); G.flare(g, px, py - 14, 26 * w, c2, w, i); var q = u01((t - 0.06) / 0.6); if (q < 1) G.sparks(g, px, py - 12, q, i + 5, c2, { n: 8, r: 42, up: 0.9, len: 8, w: 1.5 }); }
  for (i = 0; i < P.length; i++) { j = u01((t - 0.5) / 1); if (j > 0 && j < 1 && !V.calmN) B.smoke(g, P[i][0], P[i][1] - 4, 18, 62, time * 1.2, i * 3, p.big ? ['#4a3410', '#ffd070'] : ['#1a2c50', '#7ac0ff'], 0.55 * (1 - j), 4); }
} });
both('tailung', function (big) { var Z = last('tailung', big);
  return { motion: big ? '잔상이 두 바퀴 튀며 찌르기' : '표범 잔상이 적에서 적으로 튀기',
    cast: function (c) { open(c, '#8a8e98', Z + 1.6, 'qi'); c.tlF = c.fx('tl_floor', { x: c.ux, y: c.uy, big: big, dur: Z + 4.4 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.tlF) c.tlF.t = c.tlF.dur; },
    beat: function (c, i, L) { var pts = [];
      c.hits(function (tx, ty) { if (pts.length < 7) pts.push([tx * 16 + 8, ty * 16 + 4]); c.burst(tx, ty - 0.3, ['#eaf6ff', '#4ab0ff'], 4, { spd: 70, up: 24, life: 0.4 }); }, 8); if (c.tlF && pts.length) c.tlF.pts = pts;
      if (!L) { zig(c, 'tl_dash', 0.055); c.sfx('punch').boom('hf_zap').shake(0.2).stop(0.03).light(c.ux, c.uy, 44, TL.b, 0.5, 0.25); K.G.buzz(c, 26); return; }
      if (pts.length) c.fx('tl_seal', { x: c.ux, y: c.uy, pts: pts, hx: c.ux * 16 + 8, hy: c.uy * 16 + 8, big: big, dur: 1.55 });
      if (c.tlF) c.tlF.fat = c.tlF.t;
      c.sfx('slam').boom('slam').boom('hf_boom').flash(TL.l, 0.08).wash(big ? TL.y : TL.b, 0.08, 0.9).shake(big ? 0.5 : 0.4).stop(0.08).light(c.ux, c.uy, 62, big ? TL.y : TL.b, 0.9, 0.6); K.G.buzz(c, [80, 40, 150]); [0.24, 0.46].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 타이그리스: 주먹 마디 넷에 남는 자국. 내리찍을 때는 땅으로, 비틀 때는 밀려간 길로 힘이 빠진다 ──
var tgInk = '#371526', tgRed = '#d9341d', tgOrange = '#ff8423', tgGold = '#ffce42', tgWhite = '#fffbdc';
// 8.9.33 다시 그림 (붓의 결, K.G): 작은 네모로 찍던 힘 모으기 · 주먹 자국 · 땅 쪼개기를 부드러운 꼴로. 조각 이름과 칸, 박자는 그대로.
function tgClaw(g, n, L, gap, c0, c1, c2) {      // 초승달 꼴의 발톱 자국 (보통 붓: 겹쳐도 하얗게 뭉치지 않는다). 어두운 테 · 주황 · 밝은 심
  var i, len, oy; g.lineJoin = 'round';
  for (i = 0; i < n; i++) { oy = (i - (n - 1) / 2) * gap; len = L * (1 - Math.abs(i - (n - 1) / 2) * 0.16);
    g.beginPath(); g.moveTo(-len, oy + 2.4); g.quadraticCurveTo(0, oy - 7, len, oy + 2.4); g.quadraticCurveTo(0, oy - 1.6, -len, oy + 2.4); g.closePath(); g.strokeStyle = c0; g.lineWidth = 2.2; g.stroke(); g.fillStyle = c1; g.fill();
    g.beginPath(); g.moveTo(-len * 0.7, oy + 0.6); g.quadraticCurveTo(0, oy - 5, len * 0.7, oy + 0.6); g.quadraticCurveTo(0, oy - 3, -len * 0.7, oy + 0.6); g.fillStyle = c2; g.fill(); } }
// 이어받은 바퀴: 주먹은 그림판의 주먹에 주황 털빛과 검은 줄무늬를 입힌 큰 앞발로. 한 방마다 네 줄 발톱 자국이 허공을 찢고, 철나무 기둥이 쪼개져 나무 조각이 튄다. 막타는 위에서 내려찍어 땅에 불타는 발톱 골을 판다
var tgPw = null;
function tgFist() { if (tgPw) return tgPw; var f = K.B5.pw('fist', '#ff9a3c', 0.15), c, q, i; if (!f) return null; c = document.createElement('canvas'); c.width = f.width; c.height = f.height; q = c.getContext('2d'); q.drawImage(f, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(40,14,20,0.82)'; for (i = 0; i < 4; i++) { var x = 8 + i * 19; q.beginPath(); q.moveTo(x, 0); q.quadraticCurveTo(x + 13, 26, x + 3, 50); q.quadraticCurveTo(x + 6, 24, x - 5, 0); q.fill(); q.beginPath(); q.moveTo(x + 3, f.height); q.quadraticCurveTo(x + 15, f.height - 24, x + 6, f.height - 44); q.quadraticCurveTo(x + 7, f.height - 20, x - 4, f.height); q.fill(); } return (tgPw = c); }      // 줄무늬 앞발
function tgRake(g, cx, cy, an, L, gap, q, a, time, w) { var B = K.B5, i, hd = out(u01(q / 0.22)), tl = G0io(u01((q - 0.3) / 0.7)); for (i = 0; i < 4; i++) { var of = (i - 1.5) * gap, l = L * (1 - Math.abs(i - 1.5) * 0.13); var P = B.tr(function (u) { var d = (u - 0.5) * 2 * l, b = of + 9 * (1 - Math.pow(u * 2 - 1, 2)); return [cx + cos(an) * d - sin(an) * b, cy + sin(an) * d + cos(an) * b]; }, tl, Math.max(hd, tl + 0.02), 14); B.rib(g, P, function (z) { return w * 1.5 * Math.pow(sin(PI * (0.03 + 0.94 * z)), 0.9); }, [tgInk, tgInk, null], a * 0.9); B.rib(g, P, function (z) { return w * Math.pow(sin(PI * (0.03 + 0.94 * z)), 0.9); }, [tgRed, tgOrange, tgWhite], a, 1); } }
function G0io(f) { return f * f * (3 - 2 * f); }
kind('tg_wind', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 힘 모으기: 앞발을 뒤로 당긴다 (각성의 두 번째는 몸을 비튼다). 주황 기운이 감겨든다
  var G = K.G, B = K.B5, o = follow(V, p), q = V.calmN ? 0.6 : u01(p.t / p.span), i, im = tgFist(); if (!G || !B) return; var ca = cos(p.an), sa = sin(p.an), down = p.coil && !p.big, back = (24 + 26 * out(q)), px = o[0] - (down ? 0 : ca * back) , py = o[1] - 8 - (down ? 40 + 46 * out(q) : sa * back), w = p.coil ? 66 : 52, a = Math.min(1, q * 5); for (i = 0; i < (p.coil ? 9 : 6); i++) { var z = (time * 2.6 + i / 9) % 1, an = i * 2.4 + z * 2.2, r = 52 * (1 - z); B.rib(g, B.tr(function (u) { var a2 = an + u * 0.6, r2 = r + 13 * (1 - u); return [px + cos(a2) * r2, py + sin(a2) * r2 * 0.8]; }, 0, 1, 6), function (v) { return 2.2 * v; }, [tgRed, tgOrange, tgGold], z * a, 1); }
  g.save(); g.translate(px, py); g.globalAlpha *= a; G.glow(g, 0, 0, w * 0.75, tgOrange, 0.4 + 0.4 * q); g.rotate(down ? PI / 2 : p.an); if (!down && ca < -0.01) g.scale(1, -1); if (p.big && p.coil) g.rotate(-1.4 * q); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -w * 0.5, -w * 0.37, w, w * 0.745); } g.restore(); G.ring(g, o[0], o[1] + 7, 46 * (1 - q) + 8, tgGold, 0.8 * q, { w: 2 });
} });
function tgLog(g, x, y, r, rot, i) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#1c0e0a'; g.beginPath(); g.moveTo(-r * 1.9 - 1, -r * 0.5); g.lineTo(r * 1.5, -r * 0.62 - 1); g.lineTo(r * 2.3 + 1, 0); g.lineTo(r * 1.2, r * 0.6 + 1); g.lineTo(-r * 1.6, r * 0.5 + 1); g.closePath(); g.fill(); g.fillStyle = '#6a3a24'; g.beginPath(); g.moveTo(-r * 1.8, -r * 0.4); g.lineTo(r * 1.4, -r * 0.5); g.lineTo(r * 2.1, 0); g.lineTo(r * 1.1, r * 0.48); g.lineTo(-r * 1.5, r * 0.4); g.closePath(); g.fill(); g.fillStyle = '#d89a5a'; g.beginPath(); g.moveTo(-r * 1.7, -r * 0.34); g.lineTo(r * 1.4, -r * 0.44); g.lineTo(r * 1.7, -r * 0.14); g.lineTo(-r * 1.5, -r * 0.06); g.closePath(); g.fill(); g.restore(); }
kind('tg_mark', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 한 방: 줄무늬 앞발이 꽂히고, 허공에 네 줄 발톱 자국이 그어진다. 막타는 크게
  var G = K.G, B = K.B5, o = follow(V, p), t = f * p.dur, calm = V.calmN, im = tgFist(), i; if (!G || !B) return; var down = p.fin && !p.big, an = p.an, ca = cos(an), sa = sin(an), bx = p.x * 16 + 8, by = p.y * 16 - 4, cx = p.fin && p.big ? bx : o[0], cy = p.fin && p.big ? by : o[1] - 8, hit = u01(t / 0.05), w = p.fin ? 88 : 62, rec = u01((t - 0.12) / (p.fin ? 0.3 : 0.14)), back = (1 - hit) * 50 + 16 * G0io(rec), a = 1 - G0io(rec), q = u01(t / (p.fin ? 0.75 : 0.42));
  if (p.fin && p.big && !calm) { var D = 12 + 150 * out(u01(t / 0.3)); for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var d = D * u, b = (8 + 15 * u) * sin(u * 13 - time * 24 + i * 2.1); return [bx + ca * d - sa * b, by + sa * d + ca * b]; }, u01((t - 0.2) / 0.45), 1, 26), function (z) { return 6.5 * B.drop(z); }, i === 1 ? [tgInk, tgInk, null] : [tgRed, tgOrange, tgGold], 1 - u01((t - 0.35) / 0.4), i === 1 ? 0 : 1); }
  if (a > 0) { g.save(); g.globalAlpha *= a; g.translate(cx - ca * (back + w * 0.28), cy - sa * (back + w * 0.28)); G.glow(g, 0, 0, w * 0.6, tgOrange, 0.5); g.rotate(an); if (ca < -0.01) g.scale(1, -1); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -w * 0.5, -w * 0.37, w, w * 0.745); } g.restore(); }
  if (t < 0.16) { G.glow(g, cx, cy, p.fin ? 60 : 34, tgGold, (1 - t / 0.16) * 0.8); G.flare(g, cx, cy, (p.fin ? 44 : 26) * (1 - t / 0.16), tgWhite, 1 - t / 0.16, an); } if (q < 1) { tgRake(g, cx, cy, an + PI / 2 + (p.i % 2 ? -0.5 : 0.5), p.fin ? 66 : 42, p.fin ? 17 : 11, q, 1 - q * q, time, p.fin ? 5.6 : 3.7); G.ring(g, cx, cy, 8 + (p.fin ? 96 : 44) * out(q), tgGold, (1 - q) * (1 - q), { w: (p.fin ? 7 : 4) * (1 - q) + 0.6, sq: 0 }); if (!calm) for (i = 0; i < (V.lite ? 3 : p.fin ? 13 : 6); i++) { var aa = an + (hs(i, p.i + 3) - 0.5) * (p.fin ? 5 : 2.4), d2 = (p.fin ? 92 : 50) * (0.4 + 0.7 * hs(i, p.i + 5)) * out(q); tgLog(g, cx + cos(aa) * d2, cy + sin(aa) * d2 * 0.8 - 22 * 4 * q * (1 - q) + 15 * q * q, 2.3 + 2.4 * hs(i, 7), aa + q * 9 * (i % 2 ? 1 : -1), i); } }
} });
kind('tg_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기본 막타: 땅이 꺼지고 들린 흙판이 둘러선다
  var G = K.G, B = K.B5, t = f * p.dur; if (!G || !B) return; y += 6; var k = V.calmN ? 1 : out(u01(t / 0.14)), i; B.blot(g, x, y, 31 * k, 0, 4, ['#140a04', '#1e0e06'], 0.9 * u01((p.dur - t) / 0.6), 0.16); for (i = 0; i < 9; i++) { var an = i / 9 * TAU + 0.2, q = u01(t / 0.7); if (q < 1) B.rock(g, x + cos(an) * (22 + 34 * q), y + sin(an) * (11 + 17 * q) - 38 * 4 * q * (1 - q) * hs(i, 3), 4 + 3 * hs(i, 5), i, q * 7, ['#1c0e08', '#7a4a2c', '#c88a58', '#3c2214']); }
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
// 8.9.32 다듬기 (붓은 K.G): 대상의 발밑이 달아오르고, 주먹마다 할퀸 자국 셋과 불티가 튄다. 마지막 한 방에 고리가 겹겹이 퍼지고 발밑의 빛이 천천히 식는다
kind('tg_aura', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 땅: 적 둘레로 호랑이 줄무늬가 타들어 가고, 끝난 뒤에는 네 줄 발톱 골이 이글거리며 남는다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = p.fat != null && p.fx0 ? p.fx0 : follow(V, p), x = o[0], y = o[1] + 7, t = p.t, i, end = u01((p.dur - t) / 0.9), fin = p.fat != null ? t - p.fat : -1, hot = fin < 0 ? 0.55 + 0.12 * p.at.length : 1 - u01((fin - 0.9) / 2.4), R = 48, gr = V.calmN ? 1 : out(u01(t / 0.3)); if (p.fat != null && !p.fx0) p.fx0 = [o[0], o[1]]; g.globalAlpha *= Math.min(1, t * 9) * end; G.soft(g, x, y, R * 1.35, '#140904', 0.7, 0.5); G.glow(g, x, y, R, tgOrange, 0.3 * hot, 0.5);
  for (i = 0; i < 20; i++) { var an = i / 20 * TAU + 0.15, r1 = R * (1.05 + 0.17 * (i % 2)), r0 = R * (0.6 + 0.14 * hs(i, 3)), P = B.tr(function (u) { var r = r1 + (r0 - r1) * u, a2 = an + 0.12 * u * (i % 2 ? 1 : -1); return [x + cos(a2) * r, y + sin(a2) * r * 0.48]; }, 0, gr, 9), wf = function (z) { return 2.3 * Math.pow(1 - z, 0.8) * Math.min(1, z * 6 + 0.3); }; B.rib(g, P, function (z) { return wf(z) + 0.8; }, ['#1c0c08', '#1c0c08', null], 0.35 + 0.5 * hot); B.rib(g, P, wf, [tgRed, tgOrange, tgGold], hot * (0.65 + 0.35 * sin(time * 6 + i)), 1); }
  if (fin >= 0) { var g1 = u01(fin / 0.12); for (i = 0; i < 4; i++) { var of = (i - 1.5) * 17, L = 74 * (1 - Math.abs(i - 1.5) * 0.12), W = B.tr(function (u) { var d = (u - 0.5) * 2 * L, b = of + 10 * sin(u * PI); return [x + 0.92 * d - 0.38 * b, y + (0.38 * d + 0.92 * b) * 0.52]; }, 0, g1, 16), w2 = function (z) { return 3.8 * Math.pow(sin(PI * (0.02 + 0.96 * z)), 0.8); }; B.rib(g, W, function (z) { return w2(z) + 2; }, ['#0c0503', '#0c0503', null], 0.3 + 0.6 * hot); B.rib(g, W, function (z) { return w2(z) * 0.85; }, [tgRed, tgOrange, tgWhite], hot, 1); if (!V.calmN && !V.lite) for (var j = 0; j < 3; j++) { var c = W[4 + j * 4]; B.fire(g, c[0], c[1] + 2, 11, 22 * hot, time + i * 0.3 + j, i * 3 + j, hot, null, 3); } } G.embers(g, x, y, 120, 92, time, 9, tgGold, V.lite ? 7 : 16, hot); }
} });
both('tigress', function (big) {
  var beats=S('tigress',big).beats;
  return { motion: big ? '다섯 번 몰아치고 비틀어 날리기' : '한 적 앞에서 주먹 세 번',
    cast: function (c) {
      open(c, '#ff8a2a', last('tigress', big) + 1.5, 'qi');
      var a=c.tg={cast:c.v&&c.v.cast,pieces:[]};
      a.aura=c.fx('tg_aura',{x:c.cx,y:c.cy,lx:c.cx,ly:c.cy,tid:DS.ultMotion&&DS.ultMotion.castTarget?DS.ultMotion.castTarget(c):null,big:big,at:[],dur:last('tigress',big)+4.4}); a.pieces.push(a.aura); K.G.buzz(c,12);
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
        if (fin&&!big) a.pieces.push(c.fx('tg_ground',{x:x,y:y,dur:2.6}));
        var p=c.fx('tg_mark',{x:x,y:y,lx:x,ly:y,tid:id,big:big,fin:fin,i:i,
          an:fin?(big?an:PI/2):an+[-0.58,0.58,-0.9,0.9,0][i],dur:fin?0.85:0.42});
        a.pieces.push(p);
        if (fin&&big) a.launch=p;
        if (i===beats.length-2) {
          var span=beats[i+1]-beats[i]-0.12;
          a.wind=c.fx('tg_wind',{x:x,y:y,lx:x,ly:y,tid:id,big:big,coil:true,d:0.12,an:big?an:PI/2,span:span,dur:span+0.12});
          a.pieces.push(a.wind);
        }
      });
      if (a.aura) { a.aura.at.push([a.aura.t,Math.atan2(c.cy-c.uy,c.cx-c.ux)+[-0.58,0.58,-0.9,0.9,0,0.4][i%6]+PI/2]); if (fin) a.aura.fat=a.aura.t; }
      c.sfx(fin?'slam':'punch').shake(fin?(big?0.45:0.34):0.16).stop(fin?0.07:0.02); K.G.buzz(c,fin?[80,40,150]:22);
      if (fin) { c.boom('slam').flash('#fff0c8',0.08).wash('#ff8a2a',0.06,0.6).light(c.cx,c.cy,44,'#ffe8c8',0.8,0.4); [0.22,0.44].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});}); }
    } };
});

// ── 시푸 (이어받은 바퀴에 새로 그림): 대상 둘레에 작은 사부의 잔상들이 둥글게 서고, 박자마다 하나씩 가운데를 가로질러 치고 지나간다 (옥빛 발자취가 별 모양으로 얽힌다) → 머리 위에서 지팡이가 수레바퀴처럼 돌며 커진다 → 통째로 내리친다
//    → 친 자리에서 옥빛 대나무 숲이 솟아 바람에 흔들리고 댓잎이 오래 날린다 ──
var SF = { w: '#f4fff8', g: '#c8c8d8', k: '#141820', q: '#4ad8a0', qd: '#0c6a54', ql: '#c8ffe4' };
function sfMini(g, x, y, k, s, a, hit) {      // 작은 사부: 큰 귀, 흰 눈썹과 수염, 옷자락, 줄무늬 꼬리, 지팡이
  var B = K.B5; g.save(); g.translate(x, y); g.scale(k * s, k); g.rotate(hit * 0.35); g.globalAlpha *= a; B.rib(g, [[-4, -3], [-12, -4], [-16, -11], [-13, -17]], function (z) { return 2.3 + 1.2 * sin(PI * z); }, [SF.k, '#c85a2a', null], 1); B.rib(g, [[-15, -8], [-16, -11]], function () { return 3.2; }, ['#fff0d0', '#fff0d0', null], 1); B.rib(g, [[-11, -4], [-13, -6]], function () { return 3; }, ['#fff0d0', '#fff0d0', null], 1); g.fillStyle = SF.k; g.beginPath(); g.moveTo(-5, -14); g.lineTo(5, -14); g.lineTo(9, 1); g.lineTo(-9, 1); g.fill(); g.fillStyle = '#8a5a3a'; g.beginPath(); g.moveTo(-4, -13); g.lineTo(4, -13); g.lineTo(7.4, 0); g.lineTo(-7.4, 0); g.fill(); g.fillStyle = '#d8b070'; g.beginPath(); g.moveTo(-1, -13); g.lineTo(4, -13); g.lineTo(0, -4); g.fill(); g.fillStyle = SF.qd; g.fillRect(-6, -6.4, 12, 2.2);
  [-1, 1].forEach(function (e) { [[SF.k, 1], ['#c85a2a', 0.78], ['#fff0d8', 0.46]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); g.ellipse(e * 8.4, -22.4, 5.4 * c[1], 6.6 * c[1], e * 0.75, 0, TAU); g.fill(); }); }); g.fillStyle = SF.k; g.beginPath(); g.ellipse(0, -18, 7.6, 6.4, 0, 0, TAU); g.fill(); g.fillStyle = '#c85a2a'; g.beginPath(); g.ellipse(0, -18, 6.5, 5.4, 0, 0, TAU); g.fill(); g.fillStyle = '#fff8ec'; g.beginPath(); g.ellipse(-3.4, -18.6, 2.5, 1.7, 0.3, 0, TAU); g.ellipse(3.4, -18.6, 2.5, 1.7, -0.3, 0, TAU); g.ellipse(0.6, -15.4, 3.4, 2.4, 0, 0, TAU); g.fill(); g.fillStyle = SF.k; g.fillRect(-4, -18.8, 2, 1.1); g.fillRect(2.6, -18.8, 2, 1.1); g.fillRect(0, -16.8, 1.8, 1.2); g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-1, -14.4); g.quadraticCurveTo(-3, -11, -5, -10); g.moveTo(2, -14.4); g.quadraticCurveTo(4, -11, 6, -10); g.stroke(); B.rib(g, [[6, 2], [9 + hit * 7, -22 + hit * 10]], function () { return 1.3; }, [SF.k, '#8a9a4a', '#e0f0a0'], 1); g.restore(); }
kind('sf_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 잔상들: 제 박자가 오면 맞은편으로 가로질러 친다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), n = p.n, i, el = p.t, a = Math.min(1, el * 10) * u01((p.dur - el) / 0.3), R = 38, D = []; if (el < p.z) { p.hx = o[0]; p.hy = o[1]; } var X = p.hx == null ? o[0] : p.hx, Y = p.hy == null ? o[1] : p.hy; for (i = 0; i < n; i++) { var t0 = i / n * TAU + 0.5, d = el - p.hits[i], q = V.calmN ? 0 : G.io(u01((d + 0.07) / 0.14)), rr = R * (1 - 2 * q), k = V.calmN ? 1 : G.back(u01((el - i * 0.015) / 0.12)), px = X + cos(t0) * rr, py = Y + 6 + sin(t0) * rr * 0.52; if (d > -0.07 && d < 0.6 && !V.calmN) { var tl = G.io(u01((d - 0.1) / 0.4)), f2 = 1 - u01((d - 0.25) / 0.35); B.rib(g, B.tr(function (u) { var v = tl + (q - tl) * u, r2 = R * (1 - 2 * v) * 1.12; return [X + cos(t0) * r2 - sin(t0) * 7 * sin(v * PI), Y - 4 + sin(t0) * r2 * 0.52]; }, 0, 1, 10), function (z) { return 6.5 * sin(PI * Math.pow(z, 1.4)); }, [SF.qd, SF.q, '#ffffff'], f2, 1); if (d > 0 && d < 0.22) { G.flare(g, X + (hs(i, 3) - 0.5) * 12, Y - 8 + (hs(i, 5) - 0.5) * 9, 30 * (1 - d / 0.22), '#ffffff', 1, i); G.ring(g, X, Y - 4, 6 + 27 * d / 0.22, SF.q, 1 - d / 0.22, { w: 3, sq: 1 }); } } D.push([py, px, k, cos(t0) * (1 - 2 * q) > 0 ? -1 : 1, d > -0.06 && d < 0.1 ? 1 : 0]); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (d) { if (d[2] > 0) { G.glow(g, d[1], d[0] - 10, 17, SF.q, 0.4 * a); sfMini(g, d[1], d[0], 0.92 * d[2], d[3], a * 0.92, d[4]); } });
  var w = (el - p.hits[p.hits.length - 1]) / (p.z - p.hits[p.hits.length - 1]); if (w > 0 && el < p.z && !V.calmN) { var L = (p.big ? 58 : 46) * out(u01(w)), cy = Y - 66, sp = time * 26; for (i = 0; i < 2; i++) B.rib(g, B.tr(function (u) { var an = sp + i * PI - 2.3 * (1 - u); return [X + cos(an) * L, cy + sin(an) * L * 0.34]; }, 0, 1, 14), function (z) { return 7 * B.drop(z); }, [SF.qd, SF.q, '#ffffff'], 0.95, 1); B.rib(g, [[X - cos(sp) * L, cy - sin(sp) * L * 0.34], [X + cos(sp) * L, cy + sin(sp) * L * 0.34]], function () { return 3; }, [SF.k, '#7a9a3a', '#e8ffb0'], 1); G.glow(g, X, cy, L * 0.8, SF.q, 0.4); }
} });
kind('sf_staff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 기둥만 한 지팡이가 비스듬히 휘둘려 내리친다. 옥빛 호가 하늘을 가르고 물결이 겹겹이 퍼진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, X = p.px, Y = p.py, s = p.s, sw = V.calmN ? 1 : Math.pow(u01(t / 0.08), 2), a = 1 - u01((t - 0.3) / 0.25), L = p.big ? 150 : 124, px = X - s * 66, py = Y + 2, a0 = -PI / 2 - s * 0.5, a1 = s > 0 ? -0.02 : PI + 0.02, an = a0 + (a1 - a0) * sw, i, q, h = t - 0.06; if (a > 0) { if (!V.calmN) B.rib(g, B.tr(function (u) { var b = a0 + (an - a0) * u; return [px + cos(b) * L, py + sin(b) * L]; }, 0, 1, 20), function (z) { return 21 * B.drop(z) * a; }, [SF.qd, SF.q, '#ffffff'], a * 0.9, 1); g.save(); g.globalAlpha *= a; var P = B.tr(function (u) { return [px + cos(an) * L * u, py + sin(an) * L * u]; }, 0, 1, 8); G.glow(g, px + cos(an) * L * 0.7, py + sin(an) * L * 0.7, 46, SF.q, 0.7); B.rib(g, P, function (z) { return 6.4 + 1.6 * z; }, [SF.k, '#6a8a34', '#d8f090'], 1); for (i = 1; i < 6; i++) { var c = [px + cos(an) * L * i / 6, py + sin(an) * L * i / 6]; B.rib(g, [[c[0] + sin(an) * 9, c[1] - cos(an) * 9], [c[0] - sin(an) * 9, c[1] + cos(an) * 9]], function () { return 1.5; }, [SF.k, '#3a5418', null], 1); } g.restore(); }
  if (h < 0) return; B.blast(g, X, Y - 4, p.big ? 52 : 42, u01(h / 0.5), 9, ['#ffffff', SF.q, SF.qd, '#143028'], V.lite ? 7 : 13); for (i = 0; i < 3; i++) { q = u01((h - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, X, Y + 2, 10 + (p.big ? 116 : 92) * out(q), i === 1 ? '#ffffff' : SF.q, (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.8 }); } q = u01(h / 0.55); if (q < 1 && !V.calmN) for (i = 0; i < (V.lite ? 6 : 12); i++) { var b2 = i * 0.55, d = (24 + 50 * hs(i, 3)) * out(q); B.rock(g, X + cos(b2) * d, Y + sin(b2) * d * 0.45 - 70 * 4 * q * (1 - q) * hs(i, 5), 5 * (1 - 0.5 * q), i, q * 9, [SF.k, '#5a6a60', '#b0c8b8', '#303c36']); }
} });
function sfBamboo(g, x, y, h, w, sw, sd, a) {      // 대나무 한 줄기: 마디 · 밝은 결 · 위쪽의 댓잎 다발
  if (h < 4) return; var B = K.B5, P = B.tr(function (u) { return [x + sw * u * u, y - h * u]; }, 0, 1, 9), i, c; g.save(); g.globalAlpha *= a; B.rib(g, P, function (z) { return w * (1 - 0.35 * z); }, ['#0c3a2c', '#3aa878', null], 1); B.rib(g, P.map(function (q, j) { return [q[0] - w * 0.4, q[1]]; }), function () { return w * 0.24; }, ['#b8ffd8', '#b8ffd8', null], 0.9); g.strokeStyle = '#0c3a2c'; g.lineWidth = 1.6; for (i = 1; i < 6; i++) { c = [x + sw * i * i / 36, y - h * i / 6]; g.beginPath(); g.moveTo(c[0] - w, c[1]); g.lineTo(c[0] + w, c[1] - 0.5); g.stroke(); } for (i = 0; i < 9; i++) { var u = 0.55 + 0.05 * i, s = i % 2 ? 1 : -1, l = 13 + 6 * hs(i, sd), bx = x + sw * u * u, by = y - h * u; B.rib(g, [[bx, by], [bx + s * l * 0.6, by + 1 - 3 * hs(i, sd + 2)], [bx + s * l + sw * 0.1, by + 9]], function (z) { return 2.5 * sin(PI * (0.12 + 0.86 * z)); }, ['#0c3a2c', i % 3 ? '#4ac88a' : '#8ae8b0', null], Math.min(1, h / 60)); } g.restore(); }
kind('d5sf_chi', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 친 자리를 둘러 옥빛 대나무가 솟아 흔들린다 (땅 쪽에 그려 사람을 가리지 않는다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), hot = 1 - u01((t - 0.8) / 2.4), i, N = V.lite ? 5 : p.big ? 11 : 8, D = []; y += 6; G.soft(g, x, y, 56, '#08140e', 0.6 * a, 0.5); G.glow(g, x, y, 58, SF.q, 0.4 * a * (0.4 + 0.6 * hot), 0.5); B.crk(g, x, y, 78, 211, 0.9 * a, hot, SF.q, '#ffffff', { n: 9, r0: out(u01(t / 0.13)) }); for (i = 0; i < N; i++) { var an = i / N * TAU + 0.35, r = 46 + 13 * hs(i, 3); D.push([y + sin(an) * r * 0.5, x + cos(an) * r, i]); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (d) { var k = V.calmN ? 1 : G.back(u01((t - 0.1 - 0.035 * d[2]) / 0.3)), fr = d[0] > y + 6 ? 0.5 : 1; sfBamboo(g, d[1], d[0], (70 + 34 * hs(d[2], 5)) * k * fr, 4.3, (V.calmN ? 0 : 7 * sin(time * 1.6 + d[2])) + (d[1] - x) * 0.14, d[2], a); });
} });
kind('sf_leaf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바람에 날리는 댓잎
  var B = K.B5; if (!B || V.calmN) return; var t = p.t, a = Math.min(1, t * 2) * u01((p.dur - t) / 1), i, Q = B.scr(V); for (i = 0; i < (V.lite ? 6 : 15); i++) { var q = (t * (0.22 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1, X = Q.x0 + Q.w * ((hs(i, 7) + q * 0.5 + 0.03 * sin(t * 3 + i)) % 1), Y = Q.y0 + (y + 30 - Q.y0) * q, an = 0.7 + 1.1 * sin(t * 2.6 + i * 2); B.rib(g, [[X - cos(an) * 7, Y - sin(an) * 7], [X, Y + 1.5], [X + cos(an) * 7, Y + sin(an) * 7]], function (z) { return 2.3 * sin(PI * z) + 0.2; }, ['#0c3a2c', i % 3 ? '#4ac88a' : '#b0f0c0', null], a * Math.min(1, q * 7, (1 - q) * 5)); }
} });
both('shifu', function (big) { var Bt = S('shifu', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '잔상 여섯이 돌고 기를 모은 지팡이' : '작은 잔상 넷과 지팡이 내려치기',
    cast: function (c) { open(c, '#c8c8d8', Z + 1.4, 'qi'); var T = c.e && c.e.tiles && c.e.tiles[0]; if (T) c.sfR = c.fx('sf_ring', { x: T[0], y: T[1], lx: T[0], ly: T[1], n: big ? 6 : 4, hits: Bt.slice(0, -1), z: Z, big: big, dur: Z + 0.3 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.sfR) c.sfR.t = c.sfR.dur; },
    beat: function (c, i, L) { if (c.sfR) { if (L) c.sfR.z = c.sfR.t; else K.B5.sync(c.sfR, Bt, i); } if (!L) { c.sfx('punch').shake(0.12).stop(0.02); K.G.buzz(c, 16); return; }
      onIds(c, 1, function (id, q) { var X = c.sfR && c.sfR.hx != null ? c.sfR.hx : q[0] * 16 + 8, Y = (c.sfR && c.sfR.hy != null ? c.sfR.hy : q[1] * 16 + 4) + 8, s = c.dx < 0 ? -1 : 1; c.fx('d5sf_chi', { x: (X - 8) / 16, y: (Y - 12) / 16, big: big, dur: 4.3 }); c.fx('sf_staff', { x: q[0], y: q[1], px: X, py: Y, s: s, big: big, dur: 0.85 }); c.fx('sf_leaf', { x: q[0], y: q[1], dur: 4.4 }); });
      c.sfx('slam').boom('slam').boom('quakeHit').flash(SF.w, 0.08).wash(SF.q, 0.06, 0.6).shake(big ? 0.48 : 0.36).stop(0.07); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다. K.w5last 는 sk2_5a.js (그림 없는 도구)
function d5zig(g, x0, y0, x1, y1, seed, time, w, col) { var n = 7, i; g.beginPath(); g.moveTo(x0, y0); for (i = 1; i < n; i++) { var q = i / n, j = (hs(i + Math.floor(time * 14), seed) - 0.5) * 18; g.lineTo(x0 + (x1 - x0) * q + j, y0 + (y1 - y0) * q + j * 0.4); } g.lineTo(x1, y1); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
function d5star(g, x, y, r, rot, col) { var i; g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (i = 0; i < 8; i++) { var a = i * PI / 4, rr = i % 2 ? r * 0.38 : r; g.lineTo(cos(a) * rr, sin(a) * rr); } g.closePath(); g.strokeStyle = '#1c1420'; g.lineWidth = 1.6; g.lineJoin = 'round'; g.stroke(); g.fillStyle = col; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-r * 0.12, -r * 0.12, r * 0.18, 0, TAU); g.fill(); g.restore(); }
if (K.w5last) { 
  
  
  }
function d5gouge(g, x, y, ang, len, w, hot, a, cool) { var ca = cos(ang), sa = sin(ang) * 0.5, nx = -sa, ny = ca * 0.5, x0 = x - ca * len, y0 = y - sa * len, x1 = x + ca * len, y1 = y + sa * len, b = len * 0.22; function lens(k) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x + nx * (b + k), y + ny * (b + k), x1, y1); g.quadraticCurveTo(x + nx * (b - k), y + ny * (b - k), x0, y0); g.fill(); } g.save(); g.globalAlpha *= a; g.fillStyle = '#140c08'; lens(w); g.fillStyle = hot; g.globalAlpha *= 0.3 + 0.7 * cool; lens(w * 0.4); g.restore(); }
function d5rock(g, x, y, r) { g.fillStyle = '#1c1814'; g.beginPath(); g.ellipse(x, y, r + 1.2, r * 0.78 + 1.2, 0, 0, TAU); g.fill(); g.fillStyle = '#8a8890'; g.beginPath(); g.ellipse(x, y, r, r * 0.78, 0, 0, TAU); g.fill(); g.fillStyle = '#c8c8d0'; g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.3, r * 0.45, r * 0.28, 0, 0, TAU); g.fill(); }
kind('d5dn_dial', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 도우너: 땅에 큰 시계판이 남아 바늘이 거꾸로 오래 돌고, 화면 위로 별가루가 거슬러 오른다 (숫자 없는 눈금만)
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var R = 16 + 34 * out(u01(t / 0.3));
  G.soft(g, x, y + 4, 62, '#0a0c1c', 0.65 * cool, 0.5); G.glow(g, x, y + 4, 54, '#7a9aff', 0.35 * cool, 0.5);
  g.save(); g.translate(x, y + 4); g.scale(1, 0.46); g.globalAlpha *= cool; g.lineCap = 'round'; g.strokeStyle = '#141838'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); g.strokeStyle = '#ffd86a'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#fff4c0'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, R - 5, 0, TAU); g.stroke();
  for (i = 0; i < 12; i++) { q = i / 12 * TAU; g.strokeStyle = '#ffd86a'; g.lineWidth = i % 3 ? 1.6 : 3; g.beginPath(); g.moveTo(cos(q) * (R - 12), sin(q) * (R - 12)); g.lineTo(cos(q) * (R - 6), sin(q) * (R - 6)); g.stroke(); }
  for (i = 0; i < 2; i++) { q = -time * (i ? 5 : 0.9) - PI / 2; var len = R * (i ? 0.78 : 0.5); g.strokeStyle = '#141838'; g.lineWidth = i ? 4 : 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(q) * len, sin(q) * len); g.stroke(); g.strokeStyle = i ? '#9ad0ff' : '#ffd86a'; g.lineWidth = i ? 1.8 : 3; g.stroke(); } g.fillStyle = '#fff4c0'; g.beginPath(); g.arc(0, 0, 3.4, 0, TAU); g.fill(); g.restore();
  if (V.calmN) return; G.embers(g, L0 + W0 / 2, top + 120, W0, 240, time * 1.5, 61, '#b8d0ff', V.lite ? 12 : 26, cool);
  for (i = 0; i < (V.lite ? 3 : 6); i++) { q = ((time * 0.4 + hs(i, 3)) % 1); G.flare(g, x + (hs(i, 5) - 0.5) * 150, y - (y - top) * q, 5 + 3 * hs(i, 7), '#fff4c0', cool * (1 - q) * Math.min(1, q * 8), -time * 3 + i); }
} });
function d5bowl(g, x, y, r, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#1c1410'; g.beginPath(); g.arc(0, 0, r + 1.2, 0, PI); g.closePath(); g.fill(); g.fillStyle = '#f4f0e8'; g.beginPath(); g.arc(0, 0, r, 0, PI); g.closePath(); g.fill(); g.fillStyle = '#4a7ac8'; g.fillRect(-r * 0.8, 1, r * 1.6, 1.4); g.fillStyle = '#1c1410'; g.fillRect(-r - 1.2, -1.4, r * 2 + 2.4, 1.8); g.restore(); }
kind('d5hd_tears', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 희동이: 으앙 하고 쏟아진 눈물이 화면 위에서 한동안 굵게 내리고, 발밑에 눈물 웅덩이가 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 8 : 16, rain = Math.min(1, t * 3) * (1 - u01((t - 2.4) / (p.dur - 2.6)));
  G.soft(g, x, y + 4, 54, '#08141c', 0.55 * cool, 0.5); g.save(); g.globalAlpha *= 0.55 * cool; g.fillStyle = '#4aa0d8'; g.beginPath(); g.ellipse(x, y + 5, 42, 18, 0, 0, TAU); g.fill(); g.fillStyle = '#c8ecff'; g.beginPath(); g.ellipse(x - 10, y + 1, 18, 5, 0, 0, TAU); g.fill(); g.restore();
  for (i = 0; i < 4; i++) { q = ((time * 0.8 + i / 4) % 1); G.ring(g, x + (i % 2 ? 14 : -12), y + 5, 3 + 26 * q, '#e0f6ff', (1 - q) * 0.7 * cool, { w: 1.4 }); }
  if (V.calmN) return; g.save(); for (i = 0; i < n; i++) { var sp = 0.5 + 0.4 * hs(i, 3), cyc = (time * sp + hs(i, 5)) % 1, dx = L0 + W0 * hs(i, 7), dy = top + (y + 10 - top) * cyc, r = 3 + 2.4 * hs(i, 9); g.globalAlpha = rain;
    g.fillStyle = '#143a5a'; g.beginPath(); g.moveTo(dx, dy - r * 2.4); g.quadraticCurveTo(dx + r * 1.5, dy, dx, dy + r); g.quadraticCurveTo(dx - r * 1.5, dy, dx, dy - r * 2.4); g.fill(); g.fillStyle = '#6ac0f0'; g.beginPath(); g.moveTo(dx, dy - r * 1.8); g.quadraticCurveTo(dx + r * 1.1, dy, dx, dy + r * 0.7); g.quadraticCurveTo(dx - r * 1.1, dy, dx, dy - r * 1.8); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(dx - r * 0.3, dy - r * 0.1, r * 0.28, 0, TAU); g.fill(); } g.restore();
} });
kind('d5tc_spot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 또치: 화면 위에서 내려온 조명 두 줄기가 무대를 오래 훑고, 색종이가 화면 가득 내린다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = Math.min(1, t * 3) * cool;
  G.soft(g, x, y + 4, 56, '#140a14', 0.5 * cool, 0.5); G.ring(g, x, y + 4, 46, '#ffd84a', 0.6 * cool, { w: 2 }); G.glow(g, x, y + 4, 48, '#ff8ac0', 0.3 * cool, 0.5);
  if (V.calmN) return; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 2; i++) { var ox = i ? L0 + W0 * 0.82 : L0 + W0 * 0.18, tx = x + sin(time * 1.3 + i * PI) * 36, gr = g.createLinearGradient(ox, V.cam.y - 10, tx, y + 6); gr.addColorStop(0, 'rgba(' + (i ? '255,150,200,' : '255,230,140,') + (0.42 * k).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(255,240,200,0.04)'); g.fillStyle = gr; g.beginPath(); g.moveTo(ox - 5, V.cam.y - 10); g.lineTo(ox + 5, V.cam.y - 10); g.lineTo(tx + 24, y + 6); g.lineTo(tx - 24, y + 6); g.closePath(); g.fill(); g.fillStyle = 'rgba(255,240,200,' + (0.2 * k).toFixed(3) + ')'; g.beginPath(); g.ellipse(tx, y + 6, 24, 10, 0, 0, TAU); g.fill(); } g.restore();
  G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 67, ['#ff5a7a', '#ffd84a', '#5ac8ff', '#8ae86a'], V.lite ? 14 : 30, k, { s: 3.4, fall: 0.5, sway: 12 });
} });
if (K.w5last) { 
  
  K.w5last('douner', function (c) { c.fx('d5dn_dial', { x: c.cx, y: c.cy, dur: 4.4 }); });
  
  K.w5last('huidong', function (c) { c.fx('d5hd_tears', { x: c.cx, y: c.cy, dur: 4.6 }); });
  K.w5last('ttochi', function (c) { c.fx('d5tc_spot', { x: c.cx, y: c.cy, dur: 4.4 }); });
  
 }
})();
