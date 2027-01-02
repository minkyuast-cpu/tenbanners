// 필살기 대개편 (sk2) 5번 몫 다섯째 묶음. 설계는 docs/sk2/design-5.json, 만드는 법은 docs/sk2/BUILD.md
//   선녀(북돋움) · 심청(살림) · 구미호(변신) · 팅커벨(진: 요정 가루) · 후크 선장(설치: 갑판 대포) · 요르(돌파)
//   · 아냐(살림: 땅콩) · 차현수(변신: 날개) · 박형석(분신: 다른 몸) · 이소룡(반격) · 지니(속임수: 소원 셋) · 라이너(변신: 갑옷 거인) · 클로로(속임수: 게이지 빼앗기)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function D(m, b, o) { var e = { t: 'dmg', m: m, b: b || 0 }; if (o) for (var k in o) e[k] = o[k]; return e; }
var MAG = { type: 'magic' }, MIX = { type: 'magic', stat: 'mix' };

// 지니의 소원: 셋 가운데 하나를 sim.rand() 로 뽑아 모든 아군에게 푼다 (셋의 값은 같게: 회복 20% · 보호막 30% · 게이지 10)
var WISH = [[{ t: 'heal', m: 0.2 }], [{ t: 'buff', s: 'shd', m: 0.3, dur: 10 }], [{ t: 'gauge', v: 10 }]];
K.state('gn_wish', { every: 0.05, tick: function (sim, u, st) {
  if (st.n) return; st.n = 1; var k = Math.min(2, Math.floor(sim.rand() * 3));
  u.gnK = k; u.gnAt = sim.t; sim.emit({ t: 'gnWish', id: u.id, k: k }); K.sub(sim, u, st.sid, u, { r: 99, aid: WISH[k] }); K.off(sim, u, 'gn_wish');
} });

// ───────── 선녀: 둥글게 날리는 오색 실과 날개옷 소매 ─────────
K.hero('seonnyeo', { arch: 'hymn', c: ['#f0a8d8', '#2a1424', '#fff0fa'],
  base: { name: '하늘 춤', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.4],
    eff: [D(1.6, 0, MAG), { t: 'buff', s: 'atk', p: -25, dur: 10 }, { t: 'heal', m: 0.8, to: 'ally', r: 2 }],
    desc: '날개옷 소매를 크게 펼치고 한 바퀴 돌면 오색 실이 둥글게 날린다. 둘레 2칸 적에게 마법 160%, 공격 −25% (10초). 둘레 2칸 아군은 회복.' },
  aw: { name: '날개옷', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.35, 0.7, 1.1],
    eff: [D(0.85, 0, MAG), D(0.85, 1, MAG), D(1.1, 2, MAG), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 2 }, { t: 'heal', m: 1.1, to: 'ally', r: 3, b: 2 }, { t: 'wAloft', n: 3, dur: 8, b: 2 }],
    desc: '세 바퀴 춤추며 오색 실을 휘감아 둘레 2칸 적에게 모두 마법 280%, 공격 −35% (12초). 둘레 3칸 아군을 더 크게 고치고, 가까운 아군 셋이 8초 동안 하늘을 난다.' } });

// ───────── 심청: 물결 위에 크게 핀 분홍 연꽃 ─────────
K.hero('simcheong', { arch: 'heal', c: ['#f8a8c0', '#2a1018', '#fff0f4'],
  base: { name: '공양미 삼백 석', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 1.2], wx: [{ k: 'self', hp: 0.2 }],
    eff: [{ t: 'heal', m: 0.66 }, { t: 'cleanse' }, { t: 'heal', m: 0.82, b: 1 }, { t: 'buff', s: 'quick', p: 15, dur: 10, b: 1 }],
    desc: '몸을 숙이면 발밑 물결 위에 분홍 연꽃이 크게 핀다. 모든 아군을 두 번, 점점 크게 고치고 상태 이상을 푼다. 행동 소모 −15% (10초). 쓸 때마다 내 체력이 최대 체력의 20% 준다.' },
  aw: { name: '연꽃으로 돌아오다', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.9, 1.25, 1.6, 1.95], wx: [{ k: 'self', hp: 0.12 }],
    eff: [{ t: 'heal', m: 0.42 }, { t: 'cleanse' }, { t: 'heal', m: 0.42, b: 1 }, { t: 'heal', m: 0.46, b: 2 }, { t: 'heal', m: 0.54, b: 3 }, { t: 'buff', s: 'quick', p: 25, dur: 12, b: 3 }],
    desc: '연꽃 봉오리가 물 위로 떠올라 0.9초 뒤 활짝 피며 모든 아군을 네 번 크게 고치고 상태 이상을 푼다. 행동 소모 −25% (12초). 내 체력이 12% 준다.' } });

// ───────── 구미호: 아홉 꼬리의 그림자와 푸른 구슬 ─────────
var DR35 = { type: 'magic', drain: 0.35 }, DR45 = { type: 'magic', drain: 0.45 };
K.hero('gumiho', { arch: 'form', c: ['#6ac8ff', '#1a1028', '#e8f4ff'],
  base: { name: '여우 구슬', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.4, 0.65, 1.0],
    eff: [D(0.5, 0, DR35), D(0.5, 1, DR35), D(0.84, 2, DR35), { t: 'buff', s: 'atk', p: -25, dur: 10, b: 2 }, { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'wForm', dur: 8, r: 1, k: 'gm9_form', hit: [D(0.12, 0, DR35)], to: 'self', b: 2 }],
    desc: '아홉 꼬리가 부채처럼 펼쳐지고 입에 문 푸른 구슬이 빛난다. 둘레 2칸을 세 번 홀려 모두 마법 160%, 준 피해의 35% 회복. 홀린 적 공격 −25%, 둔화 (10초). 8초 동안 평타가 둘레 1칸 꼬리 휘두르기가 된다.' },
  aw: { name: '천 년의 여우 구슬', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.3, 0.5, 0.7, 0.9, 1.2],
    eff: [D(0.37, 0, DR45), D(0.37, 1, DR45), D(0.37, 2, DR45), D(0.37, 3, DR45), D(1.0, 4, DR45), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 4 }, { t: 'status', s: 'slow', dur: 12, b: 4 }, { t: 'gauge', v: -30, b: 4 }, { t: 'wForm', dur: 10, r: 1, k: 'gm9_form', hit: [D(0.14, 0, DR45)], to: 'self', b: 4 }],
    desc: '천 년 묵은 구슬이 네 번 휘돌다 터진다. 둘레 2칸 모두 마법 215%, 준 피해의 45% 회복. 공격 −35%, 둔화 (12초), 게이지 30 깎기. 10초 동안 평타가 꼬리 휘두르기가 된다.' } });

// ───────── 팅커벨: 8자를 그리며 나는 빛과 금빛 가루 구름 ─────────
K.hero('tinker', { arch: 'field', c: ['#ffe86a', '#2a2410', '#fffbe0'],
  base: { name: '요정 가루', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'gust', beats: [0.35, 0.7, 1.05],
    eff: [D(0.617, 0), D(0.617, 1), D(0.802, 2), { t: 'status', s: 'mark', dur: 10, p: 25, b: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 2 }],
    desc: '작은 빛이 8자를 그리며 적 넷 사이를 날고, 지나간 자리에 금빛 가루가 깔린다. 세 차례 모두 170%, 표식 (10초, 피해 +25%). 가루를 밟은 둘레 3칸 아군 게이지 +20.' },
  aw: { name: '믿으면 난다', tg: 'multi', area: 'single', n: 4, fx: 'arrow', ic: 'gust', beats: [0.35, 0.7, 1.05, 1.4],
    eff: [D(0.67, 0), D(0.67, 1), D(0.67, 2), D(0.67, 3), { t: 'status', s: 'mark', dur: 12, p: 30, b: 3 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 3 }, { t: 'blink', b: 3 }],
    desc: '「믿으면 날 수 있어!」 빛이 네 번 날며 가루를 뿌리고 마지막에 가루가 터진다. 적 넷에게 모두 230%, 표식 (12초, 피해 +30%). 둘레 3칸 아군 게이지 +30. 나는 다른 자리로 옮긴다.' } });

// ───────── 후크 선장: 바퀴 달린 갑판 대포와 쇠갈고리 ─────────
K.pet('hk_cannon', { name: '갑판 대포', size: 1.2, base: 'm2_ballista', sprite: 'sk2_hk_cannon', rise: 'hk_fuse', still: 1, idle: 1, bare: 1, hp: 1.2, c: ['#3a3a40', '#140c06', '#ffb04a'],
  pulse: { every: 2.5, first: 0.8, r: 3, eff: [D(0.33, 0, { stat: 'atk', vs: 'curse', vx: 1.5 })], k: 'hk_smoke' } });
K.pet('hk_cannon2', { name: '갑판 대포', size: 1.35, base: 'm2_ballista', sprite: 'sk2_hk_cannon', rise: 'hk_fuse', still: 1, idle: 1, bare: 1, hp: 1.2, c: ['#3a3a40', '#140c06', '#ffb04a'],
  pulse: { every: 2.5, first: 0.8, r: 3, eff: [D(0.28, 0, { stat: 'atk', vs: 'curse', vx: 1.5 })], k: 'hk_smoke' } });
K.hero('captainhook', { arch: 'turret', c: ['#c8282a', '#1a0a0a', '#ffd0a0'],
  base: { name: '갈고리의 위협', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'volley', beats: [0.15, 1.0],
    eff: [D(0.7, 1, { stat: 'atk', vs: 'curse', vx: 1.5 }), { t: 'buff', s: 'atk', p: -25, dur: 10, b: 0 }, { t: 'buff', s: 'atk', p: -15, dur: 6, to: 'ally', r: 2, b: 1 }, { t: 'wPet', pet: 'hk_cannon', n: 1, dur: 6, k: 0.5, kh: 1, b: 0 }],
    desc: '「겁먹었나, 꼬마들!」 쇠갈고리를 번뜩이면 둘레 2칸 적 공격 −25% (10초). 갑판 대포 하나가 굴러 나와 6초 동안 쏜다. 첫 포 70%, 대포는 2.5초마다 33% (겁먹은 적에게 1.5배). 화약 연기에 둘레 2칸 아군 공격 −15% (6초).' },
  aw: { name: '졸리 로저의 대포', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'volley', beats: [0.15, 0.8],
    eff: [D(0.6, 1, { stat: 'atk', vs: 'curse', vx: 1.5 }), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 0 }, { t: 'buff', s: 'atk', p: -10, dur: 5, to: 'ally', r: 2, b: 1 }, { t: 'wPet', pet: 'hk_cannon2', n: 3, dur: 8, k: 0.5, kh: 1, b: 0 }],
    desc: '해골 깃발이 오르고 갑판 대포 셋이 굴러 나온다. 둘레 2칸 적 공격 −35% (12초). 첫 포 60%, 대포 셋이 8초 동안 2.5초마다 28% (겁먹은 적 1.5배). 둘레 2칸 아군 공격 −10% (5초).' } });

// ───────── 요르: 적 사이를 꺾이며 지나가는 검은 치맛자락과 바늘 ─────────
K.hero('yor', { arch: 'dash', c: ['#e83a5a', '#0a0a10', '#ffd0d8'],
  base: { name: '손님 맞이', tg: 'multi', area: 'single', n: 3, fx: 'fist', ic: 'gust', beats: [0.25, 0.42, 0.58, 0.75],
    eff: [D(0.498, 0, MIX), D(0.498, 1, MIX), D(0.498, 2, MIX), D(0.846, 3, MIX), { t: 'buff', s: 'def', p: -20, dur: 8, b: 3 }, { t: 'blink', b: 3 }],
    desc: '검은 치맛자락이 적 셋 사이를 꺾이며 지나가고 바늘이 네 번 번뜩인다. 모두 200%, 방어 −20% (8초). 마지막 자리로 옮긴다.' },
  aw: { name: '가시 공주의 춤', tg: 'multi', area: 'single', n: 3, fx: 'fist', ic: 'gust', beats: [0.2, 0.35, 0.5, 0.65, 0.8, 1.15],
    eff: [D(0.52, 0, MIX), D(0.52, 1, MIX), D(0.52, 2, MIX), D(0.52, 3, MIX), D(0.52, 4, MIX), D(0.62, 5, MIX), { t: 'buff', s: 'def', p: -25, dur: 10, b: 5 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 5 }, { t: 'blink', b: 5 }],
    desc: '적 셋 둘레를 둥글게 돌며 다섯 번 찌르고, 마지막에 붉은 장미 꽃잎이 흩날린다. 모두 275%, 방어 −25% (10초). 둘레 3칸 아군 게이지 +20.' } });

// ───────── 아냐: 아군마다 통통 튀어 가는 땅콩 ─────────
K.hero('anya', { arch: 'heal', c: ['#ff9ac8', '#2a1420', '#fff0f8'],
  base: { name: '와쿠와쿠', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.4, 1.0],
    eff: [{ t: 'heal', m: 0.85 }, { t: 'heal', m: 0.55, b: 1 }, { t: 'buff', s: 'def', p: 20, dur: 10, b: 1 }, { t: 'gauge', v: 20, b: 1 }],
    desc: '「와쿠와쿠!」 땅콩 봉지를 흔들면 아군마다 땅콩이 통통 튀어 가 머리 위에 작은 하트가 뜬다. 모두 두 번에 나눠 회복 (처음에 절반 넘게), 방어 +20% (10초), 게이지 +20.' },
  aw: { name: '땅콩 나눠 먹기', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.4, 0.9, 1.4],
    eff: [{ t: 'heal', m: 0.7 }, { t: 'cleanse' }, { t: 'heal', m: 0.6, b: 1 }, { t: 'heal', m: 0.6, b: 2 }, { t: 'buff', s: 'def', p: 25, dur: 12, b: 2 }, { t: 'gauge', v: 30, b: 2 }],
    desc: '땅콩을 세 번 나눠 던져 모든 아군을 크게 고치고 상태 이상을 푼다. 방어 +25% (12초), 게이지 +30. 「아냐, 땅콩 좋아!」' } });

// ───────── 차현수: 한쪽 팔에서 칼처럼 돋은 검은 날개 ─────────
K.hero('hyunsu', { arch: 'form', c: ['#3a3a4a', '#08080e', '#e0e0ff'],
  base: { name: '날개 창', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.35, 0.75],
    eff: [D(1.0, 0), D(1.4, 1), { t: 'knock', n: 2, b: 1 }, { t: 'gauge', v: -30, b: 1 }, { t: 'wForm', dur: 8, r: 1, k: 'hs_form', hit: [D(0.15, 0)], to: 'self', b: 1 }],
    desc: '한쪽 팔에서 검은 날개가 칼처럼 돋아 둘레 2칸을 두 번 휩쓴다. 모두 205%, 두 칸 밀기, 게이지 30 깎기. 8초 동안 평타가 둘레 1칸 날개 휩쓸기가 된다.' },
  aw: { name: '사람으로 남기', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.35, 0.55, 0.75, 1.3],
    eff: [D(0.55, 0), D(0.55, 1), D(0.55, 2), D(1.85, 3), { t: 'knock', n: 2, b: 3 }, { t: 'gauge', v: -45, b: 3 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 3 }, { t: 'wForm', dur: 10, r: 1, k: 'hs_form', hit: [D(0.18, 0)], to: 'self', b: 3 }],
    desc: '날개가 둘로 펼쳐져 네 번 휩쓴다. 둘레 2칸 모두 290%, 두 칸 밀기, 게이지 45 깎기. 둘레 3칸 아군 게이지 +25. 10초 동안 평타가 날개 휩쓸기가 된다.' } });

// ───────── 박형석: 작은 몸과 큰 그림자 몸이 거울처럼 같은 자세 ─────────
K.pet('hy_body', { name: '다른 몸', size: 1.2, base: 'm_sword', sprite: 'sk2_hy_body', rise: 'hy_rise', hp: 0.9, c: ['#5a5a6a', '#0a0a10', '#e0e0f0'] });
K.hero('hyungseok', { arch: 'clone', c: ['#8a8aa0', '#14141c', '#ffffff'],
  base: { name: '보고 배운 주먹', tg: 'multi', area: 'single', n: 5, fx: 'dark', ic: 'gust', beats: [0.3, 0.6],
    eff: [D(1.2, 0, MIX), D(0.36, 1, MIX), { t: 'status', s: 'slow', dur: 5, b: 1 }, { t: 'wPet', pet: 'hy_body', n: 1, dur: 6, k: 0.5, ka: 0.45, kh: 0.6, b: 0 }, { t: 'blink', b: 1 }],
    desc: '작은 몸 곁에 키 크고 어깨 넓은 그림자 몸이 같은 자세로 선다. 둘이 번갈아 적 다섯을 쳐 120%와 36%, 5초 둔화. 다른 몸은 6초 동안 남아 싸운다.' },
  aw: { name: '몸이 기억한다', tg: 'multi', area: 'single', n: 5, fx: 'dark', ic: 'gust', beats: [0.3, 0.6, 0.95],
    eff: [D(1.2, 0, MIX), D(0.4, 1, MIX), D(0.4, 2, MIX), { t: 'status', s: 'slow', dur: 7, b: 2 }, { t: 'gauge', v: -25, b: 2 }, { t: 'wPet', pet: 'hy_body', n: 1, dur: 8, k: 0.5, ka: 0.45, kh: 0.6, b: 0 }, { t: 'blink', b: 2 }],
    desc: '두 몸이 번갈아 적 다섯을 치고 마지막에 함께 친다. 120%, 40%, 함께 40%. 7초 둔화, 게이지 25 깎기. 다른 몸은 8초 동안 남아 싸운다.' } });

// ───────── 이소룡: 가볍게 세운 두 손 둘레를 도는 물결 고리 ─────────
K.hero('brucelee', { arch: 'counter', c: ['#ffd84a', '#1a1408', '#fff8e0'],
  base: { name: '물이 되어라', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.2, 0.32, 0.44, 0.56, 0.8],
    eff: [D(0.5, 0), D(0.5, 1), D(0.5, 2), D(0.5, 3), D(1.4, 4), { t: 'knock', n: 2, b: 4 }, { t: 'wDodge', n: 2, ctr: 0.6, dur: 8, to: 'self', b: 0 }],
    desc: '두 손을 가볍게 세우면 둘레에 물결 고리가 돈다. 적 하나에게 발차기 넷 (모두 200%), 짧은 주먹 140%, 두 칸 날려 보내기. 8초 동안 공격 둘을 물처럼 흘려 60%로 되친다.' },
  aw: { name: '용쟁호투', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.2, 0.4, 0.6, 0.8, 1.4],
    eff: [D(0.6, 0), D(0.6, 1), D(0.6, 2), D(0.6, 3), D(1.8, 4), { t: 'knock', n: 3, b: 4 }, { t: 'wDodge', n: 3, ctr: 0.8, dur: 10, to: 'self', b: 0 }],
    desc: '물결 고리가 두 겹이 되고 발차기 넷 (모두 240%), 0.6초 숨을 고른 짧은 주먹 180%, 세 칸 날려 보내기. 10초 동안 공격 셋을 흘려 80%로 되친다.' } });

// ───────── 지니: 램프에서 솟는 푸른 연기와 소원 셋 ─────────
K.hero('genie', { arch: 'trick', c: ['#4a9ae8', '#0a1a30', '#e0f0ff'],
  base: { name: '소원 셋', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 1.1],
    eff: [{ t: 'heal', m: 0.65 }, { t: 'cleanse' }, { t: 'heal', m: 0.65, b: 1 }, { t: 'gauge', v: 10, b: 1 }, { t: 'wState', s: 'gn_wish', dur: 0.3, to: 'self', b: 1 }],
    desc: '램프에서 푸른 연기가 솟아 둘레를 휘감는다. 모든 아군을 두 번 고쳐 마공의 130%, 상태 이상을 풀고 게이지 +10. 그리고 연기 속 세 그림 가운데 하나가 이루어진다: 샘물 (회복 20% 더), 방패 (보호막 30%), 번개 (게이지 +10 더).' },
  aw: { name: '나 같은 친구', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.95, 1.4],
    eff: [{ t: 'heal', m: 0.6 }, { t: 'cleanse' }, { t: 'heal', m: 0.6, b: 1 }, { t: 'heal', m: 0.6, b: 2 }, { t: 'gauge', v: 25, b: 2 }, { t: 'buff', s: 'shd', m: 0.4, dur: 10, b: 2 }, { t: 'wState', s: 'gn_wish', dur: 0.3, to: 'self', b: 2 }],
    desc: '「나 같은 친구 또 없지!」 모든 아군을 세 번 고쳐 마공의 180%, 상태 이상을 풀고 게이지 +25, 보호막 (마공의 40%). 세 그림 가운데 하나가 한 번 더 이루어진다.' } });

// ───────── 라이너: 번개 빛 속의 갑옷 거인 ─────────
K.hero('reiner', { arch: 'form', c: ['#e8d8a0', '#1a1810', '#fff8e0'],
  base: { name: '갑옷 거인', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.4, 0.65, 0.95],
    eff: [D(0.6, 0), D(0.6, 1), D(1.2, 2), { t: 'knock', n: 1, b: 2 }, { t: 'taunt', dur: 5, b: 2 }, { t: 'wForm', dur: 8, r: 1, k: 'rn_form', hit: [D(0.15, 0)], to: 'self', b: 2 }],
    desc: '번개가 떨어지고 그 빛 속에 갑옷 판이 덮인 거인의 몸이 선다 말입니다. 둘레 2칸 세 차례 모두 220%, 한 칸 밀기. 5초 동안 나를 노리게 한다. 8초 동안 평타가 어깨 들이받기가 된다.' },
  aw: { name: '단단한 갑옷', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.4, 0.6, 0.8, 1.35],
    eff: [D(0.6, 0), D(0.6, 1), D(0.6, 2), D(1.45, 3), { t: 'knock', n: 2, b: 3 }, { t: 'taunt', dur: 6, b: 3 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 3 }, { t: 'wForm', dur: 10, r: 1, k: 'rn_form', hit: [D(0.17, 0)], to: 'self', b: 3 }],
    desc: '갑옷 판이 두 겹으로 덮이고 네 번 들이받는다 말입니다. 둘레 2칸 모두 290%, 두 칸 밀기. 6초 도발, 내 방어 +30% (10초). 10초 동안 평타가 어깨 들이받기가 된다.' } });

