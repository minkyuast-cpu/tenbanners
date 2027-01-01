// 필살기 대개편 (sk2) 4번 몫 셋째 묶음. 설계는 docs/sk2/design-4.json, 만드는 법은 docs/sk2/BUILD.md
//   이치고 변신(칼바람) · 요루이치 난무 · 히츠가야 수호수(얼음 용) · 뱌쿠야 설치(꽃잎 칼 기둥) · 우노하나 살림 · 루키아 진 · 렌지 한 방
//   야마모토 휩쓸기 · 네이머 끌어모으기 · 네이모라 낙하 · 음바쿠 북돋움 · 슈리 설치(비행 포대) · 아투마 수호수(지나가는 고래)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }
// 옛 병과 방향 장면(direction.js)도 그리지 않는다: 틀의 QUIET 에는 scene 이 없어 옛 줄기 그림이 새 장면 위에 남는다
var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };

// 받는 피해를 줄이는 아군 상태: 우노하나의 가오리 날개 · 음바쿠의 호통
K.state('uh_wing', { k: 'uh_wing', pre: function (sim, v, dmg, src, o, st) { return dmg * (1 - (st.e.cut || 0.5)); } });
K.state('mb_guard', { pre: function (sim, v, dmg, src, o, st) { return dmg * (1 - (st.e.cut || 0.1)); } });

// ───────── 이치고 · 초승달 칼바람, 흰 가면과 검은 칼날 ─────────
K.hero('ichigo', { solo: MUTE, arch: 'form', c: ['#ffffff', '#0a0a0e', '#ff3a2a'],
  base: { name: '월아천충', tg: 'dir', len: 5, fx: 'slash', ic: 'brace', beats: [0.2, 0.38, 0.56, 0.78],
    eff: [{ t: 'dmg', m: 0.5 }, E({ t: 'dmg', m: 0.5 }, 1), E({ t: 'dmg', m: 0.5 }, 2), E({ t: 'dmg', m: 1.1 }, 3), E({ t: 'taunt', dur: 5 }, 3), E({ t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }, 3), E({ t: 'wForm', dur: 8, r: 1, hit: [{ t: 'dmg', m: 0.2 }], k: 'ic_edge' }, 3)],
    desc: '큰 칼을 크게 휘두르면 초승달 칼바람이 직선 5칸을 네 번 가른다. 끌려온 적은 5초 동안 나를 노려보고, 둘레 2칸 아군에게 보호막. 마지막에 얼굴 한쪽을 흰 가면이 덮고, 8초 동안 평타가 칼바람이 되어 둘레 1칸도 벤다.' },
  aw: { name: '검은 월아천충', tg: 'dir', len: 5, fx: 'slash', ic: 'brace', beats: [0.25, 0.5, 0.75, 1.0, 1.3],
    eff: [{ t: 'dmg', m: 0.42 }, E({ t: 'dmg', m: 0.42 }, 1), E({ t: 'dmg', m: 0.42 }, 2), E({ t: 'dmg', m: 0.42 }, 3), E({ t: 'dmg', m: 1.65 }, 4), E({ t: 'taunt', dur: 6 }, 4), E({ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }, 4), E({ t: 'wForm', dur: 10, r: 1, hit: [{ t: 'dmg', m: 0.28 }], k: 'ic_edge' }, 4)],
    desc: '검은 칼바람이 직선 5칸을 네 번 가르고 두 줄이 맞물려 한 번 더 크게 벤다. 6초 동안 나를 노려보게 하고 둘레 3칸 아군에게 큰 보호막. 10초 동안 평타 칼바람이 검게 커진다.' } });

// ───────── 요루이치 · 하얀 번개, 사방에서 나타나 친다 ─────────
K.hero('yoruichi', { solo: MUTE, arch: 'flurry', c: ['#ffffff', '#3a1a5a', '#ffd84a'],
  base: { name: '순홍', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust', beats: [0.25, 0.42, 0.58, 0.75],
    eff: [{ t: 'dmg', m: 0.5 }, E({ t: 'dmg', m: 0.5 }, 1), E({ t: 'dmg', m: 0.5 }, 2), E({ t: 'dmg', m: 0.85 }, 3), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 3)],
    desc: '몸을 낮추면 등과 어깨에서 하얀 번개가 피어난다. 적 넷 곁에 번쩍 나타나 오른쪽에서 차고, 왼쪽에서 치고, 뒤에서 치고, 위에서 내려찍는다 (표식). 마지막에 번개가 몸에서 터진다.' },
  aw: { name: '순홍 뇌신전형', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust', beats: [0.15, 0.32, 0.47, 0.65, 0.85],
    eff: [{ t: 'dmg', m: 0.5, drain: 0.3 }, E({ t: 'dmg', m: 0.5, drain: 0.3 }, 1), E({ t: 'dmg', m: 0.5, drain: 0.3 }, 2), E({ t: 'dmg', m: 0.5, drain: 0.3 }, 3), E({ t: 'dmg', m: 1.05, drain: 0.3 }, 4), E({ t: 'status', s: 'mark', dur: 10, p: 25 }, 4)],
    desc: '번개가 날개처럼 커진다. 적 넷을 여덟 방향에서 번갈아 치고 (표식), 준 피해의 30%만큼 회복한다.' } });

// ───────── 히츠가야 · 칼끝에서 솟는 얼음 용 ─────────
K.pet('hg_dragon', { name: '얼음 용', base: 'm_griffin', sprite: 'sk2_hg_dragon', size: 1.7, rise: 'hg_rise', hp: 0.9, over: { dtype: 'magic' }, pulse: { every: 2, r: 2, eff: [{ t: 'dmg', m: 0.2, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 2 }] }, c: ['#9ad8ff', '#1a3a5a', '#ffffff'] });
K.hero('hitsugaya', { solo: MUTE, arch: 'beast', c: ['#9ad8ff', '#1a3a5a', '#ffffff'],
  base: { name: '빙륜환', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun', beats: [0.3, 0.7],
    eff: [{ t: 'dmg', m: 0.95, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.95, type: 'magic', stat: 'atk' }, 1), E({ t: 'buff', s: 'atk', p: -20, dur: 9 }, 1), E({ t: 'wPet', pet: 'hg_dragon', n: 1, dur: 8, k: 0.5, ka: 0.6, kh: 0.8, kd: 1, at: 'tgt' }, 1)],
    desc: '칼을 하늘로 들면 칼끝에서 얼음 용이 솟아 적 넷 사이를 휘감아 난다. 두 번에 걸쳐 공격의 190%만큼 마법 피해, 공격 −20% (9초). 용은 8초 동안 곁을 맴돌며 2초마다 가까운 적을 감아 얼린다 (느려진다).' },
  aw: { name: '대홍련빙륜환', tg: 'multi', n: 4, area: 'single', fx: 'holy', ic: 'sun', beats: [0.35, 0.8],
    eff: [{ t: 'dmg', m: 0.8, type: 'magic', stat: 'atk' }, E({ t: 'dmg', m: 0.8, type: 'magic', stat: 'atk' }, 1), E({ t: 'buff', s: 'atk', p: -25, dur: 10 }, 1), E({ t: 'heal', m: 0.5, to: 'ally', r: 3 }, 1), E({ t: 'wPet', pet: 'hg_dragon', n: 2, dur: 10, k: 0.5, ka: 0.6, kh: 0.8, kd: 1, at: 'tgt' }, 1)],
    desc: '얼음 용 둘이 엇갈려 적 넷을 휘감는다 (공격의 160%, 공격 −25%). 깨진 얼음이 둘레 3칸 아군을 조금 고친다. 두 용은 10초 동안 2초마다 가까운 적을 감아 얼린다.' } });

// ───────── 뱌쿠야 · 꽃잎으로 흩어진 칼날과 꽃잎 칼 기둥 ─────────
K.pet('bk_pillar', { name: '꽃잎 칼 기둥', base: 'm_archer', sprite: 'sk2_bk_pillar', size: 1.4, still: true, hp: 0.8, over: { rng: [1, 3] }, bare: true, c: ['#ffb0c8', '#3a2a3a', '#fff0f4'] });
K.hero('byakuya', { solo: MUTE, arch: 'turret', c: ['#ffb0c8', '#3a2a3a', '#fff0f4'],
  base: { name: '흩어져라, 천본앵', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.5, 1.2],
    eff: [{ t: 'dmg', m: 0.45 }, E({ t: 'dmg', m: 0.45 }, 1), E({ t: 'wPet', pet: 'bk_pillar', n: 2, dur: 18, k: 0.7, ka: 1.0, kh: 0.9, kd: 1.1, at: 'aim' }, 1), E({ t: 'blink' }, 1)],
    desc: '칼을 거꾸로 들어 놓으면 칼날이 분홍 꽃잎으로 흩어져 둘레 2칸을 한 바퀴 휘돈다. 꽃잎이 두 곳에 모여 땅에 박히며 꽃잎 칼 기둥 둘이 18초 동안 선다 (둘레 3칸 적에게 꽃잎을 쏜다). 나는 꽃잎에 섞여 다른 자리로.' },
  aw: { name: '천본앵 경엄', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.4, 0.8, 1.3],
    eff: [{ t: 'dmg', m: 0.4 }, E({ t: 'dmg', m: 0.4 }, 1), E({ t: 'gauge', v: -30 }, 1), E({ t: 'wPet', pet: 'bk_pillar', n: 3, dur: 22, k: 0.75, ka: 0.85, kh: 0.9, kd: 1.1, at: 'aim' }, 2), E({ t: 'blink' }, 2)],
    desc: '꽃잎이 둘레 2칸을 두 바퀴 휘돌고 게이지 −30. 꽃잎 칼 기둥 셋이 22초 동안 선다. 나는 꽃잎에 섞여 다른 자리로.' } });

