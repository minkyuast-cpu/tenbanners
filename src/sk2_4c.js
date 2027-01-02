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
      if (c.u) c.fx('ic_aura', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, a: a, s: s, dark: big, dur: T + 1.2 });
      if (c.u && !c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, T: '벤다!', dur: Math.max(0.6, B[0] + 0.35) });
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

// ── 둘째 마당: 이 파일의 영웅들이 함께 쓰는 작은 손 (붓은 sk2_gfx.js 의 K.G. 이름 앞에 w4 를 붙인다) ──
function w4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }      // 이 박자에 맞은 적의 자리 (화면 좌표)
function w4low(V) { return V.calmN || V.lite || V.fxK < 1; }

// ───────── 요루이치 · 깃처럼 피는 번개, 적 사이를 잇는 번갯길과 하늘의 북 ─────────
//   몸을 낮추면 등에서 번개 깃이 피고 하늘에 먹구름이 낀다 (각성은 구름 속에 번개 북 여덟이 둥글게 뜬다, yr_sky)
//   → 박자마다 적 넷을 한 번에 잇는 굵은 번갯길이 다른 차례로 달리고, 저마다 다른 쪽에서 초승달 발길이 꽂힌다 (yr_dash). 각성은 그때마다 북이 둘씩 켜진다
//   → 끝 박자에 적마다 하늘에서 벼락 기둥이 내리꽂히고 → 땅에 고사리 잎처럼 갈라진 번개 자국이 크게 새겨져 (yr_fern) 남은 전기가 가지를 타고 달리다 식는다 (이 영웅만의 여운)
var YRD = [[[1, 0], 0], [[-1, 0], PI], [[0.7, 0.7], 0.8], [[0, -1], PI / 2], [[-0.7, -0.7], -2.3]];
function yrFern(k) {      // 번개가 지나간 자국: 가지에서 가지가 갈라지는 고사리 꼴 (160 × 160, 두 겹: 0 어두운 자국, 1 빛)
  return K.F4.bake('yr_fern' + k, 176, 176, 2.5, function (q) { var n = 0, L = []; function br(x, y, an, len, w, d) { var i, m = Math.max(3, Math.round(len / 5)), x1, y1, st = len / m; for (i = 0; i < m; i++) { an += (hs(n, 3) - 0.5) * 0.62; x1 = x + cos(an) * st; y1 = y + sin(an) * st; L.push([x, y, x1, y1, w * (1 - i / m * 0.6)]); n++; if (d && hs(n, 5) < 0.8 && i < m - 1) br(x1, y1, an + (n % 2 ? 1 : -1) * (0.5 + 0.5 * hs(n, 7)), len * (0.34 + 0.24 * hs(n, 9)) * (1 - i / m * 0.5), w * 0.6, d - 1); x = x1; y = y1; } }
    for (var i = 0; i < 9; i++) br(88 + cos(i * 0.7 + 0.3) * 4, 88 + sin(i * 0.7 + 0.3) * 4, i * 0.7 + 0.3 + (hs(i, 2) - 0.5) * 0.2, 62 + 20 * hs(i, 4), 1.9, 2);
    (k ? [['#7a2aff', 5, 0.16], ['#a050ff', 2.6, 0.5], ['#ffd02a', 1.3, 1], ['#fffce8', 0.5, 1]] : [['#14062a', 2.6, 0.9]]).forEach(function (C) { q.strokeStyle = C[0]; q.globalAlpha = C[2]; L.forEach(function (s) { q.lineWidth = s[4] * C[1] * 0.62; q.beginPath(); q.moveTo(s[0], s[1]); q.lineTo(s[2], s[3]); q.stroke(); }); }); });
}
function yrCloud() { return K.F4.bake('yr_cloud', 200, 74, 2, function (q) { var i, F = K.F4, x, y, r; for (i = 0; i < 44; i++) { x = 16 + hs(i, 3) * 168; y = 14 + hs(i, 5) * 34 * (1 - Math.abs(x - 100) / 130); r = 11 + 14 * hs(i, 7); q.fillStyle = F.rg(q, x - r * 0.2, y + r * 0.45, 0, r, [0, i % 3 ? 'rgba(74,48,120,.8)' : 'rgba(120,84,180,.75)', 0.6, 'rgba(34,20,62,.7)', 1, 'rgba(16,8,32,0)']); q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } }); }
function yrDrum() { return K.F4.bake('yr_drum', 30, 30, 4, function (q) { var F = K.F4, i; q.fillStyle = '#140622'; q.beginPath(); q.arc(15, 15, 14.4, 0, PI2); q.fill(); q.fillStyle = F.rg(q, 11, 10, 1, 14, [0, '#a860d8', 0.7, '#5a2a8a', 1, '#2c1048']); q.beginPath(); q.arc(15, 15, 13.3, 0, PI2); q.fill(); q.fillStyle = '#1c0a2c'; q.beginPath(); q.arc(15, 15, 10.3, 0, PI2); q.fill(); q.fillStyle = F.rg(q, 12, 11, 1, 11, [0, '#fffdf0', 0.6, '#f6e2b0', 1, '#c89a50']); q.beginPath(); q.arc(15, 15, 9.5, 0, PI2); q.fill(); for (i = 0; i < 12; i++) { q.fillStyle = '#ffd84a'; q.beginPath(); q.arc(15 + cos(i * PI / 6) * 11.9, 15 + sin(i * PI / 6) * 11.9, 0.95, 0, PI2); q.fill(); } q.fillStyle = '#6a2a9a'; for (i = 0; i < 3; i++) { q.save(); q.translate(15, 15); q.rotate(i * PI2 / 3); q.beginPath(); q.arc(0, -3.4, 2.5, 0, PI2); q.fill(); q.beginPath(); q.moveTo(2.3, -4); q.quadraticCurveTo(6.6, -1.6, 4.4, 4.2); q.quadraticCurveTo(4.6, -0.6, 0.4, -1); q.fill(); q.restore(); } }); }
kind('yr_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등의 번개 깃, 먹구름, 북
  var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), B = p.at, fin = el - B[B.length - 1], a = Math.min(1, el / 0.25), out1 = 1 - u01((fin - 0.9) / 1.1), low = w4low(V), t = V.calmN ? 0 : time, i, j, q, st = Math.floor(el * 18), o = at(V, p), w = V.vu && V.vu[p.tid]; if (!p.cx) p.cx = [x + p.qx, y + p.qy]; var cx = p.cx[0], cy = Math.max(S.y0 + 26, p.cx[1] - 104), W = p.big ? 1 : 0.82;
  g.save(); g.globalAlpha *= a * out1; g.imageSmoothingEnabled = true; g.save(); g.translate(cx, cy - 4); g.scale(W, W); g.globalAlpha *= 0.94; g.drawImage(yrCloud(), -100 + sin(t * 0.7) * 3, -40, 200, 74); g.scale(-0.85, 0.8); g.drawImage(yrCloud(), -96 - sin(t * 0.9) * 4, -26, 200, 74); g.restore();
  if (!V.calmN) for (i = 0; i < 3; i++) if (hs(st + i * 7, 3) < 0.34) { G.glow(g, cx + (hs(st, i) - 0.5) * 130 * W, cy + 6, 32, '#b88aff', 0.75, 0.6); G.bolt(g, cx + (hs(st, i + 2) - 0.5) * 150 * W, cy - 8 + 12 * hs(st, i), cx + (hs(st, i + 5) - 0.5) * 150 * W, cy + 4 + 12 * hs(st, i + 6), '#c89aff', 0.9, st + i, { jit: 6, segs: 6, w: 1, fork: 1 }); }
  if (p.big) { var n = 8, lit = 0; B.forEach(function (T) { if (el >= T) lit += 2; }); for (i = 0; i < n; i++) { q = V.calmN ? 1 : G.back(u01((el - 0.03 * i) / 0.2)); var an = i / n * PI2 - PI / 2 + t * 0.5, px = cx + cos(an) * 72 * q, py = cy + 8 + sin(an) * 21 * q, on = i < lit, hitT = el - B[Math.min(B.length - 1, i >> 1)], k = on ? Math.max(0, 1 - hitT / 0.25) : 0, s = (0.72 + 0.16 * sin(an)) * (1 + 0.3 * k); if (q <= 0) continue; if (on) G.glow(g, px, py, 26 * s + 14 * k, '#ffc020', 0.7 + 0.3 * k); F.put(g, yrDrum(), px, py, s * 1.1); if (on) { G.ring(g, px, py, 15 * s, '#ffe88a', 0.8, { w: 1.4, sq: 1 }); if (k > 0) G.ring(g, px, py, 12 + 26 * (1 - k), '#fff0a0', k, { w: 2, sq: 1 }); } } }
  g.restore();
  // 등의 번개 깃: 길게 갈라진 세 쌍
  q = fin > 0 ? 1 - u01(fin / 0.5) : 1; if (q > 0 && w) { var R = (p.big ? 44 : 32) * (V.calmN ? 1 : out(u01(el / 0.18))); G.glow(g, o[0], o[1] - 8, 24, '#b06aff', q * 0.7); for (i = -1; i < 2; i += 2) for (j = 0; j < (low ? 2 : 3); j++) { var ba = -PI / 2 + i * (0.5 + j * 0.44), L2 = R * (1 - j * 0.16); G.bolt(g, o[0] + i * 3, o[1] - 9, o[0] + cos(ba) * L2, o[1] - 9 + sin(ba) * L2, j === 1 ? '#c08aff' : '#ffd84a', q * 0.85, (V.calmN ? 0 : st) + i * 5 + j * 11, { jit: 5, segs: 6, w: 0.9, fork: 2 }); } }
} });
function yrCres(g, x, y, an, R, k, a) {      // 발길이 그린 초승달: 짙은 보랏빛 테 · 금빛 몸 · 가는 흰 날 (적이 가리지 않게 덮는 겹으로)
  g.save(); g.translate(x, y); g.rotate(an); var A = g.globalAlpha * a; function cr(r, th, c, al) { g.fillStyle = c; g.globalAlpha = A * al; g.beginPath(); g.arc(-R * 0.35, 0, r, -1.2 * k, 1.2 * k); g.quadraticCurveTo(r - R * 0.35 - th * 1.9, 0, -R * 0.35 + cos(1.2 * k) * r, -sin(1.2 * k) * r); g.fill(); } cr(R * 1.1, R * 0.34, '#3a1266', 0.9); cr(R * 1.03, R * 0.25, '#a85aff', 1); cr(R, R * 0.17, '#ffc928', 1); cr(R * 0.97, R * 0.07, '#fffbe0', 1); g.restore();
}
kind('yr_dash', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 적을 차례로 잇는 번갯길과 저마다의 발길
  var G = K.G, el = f * p.dur, P = p.pts, n = P.length, i, h = u01(el / 0.11), D = YRD[p.side % 5], a = 1 - u01((el - 0.1) / (p.dur - 0.1)), st = V.calmN ? 0 : Math.floor(el * 24), prev = p.from, low = w4low(V), b;
  for (i = 0; i < n; i++) { b = P[i]; var q = (h * n - i), tx = b[0] + D[0][0] * 9, ty = b[1] - 8 + D[0][1] * 9; if (q <= 0) break; q = Math.min(1, q); G.bolt(g, prev[0], prev[1], prev[0] + (tx - prev[0]) * q, prev[1] + (ty - prev[1]) * q, i % 2 ? '#b06aff' : '#ffd84a', a, st + i * 9 + p.side, { jit: 8, segs: 7, w: 1.1 * a + 0.5, fork: 1 }); prev = [tx, ty]; }
  for (i = 0; i < n; i++) { b = P[i]; var t = el - 0.03 * i; if (t < 0) continue; var k = out(u01(t / 0.09)), al = 1 - u01((t - 0.08) / (p.dur - 0.12)); if (al <= 0) continue; yrCres(g, b[0] + D[0][0] * (15 - 17 * k), b[1] - 7 + D[0][1] * (15 - 17 * k), D[1] + PI, p.fin ? 21 : 16, k, al); if (t < 0.14) G.flare(g, b[0] - D[0][0] * 4, b[1] - 7 - D[0][1] * 4, 9, '#ffd84a', 1 - t / 0.14, p.side + i); if (!V.calmN) G.sparks(g, b[0], b[1] - 7, 1 - al, i * 3 + p.side, i % 2 ? '#d0a0ff' : '#ffe06a', { n: low ? 3 : 6, r: 24, up: 0.5, len: 8 }); }
} });
kind('yr_smite', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝 박자: 구름에서 적마다 내리꽂히는 벼락 기둥
  var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), i, low = w4low(V), st = V.calmN ? 0 : Math.floor(el * 20), cx = p.qx, cy = Math.max(S.y0 + 26, p.qy - 104), q; p.pts.forEach(function (b, k) { var t = el - k * 0.05, a; if (t < 0) return; a = 1 - u01((t - 0.14) / 0.4); if (a > 0) { var ax = cx + (b[0] - cx) * 0.7; g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = F.lg(g, 0, cy, 0, b[1], [0, 'rgba(176,106,255,0)', 0.3, 'rgba(150,80,255,.4)', 1, 'rgba(150,90,255,.3)']); g.globalAlpha = a; F.path(g, [[ax - 3, cy], [ax + 3, cy], [b[0] + 9 * a, b[1] + 4], [b[0] - 9 * a, b[1] + 4]]); g.fill(); g.restore(); for (i = 0; i < (low ? 1 : 2); i++) G.bolt(g, ax, cy, b[0], b[1] + 3, i ? '#c08aff' : '#ffd84a', a, st + k * 7 + i * 3, { jit: i ? 13 : 8, segs: 10, w: i ? 0.8 : 1.9, fork: 2 }); if (t < 0.2) G.flare(g, b[0], b[1], 20, '#ffd84a', 1 - t / 0.2, 0.3); }
    q = u01(t / 0.5); G.ring(g, b[0], b[1] + 4, 6 + 27 * out(q), k % 2 ? '#c08aff' : '#ffd84a', 1 - q, { w: 3.6 * (1 - q) + 0.6, sq: 0.5 }); if (!V.calmN) G.sparks(g, b[0], b[1] - 2, q, k * 5 + 2, '#ffe88a', { n: low ? 4 : 9, r: 34, up: 1, len: 9 }); });
  q = u01(el / 0.6); G.ring(g, cx, p.qy + 4, 14 + 84 * out(q), '#b88aff', (1 - q) * 0.9, { w: 5 * (1 - q) + 0.6, sq: 0.5 });
} });
kind('yr_fern', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, R = (p.big ? 92 : 76), k = V.calmN ? 1 : out(u01(el / 0.22)), cool = u01((el - 0.5) / (p.dur - 0.7)), a = 1 - u01((el - p.dur + 1) / 1), i, q, low = w4low(V); x = p.qx; y = p.qy + 4;
  g.save(); g.translate(x, y); G.soft(g, 0, 0, R * 1.15, '#12061e', 0.62 * a, 0.5); G.glow(g, 0, 0, R * 0.9, '#8a4ae8', (1 - cool) * 0.45, 0.5); g.scale(1, 0.5); g.rotate(0.4); g.beginPath(); g.arc(0, 0, R * 1.05 * k, 0, PI2); g.clip(); g.imageSmoothingEnabled = true; var A = g.globalAlpha; g.globalAlpha = A * a; g.drawImage(yrFern(0), -R, -R, R * 2, R * 2); g.globalAlpha = A * a * (0.25 + 0.75 * (1 - cool)); g.drawImage(yrFern(1), -R, -R, R * 2, R * 2); g.globalCompositeOperation = 'lighter';
  if (!V.calmN && !low) for (i = 0; i < 2; i++) { q = (el * 0.75 + i * 0.5) % 1; if (el < 0.3) break; g.save(); g.beginPath(); g.arc(0, 0, R * q + 9, 0, PI2); g.arc(0, 0, Math.max(0.1, R * q - 5), 0, PI2, true); g.clip(); g.globalAlpha = A * a * 0.75 * (1 - q * 0.6); g.drawImage(yrFern(1), -R, -R, R * 2, R * 2); g.restore(); }      // 가지를 타고 밖으로 달리는 전기
  g.restore();
  if (!V.calmN) for (i = 0; i < (low ? 2 : 4); i++) { var s = Math.floor(el * 7 + i * 0.37), u = (el * 7 + i * 0.37) % 1; if (hs(s, i + 20) < 0.45 || u > 0.55) continue; var an = hs(s, i) * PI2, d = R * (0.2 + 0.6 * hs(s, i + 3)), a2 = an + 0.5 + 0.5 * hs(s, i + 5); G.bolt(g, x + cos(an) * d, y + sin(an) * d * 0.5, x + cos(a2) * d, y + sin(a2) * d * 0.5 - 2, i % 2 ? '#c08aff' : '#ffd84a', a * (1 - cool * 0.4), s * 3 + i, { jit: 6, segs: 5, w: 1.1, fork: 1 }); }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('yoruichi', big)].beats;
  K.reg('yoruichi', big, { motion: big ? '하늘의 북을 울리며 번갯길로 치기' : '번갯길로 적을 잇달아 치기',
    cast: function (c) { start(c, '#ffd84a', 'sink'); c.sfx('thunder'); K.G.buzz(c, 14); var x = 0, y = 0, n = 0; c.near(c.ux, c.uy, 9, function (ex, ey) { if (n < 4) { x += ex; y += ey; n++; } }, 4); c.yrO = n ? [x / n, y / n] : [c.cx, c.cy]; c.yrAll = [c.fx('yr_sky', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, qx: (c.yrO[0] - c.ux) * 16, qy: (c.yrO[1] - c.uy) * 16, at: B, big: big, dur: B[B.length - 1] + 2 })]; },
    cancel: function (c) { (c.yrAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = w4pts(c, 4), x = 0, y = 0; if (!P.length) return; P.forEach(function (q) { x += q[0]; y += q[1]; }); x /= P.length; y /= P.length; var D = P.slice(); if (i % 2) D.reverse(); if (i % 3 === 2) D = [D[1], D[3], D[0], D[2]].filter(Boolean);
      if (L) { var o = { x: x / 16 - 0.5, y: y / 16 - 0.5, qx: x, qy: y, big: big }; c.fx('yr_fern', Object.assign({ dur: 4.3 }, o)); c.fx('yr_smite', Object.assign({ pts: P, dur: 0.85 }, o)); c.at(0.5, function (c2) { c2.sfx('zap'); }); c.at(1.3, function (c2) { c2.sfx('zap'); }); }
      c.fx('yr_dash', { x: c.ux, y: c.uy, from: [c.ux * 16 + 8, c.uy * 16 - 4], pts: D, side: L ? 3 : i % 3 === 2 && big ? 4 : i, fin: L, dur: L ? 0.45 : 0.32 });
      c.sfx(L ? 'thunderBig' : i % 2 ? 'kick' : 'zap').shake(L ? 0.42 : 0.17).stop(L ? 0.08 : 0.03).light(x / 16 - 0.5, y / 16 - 0.5, 44, '#d8b0ff', 0.8, L ? 0.6 : 0.2); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) c.boom('quakeHit').flash('#f4e8ff', 0.06); } });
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
// 둘째 마당 다듬기: 칼을 들면 발밑에 서리가 번지고 눈이 내린다 (hg_frost). 얼음 용은 짙은 테 · 얼음빛 · 흰 등줄기의 세 겹 몸에 뿔과 빛나는 눈,
//   지나간 적마다 세 겹의 얼음 결정이 선다 (hg_coil). 둘째 박자에 결정이 깨지며 빛나고 찬 안개가 천천히 걷힌다 (hg_break). 붓은 K.G
//   둘째 마당 다시 그리기 (검수: 용이 머리 · 몸마디 · 날개로 읽혀야 한다): 동그라미를 이어 붙인 몸 대신 비늘판 몸마디(등에 얼음 가시)가 길을 따라 놓이고,
//   어깨 마디에 살이 있는 얼음 날개 한 쌍이 퍼덕이며, 머리는 위턱 · 아래턱 · 이빨 · 뒤로 뻗은 뿔 둘로 그린다. 깨지는 박자는 함께 쓰던 타격 조각 대신 튀는 얼음 조각과 낮은 찬 안개다
kind('hg_frost', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.7), R = 30 * (V.calmN ? 1 : out(el / 0.3)); y += 5;
  if (!(a > 0)) return;
  G.soft(g, x, y, R * 1.3, '#0c1a30', a * 0.5, 0.5); G.glow(g, x, y, R, '#9ad8ff', a * 0.28, 0.5); G.ring(g, x, y, R, '#e8f8ff', a * 0.7, { w: 1.6, sq: 0.5 });
  if (!V.calmN) { G.pillar(g, x, y - 6, 4, 40 * out(el / 0.3), '#cfeeff', a * 0.5 * (1 - u01((el - 0.3) / 0.4))); if (!V.lite) G.drift(g, x, y + 8, 70, 60, time * 0.8, 3, ['#ffffff', '#cfeeff'], 10, a, { s: 1.6, fall: 0.5, sway: 4, round: 1 }); }
} });
function hgCrystal(g, x, y, s, a) { g.save(); g.globalAlpha = a; poly(g, [[x - 6 * s, y + 8], [x - 3 * s, y - 6 * s], [x, y - 14 * s], [x + 3.4 * s, y - 5 * s], [x + 6 * s, y + 8]], '#1a4a7a'); poly(g, [[x - 4.6 * s, y + 7], [x - 2.2 * s, y - 5 * s], [x, y - 12 * s], [x + 2.6 * s, y - 4 * s], [x + 4.6 * s, y + 7]], '#9ad8ff'); poly(g, [[x - 1.6 * s, y + 6], [x - 1 * s, y - 5 * s], [x, y - 11 * s], [x + 0.4 * s, y + 6]], '#ffffff'); g.restore(); }
function hgSeg(g, x, y, rot, s, k, a) { fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s * 1.1, -s * 0.5], [s * 0.9, -s * 0.72], [s * 1.25, 0], [s * 0.9, s * 0.72], [-s * 1.1, s * 0.5]], '#12365e'); poly(g, [[-s * 0.9, -s * 0.36], [s * 0.8, -s * 0.56], [s * 1.05, 0], [s * 0.8, s * 0.56], [-s * 0.9, s * 0.36]], k % 2 ? '#5aa8e0' : '#9ad8ff'); poly(g, [[-s * 0.9, -s * 0.36], [s * 0.8, -s * 0.56], [s * 0.5, -s * 0.12], [-s * 0.7, -s * 0.08]], '#e8f8ff'); poly(g, [[-s * 0.2, -s * 0.6], [s * 0.3, -s * 1.25], [s * 0.5, -s * 0.62]], '#12365e'); poly(g, [[-s * 0.05, -s * 0.62], [s * 0.3, -s * 1.02], [s * 0.42, -s * 0.64]], '#ffffff'); }); }      // 몸마디 하나: 어두운 테, 얼음빛 비늘판, 밝은 윗면, 등의 얼음 가시
function hgWing(g, x, y, rot, s, flap, side, a) { fr(g, x, y, rot, function () { g.scale(1, side); g.globalAlpha = a; var h = s * (0.5 + 0.9 * flap), i; poly(g, [[0, 0], [s * 0.5, -h * 0.9], [s * 1.5, -h * 1.15], [s * 1.25, -h * 0.55], [s * 1.0, -h * 0.75], [s * 0.78, -h * 0.25], [s * 0.5, -h * 0.45], [s * 0.3, 0]], '#12365e'); poly(g, [[s * 0.06, -0.6], [s * 0.5, -h * 0.78], [s * 1.34, -h * 1.02], [s * 1.12, -h * 0.58], [s * 0.96, -h * 0.68], [s * 0.74, -h * 0.28], [s * 0.5, -h * 0.4], [s * 0.26, -0.6]], '#7ac0f0'); g.strokeStyle = '#e8f8ff'; g.lineWidth = 0.8; g.lineCap = 'round'; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(s * 0.1, -0.5); g.lineTo(s * (0.5 + i * 0.4), -h * (0.78 + i * 0.11)); g.stroke(); } }); }      // 얼음 날개 한 짝: 살이 있는 막
function hgHead(g, x, y, rot, s, a) { fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s, -s * 0.8], [s * 0.6, -s * 0.7], [s * 2.2, -s * 0.1], [s * 2.1, s * 0.3], [s * 0.9, s * 0.3], [s * 1.9, s * 0.75], [s * 0.4, s * 0.95], [-s, s * 0.7]], '#12365e'); poly(g, [[-s * 0.8, -s * 0.62], [s * 0.55, -s * 0.52], [s * 1.95, 0], [s * 0.8, s * 0.12], [-s * 0.8, s * 0.1]], '#9ad8ff'); poly(g, [[-s * 0.8, -s * 0.62], [s * 0.55, -s * 0.52], [s * 1.3, -s * 0.22], [-s * 0.6, -s * 0.28]], '#e8f8ff'); poly(g, [[-s * 0.8, s * 0.3], [s * 0.5, s * 0.42], [s * 1.6, s * 0.7], [s * 0.4, s * 0.78], [-s * 0.8, s * 0.55]], '#5aa8e0');      // 위턱과 아래턱
    poly(g, [[-s * 0.4, -s * 0.7], [-s * 1.9, -s * 1.8], [-s * 0.9, -s * 0.6]], '#12365e'); poly(g, [[-s * 0.5, -s * 0.72], [-s * 1.6, -s * 1.52], [-s * 0.86, -s * 0.66]], '#ffffff'); poly(g, [[s * 0.1, -s * 0.68], [-s * 0.9, -s * 2.0], [-s * 0.3, -s * 0.66]], '#12365e'); poly(g, [[0, -s * 0.7], [-s * 0.8, -s * 1.7], [-s * 0.3, -s * 0.7]], '#e8f8ff');      // 뒤로 뻗은 뿔 둘
    poly(g, [[s * 1.0, s * 0.14], [s * 1.2, s * 0.44], [s * 1.36, s * 0.16]], '#ffffff'); poly(g, [[s * 1.5, s * 0.1], [s * 1.66, s * 0.36], [s * 1.8, s * 0.08]], '#ffffff'); ob(g, s * 0.5, -s * 0.28, s * 0.3, s * 0.24, '#12365e'); ob(g, s * 0.56, -s * 0.3, s * 0.16, s * 0.13, '#ffffff'); }); }      // 이빨과 눈