// ───────── 클로로: 펼쳐진 검은 책과 빨려 드는 빛 ─────────
K.hero('chrollo', { arch: 'trick', c: ['#8a5ad8', '#0a0814', '#ece0ff'],
  base: { name: '훔친 한 장', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.4],
    eff: [D(2.9, 0, MAG), { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'gauge', v: -20 }, { t: 'gauge', v: 10, to: 'self' }, { t: 'blink' }],
    desc: '검은 책이 펼쳐져 책장이 빠르게 넘어가고, 3칸 안의 적 하나에게서 빛이 책으로 빨려 든다. 마법 290%, 공격 −30% (10초). 그 적의 필살 게이지를 20 깎아 절반을 내 것에 더한다. 나는 다른 자리로 옮긴다.' },
  aw: { name: '거미의 책', tg: 'enemy', rng: [1, 3], fx: 'dark', ic: 'mark', beats: [0.7, 1.25],
    eff: [D(1.9, 0, MAG), D(1.9, 1, MAG), { t: 'buff', s: 'atk', p: -35, dur: 12, b: 1 }, { t: 'gauge', v: -40, b: 1 }, { t: 'gauge', v: 20, to: 'self', b: 1 }, { t: 'blink', b: 1 }],
    desc: '거미 무늬 없는 검은 책이 크게 펼쳐지고 두 장을 연달아 찢는다. 3칸 안의 적 하나에게 모두 마법 380%, 공격 −35% (12초). 게이지 40을 깎아 절반을 내 것에. 나는 다른 자리로 옮긴다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, R = A.R, cap = A.cap, dot = A.dot, line = A.line;
  // 포신 위 쇠테와 포구의 놋쇠 고리, 바퀴살이 작은 크기에서도 따로 읽히게 한다.
  A.add('sk2_hk_cannon', { g: 'pet', rim: '#ffad49', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([12, 60, 24, 54, 44, 54, 52, 60]), '#3a2a1a', 1, 0.4); return; }
    var ink='#161222', gold='#ffb337', hi='#fff2ac', iron='#4d5a74', oak='#a03120';
    function r(x,y,w,h,c) { g.fillStyle=c; g.fillRect(x,y,w,h); }
    g.translate(2,18); g.scale(3,3);
    r(2,8,14,4,ink); r(2,8,14,2,oak); r(3,8,11,1,gold);
    for(var i=5;i<15;i+=8) {
      r(i-2,9,4,5,ink); r(i-3,10,6,3,ink); r(i-2,10,4,3,'#79301d');
      r(i-2,10,4,1,'#ec853e'); r(i-1,9,2,5,'#cb6023'); r(i-1,11,2,1,hi);
    }
    g.translate(pose==='atk' ? -1 : 0,4); g.rotate(-0.18);
    r(0,0,19,5,ink); r(2,-1,16,7,ink); r(1,1,17,3,'#28314a');
    r(2,0,14,2,iron); r(3,0,12,1,'#a5d2df');
    for(i=4;i<17;i+=6){
      r(i,-1,3,7,ink); r(i,-1,2,6,'#b75d26'); r(i,0,2,3,gold); r(i,0,2,1,hi);
    }
    r(18,0,2,5,ink); r(18,1,1,3,'#080a17'); r(1,-1,2,1,gold); r(0,-2,2,1,step ? hi : '#f54b24');
  } });
  // 다른 몸: 키가 크고 어깨가 넓은 그림자 사람 (얼굴 없음)
  A.add('sk2_hy_body', { g: 'pet', rim: '#8a8aa0', draw: function (g, pose, step) {
    var C = '#3a3a48', C2 = '#5a5a6a', s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0;
    if (pose === 'die') { P(g, B([10, 60, 20, 54, 32, 52, 44, 54, 54, 60]), C, 1.4, 0.4); return; }
    A.lean(g, pose, 0.14, function () {
      P(g, cap(27, 42, 25 - s, 59, 3.6), C, 1.2, 0.5); P(g, cap(37, 42, 39 + s, 59, 3.6), C, 1.2, 0.5);
      P(g, V([16, 22, 48, 22, 42, 44, 22, 44]), C, 2.6, 1); P(g, V([20, 24, 44, 24, 40, 30, 24, 30]), C2, 0.6, 0.3);
      P(g, B([26, 18, 26, 8, 32, 4, 38, 8, 38, 18, 32, 21]), C, 2.2, 0.9);
      P(g, cap(18, 25, pose === 'atk' ? 6 : 12, pose === 'atk' ? 22 : 40, 3.4), C, 1, 0.5); P(g, cap(46, 25, pose === 'atk' ? 60 : 52, pose === 'atk' ? 22 : 40, 3.4), C, 1, 0.5);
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
function formKind(name, draw) { kind(name, { L: 1, draw: function (g, p, f, time, V, x, y) { var o = follow(V, p), a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.4), hit = p.hitT != null ? u01(1 - (p.t - p.hitT) / 0.2) : 0; draw(g, o[0], o[1], a, V && V.calmN ? 0 : time, p); } }); }

// ── 선녀: 둥글게 날리는 오색 실과 크게 펼친 날개옷 소매 ──
var snSilk = ['#ff6194','#ff964e','#ffe27b','#57f4bb','#69c1ff'];
function snGem(g, x, y, c) {
  x=Math.round(x); y=Math.round(y);
  g.fillStyle='#68244f'; g.fillRect(x-2,y-1,5,3); g.fillRect(x-1,y-2,3,5);
  g.fillStyle=c; g.fillRect(x-1,y,3,1); g.fillRect(x,y-1,1,3);
  g.fillStyle='#fffbd7'; g.fillRect(x,y,1,1);
}
// 소매 끝 금실이 한 바퀴를 마칠 때마다 박자를 받는다. 앞뒤가 뒤집히는 곳에서 안감이 보인다.
kind('sn_threads', { L: 0, ink: true, draw: function (g,p,f,time,V) {
  var a=p.a, M=DS.ultMotion, w=M.visibleCaster(V,a); if (!w) return;
  var low=M.compact(V), still=V.calmN, dt=V.gclk-a.since, b=a.n, B=a.beats, fin=b===B.length;
  var q=fin ? 1 : u01(dt/(B[b]-(B[b-1]||0))), t=V.gclk-a.at, e=fin ? out(dt/0.32) : 0;
  var z=still ? 1 : out((t-0.03)/0.31), turn=still ? 0 : TAU*(q-0.065*sin(TAU*q));
  var hit=b && !still ? sin(PI*u01(dt/0.25)) : 0, R=12+(21+3*b)*z+5*hit+6*e;
  var n=low ? 12 : 22, poly=M.pen.poly, i,j,s,r,h,u;
  g.translate(Math.round(w.x*16+8),Math.round(w.y*16+6));
  g.scale(p.dir,1);
  var alpha=u01(t*12)*(fin ? u01((0.86-dt)/0.42) : 1);
  for (s=0;s<2;s++) {
    var side=s ? -1 : 1, Xs=[], Ys=[], Wx=[], Wy=[];
    for (i=0;i<=n;i++) {
      u=i/n; h=turn+s*PI-u*(1.4+z*1.68);
      r=R*(1-0.31*u*u)+3*sin(2*h);
      Xs[i]=Math.round(cos(h)*r);
      Ys[i]=Math.round(sin(h)*r*0.68+4*sin(2*h)-3-e*9);
      var width=(1-u*u)*(4.3+2.5*cos(9*u+turn));
      Wx[i]=width*cos(h); Wy[i]=width*sin(h);
    }
    g.globalAlpha=alpha*(1-e*0.8);
    function strip(c,top,bot) {
      g.beginPath();
      for(i=0;i<=n;i++)g.lineTo(Xs[i]+Wx[i]*top,Ys[i]+Wy[i]*top);
      for(i=n;i>=0;i--)g.lineTo(Xs[i]+Wx[i]*bot,Ys[i]+Wy[i]*bot);
      g.fillStyle=c; g.fill();
    }
    strip('#512052',-1,1);
    strip(s ? '#6595f8' : '#ec4483',-0.82,0.8);
    strip(s ? '#83fce7' : '#ffadba',-0.82,0.15);
    strip('#fffae9',-0.8,-0.47);
    // 오색 실은 소매에서 한데 묶였다가 바깥쪽으로 갈라진다.
    for (j=s;j<5;j+=2) {
      g.beginPath();
      for (i=0;i<=n;i++) {
        u=i/n; h=turn+s*PI-u*3.8;
        r=R+(4+2*j+4*sin(7*u+j))*sin(PI*u);
        g.lineTo(cos(h)*r,sin(h)*r*0.68+4*sin(2*h)-3-e*9);
      }
      g.strokeStyle=snSilk[j]; g.lineWidth=1.35; g.stroke();
      if(!low) {
        u=still ? 0.4 : (j*0.2+t*0.9)%1;
        h=turn+s*PI-u*3.8; r=R+(4+2*j+4*sin(7*u+j))*sin(PI*u);
        g.fillStyle='#fffde2'; g.fillRect(Math.round(cos(h)*r)-1,Math.round(sin(h)*r*0.68+4*sin(2*h)-4-e*9),2,2);
      }
    }
    snGem(g,Xs[0],Ys[0],'#ffcc48');
    if(!low) snGem(g,Xs[2],Ys[2],snSilk[s*4]);
    if(!fin) continue;
    // 마지막엔 접힌 소매가 좌우로 펴지고 각성은 안쪽 색동까지 펼친다.
    var lift=still ? 1 : e, drop=still ? 0 : out((dt-0.35)/0.62);
    g.save(); g.scale(side*(0.32+0.68*lift),0.45+0.55*lift);
    g.globalAlpha=alpha*lift;
    g.rotate(0.28-0.24*lift+0.42*drop);
    for(j=0;j<(a.big ? 3 : 1);j++){
      g.save(); g.rotate(-0.22*j*lift);
      poly(g,'#68285a',[2,1,14,-10,26,-10,37,-15,44,-20,42,-9,34,-2,18,-4]);
      poly(g,snSilk[j*2],[4,0,14,-9,28,-9,42,-17,40,-9,33,-3,18,-5]);
      poly(g,'#fff5d5',[6,-2,14,-9,28,-9,42,-17,36,-10,27,-7,16,-8]);
      poly(g,'#fffdff',[24,-6,34,-7,40,-13,34,-4]);
      snGem(g,36,-9,'#ffc65a');
      g.restore();
    }
    g.restore();
  }
} });
// 한 번 고친 자리와 실제로 날고 있는 동료를 구별한다. 바뀐 가호가 예전 비단을 연장하지 않는다.
kind('sn_knot', { L: 1, ink: true, draw: function(g,p,f,time,V) {
  var w=V.vu[p.tid], still=V.calmN, t=V.gclk-p.at;
  if(p.a.cut||!w||w.gone||w.u.veil||w.u.dead)return;
  if(p.air&&(w.u._wAir!==p.air||V.sim.t>=p.air))return;
  g.translate(Math.round(w.x*16+8),Math.round(w.y*16+9));
  g.globalAlpha=p.air ? u01((p.air-V.sim.t)*4) : 1-f*f;
  for(var s=-1;s<=1;s+=2) {
    g.save();g.scale(s,1);
    if(p.air){
      var y=still ? 0 : Math.round(5*(1-out(t/0.42))+sin(t*6));
      g.translate(0,y); g.scale(0.81,1);
      DS.ultMotion.pen.poly(g,'#662558',[0,2,6,1,11,-5,10,0,7,3,2,4]);
      DS.ultMotion.pen.poly(g,'#ffb4d4',[1,2,6,1,10,-3,8,1,4,3]);
      g.fillStyle='#fffbd6'; g.fillRect(4,1,3,1); g.fillRect(7,-1,2,1);
    } else {
      var x=still ? 7 : Math.round(4+5*out(f));
      g.translate(x,still ? -2 : -Math.round((p.heal ? 11 : 6)*f));
      if(p.heal) {
        g.fillStyle='#08744c'; g.fillRect(-2,-1,5,3); g.fillRect(-1,-2,3,5);
        g.fillStyle='#87ffc1'; g.fillRect(-2,0,5,1); g.fillRect(0,-2,1,5);
        g.fillStyle='#fffde9'; g.fillRect(0,0,1,1);
      }
      else {
        g.fillStyle=p.big ? '#ffb473' : '#ff84c2';g.fillRect(-1,-2,2,5);
        g.fillStyle='#fff8bf';g.fillRect(-2,0,5,1);
      }
    }
    g.restore();
  }
} });
function snRead(c,ev,i) {
  var a=c.flight, beat=ev[i], V=c.V, hits=0, heals=0, cap=DS.ultMotion.compact(V) ? 4 : 8;
  function place(id,heal,air) {
    var w=V.vu[id];
    if (!w||w.gone||w.u.veil) return;
    c.fx('sn_knot',{tid:id,at:V.gclk,a:a,big:a.big,heal:heal,air:air,dur:air ? air-V.sim.t+0.25 : heal ? 0.72 : 0.28});
  }
  while (++i<ev.length) {
    var h=ev[i], w=V.vu[h.id];
    if (DS.ultMotion.beatBoundary(h.t)) break;
    if (h.t==='hit'&&h.by===a.id&&h.v>0&&beat.ids.indexOf(h.id)>=0&&hits++<cap) place(h.id,false);
    if (!beat.last) continue;
    if (h.t==='heal'&&h.v>0&&w&&w.u.side===c.u.side&&DS.fpDist(c.u,w.u)<=(a.big ? 3 : 2)&&heals++<cap) place(h.id,true);
    if (h.t==='wiMark'&&h.k==='aloft'&&h.id===a.id) {
      a.aloft=h.ids;
      h.ids.forEach(function(id){ var v=V.vu[id]; if(v&&v.u._wAir>V.sim.t)place(id,false,v.u._wAir); });
    }
  }
}
both('seonnyeo', function (big) {
  return { motion: big ? '세 바퀴 춤추며 오색 실 휘감기' : '날개옷 소매를 펼치고 한 바퀴 돌기',
    cast: function (c) {
      var B=c.S.beats, end=B[B.length-1];
      // 지면의 비단이 가려지지 않게 첫 매듭을 맺을 때만 어둡게 한다.
      open(c,'#f0a8d8',0.21,'holy');
      var a=DS.ultMotion.bindCast(c,'flight',snRead,{big:big,beats:B,n:0,since:c.V.gclk});
      c.fx('sn_threads',{x:c.ux,y:c.uy,a:a,dir:c.dx<0 ? -1 : 1,dur:end+1});
    },
    beat: function (c,i,L) {
      c.flight.n=i+1; c.flight.since=c.V.gclk;
      c.sfx(L ? 'holy' : 'swoosh').shake(0.08);
    },
    cancel: function(c) { DS.ultMotion.cancelCast(c); } };
});

// ── 심청: 발밑에서 번진 물에 연꽃이 떠오르고, 회복할 때마다 겹꽃이 벌어진다 ──
// 꽃받침을 축으로 돌리는 한 장. 끝은 희고 접힌 안쪽은 진한 다홍으로 남긴다.
function scPetal(g, angle, w, h, back) {
  g.save(); g.rotate(angle); g.scale(w, h);
  function facet(c, v) {
    g.fillStyle = c; g.beginPath(); g.moveTo(v[0], v[1]);
    for (var i = 2; i < v.length; i += 2) g.lineTo(v[i], v[i + 1]);
    g.fill();
  }
  facet('#661e4e', [0,-23, 2,-20, 5,-17, 5,-15, 7,-12, 7,-6, 5,-3, 1,0, -2,0, -6,-4, -7,-10, -6,-14, -3,-18]);
  facet(back ? '#f2688b' : '#ffa1b3', [0,-21, 4,-17, 4,-15, 6,-12, 6,-6, 2,-2, -2,-1, -5,-5, -6,-10, -5,-14]);
  facet(back ? '#b13169' : '#ed477b', [-5,-12, -2,-9, 0,-17, 1,-6, 5,-10, 4,-5, 1,-1, -2,-1, -5,-6]);
  facet(back ? '#ffc6d1' : '#fff1dd', [0,-21, 4,-17, 4,-15, 6,-12, 5,-9, 2,-14, 1,-12, 0,-18, -5,-12, -4,-16]);
  g.fillStyle = '#fffbea'; g.fillRect(-0.8,-20,1.6,2.6); g.fillRect(1,-18,1.4,2);
  g.restore();
}
kind('sc_lotus', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var t = f * p.dur, calm = V && V.calmN, low = calm || V && V.lite, big = p.big, n = p.n || 0;
  var a = Math.min(1, t / 0.18, (p.dur - t) / 0.46), dt = t - (p.at || 0);
  var pulse = n && !calm ? sin(PI * u01(dt / (p.full ? 0.55 : 0.32))) : 0;
  var op = n ? (n - 1 + out(u01(dt / 0.21))) / (big ? 4 : 2) : 0;
  var rise = calm ? 1 : out(u01((t - 0.1) / (big ? 0.6 : 0.32)));
  var k = (big ? 0.93 : 0.78) * (0.65 + 0.35 * rise + 0.13 * pulse), i, j, r;
  function oval(cx, cy, w, h, c, alpha, fill) {
    g.globalAlpha = a * alpha; g.beginPath(); g.ellipse(cx, cy, w, h, 0, 0, TAU);
    if (fill) { g.fillStyle = c; g.fill(); }
    else { g.strokeStyle = c; g.lineWidth = 0.9; g.stroke(); }
  }
  // 물결은 시전자 쪽에서 시작해 연잎 아래까지 닿는다.
  g.translate(x, y + 8); g.scale(p.dir, 1);
  var d = p.dist, w = (d / 2 + 31) * (calm ? 1 : 0.55 + 0.45 * out(u01(t / 0.34)));
  oval(d / 2 - 3, 0, w + 5, 19, '#083452', 0.65, true);
  oval(d / 2, 1, w, 16, '#148ca4', 0.55, true);
  oval(d / 2, 1, w, 16, '#82f6e6', 0.65);
  oval(0, 0, 24 + pulse * 7, 10 + pulse * 3, '#aceffa', 0.72);
  if (!low) {
    // 안쪽에서 밀려나간 물마루와 얇게 끊어진 포말
    for (i = 0; i < 9; i++) {
      r = i * 2.4;
      g.lineWidth = i % 2 ? 0.8 : 1.3; g.globalAlpha = a * (0.6 + 0.22 * sin(t * 5 + i));
      g.strokeStyle = i % 2 ? '#85f6ea' : '#eefffa'; g.beginPath();
      g.ellipse(d / 2, 1, w - i % 3 * 4, 16 - i % 3 * 2 + pulse, 0, r, r + 0.33); g.stroke();
    }
  }
  if (!low) for (i = 0; i < 25; i++) {
    r = i * 2.4; g.globalAlpha = a * 0.75; g.fillStyle = i % 3 ? '#5fcbd6' : '#cbfff9';
    g.fillRect(Math.round(d / 2 + cos(r) * (w - i % 6 * 4) - 3 + sin(t * 4 + i) * 2), Math.round(sin(r) * (17 - i % 8)), 3 + i % 5, 1);
  }
  g.translate(d, 4);
  if (n) oval(0, 0, 17 + op * 7 + pulse * 6, 5 + pulse * 4, '#d9fff4', 0.78);
  for (i = 0; i < 4; i++) {
    g.globalAlpha = a * rise * (0.8 - 0.15 * i); g.fillStyle = i % 2 ? '#ffc7c8' : '#ff84b0';
    g.fillRect(-10 + i * 2 + (calm ? 0 : Math.round(2 * sin(i * 4 + t * 5))), 5 + 2 * i, 20 - 4 * i, 1);
  }
  if (big && !low) for (j = -1; j <= 1; j += 2) {
    g.save(); g.scale(j, 1); g.translate(16, -1); g.rotate(-0.27);
    oval(0, 0, 9, 3.4, '#0c5059', rise, true);
    oval(0, -1, 8, 2.5, '#44c59a', rise, true);
    g.fillStyle = '#d4f592'; g.fillRect(-3, -2, 9, 0.8); g.fillStyle = '#ecfff4'; g.fillRect(2, -3, 2, 1.4);
    g.restore();
  }
  oval(0, 0, 18 * k, 4 * k, '#083d50', 1, true);
  oval(0, -1, 17 * k, 3.4 * k, '#239575', 1, true);
  oval(-1, -1, 16 * k, 3.2 * k, '#a9ee85', 0.9);
  g.translate(0, 1 - (p.full && big ? 5 * pulse : 0)); g.scale(k, k * (0.2 + rise * 0.8));
  g.globalAlpha = a * rise;
  scPetal(g, 0, 1, 1.03, true);
  for (j = -1; j <= 1; j += 2) {
    scPetal(g, j * (0.13 + 0.52 * op + pulse * 0.08), 0.92, 0.96, false);
    scPetal(g, j * (0.25 + 0.93 * op + pulse * 0.13), 0.87, 1.03, true);
    if (big) scPetal(g, j * (0.34 + 1.27 * op + pulse * 0.12), 0.7, 0.86, false);
  }
  if (n) {
    oval(0, -9, 5, 3.2, '#ffb129', 1, true);
    g.fillStyle = '#fff8ae';
    for (i = -2; i <= 2; i++) g.fillRect(i * 2 - 0.7, -14 + Math.abs(i), 1.4, 4);
  }
  g.globalAlpha = a * rise;
  for (j = -1; j <= 1; j += 2) scPetal(g, j * (0.15 + 1.06 * op + pulse * 0.12), 0.8, 0.7, false);
  scPetal(g, 0, 0.85, 0.8 - 0.45 * op, false);
  if (!low && n) for (i = 0; i < (p.full ? 12 : 6); i++) {
    r = (i + 0.5) * 2.4; var q = u01(dt / (p.full ? 0.78 : 0.34));
    var px = Math.round(cos(r) * (12 + 20 * q)), py = Math.round(-9 - (13 + 4 * (i % 4)) * out(q) + sin(r) * 10);
    g.globalAlpha = a * sin(PI * q); g.fillStyle = i % 3 ? '#fff9a6' : '#ffb3d3';
    g.fillRect(px - 1, py, 3, 1); g.fillRect(px, py - 2, 1, 5);
  }
} });
both('simcheong', function (big) { var Bt = S('simcheong', big).beats;
  return { motion: big ? '연꽃 봉오리가 떠올라 활짝 피기' : '물결 위에 분홍 연꽃 피우기',
    cast: function (c) {
      open(c, '#f8a8c0', Bt[Bt.length - 1] + 0.8, 'heal');
      // 화면 끝에서 꽃이 잘리지 않게 여백이 넓은 쪽을 시전 때 한 번만 고른다.
      var v = c.V || {}, x = c.ux * 16 + 8 - (v.cam ? v.cam.x : 0), w = v.W / v.k;
      var dir = w ? (x > w / 2 ? -1 : 1) : (c.ally ? 1 : -1);
      c.lotus = c.fx('sc_lotus', { x: c.ux, y: c.uy, big: big, dir: dir, dist: w ? Math.max(12, Math.min(53, Math.max(x, w - x) - 29)) : 46, dur: Bt[Bt.length - 1] + 0.9 });
      if (!c.calm) c.pose('back', 0.2, 1);
    },
    beat: function (c, i, L) {
      c.sfx('heal').light(c.ux, c.uy, 50, '#ffc8d8', 0.4, 0.5);
      var p = c.lotus;
      if (p) {
        p.n = i + 1; p.at = p.t; p.full = L;
        if (!c.lite && !c.calm) c.light(p.x + p.dir * p.dist / 16, p.y, 29, '#ffd5a8', L ? 0.55 : 0.34, 0.38);
      }
    },
    cancel: function (c) { var p = c.lotus; if (p) p.dur = p.t; } };
});

// ── 구미호: 부채처럼 펼친 아홉 꼬리의 그림자와 입에 문 푸른 구슬 ──
// 불꽃은 뒤에서 피고 구슬만 앞을 돌도록 겹을 나눈다. 작은 불씨는 변신이 끝날 때까지 발을 따라간다.
function gmSpark(g, x, y, r, c) {
  x = Math.round(x); y = Math.round(y); g.fillStyle = c;
  g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r - 1, 1, r * 2 + 3);
}
// 이어받은 바퀴 (새로 그림): 사람 키의 몇 배로 펼쳐지는 아홉 꼬리 (남빛 테 · 흰 털의 결 · 끝의 푸른 불), 머리 위의 여우 구슬, 박자마다 꼬리 하나가 땅을 쓸며 도는 푸른 불의 띠와 적에게서 구슬로 빨려 드는 혼불, 끝에는 커다란 여우 혼이 솟아 입을 벌린다
var GM = { b: '#5ac0ff', bd: '#1a3aa8', w: '#eaf6ff', k: '#1c1440', v: '#a88aff', y: '#ffe0a0' };
function gmFlames(g, p, f, time, V) {      // 아홉 꼬리. 박자와 칸(at · n · fin · pts)은 그대로
  var B = K.B5, G = K.G; if (!B || !G) return; var o = follow(V, p), still = V && V.calmN, small = p.k === 'gm9_form', low = small || still || V && V.lite, t = still ? 0 : p.t, big = small ? p.dur > 9 : p.big, age = p.at == null ? 1 : p.t - p.at, glow = still ? 0 : u01(1 - age / 0.25), a = small ? Math.min(1, p.t / 0.42, (p.dur - p.t) / 0.4) * 0.75 : Math.min(1, p.t * 9) * u01((p.dur - p.t) / 0.6), i, s;
  g.globalAlpha *= a; for (s = 4; s >= 0; s--) for (i = -1; i <= (s ? 1 : -1); i += 2) { var d = s, rise = small || still ? 1 : K.G.back(u01((t - 0.03 * (4 - d)) / 0.3)); if (rise <= 0.02) continue; var fin = p.fin && !still ? u01(age / 0.14) * (1 - 0.35 * u01((age - 0.3) / 0.5)) : 0, th0 = i * d * (0.13 + 0.25 * rise + 0.04 * fin), L = (small ? (big ? 26 : 23) : (big ? 82 : 70) * (1 + 0.16 * fin + 0.05 * glow)) * rise * (1 - 0.07 * (d % 2)), ph = d * 1.3 + i;
    var P = B.tr(function (u) { var th = th0 + i * (0.5 * sin(u * 3.1 - 0.5) * (d ? 1 : 0.3)) * (1 - fin * 0.6) + 0.13 * sin(t * 3.6 - u * 3.4 + ph) * (1 + glow); return [o[0] + sin(th) * L * u, o[1] + 4 - cos(th) * L * u * 0.94]; }, 0, 1, low ? 10 : 18), wd = L * (small ? 0.13 : 0.118), wf = function (z) { return (0.35 + Math.pow(sin(PI * Math.pow(z, 1.5) * 0.985 + 0.02), 0.9)) * wd * Math.min(1, (1 - z) * 5); }, n = P.length - 1, j;
    B.rib(g, P, wf, [GM.k, '#b8ccf0', null], 1); B.rib(g, P.map(function (c, j2) { return [c[0] - (i < 0 ? 1 : -1) * 0 - wf(j2 / n) * 0.16, c[1] - wf(j2 / n) * 0.14]; }), function (z) { return wf(z) * 0.72; }, ['#ffffff', '#f6faff', null], 1);
    if (!low) { g.strokeStyle = 'rgba(120,150,215,0.38)'; g.lineWidth = 0.9; g.beginPath(); for (j = Math.round(n * 0.3); j < n - 2; j += 2) { var w = wf(j / n), dx = P[j + 2][0] - P[j][0], dy = P[j + 2][1] - P[j][1], l = Math.sqrt(dx * dx + dy * dy) || 1; for (var e = -1; e <= 1; e += 2) { g.moveTo(P[j][0] - dy / l * w * 0.85 * e, P[j][1] + dx / l * w * 0.85 * e); g.lineTo(P[j][0] + dx * 0.8 - dy / l * w * 0.3 * e, P[j][1] + dy * 0.8 + dx / l * w * 0.3 * e); } } g.stroke(); }
    var j0 = Math.round(n * 0.68), TP = P.slice(j0), c1 = big && d % 2 ? GM.v : GM.b; B.rib(g, TP, function (z) { var w2 = wf((j0 + z * (n - j0)) / n); return w2 * Math.min(1, z * 2.4); }, [GM.k, c1, GM.w], 1); var T = P[n]; if (!small) { G.glow(g, T[0], T[1], 13 + 9 * glow, c1, 0.4 + 0.4 * glow); if (!low) B.fire(g, T[0], T[1] + 5, 8 + 4 * glow, 19 + 13 * glow, time + d * 0.4, d * 3 + i, 0.9, ['#dff4ff', c1, GM.bd], 3); } }
}
kind('gm9_fan', { L: 0, ink: true, draw: gmFlames });
kind('gm9_form', { L: 0, ink: true, draw: gmFlames });
kind('gm9_pearl', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 여우 구슬: 박자마다 혼불을 삼켜 자라고, 끝에 깨진다
  var B = K.B5, G = K.G; if (!B || !G) return; var h = p.fan, o = follow(V, h), big = h.big, calm = V && V.calmN, low = calm || V && V.lite, t = p.t, dt = h.at == null ? 9 : t - h.at, a = Math.min(1, t * 8), z = h.fin ? u01(dt / 0.16) : 0, i, j, an = calm ? 0 : big ? 4 * TAU * u01((t - 0.1) / 0.9) : 0.3 * sin(t * 4), rx = big ? 30 * (1 - z) : 5, x = o[0] + sin(an) * rx, y = o[1] - 36 + cos(an) * rx * 0.34 - 10 * z, r = (7 + 1.3 * (h.n || 0)) * G.back(u01(t / 0.22));
  if (h.pts && dt < 0.55 && !calm) for (i = 0; i < h.pts.length; i++) { var P = h.pts[i], hd = G.io(u01(dt / 0.34)), tl = G.io(u01((dt - 0.1) / 0.4)), sd = i % 2 ? 1 : -1, C = B.tr(function (u) { return [P[0] + (x - P[0]) * u + sd * 15 * sin(u * PI) + 3 * sin(u * 15 - time * 12), P[1] - 4 + (y - P[1] + 4) * u - 20 * sin(u * PI)]; }, tl * 0.96, Math.max(tl + 0.03, hd), 13); B.rib(g, C, function (q) { return 4.6 * B.drop(q); }, [GM.bd, GM.b, '#ffffff'], 0.95, 1); var q0 = C[C.length - 1]; if (hd < 0.98) G.glow(g, q0[0], q0[1], 10, GM.w, 0.9); }
  if (!h.fin || dt < 0.1) { g.globalAlpha *= a; if (!low) for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var q = time * (3 + i) + i * 2.1 + u * 3.6; return [x + cos(q) * (r * 1.7 + i * 3), y + sin(q) * (r * 1.7 + i * 3) * (0.35 + 0.22 * i)]; }, 0, 1, 13), function (q) { return 1.5 * B.drop(q); }, [GM.bd, i % 2 ? GM.v : GM.b, '#ffffff'], 0.9, 1); G.glow(g, x, y, r * 3.3, GM.b, 0.55); g.fillStyle = GM.k; g.beginPath(); g.arc(x, y, r + 1.3, 0, TAU); g.fill(); g.fillStyle = '#2460e0'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = GM.b; g.beginPath(); g.arc(x - r * 0.12, y - r * 0.15, r * 0.76, 0, TAU); g.fill(); g.fillStyle = '#c8f0ff'; g.beginPath(); g.arc(x - r * 0.2, y - r * 0.28, r * 0.44, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x - r * 0.36, y - r * 0.46, r * 0.22, r * 0.14, -0.6, 0, TAU); g.fill(); return; }
  var q2 = u01((dt - 0.06) / 0.5); if (q2 < 1 && !calm) { for (i = 0; i < (low ? 8 : 18); i++) { j = i / 18 * TAU; B.rib(g, [[x + cos(j) * 130 * G.out(q2) * (0.5 + 0.2 * hs(i, 3)), y + sin(j) * 130 * G.out(q2) * (0.5 + 0.2 * hs(i, 3))], [x + cos(j) * 130 * G.out(q2), y + sin(j) * 130 * G.out(q2)]], function (q) { return 3.4 * (1 - q2) * B.drop(q); }, [GM.bd, i % 3 ? GM.b : GM.y, '#ffffff'], 1, 1); } G.glow(g, x, y, 70 * (1 - q2), GM.w, 0.45 * (1 - q2)); }
} });
kind('gm9_fox', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여우 혼: 푸른 불로 된 커다란 얼굴이 솟아 입을 벌리고, 위로 흩어진다
  var B = K.B5, G = K.G; if (!B || !G || V.calmN) return; var t = p.t, k = G.back(u01(t / 0.2)), a = Math.min(1, t * 14) * (1 - u01((t - 0.75) / 0.5)), jaw = G.out(u01((t - 0.1) / 0.16)) * (1 - 0.3 * u01((t - 0.5) / 0.4)), z = (p.big ? 1.25 : 1.05) * k * (1 + 0.15 * t), c1 = p.big ? GM.v : GM.b, i, s, cy = y - 78 - 26 * t; g.globalAlpha *= a; G.glow(g, x, cy, 90 * z, GM.bd, 0.7); g.save(); g.translate(x, cy); g.scale(z, z);
  for (i = 0; i < (V.lite ? 5 : 11); i++) { var fx = (i - 5) * 9.5; B.fire(g, fx, 8 - Math.abs(i - 5) * 2.4 + 8, 19, 46 + 16 * hs(i, 3), time + i * 0.37, i + 3, 0.75, ['#dff4ff', c1, GM.bd], 3); }
  function face(w, col) { g.fillStyle = col; g.beginPath(); g.moveTo(0, -25 - w); g.lineTo(-14 - w * 0.3, -29 - w * 0.6); g.lineTo(-32 - w, -60 - w * 1.8); g.quadraticCurveTo(-43 - w, -38, -40 - w, -16); g.quadraticCurveTo(-50 - w, -4, -45 - w, 7 + w); g.quadraticCurveTo(-28, 11 + w, -14 - w * 0.5, 24 + w * 0.6); g.lineTo(0, 31 + w * 1.4); g.lineTo(14 + w * 0.5, 24 + w * 0.6); g.quadraticCurveTo(28, 11 + w, 45 + w, 7 + w); g.quadraticCurveTo(50 + w, -4, 40 + w, -16); g.quadraticCurveTo(43 + w, -38, 32 + w, -60 - w * 1.8); g.lineTo(14 + w * 0.3, -29 - w * 0.6); g.closePath(); g.fill(); }
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-17, 22); g.quadraticCurveTo(-13, 30 + 26 * jaw, 0, 36 + 28 * jaw); g.quadraticCurveTo(13, 30 + 26 * jaw, 17, 22); g.fill(); g.fillStyle = '#16104a'; g.beginPath(); g.moveTo(-14, 22); g.quadraticCurveTo(-10, 28 + 22 * jaw, 0, 32 + 24 * jaw); g.quadraticCurveTo(10, 28 + 22 * jaw, 14, 22); g.fill(); g.fillStyle = c1; g.beginPath(); g.ellipse(0, 29 + 16 * jaw, 6, 6 * jaw + 1, 0, 0, TAU); g.fill();
  face(2.4, '#ffffff'); face(0, '#1c2a86'); g.save(); g.globalAlpha *= 0.95; g.translate(0, -3); g.scale(0.84, 0.86); face(0, '#3a7ae8'); g.restore(); for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.fillStyle = '#14104a'; g.beginPath(); g.moveTo(18, -30); g.lineTo(30, -51); g.quadraticCurveTo(37, -36, 33, -22); g.fill(); g.fillStyle = '#eaf6ff'; g.beginPath(); g.moveTo(3, 20); g.quadraticCurveTo(17, 4, 43, -1); g.quadraticCurveTo(45, 5, 40, 6); g.quadraticCurveTo(24, 10, 12, 22); g.lineTo(0, 29); g.lineTo(0, 22); g.fill(); g.fillStyle = '#14104a'; g.beginPath(); g.moveTo(8, -1); g.quadraticCurveTo(18, -15, 35, -18); g.quadraticCurveTo(28, 0, 8, -1); g.fill(); g.fillStyle = p.big ? GM.y : '#ffffff'; g.beginPath(); g.moveTo(11, -3); g.quadraticCurveTo(19, -12, 31, -15); g.quadraticCurveTo(25, -2, 11, -3); g.fill(); g.fillStyle = '#14104a'; g.beginPath(); g.ellipse(21, -8, 1.5, 4.6, 0.35, 0, TAU); g.fill(); g.strokeStyle = '#dff4ff'; g.lineWidth = 1.5; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(17, 14 + i * 3); g.quadraticCurveTo(36, 10 + i * 6, 54 + 4 * sin(time * 9 + i), 7 + i * 10); g.stroke(); } g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(6, 23); g.lineTo(9, 23 + 11 * jaw); g.lineTo(12, 22); g.fill(); g.beginPath(); g.moveTo(5, 30 + 22 * jaw); g.lineTo(7.4, 30 + 13 * jaw); g.lineTo(10, 28 + 20 * jaw); g.fill(); g.restore(); } g.fillStyle = '#14104a'; g.beginPath(); g.moveTo(-5.4, 19); g.quadraticCurveTo(0, 16, 5.4, 19); g.lineTo(0, 25); g.fill(); g.fillStyle = '#eaf6ff'; g.beginPath(); g.moveTo(0, -24); g.quadraticCurveTo(4.6, -15, 0, -7); g.quadraticCurveTo(-4.6, -15, 0, -24); g.fill(); g.restore();
} });
kind('gm9_moon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 박자마다 꼬리가 한 바퀴 쓸고 간 푸른 불의 띠, 끝에는 터지는 푸른 불과 금
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, A = p.at || [], R = 42, i, q, fin = p.fat != null ? t - p.fat : -1, up = V.calmN ? 1 : out(u01(t / 0.3)), cool = fin > 1 ? 1 - u01((fin - 1) / 2) : 1; g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.7); y += 5; B.blot(g, x, y, R * 1.1 * up, V.calmN ? 0 : time * 0.6, 7, ['#0c0a24', '#121238'], 0.72 * (0.4 + 0.6 * cool), 0.08); G.glow(g, x, y, R * 1.15 * up, GM.b, 0.28 * cool, 0.5); G.ring(g, x, y, R * up, GM.b, 0.5 * cool, { w: 1.3 }); if (V.calmN) return;
  for (i = 0; i < A.length; i++) { q = (t - A[i]) / 0.5; if (q >= 1 || (fin >= 0 && i === A.length - 1)) continue; var s = i % 2 ? -1 : 1, hd = G.out(u01(q / 0.55)) * 5.6, tl = u01((q - 0.2) / 0.8) * 5.6, a0 = i * 2.1; B.rib(g, B.tr(function (u) { var an = a0 + s * u, r = R * (0.78 + 0.3 * u / 5.6); return [x + cos(an) * r, y + sin(an) * r * 0.5 - 2]; }, tl, Math.max(tl + 0.1, hd), 26), function (z) { return 7.4 * B.drop(z); }, [GM.bd, i % 2 && p.big ? GM.v : GM.b, '#ffffff'], 0.95, 1); var hx = x + cos(a0 + s * hd) * R * 1.05, hy = y + sin(a0 + s * hd) * R * 0.52; B.fire(g, hx, hy + 3, 15, 29 * (1 - q), time, i + 3, 1 - q, ['#dff4ff', GM.b, GM.bd], 3); }
  if (fin < 0) return; B.crk(g, x, y, 84, 171, 0.9 * (0.3 + 0.7 * cool), cool, GM.b, GM.w, { n: 9, r0: out(u01(fin / 0.13)) }); for (i = 0; i < 3; i++) { q = u01((fin - i * 0.08) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y, 12 + 112 * out(q), i === 1 ? GM.w : GM.b, (1 - q) * (1 - q), { w: 8 * (1 - q) + 0.8 }); } var n = V.lite ? 7 : 14, fl = G.out(u01(fin / 0.12)) * (1 - u01((fin - 0.4) / 0.7)); if (fl > 0.02) for (i = 0; i < n; i++) { q = i / n * TAU; B.fire(g, x + cos(q) * R * 0.95, y + sin(q) * R * 0.48 + 3, 18, 46 * fl * (0.8 + 0.4 * hs(i, 3)), time + i * 0.3, i + 5, fl * 0.7, ['#bfe4ff', i % 3 === 1 && p.big ? GM.v : GM.b, GM.bd], 4); }
} });
both('gumiho', function (big) {
  return { motion: big ? '천 년 구슬이 휘돌다 터지기' : '아홉 꼬리를 펼쳐 구슬로 홀리기',
    cast: function (c) {
      var dur = last('gumiho', big);
      open(c, '#6ac8ff', dur + 0.6, 'dark');
      c.gmM = c.fx('gm9_moon', { x: c.ux, y: c.uy, big: big, at: [], dur: dur + 3.8 });      // 달빛 자리를 먼저 깔아야 꼬리가 그 위에 선다
      c.gm = c.fx('gm9_fan', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, big: big, dur: dur + 1.7 });
      if (c.gm) c.gem = c.fx('gm9_pearl', { x: c.ux, y: c.uy, fan: c.gm, dur: dur + 0.7 });
      K.G.buzz(c, 12);
    },
    beat: function (c, i, L) {
      c.sfx(L ? 'boom' : 'dark').shake(L ? (big ? 0.42 : 0.32) : 0.1);
      if (c.gmM) { c.gmM.at.push(c.gmM.t); if (L) c.gmM.fat = c.gmM.t; }
      if (L) { c.fx('gm9_fox', { x: c.ux, y: c.uy, big: big, dur: 1.25 }); c.boom('hf_roar').flash('#e8f4ff', 0.07).wash('#6ac8ff', 0.06, 0.7).stop(0.06).light(c.ux, c.uy, 60, '#6ac8ff', 0.3, 0.5); K.G.buzz(c, [80, 40, 150]); } else K.G.buzz(c, 24);
      var p = c.gm;
      if (p) { p.at = p.t; p.n = i + 1; p.fin = L; p.pts = []; }
      c.hits(function (tx, ty) {
        if (p) p.pts.push([tx * 16 + 8, ty * 16 + 3]);
        c.burst(tx, ty - 0.3, ['#6ac8ff', '#2a1a3a', '#e8f4ff'], 4, { spd: 50, up: 30, life: 0.4 });
      }, 8);
    },
    cancel: function (c) { if (c.gm) c.gm.dur = c.gm.t; if (c.gem) c.gem.dur = c.gem.t; if (c.gmM) c.gmM.t = c.gmM.dur; } };
});