// ───────── 우노하나 · 칼이 녹아 된 초록빛 큰 가오리 ─────────
K.hero('unohana', { solo: MUTE, arch: 'heal', c: ['#7ae8b0', '#1a3a3a', '#f0fff8'],
  base: { name: '미나즈키', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.4, 0.8, 1.2],
    eff: [{ t: 'heal', m: 0.3 }, { t: 'buff', s: 'shd', m: 0.9, dur: 12 }, E({ t: 'heal', m: 0.3 }, 1), E({ t: 'cleanse' }, 1), E({ t: 'heal', m: 0.3 }, 2)],
    desc: '칼을 내밀면 칼이 녹아 초록빛 큰 가오리가 된다. 가오리가 아군 위를 낮게 날며 날개로 덮었다가 걷어 내면 모든 아군에게 보호막, 나쁜 효과가 씻기고, 상처가 세 번에 나눠 아문다.' },
  aw: { name: '웃는 얼굴', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.5, 1.0, 1.5],
    eff: [{ t: 'heal', m: 0.43 }, { t: 'buff', s: 'shd', m: 1.3, dur: 14 }, { t: 'wState', s: 'uh_wing', dur: 1.6, cut: 0.5 }, E({ t: 'heal', m: 0.43 }, 1), E({ t: 'cleanse' }, 1), E({ t: 'heal', m: 0.44 }, 2), E({ t: 'gauge', v: 20 }, 2)],
    desc: '가오리가 아군 위에 머문다. 모든 아군에게 큰 보호막과 나쁜 효과 풀기, 상처가 세 번에 나눠 크게 아물고 게이지 +20. 가오리가 덮는 1.6초 동안 아군이 받는 피해 절반.' } });

// ───────── 루키아 · 땅에 그린 하얀 원과 솟는 얼음 기둥 ─────────
K.hero('rukia', { solo: MUTE, arch: 'field', c: ['#ffffff', '#5a8ad8', '#e8f4ff'],
  base: { name: '첫 번째 춤, 월백', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', fall: { delay: 0.5 }, beats: [0.14],
    eff: [{ t: 'dmg', m: 1.75, type: 'magic' }, { t: 'status', s: 'slow', dur: 9 }, { t: 'gauge', v: -25 }],
    zone: { dur: 5, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.2, type: 'magic' }] },
    desc: '흰 칼로 원을 그리듯 한 바퀴 돈다. 멀리 땅에 하얀 동그라미가 그려지고 그 위로 얼음 기둥이 솟았다가 부서진다. 둘레 2칸 마법 175%, 9초 둔화, 게이지 −25. 동그라미 안이 얼음판으로 5초 남아 2초마다 20%.' },
  aw: { name: '백하벌', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'frost', ic: 'gust', fall: { delay: 0.5 }, beats: [0.4],
    eff: [{ t: 'dmg', m: 2.35, type: 'magic' }, { t: 'status', s: 'slow', dur: 12 }, { t: 'gauge', v: -40 }, { t: 'knock', n: 1 }],
    zone: { dur: 6, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.25, type: 'magic' }] },
    desc: '하얀 동그라미 위로 얼음 기둥이 크게 솟는다. 둘레 2칸 마법 235%, 12초 둔화, 게이지 −40, 한 칸 밀어낸다. 얼음판 6초, 2초마다 25%.' } });

// ───────── 렌지 · 뱀처럼 늘어나 무는 마디 칼, 뼈 뱀의 입에서 주홍 빛 ─────────
K.hero('renji', { solo: MUTE, arch: 'snipe', c: ['#ff7a2a', '#5a1a0a', '#fff0d0'],
  base: { name: '짖어라, 자비마루', tg: 'dir', len: 4, fx: 'thrust', ic: 'skewer', beats: [0.25, 0.45, 0.85],
    eff: [{ t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3 }, E({ t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3 }, 1), E({ t: 'dmg', m: 1.45, vs: 'slow', vx: 1.3 }, 2), E({ t: 'knock', n: 1 }, 2), E({ t: 'gauge', v: -40 }, 2)],
    desc: '마디 칼을 휘두르면 칼이 뱀처럼 늘어나 앞 4칸을 두 번 물어뜯는다. 칼끝이 뼈 뱀 머리처럼 고개를 들고 입 안에 주홍 빛을 모았다가 쏜다. 둔화된 적에게 1.3배. 한 칸 밀어내고 게이지 −40.' },
  aw: { name: '비골대포', tg: 'dir', len: 5, fx: 'thrust', ic: 'skewer', beats: [0.25, 0.45, 1.0],
    eff: [{ t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3 }, E({ t: 'dmg', m: 0.75, vs: 'slow', vx: 1.3 }, 1), E({ t: 'dmg', m: 2.3, vs: 'slow', vx: 1.3 }, 2), E({ t: 'knock', n: 1 }, 2), E({ t: 'gauge', v: -50 }, 2), E({ t: 'status', s: 'mark', dur: 10, p: 25 }, 2)],
    desc: '앞 5칸을 두 번 물고, 0.5초 모아 뼈 뱀의 입에서 굵은 주홍 빛을 쏜다. 둔화된 적에게 1.3배. 밀어내고 게이지 −50, 표식.' } });

// ───────── 야마모토 · 칼끝에서 퍼지는 불 고리 ─────────
K.hero('yamamoto', { solo: MUTE, arch: 'sweep', c: ['#ff6a1a', '#3a1a0a', '#ffe0a0'],
  base: { name: '유인약화', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.55, 0.95, 1.35],
    eff: [{ t: 'dmg', m: 0.55, type: 'magic' }, E({ t: 'dmg', m: 0.55, type: 'magic' }, 1), E({ t: 'knock', n: 1 }, 1), E({ t: 'dmg', m: 0.95, type: 'magic' }, 2), E({ t: 'knock', n: 1 }, 2), E({ t: 'buff', s: 'def', p: -25, dur: 8 }, 2)],
    desc: '지팡이 속 칼을 천천히 뽑는다. 칼끝에서 불길이 일어 둘레 3칸으로 고리처럼 세 번 퍼지고, 고리가 지날 때마다 땅이 그을린다. 두 칸 밀어내고 방어 −25% (8초).' },
  aw: { name: '잔화의 태도', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.5, 0.9, 1.5],
    eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, E({ t: 'dmg', m: 0.85, type: 'magic' }, 1), E({ t: 'dmg', m: 1.0, type: 'magic' }, 2), E({ t: 'knock', n: 2 }, 2), E({ t: 'buff', s: 'def', p: -30, dur: 10 }, 2), E({ t: 'gauge', v: -30 }, 2)],
    desc: '불 고리가 두 번 퍼진 뒤 거꾸로 빨려 들며 한 번 더 태운다. 두 칸 밀어내고 방어 −30% (10초), 게이지 −30.' } });

// ───────── 네이머 · 창을 꽂은 자리의 푸른 소용돌이와 물기둥 ─────────
K.hero('namor', { solo: MUTE, arch: 'gather', c: ['#3a9aff', '#0a2a4a', '#e0f4ff'],
  base: { name: '바다의 분노', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 0.95 }, { t: 'wPullTo', r: 3, n: 1 }, E({ t: 'dmg', m: 1.15 }, 1), E({ t: 'status', s: 'wet', dur: 10 }, 1), E({ t: 'knock', n: 1 }, 1)],
    desc: '창을 땅에 꽂으면 둘레가 푸른 물로 바뀌어 소용돌이친다. 둘레 3칸 적이 물살에 한 칸 끌려 들어오고, 가운데에서 물기둥이 두 번 솟구쳐 하늘로 던진다. 10초 젖음, 마지막에 한 칸 밀어낸다.' },
  aw: { name: '탈로칸이 일어선다', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.5, 1.0, 1.5],
    eff: [{ t: 'dmg', m: 0.75 }, { t: 'wPullTo', r: 3, n: 2 }, E({ t: 'dmg', m: 0.75 }, 1), E({ t: 'dmg', m: 1.4 }, 2), E({ t: 'status', s: 'wet', dur: 14 }, 2), E({ t: 'status', s: 'slow', dur: 7 }, 2), E({ t: 'knock', n: 2 }, 2)],
    desc: '소용돌이가 더 커져 둘레 3칸 적을 두 칸 끌어들인다. 물기둥 두 번에 물 고리가 퍼진다. 14초 젖음, 7초 둔화, 두 칸 밀어낸다.' } });

// ───────── 네이모라 · 창처럼 내리꽂히는 물기둥 ─────────
K.hero('namora', { solo: MUTE, arch: 'fall', c: ['#5ad0e8', '#0a3a4a', '#e8fcff'],
  base: { name: '물기둥 던지기', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.3],
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'wet', dur: 10 }, { t: 'status', s: 'slow', dur: 6 }],
    desc: '물속에서 솟구치며 두 손에 물을 모아 긴 물기둥을 만든다. 겨눈 땅에 물방울 그림자가 떨어지고, 0.5초 뒤 물기둥이 창처럼 내리꽂혀 둘레 2칸에 220%, 10초 젖음, 6초 둔화.' },
  aw: { name: '깊은 바다의 부름', tg: 'tile', rng: [1, 5], area: 'r2', fx: 'water', ic: 'wave', fall: { delay: 0.5 }, beats: [0.3, 0.6, 0.9],
    eff: [{ t: 'dmg', m: 1.15 }, { t: 'status', s: 'wet', dur: 14 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'status', s: 'slow', dur: 8 }, 1), E({ t: 'dmg', m: 1.1 }, 2), E({ t: 'gauge', v: -30 }, 2)],
    zone: { dur: 5, every: 1, to: 'foe', eff: [{ t: 'status', s: 'wet', dur: 3 }] },
    desc: '물기둥이 세 번 내리꽂혀 둘레 2칸에 모두 290%, 14초 젖음, 8초 둔화, 게이지 −30. 물웅덩이가 5초 남아 들어온 적을 적신다.' } });

