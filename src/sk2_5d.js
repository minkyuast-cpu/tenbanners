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

// ── 고길동 (8.9.32 다듬기, 붓은 K.G): 굵은 호를 남기며 이쪽저쪽 쓰는 큰 빗자루, 쓸린 자리에 남는 먼지 둘레, 마지막 내리치기의 흙먼지 (각성은 번쩍 들려 뒤집혀 떨어지는 둥근 밥상) ──
var GD2 = { s: '#7a5030', b: '#e8c860', bd: '#a8843a', w: '#fff4d0', k: '#1e1408' };
kind('gd_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쓸린 자리: 그을린 둘레와 남는 빗자루 자국, 끝난 뒤 가라앉는 먼지
  var G = K.G; if (!G) return; var t = p.t, A = p.at || [], R = 2.5 * 16, i, q, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.5) : 1; y += 4;
  g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.6); G.soft(g, x, y, R * 1.2, GD2.k, 0.6, 0.5); G.soft(g, x, y, R * 0.75, GD2.k, 0.4, 0.5);
  for (i = 0; i < A.length; i++) { q = u01((t - A[i]) / 0.45); g.save(); g.translate(x, y); g.scale(1, 0.5); g.globalAlpha *= 0.35 + 0.5 * (1 - q); G.slash(g, 0, 0, i % 2 ? 0.4 : PI - 0.4, R * (0.78 + 0.08 * i), 0.5, i % 2 ? GD2.w : GD2.b, { arc: 2.6, w: 0.09, stay: 0.01, lag: 0, tail: 0.02 }); g.restore();
    if (q < 1) G.ring(g, x, y, 8 + (R + 4) * out(q), GD2.b, (1 - q) * (1 - q), { w: 4 * (1 - q) + 1 }); }
  if (fin >= 0) { for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y, 10 + (R + 30) * out(q), i === 1 ? GD2.w : GD2.b, (1 - q) * (1 - q), { w: (7 - i * 2) * (1 - q) + 1 }); }
    G.crack(g, x, y, R * 0.9, 5, 0.7 * cool, GD2.b); if (!V.calmN) { if (fin < 0.6 && !V.lite) G.debris(g, x, y, fin / 0.6, 7, GD2.s, { n: 12, r: R * 1.3, h: 26, s: 3, dark: GD2.k }); for (i = 0; i < (V.lite ? 3 : 5); i++) G.dust(g, x + cos(i / 5 * TAU + 0.3) * R * 0.95, y + sin(i / 5 * TAU + 0.3) * R * 0.48, u01(fin / 1.5), i + 3, 0.5, 0); } }
} });
kind('gd_broom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 빗자루: 어두운 테 · 갈색 자루 · 노란 솔 · 밝은 결. 지나간 굵은 호가 0.3초 남는다
  var G = K.G, o = follow(V, p), q = out(u01(f / 0.55)), an = p.a0 + p.s * q * 2.6, a = 1 - u01((f - 0.75) / 0.25), R = 34, i;
  g.translate(o[0], o[1] - 8); if (G) { G.slash(g, 0, 0, p.a0 + p.s * 1.3, R + 4, Math.min(0.99, f * 1.25), GD2.bd, { arc: 2.7 * p.s, w: 0.42, stay: 0.3 }); G.slash(g, 0, 0, p.a0 + p.s * 1.3, R + 4, Math.min(0.99, f * 1.25), GD2.w, { arc: 2.6 * p.s, w: 0.2, stay: 0.3 }); }
  g.rotate(an); g.globalAlpha *= a; g.lineJoin = 'round';
  g.fillStyle = GD2.k; g.fillRect(-1, -2.6, R - 6, 5.2); g.beginPath(); g.moveTo(R - 11, -4); g.lineTo(R + 9, -11); g.lineTo(R + 10.4, 11); g.lineTo(R - 11, 4); g.closePath(); g.fill();
  g.fillStyle = GD2.s; g.fillRect(0, -1.5, R - 8, 3); g.fillStyle = '#b07a48'; g.fillRect(0, -1.5, R - 8, 1); g.fillStyle = '#c04a3a'; g.fillRect(R - 11, -3.4, 3.4, 6.8);
  g.fillStyle = GD2.b; g.beginPath(); g.moveTo(R - 8, -2.8); g.lineTo(R + 8, -9.4); g.lineTo(R + 9, 9.4); g.lineTo(R - 8, 2.8); g.closePath(); g.fill(); g.fillStyle = GD2.w; g.beginPath(); g.moveTo(R - 8, -2.8); g.lineTo(R + 8, -9.4); g.lineTo(R + 8.4, -4); g.lineTo(R - 8, -0.6); g.fill();
  g.strokeStyle = GD2.bd; g.lineWidth = 0.9; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(R - 5, i * 0.9); g.lineTo(R + 8, i * 3.6); } g.stroke();
} });
kind('gd_table', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 번쩍 들려 뒤집혀 떨어지는 둥근 밥상 (어두운 테 · 나무 · 밝은 윗면, 그릇 둘)
  var G = K.G, t = f * p.dur, q = u01(t / p.hit), by = y - 12 - sin(q * PI) * 46 * (1 - q * 0.2), hit = t - p.hit, a = hit > 0 ? 1 - u01((hit - 0.25) / 0.3) : 1;
  if (G) G.shadow(g, x, y, 14 + 6 * q, 0.4 * a);
  if (a > 0) frame(g, x, hit > 0 ? y - 4 : by, hit > 0 ? PI : q * PI, function () { g.globalAlpha *= a; g.scale(1.5, 1.5); g.fillStyle = GD2.k; g.beginPath(); g.ellipse(0, 0, 17.4, 6.4, 0, 0, TAU); g.fill(); g.fillRect(-11, 2, 3.4, 8); g.fillRect(7.6, 2, 3.4, 8);
    g.fillStyle = '#5a3a1a'; g.fillRect(-10.2, 2, 2, 7); g.fillRect(8.2, 2, 2, 7); g.fillStyle = '#8a5a30'; g.beginPath(); g.ellipse(0, 0, 16, 5.2, 0, 0, TAU); g.fill(); g.fillStyle = '#c08a50'; g.beginPath(); g.ellipse(0, -1, 14, 3.6, 0, 0, TAU); g.fill();
    if (hit > 0) return; g.fillStyle = GD2.k; g.beginPath(); g.ellipse(-6, -2.6, 3.4, 2, 0, 0, TAU); g.ellipse(5, -2.6, 3.4, 2, 0, 0, TAU); g.fill(); g.fillStyle = '#f4f4ec'; g.beginPath(); g.ellipse(-6, -3, 2.6, 1.4, 0, 0, TAU); g.ellipse(5, -3, 2.6, 1.4, 0, 0, TAU); g.fill(); });
  if (G && hit > 0) { if (hit < 0.5) { G.pillar(g, x, y + 4, 28 * (1 - hit / 0.5), y + 4 - (V.cam.y - 14), GD2.bd, 0.6 * (1 - hit / 0.5)); G.pillar(g, x, y + 4, 12 * (1 - hit / 0.5), y + 4 - (V.cam.y - 14), GD2.w, 0.8 * (1 - hit / 0.5)); } if (hit < 0.15) G.glow(g, x, y - 4, 44, GD2.w, (1 - hit / 0.15) * 0.8); if (!V.lite) G.sparks(g, x, y - 6, u01(hit / 0.6), 5, GD2.w, { n: 12, r: 44, up: 0.8, len: 7 }); }
} });
both('gildong', function (big) { var Bt = S('gildong', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '빗자루 세 번에 밥상 뒤집기' : '빗자루로 이쪽저쪽 쓸기',
    cast: function (c) { open(c, '#c8a05a', Z + 0.6, 'swoosh'); c.gdF = c.fx('gd_floor', { x: c.ux, y: c.uy, at: [], dur: Z + 2.7 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '다 나가!' : '이놈들!', s: c.u.face < 0 ? -1 : 1, big: 1, dur: 0.9 });
      if (big) c.fx('gd_table', { x: c.ux, y: c.uy, d: Bt[2] + 0.02, hit: Bt[3] - Bt[2] - 0.02, dur: Bt[3] - Bt[2] + 0.55 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.gdF) c.gdF.t = c.gdF.dur; },
    beat: function (c, i, L) { if (c.gdF) { if (!(L && big)) c.gdF.at.push(c.gdF.t); if (L) c.gdF.fat = c.gdF.t; }
      if (!(L && big)) c.fx('gd_broom', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a0: i % 2 ? 0.4 : PI - 0.4, s: i % 2 ? 1 : -1, dur: 0.5 });
      c.sfx(L ? 'slam' : 'swoosh').shake(L ? (big ? 0.44 : 0.32) : 0.14).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) c.boom('quakeHit').flash(GD2.w, 0.07).wash(GD2.b, 0.05, 0.6).light(c.ux, c.uy, 60, GD2.w, 0.7, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#d8b860', '#7a5030'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8); } };
});

// ── 둘리 (8.9.32 다듬기, 붓은 K.G): 내민 초록 손가락 끝의 반짝임, 펑 하고 물건으로 바뀌어 통통 튀는 적, 하늘에서 쏟아지는 찬물과 남는 물웅덩이 ──
var DL = { g: '#5ac85a', gd: '#1c6a2a', gl: '#c8ffc0', w: '#8ad0ff', wd: '#2a6ab8', wl: '#e8f8ff', y: '#ffe86a', k: '#10141c' };
kind('dl_thing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적 자리에 물건 하나 (멈춘 동안): 어두운 테 · 제 빛깔 · 밝은 면. 나타날 때와 돌아올 때 펑
  var G = K.G, o = follow(V, p), el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.12), ph = el * 7 + (p.sd % 5), b = Math.abs(sin(ph)) * 7, sq = 1 - 0.22 * Math.pow(1 - Math.abs(sin(ph)), 4), k = p.sd % 3, w = V && V.vu && V.vu[p.tid];
  if (w) w.alpha = el < p.dur - 0.1 ? 0.12 : 1;
  if (G) { G.shadow(g, o[0], o[1] + 2, 7 - b * 0.3, 0.35 * a); if (el < 0.3) { G.puff(g, o[0], o[1] - 6, el / 0.3, p.sd + 1, '#ffffff', 0.9, { n: 6, r: 13, s: 6, rise: 6 }); G.flare(g, o[0], o[1] - 8, 12, DL.y, 1 - el / 0.3, 0.4); } if (el > p.dur - 0.25) G.puff(g, o[0], o[1] - 6, (el - p.dur + 0.25) / 0.25, p.sd + 4, '#ffffff', 0.8, { n: 5, r: 11, s: 6, rise: 6 }); }
  g.translate(o[0], o[1] + 3 - b); g.scale(2 - sq, sq); g.globalAlpha *= a;
  if (k === 0) { g.fillStyle = DL.k; g.fillRect(-6, -14, 12, 15); g.fillStyle = '#8a92a0'; g.fillRect(-5, -13, 10, 13); g.fillStyle = '#d4dae4'; g.fillRect(-5, -13, 6, 13); g.fillStyle = '#ffffff'; g.fillRect(-4, -13, 1.4, 13); g.fillStyle = '#b8202a'; g.fillRect(-5, -10, 10, 5); g.fillStyle = '#f0504a'; g.fillRect(-5, -10, 6, 5); g.fillStyle = DL.k; g.fillRect(-5, -13.6, 10, 1.2); }      // 깡통
  else if (k === 1) { g.fillStyle = DL.k; g.beginPath(); g.ellipse(0, -5, 10, 6.4, 0, 0, PI); g.fill(); g.fillRect(-10.6, -8.4, 21.2, 3.6); g.fillRect(9, -9.4, 7, 3.2); g.fillStyle = '#4a4a54'; g.beginPath(); g.ellipse(0, -5, 9, 5.4, 0, 0, PI); g.fill(); g.fillStyle = '#7a7a88'; g.beginPath(); g.ellipse(-2, -5, 6, 4, 0, 0.3, PI); g.fill(); g.fillStyle = '#9a9aa8'; g.fillRect(-9.6, -7.6, 19.2, 2); g.fillStyle = '#6a6a76'; g.fillRect(10, -8.6, 5, 1.6); g.fillStyle = '#ffffff'; g.fillRect(-7, -7.4, 6, 0.8); }      // 냄비
  else { g.fillStyle = DL.k; g.beginPath(); g.arc(0, -6.5, 7.4, 0, TAU); g.fill(); g.fillStyle = '#1c5ab8'; g.beginPath(); g.arc(0, -6.5, 6.4, 0, TAU); g.fill(); g.fillStyle = '#3a8ae8'; g.beginPath(); g.arc(-1, -7.5, 5, 0, TAU); g.fill(); g.fillStyle = '#ffd84a'; g.fillRect(-6.2, -7.4, 12.4, 1.8); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-2.6, -9.4, 2, 1.2, -0.6, 0, TAU); g.fill(); }      // 고무공
} });
kind('dl_finger', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내민 초록 손가락 (둥글고 통통하게): 끝에서 반짝임이 겨눈 자리로 날아간다
  var G = K.G, o = follow(V, p), q = V.calmN ? 1 : (G ? G.back(u01(f / 0.22)) : out(u01(f / 0.22))), a = fade(f, 0.04, 0.25), tx = p.tx - o[0], ty = p.ty - (o[1] - 14), L = Math.sqrt(tx * tx + ty * ty) || 1, k = u01((f * p.dur - 0.12) / 0.3), i;
  g.globalAlpha *= a;
  if (G && k > 0 && k < 1.6) { for (i = 0; i < 5; i++) { var kk = u01(k - i * 0.08); if (kk > 0 && kk < 1) G.flare(g, o[0] + tx * kk + sin(kk * 14 + i) * 5, o[1] - 14 + ty * kk + cos(kk * 11 + i) * 4, 7 - i, i % 2 ? DL.y : DL.gl, 1 - kk * 0.4, kk * 6); } }
  frame(g, o[0], o[1] - 14, p.a, function () {
    g.fillStyle = DL.k; g.beginPath(); g.ellipse(4, 0, 7, 5.2, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(9 + 5 * q, 0, 6.5 * q + 1, 2.9, 0, 0, TAU); g.fill();
    g.fillStyle = DL.gd; g.beginPath(); g.ellipse(4, 0, 6, 4.2, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(9 + 5 * q, 0, 5.6 * q + 0.6, 2, 0, 0, TAU); g.fill();
    g.fillStyle = DL.g; g.beginPath(); g.ellipse(3.6, -0.8, 5.2, 3.2, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(9 + 5 * q, -0.5, 5.2 * q + 0.4, 1.4, 0, 0, TAU); g.fill();
    g.fillStyle = DL.gl; g.beginPath(); g.ellipse(2.4, -2, 2.6, 1, 0, 0, TAU); g.fill();
  });
  if (G) G.flare(g, o[0] + cos(p.a) * (15 + 5 * q), o[1] - 14 + sin(p.a) * (15 + 5 * q), 9, DL.y, q * (0.6 + 0.4 * sin(time * 20)), time * 3);
} });
kind('dl_ice', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 타고 온 빙하 조각: 어두운 밑면 · 하늘빛 옆면 · 흰 윗면과 반짝임
  var G = K.G, a = fade(f, 0.08, 0.3), sl = V.calmN ? 0 : (1 - out(u01(f * p.dur / 0.35))) * -34;
  g.translate(x + sl * p.s, y + 6); g.globalAlpha *= a;
  if (G) { G.soft(g, 0, 2, 24, '#0a1420', 0.5, 0.4); G.glow(g, 0, -2, 26, DL.w, 0.4, 0.5); if (sl) G.streak(g, -sl * p.s * 0.9 - p.s * 30, 2, -p.s * 10, 2, 4, DL.wl, 0.6); }
  g.fillStyle = '#2a5a8a'; g.beginPath(); g.moveTo(-19, 2); g.lineTo(-13, 8); g.lineTo(13, 9); g.lineTo(20, 2); g.closePath(); g.fill();
  g.fillStyle = '#7ac0ee'; g.beginPath(); g.moveTo(-19, 2); g.lineTo(-14, -5); g.lineTo(-2, -8); g.lineTo(12, -7); g.lineTo(20, 2); g.lineTo(10, 5); g.lineTo(-8, 5); g.closePath(); g.fill();
  g.fillStyle = '#d8f2ff'; g.beginPath(); g.moveTo(-14, -5); g.lineTo(-2, -8); g.lineTo(12, -7); g.lineTo(15, -2); g.lineTo(2, 0); g.lineTo(-12, -1); g.closePath(); g.fill();
  g.fillStyle = '#ffffff'; g.fillRect(-9, -5.4, 7, 1.2); g.fillRect(4, -6, 4, 1);
  if (G && !V.calmN) G.flare(g, 9, -6, 6, '#ffffff', 0.5 + 0.5 * sin(time * 9), 0.3);
} });
kind('dl_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 겨눈 자리: 반짝이는 테 → 찬물이 쏟아지면 물웅덩이가 번지고 잔물결이 인다
  var G = K.G; if (!G) return; var t = p.t, R = 40, k = V.calmN ? 1 : out(u01(t / 0.25)), wet = p.wat != null ? t - p.wat : -1, a = Math.min(1, t * 9) * u01((p.dur - t) / 0.8), i, q, an;
  g.globalAlpha *= a; y += 4;
  G.ring(g, x, y, R * k, DL.g, 0.5 * (wet < 0 ? 1 : 1 - u01(wet / 0.4)), { w: 1.5 });
  if (wet < 0 && !V.calmN) for (i = 0; i < 8; i++) { an = i / 8 * TAU + t * 2.4; G.flare(g, x + cos(an) * R * k, y + sin(an) * R * 0.46 * k, 5 + 2 * sin(t * 9 + i), i % 2 ? DL.y : DL.gl, 0.8, t * 3 + i); }
  if (wet >= 0) {
    q = out(u01(wet / 0.3)); G.soft(g, x, y, R * 1.3 * q, '#0c1c30', 0.7, 0.5); G.glow(g, x, y, R * 1.15 * q, DL.w, 0.45, 0.5); G.glow(g, x - 8, y - 3, R * 0.5 * q, DL.wl, 0.35, 0.4);
    for (i = 0; i < 4; i++) { an = ((wet * 0.7 + i / 4) % 1); G.ring(g, x + (i % 2 ? 9 : -7), y + (i > 1 ? 4 : -3), 4 + R * 0.9 * an, DL.wl, (1 - an) * 0.7, { w: 1.3 }); }
  }
} });
kind('dl_water', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 찬물: 화면 위에서 굵은 물줄기가 쏟아져 자리마다 왕관 꼴로 튄다
  var G = K.G; if (!G) return; var t = f * p.dur, top = V.cam.y - 10, P = p.pts, j, k = u01(t / 0.12), wane = u01((t - 0.3) / 0.35), H;
  y += 4; H = y - top;
  if (wane < 1) { g.save(); g.globalAlpha *= 1 - wane; G.pillar(g, x, y, (p.big ? 30 : 24) * (1 - 0.5 * wane), H * k, DL.w, 0.75); G.pillar(g, x, y, (p.big ? 15 : 11), H * k, DL.wl, 0.9); g.restore(); }
  if (k >= 1) { var s = u01((t - 0.12) / 0.7); G.splash(g, x, y, p.big ? 40 : 32, s, 3, DL.w, 1); G.ring(g, x, y, 10 + 60 * out(s), DL.wl, (1 - s) * (1 - s), { w: 4 * (1 - s) + 1 });
    for (j = 0; j < P.length; j++) { G.splash(g, P[j][0], P[j][1] + 4, 13, u01(s * 1.2), j + 5, DL.wl, 0.9); G.hit(g, P[j][0], P[j][1] - 6, 9, s, DL.w, j + 2); }
    if (p.big && !V.lite) G.debris(g, x, y, s, 9, '#c8ecff', { n: 10, r: 44, h: 22, s: 2.6, dark: '#3a78b0' });      // 얼음 조각
    if (t < 0.3) G.glow(g, x, y - 8, 44, '#ffffff', (1 - (t - 0.12) / 0.18) * 0.6); }
} });
both('dooly', function (big) { var Bt = S('dooly', big).beats, hold = big ? 1.4 : 1.0;
  return { motion: big ? '빙하 타고 와서 호이 호이' : '초록 손가락으로 호이',
    cast: function (c) { var s = c.dx < 0 ? -1 : 1; open(c, '#5ac85a', Bt[Bt.length - 1] + 2, 'magic');
      c.dlP = c.fx('dl_pool', { x: c.cx, y: c.cy, dur: Bt[Bt.length - 1] + 3.2 });
      c.fx('dl_finger', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, a: c.ang, tx: c.cx * 16 + 8, ty: c.cy * 16, dur: 0.9 }); if (big) c.fx('dl_ice', { x: c.ux, y: c.uy, s: s, dur: 1.4 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '호이 호이!' : '호이!', s: s, c: [DL.k, '#ffffff', DL.gd], dur: 0.9 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.dlP) c.dlP.t = c.dlP.dur; },
    beat: function (c, i, L) { if (!i) { onIds(c, 8, function (id, q, k) { c.fx('dl_thing', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], sd: k + q[0], dur: hold }); }); c.sfx('magic').shake(0.12).light(c.cx, c.cy, 40, DL.y, 0.6, 0.3); K.G.buzz(c, [20, 30, 20]); return; }
      var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 4]); c.burst(tx, ty - 0.4, ['#8ad0ff', '#ffffff'], 6, { spd: 40, up: 50, grav: 160, life: 0.5 }); }, 8);
      if (c.dlP && c.dlP.wat == null) c.dlP.wat = c.dlP.t;
      c.fx('dl_water', { x: c.cx, y: c.cy, pts: pts, big: big && L, dur: 0.9 });
      c.sfx('water').boom('slam').shake(L ? (big ? 0.42 : 0.32) : 0.22).stop(L ? 0.06 : 0.03).light(c.cx, c.cy, 44, DL.wl, 0.7, 0.4); if (L) c.flash(DL.wl, 0.07).wash(DL.w, 0.06, 0.7); K.G.buzz(c, L ? [80, 40, 150] : 40); } };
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