// ── 팅커벨 (이어받은 바퀴에 새로 그림): 작은 요정이 금빛 비단 같은 가루 띠를 끌며 8자로 적 사이를 난다 → 박자마다 적의 발밑에서 별 가루 분수가 솟는다 → 마지막에 하늘에 빛으로 된 거대한 요정 날개가 펼쳐졌다가 수많은 별로 터진다
//    → 자리마다 작은 꽃이 둥글게 피고 별 가루가 오래 내린다 ──
var TK = { y: '#ffd03a', yd: '#b87a10', l: '#fff8cc', w: '#dcfff4', g: '#4ac86a', k: '#2a1c08' };
function tkStar(g, x, y, r, rot, c, a) { if (r <= 0 || a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.44 : r; g.lineTo(cos(i * PI / 5 - PI / 2) * q, sin(i * PI / 5 - PI / 2) * q); } g.closePath(); g.lineJoin = 'round'; g.strokeStyle = TK.yd; g.lineWidth = 1.6; g.stroke(); g.fillStyle = c; g.fill(); g.restore(); }
kind('tk_fly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 요정과 가루 띠
  var G = K.G, B = K.B5; if (!G || !B) return; var P2 = p.pts, n = P2.length, i, a = Math.min(1, p.t * 9) * (1 - u01((p.t - p.z) / 0.35)); if (n < 2 || a <= 0) return; function pos(u) { u = ((u % 1) + 1) % 1; var s = u * n, j = Math.min(n - 1, Math.floor(s)), r = s - j, e = r * r * (3 - 2 * r), A0 = P2[j], A1 = P2[(j + 1) % n]; return [A0[0] + (A1[0] - A0[0]) * e + 24 * sin(u * TAU * 2), A0[1] + (A1[1] - A0[1]) * e + 19 * sin(u * TAU * 4) - 20]; } var v = V.calmN ? 0.3 : p.t / p.z * (p.big ? 2 : 1.5), h = pos(v), h2 = pos(v - 0.01), s = h[0] < h2[0] ? -1 : 1; g.globalAlpha *= a;
  for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var c = pos(v - 0.42 * (1 - u)), w = (1 - u) * 7; return [c[0] + w * sin(u * 16 - time * 7 + i * 2), c[1] + w * cos(u * 14 - time * 6 + i * 2) + (1 - u) * 9]; }, Math.max(0, 1 - v / 0.42), 1, 40), function (z) { return (i ? 1.7 : 4.6) * Math.pow(z, 0.8) * (1 - 0.3 * z); }, [TK.yd, i === 1 ? '#8af0c0' : TK.y, '#ffffff'], i ? 0.7 : 0.5, 1); if (!V.calmN) for (i = 0; i < (V.lite ? 8 : 20); i++) { var c = pos(v - 0.02 * i), q = i / 20; tkStar(g, c[0] + (hs(i, 3) - 0.5) * 20, c[1] + 24 * q + (hs(i, 5) - 0.5) * 12, (4.4 - 2.6 * q), i + time * 3, i % 4 ? TK.y : TK.l, 1 - q); }
  G.glow(g, h[0], h[1], 30, TK.y, 0.8); g.save(); g.translate(h[0], h[1]); g.scale(1.5 * s, 1.5); g.rotate(0.25); var fl = V.calmN ? 0.5 : 0.5 + 0.5 * sin(time * 40); for (i = 1; i >= 0; i--) { [[-1.9 + 0.5 * fl, 13, 5], [-2.8 + 0.4 * fl, 10, 3.8]].forEach(function (w) { g.save(); g.translate(-1, -3); g.rotate(w[0] + i * 0.45); g.globalAlpha *= 0.85; g.fillStyle = '#4ab8a0'; g.beginPath(); g.ellipse(w[1] / 2, 0, w[1] / 2 + 1, w[2] + 1, 0, 0, TAU); g.fill(); g.fillStyle = TK.w; g.beginPath(); g.ellipse(w[1] / 2, 0, w[1] / 2, w[2], 0, 0, TAU); g.fill(); g.restore(); }); } B.rib(g, [[0, 2], [-3, 8], [-7, 11]], function (z) { return 1.6 - 0.8 * z; }, [TK.k, '#ffd8b8', null], 1); g.fillStyle = TK.k; g.beginPath(); g.moveTo(-3.6, -3); g.lineTo(3.6, -3); g.lineTo(4.6, 5); g.lineTo(-5.4, 5.4); g.fill(); g.fillStyle = TK.g; g.beginPath(); g.moveTo(-2.6, -2.4); g.lineTo(2.6, -2.4); g.lineTo(3.8, 4); g.lineTo(1, 2.6); g.lineTo(-1, 4.6); g.lineTo(-4.2, 4.2); g.fill(); B.rib(g, [[2, -1.4], [6, -4], [10, -6]], function () { return 1.1; }, [TK.k, '#ffd8b8', null], 1); G.flare(g, 11, -7, 8, '#ffffff', 1, time * 5); g.fillStyle = TK.k; g.beginPath(); g.arc(0.6, -6.6, 4.4, 0, TAU); g.arc(-1, -11.4, 2.9, 0, TAU); g.fill(); g.fillStyle = '#ffd8b8'; g.beginPath(); g.arc(0.9, -6.3, 3.4, 0, TAU); g.fill(); g.fillStyle = '#ffd860'; g.beginPath(); g.arc(-1, -11.4, 2, 0, TAU); g.fill(); g.beginPath(); g.arc(0.5, -7.4, 3.5, PI * 0.95, TAU * 0.98); g.fill(); g.restore();
} });
kind('tk_ring', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 자리마다 둥글게 피는 작은 꽃과 금빛 웅덩이
  var G = K.G; if (!G) return; var j, i, t = p.t, a = u01((p.dur - t) / 1), C = ['#ffffff', '#ffb0d8', '#fff08a', '#b0d8ff']; for (j = 0; j < p.pts.length; j++) { var X = p.pts[j][0], Y = p.pts[j][1] + 8; G.soft(g, X, Y, 26, '#1c1404', 0.5 * a, 0.5); G.glow(g, X, Y, 27, TK.y, 0.5 * a, 0.5); for (i = 0; i < 9; i++) { var an = i / 9 * TAU + j, k = V.calmN ? 1 : G.back(u01((t - 0.15 - 0.03 * i) / 0.25)), fx = X + cos(an) * 21, fy = Y + sin(an) * 10; if (k <= 0) continue; g.save(); g.globalAlpha *= a; g.translate(fx, fy - 3 * k); g.scale(k, k); g.strokeStyle = '#1e6a2c'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, 4); g.lineTo(0, 0); g.stroke(); for (var m = 0; m < 5; m++) { g.fillStyle = C[(i + j) % 4]; g.beginPath(); g.arc(cos(m * 1.257) * 2.3, sin(m * 1.257) * 2 - 1, 1.8, 0, TAU); g.fill(); } g.fillStyle = '#e89a10'; g.beginPath(); g.arc(0, -1, 1.3, 0, TAU); g.fill(); g.restore(); } }
} });
kind('tk_dust', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 박자마다 적에게서 솟는 별 가루 분수 (한 조각이 모두)
  var G = K.G, B = K.B5; if (!G || !B) return; var P = p.pts, j, i, t = p.t; for (j = 0; j < P.length; j++) { var X = P[j][0], Y = P[j][1] + 4, t1 = t - j * 0.03, q = u01(t1 / 0.55); if (t1 < 0 || q >= 1) continue; if (V.calmN) { G.ring(g, X, Y, 8 + 14 * q, TK.y, 1 - q, { w: 2 }); continue; } for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var an = u * 7 + i * 2.1 - t * 10; return [X + cos(an) * (6 + 17 * u), Y - (p.pop ? 92 : 62) * u + sin(an) * 4]; }, u01((t1 - 0.15) / 0.4), Math.min(1, t1 / 0.16), 18), function (z) { return 2.3 * B.drop(z); }, [TK.yd, i === 1 ? '#8af0c0' : TK.y, '#ffffff'], (1 - q * 0.5) * 0.7, 1); G.flare(g, X, Y - 9, 22 * (1 - q), '#ffffff', 1, t * 5); G.ring(g, X, Y + 4, 6 + 24 * out(q), TK.y, 0.6 * (1 - q), { w: 3 * (1 - q) + 0.6 }); for (i = 0; i < (V.lite ? 4 : 9); i++) { var b = -PI / 2 + (hs(i, j) - 0.5) * 2.4, d = (26 + 42 * hs(i, j + 5)) * out(q); tkStar(g, X + cos(b) * d, Y - 8 + sin(b) * d + 34 * q * q, 5.4 * (1 - q * 0.6), q * 6 + i, i % 3 ? TK.y : TK.l, 1 - q * q); } }
} });
kind('tk_wing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 빛으로 된 거대한 날개 두 쌍이 펼쳐지고 별로 흩어진다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, op = V.calmN ? 1 : G.back(u01(t / 0.28)), br = V.calmN ? 0 : u01((t - 0.7) / 0.4), z = p.big ? 1.25 : 1, s, i, cy = y - 40, a = (V.calmN ? u01((p.dur - t) / 1) * 0.6 : 1 - br); if (a > 0) { G.glow(g, x, cy, 70 * z, TK.y, 0.5 * a); for (s = -1; s <= 1; s += 2) [[-0.85, 84, 27], [0.35, 56, 19]].forEach(function (w, wi) { var an = w[0] * (0.6 + 0.4 * op) + 0.06 * sin(time * 9), L = w[1] * z * op * (1 + 0.25 * br), W = w[2] * z * op; g.save(); g.translate(x + s * 3, cy); g.scale(s, 1); g.rotate(an); g.globalAlpha *= a; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * 0.3, -W * 1.5, L * 0.95, -W * 1.3, L, -W * 0.1); g.bezierCurveTo(L * 0.96, W * 0.8, L * 0.4, W * 0.9, 0, 0); g.closePath(); g.fillStyle = wi ? 'rgba(120,240,190,0.34)' : 'rgba(255,226,110,0.4)'; g.fill(); g.strokeStyle = TK.yd; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = TK.l; g.lineWidth = 1.5; g.stroke(); g.restore(); function pt(u, v) { var X = u * L, Y = v * W, c = cos(an), q = sin(an); return [x + s * 3 + s * (X * c - Y * q), cy + X * q + Y * c]; } for (i = 0; i < 4; i++) B.rib(g, [pt(0.02, 0), pt(0.5, -0.55 + i * 0.32), pt(0.9 - 0.06 * i, -0.72 + i * 0.4)], function (q) { return 1.3 * (1 - q) + 0.3; }, [TK.y, TK.y, '#ffffff'], 0.6 * a, 1); }); } for (i = 0; i < 3; i++) { var q = u01((t - i * 0.09) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y + 8, 12 + 108 * out(q), i === 1 ? '#ffffff' : TK.y, (1 - q) * (1 - q), { w: 8 * (1 - q) + 0.7 }); } if (V.calmN) return;
  if (t > 0.7) for (i = 0; i < (V.lite ? 10 : 28); i++) { q = t - 0.7; var b = i * 2.4, d = (30 + 84 * hs(i, 3)) * out(u01(q / 0.7)); tkStar(g, x + cos(b) * d * 1.1, cy + sin(b) * d * 0.7 + 20 * q * q, 3 + 4 * hs(i, 5), t * 2 + i, i % 4 === 3 ? '#8af0c0' : i % 3 ? TK.y : TK.l, 1 - u01((q - 0.7) / 0.9)); } var S2 = B.scr(V), fa = u01((p.dur - t) / 1) * u01((t - 0.8) * 2); for (i = 0; i < (V.lite ? 7 : 20); i++) { q = (t * (0.2 + 0.14 * hs(i, 7)) + hs(i, 9)) % 1; var X = S2.x0 + S2.w * hs(i, 11) + 9 * sin(t * 2 + i), Y = S2.y0 + (y + 40 - S2.y0) * q; if (i % 2) G.flare(g, X, Y, 8, TK.l, fa * Math.abs(sin(t * 5 + i)) * Math.min(1, (1 - q) * 5), i); else tkStar(g, X, Y, 3.4, t * 2 + i, TK.y, fa * Math.min(1, q * 6, (1 - q) * 5)); }
} });
both('tinker', function (big) { var L = last('tinker', big);
  return { motion: big ? '믿으면 난다, 가루를 터뜨리기' : '8자로 날며 요정 가루 뿌리기',
    cast: function (c) { open(c, '#ffe86a', L + 1.4, 'holy'); var P2 = [[c.ux * 16 + 8, c.uy * 16]]; (c.e.tiles || []).slice(0, 4).forEach(function (t) { P2.push([t[0] * 16 + 8, t[1] * 16 + 4]); }); c.tkF = c.fx('tk_fly', { x: c.ux, y: c.uy, pts: P2, z: L, big: big, dur: L + 0.4 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.tkF) c.tkF.t = c.tkF.dur; },
    beat: function (c, i, last2) { var pts = [], q0 = null, sx = 0, sy = 0; onIds(c, 4, function (id, q) { pts.push([q[0] * 16 + 8, q[1] * 16 + 4]); sx += q[0]; sy += q[1]; if (!q0) q0 = q; });
      if (q0) { c.fx('tk_dust', { x: q0[0], y: q0[1], pts: pts, pop: last2, big: big, dur: 0.75 }); if (last2) { c.fx('tk_ring', { x: q0[0], y: q0[1], pts: pts, dur: 4.3 }); c.fx('tk_wing', { x: sx / pts.length, y: sy / pts.length, big: big, dur: 4.4 }); } }
      c.sfx(last2 ? 'holy' : 'runeTick').shake(last2 ? (big ? 0.4 : 0.32) : 0.14).stop(last2 ? 0.05 : 0.02); K.G.buzz(c, last2 ? [60, 30, 120] : 20);
      if (last2) { c.flash(TK.l, 0.07).wash(TK.y, 0.06, 0.7); c.at(0.7, function (c2) { c2.sfx('runeTick').shake(0.1); }); } } };
});

// ── 후크 선장: 갑판 위의 갈고리와 심지, 포가 실제로 쏠 때 터지는 화약 ──
(function () {
var M=DS.ultMotion, stamp=M.pen.stamps(), rect=M.pen.rect, poly=M.pen.poly;
var ink='#1b1326', oak='#833127', gold='#ffb739', sun='#fff2af', fire='#f64c24';
// 이어받은 바퀴 (새로 그림): 땅이 바다로 바뀌며 해적선이 통째로 솟는다 (각성은 해골 깃발이 높이 오른다) → 거대한 쇠갈고리가 머리 위에서 번뜩이며 내리찍어 겁을 준다 → 뱃전의 포가 줄지어 불을 뿜고 쇠공이 떨어져 터진다 → 배는 화약 연기 속으로 가라앉는다
function hkSea(g,x,y,R,tm,a,lite){      // 배 밑의 바다: 짙은 물 · 옥빛 물결 · 흰 물마루
  var B=K.B5,i; B.blot(g,x,y,R,tm*0.8,13,['#0a2438','#12506e'],0.9*a,0.06); for(i=0;i<(lite?3:5);i++) B.rib(g,B.tr(function(u){ var w=R*1.9*Math.sqrt(Math.max(0.05,1-Math.pow((i-2)/3,2)));return [x+(u-0.5)*w,y+(i-2)*R*0.17+2.6*sin(u*16+tm*5+i*2)]; },0,1,18),function(z){ return 2.1*sin(PI*z); },['#1a7a98',i%2?'#3ac0c8':'#7ae8e0','#e8ffff'],a*0.9);
}
function hull(g,big,sh,tm,sway){      // 해적선 옆모습 (원점은 물에 닿는 가운데, 오른쪽이 뱃머리)
  var i,B=K.B5; g.lineJoin='round';
  function mast(mx,h,w){ g.fillStyle=ink; g.fillRect(mx-2.4,-h,4.8,h-20); g.fillStyle='#a8683a'; g.fillRect(mx-1.3,-h,2.6,h-20);
    [[0.95,0.36,0.82],[0.56,0.36,1]].forEach(function(q,k){ var y0=-h*q[0]+3,sh2=h*q[1],ww=w*q[2],bl=7+3*sin(tm*2+k+mx); g.fillStyle=ink; g.beginPath(); g.moveTo(mx-ww/2-1.6,y0-1.6); g.lineTo(mx+ww/2+1.6,y0-1.6); g.quadraticCurveTo(mx+ww/2+bl+2,y0+sh2*0.5,mx+ww/2-0.4,y0+sh2+1.6); g.quadraticCurveTo(mx+bl*0.6,y0+sh2*0.82,mx-ww/2-1.6,y0+sh2+1.6); g.quadraticCurveTo(mx-ww/2+bl-2,y0+sh2*0.5,mx-ww/2-1.6,y0-1.6); g.fill(); g.save(); g.beginPath(); g.moveTo(mx-ww/2,y0); g.lineTo(mx+ww/2,y0); g.quadraticCurveTo(mx+ww/2+bl,y0+sh2*0.5,mx+ww/2-1.6,y0+sh2); g.quadraticCurveTo(mx+bl*0.6,y0+sh2*0.8,mx-ww/2,y0+sh2); g.quadraticCurveTo(mx-ww/2+bl,y0+sh2*0.5,mx-ww/2,y0); g.clip(); g.fillStyle=big?'#32283e':'#e8d4b0'; g.fillRect(mx-60,y0-2,140,sh2+4); for(i=0;i<5;i+=2){ g.fillStyle=big?'#8a1c26':'#c8382e'; g.fillRect(mx-ww/2-8+i*(ww+12)/5,y0-2,(ww+12)/5,sh2+4); } g.fillStyle='rgba(20,8,24,0.28)'; g.fillRect(mx-60,y0+sh2*0.62,140,sh2); g.fillStyle='rgba(255,255,255,0.3)'; g.fillRect(mx-60,y0,140,sh2*0.14); g.restore(); g.fillStyle=ink; g.fillRect(mx-ww/2-4,y0-3,ww+8,3.4); g.fillStyle='#c8864a'; g.fillRect(mx-ww/2-3,y0-2.4,ww+6,1.5); }); }
  g.strokeStyle='#3a2a30'; g.lineWidth=0.9; g.beginPath(); [[-28,-76,-60,-34],[-28,-76,6,-24],[16,-92,-28,-24],[16,-92,74,-36],[16,-60,74,-36]].forEach(function(q){ g.moveTo(q[0],q[1]); g.lineTo(q[2],q[3]); }); g.stroke(); mast(-28,76,37); mast(16,94,46);
  B.rib(g,[[46,-22],[62,-31],[82,-40]],function(z){ return 2.8-1.6*z; },[ink,'#a8683a','#e0a868'],1);      // 뱃머리의 긴 나무
  function side(w){ g.beginPath(); g.moveTo(-62-w,-38-w); g.lineTo(-38,-38-w); g.lineTo(-35,-25-w); g.quadraticCurveTo(8,-15-w,56+w,-27-w); g.quadraticCurveTo(51+w,-4,37+w,7+w); g.lineTo(-49-w,7+w); g.quadraticCurveTo(-58-w,-8,-62-w,-38-w); g.closePath(); } side(2); g.fillStyle=ink; g.fill(); side(0); g.fillStyle='#7c3022'; g.fill(); g.save(); side(0); g.clip(); g.fillStyle='#b4512e'; g.fillRect(-70,-40,140,17); g.fillStyle='#45181c'; g.fillRect(-70,-2,140,14); g.strokeStyle='rgba(30,10,16,0.6)'; g.lineWidth=0.9; for(i=0;i<5;i++){ g.beginPath(); g.moveTo(-64,-27+i*6.4); g.quadraticCurveTo(0,-15+i*6.4,60,-27+i*6.4); g.stroke(); } g.restore(); g.strokeStyle=ink; g.lineWidth=4; g.beginPath(); g.moveTo(-63,-38); g.lineTo(-38,-38); g.lineTo(-35,-25); g.quadraticCurveTo(8,-15,57,-27); g.stroke(); g.strokeStyle=gold; g.lineWidth=1.9; g.stroke(); for(i=0;i<2;i++){ g.fillStyle=ink; g.fillRect(-57+i*10,-32,7,8); g.fillStyle='#ffd870'; g.fillRect(-56+i*10,-31,5,6); g.fillStyle=ink; g.fillRect(-54+i*10,-31,0.9,6); }
  for(i=0;i<4;i++){ var px=-31+i*20,py=-11+(i===0||i===3?-1:1),rc=sh>=0?5*(1-u01((sh-i*0.03)/0.4)):0; g.fillStyle=ink; g.fillRect(px-4.4,py-4.6,8.8,8.6); g.fillStyle='#e0913a'; g.fillRect(px-4.4,py-6.2,8.8,1.9); g.fillStyle='#5a6884'; g.beginPath(); g.arc(px,py,3.5-rc*0.2,0,TAU); g.fill(); g.fillStyle='#aebcd4'; g.beginPath(); g.arc(px-0.7,py-0.9,2.2,0,TAU); g.fill(); g.fillStyle='#08080f'; g.beginPath(); g.arc(px,py,2.1,0,TAU); g.fill(); }
  g.fillStyle=ink; g.fillRect(-65,-50,3.4,13); g.fillStyle='#ffcc50'; g.beginPath(); g.arc(-63.3,-52,3.6,0,TAU); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.arc(-63.8,-53,1.5,0,TAU); g.fill();
}
kind('hk_deck',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var a=p.a,G=K.G,B=K.B5; if(a.cut||!B)return; var t=V.gclk-a.at,calm=V.calmN,tm=calm?0:time,L=p.sec,up=calm?1:out(t/0.34),sk=calm?0:G.io(u01((p.t-L-1.7)/1.3)),sh=t-L+0.1,z=a.big?1.06:0.9,al=Math.min(1,p.t*9)*u01((p.dur-p.t)/0.5),i,wy=y-3; g.globalAlpha*=al; G.soft(g,x,y+5,80,'#06101c',0.6,0.5); hkSea(g,x,y+4,68*up,tm,1,V.lite||calm);
  g.save(); g.beginPath(); g.rect(x-130,V.cam.y-20,260,wy-V.cam.y+20); g.clip(); g.translate(x,wy+96*(1-up)+128*sk+1.4*sin(tm*2)); g.scale(a.dir*z,z); g.rotate((calm?0:0.03*sin(tm*1.7))-0.16*(1-up)+0.14*sk); if(sh>0&&sh<0.3)g.translate(-5*sin(sh/0.3*PI),0); hull(g,a.big,calm?-1:sh,tm); g.restore();
  if(!calm&&sh>=0&&sh<0.55)for(i=0;i<4;i++){ var q=u01((sh-i*0.03)/0.42),px=x+a.dir*z*(-31+i*20),py=wy-11*z; if(q<=0||q>=1)continue; var l=(a.big?40:32)*(1-q*q),ang=PI/2-(i-1.5)*0.32; G.glow(g,px,py+6,26*(1-q),'#ff8a1a',0.9); for(var k=-1;k<=1;k++)B.rib(g,[[px,py],[px+cos(ang+k*0.42)*l*(k?0.55:1)*a.dir,py+sin(ang+k*0.42)*l*(k?0.55:1)]],function(u){ return (k?4:7)*sin(PI*(0.16+0.84*u))*(1-q*0.6); },['#e03a08','#ffb030','#fffbe0'],1,1); }
  for(i=0;i<9;i++){ var wx=x+(i-4)*15,sp=Math.max(1-up,sk>0&&sk<1?sin(sk*PI):0); B.rib(g,B.tr(function(u){ return [wx-9+18*u,wy+3-(5+20*sp*hs(i,3))*sin(u*PI)-1.5*sin(tm*6+i)]; },0,1,8),function(u){ return 2.6*sin(PI*u)+0.4; },['#1a7a98',i%2?'#8af0e8':'#c8ffff','#ffffff'],0.95); } if(!calm&&sh>0.1)B.smoke(g,x,wy-4,104,62*(1-sk*0.5),time,17,['#4a4240','#cfc4b4'],0.34*(1-sk)*u01((sh-0.1)/0.3),V.lite?4:8);
} });
// 각성 때만 해골 깃발을 올린다
kind('hk_flag',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  if(p.a.cut||!K.B5)return; var t=V.gclk-p.a.at,up=V.calmN?1:K.G.back(u01((t-0.2)/0.4)),tm=V.calmN?0:time,i,n=14,s=-p.a.dir,px=x+p.a.dir*17,py=y-3-116*up,T=[],Bo=[]; if(up<=0.02)return; g.globalAlpha*=u01((p.dur-p.t)/0.4); g.fillStyle=ink; g.fillRect(px-2.3,py-4,4.6,y-60-py); g.fillStyle='#c8864a'; g.fillRect(px-1.2,py-3,2.4,y-62-py); g.fillStyle=gold; g.beginPath(); g.arc(px,py-5,3.2,0,TAU); g.fill();
  function w(q){ return 4.4*q*sin(q*6-tm*6); } for(i=0;i<=n;i++){ var q=i/n; T.push([px+s*q*58,py+w(q)]); Bo.push([px+s*q*(55-3*(i%2)),py+36+w(q-0.06)]); } g.beginPath(); T.forEach(function(c){ g.lineTo(c[0],c[1]); }); for(i=n;i>=0;i--)g.lineTo(Bo[i][0],Bo[i][1]); g.closePath(); g.strokeStyle='#d8c8b0'; g.lineWidth=2; g.lineJoin='round'; g.stroke(); g.fillStyle='#14101c'; g.fill(); g.save(); g.clip(); for(i=0;i<n;i++){ var d=T[i+1][1]-T[i][1]; g.fillStyle=d>0?'rgba(90,84,120,0.5)':'rgba(0,0,0,0.35)'; g.fillRect(Math.min(T[i][0],T[i+1][0])-0.3,py-10,4.8,60); } g.restore();
  g.save(); g.translate(px+s*29,py+17+w(0.5)); g.rotate(0.1*sin(tm*6)); g.lineCap='round'; [0.62,-0.62].forEach(function(r){ g.save(); g.translate(0,3); g.rotate(r); g.strokeStyle='#f4ecd8'; g.lineWidth=3; g.beginPath(); g.moveTo(-18,0); g.lineTo(18,0); g.stroke(); g.fillStyle='#f4ecd8'; [-18,18].forEach(function(e){ g.beginPath(); g.arc(e,-2,2.5,0,TAU); g.arc(e,2,2.5,0,TAU); g.fill(); }); g.restore(); }); g.fillStyle='#14101c'; g.beginPath(); g.arc(0,-1,11,0,TAU); g.fill(); g.fillStyle='#fffaf0'; g.beginPath(); g.arc(0,-2,9.4,0,TAU); g.fill(); g.fillRect(-5,4,10,8); g.fillStyle='#14101c'; g.beginPath(); g.ellipse(-3.8,-1.6,2.7,3.2,0.2,0,TAU); g.ellipse(3.8,-1.6,2.7,3.2,-0.2,0,TAU); g.fill(); g.beginPath(); g.moveTo(0,2); g.lineTo(-1.6,5); g.lineTo(1.6,5); g.fill(); g.fillRect(-2.6,8,0.9,4); g.fillRect(-0.45,8,0.9,4); g.fillRect(1.7,8,0.9,4); g.restore();
} });
function steel(g,k){      // 거대한 쇠갈고리 (원점은 소매 끝): 붉은 소매와 흰 깃, 금빛 잔, 푸른 쇠의 굽은 날
  var B=K.B5,C=B.tr(function(u){ if(u<0.3)return [0,-10-u/0.3*16]; var an=PI-(u-0.3)/0.7*4.1; return [17+cos(an)*17,-26-sin(an)*19]; },0,1,26),wf=function(z){ return z<0.55?4.6:4.6*Math.pow(1-(z-0.55)/0.45,0.75); }; B.rib(g,[[-30,46],[-16,28],[-3,12]],function(z){ return 15-3*z; },[ink,'#b81e24','#ff6a50'],1); B.rib(g,[[-21,40],[-8,20]],function(){ return 1.3; },[gold,gold,null],1); for(var i=0;i<5;i++){ g.fillStyle=ink; g.beginPath(); g.arc(-13+i*6,11-i*1.5,5.3,0,TAU); g.fill(); } for(i=0;i<5;i++){ g.fillStyle=i%2?'#ffffff':'#e4dce8'; g.beginPath(); g.arc(-13+i*6,11-i*1.5,4.3,0,TAU); g.fill(); } g.fillStyle=ink; g.beginPath(); g.moveTo(-11,6); g.lineTo(-7.6,-12); g.lineTo(7.6,-12); g.lineTo(11,6); g.fill(); g.fillStyle=gold; g.beginPath(); g.moveTo(-9,4.6); g.lineTo(-6,-10.6); g.lineTo(6,-10.6); g.lineTo(9,4.6); g.fill(); g.fillStyle=sun; g.beginPath(); g.moveTo(-6.6,4); g.lineTo(-4.4,-10); g.lineTo(-1.6,-10); g.lineTo(-2.6,4); g.fill(); g.fillStyle='#b86a14'; g.fillRect(-8,-2,16,1.6);
  B.rib(g,C,wf,[ink,'#7a92b4',null],1); B.rib(g,C.map(function(c,j){ return [c[0]-0.9,c[1]-1]; }),function(z){ return wf(z)*0.5; },['#dfeaf8','#eef6ff',null],1); if(k>0){ B.rib(g,C,wf,['#ff5a3a','#ff9a6a','#ffffff'],k*0.7,1); }
}
kind('hk_hook',{L:1,ink:true,draw:function(g,p,f,time,V){
  var a=p.a,w=M.visibleCaster(V,a),B=K.B5,G=K.G; if(!w||!B)return; var t=V.gclk-a.at,rd=a.ready==null?-1:V.gclk-a.ready,calm=V.calmN,up=calm?1:G.back(u01(t/0.14)),sl=calm||rd<0?0:G.out(u01(rd/0.13)),bk=calm?0:G.io(u01((rd-0.34)/0.4)),x=w.x*16+8,y=w.y*16,z=(a.big?1.3:1.1)*up,an=-0.75+1.5*sl-0.9*bk,R=36,hx=x+a.dir*(6+R*sin(an)),hy=y-26-R*cos(an)*0.8; g.globalAlpha*=u01((p.dur-p.t)/0.2);
  if(rd>=0&&rd<0.4&&!calm){ var q=u01(rd/0.4); for(var i=0;i<3;i++)B.rib(g,B.tr(function(u){ var b=-1.2+(1.5*sl+1)*u; return [x+a.dir*(8+(R+44-i*13)*sin(b)),y-24-(R+44-i*13)*cos(b)*0.9]; },q*0.8,1,20),function(u){ return (6-i*1.4)*B.drop(u); },i?['#a81c14','#ff6a4a','#ffe0d0']:['#3a6ab0','#a8d0ff','#ffffff'],1-q*0.7,1); } g.save(); g.translate(hx,hy); g.scale(a.dir*z,z); g.rotate(an*0.75+0.1); steel(g,rd>=0?1-u01(rd/0.35):0); g.restore(); if(rd>=0&&rd<0.3&&!calm)G.flare(g,hx+a.dir*22*z,hy-38*z+20*sl,36*sin(u01(rd/0.3)*PI),'#ffffff',1,0.3);
} });
// 실제로 배치된 포마다 심지를 붙인다. 셋의 등장은 엇갈려도 첫 발은 같은 순간이다.
kind('hk_fuse',{L:1,ink:true,draw:function(g,p,f,time,V){
  var w=V.vu[p.uid],B=K.B5,G=K.G;if(!w||w.gone||w.u.dead||w.u.veil||!B)return; var u=w.u,left=u._pt,q=V.calmN?0.5:u01(left/0.8),s=u.face<0?-1:1,x=w.x*16+8,y=w.y*16+4; if(left>K.PET[u.pet].pulse.first)return; var P=B.tr(function(v){ return [x-s*(8+13*v),y+1-9*sin(v*2.6)]; },0,Math.max(0.05,q),9),e=P[8]; B.rib(g,P,function(){ return 1.1; },[ink,'#e0a868',null],1); G.glow(g,e[0],e[1],12,'#ff7a1a',0.8); G.flare(g,e[0],e[1],9+3*sin(p.t*50),'#fff0b0',1,p.t*9); if(!M.compact(V))G.sparks(g,e[0],e[1],(p.t*3)%1,Math.floor(p.t*3),'#ffd060',{n:6,r:15,up:1,len:4});
} });
// 포구 불꽃은 sk2Pulse가 준 포에서만 나온다. 기술 자체의 피해와는 박자가 다르다.
kind('hk_smoke',{L:0,ink:true,draw:function(g,p,f,time,V,x,y){
  var w=V.vu[p.uid],G=K.G,B=K.B5; if(!w||w.gone||w.u.dead||w.u.veil||!B)return; var s=w.u.face<0?-1:1,mx=x+s*12,my=y-7,t=V.calmN?0.1:p.t,q=u01(t/0.3),i; if(q<1){ G.glow(g,mx+s*8,my,24*(1-q),'#ff8a1a',0.9); for(i=-2;i<=2;i++){ var l=(i?17-3*Math.abs(i):35)*(1-q*q),an=i*0.46-0.1; B.rib(g,[[mx,my],[mx+s*cos(an)*l,my+sin(an)*l]],function(u){ return (i?3:5.6)*sin(PI*(0.16+0.84*u))*(1-q*0.6); },['#e03a08','#ffb030','#fffbe0'],1,1); } } if(!V.calmN)G.puff(g,mx+s*(7+14*f),my-3,f,7,'#c8beb0',0.75,{n:M.compact(V)?2:5,r:10,s:8,rise:15});
} });
// 포탄이 실제로 맞은 자리마다: 튀는 쇳조각과 별 꼴 불꽃
kind('hk_salvo',{L:1,ink:true,draw:function(g,p,f,time,V,x,y){
  var B=K.B5,i; if(p.a.cut||!B)return; var q=V.calmN?0.5:out(f),n=M.compact(V)?4:8; y-=4; for(i=0;i<n;i++){ var an=i/n*TAU+0.3+x,l=(p.a.big?40:33)*q*(0.7+0.5*hs(i,Math.round(x))); B.rib(g,[[x+cos(an)*l*0.35,y+sin(an)*l*0.35],[x+cos(an)*l,y+sin(an)*l]],function(u){ return 3*(1-f)*B.drop(u); },['#e03a08','#ffb030','#fffbe0'],1,1); }
} });
function read(c,ev,i) {
  var a=c.deck,b=ev[i]; if(!b.last)return;
  while(++i<ev.length) {
    var h=ev[i];if(M.beatBoundary(h.t)||h.t==='sk2Pulse')break;
    if(h.t!=='hit'||h.by!==a.id||h.v<=0||b.ids.indexOf(h.id)<0)continue;
    var w=c.V.vu[h.id];
    if(w&&!w.gone&&!w.u.veil)c.fx('hk_salvo',{a:a,x:w.x,y:w.y,dur:0.46});
  }
}
// 겁을 주는 붉은 고리와, 포탄이 떨어진 자리의 그을음
kind('hk_fear', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, i, q, j, P = p.pts || [], fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.6 ? 1 - u01((fin - 0.6) / 2) : 1; g.globalAlpha *= u01((p.dur - t) / 0.7); y += 5; if (p.rat != null) { q = (t - p.rat) / 0.55; for (i = 0; i < 14 && q < 1; i++) { var an = i / 14 * TAU + 0.1; B.rib(g, [[x + cos(an) * (20 + 50 * out(q)), y + sin(an) * (10 + 25 * out(q))], [x + cos(an) * (34 + 66 * out(q)), y + sin(an) * (17 + 33 * out(q))]], function (z) { return 4 * (1 - q) * sin(PI * z); }, ['#a81c14', '#ff4a30', '#ffe0d0'], 1, 1); } if (q < 1) for (i = 0; i < 2; i++) G.ring(g, x, y, 12 + (100 - i * 26) * out(q), i ? '#ffd0a0' : '#ff3a24', (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.8 }); }
  if (fin >= 0) for (j = 0; j < P.length; j++) { B.crk(g, P[j][0], P[j][1] + 5, 27, 181 + j % 3, 0.9, cool, '#ff6a1a', '#ffe090', { n: 7, r0: 1 }); G.glow(g, P[j][0], P[j][1] + 5, 18, '#ff6a1a', 0.4 * cool, 0.5); }
} });
kind('hkc_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쇠공이 뱃전에서 포물선으로 날아와 꽂히고 터진다 (한 조각이 모두)
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var P = p.pts, j, t = f * p.dur; for (j = 0; j < P.length; j++) { var t0 = 0.02 + j * 0.035, px = P[j][0], py = P[j][1]; if (t < t0 + 0.03) { var q = u01((t + 0.03) / (t0 + 0.06)), bx = p.ox0 + (px - p.ox0) * q, by = p.oy0 - 14 + (py - p.oy0 + 14) * q - 46 * sin(q * PI); G.glow(g, bx, by, 15, '#ff8a1a', 0.7); g.fillStyle = '#16121c'; g.beginPath(); g.arc(bx, by, 5.4, 0, TAU); g.fill(); g.fillStyle = '#8a94a8'; g.beginPath(); g.arc(bx - 1.6, by - 1.8, 1.7, 0, TAU); g.fill(); continue; } var b = u01((t - t0) / 0.6); B.blast(g, px, py - 6, p.big ? 33 : 29, b, j * 3 + 5, null, V.lite ? 6 : 10); if (b < 1) G.ring(g, px, py + 5, 6 + 34 * out(b), '#ffe0a0', (1 - b) * (1 - b), { w: 4 * (1 - b) + 0.6 }); }
} });
both('captainhook', function (big) {
  return { motion: big ? '해골 깃발 아래 대포 셋 굴리기' : '쇠갈고리를 번뜩이고 대포를 굴리기',
    cast:function(c){
      open(c,'#c8282a',0.28,'dark');
      var a=M.bindCast(c,'deck',read,{big:big,dir:c.u.face<0 ? -1 : 1}), L=c.S.beats[1];
      c.fx('hk_deck',{a:a,x:c.ux,y:c.uy,sec:L,dur:L+3.1});
      if(big)c.fx('hk_flag',{a:a,x:c.ux,y:c.uy,dur:L+1.9});
      c.fx('hk_hook',{a:a,x:c.ux,y:c.uy,dur:L-0.05});
      c.hkF=c.fx('hk_fear',{x:c.ux,y:c.uy,dur:L+4});c.dim(L+1.6);K.G.buzz(c,14);
    },
    beat:function(c,i){
      if(!i){c.deck.ready=c.V.gclk;if(c.hkF)c.hkF.rat=c.hkF.t;c.sfx('shout').shake(0.14).light(c.ux,c.uy,40,'#ffd0a0',0.6,0.3);K.G.buzz(c,[20,40,20]);c.fx('sk2_say',{x:c.ux,y:c.uy,tid:c.u.id,lx:c.ux,ly:c.uy,T:'겁먹었나!',s:c.u.face<0?-1:1,dur:0.8});return;}
      var pts=[];c.hits(function(tx,ty){pts.push([tx*16+8,ty*16+4]);},8);
      if(pts.length)c.fx('hkc_boom',{x:(pts[0][0]-8)/16,y:(pts[0][1]-4)/16,pts:pts,ox0:c.ux*16+8,oy0:c.uy*16,big:big,dur:1});
      if(c.hkF){c.hkF.fat=c.hkF.t;c.hkF.pts=pts;}
      c.deck.shot=c.V.gclk;c.sfx('boom').boom('slam').flash('#ffd0a0',0.08).wash('#ff7a2a',0.06,0.7).stop(0.06).light(c.ux,c.uy,50,'#ffb04a',0.8,0.5);if(!c.calm)c.shake(big?0.45:0.34);K.G.buzz(c,[80,40,150]);
      [0.22,0.44].forEach(function(d,j){c.at(d,function(c2){c2.shake(0.2-0.07*j);});});
    },
    cancel:function(c){M.cancelCast(c);if(c.hkF)c.hkF.t=c.hkF.dur;} };
});
})();