// ───────── 음바쿠 · 가슴을 두드리는 호통과 나무 봉 ─────────
K.hero('mbaku', { solo: MUTE, arch: 'hymn', c: ['#c8a060', '#2a1a0a', '#fff4d8'],
  base: { name: '고릴라 호통', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 1.0 }, { t: 'wState', s: 'mb_guard', dur: 6, cut: 0.1, to: 'ally', r: 3 }, E({ t: 'dmg', m: 1.25 }, 1), E({ t: 'knock', n: 2 }, 1), E({ t: 'gauge', v: -30 }, 1)],
    desc: '나무 봉을 들고 두 주먹으로 가슴을 두드린다. 큰 호통에 둘레 2칸 공기가 물결처럼 떨리고, 봉을 내리쳐 적을 두 칸 밀어낸다 (게이지 −30). 둘레 3칸 아군 머리 위에 주먹 빛이 떠올라 6초 동안 받는 피해 −10%.' },
  aw: { name: '산이 대답한다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.35, 0.6, 1.0],
    eff: [{ t: 'dmg', m: 0.8 }, { t: 'wState', s: 'mb_guard', dur: 8, cut: 0.15, to: 'ally', r: 3 }, E({ t: 'dmg', m: 0.8 }, 1), E({ t: 'dmg', m: 1.5 }, 2), E({ t: 'knock', n: 2 }, 2), E({ t: 'gauge', v: -45 }, 2), E({ t: 'gauge', v: 25, to: 'ally', r: 3 }, 2)],
    desc: '호통이 두 번 산을 울리고 봉을 내리친다. 둘레 2칸 적을 두 칸 밀어내고 게이지 −45. 둘레 3칸 아군 게이지 +25, 8초 동안 받는 피해 −15%.' } });

// ───────── 슈리 · 손등 장치의 보랏빛과 하늘에 뜬 둥근 포대 ─────────
K.pet('sh_drone', { name: '비행 포대', base: 'm_archer', sprite: 'sk2_sh_drone', size: 1.5, rise: 'sh_rise', still: true, hp: 0.5, over: { rng: [1, 4], mt: 'fly' }, bare: true, c: ['#b06aff', '#14141e', '#e8d8ff'] });
K.hero('shuri', { solo: MUTE, arch: 'turret', c: ['#b06aff', '#14141e', '#e8d8ff'],
  base: { name: '손등 대포', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.4, 0.75],
    eff: [{ t: 'dmg', m: 0.75 }, E({ t: 'dmg', m: 0.9 }, 1), E({ t: 'buff', s: 'def', p: -20, dur: 8 }, 1), E({ t: 'gauge', v: 20, to: 'ally', r: 2 }, 1), E({ t: 'wPet', pet: 'sh_drone', n: 2, dur: 12, k: 0.6, ka: 0.6, kh: 0.6, kd: 0.8 }, 1)],
    desc: '두 손을 들면 손등의 장치가 열려 보랏빛을 직선 5칸으로 두 번 쏜다. 방어 −20% (8초). 등 뒤에서 작은 둥근 포대 둘이 떠올라 12초 동안 가까운 적을 쏜다. 둘레 2칸 아군 게이지 +20.' },
  aw: { name: '와칸다여 영원히', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.35, 0.65, 0.95, 1.3],
    eff: [{ t: 'dmg', m: 0.5 }, E({ t: 'dmg', m: 0.5 }, 1), E({ t: 'dmg', m: 0.5 }, 2), E({ t: 'dmg', m: 1.0 }, 3), E({ t: 'buff', s: 'def', p: -25, dur: 10 }, 3), E({ t: 'gauge', v: 30, to: 'ally', r: 3 }, 3), E({ t: 'wPet', pet: 'sh_drone', n: 3, dur: 14, k: 0.6, ka: 0.4, kh: 0.6, kd: 0.8 }, 3)],
    desc: '보랏빛을 세 번 쏘고 두 손의 빛을 겹쳐 한 번 더 크게 쏜다. 방어 −25% (10초). 비행 포대 셋이 14초 동안 쏜다. 둘레 3칸 아군 게이지 +30.' } });

// ───────── 아투마 · 땅이 물결처럼 갈라지고 솟구치는 고래 (지나가는 것이라 박자와 그림으로) ─────────
K.hero('attuma', { solo: MUTE, arch: 'beast', c: ['#2a5a8a', '#0a1a2a', '#e8f0f8'],
  base: { name: '바다 밑의 돌격', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.35, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.65 }, E({ t: 'dmg', m: 0.65 }, 1), E({ t: 'dmg', m: 1.0 }, 2), E({ t: 'status', s: 'wet', dur: 10 }, 2), E({ t: 'knock', n: 1 }, 2)],
    desc: '큰 무기를 휘둘러 물살을 일으키며 둘레 3칸을 두 번 휘돌린다. 땅이 물결처럼 갈라지고 검푸른 큰 고래가 등을 드러내며 솟구쳐 지나간다. 10초 젖음, 한 칸 밀어낸다.' },
  aw: { name: '고래 떼의 돌격', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.3, 0.6, 0.95, 1.2, 1.45],
    eff: [{ t: 'dmg', m: 0.65 }, E({ t: 'dmg', m: 0.65 }, 1), E({ t: 'dmg', m: 0.65 }, 2), E({ t: 'dmg', m: 0.65 }, 3), E({ t: 'dmg', m: 0.75 }, 4), E({ t: 'status', s: 'wet', dur: 14 }, 4), E({ t: 'status', s: 'slow', dur: 7 }, 4), E({ t: 'knock', n: 2 }, 4)],
    desc: '두 번 휘돌린 뒤 고래 셋이 차례로 솟구쳐 지나간다. 14초 젖음, 7초 둔화, 두 칸 밀어낸다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot, line = A.line;
  // 얼음 용: 반투명 하늘빛 긴 몸이 S 자로 휘고, 안쪽이 하얗게 빛난다
  A.add('sk2_hg_dragon', { g: 'pet', rim: '#9ad8ff', glow: function (g) { A.halo(g, 32, 34, 24, '#9ad8ff', 0.3); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([14, 58, 32, 52, 50, 58, 32, 61]), '#cfeeff', 1, 0.5); return; }
    var w = step === 1 ? 3 : step === 2 ? -3 : 0, up = pose === 'atk' ? -4 : 0;
    g.save(); g.globalAlpha = 0.85;
    P(g, B([8, 44 + w, 16, 36 - w, 26, 42 + w, 36, 30 - w, 46, 34, 52, 24 + up, 46, 40, 36, 38 - w, 26, 50 + w, 16, 44 - w, 10, 50]), '#7ac0f0', 1.4, 0.6);      // 휜 몸
    P(g, B([14, 44 + w, 24, 44 + w, 34, 34 - w, 44, 36]), '#ffffff', 0, 0.5);
    P(g, B([46, 22 + up, 56, 18 + up, 62, 24 + up, 54, 30 + up, 46, 30 + up]), '#9ad8ff', 1.2, 0.6);      // 머리
    P(g, V([50, 20 + up, 48, 10 + up, 53, 18 + up]), '#e8f8ff', 0.6, 0.3); P(g, V([54, 19 + up, 56, 9 + up, 57, 18 + up]), '#e8f8ff', 0.6, 0.3);      // 얼음 뿔
    dot(g, 56, 23 + up, 1.2, '#1a3a5a');
    P(g, V([6, 48, 2, 44, 4, 52, 0, 56, 8, 52]), '#e8f8ff', 0.6, 0.3);      // 꼬리 끝 결정
    if (pose === 'atk') P(g, V([62, 26, 70, 22, 70, 30]), '#ffffff', 0, 0.3);
    g.restore();
  } });
  // 꽃잎 칼 기둥: 땅에 꽂힌 가는 칼 꼴 기둥과 그 둘레를 도는 분홍 꽃잎
  A.add('sk2_bk_pillar', { g: 'pet', rim: '#ffb0c8', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([26, 58, 32, 55, 38, 58, 32, 60]), '#ffb0c8', 0.6, 0.3); return; }
    P(g, V([29, 58, 35, 58, 34, 22, 32, 12, 30, 22]), '#dfe0ea', 1.2, 0.6); line(g, [32, 54, 32, 20], '#ffffff', 0.8); P(g, V([26, 30, 38, 30, 38, 33, 26, 33]), '#3a2a3a', 0.6, 0.3);
    for (var i = 0; i < 6; i++) { var an = i * Math.PI / 3 + step * 0.5 + (pose === 'atk' ? 0.8 : 0), px = 32 + Math.cos(an) * 12, py = 34 + Math.sin(an) * 5 - i * 2; P(g, B([px - 2, py, px, py - 2, px + 2, py, px, py + 2]), '#ffb0c8', 0, 0.2); }
  } });
  // 비행 포대: 손바닥만 한 둥근 장치, 보랏빛 줄무늬. 아래로 빛을 쏜다
  A.add('sk2_sh_drone', { g: 'pet', rim: '#b06aff', draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([24, 58, 32, 55, 40, 58, 32, 60]), '#14141e', 0.6, 0.3); return; }
    var bob = step === 1 ? -2 : step === 2 ? 1 : 0, cy = 26 + bob;
    P(g, B([20, cy, 32, cy - 8, 44, cy, 32, cy + 6]), '#14141e', 1.2, 0.6); P(g, V([22, cy, 42, cy, 40, cy + 2, 24, cy + 2]), '#b06aff', 0, 0.3);
    dot(g, 32, cy + 3, 2.2, pose === 'atk' ? '#ffffff' : '#e8d8ff');
    if (pose === 'atk') P(g, V([30, cy + 5, 34, cy + 5, 36, 58, 28, 58]), '#d8b8ff', 0, 0.2);
    P(g, B([26, 58, 32, 56, 38, 58, 32, 60]), '#000000', 0, 0.1);      // 땅에 진 그림자
  } });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, PI2 = PI * 2;
function ob(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI2); g.fill(); }
function poly(g, P, c) { g.fillStyle = c; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fill(); }
function fr(g, x, y, an, fn) { g.save(); g.translate(x, y); g.rotate(an); fn(); g.restore(); }
function stroke(g, c, w, P) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
function ring(g, x, y, R, c, w) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, Math.max(0.1, R), Math.max(0.1, R * 0.5), 0, 0, PI2); g.stroke(); }
// 판이 끝나면 남은 그림도 그리지 않는다 (t_impactend)
function kind(n, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx, ty]); }, n || 6); return o; }
function burstAll(c, cols, n) { c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, cols, c.lite ? Math.max(1, n >> 1) : n, { spd: 50, up: 24, life: 0.4 }); }, 8); }

