// 필살기 대개편 (sk2) 2번 몫, 다섯째 묶음: 우디 · 버즈 · 제시 · 모리 · 대위 · 조로 · 상디 · 고니 · 아귀 · 카이사르 · 뽀빠 · 다 빈치 · 영우
//   설계는 docs/sk2/design-2.json, 만드는 법은 docs/sk2/BUILD.md. 붓은 sk2_2a.js 가 K.two.b 에 두었다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, Q = K && K.two; if (!Q) return;
var hero = Q.hero;

// ── 우디: 올가미로 묶어 말 뒤에 끌고 간다
hero('woody', { arch: 'gather', c: ['#f0c060', '#4c2c14', '#fff0c8'],
  base: { name: '다들 이리로', tg: 'dir', len: 6, ride: 'split', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.55, 1.25], eff: [{ t: 'dmg', m: 1.1 }, { t: 'wHold', dur: 0.7 }, { t: 'dmg', m: 1.4, b: 1 }, { t: 'knock', n: 1, row: 1, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '나무 말을 타고 올가미를 던져 직선 6칸의 적을 한데 묶는다. 끌고 달려 서로 부딪치게 한다. 두 번 모두 235%, 한 칸 밀고 표식 8초 (+20%).' },
  aw: { name: '장화를 뒤집으면', tg: 'dir', len: 6, ride: 'split', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.5, 1.05, 2.1], eff: [{ t: 'dmg', m: 1.2 }, { t: 'wHold', dur: 1.5 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'dmg', m: 1.1, b: 2 }, { t: 'knock', n: 2, b: 2 }, { t: 'status', s: 'slow', dur: 6, b: 2 }],
    desc: '적들을 한 덩어리로 묶고 장화를 벗어 턴다. 헝겊 뱀이 쏟아져 나와 덩어리를 감아 조인다. 직선 6칸에 세 번 모두 285%, 두 칸 밀고 6초 느리게 한다.' } });

// ── 버즈: 종이 상자 우주선이 내려앉아 모두의 기지가 된다
function box(key, spr, m, dur) { K.pet(key, { size: key === 'bz_box' ? 1.5 : 1.65, name: '종이 상자 기지', base: 'm_archer', still: true, over: { rng: [1, 5], kite: 0, mv: 9 }, sprite: spr, hp: 1.5, c: ['#d8a868', '#4c3018', '#c8ff90'], rise: 'bz_land', pulse: { every: 5, r: 2, aid: [{ t: 'buff', s: 'shd', m: m, stat: 'atk', dur: 5 }], k: 'bz_wall', dur: 1 } }); }
box('bz_box', 'sk2_bz_box', 0.2); box('bz_box2', 'sk2_bz_box2', 0.3);
hero('buzz', { arch: 'turret', c: ['#a8e060', '#3c2c50', '#f4ffe0'],
  base: { name: '여기를 기지로 삼는다', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'dive', ic: 'dive', beats: [0.95], eff: [{ t: 'dmg', m: 1.75 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.55, stat: 'atk', dur: 10, to: 'ally', r: 2 }, { t: 'wPet', pet: 'bz_box', n: 1, dur: 10, at: 'aim', k: 0.6, ka: 0.95 }],
    desc: '종이 상자 우주선이 덜덜 떨며 내려앉는다. 6칸 안 둘레 2칸에 170%, 한 칸 밀고 둘레 2칸 아군에게 보호막 (공격의 55%). 상자는 낮은 벽이 되어 10초 동안 빛을 쏘고, 곁의 아군에게 보호막을 더 쳐 준다.' },
  aw: { name: '별까지 한 번 더', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'dive', ic: 'dive', beats: [0.8, 2.2], eff: [{ t: 'dmg', m: 0.95 }, { t: 'dmg', m: 1.55, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'buff', s: 'shd', m: 0.9, stat: 'atk', dur: 12, to: 'ally', r: 3, b: 1 }, { t: 'wPet', pet: 'bz_box2', n: 1, dur: 12, at: 'aim', k: 0.6, ka: 1, b: 1 }],
    desc: '내려앉은 상자가 다시 접혀 날아올랐다가, 날개를 펴고 한 번 더 내려앉는다. 둘레 2칸에 두 번 모두 225%, 두 칸 민다. 둘레 3칸 아군에게 보호막 (공격의 90%). 상자 기지는 12초 남아 쏘고 지켜 준다.' } });

// ── 제시: 요들이 나가고, 산에 부딪혀 돌아온다
hero('jessie', { arch: 'hymn', c: ['#f05048', '#4c1c18', '#fff0b0'],
  base: { name: '산 너머까지', tg: 'dir', len: 6, ride: 'bait', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.7, 1.5], eff: [{ t: 'dmg', m: 1.2 }, { t: 'taunt', dur: 5 }, { t: 'dmg', m: 1.2, b: 1 }, { t: 'status', s: 'slow', dur: 5, b: 1 }],
    desc: '말 등에 서서 요들을 뽑는다. 소리가 직선 6칸을 굽이굽이 나가고, 종이로 접은 산에 부딪혀 돌아온다. 갈 때와 올 때 두 번, 모두 225%. 적은 5초 동안 나를 노리고 느려진다.' },
  aw: { name: '다 같이 요로레이', tg: 'dir', len: 6, ride: 'bait', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.6, 1.2, 1.7, 2.2], eff: [{ t: 'dmg', m: 0.85 }, { t: 'taunt', dur: 6 }, { t: 'dmg', m: 0.82, b: 1 }, { t: 'dmg', m: 0.82, b: 2 }, { t: 'dmg', m: 1.1, b: 3 }, { t: 'status', s: 'slow', dur: 7, b: 3 }, { t: 'knock', n: 1, b: 3 }],
    desc: '한 소절마다 산이 하나씩 늘어 셋이 되고, 메아리가 겹쳐 화음이 된다. 직선 6칸에 네 번 모두 300%, 한 칸 민다. 적은 6초 동안 나를 노리고 7초 느려진다.' } });

// ── 모리: 띄우고, 따라 올라가 돌고, 내리꽂는다
hero('mori', { arch: 'flurry', c: ['#f8fcff', '#283448', '#80c8ff'],
  base: { name: '한 바퀴 더', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.4, 0.7, 0.95, 1.5], eff: [{ t: 'dmg', m: 0.6, type: 'magic', stat: 'mix' }, { t: 'wHold', dur: 1 }, { t: 'dmg', m: 0.45, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 0.45, type: 'magic', stat: 'mix', b: 2 }, { t: 'dmg', m: 2.1, type: 'magic', stat: 'mix', b: 3 }, { t: 'knock', n: 2, b: 3 }],
    desc: '뒤돌려 차기로 적을 띄우고 따라 올라가며 한 바퀴, 또 한 바퀴. 마지막 발뒤꿈치로 내리꽂는다. 2칸 안의 적 하나에게 네 번 모두 기공 350%, 두 칸 밀어낸다. 차는 동안 적은 움직이지 못한다.' },
  aw: { name: '구름 위에서', tg: 'enemy', rng: [1, 2], side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.35, 0.65, 0.85, 1.05, 1.25, 2.0], eff: [{ t: 'dmg', m: 0.44, type: 'magic', stat: 'mix' }, { t: 'wHold', dur: 1.6 }, { t: 'dmg', m: 0.44, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 0.44, type: 'magic', stat: 'mix', b: 2 }, { t: 'dmg', m: 0.44, type: 'magic', stat: 'mix', b: 3 }, { t: 'dmg', m: 0.44, type: 'magic', stat: 'mix', b: 4 }, { t: 'dmg', m: 2.4, type: 'magic', stat: 'mix', b: 5 }, { t: 'knock', n: 3, b: 5 }, { t: 'gauge', v: -40, b: 5 }],
    desc: '적과 함께 구름을 뚫고 올라가 다섯 번 찬다. 푸른 바람이 용의 꼬리처럼 감기면 그대로 떨어진다. 2칸 안의 적 하나에게 모두 기공 410%. 세 칸 밀어내고 게이지를 40 깎는다.' } });

// ── 대위: 해태가 내려와 씻어 준다
function haetae(key, spr, hp, every) { K.pet(key, { size: key === 'dw_haetae' ? 1.35 : 1.55, name: '해태', base: 'm_sword', sprite: spr, hp: hp, c: ['#88b8d8', '#1c3448', '#e8fbff'], on: ['wet', 5, 0], rise: 'dw_down', pulse: { every: every, r: 3, aid: [{ t: 'cleanse' }, { t: 'heal', m: 0.12 }], k: 'dw_shake', dur: 1 } }); }
haetae('dw_haetae', 'sk2_dw_haetae', 1.2, 6); haetae('dw_haetae2', 'sk2_dw_haetae2', 1.6, 5);
hero('daewi', { arch: 'beast', c: ['#88c8f0', '#1c3850', '#f0fcff'],
  base: { name: '해태가 왔다', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.8, 1.2], eff: [{ t: 'dmg', m: 0.75, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.85, type: 'magic', stat: 'mix', b: 1 }, { t: 'gauge', v: -35, b: 1 }, { t: 'cleanse', to: 'ally', r: 3, b: 1 }, { t: 'wPet', pet: 'dw_haetae', n: 1, dur: 12, k: 0.6, ka: 0.8, b: 1 }],
    desc: '구름 한 조각이 내려와 해태가 된다. 몸을 부르르 털어 둘레 3칸에 두 번 모두 기공 150%, 게이지를 35 깎고 아군의 상태 이상을 씻어 준다. 해태는 12초 남아 싸우며 다친 아군을 핥아 준다.' },
  aw: { name: '비를 부르는 갈기', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'horn', beats: [0.7, 1.15, 1.9], eff: [{ t: 'dmg', m: 0.55, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.55, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 0.95, type: 'magic', stat: 'mix', b: 2 }, { t: 'gauge', v: -45, b: 2 }, { t: 'cleanse', to: 'ally', r: 3, b: 2 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 2 }, { t: 'wPet', pet: 'dw_haetae2', n: 1, dur: 14, k: 0.6, ka: 0.9, b: 2 }],
    desc: '집채만 해진 해태가 울면 비가 내려 큰 물결이 된다. 둘레 3칸에 세 번 모두 기공 175%, 게이지를 45 깎는다. 둘레 3칸 아군의 상태 이상을 씻고 게이지 +25. 큰 해태는 14초 남아 싸우고 씻어 준다.' } });

// ── 조로: 꺾이고 꺾여, 칼을 넣은 뒤에 베인다
hero('soro', { arch: 'dash', c: ['#80d868', '#1c3420', '#f0ffe0'],
  base: { name: '이쪽이 아닌가', tg: 'dir', len: 4, fan: 1, side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.85, 1.65], eff: [{ t: 'dmg', m: 0.75 }, { t: 'dmg', m: 1.5, b: 1 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 1 }],
    desc: '자신 있게 달리다 꺾고, 또 꺾는다. 앞으로 4칸을 넓게 누비며 베고 제자리로 돌아온다. 칼 세 자루를 다 넣으면 지나온 길이 갈라진다. 모두 270%, 방어를 8초 동안 20% 낮춘다.' },
  aw: { name: '온 길이 맞는 길', tg: 'dir', len: 4, fan: 1, side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.55, 0.85, 1.15, 1.95], eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.5, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 1.85, b: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }, { t: 'knock', n: 1, b: 3 }],
    desc: '꺾고 꺾은 길이 커다란 세모 셋이 된다. 세 자루를 모아 쥐고 이번에는 곧게 달리면 세모가 한꺼번에 갈라진다. 앞으로 4칸을 넓게 네 번, 모두 355%. 방어를 10초 25% 낮추고 한 칸 민다.' } });

// ── 상디: 한자리에서 거꾸로 돌고, 동료에게 상을 차린다
hero('sanji', { arch: 'sweep', c: ['#ff9030', '#2c1c14', '#fff0c0'],
  base: { name: '전채는 뜨겁게', tg: 'self', area: 'r2', side: 'enemy', fx: 'fire', ic: 'brace', beats: [0.6, 0.9, 1.2], eff: [{ t: 'dmg', m: 0.62, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.62, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 0.9, type: 'magic', stat: 'mix', b: 2 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 2 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 2 }],
    desc: '구두코를 긁어 불을 붙이고, 한 손을 짚은 채 거꾸로 돈다. 두 다리가 불 바퀴가 되어 둘레 2칸을 세 번, 모두 기공 185%. 화상 6초. 끝나면 김 나는 접시를 놓아 둘레 3칸 아군의 게이지 +25.' },
  aw: { name: '후식까지 드시지요', tg: 'self', area: 'r2', side: 'enemy', fx: 'fire', ic: 'brace', beats: [0.7, 1.05, 1.75], eff: [{ t: 'dmg', m: 0.75, type: 'magic', stat: 'mix' }, { t: 'dmg', m: 0.75, type: 'magic', stat: 'mix', b: 1 }, { t: 'dmg', m: 1.15, type: 'magic', stat: 'mix', b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }, { t: 'gauge', v: 40, to: 'ally', r: 3, b: 2 }],
    desc: '하얀 식탁보를 땅에 쫙 편다. 낮게 한 바퀴, 높게 한 바퀴, 뛰어올라 뒤꿈치로 뚜껑을 덮는다. 둘레 2칸에 모두 기공 235%, 화상 8초. 식탁보를 걷으면 상이 차려져 있다. 둘레 3칸 아군의 게이지 +40.' } });

// ── 고니: 두 장을 까 보고, 패가 날아간다
hero('goni', { arch: 'trick', c: ['#e83848', '#2c1018', '#fff0d0'],
  base: { name: '두 장만 까 보자', tg: 'dir', len: 6, side: 'enemy', fx: 'fire', ic: 'bolt', beats: [1.0, 1.25, 1.5], eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'dmg', m: 1.42, b: 2 }, { t: 'knock', n: 2, b: 2 }],
    desc: '담요를 펴고 엎어진 패 두 장을 엄지로 살살 밀어 올린다. 첫 장, 꽃. 둘째 장은 천천히. 패들이 부채처럼 일어나 줄지어 날아간다. 직선 6칸에 세 번 모두 270%, 두 칸 밀어낸다.' },
  aw: { name: '뒤집힌 마지막 장', tg: 'dir', len: 6, side: 'enemy', fx: 'fire', ic: 'bolt', beats: [0.7, 0.9, 1.1, 2.1], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 0.6, b: 2 }, { t: 'dmg', m: 2.0, b: 3 }, { t: 'knock', n: 2, b: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }],
    desc: '손등 위의 마지막 한 장이 저절로 돈다. 보름달이다. 담요가 밤하늘이 되고 달이 통째로 굴러가 판을 쓴다. 직선 6칸에 네 번 모두 330%, 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } });

// ── 아귀: 한 적만 진짜로 멈춘다. 둘레가 굳는 것은 그림이다
hero('agwi', { arch: 'time', c: ['#d8c080', '#1c1a20', '#fff4d8'],
  base: { name: '동작 그만', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.35, 1.5, 1.65, 1.8], eff: [{ t: 'dmg', m: 0.4, type: 'magic' }, { t: 'wHold', dur: 1.2 }, { t: 'dmg', m: 0.8, type: 'magic', b: 1 }, { t: 'dmg', m: 0.8, type: 'magic', b: 2 }, { t: 'dmg', m: 1.5, type: 'magic', b: 3 }, { t: 'gauge', v: -60, b: 3 }, { t: 'status', s: 'slow', dur: 8, b: 3 }],
    desc: '탁자를 탁 치면 떨어지던 잎까지 굳는다. 5칸 안의 적 하나를 1.2초 멈춰 놓고 한 바퀴 돌며 소매를 들춰 본다. 자리에 앉는 순간 찬 바람이 세 번. 모두 마법 335%, 게이지를 60 깎고 8초 느리게 한다.' },
  aw: { name: '소매 속의 한 장', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.35, 1.3, 1.45, 1.6, 2.3], eff: [{ t: 'dmg', m: 0.45, type: 'magic', drain: 0.3 }, { t: 'wHold', dur: 1.6 }, { t: 'dmg', m: 0.55, type: 'magic', drain: 0.3, b: 1 }, { t: 'dmg', m: 0.55, type: 'magic', drain: 0.3, b: 2 }, { t: 'dmg', m: 0.55, type: 'magic', drain: 0.3, b: 3 }, { t: 'dmg', m: 2.25, type: 'magic', drain: 0.3, b: 4 }, { t: 'gauge', v: -80, b: 4 }, { t: 'buff', s: 'atk', p: -30, dur: 10, b: 4 }],
    desc: '멈춘 판에서 적의 소매 속에 숨긴 패를 꺼낸다. 패 뒤에서 눈이 뜨고 그림자 손이 손목을 누른다. 적 하나를 1.6초 멈추고 모두 마법 410%. 준 피해의 30% 회복, 게이지를 80 깎고 공격을 10초 30% 낮춘다.' } });

// ── 카이사르: 달려가면 비운 자리를 방패 벽이 걸어와 메운다
K.pet('cs_shield', { size: 1.15, name: '방패 군단병', base: 'm_sword', sprite: 'sk2_cs_shield', hp: 0.9, c: ['#e04838', '#3c1410', '#ffe0a0'] });
hero('caesar', { arch: 'legion', c: ['#e04838', '#3c1410', '#ffe0a0'],
  base: { name: '강을 건너다', tg: 'dir', len: 5, dash: true, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.5], eff: [{ t: 'dmg', m: 1.95 }, { t: 'wKillG', v: 30 }, { t: 'buff', s: 'def', p: -40, dur: 6, to: 'self' }, { t: 'wPet', pet: 'cs_shield', n: 3, dur: 12, at: 'self', k: 0.5, ka: 0.46, kh: 0.6 }],
    desc: '얕은 강에 첫발을 딛고 직선 5칸을 달려 190%. 쓰러뜨린 적마다 내 게이지 +30. 방패를 맞댄 병사 셋이 비운 등 뒤를 메우며 걸어와 12초 동안 함께 싸운다. 달린 뒤 6초 동안 내 방어 40% 낮아짐.' },
  aw: { name: '주사위는 던져졌다', tg: 'dir', len: 6, dash: true, side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.5, 1.5], eff: [{ t: 'dmg', m: 1.35 }, { t: 'wKillG', v: 40 }, { t: 'buff', s: 'def', p: -40, dur: 5, to: 'self' }, { t: 'dmg', m: 1.05, b: 1 }, { t: 'wPet', pet: 'cs_shield', n: 4, dur: 14, at: 'self', k: 0.5, ka: 0.42, kh: 0.6, b: 1 }],
    desc: '강 건너에서 주사위를 던진다. 직선 6칸을 달리고, 거북 등처럼 방패를 덮은 병사들이 밀고 들어와 활짝 열린다. 두 번 모두 220%, 쓰러뜨린 적마다 게이지 +40. 병사 넷이 14초 남는다. 5초 내 방어 -40%.' } });

// ── 뽀빠: 하늘에서 버거가 한 켜씩 떨어진다
hero('ppopa', { arch: 'fall', c: ['#ffc040', '#5c3014', '#fff4d0'],
  base: { name: '주문 하나요', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.6, 0.95, 1.25, 1.6], eff: [{ t: 'dmg', m: 0.55 }, { t: 'dmg', m: 0.55, b: 1 }, { t: 'dmg', m: 0.5, b: 2 }, { t: 'dmg', m: 1.1, b: 3 }, { t: 'knock', n: 1, b: 3 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self', b: 3 }],
    desc: '악! 주문 하나 받은 것이다! 하늘에서 아래 빵, 고기, 치즈, 위 빵이 차례로 떨어진다. 둘레 2칸에 네 번 모두 220%, 한 칸 민다. 깃발까지 꽂으면 내 공격이 10초 동안 25% 오르는 것이다!' },
  aw: { name: '곱빼기 특별 주문', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.5, 0.7, 0.9, 1.1, 1.3, 1.5, 2.4], eff: [{ t: 'dmg', m: 0.33 }, { t: 'dmg', m: 0.33, b: 1 }, { t: 'dmg', m: 0.33, b: 2 }, { t: 'dmg', m: 0.33, b: 3 }, { t: 'dmg', m: 0.33, b: 4 }, { t: 'dmg', m: 0.33, b: 5 }, { t: 'dmg', m: 1.8, b: 6 }, { t: 'knock', n: 2, b: 6 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self', b: 6 }],
    desc: '악! 종이 다섯 번 울린 것이다! 여섯 켜를 하늘까지 쌓아 두 손으로 받친다. 거품이 톡 터지면 와르르 무너지는 것이다! 둘레 2칸에 일곱 번 모두 280%, 두 칸 밀고 내 공격 12초 +35%다!' } });

// ── 다 빈치: 그린 사자가 종이에서 걸어 나온다
function lion(key, spr, hp) { K.pet(key, { size: key === 'dv_lion' ? 1.55 : 1.75, name: '태엽 사자', base: 'm_archer', sprite: spr, hp: hp, c: ['#d8a058', '#4c2c14', '#ffe0a0'], on: ['burn', 3, 1], rise: 'dv_step' }); }
lion('dv_lion', 'sk2_dv_lion', 1.2); lion('dv_lion2', 'sk2_dv_lion2', 1.6);
hero('davinci', { arch: 'beast', c: ['#d8a058', '#4c2c14', '#fff0d0'],
  base: { name: '걷는 그림', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'meteor', ic: 'dive', beats: [0.8, 1.2], eff: [{ t: 'dmg', m: 0.68, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 0.68, type: 'magic', stat: 'atk', b: 1 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 1 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'self', b: 1 }, { t: 'wPet', pet: 'dv_lion', n: 1, dur: 12, at: 'aim', k: 0.6, ka: 0.8, b: 1 }],
    desc: '허공에 그린 사자가 종이에서 걸어 나온다. 날틀에서 6칸 안 둘레 2칸에 불씨를 두 번, 모두 공격의 125%만큼 마법 피해와 화상 6초. 태엽 사자는 12초 동안 불씨 꽃을 쏜다. 내게 보호막 (공격의 100%).' },
  aw: { name: '공책을 통째로', tg: 'tile', area: 'r2', rng: [2, 6], side: 'enemy', fx: 'meteor', ic: 'dive', beats: [0.7, 1.05, 1.4, 2.1], eff: [{ t: 'dmg', m: 0.48, type: 'magic', stat: 'atk' }, { t: 'dmg', m: 0.48, type: 'magic', stat: 'atk', b: 1 }, { t: 'dmg', m: 0.48, type: 'magic', stat: 'atk', b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }, { t: 'dmg', m: 0.5, type: 'magic', stat: 'atk', b: 3 }, { t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 14, to: 'ally', r: 2, b: 3 }, { t: 'wPet', pet: 'dv_lion2', n: 1, dur: 14, at: 'aim', k: 0.6, ka: 0.9, b: 3 }],
    desc: '공책이 넘어가며 날개와 나사 날틀과 바퀴 북이 일어난다. 둘레 2칸에 네 번 모두 공격의 165%만큼 마법 피해, 화상 8초. 황금 갈기 사자가 가슴을 열어 둘레 2칸 아군에게 보호막 (120%), 14초 남아 쏜다.' } });

// ── 영우: 고래가 땅 밑을 헤엄치다 솟는다
function whale(key, spr, every, m, eff) { K.pet(key, { size: key === 'yw_whale' ? 1.4 : 1.6, name: '생각 고래', base: 'm_griffin', sprite: spr, bare: true, hp: 1.2, c: ['#58a8f0', '#14304c', '#f0fbff'], rise: 'yw_ring', pulse: { every: every, r: 1, eff: [{ t: 'dmg', m: m, type: 'magic' }].concat(eff), k: 'yw_leap', dur: 1.2 } }); }
whale('yw_whale', 'sk2_yw_whale', 5, 0.7, [{ t: 'status', s: 'wet', dur: 6 }]); whale('yw_whale2', 'sk2_yw_whale2', 4.2, 0.65, [{ t: 'status', s: 'wet', dur: 8 }]);
hero('youngu', { arch: 'beast', c: ['#58a8f0', '#14304c', '#f0fbff'],
  base: { name: '아, 하는 순간', tg: 'tile', area: 'r2', rng: [1, 6], side: 'enemy', fx: 'water', ic: 'wave', beats: [1.0], eff: [{ t: 'dmg', m: 1.65, type: 'magic' }, { t: 'status', s: 'wet', dur: 10 }, { t: 'knock', n: 1 }, { t: 'wPet', pet: 'yw_whale', n: 1, dur: 12, at: 'aim', k: 0.6, ka: 0.5 }],
    desc: '눈을 감으면 땅이 물처럼 출렁인다. 눈을 뜨는 순간 고래가 적 밑에서 솟는다. 6칸 안 둘레 2칸에 마법 185%, 10초 젖고 한 칸 밀린다. 고래는 12초 동안 땅 밑을 헤엄치며 두 번 더 솟는다.' },
  aw: { name: '바다만 한 생각', tg: 'tile', area: 'r2', rng: [1, 6], side: 'enemy', fx: 'water', ic: 'wave', beats: [0.9, 2.0], eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'status', s: 'wet', dur: 14 }, { t: 'dmg', m: 1.5, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'wPet', pet: 'yw_whale2', n: 1, dur: 14, at: 'aim', k: 0.6, ka: 0.5, b: 1 }],
    desc: '구름 그늘인 줄 알았던 것이 고래다. 꼬리가 먼저 솟고, 온몸이 떠올랐다 눕는다. 둘레 2칸에 두 번 모두 마법 245%, 14초 젖고 8초 느려지며 두 칸 밀린다. 고래는 14초 동안 세 번 더 솟는다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  [['sk2_bz_box', 0], ['sk2_bz_box2', 1]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#f0d0a0', glow: function (g) { A.halo(g, 46, 26, 20, '#b8ff80', 0.26); }, draw: function (g, pose, st) {      // 갈색 상자를 펼친 낮은 벽. 은박지 창, 빨대 안테나, 빙글 도는 손전등
    var C = '#c89458', D = '#94683a', L = '#e4bc84', T = '#d8e0e8', a = pose === 'atk', s = st || 0;
    if (pose === 'die') { P(g, V([8, 58, 22, 50, 42, 53, 56, 58, 40, 62]), C, 1, 0.8); P(g, V([26, 48, 40, 46, 44, 54, 28, 54]), D, 1, 0.6); return; }
    P(g, V([4, 42, 14, 36, 16, 58, 6, 60]), D, 1.4, 1); P(g, V([60, 42, 50, 36, 48, 58, 58, 60]), D, 1.4, 1); P(g, V([12, 38, 52, 38, 53, 60, 11, 60]), C, 3, 1.4); P(g, V([12, 38, 8, 30, 28, 32, 30, 38]), L, 1.4, 1); P(g, V([52, 38, 56, 30, 36, 32, 34, 38]), L, 1.4, 1);
    P(g, V([29, 38, 35, 38, 35, 60, 29, 60]), '#b0a078', 0, 0); P(g, el(21, 48, 5.6, 5.6), T, 1.4, 1); line(g, [18, 50, 23, 45], '#ffffff', 1.2); [['#e85050', 41], ['#50a0e8', 46]].forEach(function (b) { dot(g, b[1], 46, 2, b[0]); }); dot(g, 43.5, 52, 2, '#f0c040');
    line(g, [16, 32, 13, 14], '#f0f0f0', 1.7); line(g, [13, 14, 18, 9], '#e85050', 1.7); dot(g, 18, 9, 2, '#e85050'); if (q[1]) { P(g, V([4, 46, -1, 36, 9, 40]), T, 1, 0.8); P(g, V([60, 46, 65, 36, 55, 40]), T, 1, 0.8); }
    g.save(); g.translate(44, 29); g.rotate(a ? 0 : -0.3 + s * 0.25); P(g, V([-7, -3, 3, -3, 7, -5, 7, 5, 3, 3, -7, 3]), '#4c5870', 1, 0.8); dot(g, 7.4, 0, 3.4, '#e8ffc0'); if (a) { g.globalAlpha = 0.7; P(g, V([8, -4, 26, -10, 26, 10, 8, 4]), '#c8ff90', 0, 0, 0); g.globalAlpha = 1; } g.restore();
  } }); });
  [['sk2_dw_haetae', 0], ['sk2_dw_haetae2', 1]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#d8f4ff', glow: function (g) { A.halo(g, 32, 40, 24, '#80c8ff', 0.26); }, draw: function (g, pose, st) {      // 푸른 잿빛 몸에 곱슬 갈기와 꼬리, 이마의 작은 뿔, 목의 방울. 발밑에 물
    var C = '#6c98b8', L = '#a8cce0', M = q[1] ? '#58b8f0' : '#e8f4fc', D = '#3c607c', s = st === 1 ? 2.4 : st === 2 ? -2.4 : 0, a = pose === 'atk', i;
    if (pose === 'die') { P(g, B([10, 60, 16, 50, 34, 48, 50, 52, 54, 60, 32, 62]), C, 2, 1); dot(g, 46, 54, 2, D); return; }
    P(g, el(32, 60, 20, 3.6), '#58b0e0', 0.6, 0.6, 0);
    A.lean(g, pose, 0.14, function () {
      [[8, 34, 5], [6, 28, 4.6], [11, 26, 4.6], [13, 32, 4.4]].forEach(function (c) { P(g, el(c[0], c[1], c[2], c[2]), M, 1.2, 0.8); });
      [[18, 48, -s], [25, 49, s], [37, 49, -s], [43, 47, s]].forEach(function (c, i) { P(g, cap(c[0], c[1], c[0] + c[2], 57, 3.4), i % 2 ? C : D, 1, 0.8); P(g, el(c[0] + c[2] + 1, 59, 4, 2.6), L, 0.8, 0.6); });
      P(g, B([12, 42, 16, 34, 30, 33, 44, 34, 48, 42, 44, 51, 28, 53, 14, 50]), C, 3, 1.4); for (i = 0; i < 3; i++) P(g, el(20 + i * 8, 40 + (i % 2) * 3, 2.8, 2), L, 0, 0.4, 0);
      [[33, 24], [32, 32], [36, 39], [43, 41], [39, 16], [47, 13]].forEach(function (c) { P(g, el(c[0], c[1], 5.4, 5.2), M, 1.4, 1); });
      P(g, B([38, 28, 41, 19, 50, 17, 58, 21, 61, 28, 58, 34, 48, 37, 40, 35]), C, 2.4, 1.2); P(g, B([51, 27, 60, 25, 62, 30, 58, 34, 51, 33]), L, 1.2, 1); dot(g, 61, 27, 1.7, '#203040'); dot(g, 51, 24, 3, '#ffffff'); dot(g, 52, 24, 1.7, '#203040'); if (a) P(g, V([52, 32, 60, 31, 58, 36, 53, 36]), '#d85860', 0.4, 0.4); else line(g, [53, 32, 57, 33, 60, 31], '#203040', 1.2);
      P(g, V([46, 18, 48, 6, 52, 16]), '#f0d890', 1, 0.8); P(g, el(42, 45, 3.4, 3.6), '#f0c040', 1, 0.8); dot(g, 42, 47, 1, '#50380c');
    });
  } }); });
  A.add('sk2_cs_shield', { g: 'pet', rim: '#ffd8a0', draw: function (g, pose, st) {      // 무릎까지 가리는 네모난 붉은 방패와 짧은 칼, 볏 달린 투구. 얼굴은 그늘
    var R = '#c83428', D = '#7c1c18', G = '#e8b850', S = '#b8bcc8', N = '#2c1c1c', s = st === 1 ? 2 : st === 2 ? -2 : 0, a = pose === 'atk';
    if (pose === 'die') { P(g, V([12, 60, 18, 48, 44, 50, 50, 60]), R, 2, 1); P(g, el(26, 54, 5, 5), S, 1, 0.8); return; }
    A.lean(g, pose, 0.1, function () {
      P(g, cap(27, 46, 26 - s, 57, 3), D, 1, 0.8); P(g, cap(36, 46, 37 + s, 57, 3), D, 1, 0.8); P(g, V([22, 25, 42, 25, 43, 46, 21, 46]), D, 2, 1); [25, 31, 37].forEach(function (x) { P(g, V([x - 2.4, 44, x + 2.4, 44, x + 2, 51, x - 2, 51]), '#8c5c34', 0.6, 0.6); });
      P(g, V([20, 6, 24, 0, 40, 0, 43, 8, 38, 6, 26, 6]), R, 1.4, 1); P(g, B([22, 16, 24, 7, 32, 5, 41, 8, 42, 17, 40, 24, 25, 24]), S, 2.4, 1.2); P(g, V([31, 14, 42, 14, 41, 22, 32, 22]), N, 0, 0, 0); dot(g, 35, 17, 1, '#ffe0a0'); dot(g, 39, 17, 1, '#ffe0a0'); P(g, V([22, 15, 42, 13, 42, 15.4, 22, 17]), G, 0.6, 0.6);
      P(g, a ? V([44, 34, 63, 32, 63, 35, 44, 37]) : V([46, 32, 49, 15, 52, 16, 49, 33]), S, 0.6, 1); P(g, cap(41, 28, a ? 45 : 47, a ? 35 : 34, 2.6), D, 0.8, 0.6);
      P(g, V([14, 27, 37, 26, 39, 30, 38, 55, 16, 56, 13, 52]), R, 3.4, 1.4); g.strokeStyle = G; g.lineWidth = 1.7; g.strokeRect(17, 30, 18, 22); P(g, el(26, 41, 4.4, 4.4), G, 1.4, 1); line(g, [26, 31, 26, 36], G, 1.4); line(g, [26, 46, 26, 51], G, 1.4);
    });
  } });
  [['sk2_dv_lion', 0], ['sk2_dv_lion2', 1]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#ffe0a8', glow: function (g) { A.halo(g, 40, 28, 24, '#ffd060', q[1] ? 0.4 : 0.24); }, draw: function (g, pose, st) {      // 나무판과 놋쇠 못으로 만든 사자. 어깨의 큰 톱니, 가슴의 여닫이문
    var C = '#e0ac68', D = '#a87440', L = '#ffdca4', G = '#ffd860', M = q[1] ? '#ffd850' : '#d09050', s = st === 1 ? 2 : st === 2 ? -2 : 0, a = pose === 'atk' || pose === 'cast', i, nod = st ? (st - 1.5) * 1.6 : 0;
    if (pose === 'die') { P(g, V([10, 60, 14, 48, 40, 50, 52, 56, 54, 61]), C, 2, 1); P(g, el(24, 50, 6, 6), G, 1, 0.8); return; }
    line(g, [12, 40, 5, 32, 7, 22], D, 2.4); P(g, el(7, 20, 4, 4.6), M, 1, 0.8);
    [[16, 47, -s], [23, 48, s], [38, 48, -s], [44, 47, s]].forEach(function (c, i) { P(g, V([c[0] - 3, c[1], c[0] + 3, c[1], c[0] + 2.4 + c[2], 57, c[0] - 2.4 + c[2], 57]), i % 2 ? C : D, 1, 0.8); P(g, V([c[0] - 4 + c[2], 57, c[0] + 5 + c[2], 57, c[0] + 5 + c[2], 61, c[0] - 4 + c[2], 61]), L, 0.8, 0.6); dot(g, c[0], c[1] + 3, 1.1, G); });
    P(g, V([10, 38, 14, 33, 44, 32, 49, 38, 47, 50, 13, 51]), C, 3, 1.4); line(g, [12, 39, 47, 38], D, 1); line(g, [12, 45, 47, 44], D, 1);
    g.save(); g.translate(20, 40); g.rotate((st || 0) * 0.26); for (i = 0; i < 8; i++) { g.save(); g.rotate(i * Math.PI / 4); P(g, V([-1.8, -9.6, 1.8, -9.6, 1.8, -6, -1.8, -6]), G, 0.4, 0.4); g.restore(); } g.restore(); P(g, el(20, 40, 7, 7), G, 1.4, 1); dot(g, 20, 40, 2.4, D);
    if (a) { P(g, V([34, 37, 30, 35, 30, 49, 34, 48]), L, 0.8, 0.8); P(g, V([35, 36, 45, 36, 45, 48, 35, 48]), '#5c2c10', 0.4, 0.4); P(g, el(41, 42, 5, 5), '#ff8030', 0, 0, 0); dot(g, 42, 42, 2.8, '#ffe890'); } else { P(g, V([35, 36, 45, 36, 45, 48, 35, 48]), L, 1, 0.8); dot(g, 43, 42, 1.1, D); }
    g.save(); g.translate(0, nod); for (i = 0; i < 11; i++) { var b = i / 11 * Math.PI * 2; g.save(); g.translate(47, 23); g.rotate(b); P(g, V([7, -3.4, 15, -2, 16.4, 0, 15, 2, 7, 3.4]), i % 2 ? M : D, 0.8, 0.8); g.restore(); }
    P(g, V([39, 17, 45, 13, 54, 15, 61, 22, 61, 28, 54, 32, 43, 32, 39, 27]), C, 2, 1.2); P(g, V([52, 23, 61, 23, 61, 28, 53, 29]), L, 1, 0.8); dot(g, 60, 23.6, 1.5, '#30180c'); dot(g, 50, 21, 2, G); dot(g, 50, 21, 0.9, '#30180c'); line(g, [51, 30, 58, 29], '#30180c', 1); g.restore();
  } }); });
  [['sk2_yw_whale', 0], ['sk2_yw_whale2', 1]].forEach(function (q) { A.add(q[0], { g: 'pet', rim: '#d0f0ff', draw: function (g, pose, st) {      // 등만 땅 위로 드러난 고래. 둘레로 물결. 칠 때는 꼬리를 세운다
    var C = '#3878c0', L = '#78b8f0', W0 = '#f0f8ff', s = st === 1 ? 1.4 : st === 2 ? -1.4 : 0, a = pose === 'atk' || pose === 'cast';
    if (pose === 'die') { P(g, el(32, 58, 16, 4), '#58b0e8', 0.4, 0.4, 0); return; }
    P(g, el(32, 54, 28, 7), '#58a8e0', 0.4, 0.6, 0); P(g, el(32, 54, 21, 4.6), '#2c68a8', 0, 0, 0);
    g.save(); g.beginPath(); g.rect(-4, -10, 72, 64); g.clip(); g.translate(0, s);
    P(g, V([8, 58, 8, 44, a ? 6 : 4, a ? 32 : 40, a ? -1 : -2, a ? 22 : 35, 9, a ? 27 : 37, a ? 18 : 15, a ? 20 : 35, 13, a ? 34 : 42, 16, 58]), C, 1.6, 1); P(g, B([16, 58, 20, 44, 34, 36, 50, 39, 59, 48, 60, 58]), C, 3, 1.4); P(g, B([40, 58, 48, 49, 58, 50, 61, 58]), W0, 0.6, 0.6); P(g, V([28, 40, 32, 31, 37, 39]), C, 1, 0.8); dot(g, 49, 47, 1.7, '#ffffff'); dot(g, 49.6, 47, 1, '#102840'); line(g, [26, 45, 36, 41], L, 1.4);
    if (q[1]) { line(g, [38, 35, 38, 24], '#c8f0ff', 2); line(g, [38, 24, 32, 20], '#c8f0ff', 1.6); line(g, [38, 24, 44, 20], '#c8f0ff', 1.6); }
    g.restore(); line(g, [6, 55 + s, 14, 53, 22, 55], W0, 1.3); line(g, [42, 55, 50, 53 + s, 58, 55], W0, 1.3);
  } }); });
})();
if (typeof document === 'undefined' && !Q.b) return;
var b0 = Q.b, kind = b0.kind, sg = b0.sg, pts = b0.pts, poly = b0.poly, ell = b0.ell, disc = b0.disc, bf = b0.bf, pk = b0.pk, dk = b0.dk, lim = b0.lim, sil = b0.sil, kn = b0.kn, put = b0.put, star4 = b0.star4, con = b0.con, marks = b0.marks, mid = b0.mid, pals = b0.pals, bits = b0.bits, trail = b0.trail, at = b0.at, volt = b0.volt, zig = b0.zig, puffs = b0.puffs, st = b0.st, hs = b0.hs, u01 = b0.u01, out = b0.out, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, W = '#ffffff', X = b0.X, U = b0.U;
function reg(id, big, o) { K.reg(id, big, o); }
function two(id, fn) { fn(id, false, DS.SKILLS[DS.wiUlt(id, false)].beats); fn(id, true, DS.SKILLS[DS.wiUlt(id, true)].beats); }

// ── 둘째 마당의 작은 도우미 (그림은 영웅마다 제 조각으로 그린다. 조로 구역은 쓰지 않는다) ──
function e5fx(c, k, o) { var p = c.fx(k, o); if (p) (c.e5p || (c.e5p = [])).push(p); return p; }      // 끊길 때 함께 거둘 조각
function e5Q(c, n) { var Q = []; c.hits(function (x, y) { Q.push([x, y]); }, n || 8); return Q; }
function e5end(c, col, k) { c.flash(W, 0.1).wash(col, 0.09, 0.6); [0.2, 0.38, 0.55].forEach(function (d, j) { c.at(d, function (c2) { if (!c.e5Cut) c2.shake((k || 0.24) - 0.07 * j); }); }); }      // 끝내기 뒤에 잦아드는 흔들림
function e5cut(c) { c.e5Cut = true; (c.e5p || []).forEach(function (p) { if (p) p.t = p.dur; }); }

// ── 영웅마다의 끝내기 (서로 닮지 않게: 불 회오리 · 비눗방울 · 올가미 · 풀빛 빛줄기 · 메아리 · 내리꽂히는 창 · 설계도 · 땅 가르기 · 무지개 · 꽃과 달 · 얼음 조각) ──
function e5top(V, y) { return max(90, y - V.cam.y + 40); }
kind('sj_twist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 상디: 불 회오리가 화면 위까지 감겨 오르고, 바닥에는 불꽃의 고리가 퍼진다
  var G = K.G; if (!G) return; var t = V.calmN ? 0 : f * p.dur, top = e5top(V, y) * G.out(f * 3.5), e = sg(f, 0.55, 1), N = V.lite ? 5 : 8, i, j, r, b, T, R, M = V.lite ? 6 : 12;
  g.save(); g.globalAlpha = 1;
  G.pillar(g, x, y + 8, 12 + 12 * e, top, SJ.o, 0.5 * (1 - e));
  g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < N; i++) { r = (16 + i * 4) * (1 + 1.3 * out(e)); T = []; for (j = 0; j <= 14; j++) { b = t * 12 * (1.2 - i * 0.05) + i * 1.7 + j / 14 * 4.2; T.push([x + cos(b) * r, y + 6 - i / (N - 1) * top + sin(b) * r * 0.34]); }
    g.globalAlpha = (1 - e) * 0.3; bf(g, SJ.r, T, function (v) { return 9 * sin(PI * v); }); g.globalAlpha = (1 - e) * 0.85; bf(g, i % 2 ? SJ.y : SJ.o, T, function (v) { return 4 * sin(PI * v); }); g.globalAlpha = 1 - e; bf(g, SJ.hot, T, function (v) { return 1.2 * sin(PI * v); }); }
  g.restore(); g.globalAlpha = 1;
  R = 20 + out(f) * (p.big ? 78 : 58);
  for (i = 0; i < M; i++) { b = i / M * PI * 2 + 0.2; G.fire(g, x + cos(b) * R, y + 8 + sin(b) * R * 0.55, 10, 24 * G.env(f, 0.1, 0.6), t * 1.4 + 1, i, 1 - f); }
  G.ring(g, x, y + 6, R, SJ.o, (1 - f) * 0.8, { w: 3, sq: 0.55 });
  if (f < 0.15) G.glow(g, x, y, 40, W, (1 - f / 0.15) * 0.4);
  g.restore(); g.globalAlpha = 1;
} });
kind('pb_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 스폰지밥: 비눗방울이 화면 위까지 떠올라 하나씩 톡 터지고, 얇은 고리 하나가 화면 끝까지 퍼진다
  var G = K.G; if (!G) return; var t = G.t(V, time), i, n = G.n(V, p.big ? 18 : 12), u, q, bx, by, r, top = e5top(V, y), k = G.u01(f * 1.6);
  g.save(); g.globalAlpha = 1;
  G.ring(g, x, y + 6, 20 + out(k) * 150, PB.so, (1 - k) * 0.7, { w: 2.4, sq: 0.55 }); G.ring(g, x, y + 6, 14 + out(k) * 90, PB.ch, (1 - k) * 0.6, { w: 3, sq: 0.55 });
  if (f < 0.18) G.glow(g, x, y, 44, PB.so, (1 - f / 0.18) * 0.5);
  for (i = 0; i < n; i++) {
    u = G.u01((f - hs(i, 3) * 0.32) / 0.62); if (!(u > 0) || u >= 1) continue; r = 5 + 8 * hs(i, 9); bx = x + (hs(i, 5) - 0.5) * 156 + sin(t * 2 + i) * 4; by = y + 4 - u * (2 - u) * top * (0.35 + 0.6 * hs(i, 7));
    if (u < 0.82) { G.glow(g, bx, by, r * 1.5, '#a8e0ff', 0.3); G.ring(g, bx, by, r, '#c8f0ff', 0.9, { w: 1.2, sq: 1 }); G.glow(g, bx - r * 0.35, by - r * 0.35, r * 0.4, W, 0.9); G.glow(g, bx + r * 0.3, by + r * 0.35, r * 0.3, '#ffb0e0', 0.5); }
    else { q = (u - 0.82) / 0.18; G.flare(g, bx, by, r * 1.8 * (1 - q) + 2, W, 1 - q, i); G.ring(g, bx, by, r * (1 + q * 0.8), W, (1 - q) * 0.8, { w: 1, sq: 1, core: false }); }
  }
  g.restore(); g.globalAlpha = 1;
} });
kind('wy_loop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 우디: 커다란 올가미가 휙 조여들고, 달려온 길을 따라 흙먼지가 줄지어 일어난다
  var G = K.G; if (!G) return; var u = G.u01(f / 0.28), R = 76 - 60 * G.back(u), a = 1 - sg(f, 0.45, 0.8), i, q, b, C = cos(p.a), S = sin(p.a);
  g.save();
  for (i = 0; i < 5; i++) { q = G.u01((f - i * 0.07) / 0.85); if (q > 0) { g.globalAlpha = 1; G.puff(g, x - C * i * 24, y + 6 - S * i * 24, q, i + 2, '#e8d4a8', 0.45, { n: 5, r: 20, s: 9, flat: 1 }); } }
  g.globalAlpha = a; g.translate(x, y + 2); g.scale(1, 0.55);
  [['#38200c', 5.4], [p.big ? WY.sn : '#c89c58', 3.4], [WY.rope, 1.4]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); });
  g.setLineDash([3, 5]); g.strokeStyle = '#7c5428'; g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.setLineDash([]);
  g.restore(); g.globalAlpha = 1;
  if (u >= 1) { q = G.u01((f - 0.28) / 0.4); G.ring(g, x, y + 2, 16 + out(q) * 70, p.big ? WY.snL : WY.rope, (1 - q) * 0.9, { w: 3, sq: 0.55 }); for (i = 0; i < 6; i++) { b = i / 6 * PI * 2 + 0.4; G.flare(g, x + cos(b) * (18 + out(q) * 34), y - 4 + sin(b) * (18 + out(q) * 34) * 0.55, 10 * (1 - q) + 1, i % 2 ? W : WY.rope, 1 - q, b); } }
  g.globalAlpha = 1;
} });
kind('bz_laser', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 버즈: 내려앉은 자리에서 풀빛 빛줄기가 화면 끝까지 뻗어 천천히 돈다. 각성은 열 줄이 되고, 네 갈래 별의 고리가 화면 끝까지 퍼진다
  var G = K.G; if (!G) return; var t = V.calmN ? 0 : f * p.dur, i, b, len = 170 * G.out(f * 3), a = (1 - f) * (1 - f), n = V.lite ? 4 : p.big ? 10 : 6, R;
  g.save(); g.globalAlpha = 1;
  for (i = 0; i < n; i++) { b = t * 0.7 + i / n * PI * 2 + 0.3; G.beam(g, x, y, x + cos(b) * len, y + sin(b) * len * 0.6, (p.big ? 3 : 2.4) * (1 - f) + 0.5, i % 2 ? BZ.y : BZ.g, a, t + i); }
  G.ring(g, x, y + 6, 14 + out(f) * 130, BZ.g, (1 - f) * 0.8, { w: 3, sq: 0.55 }); G.ring(g, x, y + 6, 10 + out(f) * 70, BZ.y, (1 - f) * 0.6, { w: 2, sq: 0.55 });
  if (p.big) { R = 24 + out(f) * 140; for (i = 0; i < (V.lite ? 8 : 16); i++) { b = i / 16 * PI * 2 - t * 0.5; G.flare(g, x + cos(b) * R, y + sin(b) * R * 0.6, (9 + 5 * (i % 2)) * (1 - f) + 1, i % 2 ? BZ.y : BZ.g, 1 - f, b + t * 3); } G.glow(g, x, y - 6, 60 * (1 - f), BZ.g, 0.5 * (1 - f)); }
  if (f < 0.18) G.glow(g, x, y, 40, W, (1 - f / 0.18) * 0.4);
  if (!V.lite) G.debris(g, x, y + 6, f, 5, BZ.c, { n: 9, r: 60, h: 30, s: 3.6, dark: BZ.d });
  g.restore(); g.globalAlpha = 1;
} });
kind('js_ring', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 제시: 화음이 커다란 메아리 호가 되어 화면 끝까지 겹겹이 퍼진다
  var G = K.G; if (!G) return; var k, u, r, pass, ox = x - cos(p.a) * 54, oy = y - sin(p.a) * 54 - 6;
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (k = 0; k < (V.lite ? 3 : 5); k++) { u = G.u01(f * 1.25 - k * 0.1); if (!(u > 0) || u >= 1) continue; r = 24 + out(u) * 190;
    for (pass = 0; pass < 3; pass++) { g.strokeStyle = pass === 2 ? W : RIB[k % 3]; g.globalAlpha = sin(PI * u) * (pass === 0 ? 0.22 : pass === 1 ? 0.8 : 0.85); g.lineWidth = (pass === 0 ? 11 : pass === 1 ? 4.4 : 1.4) * (1 - u * 0.5); g.beginPath(); g.arc(ox, oy, r, p.a - 0.95, p.a + 0.95); g.stroke(); } }
  g.restore(); g.globalAlpha = 1;
  if (f < 0.3) G.flare(g, x, y - 6, 30 * (1 - f / 0.3) + 4, JS.y, 1 - f / 0.3, 0.4);
  g.globalAlpha = 1;
} });
kind('cs_pila', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 카이사르: 금빛 창이 하늘에서 줄지어 내리꽂혀 길 위에 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, i, n = V.lite ? 6 : 13, u, q, tx, ty, C = cos(p.a), S = sin(p.a), s = C < -0.3 ? -1 : 1, fo = 1 - sg(f, 0.72, 1), d;
  g.save(); g.globalAlpha = 1;
  var vk = V.k || 2, sky = V.cam.y + 58 / vk, sa = G.env(G.u01(el / 1.0), 0.12, 0.55), sw = (V.W || 390) / vk, gr;      // 8.9.37 하늘이 금빛으로 열리고 빛살이 창과 같은 기울기로 내려온다
  if (sa > 0) { g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(0, sky, 0, sky + 130); gr.addColorStop(0, 'rgba(255,214,110,0)'); gr.addColorStop(0.14, 'rgba(255,214,110,0.55)'); gr.addColorStop(0.45, 'rgba(255,170,70,0.2)'); gr.addColorStop(1, 'rgba(255,150,60,0)'); g.globalAlpha = sa; g.fillStyle = gr; g.fillRect(V.cam.x - 10, sky, sw + 20, 130); g.restore(); g.globalAlpha = 1;
    for (i = 0; i < (V.lite ? 4 : 8); i++) { var bx0 = V.cam.x + (i + 0.5) / 8 * sw + (hs(i, 6) - 0.5) * 12, bl = 70 + 50 * hs(i, 8); G.streak(g, bx0 - s * bl * 0.43, sky, bx0, sky + bl, 1.6 + 1.6 * hs(i, 2), i % 2 ? CS.y : CS.lit, sa * 0.3); } }
  q = G.u01((el - 0.5) / 1.0); if (q > 0 && q < 1) for (i = 0; i < (V.lite ? 3 : 6); i++) G.dust(g, x + C * (12 + i * p.D / 6), y + 10 + S * (12 + i * p.D / 6), G.u01(q * 1.2 - i * 0.04), i + 3, (1 - q * q) * 0.6, 0);
  for (i = 0; i < n; i++) {
    d = 16 + i * (p.D - 14) / (n - 1); tx = x + C * d - S * (hs(i, 3) - 0.5) * 34; ty = y + 6 + S * d + C * (hs(i, 3) - 0.5) * 34; u = G.u01((el - i * 0.05) / 0.22); if (!(u > 0)) continue;
    if (u < 1) { q = 1 - u * u; G.streak(g, tx - s * (30 + 60 * q), ty - 70 - 150 * q, tx - s * 30 * q, ty - 70 * q, 2.2, CS.y, 0.9); g.save(); g.translate(tx - s * 30 * q, ty - 70 * q); g.rotate(Math.atan2(70, s * 30)); g.translate(-36, 0); csSpear(g, 24); g.restore(); }
    else { q = G.u01((el - i * 0.05 - 0.22) / 0.3); var wob = V.calmN ? 0 : sin((el - i * 0.05) * 46) * 0.16 * (1 - G.u01((el - i * 0.05 - 0.22) / 0.7)); g.save(); g.globalAlpha = fo; g.translate(tx, ty); g.rotate(Math.atan2(70, s * 30) + wob); g.translate(-36, 0); csSpear(g, 24); g.restore(); g.globalAlpha = 1;
      G.glow(g, tx, ty, 9, CS.y, fo * 0.5); if (q < 1) { G.flare(g, tx, ty, 14 * (1 - q) + 2, CS.lit, 1 - q, 0.3); G.ring(g, tx, ty + 2, 4 + q * 20, CS.y, (1 - q) * 0.9, { w: 1.6 }); if (!V.lite) G.sparks(g, tx, ty, q, i, CS.lit, { n: 5, r: 18, up: 0.6, len: 5 }); } }
  }
  g.restore(); g.globalAlpha = 1;
} });
kind('dv_gear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 다 빈치: 금빛 설계도가 바닥에 그려진다. 원과 네모, 눈금, 맞물려 도는 톱니
  var G = K.G; if (!G) return; var t = V.calmN ? 0 : f * p.dur, R = (p.big ? 84 : 62) * G.out(f * 2.6), a = G.env(f, 0.06, 0.5), pass, i, b, rot = t * 0.9;
  g.save(); g.translate(x, y + 5); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (pass = 0; pass < 2; pass++) {
    g.strokeStyle = pass ? DV.y : DV.g; g.globalAlpha = a * (pass ? 0.8 : 0.22); g.lineWidth = pass ? 1.3 : 5;      // 8.9.37 사자를 덮던 가운데 줄들을 걷고 바깥의 톱니 고리 둘만 남겼다
    g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.moveTo(R * 1.24, 0); g.arc(0, 0, R * 1.24, 0, PI * 2);
    for (i = 0; i < 18; i++) { b = rot + i / 18 * PI * 2; g.moveTo(cos(b) * R * 1.02, sin(b) * R * 1.02); g.lineTo(cos(b + 0.06) * R * 1.16, sin(b + 0.06) * R * 1.16); }
    g.stroke();
  }
  g.restore(); g.globalAlpha = 1;
  if (!V.lite) G.embers(g, x, y + 6, R * 2, 40, G.t(V, time), 6, DV.y, 10, a);
  g.globalAlpha = 1;
} });
kind('mr_quake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 모리: 발뒤꿈치가 꽂힌 자리에서 푸른 금이 사방으로 달려 나가고, 구름이 둥글게 밀려난다
  var G = K.G; if (!G) return; var i, b, len = (p.big ? 120 : 84) * G.out(f * 4), a = 1 - sg(f, 0.35, 1), n = p.big ? 7 : 5, q, e = sg(f, 0.18, 0.5);
  g.save(); g.globalAlpha = 1;
  if (p.big) { var top = e5top(V, y), T = [], j, am; for (j = 0; j <= 22; j++) { am = (4 + 26 * f) * (j / 22); T.push([x + sin(j * 0.62 - f * 9) * am, y + 4 - j / 22 * top]); }      // 8.9.36 내리꽂힌 길을 따라 푸른 용꼬리가 풀려 오르며 흩어진다
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - e) * 0.3; bf(g, MR.b, T, function (v) { return 15 * (1 - v * 0.6); }); g.globalAlpha = (1 - e) * 0.9; bf(g, MR.b, T, function (v) { return 7 * (1 - v * 0.6); }); g.globalAlpha = 1 - e; bf(g, W, T, function (v) { return 2.2 * (1 - v * 0.6); });
    g.globalAlpha = (1 - e) * 0.9; g.fillStyle = MR.lit; for (j = 2; j < 22; j += 2) { g.beginPath(); g.moveTo(T[j][0] - 6, T[j][1] + 3); g.lineTo(T[j][0], T[j][1] - 7); g.lineTo(T[j][0] + 6, T[j][1] + 3); g.fill(); } g.restore(); g.globalAlpha = 1; }
  for (i = 0; i < n; i++) { b = i / n * PI * 2 + 0.45; G.bolt(g, x, y + 6, x + cos(b) * len, y + 6 + sin(b) * len * 0.55, MR.b, a, i + 2, { jit: 5, segs: 6, w: 2.2 * (1 - f * 0.6), fork: 1 }); }
  G.ring(g, x, y + 6, 12 + out(f) * (p.big ? 110 : 76), MR.lit, (1 - f) * 0.8, { w: 3, sq: 0.55 });
  if (f < 0.16) G.glow(g, x, y, 36, W, (1 - f / 0.16) * 0.4);
  g.restore(); g.globalAlpha = 1;
} });
kind('yw_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 영우: 고래가 뿜은 물줄기가 화면 위까지 솟아 우산처럼 떨어지고, 그 위로 무지개가 선다
  var G = K.G; if (!G) return; var i, u, px, py, e = sg(f, 0.5, 1), top = e5top(V, y) * (p.big ? 1 : 0.6), a = G.env(f, 0.22, 0.4), n = G.n(V, p.big ? 18 : 12), RB = ['#ff6868', '#ffb050', '#fff070', '#78e088', '#68b8ff', '#a888f0'];
  g.save(); g.globalAlpha = 1;
  G.pillar(g, x, y + 8, (p.big ? 12 : 8) * (1 + e * 0.4), top * G.out(f * 4.5), YW.l, (1 - e) * 0.85);
  for (i = 0; i < n; i++) { u = G.u01((f - 0.06 - hs(i, 1) * 0.22) / 0.66); if (!(u > 0) || u >= 1) continue; px = x + (hs(i, 3) - 0.5) * 2 * (p.big ? 96 : 66) * u; py = y + 6 - (p.big ? 150 : 100) * 4 * u * (1 - u) * (0.55 + 0.45 * hs(i, 5)); G.glow(g, px, py, 8, YW.l, (1 - u) * 0.5); G.glow(g, px, py, 3.6, YW.w, 1 - u * u); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.lineWidth = 3.4;
  for (i = 0; i < 6; i++) { g.strokeStyle = RB[i]; g.globalAlpha = a * 0.42; g.beginPath(); g.arc(x, y + 8, (p.big ? 92 : 66) - i * 3.2, PI, PI + PI * G.out(f * 2.4)); g.stroke(); }
  g.restore(); g.globalAlpha = 1;
  G.ring(g, x, y + 6, 14 + out(f) * (p.big ? 120 : 84), YW.w, (1 - f) * 0.75, { w: 2.6, sq: 0.55 });
  g.restore(); g.globalAlpha = 1;
} });
kind('go_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고니: 붉은 꽃 한 송이가 판 위에 크게 핀다. 각성은 보름달이 떠올라 밤하늘에 별이 켜진다
  var G = K.G; if (!G) return; var i, b, o = G.back(G.u01(f / 0.3)), a = p.big ? 1 - sg(f, 0.5, 1) : 1 - sg(f, 0.24, 0.62), t = G.t(V, time), L, w;
  g.save(); g.globalAlpha = 1;
  if (p.big) { var my = y - 34 - G.out(f * 2) * 56, en = G.env(f, 0.1, 0.4), sx = V.cam.x + 6, sy = V.cam.y + 62 / (V.k || 2);
    var ng = g.createLinearGradient(0, V.cam.y, 0, V.cam.y + (V.H || 844) / (V.k || 2)); ng.addColorStop(0, '#060820'); ng.addColorStop(0.55, '#141848'); ng.addColorStop(1, 'rgba(20,24,72,0)'); g.globalAlpha = G.env(f, 0.08, 0.6) * 0.62; g.fillStyle = ng; g.fillRect(V.cam.x - 20, V.cam.y - 20, (V.W || 390) / (V.k || 2) + 40, (V.H || 844) / (V.k || 2) + 40); g.globalAlpha = 1;      // 8.9.37 밤이 위에서부터 내려온다
    G.glow(g, x, my, 110, GO.moon, en * 0.4);
    g.globalAlpha = en; g.fillStyle = '#d8c070'; g.beginPath(); g.arc(x, my, 27, 0, PI * 2); g.fill(); g.fillStyle = GO.moon; g.beginPath(); g.arc(x - 1.5, my - 1.5, 25, 0, PI * 2); g.fill(); g.fillStyle = '#ead78e'; [[-9, -6, 6], [8, 4, 8], [-4, 11, 4], [11, -11, 3.4]].forEach(function (c) { g.beginPath(); g.arc(x + c[0], my + c[1], c[2], 0, PI * 2); g.fill(); }); g.globalAlpha = 1; G.glow(g, x - 8, my - 9, 16, W, en * 0.6);
    for (i = 0; i < (V.lite ? 7 : 14); i++) G.flare(g, sx + hs(i, 2) * 160, sy + hs(i, 4) * (my - sy + 60), 3 + 6 * Math.abs(sin(t * 3 + i * 1.7)), i % 3 ? W : GO.y, en * 0.9, i); }
  g.translate(x, y + 4); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter';
  if (!p.big) { g.globalCompositeOperation = 'source-over'; g.lineJoin = 'round';      // 8.9.37 붉은 꽃을 화면 너비만큼 크게, 또렷한 세 겹으로: 검붉은 바깥 잎과 먹 테, 붉은 잎, 분홍 심지, 금빛 꽃술
    for (L = 0; L < 3; L++) { w = [34, 24, 9][L] * o; g.fillStyle = [GO.bk, GO.r, '#ffb4bc'][L]; g.globalAlpha = a * [0.92, 0.96, 0.9][L];
      for (i = 0; i < 5; i++) { b = i / 5 * PI * 2 - PI / 2 + f * 0.4; var l2 = [86, 74, 44][L] * o, ax = cos(b), ay = sin(b); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(ax * l2 * 0.3 - ay * w, ay * l2 * 0.3 + ax * w, ax * l2 * 0.8 - ay * w, ay * l2 * 0.8 + ax * w, ax * l2, ay * l2); g.bezierCurveTo(ax * l2 * 0.8 + ay * w, ay * l2 * 0.8 - ax * w, ax * l2 * 0.3 + ay * w, ay * l2 * 0.3 - ax * w, 0, 0); g.fill(); if (!L) { g.strokeStyle = GO.ink; g.lineWidth = 2.4; g.stroke(); } } }
    g.globalAlpha = a; for (i = 0; i < 10; i++) { b = i / 10 * PI * 2 + f; g.fillStyle = GO.y; g.beginPath(); g.arc(cos(b) * 15 * o, sin(b) * 15 * o, 2.6, 0, PI * 2); g.fill(); } g.fillStyle = '#b87818'; g.beginPath(); g.arc(0, 0, 9 * o, 0, PI * 2); g.fill(); g.fillStyle = GO.y; g.beginPath(); g.arc(-1, -1.5, 7 * o, 0, PI * 2); g.fill(); }
  else for (L = 0; L < 3; L++) { w = [22, 15, 6][L] * o; g.fillStyle = p.big ? [GO.y, GO.moon, W][L] : [GO.bk, GO.r, '#ffb0b8'][L]; g.globalAlpha = a * (p.big ? [0.3, 0.45, 0.6] : [0.55, 0.8, 0.9])[L];
    for (i = 0; i < 5; i++) { b = i / 5 * PI * 2 - PI / 2 + f * 0.5; var len = [58, 50, 30][L] * o, cx = cos(b), cy = sin(b); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(cx * len * 0.5 - cy * w, cy * len * 0.5 + cx * w, cx * len, cy * len); g.quadraticCurveTo(cx * len * 0.5 + cy * w, cy * len * 0.5 - cx * w, 0, 0); g.fill(); } }
  g.restore(); g.globalAlpha = 1;
  G.glow(g, x, y + 2, 14 * o, GO.y, a); G.ring(g, x, y + 6, 16 + out(f) * 110, p.big ? GO.moon : GO.r, (1 - f) * 0.7, { w: 2.6, sq: 0.55 });
  if (!p.big) { G.ring(g, x, y + 6, 10 + out(G.u01(f * 1.5)) * 170, '#ff8090', (1 - G.u01(f * 1.5)) * 0.8, { w: 4, sq: 0.55 }); }
  g.globalAlpha = 1;
} });
kind('ag_shard', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아귀: 굳었던 판이 유리처럼 깨져 조각이 날아간다 (각성은 검붉은 조각과 금빛 기둥)
  var G = K.G; if (!G) return; var i, b, d, px, py, sz, a = 1 - sg(f, 0.7, 1), n = G.n(V, 14), e = sg(f, 0.5, 1), C = p.big ? ['#3c0c1c', AG.red, AG.y] : [AG.ice, AG.cold, W];
  g.save(); g.globalAlpha = 1;
  if (p.big) { var hk = G.back(G.u01(f / 0.25)), ha = G.env(f, 0.08, 0.5), fi;      // 8.9.36 그림자 손이 위에서 덮어 누른다: 손바닥과 다섯 손가락의 그림자, 금빛 테가 한 번 죈다
    G.ring(g, x, y + 6, 70 - 40 * G.out(f * 2), AG.y, ha * 0.9, { w: 2.6, sq: 0.6 }); G.ring(g, x, y + 6, 78 - 40 * G.out(f * 2), AG.red, ha * 0.5, { w: 4, sq: 0.6, core: false }); }
  for (i = 0; i < 6; i++) { b = i / 6 * PI * 2 + 0.3; G.bolt(g, x, y, x + cos(b) * 70 * out(f * 5), y + sin(b) * 70 * out(f * 5) * 0.6, p.big ? AG.y : W, 1 - sg(f, 0.1, 0.4), i + 5, { jit: 4, segs: 5, w: 1.2, fork: 0 }); }
  for (i = 0; i < n; i++) {
    b = hs(i, 1) * PI * 2; d = (26 + hs(i, 2) * 84) * out(f); px = x + cos(b) * d; py = y - 6 + sin(b) * d * 0.6 - 34 * 4 * f * (1 - f) * hs(i, 4); sz = (4 + 6 * hs(i, 6)) * (1 - f * 0.35);
    g.save(); g.translate(px, py); g.rotate(f * (3 + 5 * hs(i, 5)) * (i % 2 ? 1 : -1)); g.globalAlpha = a;
    g.fillStyle = C[0]; g.beginPath(); g.moveTo(-sz, sz * 0.8); g.lineTo(sz * 0.3, -sz * 1.2); g.lineTo(sz * 1.1, sz * 0.5); g.fill();
    g.fillStyle = C[1]; g.beginPath(); g.moveTo(-sz * 0.8, sz * 0.6); g.lineTo(sz * 0.3, -sz); g.lineTo(sz * 0.5, sz * 0.4); g.fill();
    g.fillStyle = C[2]; g.globalAlpha = a * 0.85; g.beginPath(); g.moveTo(-sz * 0.6, sz * 0.4); g.lineTo(sz * 0.25, -sz * 0.85); g.lineTo(-sz * 0.1, sz * 0.3); g.fill(); g.restore();
    if (i % 3 === 0) G.flare(g, px, py, sz * 1.5 * Math.abs(sin(f * 14 + i)), p.big ? AG.y : W, a * 0.9, i);
  }
  G.ring(g, x, y + 6, 14 + out(f) * 100, p.big ? AG.y : AG.cold, (1 - f) * 0.7, { w: 2.6, sq: 0.55 });
  g.restore(); g.globalAlpha = 1;
} });

// ───────── 우디 ─────────
var WY = { ink: '#38200c', wood: '#c08848', woodL: '#e8bc78', rope: '#f0d8a0', red: '#d84838', hat: '#8c5828', dust: '#e0cc98', foe: '#34285c', foeL: '#a890d8', sn: '#78b048', snL: '#c8e080', b: '#4878c8' };
// 8.9.34 다시 그림: 주인공은 나무 말과 올가미다. 말은 나뭇결과 둥근 명암, 도는 바퀴살, 나부끼는 붉은 갈기. 올가미는 세 겹으로 감은 밧줄. 탄 사람은 그리지 않고 안장 위의 모자만 둔다
function wyLin(g, y0, y1, A) { var q = g.createLinearGradient(0, y0, 0, y1); A.forEach(function (c, n) { q.addColorStop(n / (A.length - 1), c); }); return q; }
function toyhorse(g, t, o) {      // 바퀴 달린 나무 말 (앞이 +x, 발밑이 y 14). o: { w 나무 셋 · m 갈기 셋 · sd 안장 셋 · hat 안장 위의 모자 }
  o = o || {}; var W3 = o.w || ['#f4cc8c', '#c89050', '#8a5a26'], M3 = o.m || ['#ff8068', '#d03c30', '#8c1c14'], i; g.lineJoin = 'round';
  function fin(C, lw) { g.lineWidth = lw || 2.4; g.strokeStyle = WY.ink; g.stroke(); g.fillStyle = C; g.fill(); }
  g.save(); g.translate(-21, -14); g.rotate(sin(t) * 0.25); [[WY.ink, 5], [M3[1], 3.4], [M3[0], 1.2]].forEach(function (m) { bf(g, m[0], [[0, 0], [-9, 4], [-12, 15]], function (v) { return m[1] * (1 - v * 0.5); }); }); g.restore();      // 꼬리
  [[-14, -8, -16], [12, -8, 14]].forEach(function (q) { pts(g, [[q[0] - 3, q[1]], [q[0] + 3, q[1]], [q[2] + 2.4, 6], [q[2] - 2.4, 6]]); fin(wyLin(g, -8, 6, W3), 2); });
  pts(g, [[-23, 6], [23, 6], [23, 9.6], [-23, 9.6]]); fin(wyLin(g, 6, 9.6, ['#e8bc78', '#946430']), 2);
  [-16, 16].forEach(function (q) { var gr = g.createRadialGradient(q - 1.5, 9.5, 0.5, q, 11, 5.4); gr.addColorStop(0, '#ff9078'); gr.addColorStop(0.6, '#d03c30'); gr.addColorStop(1, '#7c1410'); ell(g, q, 11, 5.2, 5.2); fin(gr, 2);
    g.save(); g.translate(q, 11); g.rotate(t); g.strokeStyle = '#5c1410'; g.lineWidth = 1; for (i = 0; i < 3; i++) { g.rotate(PI / 3); g.beginPath(); g.moveTo(-4, 0); g.lineTo(4, 0); g.stroke(); } g.restore(); disc(g, '#f0c850', q, 11, 1.6); });
  g.beginPath(); g.moveTo(-22, -14); g.bezierCurveTo(-20, -24, 12, -23, 18, -18); g.bezierCurveTo(21, -10, 14, -5, 0, -5); g.bezierCurveTo(-12, -5, -22, -5, -22, -14); g.closePath(); fin(wyLin(g, -23, -5, W3), 2.8);
  g.strokeStyle = 'rgba(110,70,26,0.55)'; g.lineWidth = 0.8; [-19, -16, -12.5].forEach(function (yy, k) { g.beginPath(); g.moveTo(-18 + k * 2, yy + 5); g.quadraticCurveTo(-2, yy + 2 + k, 14 - k * 2, yy + 5.5); g.stroke(); });
  pts(g, [[10, -17], [21, -37], [29, -37], [41, -27], [38, -21], [28, -24], [21, -8]]); fin(wyLin(g, -37, -8, W3), 2.6);
  g.fillStyle = 'rgba(255,255,255,0.4)'; pts(g, [[21, -35], [28, -35.4], [37, -28], [28, -31]]); g.fill();
  [[20, -38, 13, -35, 8, -20, 14, -18], [24, -38, 19, -39, 15, -30, 19, -27]].forEach(function (q, k) { pts(g, [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]], [q[6], q[7]]]); fin(wyLin(g, -39, -18, M3), 1.6); });      // 갈기
  pts(g, [[27, -38], [30, -44], [32, -37]]); fin('#c89050', 1.6); disc(g, WY.ink, 30, -31, 1.8); disc(g, '#ffffff', 30.6, -31.6, 0.6); bf(g, '#5c3818', [[24, -28], [38, -23]], 0.8); disc(g, '#f0c850', 33, -25, 1.3);
  pts(g, [[-10, -24], [6, -24], [7, -14], [-11, -14]]); fin(wyLin(g, -24, -14, o.sd || ['#80a8f0', '#4878c8', '#284c90']), 1.8); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-8, -22.6, 12, 1.2);      // 안장
  if (o.hat === false) return;
  g.save(); g.translate(-2, -25); g.rotate(-0.12 + sin(t * 0.5) * 0.06);      // 안장 위의 모자
  g.beginPath(); g.ellipse(0, 0, 13, 3.4, 0, 0, PI * 2); fin(wyLin(g, -3.4, 3.4, ['#b07a40', '#6c4420']), 2); pts(g, [[-7, -1], [-5.4, -10], [-1.5, -8], [2, -10.4], [6, -10], [7.4, -1]]); fin(wyLin(g, -10, -1, ['#c08a4c', '#7c4e26']), 2); g.fillStyle = '#d84838'; g.fillRect(-7, -3.6, 14.4, 2); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-5, -9, 3, 5); g.restore();
}
function wyRope(g, P, w) { bf(g, WY.ink, P, w + 1.1); bf(g, '#b88848', P, w); bf(g, WY.rope, P.map(function (q) { return [q[0], q[1] - w * 0.35]; }), w * 0.38); }
function wyLoop(g, cx, cy, rx, ry, rot) { [[WY.ink, 4.6], ['#b88848', 3], [WY.rope, 1.1]].forEach(function (m, k) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.ellipse(cx, cy - (k === 2 ? 0.7 : 0), rx, ry, rot, 0, PI * 2); g.stroke(); }); g.setLineDash([2, 4]); g.strokeStyle = '#7c5428'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(cx, cy, rx, ry, rot, 0, PI * 2); g.stroke(); g.setLineDash([]); }
kind('wy_ride', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 안장 위에서 빙빙 돈 올가미가 한 덩어리를 조이고, 말 뒤로 줄줄이 끌려온다
  var G = K.G; if (!G) return; var el = f * p.dur, t = V.calmN ? 0 : el, u = X.ease(sg(el, 0.2, p.t1)), D = -8 + u * p.D, C = cos(p.a), S = sin(p.a), X1 = x + C * D, Y1 = y + 2 + S * D - Math.abs(sin(t * 12)) * 3 * (1 - sg(el, p.t1, p.t1 + 0.1)), a = min(1, f * 9) * (1 - sg(f, 0.88, 1)), th = sg(el, p.t0 - 0.18, p.t0), rear = sin(PI * sg(el, p.t1 - 0.05, p.t1 + 0.35)), i, s = p.s, hx = X1 + s * 2, hy = Y1 - 38, lag = max(0, D - 34) * th, KX = x + C * (10 + lag), KY = y + 4 + S * (10 + lag), mv = u > 0.02 && u < 0.98;
  g.save(); g.globalAlpha = a;
  if (th < 1) { wyRope(g, [[hx, hy + 8], [hx + s * 5 + s * th * 20, hy - 12 + th * 26]], 0.9); wyLoop(g, hx + s * th * 26, hy - 20 + th * 28, 20, 7, sin(t * 16) * 0.3); if (!V.lite) { g.globalAlpha = a * 0.25; wyLoop(g, hx + s * th * 26, hy - 20 + th * 28, 20, 7, sin(t * 16 - 0.5) * 0.3); g.globalAlpha = a; } }
  else { wyRope(g, [[KX, KY - 8], [(KX + hx) / 2, (KY + hy) / 2 + 10 * (1 - u)], [hx, hy + 8]], 1);
    for (i = 0; i < p.n; i++) put(g, KX + (i - (p.n - 1) / 2) * 11, KY + (i % 2) * 6 - Math.abs(sin(t * 15 + i)) * 3, 0.9, 0.9, sin(t * 11 + i * 2) * 0.5, function () { g.globalAlpha = a * 0.85; sil(g, [['p', [[-6, 8], [-6, -5], [6, -5], [6, 8]]], ['d', 0, -10, 5, 5.4], ['l', [[-5, -3], [-12, 2]], 2], ['l', [[5, -3], [12, 3]], 2]], WY.foe, WY.foeL, 1); });
    g.globalAlpha = a; wyLoop(g, KX, KY, 10 + p.n * 5, 6, 0);
    if (mv) for (i = 0; i < 3; i++) G.dust(g, KX - C * (16 + i * 12), KY + 6 - S * (16 + i * 12), ((t * 2.4 + i / 3) % 1), i + 3, a * 0.7 * (1 - ((t * 2.4 + i / 3) % 1)), 0); }
  if (mv && !V.lite) { g.globalAlpha = 1; for (i = -1; i <= 1; i++) G.streak(g, X1 - C * (52 + 8 * i), Y1 - 16 + i * 9 - S * 52, X1 - C * 26, Y1 - 16 + i * 9 - S * 26, 1, WY.rope, 0.5 * a); }
  G.shadow(g, X1, Y1 + 10, 22, 0.3 * a);
  put(g, X1, Y1, s, 1, -rear * 0.5, function () { g.globalAlpha = a; toyhorse(g, t * 18); });
  g.restore(); g.globalAlpha = 1;
} });
// 바닥: 달리는 만큼 두 줄의 바퀴 자국이 패고, 끝난 자리에는 눌린 흙과 자국이 남아 천천히 옅어진다
kind('wy_track', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), u = X.ease(sg(el, 0.2, p.t1)), D = 6 + u * p.D, C = cos(p.a), S = sin(p.a), i, d, o = G.out(el / 0.3), ue = tr.end != null ? V.gclk - tr.end : -1;
  g.save(); g.globalAlpha = fo * o * 0.5;
  [-1, 1].forEach(function (k) { bf(g, WY.rope, [[x - S * k * 13, y + 6 + C * k * 13], [x + C * (p.D + 8) - S * k * 13, y + 6 + S * (p.D + 8) + C * k * 13]], 0.5); });      // 달릴 길의 가는 두 줄
  g.globalAlpha = fo * 0.7; [-1, 1].forEach(function (k) { var A = [x - S * k * 6, y + 9 + C * k * 6], Z = [x + C * D - S * k * 6, y + 9 + S * D + C * k * 6]; bf(g, '#241408', [A, Z], 1.5); g.globalAlpha = fo * 0.35; bf(g, '#e8d4a4', [[A[0], A[1] + 1.2], [Z[0], Z[1] + 1.2]], 0.5); g.globalAlpha = fo * 0.7; });
  for (i = 0; i < 6; i++) { d = 12 + i * 15; if (d < D) { g.globalAlpha = fo * 0.55; g.fillStyle = '#241408'; g.beginPath(); g.ellipse(x + C * d, y + 9 + S * d, 2.6, 1.3, p.a, 0, PI * 2); g.fill(); } }
  if (ue >= 0) { g.globalAlpha = fo; G.soft(g, x + C * p.D, y + 6 + S * p.D, 70, '#20140a', 0.7, 0.6); G.embers(g, x + C * p.D, y + 8 + S * p.D, 70, 26, G.t(V, time), 3, WY.rope, G.n(V, 7), 0.8 * (1 - G.u01(ue / 2))); }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 장난감 별이 핑 돌고 밧줄빛 고리가 퍼진다
kind('wy_bonk', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, i, px, py, b, r, a = 1 - sg(f, 0.55, 1); if (!G) return; g.save();
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 - 8; g.globalAlpha = 1; G.ring(g, px, py + 14, 4 + out(f) * (p.big ? 22 : 15), WY.rope, (1 - f) * 0.9, { w: 2 });
    for (i = 0; i < 3; i++) { b = f * 7 + i * 2.09 + j; r = (p.big ? 12 : 9) * G.back(G.u01(f / 0.25)); g.globalAlpha = a; star4(g, WY.ink, px + cos(b) * r, py + sin(b) * r * 0.45, 4.6); star4(g, i === 1 ? '#ff8068' : '#ffd858', px + cos(b) * r, py + sin(b) * r * 0.45, 3.4); star4(g, '#ffffff', px + cos(b) * r, py + sin(b) * r * 0.45, 1.3); }
    g.globalAlpha = 1; if (!V.lite) G.debris(g, px, py + 14, f, p.i * 3 + j, WY.wood, { n: 3, r: 16, h: 12, s: 2, dark: '#6c4420' }); }
  g.restore(); g.globalAlpha = 1;
} });
kind('wy_boot', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.36 다시 그림: 장화를 거꾸로 탁탁 털자 헝겊 뱀이 스르르 나와 덩어리를 감아 조인다. 뱀은 등이 밝고 배가 어두운 둥근 몸에 기운 헝겊 조각과 바늘땀, 장화는 가죽의 윤과 굽
  var G = K.G, el = f * p.dur, a = min(1, f * 9) * min(1, (1 - f) * 5), tap = V.calmN ? 0 : Math.abs(sin(el * 15)) * 7 * (1 - sg(el, 0.4, 0.5)), u = X.ease(sg(el, 0.3, p.go - 0.12)), sq = X.ease(sg(el, p.go - 0.12, p.go)), bx = x - p.s * 36, by = y - 46 - tap, P = [], i, m = 34, gr;
  for (i = 0; i <= m; i++) { var v = i / m, w = v * u * 1.02, b = -2.4 + w * PI * 4.6, r = (38 - w * 6) * (1 - sq * 0.36); if (w < 0.16) { var z = w / 0.16; P.push([bx + 4 + (x + cos(-2.4) * r - bx - 4) * z, by + 18 + (y + 4 + sin(-2.4) * r * 0.55 - by - 18) * z]); } else P.push([x + cos(b - 0.8) * r, y + 8 - (w - 0.16) * 22 + sin(b - 0.8) * r * 0.55]); }
  g.save();
  if (u > 0.03) { g.globalAlpha = a; var W1 = function (v) { return 7 * Math.min(1, v * 5) * (0.6 + 0.4 * v) + 0.4; }, up = function (d) { return P.map(function (q) { return [q[0], q[1] - d]; }); };
    if (G) { g.globalAlpha = 1; G.soft(g, x, y + 12, 50, '#000000', 0.3 * a, 0.4); g.globalAlpha = a; }
    bf(g, WY.ink, P, function (v) { return W1(v) + 1.8; }); bf(g, '#3c6c1c', P, W1); bf(g, WY.sn, up(1.2), function (v) { return W1(v) * 0.74; }); bf(g, WY.snL, up(2.6), function (v) { return W1(v) * 0.3; }); bf(g, '#f0ffc8', up(3.4), function (v) { return W1(v) * 0.08; });
    for (i = 3; i < m; i += 3) { var q = P[i], n = P[i + 1] || q, c = Math.atan2(n[1] - q[1], n[0] - q[0]); put(g, q[0], q[1] - 0.6, 1, 1, c, function () { g.globalAlpha = a; g.fillStyle = WY.ink; g.fillRect(-3.8, -3.8, 7.6, 7.6); gr = g.createLinearGradient(0, -3, 0, 3); gr.addColorStop(0, i % 2 ? '#e4f4a4' : '#ff7868'); gr.addColorStop(1, i % 2 ? '#9cb858' : '#b82c24'); g.fillStyle = gr; g.fillRect(-3, -3, 6, 6); g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 0.6; g.setLineDash([1.2, 1.2]); g.strokeRect(-2.2, -2.2, 4.4, 4.4); g.setLineDash([]); }); }
    var h = P[m], h2 = P[m - 2]; put(g, h[0], h[1], h[0] < h2[0] ? -1 : 1, 1, 0, function () { g.globalAlpha = a; ell(g, 3, 0, 9, 7); g.lineWidth = 2.4; g.strokeStyle = WY.ink; g.stroke(); gr = g.createRadialGradient(0, -3, 1, 3, 0, 9.4); gr.addColorStop(0, '#d8f09c'); gr.addColorStop(0.55, WY.sn); gr.addColorStop(1, '#3c6c1c'); g.fillStyle = gr; g.fill(); disc(g, WY.ink, 6, -4, 3.6); disc(g, W, 6, -4, 3); disc(g, WY.ink, 7, -4, 1.5); disc(g, W, 7.5, -4.6, 0.5); bf(g, WY.ink, [[11, 1], [17, 2], [20, -1]], 1.5); bf(g, '#ff5c4c', [[11, 1], [17, 2], [20, -1]], 0.8); bf(g, '#ff5c4c', [[17, 2], [20, 5]], 0.8); bf(g, WY.ink, [[4, 4], [9, 4.6]], 0.6); });
    if (G && sq > 0 && sq < 1) { g.globalAlpha = 1; G.ring(g, x, y + 4, 44 * (1 - sq * 0.36), WY.snL, sin(PI * sq) * 0.8, { w: 2.4, sq: 0.55 }); } }
  put(g, bx, by, p.s, -1, 0.2, function () { g.globalAlpha = a; g.lineJoin = 'round'; pts(g, [[-8, -20], [7, -20], [7, 2], [18, 6], [19, 13], [-8, 13]]); g.lineWidth = 2.8; g.strokeStyle = WY.ink; g.stroke(); gr = g.createLinearGradient(-8, 0, 19, 0); gr.addColorStop(0, '#c08a4c'); gr.addColorStop(0.45, WY.hat); gr.addColorStop(1, '#5c3414'); g.fillStyle = gr; g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(-6, -18, 2.4, 28); pts(g, [[-9, -23], [8, -23], [8, -18], [-9, -18]]); g.lineWidth = 2; g.stroke(); g.fillStyle = wyLin(g, -23, -18, ['#fff0c0', WY.woodL]); g.fill();
    g.fillStyle = WY.ink; g.fillRect(-9, 10.4, 29, 3.6); g.fillStyle = '#3c2410'; g.fillRect(-8, 11, 27, 2.4); g.strokeStyle = 'rgba(255,240,200,0.8)'; g.lineWidth = 0.6; g.setLineDash([1.6, 1.6]); g.beginPath(); g.moveTo(7, -16); g.lineTo(7, 1); g.lineTo(16, 5); g.stroke(); g.setLineDash([]); });
  g.restore(); g.globalAlpha = 1;
} });
// 8.9.32 잔손질: 달릴 길이 먼저 깔리고, 올가미가 걸릴 때와 부딪칠 때 불티와 나뭇조각이 튄다. 끝에는 흙먼지가 크게 일어 천천히 걷힌다
// 끝내기: 나무 기찻길이 둥글게 척척 놓이고, 장난감 기차가 칙칙폭폭 적들 둘레를 돈다. 연기는 하트와 별로 피어오른다
function wyBox(g, x, y, b, L, w, h, C, lift) {      // 땅 위의 상자 하나 (b 는 보는 쪽): 옆면 둘과 윗면
  var ca = cos(b), sa = sin(b), q = [[L, w], [L, -w], [-L, -w], [-L, w]].map(function (o) { return [x + ca * o[0] - sa * o[1], y + (sa * o[0] + ca * o[1]) * 0.6 - (lift || 0)]; }), i, F = []; for (i = 0; i < 4; i++) { var A = q[i], B = q[(i + 1) % 4]; if (A[0] > B[0] ? 1 : 0) F.push([A, B]); } g.lineJoin = 'round'; g.strokeStyle = WY.ink; g.lineWidth = 2;
  F.sort(function (m, n) { return m[0][1] + m[1][1] - n[0][1] - n[1][1]; }).forEach(function (e) { pts(g, [e[0], e[1], [e[1][0], e[1][1] - h], [e[0][0], e[0][1] - h]]); g.stroke(); var dx = Math.abs(e[0][0] - e[1][0]), dy = Math.abs(e[0][1] - e[1][1]); g.fillStyle = dx > dy * 1.6 ? C[1] : C[2]; g.fill(); }); pts(g, q.map(function (o) { return [o[0], o[1] - h]; })); g.stroke(); g.fillStyle = C[0]; g.fill(); return q; }
kind('a2wy_rail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.3) / 1.3), R = p.R, n = 40, i, on = el / 0.55 * n, k; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 1.9, '#20140a', 1, 0.6); G.soft(g, x, y, R * 1.5, '#20140a', 0.8, 0.6); G.glow(g, x, y, R * 1.1, '#ffc878', 0.35, 0.58);
  for (i = 0; i < n && i < on; i++) { var b = i / n * PI * 2 - PI / 2, u = G.back(u01(on - i) * 1), c = cos(b), s = sin(b), w = 8.5 * u, px = x + c * R, py = y + s * R * 0.6; bf(g, WY.ink, [[px - c * w, py - s * w * 0.6], [px + c * w, py + s * w * 0.6]], 3); bf(g, i % 2 ? '#a06c38' : '#b88048', [[px - c * (w - 1), py - s * (w - 1) * 0.6 - 0.6], [px + c * (w - 1), py + s * (w - 1) * 0.6 - 0.6]], 1.9); }
  var P = PI * 2 * min(1, on / n); [-4.6, 4.6].forEach(function (o) { [[3, '#1c2430'], [1.6, '#8c9cb0'], [0.6, '#f0f6ff']].forEach(function (m) { g.strokeStyle = m[1]; g.lineWidth = m[0]; g.beginPath(); g.ellipse(x, y - 1.4, R + o, (R + o) * 0.6, 0, -PI / 2, -PI / 2 + P); g.stroke(); }); }); g.restore();
} });
kind('a2wy_train', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el * 6) * (1 - u01((el - p.dur + 0.5) / 0.5)), R = p.R, t = V.calmN ? el * 0.5 : el, hd = -PI / 2 + 0.3 + t * 3.1 * (1 - 0.35 * u01(el / p.dur)), i, L = [], CC = [['#ff7860', '#d8402c', '#8c1c12'], ['#7cb0ff', '#3c74d0', '#1c3c80'], ['#ffe070', '#e0a828', '#94680c'], ['#90e088', '#48a848', '#1c6424'], ['#ff9cc8', '#d85c94', '#8c2c58']], n = p.big ? 5 : 4; y += 5;
  for (i = 0; i < n; i++) { var b = hd - i * 0.36; L.push([x + cos(b) * R, y + sin(b) * R * 0.6, b + PI / 2, i]); }
  g.save(); g.globalAlpha *= a; for (i = 0; i < 12; i++) { var q = ((t * 1.3 + i / 12) % 1), b0a = hd - q * 0.9 * 1.2, sx = x + cos(b0a) * R, sy = y + sin(b0a) * R * 0.6 - 30 - q * 62; G.soft(g, sx + sin(q * 6 + i) * 5, sy, 5 + 13 * q, '#fff8ec', (1 - q) * 0.9); if (i % 4 === 0) { g.globalAlpha = a * (1 - q); star4(g, WY.ink, sx, sy, 7.4 * (1 - q * 0.4)); star4(g, i % 8 ? '#ffd858' : '#ff8068', sx, sy, 6 * (1 - q * 0.4)); g.globalAlpha = a; } }
  L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var C = CC[o[3]], b = o[2], bob = Math.abs(sin(t * 17 + o[3])) * 1.2, k; G.shadow(g, o[0], o[1], 15, 0.5); for (k = -1; k <= 1; k += 2) { [-1, 1].forEach(function (z) { var wx = o[0] + cos(b) * 7 * k - sin(b) * 6.5 * z, wy = o[1] + (sin(b) * 7 * k + cos(b) * 6.5 * z) * 0.6 - 2; disc(g, WY.ink, wx, wy, 4, 3.6); disc(g, '#f0c850', wx, wy, 2.6, 2.4); disc(g, WY.ink, wx, wy, 0.9); }); } wyBox(g, o[0], o[1], b, 11, 6, o[3] ? 11 : 8, C, 4 + bob);
    if (!o[3]) { var fx0 = o[0] + cos(b) * 6, fy0 = o[1] + sin(b) * 3.6, bx0 = o[0] - cos(b) * 6, by0 = o[1] - sin(b) * 3.6; wyBox(g, bx0, by0, b, 5, 6, 12, ['#ffb090', '#e05838', '#982818'], 12 + bob); wyBox(g, bx0, by0, b, 6.6, 7.4, 2.4, ['#5c88d8', '#3c5ca8', '#1c3468'], 24 + bob); disc(g, WY.ink, fx0, fy0 - 14 - bob, 4.4, 3.4); g.fillStyle = WY.ink; g.fillRect(fx0 - 4.4, fy0 - 27 - bob, 8.8, 13); g.fillStyle = '#3c4450'; g.fillRect(fx0 - 3.2, fy0 - 27 - bob, 6.4, 13); g.fillStyle = '#98a8bc'; g.fillRect(fx0 - 2.4, fy0 - 27 - bob, 1.6, 13); disc(g, WY.ink, fx0, fy0 - 27 - bob, 6, 3); disc(g, '#f0c850', fx0, fy0 - 27.6 - bob, 4.8, 2.1); disc(g, WY.ink, fx0, fy0 - 27.6 - bob, 2.8, 1.1); G.glow(g, o[0] + cos(b) * 13, o[1] + sin(b) * 8 - 8, 15, '#fff0a0', 0.9); G.flare(g, o[0] + cos(b) * 13, o[1] + sin(b) * 8 - 8, 11, W, 0.9, 0.2); }
    else { for (k = 0; k < 3; k++) { var ex = o[0] + cos(b) * (k - 1) * 6, ey = o[1] + sin(b) * (k - 1) * 3.6 - 16 - bob; disc(g, WY.ink, ex, ey - 1, 4.2); disc(g, CC[(o[3] + k + 1) % 5][1], ex, ey - 1, 3.2); disc(g, CC[(o[3] + k + 1) % 5][0], ex - 0.8, ey - 2, 1.7); } } });
  g.restore(); g.globalAlpha = 1;
} });
// 뒤에 서는 판자 마을: 색칠한 나무판의 해와 붉은 바위산, 선인장이 무대 그림처럼 하나씩 벌떡 일어선다
kind('a2wy_set', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 0.9) / 0.9), by = min(y - p.R * 0.6 - 12, (p.cy == null ? 1e6 : p.cy * 16 + 8 - 30)), cx0 = S.x + S.w / 2, i, t = V.calmN ? 0 : el; g.save(); g.globalAlpha *= a; var gr = g.createLinearGradient(0, S.y, 0, by + 30); gr.addColorStop(0, '#3c68c0d0'); gr.addColorStop(0.5, '#ff9c58b0'); gr.addColorStop(1, '#ffd88800'); g.save(); g.globalAlpha = a * u01(el * 4) * 0.9; g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, by + 34 - S.y); g.restore();
  function up(T, px, py, fn) { var u = G.back(u01((el - T) / 0.3)); if (el < T) return; g.save(); g.translate(px, py); g.scale(1, max(0.02, u)); g.rotate(sin(t * 3 + px) * 0.012); fn(); g.restore(); }
  function slab(P, C, hi) { g.save(); g.translate(1.5, 3); poly(g, WY.ink, P); g.restore(); pts(g, P); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = WY.ink; g.stroke(); g.fillStyle = C; g.fill(); g.save(); g.clip(); g.strokeStyle = hi; g.lineWidth = 1; g.globalAlpha *= 0.5; for (var k = -140; k < 20; k += 9) { g.beginPath(); g.moveTo(-90, k); g.quadraticCurveTo(0, k + 4, 90, k - 2); g.stroke(); } g.restore(); }
  (function () { var k = u01((el - 0.1) / 0.5), lx = cx0 + 12 + 4 * sin(t * 2), ly = by - 58, Rr = 42 * G.back(k), C = [], H = [], j; if (k <= 0) return; function rope(Q, w) { bf(g, WY.ink, Q, w + 1.3); bf(g, '#e8c078', Q, w); for (var m = 1; m < Q.length; m++) { var A = Q[m - 1], B = Q[m], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.sqrt(dx * dx + dy * dy) || 1; bf(g, '#9c6830', [[(A[0] + B[0]) / 2 - dy / l * w - dx * 0.2, (A[1] + B[1]) / 2 + dx / l * w - dy * 0.2], [(A[0] + B[0]) / 2 + dy / l * w + dx * 0.2, (A[1] + B[1]) / 2 - dx / l * w + dy * 0.2]], 0.5); } }      // 머리 위에서 빙빙 도는 커다란 올가미
    for (j = 0; j <= 48; j++) { var b = j / 48 * PI * 2; C.push([lx + cos(b) * Rr + 3 * sin(b * 3 - t * 9), ly + sin(b) * Rr * 0.34 + 4.5 * sin(b * 2 - t * 9)]); } var kn = C[Math.floor(((t * 1.5) % 1) * 48)]; for (j = 0; j <= 14; j++) { var v = j / 14; H.push([kn[0] + (cx0 - 30 - kn[0]) * v + 9 * sin(v * PI), kn[1] + (by + 6 - kn[1]) * v]); } rope(H, 1.8); rope(C, 2.3); dk(g, WY.ink, '#c88c40', kn[0], kn[1], 4.4, 4.4, 1.6); if (!V.calmN) for (j = 1; j < 5; j++) { var q = C[(Math.floor(((t * 1.5) % 1) * 48) + 48 - j * 4) % 48]; G.glow(g, q[0], q[1], 8 - j, WY.hot || '#fff0b0', 0.5 - j * 0.1); } })();
  up(0.22, cx0 - 46, by + 8, function () { slab([[-50, 6], [-42, -28], [-32, -34], [-26, -62], [6, -64], [12, -40], [28, -36], [42, 6]], '#c8542c', '#ff9468'); poly(g, '#ffffff30', [[-26, -60], [-14, -60], [-22, -4], [-36, -4]]); });
  up(0.3, cx0 + 62, by + 8, function () { slab([[-34, 6], [-28, -24], [-20, -46], [14, -46], [20, -20], [36, 6]], '#a8401c', '#e87848'); });
  [[-74, 0.36, 0.8], [30, 0.44, 1], [84, 0.5, 0.72]].forEach(function (o) { up(o[1], cx0 + o[0], by + 14, function () { g.scale(o[2], o[2]); [[WY.ink, 1.8], ['#2c7c3c', 0], ['#58b858', -3]].forEach(function (m) { var w = 6 + m[1]; bf(g, m[0], [[0, 4], [0, -44]], w); disc(g, m[0], 0, -44, w, w); bf(g, m[0], [[0, -16], [-15, -18], [-15, -32]], w * 0.66); disc(g, m[0], -15, -32, w * 0.66); bf(g, m[0], [[0, -24], [14, -26], [14, -38]], w * 0.66); disc(g, m[0], 14, -38, w * 0.66); }); }); }); g.restore();
} });
two('woody', function (id, big, B) { reg(id, big, { motion: big ? '묶어 놓고 장화 속 뱀 쏟기' : '올가미로 묶어 말로 끌고 가기',
  cast: function (c) { con(c); c.dim(B[B.length - 1] + (big ? 0.7 : 0.15)).castPose(WY.rope).sfx('whirl').fx('wy_ride', { x: c.o[0], y: c.o[1], a: c.a0, s: c.s0, D: 98, n: 4, t0: B[0], t1: B[1], dur: B[1] + 0.5 }); K.G.buzz(c, 16);
    c.wy = { }; e5fx(c, 'wy_track', { x: c.o[0], y: c.o[1], a: c.a0, D: 98, t1: B[1], track: c.wy, dur: B[B.length - 1] + 2.5 });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '꽉 잡아!' : '이리 와!', s: c.s0, dur: 0.9 });
    [0.3, 0.45, 0.6, 0.75, 0.9].forEach(function (t) { if (t < B[1]) c.at(t, function () { c.sfx('step'); }); }); if (big) c.at(B[1] + 0.2, function () { if (c.e5Cut) return; c.sfx('open').fx('wy_boot', { x: c.o[0] + cos(c.a0) * 4.6, y: c.o[1] + sin(c.a0) * 4.6, s: c.s0, go: B[2] - B[1] - 0.2, dur: B[2] - B[1] + 0.35 }); }); },
  cancel: function (c) { if (c.wy) c.wy.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    var ex = c.o[0] + cos(c.a0) * (big ? 4.6 : 5.6), ey = c.o[1] + sin(c.a0) * (big ? 4.6 : 5.6);
    if (L) { e5fx(c, 'a2wy_set', { lo: !big, cy: c.uy, x: ex, y: ey, R: big ? 74 : 64, dur: 4 }); e5fx(c, 'a2wy_rail', { x: ex, y: ey, R: big ? 74 : 64, dur: 4.5 }); e5fx(c, 'a2wy_train', { x: ex, y: ey, R: big ? 74 : 64, big: big, dur: 3.9 }); c.sfx('hf_whip'); [0.5, 1, 1.5, 2].forEach(function (t) { c.at(t, function (c2) { if (!c.e5Cut) c2.sfx(t === 0.5 ? 'hf_note' : 'step'); }); }); e5fx(c, 'wy_loop', { x: ex, y: ey, a: c.a0, big: big, dur: 1.5 }); if (c.wy) c.wy.end = c.V.gclk; }
    c.boom(i ? 'slam' : 'hook').shake(L ? (big ? 0.38 : 0.32) : 0.16).stop(L ? 0.07 : 0.03); c.hits(function (x, y) { bits(c, x, y, [WY.dust, WY.rope], 4); }, 6);
    var Q = e5Q(c); if (Q.length) e5fx(c, 'wy_bonk', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.7 : 0.5 }); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (L) { c.fx('shock', { x: ex, y: ey, r0: 8, r: 44, w: 4, c: big ? WY.snL : WY.rope, dust: WY.dust, dur: 0.42 }); c.light(c.cx, c.cy, 38, WY.woodL, 0.4, 0.3); e5end(c, WY.rope, 0.22); } } }); });

// ───────── 버즈 ─────────
var BZ = { ink: '#3c2410', c: '#c89458', d: '#94683a', l: '#e8c490', foil: '#d8e4ec', g: '#b0ff70', p: '#8858c0', y: '#fff0a0', tape: '#c8b888', fire: '#ff9040' };
// 8.9.34 다시 그림: 주인공은 종이 상자 우주선이다. 골판지의 골과 둥근 명암, 은박지 창의 비침, 색 단추, 테이프의 윤. 분사구의 불은 제 빛깔로 빛난다. 날개는 은박의 결
function ship(g, t, wing, G) {
  var i, gr; g.lineJoin = 'round';
  function fin(C, lw) { g.lineWidth = lw || 2.6; g.strokeStyle = BZ.ink; g.stroke(); g.fillStyle = C; g.fill(); }
  function hz(x0, x1, A) { var q = g.createLinearGradient(x0, 0, x1, 0); A.forEach(function (c, n) { q.addColorStop(n / (A.length - 1), c); }); return q; }
  if (wing) [-1, 1].forEach(function (s) { pts(g, [[s * 13, -8], [s * 44, 6], [s * 42, 13], [s * 13, 8]]); fin(hz(s * 13, s * 44, ['#f4f8fc', '#b8c8d8', '#eef4fa', '#8c9cb0']), 2.2); g.strokeStyle = 'rgba(90,110,130,0.6)'; g.lineWidth = 0.7; for (i = 1; i < 4; i++) { g.beginPath(); g.moveTo(s * (13 + i * 7.5), -8 + i * 3.4); g.lineTo(s * (13 + i * 7.5), 8 + i * 1.3); g.stroke(); } bf(g, BZ.ink, [[s * 35, 4], [s * 43, 8]], 2.2); bf(g, '#e85050', [[s * 35.6, 4.3], [s * 42.4, 7.7]], 1.3); if (G) G.glow(g, s * 43, 9, 6, '#ff8080', 0.8); });
  if (G) [-7, 7].forEach(function (q) { G.fire(g, q, 18, 8, -(16 + 5 * sin(t * 40 + q)), t * 6, q, 1); G.glow(g, q, 24, 12, BZ.fire, 0.8); G.glow(g, q, 21, 5, BZ.y, 1); });      // 분사구 (아래로 뿜는다)
  [[-1, 8], [1, 8]].forEach(function (q) { pts(g, [[q[0] * 17, q[1]], [q[0] * 26, 21], [q[0] * 17, 18]]); fin(hz(q[0] * 17, q[0] * 26, [BZ.c, BZ.d]), 2); });
  pts(g, [[-16, -16], [16, -16], [17, 18], [-17, 18]]); fin(hz(-17, 17, ['#e8c088', '#d4a468', '#c89458', '#94683a']), 3);
  g.strokeStyle = 'rgba(120,80,40,0.35)'; g.lineWidth = 0.8; for (i = -13; i <= 13; i += 3.2) { g.beginPath(); g.moveTo(i, -14); g.lineTo(i, 16); g.stroke(); }
  pts(g, [[-16, -16], [0, -38], [16, -16]]); fin(hz(-16, 16, ['#f6dcae', '#e8c490', '#b8874c']), 3); g.fillStyle = 'rgba(255,255,255,0.35)'; pts(g, [[-12, -18], [-1, -34], [-4, -18]]); g.fill();
  g.fillStyle = hz(-2.4, 2.4, ['#e8dcb0', '#b8a878']); g.fillRect(-2.4, -34, 4.8, 52); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-1.8, -30, 1, 46);
  gr = g.createRadialGradient(-2.4, -10.6, 0.6, 0, -8, 7.4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#d8e8f4'); gr.addColorStop(1, '#7c90a8'); ell(g, 0, -8, 7, 7); fin(gr, 2.2); bf(g, '#ffffff', [[-3.4, -6], [2.6, -11.4]], 0.9); bf(g, '#ffffff', [[-0.6, -4.4], [3.6, -8.4]], 0.5);
  [['#e85050', -10], ['#50a0e8', 10]].forEach(function (q) { disc(g, BZ.ink, q[1], 7, 3.2); disc(g, q[0], q[1], 7, 2.4); disc(g, '#ffffff', q[1] - 0.8, 6.2, 0.8); if (G) G.glow(g, q[1], 7, 5 + 2 * sin(t * 9 + q[1]), q[0], 0.7); });
  bf(g, BZ.ink, [[0, -37], [0, -47]], 1.8); bf(g, '#f4f4f4', [[0, -37], [0, -47]], 1); disc(g, BZ.ink, 0, -48, 3.2); disc(g, '#e85050', 0, -48, 2.4); disc(g, '#ffb0b0', -0.8, -48.8, 0.9); if (G) G.glow(g, 0, -48, 7 + 3 * sin(t * 12), '#ff6060', 0.8);
}
// 내려앉을 자리: 풀빛 분필 동그라미와 가늠쇠, 깜빡이는 네 등. 내려앉은 뒤에는 그을린 자국 위로 풀빛이 남고 은박 별과 테이프 조각이 흩어져 있다
kind('bz_pad', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), o = G.out(el / 0.3), ue = tr.end != null ? V.gclk - tr.end : -1, R = 40 * o, i, b, t = G.t(V, time), pre = ue < 0 ? 1 : 1 - G.u01(ue / 0.3);
  g.save(); g.globalAlpha = fo;
  if (ue >= 0) { G.soft(g, x, y + 5, 100, '#14200c', 0.85, 0.6); G.pool(g, x, y + 2, 56, BZ.g, 0.5 * (1 - G.u01(ue / 2.2))); }
  g.save(); g.translate(x, y + 5); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  [[BZ.g, 5, 0.25], [BZ.g, 1.8, 0.9], [W, 0.7, 0.8]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = fo * m[2] * (0.35 + 0.65 * pre); g.setLineDash([7, 5]); g.lineDashOffset = -t * 14; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(0, 0, R * 0.45, 0, PI * 2); g.moveTo(-R * 1.1, 0); g.lineTo(-R * 0.6, 0); g.moveTo(R * 0.6, 0); g.lineTo(R * 1.1, 0); g.moveTo(0, -R * 1.1); g.lineTo(0, -R * 0.6); g.moveTo(0, R * 0.6); g.lineTo(0, R * 1.1); g.globalAlpha = fo * m[2] * pre; g.stroke(); }); g.restore();
  g.globalAlpha = fo; for (i = 0; i < 4; i++) { b = i * PI / 2 + PI / 4; G.orb(g, x + cos(b) * R, y + 5 + sin(b) * R * 0.6, 2.4, i % 2 ? BZ.y : BZ.g, (0.4 + 0.6 * Math.abs(sin(t * 6 + i * 1.6))) * (0.3 + 0.7 * pre)); }
  if (ue >= 0) { var k = G.u01(ue * 3); for (i = 0; i < 9; i++) { b = hs(i, 2) * PI * 2; var d = (18 + 46 * hs(i, 4)) * (0.4 + 0.6 * k), qx = x + cos(b) * d, qy = y + 6 + sin(b) * d * 0.6; g.globalAlpha = fo * k; if (i % 3) { star4(g, '#5c6c7c', qx, qy + 0.6, 3.4); star4(g, i % 2 ? '#e8f2fa' : BZ.y, qx, qy, 2.8); } else { g.save(); g.translate(qx, qy); g.rotate(b); g.fillStyle = '#8c7c50'; g.fillRect(-4, -1.2, 8, 2.6); g.fillStyle = '#e0d4a8'; g.fillRect(-4, -1.4, 8, 2); g.restore(); } } g.globalAlpha = fo; G.embers(g, x, y + 8, 90, 30, t, 6, BZ.g, G.n(V, 8), 0.8 * (1 - G.u01(ue / 2.4))); }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 상자에서 나간 풀빛 빛살이 꽂히고 별이 튄다
kind('bz_zap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py, a = 1 - G.u01(f / 0.6); if (!G) return; g.save(); g.globalAlpha = 1;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 2;
    if (f < 0.6) G.bolt(g, p.sx * 16 + 8, p.sy * 16 - 2, px, py, BZ.g, a, j + p.i * 3, { jit: 3, segs: 5, w: 1.3, fork: 0 });
    G.ring(g, px, py + 5, 3 + out(f) * (p.big ? 18 : 12), BZ.g, (1 - f) * 0.9, { w: 1.8 }); G.flare(g, px, py, (p.big ? 12 : 8) * (1 - f) + 1, BZ.y, 1 - f, j);
    if (!V.lite) G.sparks(g, px, py, f, p.i * 7 + j, BZ.g, { n: 5, r: 18, up: 0.5, len: 5, w: 1.1 }); }
  g.restore(); g.globalAlpha = 1;
} });
kind('bz_ship', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 덜덜 떨며 내려오는 종이 상자 우주선. 각성은 접혀 날아올랐다가 날개를 펴고 비스듬히 미끄러진다
  var el = f * p.dur, t = V.calmN ? 0 : el, j = V.calmN ? 0 : sin(el * 66) * 1.6, i, u, X1 = x, Y1, r = 0, wing = 0; if (p.up) { var v = sg(el, 0.24, 0.7); if (el < 0.75) { Y1 = y - 8 - v * v * 170; if (el < 0.24) { for (i = 0; i < 3; i++) { g.globalAlpha = el > i * 0.08 ? 1 : 0.2; disc(g, BZ.g, x - 10 + i * 10, y - 56, 3.4); } } } else { u = sg(el, 0.8, p.go); wing = 1; X1 = x - p.s * (1 - u) * 130; Y1 = y - 8 - (1 - u) * (1 - u) * 150; r = (1 - u) * 0.5 * p.s; } } else { u = sg(el, 0, p.go); Y1 = y - 8 - (1 - u * u) * 84; } if (K.G) { g.globalAlpha = 1; K.G.soft(g, X1, y + 9, 44 * (1 - 0.5 * min(1, (y - Y1) / 170)), '#000000', 0.5 * (1 - sg(f, 0.9, 1)), 0.4); if (!V.lite && y - Y1 > 14) [22, 11].forEach(function (d, q) { put(g, X1, Y1 - d, 1, 1, r, function () { g.globalAlpha = (0.1 + 0.08 * q) * (1 - sg(el, p.go, p.dur)); ship(g, t, wing, null); }); }); } put(g, X1 + j, Y1, 1, 1, r, function () { g.globalAlpha = min(1, f * 9) * (1 - sg(el, p.go, p.dur)); ship(g, t, wing, K.G); }); g.globalAlpha = 1;
} });
function e2bzPanel(g, x0, y0, x1, y1, lit) {      // 8.9.36 골판지 한 장: 어두운 테, 왼쪽이 밝은 둥근 명암, 골, 윗단의 밝은 턱, 가운데 테이프
  var gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, lit ? '#f6dcae' : '#e8c088'); gr.addColorStop(0.55, lit ? BZ.l : BZ.c); gr.addColorStop(1, BZ.d);
  g.fillStyle = BZ.ink; g.fillRect(x0 - 1.2, y0 - 1.2, x1 - x0 + 2.4, y1 - y0 + 2.4); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.fillStyle = 'rgba(120,80,40,0.3)'; for (var q = x0 + 2.4; q < x1 - 1; q += 2.8) g.fillRect(q, y0 + 1.4, 0.7, y1 - y0 - 2.4);
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(x0, y0, x1 - x0, 1.2); g.fillStyle = '#d8cc9c'; g.fillRect((x0 + x1) / 2 - 1.5, y0, 3, y1 - y0); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect((x0 + x1) / 2 - 1.5, y0, 1, y1 - y0);
}
kind('bz_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뚜껑이 펼쳐져 낮은 벽이 되는 순간
  var o = X.ease(sg(f, 0, 0.5)), a = 1 - sg(f, 0.5, 1), w = V.vu[p.uid], G = K.G; if (w) w.alpha = f > 0.15 ? 1 : 0.02;
  [[-1, 0], [1, 0], [0, -1]].forEach(function (q) { put(g, x + q[0] * 24 * o, y - 6 + q[1] * 22 * o, 1, 1, q[0] * o * 1.5, function () { g.globalAlpha = a; e2bzPanel(g, -13, -9, 13, 9, 1); }); });
  g.globalAlpha = 1; if (0) [0, 1, 2, 3, 4, 5].forEach(function (i) { G.dust(g, x + cos(i * 1.05) * 26 * o, y + 9 + sin(i * 1.05) * 13 * o, f, i + 2, a * 0.8, 0, ['#a89070', '#d8c4a0', '#f4ead0']); });
  g.globalAlpha = 1;
} });
kind('bz_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기지 둘레 앞쪽에 가지런히 서는 낮은 상자 벽. 설 때마다 풀빛이 한 번 스친다
  var a = min(1, f * 6) * (1 - sg(f, 0.7, 1)), R = (p.r + 0.5) * 16, n = 9, i, G = K.G;
  for (i = 0; i < n; i++) { var b = PI * (0.02 + 0.96 * i / (n - 1)), X1 = x + cos(b) * R, Y1 = y + 9 + sin(b) * R * 0.6, w = R * PI * 0.5 / n + 1.6, up = G ? G.back(sg(f, i * 0.015, 0.14 + i * 0.015)) : 1, h = 13 * up, fl = sg(f, 0.1 + i * 0.015, 0.3 + i * 0.015);
    g.globalAlpha = a; if (G) G.soft(g, X1, Y1 + 1, w * 1.6, '#000000', 0.3 * a, 0.3); if (h > 1) e2bzPanel(g, X1 - w, Y1 - h, X1 + w, Y1, i % 2);
    if (G && fl > 0 && fl < 1) { g.globalAlpha = 1; G.glow(g, X1, Y1 - h, 9, BZ.g, sin(PI * fl) * 0.8 * a); } }
  g.globalAlpha = 1;
} });
kind('bz_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = U.follow(V, p), i; g.globalAlpha = 1 - sg(f, 0.5, 1); for (i = 0; i < 4; i++) star4(g, BZ.g, q[0] + cos(i * 1.57 + f * 2) * 13, q[1] - 6 + sin(i * 1.57 + f * 2) * 13, 4.4 * sin(PI * min(1, f + 0.2))); g.globalAlpha = 1; } });
kind('bz_stars', { L: 1, draw: function (g, p, f, time, V, x, y) { var i; for (i = 0; i < 22; i++) { var u = sg(f, hs(i, 3) * 0.3, hs(i, 3) * 0.3 + 0.5), b = i * 2.4, r = Math.sqrt((i + 0.5) / 22) * 60; if (!u) continue; g.globalAlpha = 1 - sg(f, 0.75, 1); star4(g, i % 3 ? BZ.g : BZ.y, x + cos(b) * r, y + sin(b) * r * 0.62 - (1 - u * u) * 90, 5); } g.globalAlpha = 1; } });
// 8.9.32 잔손질: 내려앉을 자리에 풀빛 고리가 먼저 켜지고, 내려앉는 순간 풀빛 고리와 상자 조각이 퍼진다. 먼지가 천천히 걷히는 동안 바닥에 풀빛이 남는다
// 끝내기: 아이 방의 우주. 실에 매단 종이 행성과 은박 별이 천장에서 주르르 내려와 흔들리고, 손전등 같은 풀빛 줄기가 그 사이를 훑는다
function bzPlanet(k) { return b0.bake('bzPl' + k, 140, 140, function (q) { var C = [['#ffb060', '#e07030', '#8c3814'], ['#90d8ff', '#3c8cd8', '#1c4488'], ['#c8f080', '#70b838', '#2c6818'], ['#ffa8c8', '#d8588c', '#882450'], ['#e8d0ff', '#9868d8', '#4c2888']][k], r = [44, 34, 40, 30, 36][k], gr, i; q.translate(70, 70); if (k === 0 || k === 4) { q.strokeStyle = '#3c2410'; q.lineWidth = 12; q.beginPath(); q.ellipse(0, 4, r * 1.42, r * 0.4, -0.25, PI, PI * 2); q.stroke(); q.strokeStyle = '#e8dcb0'; q.lineWidth = 7; q.stroke(); } gr = q.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.25, C[0]); gr.addColorStop(0.7, C[1]); gr.addColorStop(1, C[2]); q.fillStyle = '#3c2410'; q.beginPath(); q.arc(0, 0, r + 3, 0, PI * 2); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, r, 0, PI * 2); q.fill(); q.save(); q.clip(); q.strokeStyle = C[2]; q.globalAlpha = 0.45; for (i = 0; i < 5; i++) { q.lineWidth = 3 + 4 * hs(i, k); q.beginPath(); q.ellipse(0, -r + (i + 0.6) * r * 0.4, r * 1.1, r * 0.16, -0.12, 0, PI); q.stroke(); } q.globalAlpha = 0.14; q.strokeStyle = '#ffffff'; q.lineWidth = 1.4; for (i = -r; i < r; i += 6) { q.beginPath(); q.moveTo(i, -r); q.lineTo(i, r); q.stroke(); } q.restore(); q.globalAlpha = 1; if (k === 0 || k === 4) { q.strokeStyle = '#3c2410'; q.lineWidth = 12; q.beginPath(); q.ellipse(0, 4, r * 1.42, r * 0.4, -0.25, 0, PI); q.stroke(); q.strokeStyle = '#fff4c8'; q.lineWidth = 7; q.stroke(); q.strokeStyle = '#c8a868'; q.lineWidth = 1.6; q.stroke(); } q.fillStyle = '#d8cc9c'; q.fillRect(-7, -r - 4, 14, 10); q.fillStyle = '#ffffff80'; q.fillRect(-7, -r - 4, 5, 10); }); }
kind('a2bz_space', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 밤하늘 이불: 짙푸른 천이 깔리고 별이 총총 수놓인다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.25) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = G.t(V, time), R = p.R * G.back(el / 0.4), i, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h * 0.55); g.save(); gr.addColorStop(0, '#0a1040f0'); gr.addColorStop(0.7, '#141c5c80'); gr.addColorStop(1, '#141c5c00'); g.globalAlpha = a * 0.9; g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h * 0.55 + 4); g.globalAlpha = a; y += 7; G.soft(g, x, y, R * 1.6, '#060a24', 1, 0.6); g.save(); g.translate(x, y); g.scale(1, 0.58); g.fillStyle = '#0c1238'; g.beginPath(); for (i = 0; i <= 60; i++) { var b = i / 60 * PI * 2, r = R * (1 + 0.035 * sin(b * 11)); g[i ? 'lineTo' : 'moveTo'](cos(b) * r, sin(b) * r); } g.fill(); gr = g.createRadialGradient(-R * 0.3, -R * 0.3, 4, 0, 0, R); gr.addColorStop(0, '#4858c8'); gr.addColorStop(0.6, '#2c3490'); gr.addColorStop(1, '#1c2264'); g.fillStyle = gr; g.beginPath(); for (i = 0; i <= 60; i++) { b = i / 60 * PI * 2; r = R * 0.965 * (1 + 0.035 * sin(b * 11)); g[i ? 'lineTo' : 'moveTo'](cos(b) * r, sin(b) * r); } g.fill(); g.setLineDash([5, 4]); g.strokeStyle = '#ffe890'; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, R * 0.89, 0, PI * 2); g.stroke(); g.setLineDash([]); g.restore();
  for (i = 0; i < 34; i++) { var c = i * 2.4, d = R * 0.86 * Math.sqrt((i + 0.5) / 34), tw = 0.6 + 0.4 * sin(t * 3 + i * 1.9), z = i % 5 ? 2.4 : 5; star4(g, '#0c1238', x + cos(c) * d, y + sin(c) * d * 0.58, z + 1.2); star4(g, i % 3 ? '#fff4b0' : '#b0ff90', x + cos(c) * d, y + sin(c) * d * 0.58, z); if (i % 5 === 0) G.glow(g, x + cos(c) * d, y + sin(c) * d * 0.58, 11, i % 3 ? BZ.y : BZ.g, 0.7 * tw); } g.restore();
} });
kind('a2bz_mobile', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 0.4) / 0.4), t = V.calmN ? 0 : el, i, off = X.ease(sg(el, p.dur - 0.9, p.dur)); g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true;
  for (i = 0; i < 3; i++) { var an = PI / 2 + 0.62 * sin(t * (0.9 + i * 0.3) + i * 2.1), bx = S.x + S.w * (0.15 + i * 0.35), by = S.top - 6, L = 300, w = 0.085; g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(bx, by, 10, bx, by, L); gr.addColorStop(0, '#b0ff7090'); gr.addColorStop(0.7, '#b0ff7030'); gr.addColorStop(1, '#b0ff7000'); g.fillStyle = gr; g.globalAlpha = a * (1 - off) * 0.55; [1, 0.4].forEach(function (m) { pts(g, [[bx, by], [bx + cos(an - w * m) * L, by + sin(an - w * m) * L], [bx + cos(an + w * m) * L, by + sin(an + w * m) * L]]); g.fill(); }); g.restore(); }
  for (i = 0; i < 12; i++) { var pl = i < 5, T = i * 0.05, u = G.back(u01((el - T) / 0.5)), px = S.x + S.w * (pl ? [0.16, 0.38, 0.6, 0.84, 0.5][i] : 0.06 + 0.13 * (i - 5) + 0.03 * hs(i, 3)), ln = (pl ? [46, 22, 62, 34, 84][i] : 20 + 62 * hs(i, 5)) * u * (1 - off) - 40 * (1 - u) - 60 * off, sw = sin(t * 1.9 + i * 1.3) * 0.1 * (1 + 1.5 * Math.exp(-el * 1.5)), ty = S.top - 8, ex = px + sin(sw) * ln, ey = ty + cos(sw) * ln; if (i === 4) ey = min(ey, y - 104); if (u01((el - T) / 0.5) <= 0) continue; bf(g, '#f4f0e0', [[px, ty - 30], [ex, ey]], 0.55); g.save(); g.translate(ex, ey); g.rotate(-sw * 1.5 + sin(t * 1.1 + i) * 0.1); if (pl) { var z = 0.34; g.drawImage(bzPlanet(i), -70 * z, -6, 140 * z, 140 * z); } else { g.scale(Math.abs(cos(t * 1.7 + i)) * 0.8 + 0.2, 1); star4(g, BZ.ink, 0, 7, 9.4); star4(g, '#c8d8e8', 0, 7, 7.8); star4(g, '#ffffff', -1, 6, 3.6); } g.restore(); if (!pl && Math.abs(cos(t * 1.7 + i)) > 0.93) G.flare(g, ex, ey + 7, 13, W, 0.9, 0.2); } g.restore(); g.globalAlpha = 1;
} });
two('buzz', function (id, big, B) { reg(id, big, { motion: big ? '상자를 접어 날아올라 다시 내려앉기' : '종이 상자 우주선 내려앉히기',
  cast: function (c) { con(c); c.dim(B[B.length - 1] + (big ? 0.7 : 0.15)).castPose(BZ.g).sfx('fallWhistle').fx('bz_ship', { x: c.cx, y: c.cy, s: c.s0, go: B[0], dur: B[0] + (big ? 0.3 : 0.12) }); K.G.buzz(c, 16);
    c.bz = { }; e5fx(c, 'bz_pad', { x: c.cx, y: c.cy, track: c.bz, dur: B[B.length - 1] + 2.6 });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '한 번 더!' : '내려간다!', s: c.s0, dur: 0.9 });
    if (big) c.at(B[0] + 0.25, function () { if (c.e5Cut) return; c.sfx('fireRoar').fx('bz_ship', { x: c.cx, y: c.cy, s: c.s0, up: 1, go: B[1] - B[0] - 0.25, dur: B[1] - B[0] - 0.13 }); }); },
  cancel: function (c) { if (c.bz) c.bz.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    if (L) { e5fx(c, 'a2bz_space', { lo: !big, x: c.cx, y: c.cy, R: big ? 88 : 76, dur: 3.8 }); e5fx(c, 'a2bz_mobile', { x: c.cx, y: c.cy, big: big, dur: 3.4 }); e5fx(c, 'bz_laser', { x: c.cx, y: c.cy, big: big, dur: 1.2 }); c.sfx('hf_note'); } else c.fx('shock', { x: c.cx, y: c.cy, r0: 8, r: 44, w: 3, c: BZ.l, dust: '#e0d0a8', dur: 0.4 });
    if (L && c.bz) c.bz.end = c.V.gclk;
    c.boom('slam').shake(L ? (big ? 0.42 : 0.34) : 0.26).stop(L ? 0.07 : 0.04).light(c.cx, c.cy, 40, BZ.g, 0.5, 0.4);
    c.hits(function (x, y) { bits(c, x, y, [BZ.c, BZ.l, BZ.tape], 4); }, 6); var Q = e5Q(c); if (Q.length) e5fx(c, 'bz_zap', { x: Q[0][0], y: Q[0][1], Q: Q, sx: c.cx, sy: c.cy, i: i, big: L, dur: L ? 0.6 : 0.45 }); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (big && L) c.fx('bz_stars', { x: c.cx, y: c.cy, dur: 1.5 });
    if (L) { e5end(c, BZ.g, big ? 0.26 : 0.2); c.at(0.15, function () { if (c.e5Cut) return; c.sfx('shieldUp'); c.fx('bz_wall', { x: c.cx, y: c.cy, r: 2, dur: 1.8 }); pals(c, 6).forEach(function (q) { c.fx('bz_star', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], dur: 0.8 }); }); }); } } }); });

// ───────── 제시 ─────────
var JS = { ink: '#40181c', r: '#e84850', y: '#ffe078', p: '#ffb0c0', b: '#78c8e8', pap: '#f8f0d8', papD: '#c8b890', g: '#90d868', hat: '#d83c44' };
var RIB = [JS.r, JS.y, JS.b];
kind('js_echo', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 굽이굽이 나아가는 소리 리본 세 가닥. 돌아올 때는 산에서 이쪽으로
  var u = X.ease(sg(f, 0, 0.8)), a = min(1, f * 7) * (1 - sg(f, 0.78, 1)), k, i; U.frame(g, x, y - 10, p.a, function () { for (k = 0; k < 3; k++) { var A = p.back ? p.D * (1 - u) : 0, Z = p.back ? p.D * (1 - max(0, u - 0.55)) : p.D * u, S0 = p.back ? A : max(0, Z - p.D * 0.6), P = []; for (i = 0; i <= 26; i++) { var d = S0 + (Z - S0) * i / 26; P.push([d, sin(d * 0.13 + k * 0.8 + (V.calmN ? 0 : f * 9) * (p.back ? 1 : -1)) * (9 + k * 3) + (k - 1) * 6]); } g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.28; bf(g, RIB[(k + p.im) % 3], P, function (v) { return 8 * sin(PI * v); }); g.restore(); g.globalAlpha = a; bf(g, JS.ink, P, function (v) { return 3.6 * sin(PI * v) + 0.5; }); bf(g, RIB[(k + p.im) % 3], P, function (v) { return 2.7 * sin(PI * v) + 0.2; }); bf(g, W, P.map(function (q) { return [q[0], q[1] - 0.9]; }), function (v) { return 0.7 * sin(PI * v); }); } }); g.globalAlpha = 1;
} });
// 8.9.34 다시 그림: 주인공은 붉은 모자와 종이 산, 빛나는 소리 리본이다. 종이 산은 접은 면마다 다른 밝기와 접은 금, 모자는 둥근 명암과 흰 띠. 노래하는 이는 말 등의 작고 옅은 그림자로만 둔다
function jsHat(g) { g.lineJoin = 'round'; g.beginPath(); g.ellipse(0, 0, 14, 3.8, 0, 0, PI * 2); g.lineWidth = 2.2; g.strokeStyle = JS.ink; g.stroke(); g.fillStyle = wyLin(g, -3.8, 3.8, ['#ff8078', '#d83c44', '#8c1c24']); g.fill();
  pts(g, [[-7.4, -1], [-5.8, -11], [-1.5, -9], [2, -11.4], [6.2, -10.6], [7.8, -1]]); g.stroke(); g.fillStyle = wyLin(g, -11, -1, ['#ff8a80', '#d83c44', '#a02830']); g.fill(); g.fillStyle = '#fff8e8'; g.fillRect(-7.4, -4, 15.2, 2.2); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-5, -10, 2.6, 5.4); g.beginPath(); g.ellipse(-6, -0.8, 5, 1, 0, 0, PI * 2); g.fill(); }
var JSH = { w: ['#fff4c4', '#f0cc70', '#b88830'], m: ['#fff4b0', '#ffc840', '#c08418'], sd: ['#ff8a80', '#d83c44', '#8c1c24'], hat: false };
kind('js_hill', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 저만치에 톡 일어서는 종이 산. 소리가 닿으면 찌르르 떨고 봉우리가 반짝인다
  var G = K.G; if (!G) return; var el = f * p.dur, up = G.back(sg(el, 0, 0.22)), a = 1 - sg(f, 0.88, 1), j = 0, hit = 0; p.ts.forEach(function (T) { if (el > T && el < T + 0.24) { hit = 1 - (el - T) / 0.24; if (!V.calmN) j = sin(el * 80) * 2.4 * hit; } });
  g.save(); G.shadow(g, x + 4, y + 8, 30 * p.sz, 0.3 * a);
  put(g, x + j, y + 12, p.sz, p.sz * up, 0, function () { g.globalAlpha = a; g.lineJoin = 'round';
    pts(g, [[-30, 0], [-6, -52], [4, -40], [12, -46], [32, 0]]); g.lineWidth = 3; g.strokeStyle = JS.ink; g.stroke();
    pts(g, [[-30, 0], [-6, -52], [6, 0]]); g.fillStyle = wyLin(g, -52, 0, ['#ffffff', '#f8f0d8', '#e0d4b0']); g.fill();
    pts(g, [[-6, -52], [4, -40], [12, -46], [32, 0], [6, 0]]); g.fillStyle = wyLin(g, -52, 0, ['#d8cca4', '#b8a880', '#94845c']); g.fill();
    pts(g, [[4, -40], [12, -46], [20, -28], [9, 0], [6, 0]]); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fill();
    poly(g, '#ffffff', [[-6, -52], [-13, -37], [-7, -40], [-2, -35], [1, -43]]); poly(g, '#c8d8e8', [[-6, -52], [1, -43], [4, -40], [0, -37]]);
    g.strokeStyle = 'rgba(120,100,60,0.5)'; g.lineWidth = 0.7; [[-6, -52, 6, 0], [-18, -26, -2, -18], [12, -46, 16, -8]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); });
    pts(g, [[-28, -5], [30, -5], [32, 0], [-30, 0]]); g.fillStyle = wyLin(g, -5, 0, ['#b4ec80', '#58a838']); g.fill(); });
  g.globalAlpha = 1; if (hit) { G.flare(g, x - 6 * p.sz, y + 12 - 52 * p.sz, 16 * hit + 2, JS.y, hit, 0.4); G.ring(g, x, y - 14, 10 + (1 - hit) * 34, JS.y, hit * 0.8, { w: 2, sq: 1 }); }
  g.restore(); g.globalAlpha = 1;
} });
// 8.9.36 제시의 말은 바퀴 달린 나무 말이 아니다: 앞발을 든 크림빛 조랑말. 길게 흐르는 노란 갈기와 꼬리, 술 달린 붉은 안장 담요, 검은 발굽
function e2jsPony(g, t) {      // 발밑이 y 14, 앞이 +x
  var C = ['#fffbe4', '#f4dca0', '#c09850'], i, gr; g.lineJoin = 'round';
  function fin(F, lw) { g.lineWidth = lw || 2.4; g.strokeStyle = JS.ink; g.stroke(); g.fillStyle = F; g.fill(); }
  function strand(P, w, k) { bf(g, JS.ink, P, function (v) { return (w + 1.1) * (1 - v * 0.7); }); bf(g, k ? '#ffc840' : '#ffe478', P, function (v) { return w * (1 - v * 0.7); }); bf(g, '#fff8c8', P.map(function (q) { return [q[0], q[1] - 0.6]; }), function (v) { return w * 0.3 * (1 - v); }); }
  for (i = 0; i < 3; i++) strand([[-20, -16 + i], [-30 - i * 2, -12 + i * 4 + sin(t * 6 + i) * 2], [-36 - i, 0 + i * 3 + sin(t * 6 + i + 1) * 3], [-33 + i * 2, 11 + sin(t * 6 + i + 2) * 2]], 3, i % 2);      // 꼬리
  [[-15, -8, -19, 3, -16, 13, 0], [-9, -8, -8, 3, -9, 13, 1]].forEach(function (q) { var P = [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]]; bf(g, JS.ink, P, 3.6); bf(g, q[6] ? C[1] : C[2], P, 2.4); g.fillStyle = JS.ink; g.fillRect(q[4] - 3.4, q[5] - 1, 6.8, 3.6); });      // 뒷다리
  [[11, -10, 19, -6, 23, 2, 0], [15, -12, 25, -14, 31, -8, 1]].forEach(function (q) { var P = [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]]; bf(g, JS.ink, P, 3.4); bf(g, q[6] ? C[1] : C[2], P, 2.2); disc(g, JS.ink, q[4], q[5], 3.4, 2.6); });      // 든 앞발
  g.beginPath(); g.moveTo(-22, -12); g.bezierCurveTo(-22, -26, 8, -27, 17, -22); g.bezierCurveTo(22, -14, 16, -4, 2, -4); g.bezierCurveTo(-10, -3, -22, -3, -22, -12); g.closePath(); fin(wyLin(g, -26, -4, C), 2.8);
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.ellipse(-4, -22, 12, 1.6, -0.05, 0, PI * 2); g.fill();
  g.beginPath(); g.moveTo(8, -20); g.quadraticCurveTo(12, -38, 24, -44); g.quadraticCurveTo(34, -46, 40, -36); g.quadraticCurveTo(41, -31, 36, -30); g.quadraticCurveTo(30, -32, 26, -30); g.quadraticCurveTo(22, -20, 20, -10); g.closePath(); fin(wyLin(g, -46, -10, C), 2.6);      // 목과 머리
  pts(g, [[25, -44], [27, -52], [31, -45]]); fin(C[1], 1.6); disc(g, JS.ink, 33, -39, 2); disc(g, '#ffffff', 33.6, -39.6, 0.7); disc(g, JS.ink, 39, -33.4, 0.9); bf(g, JS.r, [[28, -34], [37, -31]], 0.9); bf(g, JS.r, [[30, -43], [27, -33]], 0.9);
  for (i = 0; i < 4; i++) strand([[22 - i * 3, -44 + i * 5], [14 - i * 3, -40 + i * 6 + sin(t * 7 + i) * 2], [8 - i * 2, -30 + i * 6 + sin(t * 7 + i + 1) * 3]], 2.8, i % 2);      // 갈기
  pts(g, [[-12, -25], [8, -25], [10, -11], [-14, -11]]); fin(wyLin(g, -25, -11, ['#ff8a80', JS.r, '#8c1c24']), 1.8); g.fillStyle = '#fff8e8'; g.fillRect(-12, -22.6, 20, 1.4);
  for (i = 0; i < 6; i++) { bf(g, JS.ink, [[-12 + i * 4.2, -11], [-12 + i * 4.2, -6.6]], 0.9); bf(g, JS.y, [[-12 + i * 4.2, -11], [-12 + i * 4.2, -7]], 0.45); }      // 담요의 술
}
kind('js_sing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 말 등의 작은 그림자가 노래한다. 끝음에 붉은 모자가 하늘로
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 6), t = V.calmN ? 0 : el, hat = p.hat ? sg(el, p.hat, p.hat + 0.8) : 0, bob = Math.abs(sin(t * 7)) * 2, hx, hy;
  g.save(); G.shadow(g, x, y + 19, 22, 0.3 * a);
  put(g, x, y + 5 - bob, p.s, 1, -0.06, function () { g.globalAlpha = a; e2jsPony(g, t); });
  put(g, x - p.s * 2, y - 11 - bob, p.s * 0.52, 0.52, sin(t * 7) * 0.05, function () { g.globalAlpha = a * 0.45; sil(g, [['l', [[-4, -30], [-6, -18]], 2.4], ['l', [[2, -30], [4, -18]], 2.4], ['p', [[-6, -45], [5, -45], [5, -29], [-7, -29]]], ['d', 0, -51, 5, 5.6], ['l', [[4, -43], [11, -46], [5, -52]], 1.9], ['l', [[-5, -43], [-13, -38], [-8, -33]], 1.9]], '#54202c', JS.p, 1); });
  hx = hat ? x + p.s * hat * 22 : x - p.s * 2; hy = hat ? y - 44 - sin(PI * hat * 0.8) * 64 : y - 40 - bob;
  if (hat) { g.globalAlpha = 1; G.glow(g, hx, hy, 18, JS.r, 0.5 * a); if (!V.lite) [0.12, 0.06].forEach(function (d, q) { var h2 = max(0, hat - d); put(g, x + p.s * h2 * 22, y - 44 - sin(PI * h2 * 0.8) * 64, 1, 1, h2 * 9, function () { g.globalAlpha = a * (0.16 + 0.1 * q); jsHat(g); }); }); }
  put(g, hx, hy, 1, 1, hat ? hat * 9 : sin(t * 7) * 0.08, function () { g.globalAlpha = a; jsHat(g); });
  g.restore(); g.globalAlpha = 1;
} });
// 바닥: 소리가 갈 길에 오선이 먼저 그어지고 음표가 박자마다 튄다. 끝난 뒤에는 색종이가 바닥에 내려앉아 천천히 옅어진다
kind('js_stage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), D = 104 * G.out(el / 0.35), C = cos(p.a), S = sin(p.a), ue = tr.end != null ? V.gclk - tr.end : -1, i, k, d, off, px, py, amp = 0, na = ue < 0 ? 1 : 1 - G.u01(ue / 1.4);
  p.ts.forEach(function (T) { if (el > T && el < T + 0.25) amp = sin(PI * (el - T) / 0.25); });
  function at(d, off) { return [x + C * d - S * off, y + 7 + S * d + C * off]; }
  g.save(); g.globalAlpha = fo * na * 0.75;
  for (k = -2; k <= 2; k++) bf(g, '#fff4d8', [at(4, k * 4.6), at(D, k * 4.6)], 0.45);
  for (d = 30; d < D; d += 26) bf(g, '#fff4d8', [at(d, -9.2), at(d, 9.2)], 0.45);
  for (i = 0; i < 7; i++) { d = 12 + i * 13; if (d > D) break; off = (Math.floor(hs(i, 3) * 5) - 2) * 2.3; px = at(d, off)[0]; py = at(d, off)[1] - amp * (4 + 5 * hs(i, 5)); g.globalAlpha = fo * na;
    bf(g, JS.ink, [[px + 2.4, py], [px + 2.4, py - 10]], 0.9); g.save(); g.translate(px, py); g.rotate(-0.35); g.fillStyle = JS.ink; g.beginPath(); g.ellipse(0, 0, 3.6, 2.7, 0, 0, PI * 2); g.fill(); g.fillStyle = RIB[i % 3]; g.beginPath(); g.ellipse(0, 0, 2.7, 1.9, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-0.8, -0.6, 0.9, 0.5, 0, 0, PI * 2); g.fill(); g.restore(); }
  if (ue >= 0) { k = G.u01(ue * 2); for (i = 0; i < 18; i++) { var q = at(8 + hs(i, 7) * 100, (hs(i, 9) - 0.5) * 34); g.globalAlpha = fo * k; g.save(); g.translate(q[0], q[1]); g.rotate(hs(i, 11) * 3); g.fillStyle = [JS.r, JS.y, JS.b, JS.p][i % 4]; g.fillRect(-2, -1, 4, 2); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-2, -1, 4, 0.7); g.restore(); } }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 음표 하나가 톡 튀어 오르고 리본빛 고리가 퍼진다
kind('js_note', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py, a = 1 - sg(f, 0.6, 1), col, z = p.big ? 1.35 : 1; if (!G) return; g.save();
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 - 6 - G.back(G.u01(f / 0.35)) * 12; col = RIB[(p.i + j) % 3];
    g.globalAlpha = 1; G.ring(g, px, Q[j][1] * 16 + 8, 3 + out(f) * 14 * z, col, (1 - f) * 0.9, { w: 1.8 }); G.glow(g, px, py, 9 * z, col, a * 0.5);
    g.save(); g.translate(px, py); g.scale(z, z); g.globalAlpha = a; bf(g, JS.ink, [[3, 0], [3, -12], [8, -9]], 1.3); bf(g, col, [[3, -1], [3, -11.4], [7.4, -9]], 0.6); g.rotate(-0.35); g.fillStyle = JS.ink; g.beginPath(); g.ellipse(0, 0, 4.6, 3.5, 0, 0, PI * 2); g.fill(); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 3.6, 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-1.1, -0.9, 1.2, 0.7, 0, 0, PI * 2); g.fill(); g.restore(); }
  g.restore(); g.globalAlpha = 1;
} });
kind('js_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, k, u, d, a, A0, pass, r; if (!G) return;
  g.save(); g.translate(x, y - 6); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (k = 0; k < (V.lite ? 3 : 5); k++) {
    u = G.u01(f * 1.25 - k * 0.09); if (!(u > 0) || u >= 1) continue; d = p.D * G.out(u); if (p.back) d = p.D - d; a = sin(PI * u) * (1 - k * 0.14); r = 13 + k * 2 + (p.big ? 5 : 0);
    for (pass = 0; pass < 3; pass++) { g.strokeStyle = pass === 2 ? W : RIB[(k + p.im) % 3]; g.globalAlpha = a * (pass === 0 ? 0.25 : pass === 1 ? 0.85 : 0.9); g.lineWidth = pass === 0 ? 7 : pass === 1 ? 3 : 1; g.beginPath(); if (p.back) g.arc(d + r * 0.7, 0, r, PI - 1, PI + 1); else g.arc(d - r * 0.7, 0, r, -1, 1); g.stroke(); }
  }
  g.restore(); g.globalAlpha = 1;
} });
kind('js_fest', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝음 뒤: 길 위로 색종이가 흩날리고 음마다 반짝임이 차례로 켜진다
  var G = K.G, k, u, t = G.t(V, time), el = f * p.dur; if (!G) return;
  g.save(); g.globalAlpha = 1;
  G.drift(g, x, y + 12, 124, 78, t, 3, [JS.r, JS.y, JS.b, JS.p], G.n(V, 16), G.env(f, 0.08, 0.45), { s: 2.8, fall: 0.34, sway: 7 });
  for (k = 0; k < 6; k++) { u = G.u01((el - k * 0.07) / 0.5); if (u > 0 && u < 1) G.flare(g, x + cos(p.a) * (k - 2.5) * 17, y - 14 + sin(p.a) * (k - 2.5) * 17 - sin(k * 2.2) * 9, 11 * sin(PI * u) + 2, RIB[k % 3], 1 - u, u * 2 + k); }
  g.restore(); g.globalAlpha = 1;
} });
// 끝음: 밤하늘에 꽃불이 음마다 하나씩 터진다. 화면 위에는 세모 깃발 줄이 걸려 나부낀다
kind('a2js_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 0.8) / 0.8), t = V.calmN ? 0 : el, i, j, k, n = p.big ? 9 : 7, C = [JS.r, JS.y, JS.b, JS.g, JS.p]; g.save(); var gr = g.createLinearGradient(0, S.y, 0, S.y + S.h * 0.5); gr.addColorStop(0, '#1c1048e8'); gr.addColorStop(0.6, '#3c1c5c90'); gr.addColorStop(1, '#3c1c5c00'); g.globalAlpha = a * u01(el * 4); g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h * 0.5 + 4); g.globalAlpha = 1;
  for (i = 0; i < n; i++) { var T = 0.05 + i * 0.26, u = (el - T) / 1.5, up = (el - T + 0.3) / 0.3, px = S.x + S.w * (0.12 + 0.76 * ((i * 0.618 + 0.3) % 1)), py = min(y - 62, S.top + 24 + 44 * hs(i, 3)), R = 31 + 15 * hs(i, 4), c = C[i % 5], c2 = C[(i + 2) % 5]; if (up > 0 && up < 1) { var yy = y - 20 + (py - y + 20) * G.out(up), xx = x + (px - x) * up; G.streak(g, x + (px - x) * max(0, up - 0.2), y - 20 + (py - y + 20) * G.out(max(0, up - 0.2)), xx, yy, 2.4, c, a); } if (u <= 0 || u >= 1) continue; var e = G.out(u * 1.5), fa = (1 - u) * a; if (u < 0.14) { G.glow(g, px, py, 26 * (1 - u / 0.14), W, a * 0.8); G.flare(g, px, py, 30 * (1 - u / 0.14), W, a, i); } G.glow(g, px, py, R * 1.3, c, fa * 0.5);
    for (k = 0; k < 2; k++) { var m = V.lite ? 8 : k ? 9 : 16, rr = R * (k ? 0.5 : 1); for (j = 0; j < m; j++) { var b = j / m * PI * 2 + i + k * 0.3, d = rr * e, d0 = rr * G.out(max(0, u * 1.5 - 0.35)), gy2 = 22 * u * u; G.streak(g, px + cos(b) * d0, py + sin(b) * d0 + gy2 * 0.6, px + cos(b) * d, py + sin(b) * d + gy2, k ? 1.4 : 2, k ? c2 : c, fa); if (!V.lite && u > 0.35) G.glow(g, px + cos(b) * d, py + sin(b) * d + gy2, 4 + 3 * Math.abs(sin(t * 22 + j * 3)), j % 2 ? W : c, fa * Math.abs(sin(t * 22 + j * 3))); } } }
  g.globalAlpha = a * u01(el * 5); for (k = 0; k < 2; k++) { var x0 = S.x - 6, x1 = S.x + S.w + 6, y0 = S.top + 2 + k * 15, sag = 20 + k * 6, P = [], nf = 11; function rp(u2) { return [x0 + (x1 - x0) * u2, y0 + sin(PI * u2) * sag + sin(t * 2.4 + u2 * 9 + k) * 1.4]; } for (i = 0; i <= 20; i++) P.push(rp(i / 20)); bf(g, JS.ink, P, 1.3); bf(g, '#fff4d8', P, 0.6); for (i = 0; i < nf; i++) { var A = rp((i + 0.16) / nf), B = rp((i + 0.84) / nf), sw = sin(t * 3.4 + i * 1.1 + k) * 2.6, M = [(A[0] + B[0]) / 2 + sw, (A[1] + B[1]) / 2 + 14]; pk(g, JS.ink, C[(i + k * 2) % 5], [A, B, M], 2); poly(g, '#ffffff50', [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], M]); } } g.restore(); g.globalAlpha = 1;
} });
// 남는 자리: 오선이 둥근 무대가 되어 빙 두르고, 음표들이 그 위에서 통통 뛰며 돈다
kind('a2js_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el * 5) * (1 - u01((el - p.dur + 1.4) / 1.4)), t = V.calmN ? 0 : el, R = p.R * G.back(el / 0.4), i, k, n = 12; y += 7; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2, '#180c28', 1, 0.58); G.soft(g, x, y, R * 1.5, '#180c28', 1, 0.58); G.glow(g, x, y, R * 1.15, '#ffcf70', 0.4, 0.56); G.glow(g, x, y, R * 0.6, '#fff0c0', 0.3, 0.56);
  for (k = 0; k < 5; k++) G.ring(g, x, y, R * (0.74 + k * 0.075), k % 2 ? '#ffe8b0' : JS.y, 0.75, { w: 1, sq: 0.56 }); for (i = 0; i < 8; i++) { var b = i / 8 * PI * 2 + t * 0.4; G.streak(g, x + cos(b) * R * 0.74, y + sin(b) * R * 0.74 * 0.56, x + cos(b) * R * 1.05, y + sin(b) * R * 1.05 * 0.56, 1, '#ffe8b0', 0.8); } for (i = 0; i < 6; i++) { var b2 = i / 6 * PI * 2 - t * 0.3; G.flare(g, x + cos(b2) * R * 0.45, y + sin(b2) * R * 0.25, 9 + 4 * sin(t * 5 + i), RIB[i % 3], 0.8, b2); }
  var L = []; for (i = 0; i < n; i++) { var c = i / n * PI * 2 + t * 0.55; L.push([x + cos(c) * R * (0.78 + 0.2 * hs(i, 3)), y + sin(c) * R * 0.56 * (0.78 + 0.2 * hs(i, 3)), i]); } L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var j = o[2], h = Math.abs(sin(t * 5.4 + j * 0.9)) * 15, z = 1.25 + 0.35 * hs(j, 5), col = [JS.r, JS.y, JS.b, JS.g, JS.p][j % 5]; G.shadow(g, o[0], o[1] - 4, 7 - h * 0.15, 0.45); g.save(); g.translate(o[0], o[1] - 3 - h); g.scale(z, z); g.rotate(sin(t * 5.4 + j) * 0.16); bf(g, JS.ink, [[3, 0], [3, -15], [10, -11]], 1.9); bf(g, col, [[3, -1], [3, -14.4], [9.4, -11]], 1); g.rotate(-0.35); disc(g, JS.ink, 0, 0, 5.6, 4.4); disc(g, col, 0, 0, 4.5, 3.3); disc(g, '#ffffff', -1.4, -1.1, 1.5, 0.8); g.restore(); }); g.restore();
} });
two('jessie', function (id, big, B) { reg(id, big, { motion: big ? '산을 셋 세우고 화음 부르기' : '말 등에 서서 요들 메아리 부르기',
  cast: function (c) { con(c); var e = B[B.length - 1], C = cos(c.a0), S = sin(c.a0), D = 100, H = big ? [[6.6, -1.9, 0.8], [7, 1.7, 0.9], [6.9, 0, 1.1]] : [[6.8, 0, 1.15]]; c.dim(e + (big ? 0.7 : 0.15)).castPose(JS.y).sfx('holy').fx('js_sing', { x: c.o[0], y: c.o[1], s: c.s0, hat: big ? e - 0.1 : 0, dur: e + 0.6 }); K.G.buzz(c, 16);
    c.jsT = { }; e5fx(c, 'js_stage', { x: c.o[0], y: c.o[1], a: c.a0, ts: B, track: c.jsT, dur: e + 2.5 });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '다 같이!' : '요로레이!', s: c.s0, dur: 0.9 });
    H.forEach(function (h, k) { var t0 = big ? 0.15 + k * 0.4 : 0.15; c.at(t0, function () { if (c.e5Cut) return; c.sfx('open').fx('js_hill', { x: c.o[0] + C * h[0] - S * h[1], y: c.o[1] + S * h[0] + C * h[1], sz: h[2], ts: B.map(function (t) { return t - 0.36 - t0; }), dur: e + 0.4 - t0 }); }); });
    c.at(B[0] - 0.4, function () { if (c.e5Cut) return; c.fx('js_echo', { x: c.o[0], y: c.o[1], a: c.a0, D: D, im: 0, dur: 0.62 }); e5fx(c, 'js_wave', { x: c.o[0], y: c.o[1], a: c.a0, D: D, im: 0, dur: 0.6 }); });
    B.slice(1).forEach(function (t, k) { c.at(t - 0.42, function () { if (c.e5Cut) return; c.sfx('holy'); for (var m = 0; m <= (big ? k : 0); m++) c.fx('js_echo', { x: c.o[0] - S * (big ? (m - k / 2) * 1.1 : 0), y: c.o[1] + C * (big ? (m - k / 2) * 1.1 : 0), a: c.a0, D: D, back: 1, im: m + 1, dur: 0.66 }); e5fx(c, 'js_wave', { x: c.o[0], y: c.o[1], a: c.a0, D: D, back: 1, im: k + 1, big: big && k === B.length - 2, dur: 0.62 }); }); }); },
  cancel: function (c) { if (c.jsT) c.jsT.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    var mx = c.o[0] + cos(c.a0) * 3.4, my = c.o[1] + sin(c.a0) * 3.4;
    if (L) { e5fx(c, 'a2js_ring', { x: mx, y: my, R: big ? 86 : 74, dur: 4.5 }); e5fx(c, 'a2js_sky', { lo: !big, x: mx, y: my, big: big, dur: big ? 4 : 3.5 }); for (var fw = 0; fw < (big ? 9 : 7); fw++) c.at(0.05 + fw * 0.26, function (c2) { if (c.e5Cut) return; c2.sfx('hf_pop').shake(0.07); K.G.buzz(c2, 14); }); c.sfx('hf_note'); e5fx(c, 'js_ring', { x: mx, y: my, a: c.a0, dur: big ? 1.3 : 1.1 }); if (c.jsT) c.jsT.end = c.V.gclk; e5fx(c, 'js_fest', { x: mx, y: my, a: c.a0, dur: 2.3 }); }
    c.sfx('guard').shake(L ? (big ? 0.34 : 0.28) : 0.14).stop(L ? 0.06 : 0.02); if (L) { c.boom('qi').light(c.cx, c.cy, 40, JS.y, 0.5, 0.3); e5end(c, JS.y, 0.2); }
    c.hits(function (x, y) { bits(c, x, y, [RIB[i % 3], JS.y], 3); }, 6); var Q = e5Q(c); if (Q.length) e5fx(c, 'js_note', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.75 : 0.5 }); K.G.buzz(c, L ? [80, 40, 150] : 24); } }); });

// ───────── 모리 ─────────
var MR = { ink: '#1c2838', w: '#ffffff', b: '#70b8f8', lit: '#e0f4ff', pant: '#3c5c98', skin: '#f8d0b0', d: '#2c4c80', foe: '#34285c', foeL: '#a890d8', cl: '#f4f8ff' };
kind('mr_air', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적을 차올리고 따라 오르며 도는 발. 하얀 나선이 감긴다. 마지막은 발뒤꿈치로 내리꽂기. 큰 적은 뜨지 않는다
  if (!mrActive(V, p.a)) return;
  p.tid = p.a.done ? null : p.a.tid;
  var q = U.follow(V, p), el = f * p.dur, n = p.ts.length, L = p.ts[n - 1], up = X.ease(sg(el, p.ts[0], p.ts[0] + 0.24)) * (1 - Math.pow(sg(el, L - 0.12, L), 2)), vu = V.vu[p.a.tid], bigf = vu && vu.u && (vu.u.big || vu.u.role === 'boss'), H = up * p.H, a = min(1, f * 9) * min(1, (1 - f) * 6), t = V.calmN ? 0 : el, i, spin = el > p.ts[0] && el < L - 0.22, X0 = q[0], Y0 = q[1] + 6;
  if (!bigf && up > 0.02 && K.G) { for (i = 0; i < 4; i++) { var tw = t * 9 + i * 1.571, ty2 = Y0 - H - 6 + (i - 1.5) * 7; g.globalAlpha = a; K.G.ring(g, X0 + 3 * sin(tw), ty2, 9 + 4 * i, i % 2 ? W : MR.lit, a * 0.75, { w: 1.5, sq: 0.36 }); } g.globalAlpha = a; for (i = 0; i < 5; i++) star4(g, i % 2 ? '#fff0a0' : W, X0 + cos(t * 7 + i * 1.257) * 17, Y0 - H - 9 + sin(t * 7 + i * 1.257) * 7, 4.6); } var fall = sg(el, L - 0.22, L); if (!spin && !fall) { var b0 = X.ease(sg(el, p.ts[0] - 0.2, p.ts[0])); U.frame(g, X0 - p.s * 24, Y0 - 5, 0, function () { g.scale(p.s * 0.84, 0.84); g.rotate(1.1 - b0 * 2.1); g.globalAlpha = a * (1 - sg(el, p.ts[0] + 0.06, p.ts[0] + 0.2)); leg(g, K.G, b0); }); } else if (spin) { var th = t * 21 * p.s; for (i = 0; i < 2; i++) U.frame(g, X0, Y0 - H - 3, th + i * PI, function () { g.globalAlpha = a; g.translate(4, 0); g.scale(0.78, 0.74 * (Math.abs(sin(th)) * 0.5 + 0.5)); leg(g); }); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[MR.b, 10, 0.28], [MR.b, 4.6, 0.9], [W, 1.6, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = a * m[2]; g.beginPath(); g.ellipse(X0, Y0 - H - 3, 35, 14, 0, th - 2.3, th); g.stroke(); }); g.restore(); if (K.G) for (i = 0; i < 2; i++) { g.globalAlpha = 1; K.G.glow(g, X0 + cos(th + i * PI) * 34, Y0 - H - 3 + sin(th + i * PI) * 13, 11, MR.b, a * 0.9); K.G.glow(g, X0 + cos(th + i * PI) * 34, Y0 - H - 3 + sin(th + i * PI) * 13, 4, W, a); } } else { g.globalAlpha = a; if (p.big) { var T = []; for (i = 0; i <= 20; i++) { var w = i / 20; T.push([X0 + sin(w * 9 + t * 8) * 15 * (1 - w), Y0 - H - 12 - (1 - w) * 92]); } bf(g, MR.d, T, function (v) { return 13 * v + 2; }); bf(g, MR.b, T, function (v) { return 10 * v + 1; }); for (i = 3; i < 19; i += 2) poly(g, MR.lit, [[T[i][0] - 5, T[i][1]], [T[i][0], T[i][1] - 9], [T[i][0] + 5, T[i][1]]]); } if (K.G) { g.globalAlpha = 1; K.G.streak(g, X0, Y0 - H - 100, X0, Y0 - H - 12, 6.5, MR.b, a * 0.9); K.G.streak(g, X0, Y0 - H - 72, X0, Y0 - H - 12, 2.8, W, a); K.G.glow(g, X0, Y0 - H - 8, 18, MR.b, a * 0.9); g.globalAlpha = a; } U.frame(g, X0 - p.s * 4, Y0 - H - 50, 0, function () { g.scale(p.s * 0.84, 0.84); g.rotate(1.45); g.globalAlpha = a; leg(g, K.G, 1); }); } g.globalAlpha = 1;
} });
// 8.9.34 다시 그림: 다리는 줄이고 둥근 명암을 줬다 (바지의 접힌 빛, 흰 운동화의 파란 줄과 밑창). 주인공은 발끝이 그리는 푸른 초승달과 달아오른 발끝의 빛이다
function leg(g, G, hot) {
  var gr = g.createLinearGradient(0, -7, 0, 8); gr.addColorStop(0, '#6c8cd0'); gr.addColorStop(0.45, MR.pant); gr.addColorStop(1, '#1c2c54'); g.lineJoin = 'round';
  pts(g, [[-4, -7], [22, -6], [23, 5], [-4, 8]]); g.lineWidth = 2.4; g.strokeStyle = MR.ink; g.stroke(); g.fillStyle = gr; g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-2, -5, 22, 1.2); g.strokeStyle = 'rgba(20,30,60,0.5)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(8, -5); g.lineTo(10, 5); g.moveTo(15, -5); g.lineTo(16, 4); g.stroke();
  pts(g, [[22, -4], [28, -4], [28, 3.4], [22, 4]]); g.lineWidth = 1.6; g.strokeStyle = MR.ink; g.stroke(); g.fillStyle = MR.skin; g.fill();
  gr = g.createLinearGradient(27, -13, 39, 6); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#e4ecf8'); gr.addColorStop(1, '#a8b8d4'); pts(g, [[27, -5], [34, -13], [39, -11], [38, 3], [34, 6], [27, 5]]); g.lineWidth = 2.2; g.strokeStyle = MR.ink; g.stroke(); g.fillStyle = gr; g.fill();
  bf(g, MR.ink, [[38.4, -11], [37.4, 4]], 1.6); bf(g, MR.b, [[38.2, -10.4], [37.2, 3.6]], 0.9); bf(g, MR.b, [[29, -2], [34, -9]], 0.7); bf(g, MR.b, [[30, 2], [35.6, -6]], 0.7); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fillRect(29, -4.4, 3, 1);
  if (G && hot > 0) { G.glow(g, 38, -3, 15 * hot, MR.b, 0.85 * hot); G.glow(g, 39, -3, 5 * hot, '#ffffff', hot); }
}
// 바닥: 겨눈 적의 발밑에서 바람이 세 가닥으로 맴돌고, 내리꽂힌 뒤에는 둥글게 꺼진 자국과 푸른 금이 남아 천천히 식는다
kind('mr_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), ue = tr.end != null ? V.gclk - tr.end : -1, t = G.t(V, time), i, k, R = (p.big ? 30 : 24) * G.out(el / 0.3), hot = ue < 0 ? 0 : 1 - G.u01(ue / 3.6);
  g.save(); g.globalAlpha = fo;
  if (ue < 0) { g.translate(x, y + 6); g.scale(1, 0.55); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (i = 0; i < 3; i++) [[MR.b, 4.4, 0.25], [MR.lit, 1.4, 0.9]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = fo * m[2]; g.beginPath(); g.arc(0, 0, R * (0.55 + i * 0.25), t * (5 - i) + i * 2.1, t * (5 - i) + i * 2.1 + 1.9); g.stroke(); }); }
  else { R = p.big ? 46 : 36; G.soft(g, x, y + 5, R * 2.6, '#0c141c', 1, 0.6); G.soft(g, x, y + 5, R * 1.6, '#060a10', 0.9, 0.6);
    g.save(); g.translate(x, y + 5); g.scale(1, 0.58); g.lineCap = 'round';
    for (k = 0; k < 2; k++) for (i = 0; i < 7; i++) { var b = i / 7 * PI * 2 + k * 0.5 + hs(i, k) * 0.3, rr = R * (0.55 + k * 0.42); g.globalCompositeOperation = 'source-over'; g.strokeStyle = '#05080c'; g.lineWidth = 2.2; g.globalAlpha = fo * 0.8; g.beginPath(); g.arc(0, 0, rr, b, b + 0.6); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = MR.b; g.lineWidth = 1.2; g.globalAlpha = fo * hot * 0.9; g.beginPath(); g.arc(0, 0, rr, b, b + 0.6); g.stroke(); }
    g.restore(); g.globalAlpha = fo * hot; G.crack(g, x, y, R * 0.9, 5, 0.9, MR.b); g.globalAlpha = fo; G.embers(g, x, y + 8, R * 2, 34, t, 6, MR.lit, G.n(V, 9), 0.4 + 0.6 * hot); }
  g.restore(); g.globalAlpha = 1;
} });
// 발끝이 그린 초승달 (한 조각): 푸른 호 둘이 엇갈리고 발끝 자리에 작은 빛
kind('mr_moon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, px = p.qx * 16 + 8, py = p.qy * 16 + 2; if (!G) return; g.save(); g.globalAlpha = 1;
  G.slash(g, px, py, p.i * 2.3 + 0.4, 19, f, MR.b, { arc: 2.7, w: 0.36, dir: p.i % 2 ? 1 : -1, stay: 0.55, tail: 0.8 });
  G.slash(g, px, py, p.i * 2.3 + 0.4, 14, f, MR.lit, { arc: 2.2, w: 0.2, dir: p.i % 2 ? 1 : -1, stay: 0.5 });
  if (f < 0.4) G.flare(g, px, py, 9 * (1 - f / 0.4) + 1, MR.lit, 1 - f / 0.4, p.i);
  if (!V.lite) G.sparks(g, px, py, f, p.i * 7, MR.lit, { n: 5, r: 18, up: 0.5, len: 5, w: 1.1 });
  g.restore(); g.globalAlpha = 1;
} });
kind('mr_scale', { L: 0, draw: function (g, p, f, time, V, x, y) { var i, k, a = 1 - sg(f, 0.5, 1), n = DS.ultMotion.compact(V) ? 2 : p.n > 2 ? 5 : 4; for (k = 1; k <= n; k++) { var u = V.calmN ? 1 : X.ease(sg(f, k * 0.03, k * 0.03 + 0.18)); if (!u) continue; for (i = 0; i < k * 7; i++) { var b = i / (k * 7) * PI * 2 + k * 0.4, r = k * 13 * u; g.globalAlpha = a * (V.calmN ? 0.45 : 0.8); g.strokeStyle = k % 2 ? MR.b : MR.lit; g.lineWidth = 1.7; g.beginPath(); g.arc(x + cos(b) * r, y + 6 + sin(b) * r * 0.6, 5, b - 1.4, b + 1.4); g.stroke(); } } g.globalAlpha = 1; } });
// 바람과 구름은 같은 박자를 읽는다. 마지막에 떨어진 자국은 밀리는 적을 따라가지 않는다.
function mrActive(V, a) {
  var w = V.vu[a.tid];
  return !a.cut && (a.done || (DS.ultMotion.visibleCaster(V, a) && (a.tid == null || (w && !w.gone && !w.u.dead))));
}
// 구름의 감긴 속과 푸른 아랫면. 꼭대기에서 갈라진 두 덩이가 땅을 치면 옆으로 흩어진다.
function mrCloud(g, x, y, s) {
  g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(s, Math.abs(s));
  function row(c, r) { g.fillStyle = c; for (var j = 0; j < r.length; j += 4) g.fillRect(r[j], r[j + 1], r[j + 2], r[j + 3]); }
  row('#234570', [-17,0,30,4,-11,-3,26,7,-4,-7,13,13,-1,-9,7,2,12,-1,6,4,-8,4,19,2]);
  row('#6ea9e1', [-16,0,33,2,-10,-3,24,6,-3,-6,11,11,-7,3,17,2]);
  row('#c4eeff', [-13,0,29,1,-10,-3,23,4,-3,-6,11,8,-1,-8,7,4,1,2,6,2,-5,2,4,1]);
  row(W, [-9,-3,7,1,-6,-1,9,1,-3,-6,3,5,-1,-8,6,3,4,-6,3,2,6,-4,2,3,9,-3,4,1,13,-1,3,1,0,0,4,2]);
  row('#6296d2', [-1,-4,5,2,3,-2,2,3,1,1,3,1]); g.restore();
}
kind('mr_gale', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, calm = V.calmN, low = DS.ultMotion.compact(V);
  if (a.done || !mrActive(V, a)) return;
  p.tid = a.tid;
  var q = U.follow(V, p), t = V.gclk - a.at, rise = X.ease(sg(t, a.first - .1, a.first + .27));
  var fall = sg(t, a.last - .32, a.last), z = fall * fall, pulse = 1 - sg(t - a.hit, 0, .22);
  var h = (a.big ? 51 : 40) * rise, r = (a.big ? 33 : 27) * (1 - .72 * z);
  var i, j, u, b, x, y, w, s, n = low ? 13 : 22;
  g.save(); g.translate(Math.round(q[0]), Math.round(q[1] + 5)); g.scale(a.s, 1);
  g.globalAlpha = min(1, t * 6) * (calm ? .58 : .91);
  // 구름 위로 솟은 꼬리의 비늘이 한 줄로 접히며 마지막 박자에 땅에 닿는다.
  if (rise > .1) {
    var tail = [], bend = calm ? 0 : 7 * t;
    for (i = 0; i <= n; i++) {
      u = i / n;
      x = Math.round((a.big ? 13 : 8) * sin(bend + 7 * u) * u * (1 - z));
      y = Math.round(-rise * ((1 - z) * 22 + u * (a.big ? 59 : 36)));
      tail.push([x, y]);
    }
    bf(g, MR.d, tail, function (v) { return (1 + 4 * v + 3 * fall) * rise; });
    bf(g, a.big ? '#39defa' : MR.lit, tail, function (v) { return (3 * v + 2 * fall) * rise; });
    if (a.big && !low) for (i = 2; i < n; i += 3) {
      x = tail[i][0]; y = tail[i][1]; w = 2 + i / 5;
      poly(g, W, [[x-w,y-3],[x,y],[x+w,y-3],[x,y+3]]);
    }
  }
  if (a.big && rise > .2) for (s = -1; s <= 1; s += 2)
    mrCloud(g, s * (22 + 13 * rise + 9 * z), -h * .77 + s * 4 + z * 23, s * rise);
  // 각 타격이 활꼴의 바람 한 겹을 밀어 올린다. 압축된 앞날은 희고 뒷면은 깊은 남색이다.
  for (i = 0; i < (rise ? (a.big && !low ? 3 : 2) : 1); i++) {
    var u0 = i / 3, rad = r * (.61 + .33 * rise - .14 * i + .27 * pulse);
    var tilt = calm ? .2 : .18 * sin(t * 9 + i * 2), phase = calm ? 0 : t * 8 + i * 2;
    var P = [], R = [];
    for (j = 0; j <= n; j++) {
      u = j / n; b = (u - .5) * 4.4 + phase;
      x = Math.round(rad * sin(b));
      y = Math.round(x * tilt + rad * cos(b) * .22 - (1 - z) * h * (.82 - u0 + .4 * (u - .5)));
      w = (a.big ? 4 : 3) * sin(PI * u) * (.36 + u);
      P.push([x, y]); R.unshift([x, y + Math.round(w + 1)]);
    }
    poly(g, a.big ? '#1454aa' : MR.d, P.concat(R));
    bf(g, a.big ? '#39defa' : '#acf1ff', P, function (v) { return 2.25 * sin(PI * v); });
    bf(g, W, P, function (v) { return 1.06 * sin(PI * v); });
  }
  if (!calm) for (i = 0; i < (low ? 4 : 13); i++) {
    u = (t * .93 + hs(i, 27)) % 1; b = u * 8 + i * 3;
    x = Math.round((r + 6) * cos(b)); y = Math.round(-u * (h + 9) + z * u * h);
    g.fillStyle = i % 3 ? W : '#73efff'; g.fillRect(x, y, 2, fall ? 3 + Math.round(12 * z) : 2);
  }
  g.restore();
} });
// 내리꽂힌 바람이 좌우로 쪼개지며 흙을 들어 올린다. 흙은 먼저 떨어지고 구름은 뒤늦게 풀린다.
kind('mr_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var low = DS.ultMotion.compact(V), t = V.calmN ? .36 : f, k = X.ease(sg(t, 0, .55)), s, i;
  var r = (p.big ? 54 : 40) * k, h = (p.big ? 61 : 38) * (1 - sg(t, 0, .48));
  // 멈칫하는 동안에도 꼬리와 구름을 남겨 둔다. 지면을 치는 순간은 폭이 0이 되는 부채보다 굵게 그린다.
  var catchup = 1 - sg(t, 0, .22), cloud = p.big ? catchup : 0;
  if (catchup) {
    g.save(); g.translate(x, y + 5); g.globalAlpha = catchup;
    pk(g, MR.d, p.big ? '#38dffc' : MR.b, [[-7,-h],[-4,-10],[0,0],[4,-10],[7,-h]], 2);
    poly(g, W, [[-4,-h],[0,-h+7],[4,-h],[0,-2]]);
    for (i = 1; i <= 3; i++) {
      var top = -h + i * (h - 9) / 4;
      poly(g, W, [[-5,top-3],[0,top],[5,top-3],[0,top+4]]);
    }
    g.restore();
  }
  for (s = -1; s <= 1; s += 2) {
    g.save(); g.translate(x, y + 5); g.scale(s, 1); g.globalAlpha = 1 - sg(f, .28, 1);
    if (h > 0 && r > 1) {
      var P = [[0,-h],[3,-h*.52],[6,-h*.3],[r*.63,-h*.73],[r*.46,-h*.22],[r,-h*.36],[r*.66,-2],[0,3]];
      pk(g, MR.d, p.big ? '#24c4ff' : MR.b, P, 2);
      poly(g, W, [[0,0],[0,-h*.74],[4,-h*.14],[r*.46,-h*.48],[r*.3,-3],[r*.88,-h*.26],[0,1]]);
    }
    mrCloud(g, r + (44 - r) * cloud, -3 - 9 * sin(PI * t) - (13 - 4 * s) * cloud, (.4 + .7 * k + .6 * cloud) * (p.big ? 1 : .73));
    if (!V.calmN) for (i = 0; i < (low ? 3 : 8); i++) {
      var u = min(1, t * (1.1 + hs(i, 3))), d = Math.round(r * (.32 + hs(i, s) * .9));
      if (u >= 1) continue;
      var v = -Math.round((12 + 26 * hs(i, 59)) * 4 * u * (1 - u));
      g.fillStyle = '#293251'; g.fillRect(d - 1, v, 4, 3); g.fillStyle = i % 2 ? '#c6a779' : MR.lit; g.fillRect(d, v - 1, 3, 2);
    }
    g.restore();
  }
} });
// 푸른 용의 머리 (오른쪽을 본다. 한 번 구워 둔다): 사슴뿔, 흰 갈기, 긴 수염
function mrHead() { return b0.bake('mrHead', 260, 190, function (q) { q.translate(96, 100); q.lineJoin = q.lineCap = 'round'; function sh(fn, c, w) { q.beginPath(); fn(); q.lineWidth = w || 6; q.strokeStyle = '#0c1c40'; q.stroke(); q.fillStyle = c; q.fill(); } var gr, i; for (i = 0; i < 9; i++) { var b = 2.2 + i * 0.26; sh(function () { q.moveTo(-10 + cos(b) * 26, sin(b) * 26 - 4); q.quadraticCurveTo(cos(b - 0.3) * 70 - 10, sin(b - 0.3) * 62 - 4, cos(b + 0.1) * (84 + 10 * (i % 2)) - 10, sin(b + 0.1) * 72 - 4); q.quadraticCurveTo(cos(b + 0.3) * 52 - 10, sin(b + 0.3) * 50 - 4, cos(b + 0.34) * 26 - 10, sin(b + 0.34) * 26 - 4); }, i % 2 ? '#ffffff' : '#c8ecff', 4); }
  [[0, '#f8e0a0'], [1, '#d8a850']].forEach(function (m) { var o = m[0] * -12; q.strokeStyle = '#0c1c40'; q.lineWidth = 12; q.beginPath(); q.moveTo(4 + o, -28); q.quadraticCurveTo(-14 + o, -58, -44 + o, -74); q.moveTo(-16 + o, -56); q.quadraticCurveTo(-10 + o, -76, -18 + o, -90); q.stroke(); q.strokeStyle = m[1]; q.lineWidth = 6.4; q.stroke(); });
  gr = q.createLinearGradient(0, -34, 0, 34); gr.addColorStop(0, '#b0f0ff'); gr.addColorStop(0.35, '#3cb0f0'); gr.addColorStop(1, '#144c9c'); sh(function () { q.moveTo(-26, -22); q.quadraticCurveTo(4, -42, 40, -26); q.quadraticCurveTo(70, -26, 104, -12); q.quadraticCurveTo(116, -4, 108, 4); q.lineTo(54, 6); q.lineTo(20, 12); q.lineTo(-24, 26); q.closePath(); }, gr); gr = q.createLinearGradient(0, 10, 0, 40); gr.addColorStop(0, '#2c88d0'); gr.addColorStop(1, '#0c3470'); sh(function () { q.moveTo(-22, 20); q.lineTo(22, 16); q.quadraticCurveTo(58, 22, 90, 22); q.quadraticCurveTo(84, 36, 50, 38); q.quadraticCurveTo(6, 42, -22, 28); q.closePath(); }, gr); q.fillStyle = '#a81c30'; q.beginPath(); q.moveTo(20, 12); q.lineTo(92, 7); q.lineTo(86, 20); q.lineTo(24, 16); q.fill(); q.fillStyle = '#ffffff'; [[92, 5, 1], [78, 6, 1], [64, 7, 1], [48, 8, 1], [82, 21, -1], [64, 21, -1], [46, 19, -1]].forEach(function (o) { q.beginPath(); q.moveTo(o[0] - 4, o[1]); q.lineTo(o[0] + 4, o[1]); q.lineTo(o[0] + 1, o[1] + 10 * o[2]); q.fill(); }); q.fillStyle = '#0c1c40'; q.beginPath(); q.moveTo(14, -20); q.lineTo(44, -14); q.lineTo(38, -5); q.lineTo(18, -8); q.fill(); q.fillStyle = '#fff080'; q.beginPath(); q.moveTo(20, -16); q.lineTo(40, -12); q.lineTo(35, -7); q.lineTo(21, -10); q.fill(); q.fillStyle = '#0c1c40'; q.fillRect(29, -14, 3, 7); q.beginPath(); q.ellipse(98, -7, 4.4, 2.6, 0.3, 0, PI * 2); q.fill(); [[98, 0, 150, -24, 140, 20], [90, 24, 128, 44, 110, 76]].forEach(function (o) { q.strokeStyle = '#0c1c40'; q.lineWidth = 6; q.beginPath(); q.moveTo(o[0], o[1]); q.quadraticCurveTo(o[2], o[3], o[4], o[5]); q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 2.8; q.stroke(); }); q.globalAlpha = 0.6; q.strokeStyle = '#e8fcff'; q.lineWidth = 3; q.beginPath(); q.moveTo(-18, -21); q.quadraticCurveTo(6, -37, 38, -23); q.stroke(); }); }
// 끝내기: 내리꽂은 자리에서 푸른 용이 솟구친다. 몸을 크게 감아 오르며 비늘이 번쩍이고, 화면 위로 꼬리까지 빠져나간다
kind('a2mr_dragon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = mrHead(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), H = y - S.y + 90, t = V.calmN ? 0 : el, n = V.lite ? 34 : 62, len = 0.9, hd = Math.pow(u01(el / (p.dur * 0.94)), 0.92) * (1.1 + len), i, P = [], z = p.big ? 1.15 : 0.95, k; y += 4;
  function at2(v) { v = max(0, v); var b = v * 13 - 1.2 + t * 0.6, r = (15 + 33 * sin(PI * min(1, v * 0.8 + 0.08))) * z; return [x + cos(b) * r * p.s, y - v * H + sin(b) * r * 0.3, sin(b)]; }
  for (i = 0; i <= n; i++) { var v = hd - len * i / n; if (v <= 0) break; P.push(at2(v).concat([(12 * Math.pow(1 - i / n, 0.5) * (i < 3 ? 0.86 : 1) + 1.4) * z, i])); } if (!P.length) return; g.save();
  if (el < 0.9) { var q = el / 0.9; G.pillar(g, x, y + 4, 34 * (1 - q), H * 1.1, MR.b, (1 - q) * 0.9); G.ring(g, x, y + 4, 14 + 200 * G.out(q), MR.lit, 1 - q, { w: 5 * (1 - q) + 1, sq: 0.58 }); G.debris(g, x, y + 4, q, 7, '#8a7a5c', { n: V.lite ? 6 : 14, r: 110, h: 80, s: 4.4 }); }
  var ord = P.slice().sort(function (A, B) { return A[2] - B[2]; }), pass; for (pass = 0; pass < 2; pass++) { var L2 = P.filter(function (o) { return (o[2] > 0) === !!pass; }); for (k = 0; k < 4; k++) L2.forEach(function (o) { var w = o[3], al = pass ? 1 : 0.8; g.globalAlpha = al; if (k === 0) disc(g, '#0c1c40', o[0], o[1], w + 2, w + 1.6); else if (k === 1) disc(g, pass ? '#1c5cb0' : '#123c7c', o[0], o[1], w, w * 0.96); else if (k === 2) disc(g, pass ? '#3cacf0' : '#205ca8', o[0] - w * 0.12, o[1] - w * 0.2, w * 0.76, w * 0.68); else { disc(g, pass ? '#b0f0ff' : '#3c88c8', o[0] - w * 0.24, o[1] - w * 0.44, w * 0.4, w * 0.24); if (o[4] % 2 === 0) { g.strokeStyle = '#0c2c64'; g.lineWidth = 1; g.beginPath(); g.arc(o[0], o[1] + w * 0.1, w * 0.62, 0.3, PI - 0.3); g.stroke(); } if (o[4] % 3 === 0 && w > 4) { poly(g, '#0c1c40', [[o[0] - 4.4, o[1] - w * 0.7], [o[0] + 4.4, o[1] - w * 0.7], [o[0] - p.s * 2, o[1] - w - 9]]); poly(g, '#ffffff', [[o[0] - 2.8, o[1] - w * 0.76], [o[0] + 2.8, o[1] - w * 0.76], [o[0] - p.s * 1.6, o[1] - w - 6.4]]); } } }); }
  g.globalAlpha = 1; P.forEach(function (o) { if (o[4] % 5 === 2) G.glow(g, o[0], o[1], o[3] * 2.4, MR.b, 0.35); }); if (hd < 1.25) { var h = at2(hd), h2 = at2(hd + 0.03), an = Math.atan2(h2[1] - h[1], h2[0] - h[0]); G.glow(g, h[0], h[1], 48 * z, MR.b, 0.7); g.save(); g.translate(h[0], h[1]); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); g.scale(0.36 * z, 0.36 * z); g.imageSmoothingEnabled = true; g.drawImage(im, -96, -100); g.restore(); } for (i = 0; i < P.length; i += 9) G.bolt(g, P[i][0], P[i][1], P[i][0] + (hs(i, Math.floor(el * 16)) - 0.5) * 70, P[i][1] + (hs(i, Math.floor(el * 16) + 3) - 0.5) * 50, MR.lit, 0.7, i + Math.floor(el * 18), { jit: 5, segs: 4, w: 0.9, fork: 1 }); g.restore();
} });
kind('a2mr_night', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 용이 오르는 동안 하늘이 짙푸르게 가라앉고 용 그림자가 땅을 돈다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.3) * (1 - u01((el - p.dur + 0.9) / 0.9)), gr = g.createLinearGradient(0, S.y, 0, S.y + S.h), i, t = V.calmN ? 0 : el; g.save(); g.globalAlpha = a; gr.addColorStop(0, '#061438f4'); gr.addColorStop(0.5, '#0a2458b0'); gr.addColorStop(1, '#06102cb0'); g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); G.glow(g, x, y + 5, 96, MR.b, 0.5, 0.56); if (!V.lite) for (i = 0; i < 26; i++) { var q = (hs(i, 3) + t * (0.5 + 0.5 * hs(i, 4))) % 1, px = S.x + S.w * hs(i, 5), py = S.y + S.h * (1 - q); g.globalAlpha = a * 0.55 * sin(PI * q); bf(g, MR.lit, [[px, py + 15], [px, py - 15]], 0.8); } g.restore(); g.globalAlpha = 1;
} });
function mrFluff(k) { return b0.bake('mrFluff' + k, 150, 90, function (q) {      // 두루마리 구름 (원점 75, 66). k 1 은 금빛
  q.translate(75, 66); var C = [[-46, 0, 17], [-24, -14, 23], [6, -22, 27], [34, -8, 21], [52, 3, 14]]; q.fillStyle = k ? '#6c4010' : '#28486c'; C.forEach(function (o) { q.beginPath(); q.arc(o[0], o[1], o[2] + 4, 0, PI * 2); q.fill(); }); q.fillRect(-60, -4, 124, 22); q.fillStyle = k ? '#ffd870' : '#e4f2ff'; C.forEach(function (o) { q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); }); q.fillRect(-56, -4, 116, 17); q.fillStyle = k ? '#fff4c0' : '#ffffff'; C.forEach(function (o) { q.beginPath(); q.arc(o[0] - 3, o[1] - 4, o[2] * 0.7, 0, PI * 2); q.fill(); }); q.strokeStyle = k ? '#c88828' : '#80a8d0'; q.lineWidth = 3.4; q.lineCap = 'round'; [[-22, -10, 11, 0], [10, -16, 13, 1], [36, -4, 9, 2]].forEach(function (o) { q.beginPath(); for (var i = 0; i <= 22; i++) { var a = i * 0.34 + o[3], r = o[2] * (1 - i / 26); q[i ? 'lineTo' : 'moveTo'](o[0] + cos(a) * r, o[1] + sin(a) * r); } q.stroke(); }); }); }
function mrPeach() { return b0.bake('mrPeach', 110, 110, function (q) {      // 커다란 복숭아 (원점 55, 98)
  q.translate(55, 98); q.lineJoin = 'round'; q.beginPath(); q.moveTo(0, -78); q.bezierCurveTo(14, -66, 44, -62, 42, -32); q.bezierCurveTo(40, -6, 16, 0, 0, 0); q.bezierCurveTo(-16, 0, -40, -6, -42, -32); q.bezierCurveTo(-44, -62, -14, -66, 0, -78); q.closePath(); q.lineWidth = 7; q.strokeStyle = '#48141c'; q.stroke(); var gr = q.createRadialGradient(-12, -32, 4, 0, -30, 50); gr.addColorStop(0, '#fff0c0'); gr.addColorStop(0.5, '#ffb088'); gr.addColorStop(1, '#f05070'); q.fillStyle = gr; q.fill(); q.strokeStyle = '#c83858'; q.lineWidth = 3; q.beginPath(); q.moveTo(0, -76); q.quadraticCurveTo(18, -40, 4, -4); q.stroke(); q.fillStyle = '#48a048'; q.strokeStyle = '#123c18'; [-1, 1].forEach(function (d) { q.beginPath(); q.moveTo(0, -4); q.quadraticCurveTo(d * 22, -22, d * 46, -6); q.quadraticCurveTo(d * 24, 8, 0, -4); q.fill(); q.stroke(); }); q.fillStyle = '#ffffffb0'; q.beginPath(); q.ellipse(-20, -44, 6, 11, 0.4, 0, PI * 2); q.fill(); }); }
// 끝내기: 용이 떠난 자리에 구름바다가 밀려들고, 구름마다 커다란 복숭아가 통통 얹힌다. 각성은 구름이 금빛으로 물들고 하늘만 한 붉은 여의봉이 내리꽂힌다
kind('a2mr_heaven', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var n = V.lite ? 8 : 13, I = b0.ring(x, y, n, 88, 53, 0.15), S = b0.scr(V); G.soft(g, x, y, 122, p.big ? '#4c2c0c' : '#183858', 0.5, 0.6); G.glow(g, x, y, 100, p.big ? '#ffd060' : '#90d0ff', 0.35, 0.6); if (p.big && t > 0.5) { var us = u01((t - 0.5) / 0.28), by = y - 32, oy = -230 * (1 - us * us), w = 13, tp = S.top - 20, gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, '#701018'); gr.addColorStop(0.35, '#ff6848'); gr.addColorStop(0.5, '#ffc0a0'); gr.addColorStop(1, '#880c1c'); g.fillStyle = '#20060a'; g.fillRect(x - w - 2, tp + oy, 2 * w + 4, by - tp + 2); g.fillStyle = gr; g.fillRect(x - w, tp + oy, 2 * w, by - tp); var gd = g.createLinearGradient(x - w, 0, x + w, 0); gd.addColorStop(0, '#905008'); gd.addColorStop(0.4, '#fff4a8'); gd.addColorStop(1, '#a86008'); [[by - 17, 17], [by - 27, 5], [by - 72, 5], [by - 80, 3]].forEach(function (o) { g.fillStyle = '#20060a'; g.fillRect(x - w - 4, o[0] + oy - 1.5, 2 * w + 8, o[1] + 3); g.fillStyle = gd; g.fillRect(x - w - 2.6, o[0] + oy, 2 * w + 5.2, o[1]); }); var e = t - 0.78; if (e > 0) { G.glow(g, x, by, 60, '#ffd060', max(0.25, 1 - e)); if (e < 0.8) { G.ring(g, x, y, 20 + 110 * G.out(e / 0.8), '#fff0a0', 1 - e / 0.8, { w: 6, sq: 0.6 }); G.sparks(g, x, by, e / 0.8, 3, '#ffe080', { n: 14, r: 70, up: 0.6, len: 10 }); } } }
  I.forEach(function (o) { var k = o[2], T = k * 0.035, u = G.out((t - T) / 0.4), z = (o[1] < y ? 0.5 : 0.4) * (0.85 + 0.3 * hs(k, 3)), dx = (o[0] - x) * 0.7 * (1 - u), by = 2.5 * sin(tm * 2 + k * 1.3), d = k % 2 ? -1 : 1; if (t < T) return; b0.stamp(g, mrFluff(p.big ? 1 : 0), o[0] + dx, o[1] + by, 75, 66, 0, z * d, z, u); if (k % 2 === 0) { var pu = (t - 0.35 - k * 0.04) / 0.25; if (pu > 0) { var h = pu < 1 ? -90 * (1 - pu * pu) : -7 * Math.abs(sin((pu - 1) * 3)) * Math.exp(-(pu - 1) * 0.6); b0.stamp(g, mrPeach(), o[0] + dx, o[1] + by - 15 * z / 0.45 + h, 55, 98, 0.06 * sin(tm * 2 + k), 0.27 * (o[1] < y ? 1.15 : 0.95)); if (pu > 1 && pu < 2.4) G.flare(g, o[0], o[1] - 26, 20 * (2.4 - pu), '#ffffff', 1, k); } } }); for (i = 0; i < (V.lite ? 6 : 20); i++) { var q = (tm * 0.35 + hs(i, 3)) % 1; put(g, S.x + S.w * hs(i, 5) + 14 * sin(tm * 2 + i), S.top + (y + 50 - S.top) * q, 1, 0.6, tm * 2 + i, function () { disc(g, '#ff88a8', 0, 0, 2.7, 1.5); disc(g, '#ffd8e4', -0.6, -0.3, 1.5, 0.7); }); } g.restore();
} });
two('mori', function (id, big, B) { reg(id, big, { motion: big ? '구름 위에서 용꼬리처럼 떨어지기' : '차올려 돌고 발뒤꿈치로 꽂기',
  cast: function (c) {
    con(c);
    var q = marks(c)[0] || [c.cx, c.cy], e = B[B.length - 1];
    c.dim(e + (big ? 0.7 : 0.15)).castPose(MR.b).sfx('step');
    var a = DS.ultMotion.bindCast(c, 'mr', null, { first: B[0], last: e, big: big, s: c.s0, tid: DS.ultMotion.castTarget(c), hit: -1 });
    c.fx('mr_gale', { a: a, x: q[0], y: q[1], tid: a.tid, lx: q[0], ly: q[1], dur: e + .08 });
    c.fx('mr_air', { a: a, x: q[0], y: q[1], tid: a.tid, lx: q[0], ly: q[1], s: c.s0, big: big, H: big ? 76 : 52, ts: B, dur: e + 0.25 });
    c.at(e - 0.24, function () { if (!a.done && mrActive(c.V, a)) c.sfx('fallWhistle'); });
    // 8.9.32 잔손질: 겨눈 적의 발밑에 푸른 고리가 먼저 켜진다. 차는 발끝마다 푸른 초승달이 남고, 내리꽂으면 푸른 고리와 흙이 터진 뒤 갈라진 바닥이 천천히 식는다
    K.G.buzz(c, 16); c.mrT = { }; e5fx(c, 'mr_ground', { x: q[0], y: q[1], big: big, track: c.mrT, dur: e + 4.4 });
  },
  cancel: function (c) { DS.ultMotion.cancelCast(c); if (c.mrT) c.mrT.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    if (!c.ids || !c.ids.length) { DS.ultMotion.cancelCast(c); return; }
    if (c.mr.cut) return;
    var q = marks(c)[0] || [c.cx, c.cy, null];
    c.mr.tid = c.ids[0]; c.mr.done = L;
    c.mr.hit = c.V.gclk - c.mr.at;
    if (L) c.fx('mr_break', { x: q[0], y: q[1], big: big, dur: big ? .84 : .67 });
    c.sfx(L ? 'slam' : 'kick').shake(L ? (big ? 0.46 : 0.34) : 0.13).stop(L ? 0.09 : 0.02); if (L) { c.boom('slam').light(q[0], q[1], 42, MR.b, 0.6, 0.4).fx('mr_scale', { x: q[0], y: q[1], n: big ? 4 : 2, dur: 4.2 }); c.fx('shock', { x: q[0], y: q[1] + 0.3, r0: 8, r: big ? 60 : 42, w: 5, c: MR.lit, dust: '#d8d0b8', dur: 0.42 }); if (big) c.flash(W, 0.09); bits(c, q[0], q[1], ['#c8b890', W, MR.b], 10);
      c.at(0.38, function (c2) { if (c.e5Cut) return; c2.sfx('wind').sfx('emberPop'); e5fx(c, 'a2mr_heaven', { x: q[0], y: q[1], big: big, dur: 4.4 }); K.G.buzz(c2, [12, 30, 12, 30, 12]); if (big) c2.at(0.78, function (c3) { if (!c.e5Cut) { c3.boom('slam').sfx('holy').shake(0.42); K.G.buzz(c3, 110); } }); }); e5fx(c, 'a2mr_night', { lo: !big, x: q[0], y: q[1], dur: big ? 4.2 : 3.8 }); e5fx(c, 'a2mr_dragon', { x: q[0], y: q[1], s: c.s0, big: big, dur: big ? 2 : 1.8 }); c.sfx('hf_roar'); [0.5, 1].forEach(function (t) { c.at(t, function (c2) { if (c.e5Cut) return; c2.sfx('thunder').shake(0.14); K.G.buzz(c2, 20); }); }); e5fx(c, 'mr_quake', { x: q[0], y: q[1], big: big, dur: big ? 1.2 : 1 }); if (c.mrT) c.mrT.end = c.V.gclk; e5end(c, MR.b, big ? 0.28 : 0.22); K.G.buzz(c, [80, 40, 150]);
    } else { e5fx(c, 'mr_moon', { x: q[0], y: q[1], qx: q[0], qy: q[1] - (i ? (big ? 4.4 : 3) : 0.4), i: i, dur: 0.34 }); K.G.buzz(c, 24); } } }); });

// ───────── 대위 ─────────
var DW = { ink: '#183448', b: '#58b0e8', d: '#2c70a8', lit: '#e8faff', c: '#6c98b8', l: '#a8cce0', bell: '#f0c040', cl: '#f0f8ff' };
// 8.9.36 다시 그림: 해태의 몸. 푸른 잿빛 몸은 등에서 배로 둥근 명암, 갈기와 꼬리의 곱슬은 알마다 흰 빛에서 물빛으로, 금빛 뿔과 방울은 제 빛깔로 빛난다. 젖은 등에 윤이 흐른다
function e2dwCurl(g, x, y, r, big, k) { var gr = g.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.55, big ? (k % 2 ? '#8cd0ff' : '#e8f8ff') : '#eaf6ff'); gr.addColorStop(1, big ? (k % 2 ? '#3c88d0' : '#9ccce8') : '#a8c8e0'); ell(g, x, y, r, r); g.lineWidth = 2; g.strokeStyle = DW.ink; g.stroke(); g.fillStyle = gr; g.fill(); }
function e2dwBeast(g, G, big, t) {      // 발밑이 원점, 머리가 +x
  var gr, i, b; g.lineJoin = 'round';
  [[-26, -20, 8], [-31, -29, 7], [-23, -33, 7]].forEach(function (q, k) { e2dwCurl(g, q[0], q[1] + sin(t * 3 + k) * 1.2, q[2], big, k); });
  [-15, -6, 9, 17].forEach(function (q, k) { pts(g, [[q - 5, -14], [q + 5, -14], [q + 6, 0], [q - 5, 0]]); g.lineWidth = 2.2; g.strokeStyle = DW.ink; g.stroke(); gr = g.createLinearGradient(q - 5, 0, q + 6, 0); gr.addColorStop(0, k % 2 ? '#9cc4dc' : '#5c88ac'); gr.addColorStop(1, k % 2 ? '#4c7898' : '#2c5478'); g.fillStyle = gr; g.fill(); g.fillStyle = '#e8f4fc'; g.fillRect(q - 5.4, -3, 11.8, 3); g.fillStyle = DW.ink; g.fillRect(q - 5.4, -3.6, 11.8, 0.8); });
  g.beginPath(); g.moveTo(-24, -14); g.bezierCurveTo(-24, -36, 14, -38, 22, -28); g.bezierCurveTo(26, -14, 14, -9, 0, -9); g.bezierCurveTo(-12, -9, -24, -7, -24, -14); g.closePath(); g.lineWidth = 3; g.strokeStyle = DW.ink; g.stroke(); gr = g.createLinearGradient(0, -36, 0, -8); gr.addColorStop(0, '#b4d8ec'); gr.addColorStop(0.45, DW.c); gr.addColorStop(1, '#3c607c'); g.fillStyle = gr; g.fill();
  for (i = 0; i < 4; i++) { disc(g, '#4c7898', -15 + i * 8, -22.4 + (i % 2) * 5, 3.6, 2.6); disc(g, DW.l, -15.4 + i * 8, -23 + (i % 2) * 5, 3, 2); }
  g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-4, -32, 15, 1.8, -0.04, 0, PI * 2); g.fill();
  for (i = 0; i < 10; i++) { b = i * 0.628 + t * 0.4; e2dwCurl(g, 25 + cos(b) * 17, -36 + sin(b) * 17, 8, big, i); }
  gr = g.createRadialGradient(22, -42, 2, 27, -36, 16); gr.addColorStop(0, '#c0e0f0'); gr.addColorStop(0.6, DW.c); gr.addColorStop(1, '#3c607c'); ell(g, 27, -36, 15, 14); g.lineWidth = 2.6; g.strokeStyle = DW.ink; g.stroke(); g.fillStyle = gr; g.fill();
  gr = g.createRadialGradient(34, -33, 1, 36, -31, 8); gr.addColorStop(0, '#e4f2fa'); gr.addColorStop(1, '#88b4d0'); ell(g, 36, -31, 8, 7); g.lineWidth = 2; g.stroke(); g.fillStyle = gr; g.fill();
  disc(g, DW.ink, 42, -34, 2.4, 2); disc(g, '#ffffff', 41.4, -34.6, 0.7, 0.5); disc(g, DW.ink, 29, -40, 4.8, 4.8); disc(g, '#ffffff', 29, -40, 4, 4); disc(g, DW.ink, 30.4, -40, 2.2); disc(g, '#ffffff', 31, -41, 0.8);
  pts(g, [[22, -48], [25, -63], [30, -49]]); g.lineWidth = 1.8; g.strokeStyle = DW.ink; g.stroke(); gr = g.createLinearGradient(22, 0, 30, 0); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(0.5, '#f0d070'); gr.addColorStop(1, '#a87c20'); g.fillStyle = gr; g.fill();
  bf(g, DW.ink, [[32, -26], [37, -25], [42, -27]], 0.9);
  ell(g, 20, -15, 4.4, 4.6); g.lineWidth = 1.8; g.strokeStyle = DW.ink; g.stroke(); gr = g.createRadialGradient(18.6, -16.6, 0.4, 20, -15, 4.6); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, DW.bell); gr.addColorStop(1, '#9c6c10'); g.fillStyle = gr; g.fill(); disc(g, '#50380c', 20, -13, 1);
  if (G) { G.glow(g, 25, -60, 8 + 2 * sin(t * 7), '#ffe890', 0.8); G.glow(g, 20, -15, 7, DW.bell, 0.6); }
}
kind('dw_cloud', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 구름이 풀린 자리에 해태가 선다. 부르르 털 때 온몸이 떤다
  var G = K.G, el = f * p.dur, a = min(1, f * 8) * min(1, (1 - f) * 5), op = X.ease(sg(el, p.t0 - 0.22, p.t0)), t = V.calmN ? 0 : el, sh = op >= 1 && !V.calmN ? sin(el * 46) * 3.6 * (1 - sg(el, p.t0 + 0.3, p.t0 + 0.5)) : 0, X1 = x + p.s * 22, z = p.sz;
  if (!(op > 0)) return; g.save(); if (G) { g.globalAlpha = 1; G.soft(g, X1, y + 10, 40 * z, '#000000', 0.35 * a, 0.3); G.glow(g, X1 + p.s * 10 * z, y - 24 * z, 46 * z, DW.b, 0.3 * a); }
  if (G && !V.lite && sh) [-5, 5].forEach(function (d) { put(g, X1 + d, y + 9, p.s * z, z * op, 0, function () { g.globalAlpha = a * 0.16; e2dwBeast(g, null, p.big, t); }); });
  put(g, X1 + sh, y + 9, p.s * z, z * op, sh * 0.02, function () { g.globalAlpha = a; e2dwBeast(g, G, p.big, t); });
  g.restore(); g.globalAlpha = 1;
} });
kind('dw_down', { L: 1, draw: function (g, p, f, time, V, x, y) { var w = V.vu[p.uid], o = out(f); if (w) w.alpha = max(0.02, sg(f, 0.1, 0.4)); g.globalAlpha = 1 - f; g.fillStyle = DW.cl; puffs(g, [0, 1, 2, 3, 4, 5].map(function (i) { return [x + cos(i * 1.05) * 22 * o, y + sin(i * 1.05) * 14 * o, 8 * (1 - f)]; })); g.globalAlpha = 1; } });
kind('dw_shake', { L: 1, draw: function (g, p, f, time, V, x, y) { var i, R = p.r * 14; for (i = 0; i < 14; i++) { var b = i * 0.449, u = out(f * (0.8 + hs(i, 3) * 0.4)); g.globalAlpha = 1 - f; put(g, x + cos(b) * R * u, y - 8 + sin(b) * R * 0.62 * u - sin(PI * f) * 14, 1, 1, b + PI / 2, function () { pk(g, DW.ink, DW.b, [[0, -5], [2.6, 1], [0, 3.6], [-2.6, 1]], 1.2); }); } g.globalAlpha = (1 - f) * 0.6; g.strokeStyle = DW.lit; g.lineWidth = 2; ell(g, x, y + 5, R * f, R * f * 0.62); g.stroke(); g.globalAlpha = 1; } });
kind('dw_rain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비가 내리고, 모인 빗물이 큰 물결로 일어선다
  var el = f * p.dur, a = min(1, f * 5) * min(1, (1 - f) * 5), i, t = V.calmN ? 0 : el, u = X.ease(sg(el, p.go - 0.45, p.go)), v = sg(el, p.go, p.dur); for (i = 0; i < p.n; i++) { var k = (hs(i, 3) + t * 1.7) % 1; g.globalAlpha = a * 0.75; bf(g, DW.lit, [[x + (hs(i, 5) - 0.5) * 170 - k * 12, y - 90 + k * 130], [x + (hs(i, 5) - 0.5) * 170 - k * 12 - 2.4, y - 78 + k * 130]], 0.9); } if (u) { var R = 16 + out(v) * 46, h = 34 * u * (1 - v * 0.8), m = 60, A = [], C = []; for (i = 0; i <= m; i++) { var b = i / m * PI * 2, w = h * (0.9 + 0.1 * sin(b * 5 + t * 5)); A.push([x + cos(b) * R, y + 9 + sin(b) * R * 0.6]); C.push([x + cos(b) * R * 1.08, y + 9 - w + sin(b) * R * 0.6]); } g.globalAlpha = a * 0.7 * (1 - v); for (i = 0; i < m; i++) poly(g, Math.floor(i / 5) % 2 ? DW.b : DW.d, [A[i], A[i + 1], C[i + 1], C[i]]); g.globalAlpha = a * (1 - v * 0.7); bf(g, DW.lit, C, 1.7); } g.globalAlpha = 1;
} });
// 8.9.32 잔손질: 둘레 3칸에 물빛 고리가 먼저 번지고, 털 때마다 물 고리가 퍼지며 맞은 자리에 물보라가 선다. 끝에는 큰 물 고리가 터지고 젖은 바닥에 물빛이 오래 남는다
// 8.9.34 통째로 다시 짰다: 맞댄 두 주먹(그림판의 금빛 주먹에 물빛)과 내려오는 구름, 물방울은 빛이 비치는 방울 꼴. 바닥은 처음부터 끝까지 이 영웅의 것이다
function dwDrop(g, x, y, an, z) {      // 물방울 하나: 뾰족한 꼬리가 an 의 반대쪽
  var gr; g.save(); g.translate(x, y); g.rotate(an); g.scale(z, z); g.lineJoin = 'round';
  g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-1, -3.4, 2, -3); g.arc(2, 0, 3, -PI / 2, PI / 2); g.quadraticCurveTo(-1, 3.4, -7, 0); g.closePath(); g.lineWidth = 1.5; g.strokeStyle = DW.ink; g.stroke();
  gr = g.createRadialGradient(2.6, -1, 0.3, 1.5, 0, 4.4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#a8e0ff'); gr.addColorStop(1, DW.d); g.fillStyle = gr; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(3, -1.2, 1, 0.6, 0.5, 0, PI * 2); g.fill(); g.restore();
}
kind('dw_fists', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 두 주먹이 탁 맞닿고, 그 위로 구름 한 조각이 내려와 풀린다
  var G = K.G; if (!G) return; var el = f * p.dur, dn = X.ease(sg(el, 0.05, p.t0 - 0.2)), op = X.ease(sg(el, p.t0 - 0.22, p.t0)), a = min(1, f * 8) * (1 - op), im = DS.blImg ? DS.blImg('fx-palmwind') : null, gap = 2 + 14 * (1 - G.u01(el / 0.16)), X1 = x + p.s * 22, Y1 = y - 10 - (1 - dn) * 78, k = G.u01((el - 0.16) / 0.3), i, CL = ['#9cb8d0', '#dcecf8', '#ffffff'], iw = 30, ih = iw * 117 / 157;
  if (!(a > 0)) return; g.save(); g.globalAlpha = 1;
  G.glow(g, x, y - 14, 22, DW.b, 0.6 * a);
  if (im) [-1, 1].forEach(function (sd) { g.save(); g.translate(x - sd * gap, y - 14); g.scale(sd, 1); g.globalAlpha = a; g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, -iw + 2, -ih / 2, iw, ih); g.restore(); });
  else [-1, 1].forEach(function (sd) { g.globalAlpha = a; disc(g, DW.ink, x - sd * (gap + 9), y - 14, 9, 8); disc(g, '#f0c060', x - sd * (gap + 9), y - 14, 7.6, 6.6); });
  g.globalAlpha = 1; if (k > 0 && k < 1) { G.ring(g, x, y - 14, 4 + out(k) * 26, DW.lit, (1 - k) * a, { w: 2.2, sq: 1 }); G.flare(g, x, y - 14, 14 * (1 - k) + 2, DW.lit, (1 - k) * a, 0.3); for (i = 0; i < 8; i++) { var b = i / 8 * PI * 2 + 0.3, d = 8 + out(k) * 24; g.globalAlpha = (1 - k) * a; dwDrop(g, x + cos(b) * d, y - 14 + sin(b) * d, b, 0.7); } }
  g.globalAlpha = 1; G.glow(g, X1, Y1, 34, DW.lit, 0.35 * a);
  [[-15, 4, 0.7], [15, 4, 0.7], [-7, -8, 0.75], [8, -7, 0.75], [0, 0, 1]].forEach(function (q, n) { var r = 14 * q[2] * (1 + op * 0.5), cx = X1 + q[0] * (1 + op * 1.4), cy = Y1 + q[1]; g.globalAlpha = a; disc(g, CL[0], cx, cy + r * 0.2, r * 1.06, r * 0.92); disc(g, CL[1], cx, cy, r, r * 0.86); disc(g, CL[2], cx - r * 0.24, cy - r * 0.28, r * 0.6, r * 0.46); });
  g.restore(); g.globalAlpha = 1;
} });
// 바닥: 둘레 3칸에 물이 얇게 깔리고 잔물결이 퍼진다. 털 때마다 물결이 한 번 크게 인다. 끝에는 큰 물결이 화면 끝까지 밀려나고 물기둥이 둘러 솟는다. 젖은 자국과 물빛이 오래 남는다
kind('dw_wet', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), o = G.out(el / 0.4), ue = tr.end != null ? V.gclk - tr.end : -1, k, u, t = G.t(V, time), b, R = 58 * o, i;
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 4, R * 1.6, '#0c2a44', 0.6, 0.6); G.pool(g, x, y, R * 1.05, DW.b, 0.42);
  g.save(); g.translate(x, y + 5); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.strokeStyle = DW.lit; g.lineWidth = 1.2; g.globalAlpha = fo * 0.7; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.stroke(); g.lineWidth = 4; g.strokeStyle = DW.b; g.globalAlpha = fo * 0.25; g.stroke(); g.restore(); g.globalAlpha = fo;
  for (k = 0; k < 3; k++) { u = (t * 0.5 + k / 3) % 1; G.ring(g, x, y + 5, 6 + u * (R - 6), k % 2 ? DW.lit : DW.b, (1 - u) * 0.6, { w: 1.4, sq: 0.6, core: false }); }
  p.ts.forEach(function (T) { var q = (el - T) / 0.5; if (q > 0 && q < 1) { G.ring(g, x, y + 5, 10 + G.out(q) * 64, DW.lit, (1 - q) * 0.9, { w: 3, sq: 0.6 }); } });
  for (i = 0; i < (V.lite ? 4 : 8); i++) { b = hs(i, 2) * PI * 2; u = (t * 0.7 + hs(i, 4)) % 1; G.flare(g, x + cos(b) * R * (0.2 + 0.7 * hs(i, 6)), y + 5 + sin(b) * R * 0.6 * (0.2 + 0.7 * hs(i, 6)), 5 * sin(PI * u), DW.lit, 0.8 * sin(PI * u), i); }      // 물 위의 반짝임
  if (ue >= 0) { if (ue < 0.9) { u = ue / 0.9; g.globalAlpha = 1; G.ring(g, x, y + 5, 30 + G.out(u) * 150, DW.lit, (1 - u) * 0.85, { w: 3.6, sq: 0.6 }); G.ring(g, x, y + 5, 20 + G.out(u) * 110, DW.b, (1 - u) * 0.7, { w: 5, sq: 0.6 });
      for (k = 0; k < 14; k++) { b = k / 14 * PI * 2; g.globalAlpha = 1 - u; disc(g, '#ffffff', x + cos(b) * (30 + G.out(u) * 150), y + 5 + sin(b) * (30 + G.out(u) * 150) * 0.6 - 2, 2.2 * (1 - u) + 0.6); } }
    for (k = 0; k < 8; k++) { u = G.u01((ue - k * 0.04) / 0.8); if (u > 0 && u < 1) { b = k / 8 * PI * 2 + 0.3; g.globalAlpha = 1; G.pillar(g, x + cos(b) * 46, y + 6 + sin(b) * 46 * 0.6, 7, (p.big ? 76 : 44) * sin(PI * G.out(u)), DW.b, (1 - u) * 0.9); } }
    g.globalAlpha = fo; if (!V.lite) G.embers(g, x, y + 6, 100, 28, t, 8, DW.lit, 8, 0.8); }
  g.restore(); g.globalAlpha = 1;
} });
// 부르르 턴다: 빛이 비치는 물방울이 사방으로 날고 가는 물안개가 퍼진다 (끝 박자는 더 멀리, 더 많이)
kind('dw_spray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var n = G.n(V, p.big ? 20 : 12), i, b, d, R = p.big ? 74 : 46, a = 1 - f * f;
  g.save(); g.globalAlpha = 1; G.glow(g, x, y - 16, 26, DW.lit, 0.5 * (1 - f)); G.ring(g, x, y - 10, 8 + out(f) * R * 0.8, DW.lit, (1 - f) * 0.5, { w: 1.2, sq: 0.7, core: false });
  for (i = 0; i < n; i++) { b = (i + hs(i, p.i) * 0.7) / n * PI * 2; d = (14 + R * (0.5 + 0.5 * hs(i, 3))) * out(f); g.globalAlpha = a; dwDrop(g, x + cos(b) * d, y - 18 + sin(b) * d * 0.7 + 22 * f * f - 10 * sin(PI * f), Math.atan2(sin(b) * 0.7 + f * 0.8, cos(b)), (p.big ? 1.1 : 0.85) * (0.7 + 0.5 * hs(i, 5))); }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 물방울 왕관이 서고 물빛 고리가 퍼진다. 흰 덩어리는 쓰지 않는다
kind('dw_crown', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, i, px, py, b, d; if (!G) return; g.save();
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 7; g.globalAlpha = 1; G.ring(g, px, py, 3 + out(f) * (p.big ? 16 : 11), DW.b, (1 - f) * 0.9, { w: 1.8 });
    for (i = 0; i < 5; i++) { b = -PI * (0.12 + i * 0.19); d = (p.big ? 13 : 9) * out(f); g.globalAlpha = 1 - f * f; dwDrop(g, px + cos(b) * d, py + sin(b) * d * 1.5 * sin(PI * min(1, f * 1.2 + 0.15)), b, 0.6); } }
  g.restore(); g.globalAlpha = 1;
} });
// 일렁이는 물빛 그물 (한 번 구워 둔다)
function dwNet() { return b0.bake('dwNet', 256, 256, function (q) { var P = [], i, x, y, im = q.createImageData(256, 256), a, b, k; for (i = 0; i < 26; i++) P.push([hs(i, 3) * 256, hs(i, 5) * 256]); for (y = 0; y < 256; y++) for (x = 0; x < 256; x++) { a = b = 1e9; var wx = x + 11 * sin(y * 0.0736 + 1) + 7 * sin(x * 0.0491 + y * 0.0982), wy = y + 11 * sin(x * 0.0736) + 7 * sin(y * 0.0491 - x * 0.0982); for (i = 0; i < 26; i++) { var dx = Math.abs(P[i][0] - wx), dy = Math.abs(P[i][1] - wy), d; if (dx > 128) dx = Math.abs(256 - dx); if (dy > 128) dy = Math.abs(256 - dy); d = Math.sqrt(dx * dx + dy * dy); if (d < a) { b = a; a = d; } else if (d < b) b = d; } k = Math.pow(1 - Math.min(1, (b - a) / 26), 3.2) * (0.35 + 0.65 * hs(0, 1) * (0.5 + 0.5 * sin(wx * 0.05) * sin(wy * 0.05)) * 2); i = (y * 256 + x) * 4; im.data[i] = 150 + 105 * k; im.data[i + 1] = 222 + 33 * k; im.data[i + 2] = 255; im.data[i + 3] = 235 * Math.min(1, k); } q.putImageData(im, 0, 0); }); }
// 깊은 물: 끝 박자에 둘레가 짙푸른 못이 되어 물빛 그물이 오래 일렁인다
kind('a2dw_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = dwNet(); if (!G || !im) return; var el = f * p.dur, a = min(1, el / 0.25) * (1 - u01((el - p.dur + 1.6) / 1.6)), r = p.R * G.out(el / 0.5), t = V.calmN ? 0 : el, i; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 1.5, '#06203c', 1, 0.6); G.soft(g, x, y, r * 1.2, '#08305c', 1, 0.6);
  g.save(); g.translate(x, y); g.scale(1, 0.6); var gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, '#2c8cd8b0'); gr.addColorStop(0.7, '#1460a8d0'); gr.addColorStop(0.95, '#0c3c74c0'); gr.addColorStop(1, '#0c3c7400'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.fill(); g.clip(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true;
  for (i = 0; i < 2; i++) { var ox = (t * (i ? 9 : -7)) % 110, oy = (t * (i ? -5 : 8)) % 110, m, k2; g.globalAlpha = a * (i ? 0.3 : 0.5); for (m = -2; m < 2; m++) for (k2 = -2; k2 < 2; k2++) g.drawImage(im, m * 110 + ox + (i ? 40 : 0), k2 * 110 + oy, 110.5, 110.5); } g.restore();
  for (i = 0; i < 4; i++) { var u = (t * 0.45 + i / 4) % 1; G.ring(g, x, y, r * u, DW.lit, (1 - u) * 0.8, { w: 1.6, sq: 0.6 }); } G.ring(g, x, y, r * 0.98, '#d8f4ff', 0.75, { w: 2, sq: 0.6 }); g.restore();
} });
// 끝내기: 물이 벽처럼 일어서 겹겹이 밀려 나가고, 사이사이로 물기둥이 화면 위까지 솟는다
kind('a2dw_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), H0 = y - S.y + 20, i, j, k, m = V.lite ? 32 : 64; y += 7;
  function jet(j) { var an = j / 8 * PI * 2 + 0.35, T = 0.05 + 0.05 * (j % 4), u = u01((el - T) / 0.95), h, w, px, py, gr; if (u <= 0 || u >= 1) return; px = x + cos(an) * 66; py = y + sin(an) * 40; h = H0 * (0.72 + 0.4 * hs(j, 2)) * Math.pow(sin(PI * Math.pow(u, 0.62)), 0.8) * (p.big ? 1 : 0.8); w = 8 * (1 - u * 0.4); g.save(); gr = g.createLinearGradient(0, py - h, 0, py); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.2, '#c8ecff'); gr.addColorStop(0.7, '#4ca8ec'); gr.addColorStop(1, '#1c6cb4'); g.globalAlpha = 0.9 * min(1, (1 - u) * 4); g.fillStyle = gr; g.beginPath(); g.moveTo(px - w * 1.7, py); g.quadraticCurveTo(px - w * 0.6, py - h * 0.5, px - w * 0.8, py - h); g.arc(px, py - h, w * 0.8, PI, 0); g.quadraticCurveTo(px + w * 0.6, py - h * 0.5, px + w * 1.7, py); g.fill(); g.fillStyle = '#ffffff'; g.globalAlpha *= 0.8; bf(g, '#ffffff', [[px - w * 0.3, py - 4], [px - w * 0.15, py - h * 0.5], [px - w * 0.3, py - h]], w * 0.16); g.restore(); G.glow(g, px, py - h, 20, DW.lit, 0.7 * (1 - u)); for (var z = 0; z < (V.lite ? 2 : 5); z++) { var b = (z / 4 - 0.5) * 2.4; g.globalAlpha = 1 - u; dwDrop(g, px + b * 15 * u * 1.6, py - h - 6 + Math.abs(b) * 7 + 46 * u * u, PI / 2 + b * -0.4, 1 - u * 0.4); } g.globalAlpha = 1; }
  for (j = 0; j < 8; j++) if (sin(j / 8 * PI * 2 + 0.35) < 0) jet(j);
  for (k = 0; k < 3; k++) { var u = u01((el - k * 0.17) / 1.15); if (u <= 0 || u >= 1) continue; var R = 20 + 190 * Math.pow(u, 0.85), h = (k ? 20 : 30) * Math.pow(sin(PI * min(1, u * 1.15 + 0.06)), 0.8), A = [], C = [], a = min(1, (1 - u) * 2.2); for (i = 0; i <= m; i++) { var b = i / m * PI * 2, w = h * (0.84 + 0.2 * sin(b * 7 + k * 2 + el * 7)); A.push([x + cos(b) * R, y + sin(b) * R * 0.6]); C.push([x + cos(b) * R * 1.05, y - w + sin(b) * R * 0.6]); }
    g.save(); for (i = 0; i < m; i++) { var s = sin((i + 0.5) / m * PI * 2), L2 = 0.5 + 0.5 * cos((i + 0.5) / m * PI * 2 + 2.3); g.globalAlpha = a * (s < 0 ? 0.5 : 0.8); g.fillStyle = L2 > 0.66 ? '#7cccff' : L2 > 0.33 ? '#3c94dc' : '#1c60a4'; pts(g, [A[i], A[i + 1], C[i + 1], C[i]]); g.fill(); } g.globalAlpha = a; bf(g, '#ffffff', C, 2.2); bf(g, '#bfe8ff', C.map(function (q) { return [q[0], q[1] + 4]; }), 1); g.restore(); }
  for (j = 0; j < 8; j++) if (sin(j / 8 * PI * 2 + 0.35) >= 0) jet(j);
} });
// 여운: 소나기가 한참 쏟아지고, 양옆에는 물벽이 서서 일렁이다 무너진다
kind('a2dw_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), i, j, n = V.lite ? 20 : 64, t = V.calmN ? el * 0.5 : el, fd = min(1, el / 0.3) * (1 - u01((el - p.dur + 1.2) / 1.2)), up = G.back(u01(el / 0.45)) * (1 - X.ease(u01((el - 2.1) / 1))); g.save();
  if (up > 0.02) [-1, 1].forEach(function (s) { var X0 = x + s * (104 - 36 * G.out(el / 0.6)), B0 = y + 42, H = 88 * up, curl = u01(el / 0.7), br = u01((el - 1.1) / 1), k, pt = function (m) { var o = (1 - m) * 15; return { tip: [X0 - s * (24 - o) * curl, B0 - H * (0.72 - 0.34 * br) + o * 0.5], top: [X0 + s * (8 + o * 0.5), B0 - H + o], back: [X0 + s * (74 - o * 0.3), B0 + 4], foot: [X0 - s * (12 - o * 1.2), B0 + 4] }; };      // 옆에서 본 파도: 안쪽으로 말리며 무너진다
    [[1, '#0c3c78'], [0.82, '#1c70b8'], [0.5, '#38a4e0'], [0.18, '#80d4f8']].forEach(function (c, n) { var q = pt(c[0]), sh = n * 2; g.globalAlpha = 0.9; g.fillStyle = c[1]; g.beginPath(); g.moveTo(q.back[0], q.back[1]); g.bezierCurveTo(q.back[0] - s * 12, B0 - H * 0.5, q.top[0] + s * 34, q.top[1] + 3, q.top[0], q.top[1]); g.bezierCurveTo(q.top[0] - s * 14, q.top[1] - 1, q.tip[0] - s * 5, q.tip[1] - 15, q.tip[0], q.tip[1]); g.bezierCurveTo(q.tip[0] + s * 8, q.tip[1] - 12, q.top[0] + s * (4 + sh), q.top[1] + H * 0.24, q.top[0] + s * (7 + sh), B0 - H * 0.4); g.bezierCurveTo(q.top[0] + s * (8 + sh), B0 - H * 0.16, q.foot[0] + s * 12, B0 - 3, q.foot[0], q.foot[1]); g.closePath(); g.fill(); });
    var Q = pt(1), C = []; for (k = 0; k <= 12; k++) { var v = k / 12, w = 1 - v; C.push([w * w * w * (Q.top[0] + s * 30) + 3 * w * w * v * (Q.top[0] + s * 4) + 3 * w * v * v * (Q.tip[0] - s * 6) + v * v * v * Q.tip[0], w * w * w * (Q.top[1] + 9) + 3 * w * w * v * (Q.top[1] - 7) + 3 * w * v * v * (Q.tip[1] - 22) + v * v * v * Q.tip[1]]); } g.globalAlpha = 1; C.forEach(function (o, k) { var z = 2.4 + 5 * k / 12 + 0.8 * sin(t * 10 + k); disc(g, '#58b8ec', o[0], o[1] + 1.4, z + 1, z * 0.9 + 1); }); C.forEach(function (o, k) { var z = 2.4 + 5 * k / 12 + 0.8 * sin(t * 10 + k); disc(g, '#ffffff', o[0], o[1], z, z * 0.9); }); for (k = 0; k < (V.lite ? 5 : 13); k++) { var u = (t * 1.5 + hs(k, 3)) % 1; g.globalAlpha = 1 - u; disc(g, k % 2 ? '#ffffff' : '#a8e4ff', Q.tip[0] - s * 22 * u * hs(k, 5), Q.tip[1] + (B0 - Q.tip[1]) * u * u, 1.2 + 1.5 * hs(k, 7)); } for (k = 0; k < 7; k++) { g.globalAlpha = 0.95; var z2 = 4 + 3 * hs(k, 9) + sin(t * 8 + k); disc(g, '#ffffff', Q.foot[0] + s * (k * 7 - 7), B0 + 3 + 2 * sin(k * 2), z2, z2 * 0.55); } g.globalAlpha = 1; });
  for (i = 0; i < n; i++) { var q = (t * (1.7 + 0.7 * hs(i, 3)) + hs(i, 4)) % 1, ex = S.x + S.w * hs(i, 5), ey = y - 30 + 92 * hs(i, 6), D = ey - S.y + 10, px = ex + p.s * -18 * (1 - q) * 2, py = ey - D * (1 - q); g.globalAlpha = fd * 0.75; if (q < 0.86) bf(g, i % 3 ? '#a8dcff' : '#ffffff', [[px, py], [px - p.s * 4, py - 19]], 0.55); else { var z = (q - 0.86) / 0.14; G.ring(g, ex, ey, 2 + 8 * z, '#d8f4ff', fd * (1 - z), { w: 1.1, sq: 0.5, core: false }); } } g.restore(); g.globalAlpha = 1;
} });
function dwStone() { return b0.bake('dwStone', 150, 170, function (q) {      // 돌로 깎은 해태상 (앞을 보고 앉았다, 원점 75, 158): 둥근 갈기, 방울, 웃는 입
  q.translate(75, 158); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#1c2838'; q.lineWidth = 5; var gr = q.createLinearGradient(-50, 0, 50, 0); gr.addColorStop(0, '#f0f4f8'); gr.addColorStop(0.5, '#b0bccc'); gr.addColorStop(1, '#6c7c94'); q.fillStyle = '#8c98a8'; q.fillRect(-52, -16, 104, 16); q.strokeRect(-52, -16, 104, 16); q.fillStyle = gr; q.beginPath(); q.moveTo(-36, -16); q.quadraticCurveTo(-44, -70, -22, -88); q.lineTo(22, -88); q.quadraticCurveTo(44, -70, 36, -16); q.closePath(); q.fill(); q.stroke(); q.beginPath(); q.moveTo(-10, -18); q.lineTo(-10, -56); q.moveTo(10, -18); q.lineTo(10, -56); q.stroke(); [-22, 22].forEach(function (x) { q.beginPath(); q.ellipse(x, -19, 15, 8, 0, 0, PI * 2); q.fill(); q.stroke(); }); for (var i = 0; i < 12; i++) { var a = i * PI / 6; q.beginPath(); q.arc(cos(a) * 36, -102 + sin(a) * 31, 12, 0, PI * 2); q.fillStyle = i % 2 ? '#98a8bc' : '#c4d0dc'; q.fill(); q.stroke(); } q.fillStyle = gr; q.beginPath(); q.ellipse(0, -102, 35, 31, 0, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#e8eef4'; q.beginPath(); q.moveTo(-6, -130); q.lineTo(0, -152); q.lineTo(6, -130); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#1c2838'; [-14, 14].forEach(function (x) { q.beginPath(); q.arc(x, -108, 6, 0, PI * 2); q.fill(); }); q.fillStyle = '#ffffff'; [-12, 16].forEach(function (x) { q.beginPath(); q.arc(x, -110, 2.2, 0, PI * 2); q.fill(); }); q.fillStyle = '#8c98ac'; q.beginPath(); q.ellipse(0, -97, 8, 5, 0, 0, PI * 2); q.fill(); q.lineWidth = 3; q.stroke(); q.fillStyle = '#28384c'; q.beginPath(); q.moveTo(-15, -90); q.quadraticCurveTo(0, -72, 15, -90); q.quadraticCurveTo(0, -85, -15, -90); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#f0c040'; q.beginPath(); q.arc(0, -64, 8, 0, PI * 2); q.fill(); q.stroke(); }); }
function dwLotus(k) { return b0.bake('dwLotus' + k, 130, 110, function (q) {      // 0 연잎 · 1 활짝 핀 연꽃 (원점 65, 84)
  q.translate(65, 84); q.lineJoin = 'round'; q.strokeStyle = '#0c3024'; q.lineWidth = 5; q.fillStyle = '#3ca868'; q.beginPath(); q.moveTo(0, -4); q.ellipse(0, 0, 54, 19, 0, 0.35, PI * 2 - 0.1); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#98e8a0'; q.lineWidth = 2.6; for (var i = 0; i < 9; i++) { var a = 0.6 + i * 0.64; q.beginPath(); q.moveTo(0, -3); q.lineTo(cos(a) * 44, sin(a) * 14); q.stroke(); } if (!k) return; q.strokeStyle = '#5c1838'; q.lineWidth = 3.6; function P(a, L, w, c) { q.save(); q.translate(0, -10); q.rotate(a); q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(-w, -L * 0.55, 0, -L); q.quadraticCurveTo(w, -L * 0.55, 0, 0); q.fillStyle = c; q.fill(); q.stroke(); q.restore(); } [-1.25, 1.25, -0.85, 0.85].forEach(function (a) { P(a, 46, 17, '#ff90b8'); }); [-0.45, 0.45, 0].forEach(function (a) { P(a, 54, 18, '#ffc0d8'); }); [-0.7, 0.7, -0.24, 0.24].forEach(function (a) { P(a, 34, 13, '#fff0f4'); }); q.fillStyle = '#ffd850'; q.beginPath(); q.ellipse(0, -17, 9, 6, 0, 0, PI * 2); q.fill(); q.stroke(); }); }
// 끝내기: 비가 갠 연못. 둘레에 연잎이 퍼지고 연꽃이 톡톡 벌어진다. 각성은 돌 해태들이 솟아 앉아 입으로 물줄기를 뿜고, 그 위로 무지개가 걸린다
kind('a2dw_pond', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var n = V.lite ? 8 : 14, S = b0.scr(V), I = b0.ring(x, y, n, 88, 55, 0.22).map(function (o) { return [o[0], o[1], o[2], 0]; }), uw = G.out(t / 0.5); [[108, '#0c3c64'], [105, '#50b0e0'], [99, '#2878b8']].forEach(function (m) { disc(g, m[1], x, y, m[0] * uw, m[0] * uw * 0.63); }); for (i = 0; i < 4; i++) { var q = (tm * 0.45 + i / 4) % 1; G.ring(g, x, y, 12 + 88 * q, '#b8f0ff', (1 - q) * 0.7, { w: 1.8, sq: 0.62 }); } for (i = 0; i < (V.lite ? 5 : 14); i++) { var q2 = (tm * 1.1 + hs(i, 3)) % 1, r0 = Math.floor(tm * 1.1 + hs(i, 3)), rx = x + (hs(i, r0) - 0.5) * 170, ry = y + (hs(i, r0 + 4) - 0.5) * 90; G.ring(g, rx, ry, 2 + 9 * q2, '#e0f8ff', 1 - q2, { w: 1, sq: 0.55 }); } if (p.big) { var ur = G.out((t - 0.5) / 0.5); if (ur > 0) { g.lineCap = 'butt'; ['#ff6878', '#ffb050', '#fff070', '#78e880', '#60c0ff', '#a888ff'].forEach(function (c, m) { g.globalAlpha = al * 0.75; g.strokeStyle = c; g.lineWidth = 4.6; g.beginPath(); g.ellipse(x, y - 18, 96 - m * 4.3, 104 - m * 4.3, 0, PI, PI + PI * ur); g.stroke(); }); g.globalAlpha = al; } I = I.concat(b0.ring(x, y, V.lite ? 3 : 6, 104, 66, 0).map(function (o) { return [o[0], o[1], o[2], 1]; })).sort(function (A, B) { return A[1] - B[1]; }); }
  I.forEach(function (o) { var k = o[2], T, u, z, d = o[0] < x ? 1 : -1; if (o[3]) { T = 0.25 + k * 0.05; u = G.back((t - T) / 0.35); if (t < T) return; z = o[1] < y ? 0.42 : 0.33; G.shadow(g, o[0], o[1] + 2, 24, 0.4); b0.stamp(g, dwStone(), o[0], o[1] + 3, 75, 158, 0, z * (1.3 - 0.3 * min(1, u)), z * u); if (t > T + 0.4) { var ul = u01((t - T - 0.4) / 0.25), mx = o[0], my = o[1] - 84 * z, ex = o[0] + (x - o[0]) * 0.36 + (Math.abs(o[0] - x) < 12 ? 22 : 0), ey = o[1] + (y - o[1]) * 0.36 + 4, D = []; for (j = 0; j <= 10; j++) { var v = j / 10 * ul; D.push([mx + (ex - mx) * v, my + (ey - my) * v - 17 * sin(PI * v)]); } bf(g, '#1c68a8', D, 3); bf(g, '#90e0ff', D, 2); bf(g, '#ffffff', D, function (v) { return 0.8 + 0.3 * sin(v * 20 - tm * 14); }); if (ul >= 1) G.splash(g, ex, ey, 13, (tm * 2.4 + k * 0.3) % 1, k, '#c0f0ff', 0.9); } return; } T = 0.06 + k * 0.035; u = G.back((t - T) / 0.25); if (t < T) return; var fl = k % 2, ub = G.back((t - T - 0.25) / 0.35), bb = 1.6 * sin(tm * 2 + k); z = o[1] < y ? 0.38 : 0.33; b0.stamp(g, dwLotus(0), o[0], o[1] + bb, 65, 84, 0, z * u * d, z * u); if (fl && t > T + 0.25) { b0.stamp(g, dwLotus(1), o[0], o[1] + bb, 65, 84, 0, z * (0.5 + 0.5 * ub) * d, z * ub); G.glow(g, o[0], o[1] - 11 + bb, 20, '#ffb0d0', 0.5); if (t - T < 1) star4(g, '#ffffff', o[0] + 4, o[1] - 20, 9 * (1 - (t - T - 0.25) / 0.75)); } }); g.restore();
} });
two('daewi', function (id, big, B) { reg(id, big, { motion: big ? '집채만 한 해태와 비를 부르기' : '주먹을 맞대 해태 부르기',
  cast: function (c) { if (K.G && K.G.warm) K.G.warm(c, [function () { dwLotus(0); }, function () { dwLotus(1); }, function () { if (big) dwStone(); }]); con(c); var e = B[B.length - 1]; c.dw = { };
    e5fx(c, 'dw_wet', { x: c.o[0], y: c.o[1], big: big, ts: B, track: c.dw, dur: e + 2.8 });
    c.dim(0.65).castPose(DW.b).sfx('chant').fx('dw_cloud', { x: c.o[0], y: c.o[1], s: c.s0, big: big, sz: big ? 1.4 : 1, t0: B[0], dur: e + 0.3 }); K.G.buzz(c, 16);
    e5fx(c, 'dw_fists', { x: c.o[0], y: c.o[1], s: c.s0, t0: B[0], dur: B[0] + 0.1 });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '비야 와라!' : '해태야!', s: c.s0, dur: 0.9 });
    c.at(0.16, function (c2) { if (c.e5Cut) return; c.sfx('tellTick'); c2.shake(0.08); K.G.buzz(c2, 20); }); if (big) c.at(B[0] + 0.1, function () { if (c.e5Cut) return; c.sfx('shout').fx('dw_rain', { x: c.o[0], y: c.o[1], n: c.lite ? 20 : 48, go: e - B[0] - 0.1, dur: e - B[0] + 0.7 }); }); },
  cancel: function (c) { if (c.dw) c.dw.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    e5fx(c, 'dw_spray', { x: c.ux + c.s0 * 1.2, y: c.uy, i: i, big: L, dur: L ? 0.9 : 0.6 });
    if (L && c.dw) { c.dw.end = c.V.gclk; c.at(0.38, function (c2) { if (c.e5Cut) return; c2.sfx('water').sfx('heal'); e5fx(c, 'a2dw_pond', { x: c.o[0], y: c.o[1], big: big, dur: 4.4 }); K.G.buzz(c2, [12, 40, 12, 40, 12, 40, 12]); if (big) c2.at(0.5, function (c3) { if (!c.e5Cut) { c3.boom('water').sfx('wallUp').shake(0.2); K.G.buzz(c3, 50); } }); }); e5fx(c, 'a2dw_wave', { x: c.o[0], y: c.o[1], big: big, dur: 1.6 }); e5fx(c, 'a2dw_pool', { x: c.o[0], y: c.o[1], R: big ? 74 : 64, dur: 2.2 }); e5fx(c, 'a2dw_rain', { x: c.o[0], y: c.o[1], s: c.s0, dur: 2.2 }); }
    c.boom(L ? 'water' : 'mar_splash').shake(L ? (big ? 0.38 : 0.28) : 0.16).stop(L ? 0.07 : 0.02).light(c.ux, c.uy, 40, DW.b, 0.5, 0.4);
    if (L) { pals(c, 6).forEach(function (q) { c.burst(q[0], q[1], [DW.lit, DW.b], 5, { spd: 34, up: 60, grav: 30, life: 0.7, size: 2.2 }); c.fx('star', { x: q[0], y: q[1] - 0.4, s: 5, c: DW.lit, dur: 0.4 }); }); e5end(c, DW.b, big ? 0.24 : 0.2); }
    var Q = e5Q(c); if (Q.length) e5fx(c, 'dw_crown', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.6 : 0.45 }); K.G.buzz(c, L ? [80, 40, 150] : 24); Q.forEach(function (q) { bits(c, q[0], q[1], [DW.b, DW.lit], 3); }); } }); });

// ───────── 조로 (8.9.30 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 자신 있게 달리다 멈칫, 꺾고 또 꺾는다. 지나온 길이 가는 빛줄로 남고, 세 자루를 차례로 넣으면 그 길이 풀빛으로 갈라진다.
//   각성은 꺾은 길이 세모 셋이 되고, 곧게 한 번 가르면 바람 기둥이 선다. 박자와 숫자, 달리는 길은 그대로, 그림만 바꿨다 ─────────
var SO = { ink: '#142818', g: '#58b848', lit: '#d8ffb8', st: '#e8f0f0', d: '#2c5c30', y: '#e8d060', wind: '#c8f0c0' };
function zigs(p) { return p.big ? [[0, 0], [66, -26], [66, 26], [6, 0], [30, -24], [54, 4], [18, 22], [70, 0]] : [[0, 0], [26, -24], [44, 20], [70, -12], [6, 4]]; }
function lost(P0, p) { var C = cos(p.a), S = sin(p.a); return P0.map(function (q) { return [q[0] * C - q[1] * S, q[0] * S + q[1] * C * 0.8]; }); }
function soBlades(g, x, y, r, z) {      // 칼 세 자루가 한 점을 물고 돈다
  for (var i = 0; i < 3; i++) put(g, x, y, z, z * 0.78, r + i * 2.094, function () { bf(g, SO.ink, [[3, 0], [20, -1.6], [36, -5]], function (v) { return 3 * (1 - v * 0.5); }); bf(g, SO.st, [[3, 0], [20, -1.6], [35, -4.8]], function (v) { return 1.9 * (1 - v * 0.6); }); bf(g, W, [[4, -0.7], [20, -2.3], [33, -5]], 0.45); bf(g, SO.ink, [[-9, 1], [2, 0]], 2.8); bf(g, ['#e8e0c8', '#a83c34', '#2c5c30'][i], [[-8, 1], [1, 0]], 1.7); bf(g, SO.ink, [[3, -4], [3, 4]], 1.9); bf(g, SO.y, [[3, -3], [3, 3]], 1); });
}
kind('so_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 달리다 멈칫, 고개를 갸웃하고 옆으로 꺾는다. 지나온 길은 가는 빛줄로 남는다
  var G = K.G, P = lost(zigs(p), p), n = P.length - 1, el = f * p.dur, u = min(1, el / p.go) * n, k = min(n - 1, Math.floor(u)), v = X.ease(sg(u - k, 0.22, 1)), a = 1 - sg(f, 0.9, 1), T = P.slice(0, k + 1), hx = P[k][0] + (P[k + 1][0] - P[k][0]) * v, hy = P[k][1] + (P[k + 1][1] - P[k][1]) * v, i, A0, W0;
  if (!G) return; T.push([hx, hy]); W0 = T.map(function (q) { return [x + q[0], y + 6 + q[1]]; });
  g.save(); g.globalAlpha *= a; A0 = g.globalAlpha;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A0 * 0.3; bf(g, SO.g, W0, 3.4); g.globalAlpha = A0 * 0.9; bf(g, SO.lit, W0, 0.8); g.restore();
  for (i = 1; i < W0.length - 1; i++) G.glow(g, W0[i][0], W0[i][1], 5, SO.lit, 0.7);      // 꺾은 자리의 빛
  if (el < p.go) {
    var s = P[k + 1][0] < P[k][0] ? -1 : 1, wait = u - k < 0.22, r = V.calmN ? 0.6 : el * 24, dx = P[k + 1][0] - P[k][0], dy = P[k + 1][1] - P[k][1], L = Math.hypot(dx, dy) || 1, px = x + hx, py = y + 8 + hy;
    if (wait) { if (!V.lite) G.puff(g, px - s * 4, py, (u - k) / 0.22, k + 3, '#cfc4a8', 0.5, { n: 5, r: 14, s: 5, flat: 1 }); }
    else {
      if (!V.lite) for (i = 1; i <= 3; i++) { g.globalAlpha = A0 * (0.34 - i * 0.08); soBlades(g, px - dx / L * i * 11, py - 22 - dy / L * i * 11, r * 0.5 - i * 0.5, 0.9); }      // 잔상
      g.globalAlpha = A0; for (i = -1; i <= 1; i++) G.streak(g, px - dx / L * (30 + 8 * i), py - 16 - dy / L * (30 + 8 * i) + i * 9, px - dx / L * 8, py - 16 - dy / L * 8 + i * 9, 1, SO.lit, 0.6);
    }
    g.globalAlpha = A0; G.shadow(g, px, py - 2, 9, 0.3); G.glow(g, px, py - 22, 20, SO.g, 0.35);
    g.globalAlpha = A0; if (!wait) { g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var AC = []; for (var m2 = 0; m2 <= 9; m2++) { var ab = r * 0.5 + i * 2.094 - m2 * 0.16; AC.push([px + cos(ab) * 31, py - 22 + sin(ab) * 23]); } bf(g, SO.g, AC, function (v2) { return 5 * (1 - v2); }); bf(g, SO.lit, AC, function (v2) { return 2 * (1 - v2); }); } g.globalCompositeOperation = 'source-over'; } soBlades(g, px, py - 22, wait ? 0.25 + 0.12 * sin(el * 9) : r * 0.5, 1.15);
    g.globalAlpha = A0; G.flare(g, px + s * (27 * cos(wait ? 0 : 0.3)), py - 34 + (wait ? 0 : s * 8), 5 + 3 * sin(el * 30), W, 0.8, el * 4);      // 칼끝의 반짝임
    if (wait && k) [[-8, -17], [-5, -24], [3, -26], [9, -21], [8, -13], [2, -8], [0, -1], [0, 10]].forEach(function (q, i2) { if (i2 / 8 > (u - k) / 0.16) return; var fx2 = px + 24 + q[0], fy = py - 8 + q[1] * 0.9; g.globalAlpha = A0; disc(g, SO.ink, fx2, fy, 3.6, 2.7); disc(g, SO.y, fx2, fy - 0.5, 2.4, 1.7); disc(g, SO.ink, fx2 + (i2 % 2 ? 1.6 : -1.6), fy - 3, 1.3, 1); });      // 길을 잃은 발자국이 물음표 꼴로 꼬인다
  }
  g.restore(); g.globalAlpha = 1;
} });
// 바닥: 지나온 길이 가는 칼금으로 남아 있다가, 갈라지는 순간 풀빛으로 타오르고 천천히 식는다. 베인 풀잎이 흩날린다
kind('so_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var P = lost(zigs(p), p), t = f * p.dur, n = P.length - 1, m = a.end != null ? n : min(n, Math.floor(u01(t / p.go) * n)), ue = a.end != null ? V.gclk - a.end : -1, fo = u01((p.dur - t) / 1.0), hot = ue >= 0 ? 1 - u01(ue / 1.8) : 0, T, i, cx = 0, cy = 0;
  if (m < 1) return; T = P.slice(0, m + 1).map(function (q) { cx += q[0] / (m + 1); cy += q[1] / (m + 1); return [x + q[0], y + 6 + q[1]]; });
  g.save(); g.globalAlpha = fo * 0.55; bf(g, '#0c1c10', T, 1.1);
  if (ue >= 0) { g.globalAlpha = fo * 0.5; bf(g, '#0c1c10', T, 2.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha = fo * hot * 0.45; bf(g, SO.g, T, 6 + 4 * hot); g.globalAlpha = fo * hot; bf(g, SO.lit, T, 1.2 + hot); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    if (!V.lite) G.drift(g, x + cx, y + 10 + cy, 110, 64, V.calmN ? 0 : time, 7, [SO.g, SO.lit, '#3a7a3a'], 16, fo * u01(ue * 4) * (0.4 + 0.6 * hot), { s: 2.2, fall: 0.32, sway: 7 }); }
  g.restore(); g.globalAlpha = 1;
} });
// 베인 자리들 (한 조각이 모두 그린다): 풀빛 초승달 하나씩, 끝내기는 엇갈린 둘
kind('so_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py, R = p.big ? 20 : 13; if (!G) return;
  for (j = 0; j < Q.length; j++) {
    px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 2;
    G.slash(g, px, py, p.i * 2.1 + j * 1.3, R, f, j % 2 ? SO.lit : SO.g, { arc: 2.5, w: 0.32, dir: j % 2 ? 1 : -1, stay: 0.5 });
    if (p.big) { G.slash(g, px, py, p.i * 2.1 + j * 1.3 + PI / 2, R * 0.9, f, SO.lit, { arc: 2.3, w: 0.26, dir: j % 2 ? -1 : 1, stay: 0.5 }); if (f < 0.3) G.glow(g, px, py, R, W, (1 - f / 0.3) * 0.7); }
    if (!V.lite) G.sparks(g, px, py, f, p.i * 7 + j, SO.lit, { n: p.big ? 8 : 4, r: p.big ? 28 : 16, up: 0.4, len: 5, w: 1 });
  }
} });
kind('so_sheath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 세 자루가 차례로 칼집에 들어간다. 딸깍 소리마다 날밑이 반짝인다
  var G = K.G, i, a = min(1, f * 7) * min(1, (1 - f) * 7), el = f * p.dur; if (!G) return;
  for (i = 0; i < 3; i++) {
    var T = p.go * (i + 1) / 3 - 0.04, u = X.ease(sg(el, T - 0.17, T)), d = 30 * (1 - u), qx = x + p.s * 2, qy = y - 25 + i * 8.6;
    put(g, qx, qy, p.s * 0.82, 0.82, -0.24 + i * 0.05, function () {
      g.globalAlpha = a; bf(g, SO.ink, [[-30, 0], [6, 0]], 3.4); bf(g, ['#f4f4ec', '#a83038', '#2c3848'][i], [[-29, 0], [6, 0]], 2.2); bf(g, ['#ffffff', '#e87880', '#6c7c98'][i], [[-28, -1], [4, -1]], 0.5); bf(g, SO.y, [[-30, 0], [-27, 0]], 2.4); bf(g, SO.y, [[-12, 0], [-10, 0]], 2.4);      // 칼집: 제 빛깔 · 밝은 윗면 · 금빛 테
      if (d > 1) { bf(g, SO.ink, [[6, 0], [6 + d, 0]], 2.2); bf(g, SO.st, [[6, 0], [6 + d, 0]], 1.2); bf(g, W, [[6, -0.5], [6 + d, -0.5]], 0.4); }
      pk(g, SO.ink, SO.y, [[6 + d, -5], [9 + d, -5], [9 + d, 5], [6 + d, 5]], 1.4); bf(g, SO.ink, [[9 + d, 0], [23 + d, 0]], 2.8); bf(g, SO.g, [[10 + d, 0], [22 + d, 0]], 1.5); for (var j = 0; j < 3; j++) disc(g, SO.lit, 13 + d + j * 3.6, 0, 0.8);
    });
    if (el > T && el < T + 0.22) { var e = (el - T) / 0.22; g.globalAlpha = 1; G.flare(g, qx + p.s * 6, qy - 1, 13 * (1 - e) + 2, W, 1 - e, 0.4); G.ring(g, qx + p.s * 6, qy - 1, 3 + 14 * e, SO.lit, (1 - e) * 0.8, { w: 1, sq: 1, core: false }); }
  }
  g.globalAlpha = 1;
} });
kind('so_split', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지나온 길이 한꺼번에 풀빛으로 갈라진다. 각성은 곧게 가른 한 줄과 화면 위까지 서는 바람 기둥
  var G = K.G, P = lost(zigs(p), p), i, j, o = out(f * 5), a = 1 - sg(f, 0.4, 1), w = 7 * (1 - f * 0.7), A0, t = V.calmN ? 0 : f * p.dur; if (!G) return;
  g.save(); A0 = g.globalAlpha;
  for (i = 0; i < P.length - 1; i++) {
    var A = P[i], Z = P[i + 1], L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), mx = x + (A[0] + Z[0]) / 2, my = y + 4 + (A[1] + Z[1]) / 2;
    U.frame(g, mx, my, Math.atan2(Z[1] - A[1], Z[0] - A[0]), function () {
      g.globalAlpha = A0 * a * 0.6; g.fillStyle = SO.ink; U.lens(g, -L * 0.62 * o, L * 0.62 * o, w + 2); g.fill();
      g.globalCompositeOperation = 'lighter'; [[SO.g, w + 7, 0.3], [SO.g, w, 0.9], [W, w * 0.45, 1]].forEach(function (m) { g.globalAlpha = A0 * a * m[2]; g.fillStyle = m[0]; U.lens(g, -L * 0.62 * o, L * 0.62 * o, m[1]); g.fill(); }); g.globalCompositeOperation = 'source-over';
    });
    g.globalAlpha = A0; if (f < 0.35) G.flare(g, x + Z[0], y + 4 + Z[1], 12 * (1 - f / 0.35) + 2, SO.lit, 1 - f / 0.35, i);
    if (!V.lite && i % 2 === 0) G.sparks(g, mx, my, f, i + 3, SO.lit, { n: 7, r: 30, up: 0.7, len: 6 });
  }
  g.globalAlpha = A0;
  if (f < 0.2) G.glow(g, x + cos(p.a) * 36, y + sin(p.a) * 36, 56, W, (1 - f / 0.2) * 0.35);
  if (p.big) {
    var ca = cos(p.a), sa = sin(p.a) * 0.8, wx = x + ca * 40, wy = y + 8 + sa * 40, top = max(90, min(180, wy - V.cam.y + 12)) * out(f * 4), e = sg(f, 0.55, 1), N = V.lite ? 5 : 8, r, b, T;
    if (f < 0.4) { G.streak(g, x, y - 4, x + ca * 96 * out(f * 9), y - 4 + sa * 96 * out(f * 9), 5 * (1 - f / 0.4) + 0.6, SO.lit, 1 - f / 0.4); for (j = -1; j <= 1; j += 2) G.streak(g, x - sa * j * 7, y - 4 + ca * j * 7, x + ca * 80 * out(f * 9) - sa * j * 7, y - 4 + sa * 80 * out(f * 9) + ca * j * 7, 1, W, (1 - f / 0.4) * 0.7); }      // 곧게 가른 한 줄
    G.pillar(g, wx, wy, 9 + 10 * e, top, SO.g, 0.45 * (1 - e));
    g.save(); g.globalCompositeOperation = 'lighter';
    for (i = 0; i < N; i++) { r = (14 + i * 5) * (1 + 1.6 * out(e)); T = []; for (j = 0; j <= 14; j++) { b = t * 13 * (1.2 - i * 0.05) + i * 1.7 + j / 14 * 4.2; T.push([wx + cos(b) * r, wy - i / (N - 1) * top + sin(b) * r * 0.34]); }
      g.globalAlpha = A0 * (1 - e) * 0.25; bf(g, SO.g, T, function (v) { return 8 * sin(PI * v); }); g.globalAlpha = A0 * (1 - e) * 0.85; bf(g, i % 2 ? SO.wind : SO.g, T, function (v) { return 3.4 * sin(PI * v); }); g.globalAlpha = A0 * (1 - e); bf(g, W, T, function (v) { return 1 * sin(PI * v); }); }
    g.restore();
  }
  g.restore(); g.globalAlpha = 1;
} });
// 끝내기: 커다란 초록 칼바람 셋이 호랑이 발톱처럼 나란히 화면을 긋고 지나가며, 잘린 풀잎과 돌 반쪽이 날린다
kind('a2so_claw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i, j, ca = cos(p.a), sa = sin(p.a); g.save(); for (i = 0; i < 3; i++) { var T = 0, u = el / 0.62, o = (i - 1) * 46; if (u <= 0 || u >= 1) continue; var hd = -70 + 300 * G.out(min(1, u * 1.5)), tl = -70 + 300 * Math.pow(u, 1.6), C = [], D = [], n = 20; for (j = 0; j <= n; j++) { var v = j / n, d = tl + (hd - tl) * v, bw = 24 * sin(PI * u01((d + 70) / 300)) * (i - 1), e = o + bw; C.push([x + ca * d - sa * e, y + (sa * d + ca * e) * (Math.abs(sa) > 0.7 ? 1 : 0.72)]); } var w = 23 * (1 - u * 0.7); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.5; bf(g, '#2c9c30', C, function (v) { return w * sin(PI * Math.pow(v, 1.4)); }); g.globalAlpha = 0.9; bf(g, SO.g, C, function (v) { return w * 0.62 * sin(PI * Math.pow(v, 1.6)); }); g.globalAlpha = 1; bf(g, '#ffffff', C, function (v) { return w * 0.26 * sin(PI * Math.pow(v, 1.8)); }); g.globalCompositeOperation = 'source-over'; G.flare(g, C[n][0], C[n][1], 30 * (1 - u), SO.lit, 1 - u, p.a); }
  for (i = 0; i < (V.lite ? 10 : 34); i++) { var q = (el - 0.08 - 0.2 * hs(i, 3)) / (0.8 + 0.6 * hs(i, 4)); if (q <= 0 || q >= 1) continue; var dd = -20 + 170 * hs(i, 5) + 60 * q, ee = (hs(i, 6) - 0.5) * 92, px = x + ca * dd - sa * ee, py = y + (sa * dd + ca * ee) * (Math.abs(sa) > 0.7 ? 1 : 0.72) - 90 * q * (1 - q) * (0.5 + hs(i, 7)) + 14 * q; g.globalAlpha = min(1, (1 - q) * 3); if (i % 5) put(g, px, py, 1, 1, q * 9 + i, function () { bf(g, SO.ink, [[-5, 0], [0, -1.4], [5, 0]], 1.7); bf(g, i % 2 ? '#98e868' : '#58b848', [[-5, 0], [0, -1.4], [5, 0]], 0.9); }); else { var z = 4 + 3 * hs(i, 9); put(g, px, py, 1, 1, q * 5 + i, function () { pk(g, SO.ink, '#8c8474', [[-z, 0], [-z * 0.6, -z * 0.8], [z * 0.5, -z * 0.9], [z, 0]], 1.6); bf(g, '#e8e0cc', [[-z, 0], [z, 0]], 0.9); }); } } g.restore(); g.globalAlpha = 1;
} });
kind('a2so_rend', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 깊게 팬 세 줄 발톱 자국. 벌어진 틈에서 초록 바람이 솔솔 새어 오르고, 가장자리 풀이 한쪽으로 눕는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.4) / 1.4), hot = 1 - u01((el - 0.5) / 2.2), ca = cos(p.a), sa = sin(p.a), vt = Math.abs(sa) > 0.7, sq = vt ? 1 : 0.66, i, j, t = V.calmN ? 0.3 : el, k = G.out(el / 0.3); y += 8; g.save(); g.globalAlpha = a; G.soft(g, x + ca * 55, y + sa * 55, 130, '#0c1c0c', 0.85, 0.6); for (i = 0; i < 3; i++) { var C = [], o = (i - 1) * 42, n = 24, L0 = i === 1 ? -34 : -20, L1 = i === 1 ? 150 : 134; for (j = 0; j <= n; j++) { var v = j / n * k, d = L0 + (L1 - L0) * v, e = o + 17 * sin(PI * v) * (i - 1) + (hs(j, i + 3) - 0.5) * 2.4; C.push([x + ca * d - sa * e, y + sa * d + ca * e * sq]); } var fn = function (m) { return function (v) { return 8.6 * m * Math.pow(sin(PI * (0.02 + v * 0.96)), 1.2); }; }; bf(g, '#3c2c18', C, fn(1.35)); bf(g, '#a88c60', C.map(function (q) { return [q[0], q[1] + 1.8]; }), fn(1.05)); bf(g, '#0a1008', C, fn(1)); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; bf(g, '#2c9c30', C, fn(0.5)); bf(g, '#c8ff98', C, fn(0.14)); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; }
    for (j = 2; j < n - 1; j += 3) { var q2 = C[j], sd = hs(j, i) > 0.5 ? 1 : -1, zz = 4 + 4 * hs(j, i + 5), gx = q2[0] - sa * sd * 8, gy = q2[1] + ca * sd * 7 * sq; pk(g, '#1c140a', '#8c7048', [[gx - zz, gy], [gx - ca * 2, gy - zz * 0.7], [gx + zz * 0.8, gy - zz * 0.3], [gx + zz * 0.4, gy + zz * 0.5]], 1.4); } if (!V.lite) for (j = 0; j < 5; j++) { var q = (t * 0.6 + j / 5 + i * 0.13) % 1, c0 = C[Math.floor(hs(j, i + 9) * n)], M = []; for (var m = 0; m <= 6; m++) M.push([c0[0] + 7 * sin(m * 0.9 + t * 3 + j) * m / 6, c0[1] - 34 * q - m * 3]); g.globalAlpha = a * 0.6 * sin(PI * q); bf(g, '#b8ffa0', M, function (v) { return 1.5 * sin(PI * v); }); g.globalAlpha = a; } } g.restore();
} });
function soSign(k) { return b0.bake('soSign' + k, 150, 200, function (q) {      // 제멋대로 가리키는 나무 표지판 (원점 75, 188). 글자는 없다
  q.translate(75, 188); q.lineJoin = 'round'; q.strokeStyle = '#1c1008'; q.lineWidth = 5; q.fillStyle = '#98683c'; q.beginPath(); q.moveTo(-7, 4); q.lineTo(-5, -172); q.lineTo(5, -174); q.lineTo(7, 4); q.closePath(); q.fill(); q.stroke(); (k ? [[-150, 1, -0.12, '#e8c070'], [-112, -1, 0.1, '#c8e080'], [-74, 1, 0.16, '#f0a868']] : [[-152, -1, 0.14, '#c8e080'], [-112, 1, -0.16, '#f0a868'], [-74, -1, -0.06, '#e8c070']]).forEach(function (o) { q.save(); q.translate(0, o[0]); q.rotate(o[2]); q.scale(o[1], 1); q.beginPath(); q.moveTo(-32, -14); q.lineTo(40, -15); q.lineTo(62, 0); q.lineTo(40, 15); q.lineTo(-32, 14); q.closePath(); q.fillStyle = o[3]; q.fill(); q.stroke(); q.lineWidth = 2; q.beginPath(); q.moveTo(-24, -5); q.quadraticCurveTo(4, -9, 34, -5); q.moveTo(-26, 6); q.quadraticCurveTo(2, 3, 30, 7); q.stroke(); q.fillStyle = '#1c1008'; [-24, 32].forEach(function (x) { q.beginPath(); q.arc(x, 0, 2.6, 0, PI * 2); q.fill(); }); q.lineWidth = 5; q.restore(); }); q.fillStyle = '#58a040'; [[-10, 2], [0, 4], [11, 2]].forEach(function (o) { q.beginPath(); q.ellipse(o[0], o[1], 9, 5, 0, 0, PI * 2); q.fill(); }); }); }
// 끝내기: 어느 길이더라? 둘레에 표지판들이 쑥쑥 솟아 저마다 다른 쪽을 가리키며 뱅글 돈다. 각성은 두 줄기 초록 용권풍이 일어나 잎과 돌을 빨아올리며 한가운데를 돈다
kind('a2so_lost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var n = V.lite ? 6 : 10, S = b0.scr(V), I = b0.ring(x, y, n, p.big ? 104 : 86, p.big ? 66 : 53, 0.3).map(function (o) { return [o[0], o[1], o[2], 0]; }); if (p.big) for (i = 0; i < 2; i++) { var b = tm * 1.1 + i * PI; I.push([x + cos(b) * 66, y + sin(b) * 40, i, 1]); } I.sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; I.forEach(function (o) { var k = o[2], T, u; if (o[3]) { T = 0.75 + k * 0.16; u = G.out((t - T) / 0.5); if (t < T) return; var Hh = (o[1] - S.top + 16) * u; G.shadow(g, o[0], o[1], 18, 0.5); for (i = 0; i < (V.lite ? 9 : 17); i++) { var v = i / 16, w = (5 + 25 * Math.pow(v, 1.2)) * u, cy = o[1] - Hh * v, cx = o[0] + 7 * sin(v * 5 - tm * 5 + k) * v, C = [], a0 = tm * 13 + i * 0.9 + k; for (j = 0; j <= 12; j++) { var a = a0 + j * 0.32; C.push([cx + cos(a) * w, cy + sin(a) * w * 0.3]); } g.globalAlpha = al * 0.9 * (1 - v * 0.5); bf(g, '#14501c', C, function (q) { return 4.6 * sin(PI * q); }); bf(g, i % 2 ? '#78e860' : '#40b848', C, function (q) { return 3.3 * sin(PI * q); }); bf(g, '#e8ffd8', C, function (q) { return 1 * sin(PI * q); }); } g.globalAlpha = al; for (i = 0; i < (V.lite ? 5 : 13); i++) { var q2 = (tm * 0.9 + i / 13) % 1, a2 = tm * 9 + i * 2.4, w2 = 7 + 29 * q2; put(g, o[0] + cos(a2) * w2, o[1] - Hh * q2 + sin(a2) * w2 * 0.3, 1, 1, a2, function () { if (i % 3) { disc(g, '#14401c', 0, 0, 4, 2.2); disc(g, '#98f070', 0, 0, 3.1, 1.5); } else pk(g, '#1c140c', '#a89878', [[-3, -2], [2, -3], [3.4, 1.6], [-1.6, 3]], 1.3); }); } for (i = 0; i < 2; i++) G.dust(g, o[0] + 15 * (i ? 1 : -1), o[1] + 3, (tm * 1.6 + i * 0.5) % 1, i, 0.3); return; } T = 0.05 + k * 0.065; u = G.back((t - T) / 0.3); if (t < T) return; var z = o[1] < y ? 0.34 : 0.25, sp = (t - T) * 1, tw = cos((1 - Math.exp(-sp * 1.3)) * 15 + (V.calmN ? 0 : 0.5 * sin(t * 1.5 + k))), wb = p.big && t > 0.9 ? 0.13 * sin(tm * 15 + k) : 0.05 * sin(sp * 14) * Math.exp(-sp * 3); G.shadow(g, o[0], o[1] + 1, 12, 0.45); b0.stamp(g, soSign(k % 2), o[0], o[1] + 2, 75, 188, wb, z * (Math.abs(tw) < 0.15 ? 0.15 : tw), z * u); if (sp < 0.5) G.dust(g, o[0], o[1] + 3, sp * 2, k, 0.6); if (k % 3 === 0 && t > T + 0.4 && !p.big) { var q3 = (tm * 0.55 + k * 0.13) % 1, qx = o[0] + 4, qy = o[1] - 186 * z - 14 * q3; g.globalAlpha = al * sin(PI * q3); [['#1c1008', 4.2], ['#ffe050', 2.3]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.lineCap = 'round'; g.beginPath(); g.arc(qx, qy - 7, 4, PI, PI * 2.35); g.lineTo(qx, qy + 1); g.stroke(); disc(g, m[0], qx, qy + 5.6, m[1] * 0.56); }); g.globalAlpha = al; } }); g.restore(); g.globalAlpha = 1;
} });
two('soro', function (id, big, B) { reg(id, big, { motion: big ? '세모 셋을 그리고 곧게 가르기' : '길을 꺾어 달리고 칼 넣기',
  cast: function (c) {
    con(c); var e = B[B.length - 1], r = e - (big ? 0.62 : 0.66), a = c.so = { n: 0 }, n = big ? 7 : 4, k;
    c.dim(e + (big ? 0.7 : 0.15)).castPose(SO.lit).sfx('step'); K.G.buzz(c, 16);
    c.fx('so_mark', { x: c.o[0], y: c.o[1], a: c.a0, big: big, track: a, go: r, dur: e + 2.4 });
    c.fx('so_run', { x: c.o[0], y: c.o[1], a: c.a0, big: big, go: r, dur: e });
    for (var t = 0.1; t < r; t += 0.17) c.at(t, function () { c.sfx('step'); });
    for (k = 1; k < n; k++) c.at(r * k / n, function (c2) { if (!a.cancel) K.G.buzz(c2, 14); });      // 꺾을 때마다 툭
    c.at(r, function () { if (a.cancel) return; c.fx('so_sheath', { x: c.o[0], y: c.o[1], s: c.s0, go: e - r, dur: e - r + 0.25 }); });
    [1, 2, 3].forEach(function (k2) { c.at(r + (e - r) * k2 / 3 - 0.04, function (c2) { if (a.cancel) return; c.sfx('tellTick'); K.G.buzz(c2, 22); c2.shake(0.05); }); });
  },
  cancel: function (c) { if (c.so) c.so.cancel = true; },
  beat: function (c, i, L) {
    var Q = [], a = c.so || (c.so = { n: 0 });
    c.hits(function (x, y) { Q.push([x, y]); if (L) bits(c, x, y, [SO.lit, SO.g], 4); }, 8);
    c.sfx('slash').shake(L ? (big ? 0.42 : 0.32) : 0.12).stop(L ? 0.09 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (Q.length) c.fx('so_nick', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.45 : 0.28 });
    if (!L) return;
    a.end = c.V.gclk;
    c.at(0.35, function (c2) { if (a.cancel) return; c2.sfx('step').sfx('tap'); c2.fx('a2so_lost', { B: (big ? 1.3 : 1), x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, big: big, dur: big ? 5 : 4.4 }); K.G.buzz(c2, [14, 40, 14, 40, 14, 40, 14]); if (big) c2.at(b0.unw(0.75, (big ? 1.3 : 1)), function (c3) { if (!a.cancel) { c3.sfx('hf_wind').sfx('whirl').shake(0.3); K.G.buzz(c3, [40, 20, 40, 20, 40, 20, 40]); } }); }); c.fx('a2so_rend', { x: c.o[0] + cos(c.a0) * 0.8, y: c.o[1] + sin(c.a0) * 0.8, a: c.a0, dur: big ? 2 : 3 }); c.fx('a2so_claw', { x: c.o[0] + cos(c.a0), y: c.o[1] + sin(c.a0), a: c.a0, dur: 1.6 });
    c.boom('slash').flash(SO.lit, big ? 0.1 : 0.07).wash(SO.g, 0.07, 0.5).light(c.cx, c.cy, 42, SO.g, 0.7, 0.45).fx('so_split', { x: c.o[0], y: c.o[1], a: c.a0, big: big, dur: big ? 1.0 : 0.7 });
    if (big) { c.sfx('whirl'); [0.15, 0.32].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.08 * j); }); }); }
  } }); });

// ───────── 상디 ─────────
var SJ = { ink: '#201814', suit: '#2c2c3c', o: '#ff8428', y: '#ffd858', hot: '#fffbe0', r: '#e84020', cloth: '#fbf8f0', sh: '#d8d0c4', pl: '#ffffff', st: '#a8b0bc', pan: '#d89048' };
// 8.9.34 다시 그림: 주인공은 불붙은 다리와 구두다. 바짓가랑이와 구두는 둥근 명암에 테 하나, 굽은 제 빛깔로 달아오르고, 도는 길에는 잔상과 세 겹 불 자취가 남는다. 몸은 작고 옅은 그림자뿐
function sjShoe(g, G, hot) {      // 구두: 원점이 발목, 발끝이 +x
  var gr; gr = g.createLinearGradient(0, -6, 0, 6); gr.addColorStop(0, '#62627c'); gr.addColorStop(0.35, '#1e1e2a'); gr.addColorStop(1, '#07070b');
  g.lineJoin = 'round'; g.fillStyle = '#3c2810'; g.strokeStyle = SJ.ink; g.lineWidth = 1.6; g.beginPath(); g.rect(-5.6, 3.6, 5.6, 4.6); g.stroke(); g.fill();      // 굽
  g.beginPath(); g.moveTo(-5, -5.2); g.lineTo(3, -5.4); g.quadraticCurveTo(9, -4.6, 13, -1.6); g.quadraticCurveTo(19, 0.6, 20.5, 3); g.quadraticCurveTo(20.6, 4.8, 18, 5); g.lineTo(-5, 5); g.closePath(); g.lineWidth = 2.2; g.strokeStyle = SJ.ink; g.stroke(); g.fillStyle = gr; g.fill();
  g.fillStyle = '#c0904c'; g.beginPath(); g.moveTo(-5, 3.7); g.lineTo(19.6, 3.7); g.lineTo(18.4, 5.2); g.lineTo(-5, 5.2); g.fill();      // 밑창
  g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(10.5, -3.2); g.quadraticCurveTo(12.6, 0, 11.4, 3.6); g.stroke();      // 코의 이음선
  g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(6, -3.3, 3.6, 1, 0.12, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(15.6, 0.6, 2.2, 0.8, 0.5, 0, PI * 2); g.fill();
  if (hot > 0) {      // 8.9.37 달아오른 구두: 밑창부터 붉게 익고 코끝이 노랗게 빛난다 (흰 등불처럼 뭉치지 않게 작게)
    g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(-5, 0, 17, 0); gr.addColorStop(0, 'rgba(232,64,32,0)'); gr.addColorStop(0.55, 'rgba(255,110,36,0.4)'); gr.addColorStop(1, 'rgba(255,224,120,0.9)');
    g.globalAlpha *= hot; g.fillStyle = gr; g.beginPath(); g.moveTo(-5, -5.2); g.lineTo(3, -5.4); g.quadraticCurveTo(9, -4.6, 13, -1.6); g.quadraticCurveTo(19, 0.6, 20.5, 3); g.quadraticCurveTo(20.6, 4.8, 18, 5); g.lineTo(-5, 5); g.closePath(); g.fill(); g.restore();
    G.glow(g, 14, 2, 12 * hot, SJ.o, 0.7 * hot); G.glow(g, 18.5, 2.6, 4.4 * hot, SJ.hot, 0.9 * hot); }
}
function sjLeg(g, G, x0, y0, x1, y1, hot, a, tt, dr) {      // 엉덩이에서 발목까지의 바짓가랑이, 그 끝에 구두. 8.9.37 무릎에서 살짝 꺾이는 가는 다리, 정강이부터 불이 붙어 도는 반대쪽으로 불꽃 혀가 눕는다
  var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, gr, i, q, fx, fl, kx = L * 0.46, d = dr || 1;
  g.save(); g.translate(x0, y0); g.rotate(Math.atan2(dy, dx)); g.globalAlpha = a;
  if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter';      // 뒤로 눕는 불꽃 혀 (다리보다 먼저 그려 다리가 또렷하다)
    for (i = 0; i < 5; i++) { fx = kx + (L - kx) * (i + 0.5) / 5; q = 0.6 + 0.4 * sin((tt || 0) * 23 + i * 2.1); fl = (7 + i * 2.2) * q * hot;
      [[SJ.r, 1, 0.5], [SJ.o, 0.72, 0.8], [SJ.y, 0.42, 0.9]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; g.beginPath(); g.moveTo(fx - 3.4 * m[1], -d * 1); g.quadraticCurveTo(fx - 5 * m[1], -d * fl * m[1] * 0.6, fx - 7 * m[1] - i, -d * fl * m[1]); g.quadraticCurveTo(fx + 1, -d * fl * m[1] * 0.5, fx + 3.4 * m[1], -d * 1); g.closePath(); g.fill(); }); }
    g.restore(); g.globalAlpha = a; }
  gr = g.createLinearGradient(0, -4, 0, 4); gr.addColorStop(0, '#6a6a8c'); gr.addColorStop(0.4, '#34344a'); gr.addColorStop(1, '#101018');
  g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -4.2); g.quadraticCurveTo(kx, -4.6, L - 4, -2.6); g.lineTo(L - 4, 2.6); g.quadraticCurveTo(kx, 3.2, 0, 4.2); g.closePath(); g.lineWidth = 2; g.strokeStyle = SJ.ink; g.stroke(); g.fillStyle = gr; g.fill();
  g.fillStyle = 'rgba(255,255,255,0.32)'; g.fillRect(3, -3, max(0, L - 12), 0.9); g.strokeStyle = 'rgba(8,8,14,0.6)'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(kx - 1, -3.6); g.quadraticCurveTo(kx + 1.6, 0, kx - 1, 3); g.stroke();      // 바지의 줄과 무릎 주름
  if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(kx - 4, 0, L - 4, 0); gr.addColorStop(0, 'rgba(232,64,32,0)'); gr.addColorStop(0.55, 'rgba(255,110,36,0.6)'); gr.addColorStop(1, 'rgba(255,216,96,0.95)');
    g.globalAlpha = a * hot; g.fillStyle = gr; g.beginPath(); g.moveTo(kx - 4, -4.4); g.lineTo(L - 4, -2.6); g.lineTo(L - 4, 2.6); g.lineTo(kx - 4, 3.2); g.closePath(); g.fill(); g.restore(); g.globalAlpha = a; }
  g.fillStyle = '#e8e4dc'; g.fillRect(L - 5.4, -2.9, 1.6, 5.8);      // 바짓단 밑의 흰 양말 한 줄
  g.translate(L - 2, 0); g.rotate(-1.1 * d); g.scale(1, d); sjShoe(g, G, hot); g.restore();
}
kind('sj_wheel', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 구두코를 긁어 불을 붙이고, 한 손을 짚은 채 두 다리가 불 바퀴가 된다
  var G = K.G; if (!G) return; var el = f * p.dur, t0 = 0.24, u = X.ease(sg(el, 0.08, t0)), sp = X.ease(sg(el, t0 - 0.06, p.ts[0])), a = min(1, f * 9) * min(1, (1 - f) * 7), th = V.calmN ? 0.6 : max(0, el - t0) * 17, low = p.big && el < p.ts[0] + 0.1, Y1 = y - (low ? 12 : 30), hy = y + 8 - 26 * u, i, k, R = 42 * sp, b, T, c;
  g.save();
  if (sp) { g.save(); g.globalCompositeOperation = 'lighter';
    for (k = 0; k < 2; k++) { b = th + k * PI; T = []; for (i = 0; i <= 14; i++) { c = b - (14 - i) * 0.17; T.push([x + cos(c) * R, Y1 + sin(c) * R * 0.44]); }
      g.globalAlpha = a * 0.3; bf(g, SJ.r, T, function (v) { return 10 * v; }); g.globalAlpha = a * 0.85; bf(g, SJ.o, T, function (v) { return 6 * v; }); g.globalAlpha = a; bf(g, SJ.hot, T, function (v) { return 2 * v; }); }
    g.restore(); g.globalAlpha = 1;
    if (!V.lite) for (k = 0; k < 2; k++) for (i = 1; i <= 3; i++) { b = th + k * PI - i * 0.55; G.fire(g, x + cos(b) * R, Y1 + sin(b) * R * 0.44 + 3, 7, 16 - i * 3, el * 3, i + k * 3, a * (1 - i * 0.25)); } }
  G.soft(g, x, y + 9, 15, '#000000', 0.5 * a, 0.4); g.globalAlpha = a * 0.75 * u; bf(g, '#15151c', [[x - 1, y + 8], [x + 1, hy]], 2.8);      // 짚은 팔과 몸통은 옅은 그림자 한 줄
  if (u < 1) { var sx = x + p.s * (2 + 13 * u); g.globalAlpha = 1; G.streak(g, x - p.s * 6, y + 10, sx + p.s * 8, y + 10, 1.4, SJ.y, 0.9 * (1 - u * 0.5)); g.save(); g.translate(sx, y + 5); g.scale(p.s, 1); g.globalAlpha = a; sjShoe(g, G, u); g.restore(); g.globalAlpha = 1; if (!V.lite) G.sparks(g, sx + p.s * 10, y + 9, u, 3, SJ.y, { n: 9, r: 20, up: 0.9, len: 5 }); }
  if (sp) for (k = 0; k < 2; k++) { b = th + k * PI;
    if (!V.lite) for (i = 2; i >= 1; i--) { c = b - i * 0.3; sjLeg(g, G, x, hy, x + cos(c) * R * 0.92, Y1 + sin(c) * R * 0.4, 0, a * (0.3 - i * 0.09)); }
    sjLeg(g, G, x, hy, x + cos(b) * R * 0.92, Y1 + sin(b) * R * 0.4, 1, a, el, 1); }
  g.restore(); g.globalAlpha = 1;
} });
// 바닥: 바퀴가 지나는 자리에 그을린 둥근 홈이 패고, 홈을 따라 작은 불이 남아 천천히 꺼진다. 불씨가 오래 떠오른다
kind('sj_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), o = G.out(el / 0.3), ue = tr.end != null ? V.gclk - tr.end : -1, hot = ue < 0 ? 0.75 + 0.25 * sin(el * 9) : 1 - G.u01(ue / 1.8), R = 42 * o, i, b, t = G.t(V, time), n = V.lite ? 5 : 9;
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 5, R * 2.3, '#1c0e08', 0.8, 0.6);
  g.save(); g.translate(x, y + 5); g.scale(1, 0.58); g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.strokeStyle = '#120906'; g.lineWidth = 5.4; g.globalAlpha = fo * 0.85; g.stroke();
  g.globalCompositeOperation = 'lighter'; [[SJ.r, 6, 0.35], [SJ.o, 2.4, 0.9], [SJ.hot, 0.9, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = fo * hot * m[2]; g.stroke(); }); g.restore();
  g.globalAlpha = fo; g.fillStyle = '#0c0604'; for (i = 0; i < 8; i++) { b = hs(i, 4) * PI * 2; g.beginPath(); g.ellipse(x + cos(b) * R * (0.3 + 0.9 * hs(i, 6)), y + 6 + sin(b) * R * 0.58 * (0.3 + 0.9 * hs(i, 6)), 1.6 + 2 * hs(i, 8), 1, b, 0, PI * 2); g.fill(); }
  for (i = 0; i < n; i++) { b = i / n * PI * 2 + 0.3; G.fire(g, x + cos(b) * R, y + 7 + sin(b) * R * 0.58, 6, (7 + 6 * hs(i, 2)) * (ue >= 0 ? 1 - G.u01(ue / 2.2) : o * 0.7), t, i, fo * 0.9); }
  G.embers(g, x, y + 8, R * 2.1, 32, t, 5, SJ.o, G.n(V, 10), fo * (0.45 + 0.55 * hot));
  g.restore(); g.globalAlpha = 1;
} });
// 차인 자리들 (한 조각이 모두 그린다): 불이 붙고 구두가 스친 주황빛 호가 남는다. 흰 섬광은 쓰지 않는다
kind('sj_sear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py; if (!G) return; g.save(); g.globalAlpha = 1;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 2;
    G.fire(g, px, py + 8, 12, (p.big ? 30 : 20) * G.env(f, 0.15, 0.6), G.t(V, time), j + p.i, 1 - f * f);
    G.slash(g, px, py, p.i * 2.1 + j * 1.3, p.big ? 15 : 11, f, j % 2 ? SJ.y : SJ.o, { arc: 2.3, w: 0.32, dir: j % 2 ? 1 : -1, stay: 0.5 }); G.ring(g, px, py + 3, (p.big ? 15 : 10) * (0.3 + G.out(f * 1.6)), SJ.o, (1 - f) * (1 - f), { w: 2.2 * (1 - f) + 0.5 }); G.lines(g, px, py, 5, (p.big ? 22 : 15) * (0.5 + G.out(f * 1.6) * 0.6), 7, j + p.i * 3, SJ.y, (1 - G.u01(f * 1.6)) * 0.8, 0.8);
    if (!V.lite) G.sparks(g, px, py, f, p.i * 7 + j, SJ.y, { n: p.big ? 8 : 5, r: p.big ? 28 : 18, up: 0.6, len: 5, w: 1.1 }); }
  g.restore(); g.globalAlpha = 1;
} });
kind('sj_cloth', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.37 다시 그림: 쫙 펼쳐지는 하얀 식탁보. 물결치는 가장자리와 부챗살 주름, 붉은 바둑무늬 띠, 밑에 깔리는 그늘. 끝에 한쪽으로 휙 걷힌다
  var G = K.G; if (!G) return; var el = f * p.dur, o = G.back(G.u01(el / 0.3)), rip = (1 - G.u01(el / 0.7)) * 0.09, pu = X.ease(sg(el, p.go + 0.2, p.dur)), a = 1 - sg(pu, 0.5, 1), i, b, r, w = 60 * o, h = 38 * o, sx = p.s * pu * 90, m = 40, P = [], gr, tt = V.calmN ? 0 : el;
  function edge(k, dy) { g.beginPath(); for (i = 0; i <= m; i++) { b = i / m * PI * 2; r = (1 + 0.035 * cos(b * 10) + rip * sin(b * 5 - tt * 16)) * k; if (i) g.lineTo(cos(b) * w * r, sin(b) * h * r + dy); else g.moveTo(cos(b) * w * r, sin(b) * h * r + dy); } g.closePath(); }
  g.save(); g.globalAlpha = a; G.soft(g, x + sx, y + 9, w * 1.5, '#0a0604', 0.5 * a, 0.62);
  g.translate(x + sx, y + 6 - pu * 20); g.scale(1 - pu * 0.7, 1); g.lineJoin = 'round';
  edge(1, 2.6); g.fillStyle = '#b4aa98'; g.fill(); g.lineWidth = 2; g.strokeStyle = SJ.ink; g.stroke();      // 늘어진 단의 어두운 면
  gr = g.createRadialGradient(-w * 0.2, -h * 0.3, 2, 0, 0, max(4, w)); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#f6f1e6'); gr.addColorStop(1, '#ddd4c2'); edge(1, 0); g.fillStyle = gr; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#8c8270'; g.stroke();
  g.save(); edge(1, 0); g.clip();
  for (i = 0; i < 12; i++) { b = i / 12 * PI * 2 + 0.2; g.globalAlpha = a * (i % 2 ? 0.16 : 0.1); g.fillStyle = i % 2 ? '#8c8474' : '#ffffff'; g.beginPath(); g.moveTo(cos(b) * w * 0.3, sin(b) * h * 0.3); g.lineTo(cos(b - 0.07) * w * 1.1, sin(b - 0.07) * h * 1.1); g.lineTo(cos(b + 0.07) * w * 1.1, sin(b + 0.07) * h * 1.1); g.fill(); }      // 부챗살 주름
  g.globalAlpha = a * 0.85; for (i = 0; i < 36; i++) { b = i / 36 * PI * 2; var b2 = b + PI / 36; [[0.9, 0.82, i % 2], [0.82, 0.74, 1 - i % 2]].forEach(function (q) { if (!q[2]) return; g.fillStyle = '#e0584c'; g.beginPath(); g.moveTo(cos(b) * w * q[0], sin(b) * h * q[0]); g.lineTo(cos(b2) * w * q[0], sin(b2) * h * q[0]); g.lineTo(cos(b2) * w * q[1], sin(b2) * h * q[1]); g.lineTo(cos(b) * w * q[1], sin(b) * h * q[1]); g.fill(); }); }      // 붉은 바둑무늬 띠
  g.restore(); g.globalAlpha = a * 0.5; g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(0, 0, max(1, w * 0.6), max(1, h * 0.6), 0, PI * 1.05, PI * 1.6); g.stroke();
  g.restore(); g.globalAlpha = 1;
  if (pu > 0 && pu < 1) { G.streak(g, x + sx - p.s * 70, y - pu * 18, x + sx, y + 4 - pu * 20, 10, '#fff8e8', (1 - pu) * 0.5); if (!V.lite) G.lines(g, x, y + 6, 20, 64, 8, 5, '#fff4dc', (1 - pu) * 0.3, 0.6); }
  g.globalAlpha = 1;
} });
kind('e2sj_sheen', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 식탁보가 어둠 속에서도 희게 읽히도록 위에 옅은 흰빛을 얹고, 띠를 따라 반짝임이 돈다
  var G = K.G; if (!G) return; var el = f * p.dur, o = G.u01(el / 0.3), a = G.env(f, 0.08, 0.25), i, b, t = G.t(V, time);
  g.save(); g.globalAlpha = 1; G.glow(g, x, y + 6, 74 * o, '#fff6e4', 0.26 * a, 0.62);
  G.ring(g, x, y + 6, 60 * o, '#fff2d8', 0.5 * a, { w: 1.6, sq: 0.63, core: false });
  if (el < 0.4) G.ring(g, x, y + 6, 66 * G.out(el / 0.4), W, (1 - el / 0.4) * 0.8, { w: 3, sq: 0.63 });
  if (!V.lite) for (i = 0; i < 6; i++) { b = i / 6 * PI * 2 + t * 0.8; G.flare(g, x + cos(b) * 52 * o, y + 6 + sin(b) * 33 * o, 3 + 4 * Math.abs(sin(t * 4 + i * 1.3)), W, a * 0.8, b); }
  g.restore(); g.globalAlpha = 1;
} });
kind('sj_plate', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.37 다시 그림: 동료 앞에 놓이는 김 나는 접시. 테가 도는 흰 접시, 윤나는 고기와 곁들임, 은빛 둥근 뚜껑이 빛을 훑으며 열린다
  var G = K.G; if (!G) return; var o = G.back(G.u01(f / 0.16)), op = X.ease(sg(f, 0.28, 0.46)), a = min(1, f * 9) * (1 - sg(f, 0.84, 1)), Y1 = y + 12 - (1 - o) * 14, i, t = V.calmN ? 0.5 : time, gr, la = a * (1 - sg(f, 0.52, 0.72)), u;
  g.save(); G.soft(g, x, Y1 + 3, 22, '#000000', 0.45 * a, 0.4); g.globalAlpha = a; g.lineJoin = 'round';
  g.beginPath(); g.ellipse(x, Y1 + 1.2, 14, 5.6, 0, 0, PI * 2); g.fillStyle = '#aab2c0'; g.fill(); g.lineWidth = 2; g.strokeStyle = SJ.ink; g.stroke();      // 접시: 아랫면, 흰 윗면, 오목한 가운데, 금빛 테
  gr = g.createLinearGradient(0, Y1 - 5, 0, Y1 + 5); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#e4e8f0'); g.beginPath(); g.ellipse(x, Y1, 14, 5.4, 0, 0, PI * 2); g.fillStyle = gr; g.fill();
  g.beginPath(); g.ellipse(x, Y1 + 0.3, 9.4, 3.5, 0, 0, PI * 2); g.fillStyle = '#d2d8e2'; g.fill(); g.beginPath(); g.ellipse(x, Y1 + 0.9, 8.6, 3, 0, 0, PI * 2); g.fillStyle = '#f8fafc'; g.fill();
  g.strokeStyle = '#e0b050'; g.lineWidth = 0.9; g.beginPath(); g.ellipse(x, Y1, 12.4, 4.7, 0, 0, PI * 2); g.stroke();
  if (op > 0) {      // 음식: 윤나는 고기 한 점, 풀빛 잎, 붉은 방울
    g.beginPath(); g.ellipse(x - 2, Y1 - 1.6, 5.4, 3.4, -0.1, 0, PI * 2); g.fillStyle = '#6c3414'; g.fill(); g.beginPath(); g.ellipse(x - 2.3, Y1 - 2.2, 4.8, 2.8, -0.1, 0, PI * 2); g.fillStyle = '#c87838'; g.fill(); g.beginPath(); g.ellipse(x - 3.4, Y1 - 3.2, 2.4, 0.9, -0.3, 0, PI * 2); g.fillStyle = '#ffd8a0'; g.fill();
    g.beginPath(); g.ellipse(x + 4.6, Y1 - 1, 3, 2, 0.4, 0, PI * 2); g.fillStyle = '#3c8428'; g.fill(); g.beginPath(); g.ellipse(x + 4.2, Y1 - 1.5, 2.2, 1.3, 0.4, 0, PI * 2); g.fillStyle = '#84cc50'; g.fill();
    g.beginPath(); g.arc(x + 1.8, Y1 - 3.4, 1.9, 0, PI * 2); g.fillStyle = '#b82818'; g.fill(); g.beginPath(); g.arc(x + 1.5, Y1 - 3.8, 1.3, 0, PI * 2); g.fillStyle = '#ff5c40'; g.fill();
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 3; i++) { u = (t * 0.7 + i / 3) % 1; var T = [], j; for (j = 0; j <= 6; j++) T.push([x + (i - 1) * 5 + sin(t * 4 + i * 2 + j * 0.9) * (1 + j * 0.5), Y1 - 6 - u * 10 - j * 3]); g.globalAlpha = a * sin(PI * u) * 0.5; bf(g, '#fff4e0', T, function (v) { return 2.6 * sin(PI * v) + 0.4; }); } g.restore(); g.globalAlpha = a; }
  if (la > 0) { g.save(); g.translate(x + op * 11, Y1 - 0.6 - op * 17); g.rotate(op * 0.7); g.globalAlpha = la;      // 뚜껑: 세 겹 은빛, 훑는 빛, 금 꼭지
    g.beginPath(); g.moveTo(-11.4, 0); g.bezierCurveTo(-11, -13, 11, -13, 11.4, 0); g.quadraticCurveTo(0, 3.4, -11.4, 0); g.closePath(); gr = g.createLinearGradient(-11, 0, 11, 0); gr.addColorStop(0, '#f4f8ff'); gr.addColorStop(0.3, '#c4ccd8'); gr.addColorStop(0.75, '#7c8698'); gr.addColorStop(1, '#4c5464'); g.fillStyle = gr; g.fill(); g.lineWidth = 1.8; g.strokeStyle = SJ.ink; g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(-7.4, -2); g.quadraticCurveTo(-6.6, -7.4, -2.6, -8.8); g.stroke(); g.strokeStyle = '#3c4454'; g.lineWidth = 1; g.beginPath(); g.moveTo(-11, 0.2); g.quadraticCurveTo(0, 3.2, 11, 0.2); g.stroke();
    g.beginPath(); g.arc(0, -11, 2.2, 0, PI * 2); g.fillStyle = '#a87820'; g.fill(); g.beginPath(); g.arc(-0.4, -11.4, 1.5, 0, PI * 2); g.fillStyle = '#ffe080'; g.fill(); g.restore();
    u = G.u01((f - 0.16) / 0.12); if (u > 0 && u < 1) G.flare(g, x - 5, Y1 - 8, 9 * sin(PI * u) + 1, W, sin(PI * u) * a, 0.4); }
  g.restore(); g.globalAlpha = 1;
} });
kind('sj_heel', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뛰어올라 뚜껑을 덮듯 내려찍는 불붙은 뒤꿈치: 같은 다리와 구두가 불줄기를 끌고 떨어진다
  var G = K.G; if (!G) return; var u = sg(f, 0, 0.55), th = sg(f, 0.55, 1), Y1 = y - 2 - 96 * (1 - u * u), a = 1 - th;
  g.save(); g.globalAlpha = 1; G.streak(g, x, Y1 - 96, x, Y1 - 6, 8, SJ.r, a * 0.8); G.streak(g, x, Y1 - 70, x, Y1 - 6, 4.4, SJ.y, a);
  if (!V.lite) [26, 13].forEach(function (d, j) { sjLeg(g, G, x - p.s * 5, Y1 - 50 - d, x, Y1 - 8 - d, 0, a * (0.14 + 0.1 * j)); });
  sjLeg(g, G, x - p.s * 5, Y1 - 50, x, Y1 - 8, 1, a, f * p.dur, p.s); g.restore(); g.globalAlpha = 1;
} });
// 8.9.32 잔손질 (붓은 K.G): 발밑에 불 고리가 먼저 번지고, 바퀴마다 붉은 · 주황 · 노란 세 겹의 불 호가 남는다. 끝에는 불꽃이 터지고 그을린 바닥이 천천히 식는다
kind('sj_arc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, b, R = p.R, Y1 = y - p.h, t; if (!G) return; t = G.t(V, time);
  g.save(); g.globalAlpha = 1;
  G.slash(g, x, Y1, p.an, R * 1.12, f, SJ.r, { arc: 4.8, w: 0.56, dir: p.dr, sq: 0.46, stay: 0.62, tail: 0.6 });
  G.slash(g, x, Y1, p.an, R, f, SJ.o, { arc: 4.5, w: 0.4, dir: p.dr, sq: 0.46, stay: 0.62, tail: 0.68 });
  G.slash(g, x, Y1, p.an, R * 0.9, f, SJ.y, { arc: 4.1, w: 0.15, dir: p.dr, sq: 0.46, stay: 0.45 });
  if (!V.lite) for (i = 0; i < 6; i++) { b = p.an + p.dr * (i / 5 - 0.5) * 4.2; G.fire(g, x + cos(b) * R, Y1 + sin(b) * R * 0.46 + 8, 9, (p.big ? 24 : 15) * G.env(f, 0.2, 0.55), t, i + p.i, 1 - f); }
  g.restore(); g.globalAlpha = 1;
} });
// 구이 한 점 (고기 · 생선 · 새우 · 피망. 한 번 구워 둔다)
function sjFood(k) { return b0.bake('sjFood' + k, 90, 70, function (q) { var i, gr; q.translate(45, 35); q.lineJoin = q.lineCap = 'round'; function ou(c) { q.lineWidth = 7; q.strokeStyle = SJ.ink; q.stroke(); q.fillStyle = c; q.fill(); } function mk() { q.save(); q.clip(); q.strokeStyle = '#3c1408'; q.lineWidth = 4; for (i = -3; i < 5; i++) { q.beginPath(); q.moveTo(i * 14 - 16, -34); q.lineTo(i * 14 + 8, 34); q.stroke(); } q.restore(); } if (k === 0) { q.beginPath(); q.moveTo(-32, 2); q.bezierCurveTo(-34, -24, 4, -28, 22, -18); q.bezierCurveTo(42, -8, 34, 18, 14, 18); q.bezierCurveTo(-2, 18, -28, 26, -32, 2); ou('#ffe0b0'); q.beginPath(); q.moveTo(-26, 1); q.bezierCurveTo(-28, -17, 4, -21, 19, -12); q.bezierCurveTo(33, -5, 27, 12, 12, 12); q.bezierCurveTo(-2, 12, -23, 18, -26, 1); gr = q.createLinearGradient(0, -20, 0, 20); gr.addColorStop(0, '#c86038'); gr.addColorStop(1, '#843018'); q.fillStyle = gr; q.fill(); mk(); } else if (k === 1) { q.beginPath(); q.moveTo(-26, 0); q.quadraticCurveTo(0, -24, 30, -2); q.quadraticCurveTo(0, 22, -26, 0); q.moveTo(-22, 0); q.lineTo(-40, -14); q.lineTo(-36, 0); q.lineTo(-40, 14); q.closePath(); ou('#d8a060'); mk(); q.fillStyle = '#fff'; q.beginPath(); q.arc(18, -4, 4.6, 0, PI * 2); q.fill(); q.fillStyle = SJ.ink; q.beginPath(); q.arc(19, -4, 2.4, 0, PI * 2); q.fill(); } else if (k === 2) { q.beginPath(); q.arc(0, 4, 20, 2.6, 6.6); q.lineWidth = 22; q.strokeStyle = SJ.ink; q.stroke(); q.lineWidth = 15; q.strokeStyle = '#ff7c4c'; q.stroke(); q.lineWidth = 3; q.strokeStyle = '#ffe0c0'; for (i = 0; i < 6; i++) { var b = 2.8 + i * 0.66; q.beginPath(); q.moveTo(cos(b) * 13, 4 + sin(b) * 13); q.lineTo(cos(b) * 27, 4 + sin(b) * 27); q.stroke(); } } else { q.beginPath(); q.ellipse(0, 0, 26, 20, 0, 0, PI * 2); ou('#50a838'); q.fillStyle = '#fff4c0'; q.beginPath(); q.ellipse(0, 0, 17, 12, 0, 0, PI * 2); q.fill(); q.strokeStyle = '#50a838'; q.lineWidth = 4; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(i * 2.1 + 0.5) * 19, sin(i * 2.1 + 0.5) * 14); q.stroke(); } mk(); } }); }
// 남는 자리: 벌겋게 단 커다란 무쇠 불판. 둘레에서 고기와 생선이 지글지글 익는다
kind('a2sj_grill', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.4) / 1.4), hot = 1 - 0.7 * u01((el - 1.8) / 2.2), R = 90 * G.back(u01(el / 0.3)), i, j, t = V.calmN ? 0 : G.t(V, time); y += 8; g.save(); g.globalAlpha = a * 0.6 * u01(el / 0.25); g.fillStyle = '#1c0804'; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, 165, '#0c0402', 1, 0.6); G.glow(g, x, y, 130, SJ.r, 0.55 * hot, 0.6); [-1, 1].forEach(function (d) { pk(g, '#080604', '#3c3432', [[x + d * (R - 4), y - 8], [x + d * (R + 14), y - 6], [x + d * (R + 14), y + 6], [x + d * (R - 4), y + 8]], 3); }); disc(g, '#080604', x, y + 4, R + 3, (R + 3) * 0.58); disc(g, '#4c423e', x, y, R, R * 0.58); disc(g, '#241c1a', x, y + 0.5, R - 4, (R - 4) * 0.58); g.save(); g.beginPath(); g.ellipse(x, y, max(1, R - 5), max(1, (R - 5) * 0.58), 0, 0, PI * 2); g.clip(); for (j = -7; j <= 7; j++) { var yy = y + j * 7.4, B2 = [[x - R, yy], [x + R, yy]]; bf(g, '#0c0806', [[x - R, yy + 2], [x + R, yy + 2]], 2.2); g.globalAlpha = a * hot; bf(g, '#e03c10', B2, 2); bf(g, '#ffa040', B2, 0.9 * (0.8 + 0.2 * sin(t * 6 + j))); g.globalAlpha = a; } G.glow(g, x, y, 74, SJ.o, 0.45 * hot, 0.58); g.restore(); g.imageSmoothingEnabled = true; for (i = 0; i < 13; i++) { var b = i * 0.4833 + 0.24, k = (el - 0.3 - 0.05 * ((i * 5) % 13)) / 0.25, px = x + cos(b) * 73, py = y - 2 + sin(b) * 41, h = k < 1 ? 60 * (1 - k * k) : 9 * max(0, sin(PI * u01((k - 1) / 0.9))) + (V.calmN ? 0 : 0.5 * sin(t * 24 + i)); if (k <= 0) continue; G.shadow(g, px, py + 4, 11, 0.5); g.save(); g.translate(px, py - h); g.rotate((hs(i, 3) - 0.5) * 0.9); g.scale(0.34, 0.34); g.drawImage(sjFood(i % 4), -45, -35); g.restore(); if (!V.lite && k > 1) { var q = (t * 1.6 + i * 0.37) % 1; G.sparks(g, px, py + 2, q, i + Math.floor(t * 1.6), SJ.y, { n: 3, r: 12, up: 1, len: 3 }); } } g.restore();
} });
// 끝내기: 불판 둘레에서 불길이 벽처럼 확 솟아 화면 위까지 일렁인다. 가운데는 비워 둔다
kind('a2sj_flame', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), t = V.calmN ? 0.4 : el, i, j, H = y - S.top, up = G.out(el / 0.25) * (1 - X.ease(u01((el - 1.2) / (p.dur - 1.2)))), n = V.lite ? 12 : 22, L = []; if (up <= 0.01) return; for (i = 0; i < n; i++) { var b = PI + PI * (i + 0.5) / n; L.push([x + cos(b) * 92, y + 6 + sin(b) * 50, 0.6 + 0.4 * Math.abs(cos(b)), i]); } for (i = 0; i < 6; i++) L.push([x + (i < 3 ? -1 : 1) * (91 - (i % 3) * 7), y + 16 + (i % 3) * 13, 0.42 - 0.09 * (i % 3), i + 40]); g.save(); [['#8c1408', 1.28, 1.1], ['#e83c10', 1, 1], ['#ff9428', 0.68, 0.78], ['#ffe878', 0.36, 0.5]].forEach(function (m, k) { L.forEach(function (o) { var i = o[3], h = H * 0.92 * o[2] * up * (0.62 + 0.38 * sin(t * 9 + i * 1.9) * (V.calmN ? 0.3 : 1)) * m[2], w = 12.5 * m[1], C = []; if (h < 4) return; for (j = 0; j <= 7; j++) { var v = j / 7; C.push([o[0] + sin(v * 4.6 - t * 11 + i * 2.1) * 8.5 * v, o[1] + 4 - h * v]); } g.globalAlpha = k ? 0.92 : 0.7; bf(g, m[0], C, function (v) { return w * Math.pow(1 - v, 0.75) * (0.72 + 0.5 * sin(PI * min(1, v * 1.7))) + 0.2; }); }); }); g.globalAlpha = 1; G.embers(g, x, y - 30, 170, H, t * 1.6, 5, SJ.y, V.lite ? 8 : 30, up); g.restore();
} });
two('sanji', function (id, big, B) { reg(id, big, { motion: big ? '식탁보 위에서 돌고 뒤꿈치로 덮기' : '손을 짚고 거꾸로 불 바퀴 돌기',
  cast: function (c) { con(c); var T = big ? B.slice(0, 2) : B, e = B[B.length - 1]; c.dim(e + (big ? 0.8 : 0.15)).castPose(SJ.o).sfx('emberPop'); K.G.buzz(c, 16);
    if (big) { c.sfx('open').fx('sj_cloth', { x: c.o[0], y: c.o[1], s: c.s0, go: e, dur: e + 0.8 }); e5fx(c, 'e2sj_sheen', { x: c.o[0], y: c.o[1], dur: e + 0.3 }); }
    c.sj = { }; e5fx(c, 'sj_floor', { x: c.o[0], y: c.o[1], track: c.sj, dur: e + 2.6 });
    c.at(big ? 0.22 : 0, function () { if (c.e5Cut) return; c.sfx('whirl').fx('sj_wheel', { x: c.o[0], y: c.o[1], s: c.s0, big: big, ts: T.map(function (t) { return t - (big ? 0.22 : 0); }), dur: T[T.length - 1] + 0.2 - (big ? 0.22 : 0) }); });
    if (big) c.at(e - 0.32, function () { if (c.e5Cut) return; c.sfx('fallWhistle').fx('sj_heel', { x: c.o[0], y: c.o[1], s: c.s0, dur: 0.58 }); });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '후식입니다' : '뜨거워요!', s: c.s0, dur: 0.9 }); },
  cancel: function (c) { if (c.sj) c.sj.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    if (L) { e5fx(c, 'a2sj_grill', { lo: !big, x: c.o[0], y: c.o[1], dur: 3.8 }); e5fx(c, 'a2sj_flame', { x: c.o[0], y: c.o[1], dur: 2.6 }); c.sfx('fireRoar'); [0.5, 0.75].forEach(function (t) { c.at(t, function (c2) { if (c.e5Cut) return; c2.sfx('emberPop').shake(0.08); K.G.buzz(c2, 14); }); });
      e5fx(c, 'sj_twist', { x: c.o[0], y: c.o[1], big: big, dur: big ? 1.4 : 1.2 }); if (c.sj) c.sj.end = c.V.gclk; }
    if (!(big && L)) e5fx(c, 'sj_arc', { x: c.o[0], y: c.o[1], an: i * 2.3 + 0.6, dr: i % 2 ? -1 : 1, R: L ? 48 : 40, h: big && !i ? 2 : 14, i: i, big: L, dur: L ? 0.6 : 0.46 });
    c.boom(L ? (big ? 'slam' : 'emberPop') : 'kick').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.07 : 0.02).light(c.ux, c.uy, 40, SJ.o, 0.6, 0.3);
    var Q = e5Q(c); if (Q.length) e5fx(c, 'sj_sear', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.55 : 0.34 }); K.G.buzz(c, L ? [80, 40, 150] : 24); Q.forEach(function (q) { bits(c, q[0], q[1], [SJ.y, SJ.o, SJ.r], L ? 5 : 3); });
    if (L) { e5end(c, SJ.o, big ? 0.26 : 0.2); c.at(0.35, function () { if (c.e5Cut) return; c.sfx('coinLand'); pals(c, 6).forEach(function (q) { c.fx('sj_plate', { x: q[0], y: q[1], dur: 1.4 }); }); }); } } }); });

// ───────── 고니 ─────────
var GO={ ink:'#200f22', r:'#e32437', bk:'#80132c', w:'#fff8de', y:'#ffca53', n:'#121537', moon:'#fff3b7' }, goDeck=[];
function goBox(g,c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); }
// 매화가 핀 가지와 꽃잎 한 송이, 산 위의 달. 작은 패가 겹칠 때도 테두리와 옻칠의 두께를 남긴다.
function goCard(g,k,x,y,a,z,turn) {
  var b=goDeck[k], c=GO, i,h;
  function box(col,x,y,w,r) { goBox(h,col,x,y,w,r); }
  if(!b) {
    b=goDeck[k]=document.createElement('canvas'); b.width=20; b.height=30; h=b.getContext('2d');
    box(c.ink,1,0,18,30); box(c.ink,0,1,20,28); box(c.bk,1,2,18,26);
    box(c.r,1,1,18,26); box(c.y,2,1,16,1); box(c.w,1,2,1,22); box(c.y,2,3,16,23);
    box(k===3?c.n:k?c.w:c.bk,3,4,14,21);
    if(!k) {
      for(i=-6;i<=6;i++) {
        var j=6-Math.abs(i);
        box(c.r,10-j,14+i,1+2*j,1); box(c.y,10-j,14+i,1,1); box(c.y,10+j,14+i,1,1);
      }
      box(c.y,8,13,5,3); box(c.w,9,12,3,5); box(c.r,10,14,1,1);
      box(c.r,4,5,3,2); box(c.r,13,22,3,2);
    } else if(k===3) {
      disc(h,c.moon,10,11,5); box(c.w,4,6,1,1); box(c.y,14,15,1,1);
      for(i=0;i<7;i++) { box('#326792',3+i*2,17+Math.abs(4-i),2,4); box(c.w,3+i*2,18+Math.abs(4-i),2,1); }
      box(c.n,3,21,14,4); box('#6ae0d0',5,22,6,1); box(c.w,11,23,4,1);
    } else {
      if(k===2) { h.translate(20,0); h.scale(-1,1); }
      for(i=0;i<6;i++) box(c.ink,4+i*2,22-i*2,2,3);
      box('#13604c',9,16,7,3); box('#288468',7,17,5,3); box('#13604c',4,13,2,4);
      box(c.bk,6,8,5,8); box(c.r,4,7,4,4); box(c.r,9,7,4,4); box(c.r,7,5,3,5);
      box(c.r,5,11,3,3); box(c.r,9,11,3,3); box('#ff8570',7,6,2,1); box('#ff8570',5,8,2,1);
      box(c.bk,7,10,4,3); box(c.y,8,10,2,2); box(c.r,13,20,3,3); box(c.r,14,7,2,1);
    }
  }
  g.save(); g.translate(Math.round(x),Math.round(y)); g.rotate(a); g.scale(z*max(.08,turn),z);
  g.imageSmoothingEnabled=false; g.drawImage(b,-10,-15); g.restore();
}
function goFX(name,L,paint) {
  kind('go_'+name,{ L:L, ink:true, draw:function(g,p,f,time,V,x,y) {
    var s=p.seq,q;
    if(s.cancel) return;
    if(p.tid!=null) { q=U.follow(V,p); x=q[0]; y=q[1]+4; }
    g.save(); g.translate(Math.round(x),Math.round(y)-8);
    paint(g,s,p.t,f,V,p);
    g.restore();
  } });
}
// 말아 둔 담요가 펴졌다가 끝단부터 도로 접힌다. 마지막 패가 서면 별밤이 번진다.
goFX('mat',0,function(g,s,t,f,V) {
  var b=goBox,c=GO,i,n=s.big?out((t-s.night)/.4):0,l=V.calmN?1:min(out(t/.25),out((1-f)*6));
  var w=Math.round(116*l),a=min(1,t*12,(1-f)*7),night=Math.round(n*w);
  g.translate(0,11); g.rotate(s.a); g.translate(-12,0); g.globalAlpha=a*.94;
  b(g,c.ink,-2,-24,w+5,50); b(g,'#1b514b',0,-22,w,45); b(g,'#21745b',0,-18,w,36);
  if(n) { b(g,c.n,0,-22,night,45); b(g,'#232556',0,-18,night,36); }
  for(i=-1;i<=1;i+=2) {
    b(g,c.y,0,20*i,w,1);
    if(!V.lite) for(var j=2;j<w;j+=6) b(g,n?c.w:'#83c390',j,17*i,3,1);
  }
  if(n) for(i=0;i<(V.lite?7:17);i++) {
    g.globalAlpha=a*n; star4(g,i%3?c.w:c.y,hs(i,3)*night,hs(i,5)*30-15,1+hs(i,7)*2);
  }
  g.globalAlpha=a;
  b(g,c.ink,w-2,-25,6,51); b(g,n?'#6e79bf':'#6cbc87',w-1,-24,3,49);
  if(!V.lite) for(i=-21;i<23;i+=4) b(g,c.y,w+3,i,4+Math.abs(i%3),2);
});
goFX('peek',1,function(g,s,t,f,V) {
  var i,u,v,h,x,y,a=min(1,f*8,(1-f)*8);
  g.scale(s.dir,1);
  for(i=0;i<2;i++) {
    u=i?sg(f,.37,.86):sg(f,.13,.48); u=u*u;
    v=V.calmN?1:out(f*4); h=i?1:-1; x=28+15*h*v; y=2+4*(1-v);
    g.globalAlpha=a*.58; disc(g,GO.ink,x,22,15,4);
    g.globalAlpha=a; goCard(g,i+1,x,y,h*.12,1.35,1);
    if(u<1) {
      g.globalAlpha=a*(1-sg(u,.52,1));
      goCard(g,0,x+u*h*4,y-u*(V.calmN?0:20),h*(.12+u*.24),1.35,1);
    }
    if(!V.calmN&&u>.52) star4(g,GO.y,x+8,y-13,6*sin(PI*sg(f,i?.76:.41,i?1:.68)));
  }
});
// 여섯 장이 한 축에서 벌어졌다가 맞는 박자에 한 칸씩 나란히 선다.
goFX('fly',1,function(g,s,t,f,V,p) {
  var i,h,d,x,y,r,u=V.calmN?1:sg(t,.08,.30),v=sg(t,.3,.46),l=out(t/.09),m=p.idx===2&&!s.big;
  var side=p.idx===1?1:-1,c=GO,bend=V.calmN?0:sin(PI*u)*side*(m?23:13);
  g.rotate(s.a); if(cos(s.a)<0) g.scale(1,-1);
  g.globalAlpha=min(1,t*13)*(1-v)*(1-v);
  for(i=0;i<6;i++) {
    h=(i-2.5)*.37; r=h*l*(1-u);
    d=(i+1)*16; x=(15+sin(r)*17)*(1-u)+d*u+(V.calmN?0:v*18);
    y=-cos(r)*16*(1-u)+bend+(V.calmN?0:side*v*14);
    if(!V.lite&&!V.calmN&&u>.15&&u<1) {
      poly(g,m?c.r:c.ink,[[x-30*u,y-bend*.6],[x,y-5],[x,y+4]]);
      poly(g,c.y,[[x-25*u,y-bend*.58],[x,y],[x,y+2]]);
    }
    if(K.G&&!V.calmN&&u>.1&&u<1) {      // 8.9.37 날아가는 패마다 금빛 꼬리와 옅은 잔상 두 장
      K.G.streak(g,x-44*u,y-bend*.62,x,y,m?4:3,m?c.r:c.y,.75); K.G.glow(g,x,y,m?13:10,c.y,.4*sin(PI*u));
      if(!V.lite) for(var gi=2;gi>=1;gi--) { g.save(); g.globalAlpha*=.3-gi*.09; goCard(g,i%2+1,x-gi*9*u,y-bend*.14*gi,r+side*((u-gi*.05)*2.7),m?.95:.73,1-.69*sin(u*PI)); g.restore(); }
    }
    goCard(g,i%2+1,x,y,r+side*(V.calmN?.3:u*2.7+v*1.5),m?.95:.73,V.calmN?1:1-.69*sin(u*PI));
  }
});
goFX('last',1,function(g,s,t,f,V) {
  var u=sg(f,.06,.65),turn=V.calmN?1:cos(PI*u),a=min(1,f*9,(1-f)*6),y=-7-(V.calmN?0:sin(PI*f)*9);
  g.globalAlpha=a;
  goCard(g,u<.5?0:3,0,y,V.calmN?0:(1-u)*-.4,1.7,Math.abs(turn));
  if(!V.calmN) star4(g,GO.moon,9,y-12,8*sin(PI*sg(f,.5,1)));
});
// 마지막 패의 달이 빠져나온 뒤, 구르는 거리만큼 달의 무늬가 돈다.
var goCraters=[[-12,-7,7],[-5,-13,3],[-14,3,2],[10,10,4],[16,5,2],[4,16,1.5],[11,-11,2]];
goFX('moon',1,function(g,s,t,f,V,p) {
  var c=GO,h=out(t/.32),u=sg(t,.29,p.go),v=sg(t,p.go,p.dur),d=11+h*2+u*u*65+v*34;
  var r=V.calmN?24:8+19*h,i,b,x,y,a=min(1,t*13)*(1-v),turn=V.calmN?0:d/24;
  g.translate(0,-16*(1-u)*(V.calmN?0:1)); g.rotate(s.a);
  if(cos(s.a)<0) g.scale(1,-1);
  g.translate(d*h,0);
  g.globalAlpha=a*.24; disc(g,c.moon,0,0,r*1.47);
  if(u&&!V.calmN) {
    g.globalAlpha=a;
    for(i=-1;i<=1;i++) {
      y=i*12; x=-u*(i?84:92);
      poly(g,c.ink,[[x,y],[0,y-8],[0,y+8]]);
      poly(g,c.y,[[x+5,y],[0,y-6],[0,y+6]]);
      poly(g,c.w,[[x+19,y],[0,y-3],[0,y+3]]);
    }
  }
  g.globalAlpha=a;
  dk(g,c.n,'#d28a44',0,0,r,r,4);
  disc(g,c.y,-r*.04,-r*.05,r*.96);
  disc(g,c.moon,-r*.1,-r*.12,r*.86);
  disc(g,c.w,-r*.18,-r*.26,r*.67);
  g.save(); g.rotate(turn); g.scale(r/27,r/27);
  for(i=0;i<goCraters.length;i++) {
    var q=goCraters[i];
    disc(g,'#fff7c1',q[0],q[1]+1,q[2]);
    disc(g,'#dba059',q[0],q[1],q[2]);
    disc(g,'#f0ca82',q[0]+.6,q[1]+.6,q[2]*.84);
  }
  g.restore();
  if(!V.lite) for(i=0;i<5;i++) {
    b=i*1.257+turn; x=cos(b)*(r+5); y=sin(b)*(r+5);
    if(i%2) star4(g,W,x,y,5);
    else goCard(g,i?1:0,x,y,b,.48,1);
  }
});
// 맞은 자리에서 먹이 튀며 꽃잎이 벌어진다. 밀리는 동안은 처음 칸 대신 몸을 따라간다.
goFX('stamp',1,function(g,s,t,f,V,p) {
  var c=GO,i,b,d,u=V.calmN?1:out(f*2),moon=p.idx===3,m=moon||(!s.big&&p.idx===2);
  g.globalAlpha=1-sg(f,.32,1); g.rotate(s.a+(p.idx%2?.72:-.72)+p.tilt*.23);
  d=(m?23:17)*u;
  pk(g,c.ink,moon?c.y:c.r,[[-d,0],[-3,-3],[d,0],[2,4]],2);
  poly(g,W,[[-d+2,0],[0,-2],[d,0],[0,2]]);
  if(m&&!V.lite&&!V.calmN) for(i=0;i<5;i++) {
    b=i*1.257+f+p.tilt; d=(10+f*21)*u; g.save(); g.rotate(b);
    pk(g,c.ink,moon?c.y:c.r,[[d-5,0],[d,-3],[d+3,-2],[d+2,2],[d,3]],1.5);
    goBox(g,c.w,d-1,-1,2,1); g.restore();
  }
  star4(g,moon?W:c.y,0,0,(m?8:6)*(1-f));
});
// 8.9.37 여는 장면: 담요가 펴지는 끝단에 금빛이 훑고, 엎어진 패 여섯 장이 손에서 미끄러져 나가 담요 위에 차례로 깔린다. 패가 일어날 때 함께 떠오른다
kind('e2go_deal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, s = p.seq, i, u, cx, cy, el = f * p.dur, T = p.dur * 0.62, lift = sg(f, 0.86, 1), w; if (!G || s.cancel) return;
  g.save(); g.translate(Math.round(x), Math.round(y) + 3); g.rotate(s.a); g.translate(-12, 0);
  w = 116 * G.out(el / 0.25); if (el < 0.34 && !V.calmN) { G.streak(g, w, -24, w, 24, 5, GO.y, (1 - el / 0.34) * 0.9); G.glow(g, w, 0, 26, GO.w, (1 - el / 0.34) * 0.4); }
  for (i = 0; i < 6; i++) { u = V.calmN ? 1 : G.u01((el - 0.08 - i * T / 7.5) / (T * 0.3)); if (!(u > 0)) continue; cx = 16 + i * 17; cy = i % 2 ? 17 : 12;
    var k = G.out(u), px = cx * k, py = cy * k - sin(PI * u) * 5 - lift * 9;
    if (u < 1) G.streak(g, px - 16 * (1 - k) - 6, py, px, py, 2, GO.y, 0.6 * (1 - u));
    g.globalAlpha = (1 - lift) * min(1, u * 4) * 0.5; g.fillStyle = '#04100c'; g.fillRect(px - 5, py + 5 + lift * 6, 11, 3);
    g.globalAlpha = (1 - lift) * min(1, u * 4); goCard(g, 0, px, py, (1 - k) * 5 * (i % 2 ? 1 : -1) + (hs(i, 3) - 0.5) * 0.3, 0.5 + lift * 0.16, 1);
    if (u >= 1) { var q = G.u01((el - 0.08 - i * T / 7.5 - T * 0.3) / 0.22); if (q < 1) { g.globalAlpha = 1; G.ring(g, px, py + 4, 4 + q * 14, GO.y, (1 - q) * 0.9, { w: 1.6, sq: 0.6 }); G.flare(g, px + 4, py - 6, 7 * (1 - q) + 1, GO.w, 1 - q, 0.4); } } }
  g.restore(); g.globalAlpha = 1;
} });
// 8.9.37 맞은 자리에 패가 비스듬히 박힌다 (한 조각이 모두 그린다): 떨어져 꽂히고, 금이 가고, 모서리에 빛이 한 번 돈다
kind('e2go_stuck', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, s = p.seq, Q = p.Q, j, px, py, d = G.back(G.u01(f / 0.14)), a = 1 - sg(f, 0.68, 1), tl, z = p.z; if (!G || s.cancel) return;
  g.save();
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8 + (j % 2 ? 7 : -7); py = Q[j][1] * 16 + 11; tl = (j % 2 ? 0.5 : -0.5) + sin(j * 2.4 + p.idx) * 0.2;
    g.globalAlpha = a * 0.55; g.fillStyle = '#080408'; g.beginPath(); g.ellipse(px, py + 6, 6 * z, 2 * z, 0, 0, PI * 2); g.fill();
    g.globalAlpha = a; g.strokeStyle = '#1c0c10'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(px - 7 * z, py + 7); g.lineTo(px - 3 * z, py + 5); g.lineTo(px, py + 8); g.lineTo(px + 3 * z, py + 5); g.lineTo(px + 8 * z, py + 7); g.stroke();
    g.save(); g.beginPath(); g.rect(px - 30, py - 60, 60, 66); g.clip(); goCard(g, (j + p.idx) % 2 + 1, px + tl * 3, py - 3 * z - (1 - d) * 26, tl, 0.5 * z, 1); g.restore();
    if (f < 0.45) { g.globalAlpha = 1; G.flare(g, px + tl * 8, py - 10 * z, (8 * (1 - f / 0.45) + 1) * z, GO.w, 1 - f / 0.45, 0.4); G.ring(g, px, py + 5, 3 + f / 0.45 * 11 * z, GO.y, (1 - f / 0.45) * 0.8, { w: 1.4, sq: 0.5 }); } }
  g.restore(); g.globalAlpha = 1;
} });
// 8.9.32 잔손질: 끝내기에 붉은 꽃빛(각성은 달빛) 고리가 터지고, 꽃잎이 담요 위로 천천히 흩날리며 자국이 식는다
kind('go_petal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; g.save(); g.globalAlpha = 1;
  G.drift(g, x, y + 14, 120, 70, G.t(V, time), 5, p.cs, G.n(V, 14), G.env(f, 0.1, 0.45) * 0.95, { s: 3, fall: 0.3, sway: 8 });
  g.restore(); g.globalAlpha = 1;
} });
// 8.9.34 남는 자국은 이 영웅의 것: 판이 끝난 자리에 화투 패가 흩어져 엎어져 있다 (옻칠한 붉은 뒷면에 금빛 테). 각성은 달빛이 패 위에 내려앉는다
function e5Card(g, x, y, rot, z, C) {      // 엎어진 패 한 장 (뒷면): C = [어두운, 제 빛깔, 밝은, 테]
  var gr; g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate(rot); g.scale(z, z);
  g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-4.6, -6.2, 10.4, 14); g.fillStyle = '#1c0c14'; g.fillRect(-5.6, -7.6, 11.2, 15.2);
  gr = g.createLinearGradient(-5, -7, 5, 7); gr.addColorStop(0, C[2]); gr.addColorStop(0.45, C[1]); gr.addColorStop(1, C[0]); g.fillStyle = gr; g.fillRect(-4.6, -6.6, 9.2, 13.2);
  g.strokeStyle = C[3]; g.lineWidth = 0.8; g.strokeRect(-3.4, -5.4, 6.8, 10.8); g.fillStyle = C[3]; g.beginPath(); g.moveTo(0, -2.4); g.lineTo(1.8, 0); g.lineTo(0, 2.4); g.lineTo(-1.8, 0); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(-4.6, -6.6, 9.2, 1.4); g.restore();
}
function goLand(i) { return 0.8 + hs(i, 9) * 0.9; }      // 던져진 패가 내려앉는 때 (e2go_toss 와 go_litter 가 함께 쓴다)
// 8.9.37 여운: 끝내기에 패들이 공중으로 튀어 올라, 뒤집히며 천천히 흔들려 내려와 자국의 자리에 앉는다
kind('e2go_toss', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i, u, d, off, C = cos(p.a), S = sin(p.a), n = V.lite ? 6 : 10, k, h, tx, ty, sp;
  g.save();
  for (i = 0; i < n; i++) { u = G.u01(el / goLand(i)); if (u >= 1) continue; d = (hs(i, 3) - 0.5) * 96; off = (hs(i, 5) - 0.5) * 38; k = G.out(u * 1.6); h = sin(PI * Math.pow(u, 0.55)) * (46 + 44 * hs(i, 11)); sp = V.calmN ? 0 : el * (5 + 4 * hs(i, 13)) + i;
    var ob = i / n * PI * 2 + (V.calmN ? 0.5 : el * 4.6) * (1 - u * 0.3), ow = (1 - Math.pow(u, 3)), fxx = x + (C * d - S * off) * k, fyy = y + 7 + (S * d + C * off) * k; tx = fxx + (x + cos(ob) * (30 + 34 * k) - fxx) * ow; ty = fyy + (y - 24 - 46 * hs(i, 11) + sin(ob) * 17 - fyy) * ow;
    g.globalAlpha = 0.3 * u; g.fillStyle = '#080408'; g.beginPath(); g.ellipse(x + (C * d - S * off) * k, y + 9 + (S * d + C * off) * k, 5, 1.8, 0, 0, PI * 2); g.fill();
    g.globalAlpha = min(1, u * 8); goCard(g, cos(sp) > 0 ? i % 2 + 1 : 0, tx, ty, sin(sp * 0.6) * 0.7, 0.5, Math.abs(cos(sp)));
    if (i % 2 === 0 && !V.lite) { g.globalAlpha = 1; G.flare(g, tx + 4, ty - 6, 6 * Math.abs(sin(sp * 1.3)), p.big ? GO.moon : GO.y, 0.8 * (1 - u), i); } }
  g.restore(); g.globalAlpha = 1;
} });
kind('go_litter', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), k = G.out(el / 0.5), i, C = cos(p.a), S = sin(p.a), d, off, n = V.lite ? 6 : 10, t = G.t(V, time);
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 5, 110, p.big ? '#0c0e26' : '#2a0c14', 0.55, 0.5); if (p.big) G.pool(g, x, y, 70, GO.moon, 0.4 * (1 - G.u01(el / 2)));
  for (i = 0; i < n; i++) { d = (hs(i, 3) - 0.5) * 96; off = (hs(i, 5) - 0.5) * 38; k = G.u01((el - goLand(i)) / 0.1); if (!(k > 0)) continue; g.globalAlpha = fo * k; e5Card(g, x + C * d - S * off, y + 7 + S * d + C * off, hs(i, 7) * 6.3, 1, ['#6c1020', GO.r, '#ff7c80', GO.y]); if (k < 1) { g.globalAlpha = 1; G.ring(g, x + C * d - S * off, y + 8 + S * d + C * off, 3 + k * 9, GO.y, (1 - k) * 0.7, { w: 1.2, sq: 0.6 }); } if (i % 3 === 0) { g.globalAlpha = 1; G.flare(g, x + C * d - S * off, y + 5 + S * d + C * off, 5 * Math.abs(sin(t * 3 + i)), p.big ? GO.moon : GO.y, fo * 0.8, i); } }
  g.restore(); g.globalAlpha = 1;
} });
// 남는 자리: 달 뜬 억새 언덕. 산등성이 뒤에서 커다란 달이 떠오르고, 은빛 억새가 바람에 눕는다
kind('a2go_hill', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.3) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? 0.4 : el, i, j, gr = g.createLinearGradient(0, S.y, 0, y - 20), up = G.out(el / 1.1), my = y - 62 + 74 * (1 - up), R = 47; g.save(); g.globalAlpha = a; if (p.lo) { G.soft(g, x, y + 8, 180, '#3c101c', 0.95, 0.6); G.glow(g, x, y + 7, 90, '#ffb060', 0.3, 0.58); } else { gr.addColorStop(0, '#4c0818'); gr.addColorStop(0.55, '#b81c28'); gr.addColorStop(1, '#f06038'); g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, y - S.y); G.glow(g, x, my, 105, '#fff0a0', 0.65); disc(g, '#fff8d0', x, my, R); disc(g, '#ffeca0', x + 3, my + 3, R - 5); disc(g, '#fff8d4', x - 2, my - 2, R - 7); [[-16, -12, 8], [12, 6, 10], [-6, 17, 6], [19, -18, 5]].forEach(function (o) { disc(g, '#f4d880', x + o[0], my + o[1], o[2], o[2] * 0.8); }); for (i = 0; i < 4; i++) { var cy = S.top + 30 + i * 17, cx = S.x + ((i * 61 + t * (5 + i * 2)) % (S.w + 60)) - 30, A = []; for (j = 0; j <= 8; j++) A.push([cx - 30 + j * 7.5, cy - 2.4 * sin(j * 1.3 + i)]); g.globalAlpha = a * 0.5; bf(g, '#ffb080', A, function (v) { return 2.4 * sin(PI * v); }); } g.globalAlpha = a;
  [['#5c1020', -36, 15, 0], ['#1c0812', -27, 11, 2]].forEach(function (m) { var H = [[S.x - 5, S.y + S.h + 5]]; for (i = 0; i <= 24; i++) H.push([S.x - 5 + (S.w + 10) * i / 24, y + m[1] - m[2] * sin(i * 0.26 + m[3]) - 2.5 * sin(i * 0.9)]); H.push([S.x + S.w + 5, S.y + S.h + 5]); poly(g, m[0], H); }); gr = g.createLinearGradient(0, y - 20, 0, S.y + S.h); gr.addColorStop(0, '#2c0c1c'); gr.addColorStop(0.5, '#4c1828'); gr.addColorStop(1, '#14060c'); g.fillStyle = gr; g.fillRect(S.x - 4, y - 16, S.w + 8, S.y + S.h - y + 20); b0.seam(g, S, y - 16, '#5c2030', a, t); g.globalAlpha = a; G.glow(g, x, y + 7, 100, '#ffd880', 0.4, 0.58); } var L = [], n = V.lite ? 26 : 74; for (i = 0; i < n; i++) { var b = i * 2.4, r = 50 + 62 * Math.sqrt(hs(i, 3)); var gy2 = y + 10 + sin(b) * r * 0.58; if (gy2 < y - 2) gy2 = y - 2 + (y - 2 - gy2) * 0.3; if (gy2 < y + 26 && Math.abs(cos(b) * r) < 58) continue; L.push([x + cos(b) * r, gy2, i]); } L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var i = o[2], k = G.back(u01((el - 0.2 - 0.5 * hs(i, 5)) / 0.4)), h = (19 + 12 * hs(i, 7)) * k, w = p.s * (4 + 5 * max(0, sin(o[0] * 0.05 - t * 3.4 * p.s))) + sin(t * 5 + i), A = []; if (k <= 0) return; for (j = 0; j <= 4; j++) { var v = j / 4; A.push([o[0] + w * v * v, o[1] - h * v]); } bf(g, '#14060c', A, 1.3); bf(g, '#a87c50', A, 0.6); var T = []; for (j = 0; j <= 4; j++) T.push([A[4][0] + (w * 0.42 + p.s * 0.6) * j, A[4][1] + 2 - j * 3 + j * j * 0.32]); bf(g, '#3c1420', T, function (v) { return 2.5 * sin(PI * (0.15 + v * 0.8)); }); bf(g, i % 3 ? '#fff0d0' : '#ffd8a0', T, function (v) { return 1.6 * sin(PI * (0.15 + v * 0.8)); }); }); if (!p.lo) b0.edge(g, S, a); g.restore();
} });
kind('a2go_geese', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 기러기 떼가 달 앞을 줄지어 날아가고, 붉은 잎이 바람에 쓸려 간다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), s = p.s, i, j, a = 1 - u01((el - p.dur + 0.6) / 0.6); g.save(); for (i = 0; i < (V.lite ? 5 : 11); i++) { var row = Math.ceil(i / 2), sd = i % 2 ? 1 : -1, u = (el - 0.4 - row * 0.2) / 2.4; if (u <= 0 || u >= 1) continue; var px = x - s * (S.w / 2 + 22) + s * (S.w + 44) * u, py = S.top + 58 - 24 * u + sd * row * 8.5 + 2 * sin(el * 3 + i), fl = V.calmN ? 0.4 : sin(el * 10 - row * 0.8); g.globalAlpha = a; b0.put(g, px, py, s * 0.95, 0.95, -0.12, function () { [-1, 1].forEach(function (w) { pk(g, '#14060c', w > 0 ? '#3c1828' : '#2c101c', [[4, 0], [w * 3 - 1, -fl * 9 - 3], [-6 + w * 2, -fl * 14 - 2], [-4, -1]], 1.3); }); pk(g, '#14060c', '#4c2030', [[16, -3.6], [13, -4.6], [7, -1.6], [-8, -1.4], [-13, -3], [-12, 1.4], [-4, 2.6], [6, 2]], 1.3); bf(g, '#ffb870', [[7, -1.2], [-7, -1]], 0.5); pk(g, '#14060c', '#ffb040', [[16, -4.2], [19.4, -3], [16, -2.6]], 0.7); }); }
  for (i = 0; i < (V.lite ? 10 : 36); i++) { var v = (el * (0.34 + 0.2 * hs(i, 3)) + hs(i, 4)) % 1; px = x - s * (S.w / 2 + 10) + s * (S.w + 20) * v; py = S.top + 20 + (y + 56 - S.top) * hs(i, 5) + 11 * sin(v * 8 + i) + 14 * v; if (Math.abs(px - x) < 46 && Math.abs(py - y) < 30) continue; g.globalAlpha = a * min(1, el * 2) * sin(PI * v); b0.put(g, px, py, 1, 0.4 + 0.6 * Math.abs(sin(el * 5 + i)), el * 3 + i, function () { var M = []; for (j = 0; j < 10; j++) { var b = j * 0.628, r = j % 2 ? 2 : 4.8; M.push([cos(b) * r, sin(b) * r]); } pk(g, '#3c0814', i % 3 ? GO.r : '#ff9c38', M, 1.2); }); } g.restore(); g.globalAlpha = 1;
} });
two('goni',function(id,big,B) { reg(id,big,{
  motion:big?'마지막 장을 뒤집어 달 굴리기':'담요 위 패 두 장 밀어 보기',
  cast:function(c) {
    con(c);
    var e=B[B.length-1],s=c.go={a:c.a0,dir:c.s0,big:big,night:B[2]+.1};
    function show(k,dur,idx) { c.fx('go_'+k,{x:c.o[0],y:c.o[1],seq:s,dur:dur,idx:idx,go:big?e-B[2]-.36:0}); }
    c.dim(e + (big ? .7 : 0.15)).castPose(GO.y).sfx('open');
    show('mat',e+.6); c.fx('e2go_deal',{x:c.o[0],y:c.o[1],seq:s,dur:B[0]-.26}); show('peek',B[0]-.19);
    B.slice(0,3).forEach(function(t,i) { c.at(t-.3,function() {
      if(s.cancel||c.V.skOver) return;
      c.sfx('arrow'); show('fly',.46,i);
    }); });
    if(big) {
      c.at(B[2]+.02,function() { if(!s.cancel&&!c.V.skOver) { c.sfx('flip'); show('last',.46); } });
      c.at(B[2]+.36,function() { if(!s.cancel&&!c.V.skOver) { c.sfx('dark'); show('moon',e-B[2]-.02); } });
    }
  },
  cancel:function(c) { if(c.go) c.go.cancel=true; e5cut(c); },
  beat:function(c,i,L) {
    if(!c.go||c.go.cancel) return;
    K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (L) { var ex = c.o[0] + cos(c.a0) * (big ? 5 : 3.2), ey = c.o[1] + sin(c.a0) * (big ? 5 : 3.2);
      var GX = c.o[0] + cos(c.a0) * 3.2, GY = c.o[1] + sin(c.a0) * 3.2; e5fx(c, 'a2go_hill', { lo: !big,  x: GX, y: GY, s: c.s0, dur: 3.8 }); e5fx(c, 'a2go_geese', { x: GX, y: GY, s: c.s0, dur: 3.3 });
      e5fx(c, 'go_bloom', { x: big ? ex : c.o[0] + cos(c.a0) * 3.2, y: big ? ey : c.o[1] + sin(c.a0) * 3.2, big: big, dur: big ? 1.8 : 1.3 });
      e5fx(c, 'go_litter', { x: c.o[0] + cos(c.a0) * 3.2, y: c.o[1] + sin(c.a0) * 3.2, a: c.a0, big: big, dur: 3.4 });
      e5fx(c, 'e2go_toss', { x: c.o[0] + cos(c.a0) * 3.2, y: c.o[1] + sin(c.a0) * 3.2, a: c.a0, big: big, dur: 1.75 });
      e5fx(c, 'go_petal', { x: c.o[0] + cos(c.a0) * 3.2, y: c.o[1] + sin(c.a0) * 3.2, cs: big ? [GO.moon, W, GO.y] : [GO.r, '#ff8090', GO.w], dur: 2.4 });
      e5end(c, big ? GO.moon : GO.r, big ? 0.28 : 0.2); }
    c.sfx(L?'slam':'punch').shake(L?(big?.45:.28):.14).stop(L?(big?.08:.05):.02);
    if(L) c.boom(big?'boom':'kick').light(c.cx,c.cy,42,big?GO.moon:GO.r,.6,.4);
    if(big&&L&&!c.calm) c.flash(GO.moon,.09);
    var SQ=[];
    c.hits(function(x,y,j,u) {
      SQ.push([x,y]); c.fx('go_stamp',{x:x,y:y,lx:x,ly:y,tid:u.id,seq:c.go,idx:i,tilt:sin(j*2.4),dur:L?.42:.2});
    },6);
    if(SQ.length&&!(big&&L)) c.fx('e2go_stuck',{x:SQ[0][0],y:SQ[0][1],Q:SQ,seq:c.go,idx:i,z:L?1.25:1,dur:L?.9:.55});
  }
}); });

// ───────── 아귀 ─────────
var AG = { ink:'#170f24', red:'#ed2940', dark:'#83142e', y:'#ffca51', w:'#fff4ce', cold:'#86eeff', ice:'#13789d' }, agFaces = [];
// 해와 소나무, 달과 물결, 매화. 작은 옻칠 패의 금박과 그림은 처음 한 번만 찍어 둔다.
function agCard(g,k,x,y,rot,z,turn) {      // 8.9.43 붓으로 다시 그렸다 (도트 패를 걷었다): 네 배 크기로 한 번 구워 두고 줄여 찍는다. 옻칠 테와 금박 띠, 둥근 그림 (0 뒷면 · 1 해와 소나무 · 2 달과 물결 · 3 매화 · 4 붉은 뒷면)
  var a=AG, b=agFaces[k], h, i, q;
  if (!b) {
    b=agFaces[k]=document.createElement('canvas'); b.width=72; b.height=104; h=b.getContext('2d');
    function rr(c,x0,y0,w,v,r) { h.beginPath(); h.moveTo(x0+r,y0); h.arcTo(x0+w,y0,x0+w,y0+v,r); h.arcTo(x0+w,y0+v,x0,y0+v,r); h.arcTo(x0,y0+v,x0,y0,r); h.arcTo(x0,y0,x0+w,y0,r); h.closePath(); h.fillStyle=c; h.fill(); }
    function el(c,cx,cy,rx,ry,ro) { h.beginPath(); h.ellipse(cx,cy,rx,ry,ro||0,0,PI*2); h.fillStyle=c; h.fill(); }
    rr(a.ink,0,0,72,104,9); q=h.createLinearGradient(0,0,72,104); q.addColorStop(0,a.w); q.addColorStop(0.35,a.y); q.addColorStop(1,'#b8782a'); rr(q,4,4,64,96,7); rr(a.dark,9,9,54,86,5);
    q=h.createLinearGradient(0,12,0,92); 
    if (k===1) { q.addColorStop(0,'#fff8e4'); q.addColorStop(1,'#f0d8a8'); rr(q,12,12,48,80,4);
      q=h.createRadialGradient(40,30,2,42,34,16); q.addColorStop(0,'#ff8a5c'); q.addColorStop(1,a.red); el(q,42,34,14,14); el('#ffd0b0',37,28,4,2.4,-0.5);
      h.strokeStyle=a.ink; h.lineWidth=5; h.lineCap='round'; h.beginPath(); h.moveTo(40,90); h.quadraticCurveTo(30,66,22,46); h.stroke();
      for(i=0;i<5;i++) { el('#095954',18+i%2*16,50+i*8,13,5,i%2?0.3:-0.3); el('#2b9171',16+i%2*16,48+i*8,8,2.4,i%2?0.3:-0.3); }
      rr(a.ink,12,84,48,8,3);
    } else if (k===2) { q.addColorStop(0,'#1a1a44'); q.addColorStop(1,'#33337a'); rr(q,12,12,48,80,4);
      q=h.createRadialGradient(32,28,2,36,32,17); q.addColorStop(0,'#fffbe0'); q.addColorStop(1,a.y); el(q,36,32,15,15); el('#1f1f50',46,26,11,12); el('#ffffff',18,18,1.6,1.6); el('#ffffff',52,46,1.4,1.4);
      for(i=0;i<3;i++) { h.strokeStyle=i%2?a.cold:a.ice; h.lineWidth=5; h.lineCap='round'; h.beginPath(); h.moveTo(14,62+i*10); h.bezierCurveTo(24,54+i*10,30,70+i*10,38,62+i*10); h.bezierCurveTo(46,54+i*10,52,70+i*10,58,62+i*10); h.stroke(); }
      h.strokeStyle='#ffffff'; h.lineWidth=1.6; h.beginPath(); h.moveTo(18,60); h.quadraticCurveTo(24,55,30,60); h.stroke();
    } else if (k===3) { q.addColorStop(0,'#fff8e4'); q.addColorStop(1,'#f4dcc0'); rr(q,12,12,48,80,4);
      h.strokeStyle=a.ink; h.lineWidth=5; h.lineCap='round'; h.beginPath(); h.moveTo(14,88); h.quadraticCurveTo(30,70,34,44); h.moveTo(30,64); h.quadraticCurveTo(44,58,52,66); h.stroke();
      [[30,32,11],[50,66,8],[18,64,5]].forEach(function(f0){ for(i=0;i<5;i++) el(i%2?a.red:'#ff5c70',f0[0]+cos(i*PI*0.4-PI/2)*f0[2]*0.62,f0[1]+sin(i*PI*0.4-PI/2)*f0[2]*0.62,f0[2]*0.56,f0[2]*0.56); el(a.y,f0[0],f0[1],f0[2]*0.34,f0[2]*0.34); el('#ffabb3',f0[0]-f0[2]*0.4,f0[1]-f0[2]*0.7,f0[2]*0.22,f0[2]*0.14); });
    } else { q.addColorStop(0,k?'#a81c36':'#2a1c3c'); q.addColorStop(1,k?a.dark:a.ink); rr(q,12,12,48,80,4);
      h.beginPath(); h.moveTo(36,18); h.lineTo(56,52); h.lineTo(36,86); h.lineTo(16,52); h.closePath(); h.fillStyle=k?a.ink:a.dark; h.fill(); h.strokeStyle=a.y; h.lineWidth=3; h.lineJoin='round'; h.stroke();
      h.beginPath(); h.moveTo(36,32); h.lineTo(47,52); h.lineTo(36,72); h.lineTo(25,52); h.closePath(); h.fillStyle=k?a.red:a.y; h.fill();
      if (k) { el(a.w,36,52,11,6); el(a.ink,36,52,4,6); el('#ffffff',39,50,1.6,1.4); } else el(a.red,36,52,4,4);
      el(a.y,18,18,2.4,2.4); el(a.y,54,86,2.4,2.4);
    }
    q=h.createLinearGradient(0,0,40,60); q.addColorStop(0,'rgba(255,255,255,0.5)'); q.addColorStop(1,'rgba(255,255,255,0)'); h.fillStyle=q; h.beginPath(); h.moveTo(12,12); h.lineTo(40,12); h.lineTo(12,56); h.closePath(); h.fill();
  }
  g.save(); g.translate(x,y); g.rotate(rot); g.scale(z*max(.09,Math.abs(turn)),z); g.imageSmoothingEnabled=true;
  g.drawImage(b,-9,-13,18,26); g.restore();
}
function agFX(key,draw) {
  kind('ag_'+key,{ L:1, ink:true, draw:function(g,p,f,time,V) {
    if(p.seq.cancel) return;
    var q=U.follow(V,p);
    g.save(); g.translate(Math.round(q[0]),Math.round(q[1])); g.scale(p.seq.s,1);
    draw(g,p,f,V,p.seq,p.t);
    g.restore();
  } });
}
agFX('table',function(g,p,f,V,s,t) {
  var a=AG,i,u=sg(t,0,s.B[0]),v=V.calmN?0:1-u*u;
  g.globalAlpha=min(1,t*14,(1-f)*4);
  g.fillStyle=a.ink; g.fillRect(-4,3,8,14);
  dk(g,a.ink,'#632338',0,4,21,7,3); dk(g,a.y,'#a02e31',0,1,20,7,2);
  disc(g,'#103438',0,1,17,6);
  for(i=-1;i<=1;i++) agCard(g,s.big?0:i+2,i*(6+6*v),-2-v*(20-5*Math.abs(i)),i*(.5-v),.68,v*.62+.37);
});
// 잿빛으로 멎은 잎 사이로 세 장만 돈다. 먼저 닿을 패부터 바람을 가르며 빠져나간다.
var agDir=[0,-.56,PI+.56,.12];
agFX('freeze',function(g,p,f,V,s,t) {
  var a=AG,i,b,u,v,r,z,x,y,go=s.B[1]-s.B[0],h=min(1,t*10)*(1-sg(t,go-.05,go+.1));
  if(h>0) {
    r=V.calmN?160:160*X.ease(sg(t,0,.2));
    g.save(); g.globalAlpha=h; g.globalCompositeOperation='saturation'; disc(g,'#808080',0,0,r); g.restore();
    g.globalAlpha=h*.32; disc(g,'#171928',0,0,r);
    for(i=0;i<(V.lite?5:14);i++) {
      b=i*2.4; x=cos(b)*(45+hs(i,8)*34); y=sin(b)*(26+hs(i,5)*22);
      g.globalAlpha=h*.75;
      if(i%3) {
        g.save(); g.translate(x,y); g.rotate(b-.6);
        poly(g,'#8e95a3',[[-5,0],[0,-3],[5,0],[1,3]]); g.fillStyle='#e6edf6'; g.fillRect(-4,0,8,1); g.restore();
      } else star4(g,a.w,x,y,3);
    }
  }
  u=sg(t,0,go-.13); v=V.calmN?1:X.ease(sg(u,.65,1));
  if(!V.lite && !V.calmN && v<1) for(i=1;i<=3;i++) {
    b=PI+(i-2)*2.09+u*6.28;
    g.globalAlpha=min(1,t*9)*(1-v); g.strokeStyle=i===2?a.cold:a.y; g.lineWidth=1.2;
    g.beginPath(); g.ellipse(0,-5,33,22,0,b-1.55,b); g.stroke();
  }
  for(i=1;i<=3;i++) {
    if(s.beat>=i) continue;
    b=PI+(i-2)*2.09+u*6.28;
    r=V.calmN?1:1-Math.pow(sg(t,s.B[i]-s.B[0]-.13,s.B[i]-s.B[0]),2);
    x=cos(b)*33*(1-v)-cos(agDir[i])*36*v*r;
    y=sin(b)*22*(1-v)-sin(agDir[i])*36*v*r-5;
    z=V.calmN?1:cos(6.28*sg(u,(i-1)*.28,(i-1)*.28+.42));
    g.globalAlpha=min(1,t*9);
    agCard(g,z<0?0:i,x,y,(1-v)*sin(b)*.65+v*(i-2)*-.23,1+.14*sin(b)*(1-v),z);
  }
});
agFX('cold',function(g,p,f,V,s,t) {
  var a=AG, i=p.idx, large=i===3&&!s.big, u=out(t/.23), l=46+(large?9:0), x=l*u, w=(large?6:4)*(1-f), j;
  g.translate(0,-5); g.rotate(agDir[i]); g.globalAlpha=1-sg(f,.34,1);
  for(j=0;j<3;j++) {
    g.fillStyle=j===2?W:j?(s.big?a.y:a.cold):(s.big?a.dark:a.ice);
    g.beginPath(); g.moveTo(-l,4); g.quadraticCurveTo(-7,-8-w,x,0); g.quadraticCurveTo(0,2+w,-l,4); g.fill();
    w*=.45;
  }
  if(!V.lite) {
    poly(g,a.w,[[-l+5,9],[1,4],[l*.45,6],[-12,6]]);
    poly(g,s.big?a.red:a.cold,[[-22,-6],[-5,-10],[x+4,-5],[-3,-8]]);
  }
  if(!V.calmN) agCard(g,i,x,0,t*13,1-f*.47,.7+.3*cos(t*24));
  star4(g,a.w,0,0,(large?15:9)*(1-sg(f,.15,.64)));
});
// 숨은 패가 드러나면 두 쌍의 눈이 뜨고, 마지막 박자에 패의 그림자가 손처럼 쥐어 누른다.
agFX('eyes',function(g,p,f,V,s,t) {
  if(s.beat===4) return;
  var a=AG,i,h=V.calmN?1:out(t/.28),z=V.calmN?1:-cos(PI*sg(t,.1,.39)),fall=sg(t,p.go-.23,p.go);
  g.globalAlpha=min(1,t*8);
  g.translate(-18*h*(V.calmN?1:1-fall*fall),0);
  for(i=-2;i<=2;i++) if(i) {
    var v=out((t-.2-.09*Math.abs(i))/.22), x=i*14, y=-34+3*i*i;
    dk(g,a.ink,a.y,x,y,6,.6+3*v,2); disc(g,a.red,x,y,3,3*v); disc(g,a.ink,x,y,1,3*v);
  }
  if(!V.calmN) g.translate(0,10*fall*fall-7*sin(PI*fall));
  agCard(g,z<0?0:4,17*(1-h),-6-26*h,.4*(1-h),1.18,z);
  if(z>.9&&!V.lite&&!V.calmN) star4(g,W,-9,-45,4*sin(PI*sg(t,.39,.93)));
});
// 8.9.37 다시 그림: 손가락 다섯이 읽히는 큰 그림자 손이 위에서 내려와 판을 덮어 누른다. 세 겹 (짙은 속, 보랏빛 테, 손가락 마디와 손톱), 닿으면 손가락이 오므라들며 죈다
agFX('hand',function(g,p,f,V,s,t) {
  var G=K.G; if(!G) return;
  var u=V.calmN?1:G.u01(t/.2),k=u*u*u,v=1-sg(f,.5,1),pr=V.calmN?1:G.u01((t-.2)/.28),Z=1.08*(1+.55*(1-k)),al=v*min(1,t*12),i,q,gr,
    F=[[-21,-15,-1.12,26,12.4],[-16,3,-.36,37,11],[-5.5,6,-.11,44,11.4],[5.5,6,.12,40,11],[15.5,3,.38,31,10]],SH=[];
  function fin(m) { var ln=m[3]*(1-.16*pr),dx=sin(m[2]+(m[2]<-1?.3:-m[2]*.5)*pr),dy=cos(m[2]+(m[2]<-1?.3:-m[2]*.5)*pr),px=dy,py=-dx,w=m[4]/2,w1=w*.56,tx=m[0]+dx*ln,ty=m[1]+dy*ln;
    return { tx:tx,ty:ty,dx:dx,dy:dy,px:px,py:py,ln:ln,w:w,path:function() { g.beginPath(); g.moveTo(m[0]+px*w-dx*6,m[1]+py*w-dy*6); g.lineTo(tx+px*w1-dx*5,ty+py*w1-dy*5); g.quadraticCurveTo(tx+dx*4,ty+dy*4,tx-px*w1-dx*5,ty-py*w1-dy*5); g.lineTo(m[0]-px*w-dx*6,m[1]-py*w-dy*6); g.closePath(); } }; }
  for(i=0;i<5;i++) SH.push(fin(F[i]));
  function palm() { g.beginPath(); g.moveTo(-20,-31); g.bezierCurveTo(-27,-12,-25,5,-17,9); g.lineTo(18,9); g.bezierCurveTo(26,4,25,-14,19,-31); g.closePath(); }
  function arm() { g.beginPath(); g.moveTo(-17,-26); g.lineTo(-21,-104); g.lineTo(21,-104); g.lineTo(16,-26); g.closePath(); }
  g.globalAlpha=1; G.soft(g,0,9,78*(.45+.55*k),'#07030c',.8*al*k,.55);      // 바닥에 먼저 드리우는 그늘
  if(t>.2&&pr<1) { G.ring(g,0,9,22+G.out(pr)*74,'#ffd870',(1-pr)*.9*v,{w:3.4,sq:.55}); G.ring(g,0,9,14+G.out(pr)*44,'#fff8d8',(1-pr)*.7*v,{w:1.6,sq:.55}); }
  g.save(); g.translate(0,-54*(1-k)-9+2.5*sin(PI*pr)); g.scale(Z,Z*.88); g.lineJoin='round'; g.lineCap='round';
  gr=g.createLinearGradient(0,-104,0,-30); gr.addColorStop(0,'rgba(64,24,16,0)'); gr.addColorStop(1,'rgba(64,24,16,0.9)');
  g.globalAlpha=al; arm(); g.strokeStyle=gr; g.lineWidth=4.6; g.stroke();      // 하얀 장갑과 붉은 소매의 테 (두 겹): 먼저 굵게 두르고, 속을 위에 덮는다
  g.strokeStyle='#40180c'; g.lineWidth=5.4; g.globalAlpha=al*.8; palm(); g.stroke(); for(i=0;i<5;i++) { SH[i].path(); g.stroke(); }
  g.strokeStyle='#ffd870'; g.lineWidth=1.6; g.globalAlpha=al; palm(); g.stroke(); for(i=0;i<5;i++) { SH[i].path(); g.stroke(); }
  gr=g.createLinearGradient(0,-104,0,-30); gr.addColorStop(0,'rgba(216,40,64,0)'); gr.addColorStop(1,'rgba(216,40,64,1)'); g.globalAlpha=al; arm(); g.fillStyle=gr; g.fill();
  gr=g.createRadialGradient(-3,-14,3,0,-8,58); gr.addColorStop(0,'#ffffff'); gr.addColorStop(.45,'#fff0d0'); gr.addColorStop(1,'#f0c890'); g.fillStyle=gr; g.globalAlpha=al*.95;
  palm(); g.fill(); for(i=0;i<5;i++) { SH[i].path(); g.fill(); }
  g.globalAlpha=al*.85; g.strokeStyle='#b07840'; g.lineWidth=1.1;      // 손가락 마디, 손등의 힘줄, 손톱
  for(i=0;i<5;i++) { q=SH[i]; [.4,.7].forEach(function(r) { if(i===0&&r>.5) return; var cx=F[i][0]+q.dx*q.ln*r,cy=F[i][1]+q.dy*q.ln*r,w=q.w*(1-r*.5); g.beginPath(); g.moveTo(cx+q.px*w*.8,cy+q.py*w*.8); g.quadraticCurveTo(cx+q.dx*2.4,cy+q.dy*2.4,cx-q.px*w*.8,cy-q.py*w*.8); g.stroke(); });
    if(i) { g.beginPath(); g.moveTo(F[i][0]*.5,-24); g.lineTo(F[i][0],F[i][1]-5); g.stroke(); g.beginPath(); g.arc(F[i][0],F[i][1]-3,3.2,PI*1.1,PI*1.9); g.stroke(); }
    g.fillStyle='#fff8e8'; g.beginPath(); g.moveTo(q.tx+q.px*q.w*.34-q.dx*4,q.ty+q.py*q.w*.34-q.dy*4); g.quadraticCurveTo(q.tx+q.dx*3.4,q.ty+q.dy*3.4,q.tx-q.px*q.w*.34-q.dx*4,q.ty-q.py*q.w*.34-q.dy*4); g.closePath(); g.fill(); }
  g.restore(); g.globalAlpha=1;
  if(t>.2) G.embers(g,0,8,110,54,V.calmN?0:t,7,'#ffd870',G.n(V,12),v*.9);
});
// 8.9.34 이 영웅의 바닥: 겨눈 적의 발밑에서 서리가 가지를 치며 번진다. 끝난 뒤에는 언 자리와 서리꽃이 남고 엎어진 패 몇 장이 흩어져 있다
kind('ag_chill', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track, fw = p.tid != null ? V.vu[p.tid] : null; if (!G || tr.cut) return; if (fw && tr.end == null) { p.hx = fw.x * 16 + 8; p.hy = fw.y * 16 + 8; } if (p.hx != null) { x = p.hx; y = p.hy; }
  var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), ue = tr.end != null ? V.gclk - tr.end : -1, gw = G.u01(el / 1.1), R = (p.big ? 40 : 34) * (0.35 + 0.65 * gw) * (ue >= 0 ? 1.25 : 1), i, j, b, d, t = G.t(V, time), col = p.big ? AG.y : AG.cold;
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 5, R * 2.4, p.big ? '#140c1c' : '#0c1c28', 0.8, 0.6); G.pool(g, x, y, R * 1.2, col, 0.3 + 0.2 * sin(t * 3));
  g.save(); g.translate(x, y + 5); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (i = 0; i < 6; i++) { b = i * PI / 3 + 0.2; [[col, 3.4, 0.25], ['#ffffff', 1, 0.85]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = fo * m[2]; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(b) * R, sin(b) * R);
      for (j = 1; j <= 3; j++) { d = R * j / 4; [-1, 1].forEach(function (sd) { g.moveTo(cos(b) * d, sin(b) * d); g.lineTo(cos(b) * d + cos(b + sd * 0.9) * R * 0.2 * (1 - j / 5), sin(b) * d + sin(b + sd * 0.9) * R * 0.2 * (1 - j / 5)); }); } g.stroke(); }); }
  g.restore(); g.globalAlpha = fo;
  if (ue >= 0) { var k = G.out(ue / 0.5); for (i = 0; i < (V.lite ? 3 : 5); i++) { b = hs(i, 2) * PI * 2; d = (22 + 30 * hs(i, 4)) * k; e5Card(g, x + cos(b) * d, y + 7 + sin(b) * d * 0.6, hs(i, 6) * 6.3, 0.9, p.big ? ['#3c0c1c', AG.red, '#ff8088', AG.y] : ['#0c3c58', '#2c8cb8', '#a8ecff', '#ffffff']); } G.embers(g, x, y + 8, R * 2, 30, t, 4, col, G.n(V, 8), 0.8 * (1 - G.u01(ue / 2.2))); }
  g.restore(); g.globalAlpha = 1;
} });
// 큰 그림패 (우리가 지은 그림: 달 · 새 · 꽃 · 배 · 해, 5 는 붉은 뒷면. 한 번 구워 둔다)
function agHwatu(k) { return b0.bake('agCard' + k, 100, 150, function (q) { var i; function rr(x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); } function ci(c, x, y, r) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, PI * 2); q.fill(); } rr(5, 5, 90, 140, 9); q.fillStyle = AG.ink; q.fill(); rr(10, 10, 80, 130, 6); q.fillStyle = k === 5 ? AG.dark : AG.red; q.fill(); if (k === 5) { q.save(); q.clip(); q.strokeStyle = AG.y; q.lineWidth = 2; for (i = -8; i < 16; i++) { q.beginPath(); q.moveTo(i * 15, 0); q.lineTo(i * 15 + 150, 150); q.moveTo(i * 15, 150); q.lineTo(i * 15 + 150, 0); q.stroke(); } q.restore(); return; } rr(17, 17, 66, 116, 3); q.fillStyle = ['#1c2c64', '#fff4ce', '#f8e0b0', '#2c8cac', '#ffb040'][k]; q.fill(); q.save(); q.clip(); if (k === 0) { ci('#fff4b0', 50, 58, 24); ci('#ffe070', 57, 62, 7); q.fillStyle = '#0c1430'; q.beginPath(); q.moveTo(0, 140); q.lineTo(0, 110); q.quadraticCurveTo(36, 80, 60, 108); q.quadraticCurveTo(80, 92, 100, 112); q.lineTo(100, 140); q.fill(); } else if (k === 1) { q.fillStyle = '#1c8c74'; q.beginPath(); q.moveTo(24, 74); q.quadraticCurveTo(46, 44, 78, 52); q.quadraticCurveTo(66, 84, 40, 88); q.fill(); q.fillStyle = AG.red; q.beginPath(); q.moveTo(42, 64); q.lineTo(60, 100); q.lineTo(68, 62); q.fill(); ci('#fff', 69, 57, 4); ci(AG.ink, 70, 57, 2); q.fillStyle = '#ffb030'; q.beginPath(); q.moveTo(76, 52); q.lineTo(86, 56); q.lineTo(76, 60); q.fill(); } else if (k === 2) { [[40, 54], [62, 82], [38, 106]].forEach(function (o, j) { for (i = 0; i < 5; i++) ci(j === 1 ? '#ff7c9c' : AG.red, o[0] + cos(i * 1.257) * 9, o[1] + sin(i * 1.257) * 9, 8); ci(AG.y, o[0], o[1], 5); }); } else if (k === 3) { q.fillStyle = '#fff'; q.beginPath(); q.moveTo(50, 34); q.lineTo(50, 88); q.lineTo(76, 88); q.fill(); q.fillStyle = '#5c2c14'; q.beginPath(); q.moveTo(24, 94); q.lineTo(78, 94); q.lineTo(68, 110); q.lineTo(34, 110); q.fill(); q.strokeStyle = '#c8f4ff'; q.lineWidth = 4; for (i = 0; i < 2; i++) { q.beginPath(); q.moveTo(16, 116 + i * 9); q.quadraticCurveTo(33, 108 + i * 9, 50, 116 + i * 9); q.quadraticCurveTo(67, 124 + i * 9, 84, 116 + i * 9); q.stroke(); } } else { ci(AG.red, 50, 74, 22); q.strokeStyle = AG.red; q.lineWidth = 6; for (i = 0; i < 12; i++) { q.beginPath(); q.moveTo(50 + cos(i * 0.5236) * 29, 74 + sin(i * 0.5236) * 29); q.lineTo(50 + cos(i * 0.5236) * 42, 74 + sin(i * 0.5236) * 42); q.stroke(); } } q.restore(); }); }
// 남는 자리: 커다란 담요 판이 깔리고, 둘레에 선 패가 차례로 쓰러지며 그림을 드러낸다
kind('a2ag_mat', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || !agHwatu(0)) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.4) / 1.4), k = G.back(el / 0.35), R = 86 * k, i, j, N = 18, L = [], t = V.calmN ? 0 : G.t(V, time); y += 8; g.save(); g.globalAlpha = a * 0.6 * u01(el / 0.25); g.fillStyle = '#140818'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, 165, '#08040c', 1, 0.6); function sq(m) { var Q = []; for (i = 0; i <= 40; i++) { var b = i / 40 * PI * 2, c = cos(b), s2 = sin(b), e = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(s2), 5), -0.2); Q.push([x + c * e * R * m, y + s2 * e * R * m * 0.56]); } return Q; } pk(g, AG.ink, '#1c5c44', sq(1), 5); poly(g, '#2c8058', sq(0.95)); g.lineWidth = 3; g.strokeStyle = AG.red; pts(g, sq(0.87)); g.stroke(); g.lineWidth = 0.9; g.strokeStyle = AG.y; pts(g, sq(0.83)); g.stroke(); G.glow(g, x, y, 80, AG.y, 0.35, 0.56); for (i = 0; i < 40; i++) { g.fillStyle = i % 2 ? '#1c5c44' : '#4ca878'; g.fillRect(x + (hs(i, 3) - 0.5) * R * 1.5, y + (hs(i, 5) - 0.5) * R * 0.84, 3, 0.8); }
  g.imageSmoothingEnabled = true; for (i = 0; i < N; i++) { var b = i / N * PI * 2 - PI / 2; L.push([x + cos(b) * 76, y + sin(b) * 43, i, b]); } L.sort(function (A, B) { return A[1] - B[1]; }); L.forEach(function (o) { var i = o[2], T = 0.5 + i * 0.065, up = G.back(u01((el - 0.12 - i * 0.012) / 0.25)), u = X.ease(u01((el - T) / 0.2)); if (el < 0.12 + i * 0.02) return; G.shadow(g, o[0], o[1] + 1, 10, 0.35); var dp = u01((el - 0.12 - i * 0.02) / 0.16); g.save(); g.translate(o[0], o[1] - (1 - dp * dp) * 110); if (u < 0.5) { g.scale(1, 1 - u * 1.3); g.drawImage(agHwatu(5), -9, -27, 18, 27); } else { g.transform(1, 0, cos(o[3]) * 0.35, 1, 0, 0); g.scale(1, 0.4 + 0.3 * u); g.rotate((hs(i, 6) - 0.5) * 0.4); g.drawImage(agHwatu(i % 5), -10, -14, 20, 30); } g.restore(); var z = (el - T - 0.15) / 0.4; if (z > 0 && z < 1) { G.ring(g, o[0], o[1], 5 + 15 * z, AG.y, 1 - z, { w: 2, sq: 0.58 }); G.flare(g, o[0], o[1] - 4, 15 * (1 - z), AG.w, 1 - z, 0.3); } }); g.restore();
} });
// 끝내기: 판돈이 하늘에서 쏟아진다. 금빛 엽전이 뱅글뱅글 떨어져 통통 튀고 땅에 수북이 남는다
kind('a2ag_coin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), n = V.lite ? 18 : p.big ? 90 : 66, i, a = 1 - u01((el - p.dur + 0.7) / 0.7), L = []; for (i = 0; i < n; i++) { var b = i * 2.4, r = 30 + 62 * Math.sqrt(hs(i, 2)); L.push([x + cos(b) * r, y + 10 + sin(b) * r * 0.57, i]); } L.sort(function (A, B) { return A[1] - B[1]; }); g.save(); L.forEach(function (o) { var i = o[2], T = 1.4 * hs(i, 4), D = 0.4, u = (el - T) / D, af = el - T - D, h, z = 3.6 + 1.6 * hs(i, 5), sq, spin = V.calmN ? 0.6 : Math.abs(cos(el * 15 + i)); if (u <= 0) return; if (u < 1) { h = (o[1] - S.top + 16) * (1 - u * u); sq = 0.2 + 0.8 * spin; } else { var q = af / 0.26; h = q < 1 ? 15 * sin(PI * q) : q < 1.7 ? 5 * sin(PI * (q - 1) / 0.7) : 0; sq = q < 1.7 ? 0.25 + 0.75 * spin : 0.55; } g.globalAlpha = a; disc(g, AG.ink, o[0], o[1] - h + 1.2, z + 1.3, (z + 1.3) * sq + 0.5); disc(g, '#c87c1c', o[0], o[1] - h + 1, z, z * sq); disc(g, AG.y, o[0], o[1] - h, z, z * sq); disc(g, AG.w, o[0] - z * 0.25, o[1] - h - z * sq * 0.3, z * 0.5, z * sq * 0.3); if (sq > 0.4) { g.fillStyle = '#5c2c10'; g.fillRect(o[0] - 1.1, o[1] - h - 1.1 * sq, 2.2, 2.2 * sq); } if (u < 1 && i % 2) { g.globalAlpha = a * 0.45; bf(g, AG.y, [[o[0], o[1] - h - 4], [o[0], o[1] - h - 24]], function (v) { return 1.6 * (1 - v); }); } if (af > 0 && af < 0.12) G.flare(g, o[0], o[1], 9, AG.w, 1, i); else if (af > 0.5 && Math.sin(el * 5 + i * 3) > 0.96) G.flare(g, o[0] - 1, o[1] - 2, 7, W, 0.9, 0); }); g.restore(); g.globalAlpha = 1;
} });
two('agwi',function(id,big,B) { reg(id,big,{
  motion:big?'소매 속 패를 꺼내 손목 누르기':'판을 굳히고 한 바퀴 돌아보기',
  cast:function(c) {
    con(c);
    var s=c.ag={big:big,B:B,s:c.s0,beat:-1}, x=c.ux+c.s0;
    c.castPose(AG.y).fx('ag_table',{seq:s,x:x,y:c.uy,lx:x,ly:c.uy,dur:B[1]+.2});
    c.at(B[0]-.14,function() { if(!s.cancel && !c.V.skOver) c.sfx('guard'); });
    // 8.9.32 잔손질: 겨눈 적의 발밑에 찬 고리가 먼저 켜진다. 마지막 찬 바람에 얼음빛 고리가 터지고 (각성은 금빛 기둥) 언 바닥의 금이 천천히 식는다
    var q0 = marks(c)[0] || [c.cx, c.cy]; K.G.buzz(c, 16); c.agT = { }; c.agP = e5fx(c, 'ag_chill', { x: q0[0], y: q0[1], big: big, track: c.agT, dur: B[B.length - 1] + 2.6 });
  },
  cancel:function(c) { if(c.ag) c.ag.cancel=true; if (c.agT) c.agT.cut = true; e5cut(c); },
  beat:function(c,i,L) {
    var s=c.ag,q=marks(c)[0] || [c.cx,c.cy,null],go=B[1]-B[0];
    if(!s || s.cancel) return;
    s.beat=i;
    K.G.buzz(c, L ? [80, 40, 150] : 24); if (c.agP && q[2] != null) c.agP.tid = q[2];      // 서리는 실제로 멈춘 적의 발밑을 따라간다
    if (L) { e5fx(c, 'a2ag_mat', { x: q[0], y: q[1], dur: 4.6 }); e5fx(c, 'a2ag_coin', { x: q[0], y: q[1], big: big, dur: 4.2 }); [0.5, 0.8, 1.1, 1.4].forEach(function (t) { c.at(t, function (c2) { if (c.e5Cut) return; c2.sfx('coinLand'); K.G.buzz(c2, 14); }); });
      e5fx(c, 'ag_shard', { x: q[0], y: q[1], big: big, dur: 1.1 });
      if (c.agT) c.agT.end = c.V.gclk;
      e5end(c, big ? AG.y : AG.cold, big ? 0.26 : 0.2); }
    function fx(k,dur) { c.fx('ag_'+k,{seq:s,x:q[0],y:q[1],lx:q[0],ly:q[1],tid:q[2],idx:i,go:big?B[4]-B[1]+.42:0,dur:dur}); }
    if(!i) {
      c.sfx('slam').shake(.18).stop(.07);
      fx('freeze',B[3]-B[0]+.12);
      [.3,.55,.8].forEach(function(t) { c.at(t,function() { if(!s.cancel && !c.V.skOver) c.sfx('step'); }); });
      if(big) c.at(go-.42,function() { if(!s.cancel && !c.V.skOver) { c.sfx('open'); fx('eyes',B[4]-B[1]+.56); } });
    } else if(big && L) {
      c.boom('dark').shake(.44).stop(.09).light(q[0],q[1],40,AG.y,.5,.4).fx('crack',{x:q[0],y:q[1]+.4,r:34,n:9,c:AG.y,dur:2.2});
      fx('hand',.95); bits(c,q[0],q[1],[AG.y,AG.red,AG.cold],10);
    } else {
      c.sfx('swoosh').shake(L ? .28:.14).stop(L ? .06:.02);
      fx('cold',.4);
      if(L) c.boom('slash');
      if(big && i===3) c.at(B[4]-B[3]-.24,function() { if(!s.cancel && !c.V.skOver) c.sfx('fallWhistle'); });
      bits(c,q[0],q[1],[AG.cold,AG.y],4);
    }
  }
}); });

// ───────── 카이사르 ─────────
var CS = { ink:'#260f24', d:'#7c1631', r:'#d52633', hot:'#ff6541', br:'#b65b22', y:'#ffbf46', lit:'#fff2ac', w:'#70e9ff' };
function csBox(g,c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); }
function csFX(name,L,fn) {
  kind('cs_'+name,{ L:L, ink:true, draw:function(g,p,f,time,V,x,y) {
    if (p.seq.cancel) return;
    g.save();
    g.translate(Math.round(x),Math.round(y)-5);
    g.rotate(p.seq.a);
    if (cos(p.seq.a)<0) g.scale(1,-1);
    g.globalAlpha=min(1,(p.dur-p.t)*6);
    fn(g,p.t,p.seq,V);
    g.restore();
  } });
}
// 팔각으로 깎은 청동 테와 날개처럼 포갠 금속판
function scut(g,lit) {      // 8.9.35 다시 그림: 붉은 네모 방패. 위는 밝고 아래는 어두운 세 겹의 면, 금테와 네 귀의 금못, 볼록한 쇠 돌기. lit 이면 제 빛깔로 번쩍인다 (무늬와 글자는 없다)
  var gr; g.lineJoin = 'round';
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  rr(-10, -14, 20, 28, 3); g.lineWidth = 2.4; g.strokeStyle = CS.ink; g.stroke(); gr = g.createLinearGradient(0, -14, 0, 14); gr.addColorStop(0, CS.lit); gr.addColorStop(0.4, CS.y); gr.addColorStop(1, '#8c5410'); g.fillStyle = gr; g.fill();
  rr(-7.6, -11.6, 15.2, 23.2, 2); gr = g.createLinearGradient(0, -12, 0, 12); gr.addColorStop(0, lit ? '#ffb07c' : CS.hot); gr.addColorStop(0.45, lit ? CS.hot : CS.r); gr.addColorStop(1, CS.d); g.fillStyle = gr; g.fill(); g.lineWidth = 0.8; g.strokeStyle = '#5c0c20'; g.stroke();
  gr = g.createLinearGradient(-8, 0, 8, 0); gr.addColorStop(0, 'rgba(255,255,255,0.32)'); gr.addColorStop(0.35, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.3)'); g.fillStyle = gr; g.fillRect(-7.6, -11.6, 15.2, 23.2);      // 둥글게 휜 면
  g.fillStyle = CS.ink; g.fillRect(-7.6, -1.4, 15.2, 2.8); gr = g.createLinearGradient(0, -1, 0, 1); gr.addColorStop(0, CS.lit); gr.addColorStop(1, CS.br); g.fillStyle = gr; g.fillRect(-7.6, -0.9, 15.2, 1.8);
  [[-5.6, -9.4], [5.6, -9.4], [-5.6, 9.4], [5.6, 9.4]].forEach(function (q) { disc(g, CS.ink, q[0], q[1], 1.5); disc(g, CS.y, q[0], q[1], 1); disc(g, '#ffffff', q[0] - 0.3, q[1] - 0.3, 0.35); });
  disc(g, CS.ink, 0, 0, 4.6); gr = g.createRadialGradient(-1.2, -1.4, 0.3, 0, 0, 3.8); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#c8d0dc'); gr.addColorStop(1, '#4c5468'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 3.6, 0, PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(-6.6, -10.8, 13.2, 1.1);
  if (lit && K.G) { K.G.glow(g, 0, 0, 15, CS.y, 0.55); K.G.flare(g, -4, -8, 7, '#ffffff', 0.9, 0.5); }
}
// 창 한 자루: 나무 자루(어두운 테 · 나무 · 밝은 줄), 쇠 목, 세 겹의 잎 모양 날. 원점이 자루 끝, 날이 +x
function csSpear(g, L) {
  g.fillStyle = CS.ink; g.fillRect(0, -1.7, L, 3.4); g.fillStyle = CS.br; g.fillRect(0, -1, L, 2); g.fillStyle = CS.lit; g.fillRect(2, -1, L - 4, 0.6);
  g.fillStyle = CS.ink; g.fillRect(L - 1, -2.3, 5, 4.6); g.fillStyle = '#8c98ac'; g.fillRect(L, -1.5, 3.4, 3);
  pts(g, [[L + 3, -4.4], [L + 15, 0], [L + 3, 4.4], [L + 5.4, 0]]); g.lineJoin = 'round'; g.lineWidth = 1.6; g.strokeStyle = CS.ink; g.stroke(); g.fillStyle = '#6c7a90'; g.fill();
  poly(g, '#c8d4e4', [[L + 4, -3.4], [L + 14, 0], [L + 6, 0]]); poly(g, '#ffffff', [[L + 5, -2.4], [L + 11, -0.4], [L + 6.4, -0.4]]);
}
csFX('river',0,function(g,t,q,V) {
  var b=csBox, i, span=V.calmN?13:4+Math.round(9*out(sg(t,0,.21))), flow=V.calmN?0:t*40;
  g.globalAlpha*=.81;
  for(i=-span;i<=span;i++) {
    var y=i*4+6,x=Math.round(11+sin(i*.53)*3),k=Math.round(5+4*hs(i+15,4));
    b(g,'#14395c',x-k-3,y,k*2+6,4); b(g,'#146496',x-k-1,y,k*2+2,4);
    b(g,'#27b3d0',x-4,y,9,4); b(g,CS.w,x-k-1,y,2,4);
    if (!V.lite) b(g,CS.w,x+k,y,1,3);
  }
  for (i=0;i<(V.lite?7:20);i++) {
    var h=((hs(i,2)+flow/100)%1-.5)*span*8;
    b(g,i%3?W:CS.w,7+hs(i,6)*8+sin(h*.13)*3,h+3,1,3+i%5);
  }
});
// 칼을 당길 때 천이 먼저 부풀고 찌른 뒤에는 칼자루를 뒤따라 접힌다.
// 8.9.37 다시 그림: 붉은 망토 (밝은 윗면에서 어두운 아랫면으로, 흐르는 주름, 금빛 단과 어깨 걸쇠)와 짧은 칼 (세 겹 날과 밝은 윗날, 금빛 코등이, 나무 자루와 둥근 끝). 찌를 때 금빛 두 줄이 날을 따라 남는다
csFX('cape',1,function(g,t,q,V) {
  var G=K.G; if(!G) return;
  var u=sg(t,.21,q.hit),go=u*u,back=sg(t,0,.21),tail=sg(t,q.hit,q.hit+.27),i,v,gr,k,P;
  var x=4-12*back+go*(q.D-28)+tail*8,Lc=(30+go*50)*(1-tail*.85),n=14,A=[],Bm=[],al=g.globalAlpha*min(1,t*14+.25,1-tail),sx=x+4,bx=sx+12,Lb=36,th=sin(PI*u);
  for(i=0;i<=n;i++) { v=i/n; var cy=(V.calmN?0:sin(v*6-t*15))*v*(7-3*go),w=4+v*(9+back*4-go*5); A.push([x-2-v*Lc,cy-w]); Bm.push([x-2-v*Lc,cy+w]); }
  g.globalAlpha=al; g.lineJoin='round'; g.lineCap='round';
  pts(g,A.concat(Bm.slice().reverse())); g.lineWidth=2.6; g.strokeStyle=CS.ink; g.stroke();
  gr=g.createLinearGradient(0,-13,0,13); gr.addColorStop(0,'#ff8a5c'); gr.addColorStop(.3,CS.r); gr.addColorStop(1,CS.d); g.fillStyle=gr; g.fill();
  for(k=0;k<3;k++) { P=[]; for(i=1;i<=n;i++) P.push([A[i][0],A[i][1]+(Bm[i][1]-A[i][1])*[.2,.5,.78][k]]); g.globalAlpha=al*[.4,.3,.4][k]; bf(g,k?'#4c0818':'#ffd0b8',P,k===1?1.6:1.1); }
  g.globalAlpha=al; bf(g,CS.ink,[A[n],Bm[n]],3); bf(g,CS.y,[A[n],Bm[n]],1.5); bf(g,CS.y,Bm,1);
  disc(g,CS.ink,x-2,0,3.6); disc(g,CS.y,x-2,0,2.6); disc(g,W,x-2.9,-.9,.9);
  if(!V.calmN&&u>0&&u<1) { G.streak(g,x-46*go-12,-8,bx+Lb,-3,3.4,CS.y,.75*th); G.streak(g,x-46*go-12,8,bx+Lb,3,3.4,CS.hot,.65*th); g.globalAlpha=al; }
  g.fillStyle=CS.ink; g.fillRect(sx-1,-2.8,9.6,5.6); gr=g.createLinearGradient(0,-2,0,2); gr.addColorStop(0,'#c08850'); gr.addColorStop(1,'#5c3414'); g.fillStyle=gr; g.fillRect(sx,-1.9,8,3.8);      // 자루
  g.fillStyle='rgba(30,12,4,0.7)'; for(i=0;i<3;i++) g.fillRect(sx+1.4+i*2.2,-1.9,.8,3.8);
  disc(g,CS.ink,sx-2.4,0,3.8); disc(g,'#a87820',sx-2.4,0,2.8); disc(g,CS.y,sx-2.8,-.5,2.1); disc(g,W,sx-3.4,-1.1,.7);
  g.fillStyle=CS.ink; g.beginPath(); g.ellipse(sx+10,0,3.4,9,0,0,PI*2); g.fill(); gr=g.createLinearGradient(0,-8,0,8); gr.addColorStop(0,CS.lit); gr.addColorStop(.5,CS.y); gr.addColorStop(1,'#8c5410'); g.fillStyle=gr; g.beginPath(); g.ellipse(sx+10,0,2.3,7.8,0,0,PI*2); g.fill();      // 코등이
  pts(g,[[bx,-4],[bx+Lb*.7,-5],[bx+Lb,0],[bx+Lb*.7,5],[bx,4]]); g.lineWidth=2.2; g.strokeStyle=CS.ink; g.stroke(); gr=g.createLinearGradient(0,-5,0,5); gr.addColorStop(0,'#eef4fc'); gr.addColorStop(.5,'#a8b8cc'); gr.addColorStop(1,'#5c6e88'); g.fillStyle=gr; g.fill();      // 날
  poly(g,'#ffffff',[[bx+1,-3],[bx+Lb*.7,-3.8],[bx+Lb-3,-.4],[bx+1,-.5]]); g.globalAlpha=al*.8; bf(g,'#4c5c78',[[bx+1,0],[bx+Lb-2,0]],.8); g.globalAlpha=al;
  if(!V.calmN) { if(th>0) G.glow(g,bx+Lb,0,12,CS.lit,.6*th); if(t<.33) G.flare(g,bx+Lb-3,-1,11*sin(PI*t/.33)+1,W,sin(PI*t/.33),.4); if(tail>0&&tail<.5) G.flare(g,bx+Lb,0,18*(1-tail*2)+2,CS.lit,1-tail*2,.2); g.globalAlpha=al; }
  if(!V.calmN&&!V.lite) for(i=0;i<12;i++) {
    var m=sg(t,.26,.71),s=i%2?1:-1;
    if(m>0&&m<1) { G.glow(g,11+(hs(i,4)-.5)*m*46,5+s*(6+hs(i,9)*36)*sin(PI*m),3,i%3?CS.w:W,.9*(1-m)); }
  }
});
csFX('dice',1,function(g,t,q,V) {
  for(var j=0;j<2;j++) {
    var u=sg(t,0,q.hit),a=j?1:-1,h=V.calmN?0:Math.abs(sin(PI*1.9*u))*(1-u)*12;
    g.save(); g.translate(Math.round(9+u*(39+j*13)),Math.round(a*(14+7*u+h)-1));
    if (!V.calmN) g.rotate(a*(u-1)*PI*2);
    var b=csBox;
    b(g,CS.ink,-9,-8,19,18); b(g,CS.ink,-7,-10,15,21);
    b(g,CS.br,-8,-7,17,16); b(g,CS.y,-7,-8,15,16);
    b(g,CS.lit,-8,-8,15,15); b(g,'#fffef2',-7,-9,13,14);
    b(g,CS.d,-5,-6,3,3); b(g,CS.d,2,1,3,3);
    if (j) { b(g,CS.d,2,-6,3,3); b(g,CS.d,-5,1,3,3); }
    else b(g,CS.r,-1,-2,3,3);
    g.restore();
  }
});
csFX('march',1,function(g,t,q,V) {
  var i,step=t/.26,lift=V.calmN?0:sin(PI*min(1,step%1*1.85));
  var m=min(3,Math.floor(step)+X.ease(min(1,step%1*1.85)));
  g.globalAlpha*=min(1,t*8);
  for(i=-1;i<=1;i++) {
    g.save(); g.translate(Math.round(-28+11*m+(i?0:6)),Math.round(i*23-4*lift));
    g.rotate(i*.13); scut(g,!V.calmN && lift>.75);
    if(!V.lite && !V.calmN && lift) csBox(g,CS.w,-13-lift*6,11,5,2);
    g.restore();
  }
  if(K.G && !V.calmN && step<3) { var fr=step%1,lp=fr>.54?(fr-.54)/.46:-1,wx=-28+11*m+14;      // 8.9.37 벽이 한 걸음 밀고 나올 때마다 앞에 금빛 줄이 서고 발밑에 먼지가 인다
    if(lp>=0) { K.G.streak(g,wx+lp*10,-34,wx+lp*10,34,3.4*(1-lp)+.6,CS.y,(1-lp)*.8); K.G.streak(g,wx+lp*16,-26,wx+lp*16,26,1.4,CS.lit,(1-lp)*.7); for(i=-1;i<=1;i++) K.G.dust(g,wx-12,i*23+12,lp,i+Math.floor(step)*3+5,(1-lp*lp)*.7,0); }
    else K.G.lines(g,wx-14,0,18,34,5,Math.floor(step)+2,CS.lit,.25*lift,1); }
});
// 등판이 모여 잠긴 다음 실제 두 번째 박자에만 네 쪽으로 갈라진다.
csFX('shell',1,function(g,t,q,V) {
  var b=csBox,i,j,lock=sg(t,.66,q.go),u=X.ease(sg(t,.08,q.go-.06)),r=q.open==null?0:sg(t,q.open,q.open+.19);
  var op=out(r),press=1-.13*lock*(1-op),x=Math.round(-7+49*u);
  g.globalAlpha*=min(1,t*7);
  g.translate(x,0);
  if (r) for(i=0;i<8;i++) {
    g.save(); g.rotate(i*PI/4); var d=Math.round((i%2?49:i%4?35:46)*op);
    csSpear(g, d); if (K.G && op < 0.9) K.G.glow(g, d + 9, 0, 9, CS.y, 0.7 * (1 - op));
    g.restore();
  }
  for (j=-1;j<=1;j++) for(i=-1;i<=1;i++) {
    if (!i && !j && op>.88) continue;
    g.save();
    var edge=1-X.ease(sg(t,0,.3)),k=!i&&!j?1-op:1;
    g.translate(i*(16*press+12*op+12*edge),j*(15*press+8*op+10*edge));
    g.rotate(-i*(.14+op*.6)+j*op*.21);
    g.scale(k*(1-.25*op),k*(j ? .7 : .85));
    scut(g,!V.calmN && ((!i&&!j && lock>.5) || r>0 && r<.6));
    g.restore();
  }
  if (K.G && !V.calmN && lock > 0 && lock < 1 && !r) {      // 등판이 맞물리는 순간, 빛 한 줄이 방패 벽을 훑고 지나간다
    var sw = -44 + lock * 88; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5 * sin(PI * lock); g.fillStyle = '#fff6c8'; pts(g, [[sw + 1, -30], [sw + 6, -30], [sw - 3, 30], [sw - 8, 30]]); g.fill(); g.restore();
    K.G.glow(g, sw, 0, 30, CS.y, 0.45 * sin(PI * lock)); }
  if (K.G && r > 0 && r < 0.5) { K.G.glow(g, 0, 0, 50, CS.y, 0.6 * (1 - r / 0.5)); K.G.ring(g, 0, 0, 10 + 60 * r, CS.lit, 1 - r / 0.5, { w: 3, sq: 1 }); }
});
// 8.9.34 이 영웅의 바닥과 군기: 달릴 길에 돌길이 한 장씩 깔리고, 떠난 자리에 붉은 군기가 꽂혀 나부낀다. 끝난 뒤에는 월계수 잎이 흩날리며 돌길이 옅어진다
kind('cs_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.2), C = cos(p.a), S = sin(p.a), n = Math.round(p.D / 13), i, k, u, d, gr, ue = tr.end != null ? V.gclk - tr.end : -1;
  g.save(); g.translate(x, y + 7); g.rotate(p.a);
  for (k = -1; k <= 1; k += 2) { d = 4; for (i = 0; d < p.D; i++) { var sw = 8 + 8 * hs(i, k + 3), sh = 6.4 + 2.4 * hs(i, k + 5), oy = k * 4.6 + (hs(i, k + 7) - 0.5) * 1.6; u = G.back(G.u01((el - d / 420) / 0.18));      // 8.9.35 크기와 틈이 저마다 다른 둥근 포장돌
      if (u > 0) { g.globalAlpha = fo * 0.62; g.fillStyle = '#241c12'; g.beginPath(); g.ellipse(d + sw / 2, oy + 0.8, sw / 2 * u, sh / 2 * u, 0, 0, PI * 2); g.fill();
        gr = g.createLinearGradient(0, oy - sh / 2, 0, oy + sh / 2); gr.addColorStop(0, '#e4d8bc'); gr.addColorStop(0.55, '#a89a80'); gr.addColorStop(1, '#6a5e4a'); g.fillStyle = gr; g.beginPath(); g.ellipse(d + sw / 2, oy, max(0, sw / 2 - 0.9) * u, max(0, sh / 2 - 0.9) * u, 0, 0, PI * 2); g.fill();
        g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.ellipse(d + sw / 2 - sw * 0.12, oy - sh * 0.2, sw * 0.22 * u, sh * 0.12 * u, 0, 0, PI * 2); g.fill(); }
      d += sw + 1.2; } }
  g.restore();
  if (ue >= 0) { g.globalAlpha = 1; G.drift(g, x + C * p.D * 0.5, y + 14 + S * p.D * 0.5, 120, 74, G.t(V, time), 4, ['#6cb048', '#a8d868', CS.y], G.n(V, 12), fo * G.u01(ue * 3), { s: 2.8, fall: 0.28, sway: 8 }); }
  g.restore(); g.globalAlpha = 1;
} });
kind('cs_flag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 군기: 금빛 깃대와 붉은 천. 주름이 흐르고 금술이 달렸다 (무늬와 글자는 없다). 화면 밖으로 나가지 않게 당긴다
  var G = K.G; if (!G) return; var el = f * p.dur, up = G.back(G.u01(el / 0.25)), a = min(1, f * 10) * G.u01((p.dur - el) / 0.6), t = G.t(V, time), vk = V.k || 2, bx = max(V.cam.x + 34, min(V.cam.x + V.W / vk - 34, x - p.s * 12)), by = y + 8, i, P1 = [], P2 = [], w, gr, n = 12, top = by - 56 * up;
  g.save(); g.globalAlpha = a; G.shadow(g, bx, by, 8, 0.3);
  gr = g.createLinearGradient(bx - 1.8, 0, bx + 1.8, 0); gr.addColorStop(0, '#fff2ac'); gr.addColorStop(0.5, CS.y); gr.addColorStop(1, '#8c5a14'); g.fillStyle = CS.ink; g.fillRect(bx - 2.4, top, 4.8, by - top); g.fillStyle = gr; g.fillRect(bx - 1.5, top + 1, 3, max(0, by - top - 2));
  for (i = 0; i <= n; i++) { w = sin(t * 5 - i * 0.62) * 2.6 * (i / n); P1.push([bx - p.s * (2 + i * 2.5), top + 4 + w + (i / n) * 1.5]); P2.push([bx - p.s * (2 + i * 2.5), top + 28 * up + w * 1.4 - (i / n) * 2]); }
  pts(g, P1.concat(P2.slice().reverse())); g.lineJoin = 'round'; g.lineWidth = 2.4; g.strokeStyle = CS.ink; g.stroke(); gr = g.createLinearGradient(0, top + 4, 0, top + 28); gr.addColorStop(0, CS.hot); gr.addColorStop(0.45, CS.r); gr.addColorStop(1, CS.d); g.fillStyle = gr; g.fill();
  for (i = 1; i < n; i++) { w = cos(t * 5 - i * 0.62); g.globalAlpha = a * 0.3 * Math.abs(w); bf(g, w > 0 ? '#ffffff' : '#3c0818', [[P1[i][0], P1[i][1] + 2], [(P1[i][0] + P2[i][0]) / 2 - p.s * 1.2, (P1[i][1] + P2[i][1]) / 2], [P2[i][0], P2[i][1] - 2]], 1.1); }      // 흐르는 주름
  g.globalAlpha = a; bf(g, CS.ink, P2, 1.6); bf(g, CS.y, P2, 0.9); bf(g, CS.ink, P1, 1.3); bf(g, CS.lit, P1, 0.6);
  for (i = 1; i <= n; i += 1) { bf(g, CS.ink, [[P2[i][0], P2[i][1]], [P2[i][0] + sin(t * 6 - i) * 0.8, P2[i][1] + 4.6]], 0.9); bf(g, CS.y, [[P2[i][0], P2[i][1]], [P2[i][0] + sin(t * 6 - i) * 0.8, P2[i][1] + 4]], 0.45); }      // 금술
  g.fillStyle = CS.ink; g.fillRect(bx - 7, top + 1.6, 14, 3.8); gr = g.createLinearGradient(0, top + 2, 0, top + 5); gr.addColorStop(0, CS.lit); gr.addColorStop(1, CS.br); g.fillStyle = gr; g.fillRect(bx - 6, top + 2.4, 12, 2.2);
  disc(g, CS.ink, bx, top - 2, 4); gr = g.createRadialGradient(bx - 1, top - 3, 0.3, bx, top - 2, 3.2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, CS.y); gr.addColorStop(1, '#8c5a14'); g.fillStyle = gr; g.beginPath(); g.arc(bx, top - 2, 3, 0, PI * 2); g.fill();
  g.globalAlpha = 1; G.glow(g, bx, top - 2, 10 + 3 * sin(t * 6), CS.y, 0.7 * a);
  g.restore(); g.globalAlpha = 1;
} });
// 하얀 대리석 기둥 (한 번 구워 둔다)
function csCol() { return b0.bake('csCol', 90, 300, function (q) { var gr = q.createLinearGradient(16, 0, 74, 0), i; gr.addColorStop(0, '#9c8c9c'); gr.addColorStop(0.3, '#fffaf0'); gr.addColorStop(0.65, '#e0d4c8'); gr.addColorStop(1, '#7c6c84'); function bx(x, y, w, h) { q.fillStyle = CS.ink; q.fillRect(x - 4, y - 4, w + 8, h + 8); q.fillStyle = gr; q.fillRect(x, y, w, h); } bx(20, 44, 50, 220); for (i = 0; i < 5; i++) { q.fillStyle = '#8c7c90a0'; q.fillRect(25 + i * 9.4, 48, 3, 214); q.fillStyle = '#ffffffc0'; q.fillRect(28.5 + i * 9.4, 48, 1.6, 214); } bx(12, 262, 66, 14); bx(6, 278, 78, 16); bx(8, 8, 74, 12); bx(16, 24, 58, 18); q.fillStyle = CS.y; q.fillRect(16, 31, 58, 4); [18, 72].forEach(function (x, k) { q.strokeStyle = CS.ink; q.lineWidth = 8; q.beginPath(); q.arc(x, 33, 8, 0, PI * 2); q.stroke(); q.strokeStyle = CS.y; q.lineWidth = 4; q.stroke(); }); }); }
// 남는 자리: 커다란 금빛 월계관이 땅에 놓인다. 잎이 양쪽에서 한 장씩 차례로 켜지며 둥글게 돌아간다. 뒤로는 기둥과 붉은 천이 선다
kind('a2cs_laurel', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = csCol(); if (!G || !im) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.4) / 1.4), i, d, t = V.calmN ? 0.3 : G.t(V, time), R = p.R, gr; g.save(); gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#4c1438f0'); gr.addColorStop(0.45, '#a83c2cb0'); gr.addColorStop(1, '#3c102c90'); g.globalAlpha = a * u01(el / 0.3) * 0.9; g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; if (!p.lo) G.glow(g, x, y - 50, 130, CS.y, 0.45); g.imageSmoothingEnabled = true; var X0 = [], by = y - 33, top = S.top + 12, hh = by - top; if (!p.lo) for (i = 0; i < 5; i++) { var u = G.back(u01((el - 0.05 - Math.abs(i - 2) * 0.07) / 0.4)), cx = S.x + S.w * (0.07 + i * 0.215); X0.push(cx); if (u <= 0) continue; G.shadow(g, cx, by + 2, 15, 0.4); g.save(); g.beginPath(); g.rect(cx - 30, S.y - 10, 60, by - S.y + 13); g.clip(); g.drawImage(im, cx - 13, by + 3 - hh * u, 26, hh); g.restore(); }
  if (!p.lo) for (i = 0; i < 4; i++) { var k = u01((el - 0.5 - i * 0.06) / 0.3), x0 = X0[i], x1 = X0[i + 1], A = [], B = [], j; if (!k) continue; for (j = 0; j <= 12; j++) { var v = j / 12, sg2 = sin(PI * v), xx = x0 + (x1 - x0) * v, sw = V.calmN ? 0 : sin(t * 2.6 + v * 5 + i) * 1.4; A.push([xx, top + 6 + sg2 * 9 * k]); B.push([xx, top + 11 + (13 + sg2 * 17 + 2.4 * cos(v * 25)) * k + sw]); } pk(g, CS.ink, CS.r, A.concat(B.slice().reverse()), 2.4); bf(g, CS.d, A.map(function (o, j) { return [o[0], (o[1] + B[j][1]) / 2]; }), 1.3); bf(g, CS.hot, A.map(function (o, j) { return [o[0], o[1] * 0.72 + B[j][1] * 0.28]; }), 1); bf(g, CS.y, B, 1.1); }
  y += 8; G.soft(g, x, y, R * 1.7, CS.ink, 0.9, 0.6); G.glow(g, x, y, R * 1.1, CS.y, 0.35, 0.58); for (d = -1; d <= 1; d += 2) { var St = []; for (i = 0; i <= 22; i++) { var b = PI / 2 + d * (0.1 + i / 22 * 2.72); St.push([x + cos(b) * R, y + sin(b) * R * 0.58]); } bf(g, CS.ink, St, 3); bf(g, CS.br, St, 1.7); for (i = 0; i < 17; i++) { var z = G.back(u01((el - 0.25 - i * 0.045) / 0.25)); if (z <= 0) continue; b = PI / 2 + d * (0.2 + i / 17 * 2.6); var on = Math.pow(max(0, cos(t * 3 - i * 0.55)), 6); [-1, 1].forEach(function (o) { var px = x + cos(b) * R, py = y + sin(b) * R * 0.58, tb = b + d * (PI / 2) + d * o * 0.62, L = 17 * z * (1 - i * 0.012), ex = cos(tb) * L, ey = sin(tb) * L * 0.66, nx = -ey * 0.3, ny = ex * 0.3, Q = [[px, py], [px + ex * 0.45 + nx, py + ey * 0.45 + ny], [px + ex, py + ey], [px + ex * 0.45 - nx, py + ey * 0.45 - ny]]; pk(g, CS.ink, i % 2 ? '#e89c28' : CS.y, Q, 2.2); poly(g, on > 0.3 ? W : CS.lit, [Q[0], Q[1], Q[2]]); if (on > 0.5 && o > 0) G.flare(g, px + ex, py + ey, 9 * on, CS.lit, on, 0); }); if (i % 3 === 1) { dk(g, CS.ink, CS.r, x + cos(b) * (R - 7), y + sin(b) * (R - 7) * 0.58, 2.6 * z, 2.4 * z, 1.4); disc(g, W, x + cos(b) * (R - 7) - 0.7, y + sin(b) * (R - 7) * 0.58 - 0.8, 0.8 * z); } } } if (!p.lo) b0.edge(g, S, a); g.restore();
} });
kind('a2cs_petal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 개선길에 뿌려지는 붉은 꽃잎과 금종이
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), t = V.calmN ? el * 0.5 : el, n = V.lite ? 18 : p.half ? 35 : 70, i, a = 1 - u01((el - p.dur + 0.8) / 0.8); g.save(); for (i = 0; i < n; i++) { var T = 1.7 * hs(i, 2), u = (t - T) / (1.5 + 0.9 * hs(i, 3)); if (u <= 0 || u >= 1.25) continue; var v = min(1, u), px = S.x + S.w * hs(i, 4) + sin(u * 7 + i) * 11, y1 = y - 20 + 86 * hs(i, 5), py = S.top - 12 + (y1 - S.top + 12) * v, w = cos(t * 6 + i * 2); g.globalAlpha = a * min(1, (1.25 - u) * 5); g.save(); g.translate(px, py); g.rotate(i + t * 2 * (u < 1 ? 1 : 0)); g.scale(1, 0.3 + 0.7 * Math.abs(w)); if (i % 3) pk(g, CS.ink, i % 2 ? CS.r : CS.hot, [[-4, 0], [-1.5, -2.8], [2.6, -2.2], [4, 0], [2.6, 2.2], [-1.5, 2.8]], 1.3); else pk(g, CS.ink, w > 0.3 ? CS.lit : CS.y, [[-3, -1.7], [3, -1.7], [3, 1.7], [-3, 1.7]], 1.2); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
function csHorn() { return b0.bake('csHorn', 190, 70, function (q) {      // 길고 곧은 금나팔과 붉은 술천 (입대는 왼쪽, 원점 20, 30)
  q.translate(20, 30); q.lineJoin = 'round'; q.strokeStyle = '#381c08'; q.lineWidth = 5; var gr = q.createLinearGradient(0, -14, 0, 14); gr.addColorStop(0, '#fff8c0'); gr.addColorStop(0.5, '#f0b030'); gr.addColorStop(1, '#8c5010'); q.fillStyle = '#d02030'; q.beginPath(); q.moveTo(36, 3); q.lineTo(92, 3); q.lineTo(88, 32); q.lineTo(76, 24); q.lineTo(64, 34); q.lineTo(52, 24); q.lineTo(39, 32); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffd860'; q.fillRect(38, 8, 52, 4); q.fillStyle = gr; q.beginPath(); q.moveTo(0, -5); q.lineTo(8, -3); q.lineTo(116, -4); q.quadraticCurveTo(140, -6, 156, -22); q.lineTo(156, 22); q.quadraticCurveTo(140, 6, 116, 4); q.lineTo(8, 3); q.lineTo(0, 5); q.closePath(); q.fill(); q.stroke(); q.beginPath(); q.ellipse(156, 0, 6, 22, 0, 0, PI * 2); q.fillStyle = '#704008'; q.fill(); q.stroke(); }); }
function csCar() { return b0.bake('csCar', 250, 120, function (q) {      // 말 두 필이 끄는 붉은 전차 (오른쪽으로 달린다, 원점 110, 106)
  q.translate(110, 106); q.lineJoin = q.lineCap = 'round'; function horse(dx, dy, c, m) { q.save(); q.translate(dx, dy); [1, 0].forEach(function (e) { q.strokeStyle = q.fillStyle = e ? '#20100c' : c; var w = e ? 8 : 0; [[-22, -36, -40, -20, -52, -4], [-18, -34, -14, -18, -30, -2], [26, -38, 44, -28, 58, -10], [20, -36, 30, -18, 44, -6]].forEach(function (o) { q.lineWidth = 8 + w; q.beginPath(); q.moveTo(o[0], o[1]); q.quadraticCurveTo(o[2], o[3], o[4], o[5]); q.stroke(); }); q.beginPath(); q.ellipse(0, -46, 34 + w / 2, 15 + w / 2, -0.06, 0, PI * 2); q.fill(); q.lineWidth = 17 + w; q.beginPath(); q.moveTo(24, -52); q.quadraticCurveTo(36, -66, 46, -76); q.stroke(); q.lineWidth = 12 + w; q.beginPath(); q.moveTo(46, -78); q.lineTo(66, -68); q.stroke(); }); q.strokeStyle = m; q.lineWidth = 7; q.beginPath(); q.moveTo(20, -64); q.quadraticCurveTo(30, -80, 44, -86); q.stroke(); q.beginPath(); q.moveTo(-34, -50); q.quadraticCurveTo(-54, -56, -62, -38); q.stroke(); q.fillStyle = '#20100c'; q.beginPath(); q.arc(52, -76, 2.6, 0, PI * 2); q.fill(); q.fillStyle = '#e03038'; q.beginPath(); q.moveTo(44, -84); q.quadraticCurveTo(40, -104, 54, -102); q.quadraticCurveTo(52, -92, 52, -84); q.fill(); q.restore(); } horse(66, -8, '#b8a490', '#503828'); horse(56, 0, '#fff8ec', '#c8a070'); q.strokeStyle = '#20100c'; q.lineWidth = 4; q.beginPath(); q.moveTo(-28, -44); q.quadraticCurveTo(10, -50, 92, -66); q.stroke(); q.lineWidth = 5; q.fillStyle = '#d02830'; q.beginPath(); q.moveTo(-84, -22); q.lineTo(-84, -36); q.quadraticCurveTo(-52, -40, -46, -72); q.quadraticCurveTo(-24, -76, -20, -58); q.lineTo(-24, -22); q.closePath(); q.fill(); q.stroke(); q.strokeStyle = '#ffd050'; q.lineWidth = 4; q.beginPath(); q.moveTo(-80, -32); q.quadraticCurveTo(-46, -38, -41, -68); q.stroke(); q.strokeStyle = '#20100c'; q.lineWidth = 9; q.beginPath(); q.arc(-54, -20, 20, 0, PI * 2); q.stroke(); q.strokeStyle = '#f0b840'; q.lineWidth = 4.4; q.beginPath(); q.arc(-54, -20, 20, 0, PI * 2); q.stroke(); q.beginPath(); for (var i = 0; i < 4; i++) { q.moveTo(-54 - cos(i * PI / 4) * 18, -20 - sin(i * PI / 4) * 18); q.lineTo(-54 + cos(i * PI / 4) * 18, -20 + sin(i * PI / 4) * 18); } q.stroke(); }); }
// 끝내기: 개선식. 둘레에서 금나팔이 한꺼번에 울리고 금화가 쏟아져 쌓인다. 각성은 빈 전차들이 먼지를 일으키며 월계관 둘레를 달린다
kind('a2cs_triumph', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var S = b0.scr(V), C = ['#d84050', '#ffd860', '#ffffff'], nc = p.big ? (V.lite ? 3 : 5) : 0, I = b0.ring(x, y, V.lite ? 6 : 10, 96, 62, 0.3).filter(function (o) { return Math.abs(o[0] - x) > 30; }).map(function (o) { return [o[0], o[1], o[2], 0]; }); G.glow(g, x, y, 112, '#ffc850', 0.35, 0.6); for (i = 0; i < nc; i++) { var b = tm * 1.35 + i * PI * 2 / nc; I.push([x + cos(b) * 104, y + sin(b) * 66, i, 1, -sin(b) < 0 ? -1 : 1, b]); } for (i = 0; i < (V.lite ? 16 : p.big ? 30 : 46); i++) { var T = 0.15 + hs(i, 3) * 0.9, u = (t - T) / 0.4, ba = i * 2.4, rr = 46 + 50 * hs(i, 5), cx = x + cos(ba) * rr, cy = y + sin(ba) * rr * 0.6; if (u <= 0) continue; if (u < 1) cy -= 130 * (1 - u * u); disc(g, '#704008', cx, cy + 1, 3.7, u < 1 ? 3.5 * Math.abs(cos(t * 14 + i)) + 0.5 : 2.5); disc(g, i % 4 ? '#ffd048' : '#fff0a8', cx, cy, 3, u < 1 ? 2.8 * Math.abs(cos(t * 14 + i)) + 0.3 : 1.8); if (hs(i, Math.floor(tm * 5)) > 0.95) G.flare(g, cx, cy, 13, '#ffffff', 1, i); }
  I.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var k = o[2], T, u; if (o[3]) { T = 0.3 + k * 0.08; if (t < T) return; u = G.out((t - T) / 0.3); var hop = Math.abs(sin(tm * 11 + k)); G.shadow(g, o[0], o[1] + 1, 26, 0.45 * u); for (j = 0; j < 3; j++) G.dust(g, o[0] - o[4] * (22 + j * 9), o[1] + 1, (tm * 2 + j * 0.33 + k * 0.2) % 1, j + k, 0.34); b0.stamp(g, csCar(), o[0], o[1] + 2 - 2.4 * hop, 110, 106, 0.05 * sin(tm * 11 + k) * o[4], 0.34 * o[4], 0.34, u); return; } T = k * 0.04; u = G.back((t - T) / 0.3); if (t < T) return; var d = o[0] < x ? 1 : -1, blow = max(0, sin(tm * 5 - k * 0.2)), z = o[1] < y ? 0.42 : 0.36; b0.stamp(g, csHorn(), o[0] - d * 26, o[1] - 12, 20, 30, d * (-0.42 - 0.08 * blow), z * d * u, z * (1 + 0.1 * blow)); for (j = 0; j < 2; j++) { var w = (tm * 1.3 + j * 0.5 + k * 0.1) % 1, hx = o[0] - d * 26 + d * 62 * z / 0.42, hy = o[1] - 40; g.globalAlpha = al * (1 - w) * 0.8; g.strokeStyle = '#fff0a8'; g.lineWidth = 2; g.beginPath(); g.arc(hx, hy, 5 + 17 * w, d > 0 ? -1.25 : PI - 0.35, d > 0 ? 0.35 : PI + 1.25); g.stroke(); } g.globalAlpha = al; }); g.restore();
} });
two('caesar',function(id,big,B) { reg(id,big,{
  motion:big?'주사위를 던지고 거북 등 밀고 가기':'강을 건너 달리고 방패 벽 세우기',
  cast:function(c) {
    con(c);
    var q=c.cs={a:c.a0,D:(big?6:5)*16,hit:B[0],go:big ? B[1]-B[0] : 0};
    function show(name,dur) { return c.fx('cs_'+name,{x:c.o[0],y:c.o[1],seq:q,dur:dur}); }
    c.dim(B[B.length-1] + (big ? .62 : 0.15)).castPose(CS.y).sfx('mar_splash');
    show('river',1.34); show('cape',q.hit+.27);
    if(big) { c.sfx('coinLand'); show('dice',q.hit+.3); }
    // 8.9.32 잔손질: 달릴 길이 붉은 금빛으로 먼저 깔린다. 찌른 자리마다 붉은 호, 끝에는 금빛 고리와 흙먼지가 남는다
    K.G.buzz(c, 16); c.csT = { }; e5fx(c, 'cs_road', { x: c.o[0], y: c.o[1], a: c.a0, D: q.D + 8, track: c.csT, dur: B[B.length - 1] + 2.5 }); e5fx(c, 'cs_flag', { x: c.o[0], y: c.o[1], s: c.s0, dur: B[B.length - 1] + 2.3 });
    c.at(0.12, csCol); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '던졌다!' : '건넌다!', s: c.s0, dur: 0.9 });
  },
  cancel:function(c) { if(c.cs) c.cs.cancel=true; if (c.csT) c.csT.cut = true; e5cut(c); },
  beat:function(c,i,L) {
    var q=c.cs;
    if(!q || q.cancel) return;
    if(!i) {
      if(big) c.sfx('shout');
      c.csWall=c.fx(big?'cs_shell':'cs_march',{x:c.o[0],y:c.o[1],seq:q,dur:big?q.go+.53:1.04});
      [.14,.4,.66].forEach(function(t) { c.at(t,function() { if(!q.cancel && !c.V.skOver) c.sfx('quakeHit'); }); });
    } else if(c.csWall) q.open=c.csWall.t;
    c.boom(i?'shieldSlam':'slash').shake(L ? .34 : .24).stop(L ? .06 : .04).light(c.cx,c.cy,40,CS.r,.5,.3);
    if(i) c.flash(CS.lit,.07);
    c.hits(function(x,y) {
      c.fx('uf_slit',{x:x,y:y,lx:x,ly:y,jx:0,jy:-5,a:q.a,len:33,w:3,core:W,c:i?CS.y:CS.r,dur:.22});
      bits(c,x,y,[CS.r,CS.y,CS.w],3);
    },6);
    K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (L) { var ex = big ? c.cx : c.o[0] + cos(q.a) * (q.D / 16 - 1), ey = big ? c.cy : c.o[1] + sin(q.a) * (q.D / 16 - 1);
      c.at(0.3, function (c2) { if (c.e5Cut || q.cancel) return; c2.sfx('shout').sfx('coinLand'); e5fx(c, 'a2cs_triumph', { x: ex, y: ey, big: big, dur: 4.4 }); K.G.buzz(c2, [30, 20, 30, 20, 60]); if (big) c2.at(0.4, function (c3) { if (!c.e5Cut) { c3.sfx('quakeHit').shake(0.24); K.G.buzz(c3, [20, 20, 20, 20, 20, 20, 20, 20]); } }); }); e5fx(c, 'a2cs_laurel', { lo: !big,  x: ex, y: ey, R: big ? 80 : 72, dur: 3.8 }); e5fx(c, 'a2cs_petal', { half: big, x: ex, y: ey, dur: 4.2 }); c.sfx('shout');
      e5fx(c, 'cs_pila', { x: c.o[0], y: c.o[1], a: q.a, D: q.D, dur: 1.7 }); if (c.csT) c.csT.end = c.V.gclk; e5end(c, CS.y, 0.22); }
  }
}); });

// ───────── 뽀빠 ─────────
var PB = { ink: '#40200c', bun: '#e8a048', bunL: '#ffd090', meat: '#7c4024', meatL: '#a86038', ch: '#ffc828', to: '#e84838', le: '#78c040', so: '#fff0c0', bell: '#f0c850', st: '#b8c4d0' };
// 8.9.34 다시 그림: 주인공은 햄버거의 켜다. 빵은 둥근 명암과 윤, 깨알마다 그늘. 고기는 구운 줄과 기름 윤, 치즈는 녹아 흐르는 노란 명암, 채소는 물기 어린 밝은 테
function lay(g, k, w) {      // 한 켜 (가운데가 원점): 0 아래 빵 · 1 고기 · 2 치즈 · 3 위 빵 · 4 토마토와 상추 · 5 소스
  var gr, i; g.lineJoin = 'round';
  function fin(C, lw) { g.lineWidth = lw || 2.6; g.strokeStyle = PB.ink; g.stroke(); g.fillStyle = C; g.fill(); }
  function lin(y0, y1, A) { var q = g.createLinearGradient(0, y0, 0, y1); A.forEach(function (c, n) { q.addColorStop(n / (A.length - 1), c); }); return q; }
  if (k === 0) { g.beginPath(); g.moveTo(-w, -5); g.lineTo(w, -5); g.bezierCurveTo(w + 2, 9, w * 0.6, 11, 0, 11); g.bezierCurveTo(-w * 0.6, 11, -w - 2, 9, -w, -5); g.closePath(); fin(lin(-5, 11, ['#f6c470', '#dc9440', '#a05c1c']));
    g.fillStyle = '#ffe6b4'; g.beginPath(); g.ellipse(0, -4, w - 2, 2.2, 0, 0, PI * 2); g.fill(); g.fillStyle = 'rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-w * 0.45, 1, w * 0.3, 1.6, 0, 0, PI * 2); g.fill(); }
  else if (k === 1) { pts(g, [[-w - 2, -5], [w + 2, -5], [w + 4, 1], [w, 6], [-w, 6], [-w - 4, 1]]); fin(lin(-5, 6, ['#9c5a30', '#6c3418', '#3c1808']));
    g.strokeStyle = '#2c1006'; g.lineWidth = 1.4; for (i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-w + 6 + i * (w * 2 - 14) / 4, -3.6); g.lineTo(-w + 2 + i * (w * 2 - 14) / 4, 4.4); g.stroke(); }
    for (i = 0; i < 6; i++) disc(g, PB.meatL, -w + 7 + i * (w * 2 - 14) / 5, i % 2 ? -2.6 : -1.4, 2.6, 1.1); g.fillStyle = 'rgba(255,240,210,0.7)'; for (i = 0; i < 3; i++) { g.beginPath(); g.ellipse(-w * 0.6 + i * w * 0.6, -3.4, 2.4, 0.7, 0, 0, PI * 2); g.fill(); } }
  else if (k === 2) { pts(g, [[-w - 3, -3], [w + 3, -3], [w + 1, 2], [w * 0.62, 3], [w * 0.4, 11], [w * 0.16, 3], [-w * 0.3, 3], [-w * 0.54, 9], [-w * 0.74, 3], [-w - 1, 2]]); fin(lin(-3, 11, ['#fff08c', '#ffc828', '#e89410']), 2.4);
    g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(-w + 2, -2.2, w * 1.5, 1); [[w * 0.4, 8], [-w * 0.54, 6.4]].forEach(function (q) { disc(g, '#fff8c0', q[0] - 1, q[1], 1.2, 1.8); }); }
  else if (k === 4) { [-0.55, 0.05, 0.6].forEach(function (q) { pts(g, [[q * w - w * 0.33, -3], [q * w + w * 0.33, -3], [q * w + w * 0.3, 3], [q * w - w * 0.3, 3]]); fin(lin(-3, 3, ['#ff7860', '#e03828', '#a01c14']), 2); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fillRect(q * w - w * 0.26, -2.2, w * 0.4, 0.9); });
    pts(g, [[-w - 5, 3], [-w * 0.6, 7], [-w * 0.3, 3], [0, 8], [w * 0.3, 3], [w * 0.6, 7], [w + 5, 3], [w * 0.8, 1], [-w * 0.8, 1]]); fin(lin(1, 8, ['#b4ec70', '#68b838', '#2c7818']), 2); bf(g, '#e4ffb0', [[-w * 0.8, 2], [0, 2.6], [w * 0.8, 2]], 0.5); }
  else if (k === 5) { g.fillStyle = PB.ink; puffs(g, [-0.8, -0.4, 0, 0.4, 0.8].map(function (q) { return [q * w, 0, 8.4]; })); g.fillStyle = lin(-7, 7, ['#ffffff', '#fff0c0', '#e8c078']); puffs(g, [-0.8, -0.4, 0, 0.4, 0.8].map(function (q) { return [q * w, 0, 6.8]; })); [-0.8, -0.4, 0, 0.4, 0.8].forEach(function (q) { disc(g, '#ffffff', q * w - 2, -3, 2, 1.3); }); }
  else { g.beginPath(); g.moveTo(-w - 1, 6); g.bezierCurveTo(-w - 2, -20, -w * 0.5, -23, 0, -23); g.bezierCurveTo(w * 0.5, -23, w + 2, -20, w + 1, 6); g.closePath(); gr = g.createRadialGradient(-w * 0.35, -15, 2, 0, -4, w * 1.15); gr.addColorStop(0, '#ffe8b8'); gr.addColorStop(0.35, '#f0ac50'); gr.addColorStop(0.8, '#c87828'); gr.addColorStop(1, '#8c4c14'); fin(gr, 3);
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.ellipse(-w * 0.36, -15, w * 0.3, 3, -0.2, 0, PI * 2); g.fill();
    [[-0.55, -8], [-0.12, -17], [0.3, -14], [0.62, -6], [0.1, -7], [-0.3, -3], [0.42, -1]].forEach(function (q) { disc(g, '#9c5c1c', q[0] * w + 0.5, q[1] + 0.7, 2.2, 1.4); disc(g, '#fff6d8', q[0] * w, q[1], 2, 1.2); });
    g.fillStyle = '#ffe6b4'; g.fillRect(-w + 1, 4, w * 2 - 2, 1.6); }
}
// 쟁반: 주문 자리에 윤나는 쇠 쟁반이 먼저 놓인다. 무너진 뒤에는 깨와 부스러기, 소스 자국이 남아 천천히 옅어진다
kind('pb_tray', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, fo = G.u01((p.dur - el) / 1.1), o = G.back(G.u01(el / 0.3)), R = 44 * o, ue = tr.end != null ? V.gclk - tr.end : -1, gr, i, b, d, k, t = G.t(V, time);
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 9, R * 1.8, '#000000', 0.45, 0.5);
  g.translate(x, y + 7); g.scale(1, 0.5);
  gr = g.createRadialGradient(-R * 0.3, -R * 0.45, R * 0.05, 0, 0, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#d4dce8'); gr.addColorStop(0.8, '#8894a8'); gr.addColorStop(1, '#4c5668');
  g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.lineWidth = 2.4; g.strokeStyle = '#20242c'; g.stroke(); g.fillStyle = gr; g.fill();
  gr = g.createLinearGradient(0, -R, 0, R); gr.addColorStop(0, '#98a4b8'); gr.addColorStop(1, '#eef2f8'); g.beginPath(); g.arc(0, 0, R * 0.86, 0, PI * 2); g.fillStyle = gr; g.fill(); g.lineWidth = 1; g.strokeStyle = '#5c667a'; g.stroke();
  g.save(); g.globalCompositeOperation = 'lighter'; g.rotate(t * 0.8); g.globalAlpha = fo * 0.3; poly(g, W, [[0, 0], [R * 0.84, -R * 0.2], [R * 0.84, R * 0.06]]); poly(g, W, [[0, 0], [-R * 0.84, R * 0.2], [-R * 0.84, -R * 0.06]]); g.restore();
  if (ue >= 0) { k = G.u01(ue * 4); g.globalAlpha = fo * k;
    for (i = 0; i < 7; i++) { b = hs(i, 3) * PI * 2; d = R * (0.2 + 1.2 * hs(i, 5)) * (0.5 + 0.5 * k); var C = i % 2 ? ['#8c1c14', '#e03828', '#ffa090'] : ['#a87808', '#ffc828', '#fff4b0'], z = 2 + 2.6 * hs(i, 7); disc(g, C[0], cos(b) * d, sin(b) * d, z + 0.8, z + 0.8); disc(g, C[1], cos(b) * d, sin(b) * d, z, z); disc(g, C[2], cos(b) * d - z * 0.3, sin(b) * d - z * 0.4, z * 0.35, z * 0.35); }
    for (i = 0; i < 16; i++) { b = hs(i, 9) * PI * 2; d = R * (0.15 + 1.4 * hs(i, 11)) * (0.5 + 0.5 * k); disc(g, i % 3 ? '#e8a850' : '#fff4d0', cos(b) * d, sin(b) * d, 1.8, 1.8); } }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 소스가 철퍽 튄다. 켜마다 케첩과 겨자가 번갈아
kind('pb_splat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, i, px, py, b, d, k = G ? G.back(G.u01(f / 0.3)) : 0, a = 1 - sg(f, 0.6, 1), C = p.i % 2 ? ['#a87808', '#ffc828', '#fff4b0'] : ['#8c1c14', '#e03828', '#ffa090'], z = p.big ? 5.5 : 3.8; if (!G) return;
  g.save(); g.globalAlpha = a;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 3;
    for (i = 0; i < 5; i++) { b = hs(i, j + p.i) * PI * 2; d = (6 + 9 * hs(i, j + 3)) * out(f) * (p.big ? 1.4 : 1); var qx = px + cos(b) * d, qy = py + sin(b) * d * 0.7 - 10 * 4 * f * (1 - f) * hs(i, 5); disc(g, C[0], qx, qy, 1.8, 1.8); disc(g, C[1], qx, qy, 1.2, 1.2); disc(g, C[2], qx - 0.4, qy - 0.4, 0.5, 0.5); }
    disc(g, C[0], px, py, z * k + 1, (z * k + 1) * 0.8); disc(g, C[1], px, py, z * k, z * k * 0.8); disc(g, C[2], px - z * 0.3 * k, py - z * 0.3 * k, z * 0.32 * k, z * 0.22 * k);
    if (!V.lite) G.debris(g, px, py + 6, f, p.i * 3 + j, '#e8a850', { n: 3, r: 16, h: 12, s: 1.8, dark: '#8c5018' }); }
  g.restore(); g.globalAlpha = 1;
} });
kind('pb_tower', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 켜켜이 떨어져 쌓이는 버거. 각성은 기우뚱하다 거품 하나가 터지면 와르르
  var el = f * p.dur, i, H = 10, a = min(1, f * 12) * (1 - sg(el, p.fin, p.dur)), n = p.K.length, fall = p.big ? sg(el, p.fin - 0.12, p.dur) : 0, sq = 0, lean = p.big && !V.calmN ? sin(el * 5) * 0.09 * sg(el, p.ts[2], p.ts[5]) : 0; g.save(); g.translate(x, y + 9); for (i = 0; i < n; i++) { var T = p.ts[i], u = sg(el, T - 0.3, T), h = [9, 8, 5, 12, 8, 10][p.K[i]], Y1 = -H, ld = el >= T ? 1 - sg(el, T, T + 0.16) : 0; if (u > 0) { var dx = 0, dy = -(1 - u * u) * 150, r = 0; if (fall) { var b = -0.4 + hs(i, 3) * 0.8 + (i % 2 ? 0 : PI); dx = cos(b) * out(fall * 1.6) * (30 + hs(i, 5) * 40); dy = H * sg(fall, 0, 0.35) * 0.9 - sin(PI * min(1, fall * 1.6)) * 14; r = (hs(i, 7) - 0.5) * 3 * fall; } g.save(); g.translate(dx + lean * H * 1.2, Y1 + dy); g.rotate(lean + r); g.scale(1 + ld * 0.12, 1 - ld * 0.2); g.globalAlpha = a; lay(g, p.K[i], p.w); g.restore(); } if (u >= 1) H += h; } if (!p.big && el >= p.ts[n - 1]) { var k = X.ease(sg(el, p.ts[n - 1] + 0.05, p.ts[n - 1] + 0.18)); g.globalAlpha = a * k; g.translate(0, -H - 8 - (1 - k) * 26); bf(g, PB.ink, [[0, 0], [0, -24]], 1.4); pk(g, PB.ink, '#50a0e0', [[0, -24], [16, -20 + sin(el * 12) * 2], [0, -13]], 1.8); } if (p.big && el > p.fin - 0.4 && el < p.fin - 0.1) { g.globalAlpha = 1; g.strokeStyle = W; g.lineWidth = 2; var z = sg(el, p.fin - 0.4, p.fin - 0.14); ell(g, 22, -H * 0.6, 4 + z * 6, 4 + z * 6); g.stroke(); if (z > 0.8) star4(g, W, 22, -H * 0.6, 15); } g.restore(); g.globalAlpha = 1;
} });
kind('pb_bell', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 땡 울리는 주문 종과 척 치켜든 뒤집개
  var a = min(1, f * 9) * min(1, (1 - f) * 6), r = 0; p.ts.forEach(function (t) { var d = f * p.dur - t; if (d > 0 && d < 0.2) r = 1 - d / 0.2; }); g.globalAlpha = a; var X1 = x - p.s * 18, Y1 = y - 22; g.beginPath(); g.arc(X1, Y1, 12, PI, 0); g.closePath(); g.lineWidth = 3; g.strokeStyle = PB.ink; g.stroke(); g.fillStyle = PB.bell; g.fill(); pk(g, PB.ink, '#8c5830', [[X1 - 15, Y1], [X1 + 15, Y1], [X1 + 13, Y1 + 5], [X1 - 13, Y1 + 5]], 2); dk(g, PB.ink, PB.bell, X1, Y1 - 13 + r * 3, 3, 2.4, 1.6); if (r) [-1, 1].forEach(function (s) { g.globalAlpha = a * r; g.strokeStyle = PB.bell; g.lineWidth = 2; g.beginPath(); g.arc(X1, Y1 - 4, 19 + (1 - r) * 7, s > 0 ? -0.9 : PI - 0.2, s > 0 ? 0.2 : PI + 0.9); g.stroke(); }); var u = X.ease(sg(f, 0.05, 0.25)); put(g, x + p.s * 15, y - 10, p.s, 1, 0.5 - u * 0.4, function () { g.globalAlpha = a; bf(g, PB.ink, [[0, 6], [0, -18]], 2.6); bf(g, '#a86838', [[0, 6], [0, -17]], 1.5); pk(g, PB.ink, PB.st, [[-9, -40], [9, -40], [7, -19], [-7, -19]], 2.4); [-3.4, 0, 3.4].forEach(function (q) { bf(g, PB.ink, [[q, -35], [q, -25]], 0.8); }); }); g.globalAlpha = 1;
} });
// 8.9.32 잔손질: 주문 자리에 금빛 고리가 먼저 깔리고, 켜가 떨어질 때마다 먼지 고리와 부스러기가 튄다. 끝에는 빵가루 먼지가 크게 일어 천천히 걷힌다
// 산호 한 그루 (모양 셋. 한 번 구워 둔다)
function pbCoral(k) { return b0.bake('pbCoral' + k, 130, 150, function (q) { var C = [['#7c1c4c', '#ff5c8c', '#ffb0c8'], ['#7c3c0c', '#ff9c38', '#ffe090'], ['#3c1c7c', '#a068f0', '#d8b8ff']][k], i; q.lineCap = q.lineJoin = 'round'; function br(x, y, a, l, w, d, m) { var x2 = x + cos(a) * l, y2 = y + sin(a) * l; q.strokeStyle = C[m]; q.lineWidth = m === 0 ? w + 6 : m === 1 ? w : w * 0.3; q.beginPath(); q.moveTo(x - (m === 2 ? w * 0.2 : 0), y); q.quadraticCurveTo((x + x2) / 2 + 4 * sin(d * 3), (y + y2) / 2, x2 - (m === 2 ? w * 0.2 : 0), y2); q.stroke(); if (d > 0) for (var s = -1; s <= 1; s += 2) br(x2, y2, a + s * (0.42 + 0.1 * hs(d, s + 5)), l * 0.72, w * 0.72, d - 1, m); } if (k === 1) { for (var m = 0; m < 3; m++) [[46, 92, 27], [84, 86, 31], [64, 54, 24]].forEach(function (o) { q.fillStyle = C[m]; if (m === 2) for (i = 0; i < 9; i++) { q.beginPath(); q.arc(o[0] - 4 + cos(i * 0.7) * o[2] * 0.6, o[1] - 3 + sin(i * 0.7) * o[2] * 0.6, 3, 0, PI * 2); q.fill(); } else { q.beginPath(); q.arc(o[0], o[1], o[2] + (m ? 0 : 4), 0, PI * 2); q.fill(); q.fillRect(o[0] - 9 - (m ? 0 : 4), o[1], 18 + (m ? 0 : 8), 146 - o[1]); } }); } else for (m = 0; m < 3; m++) br(65, 146, -PI / 2, 44, k ? 15 : 12, 3, m); }); }
// 남는 자리: 바닷속 모래밭. 둘레에 알록달록한 산호와 물풀이 쑥쑥 자라고 물빛 그물이 어른거린다
kind('a2pb_reef', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.3) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? 0.4 : el, i, j, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h), L = []; g.save(); g.globalAlpha = a; gr.addColorStop(0, '#0c3c90'); gr.addColorStop(0.44, '#28a8d0'); gr.addColorStop(0.52, '#e8d898'); gr.addColorStop(1, '#a88c60'); g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); if (p.lo) G.soft(g, x, y + 8, 180, '#c8b078', 0.9, 0.58); g.save(); g.globalCompositeOperation = 'lighter'; if (!p.lo) for (i = 0; i < 6; i++) { var sx = S.x + S.w * (0.05 + i * 0.19) + 7 * sin(t + i); gr = g.createLinearGradient(0, S.y, 0, y - 20); gr.addColorStop(0, '#a8f0ffb0'); gr.addColorStop(1, '#a8f0ff00'); g.fillStyle = gr; g.globalAlpha = a * (0.3 + 0.2 * sin(t * 1.3 + i * 2)); pts(g, [[sx, S.y], [sx + 11, S.y], [sx + 34, y - 20], [sx + 8, y - 20]]); g.fill(); } g.restore(); g.globalAlpha = a; for (i = 0; i < 30; i++) { var b0a = hs(i, 3) * 6.28, rr = 20 + 90 * hs(i, 5), A = []; for (j = 0; j <= 6; j++) { var b1 = j * 1.047 + t * 0.3; A.push([x + cos(b0a) * rr + cos(b1) * (12 + 3 * sin(t * 2 + i + j)), y + 12 + sin(b0a) * rr * 0.55 + sin(b1) * (6 + 1.6 * sin(t * 2.3 + i + j * 2))]); } g.globalAlpha = a * 0.34; bf(g, '#ffffff', A, 0.5); } g.globalAlpha = a; for (i = 0; i < 11; i++) { b0a = PI + PI * (i + 0.5) / 11; L.push([x + cos(b0a) * 88, y + 4 + sin(b0a) * 42, i % 3, (p.lo ? 0.26 : 0.46) + 0.14 * hs(i, 7), i]); } [[-84, 34], [84, 33], [-62, 50], [63, 52], [-30, 60], [32, 61]].forEach(function (o, i) { L.push([x + o[0], y + o[1], (i + 1) % 3, 0.25, i + 20]); }); if (!p.lo) b0.seam(g, S, y - 38, '#90c8b8', a * 0.7, t); g.globalAlpha = a; g.imageSmoothingEnabled = true; L.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var i = o[4], k = G.back(u01((el - 0.15 - 0.6 * hs(i, 9)) / 0.4)), z = o[3]; if (k <= 0) return; G.shadow(g, o[0], o[1] + 1, 50 * z, 0.3); for (j = 0; j < 3; j++) { var wx = o[0] + (j - 1) * 9 * z * 2 + 9, C = [], h = (62 + 30 * hs(i, j)) * z * k; for (var m = 0; m <= 7; m++) C.push([wx + sin(m * 0.8 + t * 2.4 + i + j) * 4.4 * m / 7, o[1] - h * m / 7]); bf(g, '#0c4438', C, function (v) { return 3.4 * (1 - v * 0.7); }); bf(g, j % 2 ? '#40c878' : '#28a070', C, function (v) { return 2.2 * (1 - v * 0.8); }); } g.save(); g.translate(o[0], o[1]); g.transform(1, 0, 0.05 * sin(t * 1.7 + i), 1, 0, 0); g.scale(z, z * k); g.drawImage(pbCoral(o[2]), -65, -146); g.restore(); }); if (!p.lo) b0.edge(g, S, a); g.restore();
} });
kind('a2pb_swim', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 해파리가 둥실둥실 떠오르고 꼬마 물고기 떼가 지나간다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = min(1, el / 0.4) * (1 - u01((el - p.dur + 0.7) / 0.7)), i, j, t = el, C = [['#8c2c70', '#ff90c8', '#ffe0f0'], ['#3c3c90', '#90a8ff', '#e0e8ff'], ['#8c5c1c', '#ffd070', '#fff4d0']]; g.save(); for (i = 0; i < (V.lite ? 3 : 7); i++) { var u = (t - 0.25 - i * 0.3) / 2.6; if (u <= 0 || u >= 1) continue; var px = S.x + S.w * (0.08 + 0.84 * hs(i, 3)) + 7 * sin(t * 1.6 + i), py = y - 34 - (y - S.top - 30) * u, sq = 1 + 0.16 * sin(t * 6 + i), z = 0.8 + 0.5 * hs(i, 5), c = C[i % 3]; g.globalAlpha = a * min(1, u * 5, (1 - u) * 5) * 0.95; G.glow(g, px, py, 24 * z, c[1], 0.5); b0.put(g, px, py, z * sq, z / sq, 0.12 * sin(t * 2 + i), function () { for (j = 0; j < 5; j++) { var T = []; for (var m = 0; m <= 6; m++) T.push([-7 + j * 3.5 + sin(m * 1.1 - t * 6 + j) * 1.9 * m / 6, 3 + m * 3]); bf(g, c[0], T, 1); bf(g, c[2], T, 0.5); } var D = []; for (j = 0; j <= 12; j++) { var b = PI + PI * j / 12; D.push([cos(b) * 11, 4 + sin(b) * 12.5]); } D.push([7, 6.4], [3.6, 4], [0, 6.4], [-3.6, 4], [-7, 6.4]); pk(g, c[0], c[1], D, 2); disc(g, c[2], -3.4, -3.4, 3, 2); disc(g, c[0], -3, 1.4, 1, 1.3); disc(g, c[0], 3, 1.4, 1, 1.3); }); }
  for (i = 0; i < (V.lite ? 6 : 20); i++) { var s = p.s, v = (t - 0.5 - 0.5 * hs(i, 11)) / 2.1; if (v <= 0 || v >= 1) continue; px = x - s * (S.w / 2 + 20) + s * (S.w + 40) * v; py = S.top + 50 + 34 * hs(i, 13) + 9 * sin(v * 9 + i * 0.3); g.globalAlpha = a; b0.put(g, px, py, s * 0.8, 0.8, 0.2 * cos(v * 9), function () { var w = 2.4 * sin(t * 20 + i); pk(g, '#1c2c60', i % 3 ? '#ffc040' : '#ff7c50', [[6, 0], [1, -3.6], [-4, 0], [-8.5, -3 + w], [-8.5, 3 + w], [-4, 0], [1, 3.6]], 1.5); disc(g, '#1c2c60', 3, -0.7, 0.9); }); } g.restore(); g.globalAlpha = 1;
} });
two('ppopa', function (id, big, B) { reg(id, big, { motion: big ? '여섯 켜를 쌓아 받치다 무너뜨리기' : '종을 치고 햄버거 쌓기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.8 : 0.15), 0.8).castPose(PB.bell).fx('pb_bell', { x: c.o[0], y: c.o[1], s: c.s0, ts: big ? [0.02, 0.1, 0.18, 0.26, 0.34] : [0.04], dur: 0.8 }); K.G.buzz(c, 16);
    c.pb = { }; e5fx(c, 'pb_tray', { x: c.o[0], y: c.o[1], track: c.pb, dur: e + 2.6 });
    (big ? [0, 0.08, 0.16, 0.24, 0.32] : [0.03]).forEach(function (t) { c.at(t, function () { c.sfx('coinLand'); }); }); c.fx('pb_tower', { x: c.o[0], y: c.o[1], big: big, w: big ? 38 : 42, K: big ? [0, 1, 4, 1, 5, 3] : [0, 1, 2, 3], ts: big ? B.slice(0, 6) : B, fin: big ? e : e + 0.4, dur: big ? e + 0.6 : e + 0.65 }); if (big) c.at(e - 0.2, function () { c.sfx('emberPop'); });
    c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '곱빼기다!' : '주문이다!', s: c.s0, dur: 0.9 }); },
  cancel: function (c) { if (c.pb) c.pb.cut = true; e5cut(c); },
  beat: function (c, i, L) {
    if (L) { e5fx(c, 'a2pb_reef', { lo: !big,  x: c.o[0], y: c.o[1], dur: 3.7 }); e5fx(c, 'a2pb_swim', { x: c.o[0], y: c.o[1], s: c.s0, dur: 3.4 }); c.at(0.4, function (c2) { if (!c.e5Cut) c2.sfx('water'); });
      e5fx(c, 'pb_pop', { x: c.o[0], y: c.o[1], big: big, dur: big ? 1.9 : 1.6 }); if (c.pb) c.pb.end = c.V.gclk; }
    c.sfx(i % 2 ? 'mar_splash' : 'step').shake(L ? (big ? 0.46 : 0.32) : 0.12).stop(L ? 0.07 : 0.02);
    c.fx('shock', { x: c.o[0], y: c.o[1], r0: 10, r: L ? (big ? 64 : 50) : 40, w: L ? 5 : 2.6, c: PB.bunL, dust: '#f0dcb0', dur: L ? 0.42 : 0.3 });
    if (L) { c.boom('slam').light(c.ux, c.uy, 40, PB.ch, 0.4, 0.3); e5end(c, PB.ch, big ? 0.26 : 0.2); }
    c.hits(function (x, y) { bits(c, x, y, L ? [PB.to, PB.le, PB.ch, PB.bun] : [PB.bun, PB.ch], L ? 5 : 2, { spd: 80, up: 80, grav: 190, life: 0.6, size: 2.8 }); }, 6);
    var Q = e5Q(c); if (Q.length) e5fx(c, 'pb_splat', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.7 : 0.45 }); K.G.buzz(c, L ? [80, 40, 150] : 24); } }); });

// ───────── 다 빈치 ─────────
var DV = { ink: '#321d29', pap: '#ffebbc', papD: '#d99d5c', w: '#ab5126', l: '#f3a64d', g: '#ffc742', o: '#ff6129', y: '#fff191', cl: '#fff8df', brass: '#ac5b19', jade: '#19706e', shine: '#87ffe4' };
function dvPx(g,c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),w,h); }
// 톱니 둘레는 미리 그려 둔다. 맞물리는 작은 바퀴는 거꾸로 더 빨리 돈다.
var dvTeeth = [];
for (var dvI = 0; dvI < 40; dvI++) {
  var dvAngle = (dvI + 0.5) * PI / 20, dvR = dvI % 4 < 2 ? 10 : 13;
  dvTeeth.push([cos(dvAngle) * dvR, sin(dvAngle) * dvR]);
}
function dvCog(g, x, y, r, t) {
  put(g, x, y, r / 13, r / 13, t, function () {
    pk(g, DV.ink, DV.g, dvTeeth, 2.6);
    dk(g, DV.brass, DV.ink, 0, 0, 7, 7, 2);
    for (var j = 0; j < 3; j++) {
      dvPx(g, DV.g, -1, -7, 2, 14); dvPx(g, DV.y, -1, -12, 2, 2); g.rotate(PI / 3);
    }
    dk(g, DV.ink, DV.jade, 0, 0, 3, 3, 2); dvPx(g, DV.shine, -1, -2, 2, 2);
  });
}

function dvRR(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
function dvFX(k, fn) {
  kind('dv_' + k, { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
    if (p.seq.cancel) return;
    put(g,x,y,p.seq.s,1,0,function () { fn(g,p,f,V,p.seq); });
  } });
}
var dvInk = [[[-28,12],[-29,-6],[-22,-11],[7,-11],[19,1],[15,10],[-28,12]], [[8,-8],[9,-18],[17,-25],[29,-24],[37,-16],[37,-6],[28,3],[16,2],[8,-8]], [[-25,11],[-23,21],[-14,21],[-17,10],[7,10],[9,21],[18,21],[16,8]], [[-28,-3],[-36,-7],[-36,-18],[-32,-21],[-29,-17],[-34,-15]], [[-23,0],[-20,-7],[-9,-7],[-5,1],[-9,8],[-19,8],[-23,0]]];
dvFX('draw', function (g,p,f,V,q) {
  var b = dvPx, D = DV, u = sg(p.t,0.04,p.go), ease = out(min(1, f*5)), i, pen;
  g.translate(-15,-10); g.scale(V.calmN ? 0.88 : 0.26+0.62*ease,0.84);
  g.globalAlpha = min(1, f*10, (1-f)*8);
  b(g,D.ink,-47,-33,94,67); b(g,D.w,-46,-32,92,65); b(g,D.papD,-45,-32,90,63);
  b(g,D.pap,-44,-31,86,60); b(g,D.cl,-43,-31,85,3); b(g,D.cl,-43,-28,2,54);
  b(g,D.papD,-42,1,83,1); b(g,D.papD,-14,-30,1,58);
  poly(g,D.papD,[[29,29],[42,16],[42,29]]); pk(g,D.w,D.cl,[[30,29],[30,17],[42,17]],1.2);
  if (!V.lite) {
    ell(g,0,0,28,28); g.lineWidth=0.7; g.strokeStyle=D.papD; g.stroke();
    for(i=0;i<17;i++) b(g,D.w,-39+i*5,23,1,i%4 ? 2 : 4);
    for(i=0;i<4;i++) b(g,D.papD,-26,-23+i*3,7+i%2*4,1);
  }
  dvInk.forEach(function (P,j) {
    var n = u01(u*5-j)*(P.length-1); if (!n) return;
    pen=at(P,n); g.beginPath(); g.moveTo(P[0][0],P[0][1]);
    for(i=1;i<n;i++) g.lineTo(P[i][0],P[i][1]);
    g.lineTo(pen[0],pen[1]); g.strokeStyle=D.ink; g.lineWidth=2; g.stroke();
  });
  if (u>0.4) {
    for(i=0;i<10;i++) { var a=i*PI/5; bf(g,D.w,[[22+15*cos(a),-11+15*sin(a)],[22+19*cos(a),-11+19*sin(a)]],1); }
    b(g,D.ink,17,-15,3,4); b(g,D.ink,27,-15,3,4); b(g,D.ink,21,-10,5,3);
  }
  if (pen && u<1) {
    g.translate(pen[0],pen[1]);
    pk(g,D.ink,D.jade,[[3,-6],[5,-18],[14,-27],[21,-29],[18,-18],[13,-16],[16,-16],[6,-6]],2);
    bf(g,D.shine,[[4,-7],[17,-25]],0.9);
    pk(g,D.ink,D.g,[[0,0],[1,-8],[6,-6]],1.6);
  } else if (u>=1) dvCog(g,-14,1,12,V.calmN ? 0 : (p.t-p.go)*6);
});
dvFX('book', function (g,p,f,V,q) {
  var b=dvPx, D=DV, i, s, u=V.calmN ? 0.25 : sg((p.t+0.16)%0.35,0.08,0.35), w=31*cos(PI*u), r=15*sin(PI*u);
  g.translate(0,-14); g.globalAlpha=min(1,f*7,(1-f)*7);
  g.scale(V.calmN ? 1 : 0.2+0.8*out(min(1,f*6)),1);
  b(g,D.ink,-37,-14,74,33); b(g,D.w,-35,-12,70,29); b(g,D.ink,-4,-11,8,31);
  b(g,D.g,-3,12,6,6); b(g,'#bf3532',7,5,5,17);
  for(s=-1;s<=1;s+=2) {
    g.save(); g.scale(s,1);
    pk(g,D.ink,D.papD,[[0,-10],[33,-16],[34,14],[0,16]],2);
    poly(g,D.pap,[[0,-11],[33,-16],[33,9],[0,15]]);
    poly(g,D.cl,[[0,-11],[33,-16],[29,-12],[0,-8]]);
    for(i=0;i<4;i++) b(g,D.papD,6,-5+i*4,18-i%2*6,2);
    g.restore();
  }
  pk(g,D.w,D.cl,[[0,-11],[w,-15-r],[w,10-r],[0,15]],1.5);
  for(i=0;i<3;i++) bf(g,D.papD,[[w*0.14,-5+i*4-r*0.14],[w*0.75,-8+i*4-r*0.75]],0.7);
  dvCog(g,-18,0,9,V.calmN ? 0 : p.t*2);
});
// 공책에서 막 일어선 발명품이 한 박자씩 맡는다. 불씨도 그 자리에서 출발한다.
dvFX('wing', function (g,p,f,V,q) {
  var D=DV,b=dvPx,i,s,t=V.calmN ? 0 : p.t, rise=out(sg(p.t,0,0.2)), fly=sg(f,q.gold ? 0.54 : 0.79,1), z=0.5+rise*0.5;
  g.translate((q.gold ? q.ox : -66)*(1-rise)+fly*48+p.drop+(q.gold ? 0 : 20*sg(p.t,0.19,0.59)), (q.gold ? q.oy : 0)*(1-rise)-13-18*rise-4*fly);
  g.scale(z,z); g.globalAlpha=min(1,f*7,(1-f)*(q.gold ? 2.6 : 4));
  if (!p.part) {
    for(s=-1;s<=1;s+=2) {
      g.save(); g.scale(s,1); g.rotate(sin(t*13)*0.24);
      // 8.9.35 다시 그림: 천 날개는 밝은 윗면에서 그늘진 아랫면으로 세 겹, 나무 살은 어두운 테와 밝은 줄, 살 끝마다 놋쇠 못
      g.beginPath(); g.moveTo(1,-1); g.quadraticCurveTo(6,-9,12,-9.4); g.lineTo(35,-12); g.quadraticCurveTo(33,-5,27,0.6); g.quadraticCurveTo(22,-1,18.6,1.4); g.quadraticCurveTo(15,2,12.4,7.4); g.quadraticCurveTo(8,4,4,6.4); g.closePath();
      g.lineJoin='round'; g.lineWidth=2.6; g.strokeStyle=D.ink; g.stroke(); var wg=g.createLinearGradient(4,-12,22,8); wg.addColorStop(0,'#fffdf0'); wg.addColorStop(0.45,D.pap); wg.addColorStop(1,D.papD); g.fillStyle=wg; g.fill();
      g.fillStyle='rgba(150,84,30,0.32)'; g.beginPath(); g.moveTo(4,6); g.quadraticCurveTo(12,0,27,0.6); g.quadraticCurveTo(22,-1,18.6,1.4); g.quadraticCurveTo(15,2,12.4,7.4); g.quadraticCurveTo(8,4,4,6.4); g.fill();
      [[[2,0],[12,-8.6],[34,-11.4]],[[3,0],[13,-3],[27,0]],[[3,1],[9,3],[12.4,7]],[[3,0],[11,-1],[18.6,1.2]]].forEach(function (R,n) { bf(g,D.ink,R,n?0.9:1.5); bf(g,D.w,R,n?0.45:0.9); });
      bf(g,'#ffd89c',[[4,-1.6],[12,-9],[30,-11.4]],0.3); [[34,-11.4],[27,0.2],[12.4,7],[18.6,1.2]].forEach(function (q) { disc(g,D.ink,q[0],q[1],1.5); disc(g,D.g,q[0],q[1],0.9); });
      g.restore();
    }
    if (K.G) { K.G.soft(g,0,36,26,'#000000',0.3,0.3); K.G.glow(g,0,-1,14,D.g,0.5); }
    g.fillStyle=D.ink; g.fillRect(-4.4,-12,8.8,24); var bg=g.createLinearGradient(-3.4,0,3.4,0); bg.addColorStop(0,'#e89a58'); bg.addColorStop(0.5,D.w); bg.addColorStop(1,'#5c2410'); g.fillStyle=bg; g.fillRect(-3.2,-10.8,6.4,21.6); g.fillStyle='rgba(255,230,180,0.6)'; g.fillRect(-2.4,-10,1,20);
    bf(g,D.ink,[[-3,10],[-9,17]],1.3); bf(g,D.ink,[[3,10],[9,17]],1.3); bf(g,D.l,[[-3,10],[-9,17]],0.6); bf(g,D.l,[[3,10],[9,17]],0.6); dvCog(g,0,-1,8,t*5);
  } else if (p.part===1) {
    if (K.G) K.G.soft(g,0,34,24,'#000000',0.3,0.3);
    b(g,D.ink,-2,-21,4,34); var mg=g.createLinearGradient(-1.4,0,1.4,0); mg.addColorStop(0,D.y); mg.addColorStop(1,D.brass); g.fillStyle=mg; g.fillRect(-1.2,-20,2.4,31);
    for(i=0;i<3;i++) {      // 8.9.35 다시 그림: 나사처럼 감긴 천 날개가 돈다. 윗면은 밝은 천, 아랫면은 그늘, 테에는 나무 살
      var w=11+i*5, y=-15+i*8, ph=t*14+i*1.2, h=sin(ph)*w, fr=cos(ph);
      ell(g,0,y,w,4.4); g.lineWidth=2; g.strokeStyle=D.ink; g.stroke(); var sg2=g.createLinearGradient(-w,0,w,0); sg2.addColorStop(0,'#c8894c'); sg2.addColorStop(0.5+0.35*fr,'#fffdf0'); sg2.addColorStop(1,'#c8894c'); g.fillStyle=sg2; g.fill();
      g.fillStyle='rgba(120,64,24,0.45)'; g.beginPath(); g.ellipse(0,y+1.4,w*0.96,3,0,0,PI); g.fill();
      poly(g,'rgba(255,255,255,0.75)',[[-w*0.2+h*0.6,y-3.4],[h,y-5.4],[w*0.25+h*0.5,y-2.6],[h*0.7,y+0.6]]);
      bf(g,D.ink,[[-w,y],[w,y]],0.7); bf(g,D.w,[[h-1,y-4.6],[h+1,y+3]],0.9); disc(g,D.g,h,y-5,1.4);
    }
    if (K.G) K.G.glow(g,0,-22,7,D.y,0.8);
    dk(g,D.ink,D.w,0,10,10,4,2); b(g,D.g,-6,8,9,2);
  } else {
    // 8.9.37 다시 그림: 북 달린 수레. 둥글게 휜 붉은 북통 (밝은 쪽에서 그늘로), 엇갈린 흰 줄, 금빛 테, 가죽 북면, 번갈아 내려치는 두 북채와 퍼지는 소리 고리
    var dg, bt=t*16, hitq=Math.abs(sin(bt));
    if (K.G) K.G.soft(g,0,24,26,'#000000',0.3,0.3);
    dvRR(g,-18,6,36,7,2.4); g.lineJoin='round'; g.lineWidth=2; g.strokeStyle=D.ink; g.stroke(); dg=g.createLinearGradient(0,6,0,13); dg.addColorStop(0,'#e89a58'); dg.addColorStop(1,'#6c2c12'); g.fillStyle=dg; g.fill();
    g.beginPath(); g.moveTo(-15,-8); g.quadraticCurveTo(-17,2,-12,8); g.quadraticCurveTo(0,11.4,12,8); g.quadraticCurveTo(17,2,15,-8); g.closePath(); g.lineWidth=2.4; g.stroke(); dg=g.createLinearGradient(-15,0,15,0); dg.addColorStop(0,'#ff8068'); dg.addColorStop(0.4,'#c83038'); dg.addColorStop(1,'#5c0c1c'); g.fillStyle=dg; g.fill();
    bf(g,D.ink,[[-13,-5],[-8,8],[-3,-4],[2,9],[7,-4],[12,7]],1.5); bf(g,D.cl,[[-13,-5],[-8,8],[-3,-4],[2,9],[7,-4],[12,7]],0.7);
    bf(g,D.ink,[[-15.4,-6],[0,-2.4],[15.4,-6]],2.6); bf(g,D.g,[[-15,-6],[0,-2.4],[15,-6]],1.4);
    g.beginPath(); g.ellipse(0,-9,15.4,5,0,0,PI*2); g.lineWidth=2.2; g.strokeStyle=D.ink; g.stroke(); dg=g.createLinearGradient(0,-14,0,-4); dg.addColorStop(0,'#fffdf0'); dg.addColorStop(0.6,D.pap); dg.addColorStop(1,D.papD); g.fillStyle=dg; g.fill();
    g.strokeStyle=D.brass; g.lineWidth=0.8; g.beginPath(); g.ellipse(0,-9,12.6,3.8,0,0,PI*2); g.stroke();
    if (K.G && !V.calmN) K.G.ring(g,0,-9,4+10*(bt/PI%1),D.g,0.8*(1-bt/PI%1),{ w:1.4, sq:0.34 });
    for(s=-1;s<=1;s+=2) { var lf=V.calmN ? 0.4 : max(0,sin(bt+(s>0?0:PI/2)*2)), hx=s*5, hy=-10-lf*10; bf(g,D.ink,[[s*19,-25-lf*6],[hx,hy]],2.4); bf(g,D.l,[[s*19,-25-lf*6],[hx,hy]],1.2); disc(g,D.ink,hx,hy,2.6); disc(g,D.cl,hx,hy,1.7); }
    for(s=-1;s<=1;s+=2) dvCog(g,s*12,13,7,t*7);
  }
});
function dvFlower(g,x,y,z,t) {
  var D=DV;
  put(g,x,y,z,z,t,function () {
    for(var j=0;j<6;j++) {
      pk(g,D.ink,j%2 ? D.o : D.g,[[0,0],[5,-3],[10,-2],[11,0],[9,3],[5,3]],1.5);
      dvPx(g,D.y,5,-1,4,2); g.rotate(PI/3);
    }
    disc(g,D.cl,0,0,3);
  });
}
dvFX('bud', function (g,p,f,V,q) {
  var u=sg(p.t,0,0.32), v=sg(p.t,0.32,p.dur), x=p.drop+(p.dx-p.drop)*u, y=-29+(p.dy+29)*u*u;
  g.globalAlpha=min(1,f*12,1-v*v);
  if (!v) {
    if (!V.calmN) bf(g,DV.o,[[x-(p.dx-p.drop)*0.2,y-13*u],[x,y]],1.4);
    dk(g,DV.ink,DV.o,x,y,3,4,2); dvPx(g,DV.y,x-1,y-2,2,4);
  } else if (K.G) {      // 8.9.37 떨어진 불씨는 작은 불티로만 튄다 (꽃은 맞은 자리의 것 하나로: 꽃과 흰 별이 겹쳐 밝게 뭉쳤다)
    K.G.glow(g,x,y,7*(1-v)+1,DV.o,0.7*(1-v)); K.G.ring(g,x,y+2,2+9*out(v),DV.g,(1-v)*0.7,{ w:1.2, sq:0.6 });
  }
});
kind('dv_step', { L: 1, draw: function (g,p,f,time,V) { var w=V.vu[p.uid]; if (w && w.u && !w.u.dead) w.alpha=0.02+0.98*sg(f,0.45,0.75); } });
// 갈기를 한 장씩 벌리고 무릎을 굽힌 뒤, 가슴의 빗장이 좌우로 열린다.
dvFX('walk', function (g,p,f,V,q) {
  var w=V.vu[p.tid];
  if (!w || !w.u || w.u.dead || w.dying>=0) return;
  var D=DV,b=dvPx,i,s, gold=q.gold, t=V.calmN ? 0 : f*15, step=out(sg(f,0,0.56)), fold=sg(f,0.72,1);
  var bend=gold ? sg(f,0.26,0.46)*(1-fold) : 0, open=sg(f,0.36,0.51)*(1-fold), z=0.88+0.24*step-0.71*fold;
  var x=(1-step)*p.sx+step*(w.x-p.x)*16*q.s-(gold ? 24 : 38)*(1-fold);
  var y=p.sy*(1-step)+step*(w.y-p.y)*16+7+(gold ? 24 : 10)*(1-fold), mount=gold ? D.g : D.l;
  if (!V.lite && !V.calmN && f<0.36) for(i=0;i<8;i++) {
    var a=i*PI/4, r=out(f*3)*48;
    g.globalAlpha=1-f/0.36;
    put(g,p.sx-15+cos(a)*r,p.sy-10+sin(a)*r*0.7,1,1,a+f*4,function () {
      pk(g,D.w,D.pap,[[-6,-5],[6,-5],[4,1],[0,0],[-3,7]],1.5);
    });
  }
  var gr, up=V.calmN||!K.G ? 1 : K.G.back(K.G.u01(f/0.26)), rq=K.G ? K.G.u01(f/0.34) : 1;
  g.globalAlpha=min(1,f*13,(1-f)*7); g.translate(x,y); g.scale(z,z);
  disc(g,'rgba(32,16,28,.38)',-2,5,31,5);
  if (K.G && !V.calmN && rq<1) { K.G.pillar(g,-2,6,30,84*K.G.out(rq*2),D.y,0.55*(1-rq)); K.G.ring(g,-2,6,12+64*K.G.out(rq),D.g,(1-rq)*0.9,{ w:3, sq:0.4 }); K.G.lines(g,-2,-14,26,58,10,4,D.y,(1-rq)*0.5,0.9); g.globalAlpha=min(1,f*13,(1-f)*7); }      // 8.9.37 일어서는 순간: 종이에 납작하게 누워 있던 사자가 발밑에서부터 불쑥 솟는다. 금빛 기둥과 고리가 한 번
  g.scale(1,0.2+0.8*up);
  for(i=0;i<4;i++) {
    var near=i%2, angle=t+(near?PI:0)+(i>1?PI:0), dx=sin(angle)*5*(1-bend), lift=min(0,cos(angle))*5*(1-bend);
    g.save(); g.translate((i<2 ? -23 : 10)+near*8+dx, lift);
    // 8.9.37 다시 그림: 둥근 나무 다리 (밝은 쪽에서 그늘로), 놋쇠 무릎 못, 둥근 발
    g.lineJoin='round'; dvRR(g,-4,-16,9,19,3.4); g.lineWidth=2; g.strokeStyle=D.ink; g.stroke(); gr=g.createLinearGradient(-4,0,5,0); gr.addColorStop(0,near ? '#ffd08c' : '#d07838'); gr.addColorStop(1,near ? '#b86428' : '#6c2c12'); g.fillStyle=gr; g.fill();
    disc(g,D.ink,0.5,-8,3.2); disc(g,D.g,0.5,-8,2.2); disc(g,D.y,0,-8.6,0.9);
    dvRR(g,-5,0,13,6,2.6); g.lineWidth=2; g.stroke(); g.fillStyle=near ? D.pap : D.l; g.fill(); g.fillStyle='rgba(255,255,255,0.5)'; g.fillRect(-3,1,8,1);
    g.restore();
  }
  g.translate(0,bend*6-Math.abs(sin(t))*2);
  lim(g,D.ink,D.w,[[-24,-17],[-36,-23],[-36,-35+sin(t)*4]],1.4);
  dk(g,D.ink,mount,-36,-37+sin(t)*4,5,6,2); b(g,D.y,-38,-41+sin(t)*4,3,3);
  // 8.9.37 다시 그림: 통처럼 둥근 나무 몸. 밝은 등에서 그늘진 배로, 널 이음새, 못 박은 놋쇠 띠 둘
  dvRR(g,-30,-31,55,24,8); g.lineJoin='round'; g.lineWidth=2.6; g.strokeStyle=D.ink; g.stroke(); gr=g.createLinearGradient(0,-31,0,-7); gr.addColorStop(0,'#f4bc7c'); gr.addColorStop(0.45,'#c8703a'); gr.addColorStop(1,'#6c2c12'); g.fillStyle=gr; g.fill();
  g.save(); g.clip(); for(i=1;i<3;i++) { g.fillStyle='rgba(50,20,10,0.55)'; g.fillRect(-30,-31+i*8,55,1); g.fillStyle='rgba(255,224,170,0.35)'; g.fillRect(-30,-30+i*8,55,1); }
  [-9,15].forEach(function (bx) { gr=g.createLinearGradient(bx,0,bx+4,0); gr.addColorStop(0,D.y); gr.addColorStop(1,D.brass); g.fillStyle=D.ink; g.fillRect(bx-0.8,-31,5.6,24); g.fillStyle=gr; g.fillRect(bx,-31,4,24); [-26,-19,-12].forEach(function (ry) { disc(g,D.ink,bx+2,ry,1.3); disc(g,D.cl,bx+1.7,ry-0.3,0.7); }); });
  g.fillStyle='rgba(255,255,255,0.35)'; g.fillRect(-26,-29.4,46,1.4); g.restore();
  dvCog(g,-16,-19,13,t*0.34);
  if (!V.lite) dvCog(g,-2,-26,6,-t*0.74);
  if (K.G) { var rs=sg(f,0.04,0.4); K.G.glow(g,-16,-19,20,D.g,0.5*(1-rs)+0.15); if (rs>0 && rs<1) { if (!V.lite) K.G.sparks(g,-6,-24,rs,3,D.y,{ n:9, r:26, up:0.8, len:6, w:1.2 });      // 8.9.35 일어서는 순간: 맞물린 톱니에서 불티가 튀고 빛 한 줄이 몸을 훑는다
      g.save(); g.globalCompositeOperation='lighter'; g.globalAlpha*=0.55*sin(PI*rs); g.fillStyle='#fff6c0'; var bx2=-34+rs*64; pts(g,[[bx2-4,-32],[bx2+6,-32],[bx2-2,-7],[bx2-12,-7]]); g.fill(); g.restore(); } }
  g.save(); g.translate(25,-34+bend*2+sin(t)*1.6);
  for(i=0;i<12;i++) {
    g.save(); g.rotate(i*PI/6);
    g.translate(2*open,0);
    pk(g,D.ink,gold ? (i%2 ? D.y : D.g) : (i%2 ? D.l : D.w),[[9,-5],[20,-4],[24,0],[18,4],[9,5]],2.4);
    poly(g,gold ? D.l : D.brass,[[10,0],[23,0],[18,4],[10,5]]);
    b(g,gold ? W : D.pap,16,-3,4,1); g.restore();
  }
  for(s=-1;s<=1;s+=2) {
    dk(g,D.ink,mount,s*11,-12,5,5,2); disc(g,D.w,s*11,-12,3);
  }
  dvRR(g,-14,-13,28,25,8); g.lineWidth=2.4; g.strokeStyle=D.ink; g.stroke(); gr=g.createLinearGradient(0,-13,0,12); gr.addColorStop(0,'#ffe0a4'); gr.addColorStop(0.5,D.l); gr.addColorStop(1,'#b8642c'); g.fillStyle=gr; g.fill();      // 둥근 얼굴판과 밝은 주둥이
  g.fillStyle='rgba(255,255,255,0.45)'; g.beginPath(); g.ellipse(-3,-9,8,2,0,0,PI*2); g.fill(); g.fillStyle=D.pap; g.beginPath(); g.ellipse(0,6,9,5.4,0,0,PI*2); g.fill();
  for(s=-1;s<=1;s+=2) {
    b(g,D.ink,s*6-2,-5,4,5); b(g,gold ? D.shine : W,s*6-1,-5,2,2); if (K.G) { var lit2=sg(f,0.2,0.34); K.G.glow(g,s*6,-3.4,7*lit2+2*sin(t),gold ? D.shine : D.o,lit2); K.G.glow(g,s*6,-3.4,2.4*lit2,'#ffffff',lit2); }
    dk(g,D.ink,D.cl,s*4,6,5,4,1.7);
  }
  poly(g,D.ink,[[-4,1],[4,1],[0,6]]); g.restore();
  b(g,D.ink,-3,-23,18,16); b(g,D.o,0,-21,12,12); b(g,D.y,2,-19,8,8);
  for(s=-1;s<=1;s+=2) {
    var edge=2+s*(4+open*7);
    b(g,D.ink,edge,-23,8,16); b(g,mount,edge+1,-22,6,13); b(g,D.pap,edge+1,-22,6,2); b(g,D.w,edge+3,-16,2,2);
  }
  if (open) {
    dvFlower(g,6,-15,open*0.74,t*0.2);
    if (!V.calmN && !V.lite) for(i=-1;i<=1;i++) {
      var flight=sg(f,0.47,0.88);
      if (flight>0 && flight<1) dvFlower(g,6+i*flight*44,-15+flight*(20-i*4)-sin(flight*PI)*9,sin(PI*flight)*(gold ? 0.6 : 0.42),t*0.4);
    }
  }
});
// 8.9.34 이 영웅의 바닥과 불씨 꽃: 겨눈 자리에 양피지 한 장이 펼쳐지고 먹선의 원과 눈금이 그려진다. 끝난 뒤에는 가장자리가 타들어 가며 재가 떠오른다. 불씨는 여섯 잎 꽃으로 핀다
kind('dv_sheet', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.35 끝나면 설계도가 화면 가득 펼쳐졌다가 가장자리부터 불이 먹어 들어온다
  var G = K.G, tr = p.track; if (!G || tr.cut) return; var el = f * p.dur, o = G.back(G.u01(el / 0.35)), ue = tr.end != null ? V.gclk - tr.end : -1, big = ue < 0 ? 0 : G.out(ue / 0.35), sc = 1 + big * (p.big ? 1.75 : 1.3), burn = ue < 0 ? 0 : G.u01((ue - 0.55) / 1.75), k = 1 - burn * 0.94, w = 46 * o * sc, h = 30 * sc, gr, i, b, dr = G.u01((el - 0.25) / 0.5), t = G.t(V, time), n = 30, P = [], jt = min(1, burn * 5), fo = G.u01((p.dur - el) / 0.4);
  if (burn >= 1 || !(w > 1)) return;
  for (i = 0; i < n; i++) { b = i / n * PI * 2; var cb = cos(b), sb = sin(b), r = k * (1 + (hs(i, 3) - 0.5) * (0.04 + 0.34 * jt) + 0.06 * jt * sin(b * 5 + t * 2)); P.push([(cb < 0 ? -1 : 1) * Math.pow(Math.abs(cb), 0.42) * w * r, (sb < 0 ? -1 : 1) * Math.pow(Math.abs(sb), 0.42) * h * r]); }
  g.save(); g.globalAlpha = fo; G.soft(g, x, y + 8, 80 * sc * k, '#000000', 0.35, 0.5); g.translate(x, y + 6); g.scale(1, 0.62);
  gr = g.createLinearGradient(-w, -h, w, h); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(0.5, DV.pap); gr.addColorStop(1, '#c89858');
  g.lineJoin = 'round'; pts(g, P); g.lineWidth = burn > 0 ? 5 : 2.4; g.strokeStyle = burn > 0 ? '#2c160a' : DV.ink; g.stroke(); g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.save(); g.scale(sc, sc); var w0 = 46 * o, h0 = 30;
  g.strokeStyle = 'rgba(90,50,24,0.75)'; g.lineWidth = 1 / sc + 0.4; g.beginPath(); g.arc(0, 0, h0 * 0.8, 0, PI * 2 * dr); g.stroke(); g.beginPath(); g.moveTo(-w0 * 0.9 * dr, 0); g.lineTo(w0 * 0.9 * dr, 0); g.moveTo(0, -h0 * 0.9 * dr); g.lineTo(0, h0 * 0.9 * dr); g.stroke();
  g.strokeRect(-h0 * 0.8, -h0 * 0.8, h0 * 1.6 * dr, h0 * 1.6);
  g.lineWidth = 0.7; for (i = 0; i < 12; i++) { if (i / 12 > dr) break; b = i / 12 * PI * 2; g.beginPath(); g.moveTo(cos(b) * h0 * 0.8, sin(b) * h0 * 0.8); g.lineTo(cos(b) * h0 * 0.92, sin(b) * h0 * 0.92); g.stroke(); }
  for (i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-w0 + 6, -h0 + 7 + i * 3.4); g.lineTo(-w0 + 6 + 16 * dr, -h0 + 7 + i * 3.4); g.moveTo(w0 - 6, h0 - 7 - i * 3.4); g.lineTo(w0 - 6 - 12 * dr, h0 - 7 - i * 3.4); g.stroke(); }
  g.restore();
  if (burn > 0) { gr = g.createRadialGradient(0, 0, w * k * 0.45, 0, 0, w * k * 1.05); gr.addColorStop(0, 'rgba(60,28,10,0)'); gr.addColorStop(1, 'rgba(40,18,6,0.85)'); g.fillStyle = gr; g.fillRect(-w * 1.2, -h * 1.2, w * 2.4, h * 2.4); }      // 그을려 가는 가장자리
  g.restore();
  if (burn > 0) { g.globalCompositeOperation = 'lighter'; pts(g, P); [[DV.o, 7, 0.3], [DV.o, 3, 0.9], [DV.y, 1.1, 1]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; g.globalAlpha = fo * m[2] * (0.7 + 0.3 * sin(t * 9)); g.stroke(); }); }
  g.restore(); g.globalAlpha = 1;
  if (burn > 0) { for (i = 0; i < n; i += 3) G.fire(g, x + P[i][0], y + 6 + P[i][1] * 0.62, 7, 10 + 8 * hs(i, 5), t, i, fo * 0.9); G.embers(g, x, y + 8, w * k * 2.2, 60, t, 5, DV.o, G.n(V, 16), fo); }
  g.globalAlpha = 1;
} });
kind('dv_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리들 (한 조각): 불씨가 여섯 잎 꽃으로 피었다 진다
  var G = K.G, Q = p.Q, j, i, L, px, py, b, o = G ? G.back(G.u01(f / 0.3)) : 0, a = 1 - sg(f, 0.5, 1), z = p.big ? 1.35 : 1; if (!G) return;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 2; g.save(); g.globalAlpha = 1; G.glow(g, px, py, 10 * z, DV.o, a * 0.4);
    g.translate(px, py); g.rotate(f * 1.2 + j); g.globalCompositeOperation = 'lighter';
    for (L = 0; L < 3; L++) { g.fillStyle = ['#c83010', DV.o, DV.y][L]; g.globalAlpha = a * [0.3, 0.42, 0.5][L]; var len = [11, 9, 5][L] * o * z, w = [4.2, 3, 1.5][L] * o * z;
      for (i = 0; i < 6; i++) { b = i * PI / 3; var cx = cos(b), cy = sin(b); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(cx * len * 0.5 - cy * w, cy * len * 0.5 + cx * w, cx * len, cy * len); g.quadraticCurveTo(cx * len * 0.5 + cy * w, cy * len * 0.5 - cx * w, 0, 0); g.fill(); } }
    g.restore(); g.globalAlpha = 1; if (!V.lite && j < 3) G.sparks(g, px, py, f, p.i * 7 + j, DV.y, { n: 4, r: 18, up: 0.7, len: 5, w: 1.1 }); }
  g.globalAlpha = 1;
} });
// 놋쇠 톱니바퀴 (한 번 구워 둔다)
function dvGear(n) { return b0.bake('dvCog' + n, 220, 220, function (q) { var i, gr; q.translate(110, 110); function sh(R) { q.beginPath(); for (i = 0; i < n; i++) { var b = i / n * PI * 2, w = PI / n; q.lineTo(cos(b - w * 0.62) * R * 0.86, sin(b - w * 0.62) * R * 0.86); q.lineTo(cos(b - w * 0.36) * R, sin(b - w * 0.36) * R); q.lineTo(cos(b + w * 0.36) * R, sin(b + w * 0.36) * R); q.lineTo(cos(b + w * 0.62) * R * 0.86, sin(b + w * 0.62) * R * 0.86); } q.closePath(); } q.lineJoin = 'round'; sh(102); q.lineWidth = 8; q.strokeStyle = DV.ink; q.stroke(); gr = q.createLinearGradient(-80, -80, 80, 80); gr.addColorStop(0, '#ffe898'); gr.addColorStop(0.4, '#d08c34'); gr.addColorStop(0.7, '#8c4c18'); gr.addColorStop(1, '#e0a04c'); q.fillStyle = gr; q.fill(); q.lineWidth = 5; q.strokeStyle = '#6c3810'; q.beginPath(); q.arc(0, 0, 76, 0, PI * 2); q.stroke(); q.globalCompositeOperation = 'destination-out'; for (i = 0; i < 5; i++) { var c = i * 1.2566; q.beginPath(); q.arc(0, 0, 66, c + 0.17, c + 1.08); q.arc(0, 0, 28, c + 0.95, c + 0.3, true); q.closePath(); q.fill(); } q.globalCompositeOperation = 'source-over'; q.lineWidth = 4; q.strokeStyle = DV.ink; for (i = 0; i < 5; i++) { c = i * 1.2566; q.beginPath(); q.arc(0, 0, 66, c + 0.17, c + 1.08); q.arc(0, 0, 28, c + 0.95, c + 0.3, true); q.closePath(); q.stroke(); } q.fillStyle = DV.ink; q.beginPath(); q.arc(0, 0, 16, 0, PI * 2); q.fill(); q.fillStyle = DV.y; q.beginPath(); q.arc(-1, -1, 11, 0, PI * 2); q.fill(); for (i = 0; i < 10; i++) { q.fillStyle = '#5c2c0c'; q.beginPath(); q.arc(cos(i * 0.628) * 81, sin(i * 0.628) * 81, 3, 0, PI * 2); q.fill(); } }); }
// 남는 자리: 커다란 설계도가 펼쳐지고, 원과 네모와 부챗살이 펜으로 긋듯 저절로 그려진다
kind('a2dv_plan', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = 1 - u01((el - p.dur + 1.4) / 1.4), un = X.ease(u01(el / 0.35)), i, j, Wd = 92 * un, Hh = 52, t = V.calmN ? 0 : G.t(V, time), gr; y += 9; g.save(); g.globalAlpha = a * 0.55 * u01(el / 0.25); g.fillStyle = '#281408'; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, 165, '#140a04', 1, 0.6); var E = []; for (i = 0; i <= 24; i++) E.push([x - Wd + Wd * 2 * i / 24, y - Hh - 2.4 * hs(i, 2)]); for (i = 24; i >= 0; i--) E.push([x - Wd + Wd * 2 * i / 24, y + Hh + 2.4 * hs(i, 4)]); gr = g.createLinearGradient(x - 90, 0, x + 90, 0); gr.addColorStop(0, '#d8a868'); gr.addColorStop(0.15, '#f8e0a8'); gr.addColorStop(0.6, '#ffecc0'); gr.addColorStop(1, '#d09c5c'); pk(g, DV.ink, gr, E, 4); [-1, 1].forEach(function (d) { var X0 = x + d * Wd; pk(g, DV.ink, '#c88c4c', [[X0 - 5, y - Hh - 5], [X0 + 5, y - Hh - 5], [X0 + 5, y + Hh + 5], [X0 - 5, y + Hh + 5]], 2.4); bf(g, '#ffe8b0', [[X0 - 2, y - Hh - 3], [X0 - 2, y + Hh + 3]], 1); });
  function ln(P, T, D, w, c) { var k = u01((el - T) / D), m = Math.ceil((P.length - 1) * k); if (k > 0) { bf(g, c || '#7c3c1c', P.slice(0, m + 1), w); if (k < 1) { var e = P[m]; G.glow(g, e[0], e[1], 9, DV.o, 0.9); pk(g, DV.ink, DV.cl, [[e[0], e[1]], [e[0] + 9, e[1] - 21], [e[0] + 15, e[1] - 18]], 1.4); } } } function el2(r, r2, b0a) { var Q = []; for (i = 0; i <= 48; i++) { var b = b0a + i / 48 * PI * 2; Q.push([x + cos(b) * r, y + sin(b) * r2]); } return Q; } if (un > 0.9) { ln(el2(78, 45, -PI / 2), 0.35, 0.5, 1.1); ln(el2(74, 42.5, 1), 0.5, 0.5, 0.45); var Sq = []; [[-60, -34], [60, -34], [60, 36], [-60, 36], [-60, -34]].forEach(function (o, k, A) { if (k) for (j = 1; j <= 8; j++) Sq.push([x + A[k - 1][0] + (o[0] - A[k - 1][0]) * j / 8, y + A[k - 1][1] + (o[1] - A[k - 1][1]) * j / 8]); else Sq.push([x + o[0], y + o[1]]); }); ln(Sq, 0.7, 0.5, 1); for (i = 0; i < 16; i++) { var b = i * 0.3927; ln([[x + cos(b) * 20, y + sin(b) * 11.6], [x + cos(b) * 48, y + sin(b) * 28], [x + cos(b) * 78, y + sin(b) * 45]], 0.9 + i * 0.03, 0.2, i % 4 ? 0.35 : 0.8); } ln(el2(20, 11.6, 0), 1, 0.3, 0.9); ln(el2(46, 26.7, 2), 1.1, 0.4, 0.5); for (i = 0; i < 24; i++) { var kx = x + (i % 2 ? 1 : -1) * (68 + 3 * hs(i, 5)), ky = y - 42 + (i >> 1) * 7.4, lw = 5 + 9 * hs(i, 7); if (el > 1.2 + i * 0.02) bf(g, '#a8683c', [[kx - lw * 0.5, ky], [kx, ky - 0.8], [kx + lw * 0.5, ky + 0.3]], 0.45); } var gl = u01((el - 1.3) / 0.3) * (0.55 + 0.25 * sin(t * 3)); if (gl > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * gl; bf(g, DV.o, el2(78, 45, 0), 1.3); bf(g, DV.o, Sq, 1); } } g.restore();
} });
// 끝내기: 하늘에서 놋쇠 톱니바퀴들이 내려와 맞물려 돌고, 나무와 천으로 만든 날틀이 날개를 퍼덕이며 가로지른다
kind('a2dv_works', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, A1 = dvGear(16), A2 = dvGear(11); if (!G || !A1 || !A2) return; var el = f * p.dur, S = b0.scr(V), off = X.ease(u01((el - p.dur + 0.7) / 0.7)), i, j, t = V.calmN ? 0 : el, top = S.top; g.save(); g.imageSmoothingEnabled = true; [[0.02, 20, 46, 1, A1, 16], [0.33, 2, 31.6, -1, A2, 11], [0.6, 24, 46, 1, A1, 16], [0.98, 12, 46, -1, A1, 16], [0.8, 50, 20, -1, A2, 11], [0.2, 46, 20, -1, A2, 11]].forEach(function (m, k) { var u = G.back(u01((el - k * 0.07) / 0.4)), cy = top + m[1] - (1 - u) * 110 - off * 130, cx = S.x + S.w * m[0], R = m[2]; if (el < k * 0.07) return; g.save(); g.translate(cx, cy); g.rotate(m[3] * t * 20 / m[5] + k * 0.3); g.drawImage(m[4], -R * 1.08, -R * 1.08, R * 2.16, R * 2.16); g.restore(); if (!V.lite && sin(t * 9 + k * 2) > 0.8) G.sparks(g, cx + R * 0.8, cy + R * 0.5, (el * 2.2 + k * 0.3) % 1, k + Math.floor(el * 2), DV.y, { n: 5, r: 20, up: 0.4, len: 5 }); });
  for (i = 0; i < (V.lite ? 1 : 3); i++) { var u2 = (el - 0.5 - i * 0.55) / 1.5; if (u2 <= 0 || u2 >= 1) continue; var s = i % 2 ? -p.s : p.s, px = x - s * (S.w * 0.5 + 40) + s * (S.w + 80) * u2, py = y - 76 - i * 14 - 14 * sin(u2 * 6), fl = V.calmN ? 0.3 : sin(el * 13 + i); g.save(); g.translate(px, py); g.scale(s * 0.85, 0.85); g.rotate(-0.08 + 0.06 * cos(u2 * 6)); [[-1, 0.62], [1, 1]].forEach(function (w) { var h = -fl * 17 * (w[0] > 0 ? 1 : 0.8) - 5, Q = [[8, -2], [2, h], [-9, h * 1.5 + w[0] * 3], [-15, h * 1.15 + 9], [-10, h * 0.6 + 5], [-15, 2]]; pk(g, DV.ink, w[0] > 0 ? DV.pap : DV.papD, Q, 2); bf(g, DV.w, [[6, -1], [-9, h * 1.5 + w[0] * 3]], 0.8); bf(g, DV.w, [[3, -1], [-14, h * 1.15 + 8]], 0.6); }); pk(g, DV.ink, DV.w, [[15, 0], [7, -4], [-13, -2], [-24, -6], [-21, 1], [-24, 6], [-13, 4], [7, 4]], 2); bf(g, DV.l, [[12, -1], [-12, 0]], 0.9); disc(g, DV.ink, 7, -4.6, 3); disc(g, DV.l, 7, -4.8, 2); g.restore(); } g.restore(); g.globalAlpha = 1;
} });
two('davinci', function (id, big, B) { reg(id, big, { motion: big ? '공책의 그림들을 차례로 일으키기' : '허공에 사자를 그려 걸어 나오게 하기',
  cancel: function (c) { if (c.dv) c.dv.cancel=true; if (c.dvT) c.dvT.cut = true; e5cut(c); },
  cast: function (c) {
    con(c);
    var e=B[B.length-1], q=c.dv={ s:c.s0, gold:big, ox:(c.ux-c.cx)*16*c.s0, oy:(c.uy-c.cy)*16 };
    // 앞서 부른 사자가 남아 있어도 이번에 나온 사자에게만 그림을 잇는다.
    q.pet=big ? 'dv_lion2' : 'dv_lion';
    q.prev=Object.keys(c.V.vu);
    c.dim(e + (big ? 0.8 : 0.15),0.8).castPose(DV.y).sfx('open');
    // 8.9.32 잔손질: 불씨가 떨어질 자리에 금빛 고리가 먼저 켜지고, 불씨마다 작은 불꽃이 핀다. 사자가 걸어 나오면 금빛 고리가 퍼지고 그을린 바닥이 천천히 식는다
    K.G.buzz(c, 16); c.dvT = { }; e5fx(c, 'dv_sheet', { x: c.cx, y: c.cy, track: c.dvT, dur: e + 2.6 });
    if (big) c.fx('dv_book',{ x:c.ux,y:c.uy,seq:q,dur:B[2]+0.22 });
    q.px=big ? c.cx : c.ux+c.s0*1.6; q.py=big ? c.cy : c.uy;
    var delay=big ? B[2]+0.06 : 0;
    c.fx('dv_draw',{ L:0,x:q.px,y:q.py,seq:q,d:delay,go:(e-delay)*0.72,dur:e-delay+0.09 });
    c.at(max(0,B[0]-0.7),function () { if (!q.cancel) c.sfx('wind'); });
    B.slice(0,big ? 3 : 2).forEach(function (t,k) {
      var drop=big ? 0 : k*20-10, n=c.lite ? 2 : big ? 4 : 3;
      if (big || !k) c.fx('dv_wing',{ x:c.cx,y:c.cy,seq:q,d:t-0.51,part:big ? k : 0,drop:drop,dur:big ? 0.54 : 1.08 });
      for(var i=0;i<n;i++) c.fx('dv_bud',{ x:c.cx,y:c.cy,seq:q,d:t-0.32,drop:drop,dx:(i-(n-1)/2)*15,dy:((i+k)%2)*17-6,dur:0.62 });
    });
  },
  beat: function (c, i, L) {
    var q=c.dv;
    if (L && q) c.at(0.06,function () {
      if (q.cancel) return;
      var P=null;
      Object.keys(c.V.vu).some(function (k) {
        var u=c.V.vu[k].u;
        if (!u || u.pet!==q.pet || u.owner!==c.u.id || u.dead || q.prev.indexOf(k)>=0) return false;
        P=u; return true;
      });
      if (!P) return;
      var x=P.x, y=P.y;
      c.fx('dv_walk',{ L:0,x:x,y:y,seq:q,tid:P.id,sx:(q.px-x)*16*q.s,sy:(q.py-y)*16,dur:1.3 });
    });
    c.boom(L ? 'open' : 'emberPop').shake(L ? 0.24 : 0.18).stop(L ? 0.05 : 0.02).light(c.cx, c.cy, 40, DV.o, 0.6, 0.3); c.hits(function (x, y) { bits(c, x, y, [DV.y, DV.o, DV.pap], 3); }, 6); var Q = e5Q(c); if (Q.length) e5fx(c, 'dv_bloom', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.7 : 0.5 }); K.G.buzz(c, L ? [80, 40, 150] : 24);
    if (L) { e5fx(c, 'a2dv_plan', { lo: !big, x: c.cx, y: c.cy, dur: 3.8 }); e5fx(c, 'a2dv_works', { x: c.cx, y: c.cy, s: c.s0, dur: 3.3 }); [0.45, 0.8, 1.15, 1.5].forEach(function (t) { c.at(t, function (c2) { if (c.e5Cut) return; c2.sfx('tellTick'); K.G.buzz(c2, 12); }); });
      e5fx(c, 'dv_gear', { x: c.cx, y: c.cy, big: big, dur: big ? 1.6 : 1.4 }); if (c.dvT) c.dvT.end = c.V.gclk; e5end(c, DV.g, 0.2); }
    if (L && big) { c.flash(DV.y, 0.07).sfx('shieldUp'); pals(c, 6).forEach(function (q) { c.burst(q[0], q[1], [DV.y, DV.g], 5, { spd: 30, up: 60, grav: -12, life: 0.8, size: 2.2 }); }); } } }); });

// ───────── 영우 ─────────
var YW = { ink: '#102c48', b: '#3c80c8', l: '#80c0f8', w: '#f0faff', sea: '#50a8e0', star: '#fff4b0' };
// 8.9.34 다시 그림: 주인공은 고래다. 등은 깊은 파랑에서 밝은 물빛으로 둥글게, 배는 흰 주름, 젖은 등의 윤과 물기 어린 눈. 꼬리와 지느러미도 같은 명암
function ywGrad(g, y0, y1) { var q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#8cd0ff'); q.addColorStop(0.35, '#4890d8'); q.addColorStop(1, '#1c4488'); return q; }
function whaleb(g, t) {      // 솟아오르는 고래 (머리가 +x)
  g.lineJoin = 'round';
  function fin(C, lw) { g.lineWidth = lw || 3; g.strokeStyle = YW.ink; g.stroke(); g.fillStyle = C; g.fill(); }
  pts(g, [[-46, -4], [-66, -20 + sin(t) * 4], [-62, -4], [-70, 9 + sin(t) * 4], [-46, 5]]); fin(ywGrad(g, -20, 9), 2.8); bf(g, '#a8dcff', [[-50, -5], [-63, -16 + sin(t) * 4]], 0.8);
  g.beginPath(); g.moveTo(-50, 0); g.bezierCurveTo(-24, -24, 26, -26, 46, -8); g.bezierCurveTo(54, 2, 46, 15, 30, 17); g.bezierCurveTo(2, 22, -26, 12, -50, 0); g.closePath(); fin(ywGrad(g, -22, 18), 3.2);
  g.beginPath(); g.moveTo(47, 1); g.bezierCurveTo(42, 16, 12, 21, -14, 13); g.bezierCurveTo(10, 11, 30, 8, 47, 1); g.closePath(); var q = g.createLinearGradient(0, 2, 0, 20); q.addColorStop(0, '#ffffff'); q.addColorStop(1, '#b8d4ec'); g.fillStyle = q; g.fill();
  for (var i = 0; i < 5; i++) bf(g, '#7ca8d0', [[6 + i * 7.4, 10.4 - i * 0.8], [2 + i * 7.4, 16.4 - i * 0.9]], 0.55);
  pts(g, [[8, 10], [-6, 29], [-14, 27], [-4, 11]]); fin(ywGrad(g, 10, 29), 2.2);
  g.save(); g.globalAlpha *= 0.55; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(2, -15.4, 24, 2.6, -0.06, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(-30, -8, 8, 1.6, -0.5, 0, PI * 2); g.fill(); g.restore();
  disc(g, YW.ink, 32, -3, 3.6); disc(g, '#ffffff', 32, -3, 2.8); disc(g, YW.ink, 33, -2.6, 1.7); disc(g, '#ffffff', 33.6, -3.4, 0.6); bf(g, YW.ink, [[38, 6], [44, 3.4]], 0.7);
}
kind('yw_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅이 깊은 물이 된다: 가운데가 깊고 가장자리는 옅은 물빛, 잔물결과 햇빛 무늬, 지나가는 고래의 그림자. 솟은 뒤에는 젖은 자국이 천천히 마른다
  var G = K.G; if (!G) return; var el = f * p.dur, o = X.ease(sg(el, 0, 0.4)), a = min(1, (p.dur - el) / 1.2), i, k, t = G.t(V, time), R = p.r * o, gr, u = sg(el, 0.1, p.go), r;
  if (!(R > 1)) return; g.save(); g.globalAlpha = a; g.translate(x, y + 5); g.scale(1, 0.62);
  gr = g.createRadialGradient(0, 0, R * 0.1, 0, 0, R); gr.addColorStop(0, 'rgba(12,44,96,0.9)'); gr.addColorStop(0.6, 'rgba(36,104,176,0.8)'); gr.addColorStop(0.88, 'rgba(96,184,232,0.6)'); gr.addColorStop(1, 'rgba(160,224,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill();
  g.save(); g.globalAlpha = a * 0.55; g.translate(p.s * (-70 + u * 74), 2); g.scale(p.s * p.z, p.z); g.fillStyle = '#081c40'; g.beginPath(); g.ellipse(0, 0, 46, 24, 0, 0, PI * 2); g.fill(); pts(g, [[-40, 0], [-68, -22], [-60, 0], [-68, 22]]); g.fill(); g.restore();
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (k = 0; k < 4; k++) { r = R * ((k / 4 + t * 0.18) % 1); g.strokeStyle = '#d8f4ff'; g.lineWidth = 1.3; g.globalAlpha = a * 0.8 * (1 - r / R); g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.stroke(); }
  for (i = 0; i < (V.lite ? 5 : 10); i++) { var b = hs(i, 2) * PI * 2, d = R * (0.15 + 0.75 * hs(i, 4)), q = (t * 0.6 + hs(i, 6)) % 1; g.strokeStyle = '#a8e8ff'; g.lineWidth = 1; g.globalAlpha = a * 0.7 * sin(PI * q); g.beginPath(); g.arc(cos(b) * d, sin(b) * d, 4 + 3 * hs(i, 8), b, b + 2.2); g.stroke(); }
  g.restore(); g.globalAlpha = 1;
} });
// 맞은 자리들 (한 조각이 모두 그린다): 물방울이 별처럼 튀고 작은 물 고리가 퍼진다
kind('yw_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, i, px, py, b, d; if (!G) return; g.save();
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 6; g.globalAlpha = 1; G.ring(g, px, py, 3 + out(f) * (p.big ? 17 : 12), YW.l, (1 - f) * 0.9, { w: 1.8 });
    for (i = 0; i < 5; i++) { b = -PI * (0.1 + i * 0.2); d = (p.big ? 15 : 10) * out(f); var qx = px + cos(b) * d, qy = py + sin(b) * d * 1.6 * sin(PI * min(1, f * 1.2 + 0.12)); g.globalAlpha = 1 - f * f; disc(g, YW.ink, qx, qy, 2.5); disc(g, i % 2 ? YW.star : '#a8e0ff', qx, qy, 1.8); disc(g, '#ffffff', qx - 0.5, qy - 0.6, 0.6); }
    g.globalAlpha = 1; if (f < 0.5) G.flare(g, px, py - 6, 7 * (1 - f / 0.5) + 1, YW.star, 1 - f / 0.5, j); }
  g.restore(); g.globalAlpha = 1;
} });
kind('yw_jump', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에서 솟아 크게 휘어 넘고 다시 땅으로. 물방울이 별처럼 빛난다
  var u = f, W0 = p.w, i, ang = PI * u, X1 = x - p.s * cos(ang) * W0, Y1 = y + 8 - sin(ang) * p.h, r = -0.95 + 1.9 * u, a = min(1, f * 12) * min(1, (1 - f) * 12); g.save(); g.beginPath(); g.rect(x - 220, y - 260, 440, 260 + 10); g.clip(); put(g, X1, Y1, p.s * p.z, p.z, r, function () { g.globalAlpha = 1; whaleb(g, V.calmN ? 0 : f * 12); }); g.restore(); [[-W0, sg(f, 0, 0.5)], [W0, sg(f, 0.55, 1)]].forEach(function (q) { if (!q[1] || q[1] >= 1) return; for (i = 0; i < 9; i++) { var b = -PI * (0.08 + i * 0.105), d = (12 + hs(i, 3) * 16) * p.z; g.globalAlpha = 1 - q[1]; bf(g, YW.sea, [[x + p.s * q[0] + cos(b) * 8, y + 9], [x + p.s * q[0] + cos(b) * d * (0.6 + q[1]), y + 9 + sin(b) * d * 1.9 * sin(PI * min(1, q[1] * 1.2 + 0.1))]], function (v) { return 4.4 * (1 - v); }); } }); for (i = 0; i < 10; i++) { g.globalAlpha = a * sg(f, 0.15, 0.4); var c = PI * max(0, u - 0.05 - i * 0.03); star4(g, i % 2 ? YW.star : YW.w, x - p.s * cos(c) * W0 + (hs(i, 5) - 0.5) * 18, y + 12 - sin(c) * p.h * 0.9 + (hs(i, 7) - 0.5) * 18, 4); } g.globalAlpha = 1;
} });
kind('yw_tail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꼬리가 먼저 솟아 물기둥을 세운다
  var u = X.ease(sg(f, 0, 0.36)), dn = X.ease(sg(f, 0.6, 1)), h = (u - dn) * 62, i; g.save(); g.beginPath(); g.rect(x - 100, y - 200, 200, 210); g.clip(); put(g, x, y + 62 - h, 1, 1, sin(f * 5) * 0.08, function () { g.globalAlpha = 1; pk(g, YW.ink, ywGrad(g, -40, 6), [[-9, 6], [-7, -40], [7, -40], [10, 6]], 3); pk(g, YW.ink, ywGrad(g, -63, -37), [[0, -37], [-15, -46], [-42, -48], [-31, -63], [-9, -58], [0, -49], [9, -58], [31, -63], [42, -48], [15, -46]], 3); bf(g, '#c8ecff', [[-31, -59], [-9, -54], [0, -46], [9, -54], [31, -59]], 1); g.fillStyle = 'rgba(255,255,255,0.45)'; g.fillRect(-4.6, -36, 2, 38); }); g.restore(); for (i = 0; i < 8; i++) { var b = -PI * (0.1 + i * 0.114); g.globalAlpha = 1 - f; bf(g, YW.sea, [[x + cos(b) * 13, y + 9], [x + cos(b) * 36 * u, y + 9 + sin(b) * 58 * sin(PI * min(1, f * 1.3))]], function (v) { return 5 * (1 - v); }); } g.globalAlpha = 1;
} });
kind('yw_think', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 관자놀이를 짚은 손끝과 반짝 떠오르는 생각
  var a = min(1, f * 7) * min(1, (1 - f) * 6), i, on = sg(f, 0.62, 0.72); for (i = 0; i < 3; i++) { var u = X.ease(sg(f, i * 0.14, i * 0.14 + 0.2)); g.globalAlpha = a; dk(g, YW.ink, YW.w, x + p.s * (9 + i * 5), y - 22 - i * 8, (2 + i * 1.6) * u, (2 + i * 1.4) * u, 1.6); } var o = X.ease(sg(f, 0.4, 0.6)); put(g, x + p.s * 26, y - 54, o, o, 0, function () { g.globalAlpha = a; g.fillStyle = YW.ink; puffs(g, [[-13, 2, 12], [0, -6, 14], [14, 1, 12], [2, 7, 11]]); g.fillStyle = YW.w; puffs(g, [[-13, 2, 10], [0, -6, 12], [14, 1, 10], [2, 7, 9]]); put(g, 0, 0, p.s * 0.28, 0.28, 0, function () { whaleb(g, 0); }); }); if (on) { g.globalAlpha = a; star4(g, YW.star, x + p.s * 40, y - 70, 14 * on); } g.globalAlpha = 1;
} });
kind('yw_ring', { L: 0, draw: function (g, p, f, time, V, x, y) { var i; for (i = 0; i < 3; i++) { var u = sg(f, i * 0.16, i * 0.16 + 0.6); g.globalAlpha = 1 - u; g.strokeStyle = YW.w; g.lineWidth = 2.4 * (1 - u) + 0.3; ell(g, x, y + 7, 6 + u * 24, (6 + u * 24) * 0.55); if (u) g.stroke(); } g.globalAlpha = 1; } });
kind('yw_leap', { L: 1, draw: function (g, p, f, time, V, x, y) { p.s = 1; p.w = 24; p.h = 42; p.z = 0.62; if (!p.K) p.K = X.KINDS.yw_jump; p.K.draw(g, p, f, time, V, x, y); var w = V.vu[p.uid]; if (w) w.alpha = f > 0.05 && f < 0.9 ? 0.05 : 1; } });
// 남는 자리: 별로 된 밤하늘과 별바다. 하늘에 별을 이은 커다란 고래가 그려지고 꼬리를 천천히 젓는다
kind('a2yw_star', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), a = u01(el / 0.4) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = V.calmN ? 0.4 : el, i, j, gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); g.save(); g.globalAlpha = a; gr.addColorStop(0, '#060824'); gr.addColorStop(0.42, '#182c70'); gr.addColorStop(0.55, '#2050a0e8'); gr.addColorStop(1, '#0c2050d8'); g.fillStyle = gr; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); if (p.lo) G.soft(g, x, y + 7, 175, '#0c2050', 1, 0.6); else { for (i = 0; i < 60; i++) { g.globalAlpha = a * (0.35 + 0.65 * Math.abs(sin(t * 1.5 + i * 2))); star4(g, i % 5 ? '#e8f4ff' : '#ffe8a0', S.x + S.w * hs(i, 3), S.y + (y - 40 - S.y) * hs(i, 5), 0.9 + 1.7 * hs(i, 7)); } g.globalAlpha = a; var cx = S.x + S.w / 2 + sin(t * 0.5) * 6, cy = S.top + 48 + sin(t * 0.9) * 3, z = min(1, S.w / 150) * 0.98, tl = V.calmN ? 0 : sin(t * 2.2) * 7, s = p.s;
  var P, In, k, m; P = [[64, 0], [60, -14], [44, -24], [18, -25], [-8, -17], [-30, -6 + tl * 0.3], [-46, -9 + tl * 0.7], [-54, -25 + tl], [-58, -12 + tl], [-74, -16 + tl], [-56, 1 + tl * 0.7], [-38, 5 + tl * 0.3], [-14, 14], [10, 21], [36, 22], [56, 15], [64, 0]].map(function (o) { return [cx + s * o[0] * z, cy + o[1] * z]; }); In = [[[64, 2], [46, 6], [30, 3]], [[56, 13], [42, 15], [26, 12]], [[18, -25], [30, 3], [10, 21]], [[30, 3], [-8, -17]], [[14, 18], [4, 34], [-8, 33], [4, 20]]].map(function (L) { return L.map(function (o) { return [cx + s * o[0] * z, cy + o[1] * z]; }); }); k = u01((el - 0.3) / 1); m = Math.floor((P.length - 1) * k); g.globalAlpha = a * 0.3 * k; poly(g, '#58a8ff', P); g.globalAlpha = a; G.glow(g, cx, cy, 74, '#58a8ff', 0.4 * k, 0.6); bf(g, '#70c0ff', P.slice(0, m + 1), 1.3); bf(g, '#ffffff', P.slice(0, m + 1), 0.5); g.globalAlpha = a * u01((el - 1.1) / 0.3) * 0.7; In.forEach(function (L) { bf(g, '#a8d8ff', L, 0.5); }); g.globalAlpha = a; for (i = 0; i <= m; i++) { G.glow(g, P[i][0], P[i][1], 8, '#a8d8ff', 0.9); star4(g, '#ffffff', P[i][0], P[i][1], 3.4 + sin(t * 4 + i)); } if (k >= 1) { G.glow(g, cx + s * 44 * z, cy - 2 * z, 7, '#ffe890', 1); disc(g, '#fffbe0', cx + s * 44 * z, cy - 2 * z, 2); for (i = 0; i < 7; i++) { var q = (t * 0.7 + i / 7) % 1; g.globalAlpha = a * (1 - q); star4(g, '#c8ecff', cx + s * (34 + (i - 3) * 5 * q) * z, cy - 26 * z - 30 * q + 18 * q * q, 2.4); } }
  } g.globalAlpha = a; y += 7; G.glow(g, x, y, 110, '#40a0f0', 0.4, 0.58); for (j = 0; j < 5; j++) { var v = (t * 0.28 + j / 5) % 1; G.ring(g, x, y, 14 + 92 * v, '#a8e0ff', 0.8 * (1 - v) * a, { w: 1.9, sq: 0.58 }); } for (i = 0; i < 34; i++) { var b = i * 2.4, r = 100 * Math.sqrt((i + 1) / 34); g.globalAlpha = a * (0.4 + 0.6 * Math.abs(sin(t * 2 + i))); star4(g, i % 4 ? '#c8ecff' : '#ffe8a0', x + cos(b) * r, y + sin(b) * r * 0.58, 1.6 + 1.6 * hs(i, 9)); } if (!p.lo) b0.edge(g, S, a); g.restore();
} });
kind('a2yw_pod', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 빛나는 꼬마 고래들이 물방울처럼 떠올라 헤엄쳐 간다
  var G = K.G; if (!G) return; var el = f * p.dur, S = b0.scr(V), n = V.lite ? 3 : 7, i, j; g.save(); for (i = 0; i < n; i++) { var T = 0.5 + i * 0.28, u = (el - T) / 1.9; if (u <= 0 || u >= 1) continue; var s = i % 2 ? -p.s : p.s, b = i * 2.4 + 0.5, px = x + (cos(b) < 0 ? -1 : 1) * (58 + 18 * Math.abs(cos(b))) + s * 20 * u, py = y + 24 - (y - S.top - 6) * u * (0.55 + 0.45 * hs(i, 3)) + 7 * sin(u * 9 + i), z = 0.62 + 0.4 * hs(i, 4), tl = sin(el * 9 + i) * 3; g.globalAlpha = min(1, u * 5, (1 - u) * 4); G.glow(g, px, py, 22 * z, '#70c8ff', 0.55); b0.put(g, px, py, s * z, z, -0.25 + 0.2 * sin(u * 7), function () { pk(g, '#0c2460', '#58b0f0', [[17, 0], [13, -7], [4, -10], [-7, -7], [-15, -1], [-22, -6 + tl], [-20, tl], [-23, 5 + tl], [-14, 2], [-6, 6], [5, 8], [14, 5]], 2.2); poly(g, '#e8f8ff', [[16, 2], [5, 3], [-5, 4], [-3, 6], [5, 7.4], [13, 5]]); pk(g, '#0c2460', '#3c8cd0', [[4, 4], [-2, 12], [-4, 5]], 1.2); disc(g, '#0c2460', 11, -1.6, 1.5); disc(g, '#ffffff', 11.5, -2.1, 0.6); bf(g, '#c8f0ff', [[10, -6], [3, -8.4], [-5, -6]], 0.7); }); for (j = 0; j < 4; j++) { var q = (el * 1.4 + j * 0.25) % 1; G.ring(g, px - s * (12 + q * 15), py - q * 11, 1.3 + 1.6 * hs(i, j), '#d8f4ff', 1 - q, { w: 0.7, sq: 1, core: false }); } } g.restore(); g.globalAlpha = 1;
} });
function ywRoll() { return b0.bake('ywRoll', 120, 110, function (q) {      // 김밥 한 조각 (살짝 비스듬히 본다, 원점 60, 96)
  q.translate(60, 96); q.fillStyle = '#080c0c'; q.beginPath(); q.ellipse(0, -28, 47, 38, 0, 0, PI * 2); q.fill(); q.fillRect(-47, -46, 94, 20); q.beginPath(); q.ellipse(0, -46, 47, 38, 0, 0, PI * 2); q.fill(); q.fillStyle = '#1c3830'; q.beginPath(); q.ellipse(0, -46, 44, 35, 0, 0, PI * 2); q.fill(); q.fillStyle = '#fffdf4'; q.beginPath(); q.ellipse(0, -46, 39, 31, 0, 0, PI * 2); q.fill(); for (var i = 0; i < 34; i++) { var a = i * 2.4, r = 24 + 12 * hs(i, 3); q.fillStyle = i % 2 ? '#dcd8c4' : '#ffffff'; q.beginPath(); q.ellipse(cos(a) * r, -46 + sin(a) * r * 0.8, 4, 2.2, a, 0, PI * 2); q.fill(); } [['#ffd838', -12, -55, 9, 7], ['#f88838', 9, -57, 8, 6], ['#48a848', 15, -42, 8, 7], ['#f07080', -1, -38, 10, 6], ['#a86838', -16, -41, 7, 6]].forEach(function (o) { q.fillStyle = '#403020'; q.beginPath(); q.ellipse(o[1], o[2], o[3] + 1.8, o[4] + 1.8, 0, 0, PI * 2); q.fill(); q.fillStyle = o[0]; q.beginPath(); q.ellipse(o[1], o[2], o[3], o[4], 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff70'; q.beginPath(); q.ellipse(o[1] - 2, o[2] - 2, o[3] * 0.4, o[4] * 0.35, 0, 0, PI * 2); q.fill(); }); }); }
function ywDolph() { return b0.bake('ywDolph', 190, 120, function (q) {      // 뛰어오르는 돌고래 (오른쪽을 본다, 원점 95, 62)
  q.translate(95, 62); q.lineJoin = 'round'; function B() { q.beginPath(); q.moveTo(84, 12); q.quadraticCurveTo(66, -2, 58, -10); q.bezierCurveTo(40, -34, 8, -34, -8, -30); q.quadraticCurveTo(-14, -46, -30, -48); q.quadraticCurveTo(-24, -34, -28, -22); q.quadraticCurveTo(-52, -6, -66, 14); q.quadraticCurveTo(-88, 8, -90, 24); q.quadraticCurveTo(-74, 26, -68, 28); q.quadraticCurveTo(-74, 44, -60, 50); q.quadraticCurveTo(-56, 34, -52, 24); q.bezierCurveTo(-20, 18, 30, 26, 60, 16); q.quadraticCurveTo(76, 20, 84, 12); q.closePath(); } B(); q.lineWidth = 9; q.strokeStyle = '#0c2038'; q.stroke(); q.fillStyle = '#58a8e0'; q.fill(); q.save(); q.clip(); q.fillStyle = '#e8f8ff'; q.beginPath(); q.ellipse(20, 23, 62, 15, -0.04, 0, PI * 2); q.fill(); q.fillStyle = '#a8dcff'; q.beginPath(); q.ellipse(16, -25, 36, 5, 0.02, 0, PI * 2); q.fill(); q.restore(); q.fillStyle = '#3880b8'; q.strokeStyle = '#0c2038'; q.lineWidth = 4; q.beginPath(); q.moveTo(18, 12); q.quadraticCurveTo(10, 32, -8, 38); q.quadraticCurveTo(-4, 20, 2, 12); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#0c2038'; q.beginPath(); q.arc(52, -3, 4, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(53.4, -4.4, 1.5, 0, PI * 2); q.fill(); }); }
// 끝내기: 김밥 조각이 자로 잰 듯 똑같은 사이로 하나씩 놓여 동그라미를 이룬다. 각성은 안쪽에도 한 줄이 놓이고, 돌고래들이 그 위를 차례로 뛰어넘는다
kind('a2yw_lunch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = b0.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - G.io((t - p.dur + 1.2) / 1.2)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; var n = V.lite ? 10 : 16, I = b0.ring(x, y, n, 84, 51, -PI / 2).map(function (o) { return [o[0], o[1], o[2], 0]; }), end = 0.1 + n * 0.075 + 0.2; if (p.big) I = b0.ring(x, y, n, 106, 66, -PI / 2 + PI / n).map(function (o) { return [o[0], o[1], o[2], 1]; }).concat(I).sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalAlpha *= al; [[98, '#284860'], [95, '#f4f8ff'], [66, '#88b8e0'], [64, '#a8d0f0']].forEach(function (m) { var R = (m[0] + (p.big ? 22 : 0)) * G.out(t / 0.35); disc(g, m[1], x, y + (m[0] === 98 ? 2 : 0), R, R * 0.61); }); g.globalAlpha = al * 0.8; G.ring(g, x, y, 46, '#d8f0ff', 1, { w: 1.4, sq: 0.61 }); g.globalAlpha = al;
  I.forEach(function (o) { var k = o[2], T = 0.1 + k * 0.075 + o[3] * 0.25, u = (t - T) / 0.17, z = o[1] < y ? 0.26 : 0.24, wv = t > end ? Math.pow(max(0, cos(tm * 2.6 - k / n * PI * 2)), 12) : 0; if (u <= 0) return; var h = u < 1 ? -46 * (1 - u * u) : -7 * wv, sq = u > 1 ? 1 - 0.16 * Math.exp(-(u - 1) * 1.6) * cos((u - 1) * 6) : 1; G.shadow(g, o[0], o[1] + 1, 12, 0.35); b0.stamp(g, ywRoll(), o[0], o[1] + 4 + h, 60, 96, 0, z * (2 - sq), z * sq); if (u > 1 && u < 3) { star4(g, '#fff0a0', o[0] + 8, o[1] - 20, 7 * (1 - (u - 1) / 2)); } if (wv > 0.3) G.flare(g, o[0] - 4, o[1] - 20, 15 * wv, '#ffffff', wv, 0.4); });
  if (t > end && t < end + 0.6) G.ring(g, x, y, 20 + 92 * G.out((t - end) / 0.6), '#a8e0ff', 1 - (t - end) / 0.6, { w: 4, sq: 0.61 }); if (p.big) for (i = 0; i < (V.lite ? 2 : 4); i++) { var w = (t - 1 - i * 0.42) / 1.25; w = w < 0 ? -1 : w % 1.55; if (w < 0 || w > 1) continue; var d = i % 2 ? -1 : 1, hx = x + d * (-88 + 176 * w), hy = y - 20 + (i % 3) * 9 - 78 * sin(PI * w), ha = Math.atan2(-78 * PI * cos(PI * w), 176); b0.stamp(g, ywDolph(), hx, hy, 95, 62, ha * d, 0.3 * d, 0.3, min(1, w * 8, (1 - w) * 8)); if (w < 0.3) G.splash(g, x - d * 88, y - 14, 26, w / 0.3, i, '#b0ecff', 1); if (w > 0.78) G.splash(g, x + d * 88, y - 14, 30, (w - 0.78) / 0.22, i + 4, '#b0ecff', 1); for (j = 0; j < 6; j++) { var q = (w * 3 + j / 6) % 1; disc(g, '#d8f6ff', hx - d * 20 * q + 4 * (hs(j, i) - 0.5), hy + 24 * q, 2.2 * (1 - q) + 0.4); } } g.restore(); g.globalAlpha = 1;
} });
two('youngu', function (id, big, B) { reg(id, big, { motion: big ? '꼬리부터 솟는 큰 고래 부르기' : '생각에 잠겨 땅속 고래 부르기',
  cast: function (c) { con(c); var s = c.s0, e = B[B.length - 1]; c.dim(e + (big ? 1 : 0.15), 0.8).castPose(YW.l).sfx('wind').fx('yw_think', { x: c.o[0], y: c.o[1], s: s, dur: B[0] + 0.2 }); K.G.buzz(c, 16); e5fx(c, 'yw_sea', { x: c.cx, y: c.cy, r: big ? 78 : 54, s: s, z: big ? 1.5 : 0.9, go: B[0], dur: e + 2.6 }); c.at(B[0] - 0.1, function () { if (c.e5Cut) return; c.sfx('fallWhistle'); if (big) c.fx('yw_tail', { x: c.cx, y: c.cy, dur: 1 }); else c.fx('yw_jump', { x: c.cx, y: c.cy, s: s, w: 40, h: 66, z: 0.95, dur: 1.1 }); }); if (big) { c.at(e - 0.62, function () { if (c.e5Cut) return; c.sfx('charge').fx('yw_jump', { x: c.cx, y: c.cy, s: s, w: 58, h: 88, z: 1.7, dur: 1.3 }); }); [0.1, 0.34].forEach(function (t, k) { c.at(e + t, function () { if (c.e5Cut) return; c.fx('yw_jump', { x: c.cx - s * (2 + k), y: c.cy + 1.4 - k * 2.6, s: s, w: 20, h: 32, z: 0.42, dur: 0.8 }); }); }); } },
  cancel: e5cut,
  beat: function (c, i, L) {      // 8.9.32 잔손질: 솟는 순간 물 고리가 겹쳐 퍼지고 맞은 자리마다 물보라가 선다. 각성의 끝에는 물기둥이 화면 위까지 솟고, 젖은 바닥에 물빛이 남는다
    if (L) c.at(0.4, function (c2) { if (c.e5Cut) return; c2.sfx('tap'); e5fx(c, 'a2yw_lunch', { B: 1.6, x: c.cx, y: c.cy, big: big, dur: big ? 5 : 4.5 }); for (var q = 0; q < 8; q++) c2.at(b0.unw(0.27 + q * 0.15, 1.6), function (c3) { if (!c.e5Cut) { c3.sfx('tap'); K.G.buzz(c3, 12); } }); c2.at(b0.unw(1.5, 1.6), function (c3) { if (!c.e5Cut) { c3.sfx('cle_bell'); if (big) c3.sfx('water'); K.G.buzz(c3, 40); } }); }); if (L) { e5fx(c, 'a2yw_star', { lo: !big,  x: c.cx, y: c.cy, s: c.s0, dur: big ? 2.4 : 1.2 }); e5fx(c, 'a2yw_pod', { x: c.cx, y: c.cy, s: c.s0, dur: 3.4 }); c.at(0.9, function (c2) { if (!c.e5Cut) c2.sfx('heal'); }); }
    if (L) e5fx(c, 'yw_bow', { x: c.cx, y: c.cy, big: big, dur: big ? 1.8 : 1.5 });
    if (L) {  e5end(c, YW.b, big ? 0.28 : 0.22); }
    var Q = e5Q(c); if (Q.length) e5fx(c, 'yw_pop', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, big: L, dur: L ? 0.6 : 0.45 }); K.G.buzz(c, L ? [80, 40, 150] : 24);
    c.boom('water').shake(L ? (big ? 0.48 : 0.34) : 0.28).stop(L ? 0.07 : 0.04).light(c.cx, c.cy, 42, YW.l, 0.5, 0.4); c.hits(function (x, y) { bits(c, x, y, [YW.sea, YW.w, YW.star], 4, { spd: 70, up: 110, grav: 200, life: 0.7, size: 2.6 }); }, 7); } }); });
})();