function hgDragon(g, S, a, t, V, Z) {      // 등뼈의 점들(S[0] 이 머리)을 따라 용을 그린다: 뒷날개 → 몸마디 → 꼬리 → 앞날개 → 머리
  var G = K.G, k, n = S.length, low = w4low(V); if (n < 2 || !(a > 0)) return;
  if (!V.calmN) for (k = 0; k < n; k += 3) G.glow(g, S[k][0], S[k][1], 13 * Z, '#7ac0f0', a * 0.16);
  var rotAt = function (k2) { var A3 = S[Math.min(n - 1, k2 + 1)], B3 = S[Math.max(0, k2 - 1)]; return Math.atan2(B3[1] - A3[1], B3[0] - A3[0]); };
  var wk = Math.min(n - 1, 2), wr = rotAt(wk), fl = V.calmN ? 0.6 : 0.5 + 0.5 * sin(t * 13);
  hgWing(g, S[wk][0], S[wk][1], wr, 15 * Z, fl, 1, a * 0.85);
  for (k = n - 1; k >= 1; k--) hgSeg(g, S[k][0], S[k][1], rotAt(k), (5.4 * (1 - k / (n + 5)) + (k === n - 1 ? -1.2 : 0)) * Z, k, a);
  if (n > 3) { var tl = S[n - 1], tr = rotAt(n - 1); fr(g, tl[0], tl[1], tr, function () { g.globalAlpha = a; g.scale(Z, Z); poly(g, [[0, -1.4], [-9, -4], [-6, 0], [-9, 4], [0, 1.4]], '#12365e'); poly(g, [[-0.6, -0.8], [-7.4, -2.8], [-5, 0], [-7.4, 2.8], [-0.6, 0.8]], '#e8f8ff'); }); }      // 꼬리 끝의 얼음 지느러미
  hgWing(g, S[wk][0], S[wk][1], wr, 15 * Z, fl, -1, a);
  hgHead(g, S[0][0], S[0][1], rotAt(0), 5.2 * Z, a);
  if (!low) G.sparks(g, S[0][0], S[0][1], (t * 5) % 1, Math.floor(t * 5), '#e8f8ff', { n: 4, r: 12, up: -0.4, grav: 10 });
}
kind('hg_up', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 칼을 드는 동안: 칼끝에서 용이 나선으로 솟아오른다
  var el = f * p.dur, head = out(u01(el / p.dur)) * 1.25, a = Math.min(1, el / 0.08), k, S = [], NS = w4low(V) ? 8 : 12;
  for (k = 0; k <= NS; k++) { var tt = head - k * 0.085; if (tt < 0) break; S.push([x + p.s * 6 + sin(tt * 7.5) * (5 + 9 * tt), y - 14 - 34 * tt + cos(tt * 7.5) * 3]); }
  hgDragon(g, S, a, V.calmN ? 0 : time, V, p.Z);
} });
kind('hg_coil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 솟은 용이 적 사이를 휘감아 난다: 머리 · 몸마디 · 날개의 세 갈래가 따로 읽힌다
  var P = [[x + p.s * 6, y - 56]].concat(p.pts.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 - 4]; })), n = P.length - 1, head = out(u01(f / 0.72)) * n, a = f < 0.78 ? 1 : (1 - f) / 0.22, i, k, S = [], NS = w4low(V) ? 8 : 12;
  for (k = 0; k <= NS; k++) { var tt = head - k * 0.16; if (tt < -0.6) break; var tc = Math.max(0, tt), j = Math.min(n - 1, Math.floor(tc)), u = tc - j, A2 = P[j], B2 = P[j + 1]; S.push([A2[0] + (B2[0] - A2[0]) * u + sin(tt * 4.4) * 7, A2[1] + (B2[1] - A2[1]) * u - 9 * sin(PI * u) + cos(tt * 4.4) * 3 - (tt < 0 ? -tt * 40 : 0)]); }
  for (i = 1; i <= n; i++) if (head >= i) hgCrystal(g, P[i][0], P[i][1] + 2, 1, a * 0.9);      // 감아 굳은 얼음 결정
  hgDragon(g, S, a, V.calmN ? 0 : time, V, p.Z);
} });
function hgShard(g, x, y, s, rot, a, k) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s, s * 0.3], [-s * 0.3, -s], [s, -s * 0.2], [s * 0.4, s * 0.9]], '#12365e'); poly(g, [[-s * 0.8, s * 0.24], [-s * 0.26, -s * 0.8], [s * 0.8, -s * 0.16], [s * 0.3, s * 0.7]], k % 2 ? '#5aa8e0' : '#9ad8ff'); poly(g, [[-s * 0.8, s * 0.24], [-s * 0.26, -s * 0.8], [s * 0.1, -s * 0.2]], '#ffffff'); }); }
kind('hg_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘째 박자: 결정이 금이 가며 깨져 조각이 튀고, 찬 안개가 낮게 깔렸다 걷힌다
  var G = K.G, el = f * p.dur, low = w4low(V), q, i, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6);
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.5), n = low ? 3 : 6;
    if (el < 0.16) { hgCrystal(g, b[0], b[1] - 2, 1, 1); if (!V.calmN) G.crack(g, b[0], b[1] - 8, 9 * el / 0.16, k + 2, 1, '#ffffff'); }      // 깨지기 직전의 금
    if (h < 0.7 && !V.calmN) G.ring(g, b[0], b[1] + 4, 4 + 13 * out(h / 0.7), '#9ad8ff', (1 - h / 0.7) * 0.9, { w: 1.8, sq: 0.55 });
    if (el >= 0.1) for (i = 0; i < n; i++) { var hh2 = u01((el - 0.1) / 0.5), an = i / n * PI2 + hs(i, k + 2), d = (7 + 12 * hs(i, 4)) * out(hh2), up = 14 * sin(PI * Math.min(1, hh2 * 1.3)) * (1 - hh2); hgShard(g, b[0] + cos(an) * d, b[1] + 4 + sin(an) * d * 0.55 - up - (1 - hh2) * 8, 2.4 + 2 * hs(i, 6), hh2 < 1 ? hh2 * (6 + 5 * hs(i, 7)) * (i % 2 ? 1 : -1) : hs(i, 8) * 3, tail * (hh2 < 1 ? 1 : 0.85), i); }
    q = u01((el - 0.15) / (p.dur - 0.15)); if (q > 0 && !V.calmN) G.puff(g, b[0], b[1] + 4, q, k * 3 + 1, '#eaf6ff', 0.42, { n: 3, r: 12, s: 8, rise: 5 }); });
} });
[false, true].forEach(function (big) {
  K.reg('hitsugaya', big, { motion: big ? '얼음 용 둘이 엇갈려 휘감기' : '칼끝의 얼음 용이 적을 휘감기',
    cast: function (c) { var B = start(c, '#9ad8ff', 'rise'), s2 = c.dx < -0.01 ? -1 : 1; c.hgS = s2; c.sfx('frost'); c.hgAll = [c.fx('hg_frost', { x: c.ux, y: c.uy, dur: B[B.length - 1] + 1.4 }), c.fx('hg_up', { x: c.ux, y: c.uy, s: s2, Z: 1.35, dur: B[0] })]; if (big) c.hgAll.push(c.fx('hg_up', { x: c.ux, y: c.uy, s: -s2, Z: 1.2, d: 0.06, dur: B[0] - 0.06 })); K.G.buzz(c, 14); },
    cancel: function (c) { (c.hgAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = pts(c, 4); c.hgAll = c.hgAll || []; if (!i && P.length) { c.hgAll.push(c.fx('hg_coil', { x: c.ux, y: c.uy, pts: P, s: c.hgS || 1, Z: 1.35, dur: 1.3 })); if (big) c.hgAll.push(c.fx('hg_coil', { x: c.ux, y: c.uy, pts: P.slice().reverse(), s: -(c.hgS || 1), Z: 1.2, dur: 1.4 })); }
      if (L) { c.hgAll.push(c.fx('hg_break', { x: c.ux, y: c.uy, pts: w4pts(c, 6), dur: 2.4 })); c.boom('quakeHit').flash('#9ad8ff', 0.04); }
      c.sfx(L ? 'iceBreak' : 'frost').shake(L ? (big ? 0.38 : 0.3) : 0.12).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 26); burstAll(c, ['#cfeeff', '#9ad8ff'], 3); } });
});

// ───────── 뱌쿠야 · 칼날이 흩어진 분홍 꽃잎 ─────────
//   둘째 마당 다듬기: 거꾸로 든 칼이 땅으로 스미며 물결이 번지고 (bk_blade), 크고 또렷한 꽃잎이 빛을 머금고 휘돈다 (bk_petals).
//   박자마다 꽃잎의 고리가 밖으로 밀려 나가며 맞은 자리가 번쩍이고 (bk_cut), 끝 박자 뒤에는 꽃잎이 천천히 내려앉는다. 붓은 K.G
//   둘째 마당 다시 그리기: 칼날이 끝에서부터 꽃잎으로 풀려 나오고, 성긴 큰 꽃잎 대신 잔 꽃잎이 빛나는 띠 위를 강처럼 흐른다. 맞은 적에게는 함께 쓰던 타격 조각 대신
//   여러 갈래의 가는 칼자국이 남고, 끝난 뒤에는 꽃잎이 땅에 내려앉아 남았다 사라진다 (이 영웅만의 여운)
function bkPetal(g, x, y, rot, s, k) { fr(g, x, y, rot, function () { g.fillStyle = '#7a2a4a'; g.beginPath(); g.ellipse(0, 0, s * 1.15, s * 0.62, 0, 0, PI2); g.fill(); g.fillStyle = k ? '#ffb0c8' : '#ff8ab0'; g.beginPath(); g.ellipse(0, 0, s, s * 0.48, 0, 0, PI2); g.fill(); g.fillStyle = '#fff0f4'; g.beginPath(); g.ellipse(-s * 0.25, -s * 0.1, s * 0.5, s * 0.16, 0, 0, PI2); g.fill(); }); }
function bkPet(g, x, y, rot, s, k, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = a; g.fillStyle = '#7a2a4a'; g.beginPath(); g.ellipse(0, 0, s * 1.2, s * 0.66, 0, 0, PI2); g.fill(); g.fillStyle = k === 0 ? '#fff0f4' : k === 1 ? '#ffb0c8' : '#ff8ab0'; g.beginPath(); g.ellipse(0, -s * 0.06, s, s * 0.46, 0, 0, PI2); g.fill(); g.restore(); }      // 작은 꽃잎 하나
kind('bk_blade', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 거꾸로 든 칼: 끝에서부터 꽃잎으로 흩어진다
  var G = K.G, go = u01(f / 0.8), a = 1 - u01((f - 0.85) / 0.15), L = 28 * (1 - go), bx = x + p.s * 8, by = y + 7, i, q;
  q = u01(f * 1.4); G.ring(g, bx, by, 4 + 22 * out(q), '#ffb0c8', (1 - q) * 0.8, { w: 1.6, sq: 0.45 });
  g.save(); g.globalAlpha = a; g.fillStyle = '#14101a'; g.fillRect(bx - 1.6, by - 39, 3.2, 9); g.fillStyle = '#3a2a3a'; g.fillRect(bx - 1, by - 38.4, 2, 8); g.fillStyle = '#e8c84a'; g.fillRect(bx - 3.4, by - 30.4, 6.8, 1.8);      // 자루와 코등이
  if (L > 1) { g.fillStyle = '#14101a'; g.fillRect(bx - 1.8, by - 29, 3.6, L + 1); g.fillStyle = '#c8d0e0'; g.fillRect(bx - 1, by - 28.6, 2, L); g.fillStyle = '#ffffff'; g.fillRect(bx - 1, by - 28.6, 0.7, L); } g.restore();
  if (!V.calmN) for (i = 0; i < 9; i++) { var t0 = i / 9 * 0.75, d = f - t0; if (d <= 0) continue; var u = u01(d / 0.45), sy = by - 28.6 + 28 * (1 - t0 / 0.75), an = hs(i, 3) * PI2 + u * 3; bkPet(g, bx + cos(an) * 12 * out(u) * p.s, sy - 14 * u + sin(an) * 4, an + u * 5, 2.4, i % 3, (1 - u * u) * a + (1 - a) * (1 - u)); }      // 칼날이 풀려 나온 꽃잎
  if (L > 1) G.glow(g, bx, by - 28 + L, 6, '#ffb0c8', a * 0.8);
} });
kind('bk_petals', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘레를 휘도는 꽃잎의 강: 빛나는 띠 위에 잔 꽃잎이 촘촘히 흐르고, 끝난 뒤에는 땅에 내려앉아 남는다
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.7), n = p.lean ? 16 : 40, i, laps = p.laps, ff = u01(el / p.spin), settle = u01((el - p.spin) / 0.7), t = V.calmN ? 0 : time, head = ff * laps * PI2;
  if (!(a > 0)) return;
  G.soft(g, x, y + 5, 46, '#2a1420', a * 0.4 * (1 - settle), 0.5); G.glow(g, x, y + 2, 36, '#ffb0c8', a * 0.16 * (1 - settle), 0.55);
  if (settle < 1 && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[9, '#ff5a90', 0.14], [4, '#ffb0c8', 0.3]].forEach(function (C) { g.strokeStyle = C[1]; g.lineWidth = C[0]; g.globalAlpha = a * C[2] * (1 - settle); g.beginPath(); g.ellipse(x, y - 6, 31, 15.5, 0, head - 4.2, head); g.stroke(); }); g.restore(); }      // 꽃잎의 강이 남기는 빛나는 띠
  for (i = 0; i < n; i++) { var lag = hs(i, 2) * 4.2, an = head - lag, band = (hs(i, 3) - 0.5), r = 31 + band * 16 + sin(an * 3 + i) * 2, lift = (hs(i, 5) - 0.3) * 10, gx = x + cos(an) * r * (1 + settle * 0.25), gy = y + 6 + sin(an) * r * 0.5 * (1 + settle * 0.25), px = gx, py = gy - 12 * (1 - settle) - lift * (1 - settle);
    if (ff * laps * PI2 < lag) continue;      // 아직 풀려 나오지 않은 꽃잎
    bkPet(g, px, py, settle < 1 ? an + i + t * 3 : hs(i, 7) * PI, 1.9 + 1.5 * hs(i, 6), i % 3, a * (settle < 1 ? 1 : 0.8) * (1 - lag / 6)); }
} });
kind('bk_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자: 밖으로 밀려 나가는 꽃잎의 고리, 맞은 적마다 여러 갈래의 가는 칼자국 (천 개의 칼날)
  var G = K.G, el = f * p.dur, q = u01(el / 0.5), i, an, n = w4low(V) ? 6 : 14;
  G.ring(g, x, y + 2, 12 + 40 * out(q), '#ffb0c8', (1 - q) * 0.9, { w: 3 * (1 - q) + 0.8, sq: 0.5 });
  if (q < 1) for (i = 0; i < n; i++) { an = i / n * PI2 + p.n; bkPet(g, x + cos(an) * (14 + 40 * out(q)), y - 4 + sin(an) * (14 + 40 * out(q)) * 0.5, an + q * 4, 2.6, i % 3, 1 - q * q); }
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.42), m = p.fin ? 4 : 2; if (h >= 1) return; g.save(); g.lineCap = 'round';
    for (i = 0; i < m; i++) { var d = u01(h * 2.2 - i * 0.22); if (d <= 0) continue; var sa = hs(i, k + p.n * 3 + 2) * PI, len = 5.5 + 3 * hs(i, 4), cx2 = b[0] + (hs(i, 5) - 0.5) * 8, cy2 = b[1] - 6 + (hs(i, 6) - 0.5) * 8, g0 = out(d);
      [['#7a2a4a', 2.6, 0.6], ['#ffb0c8', 1.5, 1], ['#fff0f4', 0.6, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); g.moveTo(cx2 - cos(sa) * len, cy2 - sin(sa) * len); g.lineTo(cx2 - cos(sa) * len + cos(sa) * 2 * len * g0, cy2 - sin(sa) * len + sin(sa) * 2 * len * g0); g.stroke(); }); }
    g.restore(); if (!V.calmN) for (i = 0; i < 2; i++) { var fa = hs(i, k + 7) * PI2; bkPet(g, b[0] + cos(fa) * 12 * out(h), b[1] - 8 + sin(fa) * 8 * out(h) - 6 * sin(PI * h), fa + h * 6, 2.2, i, 1 - h * h); } });
  if (p.fin && !V.calmN) { q = u01(el / 0.6); for (i = 0; i < (w4low(V) ? 6 : 14); i++) { var up = u01(q * 1.3 - hs(i, 3) * 0.3); if (up <= 0 || up >= 1) continue; an = hs(i, 4) * PI2 + up * 5; bkPet(g, x + cos(an) * (16 - 10 * up), y - 6 - 70 * up * up + sin(an) * 4, an, 2.4, i % 3, 1 - up * up); } }      // 끝 박자: 쓰는 이가 꽃잎에 섞여 떠오른다
} });
[false, true].forEach(function (big) {
  K.reg('byakuya', big, { motion: big ? '꽃잎 두 바퀴와 칼 기둥 셋' : '칼날을 꽃잎으로 흩어 기둥 세우기',
    cast: function (c) { var B = start(c, '#ffb0c8', 'sink'), Z = B[B.length - 1]; c.sfx('wind'); c.bkAll = [c.fx('bk_blade', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, dur: Math.min(0.6, B[0] + 0.1) }), c.fx('bk_petals', { x: c.ux, y: c.uy, laps: big ? 2.4 : 1.6, lean: c.lite, spin: Z + 0.25, dur: Z + 2.4, d: Math.min(0.25, B[0] * 0.5) })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.bkAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { (c.bkAll = c.bkAll || []).push(c.fx('bk_cut', { x: c.ux, y: c.uy, pts: w4pts(c, 8), n: i, fin: L, dur: L ? 0.8 : 0.55 }));
      c.sfx(L ? 'blink' : 'slash').shake(L ? 0.26 : 0.12).stop(L ? 0.05 : 0.025); K.G.buzz(c, L ? [60, 30, 110] : 24); if (L) c.flash('#ffb0c8', 0.04); burstAll(c, ['#ffb0c8', '#fff0f4'], 3); } });
});

// ───────── 우노하나 · 아군 위를 낮게 나는 초록빛 큰 가오리 ─────────
//   둘째 마당 다듬기: 가오리는 짙은 테 · 옥빛 등 · 밝은 배의 세 겹에 빛을 두르고 빛가루의 물길을 남긴다 (uh_ray).
//   박자마다 아군 발밑에 옥빛 고리가 번지고 빛방울이 떠오른다 (uh_mend). 떠난 뒤에도 빛가루가 천천히 내린다. 붓은 K.G
//   둘째 마당 다시 그리기: 마름모 한 덩이로 보이던 가오리를 머리지느러미 · 물결치는 두 날개 · 아가미 줄 · 긴 꼬리가 있는 모습으로 다시 그렸다 (uhRay).
//   박자마다 날개를 내려 덮었다가 걷고, 배에서 아군 위로 빛의 장막이 내린다. 조용한 영웅이라 작아도 또렷하게
function uhRay(g, sx, sy, W, fl, a, t) {      // 아래에서 올려다본 큰 가오리: 머리지느러미 둘, 물결치는 두 날개, 긴 꼬리. 어두운 테 · 옥빛 등 · 밝은 가운데의 세 겹
  var k, i, n = 8, T = [], B = [], sq = 0.55; if (!(a > 0)) return;
  function wing(side, grow) { var P = [[15, side * 2.4]], h = W * 0.62 * sq; P.push([17.5, side * 5], [12, side * 5.4], [6, side * (6 + h * 0.3)]); for (i = 1; i <= n; i++) { var u = i / n, wx = 6 - u * 22, wy = side * (6 + h * (0.3 + 0.7 * sin(u * PI * 0.62))) + fl * u * u * side; P.push([wx * grow + (1 - grow) * 6, wy * grow]); } P.push([-19 * grow, side * (5 + fl * 0.2)], [-21, side * 1.6]); return P; }
  g.save(); g.translate(sx, sy); g.globalAlpha = a;
  for (k = 0; k < 3; k++) { var grow = [1.07, 1, 0.62][k], col = ['#0e4a3a', '#3aa878', '#7ae8b0'][k]; poly(g, wing(1, grow).concat(wing(-1, grow).reverse()), col); }
  poly(g, [[15, -1.6], [6, -3.4], [-14, -1.8], [-20, 0], [-14, 1.8], [6, 3.4], [15, 1.6]], '#b8ffd8');      // 등줄기의 밝은 빛
  g.strokeStyle = '#d8fff0'; g.lineWidth = 0.9; g.lineCap = 'round'; for (k = -1; k <= 1; k += 2) { g.beginPath(); g.moveTo(12, k * 5.2); g.quadraticCurveTo(3, k * (6 + W * 0.2), -6, k * (6 + W * 0.62 * sq * 0.9) + fl * 0.5 * k); g.stroke(); }      // 날개 앞 가장자리
  g.strokeStyle = '#0e4a3a'; g.lineWidth = 0.7; for (k = -1; k <= 1; k += 2) for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(8 - i * 2.4, k * 4.6); g.lineTo(7 - i * 2.4, k * 7); g.stroke(); }      // 아가미 줄
  ob(g, 13.4, -4.2, 1.1, 1.1, '#0e4a3a'); ob(g, 13.4, 4.2, 1.1, 1.1, '#0e4a3a');
  g.lineWidth = 2.2; g.strokeStyle = '#0e4a3a'; g.beginPath(); g.moveTo(-20, 0); for (i = 1; i <= 6; i++) g.lineTo(-20 - i * W * 0.16, sin(t * 4 + i * 0.9) * (1 + i * 0.5)); g.stroke(); g.lineWidth = 1; g.strokeStyle = '#7ae8b0'; g.stroke();      // 긴 꼬리
  g.restore(); }