// ───────── 이치고 · 초승달 칼바람과 흰 가면 ─────────
// 8.9.30 잔손질: 발밑에서 치솟는 기운과 칼길이 날 길(범위) → 엇갈려 기운 초승달이 하나씩 날며 땅에 칼자국을 남긴다 → 칼끝에 기운을 모은다
//   → 큰 초승달 (각성은 검은 두 줄이 엇갈린다) 이 길 끝에서 화면 위까지 솟는다 → 칼자국의 빛과 기운이 천천히 잦아든다.
//   길잡이(a): n 맞은 박자 수 · at[] 그 시각 · ang 방향 · end 끝난 시각 · cancel 끊김
var IC = { w: { g: '#3a8aff', o: '#2a7aff', b: '#e4f3ff', e: '#ffffff', k: '#0a1430' }, d: { g: '#ff2a1a', o: '#e0181a', b: '#07070b', e: '#ff9a8a', k: '#050508' } };
function icSay(g, G, x, y, s, T, el, dur, calm) {      // 머리 위의 한마디 (말풍선)
  var a = Math.min(1, el / 0.06, (dur - el) / 0.22), k = calm ? 1 : G.back(u01(el / 0.18)), w;
  g.save(); g.globalAlpha *= Math.max(0, a); g.translate(x - s * 12, y - 40); g.scale(k, k);
  g.font = '700 8.5px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; w = g.measureText(T).width + 11;
  g.fillStyle = '#0a0a0e'; g.beginPath(); g.moveTo(-w / 2 - 1.2, -9.2); g.lineTo(w / 2 + 1.2, -9.2); g.lineTo(w / 2 + 1.2, 7.2); g.lineTo(3.4 * s + 3, 7.2); g.lineTo(-1 * s, 13.4); g.lineTo(3.4 * s - 4.6, 7.2); g.lineTo(-w / 2 - 1.2, 7.2); g.closePath(); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-w / 2, -8); g.lineTo(w / 2, -8); g.lineTo(w / 2, 6); g.lineTo(3.4 * s + 1.8, 6); g.lineTo(-0.6 * s, 11); g.lineTo(3.4 * s - 3.4, 6); g.lineTo(-w / 2, 6); g.closePath(); g.fill();
  g.fillStyle = '#0a0a0e'; g.fillText(T, 0, -0.6); g.restore();
}
function icLick(g, x, y, w, h, t, k, c1, c2) {      // 기운의 불혀 (더하는 겹 안에서 부른다)
  var j, hh, sw;
  for (j = 0; j < 2; j++) { hh = h * (j ? 0.62 : 1) * (0.7 + 0.3 * Math.abs(sin(t * (5 + k % 3) + k * 1.9 + j))); sw = sin(t * 6 + k * 2.3 + j) * w * 0.5;
    g.fillStyle = j ? c2 : c1; g.beginPath(); g.moveTo(x - w * (j ? 0.55 : 1), y); g.quadraticCurveTo(x - w * 0.7 + sw * 0.4, y - hh * 0.55, x + sw, y - hh); g.quadraticCurveTo(x + w * 0.7 + sw * 0.4, y - hh * 0.55, x + w * (j ? 0.55 : 1), y); g.fill(); }
}
// 초승달 한 장 (오른쪽으로 볼록하다. H 는 반 높이): 바깥 빛깔 테 · 몸 · 앞날의 밝은 줄
function icCres(g, H, C) {
  var n = 16, i, t, pass, A, B;
  for (pass = -1; pass < 2; pass++) {
    A = H * (pass > 0 ? 0.44 : pass ? 0.62 : 0.56); B = H * (pass > 0 ? 0.2 : pass ? 0.09 : 0.13); g.fillStyle = pass > 0 ? C.b : pass ? C.k : C.o; g.beginPath(); if (pass < 0) { g.save(); g.globalAlpha *= 0.7; g.translate(-H * 0.03, 0); }
    for (i = 0; i <= n; i++) { t = i / n * 2 - 1; g[i ? 'lineTo' : 'moveTo'](A * (1 - t * t), t * H * (pass > 0 ? 1 : pass ? 1.12 : 1.07)); }
    for (i = n; i >= 0; i--) { t = i / n * 2 - 1; g.lineTo(B * Math.pow(1 - t * t, 1.5) - (pass > 0 ? 0 : H * 0.05), t * H * (pass > 0 ? 1 : pass ? 1.12 : 1.07)); }
    g.closePath(); g.fill(); if (pass < 0) g.restore();
  }
  g.strokeStyle = C.e; g.lineWidth = Math.max(0.8, H * 0.045); g.lineCap = 'round'; g.beginPath(); for (i = 1; i < n; i++) { t = i / n * 2 - 1; g[i > 1 ? 'lineTo' : 'moveTo'](H * 0.4 * (1 - t * t), t * H * 0.96); } g.stroke();
}
// 바닥: 칼길이 날 길의 그늘과 가장자리 빛, 발밑의 금. 박자마다 칼자국이 하나씩 파이고, 끝나면 함께 빛났다가 잦아든다
kind('ic_lane', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var C = IC[p.dark ? 'd' : 'w'], el = f * p.dur, now = V.gclk, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 1) / 1), t = G.t(V, time), L = p.len * 16 + 8, k = G.out(el / 0.28), i, lit;
  g.save(); g.globalAlpha *= fade;
  G.crack(g, x, y - 2, 10 + 10 * k, 5, 0.8 * k, C.g);
  fr(g, x, y + 1, a.ang, function () {
    for (i = 0; i < 4; i++) G.soft(g, L * k * (i + 0.5) / 4, 0, 24, C.k, 0.42 * u01(el / 0.2), 0.6);
    G.streak(g, L * k, -12, 6, -12, 0.9, C.g, 0.5 * (end ? 1 - u01(ue / 1) : 1)); G.streak(g, L * k, 12, 6, 12, 0.9, C.g, 0.5 * (end ? 1 - u01(ue / 1) : 1));
    for (i = 0; i < a.n; i++) {      // 칼자국: 어두운 홈 위에 식어 가는 빛
      var age = now - a.at[i], off = [-5, 5, -1.5, 2.5, 0][i % 5], fin = end && i === a.n - 1, gl = G.out(age / 0.3) * L;
      lit = end ? 1 - u01(ue / 1.7) : 0.35 + 0.65 * (1 - u01(age * 1.6));
      g.save(); g.strokeStyle = '#08060a'; g.globalAlpha *= 0.8; g.lineWidth = fin ? 4.4 : 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(8, off); g.lineTo(gl, off * 0.6); g.stroke(); g.restore();
      G.streak(g, gl, off * 0.6, 8, off, fin ? 2.6 : 1.6, C.g, lit); if (p.dark) G.streak(g, gl, off * 0.6, 8, off, 0.7, '#ffffff', lit * 0.7);
    }
  });
  if (a.n && !V.lite) { lit = end ? 1 - u01(ue / 1.7) : 0.7; G.embers(g, x + cos(a.ang) * L * 0.5, y + 6 + sin(a.ang) * L * 0.5, Math.abs(cos(a.ang)) * L + 24, 44, t, 11, p.dark ? C.g : C.o, 12, lit); }      // 칼자국에서 오르는 기운
  g.restore();
} });
// 쓰는 이의 기운: 발밑에서 치솟는 불혀와 빛기둥, 떠오르는 잔돌. 마지막 한 방 앞에는 머리 위 칼끝에 기운이 모인다
kind('ic_aura', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G, u = V.vu[p.tid]; if (!G || a.cancel || !u || u.gone || u.dying >= 0) return;
  var C = IC[p.dark ? 'd' : 'w'], o = at(V, p), x = o[0], y = o[1] + 6, el = f * p.dur, now = V.gclk, end = a.end != null, t = G.t(V, time), al = Math.min(1, el / 0.1) * (1 - u01((el - p.dur + 0.7) / 0.7)), i, q;
  if (p.dark) G.soft(g, x, y - 12, 22, '#050508', 0.5 * al);
  if (el < 0.4) { q = el / 0.4; G.pillar(g, x, y, 11, 70 * G.back(q * 1.4) * (1 - q * 0.5), C.g, 1 - q); G.ring(g, x, y, 6 + 34 * G.out(q), C.e, (1 - q) * 0.8, { w: 1.6 });
    if (!V.lite) G.debris(g, x, y - 2, q, 4, '#6a6470', { n: 7, r: 22, h: 30, s: 2.2 }); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * 0.5;
  for (i = 0; i < (V.lite ? 3 : 6); i++) icLick(g, x + (i / 5 - 0.5) * 24, y + 2 - 3 * sin(i * 2.1), 3.4, (12 + 12 * hs(i, 3)) * (1 + 0.4 * sin(t * 3 + i)) * (i === 2 || i === 3 ? 0.55 : 1), t, i, C.g, p.dark ? '#ff8a6a' : C.o);
  g.restore();
  if (!V.lite) G.embers(g, x, y, 26, 50, t * 1.6, 7, p.dark ? C.g : C.o, 8, al);
  if (p.say && el < p.say) { g.save(); icSay(g, G, x, o[1], p.s, '벤다!', el, p.say, V.calmN); g.restore(); }
  if (a.g0 != null && !end) {      // 모으기
    q = G.io(u01((now - a.g0) / a.gap)); var tx = x + p.s * 5, ty = y - 34 - 5 * q;
    G.lines(g, tx, ty, 8 + 40 * (1 - q), 18 + 60 * (1 - q), 14, 3, C.e, 0.25 + 0.6 * q, 1);
    if (p.dark) G.soft(g, tx, ty, 6 + 8 * q, '#050508', 0.8); G.orb(g, tx, ty, 2.5 + 7 * q, C.g, 0.6 + 0.4 * q);
    if (q > 0.75) G.flare(g, tx, ty, 12 + 40 * (q - 0.75), '#ffffff', (q - 0.75) / 0.25, 0.3);
  }
} });
// 날아가는 초승달 칼바람: 박자마다 기운 각도가 다르다. 뒤에는 바람 줄기, 아래에는 쓸리는 먼지. fin 이면 크다 (각성의 마지막은 두 장이 엇갈린다)
kind('ic_moon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = IC[p.dark ? 'd' : 'w'], L = p.len * 16 + (p.fin ? 10 : 0), k = G.out(u01(f / 0.55)), d = 10 + k * (L - 10), al = 1 - u01((f - 0.6) / 0.4), H = p.fin ? 36 : 24, i, m;
  fr(g, x, y - 10, p.a, function () {
    if (!V.lite) G.puff(g, d - 14, 12, u01(f * 1.4), p.i + 2, '#cfc8d8', 0.35 * al, { n: 4, r: 14, s: 5, rise: 3, flat: 1 });
    for (i = 0; i < (V.lite ? 2 : 4); i++) { var oy = (hs(i, p.i + 3) - 0.5) * H * 1.7, ln = 22 + 26 * hs(i, 5); G.streak(g, d - 8 - ln * (0.4 + 0.6 * k), oy, d - 4, oy * 0.8, p.fin ? 1.6 : 1, C.g, 0.4 * al); }
    G.glow(g, d, 0, H * 1.3, C.g, 0.4 * al);
    for (m = 0; m < (p.cross ? 2 : 1); m++) { g.save(); g.globalAlpha *= al; g.translate(d, 0); g.rotate(p.cross ? (m ? 0.62 : -0.62) : p.tilt); g.scale(1 + 0.25 * (1 - k), 1); icCres(g, H * (0.55 + 0.45 * Math.min(1, f * 6)), C); g.restore(); }
    if (f < 0.6) { G.flare(g, d + H * 0.4, 0, H * 0.7, p.dark ? C.e : '#ffffff', 0.9 * (1 - f / 0.6), f * 9); if (!V.lite) G.sparks(g, d, 0, f / 0.6, p.i + 7, p.dark ? C.g : C.o, { n: p.fin ? 12 : 7, r: H * 1.4, up: 0, grav: 0, len: 7 }); }
  });
} });
// 베인 자리들 (한 조각이 모두 그린다): 어긋난 칼금과 섬광
kind('ic_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, C = IC[p.dark ? 'd' : 'w'], P = p.pts, j, r = p.fin ? 17 : 8; if (!G) return;
  for (j = 0; j < P.length; j++) { var px = x + P[j][0] * 16, py = y + P[j][1] * 16 - 10, an = p.a + PI / 2 + p.tilt + (j % 2 ? 0.3 : -0.3), ca = cos(an) * r * 1.3, sa = sin(an) * r * 1.3;
    G.glow(g, px, py, r * (0.8 + f), C.g, (1 - f) * 0.5);
    if (p.fin) { G.ring(g, px, py + 10, r * (0.3 + G.out(f)), C.g, (1 - f) * (1 - f), { w: 2 }); if (f < 0.4) G.flare(g, px, py, r * (0.6 + f * 0.6), '#ffffff', (1 - f / 0.4) * 0.8, 0.4); }
    if (f < 0.75) { if (p.dark) G.streak(g, px - ca, py - sa, px + ca, py + sa, p.fin ? 3.2 : 2.2, C.g, 1 - f / 0.75); G.streak(g, px - ca, py - sa, px + ca, py + sa, p.fin ? 2 : 1.3, '#ffffff', 1 - f / 0.75); } }
} });
// 끝내기: 길 끝에서 화면 위까지 솟는 큰 초승달 (달의 이빨). 각성은 검은 달에 붉은 번개가 감긴다. 솟은 뒤 천천히 가늘어진다
kind('ic_fang', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = IC[p.dark ? 'd' : 'w'], el = f * p.dur, t = G.t(V, time), top = Math.max(130, y + 6 - (V.cam.y - 24)), grow = G.back(el / 0.2), al = 1 - u01((el - 0.55) / 0.6), thin = 1 - 0.55 * u01((el - 0.5) / 0.65), s = cos(p.a) < -0.01 ? -1 : 1, i, q;
  if (el < 0.14) G.glow(g, x, y - 10, 70, '#ffffff', (1 - el / 0.14) * 0.75);
  if (al > 0) {
    G.pillar(g, x, y + 6, 20 * thin, top * grow, C.g, al * 0.8);
    g.save(); g.globalAlpha *= al; g.translate(x - s * top * 0.1 * thin, y + 6 - top * grow * 0.5); g.scale(s * thin, grow); icCres(g, top * 0.5, C); g.restore();
    if (!p.dark) G.pillar(g, x, y + 6, 6 * thin, top * grow * 0.94, '#ffffff', al * 0.7);
    else if (!V.calmN) for (i = 0; i < (V.lite ? 2 : 4); i++) { q = Math.floor(t * 14) + i * 5; G.bolt(g, x + (hs(i, q) - 0.5) * 30, y + 6 - top * grow * (0.15 + 0.2 * i), x + (hs(i, q + 1) - 0.5) * 44, y + 6 - top * grow * (0.38 + 0.2 * i), C.g, al, q, { jit: 6, w: 1.4, fork: 1 }); }
  }
  if (el < 0.75) { q = el / 0.75; G.ring(g, x, y + 5, 10 + 66 * G.out(q), '#ffffff', (1 - q) * (1 - q), { w: 3.6 * (1 - q) + 0.6 }); if (el > 0.08) G.ring(g, x, y + 5, 8 + 50 * G.out((el - 0.08) / 0.67), C.g, (1 - q) * 0.8, { w: 2.2 }); }
  if (!V.lite) { if (el < 0.9) { G.sparks(g, x, y - 8, el / 0.9, 5, p.dark ? C.g : C.o, { n: 16, r: 52, up: 1.1, len: 9 }); G.debris(g, x, y + 4, el / 0.9, 8, '#5a5460', { n: 10, r: 40, h: 28, s: 2.8 }); }
    G.embers(g, x, y + 8, 60, 130, t * 2.2, 17, p.dark ? C.g : C.o, 14, Math.min(1, el * 6) * (1 - u01((el - 0.9) / 0.9))); }
  q = u01((el - 0.1) / (p.dur - 0.1)); if (q > 0) { g.save(); g.globalAlpha *= 0.55 * (1 - Math.pow(q, 2.2)); for (i = 0; i < 5; i++) { var an = hs(i, 31) * PI2, dd = 18 * (1 - Math.pow(1 - q, 3)) * (0.5 + 0.5 * hs(i, 32)), r = 6 + 6 * q + 3 * hs(i, 33), cx = x + cos(an) * dd, cy = y + 4 + sin(an) * dd * 0.42 - 12 * q * hs(i, 34); ob(g, cx, cy + r * 0.2, r * 1.06, r * 0.9, p.dark ? '#2a2228' : '#8a8494'); ob(g, cx, cy, r, r * 0.84, p.dark ? '#4a4048' : '#c4c0cc'); ob(g, cx - r * 0.22, cy - r * 0.26, r * 0.6, r * 0.46, p.dark ? '#7a6e78' : '#eceaf2'); } g.restore(); }      // 천천히 걷히는 먼지
} });
kind('ic_edge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신하는 동안: 얼굴 한쪽의 흰 가면 조각, 칼에 감긴 검붉은 기운, 발밑의 붉은 빛
  var o = at(V, p), a = env(f, 0.03, 0.06), G = K.G, t = V.calmN ? 0 : time, i; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.pool(g, o[0], o[1] + 4, 16 + 2 * sin(t * 5), '#ff2a1a', 0.45);
  ob(g, o[0] - 2, o[1] - 12, 3.2, 3.6, '#0a0a0e'); ob(g, o[0] - 2, o[1] - 12, 2.5, 2.9, '#f4f0e4'); ob(g, o[0] - 2.7, o[1] - 13, 1.1, 1.3, '#ffffff');      // 얼굴 한쪽의 흰 판
  stroke(g, '#c01018', 0.7, [[o[0] - 3.8, o[1] - 13.4], [o[0] - 0.6, o[1] - 12.4]]); stroke(g, '#c01018', 0.7, [[o[0] - 3.8, o[1] - 11.4], [o[0] - 0.8, o[1] - 10.6]]);
  g.lineCap = 'round'; stroke(g, '#050508', 2.6, [[o[0] + 5, o[1] - 2], [o[0] + 13, o[1] - 17]]);
  G.streak(g, o[0] + 5, o[1] - 2, o[0] + 13, o[1] - 17, 0.8, '#ff2a1a', 0.5 + 0.25 * sin(t * 6));
  if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.6; for (i = 0; i < 3; i++) icLick(g, o[0] + 7 + i * 2.8, o[1] - 5 - i * 5, 2, 6 + 3 * hs(i, 2), t, i, '#e0181a', '#ff9a8a'); g.restore(); }
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('ichigo', big)];
  K.reg('ichigo', big, { motion: big ? '검은 칼바람이 맞물려 베기' : '초승달 칼바람으로 네 번 가르기',
    cast: function (c) {
      var B = start(c, big ? '#ff3a2a' : '#ffffff', 'back'), T = B[B.length - 1], a = c.ica = { n: 0, at: [], ang: c.ang }, s = c.dx < -0.01 ? -1 : 1;
      c.dim(T + 1.5).sfx('charge');
      c.fx('ic_lane', { x: c.ux, y: c.uy, a: a, len: S.len, dark: big, dur: T + 2.6 });
      if (c.u) c.fx('ic_aura', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, a: a, s: s, dark: big, say: c.lite ? 0 : Math.max(0.55, B[0] + 0.3), dur: T + 1.2 });
      c.boom('quakeHit').shake(0.16).light(c.ux, c.uy, 34, big ? '#ff2a1a' : '#5aa8ff', 0.6, 0.4);
      if (K.G) K.G.buzz(c, [24, 30, 24]);
    },
    beat: function (c, i, L) {
      var a = c.ica || (c.ica = { n: 0, at: [], ang: c.ang }), now = c.V.gclk, B = c.S.beats, x = c.ux, y = c.uy, P = pts(c, 8).map(function (q) { return [q[0] - x, q[1] - y]; }), tilt = [-0.5, 0.55, -0.2, 0.35][i % 4], ex = x + cos(a.ang) * (S.len - 0.6), ey = y + sin(a.ang) * (S.len - 0.6);
      a.n = i + 1; a.at[i] = now; if (L) a.end = now;
      if (L) c.fx('ic_fang', { x: ex, y: ey, a: a.ang, dark: big, d: 0.16, dur: big ? 2.1 : 1.9 });      // 끝내기의 큰 조각을 먼저 (초승달이 길 끝에 닿을 때 솟는다)
      c.fx('ic_moon', { x: x, y: y, a: a.ang, len: S.len, i: i, fin: L, cross: L && big, tilt: L ? 0 : tilt, dark: big, dur: L ? 0.55 : 0.46 });
      if (P.length) c.fx('ic_nick', { x: x, y: y, pts: P, a: a.ang, tilt: L ? 0 : tilt, fin: L, dark: big, dur: L ? 0.45 : 0.32 });
      c.sfx(L ? 'slam' : i % 2 ? 'swoosh' : 'slash').light(x + cos(a.ang) * 2.5, y + sin(a.ang) * 2.5, 40, big ? '#ff2a1a' : '#9ad8ff', 0.5, 0.25);
      if (!c.calm) c.pose('back', 0.16, 2);
      if (!L) {
        c.shake(0.14).stop(0.025); if (K.G) K.G.buzz(c, 24);
        if (i === B.length - 2) { a.g0 = now; a.gap = B[i + 1] - B[i]; c.sfx('charge'); if (K.G) K.G.buzz(c, [10, 50, 10, 50, 10]); }
        burstAll(c, big ? ['#0a0a0e', '#ff3a2a'] : ['#ffffff', '#9ad8ff'], 2);
        return;
      }
      c.shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(big ? '#ffd0c8' : '#ffffff', big ? 0.1 : 0.08);
      c.at(0.16, function (c2) { if (a.cancel) return; c2.boom('quakeHit').shake(big ? 0.45 : 0.32).light(ex, ey, 44, big ? '#ff2a1a' : '#bfe0ff', 0.8, 0.5); if (big) c2.wash('#3a0408', 0.12, 1).sfx('thunder'); if (K.G) K.G.buzz(c2, big ? [90, 40, 160, 40, 100] : [80, 40, 150]); });
      burstAll(c, big ? ['#0a0a0e', '#ff3a2a'] : ['#ffffff', '#9ad8ff'], 4);
      if (!c.calm) [0.45, 0.7].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.18 - 0.06 * j); }); });
    },
    cancel: function (c) { if (c.ica) c.ica.cancel = true; } });
});