// ── 요르 (이어받은 바퀴에 새로 그림): 검은 치맛자락이 붉은 안감을 뒤집으며 적 사이를 꺾어 지난다 → 박자마다 커다란 금빛 바늘이 적을 가로질러 꽂히고 붉은 초승달이 벤다 → 마지막에 가시덩굴이 땅을 뚫고 오르고 거대한 붉은 장미가 한 겹씩 핀다
//    → 장미가 흩어져 꽃잎 비가 되고 덩굴은 천천히 시든다 ──
var YR = { k: '#0c0a14', d: '#5a0a1c', r: '#e8203e', rl: '#ffb0bc', y: '#ffd04a', yl: '#fff8d8' };
function yrNeedle(g, x, y, an, L, k) {      // 금빛 긴 바늘: 둥근 고리 머리와 뾰족한 끝
  var B = K.B5, c = cos(an), s = sin(an); B.rib(g, [[x - c * L, y - s * L], [x - c * L * 0.3, y - s * L * 0.3], [x, y]], function (z) { return 2.7 * k * (1 - z * 0.92); }, ['#3a2208', YR.y, YR.yl], 1); g.save(); g.translate(x - c * (L + 5), y - s * (L + 5)); g.strokeStyle = '#3a2208'; g.lineWidth = 3.4 * k; g.beginPath(); g.arc(0, 0, 3 * k, 0, TAU); g.stroke(); g.strokeStyle = YR.y; g.lineWidth = 1.5 * k; g.stroke(); g.restore(); }
kind('yr_path', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 치맛자락: 검은 비단이 굽이치며 길을 따라 흐르고 붉은 안감이 뒤집힌다
  var G = K.G, B = K.B5; if (!G || !B) return; var P2 = p.pts, n = P2.length - 1, t = p.t, a = 1 - u01((t - p.z) / 0.3); if (n < 1 || a <= 0) return; function at(v) { v = Math.max(0, Math.min(n, v)); var j = Math.min(n - 1, Math.floor(v)), r = v - j, A = P2[j], C = P2[j + 1], dx = C[0] - A[0], dy = C[1] - A[1], b = (j % 2 ? -1 : 1) * 0.34 * sin(r * PI); return [A[0] + dx * r - dy * b, A[1] + dy * r + dx * b - 5]; } var q = n * G.io(u01(t / p.z)), i, len = Math.min(q, 1.15); if (V.calmN) { q = n; len = 1; } for (i = 0; i < 3; i++) B.rib(g, B.tr(function (u) { var c = at(q - len * (1 - u)), w = (1 - u) * (7 + 5 * i) * sin(u * 9 - time * 13 + i * 2); return [c[0] + w * 0.4, c[1] + w + i * 2 - 4]; }, 0, 1, 24), function (z) { return (13 - 4 * i) * Math.pow(z, 0.6) * (1 - 0.45 * z); }, [YR.rl, i === 1 ? YR.r : YR.k, i === 1 ? '#ff8a98' : '#3a3450'], a); var h = at(q), h0 = at(q - 0.06), an = Math.atan2(h[1] - h0[1], h[0] - h0[0]); G.glow(g, h[0], h[1], 19, YR.r, 0.6 * a); g.globalAlpha *= a; yrNeedle(g, h[0] + cos(an - 0.24) * 27, h[1] + sin(an - 0.24) * 27 - 4, an - 0.24, 25, 1); yrNeedle(g, h[0] + cos(an + 0.3) * 25, h[1] + sin(an + 0.3) * 25, an + 0.3, 23, 1);
} });
kind('yr_stab', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 박자의 찌르기 (한 조각이 모두): 하늘에서 꽂히는 큰 바늘과 붉은 초승달
  var G = K.G, B = K.B5; if (!G || !B) return; var P = p.pts, j, t = p.t, a = 1 - u01((t - 0.16) / 0.2), i; for (j = 0; j < P.length; j++) { var s = (p.i + j) % 2 ? 1 : -1, an = PI / 2 + s * (0.35 + 0.35 * hs(p.i, j)), px = P[j][0], py = P[j][1] - 5, d = V.calmN ? 0 : 90 * (1 - u01(t / 0.05)), q = u01(t / 0.3), b0 = p.i * 1.7 + j * 2; if (!V.calmN) { B.rib(g, B.tr(function (u) { var b = b0 + s * 3.4 * u, r = 25 + 7 * sin(u * PI); return [px + cos(b) * r, py + sin(b) * r * 0.72]; }, q * 0.7, Math.min(1, t / 0.07), 16), function (z) { return 6.6 * B.drop(z); }, [YR.d, YR.r, '#ffffff'], a, 1); B.rib(g, [[px - cos(an) * 130, py - sin(an) * 130], [px, py]], function (z) { return 4 * z * (1 - q); }, ['#c88a14', YR.y, '#ffffff'], a, 1); } g.save(); g.globalAlpha *= a; yrNeedle(g, px - cos(an) * (d - 7), py - sin(an) * (d - 7), an, 46, 1.25); g.restore(); if (t < 0.22) G.flare(g, px, py, 25 * (1 - t / 0.22), '#ffffff', 1, an); if (!V.calmN) for (i = 0; i < 5; i++) { var b2 = i * 1.26 + p.i, r3 = 9 + 34 * out(q); yrPetal(g, px + cos(b2) * r3, py + sin(b2) * r3 * 0.7 + 14 * q * q, 3.6, b2 + q * 5, time * 9 + i, 1 - q); } }
} });
function yrPetal(g, x, y, r, an, fl, a) { if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(an); g.scale(1, 0.35 + 0.65 * Math.abs(cos(fl))); g.globalAlpha *= a; g.fillStyle = YR.d; g.beginPath(); g.moveTo(-r * 1.3, 0); g.quadraticCurveTo(-r * 0.3, -r * 1.25, r * 1.1, -r * 0.6); g.quadraticCurveTo(r * 0.8, 0, r * 1.1, r * 0.6); g.quadraticCurveTo(-r * 0.3, r * 1.25, -r * 1.3, 0); g.fill(); g.scale(0.78, 0.74); g.fillStyle = YR.r; g.beginPath(); g.moveTo(-r * 1.3, 0); g.quadraticCurveTo(-r * 0.3, -r * 1.25, r * 1.1, -r * 0.6); g.quadraticCurveTo(r * 0.8, 0, r * 1.1, r * 0.6); g.quadraticCurveTo(-r * 0.3, r * 1.25, -r * 1.3, 0); g.fill(); g.fillStyle = '#ff8a9a'; g.beginPath(); g.ellipse(r * 0.4, -r * 0.2, r * 0.42, r * 0.22, 0.2, 0, TAU); g.fill(); g.restore(); }
function yrRose(g, x, y, R, op, a, rot) {      // 큰 장미: 바깥 잎부터 안쪽 소용돌이까지 네 겹. op 0~1 로 벌어진다
  var l, i; g.save(); g.translate(x, y); g.globalAlpha *= a; g.lineJoin = 'round'; for (l = 0; l < 4; l++) { var k = K.G.back(u01(op * 1.9 - (3 - l) * 0.3)), n = [6, 5, 4, 3][l], r = R * [1, 0.76, 0.53, 0.32][l] * k; if (k <= 0.02) continue; for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU + l * 0.55 + rot); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * 0.1, -r * 0.75, r * 0.72, -r * 0.82, r * 0.98, -r * 0.3); g.quadraticCurveTo(r * 1.07, 0, r * 0.97, r * 0.34); g.bezierCurveTo(r * 0.72, r * 0.72, r * 0.2, r * 0.55, 0, 0); g.closePath(); g.strokeStyle = '#2a0410'; g.lineWidth = 2; g.stroke(); g.fillStyle = ['#a80c28', '#c8142e', '#e0203c', '#f03a52'][l]; g.fill(); g.fillStyle = 'rgba(50,0,16,0.32)'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(r * 0.2, r * 0.1, r * 0.6, r * 0.5, r * 0.9, r * 0.42); g.bezierCurveTo(r * 0.66, r * 0.7, r * 0.2, r * 0.55, 0, 0); g.fill(); g.strokeStyle = '#ff8a98'; g.lineWidth = Math.max(0.8, r * 0.05); g.beginPath(); g.moveTo(r * 0.5, -r * 0.66); g.quadraticCurveTo(r * 0.86, -r * 0.56, r * 0.94, -r * 0.22); g.quadraticCurveTo(r * 1.02, 0, r * 0.94, r * 0.28); g.stroke(); g.restore(); } } g.strokeStyle = '#7a0820'; g.lineWidth = R * 0.05; g.beginPath(); for (i = 0; i <= 22; i++) { var an = i * 0.48 + rot, q = R * 0.2 * i / 22 * Math.min(1, op * 2); g.lineTo(cos(an) * q, sin(an) * q); } g.stroke(); g.restore(); }
kind('yr_vine', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 가시덩굴: 땅을 뚫고 바깥으로 휘어 오른다. 오래 남아 시든다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), N = V.lite ? 5 : p.big ? 10 : 7, i, hot = 1 - u01((t - 0.8) / 2); y += 6; G.soft(g, x, y, 60, '#14060a', 0.65 * a, 0.5); G.glow(g, x, y, 62, YR.r, 0.4 * hot, 0.5); B.crk(g, x, y, 80, 221, 0.9 * a, hot, YR.r, YR.rl, { n: 9, r0: out(u01(t / 0.13)) }); for (i = 0; i < N; i++) { var an = i / N * TAU + 0.3, k = V.calmN ? 1 : out(u01((t - 0.02 * i) / 0.32)) * (1 - 0.35 * u01((t - 2.4) / 1.6)), s = cos(an) < 0 ? -1 : 1, bx = x + cos(an) * 27, by = y + sin(an) * 14, H = (sin(an) > 0.4 ? 24 : 56) + 14 * hs(i, 3), P; if (k < 0.05) continue; P = B.tr(function (u) { return [bx + s * (8 + 34 * u) * u * (0.4 + Math.abs(cos(an))) + 7 * sin(u * 8 + i), by - H * sin(u * 2.1)]; }, 0, k, 16); B.rib(g, P, function (z) { return 4.4 * (1 - z * 0.85); }, ['#08140c', '#1e5a30', '#7ac87a'], a); g.fillStyle = '#08140c'; for (var j = 2; j < 15; j += 2) { var c = P[j], d = P[j + 1], l = Math.atan2(d[1] - c[1], d[0] - c[0]) + (j % 4 ? 1.3 : -1.3); g.save(); g.globalAlpha *= a; g.translate(c[0], c[1]); g.rotate(l); g.beginPath(); g.moveTo(0, -2.2); g.lineTo(9 * (1 - j / 22), 0); g.lineTo(0, 2.2); g.fill(); g.restore(); } if (i % 2 === 0 && k > 0.8) yrRose(g, P[15][0], P[15][1], 9, u01((t - 0.4) / 0.4), a, i); }
} });
kind('yr_rose', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 머리 위에 커다란 장미가 피었다가 꽃잎으로 흩어진다. 꽃잎 비가 오래 내린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, R = p.big ? 52 : 43, cy = y - 72, br = u01((t - 0.95) / 0.3), Q = B.scr(V); if (t < 0.6) for (i = 0; i < 3; i++) { q = u01((t - i * 0.08) / 0.55); if (q > 0 && q < 1) G.ring(g, x, y + 5, 10 + 104 * out(q), i === 1 ? '#ffffff' : YR.r, (1 - q) * (1 - q), { w: 8 * (1 - q) + 0.8 }); } if (!V.calmN && t < 0.35) for (i = 0; i < 4; i++) { var b0 = i * 1.57 + 0.4; B.rib(g, B.tr(function (u) { var b = b0 + 2.2 * u, r = 34 + 66 * u; return [x + cos(b) * r, y - 8 + sin(b) * r * 0.6]; }, u01((t - 0.06) / 0.25), Math.min(1, t / 0.1), 16), function (z) { return 10 * B.drop(z); }, [YR.d, YR.r, '#ffffff'], 1, 1); } if (br < 1 || V.calmN) { G.glow(g, x, cy, R * 1.7, YR.r, 0.5 * (1 - br)); yrRose(g, x, cy, R * (1 + 0.35 * br), V.calmN ? 1 : u01(t / 0.5), V.calmN ? u01((p.dur - t) / 1) : 1 - br, 0.25 * t); } if (V.calmN) return; var a = u01((p.dur - t) / 1); if (t > 0.95) for (i = 0; i < (V.lite ? 10 : 26); i++) { q = t - 0.95; var an = i * 2.4, d = (20 + 76 * hs(i, 3)) * out(u01(q / 0.8)); yrPetal(g, x + cos(an) * d * 1.2 + 9 * sin(t * 2.2 + i), cy + sin(an) * d * 0.7 + 22 * q * (0.7 + 0.6 * hs(i, 5)), 4 + 2.6 * hs(i, 7), an + t * 1.6, t * 4 + i, a); } for (i = 0; i < (V.lite ? 5 : 11); i++) { q = (t * (0.24 + 0.1 * hs(i, 4)) + hs(i, 6)) % 1; yrPetal(g, Q.x0 + Q.w * hs(i, 8) + 12 * sin(t * 2 + i), Q.y0 + (y + 44 - Q.y0) * q, 3.6 + 2 * hs(i, 2), t * 2 + i, t * 5 + i, a * Math.min(1, t * 2, q * 7, (1 - q) * 5)); }
} });
both('yor', function (big) { var L = last('yor', big);
  return { motion: big ? '적 셋 둘레를 돌며 장미 흩날리기' : '치맛자락으로 적 셋 사이 꺾어 지나기',
    cast: function (c) { open(c, '#e83a5a', L + 1.4, 'swoosh'); var P2 = [[c.ux * 16 + 8, c.uy * 16]]; (c.e.tiles || []).slice(0, 3).forEach(function (t) { P2.push([t[0] * 16 + 8, t[1] * 16]); }); if (big) P2 = P2.concat(P2.slice(1)); c.yrP = c.fx('yr_path', { x: c.ux, y: c.uy, pts: P2, z: L, dur: L + 0.4 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.yrP) c.yrP.t = c.yrP.dur; },
    beat: function (c, i, last2) { var pts = [], sx = 0, sy = 0;
      c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); sx += tx; sy += ty; }, 6);
      if (pts.length) c.fx('yr_stab', { x: sx / pts.length, y: sy / pts.length, pts: pts, i: i, dur: 0.4 });
      if (!last2) { c.sfx('swoosh').shake(0.14).stop(0.02); K.G.buzz(c, 18); return; }
      if (pts.length) { c.fx('yr_vine', { x: sx / pts.length, y: sy / pts.length, big: big, dur: 4.3 }); c.fx('yr_rose', { x: sx / pts.length, y: sy / pts.length, big: big, dur: 4.4 }); }
      c.sfx('slash').boom('slam').flash(YR.rl, 0.07).wash(YR.r, 0.06, 0.7).shake(big ? 0.45 : 0.34).stop(0.06); K.G.buzz(c, [60, 30, 120]); c.at(0.25, function (c2) { c2.shake(0.16); }); c.at(0.95, function (c2) { c2.sfx('swoosh').shake(0.1); }); } };
});

