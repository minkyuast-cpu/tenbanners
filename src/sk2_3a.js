// 필살기 대개편 (sk2) 3번 몫의 첫 묶음: 미호크 · 버기 · 징베 · 아카이누 · 코비 · 카이도 · 사보 · 우솝 · 브룩 · 로 · 샹크스 · 마르코 · 키자루
//   설계는 docs/sk2/design-3.json, 만드는 법은 docs/sk2/BUILD.md. 영웅마다 쓰임새가 다르게 (한 방 · 속임수 · 수호수 · 장판 · 난무 · 변신 · 연쇄 · 설치 · 노래 · 공간 · 휩쓸기 · 살림 · 돌파)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
var FX2 = DS.WI_FX2 || {};

// ───────── 미호크: 한 방. 오래 겨누고 단 한 번 내리긋는다 ─────────
K.hero('mihawk', { arch: 'snipe', c: ['#1b1b22', '#05050a', '#e8ecf6'],
  base: { name: '흑도 요루', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'brace', beats: [0.62, 0.78],
    eff: [{ t: 'dmg', m: 2.72, b: 0 }, { t: 'dmg', m: 0.37, to: 'foe', at: 'tgt', r: 1, b: 1 }, { t: 'knock', n: 2, row: 1, b: 1 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 1 }],
    desc: '4칸 안의 적 하나를 가만히 겨눈 뒤 단 한 번 내리긋는다. 300%. 검기가 그 적과 곁의 적에게 번져 40%. 줄줄이 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다.' },
  aw: { name: '세계 제일의 한 칼', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'brace', beats: [0.82, 1.0],
    eff: [{ t: 'dmg', m: 2.53, b: 0 }, { t: 'dmg', m: 0.49, to: 'foe', at: 'tgt', r: 2, b: 1 }, { t: 'wCull', th: 0.2, to: 'foe', at: 'tgt', r: 2, b: 1 }, { t: 'knock', n: 2, row: 1, b: 1 },
      { t: 'buff', s: 'def', p: -30, dur: 10, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '더 오래 겨눈 뒤 세상을 가르는 한 칼. 360%. 검기가 둘레 2칸에 번져 70%. 맞고 체력이 20% 아래로 떨어진 보통 적은 그 자리에서 쓰러진다. 두 칸 밀어내고 방어 30% 낮춤 (10초), 게이지를 30 깎는다.' } });

// ───────── 버기: 속임수. 몸이 조각나 날아가고 빨간 코가 눈길을 끈다. 각성은 붙어 따라가는 폭탄 ─────────
K.state('buggy_bomb', { every: 0.05, k: 'buggy_bombst',
  tick: function (sim, v, st) { if (st.n) return; st.n = 1; var by = sim.byId[st.by]; if (!by) return;
    var L = sim.units.filter(function (w) { var s = K.has(w, 'buggy_bomb'); return s && s.sid === st.sid && !s.n2; });
    L.sort(function (a, b) { return K.dist(a, by) - K.dist(b, by) || (a.id < b.id ? -1 : 1); }); L.forEach(function (w, i) { var s = K.has(w, 'buggy_bomb'); s.n = s.n2 = 1; if (i) K.off(sim, w, 'buggy_bomb', 'off'); }); },
  end: function (sim, v, st, why) { if (why === 'off') return; var by = sim.byId[st.by]; if (by && !by.dead) K.sub(sim, by, st.sid, v, { r: 1, eff: [{ t: 'dmg', m: 1.5 }] }); } });
K.hero('buggy', { arch: 'trick', c: ['#e8423a', '#2a1c4a', '#ffe9c2'],
  base: { name: '바라바라 축제', tg: 'dir', len: 6, back: 2, fx: 'charge', ic: 'hoof', beats: [0.42, 0.78],
    eff: [{ t: 'dmg', m: 1.28, b: 0 }, { t: 'dmg', m: 1.28, b: 1 }, { t: 'taunt', dur: 5, b: 1 }, { t: 'status', s: 'slow', dur: 5, b: 1 }],
    desc: '몸이 툭툭 조각나 직선 6칸을 날며 두 번 친다. 모두 240%. 떠 있는 빨간 코가 적의 눈길을 5초 끌고 5초 동안 느리게 한다. 버기는 두 칸 물러나 다시 붙는다.' },
  aw: { name: '특제 버기 폭탄', tg: 'dir', len: 6, back: 2, fx: 'charge', ic: 'hoof', beats: [0.42, 0.78],
    eff: [{ t: 'dmg', m: 1.38, b: 0 }, { t: 'dmg', m: 1.38, b: 1 }, { t: 'wState', s: 'buggy_bomb', dur: 1.5, half: 0, b: 0 },
      { t: 'taunt', dur: 6, b: 1 }, { t: 'status', s: 'slow', dur: 7, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '조각난 몸이 두 번 치고 (모두 200%), 처음 맞은 적에게 빨간 폭탄이 붙는다. 1.5초 뒤 쾅! 그 적과 둘레 1칸에 110%. 6초 동안 눈길을 끌고 7초 동안 느리게, 한 칸 밀어낸다.' } });

// ───────── 징베: 수호수. 물결 세 번 끝에 물 고래상어가 솟아 아군 앞을 막는다 ─────────
K.pet('jinbe_whale', { size: 1.7, name: '물 고래상어', base: 'm_sword', sprite: 'sk2_jinbe_whale', hp: 1.6, at: 0.6, over: { mv: 2 }, c: ['#3fa4e8', '#0d2d52', '#dff4ff'],
  taunt: { r: 2, dur: 3, every: 3 }, pulse: { every: 1.6, r: 1, eff: [{ t: 'dmg', m: 0.12 }, { t: 'status', s: 'wet', dur: 4 }] } });
K.pet('jinbe_shark', { size: 1.4, name: '물 상어', base: 'm_sword', sprite: 'sk2_jinbe_shark', hp: 0.5, over: { mv: 4, spd: 1.3 }, c: ['#3fa4e8', '#0d2d52', '#ffffff'] });
K.hero('jinbe', { arch: 'beast', c: ['#3fa4e8', '#0d2d52', '#dff4ff'],
  base: { name: '오천 장 기와 정권', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.3, 0.52, 0.78],
    eff: [{ t: 'dmg', m: 0.62, b: 0 }, { t: 'dmg', m: 0.62, b: 1 }, { t: 'dmg', m: 1.04, b: 2 }, { t: 'status', s: 'wet', dur: 10, b: 2 }, { t: 'knock', n: 1, b: 2 },
      { t: 'wPet', pet: 'jinbe_whale', n: 1, dur: 8, k: 0.6, ka: 0.5, kh: 1.2, kd: 1.4, cap: 1, b: 2 }],
    desc: '정권 한 번에 물결이 세 번 번져 둘레 3칸을 친다. 모두 210%, 10초 젖음, 한 칸 밀어낸다. 물 고래상어가 솟아 8초 동안 앞을 막고 적의 눈길을 끈다. 맞서는 적에게 물보라를 튀긴다.' },
  aw: { name: '무뢰관', tg: 'self', area: 'r3', side: 'enemy', fx: 'water', ic: 'wave', beats: [0.3, 0.52, 0.8],
    eff: [{ t: 'dmg', m: 0.76, b: 0 }, { t: 'dmg', m: 0.76, b: 1 }, { t: 'dmg', m: 1.34, b: 2 }, { t: 'status', s: 'wet', dur: 14, b: 2 }, { t: 'status', s: 'slow', dur: 7, b: 2 }, { t: 'knock', n: 2, b: 2 },
      { t: 'wPet', pet: 'jinbe_whale', n: 1, dur: 10, k: 0.6, ka: 0.5, kh: 1.3, kd: 1.4, cap: 1, b: 2 }, { t: 'wPet', pet: 'jinbe_shark', n: 3, dur: 4, k: 0.5, ka: 0.42, kh: 0.4, kd: 0.8, cap: 3, b: 2 }],
    desc: '바닥을 울린 정권에 물결이 세 번 번진다. 모두 280%, 14초 젖음, 7초 둔화, 두 칸 밀어낸다. 물 고래상어가 10초 동안 앞을 막고, 작은 물 상어 셋이 4초 동안 적에게 물고 늘어진다.' } });

// ───────── 아카이누: 장판. 끓는 주먹 두 번에 둘레가 용암 바다가 된다 ─────────
K.hero('akainu', { arch: 'field', c: ['#ff5a1f', '#3a0a04', '#ffd27a'],
  base: { name: '대분화', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.36, 0.78],
    zone: { dur: 4, every: 1, k: 'fire', to: 'foe', eff: [{ t: 'dmg', m: 0.28 }] },
    eff: [{ t: 'dmg', m: 1.03, b: 0 }, { t: 'dmg', m: 1.2, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'taunt', dur: 5, b: 1 }],
    desc: '끓는 주먹으로 땅을 두 번 쳐 둘레 2칸을 친다. 모두 200%, 한 칸 밀어내고 5초 동안 눈길을 끈다. 녹은 땅이 4초 동안 남아 1초마다 그 위의 적을 태운다 (한 번에 25%).' },
  aw: { name: '유성 화산', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.36, 0.78, 1.5],
    zone: { dur: 5, every: 1, k: 'fire', to: 'foe', eff: [{ t: 'dmg', m: 0.33 }] },
    eff: [{ t: 'dmg', m: 1.39, b: 0 }, { t: 'dmg', m: 1.61, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'taunt', dur: 6, b: 1 }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 1 }, { t: 'dmg', m: 0.94, b: 2 }],
    desc: '땅을 두 번 쳐 둘레 2칸 (모두 220%), 두 칸 밀어내고 6초 동안 눈길을 끈다. 하늘로 쏜 용암 주먹이 녹은 땅 위로 떨어져 70%. 녹은 땅은 5초 남아 1초마다 25%. 내 방어 +30% (10초).' } });

// ───────── 코비: 난무. 한 적을 따라붙어 주먹을 몰아친다 ─────────
K.hero('koby', { arch: 'flurry', c: ['#f0c24a', '#1d3c6e', '#fff5d6'],
  base: { name: '정직한 주먹', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.3, 0.44, 0.58, 0.82],
    eff: [{ t: 'dmg', m: 0.62, b: 0 }, { t: 'dmg', m: 0.62, to: 'foe', at: 'tgt', r: 1, b: 0 }, { t: 'dmg', m: 0.62, b: 1 }, { t: 'dmg', m: 0.62, to: 'foe', at: 'tgt', r: 1, b: 1 }, { t: 'dmg', m: 0.62, b: 2 }, { t: 'dmg', m: 0.62, to: 'foe', at: 'tgt', r: 1, b: 2 },
      { t: 'dmg', m: 1.12, b: 3 }, { t: 'dmg', m: 1.12, to: 'foe', at: 'tgt', r: 2, b: 3 }, { t: 'knock', n: 1, b: 3 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self', b: 3 }],
    desc: '도망치지 않고 한 적에게 붙어 주먹을 네 번 몰아친다. 모두 220%. 주먹 바람이 곁의 적에게도 닿는다. 마지막 주먹에 한 칸 밀어내고 내 공격 +25% (10초).' },
  aw: { name: '도망치지 않는 주먹', tg: 'enemy', rng: [1, 2], fx: 'fist', ic: 'brace', beats: [0.26, 0.36, 0.46, 0.56, 0.66, 1.15],
    eff: [{ t: 'dmg', m: 0.53, b: 0 }, { t: 'dmg', m: 0.53, to: 'foe', at: 'tgt', r: 1, b: 0 }, { t: 'dmg', m: 0.53, b: 1 }, { t: 'dmg', m: 0.53, to: 'foe', at: 'tgt', r: 1, b: 1 }, { t: 'dmg', m: 0.53, b: 2 }, { t: 'dmg', m: 0.53, to: 'foe', at: 'tgt', r: 1, b: 2 },
      { t: 'dmg', m: 0.53, b: 3 }, { t: 'dmg', m: 0.53, to: 'foe', at: 'tgt', r: 1, b: 3 }, { t: 'dmg', m: 0.53, b: 4 }, { t: 'dmg', m: 0.53, to: 'foe', at: 'tgt', r: 1, b: 4 }, { t: 'dmg', m: 1.48, b: 5 },
      { t: 'dmg', m: 1.48, to: 'foe', at: 'tgt', r: 2, b: 5 }, { t: 'knock', n: 2, b: 5 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self', b: 5 }],
    desc: '팔이 여럿으로 보일 만큼 다섯 번 몰아치고, 한 발 물러섰다가 파도와 함께 마지막 주먹. 모두 290%. 주먹 바람과 파도가 곁의 적에게도 닿는다. 두 칸 밀어내고 내 공격 +35% (12초).' } });

// ───────── 카이도: 변신. 내리찍고 푸른 용이 되어 한동안 불을 뿜는다 ─────────
K.state('kaido_fall', { k: 'kaido_fallfx' });
K.state('kaido_sky', { every: 0.5,
  end: function (sim, v, st, why) { if (why !== 'time' || v.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'kaido_fall', on: 1, dur: 0.6, sk: st.sid }); K.sub(sim, v, st.sid, v, { r: 2, eff: [{ t: 'dmg', m: 0.5 }], push: 2 }); } });
K.hero('kaido', { arch: 'form', c: ['#4fa8ff', '#10204a', '#ffd06a'],
  base: { name: '뇌명팔괘', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.55],
    eff: [{ t: 'dmg', m: 2.05, b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'gauge', v: -30, b: 0 }, { t: 'buff', s: 'def', p: 20, dur: 8, to: 'self', b: 0 },
      { t: 'wForm', dur: 8, r: 1, k: 'kaido_breath', hit: [{ t: 'dmg', m: 0.26 }], b: 0 }],
    desc: '쇠몽둥이로 땅을 내리찍어 둘레 2칸. 210%, 두 칸 밀어내고 게이지를 30 깎는다. 8초 동안 푸른 용이 되어 평타가 불 숨결로 바뀐다 (맞은 자리와 곁에 26%). 방어 +20%.' },
  aw: { name: '승룡 화염팔괘', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'horn', beats: [0.55],
    eff: [{ t: 'dmg', m: 2.6, b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'gauge', v: -45, b: 0 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 0 }, { t: 'buff', s: 'def', p: 20, dur: 10, to: 'self', b: 0 },
      { t: 'wForm', dur: 10, r: 1, k: 'kaido_breath', hit: [{ t: 'dmg', m: 0.24 }], b: 0 }, { t: 'wState', s: 'kaido_sky', dur: 10, to: 'self', b: 0 }],
    desc: '내리찍어 둘레 2칸 260%, 게이지를 45 깎고 둘레 아군 게이지 +25. 10초 동안 용이 되어 불을 뿜는다. 변신이 끝나면 불을 두른 용이 하늘에서 내리꽂혀 둘레 2칸 50%, 두 칸 밀어낸다.' } });

// ───────── 사보: 연쇄. 불의 발톱이 적에서 적으로 튄다 ─────────
K.hero('sabo', { arch: 'chain', c: ['#ff7a2a', '#3a1206', '#fff0b0'],
  base: { name: '화권', tg: 'enemy', rng: [1, 4], fx: 'fire', ic: 'mark', beats: [0.3, 0.62],
    eff: [{ t: 'dmg', m: 1.77, b: 0 }, { t: 'chain', n: 3, r: 3, m: 1.43, b: 0 }, { t: 'status', s: 'burn', dur: 6, p: 2, to: 'foe', at: 'tgt', r: 3, b: 0 }, { t: 'dmg', m: 0.86, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '갈고리 손끝의 불이 첫 적을 할퀴고 다음 적, 또 다음 적으로 튄다 (넷까지). 첫 적 130%, 옮겨 간 적마다 105%. 첫 적은 한 번 더 할퀴어 65%. 둘레 3칸이 6초 동안 불탄다. 첫 적에게 표식 (받는 피해 +20%, 8초).' },
  aw: { name: '화염 용왕', tg: 'enemy', rng: [1, 4], fx: 'fire', ic: 'mark', beats: [0.3, 1.05],
    eff: [{ t: 'dmg', m: 1.38, b: 0 }, { t: 'chain', n: 4, r: 3, m: 1.11, b: 0 }, { t: 'status', s: 'burn', dur: 8, p: 3, to: 'foe', at: 'tgt', r: 3, b: 0 },
      { t: 'dmg', m: 0.89, b: 1 }, { t: 'chain', n: 4, r: 3, m: 0.71, b: 1 }, { t: 'status', s: 'mark', dur: 10, p: 25, to: 'foe', at: 'tgt', r: 3, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '불길이 다섯 적을 튀며 할퀸다 (첫 적 110%, 옮겨 간 적마다 85%). 다섯째에서 불의 용으로 커져 지나온 길을 되짚으며 한 번씩 더 문다 (첫 적 70%, 나머지 55%). 8초 화상, 둘레 표식 (+25%, 10초).' } });

// ───────── 우솝: 설치. 씨앗 셋이 덩굴 꽃 포탑으로 자란다 ─────────
K.pet('usopp_vine', { name: '덩굴 포탑', base: 'm_archer', sprite: 'sk2_usopp_vine', still: 1, hp: 0.8, over: { rng: [1, 3], mv: 0, kite: 0 }, c: ['#58c04a', '#1d4a1a', '#ffe36a'] });
K.pet('usopp_fire', { name: '불꽃 덩굴 포탑', base: 'm_archer', sprite: 'sk2_usopp_fire', still: 1, hp: 0.8, over: { rng: [1, 3], mv: 0, kite: 0 }, on: ['burn', 4, 2], c: ['#ff7a3a', '#4a1a0e', '#ffe36a'],
  end: { r: 1, eff: [{ t: 'dmg', m: 0.2 }] } });
K.hero('usopp', { arch: 'turret', c: ['#58c04a', '#1d4a1a', '#ffe36a'],
  base: { name: '필살 초록별', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'arrow', ic: 'volley', beats: [0.5],
    eff: [{ t: 'dmg', m: 0.6, b: 0 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 0 }, { t: 'wPet', pet: 'usopp_vine', n: 3, at: 'aim', dur: 10, k: 0.5, ka: 0.42, kh: 0.6, kd: 0.9, cap: 3, b: 0 }],
    desc: '새총으로 씨앗 셋을 쏜다. 떨어진 자리 둘레 1칸에 55%, 표식 (+20%, 8초). 씨앗은 입 벌린 덩굴 꽃 포탑이 되어 10초 동안 3칸 안의 적에게 씨앗을 뱉는다.' },
  aw: { name: '필살 불새 별', tg: 'tile', rng: [1, 6], area: 'r1', fx: 'arrow', ic: 'volley', beats: [0.5],
    eff: [{ t: 'dmg', m: 0.5, b: 0 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 0 }, { t: 'wPet', pet: 'usopp_fire', n: 3, at: 'aim', dur: 12, k: 0.5, ka: 0.5, kh: 0.6, kd: 0.9, cap: 3, b: 0 }],
    desc: '불씨 씨앗 셋을 쏜다. 둘레 1칸 50%, 표식 (+25%, 10초). 붉게 물든 덩굴 꽃 포탑 셋이 12초 동안 불새 씨앗을 뱉어 적을 태운다. 시들 때 불씨 꽃가루가 둘레에 흩날려 20%.' } });

// ───────── 브룩: 노래. 뱃노래 두 곡. 아군 머리 위로 음표가 맴돈다 ─────────
K.hero('brook', { arch: 'hymn', c: ['#c4a6ff', '#1a1030', '#fff6dc'],
  base: { name: '빙크스의 술', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.4, 2.2],
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, b: 0 }, { t: 'gauge', v: 25, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'cleanse', b: 1 }, { t: 'gauge', v: 5, b: 1 }],
    desc: '바이올린으로 옛 뱃노래를 켠다. 모든 아군의 나쁜 상태를 풀고 게이지 +25, 12초 동안 공격 +20%. 후렴에 한 번 더 나쁜 상태를 털어 주고 게이지 +5.' },
  aw: { name: '새로운 세계', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'horn', beats: [0.4, 1.1, 1.6, 2.1, 2.6],
    eff: [{ t: 'buff', s: 'atk', p: 25, dur: 14, b: 0 }, { t: 'gauge', v: 35, b: 0 }, { t: 'cleanse', b: 0 },
      { t: 'heal', m: 0.25, b: 1 }, { t: 'heal', m: 0.25, b: 2 }, { t: 'heal', m: 0.25, b: 3 }, { t: 'heal', m: 0.25, b: 4 }, { t: 'gauge', v: -10, to: 'foe', r: 3, b: 4 }],
    desc: '첫 곡에 나쁜 상태를 풀고 게이지 +35, 14초 공격 +25%. 둘째 곡이 이어지며 네 번에 나눠 상처를 메운다 (마공의 120%). 마지막 음의 찬 바람이 둘레 3칸 적의 게이지를 10 깎는다.' } });

// ───────── 로: 공간. 푸른 막 안의 적을 마음대로 옮긴다 ─────────
//   막 안의 적에게 짧은 상태를 걸고, 같은 기술의 첫 박자에서 가장 먼 적(각성은 둘)을 로 앞으로 옮긴다. 각성은 가장 다친 아군을 로 뒤로
function lawMove(sim, st, n, ally) {
  if (sim._lawT === sim.t && sim._lawS === st.sid) return; sim._lawT = sim.t; sim._lawS = st.sid;
  var by = sim.byId[st.by]; if (!by || by.dead) return;
  var L = sim.units.filter(function (v) { return !v.dead && K.has(v, 'law_room') && v.role !== 'boss' && !v.big; });
  L.sort(function (a, b) { return K.dist(b, by) - K.dist(a, by) || (a.id < b.id ? -1 : 1); });
  L.slice(0, n).forEach(function (v) { var p = sim.freeNear(by.x + (by.face || 1), by.y, v.mt || 'foot', 2); if (!p || K.dist(p, by) >= K.dist(v, by)) return; var f = [v.x, v.y]; sim.moveTo(v, p.x, p.y); sim.emit({ t: 'blink', id: v.id, from: f, to: [p.x, p.y] }); sim.emit({ t: 'sk2State', id: v.id, s: 'law_swap', on: 1, dur: 0.5, sk: st.sid }); });
  if (!ally) return;
  var A = sim.units.filter(function (v) { return !v.dead && v !== by && v.side === by.side && v.role !== 'shade' && v.role !== 'summon' && K.dist(v, by) <= 6 && !v.big; });
  A.sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || (a.id < b.id ? -1 : 1); });
  var w = A[0]; if (!w || w.hp >= w.mhp * 0.95) return;
  var q = sim.freeNear(by.x - (by.face || 1) * 2, by.y, w.mt || 'foot', 2); if (!q) return;
  var f2 = [w.x, w.y]; sim.moveTo(w, q.x, q.y); sim.emit({ t: 'blink', id: w.id, from: f2, to: [q.x, q.y] }); sim.emit({ t: 'sk2State', id: w.id, s: 'law_swap', on: 1, dur: 0.5, sk: st.sid });
}
K.state('law_swap', { k: 'law_swap' });
K.state('law_room', { every: 0.05, tick: function (sim, v, st) { if (st.n) return; st.n = 1; lawMove(sim, st, st.e.n || 1, st.e.ally); } });
K.hero('law', { arch: 'time', c: ['#6fd0ff', '#0a2238', '#e6fbff'],
  base: { name: '룸', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.45, 0.95],
    eff: [{ t: 'dmg', m: 0.71, type: 'magic', b: 0 }, { t: 'wState', s: 'law_room', dur: 0.3, n: 1, half: 0, b: 0 }, { t: 'dmg', m: 1.37, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 9, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '6칸 안에 푸른 막을 편다 (둘레 2칸). 막 안의 적을 치고 (65%), 손가락을 튕겨 가장 먼 적 하나를 로 앞으로 옮긴다. 이어 긴 칼로 막 안을 가로로 긋는다 (125%). 9초 둔화, 게이지를 30 깎는다.' },
  aw: { name: '샴블즈', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.45, 0.95, 1.35],
    eff: [{ t: 'dmg', m: 0.73, type: 'magic', b: 0 }, { t: 'wState', s: 'law_room', dur: 0.3, n: 2, ally: 1, half: 0, b: 0 }, { t: 'dmg', m: 1.09, type: 'magic', b: 1 }, { t: 'dmg', m: 1.09, type: 'magic', b: 2 },
      { t: 'status', s: 'slow', dur: 12, b: 2 }, { t: 'gauge', v: -45, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }],
    desc: '막 안의 적을 치고 (65%), 가장 먼 적 둘을 로 앞으로 옮기고, 가장 다친 아군 하나를 로 뒤의 안전한 곳으로 옮긴다. 칼로 두 번 긋는다 (모두 195%). 12초 둔화, 게이지 45 깎음, 표식.' } });

// ───────── 샹크스: 휩쓸기. 기세가 물결로 번지고 한 팔로 한 바퀴 ─────────
K.state('shanks_awe', { every: 0.05, tick: function (sim, v, st) { if (st.n) return; st.n = 1; var by = sim.byId[st.by]; if (by && !by.dead && (v.gauge || 0) < 30 && FX2.wHold) FX2.wHold(sim, by, { dur: 1 }, [v]); } });
K.hero('shanks', { arch: 'sweep', c: ['#c41e2a', '#22070c', '#ffe0d0'],
  base: { name: '그리폰 내려치기', tg: 'self', area: 'r2', side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.3, 0.62, 1.05],
    eff: [{ t: 'buff', s: 'atk', p: 20, dur: 12, to: 'ally', r: 2, b: 0 }, { t: 'dmg', m: 0.42, b: 0 }, { t: 'dmg', m: 0.42, b: 1 }, { t: 'dmg', m: 0.9, b: 2 }, { t: 'gauge', v: -40, b: 2 }],
    desc: '둘레 2칸 아군 공격 +20% (12초). 검붉은 기세가 두 번 물결쳐 번지고 (모두 120%), 한 팔로 칼을 크게 한 바퀴 휘두른다 (130%). 게이지를 40 깎는다.' },
  aw: { name: '패왕의 기세', tg: 'self', area: 'r3', side: 'enemy', fx: 'charge', ic: 'charge', beats: [0.3, 0.5, 0.7, 0.9, 1.4, 1.85],
    eff: [{ t: 'buff', s: 'atk', p: 30, dur: 14, to: 'ally', r: 3, b: 0 }, { t: 'dmg', m: 0.34, b: 0 }, { t: 'dmg', m: 0.34, b: 1 }, { t: 'dmg', m: 0.34, b: 2 }, { t: 'dmg', m: 0.34, b: 3 },
      { t: 'wState', s: 'shanks_awe', dur: 0.2, half: 0, b: 3 }, { t: 'dmg', m: 0.69, b: 4 }, { t: 'dmg', m: 0.69, b: 5 }, { t: 'gauge', v: -50, b: 5 }],
    desc: '둘레 3칸 아군 공격 +30% (14초). 기세가 네 겹으로 번져 (모두 155%) 게이지가 30 아래인 적은 무릎을 꿇고 1초 굳는다. 칼을 한 바퀴, 반대로 한 바퀴 (모두 155%). 게이지를 50 깎는다.' } });

// ───────── 마르코: 살림. 푸른 불꽃 날개로 둘레를 낮게 한 바퀴 ─────────
K.hero('marco', { arch: 'heal', c: ['#3ad0ff', '#0a2a48', '#fff2a8'],
  base: { name: '재생의 푸른 불꽃', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.3, 0.62, 0.95],
    eff: [{ t: 'dmg', m: 0.71, type: 'magic', b: 0 }, { t: 'heal', m: 0.15, to: 'ally', r: 2, b: 0 }, { t: 'dmg', m: 0.71, type: 'magic', b: 1 }, { t: 'heal', m: 0.15, to: 'ally', r: 2, b: 1 },
      { t: 'dmg', m: 0.85, type: 'magic', b: 2 }, { t: 'heal', m: 0.15, to: 'ally', r: 2, b: 2 }, { t: 'buff', s: 'atk', p: -25, dur: 10, b: 2 }],
    desc: '팔이 푸른 불꽃 날개로 바뀌어 둘레 2칸을 낮게 한 바퀴 난다. 지나갈 때마다 아군 상처를 메우고 (세 번, 마공의 80%) 적에게는 따갑게 튄다 (모두 160%). 적의 공격 −25% (10초).' },
  aw: { name: '불사조 날개', tg: 'self', area: 'r3', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.4, 0.75, 1.1, 1.6],
    eff: [{ t: 'dmg', m: 0.67, type: 'magic', b: 0 }, { t: 'wAloft', n: 3, dur: 8, b: 0 }, { t: 'heal', m: 0.15, to: 'ally', r: 3, b: 0 }, { t: 'dmg', m: 0.67, type: 'magic', b: 1 }, { t: 'heal', m: 0.15, to: 'ally', r: 3, b: 1 },
      { t: 'dmg', m: 0.67, type: 'magic', b: 2 }, { t: 'heal', m: 0.15, to: 'ally', r: 3, b: 2 }, { t: 'dmg', m: 0.96, type: 'magic', b: 3 }, { t: 'heal', m: 0.16, to: 'ally', r: 3, b: 3 }, { t: 'buff', s: 'atk', p: -35, dur: 12, b: 3 }],
    desc: '완전한 푸른 불새가 되어 가까운 아군 셋을 8초 동안 태워 띄운다. 둘레 3칸을 크게 돌고 내려앉으며 네 번 상처를 메우고 (마공의 110%) 적에게 튄다 (모두 190%). 적 공격 −35% (12초).' } });

// ───────── 키자루: 돌파. 노란 빛이 되어 적 사이를 꺾어 지나간다 ─────────
K.hero('kizaru', { arch: 'dash', c: ['#ffe14a', '#3a2e00', '#fffbe0'],
  base: { name: '야사카니노 마가타마', tg: 'enemy', rng: [1, 6], fx: 'meteor', ic: 'volley', beats: [0.3, 0.7],
    eff: [{ t: 'dmg', m: 1.53, b: 0 }, { t: 'chain', n: 3, r: 4, m: 1.53, b: 0 }, { t: 'dmg', m: 1.53, b: 1 }, { t: 'chain', n: 3, r: 4, m: 1.53, b: 1 }, { t: 'status', s: 'slow', dur: 8, to: 'foe', at: 'tgt', r: 4, b: 1 }, { t: 'wBehind', b: 1 }],
    desc: '몸이 노란 빛줄기가 되어 적 넷 사이를 오가며 빛탄을 두 차례 쏜다. 적마다 모두 230%. 둘레 적을 8초 동안 느리게 한다. 첫 적의 등 뒤에서 사람 모습으로 나타난다.' },
  aw: { name: '아마노 무라쿠모', tg: 'enemy', rng: [1, 6], fx: 'meteor', ic: 'volley', beats: [0.3, 0.62, 1.2],
    eff: [{ t: 'dmg', m: 0.9, b: 0 }, { t: 'chain', n: 5, r: 4, m: 0.9, b: 0 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'chain', n: 5, r: 4, m: 0.9, b: 1 }, { t: 'wBehind', b: 1 },
      { t: 'dmg', m: 1.59, to: 'foe', at: 'tgt', r: 1, b: 2 }, { t: 'status', s: 'slow', dur: 10, to: 'foe', at: 'tgt', r: 4, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 20, to: 'foe', at: 'tgt', r: 4, b: 2 }],
    desc: '빛으로 빚은 긴 칼을 들고 적 여섯 사이를 오가며 빛탄을 두 차례 쏜다 (적마다 모두 155%). 첫 적 뒤로 내려서서 하늘로 솟았다 빛 발차기 135% (곁의 적도). 둘레 적 10초 둔화, 받는 피해 +20%.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  // 물 고래상어: 넓적하고 반투명한 푸른 몸, 등에 흰 점. 몸 둘레로 물방울
  A.add('sk2_jinbe_whale', { g: 'pet', rim: '#7fd0ff', glow: function (g) { A.halo(g, 32, 44, 28, '#3fa4e8', 0.28); }, draw: function (g, pose, step) {
    var s = step === 1 ? -1 : step === 2 ? 1 : 0, at = pose === 'atk', die = pose === 'die';
    if (die) { P(g, B([6, 60, 18, 55, 32, 54, 46, 55, 58, 60, 32, 63]), '#3fa4e8', 1, 0.5); dot(g, 22, 57, 1.4, '#e6f6ff'); dot(g, 40, 58, 1.2, '#e6f6ff'); return; }
    P(g, B([4, 60, 16, 57, 32, 56.4, 48, 57, 60, 60, 32, 62.8]), '#1d5f99', 0, 0.2, 0);
    A.lean(g, pose, 0.12, function () {
      P(g, B([8, 40 + s, 14, 30, 30, 26, 46, 28, 54, 36, 52, 46, 40, 52, 22, 52, 12, 48]), '#3a8fd6', 1.4, 0.8);     // 넓적한 몸
      P(g, B([46, 30, 56, 22, 62, 18, 60, 30, 58, 40, 52, 44]), '#2f78c0', 1, 0.5);      // 꼬리
      P(g, V([26, 27, 32, 16, 37, 27]), '#2f78c0', 1, 0.5);      // 등지느러미
      P(g, B([10, 44, 22, 46, 36, 47, 48, 44, 40, 51, 22, 51]), '#cfeeff', 0, 0.3, 0);      // 배
      [[20, 33], [27, 31], [34, 33], [24, 38], [31, 37], [38, 37], [41, 32]].forEach(function (q) { dot(g, q[0], q[1], 1.3, '#f0faff'); });
      line(g, [9, at ? 43 : 42, 18, at ? 46 : 44], '#0c2d50', 1.2); dot(g, 15, 37, 1.4, '#0c2d50');
      dot(g, 4 + (step * 7) % 14, 26 - step * 2, 1.2, '#bfe8ff'); dot(g, 58 - (step * 5) % 9, 48 + step, 1, '#bfe8ff');
    });
  } });
  // 물 상어: 팔뚝만 한 푸른 물 상어, 이빨만 하얗다
  A.add('sk2_jinbe_shark', { g: 'pet', rim: '#9fe0ff', glow: function (g) { A.halo(g, 32, 46, 18, '#3fa4e8', 0.25); }, draw: function (g, pose, step) {
    var s = step === 1 ? -1.2 : step === 2 ? 1.2 : 0, at = pose === 'atk';
    if (pose === 'die') { P(g, B([16, 60, 24, 56, 32, 55, 40, 56, 48, 60, 32, 62]), '#3fa4e8', 1, 0.5); return; }
    A.lean(g, pose, 0.2, function () {
      P(g, B([14, 46 + s, 22, 38, 34, 36, 44, 38, 50, 44, 44, 50, 30, 52, 18, 50]), '#3c94dc', 1.2, 0.7);
      P(g, V([44, 40, 54, 32, 52, 44, 54, 54, 44, 48]), '#2b74bc', 1, 0.5); P(g, V([28, 37, 31, 28, 35, 37]), '#2b74bc', 1, 0.4);
      P(g, B([16, 48, 26, 50, 38, 50, 30, 53, 20, 52]), '#cfeeff', 0, 0.3, 0);
      line(g, [13, at ? 45 : 46, 23, at ? 50 : 48], '#0c2d50', 1.2); [15, 18, 21].forEach(function (x) { P(g, V([x, 47, x + 1.2, 49.6, x + 2.4, 47]), '#ffffff', 0, 0, 0); });
      dot(g, 20, 42, 1.3, '#0c2d50');
    });
  } });
  // 덩굴 포탑: 땅에서 솟은 덩굴 줄기 위 입 벌린 큰 꽃 머리 (불꽃 판은 붉은 꽃잎)
  [['sk2_usopp_vine', '#5bc24c', '#2a6a22', '#ffd84a', '#e85a6a'], ['sk2_usopp_fire', '#5bc24c', '#2a6a22', '#ff6a2a', '#ffcf4a']].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: q[3], glow: function (g) { A.halo(g, 32, 24, 20, q[3], 0.22); }, draw: function (g, pose, step) {
      var at = pose === 'atk', sw = step === 1 ? -1.5 : step === 2 ? 1.5 : 0;
      if (pose === 'die') { P(g, B([18, 60, 26, 55, 32, 54, 38, 55, 46, 60, 32, 62]), q[2], 1, 0.4); [[24, 56], [36, 57]].forEach(function (p) { dot(g, p[0], p[1], 2, q[3]); }); return; }
      P(g, B([14, 60, 22, 56, 32, 55, 42, 56, 50, 60, 32, 62.4]), '#3b2a18', 0, 0.2, 0);      // 흙
      A.curve(g, 32, 58, 24 + sw, 42, 32 + sw, 24, q[2], 4.4); A.curve(g, 32, 58, 24 + sw, 42, 32 + sw, 24, q[1], 2.2);      // 줄기
      P(g, B([22, 50, 10, 42, 24, 44]), q[1], 0.8, 0.5); P(g, B([34, 44, 50, 36, 44, 48]), q[1], 0.8, 0.5);      // 잎
      var hx = 32 + sw + (at ? 4 : 0), hy = 20;
      for (var i = 0; i < 6; i++) { var an = i / 6 * Math.PI * 2 + (at ? 0.3 : 0), px = hx + Math.cos(an) * 13, py = hy + Math.sin(an) * 12; P(g, B([hx, hy, px + Math.cos(an + 0.6) * 4, py + Math.sin(an + 0.6) * 4, px + Math.cos(an) * 3, py + Math.sin(an) * 3, px + Math.cos(an - 0.6) * 4, py + Math.sin(an - 0.6) * 4]), q[3], 0.8, 0.6); }
      P(g, B([hx - 8, hy, hx, hy - 8, hx + 8, hy, hx, hy + 8]), q[4], 1, 0.5);
      P(g, B(at ? [hx - 2, hy - 6, hx + 9, hy, hx - 2, hy + 6, hx + 3, hy] : [hx - 3, hy - 3, hx + 4, hy, hx - 3, hy + 3, hx, hy]), '#2a0a0a', 0, 0, 0);      // 입
      if (at) { dot(g, hx + 10, hy, 2, q[0]); dot(g, hx + 15, hy - 1, 1.4, q[0]); }
    } });
  });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, abs = Math.abs, sqrt = Math.sqrt, atan2 = Math.atan2;
// 셋째 몫의 파일들이 함께 쓰는 손: 무거운 그림을 작은 캔버스에 한 번 구워 두고 찍는다 (모양은 영웅마다 제 것을 그린다)
// 번짐(shadowBlur)을 획마다 걸면 굽는 데 오래 걸린다. 획이 많은 빛 그림은 번짐 없이 먼저 그리고, 다 그린 것을 한 번만 번지게 찍는다
var HALO = /^(bd_coil|sh_slab\d+|nz_print\d+|rg_char\d+|fk_mire\d+|zn_fern)1$/;
function halo(q, c, W, H, ox, oy, fn) { var t = document.createElement('canvas'), z, b = 0; t.width = c.width; t.height = c.height; z = t.getContext('2d'); z.scale(2, 2); z.translate(ox, oy); z.lineJoin = z.lineCap = 'round'; try { Object.defineProperty(z, 'shadowBlur', { configurable: true, get: function () { return 0; }, set: function (v) { if (v > b) b = v; } }); } catch (x) {} fn(z); if (b) { q.shadowColor = z.shadowColor; q.shadowBlur = b; } q.drawImage(t, -ox, -oy, W, H); if (b) q.shadowBlur = 0; }
if (!K.w3) K.w3 = { S: (K.G && K.G.store ? K.G.store() : {}), bake: function (key, W, H, ox, oy, fn) { var c = K.w3.S[key], q; if (c || typeof document === 'undefined') return c || null; c = document.createElement('canvas'); c.width = Math.ceil(W * 2); c.height = Math.ceil(H * 2); q = c.getContext('2d'); q.scale(2, 2); q.translate(ox, oy); q.lineJoin = q.lineCap = 'round'; if (HALO.test(key)) halo(q, c, W, H, ox, oy, fn); else fn(q); c.ox = ox; c.oy = oy; c.w = W; c.h = H; return (K.w3.S[key] = c); },
  put: function (g, c, x, y, sx, sy, a, add) { if (!c || !(a > 0)) return; g.save(); g.globalAlpha *= Math.min(1, a); if (add) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.translate(x, y); g.scale(sx == null ? 1 : sx, sy == null ? sx == null ? 1 : sx : sy); g.drawImage(c, -c.ox, -c.oy, c.w, c.h); g.restore(); } };
// 제 몸을 h 만큼 더해 밝힌 그림 한 장 (큰 그림을 두 번 그리던 것을 한 번으로: 불투명한 데의 빛깔은 두 번 그린 것과 같다)
K.w3.lit = function (im, h) {
  if (!im || typeof document === 'undefined') return im; var k = Math.round(h * 100), L = im.lit || (im.lit = {}), c = L[k], q; if (c) return c;
  c = document.createElement('canvas'); c.width = im.width; c.height = im.height; q = c.getContext('2d'); q.drawImage(im, 0, 0); q.globalCompositeOperation = 'lighter'; q.globalAlpha = k / 100; q.drawImage(im, 0, 0); q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.drawImage(im, 0, 0);
  c.ox = im.ox; c.oy = im.oy; c.w = im.w; c.h = im.h; return (L[k] = c);
};
var bake = K.w3.bake, put = K.w3.put; K.w3.P = K.w3.P || {};
// 등 뒤에 크게 서는 그림 하나 (셋째 몫이 함께 쓴다). key = K.w3.P 의 그림, way = rise 솟기 · fall 내려꽂히기 · bloom 피어나기, z 크기, dy 높이, gl 빛깔, tilt 기울기, spin 도는 빠르기, sink 사라질 때 가라앉는 만큼
X.kind('w3_prop', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im, t = f * p.dur, tm = V.calmN ? 0 : time, T = p.way === 'fall' ? 0.2 : 0.36, q = V.calmN ? 1 : u01(t / T), k = p.way === 'fall' ? 1 : V.calmN ? 1 : G.back(q), al = u01((p.dur - t) / 0.7), u = t - T, z = p.z || 1, sk = (p.sink || 0) * Math.pow(1 - al, 2), e, wob; if (!G || p.track && p.track.cancel || !(im = K.w3.P[p.key] && K.w3.P[p.key]())) return; y -= p.dy || 0;
  if (p.gl) G.glow(g, x, y - (p.gy || 50), p.gr || 110, p.gl, 0.55 * al * q); wob = p.way === 'fall' && u > 0 && u < 0.5 && !V.calmN ? 0.06 * sin(u * 46) * (1 - u * 2) : 0; if (p.way !== 'bloom') G.soft(g, x, y, im.w * 0.36 * z, '#0a0a0c', 0.5 * al * q, 0.3);
  g.save(); g.translate(x, y + sk - (p.way === 'fall' ? 200 * (1 - q * q) : 0)); g.rotate((p.tilt || 0) + wob + (p.spin || 0) * tm + (p.sway || 0) * sin(tm * 1.8)); put(g, p.hot ? K.w3.lit(im, p.hot * 0.85) : im, 0, 0, z * (p.flip ? -1 : 1) * (p.way === 'bloom' ? k : 1), z * k, al); g.restore();
  if (u > 0 && u < 0.6 && !V.calmN) { e = u / 0.6; G.ring(g, x, y - (p.way === 'bloom' ? (p.gy || 50) : 0), 14 + 80 * G.out(e), p.gl || '#ffffff', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: p.way === 'bloom' ? 1 : 0.5 }); if (p.way === 'fall') { G.debris(g, x, y, e, 7, '#6a5a44', { n: 8, r: 46, h: 40, s: 3 }); G.dust(g, x, y + 2, e, 4, 0.7 * (1 - e), 1); } } if (p.em && !V.lite) G.embers(g, x, y - 10, 120, 100, tm, 7, p.em, 12, al);
} });
function tx(t) { return t * 16 + 8; }
function ell(g, x, y, rx, ry, r, a0, a1) { g.ellipse(x, y, rx > 0.01 ? rx : 0.01, ry > 0.01 ? ry : 0.01, r, a0, a1); }      // 반지름이 0 아래로 내려가도 그리기가 멈추지 않게
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
// 매끈한 초승달 (가운데 cx,cy · 반지름 r · 방향 a · 두께 w · 휜 정도 sw)
function moon(g, x, y, r, a, sw, w, col, al) {
  var n = 16, i, an; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (i = 0; i <= n; i++) { an = a - sw / 2 + sw * i / n; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * r, y + sin(an) * r); }
  for (i = n; i >= 0; i--) { an = a - sw / 2 + sw * i / n; var rr = r - w * sin(PI * i / n); g.lineTo(x + cos(an) * rr, y + sin(an) * rr); }
  g.fill();
}
function blob(g, x, y, rx, ry, col, al, wob, t, n) {
  n = n || 18; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (var i = 0; i <= n; i++) { var an = i / n * PI * 2, k = 1 + (wob || 0) * sin(an * 5 + t * 3); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rx * k, y + sin(an) * ry * k); }
  g.fill();
}

// ── 미호크: 팽팽한 검은 선에 날이 한 번 지나가고, 한 박자 늦게 땅이 벌어진다 ──
var mhBlack = '#060810', mhSilver = '#c5eeff', mhGold = '#ffda80';
X.kind('mh_aim', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu[p.by]; if (!w || w.gone || w.u && w.u.dead) return;
  var k = V.calmN ? 1 : out(u01(f * 2)), d = p.dist * k, len = d + (p.big ? 200 * k : 0);
  var gap = V.calmN ? 4 : Math.round(8 - 7 * f * f), c = p.big ? mhGold : mhSilver, i, j;
  g.save(); g.translate(x, y - 4); g.rotate(p.a); g.globalAlpha = u01((1 - f) * 10);
  g.fillStyle = c; g.fillRect(1, -1, len, 2); g.fillStyle = mhBlack; g.fillRect(0, -0.65, len, 1.3);
  g.translate(d, 0);
  // 위아래 두 날이 닫히며 조준점 하나만 남는다.
  for (i = 0; i < 2; i++) {
    g.scale(1, -1);
    for (j = 0; j < (p.big ? 6 : 4); j++) {
      g.fillStyle = mhBlack; g.fillRect(-j * 2 - 3, gap + j - 1, 5, 2); g.fillRect(j * 2 - 2, gap + j - 1, 5, 2);
      g.fillStyle = j < 2 ? '#ffffff' : c; g.fillRect(-j * 2 - 2, gap + j, 3, 1); g.fillRect(j * 2 - 1, gap + j, 3, 1);
    }
  }
  g.fillStyle = '#ffffff'; g.fillRect(-1, -2, 2, 4); g.fillRect(-2, -1, 4, 2);
  if (!V.calmN && !V.lite) K.G.flare(g, 0, 0, 3 + 12 * f * f, c, f);
  g.restore();
} });
X.kind('mh_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var r = p.big ? 43 : 32, q = V.calmN ? 0.45 : out(f), a = u01((1 - f) * 2);
  var top = V.calmN ? -1 : -1 + 1.6 * u01((f - 0.48) * 2), tip = V.calmN ? 1 : 0.08 + 0.92 * out(u01(f * 4));
  // 날끝과 등 사이의 비율로 검은 쇠와 빛을 받는 면을 깎는다. 등은 끝이 닿고 나서 따라간다.
  function bevel(lo, hi, col, start, end) {
    var i, u, t, n = V.lite ? 12 : 24;
    g.fillStyle = col; g.beginPath();
    for (i = 0; i <= n * 2 + 1; i++) {
      u = start + (end - start) * (i <= n ? i : n * 2 + 1 - i) / n;
      t = (u - top) / (tip - top);
      g.lineTo(Math.round(r * (0.32 * u - 0.77 * u * u - (i <= n ? lo : hi) * 4 * t * (1 - t) * a)), Math.round(u * r));
    }
    g.fill();
  }
  g.save(); g.translate(x, y - 4); g.rotate(p.a); g.scale(1, cos(p.a) < 0 ? -1 : 1);
  g.translate(Math.round(r * (0.05 + q * (p.big ? 1.14 : 0.95))), 0); g.globalAlpha = a;
  if (!V.lite && !V.calmN) K.G.glow(g, 0, 0, r * 0.6, '#62e8ef', 0.64, 1.65);
  bevel(-0.04, 0.4, '#ffffff', top, tip);
  bevel(0.01, 0.39, p.big ? '#50f4db' : mhSilver, top, tip);
  bevel(0.06, 0.38, '#304762', top, tip);
  bevel(0.12, 0.38, mhBlack, top, tip);
  if (p.big) bevel(0.29, 0.32, mhGold, top + (tip - top) * 0.1, tip - (tip - top) * 0.1);
  if (!V.calmN && !V.lite) {
    var v = top + (tip - top) * u01(q * 1.5);
    K.G.flare(g, r * (0.32 * v - 0.77 * v * v), v * r, 11, mhSilver, a);
  }
  g.restore();
} });
X.kind('mh_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var q = V.calmN ? 1 : out(u01(f * 8)), a = u01((1 - f) * 2), len = (p.big ? 154 : 60) * q;
  var c = p.big ? mhGold : mhSilver, i, j, d, h, w, r = (p.big ? 10 : 3) * q * a;
  g.save(); g.translate(x, y + 4); g.rotate(p.a); g.globalAlpha = a;
  g.fillStyle = mhBlack; g.beginPath(); g.moveTo(-21, 0); g.lineTo(2, -r); g.lineTo(len, 0); g.lineTo(2, r); g.fill();
  // 각성 때에는 깎인 돌의 윗면과 안쪽 벽을 나눠, 적이 밀려난 뒤에도 틈의 깊이가 보이게 한다.
  if (p.big) for (i = 0; i < 2; i++) {
    g.scale(1, -1);
    for (j = -15; j < len; j += w) {
      d = hs(j, i + 3); w = (V.lite ? 11 : 6) + Math.round(d * 6);
      h = Math.round(r * (1 - (j < 0 ? -j / 20 : j / len)) * (0.7 + d * 0.5));
      if (h < 1) continue;
      g.fillStyle = mhBlack; g.beginPath(); g.moveTo(j - 3, h); g.lineTo(j, 0); g.lineTo(j + w, 0); g.lineTo(j + w - 1, h * 0.8); g.fill();
      g.fillStyle = '#334052'; g.beginPath(); g.moveTo(j - 2, h); g.lineTo(j + 2, h * 0.35); g.lineTo(j + w - 1, h * 0.8); g.fill();
      g.fillStyle = d > 0.5 ? '#92adad' : '#5f7782'; g.beginPath(); g.moveTo(j - 3, h); g.lineTo(j + 2, h + 3 * a); g.lineTo(j + w, h * 0.8); g.fill();
      g.fillStyle = c; g.fillRect(j, h, 3, 1);
    }
  }
  g.globalAlpha = a * (1 - f); g.fillStyle = c; g.fillRect(-17, -0.5, len + 17, 1);
  if (!V.calmN && !V.lite) {
    K.G.glow(g, 6, 0, 34, c, 0.76, p.big ? 0.32 : 0.15);
    K.G.streak(g, -19, 0, len, 0, 3, c, u01(1 - f * 4));
  }
  g.restore();
} });
// 둘째 마당에서 더한 것 (붓은 K.G): 겨누는 동안 발밑에 조여 오는 고리와 가라앉는 그늘, 한 칼이 지나간 길의 긴 빛줄과 앞으로 밀려가는 검기, 벌어진 틈 위의 흙먼지와 식어 가는 빛
X.kind('mh_still', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = G.io(f), c = p.big ? mhGold : mhSilver, a = fade(f, 0.1, 0.12), i;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, 30, '#04050a', 0.6, 0.6);
  G.ring(g, x, y + 5, 44 - 34 * q, c, 0.25 + 0.5 * q, { w: 1 + q }); for (i = 0; i < 2; i++) G.ring(g, x, y + 5, 50 - 42 * ((f * 2.5 + i / 2) % 1), c, 0.3 * (1 - ((f * 2.5 + i / 2) % 1)), { w: 0.8, core: false });
  if (!V.lite) G.embers(g, x, y + 8, 40, 30, (V.calmN ? 0 : time) * 1.2, 3, c, 6, 0.8 * q);
  g.restore();
} });
X.kind('mh_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c = p.big ? mhGold : '#50f4db', ca = cos(p.a), sa = sin(p.a), far = p.dist + (p.big ? 260 : 120), q = out(t / 0.09), al = 1 - u01((t - 0.12) / 0.4), x0 = x, y0 = y - 6, k, i, o, cx, cy;
  if (al > 0) {
    G.streak(g, x0, y0, x0 + ca * far * q, y0 + sa * far * q, 3.4 * al + 0.4, c, al);
    for (i = -1; i <= 1; i += 2) { o = i * 5; G.streak(g, x0 - sa * o + ca * 14, y0 + ca * o + sa * 14, x0 - sa * o + ca * (far * q - 18), y0 + ca * o + sa * (far * q - 18), 0.8, '#ffffff', al * 0.6); }
    if (!V.lite) G.sparks(g, x0 + ca * p.dist, y0 + sa * p.dist, u01(t / 0.5), 9, '#ffffff', { n: 10, r: 34, up: 0.3, len: 7 });
  }
  if (t < 0.1) G.glow(g, x0 + ca * p.dist, y0 + sa * p.dist, 34, '#ffffff', (1 - t / 0.1) * 0.8);
  k = out(u01(t / 0.7)); cx = x0 + ca * (p.dist - 30 + (p.big ? 150 : 80) * k); cy = y0 + sa * (p.dist - 30 + (p.big ? 150 : 80) * k);      // 앞으로 밀려가는 검기
  g.save(); g.globalAlpha *= 1 - u01((t - 0.3) / (p.dur - 0.3)); G.slash(g, cx, cy, p.a, (p.big ? 40 : 30) * (1 + 0.3 * k), 0.3, c, { arc: 1.9, w: 0.2, tail: 0.05, stay: 0.6 }); g.restore();
} });
X.kind('mh_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c = p.big ? mhGold : mhSilver, ca = cos(p.a), sa = sin(p.a), len = p.big ? 150 : 58, hot = 1 - u01(t / 1.2), a = u01((p.dur - t) / 0.9) * 0.55, i, k;
  if (hot > 0) { G.streak(g, x - ca * 18, y + 4 - sa * 18, x + ca * len, y + 4 + sa * len, 1.4 + 2 * hot, c, hot * 0.8); G.glow(g, x, y + 4, 24, c, hot * 0.5, 0.5); }
  for (i = 0; i < (p.big ? 3 : 2); i++) { k = 0.1 + i / (p.big ? 2 : 1) * 0.7; G.dust(g, x + ca * len * k - sa * (i % 2 ? 7 : -7), y + 8 + sa * len * k + ca * (i % 2 ? 5 : -5), u01(t / p.dur), 3 + i, a * 0.28, false, ['#3a4250', '#6a7686', '#a8b4c0']); }
  if (!V.lite && t < 0.8) G.debris(g, x, y + 4, t / 0.8, 5, '#3a4250', { n: p.big ? 9 : 5, r: p.big ? 46 : 26, h: 18, s: 2.6 });
  if (!V.lite) G.embers(g, x + ca * len * 0.4, y + 8 + sa * len * 0.4, len * Math.abs(ca) + 30, 36, (V.calmN ? 0 : time) * 1.2, 7, c, 8, hot);
} });
// 넷째 손질 (본보기와 한 장에 놓고 다시 매긴 뒤 · 붓은 K.G): 검은 날의 큰 한 획이 위에서 아래로 떨어지고, 화면을 가로지르는 베인 골이 끝까지 남는다.
//   골에서는 가까운 데부터 차례로 빛이 솟고, 마지막에 빛 한 점이 골을 되짚어 칼끝으로 돌아와 꺼진다.
function a3mhBake(len, hw, big) {
  var cv = document.createElement('canvas'); cv.width = len + 40; cv.height = hw * 2 + 16;
  var g = cv.getContext('2d'), n = Math.round(len / 8), y0 = hw + 8, up = [], dn = [], i, x, k;
  for (i = 0; i <= n; i++) { x = 20 + len * i / n; k = sin(PI * Math.pow(i / n, 0.55)); up.push([x, y0 - 0.6 - hw * k * (0.5 + 0.5 * hs(i, 3))]); dn.push([x, y0 + 0.6 + hw * k * (0.5 + 0.5 * hs(i, 7))]); }
  function path(a, b, da, db) { g.beginPath(); a.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1] + da); }); b.slice().reverse().forEach(function (p) { g.lineTo(p[0], p[1] + db); }); g.fill(); }
  g.fillStyle = 'rgba(4,5,10,0.4)'; path(up, dn, -4, 4);
  g.fillStyle = mhBlack; path(up, dn, 0, 0);
  // 위쪽 벽이 비스듬히 보인다
  g.fillStyle = big ? '#4c4330' : '#2b3a50'; g.beginPath(); up.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); up.slice().reverse().forEach(function (p) { g.lineTo(p[0] + 1, p[1] + (y0 - p[1]) * 0.5); }); g.fill();
  g.strokeStyle = big ? '#c9aa5c' : '#9cc4d8'; g.lineWidth = 1; g.beginPath(); up.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.25)'; g.beginPath(); dn.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); g.stroke();
  return cv;
}
X.kind('a3mh_arc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, R = p.big ? 118 : 84, q = V.calmN ? 1 : out(u01(t / 0.11)), al = 1 - u01((t - 0.18) / (p.dur - 0.18));
  var s = cos(p.a) < 0 ? 1 : -1, sw = 2.6 * q, mid = p.a + s * 1.3 * (1 - q), w = R * 0.24 * al, aa = u01(al * 3), cx = x - cos(p.a) * R * 0.42, cy = y - 6 - sin(p.a) * R * 0.42, tip = p.a - s * 1.3 * (2 * q - 1);
  g.save();
  if (!V.lite) G.glow(g, cx + cos(p.a) * R * 0.8, cy + sin(p.a) * R * 0.8, R * 0.7, p.big ? mhGold : '#62e8ef', 0.35 * al, 1.2);
  moon(g, cx, cy, R + 3, mid, sw, w + 4, '#ffffff', aa * 0.85);
  moon(g, cx, cy, R + 1.5, mid, sw * 0.985, w + 1.5, p.big ? mhGold : '#50f4db', aa);
  moon(g, cx, cy, R, mid, sw * 0.97, w, mhBlack, aa);
  moon(g, cx, cy, R - w * 0.5, mid, sw * 0.72, w * 0.16, '#33496a', aa * 0.9);
  g.restore();
  if (t < 0.3) G.flare(g, cx + cos(tip) * R, cy + sin(tip) * R, 16 * (1 - t / 0.3) + 4, '#ffffff', 1 - t / 0.3);
} });
X.kind('a3mh_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, c = p.big ? mhGold : mhSilver, len = p.len, hw = p.big ? 10 : 7, ca = cos(p.a), sa = sin(p.a);
  var q = V.calmN ? 1 : out(u01(t / 0.18)), al = u01((p.dur - t) / 0.7), hot = 1 - u01(t / 2.3), x0 = x - ca * p.back, y0 = y + 4 - sa * p.back, n = p.big ? 6 : 4, i, k, e, bw, r;
  if (!p.bk) p.bk = a3mhBake(Math.round(len), hw, p.big);
  for (i = 0; i < 4; i++) { k = (i + 0.5) / 4 * q; G.soft(g, x0 + ca * len * k, y0 + sa * len * k, len * 0.17, '#04050a', 0.55 * al, 0.5); }
  bw = Math.max(1, Math.round((len + 40) * q));
  g.save(); g.translate(x0, y0); g.rotate(p.a); g.globalAlpha *= al; g.drawImage(p.bk, 0, 0, bw, hw * 2 + 16, -20, -hw - 8, bw, hw * 2 + 16); g.restore();
  if (hot > 0) G.streak(g, x0, y0, x0 + ca * len * q, y0 + sa * len * q, 0.8 + 2.6 * hot, c, hot * 0.8 * al);
  // 가까운 데부터 차례로 솟는 빛 (한 박자 늦게 벌어지는 땅)
  if (t < 1.1 && !V.calmN) for (i = 0; i < n; i++) {
    e = (t - 0.1 - i * 0.07) / 0.7; if (e <= 0 || e >= 1) continue; k = (i + 0.6) / (n + 0.2); r = sin(PI * Math.pow(e, 0.45));
    G.pillar(g, x0 + ca * len * k, y0 + sa * len * k, (p.big ? 18 : 12) * (1 - e * 0.5), (p.big ? 130 : 70) * r * (0.75 + 0.5 * hs(i, 5)), p.big ? '#ffe9a8' : '#e6f8ff', u01((1 - e) * 2));
    G.glow(g, x0 + ca * len * k, y0 + sa * len * k, p.big ? 26 : 18, c, 0.6 * (1 - e), 0.6);
  }
  // 골 위로 오르는 흙먼지와 식어 가는 불티
  for (i = 0; i < n; i++) { e = u01((t - 0.25 - i * 0.08) / (p.dur - 0.4)); if (e <= 0) continue; k = (i + 0.5) / n; G.dust(g, x0 + ca * len * k - sa * (i % 2 ? 6 : -6), y0 + 2 + sa * len * k + ca * (i % 2 ? 4 : -4) - 10 * e, e, 11 + i, 0.18 * al * (1 - e * 0.6), false, ['#2c3440', '#5a6676', '#9aa8b6']); }
  if (!V.lite) G.embers(g, x0 + ca * len * 0.5, y0 + sa * len * 0.5 - 6, len * abs(ca) + 24, len * abs(sa) + 30, (V.calmN ? 0 : time) * 1.1, 13, c, p.big ? 14 : 9, al * (0.35 + 0.65 * hot));
  // 끝내기: 빛 한 점이 골을 되짚어 돌아와 칼끝에서 꺼진다
  e = (t - p.back2) / 0.42;
  if (e > 0 && e < 1.5) {
    k = 1 - out(u01(e));
    if (e < 1) { G.glow(g, x0 + ca * len * k, y0 + sa * len * k, 16, '#ffffff', 0.9); G.streak(g, x0 + ca * len * k, y0 + sa * len * k, x0 + ca * len * Math.min(1, k + 0.22), y0 + sa * len * Math.min(1, k + 0.22), 3, c, 0.8); }
    else { G.flare(g, x, y - 4, 22 * (1.5 - e) * 2, '#ffffff', (1.5 - e) * 2); G.ring(g, x, y + 5, 10 + 60 * (e - 1) * 2, c, (1.5 - e) * 1.4, { w: 1.2 }); }
  }
} });
function mhBlade() {      // 하늘에서 거꾸로 꽂히는 커다란 검은 칼 (한 번 구워 둔다 · 칼끝이 원점): 십자 금빛 자루, 붉은 보석, 휘어진 검은 날의 은빛 물결
  return bake('mh_blade', 76, 138, 38, 134, function (q) { var i, gr; function bl(m) { q.beginPath(); q.moveTo(-7 - m, -92); q.bezierCurveTo(-11 - m, -58, -10 - m, -24, 1, m * 2); q.bezierCurveTo(9 + m, -22, 9 + m, -58, 7 + m, -92); q.closePath(); } q.shadowColor = '#9ad8e8'; q.shadowBlur = 9; q.fillStyle = '#c8e8f4'; bl(1.3); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-9, 0, 9, 0); gr.addColorStop(0, '#05050a'); gr.addColorStop(0.45, '#2c2c3a'); gr.addColorStop(0.6, '#0a0a12'); gr.addColorStop(1, '#3e4254'); q.fillStyle = gr; bl(0); q.fill(); q.save(); bl(0); q.clip(); q.strokeStyle = '#8ea4b8'; q.lineWidth = 1.5; q.beginPath(); for (i = 0; i <= 24; i++) q.lineTo(5.4 - 2 * sin(i * 1.3) - i * 0.06, -92 + i * 3.9); q.stroke(); q.restore();
    gr = q.createLinearGradient(0, -102, 0, -90); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.5, '#d8a030'); gr.addColorStop(1, '#7a4a0c'); q.strokeStyle = '#1a0e04'; q.lineWidth = 1.4; q.fillStyle = gr; q.beginPath(); q.moveTo(-32, -100); q.quadraticCurveTo(-36, -94, -31, -89); q.quadraticCurveTo(-16, -94, 0, -87); q.quadraticCurveTo(16, -94, 31, -89); q.quadraticCurveTo(36, -94, 32, -100); q.quadraticCurveTo(16, -103, 0, -101); q.quadraticCurveTo(-16, -103, -32, -100); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#2a1a20'; q.fillRect(-3.6, -124, 7.2, 24); q.strokeRect(-3.6, -124, 7.2, 24); q.strokeStyle = '#e8c060'; q.lineWidth = 1.3; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-3.4, -104 - i * 4.4); q.lineTo(3.4, -107 - i * 4.4); q.stroke(); } q.fillStyle = gr; q.strokeStyle = '#1a0e04'; q.beginPath(); q.arc(0, -127, 5.2, 0, PI * 2); q.fill(); q.stroke(); [[0, -94.5, 4.2], [-29, -94.5, 2.6], [29, -94.5, 2.6]].forEach(function (r) { q.fillStyle = '#c01830'; q.beginPath(); q.arc(r[0], r[1], r[2], 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#ffb0b8'; q.beginPath(); q.arc(r[0] - r[2] * 0.3, r[1] - r[2] * 0.35, r[2] * 0.34, 0, PI * 2); q.fill(); }); });
}
X.kind('a3mh_blade', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, q = V.calmN ? 1 : Math.pow(u01(t / 0.16), 2), al = u01((p.dur - t) / 0.7), u = t - 0.16, z = p.big ? 0.98 : 0.84, i, a, e; y -= 9; var wob = u > 0 && u < 0.5 && !V.calmN ? 0.07 * sin(u * 46) * (1 - u * 2) : 0;
  if (u > 0) { G.soft(g, x, y, 42, '#05050c', 0.8 * al, 0.45); g.save(); g.globalAlpha *= al; g.strokeStyle = '#05050a'; g.lineWidth = 2.6; for (i = 0; i < 7; i++) { a = i / 7 * PI * 2 + 0.3; e = (22 + 24 * hs(i, 2)) * G.out(u01(u / 0.2)); g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(a + 0.2) * e * 0.5, y + sin(a + 0.2) * e * 0.3); g.lineTo(x + cos(a) * e, y + sin(a) * e * 0.5); g.stroke(); } g.restore(); }
  G.glow(g, x, y - 66 * z, 74, p.big ? '#e8d08a' : '#8ad0e0', 0.5 * al * q); g.save(); g.translate(x, y + 5 - (1 - q) * 170); g.rotate(0.1 + wob); put(g, mhBlade(), 0, 0, z, z, al); e = (u - 0.35) / 0.5; if (e > 0 && e < 1) G.flare(g, 5 * z, (-10 - 82 * e) * z, 20 * sin(PI * e), '#ffffff', 1, 0.3); g.restore();
  if (u > 0 && !V.calmN) { e = u / 0.5; if (e < 1) { G.ring(g, x, y, 16 + 62 * G.out(e), '#dff4ff', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.5 }); G.debris(g, x, y, 60, e, 10, '#3a3028', 3); G.dust(g, x, y + 2, e, 4, 0.8 * (1 - e), 1); } for (i = 0; i < 5; i++) { e = (tm * 0.35 + i / 5) % 1; G.soft(g, x + 12 * sin(tm + i * 2), y - 12 - 74 * e, 9 + 12 * e, '#0a0a14', 0.5 * sin(PI * e) * al, 0.8); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('mihawk', big)], B = S.beats;
  K.reg('mihawk', big, { motion: big ? '세상 끝까지 겨누고 한 칼로 가르기' : '가만히 겨누고 단 한 번 내리긋기',
    cast: function (c) { con(c); c.dim(B[1] + 2.4).sfx('dark');
      c.aim = c.fx('mh_aim', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, a: c.ang, dist: c.dist * 16, by: c.u.id, big: big, dur: B[0] });
      c.fx('mh_still', { x: c.ux, y: c.uy, big: big, dur: B[0] }); K.G.buzz(c, big ? [10, 90, 10, 90, 10, 90, 10] : [10, 90, 10, 90, 10]);
      if (!c.calm) c.pose('sink', B[0] - 0.05, 1); },
    cancel: function (c) { if (c.aim) c.aim.t = c.aim.dur; },
    beat: function (c, i) {
      if (c.u.dead) return;
      if (!i) {
        c.stop(big ? 0.12 : 0.08).sfx('slash');
        c.hits(function (x, y) { c.fx('mh_cut', { x: x, y: y, big: big, a: c.ang, dur: 0.55 }); c.light(x, y, 30, '#e8ecf6', 0.5, 0.25); }, 2);
        c.fx('a3mh_arc', { x: c.ux, y: c.uy, a: c.ang, big: big, dur: big ? 0.55 : 0.48 });
        c.fx('mh_wave', { x: c.ux, y: c.uy, a: c.ang, dist: c.dist * 16, big: big, dur: big ? 1.0 : 0.8 }); c.flash('#ffffff', big ? 0.09 : 0.06); K.G.buzz(c, [60, 30, 110]);
        c.shake(big ? 0.3 : 0.2); return;
      }
      c.fx('mh_scar', { x: c.cx, y: c.cy, a: c.ang, big: big, dur: big ? 1.4 : 0.9 });
      c.fx('a3mh_blade', { x: c.cx, y: c.cy, big: big, d: 0.3, dur: big ? 3.3 : 2.8 }); c.at(0.46, function (c2) { c2.sfx('slam').shake(0.24); K.G.buzz(c2, 60); });
      c.fx('a3mh_rift', { x: c.ux, y: c.uy, a: c.ang, big: big, len: big ? 330 : 190, back: big ? 90 : -12, back2: big ? 1.75 : 1.45, dur: big ? 3.2 : 2.8 });
      c.at(big ? 1.75 : 1.45, function (c2) { c2.sfx('slash'); }); c.at(big ? 2.17 : 1.87, function (c2) { c2.flash('#ffffff', 0.05).shake(0.12); K.G.buzz(c2, 30); });
      if (!c.calm) c.hits(function (x, y) { c.burst(x, y - 0.4, [mhBlack, mhSilver, '#8890a0'], c.lite ? 3 : 7, { spd: 70, up: 20, life: 0.45 }); }, 8);
      c.fx('mh_after', { x: c.cx, y: c.cy, a: c.ang, big: big, dur: big ? 2.2 : 1.8 }); K.G.buzz(c, big ? [80, 40, 150] : 50); if (big) c.at(0.2, function (c2) { c2.boom('quakeHit').shake(0.2); });
      c.boom('slam').shake(big ? 0.34 : 0.22); if (big) c.wash(mhBlack, 0.12, 0.6, true);
    } });
});

// ── 버기 (셋째 손질에서 다시 그림 · 붓은 K.G): 퐁! 색 연기와 함께 몸이 흩어진다. 칼을 쥔 흰 장갑 둘이 줄을 가르고, 장화 둘이 뒤따라 걷어찬 뒤 모두 제자리로 돌아와 딱 붙는다.
//   빛나는 빨간 코는 둥둥 떠 눈길을 끈다. 끝에는 색 테이프와 색종이가 터져 천천히 내려앉고, 각성의 폭탄은 심지가 타들다 큰 불꽃놀이로 터진다.
//   조각은 모두 어두운 테 · 제 빛깔 · 밝은 면으로 칠했다 (얼굴과 몸통은 그리지 않는다). 박자와 숫자는 그대로 ──
var BG = { r: '#e8423a', n: '#2a3c8a', s: '#f3d2b0', y: '#ffe36a', k: '#1a1230', C: ['#ff4a8a', '#4ad0ff', '#ffe36a', '#7aff6a'] };
function bgShape(g, fill, path, sc) { g.fillStyle = fill; g.save(); if (sc) g.scale(sc, sc); g.beginPath(); path(); g.fill(); g.restore(); }
function bgPart(G, g, kind, t) {      // 조각 하나 (오른쪽을 본다). 0 · 1: 칼을 쥔 흰 장갑, 2 · 3: 장화
  var i;
  if (kind < 2) {
    G.blade(g, 3, -0.6, -0.12, 13, 1.5, '#dfe8f0', { hilt: '#5a3a20', guard: '#ffd24a' });
    bgShape(g, BG.k, function () { g.ellipse(0, 0, 6, 5.2, 0, 0, PI * 2); g.rect(-9.4, -4.2, 5, 8.4); }); bgShape(g, '#d8dce6', function () { g.ellipse(0, 0, 4.8, 4.1, 0, 0, PI * 2); });
    bgShape(g, '#ffffff', function () { g.ellipse(-0.4, -0.9, 4.2, 3, 0, 0, PI * 2); }); bgShape(g, '#b8bece', function () { g.ellipse(1.6, 2.4, 2.4, 1.3, 0.3, 0, PI * 2); });      // 장갑: 그늘 · 흰 몸 · 엄지
    g.strokeStyle = '#b8bece'; g.lineWidth = 0.6; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(1.4 + i * 1.2, -3.2); g.lineTo(1.8 + i * 1.2, -0.6); g.stroke(); }
    bgShape(g, kind ? '#d8342a' : '#2a6ad8', function () { g.rect(-8.4, -3.4, 3.4, 6.8); }); bgShape(g, kind ? '#ff8a78' : '#7ab0ff', function () { g.rect(-8.4, -3.4, 3.4, 1.8); }); bgShape(g, BG.y, function () { g.rect(-5.4, -3.4, 0.9, 6.8); });      // 소매 끝
  } else {
    bgShape(g, BG.k, function () { g.moveTo(-6.6, -7); g.lineTo(0.6, -7); g.lineTo(1, 0.6); g.lineTo(7.6, 1.4); g.quadraticCurveTo(9.4, 5.8, 6, 6.4); g.lineTo(-6.6, 6.4); g.closePath(); });
    bgShape(g, '#6a3e22', function () { g.moveTo(-5.6, -6); g.lineTo(-0.4, -6); g.lineTo(0, 1.4); g.lineTo(6.8, 2.2); g.quadraticCurveTo(8, 5, 5.6, 5.4); g.lineTo(-5.6, 5.4); g.closePath(); });
    bgShape(g, '#a06a3c', function () { g.moveTo(-5.6, -6); g.lineTo(-2.6, -6); g.lineTo(-2.2, 2); g.lineTo(3, 2.6); g.lineTo(3, 3.6); g.lineTo(-5.6, 3.6); g.closePath(); });      // 밝은 면
    bgShape(g, '#2a1a10', function () { g.rect(-5.6, 4.2, 12.4, 1.4); }); bgShape(g, kind === 2 ? '#d8342a' : '#2a6ad8', function () { g.rect(-6.2, -7.4, 6.6, 2.4); }); bgShape(g, '#ffffff', function () { g.rect(-6.2, -7.4, 6.6, 0.8); });
    bgShape(g, BG.y, function () { g.arc(4.4, 3.2, 0.9, 0, PI * 2); });
  }
}
function bgDraw(G, g, V, kind, cx, cy, gx, gy, rot, sc, a, tail) {      // 그림자, 색 꼬리, 번짐, 조각
  g.save(); g.globalAlpha *= a; G.shadow(g, gx, gy, 6 * sc, 0.25);
  if (tail) { G.streak(g, tail[0], tail[1], cx, cy, 3.4 * sc, BG.C[kind], 0.6); G.streak(g, tail[0], tail[1] + 3, cx, cy + 2, 1.4, BG.C[(kind + 2) % 4], 0.6); }
  G.glow(g, cx, cy, 12 * sc, BG.C[kind], 0.3); g.translate(cx, cy); g.rotate(rot); g.scale(sc * (kind < 2 ? 1 : 0.86), sc * (kind < 2 ? 1 : 0.86)); g.lineJoin = 'round'; bgPart(G, g, kind, 0); g.restore();
}
// 여는 장면: 퐁 터지는 색 연기와 별, 쓰는 이 둘레에 떠서 도는 네 조각
X.kind('a3bg_open', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, k = G.back(u01(t / 0.16)), a = u01((p.dur - t) / 0.06), i, an, e = u01(t / 0.3);
  if (e < 1) { for (i = 0; i < 4; i++) G.dust(g, x + cos(i * 1.57 + 0.6) * 10 * e, y - 6 + sin(i * 1.57 + 0.6) * 6 * e - 8 * e, e, i + 2, 0.45 * (1 - e), 0, [['#a82a5a', '#ff7aa8', '#ffd0e0'], ['#2a6a98', '#7ad0ff', '#d8f4ff'], ['#a8882a', '#ffe36a', '#fff8c8'], ['#3a8a32', '#8aff7a', '#d8ffd0']][i]);
    G.ring(g, x, y + 4, 6 + 30 * out(e), BG.y, (1 - e) * (1 - e), { w: 2.4 }); if (!V.lite) G.sparks(g, x, y - 8, e, 3, '#ffffff', { n: 8, r: 26, up: 0.4, len: 4 }); }
  for (i = 0; i < 4; i++) { an = i * PI / 2 + t * 7; bgDraw(G, g, V, i, x + cos(an) * 17 * k, y - 16 + sin(an) * 8 * k - 3 * sin(t * 12 + i), x + cos(an) * 17 * k, y + 4, an + PI / 2, 0.6 + 0.25 * k, a, null); }
} });
// 날아가는 조각 하나: 줄 끝까지 호를 그리며 날아가 머물고 (돌며 까딱인다), p.home 이 있으면 그리로 돌아와 붙는다
X.kind('bg_part', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, x1 = tx(p.x1), y1 = tx(p.y1), q = Math.pow(u01(t / p.go), 1.5), q0 = Math.max(0, q - 0.3), fly = q < 1, hop = sin(PI * q) * p.h, cx = x + (x1 - x) * q, cy = y + (y1 - y) * q - hop - 8, ang = Math.atan2(y1 - y, x1 - x), rot = fly ? (p.kind < 2 ? ang + sin(t * 40) * 0.25 : ang + q * PI * 2 * p.s) : ang + sin(t * 9 + p.kind) * 0.35, a = u01(t / 0.05) * u01((p.dur - t) / 0.08), bob = fly ? 0 : sin(t * 8 + p.kind * 2) * 2;
  bgDraw(G, g, V, p.kind, cx, cy + bob, x + (x1 - x) * q, y + (y1 - y) * q + 4, rot, 1, a, fly ? [x + (x1 - x) * q0, y + (y1 - y) * q0 - sin(PI * q0) * p.h - 8] : null);
} });
X.kind('bg_nose', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떠 있는 빨간 코: 윤이 나는 붉은 구슬, 도는 빛살과 퍼지는 고리
  var G = K.G; if (!G) return; var a = fade(f, 0.06, 0.15), tm = V.calmN ? 0 : time, b = sin(tm * 4) * 2, s = 1 + 0.12 * sin(tm * 8), k = (tm * 0.8) % 1, ny = y - 22 + b, gr;
  g.save(); g.globalAlpha *= a; G.shadow(g, x, y + 2, 6, 0.25); G.glow(g, x, ny, 15 * s, '#ff8a7a', 0.45); if (!V.lite) G.lines(g, x, ny, 8, 15 + 3 * sin(tm * 6), 8, Math.floor(tm * 2), '#ffd0c8', 0.35); G.ring(g, x, ny, 6 + 16 * k, BG.r, (1 - k) * 0.6, { w: 1, sq: 1, core: false });
  g.fillStyle = '#4a0a0e'; g.beginPath(); g.arc(x, ny, 6.2 * s, 0, PI * 2); g.fill(); gr = g.createRadialGradient(x - 2 * s, ny - 2.2 * s, 0.5, x, ny, 5.4 * s); gr.addColorStop(0, '#ffd0c8'); gr.addColorStop(0.3, '#ff6a58'); gr.addColorStop(0.75, BG.r); gr.addColorStop(1, '#8a1a1c'); g.fillStyle = gr; g.beginPath(); g.arc(x, ny, 5.4 * s, 0, PI * 2); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x - 2 * s, ny - 2.4 * s, 1.5 * s, 1 * s, -0.6, 0, PI * 2); g.fill(); g.restore();
} });
X.kind('buggy_bombst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 붙은 폭탄: 윤이 나는 붉은 공, 타드는 심지와 불티. 터질 때가 가까우면 빠르게 뛴다
  var G = K.G; if (!G) return; var tm = V.calmN ? 0 : time, bx = x + 6, by = y - 11, pulse = 1 + 0.12 * sin(tm * (10 + 20 * f)), fz = 1 - f, gr;
  if (f > 0.95) return;
  G.glow(g, bx, by, 10 * pulse, BG.r, 0.3 + 0.45 * f); G.ring(g, bx, by, 7 + 6 * ((tm * (1.5 + 3 * f)) % 1), BG.y, 0.5 * (1 - (tm * (1.5 + 3 * f)) % 1), { w: 0.9, sq: 1, core: false });
  g.fillStyle = BG.k; g.beginPath(); g.arc(bx, by, 5.8 * pulse, 0, PI * 2); g.fill(); gr = g.createRadialGradient(bx - 1.6, by - 1.8, 0.4, bx, by, 4.8 * pulse); gr.addColorStop(0, '#ffc0b4'); gr.addColorStop(0.35, '#ff5a48'); gr.addColorStop(1, '#8a1a1c'); g.fillStyle = gr; g.beginPath(); g.arc(bx, by, 4.8 * pulse, 0, PI * 2); g.fill();
  g.fillStyle = '#2a1a30'; g.fillRect(bx + 0.6, by - 6.6 * pulse, 2.6, 2.2); g.strokeStyle = '#8a6a40'; g.lineWidth = 1; g.beginPath(); g.moveTo(bx + 2, by - 6); g.quadraticCurveTo(bx + 5, by - 10, bx + 3 + 4 * fz, by - 10 - 3 * fz); g.stroke();      // 타드는 심지
  G.flare(g, bx + 3 + 4 * fz, by - 10 - 3 * fz, 4 + 2 * sin(tm * 30), BG.y, 1, tm * 5); if (!V.lite) G.sparks(g, bx + 3 + 4 * fz, by - 10 - 3 * fz, (tm * 4) % 1, Math.floor(tm * 4), BG.y, { n: 4, r: 8, up: 0.8, len: 3, w: 0.8 });
} });
X.kind('bg_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리: 색 초승달과 별빛 (둘째 박자는 걷어차는 고리) / 폭탄의 큰 불꽃놀이 (한 조각이 모두)
  var G = K.G, P = p.pts, i, j, px, py, e = f, an, r, k, col; if (!G) return;
  for (i = 0; i < P.length; i++) { px = tx(P[i][0]); py = tx(P[i][1]) - 8; col = BG.C[(i + p.i) % 4];
    if (!p.boom) { G.slash(g, px, py, p.i ? -0.4 + i : 2.2 + i * 0.8, p.i ? 15 : 13, f, col, { arc: 2.5, w: 0.3, dir: (i + p.i) % 2 ? 1 : -1 }); if (p.i) G.ring(g, px, py + 10, 4 + 16 * out(f), col, (1 - f) * (1 - f), { w: 2 });
      if (f < 0.5) G.flare(g, px + 5, py - 6, 8 * (1 - f * 2) + 1, '#ffffff', 1 - f * 2, i); if (!V.lite) G.sparks(g, px, py, f, i + p.i * 5 + 2, col, { n: 5, r: 18, up: 0.5, len: 5 }); continue; }
    if (f < 0.12) G.glow(g, px, py, 40, '#ffffff', (1 - f / 0.12) * 0.6);
    for (j = 0; j < 3; j++) { k = u01(f * 1.5 - j * 0.14); if (k <= 0 || k >= 1) continue; r = (30 + j * 16) * out(k);      // 세 겹으로 피는 불꽃: 줄기 끝이 무거워 떨어진다
      for (an = 0; an < (V.lite ? 8 : 14 + j * 2); an++) { var th = an / (14 + j * 2) * PI * 2 + j * 0.3, dx = cos(th), dy = sin(th) * 0.8, drop = 16 * k * k; G.streak(g, px + dx * r * 0.45, py + dy * r * 0.45 + drop * 0.4, px + dx * r, py + dy * r + drop, 1.5 - j * 0.3, BG.C[(an + j) % 4], (1 - k) * 0.95); if (k > 0.5 && an % 2) G.glow(g, px + dx * r, py + dy * r + drop, 2.4, '#ffffff', (1 - k) * 2); } }
    G.ring(g, px, py + 10, 8 + 50 * out(e), BG.y, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 });
    if (!V.lite && f > 0.3) for (j = 0; j < 6; j++) { k = u01((f - 0.3 - j * 0.07) / 0.25); if (k > 0 && k < 1) G.flare(g, px + (hs(j, 5) - 0.5) * 70, py + (hs(j, 7) - 0.5) * 46, 7 * sin(PI * k), BG.C[j % 4], sin(PI * k), j); }      // 뒤따라 타닥 터지는 작은 불꽃
    G.dust(g, px, py + 12, e, 5, 0.3 * (1 - e), false, ['#5a4a6a', '#9a8aa8', '#d8cce0']); }
} });
// 끝: 돌아와 딱 붙는 조각들, 길 위로 터지는 색 테이프와 천천히 내려앉는 색종이
X.kind('bg_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, mx = x + p.dx * 48, my = y + p.dy * 48, i, j, e, k, hx = tx(p.hx), hy = tx(p.hy), back = Math.pow(u01(t / 0.32), 1.6), T, q;
  for (i = 0; i < 4; i++) { e = u01(t / 0.5 - i * 0.14); if (e > 0 && e < 1) G.ring(g, x + p.dx * (14 + i * 24), y + 4 + p.dy * (14 + i * 24), 4 + 22 * out(e), BG.C[i], (1 - e) * 0.9, { w: 2 }); }
  if (back < 1) for (i = 0; i < 4; i++) { k = [x + p.dx * (96 - i * 8), y + p.dy * (96 - i * 8)]; bgDraw(G, g, V, i, k[0] + (hx - k[0]) * back, k[1] + (hy - k[1]) * back - 10 - sin(PI * back) * 14, k[0] + (hx - k[0]) * back, k[1] + (hy - k[1]) * back + 4, PI + back * PI * 2, 1 - 0.25 * back, 1, null); }
  else if (t < 0.6) { e = (t - 0.32) / 0.28; G.ring(g, hx, hy + 4, 4 + 24 * out(e), '#ffffff', (1 - e) * (1 - e), { w: 2.4 }); G.flare(g, hx, hy - 10, 14 * (1 - e) + 2, BG.y, 1 - e, 0.4); if (!V.lite) G.sparks(g, hx, hy - 8, e, 7, BG.y, { n: 8, r: 22, up: 0.5, len: 4 }); }      // 딱 붙는 순간
  if (!V.lite) for (i = 0; i < 6; i++) {      // 색 테이프: 솟았다가 구불구불 내려앉는다
    k = u01((t - i * 0.04) / (p.dur - 0.3)); if (k <= 0 || k >= 1) continue; q = [x + p.dx * (16 + i * 15) + (hs(i, 3) - 0.5) * 14, y + p.dy * (16 + i * 15)]; T = [];
    for (j = 0; j <= 16; j++) { e = j / 16; T.push([q[0] + sin(e * 5.5 + i * 2 + k * 4) * (2 + 4 * e) + (hs(i, 5) - 0.5) * 26 * out(k) * e, q[1] + 6 - (30 * out(k * 2.4) - 26 * k * k) * e - 4 * e]); }
    g.save(); g.globalAlpha *= sin(PI * Math.min(1, k * 1.1)) * 0.95; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = BG.k; g.lineWidth = 2.2; g.beginPath(); for (j = 0; j <= 16; j++) g[j ? 'lineTo' : 'moveTo'](T[j][0], T[j][1]); g.stroke(); g.strokeStyle = BG.C[i % 4]; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = '#ffffff'; g.globalAlpha *= 0.5; g.lineWidth = 0.4; g.stroke(); g.restore();
  }
  if (!V.lite) G.drift(g, mx, my + 4, 110 * Math.abs(p.dx) + 50, 86, tm, 3, BG.C, 12, u01(t * 5) * u01((p.dur - t) / 0.8), { s: 3, fall: 0.4, sway: 7 });
} });
// 다음 바퀴에서 더함 (기본기의 끝내기): 지나간 길을 따라 폭죽이 차례로 터지고, 긴 색 테이프가 휘어 날아올랐다 땅에 내려앉아 색종이와 함께 끝까지 남는다
X.kind('a3bg_fest', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, fo = u01((p.dur - t) / 0.8), tm = V.calmN ? 0 : time, C = ['#e8423a', '#ffd84a', '#4ac8e8', '#7ae06a', '#ff8ad0'], k, e, px, py, i, j, q, an, L, h, fall, col, sx, sy, n = 6;
  g.save(); var A = g.globalAlpha; g.lineCap = 'round'; g.lineJoin = 'round';
  for (k = 0; k < n; k++) { e = t - k * 0.08; if (e <= 0) continue; px = x + p.dx * (k + 0.6) * 16 + p.dy * (k % 2 ? 7 : -7); py = y + p.dy * (k + 0.6) * 16 + p.dx * (k % 2 ? -4 : 4) + 4; fall = u01((e - 0.25) / 0.7); fall = fall * fall;
    // 땅에 내려앉은 색종이
    for (i = 0; i < (V.lite ? 5 : 10); i++) { q = u01((e - 0.1 - hs(i, k + 2) * 0.5) / 0.6); if (q <= 0) continue; an = hs(i, k + 5) * PI * 2; L = 6 + 20 * hs(i, k + 7); sx = px + cos(an) * L; sy = py + sin(an) * L * 0.5 - (1 - q) * (1 - q) * (26 + 18 * hs(i, k + 9));
      g.globalAlpha = A * fo * (q < 1 ? 1 : 0.85); g.fillStyle = C[(i + k) % 5]; g.save(); g.translate(sx, sy); g.rotate(q < 1 ? tm * 9 + i : hs(i, k + 11) * 3); g.fillRect(-1.8, -1, 3.6, q < 1 ? 2 * abs(cos(tm * 12 + i)) + 0.5 : 1.6); g.restore(); }
    // 색 테이프 셋: 솟았다가 휘어 땅에 눕는다
    for (j = 0; j < 3; j++) { col = C[(k * 2 + j) % 5]; an = -PI / 2 + (j - 1) * 0.75 + (hs(k, j + 3) - 0.5) * 0.5; L = (30 + 16 * hs(k, j + 4)) * out(u01(e / 0.28)); h = 1 - fall;
      for (q = 0; q < 2; q++) { g.globalAlpha = A * fo * (q ? 1 : 0.6); g.strokeStyle = q ? col : '#20102a'; g.lineWidth = q ? 2.2 : 3.6; g.beginPath();
        for (i = 0; i <= 10; i++) { var u = i / 10, wv = sin(u * 9 + k + j * 2 + (h > 0.05 ? tm * 6 : 0)) * 3.2 * u, rx = (cos(an) * (1 - fall) + (j - 1 || (k % 2 ? 0.8 : -0.8)) * fall) * L * u * (1 + 0.3 * fall) + wv * 0.4, ry = sin(an) * L * u * h + wv * (0.5 * h + 0.55 * fall) + u * 7 * fall * (j - 1) + sin(u * 4 + k) * 2.5 * fall + 6 * fall;
          g[i ? 'lineTo' : 'moveTo'](px + rx, py + ry); } g.stroke(); } }
    // 폭죽: 번쩍임과 색 연기
    if (e < 0.32) { q = e / 0.32; g.globalAlpha = A; G.flare(g, px, py - 6, 16 * (1 - q) + 3, '#ffffff', (1 - q) * 0.9, 0.4); G.ring(g, px, py, 5 + 22 * out(q), C[k % 5], (1 - q) * 0.9, { w: 2.4 * (1 - q) + 0.6 }); G.glow(g, px, py - 10 - 10 * q, 12 + 8 * q, C[(k + 2) % 5], (1 - q) * 0.55); if (!V.lite) G.sparks(g, px, py - 6, q, k + 3, C[(k + 1) % 5], { n: 7, r: 24, up: 1.2, len: 5 }); } }
  g.restore();
} });
// 커다란 서커스 천막 (한 번 구워 둔다 · 바닥 가운데가 원점): 줄무늬 지붕, 물결 처마, 걷어 올린 문, 꼭대기 깃발. 각성은 밤 공연의 보라 천막
function bgTent(b) {
  return bake('bg_tent' + b, 176, 136, 88, 130, function (q) { var i, A = b ? '#5a2a9a' : '#e2382e', A2 = b ? '#341460' : '#9a1a1a', W = b ? '#ffd24a' : '#fff2d8', W2 = b ? '#c08a1a' : '#d8b890', N = 10, x0, x1, gr;
    function roof(u) { return 74 * u; } q.lineWidth = 1.6; q.strokeStyle = '#1c0a12';
    for (i = 0; i < N; i++) { x0 = -64 + 128 * i / N; x1 = -64 + 128 * (i + 1) / N; gr = q.createLinearGradient(0, -50, 0, 0); gr.addColorStop(0, i % 2 ? W2 : A2); gr.addColorStop(0.35, i % 2 ? W : A); gr.addColorStop(1, i % 2 ? W2 : A2); q.fillStyle = gr; q.fillRect(x0, -50, x1 - x0 + 0.5, 50); } q.strokeRect(-64, -50, 128, 50);      // 벽
    for (i = 0; i < N; i++) { var u0 = -1 + 2 * i / N, u1 = -1 + 2 * (i + 1) / N; gr = q.createLinearGradient(0, -116, 0, -46); gr.addColorStop(0, i % 2 ? '#ffffff' : (b ? '#9a5ae8' : '#ff7a5a')); gr.addColorStop(0.5, i % 2 ? W : A); gr.addColorStop(1, i % 2 ? W2 : A2); q.fillStyle = gr; q.beginPath(); q.moveTo(u0 * 3, -114); q.quadraticCurveTo(u0 * 20, -66, roof(u0), -48); q.quadraticCurveTo((u0 + u1) * 37, -35, roof(u1), -48); q.quadraticCurveTo(u1 * 20, -66, u1 * 3, -114); q.closePath(); q.fill(); q.stroke(); }      // 지붕 천과 물결 처마
    q.fillStyle = '#1a0610'; q.beginPath(); q.moveTo(-20, 0); q.quadraticCurveTo(-18, -32, 0, -42); q.quadraticCurveTo(18, -32, 20, 0); q.closePath(); q.fill(); gr = q.createRadialGradient(0, -6, 2, 0, -6, 28); gr.addColorStop(0, 'rgba(255,214,110,.95)'); gr.addColorStop(1, 'rgba(255,120,30,0)'); q.fillStyle = gr; q.fill();      // 불 켜진 문 안
    [-1, 1].forEach(function (s) { q.fillStyle = i % 2 ? A : W; q.fillStyle = W; q.beginPath(); q.moveTo(0, -43); q.quadraticCurveTo(s * 10, -26, s * 23, -18); q.quadraticCurveTo(s * 19, -10, s * 25, 0); q.lineTo(s * 30, 0); q.quadraticCurveTo(s * 26, -34, 0, -43); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#ffcf3a'; q.fillRect(s * 21 - 3, -20, 6, 3); });
    q.strokeStyle = '#ffcf3a'; q.lineWidth = 2.4; q.beginPath(); q.moveTo(0, -113); q.lineTo(0, -127); q.stroke(); q.fillStyle = b ? '#ff5aa8' : '#3a9cff'; q.strokeStyle = '#1c0a12'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(0, -128); q.lineTo(17, -123); q.lineTo(0, -117); q.closePath(); q.fill(); q.stroke(); });
}
function bgBomb() {      // 집채만 한 빨간 폭탄
  return bake('bg_bomb', 84, 100, 42, 58, function (q) { var gr = q.createRadialGradient(-12, -14, 4, 0, 0, 38); gr.addColorStop(0, '#ffc0a8'); gr.addColorStop(0.3, '#f0443a'); gr.addColorStop(0.75, '#a01420'); gr.addColorStop(1, '#4a0610'); q.fillStyle = '#16060a'; q.beginPath(); q.arc(0, 0, 37, 0, PI * 2); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 35, 0, PI * 2); q.fill(); q.strokeStyle = '#fff0c8'; q.lineWidth = 5; q.beginPath(); q.ellipse(0, 4, 33, 10, 0, 0.1, PI - 0.1); q.stroke(); q.strokeStyle = '#ffc93a'; q.lineWidth = 1.6; q.beginPath(); q.ellipse(0, 4, 33, 10, 0, 0.1, PI - 0.1); q.stroke(); q.fillStyle = '#2a2026'; q.fillRect(-9, -44, 18, 11); q.fillStyle = '#6a5a66'; q.fillRect(-9, -44, 18, 3); q.strokeStyle = '#d8b070'; q.lineWidth = 3; q.beginPath(); q.moveTo(0, -44); q.quadraticCurveTo(4, -56, 14, -53); q.stroke(); q.fillStyle = 'rgba(255,255,255,.75)'; q.beginPath(); q.ellipse(-14, -17, 7, 4, -0.7, 0, PI * 2); q.fill(); });
}
X.kind('a3bg_tent', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에서 펑 솟는 천막, 처마의 전구 줄, 꼭대기에서 땅으로 늘어진 깃발 줄
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.34)), al = u01((p.dur - t) / 0.6), i, e, s, px, py, C = ['#ff4a3a', '#ffd23a', '#3aa8ff', '#5ae07a', '#ff7ac8'];
  G.soft(g, x, y, 96, '#14060c', 0.6 * al, 0.3); G.glow(g, x, y - 50, 120, p.big ? '#b06aff' : '#ffb04a', 0.5 * al); k *= 0.86; put(g, bgTent(p.big ? 1 : 0), x, y, 0.94, k * (1 + 0.012 * sin(tm * 3)), al);
  for (s = -1; s <= 1; s += 2) { g.globalAlpha = al; g.strokeStyle = '#2a1420'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 116 * k); g.quadraticCurveTo(x + s * 66, y - 50 * k, x + s * 112, y + 2); g.stroke(); for (i = 1; i < 9; i++) { e = i / 9; px = x + s * (2 * (1 - e) * e * 66 + e * e * 112); py = y + (1 - e) * (1 - e) * -116 * k + 2 * (1 - e) * e * -50 * k + e * e * 2; g.fillStyle = C[(i + (s > 0 ? 2 : 0)) % 5]; g.beginPath(); g.moveTo(px - 4, py); g.lineTo(px + 4, py + 1); g.lineTo(px + sin(tm * 5 + i) * 1.6, py + 9); g.closePath(); g.fill(); } }
  for (i = 0; i <= 10; i++) { e = -1 + i / 5; G.glow(g, x + e * 65, y - 44 * k + 2, 7, C[i % 5], al * ((Math.floor(tm * 6) + i) % 2 ? 0.95 : 0.35)); } g.globalAlpha = 1;
  e = u01(t / 0.6); if (!V.calmN && e < 1) { G.dust(g, x - 50, y, e, 1, 0.9 * (1 - e), 1); G.dust(g, x + 50, y, e, 3, 0.9 * (1 - e), 1); }
} });
X.kind('a3bg_bomb', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어져 한 번 튀고 터지는 큰 폭탄
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, q = u01(t / p.hit), h, i, a, e; y += 2;
  if (t < p.hit) { h = q < 0.62 ? 190 * (1 - Math.pow(q / 0.62, 2)) : 34 * sin(PI * (q - 0.62) / 0.38); var sq = q > 0.58 && q < 0.68 ? 0.8 : 1; G.shadow(g, x, y + 4, 12 + 26 * q, 0.5); g.save(); g.translate(x, y - 30 - h); g.rotate((1 - q) * -1.4); put(g, bgBomb(), 0, 0, 2 - sq, sq * (1 + 0.05 * sin(time * 40) * q), 1); G.flare(g, 14, -54, 15 + 5 * sin(time * 50), '#fff0a0', 1, time * 8); G.sparks(g, 14, -54, 16, (time * 3) % 1, 7, '#ffb03a', 3); g.restore(); return; }
  e = (t - p.hit) / (p.dur - p.hit); var k = G.out(u01(e * 2.2)); G.glow(g, x, y - 20, 130, '#ffb04a', Math.pow(1 - e, 2) * 1.2); for (i = 0; i < (V.lite ? 8 : 15); i++) { a = i / 15 * PI * 2 + 0.4; var r = (22 + 46 * hs(i, 4)) * k; G.puff(g, x + cos(a) * r, y - 18 + sin(a) * r * 0.7 - 26 * e, (12 + 13 * hs(i, 6)) * (0.6 + 0.6 * k), i % 3 === 0 ? '#ffe08a' : i % 3 === 1 ? '#ff6a2a' : '#7a2a3a', (1 - e) * 0.95); } G.ring(g, x, y, 110 * k, '#ffe9a0', (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.55 }); G.sparks(g, x, y - 16, 130, u01(e * 1.3), 22, '#ffd24a', 5); G.debris(g, x, y - 6, 90, u01(e * 1.2), 11, '#c8202a', 7);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('buggy', big)], B = S.beats;
  K.reg('buggy', big, { motion: big ? '조각난 몸 사이로 빨간 폭탄 굴리기' : '몸을 조각내 날리고 빨간 코 띄우기',
    cast: function (c) { con(c); c.dim(B[1] + 0.9).sfx('swoosh'); K.G.buzz(c, [10, 20, 10, 20, 10, 20, 10]);
      var ex = c.ux + c.dx * 6, ey = c.uy + c.dy * 6, o = c.bgo = [c.ux, c.uy, c.dx, c.dy], dx = c.dx, dy = c.dy;
      c.fx('a3bg_open', { x: o[0], y: o[1], dur: B[0] - 0.18 }); c.fx('sk2_say', { x: o[0], y: o[1], tid: c.u.id, lx: o[0], ly: o[1], T: '축제다!', s: dx < -0.05 ? -1 : 1, dur: 0.7 });
      c.fx('bg_nose', { x: o[0] + dx * 2, y: o[1] + dy * 2, d: 0.1, dur: 5 });
      [0, 1].forEach(function (k) { c.at(B[0] - 0.2 + k * 0.03, function (c2) { c2.fx('bg_part', { x: o[0], y: o[1], x1: ex - dx * k * 0.5 + (k ? 0.45 : -0.45) * dy, y1: ey - dy * k * 0.5 + (k ? -0.45 : 0.45) * dx, h: 6 + k * 6, kind: k, s: 1, go: 0.26, dur: B[1] - B[0] + 0.35 - k * 0.03 }); c2.sfx('slash'); }); });
      [2, 3].forEach(function (k) { c.at(B[1] - 0.22 + (k - 2) * 0.03, function (c2) { c2.fx('bg_part', { x: o[0], y: o[1], x1: ex - dx * k * 0.5 + (k % 2 ? 0.45 : -0.45) * dy, y1: ey - dy * k * 0.5 + (k % 2 ? -0.45 : 0.45) * dx, h: 16 + (k - 2) * 6, kind: k, s: k % 2 ? 1 : -1, go: 0.26, dur: 0.37 - (k - 2) * 0.03 }); }); }); },
    beat: function (c, i, L) {
      var P = [];
      c.hits(function (x, y) { P.push([x, y]); c.burst(x, y - 0.3, [BG.r, BG.n, '#ffe9c2', BG.y], c.lite ? 2 : 4, { spd: 50, up: 40, life: 0.45 }); }, 6);
      if (P.length) c.fx('bg_pop', { x: P[0][0], y: P[0][1], pts: P, i: i, dur: 0.45 });
      c.sfx(L ? 'slam' : 'slash').shake(L ? 0.28 : 0.14).stop(L ? 0.05 : 0.02); K.G.buzz(c, L ? [60, 30, 100] : 28);
      if (L) { c.fx('bg_fin', { x: c.bgo ? c.bgo[0] : c.ux, y: c.bgo ? c.bgo[1] : c.uy, dx: c.bgo ? c.bgo[2] : c.dx, dy: c.bgo ? c.bgo[3] : c.dy, hx: c.ux, hy: c.uy, d: 0.13, dur: 2.2 }); c.flash('#fff6d0', 0.05); c.at(0.45, function (c2) { c2.sfx('tellTick'); K.G.buzz(c2, 30); }); }
      if (L && c.bgo) c.fx('a3bg_tent', { x: c.bgo[0] + c.bgo[2] * 3.6, y: c.bgo[1] + c.bgo[3] * 3.6 - 1.1, big: big, d: 0.1, dur: 4 });
      if (L && big && P.length) c.fx('a3bg_bomb', { x: P[0][0], y: P[0][1], d: 1.5 - (B[1] - B[0]) - 0.62, hit: 0.62, dur: 1.5 });
      if (L && !big && c.bgo) { c.fx('a3bg_fest', { x: c.bgo[0], y: c.bgo[1], dx: c.bgo[2], dy: c.bgo[3], d: 0.32, dur: 2.9 }); [0.32, 0.48, 0.64].forEach(function (d, k) { c.at(d, function (c2) { c2.sfx(k === 2 ? 'boom' : 'tellTick').shake(0.1 + 0.06 * k); K.G.buzz(c2, 24); }); }); }
      if (L && big) c.at(1.5 - (B[1] - B[0]), function (c2) { var Q = P.slice(0, 1); if (!Q.length) return; c2.fx('bg_pop', { x: Q[0][0], y: Q[0][1], pts: Q, boom: 1, dur: 1.3 }); c2.light(Q[0][0], Q[0][1], 40, '#ffb04a', 0.75, 0.45); c2.boom('boom').shake(0.38).stop(0.06).flash('#fff6d0', 0.08); K.G.buzz(c2, [80, 40, 150]); });
    } });
});

// ── 징베 (둘째 마당에서 다시 그림 · 붓은 K.G): 주먹에 물이 모이고, 정권마다 흰 물마루를 인 둥근 물결이 번진다. 맞은 자리마다 물보라, 끝에는 물기둥이 솟고 물방울이 비처럼 내린다.
//   고래상어와 상어는 소환수 그림 그대로. 박자와 숫자는 그대로 ──
var JB = { b: '#3fa4e8', d: '#0d2d52', m: '#1d5f99', w: '#dff4ff' };
X.kind('jb_gather', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 주먹으로 모이는 물
  var G = K.G; if (!G) return; var q = G.io(f), a = fade(f, 0.1, 0.15), tm = V.calmN ? 0 : time, hx = x + p.s * 8, hy = y - 8, i, an, d;
  g.save(); g.globalAlpha *= a; G.pool(g, x, y + 4, 26 + 8 * q, JB.b, 0.55); G.ring(g, x, y + 5, 44 - 32 * q, JB.w, 0.3 + 0.4 * q, { w: 1.2 });
  for (i = 0; i < (V.lite ? 5 : 10); i++) { an = hs(i, 2) * PI * 2; d = (30 + 20 * hs(i, 3)) * (1 - ((f * 1.6 + hs(i, 4)) % 1)); G.glow(g, hx + cos(an) * d, hy + sin(an) * d * 0.7, 2.2, i % 2 ? JB.w : JB.b, 0.9); }
  G.orb(g, hx, hy, 3 + 4 * q, JB.b, 1); g.restore();
} });
X.kind('jb_wave', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둥근 물결: 짙은 밑 · 푸른 몸 · 흰 물마루, 지나간 자리는 젖어 빛난다
  var G = K.G; if (!G) return; var Rr = p.r * out(f), a = (1 - f), n = 36, i, an, rr, A, wv = 1 + 2.4 * a;
  g.save(); g.translate(x, y + 4); A = g.globalAlpha;
  G.glow(g, 0, 0, Rr, JB.b, 0.16 * a, 0.5);
  [[Rr - 3 * wv, JB.d, 0.5, 5 * a + 1.5], [Rr, JB.b, 0.95, 3.6 * a + 1.2], [Rr + 2.4 * wv, JB.w, 0.9, 1.6 * a + 0.6]].forEach(function (q) {
    g.globalAlpha = A * a * q[2]; g.strokeStyle = q[1]; g.lineWidth = q[3]; g.beginPath();
    for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = q[0] * (1 + 0.035 * sin(an * 9 + f * 10 + p.i)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr * 0.5); } g.stroke(); });
  g.globalAlpha = A; if (!V.lite) for (i = 0; i < 14; i++) { an = i / 14 * PI * 2 + p.i; G.glow(g, cos(an) * (Rr + 4), sin(an) * (Rr + 4) * 0.5 - 2 - 3 * sin(PI * f), 2, '#ffffff', a * 0.8); }      // 물마루의 흰 거품
  g.restore();
} });
X.kind('jb_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내지른 주먹 앞의 물 뭉치와 물보라
  var G = K.G; if (!G) return; var a = fade(f, 0.05, 0.5), k = out(u01(f / 0.25)), hx = x + p.fx * (8 + 12 * k), hy = y - 8;
  g.save(); g.globalAlpha *= a; G.streak(g, x + p.fx * 4, hy, hx + p.fx * 6, hy, 5 + 2 * p.i, JB.b, 0.9); G.orb(g, hx, hy, 5 + 2 * p.i, JB.b, 1);
  G.splash(g, hx + p.fx * 4, hy + 6, 12 + 4 * p.i, f, 3 + p.i, JB.w, 0.9); if (f < 0.25) G.flare(g, hx, hy, 12 * (1 - f / 0.25) + 3, '#ffffff', 1 - f / 0.25, 0.4); g.restore();
} });
X.kind('jb_hits', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞은 자리마다의 물보라 (한 조각이 모두)
  var G = K.G, P = p.pts, i; if (!G) return; for (i = 0; i < P.length; i++) { G.splash(g, tx(P[i][0]), tx(P[i][1]) + 2, p.big ? 16 : 11, f, i + 3, JB.w, 0.9); G.glow(g, tx(P[i][0]), tx(P[i][1]) - 6, 10, JB.b, (1 - f) * 0.5); }
} });
X.kind('jb_spout', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝: 솟는 물기둥과 내리는 물방울, 젖은 땅의 잔물결
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.7), tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.8), i, k;
  if (t < 0.12) G.glow(g, x, y - 10, 50, '#ffffff', (1 - t / 0.12) * 0.6);
  if (e < 1) { G.pillar(g, x, y + 5, 12 * (1 - e * 0.6), (p.big ? 120 : 84) * G.back(t / 0.18) * (1 - e * 0.5), JB.b, (1 - e) * 0.9); G.pillar(g, x, y + 5, 5, (p.big ? 100 : 70) * G.back(t / 0.18) * (1 - e * 0.5), JB.w, (1 - e) * 0.8); G.splash(g, x, y + 4, 26, e, 7, JB.w, 1); }
  g.save(); g.globalAlpha *= fo; G.pool(g, x, y + 4, 50, JB.b, 0.35);
  for (i = 0; i < 3; i++) { k = (t * 0.7 + i / 3) % 1; G.ring(g, x + (i - 1) * 16, y + 6 + (i % 2) * 6, 3 + 14 * k, JB.w, (1 - k) * 0.5, { w: 0.9, core: false }); }
  if (!V.lite) G.drift(g, x, y + 6, 100, 90, tm, 5, [JB.w, JB.b, '#9fd4ff'], 14, u01(t * 3), { s: 1.5, fall: 0.8, sway: 2, round: 1 });
  g.restore();
} });
// 물바닥 한 장 (한 번 구워 둔다): 들쭉날쭉한 물가와 흰 거품 띠, 가운데로 갈수록 깊은 물빛, 물 밑에 어른거리는 빛그물
var JBP = (K.G && K.G.store ? K.G.store() : {});
function jbPool(R) {
  var o = JBP[R]; if (o) return o; if (typeof document === 'undefined') return null; var W = R + 14, H = Math.round(R * 0.56) + 12, cv = document.createElement('canvas'), q, i, j, a, r, gr, n = 90, N = [], x, y, d, b; cv.width = W * 4; cv.height = H * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(W, H);
  function shore(k) { q.beginPath(); for (i = 0; i < n; i++) { a = i / n * PI * 2; r = R * k * (0.93 + 0.045 * sin(a * 3 + 1) + 0.035 * sin(a * 7 + 2) + 0.02 * sin(a * 13)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r * 0.56); } q.closePath(); }
  shore(1.09); q.fillStyle = '#12301c90'; q.fill(); shore(1.03); q.fillStyle = '#eefaff'; q.fill(); shore(0.985); q.fillStyle = '#7fd0f4'; q.fill(); shore(0.94); q.save(); q.clip();
  q.save(); q.scale(1, 0.56); gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 0.95); gr.addColorStop(0, '#0a2f63'); gr.addColorStop(0.45, '#135a9e'); gr.addColorStop(0.8, '#2a92d4'); gr.addColorStop(1, '#5fc4f0'); q.fillStyle = gr; q.fillRect(-R, -R, R * 2, R * 2); q.restore();
  q.lineCap = 'round'; q.globalCompositeOperation = 'lighter'; for (i = 0; i < 46; i++) { a = hs(i, 1) * PI * 2; r = R * 0.92 * sqrt(hs(i, 2)); x = cos(a) * r; y = sin(a) * r * 0.56; d = 5 + 7 * hs(i, 3); q.strokeStyle = i % 3 ? '#8ad8ff' : '#ffffff'; q.globalAlpha = 0.2 + 0.3 * hs(i, 4); q.lineWidth = 0.7 + 0.9 * hs(i, 5); q.beginPath(); for (j = 0; j <= 6; j++) { b = j / 6 * PI * 2 + hs(i, 6) * 2; var rr = d * (0.75 + 0.5 * hs(i * 7 + j % 6, 8)); q[j ? 'lineTo' : 'moveTo'](x + cos(b) * rr, y + sin(b) * rr * 0.5); } q.stroke(); }      // 빛그물
  q.restore(); q.globalCompositeOperation = 'source-over'; for (i = 0; i < 60; i++) { a = i / 60 * PI * 2 + hs(i, 9) * 0.1; r = R * (0.9 + 0.08 * hs(i, 7)); q.fillStyle = '#ffffff'; q.globalAlpha = 0.55 + 0.4 * hs(i, 3); q.beginPath(); q.arc(cos(a) * r, sin(a) * r * 0.56, 0.8 + 1.5 * hs(i, 2), 0, PI * 2); q.fill(); }
  return (JBP[R] = [cv, W, H]);
}
// 물로 된 큰 고래상어 (오른쪽을 본다 · 한 번 구워 둔다): 넓적한 머리, 등의 흰 점, 밝은 배, 물이 흐르는 결
var JBW = (K.G && K.G.store ? K.G.store() : {}), JBF = (K.G && K.G.store ? K.G.store() : {});
function jbWhale() {
  if (JBW.k) return JBW.k; if (typeof document === 'undefined') return null; var W = 170, H = 84, cv = document.createElement('canvas'), q, gr, i, j; cv.width = W * 2; cv.height = H * 2; q = cv.getContext('2d'); q.scale(2, 2); q.translate(W / 2, H / 2); q.lineJoin = 'round';
  function body() { q.beginPath(); q.moveTo(70, 0); q.bezierCurveTo(70, -13, 48, -21, 20, -20); q.bezierCurveTo(-14, -19, -40, -8, -62, -4); q.lineTo(-64, 3); q.bezierCurveTo(-36, 8, -8, 19, 24, 18); q.bezierCurveTo(52, 17, 70, 12, 70, 0); q.closePath(); }
  function fins() { q.beginPath(); q.moveTo(-58, -2); q.quadraticCurveTo(-72, -20, -82, -34); q.quadraticCurveTo(-76, -10, -72, 0); q.quadraticCurveTo(-76, 10, -80, 22); q.quadraticCurveTo(-66, 12, -58, 2); q.closePath(); q.fill(); q.beginPath(); q.moveTo(2, -19); q.quadraticCurveTo(-8, -34, -22, -38); q.quadraticCurveTo(-18, -24, -20, -15); q.closePath(); q.fill(); q.beginPath(); q.moveTo(28, 12); q.quadraticCurveTo(14, 30, -10, 38); q.quadraticCurveTo(0, 24, 6, 12); q.closePath(); q.fill(); }
  q.shadowColor = '#9fe0ff'; q.shadowBlur = 12; q.fillStyle = '#0c3568'; fins(); body(); q.fill(); q.shadowBlur = 0; q.strokeStyle = '#d8f4ff'; q.lineWidth = 2.4; body(); q.stroke(); gr = q.createLinearGradient(0, -38, 0, 36); gr.addColorStop(0, '#3a9ce0'); gr.addColorStop(1, '#14508e'); q.fillStyle = gr; fins();
  gr = q.createLinearGradient(0, -20, 0, 19); gr.addColorStop(0, '#62c0f4'); gr.addColorStop(0.35, '#2277bf'); gr.addColorStop(0.62, '#15508f'); gr.addColorStop(0.68, '#a4dcf8'); gr.addColorStop(1, '#f2fbff'); q.fillStyle = gr; body(); q.fill();
  q.save(); body(); q.clip(); q.fillStyle = '#f4fcff'; for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) { q.globalAlpha = 0.9; q.beginPath(); q.arc(44 - i * 11 + (j % 2) * 5, -13 + j * 6 + i * 0.7, 1.9 - i * 0.11, 0, PI * 2); q.fill(); } q.globalCompositeOperation = 'lighter'; q.strokeStyle = '#bfeaff'; for (i = 0; i < 7; i++) { q.globalAlpha = 0.4; q.lineWidth = 1.2; q.beginPath(); q.moveTo(60 - i * 16, -16 + i); q.quadraticCurveTo(40 - i * 16, 0, 46 - i * 17, 16); q.stroke(); } q.restore();
  q.strokeStyle = '#08264a'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(69, 3); q.quadraticCurveTo(60, 7, 50, 5); q.stroke(); q.fillStyle = '#08264a'; q.beginPath(); q.arc(53, -3, 1.9, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(53.5, -3.6, 0.7, 0, PI * 2); q.fill(); for (i = 0; i < 4; i++) { q.strokeStyle = '#0c356890'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(38 - i * 4, -5); q.quadraticCurveTo(35 - i * 4, 1, 38 - i * 4, 7); q.stroke(); }
  return (JBW.k = [cv, W, H]);
}
K.w3.whale = jbWhale;      // 각성의 떼(sk2_3e 의 p3_jb_pod)가 함께 쓴다
function jbFistIm() {      // 그림판의 주먹에 물빛을 입혀 한 번 구워 둔다
  if (JBF.k) return JBF.k; var im = DS.blImg ? DS.blImg('fx-palmwind') : null, c, q; if (!im || !im.width || typeof document === 'undefined') return null; c = document.createElement('canvas'); c.width = 157; c.height = 117; q = c.getContext('2d');
  q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'color'; q.fillStyle = '#2f9ae6'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'destination-in'; q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); return (JBF.k = c);
}
// 끝내기: 물바닥에서 큰 물 고래상어가 솟구쳐 머리 위로 크게 넘고, 반대편에 떨어지며 물보라를 일으킨다 (그림만. 앞을 막는 고래상어는 소환수다)
X.kind('a3jb_leap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = jbWhale(); if (!G || !B || V.calmN) return; var t = f * p.dur, fl = 0.95, u = u01(t / fl), D = 78, Hh = p.big ? 150 : 128, s = p.s, sz = (p.big ? 1.05 : 0.9), px, py, an, i, k, e, q; y += 6;
  function at(v) { return [x + s * (v * 2 - 1) * D, y - Hh * 4 * v * (1 - v) + 22 - 44 * Math.min(v, 1 - v) * 0]; }
  q = at(u); px = q[0]; py = q[1]; var q1 = at(u + 0.02); an = atan2(q1[1] - py, (q1[0] - px) * s);
  if (t < 0.5) { e = t / 0.5; G.splash(g, x - s * D, y, 44, e, 5, JB.w, 1); G.ring(g, x - s * D, y, 10 + 46 * out(e), JB.w, 1 - e, { w: 3.4 * (1 - e) + 0.8 }); }
  if (u < 1) { g.save(); g.beginPath(); g.rect(x - 400, y - 600, 800, 600); g.clip();
    for (i = 1; i <= 9; i++) { k = u - i * 0.035; if (k < 0) break; e = at(k); G.glow(g, e[0], e[1] + 6, 20 - i, JB.b, 0.34); G.glow(g, e[0] + (hs(i, 3) - 0.5) * 26, e[1] + 10 + i * 2.5, 5, '#ffffff', 0.8 * (1 - i / 10)); }      // 몸을 따라 흘러내리는 물
    g.translate(px, py); g.scale(s * sz, sz); g.rotate(an); g.imageSmoothingEnabled = true; g.globalAlpha *= 0.94; g.drawImage(B[0], -B[1] / 2, -B[2] / 2, B[1], B[2]); g.restore();
    if (!V.lite) for (i = 0; i < 12; i++) { k = (t * 1.7 + hs(i, 7)) % 1; G.streak(g, px - s * (hs(i, 2) * 100 - 40), py + 18 + 70 * k * k, px - s * (hs(i, 2) * 100 - 40), py + 26 + 76 * k * k, 1.3, i % 3 ? '#9fdcff' : '#ffffff', 0.9 * (1 - k)); } }
  e = (t - fl * 0.86) / 0.6; if (e > 0 && e < 1) { for (i = -1; i <= 1; i++) G.splash(g, x + s * D + i * 16, y + 2, 52 - 12 * abs(i), e, 9 + i, i ? JB.b : JB.w, 1); G.ring(g, x + s * D, y + 2, 12 + 80 * out(e), JB.w, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); G.pillar(g, x + s * D, y + 2, 15 * (1 - e), 110 * G.back(u01(e / 0.3)), '#8fd4ff', (1 - e) * 0.8); if (e < 0.2) G.glow(g, x + s * D, y - 10, 54, '#ffffff', (1 - e / 0.2) * 0.6); }
} });
// 다음 바퀴에서 더함: 발밑에 끝까지 남는 젖은 땅과 웅덩이 (a3jb_sea), 마지막 정권에 앞으로 뻗는 큰 물의 주먹 (a3jb_fist)
X.kind('a3jb_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t / 0.25) * u01((p.dur - t) / 0.9), tm = V.calmN ? 0 : time, R = p.r * out(u01(t / 0.5)), i, an, d, k;
  g.save(); g.translate(x, y + 4); var A = g.globalAlpha, B = jbPool(p.r); k = V.calmN ? 1 : out(u01(t / 0.5)) * (1 + 0.012 * sin(tm * 2.2)); G.soft(g, 0, 0, p.r * 1.5 * k, '#06182c', 0.5 * a, 0.56);
  if (B) { g.globalAlpha = A * a * 0.93; g.imageSmoothingEnabled = true; g.drawImage(B[0], -B[1] * k, -B[2] * k, B[1] * 2 * k, B[2] * 2 * k); }
  for (i = 0; i < 4; i++) { k = (t * 0.45 + i / 4) % 1; G.ring(g, 0, 0, R * 0.92 * k, '#dff4ff', 0.55 * sin(PI * k) * a, { w: 1.5, sq: 0.56, core: false }); }      // 번지는 잔물결
  // 도는 해류: 가운데로 감기는 호
  if (t < p.swirl) { k = u01((p.swirl - t) / 0.4) * u01(t / 0.2); g.lineCap = 'round';
    for (i = 0; i < (V.lite ? 4 : 7); i++) { an = i / 7 * PI * 2 + tm * 2.6; d = R * (0.35 + 0.5 * hs(i, 5)); g.globalAlpha = A * a * k * 0.75; g.strokeStyle = i % 2 ? JB.w : JB.b; g.lineWidth = 2.4 - (i % 3) * 0.5;
      g.beginPath(); ell(g, 0, 0, d, d * 0.5, 0, an, an + 0.9); g.stroke(); } }
  if (!V.lite) for (i = 0; i < 8; i++) { an = i * 2.4; d = R * 0.85 * sqrt(hs(i, 4)); k = Math.pow(sin(PI * ((tm * 0.5 + hs(i, 8)) % 1)), 3); G.flare(g, cos(an) * d, sin(an) * d * 0.55, 3 + 7 * k, '#ffffff', k * a, 0.2); }      // 물 위의 윤슬
  g.globalAlpha = A; if (!V.lite) G.drift(g, 0, 0, R * 1.7, R * 0.9, tm, 6, [JB.w, '#9fd4ff'], 10, a * 0.8, { s: 1.2, fall: 0.5, sway: 2, round: 1 });
  g.restore();
} });
X.kind('a3jb_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, go = G.back ? out(u01(t / 0.2)) : u01(t / 0.2), br = u01((t - 0.34) / 0.4), a = u01(t / 0.05) * (1 - br), S = p.S * (0.7 + 0.3 * go) * (1 + 0.25 * br), s = p.s, i, k,
    hx = x + s * (6 + p.reach * go), hy = y - 12, tm = V.calmN ? 0 : time;
  if (a <= 0) return; g.save(); var A = g.globalAlpha;
  // 뒤로 끌리는 물줄기
  for (i = 0; i < 4; i++) { k = (i - 1.5) * S * 0.28; G.streak(g, x + s * 2, hy + k * 0.6, hx - s * S * 0.5, hy + k, S * (0.34 - 0.04 * abs(i - 1.5)), i % 2 ? JB.b : JB.m, a * 0.75); }
  g.translate(hx, hy); g.scale(s, 1);
  var im = jbFistIm(), w = S * 2.5, h = w * 117 / 157; G.glow(g, 0, 0, S * 1.5, JB.b, 0.5 * a); if (im) { g.imageSmoothingEnabled = true; g.globalAlpha = A * a * 0.96; g.drawImage(im, -w * 0.55, -h / 2, w, h); } else G.orb(g, 0, 0, S * 0.6, JB.b, a);
  for (i = 0; i < 5; i++) { k = (t * 2.4 + i / 5) % 1; G.ring(g, S * (0.7 - 2 * k), 0, S * (0.35 + 0.5 * k), JB.w, a * (1 - k) * 0.7, { w: 1.6, sq: 1.3, core: false }); }      // 주먹을 감고 흐르는 물고리
  g.restore();
  // 앞머리의 흰 물마루와 터지는 물보라
  if (t < 0.3) G.flare(g, hx + s * S * 0.8, hy, S * 0.9 * (1 - t / 0.3) + 4, '#ffffff', (1 - t / 0.3) * 0.9, 0.35);
  if (br > 0) { G.splash(g, hx + s * S * 0.3, y + 4, S * 1.5, br, 5, JB.w, 1); G.splash(g, hx - s * S * 0.2, y + 6, S * 1.1, br, 9, JB.b, 0.9); G.ring(g, hx, y + 5, S * (0.8 + 1.6 * br), JB.w, (1 - br) * 0.7, { w: 2 }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('jinbe', big)], B = S.beats;
  K.reg('jinbe', big, { motion: big ? '바닥을 울리는 정권과 고래상어 · 상어 떼' : '정권으로 물결 세 번, 물 고래상어 부르기',
    cast: function (c) { con(c); c.dim(B[2] + (big ? -0.3 : 1.0)).castPose(JB.b).sfx('water'); if (!c.calm) c.pose('sink', B[0] - 0.05, 2); c.fx('jb_gather', { x: c.ux, y: c.uy, s: c.dx >= 0 ? 1 : -1, dur: B[0] + 0.04 }); K.G.buzz(c, [12, 40, 12, 40, 12]);
      c.fx('a3jb_sea', { x: c.ux, y: c.uy, r: big ? 74 : 66, swirl: B[2] + 0.5, dur: B[2] + (big ? 4.6 : 4.2) }); },
    beat: function (c, i, L) {
      var P = [], s = c.dx >= 0 ? 1 : -1;
      c.fx('jb_wave', { x: c.ux, y: c.uy, r: 3.4 * 16, i: i, dur: 0.7 });
      c.fx('jb_fist', { x: c.ux, y: c.uy, fx: s, i: L ? 1 : 0, dur: 0.45 }); c.lunge();
      c.hits(function (x, y) { P.push([x, y]); c.burst(x, y, [JB.b, JB.w, JB.m], c.lite ? 1 : 3, { spd: 50, up: 50, life: 0.5, grav: 120 }); }, 10);
      if (P.length) c.fx('jb_hits', { x: P[0][0], y: P[0][1], pts: P, big: L, dur: 0.55 });
      c.sfx(L ? 'water' : 'slam').boom(L ? 'quakeHit' : 'mar_splash').shake(L ? 0.32 : 0.14).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 30);
      if (L && big) c.fx('p3_jb_pod', { x: c.ux, y: c.uy, s: s, d: 0.15, dur: 4.1 });
      if (L) { c.at(0.34, function (c2) { if (!big) c2.fx('a3jb_leap', { x: c.ux, y: c.uy, s: s, big: big, dur: 1.6 }); c2.sfx('water'); c2.at(0.84, function (c3) { c3.shake(0.3).stop(0.04).boom('mar_splash'); K.G.buzz(c3, [60, 30, 110]); }); }); c.fx('a3jb_fist', { x: c.ux, y: c.uy, s: s, S: big ? 30 : 24, reach: big ? 44 : 36, dur: 0.8 }); c.fx('jb_spout', { x: c.ux + s * 1.2, y: c.uy, big: big, d: 0.3, dur: 2.4 }); c.flash(JB.w, 0.06).light(c.ux, c.uy, 50, JB.b, 0.6, 0.5); }
    } });
});

// ── 아카이누 (셋째 손질에서 붓의 결로 모두 다시 그림 · 붓은 K.G, 주먹은 그림판 fx-palmwind 의 붉은 주먹):
//   불붙은 붉은 주먹을 치켜들었다 땅에 내리꽂는다. 칠 때마다 용암이 분수처럼 솟고 녹은 덩이가 포물선으로 튄다. 둘레는 검은 껍질 사이로 빛이 흐르는 용암 바다가 된다.
//   각성은 불타는 주먹 셋이 하늘로 솟았다 유성처럼 떨어지고, 화면 위까지 불기둥이 선다. 박자 · 숫자 · 조각 이름(ak_sea · ak_vent · ak_hail · ak_slag)은 그대로 ──
(function () {
var coal = '#1a0c10', rust = '#a62d24', fire = '#ff4d16', gold = '#ffb620', hot = '#fff5aa', AKX = [1, 182, 157, 117], FC = ['#e02a0c', '#ff7a1c', '#ffe27a'];
function akFist(g, x, y, ang, w, al) {      // 붉은 주먹 한 개 (오른쪽을 본다. 그림이 아직 없으면 불빛 덩이로 대신한다)
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null, h = w * AKX[3] / AKX[2];
  g.save(); g.translate(x, y); g.rotate(ang); if (cos(ang) < -0.01) g.scale(1, -1); g.globalAlpha *= al;
  if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, AKX[0], AKX[1], AKX[2], AKX[3], -w * 0.6, -h / 2, w, h); } else if (K.G) K.G.orb(g, 0, 0, w * 0.24, fire, 1);
  g.restore();
}
function akBlob(G, g, x, y, r, a) { G.glow(g, x, y, r * 2.6, fire, 0.5 * a); G.glow(g, x, y, r * 1.3, gold, a); G.glow(g, x, y, r * 0.6, hot, a); }      // 녹은 덩이: 붉은 번짐 · 금빛 몸 · 흰 심
// 용암 바다 (바닥): 달아오른 바탕 위에 검은 껍질 조각이 떠 있고, 틈으로 금빛 줄기가 흐른다. 방울이 부풀었다 터진다. 가장자리는 풀린다
// 용암 바다의 밑칸과 떠다니는 껍질 (칸마다 · 조각마다 새로 그리지 않게 한 번 구워 둔다)
function akCell() { return bake('ak_cell', 32, 32, 16, 16, function (q) { var k = q.createRadialGradient(0, 0, 0, 0, 0, 16); k.addColorStop(0, '#160604f4'); k.addColorStop(0.62, '#160604ec'); k.addColorStop(0.86, '#16060470'); k.addColorStop(1, '#16060400'); q.fillStyle = k; q.fillRect(-16, -16, 32, 32); }); }
function akCrust() { return bake('ak_crust', 14, 12, 7, 6, function (g) {
      g.fillStyle = '#ff6a1c'; g.beginPath(); g.moveTo(-5.4, -1); g.lineTo(-1.6, -4.6); g.lineTo(4.4, -3.2); g.lineTo(5.6, 1.6); g.lineTo(0.6, 4.6); g.lineTo(-4.6, 3.2); g.closePath(); g.fill();
      g.fillStyle = '#24100e'; g.beginPath(); g.moveTo(-4.4, -0.8); g.lineTo(-1.4, -3.6); g.lineTo(3.6, -2.4); g.lineTo(4.6, 1.4); g.lineTo(0.4, 3.6); g.lineTo(-3.6, 2.4); g.closePath(); g.fill();
      g.fillStyle = '#0e0606'; g.beginPath(); g.moveTo(-3.6, 0.4); g.lineTo(3.8, 1.2); g.lineTo(0.4, 3); g.lineTo(-3, 2); g.closePath(); g.fill(); }); }
X.kind('ak_sea', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var z = V.skZone[p.zid], G = K.G; if (!z || !G) return;
  var a = u01((p.t - 0.15) * 2.3) * u01((p.dur - p.t) * 2.2), pulse = V.calmN ? 0 : z.pulse, tm = V.calmN ? 0 : time, T = p.tiles, i, t, x, y, k, j, an, q;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < T.length; i++) { t = T[i]; x = t[0] * 16 + 8; y = t[1] * 16 + 8; put(g, akCell(), x, y, 1, 1, 1); }      // 식은 검은 바탕 (둥글게 이어져 칸이 보이지 않는다)
  for (i = 0; i < T.length; i++) { t = T[i]; x = t[0] * 16 + 8; y = t[1] * 16 + 8; k = 0.75 + 0.12 * sin(tm * 2.2 + i) + 0.25 * pulse; G.glow(g, x, y, 15, '#ff3a0c', k); G.glow(g, x + 3 * sin(tm + i), y + 2 * cos(tm * 0.7 + i), 9, fire, k); G.glow(g, x - 2 * sin(tm * 0.8 + i), y, 5, gold, 0.5 + 0.4 * pulse); }      // 달아오른 용암
  for (i = 0; i < T.length; i++) {                                                                                               // 떠다니는 검은 껍질 조각 (작게 여럿): 어두운 몸에 달아오른 테
    t = T[i]; x = t[0] * 16 + 8; y = t[1] * 16 + 8;
    for (j = 0; j < (V.lite ? 2 : 4); j++) { k = i * 4 + j; q = [x + (hs(k, 2) - 0.5) * 14 + sin(tm * 0.5 + k) * 1.2, y + (hs(k, 3) - 0.5) * 13 + cos(tm * 0.4 + k) * 1]; an = hs(k, 4) * PI;
      g.save(); g.translate(q[0], q[1]); g.rotate(an); g.scale(0.55 + 0.35 * hs(k, 5), 0.45 + 0.25 * hs(k, 5));
      put(g, akCrust(), 0, 0, 1, 1, 1); g.restore(); }
  }
  for (i = 0; i < T.length; i++) {                                                                                               // 틈을 흐르는 금빛 줄기와 터지는 방울
    t = T[i]; x = t[0] * 16 + 8; y = t[1] * 16 + 8; an = hs(i, 6) * PI * 2;
    G.streak(g, x - cos(an) * 7, y - sin(an) * 6, x + cos(an) * 7, y + sin(an) * 6, 0.9, gold, 0.55 + 0.3 * sin(tm * 3 + i * 1.7) + 0.3 * pulse);
    if (V.lite && i % 2) continue;
    q = (hs(i, 8) + tm * (0.5 + 0.3 * hs(i, 9))) % 1; k = [x + (hs(i, 10) - 0.5) * 10, y + (hs(i, 11) - 0.5) * 8];
    if (q < 0.8) { akBlob(G, g, k[0], k[1] - 2 * q, 0.8 + 2 * q, 0.9); } else { G.ring(g, k[0], k[1] - 2, 2 + 8 * (q - 0.8) * 5, gold, 1 - (q - 0.8) * 5, { w: 0.9, core: false }); G.streak(g, k[0], k[1] - 2, k[0], k[1] - 2 - 9 * (q - 0.8) * 5, 0.9, hot, 1 - (q - 0.8) * 5); }
  }
  g.restore();
} });
// 분화 (박자마다): 불붙은 주먹이 내리꽂히고, 용암 분수와 녹은 덩이가 솟았다 떨어진다. 마지막(각성의 셋째)은 화면 위까지 서는 불기둥
X.kind('ak_vent', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, peak = p.beat === 2, s = p.s || 1, fx0 = x + s * (peak ? 0 : 11), gy = y + 5, R0 = peak ? 1.5 : p.fin ? 1.45 : p.beat ? 1.2 : 0.9, lift = V.calmN ? 0.7 : G.out(u01(t / 0.12)) * (1 - u01((t - 0.2) / (p.dur - 0.2))), a = u01((p.dur - t) * 4), i, q, an, d, hx, hy, k, top;
  g.save(); g.globalAlpha *= a;
  if (!peak && t < 0.16) { k = u01(t / 0.07); akFist(g, fx0 - s * 4, gy - 6 - 26 * (1 - k) * (1 - k), s > 0 ? 1.15 : PI - 1.15, 30, 1 - u01((t - 0.1) / 0.06)); }      // 내리꽂히는 주먹
  if (t < 0.12) G.glow(g, fx0, gy - 4, 34 * R0, hot, (1 - t / 0.12) * 0.7);
  if (p.fin && !peak) { G.pillar(g, fx0, gy, 7 + 9 * lift, 96 * G.back(u01(t / 0.16)), fire, 0.8 * lift + 0.1); G.pillar(g, fx0, gy, 3 + 5 * lift, 84 * G.back(u01(t / 0.16)), gold, 0.75 * lift); }      // 기본의 끝: 낮은 불기둥
  if (peak) { top = Math.max(110, y - V.cam.y + 20); G.pillar(g, x, gy, 9 + 12 * lift, top * G.back(u01(t / 0.16)), fire, 0.85 * lift + 0.1); G.pillar(g, x, gy, 4 + 6 * lift, top * 0.92 * G.back(u01(t / 0.16)), gold, 0.8 * lift); }
  for (i = -1; i <= 1; i++) G.fire(g, fx0 + i * 10 * R0, gy + 2, 11 * R0, (i ? 24 : 40) * R0 * lift + 4, tm * 2.4 + i, 5 + i + p.beat, i ? 0.45 : 0.6, FC);      // 용암 분수
  for (i = 0; i < (V.lite ? 5 : 11); i++) {                                                                                       // 포물선으로 튀는 녹은 덩이
    q = u01(t / (p.dur * (0.75 + 0.25 * hs(i, 3)))); if (q >= 1) continue; an = (i + hs(i, 4)) / 11 * PI * 2; d = (22 + 30 * hs(i, 5)) * R0;
    hx = fx0 + cos(an) * d * q; hy = gy + sin(an) * d * q * 0.5 - (30 + 34 * hs(i, 6)) * R0 * 4 * q * (1 - q);
    k = Math.max(0, q - 0.12); G.streak(g, fx0 + cos(an) * d * k, gy + sin(an) * d * k * 0.5 - (30 + 34 * hs(i, 6)) * R0 * 4 * k * (1 - k), hx, hy, 1.6, fire, 0.8); akBlob(G, g, hx, hy, 1.6 + 1.4 * hs(i, 7), 1);
  }
  if (!V.lite) for (i = 0; i < 3; i++) { k = u01(t / p.dur); G.soft(g, fx0 + (i - 1) * 11 * R0, gy - 14 - 26 * k - i * 5, 7 + 9 * k, i % 2 ? '#3a2a2e' : '#1c1216', 0.45 * (1 - k)); }      // 검은 김
  g.restore();
} });
// 밀려난 자리까지 튀는 녹은 덩이 (한 조각이 모두 그린다)
X.kind('ak_slag', { L: 1, ink: true, draw: function (g, p, f) {
  var G = K.G; if (!G) return; var k = out(f), k0 = Math.max(0, k - 0.35), i, t;
  g.save(); g.globalAlpha *= 1 - f * f;
  for (i = 0; i < p.pts.length; i++) { t = p.pts[i]; G.streak(g, tx(t[0] + (t[2] - t[0]) * k0), tx(t[1] + (t[3] - t[1]) * k0) - 6 - sin(PI * k0) * 5, tx(t[0] + (t[2] - t[0]) * k), tx(t[1] + (t[3] - t[1]) * k) - 6 - sin(PI * k) * 5, 1.8, fire, 0.9); akBlob(G, g, tx(t[0] + (t[2] - t[0]) * k), tx(t[1] + (t[3] - t[1]) * k) - 6 - sin(PI * k) * 5, 1.8, 1); }
  g.restore();
} });
// 유성 화산 (각성): 불타는 붉은 주먹 셋이 하늘로 솟았다 유성처럼 떨어진다. 불꼬리와 떨어질 자리의 붉은 그림자
X.kind('ak_hail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var calm = V.calmN, q = calm ? 0.68 : f, arc = 4 * q * (1 - q), tm = calm ? 0 : time, i, u, v, u0, v0, q0, an, w;
  g.save(); g.globalAlpha *= calm ? 0.8 * fade(f, 0.2, 0.3) : u01(f * 8);
  for (i = -1; i <= 1; i++) {
    u = x + i * (q * 18 + arc * 17); v = y + (i ? 0 : q * 14) - arc * (calm ? 27 : i ? 34 + 5 * i : 56) - 6; q0 = Math.max(0, q - 0.06); w = 4 * q0 * (1 - q0);
    u0 = x + i * (q0 * 18 + w * 17); v0 = y + (i ? 0 : q0 * 14) - w * (calm ? 27 : i ? 34 + 5 * i : 56) - 6; an = Math.atan2(v - v0, u - u0);
    if (q > 0.5) { G.soft(g, x + i * 18, y + (i ? 6 : 20), 10 + 6 * q, '#120402', 0.5 * (q - 0.5) * 2, 0.5); G.ring(g, x + i * 18, y + (i ? 6 : 20), 16 - 8 * (q - 0.5) * 2, fire, 0.7 * (q - 0.5) * 2, { w: 1.2 }); }      // 떨어질 자리
    for (w = 7; w >= 1; w--) { G.glow(g, u - cos(an) * w * 6.5, v - sin(an) * w * 6.5 + sin(tm * 30 + w) * 1.2, (i ? 9 : 12) * (1 - w / 9), w > 4 ? '#e02a0c' : fire, 0.75 * (1 - w / 8)); if (w < 5) G.glow(g, u - cos(an) * w * 6, v - sin(an) * w * 6, (i ? 5 : 7) * (1 - w / 6), gold, 0.8 * (1 - w / 5)); }      // 불꼬리: 붉은 번짐에서 금빛 심지로
    G.glow(g, u, v, (i ? 15 : 20), fire, 0.7); akFist(g, u, v, an, i ? 26 : 34, 1);
    if (!V.lite) { G.fire(g, u - cos(an) * 8, v - sin(an) * 8 + 5, 9, 12, tm * 2.6 + i, i + 4, 0.8, FC); G.sparks(g, u - cos(an) * 10, v - sin(an) * 10, (tm * 3 + i * 0.3) % 1, i + 7 + Math.floor(tm * 3), hot, { n: 4, r: 12, up: 0.2, len: 4, w: 0.9 }); }
  }
  g.restore();
} });
// 여는 장면: 불붙은 붉은 주먹을 치켜든다. 발밑이 달아오르고 금이 번지며 용암 방울이 떨어진다
X.kind('ak_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = G.io(f), a = fade(f, 0.12, 0.1), tm = V.calmN ? 0 : time, hx = x + p.s * 10, hy = y - 12 - 10 * q, i, k;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, 30, '#120402', 0.65, 0.6); G.pool(g, x, y + 4, 22 + 12 * q, fire, 0.5 + 0.35 * q); G.crack(g, x, y, 14 + 18 * q, 5, 0.8 * q, fire);
  G.ring(g, x, y + 5, 42 - 28 * q, gold, 0.3 + 0.4 * q, { w: 1.2 });
  G.fire(g, hx, hy + 9, 15 + 6 * q, 20 + 16 * q, tm * 2.2, 4, 0.85, FC); G.glow(g, hx, hy, 16 + 6 * q, fire, 0.6); akFist(g, hx, hy, p.s > 0 ? -1.1 : PI + 1.1, 22 + 8 * G.back(f / 0.4), 1);
  for (i = 0; i < 3; i++) { k = (tm * 1.4 + i / 3) % 1; akBlob(G, g, hx + (i - 1) * 4, hy + 6 + 16 * k, 1.8 * (1 - k) + 0.5, 1 - k); }      // 떨어지는 용암 방울
  if (!V.lite) G.embers(g, x, y + 6, 36, 44, tm * 1.6, 5, gold, 8, 0.9);
  g.restore();
} });
// 친 자리: 퍼지는 불 고리 둘, 튀는 불티와 검은 돌, 구워 둔 금이 달아올랐다 식는다
X.kind('ak_pound', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.6), r = p.r, hot2 = 1 - u01((t - 0.2) / (p.dur - 0.5)), fo = u01((p.dur - t) / 0.5);
  g.save(); g.globalAlpha *= fo; G.soft(g, x, y + 4, r * 1.1, '#0c0302', 0.7, 0.7);
  if (!p.bk) p.bk = shCrater(r * 1.05, [fire, gold, hot]); if (p.bk) { g.imageSmoothingEnabled = true; g.drawImage(p.bk[0], x - p.bk[2], y + 4 - p.bk[2], p.bk[2] * 2, p.bk[2] * 2); if (hot2 > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot2 * 0.65; g.drawImage(p.bk[1], x - p.bk[2], y + 4 - p.bk[2], p.bk[2] * 2, p.bk[2] * 2); g.restore(); } }
  g.restore();
  if (e < 1) { G.ring(g, x, y + 4, 8 + r * 1.15 * out(e), fire, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1 }); if (e > 0.1) G.ring(g, x, y + 4, 6 + r * 0.85 * out((e - 0.1) / 0.9), gold, (1 - e) * 0.8, { w: 2 });
    if (!V.lite) { G.sparks(g, x, y, e, 9 + p.i, hot, { n: 14, r: r * 1.1, up: 1, len: 7, grav: 40 }); G.debris(g, x, y + 4, e, 13 + p.i, '#3a2028', { n: 8, r: r, h: 26, s: 3, dark: '#00000088' }); } }
} });
// 용암 바다 위의 붉은 빛, 떠오르는 불티, 피어오르는 검은 김
X.kind('ak_heat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = fade(f, 0.08, 0.25), tm = V.calmN ? 0 : time, r = 46, i, k;
  g.save(); g.globalAlpha *= a; G.glow(g, x, y + 4, r * 1.25, fire, 0.2 + 0.06 * sin(tm * 3), 0.8);
  if (!V.lite) { G.embers(g, x, y + 24, r * 2, 60, tm * 1.1, 17, gold, 14, 0.9);
    for (i = 0; i < 5; i++) { k = (tm * 0.22 + hs(i, 3)) % 1; G.soft(g, x + (hs(i, 5) - 0.5) * r * 1.6 + sin(tm + i) * 3, y + 6 - k * 46, 7 + 8 * k, '#3a2a2a', 0.26 * sin(PI * k)); } }
  g.restore();
} });
// 대분화: 끓는 땅에서 집채만 한 용암 주먹이 하늘로 치솟고, 용암 줄기들이 포물선을 그리며 쏟아진다. 둘레에는 터진 화구의 턱이 솟아 남는다
function akRim(R, fr, sp) {      // 화구의 턱 (뒤 · 앞 반쪽을 따로 구워 둔다): 검게 굳은 바위가 밀려 올라오고 틈에서 벌건 빛이 샌다
  return bake('ak_rim' + R + fr + (sp ? 's' : ''), R * 2.9, R * 1.5 + 46, R * 1.45, fr ? R * 0.2 + 20 : R * 0.8 + 42, function (q) { var i, n = 13; for (i = 0; i < n; i++) { var j = fr ? i : (i % 2 ? n - 1 - (i >> 1) : i >> 1); if (sp && j % 2) continue; var a = (fr ? 0.03 : 1.03) * PI + 0.94 * PI * j / (n - 1), X0 = cos(a) * R, Y0 = sin(a) * R * 0.62, h = (fr ? 11 : 22) + (fr ? 9 : 24) * hs(j, 3), w = R * 0.15, tl = cos(a) * (fr ? 6 : 12); q.fillStyle = '#12060a'; q.beginPath(); q.moveTo(X0 - w - 2, Y0 + 7); q.lineTo(X0 - w * 0.7 + tl, Y0 - h * 0.7 - 1); q.lineTo(X0 + tl, Y0 - h - 2); q.lineTo(X0 + w * 0.75 + tl, Y0 - h * 0.6 - 1); q.lineTo(X0 + w + 2, Y0 + 7); q.fill(); q.fillStyle = '#4a2c30'; q.beginPath(); q.moveTo(X0 - w, Y0 + 5); q.lineTo(X0 - w * 0.62 + tl, Y0 - h * 0.66); q.lineTo(X0 + tl, Y0 - h); q.lineTo(X0 + tl * 0.3, Y0 + 5); q.fill(); q.fillStyle = '#2a161c'; q.beginPath(); q.moveTo(X0 + tl, Y0 - h); q.lineTo(X0 + w * 0.68 + tl, Y0 - h * 0.56); q.lineTo(X0 + w, Y0 + 5); q.lineTo(X0 + tl * 0.3, Y0 + 5); q.fill(); q.strokeStyle = '#8a5a54'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(X0 - w * 0.62 + tl, Y0 - h * 0.66); q.lineTo(X0 + tl, Y0 - h); q.stroke(); q.save(); q.shadowColor = '#ff5a14'; q.shadowBlur = 7; q.strokeStyle = '#ff7a1a'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(X0 + tl * 0.6, Y0 - h * 0.7); q.lineTo(X0 + tl * 0.3 + 3, Y0 - h * 0.35); q.lineTo(X0 - 2, Y0 + 4); q.stroke(); q.strokeStyle = '#ffe08a'; q.lineWidth = 0.7; q.stroke(); q.restore(); } });
}
// 굳은 바위 사이로 용암이 비치는 주먹 (붉은 살처럼 보이지 않게 주먹 그림에 검은 바위 빛과 불타는 금을 입혀 한 번 구워 둔다)
function akLava(im) {
  return bake('ak_lava', 157, 117, 0, 0, function (q) { var i, j; q.drawImage(im, 1, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(44,14,10,.74)'; q.fillRect(0, 0, 157, 117); q.globalCompositeOperation = 'multiply'; q.globalAlpha = 0.5; q.drawImage(im, 1, 182, 157, 117, 0, 0, 157, 117); q.globalAlpha = 1; q.globalCompositeOperation = 'source-atop'; q.lineJoin = q.lineCap = 'round'; for (j = 0; j < 3; j++) { q.strokeStyle = ['#e8340e', '#ff9a1c', '#fff0a0'][j]; q.lineWidth = [5.4, 2.8, 1][j]; for (i = 0; i < 17; i++) { var x = 6 + 140 * hs(i, 1), y = 8 + 98 * hs(i, 2), a = 6.28 * hs(i, 3), k; q.beginPath(); q.moveTo(x, y); for (k = 1; k < 5; k++) { a += (hs(i, k + 5) - 0.5) * 1.5; x += cos(a) * 11; y += sin(a) * 11; q.lineTo(x, y); } q.stroke(); } } });
}
X.kind('a3ak_erupt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.back(u01(t / 0.24)), i, a, e, im, rise, fl, w, h; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.6, '#140406', 0.5 * al, 0.62); G.glow(g, x, y, R * 1.25, '#ff5a14', al * (0.35 + 0.1 * sin(tm * 5)), 0.62); g.save(); g.beginPath(); g.rect(x - 200, y - 300, 400, 300); g.clip(); put(g, akRim(R, 0, p.big), x, y + 24 * (1 - k), 1, 1, al); g.restore(); if (!V.lite) G.embers(g, x, y, R * 1.9, 130, tm * 1.2, 9, '#ffa03a', 16, al); return; }
  put(g, akRim(R, 1, p.big), x, y + 18 * (1 - k), 1, 1, al * u01(t * 9)); if (V.calmN) return; rise = G.back(u01(t / 0.3)); fl = 1 - u01((t - 0.75) / 0.4); im = DS.blImg ? DS.blImg('fx-palmwind') : null; w = (p.big ? 150 : 132); h = w * 117 / 157;
  if (fl > 0) { var hy = y + 30 - (p.big ? 132 : 118) * rise - 16 * u01((t - 0.3) / 0.8); G.pillar(g, x, y, 46 * fl, 250 * rise, '#ff5a14', 0.8 * fl); G.glow(g, x, hy, 110, '#ff6a1a', 0.7 * fl); if (im && im.width) { g.save(); g.beginPath(); g.rect(x - 200, y - 420, 400, 428); g.clip(); g.translate(x, hy); g.rotate(-PI / 2 + 0.05 * sin(t * 30) * fl); g.globalAlpha *= fl; var lv = akLava(im); g.imageSmoothingEnabled = true; g.drawImage(lv, 0, 0, lv.width, lv.height, -w * 0.62, -h / 2, w, h); g.restore(); } for (i = 0; i < 12; i++) { e = (t * 1.8 + hs(i, 2)) % 1; a = (hs(i, 3) - 0.5) * w * 0.7; G.streak(g, x + a, hy + 10 + 90 * e - 12, x + a, hy + 10 + 90 * e, 4.6 * (1 - e * 0.5), i % 3 ? '#ff7a1a' : '#ffd25a', fl * (1 - e)); } }      // 주먹에서 흘러내리는 용암
  for (i = 0; i < (V.lite ? 9 : 16); i++) { e = (t - 0.1 - 0.35 * hs(i, 5)) / (0.85 + 0.4 * hs(i, 6)); if (e <= 0 || e >= 1.25) continue; a = i / 16 * PI * 2; var r = R * (0.7 + 1.1 * hs(i, 7)), H = 120 + 120 * hs(i, 8), X1 = x + cos(a) * r * Math.min(1, e), Y1 = y + sin(a) * r * 0.6 * Math.min(1, e) - H * 4 * e * (1 - e), e2 = Math.max(0, e - 0.07); if (e < 1) { G.streak(g, x + cos(a) * r * e2, y + sin(a) * r * 0.6 * e2 - H * 4 * e2 * (1 - e2), X1, Y1, 6, '#ff6a1a', 0.95); G.glow(g, X1, Y1, 9, '#ffe08a', 1); } else { e = (e - 1) / 0.25; G.ring(g, X1, y + sin(a) * r * 0.6, 4 + 20 * G.out(e), '#ffa03a', 1 - e, { w: 2.6 * (1 - e) + 0.4, sq: 0.6 }); } }      // 포물선을 그리는 용암 덩이
  e = u01(t / 0.55); if (e < 1) G.ring(g, x, y, 14 + 120 * G.out(e), '#ffb04a', (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.62 }); for (i = 0; i < 5; i++) { e = (t - 0.35 - i * 0.12) / 1.5; if (e > 0 && e < 1) G.soft(g, x + (hs(i, 2) - 0.5) * 60 + 20 * e, y - 110 - 130 * e, 30 + 34 * e, '#1e1014', 0.55 * (1 - e)); }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('akainu', big)].beats;
  K.reg('akainu', big, { motion: big ? '용암 주먹을 하늘로 쏘아 떨어뜨리기' : '땅을 두 번 쳐 용암 바다 만들기',
    cast: function (c) { con(c); c.dim(B[B.length - 1] + (big ? -0.35 : 0.8)).castPose('#ff5a1f').sfx('fire'); c.aks = c.dx < 0 ? -1 : 1;
      c.fx('ak_fist', { x: c.ux, y: c.uy, s: c.aks, dur: B[0] + 0.03 }); K.G.buzz(c, [14, 40, 14, 40, 14]);
      if (!c.calm) c.pose('hop', B[0], 3); },
    beat: function (c, i, L) {
      var pts = [], s = c.aks || 1;
      c.fx('ak_pound', { x: c.ux + (i === 2 ? 0 : s * 0.7), y: c.uy, r: i === 2 ? 52 : i ? 44 : 34, i: i, dur: L ? 2.4 : 1.2 });
      c.fx('ak_vent', { x: c.ux, y: c.uy, beat: i, big: big, s: i === 1 ? -s : s, fin: L, dur: L ? 0.9 : i ? 0.66 : 0.5 });
      c.hits(function (x, y, n, u) {
        if (i === 1 && !c.calm && (x !== u.x || y !== u.y)) pts.push([x, y, u.x, u.y]);
        c.burst(x, y, [fire, hot, '#3a2028'], c.calm ? 1 : c.lite ? 2 : 4, { spd: 40, up: 60, life: 0.5, grav: 120 });
      }, 8);
      if (pts.length) c.fx('ak_slag', { x: c.ux, y: c.uy, pts: pts, dur: 0.34 });
      if (big && i === 1) { c.hail = c.fx('ak_hail', { x: c.ux, y: c.uy, dur: B[2] - B[1] }); }
      if (L) { c.fx('a3ak_erupt', { x: c.ux, y: c.uy, R: big ? 78 : 68, big: big, dur: 4.7 }); c.fx('a3ak_erupt', { x: c.ux, y: c.uy, L: 1, up: 1, R: big ? 78 : 68, big: big, dur: 4.7 }); }
      if (L && big) { c.fx('p3_ak_rain', { x: c.ux, y: c.uy, d: 0.5, dur: 4.2 }); [0.9, 1.5, 2.1, 2.7].forEach(function (d) { c.at(d, function (c2) { c2.sfx('fire').shake(0.14); K.G.buzz(c2, 22); }); }); }
      c.light(c.ux, c.uy, 44, fire, 0.7, 0.4); if (i) c.stop(L ? 0.08 : 0.04).flash(hot, L ? 0.08 : 0.04); if (L) c.wash(fire, 0.08, 0.6);
      if (!c.calm) c.pose(i === 1 ? 'sink' : 'hop', 0.3, 3);
      K.G.buzz(c, L ? [80, 40, 150] : i ? 50 : 30);
      c.boom(i === 2 ? 'boom' : i ? 'quakeHit' : 'slam').shake(i === 2 ? 0.42 : i ? 0.3 : 0.18);
      if (L) [0.2, 0.42].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.18 - 0.06 * j); }); });
    },
    cancel: function (c) { if (c.hail) c.hail.t = c.hail.dur; },
    zone: function (c, e) { c.fx('ak_sea', { x: c.cx, y: c.cy, tiles: e.tiles, zid: e.zid, dur: e.dur }); c.fx('ak_heat', { x: c.cx, y: c.cy, dur: e.dur }); } });
});
})();

// ── 코비 (둘째 마당에서 다시 그림 · 붓은 K.G, 주먹은 그림판 fx-palmwind 의 금빛 주먹): 한 적에게 붙어 금빛 주먹을 번갈아 꽂는다. 각성은 잔상으로 팔이 여럿이 되고,
//   한 발 물러선 등 뒤에 파도가 일어 마지막 주먹과 함께 덮친다. 박자와 숫자는 그대로 ──
var KBX = [161, 182, 157, 117];
function kbFist(g, x, y, ang, w, al) {      // 금빛 주먹 한 개 (그림이 아직 없으면 빛 덩이로 대신한다)
  var im = DS.blImg ? DS.blImg('fx-palmwind') : null, h = w * KBX[3] / KBX[2];
  g.save(); g.translate(x, y); g.rotate(ang); if (cos(ang) < -0.01) g.scale(1, -1); g.globalAlpha *= al;
  if (im) { g.imageSmoothingEnabled = true; g.drawImage(im, KBX[0], KBX[1], KBX[2], KBX[3], -w * 0.6, -h / 2, w, h); } else if (K.G) K.G.orb(g, 0, 0, w * 0.22, '#f0c24a', 1);
  g.restore();
}
X.kind('kb_ready', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 자세: 발밑의 고리와 주먹에 모이는 금빛
  var G = K.G; if (!G) return; var q = G.io(f), a = fade(f, 0.12, 0.15); g.save(); g.globalAlpha *= a; G.pool(g, x, y + 4, 20 + 6 * q, '#f0c24a', 0.55); G.ring(g, x, y + 5, 36 - 26 * q, '#fff5d6', 0.3 + 0.5 * q, { w: 1.2 }); G.orb(g, x + p.s * 8, y - 8, 2.5 + 3 * q, '#f0c24a', 1); if (!V.lite) G.lines(g, x + p.s * 8, y - 8, 8 + 18 * (1 - q), 14 + 30 * (1 - q), 9, 3, '#ffffff', 0.5 * q); g.restore();
} });
X.kind('kb_jab', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 주먹 한 번: 뒤에서 날아와 꽂히고 맞은 자리가 터진다. 각성은 곁에 잔상 주먹
  var G = K.G; if (!G) return; var k = Math.pow(u01(f / 0.3), 1.8), a = f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55, ca = cos(p.a), sa = sin(p.a), w = p.L ? 60 : 30, d = (p.L ? 34 : 22) * (1 - k) + 6, px = x + p.ox2 - ca * d, py = y - 8 + p.oy2 - sa * d, e = u01((f - 0.3) / 0.7), i;
  if (p.many && !V.lite) for (i = -1; i <= 1; i += 2) kbFist(g, px - sa * i * 9 - ca * 8, py + ca * i * 9 - sa * 8, p.a + i * 0.25, w * 0.8, a * 0.35);
  if (f < 0.3 && !V.lite) for (i = 1; i <= 2; i++) kbFist(g, px - ca * i * 9, py - sa * i * 9, p.a, w, 0.18);
  for (i = -1; i <= 1; i++) G.streak(g, px - ca * (22 + 8 * Math.abs(i)) - sa * i * 5, py - sa * (22 + 8 * Math.abs(i)) + ca * i * 5, px - ca * 8 - sa * i * 5, py - sa * 8 + ca * i * 5, 1, '#fff5d6', a * 0.7);
  kbFist(g, px, py, p.a, w, a);
  if (f >= 0.3) { G.hit(g, x + p.ox2, y - 8 + p.oy2, p.L ? 20 : 11, e, '#f0c24a', 3 + (p.i | 0)); if (p.L) { G.ring(g, x, y + 4, 8 + 44 * out(e), '#f0c24a', (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); if (!V.lite) { G.debris(g, x, y + 4, e, 9, '#6a5a44', { n: 6, r: 30, h: 18, s: 2.4 }); G.dust(g, x + ca * 10, y + 8, e, 4, 0.45 * (1 - e), false); } } }
} });
// 주먹 꼴로 움푹 패인 구덩이 (오른쪽을 친 주먹 · 한 번 구워 둔다): 마디 넷과 엄지까지 또렷하고, 둘레로 흙이 들린다. [구덩이, 단 금빛, 반너비]
var KBP = (K.G && K.G.store ? K.G.store() : {});
function kbPrint() {
  if (KBP.k) return KBP.k; if (typeof document === 'undefined') return null; var S = 64, pass, cv, q, i, a, r, o = [];
  function rr(x, y, w, h, c) { q.beginPath(); q.moveTo(x + c, y); q.arcTo(x + w, y, x + w, y + h, c); q.arcTo(x + w, y + h, x, y + h, c); q.arcTo(x, y + h, x, y, c); q.arcTo(x, y, x + w, y, c); q.closePath(); q.fill(); q.stroke(); }
  function shape(m, dy) { q.lineWidth = m; rr(-30, -26 + dy, 42, 52, 15); for (i = 0; i < 4; i++) rr(6, -27 + i * 13.4 + dy, 29 - abs(i - 1.3) * 2.4, 13, 6); q.save(); q.translate(-2, 25 + dy); q.rotate(-0.22); rr(-14, -6, 36, 14, 7); q.restore(); }
  for (pass = 0; pass < 3; pass++) { cv = document.createElement('canvas'); cv.width = cv.height = S * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S); q.lineJoin = 'round';
    if (pass === 2) { q.fillStyle = q.strokeStyle = '#f2fbff'; shape(1.6, 0); q.save(); q.scale(0.93, 0.93); q.fillStyle = q.strokeStyle = '#6cc4f4'; shape(0.4, 0); q.restore(); q.save(); q.scale(0.86, 0.86); q.fillStyle = q.strokeStyle = '#2a86d0'; shape(0.2, 0); q.restore(); q.save(); q.scale(0.7, 0.7); q.fillStyle = q.strokeStyle = '#1560a8'; shape(0.2, 0); q.restore(); q.strokeStyle = '#d8f4ff'; q.lineCap = 'round'; for (i = 0; i < 13; i++) { q.globalAlpha = 0.5 + 0.4 * hs(i, 3); q.lineWidth = 1 + hs(i, 4); a = -24 + hs(i, 5) * 46; r = -20 + hs(i, 6) * 40; q.beginPath(); q.moveTo(a, r); q.quadraticCurveTo(a + 5, r - 2.4, a + 6 + 7 * hs(i, 7), r + 0.5); q.stroke(); } q.globalAlpha = 1; }      // 고인 바닷물
    else if (!pass) { q.fillStyle = q.strokeStyle = '#1e140a90'; shape(20, 1); for (i = 0; i < 44; i++) { a = hs(i, 1) * PI * 2; r = 40 + 15 * hs(i, 2); var z = 1.4 + 3.4 * hs(i, 3) * hs(i, 4); q.fillStyle = '#2a1a0e'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r + 1, z * 1.3, z * 1.1, a, 0, PI * 2); q.fill(); q.fillStyle = i % 3 ? '#8a6a42' : '#c09a62'; q.beginPath(); q.ellipse(cos(a) * r - 0.4, sin(a) * r, z, z * 0.8, a, 0, PI * 2); q.fill(); }
      q.fillStyle = q.strokeStyle = '#8a6a42'; shape(10, 1); q.fillStyle = q.strokeStyle = '#d4ae74'; shape(5, 1.6); q.fillStyle = q.strokeStyle = '#1a1008'; shape(1.4, 0); q.fillStyle = q.strokeStyle = '#3a2816'; q.globalAlpha = 0.9; q.save(); q.translate(1.5, 3); q.scale(0.86, 0.86); shape(0.1, 0); q.restore(); q.globalAlpha = 1; }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#ffb020'; q.shadowBlur = 18; q.fillStyle = q.strokeStyle = '#d88a18'; shape(1, 0); q.shadowBlur = 0; q.fillStyle = q.strokeStyle = '#ffe08a'; q.save(); q.scale(0.72, 0.72); shape(0.1, 0); q.restore(); }
    o.push(cv); }
  cv = o.pop(); o.push(S, cv); return (KBP.k = o);
}
// 기본기의 끝: 꽂힌 주먹의 바람이 커다란 금빛 주먹이 되어 줄 끝까지 날아간다. 앞에는 눌린 공기의 고리, 밑에는 갈라지는 땅
X.kind('a3kb_gale', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, k = Math.pow(u01(t / 0.5), 1.25), ca = cos(p.a), sa = sin(p.a), a = u01(t / 0.05) * (1 - u01((t - 0.36) / 0.24)), w = 74 + 76 * k, px = x + ca * (10 + 190 * k), py = y - 10 + sa * (10 + 190 * k), i, q, nx = -sa, ny = ca;
  for (i = 0; i < 5; i++) { q = t - i * 0.07; if (q <= 0 || q > 0.42) continue; q /= 0.42; g.save(); g.translate(x + ca * (26 + i * 36), y - 10 + sa * (26 + i * 36)); g.rotate(p.a); g.scale(0.34, 1); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffe9a8'; g.globalAlpha = (1 - q) * 0.9; g.lineWidth = 5 * (1 - q) + 1; g.beginPath(); g.arc(0, 0, 14 + 44 * out(q), 0, PI * 2); g.stroke(); g.restore(); }      // 줄지어 터지는 공기의 고리
  if (a <= 0) return; for (i = -2; i <= 2; i++) G.streak(g, px - ca * (w * 1.3) + nx * i * w * 0.15, py - sa * (w * 1.3) + ny * i * w * 0.15, px - ca * w * 0.2 + nx * i * w * 0.15, py - sa * w * 0.2 + ny * i * w * 0.15, 4 - abs(i), i % 2 ? '#ffffff' : '#f0c24a', a * 0.8);
  kbFist(g, px - ca * w * 0.2, py - sa * w * 0.2, p.a, w, a * 0.26); kbFist(g, px, py, p.a, w, a * 0.82); G.glow(g, px + ca * w * 0.3, py + sa * w * 0.3, w * 0.5, '#ffe08a', a * 0.6);
  if (!V.lite) for (i = 0; i < 14; i++) { q = (t * 2.6 + hs(i, 2)) % 1; G.streak(g, px - ca * 90 * q + nx * (hs(i, 3) - 0.5) * 90, py - sa * 90 * q + ny * (hs(i, 3) - 0.5) * 90, px - ca * (90 * q - 16) + nx * (hs(i, 3) - 0.5) * 90, py - sa * (90 * q - 16) + ny * (hs(i, 3) - 0.5) * 90, 1.3, '#fff5d6', a * (1 - q)); }
} });
// 각성의 끝: 키를 훌쩍 넘는 파도가 등 뒤에서 일어나, 주먹과 함께 줄을 덮치며 지나간다 (파도는 한 번 구워 둔다)
var KBS = (K.G && K.G.store ? K.G.store() : {});
function kbSurf() {
  if (KBS.k) return KBS.k; if (typeof document === 'undefined') return null; var W = 190, H = 150, cv = document.createElement('canvas'), q, gr, i, a, r; cv.width = W * 2; cv.height = H * 2; q = cv.getContext('2d'); q.scale(2, 2); q.translate(0, H - 8); q.lineJoin = q.lineCap = 'round';
  function body() { q.beginPath(); q.moveTo(4, 4); q.bezierCurveTo(40, -6, 52, -70, 92, -118); q.bezierCurveTo(112, -140, 158, -136, 168, -102); q.bezierCurveTo(172, -84, 160, -72, 148, -76); q.bezierCurveTo(156, -92, 140, -104, 126, -92); q.bezierCurveTo(104, -72, 112, -24, 146, 4); q.closePath(); }
  q.shadowColor = '#6ac0ff'; q.shadowBlur = 14; q.fillStyle = '#0b2c5c'; body(); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(20, -130, 130, 0); gr.addColorStop(0, '#8ad4ff'); gr.addColorStop(0.35, '#3a94e4'); gr.addColorStop(0.75, '#1a5cb0'); gr.addColorStop(1, '#0d3a7c'); q.fillStyle = gr; body(); q.fill();
  q.save(); body(); q.clip(); for (i = 0; i < 11; i++) { q.strokeStyle = i % 3 ? '#9fdcff' : '#ffffff'; q.globalAlpha = 0.28 + 0.4 * hs(i, 2); q.lineWidth = 1 + 2 * hs(i, 3); q.beginPath(); q.moveTo(20 + i * 11, 6); q.bezierCurveTo(46 + i * 8, -20, 58 + i * 6, -74 + i * 2, 96 + i * 5, -116 + i * 4); q.quadraticCurveTo(122 + i * 2, -132 + i * 5, 150, -118 + i * 3); q.stroke(); } q.restore();
  // 마루의 거품: 마루선을 따라 갈퀴처럼 갈라진 흰 물 (그늘 · 흰 몸 · 튀는 알갱이)
  function lip(u) { var v = 1 - u, A = [[78, -104], [112, -152], [176, -140], [166, -98]], B2 = [[166, -98], [172, -84], [160, -70], [147, -76]], C = u < 0.7 ? A : B2, w = u < 0.7 ? u / 0.7 : (u - 0.7) / 0.3; v = 1 - w; return [v * v * v * C[0][0] + 3 * v * v * w * C[1][0] + 3 * v * w * w * C[2][0] + w * w * w * C[3][0], v * v * v * C[0][1] + 3 * v * v * w * C[1][1] + 3 * v * w * w * C[2][1] + w * w * w * C[3][1]]; }
  for (var ps = 0; ps < 2; ps++) for (i = 0; i < 46; i++) { a = i / 46; var P = lip(a), P2 = lip(Math.min(1, a + 0.02)), n0 = atan2(P2[1] - P[1], P2[0] - P[0]) + PI / 2, L = (7 + 17 * hs(i, 4)) * (0.45 + 0.75 * a), w0 = 2.2 + 2.2 * hs(i, 5); q.save(); q.translate(P[0], P[1] + (ps ? 0 : 1.6)); q.rotate(n0 + (hs(i, 6) - 0.5) * 0.7); q.fillStyle = ps ? '#ffffff' : '#7fbdf0'; q.globalAlpha = ps ? 0.96 : 0.9; q.beginPath(); q.moveTo(-5, -w0); q.quadraticCurveTo(L * 0.5, -w0 * 0.9, L, ps ? 0 : 1); q.quadraticCurveTo(L * 0.5, w0 * 0.9, -5, w0); q.quadraticCurveTo(-7, 0, -5, -w0); q.fill(); q.restore(); }
  for (i = 0; i < 70; i++) { P = lip(hs(i, 7)); q.fillStyle = i % 4 ? '#ffffff' : '#a8d8f8'; q.globalAlpha = 0.9; q.beginPath(); q.arc(P[0] + (hs(i, 8) - 0.3) * 22, P[1] + (hs(i, 9) - 0.5) * 26, 0.6 + 1.5 * hs(i, 10), 0, PI * 2); q.fill(); }
  for (i = 0; i < 60; i++) { q.fillStyle = i % 3 ? '#ffffff' : '#9fd0f4'; q.globalAlpha = 0.85; q.beginPath(); q.ellipse(4 + hs(i, 7) * 146, 4 - 9 * hs(i, 8) * hs(i, 3), 2 + 5 * hs(i, 9), 1 + 1.2 * hs(i, 2), 0, 0, PI * 2); q.fill(); }
  q.globalAlpha = 1; return (KBS.k = [cv, W, H]);
}
X.kind('a3kb_surf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = kbSurf(); if (!G || !B || V.calmN) return; var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), up = G.io(u01(t / p.rise)), go = Math.pow(u01((t - p.rise) / 0.62), 1.35), al = u01(t / 0.1) * (1 - u01((t - p.rise - 0.4) / 0.32)), d = -74 + 250 * go - 10 * up * (1 - go), px = x + ca * d, py = y + 8 + sa * d, sz = (0.35 + 0.65 * up) * (1 + 0.1 * go), i, k, s = p.s;
  if (al > 0) { G.glow(g, px, py - 40, 90, '#3a94e4', 0.35 * al); g.save(); g.translate(px, py + sin(t * 9) * 1.5); g.scale(s * (0.8 + 0.2 * up), sz); g.globalAlpha *= al * 0.92; g.imageSmoothingEnabled = true; g.drawImage(B[0], -B[1] * 0.55, -B[2] + 8, B[1], B[2]); g.restore();
    for (i = 0; i < (V.lite ? 8 : 20); i++) { k = (t * 1.8 + hs(i, 2)) % 1; G.glow(g, px + s * (70 - 130 * hs(i, 3) + 40 * k), py - 126 * sz * (0.6 + 0.5 * hs(i, 4)) * (1 - k * k) - 8, 2.4 + 3 * hs(i, 5), '#ffffff', al * (1 - k)); } }      // 마루에서 튀는 물방울
  if (go > 0 && go < 1) { k = (t * 3) % 1; G.splash(g, px + s * 50, py, 34, k, Math.floor(t * 3) + 2, '#dff4ff', 1); }
} });
// 다음 바퀴에서 더함: 맞는 자리 뒤 땅에 주먹 바람이 긁은 자국이 한 줄씩 쌓이고, 마지막 주먹에 주먹 꼴로 패인 구덩이와 뒤로 길게 쓸린 골이 끝까지 남는다
X.kind('a3kb_crater', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, fo = u01((p.dur - t) / 0.9), T = p.T, Z = T[T.length - 1], fin = t - Z, hot = fin > 0 ? 1 - u01(fin / 1.4) : 0, k = fin > 0 ? out(u01(fin / 0.18)) : 0, ca = cos(p.a), sa = sin(p.a), i, j, d, an, e, tm = V.calmN ? 0 : time;
  g.save(); g.translate(x, y + 5); var A = g.globalAlpha; g.globalAlpha = A * fo; g.lineCap = 'round';
  // 주먹 바람이 긁은 자국: 맞을 때마다 뒤쪽 땅에 초승달 한 줄
  for (i = 0; i < T.length - 1; i++) { e = out(u01((t - T[i]) / 0.14)); if (e <= 0) continue; an = p.a + (hs(i, 31) - 0.5) * 0.7; d = 12 + 5 * hs(i, 32); j = d + (22 + 14 * hs(i, 33)) * e;
    g.globalAlpha = A * fo * 0.6; g.strokeStyle = '#1c140a'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(cos(an) * d, sin(an) * d * 0.5); g.lineTo(cos(an) * j, sin(an) * j * 0.5); g.stroke();
    g.globalAlpha = A * fo * 0.9 * (1 - u01((t - T[i]) / 0.6)); g.strokeStyle = '#f0c24a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cos(an) * d, sin(an) * d * 0.5 - 0.6); g.lineTo(cos(an) * j, sin(an) * j * 0.5 - 0.6); g.stroke(); }
  if (k > 0) {
    var B = kbPrint(), cool = 1 - u01((fin - 0.3) / 2.4); g.globalAlpha = A * fo; G.soft(g, ca * 8, sa * 4, 86 * k, '#0c0a06', 0.55, 0.6);
    for (i = -2; i <= 2; i++) { an = p.a + i * 0.24; d = (p.big ? 118 : 104) * k * (1 - abs(i) * 0.17); G.streak(g, cos(an) * 34, sin(an) * 21, cos(an) * d, sin(an) * d * 0.6, (4.4 - abs(i)) * (0.35 + 0.65 * cool), p.wet ? '#4aa8f0' : '#f0b030', p.wet ? 0.9 * Math.max(0, cool * 1.5 - 0.5) : 0.25 + 0.7 * cool); }      // 뒤로 쓸린 골의 빛
    if (B) { g.save(); g.scale(1, 0.66); g.rotate(atan2(sa / 0.66, ca)); if (ca < -0.01) g.scale(1, -1); e = G.back(u01(fin / 0.2)) * (p.big ? 1.06 : 0.96); g.imageSmoothingEnabled = true; g.globalAlpha = A * fo; g.drawImage(B[0], -B[2] * e, -B[2] * e, B[2] * 2 * e, B[2] * 2 * e); g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * fo * (p.wet ? Math.max(0, cool * 1.6 - 0.6) : 0.2 + 0.8 * cool) * (0.93 + 0.07 * sin(tm * 6)); g.drawImage(B[1], -B[2] * e, -B[2] * e, B[2] * 2 * e, B[2] * 2 * e); g.restore(); }
    if (p.wet && fin > 0.35) { e = u01((fin - 0.35) / 0.4) * (1 - G.io(u01((fin - 1) / 0.9))); j = u01((fin - 1) / 0.9); if (j > 0) { G.soft(g, 0, 0, 74, '#1c1006', 0.62 * j * fo, 0.6); g.globalAlpha = A * fo * j; for (i = 0; i < 9; i++) { an = i * 2.4; d = 22 + 30 * hs(i, 41); G.glow(g, cos(an) * d, sin(an) * d * 0.55, 3 + 2.5 * hs(i, 42), '#bfe4f4', 0.35 + 0.5 * Math.pow(sin(PI * ((tm * 0.5 + hs(i, 43)) % 1)), 3), 0.45); } g.globalAlpha = A * fo; } if (B) { g.save(); g.scale(1, 0.66); g.rotate(atan2(sa / 0.66, ca)); if (ca < -0.01) g.scale(1, -1); g.globalAlpha = A * fo * e * 0.95; g.imageSmoothingEnabled = true; j = 1.06 * (0.9 + 0.1 * e); g.drawImage(B[3], -B[2] * j, -B[2] * j, B[2] * 2 * j, B[2] * 2 * j); g.restore(); } for (i = 0; i < 3; i++) { j = (fin * 0.5 + i / 3) % 1; G.ring(g, 0, 0, 34 * j, '#ffffff', 0.7 * sin(PI * j) * e, { w: 1.4, sq: 0.52, core: false }); } }      // 파도가 지나간 뒤 구덩이에 바닷물이 고인다
    g.globalAlpha = A * fo;
    if (fin < 0.6) { e = fin / 0.6; G.ring(g, 0, 0, 12 + 70 * out(e), '#f0c24a', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1 }); G.ring(g, ca * 20, sa * 10, 8 + 46 * out(e), '#fff5d6', (1 - e) * 0.8, { w: 2.4 }); }
    if (!V.lite) { G.dust(g, ca * 44, sa * 22 + 4, u01(fin / 2.4), 5, 0.5 * (1 - u01(fin / 2.4)), false); G.dust(g, ca * 70, sa * 35 + 2, u01(fin / 2.6), 8, 0.42 * (1 - u01(fin / 2.6)), false); G.embers(g, ca * 30, sa * 15, 90, 50, tm * 1.1, 6, '#f0c24a', 10, hot); }
  }
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('koby', big)], B = S.beats, n = B.length;
  K.reg('koby', big, { motion: big ? '여러 팔로 몰아치고 파도와 함께 한 주먹' : '한 적에게 붙어 주먹 네 번',
    cast: function (c) { con(c); c.dim(B[n - 1] + (big ? -0.35 : 0.8)).sfx('swoosh'); if (!c.calm) c.pose('back', B[0] - 0.05, 2); c.fx('kb_ready', { x: c.ux, y: c.uy, s: c.dx >= 0 ? 1 : -1, dur: B[0] + 0.03 }); K.G.buzz(c, [12, 40, 12]); },
    beat: function (c, i, L) {
      var a = atan2(c.cy - c.uy, c.cx - c.ux), s = c.dx >= 0 ? 1 : -1, first = 1;
      c.hits(function (x, y) { if (!first) return; first = 0;
        if (!i) c.fx('a3kb_crater', { x: x, y: y, a: a, big: big, wet: big, T: B.map(function (b) { return b - B[0]; }), dur: B[n - 1] - B[0] + 4.3 });
        c.fx('kb_jab', { x: x, y: y, ox2: L ? 0 : (i % 2 ? 4 : -4), oy2: L ? 0 : (i % 3) * 3 - 3, a: a + (L ? 0 : i % 2 ? 0.3 : -0.3), L: L ? 1 : 0, many: big && !L, i: i, d: L ? 0 : 0, dur: L ? 0.7 : 0.34 });
        if (L) { c.burst(x, y, ['#3fa4e8', '#dff4ff', '#f0c24a'], c.lite ? 4 : 10, { spd: 80, up: 40, life: 0.5 }); if (!big) c.at(0.16, function (c2) { c2.fx('a3kb_gale', { x: x, y: y, a: a, dur: 0.66 }); c2.sfx('swoosh').shake(0.2); }); if (!big) c.dim(2.2); else { c.fx('w3_prop', { x: x, y: y, key: 'p3_anchor', way: 'fall', z: 0.94, dy: 11, gy: 56, gl: '#5ab8f0', gr: 110, d: 0.4, dur: 3.7 }); c.fx('p3_kb_gull', { x: x, y: y, d: 0.5, dur: 3.6 }); c.at(0.6, function (c2) { c2.boom('slam').shake(0.34); K.G.buzz(c2, [60, 30, 110]); }); } }
        if (big && i === n - 2) c.at(0.1, function (c2) { c2.fx('a3kb_surf', { x: c.ux, y: c.uy, s: s, a: a, rise: B[n - 1] - B[n - 2] - 0.1, dur: B[n - 1] - B[n - 2] + 0.66 }); c2.sfx('water').pose('back', B[n - 1] - B[n - 2] - 0.12, 4); K.G.buzz(c2, [12, 60, 12, 60, 12]); });
      }, 2);
      if (big && !L && !c.calm) c.ghost(c.dx * 0.2 * (i % 2 ? 1 : -1), 0.2, '#f0c24a', 0.2, 0.4);
      c.lunge(); c.sfx(L ? 'slam' : 'hit').shake(L ? 0.32 : 0.09).stop(L ? 0.07 : 0.015); K.G.buzz(c, L ? [80, 40, 150] : 20);
      if (L) { c.boom(big ? 'water' : 'quakeHit').flash('#fff5d6', 0.06).light(c.cx, c.cy, 40, '#f0c24a', 0.7, 0.4); }
    } });
});

// ── 카이도 (둘째 마당에서 다시 그림 · 붓은 K.G): 번개 감긴 쇠몽둥이를 들어 올렸다 내리찍는다. 땅이 갈라져 금빛으로 빛나고, 먼지 속에서 푸른 용이 몸을 틀며 솟는다.
//   변신 중 평타는 불 숨결, 각성의 끝은 불을 두른 용이 내리꽂힌다. 박자와 숫자는 그대로 ──
var KD = { b: '#4fa8ff', d: '#10204a', m: '#2f6ad0', y: '#ffd06a', v: '#b090ff', o: '#ff7a2a', w: '#eaf6ff' };
function kdSeg(g, x, y, r, i) {      // 용의 몸 한 마디: 어두운 테 · 푸른 비늘 · 밝은 배 · 금빛 등지느러미
  g.fillStyle = KD.d; g.beginPath(); ell(g, x, y, r + 1.3, (r + 1.3) * 0.86, 0, 0, PI * 2); g.fill();
  g.fillStyle = i % 2 ? KD.m : KD.b; g.beginPath(); ell(g, x, y, r, r * 0.84, 0, 0, PI * 2); g.fill();
  g.fillStyle = '#9fd4ff'; g.beginPath(); ell(g, x - r * 0.2, y - r * 0.3, r * 0.5, r * 0.3, 0, 0, PI * 2); g.fill();
  g.fillStyle = '#d8ecd0'; g.beginPath(); ell(g, x, y + r * 0.5, r * 0.6, r * 0.22, 0, 0, PI * 2); g.fill();
  if (i % 2 === 0) { g.fillStyle = KD.y; g.beginPath(); g.moveTo(x - 1.6, y - r * 0.78); g.lineTo(x, y - r * 0.78 - 3.6); g.lineTo(x + 1.6, y - r * 0.78); g.fill(); }
}
function kdHead(g, x, y, an, s, fire, time) {      // 용의 머리 (오른쪽을 본다): 긴 주둥이, 금빛 뿔 둘과 수염, 빛나는 눈
  g.save(); g.translate(x, y); g.rotate(an); g.scale(s, s);
  g.fillStyle = KD.d; g.beginPath(); g.moveTo(-9, -6.6); g.lineTo(4, -7.4); g.lineTo(15, -3); g.lineTo(16, 1.4); g.lineTo(6, 2.6); g.lineTo(14, 5.4); g.lineTo(3, 7.4); g.lineTo(-9, 6.4); g.closePath(); g.fill();
  g.fillStyle = KD.m; g.beginPath(); g.moveTo(-8, -5.4); g.lineTo(4, -6.2); g.lineTo(13.6, -2.4); g.lineTo(14.4, 0.6); g.lineTo(4, 1.6); g.lineTo(-8, 1); g.closePath(); g.fill();
  g.fillStyle = KD.b; g.beginPath(); g.moveTo(-7, -4.8); g.lineTo(3, -5.4); g.lineTo(10, -3); g.lineTo(2, -2.2); g.lineTo(-7, -2); g.closePath(); g.fill();
  g.fillStyle = '#d8ecd0'; g.beginPath(); g.moveTo(-7, 3); g.lineTo(4, 3.4); g.lineTo(11.6, 5); g.lineTo(3, 6.2); g.lineTo(-7, 5.4); g.closePath(); g.fill();
  g.fillStyle = KD.y; g.beginPath(); g.moveTo(-5, -6); g.lineTo(-13, -15); g.lineTo(-2.6, -6.6); g.fill(); g.beginPath(); g.moveTo(0, -6.4); g.lineTo(-5, -16); g.lineTo(2.6, -6.6); g.fill();
  g.strokeStyle = KD.y; g.lineWidth = 0.9; g.lineCap = 'round'; g.beginPath(); g.moveTo(12, -1); g.quadraticCurveTo(20, -6 + 2 * sin(time * 5), 24, 1); g.moveTo(11, 2); g.quadraticCurveTo(18, 8 + 2 * sin(time * 5 + 1), 23, 7); g.stroke();
  g.fillStyle = '#ffffff'; g.fillRect(3.4, -4.6, 2.6, 1.8); g.fillStyle = KD.y; g.fillRect(4.2, -4.4, 1.4, 1.4);
  g.restore(); if (K.G) { K.G.glow(g, x + cos(an) * 4 * s, y + sin(an) * 4 * s - 3 * s, 4 * s, KD.y, 0.7); if (fire > 0) K.G.fire(g, x + cos(an) * 18 * s, y + sin(an) * 18 * s + 6, 12 * s, 16 * s * fire, time * 2, 3, 0.8 * fire); }
}
// 쇠몽둥이: 등 뒤로 들어 올렸다가 앞 땅으로 내리찍는다. 머리에 돌기가 박혀 있고 보랏빛 번개가 감긴다
X.kind('kd_club', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, up = u01(el / (p.hit - 0.12)), dn = Math.pow(u01((el - (p.hit - 0.12)) / 0.12), 2), an = -1.7 - 0.7 * G.io(up) + 2.9 * dn, a = u01(el / 0.08) * (el > p.hit ? 1 - u01((el - p.hit - 0.1) / (p.dur - p.hit - 0.1)) : 1), sd = V.calmN ? 2 : Math.floor(time * 20), i, k;
  var lift = V.vu && V.vu[p.uid] && V.vu[p.uid].skp ? V.vu[p.uid].skp.oy : 0;
  g.save(); g.globalAlpha *= a; g.translate(x + p.s * 2, y - 10 + lift); g.scale(p.s, 1); g.rotate(an);
  g.fillStyle = '#0c0a14'; g.fillRect(-1, -2.6, 16, 5.2); g.fillStyle = '#5a4634'; g.fillRect(0, -1.6, 14, 3.2); g.fillStyle = '#8a7050'; g.fillRect(0, -1.6, 14, 1);      // 자루
  g.fillStyle = '#0c0a14'; g.beginPath(); g.moveTo(13, -4.6); g.lineTo(40, -8); g.lineTo(45, -5); g.lineTo(45, 5); g.lineTo(40, 8); g.lineTo(13, 4.6); g.closePath(); g.fill();
  g.fillStyle = '#3a3448'; g.beginPath(); g.moveTo(14, -3.4); g.lineTo(40, -6.6); g.lineTo(43.6, -4.2); g.lineTo(43.6, 4.2); g.lineTo(40, 6.6); g.lineTo(14, 3.4); g.closePath(); g.fill();
  g.fillStyle = '#6a6480'; g.beginPath(); g.moveTo(14, -3.4); g.lineTo(40, -6.6); g.lineTo(43.6, -4.2); g.lineTo(14, -1); g.closePath(); g.fill();
  for (i = 0; i < 4; i++) for (k = -1; k <= 1; k += 2) { g.fillStyle = '#0c0a14'; g.beginPath(); g.moveTo(17 + i * 7, k * (3.6 + i * 0.8)); g.lineTo(19.6 + i * 7, k * (7.6 + i * 0.9)); g.lineTo(22 + i * 7, k * (4.2 + i * 0.8)); g.fill(); g.fillStyle = KD.y; g.fillRect(19 + i * 7, k * (2 + i * 0.6) - 0.8, 1.6, 1.6); }
  g.restore();
  var hx = x + p.s * (2 + cos(an) * 34), hy = y - 10 + lift + sin(an) * 34;
  g.save(); g.globalAlpha *= a; G.glow(g, hx, hy, 12 + 8 * up, KD.v, 0.5 * up);
  if (!V.lite) for (i = 0; i < 3; i++) if (hs(i, sd) < 0.7) G.bolt(g, hx + (hs(i, sd + 1) - 0.5) * 10, hy + (hs(i, sd + 2) - 0.5) * 10, hx + (hs(i, sd + 3) - 0.5) * 44, hy - 14 - 30 * hs(i, sd + 4) * up, KD.v, 0.85, sd * 3 + i, { jit: 5, segs: 5, w: 1, fork: 1 });
  if (dn > 0 && dn < 1) G.slash(g, x + p.s * 2, y - 10 + lift, p.s > 0 ? -0.5 : PI + 0.5, 36, 0.3, KD.v, { arc: 2.6, w: 0.3, dir: p.s, tail: 0.1 });
  g.restore();
} });
// 내리찍힌 땅: 그을린 둘레와 갈라진 금(금빛으로 빛나다 식는다), 퍼지는 고리 둘, 땅을 기는 번개, 솟는 돌과 흙먼지
X.kind('kd_quake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || typeof document === 'undefined') return; var t = f * p.dur, e = u01(t / 0.6), cool = 1 - u01(t / 1.8), fo = u01((p.dur - t) / 0.9), Rr = 44, sd = V.calmN ? 2 : Math.floor(time * 18), sh, k, i, an;
  g.save(); g.globalAlpha *= fo; g.translate(x, y + 3);
  sh = g.createRadialGradient(0, 0, 0, 0, 0, Rr * 1.35); sh.addColorStop(0, '#06080ec0'); sh.addColorStop(0.6, '#0a102098'); sh.addColorStop(0.86, '#0a102040'); sh.addColorStop(1, '#0a102000');
  g.save(); g.scale(1, 0.8); g.fillStyle = sh; g.fillRect(-Rr * 1.35, -Rr * 1.35, Rr * 2.7, Rr * 2.7); g.restore();
  if (!p.bk) p.bk = shCrater(Rr * 1.2, [KD.m, KD.y, '#ffffff']);
  k = p.bk[2] * out(t / 0.18); g.imageSmoothingEnabled = true; g.drawImage(p.bk[0], -k, -k, k * 2, k * 2);
  if (cool > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= cool; g.drawImage(p.bk[1], -k, -k, k * 2, k * 2); g.restore(); G.glow(g, 0, 0, Rr * 0.7, KD.b, 0.45 * cool, 0.8); }
  G.ring(g, 0, 0, 10 + 70 * out(e), KD.y, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.8 }); if (t > 0.08) G.ring(g, 0, 0, 6 + 54 * out(u01((t - 0.08) / 0.6)), KD.b, (1 - u01((t - 0.08) / 0.6)) * 0.8, { w: 2.2, sq: 0.8 });
  if (t < 0.45) for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + hs(i, 5) * 0.5; G.bolt(g, 0, 0, cos(an) * (30 + 30 * hs(i, 7)) * out(t / 0.15), sin(an) * (24 + 24 * hs(i, 7)) * out(t / 0.15), i % 2 ? KD.v : KD.y, 1 - t / 0.45, sd * 5 + i, { jit: 5, segs: 6, w: 1.1, fork: 2 }); }
  if (!V.lite) G.embers(g, 0, Rr * 0.5, Rr * 2, 40, (V.calmN ? 0 : time) * 1.1, 9, KD.y, 9, cool);
  g.restore();
} });
X.kind('kd_dust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t * 8) * u01((p.dur - t) / 1.2) * 0.6, i, an;
  if (t < 0.14) G.glow(g, x + p.s * 8, y - 2, 56, '#ffffff', (1 - t / 0.14) * 0.7);
  if (!V.lite && t < 0.9) { G.debris(g, x + p.s * 8, y + 4, t / 0.9, 3, '#4a4658', { n: 10, r: 60, h: 30, s: 3 }); G.sparks(g, x + p.s * 8, y, u01(t / 0.5), 5, KD.y, { n: 14, r: 60, up: 0.7, len: 7 }); }
  for (i = 0; i < (V.lite ? 4 : 7); i++) { an = i / 7 * PI * 2 + 0.4; G.dust(g, x + cos(an) * (34 + 14 * f), y + 8 + sin(an) * (22 + 9 * f), f, i + 2, a * 0.6, false, ['#4a4658', '#8a8698', '#c8c4d4']); }
} });
// 푸른 용: 먼지 속에서 머리부터 솟아 쓰는 이 둘레를 감아 오른다. 잠깐 머물다 빛으로 흩어진다
X.kind('kd_dragon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = fade(f, 0.06, 0.22), t = V.calmN ? 0 : time, n = V.lite ? 12 : 20, i, rise = out(u01(f * 2.2)), pts = [], q, an, hx, hy;
  for (i = 0; i < n; i++) { q = i / (n - 1); an = q * PI * 2.5 - t * 1.6; pts.push([x + cos(an) * (12 + 18 * (1 - q)) , y + 6 - (1 - q) * 64 * rise - sin(an) * 7]); }      // 0 이 머리 (위), 끝이 꼬리 (아래)
  g.save(); g.globalAlpha *= a; G.glow(g, x, y - 30 * rise, 40, KD.b, 0.35);
  for (i = n - 1; i >= 1; i--) if ((i / (n - 1)) <= rise + 0.05) kdSeg(g, pts[i][0], pts[i][1], 6.4 - i * (4.4 / n) * 0.9 + 1.2 * sin(PI * i / n), i);
  hx = pts[0][0]; hy = pts[0][1]; an = Math.atan2(pts[0][1] - pts[1][1], pts[0][0] - pts[1][0]);
  g.save(); if (cos(an) < 0) { g.translate(hx, hy); g.scale(-1, 1); g.translate(-hx, -hy); an = PI - an; } kdHead(g, hx, hy, an * 0.5, 1.15, p.big ? sin(PI * u01((f - 0.3) / 0.5)) : 0, t); g.restore();
  if (!V.lite) G.embers(g, x, y + 6, 50, 70, t * 1.4, 13, KD.b, 8, 0.8);
  g.restore();
} });
X.kind('kaido_fallfx', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신이 끝나며 불을 두른 용이 내리꽂힌다
  var G = K.G; if (!G) return; var q = Math.pow(u01(f / 0.4), 2), top = Math.max(100, y - V.cam.y + 20), hy = y - top * (1 - q), e = u01((f - 0.4) / 0.6), i;
  if (f < 0.4) { G.streak(g, x + 14, hy - 70, x, hy, 7, KD.o, 0.9); G.streak(g, x + 10, hy - 60, x, hy, 3.4, KD.b, 1); for (i = 5; i >= 1; i--) kdSeg(g, x + i * 2.6, hy - i * 9, 6 - i * 0.6, i); kdHead(g, x, hy, PI / 2 - 0.2, 1.1, 1, time); return; }
  if (e < 0.25) G.glow(g, x, y - 6, 60, '#ffffff', (1 - e / 0.25) * 0.7);
  G.pillar(g, x, y + 4, 12 * (1 - e) + 3, top * 0.7, KD.o, (1 - e) * 0.8); G.ring(g, x, y + 4, 10 + 60 * out(e), KD.o, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); G.fire(g, x, y + 6, 40, 30 * (1 - e), time * 2, 3, 1 - e);
  if (!V.lite) { G.sparks(g, x, y, e, 7, KD.y, { n: 12, r: 50, up: 0.8, len: 7 }); G.dust(g, x, y + 8, e, 3, 0.5 * (1 - e), true, ['#4a4658', '#8a8698', '#c8c4d4']); }
} });
X.kind('kaido_breath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 불 숨결이 닿은 자리
  var G = K.G; if (!G) return; var a = 1 - f;
  G.soft(g, x, y + 4, 16, '#0a0604', 0.5 * a, 0.5); G.glow(g, x, y - 4, 12 + 14 * out(f), KD.o, a * 0.8); G.fire(g, x, y + 5, 22, 22 * (0.5 + 0.5 * sin(PI * u01(f * 1.3))), time * 2, 5, a); G.ring(g, x, y + 4, 6 + 18 * out(f), KD.y, a * a * 0.8, { w: 1.6 });
  if (!V.lite) G.sparks(g, x, y - 2, f, 3, KD.y, { n: 6, r: 20, up: 1, len: 5 });
} });
// 푸른 용 (머리와 몸 마디를 한 번 구워 둔다): 사슴 같은 금빛 뿔, 불꽃 갈기, 긴 수염, 겹친 비늘과 누런 배
function kdBigHead() {      // 오른쪽을 보고 입을 벌린 머리. 목이 원점
  return bake('kd_head', 150, 130, 50, 74, function (q) { var i, gr, ink = '#0a1836'; for (i = 0; i < 11; i++) { var a = PI + (i - 5) * 0.27, L = 30 + 16 * hs(i, 2); q.save(); q.translate(-8, -4); q.rotate(a); function mn(m) { q.beginPath(); q.moveTo(0, -8 - m); q.quadraticCurveTo(L * 0.6, -9 - m, L + m * 2, 3); q.quadraticCurveTo(L * 0.5, 2, 0, 8 + m); q.closePath(); } q.fillStyle = '#7a2408'; mn(1.2); q.fill(); gr = q.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, '#ffe08a'); gr.addColorStop(0.5, '#ff9a2a'); gr.addColorStop(1, '#e84a14'); q.fillStyle = gr; mn(0); q.fill(); q.restore(); }
    [[ink, 7.4], ['#ffc84a', 4.6], ['#fff2b0', 1.6]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(2, -24); q.quadraticCurveTo(-10, -44, -34, -54); q.moveTo(-10, -43); q.quadraticCurveTo(-10, -56, -18, -66); q.moveTo(12, -25); q.quadraticCurveTo(8, -44, -8, -58); q.moveTo(7, -43); q.quadraticCurveTo(12, -52, 8, -64); q.stroke(); });      // 뿔
    function up(m) { q.beginPath(); q.moveTo(-20 - m, 8); q.quadraticCurveTo(-22 - m, -20, 0, -27 - m); q.quadraticCurveTo(18, -31 - m, 28, -21 - m); q.quadraticCurveTo(44, -17 - m, 58, -19 - m); q.quadraticCurveTo(72 + m, -22 - m, 78 + m, -11); q.quadraticCurveTo(79 + m, -3 + m, 70, -2 + m); q.quadraticCurveTo(46, 0 + m, 26, 5 + m); q.quadraticCurveTo(4, 12 + m, -20 - m, 8); q.closePath(); } function lo(m) { q.beginPath(); q.moveTo(-18 - m, 4); q.quadraticCurveTo(8, 12, 24, 10); q.quadraticCurveTo(44, 16, 60 + m, 25); q.quadraticCurveTo(58, 34 + m, 46, 33 + m); q.quadraticCurveTo(14, 34 + m, -6, 27 + m); q.quadraticCurveTo(-20 - m, 20, -18 - m, 4); q.closePath(); }
    q.shadowColor = '#4fa8ff'; q.shadowBlur = 14; q.fillStyle = ink; lo(1.6); q.fill(); up(1.6); q.fill(); q.shadowBlur = 0; gr = q.createRadialGradient(14, 8, 2, 30, 8, 42); gr.addColorStop(0, '#fff6c8'); gr.addColorStop(0.4, '#ff8a2a'); gr.addColorStop(1, '#7a1a08'); q.fillStyle = gr; q.beginPath(); q.moveTo(2, 8); q.lineTo(70, -4); q.lineTo(56, 27); q.lineTo(20, 20); q.fill(); gr = q.createLinearGradient(0, 8, 0, 34); gr.addColorStop(0, '#2f6ad0'); gr.addColorStop(0.5, '#4a90e8'); gr.addColorStop(1, '#e8d8a0'); q.fillStyle = gr; lo(0); q.fill(); gr = q.createLinearGradient(0, -28, 0, 8); gr.addColorStop(0, '#a8d8ff'); gr.addColorStop(0.35, '#4a98f0'); gr.addColorStop(1, '#183a8c'); q.fillStyle = gr; up(0); q.fill(); q.save(); up(0); q.clip(); q.strokeStyle = '#123078'; q.lineWidth = 1.1; for (i = 0; i < 18; i++) { q.beginPath(); q.arc(-16 + (i % 6) * 9 + (Math.floor(i / 6) % 2) * 4, -20 + Math.floor(i / 6) * 9, 5, 0.3, PI - 0.3); q.stroke(); } q.restore();
    q.fillStyle = '#fffbe8'; [[68, -2, 64, 13, 3], [60, -1, 57, 7, 2.2], [51, 0, 48, 8, 2.2], [42, 2, 39, 9, 2], [55, 24, 57, 10, 2.6], [44, 20, 45, 9, 2], [34, 16, 34, 7, 1.8]].forEach(function (v) { q.beginPath(); q.moveTo(v[0] - v[4], v[1]); q.lineTo(v[2], v[3]); q.lineTo(v[0] + v[4], v[1]); q.fill(); }); q.fillStyle = ink; q.beginPath(); q.ellipse(70, -12, 3.4, 2.2, -0.3, 0, PI * 2); q.fill(); q.strokeStyle = '#ffd06a'; q.lineWidth = 2.2; q.beginPath(); q.moveTo(68, -18); q.bezierCurveTo(82, -34, 92, -18, 84, -6); q.moveTo(60, -19); q.bezierCurveTo(70, -42, 46, -46, 42, -36); q.stroke();      // 긴 수염
    q.shadowColor = '#fff05a'; q.shadowBlur = 9; q.fillStyle = '#fff6a0'; q.beginPath(); q.moveTo(20, -14); q.quadraticCurveTo(28, -22, 37, -13); q.quadraticCurveTo(28, -9.6, 20, -14); q.fill(); q.fill(); q.shadowBlur = 0; q.fillStyle = '#c81e10'; q.beginPath(); q.arc(29.4, -14.4, 2.6, 0, PI * 2); q.fill(); q.fillStyle = ink; q.beginPath(); q.ellipse(29.6, -14.4, 1, 2.5, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffb03a'; q.beginPath(); q.moveTo(12, -19); q.quadraticCurveTo(26, -30, 42, -17); q.quadraticCurveTo(28, -21, 12, -19); q.fill(); });
}
function kdScale() {
  return bake('kd_scale', 16, 46, 8, 29, function (q) { var i, gr = q.createLinearGradient(0, -14, 0, 14); gr.addColorStop(0, '#1a3e98'); gr.addColorStop(0.18, '#4a98f0'); gr.addColorStop(0.34, '#b8e0ff'); gr.addColorStop(0.56, '#2f6ad0'); gr.addColorStop(0.72, '#183a8c'); gr.addColorStop(0.76, '#e8cc7a'); gr.addColorStop(0.9, '#fff0b8'); gr.addColorStop(1, '#b08a3a'); q.fillStyle = '#0a1836'; q.fillRect(-7, -15.4, 14, 30.8); q.fillStyle = gr; q.fillRect(-7, -14, 14, 28); q.strokeStyle = '#102c70'; q.lineWidth = 1.1; for (i = 0; i < 4; i++) { q.globalAlpha = 0.8; q.beginPath(); q.moveTo(-3, -13 + i * 5.4); q.quadraticCurveTo(5, -10.4 + i * 5.4, -3, -7.6 + i * 5.4); q.stroke(); } });
}
function kdGua(R, hot) {      // 팔괘가 찍힌 땅: 여덟 모 돌판, 여덟 괘, 가운데의 소용돌이 둘
  return bake('kd_gua' + R + hot, R * 2.6, R * 1.8, R * 1.3, R * 0.9, function (q) { var i, j, a; q.scale(1, 0.62); function oct(r) { q.beginPath(); for (i = 0; i < 8; i++) { a = (i + 0.5) / 8 * PI * 2; q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); } if (!hot) { q.fillStyle = '#0a102080'; oct(R * 1.18); q.fill(); q.translate(0, 4); q.fillStyle = '#1c2438'; oct(R * 1.06); q.fill(); q.translate(0, -4); q.fillStyle = '#4a5878'; oct(R * 1.05); q.fill(); q.fillStyle = '#2c3854'; oct(R); q.fill(); q.fillStyle = '#1a233c'; oct(R * 0.6); q.fill(); q.strokeStyle = '#7888a8'; q.lineWidth = 1.2; oct(R); q.stroke(); q.strokeStyle = '#0c1222'; for (i = 0; i < 9; i++) { a = i * 2.3; var r0 = R * 0.3 * hs(i, 1); q.lineWidth = 1.5; q.beginPath(); q.moveTo(cos(a) * r0, sin(a) * r0); q.lineTo(cos(a + 0.15) * R * 0.55, sin(a + 0.15) * R * 0.55); q.lineTo(cos(a) * R * 0.98, sin(a) * R * 0.98); q.stroke(); } } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#4fa8ff'; q.shadowBlur = 10; }
    var G8 = [[1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0]], dr = function (c, w) { q.strokeStyle = c; q.lineWidth = w; G8.forEach(function (b, i) { q.save(); q.rotate(i / 8 * PI * 2); for (j = 0; j < 3; j++) { var X = R * (0.69 + j * 0.11), h = R * 0.2; q.beginPath(); if (b[j]) { q.moveTo(X, -h); q.lineTo(X, h); } else { q.moveTo(X, -h); q.lineTo(X, -h * 0.2); q.moveTo(X, h * 0.2); q.lineTo(X, h); } q.stroke(); } q.restore(); }); q.beginPath(); q.arc(0, 0, R * 0.44, 0, PI * 2); q.moveTo(0, -R * 0.44); q.arc(0, -R * 0.22, R * 0.22, -PI / 2, PI / 2); q.arc(0, R * 0.22, R * 0.22, -PI / 2, PI / 2, true); q.stroke(); }; q.lineCap = 'butt'; if (hot) { dr('#4fa8ff', 6); q.shadowBlur = 0; dr('#eaf6ff', 2.4); } else dr('#0e1526', 7); });
}
X.kind('a3kd_ryu', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.8) / 2.3), k = V.calmN ? 1 : G.back(u01(t / 0.25)), i, a, e, s = p.s, sc = p.big ? 0.9 : 0.8; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.6, '#060a18', 0.55 * al, 0.62); put(g, kdGua(R, 0), x, y, k, k, al); put(g, kdGua(R, 1), x, y, k, k, al * (0.26 + 0.74 * hot) * (0.84 + 0.16 * sin(tm * 7)), 1); if (!V.calmN) for (i = 0; i < 4; i++) { e = (tm * 1.2 + i * 0.25) % 1; if (e < 0.3) { a = Math.floor(tm * 1.2 + i * 0.25) * 2.4 + i; G.bolt(g, x + cos(a) * R * 0.3, y + sin(a) * R * 0.2, x + cos(a) * R, y + sin(a) * R * 0.62, KD.v, (1 - e / 0.3) * al, i + Math.floor(tm * 18), { w: 1.4, fork: 2 }); } } if (!V.lite) G.embers(g, x, y, R * 2, 96, tm, 7, KD.b, 11, al); return; }
  if (V.calmN) return; function P(u) { if (u < 0.55) { var v = u / 0.55, an = -s * (v * PI * 3.1) + (s > 0 ? PI * 0.9 : PI * 0.1), r = R * (1.02 - 0.5 * v); return [x + cos(an) * r, y + sin(an) * r * 0.5 - 148 * v * sc]; } v = (u - 0.55) / 0.45; var b0 = P(0.5499), c = [[b0[0], b0[1]], [b0[0] - s * 60, b0[1] - 62], [x - s * 10, y - 236 * sc], [x + s * 6 * sc, y - 138 * sc]], w = 1 - v; return [w * w * w * c[0][0] + 3 * w * w * v * c[1][0] + 3 * w * v * v * c[2][0] + v * v * v * c[3][0], w * w * w * c[0][1] + 3 * w * w * v * c[1][1] + 3 * w * v * v * c[2][1] + v * v * v * c[3][1]]; }
  var h = G.io(u01(t / 0.95)), fl = 1 - u01((t - 2.05) / 0.4), n = 64, c = kdScale(), pr = null, q0, L0 = Math.max(0, h - 0.92), W; if (fl <= 0) return; G.glow(g, x, y - 110 * sc, 130, KD.b, 0.35 * fl);
  for (i = 0; i <= n; i++) { var u = L0 + (h - L0) * i / n; q0 = P(u); q0[1] += 3 * sin(t * 6 - u * 14); if (pr) { var dx = q0[0] - pr[0], dy = q0[1] - pr[1], an = atan2(dy, dx), v = i / n, flp = u > 0.56 ? s : dx < 0 ? -1 : 1; W = 30 * sc * Math.pow(Math.min(1, v / 0.4), 0.75) * (1 - 0.18 * u01((v - 0.85) / 0.15)); g.save(); g.translate(q0[0], q0[1]); g.rotate(an); g.scale(1, flp); if (i % 4 === 0) { g.fillStyle = '#7a2408'; g.beginPath(); g.moveTo(5, -W * 0.44); g.lineTo(-8, -W * 0.92 - 2); g.lineTo(-7, -W * 0.4); g.fill(); g.fillStyle = i % 2 ? '#ffb03a' : '#ff7a2a'; g.beginPath(); g.moveTo(3.6, -W * 0.44); g.lineTo(-7, -W * 0.86); g.lineTo(-5, -W * 0.4); g.fill(); } put(g, c, 0, 0, 0.78, W / 28, fl); g.restore(); } pr = q0; }      // 몸을 감고 하늘로 솟는 용의 몸. 등에는 불꽃 지느러미
  var e0 = P(h), e1 = P(Math.max(0, h - 0.02)), ha = h < 0.98 ? atan2(e0[1] - e1[1], e0[0] - e1[0]) : 0, op = u01((t - 1.0) / 0.12) * (1 - u01((t - 1.85) / 0.2)), hx = e0[0], hy = e0[1] + 3 * sin(t * 6 - h * 14), ba = 0.95; g.save(); g.translate(hx, hy); g.scale(s, 1); g.rotate(h < 0.98 ? (s > 0 ? ha : PI - ha) : 0.72 + 0.05 * sin(t * 22) * op); put(g, kdBigHead(), 0, 0, sc, sc, fl); g.restore();
  if (op > 0) { var fx = hx + s * 52 * sc * cos(0.72), fy = hy + 52 * sc * 0.66, tx1 = x + s * (R * 0.5 + 34 * sin(t * 5)), ty1 = y - 2; for (i = 0; i < 3; i++) G.streak(g, fx, fy, fx + (tx1 - fx) * 1.1, fy + (ty1 - fy) * 1.1, [24, 12, 4][i] * (1 + 0.1 * sin(t * 40 + i)), ['#e83a0c', '#ff8a1a', '#ffd25a'][i], op * [0.45, 0.55, 0.7][i]); for (i = 0; i < (V.lite ? 8 : 18); i++) { e = (t * 3.2 + hs(i, 2)) % 1; a = (hs(i, 3) - 0.5) * 50 * e; G.glow(g, fx + (tx1 - fx) * e + a, fy + (ty1 - fy) * e, 5 + 12 * e, i % 3 ? '#ff8a2a' : '#ffe08a', op * 0.8 * sin(PI * e)); } G.fire(g, tx1, ty1 + 4, 64, 54, t, 3, op, null); G.ring(g, tx1, ty1, 12 + 40 * ((t * 2.4) % 1), '#ffb03a', op * (1 - (t * 2.4) % 1), { w: 3, sq: 0.55 }); }      // 입에서 쏟아지는 불 숨결
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('kaido', big)], B = S.beats;
  K.reg('kaido', big, { motion: big ? '용이 되어 불을 뿜다 하늘에서 내리꽂기' : '내리찍고 푸른 용이 되어 불 뿜기',
    cast: function (c) {
      con(c); var s = c.dx < 0 ? -1 : 1; c.ks = s;
      c.dim(B[0] + (big ? -0.35 : 1.4)).castPose(KD.b).sfx('thunder').wash(KD.d, 0.08, B[0]); if (!c.calm) c.pose('hop', B[0], 4); K.G.buzz(c, [12, 60, 12, 60, 12, 60, 12]);
      c.fx('kd_club', { x: c.ux, y: c.uy, uid: c.u.id, s: s, hit: B[0], dur: B[0] + 0.35 });
    },
    beat: function (c) {
      var s = c.ks || 1;
      c.fx('kd_quake', { x: c.ux + s * 0.5, y: c.uy, dur: 2.8 }); c.fx('kd_dust', { x: c.ux, y: c.uy, s: s, dur: 1.1 });
      if (big) c.fx('p3_kd_twister', { x: c.ux, y: c.uy, d: 0.1, dur: 4.6 });      // 그림은 sk2_3e 의 p3_ 조각
      c.at(0.18, function (c2) { c2.fx('a3kd_ryu', { x: c.ux, y: c.uy, R: big ? 76 : 66, s: s, big: big, dur: 4.7 }); c2.fx('a3kd_ryu', { x: c.ux, y: c.uy, L: 1, up: 1, R: big ? 76 : 66, s: s, big: big, dur: 2.45 }); c2.sfx('shout'); c2.at(1.0, function (c3) { c3.sfx('fireRoar').shake(0.3); K.G.buzz(c3, [60, 20, 60, 20, 120]); }); });
      c.hits(function (x, y) { c.burst(x, y, [KD.b, KD.y, KD.d], c.lite ? 2 : 5, { spd: 60, up: 40, life: 0.4 }); }, 8);
      c.boom('quakeHit').sfx('thunderBig').flash(KD.w, 0.09).shake(0.42).stop(0.08).light(c.ux, c.uy, 44, KD.b, 0.7, 0.5); K.G.buzz(c, [90, 40, 160]);
      [0.2, 0.4].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.08 * j); }); });
    } });
});

// ── 사보 (둘째 마당에서 다시 그림 · 붓은 K.G): 갈고리 손끝에 불이 붙고, 불덩이가 꼬리를 끌며 적에서 적으로 튄다. 닿는 자리마다 세 갈래 불 발톱이 할퀴고 작은 불이 남아 탄다.
//   각성은 지나온 길을 불의 용이 되짚고 첫 적에서 불기둥으로 솟는다. 박자와 숫자는 그대로 ──
var SB = { o: '#ff7a2a', y: '#ffd27a', r: '#e8341a', d: '#3a1206', w: '#fff6d0' };
function sbClaw(G, g, x, y, ang, R, f, dir) { for (var i = -1; i <= 1; i++) G.slash(g, x - sin(ang) * i * R * 0.34, y + cos(ang) * i * R * 0.34, ang, R * (1 - Math.abs(i) * 0.14), f, i ? SB.o : SB.y, { arc: 1.9, w: 0.2, dir: dir, stay: 0.5 }); }
X.kind('sb_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 손끝에 붙는 불과 발밑의 그을음
  var G = K.G; if (!G) return; var q = G.io(f), a = fade(f, 0.12, 0.2), tm = V.calmN ? 0 : time, hx = x + p.s * 8, hy = y - 9, i;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, 24, '#120402', 0.5, 0.6); G.pool(g, x, y + 4, 20, SB.o, 0.5);
  for (i = -1; i <= 1; i++) G.streak(g, hx, hy, hx + p.s * (9 + 4 * q) * cos(i * 0.5), hy - 3 + (9 + 4 * q) * sin(i * 0.5) - 4, 1.4, SB.y, 0.9);      // 갈고리 세 갈래
  G.fire(g, hx, hy + 5, 10 + 5 * q, 12 + 10 * q, tm * 2.2, 3, 0.9); G.orb(g, hx, hy, 2.5 + 3 * q, SB.o, 1);
  if (!V.lite) G.embers(g, x, y + 6, 30, 36, tm * 1.6, 5, SB.y, 6, 0.9);
  g.restore();
} });
// 튀는 불: 불덩이가 포물선으로 날아 차례로 닿고, 닿는 자리마다 발톱 세 갈래가 할퀸다 (한 조각이 길 전체를 그린다)
X.kind('sb_chain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts; if (!G) return; var t = f * p.dur, i, tt, A, Bp, q, q0, cx, cy, ax, ay, e, bx, by;
  for (i = 0; i < P.length - 1; i++) {
    tt = t - i * p.step; if (tt < 0) break; A = P[i]; Bp = P[i + 1]; bx = tx(Bp[0]); by = tx(Bp[1]) - 8;
    if (tt < p.fly) { q = Math.pow(tt / p.fly, 1.3); q0 = Math.max(0, q - 0.35);
      cx = tx(A[0]) + (bx - tx(A[0])) * q; cy = tx(A[1]) - 8 + (by - tx(A[1]) + 8) * q - sin(q * PI) * 16; ax = tx(A[0]) + (bx - tx(A[0])) * q0; ay = tx(A[1]) - 8 + (by - tx(A[1]) + 8) * q0 - sin(q0 * PI) * 16;
      G.streak(g, ax, ay, cx, cy, 3.4, SB.o, 0.95); G.streak(g, ax, ay, cx, cy, 1.4, SB.y, 1); G.orb(g, cx, cy, 4, SB.o, 1); if (!V.lite) G.sparks(g, ax, ay, q, i + 3, SB.y, { n: 4, r: 10, up: 0.3, len: 4 });
    } else if (tt - p.fly < 0.5) { e = (tt - p.fly) / 0.5; sbClaw(G, g, bx, by, -0.7 + i * 0.9, i === P.length - 2 ? 19 : 15, e, i % 2 ? 1 : -1);
      if (e < 0.3) G.glow(g, bx, by, 14, SB.w, (1 - e / 0.3) * 0.7); G.ring(g, bx, by + 10, 5 + 18 * out(e), SB.o, (1 - e) * (1 - e), { w: 2 }); if (!V.lite) G.sparks(g, bx, by, e, i + 11, SB.y, { n: 7, r: 22, up: 0.8, len: 6 }); }
  }
} });
// 남아 타는 작은 불 (바닥의 그을음 위에)
X.kind('sb_burn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, i, tt, a, px, py;
  for (i = 0; i < P.length; i++) { tt = t - i * p.step - p.fly; if (tt < 0) continue; a = u01(tt * 6) * u01((p.dur - t) / 0.9); px = tx(P[i][0]); py = tx(P[i][1]);
    G.soft(g, px, py + 5, 13, '#120402', 0.6 * a, 0.55); G.fire(g, px, py + 7, 13, 12 + 5 * hs(i, 3), tm * 2, i + 2, 0.7 * a); if (!V.lite) G.embers(g, px, py + 6, 16, 26, tm * 1.5, i + 9, SB.y, 3, a); }
} });
// 한 번 더 할퀸다: 엇갈린 큰 발톱과 솟는 불
X.kind('sb_rake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var e = f, py = y - 8;
  sbClaw(G, g, x, py, 0.9, 22, u01(f / 0.6), 1); sbClaw(G, g, x, py, -0.9 + PI, 22, u01((f - 0.08) / 0.6), -1);
  if (f < 0.2) G.glow(g, x, py, 26, SB.w, (1 - f / 0.2) * 0.8);
  G.pillar(g, x, y + 5, 7 * (1 - e) + 2, (p.big ? 110 : 60) * G.back(f / 0.2), SB.o, (1 - e) * 0.85); G.ring(g, x, y + 5, 8 + (p.big ? 46 : 30) * out(e), SB.o, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1 });
  G.fire(g, x, y + 7, 24, 26 * sin(PI * u01(f * 1.2)), (V.calmN ? 0 : time) * 2, 5, 0.9 * (1 - f));
  if (!V.lite) { G.sparks(g, x, py, e, 21, SB.y, { n: 12, r: 40, up: 1, len: 7 }); G.debris(g, x, y + 4, e, 23, SB.d, { n: 5, r: 24, h: 16, s: 2.2 }); }
} });
// 불의 용: 지나온 길을 머리부터 되짚는다. 불꽃 비늘 세 겹과 뿔 달린 머리, 지나간 자리에 불씨
X.kind('sb_dragon', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, pts = p.pts, n = pts.length; if (!G || n < 2) return; var a = fade(f, 0.08, 0.2), head = Math.min(n - 1, f * 1.25 * (n - 1)), tm = V.calmN ? 0 : time, i, S2 = [], q, j, k, A2, B2, w;
  for (i = 0; i <= (V.lite ? 12 : 20); i++) { q = head - i * 0.11; if (q < 0) break; j = Math.min(n - 2, Math.floor(q)); k = q - j; A2 = pts[n - 1 - j]; B2 = pts[Math.max(0, n - 2 - j)]; S2.push([tx(A2[0] + (B2[0] - A2[0]) * k), tx(A2[1] + (B2[1] - A2[1]) * k) - 14 - sin(q * 2.4 + tm * 6) * 5]); }
  if (!S2.length) return;
  g.save(); g.globalAlpha *= a;
  for (i = S2.length - 1; i >= 1; i--) { w = 10.5 - i * 0.4; G.glow(g, S2[i][0], S2[i][1], w * 2.2, SB.r, 0.3); }
  for (i = S2.length - 1; i >= 1; i--) { w = 10.5 - i * 0.4; g.fillStyle = SB.r; g.beginPath(); ell(g, S2[i][0], S2[i][1], w + 1, (w + 1) * 0.82, 0, 0, PI * 2); g.fill(); g.fillStyle = i % 2 ? SB.o : '#ff9a3a'; g.beginPath(); ell(g, S2[i][0], S2[i][1], w, w * 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = SB.y; g.beginPath(); ell(g, S2[i][0], S2[i][1] + w * 0.2, w * 0.55, w * 0.36, 0, 0, PI * 2); g.fill();
    if (i % 2 === 0) { g.fillStyle = SB.y; g.beginPath(); g.moveTo(S2[i][0] - 2.4, S2[i][1] - w * 0.7); g.lineTo(S2[i][0] + sin(tm * 9 + i) * 2, S2[i][1] - w * 0.7 - 6); g.lineTo(S2[i][0] + 2.4, S2[i][1] - w * 0.7); g.fill(); } }
  var hx = S2[0][0], hy = S2[0][1], an = S2.length > 1 ? atan2(hy - S2[1][1], hx - S2[1][0]) : 0;
  g.save(); g.translate(hx, hy); g.rotate(an); g.scale(1.4, 1.4); g.fillStyle = SB.r; g.beginPath(); g.moveTo(-8, -7); g.lineTo(5, -7.6); g.lineTo(15, -2); g.lineTo(7, 1.6); g.lineTo(14, 5); g.lineTo(3, 7.6); g.lineTo(-8, 7); g.fill();
  g.fillStyle = SB.o; g.beginPath(); g.moveTo(-7, -5.6); g.lineTo(4, -6.2); g.lineTo(12.6, -2); g.lineTo(4, 0.6); g.lineTo(-7, 0.6); g.fill(); g.fillStyle = SB.y; g.beginPath(); g.moveTo(-6, 2.4); g.lineTo(4, 3); g.lineTo(10.6, 4.6); g.lineTo(2, 6); g.lineTo(-6, 5.4); g.fill();
  g.fillStyle = SB.y; g.beginPath(); g.moveTo(-4, -6.4); g.lineTo(-13, -15); g.lineTo(-1.6, -7); g.fill(); g.beginPath(); g.moveTo(1, -6.8); g.lineTo(-4, -16); g.lineTo(3.4, -7); g.fill(); g.fillStyle = SB.w; g.fillRect(3.6, -5, 2.4, 1.8); g.restore();
  G.glow(g, hx, hy, 12, SB.y, 0.7); G.fire(g, hx + cos(an) * 14, hy + sin(an) * 14 + 5, 10, 12, tm * 2, 3, 0.8);
  if (!V.lite) G.sparks(g, hx, hy, (f * 6) % 1, 3 + Math.floor(f * 6), SB.y, { n: 5, r: 14, up: 0.6, len: 5 });
  g.restore();
} });
// 넷째 손질 (본보기와 한 장에 놓고 다시 매긴 뒤 · 붓은 K.G): 손끝에서 굵은 불줄기가 뻗어 큰 발톱 셋이 첫 적을 긋고, 불이 튄 길과 둘레의 땅이 그을려 끝까지 탄다.
//   한 번 더 할퀸 자리에는 세 줄 발톱 자국이 벌겋게 박혔다가 검게 식는다.
X.kind('a3sb_jet', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, x0 = x + p.s * 8, y0 = y - 9, x1 = tx(p.tx), y1 = tx(p.ty) - 8, q = V.calmN ? 1 : out(u01(t / 0.12)), al = 1 - u01((t - 0.2) / (p.dur - 0.2)), tl = u01((t - 0.16) / 0.3);
  var ax = x0 + (x1 - x0) * tl, ay = y0 + (y1 - y0) * tl, hx = x0 + (x1 - x0) * q, hy = y0 + (y1 - y0) * q, an = atan2(y1 - y0, x1 - x0), i, k, tm = V.calmN ? 0 : time;
  G.streak(g, ax, ay, hx, hy, 15 * al + 2, SB.r, 0.75 * al); G.streak(g, ax, ay, hx, hy, 9 * al + 1, SB.o, 0.95 * al); G.streak(g, ax, ay, hx, hy, 3.4 * al + 0.6, SB.w, al);
  if (!V.lite) for (i = 0; i < 4; i++) { k = tl + (q - tl) * (i + 0.5) / 4; G.fire(g, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + 6, 12, 14 + 6 * hs(i, 2), tm * 2.4, i + 4, 0.8 * al); }
  if (q >= 1 && t < 0.55) { k = u01((t - 0.12) / 0.43); sbClaw(G, g, x1, y1, an + 0.9 * (p.s < 0 ? -1 : 1), p.big ? 44 : 38, k, p.s < 0 ? -1 : 1); if (k < 0.35) G.glow(g, x1, y1, 30, SB.w, (1 - k / 0.35) * 0.6); }
} });
X.kind('a3sb_path', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.ref && p.ref.pts; if (!G || !P) return; var t = f * p.dur, al = u01(t * 5) * u01((p.dur - t) / 0.9), hot = 1 - u01(t / 2.2), tm = V.calmN ? 0 : time, R = p.big ? 60 : 48, i, j, tt, x0, y0, x1, y1, a, k;
  y += 4; G.soft(g, x, y, R, '#120402', 0.7 * al, 0.55); G.soft(g, x, y, R * 0.55, '#070201', 0.55 * al, 0.55);
  for (i = 0; i < P.length - 1; i++) { tt = u01((t - i * p.step) / p.fly); if (tt <= 0) break; x0 = tx(P[i][0]); y0 = tx(P[i][1]) + 4; x1 = x0 + (tx(P[i + 1][0]) - x0) * tt; y1 = y0 + (tx(P[i + 1][1]) + 4 - y0) * tt;
    for (j = 1; j <= 2; j++) G.soft(g, x0 + (x1 - x0) * j / 3, y0 + (y1 - y0) * j / 3, 9, '#0c0301', 0.5 * al * tt, 0.5);
    if (hot > 0) G.streak(g, x0, y0, x1, y1, 0.5 + 1.8 * hot, SB.o, hot * 0.85 * al); }
  // 그을린 땅의 벌건 금과 군데군데 남은 불씨
  G.crack(g, x, y, R * 0.9, 41, 0.7 * al, '#0a0301'); if (hot > 0) G.crack(g, x, y, R * 0.9, 41, hot * 0.9 * al, SB.o);
  for (i = 0; i < 5; i++) { a = i * 1.26 + 0.3; k = 0.4 + 0.5 * hs(i, 6); G.glow(g, x + cos(a) * R * k, y + sin(a) * R * k * 0.55, 5 + 2 * sin(tm * 5 + i), SB.o, 0.55 * al * (0.4 + 0.6 * hot), 0.6); }
  if (!V.lite) G.embers(g, x, y - 4, R * 1.8, 50, tm * 1.3, 37, SB.y, p.big ? 12 : 8, al * (0.35 + 0.65 * hot));
} });
X.kind('a3sb_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, q = V.calmN ? 1 : out(u01(t / 0.14)), al = u01((p.dur - t) / 0.8), hot = 1 - u01(t / 2.4), L2 = (p.big ? 92 : 74) * q, m, i, a, ca, sa, ox, oy, x0, y0, x1, y1, w;
  y += 4;
  for (m = 0; m < (p.big ? 2 : 1); m++) { a = m ? PI - 0.55 : 0.55; ca = cos(a); sa = sin(a) * 0.6;
    for (i = -1; i <= 1; i++) { ox = -sin(a) * i * 11; oy = cos(a) * i * 7; w = i ? 3.6 : 4.8; x0 = x + ox - ca * L2 * 0.5; y0 = y + oy - sa * L2 * 0.5; x1 = x + ox + ca * L2 * (i ? 0.42 : 0.5); y1 = y + oy + sa * L2 * (i ? 0.42 : 0.5);
      g.save(); g.globalAlpha *= 0.85 * al; g.fillStyle = '#0a0301'; g.beginPath(); g.moveTo(x0, y0); g.lineTo((x0 + x1) / 2 + sa * w, (y0 + y1) / 2 - ca * w * 0.6); g.lineTo(x1, y1); g.lineTo((x0 + x1) / 2 - sa * w, (y0 + y1) / 2 + ca * w * 0.6); g.fill(); g.restore();
      if (hot > 0) { G.streak(g, x0, y0, x1, y1, 0.6 + 1.5 * hot, SB.o, u01(hot * 1.6) * al); } } }
  if (hot > 0) G.glow(g, x, y, (p.big ? 40 : 30), SB.o, hot * 0.6 * al, 0.55);
} });
// 용의 발톱이 할퀸 땅 (한 번 구워 둔다 · 오른쪽 아래로 쓸린다): 굵게 휜 골 셋에 녹은 불이 고였다
function sbGash(hot) {
  return bake('sb_gash' + hot, 220, 150, 110, 75, function (q) { var i, m, n = 26; for (m = -1; m <= 1; m++) { var L = [], Rr = []; for (i = 0; i <= n; i++) { var u = i / n, X0 = -96 + 190 * u, Y0 = m * (27 - 7 * u) - 20 * sin(PI * u) + 10, w = (m ? 7.4 : 9.6) * Math.pow(sin(PI * Math.pow(u, 0.62)), 0.85); L.push([X0, Y0 - w]); Rr.push([X0, Y0 + w]); L[i].w = w; } function sh(k, j) { q.beginPath(); for (i = 0; i <= n; i++) q.lineTo(L[i][0], (L[i][1] + Rr[i][1]) / 2 - L[i].w * k + (hs(i, m + 3) - 0.5) * j); for (i = n; i >= 0; i--) q.lineTo(L[i][0], (L[i][1] + Rr[i][1]) / 2 + L[i].w * k + (hs(i, m + 6) - 0.5) * j); q.closePath(); q.fill(); } if (!hot) { q.fillStyle = '#1a080480'; sh(2.1, 5); q.fillStyle = '#5a3422'; sh(1.6, 4); q.fillStyle = '#9a6640'; sh(1.36, 3); q.fillStyle = '#1a0806'; sh(1, 1); } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#ff5a14'; q.shadowBlur = 15; q.fillStyle = '#ff4a10'; sh(0.9, 1); q.shadowBlur = 3; q.fillStyle = '#ffa42a'; sh(0.58, 1.4); q.fillStyle = '#fff4b8'; sh(0.24, 1); } } });
}
function sbTalon() {      // 불로 된 용의 앞발 (발바닥이 원점, 발톱이 아래로): 비늘 덮인 세 발가락과 희게 단 발톱
  return bake('sb_talon', 170, 206, 85, 104, function (q) { var i, gr; q.shadowColor = '#ff6a1a'; q.shadowBlur = 15; function toe(x, rot, L, m) { q.save(); q.translate(x, 0); q.rotate(rot); q.beginPath(); q.moveTo(-12 - m, -12); q.bezierCurveTo(-17 - m, 12, -15 - m, 26, -10 - m, L); q.lineTo(9 + m, L - 2); q.bezierCurveTo(16 + m, 24, 15 + m, 8, 12 + m, -12); q.closePath(); q.fill(); q.restore(); } function claw(x, rot, L, m) { q.save(); q.translate(x, 0); q.rotate(rot); q.beginPath(); q.moveTo(-8 - m, L - 6); q.bezierCurveTo(-15 - m, L + 18, -8 - m, L + 40, 12, L + 54 + m * 2); q.bezierCurveTo(3 + m, L + 36, 6 + m, L + 14, 9 + m, L - 7); q.closePath(); q.fill(); q.restore(); } var T = [[-27, 0.34, 34], [0, 0, 42], [27, -0.34, 34]]; q.fillStyle = '#5a0c04'; q.beginPath(); q.moveTo(-26, 4); q.quadraticCurveTo(-34, -40, -22, -96); q.lineTo(22, -96); q.quadraticCurveTo(34, -40, 26, 4); q.fill(); T.forEach(function (t) { toe(t[0], t[1], t[2], 1.5); claw(t[0], t[1], t[2], 1.5); }); q.shadowBlur = 0; gr = q.createLinearGradient(0, -96, 0, 8); gr.addColorStop(0, 'rgba(255,90,20,0)'); gr.addColorStop(0.35, '#a81c08'); gr.addColorStop(1, '#e8480e'); q.globalCompositeOperation = 'source-over'; q.fillStyle = gr; q.beginPath(); q.moveTo(-24, 4); q.quadraticCurveTo(-32, -40, -20, -96); q.lineTo(20, -96); q.quadraticCurveTo(32, -40, 24, 4); q.fill(); T.forEach(function (t) { gr = q.createLinearGradient(0, -10, 0, 44); gr.addColorStop(0, '#e8480e'); gr.addColorStop(0.6, '#ff7a1c'); gr.addColorStop(1, '#a8200a'); q.fillStyle = gr; toe(t[0], t[1], t[2], 0); gr = q.createLinearGradient(0, 34, 0, 84); gr.addColorStop(0, '#7a1606'); gr.addColorStop(0.3, '#ff9a2a'); gr.addColorStop(0.65, '#fff0b0'); gr.addColorStop(1, '#ffffff'); q.fillStyle = gr; claw(t[0], t[1], t[2], 0); }); q.strokeStyle = '#ffa03a'; q.lineWidth = 1.2; for (i = 0; i < 24; i++) { var cx = -30 + (i % 6) * 12 + (Math.floor(i / 6) % 2) * 6 - 3, cy = -34 + Math.floor(i / 6) * 13; q.globalAlpha = 0.75; q.beginPath(); q.arc(cx, cy, 6.4, 0.2, PI - 0.2); q.stroke(); } });
}
X.kind('a3sb_talon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), HIT = 0.24, u = t - HIT, hot = 1 - u01((u - 1.1) / 2.5), k = V.calmN ? 1 : u01(u / 0.14), s = p.s, sc = p.big ? 1.04 : 0.9, i, e, a, q; y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, 112 * sc, '#140603', 0.6 * al, 0.62); g.save(); g.translate(x, y); g.scale(s * sc, sc); g.beginPath(); g.rect(-110, -75, 220 * k, 150); g.clip(); put(g, sbGash(0), 0, 0, 1, 1, al); put(g, sbGash(1), 0, 0, 1, 1, al * (0.22 + 0.78 * hot) * (0.88 + 0.12 * sin(tm * 7)), 1); g.restore(); for (i = 0; i < (V.lite ? 5 : 9); i++) { a = -84 + i * 21; if (a > -110 + 220 * k) break; G.fire(g, x + s * a * sc, y + ((i % 3 - 1) * 24 - 16 * sin(PI * (a + 96) / 190) + 12) * sc, 14, (14 + 22 * hot * (0.6 + 0.6 * hs(i, 3))) * (i % 3 === 2 ? 0.7 : 1), tm, i, al * (0.3 + 0.7 * hot)); } if (!V.lite) G.embers(g, x, y, 170, 110, tm * 1.1, 6, SB.y, 15, al); return; }
  if (V.calmN) return; q = u < 0 ? Math.pow(t / HIT, 1.8) : 1; e = u > 0 ? G.out(u01(u / 0.3)) : 0; a = u01(t / 0.08) * (1 - u01((u - 0.3) / 0.3)); var px = x - s * (118 - 40 * q) + s * 176 * e, py = y - 60 - 190 * (1 - q) - 22 * sin(PI * e) + 8 * e; if (a > 0) { for (i = -1; i <= 1; i++) G.streak(g, px - s * (60 + 60 * e) + i * 26, py - 130 + 100 * e, px + i * 26 * (1 - 0.3 * e), py + 40, 13, i ? SB.o : SB.y, 0.6 * a); g.save(); g.translate(px, py); g.scale(s, 1); g.rotate(-0.55 + 1.05 * e - 0.25 * (1 - q)); put(g, sbTalon(), 0, 0, sc * 0.92, sc * 0.92, a); g.restore(); G.glow(g, px, py + 30, 90, SB.o, 0.5 * a); }      // 하늘에서 내려온 용의 발이 땅을 쓸며 할퀸다
  if (u > 0) { e = u01(u / 0.55); G.ring(g, x, y, 14 + 116 * G.out(e), SB.y, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); for (i = 0; i < 9; i++) { q = (u - 0.03 * i) / 0.75; if (q > 0 && q < 1) G.fire(g, x + s * (-88 + i * 22) * sc, y + (i % 3 - 1) * 16, 30, 104 * sc * sin(PI * Math.pow(q, 0.6)) * (0.7 + 0.5 * hs(i, 4)), t, i + 2, 1 - q * q); } if (!V.lite) { G.sparks(g, x, y - 10, e, 8, SB.w, { n: 20, r: 120, up: 0.9, len: 10, w: 1.6 }); G.debris(g, x, y, u01(u / 1.1), 6, '#7a4a30', { n: 12, r: 90, h: 76, s: 4.2, dark: '#1e0a06' }); } }      // 할퀸 줄을 따라 치솟는 불
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('sabo', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('sabo', big, { motion: big ? '튀던 불이 용이 되어 길을 되짚기' : '불꽃 발톱이 적에서 적으로 튀기',
    cast: function (c) { con(c); c.dim(Z + 2.2).castPose(SB.o).sfx('fire'); c._path = []; c.fx('sb_hand', { x: c.ux, y: c.uy, s: c.dx < 0 ? -1 : 1, dur: B[0] + 0.05 }); K.G.buzz(c, [14, 40, 14]); },
    beat: function (c, i, L) {
      if (!i) { var ids = c.ids || [], P = [[c.ux, c.uy]];
        ids.forEach(function (id) { var q = c.pos(id); if (!q) return; c._path.push(q); P.push(q); });
        if (P.length > 1) { c.sbC = c.fx('sb_chain', { x: P[1][0], y: P[1][1], pts: P, step: 0.09, fly: 0.16, dur: 1.2 }); c.sbB = c.fx('sb_burn', { x: P[1][0], y: P[1][1], pts: P.slice(1), step: 0.09, fly: 0.16, dur: Z - B[0] + 2.0 });
          c.fx('a3sb_path', { x: P[1][0], y: P[1][1], ref: c.sbC, step: 0.09, fly: 0.16, big: big, dur: Z - B[0] + 2.9 }); c.fx('a3sb_jet', { x: c.ux, y: c.uy, tx: P[1][0], ty: P[1][1], s: c.dx < 0 ? -1 : 1, big: big, dur: 0.6 }); }
        c.sfx('slash').shake(0.14).light(c.cx, c.cy, 36, SB.o, 0.6, 0.3); K.G.buzz(c, [20, 50, 20, 50, 20]); return; }
      var q0 = c._path[0] || [c.cx, c.cy];
      if (big && c._path.length > 1) { c.fx('sb_dragon', { x: q0[0], y: q0[1], pts: c._path.slice(), dur: 0.9 }); c.at(0.62, function (c2) { c2.fx('sb_rake', { x: q0[0], y: q0[1], big: 1, dur: 0.8 }); c2.fx('a3sb_talon', { x: q0[0], y: q0[1], s: c.dx < 0 ? -1 : 1, big: 1, dur: 4.6 }); c2.fx('a3sb_talon', { x: q0[0], y: q0[1], L: 1, up: 1, s: c.dx < 0 ? -1 : 1, big: 1, dur: 1.5 }); c2.at(0.24, function (c3) { c3.boom('slam').shake(0.38).stop(0.05); K.G.buzz(c3, [80, 30, 130]); }); c2.boom('boom').shake(0.3).flash(SB.w, 0.07); K.G.buzz(c2, [60, 30, 120]); }); }
      else { c.fx('sb_rake', { x: q0[0], y: q0[1], big: big, dur: 0.7 }); c.fx('a3sb_talon', { x: q0[0], y: q0[1], s: c.dx < 0 ? -1 : 1, dur: 4.6 }); c.fx('a3sb_talon', { x: q0[0], y: q0[1], L: 1, up: 1, s: c.dx < 0 ? -1 : 1, dur: 1.5 }); c.at(0.24, function (c3) { c3.boom('slam').shake(0.36).stop(0.05); K.G.buzz(c3, [80, 30, 130]); }); }
      c.hits(function (x, y) { c.burst(x, y, [SB.o, SB.y, SB.d], c.lite ? 3 : 6, { spd: 60, up: 50, life: 0.5 }); }, 6); c.boom(big ? 'boom' : 'hit').sfx('fire').shake(big ? 0.28 : 0.22).stop(0.05).light(q0[0], q0[1], 40, SB.o, 0.7, 0.4); K.G.buzz(c, [70, 40, 130]);
    },
    chain: function (c, a, b) { if (c.i !== 0) return; c._path.push(b); if (c.sbC) c.sbC.pts.push(b); if (c.sbB) c.sbB.pts.push(b); } });      // 옮겨 간 적은 박자 뒤에 하나씩 알려 온다: 같은 조각의 길에 이어 붙인다
});

// ── 우솝 (셋째 손질에서 다시 그림 · 붓은 K.G): 나무 새총을 끝까지 당겨 별 모양 씨앗 셋을 높이 쏜다. 겨눈 자리에는 떨어질 곳 셋이 먼저 빛난다.
//   떨어지면 큰 초록 별이 번쩍 터지고 흙이 튀며, 굵은 덩굴이 훅 솟아 잎을 펴고 꽃봉오리가 벌어진다 (각성은 불씨 씨앗, 솟는 불의 새 그림자, 불꽃 꽃잎).
//   흙무더기와 꽃가루, 잎이 천천히 남는다. 포탑은 소환수 그림 그대로. 박자와 숫자는 그대로 ──
var USP = [[-0.8, 0.4], [0, -0.6], [0.8, 0.4]];
function usStar(g, x, y, r, rot, col, a) {      // 다섯 갈래 별: 바깥 번짐 · 제 빛깔 · 흰 심 (더하는 겹)
  if (!(a > 0) || !(r > 0.3)) return; var G = K.G, k, i, an, q;
  G.glow(g, x, y, r * 1.9, col, 0.5 * a); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); g.rotate(rot);
  for (k = 0; k < 2; k++) { q = k ? 0.55 : 1; g.fillStyle = k ? '#ffffff' : col; g.globalAlpha *= k ? 1 : Math.min(1, a); g.beginPath(); for (i = 0; i < 10; i++) { an = i * PI / 5 - PI / 2; g[i ? 'lineTo' : 'moveTo'](cos(an) * r * q * (i % 2 ? 0.45 : 1), sin(an) * r * q * (i % 2 ? 0.45 : 1)); } g.closePath(); g.fill(); }
  g.restore();
}
function usLeaf(g, x, y, ang, s, C) {      // 잎 하나: 어두운 테 · 잎빛 · 밝은 잎맥
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s);
  g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(3.4, -4, 9, 0); g.quadraticCurveTo(3.4, 4, 0, 0); g.fill(); g.fillStyle = C[1]; g.beginPath(); g.moveTo(0.8, 0); g.quadraticCurveTo(3.6, -3, 8, 0); g.quadraticCurveTo(3.6, 3, 0.8, 0); g.fill();
  g.fillStyle = C[2]; g.beginPath(); g.moveTo(1, -0.2); g.quadraticCurveTo(4, -1.8, 7, -0.2); g.lineTo(7, 0.2); g.lineTo(1, 0.3); g.fill(); g.restore();
}
X.kind('us_sling', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 새총: 나무 가지(어두운 테 · 나무빛 · 밝은 결)와 끝까지 당겨지는 고무줄, 줄 끝의 별 씨앗. 겨눈 자리에는 떨어질 곳 셋
  var G = K.G; if (!G) return; var a = fade(f, 0.08, 0.25), el = f * p.dur, pull = el < p.go ? G.io(el / p.go) : Math.max(0, 1 - (el - p.go) / 0.05), s = p.dir, bx = x + s * 8, by = y - 9, px = bx - s * 13 * pull, py = by - 6 + 4 * pull, k, q, tm = V.calmN ? 0 : time;
  g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  G.pool(g, x, y + 4, 18 + 6 * pull, p.c, 0.45);
  for (k = 0; k < 3; k++) { q = [tx(p.qx + USP[k][0]), tx(p.qy + USP[k][1]) + 5]; G.ring(g, q[0], q[1], 9 - 3 * pull, p.c, 0.35 + 0.45 * pull, { w: 1 }); G.glow(g, q[0], q[1], 5 + 2 * sin(tm * 8 + k), p.c, 0.4 + 0.3 * pull, 0.5); }
  [['#1c1208', 5], ['#7a4a22', 3.2], ['#b8824a', 1.1]].forEach(function (q2, i) { g.strokeStyle = q2[0]; g.lineWidth = q2[1]; g.beginPath(); g.moveTo(bx - (i === 2 ? 0.8 : 0), by + 11); g.lineTo(bx - (i === 2 ? 0.8 : 0), by); g.lineTo(bx - 5 - (i === 2 ? 0.6 : 0), by - 10); g.moveTo(bx, by); g.lineTo(bx + 5 - (i === 2 ? 0.6 : 0), by - 10); g.stroke(); });
  g.fillStyle = '#3a2410'; g.fillRect(bx - 2.4, by + 4, 4.8, 1.4); g.fillRect(bx - 2.4, by + 7, 4.8, 1.4);      // 손잡이에 감은 끈
  g.strokeStyle = '#1c1208'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(bx - 5, by - 10); g.lineTo(px, py); g.lineTo(bx + 5, by - 10); g.stroke(); g.strokeStyle = '#efe6c8'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(bx - 5, by - 10); g.lineTo(px, py); g.lineTo(bx + 5, by - 10); g.stroke();
  if (el < p.go) { usStar(g, px, py, 3 + 2.4 * pull, tm * 3, p.c, 1); for (k = 0; k < (V.lite ? 3 : 7); k++) { q = (el * (1.6 + hs(k, 7)) + hs(k, 8)) % 1; var an = hs(k, 6) * PI * 2; G.streak(g, px + cos(an) * (8 + 22 * (1 - q)), py + sin(an) * (8 + 22 * (1 - q)), px + cos(an) * (4 + 16 * (1 - q)), py + sin(an) * (4 + 16 * (1 - q)), 0.8, '#ffffff', 0.8 * sin(PI * q) * pull); } }
  else if (el < p.go + 0.18) { G.flare(g, bx, by - 7, 14 * (1 - (el - p.go) / 0.18) + 2, '#ffffff', 1 - (el - p.go) / 0.18, 0.4); G.ring(g, bx, by - 7, 4 + 18 * (el - p.go) / 0.18, p.c, 1 - (el - p.go) / 0.18, { w: 1.2, sq: 1, core: false }); }
  g.restore();
} });
X.kind('us_seed', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 별 씨앗 셋이 높이 솟았다 떨어진다 (한 조각이 모두): 도는 별, 반짝이는 꼬리, 땅의 그림자
  var G = K.G; if (!G) return; var t = f * p.dur, k, tt, q, q0, x1, y1, cx, cy, ax, ay;
  for (k = 0; k < 3; k++) { tt = t - k * 0.04; if (tt < 0 || tt > p.fly) continue; q = tt / p.fly; q0 = Math.max(0, q - 0.25); x1 = tx(p.qx + USP[k][0]); y1 = tx(p.qy + USP[k][1]);
    cx = x + (x1 - x) * q; cy = y - 8 + (y1 - y + 8) * q - sin(q * PI) * (34 + k * 6); ax = x + (x1 - x) * q0; ay = y - 8 + (y1 - y + 8) * q0 - sin(q0 * PI) * (34 + k * 6);
    G.shadow(g, x + (x1 - x) * q, y + (y1 - y) * q + 2, 4, 0.25); G.streak(g, ax, ay, cx, cy, 2.4, p.c, 0.9); if (!V.lite) G.sparks(g, ax, ay, (t * 6) % 1, k + Math.floor(t * 6), '#ffffff', { n: 3, r: 7, up: 0.1, len: 3, w: 0.8 });
    if (p.big) G.glow(g, ax, ay, 5, '#ffd27a', 0.6); usStar(g, cx, cy, 4.4, t * 26 + k, p.c, 1); }
} });
X.kind('us_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떨어진 자리: 번쩍이는 큰 별, 튀는 흙, 훅 솟는 굵은 덩굴과 잎, 벌어지는 꽃봉오리, 남는 흙무더기와 꽃가루
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.5), gr = G.back(u01(t / 0.38)) * (1 - 0.35 * u01((t - 0.9) / 0.9)), a = u01((p.dur - t) / 0.8), k, px, py, i, q, u, an, vx, vy, w, P, big = p.big;
  var C = big ? ['#ff6a2a', '#ffb03a', '#ffe36a'] : ['#58c04a', '#9be07a', '#ffb0c8'], ST = big ? ['#5a1c0c', '#c8502a', '#ff9a5a'] : ['#143a14', '#3f9a3a', '#9be07a'], LF = big ? ['#5a1c0c', '#e8642a', '#ffd27a'] : ['#143a14', '#58c04a', '#c8f0a0'], mx = tx(p.qx), my = tx(p.qy);
  g.save(); g.globalAlpha *= a;
  G.soft(g, mx, my + 5, 34, '#120c06', 0.55, 0.6);
  if (t < 0.5) { usStar(g, mx, my - 8, 10 + 22 * out(e), 0.2 + e * 0.6, C[0], (1 - e) * (1 - e) * 0.6); if (!V.lite) G.lines(g, mx, my - 8, 22 + 20 * e, 34 + 44 * e, 10, 5, C[2], (1 - e) * 0.5); G.ring(g, mx, my + 5, 8 + 40 * out(e), C[1], (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); if (t < 0.1) G.glow(g, mx, my - 6, 44, '#ffffff', (1 - t / 0.1) * 0.5); }
  for (k = 0; k < 3; k++) { px = tx(p.qx + USP[k][0]); py = tx(p.qy + USP[k][1]) + 5;
    g.fillStyle = '#2a1c0e'; g.beginPath(); g.ellipse(px, py + 1, 8.4, 3.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#5a4028'; g.beginPath(); g.ellipse(px, py, 7, 2.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a6a44'; g.beginPath(); g.ellipse(px - 1.6, py - 0.8, 3.4, 1.2, 0, 0, PI * 2); g.fill();      // 흙무더기
    G.pool(g, px, py - 2, 14, C[0], 0.45 * (1 - e * 0.5));
    if (t < 0.5) { usStar(g, px, py - 6, 4 + 8 * out(e), k + e, C[1], (1 - e) * 0.8); if (!V.lite) { G.debris(g, px, py, e, k + 3, '#5a4028', { n: 6, r: 18, h: 18, s: 2.2 }); G.sparks(g, px, py - 2, e, k + 7, C[2], { n: 6, r: 18, up: 1, len: 5 }); } }
    for (i = 0; i < 2; i++) {      // 굵은 덩굴 두 가닥: 밑동이 굵고 끝이 말린다 (어두운 테 · 줄기빛 · 밝은 결)
      P = []; for (q = 0; q <= 12; q++) { u = q / 12 * u01(gr); an = u * 4.6 * (i ? -1 : 1) + k + sin(tm * 2 + k + i) * 0.15 * u; P.push([px + sin(an) * (7 - 4 * u) * (i ? -1 : 1) + (i ? 4 : -4) * (1 - u * 0.5), py - u * 26 * gr]); }
      g.lineCap = 'round'; g.lineJoin = 'round'; [[ST[0], 4.2], [ST[1], 2.6], [ST[2], 0.8]].forEach(function (L, j) { for (q = 1; q < P.length; q++) { w = L[1] * (1 - 0.55 * q / P.length); g.strokeStyle = L[0]; g.lineWidth = w; g.beginPath(); g.moveTo(P[q - 1][0] - (j === 2 ? 0.6 : 0), P[q - 1][1]); g.lineTo(P[q][0] - (j === 2 ? 0.6 : 0), P[q][1]); g.stroke(); } });
      if (gr > 0.4) { usLeaf(g, P[5][0], P[5][1], (i ? PI + 0.5 : -0.5) + sin(tm * 3 + k) * 0.15, u01(gr) * 0.9, LF); usLeaf(g, P[9][0], P[9][1], (i ? -0.7 : PI + 0.7), u01(gr) * 0.7, LF); }
      vx = P[12][0]; vy = P[12][1]; w = u01((t - 0.3) / 0.3);      // 줄기 끝의 꽃봉오리가 벌어진다
      g.fillStyle = ST[0]; g.beginPath(); g.arc(vx, vy, 3.4, 0, PI * 2); g.fill(); for (q = 0; q < 5; q++) { an = q / 5 * PI * 2 + k; g.fillStyle = C[2]; g.beginPath(); g.ellipse(vx + cos(an) * 2.6 * w, vy + sin(an) * 2.6 * w, 2.4 * (0.4 + 0.6 * w), 1.5, an, 0, PI * 2); g.fill(); } g.fillStyle = big ? '#fff2a8' : '#ffe36a'; g.beginPath(); g.arc(vx, vy, 1.5, 0, PI * 2); g.fill();
    }
    if (big) G.fire(g, px, py + 1, 12, 13 * sin(PI * u01(t / 1.2)), tm * 2, k + 2, 0.8); }
  if (big && t < 0.9) { q = u01(t / 0.9); py = my - 10 - 44 * out(q); w = sin(tm * 14) * 0.25;      // 솟는 불의 새 그림자: 불꽃 두 갈래가 날개처럼 벌어진다
    G.glow(g, mx, py, 22, '#ff6a2a', 0.5 * (1 - q)); for (i = -1; i <= 1; i += 2) { G.streak(g, mx + i * 22, py - 6 - w * 10, mx, py, 4.4, '#ff6a2a', 1 - q); G.streak(g, mx + i * 15, py + 6, mx, py, 3, '#ffb03a', 1 - q); } G.streak(g, mx, py + 18, mx, py - 8, 3.4, '#ffe36a', 1 - q); G.orb(g, mx, py - 9, 2.6, '#ffe36a', 1 - q); }
  if (!V.lite) { G.embers(g, mx, my + 8, 64, 44, tm * 0.9, 9, C[2], 9, u01(t * 3)); G.drift(g, mx, my + 4, 70, 50, tm, 5, [C[1], C[2], C[0]], 7, u01(t * 4), { s: 3, fall: 0.32, sway: 7 }); }
  g.restore();
} });
// 다음 바퀴에서 더함: 떨어진 자리에서 굵은 덩굴이 사방으로 땅을 기어 덮고 (잎과 작은 꽃), 한가운데에 큰 꽃 한 송이가 솟아 벌어져 끝까지 남는다. 각성은 붉은 덩굴과 덩굴 끝의 불
X.kind('a3us_garden', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t / 0.1) * u01((p.dur - t) / 0.8), tm = V.calmN ? 0 : time, big = p.big, i, q, u, an, r, gw, Ln, P, k, n = V.lite ? 6 : 9,
    ST = big ? ['#4a160a', '#c8502a'] : ['#123612', '#3f9a3a'], LF = big ? ['#5a1c0c', '#e8642a', '#ffd27a'] : ['#143a14', '#58c04a', '#c8f0a0'], PT = big ? '#ffb03a' : '#ffb0c8', CT = big ? '#fff2a8' : '#ffe36a';
  g.save(); g.translate(x, y + 5); var A = g.globalAlpha; g.globalAlpha = A * a;
  G.soft(g, 0, 0, 84 * out(u01(t / 0.5)), '#0e1a08', 0.66, 0.55);
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < n; i++) { gw = out(u01((t - 0.12 - i * 0.03) / 0.7)); if (gw <= 0) continue; Ln = 54 + 34 * hs(i, 21 + p.sd); an = i / n * PI * 2 + hs(i, 22 + p.sd) * 0.5; P = [];
    for (q = 0; q <= 10; q++) { u = q / 10 * gw; r = u * Ln; k = an + sin(u * 5 + i * 1.3) * 0.32 + sin(tm * 1.5 + i) * 0.04 * u; P.push([cos(k) * r, sin(k) * r * 0.5 - sin(u * PI) * 3]); }
    for (k = 0; k < 2; k++) { g.strokeStyle = ST[k]; g.lineWidth = k ? 2.2 : 4; g.beginPath(); for (q = 0; q < P.length; q++) g[q ? 'lineTo' : 'moveTo'](P[q][0], P[q][1] - k * 0.5); g.stroke(); }
    if (gw > 0.45) usLeaf(g, P[4][0], P[4][1], an + (i % 2 ? 1.2 : -1.2), 0.95 * u01((gw - 0.45) / 0.3), LF);
    if (gw > 0.75) usLeaf(g, P[8][0], P[8][1], an + (i % 2 ? -1.1 : 1.1), 0.8 * u01((gw - 0.75) / 0.25), LF);
    if (gw > 0.9) { k = u01((gw - 0.9) / 0.1) * (0.85 + 0.15 * sin(tm * 3 + i)); u = P[10];      // 덩굴 끝의 작은 꽃
      for (q = 0; q < 5; q++) { r = q / 5 * PI * 2 + i; g.fillStyle = PT; g.beginPath(); g.ellipse(u[0] + cos(r) * 3 * k, u[1] - 2 + sin(r) * 2.2 * k, 2.8 * k, 1.8 * k, r, 0, PI * 2); g.fill(); } g.fillStyle = CT; g.beginPath(); g.arc(u[0], u[1] - 2, 1.6 * k, 0, PI * 2); g.fill();
      if (big) G.fire(g, u[0], u[1] - 1, 7, 9 * (0.7 + 0.3 * sin(tm * 6 + i)), tm * 2, i + 4, a * 0.8); } }
  // 한가운데의 큰 꽃: 굵은 줄기가 솟고 꽃잎 여섯이 벌어진다
  gw = G.back(u01((t - 0.18) / 0.45)); if (gw > 0) { var hh = 42 * gw, sw = sin(tm * 2) * 2.5, op = out(u01((t - 0.5) / 0.4)), hx = sw, hy = -hh;
    for (k = 0; k < 2; k++) { g.strokeStyle = ST[k]; g.lineWidth = k ? 3.4 : 6; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-5, -hh * 0.5, hx, hy); g.stroke(); }
    usLeaf(g, -2, -hh * 0.35, PI + 0.5, 1.5 * u01(gw), LF); usLeaf(g, -1, -hh * 0.6, -0.5, 1.3 * u01(gw), LF);
    if (op > 0) { G.glow(g, hx, hy, 22 * op, PT, 0.35 * a); for (q = 0; q < 6; q++) { r = q / 6 * PI * 2 + 0.3 + sin(tm * 1.2) * 0.08; g.fillStyle = big ? '#c8361c' : '#e86a9a'; g.beginPath(); g.ellipse(hx + cos(r) * 12 * op, hy + sin(r) * 9.5 * op, 10 * op, 5.6 * op, r, 0, PI * 2); g.fill();
        g.fillStyle = PT; g.beginPath(); g.ellipse(hx + cos(r) * 11 * op, hy + sin(r) * 8.8 * op - 0.6, 7.8 * op, 4 * op, r, 0, PI * 2); g.fill(); }
      g.fillStyle = big ? '#7a2a0e' : '#8a5a1a'; g.beginPath(); g.arc(hx, hy, 6.4 * op, 0, PI * 2); g.fill(); g.fillStyle = CT; g.beginPath(); g.arc(hx - 0.8, hy - 0.8, 4.4 * op, 0, PI * 2); g.fill();
      if (t > 0.5 && t < 0.95) G.ring(g, hx, hy, 6 + 30 * (t - 0.5) / 0.45, CT, 1 - (t - 0.5) / 0.45, { w: 1.6 }); }
    else { g.fillStyle = ST[0]; g.beginPath(); g.ellipse(hx, hy, 4.4, 6, 0, 0, PI * 2); g.fill(); g.fillStyle = PT; g.beginPath(); g.ellipse(hx, hy - 1, 2.6, 4.2, 0, 0, PI * 2); g.fill(); } }
  g.restore();
} });
// 집채만 한 덩굴 꽃 (한 번씩 구워 둔다): 줄기와 잎, 이빨 난 입의 위턱과 아래턱
function usStem() {
  return bake('us_stem', 120, 84, 60, 78, function (q) { var i, s, gr; q.strokeStyle = '#0e2410'; q.lineWidth = 17; q.beginPath(); q.moveTo(-6, 0); q.bezierCurveTo(-26, -22, 18, -40, 0, -70); q.stroke(); gr = q.createLinearGradient(-14, 0, 14, 0); gr.addColorStop(0, '#2e7a2a'); gr.addColorStop(0.5, '#8ae05a'); gr.addColorStop(1, '#2a6a26'); q.strokeStyle = gr; q.lineWidth = 13; q.stroke(); q.strokeStyle = '#1e5a1e'; q.lineWidth = 1.6; for (i = 0; i < 7; i++) { q.beginPath(); q.moveTo(-10 + 4 * sin(i), -8 - i * 9); q.lineTo(6 + 4 * sin(i), -11 - i * 9); q.stroke(); } for (i = 0; i < 4; i++) { s = i % 2 ? 1 : -1; q.save(); q.translate(0, -2 - i * 3); q.rotate(s * (0.1 + 0.26 * (i > 1 ? 1 : 0))); q.scale(s, 1); q.fillStyle = '#0e2410'; q.beginPath(); q.moveTo(0, 2); q.bezierCurveTo(18, -26, 42, -20, 57, 1); q.bezierCurveTo(40, 9, 18, 11, 0, 2); q.fill(); gr = q.createLinearGradient(0, -18, 0, 8); gr.addColorStop(0, '#9af06a'); gr.addColorStop(1, '#2a7a2c'); q.fillStyle = gr; q.beginPath(); q.moveTo(1, 1); q.bezierCurveTo(18, -23, 41, -17, 54, 1); q.bezierCurveTo(40, 7, 18, 9, 1, 1); q.fill(); q.strokeStyle = '#1e5a1e'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(3, 0); q.quadraticCurveTo(28, -10, 50, 0); q.stroke(); q.restore(); } });
}
function usJaw(up) {      // 턱 하나 (뒤쪽 이음매가 원점, 오른쪽으로 벌어진다)
  return bake('us_jaw' + up, 92, 62, 14, up ? 50 : 12, function (q) { var s = up ? -1 : 1, i, gr, H = up ? 40 : 27; function b(m) { q.beginPath(); q.moveTo(-8 - m, 0); q.bezierCurveTo(-8 - m, s * (H + m) * 0.9, 20, s * (H + m) * 1.25, 46, s * (H + m) * 0.9); q.bezierCurveTo(64, s * (H + m) * 0.66, 74 + m, s * 12, 72 + m, 0); q.closePath(); } q.fillStyle = '#1e0814'; b(2.2); q.fill(); gr = q.createLinearGradient(0, s * H, 0, 0); gr.addColorStop(0, '#c8f07a'); gr.addColorStop(0.45, '#4aa83a'); gr.addColorStop(1, '#8a2a7a'); q.fillStyle = gr; b(0); q.fill(); q.save(); b(0); q.clip(); for (i = 0; i < 8; i++) { q.strokeStyle = i % 2 ? '#e8ffa8' : '#1e6a2a'; q.lineWidth = i % 2 ? 1.3 : 2.4; q.beginPath(); q.moveTo(-6, s * 2); q.bezierCurveTo(-2 + i * 3, s * (H + 6) * (1.1 - i * 0.1), 30 + i * 3, s * (H + 10) * (1.05 - i * 0.12), 72, s * 2); q.stroke(); } q.restore(); q.fillStyle = '#4a0a26'; q.fillRect(-2, up ? -6 : 0, 72, 6); q.strokeStyle = '#1e0814'; q.lineWidth = 1.1; for (i = 0; i < 9; i++) { var X0 = 6 + i * 7.4; q.fillStyle = '#fffbe8'; q.beginPath(); q.moveTo(X0 - 3.6, -s * -1); q.lineTo(X0, -s * (9 + 3 * hs(i, 6))); q.lineTo(X0 + 3.6, -s * -1); q.closePath(); q.fill(); q.stroke(); } });
}
function usVine() {      // 하늘까지 자라는 별 덩굴 (한 번 구워 둔다 · 밑동이 원점): 서로 꼬이며 오르는 세 줄기와 넓은 잎. 꼭대기는 밤하늘로 흐려진다
  return bake('f1us_vine', 150, 268, 75, 258, function (q) { var i, j, k, u, gr, W = [9, 7.5, 6.5];
    function px(j, u) { return sin(u * 10.5 + j * 2.1) * (17 - 7 * u) + 8 * sin(u * 3); }
    function leaf(x, y, a, z) { q.save(); q.translate(x, y); q.rotate(a); q.scale(z, z); q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(8, -15, 26, -15, 38, 0); q.bezierCurveTo(26, 12, 8, 11, 0, 0); q.closePath(); q.strokeStyle = '#0c2610'; q.lineWidth = 3.4; q.stroke(); gr = q.createLinearGradient(0, -12, 0, 11); gr.addColorStop(0, '#a8f070'); gr.addColorStop(0.5, '#4cb844'); gr.addColorStop(1, '#1e6a2a'); q.fillStyle = gr; q.fill(); q.strokeStyle = '#d8ffa8'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(3, 0); q.quadraticCurveTo(18, -3, 34, 0); q.stroke(); q.restore(); }
    for (i = 0; i < 6; i++) { u = 0.1 + i * 0.145; leaf(px(0, u), -250 * u, i % 2 ? -0.35 : PI + 0.35, 1.12 - 0.5 * u); }
    for (i = 0; i < 24; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) { var m = [0, 1, 2][(j + i) % 3], w = W[m] * (1 - 0.62 * i / 24); q.strokeStyle = ['#0c2610', '#2f8a34', '#9ae864'][k]; q.lineWidth = [w * 2 + 4, w * 2, w * 0.55][k]; q.beginPath(); for (var n = 0; n <= 4; n++) { u = (i + n / 3.4) / 24; q.lineTo(px(m, u) - (k > 1 ? w * 0.45 : 0), -250 * u); } q.stroke(); }
    for (i = 0; i < 7; i++) { u = 0.06 + i * 0.13; leaf(px(1, u), -250 * u, i % 2 ? PI - 0.25 : 0.1 - 0.5 * u, 0.9 - 0.42 * u); }
    for (i = 0; i < 5; i++) { u = 0.18 + i * 0.16; j = i % 2 ? 1 : -1; q.strokeStyle = '#1c5a24'; q.lineWidth = 3; q.beginPath(); q.moveTo(px(2, u), -250 * u); q.bezierCurveTo(j * 30, -250 * u - 20, j * 48, -250 * u + 2, j * 36, -250 * u + 6); q.stroke(); q.strokeStyle = '#7ad858'; q.lineWidth = 1.3; q.stroke(); }
    q.globalCompositeOperation = 'destination-out'; gr = q.createLinearGradient(0, -258, 0, -190); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(-75, -260, 150, 72); });
}
function f1UsStar() {      // 덩굴에 열리는 별 열매 (한 번 구워 둔다 · 가운데가 원점)
  return bake('f1us_star', 44, 44, 22, 22, function (q) { var i, a, r, gr; function st(R) { q.beginPath(); for (i = 0; i < 10; i++) { a = i * PI / 5 - PI / 2; r = i % 2 ? R * 0.56 : R; q.lineTo(cos(a) * r, sin(a) * r); } q.closePath(); } q.lineJoin = 'round'; st(15); q.strokeStyle = '#4a2206'; q.lineWidth = 7; q.stroke(); gr = q.createRadialGradient(-3, -4, 1, 0, 0, 16); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.45, '#ffe04a'); gr.addColorStop(1, '#ff8a1a'); q.fillStyle = q.strokeStyle = gr; q.lineWidth = 3.4; q.stroke(); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(-4, -5, 3, 1.8, -0.6, 0, 7); q.fill(); });
}
var US_ST = [[-38, -62, 0.8], [34, -88, 0.95], [-34, -122, 0.72], [38, -150, 0.66], [-30, -178, 0.56], [24, -206, 0.46], [6, -44, 0.6]];
X.kind('f1us_vine', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 각성: 불씨를 먹은 별 덩굴이 하늘 끝까지 자라고, 별이 차례로 켜졌다가 마지막에 꽃비처럼 떨어진다
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.5)), al = u01((p.dur - t) / 0.8), im = usVine(), i, e, s, u = t - 0.3; y -= 8;
  G.soft(g, x, y, 74, '#0a1a08', 0.6 * al, 0.42); G.glow(g, x, y - 110, 120, '#7ae06a', 0.3 * al * u01(t * 3), 1.2);
  if (im) { g.save(); g.translate(x, y + 4); g.rotate(0.02 * sin(tm * 1.4)); put(g, im, 0, 0, 0.5 + 0.5 * u01(t / 0.3), k, al); g.restore(); }
  US_ST.forEach(function (S, i) { e = V.calmN ? 1 : G.back(u01((u - i * 0.1) / 0.3)); if (e <= 0) return; var fl = u01((t - p.dur + 1.35 - i * 0.07) / 0.6), sx = x + S[0] * (1 + 0.5 * fl) + 2 * sin(tm * 1.7 + i), sy = y + S[1] + (4 - S[1] + 14) * fl * fl, z = S[2] * e; G.glow(g, sx, sy, 30 * z, '#ffc23a', (0.55 + 0.2 * sin(tm * 4 + i * 2)) * al); if (fl > 0 && fl < 1) G.streak(g, sx, sy, sx - S[0] * 0.3, sy - 34, 3, '#ffe36a', 0.8); g.save(); g.translate(sx, sy); g.rotate(0.14 * sin(tm * 2 + i) + fl * 4); put(g, f1UsStar(), 0, 0, z, z, al * (1 - u01((fl - 0.9) * 10))); g.restore(); if (!V.lite && fl <= 0) G.fire(g, sx, sy - 8 * z, 9 * z, 12 * z, tm * 1.6, i, 0.7 * al); });
  if (t < 0.7 && !V.calmN) { e = t / 0.7; G.ring(g, x, y, 14 + 90 * G.out(e), '#c8ff9a', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.5 }); G.debris(g, x, y, e, 11, '#4a3220', { n: 12, r: 60, h: 54, s: 3.4 }); }
  if (!V.lite) G.embers(g, x, y - 10, 150, 190, tm, 15, '#ffd24a', 16, al);
} });
function abs3(v) { return v < 0 ? -v : v; }
X.kind('a3us_giant', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 기본: 커다란 꽃이 솟아 입을 벌리고 딱, 딱 문다. 각성은 f1us_vine 이 맡는다
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.36)), al = u01((p.dur - t) / 0.5), i, e; y -= 10; G.soft(g, x, y, 60, '#0a1a08', 0.5 * al, 0.4);
  var op = V.calmN ? 0.6 : 0.62 + 0.1 * sin(tm * 3); [0.62, 0.98, 2.2].forEach(function (b) { e = (t - b) / 0.34; if (e > -0.4 && e < 1 && !V.calmN) op = e < 0 ? op + 0.3 * (1 + e / 0.4) : e < 0.18 ? op * (1 - e / 0.18) : op * u01((e - 0.35) / 0.65); }); var sw = 0.05 * sin(tm * 2.2); g.save(); g.translate(x, y); g.scale(k * 0.84, k * 0.84); g.rotate(sw); put(g, usStem(), 0, 0, 1, 1, al); g.translate(-30, -72); g.rotate(-0.16); g.save(); g.rotate(op * 0.55); put(g, usJaw(0), 0, 0, 1, 1, al); g.restore(); g.save(); g.rotate(-op * 0.75); put(g, usJaw(1), 0, 0, 1, 1, al); g.restore(); g.restore();
    [0.62, 0.98, 2.2].forEach(function (b, j) { e = (t - b - 0.06) / 0.35; if (e > 0 && e < 1 && !V.calmN) { G.ring(g, x + 26, y - 66, 10 + 34 * G.out(e), '#ffe36a', 1 - e, { w: 4 * (1 - e) + 1, sq: 1 }); G.sparks(g, x + 26, y - 66, 46, e, 8, '#d8ffa0', j); } }); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('usopp', big)], B = S.beats, col = big ? '#ff6a2a' : '#7ae06a';
  K.reg('usopp', big, { motion: big ? '불씨 씨앗을 쏘아 불꽃 꽃 포탑 키우기' : '새총으로 씨앗을 쏘아 덩굴 포탑 키우기',
    cast: function (c) { con(c); c.dim(B[0] + 0.9).sfx('swoosh'); c.fx('us_sling', { x: c.ux, y: c.uy, qx: c.cx, qy: c.cy, dir: c.dx >= 0 ? 1 : -1, c: col, go: B[0] - 0.3, dur: B[0] + 0.1 }); c.pose('back', B[0] - 0.25, 3); K.G.buzz(c, [8, 60, 8, 60, 8]);
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '필살, 불새 별!' : '필살, 초록별!', s: c.dx < -0.05 ? -1 : 1, dur: B[0] + 0.3 });
      c.at(B[0] - 0.3, function (c2) { c2.fx('us_seed', { x: c.ux, y: c.uy, qx: c.cx, qy: c.cy, c: col, big: big, fly: 0.28, dur: 0.38 }); c2.sfx('arrow').shake(0.08); K.G.buzz(c2, 30); }); },
    beat: function (c) { c.fx(big ? 'f1us_vine' : 'a3us_giant', { x: c.cx, y: c.cy, big: big, d: 0.12, dur: big ? 4.3 : 3.6 }); if (big) c.at(0.4, function (c2) { c2.sfx('fireRoar').shake(0.12); }); else [0.76, 1.12].forEach(function (d) { c.at(d, function (c2) { c2.sfx('hit').shake(0.1); K.G.buzz(c2, 18); }); });
      c.fx('a3us_garden', { x: c.cx, y: c.cy, big: big, sd: big ? 5 : 0, dur: big ? 4.5 : 3.8 }); c.fx('us_bloom', { x: c.cx, y: c.cy, qx: c.cx, qy: c.cy, big: big, dur: 2.4 });
      c.hits(function (x, y) { c.burst(x, y, [col, '#3b2a18', '#ffe36a'], c.lite ? 2 : 5, { spd: 50, up: 50, life: 0.5, grav: 120 }); }, 6);
      c.boom('slam').sfx(big ? 'fire' : 'holy').shake(0.28).stop(0.05).flash(big ? '#ffe36a' : '#d8ffc8', 0.06).light(c.cx, c.cy, 38, col, 0.7, 0.45); K.G.buzz(c, [60, 30, 110]); c.at(0.3, function (c2) { c2.shake(0.1); K.G.buzz(c2, 20); }); } });
});

// ── 브룩 (둘째 마당에서 다시 그림 · 붓은 K.G): 발밑에 무대의 빛이 깔리고, 바이올린에서 오선 띠가 물결치며 퍼진다. 음표가 아군 머리 위로 날아가 맴돌고, 곡의 박자마다 금빛 소리 고리가 번진다.
//   각성의 마지막 음은 찬 바람이 되어 분다. 박자와 숫자는 그대로 ──
var BK = { v: '#c4a6ff', d: '#1a1030', w: '#fff6dc', y: '#ffe08a', c: '#bfe8ff' };
function bkNote(g, x, y, s, col, two) {      // 음표 하나: 어두운 테 · 제 빛깔 · 밝은 점
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = BK.d; g.beginPath(); g.ellipse(0, 0, 3.6, 2.8, -0.4, 0, PI * 2); g.fill(); g.fillRect(1.9, -11.6, 2.2, 11.6); if (two) { g.fillRect(1.9, -11.6, 6.6, 2.6); g.fillRect(6.4, -10, 2.2, 6); }
  g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 2.8, 2.1, -0.4, 0, PI * 2); g.fill(); g.fillRect(2.4, -11, 1.2, 10.6); if (two) { g.fillRect(2.4, -11, 5.6, 1.5); g.fillRect(6.9, -9.6, 1.2, 5.2); }
  g.fillStyle = '#ffffff'; g.fillRect(-1.6, -1.2, 1.4, 0.9); g.restore();
}
X.kind('br_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 무대의 빛, 바이올린과 활, 물결치며 퍼지는 오선 띠
  var G = K.G; if (!G) return; var a = fade(f, 0.06, 0.15), tm = V.calmN ? 0 : time, s = sin(tm * 9) * 6, t = f * p.dur, reach = 86 * out(u01(t / 0.6)), i, j, q, A;
  g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  G.pool(g, x, y + 4, 30, BK.v, 0.55); G.pillar(g, x, y + 6, 16, 46, BK.v, 0.18);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  for (j = -1; j <= 1; j += 2) for (i = 0; i < 5; i++) { g.beginPath(); for (q = 0; q <= 12; q++) { var d = 10 + reach * q / 12; g[q ? 'lineTo' : 'moveTo'](x + j * d, y - 18 + (i - 2) * 2.2 + sin(d * 0.08 - tm * 3 + j) * 5 * (q / 12)); } g.strokeStyle = i % 2 ? BK.w : BK.v; g.globalAlpha = A * 0.5; g.lineWidth = 0.8; g.stroke(); }      // 오선
  g.restore();
  for (i = 0; i < (V.lite ? 3 : 6); i++) { q = (tm * 0.35 + i / 6) % 1; j = i % 2 ? 1 : -1; g.globalAlpha = A * sin(PI * q); bkNote(g, x + j * (10 + reach * q), y - 18 + sin((10 + reach * q) * 0.08 - tm * 3 + j) * 5 * q - 2, 0.8, i % 3 ? BK.y : BK.w, i % 2); }
  g.globalAlpha = A; g.translate(x - 3, y - 12); g.rotate(-0.5);
  g.fillStyle = '#2a120a'; g.beginPath(); ell(g, 0, 1.5, 5, 4, 0, 0, PI * 2); g.fill(); g.beginPath(); ell(g, 0, -3, 4, 3.4, 0, 0, PI * 2); g.fill(); g.fillRect(-1.4, -15, 2.8, 10);
  g.fillStyle = '#a8522a'; g.beginPath(); ell(g, 0, 1.5, 4, 3.1, 0, 0, PI * 2); g.fill(); g.beginPath(); ell(g, 0, -3, 3.1, 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#d88a4a'; g.beginPath(); ell(g, -1.2, 0.6, 1.6, 1.3, 0, 0, PI * 2); g.fill();
  g.fillStyle = '#4a2a1a'; g.fillRect(-0.8, -14.4, 1.6, 9.4); g.fillStyle = '#e8e0c0'; g.fillRect(-0.3, -13, 0.6, 14);
  g.rotate(1.2); g.fillStyle = '#2a120a'; g.fillRect(-13 + s, -1.1, 26, 2.2); g.fillStyle = '#e8e0c0'; g.fillRect(-12 + s, -0.5, 24, 1); g.fillStyle = '#7a3a1a'; g.fillRect(-13 + s, -1.1, 4, 2.2);
  g.restore();
} });
X.kind('br_note', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 아군 머리 곁을 맴도는 음표와 빛
  var G = K.G; if (!G) return; var a = fade(f, 0.08, 0.25), t = (V.calmN ? 0 : time) * 3 + p.ph, ox = cos(t) * 9, oy = -20 + sin(t * 1.3) * 3 - 14 * u01((f - 0.75) / 0.25);
  g.save(); g.globalAlpha *= a; G.glow(g, x + ox, y + oy - 3, 8, p.c, 0.5); bkNote(g, x + ox, y + oy, 0.95, p.c, p.ph % 2 > 1); if (f < 0.12) G.ring(g, x, y + 4, 4 + 16 * out(f / 0.12), p.c, 1 - f / 0.12, { w: 1.4 }); g.restore();
} });
X.kind('br_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 곡의 박자: 번지는 소리 고리와 아군마다의 반짝임 (한 조각이 모두)
  var G = K.G; if (!G) return; var P = p.pts, i, k, e;
  for (i = 0; i < 3; i++) { e = u01(f * 1.3 - i * 0.18); if (e > 0 && e < 1) G.ring(g, x, y - 8, 6 + (p.last ? 80 : 56) * out(e), i % 2 ? BK.w : p.c, (1 - e) * 0.8, { w: 2 - i * 0.4, sq: 0.6 }); }
  for (i = 0; i < P.length; i++) { G.glow(g, tx(P[i][0]), tx(P[i][1]) - 8, 12, p.c, (1 - f) * 0.5); G.pillar(g, tx(P[i][0]), tx(P[i][1]) + 4, 4, 30 * out(f * 2), p.c, (1 - f) * 0.6); if (!V.lite) G.sparks(g, tx(P[i][0]), tx(P[i][1]) - 6, f, i + 3, BK.w, { n: 5, r: 16, up: 1.4, len: 4, grav: -6 }); }
} });
X.kind('br_chill', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마지막 음의 찬 바람
  var G = K.G; if (!G) return; var a = 1 - f, i, an, d, k = out(f * 1.6);
  for (i = 0; i < (V.lite ? 6 : 12); i++) { an = p.a + (hs(i, 3) - 0.5) * 1.5; d = 14 + 54 * k * (0.6 + 0.4 * hs(i, 5)); G.streak(g, x + cos(an) * (d - 20), y - 8 + sin(an) * (d - 20) * 0.8, x + cos(an) * d, y - 8 + sin(an) * d * 0.8, 1.2, i % 2 ? BK.c : '#ffffff', a * 0.8); }
  G.ring(g, x, y + 2, 10 + 60 * k, BK.c, a * 0.7, { w: 2 }); if (!V.lite) G.drift(g, x + cos(p.a) * 30, y, 90, 50, (V.calmN ? 0 : time), 9, ['#ffffff', BK.c], 10, a, { s: 1.6, fall: 0.5, round: 1 });
} });
// 다음 바퀴에서 더함: 발밑에 둥글게 깔리는 큰 악보 (오선 다섯 줄과 그 위의 음표), 둘레에 선 혼의 불. 곡의 박자마다 불이 솟고, 끝 음에 크게 타올랐다가 악보만 남아 식는다
X.kind('a3bk_stage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t / 0.3) * u01((p.dur - t) / 0.9), tm = V.calmN ? 0 : time, R = p.r * out(u01(t / 0.6)), i, j, an, rr, k, gr, pu = 0, fin = u01((t - p.Z) / 0.15) * u01((p.Z + 1.1 - t) / 0.8), cold = p.big ? u01((t - p.Z) / 0.5) : 0, B = p.B;
  for (i = 0; i < B.length; i++) { k = t - B[i]; if (k >= 0 && k < 0.45) pu = Math.max(pu, 1 - k / 0.45); }
  g.save(); g.translate(x, y + 4); var A = g.globalAlpha;
  gr = g.createRadialGradient(0, 0, R * 0.2, 0, 0, R * 1.12); gr.addColorStop(0, 'rgba(20,10,44,0.66)'); gr.addColorStop(0.8, 'rgba(26,16,48,0.5)'); gr.addColorStop(1, 'rgba(26,16,48,0)');
  g.globalAlpha = A * a; g.fillStyle = gr; g.beginPath(); ell(g, 0, 0, R * 1.12, R * 0.56, 0, 0, PI * 2); g.fill();
  // 오선: 둥글게 감긴 다섯 줄. 박자마다 밝아진다
  g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < 5; i++) { rr = R * (0.6 + i * 0.095); g.globalAlpha = A * a * (0.42 + 0.4 * pu + 0.3 * fin); g.strokeStyle = cold > 0.5 ? (i % 2 ? '#ffffff' : BK.c) : (i % 2 ? BK.w : BK.v); g.lineWidth = 1.1 + 0.8 * pu;
    g.beginPath(); ell(g, 0, 0, rr, rr * 0.5, 0, 0, PI * 2); g.stroke(); }
  g.restore();
  // 줄 위의 음표: 천천히 돌고 박자에 튄다
  for (i = 0; i < (V.lite ? 7 : 12); i++) { an = i / 12 * PI * 2 + tm * 0.5 * (i % 2 ? 1 : -0.7); rr = R * (0.6 + (i % 5) * 0.095); k = u01((t - 0.2 - i * 0.04) / 0.25); if (k <= 0) continue;
    g.globalAlpha = A * a * k; bkNote(g, cos(an) * rr, sin(an) * rr * 0.5 - 1 - 5 * pu * (i % 2 ? 1 : 0.5) - 10 * fin * hs(i, 3), 1.15, cold > 0.5 ? (i % 2 ? BK.c : '#ffffff') : (i % 3 ? BK.y : BK.w), i % 2); }
  // 혼의 불: 둘레의 옅은 풀빛 불꽃
  g.save(); g.globalCompositeOperation = 'lighter';
  for (i = 0; i < (V.lite ? 5 : 9); i++) { an = i / 9 * PI * 2 + 0.3; rr = R * 1.06; var fx0 = cos(an) * rr, fy0 = sin(an) * rr * 0.5, h = (9 + 4 * sin(tm * 6 + i * 1.7)) * (1 + 0.7 * pu + 1.0 * fin) * u01((t - 0.3 - i * 0.05) / 0.3), w = 4.2 * (1 + 0.4 * fin);
    if (h <= 0) continue;
    g.globalAlpha = A; G.fire(g, fx0, fy0, w * 2.6, h * 1.7, tm, i + 3, a * 0.95, cold > 0.5 ? ['#2a7ac8', '#6fc0ff', '#c8ecff'] : ['#148a66', '#3fd8a0', '#a8f4d8']);
    g.globalAlpha = A * a * 0.35; g.fillStyle = cold > 0.5 ? BK.c : '#7fe8c0'; g.beginPath(); ell(g, fx0, fy0 + 1, w * 2.2, w * 0.9, 0, 0, PI * 2); g.fill(); }
  g.restore();
  // 끝 음: 악보 전체가 한 번 크게 울린다
  if (fin > 0) { k = u01((t - p.Z) / 0.7); G.ring(g, 0, 0, R * (0.5 + 0.9 * out(k)), cold ? BK.c : BK.y, (1 - k) * 0.9, { w: 3, sq: 0.5 }); G.ring(g, 0, 0, R * (0.3 + 0.8 * out(k)), '#ffffff', (1 - k) * 0.7, { w: 1.6, sq: 0.5 }); }
  g.restore();
} });
function bkShip(b) {      // 안개 속의 유령 돛배 (한 번 구워 둔다 · 물에 닿는 가운데가 원점): 둥근 배, 해진 돛 여섯, 밧줄, 창마다 켜진 등불
  return bake('bk_ship' + b, 172, 140, 84, 128, function (q) { var i, j, gr, M = [[-38, 84, 19], [2, 104, 24], [40, 78, 17]], C = b ? ['#fff0c8', '#ffb8d8', '#b06ad0'] : ['#eafff8', '#8adcd0', '#3a7a90'], K0 = b ? '#1e0c30' : '#08202c';
    q.strokeStyle = K0; q.lineWidth = 1; M.forEach(function (m) { q.beginPath(); q.moveTo(-62, -26); q.lineTo(m[0], -m[1] - 8); q.lineTo(66, -24); q.stroke(); }); q.lineWidth = 3.4; q.beginPath(); q.moveTo(54, -22); q.lineTo(84, -42); q.stroke();
    M.forEach(function (m, n) { q.strokeStyle = K0; q.lineWidth = 4; q.beginPath(); q.moveTo(m[0], -18); q.lineTo(m[0], -m[1] - 14); q.stroke(); for (j = 0; j < 2; j++) { var W = m[2] * (j ? 0.74 : 1), Y0 = -m[1] * (j ? 1 : 0.66) - 4, H = m[1] * (j ? 0.29 : 0.37), X = m[0]; q.fillStyle = K0; q.fillRect(X - W - 3, Y0 - 2, W * 2 + 6, 3); gr = q.createLinearGradient(X - W, 0, X + W + 8, 0); gr.addColorStop(0, C[2]); gr.addColorStop(0.55, C[1]); gr.addColorStop(1, C[0]); q.fillStyle = gr; q.beginPath(); q.moveTo(X - W, Y0); q.lineTo(X + W, Y0); q.quadraticCurveTo(X + W + 9, Y0 + H * 0.5, X + W + 1, Y0 + H); for (i = 5; i >= 0; i--) q.lineTo(X - W + (W * 2) * i / 6 + 3, Y0 + H + (i % 2 ? -5 - 4 * hs(i + n * 7, j) : 2)); q.quadraticCurveTo(X - W + 8, Y0 + H * 0.5, X - W, Y0); q.closePath(); q.fill(); q.lineWidth = 1.3; q.strokeStyle = K0; q.stroke(); q.save(); q.clip(); q.globalAlpha = 0.5; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(X - W + 4 + i * W * 0.55, Y0); q.quadraticCurveTo(X - W + 12 + i * W * 0.55, Y0 + H * 0.5, X - W + 5 + i * W * 0.55, Y0 + H); q.stroke(); } q.globalAlpha = 1; q.fillStyle = K0; q.beginPath(); q.ellipse(X + W * (hs(n, j + 3) - 0.3), Y0 + H * 0.55, 2.6, 4.2, 0.4, 0, PI * 2); q.fill(); q.restore(); } q.fillStyle = C[1]; q.beginPath(); q.moveTo(m[0], -m[1] - 14); q.lineTo(m[0] + 15, -m[1] - 11); q.lineTo(m[0] + 9, -m[1] - 8); q.lineTo(m[0] + 14, -m[1] - 5); q.lineTo(m[0], -m[1] - 7); q.closePath(); q.fill(); });
    q.fillStyle = K0; q.beginPath(); q.moveTo(-74, -42); q.lineTo(-46, -40); q.lineTo(-42, -24); q.lineTo(44, -22); q.lineTo(66, -30); q.quadraticCurveTo(58, 6, 34, 9); q.lineTo(-44, 9); q.quadraticCurveTo(-68, 4, -74, -42); q.closePath(); q.fill(); gr = q.createLinearGradient(0, -40, 0, 8); gr.addColorStop(0, b ? '#a060b8' : '#4a9aa0'); gr.addColorStop(0.5, b ? '#5a2c80' : '#1e5868'); gr.addColorStop(1, b ? '#2a1048' : '#0c2c3c'); q.fillStyle = gr; q.beginPath(); q.moveTo(-71, -39); q.lineTo(-48, -37); q.lineTo(-44, -21); q.lineTo(44, -19); q.lineTo(62, -26); q.quadraticCurveTo(55, 4, 33, 6); q.lineTo(-43, 6); q.quadraticCurveTo(-64, 2, -71, -39); q.closePath(); q.fill(); q.strokeStyle = C[1]; q.globalAlpha = 0.6; q.lineWidth = 1.1; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-64 + i * 3, -16 + i * 6); q.quadraticCurveTo(0, -11 + i * 6, 58 - i * 6, -19 + i * 6.5); q.stroke(); } q.globalAlpha = 1; q.shadowColor = '#ffc84a'; q.shadowBlur = 8; q.fillStyle = '#ffe88a'; for (i = 0; i < 7; i++) { q.beginPath(); q.arc(-38 + i * 13.4, -7, 2.6, 0, PI * 2); q.fill(); } q.fillRect(-65, -32, 5, 6); q.fillRect(-57, -32, 5, 6); q.shadowBlur = 0; });
}
X.kind('a3bk_ship', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 노래를 따라 안개를 헤치고 나타나 물결에 흔들리며 지나가는 유령 돛배
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.io(u01(t / 0.9)), al = k * u01((p.dur - t) / 0.9), px = x + (V.calmN ? 0 : -34 + 52 * f), by = y - 20 + 2.4 * sin(tm * 2.1), i, e, c = p.big ? '#ff9ad8' : '#6af0d8', z = 0.92;
  G.glow(g, px, by - 50, 128, c, 0.62 * al); g.save(); g.translate(px, by); g.rotate(0.045 * sin(tm * 1.7)); put(g, bkShip(p.big ? 1 : 0), 0, 0, z, z * (0.86 + 0.14 * k), al); put(g, bkShip(p.big ? 1 : 0), 0, 0, z, z * (0.86 + 0.14 * k), (0.55 + 0.1 * sin(tm * 3)) * al, 1); g.restore();
  if (p.big) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 5; i++) { var a = -PI / 2 + (i - 2) * 0.34 + 0.16 * sin(tm * 1.6 + i * 1.3); g.globalAlpha = 0.2 * al; g.fillStyle = ['#ff6ab0', '#ffd24a', '#7ae8ff', '#b08aff', '#8aff9a'][i]; g.beginPath(); g.moveTo(px + (i - 2) * 22, by); g.lineTo(px + (i - 2) * 22 + cos(a - 0.09) * 150, by + sin(a - 0.09) * 150); g.lineTo(px + (i - 2) * 22 + cos(a + 0.09) * 150, by + sin(a + 0.09) * 150); g.closePath(); g.fill(); } g.restore(); }
  for (i = 0; i < 9; i++) { e = sin(tm * 1.3 + i * 1.7); G.puff(g, px + (i - 4) * 19 + 5 * e, by + 7 + 2 * sin(tm * 2 + i * 2.3), 11 + 5 * hs(i, 2), i % 2 ? '#d8f4f4' : '#9ac8d4', 0.5 * al); } if (!V.calmN) for (i = 0; i < 9; i++) { e = (t * 0.4 + hs(i, 1)) % 1; G.glow(g, px + (hs(i, 3) - 0.5) * 150 + 8 * sin(tm * 2 + i), by - 10 - 96 * e, 9, c, al * sin(PI * e)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('brook', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('brook', big, { motion: big ? '둘째 곡으로 상처를 메우는 뱃노래' : '바이올린으로 옛 뱃노래 켜기',
    cast: function (c) { con(c); c.castPose(BK.v).sfx('hf_note'); c.fx('br_bow', { x: c.ux, y: c.uy, dur: Z + 0.6 }); K.G.buzz(c, [10, 50, 10]); c.dim(Z + 0.9);
      c.fx('a3bk_ship', { x: c.ux, y: c.uy, big: big, d: 0.15, dur: Z + 1.9 });
      c.fx('a3bk_stage', { x: c.ux, y: c.uy, r: big ? 76 : 66, B: B, Z: Z, big: big, dur: Z + 1.9 }); },
    beat: function (c, i, L) {
      var P = [], col = i && big ? '#7ad0ff' : BK.y;
      c.who(true, function (x, y) { P.push([x, y]); }, 10);
      if (!i) { P.forEach(function (q, k) { if (k < 8) c.fx('br_note', { x: q[0], y: q[1], ph: k * 1.7, c: BK.y, dur: Z - B[0] + 1.2 }); }); c.sfx('buff'); }
      else c.sfx(L ? 'hf_note' : 'buff');
      c.fx('br_wave', { x: c.ux, y: c.uy, pts: P, c: col, last: L, dur: 0.7 }); c.light(c.ux, c.uy, 34, col, 0.5, 0.35).shake(0.05); K.G.buzz(c, L ? [40, 30, 70] : 20);
      if (L && big) { c.fx('br_chill', { x: c.ux, y: c.uy, a: atan2(c.dy, c.dx), dur: 0.9 }); c.sfx('wind'); }
    } });
});

// ── 로 (둘째 마당에서 다시 그림 · 붓은 K.G): 손끝에서 푸른 유리 같은 반구가 부풀어 둘레를 덮는다. 손가락을 튕기면 막 안의 자리가 네모 빛과 함께 바뀌고,
//   긴 칼이 막을 가로로 그으면 위쪽 절반이 어긋나 미끄러진다. 끝에 막이 유리 조각으로 깨져 흩어진다. 박자와 숫자는 그대로 ──
var LW = { b: '#6fd0ff', d: '#0a2238', p: '#bff0ff', w: '#e6fbff' };
function lwHalf(g, R) {      // 반구 한 장: 속은 옅고 가장자리로 갈수록 짙은 유리
  var gr = g.createRadialGradient(0, -R * 0.25, R * 0.1, 0, -R * 0.1, R); gr.addColorStop(0, '#6fd0ff0c'); gr.addColorStop(0.7, '#6fd0ff2c'); gr.addColorStop(1, '#bff0ff78');
  g.fillStyle = gr; g.beginPath(); ell(g, 0, 0, R, R * 0.95, 0, PI, PI * 2); g.lineTo(R, 0); ell(g, 0, 0, R, R * 0.5, 0, 0, PI); g.fill();
  g.strokeStyle = LW.b; g.globalAlpha *= 0.35; g.lineWidth = 3.2; g.beginPath(); ell(g, 0, 0, R, R * 0.95, 0, PI, PI * 2); g.stroke();
  g.globalAlpha /= 0.35; g.strokeStyle = LW.w; g.lineWidth = 0.9; g.beginPath(); ell(g, 0, 0, R, R * 0.95, 0, PI, PI * 2); g.stroke();
  g.strokeStyle = '#ffffff'; g.globalAlpha *= 0.55; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); ell(g, 0, 0, R * 0.82, R * 0.78, 0, PI * 1.12, PI * 1.36); g.stroke(); g.globalAlpha /= 0.55;
}
X.kind('law_dome', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end - 0.22 : -1, g0 = G.back(u01(t / 0.3)), R = p.r * g0, i, k, cy, age, A, an, d;
  g.save(); g.translate(x, y + 4); A = g.globalAlpha;
  if (ue < 0) {
    g.globalAlpha = A * 0.22 * u01(t * 6); g.fillStyle = LW.d; g.beginPath(); ell(g, 0, 0, R, R * 0.5, 0, 0, PI * 2); g.fill(); g.globalAlpha = A;
    G.ring(g, 0, 0, R, LW.b, 0.8, { w: 1.6, sq: 0.5 });
    for (i = 0; i < 2; i++) { k = (tm * 0.5 + i / 2) % 1; G.ring(g, 0, 0, R * k, LW.p, 0.3 * (1 - k), { w: 0.8, sq: 0.5, core: false }); }
    if (a.cuts.length) {      // 그어진 높이에서 위쪽이 어긋난다
      for (i = 0; i <= a.cuts.length; i++) {
        g.save(); g.beginPath(); var y0 = i === 0 ? 4 : -a.cuts[i - 1][1], y1 = i === a.cuts.length ? -R - 6 : -a.cuts[i][1]; g.rect(-R - 14, y1, R * 2 + 28, y0 - y1 + (i === 0 ? R : 0)); g.clip();
        d = 0; for (k = 0; k < i; k++) d += (k % 2 ? -1 : 1) * 7 * out(u01((now - a.cuts[k][0]) / 0.18)); g.translate(d, 0); lwHalf(g, R); g.restore();
      }
    } else lwHalf(g, R);
    if (t < 0.35) { G.ring(g, 0, 0, R * 1.05, LW.w, (1 - t / 0.35) * 0.8, { w: 2.4, sq: 0.5 }); G.glow(g, 0, -R * 0.3, R, LW.b, (1 - t / 0.35) * 0.35); }
    if (!V.lite) G.embers(g, 0, 6, R * 1.6, R * 0.9, tm * 0.8, 3, LW.p, 8, 0.7);
  } else {      // 깨져 흩어지는 유리 조각
    k = u01(ue / (p.dur - (t - ue)) ); k = u01(ue / 0.9); if (ue < 0.12) G.glow(g, 0, -R * 0.3, R * 1.2, '#ffffff', (1 - ue / 0.12) * 0.5);
    G.ring(g, 0, 0, R * (1 + 0.5 * out(k)), LW.b, (1 - k) * 0.7, { w: 2, sq: 0.5 });
    for (i = 0; i < (V.lite ? 10 : 18); i++) {
      an = PI + hs(i, 1) * PI; d = R * (0.75 + 0.25 * hs(i, 2)); var px = cos(an) * d * (1 + 0.5 * out(k)), py = sin(an) * d * 0.95 * (1 + 0.3 * out(k)) + 60 * k * k, s = 3 + 5 * hs(i, 3);
      g.save(); g.translate(px, py); g.rotate(hs(i, 4) * 6 + k * (4 + 6 * hs(i, 5)) * (i % 2 ? 1 : -1)); g.globalAlpha = A * (1 - k) * 0.85;
      g.fillStyle = LW.b; g.beginPath(); g.moveTo(-s, s * 0.6); g.lineTo(s * 0.2, -s); g.lineTo(s, s * 0.5); g.fill(); g.fillStyle = LW.w; g.beginPath(); g.moveTo(-s, s * 0.6); g.lineTo(s * 0.2, -s); g.lineTo(-s * 0.1, s * 0.2); g.fill(); g.restore();
    }
    if (!V.lite) G.sparks(g, 0, -R * 0.3, k, 7, LW.w, { n: 12, r: R, up: 0.2, len: 5, grav: 30 });
  }
  g.restore();
} });
// 긴 칼의 한 줄: 막의 이 끝에서 저 끝까지 흰 빛이 지나가고 얕은 초승달이 뒤따른다
X.kind('law_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var a = f < 0.25 ? 1 : (1 - f) / 0.75, q = out(u01(f / 0.16)), yy = y + 4 - p.h, x0 = x - p.s * p.r * 1.15, x1 = x0 + p.s * p.r * 2.3 * q, tl = p.tilt || 0;
  G.streak(g, x0, yy + tl * p.r * 0.3, x1, yy - tl * p.r * 0.3 * (2 * q - 1), 3.2 * a + 0.4, LW.p, a); G.streak(g, x1, yy - tl * p.r * 0.3 * (2 * q - 1), x0, yy + tl * p.r * 0.3, 1, '#ffffff', a * 0.8);
  if (f < 0.5) G.slash(g, x, yy + p.r * 1.6, -PI / 2, p.r * 1.7, f / 0.5, LW.b, { arc: 1.5, w: 0.06, dir: p.s, stay: 0.4 });
  if (f < 0.3) G.flare(g, x1, yy, 14 * (1 - f / 0.3) + 3, '#ffffff', 1 - f / 0.3, 0.2);
  if (!V.lite) G.sparks(g, x, yy, f, 3 + (p.h | 0), LW.w, { n: 10, r: p.r, up: 0.1, len: 6 });
} });
// 자리가 바뀐 이: 엇돌며 조여 드는 네모 빛 둘과 위로 솟는 한 줄기
X.kind('law_swap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = 1 - f, s = 16 - 10 * out(f), i, A;
  g.save(); g.translate(x, y - 8); A = g.globalAlpha; g.globalCompositeOperation = 'lighter';
  for (i = 0; i < 2; i++) { g.save(); g.rotate((i ? -1 : 1) * (0.4 + f * 2.2)); g.strokeStyle = LW.b; g.globalAlpha = A * a * 0.35; g.lineWidth = 4; g.strokeRect(-s, -s, s * 2, s * 2); g.strokeStyle = i ? LW.w : LW.p; g.globalAlpha = A * a; g.lineWidth = 1.2; g.strokeRect(-s, -s, s * 2, s * 2); g.restore(); }
  g.restore(); G.pillar(g, x, y + 4, 5 * a + 1, 50 * out(f * 2), LW.b, a * 0.7); if (f < 0.35) G.flare(g, x, y - 8, 16 * (1 - f / 0.35), '#ffffff', 1 - f / 0.35, 0.78);
} });
// 손가락 튕기기: 손끝의 작은 빛과 빠르게 퍼지는 고리 둘
X.kind('law_snap', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var hx = x + p.s * 7, hy = y - 12; G.flare(g, hx, hy, 12 * (1 - f) + 2, LW.w, 1 - f, 0.4); G.ring(g, hx, hy, 3 + 26 * out(f), LW.b, (1 - f) * 0.9, { w: 1.4, sq: 1 }); G.ring(g, hx, hy, 2 + 16 * out(f), LW.w, (1 - f) * 0.6, { w: 0.8, sq: 1, core: false });
} });
// 넷째 손질 (본보기와 한 장에 놓고 다시 매긴 뒤): 막 안의 바닥에 눈금 고리가 엇돌고 살피는 빛이 한 바퀴씩 훑는다. 긴 칼은 막 둘레를 크게 감아 긋고,
//   바닥에는 곧은 칼자국이 남는다. 막이 깨진 뒤 유리 조각이 바닥에 꽂혀 반짝이다, 칼을 거두는 소리에 한꺼번에 빛나고 사라진다.
X.kind('a3lw_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end - 0.22 : -1, R = p.r * G.back(u01(t / 0.3)), al = u01((p.dur - t) / 0.7), live = ue < 0 ? 1 : 1 - u01(ue / 0.5), i, an, k, age, A, px, py, h, tw;
  g.save(); g.translate(x, y + 4); A = g.globalAlpha;
  G.soft(g, 0, 0, R * 1.25, LW.d, 0.5 * al * u01(t * 5), 0.5);
  if (live > 0) {
    g.strokeStyle = LW.w; g.lineWidth = 1.5;
    for (i = 0; i < 24; i++) { an = i / 24 * PI * 2 + tm * 0.5; g.globalAlpha = A * live * (i % 6 ? 0.6 : 1); g.beginPath(); g.moveTo(cos(an) * R * 0.9, sin(an) * R * 0.45); g.lineTo(cos(an) * R * (i % 6 ? 0.97 : 1.04), sin(an) * R * (i % 6 ? 0.485 : 0.52)); g.stroke(); }
    for (i = 0; i < 8; i++) { an = i / 8 * PI * 2 - tm * 0.8; g.globalAlpha = A * live * 0.5; g.beginPath(); g.moveTo(cos(an) * R * 0.5, sin(an) * R * 0.25); g.lineTo(cos(an) * R * 0.6, sin(an) * R * 0.3); g.stroke(); }
    g.globalAlpha = A; G.ring(g, 0, 0, R * 0.55, LW.b, 0.3 * live, { w: 0.8, sq: 0.5, core: false });
    an = tm * 2.6; for (i = 0; i < 5; i++) G.streak(g, 0, 0, cos(an - i * 0.09) * R * 0.98, sin(an - i * 0.09) * R * 0.49, 1.6 - i * 0.25, LW.p, live * (0.55 - i * 0.1));
  }
  g.globalAlpha = A;
  // 바닥의 곧은 칼자국
  for (i = 0; i < a.cuts.length; i++) { age = now - a.cuts[i][0]; k = out(u01(age / 0.14)); py = i ? 7 : -5; h = (i ? 0.16 : -0.04);
    g.save(); g.globalAlpha = A * 0.8 * al; g.strokeStyle = '#03101c'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-R * 1.4, py - h * R); g.lineTo(-R * 1.4 + R * 2.8 * k, py - h * R + h * 2 * R * k); g.stroke(); g.restore();
    if (age < 1.8) G.streak(g, -R * 1.4, py - h * R, -R * 1.4 + R * 2.8 * k, py - h * R + h * 2 * R * k, 0.6 + 2 * (1 - age / 1.8), LW.p, (1 - age / 1.8) * al); }
  g.restore();
} });
X.kind('a3lw_shard', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || a.end == null) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, ue = now - a.end - 0.22, al = u01((p.dur - t) / 0.7), i, an, k, A, px, py, h, tw;
  g.save(); g.translate(x, y + 4); A = g.globalAlpha;
  // 꽂힌 유리 조각
  if (ue > 0.35) { k = u01((ue - 0.35) / 0.2); tw = p.glint != null && now > a.end + p.glint ? 1 - u01((now - a.end - p.glint) / 0.5) : 0;
    for (i = 0; i < (V.lite ? 5 : 8); i++) { an = hs(i, 11) * PI * 2; h = 0.35 + 0.9 * hs(i, 12); px = cos(an) * p.r * h; py = sin(an) * p.r * h * 0.5; h = (8 + 8 * hs(i, 13)) * k;
      g.globalAlpha = A * al * 0.9; g.fillStyle = LW.b; g.beginPath(); g.moveTo(px - 3.2, py); g.lineTo(px + (hs(i, 14) - 0.5) * 11, py - h); g.lineTo(px + 3.2, py); g.fill(); g.fillStyle = LW.w; g.beginPath(); g.moveTo(px - 3.2, py); g.lineTo(px + (hs(i, 14) - 0.5) * 11, py - h); g.lineTo(px - 0.4, py); g.fill(); g.globalAlpha = A;
      var s2 = Math.max(tw, 0.5 + 0.5 * sin(tm * 5 + i * 1.7)); if (!V.calmN) G.flare(g, px + (hs(i, 14) - 0.5) * 11, py - h, 3 + 7 * s2 * (tw > 0 ? 1.6 : 0.6), LW.w, al * s2 * 0.9, i); }
    if (tw > 0) G.ring(g, 0, 0, p.r * (0.3 + 1.2 * out(1 - tw)), LW.w, tw * 0.8, { w: 1.4, sq: 0.5 }); }
  g.restore();
} });
X.kind('a3lw_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var yy = y + 4 - p.h;
  G.slash(g, x, yy, PI / 2, p.r * 1.22, f, LW.b, { arc: 3.6, w: 0.2, dir: p.s, sq: 0.5, stay: 0.4, tail: 0.5 });
  G.slash(g, x, yy, PI / 2, p.r * 1.16, f, '#ffffff', { arc: 3.6, w: 0.07, dir: p.s, sq: 0.5, stay: 0.4, tail: 0.3 });
} });
// 방 안의 땅이 통째로 썰린다: 둥근 땅덩이가 떠올라 칼이 지난 줄마다 어긋나고, 제자리에 내려앉은 뒤에도 푸른 이음매가 남는다. 조각 하나씩 구워 둔다 (k = 0 뒤 · 1 가운데 · 2 앞)
function lwSlab(R, k) {
  var Y = [[-1.2, -0.3], [-0.3, 0.3], [0.3, 1.2]][k]; return bake('lw_slab' + R + k, R * 2.3, R * 1.7, R * 1.15, R * 0.72, function (q) { var i, a, r, x, h, gr, y0 = Y[0] * R * 0.62, y1 = Y[1] * R * 0.62, tl = R * 0.12; function reg(dy) { q.beginPath(); var n = 60, P = [], j; for (j = 0; j <= n; j++) { a = j / n * PI * 2; x = cos(a) * R; h = sin(a) * R * 0.62; P.push([x, Math.max(y0 - x * tl / R, Math.min(y1 - x * tl / R, h)) + dy]); } P.forEach(function (p, i) { q[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); }
    for (i = 11; i > 0; i--) { q.fillStyle = i > 8 ? '#241a14' : i > 5 ? '#6a4c32' : i > 2 ? '#94704a' : '#c09a68'; reg(i); q.fill(); } q.fillStyle = '#0a2238'; reg(0.8); q.fill(); gr = q.createLinearGradient(0, -R * 0.6, 0, R * 0.6); gr.addColorStop(0, '#2f8f8e'); gr.addColorStop(1, '#58b894'); q.fillStyle = gr; reg(0); q.fill(); q.save(); reg(0); q.clip(); for (i = 0; i < 90; i++) { a = hs(i, 1) * PI * 2; r = R * sqrt(hs(i, 2)); q.strokeStyle = i % 2 ? '#a6ecc8' : '#2a7468'; q.globalAlpha = 0.7; q.lineWidth = 1; q.beginPath(); q.moveTo(cos(a) * r, sin(a) * r * 0.62); q.lineTo(cos(a) * r + 1.5, sin(a) * r * 0.62 - 3.6); q.stroke(); } q.globalAlpha = 0.16; q.strokeStyle = '#bff0ff'; for (i = -5; i <= 5; i++) { q.beginPath(); q.moveTo(-R, i * R * 0.13); q.lineTo(R, i * R * 0.13); q.moveTo(i * R * 0.2, -R); q.lineTo(i * R * 0.2, R); q.stroke(); } q.restore(); q.globalAlpha = 1; q.shadowColor = '#6fd0ff'; q.shadowBlur = 9; q.strokeStyle = '#8fdcff'; q.lineWidth = 2.6; reg(0); q.stroke(); q.shadowBlur = 0; q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.stroke(); });
}
X.kind('a3lw_slab', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01(t / 0.12) * u01((p.dur - t) / 0.9), s = p.s, i, lift, off, dn = G.io(u01((t - 1.5) / 0.35)), e, hot = 1 - u01((t - 1.9) / 2.0), a; y += 4;
  if (p.up) { if (V.calmN) return; for (i = 0; i < (p.big ? 5 : 3); i++) { e = (t - i * 0.07) / 0.4; if (e <= 0 || e >= 1) continue; a = [-0.1, 0.16, -0.3, 0.42, 1.35][i]; G.streak(g, x - cos(a) * 200, y - 10 - sin(a) * 200 + (i - 1) * 15, x - cos(a) * 200 + cos(a) * 420 * Math.min(1, e * 4), y - 10 - sin(a) * 200 + (i - 1) * 15 + sin(a) * 420 * Math.min(1, e * 4), 7 * (1 - e) + 0.4, LW.b, 1 - e * e); } e = u01(t / 0.5); G.ring(g, x, y, 16 + 120 * out(e), LW.b, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.62 }); e = u01((t - 1.72) / 0.5); if (e > 0 && e < 1) { G.ring(g, x, y + 2, R * (0.9 + 0.8 * out(e)), LW.w, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.62 }); if (!V.lite) { G.puff(g, x, y + 8, e, 5, '#a8b8b0', 0.6, { n: 12, r: R * 1.3, s: 13, flat: 1 }); G.debris(g, x, y, e, 6, '#5e462e', { n: 10, r: R * 1.1, h: 26, s: 3.2 }); } } return; }
  G.soft(g, x, y + 4, R * 1.5, '#04101c', 0.7 * al, 0.6); for (i = 0; i < 3; i++) { e = V.calmN ? 0 : G.back(u01((t - 0.05 * i) / 0.32)) * (1 - dn); lift = [40, 24, 10][i] * e; off = s * [26, -18, 24][i] * e; put(g, lwSlab(R, i), x + off, y - lift + sin(tm * 2.4 + i) * 1.4 * e, 1, 1, al); if (i < 2) { a = [-0.3, 0.3][i] * R * 0.62; G.streak(g, x + off - R * 0.95, y - lift + a + R * 0.11, x + off + R * 0.95, y - lift + a - R * 0.11, 2.2, LW.b, al * (0.35 + 0.65 * Math.max(e, hot))); } }      // 칼이 지난 이음매의 푸른 빛
  if (!V.lite) G.embers(g, x, y, R * 1.9, 80, tm, 7, LW.p, 10, al * 0.9);
} });
X.kind('a3lw_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤까지 덮는 푸른 막의 반구. 긋는 순간 허리에서 잘려 위쪽이 비스듬히 미끄러진다
  var G = K.G, a = p.track; if (!G || a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.4)), al = u01((p.dur - t) / 0.8), R = 76 * k, q = a.end == null ? 0 : V.calmN ? 1 : G.out(u01((V.gclk - a.end - 0.16) / 0.5)), i, h, gr; if (R < 2) return; y += 8;
  function dome(cut) { g.save(); g.beginPath(); if (cut) { g.moveTo(x - 120, y - 52 - 16); g.lineTo(x + 120, y - 52 + 16); g.lineTo(x + 120, y - 190); g.lineTo(x - 120, y - 190); } else { g.moveTo(x - 120, y - 52 - 16); g.lineTo(x + 120, y - 52 + 16); g.lineTo(x + 120, y + 60); g.lineTo(x - 120, y + 60); } g.closePath(); g.clip(); gr = g.createRadialGradient(x - R * 0.3, y - R * 0.9, R * 0.1, x, y - R * 0.3, R * 1.25); gr.addColorStop(0, '#d8fbff'); gr.addColorStop(0.3, '#5ac8e0'); gr.addColorStop(0.75, '#1c6a98'); gr.addColorStop(1, '#8af0ff'); g.globalAlpha *= 0.46 * al; g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, R, R * 1.3, 0, PI, 0); g.ellipse(x, y, R, R * 0.34, 0, 0, PI); g.fill(); g.globalAlpha = al; g.strokeStyle = '#c8f8ff'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y, R, R * 1.3, 0, PI, 0); g.stroke(); g.globalAlpha = 0.4 * al; g.lineWidth = 1; for (i = 1; i < 5; i++) { h = i / 5; g.beginPath(); g.ellipse(x, y - R * 1.3 * h, R * sqrt(1 - h * h), R * 0.3 * sqrt(1 - h * h), 0, 0, PI * 2); g.stroke(); } for (i = 0; i < 4; i++) { h = Math.abs(cos(tm * 0.5 + i * PI / 4)); g.beginPath(); g.ellipse(x, y, R * h, R * 1.3, 0, PI, 0); g.stroke(); } g.globalAlpha = 0.85 * al; g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, R * 0.84, R * 1.12, 0, PI * 1.12, PI * 1.34); g.stroke(); g.restore(); }
  G.glow(g, x, y - 46, 110, '#3ac8e8', 0.4 * al); if (q <= 0) { dome(0); dome(1); } else { dome(0); g.save(); g.translate(26 * q, 12 * q - 9 * q); g.rotate(0); dome(1); g.restore(); h = 1 - u01((V.gclk - a.end - 0.1) / 0.9); if (h > 0) G.streak(g, x - 130, y - 70, x + 130, y - 34, 7 * h, '#ffffff', h); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('law', big)], B = S.beats, Z = B[B.length - 1], Rr = 2.6 * 16;
  K.reg('law', big, { motion: big ? '막 안의 적과 아군을 뒤섞어 옮기기' : '푸른 막을 펴고 먼 적을 앞으로 옮기기',
    cast: function (c) {
      var a = c.lw = { cuts: [] }, s = c.dx < 0 ? -1 : 1; c.ls = s; con(c);
      c.dim(Z + 2.3).castPose(LW.b).sfx('ward').wash(LW.d, 0.07, Z); K.G.buzz(c, [16, 40, 16]);
      c.fx('a3lw_floor', { x: c.cx, y: c.cy, r: Rr, track: a, dur: Z + 3.0 }); c.fx('a3lw_shard', { x: c.cx, y: c.cy, r: Rr, track: a, glint: 1.35, dur: Z + 3.0 });
      c.fx('law_dome', { x: c.cx, y: c.cy, r: Rr, track: a, dur: Z + 1.25 });
      c.at(Math.max(0, B[0] - 0.1), function (c2) { if (!a.cancel) { c2.fx('law_snap', { x: c.ux, y: c.uy, s: s, dur: 0.35 }); c2.sfx('tellTick'); } });
    },
    cancel: function (c) { if (c.lw) c.lw.cancel = true; },
    beat: function (c, i, L) {
      var a = c.lw || (c.lw = { cuts: [] }), s = c.ls || 1;
      if (!i) c.fx('a3lw_dome', { x: c.cx, y: c.cy, track: a, dur: Z - B[0] + 3.4 });
      if (L) a.end = c.V.gclk;
      if (!i) { c.sfx('blink').shake(0.1).light(c.cx, c.cy, 40, LW.b, 0.5, 0.3); K.G.buzz(c, 24); c.hits(function (x, y) { c.burst(x, y, [LW.b, LW.w], c.lite ? 2 : 4, { spd: 30, up: 30, life: 0.4 }); }, 8); return; }
      var h = i === 1 ? Rr * 0.34 : Rr * 0.62; a.cuts.push([c.V.gclk, h]);
      c.fx('law_cut', { x: c.cx, y: c.cy, r: Rr, h: h, s: i === 2 ? -s : s, tilt: i === 2 ? 0.25 : 0, track: a, dur: 0.55 });
      c.fx('a3lw_sweep', { x: c.cx, y: c.cy, r: Rr, h: h, s: i === 2 ? -s : s, track: a, dur: 0.5 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [LW.w, LW.b], c.lite ? 2 : 5, { spd: 70, up: 20, life: 0.4 }); }, 8);
      c.sfx('slash').shake(L ? 0.3 : 0.16).stop(L ? 0.06 : 0.03).flash(LW.w, L ? 0.07 : 0.03); K.G.buzz(c, L ? [70, 40, 130] : 36);
      if (L) { c.fx('a3lw_slab', { x: c.cx, y: c.cy, track: a, R: 60, s: s, dur: 4.5 }); c.fx('a3lw_slab', { x: c.cx, y: c.cy, L: 0, up: 1, track: a, R: 60, s: s, big: big, dur: 2.3 }); c.at(1.74, function (c2) { if (a.cancel) return; c2.boom('quakeHit').shake(0.26); K.G.buzz(c2, [50, 30, 80]); }); }
      if (L) c.at(0.22, function (c2) { if (!a.cancel) { c2.sfx('iceBreak').shake(0.16); } });
      if (L) c.at(1.35, function (c2) { if (!a.cancel) { c2.sfx('tellTick').light(c.cx, c.cy, 44, LW.w, 0.5, 0.4); K.G.buzz(c2, 30); } });
    } });
});

// ── 샹크스 (둘째 마당에서 다시 그림 · 붓은 K.G): 발밑이 검붉게 그을리며 갈라지고, 검은 번개를 두른 기세가 겹겹이 번진다. 한 팔로 칼을 크게 한 바퀴 (각성은 반대로 한 번 더),
//   끝에 둘레가 한꺼번에 터지고 갈라진 금이 붉게 빛나다 식는다. 박자와 숫자는 그대로 ──
var SH = { r: '#c41e2a', d: '#22070c', p: '#ffe0d0', h: '#ff5a4a', st: '#e8ecf6' };
function shBolt(g, x0, y0, x1, y1, seed, a, w) {      // 검은 번개: 검은 심지 위에 붉은 빛과 옅은 심
  var n = 6, P = [], i, dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, j, A = g.globalAlpha;
  for (i = 0; i <= n; i++) { j = i && i < n ? (hs(i, seed) - 0.5) * 2 * (4 + L * 0.06) : 0; P.push([x0 + dx * i / n + nx * j, y0 + dy * i / n + ny * j]); }
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  [[SH.d, 3.4 * w, 0.9, 0], [SH.r, 1.9 * w, 0.9, 1], [SH.p, 0.6 * w, 0.9, 1]].forEach(function (q) { g.globalCompositeOperation = q[3] ? 'lighter' : 'source-over'; g.strokeStyle = q[0]; g.lineWidth = q[1]; g.globalAlpha = A * a * q[2]; g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); });
  g.restore();
}
function shCrater(Rr, C) {      // C: [번짐, 몸, 심] 빛깔 (없으면 샹크스의 붉은빛)
  C = C || [SH.r, SH.h, SH.p];      // 갈라진 땅을 한 번 구워 둔다: [검은 금, 붉게 달아오른 금, 반지름]
  if (typeof document === 'undefined') return null; var S2 = Math.ceil(Rr) + 8, O = [], pass, i, j, an, r, cv, q, P, b;
  for (pass = 0; pass < 2; pass++) {
    cv = document.createElement('canvas'); cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round'; if (pass) q.globalCompositeOperation = 'lighter';
    (pass ? [[C[0], 3, 0.5], [C[1], 1.2, 0.9], [C[2], 0.4, 0.8]] : [['#0a0305', 1.5, 0.5]]).forEach(function (Ly) {
      q.strokeStyle = Ly[0]; q.lineWidth = Ly[1]; q.globalAlpha = Ly[2]; q.beginPath();
      for (i = 0; i < 12; i++) {
        an = (i + hs(i, 1) * 0.7) / 12 * PI * 2; P = [[cos(an) * 4, sin(an) * 3]];
        for (j = 1; j <= 5; j++) { an += (hs(i * 7 + j, 2) - 0.5) * 0.5; r = Rr * j / 5 * (0.6 + 0.4 * hs(i, 3)); P.push([cos(an) * r, sin(an) * r * 0.8]); }
        q.moveTo(P[0][0], P[0][1]); for (j = 1; j <= 5; j++) q.lineTo(P[j][0], P[j][1]);
        b = P[2 + i % 2]; an += (i % 2 ? 1 : -1) * 0.9; q.moveTo(b[0], b[1]); q.lineTo(b[0] + cos(an) * Rr * 0.15, b[1] + sin(an) * Rr * 0.12); q.lineTo(b[0] + cos(an + 0.5) * Rr * 0.26, b[1] + sin(an + 0.5) * Rr * 0.2);
      }
      q.stroke();
    });
    O.push(cv);
  }
  O.push(S2); return O;
}
// 바닥: 검붉게 그을린 둘레, 기세가 번질 때마다 더 멀리 갈라지는 금, 끝난 뒤 붉게 빛나다 식는 금과 떠오르는 불티
X.kind('sh_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || typeof document === 'undefined') return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end : 0, fo = u01((p.dur - t) / 1.0), Rr = p.r, grow = out(t / 0.3), reach = Math.min(1, 0.45 + 0.55 * a.n / p.nw) * grow, pulse = a.n ? 1 - u01((now - a.at[a.n - 1]) / 0.5) : 0, cool = end ? 1 - u01(ue / 1.8) : 1, sh, R0, k;
  g.save(); g.globalAlpha *= u01(t * 10) * fo; g.translate(x, y + 3);
  R0 = Rr * 1.3 * Math.max(0.05, grow); sh = g.createRadialGradient(0, 0, 0, 0, 0, R0); sh.addColorStop(0, '#0a0305b4'); sh.addColorStop(0.6, '#16050890'); sh.addColorStop(0.85, '#22070c40'); sh.addColorStop(1, '#22070c00');
  g.save(); g.scale(1, 0.8); g.fillStyle = sh; g.fillRect(-R0, -R0, R0 * 2, R0 * 2); g.restore();
  if (!p.bk) p.bk = shCrater(Rr * 1.15);
  k = p.bk[2] * reach; g.imageSmoothingEnabled = true; g.drawImage(p.bk[0], -k, -k, k * 2, k * 2);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= cool * (0.35 + 0.65 * Math.max(pulse, end ? 1 : 0) * (end ? cool : 1)) * (0.85 + 0.15 * sin(tm * 6)); g.drawImage(p.bk[1], -k, -k, k * 2, k * 2); g.restore();
  G.glow(g, 0, 0, Rr * 0.7, SH.r, (0.25 + 0.3 * pulse) * cool, 0.8);
  if (!end) G.ring(g, 0, 0, Rr * grow, SH.r, 0.35, { w: 1, sq: 0.8, core: false });
  if (!V.lite) G.embers(g, 0, Rr * 0.5, Rr * 2, Rr * 1.1, tm * 1.2, 5, SH.h, end ? 12 : 7, (end ? cool : 0.8));
  g.restore();
} });
// 기세의 물결: 검은 심을 가진 붉은 고리가 둘레 끝까지 번지고, 그 앞을 검은 번개가 달린다. 돌과 먼지가 들뜬다
X.kind('sh_haki', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var Rr = Math.max(4, p.r * out(f * 1.25)), a = 1 - f, sd = V.calmN ? 3 : Math.floor(time * 18), i, an, r0, r1, A;
  g.save(); g.translate(x, y + 3); A = g.globalAlpha;
  g.save(); g.scale(1, 0.8); g.globalAlpha = A * a * 0.75; g.strokeStyle = SH.d; g.lineWidth = 7 * a + 2; g.beginPath(); g.arc(0, 0, Rr, 0, PI * 2); g.stroke(); g.restore();
  G.ring(g, 0, 0, Rr, SH.r, a, { w: 4.5 * a + 1, sq: 0.8 }); G.ring(g, 0, 0, Rr * 0.82, SH.h, a * 0.5, { w: 1.2, sq: 0.8, core: false });
  if (f < 0.25) G.glow(g, 0, -8, 26, SH.h, (1 - f / 0.25) * 0.7);
  for (i = 0; i < (V.lite ? 4 : 7 + p.i); i++) { an = i / (7 + p.i) * PI * 2 + hs(i, sd + p.i) * 0.7; r0 = Rr * (0.25 + 0.3 * hs(i, sd + 2)); r1 = Rr * (0.8 + 0.3 * hs(i, sd + 4)); shBolt(g, cos(an) * r0, sin(an) * r0 * 0.8 - 6, cos(an) * r1, sin(an) * r1 * 0.8 - 2, sd * 7 + i, a, 0.8); }
  if (!V.lite) { G.debris(g, 0, 2, f, 7 + p.i, '#4a2a26', { n: 7, r: p.r * 0.9, h: 14, s: 2.4 }); G.sparks(g, 0, -4, f, 11 + p.i, SH.h, { n: 8, r: p.r * 0.8, up: 0.5, len: 6 }); }
  g.restore();
} });
// 한 팔로 크게 한 바퀴: 붉은 초승달이 둘레를 돌고 날끝에 칼이 선다. 늦게 따라 도는 검은 망토 자락
X.kind('sh_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var dir = p.dir || 1, a = f < 0.7 ? 1 : (1 - f) / 0.3, grow = out(f / 0.62), h = p.a0 + dir * 6.1 * (grow - 0.5), Rr = p.r;
  g.save(); g.translate(x, y - 4);
  g.save(); g.scale(1, 0.8); moon(g, 0, 0, Rr * 0.5, h - 1.1 * dir, 1.5, Rr * 0.2, SH.d, a * 0.55); g.restore();      // 망토
  G.slash(g, 0, 0, p.a0, Rr, f, SH.r, { arc: 6.1, w: 0.26, dir: dir, sq: 0.8, stay: 0.38, tail: 0.7 });
  G.slash(g, 0, 0, p.a0, Rr * 0.9, f, SH.h, { arc: 6.1, w: 0.1, dir: dir, sq: 0.8, stay: 0.38, tail: 0.45 });
  if (f < 0.62) { g.save(); g.scale(1, 0.8); g.globalAlpha *= a; G.blade(g, cos(h) * Rr * 0.18, sin(h) * Rr * 0.18, h, Rr * 0.7, 1.8, SH.st, { hilt: '#3a1a16', guard: '#d8b450', glint: 0.9 }); g.restore(); }
  if (!V.lite && f < 0.62) G.sparks(g, cos(h) * Rr, sin(h) * Rr * 0.8, (f * 5) % 1, 3 + Math.floor(f * 5), SH.p, { n: 5, r: 16, up: 0.4, len: 5 });
  g.restore();
} });
// 베인 자리들 (한 조각이 모두 그린다)
X.kind('sh_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts, j, px, py; if (!G) return;
  for (j = 0; j < P.length; j++) { px = tx(P[j][0]); py = tx(P[j][1]) - 8; G.slash(g, px, py, p.i * 1.7 + j, p.big ? 17 : 12, f, j % 2 ? SH.h : SH.r, { arc: 2.4, w: 0.32, dir: j % 2 ? 1 : -1, stay: 0.5 }); if (f < 0.3) G.glow(g, px, py, 10, SH.p, (1 - f / 0.3) * 0.6); if (!V.lite) G.sparks(g, px, py, f, p.i * 3 + j, SH.p, { n: p.big ? 7 : 4, r: p.big ? 24 : 15, up: 0.4, len: 5, w: 1 }); }
} });
// 끝내기: 둘레가 한꺼번에 터진다. 밖으로 번지는 큰 고리 둘, 사방으로 뻗는 검은 번개, 솟는 돌과 불티
X.kind('sh_end', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, e = u01(t / 0.6), sd = V.calmN ? 2 : Math.floor(time * 18), i, an, k;
  g.save(); g.translate(x, y + 2);
  if (t < 0.14) G.glow(g, 0, -8, p.r * 1.1, SH.p, (1 - t / 0.14) * 0.7);
  G.ring(g, 0, 0, p.r * (0.5 + 1.2 * out(e)), SH.r, (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.8 });
  if (t > 0.1) { k = u01((t - 0.1) / 0.6); G.ring(g, 0, 0, p.r * (0.3 + 1.0 * out(k)), SH.h, (1 - k) * 0.8, { w: 2.4, sq: 0.8 }); }
  if (t < 0.5) for (i = 0; i < (V.lite ? 5 : 10); i++) { an = i / 10 * PI * 2 + hs(i, sd) * 0.5; shBolt(g, cos(an) * p.r * 0.3, sin(an) * p.r * 0.24 - 6, cos(an) * p.r * (1.1 + 0.4 * hs(i, 3)) * out(t / 0.15), sin(an) * p.r * (0.9 + 0.3 * hs(i, 3)) * out(t / 0.15) - 2, sd * 5 + i, 1 - t / 0.5, 1.1); }
  if (!V.lite && e < 1) { G.debris(g, 0, 0, u01(t / 0.9), 21, '#4a2a26', { n: 10, r: p.r * 1.3, h: 28, s: 3 }); G.sparks(g, 0, -6, e, 23, SH.p, { n: 16, r: p.r * 1.3, up: 0.6, len: 8 }); }
  g.restore();
} });
// 넷째 손질 (본보기와 한 장에 놓고 다시 매긴 뒤): 기본기의 끝내기. 한 바퀴 돈 칼을 앞으로 크게 내려치면 검붉은 날이 떨어지고,
//   앞쪽 땅이 세 갈래로 길게 찢겨 그 금을 따라 검은 번개가 달린다. 금은 붉게 빛나다 끝까지 남아 식는다.
X.kind('a3sh_chop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, R = 78, q = V.calmN ? 1 : out(u01(t / 0.12)), al = 1 - u01((t - 0.2) / (p.dur - 0.2)), aa = u01(al * 3);
  var s = cos(p.a) < 0 ? 1 : -1, sw = 2.5 * q, mid = p.a + s * 1.25 * (1 - q), w = R * 0.19 * al, cx = x - cos(p.a) * R * 0.5, cy = y - 6;
  g.save();
  if (!V.lite) G.glow(g, cx + cos(p.a) * R * 0.85, cy, R * 0.6, SH.r, 0.4 * al, 1.2);
  moon(g, cx, cy, R + 3, mid, sw, w + 4, SH.p, aa * 0.85); moon(g, cx, cy, R + 1.5, mid, sw * 0.985, w + 1.5, SH.h, aa); moon(g, cx, cy, R, mid, sw * 0.97, w, SH.r, aa); moon(g, cx, cy, R - w * 0.22, mid, sw * 0.93, w * 0.62, SH.d, aa);
  g.restore();
  if (t < 0.3) G.flare(g, cx + cos(p.a - s * 1.25 * (2 * q - 1)) * R, cy + sin(p.a - s * 1.25 * (2 * q - 1)) * R, 14 * (1 - t / 0.3) + 4, SH.p, 1 - t / 0.3);
} });
X.kind('a3sh_rend', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, q = V.calmN ? 1 : out(u01(t / 0.2)), al = u01((p.dur - t) / 0.8), hot = 1 - u01(t / 2.5), sd = V.calmN ? 3 : Math.floor(time * 16), m, i, a, L2, n = 11, px, py, qx, qy, k, lim;
  y += 4;
  if (!p.P) { p.P = []; for (m = 0; m < 3; m++) { a = p.a + (m - 1) * 0.42; L2 = m === 1 ? 118 : 92; var A = []; for (i = 0; i <= n; i++) { k = i / n; A.push([cos(a) * L2 * k - sin(a) * (i && i < n ? (hs(i, m + 2) - 0.5) * 20 : 0), sin(a) * L2 * k * 0.6 + cos(a) * (i && i < n ? (hs(i, m + 2) - 0.5) * 12 : 0)]); } p.P.push(A); } }
  for (m = 0; m < 3; m++) { a = p.a + (m - 1) * 0.42; G.soft(g, x + cos(a) * 56 * q, y + sin(a) * 34 * q, 34, '#0a0305', 0.5 * al, 0.5); }
  for (m = 0; m < 3; m++) { var A2 = p.P[m]; lim = q * n;
    g.save(); g.lineJoin = 'round';
    [['#0a0305', 3, 0.85, 0], [SH.r, 2, u01(hot * 1.5) * 0.9, 1], [SH.p, 0.6, hot * 0.8, 1]].forEach(function (Ly) { if (Ly[2] <= 0) return; g.globalCompositeOperation = Ly[3] ? 'lighter' : 'source-over'; g.strokeStyle = Ly[0]; g.lineWidth = Ly[1] * (m === 1 ? 1 : 0.8); g.globalAlpha = al * Ly[2]; g.beginPath();
      for (i = 0; i <= n && i <= lim; i++) g[i ? 'lineTo' : 'moveTo'](x + A2[i][0], y + A2[i][1]); g.stroke(); });
    g.restore();
    // 금을 따라 달리는 검은 번개
    if (t < 1.0 && !V.calmN) { k = Math.min(n - 1, Math.floor(((t * 2.2 + m * 0.3) % 1) * n)); px = x + A2[k][0]; py = y + A2[k][1] - 3; qx = x + A2[k + 1][0]; qy = y + A2[k + 1][1] - 9 - 8 * hs(k, sd); shBolt(g, px, py, qx, qy, sd * 3 + m, (1 - t) * 0.95, 1); }
  }
  if (hot > 0) G.glow(g, x + cos(p.a) * 40, y + sin(p.a) * 24, 44, SH.r, hot * 0.4 * al, 0.55);
  if (!V.lite) G.embers(g, x + cos(p.a) * 50, y - 6, 110, 50, (V.calmN ? 0 : time) * 1.2, 29, SH.h, 10, al * (0.35 + 0.65 * hot));
} });
// 기세에 내려앉은 땅 (한 번 구워 둔다): 둥글게 꺼진 자리의 돌판들이 가운데를 보고 비스듬히 들려 있다. 단 쪽은 틈마다 검붉은 빛
function shSlab(R, hot) {
  return bake('sh_slab' + R + hot, R * 2.7, R * 1.9, R * 1.35, R * 0.95, function (q) {
    var L, i, j, n, a, b, r0, r1, P; if (hot) { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#ff1a2a'; q.shadowBlur = 9; }
    function pt(a, r) { return [cos(a) * r, sin(a) * r * 0.62]; }
    if (!hot) { q.save(); q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.3); gr.addColorStop(0, '#0e0508f0'); gr.addColorStop(0.75, '#16090ce0'); gr.addColorStop(1, '#16090c00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.3, 0, PI * 2); q.fill(); q.restore(); }
    for (L = 0; L < 3; L++) { n = [7, 11, 16][L]; r0 = R * [0.14, 0.46, 0.78][L]; r1 = R * [0.43, 0.75, 1.1][L]; for (i = 0; i < n; i++) { a = (i + 0.07 + 0.12 * hs(i, L)) / n * PI * 2 + L * 0.3; b = (i + 0.9 - 0.1 * hs(i, L + 4)) / n * PI * 2 + L * 0.3; var k = 1 + 0.12 * (hs(i, L + 7) - 0.5), m = (a + b) / 2, up = (2 + 5 * hs(i, L + 9)) * (L === 2 ? 1.5 : 0.8);
      P = [pt(a, r0 * k), pt(m, r0 * k * 0.97), pt(b, r0 * k), pt(b - 0.03, r1 * k), pt(m + 0.05, r1 * k * (L === 2 ? 1.08 : 1)), pt(a + 0.03, r1 * k)];
      if (hot) { q.strokeStyle = '#ff2a3a'; q.globalAlpha = 0.85; q.lineWidth = 2.2; q.beginPath(); P.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); q.stroke(); q.strokeStyle = '#ffc0b0'; q.lineWidth = 0.7; q.globalAlpha = 1; q.stroke(); continue; }
      q.fillStyle = '#0a0405'; q.beginPath(); P.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1] + 1.5); }); q.closePath(); q.fill(); q.fillStyle = ['#4a3a34', '#5a463c', '#3e302c'][i % 3]; q.beginPath(); P.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1] - (j > 2 ? up : 0)); }); q.closePath(); q.fill();
      q.fillStyle = '#2a1c18'; q.beginPath(); q.moveTo(P[3][0], P[3][1] - up); q.lineTo(P[4][0], P[4][1] - up); q.lineTo(P[5][0], P[5][1] - up); q.lineTo(P[5][0], P[5][1] + 1); q.lineTo(P[4][0], P[4][1] + 1); q.lineTo(P[3][0], P[3][1] + 1); q.closePath(); if (sin(m) > -0.2) q.fill(); q.strokeStyle = '#a08878'; q.globalAlpha = 0.75; q.lineWidth = 1; q.beginPath(); q.moveTo(P[5][0], P[5][1] - up); q.lineTo(P[4][0], P[4][1] - up); q.lineTo(P[3][0], P[3][1] - up); q.stroke(); q.globalAlpha = 1; } } });
}
// 검은 번개 한 줄기: 검은 심을 붉은 빛이 감싼다 (기세의 번개)
function shSkyBolt(g, G, x0, y0, x1, y1, a, sd, w) {
  var n = 9, i, P = [], dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, j; if (!(a > 0)) return; for (i = 0; i <= n; i++) { j = i && i < n ? (hs(i, sd) - 0.5) * L * 0.2 : 0; P.push([x0 + dx * i / n - dy / L * j, y0 + dy * i / n + dx / L * j]); }
  function go(c, lw, al, add) { g.save(); g.globalAlpha *= al * a; if (add) g.globalCompositeOperation = 'lighter'; g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'miter'; g.beginPath(); P.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); i = 3 + abs(Math.floor(sd)) % 3; g.moveTo(P[i][0], P[i][1]); g.lineTo(P[i][0] + dx * 0.16 + dy * 0.14, P[i][1] + dy * 0.16 - dx * 0.14); g.moveTo(P[6][0], P[6][1]); g.lineTo(P[6][0] + dx * 0.14 - dy * 0.12, P[6][1] + dy * 0.14 + dx * 0.12); g.stroke(); g.restore(); }
  go('#ff1a2e', w * 3.4, 0.35, 1); go('#ff3a44', w * 1.9, 0.95, 1); go('#12020a', w, 1, 0);
}
X.kind('a3sh_crush', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.6) / 2.6), k = V.calmN ? 1 : G.back(u01(t / 0.22)), i, a, q, r; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.9, '#10040a', 0.6 * al, 0.62); put(g, shSlab(R, 0), x, y, k, k, al); put(g, shSlab(R, 1), x, y, k, k, al * (0.14 + 0.86 * hot) * (0.85 + 0.15 * sin(tm * 8)), 1);
    if (!V.calmN) for (i = 0; i < 4; i++) { q = (tm * 1.3 + i * 0.25) % 1; if (q > 0.3) continue; a = hs(Math.floor(tm * 1.3 + i * 0.25), i) * PI * 2; r = R * 0.9; shSkyBolt(g, G, x + cos(a) * r * 0.3, y + sin(a) * r * 0.2, x + cos(a) * r, y + sin(a) * r * 0.62, (1 - q / 0.3) * al, i * 7 + Math.floor(tm * 1.3), 1.3); } return; }
  if (V.calmN) return;      // 위층: 사방과 하늘로 뻗는 검은 번개, 붉은 기세의 반구
  if (t < 0.5) { a = t / 0.5; G.glow(g, x, y - 10, R * 2.4, '#ff1a2e', 0.55 * (1 - a)); for (i = 0; i < 2; i++) { q = u01(t / 0.5 - i * 0.14); G.ring(g, x, y - 4, 12 + R * (2.3 - i * 0.5) * out(q), i ? '#ffd0c8' : '#ff2a3a', (1 - q) * 0.95, { w: (i ? 2.4 : 7) * (1 - q) + 0.8, sq: 0.66 }); } }
  for (i = 0; i < 11; i++) { q = (t - hs(i, 4) * 0.3) / 0.36; if (q <= 0 || q >= 1) continue; a = i / 11 * PI * 2 + 0.3; r = i % 2 ? 190 : 130; shSkyBolt(g, G, x + cos(a) * 18, y - 12 + sin(a) * 12, x + cos(a) * r, y - 20 + sin(a) * r * (sin(a) < 0 ? 1.15 : 0.6), 1 - q * q, i * 3 + Math.floor(q * 3), (i % 2 ? 3.6 : 2.6) * (1 - q * 0.6)); }
  if (!V.lite) { G.debris(g, x, y, u01(t / 1.1), 6, '#6a5448', { n: 13, r: R * 1.3, h: 84, s: 4.4, dark: '#1a0e0c' }); G.embers(g, x, y, R * 2, 110, tm * 1.1, 4, '#ff4a50', 12, u01((p.dur - t) / 0.6)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('shanks', big)], B = S.beats, n = B.length, Rr = (big ? 3.4 : 2.5) * 16, NW = big ? 4 : 2, Z = B[n - 1];
  K.reg('shanks', big, { motion: big ? '기세 네 겹과 두 바퀴 베기' : '기세 두 번과 한 팔 한 바퀴 베기',
    cast: function (c) {
      var a = c.sh = { n: 0, at: [] }; con(c);
      c.dim(Z + (big ? -0.3 : 2.2)).castPose(SH.r).sfx('dark').wash(SH.d, 0.08, Z).pose('sink', B[0], 3); K.G.buzz(c, [20, 30, 20]);
      c.fx('sh_field', { x: c.ux, y: c.uy, track: a, r: big ? Rr : Rr * 1.2, nw: NW, dur: Z + (big ? 2.3 : 2.9) });
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '물러서라.', s: c.dx < 0 ? -1 : 1, dur: 0.8 });
    },
    cancel: function (c) { if (c.sh) c.sh.cancel = true; },
    beat: function (c, i, L) {
      var a = c.sh || (c.sh = { n: 0, at: [] }), spin = i >= NW, pts = [];
      a.n = i + 1; a.at[i] = c.V.gclk; if (L) a.end = c.V.gclk;
      c.hits(function (x, y) { pts.push([x, y]); }, 10);
      if (!spin) {
        c.fx('sh_haki', { x: c.ux, y: c.uy, r: Rr, i: i, track: a, dur: 0.6 }); c.sfx('dark').boom('quakeHit').shake(0.1 + 0.03 * i).light(c.ux, c.uy, 40, SH.r, 0.5, 0.3); K.G.buzz(c, 26);
        if (pts.length) c.fx('sh_nick', { x: pts[0][0], y: pts[0][1], pts: pts, i: i, dur: 0.28 });
        if (big && i === 3) c.wash(SH.d, 0.1, 0.4);
        return;
      }
      c.fx('sh_spin', { x: c.ux, y: c.uy, r: Rr, a0: big && L ? PI : 0, dir: big && L ? -1 : 1, track: a, dur: 0.5 }); c.pose('spin', 0.3, 3);
      if (pts.length) c.fx('sh_nick', { x: pts[0][0], y: pts[0][1], pts: pts, i: i, big: 1, dur: 0.4 });
      c.hits(function (x, y) { c.burst(x, y, [SH.r, SH.p, SH.d], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.4 }); }, 10);
      c.sfx('slash').shake(L ? 0.34 : 0.2).stop(L ? 0.07 : 0.03); K.G.buzz(c, L ? [80, 40, 150] : 40);
      if (L && !big) c.at(0.3, function (c2) { if (a.cancel) return; var da = c.dx < 0 ? PI : 0;
        c2.fx('a3sh_chop', { x: c.ux, y: c.uy, a: da, track: a, dur: 0.5 }); c2.fx('a3sh_rend', { x: c.ux, y: c.uy, a: da, track: a, dur: 2.7 });
        c2.sfx('slash').boom('slam').shake(0.36).stop(0.07).flash(SH.p, 0.06); K.G.buzz(c2, [80, 40, 150]); });
      if (L && big) c.fx('p3_sh_sky', { x: c.ux, y: c.uy, track: a, d: 0.1, dur: 4.2 });
      if (L) c.at(0.16, function (c2) { if (a.cancel) return; c2.fx('a3sh_crush', { x: c.ux, y: c.uy, track: a, R: big ? 74 : 62, dur: 4.4 }); c2.fx('a3sh_crush', { x: c.ux, y: c.uy, L: 1, up: 1, track: a, R: big ? 74 : 62, dur: 1.5 }); c2.fx('sh_end', { x: c.ux, y: c.uy, r: Rr, track: a, dur: 1.0 }); c2.boom('quakeHit').flash(SH.p, 0.08).shake(0.3).light(c.ux, c.uy, 44, SH.h, 0.7, 0.5); });
    } });
});

// ── 마르코 (셋째 손질에서 다시 그림 · 붓은 K.G): 몸에 푸른 불이 붙고, 빛으로 된 푸른 불새가 날개를 펴며 떠오른다. 깃 하나하나가 불의 줄기 (짙은 파랑 번짐 · 하늘빛 몸 · 금빛 심지).
//   불새는 둘레를 낮게 돌며 불의 띠와 긴 꼬리를 끌고, 지날 때마다 아군에게 따뜻한 불꽃이 오르고 적에게 불티가 튄다. 끝에 가운데로 내려앉아 푸른 불의 반구와 불 고리가 번지고,
//   큰 깃털이 천천히 내려앉는다 (각성은 화면 위까지 푸른 불기둥). 박자와 숫자는 그대로 ──
var MC = { b: '#3ad0ff', d: '#0a2a48', y: '#fff2a8', m: '#1a6ae0', F: ['#1a6ae0', '#3ad0ff', '#fff2a8'] };
function mcFeather(g, L, w, C) {      // 깃 하나 (오른쪽으로 뻗는다): 짙은 테 · 하늘빛 몸 · 금빛 심지. 불꽃처럼 끝이 휘어 가늘어진다
  for (var k = 0; k < 3; k++) { var q = k === 0 ? 1 : k === 1 ? 0.74 : 0.4, l = L * (k === 2 ? 0.8 : 1); g.fillStyle = C[k]; g.beginPath(); g.moveTo(0, -w * 0.5 * q); g.quadraticCurveTo(l * 0.5, -w * 1.25 * q, l, -w * 0.25); g.quadraticCurveTo(l * 0.55, w * 0.7 * q, 0, w * 0.5 * q); g.closePath(); g.fill(); }
}
function mcBird(G, g, x, y, ang, s, flap, a) {      // 불새 한 마리 (ang 쪽으로 난다): 깃 다섯씩의 두 날개, 세 가닥 꼬리, 금빛 몸과 머리. 덧칠이 아니라 칠한 그림 위에 번짐 한 겹
  var i, k, side, C = [MC.m, MC.b, MC.y];
  G.glow(g, x, y, 30 * s, MC.m, 0.4 * a); G.glow(g, x, y, 16 * s, MC.b, 0.35 * a);
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s * 0.9); g.globalAlpha *= a;
  for (i = -1; i <= 1; i++) { g.save(); g.translate(-5, i * 1.6); g.rotate(PI + i * (0.22 + 0.06 * flap)); mcFeather(g, 19 - Math.abs(i) * 4, 4.4, C); g.restore(); }      // 꼬리
  for (side = -1; side <= 1; side += 2) for (i = 4; i >= 0; i--) { k = i / 4; g.save(); g.translate(1 - k * 7, side * 2); g.rotate(side * (1.5 - k * 0.95 + flap * (0.34 - k * 0.2) + 0.05 * sin(flap * 3 + i * 1.7))); mcFeather(g, 25 - 8 * k * k, 6.4 - 1.6 * k, i < 1 ? [MC.d, MC.m, MC.b] : C); g.restore(); }      // 날개: 앞깃이 길고 짙다
  g.fillStyle = MC.m; g.beginPath(); g.ellipse(0, 0, 8.4, 4.6, 0, 0, PI * 2); g.fill(); g.fillStyle = MC.b; g.beginPath(); g.ellipse(0.6, 0, 7, 3.6, 0, 0, PI * 2); g.fill(); g.fillStyle = MC.y; g.beginPath(); g.ellipse(1.6, -0.4, 4.4, 2, 0, 0, PI * 2); g.fill();      // 몸
  g.fillStyle = MC.m; g.beginPath(); g.arc(9.4, 0, 3.6, 0, PI * 2); g.fill(); g.fillStyle = MC.b; g.beginPath(); g.arc(9.6, 0, 2.7, 0, PI * 2); g.fill(); g.fillStyle = MC.y; g.beginPath(); g.moveTo(11.6, -1.3); g.lineTo(16.4, 0); g.lineTo(11.6, 1.3); g.closePath(); g.fill();      // 머리와 부리
  g.fillStyle = MC.y; g.beginPath(); g.moveTo(8, -2.6); g.quadraticCurveTo(5, -7, 1.4, -6.4); g.quadraticCurveTo(5, -4.6, 6.4, -2); g.closePath(); g.fill();      // 볏
  g.restore(); G.glow(g, x, y, 7 * s, '#ffffff', 0.5 * a);
}
X.kind('mc_wing', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, turn = p.turn || 1, run = p.dur - p.t0 - 0.12, f2 = u01((t - p.t0) / run), up = G.back(u01(t / p.t0)), an = p.a0 + f2 * PI * 2 * turn, land = u01((f2 - 0.86) / 0.14), Rr = p.r * G.io(u01(f2 * 7)) * (1 - land * land), s = (p.big ? 1.35 : 1) * (0.35 + 0.65 * up) * (1 - 0.3 * land);
  var cx = x + cos(an) * Rr, cy = y - 13 - 6 * up * (1 - land) + sin(an) * Rr * 0.5, a = u01(t / 0.08) * u01((p.dur - t) / 0.12), tm = V.calmN ? 0 : time, flap = sin(tm * 13), i, b, k, fly = an + PI / 2 * (turn > 0 ? 1 : -1), fx2 = cos(fly), fy2 = sin(fly) * 0.5, n;
  g.save(); g.globalAlpha *= a;
  if (f2 > 0) { G.ring(g, x, y + 4, p.r, MC.b, 0.3 * (1 - land), { w: 1, sq: 0.5, core: false });
    n = V.lite ? 9 : 18; for (i = 1; i < n; i++) { b = an - i * 0.12 * turn; if ((an - b) / turn > f2 * PI * 2) break; k = 1 - i / n;      // 지나간 길: 바닥의 불 띠와 공중의 긴 꼬리
      G.glow(g, x + cos(b) * Rr, y + 4 + sin(b) * Rr * 0.5, 8 * k + 2, MC.m, 0.5 * k, 0.5); if (i % 2) G.fire(g, x + cos(b) * Rr, y + 6 + sin(b) * Rr * 0.5, 7, 12 * k + 3, tm * 2 + i, i, 0.75 * k, MC.F);
      if (i < 9) G.glow(g, x + cos(b) * Rr, cy + (sin(b) - sin(an)) * Rr * 0.5 + i * 0.6, (6 - i * 0.5) * s, i % 3 ? MC.b : MC.y, 0.7 * k); } }
  G.shadow(g, cx, y + 2 + sin(an) * Rr * 0.5, 11 * s, 0.25);
  mcBird(G, g, cx, cy, f2 > 0 ? Math.atan2(fy2, fx2) : -PI / 2, s, flap, 1);
  if (!V.lite) { G.embers(g, cx, cy + 8, 30 * s, 28, tm * 2, 5, MC.b, 6, 0.9); G.sparks(g, cx, cy, (t * 7) % 1, 3 + Math.floor(t * 7), MC.y, { n: 4, r: 16, up: 0.5, len: 4 }); }
  g.restore();
} });
X.kind('mc_body', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이의 발밑: 그을린 바닥 위의 푸른 불과 떠오르는 빛가루
  var G = K.G; if (!G) return; var a = fade(f, 0.08, 0.25), tm = V.calmN ? 0 : time; g.save(); g.globalAlpha *= a; G.soft(g, x, y + 4, p.r * 1.25, '#04101c', 0.5, 0.6); G.pool(g, x, y + 4, 26, MC.b, 0.6); G.fire(g, x, y + 7, 20, 24, tm * 1.8, 3, 0.5, MC.F); if (!V.lite) G.embers(g, x, y + 6, 30, 42, tm * 1.5, 7, MC.y, 6, 0.9); g.restore();
} });
X.kind('mc_pass', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지나갈 때: 아군에게 오르는 따뜻한 불꽃, 적에게 튀는 불티 (한 조각이 모두)
  var G = K.G; if (!G) return; var A = p.al, F = p.fo, i, px, py, tm = V.calmN ? 0 : time;
  for (i = 0; i < A.length; i++) { px = tx(A[i][0]); py = tx(A[i][1]); G.pool(g, px, py + 4, 12, MC.b, (1 - f) * 0.6); G.pillar(g, px, py + 5, 3, 30 * out(f * 2), MC.y, (1 - f) * 0.4); G.fire(g, px, py + 6, 12, 14 * sin(PI * f), tm * 2, i + 2, 0.7 * (1 - f), MC.F); if (!V.lite) G.embers(g, px, py + 4, 14, 26, tm * 2, i + 3, MC.y, 3, 1 - f); }
  for (i = 0; i < F.length; i++) { px = tx(F[i][0]); py = tx(F[i][1]) - 8; G.slash(g, px, py, p.i * 1.7 + i, p.last ? 15 : 11, f, MC.b, { arc: 2.3, w: 0.28, dir: (p.i + i) % 2 ? 1 : -1 }); G.ring(g, px, py + 10, 4 + (p.last ? 16 : 11) * out(f), MC.b, (1 - f) * (1 - f), { w: 1.6 }); if (!V.lite) G.sparks(g, px, py, f, i + 9, MC.y, { n: 5, r: 16, up: 0.5, len: 5 }); }
} });
X.kind('mc_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내려앉음: 푸른 불의 반구, 번지는 불 고리, 둘레에서 잦아드는 불, 천천히 내려앉는 큰 깃털
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.7), tm = V.calmN ? 0 : time, i, an, r, k, gr, R = (p.r * 0.7) * G.back(t / 0.24), da = 1 - u01((t - 0.25) / 0.4), burn = u01(t * 6) * (1 - u01((t - 0.8) / 0.9));
  if (t < 0.1) G.glow(g, x, y - 8, 40, '#ffffff', (1 - t / 0.1) * 0.45);
  if (p.big && t < 0.9) G.pillar(g, x, y + 5, 7 + 12 * (1 - t / 0.9), Math.max(110, y - V.cam.y + 20) * G.back(t / 0.18), MC.b, (1 - u01((t - 0.35) / 0.55)) * 0.85);
  if (da > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= da; gr = g.createRadialGradient(x, y - 6, 0, x, y - 6, R); gr.addColorStop(0, MC.y + '90'); gr.addColorStop(0.3, MC.b + '80'); gr.addColorStop(0.7, MC.b + '70'); gr.addColorStop(0.9, MC.m + '60'); gr.addColorStop(1, MC.m + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 6, R, 0, PI * 2); g.fill(); g.restore(); }
  G.ring(g, x, y + 4, 10 + (p.r + 16) * out(e), MC.b, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.5 }); if (t > 0.08) G.ring(g, x, y + 4, 6 + p.r * out(u01((t - 0.08) / 0.7)), MC.y, (1 - u01((t - 0.08) / 0.7)) * 0.7, { w: 1.8, sq: 0.5 });
  if (burn > 0) for (i = 0; i < (V.lite ? 7 : 14); i++) { an = i / 14 * PI * 2 + 0.2; r = p.r * (0.55 + 0.45 * out(e)); G.fire(g, x + cos(an) * r, y + 6 + sin(an) * r * 0.5, 9, (11 + 6 * hs(i, 3)) * burn, tm * 2, i, 0.8 * burn, MC.F); }      // 둘레에서 잦아드는 불
  if (!V.lite && e < 1) G.sparks(g, x, y - 6, e, 13, MC.y, { n: 14, r: p.r * 1.3, up: 0.7, len: 7 });
  for (i = 0; i < (V.lite ? 4 : 8); i++) {      // 큰 깃털: 좌우로 흔들리며 천천히 내려앉는다
    k = u01((t - 0.15 - i * 0.05) / (p.dur - 0.5)); if (k <= 0 || k >= 1) continue; an = sin(k * 7 + i * 1.9) * 0.7; r = [x + (hs(i, 5) - 0.5) * p.r * 2 + sin(k * 6 + i) * 7, y - 46 + 52 * k - 10 * hs(i, 7)];
    g.save(); g.translate(r[0], r[1]); g.rotate(an + 0.6); g.globalAlpha *= sin(PI * k) * 0.95;
    g.fillStyle = MC.m; g.beginPath(); g.moveTo(0, -7.4); g.quadraticCurveTo(3.8, -2, 1.2, 7.4); g.quadraticCurveTo(-3.8, -2, 0, -7.4); g.fill(); g.fillStyle = MC.b; g.beginPath(); g.moveTo(0, -6.4); g.quadraticCurveTo(2.8, -2, 0.8, 6); g.quadraticCurveTo(-2.8, -2, 0, -6.4); g.fill();
    g.fillStyle = MC.y; g.beginPath(); g.moveTo(0, -5); g.quadraticCurveTo(1, -1, 0.5, 6.4); g.quadraticCurveTo(-0.6, -1, 0, -5); g.fill(); g.restore(); G.glow(g, r[0], r[1], 6, MC.b, 0.4 * sin(PI * k));
  }
} });
// 푸른 불꽃 날개 한 장 (한 번 구워 둔다 · 밑동이 원점, 오른쪽으로 펴진다): 깃 대신 불길이 길게 흐르고 끝은 노랗게 탄다
function mcPinion() {
  return bake('mc_pin', 128, 140, 12, 104, function (q) { var L, i, n; [[9, 118, 17, ['#0a3a9a', '#1a8af0', '#ffe04a']], [8, 90, 14, ['#1a7ae8', '#4ad0ff', '#fff0a0']], [6, 58, 11, ['#6ae8ff', '#d8fbff', '#ffffff']]].forEach(function (F, m) { n = F[0]; for (i = 0; i < n; i++) { var u = i / (n - 1), a = -1.42 + 1.9 * u, len = F[1] * (0.78 + 0.3 * sin(PI * Math.min(1, u + 0.2))) * (0.9 + 0.2 * hs(i, m)), w = F[2]; q.save(); q.rotate(a); function fl(k) { q.beginPath(); q.moveTo(-4, 0); q.bezierCurveTo(len * 0.25, -w - k, len * 0.55, -w * 0.2 - k, len * 0.74, -w * 0.75 - k); q.quadraticCurveTo(len * 0.9, -w * 1.1, len + k * 2, -w * 1.5); q.bezierCurveTo(len * 0.92, -w * 0.2, len * 0.86, w * 0.1, len * 0.66, w * 0.3 + k); q.bezierCurveTo(len * 0.44, w * 0.5 + k, len * 0.2, w * 0.9 + k, -4, 0); q.closePath(); } q.shadowColor = '#2ac0ff'; q.shadowBlur = m ? 0 : 12; var gr = q.createLinearGradient(0, 0, len, 0); gr.addColorStop(0, F[3][1]); gr.addColorStop(0.6, F[3][1]); gr.addColorStop(0.8, F[3][0]); gr.addColorStop(1, F[3][2]); if (!m) { q.fillStyle = '#06245c'; fl(1.1); q.fill(); q.shadowBlur = 0; } q.fillStyle = gr; fl(0); q.fill(); q.strokeStyle = m ? '#ffffff' : '#8ae8ff'; q.globalAlpha = 0.55; q.lineWidth = 1; q.stroke(); q.globalAlpha = 1; q.restore(); } }); });
}
function mcGround(R) {      // 땅에 남는 치유의 불자리: 맞닿은 두 날개가 둥글게 감싼 무늬
  return bake('mc_gr' + R, R * 2.5, R * 1.7, R * 1.25, R * 0.85, function (q) { var i, s, m; q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.15); gr.addColorStop(0, '#3ad0ff80'); gr.addColorStop(0.7, '#0a3a7ab0'); gr.addColorStop(1, '#0a3a7a00'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.15, 0, PI * 2); q.fill(); for (m = 0; m < 3; m++) for (s = -1; s <= 1; s += 2) for (i = 0; i < 9; i++) { var a = PI / 2 - s * (0.16 + i / 9 * 2.9), r = R * [1, 0.74, 0.5][m], L = R * [0.5, 0.4, 0.3][m], w = R * [0.13, 0.11, 0.09][m]; q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(a - s * 1.25); q.beginPath(); q.moveTo(-L * 0.5, 0); q.quadraticCurveTo(0, -w, L * 0.6, 0); q.quadraticCurveTo(0, w, -L * 0.5, 0); q.fillStyle = ['#1668c8', '#2aa8f0', '#a8f0ff'][m]; q.globalAlpha = 0.95; q.fill(); q.strokeStyle = ['#8ae8ff', '#e0fcff', '#fff6b0'][m]; q.lineWidth = 1.2; q.stroke(); q.restore(); } });
}
X.kind('a3mc_wrap', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 1.0), k = V.calmN ? 1 : G.back(u01(t / 0.4)), i, a, s, e, op, sc, fl, W = mcPinion(); y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.6, '#04142c', 0.4 * al, 0.62); put(g, K.w3.lit(mcGround(R), 0.28), x, y, k, k, al); for (i = 0; i < (V.lite ? 7 : 13); i++) { a = i / 13 * PI * 2; G.fire(g, x + cos(a) * R * 1.04, y + sin(a) * R * 0.64 + 2, 12, (17 + 8 * hs(i, 3)) * (sin(a) > 0.3 ? 0.65 : 1) * k, tm, i, al * 0.9, ['#1a7af0', '#4ad8ff', '#fff6a8']); } if (!V.lite) G.embers(g, x, y, R * 2, 100, tm * 0.9, 9, i % 2 ? MC.b : '#8af0ff', 15, al); return; }
  if (V.calmN) return; fl = 1 - u01((t - 1.25) / 0.45); if (fl <= 0) return; op = G.back(u01(t / 0.34)); e = G.io(u01((t - 0.5) / 0.4)); sc = (p.big ? 1.12 : 0.92) * op;      // 두 날개가 하늘까지 솟았다가 안쪽으로 접히며 우리 편을 품는다
  G.glow(g, x, y - 50, 110, MC.b, 0.45 * fl); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * R * 0.72, y - 6); g.scale(s * sc * (1 - 1.62 * e), sc * (1.05 + 0.12 * e)); g.rotate(-0.12 + 0.07 * sin(t * 11)); put(g, W, 0, 0, 1, 1, fl * (0.95 - 0.35 * e)); g.restore(); }
  a = u01((t - 0.72) / 0.55); if (a > 0 && a < 1) { G.ring(g, x, y, 14 + R * 1.6 * out(a), '#a8f4ff', (1 - a) * (1 - a), { w: 7 * (1 - a) + 1, sq: 0.62 }); G.glow(g, x, y - 20, 90, '#ffffff', 0.7 * (1 - a) * (1 - a)); G.pillar(g, x, y, 24 * (1 - a), 180, '#5ae0ff', 0.8 * (1 - a)); } if (!V.lite) for (i = 0; i < 12; i++) { a = (t * 0.9 + hs(i, 2)) % 1; G.glow(g, x + (hs(i, 3) - 0.5) * 170, y - 150 * a, 3.6 * (1 - a) + 1, i % 3 ? '#5ae0ff' : '#fff0a0', fl * sin(PI * a)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('marco', big)], B = S.beats, Rr = (big ? 3 : 2) * 16, Z = B[B.length - 1];
  K.reg('marco', big, { motion: big ? '푸른 불새가 되어 아군을 태우고 크게 돌기' : '푸른 불꽃 날개로 둘레를 한 바퀴',
    cast: function (c) { con(c); c.dim(Z + (big ? -0.3 : 0.9)).castPose(MC.b).sfx('holy'); K.G.buzz(c, [14, 40, 14]); c.ring(c.ux, c.uy + 0.3, 30, MC.b, { dur: 0.5 });
      c.fx('mc_body', { x: c.ux, y: c.uy, r: Rr, dur: Z + 0.5 });
      c.fx('mc_wing', { x: c.ux, y: c.uy, r: Rr, a0: 0, turn: big ? 1.4 : 1, big: big, t0: B[0] - 0.08, dur: Z + 0.12 }); },
    beat: function (c, i, L) {
      var A = [], F = [];
      c.who(true, function (x, y) { A.push([x, y]); }, 8); c.hits(function (x, y) { F.push([x, y]); }, 8);
      c.fx('mc_pass', { x: c.ux, y: c.uy, al: A, fo: F, last: L, i: i, dur: 0.6 });
      c.sfx(L ? 'holy' : 'swoosh').shake(L ? 0.3 : 0.1 + 0.02 * i).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [70, 40, 130] : 22);
      if (L && big) c.fx('p3_mc_rain', { x: c.ux, y: c.uy, d: 0.3, dur: 4.3 });
      if (L) { c.fx('a3mc_wrap', { x: c.ux, y: c.uy, R: big ? 74 : 60, dur: 4.6 }); c.fx('a3mc_wrap', { x: c.ux, y: c.uy, L: 0, up: 1, R: big ? 74 : 60, big: big, dur: 1.75 }); c.fx('mc_land', { x: c.ux, y: c.uy, r: Rr, big: big, dur: 2.2 }); c.boom('fire').flash(MC.y, 0.07).wash(MC.b, 0.06, 0.5).light(c.ux, c.uy, Rr, MC.b, 0.7, 0.5); c.at(0.25, function (c2) { c2.shake(0.14); }); }
    } });
});

// 빛의 몸과 탄환은 같은 경로를 쓴다. 선두가 방향을 틀 때 이전 마디에서 탄이 갈라져 실제 연쇄 적에게 닿는다.
function prism(g, x, y, dx, dy, w, a, lite) {
  var d = sqrt(dx * dx + dy * dy) || 1, nx = -dy / d, ny = dx / d;
  function tip(k, h, c, alpha) {
    g.fillStyle = c; g.globalAlpha = a * alpha;
    g.beginPath(); g.moveTo(x - dx * k, y - dy * k);
    g.lineTo(x + nx * h, y + ny * h); g.lineTo(x + ny * h * 1.8, y - nx * h * 1.8);
    g.lineTo(x - nx * h, y - ny * h); g.fill();
  }
  if (!lite) tip(1, w * 1.7, '#ff9c21', 0.44);
  tip(0.85, w, '#ffe52b', 1); tip(0.58, w * 0.58, '#fffde3', 1);
}
// 유리의 두 면을 다른 색으로 잘라 낸다. 진행 방향으로 길게 뻗는 심과 수직인 섬광.
function kzGlint(g, x, y, r, a, big) {
  g.save(); g.translate(Math.round(x), Math.round(y)); g.globalAlpha = a;
  if (r > 7) {
    g.fillStyle = '#ffbe2c';
    for (var i = 0; i < 4; i++) {
      g.fillRect(3, 3, 2, 2); g.fillRect(6, 6, 1, 1); g.rotate(PI / 2);
    }
  }
  g.fillStyle = big ? '#65f8ff' : '#ff891e';
  g.fillRect(-r, -1, 2 * r, 2); g.fillRect(-1, -r, 2, 2 * r);
  g.fillStyle = '#ffed4b'; g.fillRect(-3, -2, 6, 4); g.fillRect(-2, -3, 4, 6);
  g.fillStyle = '#fffef4'; g.fillRect(-r, -0.5, 2 * r, 1);
  g.fillRect(-0.5, -r, 1, 2 * r); g.fillRect(-1.5, -1.5, 3, 3); g.restore();
}
function kzBolt(g, x, y, dx, dy, a, big) {
  g.save(); g.translate(x, y); g.rotate(atan2(dy, dx)); g.globalAlpha = a;
  function band(c, l, t, w, h) { g.fillStyle = c; g.fillRect(l, t, w, h); }
  if (big) {
    band('#6afaff', -14, -6, 10, 1); band('#d6ffff', -7, -5, 8, 1);
    band('#26cfec', -13, 5, 12, 1); band('#befbff', -4, 4, 7, 1);
  }
  band('#df5721', -10, -2, 15, 5); band('#ff9922', -6, -3, 9, 7);
  band('#ffc423', -4, -4, 5, 8); band('#ffe733', -13, -2, 17, 4);
  band('#ffffab', -7, -3, 8, 2); band('#ffec53', 2, -1, 5, 2);
  band('#ffffff', -16, -1, 22, 1); band('#fffef5', -5, -2, 7, 3);
  band('#ffb619', 5, -2, 2, 4); band('#fff367', 6, -1, 3, 2);
  band('#fffef5', -2, -6, 1, 12); band('#ffffff', 4, -1, 4, 1); g.restore();
}
X.kind('kz_lens', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var k = V.calmN ? 1 : out(f), a = fade(f, 0.18, 0.22);
  x += 10 * p.dx; y -= 5;
  if (!(V.lite || V.lowFx || V.calmN)) {
    for (var i = 0; i < 6; i++) {
      var th = i * PI / 3 + k, dx = cos(th), dy = sin(th), r = 17 - 14 * k;
      prism(g, x + r * dx, y + r * dy, -dx * 6, -dy * 6, 1.1, a, true);
    }
  }
  kzGlint(g, x, y, 4 + 7 * k, a, false);
} });
X.kind('kz_beam', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var pts = p.pts, n = pts.length - 1, lite = V.lite || V.lowFx, calm = V.calmN;
  if (!n || p.cut) return;
  var head = calm ? n + (p.back ? 1 : 0) : (p.t / p.fly) * (n + (p.back ? 1 : 0)), d = p.back ? -1 : 1;
  var x = tx(pts[0][0]) + p.startX, y = tx(pts[0][1]) - (p.back ? 0 : 6);
  var a = Math.min(1, (1 - f) * 3);
  var tail = p.back && !calm ? a * (1 - u01((p.t - p.fly) / 0.065)) : a;
  g.save();
  for (var i = 1; i <= n + (p.back ? 1 : 0); i++) {
    var home = i > n, q = home ? p.land : pts[i], tx1 = tx(q[0]), ty1 = tx(q[1]) - 5;
    // 체력 칸을 비워 두고 적의 옆구리를 스친다. 돌아올 때는 반대쪽을 지난다.
    var side = (i % 2 ? 1 : -1) * d, ex = tx1 + (home ? 0 : 7 * side), ey = ty1 + (home ? 0 : d * 5);
    var dx = ex - x, dy = ey - y, t = head - i + 1, k = u01(t);
    if (t > 0) {
      var hx = x + dx * k, hy = y + dy * k, trail = calm ? 0.48 : Math.max(0, 1 - Math.max(0, t - 1) / 2.6);
      if (trail > 0) {
        g.save(); g.translate(x, y); g.rotate(atan2(dy, dx));
        var len = k * sqrt(dx * dx + dy * dy), glow = trail * tail;
        g.globalAlpha = glow * 0.44; g.fillStyle = '#fc761c'; g.fillRect(0, -2, len, 4);
        g.globalAlpha = glow; g.fillStyle = '#ffc42d'; g.fillRect(0, -1, len, 2);
        g.fillStyle = '#fffed7'; g.fillRect(0, -1, len, 1);
        if (!lite && !calm) {
          g.fillStyle = p.big ? '#81faff' : '#fff570';
          g.fillRect(len * 0.15, side * 3, len * 0.54, 0.7);
          g.fillRect(len * 0.61, -side * 3, len * 0.29, 0.7);
        }
        g.restore();
        if (!calm && t <= 1) kzBolt(g, hx, hy, dx, dy, a, p.big && !lite);
      }
      // 마지막 빛살은 착지한 칸 양쪽으로 갈라진다. 다음 박자보다 먼저 걷힌다.
      if (home && t > 1 && !calm) {
        var h = out(u01((p.t - p.fly) / 0.16));
        for (var sign = -1; sign <= 1; sign += 2) {
          prism(g, ex + sign * (4 + 13 * h), ey + 5, sign * 12, 0, 1.8, a, lite);
          if (!lite) kzGlint(g, ex + sign * (7 + 6 * h), ey + 5 - h * 11, 3, a * 0.85, p.big);
        }
      }
      if (!home) {
        // 꺾이는 순간 궤적에서 떼어 쏜다. 빛탄은 바깥으로 휘어 돌아오며 한 점에 모인다.
        var u = calm ? 1 : u01((t - 0.12) / (n > 1 ? 1.65 : 0.86));
        var flash = calm ? a * 0.65 : tail * u01(3.2 - t);
        if (u > 0 && u < 1) {
          var sx = x + dx * 0.22, sy = y + dy * 0.22, arc = sin(PI * u);
          var bow = (p.back ? -1 : 1) * (p.big ? 17 : 14);
          var bx = sx + (tx1 - sx) * u + side * arc * 10, by = sy + (ty1 - sy) * u - bow * arc;
          var vx = tx1 - sx + side * cos(PI * u) * 31, vy = ty1 - sy - bow * PI * cos(PI * u);
          var speed = 9 / (sqrt(vx * vx + vy * vy) || 1);
          // 빛탄이 돌고 온 호를 따라 짧은 꼬리를 남긴다.
          if (!lite) {
            g.beginPath();
            for (var j = 0; j <= 4; j++) {
              var z = Math.max(0, u - (4 - j) * 0.08), bend = sin(PI * z);
              g.lineTo(sx + (tx1 - sx) * z + side * bend * 10, sy + (ty1 - sy) * z - bow * bend);
            }
            g.strokeStyle = p.big ? '#7effff' : '#ffcf39'; g.globalAlpha = a * 0.8; g.lineWidth = 1; g.stroke();
          }
          prism(g, bx, by, vx * speed, vy * speed, 2, a, lite);
          g.globalAlpha = a; g.fillStyle = '#fff'; g.fillRect(bx - 1.5, by - 1.5, 3, 3);
        }
        if (flash > 0 && u > 0.88) {
          kzGlint(g, tx1, ty1, 3 + 4 * flash, flash, p.big);
        }
      }
    }
    x = ex; y = ey;
  }
  g.restore();
} });
X.kind('kz_sword', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var k = V.calmN ? 1 : out(u01(f * 2.6)), a = fade(f, 0.1, 0.3);
  g.save(); g.translate(x + p.dx * 5, y - 4); g.rotate(p.dx * (0.9 - 0.55 * k));
  prism(g, 0, -23 * k, 0, -26 * k, 1.6, a, V.lite);
  if (!V.lite && !V.lowFx && !V.calmN) {
    g.globalAlpha = a; g.fillStyle = '#71f6ff'; g.fillRect(-3, -20 * k, 1, 13 * k);
    g.fillRect(2, -17 * k, 1, 12 * k); kzGlint(g, 0, -19 * k, 7, a, true);
  }
  g.globalAlpha = a; g.fillStyle = '#ffdb4a'; g.fillRect(-3.6, -2, 7.2, 1.4); g.restore();
} });
// 왕복의 끝점에서 빛이 솟고, 발끝이 훑는 궤도가 판정 순간 표적의 발밑을 지난다.
X.kind('kz_heel', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.cut) return;
  var t = p.t / p.wind, k = V.calmN ? 1 : u01(t), fadeOut = 1 - u01((p.t - p.wind) / 0.24);
  var a = fadeOut * (V.calmN ? 0.64 : u01(k * 4)), sx = (tx(p.sx) - x) * p.dx, sy = tx(p.sy) - y;
  g.save(); g.translate(x, y - 3); g.scale(p.dx, 1);
  if (k < 0.42) {
    var u = out(k / 0.42);
    prism(g, sx - (19 + sx) * u, sy - (sy + 30) * u, -(19 + sx) * 0.4, -(sy + 30) * 0.4, 2.8, a, V.lite);
  } else {
    var q = (k - 0.42) / 0.58, angle = (q * q - 1) * 1.54 + (1 - fadeOut) * 0.72;
    var arc = 0.32 + 1.5 * q, r = 25 + 4 * (1 - fadeOut);
    g.translate(-r, -6); g.rotate(0.22 + angle);
    moon(g, 0, 0, r + 2, -arc / 2, arc, 7, '#f49624', a * 0.78);
    moon(g, 0, 0, r, -arc / 2, arc, 4.6, '#ffe848', a);
    moon(g, 0, 0, r - 1, -arc / 2, arc, 2.2, '#fffde8', a);
    if (!V.lite && !V.calmN) moon(g, 0, 0, r + 5, -arc / 2, arc * 0.68, 1.1, '#ffec85', a);
    prism(g, r, 0, 1, 13, 3.2, a, V.lite);
  }
  g.restore();
} });
// 둘째 마당에서 더한 것 (붓은 K.G): 빛이 지나간 길에 남는 잔빛과 마디마다의 반짝임, 끝에 터지는 빛의 고리와 화면 위까지 서는 빛줄기
X.kind('kz_trail', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, P = p.ref && p.ref.pts; if (!G || !P || P.length < 2) return; var t = f * p.dur, a = u01((t - p.wait) / 0.1) * (1 - u01((t - p.wait) / (p.dur - p.wait))), i, x0, y0, x1, y1, k;
  if (!(a > 0)) return;
  for (i = 0; i < P.length - 1; i++) { x0 = tx(P[i][0]); y0 = tx(P[i][1]) - 8; x1 = tx(P[i + 1][0]); y1 = tx(P[i + 1][1]) - 8;
    G.beam(g, x0, y0, x1, y1, 0.9 * a + 0.2, '#ffe14a', a * 0.55, time); k = sin(PI * ((t * 1.6 + i * 0.3) % 1)); if (!V.lite) G.flare(g, x1, y1, 4 + 7 * k, '#fffbe0', a * k, i); }
  if (!V.lite) for (i = 1; i < P.length; i++) G.embers(g, tx(P[i][0]), tx(P[i][1]) + 4, 18, 30, (V.calmN ? 0 : time) * 1.4, i + 3, '#ffe14a', 4, a);
} });
X.kind('kz_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.55), top = Math.max(100, y - V.cam.y + 20), r = p.big ? 60 : 44;
  if (t < 0.12) G.glow(g, x, y - 8, r, '#ffffff', (1 - t / 0.12) * 0.7);
  if (t < 0.6) G.pillar(g, x, y + 4, (p.big ? 9 : 6) * (1 - e) + 1.5, top * G.back(t / 0.12), '#ffe14a', (1 - e) * 0.9);
  G.ring(g, x, y + 4, 8 + r * out(e), '#ffe14a', (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); if (t > 0.08) G.ring(g, x, y + 4, 6 + r * 0.7 * out(u01((t - 0.08) / 0.6)), '#fffbe0', (1 - u01((t - 0.08) / 0.6)) * 0.7, { w: 1.6 });
  if (t < 0.4) G.flare(g, x, y - 8, 26 + 26 * out(t / 0.2), '#fffbe0', 1 - t / 0.4, 0.78);
  if (!V.lite) { if (e < 1) G.sparks(g, x, y - 6, e, 5, '#fffbe0', { n: 14, r: r, up: 0.6, len: 8 }); G.embers(g, x, y + 8, r * 1.4, 50, (V.calmN ? 0 : time) * 1.3, 9, '#ffe14a', 10, u01(t * 5) * u01((p.dur - t) / 0.7)); }
} });
// 넷째 손질 (본보기와 한 장에 놓고 다시 매긴 뒤 · 붓은 K.G): 빛이 꺾여 지나간 길이 굵은 빛줄기로 서고, 그 밑의 땅이 타서 검은 줄로 끝까지 남는다.
//   마디마다 하늘에서 빛탄이 비스듬히 쏟아지고, 끝에는 내려선 자리에 별 모양으로 탄 자국이 박힌다.
// 빛에 녹은 땅은 그을리지 않고 유리가 된다 (한 번 구워 둔다): 모난 조각마다 밝기가 다른 호박빛 유리판. 달았을 때는 희게, 식으면 호박빛으로 반짝인다
var KZG = (K.G && K.G.store ? K.G.store() : {});
function kzBake(R, sd) {
  var key = R + '_' + sd, o = KZG[key]; if (o) return o; if (typeof document === 'undefined') return null;
  var S = R * 1.9, cv = document.createElement('canvas'), q, i, k, n = 22, T = [], A0 = PI * 0.84, a, u, D = [[0, 1.72, 8.4], [-0.2, 1.3, 6.4], [0.2, 1.42, 6.8], [-0.44, 0.95, 5], [0.45, 1.02, 5.2], [-0.8, 0.6, 3.6], [0.85, 0.62, 3.6], [PI - 0.1, 0.42, 5], [PI + 0.7, 0.34, 3.4], [PI - 0.9, 0.36, 3.4]]; cv.width = cv.height = Math.ceil(S * 4); q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S); q.lineCap = q.lineJoin = 'round';
  D.forEach(function (d, m) { var P = [], L = R * d[1] * (0.94 + 0.12 * hs(m, sd)); for (k = 0; k <= n; k++) { u = k / n; a = A0 + d[0] + 0.22 * sin(u * 3.4 + m * 2.1 + sd) * u; P.push([cos(a) * L * u, sin(a) * L * u * 0.62, d[2] * (Math.pow(1 - u, 1.25) + 0.13) * (1 + 0.1 * sin(u * 15 + m))]); } T.push(P); });
  function strand(P, g0, sh) { var L1 = [], R1 = [], dx, dy, l, w; for (k = 0; k < P.length; k++) { var p0 = P[Math.max(0, k - 1)], p1 = P[Math.min(P.length - 1, k + 1)]; dx = p1[0] - p0[0]; dy = p1[1] - p0[1]; l = sqrt(dx * dx + dy * dy) || 1; w = Math.max(0.15, P[k][2] + g0); L1.push([P[k][0] - dy / l * w, P[k][1] + dx / l * w * 0.8 + sh]); R1.push([P[k][0] + dy / l * w, P[k][1] - dx / l * w * 0.8 + sh]); } L1.forEach(function (p, m) { q[m ? 'lineTo' : 'moveTo'](p[0], p[1]); }); R1.reverse().forEach(function (p) { q.lineTo(p[0], p[1]); }); q.closePath(); l = P[P.length - 1]; w = l[2] * 1.5 + 1 + g0; if (w > 0.2) { q.moveTo(l[0] + w * 1.2, l[1] + sh); q.ellipse(l[0], l[1] + sh, w * 1.2, w * 0.85, 0, 0, PI * 2); } }
  function all(g0, sh, c, al) { q.fillStyle = c; q.globalAlpha = al; q.beginPath(); T.forEach(function (P) { strand(P, g0, sh); }); q.fill('nonzero'); }
  all(1.6, 2, '#241204', 0.55); all(0.9, 0, '#8a4e0a', 1); var gr = q.createRadialGradient(0, 0, 2, 0, 0, R * 1.5); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(0.28, '#ffc636'); gr.addColorStop(0.65, '#f09a1c'); gr.addColorStop(1, '#c86a10'); all(0, 0, gr, 1);      // 빛이 지나간 쪽으로 길게 녹아 흐른 유리 줄기: 가운데는 밝고 끝은 식은 호박빛
  q.strokeStyle = '#a85c0c'; q.lineWidth = 1.5; q.globalAlpha = 0.55; T.slice(0, 7).forEach(function (P) { q.beginPath(); for (k = 3; k < n - 1; k++) q.lineTo(P[k][0], P[k][1] + P[k][2] * 0.42); q.stroke(); }); q.strokeStyle = '#ffffff'; T.slice(0, 7).forEach(function (P) { for (k = 2; k < n - 2; k++) { if (k % 7 === 6) continue; q.globalAlpha = 0.95 - k / n * 0.5; q.lineWidth = Math.max(0.6, P[k][2] * 0.26); q.beginPath(); q.moveTo(P[k][0], P[k][1] - P[k][2] * 0.38); q.lineTo(P[k + 1][0], P[k + 1][1] - P[k + 1][2] * 0.38); q.stroke(); } });      // 한쪽으로 미끄러지는 흰 윤기
  for (i = 0; i < 15; i++) { a = A0 + (hs(i, sd + 7) - 0.5) * 1.7; u = R * (0.7 + 1.05 * hs(i, sd + 8)); k = 0.9 + 1.7 * hs(i, sd + 9); var px = cos(a) * u, py = sin(a) * u * 0.62; q.globalAlpha = 1; q.fillStyle = '#7a420a'; q.beginPath(); q.ellipse(px, py + 0.7, k * 1.3 + 0.8, k * 0.8 + 0.7, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffb92e'; q.beginPath(); q.ellipse(px, py, k * 1.3, k * 0.8, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.fillRect(px - k * 0.5, py - k * 0.4, k * 0.5, k * 0.3); }
  q.globalAlpha = 1; return (KZG[key] = [cv, S]);
}
function kzGlass(g, G, V, x, y, R, sd, t, al, tm) {      // t = 꽂힌 뒤의 초
  var B = kzBake(R, sd), k = V.calmN ? 1 : out(u01(t / 0.2)), hot = 1 - u01((t - 0.15) / 1.9), i, a, r, e; if (!B || !(al > 0)) return;
  G.soft(g, x, y + 2, R * 1.45 * k, '#1a0e02', 0.6 * al, 0.55);
  g.save(); g.globalAlpha *= al * 0.94; g.imageSmoothingEnabled = true; g.drawImage(B[0], x - B[1] * k, y - B[1] * k, B[1] * 2 * k, B[1] * 2 * k);
  g.globalCompositeOperation = 'lighter'; if (hot > 0) { g.globalAlpha = al * hot; g.drawImage(B[0], x - B[1] * k, y - B[1] * k, B[1] * 2 * k, B[1] * 2 * k); } g.restore();
  G.glow(g, x, y, R * 1.25, '#ffb428', (0.28 + 0.6 * hot) * al, 0.55); if (hot > 0) G.glow(g, x, y, R * 0.8, '#fff6d0', hot * hot * 0.7 * al, 0.55);
  if (!V.lite) for (i = 0; i < 6; i++) { a = i * 1.05 + sd; r = R * (0.3 + 0.55 * hs(i, sd + 5)); e = sin(PI * ((tm * 0.55 + hs(i, sd + 6)) % 1)); e = e * e * e; G.flare(g, x + cos(a) * r, y + sin(a) * r * 0.5, 4 + 9 * e, '#fff3b8', e * al, 0.3); }      // 조각마다 번갈아 반짝인다
}
// 터지는 빛의 반구: 땅에 선 빛 덩이가 부풀었다 껍질만 남기고 걷힌다
function kzDome(g, x, y, R, a) { if (!(a > 0) || !(R > 1)) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.beginPath(); g.rect(x - R * 1.1, y - R * 1.1, R * 2.2, R * 1.1); g.ellipse(x, y, R, R * 0.4, 0, 0, PI); g.clip(); var gr = g.createRadialGradient(x, y - R * 0.1, 0, x, y, R); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(0.35, '#ffe98ae0'); gr.addColorStop(0.72, '#ffb42890'); gr.addColorStop(0.93, '#ffe14ae0'); gr.addColorStop(1, '#ffe14a00'); g.fillStyle = gr; g.fillRect(x - R * 1.1, y - R * 1.1, R * 2.2, R * 1.6); g.restore(); }
// 각성의 끝내기: 하늘 반대편에서 발끝의 빛이 혜성처럼 내려꽂혀 빛의 반구가 터지고, 거기서 곧은 빛줄기들이 땅을 따라 화면 끝까지 뻗는다
X.kind('a3kz_kick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN) return; var t = f * p.dur, i, a, k, e, w, L = 230; y += 4;
  e = t / 0.5; if (e < 1) { k = out(e); w = 1 - e; kzDome(g, x, y, 14 + 62 * k, w < 0.5 ? w * 2 : 1); }
  if (t < 0.42) { w = 1 - t / 0.42; G.streak(g, x - p.sd * 130, y - 250, x, y - 4, 17 * w + 1, '#ffa818', 0.5 * w); G.streak(g, x - p.sd * 130, y - 250, x, y - 4, 8 * w + 1, '#fff0a0', w); }
  for (i = 0; i < 8; i++) { k = (t - 0.1 - 0.045 * i) / 0.1; if (k <= 0 || k > 5) continue; a = [0.1, 2.5, -0.55, 3.35, 0.7, -2.45, 1.75, -1.2][i]; w = 1 - u01((k - 1) / 4); k = u01(k);
    G.streak(g, x + cos(a) * 18, y + sin(a) * 9, x + cos(a) * L * k, y + sin(a) * L * 0.55 * k, 4.5 * w + 0.4, '#ffd030', 0.9 * w); if (w > 0.3) G.glow(g, x + cos(a) * 40 * k, y + sin(a) * 22 * k, 12, '#fff6c8', w * 0.7); }
  if (!V.lite && t < 0.8) G.debris(g, x, y, t / 0.8, 17, '#ffd862', { n: 10, r: 70, h: 44, s: 3.4, dark: '#8a5208' });      // 튀는 유리 조각
} });
X.kind('a3kz_burn', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, P = p.ref && p.ref.pts; if (!G || !P || P.length < 2 || p.ref.cut) return;
  var t = f * p.dur, n = P.length - 1, head = V.calmN ? n : u01(t / p.fly) * n, al = u01((p.dur - t) / 0.8), hot = 1 - u01((t - p.fly) / 2.3), i, k, x0, y0, x1, y1;
  for (i = 0; i < n; i++) {
    k = u01(head - i); if (k <= 0) break;
    x0 = tx(P[i][0]); y0 = tx(P[i][1]) + 4; x1 = x0 + (tx(P[i + 1][0]) - x0) * k; y1 = y0 + (tx(P[i + 1][1]) + 4 - y0) * k;
    for (var j = 1; j <= 3; j++) G.soft(g, x0 + (x1 - x0) * j / 4, y0 + (y1 - y0) * j / 4, (10 + 4 * hs(i, j)) * (p.wide ? 1.3 : 1), '#1a0e02', 0.45 * al * k, 0.5);
    g.save(); g.globalAlpha *= 0.9 * al; g.strokeStyle = '#3a2004'; g.lineCap = 'round'; g.lineWidth = p.wide ? 5.5 : 3.4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#c98616'; g.lineWidth = p.wide ? 2.8 : 1.6; g.stroke();
    g.strokeStyle = '#ffe48a'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x0, y0 - 0.9); g.lineTo(x1, y1 - 0.9); g.stroke();
    g.restore();
    if (hot > 0) G.streak(g, x0, y0, x1, y1, (0.5 + 1.6 * hot) * (p.wide ? 1.7 : 1), '#ffa030', hot * 0.9 * al);
    if (k >= 1) { if (hot > 0) G.glow(g, x1, y1, 11, '#ffb030', hot * 0.7 * al, 0.55); }
  }
  if (!V.lite) for (i = 1; i <= n; i++) if (head >= i) G.embers(g, tx(P[i][0]), tx(P[i][1]) - 2, 22, 30, (V.calmN ? 0 : time) * 1.2, i + 17, '#ffc840', 4, al * (0.3 + 0.7 * hot));
} });
X.kind('a3kz_rain', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, P = p.ref && p.ref.pts; if (!G || !P || P.length < 2 || p.ref.cut || V.calmN) return;
  var t = f * p.dur, n = P.length - 1, sd = p.back ? 1 : -1, i, j, e, x1, y1, x0, y0, hx, hy, q;
  for (i = 1; i <= n; i++) for (j = 0; j < (p.thin ? 1 : p.more ? 5 : 3); j++) {
    e = (t - (i - 0.5) / n * p.fly - j * 0.08) / 0.13; if (e <= 0 || e > 3) continue;
    x1 = tx(P[i][0]) + (hs(i, j + 2) - 0.5) * 22; y1 = tx(P[i][1]) + 2 + (hs(i, j + 9) - 0.5) * 12; x0 = x1 + sd * (70 + 18 * j); y0 = y1 - 170;
    if (e < 1) { q = e * e; hx = x0 + (x1 - x0) * q; hy = y0 + (y1 - y0) * q;
      G.streak(g, x0 + (x1 - x0) * Math.max(0, q - 0.45), y0 + (y1 - y0) * Math.max(0, q - 0.45), hx, hy, 3.2, '#ffe14a', 0.9); G.glow(g, hx, hy, 7, '#ffffff', 0.9); }
    else { q = (e - 1) / 2; if (!p.thin) G.ring(g, x1, y1, 3 + 15 * out(q), '#ffe14a', (1 - q) * 0.9, { w: 2.4 * (1 - q) + 0.4 }); if (q < 0.3) G.flare(g, x1, y1 - 3, 8 * (1 - q / 0.3) + 2, '#fffbe0', 1 - q / 0.3, j); }
  }
} });
X.kind('a3kz_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, R = p.big ? 58 : 50, q = V.calmN ? 1 : out(u01(t / 0.16)), al = u01((p.dur - t) / 0.8), hot = 1 - u01(t / 1.8), top = Math.max(100, y - V.cam.y + 20), i, a, r, e;
  y += 4;
  kzGlass(g, G, V, x, y, p.plain ? 24 : R, p.plain ? 4 : 2, t, al, V.calmN ? 0 : time);
  if (V.calmN || p.plain) return;
  if (t < 0.55) { e = t / 0.55; G.pillar(g, x, y, (p.big ? 18 : 13) * (1 - e) + 2, top * G.back(u01(t / 0.12)), '#fff3a0', (1 - e) * 0.7); }
  for (i = 0; i < 2; i++) { e = u01((t - i * 0.14) / 0.6); if (e > 0 && e < 1) G.ring(g, x, y, 8 + R * 1.5 * out(e), i ? '#fffbe0' : '#ffe14a', (1 - e) * 0.9, { w: 4 * (1 - e) + 0.8 }); }
  if (!V.lite) G.embers(g, x, y - 6, R * 1.6, 44, time * 1.1, 23, '#ffc840', p.big ? 12 : 8, al * (0.35 + 0.65 * hot));
} });
// 다섯째 손질 (기본기 · 덜어내고 하나를 크게): 작은 고리와 빛탄을 덜고, 돌아온 뒤 하늘에서 굵은 빛기둥 하나가 적들 한가운데로 비스듬히 꽂힌다.
//   꽂힌 자리는 넓게 타서 검은 별 꼴 자국으로 끝까지 남는다. 고리는 하나뿐이다.
X.kind('a3kz_lance', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, al = u01((p.dur - t) / 0.6), hot = 1 - u01((t - 0.3) / 1.7), R = 54, e, sx = x - p.sd * 120, sy = y - 250;
  y += 4;
  // 땅: 빛에 녹아 유리가 된 자리
  if (p.gl) { if (t > 0.1 || V.calmN) kzGlass(g, G, V, x, y, 64, 1, t - 0.1, al, V.calmN ? 0 : time); return; }
  if (V.calmN) return;
  // 빛기둥: 0.1초에 내려와 0.3초 머물고 가늘어진다
  if (t < 0.75) {
    var k = u01(t / 0.1), w = t < 0.4 ? 1 : 1 - u01((t - 0.4) / 0.35), hx = sx + (x - sx) * k, hy = sy + (y - sy) * k;
    G.streak(g, sx, sy, hx, hy, 22 * w + 2, '#ff9a18', 0.4 * w + 0.1); G.streak(g, sx, sy, hx, hy, 12 * w + 1.5, '#ffe14a', 0.85 * w + 0.1); G.streak(g, sx, sy, hx, hy, 4.5 * w + 0.8, '#fffbe0', 1);
    if (k >= 1) G.glow(g, x, y - 2, 20 * w + 6, '#fff3a0', 0.6 * w, 0.6);
  }
  e = u01((t - 0.1) / 0.5); if (e > 0 && e < 1) G.ring(g, x, y, 10 + R * 1.7 * out(e), '#ffe14a', (1 - e) * 0.9, { w: 5 * (1 - e) + 1 });
  if (!V.lite && t > 0.1) { e = u01((t - 0.1) / 0.5); if (e < 1) G.debris(g, x, y - 2, e, 31, '#2a1808', { n: 9, r: R * 1.2, up: 26, sz: 3 }); G.embers(g, x, y - 4, R * 1.5, 46, time * 1.1, 41, '#ffc840', 9, al * (0.3 + 0.7 * hot)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('kizaru', big)], B = S.beats;
  K.reg('kizaru', big, { motion: big ? '빛칼과 빛탄으로 여섯을 오간 뒤 발차기' : '적 넷 사이를 왕복하며 빛탄을 쏘기',
    cast: function (c) {
      con(c); c.dim(B[B.length - 1] + (big ? -0.35 : 2.0)).sfx('thunder');
      c.optic = c.fx(big ? 'kz_sword' : 'kz_lens', { x: c.ux, y: c.uy, dx: c.dx < 0 ? -1 : 1, dur: B[0] + (big ? 0.04 : 0) });
      c.light(c.ux, c.uy, 20, '#ffe14a', 0.6, B[0]);
    },
    beat: function (c, i, L) {
      if (big && L) {
        c.hits(function (x, y) {
          if (c.heel) { c.heel.x = x; c.heel.y = y; }
          c.burst(x, y, ['#ffe14a', '#fffbe0'], c.lite ? 4 : 10, { spd: 90, up: 40, life: 0.5 });
          c.light(x, y, 34, '#ffe14a', 0.7, 0.3); c.fx('p3_trace', { x: x, y: y, key: 'p3_halo', cool: 3, keep: 0.3, em: '#ffe89a', rc: '#fff6c0', dur: 4 }); c.fx('w3_prop', { x: x, y: y, key: 'p3_relic', way: 'fall', z: 0.9, dy: 12, gy: 56, gl: '#ffd83a', gr: 130, hot: 0.16, em: '#fff0a0', d: 0.16, dur: 3.8 }); c.fx('a3kz_kick', { x: x, y: y, sd: c.dx < 0 ? -1 : 1, dur: 1.1 }); c.fx('kz_burst', { x: x, y: y, big: 1, dur: 1.15 }); c.fx('a3kz_mark', { x: x, y: y, big: 1, dur: 3.6 });
        }, 1); c.boom('boom').shake(0.36).stop(0.07).flash('#fffbe0', 0.08); K.G.buzz(c, [80, 40, 150]); return;
      }
      var q = c.ids && c.ids.length && c.pos(c.ids[0]);
      if (!q) return;
      var prev = c.ray && c.ray.pts, start = prev ? prev[prev.length - 1] : [c.ux, c.uy];
      var fly = i ? 0.3 : B[1] - B[0], land = c.u ? [c.u.x, c.u.y] : [c.ux, c.uy];
      c.ray = c.fx('kz_beam', { pts: [start, q], startX: prev ? (prev.length % 2 ? -7 : 7) : 0, land: land, back: !!i, big: big, fly: fly, dur: fly + 0.16 });
      if (big && i) {
        var wind = B[2] - B[1] - fly;
        c.heel = c.fx('kz_heel', { x: q[0], y: q[1], sx: land[0], sy: land[1], dx: land[0] < q[0] ? -1 : 1,
          d: fly, dur: wind + 0.24, wind: wind });
      }
      if (!c.calm && c.ray) c.pose('light', c.heel ? B[2] - B[1] : fly + (i ? 0 : 0.09));
      if (c.ray) { c.fx('kz_trail', { x: q[0], y: q[1], ref: c.ray, wait: fly * 0.5, dur: fly + 1.3 }); c.fx('a3kz_burn', { x: q[0], y: q[1], ref: c.ray, fly: fly, big: big, wide: !big, dur: fly + (big ? 3.2 : 3.6) - (i ? 0.3 : 0) }); c.fx('a3kz_rain', { x: q[0], y: q[1], ref: c.ray, fly: fly, back: !!i, thin: !big, dur: fly + 0.7 }); }
      if (i && !big) c.at(fly, function (c2) { c2.fx('kz_burst', { x: land[0], y: land[1], dur: 1.3 }); c2.fx('a3kz_mark', { x: land[0], y: land[1], plain: 1, dur: 2.5 });
        var kp = c2.ray && c2.ray.pts, kx = 0, ky = 0, kn = 0, kj; if (kp) for (kj = 0; kj < kp.length; kj++) { kx += kp[kj][0]; ky += kp[kj][1]; kn++; }
        if (kn) c2.at(0.22, function (c3) { c3.fx('a3kz_lance', { x: kx / kn, y: ky / kn, L: 0, gl: 1, dur: 3.6 }); c3.fx('a3kz_lance', { x: kx / kn, y: ky / kn, sd: land[0] <= kx / kn ? 1 : -1, dur: 2.6 }); c3.light(kx / kn, ky / kn, 40, '#ffe14a', 0.7, 0.4); c3.at(0.1, function (c4) { c4.sfx('thunder').shake(0.3).stop(0.05); K.G.buzz(c4, [60, 30, 110]); }); }); c2.boom('boom').shake(0.26).flash('#fffbe0', 0.06); K.G.buzz(c2, [70, 40, 120]); });
      K.G.buzz(c, [18, 30, 18, 30, 18]);
      c.sfx('thunder').shake(0.14);
    },
    // beat.ids 에는 첫 적만 들어온다. 엔진이 실제로 이은 마디만 같은 프레임 안에 순서대로 더한다.
    chain: function (c, a, b) {
      var p = c.ray;
      if (!p || p.cut) return;
      if (p.back) p.pts.splice(1, 0, b);
      else p.pts.push(b);
    },
    cancel: function (c) {
      if (c.optic) c.optic.t = c.optic.dur;
      if (c.ray) c.ray.cut = true;
      if (c.heel) c.heel.cut = true;
      if (c.v && c.v.skp && c.v.skp.k === 'light') c.v.skp = null;
    }
  });
});
})();