// ───────── 요루이치 · 사방에서 나타나는 하얀 번개 ─────────
kind('yr_flash', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var o = at(V, p), an = p.side * PI / 2 + (p.big ? PI / 4 : 0), r = 14, sx = o[0] + cos(an) * r, sy = o[1] - 8 + sin(an) * r * 0.6, a = 1 - f, i;
  g.save(); g.globalAlpha = a * 0.6; ob(g, sx, sy - 6, 5, 9, '#3a1a5a'); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 1.4;
  for (i = 0; i < 3; i++) { var ex = sx + (hs(i, p.side + 2) - 0.5) * 18, ey = sy - 10 - hs(i, p.side) * 12; stroke(g, i ? '#ffd84a' : '#ffffff', 1.2, [[sx, sy - 6], [(sx + ex) / 2 + 3, (sy + ey) / 2], [ex, ey]]); }      // 등에서 피는 번개
  stroke(g, '#ffffff', 2.2 * (1 - f), [[sx, sy - 4], [o[0], o[1] - 8]]); g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('yoruichi', big, { motion: big ? '여덟 방향에서 번개로 치기' : '사방에서 번쩍 나타나 치기',
    cast: function (c) { start(c, '#ffffff', 'sink'); c.sfx('thunder'); },
    beat: function (c, i, L) { var self = this; c.hits(function (tx, ty, j, u) { c.fx('yr_flash', { x: tx, y: ty, tid: u && u.id, lx: tx, ly: ty, side: i % 4, big: big && i % 2, dur: 0.3 }); }, 4); c.sfx(L ? 'thunder' : 'punch').shake(L ? 0.24 : 0.08); if (L) burstAll(c, ['#ffffff', '#ffd84a'], 6); } });
});

