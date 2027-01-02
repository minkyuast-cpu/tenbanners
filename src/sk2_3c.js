// 필살기 대개편 (sk2) 3번 몫의 셋째 묶음: 해리 · 헤르미온느 · 덤블도어 · 스네이프 · 해그리드 · 맥고나걸 · 벨라트릭스 · 트랭크스 · 베지터 · 프리저 · 크리링 · 손오반 · 천진반
//   설계는 docs/sk2/design-3.json, 만드는 법은 docs/sk2/BUILD.md
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;

// ───────── 해리: 수호수. 붉은 빛줄기 끝에서 은빛 사슴이 생겨 아군 사이를 뛰어다닌다 ─────────
K.pet('harry_stag', { size: 1.9, name: '은빛 사슴', base: 'm_lancer', sprite: 'sk2_harry_stag', hp: 0.9, over: { mv: 4, dtype: 'magic' }, c: ['#cfe8ff', '#2a3a5a', '#ffffff'],
  pulse: { every: 2, r: 1, aid: [{ t: 'cleanse' }] } });
K.pet('harry_stag2', { size: 2.2, name: '큰 은빛 사슴', base: 'm_lancer', sprite: 'sk2_harry_stag', hp: 1.1, over: { mv: 5, dtype: 'magic' }, c: ['#cfe8ff', '#2a3a5a', '#ffffff'],
  pulse: { every: 1.5, r: 2, aid: [{ t: 'cleanse' }] } });
K.hero('harry', { arch: 'beast', c: ['#cfe8ff', '#2a3a5a', '#ffffff'],
  base: { name: '엑스펠리아르무스', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.35, 0.7],
    eff: [{ t: 'dmg', m: 1.19, type: 'magic', b: 0 }, { t: 'dmg', m: 1.19, type: 'magic', b: 1 }, { t: 'knock', n: 2, b: 1 },
      { t: 'wPet', pet: 'harry_stag', n: 1, dur: 8, at: 'tgt', k: 0.6, ka: 0.6, kh: 0.8, kd: 1.0, cap: 1, b: 1 }],
    desc: '지팡이를 뻗어 4칸 안의 적 하나를 붉은 빛줄기로 두 번 밀친다. 모두 마법 220%, 두 칸 밀어낸다. 빛줄기 끝의 은빛 안개가 사슴이 되어 8초 동안 들이받고, 곁을 지나는 아군의 나쁜 상태를 걷어 낸다.' },
  aw: { name: '익스펙토 패트로눔', tg: 'enemy', rng: [1, 4], fx: 'holy', ic: 'sun', beats: [0.4],
    eff: [{ t: 'dmg', m: 1.69, type: 'magic', b: 0 }, { t: 'knock', n: 3, b: 0 }, { t: 'gauge', v: -40, b: 0 },
      { t: 'wPet', pet: 'harry_stag2', n: 1, dur: 10, at: 'tgt', k: 0.7, ka: 0.8, kh: 1.0, kd: 1.1, cap: 1, b: 0 }],
    desc: '빛줄기로 마법 160%, 세 칸 밀어내고 게이지를 40 깎는다. 큰 은빛 사슴이 10초 동안 적을 쫓아 들이받고, 지나간 길 둘레 2칸 아군의 나쁜 상태를 걷어 낸다.' } });

// ───────── 헤르미온느: 공간. 띄웠다 떨어뜨리고, 모래시계를 돌려 같은 자리를 되감는다 ─────────
K.hero('hermione', { arch: 'time', c: ['#ffd66a', '#3a2a14', '#fff6dc'],
  base: { name: '윙가르디움 레비오사', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.35, 1.15],
    eff: [{ t: 'dmg', m: 1.17, type: 'magic', b: 0 }, { t: 'status', s: 'slow', dur: 9, b: 0 }, { t: 'gauge', v: -30, b: 0 }, { t: 'dmg', m: 0.85, type: 'magic', b: 1 }],
    desc: '6칸 안, 둘레 2칸의 적을 공중에 띄웠다 떨어뜨린다 (마법 110%). 목걸이의 모래시계가 빙글 돌면 같은 자리가 되감겨 한 번 더 떨어진다 (80%). 9초 둔화, 게이지를 30 깎는다.' },
  aw: { name: '페트리피쿠스 토탈루스', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.35, 1.0, 1.65],
    eff: [{ t: 'dmg', m: 1.31, type: 'magic', b: 0 }, { t: 'wHold', dur: 1, b: 0 }, { t: 'status', s: 'slow', dur: 12, b: 0 }, { t: 'gauge', v: -45, b: 0 },
      { t: 'dmg', m: 0.77, type: 'magic', b: 1 }, { t: 'dmg', m: 0.77, type: 'magic', b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }],
    desc: '둘레 2칸의 적을 돌처럼 굳혀 (1초) 마법 120%. 모래시계가 두 번 돌아 같은 자리를 두 번 되감는다 (70% · 70%). 12초 둔화, 게이지를 45 깎고 표식.' } });

// ───────── 덤블도어: 끌어모으기. 공중의 큰 물 구슬이 적을 빨아들여 가두고, 불새 불길이 터뜨린다 ─────────
K.hero('dumbledore', { arch: 'gather', c: ['#6ab8ff', '#1a2a4a', '#ffb060'],
  base: { name: '불사조의 불', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.4, 1.4],
    eff: [{ t: 'dmg', m: 0.85, type: 'magic', b: 0 }, { t: 'wPullTo', n: 2, r: 2, b: 0 }, { t: 'wHold', dur: 1, b: 0 }, { t: 'dmg', m: 1.48, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '6칸 안 공중에 큰 물 구슬을 만들어 둘레 2칸의 적을 빨아들이고 1초 가둔다 (마법 80%). 지팡이를 튕기면 붉은 불새 불길이 구슬을 감싸 터뜨린다 (140%). 6초 둔화, 한 칸 밀어낸다.' },
  aw: { name: '가장 어두운 때의 빛', tg: 'tile', rng: [1, 6], area: 'r3', fx: 'holy', ic: 'sun', beats: [0.4, 1.9],
    eff: [{ t: 'dmg', m: 1.26, type: 'magic', b: 0 }, { t: 'wPullTo', n: 3, r: 3, b: 0 }, { t: 'wHold', dur: 1.5, b: 0 }, { t: 'dmg', m: 1.78, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 },
      { t: 'gauge', v: -30, b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '더 큰 물 구슬이 둘레 3칸의 적을 빨아들이고 1.5초 가둔다 (마법 120%). 불새가 날개를 펴 구슬을 터뜨린다 (170%). 8초 둔화, 게이지를 30 깎고 두 칸 밀어낸다.' } });

// ───────── 스네이프: 표식. 보이지 않는 칼 자국을 심고, 2초 뒤 또는 다시 칠 때 한꺼번에 터진다 ─────────
K.state('snape_cut', { every: 0.5, k: 'sn_cuts',
  took: function (sim, v, dmg, src, o, st) { if (src && src.id === st.by && !o.skill && !v.dead) K.off(sim, v, 'snape_cut', 'pop'); },
  end: function (sim, v, st, why) { if (why === 'dead' || v.dead) return; var by = sim.byId[st.by]; if (!by || by.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'snape_pop', on: 1, dur: 0.6, sk: st.sid }); K.sub(sim, by, st.sid, v, { r: 0, eff: st.e.pop }); } });
K.state('snape_pop', { k: 'sn_pop' });
K.hero('snape', { arch: 'mark', c: ['#5a3a8a', '#0a0610', '#d8d0e8'],
  base: { name: '섹튬셈프라', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.3, 0.45, 0.6],
    eff: [{ t: 'dmg', m: 0.44, type: 'magic', b: 0 }, { t: 'wState', s: 'snape_cut', dur: 2, half: 0, pop: [{ t: 'dmg', m: 2.42, type: 'magic' }, { t: 'gauge', v: -60 }, { t: 'status', s: 'slow', dur: 8 }], b: 0 },
      { t: 'dmg', m: 0.44, type: 'magic', b: 1 }, { t: 'dmg', m: 0.44, type: 'magic', b: 2 }],
    desc: '망토를 휘날리며 지팡이를 세 번 가볍게 긋는다. 5칸 안의 적 하나에 보이지 않는 칼 자국 셋 (모두 마법 130%). 2초 뒤, 또는 스네이프가 그 적을 다시 치면 자국이 한꺼번에 검게 터진다 (240%). 게이지를 60 깎고 8초 둔화.' },
  aw: { name: '언제까지나', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.3, 0.42, 0.54, 0.66],
    eff: [{ t: 'dmg', m: 0.44, type: 'magic', drain: 0.3, b: 0 }, { t: 'wState', s: 'snape_cut', dur: 2, half: 0, pop: [{ t: 'dmg', m: 2.86, type: 'magic', drain: 0.3 }, { t: 'gauge', v: -80 }, { t: 'buff', s: 'atk', p: -30, dur: 10 }], b: 0 },
      { t: 'dmg', m: 0.44, type: 'magic', drain: 0.3, b: 1 }, { t: 'dmg', m: 0.44, type: 'magic', drain: 0.3, b: 2 }, { t: 'dmg', m: 0.44, type: 'magic', drain: 0.3, b: 3 }],
    desc: '자국 넷 (모두 마법 175%). 2초 뒤, 또는 다시 칠 때 터져 285%. 준 피해의 30%를 회복하고, 게이지를 80 깎고 공격 −30% (10초).' } });

// ───────── 해그리드: 돌파. 큰 오토바이로 낮게 날며 달린다. 길에 동전과 과자가 떨어진다 ─────────
K.hero('hagrid', { arch: 'dash', c: ['#8a5a2a', '#2a1a0a', '#ffd98a'],
  base: { name: '하늘을 나는 오토바이', tg: 'dir', len: 6, dash: true, fx: 'water', ic: 'wave', beats: [0.4],
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk', b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'wGold', v: 6, b: 0 }, { t: 'buff', s: 'atk', p: 15, dur: 10, to: 'ally', r: 1, b: 0 }],
    desc: '"악!" 하며 큰 오토바이에 시동을 걸고 낮게 날아 직선 6칸을 달린다. 길 위의 적 180%, 2칸 밀어낸다. 줄 끝으로 옮긴다. 지나간 길의 아군에게 동전을 조금 떨어뜨리고, 곁의 아군 공격 +15% (10초).' },
  aw: { name: '분홍 우산', tg: 'dir', len: 7, dash: true, fx: 'water', ic: 'wave', beats: [0.4],
    eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'atk', b: 0 }, { t: 'hazard', k: 'fire', dur: 4, p: 3, b: 0 }, { t: 'knock', n: 3, b: 0 }, { t: 'wGold', v: 10, b: 0 }, { t: 'buff', s: 'atk', p: 25, dur: 12, to: 'ally', r: 1, b: 0 }],
    desc: '분홍 우산을 휘두르며 직선 7칸을 달린다. 길 위의 적 230%, 3칸 밀어낸다. 지나간 길에 분홍 불꽃이 4초 남아 적을 태운다. 동전을 더 떨어뜨리고 곁의 아군 공격 +25% (12초).' } });

// ───────── 맥고나걸: 군단. 바닥이 갈라지며 돌 기사들이 일어서 발을 맞춰 걷는다 ─────────
K.pet('mcg_knight', { size: 1.3, name: '돌 기사', base: 'm_templar', sprite: 'sk2_mcg_knight', hp: 1.3, over: { mv: 2 }, c: ['#a8a8b0', '#3a3a44', '#e8e8f0'] });
K.pet('mcg_knight2', { size: 1.3, name: '돌 기사', base: 'm_templar', sprite: 'sk2_mcg_knight', hp: 1.3, over: { mv: 2 }, c: ['#a8a8b0', '#3a3a44', '#e8e8f0'],
  end: { r: 1, eff: [{ t: 'dmg', m: 0.15, type: 'magic' }], push: 1 } });
K.hero('mcgonagall', { arch: 'legion', c: ['#a8a8b0', '#1a3a2a', '#e8e8f0'],
  base: { name: '피에르토툼 로코모토르', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.55],
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'status', s: 'slow', dur: 6, b: 0 },
      { t: 'wPet', pet: 'mcg_knight', n: 3, dur: 10, at: 'aim', k: 0.5, ka: 0.42, kh: 0.9, kd: 1.4, cap: 5, b: 0 }],
    desc: '지팡이를 들어 외치자 6칸 안 바닥이 갈라지며 돌 기사 셋이 일어선다. 둘레 2칸에 마법 190%, 한 칸 밀어내고 6초 둔화. 기사들은 10초 동안 창을 앞세워 발을 맞춰 걷고, 큰 방패로 적을 밀어붙인다.' },
  aw: { name: '이 성은 우리가 지킨다', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.55],
    eff: [{ t: 'dmg', m: 2.16, type: 'magic', b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'status', s: 'slow', dur: 8, b: 0 }, { t: 'gauge', v: -30, b: 0 },
      { t: 'wPet', pet: 'mcg_knight2', n: 5, dur: 12, at: 'aim', k: 0.5, ka: 0.42, kh: 0.9, kd: 1.4, cap: 5, b: 0 }],
    desc: '돌 기사 다섯이 일어선다. 둘레 2칸에 마법 220%, 두 칸 밀어내고 8초 둔화, 게이지를 30 깎는다. 기사들은 12초 동안 싸우고, 물러날 때 창으로 일제히 땅을 내리찍어 곁의 적을 밀어낸다.' } });

// ───────── 벨라트릭스: 연쇄. 붉은 저주 줄기가 적에서 적으로 튀고, 거꾸로 한 번 더 훑는다 ─────────
K.hero('bellatrix', { arch: 'chain', c: ['#e8243a', '#200408', '#ffd0d6'],
  base: { name: '크루시오', tg: 'enemy', rng: [1, 5], fx: 'poison', ic: 'plague', beats: [0.3, 0.8],
    eff: [{ t: 'dmg', m: 1.02, type: 'magic', b: 0 }, { t: 'chain', n: 2, r: 3, m: 1.02, type: 'magic', b: 0 }, { t: 'wHold', dur: 1.5, to: 'foe', at: 'tgt', r: 3, b: 0 },
      { t: 'dmg', m: 0.82, type: 'magic', b: 1 }, { t: 'chain', n: 2, r: 3, m: 0.82, type: 'magic', b: 1 }, { t: 'status', s: 'poison', dur: 10, p: 4, to: 'foe', at: 'tgt', r: 3, b: 1 }],
    desc: '깔깔 웃으며 지팡이를 마구 휘두른다. 붉은 저주 줄기가 5칸 안의 적에 꽂혀 둘째, 셋째 적으로 튄다 (적마다 마법 100%). 둘레 적의 몸이 1.5초 굳는다. 한 번 더 쏜 저주가 거꾸로 훑어 80%, 10초 동안 중독.' },
  aw: { name: '미친 웃음', tg: 'enemy', rng: [1, 5], fx: 'poison', ic: 'plague', beats: [0.3, 0.9],
    eff: [{ t: 'dmg', m: 1.19, type: 'magic', b: 0 }, { t: 'chain', n: 3, r: 3, m: 1.19, type: 'magic', b: 0 }, { t: 'wHold', dur: 1.5, to: 'foe', at: 'tgt', r: 3, b: 0 },
      { t: 'dmg', m: 0.99, type: 'magic', b: 1 }, { t: 'chain', n: 3, r: 3, m: 0.99, type: 'magic', b: 1 }, { t: 'status', s: 'poison', dur: 12, p: 5, to: 'foe', at: 'tgt', r: 3, b: 1 }],
    desc: '저주 줄기가 적 넷에 튄다 (적마다 마법 120%), 둘레 적이 1.5초 굳는다. 거꾸로 한 번 더 훑어 100%, 12초 동안 크게 중독.' } });

// ───────── 트랭크스: 돌파. 곧게 달리며 세 번 베고, 줄 끝에서 돌아서 기탄으로 자국을 터뜨린다 ─────────
K.hero('trunks', { arch: 'dash', c: ['#8a6aff', '#1a1040', '#ffe86a'],
  base: { name: '샤이닝 소드 어택', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.22, 0.36, 0.5, 0.95],
    eff: [{ t: 'dmg', m: 0.61, b: 0 }, { t: 'dmg', m: 0.61, b: 1 }, { t: 'dmg', m: 0.61, b: 2 }, { t: 'dmg', m: 1, b: 3 }, { t: 'taunt', dur: 6, b: 3 }, { t: 'knock', n: 1, b: 3 }],
    desc: '칼을 뽑아 직선 4칸을 곧게 달리며 세 번 벤다 (길 위 적 모두 160%). 길에 칼 자국 셋이 남고, 줄 끝에서 돌아서 노란 기탄으로 자국을 터뜨린다 (90%). 6초 동안 눈길을 끌고 한 칸 밀어낸다.' },
  aw: { name: '버닝 어택', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.3, 0.5, 0.7, 1.2],
    eff: [{ t: 'dmg', m: 0.56, b: 0 }, { t: 'dmg', m: 0.56, b: 1 }, { t: 'dmg', m: 0.56, b: 2 }, { t: 'dmg', m: 1.8, b: 3 }, { t: 'taunt', dur: 7, b: 3 }, { t: 'knock', n: 2, b: 3 },
      { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self', b: 3 }],
    desc: '두 손을 빠르게 휘저어 만든 불덩이가 직선 4칸을 굴러 세 번 태우고 (모두 140%), 그 뒤를 달려 터지는 불 속을 벤다 (180%). 7초 동안 눈길을 끌고 두 칸 밀어낸다. 내 방어 +30% (10초).' } });

// ───────── 베지터: 연사. 두 손을 번갈아 노란 기탄을 쉴 새 없이 퍼붓고, 마지막에 큰 빛 덩이 ─────────
function seq(n, t0, step) { var b = []; for (var i = 0; i < n; i++) b.push(+(t0 + i * step).toFixed(3)); return b; }
K.hero('vegeta', { arch: 'barrage', c: ['#ffe14a', '#1a2a6a', '#fffbe0'],
  base: { name: '빅뱅 어택', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', beats: seq(6, 0.3, 0.1).concat([1.25]),
    eff: seq(6, 0, 1).map(function (i) { return { t: 'dmg', m: 0.26, b: i }; }).concat([{ t: 'dmg', m: 1.3, b: 6 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 6 }]),
    desc: '하늘에서 두 손을 번갈아 내밀며 2~6칸 밖, 둘레 2칸에 노란 기탄 여섯 발을 퍼붓는다 (모두 120%). "끝이다!" 하며 한 손바닥으로 큰 빛 덩이를 쏜다 (100%). 화상 6초.' },
  aw: { name: '파이널 플래시', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', beats: seq(8, 0.3, 0.09).concat([1.6]),
    eff: seq(8, 0, 1).map(function (i) { return { t: 'dmg', m: 0.21, b: i }; }).concat([{ t: 'dmg', m: 2.11, b: 8 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 8 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 8 }]),
    desc: '기탄 여덟 발을 퍼붓고 (모두 130%), 두 손을 모아 굵은 빛줄기를 내리쏜다 (160%). 화상 8초, 표식 (+20%, 8초).' } });

// ───────── 프리저: 낙하. 가는 빛줄기 넷이 먼저 꿰뚫고, 손가락 위에서 커진 붉은 별이 떨어진다 ─────────
K.hero('frieza', { arch: 'fall', c: ['#c86aff', '#2a0a3a', '#ff5a5a'],
  base: { name: '데스 빔', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.2, 0.3, 0.4, 0.5, 1.45],
    eff: [{ t: 'dmg', m: 0.23, type: 'magic', stat: 'atk', b: 0 }, { t: 'dmg', m: 0.23, type: 'magic', stat: 'atk', b: 1 }, { t: 'dmg', m: 0.23, type: 'magic', stat: 'atk', b: 2 }, { t: 'dmg', m: 0.23, type: 'magic', stat: 'atk', b: 3 },
      { t: 'dmg', m: 1.03, type: 'magic', stat: 'atk', b: 4 }, { t: 'buff', s: 'atk', p: -20, dur: 9, b: 4 }],
    desc: '손가락 끝에서 가는 빛줄기를 네 번 쏘아 2~6칸 밖, 둘레 2칸의 적을 꿰뚫는다 (모두 공격의 90%만큼 마법). 그 사이 손가락 위의 붉은 별이 커지고 땅에 붉은 그림자가 드리운 뒤 떨어져 터진다 (100%). 공격 −20% (9초).' },
  aw: { name: '금빛 데스 빔', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'holy', ic: 'sun', beats: [0.2, 0.3, 0.4, 0.5, 1.55],
    eff: [{ t: 'dmg', m: 0.28, type: 'magic', stat: 'atk', b: 0 }, { t: 'dmg', m: 0.28, type: 'magic', stat: 'atk', b: 1 }, { t: 'dmg', m: 0.28, type: 'magic', stat: 'atk', b: 2 }, { t: 'dmg', m: 0.28, type: 'magic', stat: 'atk', b: 3 },
      { t: 'dmg', m: 1.22, type: 'magic', stat: 'atk', b: 4 }, { t: 'hazard', k: 'fire', dur: 2, p: 4, b: 4 }, { t: 'buff', s: 'atk', p: -25, dur: 10, b: 4 }, { t: 'heal', m: 0.8, to: 'ally', r: 3, b: 4 }],
    desc: '금빛 손가락의 빛줄기 넷 (모두 100%). 큰 붉은 별이 둘레 2칸에 떨어져 110%, 불길이 2초 남는다. 공격 −25% (10초). 오늘은 안 혼나서 둘레 3칸 아군이 조금 회복한다.' } });

// ───────── 크리링: 연쇄. 노란 톱날 원반이 적에서 적으로 튀고, 벤 자리가 한 박자 늦게 갈라진다 ─────────
K.hero('krillin', { arch: 'chain', c: ['#ffd23a', '#3a2a06', '#fffbe0'],
  base: { name: '기원참', tg: 'enemy', rng: [1, 6], fx: 'fire', ic: 'bolt', beats: [0.35, 0.7],
    eff: [{ t: 'dmg', m: 2.2, b: 0 }, { t: 'chain', n: 3, r: 3, m: 2.2, b: 0 }, { t: 'dmg', m: 1.38, b: 1 }, { t: 'chain', n: 3, r: 3, m: 1.38, b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '"기원참!" 노란 톱날 원반이 6칸 안의 적을 베고 다음 적, 또 다음 적으로 튄다 (넷까지). 벤 자리가 한 박자 늦게 갈라진다. 적마다 모두 270%. 첫 적을 두 칸 밀어낸다.' },
  aw: { name: '연속 기원참', tg: 'enemy', rng: [1, 6], fx: 'fire', ic: 'bolt', beats: [0.3, 0.5, 0.7, 1.15],
    eff: [{ t: 'dmg', m: 1.09, b: 0 }, { t: 'chain', n: 2, r: 3, m: 1.09, b: 0 }, { t: 'dmg', m: 1.09, b: 1 }, { t: 'chain', n: 2, r: 3, m: 1.09, b: 1 }, { t: 'dmg', m: 1.09, b: 2 }, { t: 'chain', n: 2, r: 3, m: 1.09, b: 2 },
      { t: 'dmg', m: 1.46, to: 'foe', at: 'tgt', r: 2, b: 3 }, { t: 'knock', n: 2, b: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 3 }],
    desc: '원반 셋을 거푸 던져 저마다 적 셋을 튀며 벤다 (모두 240%). 셋이 모여 둘레를 크게 가른다 (100%). 두 칸 밀어내고 방어 −25% (10초).' } });

// ───────── 손오반: 한 방. 두 손을 이마 위로 모아 빛을 키웠다가 곧게 내리꽂는다 ─────────
K.hero('gohan', { arch: 'snipe', c: ['#ffe14a', '#3a2a00', '#fffbe0'],
  base: { name: '마센코', tg: 'dir', len: 5, fx: 'fire', ic: 'gust', beats: [1.0],
    eff: [{ t: 'dmg', m: 2.3, type: 'magic', stat: 'atk', b: 0 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 0 }, { t: 'hazard', k: 'fire', dur: 5, p: 3, b: 0 }, { t: 'buff', s: 'def', p: -35, dur: 10, to: 'self', b: 0 }],
    desc: '두 손을 이마 위로 모으자 노란 빛이 1초 동안 커진다. 앞으로 내리꽂듯 쏘면 굵은 빛줄기가 직선 5칸을 꿰뚫는다 (줄 위 모두 240%). 불태우고, 그을린 땅이 5초 남는다. 다 쏜 뒤 숨이 차서 내 방어 −35% (10초).' },
  aw: { name: '아버지와 쏜 에네르기파', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', beats: [1.45, 1.65],
    eff: [{ t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 0 }, { t: 'status', s: 'burn', dur: 10, p: 4, b: 0 }, { t: 'dmg', m: 1.5, type: 'magic', stat: 'atk', b: 1 }, { t: 'hazard', k: 'fire', dur: 6, p: 3, b: 1 },
      { t: 'buff', s: 'def', p: -25, dur: 10, to: 'self', b: 1 }],
    desc: '1.5초 동안 빛을 모으면 등 뒤에 누가 손을 얹은 것 같다. 직선 6칸에 빛줄기 두 겹 (모두 300%). 크게 불태우고 그을린 땅이 6초 남는다. 다 쏜 뒤 내 방어 −25% (10초).' } });

// ───────── 천진반: 분신. 셋째 눈을 뜨고 넷으로 나뉘어 달려들었다가 모여 기공포 ─────────
K.pet('tien_clone', { name: '천진반 분신', base: 'm_sword', sprite: 'sk2_tien_clone', clone: 1, hp: 0.5, over: { mv: 3 }, c: ['#ffb070', '#2a1a0a', '#ffe8c8'] });
K.hero('tien', { arch: 'clone', c: ['#ffb070', '#2a1a0a', '#ffe8c8'],
  base: { name: '사신권', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', beats: [0.5, 1.3],
    eff: [{ t: 'dmg', m: 1.39, type: 'magic', stat: 'mix', b: 0 }, { t: 'wPet', pet: 'tien_clone', n: 3, dur: 10, k: 0.45, ka: 0.5, kh: 0.4, kd: 0.6, cap: 4, b: 0 },
      { t: 'dmg', m: 2.16, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '이마의 셋째 눈을 번쩍 뜨고 넷으로 나뉜다. 넷이 사방으로 흩어져 둘레 2칸 적에게 달려들고 (기공 140%), 다시 모여 두 손을 모아 기공포를 내리꽂는다 (215%). 분신 셋은 10초 동안 싸운다. 분신은 약하다.' },
  aw: { name: '사신권 기공포', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', beats: [0.5, 1.4],
    eff: [{ t: 'dmg', m: 1.71, type: 'magic', stat: 'mix', b: 0 }, { t: 'wPet', pet: 'tien_clone', n: 4, dur: 12, k: 0.5, ka: 0.55, kh: 0.45, kd: 0.6, cap: 4, b: 0 },
      { t: 'dmg', m: 2.79, type: 'magic', stat: 'mix', b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '다섯으로 나뉘어 달려들고 (기공 170%), 다섯의 기공포가 가운데로 모여 터진다 (280%). 두 칸 밀어낸다. 분신 넷은 12초 동안 싸운다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 은빛 사슴: 은빛 안개 몸, 큰 뿔, 다리 끝이 빛 가루로 흩어진다
  A.add('sk2_harry_stag', { g: 'pet', rim: '#e8f4ff', glow: function (g) { A.halo(g, 32, 36, 30, '#d8ecff', 0.8); }, draw: function (g, pose, step) {
    if (pose === 'die') { for (var k = 0; k < 9; k++) dot(g, 14 + k * 4.5, 58 - (k % 3) * 2, 1.4, '#e8f4ff'); return; }
    var s = step === 1 ? -3 : step === 2 ? 3 : 0, at = pose === 'atk', gr;
    A.lean(g, pose, 0.16, function () {
      g.lineCap = 'round'; g.lineJoin = 'round';
      function leg(x0, y0, kx, ky, x1, y1, w, c) { g.strokeStyle = '#4a6aa8'; g.lineWidth = w + 1.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(kx, ky); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
      leg(25, 44, 20 + s, 50, 22 + s * 1.6, 59, 1.7, '#9cc0f0'); leg(45, 44, 49 - s, 50, 45 - s * 1.6, 59, 1.7, '#9cc0f0');      // 먼 쪽 다리
      function body() { g.beginPath(); g.moveTo(15, 24); g.quadraticCurveTo(21, 24, 23, 29); g.quadraticCurveTo(26, 32, 33, 32.5); g.quadraticCurveTo(43, 31, 50, 34); g.quadraticCurveTo(53.5, 37, 52, 42); g.quadraticCurveTo(50, 46, 44, 46); g.quadraticCurveTo(35, 42.5, 27, 46); g.quadraticCurveTo(20.5, 45.5, 20, 39); g.quadraticCurveTo(18, 33, 14.5, 30.5); g.closePath(); }      // 목과 가슴과 몸이 한 줄기로 흐른다
      body(); g.strokeStyle = '#4a6aa8'; g.lineWidth = 2; g.stroke(); gr = g.createLinearGradient(0, 24, 0, 47); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#dcecff'); gr.addColorStop(1, '#8fb6ee'); g.fillStyle = gr; g.fill();
      g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.beginPath(); g.moveTo(24, 31); g.quadraticCurveTo(28, 33.5, 34, 33.5); g.quadraticCurveTo(43, 32.5, 49, 35); g.stroke();
      leg(28, 44, 26 - s, 51, 27 - s * 1.6, 60, 2, '#f2f8ff'); leg(48, 43, 52 + s, 50, 49 + s * 1.6, 60, 2, '#f2f8ff');
      g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(51, 34); g.quadraticCurveTo(57, 32, 56, 38); g.quadraticCurveTo(54, 38, 52, 37); g.fill();      // 꼬리
      var hy = at ? 5 : 0; g.save(); g.translate(16, 26 + hy * 0.6); g.rotate(at ? -0.35 : 0);
      g.beginPath(); g.moveTo(3, -4.5); g.quadraticCurveTo(-1, -5.5, -4, -2); g.lineTo(-10, 1.4); g.quadraticCurveTo(-11, 4, -7.5, 4.2); g.lineTo(-1, 4.4); g.quadraticCurveTo(3, 4, 4, 0); g.closePath(); g.strokeStyle = '#4a6aa8'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#f4f9ff'; g.fill();      // 갸름한 머리
      g.beginPath(); g.moveTo(3, -4); g.lineTo(9.5, -6); g.lineTo(5, -0.6); g.closePath(); g.fillStyle = '#c4dcff'; g.fill(); g.fillStyle = '#23345e'; g.beginPath(); g.arc(-2.6, -0.6, 1, 0, Math.PI * 2); g.fill();
      function horn(w, c) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(1.5, -4.5); g.quadraticCurveTo(9, -9, 6, -22); g.moveTo(5.8, -10.5); g.quadraticCurveTo(13, -12, 14.5, -19); g.moveTo(7, -15); g.quadraticCurveTo(3, -18, 1.5, -22); g.moveTo(-0.5, -5); g.quadraticCurveTo(-8, -9, -6, -21); g.moveTo(-4.8, -10); g.quadraticCurveTo(-11, -11, -13, -17); g.moveTo(-6.2, -14.5); g.quadraticCurveTo(-3, -17, -2, -20.5); g.stroke(); }
      horn(3, '#4a6aa8'); horn(1.6, '#ffffff'); g.restore();      // 여러 갈래의 큰 뿔
    });
  } });
  // 천진반 분신: 몸이 살짝 비치는 무도가 실루엣. 이마의 셋째 눈만 뚜렷하다
  A.add('sk2_tien_clone', { g: 'pet', rim: '#ffd0a0', glow: function (g) { A.halo(g, 32, 34, 22, '#ffb070', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([14, 60, 22, 56, 32, 55, 42, 56, 50, 60, 32, 62]), '#ffb070', 0.6, 0.3); dot(g, 32, 57, 1.4, '#ffffff'); return; }
    var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, at = pose === 'atk', C = '#e8b890', C2 = '#5a7a5a';
    A.lean(g, pose, 0.14, function () {
      P(g, cap(28, 42, 26 - s, 58, 3), C2, 0.6, 0.3); P(g, cap(36, 42, 38 + s, 58, 3), C2, 0.6, 0.3);
      P(g, V([24, 24, 40, 24, 38, 44, 26, 44]), C2, 0.8, 0.4); line(g, [26, 40, 38, 40], '#3a2a1a', 1.2);
      P(g, cap(24, 26, at ? 10 : 18, at ? 26 : 36, 2.6), C, 0.6, 0.4); P(g, cap(40, 26, at ? 54 : 46, at ? 24 : 36, 2.6), C, 0.6, 0.4);
      P(g, B([25, 14, 32, 7, 39, 14, 38, 22, 32, 25, 26, 22]), C, 0.8, 0.6);      // 민머리
      dot(g, 29, 17, 1, '#2a1a0a'); dot(g, 35, 17, 1, '#2a1a0a'); dot(g, 32, 12, 1.6, '#ffffff'); dot(g, 32, 12, 0.8, '#ffb070');      // 셋째 눈
    });
  } });
  // 돌 기사: 회색 돌 갑옷, 투구 틈이 비어 있다. 큰 방패와 긴 창, 걸을 때 돌가루
  A.add('sk2_mcg_knight', { g: 'pet', rim: '#d8d8e0', glow: function (g) { A.halo(g, 32, 40, 24, '#8a8a96', 0.2); }, draw: function (g, pose, step) {
    if (pose === 'die') { [[18, 58, 5], [28, 56, 4], [38, 58, 6], [46, 57, 3]].forEach(function (q) { P(g, B([q[0] - q[2], q[1] + 2, q[0], q[1] - q[2], q[0] + q[2], q[1] + 2]), '#8a8a96', 0.6, 0.4); }); return; }
    var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, at = pose === 'atk';
    A.lean(g, pose, 0.1, function () {
      P(g, cap(27, 44, 26 - s, 58, 3.6), '#8a8a96', 1, 0.5); P(g, cap(37, 44, 38 + s, 58, 3.6), '#8a8a96', 1, 0.5);
      P(g, V([22, 26, 42, 26, 40, 46, 24, 46]), '#a8a8b0', 2, 0.8); line(g, [24, 34, 40, 34], '#6a6a74', 0.8); line(g, [32, 26, 32, 46], '#6a6a74', 0.6);
      P(g, V([24, 8, 40, 8, 41, 24, 23, 24]), '#a8a8b0', 2, 0.8); P(g, V([26, 14, 38, 14, 38, 17, 26, 17]), '#1a1a20', 0, 0, 0);      // 투구, 빈 틈
      var tx2 = at ? 58 : 50, ty = at ? 30 : 4; line(g, [at ? 30 : 46, at ? 34 : 52, tx2, ty], '#6a5a44', 2); P(g, V(at ? [56, 27, 63, 30, 56, 33] : [47, 6, 50, -2, 53, 6]), '#d8d8e0', 0.6, 0.6);      // 창
      P(g, B([8, 24, 20, 22, 21, 44, 14, 50, 7, 44]), '#8a8a96', 1.6, 0.8); P(g, B([11, 28, 18, 27, 18, 42, 14, 46, 10, 42]), '#b8b8c2', 0, 0.4, 0);      // 방패
      dot(g, 20 + step * 4, 58 + (step % 2), 1, '#b8b8c2'); dot(g, 42 - step * 3, 59, 0.8, '#b8b8c2');
    });
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2;
// 셋째 몫의 파일들이 함께 쓰는 손: 무거운 그림을 작은 캔버스에 한 번 구워 두고 찍는다 (모양은 영웅마다 제 것을 그린다)
if (!K.w3) K.w3 = { S: {}, bake: function (key, W, H, ox, oy, fn) { var c = K.w3.S[key], q; if (c || typeof document === 'undefined') return c || null; c = document.createElement('canvas'); c.width = Math.ceil(W * 2); c.height = Math.ceil(H * 2); q = c.getContext('2d'); q.scale(2, 2); q.translate(ox, oy); q.lineJoin = q.lineCap = 'round'; fn(q); c.ox = ox; c.oy = oy; c.w = W; c.h = H; return (K.w3.S[key] = c); },
  put: function (g, c, x, y, sx, sy, a, add) { if (!c || !(a > 0)) return; g.save(); g.globalAlpha *= Math.min(1, a); if (add) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.translate(x, y); g.scale(sx == null ? 1 : sx, sy == null ? sx == null ? 1 : sx : sy); g.drawImage(c, -c.ox, -c.oy, c.w, c.h); g.restore(); } };
var bake = K.w3.bake, put = K.w3.put;
function tx(t) { return t * 16 + 8; }
function ell(g, x, y, rx, ry, r, a0, a1) { g.ellipse(x, y, rx > 0.01 ? rx : 0.01, ry > 0.01 ? ry : 0.01, r, a0, a1); }      // 반지름이 0 아래로 내려가도 그리기가 멈추지 않게
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function blob(g, x, y, rx, ry, col, al, wob, t, n) {
  n = n || 18; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (var i = 0; i <= n; i++) { var an = i / n * PI * 2, k = 1 + (wob || 0) * sin(an * 5 + t * 3); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rx * k, y + sin(an) * ry * k); }
  g.fill();
}
function beam(g, x0, y0, x1, y1, w, c1, c2, a) {
  [[w * 2.4, c1, 0.3], [w, c1, 0.9], [w * 0.4, c2, 1]].forEach(function (q) { g.globalAlpha = a * q[2]; g.strokeStyle = q[1]; g.lineWidth = q[0]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); });
}
function zig(g, pts, w, c1, c2, a, seed) {      // 꺾인 저주 줄기
  [[w * 2.2, c1, 0.4], [w, c2, 1]].forEach(function (q) { g.globalAlpha = a * q[2]; g.strokeStyle = q[1]; g.lineWidth = q[0]; g.beginPath();
    for (var i = 0; i < pts.length - 1; i++) { var A = pts[i], B = pts[i + 1]; if (!i) g.moveTo(A[0], A[1]); for (var k = 1; k <= 4; k++) { var t = k / 4, o = k < 4 ? (hs(i * 7 + k, seed) - 0.5) * 10 : 0; g.lineTo(A[0] + (B[0] - A[0]) * t - (B[1] - A[1]) / 30 * o, A[1] + (B[1] - A[1]) * t + (B[0] - A[0]) / 30 * o); } }
    g.stroke(); });
}

// ── 이 묶음이 함께 쓰는 작은 붓 (8.9.32 둘째 마당 · 붓은 sk2_gfx.js 의 K.G) ──
function c3Oy(V, uid) { var w = uid != null && V.vu ? V.vu[uid] : null; return w && w.skp ? w.skp.oy : 0; }      // 떠오른 몸을 따라간다
function c3At(V, id, x, y) { var w = id != null && V.vu ? V.vu[id] : null; return w && !w.gone ? [w.x * 16 + 8, w.y * 16 + 8] : [x * 16 + 8, y * 16 + 8]; }      // 유닛의 지금 자리 (없으면 넘긴 칸)
function c3Scorch(g, x, y, R, a) { var sh = g.createRadialGradient(x, y, 0, x, y, R); sh.addColorStop(0, '#0a0604c0'); sh.addColorStop(0.6, '#0a0604a0'); sh.addColorStop(0.84, '#0a060440'); sh.addColorStop(1, '#0a060400'); g.save(); g.globalAlpha *= a; g.fillStyle = sh; g.fillRect(x - R, y - R, R * 2, R * 2); g.restore(); }      // 그을린 땅: 가장자리가 풀린다
// 구덩이의 금을 한 번 구워 둔다: [검은 금, 달아오른 금(더하는 겹으로 찍는다), 반지름]. cols = [번짐, 몸, 심]
function c3Crater(R, cols, n) {
  if (typeof document === 'undefined') return null; var S2 = Math.ceil(R) + 8, o = [], pass, i, j, an, r, cv, q, P, b; n = n || 11;
  for (pass = 0; pass < 2; pass++) {
    cv = document.createElement('canvas'); cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round'; if (pass) q.globalCompositeOperation = 'lighter';
    (pass ? [[cols[0], 2.8, 0.4], [cols[1], 1.1, 0.9], [cols[2], 0.4, 0.9]] : [['#070403', 1.5, 0.6]]).forEach(function (L) {
      q.strokeStyle = L[0]; q.lineWidth = L[1]; q.globalAlpha = L[2]; q.beginPath();
      for (i = 0; i < n; i++) {
        an = (i + hs(i, 1) * 0.7) / n * PI * 2; P = [[cos(an) * 3, sin(an) * 3]];
        for (j = 1; j <= 5; j++) { an += (hs(i * 7 + j, 2) - 0.5) * 0.5; r = R * j / 5 * (0.55 + 0.45 * hs(i, 3)); P.push([cos(an) * r, sin(an) * r * 0.86]); }
        q.moveTo(P[0][0], P[0][1]); for (j = 1; j <= 5; j++) q.lineTo(P[j][0], P[j][1]);
        b = P[2 + i % 2]; an += (i % 2 ? 1 : -1) * 0.9; q.moveTo(b[0], b[1]); q.lineTo(b[0] + cos(an) * R * 0.16, b[1] + sin(an) * R * 0.14); q.lineTo(b[0] + cos(an + 0.5) * R * 0.27, b[1] + sin(an + 0.5) * R * 0.23);
      }
      q.stroke();
    });
    o.push(cv);
  }
  o.push(S2); return o;
}
function c3Cracks(g, bk, x, y, hot, tm) { if (!bk) return; g.save(); g.imageSmoothingEnabled = true; g.drawImage(bk[0], x - bk[2], y - bk[2], bk[2] * 2, bk[2] * 2); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * (0.8 + 0.2 * sin(tm * 5)); g.drawImage(bk[1], x - bk[2], y - bk[2], bk[2] * 2, bk[2] * 2); } g.restore(); }
// 가로로 풀린 굵은 빛줄기 한 장 (x0, y0 에서 ang 쪽으로 len). cols = [번짐, 몸, 속]
function c3Ray(g, x0, y0, ang, len, w, cols) {
  if (!(w > 0.2)) return; g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x0, y0); g.rotate(ang); var gr = g.createLinearGradient(0, -w * 1.7, 0, w * 1.7);
  gr.addColorStop(0, cols[0] + '00'); gr.addColorStop(0.2, cols[0] + '50'); gr.addColorStop(0.34, cols[1] + 'd0'); gr.addColorStop(0.43, cols[2]); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.57, cols[2]); gr.addColorStop(0.66, cols[1] + 'd0'); gr.addColorStop(0.8, cols[0] + '50'); gr.addColorStop(1, cols[0] + '00');
  g.fillStyle = gr; g.fillRect(0, -w * 1.7, len, w * 3.4); g.restore();
}
// 부푸는 빛의 반구 (터지는 빛 덩이). cols = [속, 몸, 가장자리]
function c3Dome(g, x, y, R, a, cols) { if (!(a > 0) || !(R > 0.5)) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; var gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, cols[0]); gr.addColorStop(0.7, cols[1] + 'e6'); gr.addColorStop(0.9, cols[2] + '90'); gr.addColorStop(1, cols[2] + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, PI * 2); g.fill(); g.restore(); }

// ── 해리 (8.9.32 다시 그림): 지팡이 끝이 반짝이고 붉은 빛줄기가 적을 밀친다. 빛줄기 끝에 은빛 안개가 모여 뿔의 빛이 솟고 사슴이 나타난다 (사슴은 소환수 그림).
//   각성은 은빛 빛줄기와 화면 위로 서는 은빛 기둥. 박자와 숫자는 그대로 ──
var HR = { r: '#ff3a4a', p: '#ff9aa0', s: '#cfe8ff', b: '#8ab8ff', w: '#ffffff' };
X.kind('hr_beam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지팡이 끝에서 적까지: 풀린 빛줄기, 줄기를 감는 빛가루, 맞는 자리의 터짐과 밀려나는 줄
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, x0 = x + p.dir * 9, y0 = y - 13, q = c3At(V, p.tid, p.x1, p.y1), x1 = q[0], y1 = q[1] - 8, L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, ca = (x1 - x0) / L, sa = (y1 - y0) / L, k = G.out(t / 0.1), w = (p.wd || (p.big ? 6 : 4.4)) * (p.clash ? 1 + 0.12 * sin(tm * 40) : t < 0.3 ? 1 : 1 - G.io((t - 0.3) / (p.dur - 0.3))), C = p.big ? [HR.b, HR.s, HR.w] : [HR.r, HR.p, '#ffe0e0'], i, d, e;
  if (p.clash) { L = Math.max(10, L - 9) * hrPush(t / p.clash); x1 = x0 + ca * L; y1 = y0 + sa * L; }      // 맞버티는 동안은 부딪는 자리까지만 뻗는다
  c3Ray(g, x0, y0, Math.atan2(sa, ca), L * k, w, C);
  if (!V.lite && w > 0.5) for (i = 0; i < 8; i++) { d = ((tm * 2.2 + i / 8) % 1) * L * k; G.glow(g, x0 + ca * d - sa * sin(d * 0.2 + i) * (w + 2), y0 + sa * d + ca * sin(d * 0.2 + i) * (w + 2), 2.2, C[2], 0.9); }
  G.flare(g, x0, y0, 6 + w * 1.4, C[2], u01(w / 3), tm * 3);
  if (!p.clash && t > 0.08 && t < 0.5) { e = (t - 0.08) / 0.42; G.hit(g, x1, y1, p.big ? 22 : 16, e, C[0], 3 + p.i); for (i = -1; i <= 1; i++) G.streak(g, x1 + ca * 6 - sa * i * 6, y1 + sa * 6 + ca * i * 6, x1 + ca * (22 + 18 * e) - sa * i * 6, y1 + sa * (22 + 18 * e) + ca * i * 6, 1.1, C[2], 1 - e); if (!V.lite) G.sparks(g, x1, y1, e, 7 + p.i, C[2], { n: 7, r: 26, up: 0.4, len: 5 }); }
} });
X.kind('hr_mist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 은빛 안개가 모여 뿔의 빛이 솟는다. 빛가루가 오래 떠오른다
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, q = c3At(V, p.tid, p.lx, p.ly), cx = q[0], cy = q[1], k = G.io(u01(t / 0.45)), fo = u01((p.dur - t) / 0.8), e = u01((t - 0.3) / 0.5), i, an, r, s = p.big ? 1.35 : 1;
  g.save(); g.globalAlpha *= fo;
  G.pool(g, cx, cy + 4, 30 * s, HR.b, 0.55); G.ring(g, cx, cy + 6, 34 * s * (1.2 - 0.4 * k), HR.s, 0.5 * u01(t * 5), { w: 1.2 });
  for (i = 0; i < (V.lite ? 5 : 9); i++) { an = i * 0.7 + tm * 1.6; r = 34 * s * (1 - k) + 6; G.soft(g, cx + cos(an) * r, cy - 8 + sin(an) * r * 0.5, 8 + 3 * sin(i), '#e8f4ff', 0.28 * (1 - e)); }      // 모여드는 안개
  if (e > 0 && e < 1) { for (i = -1; i <= 1; i += 2) { G.streak(g, cx + i * 3, cy - 14, cx + i * 14 * s, cy - 14 - 26 * s * G.out(e), 2, HR.s, 1 - e); G.streak(g, cx + i * 8 * s, cy - 14 - 12 * s * G.out(e), cx + i * 20 * s, cy - 14 - 16 * s * G.out(e), 1.3, HR.w, 1 - e); G.streak(g, cx + i * 11 * s, cy - 14 - 20 * s * G.out(e), cx + i * 19 * s, cy - 14 - 30 * s * G.out(e), 1.1, HR.w, 1 - e); }      // 뿔 꼴의 빛
    G.glow(g, cx, cy - 12, 26 * s, HR.w, 0.8 * (1 - e)); G.ring(g, cx, cy + 6, 8 + 46 * s * G.out(e), HR.s, (1 - e) * (1 - e), { w: 3.4 * (1 - e) + 0.8 }); }
  if (p.big && t < 1.0) G.pillar(g, cx, cy + 5, 12 * (1 - u01(t / 1.0)) + 4, Math.max(100, cy - V.cam.y + 20) * G.back(u01((t - 0.25) / 0.2)), HR.s, u01((t - 0.25) * 6) * (1 - u01((t - 0.6) / 0.4)) * 0.8);
  if (!V.lite) G.embers(g, cx, cy + 8, 56 * s, 52 * s, tm * 1.1, 11, HR.s, 12, u01(t * 3));
  g.restore();
} });
// 8.9.43 본보기와 나란히 놓고 다시 (기본기): 붉은 줄기가 적 앞의 어두운 막에 부딪혀 불티를 쏟으며 밀고 들어가다, 둘째 박자에 막을 깨고 꿰뚫는다.
//   줄기 밑의 땅이 길게 그을리고, 튕겨 나간 은빛 막대가 빙글 돌아 땅에 꽂힌다
function hrPush(k) { k = u01(k); return 0.58 + 0.34 * K.G.io(k) + 0.03 * sin(k * 40); }      // 부딪는 자리: 조금씩 밀고 들어간다
X.kind('c3hr_clash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 맞버팀: 적 앞의 어두운 막, 부딪는 자리의 흰 불덩이, 땅으로 쏟아지는 불티
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, x0 = x + p.dir * 9, y0 = y - 13, q = c3At(V, p.tid, p.x1, p.y1), x1 = q[0], y1 = q[1] - 8, L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, ca = (x1 - x0) / L, sa = (y1 - y0) / L, an = Math.atan2(sa, ca);
  var brk = t >= p.hold, e = brk ? u01((t - p.hold) / (p.dur - p.hold)) : 0, Lc = Math.max(10, L - 9) * hrPush(t / p.hold), bx = x0 + ca * Lc, by = y0 + sa * Lc, i, k, sx, sy, r;
  if (!brk) {
    g.save(); g.translate(bx + ca * 5, by + sa * 5); g.rotate(an); g.lineCap = 'round';      // 막: 줄기 쪽으로 볼록한 어두운 테, 눌릴수록 금이 간다
    g.strokeStyle = '#1a0a2ac0'; g.lineWidth = 5; g.beginPath(); g.arc(16, 0, 20, PI - 1.0, PI + 1.0); g.stroke(); g.strokeStyle = '#b08aff'; g.lineWidth = 1.2; g.globalAlpha *= 0.8; g.beginPath(); g.arc(16, 0, 22, PI - 1.0, PI + 1.0); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 0.8; g.globalAlpha *= u01(t / p.hold); g.beginPath(); for (i = 0; i < 5; i++) { k = PI + (hs(i, 2) - 0.5) * 1.7; g.moveTo(16 + cos(k) * 19, sin(k) * 19); g.lineTo(16 + cos(k + 0.12) * 24, sin(k + 0.12) * 24); g.lineTo(16 + cos(k - 0.08) * 28, sin(k - 0.08) * 28); } g.stroke(); g.restore();
    r = 5 + 2 * sin(tm * 34) + 3 * u01(t / p.hold); if (p.pulse != null && t > p.pulse && t < p.pulse + 0.3) { k = (t - p.pulse) / 0.3; r += 4 * (1 - k); G.ring(g, bx, by, 6 + 34 * G.out(k), HR.p, (1 - k) * (1 - k), { w: 3 * (1 - k) + 0.6 }); G.lines(g, bx, by, 10, 26 + 20 * k, 10, 5, HR.p, (1 - k) * 0.7); }
    G.glow(g, bx, by, r * 2.6, HR.r, 0.8); G.glow(g, bx, by, r * 1.0, '#ffe9a0', 0.9); G.flare(g, bx, by, r * 1.5, '#ffd8a0', 0.85, tm * 5);
    for (i = 0; i < 6; i++) { k = tm * 3 + i * 1.05; G.streak(g, bx, by, bx - ca * 4 + cos(k) * (14 + 8 * hs(i, 1)), by + sin(k) * (14 + 8 * hs(i, 1)), 1.2, i % 2 ? '#ffe9a0' : HR.p, 0.8); }
  } else {      // 막이 깨진다: 조각이 뒤로 튀고 둥근 테가 퍼진다
    G.ring(g, bx, by, 8 + 50 * G.out(e), HR.p, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.6 }); G.glow(g, bx, by, 30 * (1 - e), '#ffffff', 0.9 * (1 - e));
    g.save(); g.fillStyle = '#2a1440'; g.strokeStyle = '#b08aff'; g.lineWidth = 0.6; g.globalAlpha *= 1 - e;
    for (i = 0; i < (V.lite ? 4 : 8); i++) { k = an + (hs(i, 5) - 0.5) * 2.2; r = (16 + 40 * hs(i, 6)) * G.out(e); sx = bx + cos(k) * r; sy = by + sin(k) * r + 30 * e * e; g.save(); g.translate(sx, sy); g.rotate(e * 9 + i); g.beginPath(); g.moveTo(-4, -2); g.lineTo(3, -3); g.lineTo(4, 2); g.lineTo(-2, 3); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    g.restore();
  }
  for (i = 0; i < (V.lite ? 6 : 14); i++) {      // 쏟아지는 불티: 부딪는 자리에서 튀어 올라 땅으로 떨어진다
    k = ((t * 2.4 + hs(i, 3)) % 1); if (brk && k < e) continue; sx = bx + (hs(i, 4) - 0.5) * 50 * k - ca * 10 * k; sy = by - 26 * k * (1 - k) * 2.2 + (p.gy - by) * k * k;
    G.streak(g, sx, sy, sx - (hs(i, 4) - 0.5) * 6, sy - 5 + 8 * k, 1.1, i % 3 ? '#ffd27a' : '#ffffff', 0.95 * (1 - k * 0.5) * (brk ? 1 - e : 1));
  }
} });
X.kind('c3hr_burn', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 줄기 밑의 땅: 길게 그을린 띠와 불티가 떨어져 탄 자리들. 빨갛게 달았다가 식는다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.8), k = G.out(t / (p.grow || 0.25)), W = p.wide ? 1.7 : 1, hot = u01(1 - (t - (p.grow || 0)) / 2.0), x0 = tx(p.x0), y0 = tx(p.y0) + 5, x1 = x0 + (tx(p.x1) - x0) * k, y1 = y0 + (tx(p.y1) + 5 - y0) * k, dx = x1 - x0, dy = y1 - y0, L = sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, i, j, w, sx, sy, r;
  g.save(); g.globalAlpha *= fo;
  for (j = 0; j < 3; j++) { w = [9, 5, 2][j] * W; g.fillStyle = (p.wide ? ['#0a060450', '#0a060490', '#050302e0'] : ['#0a060430', '#0a060470', '#050302c0'])[j]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + nx * w, (y0 + y1) / 2 + ny * w * 0.6 + w * 0.3, x1, y1); g.quadraticCurveTo((x0 + x1) / 2 - nx * w, (y0 + y1) / 2 - ny * w * 0.6 - w * 0.3, x0, y0); g.fill(); }
  for (i = 0; i < (V.lite ? 5 : p.wide ? 16 : 11); i++) { j = (p.wide ? 0.2 : 0.45) + (p.wide ? 0.8 : 0.6) * hs(i, 1); if (j > k * 1.05) continue; w = (hs(i, 2) - 0.5) * 34 * W; sx = x0 + dx * j + nx * w; sy = y0 + dy * j + ny * w * 0.6 + w * 0.25; r = 3 + 4 * hs(i, 3);
    c3Scorch(g, sx, sy, r * 1.25, 0.6); if (hot > 0) G.glow(g, sx, sy, r * 0.6 * (0.8 + 0.2 * sin(tm * 7 + i)), i % 2 ? p.c[0] : '#ffb060', 0.8 * hot, 0.6); }
  if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = p.c[0]; g.lineWidth = 1.4 * W * W; g.lineCap = 'round'; g.globalAlpha *= (p.wide ? 0.85 : 0.7) * Math.min(1, hot); g.beginPath(); g.moveTo(x0 + dx * 0.1, y0 + dy * 0.1); g.lineTo(x0 + dx * 0.96, y0 + dy * 0.96); g.stroke(); }
  g.restore();
  if (!V.lite && t < 2.2) for (i = 0; i < 4; i++) { j = (tm * 0.4 + i / 4) % 1; G.soft(g, x0 + dx * (0.3 + 0.2 * i), y0 + dy * (0.3 + 0.2 * i) - j * 22, 4 + 5 * j, '#2a2420', 0.35 * sin(PI * j) * fo * (1 - t / 2.2)); }      // 오르는 김
} });
X.kind('c3hr_fling', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 튕겨 나간 은빛 막대: 빙글 돌며 솟았다가 떨어져 땅에 비스듬히 꽂힌다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, fl = 0.55, k = u01(t / fl), fo = u01((p.dur - t) / 0.5), x0 = tx(p.lx), y0 = tx(p.ly) - 8, x1 = x0 + p.dir * 44 + p.sx, y1 = tx(p.ly) + 20 + p.sy, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k - 84 * sin(PI * k), an = k < 1 ? t * 26 : (p.dir > 0 ? 2.1 : 1.05), e = t - fl;
  if (k < 1 && !V.lite) G.streak(g, x, y, x - (x1 - x0) * 0.12, y - (y1 - y0) * 0.12 + 14 * cos(PI * k), 1.4, HR.s, 0.5);
  if (k >= 1) { c3Scorch(g, x1, y1 + 2, 15, 0.85 * fo); if (e < 0.4) { G.ring(g, x1, y1 + 2, 4 + 26 * G.out(e / 0.4), HR.s, 1 - e / 0.4, { w: 2 }); G.sparks(g, x1, y1, e / 0.4, 5, '#8a7a5a', { n: 7, r: 18, up: 0.8, len: 4, w: 1.2 }); if (!V.lite) G.debris(g, x1, y1, e / 0.4, 12, '#3a2a1c', { n: 5, r: 16, up: 14, sz: 2.4 }); } }
  g.save(); g.globalAlpha *= fo; g.translate(x, y); g.rotate(an); g.lineCap = 'round'; g.strokeStyle = '#14141c'; g.lineWidth = 5.4; g.beginPath(); g.moveTo(-19, 0); g.lineTo(k < 1 ? 19 : 4, 0); g.stroke(); g.strokeStyle = '#6a4a2a'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(-19, 0); g.lineTo(k < 1 ? 19 : 4, 0); g.stroke(); g.strokeStyle = '#e8d8b8'; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-18, -0.8); g.lineTo(k < 1 ? 14 : 2, -0.8); g.stroke(); g.strokeStyle = '#d8e4f4'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(-19, 0); g.lineTo(-14, 0); g.stroke(); g.restore();
  if (k < 1) G.flare(g, x, y, 8, '#ffffff', 0.8, t * 8); else { G.flare(g, x1 - cos(an) * 18, y1 - sin(an) * 18, 5 + 2 * sin(time * 6), '#ffffff', 0.8 * fo, time); G.glow(g, x1 - cos(an) * 18, y1 - sin(an) * 18, 9, HR.s, 0.45 * fo); }
} });
// 번개 꼴로 꺾인 골 (오른쪽으로 뻗는다 · 한 번 구워 둔다): [식은 골, 너비, 반높이, 단 빛, 은빛 서리]
var HRB = (K.G && K.G.store ? K.G.store() : {});
function hrBolt(len) {
  var o = HRB[len], i, W, H = 36, P, cv, q, k; if (o) return o; if (typeof document === 'undefined') return null; W = len * 1.15 + 24;
  // 꺾인 줄기 하나(갈수록 가늘다)와 잔가지 넷. [길이의 몫, 옆, 굵기]
  var T = [[[0, -3, 5.5], [0.3, 9, 5.2], [0.27, -9, 5], [0.6, 7, 4.2], [0.56, -8, 3.8], [0.86, 5, 2.8], [0.84, -4, 2.2], [1.1, 4, 0.3]], [[0.3, 9, 2.4], [0.41, 17, 1.6], [0.5, 16, 0.2]], [[0.27, -9, 2.4], [0.4, -18, 1.6], [0.46, -16, 1.2], [0.56, -23, 0.2]], [[0.6, 7, 2], [0.7, 15, 1.2], [0.8, 15, 0.2]], [[0.56, -8, 2], [0.7, -14, 1.1], [0.78, -12, 0.2]]];
  P = T[0].map(function (v) { return [v[0] * len, v[1]]; }); o = [null, W, H];
  function cvs() { cv = document.createElement('canvas'); cv.width = Math.ceil(W * 2); cv.height = H * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(12, H); q.lineJoin = 'round'; }
  function line(k, add, dy) { q.lineJoin = q.lineCap = 'round'; T.forEach(function (L) { for (var i = 1; i < L.length; i++) { var a = L[i - 1], b = L[i], X = (b[0] - a[0]) * len, Y = b[1] - a[1], l = sqrt(X * X + Y * Y) || 1, wa = a[2] * k * 0.52 + add, wb = b[2] * k * 0.52 + add; q.beginPath(); q.arc(a[0] * len, a[1] + dy, wa * 0.96, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(a[0] * len - Y / l * wa, a[1] + X / l * wa + dy); q.lineTo(b[0] * len - Y / l * wb, b[1] + X / l * wb + dy); q.lineTo(b[0] * len + Y / l * wb, b[1] - X / l * wb + dy); q.lineTo(a[0] * len + Y / l * wa, a[1] - X / l * wa + dy); q.fill(); } }); }
  cvs(); q.fillStyle = '#1a101670'; line(1, 2.6, 1); q.fillStyle = '#4a3626'; line(1, 1.3, 0.5); q.fillStyle = '#9a7e56'; line(1, 0.9, -0.6); q.fillStyle = '#120b12'; line(0.95, 0.2, 0.3);
  for (i = 0; i < 16; i++) { k = P[i % 7]; var z = P[i % 7 + 1], h = hs(i, 5), X0 = k[0] + (z[0] - k[0]) * h + (hs(i, 6) - 0.5) * 7, Y0 = k[1] + (z[1] - k[1]) * h + (hs(i, 7) - 0.5) * 10, s = 1.3 + 2 * hs(i, 8); q.fillStyle = '#2a1c16'; q.beginPath(); q.ellipse(X0, Y0 + 0.7, s * 1.3, s, 0, 0, PI * 2); q.fill(); q.fillStyle = '#8a6c4a'; q.beginPath(); q.ellipse(X0, Y0, s, s * 0.7, 0, 0, PI * 2); q.fill(); }
  o[0] = cv;
  [['#ff3a3a', '#ffb060', '#fff0d0'], ['#5a90ff', '#a8d0ff', '#ffffff']].forEach(function (C, m) { cvs(); q.shadowColor = C[0]; q.shadowBlur = 18; q.fillStyle = C[0]; q.globalAlpha = 0.9; line(0.8, 0.4, 0); q.shadowBlur = 5; q.fillStyle = C[1]; q.globalAlpha = 1; line(0.55, 0.1, 0); q.shadowBlur = 0; q.fillStyle = C[2]; line(0.3, 0, 0); o.push(cv); });
  return (HRB[len] = o);
}
// 각성: 적이 밀려난 자리에서 은빛 뿔 한 쌍이 나무처럼 갈라지며 화면 위까지 자란다. 뿔끝마다 별이 맺혔다가 빛가루로 흩어진다
var HRA = (K.G && K.G.store ? K.G.store() : {});
function hrAntler() {
  if (HRA.k) return HRA.k; if (typeof document === 'undefined') return null; var W = 110, H = 200, cv, q, tips = [], i, j, n = 26;
  // 줄기 하나와 가지 여섯 (오른쪽 뿔 · 왼쪽은 뒤집어 쓴다): [x0, y0, 휘는 곳, 끝, 밑동의 굵기]
  var B = [[5, 0, 78, -34, 84, -92, 46, -178, 6], [22, -14, 24, -34, 20, -48, 8, -66, 3], [44, -32, 72, -40, 92, -56, 98, -84, 3.6], [62, -58, 88, -74, 100, -98, 97, -126, 3.4], [68, -86, 90, -106, 94, -130, 84, -160, 3], [64, -112, 46, -122, 34, -140, 30, -164, 2.6], [58, -138, 74, -154, 76, -170, 70, -190, 2]];
  function at(b, t) { var u = 1 - t; return [u * u * u * b[0] + 3 * u * u * t * b[2] + 3 * u * t * t * b[4] + t * t * t * b[6], u * u * u * b[1] + 3 * u * u * t * b[3] + 3 * u * t * t * b[5] + t * t * t * b[7]]; }
  cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 2; q = cv.getContext('2d'); q.scale(2, 2); q.translate(0, H - 6);
  function shape(grow, k) { B.forEach(function (b) { var L = [], R = []; for (i = 0; i <= n; i++) { var t = i / n, a = at(b, t), c = at(b, Math.min(1, t + 0.02)), d = at(b, Math.max(0, t - 0.02)), dx = c[0] - d[0], dy = c[1] - d[1], l = sqrt(dx * dx + dy * dy) || 1, w = b[8] * k * Math.pow(1 - t, 0.75) + grow; L.push([a[0] - dy / l * w, a[1] + dx / l * w]); R.push([a[0] + dy / l * w, a[1] - dx / l * w]); } q.beginPath(); L.concat(R.reverse()).forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.closePath(); q.fill(); }); }
  q.fillStyle = '#2a5cff'; q.shadowColor = '#4a86ff'; q.shadowBlur = 26; q.globalAlpha = 0.5; shape(0.6, 1); q.shadowBlur = 10; q.globalAlpha = 1; q.fillStyle = '#86b4ff'; shape(0.2, 1); q.shadowBlur = 0; q.fillStyle = '#dcebff'; shape(-0.1, 0.72); q.fillStyle = '#ffffff'; shape(-0.1, 0.4);
  B.forEach(function (b) { tips.push([b[6], b[7]]); });
  return (HRA.k = [cv, W, H, tips]);
}
X.kind('c3hr_antler', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, B = hrAntler(); if (!G || !B || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / 0.4)), al = 1 - G.io((t - 0.85) / (p.dur - 0.85)), s, i, T, sx = 0.62, sy = 0.92, h = B[2] * k, Q = c3At(V, p.tid, p.lx, p.ly); x = Q[0]; y = Q[1] + 2;
  if (p.gl) {      // 바닥: 뿔이 흩어진 뒤 그 무늬가 은빛 서리로 땅에 누워 남는다
    al = G.io(u01((t - 0.3) / 0.7)) * u01((p.dur - t) / 1.0); x = tx(p.lx); y = tx(p.ly) + 4; G.soft(g, x, y, 92, '#0a1020', 0.4 * al, 0.5); G.glow(g, x, y, 88, HR.b, 0.5 * al, 0.5);
    for (i = 0; i < 4; i++) { g.save(); g.translate(x, y); g.scale(i % 2 ? -0.72 : 0.72, i < 2 ? 0.27 : -0.27); g.imageSmoothingEnabled = true; g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * 0.8; g.drawImage(B[0], 0, 6 - B[2], B[1], B[2]); g.restore(); }
    if (!V.lite) for (i = 0; i < 9; i++) { var e = Math.pow(sin(PI * ((tm * 0.5 + hs(i, 6)) % 1)), 3); G.flare(g, x + cos(i * 0.7) * 75 * (0.3 + 0.7 * hs(i, 2)), y + sin(i * 0.7) * 36 * (0.3 + 0.7 * hs(i, 2)), 2 + 7 * e, '#ffffff', e * al, 0.4); }
    return; }
  if (t < 0.4) G.glow(g, x, y - 8, 50, '#ffffff', 0.8 * (1 - t / 0.4));
  G.glow(g, x, y - 60, 90, HR.b, 0.3 * al);
  for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x, y); g.scale(s * sx, sy); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= al * (0.9 + 0.1 * sin(tm * 8 + s)); g.beginPath(); g.rect(0, 8 - h, B[1], h + 4); g.clip(); g.drawImage(B[0], 0, 6 - B[2], B[1], B[2]); g.restore();
    for (i = 0; i < B[3].length; i++) { T = B[3][i]; if (-T[1] > h - 8) continue; G.flare(g, x + T[0] * s * sx, y + T[1] * sy, (i % 3 ? 5 : 9) * (0.7 + 0.3 * sin(tm * 9 + i * 2)), '#ffffff', al * 0.9, i); } }
  if (!V.lite) G.embers(g, x, y, 130, 190, tm * 0.8, 21, HR.s, 16, u01(t * 3) * u01((p.dur - t) / 0.5));
} });
// 셋째 손질 (기본기 · 덜어내고 하나를 크게): 막을 깬 붉은 줄기가 적 뒤로 부채꼴로 터져 나가고, 그 땅이 넓게 그을려 벌겋게 달았다가 검게 끝까지 남는다
X.kind('c3hr_break', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.7), k = V.calmN ? 1 : G.out(u01(t / 0.22)), hot = 1 - u01((t - 0.2) / 1.9), x0 = tx(p.x0), y0 = tx(p.y0) + 5, an = p.an, Ln = p.len * k, H = 0.62, i, a, r, e, j;
  if (p.fl) {      // 위층: 터져 나가는 붉은 부채와 흰 심 (0.4초)
    if (t > 0.42 || V.calmN) return; e = t / 0.42;
    for (i = -2; i <= 2; i++) { a = an + i * H / 2.2; G.streak(g, x0, y0 - 8, x0 + cos(a) * Ln * (1 - 0.12 * Math.abs(i)), y0 - 8 + sin(a) * Ln * 0.62 * (1 - 0.12 * Math.abs(i)), (i ? 5 : 9) * (1 - e) + 0.6, i ? HR.r : '#ffffff', (1 - e) * (i ? 0.75 : 0.95)); }
    G.glow(g, x0 + cos(an) * Ln * 0.35, y0 - 8 + sin(an) * Ln * 0.2, 34 * (1 - e) + 6, HR.p, 0.55 * (1 - e));
    if (!V.lite) G.sparks(g, x0 + cos(an) * 10, y0 - 8, e, 8, '#ffd27a', { n: 12, r: p.len * 0.8, up: 0.5, len: 7, w: 1.3 });
    return; }
  var cool = u01((t - 0.9) / 1.4), B = hrBolt(p.len);      // 번개 꼴의 골 하나: 벌겋게 달았다가 은빛 서리로 식는다
  G.soft(g, x0 + cos(an) * Ln * 0.08, y0 + sin(an) * Ln * 0.05, Ln * 0.75, '#0a0610', 0.6 * fo, 0.5);
  if (cool > 0) G.glow(g, x0 + cos(an) * Ln * 0.08, y0 + sin(an) * Ln * 0.05, Ln * 0.8, HR.b, 0.5 * cool * fo, 0.5);
  if (B) { g.save(); g.imageSmoothingEnabled = true; g.translate(x0 - cos(an) * p.len * 0.45, y0 - sin(an) * p.len * 0.32); g.scale(1, 0.85); g.rotate(an); g.scale(1, 1.2); g.beginPath(); g.rect(-20, -60, 26 + Ln * 1.15, 120); g.clip(); g.globalAlpha *= fo; g.drawImage(B[0], -12, -B[2], B[1], B[2] * 2); g.globalCompositeOperation = 'lighter'; var A0 = g.globalAlpha; if (hot > 0) { g.globalAlpha = A0 * hot * (0.9 + 0.1 * sin(tm * 9)); g.drawImage(B[3], -12, -B[2], B[1], B[2] * 2); } g.globalAlpha = A0 * cool * (0.75 + 0.15 * sin(tm * 3)); g.drawImage(B[4], -12, -B[2], B[1], B[2] * 2); g.restore(); }
  if (!V.lite && cool > 0) for (i = 0; i < 7; i++) { r = Ln * (1.05 * hs(i, 3) - 0.45); a = an + (hs(i, 4) - 0.5) * 0.9; e = Math.pow(sin(PI * ((tm * 0.6 + hs(i, 6)) % 1)), 3); G.flare(g, x0 + cos(a) * r, y0 + sin(a) * r * 0.72, 2 + 6 * e, '#e8f4ff', e * cool * fo, 0.4); }
  if (hot > 0) G.glow(g, x0 + cos(an) * Ln * 0.42, y0 + sin(an) * Ln * 0.26, Ln * 0.5, HR.r, 0.5 * hot * fo, 0.55);
  if (!V.lite) { G.embers(g, x0 + cos(an) * Ln * 0.5, y0 + sin(an) * Ln * 0.3 - 4, Ln * 0.9, 40, tm * 1.1, 33, i % 2 ? '#ffb060' : HR.p, 9, fo * (0.25 + 0.75 * hot));
    if (t < 2.4) for (i = 0; i < 4; i++) { j = (tm * 0.4 + i / 4) % 1; G.soft(g, x0 + cos(an) * Ln * (0.25 + 0.2 * i), y0 + sin(an) * Ln * 0.62 * (0.25 + 0.2 * i) - j * 24, 5 + 6 * j, '#2a2420', 0.35 * sin(PI * j) * fo * (1 - t / 2.4)); } }
} });
// 사슴의 빛 (사슴이 있는 동안 따라다닌다): 몸을 감싼 은빛과 뿔끝의 반짝임, 달려 나간 길에 남는 은빛 안개. 사슴은 소환수 그림이고, 이 조각은 그 위에 빛만 얹는다
X.kind('hr_stag', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel || !V.vu) return;
  var now = V.gclk, tm = V.calmN ? 0 : time, a = G.env(f, 0.02, 0.08), T = p.tr || (p.tr = []), id, w, px, py, i, age, L, s = p.big ? 1.3 : 1, seen = false;
  for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || !w.u.pet || w.u.pet.indexOf('harry_stag') || w.u.owner !== p.uid) continue; seen = true; px = w.x * 16 + 8; py = w.y * 16 + 8; L = T[T.length - 1];
    if (!L || (L[0] - px) * (L[0] - px) + (L[1] - py) * (L[1] - py) > 30) { T.push([px, py, now]); if (T.length > 26) T.shift(); }
    G.pool(g, px, py + 4, 28 * s, HR.b, 0.6 * a); G.glow(g, px, py - 10, 30 * s, HR.s, 0.5 * a); G.glow(g, px, py - 12, 13 * s, '#ffffff', 0.32 * a);
    G.flare(g, px - 9 * s, py - 27 * s, 4 + 2 * sin(tm * 9), '#ffffff', 0.85 * a, tm * 2); G.flare(g, px + 9 * s, py - 27 * s, 4 + 2 * sin(tm * 9 + 2), '#ffffff', 0.85 * a, -tm * 2);
    if (!V.lite) G.embers(g, px, py + 6, 30 * s, 40 * s, tm * 1.2, 5, HR.s, 7, a); }
  for (i = 0; i < T.length; i++) { age = now - T[i][2]; if (age > 3.4) continue; var fa = Math.min(1, 2 * (1 - age / 3.4)) * a, hx = T[i][0] + (i % 2 ? 4 : -4), hy2 = T[i][1] + 6 + (i % 2 ? 2.5 : -2.5);      // 은빛 발굽 자국
    G.glow(g, hx, hy2, 7, HR.b, 0.6 * fa, 0.6); g.save(); g.globalAlpha *= fa; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(hx - 1.2, hy2, 0.9, 2, 0.35, 0, PI * 2); g.ellipse(hx + 1.2, hy2, 0.9, 2, -0.35, 0, PI * 2); g.fill(); g.restore(); if (age > 1.8) continue; G.glow(g, T[i][0], T[i][1] + 5, 9, HR.b, 0.4 * (1 - age / 1.8) * a, 0.5); G.soft(g, T[i][0], T[i][1] - 4 - age * 6, 8 + age * 5, '#e8f4ff', 0.3 * (1 - age / 1.8) * a); }      // 달려 나간 길의 은빛 안개
  if (!seen && f > 0.1) p.dur = Math.min(p.dur, f * p.dur + 1.8);      // 사슴이 물러나면 안개만 걷히고 끝난다
} });
function hrArm(k) {      // 빼앗긴 무기 (꽂히는 끝이 원점): 지팡이, 칼, 도끼, 창
  return bake('hr_arm' + k, 40, 76, 20, 70, function (q) { var ink = '#1a0e10', gr; q.strokeStyle = ink; q.lineWidth = 2; if (k === 0) { gr = q.createLinearGradient(-3, 0, 3, 0); gr.addColorStop(0, '#c89a5a'); gr.addColorStop(1, '#5a3214'); q.fillStyle = gr; q.beginPath(); q.moveTo(0, 0); q.lineTo(-2.6, -40); q.lineTo(-4, -56); q.lineTo(4, -56); q.lineTo(2.6, -40); q.closePath(); q.stroke(); q.fill(); q.fillStyle = '#e8c060'; q.fillRect(-4, -43, 8, 3); q.beginPath(); q.arc(0, -58, 4.6, 0, PI * 2); q.stroke(); q.fill(); } else if (k === 1) { gr = q.createLinearGradient(-4, 0, 4, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#a8b8cc'); gr.addColorStop(1, '#5a6a80'); q.fillStyle = gr; q.beginPath(); q.moveTo(0, 0); q.lineTo(-4.4, -9); q.lineTo(-4.4, -46); q.lineTo(4.4, -46); q.lineTo(4.4, -9); q.closePath(); q.stroke(); q.fill(); q.fillStyle = '#d8a030'; q.beginPath(); q.rect(-12, -50, 24, 4.6); q.stroke(); q.fill(); q.fillStyle = '#7a2a1a'; q.beginPath(); q.rect(-2.6, -64, 5.2, 14); q.stroke(); q.fill(); q.fillStyle = '#d83a4a'; q.beginPath(); q.arc(0, -66, 3.6, 0, PI * 2); q.stroke(); q.fill(); } else if (k === 2) { q.fillStyle = '#7a4a20'; q.beginPath(); q.rect(-2.4, -58, 4.8, 56); q.stroke(); q.fill(); gr = q.createLinearGradient(-16, 0, 16, 0); gr.addColorStop(0, '#e8f0f8'); gr.addColorStop(1, '#5a6a80'); q.fillStyle = gr; q.beginPath(); q.moveTo(-3, -12); q.quadraticCurveTo(-19, -18, -15, 2); q.quadraticCurveTo(0, -6, 15, 2); q.quadraticCurveTo(19, -18, 3, -12); q.closePath(); q.stroke(); q.fill(); } else { q.fillStyle = '#8a5a2a'; q.beginPath(); q.rect(-1.8, -68, 3.6, 58); q.stroke(); q.fill(); q.fillStyle = '#dce6f2'; q.beginPath(); q.moveTo(0, 0); q.lineTo(-5.6, -11); q.lineTo(0, -19); q.lineTo(5.6, -11); q.closePath(); q.stroke(); q.fill(); q.fillStyle = '#d83a4a'; q.beginPath(); q.moveTo(-2, -20); q.lineTo(-8, -27); q.lineTo(0, -24); q.lineTo(8, -27); q.lineTo(2, -20); q.closePath(); q.fill(); } });
}
X.kind('c3hr_arms', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 둘레의 무기가 모두 하늘로 튕겨 올랐다가 빙글빙글 돌며 떨어져 여기저기 꽂힌다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), i, e, a, n = 9, px, py, T, r, w; y += 4;
  for (i = 0; i < n; i++) { a = i / n * PI * 2 + 0.35; r = 0.8 + 0.34 * hs(i, 3); px = x + cos(a) * 66 * r; py = y + sin(a) * 38 * r; T = 0.72 + 0.3 * hs(i, 5); e = V.calmN ? 1 : u01(t / T); var tilt = (hs(i, 6) - 0.5) * 0.8, k = i % 4, h = (150 + 50 * hs(i, 7)) * 4 * e * (1 - e), cx = x + (px - x) * e, cy = y - 8 + (py - y + 8) * e - h;
    if (e >= 1) { G.soft(g, px, py, 13, '#0c0806', 0.7 * al, 0.45); w = t - T; if (w < 0.35 && !V.calmN) G.dust(g, px, py, w / 0.35, i, 0.6 * (1 - w / 0.35)); } else if (e > 0.02) G.streak(g, cx - (px - x) * 0.07, cy + (e < 0.5 ? 26 : -26), cx, cy, 5, i % 2 ? '#ff6a5a' : '#ffd0a0', 0.55); g.save(); g.translate(cx, cy); g.rotate(tilt + (e < 1 ? (1 - e) * 15 * (i % 2 ? 1 : -1) : w < 0.4 && !V.calmN ? 0.14 * sin(w * 50) * (1 - w / 0.4) : 0)); g.translate(0, e < 1 ? 30 * (1 - e) : 2); put(g, hrArm(k), 0, 0, 0.78, 0.78, al); g.restore(); if (e >= 1) { w = Math.pow(sin(PI * ((tm * 0.5 + hs(i, 8)) % 1)), 6); G.flare(g, px + tilt * 34, py - 36, 11 * w, '#ffe8d0', w * al, 0.3); } }
  e = u01(t / 0.5); if (e < 1 && !V.calmN) { G.ring(g, x, y, 12 + 92 * G.out(e), '#ff5a4a', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.6 }); G.pillar(g, x, y, 20 * (1 - e), 130, '#ff7a6a', (1 - e) * 0.8); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('harry', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('harry', big, { motion: big ? '은빛 안개를 큰 사슴으로 불러내기' : '붉은 빛줄기로 밀치고 은빛 사슴 부르기',
    cast: function (c) { var a = c.hr = {}; con(c); c.dim(Z + (big ? -0.3 : 1.5)).castPose(big ? HR.s : HR.r).sfx('magic').pose('back', B[0], 2); c.ring(c.ux, c.uy + 0.3, 26, big ? HR.s : HR.r, { dur: 0.5 }); K.G.buzz(c, [12, 40, 12]); if (big) c.wash(HR.b, 0.06, Z + 0.6);
      if (!big) {      // 기본기: 지팡이를 뻗는 순간부터 붉은 줄기가 막에 부딪혀 둘째 박자까지 밀고 당긴다 (첫 박자는 그 도중의 한 번 밀침). 줄기 밑의 땅이 그동안 길게 그을린다
        var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx0 = q ? q[0] : c.cx, ty0 = q ? q[1] : c.cy, dr = c.dx >= 0 ? 1 : -1, dl = sqrt((tx0 - c.ux) * (tx0 - c.ux) + (ty0 - c.uy) * (ty0 - c.uy)) || 1;
        c.fx('hr_beam', { x: c.ux, y: c.uy, track: a, tid: id, x1: tx0, y1: ty0, dir: dr, big: big, i: 0, clash: Z, d: 0.08, dur: Z - 0.08 + 0.03 });
        c.fx('c3hr_clash', { x: c.ux, y: c.uy, track: a, tid: id, x1: tx0, y1: ty0, dir: dr, gy: ty0 * 16 + 14, hold: Z - 0.08, pulse: B[0] - 0.08, d: 0.08, dur: Z - 0.08 + 0.4 });
        c.fx('c3hr_burn', { x: c.ux, y: c.uy, track: a, x0: c.ux + (tx0 - c.ux) / dl * 0.7, y0: c.uy + (ty0 - c.uy) / dl * 0.7, x1: tx0 + (tx0 - c.ux) / dl * 2, y1: ty0 + (ty0 - c.uy) / dl * 2, c: [HR.r], grow: Z, wide: 1, dur: Z + 3.4 }); } },
    cancel: function (c) { if (c.hr) c.hr.cancel = true; },
    beat: function (c, i, L) {
      var a = c.hr || (c.hr = { cancel: true }), id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx0 = q ? q[0] : c.cx, ty0 = q ? q[1] : c.cy;
      var dr = c.dx >= 0 ? 1 : -1, gap = B.length > 1 ? B[1] - B[0] : 0, dl = sqrt((tx0 - c.ux) * (tx0 - c.ux) + (ty0 - c.uy) * (ty0 - c.uy)) || 1, kn = big ? 3 : 2;
      if (!big && !L) { c.ring(tx0 - dr * 0.5, ty0 - 0.3, 20, HR.p, { dur: 0.3 }); }      // 첫 박자: 맞버티는 도중의 한 번 밀침 (줄기와 막은 시전 때 이미 놓았다)
      else c.fx('hr_beam', { x: c.ux, y: c.uy, track: a, tid: id, x1: tx0, y1: ty0, dir: dr, big: big, i: i, wd: big ? 0 : 6, dur: big ? 0.55 : 1.15 });
      if (i === 0 && big) c.fx('c3hr_burn', { x: c.ux, y: c.uy, track: a, x0: c.ux + (tx0 - c.ux) / dl * 0.7, y0: c.uy + (ty0 - c.uy) / dl * 0.7, x1: tx0 + (tx0 - c.ux) / dl * kn, y1: ty0 + (ty0 - c.uy) / dl * kn, c: big ? [HR.b] : [HR.r], dur: Z - B[0] + 3.0 });
      if (!big && L) { c.fx('c3hr_fling', { x: tx0, y: ty0, track: a, lx: tx0, ly: ty0, dir: dr, sx: (ty0 - c.uy) * 3, sy: -6, dur: 3.4 });
        var ban = Math.atan2((ty0 - c.uy) * 0.62, tx0 - c.ux);
        c.fx('c3hr_break', { x: tx0, y: ty0, track: a, x0: tx0, y0: ty0, an: ban, len: 104, dur: 3.4 }); c.fx('c3hr_break', { x: tx0, y: ty0, L: 1, track: a, x0: tx0, y0: ty0, an: ban, len: 104, fl: 1, dur: 0.45 }); }
      c.hits(function (x, y) { c.burst(x, y - 0.3, big ? [HR.s, HR.w] : [HR.r, HR.p, HR.w], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.4 }); }, 2);
      c.sfx(L ? 'holy' : 'magic').shake(L ? (big ? 0.3 : 0.22) : 0.12).stop(L ? 0.05 : 0.02).lunge(); K.G.buzz(c, L ? [60, 30, 110] : 26);
      if (L && big) c.fx('p3_hr_stag', { x: tx0, y: ty0, s: dr, track: a, d: 0.15, dur: 4.2 });
      if (L && big) { c.fx('c3hr_antler', { x: tx0, y: ty0, lx: tx0, ly: ty0, tid: id, track: a, dur: 2.2 }); c.fx('c3hr_antler', { x: tx0, y: ty0, L: 0, gl: 1, lx: tx0 + (tx0 - c.ux) / dl * 1.5, ly: ty0 + (ty0 - c.uy) / dl * 1.5, track: a, dur: 4.6 }); c.at(0.05, function (c2) { c2.boom('holy'); }); }
      if (L && !big) { c.fx('c3hr_arms', { x: tx0, y: ty0, track: a, dur: 4.4 }); c.at(0.85, function (c2) { if (!a.cancel) { c2.sfx('sword').shake(0.14); K.G.buzz(c2, [14, 30, 14, 30, 14]); } }); }
      if (L) { c.fx('hr_mist', { x: tx0, y: ty0, track: a, tid: id, lx: tx0, ly: ty0, big: big, dur: 2.2 }); c.fx('hr_stag', { x: tx0, y: ty0, track: a, uid: c.u ? c.u.id : null, big: big, d: 0.35, dur: big ? 10 : 8 }); c.light(tx0, ty0, 36, HR.s, 0.7, 0.6).flash(big ? HR.s : HR.p, big ? 0.08 : 0.04); }
    } });
});

// ── 헤르미온느: 적 머리 위의 큰 모래시계가 휙 뒤집히면 바늘이 거꾸로 돌고 적이 도로 떠오른다. 각성은 돌로 굳은 그림자 ──
var QH = (DS.sk2w || {}).b, FH = U.follow;
X.kind('hm_glass', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = QH.env(el, p.dur, 0.12, 0.25), r = 0, i, k = 1, T = p.at, last = 0; for (i = 1; i < T.length; i++) { r += PI * X.ease(u01((el - T[i] + 0.34) / 0.34)); if (el > T[i]) last = T[i]; } k = u01((el - last) / 0.55); if (V.calmN) r = 0;
  QH.at(g, x, y - 46, 0, p.s * (0.6 + 0.4 * out(u01(el * 5))), function () {
    g.globalAlpha = a; g.strokeStyle = '#3a2a14'; g.lineWidth = 4.4; g.beginPath(); ell(g, 0, 0, 26, 26 * Math.abs(cos(r * 0.5 + 0.5)) + 3, 0.5, 0, PI * 2); g.stroke(); g.strokeStyle = '#ffd66a'; g.lineWidth = 2.2; g.beginPath(); ell(g, 0, 0, 26, 26 * Math.abs(cos(r * 0.5 + 0.5)) + 3, 0.5, 0, PI * 2); g.stroke();
    QH.at(g, 0, 0, r, 1, function () {
      QH.col(g, '#3a2a14', [-13, -21, 13, -21, 13, -15, 3.4, 0, 13, 15, 13, 21, -13, 21, -13, 15, -3.4, 0, -13, -15]); QH.col(g, '#fff6dc', [-10, -16, 10, -16, 1.6, 0, 10, 16, -10, 16, -1.6, 0]);
      var dn = cos(r) > 0 ? 1 : -1, h = 9 * (1 - k); g.fillStyle = '#f0a830'; QH.col(g, '#f0a830', [-0.68 * h, -dn * h * 1.1, 0.68 * h, -dn * h * 1.1, 0, 0]); h = 3 + 9 * k; QH.col(g, '#f0a830', [-9.4, dn * 16, 9.4, dn * 16, 0, dn * (16 - h)]); if (k < 1) QH.box(g, '#f0a830', -0.7, dn > 0 ? 0 : -14, 1.4, 14);
      [-20.4, 16].forEach(function (d) { QH.box(g, '#c8923a', -12, d, 24, 4.4); QH.box(g, '#ffe6a0', -12, d, 24, 1.4); });
    });
  }); g.globalAlpha = 1;
} });
// 바닥의 큰 시계판: 바늘이 거꾸로 돌고, 둥근 화살이 되감긴다
X.kind('hm_rewind', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = Math.min(1, f * 8) * (1 - u01((f - 0.55) / 0.45)), R = p.r, sp = V.calmN ? 0 : -out(f) * PI * 2, i;
  QH.at(g, x, y + 4, 0, [1, 0.66], function () {
    g.globalAlpha = a * 0.5; QH.ball(g, '#ffe9a8', 0, 0, R); g.globalAlpha = a; g.fillStyle = '#ffd66a'; for (i = 0; i < 12; i++) QH.at(g, 0, 0, i * PI / 6, 1, function () { g.fillRect(R - (i % 3 ? 6 : 10), -1.4, i % 3 ? 6 : 10, i % 3 ? 2.2 : 3.4); });
    QH.at(g, 0, 0, sp - PI / 2, 1, function () { QH.col(g, '#3a2a14', [0, -2.6, R * 0.74, -0.8, R * 0.74, 0.8, 0, 2.6]); }); QH.at(g, 0, 0, sp * 0.25, 1, function () { QH.col(g, '#3a2a14', [0, -3, R * 0.5, -1, R * 0.5, 1, 0, 3]); });
    var P = []; for (i = 0; i <= 16; i++) { var z = sp + i / 16 * PI * 1.5; P.push([cos(z) * (R + 7), sin(z) * (R + 7)]); } g.fillStyle = '#fff6dc'; QH.band(g, P, function (v) { return 3.4 * (1 - v); }); QH.at(g, P[0][0], P[0][1], sp - PI / 2, 1, function () { QH.col(g, '#fff6dc', [10, 0, -3, -7, -3, 7]); });
  }); g.globalAlpha = 1;
} });
// 떠올랐다 쿵 떨어지는 그림자와, 돌로 굳은 모습
X.kind('hm_lift', { L: 0, draw: function (g, p, f, time, V) {
  var q = FH(V, p), h = sin(PI * u01(f * 1.6)), a = 1 - u01((f - 0.6) / 0.4), i; g.globalAlpha = a * 0.5; QH.ball(g, '#3a2a14', q[0], q[1] + 8, 9 - 4 * h, 3.4 - 1.4 * h); g.globalAlpha = a * 0.8; g.fillStyle = '#ffd66a'; for (i = 0; i < 4; i++) g.fillRect(q[0] - 9 + i * 5.6, q[1] + 6 - 24 * h - (i % 2) * 4, 1.8, 9 + 8 * h); g.globalAlpha = 1;
} });
X.kind('hm_stone', { L: 1, draw: function (g, p, f, time, V) {
  var q = FH(V, p), el = f * p.dur, w = V.vu[p.tid], S = DS.sk2w.shade ? DS.sk2w.shade(V, p.tid, '#a8a498', w && w.u && w.u.face < 0) : null, a = u01(el * 9) * (1 - u01((el - p.dur + 0.16) / 0.16)), i; if (S) { g.globalAlpha = a * 0.86; g.drawImage(S.cv, q[0] - S.w / 2, q[1] + 8 - S.w, S.w, S.w); } g.globalAlpha = a; g.fillStyle = '#4a463c'; QH.band(g, [[q[0] - 5, q[1] - 9], [q[0] - 1, q[1] - 4], [q[0] - 4, q[1] + 1], [q[0] + 2, q[1] + 6]], function () { return 0.9; });
  for (i = 0; i < 3; i++) QH.col(g, i % 2 ? '#8a8678' : '#b8b4a6', [q[0] - 9 + i * 6, q[1] + 9, q[0] - 6 + i * 6, q[1] + 6 - (i % 2) * 1.5, q[0] - 3 + i * 6, q[1] + 9]); g.globalAlpha = 1;
} });
// 8.9.32 덧그림: 바닥의 금빛 시계 자리, 모래시계 둘레의 빛과 떨어지는 모래알, 쿵 떨어지는 자리의 먼지와 고리 (붓은 K.G). 모래시계 · 시계판 · 돌 그림자는 그대로 쓴다
var HM = { y: '#ffd66a', o: '#f0a830', w: '#fff6dc' };
X.kind('hm_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = G.out(t / 0.3), fo = u01((p.dur - t) / 1.0), R = p.r, i, an, pulse = a.at != null ? 1 - u01((V.gclk - a.at) / 0.5) : 0;
  g.save(); g.globalAlpha *= fo * u01(t * 8); c3Scorch(g, x, y + 3, R * 1.35 * k, 0.55); G.glow(g, x, y + 3, R * 1.1 * k, HM.y, 0.22 + 0.3 * pulse, 0.7); G.ring(g, x, y + 3, R * k, HM.y, 0.45 + 0.4 * pulse, { w: 1.2 + 1.4 * pulse, sq: 0.66 });
  for (i = 0; i < 12; i++) { an = i * PI / 6 - tm * 0.5; G.streak(g, x + cos(an) * R * k * 0.86, y + 3 + sin(an) * R * k * 0.57, x + cos(an) * R * k * (i % 3 ? 0.94 : 1.0), y + 3 + sin(an) * R * k * (i % 3 ? 0.62 : 0.66), i % 3 ? 0.8 : 1.4, HM.w, 0.6); }
  if (pulse > 0) G.ring(g, x, y + 3, R * (0.3 + 1.0 * (1 - pulse)), HM.w, pulse * 0.7, { w: 2, sq: 0.66 });
  if (!V.lite) G.embers(g, x, y + 10, R * 2, 44, tm * 0.8, 9, HM.y, 10, 0.7);
  g.restore();
} });
X.kind('hm_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var a = G.env(f, 0.1, 0.2), tm = V.calmN ? 0 : time, i, q;
  G.glow(g, x, y - 46, 34, HM.y, 0.4 * a); G.ring(g, x, y - 46, 30 + 2 * sin(tm * 3), HM.y, 0.3 * a, { w: 0.9, sq: 1, core: false });
  if (!V.lite) for (i = 0; i < 7; i++) { q = (tm * 0.7 + hs(i, 3)) % 1; G.glow(g, x + (hs(i, 5) - 0.5) * 20, y - 30 + q * 28, 1.8, HM.o, a * sin(PI * q)); }      // 흘러내리는 모래알
} });
X.kind('hm_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떨어진 자리들 (한 조각이 모두 그린다)
  var G = K.G, Q = p.Q, j, q; if (!G || p.track.cancel) return;
  for (j = 0; j < Q.length; j++) { q = c3At(V, Q[j][2], Q[j][0], Q[j][1]); if (f > 0.25) { var e = (f - 0.25) / 0.75; G.ring(g, q[0], q[1] + 6, 5 + (p.big ? 24 : 16) * G.out(e), HM.y, (1 - e) * (1 - e), { w: 2.4 * (1 - e) + 0.6 }); if (!V.lite) { G.dust(g, q[0], q[1] + 6, e, j + 2, 0.45 * (1 - e)); G.sparks(g, q[0], q[1], e, j + 5, HM.w, { n: p.big ? 8 : 4, r: p.big ? 24 : 15, up: 0.6, len: 4 }); } } else G.glow(g, q[0], q[1] - 10 - 14 * sin(PI * f * 2), 10, HM.y, 0.5); }
} });
// 땅에 누운 큰 시계 (한 번 구워 둔다): 금테와 눈금, 속이 비치는 짙은 남빛 판, 맞물린 톱니바퀴 둘
function hmGear(R, n, c) {
  return bake('hm_gear' + R + n, R * 2.6, R * 2.6, R * 1.3, R * 1.3, function (q) { var i, a, k; function gear(m) { q.beginPath(); for (i = 0; i < n; i++) { for (k = 0; k < 4; k++) { a = (i + [0, 0.22, 0.5, 0.72][k]) / n * PI * 2; var r = (k === 1 || k === 2 ? R * 1.17 : R) + m; q.lineTo(cos(a) * r, sin(a) * r); } } q.closePath(); q.moveTo(R * 0.72 - m, 0); q.arc(0, 0, R * 0.72 - m, 0, PI * 2, true); } q.fillStyle = '#3a2208'; gear(1.4); q.fill(); var gr = q.createLinearGradient(-R, -R, R, R); gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.45, '#e0a83a'); gr.addColorStop(1, '#8a5a14'); q.fillStyle = gr; gear(0); q.fill(); for (i = 0; i < 5; i++) { q.save(); q.rotate(i / 5 * PI * 2); q.fillStyle = '#3a2208'; q.fillRect(-R * 0.09, -R * 0.78, R * 0.18, R * 0.62); q.fillStyle = gr; q.fillRect(-R * 0.055, -R * 0.78, R * 0.11, R * 0.62); q.restore(); } q.fillStyle = '#3a2208'; q.beginPath(); q.arc(0, 0, R * 0.24, 0, PI * 2); q.fill(); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 0.18, 0, PI * 2); q.fill(); });
}
function hmDial(R) {
  return bake('hm_dial' + R, R * 2.4, R * 2.4, R * 1.2, R * 1.2, function (q) { var i, gr = q.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, '#2a2450e0'); gr.addColorStop(1, '#120e28f0'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R, 0, PI * 2); q.fill(); [[R * 1.04, 9, '#3a2208'], [R * 1.04, 6, '#d89c30'], [R * 1.06, 1.6, '#fff4c0'], [R * 0.8, 2, '#a87826'], [R * 0.8, 0.8, '#ffe9a0']].forEach(function (L) { q.strokeStyle = L[2]; q.lineWidth = L[1]; q.beginPath(); q.arc(0, 0, L[0], 0, PI * 2); q.stroke(); });
    for (i = 0; i < 60; i++) { q.save(); q.rotate(i / 60 * PI * 2); q.fillStyle = i % 5 ? '#d8a84a' : '#fff0b0'; q.fillRect(-(i % 5 ? 0.5 : 1.7), -R * 0.97, i % 5 ? 1 : 3.4, i % 5 ? 4 : R * 0.14); q.restore(); } });
}
function hmHeap() {      // 흘러내려 쌓인 금빛 모래 더미 (한 번 구워 둔다 · 바닥 가운데가 원점): 비탈의 물결 결, 반쯤 묻힌 톱니와 시계 바늘
  return bake('hm_heap', 176, 84, 88, 62, function (q) { var i, k, gr; function m(x, h, w) { q.beginPath(); q.moveTo(x - w, 5); q.bezierCurveTo(x - w * 0.5, 3, x - w * 0.24, -h * 0.9, x, -h); q.bezierCurveTo(x + w * 0.2, -h * 0.94, x + w * 0.54, 2, x + w, 6); q.quadraticCurveTo(x, 17, x - w, 5); q.closePath(); } q.save(); q.translate(-34, -20); q.rotate(-0.3); q.fillStyle = '#2a1806'; q.beginPath(); for (i = 0; i < 40; i++) { k = i % 4 < 2 ? 20 : 16; q.lineTo(cos(i / 40 * PI * 2) * k, sin(i / 40 * PI * 2) * k); } q.fill(); q.fillStyle = '#b87818'; q.beginPath(); q.arc(0, 0, 14, 0, PI * 2); q.fill(); q.fillStyle = '#2a1806'; q.beginPath(); q.arc(0, 0, 5, 0, PI * 2); q.fill(); q.restore(); q.fillStyle = '#2a1806'; q.beginPath(); q.moveTo(30, 0); q.lineTo(49, -50); q.lineTo(38, 2); q.fill(); q.fillStyle = '#fff2b8'; q.beginPath(); q.moveTo(32, 0); q.lineTo(48, -46); q.lineTo(37, 2); q.fill();
    [[-42, 20, 44], [44, 17, 42], [0, 42, 62]].forEach(function (P, j) { q.fillStyle = '#4a2c08'; m(P[0], P[1] + 1.6, P[2] + 2); q.fill(); gr = q.createLinearGradient(P[0] - P[2], 0, P[0] + P[2] * 0.7, 0); gr.addColorStop(0, '#c88a24'); gr.addColorStop(0.44, '#ffe9a0'); gr.addColorStop(0.55, '#e8b040'); gr.addColorStop(1, '#8a5410'); q.fillStyle = gr; m(P[0], P[1], P[2]); q.fill(); q.save(); q.clip(); for (i = 0; i < 9; i++) { q.strokeStyle = i % 2 ? 'rgba(255,246,210,.6)' : 'rgba(130,78,14,.5)'; q.lineWidth = 1; q.beginPath(); q.moveTo(P[0] - P[2], 4 - i * 4.4); q.quadraticCurveTo(P[0] - 6, -3 - i * 5 - 4 * hs(i, j), P[0] + P[2], 7 - i * 4); q.stroke(); } for (i = 0; i < 60; i++) { q.fillStyle = i % 3 ? '#fff4c8' : '#8a5410'; q.fillRect(P[0] + (hs(i, j + 2) - 0.5) * P[2] * 2, -P[1] * hs(i, j + 5) + 10 * hs(i, 8), 1, 1); } q.restore(); }); for (i = 0; i < 40; i++) { var a = hs(i, 11) * PI * 2, r = 60 + 24 * hs(i, 12); q.fillStyle = i % 3 ? '#e8b848' : '#fff2b8'; q.beginPath(); q.arc(cos(a) * r, 6 + sin(a) * 12, 0.8 + 1.1 * hs(i, 13), 0, PI * 2); q.fill(); } });
}
X.kind('c3hm_clock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : t, R = 62, al = u01(t / 0.25) * u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.back(u01(t / 0.4)), i, a, sp = G.io(u01(t / 1.1)) * 9 + tm * 0.35, e, top; y += 6;
  if (!p.up) { e = V.calmN ? 1 : G.out(u01((t - 0.15) / 1.5)); G.soft(g, x, y, 90, '#1a1004', 0.5 * al, 0.6); var A1 = al; al *= V.calmN ? 0 : 1 - u01((t - 0.7) / 0.7); g.save(); g.translate(x, y); g.scale(k, k * 0.62); g.save(); g.rotate(-sp * 0.1); put(g, hmDial(R), 0, 0, 1, 1, al); g.restore(); [[0, 0, 27, 16, 1], [-30, 24, 14, 9, -1.8], [32, -20, 16, 10, -1.6]].forEach(function (L) { g.save(); g.translate(L[0], L[1]); g.rotate(-sp * 0.3 * L[4]); put(g, hmGear(L[2], L[3]), 0, 0, 1, 1, al * 0.95); g.restore(); });
    [[0.62, 2.6, 1], [0.44, 3.8, 1 / 6]].forEach(function (H) { g.save(); g.rotate(-sp * H[2] - 0.5); g.globalAlpha *= al; g.fillStyle = '#2a1806'; g.beginPath(); g.moveTo(-H[1] - 1, 8); g.lineTo(0, -R * H[0] * 1.4 - 2); g.lineTo(H[1] + 1, 8); g.fill(); g.fillStyle = '#fff2b8'; g.beginPath(); g.moveTo(-H[1], 7); g.lineTo(0, -R * H[0] * 1.4); g.lineTo(H[1], 7); g.fill(); g.restore(); }); g.restore();      // 거꾸로 도는 두 바늘
    al = A1; put(g, hmHeap(), x, y + 2, 0.55 + 0.45 * e, e, al * (p.big ? 1 - 0.68 * u01((t - 1.5) / 0.6) : 1)); G.glow(g, x, y, 84, HM.y, al * (0.12 + 0.4 * (1 - u01(t / 1.6))), 0.62); if (!V.calmN) for (i = 0; i < 14; i++) { e = (tm * 0.8 + hs(i, 31)) % 1; a = (hs(i, 32) - 0.5) * 2; g.globalAlpha = al * sin(PI * e); g.fillStyle = i % 2 ? '#fff6d0' : '#ffd66a'; g.fillRect(x + a * 52 * e, y - 38 + 42 * e * e, 1.5, 2.6); } return; }      // 모래는 비탈을 따라 계속 흘러내린다
  if (V.calmN) return;      // 하늘에서 쏟아지는 금빛 모래: 굵은 줄기가 내려와 둥글게 퍼진다
  top = Math.max(170, y - V.cam.y + 30); e = u01(t / 0.16); a = 1 - u01((t - 0.95) / 0.4); var yb = y - top + top * e * e, sd; if (a > 0) { for (i = 0; i < 4; i++) { var w = [20, 11, 5.5, 2][i] * (1 + 0.06 * sin(t * 38 + i)), fl = e < 1 ? 1 : 1 + 0.9 * G.out(u01((t - 0.16) / 0.25)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a * [0.22, 0.4, 0.8, 0.9][i]; g.fillStyle = [HM.o, HM.o, HM.y, '#ffffff'][i]; g.beginPath(); g.moveTo(x - w * 0.6, y - top - 10); g.lineTo(x + w * 0.6, y - top - 10); g.bezierCurveTo(x + w * 0.6, yb - 50, x + w * 0.7, yb - 16, x + w * fl, yb); g.ellipse(x, yb, w * fl, w * fl * 0.5, 0, 0, PI); g.bezierCurveTo(x - w * 0.7, yb - 16, x - w * 0.6, yb - 50, x - w * 0.6, y - top - 10); g.fill(); g.restore(); }
    for (i = 0; i < 12; i++) { sd = ((t * 3 + hs(i, 1)) % 1); g.save(); g.globalAlpha *= a * 0.7; g.fillStyle = i % 3 ? '#b87818' : '#fff6dc'; g.fillRect(x + (hs(i, 9) - 0.5) * 15, y - top + (top - 8) * sd * e, 1.1, 7); g.restore(); }      // 줄기 속을 흐르는 모래 결
    for (i = 0; i < (V.lite ? 14 : 34); i++) { var q = (t * (1.3 + hs(i, 2)) + hs(i, 3)) % 1, an = hs(i, 4) * PI * 2, r = 92 * G.out(q); G.glow(g, x + cos(an) * r, y + sin(an) * r * 0.62 - 26 * sin(PI * q) * (0.4 + hs(i, 5)), 2.6, i % 4 ? HM.y : '#ffffff', a * (1 - q) * e); G.glow(g, x + (hs(i, 6) - 0.5) * 24, y - top * (1 - q), 2.2, '#fff6dc', a * 0.8); } }
  for (i = 0; i < 3; i++) { q = u01((t - 0.14 - i * 0.24) / 0.7); if (q > 0 && q < 1) G.ring(g, x, y, 12 + 104 * G.out(q), i % 2 ? '#ffffff' : HM.y, (1 - q) * (1 - q), { w: 6 * (1 - q) + 1, sq: 0.62 }); } if (!V.lite) G.embers(g, x, y, 150, 120, time, 8, HM.y, 14, u01((p.dur - t) / 0.5));
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('hermione', big)], B = S.beats, n = B.length;
  K.reg('hermione', big, { motion: big ? '돌로 굳히고 모래시계를 두 번 뒤집기' : '띄워 떨어뜨리고 모래시계로 되감기',
    cast: function (c) { var a = c.hm = {}; con(c); c.dim(B[n - 1] + (big ? -0.35 : 0.9)).castPose('#ffd66a').sfx('magic'); K.G.buzz(c, [12, 40, 12]); c.fx('hm_zone', { x: c.cx, y: c.cy, track: a, r: 2.3 * 16, dur: B[n - 1] + 2.0 }); c.fx('hm_aura', { x: c.cx, y: c.cy, track: a, dur: B[n - 1] + 0.7 }); c.fx('hm_glass', { x: c.cx, y: c.cy, at: B, s: big ? 1 : 0.88, dur: B[n - 1] + 0.7 }); },
    cancel: function (c) { if (c.hm) c.hm.cancel = true; },
    beat: function (c, i, L) {
      var a = c.hm || (c.hm = { cancel: true }), Q = []; a.at = c.V.gclk; (c.ids || []).slice(0, 8).forEach(function (id) { var q = c.pos(id); if (q) Q.push([q[0], q[1], id]); });
      if (Q.length) c.fx('hm_drop', { x: Q[0][0], y: Q[0][1], track: a, Q: Q, big: L, dur: 0.7 });
      if (i) { c.fx('hm_rewind', { x: c.cx, y: c.cy, r: 2.3 * 16, dur: 0.75 }); c.sfx('blink'); }
      (c.ids || []).slice(0, 8).forEach(function (id) { var q = c.pos(id); if (!q) return; if (big && !i) c.fx('hm_stone', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 1.0 }); else { c.fx('hm_lift', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], dur: 0.6 }); if (DS.sk2w.lift) DS.sk2w.lift(c, id, 0.4, 16); } });
      c.hits(function (x, y) { c.burst(x, y, big && !i ? ['#b8b4a6', '#fff6dc'] : ['#ffd66a', '#fff6dc'], c.lite ? 2 : 3, { spd: 30, up: 40, life: 0.4 }); }, 8);
      c.sfx(L ? 'slam' : 'hit').shake(L ? 0.3 : 0.14).stop(L ? 0.06 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 26); if (L && big) c.fx('p3_hm_books', { x: c.cx, y: c.cy, track: a, d: 0.1, dur: 4.1 }); if (L) { c.fx('c3hm_clock', { x: c.cx, y: c.cy, big: big, track: a, dur: 4.4 }); c.fx('c3hm_clock', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, dur: 1.7 }); } if (L) c.boom('quakeHit').flash('#fff6dc', 0.07).light(c.cx, c.cy, 40, '#ffd66a', 0.7, 0.45);
    } });
});

// ── 덤블도어 (8.9.32 다시 그림): 공중의 큰 물 구슬이 물방울과 적을 빨아들인다 (속이 비치는 물빛, 도는 물결, 밑의 그림자와 잔물결).
//   지팡이를 튕기면 불새가 날개를 펴 구슬을 감싸 터뜨리고, 김과 물보라가 퍼진 뒤 젖은 땅에서 김이 천천히 오른다. 박자와 숫자는 그대로 ──
var DB = { w: '#6ab8ff', d: '#1a4a8a', l: '#cfe8ff', f: '#ff5a2a', o: '#ffb060', y: '#fff0c0' };
X.kind('db_orb', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, g0 = G.back(u01(t / 0.3)), a = f < 0.9 ? 1 : (1 - f) / 0.1, R = p.r * g0 * (1 + 0.03 * sin(tm * 6)), cy = y - 12 - R * 0.35, i, an, q, gr;
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 2, R * 0.9, 0.4); G.ring(g, x, y + 6, R * (0.6 + 0.7 * ((t * 1.2) % 1)), DB.l, 0.5 * (1 - (t * 1.2) % 1), { w: 1, core: false }); G.pool(g, x, y + 4, R * 1.3, DB.w, 0.45);
  for (i = 0; i < (V.lite ? 6 : 12); i++) { an = hs(i, 4) * PI * 2 + tm * 1.5; q = (t * (0.9 + hs(i, 5)) + hs(i, 6)) % 1; G.streak(g, x + cos(an) * (R + 34 * (1 - q) + 8), cy + sin(an) * (R + 34 * (1 - q) + 8) * 0.7, x + cos(an + 0.25) * (R + 34 * (1 - q)), cy + sin(an + 0.25) * (R + 34 * (1 - q)) * 0.7, 1.3, DB.l, 0.8 * sin(PI * q)); }      // 빨려 드는 물방울
  gr = g.createRadialGradient(x, cy, R * 0.05, x, cy, R);      // 속은 비우고 테두리만 진하게: 안에 든 적이 보인다 gr.addColorStop(0, '#9ad0ff10'); gr.addColorStop(0.55, '#9ad0ff18'); gr.addColorStop(0.8, '#5aa8f060'); gr.addColorStop(0.94, '#2a6ac8e0'); gr.addColorStop(1, '#1a4a8a00'); g.fillStyle = gr; g.beginPath(); g.arc(x, cy, R, 0, PI * 2); g.fill();
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = DB.l; g.lineWidth = 1; for (i = 0; i < 4; i++) { an = -tm * (2 + i * 0.4) + i * 1.7; g.globalAlpha = a * 0.6; g.beginPath(); g.ellipse(x, cy, R * (0.45 + 0.13 * i), R * (0.3 + 0.1 * i), an * 0.3, an, an + 1.5); g.stroke(); } g.restore();      // 속을 도는 물결
  G.glow(g, x - R * 0.35, cy - R * 0.4, R * 0.28, '#ffffff', 0.8); G.ring(g, x, cy, R * 0.96, DB.l, 0.85, { w: 2.2, sq: 1 });
  g.restore();
} });
X.kind('db_bird', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 불새: 날개를 펴며 솟고, 구슬이 김과 물보라로 터진다. 젖은 땅에서 김이 오른다
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.r, cy = y - 12 - R * 0.35, s = (p.big ? 1.7 : 1.25) * (0.5 + 0.7 * G.back(u01(t / 0.25))), fl = sin(t * 16) * 0.3, ba = 1 - u01((t - 0.45) / 0.35), e = u01(t / 0.6), i, k, top = Math.max(100, y - V.cam.y + 20);
  c3Scorch(g, x, y + 2, R * 1.6, 0.7 * u01(t * 8) * u01((p.dur - t) / 0.8));
  if (t < 0.12) G.glow(g, x, cy, 60, '#ffffff', (1 - t / 0.12) * 0.8);
  if (p.big && t < 0.8) G.pillar(g, x, y + 5, 8 + 10 * (1 - t / 0.8), top * G.back(t / 0.16), DB.o, (1 - u01((t - 0.3) / 0.5)) * 0.8);
  c3Dome(g, x, cy, R * 1.5 * G.back(t / 0.22), 1 - u01((t - 0.3) / 0.4), [DB.y, DB.o, DB.f]);
  if (ba > 0) { g.save(); g.translate(x, cy - 4 - t * 16); g.scale(s, s); g.globalCompositeOperation = 'lighter';
    [[1.25, DB.f, 0.45], [1, DB.o, 0.95], [0.6, DB.y, 0.95]].forEach(function (q) { g.globalAlpha = ba * q[2]; g.fillStyle = q[1]; g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(-14 * q[0], -14 - fl * 10, -28 * q[0], -5); g.quadraticCurveTo(-20 * q[0], -1, -15 * q[0], 3); g.quadraticCurveTo(-9 * q[0], 1, 0, 9); g.quadraticCurveTo(9 * q[0], 1, 15 * q[0], 3); g.quadraticCurveTo(20 * q[0], -1, 28 * q[0], -5); g.quadraticCurveTo(14 * q[0], -14 + fl * 10, 0, 2); g.fill(); });
    g.globalAlpha = ba; g.fillStyle = DB.o; g.beginPath(); g.moveTo(-3, 6); g.quadraticCurveTo(-5, 16, 0, 24); g.quadraticCurveTo(5, 16, 3, 6); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(0, -2, 2.6, 3, 0, 0, PI * 2); g.fill(); g.restore();
    if (!V.lite) G.embers(g, x, cy + 8, 50 * s, 40, tm * 2, 5, DB.o, 10, ba); }
  G.ring(g, x, y + 4, 10 + (R * 2.4) * G.out(e), DB.o, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); for (i = 0; i < (V.lite ? 2 : 5); i++) G.splash(g, x + cos(i * 1.26) * R * 0.9, y + 4 + sin(i * 1.26) * R * 0.5, 12, u01((t - 0.04 * i) / 0.6), i + 3, DB.l, 0.9);
  if (!V.lite && e < 1) G.sparks(g, x, cy, e, 9, DB.y, { n: 14, r: R * 2, up: 0.6, len: 7 });
  if (t > 0.2) for (i = 0; i < (V.lite ? 3 : 6); i++) { k = u01((t - 0.2 - i * 0.12) / 1.5); if (k > 0 && k < 1) G.dust(g, x + (hs(i, 2) - 0.5) * R * 2, y - 4 - 18 * k, k, i + 2, 0.3 * (1 - k), i < 1, ['#b8c4d0', '#e0e8f0', '#ffffff']); }      // 김
} });
// 불사조 (한 번 구워 둔다): 겹겹의 깃이 불꽃처럼 말린 오른쪽 날개. 왼쪽은 뒤집어 쓴다. 몸과 머리와 긴 꼬리는 따로
function dbWing() {
  return bake('db_wing', 128, 130, 8, 92, function (q) { var L, i, n; [[13, 112, '#a81c08', '#ff5a1a', 11], [11, 84, '#d84a10', '#ff9a2a', 9.5], [8, 54, '#f08a1c', '#ffd85a', 8], [5, 30, '#ffc84a', '#fff8d0', 6]].forEach(function (F, m) { n = F[0]; for (i = 0; i < n; i++) { var u = i / (n - 1), a = -1.22 + u * 1.75, len = F[1] * (0.72 + 0.34 * sin(PI * Math.min(1, u * 0.9 + 0.16))), w = F[4]; q.save(); q.rotate(a); function fe(k) { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(len * 0.4, -w - k, len * 0.82, -w * 0.9 - k, len + k * 2, -w * 0.9); q.bezierCurveTo(len * 0.9, w * 0.5 + k, len * 0.4, w * 0.9 + k, 0, 0); q.closePath(); } if (!m) { q.shadowColor = '#ff6a1a'; q.shadowBlur = 9; } q.fillStyle = '#5a0c04'; fe(1); q.fill(); q.shadowBlur = 0; var gr = q.createLinearGradient(0, 0, len, 0); gr.addColorStop(0, F[3]); gr.addColorStop(0.65, F[3]); gr.addColorStop(1, F[2]); q.fillStyle = gr; fe(0); q.fill(); q.strokeStyle = '#fff4c0'; q.globalAlpha = 0.6; q.lineWidth = 0.9; q.beginPath(); q.moveTo(len * 0.1, 0); q.quadraticCurveTo(len * 0.6, -w * 0.5, len * 0.95, -w * 0.8); q.stroke(); q.globalAlpha = 1; q.restore(); } }); });
}
function dbBody() {
  return bake('db_body', 72, 170, 36, 56, function (q) { var i, gr; for (i = -2; i <= 2; i++) { q.save(); q.translate(i * 4, 18); q.rotate(i * 0.16); function t(k) { q.beginPath(); q.moveTo(-4 - k, 0); q.bezierCurveTo(-9 - k, 40, 5 - k, 60, -3 * i - k, 92 + k); q.bezierCurveTo(12 + k, 64, 4 + k, 40, 4 + k, 0); q.closePath(); } q.fillStyle = '#5a0c04'; t(1); q.fill(); gr = q.createLinearGradient(0, 0, 0, 92); gr.addColorStop(0, '#ffd85a'); gr.addColorStop(0.5, '#ff8a22'); gr.addColorStop(1, '#c42a0a'); q.fillStyle = gr; t(0); q.fill(); q.restore(); }
    q.fillStyle = '#5a0c04'; q.beginPath(); q.ellipse(0, 3, 14.5, 25, 0, 0, PI * 2); q.fill(); gr = q.createLinearGradient(-10, -14, 10, 24); gr.addColorStop(0, '#fff8d8'); gr.addColorStop(0.4, '#ffd04a'); gr.addColorStop(1, '#f0701a'); q.fillStyle = gr; q.beginPath(); q.ellipse(0, 3, 13, 23.6, 0, 0, PI * 2); q.fill(); q.strokeStyle = '#d8601a'; q.lineWidth = 1; for (i = 0; i < 12; i++) { q.beginPath(); q.arc(-7 + (i % 3) * 7 + (Math.floor(i / 3) % 2) * 3 - 1.5, -6 + Math.floor(i / 3) * 7, 3.6, 0.2, PI - 0.2); q.stroke(); }
    [[-9, -50, -7], [0, -54, 0], [9, -49, 7]].forEach(function (v) { q.fillStyle = '#d8300c'; q.beginPath(); q.moveTo(v[2] * 0.4 - 2.6, -30); q.quadraticCurveTo(v[0] - 2, -40, v[0], v[1]); q.quadraticCurveTo(v[0] + 3, -38, v[2] * 0.4 + 2.6, -30); q.fill(); }); q.fillStyle = '#5a0c04'; q.beginPath(); q.arc(0, -25, 9.4, 0, PI * 2); q.fill(); q.fillStyle = '#ffb83a'; q.beginPath(); q.arc(0, -25, 8.2, 0, PI * 2); q.fill(); q.fillStyle = '#fff2b0'; q.beginPath(); q.ellipse(0, -22, 5.4, 5, 0, 0, PI * 2); q.fill(); q.fillStyle = '#4a2008'; q.beginPath(); q.moveTo(-3.2, -23); q.lineTo(0, -14); q.lineTo(3.2, -23); q.fill(); q.fillStyle = '#ffe48a'; q.beginPath(); q.moveTo(-2, -22.6); q.lineTo(0, -16); q.lineTo(0.6, -22.6); q.fill(); q.fillStyle = '#1a0804'; q.beginPath(); q.arc(-4, -26, 1.5, 0, PI * 2); q.arc(4, -26, 1.5, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.fillRect(-4.3, -26.8, 1, 1); q.fillRect(3.7, -26.8, 1, 1); });
}
X.kind('c3db_phoenix', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.3) / 2.5), sc = p.big ? 0.98 : 0.84, s, i, e, k = V.calmN ? 1 : G.back(u01(t / 0.35)), W = dbWing(), a, cy, fl, op; y += 6;
  if (!p.up) { G.soft(g, x, y, 112 * sc, '#1a0a04', 0.6 * al, 0.62); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * 3, y + 6); g.scale(s * k * 0.86 * sc, k * 0.5 * sc); g.rotate(0.16); put(g, W, 0, 0, 1, 1, al * (0.34 + 0.6 * hot)); put(g, W, 0, 0, 1, 1, al * hot * 0.8 * (0.9 + 0.1 * sin(tm * 6)), 1); g.restore(); } G.glow(g, x, y, 90 * sc, DB.o, al * (0.2 + 0.45 * hot), 0.62);
    if (!V.lite) { for (i = 0; i < 7; i++) { a = i / 7 * PI * 2; G.fire(g, x + cos(a) * 78 * sc, y + sin(a) * 42 * sc, 12, (10 + 16 * hot) * (sin(a) > 0.4 ? 0.7 : 1), tm, i, al * (0.3 + 0.7 * hot)); } G.embers(g, x, y, 160, 100, tm, 7, DB.y, 15, al); } return; }      // 땅에는 편 날개 꼴의 불자리
  if (V.calmN) return; e = G.out(u01(t / 0.5)); cy = y - 30 - 62 * e - 190 * Math.pow(u01((t - 1.0) / 0.55), 2); fl = 1 - u01((t - 1.3) / 0.25); op = G.back(u01(t / 0.32)); if (fl <= 0) return;      // 구슬이 터진 불길에서 솟아 날개를 펴고, 한 번 크게 친 뒤 하늘로 날아오른다
  G.glow(g, x, cy, 130 * sc, DB.o, 0.6 * fl); var beat = t < 0.75 ? 0.1 * sin(t * 9) : 0.55 * sin((t - 0.75) * 13); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * 7, cy + 2); g.scale(s * op * sc * 1.05, op * sc * 1.05); g.rotate(-0.1 + beat); put(g, W, 0, 0, 1, 1, fl); g.restore(); } put(g, dbBody(), x, cy, op * sc, op * sc, fl);
  a = u01(t / 0.55); G.ring(g, x, y, 14 + 116 * G.out(a), DB.y, (1 - a) * (1 - a), { w: 8 * (1 - a) + 1, sq: 0.62 }); if (!V.lite) for (i = 0; i < 16; i++) { a = (t * 1.2 + hs(i, 2)) % 1; G.glow(g, x + (hs(i, 3) - 0.5) * 190 * sc * op, cy + 20 + 90 * a * a, 3.4 * (1 - a) + 1, i % 3 ? DB.o : DB.y, fl * (1 - a)); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dumbledore', big)], B = S.beats, R = big ? 32 : 25;
  K.reg('dumbledore', big, { motion: big ? '큰 물 구슬에 가두고 불새가 날개를 펴 터뜨리기' : '물 구슬로 빨아들여 가두고 불새 불길로 터뜨리기',
    cast: function (c) { var a = c.db = {}; con(c); c.dim(B[1] + 1.0).castPose(DB.w).sfx('water'); K.G.buzz(c, [14, 40, 14]); c.fx('db_orb', { x: c.cx, y: c.cy, track: a, r: R, d: Math.max(0, B[0] - 0.3), dur: B[1] - B[0] + 0.3 }); },
    cancel: function (c) { if (c.db) c.db.cancel = true; },
    beat: function (c, i, L) {
      var a = c.db || (c.db = { cancel: true });
      if (!i) { c.hits(function (x, y) { c.burst(x, y - 0.3, [DB.w, DB.l], c.lite ? 2 : 4, { spd: 30, up: 30, life: 0.5 }); c.ring(x, y + 0.2, 10, DB.l, { dur: 0.4 }); }, 8); c.sfx('water').shake(0.14); K.G.buzz(c, [30, 60, 20, 60, 20, 60, 20]);
        c.at(B[1] - B[0] - 0.28, function (c2) { if (!a.cancel) { c2.sfx('fire').pose('back', 0.3, 3); c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '이제 그만.', s: c.dx < -0.05 ? -1 : 1, dur: 0.8 }); } }); return; }
      c.fx('c3db_phoenix', { x: c.cx, y: c.cy, track: a, big: big, dur: 4.6 }); c.fx('c3db_phoenix', { x: c.cx, y: c.cy, L: 0, up: 1, track: a, big: big, d: 0.1, dur: 1.6 }); c.at(0.86, function (c2) { if (!a.cancel) c2.sfx('fireRoar'); });
      c.fx('db_bird', { x: c.cx, y: c.cy, track: a, r: R, big: big, dur: 2.2 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [DB.f, DB.o, DB.y], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.5 }); }, 8);
      c.boom('fireRoar').sfx('water').shake(big ? 0.42 : 0.32).stop(0.07).flash(DB.y, 0.09).wash(DB.o, 0.07, 0.5).light(c.cx, c.cy, 42, DB.o, 0.8, 0.45); K.G.buzz(c, [80, 40, 150]); c.at(0.26, function (c2) { c2.shake(0.16); });
    } });
});

// ── 스네이프 (8.9.32 다시 그림): 검은 옷자락이 펄럭이고 지팡이를 가볍게 긋는다. 긋는 박자마다 가는 은빛 금이 적의 몸에 남아 숨죽이다가,
//   한꺼번에 검보랏빛으로 터진다 (엇갈린 초승달 넷, 어두운 김). 박자와 숫자는 그대로 ──
var SN = { v: '#8a5ad8', d: '#0a0610', l: '#d8d0e8', p: '#5a3a8a' };
X.kind('sn_cloak', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쓰는 이를 감도는 검은 옷자락 같은 김과 지팡이 끝의 빛
  var G = K.G; if (!G || p.track.cancel) return; var tm = V.calmN ? 0 : time, a = G.env(f, 0.1, 0.3), i, an;
  c3Scorch(g, x, y + 5, 34, 0.7 * a); G.pool(g, x, y + 4, 26, SN.p, 0.6 * a); G.ring(g, x, y + 6, 8 + 30 * u01(f * 3), SN.v, Math.max(0, 1 - f * 3) * 0.9, { w: 2 });
  for (i = 0; i < (V.lite ? 2 : 4); i++) { var P = [], j, b; for (j = 0; j <= 8; j++) { b = tm * 2.6 + i * 1.57 + j * 0.3; P.push([x + cos(b) * (11 + j * 0.6), y + 2 - j * 3.4 + sin(b) * 4]); }      // 몸을 감아 오르는 검은 옷자락
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = SN.d; g.lineWidth = 2.6; g.globalAlpha *= 0.6 * a; g.beginPath(); P.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); g.strokeStyle = SN.v; g.lineWidth = 0.8; g.globalAlpha *= 0.9; g.beginPath(); P.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1] - 1.4); }); g.stroke(); g.restore(); }
  G.flare(g, x + p.s * 9, y - 13, 5 + 2 * sin(tm * 24), SN.l, a, tm * 2); if (!V.lite) G.embers(g, x, y + 6, 26, 36, tm, 3, SN.v, 6, 0.8 * a);
} });
X.kind('sn_flick', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 한 번 긋기: 지팡이 끝에서 적까지 스치는 가는 줄과, 적의 몸에 그어지는 초승달
  var G = K.G; if (!G || p.track.cancel) return; var q = c3At(V, p.tid, p.lx, p.ly), x = q[0], y = q[1] - 8, x0 = tx(p.ux) + p.s * 9, y0 = tx(p.uy) - 13;
  if (f < 0.5) G.streak(g, x0 + (x - x0) * u01(f * 2 - 0.3), y0 + (y - y0) * u01(f * 2 - 0.3), x0 + (x - x0) * G.out(f * 2.4), y0 + (y - y0) * G.out(f * 2.4), 1.8, SN.l, 0.9 * (1 - f * 2));
  if (f < 0.6) { var za = -0.9 + p.i * 1.3 + PI / 2, zk = G.out(f / 0.15), ze = 1 - f / 0.6; G.streak(g, x, y, x + cos(za) * 70 * zk, y + sin(za) * 70 * zk, 1.6 * ze + 0.3, SN.l, ze); G.streak(g, x, y, x - cos(za) * 70 * zk, y - sin(za) * 70 * zk, 1.6 * ze + 0.3, SN.l, ze); }      // 몸을 지나 길게 뻗는 은빛 한 줄 (박자마다 방향이 다르다)
  G.slash(g, x, y, -0.9 + p.i * 1.3, 19, f, p.i % 2 ? SN.l : SN.v, { arc: 2.4, w: 0.26, dir: p.i % 2 ? -1 : 1, stay: 0.5 }); G.pool(g, x, y + 12, 18, SN.p, 0.5 * (1 - f)); if (!V.lite) G.sparks(g, x, y, f, p.i + 3, SN.l, { n: 4, r: 14, up: 0.3, len: 4, w: 0.9 });
} });
X.kind('sn_cuts', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 몸에 남은 금들: 가늘게 숨 쉬듯 빛난다 (상태 조각)
  var G = K.G, a = f < 0.9 ? 0.5 + 0.3 * sin(time * 8) : (1 - f) / 0.1, i, an; if (!G) return;
  G.soft(g, x, y + 5, 20, SN.d, 0.45, 0.6); G.pool(g, x, y + 4, 20, SN.p, 0.5); G.ring(g, x, y + 5, 26 - 18 * f, SN.v, 0.35 + 0.5 * f, { w: 1 + f });      // 조여 오는 테: 터질 때가 다가온다
  G.glow(g, x, y - 8, 12, SN.p, 0.35 * a); for (i = 0; i < 4; i++) { an = -0.9 + i * 1.3; G.streak(g, x - cos(an) * 11, y - 8 - sin(an) * 11, x + cos(an) * 11, y - 8 + sin(an) * 11, 0.8, SN.l, a); }
  if (!V.lite) for (i = 0; i < 3; i++) G.soft(g, x + sin(time * 2 + i * 2.1) * 9, y - 4 - ((time * 0.5 + i / 3) % 1) * 22, 5, i % 2 ? SN.p : SN.d, 0.4 * sin(PI * ((time * 0.5 + i / 3) % 1)));
} });
X.kind('sn_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한꺼번에 터진다: 검은 속, 보랏빛 반구, 엇갈린 초승달 넷, 어두운 김
  var G = K.G, i, an; if (!G) return; y -= 8;
  if (f < 0.15) G.glow(g, x, y, 30, '#ffffff', (1 - f / 0.15) * 0.7);
  c3Scorch(g, x, y + 12, 34, 0.8 * (1 - f)); G.soft(g, x, y, 12 + 22 * G.out(f), SN.d, 0.8 * (1 - f)); c3Dome(g, x, y, 34 * G.back(f / 0.3), (1 - u01((f - 0.3) / 0.5)) * 0.85, [SN.l, SN.v, SN.p]); if (f < 0.7) G.pillar(g, x, y + 13, 9 * (1 - f), 70 * G.back(f / 0.2), SN.v, (1 - f / 0.7) * 0.7);
  for (i = 0; i < 4; i++) { an = -0.9 + i * 1.3; G.slash(g, x, y, an, 24 + 10 * G.out(f), f, i % 2 ? SN.l : SN.v, { arc: 2.4, w: 0.3, dir: i % 2 ? -1 : 1, stay: 0.5 }); }
  G.ring(g, x, y + 8, 8 + 46 * G.out(f), SN.v, (1 - f) * (1 - f), { w: 4 * (1 - f) + 0.8 });
  if (!V.lite) { G.sparks(g, x, y, f, 7, SN.l, { n: 12, r: 40, up: 0.4, len: 6 }); for (i = 0; i < 3; i++) G.soft(g, x + (i - 1) * 9, y - 6 - 18 * f - i * 3, 7 + 6 * f, i % 2 ? SN.p : SN.d, 0.5 * (1 - f)); }
} });
X.kind('sn_after', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 터진 자리: 그을린 땅과 보랏빛으로 빛나다 식는 금, 오르는 어두운 김
  var G = K.G; if (!G || p.track.cancel) return; var q = c3At(V, p.tid, p.lx, p.ly), x = q[0], y = q[1] + 4, t = f * p.dur, tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.8), hot = 1 - u01(t / 1.4), i, k;
  g.save(); g.globalAlpha *= fo * u01(t * 10); c3Scorch(g, x, y, 54, 1); if (!p.bk) p.bk = c3Crater(44, [SN.p, SN.v, SN.l], 10); c3Cracks(g, p.bk, x, y, hot, tm); if (hot > 0) G.glow(g, x, y, 18, SN.v, 0.5 * hot, 0.7);
  if (!V.lite) { G.embers(g, x, y + 8, 50, 40, tm, 7, SN.v, 8, hot); for (i = 0; i < 3; i++) { k = (t * 0.5 + i / 3) % 1; G.soft(g, x + (i - 1) * 10 + sin(tm + i) * 3, y - 6 - k * 26, 6 + 5 * k, i % 2 ? SN.p : SN.d, 0.45 * sin(PI * k)); } }
  g.restore();
} });
// 8.9.43 본보기와 나란히 놓고 다시: 긋는 자리마다 땅이 길게 베여 골이 남고, 터질 때까지 검은 옷자락과 김이 적을 감돌며 숨은 칼자국이 한 줄씩 벌어진다
X.kind('c3sn_furrow', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 땅에 베인 긴 골: 터질 때가 다가올수록 보랏빛이 스미고, 터진 뒤 천천히 식는다
  var G = K.G; if (!G || p.track.cancel) return; var x = tx(p.lx), y = tx(p.ly) + 5, t = f * p.dur, tm = V.calmN ? 0 : time, k = G.out(t / 0.14), fo = u01((p.dur - t) / 0.7), len = p.len * k, cx = cos(p.ang), sy = sin(p.ang) * 0.62;
  var heat = t < p.tp ? 0.25 + 0.55 * u01(t / p.tp) * (0.7 + 0.3 * sin(tm * 9 + p.i)) : Math.max(0, 1 - (t - p.tp) / 1.3), pop = t >= p.tp ? Math.max(0, 1 - (t - p.tp) / 0.25) : 0, j, q, w;
  g.save(); g.globalAlpha *= fo; g.lineCap = 'round';
  for (j = 0; j < 3; j++) { w = [3.6, 1.7, 0.7][j]; g.fillStyle = ['#0a060438', '#070403b0', '#000000'][j]; g.beginPath(); g.moveTo(x - cx * len, y - sy * len); g.quadraticCurveTo(x + sy * w * 1.6, y - cx * w, x + cx * len, y + sy * len); g.quadraticCurveTo(x - sy * w * 1.6, y + cx * w, x - cx * len, y - sy * len); g.fill(); }      // 가운데가 벌어지고 끝이 뾰족한 골: 그을린 가장자리, 골, 가장 깊은 속
  g.strokeStyle = '#3a2a1a90'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(x - cx * len * 0.9 + sy * 3, y - sy * len * 0.9 - cx * 2); g.lineTo(x + cx * len * 0.8 + sy * 3, y + sy * len * 0.8 - cx * 2); g.stroke();      // 들린 흙의 턱
  g.globalCompositeOperation = 'lighter'; g.strokeStyle = SN.v; g.lineWidth = 0.7 + 0.8 * pop; g.globalAlpha *= heat; g.beginPath(); g.moveTo(x - cx * len * 0.92, y - sy * len * 0.92); g.lineTo(x + cx * len * 0.92, y + sy * len * 0.92); g.stroke();
  g.restore();
  if (pop > 0) G.streak(g, x - cx * len, y - sy * len, x + cx * len, y + sy * len, 2.6 * pop, SN.l, pop * fo);      // 터지는 순간 골을 따라 빛이 달린다
  if (t < 0.3) { G.streak(g, x - cx * len, y - sy * len, x + cx * len, y + sy * len, 2.2 * (1 - t / 0.3), SN.l, 1 - t / 0.3); if (!V.lite) for (j = -1; j <= 1; j += 2) G.sparks(g, x + cx * len * j * 0.7, y + sy * len * j * 0.7, t / 0.3, p.i * 3 + j, '#6a5a4a', { n: 3, r: 12, up: 0.7, len: 3, w: 1.2 }); }      // 베이는 순간의 은빛 줄과 튀는 흙
  if (!V.lite && heat > 0.05) for (j = 0; j < 3; j++) { q = ((tm * 0.45 + j / 3 + p.i * 0.21) % 1); w = (hs(j + p.i * 5, 4) * 2 - 1) * 0.8; G.soft(g, x + cx * len * w, y + sy * len * w - q * 18, 3 + 4 * q, j % 2 ? SN.p : SN.d, 0.5 * heat * fo * sin(PI * q)); }      // 골에서 새는 어두운 김
} });
X.kind('c3sn_shroud', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 터질 때까지: 검은 옷자락이 적을 감돌며 조여 오고, 숨은 칼자국이 한 줄씩 벌어진다
  var G = K.G; if (!G || p.track.cancel) return; var q = c3At(V, p.tid, p.lx, p.ly), x = q[0], y = q[1] - 4, t = f * p.dur, tm = V.calmN ? 0 : time, a = G.env(f, 0.12, 0.08), R = 50 - 26 * G.io(f), n = V.lite ? 3 : 5, i, j, b, P, nc, ct, an, L2, ox, oy, e;
  G.soft(g, x, y + 8, R + 14, SN.d, 0.5 * a, 0.6); G.pool(g, x, y + 8, R + 6, SN.p, 0.45 * a);
  for (i = 0; i < n; i++) {      // 옷자락: 굵은 검은 띠와 보랏빛 가장자리, 끝이 나부낀다
    P = []; for (j = 0; j <= 9; j++) { b = tm * (2.2 + f * 2.4) + i * PI * 2 / n - j * 0.16; P.push([x + cos(b) * (R + sin(tm * 5 + i + j * 0.6) * 3), y + 4 + sin(b) * R * 0.5 - j * 1.2 - 6 * sin(PI * j / 9)]); }
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha *= a * (sin(tm * (2.2 + f * 2.4) + i * PI * 2 / n) > 0 ? 0.85 : 0.45);
    for (j = 0; j < 9; j++) { g.strokeStyle = SN.d; g.lineWidth = 4.2 * sin(PI * (j + 0.8) / 10.5); g.beginPath(); g.moveTo(P[j][0], P[j][1]); g.lineTo(P[j + 1][0], P[j + 1][1]); g.stroke(); }
    g.strokeStyle = SN.v; g.lineWidth = 0.9; g.beginPath(); for (j = 0; j <= 6; j++) g[j ? 'lineTo' : 'moveTo'](P[j][0], P[j][1] - 2.2); g.stroke(); g.restore();
  }
  nc = p.nc; for (i = 0; i < nc; i++) {      // 숨은 칼자국: 제 차례에 번쩍 벌어지고, 가는 보랏빛 금으로 남아 떤다
    ct = 0.08 + i * (p.dur - 0.3) / nc; if (t < ct) continue; e = t - ct; an = -0.9 + i * 1.3 + (hs(i, 6) - 0.5) * 0.5; L2 = 15 + 9 * hs(i, 7); ox = (hs(i, 8) - 0.5) * 26; oy = -6 + (hs(i, 9) - 0.5) * 20;
    if (e < 0.16) { b = G.out(e / 0.08); G.streak(g, x + ox - cos(an) * L2 * 2.2 * b, y + oy - sin(an) * L2 * 2.2 * b, x + ox + cos(an) * L2 * 2.2 * b, y + oy + sin(an) * L2 * 2.2 * b, 2.2 * (1 - e / 0.16) + 0.4, '#ffffff', 1 - e / 0.16); G.flare(g, x + ox, y + oy, 7 * (1 - e / 0.16), SN.l, 1 - e / 0.16, i); }
    G.streak(g, x + ox - cos(an) * L2, y + oy - sin(an) * L2, x + ox + cos(an) * L2, y + oy + sin(an) * L2, 1.1, i % 2 ? SN.l : SN.v, a * (0.55 + 0.35 * sin(tm * 11 + i * 2)));
  }
  G.ring(g, x, y + 8, R + 8, SN.v, 0.3 + 0.5 * f, { w: 1 + 1.6 * f }); if (!V.lite) G.embers(g, x, y + 10, R * 2, 44, tm, 6, SN.v, 7, 0.8 * a);
} });
X.kind('c3sn_sip', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 각성: 터진 자리의 보랏빛 기운이 줄줄이 쓰는 이에게 빨려 든다
  var G = K.G; if (!G || p.track.cancel) return; var q = c3At(V, p.tid, p.lx, p.ly), x0 = q[0], y0 = q[1] - 8, x1 = tx(p.ux), y1 = tx(p.uy) - 8, n = V.lite ? 3 : 6, i, k, k0, bx, by, m;
  for (i = 0; i < n; i++) { k = u01(f * 1.5 - i * 0.08); if (k <= 0 || k >= 1) continue; k0 = Math.max(0, k - 0.16); m = (hs(i, 3) - 0.5) * 44;
    bx = function (kk) { return x0 + (x1 - x0) * kk; }; by = function (kk) { return y0 + (y1 - y0) * kk - sin(PI * kk) * (12 + m); };
    G.streak(g, bx(k0), by(k0), bx(k), by(k), 2.2, SN.v, 0.9); G.glow(g, bx(k), by(k), 5, SN.l, 0.9); }
  if (f > 0.55) G.ring(g, x1, y1 + 12, 6 + 18 * u01((f - 0.55) / 0.45), '#7dffb0', 1 - u01((f - 0.55) / 0.45), { w: 1.6 });
} });
// 칼자국 (한 번 구워 둔다): 짐승이 할퀸 듯 휘어진 여섯 줄이 서로 엇갈린다. 틈 속은 검고, 달면 보랏빛이 샌다
function snGash(hot) {
  return bake('sn_gash' + hot, 180, 120, 90, 60, function (q) {
    for (var m = 0; m < 6; m++) { q.save(); q.scale(1, 0.64); q.rotate([0.5, -0.7, 1.5, -0.1, 2.3, 1.0][m]); q.translate(0, [-14, 12, -6, 22, 8, -24][m]); var L = [76, 70, 62, 66, 58, 54][m], b = [16, -14, 12, -10, 14, -12][m];
      function sh(k) { q.beginPath(); q.moveTo(-L, b * 0.4); q.quadraticCurveTo(0, -b - 5.4 * k, L, b * 0.6); q.quadraticCurveTo(0, -b + 5.4 * k, -L, b * 0.4); q.closePath(); q.fill(); }
      if (!hot) { q.fillStyle = '#140c1880'; sh(2.6); q.fillStyle = '#4c4252'; sh(1.8); q.fillStyle = '#8c8296'; sh(1.45); q.fillStyle = '#08040c'; sh(1); } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#8a3aff'; q.shadowBlur = 12; q.fillStyle = '#8a4af0'; sh(0.85); q.shadowBlur = 0; q.fillStyle = '#e4d4ff'; sh(0.34); } q.restore(); } });
}
function snLily() {      // 흰 백합 한 송이: 줄기와 잎, 뒤로 젖혀진 여섯 꽃잎, 금빛 꽃술
  return bake('sn_lily', 44, 60, 22, 54, function (q) { var i, a; q.strokeStyle = '#123a26'; q.lineWidth = 3.4; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(-3, -18, 1, -32); q.stroke(); q.strokeStyle = '#4aa06a'; q.lineWidth = 1.8; q.stroke(); [[-1, -10, -14, -20], [0, -17, 13, -27]].forEach(function (L) { q.fillStyle = '#123a26'; q.beginPath(); q.moveTo(L[0], L[1]); q.quadraticCurveTo(L[2] * 0.7, L[1] - 1, L[2], L[3]); q.quadraticCurveTo(L[2] * 0.3, L[3] + 1, L[0], L[1]); q.fill(); q.strokeStyle = '#6ac88a'; q.lineWidth = 1; q.beginPath(); q.moveTo(L[0], L[1]); q.quadraticCurveTo(L[2] * 0.5, (L[1] + L[3]) / 2, L[2] * 0.9, L[3] + 1); q.stroke(); });
    q.translate(1, -35); [3.6, 2.5, 0.4, 4.7, 5.8, 1.5].forEach(function (an, i) { q.save(); q.rotate(an); function pt(m) { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(4, -5.4 - m, 11, -5.6 - m, 16 + m, -1); q.bezierCurveTo(11, 3.6 + m, 4, 3 + m, 0, 0); q.closePath(); } q.fillStyle = '#3a2a5a'; pt(0.9); q.fill(); var gr = q.createLinearGradient(0, 0, 16, 0); gr.addColorStop(0, '#d8f0c8'); gr.addColorStop(0.3, '#ffffff'); gr.addColorStop(1, '#e6dcff'); q.fillStyle = gr; pt(0); q.fill(); q.strokeStyle = '#c8b8ec'; q.lineWidth = 0.6; q.beginPath(); q.moveTo(2, -0.6); q.lineTo(13, -1); q.stroke(); q.restore(); });
    for (i = 0; i < 5; i++) { a = -PI / 2 + (i - 2) * 0.42; q.strokeStyle = '#f4ffd8'; q.lineWidth = 0.8; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(a) * 8, sin(a) * 8); q.stroke(); q.fillStyle = '#ffb83a'; q.beginPath(); q.arc(cos(a) * 8.4, sin(a) * 8.4, 1.3, 0, PI * 2); q.fill(); } });
}
X.kind('c3sn_gash', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.8) / 2.4), i, e, a, q = c3At(V, p.tid, p.lx, p.ly), k; if (!p.up) { x = tx(p.lx); y = tx(p.ly); } else { x = q[0]; y = q[1]; } y += 5;
  if (!p.up) { G.soft(g, x, y, 92, '#0a0610', 0.6 * al, 0.64); k = V.calmN ? 1 : G.out(u01(t / 0.18)); put(g, snGash(0), x, y, k, k, al); put(g, snGash(1), x, y, k, k, al * (0.2 + 0.8 * hot) * (0.9 + 0.1 * sin(tm * 5)), 1); G.glow(g, x, y, 70, SN.v, al * (0.12 + 0.4 * hot), 0.62);
    if (p.big) { for (i = 0; i < 9; i++) { a = [2.9, 0.2, 3.9, 5.5, 2.3, 0.9, 4.7, 1.57, 3.4][i]; var r = [66, 68, 52, 54, 50, 52, 46, 44, 82][i], op = V.calmN ? 1 : G.back(u01((t - 0.5 - i * 0.09) / 0.45)), px = x + cos(a) * r, py = y + sin(a) * r * 0.62 + 4; if (op <= 0) continue; G.glow(g, px, py - 24 * op, 18, '#e8e0ff', 0.55 * al); g.save(); g.translate(px, py); g.rotate(sin(tm * 1.5 + i) * 0.06 + (hs(i, 3) - 0.5) * 0.3); put(g, snLily(), 0, 0, op * 0.76, op * 0.76, al); g.restore(); } }      // 각성: 자국마다 흰 백합이 피어 남는다
    else if (!V.lite) for (i = 0; i < 6; i++) { e = (tm * 0.35 + i / 6) % 1; a = i * 1.05; G.soft(g, x + cos(a) * 44 + sin(tm + i) * 5, y + sin(a) * 26 - 46 * e, 8 + 9 * e, '#2a1440', 0.5 * sin(PI * e) * al); }      // 기본: 자국에서 검보랏빛 연기
    if (!V.lite) G.embers(g, x, y, 130, 90, tm, 15, SN.l, 11, al * (0.3 + 0.7 * hot)); return; }
  if (V.calmN) return;      // 보이지 않던 칼이 한꺼번에: 큰 초승달 여덟이 엇갈려 허공을 벤다
  for (i = 0; i < 8; i++) { e = (t - i * 0.045) / 0.42; if (e <= 0 || e >= 1) continue; a = [0.4, 3.6, 1.9, 5.2, -0.5, 2.7, 1.2, 4.4][i]; G.slash(g, x - cos(a) * 26, y - 16 - sin(a) * 26, a, 62 + 9 * (i % 3), e, i % 2 ? SN.v : SN.l, { arc: 2.1, w: 0.2, dir: i % 2 ? 1 : -1, stay: 0.5 }); G.streak(g, x - cos(a + 1.3) * 130, y - 14 - sin(a + 1.3) * 130, x + cos(a + 1.3) * 130 * Math.min(1, e * 5), y - 14 + sin(a + 1.3) * 130 * Math.min(1, e * 5), 2.6 * (1 - e), SN.l, 1 - e); }
  if (t < 0.5) { e = t / 0.5; G.glow(g, x, y - 14, 90, SN.v, 0.7 * (1 - e)); G.glow(g, x, y - 14, 34, '#ffffff', 0.9 * (1 - e)); G.ring(g, x, y, 14 + 110 * G.out(e), SN.v, (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.62 }); if (!V.lite) G.sparks(g, x, y - 12, e, 5, SN.l, { n: 18, r: 100, up: 0.5, len: 10 }); }
} });
function snTear() {      // 허공에 벌어진 검은 상처 (가운데가 원점): 찢긴 가장자리, 안쪽의 깊은 어둠과 보랏빛
  return bake('sn_tear', 46, 128, 23, 64, function (q) { var i, n = 22; function sh(w, j) { q.beginPath(); for (i = 0; i <= n; i++) { var u = i / n * 2 - 1; q.lineTo(-w * Math.pow(1 - u * u, 0.8) * (i % 2 ? 1.24 : 0.84) * (1 + j * hs(i, 2)) + 6 * u * u, u * 60); } for (i = n; i >= 0; i--) { u = i / n * 2 - 1; q.lineTo(w * Math.pow(1 - u * u, 0.8) * (i % 2 ? 0.8 : 1.2) * (1 + j * hs(i, 5)) + 6 * u * u, u * 60); } q.closePath(); } q.shadowColor = '#a04aff'; q.shadowBlur = 11; q.fillStyle = '#d8b0ff'; sh(13, 0.3); q.fill(); q.shadowBlur = 0; q.fillStyle = '#7a2ad8'; sh(11, 0.25); q.fill(); q.fillStyle = '#2a0a4a'; sh(8.4, 0.2); q.fill(); q.fillStyle = '#05020a'; sh(5.6, 0.1); q.fill(); });
}
X.kind('c3sn_tears', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤 허공이 세 번 찢겨 벌어지고, 검은 깃과 어둠이 새어 나오다 천천히 아문다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, i, j, e, k, cl = u01((p.dur - t) / 1.1), D = [[-44, -52, 0.52, 0.86], [38, -58, -0.5, 0.94], [-3, -70, 0.1, 1.12]]; G.glow(g, x, y - 52, 108, '#8a3aff', 0.5 * cl * u01(t * 5));
  for (i = 0; i < 3; i++) { e = t - i * 0.09; if (e <= 0) continue; k = V.calmN ? 1 : G.back(u01(e / 0.22)); g.save(); g.translate(x + D[i][0], y + D[i][1]); g.rotate(D[i][2]); put(g, snTear(), 0, 0, k * G.io(cl) * (1 + 0.1 * sin(tm * 5 + i * 2)) * D[i][3] * 1.25, D[i][3] * (0.4 + 0.6 * k), 1); if (e < 0.24 && !V.calmN) G.streak(g, 0, -84 * D[i][3], 0, 84 * D[i][3], 8 * (1 - e / 0.24), '#ffffff', 1 - e / 0.24); g.restore(); if (V.calmN) continue;
    for (j = 0; j < (V.lite ? 3 : 7); j++) { e = (t * 0.5 + hs(i * 9 + j, 1)) % 1; var px = x + D[i][0] + (hs(j, i + 2) - 0.5) * 22 + 16 * sin(tm + j) * e, py = y + D[i][1] + 78 * e; g.save(); g.translate(px, py); g.rotate(tm * 1.5 + j); g.globalAlpha = cl * sin(PI * e); g.fillStyle = j % 3 ? '#1a0a2a' : '#8a4ae0'; g.beginPath(); g.moveTo(0, -6); g.quadraticCurveTo(3.4, 0, 0, 7); g.quadraticCurveTo(-3.4, 0, 0, -6); g.fill(); g.restore(); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('snape', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('snape', big, { motion: big ? '자국 넷을 심고 한꺼번에 터뜨리기' : '보이지 않는 칼 자국 셋을 심기',
    cast: function (c) { var a = c.snp = {}; con(c); c.dim(big ? B[0] + 1.6 : Z + 2.3).castPose(SN.v).sfx('dark'); if (!c.calm) c.pose('back', B[0] - 0.05, 1); K.G.buzz(c, 16); c.fx('sn_cloak', { x: c.ux, y: c.uy, track: a, s: c.dx < -0.05 ? -1 : 1, dur: B[0] + 2.2 }); },
    cancel: function (c) { if (c.snp) c.snp.cancel = true; },
    beat: function (c, i, L) {
      var a = c.snp || (c.snp = { cancel: true }), id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; if (!q) q = [c.cx, c.cy];
      c.fx('sn_flick', { x: q[0], y: q[1], track: a, tid: id, lx: q[0], ly: q[1], ux: c.ux, uy: c.uy, s: c.dx < -0.05 ? -1 : 1, i: i, dur: 0.34 });
      var tp = B[0] + 2.0 - B[i];      // 이 박자에서 터질 때까지
      c.fx('c3sn_furrow', { x: q[0], y: q[1], track: a, lx: q[0], ly: q[1], ang: -0.9 + i * 1.3 + PI / 2, len: 58 + 8 * i, i: i, tp: tp, dur: tp + 2.1 });
      if (L) c.fx('c3sn_shroud', { x: q[0], y: q[1], track: a, tid: id, lx: q[0], ly: q[1], nc: big ? 8 : 6, dur: tp });
      c.burst(q[0], q[1] - 0.4, [SN.p, SN.l], c.lite ? 1 : 2, { spd: 30, up: 10, life: 0.3 }); c.sfx('slash').shake(0.1 + 0.03 * i).stop(0.02).light(q[0], q[1], 26, SN.v, 0.5, 0.25); K.G.buzz(c, 22);
      if (L) c.at(B[0] + 2.0 - Z + 0.04, function (c2) { if (a.cancel) return; if (big) c2.fx('p3_sn_doe', { x: q[0], y: q[1], s: c.dx < -0.05 ? -1 : 1, track: a, d: 0.3, dur: 4 }); if (!big) c2.fx('c3sn_tears', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], track: a, dur: 3.4 }); c2.fx('c3sn_gash', { x: q[0], y: q[1], lx: q[0], ly: q[1], tid: id, track: a, big: big, dur: 4.3 }); c2.fx('c3sn_gash', { x: q[0], y: q[1], L: 1, up: 1, lx: q[0], ly: q[1], tid: id, track: a, dur: 0.85 }); c2.fx('sn_after', { x: q[0], y: q[1], track: a, tid: id, lx: q[0], ly: q[1], dur: 2.2 }); c2.boom('dark').shake(0.32).stop(0.06).flash(SN.l, 0.06); K.G.buzz(c2, [80, 40, 150]); if (big) c2.fx('c3sn_sip', { x: q[0], y: q[1], track: a, tid: id, lx: q[0], ly: q[1], ux: c.ux, uy: c.uy, dur: 0.8 }); });      // 금이 터지는 때에 맞춰 울림과 남는 자리
    } });
});

// ── 해그리드 (8.9.34 다시 그림): "악!" 시동을 걸면 흰 연기가 터지고, 앞등의 긴 빛줄기를 앞세운 큰 오토바이가 배기 불꽃과 흙먼지를 길게 끌며 줄을 훑는다.
//   줄 끝에서 뒷바퀴가 미끄러지며 반 바퀴 돌아 둥근 바퀴 자국과 불티를 남기고, 아군 머리 위로 금화가 떨어져 튄다.
//   각성은 분홍 우산이 펴지며 분홍 불꽃놀이 셋이 터지고 반짝이가 내려앉는다. 박자와 숫자는 그대로 ──
var HG = { br: '#8a5a2a', dk: '#2a1a0a', y: '#ffd98a', gold: '#ffc83a', pk: '#ff7ab8', st: '#9aa6b4', o: '#ff8a2a' };
function hgRide(g, d, rot, tm, big, lean) {      // 오토바이와 탄 사람 (오른쪽을 본다): 어두운 테 · 제 빛깔 · 밝은 면. 얼굴은 그리지 않는다 (덥수룩한 머리와 수염 덩어리뿐)
  var i;
  g.save(); g.scale(d, 1); g.rotate(lean);
  [[-11, 3], [12, 3]].forEach(function (w) { g.fillStyle = '#0c0c10'; g.beginPath(); g.arc(w[0], w[1], 6.4, 0, PI * 2); g.fill(); g.fillStyle = '#34343e'; g.beginPath(); g.arc(w[0], w[1], 4.8, 0, PI * 2); g.fill(); g.strokeStyle = HG.st; g.lineWidth = 0.7; for (i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w[0] + cos(rot + i * 1.05) * 4.6, w[1] + sin(rot + i * 1.05) * 4.6); g.lineTo(w[0] - cos(rot + i * 1.05) * 4.6, w[1] - sin(rot + i * 1.05) * 4.6); g.stroke(); } g.fillStyle = '#d0d8e0'; g.beginPath(); g.arc(w[0], w[1], 1.5, 0, PI * 2); g.fill(); g.strokeStyle = '#6a7684'; g.lineWidth = 0.8; g.beginPath(); g.arc(w[0], w[1], 5.6, -2.4, -0.9); g.stroke(); });
  g.fillStyle = '#0c0c10'; g.beginPath(); g.moveTo(-16, -3); g.lineTo(-6, -7); g.lineTo(13, -7); g.lineTo(18, 0); g.lineTo(-12, 3.4); g.closePath(); g.fill();
  g.fillStyle = '#3e4c5e'; g.beginPath(); g.moveTo(-14.4, -2.4); g.lineTo(-5.6, -5.8); g.lineTo(12.2, -5.8); g.lineTo(16, -0.6); g.lineTo(-11, 2.2); g.closePath(); g.fill();
  g.fillStyle = '#7e90a6'; g.beginPath(); g.moveTo(-5, -5.4); g.lineTo(11.6, -5.4); g.lineTo(13, -3.6); g.lineTo(-7, -3.4); g.closePath(); g.fill();      // 기름통의 밝은 윗면
  g.fillStyle = '#20202a'; g.fillRect(-4, -1.6, 8, 5); g.fillStyle = '#565664'; g.fillRect(-3.2, -1, 2, 3.6); g.fillRect(0.4, -1, 2, 3.6);      // 엔진
  g.fillStyle = '#0c0c10'; g.fillRect(-19, 0.4, 9, 2.6); g.fillStyle = '#aab4c0'; g.fillRect(-18.6, 0.8, 8, 1);      // 배기통
  g.strokeStyle = '#0c0c10'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(11, -6); g.lineTo(8.4, -13); g.lineTo(5.4, -13.6); g.stroke(); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(16.6, -3.6, 2, 0, PI * 2); g.fill();
  g.fillStyle = '#140c06'; g.beginPath(); g.moveTo(-13, -5); g.quadraticCurveTo(-15, -22, -4, -26); g.quadraticCurveTo(7, -25, 7.4, -13); g.quadraticCurveTo(6, -5, -2, -4.4); g.closePath(); g.fill();      // 외투: 테
  g.fillStyle = '#5c3a1c'; g.beginPath(); g.moveTo(-11.6, -6); g.quadraticCurveTo(-13.4, -20.6, -4, -24.4); g.quadraticCurveTo(5.6, -23.6, 6, -13); g.quadraticCurveTo(4.8, -6.4, -2, -5.8); g.closePath(); g.fill();
  g.fillStyle = HG.br; g.beginPath(); g.moveTo(-9, -19); g.quadraticCurveTo(-5, -23.6, 1, -22.6); g.quadraticCurveTo(-1, -17, -7, -14); g.closePath(); g.fill();      // 어깨의 밝은 면
  g.fillStyle = '#3c2410'; g.beginPath(); g.moveTo(-11.6, -8); g.lineTo(-20 - 2 * sin(tm * 16), -6 + 2 * sin(tm * 13)); g.lineTo(-10, -3); g.closePath(); g.fill();      // 펄럭이는 옷자락
  g.strokeStyle = '#140c06'; g.lineWidth = 4.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(1, -17); g.lineTo(6, -13.4); g.stroke(); g.strokeStyle = '#5c3a1c'; g.lineWidth = 2.8; g.beginPath(); g.moveTo(1, -17); g.lineTo(6, -13.4); g.stroke();      // 손잡이를 쥔 팔
  g.fillStyle = '#0c0804'; g.beginPath(); g.ellipse(1, -27, 7.6, 6.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#2c1c0e'; for (i = 0; i < 6; i++) { g.beginPath(); g.ellipse(-4.6 + i * 2.4, -28.4 + (i % 2) * 2.6 + sin(tm * 12 + i) * 0.6, 2.5, 3, 0, 0, PI * 2); g.fill(); } g.fillStyle = '#4a3018'; for (i = 0; i < 3; i++) { g.beginPath(); g.ellipse(-2 + i * 3, -30.4, 1.6, 1.4, 0, 0, PI * 2); g.fill(); }      // 머리와 수염 덩어리
  if (big) { g.fillStyle = '#8a2c5c'; g.beginPath(); g.moveTo(5, -16); g.lineTo(19, -31); g.lineTo(22.6, -27.6); g.lineTo(8, -13.4); g.closePath(); g.fill(); g.fillStyle = HG.pk; g.beginPath(); g.moveTo(6, -15.6); g.lineTo(19.2, -29.4); g.lineTo(21, -27.6); g.lineTo(8, -14.2); g.closePath(); g.fill(); g.fillStyle = '#ffc8e0'; g.beginPath(); g.moveTo(9, -18.4); g.lineTo(18.6, -28.2); g.lineTo(19.4, -27.4); g.lineTo(10, -17.6); g.closePath(); g.fill(); }
  g.restore();
}
X.kind('hg_bike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, x1 = tx(p.x1), y1 = tx(p.y1), go = u01((t - p.wait) / p.run), q = go * go * (3 - 2 * go), gx = x + (x1 - x) * q, gy = y + (y1 - y) * q, sk = u01((t - p.wait - p.run) / 0.32), cx = gx, cy = gy - 7 - (go < 1 ? sin(t * 14) * 1.2 : 0), a = f < 0.9 ? 1 : (1 - f) / 0.1, d = p.dir, L = sqrt((x1 - x) * (x1 - x) + (y1 - y) * (y1 - y)) || 1, ca = (x1 - x) / L, sa = (y1 - y) / L, i, k, rot = tm * 26, gr, fl;
  g.save(); g.globalAlpha *= a;
  if (t < p.wait + 0.3) { k = t / (p.wait + 0.3); G.dust(g, x - d * 12, y + 6, k, 3, 0.45 * (1 - k), 1, ['#9a9a9e', '#d0d0d4', '#ffffff']); }      // 시동 연기
  if (go > 0) for (i = 1; i <= (V.lite ? 3 : 7); i++) { k = u01(go * 1.3 - i * 0.09); if (k > 0) G.dust(g, gx - ca * i * 12 - d * 8, gy + 5 - sa * i * 12, u01(i / 8 + sk * 0.3), i + 5, 0.17 * (1 - i / 8) * (1 - sk * 0.6), 0, ['#6a5a48', '#a8946e', '#d8c8a0']); }      // 길게 끌리는 흙먼지
  if (go > 0 && go < 1) { for (i = -1; i <= 1; i++) G.streak(g, cx - ca * 52, cy - 8 + i * 8 - sa * 52, cx - ca * 14, cy - 8 + i * 8 - sa * 14, 1, '#ffffff', 0.5);
    for (i = 0; i < 3; i++) { fl = 18 + 14 * hs(i, Math.floor(tm * 20)) + 8 * i; G.streak(g, cx - d * (18 + fl), cy + 2 + (i - 1) * 1.6, cx - d * 17, cy + 2, 3.4 - i * 0.8, i ? (i > 1 ? '#fff2b0' : HG.y) : HG.o, 0.95); } G.glow(g, cx - d * 20, cy + 2, 9, HG.o, 0.8); }      // 배기 불꽃
  G.shadow(g, gx, gy + 3, 16, 0.4);
  k = go < 1 ? 1 : 1 - sk;
  if (k > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.62 * k; gr = g.createLinearGradient(cx + d * 14, 0, cx + d * 110, 0); gr.addColorStop(0, '#fff6c8e0'); gr.addColorStop(0.5, '#fff6c850'); gr.addColorStop(1, '#fff6c800'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx + d * 15, cy - 4.6); g.lineTo(cx + d * 110, cy - 24); g.lineTo(cx + d * 110, cy + 14); g.closePath(); g.fill(); g.restore(); G.flare(g, cx + d * 15.4, cy - 3.4, 8, '#fff6c8', 0.9 * k, 0); }      // 앞등의 긴 빛줄기
  g.save(); g.translate(cx, cy); g.scale(0.94, 0.94); hgRide(g, d * (sk > 0.5 ? -1 : 1), rot * (go < 1 ? 1 : 0.2), tm, p.big, go < 1 ? -0.1 * sin(PI * go) : 0.16 * sin(PI * sk) * (sk > 0.5 ? -1 : 1)); g.restore();
  if (sk > 0 && sk < 1) { G.sparks(g, gx - d * 10, gy + 6, sk, 5, HG.y, { n: V.lite ? 6 : 14, r: 34, up: 0.5, len: 7 }); G.dust(g, gx, gy + 6, sk, 9, 0.35 * (1 - sk), 1, ['#6a5a48', '#a8946e', '#d8c8a0']); }      // 미끄러지며 튀는 불티
  if (p.big && go > 0 && go < 1) { G.flare(g, cx + d * 20, cy - 34, 7 + 3 * sin(tm * 30), HG.pk, 1, tm * 4); if (!V.lite) G.sparks(g, cx + d * 20, cy - 34, (t * 4) % 1, 3 + Math.floor(t * 4), '#ffc0dc', { n: 5, r: 16, up: 0.2, len: 4 }); }
  g.restore();
} });
X.kind('hg_trail', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바닥: 그을린 바퀴 자국과, 줄 끝의 둥글게 미끄러진 자국 (빛나다 식는다). 각성은 분홍 불꽃이 길 위에서 탄다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, go = u01((t - p.wait) / p.run), q = go * go * (3 - 2 * go), fo = u01((p.dur - t) / 0.9), x1 = tx(p.x1), y1 = tx(p.y1), sk = u01((t - p.wait - p.run) / 0.32), hot = 1 - u01((t - p.wait - p.run - 0.3) / 1.4), i, k, n = 9;
  g.save(); g.globalAlpha *= fo;
  for (i = 0; i < n; i++) { k = (i + 0.5) / n; if (k > q) break; G.soft(g, x + (x1 - x) * k, y + (y1 - y) * k + 5, 9, '#070403', 0.6, 0.5); if (p.big && !(V.lite && i % 2)) G.fire(g, x + (x1 - x) * k, y + (y1 - y) * k + 6, 11, 15 + 7 * hs(i, 3), tm * 1.4, i + 2, 0.7 * u01((q - k) * 6), ['#d8408a', HG.pk, '#ffe0f0']); }
  if (q > 0.05) { G.streak(g, x, y + 4, x + (x1 - x) * q, y + (y1 - y) * q + 4, 1.2, p.big ? HG.pk : HG.o, 0.5 * (go < 1 ? 1 : hot)); G.streak(g, x, y + 7, x + (x1 - x) * q, y + (y1 - y) * q + 7, 1.2, p.big ? HG.pk : HG.o, 0.5 * (go < 1 ? 1 : hot)); }
  if (sk > 0) { G.soft(g, x1, y1 + 5, 22, '#070403', 0.7, 0.55); g.save(); g.lineCap = 'round'; g.strokeStyle = '#0a0604'; g.lineWidth = 3.4; g.globalAlpha *= 0.8; g.beginPath(); g.ellipse(x1, y1 + 5, 15, 8, 0, PI * (p.dir > 0 ? 1 : 0), PI * (p.dir > 0 ? 1 : 0) + PI * 1.2 * sk * p.dir, p.dir < 0); g.stroke(); g.restore();
    if (hot > 0) G.ring(g, x1, y1 + 5, 15, p.big ? HG.pk : HG.o, 0.55 * hot * sk, { w: 1.4, sq: 0.53, core: false }); if (!V.lite && sk >= 1) G.embers(g, x1, y1 + 10, 40, 30, tm, 5, p.big ? HG.pk : HG.o, 6, hot); }
  g.restore();
} });
// 8.9.43 본보기와 나란히 놓고 다시: 달린 길에 두 줄 바퀴 자국이 깊게 패여 달았다 식고, (기본기) 짐칸에서 쏟아진 금화와 돌과자가 길 따라 떨어져 튀다 땅에 남는다
X.kind('c3hg_tracks', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, go = u01((t - p.wait) / p.run), q = go * go * (3 - 2 * go), fo = u01((p.dur - t) / 0.9), x1 = x + (tx(p.x1) - x) * q, y1 = y + (tx(p.y1) - y) * q, L = sqrt((x1 - x) * (x1 - x) + (y1 - y) * (y1 - y)), hot = go < 1 ? 1 : Math.max(0, 1 - (t - p.wait - p.run) / 1.8), C = p.big ? HG.pk : HG.o, i, j, k, w, nx, ny, oy, n;
  if (L < 4) return; nx = -(y1 - y) / L; ny = (x1 - x) / L;
  g.save(); g.globalAlpha *= fo;
  g.fillStyle = '#0a060440'; g.beginPath(); g.moveTo(x, y + 5); g.quadraticCurveTo((x + x1) / 2 + nx * 11, (y + y1) / 2 + 5 + ny * 7 + 5, x1, y1 + 5); g.quadraticCurveTo((x + x1) / 2 - nx * 11, (y + y1) / 2 + 5 - ny * 7 - 5, x, y + 5); g.fill();      // 그을린 띠
  for (j = 0; j < 2; j++) { oy = j ? 8 : 3; g.lineCap = 'round'; g.strokeStyle = '#050302c8'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x, y + oy); g.lineTo(x1, y1 + oy); g.stroke();      // 바퀴 자국 두 줄
    g.strokeStyle = '#3a2c1e'; g.lineWidth = 0.7; n = Math.floor(L / 5); g.beginPath(); for (i = 1; i < n; i++) { k = i / n; g.moveTo(x + (x1 - x) * k - 1.2, y + (y1 - y) * k + oy - 1.3); g.lineTo(x + (x1 - x) * k + 1.2, y + (y1 - y) * k + oy + 1.3); } g.stroke();      // 타이어의 무늬
    if (hot > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = C; g.lineWidth = 1; g.globalAlpha *= 0.75 * hot * (0.8 + 0.2 * sin(tm * 7 + j)); g.beginPath(); g.moveTo(x + (x1 - x) * 0.04, y + (y1 - y) * 0.04 + oy); g.lineTo(x1, y1 + oy); g.stroke(); g.restore(); } }
  g.restore();
  if (!V.lite && hot > 0.05) { G.embers(g, (x + x1) / 2, (y + y1) / 2 + 8, L, 26, tm, 8, C, 7, hot * fo); for (i = 0; i < 4; i++) { k = (tm * 0.4 + i / 4) % 1; G.soft(g, x + (x1 - x) * (0.15 + 0.23 * i), y + (y1 - y) * (0.15 + 0.23 * i) + 4 - k * 22, 4 + 6 * k, '#3a3430', 0.32 * sin(PI * k) * hot * fo); } }
} });
X.kind('c3hg_loot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 길 따라 쏟아지는 금화와 돌과자: 오토바이가 지나간 자리부터 차례로 떨어져 두 번 튀고 땅에 남는다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, fo = u01((p.dur - t) / 0.6), x1 = tx(p.x1), y1 = tx(p.y1), n = V.lite ? 7 : 13, i, k, d, fall, b, cx, cy, w, coin, r;
  for (i = 0; i < n; i++) { k = (i + 0.6) / n; d = t - p.wait - p.run * k - 0.12 - 0.1 * hs(i, 1); if (d < 0) continue; coin = i % 3 !== 1; fall = u01(d / 0.32);
    b = d > 0.32 ? Math.abs(sin((d - 0.32) * 8.5)) * 11 * Math.max(0, 1 - (d - 0.32) / 0.75) : 0; cx = x + (x1 - x) * k + (hs(i, 2) - 0.5) * 16 + (d > 0.32 ? (hs(i, 3) - 0.5) * 10 * u01((d - 0.32) / 0.75) : 0); cy = y + (y1 - y) * k + 6 + (hs(i, 4) - 0.5) * 12 - 46 * (1 - fall * fall) - b;
    if (d > 0.3) G.shadow(g, cx, cy + b + 2.4, 4, 0.3 * fo);
    g.save(); g.globalAlpha *= fo;
    if (coin) { w = d < 1.07 ? 3.4 * Math.abs(cos(d * 13 + i)) : 3.4; g.fillStyle = '#6a4a0a'; g.beginPath(); g.ellipse(cx, cy, w + 0.9, d < 1.07 ? 4.2 : 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = HG.gold; g.beginPath(); g.ellipse(cx, cy, Math.max(0.5, w), d < 1.07 ? 3.3 : 1.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#fff2b0'; g.beginPath(); g.ellipse(cx - w * 0.3, cy - 0.8, Math.max(0.3, w * 0.4), d < 1.07 ? 1.2 : 0.6, 0, 0, PI * 2); g.fill(); }
    else { r = 4.4; g.translate(cx, cy); g.rotate(d < 1.07 ? d * 9 + i : i); g.scale(1, d < 1.07 ? 1 : 0.62); g.fillStyle = '#2a1608'; g.beginPath(); g.arc(0, 0, r + 0.9, 0, PI * 2); g.fill(); g.fillStyle = '#9a6a3a'; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.fill(); g.fillStyle = '#c89a5e'; g.beginPath(); g.arc(-1, -1.2, r * 0.55, 0, PI * 2); g.fill(); g.fillStyle = '#3a2010'; [[1.6, 0.8], [-1.8, 1.4], [0.2, -2]].forEach(function (o) { g.beginPath(); g.arc(o[0], o[1], 0.8, 0, PI * 2); g.fill(); }); }
    g.restore();
    if (d > 0.3 && d < 0.5) { G.flare(g, cx, cy, (coin ? 7 : 4) * (1 - (d - 0.3) / 0.2), coin ? '#ffffff' : '#d8c8a0', 1 - (d - 0.3) / 0.2, i); if (!V.lite && !coin) G.sparks(g, cx, cy + 3, (d - 0.3) / 0.2, i, '#a8946e', { n: 3, r: 9, up: 0.8, len: 2.4, w: 1.1 }); }
    if (coin && d > 1.1 && !V.lite) G.flare(g, cx - 1, cy - 1, 2.6 * Math.max(0, sin(time * 5 + i * 2)), '#ffffff', 0.8 * fo, i);      // 땅에 남아 이따금 반짝인다
  }
} });
X.kind('hg_coins', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떨어져 튀는 금화 (한 조각이 모두 그린다): 어두운 테 · 금빛 · 반짝임
  var G = K.G, Q = p.Q, j, i, t = f * p.dur, a = u01((p.dur - t) / 0.3); if (!G || p.track.cancel) return;
  for (j = 0; j < Q.length; j++) for (i = 0; i < 3; i++) { var d = t - i * 0.1 - j * 0.04; if (d < 0) continue; var fall = u01(d / 0.3), b = d > 0.3 ? Math.abs(sin((d - 0.3) * 9)) * 9 * Math.max(0, 1 - (d - 0.3) / 0.7) : 0, cx = Q[j][0] * 16 + 8 + (i - 1) * 7 + (d > 0.3 ? (i - 1) * (d - 0.3) * 6 : 0), cy = Q[j][1] * 16 + 8 - 38 * (1 - fall * fall) + 4 - b, w = 3.2 * Math.abs(cos(d * 14 + i));
    g.save(); g.globalAlpha *= a; g.fillStyle = '#6a4a0a'; g.beginPath(); g.ellipse(cx, cy, w + 0.9, 4.1, 0, 0, PI * 2); g.fill(); g.fillStyle = HG.gold; g.beginPath(); g.ellipse(cx, cy, Math.max(0.5, w), 3.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#fff2b0'; g.beginPath(); g.ellipse(cx - w * 0.3, cy - 1, Math.max(0.3, w * 0.4), 1.2, 0, 0, PI * 2); g.fill(); g.restore();
    if (d > 0.28 && d < 0.5) G.flare(g, cx, cy, 6 * (1 - (d - 0.28) / 0.22), '#ffffff', 1 - (d - 0.28) / 0.22, i); }
} });
X.kind('hg_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 들이받힌 자리들 (한 조각이 모두 그린다)
  var G = K.G, Q = p.Q, j; if (!G || p.track.cancel) return; for (j = 0; j < Q.length; j++) { var px = Q[j][0] * 16 + 8, py = Q[j][1] * 16 + 2; G.slash(g, px, py - 2, j * 1.4 + 0.5, 14, f, p.big ? HG.pk : HG.y, { arc: 2.4, w: 0.3, dir: j % 2 ? 1 : -1 }); G.ring(g, px, py + 8, 4 + 16 * out(f), p.big ? HG.pk : HG.y, (1 - f) * (1 - f), { w: 2 }); if (!V.lite) { G.debris(g, px, py + 8, f, j + 4, '#6a5a44', { n: 4, r: 18, h: 12, s: 2.2 }); } }
} });
// 끝: 엔진이 펑 하고 불을 뿜는다 (각성은 펼친 분홍 우산 위로 불꽃놀이 셋이 차례로 터지고 반짝이가 내려앉는다)
X.kind('hg_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, i, e, bx, by, C = [HG.pk, '#ffffff', HG.gold];
  if (!p.big) { e = u01(t / 0.5); if (t < 0.1) G.glow(g, x, y - 4, 54, '#ffffff', (1 - t / 0.1) * 0.7); c3Dome(g, x - p.dir * 14, y - 2, 30 * G.back(e / 0.4), 1 - e, ['#fff2b0', HG.o, '#ff4a1c']); G.ring(g, x, y + 6, 10 + 74 * G.out(e), HG.o, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 }); if (e < 1) for (i = -2; i <= 2; i++) G.streak(g, x - p.dir * 16, y - 1, x - p.dir * (16 + 46 * G.out(e)), y - 1 + i * 9 * G.out(e), 3 * (1 - e), i % 2 ? HG.y : HG.o, 1 - e); if (!V.lite && e < 1) G.sparks(g, x - p.dir * 14, y - 2, e, 7, HG.y, { n: 14, r: 52, up: 0.6, len: 7 });
    e = u01(t / p.dur); for (i = 0; i < (V.lite ? 2 : 4); i++) G.dust(g, x - p.dir * (20 + i * 9 + 14 * e), y + 2 - i * 5 - 16 * e, u01(e * 1.2 + i * 0.1), i + 3, 0.24 * (1 - e), 0, ['#4a4440', '#8a8480', '#c8c4c0']); return; }      // 펑 하고 뒤로 뿜는 불과 오래 남는 매연
  for (i = 0; i < 3; i++) { e = u01((t - i * 0.14) / 0.7); if (e <= 0 || e >= 1) continue; bx = x + (i - 1) * 26 + p.dir * 6; by = y - 44 - (i % 2) * 14;
    if (e < 0.12) { G.streak(g, x + p.dir * 18, y - 30, bx, by, 1.4, C[i], 1 - e / 0.12); continue; }
    G.glow(g, bx, by, 24 * (1 - e) + 6, C[i], (1 - e) * 0.8); G.flare(g, bx, by, 14 * (1 - e) + 2, '#ffffff', 1 - e, i); G.ring(g, bx, by, 6 + 30 * G.out(e), C[i], (1 - e) * (1 - e), { w: 2, sq: 1 });
    G.sparks(g, bx, by, e, 11 + i * 7, C[i], { n: V.lite ? 10 : 22, r: 40, up: 0, grav: 26, len: 7, w: 1.4 }); G.sparks(g, bx, by, e, 31 + i * 5, '#ffffff', { n: V.lite ? 5 : 10, r: 26, up: 0, grav: 20, len: 5 }); }
  if (t > 0.3 && !V.lite) G.drift(g, x, y + 6, 100, 70, tm, 9, [HG.pk, '#ffe0f0', HG.gold], 16, u01((t - 0.3) * 3) * u01((p.dur - t) / 0.8), { s: 1.6, fall: 0.3, sway: 5 });
} });
// 커다란 우산 (한 번 구워 둔다 · 살이 모이는 가운데가 원점): 위가 둥근 여덟 폭. 각성은 분홍, 기본은 별 박힌 밤하늘 빛깔
function hgUmb(pk) {
  return bake('hg_umb' + pk, 230, 210, 115, 104, function (q) { var i, R = 104, n = 8, gr, ink = pk ? '#7a1a4a' : '#141a3a'; q.save(); q.fillStyle = '#3a2010'; q.fillRect(-4, -20, 8, 108); q.fillStyle = '#b87840'; q.fillRect(-2.4, -20, 4.8, 107); q.strokeStyle = '#3a2010'; q.lineWidth = 8.6; q.beginPath(); q.arc(12, 86, 12, PI, 0.1, true); q.stroke(); q.strokeStyle = '#b87840'; q.lineWidth = 5; q.stroke(); q.restore(); function X1(i) { return -R * cos(i / n * PI); } for (i = 0; i < n; i++) { var a = X1(i), b = X1(i + 1), m = (a + b) / 2; function pan(k) { q.beginPath(); q.moveTo(0, -R * 0.92 - k); q.quadraticCurveTo(a * 1.02 - (a < 0 ? k : 0), -R * 0.72 - k, a - (i ? 0 : k), 0); q.quadraticCurveTo(m, -13 + k, b + (i === n - 1 ? k : 0), 0); q.quadraticCurveTo(b * 1.02 + (b > 0 ? k : 0), -R * 0.72 - k, 0, -R * 0.92 - k); q.closePath(); } q.fillStyle = ink; pan(2); q.fill(); gr = q.createLinearGradient(-60, -90, 50, 0); if (pk) { gr.addColorStop(0, i % 2 ? '#ffe0f0' : '#ffb0d8'); gr.addColorStop(1, i % 2 ? '#ff7ab8' : '#e8488e'); } else { gr.addColorStop(0, i % 2 ? '#6a7ad8' : '#4a58b0'); gr.addColorStop(1, i % 2 ? '#2a3478' : '#1a2258'); } q.fillStyle = gr; pan(0); q.fill(); q.strokeStyle = ink; q.lineWidth = 1.4; q.stroke(); } if (!pk) for (i = 0; i < 26; i++) { var x0 = (hs(i, 1) - 0.5) * 170, yy = -12 - 70 * hs(i, 2) * (1 - Math.abs(x0) / 120); q.fillStyle = i % 3 ? '#ffe9a0' : '#ffffff'; var z = 1.2 + 2.6 * hs(i, 3); q.beginPath(); for (var j = 0; j < 10; j++) { var an = j / 10 * PI * 2 - PI / 2, rr = j % 2 ? z * 0.45 : z; q.lineTo(x0 + cos(an) * rr, yy + sin(an) * rr); } q.fill(); } q.strokeStyle = '#ffffff'; q.globalAlpha = 0.7; q.lineWidth = 3; q.beginPath(); q.arc(0, 2, R * 0.86, PI * 1.12, PI * 1.38); q.stroke(); q.globalAlpha = 1; q.fillStyle = ink; q.beginPath(); q.arc(0, -R * 0.94, 5, 0, PI * 2); q.fill(); q.fillStyle = '#ffd05a'; q.beginPath(); q.arc(0, -R * 0.94, 3.4, 0, PI * 2); q.fill(); });
}
function hgSky(b) {      // 우산 아래 바닥에 비친 별밭 (한 번 구워 둔다): 짙은 밤빛 원, 우산살 무늬, 물결 진 가장자리, 별
  return bake('hg_sky' + b, 156, 100, 78, 50, function (q) { var i, a, N = 10, gr; q.scale(1, 0.62); function rim(R) { q.beginPath(); for (i = 0; i < N; i++) { a = i / N * PI * 2; var a2 = (i + 1) / N * PI * 2, m = (a + a2) / 2; if (!i) q.moveTo(cos(a) * R, sin(a) * R); q.quadraticCurveTo(cos(m) * R * 0.9, sin(m) * R * 0.9, cos(a2) * R, sin(a2) * R); } q.closePath(); } gr = q.createRadialGradient(0, 0, 8, 0, 0, 74); if (b) { gr.addColorStop(0, '#ff9cc8'); gr.addColorStop(0.6, '#c43a80'); gr.addColorStop(1, '#5a1038'); } else { gr.addColorStop(0, '#5a78e0'); gr.addColorStop(0.6, '#26348c'); gr.addColorStop(1, '#0c1240'); } q.globalAlpha = 0.86; q.fillStyle = gr; rim(74); q.fill(); q.globalAlpha = 1; q.strokeStyle = b ? '#ffd0e8' : '#a8c0ff'; q.lineWidth = 2.2; q.stroke(); q.globalAlpha = 0.45; q.lineWidth = 1.3; for (i = 0; i < N; i++) { a = i / N * PI * 2; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(a) * 73, sin(a) * 73); q.stroke(); } for (i = 0; i < 46; i++) { a = hs(i, 1) * PI * 2; var r = 66 * sqrt(hs(i, 2)), z = 0.7 + 1.9 * hs(i, 3) * hs(i, 4); q.globalAlpha = 0.5 + 0.5 * hs(i, 5); q.fillStyle = i % 3 ? '#ffffff' : '#ffe9a0'; q.beginPath(); q.arc(cos(a) * r, sin(a) * r, z, 0, PI * 2); q.fill(); } });
}
function hgShade() {      // 우산이 지나간 뒤: 젖어 누운 풀 위에 남은 우산살 그림자와 흩어진 과자
  return bake('hg_shade', 156, 104, 78, 52, function (q) { var i, a, N = 10; q.save(); q.scale(1, 0.62); q.fillStyle = 'rgba(8,26,20,.42)'; q.beginPath(); for (i = 0; i < N; i++) { a = i / N * PI * 2; var a2 = (i + 1) / N * PI * 2, m = (a + a2) / 2; if (!i) q.moveTo(cos(a) * 72, sin(a) * 72); q.quadraticCurveTo(cos(m) * 66, sin(m) * 66, cos(a2) * 72, sin(a2) * 72); } q.fill(); q.strokeStyle = 'rgba(4,14,12,.42)'; q.lineWidth = 2; for (i = 0; i < N; i++) { a = i / N * PI * 2; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(a) * 70, sin(a) * 70); q.stroke(); } q.restore(); for (i = 0; i < 70; i++) { a = hs(i, 1) * PI * 2; var r = 72 * sqrt(hs(i, 2)), px = cos(a) * r, py = sin(a) * r * 0.62; q.strokeStyle = ['#2a6a3a', '#5aa85a', '#123a24'][i % 3]; q.lineWidth = 1.2; q.beginPath(); q.moveTo(px, py); q.quadraticCurveTo(px + cos(a) * 3, py - 3, px + cos(a) * 7, py + sin(a) * 3 - 1); q.stroke(); } for (i = 0; i < 9; i++) { a = i * 0.7 + 0.3; r = 34 + 34 * hs(i, 7); px = cos(a) * r; py = sin(a) * r * 0.6; q.fillStyle = '#3a1e0a'; q.beginPath(); q.ellipse(px, py + 1, 6, 4.4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#d8984a'; q.beginPath(); q.ellipse(px, py, 5, 3.5, 0, 0, PI * 2); q.fill(); q.fillStyle = '#5a2e10'; for (var k = 0; k < 4; k++) q.fillRect(px - 3 + 5 * hs(i, k + 9), py - 2 + 3 * hs(i, k + 14), 1.3, 1.1); } });
}
X.kind('c3hg_umb', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), C = p.big ? ['#ff7ab8', '#ffd0e8'] : ['#6a8aff', '#ffe9a0'], i, e, a, op, by, fl, R = 64; y += 6;
  if (!p.up) { var k = V.calmN ? 1 : G.out(u01((t - 0.2) / 0.5)); if (k <= 0) return; G.soft(g, x, y, R * 1.6, '#0a1420', 0.5 * al * k, 0.62); var wet = V.calmN ? 0.999 : u01((t - 1.45) / 0.6); put(g, hgShade(), x, y, 1, 1, al * wet); al *= 1 - wet; put(g, hgSky(p.big ? 1 : 0), x, y, k, k, al); for (i = 0; i < 3; i++) G.ring(g, x, y, R * k * (1.1 - i * 0.3) + 2 * sin(tm * 3 + i), C[i % 2], al * 0.75, { w: 2.4 - i * 0.5, sq: 0.62 }); for (i = 0; i < 24; i++) { a = i / 24 * PI * 2 + tm * 0.35 * (i % 2 ? 1 : -1); var r = R * k * (i % 2 ? 0.95 : 0.64); e = 0.5 + 0.5 * sin(tm * 5 + i * 1.7); G.flare(g, x + cos(a) * r, y + sin(a) * r * 0.62, 3 + 5 * e, i % 3 ? C[1] : '#ffffff', al * (0.5 + 0.5 * e), i); } G.glow(g, x, y, R * 1.2, C[0], al * 0.4, 0.62); if (!V.lite) G.embers(g, x, y, R * 2, 110, tm * 0.9, 8, C[1], 16, al); return; }      // 땅에 도는 별빛 자리
  if (V.calmN) return; op = G.back(u01((t - 0.28) / 0.3)); by = y - 44 - 16 * G.out(u01(t / 0.4)) - 250 * Math.pow(u01((t - 1.35) / 0.55), 2); fl = 1 - u01((t - 1.6) / 0.3); if (fl <= 0) return; G.glow(g, x, by - 40, 120, C[0], 0.5 * fl); g.save(); g.translate(x, by); g.rotate(0.08 * sin(t * 6)); put(g, hgUmb(p.big ? 1 : 0), 0, 0, 0.12 + 0.6 * op, 0.66, fl); g.restore();      // 접혔던 큰 우산이 확 펴졌다가 바람을 타고 날아오른다
  e = u01((t - 0.34) / 0.55); if (e > 0 && e < 1) { G.ring(g, x, by - 30, 20 + 120 * G.out(e), C[1], (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 1 }); for (i = 0; i < 14; i++) { a = i / 14 * PI * 2; G.streak(g, x + cos(a) * (70 + 20 * e), by - 36 + sin(a) * (62 + 20 * e), x + cos(a) * (80 + 110 * G.out(e)), by - 36 + sin(a) * (70 + 100 * G.out(e)), 4.4 * (1 - e) + 0.3, i % 2 ? C[0] : '#ffffff', 1 - e); } } for (i = 0; i < 18; i++) { e = (t * 0.7 + hs(i, 2)) % 1; if (op > 0.5) G.flare(g, x + (hs(i, 3) - 0.5) * 210, by - 10 + 120 * e, 7 * sin(PI * e), i % 3 ? C[1] : '#ffffff', fl * sin(PI * e), i); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('hagrid', big)], B = S.beats, L0 = S.len, WAIT = 0.12, RUN = B[0] - WAIT + 0.12;
  K.reg('hagrid', big, { motion: big ? '분홍 우산을 휘두르며 오토바이로 달리기' : '하늘을 나는 오토바이로 달리기',
    cast: function (c) { var a = c.hg = {}, o = { x: c.ux, y: c.uy, x1: c.ux + c.dx * L0, y1: c.uy + c.dy * L0, track: a, dir: c.dx >= 0 ? 1 : -1, big: big, wait: WAIT, run: RUN }; a.o = o;
      con(c); c.dim(B[0] + 1.4).sfx('charge'); if (!c.calm) c.pose('shake', WAIT + 0.1, 1.4); K.G.buzz(c, [30, 20, 30, 20, 60]);
      c.fx('hg_trail', Object.assign({ dur: B[0] + 2.6 }, o)); c.fx('c3hg_tracks', Object.assign({ dur: B[0] + 3.2 }, o)); if (!big) c.fx('c3hg_loot', Object.assign({ dur: B[0] + 3.0 }, o)); c.fx('hg_bike', Object.assign({ dur: B[0] + 0.95 }, o)); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '악!', s: c.dx < -0.05 ? -1 : 1, big: 1, dur: 0.6 }); },
    cancel: function (c) { if (c.hg) c.hg.cancel = true; },
    beat: function (c) {
      var a = c.hg || (c.hg = { cancel: true }), o = a.o, Q = [], A = [];
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [HG.br, HG.y, HG.dk], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.4 }); }, 6);
      c.who(true, function (x, y) { A.push([x, y]); }, 6);
      if (Q.length) c.fx('hg_hit', { x: Q[0][0], y: Q[0][1], track: a, Q: Q, big: big, dur: 0.5 });
      if (A.length) c.fx('hg_coins', { x: A[0][0], y: A[0][1], track: a, Q: A, dur: 1.4 });
      c.boom('slam').shake(big ? 0.36 : 0.28).stop(0.06).flash(big ? '#ffe0f0' : HG.y, 0.05); K.G.buzz(c, [80, 40, 150]); c.at(0.22, function (c2) { c2.sfx('coin').shake(0.1); });
      if (o) c.at(0.3, function (c2) { if (a.cancel) return; var ux2 = (o.x + o.x1) / 2, uy2 = (o.y + o.y1) / 2; c2.fx('c3hg_umb', { x: ux2, y: uy2, track: a, big: big, dur: 4.5 }); c2.fx('c3hg_umb', { x: ux2, y: uy2, L: 0, up: 1, track: a, big: big, dur: 1.9 }); c2.at(0.3, function (c3) { if (!a.cancel) c3.sfx('hf_pop').shake(0.18); }); if (big) c2.at(1.35, function (c3) { if (!a.cancel) { c3.fx('w3_prop', { x: ux2, y: uy2, track: a, key: 'p3_pumpkin', way: 'rise', z: 0.96, dy: 12, gy: 40, gl: '#ffa83a', gr: 110, hot: 0.05, em: '#ffe09a', dur: 3.1 }); c3.sfx('hf_pop').shake(0.2); } }); c2.fx('hg_fin', { x: o.x1, y: o.y1, track: a, dir: o.dir, big: big, dur: big ? 1.9 : 1.5 }); c2.boom(big ? 'emberPop' : 'boom').sfx('swoosh').shake(0.22).light(o.x1, o.y1, 36, big ? HG.pk : HG.o, 0.7, 0.4); K.G.buzz(c2, big ? [40, 60, 40, 60, 40] : [60, 30, 60]);
        if (big) [0.14, 0.28].forEach(function (d) { c2.at(d, function (c3) { if (!a.cancel) c3.boom('emberPop').shake(0.12); }); }); });
    } });
});

// ── 맥고나걸 (8.9.32 다시 그림): 지팡이에서 은빛 줄기가 날아가 꽂히면 바닥이 갈라지고, 틈에서 옅은 풀빛이 샌다. 돌가루 기둥과 돌조각이 솟으며 기사들이 일어선다
//   (기사는 소환수 그림). 먼지가 천천히 가라앉고 금이 식는다. 박자와 숫자는 그대로 ──
var MG = { s: '#d8e0e8', g: '#7ad8a8', d: '#3a3a44', st: '#a8a8b0' };
X.kind('mg_wand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 지팡이 끝에서 겨눈 자리로 휘어 날아가는 은빛 줄기
  var G = K.G; if (!G || p.track.cancel) return; var x0 = x + p.s * 9, y0 = y - 14, x1 = tx(p.qx), y1 = tx(p.qy), q = Math.pow(u01(f / 0.8), 1.6), q0 = Math.max(0, q - 0.3), bx = function (k) { return x0 + (x1 - x0) * k; }, by = function (k) { return y0 + (y1 - y0) * k - sin(PI * k) * 26; };
  G.flare(g, x0, y0, 6 + 3 * sin(time * 26), MG.s, 1 - f, time * 3); if (q < 1) { G.streak(g, bx(q0), by(q0), bx(q), by(q), 2.6, MG.g, 0.9); G.orb(g, bx(q), by(q), 3.4, MG.s, 1); } else G.glow(g, x1, y1, 30, '#ffffff', (1 - f) * 4);
  G.ring(g, x1, y1 + 4, 40 * (1.3 - 0.3 * q), MG.g, 0.3 + 0.4 * q, { w: 1.2 });
} });
X.kind('mg_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바닥: 갈라진 금과 틈의 빛
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = G.out(t / 0.25), fo = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.3) / 1.6), R = p.r;
  g.save(); g.globalAlpha *= fo; c3Scorch(g, x, y + 3, R * 1.3 * k, 0.8); if (!p.bk) p.bk = c3Crater(R, [MG.g, '#c8f0dc', '#ffffff'], 9); g.save(); g.translate(x, y + 3); g.scale(k, k); c3Cracks(g, p.bk, 0, 0, hot, tm); g.restore();
  if (hot > 0) G.glow(g, x, y + 3, R * 0.7, MG.g, 0.45 * hot, 0.7); G.ring(g, x, y + 3, R * (0.3 + 1.0 * G.out(t / 0.6)), MG.s, Math.max(0, 1 - t / 0.6), { w: 3 * Math.max(0, 1 - t / 0.6) + 0.8 });
  g.restore();
} });
X.kind('mg_up', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 솟는 돌가루 기둥과 돌조각 (기사가 일어서는 자리마다), 천천히 가라앉는 먼지
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, i, an, px, py, e = u01(t / 0.6), k;
  if (t < 0.12) G.glow(g, x, y - 4, 56, '#ffffff', (1 - t / 0.12) * 0.7);
  for (i = 0; i < p.n; i++) { an = i / p.n * PI * 2 + 0.5; px = x + cos(an) * 20; py = y + 4 + sin(an) * 12;
    if (t < 0.6) G.pillar(g, px, py, 7 * (1 - e * 0.6), 56 * G.back(t / 0.16), MG.g, (1 - e) * 0.7);
    if (!V.lite && e < 1) G.debris(g, px, py, e, i + 3, MG.st, { n: 5, r: 18, h: 26, s: 2.8, dark: '#2a2a32' });
    k = u01((t - 0.05 * i) / 1.6); if (k > 0 && k < 1) G.dust(g, px, py - 2 - 10 * k, k, i + 5, 0.32 * (1 - k), 0, ['#6a6a74', '#a8a8b0', '#e0e0e8']); }
  if (!V.lite && e < 1) G.sparks(g, x, y, e, 9, MG.s, { n: 12, r: 52, up: 0.9, len: 6 });
} });
// 돌검 한 자루 (한 번 구워 둔다 · 밑동이 원점, 날이 하늘로): 이끼 낀 회색 돌을 쪼아 만든 결
function mgSword(k) {
  return bake('mg_sword' + k, 46, 124, 23, 116, function (q) { var i, gr; function bl(m) { q.beginPath(); q.moveTo(-8 - m, 4); q.lineTo(-7.4 - m, -84); q.lineTo(0, -106 - m * 1.6); q.lineTo(7.4 + m, -84); q.lineTo(8 + m, 4); q.closePath(); } q.fillStyle = '#16201c'; bl(1.6); q.fill(); q.fillStyle = '#7c8488'; bl(0); q.fill(); q.fillStyle = '#c2cace'; q.beginPath(); q.moveTo(-8, 4); q.lineTo(-7.4, -84); q.lineTo(0, -106); q.lineTo(0, 4); q.fill(); q.fillStyle = '#eef3f4'; q.beginPath(); q.moveTo(-7.4, -84); q.lineTo(0, -106); q.lineTo(-3, -84); q.lineTo(-4, 4); q.lineTo(-8, 4); q.fill(); q.strokeStyle = '#4a5256'; q.lineWidth = 1; for (i = 0; i < 7; i++) { var yy = -8 - i * 12 - 6 * hs(i, k), s = i % 2 ? 1 : -1; q.beginPath(); q.moveTo(s * 7, yy); q.lineTo(s * 2.5, yy - 3); q.lineTo(s * 3.6, yy - 8); q.stroke(); } q.fillStyle = '#4e7a4a'; for (i = 0; i < 9; i++) { q.globalAlpha = 0.8; q.beginPath(); q.ellipse(-8 + 16 * hs(i, k + 2), -30 * hs(i, k + 4), 3 + 2 * hs(i, 6), 1.8, 0, 0, PI * 2); q.fill(); } });
}
function mgBoard(R) {      // 성의 돌바닥: 흑백 네모 돌이 깔리고 둘레는 깨져 나갔다
  return bake('mg_board' + R, R * 2.7, R * 1.9, R * 1.35, R * 0.9, function (q) { var i, j, N = 9, s = R * 0.235, sq = 0.62; for (i = -N; i <= N; i++) for (j = -N; j <= N; j++) { var cx = (i - j) * s * 0.72, cy = (i + j) * s * 0.72 * sq, d = sqrt(cx * cx + cy * cy / sq / sq) / R, h1 = hs(i * 13 + j, 3); if (d > 0.9 + 0.24 * h1) continue; var off = d > 0.82 ? 4 * hs(i * 7 + j, 5) : 0, k = s * 0.69, up = d > 0.82 ? 3 * h1 : 0; function dm(r, dy) { q.beginPath(); q.moveTo(cx, cy - r * sq + dy); q.lineTo(cx + r, cy + dy); q.lineTo(cx, cy + r * sq + dy); q.lineTo(cx - r, cy + dy); q.closePath(); } q.fillStyle = '#101614'; dm(k * 1.07, 3.5); q.fill(); q.fillStyle = (i + j + 40) % 2 ? '#59636a' : '#8c8f8a'; dm(k, 2.4 - up + off * 0.3); q.fill(); q.fillStyle = (i + j + 40) % 2 ? ['#39434a', '#424c54'][h1 > 0.5 ? 1 : 0] : ['#d2d6d0', '#c0c6c2'][h1 > 0.5 ? 1 : 0]; dm(k, -up); q.fill(); q.strokeStyle = (i + j + 40) % 2 ? '#6a767e' : '#ffffff'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(cx - k * 0.95, cy - up); q.lineTo(cx, cy - k * sq * 0.95 - up); q.lineTo(cx + k * 0.95, cy - up); q.stroke(); } });
}
X.kind('c3mg_court', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.4)), i, a, n = p.up ? 5 : 9, h, dn; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.7, '#0a120e', 0.5 * al, 0.62); g.save(); g.beginPath(); g.ellipse(x, y, R * 1.35 * k, R * 0.9 * k, 0, 0, PI * 2); g.clip(); put(g, mgBoard(R), x, y, 1, 1, al); g.restore(); if (k < 1) G.ring(g, x, y, R * 1.25 * k, MG.g, 1 - k, { w: 4, sq: 0.64 }); G.glow(g, x, y, R, MG.g, al * (0.12 + 0.3 * (1 - u01((t - 0.4) / 1.6))), 0.62); }
  for (i = 0; i < n; i++) { a = (p.up ? 0.12 : 1.06) * PI + (p.up ? 0.76 : 0.88) * PI * i / (n - 1); h = V.calmN ? 1 : G.back(u01((t - 0.1 - 0.05 * abs3(i - (n - 1) / 2)) / 0.24)); dn = G.io(u01((t - p.dur + 0.95 + hs(i, 3) * 0.2) / 0.5)); h *= (1 - dn) * (p.up ? 0.17 : 0.72 + 0.34 * abs3(sin(a))) * (0.85 + 0.3 * hs(i, 4)) * (p.big ? 1.12 : 1); if (h < 0.03) continue; var px = x + cos(a) * R * 1.02, py = y + sin(a) * R * 0.63 + 3; g.save(); g.beginPath(); g.rect(px - 60, py - 220, 120, 223); g.clip(); g.translate(px, py); g.rotate(cos(a) * 0.14); put(g, mgSword(i % 3), 0, 0, 0.72 + 0.3 * Math.min(1, h), h, 1); g.restore(); if (t > 0.1 && t < 0.9 && !V.lite) G.puff(g, px, py, u01((t - 0.15) / 0.7), i, '#b8bcb4', 0.6, { n: 4, r: 15, s: 7, flat: 1 }); }      // 바닥을 뚫고 솟아 둘레를 지키는 돌검
  if (p.up && !V.calmN) { a = u01(t / 0.55); G.ring(g, x, y, 14 + 105 * G.out(a), MG.s, (1 - a) * (1 - a), { w: 7 * (1 - a) + 1, sq: 0.62 }); if (!V.lite) G.debris(g, x, y, u01(t / 1.1), 11, '#9aa09c', { n: 14, r: R * 1.3, h: 74, s: 4.2, dark: '#1a2420' }); for (i = 0; i < 5; i++) { a = (t - 0.5 - i * 0.1) / 0.4; if (a > 0 && a < 1) G.flare(g, x + [-52, -28, 0, 28, 52][i], y - 78 - 14 * (i % 2), 22 * sin(PI * a), '#ffffff', sin(PI * a), i); } }      // 칼끝을 스치는 빛
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('mcgonagall', big)], B = S.beats;
  K.reg('mcgonagall', big, { motion: big ? '돌 기사 다섯을 일으켜 성을 지키기' : '바닥을 갈라 돌 기사 셋을 일으키기',
    cast: function (c) { var a = c.mg = {}; con(c); c.dim(B[0] + (big ? -0.3 : 1.0)).castPose(MG.s).sfx('shout').pose('back', B[0], 2); K.G.buzz(c, [14, 40, 14]); c.fx('mg_wand', { x: c.ux, y: c.uy, track: a, qx: c.cx, qy: c.cy, s: c.dx < -0.05 ? -1 : 1, d: 0.1, dur: B[0] - 0.08 }); },
    cancel: function (c) { if (c.mg) c.mg.cancel = true; },
    beat: function (c) { var a = c.mg || (c.mg = { cancel: true });
      c.fx('c3mg_court', { x: c.cx, y: c.cy, track: a, R: big ? 70 : 60, big: big, dur: 4.6 }); c.fx('c3mg_court', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, R: big ? 70 : 60, big: big, dur: 4.6 });
      c.fx('mg_rise', { x: c.cx, y: c.cy, track: a, r: 2.6 * 16, dur: 2.6 }); c.fx('mg_up', { x: c.cx, y: c.cy, track: a, n: big ? 5 : 3, dur: 1.9 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [MG.st, MG.s, MG.d], c.lite ? 3 : 6, { spd: 50, up: 50, life: 0.5, grav: 120 }); }, 8);
      if (big) { c.fx('p3_mg_march', { x: c.cx, y: c.cy, track: a, d: 0.35, dur: 4.2 }); [0.55, 0.7, 0.85, 1, 1.15].forEach(function (d) { c.at(d, function (c2) { if (!a.cancel) { c2.sfx('slam').shake(0.16); K.G.buzz(c2, 26); } }); }); }
      c.boom('quakeHit').sfx('slam').shake(big ? 0.4 : 0.32).stop(0.06).flash(MG.s, 0.06).light(c.cx, c.cy, 40, MG.g, 0.6, 0.45); K.G.buzz(c, [80, 40, 150]); c.at(0.3, function (c2) { c2.boom('quakeHit').shake(0.16); }); } });
});

// ── 벨라트릭스 (8.9.32 다시 그림): 깔깔 웃으며 쏜 붉은 저주 줄기가 적에서 적으로 튄다 (어두운 밑줄 · 붉은 몸 · 흰 심). 맞은 적의 몸에 붉은 잔번개가 남아 굳고,
//   거꾸로 훑는 둘째 줄기에 한꺼번에 터진다. 검붉은 김이 오른다. 박자와 숫자는 그대로 ──
var BL = { r: '#e8243a', p: '#ffd0d6', d: '#200408', g: '#7ad84a' };
X.kind('bl_curse', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var pts = p.pts.map(function (q, j) { return [tx(q[0]), tx(q[1]) - (j ? 8 : 13)]; }), n = pts.length, a = f < 0.55 ? 1 : (1 - f) / 0.45, h = Math.min(n - 1, f / 0.35 * (n - 1)), j = Math.floor(h), sd = V.calmN ? p.seed : p.seed + Math.floor(time * 18), i, k, A, B2, e;
  if (n < 2) return;
  for (i = 0; i < n - 1 && i <= j; i++) { A = pts[i]; B2 = pts[i + 1]; k = i < j ? 1 : h - j; if (k <= 0) continue; B2 = [A[0] + (B2[0] - A[0]) * k, A[1] + (B2[1] - A[1]) * k];
    g.save(); g.globalAlpha *= a * 0.6; g.strokeStyle = BL.d; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B2[0], B2[1]); g.stroke(); g.restore();
    G.bolt(g, A[0], A[1], B2[0], B2[1], BL.r, a, sd + i * 7, { jit: 6, segs: 7, w: 2.4, fork: V.lite ? 0 : 2 }); if (!V.lite) G.bolt(g, A[0], A[1], B2[0], B2[1], BL.p, a * 0.8, sd + i * 7 + 3, { jit: 10, segs: 8, w: 0.9, fork: 0 }); }
  for (i = 1; i < n && i <= j; i++) { e = u01((h - i) / 1.2 + (f - 0.35) * 2); if (e < 1) { G.hit(g, pts[i][0], pts[i][1], 14, e, BL.r, i + p.seed); if (!V.lite) G.sparks(g, pts[i][0], pts[i][1], e, i + 3, BL.p, { n: 5, r: 18, up: 0.4, len: 4 }); } }
  G.flare(g, pts[0][0], pts[0][1], 7, BL.p, a, time * 3);
} });
X.kind('bl_hold', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 굳은 적들 (한 조각이 모두 그린다): 몸을 죄는 붉은 잔번개. p.go 초에 터지고 검붉은 김이 오른다
  var G = K.G, Q = p.Q, t = f * p.dur, open = t >= p.go, e = u01((t - p.go) / 0.5), sd = V.calmN ? 2 : Math.floor(time * 16), j, i, q, an, k; if (!G || p.track.cancel) return;
  for (j = 0; j < Q.length; j++) { q = c3At(V, Q[j][2], Q[j][0], Q[j][1]); q[1] -= 8;
    if (!open) { G.glow(g, q[0], q[1], 12, BL.r, 0.35 + 0.15 * sin(time * 20 + j)); for (i = 0; i < (V.lite ? 1 : 3); i++) { an = hs(i + j * 3, sd) * PI * 2; G.bolt(g, q[0] + cos(an) * 9, q[1] + sin(an) * 9, q[0] + cos(an + 2.2) * 9, q[1] + sin(an + 2.2) * 9, i % 2 ? BL.p : BL.r, 0.8, sd * 5 + i + j, { jit: 3, segs: 4, w: 0.8, fork: 0 }); } continue; }
    if (e < 1) { c3Dome(g, q[0], q[1], 18 * G.back(e / 0.4), (1 - e) * 0.9, [BL.p, BL.r, '#6a0414']); G.ring(g, q[0], q[1] + 8, 6 + 26 * G.out(e), BL.r, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8 }); if (!V.lite) G.sparks(g, q[0], q[1], e, j + 11, BL.p, { n: 8, r: 28, up: 0.5, len: 5 }); }
    k = u01((t - p.go) / (p.dur - p.go)); for (i = 0; i < 2; i++) G.soft(g, q[0] + (i ? 5 : -4), q[1] - 6 - 20 * k - i * 5, 6 + 6 * k, i ? '#3a0a14' : (p.big ? '#2a3a14' : BL.d), 0.5 * (1 - k));
  }
} });
// 8.9.43 본보기와 나란히 놓고 다시: 저주가 첫 적의 발밑에서 붉은 금으로 땅을 기어 퍼지고, 굳은 적들을 붉은 번개 줄이 서로 묶는다.
//   둘째 줄기에 금마다 붉은 번개가 솟구치고, 그을린 땅에 달아오른 금과 낮게 깔리는 독 안개가 남는다
X.kind('c3bl_creep', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.track.cancel) return; var x = tx(p.lx), y = tx(p.ly) + 5, t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, k = G.out(u01(t / p.go)), open = t >= p.go, e = u01((t - p.go) / 0.45), fo = u01((p.dur - t) / 0.8), hot = open ? Math.max(0.12, 1 - (t - p.go) / 2.0) : 0.55 + 0.3 * sin(tm * 14), sd = V.calmN ? 3 : Math.floor(time * 14), i, an, r, q;
  if (!p.bk) p.bk = c3Crater(R, ['#101c5a', '#4a6aff', '#d8e4ff'], 13);
  g.save(); g.globalAlpha *= fo; c3Scorch(g, x, y, (R + 10) * (open ? 1 : k), open ? 0.95 : 0.6);
  g.save(); g.beginPath(); g.ellipse(x, y, (R + 8) * (open ? 1 : k) + 0.5, (R + 8) * 0.86 * (open ? 1 : k) + 0.5, 0, 0, PI * 2); g.clip(); c3Cracks(g, p.bk, x, y, hot, tm); g.restore();      // 기어 퍼지는 금: 둥근 가장자리까지만 드러난다
  if (!open) G.ring(g, x, y, (R + 8) * k, '#4a6aff', 0.7 * (1 - k * 0.5), { w: 1.6, sq: 0.86 });      // 퍼져 나가는 앞 가장자리
  G.glow(g, x, y, R * 0.7, '#4a6aff', 0.3 * hot, 0.7);
  g.restore();
  if (open && e < 1) {      // 금마다 솟구치는 푸른 번개
    for (i = 0; i < (V.lite ? 4 : 9); i++) { an = hs(i, 11) * PI * 2; r = R * (0.25 + 0.7 * hs(i, 12)); q = [x + cos(an) * r, y + sin(an) * r * 0.86]; G.bolt(g, q[0], q[1], q[0] + (hs(i, 13) - 0.5) * 14, q[1] - (30 + 40 * hs(i, 14)) * G.out(e * 1.6), '#4a6aff', 1 - e * e, sd + i * 5, { jit: 5, segs: 6, w: 2.2, fork: V.lite ? 0 : 1 }); G.glow(g, q[0], q[1], 8 * (1 - e), '#d8e4ff', 1 - e, 0.6); }
    G.ring(g, x, y, 10 + (R + 24) * G.out(e), '#4a6aff', (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.86 });
  }
  if (open && !V.lite) { G.embers(g, x, y + 6, R * 2, 40, tm, 9, '#4a6aff', 9, hot * fo);      // 남는 것: 불티와, 낮게 깔려 흐르는 독 안개
    for (i = 0; i < 6; i++) { q = (tm * 0.22 + i / 6) % 1; an = i * 1.05 + 0.4; G.soft(g, x + cos(an) * R * (0.3 + 0.55 * q), y + sin(an) * R * 0.7 * (0.3 + 0.55 * q) - 3, 9 + 7 * q, i % 2 ? '#1c2c5a' : '#101838', 0.4 * sin(PI * q) * fo * u01((t - p.go) * 2), 0.55); } }
} });
X.kind('c3bl_web', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 굳은 적들을 서로 묶고 땅의 금에서 몸으로 기어오르는 붉은 번개 줄 (한 조각이 모두 그린다)
  var G = K.G, Q = p.Q, n = Q.length; if (!G || p.track.cancel || !n) return; var a = G.env(f, 0.15, 0.12), sd = V.calmN ? 5 : Math.floor(time * 15), P = [], j, q, A, B2;
  for (j = 0; j < n; j++) { q = c3At(V, Q[j][2], Q[j][0], Q[j][1]); P.push([q[0], q[1] - 8]); }
  for (j = 0; j < n; j++) { A = P[j]; B2 = P[(j + 1) % n];
    if (n > 1 && (n > 2 || j === 0)) { g.save(); g.globalAlpha *= a * 0.5; g.strokeStyle = BL.d; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(A[0], A[1]); g.lineTo(B2[0], B2[1]); g.stroke(); g.restore(); G.bolt(g, A[0], A[1], B2[0], B2[1], j % 2 ? BL.p : BL.r, a * (0.6 + 0.4 * hs(j, sd)), sd * 3 + j, { jit: 5, segs: 6, w: 1.1, fork: 0 }); }
    G.bolt(g, A[0] + (hs(j, 2) - 0.5) * 16, A[1] + 20, A[0], A[1] + 2, BL.r, a * 0.9, sd * 7 + j, { jit: 3, segs: 4, w: 1, fork: 0 });      // 발밑의 금에서 몸으로
    G.ring(g, A[0], A[1] + 12, 9 + 2 * sin(time * 18 + j), BL.r, 0.55 * a, { w: 1.2, sq: 0.5, core: false });
  }
} });
// 저주의 가시 한 줄기 (한 번 구워 둔다 · 밑동이 원점, 위로 휜다): 검푸른 몸에 푸르게 빛나는 모서리, 곁가시 넷
function blThorn(k) {
  return bake('bl_thorn' + k, 54, 112, 27, 106, function (q) { var s = k ? 1 : -1, gr; function sp(x0, y0, x1, y1, bx, by, w) { var dx = x1 - x0, dy = y1 - y0, l = sqrt(dx * dx + dy * dy) || 1, nx = -dy / l * w, ny = dx / l * w; function p2(m) { q.beginPath(); q.moveTo(x0 - nx * m, y0 - ny * m); q.quadraticCurveTo(bx - nx * m * 0.7, by - ny * m * 0.7, x1, y1); q.quadraticCurveTo(bx + nx * m * 0.7, by + ny * m * 0.7, x0 + nx * m, y0 + ny * m); q.closePath(); } q.shadowColor = '#3a5aff'; q.shadowBlur = 9; q.fillStyle = '#4a6aff'; p2(1.24); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(x0 - w, y0, x0 + w, y0); gr.addColorStop(0, '#12204e'); gr.addColorStop(0.5, '#070c26'); gr.addColorStop(1, '#04061a'); q.fillStyle = gr; p2(0.94); q.fill(); q.strokeStyle = '#cfdcff'; q.globalAlpha = 0.8; q.lineWidth = 0.9; q.beginPath(); q.moveTo(x0 - nx * 0.5, y0 - ny * 0.5); q.quadraticCurveTo(bx - nx * 0.3, by - ny * 0.3, x1, y1); q.stroke(); q.globalAlpha = 1; }
    sp(-4 * s, -22, -20 * s, -44, -15 * s, -28, 3); sp(3 * s, -40, 19 * s, -60, 14 * s, -44, 2.8); sp(0, -60, -11 * s, -80, -9 * s, -66, 2.2); sp(0, 0, 9 * s, -102, -12 * s, -50, 8.5); });
}
function blRoot(hot) {      // 땅을 기는 가시덩굴: 가운데에서 소용돌이로 뻗는 여덟 줄기
  return bake('bl_root' + hot, 176, 116, 88, 58, function (q) { q.scale(1, 0.62); for (var m = 0; m < 8; m++) { var P = [], i, a0 = m / 8 * PI * 2, n = 16; for (i = 0; i <= n; i++) { var u = i / n, a = a0 + u * 1.5 + 0.16 * sin(u * 9 + m), r = 6 + 76 * u; P.push([cos(a) * r, sin(a) * r, a]); } (hot ? [['#3a5aff', 4, 0.13, 0], ['#3a5aff', 2.4, 0.22, 0], ['#3a5aff', 1.5, 0.9, 0], ['#d8e4ff', 0.5, 1, 0]] : [['#04061a90', 3.2, 1, 0], ['#3a0a16', 1.7, 1, 0], ['#3a4a9a', 0.6, 1, 0]]).forEach(function (L) { if (hot) { q.globalCompositeOperation = 'lighter'; } q.strokeStyle = q.fillStyle = L[0]; q.globalAlpha = L[2]; for (i = 1; i <= n; i++) { q.lineWidth = 3.4 * L[1] * (1 - i / n * 0.8); q.beginPath(); q.moveTo(P[i - 1][0], P[i - 1][1]); q.lineTo(P[i][0], P[i][1]); q.stroke(); if (i % 3 === 1) { var s = i % 2 ? 1 : -1, b = P[i][2] + (s > 0 ? 0.5 : PI - 0.5), z = 9 * (1 - i / n * 0.5) * Math.min(1, L[1]); q.beginPath(); q.moveTo(P[i - 1][0], P[i - 1][1]); q.lineTo(P[i][0] + cos(b) * z, P[i][1] + sin(b) * z); q.lineTo(P[i][0], P[i][1]); q.fill(); } } }); } });
}
X.kind('c3bl_thorn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.2) / 2.3), sc = p.big ? 1.08 : 0.94, i, a, n = p.up ? 6 : 11, h, k = V.calmN ? 1 : G.out(u01(t / 0.3)), R = 64 * sc, br = (t - 1.35) / 0.45; y += 6;
  if (!p.up) { G.soft(g, x, y, 104, '#04061a', 0.6 * al, 0.64); g.save(); g.beginPath(); g.ellipse(x, y, 92 * k * sc, 60 * k * sc, 0, 0, PI * 2); g.clip(); put(g, blRoot(0), x, y, sc, sc, al); put(g, blRoot(1), x, y, sc, sc, al * (0.2 + 0.8 * hot) * (0.82 + 0.18 * sin(tm * 9)), 1); g.restore(); G.glow(g, x, y, 76, '#4a6aff', al * (0.14 + 0.36 * hot), 0.62); }
  if (br < 1) for (i = 0; i < n; i++) { a = (p.up ? 0.1 : 1.08) * PI + (p.up ? 0.8 : 0.84) * PI * i / (n - 1); h = G.back(u01((t - 0.03 * hs(i, 4) - 0.02 * abs3(i - n / 2)) / 0.22)) * (p.up ? 0.34 : 0.72 + 0.5 * abs3(sin(a))) * (0.78 + 0.44 * hs(i, 6)) * sc * (V.calmN ? 1 : 1 + 0.02 * sin(tm * 24 + i)); if (h <= 0.02) continue; g.save(); g.translate(x + cos(a) * R, y + sin(a) * R * 0.62 + 3); g.rotate(cos(a) * 0.42); put(g, blThorn(i % 2), 0, 0, 0.55 + 0.45 * h, h, br > 0 ? 1 - br : 1); g.restore(); }      // 땅을 뚫고 솟은 가시 울타리
  if (p.up && !V.calmN) { a = u01(t / 0.5); G.ring(g, x, y, 14 + 105 * G.out(a), '#4a6aff', (1 - a) * (1 - a), { w: 7 * (1 - a) + 1, sq: 0.62 }); for (i = 0; i < 9; i++) { a = (t - 0.05 * i) / 0.3; if (a > 0 && a < 1) { h = i / 9 * PI * 2; G.bolt(g, x, y - 16, x + cos(h) * 92, y - 30 + sin(h) * 74, '#4a6aff', 1 - a, i * 3 + Math.floor(a * 4), { jit: 15, segs: 8, w: 2.6 * (1 - a) + 0.6, fork: 3 }); } } if (br > 0 && br < 1.6 && !V.lite) G.debris(g, x, y - 24, br / 1.6, 4, '#5a7aff', { n: 16, r: 90, h: 34, s: 4, dark: '#060a24' }); if (!V.lite) G.embers(g, x, y, 150, 110, tm * 1.1, 6, '#8aa4ff', 13, al); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('bellatrix', big)], B = S.beats;
  K.reg('bellatrix', big, { motion: big ? '깔깔 웃으며 저주를 넷에 튀기기' : '붉은 저주 줄기를 셋에 튀기고 거꾸로 훑기',
    cast: function (c) { var a = c.bl = {}; con(c); c.dim(B[1] + (big ? -0.3 : 1.0)).castPose(BL.r).sfx('curse'); c._p = null; if (!c.calm) c.pose('shake', B[0], 1.2); K.G.buzz(c, [10, 30, 10, 30, 10, 30, 10]);
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '깔깔깔!', s: c.dx < -0.05 ? -1 : 1, c: ['#200408', '#ffe8ea', '#a01020'], dur: 0.8 }); c.ring(c.ux, c.uy + 0.3, 24, BL.r, { dur: 0.45 }); },
    cancel: function (c) { if (c.bl) c.bl.cancel = true; },
    chain: function (c, a0, b) { if (c.blp) { if (c.i) c.blp.pts.splice(1, 0, b); else c.blp.pts.push(b); } if (c.blh) c.blh.Q.push([b[0], b[1], null]); },      // 튀어 간 적도 줄기와 굳는 자리에 넣는다
    beat: function (c, i, L) {
      var a = c.bl || (c.bl = { cancel: true }), pts = [[c.ux, c.uy]], Q = []; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) { pts.push(q); Q.push([q[0], q[1], id]); } });
      c.blp = c.fx('bl_curse', { x: c.ux, y: c.uy, track: a, pts: pts, seed: 3 + i * 5, dur: 0.6 });
      if (!i) c.blh = Q.length ? c.fx('bl_hold', { x: Q[0][0], y: Q[0][1], track: a, Q: Q, go: B[1] - B[0], big: big, dur: B[1] - B[0] + 1.3, d: 0.1 }) : null;
      if (!i && Q.length) { c.fx('c3bl_creep', { x: Q[0][0], y: Q[0][1], track: a, lx: Q[0][0], ly: Q[0][1], R: big ? 52 : 44, go: B[1] - B[0], dur: B[1] - B[0] + 3.0, d: 0.06 }); c.fx('c3bl_web', { x: Q[0][0], y: Q[0][1], track: a, Q: Q, dur: B[1] - B[0] + 0.1, d: 0.12 }); }
      c.hits(function (x, y) { c.burst(x, y - 0.3, [BL.r, BL.p, BL.d], c.lite ? 2 : 4, { spd: 40, up: 30, life: 0.4 }); }, 6);
      c.sfx(i ? 'poison' : 'curse').boom(i ? 'dark' : 'zap').shake(i ? 0.3 : 0.16).stop(i ? 0.06 : 0.02).lunge(); K.G.buzz(c, i ? [80, 40, 150] : [40, 20, 40]); if (i) { c.flash(BL.p, 0.06).light(c.cx, c.cy, 40, BL.r, 0.7, 0.4); var nq = Q.length || 1, mx = 0, my = 0; c.hits(function (x, y) { mx += x; my += y; nq = 0; }, 1); if (nq) { mx = c.cx; my = c.cy; } if (big) c.fx('p3_bl_smoke', { x: mx, y: my, track: a, d: 1.1, dur: 3.3 }); c.fx('c3bl_thorn', { x: mx, y: my, track: a, big: big, dur: 4.4 }); c.fx('c3bl_thorn', { x: mx, y: my, L: 1, up: 1, track: a, big: big, dur: 2.2 }); c.at(1.35, function (c2) { if (!a.cancel) c2.sfx('iceBreak').shake(0.14); }); }
    } });
});

// ── 트랭크스 (8.9.34 다시 그림): 칼을 뽑는 반짝임 → 달리며 세 번, 박자마다 방향이 다른 큰 보랏빛 초승달 (땅에 긴 칼금이 남아 빛난다) → 줄 끝에서 돌아서 한 손에 노란 빛을 모으고
//   → 쏘면 칼금 셋이 차례로 터지며 가운데에서 큰 빛의 반구와 빛기둥 → 구덩이가 빛나다 식고 연기가 오른다.
//   각성은 두 손을 휘저어 만든 불덩이가 세 번 구르며 길을 태우고, 그 불길 속을 달려 큰 금빛 초승달 하나로 가르면 불기둥이 솟는다. 박자와 숫자는 그대로 ──
var TR = { v: '#8a6aff', l: '#d8ccff', y: '#ffe86a', o: '#ff7a2a', r: '#ff4a1c', w: '#ffffff' };
var TR_A = [0.95, -2.2, 0.1];      // 세 베기의 방향 (서로 크게 엇갈린다)
function trAt(p, k) { return [p.ca * k * 16, p.sa * k * 16]; }      // 길 위의 자리 (칸 → 픽셀)
// 여는 장면: 칼을 뽑는 반짝임과 발밑의 고리 (각성은 두 손이 빠르게 오가는 빛)
X.kind('tr_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var a = G.env(f, 0.1, 0.3), k = G.out(f / 0.6), i, an;
  G.pool(g, x, y + 4, 22, p.big ? TR.o : TR.v, 0.55 * a); G.ring(g, x, y + 6, 6 + 30 * k, p.big ? TR.o : TR.v, (1 - k) * 0.9, { w: 2.4 * (1 - k) + 0.6 });
  if (p.big) { for (i = 0; i < 5; i++) { an = i * 1.9 + f * 14; G.flare(g, x + p.s * (7 + 5 * cos(an)), y - 12 + 6 * sin(an * 1.3), 4 + 3 * ((f * 6 + i / 5) % 1), i % 2 ? TR.y : TR.o, a * (1 - (f * 6 + i / 5) % 1), an); } G.orb(g, x + p.s * 10, y - 12, 2 + 6 * k, TR.o, a); }
  else { G.blade(g, x - p.s * 6, y - 4, p.s > 0 ? -1.1 - 0.5 * (1 - k) : PI + 1.1 + 0.5 * (1 - k), 8 + 14 * k, 1.5, '#dfe6f4', { hilt: '#3a3048', guard: '#c8a84a', glint: a }); G.streak(g, x - p.s * 4, y - 6, x + p.s * 10 * k, y - 26 * k, 1, TR.l, a * 0.8); }
  if (!V.lite) G.sparks(g, x, y - 10, f, 3, TR.w, { n: 5, r: 16, up: 0.5, len: 4 });
} });
// 한 번 베기: 큰 초승달 (바깥 보랏빛 · 속 흰빛), 칼끝의 빛, 불티
X.kind('tr_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var C = p.col || TR.v;
  G.slash(g, x, y - 8, p.a, p.R, f, C, { arc: 3.0, w: 0.36, dir: p.dir, stay: 0.5, tail: 0.3, lag: 0.2 }); G.slash(g, x, y - 8, p.a, p.R * 0.8, f, p.col ? TR.w : TR.l, { arc: 2.6, w: 0.22, dir: p.dir, stay: 0.5, tail: 0.3, lag: 0.2 });
  if (f < 0.18) G.glow(g, x, y - 8, p.R * 0.8, TR.w, (1 - f / 0.18) * 0.5);
  if (!V.lite) { G.sparks(g, x, y - 8, f, p.i + 3, TR.w, { n: p.R > 44 ? 16 : 9, r: p.R * 1.2, up: 0.4, len: 7 }); G.lines(g, x, y - 8, p.R * 0.5, p.R * (0.9 + 0.5 * f), 7, p.i + 2, C, (1 - f) * 0.5); }
} });
// 달리는 자취
X.kind('tr_dash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var q = G.out(u01(f / 0.7)), q0 = Math.max(0, q - 0.5), a = 1 - u01((f - 0.6) / 0.4), e = trAt(p, 4), C = p.col || TR.v, i;
  for (i = -1; i <= 1; i++) G.streak(g, x + e[0] * q0 - p.sa * i * 5, y - 8 + e[1] * q0 + p.ca * i * 5, x + e[0] * q - p.sa * i * 5, y - 8 + e[1] * q + p.ca * i * 5, i ? 1.2 : 5, i ? TR.w : C, a * (i ? 0.7 : 1));
  G.flare(g, x + e[0] * q, y - 10 + e[1] * q, 10, TR.w, a, time * 4);
} });
// 바닥: 길 위의 긴 칼금 셋 (각성은 타는 불길). 모으는 동안 달아오르고, 끝에 차례로 터진 뒤 가운데의 구덩이가 빛나다 식는다
X.kind('tr_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, now = V.gclk, fo = u01((p.dur - t) / 0.9), end = a.end != null, ue = end ? now - a.end : -1, hot = a.g != null ? u01((now - a.g) / 0.35) : 0, i, q, an, age, e, m = trAt(p, 2.1), cool = end ? 1 - u01(ue / 2.0) : 0, L;
  g.save(); g.globalAlpha *= fo;
  if (a.n) c3Scorch(g, x + m[0], y + m[1] + 4, 60 * (end ? 1.2 : 1), 0.55 * u01((now - a.at[0]) * 6));
  for (i = 0; i < Math.min(3, a.n); i++) { q = trAt(p, 1 + i * 1.1); age = now - a.at[i]; an = TR_A[i] + Math.atan2(p.sa, p.ca) + PI / 2; L = 26 * G.out(age / 0.12);
    if (p.big) { if (ue < 1.6) G.fire(g, x + q[0], y + q[1] + 6, 24 + 8 * hot, (30 + 10 * hs(i, 3)) * (1 + 0.5 * hot), tm * 1.4, i + 2, 0.95 * u01(age * 6) * (1 - u01((ue - 0.6) / 1.0)), [TR.r, TR.o, TR.y]); G.soft(g, x + q[0], y + q[1] + 5, 16, '#070403', 0.75, 0.55); continue; }
    g.save(); g.strokeStyle = '#070403'; g.lineWidth = 3; g.lineCap = 'round'; g.globalAlpha *= 0.7 * (end ? cool : 1); g.beginPath(); g.moveTo(x + q[0] - cos(an) * L, y + q[1] + 5 - sin(an) * L * 0.55); g.lineTo(x + q[0] + cos(an) * L, y + q[1] + 5 + sin(an) * L * 0.55); g.stroke(); g.restore();
    if (ue < 0.3) { G.streak(g, x + q[0], y + q[1] + 5, x + q[0] + cos(an) * L, y + q[1] + 5 + sin(an) * L * 0.55, 1.6 + 1.8 * hot, hot > 0.5 ? TR.y : TR.v, 0.6 + 0.4 * hot); G.streak(g, x + q[0], y + q[1] + 5, x + q[0] - cos(an) * L, y + q[1] + 5 - sin(an) * L * 0.55, 1.6 + 1.8 * hot, hot > 0.5 ? TR.y : TR.v, 0.6 + 0.4 * hot); }
    e = u01((ue - (2 - i) * 0.06) / 0.45); if (ue >= 0 && e > 0 && e < 1) { c3Dome(g, x + q[0], y + q[1] - 6, 22 * G.back(e / 0.45), (1 - e) * 0.95, [TR.w, TR.y, TR.o]); if (!V.lite) G.sparks(g, x + q[0], y + q[1] - 4, e, i + 9, TR.w, { n: 7, r: 30, up: 0.7, len: 6 }); }
  }
  if (end) { G.soft(g, x + m[0], y + m[1] + 4, 30, '#050302', 0.8, 0.7); if (!p.bk) p.bk = c3Crater(50, p.big ? [TR.r, TR.o, TR.y] : [TR.o, TR.y, TR.w], 10); c3Cracks(g, p.bk, x + m[0], y + m[1] + 3, cool, tm);
    if (cool > 0) { G.glow(g, x + m[0], y + m[1] + 4, 26, TR.o, 0.5 * cool, 0.7); if (!V.lite) G.embers(g, x + m[0], y + m[1] + 12, 90, 46, tm, 21, p.big ? TR.o : TR.y, 10, cool * 0.9); } }
  g.restore();
  if (ue > 0.25 && !V.lite) for (i = 0; i < 3; i++) { e = u01((ue - 0.25 - i * 0.1) / 1.5); q = trAt(p, 1.2 + i * 0.9); if (e > 0 && e < 1) G.dust(g, x + q[0], y + q[1] - 4 - 14 * e, e, i + 2, 0.32 * (1 - e) * fo, 0, ['#3a3430', '#6e6660', '#b0a8a0']); }
} });
// 모으기: 줄 끝에서 돌아서 한 손에 노란 빛을 모은다 (각성은 칼날에 금빛이 오른다)
X.kind('tr_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var tm = V.calmN ? 0 : time, q = G.io(f), R = 2 + 8 * q, hx = x, hy = y - 12, i, an, k;
  for (i = 0; i < (V.lite ? 5 : 11); i++) { an = hs(i, 6) * PI * 2; k = (f * (1.6 + hs(i, 7)) + hs(i, 8)) % 1; G.streak(g, hx + cos(an) * (R + 14 + 34 * (1 - k)), hy + sin(an) * (R + 14 + 34 * (1 - k)), hx + cos(an) * (R + 4 + 34 * (1 - k)), hy + sin(an) * (R + 4 + 34 * (1 - k)), 0.9, i % 3 ? TR.y : TR.w, 0.9 * sin(PI * k)); }
  G.ring(g, hx, hy, 30 * (1 - q) + R + 2, TR.y, 0.3 + 0.5 * q, { w: 1.2 + q, sq: 1 }); G.pool(g, x, y + 4, 20 + 8 * q, TR.y, 0.5);
  if (p.big) G.blade(g, x - p.s * 4, y - 6, p.s > 0 ? -0.5 : PI + 0.5, 24, 1.8, TR.y, { hilt: '#3a3048', guard: '#c8a84a', glint: q });
  G.orb(g, hx + (p.big ? p.s * 14 : 0), hy - (p.big ? 8 : 0), R * (1 + 0.07 * sin(tm * 40)), TR.y, 1); if (f > 0.8) G.flare(g, hx, hy, R + 30 * (f - 0.8), TR.w, (f - 0.8) * 5, 0.3);
} });
// 끝내기: 날아간 기탄이 가운데에서 터진다. 흰 섬광 → 큰 빛의 반구 → 화면 위로 서는 빛기둥, 고리 둘, 돌과 불티 (각성은 길을 따라 솟는 불기둥)
X.kind('tr_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, m = trAt(p, 2.1), cx = x + m[0], cy = y + m[1], e0 = trAt(p, 4), fly = 0.09, h = t - fly, e, k, top = Math.max(110, cy - V.cam.y + 20), C = p.big ? [TR.y, TR.o, TR.r] : [TR.w, TR.y, TR.o], i, q;
  if (h < 0) { if (!p.big) { k = t / fly; G.streak(g, x + e0[0], y + e0[1] - 10, x + e0[0] + (m[0] - e0[0]) * k, y - 10 + e0[1] + (m[1] - e0[1]) * k, 5, TR.y, 1); G.orb(g, x + e0[0] + (m[0] - e0[0]) * k, y - 10 + e0[1] + (m[1] - e0[1]) * k, 7, TR.y, 1); } return; }
  e = u01(h / 0.6);
  if (h < 0.14) G.glow(g, cx, cy - 6, 70 + 50 * h, '#ffffff', (1 - h / 0.14) * 0.85);
  if (p.big) { for (i = 0; i < 4; i++) { q = trAt(p, 0.6 + i * 1.05); if (h < 0.9) G.pillar(g, x + q[0], y + q[1] + 5, (9 + 3 * (i % 2)) * (1 - u01(h / 0.9) * 0.6), top * (0.55 + 0.45 * hs(i, 2)) * G.back(u01((h - i * 0.03) / 0.16)), i % 2 ? TR.o : TR.r, (1 - u01((h - 0.35) / 0.55)) * 0.85); } }
  else if (h < 0.8) G.pillar(g, cx, cy + 5, 7 + 14 * (1 - u01(h / 0.8)), top * G.back(h / 0.16), TR.y, (1 - u01((h - 0.3) / 0.5)) * 0.9);
  c3Dome(g, cx, cy - 5, (p.big ? 50 : 58) * G.back(h / 0.24), 1 - u01((h - 0.36) / 0.42), C);
  G.ring(g, cx, cy + 3, 12 + 92 * G.out(e), C[1], (1 - e) * (1 - e), { w: 6 * (1 - e) + 1 }); if (h > 0.08) { k = u01((h - 0.08) / 0.6); G.ring(g, cx, cy + 3, 8 + 66 * G.out(k), p.big ? TR.r : TR.v, (1 - k) * 0.8, { w: 2.2 }); }
  if (!V.lite && e < 1) { G.sparks(g, cx, cy - 4, e, 13, TR.w, { n: 18, r: 84, up: 0.6, len: 8, grav: 22 }); G.debris(g, cx, cy, u01(h / 0.9), 17, '#5a4a38', { n: 10, r: 70, h: 30, s: 3 }); }
} });
// 굴러가는 불덩이 (각성): 불꼬리를 끌며 다음 자리로 굴러가 터진다
X.kind('tr_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var tm = V.calmN ? 0 : time, a = trAt(p, p.k0), b = trAt(p, p.k1), q = Math.pow(u01(f / 0.5), 1.3), cx = x + a[0] + (b[0] - a[0]) * q, cy = y - 8 + a[1] + (b[1] - a[1]) * q - sin(PI * q) * 6, e = u01((f - 0.5) / 0.5), i;
  if (e <= 0) { for (i = 1; i <= 3; i++) G.glow(g, cx - (b[0] - a[0]) * 0.12 * i, cy - (b[1] - a[1]) * 0.12 * i + i, 9 - i * 2, i % 2 ? TR.o : TR.r, 0.7 - i * 0.18); G.orb(g, cx, cy, 9, TR.o, 1); G.ring(g, cx, cy, 11, TR.y, 0.6, { w: 1, sq: 1 }); if (!V.lite) G.sparks(g, cx, cy, (f * 5) % 1, 3 + Math.floor(f * 5), TR.y, { n: 5, r: 14, up: 0.2, len: 4 }); }
  else { c3Dome(g, x + b[0], y + b[1] - 8, 28 * G.back(e / 0.45), 1 - e, [TR.y, TR.o, TR.r]); G.ring(g, x + b[0], y + b[1] + 4, 8 + 34 * G.out(e), TR.o, (1 - e) * (1 - e), { w: 3.4 * (1 - e) + 0.8 }); if (e < 0.6) G.pillar(g, x + b[0], y + b[1] + 5, 7 * (1 - e), 46 * G.back(e / 0.2), TR.o, (1 - e / 0.6) * 0.8); if (!V.lite) G.sparks(g, x + b[0], y + b[1] - 6, e, p.i + 7, TR.y, { n: 9, r: 34, up: 0.8, len: 6 }); }
} });
// 땅에 남는 칼자국 셋 (한 번 구워 둔다): 길게 벌어진 틈과 들린 가장자리. 서로 크게 엇갈린다. 각성은 불빛으로 단다
function trRent(hot, fire) {
  return bake('tr_rent' + hot + fire, 190, 130, 95, 65, function (q) {
    [[-38, 0.95, 62], [0, -0.85, 70], [38, 0.18, 76]].forEach(function (R, m) { var n = 22, i, L = [], Rr = [], w, u, L2 = R[2]; q.save(); q.translate(R[0], 0); q.scale(1, 0.72); q.rotate(R[1]);
      function shape(k, jit) { q.beginPath(); for (i = 0; i <= n; i++) { u = i / n; w = 6.2 * Math.pow(sin(PI * Math.pow(u, 0.8)), 1.2) * k; q.lineTo((u - 0.5) * 2 * L2, -w + (hs(i, m + 3) - 0.5) * jit); } for (i = n; i >= 0; i--) { u = i / n; w = 6.2 * Math.pow(sin(PI * Math.pow(u, 0.8)), 1.2) * k; q.lineTo((u - 0.5) * 2 * L2, w + (hs(i, m + 7) - 0.5) * jit); } q.closePath(); }
      if (!hot) { q.fillStyle = '#1a101c70'; shape(2.5, 3); q.fill(); q.fillStyle = '#5c4636'; shape(1.75, 2.6); q.fill(); q.fillStyle = '#a88a66'; shape(1.45, 2); q.fill(); q.fillStyle = '#0c0710'; shape(1, 0.6); q.fill(); }
      else { q.globalCompositeOperation = 'lighter'; q.shadowColor = fire ? '#ff7a1a' : '#8a5aff'; q.shadowBlur = 14; q.fillStyle = fire ? '#ff6a1a' : '#7a4aff'; shape(0.95, 0.5); q.fill(); q.shadowBlur = 3; q.fillStyle = fire ? '#ffd25a' : '#cdb8ff'; shape(0.55, 0.4); q.fill(); q.fillStyle = '#ffffff'; shape(0.22, 0.2); q.fill(); } q.restore(); }); });
}
X.kind('c3tr_rent', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.9) / 2.6), an = atan2(p.sa, p.ca), C = p.big ? [TR.r, TR.o, TR.y] : ['#6a3aff', TR.v, TR.l], i, k, w, top, e, q; y += 6;
  if (!p.up) { G.soft(g, x, y, 96, '#100a14', 0.55 * al, 0.66); g.save(); g.translate(x, y); g.rotate(an); put(g, trRent(0, 0), 0, 0, 1, 1, al); put(g, trRent(1, p.big ? 1 : 0), 0, 0, 1, 1, al * (0.24 + 0.76 * hot) * (0.9 + 0.1 * sin(tm * 6)), 1); g.restore();
    if (!V.lite) for (i = 0; i < 3; i++) G.embers(g, x + p.ca * (i - 1) * 38, y + p.sa * (i - 1) * 38, 44, 60, tm * 1.2, i + 5, C[1], 5, al * (0.25 + 0.75 * hot)); if (p.big && !V.lite) for (i = 0; i < 5; i++) G.fire(g, x + p.ca * (i - 2) * 30 + (hs(i, 2) - 0.5) * 26 * abs3(p.sa), y + p.sa * (i - 2) * 30 + (hs(i, 3) - 0.5) * 26 * abs3(p.ca), 12, 24 * hot + 5, tm, i, al * (0.2 + 0.8 * hot)); return; }
  if (V.calmN) return;      // 하늘을 가르는 한 칼: 화면 위에서 땅까지 세로로 빛의 틈이 벌어졌다 닫힌다
  top = Math.max(170, y - V.cam.y + 30); k = G.out(u01(t / 0.1)); w = (t < 0.12 ? t / 0.12 : 1 - G.io(u01((t - 0.2) / 0.5))) * (p.big ? 20 : 16); q = p.ca < 0 ? -1 : 1;
  if (w > 0.2) for (i = 0; i < 4; i++) { var ww = w * [3.4, 1.9, 1.1, 0.5][i]; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= [0.16, 0.5, 0.9, 1][i]; g.fillStyle = [C[0], C[0], C[1], '#ffffff'][i]; g.beginPath(); g.moveTo(x + q * 46, y - top); g.quadraticCurveTo(x + q * 10 + ww, y - top * 0.5, x - q * 8, y - top + (top + 10) * k); g.quadraticCurveTo(x + q * 10 - ww, y - top * 0.5, x + q * 46, y - top); g.fill(); g.restore(); }
  for (i = -1; i <= 1; i += 2) { e = u01((t - 0.1) / 0.5); if (e > 0 && e < 1) { G.streak(g, x + i * 10, y, x + i * (30 + 150 * G.out(e)), y + i * 6, 9 * (1 - e), C[1], 1 - e); } }      // 땅을 따라 좌우로 터져 나가는 빛
  e = u01((t - 0.08) / 0.6); if (e > 0) G.ring(g, x, y, 12 + 110 * G.out(e), C[1], (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.62 });
  if (!V.lite) { G.sparks(g, x, y - 6, e, 12, TR.w, { n: 20, r: 120, up: 0.8, len: 11, w: 1.6 }); G.debris(g, x, y, u01(t / 1.1), 8, '#8a7058', { n: 11, r: 80, h: 70, s: 4, dark: '#20141a' }); }
} });
function abs3(v) { return v < 0 ? -v : v; }
function trRock() {      // 산에서 뜯어 온 듯한 큰 바위 (바닥 가운데가 원점)
  return bake('tr_rock', 132, 120, 66, 112, function (q) { var i, V0 = [[-54, 2], [-60, -38], [-42, -78], [-16, -104], [20, -100], [48, -74], [60, -34], [50, 4]], gr; function pth(m) { q.beginPath(); V0.forEach(function (v) { q.lineTo(v[0] * (1 + m / 60), v[1] - (v[1] < -50 ? m : 0)); }); q.closePath(); } q.fillStyle = '#14101a'; pth(2); q.fill(); gr = q.createLinearGradient(-50, -90, 50, 0); gr.addColorStop(0, '#d8cfc4'); gr.addColorStop(0.5, '#948a8a'); gr.addColorStop(1, '#4c4452'); q.fillStyle = gr; pth(0); q.fill(); q.save(); pth(0); q.clip(); [[[-60, -38], [-16, -104], [-10, -50], [-30, 4]], [[-10, -50], [20, -100], [60, -34], [24, -24]], [[-30, 4], [-10, -50], [24, -24], [20, 8]]].forEach(function (T, j) { q.fillStyle = ['rgba(255,255,255,.26)', 'rgba(70,60,84,.34)', 'rgba(30,22,40,.3)'][j]; q.beginPath(); T.forEach(function (v) { q.lineTo(v[0], v[1]); }); q.fill(); }); for (i = 0; i < 40; i++) { q.fillStyle = i % 2 ? 'rgba(20,16,26,.4)' : 'rgba(255,255,255,.3)'; q.fillRect(-58 + 116 * hs(i, 1), -102 * hs(i, 2), 2 + 5 * hs(i, 3), 1.6); } q.fillStyle = '#5a8a3a'; for (i = 0; i < 9; i++) { q.beginPath(); q.ellipse(-34 + i * 9, -96 + 8 * hs(i, 6) + Math.abs(i - 4) * 4, 8, 4, 0, 0, PI * 2); q.fill(); } q.restore(); });
}
X.kind('c3tr_rock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 떨어진 바위가 땅에 닿기 전에 네 조각으로 반듯하게 잘려, 잘린 면을 빛내며 벌어져 선다 (칼이 달려간 줄의 끝)
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, q = V.calmN ? 1 : u01(t / 0.24), s = V.calmN ? 1 : G.back(u01((t - 0.26) / 0.36)), al = u01((p.dur - t) / 0.8), i, im = trRock(), hot = 1 - u01((t - 0.5) / 1.8), by = y - 12 - 210 * (1 - q * q), X0 = [-66, -30, 2, 34, 66], an = 0.28, e, col = p.big ? '#ffb03a' : '#c8a0ff'; G.soft(g, x, y - 10, 76 * q, '#0c0812', 0.6 * al, 0.32); G.glow(g, x, by - 46, 104, col, 0.5 * al * (0.3 + 0.7 * hot));
  for (i = 0; i < 4; i++) { g.save(); g.translate(x + (i - 1.5) * 19 * s, by + Math.abs(i - 1.5) * 3 * s); g.rotate((i - 1.5) * 0.075 * s); g.beginPath(); g.moveTo(X0[i] + 112 * an, -112); g.lineTo(X0[i + 1] + 112 * an, -112); g.lineTo(X0[i + 1] - 8 * an, 8); g.lineTo(X0[i] - 8 * an, 8); g.closePath(); g.save(); g.clip(); g.globalAlpha *= al; put(g, im, 0, 0, 1, 1, 1); g.restore(); if (i < 3 && s > 0) { e = [[96, 4], [104, 4], [84, 4]][i]; g.globalAlpha = al; g.lineCap = 'round'; g.strokeStyle = '#2a2034'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(X0[i + 1] + e[0] * an, -e[0]); g.lineTo(X0[i + 1], 0); g.stroke(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = col; g.lineWidth = 3; g.globalAlpha = al * (0.3 + 0.7 * hot); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.stroke(); } g.restore(); }
  e = (t - 0.22) / 0.4; if (e > 0 && e < 1 && !V.calmN) { for (i = 1; i < 4; i++) G.streak(g, x + X0[i] - 34, by + 34, x + X0[i] + 62, by - 150, 8 * (1 - e), '#ffffff', 1 - e); G.debris(g, x, y - 10, e, 5, '#8a8088', { n: 12, r: 90, h: 50, s: 3.6 }); G.dust(g, x - 40, y - 8, e, 2, 0.7 * (1 - e), 1); G.dust(g, x + 40, y - 8, e, 5, 0.7 * (1 - e), 1); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('trunks', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('trunks', big, { motion: big ? '불덩이를 굴리고 그 뒤를 달려 베기' : '곧게 달려 세 번 베고 돌아서 기탄',
    cast: function (c) { var a = c.tr = { n: 0, at: [] }, s = c.dx < -0.05 ? -1 : 1, o = { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, big: big, s: s }; a.o = o;
      con(c); c.dim(Z + (big ? -0.3 : 1.0)).castPose(big ? TR.o : TR.v).sfx(big ? 'fire' : 'sword'); K.G.buzz(c, [14, 30, 14]);
      c.fx('tr_mark', Object.assign({ dur: Z + 2.6 }, o)); c.fx('tr_draw', Object.assign({ dur: B[0] + 0.1 }, o));
      if (!big) c.fx('tr_dash', Object.assign({ d: B[0] - 0.12, dur: B[2] - B[0] + 0.4 }, o)); else c.pose('back', B[0], 3); },
    cancel: function (c) { if (c.tr) c.tr.cancel = true; },
    beat: function (c, i, L) {
      var a = c.tr || (c.tr = { n: 0, at: [], cancel: true }), o = a.o || { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, big: big, s: 1 }, an = atan2(c.dy, c.dx), px = c.ux + c.dx * (1 + i * 1.1), py = c.uy + c.dy * (1 + i * 1.1), gap = Z - B[n - 2];
      if (L && big) c.fx('p3_tr_ship', { x: (a.o ? a.o.x : c.ux) + c.dx * 2.6, y: c.dy > 0.7 ? c.uy : (a.o ? a.o.y : c.uy) + c.dy * 2.6, track: a, d: 0.25, dur: 4.1 });
      if (L) { if (!big) c.fx('c3tr_rock', { x: (a.o ? a.o.x : c.ux) + c.dx * 5.6, y: (a.o ? a.o.y : c.uy) + c.dy * (c.dy > 0 ? 6.6 : 4.4) + (Math.abs(c.dx) > 0.5 ? 1.7 : 0.6), track: a, big: big, d: 0.3, dur: 3.9 }); c.at(0.56, function (c2) { if (!a.cancel) { c2.sfx('slash').shake(0.24).stop(0.03); K.G.buzz(c2, [50, 20, 80]); } }); }
      if (!L) { a.n = i + 1; a.at[i] = c.V.gclk;
        if (big) c.fx('tr_ball', Object.assign({ k0: i * 1.1, k1: 1 + i * 1.1, i: i, dur: 0.44, d: -0.2 }, o));
        else c.fx('tr_cut', { x: px, y: py, track: a, a: an + TR_A[i], R: 40, dir: i % 2 ? -1 : 1, i: i, dur: 0.46 });
        c.hits(function (x, y) { c.burst(x, y - 0.3, big ? [TR.o, TR.y] : [TR.v, TR.l, TR.w], c.lite ? 2 : 3, { spd: 50, up: 26, life: 0.35 }); }, 6);
        c.sfx(big ? 'fire' : 'slash').boom(big ? 'emberPop' : 'slash').shake(0.14 + 0.03 * i).stop(0.03).light(px, py, 30, big ? TR.o : TR.v, 0.6, 0.25); K.G.buzz(c, 26);
        if (i === n - 2) c.at(0.08, function (c2) { if (a.cancel) return; a.g = c2.V.gclk; c2.fx('tr_charge', Object.assign({}, o, { x: big ? c.ux : c.ux + c.dx * 4, y: big ? c.uy : c.uy + c.dy * 4, dur: gap - 0.08 - (big ? 0 : 0.09) })); c2.sfx('charge'); K.G.buzz(c2, [12, 70, 12, 70, 12, 70, 12]); });
        return; }
      c.at(big ? 0 : 0.001, function () { a.end = c.V.gclk; });
      c.fx('c3tr_rent', { x: c.ux + c.dx * 2.3, y: c.uy + c.dy * 2.3, track: a, ca: c.dx, sa: c.dy, big: big, dur: 4.5 }); c.at(0.2, function (c2) { if (a.cancel) return; c2.fx('c3tr_rent', { x: c.ux + c.dx * 2.3, y: c.uy + c.dy * 2.3, L: 1, up: 1, track: a, ca: c.dx, sa: c.dy, big: big, dur: 1.2 }); c2.sfx('slash'); });
      c.fx('tr_fin', Object.assign({ dur: 1.1, d: big ? -0.09 : -0.09 }, o));
      if (big) { c.fx('tr_dash', Object.assign({ col: TR.y, dur: 0.45 }, o)); c.fx('tr_cut', { x: c.ux + c.dx * 2.1, y: c.uy + c.dy * 2.1, track: a, a: an - PI / 2, R: 52, dir: 1, col: TR.y, i: 5, dur: 0.6 }); }
      c.hits(function (x, y) { c.burst(x, y - 0.3, [TR.y, TR.v, TR.w], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 6);
      c.boom('boom').sfx(big ? 'slash' : 'thunder').shake(big ? 0.45 : 0.4).stop(0.08).flash(TR.y, 0.1).wash(big ? TR.o : TR.y, 0.08, 0.6).light(c.ux + c.dx * 2, c.uy + c.dy * 2, 44, big ? TR.o : TR.y, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]);
      [0.16, 0.32].forEach(function (d, j) { c.at(d, function (c2) { if (!a.cancel) c2.shake(0.22 - 0.08 * j); }); }); c.at(0.28, function (c2) { c2.boom('quakeHit'); });
    } });
});

// ── 베지터 (8.9.30 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 금빛 기운을 두르고 떠올라 두 손으로 번갈아 기탄을 퍼붓는다. 맞은 자리마다 그을린 구덩이와 연기가 남고,
//   연기가 걷히기 전에 "끝이다!" 하며 큰 빛 덩이를 쏜다 (각성은 두 손을 모아 화면 끝까지 뚫는 굵은 빛줄기). 박자와 숫자는 그대로, 그림만 바꿨다 ──
var VG = { y: '#ffe14a', o: '#ff9a1c', w: '#fffbe0', e: '#bfe4ff' }, VG_R = 42;      // VG_R: 둘레 2칸의 반지름 (픽셀)
function vgLift(V, p) { var w = p.uid != null && V.vu ? V.vu[p.uid] : null; return w && w.skp ? w.skp.oy : 0; }      // 떠오른 몸을 따라간다
function vgHand(V, p, x, y, s) { return [x + p.ca * 8 - p.sa * s * 4.5, y - 9 + vgLift(V, p) + p.sa * 6 + p.ca * s * 3]; }      // s: 왼손 -1 · 오른손 1 · 두 손 사이 0
// 큰 구덩이의 금을 한 번 구워 둔다: [검은 금, 달아오른 금(더하는 겹으로 찍는다), 반지름]. 가운데에서 열한 갈래가 꺾이며 뻗고 곁가지가 하나씩 난다
function vgCrater(R) {
  if (typeof document === 'undefined') return null; var S2 = Math.ceil(R) + 8, out2 = [], pass, i, j, an, r, cv, q, P, b;
  for (pass = 0; pass < 2; pass++) {
    cv = document.createElement('canvas'); cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round'; if (pass) q.globalCompositeOperation = 'lighter';
    (pass ? [[VG.o, 2.8, 0.4], ['#ffc040', 1.1, 0.9], [VG.w, 0.4, 0.9]] : [['#070403', 1.5, 0.6]]).forEach(function (L) {
      q.strokeStyle = L[0]; q.lineWidth = L[1]; q.globalAlpha = L[2]; q.beginPath();
      for (i = 0; i < 11; i++) {
        an = (i + hs(i, 1) * 0.7) / 11 * PI * 2; P = [[cos(an) * 3, sin(an) * 3]];
        for (j = 1; j <= 5; j++) { an += (hs(i * 7 + j, 2) - 0.5) * 0.5; r = R * j / 5 * (0.55 + 0.45 * hs(i, 3)); P.push([cos(an) * r, sin(an) * r * 0.86]); }
        q.moveTo(P[0][0], P[0][1]); for (j = 1; j <= 5; j++) q.lineTo(P[j][0], P[j][1]);
        b = P[2 + i % 2]; an += (i % 2 ? 1 : -1) * 0.9; q.moveTo(b[0], b[1]); q.lineTo(b[0] + cos(an) * R * 0.16, b[1] + sin(an) * R * 0.14); q.lineTo(b[0] + cos(an + 0.5) * R * 0.27, b[1] + sin(an + 0.5) * R * 0.23);
      }
      q.stroke();
    });
    out2.push(cv);
  }
  out2.push(S2); return out2;
}
// 바닥: 겨눈 자리가 먼저 그을리고 테가 돈다. 기탄이 떨어진 자리마다 달아오른 구덩이가 남아 식는다. 끝난 뒤에는 큰 구덩이와 빛나는 금 (각성은 빛줄기가 훑은 긴 고랑)
X.kind('vg_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel || typeof document === 'undefined') return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end : 0, grow = G.out(t / 0.28), fo = u01((p.dur - t) / 1.0), P = p.pts, R = VG_R, i, age, hot, px, py, sh, R0, k, cool, an, c0, s0;
  g.save(); g.globalAlpha *= u01(t * 12) * fo;
  R0 = R * 1.3 * Math.max(0.05, grow) * (end ? 1 + 0.18 * G.out(ue / 0.3) : 1);
  sh = g.createRadialGradient(x, y, 0, x, y, R0); sh.addColorStop(0, end ? '#0a0604b0' : '#0a060488'); sh.addColorStop(0.6, end ? '#0a060498' : '#0a060478'); sh.addColorStop(0.84, '#0a060440'); sh.addColorStop(1, '#0a060400');
  g.fillStyle = sh; g.fillRect(x - R0, y - R0, R0 * 2, R0 * 2);
  if (!end || ue < 0.3) {      // 겨눈 테와 도는 눈금 넷
    k = end ? 1 - ue / 0.3 : 1; G.ring(g, x, y, R * grow, VG.y, 0.5 * k, { w: 1.2, sq: 1 });
    for (i = 0; i < 4; i++) { an = tm * 0.9 + i * PI / 2; c0 = cos(an) * R * grow; s0 = sin(an) * R * grow; G.streak(g, x + c0 * 1.17, y + s0 * 1.17, x + c0 * 0.86, y + s0 * 0.86, 1.6, VG.w, 0.8 * k); }
  }
  if (t < 0.3) G.glow(g, x, y, R * (0.3 + 0.8 * grow), VG.y, (1 - t / 0.3) * 0.5);
  for (i = 0; i < Math.min(a.n, P.length); i++) {
    age = now - a.at[i]; hot = 1 - u01(age / 1.4); px = x + P[i][0]; py = y + P[i][1];
    G.soft(g, px, py + 3, 12, '#070403', 0.78, 0.62); if (!V.lite) G.crack(g, px, py - 1, 11, i + 3, 0.7);
    G.glow(g, px, py + 3, 6 + 7 * hot, VG.o, 0.2 + 0.7 * hot, 0.62); if (hot > 0.5) G.glow(g, px, py + 3, 4, VG.w, (hot - 0.5) * 1.6, 0.62);
  }
  if (end) {
    cool = 1 - u01(ue / 2.0);
    if (p.big) {
      c0 = cos(p.ba); s0 = sin(p.ba);
      for (k = -p.ud + 14; k < 250; k += 20) G.soft(g, x + c0 * k, y + s0 * k + 3, 12, '#070403', 0.72, 0.62);
      if (cool > 0) { G.streak(g, x + c0 * (14 - p.ud), y + s0 * (14 - p.ud) + 3, x + c0 * 250, y + s0 * 250 + 3, 2.4 + 2.4 * cool, VG.o, cool); if (!V.lite) for (k = -p.ud + 24; k < 240; k += 34) G.glow(g, x + c0 * k, y + s0 * k + 3, 8 + 3 * sin(tm * 3 + k), VG.o, 0.5 * cool, 0.6); }
    }
    G.soft(g, x, y + 2, R * 0.78, '#050302', 0.8, 0.8);
    if (!p.bk) p.bk = vgCrater(R * 1.25);
    g.imageSmoothingEnabled = true; g.drawImage(p.bk[0], x - p.bk[2], y - p.bk[2], p.bk[2] * 2, p.bk[2] * 2);
    if (cool > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= cool * (0.8 + 0.2 * sin(tm * 5)); g.drawImage(p.bk[1], x - p.bk[2], y - p.bk[2], p.bk[2] * 2, p.bk[2] * 2); g.restore(); G.glow(g, x, y, R * 0.62, VG.o, 0.5 * cool, 0.8); if (!V.lite) G.embers(g, x, y + 12, R * 2, 48, tm, 21, VG.o, 10, cool * 0.9); }
  }
  g.restore();
} });
// 연기: 구덩이마다 세 뭉치씩 천천히 피어오른다. 끝내기의 바람에 바깥으로 밀려 둥근 먼지 테가 되고, 오래 남아 천천히 걷힌다. 기본은 가운데에 버섯 꼴 연기 기둥
function vgPuff(G, g, x, y, s, al, c) { G.soft(g, x + 1.5, y + 2, s, c[0], al); G.soft(g, x, y, s * 0.9, c[1], al * 0.9); G.soft(g, x - s * 0.25, y - s * 0.3, s * 0.5, c[2], al * 0.6); }      // 어두운 밑 · 제 빛깔 · 밝은 윗면
var VG_SM = ['#2c2830', '#6e6874', '#b4aeb8'], VG_CO = ['#4a4048', '#a89c98', '#ece4dc'], VG_DU = ['#3a3026', '#8a7a64', '#c8b898'];
X.kind('vg_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end : 0, fo = u01((p.dur - t) / 1.6), P = p.pts, n = V.lite ? 2 : 3, push = end ? G.out(ue / 0.45) : 0, i, j, age, px, py, d, al, s, k, an, r;
  for (i = 0; i < Math.min(a.n, P.length); i++) {
    age = now - a.at[i]; if (age < 0.08) continue; d = sqrt(P[i][0] * P[i][0] + P[i][1] * P[i][1]) || 1;
    for (j = 0; j < n; j++) {
      s = 6 + 3 * j + Math.min(age, 2) * 3.5; al = 0.5 * u01((age - 0.08) * 5) * (1 - 0.45 * push) * fo;
      px = x + P[i][0] * (1 + push * 0.9) + P[i][0] / d * push * 16 + sin(tm * 1.3 + i + j * 2) * 2 + (hs(i * 3 + j, 5) - 0.5) * 8;
      py = y + P[i][1] * (1 + push * 0.9) + P[i][1] / d * push * 10 - 4 - Math.min(age, 2.5) * (5 + 4 * hs(i * 3 + j, 2)) - j * 5;
      vgPuff(G, g, px, py, s, al, VG_SM);
    }
  }
  if (!end) return;
  k = G.out(ue / 0.7); al = 0.55 * u01(ue * 8) * fo * (1 - 0.3 * u01(ue / 2));
  for (i = 0; i < (V.lite ? 7 : 12); i++) {      // 바깥으로 밀려나는 흙먼지 테
    an = i / 12 * PI * 2 + hs(i, 9) * 0.4; r = VG_R * (0.5 + 0.8 * k) * (0.85 + 0.3 * hs(i, 4));
    vgPuff(G, g, x + cos(an) * r, y + sin(an) * r * 0.8 - 3 - ue * (3 + 3 * hs(i, 6)), 9 + 7 * k + ue * 2, al, VG_DU);
  }
  if (p.big) return;
  for (i = 0; i < 6; i++) {      // 버섯 꼴 연기 기둥: 밑은 불빛에 물들고 위는 넓게 퍼진다
    px = x + sin(tm * 1.1 + i) * 1.5 + (hs(i, 11) - 0.5) * 5; py = y - 6 - (i + 1) * 9.5 * G.out(ue / 0.6) - ue * 5; s = (i === 5 ? 19 : i === 4 ? 15 : 9 + i) * (0.6 + 0.4 * k) + ue * 2;
    vgPuff(G, g, px, py, s, al * 1.5, VG_CO); if (ue < 0.9) G.glow(g, px, py + 2, s, VG.o, (1 - ue / 0.9) * 0.4 * (1 - i / 7));
    if (i === 5) { vgPuff(G, g, px - s * 0.75, py + 3, s * 0.7, al * 1.3, VG_CO); vgPuff(G, g, px + s * 0.75, py + 3, s * 0.7, al * 1.3, VG_CO); }
  }
} });
// 기탄 줄기: 왼손 오른손 번갈아, 살짝 휘어 날아가 꽂힌다. 손끝의 섬광 · 꼬리 달린 빛 덩이 · 맞은 자리의 터짐을 한 조각이 모두 그린다
X.kind('vg_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, P = p.pts, ex0 = tx(p.qx), ey0 = tx(p.qy), k, tt, s, h, q, q0, ex, ey, bow, nx, ny, L, e, hx, hy, ax, ay;
  for (k = 0; k < P.length; k++) {
    tt = t - p.T[k]; if (tt < 0) continue; s = k % 2 ? 1 : -1; h = vgHand(V, p, x, y, s); ex = ex0 + P[k][0]; ey = ey0 + P[k][1] - 3;
    if (tt < 0.1) G.flare(g, h[0], h[1], 5 + 9 * (1 - tt / 0.1), VG.w, 1 - tt / 0.1, k);
    if (tt < p.fly) {
      L = sqrt((ex - h[0]) * (ex - h[0]) + (ey - h[1]) * (ey - h[1])) || 1; nx = -(ey - h[1]) / L; ny = (ex - h[0]) / L; bow = 9 * s * (0.6 + 0.8 * hs(k, 4));
      q = Math.pow(tt / p.fly, 1.5); q0 = Math.max(0, q - 0.3);
      hx = h[0] + (ex - h[0]) * q + nx * sin(PI * q) * bow; hy = h[1] + (ey - h[1]) * q + ny * sin(PI * q) * bow - sin(PI * q) * 5;
      ax = h[0] + (ex - h[0]) * q0 + nx * sin(PI * q0) * bow; ay = h[1] + (ey - h[1]) * q0 + ny * sin(PI * q0) * bow - sin(PI * q0) * 5;
      G.streak(g, ax, ay, hx, hy, 2.8, VG.y, 0.95); G.orb(g, hx, hy, 3.8, VG.y, 1);
    } else if (tt - p.fly < 0.42) {
      e = (tt - p.fly) / 0.42; G.hit(g, ex, ey - 2, 17, e, VG.y, k + 1); G.glow(g, ex, ey - 5, 9 + 9 * e, VG.o, (1 - e) * 0.85);
      if (!V.lite) { G.sparks(g, ex, ey - 3, e, k * 3 + 1, VG.w, { n: 6, r: 22, up: 0.8, len: 5 }); G.debris(g, ex, ey, e, k + 9, '#5a4a38', { n: 4, r: 16, h: 13, s: 2 }); }
    }
  }
} });
// 몸을 감싼 금빛 기운: 발밑의 터짐과 먼지, 타오르는 불꽃, 떠오르는 빛가루, 튀는 잔번개. 기를 모으면 더 커진다
X.kind('vg_aura', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, oy = vgLift(V, p), hot = a.g != null ? u01((V.gclk - a.g) / 0.3) : 0, k, i, sd, an, r;
  g.save(); g.globalAlpha *= G.env(f, 0.05, 0.2);
  if (!p.back) { G.glow(g, x, y - 6 + oy, 13 + 6 * hot, VG.y, 0.22 + 0.2 * hot); } else {
  G.shadow(g, x, y + 2, 9, 0.3); G.pool(g, x, y + 4, 20 + 10 * hot, VG.y, 0.5 + 0.3 * hot);
  if (t < 0.4) { k = t / 0.4; G.ring(g, x, y + 6, 8 + 34 * G.out(k), VG.y, (1 - k) * (1 - k), { w: 3 * (1 - k) + 0.8 }); if (!V.lite) { G.puff(g, x, y + 8, k, 3, '#cfc4a8', 0.45, { n: 6, r: 24, s: 6, flat: 1 }); G.debris(g, x, y + 6, k, 5, '#6a5a44', { n: 6, r: 22, h: 14, s: 2.2 }); } }
  G.fire(g, x, y + 7 + oy * 0.5, 20 + 8 * hot, (34 + 16 * hot) * (0.6 + 0.4 * G.back(t / 0.25)), tm * 1.6, 5, 0.5 + 0.2 * hot, [VG.o, VG.y, VG.w]);
  G.glow(g, x, y - 6 + oy, 17 + 6 * hot, VG.y, 0.4 + 0.25 * hot); }
  if (!V.lite && !p.back) {
    G.embers(g, x, y + 6, 26, 44 + 16 * hot, tm * (1.6 + hot), 7, VG.y, 8, 0.9);
    if (p.big || hot > 0) for (i = 0; i < 2; i++) { sd = Math.floor(tm * 16) * 3 + i; an = hs(sd, 1) * PI * 2; r = 9 + 6 * hs(sd, 2); if (hs(sd, 3) < 0.55) G.bolt(g, x + cos(an) * r, y - 6 + oy + sin(an) * r, x + cos(an + 1.4) * r, y - 6 + oy + sin(an + 1.4) * r, VG.e, 0.8, sd, { jit: 2.5, segs: 4, w: 0.8, fork: 0 }); }
  }
  g.restore();
} });
// 기 모으기: 빛줄이 손바닥으로 빨려 들고 고리가 조여 오며 빛 덩이가 자란다. 기본은 끝에서 빛 덩이가 손을 떠나 겨눈 자리로 날아간다
X.kind('vg_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, hold = p.dur - (p.big ? 0 : p.fly), q = G.io(u01(t / hold)), h = vgHand(V, p, x, y, 0), hx = h[0] + p.ca * 3, hy = h[1], R = 3 + (p.big ? 13 : 9) * q, i, an, sd, k, ex, ey;
  if (t >= hold) {      // 손을 떠난 빛 덩이
    k = Math.pow((t - hold) / p.fly, 1.7); ex = tx(p.qx); ey = tx(p.qy) - 6; G.streak(g, hx + (ex - hx) * Math.max(0, k - 0.35), hy + (ey - hy) * Math.max(0, k - 0.35), hx + (ex - hx) * k, hy + (ey - hy) * k, R * 0.75, VG.y, 1); G.orb(g, hx + (ex - hx) * k, hy + (ey - hy) * k, R * (1 + 0.5 * k), VG.y, 1);
    G.flare(g, hx, hy, 16 * (1 - k), VG.w, 1 - k, 0.4); return;
  }
  for (i = 0; i < (V.lite ? 6 : 14); i++) { an = hs(i, 6) * PI * 2; k = (t * (1.6 + hs(i, 7)) + hs(i, 8)) % 1; sd = R + 4 + 58 * (1 - k) * (1 - 0.4 * q); G.streak(g, hx + cos(an) * (sd + 12), hy + sin(an) * (sd + 12), hx + cos(an) * sd, hy + sin(an) * sd, 0.9, i % 3 ? VG.y : VG.w, 0.9 * sin(PI * k)); }
  G.ring(g, hx, hy, 42 * (1 - q) + R + 2, VG.y, 0.25 + 0.5 * q, { w: 1.2 + 1.2 * q, sq: 1 });
  G.ring(g, hx, hy, (52 - 44 * ((t * 3.2) % 1)) * (1 - 0.5 * q) + R, VG.o, 0.35 * (1 - ((t * 3.2) % 1)), { w: 1, sq: 1, core: false });
  G.orb(g, hx, hy, R * (1 + 0.06 * sin(tm * 40)), VG.y, 1);
  if (p.big) for (i = 0; i < (V.lite ? 2 : 4); i++) { sd = Math.floor(tm * 18) * 5 + i; an = hs(sd, 1) * PI * 2; k = R + 6 + 12 * q * hs(sd, 2); G.bolt(g, hx + cos(an) * R * 0.5, hy + sin(an) * R * 0.5, hx + cos(an) * k, hy + sin(an) * k, VG.e, 0.85, sd, { jit: 3, segs: 4, w: 0.9, fork: 1 }); }
  if (f > 0.78) G.flare(g, hx, hy, R + 40 * (f - 0.78), VG.w, (f - 0.78) / 0.22, 0.3);
} });
// 빅뱅: 큰 빛 덩이가 터진다. 흰 섬광 → 부푸는 빛의 반구 → 화면 위 끝까지 서는 빛기둥과 네 갈래 빛 → 퍼지는 고리 둘, 튀는 돌과 불티 → 떠오르는 빛가루
X.kind('vg_bang', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.6), R = 54 * G.back(t / 0.24), da = 1 - u01((t - 0.38) / 0.42), top = Math.max(120, y - V.cam.y + 24), gr, k;
  if (t < 0.16) G.glow(g, x, y - 6, 74 + 60 * t, '#ffffff', 1 - t / 0.16);
  if (t < 0.85) G.pillar(g, x, y + 5, 7 + 15 * (1 - u01(t / 0.85)), top * G.back(t / 0.16), VG.y, (1 - u01((t - 0.35) / 0.5)) * 0.9);
  if (da > 0) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= da; gr = g.createRadialGradient(x, y - 5, 0, x, y - 5, R);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.42, '#fffbe0'); gr.addColorStop(0.7, '#ffe14ae6'); gr.addColorStop(0.9, '#ff9a1c90'); gr.addColorStop(1, '#ff9a1c00');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y - 5, R, 0, PI * 2); g.fill(); g.restore();
    G.ring(g, x, y - 5, R * 0.93, VG.w, da * 0.7, { w: 1.6, sq: 1 });
  }
  if (t < 0.4) G.flare(g, x, y - 6, 40 + 40 * G.out(t / 0.25), VG.w, 1 - t / 0.4, 0.5);
  G.ring(g, x, y + 2, 12 + 92 * G.out(e), VG.y, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 1 });
  if (t > 0.08) { k = u01((t - 0.08) / 0.6); G.ring(g, x, y + 2, 8 + 70 * G.out(k), VG.o, (1 - k) * 0.8, { w: 2.4, sq: 1 }); }
  if (!V.lite && e < 1) { G.lines(g, x, y - 4, 40 + 40 * e, 62 + 70 * e, 12, 7, VG.w, (1 - e) * 0.6); G.sparks(g, x, y - 4, e, 13, VG.w, { n: 18, r: 84, up: 0.6, len: 8, grav: 22 }); G.debris(g, x, y, u01(t / 0.9), 17, '#5a4a38', { n: 10, r: 74, h: 30, s: 3 }); }
  if (t > 0.25 && !V.lite) G.embers(g, x, y + 8, 84, 76, tm * 1.4, 3, VG.y, 14, u01((t - 0.25) * 4) * u01((p.dur - t) / 0.8));
} });
// 파이널 플래시: 두 손 사이에서 터져 나와 겨눈 자리를 꿰뚫고 화면 끝까지 가는 굵은 빛줄기. 줄기를 타고 달리는 고리와 빛살, 곁을 휘감는 번개, 맞은 자리의 터짐. 가늘어지며 사라진 뒤 잔빛이 남는다
X.kind('vg_flash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, h = vgHand(V, p, x, y, 0), hx = h[0] + p.ca * 4, hy = h[1], ca = p.ca, sa = p.sa, nx = -sa, ny = ca, len = 430 * G.out(t / 0.1), ex = tx(p.qx), ey = tx(p.qy) - 6;
  var w = t < 0.07 ? 25 * G.back(t / 0.07) : t < 0.62 ? 22 * (1 + 0.07 * sin(tm * 52)) : 22 * (1 - G.io((t - 0.62) / 0.36)), A, i, q, d, o, sd, e, gr;
  if (w > 0.3) {
    g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'butt';
    g.save(); g.translate(hx, hy); g.rotate(Math.atan2(sa, ca)); gr = g.createLinearGradient(0, -w * 1.7, 0, w * 1.7);      // 가로로 풀린 줄기: 주황 번짐 · 금빛 몸 · 흰 심
    gr.addColorStop(0, '#ff9a1c00'); gr.addColorStop(0.2, '#ff9a1c50'); gr.addColorStop(0.34, '#ffe14ad0'); gr.addColorStop(0.43, '#fffbe0'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.57, '#fffbe0'); gr.addColorStop(0.66, '#ffe14ad0'); gr.addColorStop(0.8, '#ff9a1c50'); gr.addColorStop(1, '#ff9a1c00');
    g.fillStyle = gr; g.fillRect(0, -w * 1.7, len, w * 3.4); g.restore();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.4;
    for (i = 0; i < (V.lite ? 3 : 6); i++) { q = (tm * 2.6 + i / 6) % 1; d = 14 + q * (len - 14); g.globalAlpha = A * 0.65 * (1 - q); g.beginPath(); g.ellipse(hx + ca * d, hy + sa * d, 3 + 3 * q, w * (0.72 + 0.5 * q), Math.atan2(sa, ca), 0, PI * 2); g.stroke(); }      // 줄기를 타고 달리는 고리
    g.restore();
    if (!V.lite) {
      for (i = 0; i < 10; i++) { q = (tm * 3.4 + hs(i, 2)) % 1; d = q * Math.min(len, 260); o = (i % 2 ? 1 : -1) * w * (0.75 + 0.7 * hs(i, 3)); G.streak(g, hx + ca * d + nx * o, hy + sa * d + ny * o, hx + ca * (d + 16 + 14 * hs(i, 5)) + nx * o, hy + sa * (d + 16 + 14 * hs(i, 5)) + ny * o, 1.1, VG.w, 0.8 * (1 - q)); }
      for (i = 0; i < 2; i++) { sd = Math.floor(tm * 20) * 3 + i; G.bolt(g, hx + nx * w * 0.5 * (i ? 1 : -1), hy + ny * w * 0.5 * (i ? 1 : -1), hx + ca * 150 + nx * w * 0.8 * (i ? -1 : 1), hy + sa * 150 + ny * w * 0.8 * (i ? -1 : 1), VG.e, 0.75, sd, { jit: w * 0.7, segs: 8, w: 1, fork: 2 }); }
    }
    G.orb(g, hx, hy, w * 0.85, VG.y, 1); G.flare(g, hx, hy, w * 2.4, VG.w, 0.9, tm * 3);
    G.glow(g, ex, ey, 30 + 8 * sin(tm * 31), '#ffffff', 0.75); G.glow(g, ex, ey, 52, VG.y, 0.6);
    for (i = 0; i < 3; i++) { e = (t - i * 0.2) / 0.36; if (e > 0 && e < 1) { G.ring(g, ex, ey + 6, 10 + 58 * G.out(e), VG.y, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1, sq: 1 }); if (!V.lite) G.sparks(g, ex, ey, e, 31 + i * 5, VG.w, { n: 12, r: 60, up: 0.7, len: 8 }); } }
  }
  if (t < 0.14) G.glow(g, hx + ca * 30, hy + sa * 30, 80, '#ffffff', 1 - t / 0.14);
  if (t > 0.6) {      // 잔빛과 떠오르는 빛가루
    e = u01((t - 0.6) / (p.dur - 0.6)); G.beam(g, hx, hy, hx + ca * 430, hy + sa * 430, 1.2 * (1 - e) + 0.3, VG.y, (1 - e) * 0.5, tm);
    if (!V.lite) for (i = 0; i < 4; i++) G.embers(g, hx + ca * (30 + i * 52), hy + sa * (30 + i * 52) + 8, 46, 40, tm * 1.5, 40 + i, VG.y, 5, (1 - e) * u01((t - 0.6) * 4));
  }
} });
function vgRock(k) {      // 터져 나간 바위 덩이, 금마다 노란 열이 남았다 (k = 1 이면 빛만)
  return bake('vg_rock' + k, 44, 44, 22, 30, function (q) { var V0 = [[-15, 5], [-17, -9], [-7, -23], [7, -25], [17, -11], [15, 6], [2, 10]], L = [[[-17, -9], [-4, -8], [2, 10]], [[-4, -8], [7, -25]], [[-4, -8], [17, -11]]]; if (!k) { q.fillStyle = '#120c06'; q.beginPath(); V0.forEach(function (v) { q.lineTo(v[0] * 1.1, v[1] * 1.08); }); q.fill(); var gr = q.createLinearGradient(-12, -22, 12, 8); gr.addColorStop(0, '#a08a68'); gr.addColorStop(0.5, '#5c4a36'); gr.addColorStop(1, '#2a2018'); q.fillStyle = gr; q.beginPath(); V0.forEach(function (v) { q.lineTo(v[0], v[1]); }); q.fill(); q.fillStyle = 'rgba(255,240,200,.25)'; q.beginPath(); q.moveTo(-17, -9); q.lineTo(-7, -23); q.lineTo(7, -25); q.lineTo(-4, -8); q.fill(); } q.strokeStyle = k ? '#ffc83a' : '#1a1008'; q.lineWidth = k ? 3 : 2; if (k) { q.shadowColor = '#ff9a1a'; q.shadowBlur = 8; } L.forEach(function (l) { q.beginPath(); l.forEach(function (v) { q.lineTo(v[0], v[1]); }); q.stroke(); }); if (k) { q.shadowBlur = 0; q.strokeStyle = '#fffbe0'; q.lineWidth = 1.1; L.forEach(function (l) { q.beginPath(); l.forEach(function (v) { q.lineTo(v[0], v[1]); }); q.stroke(); }); } });
}
X.kind('c3vg_rocks', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅이 터져 달궈진 바위가 사방으로 날아가 박히고, 금 속의 노란 열이 식으며 김이 오른다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.2) / 2.8), i, e, a, n = 13; y += 4;
  for (i = 0; i < n; i++) { a = i / n * PI * 2 + 0.5 * hs(i, 1); var r = 46 + 34 * hs(i, 2), T = 0.5 + 0.35 * hs(i, 3), z = 0.46 + 0.5 * hs(i, 4), px, py; e = V.calmN ? 1 : u01(t / T); px = x + cos(a) * r * e; py = y + sin(a) * r * 0.62 * e; if (e >= 1) { G.soft(g, px, py + 2, 19 * z, '#0c0804', 0.7 * al, 0.45); G.glow(g, px, py - 6, 28 * z, '#ffb42a', 0.6 * al * hot); } g.save(); g.translate(px, py - (70 + 90 * hs(i, 5)) * 4 * e * (1 - e)); g.rotate((hs(i, 6) - 0.5) * 1.2 + (1 - e) * 9); put(g, vgRock(0), 0, 0, z, z, al); put(g, vgRock(1), 0, 0, z, z, al * hot); put(g, vgRock(1), 0, 0, z, z, al * (0.12 + 0.88 * hot) * (0.85 + 0.15 * sin(tm * 7 + i)), 1); g.restore(); if (e >= 1 && !V.calmN) { a = t - T; if (a < 0.4) G.dust(g, px, py + 2, a / 0.4, i, 0.6 * (1 - a / 0.4)); if (!V.lite) { e = (tm * 0.5 + hs(i, 7)) % 1; G.soft(g, px + 5 * sin(tm + i), py - 16 - 42 * e, 5 + 9 * e, '#c8c0b4', 0.28 * sin(PI * e) * al, 0.8); } } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('vegeta', big)], B = S.beats, n = B.length, Z = B[n - 1], FLY = 0.2, AFT = 2.4;
  K.reg('vegeta', big, { motion: big ? '기탄을 퍼붓고 두 손을 모아 굵은 빛줄기' : '두 손을 번갈아 기탄을 퍼붓고 큰 빛 덩이',
    cast: function (c) {
      var a = c.vg = { n: 0, at: [] }, foes = [], pts = [], T = [], k, q, an, d, ca = c.dx, sa = c.dy, id = c.u ? c.u.id : null;
      con(c);
      c.who(false, function (x, y) { foes.push([(x - c.cx) * 16, (y - c.cy) * 16]); }, 8);      // 기탄은 적이 선 자리에 떨어진다 (없으면 범위 안에 흩뿌린다)
      for (k = 0; k < n - 1; k++) {
        if (foes.length) { q = foes[k % foes.length]; pts.push([q[0] + (hs(k, 3) - 0.5) * 10, q[1] + (hs(k, 7) - 0.5) * 8]); }
        else { an = hs(k, 3) * PI * 2; d = 8 + 26 * hs(k, 7); pts.push([cos(an) * d, sin(an) * d]); }
        T.push(B[k] - FLY);
      }
      c.dim(Z + (big ? -0.3 : 0.7)).castPose(VG.y).sfx('qi').pose('rise', Z + 0.9, 9);
      c.fx('vg_field', { x: c.cx, y: c.cy, track: a, pts: pts, big: big, ba: c.ang, ud: c.dist * 16, dur: Z + AFT + 0.6 });
      c.fx('vg_aura', { x: c.ux, y: c.uy, uid: id, track: a, big: big, back: 1, L: 0, dur: Z + (big ? 1.0 : 0.5) });
      c.fx('vg_aura', { x: c.ux, y: c.uy, uid: id, track: a, big: big, dur: Z + (big ? 1.0 : 0.5) });
      c.fx('vg_rain', { x: c.ux, y: c.uy, uid: id, track: a, qx: c.cx, qy: c.cy, pts: pts, T: T, fly: FLY, ca: ca, sa: sa, dur: B[n - 2] + 0.5 });
      c.fx('vg_smoke', { x: c.cx, y: c.cy, track: a, pts: pts, big: big, dur: Z + AFT + 0.4 });
      c.boom('quakeHit').shake(0.12).light(c.ux, c.uy, 30, VG.y, 0.6, 0.4); K.G.buzz(c, [20, 30, 20]);
    },
    cancel: function (c) { if (c.vg) c.vg.cancel = true; },
    beat: function (c, i, L) {
      var a = c.vg, now = c.V.gclk, gap = Z - B[n - 2], id = c.u ? c.u.id : null, ca = c.dx, sa = c.dy;
      if (a) { a.n = i + 1; a.at[i] = now; if (L) a.end = now; } else a = c.vg = { n: 0, at: [], cancel: true };
      if (!L) {
        c.hits(function (x, y) { c.burst(x, y - 0.2, [VG.y, VG.w, '#5a5a66'], c.lite ? 1 : 2, { spd: 46, up: 34, life: 0.32 }); }, 4);
        c.sfx('hit').shake(0.08 + 0.01 * i); if (i % 2 === 0) c.boom('boom'); K.G.buzz(c, 18);
        if (i === n - 2) c.at(0.06, function (c2) {
          if (a.cancel) return; a.g = c2.V.gclk;
          c2.fx('vg_charge', { x: c.ux, y: c.uy, uid: id, track: a, qx: c.cx, qy: c.cy, big: big, fly: 0.1, ca: ca, sa: sa, dur: gap - 0.06 });
          c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: id, lx: c.ux, ly: c.uy, T: big ? '이걸로 끝이다!' : '끝이다!', s: ca < -0.05 ? -1 : 1, dur: gap + 0.3 });      // 말풍선은 붓의 것
          c2.sfx('charge'); if (big) c2.wash(VG.y, 0.07, gap); K.G.buzz(c2, big ? [12, 70, 12, 70, 12, 70, 12, 70, 12] : [12, 70, 12, 70, 12]);
        });
        return;
      }
      if (big) c.fx('p3_vg_aura', { x: c.cx, y: c.cy, track: a, ca: ca, sa: sa, len: c.dist * 16, d: 0.3, dur: 4.1 });      // 그림은 sk2_3e 의 p3_ 조각
      c.fx('c3vg_rocks', { x: c.cx, y: c.cy, track: a, d: big ? 0.3 : 0.16, dur: 4.3 });
      if (big) c.fx('vg_flash', { x: c.ux, y: c.uy, uid: id, track: a, qx: c.cx, qy: c.cy, ca: ca, sa: sa, dur: 1.9 }); else c.fx('vg_bang', { x: c.cx, y: c.cy, track: a, dur: 2.2 });
      c.hits(function (x, y) { c.burst(x, y - 0.2, [VG.y, VG.w, VG.o], c.lite ? 3 : 7, { spd: 84, up: 44, life: 0.5 }); }, 8);
      c.flash(VG.w, 0.1).wash(VG.y, 0.1, 0.7).light(c.cx, c.cy, 44, VG.y, 0.8, 0.5).shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).boom('boom').sfx('thunder');
      if (big) [0.15, 0.3, 0.45, 0.6].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.26 - 0.04 * j); }); }); else c.at(0.3, function (c2) { c2.boom('quakeHit'); });
      K.G.buzz(c, big ? [90, 30, 160, 40, 120, 40, 90] : [80, 40, 150]);
    } });
});

// ── 프리저 (8.9.32 다시 그림): 떠올라 손가락 하나를 든다. 가는 보랏빛 줄이 적을 하나씩 꿰뚫는 사이 손끝 위의 붉은 별이 자라고 땅에 붉은 그림자가 드리운다.
//   별이 떨어져 붉은 반구로 터지고, 구덩이의 금이 붉게 빛나다 식는다 (각성은 몸이 금빛, 더 큰 별, 남는 불길). 박자와 숫자는 그대로 ──
var FZ = { v: '#c86aff', r: '#ff2a2a', o: '#ff7a3a', p: '#ffd0d0', g: '#ffd84a', dk: '#3a0410' };
// 바닥: 커지는 붉은 그림자와 조여 오는 테, 줄이 꿰뚫은 자리의 작은 그을음. 터진 뒤에는 구덩이와 붉게 빛나는 금 (각성은 불길)
X.kind('fz_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? now - a.end : 0, k = end ? 1 : G.io(u01(t / p.z)), fo = u01((p.dur - t) / 1.0), R = 40, cool = end ? 1 - u01(ue / 2.0) : 0, i;
  g.save(); g.globalAlpha *= u01(t * 10) * fo;
  c3Scorch(g, x, y, R * (0.5 + 0.8 * k) * (end ? 1.15 : 1), end ? 1 : 0.75);
  if (!end) { G.glow(g, x, y, R * (0.4 + 0.7 * k), FZ.r, 0.3 + 0.35 * k, 0.8); G.ring(g, x, y, R * (1.5 - 0.5 * k), FZ.r, 0.3 + 0.5 * k, { w: 1.2 + k, sq: 1 }); G.ring(g, x, y, R * (1.6 - 0.9 * ((t * 1.7) % 1)), FZ.v, 0.4 * (1 - ((t * 1.7) % 1)), { w: 1, sq: 1, core: false }); }
  for (i = 0; i < Math.min(a.n, 4); i++) if (a.pt[i]) { G.soft(g, a.pt[i][0], a.pt[i][1] + 4, 7, '#070403', 0.7, 0.6); G.glow(g, a.pt[i][0], a.pt[i][1] + 4, 5, FZ.v, 0.7 * (1 - u01((now - a.at[i]) / 1.2)), 0.6); }
  if (end) {
    G.soft(g, x, y + 2, R * 0.8, '#050302', 0.8, 0.8); if (!p.bk) p.bk = c3Crater(R * 1.3, [FZ.r, FZ.o, FZ.p]); c3Cracks(g, p.bk, x, y, cool, tm);
    if (cool > 0) { G.glow(g, x, y, R * 0.6, FZ.r, 0.5 * cool, 0.8); if (!V.lite) G.embers(g, x, y + 12, R * 2, 50, tm, 21, FZ.o, 10, cool * 0.9); }
    if (p.big && ue < 2.2) { k = u01(ue * 6) * (1 - u01((ue - 1.5) / 0.7)); for (i = 0; i < (V.lite ? 3 : 6); i++) G.fire(g, x + cos(i * 1.05 + 0.4) * R * 0.62, y + 4 + sin(i * 1.05 + 0.4) * R * 0.5, 13, 20 + 8 * hs(i, 3), tm * 1.4, i + 2, 0.75 * k, [FZ.r, FZ.o, FZ.g]); }      // 남는 불길
  }
  g.restore();
} });
// 손끝 위의 붉은 별: 달아오른 속과 어두운 가장자리, 겉을 도는 검붉은 결. 다 자라면 겨눈 자리로 떨어진다 (꼬리가 남는다). 쓰는 이의 기운도 함께 그린다
X.kind('fz_star', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.track, G = K.G; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, oy = c3Oy(V, p.uid), hold = p.dur - p.fall, grow = G.io(u01(t / hold)), q = Math.pow(u01((t - hold) / p.fall), 2.2), R = (p.big ? 21 : 15) * (0.2 + 0.8 * grow), fx = x + p.s * 4, fy = y - 15 + oy, sx = fx, sy = fy - 8 - R, ex = tx(p.qx), ey = tx(p.qy) - 4, cx = sx + (ex - sx) * q, cy = sy + (ey - sy) * q, i, an, gr, col = p.big ? FZ.g : FZ.v;
  G.pool(g, x, y + 4, 22, col, 0.55 * G.env(f, 0.06, 0.15)); G.glow(g, x, y - 6 + oy, 15, col, 0.3 * G.env(f, 0.06, 0.15));
  if (!V.lite) G.embers(g, x, y + 6, 24, 40, tm * 1.5, 7, col, 6, 0.8 * G.env(f, 0.06, 0.15));
  G.flare(g, fx, fy, 4 + 2 * sin(tm * 30), FZ.p, 0.9 * (1 - q), tm * 2);      // 손끝
  if (q > 0) G.streak(g, sx + (ex - sx) * Math.max(0, q - 0.4), sy + (ey - sy) * Math.max(0, q - 0.4), cx, cy, R * 0.8, FZ.r, 0.8);
  G.glow(g, cx, cy, R * 2.6, FZ.r, 0.5);
  g.save(); gr = g.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.05, cx, cy, R); gr.addColorStop(0, '#fff4e0'); gr.addColorStop(0.25, '#ffb060'); gr.addColorStop(0.6, FZ.r); gr.addColorStop(0.92, FZ.dk); gr.addColorStop(1, '#3a041000'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill(); g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = FZ.o; g.lineWidth = 0.9; g.globalAlpha *= 0.7; for (i = 0; i < 3; i++) { an = tm * (1.6 + i * 0.5) + i * 2.1; g.beginPath(); g.ellipse(cx, cy, R * 0.92, R * (0.25 + 0.2 * i), an, 0.3, 2.6); g.stroke(); } g.restore();      // 겉을 도는 결
  G.ring(g, cx, cy, R * 1.12, FZ.r, 0.5, { w: 1, sq: 1 });
  if (!V.lite && grow < 1) for (i = 0; i < 6; i++) { an = hs(i, 3) * PI * 2; q = (t * (1.4 + hs(i, 5)) + hs(i, 7)) % 1; G.glow(g, cx + cos(an) * (R + 26 * (1 - q)), cy + sin(an) * (R + 26 * (1 - q)), 2.2, i % 2 ? FZ.r : FZ.p, sin(PI * q)); }      // 빨려 드는 빛 알갱이
} });
// 가는 빛줄 하나: 손끝에서 적을 지나 뒤까지 꿰뚫는다. 맞은 자리의 작은 터짐
X.kind('fz_ray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var hx = x + p.s * 4, hy = y - 15 + c3Oy(V, p.uid), ex = p.ex, ey = p.ey - 6, L = sqrt((ex - hx) * (ex - hx) + (ey - hy) * (ey - hy)) || 1, ca = (ex - hx) / L, sa = (ey - hy) / L, q = G.out(f / 0.25), a = 1 - u01((f - 0.3) / 0.7), col = p.big ? FZ.g : FZ.v;
  G.beam(g, hx, hy, hx + ca * (L + 30) * q, hy + sa * (L + 30) * q, 1.3 * a + 0.3, col, a, time); G.streak(g, ex, ey, ex + ca * 34 * q, ey + sa * 34 * q, 1.6, FZ.p, a);
  G.hit(g, ex, ey, 11, f, col, p.i + 2); if (!V.lite) G.sparks(g, ex, ey, f, p.i + 5, FZ.p, { n: 5, r: 16, up: 0.3, len: 4, w: 0.9 });
} });
// 터짐: 흰 섬광 → 붉은 반구 → 화면 위로 서는 붉은 빛기둥, 퍼지는 고리 둘, 튀는 돌과 불티 → 검붉은 연기
X.kind('fz_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.6), R = (p.big ? 58 : 48) * G.back(t / 0.24), da = 1 - u01((t - 0.36) / 0.42), top = Math.max(110, y - V.cam.y + 20), k, i;
  if (t < 0.14) G.glow(g, x, y - 6, 60 + 50 * t, '#ffffff', (1 - t / 0.14) * 0.9);
  if (t < 0.8) G.pillar(g, x, y + 5, 6 + 13 * (1 - u01(t / 0.8)), top * G.back(t / 0.16), FZ.r, (1 - u01((t - 0.3) / 0.5)) * 0.85);
  c3Dome(g, x, y - 5, R, da, [FZ.p, FZ.r, '#8a0a2a']); if (da > 0) G.ring(g, x, y - 5, R * 0.93, FZ.p, da * 0.6, { w: 1.4, sq: 1 });
  G.ring(g, x, y + 2, 12 + 84 * G.out(e), FZ.r, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 1 });
  if (t > 0.08) { k = u01((t - 0.08) / 0.6); G.ring(g, x, y + 2, 8 + 64 * G.out(k), FZ.v, (1 - k) * 0.8, { w: 2.2, sq: 1 }); }
  if (!V.lite && e < 1) { G.sparks(g, x, y - 4, e, 13, FZ.p, { n: 16, r: 78, up: 0.6, len: 8, grav: 22 }); G.debris(g, x, y, u01(t / 0.9), 17, '#4a3038', { n: 9, r: 66, h: 28, s: 3 }); }
  if (t > 0.25) { k = u01((t - 0.25) / 0.8); for (i = 0; i < (V.lite ? 2 : 4); i++) G.dust(g, x + cos(i * 1.6 + 0.5) * 26 * k, y - 6 + sin(i * 1.6 + 0.5) * 12 * k - 10 * k * (i % 2), k, i + 3, 0.4 * u01((p.dur - t) / 1.2), i === 0, ['#3a2428', '#6a4048', '#b08890']); }
} });
// 별이 부서진 자리 (한 번 구워 둔다): 층층이 깎여 내려간 깊은 구덩이. 바닥에 행성의 속처럼 붉고 보랏빛 나는 물이 고였다
function fzPit(R, hot) {
  return bake('fz_pit' + R + hot, R * 2.9, R * 2, R * 1.45, R, function (q) {
    var L, i, a, r, C = ['#8a5c56', '#6e4248', '#54303c', '#3c1e30', '#260f22', '#140612']; q.scale(1, 0.62);
    function rim(k, sd) { q.beginPath(); for (i = 0; i < 70; i++) { a = i / 70 * PI * 2; r = R * k * (0.95 + 0.05 * sin(a * 4 + sd) + 0.035 * sin(a * 9 + sd * 2) + 0.05 * hs(i, sd)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); }
    if (!hot) { q.fillStyle = '#1a0a1270'; rim(1.3, 1); q.fill(); for (i = 0; i < 60; i++) { a = hs(i, 1) * PI * 2; r = R * (1.02 + 0.32 * hs(i, 2)); var z = 1.5 + 5 * hs(i, 3) * hs(i, 4); q.fillStyle = '#1e0c12'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r + 1.6, z * 1.2, z * 1.3, a, 0, PI * 2); q.fill(); q.fillStyle = i % 3 ? '#8a5c56' : '#c09488'; q.beginPath(); q.ellipse(cos(a) * r - 0.5, sin(a) * r, z * 0.9, z, a, 0, PI * 2); q.fill(); }
      for (L = 0; L < 6; L++) { q.save(); q.translate(0, L * R * 0.035); q.fillStyle = C[L]; rim(1.05 - L * 0.15, L + 2); q.fill(); q.strokeStyle = L ? '#00000060' : '#d8aca0'; q.lineWidth = L ? 1.6 : 2; q.stroke(); q.strokeStyle = '#ffb8b030'; q.lineWidth = 1; q.beginPath(); q.ellipse(0, -1, R * (1 - L * 0.15), R * (0.98 - L * 0.15), 0, PI * 0.1, PI * 0.9); q.stroke(); q.restore(); } }
    else { q.globalCompositeOperation = 'lighter'; q.translate(0, R * 0.18); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 0.95); gr.addColorStop(0, '#fff0e8'); gr.addColorStop(0.16, '#ff8a6a'); gr.addColorStop(0.36, '#ff2a4a'); gr.addColorStop(0.62, '#a01ad080'); gr.addColorStop(1, '#7a10c000'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 0.95, 0, PI * 2); q.fill(); q.strokeStyle = '#ffb0a0'; q.lineWidth = 1.4; for (L = 0; L < 4; L++) { q.globalAlpha = 0.7 - L * 0.13; rim(0.28 + L * 0.17, L + 5); q.stroke(); } } });
}
function fzRock(k) {      // 떠오른 땅 조각 하나 (위는 풀밭, 밑은 깨진 바위)
  return bake('fz_rock' + k, 40, 44, 20, 16, function (q) { var i, P = [], n = 7, w = 13 + 3 * k, a; q.fillStyle = '#1e0c14'; q.beginPath(); q.moveTo(-w - 1, -1); for (i = 0; i <= n; i++) { a = i / n; q.lineTo(-w + 2 * w * a, 3 + (12 + 11 * hs(i, k)) * sin(PI * (0.12 + 0.76 * a))); } q.lineTo(w + 1, -1); q.ellipse(0, -1, w + 1, 6, 0, 0, PI, true); q.fill(); for (i = 0; i < n; i++) { a = i / n; var b = (i + 1) / n; q.fillStyle = ['#6e4a48', '#8e625a', '#543440'][(i + k) % 3]; q.beginPath(); q.moveTo(-w + 2 * w * a, 0); q.lineTo(-w + 2 * w * a, 2 + (11 + 11 * hs(i, k)) * sin(PI * (0.12 + 0.76 * a))); q.lineTo(-w + 2 * w * b, 2 + (11 + 11 * hs(i + 1, k)) * sin(PI * (0.12 + 0.76 * b))); q.lineTo(-w + 2 * w * b, 0); q.fill(); } q.fillStyle = '#2e5a34'; q.beginPath(); q.ellipse(0, -0.5, w, 5.4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#58985a'; q.beginPath(); q.ellipse(-0.6, -1.4, w - 1.6, 4, 0, 0, PI * 2); q.fill(); });
}
X.kind('c3fz_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.25)), hot = 1 - u01((t - 1.2) / 2.8), i, a, h, r, px, py; y += 5;
  if (!p.up) { G.soft(g, x, y, R * 1.9, '#12060e', 0.55 * al, 0.62); put(g, fzPit(R, 0), x, y, k, k, al); put(g, fzPit(R, 1), x, y, k, k, al * (0.3 + 0.7 * hot) * (0.9 + 0.1 * sin(tm * 4)), 1); G.glow(g, x, y, R * 1.2, p.big ? '#ff8a3a' : '#c83aff', al * (0.12 + 0.35 * hot), 0.62); return; }
  for (i = 0; i < (V.lite ? 5 : 9); i++) { a = i / 9 * PI * 2 + 0.4; r = R * (1.05 + 0.3 * hs(i, 3)); h = V.calmN ? 26 : (34 + 74 * hs(i, 4)) * G.out(u01((t - 0.15) / 0.9)) + 4 * sin(tm * 1.7 + i * 2); h *= 1 - Math.pow(u01((t - p.dur + 0.75 + hs(i, 5) * 0.3) / 0.42), 2); px = x + cos(a) * r; py = y + sin(a) * r * 0.62; if (h < 1) { if (t > 1 && t < p.dur - 0.02) G.puff(g, px, py, u01((t - p.dur + 0.4) / 0.4), i, '#9a7a72', 0.5, { n: 4, r: 12, s: 6, flat: 1 }); continue; }
    G.shadow(g, px, py - 3, 13, 0.4 * (1 - h / 200)); if (!V.calmN && sin(a) < 0) G.streak(g, px, py, px, py - h + 12, 1.2, p.big ? '#ffb04a' : '#d86aff', 0.35); g.save(); g.translate(px, py - h); g.rotate(sin(tm * 0.9 + i) * 0.16); put(g, fzRock(i % 3), 0, 0, 0.62 + 0.4 * hs(i, 6), null, 1); g.restore(); }      // 부서진 땅이 무게를 잃고 떠 있다가 떨어진다
  if (!V.lite) G.embers(g, x, y + 6, R * 1.7, 130, tm * 0.9, 12, p.big ? '#ffb04a' : '#e07aff', 14, al);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('frieza', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('frieza', big, { motion: big ? '금빛 손가락의 빛줄기와 큰 붉은 별' : '가는 빛줄기 넷과 떨어지는 붉은 별',
    cast: function (c) {
      var a = c.fz = { n: 0, at: [], pt: [] }, id = c.u ? c.u.id : null, s = c.dx < -0.05 ? -1 : 1;
      a.s = s; con(c); c.dim(Z + 0.8).castPose(big ? FZ.g : FZ.v).sfx('magic').pose('rise', Z + 0.7, 8); K.G.buzz(c, [14, 30, 14]);
      c.fx('fz_field', { x: c.cx, y: c.cy, track: a, big: big, z: Z, dur: Z + 2.8 });
      c.fx('fz_star', { x: c.ux, y: c.uy, uid: id, track: a, qx: c.cx, qy: c.cy, s: s, big: big, fall: 0.32, dur: Z });
      if (big) c.wash(FZ.g, 0.06, 0.6);
    },
    cancel: function (c) { if (c.fz) c.fz.cancel = true; },
    beat: function (c, i, L) {
      var a = c.fz || (c.fz = { n: 0, at: [], pt: [], s: 1, cancel: true }), id = c.u ? c.u.id : null, P = [], q;
      a.n = i + 1; a.at[i] = c.V.gclk;
      if (!L) {
        c.hits(function (x, y) { P.push([x * 16 + 8, y * 16 + 8]); }, 6); q = P.length ? P[i % P.length] : [tx(c.cx) + (hs(i, 3) - 0.5) * 40, tx(c.cy) + (hs(i, 5) - 0.5) * 30]; a.pt[i] = q;
        c.fx('fz_ray', { x: c.ux, y: c.uy, uid: id, track: a, ex: q[0], ey: q[1], s: a.s, i: i, big: big, dur: 0.32 }); c.sfx('zap').shake(0.07); K.G.buzz(c, 16); return;
      }
      a.end = c.V.gclk;
      c.fx('c3fz_pit', { x: c.cx, y: c.cy, track: a, R: big ? 66 : 58, big: big, dur: 4.6 }); c.fx('c3fz_pit', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, R: big ? 66 : 58, big: big, dur: 3.9 });
      c.fx('fz_boom', { x: c.cx, y: c.cy, track: a, big: big, dur: 2.0 });
      c.hits(function (x, y) { c.burst(x, y - 0.2, [FZ.r, FZ.p, FZ.v], c.lite ? 3 : 6, { spd: 80, up: 40, life: 0.5 }); }, 8);
      c.flash(FZ.p, 0.09).wash(FZ.r, 0.09, 0.6).boom('boom').sfx('thunder').shake(big ? 0.4 : 0.32).stop(0.07).light(c.cx, c.cy, 42, FZ.r, 0.75, 0.45); K.G.buzz(c, [80, 40, 150]);
      c.at(0.28, function (c2) { c2.boom('quakeHit').shake(0.16); });
      if (big) c.who(true, function (x, y) { c.ring(x, y + 0.2, 12, FZ.g, { dur: 0.5, rise: 8 }); }, 6);
    } });
});

// ── 크리링 (8.9.32 다시 그림): 손 위에서 도는 노란 톱날 원반을 "기원참!" 하며 던진다. 원반은 적에서 적으로 튀며 가는 금을 남기고, 한 박자 뒤 그 금이 벌어진다.
//   각성은 원반 셋을 거푸 던지고, 셋이 모인 큰 원반이 둘레를 한 바퀴 가른다. 박자와 숫자는 그대로 ──
var KR = { y: '#ffd23a', o: '#ff9a1c', w: '#fffbe0', dk: '#3a2a06' };
function krDisc(g, G, cx, cy, R, sp, a) {      // 원반 하나: 바깥 번짐 · 금빛 몸 · 흰 테 · 도는 톱니
  var i, an, r; G.glow(g, cx, cy, R * 1.9, KR.y, 0.5 * a, 0.62);
  g.save(); g.translate(cx, cy); g.scale(1, 0.58); g.globalAlpha *= a;
  g.fillStyle = KR.o; g.beginPath(); for (i = 0; i <= 24; i++) { an = sp + i / 24 * PI * 2; r = i % 2 ? R * 0.8 : R * 1.12; g[i ? 'lineTo' : 'moveTo'](cos(an) * r, sin(an) * r); } g.fill();
  var gr = g.createRadialGradient(0, 0, R * 0.1, 0, 0, R * 0.9); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, KR.w); gr.addColorStop(0.8, KR.y); gr.addColorStop(1, KR.o); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R * 0.9, 0, PI * 2); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, R * 0.62, sp * 0.7, sp * 0.7 + 2.2); g.stroke(); g.restore();
}
X.kind('kr_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 손 위에서 자라는 원반과 빨려 드는 빛
  var G = K.G; if (!G || p.track.cancel) return; var k = G.back(u01(f / 0.7)), tm = V.calmN ? 0 : time, hx = x + p.s * 5, hy = y - 24, i, an, q;
  G.pool(g, x, y + 4, 20, KR.y, 0.5 * G.env(f, 0.1, 0.15)); for (i = 0; i < (V.lite ? 4 : 9); i++) { an = hs(i, 6) * PI * 2; q = (f * (1.5 + hs(i, 7)) + hs(i, 8)) % 1; G.streak(g, hx + cos(an) * (14 + 26 * (1 - q)), hy + sin(an) * (8 + 15 * (1 - q)), hx + cos(an) * (8 + 20 * (1 - q)), hy + sin(an) * (5 + 11 * (1 - q)), 0.8, KR.w, 0.8 * sin(PI * q)); }
  krDisc(g, G, hx, hy, 13 * k, tm * 26, 1); G.ring(g, hx, hy, 13 * k + 10 * ((f * 4) % 1), KR.y, 0.4 * (1 - (f * 4) % 1), { w: 0.9, sq: 0.58, core: false });
} });
// 날아가는 원반: 길의 마디(적)를 차례로 지나며 꼬리를 끌고, 지나는 자리마다 초승달과 불티
X.kind('kr_disc', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts, n = P.length; if (!G || n < 2 || p.track.cancel) return;
  var a = f < 0.9 ? 1 : (1 - f) / 0.1, h = Math.min(n - 1, f / 0.8 * (n - 1)), j = Math.floor(h), k = h - j, A = P[j], B2 = P[Math.min(j + 1, n - 1)], cx = tx(A[0] + (B2[0] - A[0]) * k), cy = tx(A[1] + (B2[1] - A[1]) * k) - 10, h0 = Math.max(0, h - 0.45), j0 = Math.floor(h0), k0 = h0 - j0, C = P[j0], D = P[Math.min(j0 + 1, n - 1)], i, e;
  g.save(); g.globalAlpha *= a;
  G.streak(g, tx(C[0] + (D[0] - C[0]) * k0), tx(C[1] + (D[1] - C[1]) * k0) - 10, cx, cy, 5, KR.y, 0.8);
  for (i = 1; i <= j; i++) { e = (h - i) / 0.9; if (e < 1) { G.slash(g, tx(P[i][0]), tx(P[i][1]) - 8, i * 2.1 + p.sd, 15, e, KR.y, { arc: 2.6, w: 0.3, dir: i % 2 ? 1 : -1 }); if (!V.lite) G.sparks(g, tx(P[i][0]), tx(P[i][1]) - 8, e, i + p.sd, KR.w, { n: 6, r: 22, up: 0.4, len: 5 }); } }
  krDisc(g, G, cx, cy, p.R || 13, (V.calmN ? 0 : time) * 30, 1); g.restore();
} });
// 벤 자리들 (한 조각이 모두 그린다): 가는 금이 빛나다가 p.go 초에 벌어지고, 땅에 금빛 자국이 남아 식는다
X.kind('kr_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, e = u01((t - p.go) / 0.45), open = t >= p.go, fo = u01((p.dur - t) / 0.6), j, q, an, ca, sa, w; if (!G || p.track.cancel) return;
  for (j = 0; j < Q.length; j++) {
    q = c3At(V, Q[j][2], Q[j][0], Q[j][1]); an = 0.5 + j * 0.9; ca = cos(an); sa = sin(an); q[1] -= 8;
    if (!open) { G.streak(g, q[0] - ca * 13, q[1] - sa * 13, q[0] + ca * 13, q[1] + sa * 13, 0.7, KR.w, 0.55 + 0.35 * sin(time * 20 + j)); continue; }
    G.soft(g, q[0], q[1] + 14, 15, '#070403', 0.7 * fo, 0.55); G.streak(g, q[0] - ca * 16, q[1] + 14 - sa * 7, q[0] + ca * 16, q[1] + 14 + sa * 7, 1.4 + 1.6 * (1 - e), KR.o, fo * (0.4 + 0.6 * (1 - e)));      // 바닥에 남는 금빛 자국
    w = 7 * sin(PI * Math.min(1, e * 1.3)) + 0.6; G.streak(g, q[0], q[1], q[0] + ca * 24, q[1] + sa * 24, w, KR.y, fo); G.streak(g, q[0], q[1], q[0] - ca * 24, q[1] - sa * 24, w, KR.y, fo); if (!V.lite && e >= 1) G.embers(g, q[0], q[1] + 16, 28, 26, time, j + 3, KR.y, 4, fo);
    if (e < 1) { c3Dome(g, q[0], q[1], 11 * G.back(e / 0.4), (1 - e) * 0.5, [KR.w, KR.y, KR.o]); G.ring(g, q[0], q[1] + 12, 5 + 20 * G.out(e), KR.y, (1 - e) * (1 - e), { w: 2.4 * (1 - e) + 0.6 }); if (!V.lite) { G.sparks(g, q[0], q[1], e, j + 9, KR.w, { n: 7, r: 26, up: 0.5, len: 6 }); G.debris(g, q[0], q[1] + 10, e, j + 4, '#5a4a38', { n: 3, r: 14, h: 10, s: 2 }); } }
  }
} });
// 8.9.43 본보기와 나란히 놓고 다시: 원반이 지나간 땅이 길게 갈려 골이 남는다. 골은 원반을 따라 자라고, p.go 초에 금빛이 골을 타고 달리며 벌어진 뒤 천천히 식는다
X.kind('c3kr_groove', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, P = p.pts, n = P.length; if (!G || n < 2 || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, h = Math.min(n - 1, t / p.fly * (n - 1)), fo = u01((p.dur - t) / 0.8), e = u01((t - p.go) / 0.4), open = t >= p.go, hot = open ? Math.max(0, 1 - (t - p.go) / (p.keep || 1.8)) : 0.35, W = p.w * (open ? 1 + (p.ow || 0.35) * G.out(e) : 1), j, k, x0, y0, x1, y1, L, nx, ny, m, w, run;
  g.save(); g.globalAlpha *= fo;
  for (j = 0; j < n - 1 && j < h; j++) {
    k = Math.min(1, h - j); x0 = tx(P[j][0]); y0 = tx(P[j][1]) + (j ? 6 : 20); x1 = tx(P[j + 1][0]); y1 = tx(P[j + 1][1]) + 6; x1 = x0 + (x1 - x0) * k; y1 = y0 + (y1 - y0) * k; L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1; nx = -(y1 - y0) / L; ny = (x1 - x0) / L;
    if (p.ow) {      // 기본기 (셋째 손질): 곧고 가는 검은 틈, 양옆에 금빛으로 달아오른 가장자리. 식어도 가장자리에 잔불이 남아 끝까지 읽힌다
      var gp = open ? 1 + 0.9 * G.out(e) : 0.8, ed = Math.max(0.42, hot), c0 = 0.03, c1 = 0.98, ax = x0 + (x1 - x0) * c0, ay = y0 + (y1 - y0) * c0, bx = x0 + (x1 - x0) * c1, by = y0 + (y1 - y0) * c1, sg;
      for (m = 1; m <= 3; m++) G.soft(g, x0 + (x1 - x0) * m / 4, y0 + (y1 - y0) * m / 4, 8 + 2 * gp, '#0a0604', 0.3, 0.5);
      g.lineCap = 'round';
      for (sg = -1; sg <= 1; sg += 2) { g.strokeStyle = hot > 0.5 ? KR.y : KR.o; g.globalAlpha = fo * ed * 0.95; g.lineWidth = 0.9 + 1.1 * hot; g.beginPath(); g.moveTo(ax + nx * sg * (gp + 0.9), ay + ny * sg * (gp + 0.9)); g.lineTo(bx + nx * sg * (gp + 0.9), by + ny * sg * (gp + 0.9)); g.stroke(); }
      g.globalAlpha = fo; g.strokeStyle = '#000000'; g.lineWidth = gp * 2; g.beginPath(); g.moveTo(ax, ay); g.lineTo(bx, by); g.stroke();
      g.strokeStyle = '#2a1608'; g.lineWidth = 0.8; g.globalAlpha = fo * 0.9; g.beginPath(); g.moveTo(ax - nx * gp * 0.5, ay - ny * gp * 0.5); g.lineTo(bx - nx * gp * 0.5, by - ny * gp * 0.5); g.stroke(); g.globalAlpha = fo;
      if (hot > 0) G.streak(g, ax, ay, bx, by, (gp + 2.4) * 2, KR.y, 0.3 * hot);
      if (open && e < 1 && !V.calmN) G.streak(g, x0 - (x1 - x0) / L * 22, y0 - (y1 - y0) / L * 22, x1 + (x1 - x0) / L * 22, y1 + (y1 - y0) / L * 22, 3.6 * (1 - e) + 0.4, '#ffffff', (1 - e) * 0.95);      // 가른 순간, 틈 전체를 지나는 한 줄의 빛
    } else {
    for (m = 0; m < 3; m++) { w = W * [2.4, 1.1, 0.45][m]; g.fillStyle = ['#0a060436', '#070403b8', '#000000'][m]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + nx * w, (y0 + y1) / 2 + ny * w, x1, y1); g.quadraticCurveTo((x0 + x1) / 2 - nx * w, (y0 + y1) / 2 - ny * w, x0, y0); g.fill(); }
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = KR.o; g.lineWidth = 0.8 + 1.2 * hot; g.globalAlpha *= hot * (0.8 + 0.2 * sin(tm * 8 + j)); g.beginPath(); g.moveTo(x0 + (x1 - x0) * 0.06, y0 + (y1 - y0) * 0.06); g.lineTo(x0 + (x1 - x0) * 0.94, y0 + (y1 - y0) * 0.94); g.stroke(); g.restore();
    }
    if (open && e < 1) { run = G.out(e); if (p.ow) run = 1 - run + 0.35 * (1 - e); G.streak(g, x0 + (x1 - x0) * Math.max(0, run - 0.35), y0 + (y1 - y0) * Math.max(0, run - 0.35), x0 + (x1 - x0) * Math.min(1, run), y0 + (y1 - y0) * Math.min(1, run), (p.ow ? 6 : 3.4) * (1 - e) + 0.6, KR.w, 1 - e * 0.6); if (p.ow) G.ring(g, (x0 + x1) / 2, (y0 + y1) / 2, 6 + 30 * G.out(e), KR.y, (1 - e) * (1 - e) * 0.8, { w: 2.4 * (1 - e) + 0.5, sq: 0.6 }); if (!V.lite) G.debris(g, (x0 + x1) / 2, (y0 + y1) / 2, e, j + 2, '#5a4a38', { n: 3, r: 16, h: 12, s: 2 }); }
    if (!V.lite && hot > 0.05) { G.embers(g, (x0 + x1) / 2, (y0 + y1) / 2 + 4, L * 0.8, 20, tm, j + 5, KR.y, 3, hot * fo); if (open) { m = (tm * 0.45 + j * 0.3) % 1; G.soft(g, (x0 + x1) / 2, (y0 + y1) / 2 - m * 20, 4 + 5 * m, '#2a2420', 0.35 * sin(PI * m) * hot); } }
  }
  g.restore();
  if (h < n - 1) { j = Math.floor(h); k = h - j; x0 = tx(P[j][0] + (P[j + 1][0] - P[j][0]) * k); y0 = tx(P[j][1] + (P[j + 1][1] - P[j][1]) * k) + 6; if (!V.lite) G.sparks(g, x0, y0, (t * 9) % 1, j + (t * 9 | 0), KR.w, { n: 4, r: 12, up: 0.8, len: 4, w: 1 }); G.glow(g, x0, y0, 9, KR.y, 0.8, 0.6); }      // 원반 밑에서 갈리는 땅의 불티
} });
// 8.9.48 기본기의 끝내기: 금이 벌어지는 순간 집채만 한 톱날 원반이 반쯤 땅에 박힌 채 줄을 가르며 화면 끝까지 달린다. 지나간 자리에는 톱니 자국이 이 빠진 듯 난 긴 골이 남아 금빛으로 달았다 식는다
var KRB = (K.G && K.G.store ? K.G.store() : {});
function krSaw() {      // 옆에서 본 큰 톱날 (한 번 구워 둔다)
  if (KRB.s) return KRB.s; if (typeof document === 'undefined') return null; var R = 62, S = 82, cv = document.createElement('canvas'), q, i, a, b, gr, n = 22; cv.width = cv.height = S * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S); q.lineJoin = 'round';
  q.shadowColor = '#ff8a10'; q.shadowBlur = 24; q.fillStyle = KR.o; q.beginPath(); for (i = 0; i < n; i++) { a = i / n * PI * 2; b = (i + 0.72) / n * PI * 2; q.lineTo(cos(a) * R * 0.93, sin(a) * R * 0.93); q.lineTo(cos(b) * R * 1.12, sin(b) * R * 1.12); } q.closePath(); q.fill(); q.shadowBlur = 0; q.strokeStyle = '#fff3b0'; q.lineWidth = 1.6; q.stroke();      // 한쪽으로 누운 톱니
  gr = q.createRadialGradient(0, 0, 4, 0, 0, R * 0.95); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#fffbe0'); gr.addColorStop(0.58, '#ffe46a'); gr.addColorStop(0.82, '#ffb41e'); gr.addColorStop(0.95, '#fff0a0'); gr.addColorStop(1, '#ff9a1c'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 0.95, 0, PI * 2); q.fill();
  q.globalCompositeOperation = 'lighter'; q.lineCap = 'round'; for (i = 0; i < 9; i++) { a = i * 0.7; q.strokeStyle = i % 2 ? '#ffffff' : '#ffd23a'; q.globalAlpha = 0.5; q.lineWidth = 1.2 + 2.4 * hs(i, 3); q.beginPath(); q.arc(0, 0, R * (0.3 + 0.07 * i), a, a + 1 + 1.3 * hs(i, 5)); q.stroke(); }      // 도는 결
  return (KRB.s = [cv, S]);
}
function krTrench(len) {      // 톱니 자국이 난 골 (오른쪽으로 뻗는다): [식은 골, 단 빛, 너비, 반높이]
  var o = KRB[len]; if (o) return o; if (typeof document === 'undefined') return null; var W = len + 24, H = 22, pass, cv, q, i, n = Math.round(len / 9), x, s, k; o = [];
  for (pass = 0; pass < 2; pass++) { cv = document.createElement('canvas'); cv.width = W * 2; cv.height = H * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(12, H);
    function cut(h, t) { q.beginPath(); q.moveTo(0, 0); for (i = 0; i < n; i++) { x = i * 9; k = sin(PI * u01((i + 0.6) / n * 1.06)); k = Math.pow(k, 0.4); q.lineTo(x, -h * k); q.lineTo(x + 6.4, -(h + t) * k); } q.lineTo(len, 0); for (i = n - 1; i >= 0; i--) { x = i * 9; k = Math.pow(sin(PI * u01((i + 0.6) / n * 1.06)), 0.4); q.lineTo(x + 8.4, (h + t) * 0.8 * k); q.lineTo(x + 2, h * 0.8 * k); } q.closePath(); }
    if (!pass) { q.fillStyle = '#2a1c1080'; cut(7.5, 6); q.fill(); for (i = 0; i < n * 1.1; i++) { x = hs(i, 2) * len; s = 1 + 2.6 * hs(i, 4) * hs(i, 9); k = (i % 2 ? 1 : -1) * (8 + 5 * hs(i, 7)) * Math.pow(sin(PI * x / len), 0.4); q.fillStyle = '#2a1a0e'; q.beginPath(); q.ellipse(x, k + 0.8, s * 1.3, s, 0, 0, PI * 2); q.fill(); q.fillStyle = i % 3 ? '#7a5836' : '#b08a58'; q.beginPath(); q.ellipse(x - 0.3, k, s, s * 0.66, 0, 0, PI * 2); q.fill(); } q.fillStyle = '#6a4a2a'; cut(5, 5.4); q.fill(); q.fillStyle = '#140b06'; cut(4, 4.8); q.fill(); }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = KR.o; q.shadowBlur = 16; q.fillStyle = '#ff9a1c'; cut(3.4, 4.4); q.fill(); q.shadowBlur = 4; q.fillStyle = '#ffe48a'; cut(1.6, 2); q.fill(); q.fillStyle = '#ffffff'; cut(0.5, 0.6); q.fill(); }
    o.push(cv); }
  o.push(W, H); return (KRB[len] = o);
}
function krSun(R) {      // 둥글게 누운 톱니 자국 (각성 · 해처럼 이가 밖으로 난다)
  var key = 'sun' + R, o = KRB[key]; if (o) return o; if (typeof document === 'undefined') return null; var S = R + 26, pass, cv, q, i, n = 26, a, b, s; o = [];
  for (pass = 0; pass < 2; pass++) { cv = document.createElement('canvas'); cv.width = cv.height = S * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S);
    function ring(r0, r1, r2) { q.beginPath(); for (i = 0; i < n; i++) { a = i / n * PI * 2; b = (i + 0.74) / n * PI * 2; q.lineTo(cos(a) * r1, sin(a) * r1 * 0.62); q.lineTo(cos(b) * r2, sin(b) * r2 * 0.62); } q.closePath(); q.moveTo(r0, 0); q.ellipse(0, 0, r0, r0 * 0.62, 0, 0, PI * 2, true); q.fill(); }
    if (!pass) { q.fillStyle = '#2a1a0c70'; ring(R - 9, R + 5, R + 19); q.fillStyle = '#7a5632'; ring(R - 5.5, R + 2.5, R + 15); q.fillStyle = '#140b06'; ring(R - 4, R + 1, R + 13); for (i = 0; i < 34; i++) { a = hs(i, 1) * PI * 2; b = R + 12 + 9 * hs(i, 2); s = 1 + 2 * hs(i, 3) * hs(i, 5); q.fillStyle = '#2a1a0e'; q.beginPath(); q.ellipse(cos(a) * b, sin(a) * b * 0.62 + 0.7, s * 1.3, s, 0, 0, PI * 2); q.fill(); q.fillStyle = '#9a7648'; q.beginPath(); q.ellipse(cos(a) * b, sin(a) * b * 0.62, s, s * 0.66, 0, 0, PI * 2); q.fill(); } }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = KR.o; q.shadowBlur = 18; q.fillStyle = '#ff9a1c'; ring(R - 3.4, R + 0.6, R + 12); q.shadowBlur = 4; q.fillStyle = '#ffe48a'; ring(R - 2, R - 0.4, R + 7); }
    o.push(cv); }
  o.push(S); return (KRB[key] = o);
}
// 각성의 바닥과 끝동작: 한 바퀴 가른 큰 원반이 몸을 세우며 하늘로 솟아 사라지고, 땅에는 해처럼 이가 난 둥근 자국이 금빛으로 달았다 식는다
X.kind('c3kr_sun', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, B, k, al, i; y += 5;
  if (p.up) {      // 솟는 원반
    if (V.calmN) return; B = krSaw(); if (!B) return; k = Math.pow(f, 2.2); al = 1 - u01((f - 0.75) * 4); var yy = y - 14 - k * 300, sq = 0.5 + 0.5 * G.io(f * 2.2), R = 0.62 + 0.3 * f; G.streak(g, x, y, x, yy, 15 * (1 - f) + 2, KR.y, 0.8 * al); G.glow(g, x, y, 60 * (1 - f) + 10, '#fff6c0', 0.8 * (1 - f), 0.55);
    for (i = 2; i >= 0; i--) { g.save(); g.translate(x, yy + i * (10 + 60 * k)); g.scale(R, R * sq); g.rotate(t * 30); g.globalAlpha *= al * (i ? 0.18 : 0.95); if (i) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.drawImage(B[0], -B[1], -B[1], B[1] * 2, B[1] * 2); g.restore(); }
    if (!V.lite) for (i = 0; i < 12; i++) { k = (t * 2.6 + hs(i, 2)) % 1; G.streak(g, x + (hs(i, 3) - 0.5) * 90 * (0.3 + k), yy + 20 + 90 * k, x + (hs(i, 3) - 0.5) * 84 * (0.3 + k), yy + 8 + 80 * k, 1.4, i % 3 ? '#ffb41e' : '#ffffff', al * (1 - k)); }
    return; }
  B = krSun(46); if (!B) return; k = V.calmN ? 1 : G.out(u01(t / 0.35)); al = u01((p.dur - t) / 0.9); var hot = 1 - u01((t - 0.7) / 2.2), S = B[2];
  G.soft(g, x, y, 78, '#140a04', 0.5 * al * k, 0.62); g.save(); g.globalAlpha *= al; g.imageSmoothingEnabled = true; g.beginPath(); g.moveTo(x, y); g.arc(x, y, S * 1.5, -1, -1 + PI * 2 * k); g.closePath(); g.clip(); g.drawImage(B[0], x - S, y - S, S * 2, S * 2); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (0.15 + 0.85 * hot) * (0.92 + 0.08 * sin(tm * 7)); g.drawImage(B[1], x - S, y - S, S * 2, S * 2); g.restore();
  if (!V.lite) G.embers(g, x, y + 8, 110, 46, tm * 1.1, 8, KR.y, 10, al * (0.2 + 0.8 * hot));
} });
X.kind('c3kr_saw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, ca = cos(p.an), sa = sin(p.an), D = p.len, fly = 0.5, k = V.calmN ? 1 : Math.pow(u01(t / fly), 1.5), i, px, py, a, q, B;
  if (p.gl) {      // 바닥의 골
    B = krTrench(D); if (!B) return; var hot = 1 - u01((t - 0.5) / 2.3), al = u01((p.dur - t) / 0.9), w = B[2] * k; G.soft(g, x + ca * D * k * 0.5, y + 6 + sa * D * k * 0.5, 30 + D * 0.3 * k * Math.abs(ca), '#140a04', 0.4 * al, 0.5);
    g.save(); g.translate(x, y + 6); g.rotate(p.an); g.beginPath(); g.rect(-12, -B[3], w, B[3] * 2); g.clip(); g.globalAlpha *= al; g.imageSmoothingEnabled = true; g.drawImage(B[0], -12, -B[3], B[2], B[3] * 2); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.14 + 0.86 * hot; g.drawImage(B[1], -12, -B[3], B[2], B[3] * 2); g.restore();
    if (!V.lite) for (i = 0; i < 4; i++) G.embers(g, x + ca * D * (i + 0.5) / 4, y + 8 + sa * D * (i + 0.5) / 4, 40, 34, (V.calmN ? 0 : time) * 1.1, i + 4, KR.y, 3, al * (0.2 + 0.8 * hot)); return; }
  if (V.calmN) return; B = krSaw(); if (!B) return; px = x + ca * D * k; py = y + 6 + sa * D * k; a = u01(t / 0.07) * (1 - u01((t - fly) / 0.16)); q = Math.max(0.34, Math.abs(ca));
  G.streak(g, x, y + 2, px, py - 4, 9, KR.y, 0.5 * a);
  for (i = 2; i >= 0; i--) { g.save(); g.beginPath(); g.rect(px - 120, py - 200, 240, 200); g.ellipse(px, py, 66 * q, 9, 0, 0, PI * 2); g.clip(); g.translate(px - ca * i * 15, py - 12 - sa * i * 15); g.scale(q * (ca < 0 ? -1 : 1), 1); g.scale(G.back(u01(t / 0.12)), G.back(u01(t / 0.12))); g.rotate(t * 30); g.globalAlpha *= a * (i ? 0.2 : 0.93); g.imageSmoothingEnabled = true; if (i) g.globalCompositeOperation = 'lighter'; g.drawImage(B[0], -B[1], -B[1], B[1] * 2, B[1] * 2); g.restore(); }
  G.glow(g, px, py - 6, 40, '#fff6c0', 0.6 * a, 0.5);
  for (i = 0; i < (V.lite ? 8 : 20); i++) { q = (t * 3.4 + hs(i, 2)) % 1; var d = 20 + 90 * hs(i, 3), h = 30 + 90 * hs(i, 4), sx = px - ca * (24 + d * q), sy = py - sa * (24 + d * q) - h * 4 * q * (1 - q) * 0.9; G.streak(g, sx + ca * 9, sy + (1 - 2 * q) * 10 + sa * 6, sx, sy, 1.5, i % 3 ? '#ffb41e' : '#ffffff', a * (1 - q * 0.6)); }      // 뒤로 뿜는 불티의 분수
  if (!V.lite) G.debris(g, px - ca * 26, py, (t * 2.2) % 1, Math.floor(t * 2.2) + 3, '#7a5836', { n: 6, r: 30, h: 40, s: 3.4 });
} });
X.kind('kr_catch', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 돌아온 원반을 손 위에서 잡는다: 줄어드는 원반과 반짝임
  var G = K.G; if (!G || p.track.cancel) return; krDisc(g, G, x, y - 24, 15 * (1 - G.out(f)) + 1, time * 30, 1 - f); G.flare(g, x, y - 24, 16 * (1 - f) + 2, KR.w, 1 - f, 0.4); G.ring(g, x, y - 24, 4 + 22 * G.out(f), KR.y, (1 - f) * (1 - f), { w: 2, sq: 0.58 }); if (!V.lite) G.sparks(g, x, y - 24, f, 5, KR.w, { n: 8, r: 22, up: 0.3, len: 5 });
} });
// 큰 원반 (각성의 끝): 셋이 모여 커지며 둘레를 한 바퀴 가른다. 바닥에 둥근 칼자국이 금빛으로 남아 식는다
X.kind('kr_big', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.5), R = 36, a = 1 - u01((t - 0.45) / 0.12), hot = 1 - u01((t - 0.3) / 1.4), i, an;
  if (a > 0) { krDisc(g, G, x, y - 8, 12 + 26 * G.back(t / 0.2), tm * 34, a); for (i = 0; i < 2; i++) G.slash(g, x, y - 4, tm * 22 + i * PI, R, 0.3, i ? KR.w : KR.y, { arc: 2.9, w: 0.3, dir: 1, tail: 0.2, sq: 0.62 }); }
  if (t < 0.12) G.glow(g, x, y - 6, 50, '#ffffff', (1 - t / 0.12) * 0.7);
  G.ring(g, x, y + 4, 10 + 70 * G.out(e), KR.y, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.62 });
  if (!V.lite && e < 1) { G.sparks(g, x, y - 4, e, 13, KR.w, { n: 16, r: 64, up: 0.5, len: 7 }); G.debris(g, x, y + 4, u01(t / 0.8), 7, '#5a4a38', { n: 8, r: 50, h: 20, s: 2.6 }); }
  if (!V.lite && t > 0.3) G.embers(g, x, y + 10, R * 2, 40, tm, 5, KR.y, 9, hot);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('krillin', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('krillin', big, { motion: big ? '원반 셋을 거푸 던지고 모아 가르기' : '톱날 원반이 적에서 적으로 튀기',
    cast: function (c) { var a = c.kr = {}, s = c.dx < -0.05 ? -1 : 1; a.s = s; con(c); c.dim(Z + (big ? -0.35 : 0.8)).castPose(KR.y).sfx('qi').pose('back', B[0], 3); K.G.buzz(c, [10, 40, 10, 40, 10]);
      c.fx('kr_hand', { x: c.ux, y: c.uy, track: a, s: s, dur: B[0] }); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '기원참!', s: s, dur: B[0] + 0.25 }); },
    cancel: function (c) { if (c.kr) c.kr.cancel = true; },
    chain: function (c, a0, b) { if (c.krPts && !c.i) c.krPts.push(b); if (c.krd) c.krd.pts.splice(c.krd.pts.length - 1, 0, b); if (c.krc) c.krc.Q.push([b[0], b[1], null]); if (c.krg) c.krg.pts.splice(c.krg.pts.length - 1, 0, b); },      // 튀어 간 적도 원반의 길과 벌어지는 금에 넣는다
    beat: function (c, i, L) {
      var a = c.kr || (c.kr = { cancel: true }), pts = [[c.ux, c.uy - 0.9]], Q = [];
      (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) { pts.push(q); Q.push([q[0], q[1], id]); } });
      if (big && L) { c.fx('p3_kr_split', { x: c.cx, y: c.cy, track: a, d: 0.1, dur: 3.9 }); c.fx('c3kr_sun', { x: c.cx, y: c.cy, track: a, dur: 4.0 }); c.fx('kr_big', { x: c.cx, y: c.cy, track: a, dur: 2.0 }); c.at(0.5, function (c2) { if (a.cancel) return; c2.fx('c3kr_sun', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, dur: 0.75 }); c2.sfx('whirl').shake(0.2); }); c.hits(function (x, y) { c.burst(x, y - 0.2, [KR.y, KR.w], c.lite ? 2 : 5, { spd: 70, up: 30, life: 0.4 }); }, 8);
        c.boom('slash').sfx('whirl').shake(0.4).stop(0.08).flash(KR.w, 0.08).light(c.cx, c.cy, 42, KR.y, 0.7, 0.4); K.G.buzz(c, [80, 40, 150]); return; }
      if (!big && i) { var sl = sqrt((c.cx - c.ux) * (c.cx - c.ux) + (c.cy - c.uy) * (c.cy - c.uy)) || 1, sx = (c.cx - c.ux) / sl, sy = (c.cy - c.uy) / sl;
        c.fx('c3kr_saw', { x: c.ux + sx * 1.1, y: c.uy + sy * 1.1, L: 0, gl: 1, an: Math.atan2(sy, sx), len: 207, track: a, dur: 4.2 }); c.fx('c3kr_saw', { x: c.ux + sx * 1.1, y: c.uy + sy * 1.1, an: Math.atan2(sy, sx), len: 207, track: a, dur: 0.72 }); c.sfx('whirl'); c.at(0.3, function (c2) { if (!a.cancel) c2.shake(0.3).boom('quakeHit'); }); }
      // 기본의 끝: 원반이 온 길을 되짚어 돌아오며 금을 터뜨리고, 손에 잡힌다
      if (!big && i) { c.sfx('slash').boom('boom').shake(0.36).stop(0.07).flash(KR.w, 0.08).light(c.cx, c.cy, 40, KR.y, 0.7, 0.4); K.G.buzz(c, [80, 40, 150]);
        if (c.krPts && c.krPts.length > 1) { var back = c.krPts.slice().reverse(); back.push([c.ux, c.uy - 1.4]); c.fx('kr_disc', { x: back[0][0], y: back[0][1], track: a, pts: back, sd: 7, R: 17, dur: 0.46 }); c.at(0.38, function (c2) { if (!a.cancel) { c2.fx('kr_catch', { x: c.ux, y: c.uy, track: a, dur: 0.5 }); c2.sfx('tap'); } }); } c.hits(function (x, y) { c.burst(x, y - 0.2, [KR.y, KR.w], c.lite ? 2 : 4, { spd: 60, up: 30, life: 0.4 }); }, 6); return; }
      if (pts.length > 1) { var l = pts[pts.length - 1], m = pts[pts.length - 2]; pts.push([l[0] + (l[0] - m[0]) * 0.8 + 0.5, l[1] + (l[1] - m[1]) * 0.8 - 1.2]); }      // 마지막 적을 지나 날아가 사라진다
      c.krPts = pts.slice(1, -1); c.krd = c.fx('kr_disc', { x: c.ux, y: c.uy, track: a, pts: pts, sd: i * 3, R: big ? 13 : 19, dur: 0.42 }); c.krc = null;
      c.krg = c.fx('c3kr_groove', { x: c.ux, y: c.uy, track: a, pts: pts.slice(), w: big ? 2 : 4.6, ow: big ? 0 : 0.75, keep: big ? 0 : 2.8, fly: 0.42 * 0.8, go: big ? 0.3 : B[1] - B[0], dur: (big ? Z - B[i] : B[1] - B[0]) + (big ? 1.3 : 0.9) });
      if (Q.length) c.krc = c.fx('kr_cut', { x: Q[0][0], y: Q[0][1], track: a, Q: Q, go: big ? 0.3 : B[1] - B[0], dur: (big ? 0.3 : B[1] - B[0]) + 1.3, d: 0.16 });
      c.sfx('whirl').shake(0.14).lunge(); K.G.buzz(c, 24);
    } });
});

// ── 손오반 (8.9.32 다시 그림): 두 손을 이마 위로 모아 빛을 키운다 (빛줄이 빨려 들고 발밑의 먼지가 밀려난다). 내리꽂듯 쏘면 굵은 빛줄기가 줄을 꿰뚫고,
//   지나간 땅에 그을린 고랑과 연기가 남는다. 각성은 등 뒤에 큰 빛 그림자가 서고 빛줄기가 두 겹으로 굵어진다. 박자와 숫자는 그대로 ──
var GH = { y: '#ffe14a', o: '#ff9a1c', w: '#fffbe0' };
X.kind('gh_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = G.io(f), a = G.env(f, 0.05, 0.04), R = (3 + 10 * k) * (p.big ? 1.3 : 1), hx = x, hy = y - 25, i, an, q;
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y + 4, 22 + 12 * k, GH.y, 0.5 + 0.3 * k); G.ring(g, x, y + 6, 10 + 30 * ((t * 1.6) % 1), GH.y, 0.45 * (1 - (t * 1.6) % 1), { w: 1.2 });
  if (!V.lite) { G.dust(g, x - 16, y + 8, (t * 0.8) % 1, 3, 0.4 * (1 - (t * 0.8) % 1)); G.dust(g, x + 16, y + 8, (t * 0.8 + 0.5) % 1, 5, 0.4 * (1 - (t * 0.8 + 0.5) % 1)); G.embers(g, x, y + 6, 30, 44, tm * 1.6, 9, GH.y, 8, 0.9); }
  if (p.big) { q = u01((f - 0.35) / 0.4); G.glow(g, x - p.s * 9, y - 22, 20, GH.w, 0.35 * q, 2.1); G.glow(g, x - p.s * 9, y - 46, 9, GH.w, 0.5 * q); G.glow(g, x - p.s * 3, y - 18, 5, '#ffffff', 0.6 * q); G.pillar(g, x - p.s * 9, y + 4, 9, 64, GH.w, 0.25 * q); }      // 등 뒤에 선 큰 빛 그림자와 어깨에 얹힌 손
  for (i = 0; i < (V.lite ? 6 : 14); i++) { an = hs(i, 6) * PI * 2; q = (t * (1.4 + hs(i, 7)) + hs(i, 8)) % 1; G.streak(g, hx + cos(an) * (R + 16 + 50 * (1 - q)), hy + sin(an) * (R + 16 + 50 * (1 - q)), hx + cos(an) * (R + 4 + 50 * (1 - q)), hy + sin(an) * (R + 4 + 50 * (1 - q)), 0.9, i % 3 ? GH.y : GH.w, 0.9 * sin(PI * q)); }
  G.ring(g, hx, hy, 40 * (1 - k) + R + 2, GH.y, 0.25 + 0.5 * k, { w: 1.2 + 1.2 * k, sq: 1 }); G.orb(g, hx, hy, R * (1 + 0.06 * sin(tm * 40)), GH.y, 1);
  if (f > 0.8) G.flare(g, hx, hy, R + 44 * (f - 0.8), GH.w, (f - 0.8) / 0.2, 0.3);
  g.restore();
} });
X.kind('gh_beam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 굵은 빛줄기: 줄기를 타는 고리와 빛살, 줄 끝의 터짐
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, hx = x + p.ca * 8, hy = y - 14 + p.sa * 4, ang = Math.atan2(p.sa, p.ca), len = p.len * G.out(t / 0.09), hold = p.dur * 0.6, w = t < 0.07 ? p.w * 1.15 * G.back(t / 0.07) : t < hold ? p.w * (1 + 0.07 * sin(tm * 52)) : p.w * (1 - G.io((t - hold) / (p.dur - hold))), nx = -p.sa, ny = p.ca, i, q, d, o, ex = hx + p.ca * len, ey = hy + p.sa * len;
  if (w < 0.3) return;
  g.save(); g.globalAlpha *= t < 0.08 ? 1 : 0.42; c3Ray(g, hx, hy, ang, len, w, [GH.o, GH.y, GH.w]); g.restore();      // 첫 번쩍임 뒤에는 적이 비치게 눌러 둔다
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 1.3; for (i = 0; i < (V.lite ? 2 : 5); i++) { q = (tm * 2.6 + i / 5) % 1; d = 12 + q * (len - 12); g.globalAlpha = 0.6 * (1 - q); g.beginPath(); g.ellipse(hx + p.ca * d, hy + p.sa * d, 3 + 3 * q, w * (0.72 + 0.5 * q), ang, 0, PI * 2); g.stroke(); } g.restore();
  if (!V.lite) for (i = 0; i < 8; i++) { q = (tm * 3.4 + hs(i, 2)) % 1; d = q * len; o = (i % 2 ? 1 : -1) * w * (0.75 + 0.7 * hs(i, 3)); G.streak(g, hx + p.ca * d + nx * o, hy + p.sa * d + ny * o, hx + p.ca * (d + 18) + nx * o, hy + p.sa * (d + 18) + ny * o, 1, GH.w, 0.8 * (1 - q)); }
  G.orb(g, hx, hy, w * 0.8, GH.y, 1); G.flare(g, hx, hy, w * 2.2, GH.w, 0.8, tm * 3);
  G.glow(g, ex, ey, w * 2.2, GH.y, 0.45); G.glow(g, ex, ey, w * 1.1, '#ffffff', 0.4); if (t < 0.4) { G.ring(g, ex, ey + 6, 8 + 40 * G.out(t / 0.4), GH.y, (1 - t / 0.4), { w: 3 * (1 - t / 0.4) + 0.8 }); if (!V.lite) G.sparks(g, ex, ey, t / 0.4, 31 + p.i, GH.w, { n: 10, r: 40, up: 0.6, len: 7 }); }
  if (t < 0.12) G.glow(g, hx + p.ca * 24, hy + p.sa * 24, 60, '#ffffff', (1 - t / 0.12) * 0.8);
} });
X.kind('gh_trench', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 그을린 고랑: 빛나다 식고, 연기가 천천히 오른다. 쏘기 전에는 겨눈 줄이 옅게 보인다
  var a = p.track, G = K.G; if (!G || a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? V.gclk - a.end : 0, fo = u01((p.dur - t) / 1.0), cool = 1 - u01(ue / 1.8), k, i, ex = x + p.ca * p.len, ey = y + p.sa * p.len;
  g.save(); g.globalAlpha *= fo;
  if (!end) { G.streak(g, x + p.ca * 10, y + p.sa * 10 + 5, ex, ey + 5, 1.2, GH.y, 0.35 * u01(t * 4)); for (i = 1; i <= 4; i++) G.glow(g, x + p.ca * p.len * i / 4.4, y + p.sa * p.len * i / 4.4 + 5, 4 + 2 * sin(tm * 6 - i), GH.y, 0.35 * u01(t * 4), 0.6); g.restore(); return; }
  for (k = 14; k < p.len + 6; k += 16) G.soft(g, x + p.ca * k, y + p.sa * k + 4, 13, '#070403', 0.75, 0.62);
  if (cool > 0) { G.streak(g, x + p.ca * 12, y + p.sa * 12 + 4, ex, ey + 4, 2.4 + 2.4 * cool, GH.o, cool); if (!V.lite) G.embers(g, x + p.ca * p.len / 2, y + p.sa * p.len / 2 + 10, Math.abs(p.ca) * p.len + 20, 36, tm, 3, GH.o, 10, cool); }
  g.restore();
  if (ue > 0.15 && !V.lite) for (i = 0; i < 4; i++) { k = u01((ue - 0.15 - i * 0.08) / 1.6); if (k > 0 && k < 1) G.dust(g, x + p.ca * p.len * (i + 0.7) / 4.4, y + p.sa * p.len * (i + 0.7) / 4.4 - 2 - 12 * k, k, i + 2, 0.45 * (1 - k) * fo, 0, ['#3a3430', '#6e6660', '#b0a8a0']); }
} });
// 빛줄기가 파고 지나간 골 (한 번 구워 둔다 · 오른쪽으로 뻗는다): 둥글게 패인 도랑, 양옆으로 밀려 올라간 흙벽, 녹아 흐르는 금빛 바닥. 끝은 둥근 구덩이
function ghGouge(len, w, hot) {
  return bake('gh_g' + len + w + hot, len + w * 4, w * 4.6, w, w * 2.3, function (q) {
    var i, n = Math.round(len / 5), E = len + w * 0.8; function band(k, jit, sd) { q.beginPath(); for (i = 0; i <= n; i++) { var u = i / n; q.lineTo(u * len, -w * k * (0.55 + 0.45 * u) + (hs(i, sd) - 0.5) * jit); } q.ellipse(E, 0, w * k * 1.55, w * k * 1.2, 0, -PI * 0.72, PI * 0.72); for (i = n; i >= 0; i--) { u = i / n; q.lineTo(u * len, w * k * (0.55 + 0.45 * u) + (hs(i, sd + 1) - 0.5) * jit); } q.closePath(); }
    if (!hot) { q.fillStyle = '#1e120870'; band(1.35, 5, 1); q.fill(); q.fillStyle = '#6e4e2c'; band(1.1, 5, 3); q.fill(); q.fillStyle = '#b48a54'; band(0.98, 3, 5); q.fill(); q.fillStyle = '#4a3018'; band(0.84, 1.4, 7); q.fill(); q.fillStyle = '#26160a'; band(0.66, 1, 9); q.fill(); q.fillStyle = '#120a04'; band(0.42, 1, 11); q.fill();
      for (i = 0; i < n * 1.6; i++) { var u = hs(i, 2), sd = i % 2 ? 1 : -1, z = 1.2 + 3.6 * hs(i, 3) * hs(i, 4), X0 = u * len, Y0 = sd * w * (1.02 + 0.34 * hs(i, 5)) * (0.55 + 0.45 * u); if (i % 5 === 0) { var a = (hs(i, 6) - 0.5) * PI * 1.3; X0 = E + cos(a) * w * 1.75; Y0 = sin(a) * w * 1.4; } q.fillStyle = '#24140a'; q.beginPath(); q.ellipse(X0, Y0 + 1, z * 1.3, z, 0, 0, PI * 2); q.fill(); q.fillStyle = i % 3 ? '#8a6438' : '#cda468'; q.beginPath(); q.ellipse(X0 - 0.4, Y0, z, z * 0.7, 0, 0, PI * 2); q.fill(); } }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#ff9a1c'; q.shadowBlur = 16; q.fillStyle = '#ff8a14'; q.globalAlpha = 0.75; band(0.6, 1, 9); q.fill(); q.shadowBlur = 4; q.globalAlpha = 1; q.fillStyle = '#ffd34a'; band(0.36, 1.4, 11); q.fill(); q.fillStyle = '#fffbe0'; band(0.15, 1, 13); q.fill(); } });
}
X.kind('c3gh_gouge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, an = Math.atan2(p.sa, p.ca), al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.9) / 2.8), k = V.calmN ? 1 : G.out(u01(t / 0.18)), D = p.len, w = p.w, ex = x + p.ca * (D + 6), ey = y + p.sa * (D + 6), e, i, q; x += p.ca * 12; y += p.sa * 12 + 6;
  if (!p.up) { for (i = 0; i < 5; i++) G.soft(g, x + p.ca * D * k * i / 4, y + p.sa * D * k * i / 4, w * 2.4, '#140a04', 0.34 * al, 0.7); g.save(); g.translate(x, y); g.scale(1, 0.84); g.rotate(Math.atan2(p.sa / 0.84, p.ca)); g.beginPath(); g.rect(-w, -w * 2.3, (D + w * 4) * k, w * 4.6); g.clip(); put(g, ghGouge(D - 18, w, 0), 0, 0, 1, 1, al); put(g, ghGouge(D - 18, w, 1), 0, 0, 1, 1, al * (0.16 + 0.84 * hot) * (0.92 + 0.08 * sin(tm * 5)), 1); g.restore();
    if (!V.lite) { for (i = 0; i < 4; i++) G.embers(g, x + p.ca * D * (i + 0.5) / 4, y + p.sa * D * (i + 0.5) / 4 + 4, 34, 46, tm * 1.1, i + 2, GH.y, 4, al * (0.2 + 0.8 * hot)); } return; }
  if (V.calmN) return; y = ey; x = ex;      // 줄 끝의 폭발: 집채만 한 빛의 구가 부풀고, 화면 위까지 빛이 서고, 흙이 솟는다
  e = u01(t / 0.62); q = 1 - u01((t - 0.34) / 0.36); c3Dome(g, x, y - 12, (p.big ? 84 : 70) * G.back(u01(t / 0.3)), q * 0.42, ['#fff6c0', GH.y, GH.o]); if (q > 0) { G.pillar(g, x, y + 4, 24 * q + 3, Math.max(150, y - V.cam.y + 30) * G.back(u01(t / 0.16)), GH.y, q * 0.9); for (i = 0; i < 3; i++) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#fffbe0'; g.globalAlpha *= q * 0.6; g.lineWidth = 1.6; g.beginPath(); g.ellipse(x, y - 12, (p.big ? 80 : 66) * (0.72 + 0.12 * i), (p.big ? 80 : 66) * (0.2 + 0.24 * i), t * (5 - i * 3), 0, PI * 1.3); g.stroke(); g.restore(); } }
  G.ring(g, x, y + 2, 16 + 130 * G.out(e), GH.y, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); i = u01((t - 0.1) / 0.6); if (i > 0) G.ring(g, x, y + 2, 10 + 90 * G.out(i), '#ffffff', (1 - i) * 0.8, { w: 2.4, sq: 0.62 });
  if (!V.lite) { G.sparks(g, x, y - 8, e, 31, GH.w, { n: 20, r: 120, up: 0.7, len: 11, w: 1.7 }); G.debris(g, x, y, u01(t / 1.1), 9, '#9a7446', { n: 12, r: 90, h: 74, s: 4.4, dark: '#2a180c' }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('gohan', big)], B = S.beats, L0 = S.len, Z = B[B.length - 1];
  K.reg('gohan', big, { motion: big ? '빛을 오래 모아 두 겹 빛줄기' : '이마 위로 빛을 모아 곧게 내리꽂기',
    cast: function (c) { var a = c.gh = {}, s = c.dx < -0.05 ? -1 : 1; con(c); c.dim(Z + (big ? -0.35 : 0.9)).castPose(GH.y).sfx('qi').pose('sink', B[0], 3); K.G.buzz(c, big ? [10, 90, 10, 90, 10, 90, 10, 90, 10, 90, 10, 90, 10] : [10, 90, 10, 90, 10, 90, 10, 90, 10]);
      c.fx('gh_trench', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 8, dur: Z + 2.6 }); c.fx('gh_charge', { x: c.ux, y: c.uy, track: a, s: s, big: big, dur: B[0] }); c.at(B[0] * 0.5, function (c2) { if (!a.cancel) c2.sfx('charge'); }); },
    cancel: function (c) { if (c.gh) c.gh.cancel = true; },
    beat: function (c, i, L) {
      var a = c.gh || (c.gh = { cancel: true }); if (!i) a.end = c.V.gclk;
      c.fx('gh_beam', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 10, w: big ? (L ? 21 : 12) : 16, i: i, dur: big && !L ? 0.45 : 0.85 });
      c.hits(function (x, y) { c.burst(x, y - 0.2, [GH.y, GH.w, GH.o], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 6);
      c.boom(L ? 'thunderBig' : 'thunder').shake(L ? 0.42 : 0.24).stop(L ? 0.08 : 0.04).flash(GH.w, L ? 0.1 : 0.05).pose('back', 0.5, 4); K.G.buzz(c, L ? [90, 30, 160, 40, 110] : [60, 30, 60]);
      if (L && big) c.fx('p3_gh_ridge', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 8, d: 0.08, dur: 4.1 });      // 산은 줄의 끝에, 구멍은 빛줄기가 지나간 줄에 (그림은 sk2_3e 의 p3_ 조각)
      if (L) { c.fx('c3gh_gouge', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 8, w: big ? 19 : 15, big: big, dur: 4.7 }); if (big) c.fx('p3_gh_ridge', { x: c.ux, y: c.uy, up: 1, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 8, d: 0.08, dur: 4.1 }); c.fx('c3gh_gouge', { x: c.ux, y: c.uy, L: 1, up: 1, track: a, ca: c.dx, sa: c.dy, len: L0 * 16 + 8, w: big ? 19 : 15, big: big, d: 0.06, dur: 1.2 }); c.wash(GH.y, 0.08, 0.6); [0.15, 0.3, 0.45].forEach(function (d, j) { c.at(d, function (c2) { if (!a.cancel) c2.shake(0.24 - 0.05 * j); }); });
        c.at(0.95, function (c2) { if (!a.cancel) c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '하아, 하아.', s: c.dx < -0.05 ? -1 : 1, dur: 0.9 }); }); }      // 다 쏜 뒤 숨을 몰아쉰다
    } });
});

// ── 천진반 (8.9.32 다시 그림): 이마의 셋째 눈이 번쩍 뜨이고 분신들이 사방으로 튀어 나간다. 네 자리에서 기가 머리 위로 모여 네모난 기공포가 내리꽂힌다.
//   네모난 고리가 퍼지고 네모난 구덩이가 빛나다 식는다 (각성은 다섯). 박자와 숫자는 그대로 ──
var TN = { o: '#ffb070', d: '#ff7a2a', w: '#ffe8c8' };
function tnPts(n, R) { var P = [], i; for (i = 0; i < n; i++) P.push([cos(i / n * PI * 2 + 0.6) * R, sin(i / n * PI * 2 + 0.6) * R * 0.62]); return P; }
function tnFrame(g, x, y, R, col, a, w) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; [[col, w * 2.6, 0.28], [col, w, 0.85], ['#ffffff', w * 0.34, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = a * L[2]; g.beginPath(); g.moveTo(x, y - R * 0.62); g.lineTo(x + R, y); g.lineTo(x, y + R * 0.62); g.lineTo(x - R, y); g.closePath(); g.stroke(); }); g.restore(); }      // 네모난 고리 (세 겹)
X.kind('tn_eye', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 셋째 눈: 이마에서 가로로 벌어지는 빛과 사방으로 튀어 나가는 분신의 자취
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, a = G.env(f, 0.06, 0.3), k = G.back(u01(t / 0.16)), e = u01((t - 0.12) / 0.3), P = tnPts(p.n, 34), i;
  G.pool(g, x, y + 4, 24, TN.o, 0.6 * a); G.glow(g, x, y - 19, 10 * k, TN.o, 0.8 * a); G.streak(g, x, y - 19, x - 15 * k, y - 19, 2, TN.w, a); G.streak(g, x, y - 19, x + 15 * k, y - 19, 2, TN.w, a); G.flare(g, x, y - 19, 5 + 7 * k, '#ffffff', a, 0);
  if (t < 0.4) G.ring(g, x, y + 6, 6 + 40 * G.out(t / 0.4), TN.o, 1 - t / 0.4, { w: 2 });
  if (e > 0) for (i = 0; i < P.length; i++) { G.streak(g, x + P[i][0] * Math.max(0, G.out(e) - 0.5), y - 8 + P[i][1] * Math.max(0, G.out(e) - 0.5), x + P[i][0] * G.out(e), y - 8 + P[i][1] * G.out(e), 4.5, TN.o, a * (1 - e * 0.6)); G.glow(g, x + P[i][0] * G.out(e), y - 8 + P[i][1] * G.out(e), 8, TN.w, a * 0.7); }
} });
X.kind('tn_ki', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 네 자리의 기가 머리 위로 모이고 (p.go 초), 네모난 기공포가 내리꽂힌다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, q = G.io(u01(t / p.go)), P = tnPts(p.n, 34), ox = x, oy = y - 44, R = 3 + 11 * q, i, h = t - p.go, e, top, sd = V.calmN ? 1 : Math.floor(time * 16);
  if (h < 0) {
    tnFrame(g, x, y + 5, 36 * (1.3 - 0.3 * q), TN.o, 0.3 + 0.5 * q, 1.2);
    for (i = 0; i < P.length; i++) { G.orb(g, x + P[i][0], y - 8 + P[i][1], 3 + 2 * sin(tm * 9 + i), TN.o, 0.9); G.beam(g, x + P[i][0], y - 8 + P[i][1], ox, oy, 0.8 + 0.8 * q, TN.o, 0.5 + 0.4 * q, tm + i); if (!V.lite && hs(i, sd) < 0.5) G.bolt(g, x + P[i][0], y - 8 + P[i][1], ox, oy, TN.w, 0.6, sd * 3 + i, { jit: 4, segs: 5, w: 0.7, fork: 0 }); }
    G.orb(g, ox, oy, R * (1 + 0.06 * sin(tm * 40)), TN.o, 1); G.ring(g, ox, oy, R + 24 * (1 - q), TN.o, 0.3 + 0.4 * q, { w: 1.2, sq: 1 }); if (q > 0.8) G.flare(g, ox, oy, R + 30 * (q - 0.8), '#ffffff', (q - 0.8) * 5, 0.78);
    return;
  }
  e = u01(h / 0.55); top = Math.max(100, y - V.cam.y + 20);
  if (h < 0.12) G.glow(g, x, y - 6, 64, '#ffffff', (1 - h / 0.12) * 0.85);
  if (h < 0.7) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - u01((h - 0.25) / 0.45)) * 0.85; var w = (18 + 8 * (p.n - 4)) * (1 - 0.5 * u01(h / 0.7)) * G.back(h / 0.1), gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, '#ff7a2a00'); gr.addColorStop(0.2, '#ff7a2a90'); gr.addColorStop(0.4, TN.w); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.6, TN.w); gr.addColorStop(0.8, '#ff7a2a90'); gr.addColorStop(1, '#ff7a2a00'); g.fillStyle = gr; g.fillRect(x - w, y + 6 - top, w * 2, top); g.restore(); }      // 네모난 빛기둥
  c3Dome(g, x, y - 4, 44 * G.back(h / 0.22), 1 - u01((h - 0.3) / 0.4), [TN.w, TN.o, TN.d]);
  tnFrame(g, x, y + 5, 14 + 84 * G.out(e), TN.o, (1 - e) * (1 - e), 5 * (1 - e) + 1); if (h > 0.08) tnFrame(g, x, y + 5, 10 + 60 * G.out(u01((h - 0.08) / 0.55)), TN.d, (1 - u01((h - 0.08) / 0.55)) * 0.8, 2.2);
  if (!V.lite && e < 1) { G.sparks(g, x, y - 4, e, 13, TN.w, { n: 16, r: 74, up: 0.6, len: 8, grav: 22 }); G.debris(g, x, y + 4, u01(h / 0.9), 17, '#5a4438', { n: 9, r: 62, h: 28, s: 3 }); }
} });
X.kind('tn_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 네모난 구덩이: 그을린 땅과 빛나다 식는 금
  var a = p.track, G = K.G; if (!G || a.cancel || a.end == null) return; var ue = V.gclk - a.end, tm = V.calmN ? 0 : time, fo = u01((p.dur - f * p.dur) / 1.0), cool = 1 - u01(ue / 2.0);
  g.save(); g.globalAlpha *= fo * u01(ue * 10); c3Scorch(g, x, y + 2, 58, 1); g.globalAlpha = fo * 0.6; g.fillStyle = '#050302'; g.beginPath(); g.moveTo(x, y + 4 - 22); g.lineTo(x + 36, y + 4); g.lineTo(x, y + 4 + 22); g.lineTo(x - 36, y + 4); g.closePath(); g.fill(); g.globalAlpha = fo;
  if (!p.bk) p.bk = c3Crater(48, [TN.d, TN.o, TN.w], 9); c3Cracks(g, p.bk, x, y + 2, cool, tm); if (cool > 0) { tnFrame(g, x, y + 4, 36, TN.d, cool * 0.8 * fo, 1.4); G.glow(g, x, y + 2, 26, TN.d, 0.5 * cool, 0.7); if (!V.lite) G.embers(g, x, y + 12, 80, 46, tm, 21, TN.o, 10, cool * 0.9); }
  g.restore();
} });
// 기공포가 판 네모난 구멍 (한 번 구워 둔다): 칼로 자른 듯 곧은 네 벽이 층층이 깊이 내려간다
function tnShaft(R) {
  return bake('tn_shaft' + R, R * 2.6, R * 1.9, R * 1.3, R * 0.86, function (q) { var i, k, sq = 0.62; function dia(r, dy) { q.beginPath(); q.moveTo(0, -r * sq + dy); q.lineTo(r, dy); q.lineTo(0, r * sq + dy); q.lineTo(-r, dy); q.closePath(); } q.fillStyle = '#1a100870'; dia(R * 1.2, 3); q.fill(); q.fillStyle = '#7a5636'; dia(R * 1.08, 1); q.fill(); q.fillStyle = '#d0a06a'; dia(R * 1.04, 0); q.fill(); q.save(); dia(R, 0); q.clip(); q.fillStyle = '#0a0503'; q.fillRect(-R, -R, R * 2, R * 2); var D = R * 0.62, C1 = ['#7c6a58', '#5e4c40', '#46362e', '#30241e', '#1e1612', '#0e0a08'], C2 = ['#b8a284', '#8c745c', '#685242', '#48382e', '#2c221c', '#14100c']; for (i = 0; i < 6; i++) { k = D * i / 6; q.fillStyle = C1[i]; q.beginPath(); q.moveTo(-R, k); q.lineTo(0, -R * sq + k); q.lineTo(0, -R * sq + k + D / 6 + 1); q.lineTo(-R, k + D / 6 + 1); q.fill(); q.fillStyle = C2[i]; q.beginPath(); q.moveTo(R, k); q.lineTo(0, -R * sq + k); q.lineTo(0, -R * sq + k + D / 6 + 1); q.lineTo(R, k + D / 6 + 1); q.fill(); } for (i = 0; i < 26; i++) { var s = i % 2 ? 1 : -1, u = hs(i, 1); q.strokeStyle = '#00000048'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(s * R * u, -R * sq * (1 - u) + D * hs(i, 2)); q.lineTo(s * R * (u - 0.12), -R * sq * (1 - u + 0.12) + D * hs(i, 2)); q.stroke(); } q.restore(); q.strokeStyle = '#ffe2b0'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(-R, 0); q.lineTo(0, R * sq); q.lineTo(R, 0); q.stroke(); for (i = 0; i < 24; i++) { u = (i + hs(i, 3)) / 24 * 4; k = Math.floor(u); u -= k; var P = [[0, -1], [1, 0], [0, 1], [-1, 0], [0, -1]], X0 = (P[k][0] + (P[k + 1][0] - P[k][0]) * u) * R * 1.14, Y0 = (P[k][1] + (P[k + 1][1] - P[k][1]) * u) * R * sq * 1.14, z = 1.4 + 3 * hs(i, 5); q.fillStyle = '#2a180c'; q.beginPath(); q.ellipse(X0, Y0 + 1, z * 1.3, z, 0, 0, PI * 2); q.fill(); q.fillStyle = '#b08250'; q.beginPath(); q.ellipse(X0, Y0, z, z * 0.7, 0, 0, PI * 2); q.fill(); } });
}
X.kind('c3tn_shaft', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, sq = 0.62, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.0) / 2.4), k = V.calmN ? 1 : G.out(u01(t / 0.12)), i, e, w, top, h, r; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.8, '#140a04', 0.5 * al, 0.62); put(g, tnShaft(R), x, y, k, k, al); G.glow(g, x, y + R * 0.26, R * 0.75, TN.o, al * (0.2 + 0.75 * hot), 0.5); G.glow(g, x, y + R * 0.3, R * 0.36, '#ffffff', al * hot * 0.8, 0.5); if (!V.lite) G.embers(g, x, y + R * 0.2, R * 1.1, 120, tm * 1.1, 8, TN.o, 13, al * (0.3 + 0.7 * hot)); return; }      // 구멍 바닥에 남은 빛
  if (V.calmN) return; top = Math.max(190, y - V.cam.y + 40); w = (1 - G.io(u01((t - 0.35) / 0.45))); h = G.out(u01(t / 0.12)) * top; r = R * w;      // 구멍과 꼭 같은 네모 기둥의 빛이 하늘까지 솟는다
  if (w > 0.02) { for (i = 0; i < 3; i++) { g.save(); g.globalCompositeOperation = 'lighter'; var gr = g.createLinearGradient(0, y, 0, y - h); gr.addColorStop(0, ['#ffb070', '#ff9a4a', '#fff4e0'][i]); gr.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = gr; g.globalAlpha *= [0.5, 0.75, 0.9][i]; var rr = r * [1, 0.9, 0.42][i]; g.beginPath(); g.moveTo(x - rr, y); if (i !== 1) { g.lineTo(x, y + rr * sq); g.lineTo(x + rr, y); } else { g.lineTo(x, y + rr * sq); g.lineTo(x, y + rr * sq - h); } g.lineTo(x + (i === 1 ? -rr : rr), y - h); if (i !== 1) g.lineTo(x - rr, y - h); g.fill(); g.restore(); } for (i = 0; i < 4; i++) { e = (t * 2.2 + i / 4) % 1; var yy = y - h * e; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#fff4e0'; g.globalAlpha *= w * (1 - e); g.lineWidth = 2; g.beginPath(); g.moveTo(x, yy - r * sq); g.lineTo(x + r, yy); g.lineTo(x, yy + r * sq); g.lineTo(x - r, yy); g.closePath(); g.stroke(); g.restore(); } }
  e = u01(t / 0.5); if (e < 1) { r = R * (1 + 1.3 * G.out(e)); g.save(); g.globalCompositeOperation = 'lighter'; [[TN.o, 9, 0.7], ['#ffffff', 3, 1]].forEach(function (L) { g.strokeStyle = L[0]; g.globalAlpha = (1 - e) * (1 - e) * L[2]; g.lineWidth = L[1] * (1 - e) + 0.8; g.beginPath(); g.moveTo(x, y - r * sq); g.lineTo(x + r, y); g.lineTo(x, y + r * sq); g.lineTo(x - r, y); g.closePath(); g.stroke(); }); g.restore(); } if (!V.lite) G.debris(g, x, y, u01(t / 1.1), 7, '#b08250', { n: 13, r: R * 1.4, h: 88, s: 4.4, dark: '#2a180c' });
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('tien', big)], B = S.beats, N = big ? 5 : 4;
  K.reg('tien', big, { motion: big ? '다섯으로 나뉘어 기공포를 한데 모으기' : '셋째 눈을 뜨고 넷으로 나뉘어 기공포',
    cast: function (c) { var a = c.tn = {}; con(c); c.dim(B[1] + (big ? -0.3 : 0.9)).castPose(TN.o).sfx('qi'); if (!c.calm) c.pose('shake', 0.4, 1); K.G.buzz(c, [20, 30, 20]);
      c.fx('tn_pit', { x: c.ux, y: c.uy, track: a, dur: B[1] + 2.6 }); c.fx('tn_eye', { x: c.ux, y: c.uy, track: a, n: N, dur: B[0] + 0.15 }); },
    cancel: function (c) { if (c.tn) c.tn.cancel = true; },
    beat: function (c, i, L) {
      var a = c.tn || (c.tn = { cancel: true }), gap = B[1] - B[0];
      if (!i) { c.hits(function (x, y) { c.burst(x, y - 0.2, [TN.o, TN.w], c.lite ? 2 : 4, { spd: 50, up: 20, life: 0.35 }); c.ring(x, y + 0.2, 12, TN.o, { dur: 0.35 }); }, 8); c.sfx('punch').boom('slash').shake(0.18).stop(0.03); K.G.buzz(c, 30);
        c.at(0.08, function (c2) { if (a.cancel) return; c2.fx('tn_ki', { x: c.ux, y: c.uy, track: a, n: N, go: gap - 0.08, dur: gap - 0.08 + 0.95 }); c2.sfx('charge').pose('rise', gap, 5); K.G.buzz(c2, [12, 80, 12, 80, 12, 80, 12, 80, 12]); }); return; }
      a.end = c.V.gclk;
      c.hits(function (x, y) { c.burst(x, y - 0.2, [TN.o, TN.w, TN.d], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 8);
      if (big) c.fx('p3_tn_frames', { x: c.ux, y: c.uy, track: a, d: 0.35, dur: 4.2 });
      c.fx('c3tn_shaft', { x: c.ux, y: c.uy, track: a, R: big ? 76 : 64, d: 0.12, dur: 4.6 }); c.fx('c3tn_shaft', { x: c.ux, y: c.uy, L: 1, up: 1, track: a, R: big ? 76 : 64, d: 0.12, dur: 1.25 });
      c.boom('boom').sfx('thunder').shake(big ? 0.45 : 0.36).stop(0.08).flash(TN.w, 0.1).wash(TN.o, 0.08, 0.6).light(c.ux, c.uy, 44, TN.o, 0.8, 0.5); K.G.buzz(c, [80, 40, 150]); c.at(0.28, function (c2) { c2.boom('quakeHit').shake(0.18); });
    } });
});
})();