// ── 머스탱 (8.9.32 다듬기, 붓은 K.G): 손가락을 튕기는 순간의 불티, 적에서 적으로 튀는 불씨의 줄, 마지막에 자리마다 터지는 불덩이 (각성은 화면 위 끝까지 솟는 불기둥) ──
var MU = { r: '#ff6a2a', rd: '#b8200c', y: '#ffb040', yl: '#ffe0a0', k: '#180a06' };
kind('ms_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발밑의 붉은 테 (범위) 와, 터진 자리마다 남아 식는 그을음
  var G = K.G; if (!G || V.calmN) return; var t = p.t, R = 56, k = out(u01(t / 0.25)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.5 ? 1 - u01((fin - 0.5) / 1.6) * 0.85 : 1, j, P = p.pts || [];
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, 24, MU.k, 0.6, 0.5); G.ring(g, x, y, R * k, MU.r, (0.35 + 0.12 * sin(time * 6)) * (fin < 0 ? 1 : cool), { w: 1.4 }); G.ring(g, x, y, R * 0.62 * k, MU.y, 0.2 * (fin < 0 ? 1 : cool), { w: 1 });
  if (fin >= 0) for (j = 0; j < P.length; j++) { G.soft(g, P[j][0], P[j][1] + 4, 20, MU.k, 0.8, 0.55); G.glow(g, P[j][0], P[j][1] + 4, 17, MU.r, 0.5 * cool, 0.5); G.crack(g, P[j][0], P[j][1], 12, j + 3, 0.8, cool > 0.4 ? MU.y : null); if (!V.lite && fin > 0.4) G.puff(g, P[j][0], P[j][1] - 8, u01((fin - 0.4) / 1.6), j + 5, '#3a302c', 0.55, { n: 3, r: 9, s: 8, rise: 24 }); }
} });
kind('ms_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 튕기는 손가락 끝: 흰 섬광과 튀는 불티
  var G = K.G; if (!G) return; var o = follow(V, p), a = 1 - f, px = o[0] + 7 * p.s, py = o[1] - 14;
  G.glow(g, px, py, 10 + 12 * f, MU.y, a * 0.9); G.flare(g, px, py, 10 + 6 * f, '#ffffff', a, 0.4); G.ring(g, px, py, 3 + 14 * out(f), MU.yl, a * a, { w: 1.6, sq: 1 });
  if (!V.lite) G.sparks(g, px, py, f, 3, MU.yl, { n: 8, r: 18, up: 0.6, len: 5 });
} });
kind('ms_zig', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 두 점을 잇는 불씨의 줄: 머리가 먼저 달려가고 지나간 길에 작은 불이 남는다
  var G = K.G; if (!G) return; var a = 1 - f, q = out(u01(f / 0.25)), x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 4, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 4, hx = x0 + (x1 - x0) * q, hy = y0 + (y1 - y0) * q, i;
  G.bolt(g, x0, y0, hx, hy, MU.r, a, 5, { w: 1.8, jit: 5, segs: 6, fork: 0 }); G.bolt(g, x0, y0, hx, hy, MU.yl, a * 0.9, 9, { w: 0.8, jit: 3, segs: 6, fork: 0 });
  G.orb(g, hx, hy, 3.4 * a + 1, MU.y, a);
  if (!V.lite && !V.calmN) for (i = 1; i < 4; i++) if (i / 4 < q) G.fire(g, x0 + (x1 - x0) * i / 4, y0 + (y1 - y0) * i / 4 + 10, 5, 8 * a, time, i + 3, 0.8 * a);
  if (q >= 1) { G.hit(g, x1, y1 - 4, 9, u01((f - 0.25) / 0.75), MU.y, 4); }
} });
kind('ms_pillar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 터지는 자리들 (한 조각이 모두): 흰 심 · 노란 불 · 붉은 불의 덩이와 솟는 불길, 검은 연기. 각성은 불기둥
  var G = K.G; if (!G) return; var P = p.pts, j, px, py, t = f * p.dur, q, k, top = V.cam.y - 14;
  for (j = 0; j < P.length; j++) { q = u01((t - j * 0.04) / 0.7); if (q <= 0) continue; px = P[j][0]; py = P[j][1] + 4; k = q < 0.2 ? q / 0.2 : 1 - G.io(u01((q - 0.2) / 0.8));
    G.glow(g, px, py - 12, 26 * (0.5 + 0.5 * k), MU.rd, 0.8 * k); G.glow(g, px, py - 12, 18 * k, MU.y, 0.9 * k); G.glow(g, px, py - 12, 9 * k, '#ffffff', k);
    if (!V.calmN) G.fire(g, px, py, 14, (p.big ? 40 : 30) * k, time, j + 5, Math.min(1, k * 1.4));
    if (p.big && q < 0.8) { G.pillar(g, px, py, 11 * (1 - q / 0.8), py - top, MU.r, 0.8 * (1 - q / 0.8)); G.pillar(g, px, py, 4 * (1 - q / 0.8), py - top, MU.yl, 0.8 * (1 - q / 0.8)); }
    G.ring(g, px, py, 5 + 24 * out(q), MU.yl, (1 - q) * (1 - q), { w: 3 * (1 - q) + 1 });
    if (!V.lite) { G.sparks(g, px, py - 10, q, j + 9, MU.yl, { n: 7, r: 24, up: 0.9, len: 6 }); if (j % 2 === 0) G.debris(g, px, py, q, j + 2, '#5a3a2c', { n: 5, r: 18, h: 18, s: 2.2 }); } }
} });
both('mustang', function (big) { var Z = last('mustang', big);
  return { motion: big ? '손가락을 두 번 튕겨 불씨 다섯 번' : '손가락을 튕겨 불씨를 튀기기',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1; open(c, '#ff6a2a', Z + 1.6, 'fire'); c.muF = c.fx('ms_floor', { x: c.ux, y: c.uy, dur: Z + 2.6 }); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: s, dur: 0.4 }); K.G.buzz(c, 16); },
    cancel: function (c) { if (c.muF) c.muF.t = c.muF.dur; },
    beat: function (c, i, L) { var pts = [];
      if (!L) { zig(c, 'ms_zig', 0.04); c.fx('ms_snap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: 0.3 }); c.sfx('emberPop').shake(0.14).stop(0.02); K.G.buzz(c, 22); return; }
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8);
      if (pts.length) c.fx('ms_pillar', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, big: big, dur: 0.75 + pts.length * 0.04 });
      if (c.muF) { c.muF.fat = c.muF.t; c.muF.pts = pts; }
      c.sfx('boom').boom('fireRoar').flash(MU.yl, 0.08).wash(MU.r, 0.08, 0.8).shake(big ? 0.45 : 0.34).stop(0.07).light(c.ux, c.uy, 50, MU.y, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});