// ───────── 히츠가야 · 칼끝에서 솟아 휘감는 얼음 용 ─────────
kind('hg_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼음 용이 솟는다: 서리 바람과 함께 천천히 나타난다
  var w = V.vu[p.uid], e = out(u01(f / 0.6)), a = 1 - u01((f - 0.5) / 0.5), i; if (w) w.alpha = Math.max(0.05, e);
  g.save(); for (i = 0; i < 9; i++) { var an = i * PI2 / 9 + f * 4; g.globalAlpha = a * 0.85; poly(g, [[x + cos(an) * (8 + e * 18) - 2, y + 4 + sin(an) * (4 + e * 8)], [x + cos(an) * (8 + e * 18), y - 6 - e * 10], [x + cos(an) * (8 + e * 18) + 2, y + 4 + sin(an) * (4 + e * 8)]], '#cfeeff'); } g.restore();
} });
kind('sh_rise', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 포대가 등 뒤에서 떠오른다: 보랏빛 고리 둘
  var w = V.vu[p.uid], e = out(u01(f / 0.5)), a = 1 - u01((f - 0.5) / 0.5); if (w) w.alpha = Math.max(0.05, e);
  g.save(); g.globalAlpha = a; ring(g, x, y - 20, 6 + e * 16, '#b06aff', 2); g.globalAlpha = a * 0.6; ring(g, x, y + 4, 4 + e * 12, '#e8d8ff', 1.4); g.restore();
} });
kind('hg_coil', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var P = [[x, y - 30]].concat(p.pts.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 - 6]; })), n = P.length - 1, head = out(u01(f / 0.7)) * n, a = f < 0.75 ? 1 : (1 - f) / 0.25, i, k;
  g.save(); for (k = 0; k < 18; k++) { var t = head - k * 0.1; if (t < 0) break; var j = Math.min(n - 1, Math.floor(t)), u = t - j, A2 = P[j], B2 = P[j + 1], px = A2[0] + (B2[0] - A2[0]) * u + sin(t * 5) * 6, py = A2[1] + (B2[1] - A2[1]) * u - 10 + cos(t * 5) * 4;
    g.globalAlpha = a * 0.8; ob(g, px, py, 10 - k * 0.5, 8 - k * 0.4, k ? '#7ac0f0' : '#cfeeff'); g.globalAlpha = a * 0.7; ob(g, px, py - 2, 5 - k * 0.25, 3, '#ffffff');
    if (!k) { poly(g, [[px - 4, py - 6], [px - 8, py - 18], [px - 1, py - 8]], '#e8f8ff'); poly(g, [[px + 2, py - 7], [px + 4, py - 19], [px + 6, py - 6]], '#e8f8ff'); ob(g, px + 5, py - 1, 1.6, 1.6, '#1a3a5a'); } }
  for (i = 1; i <= n; i++) if (head >= i) { g.globalAlpha = a * 0.7; poly(g, [[P[i][0] - 5, P[i][1] + 8], [P[i][0], P[i][1] - 12], [P[i][0] + 5, P[i][1] + 8]], '#cfeeff'); }      // 감아 굳은 얼음 기둥
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('hitsugaya', big, { motion: big ? '얼음 용 둘이 엇갈려 휘감기' : '칼끝의 얼음 용이 적을 휘감기',
    cast: function (c) { start(c, '#9ad8ff', 'rise'); c.sfx('frost'); },
    beat: function (c, i, L) { var P = pts(c, 4); if (!i && P.length) { c.fx('hg_coil', { x: c.ux, y: c.uy, pts: P, dur: 1.1 }); if (big) c.fx('hg_coil', { x: c.ux, y: c.uy, pts: P.slice().reverse(), dur: 1.2 }); } c.sfx(L ? 'iceBreak' : 'frost').shake(L ? 0.2 : 0.08); burstAll(c, ['#ffffff', '#9ad8ff'], 4); } });
});

// ───────── 뱌쿠야 · 칼날이 흩어진 분홍 꽃잎 ─────────
kind('bk_petals', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, n = p.lean ? 18 : 40, i, laps = p.laps;
  g.save(); for (i = 0; i < n; i++) { var q = f * laps + i / n, an = q * PI2, r = 20 + hs(i, 3) * 16 + sin(q * 7) * 4, px = x + cos(an) * r, py = y - 8 + sin(an) * r * 0.5 - hs(i, 5) * 10;
    g.globalAlpha = a * 0.9; fr(g, px, py, an + i, function () { poly(g, [[-2.4, 0], [0, -1.4], [2.4, 0], [0, 1.4]], i % 3 ? '#ffb0c8' : '#fff0f4'); }); }
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('byakuya', big, { motion: big ? '꽃잎 두 바퀴와 칼 기둥 셋' : '칼날을 꽃잎으로 흩어 기둥 세우기',
    cast: function (c) { var B = start(c, '#ffb0c8', 'sink'); c.sfx('wind'); c.fx('bk_petals', { x: c.ux, y: c.uy, laps: big ? 2 : 1.2, lean: c.lite, dur: B[B.length - 1] + 0.3 }); },
    beat: function (c, i, L) { c.sfx(L ? 'blink' : 'slash').shake(L ? 0.14 : 0.06); burstAll(c, ['#ffb0c8', '#fff0f4'], 3); } });
});

// ───────── 우노하나 · 아군 위를 낮게 나는 초록빛 큰 가오리 ─────────
kind('uh_ray', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = u01(f / 0.9), sx = p.fx0 + (p.fx1 - p.fx0) * e, sy = p.fy0 + (p.fy1 - p.fy0) * e - 26, a = env(f, 0.1, 0.15), fl = V.calmN ? 0 : sin(time * 5) * 5, W = p.big ? 40 : 32;
  g.save(); g.globalAlpha = a * 0.25; ob(g, sx, sy + 30, W, W * 0.3, '#1a3a3a');      // 땅에 진 큰 그림자
  g.globalAlpha = a * 0.85; poly(g, [[sx + 14, sy], [sx, sy - 6], [sx - W * 0.5, sy - 10 - fl], [sx - W, sy + 2 + fl], [sx - W * 0.4, sy + 6], [sx - 18, sy + 4], [sx - 34, sy + 3], [sx - 18, sy + 2], [sx - W * 0.4, sy - 2]], '#7ae8b0');
  poly(g, [[sx + 14, sy], [sx, sy + 6], [sx - W * 0.5, sy + 10 + fl], [sx - W, sy + 2 + fl], [sx - W * 0.4, sy + 4]], '#5ac890'); g.globalAlpha = a; ob(g, sx + 8, sy - 1, 1, 1, '#1a3a3a'); ob(g, sx + 8, sy + 1, 1, 1, '#1a3a3a');
  g.restore();
} });
kind('uh_wing', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = at(V, p), a = env(f, 0.1, 0.2); g.save(); g.globalAlpha = a * 0.4; ob(g, o[0], o[1] - 10, 12, 10, '#7ae8b0'); g.restore(); } });
[false, true].forEach(function (big) {
  K.reg('unohana', big, { motion: big ? '가오리가 머물며 아군을 덮기' : '칼이 녹은 가오리로 아군을 덮기',
    cast: function (c) { var B = start(c, '#7ae8b0', 'rise'); c.sfx('magic'); var xs = []; c.who(true, function (x, y) { xs.push(x); }, 8); var mn = Math.min.apply(null, xs.concat([c.ux - 2])), mx = Math.max.apply(null, xs.concat([c.ux + 2])); c.fx('uh_ray', { x: c.ux, y: c.uy, fx0: mn * 16 - 24, fx1: mx * 16 + 40, fy0: c.uy * 16, fy1: c.uy * 16, big: big, dur: B[B.length - 1] + 0.6 }); },
    beat: function (c, i, L) { c.sfx('heal'); c.who(true, function (x, y) { c.burst(x, y - 0.5, ['#7ae8b0', '#f0fff8'], c.lite ? 1 : 3, { spd: 10, up: 20, life: 0.6 }); }, 8); } });
});