kind('uh_ray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, e = u01(el / p.fly), sx = p.fx0 + (p.fx1 - p.fx0) * (p.big ? out(e) * 0.55 : e), sy = p.fy0 + (p.fy1 - p.fy0) * e - 24, a = Math.min(1, el / 0.25, (p.fly - el) / 0.3), t = V.calmN ? 0 : time, W = p.big ? 40 : 32, la = Math.min(1, el / 0.25, (p.dur - el) / 0.7), i, cover = 0;
  p.at.forEach(function (T) { var d = el - T; if (d > -0.18 && d < 0.3) cover = Math.max(cover, d < 0 ? 1 + d / 0.18 : 1 - d / 0.3); });      // 박자마다 날개를 내려 덮었다가 걷는다
  var fl = (V.calmN ? 0 : sin(t * 5) * 4) + cover * 7;
  if (la > 0 && !V.calmN && !V.lite) G.drift(g, (p.fx0 + sx) / 2, sy + 40, Math.abs(sx - p.fx0) + 30, 44, time * 0.7, 4, ['#7ae8b0', '#f0fff8', '#b8ffd8'], 16, la * 0.9, { s: 1.7, fall: 0.5, sway: 3, round: 1 });      // 지나간 자리에 내리는 빛가루
  if (!(a > 0)) return;
  G.shadow(g, sx - 3, sy + 30, W * 0.8, 0.3 * a); G.glow(g, sx - 3, sy, W * 0.95, '#7ae8b0', a * (0.28 + 0.2 * cover), 0.55);
  if (!V.calmN) for (i = -2; i <= 2; i++) G.pillar(g, sx - 4 + i * W * 0.32, sy + 28, 3.4, 26 + 6 * sin(t * 3 + i), '#b8ffd8', a * (0.16 + 0.3 * cover));      // 배에서 아군 위로 내리는 빛의 장막
  uhRay(g, sx, sy, W, fl, a * 0.82, t);
  if (!V.calmN) for (i = 0; i < 4; i++) G.glow(g, sx - 24 - W * 0.9 - i * 8, sy + sin(t * 4 + i) * 2, 3.2 - i * 0.6, '#b8ffd8', a * (0.7 - i * 0.15));
} });
kind('uh_mend', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자마다 아군 발밑에 옥빛 물결이 두 겹으로 번지고 빛방울이 나선으로 오른다
  var G = K.G, q = out(f), a = 1 - f, i;
  p.pts.forEach(function (b, k) { G.pool(g, b[0], b[1] + 2, 13, '#7ae8b0', a * 0.7); G.ring(g, b[0], b[1] + 5, 4 + 12 * q, '#7ae8b0', a * 0.85, { w: 1.6, sq: 0.45 }); if (f > 0.2) G.ring(g, b[0], b[1] + 5, 3 + 9 * out((f - 0.2) / 0.8), '#f0fff8', a * 0.6, { w: 1, sq: 0.45 });
    if (!V.calmN) for (i = 0; i < (p.fin ? 5 : 3); i++) { var an = q * 5 + i * PI2 / (p.fin ? 5 : 3) + k, r = 7 - 3 * q, px = b[0] + cos(an) * r, py = b[1] + 2 - (p.fin ? 26 : 20) * q + sin(an) * 2; G.glow(g, px, py, 2.2 + (i % 2), i % 2 ? '#f0fff8' : '#7ae8b0', a); if (p.fin && i % 2 === 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a; poly(g, [[px, py - 4], [px + 1, py - 1], [px + 4, py], [px + 1, py + 1], [px, py + 4], [px - 1, py + 1], [px - 4, py], [px - 1, py - 1]], '#b8ffd8'); g.restore(); } } });
} });
kind('uh_wing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, o = at(V, p), a = env(f, 0.1, 0.2); G.glow(g, o[0], o[1] - 10, 15, '#7ae8b0', a * 0.45); G.ring(g, o[0], o[1] - 14, 9, '#b8ffd8', a * 0.6, { w: 1.2, sq: 0.4 }); } });
[false, true].forEach(function (big) {
  K.reg('unohana', big, { motion: big ? '가오리가 머물며 아군을 덮기' : '칼이 녹은 가오리로 아군을 덮기',
    cast: function (c) { var B = start(c, '#7ae8b0', 'rise'), Z = B[B.length - 1]; c.sfx('magic'); var xs = []; c.who(true, function (x, y) { xs.push(x); }, 8); var mn = Math.min.apply(null, xs.concat([c.ux - 2])), mx = Math.max.apply(null, xs.concat([c.ux + 2]));
      c.uhR = c.fx('uh_ray', { x: c.ux, y: c.uy, fx0: mn * 16 - 24, fx1: mx * 16 + 40, fy0: c.uy * 16, fy1: c.uy * 16, big: big, at: B, fly: Z + 0.6, dur: Z + 2 }); K.G.buzz(c, 12); },
    cancel: function (c) { if (c.uhR) c.uhR.dur = 0; },
    beat: function (c, i, L) { var P = []; c.who(true, function (x, y) { P.push([x * 16 + 8, y * 16 + 8]); c.burst(x, y - 0.5, ['#7ae8b0', '#f0fff8'], c.lite ? 1 : 3, { spd: 10, up: 20, life: 0.6 }); }, 8);
      c.fx('uh_mend', { x: c.ux, y: c.uy, pts: P, fin: L, dur: L ? 0.9 : 0.6 }); c.sfx('heal'); K.G.buzz(c, L ? [30, 40, 60] : 14); } });
});

// ───────── 루키아 · 하얀 달과 하늘까지 어는 기둥 ─────────
//   땅에 하얀 원이 한 획으로 그려지고 그 위 하늘에 같은 크기의 흰 달이 뜬다 (rk_circle) → 원 안의 모든 것이 땅에서 달까지 한 기둥으로 언다 (rk_pillar: 안이 비치는 얼음, 결과 금)
//   → 잠깐의 고요 뒤 금이 아래에서 위로 달리고 기둥이 통째로 깨져 쏟아진다 → 땅에는 큰 눈송이 무늬가 새겨져 반짝이고 흰 눈이 내린다 (rk_ice, 이 영웅만의 여운이자 남는 얼음판)
function rkFlake() {      // 땅에 새겨지는 여섯 갈래 눈꽃 (150 × 150)
  return K.F4.bake('rk_flake', 160, 160, 2.5, function (q) { var i, j, F = K.F4, pass; q.translate(80, 80); q.fillStyle = F.rg(q, 0, 0, 0, 78, [0, 'rgba(244,252,255,.92)', 0.6, 'rgba(196,230,250,.8)', 0.94, 'rgba(160,210,244,.66)', 1, 'rgba(255,255,255,0)']); q.beginPath(); q.arc(0, 0, 78, 0, PI2); q.fill(); [['#6aa6d8', 4.4, 0.55], ['#b8e2fa', 2.6, 1], ['#ffffff', 1.3, 1]].forEach(function (C) { q.strokeStyle = C[0]; q.globalAlpha = C[2]; for (i = 0; i < 6; i++) { q.save(); q.rotate(i * PI / 3 + PI / 6); q.lineWidth = C[1]; q.beginPath(); q.moveTo(0, 0); q.lineTo(70, 0); for (j = 1; j < 7; j++) { var x = j * 10, l = [0, 11, 18, 9, 21, 13, 7][j]; q.moveTo(x, 0); q.lineTo(x + l * 0.62, l * 0.8); q.moveTo(x, 0); q.lineTo(x + l * 0.62, -l * 0.8); if (l > 15) { q.moveTo(x + l * 0.36, l * 0.46); q.lineTo(x + l * 0.36 + 6, l * 0.46); q.moveTo(x + l * 0.36, -l * 0.46); q.lineTo(x + l * 0.36 + 6, -l * 0.46); } } q.stroke(); q.restore(); } q.lineWidth = C[1] * 0.8; q.beginPath(); for (j = 0; j < 7; j++) q[j ? 'lineTo' : 'moveTo'](cos(j * PI / 3 + PI / 6) * 22, sin(j * PI / 3 + PI / 6) * 22); q.stroke(); q.beginPath(); q.arc(0, 0, 74, 0, PI2); q.stroke(); }); q.globalAlpha = 1; for (i = 0; i < 90; i++) { var an = hs(i, 3) * PI2, d = 74 * Math.sqrt(hs(i, 5)); q.fillStyle = 'rgba(255,255,255,.9)'; q.beginPath(); q.arc(cos(an) * d, sin(an) * d, 0.4 + 0.8 * hs(i, 7), 0, PI2); q.fill(); } });
}
function rkCol() {      // 얼음 기둥의 결 (90 × 230): 세로로 깎인 면과 안에 갇힌 금 · 기포
  return K.F4.bake('rk_col', 90, 230, 2, function (q) { var F = K.F4, i, x = 0, w, k = 0; q.fillStyle = F.lg(q, 0, 0, 90, 0, [0, '#3a7ab4', 0.18, '#a8d8f4', 0.4, '#eefaff', 0.52, '#c8eafc', 0.8, '#6aaede', 1, '#2a629c']); q.fillRect(0, 0, 90, 230); while (x < 90) { w = 6 + 12 * hs(k, 3); q.globalAlpha = 0.34; q.fillStyle = k % 3 === 0 ? '#ffffff' : k % 3 === 1 ? '#4a90c8' : '#b8e4fa'; F.path(q, [[x, 0], [x + w, 0], [x + w + 5 * (hs(k, 5) - 0.5), 230], [x + 4 * (hs(k, 7) - 0.5), 230]]); q.fill(); q.globalAlpha = 0.8; q.strokeStyle = '#ffffff'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(x, 0); q.lineTo(x + 4 * (hs(k, 7) - 0.5), 230); q.stroke(); x += w; k++; } for (i = 0; i < 24; i++) { var fx = hs(i, 9) * 90, fy = hs(i, 11) * 230, s = 7 + 15 * hs(i, 13); q.globalAlpha = 0.4; q.fillStyle = i % 2 ? '#ffffff' : '#3a80ba'; F.path(q, [[fx, fy], [fx + s, fy + s * 0.6], [fx + s * 0.4, fy + s * 1.7]]); q.fill(); } q.globalAlpha = 0.85; for (i = 0; i < 40; i++) { q.fillStyle = '#ffffff'; q.beginPath(); q.arc(hs(i, 15) * 90, hs(i, 17) * 230, 0.5 + 1.1 * hs(i, 19), 0, PI2); q.fill(); } });
}
function rkBit(k) { return K.F4.bake('rk_bit' + k, 40, 52, 3, function (q) { var F = K.F4, P = [[[6, 8], [24, 2], [36, 20], [28, 48], [10, 40]], [[14, 2], [34, 12], [30, 38], [18, 50], [4, 26]], [[4, 14], [20, 3], [37, 9], [34, 34], [20, 49]]][k], m = [20, 22]; P.forEach(function (a, i) { var b = P[(i + 1) % P.length]; F.path(q, [a, b, m]); q.fillStyle = ['#f4fcff', '#b4def6', '#6aaede', '#3a7ab4', '#d4eefc'][(i + k) % 5]; q.fill(); }); F.path(q, P); q.lineWidth = 1.3; q.strokeStyle = '#1e5084'; q.stroke(); q.strokeStyle = '#ffffff'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(P[0][0], P[0][1]); q.lineTo(m[0], m[1]); q.lineTo(P[2][0], P[2][1]); q.moveTo(m[0], m[1]); q.lineTo(P[3][0], P[3][1]); q.stroke(); }); }
function rkTop(V, y) { return Math.max(K.F4.scr(V).y0 + 20, y - 150); }
kind('rk_circle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.06), dr = V.calmN ? 1 : G.io(u01(el / (p.hit * 0.75))), R = p.R; y += 5; G.soft(g, x, y, R * 1.45, '#061224', a * 0.6 * dr, 0.5); G.glow(g, x, y, R * 1.1, '#cfeaff', a * 0.45 * dr, 0.5); g.save(); g.translate(x, y); g.scale(1, 0.5); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, -PI / 2, -PI / 2 + PI2 * dr); g.closePath(); g.fillStyle = 'rgba(240,250,255,.5)'; g.fill(); g.restore(); K.F4.neon(g, function (c) { c.save(); c.translate(x, y); c.scale(1, 0.5); c.beginPath(); c.arc(0, 0, R, -PI / 2, -PI / 2 + PI2 * dr); c.restore(); }, 2.2, '#9ad4ff', a); if (dr < 1) { var an = -PI / 2 + PI2 * dr; G.flare(g, x + cos(an) * R, y + sin(an) * R * 0.5, 20, '#dff2ff', a, el * 7); if (!V.calmN) G.sparks(g, x + cos(an) * R, y + sin(an) * R * 0.5, (el * 5) % 1, Math.floor(el * 5), '#ffffff', { n: 6, r: 20, up: 0.5 }); } } });
kind('rk_moon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 원 위의 하늘에 뜬 같은 크기의 흰 달
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, u01((el - 0.12) / 0.3), (p.dur - el) / 0.9), R = p.R, my = rkTop(V, y + 5), i; if (!(a > 0)) return; var c = F.bake('rk_moon', 100, 100, 3, function (q) { q.fillStyle = F.rg(q, 40, 38, 4, 56, [0, '#ffffff', 0.6, '#eef8ff', 0.85, '#c4e0f4', 1, '#8ab8dc']); q.beginPath(); q.arc(50, 50, 48, 0, PI2); q.fill(); [[34, 62, 9], [62, 40, 7], [66, 66, 11], [40, 34, 5], [52, 78, 5]].forEach(function (m) { q.fillStyle = 'rgba(140,184,216,.35)'; q.beginPath(); q.arc(m[0], m[1], m[2], 0, PI2); q.fill(); q.fillStyle = 'rgba(255,255,255,.5)'; q.beginPath(); q.arc(m[0] + 1.4, m[1] + 1.6, m[2] * 0.82, 0, PI2); q.fill(); }); }); G.glow(g, x, my, R * 1.9, '#a8d8ff', a * 0.6, 0.62); F.put(g, c, x, my, R / 48, R / 48 * 0.42, 0, a); G.ring(g, x, my, R * 1.02, '#ffffff', a * 0.8, { w: 1.4, sq: 0.42 }); if (el < p.hit && !V.calmN) for (i = 0; i < 9; i++) { var q = (el * 1.5 + hs(i, 3)) % 1, an = i * 0.7; G.glow(g, x + cos(an) * R * 0.94, my + (y + 5 - my) * q, 3, '#ffffff', a * sin(PI * q)); } } });
kind('rk_pillar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, R = p.R, gy = y + 5, top = rkTop(V, gy), H = gy - top, br = el - p.brk, up = V.calmN ? 1 : out(u01(el / 0.17)), low = w4low(V), i, q, c = rkCol();
  if (br < 0) { var h = H * up, ty = gy - h; g.save(); g.beginPath(); g.moveTo(x - R, ty); g.lineTo(x - R, gy); g.ellipse(x, gy, R, R * 0.5, 0, PI, 0, true); g.lineTo(x + R, ty); g.ellipse(x, ty, R, R * 0.42, 0, 0, PI, true); g.closePath(); g.save(); g.clip(); g.globalAlpha *= 0.66; g.imageSmoothingEnabled = true; g.drawImage(c, x - R, gy + R * 0.5 - 230 * Math.max(1, (H + R) / 230), R * 2, 230 * Math.max(1, (H + R) / 230)); g.globalAlpha = 1; g.globalCompositeOperation = 'lighter'; q = (el / p.brk); g.fillStyle = F.lg(g, x - R + q * R * 3 - R, 0, x - R + q * R * 3, 0, [0, 'rgba(255,255,255,0)', 0.5, 'rgba(255,255,255,.5)', 1, 'rgba(255,255,255,0)']); g.fillRect(x - R, top - 20, R * 2, H + 60);
    q = u01((el - p.brk * 0.5) / (p.brk * 0.5)); if (q > 0) { F.neon(g, function (e) { e.beginPath(); for (i = 0; i < 6; i++) { var cx = x + (i - 2.5) * R * 0.34, cy = gy + R * 0.3, j, m = 9; e.moveTo(cx, cy); for (j = 1; j <= m * q; j++) { cx += (hs(i * 9 + j, 3) - 0.5) * 20; cy -= (H + 10) / m; e.lineTo(cx, cy); if (hs(i + j * 3, 5) < 0.45) { e.lineTo(cx + 13 * (hs(j, i) - 0.5) * 2, cy - 8); e.moveTo(cx, cy); } } } }, 1.1, '#d0ecff', 1); } g.restore(); g.strokeStyle = '#1e5084'; g.lineWidth = 2.4; g.globalAlpha = 0.8; g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.globalAlpha = 1; g.stroke(); g.restore(); G.ring(g, x, gy, R, '#e8f8ff', 0.9, { w: 2, sq: 0.5 });
    for (i = 0; i < 11; i++) { var an = (i + 0.3) / 11 * PI, s = (0.28 + 0.3 * hs(i, 5)) * up; F.put(g, rkBit(i % 3), x + cos(an) * R * 1.04, gy + sin(an) * R * 0.5 - 8 * s, s, s * 1.15, cos(an) * 0.5, 1); } if (el < 0.3 && !V.calmN) { q = el / 0.3; G.glow(g, x, gy - H * 0.5, 80, '#dff2ff', (1 - q) * 0.8, 1.6); G.ring(g, x, gy, R + 50 * out(q), '#ffffff', 1 - q, { w: 4 * (1 - q) + 0.5, sq: 0.5 }); } return; }
  q = u01(br / 0.5); G.ring(g, x, gy, R * 0.6 + (p.big ? 96 : 76) * out(q), '#bfe4ff', 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 }); G.ring(g, x, gy, R * 0.3 + 60 * out(q), '#ffffff', (1 - q) * 0.9, { w: 2.6, sq: 0.5 }); if (br < 0.14) G.glow(g, x, gy - H * 0.45, 84, '#f2fbff', 1 - br / 0.14, 1.5);
  var n = low ? 14 : p.big ? 40 : 30; for (i = 0; i < n; i++) { var y0 = gy - H * (i + 0.5) / n, sd = hs(i, 3) - 0.5, T = 0.55 + 0.35 * hs(i, 5), u = br / T, vx = sd * 74, px = x + sd * R * 1.7 + vx * u, fall = y0 - 16 * u + (gy - y0 + 26) * u * u * 1.0, land = gy + (hs(i, 7) - 0.5) * R * 1.1, sc = 0.26 + 0.5 * hs(i, 9); if (u >= 1.25) continue; var aa = u > 1 ? 1 - (u - 1) / 0.25 : 1; F.put(g, rkBit(i % 3), px, Math.min(fall, land), sc, sc, sd * 5 + u * (i % 2 ? 4 : -4), aa); if (u > 0.9 && u < 1.15 && !V.calmN) G.glow(g, px, land, 7, '#e8f8ff', 0.7); }      // 쏟아지는 얼음
  if (!V.calmN) for (i = 0; i < (low ? 3 : 8); i++) { q = u01(br / (1.1 + 0.6 * hs(i, 4))); if (q < 1) G.soft(g, x + cos(i * 0.8) * (R * 0.6 + 44 * out(q)), gy + sin(i * 0.8) * (R * 0.3 + 20 * out(q)) - 8 * q, 13 + 15 * q, '#f2fbff', 0.55 * (1 - q)); }
} });
kind('rk_ice', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 1), R = p.R * 1.12 * (V.calmN ? 1 : 0.5 + 0.5 * out(u01(el / 0.3))), t = V.calmN ? 0 : time, i; if (!(a > 0)) return; y += 5; G.soft(g, x, y, R * 1.3, '#0c2440', a * 0.55, 0.5); g.save(); g.translate(x, y); g.scale(R / 78, R / 78 * 0.5); g.globalAlpha *= a * 0.92; g.imageSmoothingEnabled = true; g.drawImage(rkFlake(), -80, -80, 160, 160); if (!V.calmN) { var q = (el * 0.45) % 1; g.beginPath(); g.arc(0, 0, 78 * q + 8, 0, PI2); g.arc(0, 0, Math.max(0.1, 78 * q - 8), 0, PI2, true); g.clip(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.45 * (1 - q); g.drawImage(rkFlake(), -80, -80, 160, 160); } g.restore(); if (!V.calmN) for (i = 0; i < (V.lite ? 3 : 8); i++) G.flare(g, x + cos(i * 2.4) * R * 0.85 * Math.sqrt(hs(i, 2)), y + sin(i * 2.4) * R * 0.42 * Math.sqrt(hs(i, 2)), 8, '#ffffff', a * u01(sin(t * 2.6 + i * 1.9) * 1.6 - 0.6), 0.3); } });
kind('rk_snow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { if (V.calmN) return; var a = env(f, 0.12, 0.3); K.G.drift(g, x, y + 16, 150, 170, time * 0.9, 5, ['#ffffff', '#dff2ff'], V.lite ? 14 : 38, a, { s: 1.5, fall: 0.2, sway: 8, round: 1 }); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('rukia', big)], Z = S.fall.delay + S.beats[0], R = big ? 52 : 44, BR = big ? 0.72 : 0.6;
  K.reg('rukia', big, { motion: big ? '하얀 원에서 달까지 얼리고 깨뜨리기' : '하얀 원을 그려 기둥으로 얼리기',
    cast: function (c) { start(c, '#ffffff', 'spin'); c.sfx('frost').sfx('hf_blade'); var x = c.cx, y = c.cy; c.rkA = [c.fx('rk_circle', { x: x, y: y, R: R, hit: Z, dur: Z + 0.5 }), c.fx('rk_moon', { x: x, y: y, R: R, hit: Z, dur: Z + BR + 1.6 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.rkA || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { var x = c.cx, y = c.cy; c.fx('rk_pillar', { x: x, y: y, R: R, big: big, brk: BR, dur: BR + 1.8 }); c.fx('rk_snow', { x: x, y: y, dur: 5 }); c.sfx('iceShot').boom('quakeHit').shake(0.34).stop(0.07).flash('#eaf8ff', 0.06).light(x, y, 44, '#cfeaff', 0.8, 0.8); K.G.buzz(c, [60, 30, 60]);
      c.at(BR, function (c2) { c2.sfx('iceBreak').boom('hf_ice').shake(0.44).stop(0.07).flash('#ffffff', 0.05); K.G.buzz(c, [80, 40, 150]); }); },
    zone: function (c) { c.fx('rk_ice', { x: c.cx, y: c.cy, R: R, dur: S.zone.dur + 0.4 }); } });
});

// ───────── 렌지 · 뱀처럼 늘어나 무는 마디 칼과 뼈 뱀의 입 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 차례: 등뼈 마디가 이어진 칼이 뱀처럼 굽이치며 뻗어 문다 (rj_whip: 첫 박자는 위로, 둘째 박자는 아래로 굽이친다, 무는 순간 턱이 닫힌다)
//   → 끝 박자 앞에 뼈 뱀이 고개를 높이 들고 입을 벌려 주홍 빛을 모은다 → 굵은 빛줄기가 줄을 꿰뚫는다 (rj_blast: 검붉은 겉, 주홍, 흰 속의 세 겹과 줄을 따라 퍼지는 고리)
//   → 땅에 달아오른 홈이 남아 식어 가고, 풀린 뼈 마디가 떨어져 잠깐 남는다 (이 영웅만의 여운). 함께 쓰던 타격 조각은 쓰지 않는다
function rjSeg(g, x, y, rot, s, k, a) { fr(g, x, y, rot, function () { g.globalAlpha = a; poly(g, [[-s * 1.15, -s * 0.72], [s * 0.95, -s * 0.55], [s * 1.2, 0], [s * 0.95, s * 0.55], [-s * 1.15, s * 0.72]], '#2a1a14'); poly(g, [[-s * 0.95, -s * 0.5], [s * 0.8, -s * 0.36], [s, 0], [s * 0.8, s * 0.36], [-s * 0.95, s * 0.5]], k % 2 ? '#c8c0b0' : '#a89880'); poly(g, [[-s * 0.95, -s * 0.5], [s * 0.8, -s * 0.36], [s * 0.86, -s * 0.1], [-s * 0.9, -s * 0.2]], '#f0ead8'); poly(g, [[-s * 0.3, -s * 0.6], [s * 0.1, -s * 1.3], [s * 0.45, -s * 0.5]], '#2a1a14'); poly(g, [[-s * 0.16, -s * 0.62], [s * 0.1, -s * 1.06], [s * 0.34, -s * 0.54]], '#f0ead8'); g.fillStyle = '#5a1a0a'; g.fillRect(-s * 1.5, -s * 0.2, s * 0.45, s * 0.4); }); }      // 등뼈 마디 하나: 어두운 테, 뼈빛, 밝은 윗면, 등의 가시, 붉은 이음줄
function rjHead(g, x, y, rot, s, open, a, eye) { fr(g, x, y, rot, function () { g.globalAlpha = a; var j = open * s * 0.9;      // 뼈 뱀 머리: 위턱과 아래턱이 벌어지고 닫힌다
  poly(g, [[-s, -s * 0.95], [s * 0.7, -s * 0.9], [s * 2.3, -s * 0.2 - j], [s * 2.1, s * 0.1 - j], [s * 0.4, 0], [-s, s * 0.1]], '#2a1a14'); poly(g, [[-s * 0.8, -s * 0.76], [s * 0.66, -s * 0.72], [s * 2.05, -s * 0.16 - j], [s * 0.4, -s * 0.16], [-s * 0.8, -s * 0.08]], '#e8e0d0'); poly(g, [[-s * 0.8, -s * 0.76], [s * 0.66, -s * 0.72], [s * 1.3, -s * 0.5 - j * 0.5], [-s * 0.7, -s * 0.5]], '#fffaf0');
  poly(g, [[-s, s * 0.15], [s * 0.4, s * 0.1], [s * 2.0, s * 0.3 + j], [s * 1.85, s * 0.6 + j], [s * 0.3, s * 0.8], [-s, s * 0.7]], '#2a1a14'); poly(g, [[-s * 0.8, s * 0.26], [s * 0.4, s * 0.24], [s * 1.8, s * 0.42 + j], [s * 0.3, s * 0.64], [-s * 0.8, s * 0.56]], '#c8c0b0');
  poly(g, [[s * 1.3, -s * 0.18 - j * 0.6], [s * 1.5, s * 0.3 - j * 0.6], [s * 1.7, -s * 0.16 - j * 0.75]], '#fffaf0'); poly(g, [[s * 0.8, -s * 0.16 - j * 0.3], [s * 0.96, s * 0.2 - j * 0.3], [s * 1.12, -s * 0.16 - j * 0.4]], '#fffaf0'); poly(g, [[s * 1.1, s * 0.36 + j * 0.6], [s * 1.26, 0 + j * 0.6], [s * 1.42, s * 0.38 + j * 0.7]], '#fffaf0');      // 송곳니
  poly(g, [[-s * 0.5, -s * 0.9], [-s * 1.7, -s * 1.7], [-s * 0.9, -s * 0.8]], '#2a1a14'); poly(g, [[-s * 0.58, -s * 0.92], [-s * 1.42, -s * 1.46], [-s * 0.86, -s * 0.84]], '#e8e0d0'); ob(g, s * 0.36, -s * 0.44, s * 0.28, s * 0.22, '#2a1a14'); ob(g, s * 0.4, -s * 0.44, s * 0.16, s * 0.13, '#ff3a1a'); });
  if (eye > 0) K.G.glow(g, x + cos(rot) * s * 0.4, y + sin(rot) * s * 0.4 - s * 0.4, s * 0.9, '#ff5a2a', a * eye); }
kind('rj_whip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.15), ca = cos(p.a), sa = sin(p.a), nx = -sa, ny = ca, i, n = w4low(V) ? 6 : 9, S = [], LL = p.len * 16, side = p.n % 2 ? -1 : 1;
  if (p.fire) {      // 끝 박자 앞: 고개를 높이 들고 입 안에 빛을 모은다. 쏜 뒤에는 반동으로 젖혀진다
    var q = u01(el / p.chg), rec = el > p.chg ? Math.max(0, 1 - (el - p.chg) / 0.25) : 0, up = 16 * out(q);
    for (i = 0; i <= n; i++) { var u = i / n, d = 6 + 24 * u - 5 * rec * u; S.push([x + ca * d + nx * sin(u * PI * 1.5) * 5 * side, y - 4 + sa * d + ny * sin(u * PI * 1.5) * 5 * side - up * u * u - sin(PI * u) * 5]); }
    for (i = 0; i < n; i++) rjSeg(g, S[i][0], S[i][1], Math.atan2(S[i + 1][1] - S[i][1], S[i + 1][0] - S[i][0]), 4.6 - 0.8 * (i / n), i, a);
    var H = S[n], hr = p.a + 0.12 * (ca >= 0 ? 1 : -1) - 0.3 * rec * (ca >= 0 ? 1 : -1), mx = H[0] + cos(hr) * 11, my = H[1] + sin(hr) * 11 + 1;
    rjHead(g, H[0], H[1], hr, 5.6, 0.3 + 0.7 * q, a, q);
    if (el < p.chg + 0.1) { G.orb(g, mx, my, 2 + 5 * q, '#ff7a2a', a); if (!V.calmN) { G.lines(g, mx, my, 7 + 18 * (1 - q), 14 + 30 * (1 - q), 9, 3, '#fff0d0', a * q * 0.8); G.glow(g, mx, my, 10 + 8 * q, '#ff5a1c', a * 0.5 * q); } }
    return; }
  var go = out(u01(f / 0.42)), bite = u01((f - 0.42) / 0.14), back = u01((f - 0.7) / 0.3), L = LL * go * (1 - back * 0.5);      // 굽이치며 뻗어 문다
  for (i = 0; i <= n; i++) { var u2 = i / n, d2 = 8 + L * u2, w = sin(u2 * PI * 2 + f * 9) * 6 * (1 - u2 * 0.6) * (1 - go * 0.4) + sin(PI * u2) * 9 * side; S.push([x + ca * d2 + nx * w, y - 6 + sa * d2 + ny * w]); }
  for (i = 0; i < n; i++) rjSeg(g, S[i][0], S[i][1], Math.atan2(S[i + 1][1] - S[i][1], S[i + 1][0] - S[i][0]), 4.4 - 1 * (i / n), i, a);
  rjHead(g, S[n][0], S[n][1], Math.atan2(S[n][1] - S[n - 1][1], S[n][0] - S[n - 1][0]), 5, bite > 0 ? 1 - out(bite) : 0.4 + 0.6 * go, a, 0.5);
  (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.12 - k * 0.02) / 0.3); if (h <= 0 || h >= 1) return; var s2, j;      // 맞은 자리: 위아래에서 닫히는 뼈 송곳니 자국과 뼈가루
    for (s2 = -1; s2 <= 1; s2 += 2) for (j = -1; j <= 1; j += 2) { var gap = 7 * (1 - out(u01(h * 2.5))) + 1; g.save(); g.globalAlpha = 1 - h * h; poly(g, [[b[0] + j * 3.4 - 2, b[1] - 6 + s2 * gap + s2 * 4.6], [b[0] + j * 3.4 + 2, b[1] - 6 + s2 * gap + s2 * 4.6], [b[0] + j * 3.4, b[1] - 6 + s2 * gap - s2 * 1.4]], '#2a1a14'); poly(g, [[b[0] + j * 3.4 - 1.2, b[1] - 6 + s2 * gap + s2 * 4], [b[0] + j * 3.4 + 1.2, b[1] - 6 + s2 * gap + s2 * 4], [b[0] + j * 3.4, b[1] - 6 + s2 * gap - s2 * 0.4]], '#fffaf0'); g.restore(); }
    if (!V.calmN) G.sparks(g, b[0], b[1] - 6, h, k + p.n * 3 + 2, '#f0ead8', { n: 4, r: 14, up: 0.5 }); });
} });
kind('rj_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, low = w4low(V), ca = cos(p.a), sa = sin(p.a), x0 = x + ca * 38, y0 = y - 18 + sa * 38, LL = p.len * 16, x1 = x + ca * (LL + 26), y1 = y - 4 + sa * (LL + 26), bx = x + ca * 14, by = y + sa * 14, i, q, a, cool = u01((el - 0.5) / (p.dur - 0.5)), tail = 1 - u01((el - (p.dur - 0.6)) / 0.6), W = p.big ? 9 : 6;
  g.save(); g.lineCap = 'round'; g.globalAlpha = (1 - cool * cool) * 0.7; g.strokeStyle = '#140a06'; g.lineWidth = W * 1.1; g.beginPath(); g.moveTo(bx + ca * 14, by + 6 + sa * 14); g.lineTo(bx + ca * LL, by + 6 + sa * LL); g.stroke();      // 땅에 남는 그을린 홈
  if (cool < 0.7) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - cool / 0.7) * 0.8; g.strokeStyle = '#ff5a1c'; g.lineWidth = W * 0.45; g.stroke(); g.strokeStyle = '#ffd0a0'; g.lineWidth = 1; g.stroke(); } g.restore();
  if (el < 0.5) { a = el < 0.3 ? 1 : (0.5 - el) / 0.2; var wv = V.calmN ? 1 : 0.85 + 0.15 * sin(el * 60);      // 세 겹의 빛줄기
    G.streak(g, x0, y0, x1, y1, W * 2.4 * wv, '#c8200c', a * 0.45); G.streak(g, x0, y0, x1, y1, W * 1.1 * wv, '#ff7a2a', a * 0.75); G.streak(g, x0, y0, x1, y1, W * 0.32, '#fff0d0', a * 0.8);
    if (!V.calmN) for (i = 0; i < 4; i++) { q = u01(el / 0.4 - i * 0.12); if (q <= 0 || q >= 1) continue; g.save(); g.translate(x0 + (x1 - x0) * (0.15 + 0.8 * q), y0 + (y1 - y0) * (0.15 + 0.8 * q)); g.rotate(p.a); g.globalCompositeOperation = 'lighter'; g.strokeStyle = i % 2 ? '#fff0d0' : '#ffb07a'; g.lineWidth = 1.8; g.globalAlpha = (1 - q) * a; g.beginPath(); g.ellipse(0, 0, 3 + 3 * q, W * 1.4 + 8 * q, 0, 0, PI2); g.stroke(); g.restore(); }      // 빛줄기를 타고 퍼지는 고리
    G.ring(g, x0, y0, 6 + 26 * out(el / 0.5), '#ffb07a', (1 - el / 0.5) * 0.9, { w: 2.4, sq: 0.9 }); }
  (p.pts || []).forEach(function (b, k) { var h = u01((el - k * 0.02) / 0.5); if (h <= 0 || h >= 1) return; if (!V.calmN) { G.fire(g, b[0], b[1] + 3, 6, 14 * (1 - h * h) + 3, time, k + 2, 1 - h * h); G.ring(g, b[0], b[1] + 4, 4 + 12 * out(h), '#ff7a2a', (1 - h) * 0.85, { w: 1.8, sq: 0.5 }); } });      // 꿰뚫린 적: 몸에 잠깐 붙는 주홍 불
  for (i = 0; i < (low ? 3 : 7); i++) { var d = el - 0.25 - i * 0.05, u = u01(d / 0.5); if (d <= 0) continue; var gx = x + ca * (14 + i * 6) + (hs(i, 3) - 0.5) * 18, gy = y + 8 + sa * (14 + i * 6) + (hs(i, 4) - 0.5) * 8; rjSeg(g, gx, gy - 26 * (1 - u) * (1 - u) - (u < 1 ? 6 * sin(PI * u) : 0), u < 1 ? u * (5 + 4 * hs(i, 5)) : hs(i, 6) * 2, 3.6, i, tail * Math.min(1, d / 0.08) * (u < 1 ? 1 : 0.85)); }      // 풀린 뼈 마디가 떨어져 남는다
  q = u01((el - 0.2) / (p.dur - 0.2)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 2 : 4); i++) G.puff(g, bx + ca * LL * (i + 0.5) / 4, by - 2 + sa * LL * (i + 0.5) / 4, q, i * 5 + 2, '#4a3a34', 0.45, { n: 3, r: 10, s: 8, rise: 22 });
  if (!low) for (i = 0; i < 3; i++) G.embers(g, bx + ca * LL * (i + 0.5) / 3, by + 4 + sa * LL * (i + 0.5) / 3, 22, 26, time, i + 2, '#ff8a3a', 4, (1 - cool) * 0.9);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('renji', big)], B = S.beats, chg = Math.min(0.5, B[2] - B[1] - 0.05);
  K.reg('renji', big, { motion: big ? '뼈 뱀의 입에서 굵은 빛 쏘기' : '마디 칼로 물고 주홍 빛 쏘기',
    cast: function (c) { start(c, '#ff7a2a', 'back'); c.sfx('hf_whip'); K.G.buzz(c, 12); c.rjAll = [];
      c.at(B[2] - chg, function (c2) { if (c.rjOff) return; c.rjAll.push(c2.fx('rj_whip', { x: c.ux, y: c.uy, a: c.ang, len: S.len, fire: 1, chg: chg, n: 0, big: big, dur: chg + 0.9 })); c2.sfx('charge'); }); },      // 끝 박자 앞: 입 안에 빛을 모은다
    cancel: function (c) { c.rjOff = true; (c.rjAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = w4pts(c, 8); c.rjAll = c.rjAll || [];
      if (L) { c.rjAll.push(c.fx('rj_blast', { x: c.ux, y: c.uy, a: c.ang, len: S.len, pts: P, big: big, dur: 2.6 })); c.boom('quakeHit').flash('#ff7a2a', 0.05); }
      else c.rjAll.push(c.fx('rj_whip', { x: c.ux, y: c.uy, a: c.ang, len: S.len, pts: P, n: i, big: big, dur: Math.min(0.4, B[i + 1] - B[i] + 0.12) }));
      c.sfx(L ? 'hf_laser' : 'slash').shake(L ? (big ? 0.42 : 0.32) : 0.13).stop(L ? 0.07 : 0.025); K.G.buzz(c, L ? [80, 40, 150] : 24); burstAll(c, L ? ['#ff7a2a', '#fff0d0'] : ['#c8c0b0'], L ? 4 : 2); } });
});