// 연쇄의 그림: 박자마다 맞은 적을 가까운 차례로 이어 줄을 긋는다 (엔진은 둘레를 한꺼번에 친다)
function zig(c, k, sh) { var P2 = []; onIds(c, 7, function (id, q) { P2.push(q); }); if (!P2.length) return; var cur = [c.ux, c.uy], left = P2.slice(), i = 0;
  while (left.length) { left.sort(function (a, b) { return Math.abs(a[0] - cur[0]) + Math.abs(a[1] - cur[1]) - Math.abs(b[0] - cur[0]) - Math.abs(b[1] - cur[1]); }); var nx = left.shift(); c.fx(k, { x: nx[0], y: nx[1], ax: cur[0], ay: cur[1], bx: nx[0], by: nx[1], n: i, d: i * sh, dur: 0.45 }); cur = nx; i++; } }

// ── 알폰스 (8.9.32 다듬기, 붓은 K.G): 손뼉의 번개, 발밑에 번지는 연성진 (기본은 흰빛, 각성은 붉은빛 두 겹), 맞은 자리마다 솟는 돌기둥, 기둥이 솟는 자리마다 터지는 흙 ──
var AL = { w: '#f4f4ff', b: '#9ad4ff', r: '#e83a3a', rl: '#ffb0a0', s: '#a8a8b0', sd: '#4a4a56', k: '#121218' };
kind('al_circle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = p.t, q = V.calmN ? 1 : G.back(u01(t / 0.3)), a = Math.min(1, t * 9) * u01((p.dur - t) / 0.6), R = 2.6 * 16, col = p.big ? AL.r : AL.w, col2 = p.big ? AL.rl : AL.b, fk = Math.floor(time * 16), i, an, j, age, A;
  g.globalAlpha *= a; y += 4;
  G.soft(g, x, y, R * 1.4 * q, '#0c0c12', 0.78, 0.55); G.soft(g, x, y, R * 0.9 * q, '#0c0c12', 0.5, 0.55); G.glow(g, x, y, R * 1.15 * q, col, 0.25, 0.5);
  G.ring(g, x, y, R * q, col, 0.75, { w: 1.8 }); G.ring(g, x, y, R * (p.big ? 0.75 : 0.6) * q, col, 0.5, { w: 1.2 });
  g.save(); g.translate(x, y); g.scale(1, 0.46); g.rotate(-time * 0.7); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.strokeStyle = col2; g.lineWidth = 1.1; g.globalAlpha = A * 0.75; g.beginPath();
  for (i = 0; i < 12; i++) { an = i / 12 * TAU; g.moveTo(cos(an) * R * 0.9 * q, sin(an) * R * 0.9 * q); g.lineTo(cos(an) * R * q, sin(an) * R * q); }
  for (j = 0; j < (p.big ? 2 : 1); j++) { for (i = 0; i < 3; i++) { an = i / 3 * TAU - PI / 2 + j * PI; g[i ? 'lineTo' : 'moveTo'](cos(an) * R * 0.75 * q, sin(an) * R * 0.75 * q); } g.closePath(); } g.stroke(); g.restore();
  if (!V.lite && !V.calmN) for (i = 0; i < 4; i++) { an = hs(fk, i + 2) * TAU; G.bolt(g, x, y, x + cos(an) * R * (0.6 + 0.4 * hs(fk, i)), y + sin(an) * R * 0.46 * (0.6 + 0.4 * hs(fk, i)), col2, 0.8, fk * 5 + i, { w: 1, jit: 4, segs: 6, fork: 1 }); }
  for (j = 0; j < p.at.length; j++) { age = t - p.at[j]; if (age < 0 || age > 1) continue; for (i = 0; i < 3; i++) { an = u01((age - i * 0.09) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 8 + R * 1.7 * out(an), i ? col : '#ffffff', (1 - an) * (1 - an), { w: (5 - i) * (1 - an) + 1 }); }
    if (!V.lite && !V.calmN) { if (age < 0.55) G.debris(g, x, y, age / 0.55, j + 5, '#7a7a86', { n: 12, r: R * 1.3, h: 22, s: 2.8 }); for (i = 0; i < 8; i++) { an = (i + 0.5 * hs(i, 3)) / 8 * TAU; G.puff(g, x + cos(an) * R * (0.9 + 0.4 * out(u01(age / 0.7))), y + sin(an) * R * 0.5 * (0.9 + 0.4 * out(u01(age / 0.7))), age, i + j * 9, '#c4c4cc', 0.6, { n: 2, r: 9, s: 7.5, rise: 9, flat: 1 }); } } }
  if (p.at.length) G.crack(g, x, y - 4, R * 0.6, 7, 0.85, col);
} });
kind('d5al_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 박자: 손뼉에서 맞은 자리로 기는 번개와, 그 자리에서 솟았다 가라앉는 돌기둥 (어두운 테 · 잿빛 몸 · 밝은 면, 위는 주먹 마디처럼 넷으로 갈라진다). 한 조각이 모두
  var G = K.G, P = p.pts || [], j, i, C = p.big ? AL.r : AL.b, W = p.big ? AL.rl : AL.w, k = f < 0.22 ? (V.calmN || !G ? 1 : G.back(f / 0.22)) : 1 - u01((f - 0.62) / 0.38), h = (p.fin ? 30 : 22) * k, w = p.fin ? 7 : 5.6; if (!G) return;
  if (f < 0.3) { G.glow(g, p.sx, p.sy, 22, W, (1 - f / 0.3) * 0.8); for (j = 0; j < P.length && j < (V.lite ? 2 : 5); j++) { G.bolt(g, p.sx, p.sy, P[j][0], P[j][1] + 2, C, 1 - f / 0.3, j + p.i * 7 + Math.floor(time * 24)); } }
  for (j = 0; j < P.length; j++) { var x0 = P[j][0], y0 = P[j][1] + 5;
    G.soft(g, x0, y0, 15, AL.k, 0.7 * Math.min(1, k * 2), 0.5); G.ring(g, x0, y0, 5 + 18 * out(f), C, (1 - f) * (1 - f), { w: 2.4 });
    if (h > 1) { var tw = w * 0.72, pass, m, n;      // 위로 갈수록 좁아지는 돌기둥. 위쪽은 둥근 마디 넷
      for (pass = 0; pass < 3; pass++) { m = pass === 0 ? 1.5 : 0; g.fillStyle = pass === 0 ? AL.k : pass === 1 ? '#3e3e4a' : '#8c8c9a'; var r = pass === 2 ? 0.45 : 1;
        g.beginPath(); g.moveTo(x0 - w - m, y0 + m * 0.5); g.lineTo(x0 - tw - m, y0 - h); for (n = 0; n < 4; n++) g.arc(x0 - tw + tw * 0.25 + n * tw * 0.5, y0 - h, tw * 0.25 + m, PI, 0); g.lineTo(x0 - tw + (tw * 2) * r + m, y0 - h); g.lineTo(x0 - w + (w * 2) * r + m, y0 + m * 0.5); g.closePath(); g.fill(); }
      g.fillStyle = '#d4d4e0'; g.fillRect(x0 - tw, y0 - h - tw * 0.1, tw * 0.5, h * 0.8); g.strokeStyle = C; g.lineWidth = 1.2; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(x0 - w, y0); g.lineTo(x0 - tw, y0 - h); g.stroke(); g.fillStyle = C; g.fillRect(x0 - w, y0 - 1.6, w * 2, 1.6); g.globalAlpha /= 0.85; }
    if (f < 0.35) G.flare(g, x0, y0 - h, (p.fin ? 12 : 9) * (1 - f / 0.35 * 0.5), W, (1 - f / 0.35) * 0.9, j);
    if (!V.calmN) { if (f < 0.6) G.debris(g, x0, y0, f / 0.6, j + 3 + p.i * 5, AL.sd, { n: V.lite ? 3 : 6, r: 20, h: 20, s: 2.8, dark: AL.k }); if (!V.lite && j < 3) G.puff(g, x0, y0 + 1, f, j + 7, '#c4c4cc', 0.55, { n: 3, r: 12, s: 6, rise: 6, flat: 1 }); } }
} });
kind('al_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 돌주먹 기둥이 솟는 자리: 흙이 터지고 먼지가 인다
  var G = K.G, w = V.vu[p.uid]; if (!G || V.calmN || (w && (w.gone || (w.u && w.u.dead)))) return;
  if (f < 0.25) G.glow(g, x, y - 4, 16, AL.w, (1 - f / 0.25) * 0.7);
  G.ring(g, x, y + 4, 4 + 18 * out(f), AL.b, (1 - f) * (1 - f), { w: 2 }); G.debris(g, x, y + 2, f, (p.sd || 1) + 3, '#8a8a96', { n: 8, r: 20, h: 22, s: 2.6 });
  G.puff(g, x, y + 3, f, (p.sd || 1) + 6, '#c4c4cc', 0.7, { n: 6, r: 15, s: 7, rise: 8, flat: 1 }); if (!V.lite) G.sparks(g, x, y - 4, f, (p.sd || 1) + 9, AL.w, { n: 6, r: 18, up: 0.9, len: 5 });
} });
kind('al_crumble', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기둥이 무너질 때: 돌 조각과 먼지
  var G = K.G; if (!G) return; G.debris(g, x, y - 4, f, 4, '#8a8a96', { n: 9, r: 22, h: 16, s: 2.8 }); G.puff(g, x, y, f, 7, '#c4c4cc', 0.7, { n: 6, r: 16, s: 8, rise: 8 }); G.ring(g, x, y + 4, 4 + 16 * out(f), AL.s, (1 - f) * (1 - f), { w: 2 });
} });
both('alphonse', function (big) { var Z = last('alphonse', big);
  return { motion: big ? '붉은 연성진에 돌기둥 다섯' : '하얀 원에서 돌주먹 기둥 셋',
    cast: function (c) { open(c, '#a8a8b0', Z + 1.6, 'quakeHit'); c.alC = c.fx('al_circle', { x: c.ux, y: c.uy, big: big, at: [], dur: Z + 2.2 }); c.light(c.ux, c.uy, 30, big ? AL.r : AL.b, 0.6, 0.4); K.G.buzz(c, [16, 40, 16]); },
    cancel: function (c) { if (c.alC) c.alC.t = c.alC.dur; },
    beat: function (c, i, L) { if (c.alC) c.alC.at.push(c.alC.t);
      var pts = []; c.hits(function (tx, ty) { if (pts.length < (c.lite ? 3 : 6)) pts.push([tx * 16 + 8, ty * 16 + 4]); }, 8); if (pts.length) c.fx('d5al_fist', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, sx: c.ux * 16 + 8, sy: c.uy * 16 - 6, i: i, fin: L, big: big, dur: L ? 0.9 : 0.6 });
      c.sfx('slam').boom('quakeHit').shake(L ? (big ? 0.45 : 0.34) : 0.24).stop(L ? 0.07 : 0.04).light(c.ux, c.uy, 44, big ? AL.rl : AL.w, 0.8, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) { c.flash('#ffffff', 0.07).wash(big ? AL.r : AL.b, 0.06, 0.6); [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#c8c8d0', '#5a5a60'], 5, { spd: 50, up: 40, life: 0.4 }); }, 8); } };
});

// ── 에드워드 (8.9.32 다듬기, 붓은 K.G): 두 손을 모으면 발밑에 푸른 연성진이 돌고, 박자마다 돌창이 한 겹씩 솟는다. 마지막에 한가운데가 터지며 돌 거인이 일어선다 ──
var ED = { b: '#6ac8ff', bl: '#d8f4ff', y: '#e8c84a', s1: '#5a544c', s2: '#9a948a', s3: '#d8d2c6', k: '#1c1a16' };
kind('ed_circle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 연성진: 고리 둘과 눈금, 땅을 기는 푸른 번개 (글자 없음)
  var G = K.G; if (!G) return; var t = p.t, R = 44, k = V.calmN ? 1 : G.back(u01(t / 0.25)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.3 ? 1 - u01((fin - 0.3) / 1.4) : 1, fk = Math.floor(time * 16), i, an, A;
  g.globalAlpha *= Math.min(1, t * 10) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, R * 1.4 * k, '#0c0e12', 0.78, 0.55); G.soft(g, x, y, R * 0.9 * k, '#0c0e12', 0.5, 0.55);
  G.glow(g, x, y, R * 1.15 * k, ED.b, 0.28 * cool, 0.5);
  G.ring(g, x, y, R * k, ED.b, 0.7 * cool, { w: 1.8 }); G.ring(g, x, y, R * 0.62 * k, ED.b, 0.5 * cool, { w: 1.2 });
  g.save(); g.translate(x, y); g.scale(1, 0.46); g.rotate(time * 0.8); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.strokeStyle = ED.bl; g.lineWidth = 1.1; g.globalAlpha = A * 0.7 * cool; g.beginPath();
  for (i = 0; i < 16; i++) { an = i / 16 * TAU; g.moveTo(cos(an) * R * 0.88 * k, sin(an) * R * 0.88 * k); g.lineTo(cos(an) * R * k, sin(an) * R * k); }
  for (i = 0; i < 3; i++) { an = i / 3 * TAU; g[i ? 'lineTo' : 'moveTo'](cos(an) * R * 0.62 * k, sin(an) * R * 0.62 * k); } g.closePath(); g.stroke(); g.restore();
  if (!V.lite && !V.calmN && cool > 0.3) for (i = 0; i < 4; i++) { an = hs(fk, i + 2) * TAU; G.bolt(g, x, y, x + cos(an) * R * (0.6 + 0.4 * hs(fk, i)), y + sin(an) * R * 0.46 * (0.6 + 0.4 * hs(fk, i)), ED.b, 0.8 * cool, fk * 5 + i, { w: 1, jit: 4, segs: 6, fork: 1 }); }
  if (fin >= 0) { G.crack(g, x, y - 4, R * 0.55 * out(u01(fin / 0.2)), 9, 0.9, ED.b); for (i = 0; i < 3; i++) { an = u01((fin - i * 0.09) / 0.6); if (an > 0 && an < 1) G.ring(g, x, y, 8 + R * 1.7 * out(an), i ? ED.b : '#ffffff', (1 - an) * (1 - an), { w: (5 - i) * (1 - an) + 1 }); } }
} });
kind('ed_spikes', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자마다 한 겹씩 솟는 돌창: 어두운 면 · 밝은 면 · 모서리 빛. 솟는 밑동에서 먼지가 인다
  var G = K.G, t = p.t, n = 12, ring, i, an, bx, by, age, up, h, w, sink = p.fat != null ? u01((t - p.fat - 0.9) / 0.6) : 0;
  for (ring = 0; ring < p.at.length && ring < p.n; ring++) {
    age = t - p.at[ring]; up = (V.calmN ? 1 : (G ? G.back(u01(age / 0.14)) : out(u01(age / 0.14)))) * (1 - sink); var R = (1.15 + ring * 0.85) * 16;
    for (i = 0; i < n; i++) { an = (i + ring * 0.5) / n * TAU; if (sin(an) < -0.2) continue; bx = x + cos(an) * R; by = y + 4 + sin(an) * R * 0.46; h = (17 + ring * 5 + 5 * hs(i, ring)) * up; w = 4 + ring; if (h < 1) continue;
      g.fillStyle = ED.k; g.beginPath(); g.moveTo(bx - w - 1, by + 1); g.lineTo(bx + cos(an) * 3, by - h - 1.5); g.lineTo(bx + w + 1, by + 1); g.fill();
      g.fillStyle = ED.s1; g.beginPath(); g.moveTo(bx - w, by); g.lineTo(bx + cos(an) * 3, by - h); g.lineTo(bx + 0.5, by); g.fill();
      g.fillStyle = ED.s2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + cos(an) * 3, by - h); g.lineTo(bx + w, by); g.fill();
      g.fillStyle = ED.s3; g.beginPath(); g.moveTo(bx + w * 0.45, by - h * 0.12); g.lineTo(bx + cos(an) * 3, by - h); g.lineTo(bx + w * 0.8, by - h * 0.12); g.fill();
      if (G && !V.lite && age < 0.5 && i % 2 === 0) G.puff(g, bx, by + 1, age / 0.5, i + ring * 13, '#b8ae9c', 0.6, { n: 2, r: 7, s: 5, rise: 5, flat: 1 });
    }
    if (G && age < 0.3) { G.ring(g, x, y + 4, R * (0.8 + 0.3 * out(age / 0.3)), ED.b, (1 - age / 0.3) * 0.9, { w: 2 }); if (!V.lite) G.sparks(g, x, y, age / 0.3, ring + 3, ED.bl, { n: 10, r: R, up: 0.4, len: 5 }); }
    for (i = 0; i < n; i++) { an = (i + ring * 0.5) / n * TAU; if (sin(an) >= -0.2) continue; bx = x + cos(an) * R; by = y + 4 + sin(an) * R * 0.46; h = (14 + ring * 4) * up; w = 3.4 + ring; if (h < 1) continue;      // 뒤쪽 창은 작고 어둡게
      g.fillStyle = ED.k; g.beginPath(); g.moveTo(bx - w - 1, by + 1); g.lineTo(bx, by - h - 1.5); g.lineTo(bx + w + 1, by + 1); g.fill(); g.fillStyle = ED.s1; g.beginPath(); g.moveTo(bx - w, by); g.lineTo(bx, by - h); g.lineTo(bx + w, by); g.fill(); g.fillStyle = ED.s2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - h); g.lineTo(bx + w, by); g.fill(); }
  }
} });
kind('ed_clap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞댄 두 손에서 튀는 푸른 번개
  var G = K.G; if (!G) return; var o = follow(V, p), a = 1 - f, fk = Math.floor(f * 14), i, an;
  G.glow(g, o[0], o[1] - 10, 14 + 10 * f, ED.b, a * 0.8); G.flare(g, o[0], o[1] - 10, 12, '#ffffff', a, 0.4);
  for (i = 0; i < 5; i++) { an = hs(fk, i + 3) * TAU; G.bolt(g, o[0], o[1] - 10, o[0] + cos(an) * (14 + 14 * f), o[1] - 10 + sin(an) * (12 + 10 * f), ED.b, a, fk * 7 + i, { w: 1.2, jit: 4, segs: 5, fork: 1 }); }
  G.ring(g, o[0], o[1] + 6, 6 + 34 * out(f), ED.bl, a * a, { w: 2 });
} });
kind('ed_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 한가운데가 터져 오르며 (돌 거인이 그 속에서 일어선다) 푸른 번개가 화면 위로 뻗는다
  var G = K.G; if (!G) return; var t = f * p.dur, top = V.cam.y - 12, px = p.px, py = p.py + 6, fk = Math.floor(t * 26), a = u01((p.dur - t) / 0.25), k = u01(t / 0.5);
  g.globalAlpha *= a;
  if (t < 0.45) { G.pillar(g, px, py, 15 * (1 - t / 0.45), py - top, ED.b, 0.8 * (1 - t / 0.45)); G.bolt(g, px, py - 8, px + (hs(fk, 2) - 0.5) * 30, top, ED.b, 1 - t / 0.45, fk, { w: 2.6, jit: 10, segs: 9, fork: 3 }); G.bolt(g, px, py - 8, px + (hs(fk, 4) - 0.5) * 30, top, '#ffffff', (1 - t / 0.45) * 0.9, fk + 3, { w: 1.1, jit: 7, segs: 9, fork: 0 }); }
  if (t < 0.2) G.glow(g, px, py - 10, 44, '#ffffff', (1 - t / 0.2) * 0.8);
  G.debris(g, px, py, k, 7, ED.s2, { n: V.lite ? 7 : 14, r: 46, h: 34, s: 3.4, dark: ED.k });
  G.puff(g, px, py, u01(t / 1.1), 5, '#b8ae9c', 0.7, { n: V.lite ? 5 : 9, r: 30, s: 11, rise: 14 });
  if (!V.lite) G.sparks(g, px, py - 8, k, 11, ED.bl, { n: 14, r: 44, up: 0.9, len: 7 });
} });
both('edward', function (big) { var Z = last('edward', big);
  return { motion: big ? '돌창 세 겹과 더 큰 돌 거인' : '돌창 두 겹 속에서 돌 거인 일으키기',
    cast: function (c) { open(c, '#e8c84a', Z + 1.5, 'quakeHit'); c.edC = c.fx('ed_circle', { x: c.ux, y: c.uy, dur: Z + 2.4 }); c.edS = c.fx('ed_spikes', { x: c.ux, y: c.uy, n: big ? 3 : 2, at: [], dur: Z + 1.6 });
      c.fx('ed_clap', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, dur: 0.5 }); c.light(c.ux, c.uy, 30, ED.b, 0.6, 0.3); K.G.buzz(c, [16, 40, 16]);
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '누가 콩알이래!', s: c.u.face < 0 ? -1 : 1, dur: 1 }); },
    cancel: function (c) { if (c.edC) c.edC.t = c.edC.dur; if (c.edS) c.edS.t = c.edS.dur; },
    beat: function (c, i, L) { if (c.edS && !L) c.edS.at.push(c.edS.t);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, ['#9a948a', '#e8c84a'], 4, { spd: 50, up: 40, life: 0.4 }); }, 8);
      if (!L) { c.sfx('quakeHit').boom('quakeHit').shake(0.2).stop(0.03).light(c.ux, c.uy, 40, ED.b, 0.6, 0.25); K.G.buzz(c, 28); return; }
      if (c.edC) c.edC.fat = c.edC.t; if (c.edS) c.edS.fat = c.edS.t;
      var pet = null, id, w; for (id in c.V.vu) { w = c.V.vu[id]; if (w && w.u && w.u.pet === 'ed_golem' && w.u.owner === c.u.id && !w.u.dead) pet = w; }
      c.fx('ed_burst', { x: c.ux, y: c.uy, px: pet ? pet.x * 16 + 8 : c.ux * 16 + 8, py: pet ? pet.y * 16 + 4 : c.uy * 16 + 4, dur: 1.2 });
      c.sfx('slam').boom('slam').boom('thunder').flash('#ffffff', 0.08).wash(ED.b, 0.06, 0.6).shake(big ? 0.45 : 0.34).stop(0.07).light(c.ux, c.uy, 44, ED.bl, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.25, 0.5].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 리자 (8.9.32 다듬기, 붓은 K.G): 좁아지는 화면 끝, 대상 위에서 조여 드는 붉은 겨눔과 가는 조준선, 총구의 불꽃과 한 줄기 총알 빛, 꿰뚫고 나간 자리의 섬광과 피어오르는 연기 ──