// ── 아냐 (이어받은 바퀴에 새로 그림): 커다란 땅콩 봉지가 거꾸로 들려 땅콩이 쏟아진다 → 땅콩이 통통 튀어 아군마다 가서 톡 깨지고 하트가 솟는다 → 마지막에 집채만 한 땅콩이 떨어져 쩍 갈라지고, 크레파스로 그린 무지개가 화면을 가로지른다
//    → 무지개 아래로 하트와 별이 오래 둥실거린다. 싸우는 기술이 아니라 신나고 귀엽게 ──
var AY = { p: '#ff8ac0', pd: '#d83a78', pl: '#fff0f8', n: '#e0ac6a', nd: '#8a5a28', nl: '#ffe8c0', k: '#3a1a24' };
function ayHeart(g, x, y, s) {      // 하트: 어두운 테 · 분홍 · 밝은 볼
  if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s);
  [[1.18, AY.k], [1, AY.pd], [0.8, '#ff6a9a']].forEach(function (L, i) { g.save(); g.scale(L[0], L[0]); g.translate(i === 2 ? -0.4 : 0, i === 2 ? -0.5 : 0); g.fillStyle = L[1]; g.beginPath(); g.moveTo(0, 4); g.bezierCurveTo(-7, -2, -3, -7, 0, -3); g.bezierCurveTo(3, -7, 7, -2, 0, 4); g.fill(); g.restore(); });
  g.fillStyle = AY.pl; g.beginPath(); g.ellipse(-2, -2.6, 1.3, 0.8, -0.5, 0, TAU); g.fill(); g.restore();
}
function ayNut(g, x, y, k, r, half) {      // 땅콩: 허리가 잘록한 껍데기와 그물 무늬. half 가 있으면 한쪽 껍데기 (속에 알 둘)
  g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.lineJoin = 'round'; function sh(w) { g.beginPath(); g.moveTo(0, -11 - w); g.bezierCurveTo(9 + w, -11 - w, 8 + w, -3, 4.6 + w, -0.6); g.bezierCurveTo(9.6 + w, 2, 9 + w, 11 + w, 0, 11 + w); g.bezierCurveTo(-9 - w, 11 + w, -9.6 - w, 2, -4.6 - w, -0.6); g.bezierCurveTo(-8 - w, -3, -9 - w, -11 - w, 0, -11 - w); g.closePath(); } sh(1.1); g.fillStyle = AY.k; g.fill(); sh(0); g.fillStyle = half ? AY.nl : AY.n; g.fill(); g.save(); g.clip(); if (half) { g.fillStyle = '#c88a4a'; g.beginPath(); g.ellipse(0, -5.4, 4.8, 4.3, 0, 0, TAU); g.ellipse(0, 5.2, 5.4, 4.7, 0, 0, TAU); g.fill(); g.fillStyle = '#f0b878'; g.beginPath(); g.ellipse(-1, -6.2, 3.2, 2.6, 0, 0, TAU); g.ellipse(-1, 4.2, 3.6, 2.9, 0, 0, TAU); g.fill(); } else { g.fillStyle = 'rgba(120,70,24,0.35)'; g.beginPath(); g.ellipse(6, 2, 4, 13, 0, 0, TAU); g.fill(); g.fillStyle = AY.nl; g.beginPath(); g.ellipse(-3.4, -5.6, 2.2, 3.2, 0.2, 0, TAU); g.ellipse(-3.8, 4.6, 2.2, 3.4, 0.2, 0, TAU); g.fill(); g.strokeStyle = 'rgba(120,70,24,0.7)'; g.lineWidth = 0.7; g.beginPath(); for (var i = -2; i <= 2; i++) { g.moveTo(i * 3.2, -12); g.quadraticCurveTo(i * 1.4, 0, i * 3.4, 12); } for (i = -3; i <= 3; i++) { g.moveTo(-9, i * 3.3); g.quadraticCurveTo(0, i * 3.3 + 1.6, 9, i * 3.3); } g.stroke(); } g.restore(); g.restore(); }
function ayStar(g, x, y, r, rot, c) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); for (var i = 0; i < 10; i++) { var q = i % 2 ? r * 0.48 : r; g.lineTo(cos(i * PI / 5 - PI / 2) * q, sin(i * PI / 5 - PI / 2) * q); } g.closePath(); g.lineJoin = 'round'; g.strokeStyle = AY.k; g.lineWidth = 2.2; g.stroke(); g.fillStyle = c; g.fill(); g.restore(); }
kind('an_bag', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 봉지: 들려 올라와 기울어지고, 박자마다 흔들려 땅콩이 쏟아진다 (글자 없음, 하트 하나)
  var G = K.G; if (!G) return; var o = follow(V, p), t = p.t, a = Math.min(1, t * 10) * u01((p.z + 0.45 - t) / 0.25), lb = p.at.length ? t - p.at[p.at.length - 1] : 9, up = V.calmN ? 1 : G.back(u01(t / 0.25)), tl = V.calmN ? 1.9 : 2.1 * G.io(u01((t - 0.18) / 0.22)) + 0.35 * sin(t * 30) * Math.max(0, 1 - lb / 0.35), bx = o[0], by = o[1] - 52 * up, i; if (a <= 0) return; g.save(); g.globalAlpha *= a; G.glow(g, bx, by, 40, AY.p, 0.5); g.translate(bx, by); g.rotate(p.s * tl); g.scale(1.25, 1.25); g.lineJoin = 'round'; function pg(q, c, k) { g.beginPath(); for (var j = 0; j < q.length; j += 2) g.lineTo(q[j], q[j + 1]); g.closePath(); if (k) { g.strokeStyle = AY.k; g.lineWidth = 2.6; g.stroke(); } g.fillStyle = c; g.fill(); } for (i = -1; i <= 1; i++) ayNut(g, i * 7, -19, 0.62, i * 0.6); pg([-14, -17, -9, -14, -5, -18, 0, -14, 5, -18, 9, -14, 14, -17, 13, 17, -13, 17], '#f4d8a8', 1); pg([-14, -17, -9, -14, -5, -18, -6, 17, -13, 17], '#fff4dc'); pg([8, -14.6, 14, -17, 13, 17, 7, 17], '#d8a870'); pg([-13.6, -6, 13.6, -6, 13.2, 9, -13.2, 9], AY.p); pg([-13.6, -6, -6, -6, -6, 9, -13.2, 9], '#ffb8dc'); ayHeart(g, 0, 2, 1.35); g.restore();
  for (i = 0; i < p.at.length; i++) { var q = u01((t - p.at[i]) / 0.7); if (q < 1) { G.ring(g, o[0], o[1] + 8, 10 + 100 * out(q), i % 2 ? '#ffffff' : AY.p, (1 - q) * (1 - q), { w: 5 * (1 - q) + 0.8 }); } }
} });
kind('an_nut', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 통통 튀어 가는 땅콩, 닿으면 톡 갈라져 하트가 솟는다
  var G = K.G, B = K.B5; if (!G || !B) return; var I = p.ids, j, w, ox, oy, q, t = p.t; for (j = 0; j < I.length; j++) { w = V.vu[I[j]]; if (!w || w.gone) continue; ox = w.x * 16 + 8; oy = w.y * 16 + 4; q = V.calmN ? 1 : u01((t - j * 0.025) / 0.42); function at(v) { return [p.sx + (ox - p.sx) * v, p.sy + (oy - 12 - p.sy) * v - Math.abs(sin(v * PI * 2.5)) * 30 * (1 - v * 0.5)]; } if (q < 1) { var c = at(q); G.soft(g, c[0], p.sy + 26 + (oy - p.sy - 18) * q, 6, AY.k, 0.4, 0.5); B.rib(g, B.tr(function (u) { return at(Math.max(0, q - 0.26 * (1 - u))); }, 0, 1, 10), function (z) { return 4.6 * z; }, ['#ffffff', j % 3 === 1 ? '#8ad8ff' : j % 3 === 2 ? '#ffe070' : AY.p, null], 0.85); ayNut(g, c[0], c[1], 0.92, q * 11 + j); continue; }
    var b = t - 0.42 - j * 0.025, z = u01(b / 0.7), fa = 1 - u01((b - 0.75) / 0.35), s; if (fa <= 0) continue; G.glow(g, ox, oy, 22, AY.p, 0.35 * fa); for (s = -1; s <= 1; s += 2) { g.save(); g.globalAlpha *= 1 - u01((b - 0.35) / 0.35); ayNut(g, ox + s * (4 + 20 * out(z)), oy - 12 - 22 * 4 * z * (1 - z) * 0.7 + 16 * z, 0.8, s * (0.4 + 3 * z), 1); g.restore(); } var h = G.back(u01(b / 0.2)); g.save(); g.globalAlpha *= fa; ayHeart(g, ox, oy - 20 - 15 * out(z), 2.2 * h); g.restore(); if (b < 0.3 && !V.calmN) for (s = 0; s < 6; s++) ayStar(g, ox + cos(s * 1.05 + j) * 25 * out(b / 0.3), oy - 14 + sin(s * 1.05 + j) * 19 * out(b / 0.3), 3.6 * (1 - b / 0.3), s, ['#ffe04a', '#8ad8ff', '#ffffff'][s % 3]); }
} });
kind('an_bow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 크레파스 무지개: 거친 줄이 왼쪽에서 오른쪽으로 그어진다 (땅 쪽에 그려 사람을 가리지 않는다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), i, C = ['#ff5a6a', '#ffa040', '#ffe04a', '#6ae070', '#5ab8ff', '#b07aff'], R = 92; G.glow(g, x, y + 4, 64, AY.p, 0.4 * a, 0.5); for (i = 0; i < 6; i++) { var k = V.calmN ? 1 : G.io(u01((t - 0.12 - i * 0.045) / 0.42)); if (k <= 0) continue; B.rib(g, B.tr(function (u) { var an = PI + u * PI, r = R - i * 7.4 + 0.9 * sin(u * 60 + i * 5); return [x + cos(an) * r, y + 8 + sin(an) * r * 1.08]; }, 0, k, 30), function (z) { return 3.5 + 0.7 * sin(z * 70 + i * 3); }, [i ? C[i] : '#ffffff', C[i], 'rgba(255,255,255,0.45)'], a * 0.94); } if (t > 0.5) for (i = -1; i <= 1; i += 2) for (var j = 0; j < 4; j++) { var h = G.back(u01((t - 0.5 - j * 0.04) / 0.25)); g.save(); g.globalAlpha *= a; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + i * (R - 18) + (j - 1.5) * 11, y + 8 - (j % 3 ? 7 : 1) + sin(time * 2 + j), 10 * h, 0, TAU); g.fill(); g.restore(); }
} });
kind('an_love', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 큰 땅콩이 쿵 떨어져 갈라지고, 그 속에서 하트와 별이 솟구쳐 둥실거린다
  var G = K.G; if (!G) return; var t = p.t, a = u01((p.dur - t) / 1), i, q, s, cy = y - 38, C = ['#ffe04a', '#8ad8ff', '#9af0a0', '#ffffff']; if (!V.calmN) { var fl = u01(t / 0.1), op = out(u01((t - 0.14) / 0.3)), fa = 1 - u01((t - 0.7) / 0.3); if (fa > 0) { g.save(); g.globalAlpha *= fa; G.glow(g, x, cy, 66 * op, '#fff0a0', 0.8); if (!op) { g.save(); g.translate(x, cy - 130 * (1 - fl * fl)); g.scale(1 + 0.14 * u01((t - 0.09) / 0.03), 1); ayNut(g, 0, 0, 3.1, 0.12); g.restore(); } else for (s = -1; s <= 1; s += 2) ayNut(g, x + s * 42 * op, cy + 10 * op * op, 3.1, s * 0.85 * op, 1); g.restore(); } for (i = 0; i < 2; i++) { q = u01((t - 0.1 - i * 0.1) / 0.6); if (q > 0 && q < 1) G.ring(g, x, y + 8, 12 + 110 * out(q), i ? '#ffffff' : AY.p, (1 - q) * (1 - q), { w: 8 * (1 - q) + 0.8 }); } }
  for (i = 0; i < (V.lite || V.calmN ? 8 : 22); i++) { q = t - 0.16 - 0.012 * i; if (q < 0) continue; var an = -PI / 2 + (hs(i, 3) - 0.5) * 2.7, d = (46 + 66 * hs(i, 5)) * out(u01(q / 0.8)), X = x + cos(an) * d * 1.15 + 5 * sin(time * 1.7 + i * 2), Y = cy + sin(an) * d + 6 * sin(time * 1.3 + i) - 5 * q, k = G.back(u01(q / 0.25)) * (1 + 0.1 * sin(time * 5 + i)); g.save(); g.globalAlpha *= a; if (i % 2) ayHeart(g, X, Y, (1.1 + 1 * hs(i, 7)) * k); else ayStar(g, X, Y, (4 + 3.4 * hs(i, 7)) * k, time * 0.8 * (i % 4 ? 1 : -1) + i, C[(i >> 1) % 4]); g.restore(); }
} });
both('anya', function (big) { var Z = last('anya', big);
  return { motion: big ? '땅콩을 세 번 나눠 던지기' : '와쿠와쿠, 땅콩을 튀겨 보내기',
    cast: function (c) { var s = c.u && c.u.face < 0 ? -1 : 1; open(c, '#ff9ac8', Z + 1.6, 'heal'); c.anB = c.fx('an_bag', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: s, at: [], z: Z, dur: Z + 1 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '땅콩 좋아!' : '와쿠와쿠!', s: s, c: [AY.k, '#ffffff', AY.pd], dur: 0.9 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.anB) c.anB.t = c.anB.dur; },
    beat: function (c, i, L) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.anB) c.anB.at.push(c.anB.t);
      if (I.length && (q = c.pos(I[0]))) c.fx('an_nut', { x: q[0], y: q[1], ids: I, sx: c.ux * 16 + 8, sy: c.uy * 16 - 42, dur: 1.75 });
      c.sfx(i ? 'tap' : 'heal').light(c.ux, c.uy, 40, AY.p, 0.3, 0.4); K.G.buzz(c, L ? [40, 30, 80] : 20); c.at(0.42, function (c2) { c2.sfx('tap').shake(0.06); });
      if (L) { c.fx('an_bow', { x: c.ux, y: c.uy, dur: 4.6 }); c.fx('an_love', { x: c.ux, y: c.uy, dur: 4.6 }); c.sfx('cle_bell').flash(AY.pl, 0.06).wash(AY.p, 0.06, 0.8).shake(0.2); } } };
});

// ── 차현수 (이어받은 바퀴에 새로 그림): 어깨에서 칼날 깃의 검은 날개가 찢고 나와 사람 키 세 배로 펼쳐진다 (각성은 둘) → 박자마다 날개가 몸을 축으로 돌며 둘레를 통째로 쓸고, 굵은 먹빛 호와 흰 날빛이 남는다 → 마지막에 날개를 높이 세웠다가 땅에 꽂는다: 검은 깃 칼들이 둥글게 솟구친다
//    → 깃 칼이 하나씩 재처럼 부서지고 검은 깃털이 오래 내린다 ──
var HS5 = { k: '#07060e', d: '#26243e', v: '#8a7af8', l: '#eceaff', r: '#e83048' };
function wing(g, x, y, a, s, k, sw, n) {      // 날개: 굽은 뼈대와 길고 뾰족한 칼날 깃. 안쪽부터 바깥으로 길어진다
  if (a <= 0 || k <= 0) return; var B = K.B5, N = n || 11, i; g.save(); g.globalAlpha *= a; g.translate(x + 5 * s, y - 12); g.scale(s, 1); g.rotate(sw); function bone(u) { return [(4 + 50 * u) * k, (-34 * sin(u * 2.35)) * k]; } for (i = 0; i < N; i++) { var u = 1 - i / (N - 1), b = bone(u * 0.95), th = 1.45 - 1.65 * Math.pow(u, 1.25), L = (22 + 44 * Math.pow(u, 0.8)) * k, c = cos(th), q = sin(th); B.rib(g, [[b[0], b[1]], [b[0] + c * L * 0.5 - q * 3 * k, b[1] + q * L * 0.5 + c * 3 * k], [b[0] + c * L, b[1] + q * L]], function (z) { return 5.2 * k * (1 - z * z) * (0.55 + 0.45 * sin(PI * Math.min(1, z * 1.6 + 0.2))); }, [HS5.v, HS5.k, i % 2 ? '#3a3660' : '#57508c'], 1); } B.rib(g, B.tr(bone, 0, 1, 14), function (z) { return 5 * k * (1 - 0.72 * z); }, [HS5.v, HS5.k, '#6a62a8'], 1); var t0 = bone(1); B.rib(g, [t0, [t0[0] + 9 * k, t0[1] + 3 * k], [t0[0] + 13 * k, t0[1] + 11 * k]], function (z) { return 2.6 * k * (1 - z); }, [HS5.v, '#3a3660', null], 1); g.restore(); }
kind('hs_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 날개(사람들 뒤)와 땅: 먹물 같은 그늘, 끝에는 둥글게 솟는 깃 칼
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, bt = p.bt, n = bt.length, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.7 ? 1 - u01((fin - 0.7) / 2) : 1, end = u01((p.dur - t) / 0.9), calm = V.calmN, i, q, Y = y + 6, Zt = bt[n - 1]; B.blot(g, x, Y, 54, calm ? 0 : time * 0.7, 3, ['#08060e', '#14102a'], 0.8 * end * Math.min(1, t * 6), 0.1); G.glow(g, x, Y, 58, HS5.v, 0.28 * cool * end, 0.5); if (fin >= 0) { B.crk(g, x, Y, 88, 241, 0.9 * end, cool, HS5.v, HS5.l, { n: 9, r0: calm ? 1 : out(u01(fin / 0.13)) }); }
  var pop = calm ? 1 : G.back(u01(t / 0.24)), sw = 0, k = (p.big ? 1.3 : 1.22) * pop, wa = calm ? end : 1 - u01((fin - 0.45) / 0.5), fl = calm ? 0 : 0.06 * sin(time * 5); if (!calm) { for (i = 0; i < n - 1; i++) { var d = t - bt[i]; if (d > -0.12 && d < 0.26) sw = (i % 2 ? -1 : 1) * (d < 0 ? -0.7 * (1 + d / 0.12) : 0.95 * (1 - u01((d - 0.05) / 0.21))); } if (t > Zt - 0.28) sw = fin < 0 ? -1.05 * G.io(u01((t - Zt + 0.28) / 0.2)) : 1.15 * out(u01(fin / 0.06)) * (1 - 0.5 * u01((fin - 0.3) / 0.3)); } wing(g, x, y, wa, 1, k, sw + fl, V.lite ? 8 : 11); if (p.big) wing(g, x, y, wa, -1, k, (t > Zt - 0.28 ? sw : -sw) + fl, V.lite ? 8 : 11);
  if (fin >= 0) { var N = V.lite ? 8 : p.big ? 16 : 12, D = []; for (i = 0; i < N; i++) { var an = i / N * TAU + 0.15, r = (p.big ? 50 : 44) + 11 * (i % 2); D.push([Y + sin(an) * r * 0.5, x + cos(an) * r, i, an]); } D.sort(function (b, c) { return b[0] - c[0]; }); D.forEach(function (e) { var u = calm ? 1 : G.back(u01((fin - 0.014 * e[2]) / 0.13)), dn = u01((fin - 1.3 - 0.07 * e[2]) / 0.7), h = (e[0] > Y + 8 ? 30 : 62) * (0.75 + 0.5 * hs(e[2], 3)) * u, ln = cos(e[3]) * 15; if (dn >= 1) return; G.glow(g, e[1], e[0], 12, HS5.v, 0.6 * (1 - dn), 0.5); g.save(); g.globalAlpha *= (1 - dn) * end; B.rib(g, [[e[1], e[0] + 2], [e[1] + ln * 0.4, e[0] - h * 0.5], [e[1] + ln, e[0] - h]], function (z) { return 7.4 * (1 - z) * (0.6 + 0.4 * sin(PI * Math.min(1, z + 0.35))); }, [HS5.v, HS5.k, '#5a5292'], 1); g.restore(); if (dn > 0 && !calm) for (q = 0; q < 4; q++) G.soft(g, e[1] + ln * 0.5 + 14 * dn * (q - 1.5), e[0] - h * (0.2 + 0.2 * q) - 24 * dn, 5, HS5.k, 0.7 * (1 - dn), 1); }); }
} });
kind('hs_wing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 휩쓸기: 둘레를 도는 먹빛 호 · 보랏빛 · 흰 날. 끝에는 내리꽂는 흰 섬광과 흩날리는 깃털
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, i, j, q; for (i = 0; i < p.at.length; i++) { var d = t - p.at[i], L = i === p.n - 1, s = i % 2 ? -1 : 1; if (L) { q = u01(d / 0.55); if (q < 1) { for (j = 0; j < 3; j++) { var z0 = u01((d - j * 0.07) / 0.5); if (z0 > 0 && z0 < 1) G.ring(g, x, y + 8, 14 + 118 * out(z0), j === 1 ? '#ffffff' : HS5.v, (1 - z0) * (1 - z0), { w: 9 * (1 - z0) + 0.7 }); } G.glow(g, x, y, 70 * (1 - q), HS5.v, 0.9); for (j = 0; j < (p.big ? 2 : 1) * 2; j++) { var e = j % 2 ? -1 : 1, bx = x + e * (p.big || !j ? 1 : 0.7) * 42; B.rib(g, [[bx - e * 30, y - 130], [bx, y + 10]], function (z) { return 11 * z * (1 - q); }, [HS5.d, HS5.v, '#ffffff'], 1 - q, 1); } for (j = 0; j < 14; j++) { var b = j * 0.45, r = (30 + 66 * hs(j, 3)) * out(q); B.rock(g, x + cos(b) * r, y + 4 + sin(b) * r * 0.5 - 66 * 4 * q * (1 - q) * hs(j, 5), 5 * (1 - q * 0.5), j, q * 8, [HS5.k, '#3a3656', '#7a74a8', '#1c1a30']); } } continue; } if (d > 0.5) continue; var hd = G.out(u01(d / 0.13)) * 5.4, tl = u01((d - 0.1) / 0.36) * 5.4, a0 = s > 0 ? -2.6 : -0.5; for (j = 0; j < 3; j++) { var R = 58 - j * 9; B.rib(g, B.tr(function (u) { var an = a0 + s * u; return [x + cos(an) * R, y - 2 + sin(an) * R * 0.52]; }, tl, Math.max(tl + 0.05, hd), 28), function (z) { return [13, 7, 4][j] * B.drop(z); }, j === 0 ? [HS5.v, HS5.k, '#48407a'] : [HS5.d, HS5.v, '#ffffff'], j ? 1 - u01(d / 0.5) * 0.6 : 0.95 * (1 - u01((d - 0.3) / 0.2)), j ? 1 : 0); } if (d < 0.16) { var h = a0 + s * hd; G.flare(g, x + cos(h) * 58, y - 2 + sin(h) * 30, 34 * (1 - d / 0.16), '#ffffff', 1, h); } }
  var S2 = B.scr(V), a = u01((p.dur - t) / 1) * u01((t - p.at0) * 2.5), n = V.lite ? 7 : 17; for (i = 0; i < n; i++) { q = (t * (0.17 + 0.1 * hs(i, 7)) + hs(i, 9)) % 1; var X = S2.x0 + S2.w * hs(i, 11) + 15 * sin(t * 1.9 + i * 2), Y = S2.y0 + (y + 46 - S2.y0) * q, an = 0.9 * sin(t * 1.9 + i * 2) + 0.4, L2 = 8 + 5 * hs(i, 13), al = a * Math.min(1, q * 7, (1 - q) * 5); B.rib(g, [[X - cos(an) * L2, Y - sin(an) * L2], [X + sin(an) * 2, Y + 2], [X + cos(an) * L2, Y + sin(an) * L2]], function (z) { return 3.4 * sin(PI * Math.pow(z, 0.7)) + 0.3; }, [HS5.v, HS5.k, '#6a62a8'], al); }
} });
formKind('hs_form', function (g, x, y, a) { wing(g, x, y, a * 0.6, 1, 0.5, 0, 7); });
both('hyunsu', function (big) { var Bt = S('hyunsu', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '날개 둘을 펼쳐 네 번 휩쓸기' : '팔에서 돋은 검은 날개로 휩쓸기',
    cast: function (c) { open(c, '#3a3a4a', Z + 0.6, 'dark'); c.hsF = c.fx('hs_floor', { x: c.ux, y: c.uy, big: big, bt: Bt.slice(), dur: Z + 4 }); c.hsW = c.fx('hs_wing', { x: c.ux, y: c.uy, big: big, at: [], n: Bt.length, at0: Z, dur: Z + 4.3 }); K.G.buzz(c, [12, 40, 12]); },
    cancel: function (c) { if (c.hsF) c.hsF.t = c.hsF.dur; if (c.hsW) c.hsW.t = c.hsW.dur; },
    beat: function (c, i, L) { var F = c.hsF, j; if (F) { var d = F.t - F.bt[i]; for (j = i; j < F.bt.length; j++) F.bt[j] += d; if (L) F.fat = F.t; } if (c.hsW) { c.hsW.at.push(c.hsW.t); if (L) c.hsW.at0 = c.hsW.t; }
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.48 : 0.38) : 0.2).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 28);
      if (L) { c.boom('quakeHit').flash(HS5.l, 0.07).wash(HS5.v, 0.06, 0.7); [0.22, 0.44].forEach(function (d2, j2) { c.at(d2, function (c2) { c2.shake(0.2 - 0.07 * j2); }); }); } } };
});

