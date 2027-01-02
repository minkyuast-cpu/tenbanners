// 필살기 대개편 (sk2) 3번 몫의 둘째 묶음: 센고쿠 · 카타쿠리 · 도플라밍고 · 이노스케 · 기유 · 렌고쿠 · 젠이츠 · 아카자 · 네즈코 · 요리이치 · 교메이 · 타마요 · 볼드모트
//   설계는 docs/sk2/design-3.json, 만드는 법은 docs/sk2/BUILD.md
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;

// ───────── 센고쿠: 낙하. 금빛 큰 부처가 되고, 하늘의 큰 손바닥이 예고한 땅을 짓누른다 ─────────
K.hero('sengoku', { arch: 'fall', c: ['#ffcf4a', '#5a3a08', '#fff6cf'],
  base: { name: '대불의 몸', tg: 'tile', rng: [2, 5], area: 'r1', fx: 'fist', ic: 'brace', fall: { delay: 0.6 }, beats: [0.01],
    eff: [{ t: 'dmg', m: 1.03, b: 0 }, { t: 'knock', n: 3, b: 0 }, { t: 'wHealPct', p: 15, to: 'self', b: 0 }, { t: 'buff', s: 'atk', p: 50, dur: 12, to: 'self', b: 0 }],
    desc: '금빛 큰 부처의 몸이 되어 체력을 15% 채우고 공격 +50% (12초). 2~5칸 밖 땅에 큰 손바닥 그림자가 드리우고, 0.6초 뒤 쿵 짓눌러 둘레 1칸에 260%. 3칸 날려 보낸다.' },
  aw: { name: '불광의 손바닥', tg: 'tile', rng: [2, 5], area: 'r2', fx: 'fist', ic: 'brace', fall: { delay: 0.7 }, beats: [0.01, 0.35],
    eff: [{ t: 'dmg', m: 0.52, b: 0 }, { t: 'dmg', m: 0.35, b: 1 }, { t: 'knock', n: 4, b: 1 }, { t: 'wHealPct', p: 22, to: 'self', b: 0 }, { t: 'buff', s: 'atk', p: 70, dur: 14, to: 'self', b: 0 }],
    desc: '더 큰 금빛 부처가 되어 체력 22% 채우고 공격 +70% (14초). 0.7초 예고 뒤 큰 손바닥이 두 번 짓누른다. 둘레 2칸에 모두 320%. 4칸 날려 보낸다.' } });

// ───────── 카타쿠리: 끌어모으기. 하얀 떡이 바닥을 덮고 줄어들며 적을 가운데로 붙인다 ─────────
K.hero('katakuri', { arch: 'gather', c: ['#f4efe6', '#6a3a7a', '#ffffff'],
  base: { name: '떡 비', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'quake', ic: 'meteor', beats: [0.35, 0.7, 1.0],
    eff: [{ t: 'dmg', m: 0.77, stat: 'atk', b: 0 }, { t: 'wPullTo', n: 2, r: 2, b: 0 }, { t: 'dmg', m: 0.77, stat: 'atk', b: 1 }, { t: 'dmg', m: 0.97, stat: 'atk', b: 2 },
      { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'buff', s: 'def', p: 20, dur: 12, to: 'ally', r: 2, b: 2 }],
    desc: '팔을 땅에 꽂자 하얀 떡이 둘레 2칸을 덮고 고무줄처럼 줄어들어 적을 가운데로 끌어 붙인다. 그 위로 떡 주먹 셋이 내리꽂혀 모두 250%. 8초 둔화. 둘레 2칸 아군 방어 +20% (12초).' },
  aw: { name: '떡의 땅', tg: 'tile', rng: [2, 6], area: 'r3', fx: 'quake', ic: 'meteor', beats: [0.35, 0.75, 1.15],
    zone: { dur: 3, every: 1, k: 'wall', to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 3 }] },
    eff: [{ t: 'dmg', m: 0.95, stat: 'atk', b: 0 }, { t: 'wPullTo', n: 2, r: 3, b: 0 }, { t: 'dmg', m: 0.95, stat: 'atk', b: 1 }, { t: 'dmg', m: 1.19, stat: 'atk', b: 2 },
      { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'buff', s: 'def', p: 30, dur: 14, to: 'ally', r: 2, b: 2 }],
    desc: '땅까지 떡으로 바꿔 둘레 3칸의 적을 끌어 붙이고 떡 창 셋으로 모두 310%. 10초 둔화, 게이지 30 깎음. 굳은 떡이 3초 남아 그 위의 적을 계속 붙잡는다. 둘레 2칸 아군 방어 +30% (14초).' } });

// ───────── 도플라밍고: 분신. 실로 짠 하얀 분신이 양옆에 서고, 하늘에서 실 새장이 내려온다 ─────────
K.pet('dofla_string', { name: '실 분신', base: 'm_archer', sprite: 'sk2_dofla_string', hp: 0.6, over: { rng: [2, 4], dtype: 'magic' }, c: ['#ff7ab8', '#2a1020', '#ffffff'] });
K.hero('doflamingo', { arch: 'clone', c: ['#ff7ab8', '#2a1020', '#ffffff'],
  base: { name: '새장', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'plague', beats: [0.35, 0.9],
    eff: [{ t: 'dmg', m: 0.86, type: 'magic', b: 0 }, { t: 'status', s: 'slow', dur: 10, b: 0 }, { t: 'gauge', v: -30, b: 0 }, { t: 'wPet', pet: 'dofla_string', n: 2, dur: 8, k: 0.5, ka: 0.45, kh: 0.5, kd: 0.8, cap: 4, b: 0 },
      { t: 'dmg', m: 1.29, type: 'magic', b: 1 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 1 }],
    desc: '손가락을 까딱이자 양옆에 실로 짠 하얀 분신 둘이 서서 8초 동안 가는 실을 쏜다. 둘레 3칸 적을 실로 꿰어 10초 둔화, 게이지 30 깎음. 하늘에서 실 새장이 내려와 조여 든다. 모두 220%, 방어 −20% (8초).' },
  aw: { name: '오색실', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'plague', beats: [0.35, 0.9, 1.4],
    eff: [{ t: 'dmg', m: 0.82, type: 'magic', b: 0 }, { t: 'status', s: 'slow', dur: 12, b: 0 }, { t: 'gauge', v: -40, b: 0 }, { t: 'wPet', pet: 'dofla_string', n: 4, dur: 10, k: 0.5, ka: 0.45, kh: 0.5, kd: 0.8, cap: 4, b: 0 },
      { t: 'dmg', m: 0.82, type: 'magic', b: 1 }, { t: 'dmg', m: 0.82, type: 'magic', b: 2 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 2 }],
    desc: '실 분신 넷이 둘러서서 10초 동안 실을 쏜다. 둘레 3칸 적을 꿰어 12초 둔화, 게이지 40 깎음. 다섯 가닥 실이 두 번 내리친다. 모두 280%, 방어 −25% (10초).' } });

// ───────── 이노스케: 휩쓸기. 두 칼을 양옆으로 펴고 팽이처럼 돌며 굴러간다 ─────────
K.hero('tanjiru', { arch: 'sweep', c: ['#52a3db', '#1a2a3a', '#dfffff'],
  base: { name: '저돌맹진', tg: 'dir', len: 4, dash: true, fx: 'charge', ic: 'charge', beats: [0.22, 0.4, 0.58, 0.78],
    eff: [{ t: 'dmg', m: 0.9, b: 0 }, { t: 'dmg', m: 0.9, b: 1 }, { t: 'dmg', m: 0.9, b: 2 }, { t: 'dmg', m: 1.15, b: 3 }, { t: 'knock', n: 1, b: 3 }, { t: 'buff', s: 'def', p: -20, dur: 8, b: 3 }],
    desc: '두 칼을 양옆으로 펴고 팽이처럼 돌며 직선 4칸을 굴러간다. 지나는 길을 네 번 벤다. 모두 260%. 한 칸 밀어내고 방어를 8초 동안 20% 낮춘다. 끝난 자리로 옮긴다.' },
  aw: { name: '짐승의 호흡', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'charge', beats: [0.2, 0.34, 0.48, 0.62, 0.76, 0.9, 1.25],
    eff: [{ t: 'dmg', m: 0.56, b: 0 }, { t: 'dmg', m: 0.56, b: 1 }, { t: 'dmg', m: 0.56, b: 2 }, { t: 'dmg', m: 0.56, b: 3 }, { t: 'dmg', m: 0.56, b: 4 }, { t: 'dmg', m: 0.56, b: 5 }, { t: 'dmg', m: 1.13, b: 6 },
      { t: 'knock', n: 2, b: 6 }, { t: 'buff', s: 'def', p: -25, dur: 10, b: 6 }],
    desc: '더 빠르게 돌며 직선 5칸을 굴러가 여섯 번 베고, 끝에서 두 칼을 엇갈려 내리찍는다. 모두 330%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다.' } });

// ───────── 기유: 반격. 칼을 내리고 고요한 물 위에 선다. 치는 적의 공격을 흘리고 되벤다 ─────────
K.state('giyu_hit', { k: 'gy_parry' });
K.state('giyu_calm', { every: 0.5, k: 'gy_calm', L: 0,
  pre: function (sim, v, dmg, src, o, st) {
    if (!src || src.dead || src.side === v.side || K.dist(src, v) > 2 || st.n >= (st.e.max || 3)) return dmg;
    st.n++; sim.emit({ t: 'sk2State', id: src.id, s: 'giyu_hit', on: 1, dur: 0.4, sk: st.sid });
    var d = sim.calc(v, src, (st.e.ctr || 0.6) * (v.ultP || 1)); K.deal(sim, v, src, d, v.dtype);
    return dmg * 0.3;
  },
  end: function (sim, v, st, why) { if (why !== 'time' || v.dead || !st.e.bonus || !st.n) return; K.sub(sim, v, st.sid, v, { r: 1, eff: [{ t: 'dmg', m: st.e.bonus * Math.min(4, st.n), drain: 0.4 }] }); } });
K.hero('giyu', { arch: 'counter', c: ['#3a8fe0', '#0a1a36', '#e0f2ff'],
  base: { name: '십일형 잔잔한 물결', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.15, 1.65],
    eff: [{ t: 'dmg', m: 0.69, drain: 0.3, b: 0 }, { t: 'wState', s: 'giyu_calm', dur: 1.5, max: 3, ctr: 0.6, to: 'self', b: 0 }, { t: 'dmg', m: 2.08, drain: 0.3, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '칼을 내리고 고요한 물 위에 1.5초 동안 선다. 그동안 나를 친 적의 공격을 흘려 70% 덜 받고 바로 되벤다 (셋까지, 하나마다 60%). 자세가 끝나면 둘레를 한 번에 벤다. 모두 260%, 준 피해의 30% 회복, 표식 (+20%, 8초).' },
  aw: { name: '십형 생생유전', tg: 'self', area: 'adj', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.15, 2.0, 2.15, 2.3, 2.45, 2.65],
    eff: [{ t: 'dmg', m: 0.73, drain: 0.4, b: 0 }, { t: 'wState', s: 'giyu_calm', dur: 1.8, max: 4, ctr: 0.6, bonus: 0.1, to: 'self', b: 0 },
      { t: 'dmg', m: 0.58, drain: 0.4, b: 1 }, { t: 'dmg', m: 0.58, drain: 0.4, b: 2 }, { t: 'dmg', m: 0.58, drain: 0.4, b: 3 }, { t: 'dmg', m: 0.58, drain: 0.4, b: 4 }, { t: 'dmg', m: 1.13, drain: 0.4, b: 5 },
      { t: 'status', s: 'mark', dur: 10, p: 25, b: 5 }, { t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self', b: 5 }],
    desc: '1.8초 동안 물 위에 서서 치는 적을 흘리고 되벤다 (넷까지, 하나마다 60%). 끝나면 물의 용이 둘레를 감아 다섯 번 벤다. 모두 330%, 흘려 낸 공격 하나마다 10% 더. 준 피해의 40% 회복, 표식, 내 공격 +20% (10초).' } });

// ───────── 렌고쿠: 수호수. 불길이 큰 불 호랑이가 되어 달려든다 ─────────
K.pet('rengoku_tiger', { size: 1.6, name: '불 호랑이', base: 'm_lancer', sprite: 'sk2_rengoku_tiger', hp: 1.1, over: { mv: 4 }, on: ['burn', 3, 2], c: ['#ff8a2a', '#5a1404', '#ffe07a'],
  taunt: { r: 2, dur: 3, every: 3 } });
K.pet('rengoku_tiger2', { size: 1.7, name: '불 호랑이', base: 'm_lancer', sprite: 'sk2_rengoku_tiger', hp: 1.1, over: { mv: 4 }, on: ['burn', 3, 2], c: ['#ff8a2a', '#5a1404', '#ffe07a'],
  taunt: { r: 2, dur: 3, every: 3 }, end: { r: 2, eff: [{ t: 'dmg', m: 0.5 }], push: 2 } });
K.hero('rengoku', { arch: 'beast', c: ['#ff8a2a', '#5a1404', '#ffe07a'],
  base: { name: '구형 연옥', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.4],
    eff: [{ t: 'dmg', m: 1.69, b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 10, to: 'self', b: 0 },
      { t: 'wPet', pet: 'rengoku_tiger', n: 1, dur: 8, at: 'tgt', k: 0.7, ka: 0.7, kh: 1.0, kd: 1.2, cap: 1, b: 0 }],
    desc: '칼을 어깨 위로 들자 불길이 앞으로 쏟아져 큰 불 호랑이가 된다. 호랑이는 8초 동안 적에게 달려들어 물고 할퀴며 적의 눈길을 끈다. 렌고쿠는 둘레 2칸을 한 번 베고 (175%, 두 칸 밀어냄) 공격의 100%만큼 보호막을 두른다.' },
  aw: { name: '마음을 불태워라', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.4],
    eff: [{ t: 'dmg', m: 2.27, b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'buff', s: 'shd', m: 1.4, stat: 'atk', dur: 12, to: 'self', b: 0 }, { t: 'gauge', v: 25, to: 'ally', r: 3, b: 0 },
      { t: 'wPet', pet: 'rengoku_tiger2', n: 1, dur: 10, at: 'tgt', k: 0.7, ka: 0.7, kh: 1.0, kd: 1.2, cap: 1, b: 0 }],
    desc: '불 호랑이가 10초 동안 달려들어 싸우며 눈길을 끈다. 사라질 때 둘레 2칸을 덮쳐 두 칸 밀어낸다. 렌고쿠는 둘레 2칸을 베고 (240%) 공격의 140%만큼 보호막. 둘레 3칸 아군 게이지 +25.' } });

// ───────── 젠이츠: 돌파. 졸다가 번쩍, 노란 번개 한 줄. 천둥은 한 박자 늦게 ─────────
K.hero('zenitsu', { arch: 'dash', c: ['#ffd23a', '#3a2a00', '#fffbe0'],
  base: { name: '벽력일섬', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'hoof', beats: [0.42],
    eff: [{ t: 'dmg', m: 2.5, b: 0 }, { t: 'knock', n: 2, b: 0 }],
    desc: '꾸벅 졸다가 눈 깜짝할 새 노란 번개 한 줄이 되어 직선 5칸을 지나간다. 한 박자 늦게 천둥이 치며 길 위의 적 모두에게 250%. 두 칸 밀어낸다. 줄 끝으로 자리를 옮긴다.' },
  aw: { name: '벽력일섬 육연', tg: 'dir', len: 5, dash: true, fx: 'charge', ic: 'hoof', beats: [0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.3],
    eff: [{ t: 'dmg', m: 0.55, b: 0 }, { t: 'dmg', m: 0.55, b: 1 }, { t: 'dmg', m: 0.55, b: 2 }, { t: 'dmg', m: 0.55, b: 3 }, { t: 'dmg', m: 0.55, b: 4 }, { t: 'dmg', m: 0.55, b: 5 }, { t: 'dmg', m: 1.1, b: 6 },
      { t: 'knock', n: 2, b: 6 }, { t: 'status', s: 'slow', dur: 7, b: 6 }],
    desc: '번개가 직선 5칸을 여섯 번 오가고, 마지막에 하늘에서 내리꽂힌다. 모두 320%. 두 칸 밀어내고 7초 동안 느리게 한다.' } });

// ───────── 아카자: 진. 발밑의 눈꽃 나침반이 가장 센 적부터 가리키고 주먹이 날아간다 ─────────
K.state('akaza_hit', { k: 'az_punch' });
K.state('akaza_compass', { every: 1, k: 'az_compass', L: 0,
  tick: function (sim, u, st) {
    var e = st.e, L = K.near(sim, u, 3, u, true); if (!L.length) return;
    L.sort(function (a, b) { return b.hp - a.hp || (a.id < b.id ? -1 : 1); });
    L.slice(0, e.n || 1).forEach(function (v) { sim.emit({ t: 'sk2State', id: v.id, s: 'akaza_hit', on: 1, dur: 0.35, sk: st.sid }); K.sub(sim, u, st.sid, v, { r: 0, eff: e.hit }); });
  } });
K.hero('akaza', { arch: 'field', c: ['#5ac8ff', '#1a1640', '#e8f8ff'],
  base: { name: '파괴살 나침', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.35],
    eff: [{ t: 'dmg', m: 0.6, type: 'magic', stat: 'mix', b: 0 }, { t: 'status', s: 'slow', dur: 8, b: 0 },
      { t: 'wState', s: 'akaza_compass', dur: 5.1, to: 'self', n: 2, hit: [{ t: 'dmg', m: 0.85, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 8 }, { t: 'gauge', v: -6 }], b: 0 }],
    desc: '발을 구르자 발밑에 푸른 눈꽃 나침반이 펼쳐진다 (5초, 나를 따라온다). 둘레 3칸 적에게 기공 50%, 8초 둔화. 그 뒤 1초마다 바늘이 둘레 3칸에서 가장 센 적 둘을 가리키고 곧은 주먹이 날아간다 (기공 65%, 게이지 6 깎음).' },
  aw: { name: '종식 청은난잔광', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.35],
    eff: [{ t: 'dmg', m: 0.6, type: 'magic', stat: 'mix', b: 0 }, { t: 'status', s: 'slow', dur: 10, b: 0 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 0 },
      { t: 'wState', s: 'akaza_compass2', dur: 4.1, to: 'self', n: 2, hit: [{ t: 'dmg', m: 0.82, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 10 }, { t: 'gauge', v: -5 }], b: 0 }],
    desc: '나침반이 빛나며 둘레 3칸 적에게 기공 50%, 10초 둔화, 둘레 아군 게이지 +20. 4초 동안 0.5초마다 바늘이 가장 센 적 둘을 가리키고 주먹이 쏟아진다 (기공 65%, 게이지 5 깎음).' } });
K.state('akaza_compass2', { every: 0.5, k: 'az_compass', L: 0, tick: K.STATE.akaza_compass.tick });

// ───────── 네즈코: 변신. 대나무를 물고 커져 혈귀의 발차기로 싸운다 ─────────
K.state('nezuko_end', { every: 0.5,
  end: function (sim, v, st, why) { if (why !== 'time' || v.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'nezuko_kick', on: 1, dur: 0.6, sk: st.sid }); K.sub(sim, v, st.sid, v, { r: 2, eff: [{ t: 'dmg', m: 0.45, type: 'magic', stat: 'mix' }, { t: 'status', s: 'slow', dur: 6 }], push: 2 }); } });
K.state('nezuko_kick', { k: 'nz_bloom' });
K.hero('nezuko', { arch: 'form', c: ['#ff6aa8', '#3a0a1a', '#ffd0e4'],
  base: { name: '폭혈', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.45],
    eff: [{ t: 'dmg', m: 2.08, type: 'magic', stat: 'mix', b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'gauge', v: 25, to: 'ally', r: 2, b: 0 }, { t: 'buff', s: 'def', p: 15, dur: 8, to: 'self', b: 0 },
      { t: 'wForm', dur: 8, r: 0, k: 'nz_kick', hit: [{ t: 'dmg', m: 0.22, type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 3, p: 2 }], b: 0 }],
    desc: '대나무를 꽉 물고 몸이 커진다. 분홍 불이 붙는 피를 꽃처럼 터뜨려 둘레 2칸에 기공 200%, 한 칸 밀어낸다. 둘레 2칸 아군 게이지 +25. 8초 동안 혈귀 모습: 평타가 발차기가 되어 분홍 불꽃을 붙이고 (22%), 방어 +15%.' },
  aw: { name: '해를 이긴 아이', tg: 'self', area: 'r2', side: 'enemy', fx: 'chi', ic: 'brace', beats: [0.45],
    eff: [{ t: 'dmg', m: 2.47, type: 'magic', stat: 'mix', b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'gauge', v: 35, to: 'ally', r: 3, b: 0 }, { t: 'buff', s: 'def', p: 15, dur: 10, to: 'self', b: 0 },
      { t: 'wForm', dur: 10, r: 0, k: 'nz_kick', hit: [{ t: 'dmg', m: 0.22, type: 'magic', stat: 'mix' }, { t: 'status', s: 'burn', dur: 3, p: 2 }], b: 0 }, { t: 'wState', s: 'nezuko_end', dur: 10, to: 'self', b: 0 }],
    desc: '분홍 불꽃 꽃이 크게 터져 둘레 2칸에 기공 220%. 둘레 3칸 아군 게이지 +35. 10초 동안 혈귀 모습으로 발차기에 불꽃을 붙인다. 모습이 풀릴 때 크게 걷어차 둘레 2칸에 40%, 두 칸 밀어내고 6초 둔화.' } });

// ───────── 요리이치: 난무. 칼이 해처럼 둥근 길을 끊김 없이 그린다 ─────────
function rings(n, t0, step, last) { var b = []; for (var i = 0; i < n; i++) b.push(+(t0 + i * step).toFixed(3)); b.push(last); return b; }
K.hero('yoriichi', { arch: 'flurry', c: ['#ff5a3a', '#2a0a06', '#ffe7a0'],
  base: { name: '해의 호흡 · 원무', tg: 'enemy', rng: [1, 4], fx: 'slash', ic: 'charge', beats: rings(5, 0.3, 0.12, 1.0),
    eff: [0, 1, 2, 3, 4].map(function (i) { return { t: 'dmg', m: 0.33, b: i }; }).concat([{ t: 'dmg', m: 0.33, b: 5 }, { t: 'wDmgN', m: 1, per: 0.2, cap: 6, to: 'foe', r: 1, at: 'tgt', b: 5 }, { t: 'buff', s: 'def', p: 25, dur: 10, to: 'self', b: 5 }]),
    desc: '한 적에게 조용히 뛰어들어 칼로 해처럼 둥근 길을 여섯 번 끊김 없이 그린다. 모두 160%. 마지막 원이 둘레까지 넓어져 그 둘레 1칸의 적 모두를 100% (벤 적이 많을수록 하나마다 20%씩 더). 내 방어 +25% (10초).' },
  aw: { name: '열세 번째 형', tg: 'enemy', rng: [1, 4], fx: 'slash', ic: 'charge', beats: rings(11, 0.3, 0.12, 1.85),
    eff: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return { t: 'dmg', m: 0.27, b: i }; }).concat([{ t: 'dmg', m: 0.27, b: 11 }, { t: 'wDmgN', m: 1.3, per: 0.25, cap: 6, to: 'foe', r: 1, at: 'tgt', b: 11 }, { t: 'buff', s: 'def', p: 35, dur: 12, to: 'self', b: 11 }]),
    desc: '열두 형을 끊지 않고 이어 한 적을 열두 번 벤다. 모두 200%. 마지막에 해의 원이 둘레 1칸으로 넓어져 130% (하나마다 25%씩 더). 내 방어 +35% (12초).' } });

// ───────── 교메이: 연쇄. 철구가 적에서 적으로 튀고, 사슬을 당기면 도끼가 거꾸로 돌아온다 ─────────
K.hero('gyomei', { arch: 'chain', c: ['#c8b07a', '#2a2418', '#fff0c8'],
  base: { name: '암의 호흡 · 사슬 철구', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'brace', beats: [0.3, 0.9],
    eff: [{ t: 'dmg', m: 0.6, b: 0 }, { t: 'chain', n: 2, r: 3, m: 0.6, b: 0 }, { t: 'dmg', m: 0.42, b: 1 }, { t: 'chain', n: 2, r: 3, m: 0.42, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '염주를 굴리며 철구를 던진다. 철구가 4칸 안의 적 셋을 차례로 치고 (180%), 사슬을 홱 당기면 반대쪽 손도끼가 같은 적들을 거꾸로 친다 (120%). 적마다 모두 300%. 첫 적을 밀어낸다.' },
  aw: { name: '암의 호흡 · 달군 철구', tg: 'enemy', rng: [1, 4], fx: 'fist', ic: 'brace', beats: [0.3, 1.0],
    eff: [{ t: 'dmg', m: 0.53, b: 0 }, { t: 'chain', n: 4, r: 3, m: 0.53, b: 0 }, { t: 'dmg', m: 0.36, b: 1 }, { t: 'chain', n: 4, r: 3, m: 0.36, b: 1 }, { t: 'knock', n: 2, b: 1 },
      { t: 'status', s: 'burn', dur: 6, p: 3, to: 'foe', at: 'tgt', r: 3, b: 1 }],
    desc: '철구와 도끼가 부딪혀 붉게 달아오른다. 달군 철구가 적 다섯을 차례로 치고 (225%), 도끼가 거꾸로 돌아온다 (150%). 적마다 모두 375%. 둘레 적을 불태우고 첫 적을 2칸 밀어낸다.' } });

// ───────── 타마요: 살림. 향로의 연기가 아군마다 다른 빛깔로 감긴다 ─────────
K.hero('tamayo', { arch: 'heal', c: ['#c86ad8', '#2a0a30', '#ffe6fa'],
  base: { name: '꽃향기 처방', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 0.95, 1.4],
    eff: [{ t: 'heal', m: 0.25, b: 0 }, { t: 'wFour', p: 20, dur: 12, b: 0 }, { t: 'heal', m: 0.35, b: 1 }, { t: 'heal', m: 0.5, b: 2 }],
    desc: '소매에서 작은 향로를 꺼내 피운다. 꽃잎 모양 연기가 아군마다 다른 빛깔로 감겨 병과에 맞춰 공격 · 방어 · 빠르기 · 회복 가운데 하나를 12초 동안 20% 올린다. 상처는 세 번에 걸쳐 점점 크게 메워진다 (마공의 110%).' },
  aw: { name: '오래 지은 약', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5, 0.9, 1.3, 1.7],
    eff: [{ t: 'heal', m: 0.25, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'wFour', p: 30, dur: 14, b: 0 }, { t: 'heal', m: 0.3, b: 1 }, { t: 'heal', m: 0.4, b: 2 }, { t: 'heal', m: 0.55, b: 3 }],
    desc: '오래 지은 약향을 피워 나쁜 상태를 풀고, 병과에 맞춰 하나를 14초 동안 30% 올린다. 상처는 네 번에 걸쳐 점점 크게 메워진다 (마공의 150%).' } });

// ───────── 볼드모트: 한 방. 지팡이를 천천히 들어 초록 섬광 한 줄기 ─────────
K.hero('beida', { arch: 'snipe', c: ['#3aff7a', '#06200e', '#e0ffe8'],
  base: { name: '초록 섬광', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.55],
    eff: [{ t: 'dmg', m: 3.39, type: 'magic', b: 0 }, { t: 'wCull', th: 0.15, b: 0 }, { t: 'gauge', v: -60, b: 0 }, { t: 'status', s: 'slow', dur: 8, b: 0 }],
    desc: '지팡이를 천천히 들어 한 적을 가리킨다. 둘레가 조용해지고 끝에 초록 빛이 모였다가 섬광 한 줄기가 곧게 꽂힌다. 마법 340%. 맞고 체력이 15% 아래로 떨어진 보통 적은 쓰러진다. 게이지 60 깎음, 8초 둔화.' },
  aw: { name: '일곱 조각', tg: 'enemy', rng: [1, 5], fx: 'dark', ic: 'drain', beats: [0.75],
    eff: [{ t: 'dmg', m: 4.2, type: 'magic', drain: 0.3, b: 0 }, { t: 'wCull', th: 0.2, b: 0 }, { t: 'gauge', v: -80, b: 0 }, { t: 'buff', s: 'atk', p: -30, dur: 10, b: 0 }],
    desc: '일곱 조각의 그림자가 지팡이 둘레를 돌고, 굵은 초록 섬광이 꽂힌다. 마법 420%. 맞고 체력이 20% 아래로 떨어진 보통 적은 쓰러진다. 준 피해의 30% 회복, 게이지 80 깎음, 공격 −30% (10초).' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 실 분신: 하얀 실을 촘촘히 엮은 키 큰 사람. 깃털 망토의 윤곽만 분홍 실, 얼굴은 비어 있다
  A.add('sk2_dofla_string', { g: 'pet', rim: '#ff9ad0', glow: function (g) { A.halo(g, 32, 34, 24, '#ff7ab8', 0.2); }, draw: function (g, pose, step) {
    if (pose === 'die') { for (var k = 0; k < 6; k++) line(g, [14 + k * 6, 60, 18 + k * 5, 52 - k], '#ffffff', 0.8); return; }
    var s = step === 1 ? -1.2 : step === 2 ? 1.2 : 0, at = pose === 'atk';
    A.lean(g, pose, 0.1, function () {
      P(g, B([10, 30, 20, 20, 32, 18, 44, 20, 54, 30, 50, 52, 32, 56, 14, 52]), '#ff7ab8', 0.6, 0.3);      // 깃털 망토의 윤곽
      P(g, B([14, 32, 22, 24, 32, 22, 42, 24, 50, 32, 46, 50, 32, 53, 18, 50]), '#2a1020', 0, 0, 0);
      P(g, cap(28, 40, 26 - s, 58, 2.6), '#f4f0f6', 0.4, 0.4); P(g, cap(36, 40, 38 + s, 58, 2.6), '#f4f0f6', 0.4, 0.4);
      P(g, V([24, 22, 40, 22, 38, 42, 26, 42]), '#f4f0f6', 0.6, 0.5);
      for (var i = 0; i < 6; i++) line(g, [25 + i * 2.6, 23, 26 + i * 2.2, 41], '#d8cfe0', 0.5);      // 엮은 실
      P(g, B([26, 10, 32, 6, 38, 10, 38, 18, 32, 21, 26, 18]), '#f4f0f6', 0.6, 0.6);      // 빈 얼굴
      P(g, cap(40, 26, at ? 52 : 46, at ? 22 : 34, 2.2), '#f4f0f6', 0.4, 0.4);
      if (at) for (var j = 0; j < 4; j++) line(g, [52, 22, 64, 14 + j * 4], '#ffffff', 0.6);
    });
  } });
  // 불 호랑이: 주황 불꽃 몸, 짙은 붉은 줄무늬, 노란 눈, 꼬리 끝이 불똥
  A.add('sk2_rengoku_tiger', { g: 'pet', rim: '#ffb04a', glow: function (g) { A.halo(g, 32, 42, 28, '#ff8a2a', 0.3); }, draw: function (g, pose, step) {      // 불 호랑이 (8.9.33 다시 그림): 장면의 호랑이와 같은 붓(rgBeast)
    if (pose === 'die') { P(g, B([8, 60, 18, 54, 32, 52, 46, 54, 56, 60, 32, 63]), '#ff8a2a', 1, 0.5); dot(g, 24, 56, 2, '#ffe07a'); dot(g, 40, 57, 1.6, '#ffe07a'); return; }
    var s = step === 1 ? -1.6 : step === 2 ? 1.6 : 0, at = pose === 'atk';
    A.lean(g, pose, 0.14, function () { g.save(); g.translate(at ? 29 : 32, 45); g.scale(-1.12, 1.12); rgBeast(g, step * 0.8 + 0.3, s * 1.5, at); g.restore(); });
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2;
function tx(t) { return t * 16 + 8; }
function ell(g, x, y, rx, ry, r, a0, a1) { g.ellipse(x, y, rx > 0.01 ? rx : 0.01, ry > 0.01 ? ry : 0.01, r, a0, a1); }      // 반지름이 0 아래로 내려가도 그리기가 멈추지 않게
var b3Bake = K.w3.bake, b3Put = K.w3.put;
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function blob(g, x, y, rx, ry, col, al, wob, t, n) {
  n = n || 18; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (var i = 0; i <= n; i++) { var an = i / n * PI * 2, k = 1 + (wob || 0) * sin(an * 5 + t * 3); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rx * k, y + sin(an) * ry * k); }
  g.fill();
}
function moon(g, x, y, r, a, sw, w, col, al) {
  var n = 16, i, an; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (i = 0; i <= n; i++) { an = a - sw / 2 + sw * i / n; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * r, y + sin(an) * r); }
  for (i = n; i >= 0; i--) { an = a - sw / 2 + sw * i / n; var rr = r - w * sin(PI * i / n); g.lineTo(x + cos(an) * rr, y + sin(an) * rr); }
  g.fill();
}
function palm(g, s, col, al) {      // 펼친 손바닥 (손가락 넷 + 엄지): 가운데가 0,0
  g.globalAlpha = al; g.fillStyle = col; g.beginPath(); ell(g, 0, 4 * s, 10 * s, 11 * s, 0, 0, PI * 2); g.fill();
  for (var i = 0; i < 4; i++) { g.beginPath(); ell(g, (-7.5 + i * 5) * s, -10 * s - (i === 1 || i === 2 ? 2 * s : 0), 2.3 * s, 7 * s, 0, 0, PI * 2); g.fill(); }
  g.beginPath(); ell(g, -12 * s, 6 * s, 2.4 * s, 6 * s, -0.7, 0, PI * 2); g.fill();
}

// ── 센고쿠 (8.9.32 다시 그림 · 붓은 K.G): 발밑에 금빛 연꽃이 피고 등 뒤에 빛의 고리가 선다. 겨눈 땅에 손바닥 그림자가 드리우고 고리가 조여 오다, 하늘의 금빛 손바닥이 쿵 짓누른다.
//   손바닥과 연꽃은 그림판 fx-palmwind 의 것. 짓눌린 자리에는 금빛으로 빛나는 금과 흙먼지가 남는다. 박자와 숫자는 그대로 ──
var SG = { g: '#ffcf4a', o: '#ff9a1c', w: '#fff6cf', dk: '#140c02', du: ['#8a6a30', '#c8a860', '#f4e0a8'] };
function sgImg(g, box, x, y, w, h, a) { var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || !(a > 0)) return false; g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true; try { g.drawImage(im, box[0], box[1], box[2], box[3], x - w / 2, y - h / 2, w, h); } catch (e) {} g.restore(); return true; }
// 쓰는 이: 발밑의 연꽃(back)과 금빛으로 부푸는 몸, 등 뒤의 빛 고리와 햇살
X.kind('sg_body', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var a = fade(f, 0.1, 0.25), k = G.back(u01(f * p.dur / 0.35)), t = V.calmN ? 0 : time, i, an;
  g.save(); g.globalAlpha *= a;
  if (p.back) { G.pool(g, x, y + 4, 26, SG.g, 0.6); if (!sgImg(g, [0, 0, 160, 158], x, y + 6, 44 * k, 22 * k, 0.9)) G.ring(g, x, y + 6, 18 * k, SG.g, 0.8, { w: 2 });
    G.ring(g, x, y - 20, 15 * k, SG.g, 0.8, { w: 1.6, sq: 1 }); for (i = 0; i < 12; i++) { an = i / 12 * PI * 2 + t * 0.5; G.streak(g, x + cos(an) * 16 * k, y - 20 + sin(an) * 16 * k, x + cos(an) * (22 + 5 * (i % 2)) * k, y - 20 + sin(an) * (22 + 5 * (i % 2)) * k, 1.3, i % 2 ? SG.w : SG.g, 0.8); } }
  else { G.glow(g, x, y - 8, 22 * k, SG.g, 0.4); G.glow(g, x, y - 10, 10 * k, SG.w, 0.35); if (!V.lite) G.embers(g, x, y + 6, 30, 50, t * 1.3, 4, SG.g, 9, 0.9); if (f * p.dur < 0.4) G.ring(g, x, y + 6, 8 + 40 * G.out(f * p.dur / 0.4), SG.w, 1 - f * p.dur / 0.4, { w: 2 }); }
  g.restore();
} });
// 겨눈 땅: 손바닥 그림자와 조여 오는 금빛 고리. 짓눌린 뒤에는 빛나는 금과 눌린 자국이 남아 식는다
X.kind('sg_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 1.0), q = G.io(u01(t / p.z)), n = a.n || 0, hot = n ? 1 - u01((V.gclk - a.at[n - 1]) / 2.0) : 0, R = p.r;
  g.save(); g.globalAlpha *= u01(t * 6) * fo;
  G.soft(g, x, y + 4, R * (0.7 + 0.6 * q), SG.dk, n ? 0.8 : 0.35 + 0.4 * q, 0.62);
  if (!n) { G.ring(g, x, y + 4, R * (1.7 - 0.7 * q), SG.g, 0.3 + 0.5 * q, { w: 1.2 + q, sq: 0.6 }); G.ring(g, x, y + 4, R * 0.5 * ((t * 2.2) % 1 + 0.2), SG.w, 0.4 * (1 - (t * 2.2) % 1), { w: 0.9, sq: 0.6, core: false }); }
  else { G.crack(g, x, y, R * 1.1, 7, 0.85); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y, R * 1.1, 7, 0.9, SG.g); g.restore(); if (!V.lite) G.embers(g, x, y + 12, R * 2.2, 50, V.calmN ? 0 : time * 1.2, 8, SG.g, 12, hot); } }
  g.restore();
} });
// 하늘의 손바닥: 빛을 두르고 내려와 짓누른다. 닿는 순간 빛기둥 · 고리 · 흙먼지 · 튀는 돌
X.kind('sg_palm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, q = u01(t / p.hit), h = 130 * (1 - Math.pow(q, 3)), ht = t - p.hit, s = p.s, a = ht < 0.3 ? 0.35 + 0.65 * q : 1 - u01((ht - 0.3) / (p.dur - p.hit - 0.3)), sq = ht > 0 && ht < 0.18 ? 1 + 0.2 * sin(PI * ht / 0.18) : 1, W = 30 * s, H = 51 * s, e;
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 2, 20 * s * (0.5 + 0.5 * q), 0.4); G.glow(g, x, y - 6 - h - H * 0.3, W * 1.1, SG.g, 0.5);
  g.save(); g.translate(x, y - 2 - h); g.scale(sq, 1 / sq); if (!sgImg(g, [186, 0, 93, 159], 0, -H / 2, W, H, 1)) { g.translate(0, -H / 2); palm(g, s * 1.15, SG.w, 0.35); palm(g, s, SG.g, 1); palm(g, s * 0.6, SG.w, 0.5); } g.restore();
  g.restore();
  if (ht < 0) return; e = u01(ht / 0.55);
  if (ht < 0.12) G.glow(g, x, y - 6, 50 * s, SG.w, (1 - ht / 0.12) * 0.55);
  if (ht < 0.5) G.pillar(g, x, y + 6, 16 * s * (1 - e * 0.6), Math.max(100, y - V.cam.y + 20) * G.back(ht / 0.1), SG.g, (1 - e) * 0.6);
  G.ring(g, x, y + 5, 12 + 50 * s * G.out(e), SG.g, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.6 }); if (ht > 0.07) G.ring(g, x, y + 5, 8 + 34 * s * G.out(u01((ht - 0.07) / 0.5)), SG.w, (1 - u01((ht - 0.07) / 0.5)) * 0.7, { w: 2, sq: 0.6 });
  G.dust(g, x - 14 * s, y + 9, u01(ht / 1.2), 5, 0.42 * (1 - u01(ht / 1.2)), 0, SG.du); G.dust(g, x + 15 * s, y + 10, u01(ht / 1.4), 11, 0.38 * (1 - u01(ht / 1.4)), 0, SG.du);
  if (!V.lite && e < 1) { G.sparks(g, x, y - 2, e, 7, SG.w, { n: 14, r: 50 * s, up: 0.7, len: 7 }); G.debris(g, x, y + 4, u01(ht / 0.8), 9, '#6a5a38', { n: 9, r: 44 * s, h: 26, s: 2.8 }); }
} });
// 땅에 찍힌 큰 손자국 (한 번 구워 둔다 · 손가락이 위쪽): 깊게 꺼진 손바닥과 다섯 손가락, 밀려 오른 흙 둔덕. hot 은 금빛, 2 는 기둥으로 쌓을 때 쓰는 테두리
function sgPrint(hot) {
  return b3Bake('sg_print' + hot, 156, 130, 78, 70, function (q) {
    var i, F = [[-27, -14, -43, -38, 9], [-12, -22, -17, -54, 9.6], [4, -23, 7, -58, 10], [19, -18, 29, -48, 9]];
    function hand(c, m, dy) { q.strokeStyle = q.fillStyle = c; q.lineJoin = q.lineCap = 'round'; F.forEach(function (v) { q.lineWidth = v[4] * 1.5 + m; q.beginPath(); q.moveTo(v[0], v[1] + dy); q.lineTo(v[2], v[3] * 0.92 + dy); q.stroke(); }); q.lineWidth = 15 + m; q.beginPath(); q.moveTo(26, 12 + dy); q.quadraticCurveTo(42, 4 + dy, 51, -12 + dy); q.stroke(); q.lineWidth = m; q.beginPath(); q.moveTo(-34, -10 + dy); q.quadraticCurveTo(0, -30 + dy, 28, -10 + dy); q.quadraticCurveTo(38, 16 + dy, 24, 34 + dy); q.quadraticCurveTo(-2, 44 + dy, -24, 34 + dy); q.quadraticCurveTo(-38, 14 + dy, -34, -10 + dy); q.closePath(); q.fill(); if (m > 0) q.stroke(); }
    function line(c, w) { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(-26, -4); q.quadraticCurveTo(-4, -12, 20, -6); q.moveTo(-29, 6); q.quadraticCurveTo(-4, 2, 12, 12); q.moveTo(24, -8); q.quadraticCurveTo(4, 6, 2, 32); q.stroke(); }
    if (!hot) { hand('#2a1a0870', 22, 2); for (i = 0; i < 50; i++) { var a = hs(i, 1) * PI * 2, r = 46 + 20 * hs(i, 2), z = 1.3 + 3.6 * hs(i, 3) * hs(i, 4); q.fillStyle = '#2a1a0c'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r * 0.9 - 6, z * 1.3, z, a, 0, PI * 2); q.fill(); q.fillStyle = i % 3 ? '#9a7440' : '#d0aa68'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r * 0.9 - 6.6, z, z * 0.7, a, 0, PI * 2); q.fill(); } hand('#8a6636', 12, 1); hand('#dcb878', 6.5, 1.5); hand('#1c1106', 1.6, -0.5); hand('#3a2710', 0.01, 2.5); line('#150c04', 2); }
    else { q.globalCompositeOperation = 'lighter'; if (hot === 2) { q.globalCompositeOperation = 'source-over'; hand('#ffc840', 2, 0); q.globalCompositeOperation = 'destination-out'; hand('#000', -3.4 + 0.01 > 0 ? 1 : 0.01, 0.8); } else { q.shadowColor = '#ffb020'; q.shadowBlur = 16; hand('#e09a1c', 0.5, 0); q.shadowBlur = 0; q.globalAlpha = 0.5; hand('#ffdc70', 0.01, 1); q.globalAlpha = 1; line('#ffffff', 1.5); } } });
}
X.kind('b3sg_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.9) / 2.5), k = (V.calmN ? 1 : G.back(u01(t / 0.16))) * p.s, i, n, w, h; y += 8;
  if (!p.up) { G.soft(g, x, y, 105 * p.s, '#140c02', 0.55 * al, 0.6); b3Put(g, sgPrint(0), x, y, k, k * 0.72, al); b3Put(g, sgPrint(1), x, y, k, k * 0.72, al * (0.2 + 0.55 * hot) * (0.92 + 0.08 * sin(tm * 5)), 1); G.glow(g, x, y, 90 * p.s, SG.g, al * (0.14 + 0.5 * hot), 0.6); if (!V.lite) G.embers(g, x, y, 100 * p.s, 70, tm, 5, SG.g, 12, al); return; }
  if (V.calmN) return;      // 손자국에서 그대로 솟는 손바닥 꼴의 빛기둥
  w = 1 - G.io(u01((t - 0.35) / 0.55)); h = G.out(u01(t / 0.2)); n = V.lite ? 9 : 17; if (w > 0) for (i = 0; i < n; i++) b3Put(g, sgPrint(i ? 2 : 1), x, y - i * 11 * h * p.s, k * (1 + i * 0.006), k * 0.72, w * (i ? 0.5 * (1 - i / n) + 0.06 : 0.9), 1);
  if (w > 0) G.pillar(g, x, y, 40 * p.s * w, 210 * h * p.s, SG.g, 0.55 * w); i = u01(t / 0.55); G.ring(g, x, y, 20 + 125 * p.s * out(i), SG.g, (1 - i) * (1 - i), { w: 8 * (1 - i) + 1, sq: 0.6 }); G.ring(g, x, y, 14 + 88 * p.s * out(i), '#ffffff', (1 - i) * 0.8, { w: 2.2, sq: 0.6 });
  if (!V.lite) for (i = 0; i < 9; i++) { n = i / 9 * PI * 2; G.dust(g, x + cos(n) * (48 + 70 * out(u01(t / 0.9))) * p.s, y + sin(n) * (28 + 42 * out(u01(t / 0.9))) * p.s, u01(t / 1.3), i, 0.55 * (1 - u01(t / 1.3)), false, SG.du); }
} });
K.w3.P.sghalo = function () {      // 금빛 후광 (가운데가 원점): 불꽃 테와 연꽃잎 고리, 가는 빛살. 사람의 얼굴은 그리지 않는다
  return b3Bake('sg_halo', 148, 148, 74, 74, function (q) { var i, k, a; q.shadowColor = '#ffc83a'; q.shadowBlur = 9; for (k = 0; k < 3; k++) { q.fillStyle = ['#6a3a04', '#e0981c', '#ffe88a'][k]; for (i = 0; i < 24; i++) { a = i / 24 * PI * 2; q.beginPath(); q.moveTo(cos(a - 0.14) * 54, sin(a - 0.14) * 54); q.quadraticCurveTo(cos(a - 0.1) * 66, sin(a - 0.1) * 66, cos(a + 0.05) * (72 - k * 5), sin(a + 0.05) * (72 - k * 5)); q.quadraticCurveTo(cos(a + 0.16) * 62, sin(a + 0.16) * 62, cos(a + 0.14 - k * 0.03) * 54, sin(a + 0.14 - k * 0.03) * 54); q.fill(); } q.shadowBlur = 0; } [[54, '#6a3a04', 7], [54, '#ffd24a', 4], [54, '#fff8d8', 1.2], [30, '#6a3a04', 5], [30, '#ffd24a', 2.6]].forEach(function (L) { q.strokeStyle = L[1]; q.lineWidth = L[2]; q.beginPath(); q.arc(0, 0, L[0], 0, PI * 2); q.stroke(); }); for (i = 0; i < 12; i++) { q.save(); q.rotate(i * PI / 6); q.fillStyle = '#6a3a04'; q.beginPath(); q.moveTo(0, -30); q.bezierCurveTo(-11, -38, -7, -47, 0, -53); q.bezierCurveTo(7, -47, 11, -38, 0, -30); q.fill(); var gr = q.createLinearGradient(0, -52, 0, -32); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(1, '#f0a428'); q.fillStyle = gr; q.beginPath(); q.moveTo(0, -32.5); q.bezierCurveTo(-8.4, -38, -5.4, -46, 0, -50.6); q.bezierCurveTo(5.4, -46, 8.4, -38, 0, -32.5); q.fill(); q.restore(); } for (i = 0; i < 32; i++) { a = i / 32 * PI * 2; q.strokeStyle = i % 2 ? '#ffe88a' : '#c8841a'; q.lineWidth = i % 2 ? 1.6 : 2.6; q.beginPath(); q.moveTo(cos(a) * 9, sin(a) * 9); q.lineTo(cos(a) * 27, sin(a) * 27); q.stroke(); } q.fillStyle = '#fff8d8'; q.beginPath(); q.arc(0, 0, 8, 0, PI * 2); q.fill(); });
};
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('sengoku', big)], B = S.beats, D = S.fall.delay, Z = D + B[B.length - 1];
  K.reg('sengoku', big, { motion: big ? '금빛 부처의 손바닥으로 두 번 짓누르기' : '금빛 부처가 되어 큰 손바닥으로 짓누르기',
    cast: function (c) { var a = c.sg = { n: 0, at: [] }, cx = c.cx, cy = c.cy, s = big ? 1.6 : 1.3; con(c); c.dim(Z + 0.9).castPose(SG.g).sfx('holy'); K.G.buzz(c, [14, 60, 14, 60, 14]);
      c.fx('sg_body', { x: c.ux, y: c.uy, track: a, back: 1, L: 0, dur: D + 1.2 }); c.fx('sg_body', { x: c.ux, y: c.uy, track: a, dur: D + 1.2 });
      c.fx('sg_mark', { x: cx, y: cy, track: a, r: big ? 40 : 26, z: D, dur: Z + 2.4 });
      c.fx('sg_palm', { x: cx, y: cy, track: a, s: s, hit: D + B[0], dur: D + B[0] + (big ? 0.3 : 0.8) }); c.light(c.ux, c.uy, 30, SG.g, 0.6, 0.5);
      if (big) c.at(D + B[0] + 0.12, function (c2) { if (a.cancel) return; c2.fx('sg_palm', { x: cx, y: cy, track: a, s: 1.8, hit: B[1] - B[0] - 0.12, dur: B[1] - B[0] - 0.12 + 0.8 }); c2.sfx('swoosh'); }); },
    cancel: function (c) { if (c.sg) c.sg.cancel = true; },
    beat: function (c, i, L) { var a = c.sg || (c.sg = { n: 0, at: [] }); a.at[i] = c.V.gclk; a.n = i + 1;
      c.hits(function (x, y) { c.burst(x, y - 0.3, [SG.g, SG.w, '#5a3a08'], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.5 }); }, 8);
      if (L) c.fx('w3_prop', { x: c.cx, y: c.cy, track: a, key: 'sghalo', way: 'bloom', z: big ? 0.9 : 0.82, dy: big ? 84 : 70, gy: 1, gr: 120, gl: '#ffd24a', spin: 0.22, hot: 0.28, em: '#ffe08a', d: 0.35, dur: 3.5 });
      if (!i) c.fx('b3sg_print', { x: c.cx, y: c.cy, track: a, s: big ? 0.98 : 0.84, dur: 4.6 }); if (L) c.fx('b3sg_print', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, s: big ? 1.05 : 0.84, dur: 1.4 });
      c.boom('quakeHit').sfx(L ? 'slam' : 'quakeHit').shake(L ? 0.42 : 0.26).stop(L ? 0.08 : 0.04).light(c.cx, c.cy, 44, SG.g, 0.7, 0.45); if (L) c.flash(SG.w, 0.08).wash(SG.g, 0.06, 0.5); K.G.buzz(c, L ? [80, 40, 150] : [50, 30, 70]);
      if (L) c.at(0.18, function (c2) { c2.shake(0.2); }); } });
});

// ── 카타쿠리 (8.9.32 다시 그림 · 붓은 K.G): 팔을 꽂은 자리에서 하얀 떡 줄기가 땅을 타고 가 넓게 퍼지고, 쫀득하게 줄어들며 적을 끌어 붙인다. 그 위로 떡 주먹 셋 (각성은 떡 창 셋)이 내리꽂힌다.
//   주먹은 그림판 fx-palmwind 의 주먹을 흰 떡빛으로 구워 쓴다. 박자와 숫자는 그대로 ──
var KT = { w: '#ffffff', c: '#f4efe6', s: '#d8cfc4', v: '#6a3a7a', dk: '#180c1c', du: ['#b8a8b4', '#e8e0d8', '#ffffff'] }, ktSpr = null;
function ktFist() {      // 금빛 주먹 그림을 떡빛으로 한 번 구워 둔다 (그림이 아직 안 읽혔으면 null)
  if (ktSpr) return ktSpr; var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || typeof document === 'undefined') return null;
  var cv = document.createElement('canvas'), q; cv.width = 157; cv.height = 117; q = cv.getContext('2d');
  try { q.drawImage(im, 161, 182, 157, 117, 0, 0, 157, 117); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(248,242,234,0.78)'; q.fillRect(0, 0, 157, 117); } catch (x) { return null; }
  return (ktSpr = cv);
}
X.kind('kt_mochi', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.33 다시 그림: 희고 윤기 있는 떡 (그늘 · 테 · 가운데가 밝은 몸 · 큰 윤기와 작은 반짝임 · 늘어난 결). 굳으면 금이 가고 떡가루가 날린다 (잿빛이 되지 않는다)
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, R = p.r, k = t < 0.3 ? G.back(t / 0.3) : t < 0.55 ? 1 - 0.5 * G.out((t - 0.3) / 0.25) : 0.5, al = Math.min(1, (p.dur - t) / 0.7), hard = p.big && a.end != null ? u01((V.gclk - a.end) / 0.6) : 0, tm = V.calmN ? 0 : time * (1 - hard), i, an, e, now = V.gclk, gr, rx, ry, n = 44, wob = 0.06 * (1 - hard * 0.7);
  if (p.big) k = 0.5 + (k - 0.5) * 0.5 + 0.25;      // 각성: 땅까지 떡이라 덜 줄어든다
  rx = R * k; ry = R * k * 0.49;
  function path(sx, sy, ox, oy) { g.beginPath(); for (var j = 0; j <= n; j++) { var z = j / n * PI * 2, w = 1 + wob * sin(z * 5 + tm * 1.8) + wob * 0.6 * sin(z * 3 - tm * 1.1); g[j ? 'lineTo' : 'moveTo']((ox || 0) + cos(z) * rx * sx * w, (oy || 0) + sin(z) * ry * sy * w); } g.closePath(); }
  g.save(); g.translate(x, y + 4); g.globalAlpha *= al;
  G.soft(g, 0, 3, rx * 1.3, KT.dk, 0.5, 0.55);
  g.fillStyle = '#5a3a6a'; g.globalAlpha = al * 0.55; path(1.05, 1.1, 0, 2.4); g.fill();      // 밑의 그늘
  g.globalAlpha = al; g.fillStyle = '#cdbfc9'; path(1.02, 1.04, 0, 0.8); g.fill();      // 테
  gr = g.createRadialGradient(-rx * 0.25, -ry * 0.35, 1, 0, 0, rx); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, hard > 0.5 ? '#f6efe4' : '#fbf7f1'); gr.addColorStop(0.86, hard > 0.5 ? '#eadfce' : '#efe6ea'); gr.addColorStop(1, '#d9cbd4');
  g.fillStyle = gr; path(1, 1); g.fill();      // 몸
  g.save(); path(1, 1); g.clip();
  g.strokeStyle = '#e0d4da'; g.lineWidth = 1; g.globalAlpha = al * 0.8 * (1 - hard * 0.5); for (i = 0; i < 5; i++) { g.beginPath(); g.ellipse(0, ry * 0.1, rx * (0.3 + 0.15 * i), ry * (0.3 + 0.15 * i), 0, 0.4 + i * 0.5 + tm * 0.2, 1.6 + i * 0.5 + tm * 0.2); g.stroke(); }      // 늘어난 결
  g.globalAlpha = al * 0.9 * (1 - hard * 0.6); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-rx * 0.28, -ry * 0.36, rx * 0.36, ry * 0.26, -0.3, 0, PI * 2); g.fill();      // 큰 윤기
  if (hard > 0) { g.globalAlpha = al * hard; g.strokeStyle = '#c9bba8'; g.lineWidth = 0.9; for (i = 0; i < 7; i++) { an = i * 0.9 + 0.3; g.beginPath(); g.moveTo(cos(an) * rx * 0.15, sin(an) * ry * 0.15); g.lineTo(cos(an + 0.2) * rx * 0.5, sin(an + 0.2) * ry * 0.5); g.lineTo(cos(an - 0.1) * rx * 0.86, sin(an - 0.1) * ry * 0.86); g.stroke(); } }      // 굳으며 가는 금
  g.restore();
  g.globalAlpha = al * (1 - hard); g.fillStyle = '#ffffff'; for (i = 0; i < 5; i++) { an = i * 1.9 + 0.4 + tm * 0.1; g.beginPath(); g.ellipse(cos(an) * rx * 0.55, sin(an) * ry * 0.5, rx * 0.07, ry * 0.05, 0, 0, PI * 2); g.fill(); }      // 작은 반짝임
  g.globalAlpha = al;
  if (t > 0.25 && t < 0.7) for (i = 0; i < 8; i++) { an = i / 8 * PI * 2; e = (t - 0.25) / 0.45; g.globalAlpha = al * (1 - e) * 0.9; g.lineCap = 'round'; g.strokeStyle = '#cdbfc9'; g.lineWidth = 3; g.beginPath(); g.moveTo(cos(an) * rx * 0.98, sin(an) * ry * 0.98); g.lineTo(cos(an) * R * (k + 0.28 * (1 - e)), sin(an) * R * (k + 0.28 * (1 - e)) * 0.49); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.stroke(); }      // 늘어나다 끊기는 떡 가닥
  g.globalAlpha = al;
  for (i = 0; i < a.n; i++) { e = u01((now - a.at[i]) / 0.5); if (e < 1) { G.ring(g, a.px[i], a.py[i], 6 + rx * 0.7 * G.out(e), '#ffffff', (1 - e) * 0.8, { w: 2.2 * (1 - e) + 0.6, sq: 0.49 }); G.splash(g, a.px[i], a.py[i], 14, e, i + 3, '#f8f2ea', 0.95); } }      // 꽂힐 때의 출렁임과 튀는 떡
  if (hard > 0 && !V.lite) G.embers(g, 0, ry * 0.6, rx * 1.6, 30, (V.calmN ? 0 : time) * 0.6, 5, '#ffffff', 8, hard * 0.8);      // 날리는 떡가루
  g.restore();
} });
// 떡 창 한 자루 (아래를 본다, 끝이 0,14): 꼬아 늘인 떡. 보랏빛 테 · 가로로 밝은 몸 · 꼬인 결 · 길게 흐르는 윤기
function ktSpear(g) {
  var gr = g.createLinearGradient(-7, 0, 7, 0), i; gr.addColorStop(0, '#d9cbd4'); gr.addColorStop(0.4, '#ffffff'); gr.addColorStop(0.7, '#f4efe6'); gr.addColorStop(1, '#c4b4c0');
  g.fillStyle = '#6a3a7a'; g.beginPath(); g.moveTo(-5.4, -52); g.quadraticCurveTo(0, -58, 5.4, -52); g.lineTo(7.6, -12); g.quadraticCurveTo(5, 4, 0, 16); g.quadraticCurveTo(-5, 4, -7.6, -12); g.closePath(); g.fill();
  g.fillStyle = gr; g.beginPath(); g.moveTo(-4.2, -51); g.quadraticCurveTo(0, -56, 4.2, -51); g.lineTo(6.2, -12); g.quadraticCurveTo(4, 3, 0, 13); g.quadraticCurveTo(-4, 3, -6.2, -12); g.closePath(); g.fill();
  g.strokeStyle = '#d3c5cf'; g.lineWidth = 1.1; g.lineCap = 'round'; for (i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-5.4, -46 + i * 7); g.quadraticCurveTo(0, -41 + i * 7, 5.6, -45 + i * 7); g.stroke(); }      // 꼬인 결
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-1.8, -26, 1.2, 20, 0, 0, PI * 2); g.fill(); g.beginPath(); g.ellipse(-1, 4, 1, 4, 0, 0, PI * 2); g.fill();
}
// 땅을 타고 가는 떡 줄기 (쓰는 이 → 겨눈 자리)
X.kind('kt_flow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var x1 = tx(p.x1), y1 = tx(p.y1) + 4, q = G.out(u01(f / 0.55)), a = f < 0.7 ? 1 : (1 - f) / 0.3, hx = x + (x1 - x) * q, hy = y + 6 + (y1 - y - 6) * q;
  G.streak(g, x, y + 7, hx, hy + 1, 3.6, KT.v, 0.5 * a); g.save(); g.lineCap = 'round'; g.globalAlpha *= a; g.strokeStyle = KT.c; g.lineWidth = 4.4; g.beginPath(); g.moveTo(x, y + 6); g.lineTo(hx, hy); g.stroke(); g.strokeStyle = KT.w; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y + 5); g.lineTo(hx, hy - 1); g.stroke(); g.restore();
  blob(g, hx, hy, 6, 3.4, KT.c, a, 0.1, time, 10); g.globalAlpha = 1; G.dust(g, x, y + 8, u01(f * 1.6), 2, 0.5 * a, 0, KT.du);
} });
// 내리꽂히는 떡 주먹 (각성은 떡 창): 위에서 빠르게 떨어져 찌그러지며 박히고, 떡가루와 떡 조각이 튄다
X.kind('kt_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, q = Math.pow(u01(t / p.hit), 2), h = 120 * (1 - q), hitT = t - p.hit, a = hitT < 0.25 ? 1 : 1 - u01((hitT - 0.25) / (p.dur - p.hit - 0.25)), sq = hitT > 0 && hitT < 0.2 ? 1 + 0.35 * sin(PI * hitT / 0.2) : 1, im = ktFist(), e;
  g.save(); g.globalAlpha *= a;
  if (hitT < 0) { G.shadow(g, x, y + 2, 12 * (0.4 + 0.6 * q), 0.35); }
  if (hitT < 0.16) { g.save(); g.lineCap = 'round'; g.globalAlpha *= hitT < 0 ? 1 : 1 - hitT / 0.16; g.strokeStyle = '#cdbfc9'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y - (p.spear ? 60 : 30) - h); g.lineTo(x + sin(t * 30) * 1.5, Math.min(y - 70 - h, V.cam.y - 6)); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.stroke(); g.restore(); }      // 위에서 늘어져 내려오는 떡 줄
  g.save(); g.translate(x, y - 8 - h); g.scale(sq, 1 / sq);
  if (p.spear) ktSpear(g);
  else if (im) { g.rotate(PI / 2); g.imageSmoothingEnabled = true; g.drawImage(im, -30, -16, 44, 33); }
  else { g.fillStyle = KT.v; g.beginPath(); ell(g, 0, 0, 12, 10, 0, 0, PI * 2); g.fill(); g.fillStyle = KT.c; g.beginPath(); ell(g, 0, -1, 10.6, 8.6, 0, 0, PI * 2); g.fill(); g.fillStyle = KT.w; g.beginPath(); ell(g, -3, -4, 5, 3, 0, 0, PI * 2); g.fill(); }
  g.restore(); g.restore();
  if (hitT >= 0) { e = u01(hitT / 0.5); G.ring(g, x, y + 5, 6 + 26 * G.out(e), '#ffffff', (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8 }); if (!V.lite) G.sparks(g, x, y - 2, e, (p.sd2 || 2) + 7, '#ffffff', { n: 6, r: 24, up: 0.9, len: 5, grav: 30 });
    if (!V.lite && e < 1) G.debris(g, x, y + 2, e, (p.sd2 || 2) + 4, KT.c, { n: 6, r: 26, h: 18, s: 2.6, dark: '#6a3a7a88' }); }
} });
// 마지막 꽂힘: 떡이 크게 출렁여 둘레로 왕관처럼 튀고 흰 고리가 퍼진다. 튄 떡 방울이 천천히 내려앉는다
X.kind('b3kt_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.55), i, an, k;
  G.ring(g, x, y + 5, 10 + p.r * 1.3 * G.out(e), '#ffffff', (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.55 });
  for (i = 0; i < (V.lite ? 5 : 10); i++) { an = i / 10 * PI * 2 + 0.2; G.splash(g, x + cos(an) * p.r * 0.55, y + 5 + sin(an) * p.r * 0.27, 13, u01((t - i * 0.02) / 0.7), i + 2, '#fbf7f1', 0.95); }
  if (!V.lite) for (i = 0; i < 9; i++) { k = u01(t / (0.8 + 0.5 * hs(i, 3))); an = hs(i, 5) * PI * 2; var px = x + cos(an) * p.r * 0.8 * k, py = y + 4 + sin(an) * p.r * 0.4 * k - 40 * sin(PI * k) * (0.5 + 0.5 * hs(i, 7)), a = 1 - u01((t - 1.0) / 0.5);
    g.save(); g.globalAlpha *= a; g.fillStyle = '#cdbfc9'; g.beginPath(); g.ellipse(px, py + 0.8, 3.4, 2.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#fbf7f1'; g.beginPath(); g.ellipse(px, py, 3, 2.4, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(px - 1, py - 0.8, 1.1, 0.8, 0, 0, PI * 2); g.fill(); g.restore(); }      // 튀어 오른 떡 방울 (그늘 · 떡빛 · 윤기)
} });
// 왕관처럼 튀어 오른 떡 (한 번 구워 둔다): 한 장으로 이어진 벽이 위로 갈수록 가늘어져 끝마다 둥근 방울이 맺힌다. fr 는 앞쪽의 낮은 둔덕
function ktWall(R, fr) {
  var n = fr ? 7 : 9, Hm = fr ? 26 : 128; return b3Bake('kt_wall' + R + fr, R * 3.4, Hm + R * 0.7 + 24, R * 1.7, Hm + (fr ? 4 : R * 0.62) + 12, function (q) {
    var i, a0 = fr ? 0.96 : 1.02, a1 = fr ? 0.04 : 1.98, T = []; function rim(u) { var a = (a0 + (a1 - a0) * u) * PI; return [cos(a) * R, sin(a) * R * 0.62]; } for (i = 0; i < n; i++) { var u = (i + 0.5) / n, p = rim(u), h = (fr ? 11 + 12 * hs(i, 3) : (54 + 62 * hs(i, 3)) * (0.62 + 0.42 * sin(PI * u))), lean = (u - 0.5) * (fr ? 16 : 74); T.push([p[0] + (fr ? -lean : lean) * (fr ? 0.3 : 1), p[1] - h, p[0], p[1], fr ? 5 + 2 * hs(i, 4) : 5 + 3.4 * hs(i, 4)]); }
    function path(m) { var P0 = rim(0), P1 = rim(1), k; q.beginPath(); q.moveTo(P0[0] - m, P0[1] + 6 + m); q.lineTo(P0[0] - m, P0[1] - 5 - m); for (i = 0; i < n; i++) { k = T[i]; var v = rim((i + 1) / n), v0 = rim(i / n), d = fr ? 7 : 15, w = k[4] + m; if (!i) q.lineTo(v0[0] - m, v0[1] - 6 - m); q.bezierCurveTo(k[2] + (v0[0] - k[2]) * 0.2, k[3] - d - (k[3] - k[1]) * 0.28, k[0] - w * 0.42, k[1] + w * 2.4 + 4, k[0] - w, k[1]); q.bezierCurveTo(k[0] - w, k[1] - w * 1.3, k[0] + w, k[1] - w * 1.3, k[0] + w, k[1]); q.bezierCurveTo(k[0] + w * 0.42, k[1] + w * 2.4 + 4, k[2] + (v[0] - k[2]) * 0.2, k[3] - d - (k[3] - k[1]) * 0.28, v[0], v[1] - (fr ? 5 : 11) - m); } q.lineTo(P1[0] + m, P1[1] + 6 + m); var c = fr ? 1 : -1; for (i = 20; i >= 0; i--) { var b = rim(i / 20); q.lineTo(b[0], b[1] + 7 + m * 0.5); } q.closePath(); }
    q.fillStyle = '#6a4a78'; path(1.5); q.fill(); var gr = q.createLinearGradient(0, -Hm, 0, R * 0.2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#f6eee8'); gr.addColorStop(1, fr ? '#f4ecea' : '#cdbbd4'); q.fillStyle = gr; path(0); q.fill(); q.save(); path(0); q.clip(); for (i = 0; i < n; i++) { var t = T[i]; q.strokeStyle = '#b49cc4'; q.globalAlpha = 0.6; q.lineWidth = fr ? 2 : 4; q.beginPath(); q.moveTo(t[0] + t[4] * 0.75, t[1] + 1); q.quadraticCurveTo(t[0] + t[4] * 0.5, (t[1] + t[3]) / 2, t[2] + (fr ? 5 : 11), t[3]); q.stroke(); q.strokeStyle = '#ffffff'; q.globalAlpha = 1; q.lineWidth = fr ? 1.4 : 2.2; q.beginPath(); q.moveTo(t[0] - t[4] * 0.45, t[1] - t[4] * 0.3); q.quadraticCurveTo(t[0] - t[4] * 0.3, (t[1] + t[3]) / 2, t[2] - (fr ? 3 : 7), t[3] - 3); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(t[0] - t[4] * 0.35, t[1] - t[4] * 0.35, t[4] * 0.3, t[4] * 0.42, 0.5, 0, PI * 2); q.fill(); } q.restore(); });
}
function ktPool(R) {
  return b3Bake('kt_pool' + R, R * 2.7, R * 1.8, R * 1.35, R * 0.9, function (q) { var i, a, r; q.scale(1, 0.62); function rim(k, dy) { q.beginPath(); for (i = 0; i < 80; i++) { a = i / 80 * PI * 2; r = R * k * (1 + 0.1 * sin(a * 5 + 1) * (0.5 + 0.5 * sin(a * 2)) + 0.07 * sin(a * 8 + 2)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r + dy); } q.closePath(); } q.fillStyle = '#2a183060'; rim(1.1, 5); q.fill(); q.fillStyle = '#6a4a78'; rim(1.03, 4); q.fill(); q.fillStyle = '#b8a2c6'; rim(1.0, 2.4); q.fill(); var gr = q.createRadialGradient(-R * 0.3, -R * 0.4, 0, 0, 0, R * 1.1); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#f6efe8'); gr.addColorStop(1, '#dccfdf'); q.fillStyle = gr; rim(0.98, -1.4); q.fill();
    for (i = 0; i < 13; i++) { a = hs(i, 1) * PI * 2; r = R * 0.8 * sqrt(hs(i, 2)); var z = 4 + 9 * hs(i, 3); q.save(); q.translate(cos(a) * r, sin(a) * r); q.fillStyle = '#c4b0cf'; q.beginPath(); q.ellipse(0.8, 2, z, z * 0.9, 0, 0, PI * 2); q.fill(); q.fillStyle = '#fbf6f0'; q.beginPath(); q.ellipse(0, 0, z, z * 0.86, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(-z * 0.35, -z * 0.35, z * 0.32, z * 0.2, -0.5, 0, PI * 2); q.fill(); q.restore(); }
    q.strokeStyle = '#ffffff'; q.globalAlpha = 0.85; q.lineWidth = 2.4; rim(0.9, -2); q.setLineDash([26, 40, 10, 60]); q.stroke(); });
}
X.kind('b3kt_crown', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.back(u01(t / 0.3)), i, a, h, w, q; y += 5;
  if (!p.up) { G.soft(g, x, y + 2, R * 1.7, '#1c1020', 0.45 * al, 0.62); b3Put(g, ktPool(R), x, y, k * (1 + 0.012 * sin(tm * 3)), k * (1 + 0.012 * sin(tm * 3 + 1.5)), al); if (!V.calmN) for (i = 0; i < 4; i++) { q = (tm * 0.6 + i * 0.25) % 1; a = i * 1.7 + Math.floor(tm * 0.6 + i * 0.25) * 2.1; h = R * 0.6 * hs(i, 9); w = 9 * sin(PI * Math.min(1, q * 1.25)); if (q < 0.8) { g.save(); g.globalAlpha *= al; g.fillStyle = '#c4b0cf'; g.beginPath(); g.ellipse(x + cos(a) * h, y + sin(a) * h * 0.6, w, w * 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x + cos(a) * h, y + sin(a) * h * 0.6 - 1.4, w * 0.92, w * 0.72, 0, 0, PI * 2); g.fill(); g.restore(); } } }      // 부풀었다 터지는 떡 방울
  if (V.calmN || t > 1.5) return; h = t < 0.9 ? G.back(u01(t / 0.3)) : 1 - G.io(u01((t - 0.9) / 0.5)); if (h > 0.02) b3Put(g, ktWall(R, p.up ? 1 : 0), x, y, 0.92 + 0.08 * h + 0.012 * sin(t * 15), h * (1 + 0.03 * sin(t * 13)), 1);      // 왕관처럼 튀어 오른 떡
  if (p.up) { a = u01(t / 0.5); G.ring(g, x, y, 14 + R * 1.7 * out(a), '#ffffff', (1 - a) * (1 - a), { w: 7 * (1 - a) + 1, sq: 0.62 }); if (t < 0.9) for (i = 0; i < 12; i++) { q = u01(t / (0.6 + 0.3 * hs(i, 5))); if (q >= 1) continue; a = i / 12 * PI * 2; w = 3 + 4 * hs(i, 6); g.save(); g.fillStyle = '#6a4a78'; g.beginPath(); g.arc(x + cos(a) * R * 1.5 * q, y + sin(a) * R * 0.8 * q - 90 * q * (1 - q) * 4 * (0.5 + 0.5 * hs(i, 7)), w + 0.9, 0, PI * 2); g.fill(); g.fillStyle = '#fbf6f0'; g.beginPath(); g.arc(x + cos(a) * R * 1.5 * q, y + sin(a) * R * 0.8 * q - 90 * q * (1 - q) * 4 * (0.5 + 0.5 * hs(i, 7)), w, 0, PI * 2); g.fill(); g.restore(); } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('katakuri', big)], B = S.beats, R = (big ? 3.4 : 2.5) * 16, HIT = 0.18;
  K.reg('katakuri', big, { motion: big ? '땅을 떡으로 바꿔 끌어 붙이고 떡 창 셋' : '떡으로 끌어 붙이고 떡 주먹 셋',
    cast: function (c) {
      var a = c.kt = { n: 0, at: [], px: [], py: [] }, cx = c.cx, cy = c.cy; con(c); c.dim(0.35).castPose(KT.c).sfx('slam').shake(0.12); K.G.buzz(c, [30, 40, 20]);
      c.fx('kt_flow', { x: c.ux, y: c.uy, x1: cx, y1: cy, dur: 0.55 });
      c.fx('kt_mochi', { x: cx, y: cy, track: a, r: R, big: big, d: 0.1, dur: B[2] + (big ? 3.4 : 1.6) });
      if (!c.calm) c.pose('sink', 0.3, 2);
      B.forEach(function (T, i) { c.at(T - HIT, function (c2) { if (a.cancel) return; c2.fx('kt_fist', { x: cx + (i - 1) * 0.6, y: cy + (i === 1 ? -0.5 : 0.3), track: a, spear: big, hit: HIT, sd2: i + 2, dur: HIT + 0.55 }); c2.sfx('swoosh'); }); });
    },
    cancel: function (c) { if (c.kt) c.kt.cancel = true; },
    beat: function (c, i, L) {
      var a = c.kt || (c.kt = { n: 0, at: [], px: [], py: [] }); a.at[i] = c.V.gclk; a.px[i] = (i - 1) * 0.6 * 16; a.py[i] = (i === 1 ? -0.5 : 0.3) * 16 * 0.49; a.n = i + 1; if (L) a.end = c.V.gclk;
      c.hits(function (x, y) { c.burst(x, y - 0.3, [KT.c, KT.w, KT.v], c.lite ? 2 : 5, { spd: 50, up: 40, life: 0.45, grav: 100 }); }, 8);
      c.sfx(L ? 'quakeHit' : 'slam').boom(L ? 'quakeHit' : 'slam').shake(L ? 0.34 : 0.18).stop(L ? 0.07 : 0.03).light(c.cx, c.cy, 40, KT.w, 0.5, 0.35); if (L) { c.flash(KT.w, 0.06); c.fx('b3kt_crown', { x: c.cx, y: c.cy, R: big ? 66 : 54, big: big, dur: 4.5 }); c.fx('b3kt_crown', { x: c.cx, y: c.cy, L: 1, up: 1, R: big ? 66 : 54, big: big, dur: 1.5 }); c.fx('b3kt_fin', { x: c.cx, y: c.cy, r: R, dur: 1.5 }); c.at(0.24, function (c2) { c2.shake(0.16); }); } K.G.buzz(c, L ? [80, 40, 150] : 40);
    } });
});

// ── 도플라밍고 (8.9.32 다시 그림 · 붓은 K.G): 손끝에서 빛나는 실이 뻗어 적을 꿰고, 하늘에서 실 새장이 내려와 조여 든다. 각성은 다섯 빛깔 실이 두 번 엇갈려 내리친다.
//   끝난 뒤 끊어진 실이 반짝이며 흩어지고 땅에 가는 칼금이 남는다. 박자와 숫자는 그대로 ──
var DF = { p: '#ff7ab8', l: '#ffd0e8', w: '#ffffff', dk: '#10060c', five: ['#ff5a7a', '#ffb03a', '#fff06a', '#6ae0a0', '#6ab8ff'] }, DF_R = 3.3 * 16;
function dfThread(g, x0, y0, cx, cy, x1, y1, col, a, w) {      // 실 한 가닥: 분홍 번짐 · 제 빛깔 · 흰 심
  var A = g.globalAlpha, i; g.lineCap = 'round';
  for (i = 0; i < 3; i++) { g.strokeStyle = i === 2 ? DF.w : col; g.globalAlpha = A * a * (i === 0 ? 0.25 : i === 1 ? 0.85 : 1); g.lineWidth = (i === 0 ? 3.6 : i === 1 ? 1.3 : 0.5) * (w || 1); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke(); }
  g.globalAlpha = A;
}
X.kind('df_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 1.0), end = a.end != null, ue = end ? V.gclk - a.end : 0, hot = end ? 1 - u01(ue / 1.6) : 0, R = DF_R * G.out(t / 0.3), i, an;
  g.save(); g.globalAlpha *= u01(t * 8) * fo; G.soft(g, x, y + 4, R * 1.3, DF.dk, 0.6, 0.6); G.ring(g, x, y + 4, R, DF.p, end ? 0.5 * hot : 0.45, { w: 1.1, sq: 0.45 });
  if (end) { for (i = 0; i < 5; i++) { an = -0.9 + i * 0.45; G.streak(g, x - cos(an) * R * 0.8, y + 4 - sin(an) * R * 0.36, x + cos(an) * R * 0.8, y + 4 + sin(an) * R * 0.36, 0.9, '#1a0a12', 0.8); if (hot > 0) G.streak(g, x - cos(an) * R * 0.8, y + 4 - sin(an) * R * 0.36, x + cos(an) * R * 0.8, y + 4 + sin(an) * R * 0.36, 0.8 + hot, p.big ? DF.five[i] : DF.l, hot); }
    if (!V.lite) G.drift(g, x, y + 10, R * 2, 80, V.calmN ? 0 : time, 5, [DF.w, DF.l, DF.p], 12, u01(ue * 3) * (0.3 + 0.7 * hot), { s: 2.4, fall: 0.28, sway: 9 }); }
  g.restore();
} });
X.kind('df_threads', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var a = f < 0.75 ? 1 : (1 - f) / 0.25, k = G.out(u01(f / 0.22)), L = p.to || [], t = f * p.dur;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a;
  L.forEach(function (q, i) { var ex = tx(q[0]), ey = tx(q[1]) - 6, x0 = x + (i % 3 - 1) * 2, y0 = y - 14, x1 = x0 + (ex - x0) * k, y1 = y0 + (ey - y0) * k, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 20, u = (t * 2 + i * 0.3) % 1;
    dfThread(g, x0, y0, cx, cy, x1, y1, i % 2 ? DF.l : DF.p, 1);
    G.glow(g, (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1, 2.4, DF.w, 0.9);      // 실을 타고 가는 빛
    if (k > 0.9) G.flare(g, ex, ey, 5 + 5 * (1 - u01((t - 0.2) * 3)), DF.w, 0.9, i); });
  g.restore(); G.orb(g, x, y - 14, 2.4, DF.p, a);
} });
X.kind('df_cage', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var q = G.out(u01(f / 0.3)), sq = f > 0.3 ? 1 - 0.35 * G.out(u01((f - 0.3) / 0.3)) : 1, a = f < 0.72 ? 1 : (1 - f) / 0.28, R = p.r * sq, H = 74, top = y - H - (1 - q) * 60, n = p.n || 12, t = V.calmN ? 0 : time, i, an, bx, by, back, e;
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a;
  for (back = 1; back >= 0; back--) for (i = 0; i < n; i++) { an = i / n * PI * 2 + 0.13; if ((sin(an) <= 0) !== !!back) continue; bx = x + cos(an) * R; by = y + 4 + sin(an) * R * 0.45;
    dfThread(g, x, top, x + cos(an) * R * 1.1, (top + by) / 2, bx, by - (1 - q) * 40, i % 2 ? DF.w : DF.p, back ? 0.4 : 1);
    if (!back && f > 0.3 && f < 0.7) G.glow(g, bx, by, 3 + 2 * sin(t * 20 + i), DF.w, 0.9); }
  g.restore();
  g.save(); g.globalAlpha *= a; G.ring(g, x, y + 4, R, DF.l, 0.9, { w: 1.6, sq: 0.45 }); G.flare(g, x, top, 7 + 3 * sin(t * 9), DF.w, 0.9, t);
  if (f > 0.3 && f < 0.75) { e = (f - 0.3) / 0.45; G.ring(g, x, y + 4, R * (1.3 - 0.3 * e), DF.p, (1 - e) * 0.7, { w: 2.4 * (1 - e) + 0.6, sq: 0.45 }); if (!V.lite) for (i = 0; i < 4; i++) { an = i / 4 * PI * 2 + 0.6; G.sparks(g, x + cos(an) * R, y + 4 + sin(an) * R * 0.45, e, i + 3, DF.w, { n: 4, r: 14, up: 0.8, len: 4, w: 0.9 }); } }
  g.restore();
} });
// 다섯 빛깔 실: 비스듬히 한꺼번에 내리쳐 둘레를 가른다. 맞은 자리마다 가는 칼자국 (한 조각이 모두)
X.kind('df_five', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, Q = p.Q, i, j, k, e, o, dx = p.s * 0.55, dy = 0.84, L = 150;
  for (i = 0; i < 5; i++) { k = G.out(u01((t - i * 0.02) / 0.08)); e = 1 - u01((t - 0.14 - i * 0.02) / 0.3); if (k <= 0 || e <= 0) continue; o = (i - 2) * 15 * p.s;
    G.streak(g, x + o - dx * L * 0.6, y - 4 - dy * L * 0.6, x + o - dx * L * 0.6 + dx * L * k, y - 4 - dy * L * 0.6 + dy * L * k, 2.4 * e + 0.5, DF.five[i], e); G.streak(g, x + o - dx * L * 0.6, y - 4 - dy * L * 0.6, x + o - dx * L * 0.6 + dx * L * k, y - 4 - dy * L * 0.6 + dy * L * k, 0.7, DF.w, e); }
  e = u01(t / 0.5); G.ring(g, x, y + 4, DF_R * (0.4 + 0.8 * G.out(e)), DF.l, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8, sq: 0.45 });
  for (j = 0; j < Q.length; j++) { G.slash(g, tx(Q[j][0]), tx(Q[j][1]) - 6, p.s > 0 ? 1 : 2.1, 12, u01(t / 0.4), DF.five[j % 5], { arc: 2.2, w: 0.24, dir: p.s, stay: 0.5 }); if (!V.lite) G.sparks(g, tx(Q[j][0]), tx(Q[j][1]) - 6, u01(t / 0.45), j + 2, DF.w, { n: 4, r: 16, up: 0.4, len: 4, w: 0.9 }); }
} });
// 땅에 깔린 실의 그물 (한 번 구워 둔다): 가운데에서 뻗은 날실과 처진 씨실, 마디마다 맺힌 빛. 그 밑의 땅은 실을 따라 가늘게 베였다
function dfWeb(R, five) {
  return b3Bake('df_web' + R + five, R * 2.3, R * 1.5, R * 1.15, R * 0.75, function (q) {
    var n = 15, i, j, a, b, A = [], r, pass; for (i = 0; i < n; i++) A.push((i + (hs(i, 3) - 0.5) * 0.5) / n * PI * 2); function pt(a, r) { return [cos(a) * r, sin(a) * r * 0.62]; }
    q.save(); q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.1); gr.addColorStop(0, '#2a0a20d0'); gr.addColorStop(0.8, '#1c0816a0'); gr.addColorStop(1, '#1c081600'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.1, 0, PI * 2); q.fill(); q.restore();
    for (pass = 0; pass < 3; pass++) { if (pass === 1) { q.shadowColor = '#ff5aa8'; q.shadowBlur = 7; } else q.shadowBlur = 0;
      for (i = 0; i < n; i++) { a = A[i]; b = A[(i + 1) % n] + (i === n - 1 ? PI * 2 : 0); var P = pt(a, R * (1 + 0.07 * hs(i, 5))), c = five ? DF.five[i % 5] : '#ff7ab8'; q.strokeStyle = ['#0a0308', c, '#ffffff'][pass]; q.lineWidth = [4, 2, 0.8][pass]; q.globalAlpha = [0.8, 0.9, 1][pass]; q.beginPath(); q.moveTo(0, 0); q.lineTo(P[0], P[1]); q.stroke();
        for (j = 1; j <= 6; j++) { r = R * (0.1 + 0.15 * j); var p0 = pt(a, r), p1 = pt(b, r), m = pt((a + b) / 2, r * 0.86); q.lineWidth = [3, 1.5, 0.6][pass]; q.strokeStyle = ['#0a0308', five ? DF.five[j % 5] : '#ff9ac8', '#ffffff'][pass]; q.beginPath(); q.moveTo(p0[0], p0[1]); q.quadraticCurveTo(m[0], m[1], p1[0], p1[1]); q.stroke(); } } } });
}
X.kind('b3df_web', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G.back(u01(t / 0.3)), i, a, r, q, pl = 1 + 0.018 * sin(tm * 9) * (1 - u01((t - 0.6) / 1.5)), ap, w, n, px, py; y += 6;
  if (!p.up) { b3Put(g, dfWeb(R, p.big ? 1 : 0), x, y, k * pl, k, al); b3Put(g, dfWeb(R, p.big ? 1 : 0), x, y, k * pl, k, al * (0.55 * (1 - u01((t - 0.4) / 1.4)) + 0.06), 1);
    for (i = 0; i < 6; i++) { q = (tm * 0.6 + i / 6) % 1; a = i * 1.05 + 0.2; r = R * q; G.flare(g, x + cos(a) * r, y + sin(a) * r * 0.62, 7 * sin(PI * q) + 1, '#ffffff', sin(PI * q) * al, i); } return; }      // 실을 타고 흐르는 반짝임
  if (V.calmN) return;      // 하늘의 실: 화면 위 한 점에서 그물의 끝마다 내려와 조여들고, 팽팽해진 순간 긴 실들이 사방에서 가로지르며 벤다
  ap = y - Math.max(170, y - V.cam.y - 20); w = (1 - u01((t - 0.55) / 0.3)) * u01(t / 0.06); q = G.io(u01((t - 0.12) / 0.4)); n = 20;
  if (w > 0) { for (i = 0; i < n; i++) { a = i / n * PI * 2 + tm * 0.3; r = R * (1.15 - 0.5 * q); px = x + cos(a) * r; py = y + sin(a) * r * 0.62; r = u01(t / 0.14); G.streak(g, x, ap, x + (px - x) * r, ap + (py - ap) * r, 1.5, p.big ? DF.five[i % 5] : DF.p, w * (sin(a) < 0 ? 0.55 : 0.95)); } for (i = 1; i < 5; i++) { r = (i / 5) * R * (1.15 - 0.5 * q); G.ring(g, x, ap + (y - ap) * i / 5, r, '#ffffff', w * 0.7, { w: 1.1, sq: 0.62 }); } G.ring(g, x, y, R * (1.15 - 0.5 * q), DF.p, w, { w: 2.6, sq: 0.62 }); G.flare(g, x, ap, 22, '#ffffff', w, tm); }
  for (i = 0; i < 9; i++) { q = (t - 0.46 - i * 0.03) / 0.3; if (q <= 0 || q >= 1) continue; a = [0.25, 2.7, -0.5, 1.35, -0.12, 2.2, 0.8, -0.9, 3.0][i]; r = (hs(i, 6) - 0.5) * 70; px = x - sin(a) * r; py = y - 14 + cos(a) * r * 0.7; G.streak(g, px - cos(a) * 190, py - sin(a) * 190, px + cos(a) * (190 * Math.min(1, q * 5)), py + sin(a) * (190 * Math.min(1, q * 5)), 3 * (1 - q) + 0.3, p.big ? DF.five[i % 5] : DF.l, 1 - q * q); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('doflamingo', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('doflamingo', big, { motion: big ? '실 분신 넷과 다섯 가닥 실로 내리치기' : '실 분신을 세우고 실 새장으로 조이기',
    cast: function (c) { var a = c.df = {}; con(c); c.dim(Z + 0.9).castPose(DF.p).sfx('curse'); K.G.buzz(c, 12); c.fx('df_ground', { x: c.ux, y: c.uy, track: a, big: big, dur: Z + 2.3 }); },
    cancel: function (c) { if (c.df) c.df.cancel = true; },
    beat: function (c, i, L) {
      var a = c.df || (c.df = {}), Q = [];
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [DF.p, DF.w], c.lite ? 2 : 4, { spd: 40, up: 20, life: 0.4 }); }, 8);
      if (!i) { c.fx('df_threads', { x: c.ux, y: c.uy, track: a, to: Q, dur: 0.9 }); c.sfx('whirl').shake(0.1); K.G.buzz(c, 22); return; }
      if (i === 1) c.fx('df_cage', { x: c.ux, y: c.uy, track: a, r: DF_R, n: big ? 10 : 12, dur: big ? 1.0 : 0.95 });
      if (big) c.fx('df_five', { x: c.ux, y: c.uy, track: a, Q: Q, s: i === 1 ? 1 : -1, dur: 0.6 });
      if (L) { c.fx('b3df_web', { x: c.ux, y: c.uy, track: a, R: 78, big: big, dur: 4.3 }); c.fx('b3df_web', { x: c.ux, y: c.uy, L: 1, up: 1, track: a, R: 78, big: big, dur: 1.1 }); c.at(0.48, function (c2) { if (a.cancel) return; c2.sfx('slash').shake(0.3).stop(0.05); K.G.buzz(c2, [50, 30, 110]); }); a.end = c.V.gclk; c.boom('slash').flash(DF.w, 0.06).stop(0.06).light(c.ux, c.uy, 44, DF.p, 0.6, 0.45); }
      c.sfx(L ? 'slash' : 'whirl').shake(L ? 0.3 : 0.14); K.G.buzz(c, L ? [80, 40, 150] : 24);
    } });
});

// ── 이노스케 (8.9.32 다시 그림 · 붓은 K.G): 제자리에서 돌기 시작해 흙먼지를 감아올리며 길을 굴러간다. 이 빠진 두 칼이 톱니 달린 초승달로 돌고, 땅에는 두 줄로 긁힌 자국이 남는다.
//   끝에서 엇갈린 큰 칼자국 (각성은 두 칼을 위에서 엇갈려 내리찍는다). 박자와 숫자는 그대로 ──
var INO = { b: '#52a3db', l: '#a8dcff', w: '#eaffff', dk: '#0c1014', du: ['#6a5a40', '#a8946e', '#d8c8a0'] };
// 바닥: 굴러간 만큼 두 줄로 긁힌 자국과 남은 흙먼지. 끝난 자리에는 엇갈린 칼자국이 푸르게 빛나다 식는다
X.kind('ino_track', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 1.0), q = G.out(u01((t - p.hold) / p.go) * 0.9), L = p.len * q, ca = p.ca, sa = p.sa, nx = -sa, ny = ca, k, i, hot, ex = x + ca * p.len, ey = y + sa * p.len;
  g.save(); g.globalAlpha *= fo;
  for (k = 0; k <= L; k += 12) G.soft(g, x + ca * k, y + sa * k + 5, 12, INO.dk, 0.55, 0.6);
  g.lineCap = 'round'; for (i = -1; i <= 1; i += 2) { g.strokeStyle = '#1a1410'; g.globalAlpha = fo * 0.7; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x + nx * i * 5, y + 5 + ny * i * 4); for (k = 6; k <= L; k += 6) g.lineTo(x + ca * k + nx * i * (5 + (k / 6 % 2) * 1.6), y + sa * k + 5 + ny * i * (4 + (k / 6 % 2) * 1.2)); g.stroke(); }
  g.globalAlpha = fo;
  if (!V.lite) for (k = 10; k <= L; k += 22) G.dust(g, x + ca * k, y + sa * k + 7, u01((t - p.hold - k / p.len * p.go) / 1.3), k, 0.3 * (1 - u01((t - p.hold - k / p.len * p.go) / 1.3)), 0, INO.du);
  if (a.end != null) { hot = 1 - u01((V.gclk - a.end) / 1.6); G.soft(g, ex, ey + 4, 24, INO.dk, 0.7, 0.7);
    G.soft(g, ex, ey + 4, 40, INO.dk, 0.55, 0.7); G.crack(g, ex, ey, 30, 6, 0.75); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, ex, ey, 30, 6, 0.8, INO.b); g.restore(); if (!V.lite) G.embers(g, ex, ey + 10, 70, 40, V.calmN ? 0 : time, 5, INO.l, 9, hot); }
    for (i = -1; i <= 1; i += 2) { G.streak(g, ex - 34 * i, ey - 12, ex + 34 * i, ey + 20, 2, '#1a1410', 0.85); if (hot > 0) { G.streak(g, ex - 34 * i, ey - 12, ex + 34 * i, ey + 20, 1.6 + 2.4 * hot, INO.b, hot); G.streak(g, ex + 34 * i, ey + 20, ex - 34 * i, ey - 12, 0.8, INO.w, hot * 0.8); } } }
  g.restore();
} });
// 팽이: 톱니 달린 초승달 둘이 돌고, 밑에서 흙먼지가 감겨 오른다. 뒤로 바람결이 끌린다
X.kind('ino_top', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, x1 = tx(p.x1), y1 = tx(p.y1), q = G.out(u01((t - p.hold) / p.go) * 0.9), cx = x + (x1 - x) * q, cy = y + (y1 - y) * q, a = Math.min(1, t * 10, (p.dur - t) * 8), sp = V.calmN ? 0.6 : t * 26, R = 31 * Math.min(1, 0.5 + t / p.hold * 0.5), i, k, an, A;
  g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  G.shadow(g, cx, cy + 3, 13, 0.3);
  if (!V.lite) { G.dust(g, cx, cy + 8, (t * 2.2) % 1, Math.floor(t * 2.2), 0.32, 0, INO.du); for (i = 0; i < 5; i++) { k = (t * 2.6 + i / 5) % 1; G.ring(g, cx, cy + 4 - k * 38, R * (0.45 + 0.6 * k), i % 2 ? '#d8c8a0' : INO.l, (1 - k) * 0.5, { w: 1.4, sq: 0.4, core: false }); } }      // 감겨 오르는 먼지 기둥
  if (q > 0.02 && q < 0.98) for (i = -1; i <= 1; i++) G.streak(g, cx - p.ca * (34 + 8 * i) - p.sa * i * 8, cy - 8 - p.sa * (34 + 8 * i) + p.ca * i * 6, cx - p.ca * 10, cy - 8 - p.sa * 10 + p.ca * i * 6, 1, INO.w, 0.55);
  G.glow(g, cx, cy - 8, R * 0.9, INO.b, 0.4); G.soft(g, cx, cy - 8, R * 0.8, '#0c1824', 0.35, 0.62);
  for (i = 0; i < 3; i++) G.ring(g, cx, cy - 8, R * (0.35 + 0.2 * i), INO.l, 0.28, { w: 0.9, sq: 0.62, core: false });      // 도는 바람의 원반
  for (i = 0; i < 2; i++) { G.slash(g, cx, cy - 8, sp + i * PI, R, 0.3, i ? INO.l : INO.b, { arc: 2.9, w: 0.4, dir: 1, sq: 0.62, tail: 0.2 }); G.slash(g, cx, cy - 8, sp * 0.8 + i * PI + 1.2, R * 0.66, 0.3, INO.w, { arc: 2.2, w: 0.22, dir: 1, sq: 0.62, tail: 0.2 }); }
  g.fillStyle = INO.w; g.globalAlpha = A * 0.95;      // 이 빠진 날: 초승달 바깥에 돋은 톱니
  for (i = 0; i < 2; i++) for (k = 0; k < 5; k++) { an = sp + i * PI - 0.9 + k * 0.42; g.beginPath(); g.moveTo(cx + cos(an - 0.1) * R, cy - 8 + sin(an - 0.1) * R * 0.62); g.lineTo(cx + cos(an) * (R + 6.5), cy - 8 + sin(an) * (R + 6.5) * 0.62); g.lineTo(cx + cos(an + 0.1) * R, cy - 8 + sin(an + 0.1) * R * 0.62); g.fill(); }
  g.restore();
} });
// 베인 자리들 (한 조각이 모두): 박자마다 방향이 다른 거친 칼자국 둘
X.kind('ino_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py, an; if (!G) return;
  for (j = 0; j < Q.length; j++) { px = tx(Q[j][0]); py = tx(Q[j][1]) - 6; an = p.i * 1.7 + j * 0.9;
    G.slash(g, px, py, an, 17, f, INO.b, { arc: 2.4, w: 0.34, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 }); G.slash(g, px, py, an + 0.5, 12, f, INO.w, { arc: 2, w: 0.24, dir: (p.i + j) % 2 ? 1 : -1, stay: 0.5 });
    if (!V.lite && j < 3) G.sparks(g, px, py, f, p.i * 5 + j, INO.w, { n: 3, r: 14, up: 0.4, len: 4, w: 1 }); }
} });
// 끝내기: 엇갈린 큰 칼자국과 흙먼지. 각성은 두 칼이 위에서 엇갈려 내리꽂힌다
X.kind('ino_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, e = u01(t / 0.5), i, k, Q = p.Q || [], j;
  if (p.big && t < 0.75) for (i = -1; i <= 1; i += 2) { k = Math.pow(u01(t / 0.1), 2); g.save(); g.globalAlpha *= 1 - u01((t - 0.5) / 0.25); G.blade(g, x + i * (27 + 30 * (1 - k)), y - 40 - 80 * (1 - k), i > 0 ? PI * 0.68 : PI * 0.32, 42, 3, '#c8d8e4', { hilt: '#3a3228', guard: '#8a96a0', glint: 0.8 }); g.restore(); }
  if (p.big && t < 0.8) G.pillar(g, x, y + 5, 12 * (1 - t / 0.8) + 3, Math.max(100, y - V.cam.y + 20) * G.back(t / 0.16), INO.b, (1 - u01((t - 0.3) / 0.5)) * 0.45);
  if (t < 0.55) for (i = -1; i <= 1; i += 2) { k = (p.big ? 58 : 46) * G.out(t * 8); G.streak(g, x - k * i, y - 30, x + k * i, y + 18, 7 * (1 - t / 0.55) + 0.8, INO.b, 1 - t / 0.55); G.streak(g, x + k * i, y + 18, x - k * i, y - 30, 2.4 * (1 - t / 0.55) + 0.4, INO.w, 1 - t / 0.55);      // 엇갈린 큰 칼자국
    for (j = -1; j <= 1; j += 2) G.streak(g, x - k * i * 0.8 + j * 7, y - 24 + j * 3, x + k * i * 0.8 + j * 7, y + 14 + j * 3, 1.2, INO.l, (1 - t / 0.55) * 0.7); }      // 곁에 함께 긁힌 줄
  if (!V.lite && t < 0.5) G.lines(g, x, y - 6, 26 + 30 * e, 44 + 60 * e, 12, 5, INO.w, (1 - t / 0.5) * 0.5);
  G.ring(g, x, y + 4, 12 + (p.big ? 70 : 50) * G.out(e), INO.l, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1, sq: 0.7 });
  G.dust(g, x - 9, y + 8, u01(t / 1.3), 3, 0.42 * (1 - u01(t / 1.3)), 0, INO.du); G.dust(g, x + 10, y + 10, u01(t / 1.5), 8, 0.36 * (1 - u01(t / 1.5)), 0, INO.du);
  if (!V.lite && e < 1) { G.sparks(g, x, y - 4, e, 9, INO.w, { n: 12, r: 52, up: 0.7, len: 7 }); G.debris(g, x, y + 4, u01(t / 0.8), 5, '#5a4a38', { n: 7, r: 42, h: 22, s: 2.6 }); }
  for (j = 0; j < Q.length; j++) { G.slash(g, tx(Q[j][0]), tx(Q[j][1]) - 6, j * 1.3, 15, u01(t / 0.45), INO.w, { arc: 2.5, w: 0.3, dir: 1, stay: 0.5 }); G.slash(g, tx(Q[j][0]), tx(Q[j][1]) - 6, j * 1.3 + PI / 2, 14, u01(t / 0.45), INO.l, { arc: 2.3, w: 0.26, dir: -1, stay: 0.5 }); }
} });
// 바람으로 된 멧돼지의 머리 (오른쪽을 본다 · 한 번 구워 둔다): 곤두선 갈기, 큰 엄니, 뜨거운 눈
function inoBoar(ln) {      // ln = 1 이면 윤곽과 엄니와 눈만
  return b3Bake('ino_boar' + ln, 176, 132, 96, 76, function (q) { var i, gr, ink = '#141a24';
    function head(m) { q.beginPath(); q.moveTo(-60 - m, 42 + m); q.lineTo(-92 - m, 34); q.lineTo(-66, 22); q.lineTo(-95 - m, 6); q.lineTo(-66, 1); q.lineTo(-90 - m, -22 - m); q.lineTo(-58, -19); q.lineTo(-72 - m, -46 - m); q.lineTo(-44, -36); q.lineTo(-48 - m, -66 - m); q.lineTo(-24, -46); q.lineTo(-20 - m, -71 - m); q.lineTo(-6, -46 - m); q.quadraticCurveTo(8, -42 - m, 20, -27 - m); q.quadraticCurveTo(34, -13 - m, 56, -9 - m); q.lineTo(64 + m, -11 - m); q.lineTo(68 + m, 14 + m); q.lineTo(60, 17 + m); q.quadraticCurveTo(44, 24 + m, 30, 32 + m); q.quadraticCurveTo(8, 46 + m, -14, 46 + m); q.lineTo(-24, 54 + m); q.lineTo(-32, 44 + m); q.lineTo(-48, 53 + m); q.closePath(); }
    if (ln) { q.shadowColor = '#6ac8ff'; q.shadowBlur = 9; q.strokeStyle = '#d8f2ff'; q.lineWidth = 2.6; head(0); q.stroke(); q.stroke(); q.shadowBlur = 0; } else {
    q.shadowColor = '#6ac8ff'; q.shadowBlur = 18; q.fillStyle = ink; head(1.8); q.fill(); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-40, -50, 20, 46); gr.addColorStop(0, '#5a6a80'); gr.addColorStop(0.4, '#9aa8b8'); gr.addColorStop(0.62, '#c8d2dc'); gr.addColorStop(1, '#5c6878'); q.fillStyle = gr; head(0); q.fill();
    q.save(); head(0); q.clip(); for (i = 0; i < 46; i++) { var x0 = -92 + hs(i, 1) * 96, y0 = -52 + hs(i, 2) * 100, L = 15 + 15 * hs(i, 3); q.strokeStyle = ['#3a4658', '#e6eef6', '#6ab4e0'][i % 3]; q.globalAlpha = 0.7; q.lineWidth = 1.2; q.beginPath(); q.moveTo(x0, y0); q.quadraticCurveTo(x0 + L * 0.5, y0 - 2, x0 + L, y0 + 4); q.stroke(); } q.restore(); q.globalAlpha = 1;      // 거친 털
    q.fillStyle = ink; q.beginPath(); q.moveTo(-26, -34); q.quadraticCurveTo(-36, -62, -52, -58); q.quadraticCurveTo(-52, -34, -32, -18); q.closePath(); q.fill(); q.fillStyle = '#8492a4'; q.beginPath(); q.moveTo(-28, -35); q.quadraticCurveTo(-37, -57, -49, -55); q.quadraticCurveTo(-48, -36, -33, -22); q.closePath(); q.fill(); q.fillStyle = '#d8a0a0'; q.beginPath(); q.moveTo(-31, -35); q.quadraticCurveTo(-37, -51, -45, -50); q.quadraticCurveTo(-44, -37, -34, -27); q.closePath(); q.fill();      // 귀
    q.strokeStyle = '#46505e'; q.lineWidth = 1.5; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(36 + i * 6, -11 + i * 0.6); q.quadraticCurveTo(40 + i * 6, -2, 37 + i * 6, 7); q.stroke(); } q.fillStyle = ink; q.beginPath(); q.ellipse(66, 1.5, 7.4, 16, 0.08, 0, PI * 2); q.fill(); q.fillStyle = '#e0a49c'; q.beginPath(); q.ellipse(66.6, 1.5, 5.6, 14, 0.08, 0, PI * 2); q.fill(); q.fillStyle = '#ffd8cc'; q.beginPath(); q.ellipse(65, -5.5, 2.4, 4, 0.1, 0, PI * 2); q.fill(); q.fillStyle = ink; q.beginPath(); q.ellipse(67.4, -3.5, 1.9, 3.1, 0, 0, PI * 2); q.ellipse(67.6, 6.4, 1.9, 3.1, 0, 0, PI * 2); q.fill();      // 납작한 코
    q.fillStyle = ink; q.beginPath(); q.moveTo(58, 16); q.quadraticCurveTo(38, 18, 14, 14); q.quadraticCurveTo(30, 28, 44, 23); q.closePath(); q.fill(); q.fillStyle = '#a03a44'; q.beginPath(); q.moveTo(52, 17.6); q.quadraticCurveTo(38, 20, 24, 17.6); q.quadraticCurveTo(34, 25, 43, 21.6); q.closePath(); q.fill();
    }
    [[40, 21, 58, -16, 64, 14, 6], [22, 22, 32, -9, 41, 14, 4.8]].forEach(function (T) { for (i = 0; i < 2; i++) { var m = i ? 0 : 1.5; q.fillStyle = i ? '#fff8e0' : ink; q.beginPath(); q.moveTo(T[0] - T[6] - m, T[1] + m); q.quadraticCurveTo(T[4] + m * 2, T[5] + 10 + m, T[2] + m * 0.3, T[3] - m * 2); q.quadraticCurveTo(T[4] - 11 - m, T[5] - 3, T[0] + T[6] * 0.7, T[1] - 7 - m); q.closePath(); q.fill(); } });
    q.shadowColor = '#8ae0ff'; q.shadowBlur = 11; q.fillStyle = '#f0fcff'; q.beginPath(); q.moveTo(2, -17); q.quadraticCurveTo(12, -23, 20, -10); q.quadraticCurveTo(10, -9, 2, -17); q.fill(); q.fill(); q.shadowBlur = 0; q.fillStyle = ink; q.beginPath(); q.arc(12.6, -14, 1.9, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(-6, -23); q.lineTo(25, -9); q.lineTo(24, -15); q.lineTo(2, -28); q.fill(); });
}
function inoRip(len, hot) {      // 이 빠진 두 칼이 나란히 찢고 간 자국: 톱니처럼 뜯긴 골 두 줄, 끝에는 크게 엇갈린 두 칼자국
  return b3Bake('ino_rip' + len + hot, len + 92, 100, 16, 50, function (q) { var m, i; function rip(x0, y0, an, L, w, sd) { q.save(); q.translate(x0, y0); q.scale(1, 0.72); q.rotate(an); var n = Math.round(L / 5); function sh(k, j) { q.beginPath(); for (i = 0; i <= n; i++) { var u = i / n, e = Math.pow(sin(PI * Math.min(1, u * 0.98 + 0.01)), 0.5) * k; q.lineTo(u * L, -w * e * (i % 2 ? 1.5 : 0.7) * (1 + j * hs(i, sd))); } for (i = n; i >= 0; i--) { u = i / n; e = Math.pow(sin(PI * Math.min(1, u * 0.98 + 0.01)), 0.5) * k; q.lineTo(u * L, w * e * (i % 2 ? 0.7 : 1.4) * (1 + j * hs(i, sd + 3))); } q.closePath(); q.fill(); } if (!hot) { q.fillStyle = '#1a140e70'; sh(2.5, 0.5); q.fillStyle = '#5e4830'; sh(1.8, 0.5); q.fillStyle = '#b09468'; sh(1.4, 0.4); q.fillStyle = '#0e0a08'; sh(1, 0.2); } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#4ab0ff'; q.shadowBlur = 12; q.fillStyle = '#3a9ae8'; sh(0.8, 0.1); q.shadowBlur = 0; q.fillStyle = '#e0f8ff'; sh(0.32, 0); } q.restore(); }
    rip(0, -13, 0.02, len + 12, 4.2, 1); rip(0, 13, -0.02, len + 12, 4.2, 5); rip(len - 18, -42, 0.86, 104, 6, 8); rip(len - 18, 42, -0.86, 104, 6, 11); });
}
X.kind('b3ino_rip', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.9) / 2.5), D = p.len, k, a, i, px, py, s = p.ca < -0.05 ? -1 : 1, q, w; y += 6;
  if (!p.up) { for (i = 0; i < 4; i++) G.soft(g, x + p.ca * D * i / 3, y + p.sa * D * i / 3, 46, '#120e0a', 0.3 * al, 0.7); g.save(); g.translate(x, y); g.scale(1, 0.86); g.rotate(atan2(p.sa / 0.86, p.ca)); b3Put(g, inoRip(D, 0), 0, 0, 1, 1, al); b3Put(g, inoRip(D, 1), 0, 0, 1, 1, al * (0.2 + 0.8 * hot) * (0.9 + 0.1 * sin(tm * 6)), 1); g.restore(); if (!V.lite) G.embers(g, x + p.ca * D, y + p.sa * D, 110, 60, tm, 6, INO.l, 9, al * (0.3 + 0.7 * hot)); return; }
  if (V.calmN) return;      // 바람의 멧돼지가 길을 그대로 짓밟으며 화면 끝까지 달린다
  k = Math.pow(u01(t / 0.62), 1.3); a = u01(t / 0.08) * (1 - u01((t - 0.48) / 0.2)); px = x + p.ca * (-20 + (D + 190) * k); py = y - 24 + p.sa * (-20 + (D + 190) * k) - 7 * Math.abs(sin(t * 15)); w = (p.big ? 1.02 : 0.86) * (0.8 + 0.3 * k); if (a > 0) { for (i = -2; i <= 2; i++) G.streak(g, px - p.ca * 170 - p.sa * i * 15, py - p.sa * 170 + p.ca * i * 15, px - p.ca * 30 - p.sa * i * 15, py - p.sa * 30 + p.ca * i * 15, 5 - Math.abs(i), i % 2 ? INO.w : INO.b, 0.75 * a); for (i = 2; i >= 0; i--) { g.save(); g.translate(px - p.ca * i * 22, py - p.sa * i * 22); g.scale(s, 1); g.rotate(0.07 * sin(t * 15)); b3Put(g, inoBoar(0), 0, 0, w, w, a * (i ? 0.1 : 0.4), i ? 1 : 0); if (!i) b3Put(g, inoBoar(1), 0, 0, w, w, a); g.restore(); } }
  for (i = 0; i < 8; i++) { q = (t - i * 0.07) / 0.5; if (q > 0 && q < 1) G.dust(g, x + p.ca * (D + 150) * i / 8, y + p.sa * (D + 150) * i / 8 + 2, q, i, 0.55 * (1 - q), false, INO.du); } if (!V.lite && a > 0) G.debris(g, px - p.ca * 30, py + 24, (t * 2.4) % 1, Math.floor(t * 2.4) + 2, '#8a7048', { n: 7, r: 44, h: 46, s: 3.6 });
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('tanjiru', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('tanjiru', big, { motion: big ? '팽이처럼 돌며 굴러가 엇갈려 내리찍기' : '두 칼을 펴고 팽이처럼 돌며 굴러가기',
    cast: function (c) {
      var a = c.ino = { e: [c.ux + c.dx * S.len, c.uy + c.dy * S.len] }, hold = B[0] - 0.04, go = B[big ? n - 2 : n - 1] - B[0] + 0.1;
      con(c); c.dim(Z + 0.8).sfx('whirl').shake(0.08); K.G.buzz(c, [10, 30, 10, 30, 10]);
      c.fx('ino_track', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: S.len * 16, hold: hold, go: go, dur: Z + 2.3 });
      c.fx('ino_top', { x: c.ux, y: c.uy, x1: a.e[0], y1: a.e[1], track: a, ca: c.dx, sa: c.dy, hold: hold, go: go, dur: hold + go + 0.12 });
    },
    cancel: function (c) { if (c.ino) c.ino.cancel = true; },
    beat: function (c, i, L) {
      var a = c.ino || (c.ino = { e: [c.cx, c.cy], cancel: true }), Q = [];
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [INO.b, INO.w, '#8a7a5a'], c.lite ? 2 : L ? 6 : 3, { spd: 50, up: 30, life: 0.35 }); }, 6);
      if (!L) { if (Q.length) c.fx('ino_nick', { x: Q[0][0], y: Q[0][1], Q: Q, i: i, dur: 0.28 }); c.sfx('slash').shake(0.1 + 0.015 * i); K.G.buzz(c, 20); return; }
      a.end = c.V.gclk;
      c.fx('b3ino_rip', { x: a.e[0] - c.dx * S.len, y: a.e[1] - c.dy * S.len, track: a, ca: c.dx, sa: c.dy, len: S.len * 16, dur: 4.5 }); c.at(0.16, function (c2) { if (a.cancel) return; c2.fx('b3ino_rip', { x: a.e[0] - c.dx * S.len, y: a.e[1] - c.dy * S.len, L: 1, up: 1, track: a, ca: c.dx, sa: c.dy, len: S.len * 16, big: big, dur: 1.0 }); c2.sfx('whirl').shake(0.26); K.G.buzz(c2, [30, 30, 30, 30, 90]); });
      c.fx('ino_slam', { x: a.e[0], y: a.e[1], track: a, Q: Q, big: big, dur: 1.7 });
      c.boom('slam').sfx('slash').shake(big ? 0.4 : 0.3).stop(big ? 0.08 : 0.06).flash(INO.w, 0.07).light(a.e[0], a.e[1], 40, INO.b, 0.7, 0.45); K.G.buzz(c, [80, 40, 150]);
      if (big) c.at(0.16, function (c2) { c2.shake(0.2).boom('quakeHit'); });
    } });
});

// ── 기유 (8.9.33 다시 그림 · 붓은 K.G): 물방울 하나가 떨어진 자리에 고요한 물이 깔린다. 달빛이 비쳐 잘게 흔들리고 잔물결과 물안개가 번지며, 치는 적의 공격은 물의 초승달로 흘린다.
//   자세가 끝나면 물의 큰 초승달이 둘레를 한 바퀴 베고 물의 벽이 솟았다 무너진다 (각성은 물의 용이 감아 돌다 물기둥으로 솟는다). 조각의 이름과 수, 박자와 숫자는 그대로 ──
var gySea = '#092054', gyBlue = '#126ed5', gyMint = '#55eaff', gyFoam = '#f1ffff';
// 고요한 물 (상태 조각, 쓰는 이를 따라간다): 어두운 물빛 바닥 · 속이 비치는 물 · 비친 달과 잔 빛줄 · 퍼지는 잔물결 · 가장자리의 물안개. 흘릴 때마다 물마루 한 줄이 더 감기고, 끝이 다가오면 밝아진다
X.kind('gy_calm', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var v = V.vu[p.tid], st = v && K.has(v.u, 'giyu_calm'), G = K.G;
  if (!st || v.gone || v.u.dead || !G) return;
  var b = st.e.bonus, t = V.calmN ? 0 : p.t, R = b ? 50 : 44, q = V.calmN ? 1 : 0.2 + 0.8 * out(f * 5), x = tx(v.x), y = tx(v.y) + 4, rise = u01((f - 0.55) / 0.45), n = Math.min(4, st.n || 0), i, k, an, gr, mx = x + R * 0.36 * q, my = y - R * 0.12 * q;
  g.save(); g.globalAlpha *= fade(f, 0.04, 0.12);
  G.soft(g, x, y, R * q * 1.4, '#030a1c', 0.8, 0.55);
  g.save(); g.translate(x, y); g.scale(q, q * 0.5); gr = g.createRadialGradient(-R * 0.2, -R * 0.3, 2, 0, 0, R); gr.addColorStop(0, '#3a9cf8e6'); gr.addColorStop(0.5, '#1258c4e6'); gr.addColorStop(0.88, '#0a2a6cec'); gr.addColorStop(1, '#09205400'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill(); g.restore();
  G.glow(g, x, y, R * q * (0.8 + 0.3 * rise), gyBlue, 0.34 + 0.4 * rise, 0.5);
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = gyMint; g.lineCap = 'round'; g.lineWidth = 1;      // 물속에서 일렁이는 빛의 그물
  for (i = 0; i < (V.lite ? 3 : 6); i++) { k = R * q * (0.2 + 0.1 * i); g.globalAlpha *= 0.86; g.beginPath(); g.ellipse(x + sin(t * 0.7 + i * 2) * R * 0.28 * q, y + cos(t * 0.5 + i) * R * 0.1 * q, k, k * 0.5, 0, t * 0.5 + i * 1.3, t * 0.5 + i * 1.3 + 1.5); g.stroke(); }
  g.restore();
  G.glow(g, mx, my, 9, gyFoam, 0.85, 0.5); G.glow(g, mx, my, 18, gyMint, 0.45, 0.5);      // 비친 달
  for (i = 0; i < (V.lite ? 3 : 7); i++) { k = R * q * (0.2 + 0.09 * i); G.streak(g, mx - k * 0.5 + sin(t * 3 + i) * 2, my + 3 + i * 2.4, mx + k * 0.5 + sin(t * 3 + i) * 2, my + 3 + i * 2.4, 0.6, gyFoam, 0.55 - i * 0.06); }      // 달빛의 잔 빛줄
  for (i = 0; i < 4; i++) { k = (t * (0.55 + 0.5 * rise) + i / 4) % 1; G.ring(g, x, y, (6 + (R - 6) * k) * q, gyMint, (1 - k) * 0.65, { w: 1.1, sq: 0.5, core: false }); }      // 잔물결
  G.ring(g, x, y, R * q, gyMint, 0.65 + 0.35 * rise, { w: 1.6 + rise, sq: 0.5 });
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = gyFoam; g.lineCap = 'round'; g.lineWidth = 2.4; g.globalAlpha *= 0.5; g.beginPath(); g.ellipse(x, y, R * q, R * q * 0.5, 0, 0.5, 2.2); g.stroke(); g.restore();      // 앞쪽 가장자리의 물마루
  if (!V.lite) for (i = 0; i < 5; i++) { k = (t * 0.6 + hs(i, 4)) % 1; an = hs(i, 6) * PI * 2; if (k < 0.5) G.glow(g, x + cos(an) * R * 0.6, y + sin(an) * R * 0.3 - 30 * (1 - k * 2), 1.6, gyFoam, 0.9); else G.splash(g, x + cos(an) * R * 0.6, y + sin(an) * R * 0.3, 6, (k - 0.5) * 2, i + 3, gyMint, 0.8); }      // 떨어지는 물방울
  for (i = 0; i < (V.lite ? 4 : 9); i++) { an = i / 9 * PI * 2 + t * 0.25; G.soft(g, x + cos(an) * R * q * 1.02, y + sin(an) * R * q * 0.5 - 2, 8 + 2 * sin(t + i), gyFoam, 0.18); }      // 물안개
  for (i = 0; i < n; i++) G.slash(g, x, y - 4, t * 2.2 + i * PI * 2 / Math.max(1, n), (R - 8) * q, 0.3, i % 2 ? gyMint : gyBlue, { arc: 1.6, w: 0.16, dir: 1, sq: 0.5, tail: 0.2 });      // 흘린 공격마다 감기는 물마루
  if (rise > 0) G.flare(g, x, y - 18, 4 + 8 * rise, gyFoam, rise, t * 2);      // 칼끝
  g.restore();
} });
// 잔잔한 물의 획 (자세가 이어지는 동안 쉬지 않는다): 물의 띠 둘이 몸 둘레를 느리게 돌다 끝으로 갈수록 빨라지고, 가는 물의 호가 수면을 번갈아 훑는다. 끝이 다가오면 물방울이 위로 떠오른다
X.kind('b3gy_flow', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var v = V.vu[p.tid], st = v && K.has(v.u, 'giyu_calm'), G = K.G; if (!st || v.gone || v.u.dead || !G) return;
  var el = f * p.dur, ph = V.calmN ? 0.6 : el * 2.4 + el * el * 1.5, x = tx(v.x), y = tx(v.y) - 4, al = fade(f, 0.1, 0.06), n = V.lite ? 9 : 14, r, i, z, an, pass, P, rb, k, id, W = [[gyBlue, 5.4, 0.7, 0], [gyMint, 2.4, 0.85, 1], [gyFoam, 0.9, 0.9, 1]], rise = u01((f - 0.5) / 0.5);
  g.save(); g.lineCap = 'round';
  for (rb = 0; rb < 2; rb++) { P = []; for (i = 0; i <= n; i++) { z = i / n; an = ph + rb * PI - (1 - z) * 2.5; r = 25 + 5 * rise + 3 * sin(an * 2 + rb); P.push([x + cos(an) * r, y + sin(an) * r * 0.5 + sin(an * 2) * 3 - 5 * rise * z, z]); }
    for (pass = 0; pass < 3; pass++) { g.globalCompositeOperation = W[pass][3] ? 'lighter' : 'source-over'; g.strokeStyle = W[pass][0];
      for (i = 1; i <= n; i++) { g.globalAlpha = al * W[pass][2] * (0.3 + 0.7 * P[i][2]); g.lineWidth = W[pass][1] * (0.15 + 0.85 * sin(PI * Math.pow(P[i][2], 1.4) * 0.92 + 0.1)); g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1]); g.lineTo(P[i][0], P[i][1]); g.stroke(); } }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; G.glow(g, P[n][0], P[n][1], 5, gyFoam, 0.7 * al); }
  g.restore();
  if (!V.calmN) { k = (el / 0.5) % 1; id = Math.floor(el / 0.5); g.save(); g.globalAlpha *= al; G.slash(g, x, y + 6, id * 2.1 + 0.4, 38, k, id % 2 ? gyMint : gyFoam, { arc: 3.3, w: 0.09, dir: id % 2 ? 1 : -1, sq: 0.5, stay: 0.5, tail: 0.6 }); g.restore(); }
  if (rise > 0 && !V.lite) for (i = 0; i < 8; i++) { k = (el * 1.3 + hs(i, 9)) % 1; an = hs(i, 2) * PI * 2; G.glow(g, x + cos(an) * 34 * hs(i, 5), y + 8 + sin(an) * 14 - 34 * k, 1.5 + hs(i, 3), gyFoam, rise * (1 - k)); }
} });
X.kind('gy_drop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떨어지는 물방울 하나: 짙은 테 · 물빛 · 흰 빛, 위로 가는 자취
  var G = K.G, cy = y - 5 - (V.calmN ? 0 : 44 * (1 - f * f)); if (!G) return;
  G.streak(g, x, cy - 16, x, cy - 3, 1.2, gyMint, 0.7); G.glow(g, x, cy, 9, gyMint, 0.5);
  g.save(); g.translate(x, cy); g.fillStyle = gySea; g.beginPath(); g.moveTo(0, -8.4); g.quadraticCurveTo(5.4, -1, 4.6, 2.6); g.arc(0, 2.6, 4.6, 0, PI); g.quadraticCurveTo(-5.4, -1, 0, -8.4); g.fill();
  g.fillStyle = gyBlue; g.beginPath(); g.moveTo(0, -6.6); g.quadraticCurveTo(4, -1, 3.4, 2.6); g.arc(0, 2.6, 3.4, 0, PI); g.quadraticCurveTo(-4, -1, 0, -6.6); g.fill();
  g.fillStyle = gyMint; g.beginPath(); g.ellipse(-0.6, 2, 2, 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = gyFoam; g.beginPath(); g.ellipse(-1.2, 0.6, 0.9, 1.4, 0, 0, PI * 2); g.fill(); g.restore();
  if (f > 0.8) G.ring(g, x, y + 4, 4 + 18 * (f - 0.8) * 5, gyMint, 1 - (f - 0.8) * 5, { w: 1.2, sq: 0.5 });
} });
X.kind('gy_parry', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 흘리기: 물의 초승달 둘과 튀는 물보라
  var xy = U.follow(V, p), G = K.G, x = xy[0], y = xy[1] - 3; if (!G) return;
  G.slash(g, x, y, -2.3, 17, V.calmN ? 0.43 : f, gyBlue, { dir: -1, arc: 2.8, w: 0.34, tail: 0.55 }); G.slash(g, x, y, -2.3, 13, V.calmN ? 0.43 : f, gyFoam, { dir: -1, arc: 2.4, w: 0.2, tail: 0.6 });
  if (!V.calmN) { G.splash(g, x, y + 8, 12, f, 3, gyMint, 0.9); if (!V.lite) G.sparks(g, x, y, f, 5, gyFoam, { n: 7, r: 20, up: 0.9, len: 4, grav: 30 }); }
} });
// 물의 용 (각성): 쓰는 이 둘레를 감아 도는 물의 띠. 꼬리는 가늘고 머리 쪽이 굵다 (짙은 밑 · 물빛 · 밝은 등줄기 · 흰 물마루). 바깥으로 물보라가 튀고, 머리에는 뿔 같은 지느러미와 밝은 눈
function gyHead(g, s) {
  g.save(); g.scale(s, s);
  g.fillStyle = gySea; g.beginPath(); g.moveTo(13, 0); g.quadraticCurveTo(6, -7.6, -5, -6.6); g.lineTo(-13, -12.4); g.lineTo(-8, -4); g.lineTo(-14, -1); g.lineTo(-8, 1.4); g.lineTo(-13, 9); g.lineTo(-4, 6); g.quadraticCurveTo(6, 6.6, 13, 0); g.fill();
  g.fillStyle = gyBlue; g.beginPath(); g.moveTo(11, 0); g.quadraticCurveTo(5, -6, -4.6, -5.2); g.lineTo(-10.6, -9.8); g.lineTo(-6.6, -3); g.lineTo(-11, -0.8); g.lineTo(-6.6, 1); g.lineTo(-10.4, 6.8); g.lineTo(-3.6, 4.8); g.quadraticCurveTo(5, 5.2, 11, 0); g.fill();
  g.fillStyle = gyMint; g.beginPath(); g.moveTo(9, -0.8); g.quadraticCurveTo(3, -4.6, -4, -3.8); g.quadraticCurveTo(2, -2.4, 9, -0.8); g.fill();
  g.fillStyle = gyFoam; g.beginPath(); g.moveTo(3.4, -2.2); g.lineTo(6.6, -1); g.lineTo(3.6, -0.2); g.fill(); g.fillRect(8.4, 0.6, 2.4, 0.9);
  g.restore();
}
X.kind('gy_dragon', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var v = V.vu[p.tid], G = K.G; if (!v || v.gone || v.u.dead || !G) return;
  var a = V.calmN ? 0.2 : 0.2 + f * PI * 2.4, R = 34 + 4 * f, k = 1 + p.count * 0.07, al = fade(f, 0.07, 0.2), n = V.lite ? 14 : 24, x = tx(v.x), y = tx(v.y) - 5, P = [], i, z, an, r, pass, W = [[gySea, 13, 0.85, 0], [gyBlue, 9.4, 1, 0], [gyMint, 4.4, 0.9, 1], [gyFoam, 1.5, 1, 1]];
  for (i = 0; i <= n; i++) { z = i / n; an = a - (1 - z) * 4.4; r = R + 3 * sin(an * 3); P.push([x + cos(an) * r, y + sin(an) * r * 0.62 + sin(an * 3) * 4 - z * 6, z]); }
  g.save(); g.globalAlpha *= al; g.lineCap = 'round';
  for (pass = 0; pass < 4; pass++) { g.globalCompositeOperation = W[pass][3] ? 'lighter' : 'source-over'; g.strokeStyle = W[pass][0];
    for (i = 1; i <= n; i++) { g.globalAlpha = al * W[pass][2]; g.lineWidth = W[pass][1] * k * (0.12 + 0.88 * P[i][2]); g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1] - (pass > 1 ? W[pass][1] * 0.5 : 0)); g.lineTo(P[i][0], P[i][1] - (pass > 1 ? W[pass][1] * 0.5 : 0)); g.stroke(); } }
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = al;
  if (!V.lite) for (i = 3; i < n; i += 2) { an = a - (1 - P[i][2]) * 4.4; G.glow(g, P[i][0] + cos(an) * (8 + 4 * hs(i, 2)) * k, P[i][1] + sin(an) * 5 * k - 2, 1.6 + hs(i, 3), gyFoam, 0.8 * P[i][2]); }      // 바깥으로 튀는 물보라
  g.translate(P[n][0], P[n][1]); g.rotate(Math.atan2(P[n][1] - P[n - 1][1], P[n][0] - P[n - 1][0])); gyHead(g, 1.1 * k); g.restore();
  G.glow(g, P[n][0], P[n][1], 12 * k, gyMint, 0.4 * al);
} });
// 마지막 베기: 물의 큰 초승달이 한 바퀴 돌고 둘레에 물의 벽이 솟았다 무너진다. 고리와 물보라, 튀는 물방울 (각성은 가운데에서 물기둥이 화면 위로 솟는다)
X.kind('gy_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, R = p.big ? 54 : 46, e = u01(t / 0.6), q = V.calmN ? 1 : t / 0.55, wall = sin(PI * u01(t / 0.85)), n = V.lite ? 9 : 18, i, an, h, top, e2;
  if (t < 0.55) { G.slash(g, x, y - 3, p.a, R, q, gyBlue, { arc: 5.6, w: 0.24, dir: 1, sq: 0.8, stay: 0.4, tail: 0.7 }); G.slash(g, x, y - 3, p.a + 0.3, R * 0.8, Math.min(1, q * 1.05), gyMint, { arc: 5.2, w: 0.16, dir: 1, sq: 0.8, stay: 0.4, tail: 0.75 }); G.slash(g, x, y - 3, p.a + 0.5, R * 0.62, Math.min(1, q * 1.1), gyFoam, { arc: 4.8, w: 0.1, dir: 1, sq: 0.8, stay: 0.4, tail: 0.8 }); }
  if (t < 0.1) G.glow(g, x, y - 4, 52, gyFoam, (1 - t / 0.1) * 0.5);
  if (!p.big && t > 0.28) { e2 = u01((t - 0.28) / 0.6); G.streak(g, x, y + 4, x - 120 * G.out(e2), y + 4, 2.2 * (1 - e2) + 0.3, gyFoam, 1 - e2); G.streak(g, x, y + 4, x + 120 * G.out(e2), y + 4, 2.2 * (1 - e2) + 0.3, gyFoam, 1 - e2); G.glow(g, x, y + 4, 10, gyFoam, (1 - e2) * 0.8, 0.4); }      // 기본의 끝: 수면이 한 줄로 잔잔해진다
  for (i = 0; i < n; i++) { an = i / n * PI * 2; h = (26 + 18 * hs(i, 3) + (p.big ? 10 : 0)) * wall; if (h > 1) G.pillar(g, x + cos(an) * R * (0.95 + 0.25 * e), y + 5 + sin(an) * R * 0.78 * (0.95 + 0.25 * e), 5.6, h, i % 2 ? gyMint : gyBlue, 0.75 * wall); }      // 물의 벽
  G.ring(g, x, y + 4, R * (0.5 + 1.3 * G.out(e)), gyMint, (1 - e) * (1 - e), { w: 5 * (1 - e) + 0.8, sq: 0.78 });
  if (p.big && t < 0.9) { top = Math.max(110, y - V.cam.y + 20) * G.back(t / 0.18); G.pillar(g, x, y + 5, 15 * (1 - u01(t / 0.9)) + 3, top, gyBlue, (1 - u01((t - 0.4) / 0.5)) * 0.85); G.pillar(g, x, y + 5, 7 * (1 - u01(t / 0.9)) + 1.4, top * 0.97, gyFoam, (1 - u01((t - 0.4) / 0.5)) * 0.6); }
  for (i = 0; i < (V.lite ? 3 : 6); i++) { an = i / 6 * PI * 2 + 0.3; G.splash(g, x + cos(an) * R * 1.1, y + 4 + sin(an) * R * 0.8, 10, u01((t - 0.12 - i * 0.03) / 0.7), i + 2, gyMint, 0.9); }
  if (!V.lite && e < 1) G.sparks(g, x, y - 4, e, 4, gyFoam, { n: 16, r: R * 1.7, up: 1.2, len: 5, grav: 46 });
} });
// 첫 박자: 칼을 내리며 둘레를 가볍게 훑는 물의 초승달 하나
X.kind('b3gy_first', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G; if (!G) return; G.slash(g, x, y - 3, p.a, 30, f, gyMint, { arc: 4.2, w: 0.24, dir: -1, sq: 0.8, stay: 0.45 }); G.slash(g, x, y - 3, p.a + 0.2, 23, Math.min(1, f * 1.1), gyFoam, { arc: 3.6, w: 0.14, dir: -1, sq: 0.8, stay: 0.45 }); G.ring(g, x, y + 4, 8 + 38 * G.out(f), gyBlue, (1 - f) * 0.8, { w: 2, sq: 0.6 }); G.splash(g, x, y + 6, 16, f, 2, gyMint, 0.9); } });
X.kind('gy_after', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 젖은 땅 (8.9.43): 넓게 고인 물 · 칼이 가른 골 셋이 천천히 메워진다 · 번지는 잔물결과 떨어지는 물방울 · 옅어지는 달빛
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t * 6) * u01((p.dur - t) / 1.0), R = p.big ? 62 : 54, i, k, gr, cut = 1 - u01(t / 1.9), a0 = p.a || 0;
  g.save(); g.globalAlpha *= a; y += 4; G.soft(g, x, y, R * 1.25, '#030a1c', 0.72, 0.7);
  g.save(); g.translate(x, y); g.scale(1, 0.7); gr = g.createRadialGradient(-R * 0.2, -R * 0.3, 2, 0, 0, R); gr.addColorStop(0, '#2a8af0c0'); gr.addColorStop(0.55, '#0f4cb0c8'); gr.addColorStop(0.9, '#092054d0'); gr.addColorStop(1, '#09205400'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill(); g.restore();
  G.glow(g, x, y, R * 0.8, gyBlue, 0.28, 0.7); G.glow(g, x + 17, y - 5, 8, gyFoam, 0.6, 0.5);
  if (cut > 0) { g.save(); g.lineCap = 'round'; for (i = 0; i < 3; i++) { k = R * (0.82 - i * 0.2); g.strokeStyle = '#04102c'; g.lineWidth = 3.4 * cut; g.globalAlpha = a * 0.7 * cut; g.beginPath(); g.ellipse(x, y, k, k * 0.7, 0, a0 + i * 0.5 - 2.4, a0 + i * 0.5 + 2.4); g.stroke();
      g.globalCompositeOperation = 'lighter'; g.strokeStyle = i ? gyMint : gyFoam; g.lineWidth = 1.1; g.globalAlpha = a * 0.85 * cut; g.beginPath(); g.ellipse(x, y - 1, k, k * 0.7, 0, a0 + i * 0.5 - 2.4, a0 + i * 0.5 + 2.4); g.stroke(); g.globalCompositeOperation = 'source-over'; } g.restore(); }
  for (i = 0; i < 4; i++) { k = (t * 0.7 + i / 4) % 1; G.ring(g, x, y, 8 + (R - 4) * k, gyMint, (1 - k) * 0.55, { w: 1.1, sq: 0.7, core: false }); }
  if (!V.lite) for (i = 0; i < 9; i++) { k = (t * 0.9 + hs(i, 3)) % 1; if (k < 0.6) G.glow(g, x + (hs(i, 5) - 0.5) * R * 1.6, y + (hs(i, 7) - 0.5) * R * 0.7 - 4 - 30 * (1 - k / 0.6), 1.8, gyFoam, 0.9); else G.splash(g, x + (hs(i, 5) - 0.5) * R * 1.6, y + (hs(i, 7) - 0.5) * R * 0.7, 5, (k - 0.6) / 0.4, i + 3, gyMint, 0.7); }
  if (!V.lite) for (i = 0; i < 7; i++) G.soft(g, x + cos(i * 0.9 + t * 0.2) * R, y + sin(i * 0.9 + t * 0.2) * R * 0.7 - 3, 9, gyFoam, 0.16);
  g.restore();
} });
// 물결이 모두 멎은 물 (한 번 구워 둔다 · 가운데가 원점): 거울처럼 달과 별, 건너편 소나무가 거꾸로 비친다. 각성은 물속에 용이 몸을 말고 비친다
function gyMirror(big) {
  return b3Bake('f1gy_mirror' + (big ? 1 : 0), 300, 176, 150, 88, function (q) { var i, j, a, r, gr, k; function shore(m) { q.beginPath(); for (i = 0; i <= 60; i++) { a = i / 60 * PI * 2; r = 1 + 0.045 * sin(a * 3 + 1) + 0.03 * sin(a * 5); q.lineTo(cos(a) * (134 + m) * r, sin(a) * (74 + m) * r); } q.closePath(); }
    shore(5); q.fillStyle = '#071226'; q.fill(); shore(2); q.fillStyle = '#9ad4f4'; q.fill(); shore(0); gr = q.createLinearGradient(0, -76, 0, 76); gr.addColorStop(0, '#1c4a7c'); gr.addColorStop(0.45, '#0c2450'); gr.addColorStop(1, '#16386e'); q.fillStyle = gr; q.fill(); q.save(); shore(0); q.clip();
    for (i = 0; i < 46; i++) { q.globalAlpha = 0.35 + 0.65 * hs(i, 3); q.fillStyle = i % 5 ? '#dcecff' : '#ffe9b0'; r = 0.6 + 1.1 * hs(i, 4); q.beginPath(); q.arc((hs(i, 1) - 0.5) * 256, (hs(i, 2) - 0.4) * 130, r, 0, 7); q.fill(); } q.globalAlpha = 1;
    for (i = 0; i < 15; i++) { k = 15 + 17 * hs(i, 6); a = -126 + i * 18; q.fillStyle = i % 2 ? '#0a2038' : '#0e2c48'; for (j = 0; j < 4; j++) { q.beginPath(); q.moveTo(a - k * (0.5 - j * 0.1), -76 + k * (0.3 + j * 0.42)); q.lineTo(a + k * (0.5 - j * 0.1), -76 + k * (0.3 + j * 0.42)); q.lineTo(a, -76 + k * (1.1 + j * 0.42)); q.fill(); } q.fillRect(a - k * 0.5, -84, k, k * 0.5 + 8); }      // 거꾸로 선 소나무
    q.save(); q.translate(74, 30); q.scale(1, 0.84); gr = q.createRadialGradient(0, 0, 4, 0, 0, 52); gr.addColorStop(0, 'rgba(214,236,255,0.65)'); gr.addColorStop(1, 'rgba(120,180,240,0)'); q.fillStyle = gr; q.fillRect(-60, -60, 120, 120); q.fillStyle = '#f2f8ff'; q.beginPath(); q.arc(0, 0, 19, 0, 7); q.fill(); q.fillStyle = '#c4daf0'; [[-6, -4, 5], [6, 5, 4], [3, -9, 3]].forEach(function (m) { q.beginPath(); q.arc(m[0], m[1], m[2], 0, 7); q.fill(); }); q.restore();
    if (big) { var P = [], w; for (i = 0; i <= 90; i++) { k = i / 90; a = -0.5 + k * PI * 3.1; r = 104 - 70 * k; P.push([cos(a) * r - 6, sin(a) * r * 0.52 + 2]); }      // 물속의 용: 몸을 세 겹으로 만 그림자와 밝은 등, 갈기
      for (j = 0; j < 4; j++) { q.strokeStyle = ['#04102a', '#2a78c4', '#7cc8f4', '#e4f6ff'][j]; for (i = 1; i < 91; i++) { k = i / 90; w = 3 + 12 * Math.pow(sin(PI * (0.22 + 0.74 * k)), 0.7); q.lineWidth = [w + 4, w, w * 0.45, 1.2][j]; if (j === 3 && i % 3) continue; q.beginPath(); q.moveTo(P[i - 1][0], P[i - 1][1] - (j === 2 ? w * 0.18 : 0)); q.lineTo(P[i][0], P[i][1] - (j === 2 ? w * 0.18 : 0)); q.stroke(); } }
      for (i = 6; i < 88; i += 3) { a = Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) + PI / 2; q.fillStyle = '#bce8ff'; q.beginPath(); q.moveTo(P[i - 1][0], P[i - 1][1]); q.lineTo(P[i + 1][0] - cos(a) * 9, P[i + 1][1] - sin(a) * 8); q.lineTo(P[i + 1][0], P[i + 1][1]); q.fill(); }
      q.save(); q.translate(P[0][0], P[0][1]); q.rotate(Math.atan2(P[0][1] - P[4][1], P[0][0] - P[4][0])); q.scale(1.9, 1.7); gyHead(q, 1); q.restore(); }
    q.strokeStyle = 'rgba(200,232,255,0.5)'; q.lineWidth = 1.3; [[22, 11], [48, 25], [80, 43], [112, 61]].forEach(function (R) { q.beginPath(); q.ellipse(0, 4, R[0], R[1], 0, 0, 7); q.stroke(); });      // 번지다 멎은 물결
    q.restore(); });
}
X.kind('f1gy_mirror', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 한 번 벤 뒤, 일던 물결이 모두 멎는다. 튀어 오른 물방울까지 허공에 선다. 끝에 물방울이 한꺼번에 떨어지고 고리 하나가 번진다
  var G = K.G; if (!G) return; var t = f * p.dur, big = p.big, k = V.calmN ? 1 : out(u01(t / 0.4)), al = u01((p.dur - t) / 0.6), z = (big ? 1.06 : 0.84) * k, i, a, r, h, e, dr = V.calmN ? 0 : u01((t - p.dur + 1.15) / 0.32), n = V.lite ? 10 : big ? 30 : 20; y += 6;
  G.soft(g, x, y, 160 * z, '#04102a', 0.6 * al, 0.6); b3Put(g, gyMirror(big), x, y, z, z, al * u01(t * 8));
  if (t < 0.45 && !V.calmN) { e = t / 0.45; for (i = 0; i < 2; i++) G.ring(g, x, y, (30 + 100 * out(e)) * (1 - i * 0.3) * (big ? 1.2 : 1), '#dff2ff', (1 - e) * 0.9, { w: 4 * (1 - e) + 1, sq: 0.55 }); }
  for (i = 0; i < n; i++) { a = i * 2.4; r = (34 + 92 * hs(i, 2)) * z; h = (12 + (big ? 88 : 60) * hs(i, 5)) * (V.calmN ? 1 : out(u01((t - 0.02) / 0.4))) * (1 - dr * dr); var X0 = x + cos(a) * r, Y0 = y + sin(a) * r * 0.54, s = 1.8 + 2.6 * hs(i, 7); if (dr >= 1) continue; g.save(); g.globalAlpha *= al * 0.5; g.fillStyle = '#9ad4f4'; g.beginPath(); g.ellipse(X0, Y0, s * 1.3, s * 0.5, 0, 0, 7); g.fill(); g.globalAlpha *= 2; g.fillStyle = '#0c2c5c'; g.beginPath(); g.arc(X0, Y0 - h, s + 1.1, 0, 7); g.fill(); g.fillStyle = '#6cc0f4'; g.beginPath(); g.arc(X0, Y0 - h, s, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(X0 - s * 0.5, Y0 - h - s * 0.5, s * 0.6, s * 0.6); g.restore(); }
  if (dr >= 1) { e = u01((t - p.dur + 0.83) / 0.75); G.ring(g, x, y, 12 + 120 * z * out(e), '#eafaff', 1 - e, { w: 3, sq: 0.55 }); for (i = 0; i < 8; i++) { a = i * 2.4; r = (34 + 92 * hs(i, 2)) * z; G.ring(g, x + cos(a) * r, y + sin(a) * r * 0.54, 3 + 13 * e, '#bfe8ff', (1 - e) * 0.8, { w: 1, sq: 0.5 }); } }
  if (t > 0.5) G.flare(g, x + 74 * z, y + 30 * z, 15, '#ffffff', 0.5 * al * (1 - dr));
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('giyu', big)].beats, Z = B[B.length - 1];
  K.reg('giyu', big, { motion: big ? '물 위에서 흘리고 되베다 물의 용으로 감기' : '물 위에서 흘리고 되베다 한 번에 베기',
    cast: function (c) { con(c); c.dim(Z + 0.2).sfx('water'); if (!c.calm) c.pose('sink', 0.2, 1); K.G.buzz(c, 14);
      c.gy = c.fx('gy_drop', { x: c.ux, y: c.uy, dur: B[0] }); },
    beat: function (c, i, L) {
      // 첫 박자의 상태는 연타 직전에 끝나므로 그때의 반격 횟수를 읽을 수 있게 잡아 둔다.
      if (!i) { c.guard = K.has(c.u, 'giyu_calm'); c.fx('b3gy_first', { x: c.ux, y: c.uy, a: c.ang, dur: 0.4 }); c.fx('b3gy_flow', { x: c.ux, y: c.uy, tid: c.u.id, dur: B[1] - B[0] + 0.1 }); c.light(c.ux, c.uy, 20, '#3a8fe0', 0.4, 0.4); c.sfx('slash').shake(0.1); K.G.buzz(c, 20);
        c.at(B[1] - B[0] - 0.5, function (c2) { c2.sfx('charge'); K.G.buzz(c2, [10, 70, 10, 70, 10, 70, 10]); }); return; }
      if (big && i === 1) c.gy = c.fx('gy_dragon', { x: c.ux, y: c.uy, tid: c.u.id, count: c.guard ? c.guard.n : 0, dur: Z - B[1] + 0.14 });
      if (i === 1) c.fx('gy_after', { x: c.ux, y: c.uy, a: c.ang, big: big, dur: Z - B[1] + 3.0 });      // 자세가 끝난 자리에 물이 그대로 고여 있다 (각성은 용이 도는 동안에도)
      if (L) c.fx('f1gy_mirror', { x: c.ux, y: c.uy, big: big, dur: big ? 4.2 : 3.7 });
      if (L) { c.fx('gy_cut', { x: c.ux, y: c.uy, a: c.ang, big: big, dur: 1.0 }); }
      c.hits(function (x, y) { c.burst(x, y, ['#3a8fe0', '#e0f2ff'], c.lite ? 2 : 5, { spd: 50, up: 30, life: 0.4 }); if (!L) c.ring(x, y + 0.2, 10, gyMint, { dur: 0.3 }); }, 8);
      c.sfx(L ? 'slash' : 'water').shake(L ? (big ? 0.4 : 0.32) : 0.12).stop(L ? 0.07 : 0.02); K.G.buzz(c, L ? [80, 40, 150] : 22);
      if (L) { c.boom('water').flash(gyFoam, 0.07).wash(gyBlue, 0.07, 0.5).light(c.ux, c.uy, 42, gyBlue, 0.75, 0.45); c.at(0.26, function (c2) { c2.sfx('water').shake(0.14); }); }
    },
    cancel: function (c) { if (c.gy) c.gy.dur = 0.001; } });
});

// ── 렌고쿠 (8.9.32 다시 그림 · 붓은 K.G): 발밑에 불의 테가 돌고 불길이 몸을 감아 오른다. 한 바퀴 크게 베면 불의 테가 터져 나가고, 그 불길에서 호랑이가 뛰쳐나간다.
//   각성은 벤 뒤 불기둥이 화면 위까지 선다. 박자와 숫자는 그대로 (호랑이는 소환수 그림) ──
var RG = { r: '#ff4a1c', o: '#ff8a2a', y: '#ffe07a', w: '#fff6d8', dk: '#2a0a04' }, RG_R = 42;
// 바닥: 그을린 땅과 둘레를 도는 불의 테. 벤 뒤에는 테가 바깥으로 밀려 나가고 불씨가 남아 천천히 꺼진다
X.kind('rg_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? V.gclk - a.end : 0, grow = G.out(t / 0.32), fo = u01((p.dur - t) / 1.0), hot = end ? 1 - u01(ue / 1.7) : 1, R = RG_R * grow * (end ? 1 + 0.35 * G.out(ue / 0.3) : 1), n = V.lite ? 8 : 16, i, an;
  g.save(); g.globalAlpha *= u01(t * 10) * fo;
  G.soft(g, x, y + 3, R * 1.45, '#0a0503', 0.62, 0.8); G.soft(g, x, y + 3, R * 0.9, '#0a0503', 0.5, 0.8);
  G.glow(g, x, y + 3, R * 1.1, RG.r, 0.3 * hot, 0.8);
  G.ring(g, x, y + 3, R, RG.o, 0.6 * hot, { w: 1.6 + 1.4 * hot, sq: 0.8 });
  g.save(); g.globalAlpha *= hot;
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + tm * 0.7; G.fire(g, x + cos(an) * R, y + 3 + sin(an) * R * 0.8, 7, (9 + 7 * hs(i, 3)) * (end ? 1.4 - 0.4 * u01(ue) : 0.5 + 0.5 * grow), tm * 1.5 + i, i, 0.8, [RG.r, RG.o, RG.y]); }
  g.restore();
  if (end) { G.crack(g, x, y, RG_R * 0.9, 4, 0.7); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y, RG_R * 0.9, 4, 0.8, RG.o); g.restore(); if (!V.lite) G.embers(g, x, y + 14, RG_R * 2.4, 54, tm, 9, RG.o, 14, hot); } }
  g.restore();
} });
// 몸을 감아 오르는 불길: 두 가닥이 돌며 오르고 칼끝에 모인다
X.kind('rg_flame', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var a = fade(f, 0.1, 0.2), t = V.calmN ? 0 : time, q = G.io(f), i, an, h, r;
  g.save(); g.globalAlpha *= a;
  G.fire(g, x, y + 8, 22, 26 + 18 * q, t * 1.8, 2, 0.45, [RG.r, RG.o, RG.y]);
  for (i = 0; i < (V.lite ? 8 : 16); i++) { h = ((i / 16 + t * 1.3) % 1); an = h * 9 + (i % 2) * PI; r = 13 * (1 - h * 0.5); G.glow(g, x + cos(an) * r, y + 6 - h * 40, 5.5 - 3 * h, i % 3 ? RG.o : RG.y, 0.9 * sin(PI * h)); }
  G.orb(g, x + p.s * 9, y - 24 - 6 * q, 2 + 5 * q, RG.y, 0.9);      // 어깨 위로 든 칼끝
  if (f > 0.7) G.flare(g, x + p.s * 9, y - 30, 8 + 40 * (f - 0.7), RG.w, (f - 0.7) / 0.3, 0.4);
  g.restore();
} });
// 한 바퀴 베기: 굵은 불의 초승달 둘이 둘레를 돌고, 불의 고리와 불티가 터져 나간다. 맞은 자리마다 불꽃이 인다 (한 조각이 모두)
X.kind('rg_slash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, e = u01(t / 0.55), tm = V.calmN ? 0 : time, Q = p.Q, j, px, py, k;
  if (t < 0.6) { k = t / 0.6; G.slash(g, x, y - 4, p.a0 + 1.2, RG_R * 0.98, k, RG.o, { arc: 5.6, w: 0.2, dir: p.s, sq: 0.82, stay: 0.4, tail: 0.75 }); G.slash(g, x, y - 4, p.a0 + 1.2, RG_R * 0.74, Math.min(1, k * 1.1), RG.y, { arc: 5.2, w: 0.13, dir: p.s, sq: 0.82, stay: 0.4, tail: 0.8 }); }
  G.ring(g, x, y + 3, RG_R * (0.5 + 1.1 * G.out(e)), RG.o, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.8 });
  if (!V.lite && e < 1) { G.sparks(g, x, y - 6, e, 7, RG.y, { n: 18, r: 70, up: 0.7, len: 8, grav: 20 }); G.debris(g, x, y + 4, u01(t / 0.8), 3, '#5a3a28', { n: 7, r: 52, h: 22, s: 2.6 }); }
  for (j = 0; j < Q.length; j++) { px = tx(Q[j][0]); py = tx(Q[j][1]); k = u01(t / 0.9); if (k < 1) { G.fire(g, px, py + 4, 12, 24 * (1 - k * 0.6), tm * 2 + j, j + 5, (1 - k) * 0.9, [RG.r, RG.o, RG.y]); if (t < 0.4) G.hit(g, px, py - 6, 15, t / 0.4, RG.o, j + 2); } }
} });
// 각성의 불기둥: 벤 자리에서 화면 위까지 서고, 불줄기가 감아 오르며 가늘어진다
X.kind('rg_pyre', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, k = G.back(t / 0.2), w = u01((p.dur - t) / 0.7), top = Math.max(110, y - V.cam.y + 20) * k, i, h, an, A;
  G.pillar(g, x, y + 6, 32 * w + 4, top, RG.r, 0.45 * w); G.pillar(g, x, y + 6, 18 * w + 2, top, RG.o, 0.7 * w); G.pillar(g, x, y + 6, 8 * w + 1, top * 0.96, RG.y, 0.55 * w);
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';
  for (i = 0; i < 2; i++) { g.beginPath(); for (h = 0; h <= 48; h++) { an = h * 0.2 - tm * 11 + i * PI; g[h ? 'lineTo' : 'moveTo'](x + sin(an) * (17 * w + 3) * (1.1 - h / 120), y + 4 - h / 48 * top); } g.strokeStyle = RG.r; g.globalAlpha = A * 0.7 * w; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = RG.y; g.globalAlpha = A * w; g.lineWidth = 1.1; g.stroke(); }
  g.restore();
  if (!V.lite) G.embers(g, x, y + 10, 60, top * 0.9, tm * 3, 31, RG.y, 14, w);
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('rengoku', big)], B = S.beats;
  K.reg('rengoku', big, { motion: big ? '불길을 큰 불 호랑이로 바꿔 달려들게 하기' : '불길을 불 호랑이로 바꿔 달려들게 하기',
    cast: function (c) {
      var a = c.rg = { n: 0 }, s = c.dx < -0.05 ? -1 : 1; con(c);
      c.dim(B[0] + 1.0).castPose(RG.o).sfx('fireRoar').pose('sink', B[0], 3); K.G.buzz(c, [16, 40, 16, 40, 16]);
      c.fx('rg_ground', { x: c.ux, y: c.uy, track: a, dur: B[0] + 2.4 });
      c.fx('rg_flame', { x: c.ux, y: c.uy, track: a, s: s, dur: B[0] + 0.08 });
      c.fx('rg_tiger', { x: c.ux, y: c.uy, x1: c.cx + c.dx * 1.6, y1: c.cy + c.dy * 1.6, big: big, go: 0.42, d: Math.max(0, B[0] - 0.3), dur: 0.95 });
    },
    cancel: function (c) { if (c.rg) c.rg.cancel = true; },
    beat: function (c) {
      var a = c.rg || (c.rg = {}), Q = [], s = c.dx < -0.05 ? -1 : 1; a.end = c.V.gclk;
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [RG.o, RG.y, RG.dk], c.lite ? 2 : 5, { spd: 60, up: 40, life: 0.45 }); }, 8);
      c.fx('b3rg_sea', { x: c.ux, y: c.uy, track: a, R: big ? 62 : 54, big: big, hold: big ? 2.0 : 1.6, dur: 4.6 }); c.fx('b3rg_sea', { x: c.ux, y: c.uy, L: 1, up: 1, track: a, R: big ? 62 : 54, big: big, hold: big ? 2.0 : 1.6, dur: 4.6 });
      c.fx('rg_slash', { x: c.ux, y: c.uy, track: a, Q: Q, a0: c.ang, s: s, dur: 1.0 });
      c.boom('slash').sfx('fireRoar').shake(big ? 0.4 : 0.3).stop(0.07).flash(RG.w, 0.07).wash(RG.r, 0.08, 0.6).light(c.ux, c.uy, 44, RG.o, 0.7, 0.5).pose('spin', 0.25, 3); K.G.buzz(c, [80, 40, 150]);
      if (big) c.at(0.14, function (c2) { if (a.cancel) return; c2.fx('rg_pyre', { x: c.ux, y: c.uy, track: a, dur: 1.5 }); c2.boom('quakeHit').shake(0.32); K.G.buzz(c2, [60, 40, 60, 40, 60]); [0.25, 0.5, 0.75].forEach(function (d, j) { c2.at(d, function (c3) { c3.shake(0.2 - 0.05 * j); }); }); });
    } });
});

// 불 호랑이 한 마리 (오른쪽을 본다. 몸 가운데가 0,0, 발밑이 y 13). 8.9.39 다시 그림: 윤곽선과 납작한 면을 거두고 불꽃의 결로만 짐승의 꼴이 읽히게 했다.
//   붉은 번짐 · 주황 몸 · 노란 흰 심의 세 겹, 등과 목덜미의 불갈기, 길게 끌리는 불 꼬리, 불이 가늘어지는 다리와 밝은 발끝, 흰 눈빛 둘.
//   소환수 그림과 달려드는 조각이 함께 쓴다 (소환수 그림은 파일이 다 읽히기 전에 그려질 수 있어 빛깔과 셈을 여기 안에 둔다)
// 염주의 불: 끝이 말려 오르는 불꽃 한 줄기 (한 번 구워 둔다). 밑동이 원점
function rgBlaze(k) {
  return b3Bake('rg_blaze' + k, 64, 124, 32, 116, function (q) {
    function sh(m) { q.beginPath(); q.moveTo(-15 * m, 0); q.bezierCurveTo(-24 * m, -26 * m, -6 * m, -42 * m, -12 * m, -66 * m); q.bezierCurveTo(-10 * m, -84 * m, 6 * m, -96 * m, (k ? 20 : 15) * m, -108 * m); q.bezierCurveTo(10 * m, -92 * m, 12 * m, -82 * m, 18 * m, -72 * m); q.bezierCurveTo(22 * m, -64 * m, 15 * m, -56 * m, 12 * m, -50 * m); q.bezierCurveTo(12 * m, -42 * m, 25 * m, -34 * m, 27 * m, -46 * m); q.bezierCurveTo(30 * m, -24 * m, 22 * m, -8 * m, 15 * m, 0); q.closePath(); }
    var gr; q.shadowColor = '#ff5a10'; q.shadowBlur = 14; gr = q.createLinearGradient(0, 0, 0, -108); gr.addColorStop(0, '#ffb02a'); gr.addColorStop(0.45, '#ff6a1a'); gr.addColorStop(1, '#d8200a'); q.fillStyle = gr; sh(1); q.fill(); q.shadowBlur = 0; q.strokeStyle = '#8a1604'; q.lineWidth = 1.2; q.globalAlpha = 0.6; q.stroke(); q.globalAlpha = 1;
    gr = q.createLinearGradient(0, 0, 0, -84); gr.addColorStop(0, '#ffe88a'); gr.addColorStop(0.6, '#ffb62e'); gr.addColorStop(1, '#ff7a1a'); q.fillStyle = gr; sh(0.74); q.fill(); gr = q.createLinearGradient(0, 0, 0, -50); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#fff2b0'); gr.addColorStop(1, '#ffd24a'); q.fillStyle = gr; sh(0.44); q.fill(); });
}
function rgChar(R, hot) {      // 탄 땅: 숯이 된 판이 갈라지고 틈마다 불씨가 살아 있다
  return b3Bake('rg_char' + R + hot, R * 2.5, R * 1.7, R * 1.25, R * 0.85, function (q) {
    var i, j, a, r, P, n = 30, x, y; q.scale(1, 0.62);
    function edge(k) { q.beginPath(); for (i = 0; i < 64; i++) { a = i / 64 * PI * 2; r = R * k * (0.94 + 0.05 * sin(a * 5) + 0.06 * hs(i, 3) + 0.04 * sin(a * 11 + 1)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); }
    if (!hot) { q.fillStyle = '#1a0c0670'; edge(1.16); q.fill(); q.fillStyle = '#170b07e8'; edge(1); q.fill(); edge(1); q.clip(); }
    else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#ff6a10'; q.shadowBlur = 8; }
    for (i = 0; i < n * 2; i++) { a = hs(i, 1) * PI * 2; r = R * 0.95 * sqrt(hs(i, 2)); x = cos(a) * r; y = sin(a) * r; if (!hot) { q.fillStyle = ['#2c1810', '#3a2218', '#21110b'][i % 3]; q.beginPath(); for (j = 0; j < 6; j++) { var b = j / 6 * PI * 2, rr = (5 + 7 * hs(i, 4)) * (0.7 + 0.5 * hs(i * 6 + j, 5)); q[j ? 'lineTo' : 'moveTo'](x + cos(b) * rr, y + sin(b) * rr); } q.closePath(); q.fill(); } }
    for (i = 0; i < n; i++) { a = i / n * PI * 2 + hs(i, 6) * 0.3; r = i % 3 ? R * (0.25 + 0.3 * hs(i, 7)) : 4; P = [[cos(a) * r, sin(a) * r]]; for (j = 0; j < 4; j++) { a += (hs(i * 4 + j, 8) - 0.5) * 0.9; r += R * 0.16; if (r > R * 0.97) break; P.push([cos(a) * r, sin(a) * r]); } q.beginPath(); P.forEach(function (p, m) { q[m ? 'lineTo' : 'moveTo'](p[0], p[1]); }); if (hot) { q.strokeStyle = '#ff5a14'; q.lineWidth = 3; q.globalAlpha = 0.8; q.stroke(); q.strokeStyle = '#ffd05a'; q.lineWidth = 1.2; q.globalAlpha = 1; q.stroke(); } else { q.strokeStyle = '#080302'; q.lineWidth = 2.2; q.stroke(); } } });
}
X.kind('b3rg_sea', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 탄 땅과 뒤쪽에 선 불의 벽 (앞쪽의 낮은 불은 위층이 그린다)
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.3)), al = u01((p.dur - t) / 0.9), R = p.R, hot = 1 - u01((t - 1.6) / 2.2), st = G.out(u01(t / 0.28)) * (1 - G.io(u01((t - p.hold) / 0.9))), i, a, n = V.lite ? 7 : 11, h; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.7, '#140804', 0.55 * al, 0.62); b3Put(g, rgChar(R, 0), x, y, k, k, al); b3Put(g, rgChar(R, 1), x, y, k, k, al * (0.22 + 0.78 * hot) * (0.88 + 0.12 * sin(tm * 6)), 1); G.glow(g, x, y, R * 1.3, '#ff7a1c', al * (0.15 + 0.5 * hot), 0.6); }
  for (i = 0; i < n; i++) { a = (p.up ? 0.12 : 1.12) * PI + (p.up ? 0.76 : 0.76) * PI * i / (n - 1); h = (p.up ? 0.26 : 0.5 + 0.55 * abs3(sin(a))) * (0.75 + 0.5 * hs(i, 4)) * st * (0.86 + 0.14 * sin(tm * (7 + 3 * hs(i, 5)) + i * 2)) * (p.big ? 1.18 : 1); if (h < 0.03) continue; g.save(); g.translate(x + cos(a) * R * 1.02, y + sin(a) * R * 0.62 + 3); g.transform(1, 0, sin(tm * 5 + i * 1.3) * 0.1, 1, 0, 0); b3Put(g, rgBlaze(i % 2), 0, 0, (i % 2 ? 1 : -1) * (0.5 + 0.3 * h), h, 0.94); g.restore(); }
  if (!p.up) return; if (t < 0.5) { a = t / 0.5; G.ring(g, x, y, 12 + R * 2 * out(a), '#ffb02a', (1 - a) * (1 - a), { w: 6 * (1 - a) + 1, sq: 0.62 }); }
  if (!V.lite) { G.embers(g, x, y, R * 2.3, 130, tm * 1.3, 7, '#ffb84a', 18, al * (0.25 + 0.75 * hot)); }
} });
function abs3(v) { return v < 0 ? -v : v; }
function rgTongue(g, x, y, w, h, lean) {
  var C = ['#ff4a1c', '#ff8a2a', '#ffe07a'], L, k;
  for (L = 0; L < 3; L++) { k = 1 - L * 0.28; g.fillStyle = C[L]; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * k * 0.9 + lean * 0.3, y - h * k * 0.55, x + lean * k, y - h * k); g.quadraticCurveTo(x + w * k * 0.9 + lean * 0.5, y - h * k * 0.5, x + w * k, y); g.fill(); }
}
function rgBeast(g, t, run, bite) {
  var S = Math.sin, TAU = Math.PI * 2, i, q, fl, gr, hx = 18, hy = -4.6, A0 = g.globalAlpha;
  function lick(x, y, ang, w, h) { g.save(); g.translate(x, y); g.rotate(ang); rgTongue(g, 0, 0, w, h, 0); g.restore(); }      // 아무 쪽으로나 눕는 불혀
  function body(k) { g.beginPath(); g.moveTo(-18 - k, 0); g.bezierCurveTo(-18 - k, -7 - k, -9, -7.6 - k, 0, -6.6 - k); g.bezierCurveTo(7, -11.4 - k, 17 + k, -9.4 - k, 18.4 + k, -2); g.bezierCurveTo(19 + k, 5.4 + k, 11, 8.6 + k, 4, 5.8 + k); g.bezierCurveTo(-4, 3.6 + k, -18 - k, 6.4 + k, -18 - k, 0); g.closePath(); }      // 어깨가 솟고 허리가 잘록한 몸
  function head(k) { g.beginPath(); g.moveTo(hx - 7 - k, hy - 1); g.quadraticCurveTo(hx - 5, hy - 7.4 - k, hx + 2, hy - 6.6 - k); g.quadraticCurveTo(hx + 8, hy - 5 - k, hx + 12.6 + k, hy + 0.4); g.quadraticCurveTo(hx + 12.4 + k, hy + 3.4 + k, hx + 8, hy + 4.4 + k); g.quadraticCurveTo(hx + 1, hy + 6.6 + k, hx - 4, hy + 5.4 + k); g.quadraticCurveTo(hx - 7.6 - k, hy + 3.4, hx - 7 - k, hy - 1); g.closePath(); }      // 이마가 낮고 주둥이가 앞으로 뻗은 쐐기 머리
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < 8; i++) { q = i / 7; rgTongue(g, -17 - q * 17, 1 - S(q * 2.6) * 11 + S(t * 8 + i) * 1.6 * q, 4 * (1 - q * 0.66), 10 - 4 * q, -5 - 3 * q); }      // 길게 끌리는 불 꼬리: 불혀가 이어져 가늘어진다
  [[-12, run, 0], [-7, -run, 0], [9, -run, 1], [14, run, 1]].forEach(function (L) {      // 다리: 위는 붉고 아래로 갈수록 밝아지는 불의 쐐기, 발끝은 흰 발톱빛
    var fx = L[0] + L[1] + (L[2] && bite ? 6 : 0), fy = L[2] && bite ? 10 : 13.2;
    gr = g.createLinearGradient(0, 1, 0, 13.4); gr.addColorStop(0, '#ff4a1c'); gr.addColorStop(0.55, '#ff8a2a'); gr.addColorStop(1, '#ffe07a'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(L[0] - 3.4, 1); g.quadraticCurveTo(L[0] + L[1] * 0.5 - 2.6, 8, fx - 1.2, fy); g.lineTo(fx + 2.6, fy); g.quadraticCurveTo(L[0] + L[1] * 0.5 + 2.4, 7, L[0] + 3.4, 1); g.closePath(); g.fill();
    lick(L[0] - 2.6, 5, -2.2, 1.5, 5);
    g.fillStyle = '#fffbe0'; g.beginPath(); g.moveTo(fx - 1.2, fy - 1.4); g.lineTo(fx + 4.2, fy + 0.2); g.lineTo(fx - 1.2, fy + 0.2); g.fill(); });
  for (i = 0; i < 3; i++) lick(-16, -3 + i * 3.2, -1.75 - i * 0.22 + S(t * 7 + i) * 0.1, 3.2, 9 - i);      // 엉덩이에서 뒤로 날리는 불
  for (i = 0; i < 3; i++) lick(-8 + i * 6, 4.4 + (i === 2 ? 1.4 : 0), -2.5 + S(t * 6 + i * 2) * 0.1, 2, 5.4);      // 배 밑으로 흘러내리는 불
  for (i = 0; i < 8; i++) { fl = 0.7 + 0.3 * S(t * 9 + i * 1.7); rgTongue(g, -15 + i * 4.3, -4.4 - (i > 4 ? 2 : 0), 3.8, (11 + 6 * (i % 2) + (i > 4 ? 3 : 0)) * fl, -8 - 3 * S(t * 6 + i)); }      // 등의 불갈기: 어깨 쪽이 높고 뒤로 눕는다
  g.globalAlpha = A0 * 0.45; g.fillStyle = '#ff3a14'; body(2.4); g.fill(); g.globalAlpha = A0;      // 붉은 번짐
  gr = g.createLinearGradient(-19, 0, 19, 0); gr.addColorStop(0, '#ff5a1c'); gr.addColorStop(0.45, '#ff8a2a'); gr.addColorStop(1, '#ffb040'); g.fillStyle = gr; body(0); g.fill();      // 주황 몸: 뒤는 붉고 앞은 밝다
  gr = g.createLinearGradient(0, -10, 0, 8); gr.addColorStop(0, '#ffe07ab0'); gr.addColorStop(0.5, '#ff8a2a00'); gr.addColorStop(1, '#c02a0c90'); g.fillStyle = gr; body(0); g.fill();      // 위는 노랗게 빛나고 배는 짙다
  g.globalAlpha = A0 * 0.55; g.fillStyle = '#c02a0c'; for (i = 0; i < 4; i++) { q = -12 + i * 6; g.beginPath(); g.moveTo(q - 1.5, -6.6 - (i > 1 ? 2 : 0)); g.lineTo(q + 1.7, -6.8 - (i > 1 ? 2 : 0)); g.quadraticCurveTo(q + 0.4, -2, q - 2.4, 2.6); g.quadraticCurveTo(q - 1, -3, q - 1.5, -6.6 - (i > 1 ? 2 : 0)); g.fill(); } g.globalAlpha = A0;      // 뒤로 쓸린 불꽃 꼴 줄무늬 (옅게)
  gr = g.createRadialGradient(6, -3, 0.5, 4, -2.6, 13); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.3, '#fff2b0d0'); gr.addColorStop(1, '#ffe89000'); g.fillStyle = gr; g.beginPath(); g.ellipse(3, -2.6, 13, 3.6, -0.1, 0, TAU); g.fill();      // 노란 흰 심: 등줄기에서 가슴으로
  for (i = 0; i < 4; i++) lick(hx - 5.4, hy - 4 + i * 2.8, -1.1 - i * 0.42 + S(t * 8 + i) * 0.08, 2.6, 9.4 - i * 0.8);      // 목둘레의 불갈기: 부채처럼 뒤로
  lick(hx - 3, hy - 5.4, -0.34, 2, 7 + S(t * 11)); lick(hx + 1.6, hy - 6, -0.12, 1.9, 6.4 + S(t * 11 + 2));      // 귀: 뒤로 젖힌 불혀 둘
  gr = g.createLinearGradient(hx - 7, 0, hx + 12, 0); gr.addColorStop(0, '#ff7a24'); gr.addColorStop(0.6, '#ffb040'); gr.addColorStop(1, '#fff2b0'); g.fillStyle = gr; head(0); g.fill();      // 머리: 주둥이로 갈수록 희다
  lick(hx - 1, hy - 3.6, -1.2, 1.5, 6.4); lick(hx + 3.4, hy - 3.8, -1.3, 1.3, 5.4); lick(hx - 2, hy + 4.4, -1.9, 1.6, 6);      // 이마와 뺨에서 뒤로 쓸리는 불털 (둥근 알처럼 보이지 않게)
  if (bite) {      // 벌린 입: 아래턱이 떨어지고 안은 흰 불빛, 송곳니 둘
    g.fillStyle = '#ff5a1c'; g.beginPath(); g.moveTo(hx + 0.4, hy + 4.6); g.lineTo(hx + 11.6, hy + 3); g.quadraticCurveTo(hx + 10.4, hy + 9.4, hx + 6.4, hy + 10.6); g.quadraticCurveTo(hx + 1.6, hy + 9.4, hx + 0.4, hy + 4.6); g.fill();
    g.fillStyle = '#fffbe0'; g.beginPath(); g.moveTo(hx + 2.4, hy + 4.8); g.lineTo(hx + 10.4, hy + 3.8); g.lineTo(hx + 7, hy + 8.4); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(hx + 4, hy + 3.8); g.lineTo(hx + 5.6, hy + 3.7); g.lineTo(hx + 4.9, hy + 7.2); g.fill(); g.beginPath(); g.moveTo(hx + 8.6, hy + 3.2); g.lineTo(hx + 10.2, hy + 3.1); g.lineTo(hx + 9.5, hy + 6.4); g.fill(); }
  [[hx + 2.4, hy - 1.6, 1.25], [hx + 7.6, hy - 0.6, 0.8]].forEach(function (e) {      // 눈: 치켜뜬 흰 빛 둘 (둘레의 노란 번짐)
    gr = g.createRadialGradient(e[0], e[1], 0.2, e[0], e[1], 3.8 * e[2]); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.45, '#fffbe0c0'); gr.addColorStop(1, '#fff6c000'); g.fillStyle = gr; g.beginPath(); g.arc(e[0], e[1], 3.8 * e[2], 0, TAU); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(e[0] - 2.4 * e[2], e[1] - 1.3 * e[2]); g.lineTo(e[0] + 2.6 * e[2], e[1] + 0.3); g.lineTo(e[0] - 1.4 * e[2], e[1] + 1.1 * e[2]); g.fill(); });
  g.restore();
}
// 불 호랑이가 뛰쳐나간다: 불길을 끌며 포물선으로 뛰어 적에게 내리 덮치고, 닿는 자리에 발톱 자국 셋과 불꽃이 터진다 (그림은 rgBeast)
X.kind('rg_tiger', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, tm = V && !V.calmN ? time : 0, x1 = tx(p.x1), y1 = tx(p.y1), q = out(u01(t / p.go)), s = p.big ? 1.0 : 0.86, dir = x1 >= x ? 1 : -1, gy = y + (y1 - y) * q, cx = x + (x1 - x) * q, cy = gy - sin(q * PI) * (p.big ? 30 : 18), e = u01((t - p.go) / (p.dur - p.go)), a = 1 - u01((e - 0.55) / 0.45), i, k, L = sqrt((x1 - x) * (x1 - x) + (y1 - y) * (y1 - y)) || 1, ca = (x1 - x) / L, sa = (y1 - y) / L;
  g.save(); g.globalAlpha *= a * u01(t * 14);
  G.shadow(g, cx, gy + 4, 15 * s, 0.32);
  for (i = 1; i <= (V.lite ? 3 : 6); i++) { k = Math.max(0, q - i * 0.07); G.fire(g, x + (x1 - x) * k, y + (y1 - y) * k + 6 - sin(k * PI) * (p.big ? 30 : 18) * 0.5, 9, (22 - i * 2.4) * (1 - e), tm * 1.6 + i, i + 3, 0.75 * (1 - e) * (q - k > 0.01 ? 1 : 0), [RG.r, RG.o, RG.y]); }      // 뒤로 끌리는 불길
  G.glow(g, cx, cy - 10, 34 * s, RG.o, 0.5);
  g.save(); g.translate(cx, cy - 13 * s); g.scale(dir * s, s); g.rotate(-0.28 * cos(q * PI)); rgBeast(g, tm, sin(tm * 24) * 3, q > 0.7); g.restore();
  G.glow(g, cx - dir * 4 * s, cy - 16 * s, 20 * s, RG.y, 0.4); G.fire(g, cx - dir * 8 * s, cy - 14 * s, 22 * s, 16 * s, tm * 2.2, 7, 0.5, [RG.r, RG.o, RG.y]);      // 몸 위로 타오르는 불빛 (붙인 그림처럼 보이지 않게)
  G.flare(g, cx + dir * 19 * s, cy - 21 * s, 5 + 2 * sin(tm * 30), RG.w, 0.9, tm * 3);      // 눈의 빛
  if (!V.lite) G.embers(g, cx - dir * 10, cy, 34, 30, tm * 2, 5, RG.y, 8, 1 - e);
  g.restore();
  if (e > 0 && e < 1) {      // 내리 덮친 자리: 발톱 자국 셋과 불꽃
    for (i = -1; i <= 1; i++) G.slash(g, x1 - sa * i * 7, y1 - 6 + ca * i * 7, Math.atan2(sa, ca) + 0.5, 15 + 3 * (1 - Math.abs(i)), e, i ? RG.o : RG.y, { arc: 1.9, w: 0.3, dir: dir, stay: 0.5 });
    G.ring(g, x1, y1 + 5, 8 + 34 * G.out(e), RG.o, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); G.fire(g, x1, y1 + 6, 20, 30 * (1 - e * 0.5), tm * 2, 9, 1 - e, [RG.r, RG.o, RG.y]);
    if (!V.lite) { G.sparks(g, x1, y1 - 6, e, 11, RG.y, { n: 12, r: 40, up: 0.7, len: 6 }); G.debris(g, x1, y1 + 4, e, 5, '#5a3a28', { n: 5, r: 26, h: 16, s: 2.4 }); }
  }
} });

// ── 젠이츠 (8.9.32 다시 그림 · 붓은 K.G): 꾸벅 졸다 발밑에 정전기가 튀고, 곧은 빛 한 줄이 길을 가른다. 한 박자 늦게 벼락이 적마다 내리꽂힌다.
//   각성은 여섯 줄이 엇갈려 쌓이고 하늘에서 큰 벼락이 떨어진다. 박자와 숫자는 그대로 ──
var ZN = { y: '#ffd23a', o: '#ff9a1c', w: '#fffbe0', dk: '#0a0804' };
// 바닥: 갈 길이 먼저 그을리고 가는 금빛 줄이 떤다. 지나간 줄마다 달아오른 자국이 엇갈려 쌓여 식고, 잔번개가 그 위를 긴다
X.kind('zn_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, now = V.gclk, fo = u01((p.dur - t) / 0.9), grow = G.out(t / 0.25), L = p.len * grow, ca = p.ca, sa = p.sa, nx = -sa, ny = ca, sd = V.calmN ? 1 : Math.floor(time * 14), i, k, o, hot, q, mx = x + ca * p.len / 2, my = y + sa * p.len / 2;
  g.save(); g.globalAlpha *= u01(t * 10) * fo;
  for (k = 0; k <= L; k += 13) G.soft(g, x + ca * k, y + sa * k + 5, 11, ZN.dk, 0.6, 0.6);
  if (!a.n) G.streak(g, x, y + 5, x + ca * L, y + sa * L + 5, 0.9, ZN.y, 0.45 + 0.3 * sin(time * 40));
  if (p.one && a.n) { hot = 1 - u01((now - a.at[0]) / 2.6);      // 기본: 빛이 지나간 자리가 한 줄로 타서 골이 된다. 달아올랐다 천천히 식고, 골 곁으로 그을음이 번진다
    for (k = 0; k <= p.len; k += 10) G.soft(g, x + ca * k, y + sa * k + 5, 15, ZN.dk, 0.55, 0.6);
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#050402'; g.lineWidth = 4.2; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(x, y + 5); g.lineTo(x + ca * p.len, y + sa * p.len + 5); g.stroke(); g.restore();
    G.streak(g, x, y + 5, x + ca * p.len, y + sa * p.len + 5, 4.5 * hot, ZN.o, 0.7 * hot); G.streak(g, x + ca * p.len, y + sa * p.len + 5, x, y + 5, 1.6 * hot, ZN.w, 0.8 * hot);
    if (!V.lite && hot > 0) for (i = 0; i < 4; i++) { k = hs(i, sd) * p.len * 0.85; G.bolt(g, x + ca * k, y + sa * k + 5, x + ca * (k + 14) + nx * (hs(i, sd + 2) - 0.5) * 26, y + sa * (k + 14) + 5 + ny * (hs(i, sd + 2) - 0.5) * 20 - 6 * hs(i, sd + 4), i % 2 ? ZN.y : ZN.w, hot * 0.9, sd * 5 + i + 20, { jit: 3, segs: 4, w: 0.8, fork: 1 }); }
    if (a.end != null) for (i = 1; i < 4; i += 2) { G.crack(g, x + ca * p.len * i / 4, y + sa * p.len * i / 4, 16, 3 + i, 0.75); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x + ca * p.len * i / 4, y + sa * p.len * i / 4, 16, 3 + i, 0.85, ZN.y); g.restore(); } } }
  for (i = 0; i < a.n; i++) { hot = 1 - u01((now - a.at[i]) / 1.5); o = a.n > 1 ? (i - 2.5) * 3.2 : 0; q = i % 2 ? -1 : 1;
    G.streak(g, mx + nx * o - ca * q * p.len / 2, my + ny * o - sa * q * p.len / 2 + 5, mx + nx * o + ca * q * p.len / 2 + nx * o * 0.6, my + ny * o + sa * q * p.len / 2 + 5 + ny * o * 0.6, 1.2 + 1.8 * hot, hot > 0.4 ? ZN.y : ZN.o, 0.25 + 0.75 * hot); }
  if (a.n && !V.lite) { hot = 1 - u01((now - a.at[a.n - 1]) / 1.6); for (i = 0; i < 3; i++) { k = hs(i, sd) * p.len * 0.8; G.bolt(g, x + ca * k, y + sa * k + 5, x + ca * (k + 18) + nx * (hs(i, sd + 2) - 0.5) * 16, y + sa * (k + 18) + 5 + ny * (hs(i, sd + 2) - 0.5) * 12, ZN.w, hot * 0.8, sd * 5 + i, { jit: 3, segs: 4, w: 0.7, fork: 0 }); } }
  if (a.end != null) { hot = 1 - u01((now - a.end) / 1.6); G.soft(g, mx, my + 4, 26, ZN.dk, 0.7, 0.7); G.crack(g, mx, my, 30, 6, 0.8); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, mx, my, 30, 6, 0.9, ZN.y); g.restore(); if (!V.lite) G.embers(g, mx, my + 10, p.len, 40, V.calmN ? 0 : time * 1.3, 5, ZN.y, 10, hot); } }
  g.restore();
} });
// 자세: 발밑에 정전기가 튀고 허리의 칼자루에 빛이 모인다
X.kind('zn_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var sd = V.calmN ? 2 : Math.floor(time * 20), q = G.io(f), a = fade(f, 0.1, 0.12), i, an, r;
  g.save(); g.globalAlpha *= a; G.pool(g, x, y + 4, 18 + 8 * q, ZN.y, 0.5 + 0.3 * q);
  for (i = 0; i < (V.lite ? 3 : 6); i++) { an = hs(i, sd) * PI * 2; r = 8 + 12 * hs(i, sd + 1); G.bolt(g, x + cos(an) * 3, y + 6 + sin(an) * 2, x + cos(an) * r, y + 6 + sin(an) * r * 0.5 - 6 * hs(i, sd + 2), i % 2 ? ZN.y : ZN.w, 0.85, sd * 7 + i, { jit: 2.5, segs: 4, w: 0.8, fork: 1 }); }
  G.ring(g, x, y + 6, 30 * (1 - q) + 5, ZN.y, 0.3 + 0.5 * q, { w: 1.2 }); G.orb(g, x - p.s * 4, y - 4, 1.5 + 3.5 * q, ZN.y, 0.9);
  if (f > 0.7) G.flare(g, x - p.s * 4, y - 4, 6 + 30 * (f - 0.7), ZN.w, (f - 0.7) / 0.3, 0.3);
  g.restore();
} });
// 한 줄: 곧은 빛이 길 끝까지 한 번에. 곁줄 둘과 줄을 감는 번개, 뒤에 남는 잔상. 가늘어지며 사라진다
X.kind('zn_flash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, x0 = x, y0 = y - 7, x1 = tx(p.x1), y1 = tx(p.y1) - 7, q = G.out(t / 0.06), al = t < 0.1 ? 1 : 1 - u01((t - 0.1) / (p.dur - 0.1)), hx = x0 + (x1 - x0) * q, hy = y0 + (y1 - y0) * q, L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L, sd = V.calmN ? 3 : Math.floor(time * 24), i;
  g.save(); g.globalAlpha *= al;
  i = p.w || 1; if (i > 1) G.streak(g, x0, y0, hx, hy, 16 * al, ZN.o, 0.35 * al); G.streak(g, x0, y0, hx, hy, 5 * i * (0.4 + 0.6 * al), ZN.y, 1); G.streak(g, hx, hy, x0, y0, 1.8 * i * al, ZN.w, 0.85);
  for (i = -1; i <= 1; i += 2) G.streak(g, x0 + nx * i * 6, y0 + ny * i * 6, hx + nx * i * 6 - (x1 - x0) / L * 12, hy + ny * i * 6 - (y1 - y0) / L * 12, 0.8, ZN.w, 0.6);
  if (!V.lite) for (i = 0; i < 2; i++) G.bolt(g, x0, y0, hx, hy, ZN.w, 0.75, sd * 3 + i + p.sd, { jit: 6, segs: 8, w: 0.9, fork: 2 });
  g.restore();
  if (t < 0.14) { G.flare(g, hx, hy, 16 * (1 - t / 0.14) + 3, ZN.w, 1 - t / 0.14, p.sd); G.glow(g, x0, y0, 16, ZN.y, (1 - t / 0.14) * 0.7); }
} });
// 벼락: 맞은 자리마다 하늘에서 번개가 내리꽂히고 벤 자국이 난다 (한 조각이 모두). 각성의 마지막은 가운데에 굵은 벼락과 빛기둥. lead 초 동안은 가는 번개가 자리를 잡는다
X.kind('zn_thunder', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur - (p.lead || 0), tm = V.calmN ? 0 : time, sd = V.calmN ? 5 : Math.floor(time * 22), top = V.cam.y + 58 / (V.k || 2), Q = p.Q, j, px, py, e, i, an, r;
  if (t < 0) { e = 1 + t / p.lead; G.ring(g, x, y + 4, 12 + 40 * (1 - G.io(e)), ZN.y, 0.3 + 0.5 * e, { w: 1.4 }); if (hs(sd, 3) < 0.6) G.bolt(g, x + (hs(sd, 4) - 0.5) * 30, top, x, y, ZN.w, 0.35 + 0.3 * e, sd, { jit: 8, segs: 9, w: 0.8, fork: 1 }); G.glow(g, x, top + 10, 40, ZN.y, 0.3 * e); return; }
  e = u01(t / 0.5);
  for (j = 0; j < Q.length; j++) { px = tx(Q[j][0]); py = tx(Q[j][1]) - 4;
    if (t < 0.3) G.bolt(g, px + (hs(j, 7) - 0.5) * 36, top, px, py, j % 2 ? ZN.y : ZN.w, 1 - t / 0.3, sd * 3 + j, { jit: 9, segs: 9, w: 1.4, fork: 2 });
    G.hit(g, px, py, 11, e, ZN.y, j + 3); if (t < 0.45) G.slash(g, px, py, p.a + (j % 2 ? 0.5 : -0.4), 15, t / 0.45, ZN.w, { arc: 2.4, w: 0.28, dir: j % 2 ? 1 : -1, stay: 0.5 });
    if (!V.lite && e < 1) G.sparks(g, px, py, e, j * 3 + 2, ZN.w, { n: 7, r: 28, up: 0.6, len: 6 });
  }
  if (!p.big && p.o) { var ox = tx(p.o[0]), oy = tx(p.o[1]), ex2 = tx(p.e[0]), ey2 = tx(p.e[1]), q, tt;      // 기본: 늦게 온 천둥이 길을 따라 차례로 내리꽂힌다
    for (i = 0; i < 5; i++) { q = (i + 0.5) / 5; px = ox + (ex2 - ox) * q; py = oy + (ey2 - oy) * q - 2; tt = t - i * 0.04; if (tt < 0) continue;
      if (tt < 0.34) { e = tt / 0.34; G.pillar(g, px, py + 6, 9 * (1 - e), Math.max(100, py - V.cam.y + 20), ZN.y, (1 - e) * 0.8); G.bolt(g, px + (hs(i, 9) - 0.5) * 44, top, px, py, i % 2 ? ZN.w : ZN.y, 1 - e, sd * 3 + i + 60, { jit: 10, segs: 10, w: 2.2, fork: 2 }); }
      if (tt < 0.5) { e = tt / 0.5; G.ring(g, px, py + 5, 5 + 22 * G.out(e), ZN.y, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.6, sq: 0.6 }); }
      tt = t - 0.55 - (4 - i) * 0.07; if (tt > 0 && tt < 0.3) { e = tt / 0.3; G.bolt(g, px, py + 4, px + (hs(i, 2) - 0.5) * 18, py - 18 - 14 * hs(i, 5), ZN.w, 1 - e, sd * 2 + i, { jit: 4, segs: 5, w: 1, fork: 1 }); G.glow(g, px, py, 9, ZN.y, (1 - e) * 0.7); if (!V.lite) G.sparks(g, px, py, e, i + 9, ZN.y, { n: 5, r: 18, up: 0.8, len: 5 }); }      // 메아리: 골을 거슬러 잔번개가 튄다
    }
    if (t < 0.12) G.glow(g, (ox + ex2) / 2, (oy + ey2) / 2 - 8, 70, ZN.w, (1 - t / 0.12) * 0.5);
  }
  if (p.big) {
    if (t < 0.14) G.glow(g, x, y - 8, 66, '#ffffff', (1 - t / 0.14) * 0.8);
    if (t < 0.6) { G.pillar(g, x, y + 6, 22 * (1 - e * 0.7), Math.max(110, y - V.cam.y + 20) * G.back(t / 0.08), ZN.y, (1 - e) * 0.95); for (i = 0; i < 2; i++) G.bolt(g, x + (hs(i, sd) - 0.5) * 50, top, x, y, ZN.w, 1 - t / 0.6, sd * 3 + i + 40, { jit: 12, segs: 10, w: 2.6, fork: 3 }); }
    G.ring(g, x, y + 4, 12 + 84 * G.out(e), ZN.y, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1 });
    if (t < 0.45) for (i = 0; i < (V.lite ? 4 : 9); i++) { an = i / 9 * PI * 2 + hs(i, 4) * 0.5; r = (30 + 40 * hs(i, 6)) * G.out(t / 0.16); G.bolt(g, x, y + 4, x + cos(an) * r, y + 4 + sin(an) * r * 0.6, i % 2 ? ZN.y : ZN.w, 1 - t / 0.45, sd * 5 + i, { jit: 5, segs: 6, w: 1.1, fork: 2 }); }
    if (!V.lite && e < 1) G.debris(g, x, y + 4, u01(t / 0.8), 9, '#4a4030', { n: 8, r: 50, h: 26, s: 2.6 });
  }
} });
// 벼락이 땅에 새긴 무늬 (한 번 구워 둔다 · 오른쪽으로 뻗는다): 지나간 줄에서 고사리 잎처럼 갈라지고 또 갈라지는 번개의 길
function znFern(hot) {
  return b3Bake('zn_fern' + hot, 150, 104, 35, 52, function (q) {
    var S = []; function br(x, y, a, len, w, d, sd) { var i, n = 4 + (d ? 0 : 1), px = x, py = y; for (i = 0; i < n; i++) { a += (hs(sd * 7 + i, d + 1) - 0.5) * 0.85; var nx = px + cos(a) * len / n, ny = py + sin(a) * len / n * 0.8; S.push([px, py, nx, ny, w * (1 - i / n * 0.5)]); px = nx; py = ny; if (d < 3 && len > 7) br(px, py, a + (i % 2 ? 0.75 : -0.75) * (0.8 + 0.5 * hs(sd + i, 9)), len * (0.5 - 0.05 * i), w * 0.6, d + 1, sd * 3 + i + 1); } }
    for (var i = 0; i < 11; i++) br(i * 8, 0, (i % 2 ? 1 : -1) * (1.05 - 0.35 * hs(i, 2)), 30 + 20 * hs(i, 3), 2.3, 1, i + 1); br(84, 0, 0.1, 26, 2.6, 1, 40); br(-2, 0, PI - 0.15, 22, 2.2, 1, 50);
    S.push([-8, 0, 40, 1, 4.4], [40, 1, 92, -0.6, 4.4]);
    (hot ? [['#ff9a10', 1.8, 0.16], ['#ffd23a', 0.5, 0.95], ['#ffffff', -0.4, 1]] : [['#0c0a06', 0.5, 0.62], ['#3a2c18', -0.9, 0.5]]).forEach(function (L) { if (hot) q.globalCompositeOperation = 'lighter'; q.strokeStyle = L[0]; q.globalAlpha = L[2]; S.forEach(function (s) { q.lineWidth = Math.max(0.35, s[4] * (L[0] === '#ffffff' ? 0.4 : hot ? 1 : 0.62) + Math.max(0, L[1]) * Math.min(1, s[4])); q.beginPath(); q.moveTo(s[0], s[1]); q.lineTo(s[2], s[3]); q.stroke(); }); }); });
}
X.kind('b3zn_fern', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.3) / 0.9), k = V.calmN ? 1 : out(u01(t / 0.25)), fl = hs(Math.floor(tm * 14), 3) > 0.72 ? 1.5 : 1, i, q; y += 6;
  G.soft(g, x + cos(p.a) * 40, y + sin(p.a) * 40, 72, '#120c04', 0.5 * al, 0.6);
  g.save(); g.translate(x, y); g.rotate(p.a); g.beginPath(); g.rect(-35 * k, -52 * k, 150 * k, 104 * k); g.clip(); b3Put(g, znFern(0), 0, 0, 1, 1, al); b3Put(g, znFern(1), 0, 0, 1, 1, al * Math.min(1, (0.05 + 0.95 * hot) * fl), 1); g.restore();
  if (!V.calmN) for (i = 0; i < (V.lite ? 2 : 4); i++) { q = (tm * 1.1 + i * 0.25) % 1; var u = hs(Math.floor(tm * 1.1 + i * 0.25) + i * 9, 2); if (q < 0.28) G.bolt(g, x + cos(p.a) * 80 * u, y + sin(p.a) * 80 * u, x + cos(p.a) * 80 * u + (hs(i, 7) - 0.5) * 40, y + sin(p.a) * 80 * u - 26 - 30 * hs(i, 8), '#ffd23a', (1 - q / 0.28) * al, Math.floor(tm * 20) + i, { w: 1.3, fork: 1 }); }      // 남은 전기가 이따금 튄다
} });
// 늦게 온 천둥: 지나간 길 전체가 굵은 번개 한 줄기로 화면 끝에서 끝까지 터지고, 둘레로 벼락이 내린다
X.kind('b3zn_roar', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || V.calmN || p.track.cancel) return; var t = f * p.dur, ca = cos(p.a), sa = sin(p.a), w = 1 - u01((t - 0.12) / 0.42), L = 210, i, k, sd = Math.floor(t * 22), top = Math.max(140, y - V.cam.y + 20); y -= 2;
  if (w > 0) { for (i = 0; i < 3; i++) G.bolt(g, x - ca * L, y - sa * L, x + ca * L, y + sa * L, i ? '#ffd23a' : '#ff9a1c', w * (i ? 1 : 0.7), sd * 3 + i, { jit: i ? 13 + 5 * i : 9, segs: 15, w: i ? 2.6 * w + 0.6 : 7 * w, fork: i ? 5 : 0 }); G.streak(g, x - ca * L, y - sa * L, x + ca * L * 1.1, y + sa * L * 1.1, 11 * w * w, '#ffe88a', w); G.glow(g, x, y, 100, '#fff3b0', 0.7 * w * w, 0.6); }
  for (i = 0; i < (p.big ? 6 : 5); i++) { k = (t - 0.06 - i * 0.075) / 0.26; if (k <= 0 || k >= 1) continue; var px = x + ca * (i - 2.3) * 32 + (hs(i, 3) - 0.5) * 60 * abs3(sa) + (hs(i, 2) - 0.5) * 20, py = y + 8 + sa * (i - 2.3) * 28 + (hs(i, 4) - 0.5) * 44 * abs3(ca); G.bolt(g, px + (hs(i, 5) - 0.5) * 60, py - top, px, py, '#ffd23a', 1 - k, i * 5 + Math.floor(k * 4), { jit: 14, segs: 11, w: 3.4 * (1 - k) + 0.8, fork: 4 }); G.ring(g, px, py, 4 + 26 * out(k), '#ffe88a', 1 - k, { w: 2.6 * (1 - k) + 0.5 }); G.flare(g, px, py - 2, 18 * (1 - k) + 2, '#ffffff', 1 - k, i); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('zenitsu', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('zenitsu', big, { motion: big ? '번개가 여섯 번 오가고 하늘에서 내리꽂기' : '졸다가 번개 한 줄, 늦게 오는 천둥',
    cast: function (c) {
      var a = c.zn = { n: 0, at: [], o: [c.ux, c.uy], e: [c.ux + c.dx * 5, c.uy + c.dy * 5], ang: atan2(c.dy, c.dx) }, s = c.dx < -0.05 ? -1 : 1, lead = big ? B[0] - 0.02 : 0.28;
      con(c); c.dim(Z + (big ? 0.9 : 1.6)).pose('sink', lead, 3); K.G.buzz(c, [8, 30, 8, 30, 8]);
      c.fx('zn_ground', { x: c.ux, y: c.uy, track: a, ca: c.dx, sa: c.dy, len: 80, one: !big, dur: Z + (big ? 2.3 : 3.2) });
      c.fx('zn_charge', { x: c.ux, y: c.uy, track: a, s: s, dur: lead });
      if (!big) { c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '쿨…', s: s, dur: 0.3 });
        c.at(lead, function (c2) { if (a.cancel) return; a.n = 1; a.at[0] = c2.V.gclk; c2.fx('zn_flash', { x: a.o[0], y: a.o[1], x1: a.e[0], y1: a.e[1], track: a, sd: 1, w: 1.8, dur: 0.55 }); c2.sfx('zap').shake(0.16).flash(ZN.w, 0.04); if (!c2.calm) c2.streak(8, a.ang, ZN.y, 0.2, 0.6); K.G.buzz(c2, 30); }); }
      else c.sfx('zap');
    },
    cancel: function (c) { if (c.zn) c.zn.cancel = true; },
    beat: function (c, i, L) {
      var a = c.zn || (c.zn = { n: 0, at: [], o: [c.ux, c.uy], e: [c.cx, c.cy], ang: 0, cancel: true }), Q = [], r = i % 2, mx = (a.o[0] + a.e[0]) / 2, my = (a.o[1] + a.e[1]) / 2;
      c.hits(function (x, y) { Q.push([x, y]); }, 6);
      if (big && !L) {
        a.n = i + 1; a.at[i] = c.V.gclk;
        c.fx('zn_flash', { x: r ? a.e[0] : a.o[0], y: r ? a.e[1] : a.o[1], x1: r ? a.o[0] : a.e[0], y1: r ? a.o[1] : a.e[1], track: a, sd: i + 1, dur: 0.32 }); c.sfx('zap').shake(0.1 + 0.02 * i); K.G.buzz(c, 18);
        Q.forEach(function (q) { c.burst(q[0], q[1] - 0.3, [ZN.y, ZN.w], c.lite ? 1 : 3, { spd: 60, up: 26, life: 0.3 }); });
        if (i === n - 2) c.at(0.03, function (c2) { if (a.cancel) return; c2.fx('zn_thunder', { x: mx, y: my, track: a, Q: Q, a: a.ang, big: 1, lead: Z - B[n - 2] - 0.03, dur: Z - B[n - 2] - 0.03 + 0.9 }); c2.wash('#141020', 0.1, Z - B[n - 2]).sfx('charge'); K.G.buzz(c2, [10, 60, 10, 60, 10, 60, 10]); });
        return;
      }
      a.end = c.V.gclk;
      if (!big) { c.fx('zn_thunder', { x: mx, y: my, track: a, Q: Q, a: a.ang, o: a.o, e: a.e, dur: 1.4 }); c.wash('#141020', 0.08, 0.5); c.at(0.55, function (c2) { if (!a.cancel) { c2.sfx('zap').shake(0.12); K.G.buzz(c2, [10, 40, 10, 40, 10]); } }); }
      Q.forEach(function (q) { c.burst(q[0], q[1] - 0.3, [ZN.y, ZN.w], c.lite ? 3 : 7, { spd: 80, up: 30, life: 0.4 }); });
      c.fx('b3zn_fern', { x: a.o[0], y: a.o[1], a: a.ang, track: a, dur: 4.4 }); c.fx('b3zn_roar', { x: mx, y: my, a: a.ang, big: big, track: a, dur: 0.85 });
      c.boom('thunderBig').shake(big ? 0.45 : 0.34).stop(big ? 0.09 : 0.07).flash(ZN.w, 0.1).light(mx, my, 44, ZN.y, 0.8, 0.45); K.G.buzz(c, [80, 40, 150]);
      if (big) [0.15, 0.3].forEach(function (d, j) { c.at(d, function (c2) { c2.shake(0.22 - 0.08 * j); }); });
    } });
});

// ── 아카자 (8.9.43 다시 그림 · 붓은 K.G): 발을 구르면 땅이 넓게 갈라지며 푸른 눈꽃 나침반이 또렷이 펼쳐져 따라다닌다. 바늘이 가리킨 적에게 푸른 기의 주먹이 날아가
//   박히고, 맞은 자리마다 푸른 불꽃놀이가 터지고 땅에 서리 금이 남는다. 나침반이 꺼질 때 기본은 눈꽃이 깨져 흩어지고, 각성은 하늘에 불꽃놀이가 잇달아 터진다.
//   박자와 숫자는 그대로 (나침반은 발밑 겹에 깔린다) ──
var AZ = { b: '#5ac8ff', d: '#2a6ae0', w: '#e8f8ff', p: '#ff7ab8', dk: '#060a18' }, azAt = null, azAim = null, azHits = [], azSpr = null;
function azFlake(R) {      // 눈꽃 한 송이를 한 번 구워 둔다: 여섯 가지와 곁가지, 가운데의 육각
  if (typeof document === 'undefined') return null; var S2 = R + 8, cv = document.createElement('canvas'), q, i, j, an, pass; cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.globalCompositeOperation = 'lighter'; q.lineCap = 'round';
  for (pass = 0; pass < 3; pass++) { q.strokeStyle = pass === 2 ? AZ.w : pass ? AZ.b : AZ.d; q.lineWidth = pass === 0 ? 6 : pass === 1 ? 2.4 : 0.9; q.globalAlpha = pass === 0 ? 0.45 : 0.95; q.beginPath();
    for (i = 0; i < 6; i++) { an = i / 6 * PI * 2; q.moveTo(cos(an) * 5, sin(an) * 5); q.lineTo(cos(an) * R * 0.92, sin(an) * R * 0.92);
      for (j = 1; j <= 3; j++) { var d = R * (0.28 + j * 0.18), l = R * (0.26 - j * 0.05); q.moveTo(cos(an) * d, sin(an) * d); q.lineTo(cos(an) * d + cos(an + 0.9) * l, sin(an) * d + sin(an + 0.9) * l); q.moveTo(cos(an) * d, sin(an) * d); q.lineTo(cos(an) * d + cos(an - 0.9) * l, sin(an) * d + sin(an - 0.9) * l); }
      q.moveTo(cos(an) * R * 0.2, sin(an) * R * 0.2); q.lineTo(cos(an + PI / 3) * R * 0.2, sin(an + PI / 3) * R * 0.2); }
    q.stroke(); }
  return [cv, S2];
}
function azDisc(g, R) {      // 나침반의 바닥: 짙은 남빛 원반. 이 위에서 눈꽃의 선이 또렷이 읽힌다 (밖에서 translate 한 자리에 그린다)
  var gr = g.createRadialGradient(0, 0, R * 0.1, 0, 0, R); gr.addColorStop(0, 'rgba(10,22,64,0.86)'); gr.addColorStop(0.8, 'rgba(6,12,40,0.8)'); gr.addColorStop(1, 'rgba(6,10,24,0.55)');
  g.save(); g.scale(1, 0.6); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill(); g.restore();
}
function azFist() {      // 금빛 주먹 그림에서 주먹만 잘라 푸른 기의 빛으로 한 번 구워 둔다 (그림이 아직 안 읽혔으면 null). 오른쪽을 본다
  if (azSpr) return azSpr; var im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!im || typeof document === 'undefined') return null;
  var cv = document.createElement('canvas'), q; cv.width = 100; cv.height = 117; q = cv.getContext('2d');
  try { q.drawImage(im, 218, 182, 100, 117, 0, 0, 100, 117); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(40,130,255,0.74)'; q.fillRect(0, 0, 100, 117); q.fillStyle = 'rgba(200,236,255,0.2)'; q.fillRect(0, 0, 100, 40); } catch (x) { return null; }
  return (azSpr = cv);
}
function azDraw(g, x, y, ang, len, a) {      // 주먹 한 개: 끝(너클)이 (x, y), 길이 len
  var im = azFist(); if (!im || !(a > 0)) return false; var h = len * 117 / 100;
  g.save(); g.translate(x, y); g.rotate(ang); if (cos(ang) < 0) g.scale(1, -1); g.imageSmoothingEnabled = true; g.globalAlpha *= a; g.drawImage(im, -len, -h * 0.5, len, h);
  g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.22; g.drawImage(im, -len, -h * 0.5, len, h); g.restore(); return true;
}
function azBurst(g, G, x, y, e, R, seed, cols, n) {      // 불꽃놀이 한 송이: 가운데가 번쩍하고 가닥이 퍼지며 끝이 처진다
  var i, an, r, k = G.out(e), a = 1 - e, c, dr = 12 * e * e;
  if (e < 0.3) G.glow(g, x, y, R * 0.36, cols[0], (1 - e / 0.3) * 0.5);
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + hs(seed, 3) * 2; r = R * k * (0.62 + 0.38 * hs(i, seed)); c = cols[i % cols.length];
    G.streak(g, x + cos(an) * r * 0.5, y + sin(an) * r * 0.5 + dr * 0.4, x + cos(an) * r, y + sin(an) * r + dr, 1.8 * a + 0.3, c, a); G.glow(g, x + cos(an) * r, y + sin(an) * r + dr, 2.6, c, a); }
}
X.kind('az_compass', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (!G) return; if (w) { x = w.x * 16 + 8; y = w.y * 16 + 8; }
  var el = f * p.dur, a = Math.min(1, el / 0.25, (p.dur - el) / 0.35), R = 3.2 * 16 * G.back(el / 0.3), t = V.calmN ? 0 : time, big = p.dur <= 4.6, rate = big ? 2 : 1, k = (el * rate) % 1, i, an, nd, r0;
  azAt = [x, y, V.gclk]; if (!p.bk) p.bk = azFlake(50);
  g.save(); g.translate(x, y + 5); g.globalAlpha *= a;
  G.soft(g, 0, 0, R * 1.35, AZ.dk, 0.6, 0.62); azDisc(g, R * 1.04);
  G.ring(g, 0, 0, R, AZ.b, 1, { w: 3.6, sq: 0.6 }); G.ring(g, 0, 0, R * 1.08, AZ.d, 0.55, { w: 1, sq: 0.6, core: false }); G.ring(g, 0, 0, R * 0.62, AZ.b, 0.55, { w: 1.2, sq: 0.6, core: false });
  G.ring(g, 0, 0, R * (0.2 + 0.85 * k), AZ.w, (1 - k) * 0.6, { w: 1.4, sq: 0.6, core: false });      // 박자마다 퍼지는 물결
  for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; r0 = i % 3 ? 0.9 : 0.8; G.streak(g, cos(an) * R * r0, sin(an) * R * r0 * 0.6, cos(an) * R * 1.02, sin(an) * R * 1.02 * 0.6, i % 3 ? 1.4 : 2.6, i % 3 ? AZ.b : AZ.w, 0.9); if (!(i % 3)) G.glow(g, cos(an) * R * 1.08, sin(an) * R * 1.08 * 0.6, 4.5, big ? AZ.p : AZ.w, 0.9); }      // 열두 눈금, 네 방위는 길고 밝다
  if (p.bk) { g.save(); g.scale(1, 0.6); g.rotate(t * 0.25); g.imageSmoothingEnabled = true; g.drawImage(p.bk[0], -p.bk[1] * R / 50, -p.bk[1] * R / 50, p.bk[1] * 2 * R / 50, p.bk[1] * 2 * R / 50); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.55 + 0.25 * sin(t * 4); g.drawImage(p.bk[0], -p.bk[1] * R / 50, -p.bk[1] * R / 50, p.bk[1] * 2 * R / 50, p.bk[1] * 2 * R / 50);
    if (big) { g.rotate(-t * 0.6); g.globalAlpha *= 0.55; g.drawImage(p.bk[0], -p.bk[1] * R / 84, -p.bk[1] * R / 84, p.bk[1] * 2 * R / 84, p.bk[1] * 2 * R / 84); } g.restore(); }
  nd = azAim && V.gclk - azAim[1] < 0.45 ? azAim[0] : t * 2.6;      // 바늘: 분홍 날, 흰 심, 끝의 빛. 반대쪽으로 짧은 꼬리
  G.streak(g, 0, 0, cos(nd) * R * 0.9, sin(nd) * R * 0.9 * 0.6, 4.2, AZ.p, 0.95); G.streak(g, 0, 0, cos(nd) * R * 0.86, sin(nd) * R * 0.86 * 0.6, 1.4, AZ.w, 0.9); G.streak(g, 0, 0, -cos(nd) * R * 0.3, -sin(nd) * R * 0.3 * 0.6, 2.6, AZ.b, 0.8);
  G.glow(g, cos(nd) * R * 0.9, sin(nd) * R * 0.9 * 0.6, 6, AZ.p, 0.9); G.orb(g, 0, 0, 3.4, AZ.w, 0.95);
  if (!V.lite) G.embers(g, 0, 6, R * 1.9, 40, t * 1.1, 3, AZ.b, big ? 9 : 6, 0.7);
  g.restore();
} });
// 푸른 기의 주먹: 나침반 한가운데에서 가리킨 적까지 곧게 날아가 박힌다. 뒤로 잔상 둘과 눌린 바람의 고리, 맞는 순간 눈꽃이 찍힌다. 터지는 불꽃놀이는 b3az_fw 가 이어 그린다
X.kind('az_punch', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, fly = 0.15, ox = azAt && V.gclk - azAt[2] < 0.3 ? azAt[0] : x, oy = azAt && V.gclk - azAt[2] < 0.3 ? azAt[1] - 8 : y - 8, ex = x, ey = y - 8, q = Math.pow(u01(el / fly), 1.5), hx = ox + (ex - ox) * q, hy = oy + (ey - oy) * q, ang = atan2(ey - oy, ex - ox), e, i, an, ok;
  if (el < 0.05) azAim = [atan2((ey - oy) / 0.6, ex - ox), V.gclk];
  if (!p.reg) { p.reg = 1; while (azHits.length && (V.gclk - azHits[0][2] > 2.5 || azHits.length > 24)) azHits.shift(); azHits.push([ex, ey, V.gclk + fly, (ex * 7 + ey * 3) | 0]); }
  if (!p.bk) p.bk = azFlake(50);
  if (el < fly + 0.2) { e = 1 - u01((el - fly - 0.06) / 0.14); G.streak(g, ox, oy, hx, hy, 9, AZ.d, e * 0.8); G.streak(g, ox, oy, hx, hy, 3, AZ.b, e * 0.9);
    g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = AZ.b; g.lineWidth = 1.6; for (i = 1; i < 4; i++) { g.globalAlpha *= 0.8; g.beginPath(); g.ellipse(hx - cos(ang) * (16 + i * 11), hy - sin(ang) * (16 + i * 11), 3 + i, 10 + i * 4, ang, 0, PI * 2); g.stroke(); } g.restore();      // 눌린 바람의 고리
    G.glow(g, hx, hy, 12, AZ.d, e * 0.5);
    azDraw(g, hx - cos(ang) * 20, hy - sin(ang) * 20, ang, 22, e * 0.22); azDraw(g, hx - cos(ang) * 9, hy - sin(ang) * 9, ang, 27, e * 0.4); ok = azDraw(g, hx + cos(ang) * 3, hy + sin(ang) * 3, ang, 32, Math.min(1, e * 1.6));
    if (!ok) G.orb(g, hx, hy, 6, AZ.b, e); }
  if (el >= fly) { e = u01((el - fly) / (p.dur - fly)); G.glow(g, ex, ey, 13, AZ.d, (1 - e) * 0.8); G.ring(g, ex, ey, 6 + 18 * G.out(e), AZ.b, (1 - e) * (1 - e), { w: 3.4 * (1 - e) + 0.6 });
    if (p.bk) { g.save(); g.translate(ex, ey); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - e) * 0.7; an = (0.18 + 0.22 * G.out(e)); g.rotate(0.3); g.drawImage(p.bk[0], -p.bk[1] * an, -p.bk[1] * an, p.bk[1] * 2 * an, p.bk[1] * 2 * an); g.restore(); }
    if (!V.lite) G.sparks(g, ex, ey, e, 7, AZ.b, { n: 8, r: 28, up: 0.4, len: 7, w: 1.3 }); }
} });
// 맞은 자리마다 터지는 푸른 불꽃놀이와 땅에 남는 서리 금, 그리고 나침반이 꺼질 때의 끝내기 (gnd 면 땅의 겹: 서리 금과 식는 눈꽃 자국)
X.kind('b3az_fw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var now = V.gclk, t = f * p.dur, i, h, age, e, big = p.big, cols = big ? [AZ.b, AZ.p, AZ.d, AZ.w] : [AZ.b, AZ.d, AZ.b, AZ.w], ft = t - p.sd, fx2 = azAt ? azAt[0] : x, fy2 = azAt ? azAt[1] : y, k, an, n, R = 3.2 * 16, q;
  if (ft < 0) { a.fx = fx2; a.fy = fy2; } else { fx2 = a.fx != null ? a.fx : x; fy2 = a.fy != null ? a.fy : y; }
  for (i = 0; i < azHits.length; i++) { h = azHits[i]; age = now - h[2]; if (age < 0 || h[2] < a.t0) continue;
    if (p.gnd) { if (age < 1.8) { k = 1 - u01((age - 0.9) / 0.9); G.soft(g, h[0], h[1] + 12, 13, AZ.dk, 0.5 * k, 0.6); G.crack(g, h[0], h[1] + 8, 11, h[3] % 9 + 1, 0.8 * k); if (age < 0.9) { g.save(); g.globalAlpha *= 1 - age / 0.9; G.crack(g, h[0], h[1] + 8, 11, h[3] % 9 + 1, 0.9, AZ.b); g.restore(); } } }
    else if (age < 0.75) azBurst(g, G, h[0], h[1] - 4, age / 0.75, big ? 30 : 24, h[3], cols, V.lite ? 8 : 12); }
  if (ft < 0) return;
  if (!p.bk) p.bk = azFlake(50);
  if (p.gnd) {      // 꺼진 자리: 식어 가는 눈꽃 자국과 서리
    k = 1 - u01((ft - 0.5) / (p.dur - p.sd - 0.5)); G.soft(g, fx2, fy2 + 5, R * 1.1, AZ.dk, 0.55 * k, 0.62); g.save(); g.translate(fx2, fy2 + 5); g.globalAlpha *= k * 0.85; azDisc(g, R * 1.04); g.restore();
    if (p.bk) { g.save(); g.translate(fx2, fy2 + 5); g.scale(1, 0.6); g.rotate(0.4); g.globalAlpha *= 0.8 * k; g.drawImage(p.bk[0], -p.bk[1] * R / 50, -p.bk[1] * R / 50, p.bk[1] * 2 * R / 50, p.bk[1] * 2 * R / 50); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5; g.drawImage(p.bk[0], -p.bk[1] * R / 50, -p.bk[1] * R / 50, p.bk[1] * 2 * R / 50, p.bk[1] * 2 * R / 50); g.restore(); }
    e = u01(ft / 0.6); G.ring(g, fx2, fy2 + 5, R * (1 + 0.5 * G.out(e)), AZ.b, (1 - e) * (1 - e), { w: 2.4 * (1 - e) + 0.8, sq: 0.6 });
    return; }
  if (!big) {      // 기본: 눈꽃이 크게 한 번 빛나고 깨져 조각이 둘레로 흩어진다. 눈이 내린다
    e = u01(ft / 0.5); if (p.bk && e < 1) { g.save(); g.translate(fx2, fy2 - 6); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - e) * 0.75; k = 0.5 + 0.6 * G.out(e); g.rotate(0.2 + e * 0.5); g.drawImage(p.bk[0], -p.bk[1] * k, -p.bk[1] * k, p.bk[1] * 2 * k, p.bk[1] * 2 * k); g.restore(); }
    if (ft < 0.12) G.glow(g, fx2, fy2 - 4, 50, AZ.b, (1 - ft / 0.12) * 0.4);
    e = u01(ft / 0.9); for (i = 0; i < 12; i++) { an = i / 12 * PI * 2 + 0.26; k = R * (0.9 + 0.7 * G.out(e)) * (0.85 + 0.3 * hs(i, 5)); q = 4 + 3 * hs(i, 8);
      G.streak(g, fx2 + cos(an) * (k - q * 2.2), fy2 + 5 + sin(an) * (k - q * 2.2) * 0.6 - 14 * sin(PI * e), fx2 + cos(an) * k, fy2 + 5 + sin(an) * k * 0.6 - 14 * sin(PI * e), q * (1 - e * 0.6), i % 2 ? AZ.w : AZ.b, 1 - e * e); }
    if (!V.lite) G.drift(g, fx2, fy2 - 40, R * 2.4, 70, V.calmN ? 0 : time, 4, [AZ.w, AZ.b], 14, Math.min(1, ft / 0.3, (p.dur - t) / 0.5), { s: 1.8, round: 1, fall: 0.45 });
  } else {      // 각성: 하늘에 푸르고 분홍빛 불꽃놀이 여섯 송이가 잇달아 오르고 터진다
    n = V.lite ? 4 : 6;
    for (i = 0; i < n; i++) { q = ft - i * 0.13; if (q < 0) continue; an = i / n * PI * 2 + 0.7; h = [fx2 + cos(an) * R * (i ? 0.78 : 0), fy2 - 34 - 18 * hs(i, 2) - (i ? 0 : 16)]; k = 0.16;
      if (q < k) { e = q / k; G.streak(g, fx2, fy2 - 6, fx2 + (h[0] - fx2) * e, fy2 - 6 + (h[1] - fy2 + 6) * e, 2.2, AZ.w, 0.9); G.glow(g, fx2 + (h[0] - fx2) * e, fy2 - 6 + (h[1] - fy2 + 6) * e, 3, AZ.b, 0.7); }
      else if (q - k < 0.85) azBurst(g, G, h[0], h[1], (q - k) / 0.85, i ? 30 : 44, i + 11, i % 2 ? [AZ.p, '#ffb0d4'] : [AZ.b, AZ.d], i ? 14 : 18); }
    if (ft < 0.5 && p.bk) { e = ft / 0.5; g.save(); g.translate(fx2, fy2 - 6); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - e) * 0.8; k = 0.5 + 0.5 * G.out(e); g.drawImage(p.bk[0], -p.bk[1] * k, -p.bk[1] * k, p.bk[1] * 2 * k, p.bk[1] * 2 * k); g.restore(); }
  }
} });
// 여는 장면: 발밑으로 고리가 조여 오고 여섯 갈래의 빛이 뻗어 나침반의 자리를 잡는다
X.kind('az_pre', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = G.io(f), i, an;
  G.soft(g, x, y + 5, 46 * q + 10, AZ.dk, 0.6, 0.62); G.glow(g, x, y + 5, 14 + 18 * q, AZ.b, 0.55 * q, 0.6); G.ring(g, x, y + 5, 58 * (1 - q) + 6, AZ.b, 0.3 + 0.6 * q, { w: 1.8, sq: 0.6 });
  for (i = 0; i < 6; i++) { an = i / 6 * PI * 2; G.streak(g, x, y + 5, x + cos(an) * 52 * q, y + 5 + sin(an) * 52 * q * 0.6, 1.6, i % 2 ? AZ.w : AZ.b, 0.8 * (1 - f * 0.5)); }
} });
// 발 구르기: 땅이 넓게 갈라져 푸른 빛이 새고, 눈꽃이 땅에 크게 찍히며 고리가 둘레 3칸까지 퍼진다. 금은 나침반이 도는 내내 남는다
X.kind('az_stomp', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.6), hot = 1 - u01(t / 2.2), fo = u01((p.dur - t) / 0.8), k;
  if (!p.bk) p.bk = azFlake(50);
  G.soft(g, x, y + 5, 34, AZ.dk, 0.6 * fo, 0.62);
  G.crack(g, x, y, 36, 5, 0.85 * fo); G.crack(g, x, y, 24, 9, 0.7 * fo); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y, 36, 5, 0.95, AZ.b); G.crack(g, x, y, 24, 9, 0.8, AZ.w); g.restore(); }
  if (p.bk && t < 0.55) { k = 0.35 + 0.95 * G.out(t / 0.3); g.save(); g.translate(x, y + 5); g.scale(1, 0.6); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 1 - t / 0.55; g.drawImage(p.bk[0], -p.bk[1] * k, -p.bk[1] * k, p.bk[1] * 2 * k, p.bk[1] * 2 * k); g.restore(); }
  G.ring(g, x, y + 5, 8 + 56 * G.out(e), AZ.w, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.6 }); G.ring(g, x, y + 5, 6 + 40 * G.out(u01(t / 0.8)), AZ.b, (1 - u01(t / 0.8)), { w: 2, sq: 0.6, core: false });
  if (!V.lite && e < 1) { G.debris(g, x, y + 4, u01(t / 0.8), 3, '#3a4468', { n: 9, r: 40, h: 24, s: 2.8 }); G.lines(g, x, y + 2, 10 + 24 * e, 28 + 50 * e, 14, 3, AZ.b, (1 - e) * 0.7, 0.6); }
} });
K.w3.P.akaza = function () {      // 등 뒤에 뜨는 커다란 눈꽃 나침반 (가운데가 원점)
  return b3Bake('az_flake', 132, 132, 66, 66, function (q) { var i, j, L; q.shadowColor = '#4ac8ff'; for (L = 0; L < 3; L++) { q.shadowBlur = L ? 0 : 12; q.strokeStyle = ['#0c2c5a', '#5ad0ff', '#f0fcff'][L]; for (i = 0; i < 6; i++) { q.save(); q.rotate(i * PI / 3); q.lineWidth = [9, 5.4, 1.8][L]; q.beginPath(); q.moveTo(0, 0); q.lineTo(0, -52); q.stroke(); q.lineWidth = [6.4, 3.6, 1.2][L]; [[-18, 11], [-31, 15], [-43, 9]].forEach(function (Q) { for (j = -1; j <= 1; j += 2) { q.beginPath(); q.moveTo(0, Q[0]); q.lineTo(j * Q[1], Q[0] - Q[1] * 0.72); q.stroke(); } }); q.restore(); } q.lineWidth = [6, 3.4, 1.1][L]; q.beginPath(); for (i = 0; i <= 6; i++) q.lineTo(sin(i * PI / 3) * 24, -cos(i * PI / 3) * 24); q.stroke(); } for (i = 0; i < 12; i++) { q.save(); q.rotate(i * PI / 6); q.fillStyle = '#0c2c5a'; q.beginPath(); q.moveTo(-4.6, -56); q.lineTo(0, -65); q.lineTo(4.6, -56); q.lineTo(0, -51); q.fill(); q.fillStyle = i % 2 ? '#ff8ab8' : '#ffffff'; q.beginPath(); q.moveTo(-3, -56.4); q.lineTo(0, -62.6); q.lineTo(3, -56.4); q.lineTo(0, -53); q.fill(); q.restore(); } q.fillStyle = '#ffffff'; q.beginPath(); q.arc(0, 0, 5, 0, PI * 2); q.fill(); });
};
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('akaza', big)], B = S.beats, SD = big ? 4.1 : 5.1;
  K.reg('akaza', big, { motion: big ? '빛나는 나침반에서 주먹을 쏟아붓기' : '눈꽃 나침반을 펴고 가장 센 적부터 치기',
    cast: function (c) { con(c); c.azk = { t0: c.V.gclk }; c.dim(B[0] + 1.2).sfx('qi'); if (!c.calm) c.pose('hop', B[0] - 0.05, 3); K.G.buzz(c, 14); c.fx('az_pre', { x: c.ux, y: c.uy, dur: B[0] + 0.05 }); },
    cancel: function (c) { if (c.azk) c.azk.cancel = true; },
    beat: function (c) { var a = c.azk || (c.azk = { t0: c.V.gclk }); c.fx('w3_prop', { x: c.ux, y: c.uy, key: 'akaza', way: 'bloom', z: big ? 1.06 : 0.94, dy: 62, gy: 1, gl: big ? '#ff8ac8' : '#4ac8ff', gr: 100, spin: big ? 0.5 : 0.24, hot: big ? 0.35 : 0.16, em: '#a8ecff', dur: SD });
      c.fx('az_stomp', { x: c.ux, y: c.uy, dur: SD + 0.9 });
      c.fx('b3az_fw', { x: c.ux, y: c.uy, track: a, big: big, sd: SD, gnd: 1, L: 0, dur: SD + 2.0 }); c.fx('b3az_fw', { x: c.ux, y: c.uy, track: a, big: big, sd: SD, dur: SD + (big ? 1.9 : 1.5) });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [AZ.b, AZ.d], c.lite ? 2 : 4, { spd: 50, up: 20, life: 0.35 }); }, 10);
      c.at(SD, function (c2) { if (a.cancel) return; c2.sfx(big ? 'fireRoar' : 'frost').shake(big ? 0.26 : 0.18).flash(AZ.b, 0.05); K.G.buzz(c2, big ? [40, 30, 40, 30, 90] : 50); });
      c.boom('punch').boom('quakeHit').shake(0.34).stop(0.06).flash(AZ.b, 0.06).light(c.ux, c.uy, 52, AZ.d, 0.6, 0.5); K.G.buzz(c, [60, 30, 100]); } });
});

// ── 네즈코 (8.9.32 다시 그림 · 붓은 K.G): 분홍 핏방울이 둘레로 튀어 땅에 맺히고, 한꺼번에 불이 붙어 꽃으로 핀다. 가운데 큰 불꽃 꽃, 흩날리는 꽃잎, 천천히 잦아드는 분홍 불.
//   혈귀 모습인 동안은 발밑에 분홍 불이 따라다닌다. 박자와 숫자는 그대로 ──
var NZ = { d: '#ff2a7a', p: '#ff6aa8', l: '#ff9ac4', w: '#ffe4f0', dk: '#1a0610' }, NZ_R = 40;
function nzFlower(g, x, y, R, rot, a, n) {      // 불꽃 꽃 한 송이 (8.9.39 다시 그림): 선을 거두고 큰 꽃잎 몇 장을 빛의 면으로. 속은 비어 있고 끝으로 갈수록 밝다 (가운데의 적과 숫자가 보인다)
  if (!(a > 0) || !(R > 0.5)) return; var i, A, gr;
  g.save(); A = g.globalAlpha; g.translate(x, y); g.scale(1, 0.62); g.lineJoin = 'round';
  for (i = 0; i < n; i++) { g.save(); g.rotate(rot + i / n * PI * 2);
    g.beginPath(); g.moveTo(R * 0.3, 0); g.bezierCurveTo(R * 0.34, -R * 0.42, R * 0.78, -R * 0.2, R, 0); g.bezierCurveTo(R * 0.78, R * 0.2, R * 0.34, R * 0.42, R * 0.3, 0); g.closePath();      // 넓고 끝이 뾰족한 꽃잎
    gr = g.createLinearGradient(R * 0.3, 0, R, 0); gr.addColorStop(0, '#ff2a7a00'); gr.addColorStop(0.4, '#ff2a7a70'); gr.addColorStop(0.8, '#ff6aa8b0'); gr.addColorStop(1, '#ffe4f0e0'); g.globalAlpha = A * a * 0.7; g.fillStyle = gr; g.fill();
    g.globalCompositeOperation = 'lighter'; gr = g.createLinearGradient(R * 0.4, 0, R, 0); gr.addColorStop(0, '#ff6aa800'); gr.addColorStop(0.6, '#ff9ac4'); gr.addColorStop(1, '#ffffff'); g.globalAlpha = A * a * a * 0.9; g.strokeStyle = gr; g.lineWidth = Math.max(0.8, R * 0.022); g.stroke();      // 끝 쪽만 밝은 가는 테
    gr = g.createRadialGradient(R * 0.74, 0, 0, R * 0.74, 0, R * 0.3); gr.addColorStop(0, '#ffe4f0'); gr.addColorStop(0.5, '#ff9ac460'); gr.addColorStop(1, '#ff6aa800'); g.globalAlpha = A * a * 0.55; g.fillStyle = gr; g.fill();      // 꽃잎 속에서 타는 빛
    g.restore(); }
  g.restore();
}
// 바닥: 그을린 둘레, 튀어 맺힌 핏방울, 불이 붙은 뒤의 작은 꽃과 분홍 불, 흩날리는 꽃잎
X.kind('nz_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, end = a.end != null, ue = end ? V.gclk - a.end : 0, fo = u01((p.dur - t) / 1.0), hot = end ? 1 - u01(ue / 1.8) : 0, n = V.lite ? 7 : 13, i, an, d, px, py, q;
  g.save(); g.globalAlpha *= u01(t * 10) * fo;
  G.soft(g, x, y + 3, NZ_R * 1.5 * G.out(t / 0.3), NZ.dk, end ? 0.85 : 0.6, 0.8); G.ring(g, x, y + 3, NZ_R * G.out(t / 0.3), NZ.p, end ? 0.5 * hot : 0.5, { w: 1.2, sq: 0.8 });
  for (i = 0; i < n; i++) { an = hs(i, 2) * PI * 2; d = NZ_R * (0.35 + 0.6 * hs(i, 3)); q = G.out(u01((t - 0.04 - i * 0.012) / 0.26)); px = x + cos(an) * d * q; py = y + 3 + sin(an) * d * q * 0.8 - sin(PI * q) * 12;
    if (!end) { if (q < 1) G.streak(g, x + (px - x) * Math.max(0, 1 - 0.5 / Math.max(0.05, q)), y + 3 + (py - y - 3) * 0.6, px, py, 1.6, NZ.d, 0.8); G.glow(g, px, py, 4.6, NZ.d, 0.95 * u01(q * 4)); G.glow(g, px, py, 2, NZ.w, 0.9 * u01(q * 4));      // 튀는 핏방울과 자취
      if (q >= 1) { G.pool(g, px, py, 7 + 2 * sin(tm * 9 + i), NZ.d, 0.8); G.soft(g, px, py + 2, 6, NZ.dk, 0.5, 0.6); } }      // 땅에 맺혀 두근거린다
    else { q = u01((ue - hs(i, 5) * 0.12) / 0.25); G.soft(g, px, py + 2, 12, NZ.dk, 0.8, 0.6); G.pool(g, px, py, 8, NZ.d, 0.6 * hot); G.fire(g, px, py + 2, 7, (9 + 14 * (1 - u01(ue / 0.9)) + 5 * hs(i, 7)) * q, tm * 1.7 + i, i, 0.75 * hot * q, [NZ.d, NZ.p, NZ.l]); } }
  if (end && !V.lite) { G.drift(g, x, y + 14, NZ_R * 2.6, 70, tm, 11, [NZ.p, NZ.l, NZ.w], 12, u01(ue * 3) * (0.35 + 0.65 * hot), { s: 2.8, fall: 0.3, sway: 8 }); G.embers(g, x, y + 12, NZ_R * 2, 50, tm * 1.2, 4, NZ.p, 8, hot); }
  g.restore();
} });
// 몸이 커지며 모이는 분홍 빛
X.kind('nz_swell', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var q = G.io(f), a = fade(f, 0.1, 0.15);
  g.save(); g.globalAlpha *= a; G.pool(g, x, y + 4, 22 + 8 * q, NZ.d, 0.6); G.fire(g, x, y + 8, 18 + 6 * q, 18 + 20 * q, (V.calmN ? 0 : time) * 1.8, 4, 0.45, [NZ.d, NZ.p, NZ.l]); G.glow(g, x, y - 8, 14 + 14 * q, NZ.p, 0.5 + 0.3 * q); G.ring(g, x, y + 5, 34 * (1 - q) + 6, NZ.l, 0.3 + 0.5 * q, { w: 1.2 });
  if (!V.lite) G.embers(g, x, y + 6, 26, 40, (V.calmN ? 0 : time) * 2, 3, NZ.l, 8, 0.9); if (f > 0.72) G.flare(g, x, y - 10, 8 + 44 * (f - 0.72), NZ.w, (f - 0.72) / 0.28, 0.3);
  g.restore();
} });
// 터지는 불꽃 꽃: 가운데 큰 꽃이 피고 고리와 불티가 퍼진다. 맞은 자리마다 작은 꽃과 분홍 불 (Q 가 있으면 한 조각이 모두). 모습이 풀릴 때의 발차기도 이 조각
X.kind('nz_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  // 차례가 읽히게: 먼저 불기둥이 솟고 (0 ~ 0.2초), 그 불이 큰 꽃잎 다섯 장으로 벌어진다 (0.08초부터). 가운데는 비워 둔다
  var t = f * p.dur, tm = V.calmN ? 0 : time, R0 = p.r || 34, k = G.back(u01((t - 0.08) / 0.3)), a = 1 - u01((t - 0.4) / (p.dur - 0.4)), e = u01(t / 0.55), Q = p.Q || [], j, px, py, pa, pd, n = V.lite ? 4 : 7;
  G.soft(g, x, y + 3, R0 * 1.5, NZ.dk, 0.5 * a, 0.7);      // 꽃이 피는 자리의 그을린 바닥
  if (t < 0.5) { G.pillar(g, x, y + 5, 9 * (1 - t / 0.5) + 2, (p.r ? 74 : 44) * G.back(t / 0.14), NZ.p, (1 - t / 0.5) * 0.55); G.fire(g, x, y + 6, 16, (p.r ? 40 : 28) * G.out(t / 0.12), tm * 2.2, 3, (1 - t / 0.5) * 0.7, [NZ.d, NZ.p, NZ.w]); }      // 가운데로 솟는 분홍 불
  if (t > 0.08) nzFlower(g, x, y + 2, R0 * 1.15 * k, 0.3 + t * 0.35, a, 5);
  G.ring(g, x, y + 3, R0 * (0.4 + 1.1 * G.out(e)), NZ.l, (1 - e) * (1 - e), { w: 3 * (1 - e) + 1, sq: 0.7 });
  if (!p.r && t < 0.5) { G.slash(g, x, y - 3, 0.6, 30, t / 0.5, NZ.p, { arc: 5.4, w: 0.24, dir: 1, sq: 0.8, stay: 0.4, tail: 0.7 }); G.slash(g, x, y - 3, 0.9, 23, t / 0.5, NZ.w, { arc: 5, w: 0.14, dir: 1, sq: 0.8, stay: 0.4, tail: 0.75 }); }      // 모습이 풀릴 때의 크게 도는 발차기
  if (t > 0.1) for (j = 0; j < n; j++) { var q = u01((t - 0.1) / (p.dur - 0.1)); pa = j / n * PI * 2 + 0.5 + hs(j, 2) * 0.5; pd = R0 * (0.9 + 1.0 * G.out(q)) * (0.8 + 0.4 * hs(j, 3));      // 바깥으로 날려 천천히 내려앉는 큰 꽃잎 몇 장
    g.save(); g.translate(x + cos(pa) * pd + sin(tm * 3 + j) * 3, y - 2 + sin(pa) * pd * 0.62 - sin(PI * Math.min(1, q * 1.4)) * 16 + q * 8); g.rotate(pa + q * 3 + j); g.scale(1, 0.5 + 0.5 * Math.abs(cos(q * 7 + j))); g.globalAlpha *= (1 - q * q) * 0.95;
    g.fillStyle = NZ.d; g.beginPath(); g.moveTo(-5.6, 0); g.quadraticCurveTo(-1, -4.4, 5.6, 0); g.quadraticCurveTo(-1, 4.4, -5.6, 0); g.fill(); g.fillStyle = j % 2 ? NZ.l : NZ.w; g.beginPath(); g.moveTo(-4, 0); g.quadraticCurveTo(-0.6, -2.8, 4.4, 0); g.quadraticCurveTo(-0.6, 2.6, -4, 0); g.fill(); g.restore(); }
  for (j = 0; j < Q.length; j++) { px = tx(Q[j][0]); py = tx(Q[j][1]);      // 맞은 자리: 발밑의 작은 꽃과 분홍 불 (몸과 숫자를 가리지 않게 발밑에)
    nzFlower(g, px, py + 5, 10 * k, j * 1.3 + t * 0.5, a * 0.75, 5); if (t < 0.9) G.fire(g, px, py + 5, 9, 18 * (1 - t / 0.9 * 0.6), tm * 2 + j, j + 3, (1 - t / 0.9) * 0.6, [NZ.d, NZ.p, NZ.l]); }
} });
// 혈귀 모습: 발밑의 분홍 불과 떠오르는 불티가 따라다닌다
X.kind('nz_kick', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (!G) return; if (w) { x = w.x * 16 + 8; y = w.y * 16 + 8; }
  var a = Math.min(1, f * p.dur / 0.3, (1 - f) * p.dur / 0.5), tm = V.calmN ? 0 : time;
  g.save(); g.globalAlpha *= a; G.pool(g, x, y + 3, 17, NZ.p, 0.55); G.fire(g, x, y + 7, 18, 13, tm * 1.6, 2, 0.5, [NZ.d, NZ.p, NZ.w]); if (!V.lite) G.embers(g, x, y + 6, 20, 30, tm * 1.4, 6, NZ.l, 5, 0.8); g.restore();
} });
// 불꽃 연꽃의 꽃잎 한 장 (한 번 구워 둔다 · 밑동이 원점, 위로 선다)
// 대나무 한 그루 (한 번 구워 둔다 · 밑동이 원점): 마디마다 밝은 테, 꼭대기에 늘어진 잎
function nzBam(v) {
  return b3Bake('f1nz_bam' + v, 84, 212, 42, 204, function (q) { var i, j, gr, H = 27, N = 6, bend = function (u) { return (v ? -1 : 1) * 12 * u * u; };
    function leaf(x, y, a, L) { q.save(); q.translate(x, y); q.rotate(a); q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(L * 0.35, -5.5, L, 0); q.quadraticCurveTo(L * 0.35, 4.5, 0, 0); q.closePath(); q.strokeStyle = '#0c2414'; q.lineWidth = 2.6; q.stroke(); q.fillStyle = a * 7 % 1 > 0.5 ? '#3c9a4a' : '#6cc45c'; q.fill(); q.restore(); }
    for (i = 0; i < 12; i++) leaf(bend(0.95) + (hs(i, 1 + v) - 0.5) * 16, -H * N + 4 - 26 * hs(i, 4 + v), (i % 2 ? 0.35 : PI - 0.35) + (hs(i, 7) - 0.5) * 1.1, 24 + 12 * hs(i, 3));
    for (i = 0; i < N; i++) { var x0 = bend(i / N), x1 = bend((i + 1) / N), w = 6.2 - 0.5 * i, y0 = -i * H, y1 = y0 - H; q.beginPath(); q.moveTo(x0 - w, y0); q.quadraticCurveTo((x0 + x1) / 2 - w * 0.78, (y0 + y1) / 2, x1 - w * 0.95, y1); q.lineTo(x1 + w * 0.95, y1); q.quadraticCurveTo((x0 + x1) / 2 + w * 0.78, (y0 + y1) / 2, x0 + w, y0); q.closePath(); q.strokeStyle = '#0c2414'; q.lineWidth = 3.4; q.stroke(); gr = q.createLinearGradient(x0 - w, 0, x0 + w, 0); gr.addColorStop(0, '#2c7a3c'); gr.addColorStop(0.35, '#b4ec84'); gr.addColorStop(0.6, '#5cb850'); gr.addColorStop(1, '#1c5a30'); q.fillStyle = gr; q.fill(); }
    for (i = 1; i < N; i++) { q.fillStyle = '#0c2414'; q.fillRect(bend(i / N) - 7.6 + 0.5 * i, -i * H - 2.6, 15.2 - i, 5); q.fillStyle = '#dcffb0'; q.fillRect(bend(i / N) - 6.4 + 0.5 * i, -i * H - 1.4, 12.8 - i, 1.8); if (i > 2) for (j = -1; j <= 1; j += 2) { leaf(bend(i / N) + j * 5, -i * H, j > 0 ? -0.35 : PI + 0.35, 20); leaf(bend(i / N) + j * 7, -i * H - 2, j > 0 ? 0.3 : PI - 0.3, 24); } } });
}
// 숲의 자리: [x, y, 키, 기울기]. 뒤에서 앞으로. 앞쪽에는 낮은 그루터기만 둔다
var NZ_BAM = [[-38, -52, 0.94, -0.03], [18, -56, 1.02, 0.02], [66, -48, 0.9, 0.05], [-76, -40, 0.86, -0.07], [98, -30, 0.84, 0.1], [-104, -18, 0.74, -0.12], [124, -6, 0.68, 0.14], [-10, -48, 0.72, 0.03], [44, -44, 0.66, -0.04], [-124, 10, 0.56, -0.16], [142, 20, 0.5, 0.18]];
X.kind('f1nz_grove', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 대나무 숲이 둘레에 솟고, 분홍 불꽃이 밑동에서 마디를 타고 번져 오른다. 대나무는 타지 않는다 (나쁜 것만 태우는 불). 각성은 숲 사이로 아침 햇살이 내린다
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), big = p.big, n = big ? 11 : 9, i, j, k, P, h, z, e, PK = ['#ff2a7a', '#ff8abc', '#ffe4f0']; y += 6;
  G.soft(g, x, y, 128, '#0c1a10', 0.62 * al, 0.56);
  if (big) for (i = 0; i < 5; i++) { e = V.calmN ? 1 : u01((t - 0.5 - i * 0.12) / 0.6); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.72 * e * al * (0.85 + 0.15 * sin(tm * 1.5 + i)); h = g.createLinearGradient(0, y - 230, 0, y + 20); h.addColorStop(0, 'rgba(255,226,150,0)'); h.addColorStop(0.25, '#ffe29a'); h.addColorStop(1, 'rgba(255,180,160,0)'); g.fillStyle = h; z = x - 130 + i * 58; g.beginPath(); g.moveTo(z + 60, y - 230); g.lineTo(z + 82, y - 230); g.lineTo(z + 40, y + 20); g.lineTo(z - 14, y + 20); g.fill(); g.restore(); }
  if (big) for (i = 0; i < 5; i++) { e = u01((t - 0.6 - i * 0.12) / 0.6); G.glow(g, x - 117 + i * 58, y + 14, 34, '#ffd88a', 0.5 * e * al, 0.45); }      // 햇살이 닿은 바닥
  for (i = 0; i < n; i++) { P = NZ_BAM[i]; k = V.calmN ? 1 : G.back(u01((t - 0.03 * i) / 0.34)); if (k <= 0) continue; z = P[2] * (big ? 1.08 : 0.92); h = 162 * z; e = V.calmN ? 0.6 : u01((t - 0.35 - 0.06 * i) / 1.5); var X0 = x + P[0], Y0 = y + P[1], an = P[3] + 0.02 * sin(tm * 1.6 + i);
    G.soft(g, X0, Y0, 15, '#04100a', 0.6 * al, 0.45); g.save(); g.translate(X0, Y0); g.rotate(an); b3Put(g, nzBam(i % 2), 0, 0, z, z * k, al); g.restore();
    for (j = 0; j < (V.lite ? 1 : 3); j++) { var u = j / 3 * e, c = al * (1 - u01((t - p.dur + 1.5) / 1.1)) * u01(e * 5); if (j && e < 0.15) continue; G.fire(g, X0 + sin(an) * h * u * 1.1 + (j % 2 ? 4 : -3), Y0 + 3 - h * u, 13 - 2.5 * j, 26 - 5 * j, tm * 1.3 + i, i * 3 + j, c, PK); } G.glow(g, X0, Y0 - 8, 30, NZ.p, 0.32 * al * u01(e * 5)); }
  for (i = 0; i < (V.lite ? 6 : 14); i++) { e = i * 2.4; k = 38 + 78 * hs(i, 8); g.save(); g.globalAlpha *= al * u01(t * 3 - i * 0.08); g.translate(x + cos(e) * k, y + sin(e) * k * 0.55); g.rotate(e * 3); g.fillStyle = '#123018'; g.beginPath(); g.ellipse(0, 0, 5.6, 2.3, 0, 0, 7); g.fill(); g.fillStyle = i % 3 ? '#6cc45c' : '#ff8abc'; g.beginPath(); g.ellipse(0, -0.5, 4.6, 1.3, 0, 0, 7); g.fill(); g.restore(); }      // 바닥에 깔린 댓잎
  if (t < 0.7 && !V.calmN) { e = t / 0.7; G.ring(g, x, y, 12 + 125 * out(e), NZ.l, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.58 }); }
  if (!V.lite) { G.drift(g, x, y, 260, 130, tm, 4, ['#6cc45c', '#ff8abc', '#b4ec84'], 12, al, { s: 3, fall: 0.4, sway: 10 }); G.embers(g, x, y - 20, 230, 130, tm * 1.1, 9, NZ.l, 18, al); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('nezuko', big)], B = S.beats;
  K.reg('nezuko', big, { motion: big ? '분홍 불꽃 꽃을 터뜨리고 혈귀 발차기' : '피를 꽃처럼 터뜨리고 혈귀 모습으로',
    cast: function (c) { var a = c.nz = {}; con(c); c.dim(B[0] + 0.9).castPose(NZ.p).sfx('emberPop'); if (!c.calm) c.pose('rise', B[0], 2); K.G.buzz(c, [12, 50, 12, 50, 12]);
      c.fx('nz_field', { x: c.ux, y: c.uy, track: a, dur: B[0] + 2.4 }); c.fx('nz_swell', { x: c.ux, y: c.uy, track: a, dur: B[0] + 0.05 }); },
    cancel: function (c) { if (c.nz) c.nz.cancel = true; },
    beat: function (c) { var a = c.nz || (c.nz = {}), Q = []; a.end = c.V.gclk;
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [NZ.p, NZ.w], c.lite ? 2 : 5, { spd: 60, up: 40, life: 0.45 }); }, 6);
      c.fx('f1nz_grove', { x: c.ux, y: c.uy, track: a, big: big, dur: big ? 5 : 4.6 });
      c.fx('nz_bloom', { x: c.ux, y: c.uy, r: big ? 50 : 38, Q: Q, dur: big ? 1.1 : 0.9 });
      c.boom('boom').sfx('emberPop').shake(big ? 0.36 : 0.28).stop(0.07).flash(NZ.w, 0.07).wash(NZ.d, 0.07, 0.5).light(c.ux, c.uy, 44, NZ.p, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]);
      if (big) c.at(0.16, function (c2) { c2.shake(0.2); }); } });
});

// ── 요리이치 (8.9.43 다시 그림 · 붓은 K.G): 조용히 다가가 한 적 둘레에 굵은 불의 호를 하나씩 이어 그린다. 그은 호는 꺼지지 않고 타며 남아 해의 바퀴가 되고,
//   마지막에 바퀴가 둘레로 넓어지며 해가 뜨고 긴 햇살이 화면을 가른다. 땅에는 해 무늬로 탄 자국이 달아올랐다 천천히 식는다. 박자와 숫자는 그대로 ──
var YR = { r: '#ff3a1c', o: '#ff8a2a', y: '#ffe7a0', w: '#fff8e4', dk: '#0c0503' }, yrBk = null, YR_R = 34;
// 땅에 타서 남는 해 무늬를 한 번 구워 둔다: [그을린 것, 달아오른 것, 반 너비]. 둥근 테 · 불꽃처럼 휜 햇살 열두 가닥 · 안쪽에 겹친 칼길 여섯
function yrWheel() {
  if (yrBk || typeof document === 'undefined') return yrBk; var R = YR_R, S2 = Math.ceil(R * 1.8), mk = function (hot) {
    var cv = document.createElement('canvas'), q, i, an, gr, pass, b0, tip; cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round';
    if (!hot) { gr = q.createRadialGradient(0, 0, 2, 0, 0, S2); gr.addColorStop(0, 'rgba(10,4,2,0.8)'); gr.addColorStop(0.55, 'rgba(10,4,2,0.62)'); gr.addColorStop(1, 'rgba(10,4,2,0)'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, S2, 0, PI * 2); q.fill(); }
    else q.globalCompositeOperation = 'lighter';
    for (pass = 0; pass < (hot ? 3 : 1); pass++) {
      q.strokeStyle = q.fillStyle = !hot ? '#050201' : pass === 0 ? YR.r : pass === 1 ? YR.o : YR.y; q.globalAlpha = !hot ? 0.9 : pass === 0 ? 0.35 : pass === 1 ? 0.8 : 0.9; q.lineWidth = !hot ? 3 : pass === 0 ? 6 : pass === 1 ? 2.4 : 0.9;
      q.beginPath(); q.arc(0, 0, R, 0, PI * 2); q.stroke(); q.beginPath(); q.arc(0, 0, R * 0.36, 0, PI * 2); q.stroke();
      for (i = 0; i < 6; i++) { an = i / 6 * PI * 2 + 0.3; q.beginPath(); q.arc(cos(an) * R * 0.3, sin(an) * R * 0.3, R * 0.66, an - 0.95, an + 0.95); q.stroke(); }
      for (i = 0; i < 12; i++) { an = i / 12 * PI * 2; b0 = R + 2.5; tip = R * (i % 2 ? 1.42 : 1.7);
        q.beginPath(); q.moveTo(cos(an - 0.1) * b0, sin(an - 0.1) * b0); q.quadraticCurveTo(cos(an + 0.02) * (b0 + tip) * 0.5, sin(an + 0.02) * (b0 + tip) * 0.5, cos(an + 0.16) * tip, sin(an + 0.16) * tip);
        q.quadraticCurveTo(cos(an + 0.2) * (b0 + tip) * 0.5, sin(an + 0.2) * (b0 + tip) * 0.5, cos(an + 0.13) * b0, sin(an + 0.13) * b0); q.closePath(); if (hot && pass === 0) q.stroke(); else { if (!hot) q.globalAlpha = 0.5; q.fill(); if (!hot) q.globalAlpha = 0.9; } }
    }
    return cv; };
  return (yrBk = [mk(false), mk(true), S2]);
}
// 바닥: 적 발밑이 그을리고 칼길마다 달아오른다. 끝내기 뒤에는 해 무늬로 탄 자국이 넓게 남아 달아올랐다 식고, 테를 따라 잔불이 탄다
X.kind('yr_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 1.0), end = a.end != null, ue = end ? V.gclk - a.end : 0, hot = end ? 1 - u01(ue / 3.1) : 0, tm = V.calmN ? 0 : time, bk = yrWheel(), k, i, an, R = YR_R, full = Math.min(1, a.n / Math.max(1, p.n));
  g.save(); g.globalAlpha *= u01(t * 8) * fo; y += 4;
  G.soft(g, x, y, 30 + 26 * (end ? 1 : full), YR.dk, 0.66, 0.8); G.glow(g, x, y, 26 + 14 * full, YR.r, end ? 0.34 * hot : 0.14 + 0.22 * full, 0.8);
  if (!end) { for (i = 0; i < Math.min(a.n, p.n); i++) { k = 1 - u01((V.gclk - a.at[i]) / 0.9); an = i * 2.4; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = YR.o; g.lineCap = 'round'; g.lineWidth = 1.2 + 2 * k; g.globalAlpha *= 0.25 + 0.5 * k; g.beginPath(); g.ellipse(x, y, 24 + (i % 3) * 5, (24 + (i % 3) * 5) * 0.8, 0, an - 1.5, an + 1.5); g.stroke(); g.restore(); } }
  else if (bk) { k = G.out(ue / 0.3); g.save(); g.translate(x, y); g.scale(k * 1.0, k * 0.8); g.rotate(0.2); g.globalAlpha *= 0.3 + 0.6 * hot;
    g.drawImage(bk[0], -bk[2], -bk[2], bk[2] * 2, bk[2] * 2); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, hot * 1.5) * (0.82 + 0.18 * sin(tm * 9)); g.drawImage(bk[1], -bk[2], -bk[2], bk[2] * 2, bk[2] * 2); g.restore();
    if (hot > 0.25) for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / (V.lite ? 4 : 8) * PI * 2 + 0.5; G.fire(g, x + cos(an) * R, y + sin(an) * R * 0.8 + 2, 8, (9 + 7 * hs(i, 3)) * (hot - 0.25) * 1.33, tm * 1.6 + i, i + 1, (hot - 0.25) * 1.2, [YR.r, YR.o, YR.y]); }
    if (!V.lite) G.embers(g, x, y + 8, R * 3, 58, tm * 1.1, 7, YR.o, 16, hot); }
  g.restore();
} });
// 해의 바퀴: 박자마다 굵은 불의 호가 그어진다. 그은 호는 꺼지지 않고 타는 줄로 남아 차례로 겹쳐 바퀴가 되고, 호 끝마다 불길이 인다. 절반이 모이면 바퀴 둘레로 햇살이 돋는다
X.kind('yr_sun', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var now = V.gclk, tm = V.calmN ? 0 : time, N = p.n, i, age, R, a0, k, full = Math.min(1, a.n / N), al = a.end != null ? 1 - u01((now - a.end) / 0.22) : fade(f, 0.02, 0.04), an, d, m = Math.min(a.n, N), fl;
  g.save(); g.globalAlpha *= al; y -= 6;
  G.glow(g, x, y, 24 + 14 * full, YR.o, 0.18 + 0.34 * full);
  for (i = 0; i < m; i++) { age = now - a.at[i]; R = 24 + (i % 3) * 5; a0 = i * 2.4; d = i % 2 ? -1 : 1; fl = 0.75 + 0.25 * sin(tm * 14 + i * 1.7);
    if (age >= 0.26) { g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';      // 타며 남은 줄: 붉은 번짐 · 주황 · 밝은 심
      g.strokeStyle = YR.r; g.lineWidth = 5; g.globalAlpha *= 0.26 * fl; g.beginPath(); g.ellipse(x, y, R, R * 0.84, 0, a0 - 1.5, a0 + 1.5); g.stroke();
      g.strokeStyle = i % 2 ? YR.y : YR.o; g.lineWidth = 1.8; g.globalAlpha = g.globalAlpha / 0.26 * 0.8; g.beginPath(); g.ellipse(x, y, R, R * 0.84, 0, a0 - 1.45, a0 + 1.45); g.stroke(); g.restore(); }
    if (age < 0.34) G.slash(g, x, y, a0, R, age / 0.34, i % 2 ? YR.o : YR.r, { arc: 3.3, w: 0.36, dir: d, sq: 0.84, stay: 0.36, tail: 0.8 });
    if (age < 0.34 && !V.lite) G.sparks(g, x + cos(a0 + d * 1.5) * R, y + sin(a0 + d * 1.5) * R * 0.84, age / 0.34, i + 2, YR.y, { n: 6, r: 22, up: 0.5, len: 6, w: 1.1 });
    if (i >= m - 3 && age < 0.7) { k = 1 - age / 0.7; G.fire(g, x + cos(a0 + d * 1.45) * R, y + sin(a0 + d * 1.45) * R * 0.84 + 3, 7, 15 * k, tm * 2 + i, i + 4, k, [YR.r, YR.o, YR.y]); }
  }
  if (full > 0.4) { k = (full - 0.4) / 0.6; for (i = 0; i < 12; i++) { an = i / 12 * PI * 2 + tm * 0.9; G.streak(g, x + cos(an) * 36, y + sin(an) * 30, x + cos(an) * (36 + (10 + 8 * (i % 2)) * k), y + sin(an) * (30 + (10 + 8 * (i % 2)) * k), 2, i % 2 ? YR.y : YR.o, 0.85 * k); } }      // 햇살
  g.restore();
} });
// 끝내기: 바퀴가 한 바퀴 크게 그어지며 넓어지고 가운데에 해가 떠오른다. 긴 햇살이 멀리 뻗고, 맞은 자리마다 불의 칼자국과 불기둥 (한 조각이 모두). 각성은 해가 더 높이, 더 오래 뜬다
X.kind('yr_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, e = u01(t / 0.7), tm = V.calmN ? 0 : time, R = 26 + 30 * G.out(t / 0.28), Q = p.Q, i, j, an, k, big = p.big, sy, sr, se, ln;
  y -= 6;
  if (t < 0.12) G.glow(g, x, y, 70, YR.w, (1 - t / 0.12) * 0.5);
  if (t < 0.8) { G.slash(g, x, y, p.a, R, t / 0.8, YR.o, { arc: 6.1, w: 0.24, dir: 1, sq: 0.84, stay: 0.4, tail: 0.72 }); G.slash(g, x, y, p.a + PI, R * 0.74, Math.min(1, t / 0.7), YR.y, { arc: 5.8, w: 0.16, dir: -1, sq: 0.84, stay: 0.4, tail: 0.78 }); }
  G.ring(g, x, y + 10, R * (0.8 + 1.1 * G.out(e)), YR.o, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.8 });
  // 해: 기본은 적 머리 위로 낮게, 각성은 높이 떠서 오래 머문다. 불꽃 갈기가 둘레를 돈다
  k = G.out(t / (big ? 0.6 : 0.45)); se = 1 - u01((t - (big ? 1.0 : 0.55)) / (p.dur - (big ? 1.0 : 0.55))); sy = y - 8 - (big ? 44 : 24) * k; sr = (big ? 15 : 11) * G.back(t / 0.3);
  G.glow(g, x, sy, sr * 3.4, YR.r, 0.5 * se); G.glow(g, x, sy, sr * 2, YR.o, 0.6 * se);
  for (i = 0; i < (V.lite ? 8 : 14); i++) { an = i / (V.lite ? 8 : 14) * PI * 2 + tm * 0.7; ln = sr * (1.5 + 0.5 * sin(tm * 6 + i * 2.1) + 0.4 * (i % 2)); j = an + 0.5;
    G.streak(g, x + cos(an) * sr * 0.8, sy + sin(an) * sr * 0.8, x + cos(an) * sr + cos(j) * ln, sy + sin(an) * sr + sin(j) * ln, 3.2, i % 2 ? YR.o : YR.r, 0.85 * se); }
  G.orb(g, x, sy, sr, YR.o, se); G.glow(g, x, sy, sr * 0.7, YR.w, 0.8 * se);
  // 멀리 뻗는 햇살: 가늘고 길게, 번갈아 길이가 다르다
  for (i = 0; i < 20; i++) { an = i / 20 * PI * 2 + 0.16; k = R + 6; ln = (i % 2 ? 60 : 110) * G.out(e) * (big ? 1.2 : 1);
    G.streak(g, x + cos(an) * k, y + sin(an) * k * 0.84, x + cos(an) * (k + ln), y + sin(an) * (k + ln) * 0.84, (i % 2 ? 2 : 3.4) * (1 - e) + 0.3, i % 2 ? YR.y : YR.o, (1 - e) * 0.95); }
  if (!V.lite && e < 1) G.sparks(g, x, y, e, 9, YR.y, { n: 18, r: 80, up: 0.6, len: 8, grav: 16 });
  for (j = 0; j < Q.length; j++) { k = u01(t / 1.0); if (k < 1) { G.slash(g, tx(Q[j][0]), tx(Q[j][1]) - 6, j * 1.4, 15, Math.min(1, t / 0.4), YR.y, { arc: 2.6, w: 0.32, dir: j % 2 ? 1 : -1, stay: 0.5 }); G.fire(g, tx(Q[j][0]), tx(Q[j][1]) + 4, 12, 24 * (1 - k * 0.7), tm * 2 + j, j + 3, (1 - k) * 0.9, [YR.r, YR.o, YR.y]); } }
} });
K.w3.P.yrsun = function () {      // 지평선에서 떠오르는 해 (가운데가 원점): 소용돌이치는 불꽃 갈기와 이글거리는 얼굴 없는 해
  return b3Bake('yr_bigsun', 156, 156, 78, 78, function (q) { var i, k, n = 22, gr; q.shadowColor = '#ff7a1a'; for (k = 0; k < 4; k++) { q.shadowBlur = k ? 0 : 10; q.fillStyle = ['#4a0c08', '#d02a10', '#ff7a1e', '#ffc84a'][k]; for (i = 0; i < n; i++) { var a = i / n * PI * 2, L = (i % 2 ? 73 : 62) * (1 - k * 0.1) * (0.92 + 0.12 * hs(i, 2)), w = 0.19 - k * 0.03; q.beginPath(); q.moveTo(cos(a - w) * 38, sin(a - w) * 38); q.quadraticCurveTo(cos(a - w * 0.2) * L * 0.84, sin(a - w * 0.2) * L * 0.84, cos(a + 0.24) * L, sin(a + 0.24) * L); q.quadraticCurveTo(cos(a + w) * L * 0.7, sin(a + w) * L * 0.7, cos(a + w) * 38, sin(a + w) * 38); q.fill(); } } q.shadowBlur = 0; gr = q.createRadialGradient(-8, -10, 3, 0, 0, 44); gr.addColorStop(0, '#fffdf0'); gr.addColorStop(0.45, '#ffe48a'); gr.addColorStop(0.8, '#ff9a2a'); gr.addColorStop(1, '#d8360e'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 43, 0, PI * 2); q.fill(); q.strokeStyle = 'rgba(255,255,255,.7)'; q.lineWidth = 1.6; for (i = 0; i < 9; i++) { q.beginPath(); q.arc(0, 0, 11 + i * 3.6, i * 1.9, i * 1.9 + 1.5); q.stroke(); } });
};
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('yoriichi', big)], B = S.beats, n = B.length, Z = B[n - 1];
  K.reg('yoriichi', big, { motion: big ? '열두 형을 끊지 않고 해의 원 그리기' : '한 적 둘레에 해처럼 둥근 칼길 여섯',
    cast: function (c) { var a = c.yr = { n: 0, at: [], x: c.cx, y: c.cy }; con(c); c.dim(Z + 1.6).sfx('swoosh').lunge(); K.G.buzz(c, 12);
      c.fx('yr_ground', { x: c.cx, y: c.cy, track: a, n: n - 1, dur: Z + 3.4 }); c.fx('yr_sun', { x: c.cx, y: c.cy, track: a, n: n - 1, dur: Z + 0.25 }); },
    cancel: function (c) { if (c.yr) c.yr.cancel = true; },
    beat: function (c, i, L) {
      var a = c.yr || (c.yr = { n: 0, at: [], x: c.cx, y: c.cy, cancel: true }), Q = [];
      if (!L) { a.n = i + 1; a.at[i] = c.V.gclk; c.hits(function (x, y) { c.burst(x, y - 0.3, [YR.r, YR.y], c.lite ? 1 : 2, { spd: 40, up: 20, life: 0.3 }); }, 1); c.sfx('slash').shake(0.07 + 0.01 * Math.min(i, 6)); if (i % 3 === 0) c.light(a.x, a.y, 30, YR.o, 0.4, 0.2); K.G.buzz(c, 16); return; }
      a.end = c.V.gclk; c.fx('w3_prop', { x: a.x, y: a.y, track: a, key: 'yrsun', way: 'bloom', z: big ? 1.02 : 0.84, dy: big ? 66 : 62, gy: 1, gr: 128, gl: '#ff8a2a', spin: 0.3, hot: 0.6, sink: 60, em: '#ffb84a', d: 0.1, dur: big ? 3.6 : 3.1 });
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y - 0.3, [YR.r, YR.y, '#2a0a06'], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 8);
      c.fx('yr_fin', { x: a.x, y: a.y, track: a, Q: Q, a: c.ang, big: big, dur: big ? 2.0 : 1.5 });
      c.boom('slash').sfx('fireRoar').shake(big ? 0.44 : 0.34).stop(0.07).flash(YR.w, 0.07).wash(YR.r, 0.08, 0.6).light(a.x, a.y, 56, YR.o, 0.8, 0.6); K.G.buzz(c, [80, 40, 150]);
    } });
});

// ── 교메이 (8.9.32 다시 그림 · 붓은 K.G): 염주가 손 둘레를 돌고 머리 위에서 철구가 원을 그린다. 가시 돋친 철구가 사슬을 끌며 적에서 적으로 튀어 땅을 깨고,
//   사슬을 당기면 손도끼가 같은 길을 거꾸로 돌며 벤다. 각성은 달군 철구가 불길을 끌고 맞은 자리가 탄다. 박자와 숫자는 그대로 ──
var GM = { i: '#3a3630', l: '#8a8478', w: '#fff0c8', b: '#c8b07a', hot: '#ff7a3a', dk: '#0c0a08', du: ['#6a5a40', '#a8946e', '#d8c8a0'] };
function gmAt(pts, h) { var n = pts.length, j = Math.min(n - 2, Math.floor(h)), k = Math.min(1, h - j), A = pts[j], B2 = pts[j + 1]; return [tx(A[0] + (B2[0] - A[0]) * k), tx(A[1] + (B2[1] - A[1]) * k) - 10 - sin(k * PI) * 12, j, k]; }
function gmLinks(g, x0, y0, x1, y1, a) {      // 사슬 고리: 어두운 테 · 쇳빛 · 밝은 점
  var L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)), n = Math.max(1, Math.round(L / 6.4)), i, k, an = atan2(y1 - y0, x1 - x0);
  for (i = 0; i <= n; i++) { k = i / n; g.save(); g.translate(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + sin(k * PI) * 3); g.rotate(an + (i % 2 ? 1.2 : 0)); g.globalAlpha *= a; g.fillStyle = GM.dk; g.beginPath(); g.ellipse(0, 0, 4.2, 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = GM.l; g.beginPath(); g.ellipse(0, 0, 3.2, 1.7, 0, 0, PI * 2); g.fill(); g.fillStyle = GM.i; g.beginPath(); g.ellipse(0, 0.2, 1.7, 0.7, 0, 0, PI * 2); g.fill(); g.fillStyle = GM.w; g.fillRect(-1.6, -1.3, 1.8, 0.8); g.restore(); }
}
function gmBall(g, x, y, R, rot, hot) {      // 가시 돋친 철구 (8.9.33): 어두운 테 · 가시의 어두운 면과 밝은 면 · 위가 밝은 둥근 몸 · 흰 반짝임. 달군 철구는 속에서 빛난다
  var i, an, gr;
  g.save(); g.translate(x, y);
  for (i = 0; i < 8; i++) { an = i / 8 * PI * 2 + rot; g.fillStyle = GM.dk; g.beginPath(); g.moveTo(cos(an - 0.3) * R * 0.86, sin(an - 0.3) * R * 0.86); g.lineTo(cos(an) * R * 1.52, sin(an) * R * 1.52); g.lineTo(cos(an + 0.3) * R * 0.86, sin(an + 0.3) * R * 0.86); g.fill();
    g.fillStyle = hot ? '#ffb04a' : '#b8b0a0'; g.beginPath(); g.moveTo(cos(an - 0.22) * R * 0.9, sin(an - 0.22) * R * 0.9); g.lineTo(cos(an) * R * 1.4, sin(an) * R * 1.4); g.lineTo(cos(an) * R * 0.9, sin(an) * R * 0.9); g.fill(); }
  g.fillStyle = GM.dk; g.beginPath(); g.arc(0, 0, R * 1.08, 0, PI * 2); g.fill();
  gr = g.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.1, 0, 0, R); if (hot) { gr.addColorStop(0, '#fff0b0'); gr.addColorStop(0.35, '#ff9a3a'); gr.addColorStop(0.8, '#c8421a'); gr.addColorStop(1, '#6a1a08'); } else { gr.addColorStop(0, '#d8d0c0'); gr.addColorStop(0.35, '#8a8478'); gr.addColorStop(0.8, '#3a3630'); gr.addColorStop(1, '#1a1814'); }
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill();
  g.strokeStyle = hot ? '#ffe07a' : '#5a544a'; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, R * 0.62, rot, rot + 2.4); g.stroke();      // 쇠의 결
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-R * 0.38, -R * 0.44, R * 0.2, R * 0.12, -0.6, 0, PI * 2); g.fill();
  g.restore();
}
function gmAxe(g) {      // 손도끼 한 자루 (자루가 위아래, 날이 오른쪽): 어두운 테 · 나무 자루 · 쇠날 · 날 끝의 흰 빛
  g.fillStyle = GM.dk; g.fillRect(-1.8, -9, 3.6, 18); g.fillStyle = '#6a5038'; g.fillRect(-1, -8.4, 2, 16.8); g.fillStyle = GM.dk; g.beginPath(); g.moveTo(0.6, -9); g.quadraticCurveTo(11.6, -5, 10, 4); g.lineTo(0.6, 0); g.fill(); g.fillStyle = '#c8ccd4'; g.beginPath(); g.moveTo(1.4, -7.6); g.quadraticCurveTo(9.6, -4, 8.6, 2.4); g.lineTo(1.4, -1); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(8, -3.6); g.quadraticCurveTo(10.4, -1, 8.8, 2.6); g.lineTo(7.6, 1.6); g.fill();
}
// 바닥: 철구가 찍은 자리마다 금과 흙먼지가 남는다. 달군 철구면 금에서 불빛이 새고 불이 남아 탄다
X.kind('gm_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel || !a.pts) return;
  var t = f * p.dur, now = V.gclk, fo = u01((p.dur - t) / 1.0), P = a.pts, i, age, hot, px, py, tm = V.calmN ? 0 : time;
  g.save(); g.globalAlpha *= fo;
  for (i = 1; i < P.length; i++) { age = now - a.t0 - (i - 1) * a.step; if (age < 0) continue; px = tx(P[i][0]); py = tx(P[i][1]); hot = 1 - u01(age / 2.2);
    G.soft(g, px, py + 4, 30, GM.dk, 0.74, 0.62); G.soft(g, px, py + 4, 14, '#050403', 0.75, 0.6); G.crack(g, px, py, 30, i + 2, 0.9);
    if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, px, py, 30, i + 2, 0.95, p.big ? GM.hot : GM.b); if (p.big) G.fire(g, px, py + 4, 11, 17 * hot, tm * 1.7 + i, i, 0.8, ['#ff4a1c', GM.hot, '#ffe07a']); g.restore(); }
    if (!V.lite) G.dust(g, px, py + 8, u01(age / 1.2), i, 0.28 * (1 - u01(age / 1.2)), 0, GM.du); }
  g.restore();
} });
// 염주와 머리 위의 철구: 손 둘레를 도는 구슬, 머리 위에서 원을 그리는 철구의 자취
X.kind('gm_beads', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var a = fade(f, 0.12, 0.12), t = V.calmN ? 0 : time, q = G.io(f), i, an, sp = t * 9 + f * 8;
  g.save(); g.globalAlpha *= a;
  G.ring(g, x, y + 6, 10 + 26 * G.out(f), GM.b, (1 - f) * 0.7, { w: 1.6 }); G.pool(g, x, y + 4, 18, GM.b, 0.4);
  for (i = 0; i < 9; i++) { an = i / 9 * PI * 2 + t * 2.2; g.fillStyle = GM.dk; g.beginPath(); g.arc(x + cos(an) * 9, y - 9 + sin(an) * 4, 2.1, 0, PI * 2); g.fill(); g.fillStyle = i % 3 ? '#8a5a2a' : GM.b; g.beginPath(); g.arc(x + cos(an) * 9, y - 9 + sin(an) * 4, 1.5, 0, PI * 2); g.fill(); g.fillStyle = GM.w; g.fillRect(x + cos(an) * 9 - 0.8, y - 10 + sin(an) * 4, 0.8, 0.8); }
  G.slash(g, x, y - 30, sp, 32, 0.3, p.big ? GM.hot : GM.l, { arc: 4.2, w: 0.24, dir: 1, sq: 0.45, tail: 0.15 }); G.ring(g, x, y - 30, 32, p.big ? GM.hot : GM.b, 0.4, { w: 1.2, sq: 0.45, core: false });      // 머리 위를 크게 도는 철구의 자취
  gmLinks(g, x, y - 12, x + cos(sp + 1.6) * 32, y - 30 + sin(sp + 1.6) * 14.4, 1);
  gmBall(g, x + cos(sp + 1.6) * 32, y - 30 + sin(sp + 1.6) * 14.4, 10.5, sp, p.big); if (p.big) G.glow(g, x + cos(sp + 1.6) * 32, y - 30 + sin(sp + 1.6) * 14.4, 20, GM.hot, 0.6);
  g.restore();
} });
// 철구 (또는 돌아오는 손도끼): 사슬을 끌며 점에서 점으로 튄다. 닿는 자리마다 터짐과 불티 (한 조각이 모두). 튀는 곳은 연쇄가 알려 주는 대로 늘어난다
X.kind('gm_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var pts = p.pts, n = pts.length, t = f * p.dur, step = p.step, h = Math.min(n - 1, t / step), a = h < n - 1 ? 1 : 1 - u01((t - (n - 1) * step) / 0.3), i, B2, age, tm = V.calmN ? 0 : time, px, py;
  if (n < 2) return; B2 = gmAt(pts, h);
  g.save(); g.globalAlpha *= a;
  gmLinks(g, tx(pts[0][0]), tx(pts[0][1]) - 10, B2[2] > 0 ? tx(pts[1][0]) : B2[0], B2[2] > 0 ? tx(pts[1][1]) - 10 : B2[1], 1);
  for (i = 1; i <= B2[2]; i++) gmLinks(g, tx(pts[i][0]), tx(pts[i][1]) - 10, i < B2[2] ? tx(pts[i + 1][0]) : B2[0], i < B2[2] ? tx(pts[i + 1][1]) - 10 : B2[1], 1);
  for (i = 1; i < n; i++) { age = t - i * step; if (age < 0 || age > 0.4) continue; px = tx(pts[i][0]); py = tx(pts[i][1]) - 6;      // 닿는 자리
    G.hit(g, px, py, p.axe ? 14 : 21, age / 0.4, p.hot ? GM.hot : GM.b, i + 2); if (p.axe) { G.slash(g, px, py, i * 1.3, 27, age / 0.4, GM.w, { arc: 3.0, w: 0.34, dir: i % 2 ? 1 : -1, stay: 0.5 }); G.slash(g, px, py, i * 1.3 + 0.4, 19, age / 0.4, GM.l, { arc: 2.4, w: 0.24, dir: i % 2 ? 1 : -1, stay: 0.5 }); } else G.ring(g, px, py + 10, 6 + 44 * G.out(age / 0.4), p.hot ? GM.hot : GM.b, (1 - age / 0.4) * (1 - age / 0.4), { w: 4 * (1 - age / 0.4) + 0.8 });      // 찍을 때마다 땅이 울린다
    if (!V.lite) { G.sparks(g, px, py, age / 0.4, i * 3, p.hot ? '#ffe07a' : GM.w, { n: 6, r: 24, up: 0.6, len: 6 }); if (!p.axe) G.debris(g, px, py + 8, age / 0.4, i + 5, '#5a4a38', { n: 8, r: 34, h: 28, s: 3.4 }); } }
  if (h < n - 1 || t < (n - 1) * step + 0.12) {
    G.shadow(g, B2[0], B2[1] + 16, 15, 0.4); i = gmAt(pts, Math.max(0, h - 0.3)); G.streak(g, i[0], i[1], B2[0], B2[1], p.axe ? 7 : 12, p.hot ? GM.hot : GM.l, 0.6);      // 묵직하게 끌리는 자취
    if (p.axe) { g.save(); g.translate(B2[0], B2[1]); g.scale(2.2, 2.2); g.rotate(t * 24); G.slash(g, 0, 0, 0, 11, 0.3, GM.w, { arc: 3.4, w: 0.3, dir: 1, tail: 0.2 }); gmAxe(g); g.restore(); }
    else { if (p.hot) { G.glow(g, B2[0], B2[1], 16, GM.hot, 0.7); if (!V.lite) G.fire(g, B2[0], B2[1] + 4, 10, 14, tm * 2.4, 3, 0.7, ['#ff4a1c', GM.hot, '#ffe07a']); }
      gmBall(g, B2[0], B2[1], 16.5, t * 9, p.hot); }
  }
  g.restore();
} });
// 끝내기: 도끼가 돌아와 박힌 자리에서 땅이 울리고 흙먼지가 크게 인다
X.kind('gm_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.5);
  var hot = 1 - u01(t / 1.5), k, i, tm = V.calmN ? 0 : time;
  g.save(); g.globalAlpha *= u01((p.dur - t) / 0.6); G.soft(g, x, y + 4, 56, GM.dk, 0.74, 0.66); G.crack(g, x, y, 48, 7, 0.9); G.crack(g, x, y, 30, 12, 0.8); if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y, 48, 7, 0.95, p.big ? GM.hot : GM.b); g.restore(); if (p.big) for (i = 0; i < (V.lite ? 2 : 4); i++) G.fire(g, x + cos(i * 1.6 + 0.4) * 20, y + 5 + sin(i * 1.6 + 0.4) * 11, 11, 18 * hot, tm * 1.6 + i, i + 3, 0.8 * hot, ['#ff4a1c', GM.hot, '#ffe07a']); } g.restore();      // 깨진 땅: 금이 빛나다 식는다
  k = 1 - u01((t - 1.1) / 0.5); if (k > 0) { g.save(); g.translate(x + 2, y - 4 + (t < 0.08 ? -6 * (1 - t / 0.08) : 0)); g.rotate(2.5 + (t < 0.4 ? 0.12 * sin(t * 50) * (1 - t / 0.4) : 0)); g.scale(1.8, 1.8); g.globalAlpha *= k; gmAxe(g); g.restore(); }      // 땅에 박힌 도끼가 떨다 멎는다
  if (t < 0.6) G.pillar(g, x, y + 5, 10 * (1 - t / 0.6) + 3, 60 * G.back(t / 0.16), p.big ? GM.hot : GM.b, (1 - t / 0.6) * 0.5);
  G.ring(g, x, y + 5, 10 + 96 * G.out(e), p.big ? GM.hot : GM.b, (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.6 }); k = u01((t - 0.08) / 0.5); if (t > 0.08) G.ring(g, x, y + 5, 8 + 54 * G.out(k), GM.w, (1 - k) * 0.7, { w: 2, sq: 0.6 });
  G.dust(g, x - 8, y + 9, u01(t / 1.3), 4, 0.42 * (1 - u01(t / 1.3)), 0, GM.du); G.dust(g, x + 9, y + 10, u01(t / 1.5), 9, 0.36 * (1 - u01(t / 1.5)), 0, GM.du);
  if (!V.lite && e < 1) { G.lines(g, x, y, 14 + 20 * e, 30 + 40 * e, 10, 3, GM.w, (1 - e) * 0.6, 0.6); G.debris(g, x, y + 4, u01(t / 0.8), 6, '#5a4a38', { n: 14, r: 70, h: 44, s: 4 }); G.sparks(g, x, y - 2, e, 11, p.big ? '#ffe07a' : GM.w, { n: 12, r: 56, up: 0.8, len: 7 }); }
} });
// 솟은 바위기둥 하나 (한 번 구워 둔다 · 밑동이 원점): 여섯 모 기둥의 윗면과 두 옆면
function gmPillar(k, hot) {
  return b3Bake('gm_pil' + k + hot, 46, 110, 23, 100, function (q) { var w = 13, h = 88, t = 6.5, i; function hex(dy, m) { q.beginPath(); [[-w, 0], [-w * 0.5, -t], [w * 0.5, -t], [w, 0], [w * 0.5, t], [-w * 0.5, t]].forEach(function (p, i) { q[i ? 'lineTo' : 'moveTo'](p[0] * (1 + m), p[1] * (1 + m) + dy); }); q.closePath(); } q.fillStyle = '#16120c'; q.beginPath(); q.moveTo(-w - 1.4, 4); q.lineTo(-w - 1.4, -h); q.lineTo(-w * 0.5, -h - t - 1.4); q.lineTo(w * 0.5, -h - t - 1.4); q.lineTo(w + 1.4, -h); q.lineTo(w + 1.4, 4); q.lineTo(w * 0.5, t + 4); q.lineTo(-w * 0.5, t + 4); q.closePath(); q.fill(); [[-w, 0, -w * 0.5, t, '#8a7a5c'], [-w * 0.5, t, w * 0.5, t, '#b8a47c'], [w * 0.5, t, w, 0, '#5a4e3a']].forEach(function (F) { q.fillStyle = F[4]; q.beginPath(); q.moveTo(F[0], F[1] - h); q.lineTo(F[2], F[3] - h); q.lineTo(F[2], F[3] + 2); q.lineTo(F[0], F[1] + 2); q.fill(); }); hex(-h, 0); q.fillStyle = '#e0cfa4'; q.fill(); q.strokeStyle = '#fff4d4'; q.lineWidth = 1; q.stroke(); q.strokeStyle = '#3c3322'; for (i = 0; i < 6; i++) { var y0 = -h + 12 + i * 13 + 5 * hs(i, k), x0 = -w + 2 * w * hs(i, k + 2) * 0.8; q.lineWidth = 1.1; q.beginPath(); q.moveTo(x0, y0); q.lineTo(x0 + 5, y0 + 2); q.lineTo(x0 + 8, y0 - 1); q.stroke(); } if (hot) { q.globalCompositeOperation = 'lighter'; var gr = q.createLinearGradient(0, 6, 0, -h * 0.7); gr.addColorStop(0, '#ff7a2a'); gr.addColorStop(1, '#ff7a2a00'); q.fillStyle = gr; q.fillRect(-w, -h, w * 2, h + t); } });
}
X.kind('b3gm_rock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.3, u = t - HIT, i, a, n = p.up ? 7 : 12, h, k, B = R * 0.74, by, e, hot = p.big ? 1 : 0, dn; y += 6;
  if (!p.up) { k = V.calmN ? 1 : G.out(u01(u / 0.15)); if (u > 0 || V.calmN) { G.soft(g, x, y, R * 1.7 * k, '#0e0a06', 0.72 * al, 0.62); G.soft(g, x, y, R * 0.9 * k, '#050302', 0.7 * al, 0.6); G.crack(g, x, y - 4, R * 1.5 * k, 7, al); G.crack(g, x, y - 4, R * 1.2 * k, 12, al * (1 - u01(u / 3)), hot ? '#ff7a2a' : '#e8c888'); } else G.shadow(g, x, y, B * (0.5 + 0.5 * u01(t / HIT)), 0.6); }
  if (u > 0 || V.calmN) for (i = 0; i < n; i++) { a = (p.up ? 0.08 : 1.04) * PI + (p.up ? 0.84 : 0.92) * PI * i / (n - 1); h = V.calmN ? 1 : G.back(u01((u - 0.03 * abs3(i - (n - 1) / 2)) / 0.22)); dn = G.io(u01((t - p.dur + 1.0 + 0.25 * hs(i, 7)) / 0.55)); h *= (1 - dn) * (p.up ? 0.16 + 0.1 * hs(i, 3) : (0.4 + 0.62 * hs(i, 3)) * (0.55 + 0.45 * abs3(sin(a)))); if (h < 0.02) continue; var px = x + cos(a) * R * (1.0 + 0.1 * (i % 2)), py = y + sin(a) * R * 0.63 * (1.0 + 0.1 * (i % 2)); g.save(); g.beginPath(); g.rect(px - 60, py - 220, 120, 228); g.clip(); b3Put(g, gmPillar(i % 3, hot), px, py + 88 * (1 - h), 1.02, 1, 1); g.restore(); }      // 내려앉은 자리 둘레로 바위기둥이 밀려 올라온다
  if (!p.up || V.calmN) return; if (u < 0) { by = y - B * 0.8 - 260 * (1 - Math.pow(t / HIT, 2)); G.streak(g, x, by - 130, x, by, B * 0.5, hot ? '#ff7a2a' : GM.b, 0.5); gmBall(g, x, by, B, t * 5, hot); } else if (u < 0.65) { e = 1 - u01((u - 0.32) / 0.33); g.save(); g.globalAlpha *= e; g.beginPath(); g.rect(x - 200, y - 300, 400, 300 + R * 0.12); g.clip(); gmBall(g, x, y - B * 0.5 + 2 * sin(u * 50) * (1 - u01(u / 0.3)), B, 1.5, hot); g.restore(); }      // 집채만 한 가시 철구
  if (u > 0) { e = u01(u / 0.55); G.ring(g, x, y, 14 + 118 * out(e), hot ? '#ffb070' : GM.w, (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.62 }); if (u < 0.14) G.glow(g, x, y - 10, 100, '#ffffff', (1 - u / 0.14) * 0.8); if (!V.lite) { G.debris(g, x, y, u01(u / 1.1), 5, '#a8946a', { n: 15, r: R * 1.5, h: 92, s: 5, dark: '#1c160c' }); for (i = 0; i < 8; i++) { a = i / 8 * PI * 2; G.dust(g, x + cos(a) * (R + 40 * out(u01(u / 0.9))), y + sin(a) * (R + 40 * out(u01(u / 0.9))) * 0.62, u01(u / 1.3), i, 0.5 * (1 - u01(u / 1.3)), false, GM.du); } } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('gyomei', big)], B = S.beats, STEP = 0.1;
  K.reg('gyomei', big, { motion: big ? '달군 철구가 다섯 적을 튀고 도끼가 돌아오기' : '철구가 적에서 적으로, 도끼가 거꾸로',
    cast: function (c) { var a = c.gm = {}; con(c); c.dim(B[1] + 1.5).sfx('chant'); c._p = null; K.G.buzz(c, [10, 40, 10, 40, 10]);
      c.fx('gm_beads', { x: c.ux, y: c.uy, track: a, big: big, dur: B[0] + 0.04 }); c.fx('gm_ground', { x: c.cx, y: c.cy, track: a, big: big, dur: B[1] + 2.6 }); },
    cancel: function (c) { if (c.gm) c.gm.cancel = true; },
    chain: function (c, a, b) { if (c.i === 0 && c._p && c._p.length < 8) c._p.push([b[0], b[1]]); },
    beat: function (c, i, L) {
      var a = c.gm || (c.gm = {});
      if (!i) { var pts = [[c.ux, c.uy]]; (c.ids || []).forEach(function (id) { var q = c.pos(id); if (q) pts.push(q); }); if (pts.length < 2) pts.push([c.cx, c.cy]); c._p = pts; a.pts = pts; a.t0 = c.V.gclk + STEP; a.step = STEP;
        c.fx('gm_ball', { x: c.ux, y: c.uy, track: a, pts: pts, hot: big, step: STEP, dur: 0.95 }); c.sfx('swoosh'); K.G.buzz(c, [30, 40, 30, 40, 30]); }
      else if (c._p) { c.fx('gm_ball', { x: c.ux, y: c.uy, track: a, pts: c._p.slice().reverse(), axe: 1, hot: big, step: STEP, dur: 0.95 }); c.sfx('swoosh'); K.G.buzz(c, [80, 40, 150]); var e0 = c._p[1] || [c.cx, c.cy]; c.at(STEP * (c._p.length - 2) + 0.04, function (c2) { if (a.cancel) return; c2.fx('b3gm_rock', { x: e0[0], y: e0[1], track: a, R: big ? 66 : 56, big: big, dur: 4.7 }); c2.fx('b3gm_rock', { x: e0[0], y: e0[1], L: 1, up: 1, track: a, R: big ? 66 : 56, big: big, dur: 4.7 }); c2.at(0.3, function (c3) { if (a.cancel) return; c3.boom('quakeHit').shake(0.42).stop(0.07); K.G.buzz(c3, [90, 40, 160]); }); c2.fx('gm_slam', { x: e0[0], y: e0[1], big: big, dur: 2.6 }); c2.boom('quakeHit').shake(0.4).stop(0.06).flash(GM.w, 0.06); K.G.buzz(c2, [90, 40, 140]); c2.at(0.22, function (c3) { c3.shake(0.18); }); }); }
      c.at(0.1, function (c2) { c2.hits(function (x, y) { c2.burst(x, y - 0.3, big ? [GM.hot, GM.b, '#2a2418'] : [GM.b, GM.w, '#2a2418'], c2.lite ? 2 : 5, { spd: 60, up: 40, life: 0.4 }); }, 6);
        c2.boom(L ? 'slam' : 'quakeHit').shake(L ? 0.34 : 0.24).stop(L ? 0.07 : 0.04); if (L) c2.flash(GM.w, 0.06); c2.light(c2.cx, c2.cy, 40, big ? GM.hot : GM.b, 0.6, 0.4); });
    } });
});

// ── 타마요 (8.9.33 다시 그림 · 붓은 K.G): 발 앞에 놓인 청동 향로에서 연기가 결을 이루며 오르고, 가는 연기 띠가 아군마다 찾아간다. 아군 발밑에는 제 빛깔의 꽃잎이 둥글게 놓여 천천히 돌고,
//   회복 박자마다 저마다 조금씩 다른 때에 빛이 퍼진다. 끝나면 꽃잎이 내려앉고 향이 오래 남는다 (각성은 네 귀퉁이의 향로, 검은 연기로 빠지는 나쁜 기운). 박자와 숫자는 그대로 ──
var TC = { atk: '#ff6a5a', def: '#5aa0ff', spd: '#ffd24a', heal: '#6ad88a' }, FW = U.follow, TMC = { v: '#c86ad8', l: '#e8b8f0', w: '#ffe6fa', k: '#2a0a30' };
function tmPot(g, glow) {      // 발 셋 달린 둥근 청동 향로 (8.9.39 다시 그림): 굵은 테를 거두고 쇠의 결로. 한쪽에서 받는 빛 · 어두운 아래 · 무늬 없는 새김 줄 · 푸른 녹 · 뚜껑 구멍 속의 불빛
  var gr, i, TAU = PI * 2;
  function grad(x0, y0, x1, y1, C) { var q = g.createLinearGradient(x0, y0, x1, y1), j; for (j = 0; j < C.length; j++) q.addColorStop(j / (C.length - 1), C[j]); return q; }
  g.save(); g.lineCap = 'round';
  g.fillStyle = grad(0, 5, 0, 15.4, ['#6a4420', '#2e1a0c']); [-8.4, 8.4].forEach(function (d) { g.beginPath(); g.moveTo(d - 3, 5); g.lineTo(d + 3, 5); g.quadraticCurveTo(d + (d > 0 ? 3.6 : -0.6), 11, d + (d > 0 ? 4 : -1.6), 15.4); g.lineTo(d + (d > 0 ? 1.6 : -4), 15.4); g.quadraticCurveTo(d + (d > 0 ? 0.6 : -3.6), 11, d - 3, 5); g.fill(); }); g.fillRect(-1.5, 8, 3, 7);      // 발
  g.strokeStyle = '#4a2c14'; g.lineWidth = 2.4; [-1, 1].forEach(function (d) { g.beginPath(); g.moveTo(d * 13, -3.4); g.quadraticCurveTo(d * 20, -4.4, d * 17.2, 3.2); g.stroke(); }); g.strokeStyle = '#e0b070'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-13.4, -3.8); g.quadraticCurveTo(-19.6, -4.6, -17.6, 2); g.stroke();      // 손잡이 (빛 받는 쪽만 밝다)
  gr = g.createRadialGradient(-5.4, -3, 0.6, 0, 1, 15); gr.addColorStop(0, '#f4d49a'); gr.addColorStop(0.28, '#c08a48'); gr.addColorStop(0.7, '#7a4e24'); gr.addColorStop(1, '#2e1a0c'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 1, 14.4, 10, 0, 0, TAU); g.fill();      // 몸
  g.lineWidth = 0.7; for (i = 0; i < 2; i++) { g.strokeStyle = '#3a2410'; g.globalAlpha = 0.7; g.beginPath(); g.ellipse(0, 0.4 + i * 3.4, 13.6 - i * 1.6, 4.4 - i * 0.8, 0, 0.16, PI - 0.16); g.stroke(); g.strokeStyle = '#f0c888'; g.globalAlpha = 0.5; g.beginPath(); g.ellipse(0, 1.1 + i * 3.4, 13.4 - i * 1.6, 4.4 - i * 0.8, 0, PI * 0.55, PI - 0.2); g.stroke(); } g.globalAlpha = 1;      // 무늬 없는 새김 줄 둘: 어두운 골과 그 아래의 밝은 턱
  [[7, 6, 4.4], [-9.4, 4.6, 3], [11, 1.6, 2.4]].forEach(function (q) { gr = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], q[2]); gr.addColorStop(0, '#6ab0a070'); gr.addColorStop(1, '#6ab0a000'); g.fillStyle = gr; g.beginPath(); g.arc(q[0], q[1], q[2], 0, TAU); g.fill(); });      // 푸른 녹
  g.strokeStyle = '#ff9a4a'; g.globalAlpha = 0.35 + 0.25 * glow; g.lineWidth = 1; g.beginPath(); g.ellipse(0, 1, 13.8, 9.4, 0, 0.1, 1.2); g.stroke(); g.globalAlpha = 1;      // 아래쪽에 비치는 숯불 빛
  g.fillStyle = grad(-15, 0, 15, 0, ['#e8bc7c', '#b07a3c', '#5a3818']); g.beginPath(); g.moveTo(-14.6, -7.4); g.lineTo(14.6, -7.4); g.quadraticCurveTo(15.6, -5.2, 14.2, -3); g.lineTo(-14.2, -3); g.quadraticCurveTo(-15.6, -5.2, -14.6, -7.4); g.fill(); g.fillStyle = '#fbe6b8'; g.globalAlpha = 0.8; g.fillRect(-13, -7, 10, 0.8); g.globalAlpha = 1; g.fillStyle = '#2e1a0c'; g.globalAlpha = 0.5; g.fillRect(-14, -3.6, 28, 0.8); g.globalAlpha = 1;      // 목의 띠
  gr = g.createRadialGradient(-3.4, -11, 0.5, 0, -8, 11); gr.addColorStop(0, '#e8bc7c'); gr.addColorStop(0.5, '#9a6834'); gr.addColorStop(1, '#3a2410'); g.fillStyle = gr; g.beginPath(); g.ellipse(0, -7.6, 10.4, 6, 0, PI, TAU); g.fill();      // 뚜껑
  for (i = -1; i <= 1; i++) { g.fillStyle = '#1a0c06'; g.beginPath(); g.ellipse(i * 5.2, -9.6, 1.5, 2, i * 0.2, 0, TAU); g.fill(); gr = g.createRadialGradient(i * 5.2, -9.2, 0, i * 5.2, -9.2, 3.4); gr.addColorStop(0, glow > 0.5 ? '#fff0c0' : '#ffc070'); gr.addColorStop(0.35, '#ff9a4ac0'); gr.addColorStop(1, '#ff6a2a00'); g.fillStyle = gr; g.beginPath(); g.arc(i * 5.2, -9.2, 3.4, 0, TAU); g.fill(); }      // 구멍 속의 불빛이 번진다
  gr = g.createRadialGradient(-0.8, -14.8, 0.2, 0, -14, 2.8); gr.addColorStop(0, '#fbe6b8'); gr.addColorStop(0.5, '#b07a3c'); gr.addColorStop(1, '#3a2410'); g.fillStyle = gr; g.beginPath(); g.arc(0, -14, 2.6, 0, TAU); g.fill();      // 꼭지
  g.restore();
}
function tmWisp(g, x, y, h, sway, t, sd, col, a) {      // 연기 한 가닥 (8.9.39): 꼬이며 오르는 띠. 굵기가 숨쉬듯 변하고 (꼬인 자리는 가늘다), 위에서 풀려 옅은 덩이가 된다
  var n = 16, i, k, L = [], R = [], cx, w, gr, A = g.globalAlpha, G = K.G;
  for (i = 0; i <= n; i++) { k = i / n; cx = x + sin(k * 4.2 + t * 1.2 + sd) * sway * Math.pow(k, 0.8) + sin(k * 9 - t * 1.7 + sd * 2) * sway * 0.25 * k; w = (0.5 + 4.4 * k) * (0.28 + 0.72 * Math.abs(sin(k * 5.5 - t * 1.5 + sd))); L.push([cx - w, y - h * k]); R.push([cx + w, y - h * k]); }
  g.save(); g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i <= n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath();
  gr = g.createLinearGradient(0, y, 0, y - h); gr.addColorStop(0, col + '00'); gr.addColorStop(0.12, col + 'e8'); gr.addColorStop(0.6, col + '98'); gr.addColorStop(1, col + '00'); g.globalAlpha = A * a; g.fillStyle = gr; g.fill();
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i <= n; i++) g.lineTo(L[i][0], L[i][1]); gr = g.createLinearGradient(0, y, 0, y - h); gr.addColorStop(0, '#ffffff00'); gr.addColorStop(0.15, '#ffffffd0'); gr.addColorStop(0.75, '#ffffff30'); gr.addColorStop(1, '#ffffff00'); g.strokeStyle = gr; g.lineWidth = 0.7; g.lineJoin = 'round'; g.stroke();      // 띠의 한쪽 가장자리만 밝다
  g.restore();
  if (G) for (i = 0; i < 3; i++) { k = 0.72 + i * 0.13; G.soft(g, (L[Math.round(k * n) > n ? n : Math.round(k * n)][0] + R[Math.round(k * n) > n ? n : Math.round(k * n)][0]) / 2 + sin(t + i + sd) * 2, y - h * k, (4 + 3 * i) * (h / 40), col, a * 0.16); }      // 위에서 풀리는 덩이
}
function tmPetal(g, len, wid, col, a) {      // 꽃잎 한 장 (오른쪽을 본다 · 8.9.39): 선 없이 빛의 면으로. 뿌리는 비치고 끝으로 갈수록 제 빛깔이 짙다가 희게 빛난다
  var A = g.globalAlpha, gr;
  g.beginPath(); g.moveTo(len * 0.1, 0); g.bezierCurveTo(len * 0.22, -wid * 1.1, len * 0.74, -wid * 0.7, len, 0); g.bezierCurveTo(len * 0.74, wid * 0.7, len * 0.22, wid * 1.1, len * 0.1, 0); g.closePath();
  gr = g.createLinearGradient(len * 0.1, 0, len, 0); gr.addColorStop(0, col + '20'); gr.addColorStop(0.55, col + 'c0'); gr.addColorStop(1, '#fff8fcf0'); g.globalAlpha = A * a * 0.85; g.fillStyle = gr; g.fill();
  gr = g.createLinearGradient(len * 0.4, 0, len, 0); gr.addColorStop(0, '#ffffff00'); gr.addColorStop(1, '#ffffff'); g.globalAlpha = A * a * 0.8; g.strokeStyle = gr; g.lineWidth = 0.6; g.stroke(); g.globalAlpha = A;
}
X.kind('tm_burner', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, (el - p.w) / 0.15, (p.dur - el) / 0.4), t = V.calmN ? 0.4 : el, s = p.s * out(u01((el - p.w) * 5)), px = x + p.qx, py = y + p.qy, i, q; if (el < p.w || !G) return;
  g.save(); g.globalAlpha *= a;
  G.soft(g, px, py + 13 * s, 26 * s, '#14061a', 0.5, 0.5); G.shadow(g, px, py + 13 * s, 14 * s, 0.4); G.pool(g, px, py + 14 * s, 20 * s, '#ffb070', 0.4); G.soft(g, px, py - 34 * s, 20 * s, TMC.v, 0.14); if (el - p.w < 0.3 && !V.lite) G.dust(g, px, py + 14 * s, (el - p.w) / 0.3, 3, 0.3 * (1 - (el - p.w) / 0.3));      // 놓이는 순간의 먼지
  g.save(); g.translate(px, py); g.scale(s, s); tmPot(g, 0.5 + 0.5 * sin(t * 6)); g.restore();
  G.glow(g, px, py - 9 * s, (6 + 1.5 * sin(t * 6)) * s, '#ff9a4a', 0.7);
  for (i = 0; i < (V.lite ? 2 : 3); i++) tmWisp(g, px + (i - 1) * 4.6 * s, py - 12 * s, (40 + 9 * i) * s, (8 + 3 * i) * s, t, i * 2.1 + p.qx, i === 1 ? TMC.l : TMC.v, 0.9 - 0.12 * i);
  if (!V.lite) G.embers(g, px, py - 10 * s, 10 * s, 26 * s, t * 0.9, 3 + p.qx, '#ffc070', 3, 0.8);      // 구멍에서 오르는 불티 몇 알
  g.restore();
} });
// 향로에서 그 사람에게 뻗는 연기 띠: 빛깔 번짐 · 옅은 몸 · 흰 심, 띠를 타고 가는 꽃잎 둘
X.kind('tm_flow', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  // 8.9.39: 굵은 흰 줄과 테만 있는 잎을 거두고, 가는 실 한 가닥이 뻗어 닿는다. 머리에 작은 빛 한 알, 닿으면 실이 풀리고 발밑의 꽃이 핀다 (tm_smoke 가 그때 맞춰 연다)
  var G = K.G, q = FW(V, p), el = f * p.dur, u = out(u01((el - p.w) / 0.45)), x0 = p.x0p, y0 = p.y0p, P = [], i, t = V.calmN ? 0 : el * 5, a = 1 - u01((el - p.w - 0.5) / 0.5), n = 16, A, v, gr; if (u <= 0 || a <= 0 || !G) return;
  for (i = 0; i <= n; i++) { v = i / n * u; P.push([x0 + (q[0] - x0) * v + sin(v * 7 + t) * 4 * sin(PI * v), y0 + (q[1] + 2 - y0) * v - 18 * sin(PI * v) + cos(v * 6 + t) * 2.4 * sin(PI * v)]); }
  g.save(); A = g.globalAlpha; g.lineCap = 'round'; g.lineJoin = 'round'; gr = g.createLinearGradient(x0, y0, P[n][0], P[n][1]); gr.addColorStop(0, TMC.l + '00'); gr.addColorStop(0.3, TMC.l); gr.addColorStop(1, p.c);
  [[gr, 3.4, 0.28], ['#ffffff', 0.8, 0.85]].forEach(function (L) { g.strokeStyle = L[0]; g.globalAlpha = A * a * L[2]; g.lineWidth = L[1]; g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); });
  g.restore();
  G.glow(g, P[n][0], P[n][1], 5, p.c, 0.8 * a); G.glow(g, P[n][0], P[n][1], 2, '#ffffff', 0.9 * a);
} });
// 아군 발밑: 제 빛깔의 꽃잎이 둥글게 놓여 천천히 돈다. 회복 박자마다 (사람마다 조금 늦게) 꽃잎이 벌어진다. 가운데는 비워 사람이 보인다
X.kind('tm_smoke', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, q = FW(V, p), el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.6), t = V.calmN ? 0 : el, n = p.big ? 8 : 6, i, bt = 0, open; if (!G) return;
  p.at.forEach(function (T) { var d = el - T - (p.ph || 0); if (d > 0) bt = Math.max(bt, 1 - u01(d / 0.45)); });
  var t0 = el - 0.42 - (p.ph || 0);      // 실이 닿은 뒤에 꽃잎이 한 장씩 돌아가며 핀다
  open = 0.5 + 0.5 * out(u01(t0 * 2.4)) + 0.22 * bt;
  g.save(); g.globalAlpha *= a;
  G.soft(g, q[0], q[1] + 4, 22, '#14061a', 0.45 * u01(t0 * 3 + 1), 0.7); G.pool(g, q[0], q[1] + 3, 17 + 4 * bt, p.c, (0.35 + 0.3 * bt) * u01(t0 * 3));
  g.translate(q[0], q[1] + 4); g.scale(1, 0.7); for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * PI * 2 + t * 0.35 + (p.ph || 0) * 9); g.translate(6 * open, 0); tmPetal(g, 14 * open, 4.6, p.c, out(u01(t0 * 4 - i * 0.16))); g.restore(); }
  g.restore();
} });
X.kind('tm_out', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 빠져나가는 나쁜 기운: 검보랏빛 연기가 풀려 오르며 옅어진다
  var G = K.G, i, q; if (!G) return; for (i = 0; i < 6; i++) { q = u01(f * 1.5 - i * 0.08); if (q <= 0) continue; G.soft(g, x + (hs(i, 4) - 0.5) * 22 + sin(q * 5 + i) * 4, y - 8 - q * 38, 4 + 6 * q, i % 2 ? '#1a0a20' : '#4a2a56', (1 - q) * 0.7); } if (f < 0.5) G.ring(g, x, y + 5, 6 + 16 * f * 2, '#ffffff', (1 - f * 2) * 0.7, { w: 1.2 });
} });
// 회복의 빛 (한 조각이 모두 그린다): 박자마다, 사람마다 조금 늦게 제 빛깔 고리와 솟는 빛가루 · 머리께의 반짝임 · 몸을 감는 가는 연기. 마지막 박자에는 큰 향의 고리가 퍼지고, 끝나면 꽃잎이 내려앉는다
X.kind('tm_glow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = Math.min(1, el / 0.2, (p.dur - el) / 0.8), tm = V.calmN ? 0 : time, Q = p.Q, i, j, w, px, py, e, last = p.at[p.at.length - 1], ph;
  g.save(); g.globalAlpha *= a;
  e = u01((el - last) / 0.9); if (el > last && e < 1) { G.ring(g, x, y + 4, 10 + 110 * G.out(e), TMC.l, (1 - e) * 0.6, { w: 2 * (1 - e) + 0.6, sq: 0.6, core: false }); G.ring(g, x, y + 4, 6 + 80 * G.out(e), TMC.w, (1 - e) * 0.3, { w: 0.8, sq: 0.6, core: false }); }      // 큰 향의 고리
  for (i = 0; i < Q.length; i++) { w = V.vu && V.vu[Q[i][2]]; px = (w ? w.x : Q[i][0]) * 16 + 8; py = (w ? w.y : Q[i][1]) * 16 + 8; ph = (i % 4) * 0.07;
    
    for (j = 0; j < p.at.length; j++) { e = (el - p.at[j] - ph) / 0.55; if (e < 0 || e > 1) continue;
      G.ring(g, px, py + 5, 5 + (15 + 4 * j) * G.out(e), Q[i][3], (1 - e) * 0.8, { w: 1.6 * (1 - e) + 0.5, sq: 0.6, core: false }); G.glow(g, px, py - 4, 12 + 3 * j, Q[i][3], (1 - e) * 0.3);      // 기둥 대신 몸을 감싸는 옅은 빛 (조용하게)
      if (e < 0.5) G.flare(g, px, py - 12, 3.4 + 1.6 * j, '#ffffff', (1 - e * 2) * 0.8, i); if (!V.lite) G.sparks(g, px, py - 2, e, i * 7 + j, '#ffffff', { n: 4 + j, r: 14, up: 1.4, len: 3, grav: -14, w: 0.9 }); }
    if (!V.lite && el > last) { G.drift(g, px, py + 6, 28, 42, tm, i + 3, [Q[i][3], TMC.w, '#ffffff'], 5, u01((el - last) * 3) * 0.9, { s: 2.8, fall: 0.3, sway: 5 }); G.embers(g, px, py + 4, 20, 34, tm * 0.7, i + 9, '#ffffff', 4, 0.8); }      // 내려앉는 꽃잎과 남는 빛가루
    else if (!V.lite) G.embers(g, px, py + 6, 18, 28, tm * 1.2, i + 5, Q[i][3], 3, 0.8); }
  g.restore();
} });
// 꽃밭 (땅의 겹 · 8.9.43): 향이 닿은 땅에 큰 꽃 한 송이가 겹겹이 피어 천천히 돌고, 그 위로 작은 꽃이 하나씩 돋아 끝까지 남는다. 회복 박자마다 꽃잎이 숨쉬듯 벌어진다. 가운데는 옅어 사람이 보인다
X.kind('b3tm_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = Math.min(1, el / 0.35, (p.dur - el) / 1.0), t = V.calmN ? 0 : el, R = p.R, i, n, bt = 0, op, k, an, r, fx2, fy2, c, j, e, COL = [TC.atk, TC.def, TC.spd, TC.heal, TMC.l, TMC.w];
  p.at.forEach(function (T) { var d = el - T; if (d > 0) bt = Math.max(bt, 1 - u01(d / 0.5)); });
  op = out(u01(el / 0.9));
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y + 5, R * 1.3, '#1a0624', 0.6, 0.62);
  k = g.createRadialGradient(0, 0, R * 0.15, 0, 0, R * 1.08); k.addColorStop(0, 'rgba(38,10,52,0.5)'); k.addColorStop(0.75, 'rgba(30,8,44,0.72)'); k.addColorStop(1, 'rgba(26,6,36,0)'); g.save(); g.translate(x, y + 5); g.scale(1, 0.62); g.fillStyle = k; g.beginPath(); g.arc(0, 0, R * 1.08, 0, PI * 2); g.fill(); g.restore();      // 해 질 녘 빛의 바닥: 이 위에서 꽃이 또렷하다
  G.pool(g, x, y + 5, R * (0.9 + 0.08 * bt), TMC.v, 0.2 + 0.14 * bt);
  g.save(); g.translate(x, y + 5); g.scale(1, 0.62);
  n = 12; for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * PI * 2 + t * 0.12); g.translate(R * 0.46 * op, 0); tmPetal(g, R * 0.56 * op * (1 + 0.06 * bt), R * 0.14, i % 2 ? TMC.v : '#e05ac0', 0.95 * out(u01(el * 2.2 - i * 0.07))); g.restore(); }
  n = 8; for (i = 0; i < n; i++) { g.save(); g.rotate(i / n * PI * 2 - t * 0.2 + 0.3); g.translate(R * 0.16 * op, 0); tmPetal(g, R * 0.34 * op, R * 0.11, TMC.l, 0.9 * out(u01(el * 2.2 - 0.3 - i * 0.07))); g.restore(); }
  g.restore();
  G.ring(g, x, y + 5, R * 1.02 * op, TMC.l, 0.5, { w: 1.2, sq: 0.62, core: false });
  n = V.lite ? 12 : 26;
  for (i = 0; i < n; i++) { an = i / n * PI * 2 * 3 + hs(i, 3) * 0.9; r = R * (0.24 + 0.8 * sqrt((i + 0.5) / n)); fx2 = x + cos(an) * r; fy2 = y + 5 + sin(an) * r * 0.62; e = out(u01((el - 0.3 - hs(i, 11) * 1.5) / 0.4)); if (e <= 0) continue; c = COL[i % COL.length]; k = (5 + 3 * hs(i, 5)) * e * (1 + 0.15 * bt);
    G.glow(g, fx2, fy2, k * 1.7, c, 0.5);
    g.save(); g.translate(fx2, fy2); g.scale(1, 0.7); for (j = 0; j < 5; j++) { g.save(); g.rotate(j / 5 * PI * 2 + hs(i, 2) * 3); tmPetal(g, k, k * 0.42, c, 0.95); g.restore(); } g.restore();
    G.orb(g, fx2, fy2, 1.5, '#fff6c0', 0.95); }
  g.restore();
} });
// 꽃의 연기 (8.9.43): 향로에서 피어난 넓은 띠가 아군 둘레를 크게 감아 돌며 퍼진다. 꼬인 자리는 가늘고 풀린 자리는 넓다. 띠를 타고 꽃잎이 흐른다. 옅게 그려 사람을 가리지 않는다
X.kind('b3tm_veil', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = Math.min(1, el / 0.3, (p.dur - el) / 0.9), t = V.calmN ? 0 : el, R = p.R, m, i, n = 26, k, u, an, r, cx, cy, w, L, Rr, gr, A = g.globalAlpha, P, px, py, a0, dir, j, q, M = p.pots.length > 1 ? p.pots.length : (V.lite ? 2 : 3), COL = [TC.atk, TC.def, TC.spd, TC.heal];
  for (m = 0; m < M; m++) { P = p.pots[m % p.pots.length]; px = x + P[0]; py = y + P[1] - 16 * p.s; u = out(u01((el - 0.15 - m * 0.12) / 1.3)); if (u <= 0) continue;
    L = []; Rr = []; a0 = atan2(P[1], P[0]) + m * 2.1; dir = m % 2 ? -1 : 1;
    for (i = 0; i <= n; i++) { k = i / n * u; an = a0 + dir * k * 4.4 + sin(t * 0.5 + m) * 0.2; r = R * (0.1 + 0.9 * k);
      cx = px * (1 - k) + x * k + cos(an) * r * k; cy = py * (1 - k) + (y - 6) * k + sin(an) * r * 0.55 * k - 24 * sin(PI * k);
      w = (1.2 + 6.5 * k) * (0.3 + 0.7 * Math.abs(sin(k * 7 - t * 1.3 + m))); L.push([cx, cy - w]); Rr.push([cx, cy + w]); }
    g.save(); g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i <= n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n; i >= 0; i--) g.lineTo(Rr[i][0], Rr[i][1]); g.closePath();
    gr = g.createRadialGradient(x, y - 6, R * 0.1, x, y - 6, R * 1.15); gr.addColorStop(0, (m % 2 ? TMC.l : TMC.v) + 'b0'); gr.addColorStop(0.7, (m % 2 ? TMC.v : TMC.l) + '80'); gr.addColorStop(1, TMC.v + '00'); g.globalAlpha = A * a * 0.52; g.fillStyle = gr; g.fill();
    g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i <= n; i++) g.lineTo(L[i][0], L[i][1]); g.globalAlpha = A * a * 0.45; g.strokeStyle = TMC.w; g.lineWidth = 0.8; g.lineJoin = 'round'; g.stroke();
    g.restore();
    for (j = 0; j < (V.lite ? 2 : 4); j++) { q = ((t * 0.22 + j / 4 + m * 0.13) % 1) * u; i = Math.min(n - 1, Math.floor(q / Math.max(u, 0.01) * n)); cx = (L[i][0] + Rr[i][0]) / 2; cy = (L[i][1] + Rr[i][1]) / 2;
      g.save(); g.globalAlpha = A * a; g.translate(cx, cy); g.rotate(atan2(L[i + 1][1] - L[i][1], L[i + 1][0] - L[i][0]) + sin(t * 3 + j) * 0.5); tmPetal(g, 7, 2.6, COL[(j + m) % 4], 0.95); g.restore(); }
  }
  g.globalAlpha = A;
} });
// 머리 위로 늘어지는 등나무 꽃 (한 번씩 구워 둔다): 휘어진 가지와 잎의 지붕, 송이 셋
function tmRoof() {
  return b3Bake('tm_roof', 196, 128, 98, 26, function (q) { var i, s, gr; q.strokeStyle = '#1c0e12'; for (s = -1; s <= 1; s += 2) { q.lineWidth = 9; q.beginPath(); q.moveTo(s * 82, 96); q.bezierCurveTo(s * 74, 60, s * 96, 30, s * 78, 4); q.bezierCurveTo(s * 66, -12, s * 30, -6, -s * 8, 2); q.stroke(); } for (s = -1; s <= 1; s += 2) { q.strokeStyle = '#7a5448'; q.lineWidth = 5.6; q.beginPath(); q.moveTo(s * 82, 96); q.bezierCurveTo(s * 74, 60, s * 96, 30, s * 78, 4); q.bezierCurveTo(s * 66, -12, s * 30, -6, -s * 8, 2); q.stroke(); q.strokeStyle = '#b88a70'; q.lineWidth = 1.4; q.beginPath(); q.moveTo(s * 80, 92); q.bezierCurveTo(s * 72, 58, s * 93, 30, s * 76, 5); q.stroke(); } for (i = 0; i < 90; i++) { var X0 = (hs(i, 1) - 0.5) * 182, Y0 = -8 + 17 * hs(i, 2) + X0 * X0 * 0.0013, a = hs(i, 3) * PI * 2, L = 5 + 6 * hs(i, 4); q.save(); q.translate(X0, Y0); q.rotate(a); q.fillStyle = ['#1e5030', '#3a8a48', '#7ac86a'][i < 30 ? 0 : i < 64 ? 1 : 2]; q.beginPath(); q.moveTo(-L, 0); q.quadraticCurveTo(0, -L * 0.55, L, 0); q.quadraticCurveTo(0, L * 0.55, -L, 0); q.fill(); q.restore(); } });
}
function tmClus(k) {      // 꽃송이 (매달린 곳이 원점): 위는 짙고 끝은 옅다
  return b3Bake('tm_clus' + k, 32, 78, 16, 3, function (q) { var i, n = 66, C = [['#6a2ab0', '#a86af0', '#f0dcff'], ['#a82a90', '#ee7ad0', '#ffe4f6'], ['#5a7ac8', '#c0d8ff', '#ffffff']][k]; q.strokeStyle = '#4a7a3a'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(0, 0); q.lineTo(0, 66); q.stroke(); for (i = 0; i < n; i++) { var u = i / n, w = 12.5 * Math.pow(1 - u, 0.6) * (0.5 + 0.5 * Math.min(1, u * 9)), px = (hs(i, k + 1) - 0.5) * 2 * w, py = 3 + 68 * u + 3 * hs(i, k + 2), r = (3.5 - 1.7 * u) * (0.8 + 0.4 * hs(i, 5)); q.fillStyle = C[0]; q.beginPath(); q.ellipse(px, py + 0.9, r + 0.7, r, 0, 0, PI * 2); q.fill(); q.fillStyle = C[1]; q.beginPath(); q.ellipse(px - r * 0.3, py, r * 0.72, r * 0.8, -0.4, 0, PI * 2); q.ellipse(px + r * 0.4, py + 0.3, r * 0.6, r * 0.7, 0.4, 0, PI * 2); q.fill(); q.fillStyle = C[2]; q.beginPath(); q.arc(px - r * 0.2, py - r * 0.3, r * 0.34 + 0.5 * u, 0, PI * 2); q.fill(); } });
}
X.kind('b3tm_wist', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 향을 머금은 등나무가 등 뒤에서 자라 꽃송이를 주렁주렁 늘어뜨린다
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / 0.6)), al = u01((p.dur - t) / 0.9), i, e, n = p.big ? 17 : 13; y -= 96; G.glow(g, x, y + 40, 124, '#c87aff', 0.5 * al * k); g.save(); g.translate(x, y + 86 * (1 - k)); b3Put(g, tmRoof(), 0, 0, 0.9 * (0.5 + 0.5 * k), 0.94 * k, al); g.restore();
  for (i = 0; i < n; i++) { e = V.calmN ? 1 : G.back(u01((t - 0.3 - 0.05 * ((i * 5) % n) * 0.7) / 0.6)); if (e <= 0) continue; var u = (i + 0.5) / n * 2 - 1, px = x + u * 80, py = y + 2 + u * u * 9, L = (0.5 + 0.42 * hs(i, 3)) * (0.66 + 0.5 * (u < 0 ? -u : u)); g.save(); g.translate(px, py); g.rotate(0.07 * sin(tm * 1.5 + i * 0.8)); b3Put(g, tmClus(p.big ? i % 3 : i % 4 === 1 ? 1 : 0), 0, 0, 0.92 * (0.6 + 0.4 * e), L * 1.12 * e, al); g.restore(); if (i % 3 === 0) G.glow(g, px, py + 40 * L, 20, i % 2 ? '#ffc0ec' : '#d8a8ff', 0.34 * al * e); }
  if (V.calmN) return; for (i = 0; i < (V.lite ? 10 : 24); i++) { e = (t * (0.24 + 0.1 * hs(i, 5)) + hs(i, 1)) % 1; g.save(); g.globalAlpha = al * k * Math.min(1, 5 * e, 4 * (1 - e)); g.translate(x + (hs(i, 2) - 0.5) * 180 + 13 * sin(tm * 1.5 + i), y + 20 + 128 * e); g.rotate(tm * 1.7 + i); g.fillStyle = ['#c88aff', '#ffb8ea', '#f4e0ff'][i % 3]; g.beginPath(); g.ellipse(0, 0, 3, 1.6, 0, 0, PI * 2); g.fill(); g.restore(); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('tamayo', big)], B = S.beats, n = B.length, POT = big ? [[-46, -34, 0], [46, -34, 0.08], [-46, 34, 0.16], [46, 34, 0.24]] : [[8, 26, 0]];      // 기본의 향로는 머리 위가 아니라 발 앞에 놓는다 (머리 위는 기술 이름표의 자리)
  K.reg('tamayo', big, { motion: big ? '네 귀퉁이의 향로에서 약향 피우기' : '큰 향로를 피워 아군마다 다른 꽃 피우기',
    cast: function (c) { con(c); c.dim(B[n - 1] + 0.2).castPose('#c86ad8').sfx('chant'); K.G.buzz(c, 12); c.fx('b3tm_wist', { x: c.ux, y: c.uy, big: big, d: 0.1, dur: B[n - 1] + 3.3 }); POT.forEach(function (P) { c.fx('tm_burner', { x: c.ux, y: c.uy, qx: P[0], qy: P[1], w: P[2], s: big ? 0.72 : 0.9, dur: B[n - 1] + 3.0 }); }); },
    beat: function (c, i, L) {
      if (!i) { var Q = [], at = B.map(function (b) { return b - B[0]; });
        c.who(true, function (x, y, k, v) { var cls = v && v.cls, kind = cls === 'inf' || cls === 'pike' || cls === 'mar' ? 'def' : cls === 'cav' || cls === 'fly' ? 'spd' : cls === 'mon' || cls === 'cle' ? 'heal' : 'atk', P = POT[k % POT.length], o = { tid: v.id, lx: x, ly: y };
          Q.push([x, y, v.id, TC[kind]]);
          c.fx('tm_flow', { x: x, y: y, tid: o.tid, lx: x, ly: y, x0p: tx(c.ux) + P[0], y0p: tx(c.uy) + P[1] - 14, w: (k % 4) * 0.07, c: TC[kind], dur: 1.3 }); c.fx('tm_smoke', { x: x, y: y, tid: o.tid, lx: x, ly: y, c: TC[kind], big: big, at: at, ph: (k % 4) * 0.07, dur: B[n - 1] - B[0] + 3.2 }); if (big) c.fx('tm_out', { x: x, y: y, dur: 0.9 }); }, 10);
        c.fx('tm_glow', { x: c.ux, y: c.uy, Q: Q, at: at, pots: POT, s: big ? 0.72 : 0.9, dur: B[n - 1] - B[0] + 2.4 });
        c.fx('b3tm_field', { x: c.ux, y: c.uy, R: big ? 84 : 74, at: at, dur: B[n - 1] - B[0] + 3.6 }); c.fx('b3tm_veil', { x: c.ux, y: c.uy, R: big ? 84 : 74, pots: POT, s: big ? 0.72 : 0.9, dur: B[n - 1] - B[0] + 2.8 }); }
      c.who(true, function (x, y) { c.burst(x, y - 0.6, ['#c86ad8', '#ffe6fa'], c.lite ? 1 : 2, { spd: 14, up: 30 + i * 8, life: 0.6 }); }, 10);
      c.sfx(L ? 'heal' : 'buff').light(c.ux, c.uy, 36, '#ffd0ec', 0.35 + 0.1 * i, 0.4); K.G.buzz(c, L ? [30, 40, 60] : 14);
    } });
});

// ── 볼드모트 (8.9.32 다시 그림 · 붓은 K.G): 둘레가 조용해지고 지팡이 끝으로 초록 빛가루가 빨려 든다. 겨눈 적 발밑에 고리가 조여 오고, 굵은 초록 섬광이 곧게 꽂혀 뒤까지 뚫는다.
//   각성은 일곱 조각의 검은 그림자가 지팡이 둘레를 돌다 빨려 든다. 맞은 자리에는 초록 불과 검은 연기, 빛나는 금이 남는다. 박자와 숫자는 그대로 ──
var BD = { g: '#3aff7a', d: '#0a8a3a', w: '#e0ffe8', dk: '#020a05' };
X.kind('bd_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel) return;
  var t = f * p.dur, fo = u01((p.dur - t) / 1.0), end = a.end != null, ue = end ? V.gclk - a.end : 0, hot = end ? 1 - u01(ue / 1.8) : 0, q = G.io(u01(t / p.z));
  g.save(); g.globalAlpha *= u01(t * 6) * fo; G.soft(g, x, y + 4, 34, BD.dk, end ? 0.8 : 0.45 + 0.3 * q, 0.7);
  if (!end) { G.ring(g, x, y + 4, 12 + 30 * (1 - q), BD.g, 0.35 + 0.5 * q, { w: 1.2 + q, sq: 0.7 }); G.ring(g, x, y + 4, 8 + 18 * ((t * 2) % 1), BD.w, 0.4 * (1 - ((t * 2) % 1)), { w: 0.8, sq: 0.7, core: false }); }
  else { var R = p.big ? 46 : 36, tm = V.calmN ? 0 : time, sx = tx(p.sx) + p.dir * 9, sy = tx(p.sy) + 5, L = sqrt((x - sx) * (x - sx) + (y + 4 - sy) * (y + 4 - sy)) || 1, ca = (x - sx) / L, sa = (y + 4 - sy) / L, far = L + 70, k, i, an;
    hot = 1 - u01(ue / 2.6);      // 섬광이 지나간 길이 검게 타서 골이 되고, 맞은 자리는 넓게 깨진다. 금과 골에서 초록 빛이 새다 식고 둘레에 초록 불이 남아 탄다
    for (k = 12; k <= far; k += 12) G.soft(g, sx + ca * k, sy + sa * k, p.big ? 15 : 12, BD.dk, 0.6, 0.6);
    g.save(); g.lineCap = 'round'; g.strokeStyle = '#010503'; g.lineWidth = p.big ? 5.4 : 4; g.globalAlpha *= 0.85; g.beginPath(); g.moveTo(sx + ca * 8, sy + sa * 8); g.lineTo(sx + ca * far, sy + sa * far); g.stroke(); g.restore();
    G.streak(g, sx + ca * 8, sy + sa * 8, sx + ca * far, sy + sa * far, (p.big ? 5 : 3.6) * hot, BD.g, 0.8 * hot); G.streak(g, sx + ca * far, sy + sa * far, sx + ca * 8, sy + sa * 8, 1.4 * hot, BD.w, 0.7 * hot);
    G.soft(g, x, y + 4, R * 1.2, BD.dk, 0.7, 0.7); G.crack(g, x, y, R, 8, 0.9); G.crack(g, x, y, R * 0.6, 13, 0.8);
    if (hot > 0) { g.save(); g.globalAlpha *= hot; G.crack(g, x, y, R, 8, 0.95, BD.g); G.crack(g, x, y, R * 0.6, 13, 0.8, BD.w); g.restore();
      for (i = 0; i < (V.lite ? 3 : 6); i++) { an = i / 6 * PI * 2 + 0.4; G.fire(g, x + cos(an) * R * 0.7, y + 5 + sin(an) * R * 0.45, 9, (12 + 8 * hs(i, 4)) * hot, tm * 1.6 + i, i + 2, 0.85 * hot, [BD.d, BD.g, BD.w]); }
      if (!V.lite) G.embers(g, x, y + 10, R * 2.6, 60, tm * 1.1, 6, BD.g, 14, hot); } }
  g.restore();
} });
X.kind('bd_charge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var a = f < 0.94 ? Math.min(1, f * 8) : (1 - f) / 0.06, k = G.io(f), t = V.calmN ? 0 : time, hx = x + p.dir * 9, hy = y - 16, i, an, r, u, sd = V.calmN ? 1 : Math.floor(time * 16);
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y + 5, 30 + 34 * k, BD.dk, 0.66, 0.6); G.pool(g, x, y + 4, 16 + 8 * k, BD.d, 0.5 * k);
  for (i = 0; i < (V.lite ? 8 : 16); i++) { u = (f * 2.2 + hs(i, 3)) % 1; an = hs(i, 5) * PI * 2 + u * 2.4; r = (34 - 30 * u) * (1 - 0.4 * k); G.glow(g, hx + cos(an) * r, hy + sin(an) * r * 0.8, 1.6 + 1.6 * u, i % 3 ? BD.g : BD.w, 0.9 * sin(PI * u)); }      // 빨려 드는 빛가루
  for (i = 0; i < (V.lite ? 5 : 10); i++) { u = (f * 1.6 + hs(i, 8)) % 1; an = hs(i, 11) * PI * 2; r = 90 * (1 - u) + 10; G.streak(g, hx + cos(an) * (r + 22), hy + sin(an) * (r + 22) * 0.8, hx + cos(an) * r, hy + sin(an) * r * 0.8, 1.2, i % 2 ? BD.g : BD.d, 0.7 * sin(PI * u)); }      // 멀리서 빨려 드는 빛줄
  G.streak(g, hx, hy, tx(p.x1), tx(p.y1) - 8, 0.9, BD.g, 0.3 + 0.3 * k + 0.15 * sin(t * 50));      // 겨누는 가는 줄
  if (p.big) for (i = 0; i < 7; i++) { an = i / 7 * PI * 2 + t * 1.8; r = 22 * (1 - Math.pow(u01((f - 0.75) / 0.25), 2)); g.save(); g.translate(hx + cos(an) * r, hy + sin(an) * r * 0.5); g.rotate(an + t);
    g.fillStyle = BD.g; g.globalAlpha *= 0.5; g.beginPath(); g.moveTo(0, -6.4); g.lineTo(4, 0); g.lineTo(0, 6.4); g.lineTo(-4, 0); g.fill(); g.globalAlpha /= 0.5; g.fillStyle = BD.dk; g.beginPath(); g.moveTo(0, -5); g.lineTo(2.8, 0); g.lineTo(0, 5); g.lineTo(-2.8, 0); g.fill(); g.fillStyle = '#1a3a26'; g.beginPath(); g.moveTo(0, -5); g.lineTo(2.8, 0); g.lineTo(0, 0); g.fill(); g.restore(); }      // 일곱 조각의 그림자
  G.orb(g, hx, hy, (2 + (p.big ? 7 : 5) * k) * (1 + 0.08 * sin(t * 40)), BD.g, 1);
  if (!V.lite && k > 0.4) for (i = 0; i < 2; i++) { an = hs(i, sd) * PI * 2; G.bolt(g, hx, hy, hx + cos(an) * (8 + 8 * k), hy + sin(an) * (8 + 8 * k), BD.w, 0.7, sd * 3 + i, { jit: 2.5, segs: 4, w: 0.7, fork: 0 }); }
  if (f > 0.8) G.flare(g, hx, hy, 6 + 40 * (f - 0.8), BD.w, (f - 0.8) / 0.2, 0.3);
  g.restore();
} });
X.kind('bd_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, x0 = x + p.dir * 9, y0 = y - 16, x1 = tx(p.x1), y1 = tx(p.y1) - 8, L = sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0)) || 1, ca = (x1 - x0) / L, sa = (y1 - y0) / L, far = L + 70, w0 = p.big ? 17 : 12, w = t < 0.05 ? w0 * G.back(t / 0.05) : t < 0.36 ? w0 * (1 + 0.08 * sin(t * 90)) : w0 * (1 - G.io((t - 0.36) / 0.34)), len = far * G.out(t / 0.06), gr, sd = V.calmN ? 2 : Math.floor(time * 22), e, i;
  if (w > 0.2) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x0, y0); g.rotate(atan2(sa, ca)); gr = g.createLinearGradient(0, -w * 1.8, 0, w * 1.8);
    gr.addColorStop(0, '#0a8a3a00'); gr.addColorStop(0.22, '#0a8a3a60'); gr.addColorStop(0.38, '#3aff7ad8'); gr.addColorStop(0.5, '#ffffff'); gr.addColorStop(0.62, '#3aff7ad8'); gr.addColorStop(0.78, '#0a8a3a60'); gr.addColorStop(1, '#0a8a3a00');
    g.fillStyle = gr; g.fillRect(0, -w * 1.8, len, w * 3.6); g.restore();
    if (!V.lite) for (i = 0; i < 2; i++) G.bolt(g, x0, y0, x0 + ca * len, y0 + sa * len, BD.w, 0.7, sd * 3 + i, { jit: w * 0.9, segs: 8, w: 0.9, fork: 2 });
    G.orb(g, x0, y0, w * 0.8, BD.g, 1); }
  if (t < 0.12) G.glow(g, x1, y1, 60, BD.w, (1 - t / 0.12) * 0.6);
  if (t < 0.8) { e = t / 0.8; i = Math.max(110, y1 - V.cam.y + 20) * G.back(t / 0.1); G.pillar(g, x1, y1 + 12, (p.big ? 26 : 18) * (1 - e * 0.8), i, BD.d, (1 - e) * 0.8); G.pillar(g, x1, y1 + 12, (p.big ? 12 : 8) * (1 - e * 0.8), i * 0.97, BD.g, (1 - e) * 0.9); G.pillar(g, x1, y1 + 12, 3 * (1 - e), i * 0.94, BD.w, (1 - e) * 0.8); }      // 꽂힌 자리에서 초록 불기둥이 화면 위까지 솟는다
  if (t > 0.1 && t < 0.9) { e = (t - 0.1) / 0.8; G.ring(g, x1, y1 + 10, (p.big ? 96 : 76) * (1 - 0.8 * G.out(e)), '#020a05', 0.7 * sin(PI * e), { w: 3, sq: 0.7, core: false }); }      // 어둠이 되빨려 든다
  if (t < 0.5) { e = t / 0.5; G.hit(g, x1, y1, p.big ? 24 : 18, e, BD.g, 5); G.ring(g, x1, y1 + 10, 10 + (p.big ? 80 : 60) * G.out(e), BD.g, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1, sq: 0.7 }); if (!V.lite) G.sparks(g, x1, y1, e, 7, BD.w, { n: 12, r: 44, up: 0.5, len: 7 }); }
  if (t > 0.1) { e = u01((t - 0.1) / (p.dur - 0.1));      // 남은 초록 불과 검은 연기
    G.fire(g, x1, y1 + 12, p.big ? 22 : 17, (p.big ? 38 : 30) * (1 - e * 0.7), tm * 1.8, 4, (1 - e) * 0.9, [BD.d, BD.g, BD.w]);
    if (!V.lite) { G.puff(g, x1, y1 - 4 - 14 * e, e, 6, '#0c1810', 0.55, { n: 7, r: 18, s: 9, rise: 26 }); G.puff(g, x1 + 6, y1 - 24 - 20 * e, u01(e * 1.3), 11, '#0c1810', 0.4, { n: 5, r: 14, s: 8, rise: 24 }); G.embers(g, x1, y1 + 12, 36, 44, tm * 1.3, 9, BD.g, 8, 1 - e); } }
} });
// 초록 빛으로 된 큰 뱀: 맞은 자리를 감고 솟아 고개를 치켜들었다가 내리꽂힌다. 몸은 길을 따라 비늘 마디로 그리고, 머리만 한 번 구워 둔다
function bdHead() {      // 오른쪽을 보고 입을 벌린 머리: 각진 눈썹뼈, 빛나는 눈, 목 안의 초록 빛
  return b3Bake('bd_head', 80, 64, 28, 34, function (q) { var gr, i;
    function up(m) { q.beginPath(); q.moveTo(-24 - m, 5); q.quadraticCurveTo(-25 - m, -10, -12, -15 - m); q.lineTo(-3, -19 - m); q.quadraticCurveTo(6, -21 - m, 14, -16 - m); q.lineTo(30, -12 - m); q.quadraticCurveTo(42 + m, -9 - m, 43 + m, -3); q.lineTo(38, 1 + m); q.quadraticCurveTo(24, -4 + m, 10, 2 + m); q.quadraticCurveTo(-4, 9, -24 - m, 5); q.closePath(); } function lo(m) { q.beginPath(); q.moveTo(-22 - m, 2); q.quadraticCurveTo(-4, 6, 6, 5); q.quadraticCurveTo(18, 12, 28 + m, 20 + m); q.lineTo(20, 23 + m); q.quadraticCurveTo(0, 19 + m, -14, 15 + m); q.quadraticCurveTo(-23 - m, 11, -22 - m, 2); q.closePath(); }
    q.shadowColor = '#3aff7a'; q.shadowBlur = 12; q.fillStyle = '#021208'; lo(1.4); q.fill(); up(1.4); q.fill(); q.shadowBlur = 0; gr = q.createRadialGradient(2, 3, 1, 8, 4, 30); gr.addColorStop(0, '#f0fff0'); gr.addColorStop(0.3, '#4aff8a'); gr.addColorStop(1, '#04381a'); q.fillStyle = gr; q.beginPath(); q.moveTo(-6, 3); q.lineTo(36, -1); q.lineTo(26, 18); q.lineTo(2, 8); q.closePath(); q.fill();
    gr = q.createLinearGradient(0, 4, 0, 22); gr.addColorStop(0, '#1c8a48'); gr.addColorStop(1, '#053a1a'); q.fillStyle = gr; lo(0); q.fill(); gr = q.createLinearGradient(0, -20, 0, 6); gr.addColorStop(0, '#5cf090'); gr.addColorStop(0.3, '#1c9a50'); gr.addColorStop(0.75, '#0a5228'); gr.addColorStop(1, '#043016'); q.fillStyle = gr; up(0); q.fill(); q.save(); up(0); q.clip(); q.strokeStyle = '#03200e'; q.lineWidth = 0.9; for (i = 0; i < 16; i++) { q.beginPath(); q.arc(-22 + (i % 8) * 6, -8 + (i > 7 ? 7 : 0) + (i % 2) * 2, 4, 0.3, PI - 0.3); q.stroke(); } q.restore();
    q.strokeStyle = '#b8ffcc'; q.lineWidth = 1.1; q.beginPath(); q.moveTo(-14, -14); q.lineTo(-3, -18); q.quadraticCurveTo(6, -20, 14, -15); q.lineTo(30, -11); q.stroke(); q.fillStyle = '#f4fff4'; [[36, -1.5, 32, 13, 2.6], [29, -3, 26, 7, 1.8], [22, 15, 23, 6, 1.7]].forEach(function (v) { q.beginPath(); q.moveTo(v[0] - v[4], v[1]); q.quadraticCurveTo(v[0], (v[1] + v[3]) / 2, v[2], v[3]); q.quadraticCurveTo(v[0] + v[4] * 1.4, (v[1] + v[3]) / 2, v[0] + v[4], v[1]); q.fill(); });
    q.shadowColor = '#eaff5a'; q.shadowBlur = 8; q.fillStyle = '#f2ff7a'; q.beginPath(); q.moveTo(8, -9); q.quadraticCurveTo(14, -14, 21, -9); q.quadraticCurveTo(14, -6.4, 8, -9); q.fill(); q.fill(); q.shadowBlur = 0; q.fillStyle = '#021208'; q.beginPath(); q.ellipse(14.6, -9.8, 0.9, 2.6, 0, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(4, -13); q.lineTo(23, -11); q.lineTo(20, -13.6); q.lineTo(9, -16); q.fill(); });
}
function bdScale() {      // 몸 한 마디: 둥근 단면의 명암과 겹친 비늘 (몸을 따라 돌려 가며 찍는다)
  return b3Bake('bd_scale', 16, 30, 8, 15, function (q) { var gr = q.createLinearGradient(0, -12, 0, 12), i; gr.addColorStop(0, '#0a5228'); gr.addColorStop(0.2, '#2ab862'); gr.addColorStop(0.36, '#8affb0'); gr.addColorStop(0.55, '#1a8444'); gr.addColorStop(0.85, '#04381a'); gr.addColorStop(1, '#2aff7a'); q.fillStyle = '#021208'; q.fillRect(-7, -13.4, 14, 26.8); q.fillStyle = gr; q.fillRect(-7, -12, 14, 24); q.strokeStyle = '#03240f'; q.lineWidth = 1; for (i = 0; i < 5; i++) { q.globalAlpha = 0.75; q.beginPath(); q.moveTo(-3, -12 + i * 5); q.quadraticCurveTo(4.5, -9.5 + i * 5, -3, -7 + i * 5); q.stroke(); } });
}
function bdBody(g, P, a, W, sd) {      // P = [[x, y]…] 꼬리 → 목. 마디를 촘촘히 겹쳐 찍어 매끈한 몸을 만든다
  var n = P.length, i, j, m, u, w, c = bdScale(); if (!c) return; for (i = 1; i < n; i++) { var dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], l = sqrt(dx * dx + dy * dy), an = atan2(dy, dx), fl = i > n * 0.5 ? sd : cos(an) < 0 ? -1 : 1; m = Math.max(1, Math.round(l / 3.6)); for (j = 0; j < m; j++) { u = (i - 1 + j / m) / (n - 1); w = W * Math.pow(Math.min(1, u / 0.5), 0.7) * (1 - 0.22 * u01((u - 0.8) / 0.2)); g.save(); g.translate(P[i - 1][0] + dx * j / m, P[i - 1][1] + dy * j / m); g.rotate(an); b3Put(g, c, 0, 0, 0.5, w / 24 * fl, a); g.restore(); } }
}
function bdCoil(hot) {      // 땅에 남는 뱀의 자국: 세 바퀴 감긴 비늘 무늬
  return b3Bake('bd_coil' + hot, 190, 126, 95, 63, function (q) { q.scale(1, 0.62); var P = [], i, n = 84; for (i = 0; i <= n; i++) { var u = i / n, a = u * PI * 5.4, r = 12 + 70 * u; P.push([cos(a) * r, sin(a) * r, a]); } if (hot) { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#1aff6a'; q.shadowBlur = 9; } for (var ps = 0; ps < (hot ? 1 : 3); ps++) for (i = 1; i <= n; i++) { var w = 15 * Math.pow(sin(PI * Math.min(1, (i + 2) / n * 0.97)), 0.55); q.strokeStyle = hot ? (i % 2 ? '#2ae86a' : '#a8ffc0') : ['#06140a90', '#0c2a16', '#1a4a28'][ps]; q.lineWidth = hot ? (i % 2 ? 1.6 : w * 0.66) : [w * 1.5, w * 1.05, w * 0.6][ps]; q.globalAlpha = hot ? (i % 2 ? 0.8 : 0.5) : 1; q.beginPath(); if (hot && i % 2 === 0) { q.lineWidth = 1.1; q.moveTo(P[i][0] - cos(P[i][2]) * w * 0.45, P[i][1] - sin(P[i][2]) * w * 0.45); q.lineTo(P[i][0] + cos(P[i][2]) * w * 0.45, P[i][1] + sin(P[i][2]) * w * 0.45); } else { q.moveTo(P[i - 1][0], P[i - 1][1]); q.lineTo(P[i][0], P[i][1]); } q.stroke(); } });
}
X.kind('b3bd_snake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 1.3) / 2.5), sc = p.big ? 1.06 : 0.92, k = V.calmN ? 1 : G.out(u01(t / 0.4)), i, n = 48, P, u, a, r, st, hx, hy, H, s = p.s; y += 6;
  if (!p.up) { G.soft(g, x, y, 108, '#04140a', 0.6 * al, 0.64); put2(g, bdCoil(0), x, y, k * sc, al); b3Put(g, bdCoil(1), x, y, k * sc, k * sc, al * (0.24 + 0.76 * hot) * (0.88 + 0.12 * sin(tm * 4)), 1); G.glow(g, x, y, 84, BD.g, al * (0.14 + 0.34 * hot), 0.62); if (!V.lite) G.embers(g, x, y, 150, 100, tm, 4, BD.g, 13, al); return; }
  if (V.calmN) return; var rise = G.back(u01((t - 0.05) / 0.4)), dive = Math.pow(u01((t - 0.72) / 0.16), 2), fade3 = 1 - u01((t - 0.92) / 0.4); H = (p.big ? 150 : 128) * rise; if (rise <= 0) return;
  P = []; for (i = 0; i <= n; i++) { u = i / n; if (u < 0.5) { a = u * 2 * PI * 3.3 + 0.6 - tm * 1.2; r = 50 - 26 * u * 2; P.push([x + cos(a) * r, y + sin(a) * r * 0.55 - 14 * u * 2 * rise]); } else { st = (u - 0.5) * 2; var q0 = P[Math.floor(n / 2) - 1] || [x, y]; hx = x - s * (34 * sin(PI * st * 0.9) - 46 * st * st) * (1 - dive) + s * 6 * dive; hy = y - 14 - (H - 14) * sin(PI * 0.5 * st) * (1 - dive * st) - 70 * dive * sin(PI * st); P.push([hx + (q0[0] - hx) * Math.pow(1 - st, 4), hy + (q0[1] - hy) * Math.pow(1 - st, 4)]); } }      // 아래는 감긴 몸, 위는 치켜든 목
  G.glow(g, x, y - H * 0.5, 80, BD.g, 0.4 * fade3); bdBody(g, P, fade3, 19 * sc, s); G.glow(g, P[n][0], P[n][1], 34, BD.g, 0.45 * fade3); var e0 = P[n], e1 = P[n - 2]; g.save(); g.translate(e0[0], e0[1]); g.scale(s, 1); g.rotate(dive > 0.15 ? 1.2 * dive : 0.12 + 0.08 * sin(tm * 5)); b3Put(g, bdHead(), 6, 0, sc * 0.94, sc * 0.94, fade3); g.restore();
  a = u01((t - 0.86) / 0.5); if (a > 0 && a < 1) { G.glow(g, x, y - 8, 90, '#d8ffe0', 0.9 * (1 - a) * (1 - a)); G.ring(g, x, y, 14 + 116 * G.out(a), BD.g, (1 - a) * (1 - a), { w: 8 * (1 - a) + 1, sq: 0.62 }); G.pillar(g, x, y, 20 * (1 - a), 200, BD.g, 1 - a); if (!V.lite) { G.sparks(g, x, y - 8, a, 6, BD.w, { n: 20, r: 110, up: 0.7, len: 10 }); G.debris(g, x, y, a, 3, '#2a5a38', { n: 9, r: 80, h: 50, s: 4 }); } }
} });
function put2(g, c, x, y, k, a) { b3Put(g, c, x, y, k, k, a); }
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('beida', big)], B = S.beats;
  K.reg('beida', big, { motion: big ? '일곱 그림자가 돌고 굵은 초록 섬광' : '지팡이를 천천히 들어 초록 섬광 한 줄기',
    cast: function (c) { var a = c.bd = {}; con(c); c.dim(B[0] + 1.7).wash(BD.dk, 0.1, B[0]).sfx('dark'); K.G.buzz(c, [10, 80, 10, 80, 10]);
      c.fx('bd_ground', { x: c.cx, y: c.cy, track: a, big: big, z: B[0], sx: c.ux, sy: c.uy, dir: c.dx >= 0 ? 1 : -1, dur: B[0] + 3.4 });
      c.fx('bd_charge', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, track: a, dir: c.dx >= 0 ? 1 : -1, big: big, dur: B[0] + 0.03 }); },
    cancel: function (c) { if (c.bd) c.bd.cancel = true; },
    beat: function (c) { var a = c.bd || (c.bd = {}); a.end = c.V.gclk;
      c.fx('b3bd_snake', { x: c.cx, y: c.cy, track: a, big: big, dur: 4.6 }); c.fx('b3bd_snake', { x: c.cx, y: c.cy, L: 1, up: 1, track: a, big: big, s: c.dx < -0.05 ? -1 : 1, d: 0.18, dur: 1.4 }); c.at(1.05, function (c2) { if (a.cancel) return; c2.boom('dark').shake(0.34).stop(0.05); K.G.buzz(c2, [70, 30, 120]); });
      c.fx('bd_bolt', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, track: a, dir: c.dx >= 0 ? 1 : -1, big: big, dur: 2.2 });
      c.hits(function (x, y) { c.burst(x, y - 0.3, [BD.g, BD.w, '#06200e'], c.lite ? 3 : 7, { spd: 60, up: 30, life: 0.5 }); c.light(x, y, 30, BD.g, 0.7, 0.4); }, 2);
      c.boom('magic').sfx('thunder').shake(big ? 0.42 : 0.32).stop(big ? 0.09 : 0.07).flash(BD.w, 0.08).wash(BD.d, 0.1, 0.6); K.G.buzz(c, [80, 40, 150]); if (big) c.at(0.15, function (c2) { c2.shake(0.2); }); } });
});
})();