var RZ = { r: '#ff4a3a', rl: '#ffb0a0', y: '#fff4c0', k: '#14080a' };
kind('rz_scope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, o = follow(V, p), q = V.calmN ? 1 : out(u01(f / 0.8)), R = 40 - 28 * q, a = fade(f, 0.1, 0.15), i, t;
  if (G && p.hx != null) G.beam(g, p.hx, p.hy, o[0], o[1] - 8, 0.5, RZ.r, 0.45 * a, time);      // 가는 조준선
  g.translate(o[0], o[1] - 8); g.globalAlpha *= a;
  if (G) G.glow(g, 0, 0, R * 1.2, RZ.r, 0.25);
  g.strokeStyle = RZ.k; g.lineWidth = 3.2; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); g.strokeStyle = RZ.r; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, R, 0, TAU); g.stroke(); g.strokeStyle = RZ.rl; g.lineWidth = 0.6; g.beginPath(); g.arc(0, 0, R - 1, 3.6, 5.4); g.stroke();
  g.save(); g.rotate(V.calmN ? 0 : (1 - q) * 2.4); for (i = 0; i < 4; i++) { t = i * PI / 2; g.strokeStyle = RZ.k; g.lineWidth = 3; g.beginPath(); g.moveTo(cos(t) * (R - 7), sin(t) * (R - 7)); g.lineTo(cos(t) * (R + 9), sin(t) * (R + 9)); g.stroke(); g.strokeStyle = RZ.r; g.lineWidth = 1.4; g.beginPath(); g.moveTo(cos(t) * (R - 6), sin(t) * (R - 6)); g.lineTo(cos(t) * (R + 8), sin(t) * (R + 8)); g.stroke(); } g.restore();
  if (G) { G.orb(g, 0, 0, 1.6, RZ.r, 1); if (q > 0.85) G.flare(g, 0, 0, 10, '#ffffff', (q - 0.85) / 0.15, 0.8); }
} });
kind('rz_vign', { L: 2, draw: function (g, p, f, time, V, x, y) { var W = g.canvas.width, H = g.canvas.height, a = fade(f, 0.2, 0.2) * 0.5, k = out(u01(f / 0.6)); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = '#000000';
  var bw = W * 0.12 * k, bh = H * 0.1 * k; g.fillRect(0, 0, W, bh); g.fillRect(0, H - bh, W, bh); g.fillRect(0, 0, bw, H); g.fillRect(W - bw, 0, bw, H); g.restore(); } });