// ───────── 루키아 · 땅에 그린 하얀 원과 솟는 얼음 기둥 ─────────
kind('rk_circle', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.05, 0.1), R = 38 * out(u01(f / 0.2)); g.save(); g.globalAlpha = a * 0.9; ring(g, x, y + 4, R, '#ffffff', 1.6); g.globalAlpha = a * 0.25; ob(g, x, y + 4, R, R * 0.5, '#e8f4ff'); g.restore(); } });
kind('rk_pillar', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(u01(f / 0.25)), br = u01((f - 0.45) / 0.4), a = 1 - u01((f - 0.7) / 0.3), H = (p.big ? 90 : 70) * up, W = p.big ? 20 : 15, i;
  g.save(); if (br <= 0) { g.globalAlpha = 0.8; poly(g, [[x - W, y + 4], [x - W * 0.6, y - H], [x + W * 0.6, y - H], [x + W, y + 4]], '#cfeeff'); g.globalAlpha = 0.9; poly(g, [[x - W * 0.3, y + 2], [x - W * 0.2, y - H], [x + W * 0.1, y - H], [x + W * 0.2, y + 2]], '#ffffff'); }
  else for (i = 0; i < (p.lean ? 6 : 14); i++) { var an = hs(i, 4) * PI2, r = br * (20 + hs(i, 6) * 30); g.globalAlpha = a; poly(g, [[x + cos(an) * r - 3, y - H * hs(i, 8) + sin(an) * r * 0.5 + br * 20], [x + cos(an) * r + 3, y - H * hs(i, 8) + sin(an) * r * 0.5 + br * 20 - 4], [x + cos(an) * r, y - H * hs(i, 8) + sin(an) * r * 0.5 + br * 20 + 4]], '#e8f8ff'); }      // 부서지는 얼음
  g.restore();
} });
kind('rk_ice', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.05, 0.15), i; g.save(); g.globalAlpha = a * 0.35; ob(g, x, y + 4, 38, 19, '#cfeeff'); g.globalAlpha = a * 0.5; for (i = 0; i < 5; i++) { var an = i * 1.3; stroke(g, '#ffffff', 0.8, [[x, y + 4], [x + cos(an) * 30, y + 4 + sin(an) * 15]]); } g.restore(); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('rukia', big)];
  K.reg('rukia', big, { motion: big ? '하얀 원 위로 큰 얼음 기둥 솟기' : '하얀 원을 그려 얼음 기둥 솟기',
    cast: function (c) { start(c, '#ffffff', 'back'); c.sfx('frost'); c.fx('rk_circle', { x: c.cx, y: c.cy, dur: S.fall.delay + S.beats[0] + 0.3 }); },
    beat: function (c) { c.fx('rk_pillar', { x: c.cx, y: c.cy, big: big, lean: c.lite, dur: 1.1 }); c.boom('iceBreak').shake(big ? 0.28 : 0.2); burstAll(c, ['#ffffff', '#cfeeff'], 4); },
    zone: function (c) { c.fx('rk_ice', { x: c.cx, y: c.cy, dur: S.zone.dur + 0.2 }); } });
});

// ───────── 렌지 · 뱀처럼 늘어나 무는 마디 칼과 뼈 뱀의 입 ─────────
kind('rj_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len * 16 * (p.fire ? 0.8 : out(u01(f / 0.4))), a = f < 0.75 ? 1 : (1 - f) / 0.25, i, n = 7;
  fr(g, x, y - 10, p.a, function () { for (i = 0; i < n; i++) { var u = (i + 0.5) / n, sx = L * u, sy = sin(u * 6 + (p.fire ? 0 : f * 10)) * 5 * (1 - u * 0.5); g.globalAlpha = a; poly(g, [[sx - 5, sy - 3], [sx + 4, sy - 2], [sx + 5, sy + 2], [sx - 4, sy + 3]], i % 2 ? '#c8c0b0' : '#a89880'); }
    var hx = L, hy = sin(6 + (p.fire ? 0 : f * 10)) * 2.5, op = p.fire ? 1 : 0.3; poly(g, [[hx - 2, hy - 5], [hx + 9, hy - 3 - op * 3], [hx + 4, hy], [hx + 9, hy + 3 + op * 3], [hx - 2, hy + 5]], '#e8e0d0');      // 뼈 뱀 머리
    if (p.fire) { var q = u01((f - 0.3) / 0.2), B2 = p.len * 16 * 1.3; g.globalAlpha = a * (f < 0.3 ? f / 0.3 : 1); ob(g, hx + 6, hy, 3 + 3 * (1 - q), 3 + 3 * (1 - q), '#ff7a2a');
      if (q > 0) { g.globalAlpha = a * 0.5; g.fillStyle = '#ff7a2a'; g.fillRect(hx + 6, hy - (p.big ? 8 : 5), B2, (p.big ? 16 : 10)); g.globalAlpha = a; g.fillStyle = '#fff0d0'; g.fillRect(hx + 6, hy - 2, B2, 4); } } });      // 입 안에 모은 주홍 빛
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('renji', big)];
  K.reg('renji', big, { motion: big ? '뼈 뱀의 입에서 굵은 빛 쏘기' : '마디 칼로 물고 주홍 빛 쏘기',
    cast: function (c) { start(c, '#ff7a2a', 'back'); c.sfx('whip'); },
    beat: function (c, i, L) { c.fx('rj_whip', { x: c.ux, y: c.uy, a: c.ang, len: S.len, fire: L, big: big, dur: L ? 0.8 : 0.35 }); c.sfx(L ? 'laser' : 'slash').shake(L ? 0.28 : 0.1); burstAll(c, L ? ['#ff7a2a', '#fff0d0'] : ['#c8c0b0'], L ? 5 : 2); } });
});

// ───────── 야마모토 · 칼끝에서 퍼지는 불 고리 ─────────
kind('ym_ring', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var q = p.inward ? 1 - out(f) : out(f), R = 8 + q * 56, a = 1 - f;
  g.save(); g.globalAlpha = a * 0.35; ring(g, x, y + 4, R, '#ff6a1a', 10); g.globalAlpha = a; ring(g, x, y + 4, R, '#ffb03a', 3); g.globalAlpha = a * 0.6; ring(g, x, y + 4, R, '#fff0c0', 1);
  if (!V.calmN) for (var i = 0; i < 8; i++) { var an = i * PI / 4 + f; g.globalAlpha = a * 0.8; poly(g, [[x + cos(an) * R - 3, y + 4 + sin(an) * R * 0.5], [x + cos(an) * R, y + 4 + sin(an) * R * 0.5 - 9 * (1 - f)], [x + cos(an) * R + 3, y + 4 + sin(an) * R * 0.5]], '#ff8a2a'); }      // 고리 위의 불꽃
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('yamamoto', big, { motion: big ? '퍼진 불 고리를 거꾸로 빨아들이기' : '칼을 뽑아 불 고리를 세 번 퍼뜨리기',
    cast: function (c) { start(c, '#ff6a1a', 'sink'); c.sfx('fire'); },
    beat: function (c, i, L) { c.fx('ym_ring', { x: c.ux, y: c.uy, inward: big && L, dur: 0.6 }); c.boom(L ? 'fireRoar' : 'fire').shake(L ? 0.28 : 0.12); burstAll(c, ['#ffb03a', '#ff6a1a'], 3); } });
});

// ───────── 네이머 · 푸른 소용돌이와 물기둥 ─────────
kind('nm_whirl', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.1, 0.15), t = V.calmN ? 0 : time * 3, i; g.save(); g.globalAlpha = a * 0.35; ob(g, x, y + 4, 48, 24, '#3a9aff'); for (i = 0; i < 4; i++) { g.globalAlpha = a * 0.7; g.strokeStyle = '#e0f4ff'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + 4, 12 + i * 10, (12 + i * 10) * 0.5, 0, t + i, t + i + 2.4); g.stroke(); } g.restore(); } });
kind('nm_spout', { L: 1, draw: function (g, p, f, time, V, x, y) { var up = sin(PI * u01(f / 0.8)), H = 80 * up, a = 1 - u01((f - 0.7) / 0.3), i; g.save(); g.globalAlpha = a * 0.8; poly(g, [[x - 10, y + 4], [x - 6, y - H], [x + 6, y - H], [x + 10, y + 4]], '#3a9aff'); g.globalAlpha = a; poly(g, [[x - 3, y + 2], [x - 2, y - H], [x + 2, y - H], [x + 3, y + 2]], '#e0f4ff'); for (i = 0; i < 8; i++) { var an = i * PI / 4; g.globalAlpha = a * up; ob(g, x + cos(an) * 12, y - H + sin(an) * 5, 3, 3, '#e0f4ff'); } g.restore(); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('namor', big)].beats;
  K.reg('namor', big, { motion: big ? '큰 소용돌이로 끌고 물기둥 두 번' : '창을 꽂아 소용돌이로 끌어오기',
    cast: function (c) { start(c, '#3a9aff', 'rise'); c.sfx('water'); c.fx('nm_whirl', { x: c.ux, y: c.uy, dur: B[B.length - 1] + 0.5 }); },
    beat: function (c, i, L) { if (!(big && L)) c.fx('nm_spout', { x: c.ux, y: c.uy, dur: 0.8 }); else c.fx('ym_ring', { x: c.ux, y: c.uy, dur: 0.6 }); c.sfx('water').shake(L ? 0.24 : 0.12); burstAll(c, ['#e0f4ff', '#3a9aff'], 4); } });
});