// ───────── 야마모토 · 칼끝에서 퍼지는 불 고리 ─────────
//   둘째 마당 다듬기: 칼을 뽑는 동안 발밑이 달아오르고 칼날을 따라 불이 오른다 (ym_draw). 불 고리는 그을린 테 위에 붉은 · 주황 · 노랑의 세 겹과
//   테를 따라 이는 불꽃으로 퍼지고 (ym_ring), 끝 박자에는 가운데서 불기둥이 솟고 (각성은 빨려 든 뒤) 그을린 땅에 불씨가 오래 남는다 (ym_pyre). 붓은 K.G
//   둘째 마당 다시 그리기: 불 고리는 가는 테가 아니라 불의 벽이다 (뒤쪽 불꽃은 몸들 밑 ym_ring, 앞쪽 불꽃은 몸들 위 ym_wall). 박자마다 더 바깥까지 퍼지고,
//   지나간 자리에 그을린 테와 불씨가 하나씩 남는다 (ym_scorch). 맞은 적은 흰 번쩍임 대신 몸에 잠깐 불이 붙는다 (ymBurn). 끝 박자의 불기둥은 화면 위까지 솟는다
kind('ym_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.3), dr = out(u01(el / p.hit)), bl = 6 + 20 * dr;
  G.soft(g, x, y + 5, 26, '#1c0c06', a * 0.6, 0.5); G.glow(g, x, y + 4, 20, '#ff6a1a', a * (0.2 + 0.25 * dr), 0.5);
  g.save(); g.globalAlpha = a; g.translate(x + p.s * 8, y - 6); g.rotate(-PI / 2 + p.s * 0.5);
  g.fillStyle = '#14100a'; g.fillRect(-9, -2, 10, 4); g.fillStyle = '#6a4a2c'; g.fillRect(-8.4, -1.3, 9, 2.6); g.fillStyle = '#14100a'; g.fillRect(0, -1.8, bl + 1, 3.6); g.fillStyle = '#d8dce8'; g.fillRect(0.6, -1, bl, 2); g.fillStyle = '#ffffff'; g.fillRect(0.6, -1, bl, 0.7); g.restore();
  if (!V.calmN) G.fire(g, x + p.s * (8 + 6 * dr), y - 8 - bl * 0.7, 7, 10 + 10 * dr, time, 3, a * dr);
} });
function ymBurn(g, V, b, h, k, time) { var G = K.G; if (h <= 0 || h >= 1) return; if (!V.calmN) { G.fire(g, b[0], b[1] + 3, 6, 15 * (1 - h * h) + 3, time, k + 2, 1 - h * h); G.ring(g, b[0], b[1] + 4, 4 + 10 * out(h), '#ff8a2a', (1 - h) * 0.8, { w: 1.6, sq: 0.5 }); } }      // 불 고리가 지나간 적: 몸에 잠깐 붙는 불
kind('ym_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 불의 벽이 고리로 퍼진다 (각성의 끝은 거꾸로 빨려 든다)
  var G = K.G, q = p.inward ? 1 - out(f) : out(f), R = 8 + q * (p.R - 8), a = 1 - f * f, i, n = w4low(V) ? 9 : 18; y += 4;
  G.soft(g, x, y, R * 1.15, '#1c0c06', a * 0.45, 0.5);
  G.ring(g, x, y, R, '#c8200c', a * 0.9, { w: 9 * a + 2, sq: 0.5, core: false }); G.ring(g, x, y, R, '#ff6a1a', a * 0.95, { w: 5 * a + 1.4, sq: 0.5, core: false }); G.ring(g, x, y, R, '#ffd060', a, { w: 2, sq: 0.5 });
  if (!V.calmN) for (i = 0; i < n; i++) { var an = i / n * PI2 + f * (p.inward ? -2 : 1) + p.n; if (sin(an) < 0) G.fire(g, x + cos(an) * R, y + sin(an) * R * 0.5 + 1, 7, 20 * a + 5, time, i, a * 0.95); }      // 뒤쪽 불꽃 (몸들 밑)
  (p.pts || []).forEach(function (b, k) { ymBurn(g, V, b, u01(f * 1.2), k, time); });
} });
kind('ym_wall', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고리의 앞쪽 불꽃 (몸들 위)
  var q = p.inward ? 1 - out(f) : out(f), R = 8 + q * (p.R - 8), a = 1 - f * f, i, n = w4low(V) ? 9 : 18; y += 4; if (V.calmN) return;
  for (i = 0; i < n; i++) { var an = i / n * PI2 + f * (p.inward ? -2 : 1) + p.n; if (sin(an) >= 0) K.G.fire(g, x + cos(an) * R, y + sin(an) * R * 0.5 + 1, 7, 20 * a + 5, time, i, a * 0.95); }
} });
kind('ym_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고리가 지나간 자리에 남는 그을린 테와 불씨 (박자마다 하나씩 더 바깥에)
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.8), i, k, low = w4low(V); y += 4; if (!(a > 0)) return;
  for (k = 0; k < p.R.length; k++) { var d = el - p.at[k] - 0.35; if (d <= 0) continue; var ra = a * Math.min(1, d / 0.2), hot = 1 - u01(d / 1.1);
    g.save(); g.globalAlpha = ra * 0.6; g.strokeStyle = '#140a06'; g.lineWidth = 5; g.setLineDash([11, 3, 6, 4]); g.beginPath(); g.ellipse(x, y, p.R[k], p.R[k] * 0.5, 0, 0, PI2); g.stroke(); g.restore(); if (hot > 0) G.ring(g, x, y, p.R[k], '#ff5a1c', ra * hot * 0.7, { w: 1.6, sq: 0.5, core: false });
    if (!low) for (i = 0; i < 6; i++) { var an = i / 6 * PI2 + k * 0.5, fl = 0.5 + 0.5 * sin(time * 5 + i * 2 + k); G.glow(g, x + cos(an) * p.R[k], y + sin(an) * p.R[k] * 0.5, 2.6, '#ff8a2a', ra * (0.3 + 0.5 * fl) * (0.35 + 0.65 * hot)); } }
} });
kind('ym_pyre', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝 박자: 가운데서 화면 위까지 솟는 불기둥, 갈라져 달아오른 땅, 오래 남는 불씨와 연기
  var G = K.G, el = f * p.dur, low = w4low(V), cool = u01((el - 0.6) / (p.dur - 0.6)), a = 1 - cool * cool, q, i, an, d0 = p.big ? 0.12 : 0; y += 4;
  G.soft(g, x, y, 70, '#1c0c06', a * 0.6, 0.5); G.crack(g, x, y - 4, 52 * (V.calmN ? 1 : out(el / 0.16)), 8, a * 0.9, cool < 0.8 ? '#ff6a1a' : null);
  q = u01((el - d0) / 0.9); if (q > 0 && q < 1 && !V.calmN) { var w = (p.big ? 22 : 17) * (0.5 + 0.5 * out(q * 4)) * (1 - q * q * 0.6), h = (p.big ? 230 : 180) * out(q * 3);
    G.pillar(g, x, y, w, h, '#ff5a1c', (1 - q * q) * 0.85); G.pillar(g, x, y, w * 0.5, h * 0.96, '#ffb03a', (1 - q) * 0.9); for (i = -1; i <= 1; i++) G.fire(g, x + i * w * 0.7, y + 3, 13, (70 - Math.abs(i) * 24) * (1 - q * 0.6), time, 5 + i, 1 - q); }
  q = u01((el - d0) / 0.55); if (q > 0) G.ring(g, x, y, 10 + 70 * out(q), '#ff8a2a', (1 - q) * 0.95, { w: 5 * (1 - q) + 1, sq: 0.5 });
  (p.pts || []).forEach(function (b, k) { ymBurn(g, V, b, u01((el - d0) / 0.9), k, time); });
  q = u01((el - 0.3) / (p.dur - 0.3)); if (q > 0 && !V.calmN) for (i = 0; i < (low ? 3 : 6); i++) { an = i / 6 * PI2 + 0.4; G.puff(g, x + cos(an) * 34, y - 2 + sin(an) * 17, q, i * 3 + 1, '#4a3a34', 0.45, { n: 3, r: 13, s: 9, rise: 24 }); }
  if (!low) G.embers(g, x, y, 110, 34, time, 6, '#ff8a3a', 12, a * 0.9);
} });
[false, true].forEach(function (big) {
  var RR = [40, 52, 64];
  K.reg('yamamoto', big, { motion: big ? '퍼진 불 고리를 거꾸로 빨아들이기' : '칼을 뽑아 불 고리를 세 번 퍼뜨리기',
    cast: function (c) { var B = start(c, '#ff6a1a', 'sink'); c.sfx('fire'); c.ymAll = [c.fx('ym_draw', { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1, hit: B[0], dur: B[B.length - 1] + 0.4 }), c.fx('ym_scorch', { x: c.ux, y: c.uy, R: RR, at: B, dur: B[B.length - 1] + 2.6 })]; K.G.buzz(c, 14); },
    cancel: function (c) { (c.ymAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = w4pts(c, 10); c.ymAll = c.ymAll || [];
      if (L) c.ymAll.push(c.fx('ym_pyre', { x: c.ux, y: c.uy, pts: P, big: big, dur: 2.8 }));
      c.ymAll.push(c.fx('ym_ring', { x: c.ux, y: c.uy, inward: big && L, pts: L ? null : P, R: RR[Math.min(2, i)], n: i * 0.4, dur: 0.6 }), c.fx('ym_wall', { x: c.ux, y: c.uy, inward: big && L, R: RR[Math.min(2, i)], n: i * 0.4, dur: 0.6 }));
      c.boom(L ? 'fireRoar' : 'fire').shake(L ? (big ? 0.45 : 0.36) : 0.14).stop(L ? 0.08 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 26); if (L) c.boom('quakeHit').flash('#ff8a2a', 0.05); burstAll(c, ['#ffb03a', '#ff6a1a'], 3); } });
});

function w4spout(g, x, y, w, h, q, seed) {      // 물기둥 하나 (솟았다가 가늘어지며 무너지고 꼭대기에서 물방울이 튄다)
  var rise = out(q * 3.2), fall = u01((q - 0.42) / 0.58), hh = h * rise * (1 - 0.3 * fall), ww = w * (1 - 0.55 * fall), a = 1 - fall * fall, L, k, i, dq, px, py, wob = sin(q * 9 + seed) * w * 0.25;
  if (!(a > 0) || hh < 1) return; var cols = ['#1478ad', '#6fd8f2', '#f4ffff'], ks = [1, 0.62, 0.26], as = [0.55, 0.75, 0.95];
  g.save();
  for (L = 0; L < 3; L++) { k = ks[L]; g.globalAlpha = a * as[L]; g.fillStyle = cols[L];
    g.beginPath(); g.moveTo(x - ww * k * 1.25, y); g.quadraticCurveTo(x - ww * k * 0.45 + wob, y - hh * 0.5, x - ww * k * 0.95, y - hh * (0.84 + 0.1 * k)); g.quadraticCurveTo(x - ww * k * 0.4, y - hh * (1.04 - 0.1 * L), x, y - hh * (1 - 0.06 * L));
    g.quadraticCurveTo(x + ww * k * 0.4, y - hh * (1.04 - 0.1 * L), x + ww * k * 0.95, y - hh * (0.84 + 0.1 * k)); g.quadraticCurveTo(x + ww * k * 0.45 + wob, y - hh * 0.5, x + ww * k * 1.25, y); g.fill(); }
  g.globalAlpha = a * 0.9; for (i = 0; i < 4; i++) ob(g, x + (hs(i, seed + 5) - 0.5) * ww * 1.9, y - hh * (0.9 + 0.12 * hs(i, seed + 6)), ww * (0.32 + 0.3 * hs(i, seed + 7)), ww * (0.32 + 0.3 * hs(i, seed + 7)), '#ffffff');
  g.globalAlpha = a; for (i = 0; i < 6; i++) { dq = q * (0.8 + 0.5 * hs(i, seed)); px = x + (hs(i, seed + 1) - 0.5) * w * 4.4 * dq; py = y - hh * 0.9 - h * 0.5 * hs(i, seed + 2) * dq * 2 + h * 1.3 * dq * dq; if (py > y) continue; ob(g, px, py, 1.6, 2, '#8fe4f6'); ob(g, px - 0.5, py - 0.6, 0.7, 0.8, '#ffffff'); }
  g.restore();
}
function w4wet(g, V, b, h, fin, k) { var G = K.G, i, n = fin ? 7 : 5; if (h <= 0 || h >= 1 || V.calmN) return;      // 물에 맞은 자리: 왕관 꼴로 튀는 물방울과 발밑의 물결 (흰 덩어리 대신)
  G.ring(g, b[0], b[1] + 5, 4 + (fin ? 14 : 10) * out(h), '#9fe8ff', (1 - h) * 0.85, { w: 1.6, sq: 0.5 });
  g.save(); g.globalAlpha = 1 - h * h; for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) * 0.5, d = (fin ? 15 : 11) * out(h), px = b[0] + cos(an) * d, py = b[1] - 2 + sin(an) * d + 12 * h * h, s2 = 1.5 + 0.9 * hs(i, k + 2); poly(g, [[px, py - s2 * 1.8], [px + s2, py], [px, py + s2], [px - s2, py]], '#0e6fa3'); ob(g, px, py, s2 * 0.72, s2 * 0.72, '#8fe4f6'); ob(g, px - s2 * 0.25, py - s2 * 0.3, s2 * 0.3, s2 * 0.3, '#ffffff'); } g.restore(); }