// ── 박형석 (8.9.32 다듬기, 붓은 K.G): 곁에 오르는 어두운 기운 (몸은 그리지 않는다), 작은 몸과 그 기운에서 번갈아 뻗는 굵은 주먹 줄기와 맞은 자리의 섬광, 맞은 발밑에 남는 금, 끝에는 두 줄기가 함께 꽂히고 기둥이 선다 ──
var HY = { w: '#ffffff', s: '#c8c8e0', v: '#8a8aa0', d: '#3a3a48', k: '#0c0c14' };
kind('hy_mirror', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 다른 몸이 설 자리: 몸은 그리지 않고, 발밑의 검은 웅덩이와 밝은 테, 곧게 오르는 어두운 기운만
  var G = K.G, o = follow(V, p), a = fade(f, 0.1, 0.3), bx = o[0] - 12 * p.s, by = o[1] + 6, up = V.calmN ? 1 : out(u01(f * p.dur / 0.25)); if (!G) return;
  G.soft(g, bx, by, 15 * up, HY.k, 0.8 * a, 0.5); G.ring(g, bx, by, 12 * up, HY.s, 0.8 * a, { w: 1.6 }); G.ring(g, bx, by, 8 * up, HY.w, 0.45 * a, { w: 0.8 });
  G.pillar(g, bx, by, 15 * up, 50, '#3a2a7a', 0.7 * a); G.pillar(g, bx, by, 6 * up, 44, '#a890ff', 0.6 * a); G.ring(g, bx, by, 12 * up, '#a890ff', 0.5 * a, { w: 1 }); if (!V.calmN && !V.lite) G.embers(g, bx, by - 6, 20, 44, time * 1.4, 5, HY.s, 6, 0.8 * a);
} });
kind('hy_floor', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 맞은 발밑: 그을린 자리와 식어 가는 금
  var G = K.G, M = p.m || [], j, o, t = p.t, fin = p.fat != null ? t - p.fat : -1, cool = fin > 0.8 ? 1 - u01((fin - 0.8) / 1.4) : 1; if (!G) return; g.globalAlpha *= Math.min(1, t * 8) * u01((p.dur - t) / 0.5);
  for (j = 0; j < M.length; j++) { o = follow(V, M[j]); G.soft(g, o[0], o[1] + 5, 19, HY.k, 0.75, 0.55); G.glow(g, o[0], o[1] + 5, 16, HY.s, 0.4 * cool, 0.5); G.crack(g, o[0], o[1] + 5, 14, j + 3, 0.85 * cool, fin >= 0 ? HY.w : HY.s); }
} });
kind('hy_hits', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 한 박자의 주먹 줄기들 (한 조각이 모두): 테 · 몸 · 흰 심의 굵은 줄기와 맞은 자리의 섬광. 작은 몸의 주먹은 금빛, 다른 몸의 주먹은 보랏빛. 마지막은 기둥
  var G = K.G, M = p.m || [], j, o, k, q = u01(f / 0.3), hit = u01((f - 0.22) / 0.78), S2 = p.src; if (!G) return;
  for (j = 0; j < M.length; j++) { o = follow(V, M[j]); var ex = o[0], ey = o[1] - 8;
    for (k = 0; k < S2.length; k++) { var sx = S2[k][0], sy = S2[k][1], hx = sx + (ex - sx) * out(q), hy = sy + (ey - sy) * out(q), tx = sx + (ex - sx) * out(u01(q * 1.6 - 0.6)), ty = sy + (ey - sy) * out(u01(q * 1.6 - 0.6)), a = 1 - u01((f - 0.35) / 0.3), dk = S2[k][2];
      if (a > 0) { G.streak(g, tx, ty, hx, hy, 5, dk ? '#3a2a7a' : '#8a6a10', 0.7 * a); G.streak(g, tx, ty, hx, hy, 2.4, dk ? '#a890ff' : '#ffd86a', 0.85 * a); if (j < 2) G.streak(g, tx, ty, hx, hy, 0.8, HY.w, 0.7 * a); } }
    if (f > 0.22) { var ck = out(u01(hit / 0.3)), ca = 1 - u01((hit - 0.45) / 0.55), cn = S2.length > 1 ? 2 : 1, ci;      // 맞은 자리의 초승달 주먹 자국 (보통 붓): 작은 몸은 금빛, 다른 몸은 보랏빛. 함께 칠 때는 둘이 엇갈린다
      for (ci = 0; ci < cn; ci++) { var dk2 = cn > 1 ? ci : p.i % 2, rot = (dk2 ? 2.2 : 0.9) + j * 0.3, L3 = (p.fin ? 15 : 11) * ck; g.save(); g.translate(ex, ey); g.rotate(rot); g.globalAlpha *= ca; g.lineJoin = 'round';
        g.beginPath(); g.moveTo(-L3, 2.4); g.quadraticCurveTo(0, -7.4, L3, 2.4); g.quadraticCurveTo(0, -1.6, -L3, 2.4); g.closePath(); g.strokeStyle = HY.k; g.lineWidth = 2.2; g.stroke(); g.fillStyle = dk2 ? '#a890ff' : '#ffd86a'; g.fill();
        g.beginPath(); g.moveTo(-L3 * 0.7, 0.6); g.quadraticCurveTo(0, -5.2, L3 * 0.7, 0.6); g.quadraticCurveTo(0, -3, -L3 * 0.7, 0.6); g.fillStyle = HY.w; g.fill(); g.restore(); }
      if (j < 3) G.flare(g, ex, ey, (p.fin ? 9 : 6.4) * (1 - hit * 0.5), p.i % 2 ? '#d8c8ff' : '#fff0c0', (1 - hit) * 0.75, j + p.i); if (j < 3) G.ring(g, ex, ey + 12, 5 + 18 * out(hit), p.i % 2 ? '#a890ff' : '#ffd86a', (1 - hit) * (1 - hit), { w: 2.2 }); if (!V.lite && !V.calmN) if (j < 3) G.sparks(g, ex, ey, hit, j + 3 + p.i * 7, p.i % 2 ? '#d8c8ff' : '#fff0c0', { n: 4, r: 18, up: 0.7, len: 5 });
      if (p.fin && j < 3 && hit < 0.6) { G.pillar(g, ex, ey + 12, 10 * (1 - hit / 0.6), ey + 12 - (V.cam.y - 14), j % 2 ? '#a890ff' : '#ffd86a', 0.6 * (1 - hit / 0.6)); G.pillar(g, ex, ey + 12, 3 * (1 - hit / 0.6), ey + 12 - (V.cam.y - 14), HY.w, 0.9 * (1 - hit / 0.6)); } } }
} });
kind('hy_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 다른 몸이 서는 자리: 잿빛 연기와 고리
  var G = K.G; if (!G || V.calmN) return; G.ring(g, x, y + 4, 5 + 20 * out(f), HY.s, (1 - f) * (1 - f), { w: 2.4 }); G.puff(g, x, y, f, (p.sd || 1) + 4, '#6a6a80', 0.7, { n: 7, r: 16, s: 8, rise: 12 }); if (f < 0.3) G.glow(g, x, y - 8, 20, HY.w, (1 - f / 0.3) * 0.6);
} });
both('hyungseok', function (big) { var Z = last('hyungseok', big);
  return { motion: big ? '두 몸이 번갈아 치고 함께 치기' : '작은 몸과 다른 몸이 번갈아 치기',
    cast: function (c) { open(c, '#8a8aa0', Z + 0.6, 'dark'); c.hyS = c.dx < -0.01 ? -1 : 1; c.fx('hy_mirror', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.hyS, dur: Z + 0.4 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.hyF) c.hyF.t = c.hyF.dur; },
    beat: function (c, i, L) { var M = []; onIds(c, 5, function (id, q) { M.push({ tid: id, lx: q[0], ly: q[1] }); });
      var me = [c.ux * 16 + 8, c.uy * 16 - 4, 0], sh = [c.ux * 16 + 8 - 12 * (c.hyS || 1), c.uy * 16 - 22, 1], src = L && big ? [me, sh] : [i % 2 ? sh : me];
      if (M.length) { if (!c.hyF) c.hyF = c.fx('hy_floor', { x: M[0].lx, y: M[0].ly, m: M.map(function (q) { return { tid: q.tid, lx: q.lx, ly: q.ly }; }), dur: Z + 2.5 }); if (c.hyF && L) c.hyF.fat = c.hyF.t;
        c.fx('hy_hits', { x: M[0].lx, y: M[0].ly, m: M, src: src, i: i, fin: L, d: -0.07, dur: L ? 0.8 : 0.55 }); }
      c.sfx(i % 2 ? 'punch' : 'slam').shake(L ? (big ? 0.42 : 0.32) : 0.16).stop(L ? 0.06 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 30);
      if (L) c.boom('slam').flash(HY.w, 0.07).wash(HY.s, 0.05, 0.6).light(c.cx, c.cy, 50, HY.w, 0.7, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, i % 2 ? ['#3a3a48', '#8a8aa0'] : ['#ffffff', '#8a8aa0'], 4, { spd: 60, up: 20, life: 0.4 }); }, 6); } };
});

// ── 이소룡 (이어받은 바퀴에 새로 그림): 발밑에 물이 고이고 물결이 몸을 감아 돈다 → 번개처럼 이어지는 발차기 넷, 저마다 다른 각도의 노란 호와 물방울 → 물이 한 점으로 가라앉는 숨 → 한 치 앞에서 뻗은 주먹
//    → 적의 등 뒤로 물줄기가 화면 끝까지 뿜어 나간다. 각성은 그 물이 용이 되어 꿰뚫는다. 물웅덩이에 비가 내려 잔잔해진다 ──
var BL = { y: '#ffc81e', yl: '#fff6cc', w: '#4ec4f0', wd: '#0b3c5c', k: '#0a1620' }, BLW = ['#0b3c5c', '#36a9dc', '#e6fbff'];
kind('bl_water', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고인 물: 물결 둘레, 비치는 빛줄기, 떨어지는 빗방울의 작은 고리
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, R = 46, k = V.calmN ? 1 : out(u01(t / 0.35)), fin = p.fat != null ? t - p.fat : -1, end = u01((p.dur - t) / 1), i, q, an, tm = V.calmN ? 0 : time; y += 6; g.globalAlpha *= end; if (fin >= 0) { x += p.s * 18 * out(u01(fin / 0.3)); k = 1 + 0.45 * out(u01(fin / 0.4)); }
  g.save(); g.globalAlpha *= 0.72; B.blot(g, x, y, R * k, tm, 4, [BL.k, BL.wd], 1, 0.09); g.restore(); B.blot(g, x - 3, y - 1.5, R * 0.86 * k, tm, 4, ['#1a5a80', '#1f6f9c'], 0.6, 0.1); G.glow(g, x, y, R * k, BL.w, 0.25, 0.48);
  for (i = 0; i < 3; i++) { q = ((tm * 0.55 + i / 3) % 1); G.ring(g, x, y, R * k * (0.15 + 0.8 * q), '#bff0ff', (1 - q) * 0.6, { w: 1.3, core: false }); }
  for (i = 0; i < 6; i++) { an = -2.6 + i * 0.45; B.rib(g, B.tr(function (u) { return [x + cos(an + u * 0.5) * R * k * (0.5 + 0.07 * i), y + sin(an + u * 0.5) * R * k * (0.5 + 0.07 * i) * 0.47]; }, 0, 1, 7), function (z) { return 1.3 * sin(PI * z); }, ['#bff0ff', '#dff8ff', '#ffffff'], 0.35 + 0.25 * sin(tm * 2 + i), 1); }
  if (fin > 0.4 && !V.calmN) for (i = 0; i < (V.lite ? 5 : 12); i++) { q = (tm * 1.1 + hs(i, 3)) % 1; an = hs(i + Math.floor(tm * 1.1 + hs(i, 3)) * 5, 5) * TAU; var d = R * k * Math.sqrt(hs(i + Math.floor(tm * 1.1 + hs(i, 3)) * 3, 7)) * 0.9; if (q > 0.3) G.ring(g, x + cos(an) * d, y + sin(an) * d * 0.47, 9 * (q - 0.3) / 0.7 + 1, '#dff8ff', 0.8 * (1 - q), { w: 1, core: false }); }
} });
kind('bl_flow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸을 감아 도는 물띠 (각성은 둘). 숨을 고를 때 몸으로 말려 든다. p.hits = 박자들
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, H = p.hits, Z = H.length - 1, r = t - H[Z], in2 = u01((t - H[Z - 1] - 0.03) / Math.max(0.08, H[Z] - H[Z - 1] - 0.06)), a = Math.min(1, t * 6) * (r > 0 ? 1 - u01(r / 0.12) : 1), i, n = p.big ? 3 : 2, tm = V.calmN ? 0 : time; if (a <= 0) return;
  for (i = 0; i < n; i++) { var R = (26 + i * 5) * (1 - 0.72 * in2), y0 = o[1] + 4 - i * 9; B.rib(g, B.tr(function (u) { var an = tm * 6.5 + i * 2.1 + u * 4.4; return [o[0] + cos(an) * R, y0 + sin(an) * R * 0.42 - 9 * u + 2 * sin(u * 11 + tm * 8)]; }, 0, 1, 26), function (z) { return (2.2 + 2.8 * B.drop(z)) * Math.min(1, z * 5); }, BLW, a * 0.92); }
  if (in2 > 0 && r < 0) { G.glow(g, o[0] + p.s * 9, o[1] - 8, 8 + 20 * in2, BL.y, in2 * 0.9); for (i = 0; i < 10; i++) { var q = (tm * 3.5 + i / 10) % 1, an = i * 2.4, rr = 46 * (1 - q); B.rib(g, [[o[0] + p.s * 9 + cos(an) * (rr + 9), o[1] - 8 + sin(an) * (rr + 9) * 0.8], [o[0] + p.s * 9 + cos(an) * rr, o[1] - 8 + sin(an) * rr * 0.8]], function (z) { return 1 + z; }, [BL.w, BL.w, '#ffffff'], q * in2, 1); } }
} });
function blDrops(g, x, y, q, sd, n, R, an, sp) { var B = K.B5, i; for (i = 0; i < n; i++) { var a = an + (hs(i, sd) - 0.5) * sp, d = R * (0.4 + 0.9 * hs(i, sd + 1)), h = 26 * hs(i, sd + 2); B.rib(g, B.tr(function (u) { return [x + cos(a) * d * u, y + sin(a) * d * u * 0.7 - h * 4 * u * (1 - u) + 12 * u * u]; }, Math.max(0, q - 0.13), q, 7), function (z) { return (1 + 2.2 * hs(i, sd + 3)) * B.drop(z); }, BLW, 1 - q * q); } }
kind('bl_kick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 발차기 한 번: 도는 쪽과 높이가 저마다 다른 노란 호 (검은 줄 하나), 물방울이 그 쪽으로 튄다
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), cx = o[0], cy = o[1] - 8, A = [[-2.5, 1, 0.9, 31], [2.3, -1, 0.72, 34], [-1.2, 1, 1.15, 29], [1.9, -1, 0.5, 38]][p.i % 4], s = p.s, hd = out(u01(f / 0.34)), tl = out(u01((f - 0.2) / 0.55)), a = 1 - u01((f - 0.5) / 0.5), q = f;
  g.save(); g.translate(cx - s * 8, cy); g.scale(s, A[2]); var arc = function (r) { return B.tr(function (u) { var an = A[0] + A[1] * u * 3.5; return [cos(an) * r, sin(an) * r]; }, tl, hd, 20); }; if (hd > tl + 0.02) { B.rib(g, arc(A[3]), function (z) { return 10 * Math.pow(z, 1.2) * (1 - 0.25 * z); }, [BL.y, BL.y, '#ffffff'], a * 0.95, 1); B.rib(g, arc(A[3] - 5), function (z) { return 2 * z; }, ['#14100a', '#14100a', null], a); B.rib(g, arc(A[3] + 10), function (z) { return 3.4 * z; }, BLW, a); } g.restore();
  if (f < 0.4) { G.flare(g, cx, cy, 25 * (1 - f), BL.yl, 1 - f / 0.4, p.i); G.glow(g, cx, cy, 24, BL.y, (1 - f / 0.4) * 0.8); } G.ring(g, cx, cy, 6 + 26 * out(f), BL.yl, (1 - f) * (1 - f), { w: 2.4, sq: 0 }); if (!V.calmN) blDrops(g, cx, cy, q, p.i * 7, V.lite ? 5 : 10, 42, (s > 0 ? 0 : PI) + (p.i % 2 ? 0.6 : -0.7), 1.9);
} });
function blDragon(g, P, k, time, a) {      // 물로 된 용: 비늘 결이 흐르는 몸, 등지느러미, 벌린 입과 뿔, 수염. P 의 끝이 머리
  var B = K.B5, G = K.G, n = P.length, i, h = P[n - 1], b = P[n - 3], an = Math.atan2(h[1] - b[1], h[0] - b[0]); B.rib(g, P, function (z) { return k * (2 + 12 * Math.pow(sin(PI * Math.min(0.62, z * 0.62)), 0.8)); }, ['#0b3c5c', '#2a98d0', '#c8f4ff'], a);
  g.save(); g.globalAlpha *= a; for (i = 3; i < n - 2; i += 1) { var q = P[i], r = P[i + 1], aa = Math.atan2(r[1] - q[1], r[0] - q[0]), w = k * (2 + 12 * Math.pow(sin(PI * Math.min(0.62, i / n * 0.62)), 0.8)); g.save(); g.translate(q[0], q[1]); g.rotate(aa); g.fillStyle = BL.wd; g.beginPath(); g.moveTo(-5 * k, -w + 1); g.lineTo(-8 * k, -w - 9 * k); g.lineTo(4 * k, -w + 1); g.fill(); g.fillStyle = '#8ae4ff'; g.beginPath(); g.moveTo(-4 * k, -w + 1); g.lineTo(-7 * k, -w - 7 * k); g.lineTo(1 * k, -w + 1); g.fill(); g.strokeStyle = 'rgba(230,251,255,0.7)'; g.lineWidth = 1; g.beginPath(); g.arc(-3 * k, 0, w * 0.75, -1, 1); g.stroke(); g.restore(); }
  g.translate(h[0], h[1]); g.rotate(an); if (cos(an) < 0) g.scale(1, -1); g.scale(k, k); g.lineJoin = 'round'; function S1(p, c, st) { g.beginPath(); p.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.closePath(); if (st) { g.strokeStyle = BL.wd; g.lineWidth = 2.4; g.stroke(); } g.fillStyle = c; g.fill(); }
  S1([[-6, -10], [-30, -26], [-16, -8]], '#e6fbff', 1); S1([[0, -12], [-20, -32], [-9, -11]], '#e6fbff', 1); S1([[-10, 2], [4, 6], [24, 15], [28, 20], [8, 17], [-8, 11]], '#1f86bc', 1); S1([[-14, -12], [2, -15], [14, -11], [30, -9], [38, -12], [42, -5], [36, 0], [16, 3], [4, 7], [-12, 8]], '#36a9dc', 1); S1([[-8, -10], [4, -13], [14, -9], [34, -7], [36, -4], [12, -4]], '#c8f4ff'); g.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) { g.beginPath(); g.moveTo(14 + i * 6, 2 - i * 0.8); g.lineTo(16.5 + i * 6, 8 - i); g.lineTo(19 + i * 6, 1.5 - i * 0.8); g.fill(); } G.glow(g, 8, -7, 9, BL.y, 1); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(4, -7); g.lineTo(12, -9); g.lineTo(10, -5); g.fill(); g.restore();
  for (i = -1; i <= 1; i += 2) B.rib(g, B.tr(function (u) { return [h[0] + cos(an) * (30 * k - 46 * u * k) + sin(an) * i * (6 + 12 * u) * k, h[1] + sin(an) * (30 * k - 46 * u * k) - cos(an) * i * (6 + 12 * u) * k + 5 * sin(u * 7 - time * 12) * u]; }, 0, 1, 10), function (z) { return 1.7 * (1 - z); }, ['#c8f4ff', '#e6fbff', '#ffffff'], a, 1); }
kind('bl_inch', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝내기: 한 치 앞의 주먹. 적의 등 뒤로 둥근 압력 고리와 물줄기 (각성은 물의 용) 가 화면 끝까지 나간다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), cy = y - 12, im = B.pw('fist', '#f0b890', 0.35), i, L = 210, hd = out(u01(t / (p.big ? 0.42 : 0.24))), a = 1 - u01((t - 0.5) / 0.45), s = p.s, q;
  if (!V.calmN) { if (p.big) { var P = B.tr(function (u) { var d = -20 + (L + 20) * u; return [x + ca * d - sa * sin(u * 9 - time * 6) * 13 * Math.min(1, u * 4), cy + sa * d + ca * sin(u * 9 - time * 6) * 13 * Math.min(1, u * 4)]; }, Math.max(0, hd - 0.75) * (1 - 0) + 0.6 * u01((t - 0.35) / 0.5), Math.max(0.12, hd), 26); blDragon(g, P, 1.15, time, a); }
    else for (i = 0; i < 5; i++) { var of = (i - 2) * 6.5; B.rib(g, B.tr(function (u) { var d = 6 + L * u, w = of * (1 + 1.5 * u) + 4 * sin(u * 12 - time * 20 + i * 2); return [x + ca * d - sa * w, cy + sa * d + ca * w]; }, 0.9 * u01((t - 0.2) / 0.6), hd, 22), function (z) { return (6.5 - Math.abs(i - 2) * 1.3) * sin(PI * Math.min(1, 0.12 + z * 0.88)); }, BLW, a); }
    for (i = 0; i < 4; i++) { q = u01((t - i * 0.05) / 0.5); if (q > 0 && q < 1) { var dd = 14 + i * 26 + 24 * q; g.save(); g.translate(x + ca * dd, cy + sa * dd); g.rotate(p.a); g.scale(0.34, 1); G.ring(g, 0, 0, (12 + 40 * out(q)) * (1 - i * 0.08), i % 2 ? BL.y : '#ffffff', 1 - q, { w: 5 * (1 - q) + 1, sq: 0 }); g.restore(); } }
    blDrops(g, x + ca * 12, cy, u01(t / 0.75), 41, V.lite ? 10 : 26, 120, p.a, 1.5); blDrops(g, x, cy, u01(t / 0.6), 77, V.lite ? 6 : 14, 50, -PI / 2, 2.6); }
  if (t < 0.15) G.glow(g, x, cy, 64, '#ffffff', (1 - t / 0.15) * 0.9); G.glow(g, x, cy, 40, BL.y, (1 - u01(t / 0.4)) * 0.8);
  q = u01((t - 0.3) / 0.2); if (q < 1) { var back = 20 - 7 * out(u01(t / 0.05)), w = 42; g.save(); g.globalAlpha *= 1 - q; g.translate(x - ca * back, cy - sa * back); g.rotate(s > 0 ? p.a : p.a - PI); g.scale(s, 1); G.glow(g, 0, 0, 26, BL.yl, 0.6); if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, -w * 0.62, -w * 0.37, w, w * 0.745); } g.restore(); }
} });
kind('bl_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 튀어 오른 물이 비가 되어 내린다 (노란 빛이 한 줄기 섞인다)
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var S = B.scr(V), t = f * p.dur, a = Math.min(1, t * 2) * u01((p.dur - t) / 1.2), n = V.lite ? 12 : 34, i; for (i = 0; i < n; i++) { var q = (time * (1.5 + 0.6 * hs(i, 3)) + hs(i, 5)) % 1, rx = S.x0 + S.w * ((hs(i, 7) + 0.11 * q) % 1), ry = S.y0 + (S.y1 - S.y0) * 0.72 * q, l = 11 + 9 * hs(i, 9); B.rib(g, [[rx - l * 0.18, ry - l], [rx, ry]], function (z) { return 0.3 + 0.9 * z; }, i % 9 ? ['#7ad0f0', '#a8e4fa', '#ffffff'] : [BL.y, BL.y, '#ffffff'], a * 0.75, 1); }
} });
both('brucelee', function (big) { var Bt = S('brucelee', big).beats, Z = Bt[Bt.length - 1];
  return { motion: big ? '두 겹 물결 고리와 숨 고른 주먹' : '물결 고리 속 발차기 넷과 주먹',
    cast: function (c) { var s = c.dx < 0 ? -1 : 1; open(c, '#ffd84a', Z + 1.3, 'qi'); c.blW = c.fx('bl_water', { x: c.ux, y: c.uy, s: s, dur: Z + 4.4 }); c.blF = c.fx('bl_flow', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, big: big, s: s, hits: Bt, dur: Z + 0.2 }); c.boom('water').light(c.ux, c.uy, 28, BL.w, 0.5, 0.3); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.blW) c.blW.t = c.blW.dur; if (c.blF) c.blF.t = c.blF.dur; },
    beat: function (c, i, L) { var s = c.dx < 0 ? -1 : 1, hit = [c.cx, c.cy]; K.B5.sync(c.blF, Bt, i); onIds(c, 1, function (id, q) { hit = q; if (!L) c.fx('bl_kick', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], s: s, i: i, dur: 0.4 }); });
      if (!L) { c.sfx('kick').shake(0.16).stop(0.03).light(hit[0], hit[1], 26, BL.y, 0.5, 0.2); K.G.buzz(c, 22); return; }
      if (c.blW) c.blW.fat = c.blW.t; c.fx('bl_inch', { x: hit[0], y: hit[1], a: c.ang, s: s, big: big, dur: 1 }); c.fx('bl_rain', { x: hit[0], y: hit[1], d: 0.3, dur: 3.8 });
      c.sfx('slam').boom('slam').boom('mar_splash').flash(BL.yl, 0.07).wash(BL.w, 0.08, 0.8).light(c.cx, c.cy, 64, BL.yl, 0.9, 0.5).shake(big ? 0.5 : 0.4).stop(big ? 0.11 : 0.09); K.G.buzz(c, [80, 40, 150]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.08 * j); }); });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '하앗!', s: s, dur: 0.7 });
    } };
});