kind('rz_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, dx = p.ex - p.sx, dy = p.ey - p.sy, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, k = out(u01(t / 0.05)), a = 1 - u01((t - 0.08) / 0.25), s = u01((t - 0.05) / 0.6), i;
  if (a > 0) { G.beam(g, p.sx, p.sy, p.sx + dx * k, p.sy + dy * k, 1.8, RZ.y, a, time); G.streak(g, p.ex, p.ey, p.ex + ux * 46 * k, p.ey + uy * 46 * k, 2.6, RZ.y, a * 0.8); }      // 꿰뚫고 나간 줄기
  if (t < 0.2) { G.flare(g, p.sx + ux * 8, p.sy + uy * 8, 16, '#ffffff', 1 - t / 0.2, Math.atan2(uy, ux)); G.glow(g, p.sx + ux * 8, p.sy + uy * 8, 18, '#ffb040', (1 - t / 0.2) * 0.9); }      // 총구의 불꽃
  G.puff(g, p.sx + ux * 10, p.sy + uy * 10 - 2, u01(t / p.dur), 3, '#c8c4bc', 0.6, { n: 4, r: 9, s: 6, rise: 22 });      // 피어오르는 연기
  if (k >= 1) { G.hit(g, p.ex, p.ey, p.big ? 22 : 18, s, RZ.y, 5); G.ring(g, p.ex, p.ey + 12, 6 + (p.big ? 50 : 38) * out(s), RZ.y, (1 - s) * (1 - s), { w: 3.4 * (1 - s) + 1 });
    for (i = 0; i < 3; i++) { var q2 = u01((s - i * 0.1) / 0.7); if (q2 > 0 && q2 < 1) { g.save(); g.translate(p.ex + ux * (10 + 30 * i * out(q2)), p.ey + uy * (10 + 30 * i * out(q2))); g.rotate(Math.atan2(uy, ux)); g.scale(0.34, 1); G.ring(g, 0, 0, (8 + 4 * i) * (0.5 + out(q2)), '#ffffff', (1 - q2) * (1 - q2), { w: 2, sq: 1 }); g.restore(); } }
    if (t < 0.2) G.glow(g, p.ex, p.ey, 34, '#ffffff', (1 - (t - 0.05) / 0.15) * 0.8);
    if (!V.lite) { G.sparks(g, p.ex, p.ey, s, 7, RZ.y, { n: 12, r: 34, up: 0.5, len: 7 }); G.puff(g, p.ex, p.ey + 12, s, 9, '#cdbb9c', 0.55, { n: 5, r: 16, s: 7, rise: 6, flat: 1 }); } }
} });
kind('rz_hawk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 대상 위를 크게 도는 매 (어두운 깃 · 갈색 · 밝은 날개 끝) 와 땅에 비친 그림자
  var G = K.G, a = fade(f, 0.15, 0.25), an = f * TAU * 1.2, bx = x + cos(an) * 26, by = y - 34 + sin(an) * 8, fl = V && V.calmN ? 0 : sin(time * 12) * 0.25, s, pass;
  if (G) G.shadow(g, bx, y + 2, 10, 0.35 * a);
  g.translate(bx, by); g.rotate(an + PI / 2); g.globalAlpha *= a;
  for (pass = 0; pass < 3; pass++) { g.fillStyle = pass === 0 ? '#14100c' : pass === 1 ? '#5a4028' : '#c8a878'; var m = pass === 0 ? 1.2 : 0, k = pass === 2 ? 0.55 : 1;
    for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(fl); g.beginPath(); g.moveTo(0, -m); g.quadraticCurveTo(8 * k, -6 * k - m, 16 * k + m, -2 * k); g.lineTo(9 * k, 1 + m); g.lineTo(13 * k + m, 3 * k + m); g.lineTo(2, 3 * k + m); g.fill(); g.restore(); }
    if (pass < 2) { g.beginPath(); g.ellipse(0, 1, 2.6 + m, 6 + m, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-3 - m, 6); g.lineTo(0, 10 + m); g.lineTo(3 + m, 6); g.fill(); } }
} });
both('riza', function (big) { var Bt = S('riza', big).beats;
  return { motion: big ? '숨을 고르고 두 번 좁혀 쏘기' : '십자 겨눔으로 엄호 사격',
    cast: function (c) { open(c, '#d8c88a', Bt[0] + 1.2, 'magic'); c.fx('rz_vign', { x: c.ux, y: c.uy, dur: Bt[0] + 0.4 }); K.G.buzz(c, big ? [10, 80, 10, 80, 10] : 12); },
    beat: function (c) { onIds(c, 1, function (id, q) { c.fx('rz_shot', { x: q[0], y: q[1], sx: c.ux * 16 + 8, sy: c.uy * 16 - 8, ex: q[0] * 16 + 8, ey: q[1] * 16 - 8, big: big, dur: 1.3 }); c.light(q[0], q[1], 44, RZ.y, 0.8, 0.3); });
      c.sfx('arrow').boom('slam').flash('#ffffff', 0.08).shake(big ? 0.42 : 0.32).stop(big ? 0.09 : 0.07); K.G.buzz(c, [80, 40, 150]); } };
});
// 겨눔은 맞는 순간보다 먼저 보여야 한다: 시전 사건의 대상에 바로 건다
(function () { var F = [DS.SKFX && DS.SKFX.w_riza, DS.SKFX && DS.SKFX.w_riza_x]; F.forEach(function (F1, k) { if (!F1) return; var c0 = F1.cast; F1.cast = function (c) { c0(c); var T0 = c.e && c.e.tiles && c.e.tiles[0]; if (k && T0) c.fx('rz_hawk', { x: T0[0], y: T0[1], dur: 1.3 }); var T = c.e && c.e.tiles && c.e.tiles[0]; if (T) c.fx('rz_scope', { x: T[0], y: T[1], lx: T[0], ly: T[1], hx: c.ux * 16 + 8, hy: c.uy * 16 - 8, dur: (k ? 0.6 : 0.35) + 0.15 }); }; }); })();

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
// 8.9.32 다듬기 (붓은 K.G): 모으는 동안 발밑에 잔물결과 꽃잎이 돌고, 손가락을 접는 순간 금빛 물결이 화면 가득 퍼지며 빛기둥이 선다. 금빛 금이 천천히 식는다
kind('po_calm', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = p.t, i, q, fin = p.fat != null ? t - p.fat : -1, a = Math.min(1, t * 8) * u01((p.dur - t) / 0.6), hx = x, hy = y + 4, cool, tx, ty;
  g.globalAlpha *= a;
  if (fin < 0) {
    G.soft(g, hx, hy, 26, '#14100a', 0.55, 0.5); G.glow(g, hx, hy, 24, '#ffd84a', 0.3, 0.5);
    for (i = 0; i < 3; i++) { q = 1 - ((t * (p.big ? 0.9 : 1.6) + i / 3) % 1); G.ring(g, hx, hy, 5 + 30 * q, '#ffe9a0', (1 - q) * 0.7, { w: 1.3 }); }      // 조여 드는 잔물결
    if (!V.lite) G.drift(g, hx, hy + 8, 60, 44, time * 1.4, 7, ['#ffc0d0', '#fff0f4', '#ffe9a0'], p.big ? 10 : 6, 0.9, { s: 2.2, fall: 0.5, sway: 8 });
    return;
  }
  tx = p.tx; ty = p.ty + 4; cool = 1 - u01((fin - 0.4) / 1.6) * 0.85;
  G.soft(g, tx, ty, 38, '#14100a', 0.8, 0.55); G.soft(g, tx, ty, 24, '#14100a', 0.55, 0.55);
  G.glow(g, tx, ty, 34, '#ffb020', 0.5 * cool, 0.5); G.crack(g, tx, ty - 4, 18 + 14 * out(u01(fin / 0.2)), 5, 0.9, '#ffd84a');
  if (!V.lite) { G.embers(g, tx, ty + 8, 70, 60, time * 1.2, 3, '#ffe9a0', 12, cool); G.drift(g, tx, ty + 10, 100, 70, time, 9, ['#ffc0d0', '#fff0f4'], 9, cool, { s: 2.2, fall: 0.3, sway: 8 }); }
} });
kind('po_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, top = V.cam.y - 14, R = p.big ? 150 : 110, i, q; y += 4;
  if (t < 0.5) { G.pillar(g, x, y, (p.big ? 20 : 14) * (1 - t / 0.5), y - top, '#ffd84a', 0.85 * (1 - t / 0.5)); G.pillar(g, x, y, 6 * (1 - t / 0.5), y - top, '#ffffff', 0.9 * (1 - t / 0.5)); }
  if (t < 0.16) G.glow(g, x, y - 8, 48, '#ffffff', (1 - t / 0.16) * 0.8);
  for (i = 0; i < (p.big ? 4 : 3); i++) { q = u01((t - i * 0.1) / 0.8); if (q > 0 && q < 1) G.ring(g, x, y, 10 + R * out(q), i % 2 ? '#fff4c0' : '#ffd84a', (1 - q) * (1 - q), { w: (7 - i) * (1 - q) + 1 }); }
  if (!V.lite) { G.sparks(g, x, y - 8, u01(t / 0.7), 5, '#fff4c0', { n: 14, r: 50, up: 0.8, len: 7 }); if (t < 0.6) G.debris(g, x, y, t / 0.6, 7, '#7a6a4a', { n: 9, r: 40, h: 22, s: 2.6 }); G.puff(g, x, y + 2, u01(t / p.dur), 9, '#d8c8a0', 0.6, { n: 7, r: 30, s: 9, rise: 8, flat: 1 }); }
} });
both('po', function (big) { var Bt = S('po', big).beats;
  return { motion: big ? '마음을 모아 금빛 고리 크게' : '새끼손가락을 접어 금빛 고리',
    cast: function (c) {
      open(c, '#ffd84a', Bt[0] + 1.6, 'qi');
      c.poCalm = c.fx('po_calm', { x: c.ux, y: c.uy, big: big, dur: Bt[0] + 2.4 }); K.G.buzz(c, big ? [12, 80, 12, 80, 12] : 14);
      var aim = { lx: c.cx, ly: c.cy };
      c.who(false, function (x, y, i, u) { aim.tid = u.id; }, 1);
      c.po = c.fx('po_hands', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, aim: aim, big: big, wait: Bt[0], dur: Bt[0] + 0.3 });
    },
    cancel: function (c) { poClose(c); if (c.poCalm) c.poCalm.t = c.poCalm.dur; },
    beat: function (c) {
      poClose(c);
      onIds(c, 1, function (id, q) {
        if (c.poCalm) { c.poCalm.fat = c.poCalm.t; c.poCalm.tx = q[0] * 16 + 8; c.poCalm.ty = q[1] * 16 + 4; }
        c.fx('po_wave', { x: q[0], y: q[1], big: big, dur: 1.2 }); c.light(q[0], q[1], 44, '#fff4c0', 0.8, 0.5);
        c.fx('po_ring', { x: q[0], y: q[1], big: big, dur: big ? 1.12 : 0.8 });
        c.fx('po_snap', { x: q[0], y: q[1], big: big, dur: 0.28 });
      });
      c.sfx('boom').boom('slam').shake(big ? 0.45 : 0.34).stop(big ? 0.09 : 0.07).flash('#fff4c0', big ? 0.1 : 0.08).wash('#ffd84a', 0.07, 0.7); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); });
    } };
});

// ── 타이렁 (8.9.32 다듬기, 붓은 K.G): 적에서 적으로 튀는 잿빛 잔상의 줄기와 할퀸 자국, 급소마다 찍히는 푸른 점. 마지막에는 찍힌 급소가 한꺼번에 터진다 ──
var TL = { g: '#8a8e98', gd: '#2a2c34', l: '#f0f2f8', b: '#7ad8ff', y: '#ffd84a' };
kind('tl_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = p.t, R = 56, k = out(u01(t / 0.25)), fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.4 ? 1 - u01((fin - 0.4) / 1.5) : 1, i, q, j, P = p.pts || [];
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6); y += 4;
  G.soft(g, x, y, 26, '#0c0c12', 0.6, 0.5); G.ring(g, x, y, R * k, TL.g, 0.4 * cool, { w: 1.4 });
  if (fin >= 0) { for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 8 + R * 1.5 * out(q), i ? (p.big ? TL.y : TL.b) : TL.l, (1 - q) * (1 - q), { w: (5 - i) * (1 - q) + 1 }); }
    for (j = 0; j < P.length; j++) { G.soft(g, P[j][0], P[j][1] + 4, 17, '#0c0c12', 0.75, 0.55); G.glow(g, P[j][0], P[j][1] + 4, 15, p.big ? TL.y : TL.b, 0.5 * cool, 0.5); G.crack(g, P[j][0], P[j][1], 11, j + 3, 0.8, cool > 0.4 ? (p.big ? TL.y : TL.b) : null); } }
} });
kind('tl_dash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = 1 - f, x0 = p.ax * 16 + 8, y0 = p.ay * 16 - 6, x1 = p.bx * 16 + 8, y1 = p.by * 16 - 6, q = out(u01(f / 0.3)), ex = x0 + (x1 - x0) * q, ey = y0 + (y1 - y0) * q, an = Math.atan2(y1 - y0, x1 - x0), i, s;
  G.streak(g, x0, y0, ex, ey, 3.6, '#2a6a9a', a * 0.7); G.streak(g, x0 + (ex - x0) * 0.2, y0 + (ey - y0) * 0.2, ex, ey, 1.8, TL.b, a * 0.8); G.streak(g, x0 + (ex - x0) * 0.5, y0 + (ey - y0) * 0.5, ex, ey, 0.7, TL.l, a * 0.9);      // 튀는 잔상: 몸 대신 세 겹의 빛줄기 (어두운 테 · 푸른 몸 · 흰 심)
  if (q < 1) { G.flare(g, ex, ey, 6, TL.l, 0.7 * a, an); }
  else { s = u01((f - 0.3) / 0.7);      // 닿은 자리: 굵은 발톱 자국 셋이 0.3초 남고 급소에 푸른 점이 찍힌다
    if ((p.n || 0) < 3) { var al = 1 - u01((s - 0.45) / 0.55), k2 = out(u01(s / 0.25)), ca = an + 0.9; g.save(); g.translate(x1, y1); g.rotate(ca); g.globalAlpha *= al; g.lineJoin = 'round';      // 초승달 꼴의 발톱 자국 셋 (앞의 세 번만: 여럿이 겹치면 어수선하다)
      for (i = -1; i <= 1; i++) { var L2 = (15 - Math.abs(i) * 3) * k2, oy = i * 6; g.beginPath(); g.moveTo(-L2, oy + 2); g.quadraticCurveTo(0, oy - 5.4, L2, oy + 2); g.quadraticCurveTo(0, oy - 1.4, -L2, oy + 2); g.closePath(); g.strokeStyle = TL.gd; g.lineWidth = 1.8; g.stroke(); g.fillStyle = i ? TL.l : TL.b; g.fill(); }
      g.restore(); }
    G.orb(g, x1, y1, 2.4 * (1 - s * 0.5), TL.b, 0.8 * (1 - s * 0.6)); G.ring(g, x1, y1 + 10, 4 + 16 * out(s), TL.b, (1 - s) * (1 - s), { w: 1.8 }); }
} });
kind('tl_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기 (한 조각이 모두): 찍힌 급소가 한꺼번에 터지며 가는 빛기둥이 선다. 각성은 금빛 띠가 둘레를 한 바퀴 돈다
  var G = K.G; if (!G) return; var P = p.pts, j, t = f * p.dur, q, top = V.cam.y - 14, col = p.big ? TL.y : TL.b;
  if (p.big) { G.slash(g, p.hx, p.hy - 4, 3.1, 56, u01(t / 0.5), '#8a6a10', { arc: 6.3, w: 0.3, sq: 0.46, stay: 0.4, tail: 0.5 }); G.slash(g, p.hx, p.hy - 4, 3.1, 56, u01(t / 0.5), TL.y, { arc: 6.3, w: 0.18, sq: 0.46, stay: 0.4, tail: 0.5 }); }
  for (j = 0; j < P.length; j++) { q = u01((t - j * 0.03) / 0.6); if (q <= 0) continue;
    if (q < 0.7) { G.pillar(g, P[j][0], P[j][1] + 4, 15 * (1 - q / 0.7), P[j][1] - top, TL.gd, 0.6 * (1 - q / 0.7)); G.pillar(g, P[j][0], P[j][1] + 4, 10 * (1 - q / 0.7), P[j][1] - top, col, 0.85 * (1 - q / 0.7)); G.pillar(g, P[j][0], P[j][1] + 4, 3.4 * (1 - q / 0.7), P[j][1] - top, TL.l, 0.9 * (1 - q / 0.7)); }
    if (q < 0.5) G.flare(g, P[j][0], P[j][1] - 8, 11, col, (1 - q / 0.5) * 0.9, 0.4); G.orb(g, P[j][0], P[j][1] - 8, 3 * (1 - q), col, 1 - q); G.ring(g, P[j][0], P[j][1] + 4, 4 + 26 * out(q), col, (1 - q) * (1 - q), { w: 3 });      // 섬광은 작게
    if (!V.lite && j < 4) G.sparks(g, P[j][0], P[j][1] - 8, q, j + 7, TL.l, { n: 5, r: 18, up: 0.8, len: 5 }); }
} });
both('tailung', function (big) { var Z = last('tailung', big);
  return { motion: big ? '잔상이 두 바퀴 튀며 찌르기' : '표범 잔상이 적에서 적으로 튀기',
    cast: function (c) { open(c, '#8a8e98', Z + 1.5, 'qi'); c.tlF = c.fx('tl_floor', { x: c.ux, y: c.uy, big: big, dur: Z + 2.4 }); K.G.buzz(c, 14); },
    cancel: function (c) { if (c.tlF) c.tlF.t = c.tlF.dur; },
    beat: function (c, i, L) { var pts = [];
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 4]); c.burst(tx, ty - 0.3, ['#f0f2f8', '#8a8e98'], 4, { spd: 60, up: 20, life: 0.4 }); }, 8);
      if (!L) { zig(c, 'tl_dash', 0.05); c.sfx('punch').shake(0.14).stop(0.02); K.G.buzz(c, 20); return; }
      if (pts.length) c.fx('tl_seal', { x: (pts[0][0] - 8) / 16, y: (pts[0][1] - 4) / 16, pts: pts, hx: c.ux * 16 + 8, hy: c.uy * 16 + 8, big: big, dur: 0.8 });
      if (c.tlF) { c.tlF.fat = c.tlF.t; c.tlF.pts = pts; }
      c.sfx('slam').boom('slam').flash(TL.l, 0.08).wash(big ? TL.y : TL.b, 0.06, 0.6).shake(big ? 0.45 : 0.32).stop(0.07).light(c.ux, c.uy, 50, TL.l, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]); } };
});