function w4sea(g, x, y, R, a, time, calm) { var G = K.G, i;      // 검푸른 물 웅덩이: 깊은 물 · 얕은 물 · 돌아드는 흰 물살
  G.soft(g, x, y, R * 1.3, '#04213a', a * 0.8, 0.5); G.soft(g, x, y, R * 0.9, '#0e6fa3', a * 0.6, 0.5);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.translate(x, y); g.scale(1, 0.5);
  for (i = 0; i < 5; i++) { var t = calm ? i : time * (2.4 - i * 0.3) + i * 1.4, r = R * (0.25 + i * 0.16); g.globalAlpha = a * 0.7; g.strokeStyle = i % 2 ? '#e0f4ff' : '#4fd0ee'; g.lineWidth = i % 2 ? 1.1 : 1.8; g.beginPath(); g.arc(0, 0, r, t, t + 2.2); g.stroke(); }
  g.restore(); }
// ───────── 네이머 · 황금 삼지창, 땅을 삼킨 소용돌이와 하늘까지 솟는 물기둥 ─────────
//   황금 삼지창이 내리꽂히면 땅이 짙푸른 소용돌이로 바뀐다 (nm_whirl: 안으로 감기는 물살과 흰 거품) → 박자마다 가운데에서 물기둥이 솟고 물왕관이 벌어진다 (nm_spout)
//   → 끝 박자에는 물기둥이 화면 위까지 치솟고 물의 벽이 둥글게 일어나 밖으로 밀려간다 → 솟은 물이 비가 되어 내리고, 잔잔해진 물 위에 빗방울 동그라미와 삼지창이 남는다 (이 영웅만의 여운)
function nmSea() {      // 내려다본 소용돌이 (160 × 160): 깊은 가운데로 감겨 드는 물살
  return K.F4.bake('nm_sea', 160, 160, 2.5, function (q) { var F = K.F4, i, j, an, r, w; q.beginPath(); q.arc(80, 80, 79, 0, PI2); q.clip(); q.fillStyle = F.rg(q, 80, 80, 0, 80, [0, '#010a1c', 0.22, '#052848', 0.6, '#0b5a8c', 1, '#1a86b0']); q.fillRect(0, 0, 160, 160);
    function arm(a0, turn, C, wd, al, gap) { q.globalAlpha = al; q.strokeStyle = C; for (j = 0; j < 34; j++) { if (gap && hs(j * 3 + Math.round(a0 * 9), 5) < gap) continue; r = 76 - j * 2.05; an = a0 + Math.pow(j / 34, 1.25) * turn; var r1 = r - 2.3, a1 = a0 + Math.pow((j + 1.15) / 34, 1.25) * turn; q.lineWidth = wd * (0.35 + r / 80); q.beginPath(); q.arc(80, 80, (r + r1) / 2, an, a1); q.stroke(); } }
    for (i = 0; i < 9; i++) arm(i * PI2 / 9, 5.4, i % 2 ? '#0a3f6e' : '#2aa0c8', 6.5, 0.5); for (i = 0; i < 11; i++) arm(i * PI2 / 11 + 0.2, 5, '#6fe0f0', 2, 0.5, 0.25); for (i = 0; i < 8; i++) arm(i * PI2 / 8 + 0.5, 5.2, '#f4ffff', 1.4, 0.85, 0.5);
    q.globalAlpha = 1; for (i = 0; i < 120; i++) { an = hs(i, 3) * PI2; r = 76 - 10 * hs(i, 5) * hs(i, 7); q.fillStyle = i % 3 ? '#dff8ff' : '#8fdcf0'; q.beginPath(); q.arc(80 + cos(an) * r, 80 + sin(an) * r, 0.8 + 2.2 * hs(i, 9), 0, PI2); q.fill(); } });
}
function nmCol() {      // 물기둥의 결: 위로 달리는 물줄기 (40 × 160, 위아래로 이어진다)
  return K.F4.bake('nm_col', 40, 160, 2, function (q) { var i, j, F = K.F4, x, y, l; q.fillStyle = F.lg(q, 0, 0, 40, 0, [0, '#06406e', 0.22, '#1a8cc0', 0.45, '#9ff0fb', 0.6, '#48c4e4', 0.85, '#0f6ea6', 1, '#04345c']); q.fillRect(0, 0, 40, 160); for (i = 0; i < 90; i++) { x = 2 + hs(i, 3) * 36; y = hs(i, 5) * 160; l = 14 + 40 * hs(i, 7); q.strokeStyle = i % 4 === 0 ? '#ffffff' : i % 4 === 1 ? '#07508a' : i % 4 === 2 ? '#bff6ff' : '#38b4dc'; q.globalAlpha = 0.35 + 0.45 * hs(i, 9); q.lineWidth = 0.6 + 1.8 * hs(i, 11); for (j = -1; j < 2; j++) { q.beginPath(); q.moveTo(x, y + j * 160); q.quadraticCurveTo(x + (hs(i, 13) - 0.5) * 5, y + j * 160 + l / 2, x, y + j * 160 + l); q.stroke(); } } });
}
function nmFoam(g, x, y, r, sd, a) { var i, n = 9, k, an, px, py, s; for (k = 0; k < 3; k++) { g.fillStyle = ['#2a90bc', '#b4ecf8', '#ffffff'][k]; g.globalAlpha = a; g.beginPath(); for (i = 0; i < n; i++) { an = i / n * PI2 + sd; s = r * (0.34 + 0.24 * hs(i, sd + 3)) * (1 - k * 0.24); px = x + cos(an) * r * 0.72 - k * r * 0.05; py = y + sin(an) * r * 0.34 - k * r * 0.1; g.moveTo(px + s, py); g.arc(px, py, s, 0, PI2); } g.fill(); } }
function nmSpout(g, V, x, y, w, h, q, sd, tall) {      // 물기둥: 밑동이 넓게 퍼지고 꼭대기는 거품 왕관으로 벌어진다
  var F = K.F4, up = out(u01(q / 0.22)), dn = u01((q - 0.5) / 0.5), H = h * up * (1 - 0.55 * dn * dn), W = w * (1 - 0.5 * dn), a = 1 - dn * dn * dn, i, n = 10, L = [], R = [], u, ww, wob, off, c = nmCol(); if (!(a > 0) || !c || H < 2) return; g.save(); g.globalAlpha *= a; var A = g.globalAlpha;
  for (i = 0; i <= n; i++) { u = i / n; wob = V.calmN ? 0 : sin(u * 7 - q * 22 + sd) * W * 0.1 * u; ww = W * (0.62 + 0.9 * Math.pow(1 - u, 4) + (tall ? 0.12 : 0.5) * u * u * u); L.push([x - ww + wob, y - H * u]); R.unshift([x + ww + wob, y - H * u]); }
  g.save(); F.path(g, L.concat(R)); g.fillStyle = '#05305a'; g.fill(); g.lineJoin = 'round'; g.strokeStyle = '#05305a'; g.lineWidth = 2.6; g.stroke(); g.clip(); g.imageSmoothingEnabled = true; off = (q * 620) % 160; for (i = -1; i * 160 - off < H + 10; i++) g.drawImage(c, x - W * 1.7, y - H + i * 160 - off + 160 - 160, W * 3.4, 160.5); g.globalCompositeOperation = 'lighter'; g.fillStyle = F.lg(g, 0, y - H, 0, y, [0, 'rgba(210,250,255,.5)', 0.25, 'rgba(120,220,255,.05)', 0.75, 'rgba(60,180,230,.1)', 1, 'rgba(200,250,255,.6)']); g.fillRect(x - W * 2, y - H, W * 4, H); g.restore();
  g.lineCap = 'round'; g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#c8f8ff'; g.lineWidth = 1.1; g.globalAlpha = A * 0.8; F.curve(g, L, true); g.stroke(); F.curve(g, R, true); g.stroke(); g.globalCompositeOperation = 'source-over'; if (!tall) { nmFoam(g, x, y - H, W * 1.5, sd, A); } nmFoam(g, x, y + 1, W * 1.9 + 3, sd + 2, A * (1 - dn)); g.restore();
  for (i = 0; i < 12; i++) { u = q * (1 + 0.5 * hs(i, sd)) - 0.08; if (u <= 0) continue; var s2 = hs(i, sd + 1) - 0.5, px = x + s2 * (W * 2 + 90 * u), py = y - Math.min(H, tall ? 110 : H) - 30 * u * (1 - hs(i, sd + 2)) + 150 * u * u; if (py > y + 6 || u > 1) continue; g.save(); g.globalAlpha *= a; ob(g, px, py, 2.6 - u, 3.4 - u, '#0b6ca0'); ob(g, px, py, 1.9 - u * 0.7, 2.6 - u, '#9cecfa'); ob(g, px - 0.6, py - 0.9, 0.8, 1, '#ffffff'); g.restore(); }
}
function nmWall(g, x, y, R, h, a, front) {      // 둥글게 일어난 물의 벽 (뒤쪽 반 · 앞쪽 반)
  var F = K.F4, i, n = 26, A = [], B = [], C = [], an, b; if (!(a > 0)) return; for (i = 0; i <= n; i++) { an = (front ? 0 : PI) + PI * i / n; b = h * (0.8 + 0.28 * sin(i * 1.9 + R * 0.05) + 0.16 * sin(i * 4.3)); A.push([x + cos(an) * R, y + sin(an) * R * 0.5]); B.push([x + cos(an) * (R + b * 0.2), y + sin(an) * (R + b * 0.2) * 0.5 - b]); C.push([x + cos(an) * (R + b * 0.34), y + sin(an) * (R + b * 0.34) * 0.5 - b * 0.82]); }
  g.save(); g.globalAlpha *= a; F.path(g, A.concat(B.slice().reverse())); g.fillStyle = F.lg(g, 0, y - R * 0.5 - h, 0, y + R * 0.5, [0, '#8ae8f6', 0.4, '#1e92c0', 1, '#07406c']); g.fill(); g.strokeStyle = 'rgba(190,245,255,.55)'; g.lineWidth = 1; g.beginPath(); for (i = 1; i < n; i += 2) { g.moveTo(A[i][0], A[i][1] - 1); g.quadraticCurveTo((A[i][0] + B[i][0]) / 2 + 2, (A[i][1] + B[i][1]) / 2, B[i][0], B[i][1]); } g.stroke(); g.lineCap = g.lineJoin = 'round'; [['#bdf2fb', 5.4], ['#ffffff', 3]].forEach(function (Q) { g.strokeStyle = Q[0]; g.lineWidth = Q[1] * Math.min(1, h / 14); F.curve(g, B, true); g.stroke(); }); g.fillStyle = '#ffffff'; for (i = 0; i <= n; i += 2) { g.beginPath(); g.arc(C[i][0], C[i][1], (1.2 + 1.8 * hs(i, 5)) * Math.min(1, h / 12), 0, PI2); g.fill(); } g.restore();
}
function nmTri() { return K.F4.bake('nm_tri', 34, 92, 4, function (q) { var F = K.F4, gold = F.lg(q, 8, 0, 26, 0, [0, '#8a5a10', 0.3, '#ffe27a', 0.5, '#fffbe0', 0.7, '#f0b030', 1, '#7a4a0c']); q.translate(17, 0); function sh(P) { F.path(q, P); q.strokeStyle = '#2a1804'; q.lineWidth = 2.6; q.stroke(); q.fillStyle = gold; q.fill(); } sh([[-1.7, 26], [1.7, 26], [1.5, 90], [-1.5, 90]]); q.fillStyle = '#1a8a9a'; [44, 52, 74].forEach(function (y) { q.fillRect(-2, y, 4, 2.4); }); q.beginPath(); q.moveTo(-12, 8); q.quadraticCurveTo(-13, 29, 0, 30); q.quadraticCurveTo(13, 29, 12, 8); q.lineTo(9, 12); q.quadraticCurveTo(9, 24, 0, 25); q.quadraticCurveTo(-9, 24, -9, 12); q.closePath(); q.strokeStyle = '#2a1804'; q.lineWidth = 2.6; q.stroke(); q.fillStyle = gold; q.fill(); sh([[0, 0], [3.6, 11], [1.6, 11], [1.6, 28], [-1.6, 28], [-1.6, 11], [-3.6, 11]]); sh([[-10.5, 2], [-7.4, 13], [-13.6, 13]]); sh([[10.5, 2], [13.6, 13], [7.4, 13]]); q.fillStyle = '#0e6a80'; q.beginPath(); q.arc(0, 31, 3.4, 0, PI2); q.fill(); q.fillStyle = '#7af4f0'; q.beginPath(); q.arc(-0.6, 30.2, 2, 0, PI2); q.fill(); }); }
kind('nm_whirl', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.12, (p.dur - el) / 1.2), calm = u01((el - p.fz) / 1.2), R = (p.big ? 84 : 74) * (V.calmN ? 1 : out(u01((el - 0.1) / 0.4))), i, q, low = w4low(V), rot; if (!(a > 0)) return; y += 5; p.rot = (p.rot || 0) + (V.calmN ? 0 : Math.max(0, el - (p.le || 0)) * (4.6 - 4.1 * calm)); p.le = el; rot = p.rot;
  G.soft(g, x, y, R * 1.3, '#021018', a * 0.75, 0.52); if (R > 2) { g.save(); g.translate(x, y); g.scale(R / 78, R / 78 * 0.52); g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.save(); g.rotate(rot); g.drawImage(nmSea(), -80, -80, 160, 160); g.restore(); g.globalAlpha *= 0.5 * (1 - calm * 0.5); g.globalCompositeOperation = 'lighter'; g.save(); g.rotate(rot * 1.7 + 1); g.scale(0.66, 0.66); g.drawImage(nmSea(), -80, -80, 160, 160); g.restore(); g.restore(); G.ring(g, x, y, R, '#bff4ff', a * 0.6, { w: 1.8, sq: 0.52 }); }
  if (!V.calmN && el > p.fz + 0.35) for (i = 0; i < (low ? 4 : 11); i++) { q = ((el - p.fz) * 1.5 + hs(i, 3)) % 1; var s = Math.floor((el - p.fz) * 1.5 + hs(i, 3)), an = hs(s * 7 + i, 5) * PI2, d = R * 0.9 * Math.sqrt(hs(s * 5 + i, 7)), px = x + cos(an) * d, py = y + sin(an) * d * 0.52; if (q < 0.7) G.ring(g, px, py, 1 + 9 * q, '#dffaff', a * (1 - q / 0.7) * 0.8, { w: 1, sq: 0.5 }); } } });
kind('nm_tri', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, dn = V.calmN ? 1 : Math.pow(u01(el / 0.2), 3), a = Math.min(1, el / 0.05, (p.dur - el) / 0.7), tx = x + p.s * 15, ty = y + 8, q = el - 0.2; if (!(a > 0)) return; if (dn < 1) G.streak(g, tx, ty - 220 + 90 * dn, tx, ty - 92 * (1 - dn) - 30, 5, '#ffd86a', 0.9); g.save(); g.beginPath(); g.rect(tx - 40, ty - 400, 80, 400); g.clip(); K.F4.put(g, nmTri(), tx, ty - 24 - 130 * (1 - dn) + (q > 0 && q < 0.3 ? sin(q * 60) * 1.2 * (1 - q / 0.3) : 0), 0.78, 0.78, p.s * 0.1, a); g.restore();
  if (q > 0) { if (q < 0.5) G.ring(g, tx, ty, 4 + 44 * out(q / 0.5), '#ffe08a', 1 - q / 0.5, { w: 3, sq: 0.5 }); nmFoam(g, tx, ty, 5, 3, a * 0.9); if (!V.calmN) { var s = (el * 0.7) % 1; if (s < 0.3) G.flare(g, tx - p.s * 5, ty - 58, 13 * sin(PI * s / 0.3), '#fff0b0', a); } } } });
kind('nm_spout', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, S = K.F4.scr(V), q = u01(el / (p.fin ? 1.15 : 0.62)), low = w4low(V), i, m, gy = y + 6, H = p.fin ? Math.max(150, gy - S.y0 + 50) : 70 + p.n * 14;
  if (p.fin) { m = u01(el / 0.95); if (m < 1) nmWall(g, x, gy, 18 + 78 * out(m), 30 * sin(PI * Math.min(1, m * 1.1 + 0.08)), 1 - m * m, false); }
  if (q < 1) { G.glow(g, x, gy - 6, 50 * (1 - q), '#7ae8ff', 0.7 * (1 - q), 0.7); nmSpout(g, V, x, gy, p.fin ? (p.big ? 17 : 14) : 9.5, H, q, p.n * 3 + 1, p.fin); }
  if (p.fin) { m = u01(el / 0.95); if (m < 1) nmWall(g, x, gy, 18 + 78 * out(m), 30 * sin(PI * Math.min(1, m * 1.1 + 0.08)), 1 - m * m, true); }
  m = u01(el / 0.5); G.ring(g, x, gy, 10 + (p.fin ? 84 : 44) * out(m), '#aef2ff', 1 - m, { w: 4 * (1 - m) + 0.6, sq: 0.52 });
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.5), j, px, py; if (h >= 1) return; G.ring(g, b[0], b[1] + 5, 5 + 17 * out(h), '#aef2ff', (1 - h) * 0.9, { w: 2, sq: 0.5 }); g.save(); g.globalAlpha *= 1 - h * h; for (j = 0; j < (low ? 4 : 8); j++) { var an = -PI / 2 + (j - 3.5) * 0.36, d = (13 + 13 * hs(j, k + 2)) * out(h); px = b[0] + cos(an) * d * 0.9; py = b[1] - 2 + sin(an) * d * 1.25 + 26 * h * h; fr(g, px, py, an + h * 1.4 * (an > -PI / 2 ? 1 : -1), function () { ob(g, 0, 0, 4.6 * (1 - h * 0.5), 2, '#0b6ca0'); ob(g, 0.4, -0.2, 3.5 * (1 - h * 0.5), 1.3, '#9cecfa'); ob(g, 1.2, -0.5, 1.2, 0.6, '#ffffff'); }); } g.restore(); });
  if (p.fin && !V.calmN) { m = el - 0.55; if (m > 0) { var al = Math.min(1, m / 0.3) * (1 - u01((el - p.dur + 1.3) / 1.3)), n = low ? 14 : 44; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 2; i++) { g.strokeStyle = i ? '#e8fdff' : '#4ab8e0'; g.lineWidth = i ? 0.7 : 1.5; g.globalAlpha = al * (i ? 0.75 : 0.55); g.beginPath(); for (var j = i; j < n; j += 2) { var u = (m * (1.5 + 0.6 * hs(j, 3)) + hs(j, 5)) % 1, rx = x + (hs(j + Math.floor(m * 1.5 + hs(j, 5)) * 3, 7) - 0.5) * 170, gy2 = gy + (hs(j, 9) - 0.5) * 80, ry = S.y0 + (gy2 - S.y0) * u; g.moveTo(rx + 1.5, ry - 11); g.lineTo(rx, ry); } g.stroke(); } g.restore(); } }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('namor', big)].beats, e = B[B.length - 1];
  K.reg('namor', big, { motion: big ? '큰 소용돌이로 끌고 하늘까지 물기둥' : '삼지창을 꽂아 소용돌이로 끌어오기',
    cast: function (c) { start(c, '#3a9aff', 'rise'); c.sfx('water'); var s = c.dx < -0.01 ? 1 : -1; c.nmW = [c.fx('nm_whirl', { x: c.ux, y: c.uy, big: big, fz: e, dur: e + (big ? 4.4 : 3.9) }), c.fx('nm_tri', { x: c.ux, y: c.uy, s: s, dur: e + (big ? 4.1 : 3.6) })]; c.at(0.2, function (c2) { c2.sfx('mar_anchor').shake(0.2); }); K.G.buzz(c, 14); },
    cancel: function (c) { (c.nmW || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { c.fx('nm_spout', { x: c.ux, y: c.uy, n: i, fin: L, big: big, pts: w4pts(c, 10), dur: L ? 3.9 : 0.65 });
      c.sfx(L ? 'mar_surge' : 'water').boom(L ? 'mar_deep' : 'mar_splash').shake(L ? 0.44 : 0.2).stop(L ? 0.08 : 0.03).light(c.ux, c.uy, 44, '#7ae8ff', 0.8, 0.5); K.G.buzz(c, L ? [80, 40, 150] : 26); if (L) c.flash('#dffaff', 0.05); } });
});