// ── 지니 (이어받은 바퀴에 새로 그림): 금빛 램프가 덜컹이다 푸른 연기를 뿜고, 연기가 뭉쳐 집채만 한 거인이 팔짱을 끼고 나타난다 → 박자마다 팔을 벌려 금가루를 뿌리면 아군마다 금빛 회오리가 감긴다 → 세 소원(샘물 · 방패 · 번개) 가운데 하나가 두 손 위에서 커다랗게 이루어진다
//    → 거인은 윙크하며 연기로 풀려 램프로 돌아가고 별 가루가 내린다 ──
var GN = { b: '#3a9af0', bd: '#123a8a', bm: '#2468c8', bl: '#a8e0ff', y: '#ffc83a', yd: '#9a6410', yl: '#fff4c0', k: '#0c1230' };
function gnIcon(g, k, s) {      // 0 샘물 · 1 방패 · 2 번개 (어두운 테 · 제 빛깔 · 밝은 면)
  g.save(); g.scale(s, s);
  if (k === 0) { g.fillStyle = GN.k; g.beginPath(); g.moveTo(0, -7.4); g.quadraticCurveTo(7, 1, 0, 6.6); g.quadraticCurveTo(-7, 1, 0, -7.4); g.fill(); g.fillStyle = '#3a8ae8'; g.beginPath(); g.moveTo(0, -5.8); g.quadraticCurveTo(5.6, 1, 0, 5.4); g.quadraticCurveTo(-5.6, 1, 0, -5.8); g.fill(); g.fillStyle = '#bfe8ff'; g.beginPath(); g.ellipse(-1.6, 1, 1.3, 2.4, 0.3, 0, TAU); g.fill(); }
  else if (k === 1) { g.fillStyle = GN.k; g.beginPath(); g.moveTo(-6.6, -6.6); g.lineTo(6.6, -6.6); g.lineTo(6.2, 1); g.quadraticCurveTo(4, 6, 0, 8); g.quadraticCurveTo(-4, 6, -6.2, 1); g.fill(); g.fillStyle = GN.y; g.beginPath(); g.moveTo(-5.4, -5.4); g.lineTo(5.4, -5.4); g.lineTo(5, 0.8); g.quadraticCurveTo(3.2, 5, 0, 6.6); g.quadraticCurveTo(-3.2, 5, -5, 0.8); g.fill(); g.fillStyle = '#c8d4e4'; g.beginPath(); g.moveTo(-3.8, -3.8); g.lineTo(3.8, -3.8); g.lineTo(3.5, 0.5); g.quadraticCurveTo(2.2, 3.6, 0, 4.8); g.quadraticCurveTo(-2.2, 3.6, -3.5, 0.5); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-3, -3.2, 2, 5); }
  else { g.fillStyle = GN.k; g.beginPath(); g.moveTo(1.6, -8.6); g.lineTo(-5.6, 1.4); g.lineTo(-1.4, 1.4); g.lineTo(-3, 8.6); g.lineTo(5.6, -2); g.lineTo(1.2, -2); g.lineTo(4, -8.6); g.fill(); g.fillStyle = '#ffe86a'; g.beginPath(); g.moveTo(1.6, -7); g.lineTo(-3.6, 0.4); g.lineTo(0, 0.4); g.lineTo(-1.2, 6); g.lineTo(3.8, -1); g.lineTo(0, -1); g.lineTo(2.4, -7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(0.2, -6, 1, 4); }
  g.restore();
}
function gnHead(t, p, V) { var k = V.calmN ? 1 : K.G.back(u01((t - 0.14) / 0.36)), gone = V.calmN ? 0 : K.G.io(u01((t - p.z - 2.2) / 0.7)); return [k * (1 - gone), gone]; }
kind('gn_smoke', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 램프와 거인 (땅 쪽에 그려 사람을 가리지 않는다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, lx = x - p.s * 12, ly = y + 12, H = gnHead(t, p, V), k = H[0], i, q, a = Math.min(1, t * 10) * u01((p.dur - t) / 0.4), last = p.at.length ? t - p.at[p.at.length - 1] : 9, arm = V.calmN ? 1 : (p.at.length ? G.io(u01(last / 0.14)) * (1 - 0.8 * u01((last - 0.34) / 0.2)) : 0), cx = x, cy = y - 58 + 62 * (1 - k), j; if (p.fat != null && !V.calmN) arm = Math.max(arm, u01((t - p.fat) / 0.14)); g.globalAlpha *= a;
  for (j = 0; j < p.at.length; j++) { q = u01((t - p.at[j]) / 0.75); if (q < 1) { G.ring(g, x, y + 8, 12 + 130 * out(q), GN.bl, (1 - q) * (1 - q), { w: 7 * (1 - q) + 0.8 }); G.ring(g, x, y + 8, 8 + 96 * out(q), GN.y, (1 - q) * (1 - q), { w: 4 * (1 - q) + 0.6 }); } } G.soft(g, x, y + 9, 46, '#08101e', 0.6, 0.5);
  if (k > 0.02) { var sw = 7 * sin(tm * 2); [[GN.k, 1.14], [GN.bd, 1], [GN.bm, 0.72], [GN.b, 0.4]].forEach(function (c) { B.rib(g, B.tr(function (u) { return [lx + p.s * 20 * (1 - u) + (cx - lx) * u + (13 * sin(u * 6.4 - tm * 3.4)) * (1 - u) * sin(u * PI * 0.9 + 0.2), ly - 9 + (cy + 26 * k - ly + 9) * u]; }, 0, 1, 20), function (z) { return (3 + 19 * Math.pow(z, 1.3)) * c[1] * k; }, [c[0], c[0], null], 1); });
    g.save(); g.translate(cx, cy + 3 * sin(tm * 2.4)); g.scale(k * 0.92 * p.s, k * 0.92); g.lineJoin = 'round'; function el(X, Y, rx, ry, r, c) { g.fillStyle = GN.k; g.beginPath(); g.ellipse(X, Y, rx + 1.6, ry + 1.6, r, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.ellipse(X, Y, rx, ry, r, 0, TAU); g.fill(); } G.glow(g, 0, -6, 78, GN.b, 0.5);
    g.beginPath(); g.moveTo(-27, -10); g.quadraticCurveTo(0, -24, 27, -10); g.quadraticCurveTo(25, 14, 14, 31); g.quadraticCurveTo(0, 37, -14, 31); g.quadraticCurveTo(-25, 14, -27, -10); g.closePath(); g.strokeStyle = GN.k; g.lineWidth = 3.4; g.stroke(); g.fillStyle = GN.b; g.fill(); g.save(); g.clip(); g.fillStyle = GN.bm; g.beginPath(); g.ellipse(16, 14, 18, 34, 0.2, 0, TAU); g.fill(); g.fillStyle = '#6ac0ff'; g.beginPath(); g.ellipse(-10, 0, 9, 7, 0.2, 0, TAU); g.ellipse(7, 0, 8, 6.6, -0.2, 0, TAU); g.fill(); g.restore(); g.fillStyle = GN.k; g.fillRect(-17, 24, 34, 9); g.fillStyle = '#d8283a'; g.fillRect(-16, 25, 32, 7); g.fillStyle = GN.y; g.fillRect(-4, 24, 8, 9);
    for (i = -1; i <= 1; i += 2) { var ex = i * (18 + 24 * arm), ey = 10 - 26 * arm, hx = i * (-4 + 52 * arm), hy = 7 - 53 * arm; if (arm < 0.3) { hx = i * -6; hy = i > 0 ? 6 : 12; } B.rib(g, [[i * 25, -7], [(i * 25 + ex) / 2 + i * 4, (ey - 7) / 2], [ex + i * 6, ey]], function (z) { return 9.4 - 2 * z; }, [GN.k, i > 0 ? GN.bm : GN.b, '#7ac8ff'], 1); B.rib(g, [[ex + i * 6, ey], [(ex + i * 6 + hx) / 2, (ey + hy) / 2], [hx, hy]], function () { return 6.8; }, [GN.k, i > 0 ? GN.bm : GN.b, '#7ac8ff'], 1); var wx = hx + (ex + i * 6 - hx) * 0.24, wy = hy + (ey - hy) * 0.24, an = Math.atan2(hy - ey, hx - ex - i * 6); g.save(); g.translate(wx, wy); g.rotate(an); g.fillStyle = GN.k; g.fillRect(-4.6, -8.6, 9.2, 17.2); g.fillStyle = GN.y; g.fillRect(-3.4, -7.4, 6.8, 14.8); g.fillStyle = GN.yl; g.fillRect(-3.4, -6, 6.8, 3.4); g.restore(); el(hx, hy, 6.6, 6.2, 0, '#58b4ff'); if (arm > 0.5) for (j = -1; j <= 1; j++) B.rib(g, [[hx + j * 3.4, hy - 3], [hx + j * 5.4, hy - 11]], function () { return 2.1; }, [GN.k, '#58b4ff', null], 1); }
    B.rib(g, B.tr(function (u) { return [3 + 13 * sin(u * 2.4), -52 - 15 * sin(u * 2.6) + 7 * u]; }, 0, 1, 12), function (z) { return 4.4 * (1 - z * 0.7); }, [GN.k, '#1a1a3a', '#5a6ab0'], 1); g.fillStyle = GN.k; g.fillRect(-4.6, -55, 10, 5.4); g.fillStyle = GN.y; g.fillRect(-3.6, -54, 8, 3.4); el(-19, -33, 4.6, 6.6, -0.2, GN.b); el(19, -33, 4.6, 6.6, 0.2, GN.bm); g.fillStyle = GN.y; g.beginPath(); g.arc(20, -25.5, 2.6, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-17, -36); g.quadraticCurveTo(-17, -54, 0, -54); g.quadraticCurveTo(17, -54, 17, -36); g.quadraticCurveTo(18, -22, 8, -16); g.quadraticCurveTo(0, -12, -8, -16); g.quadraticCurveTo(-18, -22, -17, -36); g.closePath(); g.strokeStyle = GN.k; g.lineWidth = 3.2; g.stroke(); g.fillStyle = '#4aacf8'; g.fill(); g.fillStyle = '#8ad4ff'; g.beginPath(); g.ellipse(-7, -47, 6, 3.4, -0.5, 0, TAU); g.fill(); var wk = p.fat != null && t > p.fat + 0.5; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-6, -36, 4.2, 5, 0, 0, TAU); if (!wk) g.ellipse(6.4, -36, 4.2, 5, 0, 0, TAU); g.fill(); g.fillStyle = GN.k; g.beginPath(); g.arc(-5, -35.4, 2.2, 0, TAU); if (!wk) g.arc(7.2, -35.4, 2.2, 0, TAU); g.fill(); g.strokeStyle = GN.k; g.lineCap = 'round'; g.lineWidth = 2.2; g.beginPath(); if (wk) { g.moveTo(2.4, -35); g.quadraticCurveTo(6.4, -39, 10.6, -35); } g.moveTo(-11, -43); g.quadraticCurveTo(-7, -46.5, -2.6, -43); g.moveTo(3, -44); g.quadraticCurveTo(7, -47.5, 11, -43.4); g.stroke(); el(0.6, -30.6, 3.4, 2.3, 0, '#6ac4ff'); g.fillStyle = GN.k; g.beginPath(); g.moveTo(-10, -27); g.quadraticCurveTo(0, -24, 11, -27.6); g.quadraticCurveTo(8, -16.6, 0, -16.8); g.quadraticCurveTo(-8, -17, -10, -27); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-8.4, -25.6); g.quadraticCurveTo(0, -23, 9.4, -26); g.lineTo(8, -22.6); g.quadraticCurveTo(0, -20, -7, -22.4); g.fill(); B.rib(g, [[0, -14], [1, -8], [-2, -3]], function (z) { return 3.4 * (1 - z * 0.8); }, [GN.k, '#1a1a3a', null], 1); g.restore(); }
  var sk = k < 1 && !V.calmN ? 0.16 * sin(tm * 46) : 0; g.save(); g.translate(lx, ly); g.scale(p.s * 1.25, 1.25); g.rotate(sk); g.lineJoin = 'round'; G.glow(g, 0, -3, 20, GN.y, 0.6); function L(w, c1, c2) { g.fillStyle = c1; g.strokeStyle = c1; g.beginPath(); g.ellipse(0, -2, 9 + w, 5.4 + w, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(5, -5 - w); g.quadraticCurveTo(12, -5 - w, 18 + w, -10 - w); g.lineTo(18 + w, -6 + w); g.quadraticCurveTo(12, 1 + w, 5, 1 + w); g.fill(); g.fillRect(-5 - w, 3 - w, 10 + 2 * w, 3 + 2 * w); g.fillRect(-3 - w, -9 - w, 6 + 2 * w, 3.6 + 2 * w); g.lineWidth = 2 + 2 * w; g.beginPath(); g.arc(-10, -3, 4.4, 0.8, 5.4); g.stroke(); } L(1.3, GN.k); L(0, GN.y); g.fillStyle = GN.yd; g.beginPath(); g.ellipse(1, 0.6, 7.6, 2.5, 0, 0, TAU); g.fill(); g.fillStyle = GN.yl; g.beginPath(); g.ellipse(-3, -4.4, 4, 1.4, -0.1, 0, TAU); g.fill(); g.restore();
} });
kind('gn_wish', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 거인의 두 손 위를 도는 세 소원과, 이루어진 하나 (엔진이 정한 것을 읽는다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, tm = V.calmN ? 0 : time, H = gnHead(t, p, V), k = H[0], w = V.vu[p.tid], won = w && w.u && w.u.gnAt != null && w.u.gnAt >= p.t0 ? w.u.gnK : -1, wt = won >= 0 ? (p.wt != null ? t - p.wt : (p.wt = t, 0)) : -1, i, q, cx = x, cy = y - 118; if (k <= 0.02) return; var out2 = wt >= 0 ? 1 - u01((wt - 1.5) / 0.5) : 1;
  for (i = 0; i < 3; i++) { q = tm * 2.4 + i * TAU / 3; var px = cx + cos(q) * 50, py = cy + 13 + sin(q) * 15, r = 1.7 * k, C = [GN.bl, GN.yl, '#ffe86a'][i]; if (wt >= 0) { if (i !== won) { if (wt < 0.25) { g.save(); g.globalAlpha *= 1 - wt / 0.25; g.translate(px, py); gnIcon(g, i, r); g.restore(); } continue; } var e = V.calmN ? 1 : G.back(u01(wt / 0.3)); px += (cx - px) * Math.min(1, e); py += (y - 50 - py) * Math.min(1, e); r = 1.7 + 2.1 * e; if (!V.calmN) for (var j = 0; j < 12; j++) { var an = j / 12 * TAU + tm * 0.6; B.rib(g, [[px + cos(an) * 26, py + sin(an) * 26], [px + cos(an) * (54 + 10 * (j % 2)) * e, py + sin(an) * (54 + 10 * (j % 2)) * e]], function (z) { return 4 * (1 - z) + 0.4; }, [GN.yd, C, '#ffffff'], 0.55 * out2, 1); } G.glow(g, px, py, 48, C, 0.8 * out2); if (wt < 0.6) G.ring(g, px, py, 14 + 86 * out(wt / 0.6), C, 1 - wt / 0.6, { w: 6 * (1 - wt / 0.6) + 0.6, sq: 1 }); } else { G.glow(g, px, py, 17, C, 0.6); if (!V.calmN) B.rib(g, B.tr(function (u) { var a2 = q - 1.1 * (1 - u); return [cx + cos(a2) * 50, cy + 13 + sin(a2) * 15]; }, 0, 1, 9), function (z) { return 2.6 * z; }, [GN.yd, GN.y, '#ffffff'], 0.8 * k, 1); } g.save(); g.globalAlpha *= out2; g.translate(px, py); gnIcon(g, i, r); g.restore(); }
  if (!V.calmN) { var S2 = B.scr(V), a = u01((p.dur - t) / 1) * u01((t - p.z) * 2); for (i = 0; i < (V.lite ? 6 : 16); i++) { q = (t * (0.24 + 0.14 * hs(i, 3)) + hs(i, 5)) % 1; G.flare(g, S2.x0 + S2.w * hs(i, 7) + 8 * sin(t * 2 + i), S2.y0 + (y + 30 - S2.y0) * q, 6 + 5 * hs(i, 9), i % 3 ? GN.y : GN.bl, a * Math.min(1, q * 6, (1 - q) * 5), t * 2 + i); } }
} });
kind('gn_bless', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군마다 (한 조각이 모두): 금빛과 푸른 연기 띠가 발밑에서 감겨 오르고 머리 위에서 별로 터진다
  var G = K.G, B = K.B5; if (!G || !B) return; var I = p.ids, j, s, t = p.t; for (j = 0; j < I.length; j++) { var w = V.vu[I[j]]; if (!w || w.gone) continue; var px = w.x * 16 + 8, py = w.y * 16 + 12, hd = V.calmN ? 1 : out(u01(t / 0.35)), tl = V.calmN ? 0 : u01((t - 0.3) / 0.5), a = 1 - u01((t - p.dur + 0.3) / 0.3); G.glow(g, px, py, 24, GN.y, 0.4 * a, 0.5); for (s = 0; s < 2; s++) B.rib(g, B.tr(function (u) { var an = u * 7.4 + s * PI - t * 3; return [px + cos(an) * (15 - 7 * u), py - 42 * u + sin(an) * 4.6]; }, tl, Math.max(tl + 0.03, hd), 20), function (z) { return 2.1 * B.drop(z); }, s ? [GN.bd, GN.b, GN.bl] : [GN.yd, GN.y, GN.yl], a * 0.85, 1); var q = u01((t - 0.3) / 0.35); if (q > 0 && q < 1) for (s = 0; s < 5; s++) { var b = s * 1.26 - PI / 2; G.flare(g, px + cos(b) * 20 * out(q), py - 42 + sin(b) * 15 * out(q), 9 * (1 - q), GN.yl, 1, s); } }
} });
both('genie', function (big) { var Z = last('genie', big);
  return { motion: big ? '나 같은 친구, 소원 한 번 더' : '램프 연기 속 세 소원 가운데 하나',
    cast: function (c) { var s = c.u && c.u.face < 0 ? -1 : 1, t0 = c.V.sim ? c.V.sim.t : 0; open(c, '#4a9ae8', Z + 1.6, 'magic'); c.gnS = c.fx('gn_smoke', { x: c.ux, y: c.uy, s: s, z: Z, at: [], dur: Z + 3.5 }); c.gnW = c.fx('gn_wish', { x: c.ux, y: c.uy, tid: uid(c), t0: t0, z: Z, dur: Z + 4 }); K.G.buzz(c, 16);
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '소원을 말해 봐!', s: s, dur: 1 }); },
    cancel: function (c) { if (c.gnS) c.gnS.t = c.gnS.dur; if (c.gnW) c.gnW.t = c.gnW.dur; },
    beat: function (c, i, L) { var I = (c.ids || []).slice(0, c.lite ? 4 : 8), q; if (c.gnS) { c.gnS.at.push(c.gnS.t); if (L) c.gnS.fat = c.gnS.t; }
      if (I.length && (q = c.pos(I[0]))) c.fx('gn_bless', { x: q[0], y: q[1], ids: I, dur: L ? 1.3 : 0.9 });
      c.sfx(L ? 'holy' : 'heal').light(c.ux, c.uy, 60, GN.b, 0.3, 0.6).shake(L ? 0.24 : 0.12); K.G.buzz(c, L ? [40, 30, 80] : 22); if (L) c.flash(GN.bl, 0.06).wash(GN.b, 0.06, 0.8); } };
});

// ── 라이너 (이어받은 바퀴에 새로 그림): 하늘에서 노란 번개가 내리꽂히고, 그 자리에서 갑옷 판을 두른 거인의 윗몸이 김을 뿜으며 일어선다 → 박자마다 커다란 팔이 땅을 내리친다 → 마지막에 어깨를 앞세워 온몸으로 들이받는다
//    → 거인은 뼈만 남아 부서지듯 김으로 흩어지고 갈라진 땅에서 오래 김이 오른다 ──
var RN = { a: '#ecd48c', d: '#8a7040', l: '#fffce4', f: '#a8603c', fd: '#6a3020', k: '#1c130c', y: '#ffd83a', yl: '#fffbd8' };
function rnPlates(g, x, y, a, n, R, spin, drop, sc) {      // 평타가 바뀐 동안 몸 둘레에 둘러 서는 작은 갑옷 판
  var i, j, pass; for (j = 0; j < 2; j++) for (i = 0; i < n; i++) { var an = i / n * TAU + spin, sn = sin(an), back = sn < -0.15; if ((j === 0) !== back) continue; var px = x + cos(an) * R, py = y - 12 + sn * R * 0.42 - (drop ? drop * (0.6 + 0.4 * hs(i, 3)) : 0), w = (5.4 + 2.4 * Math.abs(sn)) * sc, h = 11 * sc, lit = cos(an) < 0;
    g.save(); g.translate(px, py); g.globalAlpha *= a * (back ? 0.5 : 1);
    for (pass = 0; pass < 3; pass++) { var m = pass === 0 ? 1.5 : 0; g.fillStyle = pass === 0 ? RN.k : pass === 1 ? (lit ? RN.a : RN.d) : (lit ? RN.l : RN.a); var q = pass === 2 ? 0.45 : 1;
      g.beginPath(); g.moveTo(-w - m, -h - m); g.lineTo(-w + w * 2 * q + m, -h - m); g.lineTo(-w + w * 2 * q * 0.86 + m, h * 0.6 + m); g.lineTo(-w * (pass === 2 ? 1 : 0) + (pass === 2 ? w * 2 * q * 0.5 : 0), h + m); g.lineTo(-w * 0.86 - m, h * 0.6 + m); g.closePath(); g.fill(); }
    g.fillStyle = '#fff8e0'; g.fillRect(-w, -h, w * 2, 1.4 * sc); g.fillStyle = RN.k; g.fillRect(-w, -h * 0.3, w * 2, 1); g.restore(); } }
function rnArm(g, x, y, s, ph) {      // 팔: 붉은 힘살 위에 어깨 · 위팔 · 아래팔 판. ph 0 은 치켜든 것, 1 은 땅을 친 것
  var B = K.B5, ex = s * (48 - 2 * ph), ey = -52 + 40 * ph, hx = s * (40 + 14 * ph), hy = -92 + 96 * ph, i; if (ph <= 0) { ex = s * 46; ey = -30; hx = s * 38; hy = -4; } B.rib(g, [[x + s * 26, y - 62], [x + ex, y + ey]], function () { return 9; }, [RN.k, RN.f, '#d88a5a'], 1); B.rib(g, [[x + ex, y + ey], [x + hx, y + hy]], function () { return 8.4; }, [RN.k, RN.f, '#d88a5a'], 1); B.rib(g, [[x + s * 29 + (ex - s * 29) * 0.25, y - 62 + (ey + 62) * 0.25], [x + s * 29 + (ex - s * 29) * 0.85, y - 62 + (ey + 62) * 0.85]], function (z) { return 9.6 - 2.5 * z; }, [RN.k, s < 0 ? RN.a : '#c8a860', s < 0 ? RN.l : RN.a], 1); B.rib(g, [[x + ex + (hx - ex) * 0.12, y + ey + (hy - ey) * 0.12], [x + ex + (hx - ex) * 0.8, y + ey + (hy - ey) * 0.8]], function (z) { return 8 + 2.6 * z; }, [RN.k, s < 0 ? RN.a : '#c8a860', s < 0 ? RN.l : RN.a], 1); g.save(); g.translate(x + hx, y + hy); g.fillStyle = RN.k; g.beginPath(); g.moveTo(-12, -8); g.lineTo(12, -8); g.lineTo(13, 7); g.lineTo(-13, 7); g.fill(); for (i = 0; i < 4; i++) { g.fillStyle = [RN.l, '#e0cc90', RN.a, '#c8a860'][s < 0 ? i : i]; g.fillRect(-11 + i * 5.6, -6.6, 4.8, 12.4); } g.restore(); }
function rnTitan(g, x, y, z, s, ph, lean, time) {      // 거인의 윗몸 (앞모습): 가슴과 배의 갑옷 판, 목의 힘살, 판으로 덮인 얼굴과 빛나는 눈
  var i; g.save(); g.translate(x, y); g.scale(z, z); g.rotate(lean * s * 0.3); g.translate(lean * s * 14, 0); g.lineJoin = 'round'; function pg(q, c, w) { g.beginPath(); for (var j = 0; j < q.length; j += 2) g.lineTo(q[j], q[j + 1]); g.closePath(); if (w) { g.strokeStyle = RN.k; g.lineWidth = w; g.stroke(); } g.fillStyle = c; g.fill(); }
  pg([-30, -66, 30, -66, 26, -30, 21, 4, -21, 4, -26, -30], RN.f, 3.6); g.strokeStyle = RN.fd; g.lineWidth = 1.3; g.beginPath(); for (i = -3; i <= 3; i++) { g.moveTo(i * 6.5, -64); g.quadraticCurveTo(i * 5, -30, i * 6, 4); } g.stroke(); pg([-9, -82, 9, -82, 13, -62, -13, -62], RN.f, 3); [-1, 1].forEach(function (e) { var c1 = e < 0 ? RN.a : '#c8a860', c2 = e < 0 ? RN.l : RN.a; pg([e * 2, -60, e * 27, -62, e * 24, -38, e * 12, -31, e * 2, -35], c1, 2.6); pg([e * 4, -57, e * 24, -59, e * 23, -52, e * 4, -50], c2); for (i = 0; i < 3; i++) { pg([e * 1.6, -28 + i * 11, e * (18 - i), -29 + i * 11, e * (17 - i), -20 + i * 11, e * 1.6, -19 + i * 11], c1, 2); pg([e * 3, -26.6 + i * 11, e * (16 - i), -27.4 + i * 11, e * (15.6 - i), -25 + i * 11, e * 3, -24 + i * 11], c2); } });
  rnArm(g, 0, 0, -1, ph[0]); rnArm(g, 0, 0, 1, ph[1]); [-1, 1].forEach(function (e) { pg([e * 16, -66, e * 24, -78, e * 41, -73, e * 46, -56, e * 36, -46, e * 24, -52], e < 0 ? RN.a : '#c8a860', 3); pg([e * 20, -67, e * 26, -75, e * 38, -71, e * 40, -64, e * 26, -64], e < 0 ? RN.l : RN.a); });
  pg([-13, -96, -11, -108, 0, -112, 11, -108, 13, -96, 11, -82, 5, -75, -5, -75, -11, -82], '#e0b848', 3.4); pg([-11, -97, 11, -97, 10, -82, 4.6, -76, -4.6, -76, -10, -82], RN.a, 1.6); pg([-9.6, -96, -1, -96, -1, -77.4, -4.4, -77.4, -9, -83], RN.l); for (i = -1; i <= 1; i += 2) { pg([i * 2, -92, i * 9.4, -94.6, i * 9, -89, i * 3, -88.6], RN.k); K.G.glow(g, i * 6, -91, 15, RN.y, 1); g.fillStyle = '#fffbd0'; g.fillRect(i * 6 - 1.6, -92.4, 3.2, 2.2); } g.strokeStyle = RN.k; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-6, -82); g.lineTo(6, -82); for (i = -2; i <= 2; i++) { g.moveTo(i * 2.6, -84.6); g.lineTo(i * 2.6, -79.4); } g.stroke(); pg([-12, -97, -12, -108, -3, -114, 8, -112, 13, -103, 12, -96, 5, -101, -4, -99], '#f0cc60', 2); g.restore(); }
kind('rn_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 거인과 땅 (사람들 뒤에 선다)
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, i, q, R = 52, fin = p.fat != null ? t - p.fat : -1, hot = fin > 0.5 ? 1 - u01((fin - 0.5) / 2.3) : 1, end = u01((p.dur - t) / 0.9), la = p.at.length ? t - p.at[p.at.length - 1] : 9, n = p.at.length, calm = V.calmN; y += 5; G.soft(g, x, y, R * 1.5, '#100c06', 0.8 * end, 0.5); G.glow(g, x, y, R * 1.2, RN.y, 0.32 * hot * end, 0.5); B.crk(g, x, y, 62 + 13 * n, 231, 0.9 * end, hot, '#ffb81a', RN.yl, { n: 9, r0: calm ? 1 : out(u01(t / 0.16)) });
  var up = calm ? 1 : G.back(u01((t - 0.1) / 0.24)), go = calm ? 0 : u01((fin - 0.55) / 0.7), z = (p.big ? 1.12 : 0.95), ph = [0, 0], lean = 0, al = (1 - go) * (calm ? end : 1); if (!calm && fin < 0) for (i = 0; i < 2; i++) { var mine = -9, nx = 9, j; for (j = 0; j < p.bt.length - 1; j++) if (j % 2 === i) { var d = t - p.bt[j]; if (d > -0.16 && d < 0.3) ph[i] = d < 0 ? 0.02 + 0.06 * (1 + d / 0.16) : Math.min(1, d / 0.03 + 0.1); if (d > -0.03 && d <= 0) ph[i] = 0.5; } } var Zt = p.bt[p.bt.length - 1]; if (!calm && t > Zt - 0.2) { var w = u01((t - Zt + 0.2) / 0.16); lean = fin < 0 ? -0.45 * w : 1.5 * out(u01(fin / 0.06)) - 0.3 * u01((fin - 0.3) / 0.3); }
  if (up > 0 && al > 0) { g.save(); g.globalAlpha *= al; g.beginPath(); g.rect(x - 170, V.cam.y - 30, 340, y - 6 - V.cam.y + 30); g.clip(); rnTitan(g, x + p.s * lean * 20, y + 2 + 118 * (1 - up), z, p.s, ph, lean, time); g.restore(); if (!calm) for (i = 0; i < (V.lite ? 3 : 7); i++) { q = (time * 0.9 + hs(i, 3)) % 1; G.soft(g, x + (hs(i, 5) - 0.5) * 90 * z, y - 52 - 80 * q, 9 + 15 * q, '#fff8ec', 0.4 * (1 - q) * al, 0.9); } } for (i = -3; i <= 3; i++) B.rock(g, x + i * 15, y - 2 + 2 * (i % 2), 7 + 2 * hs(i + 4, 3), i + 9, i, [RN.k, '#8a7a5c', '#d8c89c', '#5a4c34']);
  if (calm) return; for (i = 0; i < n; i++) { q = (t - p.at[i]) / 0.6; if (q < 1) { G.ring(g, x, y, 14 + (i === p.bt.length - 1 ? 124 : 88) * out(q), '#fff8e0', (1 - q) * (1 - q), { w: 9 * (1 - q) + 0.8 }); G.ring(g, x, y, 10 + 70 * out(q), RN.y, (1 - q) * (1 - q), { w: 5 * (1 - q) + 0.6 }); } } if (fin > 0.4) for (i = 0; i < (V.lite ? 4 : 10); i++) { q = (t * 0.5 + hs(i, 7)) % 1; var b = i * 2.4; G.soft(g, x + cos(b) * 46 + 7 * sin(q * 6 + i), y + sin(b) * 20 - 100 * q, 9 + 23 * q, '#f8f2e4', 0.42 * end * (1 - q) * Math.min(1, q * 6), 0.9); }
} });
kind('rn_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 번개 기둥과, 내리칠 때와 들이받을 때 튀는 바위와 빛
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, S2 = B.scr(V), fk = Math.floor(t * 26), a = 1 - u01((t - 0.12) / 0.26), i, j, q; y += 6; if (a > 0) { B.rib(g, [[x, S2.y0 - 10], [x, y]], function (z) { return 24 * a; }, ['#c87a08', RN.y, '#ffffff'], a * 0.75, 1); for (i = 0; i < 4; i++) B.rib(g, B.zig(x + (hs(fk, i) - 0.5) * 90, S2.y0 - 8, x + (hs(fk, i + 5) - 0.5) * 22, y, fk * 3 + i, 17, 11), function (z) { return i ? 2.6 : 5.5; }, ['#e0980a', RN.y, '#ffffff'], a, 1); for (i = 0; i < 7; i++) { var an = PI + i / 6 * PI; B.rib(g, B.zig(x, y - 4, x + cos(an) * 80, y - 4 + sin(an) * 36, fk + i * 7, 9, 7), function (z) { return 2.4 * (1 - z) + 0.3; }, ['#e0980a', RN.y, '#ffffff'], a, 1); } }
  for (j = 0; j < p.at.length; j++) { q = (t - p.at[j]) / 0.6; if (q < 0 || q >= 1) continue; var fin = j === p.n - 1, hx = fin ? x + p.s * 44 : x + (j % 2 ? 1 : -1) * 54, hy = fin ? y - 12 : y - 2; if (q < 0.5) { G.glow(g, hx, hy, (fin ? 74 : 46) * (1 - q * 2), '#fff0b0', 0.8); G.flare(g, hx, hy, (fin ? 66 : 38) * (1 - q * 2), '#ffffff', 1, 0.3); } for (i = 0; i < (V.lite ? 6 : fin ? 16 : 9); i++) { var b = -PI / 2 + (hs(i, j) - 0.5) * 3 + (fin ? p.s * 0.5 : 0), d = (30 + (fin ? 90 : 46) * hs(i, j + 3)) * out(q); B.rock(g, hx + cos(b) * d, hy + sin(b) * d * 0.8 + 76 * q * q, (3 + 5 * hs(i, j + 7)) * (1 - 0.5 * q), i, q * 9 + i, [RN.k, '#8a7a5c', '#d8c89c', '#5a4c34']); } if (fin) for (i = 0; i < 4; i++) B.rib(g, B.tr(function (u) { var a2 = -1.3 + 2.6 * u, r = 46 + 20 * i + 50 * out(q); return [x + p.s * cos(a2) * r, y - 18 + sin(a2) * r * 0.75]; }, 0, 1, 16), function (z) { return 7 * sin(PI * z) * (1 - q); }, ['#c87a08', i % 2 ? RN.y : '#fff0b0', '#ffffff'], (1 - q) * 0.9, 1); G.puff(g, hx, hy + 6, q, j + 5, '#e8dcc0', 0.6, { n: V.lite ? 3 : 7, r: fin ? 52 : 32, s: 12, rise: 15, flat: 1 }); }
} });
formKind('rn_form', function (g, x, y, a) { rnPlates(g, x, y + 2, a * 0.4, 5, 12, 0.4, 0, 0.7); });
both('reiner', function (big) { var Bt = S('reiner', big).beats, Z = last('reiner', big);
  return { motion: big ? '갑옷 두 겹으로 네 번 들이받기' : '번개 속 갑옷 거인으로 들이받기',
    cast: function (c) { var s = c.u && c.u.face < 0 ? -1 : 1; open(c, '#e8d8a0', Z + 1.5, 'thunder'); c.rnG = c.fx('rn_ground', { x: c.ux, y: c.uy, at: [], bt: Bt.slice(), s: s, big: big, dur: Z + 4 }); c.rnB = c.fx('rn_bolt', { x: c.ux, y: c.uy, at: [], n: Bt.length, big: big, s: s, dur: Z + 0.8 });
      c.flash('#ffe86a', 0.08).boom('thunder').shake(0.34); K.G.buzz(c, [60, 30, 100]); },
    cancel: function (c) { if (c.rnG) c.rnG.t = c.rnG.dur; if (c.rnB) c.rnB.t = c.rnB.dur; },
    beat: function (c, i, L) { var G0 = c.rnG, j; if (G0) { var d = G0.t - G0.bt[i]; for (j = i; j < G0.bt.length; j++) G0.bt[j] += d; G0.at.push(G0.t); if (L) G0.fat = G0.t; } if (c.rnB) c.rnB.at.push(c.rnB.t);
      if (!L) { c.sfx('quakeHit').boom('quakeHit').shake(0.3).stop(0.04); K.G.buzz(c, 34); return; }
      c.sfx('slam').boom('slam').boom('quakeHit').flash(RN.yl, 0.08).wash(RN.y, 0.05, 0.6).shake(big ? 0.5 : 0.4).stop(0.08); K.G.buzz(c, [80, 40, 150]);
      [0.22, 0.44].forEach(function (d2, j2) { c.at(d2, function (c2) { c2.shake(0.2 - 0.07 * j2); }); }); } };
});