// ───────── 네이모라 · 창처럼 내리꽂히는 물기둥 ─────────
kind('na_drop', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.1, 0.05); g.save(); g.globalAlpha = a * 0.5; ob(g, x, y + 4, 8 + f * 14, 4 + f * 7, '#0a3a4a'); g.restore(); } });
kind('na_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 날아와 꽂히는 가는 물 창 (네이머의 솟는 물기둥과 갈리게: 창 촉, 비스듬한 길, 왕관 꼴 물보라)
  var d = u01(f / 0.22), sx = x - 70 * (1 - d), sy = y - 110 * (1 - d), an = Math.atan2(110, 70), a = 1 - u01((f - 0.5) / 0.5), i;
  g.save(); if (d < 1) { fr(g, sx, sy, an, function () { g.globalAlpha = 0.45; g.fillStyle = '#5ad0e8'; g.fillRect(-60, -4, 60, 8); g.globalAlpha = 1; g.fillStyle = '#5ad0e8'; g.fillRect(-46, -2, 46, 4); g.fillStyle = '#e8fcff'; g.fillRect(-44, -0.8, 44, 1.6); poly(g, [[0, -5], [12, 0], [0, 5]], '#e8fcff'); poly(g, [[-3, -7], [4, -2], [-3, -2]], '#5ad0e8'); poly(g, [[-3, 7], [4, 2], [-3, 2]], '#5ad0e8'); }); }      // 창 촉과 미늘
  else { var e = u01((f - 0.22) / 0.45); g.globalAlpha = a; ring(g, x, y + 4, 6 + e * 30, '#e8fcff', 2.4); g.globalAlpha = a * 0.6; ring(g, x, y + 4, 4 + e * 18, '#5ad0e8', 3);
    for (i = 0; i < 9; i++) { var an2 = PI + i * PI / 8, r = 6 + e * 16, h = sin(PI * e) * (12 + hs(i, 3) * 10); g.globalAlpha = a; poly(g, [[x + cos(an2) * r - 2, y + 4], [x + cos(an2) * r, y + 4 - h], [x + cos(an2) * r + 2, y + 4]], '#e8fcff'); }      // 왕관 꼴로 솟는 물보라
    g.globalAlpha = a; fr(g, x, y - 2, an, function () { g.fillStyle = '#5ad0e8'; g.fillRect(-30 * (1 - e), -2, 30 * (1 - e), 4); }); }      // 꽂힌 창의 자루
  g.restore();
} });
kind('na_pool', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.05, 0.15); g.save(); g.globalAlpha = a * 0.45; ob(g, x, y + 4, 34, 16, '#5ad0e8'); g.globalAlpha = a * 0.5; ring(g, x, y + 4, 22 + sin(time * 2) * 3, '#e8fcff', 1); g.restore(); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('namora', big)];
  K.reg('namora', big, { motion: big ? '물기둥 창을 세 번 내리꽂기' : '물기둥 창을 내리꽂기',
    cast: function (c) { start(c, '#5ad0e8', 'rise'); c.sfx('water'); c.fx('na_drop', { x: c.cx, y: c.cy, dur: S.fall.delay + S.beats[0] }); },
    beat: function (c, i) { c.fx('na_spear', { x: c.cx + (i === 1 ? -0.8 : i === 2 ? 0.8 : 0), y: c.cy + (i ? 0.3 : 0), dur: 0.8 }); c.boom('water').shake(0.22); burstAll(c, ['#e8fcff', '#5ad0e8'], 4); },
    zone: function (c) { if (S.zone) c.fx('na_pool', { x: c.cx, y: c.cy, dur: S.zone.dur + 0.2 }); } });
});

// ───────── 음바쿠 · 가슴을 두드리는 호통의 물결과 주먹 빛 ─────────
kind('mb_roar', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = 1 - f, i; g.save(); for (i = 0; i < 3; i++) { var q = u01(f * 1.4 - i * 0.18); if (q <= 0) continue; g.globalAlpha = a * (1 - q); ring(g, x, y - 14, 8 + q * 46, '#fff4d8', 2.4); } g.restore(); } });
kind('mb_fist', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = at(V, p), a = env(f, 0.08, 0.2), b = sin(f * PI) * 4; g.save(); g.globalAlpha = a; ob(g, o[0], o[1] - 30 - b, 4.6, 4, '#c8a060'); for (var i = 0; i < 3; i++) ob(g, o[0] - 3 + i * 3, o[1] - 34 - b, 1.6, 1.6, '#e8c890'); g.restore(); } });
[false, true].forEach(function (big) {
  K.reg('mbaku', big, { motion: big ? '호통 두 번에 봉으로 내리치기' : '가슴을 두드려 호통치고 내리치기',
    cast: function (c) { start(c, '#c8a060', 'rise'); c.sfx('shout'); },
    beat: function (c, i, L) { if (!L) { c.fx('mb_roar', { x: c.ux, y: c.uy, dur: 0.7 }); c.sfx('shout').shake(0.14); return; } c.boom('slam').shake(0.3).stop(0.05); burstAll(c, ['#c8a060', '#fff4d8'], 5); c.who(true, function (x, y, n, u) { c.fx('mb_fist', { x: x, y: y, tid: u && u.id, lx: x, ly: y, dur: 1.4 }); }, 6); } });
});

// ───────── 슈리 · 손등 장치의 보랏빛 ─────────
kind('sh_beam', { L: 1, draw: function (g, p, f, time, V, x, y) { var L = p.len * 16 * out(u01(f / 0.15)), a = 1 - u01((f - 0.4) / 0.6), w = p.big ? 10 : 6; fr(g, x, y - 12, p.a, function () { g.globalAlpha = a * 0.4; g.fillStyle = '#b06aff'; g.fillRect(0, -w, L, w * 2); g.globalAlpha = a; g.fillStyle = '#e8d8ff'; g.fillRect(0, -w * 0.35, L, w * 0.7); for (var i = 1; i < 5; i++) { g.globalAlpha = a * 0.6; g.fillStyle = '#b06aff'; g.fillRect(L * i / 5, -w - 2, 1.4, w * 2 + 4); } }); } });      // 진동 무늬
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('shuri', big)];
  K.reg('shuri', big, { motion: big ? '빛을 겹쳐 쏘고 포대 셋 띄우기' : '손등 대포를 쏘고 포대 띄우기',
    cast: function (c) { start(c, '#b06aff', 'back'); c.sfx('charge'); },
    beat: function (c, i, L) { c.fx('sh_beam', { x: c.ux, y: c.uy, a: c.ang + (L ? 0 : (i % 2 ? 0.05 : -0.05)), len: S.len, big: L, dur: 0.45 }); c.sfx('laser').shake(L ? 0.2 : 0.08); burstAll(c, ['#b06aff', '#e8d8ff'], 3); } });
});

// ───────── 아투마 · 갈라진 땅에서 솟구쳐 지나가는 고래 ─────────
kind('at_swing', { L: 1, draw: function (g, p, f, time, V, x, y) { var an = out(f) * PI2 * (p.dir || 1), a = 1 - f; g.save(); g.globalAlpha = a * 0.6; g.strokeStyle = '#7ab0e0'; g.lineWidth = 5; g.beginPath(); g.ellipse(x, y - 6, 44, 22, 0, an - 2, an); g.stroke(); g.globalAlpha = a; g.strokeStyle = '#e8f0f8'; g.lineWidth = 1.4; g.stroke(); g.restore(); } });
kind('at_whale', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var e = f, sx = x - 70 + e * 140, arc = sin(PI * e), sy = y + 6 - arc * 34, a = env(f, 0.08, 0.12), d = p.dir || 1, i;
  g.save(); g.globalAlpha = a * 0.6; ob(g, x, y + 6, 60, 8, '#0a1a2a');      // 갈라진 땅
  g.globalAlpha = a; g.translate(sx, sy); g.scale(d, 1); g.rotate(-cos(PI * e) * 0.5);
  ob(g, 0, 0, 26, 10, '#2a5a8a'); ob(g, 2, 4, 20, 5, '#e8f0f8'); poly(g, [[-24, 0], [-36, -9], [-33, 0], [-36, 9]], '#2a5a8a'); poly(g, [[0, 6], [-6, 14], [6, 8]], '#1a3a5a'); ob(g, 16, -2, 1.4, 1.4, '#0a1a2a');
  for (i = 0; i < 4; i++) ob(g, -10 + i * 6, -8, 1.4, 1, '#c8d0d8');      // 등의 따개비
  g.restore(); if (!V.calmN) { g.save(); for (i = 0; i < 10; i++) { var q = (f * 3 + i / 10) % 1; g.globalAlpha = a * (1 - q); ob(g, sx + (hs(i, 3) - 0.5) * 30, sy - q * 26, 2.4, 2.4, '#e8f0f8'); } g.restore(); }      // 물보라
} });
[false, true].forEach(function (big) {
  K.reg('attuma', big, { motion: big ? '고래 셋이 차례로 솟구치기' : '휘돌린 뒤 고래가 솟구쳐 지나가기',
    cast: function (c) { start(c, '#2a5a8a', 'back'); c.sfx('water'); },
    beat: function (c, i, L) { if (i < 2) { c.fx('at_swing', { x: c.ux, y: c.uy, dir: i ? -1 : 1, dur: 0.4 }); c.sfx('whirl').shake(0.1); } else { c.fx('at_whale', { x: c.ux + (big ? (i - 3) * 0.8 : 0), y: c.uy + (big ? (i - 3) * 0.6 : 0), dir: i % 2 ? -1 : 1, dur: 1.0 }); c.boom('water').shake(0.24); } burstAll(c, ['#e8f0f8', '#7ab0e0'], 3); } });
});
})();