// ───────── 네이모라 · 하늘에서 빚은 물의 창과 깊은 바다의 빛 ─────────
//   겨눈 땅의 물방울이 하늘로 빨려 올라가 (na_call) 화면 꼭대기에서 비틀린 긴 물창이 된다 → 창이 돌며 내리꽂혀 물왕관이 터진다 (na_spear). 각성은 왼쪽 · 오른쪽 · 가운데로 세 자루
//   → 꽂힌 창이 모양을 잃고 쏟아져 바닥에 맑은 웅덩이가 고이고 (na_pool: 그물처럼 일렁이는 물빛), 깊은 바다의 빛나는 해파리가 천천히 떠올라 사라진다 (이 영웅만의 여운)
function naLance() {      // 비틀린 물창 (40 × 190, 촉이 아래)
  return K.F4.bake('na_lance', 44, 190, 3, function (q) { var F = K.F4, i, j, y, w; q.translate(22, 0); function wid(u) { return u < 0.72 ? 3 + 8.5 * Math.pow(u / 0.72, 0.8) : 13 * Math.pow(1 - (u - 0.72) / 0.28, 0.8) + (u < 0.76 ? 3 : 0); } var L = [], R = []; for (i = 0; i <= 50; i++) { y = 4 + i / 50 * 182; w = wid(i / 50); L.push([-w, y]); R.unshift([w, y]); } L.concat(R).forEach(function (e, n2) { e[0] += 1.1 * sin(e[1] * 0.32 + (n2 > 50 ? 1.6 : 0)); }); F.path(q, L.concat(R)); q.strokeStyle = 'rgba(10,110,140,.75)'; q.lineWidth = 2; q.stroke(); q.save(); q.clip(); q.fillStyle = F.lg(q, -14, 0, 14, 0, [0, '#0a6a86', 0.3, '#2ad0e0', 0.5, '#d8fffc', 0.62, '#58e0e8', 1, '#0a5a7a']); q.fillRect(-22, 0, 44, 190);
    for (j = 0; j < 13; j++) { y = -12 + j * 16; [['#07688a', 6, 0.28], ['#c8fffb', 2.6, 0.45], ['#ffffff', 0.7, 0.9]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1] * (0.6 + 0.8 * hs(j, 2)); q.globalAlpha = C[2] * (0.5 + 0.5 * hs(j, 6)); q.beginPath(); q.moveTo(-17, y + k * 2.4); q.bezierCurveTo(-7, y + 11 + k * 2, 6, y + 10 + k * 2, 17, y + 25 + k * 2.4); q.stroke(); }); } q.globalAlpha = 1; for (i = 0; i < 26; i++) { q.fillStyle = 'rgba(255,255,255,.75)'; q.beginPath(); q.arc((hs(i, 3) - 0.5) * 18, 10 + hs(i, 5) * 170, 0.5 + 1.2 * hs(i, 7), 0, PI2); q.fill(); } q.restore(); });
}
function naNet(k) {      // 얕은 물 바닥에 비치는 그물 물빛
  return K.F4.bake('na_net' + k, 150, 150, 2, function (q) { var i, j, n = 9, P = [], F = K.F4; for (i = 0; i <= n; i++) { P[i] = []; for (j = 0; j <= n; j++) P[i][j] = [(i + (hs(i * 11 + j, 3 + k) - 0.5) * 0.9 + (j % 2) * 0.4) * 150 / n - 3, (j + (hs(i * 7 + j, 5 + k) - 0.5) * 0.8) * 150 / n]; } q.globalCompositeOperation = 'lighter'; [['#1ac0d0', 5, 0.2], ['#7af4ee', 2, 0.5], ['#f0fffc', 0.8, 0.85]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.globalAlpha = C[2]; q.beginPath(); for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var a = P[i][j], b = P[i + 1][j], c = P[i][j + 1]; q.moveTo(a[0], a[1]); q.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5 * (hs(i + j, 9) - 0.5) * 2, b[0], b[1]); q.moveTo(a[0], a[1]); q.quadraticCurveTo((a[0] + c[0]) / 2 + 5 * (hs(i + j * 3, 8) - 0.5) * 2, (a[1] + c[1]) / 2, c[0], c[1]); } q.stroke(); }); q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F.rg(q, 75, 75, 0, 75, [0, 'rgba(0,0,0,1)', 0.75, 'rgba(0,0,0,.8)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 150, 150); });
}
function naJelly(g, x, y, s, t, k, a) {      // 빛나는 해파리: 숨 쉬듯 오므리는 갓과 끌리는 수염
  var G = K.G, F = K.F4, C = [['#6af4ea', '#1a8aa8'], ['#b89aff', '#5a4ac8'], ['#ffa8d8', '#a84a98']][k % 3], p = 0.5 + 0.5 * sin(t * 2.6 + k * 2), w = 9 * (1 - 0.16 * p), h = 8 * (1 + 0.14 * p), i, j; if (!(a > 0)) return; G.glow(g, x, y, 24 * s, C[0], a * 0.6); g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.lineCap = 'round';
  g.globalCompositeOperation = 'lighter'; for (i = 0; i < 7; i++) { var bx = (i - 3) / 3 * w * 0.78; g.strokeStyle = i % 2 ? '#ffffff' : C[0]; g.lineWidth = i % 2 ? 0.6 : 1.3; g.globalAlpha = a * (i % 2 ? 0.6 : 0.75); g.beginPath(); g.moveTo(bx, 1); for (j = 1; j < 6; j++) g.lineTo(bx * (1 - j * 0.07) + sin(t * 3.4 - j * 0.9 + i) * (0.6 + j * 0.5), 1 + j * (i % 2 ? 4.4 : 3.2)); g.stroke(); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = a * 0.92;
  g.beginPath(); g.moveTo(-w, 1.5); g.bezierCurveTo(-w * 1.05, -h * 1.25, w * 1.05, -h * 1.25, w, 1.5); for (i = 3; i > -3; i--) g.quadraticCurveTo((i - 0.5) * w / 3, 3.6, (i - 1) * w / 3, 1.5); g.fillStyle = F.rg(g, -2, -h * 0.5, 0, w * 1.3, [0, '#ffffff', 0.3, C[0], 1, C[1]]); g.fill(); g.strokeStyle = '#f4ffff'; g.lineWidth = 0.7; g.stroke(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-w * 0.4, -h * 0.5, 1.9, 1, -0.6, 0, PI2); g.fill(); g.restore(); }
kind('na_call', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅의 물방울이 하늘로 빨려 올라가 창이 된다
  var G = K.G, F = K.F4, el = f * p.dur, q = u01(f), S = F.scr(V), ty = S.y0 + 34, i, low = w4low(V), a = Math.min(1, el / 0.12); y += 5; G.soft(g, x, y, 54, '#03202e', a * 0.6, 0.5); G.ring(g, x, y, 42 * (1.3 - 0.3 * out(q)), '#5af0f0', a * 0.85, { w: 1.8, sq: 0.5 }); G.ring(g, x, y, 42 * (1 - (el * 2.2) % 1), '#d0fffc', a * ((el * 2.2) % 1) * 0.8, { w: 1.5, sq: 0.5 });
  if (!V.calmN) for (i = 0; i < (low ? 8 : 26); i++) { var d = (el * 2.6 + hs(i, 3)) % 1, e = d * d, an = i * 2.4, r = (40 * hs(i, 5) + 4) * (1 - e) + 3, px = x + cos(an + d * 4) * r, py = y + sin(an + d * 4) * r * 0.5 * (1 - e) - (y - ty - 60) * e, s2 = 2.6 * (1 - d * 0.5); g.save(); g.globalAlpha *= a * sin(PI * d); ob(g, px, py, s2, s2 * (1 + e * 2), '#0a6a86'); ob(g, px, py, s2 * 0.7, s2 * (0.7 + e * 1.8), '#8af8f2'); ob(g, px - s2 * 0.2, py - s2 * 0.3, s2 * 0.25, s2 * 0.35, '#ffffff'); g.restore(); }
  F.put(g, naLance(), x, ty + 20 - 26 * (1 - out(q)), 0.35 + 0.65 * out(q), 0.25 + 0.75 * out(q), V.calmN ? 0 : 0.03 * sin(el * 30), a * Math.min(1, q * 2)); G.glow(g, x, ty + 70, 26, '#5af0f0', q * 0.7); } });
kind('na_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, D = p.fl, S = F.scr(V), fin = p.fin, h = el - D, q, i, low = w4low(V), sc = fin ? 1.15 : 0.85, tl = p.tilt, gy = y + 5, melt = u01((h - 0.28) / 0.5), L = 95 * sc; 
  if (h < 0) { q = u01(el / D); var e = q * q, di = (1 - e) * (gy - S.y0 + 10), ox = sin(tl) * (di + L * 0.72), oy = -cos(tl) * (di + L * 0.72); if (!V.calmN) for (i = -1; i < 2; i++) G.streak(g, x + sin(tl) * (di + 260) + i * 9, gy - cos(tl) * (di + 260), x + ox * 1.1 + i * 7, gy + oy * 1.1, 3, '#3ad8e8', 0.6); F.put(g, naLance(), x + ox, gy + oy, sc, sc, tl, 1); G.glow(g, x + sin(tl) * di, gy - cos(tl) * di, 20, '#aefcf8', 0.9); return; }
  if (melt < 1) { g.save(); g.beginPath(); g.rect(x - 200, gy - 400, 400, 401); g.clip(); F.put(g, naLance(), x + sin(tl) * (L * 0.72 - 20 * melt), gy - cos(tl) * (L * 0.72) * (1 - melt * 0.8) + 8, sc * (1 + melt * 1.1), sc * (1 - melt * 0.82), tl * (1 - melt), 1 - melt * melt); g.restore(); }
  // 물왕관: 둘레로 솟았다 벌어지는 물의 잎
  q = u01(h / 0.75); if (q < 1) { var R = (fin ? 44 : 30) * out(q), H = (fin ? 62 : 40) * 4 * q * (1 - q) * 1.05, n = 11, k; for (k = 0; k < 2; k++) for (i = 0; i < n; i++) { var an = i / n * PI2 + 0.2, front = sin(an) > 0; if (front !== !!k) continue; var bx = x + cos(an) * R * 0.72, by = gy + sin(an) * R * 0.36, tx = x + cos(an) * R * 1.25, ty = gy + sin(an) * R * 0.62 - H * (0.75 + 0.4 * hs(i, 3)), w = (fin ? 9 : 6.4) * (1 - q * 0.5), pw = abs_(cos(an)) * 0.3 + 0.7; g.save(); g.globalAlpha *= (1 - q * q) * 0.95; [['#07566e', 1.3], ['#3ad4e2', 1], ['#d8fffb', 0.45]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(bx - w * pw * C[1], by); g.quadraticCurveTo(bx - w * 0.2 * C[1], (by + ty) / 2, tx, ty - (C[1] > 1 ? 1.5 : 0)); g.quadraticCurveTo(bx + w * 0.75 * C[1], (by + ty) / 2, bx + w * pw * C[1], by); g.fill(); }); ob(g, tx, ty - 3, 2.6, 3, '#3ad4e2'); ob(g, tx - 0.6, ty - 3.8, 1.1, 1.3, '#ffffff'); g.restore(); } }
  if (h < 0.16) G.glow(g, x, gy - 8, fin ? 56 : 38, '#c8fffc', (1 - h / 0.16) * 0.8, 0.8); q = u01(h / 0.55); G.ring(g, x, gy, 10 + (fin ? 76 : 48) * out(q), '#7af4f0', 1 - q, { w: (fin ? 6 : 4) * (1 - q) + 0.6, sq: 0.5 }); q = u01((h - 0.1) / 0.6); if (h > 0.1) G.ring(g, x, gy, 6 + (fin ? 54 : 34) * out(q), '#e8fffe', (1 - q) * 0.9, { w: 2, sq: 0.5 });
  (p.pts || []).forEach(function (b, k) { var m = u01(h / 0.5), j; if (m >= 1) return; for (j = 0; j < (low ? 3 : 6); j++) { var an = -PI / 2 + (j - 2.5) * 0.44, d = (12 + 13 * hs(j, k)) * out(m), px = b[0] + cos(an) * d, py = b[1] - 4 + sin(an) * d * 1.2 + 24 * m * m, r = 2.6 * (1 - m * 0.5); g.save(); g.globalAlpha *= 1 - m * m; ob(g, px, py, r + 0.8, r + 1, '#07566e'); ob(g, px, py, r, r, '#4ae0ea'); ob(g, px - 0.7, py - 0.8, r * 0.38, r * 0.38, '#ffffff'); g.restore(); } G.ring(g, b[0], b[1] + 5, 4 + 15 * out(m), '#8af8f2', (1 - m) * 0.9, { w: 1.7, sq: 0.5 }); });
} });
function abs_(v) { return v < 0 ? -v : v; }
kind('na_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 1.1), R = (p.big ? 74 : 62) * (V.calmN ? 1 : 0.4 + 0.6 * out(u01(el / 0.4))), t = V.calmN ? 0 : time, i, q; if (!(a > 0)) return; y += 5; G.soft(g, x, y, R * 1.25, '#021a26', a * 0.7, 0.5); g.save(); g.translate(x, y); g.scale(1, 0.5); g.globalAlpha *= a; g.beginPath(); for (i = 0; i <= 40; i++) { var an = i / 40 * PI2, r = R * (1 + 0.05 * sin(an * 3 + 1) + 0.035 * sin(an * 7 + t * 1.5)); g[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r); } g.fillStyle = K.F4.rg(g, 0, 0, 0, R * 1.05, [0, '#04405c', 0.55, '#0a7c94', 0.9, '#2ac0cc', 1, '#7aeee8']); g.fill(); g.strokeStyle = '#dcfffb'; g.lineWidth = 1.6; g.stroke(); g.clip(); g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'lighter'; for (i = 0; i < 2; i++) { g.save(); g.globalAlpha *= 0.34; g.translate((i ? -1 : 1) * 5 * sin(t * 0.8 + i), 4 * cos(t * 0.9 + i)); g.rotate(i * 0.8 + 0.06 * sin(t * 0.6)); g.scale(1 + 0.05 * sin(t * 1.3 + i * 2), 1); g.drawImage(naNet(i), -R * 1.15, -R * 1.15, R * 2.3, R * 2.3); g.restore(); } g.restore();
  for (i = 0; i < 3; i++) { q = (el * 0.55 + i / 3) % 1; G.ring(g, x + [-22, 26, 4][i], y + [5, -6, 12][i], 3 + 26 * q, '#d8fffc', a * (1 - q) * 0.7, { w: 1.1, sq: 0.5 }); } } });
kind('na_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var i, el = f * p.dur, n = w4low(V) ? 2 : p.big ? 7 : 4, t = V.calmN ? 0 : time; if (V.calmN) return; for (i = 0; i < n; i++) { var T = 2.5 + 0.8 * hs(i, 3), q = (el - i * 0.2) / T; if (q <= 0 || q >= 1) continue; var px = x + [-46, 40, -18, 58, 14, -62, 34][i] + sin(t * 1.1 + i * 2) * 5, py = y + [6, 12, -14, -6, 20, -10, -20][i] - 92 * q * (0.7 + 0.5 * hs(i, 5)) - 3 * sin(t * 2.6 + i * 2); naJelly(g, px, py, 0.8 + 0.5 * hs(i, 7), t, i, Math.min(1, q * 5, (1 - q) * 2.4)); } K.G.embers(g, x, y + 20, 130, 90, t * 0.8, 6, '#8af8f2', 9, K.G.env(f, 0.1, 0.4)); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('namora', big)], B = S.beats, n = B.length, D = S.fall.delay, FL = 0.16;
  K.reg('namora', big, { motion: big ? '하늘에서 빚은 물창 세 자루를 내리꽂기' : '하늘에서 빚은 물창을 내리꽂기',
    cast: function (c) { start(c, '#5ad0e8', 'rise'); c.sfx('water').sfx('charge'); var x = c.cx, y = c.cy; c.naD = [c.fx('na_call', { x: x, y: y, dur: D + B[0] - FL })]; B.forEach(function (T, i) { var L = i === n - 1; c.at(D + T - FL, function (c2) { if (c2.naX) return; var o = c2.fx('na_spear', { x: x + (L ? 0 : i ? 1.5 : -1.5), y: y + (L ? 0 : 0.3), fl: FL, n: i, fin: L, tilt: L ? 0 : i ? 0.42 : -0.42, dur: L ? FL + 1 : FL + 0.85 }); c2.naS = o; c2.naD.push(o); c2.sfx('fallWhistle'); }); }); K.G.buzz(c, 12); },
    cancel: function (c) { c.naX = 1; (c.naD || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i) { var L = i === n - 1; if (c.naS) c.naS.pts = w4pts(c, 8); if (!i) c.fx('na_pool', { x: c.cx, y: c.cy, big: big, dur: B[n - 1] - B[0] + (big ? 5.2 : 4.2) }); if (L) c.fx('na_glow', { x: c.cx, y: c.cy, big: big, dur: 4 });
      c.sfx(L ? 'mar_surge' : 'mar_splash').boom('mar_splash').shake(L ? 0.42 : 0.24).stop(L ? 0.08 : 0.03).light(c.cx, c.cy, 44, '#8af8f2', 0.8, 0.5); K.G.buzz(c, L ? [80, 40, 150] : 28); if (L) c.boom('quakeHit').flash('#dffffc', 0.05); },
    zone: function () {} });
});

// ───────── 음바쿠 · 눈 덮인 산이 호통에 대답한다 ─────────
//   눈 덮인 산봉우리가 뒤에 솟는다 (mb_peak) → 가슴을 두드릴 때마다 호통이 굵은 공기의 벽으로 퍼져 나가고 (mb_roar), 산에서 메아리가 되돌아오며 눈이 무너져 내린다
//   → 머리만 한 혹이 달린 큰 나무 봉이 크게 돌아 땅을 찍으면 (mb_club) 바위 판이 둥글게 들고일어난다 (mb_slab) → 눈보라가 내려앉고 바위가 천천히 가라앉는다 (이 영웅만의 여운)
function mbRange(k) {      // 산줄기 (220 × 92): 해를 받는 면 · 그늘진 면 · 눈 쌓인 마루. 아래는 안개로 풀린다
  return K.F4.bake('mb_range' + k, 220, 92, 2.5, function (q) { var F = K.F4, M = k ? [[46, 30, 46], [112, 6, 60], [172, 24, 50]] : [[108, 8, 74]], i, j; M.sort(function (a, b) { return b[1] - a[1]; }).forEach(function (m, n) { var x = m[0], t = m[1], w = m[2], b = 92, L = [[x - w, b]], R = [], mid = [[x, t]]; for (j = 1; j < 6; j++) { L.push([x - w * (1 - j / 6) + (hs(j, n + 3) - 0.5) * 7, b - (b - t) * Math.pow(j / 6, 1.1) + (hs(j, n + 4) - 0.5) * 6]); R.push([x + w * (1 - j / 6) * 0.95 + (hs(j, n + 5) - 0.5) * 7, b - (b - t) * Math.pow(j / 6, 1.1) + (hs(j, n + 6) - 0.5) * 6]); mid.push([x + (j % 2 ? 7 : -4) * (0.4 + j * 0.2), t + (b - t) * j / 5.5]); } R.reverse(); var out2 = L.concat([[x, t]], R, [[x + w * 0.95, b]]);
      F.path(q, out2); q.fillStyle = '#121c30'; q.fill(); q.lineWidth = 2; q.strokeStyle = '#0a1222'; q.stroke(); F.path(q, L.concat(mid, [[x, b]])); q.fillStyle = F.lg(q, 0, t, 0, b, [0, '#7a90b4', 1, '#3a4a6a']); q.fill(); F.path(q, mid.concat([[x, b], [x + w * 0.95, b]], R.slice().reverse())); q.fillStyle = F.lg(q, 0, t, 0, b, [0, '#3a4e74', 1, '#1a2740']); q.fill();
      var h = (b - t) * 0.46, S1 = [[x, t], [x - w * 0.47, t + h]], S2 = [[x, t], [x + w * 0.45, t + h]]; for (j = 1; j < 6; j++) { S1.push([x - w * 0.47 * (1 - j / 6), t + h * (j % 2 ? 0.72 : 1.22) + 5 * hs(j, n + 11)]); S2.push([x + w * 0.45 * (1 - j / 6), t + h * (j % 2 ? 0.68 : 1.15) + 5 * hs(j, n + 12)]); } S1.push([x - 2, t + h * 0.8]); S2.push([x + 2, t + h * 0.8]); F.path(q, S1); q.fillStyle = F.lg(q, x - w * 0.4, 0, x, 0, [0, '#dfeaf8', 1, '#ffffff']); q.fill(); F.path(q, S2); q.fillStyle = '#a8bcdc'; q.fill(); q.strokeStyle = 'rgba(20,32,56,.5)'; q.lineWidth = 0.9; for (j = 0; j < 7; j++) { var yy = t + 18 + j * 9, sx = (hs(j, n + 9) - 0.6) * w * (yy - t) / (b - t); q.beginPath(); q.moveTo(x + sx, yy); q.lineTo(x + sx * 1.25 - 2, yy + 9); q.stroke(); } });
    q.globalCompositeOperation = 'destination-out'; q.fillStyle = F.lg(q, 0, 50, 0, 92, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(0, 50, 220, 42); q.fillStyle = F.lg(q, 0, 0, 26, 0, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 26, 92); q.fillStyle = F.lg(q, 194, 0, 220, 0, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(194, 0, 26, 92); });
}
function mbKnob() { return K.F4.bake('mb_knob', 34, 128, 4, function (q) { var F = K.F4, i; q.translate(17, 0); q.lineWidth = 2.6; q.strokeStyle = '#1a0c04'; F.path(q, [[-3.4, 24], [3.4, 24], [2.6, 126], [-2.6, 126]]); q.stroke(); q.fillStyle = F.lg(q, -3.4, 0, 3.4, 0, [0, '#c8904a', 0.35, '#9a6028', 1, '#4a2810']); q.fill(); q.strokeStyle = 'rgba(50,24,8,.6)'; q.lineWidth = 0.6; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-2 + i, 30); q.bezierCurveTo(-3 + i * 1.3, 60, -1 + i * 0.8, 90, -2 + i * 0.9, 124); q.stroke(); } [38, 62, 104].forEach(function (y) { q.fillStyle = '#2a1408'; q.fillRect(-4.2, y - 0.8, 8.4, 8); q.fillStyle = '#d8b070'; for (i = 0; i < 3; i++) q.fillRect(-3.8, y + i * 2.4, 7.6, 1.2); }); q.beginPath(); q.ellipse(0, 15, 14, 13.6, 0, 0, PI2); q.lineWidth = 2.8; q.strokeStyle = '#1a0c04'; q.stroke(); q.fillStyle = F.rg(q, -5, 9, 1, 19, [0, '#f0c88a', 0.35, '#b87838', 0.75, '#7a4618', 1, '#3e1e08']); q.fill(); q.strokeStyle = 'rgba(60,28,8,.65)'; q.lineWidth = 0.8; for (i = 0; i < 4; i++) { q.beginPath(); q.ellipse(3, 17, 2 + i * 2.8, 1.5 + i * 2.5, 0.4, 0, PI2); q.stroke(); } q.fillStyle = 'rgba(255,240,210,.7)'; q.beginPath(); q.ellipse(-6, 7, 3.6, 2, -0.6, 0, PI2); q.fill(); }); }
function mbRock(k) { return K.F4.bake('mb_rock' + k, 40, 44, 3, function (q) { var F = K.F4, P = [[[4, 42], [7, 15], [16, 3], [27, 8], [35, 24], [37, 42]], [[3, 42], [5, 24], [14, 9], [24, 2], [33, 14], [36, 42]], [[5, 42], [3, 20], [12, 6], [22, 11], [34, 6], [36, 28], [34, 42]]][k]; F.path(q, P); q.fillStyle = F.lg(q, 4, 0, 36, 10, [0, '#a89878', 0.45, '#7a6a52', 1, '#3c3226']); q.fill(); q.save(); q.clip(); q.fillStyle = 'rgba(255,246,220,.5)'; F.path(q, [[P[1][0], P[1][1]], [P[2][0], P[2][1]], [P[3][0], P[3][1]], [18, 18], [10, 26]]); q.fill(); q.strokeStyle = 'rgba(30,20,12,.7)'; q.lineWidth = 1; q.beginPath(); q.moveTo(18, 18); q.lineTo(22, 30); q.lineTo(19, 44); q.moveTo(22, 30); q.lineTo(34, 27); q.stroke(); q.fillStyle = '#f2f8ff'; F.path(q, [[0, 0], [40, 0], [40, 9], [30, 13], [24, 10], [17, 13], [9, 11], [0, 16]]); q.fill(); q.restore(); q.strokeStyle = '#1c140c'; q.lineWidth = 1.8; F.path(q, P); q.stroke(); }); }
kind('mb_peak', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤에 솟는 산과 메아리, 무너지는 눈, 눈보라
  var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), B = p.at, n = B.length, fin = el - B[n - 1], a = Math.min(1, el / 0.3, (p.dur - el) / 1.1), by = Math.max(S.y0 + 74, y - 46), up = V.calmN ? 1 : G.back(u01(el / 0.4)), i, j, q, low = w4low(V), t = V.calmN ? 0 : time, sh = 0; if (!(a > 0)) return; x = p.cx || (p.cx = Math.max(S.x0 + 74, Math.min(S.x1 - 74, x + 20))); B.forEach(function (T) { var d = el - T; if (d > 0.1 && d < 0.5 && !V.calmN) sh = sin(d * 90) * 1.6 * (1 - (d - 0.1) / 0.4); });
  g.save(); g.beginPath(); g.rect(x - 130, by - 130, 260, 140); g.clip(); g.globalAlpha *= a * 0.96; g.imageSmoothingEnabled = true; g.drawImage(mbRange(p.big ? 1 : 0), x - 110 + sh, by - 92 * up + 8, 220, 92); g.restore();
  B.forEach(function (T, k) { var d = el - T - 0.16; if (d > 0 && d < 0.6 && !V.calmN) for (j = 0; j < 2; j++) { q = u01(d / 0.6 - j * 0.16); if (q > 0) G.ring(g, x + (k % 2 ? -14 : 14), by - 52, 8 + 74 * q, '#dfeaff', (1 - q) * 0.75 * a, { w: 3 * (1 - q) + 0.6, sq: 0.62 }); } });      // 산에서 되돌아오는 메아리
  for (i = 0; i < (low ? 5 : 14); i++) { q = (el - B[Math.min(n - 1, i % n)] - 0.14 - 0.25 * hs(i, 3)) / 1.1; if (q <= 0 || q >= 1) continue; var px = x + (hs(i, 5) - 0.5) * (p.big ? 150 : 90) + 8 * sin(i), py = by - 58 + 44 * hs(i, 7) + 50 * q * q; G.soft(g, px, py, 9 + 15 * q, '#ffffff', 0.75 * (1 - q) * a); G.soft(g, px + 7, py + 3, 7 + 9 * q, '#c8d8f0', 0.6 * (1 - q) * a); }      // 무너지는 눈
  if (!V.calmN) { var W = (S.x1 - S.x0), H = S.y1 - S.y0, m = low ? 12 : 46, wa = a * Math.min(1, el / 0.6) * (fin > 0 ? 1 : 0.6); g.save(); g.fillStyle = '#ffffff'; for (i = 0; i < m; i++) { var z = 0.5 + hs(i, 3), u = (t * (0.13 + 0.12 * z) + hs(i, 5)) % 1, sx = S.x0 + ((hs(i, 7) * W + t * 26 * z + 9 * sin(t * 1.4 + i)) % W), sy = S.y0 - 10 + u * (H * 0.72); g.globalAlpha = wa * 0.85 * sin(PI * u); g.beginPath(); g.arc(sx, sy, 0.6 + 0.9 * z, 0, PI2); g.fill(); } g.restore(); } } });