// ── 클로로 (이어받은 바퀴에 새로 그림): 커다란 검은 책이 허공에 펼쳐지고 책장이 바람 소리를 내며 넘어간다 → 적의 몸에서 푸른 보랏빛 넋이 뜯겨 나와 책 속으로 빨려 든다 → 뜯긴 책장 떼가 칼날처럼 적을 감싸 돌며 벤다 (각성은 집채만 한 두 장이 엇갈려 내리친다)
//    → 땅에 보랏빛 거미줄 금이 남고 찢어진 책장이 오래 내린다 ──
var CR = { v: '#8a4ae8', vd: '#2a0c5a', vl: '#ece0ff', k: '#0c0814', p: '#f4ecdc', pd: '#b8a88c' };
function crPage(g, x, y, w, h, rot, bend, a) {      // 책장 한 장: 휘어진 종이, 그늘진 뒷면, 읽을 수 없는 줄
  if (a <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; var b = bend * w * 0.5, i; function sh(m) { g.beginPath(); g.moveTo(-w / 2 - m, -h / 2 - m); g.quadraticCurveTo(0, -h / 2 - b - m, w / 2 + m, -h / 2 - m); g.lineTo(w / 2 + m, h / 2 + m); g.quadraticCurveTo(0, h / 2 - b + m, -w / 2 - m, h / 2 + m); g.closePath(); } sh(Math.max(1, w * 0.06)); g.fillStyle = CR.vd; g.fill(); sh(0); g.fillStyle = CR.p; g.fill(); g.fillStyle = 'rgba(138,110,170,0.35)'; g.fillRect(w * 0.12, -h * 0.48, w * 0.36, h * 0.9); g.strokeStyle = 'rgba(60,40,90,0.55)'; g.lineWidth = Math.max(0.6, w * 0.035); g.beginPath(); for (i = 0; i < 5; i++) { g.moveTo(-w * 0.34, -h * 0.3 + i * h * 0.14); g.lineTo(w * (i % 2 ? 0.2 : 0.34), -h * 0.3 + i * h * 0.14 - b * 0.15); } g.stroke(); g.restore(); }
kind('cr_book', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 책: 시전자 위에 떠서 펼쳐진다. 넘어가는 책장과 속에서 솟는 보랏빛
  var G = K.G, B = K.B5; if (!G || !B) return; var o = follow(V, p), t = p.t, op = V.calmN ? 1 : G.back(u01((t - 0.05) / 0.22)), a = Math.min(1, t * 12) * u01((p.dur - t) / 0.35), tm = V.calmN ? 0 : time, x0 = o[0] + p.s * 4, y0 = o[1] - 48 + 2 * sin(tm * 3), W = (p.big ? 47 : 37), H = (p.big ? 50 : 40), i, s, q; if (t < p.z + 0.05) { p.lx = o[0] / 16 - 0.5; p.ly = o[1] / 16 - 0.25; } g.save(); g.globalAlpha *= a; G.glow(g, x0, y0, W * 1.9, CR.v, 0.5); g.translate(x0, y0); g.transform(1, 0, -0.1 * p.s, 1, 0, 0); g.lineJoin = 'round';
  for (s = -1; s <= 1; s += 2) { var w = W * op * s; [[CR.v, 4], [CR.k, 2.4]].forEach(function (c) { g.beginPath(); g.moveTo(0, -H / 2 + 5); g.lineTo(w * 1.06, -H / 2 - 3); g.lineTo(w * 1.06, H / 2 - 3); g.lineTo(0, H / 2 + 5); g.closePath(); g.strokeStyle = c[0]; g.lineWidth = c[1]; g.stroke(); g.fillStyle = CR.k; g.fill(); }); for (i = 3; i >= 0; i--) { g.beginPath(); g.moveTo(0, -H / 2 + 4 - i); g.quadraticCurveTo(w * 0.45, -H / 2 - 7 - i, w * (0.97 + i * 0.012), -H / 2 - 1 + i * 0.5); g.lineTo(w * (0.97 + i * 0.012), H / 2 - 6 + i * 0.9); g.quadraticCurveTo(w * 0.45, H / 2 - 12 + i, 0, H / 2 + 1 + i * 0.6); g.closePath(); g.fillStyle = i ? (i % 2 ? CR.pd : '#dccfb4') : CR.p; g.fill(); } g.strokeStyle = 'rgba(60,40,90,0.5)'; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 6; i++) { g.moveTo(w * 0.16, -H * 0.3 + i * H * 0.11); g.quadraticCurveTo(w * 0.5, -H * 0.37 + i * H * 0.11, w * (i % 3 ? 0.86 : 0.64), -H * 0.33 + i * H * 0.11); } g.stroke(); }
  if (!V.calmN && t > 0.2) for (i = 0; i < 4; i++) { q = (tm * 3.4 + i / 4) % 1; var c2 = cos(q * PI), lf = sin(q * PI) * 15, ex = W * 0.95 * c2; g.beginPath(); g.moveTo(0, -H / 2 + 4); g.quadraticCurveTo(ex * 0.5, -H / 2 - 7 - lf * 1.4, ex, -H / 2 - 1 - lf); g.lineTo(ex, H / 2 - 6 - lf); g.quadraticCurveTo(ex * 0.5, H / 2 - 12 - lf * 1.4, 0, H / 2 + 1); g.closePath(); g.fillStyle = c2 > 0 ? '#fffaf0' : '#d8cbe0'; g.fill(); g.strokeStyle = CR.vd; g.lineWidth = 0.9; g.stroke(); } G.glow(g, 0, 0, 24 * op, CR.v, 0.55 + 0.25 * sin(tm * 9)); g.restore();
  if (!V.calmN && !V.lite) for (i = 0; i < 7; i++) { q = (tm * 0.9 + hs(i, 3)) % 1; crPage(g, x0 + (hs(i, 5) - 0.5) * 70 + 9 * sin(q * 7 + i), y0 - 14 - 64 * q, 7, 9, q * 5 + i, sin(q * 11), a * sin(q * PI) * 0.9); }
} });
kind('cr_suck', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 넋: 적의 꼴을 한 푸른 보랏빛이 뜯겨 길게 늘어지며 책으로 들어간다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, x0 = x, y0 = y - 6, i, hd = G.io(u01(t / 0.36)), tl = G.io(u01((t - 0.16) / 0.4)), mx = (x0 + p.ex) / 2, my = Math.min(y0, p.ey) - 32; function at(u) { var v = 1 - u; return [v * v * x0 + 2 * v * u * mx + u * u * p.ex, v * v * y0 + 2 * v * u * my + u * u * p.ey]; } for (i = 0; i < 5; i++) B.rib(g, B.tr(function (u) { var c = at(u); return [c[0] + (i - 2) * 5 * sin(u * PI) * sin(u * 8 - time * 12 + i), c[1] + 6 * sin(u * 10 - time * 14 + i * 2) * sin(u * PI)]; }, tl * 0.97, Math.max(tl + 0.03, hd), 18), function (z) { return (i === 2 ? 9 : 4) * sin(PI * (0.12 + 0.8 * z)); }, [CR.vd, i % 2 ? '#5aa0ff' : CR.v, '#ffffff'], 0.85, 1); var c = at(hd); if (hd < 1) { g.save(); g.translate(c[0], c[1]); g.globalAlpha *= 0.85 * (1 - hd * 0.5); G.glow(g, 0, 0, 24, CR.v, 1); g.scale(1 - hd * 0.5, 1 + 0.5 * sin(hd * PI)); g.fillStyle = '#dcd0ff'; g.beginPath(); g.arc(0, -9, 6.4, 0, TAU); g.ellipse(0, 4, 8, 9, 0, 0, TAU); g.fill(); g.fillStyle = CR.vd; g.beginPath(); g.ellipse(-2.5, -9.6, 1.5, 2.2, 0, 0, TAU); g.ellipse(2.5, -9.6, 1.5, 2.2, 0, 0, TAU); g.ellipse(0, -5.4, 1.5, 2, 0, 0, TAU); g.fill(); g.restore(); } q0(); function q0() { var q = u01((t - 0.3) / 0.3); if (q > 0 && q < 1) { G.flare(g, p.ex, p.ey, 32 * (1 - q), CR.vl, 1, 0.4); G.ring(g, p.ex, p.ey, 8 + 42 * q, CR.v, 1 - q, { w: 4 * (1 - q), sq: 1 }); } }
} });
kind('cr_web', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅: 거미줄처럼 갈라진 보랏빛 금
  var G = K.G, B = K.B5; if (!G || !B) return; var t = p.t, a = u01((p.dur - t) / 1), hot = 1 - u01((t - 0.8) / 2.2), k = V.calmN ? 1 : out(u01(t / 0.18)), i, j, N = 11; y += 7; g.globalAlpha *= a; G.soft(g, x, y, 64, CR.k, 0.75, 0.5); G.glow(g, x, y, 60, CR.v, 0.4 * hot, 0.5); function pt(n, r) { var an = n / N * TAU + 0.2 * hs(n % N, 3), R = r * (0.85 + 0.3 * hs(n % N, 5)) * 66 * k; return [x + cos(an) * R, y + sin(an) * R * 0.48]; } for (i = 0; i < N; i++) B.rib(g, [[x, y], pt(i, 0.5), pt(i, 1.1)], function (z) { return 2.2 * (1 - z) + 0.5; }, [CR.k, CR.vd, null], 0.9), B.rib(g, [[x, y], pt(i, 0.5), pt(i, 1.1)], function (z) { return 1.5 * (1 - z) + 0.3; }, [CR.v, CR.v, '#ffffff'], hot, 1); for (j = 1; j < 5; j++) for (i = 0; i < N; i++) { var A = pt(i, j * 0.24), C = pt(i + 1, j * 0.24), m = [(A[0] + C[0]) / 2 * 0.9 + x * 0.1, (A[1] + C[1]) / 2 * 0.9 + y * 0.1]; B.rib(g, [A, m, C], function () { return 0.9; }, [CR.v, CR.v, CR.vl], 0.85 * (0.25 + 0.75 * hot), 1); }
} });
kind('cr_blade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 책장 칼날: 적을 둘러 도는 종이 떼. 각성은 커다란 한 장이 비스듬히 벤다. 끝나면 흩어져 내린다
  var G = K.G, B = K.B5; if (!G || !B || V.calmN) return; var t = p.t, i, q, n = V.lite ? 8 : 18, a = u01((p.dur - t) / 0.7), br = out(u01((t - 0.34) / 0.6)), s = p.i % 2 ? -1 : 1; y -= 4; if (p.big) { q = u01(t / 0.09); var an = s * 0.72, d = (1 - q) * 130, fa = 1 - u01((t - 0.2) / 0.2); if (fa > 0) { crPage(g, x + sin(an) * d, y - 14 - cos(an) * d, 52, 78, an, 0.3 * sin(time * 14), fa); } B.rib(g, [[x + sin(an) * 110 - 0, y - cos(an) * 110], [x, y], [x - sin(an) * 84, y + cos(an) * 60]], function (z) { return 11 * sin(PI * z) * (1 - u01(t / 0.4)); }, [CR.vd, CR.v, '#ffffff'], t < 0.4 ? 1 : 0, 1); }
  for (i = 0; i < 3; i++) { q = u01((t - i * 0.05) / 0.32); if (q < 1) B.rib(g, B.tr(function (u) { var b = i * 2.1 + s * (1 + 3.6 * u), r = 34 + 7 * i; return [x + cos(b) * r, y + sin(b) * r * (0.35 + 0.2 * i)]; }, q * 0.8, Math.min(1, q * 2.4), 18), function (z) { return 8 * B.drop(z); }, [CR.vd, i === 1 ? '#5aa0ff' : CR.v, '#ffffff'], 1 - q * 0.6, 1); }
  for (i = 0; i < n; i++) { var b = i * 2.4 + s * t * 11 * (1 - br * 0.8), r = (24 + 12 * hs(i, 3)) + 62 * br * (0.5 + 0.7 * hs(i, 5)), fy = p.fin ? 34 * Math.pow(Math.max(0, t - 0.5), 1.2) : 0; crPage(g, x + cos(b) * r, y + sin(b) * r * 0.55 - 18 * hs(i, 7) - 34 * br * hs(i, 9) + fy + 4 * sin(t * 4 + i), 9 + 4 * hs(i, 2), 12 + 5 * hs(i, 2), b * 0.5 + t * 3, sin(t * 7 + i), a); }
  if (t < 0.3) { G.flare(g, x, y, 46 * (1 - t / 0.3), '#ffffff', 1, 0.2 * s); G.ring(g, x, y + 10, 10 + 78 * out(t / 0.3), CR.v, 1 - t / 0.3, { w: 7 * (1 - t / 0.3) + 0.6 }); }
} });
both('chrollo', function (big) { var Z = last('chrollo', big);
  return { motion: big ? '검은 책의 두 장을 연달아 찢기' : '검은 책을 펼쳐 빛을 빨아들이기',
    cast: function (c) { open(c, '#8a5ad8', Z + 1.3, 'dark'); c.crB = c.fx('cr_book', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, s: c.dx < -0.01 ? -1 : 1, big: big, z: Z, dur: Z + 1.1 }); K.G.buzz(c, big ? [10, 80, 10, 80, 10] : 14); },
    cancel: function (c) { if (c.crB) c.crB.t = c.crB.dur; },
    beat: function (c, i, L) { if (c.crB && L) { c.crB.z = c.crB.t; c.crB.tid = null; } onIds(c, 1, function (id, q) { if (!i) c.fx('cr_web', { x: q[0], y: q[1], dur: Z + 3.6 }); c.fx('cr_suck', { x: q[0], y: q[1], ex: c.ux * 16 + 8 + (c.dx < -0.01 ? -4 : 4), ey: c.uy * 16 - 44, dur: 0.62 }); c.fx('cr_blade', { x: q[0], y: q[1], i: i, fin: L, big: big, dur: L ? 3.2 : 1.1 }); });
      c.sfx(L ? 'slash' : 'dark').shake(L ? (big ? 0.46 : 0.38) : 0.28).stop(L ? 0.07 : 0.04); K.G.buzz(c, L ? [80, 40, 150] : 34); if (L) { c.boom('slam').flash(CR.vl, 0.07).wash(CR.v, 0.07, 0.7); c.at(0.22, function (c2) { c2.shake(0.18); }); } } };
});

// 8.9.39 뒤: 같은 덧그림은 거두고 그 영웅의 물건으로 끝낸다 (K.w5last 는 sk2_5a.js).
// 선녀: 마지막에 다섯 빛깔 날개옷 띠가 몸 둘레를 감아 돌며 하늘로 오르고, 발밑에 오색 고리가 번진다.
kind('e5sn_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var o = follow(V, p), t = f * p.dur, top = V.cam.y - 14, H = (o[1] + 6 - top) * out(u01(t / 0.45)), a = 1 - u01((t - 0.8) / 0.6), i, j, n = 16, cx = o[0], cy = o[1] + 6, k;
  for (i = 0; i < 5; i++) { k = u01((t - i * 0.07) / 0.8); if (k > 0 && k < 1) G.ring(g, cx, cy, 8 + (44 + i * 8) * out(k), snSilk[i], (1 - k) * (1 - k), { w: 4 * (1 - k) + 1 }); }
  if (a <= 0) return; g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  for (j = 0; j < (V.lite ? 3 : 5); j++) for (var pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? '#ffffff' : snSilk[j]; g.lineWidth = pass ? 0.9 : 3.6; g.beginPath();
    for (i = 0; i <= n; i++) { var q = i / n, an = q * 7 + j / 5 * TAU + time * 3, r = 16 * (1 - q * 0.6); g.lineTo(cx + cos(an) * r, cy - H * q + sin(an) * r * 0.4); } g.stroke(); }
  g.restore(); G.glow(g, cx, cy - H, 14, '#fff0f8', 0.7 * a);
} });
if (K.w5last) { K.w5last('seonnyeo', function (c, big) { c.fx('e5sn_rise', { x: c.ux, y: c.uy, tid: uid(c), lx: c.ux, ly: c.uy, dur: 1.6 }); K.w5hit(c, '#f0a8d8', '#fff0f8', big); });
  K.w5last('simcheong', function (c) { K.w5calm(c, '#ff9ac0', '#fff0f6'); }); }

kind('e5gm_fire', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 푸른 여우불 아홉이 꼬리를 끌며 하늘로 크게 돌아 올라가고, 땅의 낮은 불이 오래 탄다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, a = Math.min(1, t * 4) * u01((p.dur - t) / 1.1), i, n = V.lite ? 5 : 9, C = ['#dff4ff', GM.b, GM.bd]; for (i = 0; i < 6; i++) { var q = i / 6 * TAU + 0.3; B.fire(g, x + cos(q) * 36, y + 8 + sin(q) * 17, 12, 19 * a, time + i * 0.31, i + 3, a, C, 3); } if (V.calmN) return; for (i = 0; i < n; i++) { var q2 = i / n * TAU, h = 24 + 92 * G.io(u01(t / 3.4)) * (0.7 + 0.5 * hs(i, 5)), P = B.tr(function (u) { var an = q2 + time * 1.5 - (1 - u) * 1.05, r = 44 + 20 * sin(t * 0.8 + i); return [x + cos(an) * r, y - h + (1 - u) * 16 + sin(an) * r * 0.42]; }, 0, 1, 12), e = P[11]; B.rib(g, P, function (z) { return 3.6 * B.drop(z); }, [GM.bd, i % 3 ? GM.b : GM.v, '#ffffff'], 0.8 * a, 1); G.glow(g, e[0], e[1], 13, GM.b, 0.55 * a); B.fire(g, e[0], e[1] + 6, 10, 21, time + i * 0.3, i + 4, a, C, 3); }
} });
if (K.w5last) { 
  K.w5last('gumiho', function (c) { c.fx('e5gm_fire', { x: c.ux, y: c.uy, dur: 4.4 }); }); }

function e5heart(g, x, y, r, col) { g.save(); g.translate(x, y); g.beginPath(); g.moveTo(0, r * 0.9); g.bezierCurveTo(-r * 1.5, -r * 0.2, -r * 0.6, -r * 1.2, 0, -r * 0.35); g.bezierCurveTo(r * 0.6, -r * 1.2, r * 1.5, -r * 0.2, 0, r * 0.9); g.closePath(); g.strokeStyle = '#3a0a1c'; g.lineWidth = 1.8; g.lineJoin = 'round'; g.stroke(); g.fillStyle = col; g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(-r * 0.4, -r * 0.35, r * 0.2, 0, TAU); g.fill(); g.restore(); }
function e5curl(g, x, y, top, time, k, cols, cool) { var i, j, q, ps; g.save(); g.lineCap = 'round'; for (i = 0; i < k; i++) for (ps = 0; ps < 2; ps++) { g.beginPath(); for (j = 0; j <= 14; j++) { q = j / 14; g.lineTo(x + (i - (k - 1) / 2) * 26 + sin(q * 6 + time * 1.5 + i * 2) * (6 + 24 * q), y - 6 - (y - top + 20) * q); } g.globalAlpha = (ps ? 0.55 : 0.4) * cool; g.strokeStyle = cols[ps]; g.lineWidth = ps ? 6 : 14; g.stroke(); } g.restore(); }
kind('e5hk_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 떨어진 자리마다 낮은 불이 타고 짙은 포연이 오른다. 불붙은 돛 조각이 나풀거리며 내린다
  var G = K.G, B = K.B5; if (!G || !B) return; var t = f * p.dur, a = Math.min(1, t * 3) * u01((p.dur - t) / 1.1), i, P = p.pts && p.pts.length ? p.pts : [[x, y]], S = B.scr(V); for (i = 0; i < Math.min(5, P.length); i++) { B.fire(g, P[i][0] - 5, P[i][1] + 7, 13, 23 * a, time + i * 0.4, i + 5, a, null, 3); if (!V.calmN) B.smoke(g, P[i][0], P[i][1] - 6, 26, 95, time + i, i + 21, ['#1c1614', '#7a6e66'], 0.36 * a, V.lite ? 3 : 6); } if (V.calmN) return; for (i = 0; i < (V.lite ? 4 : 9); i++) { var q = (t * 0.3 + hs(i, 3)) % 1, px = S.x0 + S.w * hs(i, 5) + 16 * sin(t * 2.4 + i * 2), py = S.y0 + (y + 40 - S.y0) * q, r = 1.3 * sin(t * 3 + i), al = a * Math.min(1, q * 6, (1 - q) * 5); g.save(); g.translate(px, py); g.rotate(r * 0.5); g.scale(1, 0.45 + 0.5 * Math.abs(cos(t * 3 + i))); g.globalAlpha *= al; g.fillStyle = '#16100e'; g.beginPath(); g.moveTo(-6, -4); g.lineTo(5, -5); g.lineTo(7, 3); g.lineTo(1, 5); g.lineTo(-5, 3); g.closePath(); g.fill(); g.fillStyle = i % 2 ? '#b8281e' : '#e0cca8'; g.beginPath(); g.moveTo(-4, -3); g.lineTo(4, -3.6); g.lineTo(4.6, 1.6); g.lineTo(-3.6, 1.8); g.closePath(); g.fill(); g.restore(); G.glow(g, px + 4, py + 2, 7, '#ff7a1a', 0.7 * al); }
} });
kind('e5hy_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박형석: 금빛과 보랏빛 두 기운이 맞은 자리에서 화면 위까지 오래 타오르고, 주먹이 꽂힌 금이 남는다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var top2 = V.cam.y - 14, fl = 0.75 + 0.25 * sin(time * 9);
  G.soft(g, x, y + 4, 62, '#0e0a14', 0.75 * cool, 0.5); G.crack(g, x, y + 2, 48, 107, 0.9 * cool, '#ffd84a'); G.glow(g, x, y + 4, 50, '#a85aff', 0.35 * cool, 0.5);
  if (V.calmN) return; for (i = 0; i < 2; i++) { var px = x + (i ? 16 : -16), col = i ? '#a85aff' : '#ffc830', pale = i ? '#f0d8ff' : '#fff4c0'; G.pillar(g, px, y + 4, 20 * fl * cool, y + 4 - top2, col, 0.5 * cool); G.pillar(g, px, y + 4, 7 * cool, y + 4 - top2, pale, 0.7 * cool); G.fire(g, px, y + 6, 18, 60 * cool, time * 1.3, i + 16, Math.min(1, cool * 1.4), i ? ['#3a1a8a', '#a85aff', '#f0d8ff'] : ['#8a5a04', '#ffc830', '#fff4c0']); }
  G.embers(g, x, y - 40, 120, 220, time * 1.6, 109, '#ffe890', V.lite ? 10 : 20, cool); G.embers(g, x, y - 40, 120, 220, time * 1.4, 111, '#d8a0ff', V.lite ? 8 : 14, cool);
} });
kind('e5sn_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 선녀: 무지개 한 줄이 화면 위쪽에 끝에서 끝까지 걸려 오래 남고, 꽃잎이 내린다
  var G = K.G; if (!G || V.calmN) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var k = out(u01(t / 0.9)), cx = L0 + W0 / 2, cy = top + 150, R = W0 * 0.56;
  g.save(); g.lineCap = 'round'; for (i = 0; i < 5; i++) { g.globalAlpha = 0.6 * cool; g.strokeStyle = snSilk[i]; g.lineWidth = 4.4; g.beginPath(); g.ellipse(cx, cy, R - i * 4.4, 130 - i * 4.4, 0, PI, PI + PI * k); g.stroke(); } g.restore();
} });
kind('e5sc_lamps', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 심청: 연꽃 등이 물 위에서 화면 위까지 오래 둥실 떠오르고, 발밑 물에 동심원이 퍼진다
  var G = K.G; if (!G) return; var L0 = V.cam.x - 10, W0 = V.W / V.k + 20, top = V.cam.y + 60 / V.k, t = f * p.dur, cool = 1 - u01((t - 1.4) / (p.dur - 1.4)), i, q; var n = V.lite ? 5 : 9, j;
  G.soft(g, x, y + 4, 54, '#08101c', 0.5 * cool, 0.5); g.save(); g.globalAlpha *= 0.45 * cool; g.fillStyle = '#4a90c8'; g.beginPath(); g.ellipse(x, y + 5, 44, 19, 0, 0, TAU); g.fill(); g.restore();
  for (i = 0; i < 3; i++) { q = ((time * 0.6 + i / 3) % 1); G.ring(g, x, y + 5, 6 + 40 * q, '#ffd8e8', (1 - q) * 0.7 * cool, { w: 1.4 }); }
  if (V.calmN) return; for (i = 0; i < n; i++) { q = ((time * (0.12 + 0.08 * hs(i, 3)) + hs(i, 5)) % 1); var lx = x + (hs(i, 7) - 0.5) * 160 + sin(q * 5 + i) * 8, ly = y - (y - top + 20) * q, al = cool * Math.min(1, q * 8) * (1 - q * 0.5) * Math.min(1, t * 3), r = 6 + 2 * hs(i, 9); G.glow(g, lx, ly, 16, '#ffd070', 0.55 * al);
    g.save(); g.globalAlpha *= al; g.translate(lx, ly); for (j = -2; j <= 2; j++) { g.save(); g.rotate(j * 0.45); g.fillStyle = '#6a1a3a'; g.beginPath(); g.ellipse(0, -r * 0.6, r * 0.42 + 0.8, r + 0.8, 0, 0, TAU); g.fill(); g.fillStyle = j % 2 ? '#ff9ac0' : '#ffd0e0'; g.beginPath(); g.ellipse(0, -r * 0.6, r * 0.42, r, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = '#fff0a0'; g.beginPath(); g.arc(0, -r * 0.3, r * 0.3, 0, TAU); g.fill(); g.restore(); }
} });
if (K.w5last) { 
  
  K.w5last('captainhook', function (c) { c.fx('e5hk_smoke', { x: c.ux, y: c.uy, pts: c.hkF && c.hkF.pts, dur: 4.2 }); });
  
  
  
  
  
  K.w5last('hyungseok', function (c) { c.fx('e5hy_aura', { x: c.cx, y: c.cy, dur: 4.2 }); });
  K.w5last('seonnyeo', function (c) { c.fx('e5sn_bow', { x: c.ux, y: c.uy, dur: 4.4 }); });
  K.w5last('simcheong', function (c) { c.fx('e5sc_lamps', { x: c.ux, y: c.uy, dur: 4.6 }); }); }
})();