// ── 타이그리스: 주먹 마디 넷에 남는 자국. 내리찍을 때는 땅으로, 비틀 때는 밀려간 길로 힘이 빠진다 ──
var tgInk = '#371526', tgRed = '#d9341d', tgOrange = '#ff8423', tgGold = '#ffce42', tgWhite = '#fffbdc';
// 8.9.33 다시 그림 (붓의 결, K.G): 작은 네모로 찍던 힘 모으기 · 주먹 자국 · 땅 쪼개기를 부드러운 꼴로. 조각 이름과 칸, 박자는 그대로.
function tgClaw(g, n, L, gap, c0, c1, c2) {      // 초승달 꼴의 발톱 자국 (보통 붓: 겹쳐도 하얗게 뭉치지 않는다). 어두운 테 · 주황 · 밝은 심
  var i, len, oy; g.lineJoin = 'round';
  for (i = 0; i < n; i++) { oy = (i - (n - 1) / 2) * gap; len = L * (1 - Math.abs(i - (n - 1) / 2) * 0.16);
    g.beginPath(); g.moveTo(-len, oy + 2.4); g.quadraticCurveTo(0, oy - 7, len, oy + 2.4); g.quadraticCurveTo(0, oy - 1.6, -len, oy + 2.4); g.closePath(); g.strokeStyle = c0; g.lineWidth = 2.2; g.stroke(); g.fillStyle = c1; g.fill();
    g.beginPath(); g.moveTo(-len * 0.7, oy + 0.6); g.quadraticCurveTo(0, oy - 5, len * 0.7, oy + 0.6); g.quadraticCurveTo(0, oy - 3, -len * 0.7, oy + 0.6); g.fillStyle = c2; g.fill(); } }
kind('tg_wind', { L:1, ink:true, draw:function (g,p,f,time,V) {      // 힘 모으기: 주황빛 기운이 주먹 쪽으로 빨려 들고 (각성은 두 줄이 꼬이며 감긴다) 발밑에 고리가 조여 든다
  var G=K.G, o=follow(V,p), q=V.calmN?0.6:u01(p.t/p.span), low=DS.ultMotion.compact(V), i, an; if (!G) return;
  g.globalAlpha*=V.calmN?0.55:0.4+0.6*out(q);
  G.ring(g,o[0],o[1]+5,26*(1-q)+6,tgOrange,0.7*q,{ w:1.6 }); G.glow(g,o[0]+cos(p.an)*8,o[1]-8+sin(p.an)*5,10+10*q,tgOrange,0.5+0.3*q);
  if (!low) G.lines(g,o[0]+cos(p.an)*8,o[1]-8+sin(p.an)*5,8+22*(1-q),16+34*(1-q),10,5,tgGold,0.3+0.5*q,0.8);
  if (p.big) for (i=0;i<2;i++) { an=p.an+PI+i*PI+q*PI*2; G.slash(g,o[0],o[1]-8,an,17-q*7,0.5,tgRed,{ arc:2.6,w:0.5,sq:0.6,stay:0.01,lag:0,tail:0.05 }); G.slash(g,o[0],o[1]-8,an,17-q*7,0.5,tgGold,{ arc:2.4,w:0.24,sq:0.6,stay:0.01,lag:0,tail:0.05 }); }
} });
kind('tg_mark', { L:1, ink:true, draw:function (g,p,f,time,V) {      // 한 방: 쓰는 이 쪽에서 꽂히는 굵은 주먹 줄기와 맞은 자리의 발톱 자국. 내려치기는 위에서, 비틀기는 밀려간 길로 두 줄이 감긴다
  var G=K.G, o=follow(V,p), calm=V.calmN, low=DS.ultMotion.compact(V), q=calm?0.6:out(u01(f*2.6));
  var down=p.fin&&!p.big, twist=p.fin&&p.big, t=calm?0.45:f, an=p.an, i;
  var len=down?30:24, dx=o[0]-p.x*16-8, dy=o[1]-p.y*16-4, al=u01(1.4-1.55*f)*(calm?0.66:1); if (!G) return;
  if (twist&&p.push) { var d=Math.min(p.push,Math.hypot(dx,dy)); if (d>0.5) { len=14+d; an=Math.atan2(dy,dx); } }      // 벽에 막히면 제자리에 감고, 밀릴 때는 이동한 만큼만 길게 푼다
  var cx=o[0], cy=o[1]-(down?2:8), sx=cx-cos(an)*len, sy=cy-sin(an)*len;
  g.save(); g.globalAlpha*=al;
  G.streak(g,sx,sy,sx+(cx-sx)*q,sy+(cy-sy)*q,p.fin?11:8,'#7a1c0c',0.8*(1-t)); G.streak(g,sx,sy,sx+(cx-sx)*q,sy+(cy-sy)*q,p.fin?6:4.4,tgOrange,1-t); G.streak(g,sx+(cx-sx)*0.3,sy+(cy-sy)*0.3,sx+(cx-sx)*q,sy+(cy-sy)*q,1.6,tgWhite,1-t);
  if (twist) for (i=0;i<2;i++) { var ta=an+i*PI-t*TAU; G.slash(g,cx-cos(an)*len*0.5,cy-sin(an)*len*0.5,ta,13-t*5,0.5,i?tgGold:tgRed,{ arc:3,w:0.5,sq:0.7,stay:0.01,lag:0,tail:0.05 }); }
  if (f<0.45) G.flare(g,cx,cy,(p.fin?13:9)*(1-f),tgWhite,(1-f/0.45)*0.9,an);
  G.ring(g,o[0],o[1]+5,4+(p.fin?26:16)*out(f),tgGold,(1-f)*(1-f),{ w:p.fin?3:2 });
  if (!low) G.sparks(g,cx,cy,f,(p.i||0)+3,tgGold,{ n:p.fin?8:5,r:p.fin?24:16,up:0.6,len:5 });
  g.restore();
  g.save(); g.translate(cx,cy); g.rotate(an+PI/2); g.globalAlpha*=al*u01(q*3); var s=(p.fin?1.25:1)*(0.6+0.4*q); g.scale(s,s); tgClaw(g,3,p.fin?13:11,6,tgInk,p.big?tgRed:tgOrange,tgGold); g.restore();
} });
kind('tg_ground', { L:0, ink:true, draw:function (g,p,f,time,V,x,y) {      // 기본 막타: 내려친 자리의 땅이 갈라지고 돌이 튄다
  var G=K.G, low=DS.ultMotion.compact(V), t=V.calmN?0.5:f, q=out(t*2), a=u01(1.5-1.6*f); if (!G) return; y+=5;
  G.soft(g,x,y,24*q,'#140a04',0.75*a,0.5); G.crack(g,x,y,10+18*q,5,a,t<0.5?tgOrange:'#a84a1c'); G.crack(g,x,y,6+10*q,9,a*(1-t),tgWhite);
  if (t<0.5) { G.pillar(g,x,y,13*(1-t/0.5),y-(V.cam.y-14),tgOrange,0.7*(1-t/0.5)); G.pillar(g,x,y,4*(1-t/0.5),y-(V.cam.y-14),tgWhite,0.85*(1-t/0.5)); }
  if (!low&&!V.calmN) G.debris(g,x,y,u01(t*1.3),7,'#8a5a3a',{ n:9,r:30,h:24,s:3,dark:tgInk });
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
kind('tg_aura', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || V.calmN) return; var o = follow(V, p), x = o[0], y = o[1] + 4, t = p.t, q, age, i, last2 = p.at.length ? t - p.at[p.at.length - 1] : -1, fin = p.fat != null ? t - p.fat : -1, hot = fin < 0 ? 0.7 : 1 - u01((fin - 0.4) / 1.5) * 0.85;
  g.globalAlpha *= Math.min(1, t * 9) * u01((p.dur - t) / 0.6);
  G.soft(g, x, y, 32, '#140a04', 0.8, 0.55); G.soft(g, x, y, 20, '#140a04', 0.55, 0.55); G.glow(g, x, y, 26, '#ff8a2a', 0.35 * hot, 0.5);
  for (q = 0; q < p.at.length; q++) { age = t - p.at[q][0]; if (age < 0 || age > 0.4) continue; var an = p.at[q][1], k = age / 0.4;
    G.ring(g, x, y, 5 + 20 * out(k), '#ffb040', (1 - k) * (1 - k), { w: 2 }); if (!V.lite) G.sparks(g, x, y - 12, k, q + 3, '#ffe8c8', { n: 6, r: 18, up: 0.6, len: 5 }); }
  if (fin >= 0) { for (i = 0; i < 3; i++) { q = u01((fin - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 6 + (p.big ? 70 : 54) * out(q), i ? '#ff8a2a' : '#fff0c8', (1 - q) * (1 - q), { w: (5 - i) * (1 - q) + 1 }); }
    if (fin < 0.16) G.glow(g, x, y - 10, 22, '#fff0c8', (1 - fin / 0.16) * 0.45); G.crack(g, x, y - 4, 14 + 12 * out(u01(fin / 0.2)), 5, 0.85, '#ff8a2a');
    if (!V.lite) { if (fin < 0.6) G.debris(g, x, y, fin / 0.6, 7, '#7a5a3a', { n: 9, r: 36, h: 20, s: 2.6 }); G.embers(g, x, y + 8, 56, 50, time * 1.3, 9, '#ffb040', 9, hot); G.puff(g, x, y, u01(fin / 1.6), 11, '#d0b898', 0.55, { n: 6, r: 24, s: 8, rise: 8, flat: 1 }); } }
} });
both('tigress', function (big) {
  var beats=S('tigress',big).beats;
  return { motion: big ? '다섯 번 몰아치고 비틀어 날리기' : '한 적 앞에서 주먹 세 번',
    cast: function (c) {
      open(c, '#ff8a2a', last('tigress', big) + 1.5, 'qi');
      var a=c.tg={cast:c.v&&c.v.cast,pieces:[]};
      a.aura=c.fx('tg_aura',{x:c.cx,y:c.cy,lx:c.cx,ly:c.cy,tid:DS.ultMotion&&DS.ultMotion.castTarget?DS.ultMotion.castTarget(c):null,big:big,at:[],dur:last('tigress',big)+2.4}); a.pieces.push(a.aura); K.G.buzz(c,12);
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
        var p=c.fx('tg_mark',{x:x,y:y,lx:x,ly:y,tid:id,big:big,fin:fin,i:i,
          an:fin?(big?an:PI/2):an+[-0.58,0.58,-0.9,0.9,0][i],dur:fin?0.49:big?0.23:0.45});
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

// ── 시푸 (8.9.32 다듬기, 붓은 K.G): 대상 둘레에 둥글게 선 작은 잔상들이 차례로 뛰어들어 치고, 하늘에서 내려온 지팡이가 가운데를 내리친다. 각성은 지팡이에 푸른 기가 감긴다 ──
var SF = { w: '#f4f4fa', g: '#c8c8d8', gd: '#4a4a5c', k: '#14141c', s: '#a07850', sd: '#4a3420', sl: '#e0c090', q: '#7ae8c8' };
kind('sf_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var o = follow(V, p), n = p.n, i, a = fade(f, 0.06, 0.2), el = f * p.dur, t, hit, R, bx, by, d, k;
  G.soft(g, o[0], o[1] + 6, 30, '#0c0c14', 0.55 * a, 0.5); G.ring(g, o[0], o[1] + 6, 24, SF.g, 0.45 * a, { w: 1.3 });
  for (i = 0; i < n; i++) { t = i / n * TAU + f * 2; d = el - p.hits[i % p.hits.length]; hit = u01(1 - Math.abs(d) / 0.1); R = 24 * (1 - hit * 0.65); bx = o[0] + cos(t) * R; by = o[1] - 3 + sin(t) * R * 0.5; k = V.calmN ? 1 : G.back(u01((el - i * 0.02) / 0.15)); if (k <= 0) continue;
    if (hit > 0.2) G.streak(g, o[0] + cos(t) * 24, o[1] - 6 + sin(t) * 12, bx, by - 3, 2.4, SF.w, hit);
    g.save(); g.translate(bx, by + 4); g.scale(k * (cos(t) > 0 ? -1 : 1), k); g.globalAlpha *= a * 0.88; G.glow(g, 0, -7, 9, SF.w, 0.4);
    g.fillStyle = SF.k; g.beginPath(); g.ellipse(0, -5, 5, 6.6, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -13, 4.4, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-4.4, -16.4, 3.4, 2.2, -0.5, 0, TAU); g.fill(); g.beginPath(); g.ellipse(4.4, -16.4, 3.4, 2.2, 0.5, 0, TAU); g.fill();      // 작은 몸, 머리, 큰 귀 둘 (얼굴 없음)
    g.fillStyle = SF.gd; g.beginPath(); g.ellipse(0, -5, 4, 5.6, 0, 0, TAU); g.fill(); g.fillStyle = SF.g; g.beginPath(); g.ellipse(-0.8, -6, 2.8, 4.4, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -13, 3.5, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-4.4, -16.4, 2.5, 1.4, -0.5, 0, TAU); g.fill(); g.beginPath(); g.ellipse(4.4, -16.4, 2.5, 1.4, 0.5, 0, TAU); g.fill(); g.fillStyle = SF.w; g.beginPath(); g.arc(-1, -14, 1.8, 0, TAU); g.fill();
    g.strokeStyle = SF.sd; g.lineWidth = 2; g.beginPath(); g.moveTo(4, 0); g.lineTo(6 + hit * 5, -15 + hit * 8); g.stroke(); g.strokeStyle = SF.sl; g.lineWidth = 0.8; g.beginPath(); g.moveTo(4, 0); g.lineTo(6 + hit * 5, -15 + hit * 8); g.stroke(); g.restore();
    if (d > 0 && d < 0.25) { G.hit(g, o[0] + cos(t) * 6, o[1] - 8 + sin(t) * 3, 7, d / 0.25, SF.w, i + 2); } }
} });
kind('sf_staff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 지팡이가 화면 위에서 내려꽂히고, 고리 셋과 금, 빛기둥
  var G = K.G; if (!G) return; var o = follow(V, p), t = f * p.dur, top = V.cam.y - 14, drop = V.calmN ? 1 : Math.pow(u01(t / 0.1), 2), a = u01((p.dur - t) / 0.25), hit = t - 0.1, px = p.px != null ? p.px : (p.px = o[0]), py = p.py != null ? p.py : (p.py = o[1] + 4), col = p.big ? SF.q : SF.w, i, q, L = 44;
  g.globalAlpha *= a;
  if (hit >= 0) { G.soft(g, px, py, 30, '#0c0c14', 0.7, 0.55); G.crack(g, px, py - 4, 14 + 12 * out(u01(hit / 0.2)), 5, 0.85, p.big ? SF.q : null);
    if (hit < 0.5) { G.pillar(g, px, py, (p.big ? 18 : 12) * (1 - hit / 0.5), py - top, col, 0.8 * (1 - hit / 0.5)); G.pillar(g, px, py, 5 * (1 - hit / 0.5), py - top, '#ffffff', 0.85 * (1 - hit / 0.5)); }
    for (i = 0; i < 3; i++) { q = u01((hit - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, px, py, 6 + (p.big ? 74 : 56) * out(q), i ? col : '#ffffff', (1 - q) * (1 - q), { w: (5 - i) * (1 - q) + 1 }); }
    if (hit < 0.16) G.glow(g, px, py - 8, 40, '#ffffff', (1 - hit / 0.16) * 0.8);
    if (!V.lite && !V.calmN) { G.sparks(g, px, py - 6, u01(hit / 0.6), 5, SF.w, { n: 12, r: 40, up: 0.8, len: 7 }); if (hit < 0.6) G.debris(g, px, py, hit / 0.6, 7, '#6a6a78', { n: 9, r: 36, h: 22, s: 2.6 }); G.puff(g, px, py, u01(hit / (p.dur - 0.1)), 9, '#c8c8d0', 0.55, { n: 6, r: 26, s: 8, rise: 8, flat: 1 }); } }
  g.save(); g.translate(px, py - 90 * (1 - drop)); g.rotate(0.12 * (1 - drop));      // 지팡이: 어두운 테 · 나무빛 · 밝은 줄, 굽은 머리
  if (p.big) G.glow(g, 0, -L * 0.5, 16, SF.q, 0.6);
  g.lineCap = 'round'; g.strokeStyle = SF.k; g.lineWidth = 4.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); g.quadraticCurveTo(0, -L - 6, 6, -L - 5); g.stroke(); g.strokeStyle = SF.s; g.lineWidth = 2.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -L); g.quadraticCurveTo(0, -L - 6, 6, -L - 5); g.stroke(); g.strokeStyle = SF.sl; g.lineWidth = 0.9; g.beginPath(); g.moveTo(-0.8, -2); g.lineTo(-0.8, -L); g.stroke();
  g.restore();
} });
both('shifu', function (big) { var Bt = S('shifu', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '잔상 여섯이 돌고 기를 모은 지팡이' : '작은 잔상 넷과 지팡이 내려치기',
    cast: function (c) { open(c, '#c8c8d8', Z + 1.4, 'qi'); var T = c.e && c.e.tiles && c.e.tiles[0]; if (T) c.sfR = c.fx('sf_ring', { x: T[0], y: T[1], lx: T[0], ly: T[1], n: big ? 6 : 4, hits: Bt.slice(0, -1), dur: Z + 0.3 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.sfR) c.sfR.t = c.sfR.dur; },
    beat: function (c, i, L) { if (!L) { c.sfx('punch').shake(0.1).stop(0.02); K.G.buzz(c, 16); return; }
      onIds(c, 1, function (id, q) { c.fx('sf_staff', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, dur: 1.3 }); c.light(q[0], q[1], 44, SF.w, 0.8, 0.4); });
      c.sfx('slam').boom('slam').boom('quakeHit').flash(SF.w, 0.08).wash(big ? SF.q : SF.g, 0.05, 0.6).shake(big ? 0.45 : 0.32).stop(0.07); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.2 - 0.07 * j); }); }); } };
});