kind('mb_roar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 호통: 굵은 공기의 벽이 둥글게 밀려 나간다
  var G = K.G, el = f * p.dur, i, j, k, low = w4low(V); y -= 6; for (i = 0; i < 3; i++) { var q = u01(f * 1.35 - i * 0.16), R = 10 + 72 * out(q), a = (1 - q) * (q > 0 ? 1 : 0), w = 11 * (1 - q) + 1; if (a <= 0) continue; g.save(); g.translate(x, y + 8); g.scale(1, 0.58); g.lineCap = 'round'; [['#3a2008', w + 3, 0.5], ['#d89a3a', w, 0.75], ['#fff0c8', w * 0.45, 0.95]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); for (j = 0; j < 6; j++) { var an = j / 6 * PI2 + i * 0.5 + p.n, ln = 0.66 + 0.24 * hs(j, i + 3); g.moveTo(cos(an) * R, sin(an) * R); g.arc(0, 0, R, an, an + ln); } g.stroke(); }); g.restore(); }
  if (f < 0.35) { k = f / 0.35; [-1, 1].forEach(function (s) { G.flare(g, x + s * 5, y - 4, 20 * (1 - k * 0.5), '#ffd88a', 1 - k, 0.5); G.ring(g, x + s * 5, y - 4, 3 + 15 * k, '#fff0c8', 1 - k, { w: 2, sq: 1 }); }); } if (!V.calmN) G.lines(g, x, y, 18 + 40 * f, 44 + 66 * f, low ? 9 : 20, 3 + p.n, '#fff0c8', (1 - f) * 0.75, 0.6);
  (p.pts || []).forEach(function (b, n) { var h = u01(el / 0.5), dx = b[0] - x, dy = b[1] - y, d = Math.sqrt(dx * dx + dy * dy) || 1, an = Math.atan2(dy, dx); if (h >= 1) return; fr(g, b[0], b[1] - 6, an, function () { for (k = 0; k < 3; k++) { g.globalAlpha = (1 - h) * (1 - k * 0.25); g.lineCap = 'round'; [['#3a2008', 4], ['#ffe0a0', 2]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.arc(-14 + k * 7 + 10 * h, 0, 11, -0.85, 0.85); g.stroke(); }); } }); }); } });
kind('mb_slab', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅이 꺼지고 바위 판이 둥글게 들고일어난다
  var G = K.G, F = K.F4, el = f * p.dur, R = p.big ? 62 : 52, sink = u01((el - p.dur + 1.5) / 1.4), i, pass, n = 13, low = w4low(V), L = []; x = p.hx; y = p.hy; G.soft(g, x, y, R * 1.35, '#120a04', (1 - sink) * 0.75, 0.5); if (!p.geo) { p.geo = []; for (i = 0; i < 10; i++) { var an = i / 10 * PI2 + hs(i, 3) * 0.4, P = [[cos(an) * 6, sin(an) * 3]], j; for (j = 1; j < 6; j++) { an += (hs(i * 5 + j, 5) - 0.5) * 0.7; P.push([cos(an) * R * 1.15 * j / 5, sin(an) * R * 0.575 * j / 5]); } p.geo.push(P); } } var k = V.calmN ? 1 : out(u01(el / 0.16)), cool = u01(el / 1.4);
  g.save(); g.translate(x, y); g.lineJoin = g.lineCap = 'round'; for (pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? '#ffb84a' : '#140a04'; g.globalAlpha = pass ? (1 - cool) : (1 - sink) * 0.95; if (g.globalAlpha <= 0) continue; for (i = 0; i < 10; i++) { var Q = p.geo[i], m = Math.max(1, Math.ceil(5 * k)); for (j = 0; j < m; j++) { g.lineWidth = (pass ? 1 : 3.6) * (1 - j / 6.5); g.beginPath(); g.moveTo(Q[j][0], Q[j][1]); g.lineTo(Q[j + 1][0], Q[j + 1][1]); g.stroke(); } } } g.restore();
  for (i = 0; i < n; i++) { var an3 = i / n * PI2 + 0.15 * hs(i, 7); L.push([sin(an3), an3, i]); } L.sort(function (a, b) { return a[0] - b[0]; }); L.forEach(function (o) { var an4 = o[1], d = el - 0.03 - 0.03 * hs(o[2], 3), up = (V.calmN ? 1 : G.back(u01(d / 0.16))) * (1 - sink * sink), s = (0.38 + 0.3 * hs(o[2], 5)) * (p.big ? 1.1 : 1), px = x + cos(an4) * R * 0.92, py = y + sin(an4) * R * 0.46 + 3; if (d <= 0 || up <= 0.02) return; G.soft(g, px, py, 17 * s, '#0a0502', 0.7 * (1 - sink), 0.4); g.save(); g.beginPath(); g.rect(px - 40, py - 60, 80, 60); g.clip(); F.put(g, mbRock(o[2] % 3), px, py - 22 * s * up + 22 * s * (1 - up), s * (cos(an4) < 0 ? -1 : 1), s, cos(an4) * 0.34, 1); g.restore(); });
  } });
kind('mb_club', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 큰 봉: 뒤로 크게 돌아 땅을 찍는다
  var G = K.G, F = K.F4, el = f * p.dur, D = p.fl, h = el - D, s = p.s, x = p.hx, y = p.hy, q = u01(el / D), e = q * q * q, a = 1 - u01((h - 0.75) / 0.35), gx = x - s * 74, gy = y - 6, an = h < 0 ? -2.5 + 2.45 * e : -0.05 + (V.calmN ? 0 : 0.05 * sin(h * 40) * Math.exp(-h * 9)), sc = p.big ? 1.02 : 0.9, i, low = w4low(V), L = 74; if (!(a > 0)) return;
  function at2(t) { return [gx + s * cos(t) * L, gy + sin(t) * L]; } if (h < 0.12 && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var b0 = Math.max(-2.5, an - 1.25); g.strokeStyle = ['#a8641c', '#ffc86a', '#fff4d8'][i]; g.globalAlpha = [0.35, 0.6, 0.8][i] * Math.min(1, q * 2); g.lineWidth = [24, 13, 4][i]; g.beginPath(); for (var j = 0; j <= 12; j++) { var P = at2(b0 + (an - b0) * j / 12); g[j ? 'lineTo' : 'moveTo'](P[0], P[1]); } g.stroke(); } g.restore(); }
  var hd = at2(an); g.save(); g.globalAlpha *= a; g.translate(hd[0], hd[1]); g.rotate(s * (an + PI / 2)); g.scale(sc, sc); g.imageSmoothingEnabled = true; g.drawImage(mbKnob(), -17, -15, 34, 128); g.restore();
  if (h > 0) { q = u01(h / 0.55); G.ring(g, x, y + 4, 14 + (p.big ? 92 : 74) * out(q), '#ffd88a', 1 - q, { w: 9 * (1 - q) + 0.6, sq: 0.5 }); G.ring(g, x, y + 4, 8 + 52 * out(u01(q * 1.2)), '#fff4d8', (1 - q) * 0.8, { w: 3, sq: 0.5 }); if (h < 0.13) G.glow(g, x, y - 4, 58, '#fff0c8', 1 - h / 0.13, 0.7); if (!V.calmN && q < 1) { G.lines(g, x, y - 2, 18 + 30 * q, 54 + 60 * q, low ? 8 : 15, 6, '#fff0c8', (1 - q) * 0.85, 0.6); for (i = 0; i < (low ? 5 : 13); i++) { var aa = hs(i, 3) * PI2, d = (24 + 56 * hs(i, 5)) * out(q), px = x + cos(aa) * d, py = y + sin(aa) * d * 0.5 - (34 + 44 * hs(i, 7)) * 4 * q * (1 - q), z = 0.12 + 0.14 * hs(i, 9); F.put(g, mbRock(i % 3), px, py, z, z, q * 9 * (i % 2 ? 1 : -1), 1 - q * q * q); } } for (i = 0; i < (low ? 4 : 9); i++) { var m = u01((h - 0.02) / (1.3 + 0.5 * hs(i, 4))), a3 = i / 9 * PI2, d3 = (20 + 56 * out(m)); if (m < 1) { G.soft(g, x + cos(a3) * d3, y + sin(a3) * d3 * 0.48 - 9 * m, 12 + 15 * m, '#e8eef8', 0.55 * (1 - m)); G.soft(g, x + cos(a3) * d3 - 3, y + sin(a3) * d3 * 0.48 - 9 * m - 4, 8 + 9 * m, '#ffffff', 0.5 * (1 - m)); } } } } });
kind('mb_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지켜 주는 빛: 아군 둘레에 나무 방패 조각 셋이 돈다
  var G = K.G, o = at(V, p), el = f * p.dur, a = env(f, 0.08, 0.25), t = V.calmN ? 0 : el * 2.4, i, pass; G.pool(g, o[0], o[1] + 3, 15, '#ffc85a', a * 0.5); for (pass = 0; pass < 2; pass++) { for (i = 0; i < 3; i++) { var an = t + i * PI2 / 3, fr2 = sin(an) > 0; if (fr2 !== !!pass) continue; var px = o[0] + cos(an) * 14, py = o[1] - 6 + sin(an) * 5, k = 0.55 + 0.45 * Math.abs(sin(an)); g.save(); g.translate(px, py); g.scale(k, 1); g.globalAlpha *= a * (fr2 ? 1 : 0.6); [['#2a1408', 1.25], ['#b87838', 1], ['#f0c88a', 0.5]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.ellipse(0, 0, 4.4 * C[1], 6.6 * C[1], 0, 0, PI2); g.fill(); }); g.restore(); } } G.ring(g, o[0], o[1] + 5, 15, '#ffd88a', a * 0.6, { w: 1.4, sq: 0.45 }); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('mbaku', big)].beats, e = B[B.length - 1], FL = 0.3;
  K.reg('mbaku', big, { motion: big ? '호통 두 번에 산이 무너지고 봉으로 내리찍기' : '산을 울리는 호통과 나무 봉 내리찍기',
    cast: function (c) { start(c, '#c8a060', 'rise'); c.sfx('charge'); c.mbO = { x: c.ux, y: c.uy, s: c.dx < -0.01 ? -1 : 1 }; var o = c.mbO; c.mbA = [c.fx('mb_peak', { x: o.x, y: o.y, at: B, big: big, dur: e + 4 })]; c.at(e - FL, function (c2) { if (c2.mbX) return; var z = c2.fx('mb_club', { x: o.x, y: o.y, hx: o.x * 16 + 8 + o.s * 22, hy: o.y * 16 + 12, s: o.s, big: big, fl: FL, dur: FL + 1.35 }); c2.mbA.push(z); c2.sfx('whirl'); }); K.G.buzz(c, 14); },
    cancel: function (c) { c.mbX = 1; (c.mbA || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var o = c.mbO; if (!L) { c.fx('mb_roar', { x: c.ux, y: c.uy, n: i, pts: w4pts(c, 8), dur: 0.75 }); c.sfx('hf_roar').boom('shout').pose('shake', 0.3, 2).shake(0.26).stop(0.04); K.G.buzz(c, [30, 20, 30]); return; }
      c.fx('mb_slab', { x: o.x, y: o.y, hx: o.x * 16 + 8 + o.s * 22, hy: o.y * 16 + 12, big: big, dur: 3.4 }); c.sfx('slam').boom('quakeHit').shake(0.45).stop(0.08).flash('#fff4d8', 0.07).light(o.x + o.s, o.y, 44, '#ffd88a', 0.8, 0.5); K.G.buzz(c, [80, 40, 150]); c.at(0.3, function (c2) { c2.sfx('cav_stomp').shake(0.2); }); c.who(true, function (x, y, n, u) { c.fx('mb_fist', { x: x, y: y, tid: u && u.id, lx: x, ly: y, dur: 2.4 }); }, 6); } });
});

// ───────── 슈리 · 빛으로 그린 육각 판과 두 손의 대포 ─────────
//   쏘는 길을 따라 보랏빛 육각 판이 한 칸씩 켜진다 (c4sh_grid: 분석이 먼저다) → 어깨 앞에 검은 쇠와 보랏빛 금속의 손 대포 둘이 떠올라 입을 연다 (c4sh_gun)
//   → 박자마다 왼손 · 오른손이 번갈아 진동포를 쏜다: 겹겹의 소리 고리가 줄 끝까지 밀려간다 (c4sh_shot) → 끝 박자에는 두 대포를 겹쳐 길 전체를 덮는 큰 빛을 쏜다
//   → 맞은 힘을 머금은 육각 판이 보랏빛으로 출렁이다 먼 쪽부터 한 칸씩 꺼진다 (이 영웅만의 여운)
function c4shGun() {      // 손 대포 (66 × 44, 오른쪽이 포구)
  return K.F4.bake('c4sh_gun', 68, 46, 4, function (q) { var F = K.F4, i; function part(P, c) { F.path(q, P); q.lineWidth = 2.4; q.strokeStyle = '#08060e'; q.stroke(); q.fillStyle = c; q.fill(); }
    part([[3, 13], [24, 8], [28, 38], [5, 33]], F.lg(q, 0, 8, 0, 38, [0, '#5a5470', 0.35, '#2c2838', 1, '#12101a'])); part([[20, 6], [46, 4], [58, 11], [58, 35], [46, 42], [22, 40]], F.lg(q, 0, 4, 0, 42, [0, '#8a84a4', 0.25, '#4a4560', 0.6, '#221e30', 1, '#0e0c16'])); part([[44, 2], [54, 6], [60, 13], [66, 11], [66, 17], [60, 20], [60, 26], [66, 29], [66, 35], [60, 33], [54, 40], [44, 44], [50, 23]], F.lg(q, 0, 2, 0, 44, [0, '#c4bcdc', 0.5, '#6a6484', 1, '#2a263a']));
    q.fillStyle = '#1a0830'; q.beginPath(); q.ellipse(55, 23, 5.4, 10.6, 0, 0, PI2); q.fill(); q.fillStyle = F.rg(q, 55, 23, 0, 11, [0, '#ffffff', 0.35, '#d8a0ff', 1, '#7a2ae8']); q.beginPath(); q.ellipse(55, 23, 3.8, 8.6, 0, 0, PI2); q.fill(); [['#5a1ac0', 3.4], ['#c080ff', 1.7], ['#ffffff', 0.6]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(7, 19); q.lineTo(20, 17); q.lineTo(26, 23); q.lineTo(44, 23); q.moveTo(8, 27); q.lineTo(20, 30); q.lineTo(26, 23); q.moveTo(30, 12); q.lineTo(42, 12); q.moveTo(30, 34); q.lineTo(42, 34); q.stroke(); }); q.fillStyle = 'rgba(255,255,255,.4)'; F.path(q, [[22, 8], [45, 6], [47, 9], [23, 11]]); q.fill(); });
}
function c4shHex(g, x, y, r) { g.moveTo(x + r, y); for (var i = 1; i < 6; i++) g.lineTo(x + cos(i * PI / 3) * r, y + sin(i * PI / 3) * r); g.closePath(); }
kind('c4sh_grid', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, L = p.len * 16 + 12, r = 10.5, i, t = V.calmN ? 0 : time, a = Math.min(1, el / 0.1), P; if (!p.hex) { P = p.hex = []; for (var u = 0; u * r * 1.5 < L + 8; u++) for (var v = -2; v < 3; v++) { var hx = 12 + u * r * 1.5, hy = (v + (u % 2) * 0.5) * r * 1.732; if (Math.abs(hy) < (p.big ? 36 : 29) && !(Math.abs(hy) > 20 && hs(u * 7 + v, 3) < 0.35)) P.push([hx, hy, hs(u * 5 + v, 7)]); } } P = p.hex; y += 1;
  g.save(); g.translate(x, y); g.scale(1, 0.72); g.rotate(Math.atan2(sin(p.a) / 0.72, cos(p.a))); G.soft(g, L / 2, 0, L * 0.72, '#0c0618', 0.55 * a * (1 - u01((el - p.dur + 1) / 1)), 0.6); var hit = -1, k; p.at.forEach(function (T) { if (el >= T) hit = T; }); var wave = hit < 0 ? 0 : (el - hit) * 420, aft = el - p.fz, sets = [[], [], []];
  P.forEach(function (h) { var on = el - h[0] / L * 0.28 - 0.06 * h[2], offT = aft > 0 ? (aft - 0.9 - (1 - h[0] / L) * 1.7 - 0.3 * h[2]) : -1; if (on <= 0 || offT > 0.25) return; var w = Math.max(0, 1 - Math.abs(h[0] - wave) / 24), gl = aft > 0 ? Math.max(0, 0.62 + 0.38 * sin(h[0] * 0.09 - t * 6 + h[1] * 0.05) - aft * 0.04) : 0, s = offT > 0 ? 1 - offT / 0.25 : on < 0.12 ? on / 0.12 : 1; k = on < 0.16 || w > 0.3 || offT > 0 ? 2 : gl > 0.45 ? 1 : 0; sets[k].push([h[0], h[1], (r - 1.3) * s * (1 + 0.12 * w)]); });
  [['rgba(74,28,150,.62)', '#b070ff', 1.2], ['rgba(140,60,246,.78)', '#e0b4ff', 1.6], ['rgba(190,130,255,.85)', '#ffffff', 1.8]].forEach(function (C, n) { if (!sets[n].length) return; g.beginPath(); sets[n].forEach(function (h) { c4shHex(g, h[0], h[1], h[2]); }); g.globalAlpha = a; g.fillStyle = C[0]; g.fill(); g.strokeStyle = C[1]; g.lineWidth = C[2]; g.stroke(); }); g.restore();
} });
kind('c4sh_gun', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, n = p.at.length, i, last = p.at[n - 1], j = V.calmN ? 1 : G.back(u01(el / 0.24)), out2 = u01((el - last - 0.55) / 0.35), ca = cos(p.a), sa = sin(p.a), sd = ca < -0.01 ? -1 : 1, merge = n > 2 || 1 ? u01((el - (n > 1 ? p.at[n - 2] : 0) - 0.12) / 0.18) : 0; if (out2 >= 1) return;
  [-1, 1].forEach(function (s, k) { var kick = 0, ch = 0; for (i = 0; i < n; i++) { var d = el - p.at[i], mine = i === n - 1 || i % 2 === k; if (!mine) continue; if (d >= 0 && d < 0.25) kick = Math.max(kick, 1 - d / 0.25); if (d < 0 && d > -0.3) ch = Math.max(ch, 1 + d / 0.3); } var off = (15 - 9 * merge) * s, px = x + ca * (16 - kick * 9) - sa * off, py = y - 15 + sa * (16 - kick * 9) + ca * off * 0.85 * sd * sd + (1 - j) * 24 + (V.calmN ? 0 : 1.4 * sin(el * 5 + k * 2)); var sc = (p.big ? 0.72 : 0.62) * j; g.save(); g.globalAlpha *= 1 - out2; G.glow(g, px, py, 22, '#8a3aff', 0.5); g.save(); g.translate(px, py); g.rotate(p.a); g.scale(sc, sc * sd); g.imageSmoothingEnabled = true; g.drawImage(c4shGun(), -34, -23, 68, 46); g.restore(); var mx = px + ca * 24 * sc * 1.15, my = py + sa * 24 * sc * 1.15; if (ch > 0) { G.orb(g, mx, my, 2 + 6 * ch * (i === n - 1 ? 1.3 : 1), '#b06aff', ch); if (!V.calmN) G.lines(g, mx, my, 6 + 16 * (1 - ch), 14 + 26 * (1 - ch), 9, 3 + k, '#e8d0ff', ch * 0.85); } if (kick > 0.4) G.flare(g, mx, my, 24 * kick, '#d0a0ff', kick, p.a); g.restore(); });
} });
kind('c4sh_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 진동포: 겹겹의 소리 고리가 밀려간다. 끝 박자는 길을 덮는 큰 빛
  var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), L = p.len * 16 + 16, low = w4low(V), i, q, fin = p.fin, W = fin ? (p.big ? 22 : 17) : 6.5, off = fin ? 0 : (p.n % 2 ? 13 : -13), ox = x + ca * 30 - sa * off, oy = y - 14 + sa * 30 + ca * off * 0.8, T = fin ? 0.5 : 0.24, a = 1 - u01((el - T * 0.55) / (T * 0.6)), hd = out(u01(el / 0.1)) * (L - 14), ang = Math.atan2(y - 9 + sa * L - oy, x + ca * L - ox); if (fin) ang = p.a;
  if (a > 0) fr(g, ox, oy, ang, function () { g.globalCompositeOperation = 'lighter'; var A = g.globalAlpha; if (fin) { g.globalAlpha = A * a * 0.95; g.fillStyle = F.lg(g, 0, -W * 1.9, 0, W * 1.9, [0, 'rgba(90,20,220,0)', 0.22, 'rgba(120,40,240,.6)', 0.4, 'rgba(196,130,255,.95)', 0.5, '#ffffff', 0.6, 'rgba(196,130,255,.95)', 0.78, 'rgba(120,40,240,.6)', 1, 'rgba(90,20,220,0)']); var w2 = a * (1 + 0.06 * sin(el * 70)); g.beginPath(); g.moveTo(0, -W * 0.5 * w2); g.quadraticCurveTo(16, -W * 1.9 * w2, 34, -W * 1.9 * w2); g.lineTo(hd, -W * 1.7 * w2); g.quadraticCurveTo(hd + W * 1.7, 0, hd, W * 1.7 * w2); g.lineTo(34, W * 1.9 * w2); g.quadraticCurveTo(16, W * 1.9 * w2, 0, W * 0.5 * w2); g.fill(); } else { [['#7a2af0', W * 3, 0.35], ['#b070ff', W * 1.4, 0.9], ['#ffffff', W * 0.55, 1]].forEach(function (C) { g.globalAlpha = A * a * C[2]; g.strokeStyle = C[0]; g.lineWidth = C[1] * a; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(hd, 0); g.stroke(); }); }
    if (!V.calmN) { g.lineCap = 'round'; for (i = 0; i < (fin ? 9 : 5); i++) { q = (el * (fin ? 2.6 : 4.4) - i * 0.11); if (q <= 0 || q >= 1) continue; var rr = (fin ? W * 1.5 : 8) + (fin ? 16 : 9) * q, px = 8 + (L - 14) * out(q); [['#8a40ff', 3.6, 0.55], ['#f0dcff', 1.3, 1]].forEach(function (C) { g.globalAlpha = A * (1 - q) * C[2] * Math.min(1, a * 2 + 0.3); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.ellipse(px - rr * 0.3, 0, rr * 0.42, rr, 0, -1.35, 1.35); g.stroke(); }); } } g.globalAlpha = A; });
  var ex = x + ca * L, ey = y - 9 + sa * L; if (fin) { q = u01((el - 0.08) / 0.55); if (q > 0 && q < 1) { G.ring(g, ex, ey, 8 + 56 * out(q), '#a060ff', 1 - q, { w: 6 * (1 - q) + 0.6, sq: 0.85 }); G.ring(g, ex, ey, 4 + 34 * out(q), '#f0dcff', (1 - q) * 0.9, { w: 2.4, sq: 0.85 }); G.glow(g, ex, ey, 40, '#b070ff', (1 - q) * 0.9); } }
  (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.02 * k) / (fin ? 0.6 : 0.4)), j, R2 = (fin ? 15 : 10.5) * (0.55 + 0.45 * out(h)); if (h <= 0 || h >= 1) return; g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; [['#5a14d0', 4.6, 0.4], ['#b070ff', 2, 1], ['#ffffff', 0.8, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); c4shHex(g, b[0], b[1] - 7, R2); if (fin) c4shHex(g, b[0], b[1] - 7, R2 * 0.55); g.stroke(); }); g.restore(); if (!low) for (j = 0; j < (fin ? 6 : 3); j++) { var an = hs(j, k + p.n) * PI2, d = (fin ? 34 : 20) * out(h) * (0.5 + 0.5 * hs(j, k + 2)), sx = b[0] + cos(an) * d, sy = b[1] - 7 + sin(an) * d * 0.7 + 12 * h * h; g.save(); g.globalAlpha *= 1 - h; g.fillStyle = j % 2 ? '#c890ff' : '#f4e8ff'; g.beginPath(); c4shHex(g, sx, sy, 2.8 * (1 - h * 0.5)); g.fill(); g.restore(); } });
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('shuri', big)], B = S.beats, e = B[B.length - 1];
  K.reg('shuri', big, { motion: big ? '두 대포를 겹쳐 쏘고 포대 셋 띄우기' : '손 대포를 번갈아 쏘고 포대 띄우기',
    cast: function (c) { start(c, '#b06aff', 'back'); c.sfx('charge').sfx('hf_mind'); c.shA = [c.fx('c4sh_grid', { x: c.ux, y: c.uy, a: c.ang, len: S.len, at: B, fz: e, big: big, dur: e + 3.6 }), c.fx('c4sh_gun', { x: c.ux, y: c.uy, a: c.ang, at: B, big: big, dur: e + 0.95 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.shA || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { c.fx('c4sh_shot', { x: c.ux, y: c.uy, a: c.ang, len: S.len, n: i, fin: L, big: big, pts: w4pts(c, 8), dur: L ? 0.9 : 0.5 });
      c.sfx('hf_laser').shake(L ? 0.4 : 0.18).stop(L ? 0.08 : 0.03).light(c.cx, c.cy, 44, '#b070ff', 0.8, L ? 0.7 : 0.25); K.G.buzz(c, L ? [70, 40, 130] : 24); if (L) { c.boom('hf_boom').boom('quakeHit').flash('#ead8ff', 0.06); c.at(1.1, function (c2) { c2.sfx('hf_pop'); }); } } });
});

// ───────── 아투마 · 땅을 바다로 바꾸는 큰 날과, 물 위로 솟구치는 혹등고래 ─────────
//   발밑이 밤바다로 열리고 (at_sea: 너울과 흰 물마루) 큰 날을 휘두를 때마다 물이 둥근 칼날로 일어난다 (at_swing)
//   → 너울 속에서 혹등고래가 온몸으로 솟구쳐 화면을 가로질러 떨어진다 (at_whale: 등이 활처럼 휜다). 떨어지는 순간이 타격이다. 각성은 세 마리가 엇갈려 뛴다
//   → 끝 박자에 양옆으로 물벽이 갈라지고, 가라앉은 바다에 꼬리지느러미 하나가 천천히 들렸다 잠긴다 (이 영웅만의 여운)
function atBody() {      // 혹등고래 옆모습 (150 × 70, 머리가 오른쪽). 짙은 등 · 골진 흰 배 · 긴 가슴지느러미
  return K.F4.bake('at_body', 150, 70, 4, function (q) { var F = K.F4, i; function body() { q.beginPath(); q.moveTo(20, 33); q.bezierCurveTo(40, 27, 58, 14, 88, 13); q.bezierCurveTo(112, 11, 134, 17, 144, 28); q.bezierCurveTo(147, 32, 146, 36, 141, 38); q.bezierCurveTo(130, 47, 108, 54, 86, 51); q.bezierCurveTo(60, 48, 42, 40, 20, 38); q.closePath(); }
    q.lineWidth = 3; q.strokeStyle = '#030a16'; q.fillStyle = '#12324e'; q.beginPath(); q.moveTo(24, 35.5); q.bezierCurveTo(14, 32, 8, 22, 1, 17); q.bezierCurveTo(4, 27, 7, 31, 10, 35); q.bezierCurveTo(6, 40, 3, 45, 2, 54); q.bezierCurveTo(10, 48, 16, 41, 24, 37.5); q.closePath(); q.stroke(); q.fill(); q.fillStyle = '#2c6288'; q.beginPath(); q.moveTo(22, 35); q.bezierCurveTo(13, 31, 9, 24, 4, 20); q.bezierCurveTo(8, 29, 12, 32, 22, 36); q.fill();
    body(); q.stroke(); q.fillStyle = F.lg(q, 0, 12, 0, 52, [0, '#4a86aa', 0.14, '#24547a', 0.45, '#0e2a46', 0.62, '#0a1e36', 1, '#0a1e36']); q.fill(); q.save(); q.clip(); q.fillStyle = F.lg(q, 0, 34, 0, 54, [0, '#9ab4c4', 0.3, '#e8f2f4', 1, '#b4cad4']); q.beginPath(); q.moveTo(52, 47); q.bezierCurveTo(72, 41, 100, 39, 146, 34); q.lineTo(150, 60); q.lineTo(40, 60); q.fill(); q.strokeStyle = '#5a7c92'; q.lineWidth = 0.9; for (i = 0; i < 8; i++) { q.beginPath(); q.moveTo(143 - i, 36.4 + i * 1.5); q.bezierCurveTo(118, 42 + i * 1.7, 92, 44 + i * 1.6, 66 + i * 3, 46.6 + i); q.stroke(); }
    q.strokeStyle = '#030a16'; q.lineWidth = 1; q.beginPath(); q.moveTo(146, 32); q.bezierCurveTo(132, 35, 124, 36, 116, 33); q.stroke(); q.globalAlpha = 0.55; q.strokeStyle = '#a8e0f0'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(30, 31); q.bezierCurveTo(50, 24, 66, 16, 90, 15); q.bezierCurveTo(110, 14, 128, 18, 138, 25); q.stroke(); q.globalAlpha = 0.5; for (i = 0; i < 26; i++) { q.fillStyle = i % 2 ? '#7ab0c8' : '#04101e'; q.beginPath(); q.arc(36 + hs(i, 3) * 84, 20 + hs(i, 5) * 16, 0.4 + hs(i, 7) * 0.9, 0, PI2); q.fill(); } q.restore();
    for (i = 0; i < 9; i++) { var bx = 118 + (i % 5) * 5.4, by = 20 + Math.floor(i / 5) * 6 + (i % 5) * 1; q.fillStyle = '#04101e'; q.beginPath(); q.arc(bx, by, 1.5, 0, PI2); q.fill(); q.fillStyle = '#7ab4cc'; q.beginPath(); q.arc(bx - 0.3, by - 0.5, 0.9, 0, PI2); q.fill(); } q.fillStyle = '#02060e'; q.beginPath(); q.arc(114, 31, 2.1, 0, PI2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(114.7, 30.3, 0.8, 0, PI2); q.fill(); q.strokeStyle = '#8ac0d4'; q.lineWidth = 0.6; q.beginPath(); q.arc(114, 31, 3, PI, PI * 1.9); q.stroke();
    q.fillStyle = '#0a1e36'; q.strokeStyle = '#030a16'; q.lineWidth = 2; q.beginPath(); q.moveTo(58, 19); q.quadraticCurveTo(50, 12, 46, 13); q.quadraticCurveTo(48, 20, 50, 23); q.fill(); q.stroke(); q.beginPath(); q.moveTo(101, 40); q.bezierCurveTo(96, 52, 84, 62, 68, 68); q.bezierCurveTo(70, 58, 80, 48, 90, 39); q.closePath(); q.stroke(); q.fillStyle = F.lg(q, 100, 40, 70, 68, [0, '#163a58', 0.6, '#3a6e92', 1, '#dfeef4']); q.fill(); q.strokeStyle = '#e8f6fa'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(69, 67); q.bezierCurveTo(72, 58, 81, 49, 90, 40); q.stroke(); });
}
function atFlow(k) {      // 밤바다: 너울의 어두운 골과 밝은 물마루 (160 × 160)
  return K.F4.bake('at_flow' + k, 160, 160, 2, function (q) { var i, j, F = K.F4; q.beginPath(); q.arc(80, 80, 79, 0, PI2); q.clip(); if (!k) { q.fillStyle = F.rg(q, 80, 80, 0, 80, [0, '#0a2a4c', 0.6, '#0a2240', 1, '#123f62']); q.fillRect(0, 0, 160, 160); } for (i = 0; i < 15; i++) { var y = i * 11.4 + (hs(i, 3 + k) - 0.5) * 7, x = -20; while (x < 170) { var l = 20 + 30 * hs(i * 7 + Math.round(x), 5 + k); [['#04122a', 5, 0.5, 2.6], ['#2f78a4', 2.6, 0.75, 0], ['#dff6ff', 1, 0.9, -1]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.globalAlpha = C[2] * (k ? 0.5 : 1); q.beginPath(); for (j = 0; j <= 8; j++) { var u = j / 8; q[j ? 'lineTo' : 'moveTo'](x + l * u, y + C[3] - 4.6 * sin(PI * u)); } q.stroke(); }); x += l + 4 + 12 * hs(i * 3 + Math.round(x), 7); } } });
}
function atFoam(g, x, y, r, sd, a) { var i, k, an, d, n = Math.round(Math.min(30, 8 + r * 0.5)); for (k = 0; k < 3; k++) { g.fillStyle = ['#2a6a92', '#a8dcee', '#ffffff'][k]; g.globalAlpha = a; g.beginPath(); for (i = 0; i < n; i++) { an = i * 2.4 + sd; d = r * Math.sqrt(hs(i, sd + 1)); var s = Math.min(6.5, r * 0.36) * (0.5 + 0.6 * hs(i, sd + 2)) * (1 - 0.26 * k), px = x + cos(an) * d, py = y + sin(an) * d * 0.45 - k * 1.1; g.moveTo(px + s, py); g.arc(px, py, s, 0, PI2); } g.fill(); } }
function atBurst(g, x, y, r, h, q, sd, low) {      // 물보라: 부채꼴로 튀어 오르는 굵은 물줄기와 포말
  var i, n = low ? 6 : 13; if (q <= 0 || q >= 1) return; g.save(); var A = g.globalAlpha * (1 - q * q); for (i = 0; i < n; i++) { var an = -PI / 2 + (i - (n - 1) / 2) / n * 2.5, l = h * (0.55 + 0.6 * hs(i, sd)), d = out(q) * l, px = x + cos(an) * d * 0.95, py = y + sin(an) * d + h * 0.95 * q * q, bx = x + cos(an) * d * 0.25 * (1 - q), by = y; if (py > y + 4) continue; g.globalAlpha = A; [['#0b3c62', 1.35], ['#5ab4d8', 1], ['#f2fdff', 0.45]].forEach(function (C) { var w = 4.4 * C[1] * (1 - q * 0.6); g.fillStyle = C[0]; g.beginPath(); g.moveTo(bx - w, by); g.quadraticCurveTo((bx + px) / 2 - w, (by + py) / 2, px, py - w * 1.2); g.quadraticCurveTo((bx + px) / 2 + w, (by + py) / 2, bx + w, by); g.fill(); g.beginPath(); g.arc(px, py, w * 0.9, 0, PI2); g.fill(); }); } atFoam(g, x, y, r * (0.5 + 0.7 * out(q)), sd, A); g.restore(); }
kind('at_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 1.1), R = (p.big ? 92 : 82) * (V.calmN ? 1 : out(u01(el / 0.35))), t = V.calmN ? 0 : time, k; if (!(a > 0) || R < 2) return; y += 6; G.soft(g, x, y, R * 1.25, '#01060e', a * 0.75, 0.52); g.save(); g.translate(x, y); g.scale(R / 79, R / 79 * 0.52); g.globalAlpha *= a; g.beginPath(); g.arc(0, 0, 79, 0, PI2); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(atFlow(0), -80 + 5 * sin(t * 1.1), -80 + 4 * sin(t * 1.7), 160, 160); g.drawImage(atFlow(1), -80 - 9 * sin(t * 0.9 + 1), -80 - 6 * sin(t * 1.3), 160, 160); g.restore(); G.ring(g, x, y, R, '#a8e4f8', a * 0.55, { w: 2, sq: 0.52 });
  (p.sp || []).forEach(function (s) { var q = u01((el - s[2]) / 0.9); if (q > 0 && q < 1) G.ring(g, s[0], s[1], 8 + 46 * out(q), '#dff6ff', (1 - q) * 0.9, { w: 3 * (1 - q) + 0.6, sq: 0.45 }); }); } });
kind('at_swing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 날이 그은 둥근 물날: 짙은 물 · 푸른 몸 · 흰 마루, 뒤로 물방울이 떨어진다
  var G = K.G, el = f * p.dur, d = p.dir, hd = out(u01(f / 0.55)), tl = out(u01((f - 0.22) / 0.78)), R = 50 + 16 * f, a = 1 - u01((f - 0.6) / 0.4), n = 30, i, k, a0 = d > 0 ? -2.6 : -0.5, span = 5.4 * d, half; y += 1;
  for (half = 0; half < 2; half++) { [['#06203c', 1.35, 0], ['#2a7cae', 1, 0], ['#8ad4ee', 0.55, 1.4], ['#ffffff', 0.22, 2.4]].forEach(function (C) { var A = [], B = []; g.save(); g.globalAlpha *= a; for (i = 0; i <= n; i++) { var u = i / n, an = a0 + span * (tl + (hd - tl) * u), h = (26 * Math.pow(sin(PI * Math.pow(u, 1.5)), 0.7) * C[1]) * (1 - f * 0.4), sx = cos(an), sy = sin(an); if ((sy > 0) !== !!half) { if (A.length > 1) paint(); A = []; B = []; continue; } A.push([x + sx * R, y + sy * R * 0.52 - C[2] - (26 * (1 - f * 0.4)) * Math.pow(sin(PI * Math.pow(u, 1.5)), 0.7) * (1 - C[1]) * 0.9]); B.unshift([x + sx * (R + 5), y + sy * (R + 5) * 0.52 - C[2] - (26 * (1 - f * 0.4)) * Math.pow(sin(PI * Math.pow(u, 1.5)), 0.7) * (1 - C[1]) * 0.9 - h]); } if (A.length > 1) paint(); g.restore(); function paint() { K.F4.path(g, A.concat(B)); g.fillStyle = C[0]; g.fill(); } }); }
  var ha = a0 + span * hd; if (f < 0.6) { var hx = x + cos(ha) * R, hy = y + sin(ha) * R * 0.52 - 10; G.flare(g, hx, hy, 18, '#bfeeff', 1 - f / 0.6, ha); if (!V.calmN) G.sparks(g, hx, hy, f / 0.6, 4, '#bfeeff', { n: 8, r: 30, up: 0.5, len: 8 }); }
  if (!w4low(V)) for (i = 0; i < 12; i++) { var q = u01(f * 1.3 - i * 0.03), an2 = a0 + span * i / 12 * hd, px = x + cos(an2) * (R + 12 + 26 * q), py = y + sin(an2) * (R + 12 + 26 * q) * 0.52 - 22 * 4 * q * (1 - q) - 8; if (q <= 0 || q >= 1) continue; g.save(); g.globalAlpha *= 1 - q; ob(g, px, py, 2.6, 3, '#0b3c62'); ob(g, px, py, 1.9, 2.2, '#8ad4ee'); ob(g, px - 0.5, py - 0.7, 0.7, 0.8, '#ffffff'); g.restore(); }
  (p.pts || []).forEach(function (b, k2) { atBurst(g, b[0], b[1] + 5, 9, 22, u01(f * 1.1), k2 + 2, true); });
} });
kind('at_whale', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 솟구쳐 떨어지는 고래: 몸을 마디로 나눠 길을 따라 휜다
  var G = K.G, el = f * p.dur, D = p.fl, T = D * 0.93, e = el / T, d = p.dir, sp = p.sp, H = p.h, gy = y + 8, s = p.s, c = atBody(), n = 30, i, low = w4low(V), lenU = 150 * s / (sp * 0.8 + H * 1.5), x0 = -sp / 2, xs, xe; if (!c) return; xs = x - d * sp / 2; xe = x + d * sp / 2;
  function P(u) { return [x0 + sp * u, -H * 4 * u * (1 - u)]; }
  atBurst(g, xs, gy, 20 * s, 46 * s, u01((e - 0.02) / 0.5), 3, low);
  if (e < 1 + lenU) { var hu = e * (1 + 0) * (1) ; G.soft(g, x - d * sp / 2 + d * sp * u01(hu - lenU / 2), gy, 44 * s, '#01060e', 0.55, 0.3); g.save(); g.translate(x, gy); g.scale(d, 1); g.beginPath(); g.rect(-sp, -H - 90, sp * 2, H + 92); g.clip(); g.imageSmoothingEnabled = true; var w = 150 / n; for (i = 0; i < n; i++) { var u = hu - (1 - (i + 0.5) / n) * lenU; if (u < -0.03 || u > 1.03) continue; var a = P(u), b = P(u + 0.01), an = Math.atan2(b[1] - a[1], b[0] - a[0]), wag = i < 8 && !V.calmN ? sin(el * 13) * (8 - i) * 0.5 : 0; g.save(); g.translate(a[0], a[1] + wag); g.rotate(an); g.drawImage(c, i * w * 4, 0, w * 4, 280, -w * s * 0.62, -33 * s, w * s * 1.24, 70 * s); g.restore(); } g.restore();
    if (!low) for (i = 0; i < 12; i++) { var q = (el * 1.7 + hs(i, 3)) % 1, u2 = hu - lenU * hs(i, 5); if (u2 < 0.05 || u2 > 0.95) continue; var a2 = P(u2), px = x + d * a2[0] + (hs(i, 7) - 0.5) * 12, py = gy + a2[1] + 12 * s + 60 * q * q; if (py > gy) continue; g.save(); g.globalAlpha *= 1 - q; ob(g, px, py, 1.7, 2.8, '#3a90bc'); ob(g, px, py - 0.4, 0.8, 1.6, '#eafaff'); g.restore(); } }
  var h = el - D + 0.06; if (h > 0) { atBurst(g, xe - d * 12, gy, (p.fin ? 46 : 32) * s, (p.fin ? 104 : 72) * s, u01(h / 0.95), 8, low); var q2 = u01(h / 0.55); G.ring(g, xe - d * 12, gy, 12 + (p.fin ? 96 : 58) * out(q2), '#a8e8ff', 1 - q2, { w: 6 * (1 - q2) + 0.6, sq: 0.5 }); if (h < 0.14) G.glow(g, xe - d * 12, gy - 8, 50, '#dff8ff', 0.8 * (1 - h / 0.14), 0.7); (p.pts || []).forEach(function (b, k) { atBurst(g, b[0], b[1] + 5, 11, 30, u01(h / 0.6), k + 4, true); }); }
} });
kind('at_fluke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 여운: 꼬리지느러미가 들렸다 천천히 잠긴다
  var F = K.F4, el = f * p.dur, q = u01(el / p.dur), up = Math.sin(PI * Math.pow(q, 0.8)), c = F.bake('at_fl', 70, 62, 4, function (b) { b.translate(35, 0); function half(s) { b.beginPath(); b.moveTo(0, 15); b.bezierCurveTo(s * 9, 5, s * 24, 1, s * 33, 7); b.bezierCurveTo(s * 29, 12, s * 22, 20, s * 5, 24); b.lineTo(0, 25); b.closePath(); } b.strokeStyle = '#030a16'; b.lineWidth = 3; b.fillStyle = F.lg(b, -7, 0, 7, 0, [0, '#0a1e36', 0.4, '#2c6288', 1, '#081a30']); b.beginPath(); b.moveTo(-4.6, 20); b.quadraticCurveTo(-6, 40, -12, 62); b.lineTo(12, 62); b.quadraticCurveTo(6, 40, 4.6, 20); b.closePath(); b.stroke(); b.fill(); [-1, 1].forEach(function (s) { half(s); b.stroke(); b.fillStyle = F.lg(b, 0, 4, 0, 25, [0, '#4a8cb0', 0.3, '#1c4a6e', 1, '#0a1e36']); b.fill(); b.fillStyle = 'rgba(232,246,250,.85)'; b.beginPath(); b.moveTo(s * 31, 7.6); b.bezierCurveTo(s * 27, 12, s * 21, 17, s * 10, 20.4); b.bezierCurveTo(s * 18, 14, s * 24, 10, s * 31, 7.6); b.fill(); }); }); y += 8;
  g.save(); g.beginPath(); g.rect(x - 60, y - 90, 120, 90); g.clip(); F.put(g, c, x, y + 31 - 54 * up, 0.9 * (1 - 0.1 * sin(el * 2)), 0.9, 0.1 * sin(el * 1.6), 1); g.restore(); atFoam(g, x, y, 12 + 3 * sin(el * 3), 3, Math.min(1, up * 3) * 0.9); g.globalAlpha = 1; if (!w4low(V)) for (var i = 0; i < 7; i++) { var d = (el * 1.3 + hs(i, 3)) % 1, px = x + (hs(i, 5) - 0.5) * 54, py = y - 48 * up + 14 + d * d * 40; if (py > y || up < 0.3) continue; ob(g, px, py, 1.1, 2.2, '#a8e4f8'); } } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('attuma', big)].beats, n = B.length, e = B[n - 1], FL = 0.62;
  K.reg('attuma', big, { motion: big ? '고래 셋이 엇갈려 솟구치기' : '휘돌린 뒤 고래가 솟구쳐 덮치기',
    cast: function (c) { start(c, '#2a5a8a', 'back'); c.sfx('water'); var x = c.ux, y = c.uy, s0 = c.dx < -0.01 ? -1 : 1, SP = []; c.atA = [c.fx('at_sea', { x: x, y: y, big: big, sp: SP, dur: e + 4 })];
      B.forEach(function (T, i) { if (i < 2) return; var L = i === n - 1, d = (i % 2 ? -1 : 1) * s0, oy = big ? [0, 0, -0.9, 1.0, 0.1][i] : 0.2, sp = L ? 168 : 138, fl = Math.min(FL, T - 0.12); SP.push([x * 16 + 8 + d * (sp / 2 - 12), (y + oy) * 16 + 12, T], [x * 16 + 8 - d * sp / 2, (y + oy) * 16 + 12, T - fl]); c.at(T - fl, function (c2) { if (c2.atX) return; var o = c2.fx('at_whale', { x: x, y: y + oy, dir: d, sp: sp, h: L ? 92 : 66, s: L ? 1 : 0.68, fl: fl, fin: L, dur: fl + 1 }); c2['atW' + i] = o; c2.atA.push(o); c2.sfx('mar_deep'); }); });
      c.at(e + 1.15, function (c2) { if (!c2.atX) c2.atA.push(c2.fx('at_fluke', { x: x + s0 * 3, y: y - 0.6, dur: 2.5 })); }); K.G.buzz(c, 14); },
    cancel: function (c) { c.atX = 1; (c.atA || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var P = w4pts(c, 10);
      if (i < 2) { c.fx('at_swing', { x: c.ux, y: c.uy, dir: i ? -1 : 1, pts: P, dur: 0.5 }); c.sfx('whirl').sfx('hf_heavy').pose('spin', 0.22, 3).shake(0.2).stop(0.03); K.G.buzz(c, 24); }
      else { if (c['atW' + i]) c['atW' + i].pts = P; c.sfx(L ? 'mar_surge' : 'mar_splash').boom('mar_splash').shake(L ? 0.45 : 0.28).stop(L ? 0.08 : 0.03).light(c.ux, c.uy, 44, '#a8e8ff', 0.7, 0.4); K.G.buzz(c, L ? [80, 40, 150] : 28); if (L) c.boom('quakeHit').flash('#dff8ff', 0.05); } } });
});
})();