// ── 8.9.42 뒤 (본보기와 나란히 놓고 다시 매긴 바퀴): 끝내기 뒤에 화면 위까지 쓰는 한 수와 오래 남는 자리를 영웅의 물건으로 더한다. K.w5last 는 sk2_5a.js (그림 없는 도구)
function d5zig(g, x0, y0, x1, y1, seed, time, w, col) { var n = 7, i; g.beginPath(); g.moveTo(x0, y0); for (i = 1; i < n; i++) { var q = i / n, j = (hs(i + Math.floor(time * 14), seed) - 0.5) * 18; g.lineTo(x0 + (x1 - x0) * q + j, y0 + (y1 - y0) * q + j * 0.4); } g.lineTo(x1, y1); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
kind('d5ed_arc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 에드워드: 연성의 푸른 번개가 화면 위에서 땅으로 거듭 떨어지고, 땅 위를 오래 기어 다닌다. 흙먼지가 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 3 : 6;
  G.soft(g, x, y + 4, 58, '#0a1018', 0.6 * cool, 0.5); G.glow(g, x, y + 4, 50, '#4ab0ff', 0.3 * cool, 0.5); if (G.dust && !V.calmN) G.dust(g, x, y + 6, u01(t / 2.4), 7, 0.7 * cool, 1.4);
  if (V.calmN) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= cool;
  for (i = 0; i < n; i++) { q = hs(i, 3) * TAU + time * 0.4; var d = 40 + 14 * hs(i, 5), ax = x + cos(q) * d, ay = y + 4 + sin(q) * d * 0.45; d5zig(g, x, y + 4, ax, ay, i + 2, time, 3, '#1a4a9a'); d5zig(g, x, y + 4, ax, ay, i + 2, time, 1.1, '#d8f0ff'); }
  for (i = 0; i < 2; i++) { var ph = (time * 1.3 + i * 0.5) % 1; if (ph > 0.3 || t > p.dur - 1.2) continue; var bx = x + (i ? 34 : -30) + 20 * sin(Math.floor(time * 1.3 + i * 0.5) * 7); d5zig(g, bx + 10, V.cam.y - 10, bx, y + 4, i + 9, time, 5, '#1a4a9a'); d5zig(g, bx + 10, V.cam.y - 10, bx, y + 4, i + 9, time, 1.8, '#eaf8ff'); G.glow(g, bx, y + 4, 16, '#8ad0ff', 0.7); }
  g.restore();
} });
kind('d5ms_burn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 머스탱: 터진 자리가 불바다로 오래 타고, 검은 연기가 화면 위까지 오른다. 불티가 내린다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 5 : 10;
  G.soft(g, x, y + 4, 64, '#140604', 0.8 * cool, 0.5); G.soft(g, x, y + 4, 40, '#140604', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 56, '#ff5a10', 0.45 * cool, 0.5); G.crack(g, x, y + 2, 44, 13, 0.8 * cool, '#ff8a20');
  if (V.calmN) return; for (i = 0; i < (V.lite ? 3 : 6); i++) { q = ((time * 0.22 + i / 6) % 1); g.save(); g.globalAlpha *= 0.42 * cool * (1 - q); g.fillStyle = i % 2 ? '#2a2422' : '#1a1614'; g.beginPath(); g.arc(x + sin(i * 2.3 + q * 3) * 18, y - 10 - (y - top + 30) * q, 12 + 20 * q, 0, TAU); g.fill(); g.restore(); }
  for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 8 + 42 * hs(i, 5); G.fire(g, x + cos(q) * d, y + 4 + sin(q) * d * 0.45, 9, (22 + 16 * hs(i, 7)) * cool, time, i + 3, Math.min(1, cool * 1.5)); }
  G.embers(g, L0 + W0 / 2, top + 120, W0, 240, time * 1.3, 5, '#ffb040', V.lite ? 10 : 22, cool);
} });
function d5star(g, x, y, r, rot, col) { var i; g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (i = 0; i < 8; i++) { var a = i * PI / 4, rr = i % 2 ? r * 0.38 : r; g.lineTo(cos(a) * rr, sin(a) * rr); } g.closePath(); g.strokeStyle = '#1c1420'; g.lineWidth = 1.6; g.lineJoin = 'round'; g.stroke(); g.fillStyle = col; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-r * 0.12, -r * 0.12, r * 0.18, 0, TAU); g.fill(); g.restore(); }
kind('d5dl_stars', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘리: 호이 한 번에 알록달록한 별이 화면 위에서 오래 쏟아지고, 발밑에 초록 빛이 고인다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 8 : 16, C = ['#6ae86a', '#ffe04a', '#ff8ac0', '#6ac8ff'];
  G.soft(g, x, y + 4, 54, '#0a140c', 0.5 * cool, 0.5); G.glow(g, x, y + 4, 50, '#6ae86a', 0.4 * cool, 0.5); G.ring(g, x, y + 4, 42, '#c8ffb0', 0.6 * cool, { w: 1.6 });
  for (i = 0; i < 3; i++) { q = ((time * 0.6 + i / 3) % 1); G.ring(g, x, y + 4, 8 + 34 * q, '#c8ffb0', (1 - q) * 0.5 * cool, { w: 1.2 }); }
  if (V.calmN) return; g.save(); for (i = 0; i < n; i++) { q = ((time * (0.28 + 0.2 * hs(i, 3)) + hs(i, 5)) % 1); var sx = L0 + W0 * hs(i, 7) + sin(time * 2 + i) * 6, sy = top + (y + 20 - top) * q; g.globalAlpha = cool * Math.min(1, t * 3) * (q < 0.85 ? 1 : (1 - q) / 0.15); d5star(g, sx, sy, 4.5 + 3.5 * hs(i, 9), time * 2 + i, C[i % 4]); } g.restore();
} });
kind('d5po_chi', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 포: 금빛 기운의 고리가 화면 끝까지 거듭 퍼지고, 대나무 잎이 화면 가득 흩날린다. 발밑의 금빛 못이 오래 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q;
  G.soft(g, x, y + 4, 56, '#141004', 0.55 * cool, 0.5); G.glow(g, x, y + 4, 54, '#ffc830', 0.45 * cool, 0.5); G.ring(g, x, y + 4, 44, '#ffe890', 0.7 * cool, { w: 2 });
  for (i = 0; i < 4; i++) { q = ((t * 0.45 + i / 4) % 1); G.ring(g, x, y + 4, 12 + 190 * q, i % 2 ? '#fff4c0' : '#ffc830', (1 - q) * (1 - q) * 0.8 * cool, { w: 5 * (1 - q) + 1, sq: 0.7 }); }
  if (V.calmN) return; G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time, 21, ['#4aa84a', '#8ad86a', '#2a7a3a'], V.lite ? 12 : 24, Math.min(1, t * 3) * cool, { s: 4.4, fall: 0.45, sway: 14 });
  G.embers(g, x, y - 20, 150, 150, time, 3, '#ffe890', 12, cool);
} });
if (K.w5last) { K.w5last('edward', function (c) { c.fx('d5ed_arc', { x: c.cx, y: c.cy, dur: 4.2 }); });
  K.w5last('mustang', function (c) { c.fx('d5ms_burn', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('dooly', function (c) { c.fx('d5dl_stars', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('po', function (c) { c.fx('d5po_chi', { x: c.ux, y: c.uy, dur: 4.4 }); }); }
function d5gouge(g, x, y, ang, len, w, hot, a, cool) { var ca = cos(ang), sa = sin(ang) * 0.5, nx = -sa, ny = ca * 0.5, x0 = x - ca * len, y0 = y - sa * len, x1 = x + ca * len, y1 = y + sa * len, b = len * 0.22; function lens(k) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x + nx * (b + k), y + ny * (b + k), x1, y1); g.quadraticCurveTo(x + nx * (b - k), y + ny * (b - k), x0, y0); g.fill(); } g.save(); g.globalAlpha *= a; g.fillStyle = '#140c08'; lens(w); g.fillStyle = hot; g.globalAlpha *= 0.3 + 0.7 * cool; lens(w * 0.4); g.restore(); }
function d5rock(g, x, y, r) { g.fillStyle = '#1c1814'; g.beginPath(); g.ellipse(x, y, r + 1.2, r * 0.78 + 1.2, 0, 0, TAU); g.fill(); g.fillStyle = '#8a8890'; g.beginPath(); g.ellipse(x, y, r, r * 0.78, 0, 0, TAU); g.fill(); g.fillStyle = '#c8c8d0'; g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.3, r * 0.45, r * 0.28, 0, 0, TAU); g.fill(); }
kind('d5al_rubble', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 알폰스: 돌기둥이 무너져 돌무더기와 흙먼지로 오래 남고, 돌조각이 화면 위에서 떨어진다. 연성의 빛이 돌 사이에 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = out(u01(t / 0.3));
  G.soft(g, x, y + 4, 62, '#101014', 0.7 * cool, 0.5); G.crack(g, x, y + 2, 46, 55, 0.9 * cool, p.col); G.glow(g, x, y + 4, 46, p.col, 0.35 * cool, 0.5);
  g.save(); g.globalAlpha *= cool; for (i = 0; i < 11; i++) { q = hs(i, 3) * TAU; var d = (8 + 40 * hs(i, 5)) * k; d5rock(g, x + cos(q) * d, y + 6 + sin(q) * d * 0.45, 4 + 5 * hs(i, 7)); } g.restore();
  if (V.calmN) return; if (G.dust) G.dust(g, x, y + 6, u01(t / 2.8), 57, 0.65 * cool, 1.5);
  G.drift(g, L0 + W0 / 2, top + 110, W0, 240, time * 1.8, 59, ['#5a5a64', '#8a8890', '#c8c8d0'], V.lite ? 10 : 20, Math.min(1, t * 3) * cool, { s: 3.2, fall: 1, sway: 2 });
} });
kind('d5rz_shots', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 리자: 화면 끝에서 날아오는 늦은 탄 다섯 발의 빛줄과, 달아오른 탄 자국, 화면 위까지 오르는 화약 연기
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = 7;
  G.soft(g, x, y + 4, 56, '#140e08', 0.6 * cool, 0.5);
  for (i = 0; i < n; i++) { q = hs(i, 3) * TAU; var d = 8 + 34 * hs(i, 5), hx = x + cos(q) * d, hy = y + 4 + sin(q) * d * 0.45, st = 0.12 + i * 0.26, a = t - st; if (a < 0) continue;
    g.save(); g.globalAlpha *= cool; g.fillStyle = '#140c08'; g.beginPath(); g.ellipse(hx, hy, 8, 4, 0, 0, TAU); g.fill(); g.strokeStyle = '#ff9a30'; g.lineWidth = 2.2; g.globalAlpha *= 1 - u01(a / 2.4) * 0.8; g.stroke(); g.restore();
    if (a < 0.28 && !V.calmN) { var sx = p.dir < 0 ? L0 + W0 : L0, sy = top + 20 + i * 12, k = u01(a / 0.1), al = 1 - u01((a - 0.1) / 0.18); G.streak(g, sx, sy, sx + (hx - sx) * k, sy + (hy - sy) * k, 10, '#ffb040', 0.8 * al); G.streak(g, sx, sy, sx + (hx - sx) * k, sy + (hy - sy) * k, 3.4, '#fff4d0', al); if (k >= 1) { G.pillar(g, hx, hy, 9 * al, 60, '#ffb040', 0.8 * al); G.flare(g, hx, hy, 24 * al, '#fff4d0', al, i); G.ring(g, hx, hy, 6 + 40 * (1 - al), '#ffb040', al, { w: 3 }); } } }
  g.save(); g.translate(x, y + 4); g.scale(1, 0.46); g.globalAlpha *= 0.8 * cool; g.strokeStyle = '#e02a2a'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 44, 0, TAU); g.stroke(); g.beginPath(); g.arc(0, 0, 26, 0, TAU); g.stroke(); for (i = 0; i < 4; i++) { q = i * PI / 2 + time * 0.3; g.beginPath(); g.moveTo(cos(q) * 34, sin(q) * 34); g.lineTo(cos(q) * 56, sin(q) * 56); g.stroke(); } g.restore();
  if (V.calmN) return; for (i = 0; i < (V.lite ? 4 : 8); i++) { q = ((time * (0.18 + 0.1 * hs(i, 9)) + hs(i, 11)) % 1); G.soft(g, x + (hs(i, 13) - 0.5) * 80 + sin(q * 4 + i) * 8, y - (y - top + 20) * q, 10 + 20 * q, '#d8d0c8', 0.4 * cool * (1 - q) * Math.min(1, q * 6), 0.9); }
} });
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
kind('d5gd_bowls', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고길동: 뒤집힌 밥상의 그릇들이 화면 위까지 튀어 올랐다가 한동안 쏟아지고, 먼지와 엎어진 그릇이 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 5 : 9;
  G.soft(g, x, y + 4, 58, '#14100a', 0.6 * cool, 0.5); g.save(); g.globalAlpha *= cool; for (i = 0; i < 6; i++) { q = hs(i, 3) * TAU; var d = 12 + 36 * hs(i, 5); if (t > 0.7 + i * 0.25) d5bowl(g, x + cos(q) * d, y + 6 + sin(q) * d * 0.45, 5, PI + (hs(i, 7) - 0.5) * 0.5); } g.restore();
  if (V.calmN) return; if (G.dust) G.dust(g, x, y + 6, u01(t / 2.6), 63, 0.6 * cool, 1.4);
  g.save(); for (i = 0; i < n; i++) { var a = t - i * 0.12; if (a < 0 || a > 2.2) continue; q = a / 2.2; var bx = x + (hs(i, 9) - 0.5) * 150 * q * 1.4, by = y - 4 - (y - top) * 4 * q * (1 - q) * (0.7 + 0.3 * hs(i, 11)); g.globalAlpha = Math.min(1, (1 - q) * 5); d5bowl(g, bx, by, 5 + 2 * hs(i, 13), time * (3 + 3 * hs(i, 15)) * (i % 2 ? 1 : -1)); } g.restore();
} });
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
kind('d5tl_gouge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 타이렁: 마지막 발톱이 긁은 세 줄 골이 보랏빛으로 달아오른 채 오래 남고, 보랏빛 기운이 화면 위까지 솟았다 흩어진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = out(u01(t / 0.12)), top2 = V.cam.y - 14, pk = 1 - u01(t / 0.7);
  G.soft(g, x, y + 4, 60, '#0e0814', 0.7 * cool, 0.5); for (i = 0; i < 3; i++) d5gouge(g, x + (i - 1) * 4, y + 4 + (i - 1) * 9, p.a - 0.25, 40 * k, 6, '#c87aff', 1, cool);
  G.glow(g, x, y + 4, 48, '#8a4ad8', 0.35 * cool, 0.5);
  if (pk > 0) { G.pillar(g, x, y + 4, 26 * pk, y + 4 - top2, '#4a1a8a', 0.7 * pk); G.pillar(g, x, y + 4, 14 * pk, y + 4 - top2, '#c87aff', 0.85 * pk); G.pillar(g, x, y + 4, 4 * pk, y + 4 - top2, '#f4e0ff', 0.9 * pk); }
  if (V.calmN) return; if (G.dust) G.dust(g, x, y + 8, u01(t / 2.6), 69, 0.5 * cool, 1.2); G.embers(g, L0 + W0 / 2, top + 120, W0, 240, time * 1.3, 71, '#d8a0ff', V.lite ? 10 : 22, cool);
} });
kind('d5tg_twist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 타이그리스: 비틀어 날린 자리에서 주황 회오리가 화면 위까지 오래 돌아 오르고, 발톱 골이 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var H = (y + 4 - (V.cam.y - 14)) * out(u01(t / 0.4)), j, al = cool * (1 - u01((t - 2.2) / 1.4) * 0.6);
  G.soft(g, x, y + 4, 58, '#140a04', 0.7 * cool, 0.5); for (i = 0; i < 3; i++) d5gouge(g, x + (i - 1) * 4, y + 4 + (i - 1) * 8, p.a + 0.3, 34, 5.4, '#ffa030', 1, cool); G.glow(g, x, y + 4, 46, '#ff8a20', 0.35 * cool, 0.5);
  if (V.calmN) return; g.save(); g.lineCap = 'round'; for (i = 0; i < (V.lite ? 2 : 3); i++) for (var ps = 0; ps < 3; ps++) { g.beginPath(); for (j = 0; j <= 28; j++) { q = j / 28; var an = q * 11 + time * 7 + i * TAU / 3, r = 6 + 30 * q; g.lineTo(x + cos(an) * r, y + 4 - H * q + sin(an) * r * 0.3); } g.globalAlpha = al * (ps === 2 ? 0.9 : 0.7); g.strokeStyle = ['#5a2408', '#ff8a20', '#fff0c0'][ps]; g.lineWidth = [11, 7, 2][ps]; g.stroke(); } g.restore();
  G.embers(g, x, y - 40, 120, 220, time * 1.6, 73, '#ffc060', V.lite ? 10 : 20, cool);
} });
kind('d5sf_chi', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 시푸: 지팡이가 찍은 자리에 옥빛 둘레가 남아 숨 쉬듯 퍼지고, 옥빛 잎이 소용돌이로 화면 위까지 오른다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 10 : 20;
  G.soft(g, x, y + 4, 58, '#06140e', 0.6 * cool, 0.5); G.crack(g, x, y + 2, 40, 75, 0.8 * cool, '#8af0c0'); G.glow(g, x, y + 4, 52, '#4ad8a0', 0.4 * cool, 0.5); G.ring(g, x, y + 4, 46, '#d8ffe8', 0.7 * cool, { w: 2.2 });
  for (i = 0; i < 3; i++) { q = ((t * 0.4 + i / 3) % 1); G.ring(g, x, y + 4, 12 + 150 * q, '#8af0c0', (1 - q) * (1 - q) * 0.7 * cool, { w: 4 * (1 - q) + 1, sq: 0.7 }); }
  if (V.calmN) return; g.save(); for (i = 0; i < n; i++) { q = ((time * 0.22 + i / n) % 1); var an = q * 9 + i * 2.4, r = 14 + 60 * q, lx = x + cos(an) * r, ly = y + 4 - (y - top + 20) * q + sin(an) * r * 0.3; g.globalAlpha = cool * Math.min(1, q * 8) * (1 - q * 0.6) * Math.min(1, t * 3); g.save(); g.translate(lx, ly); g.rotate(an); g.fillStyle = '#0e3a24'; g.beginPath(); g.ellipse(0, 0, 5.4, 2.6, 0, 0, TAU); g.fill(); g.fillStyle = i % 3 ? '#6ad8a0' : '#d8ffe8'; g.beginPath(); g.ellipse(0, 0, 4.4, 1.8, 0, 0, TAU); g.fill(); g.restore(); } g.restore();
} });
if (K.w5last) { K.w5last('alphonse', function (c, big) { c.fx('d5al_rubble', { x: c.cx, y: c.cy, col: big ? '#ff6a6a' : '#9ad0ff', dur: 4.4 }); });
  K.w5last('riza', function (c) { c.fx('d5rz_shots', { x: c.cx, y: c.cy, dir: c.dx < 0 ? -1 : 1, dur: 4.4 }); });
  K.w5last('douner', function (c) { c.fx('d5dn_dial', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('gildong', function (c) { c.fx('d5gd_bowls', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('huidong', function (c) { c.fx('d5hd_tears', { x: c.cx, y: c.cy, dur: 4.6 }); });
  K.w5last('ttochi', function (c) { c.fx('d5tc_spot', { x: c.cx, y: c.cy, dur: 4.4 }); });
  K.w5last('tailung', function (c) { c.fx('d5tl_gouge', { x: c.cx, y: c.cy, a: c.ang, dur: 4.4 }); });
  K.w5last('tigress', function (c) { c.fx('d5tg_twist', { x: c.cx, y: c.cy, a: c.ang, dur: 4.4 }); });
  K.w5last('shifu', function (c) { c.fx('d5sf_chi', { x: c.cx, y: c.cy, dur: 4.4 }); }); }
})();
