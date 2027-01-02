// 필살기 대개편 (sk2) 3번 몫의 다섯째 묶음: 덕춘 · 강림 · 해원맥 · 라이 · 프랑켄슈타인 · 뽀로로 · 크롱 · 도라에몽 · 기영이 · 도깨비 · 손오공 · 무사시 · 가프
//   설계는 docs/sk2/design-3.json, 만드는 법은 docs/sk2/BUILD.md
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function seq(n, t0, step) { var b = []; for (var i = 0; i < n; i++) b.push(+(t0 + i * step).toFixed(3)); return b; }

// ───────── 덕춘: 반격과 수호. 가장 위급한 아군 앞에 부적 막을 세우고 대신 맞는다 ─────────
K.hero('dukchun', { arch: 'counter', c: ['#f4f0e0', '#3a2a1a', '#ffe08a'],
  base: { name: '망자의 변호', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.35, 0.85],
    eff: [{ t: 'buff', s: 'shd', m: 0.9, dur: 12, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'heal', m: 0.4, b: 0 }, { t: 'wCover', r: 6, dur: 6, k: 1, b: 0 }, { t: 'heal', m: 0.5, b: 1 }],
    desc: '두 손을 모아 빌자 가장 다친 아군 앞에 부적 막이 선다. 6초 동안 그 아군이 받을 피해를 덕춘이 대신 받는다. 모든 아군에게 마공의 90%만큼 보호막, 나쁜 상태를 풀고 두 번에 나눠 마공의 90%만큼 회복.' },
  aw: { name: '귀인이십니다', tg: 'self', area: 'all', side: 'ally', fx: 'ward', ic: 'lamp', beats: [0.35, 0.75, 1.15, 1.55],
    eff: [{ t: 'buff', s: 'shd', m: 1.3, dur: 14, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'gauge', v: 20, b: 0 }, { t: 'wCover', r: 6, dur: 8, k: 0.9, b: 0 },
      { t: 'heal', m: 0.212, b: 0 }, { t: 'heal', m: 0.255, b: 1 }, { t: 'heal', m: 0.297, b: 2 }, { t: 'heal', m: 0.34, b: 3 }],
    desc: '덕춘 둘레로 부적 고리가 돌고, 8초 동안 가장 다친 아군의 피해를 덜어 대신 받는다. 모든 아군에게 마공의 130%만큼 보호막, 나쁜 상태를 풀고 게이지 +20. 부적이 빛의 비가 되어 네 번 내린다 (마공의 110%).' } });

// ───────── 강림: 표식. 붉은 밧줄로 묶고 이름을 세 번 부르면, 세 번째에 끌려와 쓰러진다 ─────────
K.state('gangrim_name', { every: 0.5, k: 'gr_rope',
  end: function (sim, v, st, why) { if (why === 'dead' || v.dead) return; var by = sim.byId[st.by]; if (!by || by.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'gangrim_call', on: 1, dur: 0.6, sk: st.sid }); K.sub(sim, by, st.sid, v, { r: 0, eff: st.e.pop }); } });
K.state('gangrim_call', { k: 'gr_call' });
K.hero('gangrim', { arch: 'mark', c: ['#e8243a', '#140a0a', '#f4e8d8'],
  base: { name: '저승 포박', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.35, 0.95],
    eff: [{ t: 'dmg', m: 0.68, type: 'magic', b: 0 }, { t: 'status', s: 'slow', dur: 9, b: 0 }, { t: 'gauge', v: -30, b: 0 },
      { t: 'wState', s: 'gangrim_name', dur: 1.2, half: 0, pop: [{ t: 'dmg', m: 0.81, type: 'magic' }, { t: 'pull', n: 1 }], b: 0 }, { t: 'dmg', m: 0.55, type: 'magic', b: 1 }],
    desc: '붉은 밧줄을 6칸까지 던져 둘레 2칸의 적을 묶는다 (마법 70%). 명부를 펴고 이름을 한 번 (55%), 두 번 부를 때마다 밧줄이 조여 들고, 세 번째에 묶인 적이 끌려오며 터진다 (80%). 9초 둔화, 게이지를 30 깎는다.' },
  aw: { name: '차사의 명', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', beats: [0.35, 0.95],
    eff: [{ t: 'dmg', m: 0.79, type: 'magic', b: 0 }, { t: 'status', s: 'slow', dur: 12, b: 0 }, { t: 'gauge', v: -45, b: 0 },
      { t: 'wState', s: 'gangrim_name', dur: 1.2, half: 0, pop: [{ t: 'dmg', m: 1.13, type: 'magic' }, { t: 'pull', n: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20 }], b: 0 }, { t: 'dmg', m: 1.02, type: 'magic', b: 1 }],
    desc: '밧줄로 묶어 마법 80%. 이름을 부를 때마다 글자 없는 붉은 부적이 붙고 (100%), 세 번째에 저승 문이 잠깐 열렸다 닫히며 두 칸 끌어온다 (115%). 12초 둔화, 게이지를 45 깎고 표식.' } });

// ───────── 해원맥: 휩쓸기. 검은 칼바람 회오리로 적 하나를 가두고 둘레째 쓸어 버린다 ─────────
K.hero('haewonmaek', { arch: 'sweep', c: ['#2a2a3a', '#0a0a10', '#e8243a'],
  base: { name: '저승 명부', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.35, 0.65, 1.05],
    eff: [{ t: 'dmg', m: 0.67, b: 0 }, { t: 'dmg', m: 0.31, to: 'foe', at: 'tgt', r: 1, b: 0 }, { t: 'dmg', m: 0.67, b: 1 }, { t: 'dmg', m: 0.31, to: 'foe', at: 'tgt', r: 1, b: 1 },
      { t: 'dmg', m: 1.25, b: 2 }, { t: 'gauge', v: -70, b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }],
    desc: '큰 칼을 머리 위로 돌리자 검은 칼바람이 일어 6칸 안의 적 하나를 감싼다. 회오리가 두 번 그 적과 둘레 1칸을 쓸고, 회오리 속으로 뛰어들어 크게 내리벤다. 모두 320%. 게이지를 70 깎고 8초 둔화.' },
  aw: { name: '저승 칼바람', tg: 'enemy', rng: [1, 6], fx: 'arrow', ic: 'hunt', beats: [0.3, 0.55, 0.8, 1.25],
    eff: [{ t: 'dmg', m: 0.59, b: 0 }, { t: 'dmg', m: 0.28, to: 'foe', at: 'tgt', r: 2, b: 0 }, { t: 'dmg', m: 0.59, b: 1 }, { t: 'dmg', m: 0.28, to: 'foe', at: 'tgt', r: 2, b: 1 }, { t: 'dmg', m: 0.59, b: 2 }, { t: 'dmg', m: 0.28, to: 'foe', at: 'tgt', r: 2, b: 2 },
      { t: 'dmg', m: 1.38, b: 3 }, { t: 'gauge', v: -90, b: 3 }, { t: 'status', s: 'slow', dur: 10, b: 3 }, { t: 'knock', n: 2, b: 3 }],
    desc: '회오리가 둘레 2칸까지 넓어지며 붉은 패가 섞여 돈다. 세 번 쓸고 크게 내리벤다. 모두 400%. 게이지를 90 깎고 10초 둔화, 두 칸 밀어낸다.' } });
// ───────── 라이: 장판. 붉은 눈을 뜨면 핏빛 진이 번지고, 그 위의 적은 무릎을 꿇는다 ─────────
K.hero('rai', { arch: 'field', c: ['#c41e3a', '#1a0408', '#ffd0d8'],
  base: { name: '블러드 필드', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.4],
    zone: { dur: 4, every: 1, k: 'fire', to: 'foe', eff: [{ t: 'dmg', m: 0.19, type: 'magic' }, { t: 'buff', s: 'def', p: -25, dur: 8 }] },
    eff: [{ t: 'dmg', m: 1.79, type: 'magic', b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 0 }],
    desc: '붉은 눈을 뜨자 발밑에서 핏빛 기운이 둘레 3칸으로 번져 진이 된다. 처음 출렁임에 마법 180%, 두 칸 밀어낸다. 진은 4초 남아 그 위의 적을 1초마다 20%씩 짓누르고 방어를 25% 낮춘다 (진을 떠나도 8초).' },
  aw: { name: '무릎 꿇어라', tg: 'self', area: 'r3', side: 'enemy', fx: 'thunder', ic: 'drain', beats: [0.45],
    zone: { dur: 5, every: 1, k: 'fire', to: 'foe', eff: [{ t: 'dmg', m: 0.26, type: 'magic' }, { t: 'buff', s: 'def', p: -30, dur: 10 }] },
    eff: [{ t: 'dmg', m: 2.19, type: 'magic', b: 0 }, { t: 'wHold', dur: 1, b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 0 }, { t: 'gauge', v: -30, b: 0 }],
    desc: '"무릎 꿇어라." 둘레 3칸의 적이 모두 무릎을 꿇은 채 1초 굳는다. 출렁임 220%, 두 칸 밀어내고 게이지를 30 깎는다. 진은 5초 남아 1초마다 25%씩 짓누르고 방어를 30% 낮춘다.' } });

// ───────── 프랑켄슈타인: 변신. 봉인을 풀자 꿈틀대는 검은 창을 들고 싸운다 ─────────
K.state('frank_end', { every: 0.5,
  end: function (sim, v, st, why) { if (why !== 'time' || v.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'frank_dive', on: 1, dur: 0.7, sk: st.sid }); K.sub(sim, v, st.sid, v, { r: 2, eff: [{ t: 'dmg', m: 0.45, type: 'magic' }] }); } });
K.state('frank_dive', { k: 'fk_dive' });
K.hero('frank', { arch: 'form', c: ['#8a4aff', '#120626', '#e8d8ff'],
  base: { name: '다크 스피어', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.5 }, beats: [0.01],
    eff: [{ t: 'dmg', m: 2.22, type: 'magic', b: 0 }, { t: 'gauge', v: -40, b: 0 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 0 },
      { t: 'wForm', dur: 8, r: 1, k: 'fk_stab', hit: [{ t: 'dmg', m: 0.14, type: 'magic' }], b: 0 }],
    desc: '안경을 고쳐 쓰고 꿈틀대는 보랏빛 검은 창을 6칸 안에 꽂는다. 둘레 2칸에 마법 220%, 게이지를 40 깎고 표식 (+20%, 8초). 8초 동안 검은 창을 들고 싸운다: 평타가 맞을 때마다 창이 꽂혀 곁의 적까지 15%.' },
  aw: { name: '봉인 해제', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'dark', ic: 'drain', fall: { delay: 0.6 }, beats: [0.01],
    eff: [{ t: 'dmg', m: 2.87, type: 'magic', b: 0 }, { t: 'gauge', v: -55, b: 0 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 0 }, { t: 'status', s: 'slow', dur: 8, b: 0 },
      { t: 'wForm', dur: 10, r: 1, k: 'fk_stab', hit: [{ t: 'dmg', m: 0.14, type: 'magic' }], b: 0 }, { t: 'wState', s: 'frank_end', dur: 10, to: 'self', b: 0 }],
    desc: '봉인이 풀리며 창이 짐승처럼 운다. 창 꽂기 마법 290%, 게이지를 55 깎고 표식, 8초 둔화. 10초 동안 검은 창으로 싸우고 (평타마다 곁까지 15%), 끝날 때 창이 하늘로 솟았다가 크게 내리꽂힌다 (둘레 2칸 45%).' } });

// ───────── 뽀로로: 낙하. 썰매를 타고 하늘에서 쭉 미끄러져 내리꽂힌다 ─────────
K.hero('pororo', { arch: 'fall', c: ['#3a8ae8', '#0a1a3a', '#ffe14a'],
  base: { name: '날고 싶어', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.6 }, beats: [0.01],
    eff: [{ t: 'dmg', m: 2.3, b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2, b: 0 }],
    desc: '안경을 고쳐 쓰고 "날고 싶어!" 하며 썰매에 올라탄다. 하늘로 휙 솟았다가 2~6칸 밖 둥근 그림자로 쭉 미끄러져 내리꽂힌다. 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 공격의 60%만큼 보호막.' },
  aw: { name: '노는 게 제일 좋아', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'dive', ic: 'dive', fall: { delay: 0.6 }, beats: [0.01, 0.45],
    eff: [{ t: 'dmg', m: 1.7, b: 0 }, { t: 'dmg', m: 1.48, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3, b: 0 }],
    desc: '썰매가 쿵 내리꽂히고 (160%) 한 번 더 튕겨 내려온다 (140%). 둘레 2칸에 모두 300%, 두 칸 밀어낸다. 떨어진 자리에 눈더미가 쌓였다 무너진다. 둘레 3칸 아군에게 공격의 100%만큼 보호막.' } });

// ───────── 크롱: 휩쓸기. 꼬리를 한 바퀴씩 크게 휘두른다 ─────────
K.hero('crong', { arch: 'sweep', c: ['#5ac85a', '#0a2a0a', '#ffe0e8'],
  base: { name: '크롱 크롱', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.35, 0.7],
    eff: [{ t: 'dmg', m: 0.95, b: 0 }, { t: 'dmg', m: 1.4, b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'buff', s: 'atk', p: 25, dur: 10, to: 'self', b: 1 }],
    desc: '"크롱!" 엉덩이를 흔들다 꼬리를 한 바퀴 크게 휘두르고, 반대로 한 바퀴 더 돈다. 둘레 2칸에 모두 220%, 한 칸 밀어낸다. 신이 나서 내 공격 +25% (10초).' },
  aw: { name: '크롱도 할 수 있어', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', ic: 'brace', beats: [0.25, 0.45, 0.65, 0.95, 1.25, 1.6],
    eff: [{ t: 'dmg', m: 0.31, to: 'foe', r: 1, b: 0 }, { t: 'dmg', m: 0.31, to: 'foe', r: 1, b: 1 }, { t: 'dmg', m: 0.31, to: 'foe', r: 1, b: 2 },
      { t: 'dmg', m: 0.84, b: 3 }, { t: 'dmg', m: 0.92, b: 4 }, { t: 'dmg', m: 1.3, b: 5 }, { t: 'knock', n: 2, b: 5 }, { t: 'buff', s: 'atk', p: 35, dur: 12, to: 'self', b: 5 }],
    desc: '쿵, 쿵, 쿵 발을 굴러 곁의 땅을 울리고 (모두 70%), 꼬리를 세 바퀴 점점 크게 휘두른다 (모두 225%). 두 칸 밀어내고 내 공격 +35% (12초).' } });

// ───────── 도라에몽: 속임수. 주머니를 뒤지면 무엇이 나올지 모른다 (구급상자 · 우산 · 모자) ─────────
//   셋 가운데 하나를 엔진 난수(sim.rand)로 고른다. 실시간 결투의 두 기기가 같은 것을 고른다
var TOOLS = {
  kit: [{ t: 'heal', m: 0.6 }],
  umb: [{ t: 'heal', m: 0.15 }, { t: 'buff', s: 'shd', m: 0.45, dur: 10 }],
  hat: [{ t: 'heal', m: 0.45 }, { t: 'gauge', v: 25 }] };
var TOOL_ORDER = ['kit', 'umb', 'hat'];
function pick(sim, n) { var L = TOOL_ORDER.slice(), out = []; while (out.length < n && L.length) out.push(L.splice(Math.floor(sim.rand() * L.length), 1)[0]); return out; }
K.state('dora_kit', { k: 'dr_kit' }); K.state('dora_umb', { k: 'dr_umb' }); K.state('dora_hat', { k: 'dr_hat' }); K.state('dora_door', { k: 'dr_door' });
K.state('dora_pick', { every: 0.05, tick: function (sim, u, st) {
  if (st.n) return; st.n = 1;
  pick(sim, st.e.n || 1).forEach(function (k, i) { sim.emit({ t: 'sk2State', id: u.id, s: 'dora_' + k, on: 1, dur: 1.4 + i * 0.2, sk: st.sid }); K.sub(sim, u, st.sid, u, { r: 30, aid: TOOLS[k] }); });
  if (!st.e.door) return;
  var A = sim.units.filter(function (v) { return !v.dead && v !== u && v.side === u.side && v.role !== 'shade' && v.role !== 'summon' && !v.big; });
  A.sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp || (a.id < b.id ? -1 : 1); }); var w = A[0]; if (!w || w.hp >= w.mhp * 0.9) return;
  var q = sim.freeNear(u.x - (u.face || 1) * 2, u.y, w.mt || 'foot', 2); if (!q) return;
  var f = [w.x, w.y]; sim.moveTo(w, q.x, q.y); sim.emit({ t: 'blink', id: w.id, from: f, to: [q.x, q.y] }); sim.emit({ t: 'sk2State', id: w.id, s: 'dora_door', on: 1, dur: 0.9, sk: st.sid });
} });
K.hero('doraeng', { arch: 'trick', c: ['#3aa0ff', '#0a2040', '#ffffff'],
  base: { name: '4차원 주머니', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.5, 0.75],
    eff: [{ t: 'heal', m: 0.9, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'gauge', v: 20, b: 0 }, { t: 'wState', s: 'dora_pick', dur: 0.3, to: 'self', n: 1, b: 1 }],
    desc: '배 주머니를 뒤지며 "이거 아니고…" 하고 이것저것 꺼내 던진다. 모든 아군을 마공의 90%만큼 회복, 나쁜 상태를 풀고 게이지 +20. 마지막에 나오는 하나에 따라 더 고치거나 (구급상자) 보호막을 치거나 (우산) 게이지를 채운다 (모자).' },
  aw: { name: '작은 나무 문', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.55, 0.85],
    eff: [{ t: 'heal', m: 1.1, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'gauge', v: 35, b: 0 }, { t: 'buff', s: 'shd', m: 0.2, dur: 10, b: 0 }, { t: 'wState', s: 'dora_pick', dur: 0.3, to: 'self', n: 2, door: 1, b: 1 }],
    desc: '주머니에서 작은 나무 문이 나와 열린다. 모든 아군을 마공의 110%만큼 회복, 나쁜 상태를 풀고 게이지 +35. 문 너머에서 도구 둘이 날아온다 (구급상자 · 우산 · 모자 가운데). 가장 다친 아군 하나는 문 너머 안전한 칸으로 옮긴다.' } });

// ───────── 기영이: 설치. 달리며 바나나 껍질을 깔면, 쫓아오던 적이 밟고 미끄러진다 ─────────
K.hero('kiyoung', { arch: 'turret', c: ['#ffe14a', '#2a2a2a', '#fff6c8'],
  base: { name: '고무신 달리기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.35],
    eff: [{ t: 'dmg', m: 2.15, b: 0 }, { t: 'taunt', dur: 5, b: 0 }, { t: 'status', s: 'slow', dur: 5, b: 0 },
      { t: 'wTrap', n: 3, dur: 8, spread: 1, r: 0, blast: 0, at: 'self', k: 'ky_peel', eff: [{ t: 'dmg', m: 0.35 }, { t: 'wHold', dur: 1 }], b: 0 }],
    desc: '직선 6칸을 달려 215%, 지나가며 바나나 껍질 셋을 깐다 (8초). 고무신이 날아가 5초 동안 눈길을 끌고 5초 둔화. 껍질을 밟은 적은 미끄러져 1초 넘어지고 35%.' },
  aw: { name: '바나나 먹고 힘내기', tg: 'dir', len: 6, dash: true, fx: 'charge', ic: 'hoof', beats: [0.4],
    eff: [{ t: 'dmg', m: 2.74, b: 0 }, { t: 'taunt', dur: 6, b: 0 }, { t: 'status', s: 'slow', dur: 7, b: 0 }, { t: 'knock', n: 1, b: 0 },
      { t: 'wTrap', n: 5, dur: 10, spread: 1, r: 0, blast: 1, at: 'self', k: 'ky_peel', eff: [{ t: 'dmg', m: 0.3 }, { t: 'wHold', dur: 1 }], b: 0 }],
    desc: '바나나 한 송이를 다 먹고 껍질 다섯을 흩뿌리며 달린다 (275%). 6초 동안 눈길을 끌고 7초 둔화, 한 칸 밀어낸다. 밟은 적은 미끄러져 곁의 적과 함께 넘어진다 (1초, 30%).' } });

// ───────── 도깨비: 살림. 첫눈이 내리고, 눈송이가 닿는 아군마다 상처가 메워진다 ─────────
K.hero('dokkaebi', { arch: 'heal', c: ['#e8f0ff', '#1a2030', '#ffffff'],
  base: { name: '첫눈 오는 날', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.45, 1.05],
    eff: [{ t: 'heal', m: 0.6, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'heal', m: 0.9, b: 1 }, { t: 'buff', s: 'shd', m: 0.5, dur: 10, b: 1 }],
    desc: '하늘을 올려다보자 하얀 첫눈이 내린다. 눈송이가 아군 어깨에 내려앉을 때마다 상처가 메워진다 (두 번, 점점 크게, 마공의 150%). 나쁜 상태를 풀고, 눈이 그친 뒤 아군 둘레에 얇은 눈꽃 막이 남는다 (마공의 50%).' },
  aw: { name: '모든 날이 좋았다', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.45, 0.95, 1.45],
    eff: [{ t: 'heal', m: 0.5, b: 0 }, { t: 'cleanse', b: 0 }, { t: 'heal', m: 0.65, b: 1 }, { t: 'heal', m: 0.85, b: 2 }, { t: 'buff', s: 'shd', m: 0.7, dur: 12, b: 2 }, { t: 'gauge', v: 25, b: 2 }],
    desc: '첫눈이 함박눈이 되고 하얀 꽃잎이 함께 흩날린다. 세 번에 나눠 마공의 200%만큼 메우고 나쁜 상태를 푼다. 눈이 그치면 맑은 햇빛과 함께 마공의 70%만큼 보호막, 게이지 +25.' } });

// ───────── 손오공: 군단. 털을 한 줌 불면 털 한 올마다 원숭이 한 마리 ─────────
K.pet('wk_monkey', { name: '털 원숭이', base: 'm_sword', sprite: 'sk2_wk_monkey', rise: 'wk_poof', hp: 0.5, over: { mv: 4 }, c: ['#ffc040', '#4a2a06', '#fff0c0'] });
K.state('wk_swing', { every: 1,
  end: function (sim, v, st, why) { if (why !== 'time' || v.dead || K.pets(sim, v, 'wk_monkey').length < 3) return; sim.emit({ t: 'sk2State', id: v.id, s: 'wk_whirl', on: 1, dur: 0.7, sk: st.sid }); K.sub(sim, v, st.sid, v, { r: 2, eff: [{ t: 'dmg', m: 0.5, type: 'magic', stat: 'mix' }], push: 1 }); } });
K.state('wk_whirl', { k: 'wk_staff' });
K.hero('sunwukong', { arch: 'legion', c: ['#ffc040', '#4a1a06', '#fff0c0'],
  base: { name: '분신술 여의봉', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', beats: [0.5],
    eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'mix', b: 0 }, { t: 'knock', n: 1, b: 0 }, { t: 'wPet', pet: 'wk_monkey', n: 5, dur: 12, k: 0.5, ka: 0.65, kh: 0.35, kd: 0.6, cap: 8, b: 0 }],
    desc: '여의봉을 크게 한 바퀴 휘둘러 둘레 모든 적에게 기공 220%, 밀어낸다. 털을 한 줌 뽑아 "후" 불면 털이 흩날리며 작은 원숭이 다섯이 되어 12초 동안 우르르 달려든다.' },
  aw: { name: '칠십이 변화', tg: 'self', area: 'adj', side: 'enemy', fx: 'fist', beats: [0.6],
    eff: [{ t: 'dmg', m: 3.61, type: 'magic', stat: 'mix', b: 0 }, { t: 'knock', n: 2, b: 0 }, { t: 'wPet', pet: 'wk_monkey', n: 8, dur: 14, k: 0.5, ka: 0.85, kh: 0.35, kd: 0.6, cap: 8, b: 0 },
      { t: 'wState', s: 'wk_swing', dur: 13.8, to: 'self', b: 0 }],
    desc: '여의봉 기공 360%, 2칸 밀어낸다. 털을 두 줌 불어 원숭이 여덟이 14초 동안 싸운다. 끝날 때 원숭이가 셋 이상 남아 있으면 모두 여의봉을 들고 함께 휘둘러 둘레 2칸에 50%.' } });

// ───────── 무사시: 표식. 두 칼로 그은 자국이 십자로 겹치면, 늦게 크게 터진다 ─────────
K.state('musashi_x', { every: 0.5, k: 'ms_cross',
  end: function (sim, v, st, why) { if (why === 'dead' || v.dead) return; var by = sim.byId[st.by]; if (!by || by.dead) return; sim.emit({ t: 'sk2State', id: v.id, s: 'musashi_pop', on: 1, dur: 2, sk: st.sid }); K.sub(sim, by, st.sid, v, { r: 0, eff: st.e.pop }); } });
K.state('musashi_pop', { k: 'ms_ink' });
K.hero('musashi', { arch: 'mark', c: ['#1a1a1a', '#000000', '#f4ecd8'],
  base: { name: '이도류 오륜', tg: 'enemy', rng: [1, 2], fx: 'slash', ic: 'mark', beats: [0.2, 0.42],
    eff: [{ t: 'dmg', m: 1.3, b: 0 }, { t: 'dmg', m: 1.3, b: 1 }, { t: 'wState', s: 'musashi_x', dur: 1, half: 0, pop: [{ t: 'dmg', m: 1.77 }, { t: 'status', s: 'mark', dur: 10, p: 25 }], b: 1 }],
    desc: '두 칼을 엇갈려 들고 2칸 안의 적 하나를 오른칼로 한 번, 왼칼로 한 번 긋는다 (모두 250%). 두 칼 자국이 십자로 겹쳐 남고, 1초 뒤 겹친 자리에서 먹빛 자국이 크게 터진다 (170%). 표식 (받는 피해 +25%, 10초).' },
  aw: { name: '이천일류 공의 칼', tg: 'enemy', rng: [1, 2], fx: 'slash', ic: 'mark', beats: [0.2, 0.42],
    eff: [{ t: 'dmg', m: 1.49, b: 0 }, { t: 'dmg', m: 1.49, b: 1 }, { t: 'wState', s: 'musashi_x', dur: 1, half: 0, pop: [{ t: 'dmg', m: 2.18 }, { t: 'status', s: 'mark', dur: 12, p: 30 }], b: 1 },
      { t: 'buff', s: 'ctr', p: 100, dur: 10, to: 'self', b: 1 }],
    desc: '두 칼로 동시에 그어 (모두 290%) 십자 자국이 먹 동그라미와 함께 터진다 (210%). 표식 (+30%). 10초 동안 붙어 때린 적에게 새 자국을 그어 100%로 되친다.' } });

// ───────── 가프: 연사. 대포알을 맨손으로 던지고, 마지막은 사랑의 주먹 ─────────
K.hero('nupi', { arch: 'barrage', c: ['#c8a060', '#1a2a4a', '#fff0d0'],
  base: { name: '사랑의 주먹', tg: 'multi', area: 'single', n: 5, fx: 'fist', ic: 'gust', beats: [0.35, 1.0],
    eff: [{ t: 'dmg', m: 1.49, b: 0 }, { t: 'dmg', m: 1.49, to: 'foe', r: 2, b: 1 }, { t: 'knock', n: 2, to: 'foe', r: 2, b: 1 }],
    desc: '쌓아 둔 대포알을 맨손으로 집어 적 다섯에게 하나씩 던진다 (150%). 이어 가까운 적들에게 주먹을 내리꽂아 둘레 2칸에 150%, 두 칸 밀어낸다. 맞으면 정신이 번쩍 든다.' },
  aw: { name: '갤럭시 임팩트', tg: 'multi', area: 'single', n: 4, fx: 'fist', ic: 'gust', beats: [0.3, 0.55, 1.0, 1.35],
    eff: [{ t: 'dmg', m: 0.92, b: 0 }, { t: 'dmg', m: 0.92, b: 1 }, { t: 'dmg', m: 1.13, to: 'foe', r: 2, b: 2 }, { t: 'dmg', m: 1.54, to: 'foe', r: 2, b: 3 }, { t: 'knock', n: 2, to: 'foe', r: 2, b: 3 },
      { t: 'status', s: 'slow', dur: 6, to: 'foe', r: 2, b: 3 }],
    desc: '대포알 여덟 발을 쉴 새 없이 던진다 (같은 적에게 겹칠 수 있다, 모두 170%). 마지막에 주먹을 두 번 내리꽂아 둘레 2칸에 모두 250%. 첫 주먹이 힘을 한 점에 모으고 다음 한 방에 땅이 갈라진다. 두 칸 밀어내고 6초 둔화.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line;
  // 털 원숭이: 금빛 털 뭉치 같은 작은 원숭이, 긴 꼬리, 반짝이는 눈
  A.add('sk2_wk_monkey', { g: 'pet', rim: '#ffe080', glow: function (g) { A.halo(g, 32, 44, 18, '#ffc040', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { A.curve(g, 22, 58, 32, 52, 42, 58, '#ffc040', 1.4); return; }
    var s = step === 1 ? -1.6 : step === 2 ? 1.6 : 0, at = pose === 'atk', hop = step === 1 ? -2 : 0;
    A.lean(g, pose, 0.2, function () {
      A.curve(g, 40, 48 + hop, 54, 46, 50, 30, '#d89a2a', 2.2);      // 긴 꼬리
      P(g, cap(26, 50 + hop, 24 - s, 58, 2.4), '#d89a2a', 0.6, 0.4); P(g, cap(36, 50 + hop, 38 + s, 58, 2.4), '#d89a2a', 0.6, 0.4);
      P(g, B([22, 46 + hop, 26, 38 + hop, 32, 36 + hop, 38, 38 + hop, 42, 46 + hop, 32, 52 + hop]), '#ffc040', 0.8, 0.7);      // 털 뭉치 몸
      P(g, B([24, 32 + hop, 28, 24 + hop, 36, 24 + hop, 40, 32 + hop, 32, 38 + hop]), '#ffc040', 0.8, 0.7);
      dot(g, 23, 28 + hop, 2.4, '#d89a2a'); dot(g, 41, 28 + hop, 2.4, '#d89a2a');      // 귀
      P(g, B([27, 31 + hop, 32, 28 + hop, 37, 31 + hop, 32, 35 + hop]), '#ffe8c0', 0, 0.3, 0); dot(g, 30, 30 + hop, 1, '#2a1a06'); dot(g, 34, 30 + hop, 1, '#2a1a06'); dot(g, 30.4, 29.6 + hop, 0.4, '#ffffff');
      P(g, cap(40, 42 + hop, at ? 52 : 46, at ? 38 : 46, 2), '#d89a2a', 0.6, 0.4);
      if (at) line(g, [50, 44, 60, 30], '#c84a1a', 1.8);      // 작은 막대
    });
  } });
})();

// ═════════ 장면 ═════════
if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2;
var bake = K.w3.bake, put = K.w3.put;      // 셋째 몫이 함께 쓰는 손 (sk2_3a): 무거운 그림을 한 번 구워 두고 찍는다
function tx(t) { return t * 16 + 8; }
function ell(g, x, y, rx, ry, r, a0, a1) { g.ellipse(x, y, rx > 0.01 ? rx : 0.01, ry > 0.01 ? ry : 0.01, r, a0, a1); }      // 반지름이 0 아래로 내려가도 그리기가 멈추지 않게
function fade(f, a, b) { return f < a ? f / a : f > 1 - b ? (1 - f) / b : 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function blob(g, x, y, rx, ry, col, al, wob, t, n) {
  n = n || 18; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (var i = 0; i <= n; i++) { var an = i / n * PI * 2, k = 1 + (wob || 0) * sin(an * 5 + t * 3); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rx * (k > 0.05 ? k : 0.05), y + sin(an) * ry * (k > 0.05 ? k : 0.05)); }
  g.fill();
}
function moon(g, x, y, r, a, sw, w, col, al) {
  var n = 16, i, an; g.globalAlpha = al; g.fillStyle = col; g.beginPath();
  for (i = 0; i <= n; i++) { an = a - sw / 2 + sw * i / n; g[i ? 'lineTo' : 'moveTo'](x + cos(an) * r, y + sin(an) * r); }
  for (i = n; i >= 0; i--) { an = a - sw / 2 + sw * i / n; var rr = r - w * sin(PI * i / n); g.lineTo(x + cos(an) * rr, y + sin(an) * rr); }
  g.fill();
}
function tag(g, x, y, r, col, a) { g.save(); g.translate(x, y); g.rotate(r); g.globalAlpha = a; g.fillStyle = col; g.fillRect(-3, -5, 6, 10); g.fillStyle = '#e8243a'; g.fillRect(-2, -3, 4, 1); g.fillRect(-2, 0, 4, 1); g.restore(); }      // 글자 없는 부적

// ── 덕춘 (8.9.34 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 가슴 앞에 모은 작은 두 손에서 따뜻한 빛이 번지고, 부적이 한 장씩 날아가 아군의 가슴께에 붙어 금빛 막이 된다 (아군마다 박자가 다르다).
//   가장 다친 아군 앞에는 부적 석 장이 병풍처럼 선다. 회복 박자마다 붙은 부적이 빛나며 빛가루가 오르고, 끝나면 부적이 빛가루로 흩어진다. 각성은 발밑을 돌던 부적 고리가 날아올라 빛의 비로 내린다.
//   머리 위에는 아무것도 띄우지 않는다 (기술 이름표의 자리다). 박자와 숫자는 그대로 ──
var QD = (DS.sk2w || {}).b, FD = U.follow;
var DC = { y: '#ffe08a', c: '#fffbe6', o: '#e0b450', r: '#d8243a', rd: '#8a1a24', k: '#3a2a1a', s: '#ffdcb8' };
function dcSlip(g, w, h, lit) {      // 부적 한 장: 먹선 · 종이빛 · 그늘진 오른쪽 · 밝은 왼쪽 모서리, 위아래의 붉은 띠와 흘러내리는 붉은 물결 셋 (글자는 없다)
  var i; g.fillStyle = DC.k; g.fillRect(-w / 2 - 1.2, -h - 1.2, w + 2.4, h + 2.4); g.fillStyle = '#ffe9a0'; g.fillRect(-w / 2, -h, w, h); g.fillStyle = DC.o; g.fillRect(w / 2 - w * 0.22, -h, w * 0.22, h); g.fillStyle = '#fff8d8'; g.fillRect(-w / 2, -h, 1, h);
  g.fillStyle = DC.r; g.fillRect(-w / 2 + 1.2, -h + 1.6, w - 2.4, 1.5); g.fillRect(-w / 2 + 1.2, -3.2, w - 2.4, 1.5);
  g.strokeStyle = DC.rd; g.lineWidth = 0.8; g.lineCap = 'round'; for (i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * w * 0.25, -h * 0.78); g.bezierCurveTo(i * w * 0.25 + w * 0.12, -h * 0.62, i * w * 0.25 - w * 0.12, -h * 0.44, i * w * 0.25, -h * 0.26); g.stroke(); }
  if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, lit) * 0.55; g.fillStyle = DC.y; g.fillRect(-w / 2, -h, w, h); g.restore(); }
}
// 가슴 앞에 모은 두 손과 그 사이의 빛: 몸 앞에서 작게. 발밑에 따뜻한 고리가 박자마다 퍼진다
X.kind('e3dc_pray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, tm = V.calmN ? 0 : time, a = fade(f, 0.1, 0.25), cl = X.ease(u01(t / 0.25)), hx = x + p.s * 8, hy = y - 6, i, k;
  g.save(); g.globalAlpha *= a;
  G.glow(g, hx, hy, 13, DC.y, 0.55); G.glow(g, hx, hy, 6, DC.c, 0.8);
  if (!V.lite) { g.save(); g.translate(hx, hy); g.rotate(tm * 0.5); G.lines(g, 0, 0, 8, 17, 10, 4, DC.c, 0.4); g.restore(); G.embers(g, x, y + 4, 34, 40, tm * 1.1, 9, DC.y, 7, 0.9); }
  [-1, 1].forEach(function (s) { g.save(); g.translate(hx + s * (0.4 + 3.4 * (1 - cl)), hy); g.rotate(s * 0.28 * (1 - cl)); g.scale(s * 0.62, 0.62); g.fillStyle = DC.k; g.beginPath(); g.moveTo(-0.6, -6.6); g.quadraticCurveTo(3.8, -5.4, 3.6, 0.6); g.lineTo(3.2, 5.4); g.lineTo(-0.6, 5.4); g.closePath(); g.fill(); g.fillStyle = s > 0 ? '#f0c8a0' : DC.s; g.beginPath(); g.moveTo(0, -5.4); g.quadraticCurveTo(2.8, -4.4, 2.6, 0.4); g.lineTo(2.3, 4.4); g.lineTo(0, 4.4); g.closePath(); g.fill(); g.fillStyle = DC.k; g.fillRect(-0.5, -5.4, 0.9, 9.8); g.fillStyle = '#c89870'; g.fillRect(0.8, -1.4, 1.6, 0.6); g.fillRect(0.8, 0.8, 1.5, 0.6); g.restore(); });      // 작은 두 손 (맞닿은 금과 손가락 마디. 손목 아래는 그리지 않는다)
  for (i = 0; i < p.B.length; i++) { k = (t - p.B[i]) / 0.6; if (k > 0 && k < 1) G.ring(g, x, y + 6, 8 + 70 * out(k), i === p.B.length - 1 ? DC.c : DC.y, (1 - k) * (1 - k) * 0.8, { w: 2.4 * (1 - k) + 0.8, sq: 0.6 }); }
  g.restore();
} });
// 발밑의 따뜻한 자리 (바닥)
X.kind('dc_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || typeof document === 'undefined' || p.a.cut) return; var t = f * p.dur, k = out(u01(t / 0.5)), a = u01(t * 6) * u01((p.dur - t) / 0.9), R = 24 + 60 * k, gr, i, tw;
  g.save(); g.globalAlpha *= a; gr = g.createRadialGradient(x, y + 5, 0, x, y + 5, R); gr.addColorStop(0, '#ffe08a50'); gr.addColorStop(0.65, '#ffe08a28'); gr.addColorStop(1, '#ffe08a00'); g.fillStyle = gr; g.fillRect(x - R, y + 5 - R, R * 2, R * 2);
  G.ring(g, x, y + 5, R * 0.9, DC.y, 0.45 * (1 - 0.6 * k), { w: 1.3, sq: 0.6 });
  if (!V.lite && t > 0.5) for (i = 0; i < 7; i++) { tw = sin(PI * ((t * 0.8 + hs(i, 7)) % 1)); G.flare(g, x + (hs(i, 9) - 0.5) * R * 1.5, y + 5 + (hs(i, 11) - 0.5) * R * 0.8, 4 * tw, DC.c, tw, 0); }
  g.restore();
} });
// 아군마다 한 장 (한 조각이 모두 그린다): 덕춘에게서 포물선으로 날아가 가슴께에 붙고, 붙는 순간 금빛 막이 몸을 감싼다. 회복 박자마다 빛나며 빛가루가 오르고, 끝나면 빛가루로 흩어진다
X.kind('e3dc_slips', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cut) return;
  var t = f * p.dur, now = V.gclk, Q = p.Q, end = p.dur - 0.9, j, w, px, py, lag, fly, q, k, e, pulse, i, A, out2, sx = x + p.s * 6, sy = y - 9;
  for (j = 0; j < Q.length; j++) {
    w = V.vu[Q[j][2]]; if (!w || w.gone || (w.u && w.u.dead)) continue; px = w.x * 16 + 8 + (j % 2 ? 4 : -4); py = w.y * 16 + 2; lag = p.t0 + 0.05 * j; fly = 0.26; q = (t - lag) / fly; if (q <= 0) continue;
    if (q < 1) { k = q * q * (3 - 2 * q); g.save(); g.translate(sx + (px - sx) * k, sy + (py - sy) * k - sin(PI * q) * 20); g.rotate(q * 7 + j); g.scale(0.55, 0.55); dcSlip(g, 9, 19, 0); g.restore(); G.streak(g, sx + (px - sx) * Math.max(0, k - 0.25), sy + (py - sy) * Math.max(0, k - 0.25) - sin(PI * Math.max(0, q - 0.2)) * 20, sx + (px - sx) * k, sy + (py - sy) * k - sin(PI * q) * 20, 1.4, DC.y, 0.7); continue; }
    e = t - lag - fly; out2 = u01((t - end) / 0.5); pulse = 0; for (i = 1; i < a.at.length; i++) if (a.at[i] != null) pulse = Math.max(pulse, 1 - u01((now - a.at[i] - 0.04 * j) / 0.45));
    if (e < 0.5) { k = e / 0.5; G.ring(g, px, py + 6, 4 + 14 * out(k), DC.y, (1 - k) * (1 - k), { w: 2.4 * (1 - k) + 0.6 }); if (k < 0.4) G.flare(g, px, py, 9 * (1 - k / 0.4), DC.c, 1 - k / 0.4, j); }      // 붙는 순간
    k = out(u01(e * 2.6)); g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha * (1 - out2); g.lineCap = 'round';      // 몸을 감싸는 금빛 막
    [[DC.o, 3.2, 0.26], [DC.y, 1.3, 0.8], [DC.c, 0.5, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = A * L[2] * (0.55 + 0.45 * Math.max(pulse, 1 - u01(e / 0.6))); g.beginPath(); g.ellipse(w.x * 16 + 8, py - 3, 10, 13, 0, -PI / 2 - PI * k, -PI / 2 + PI * k); g.stroke(); }); g.restore();
    if (out2 < 1) { g.save(); g.globalAlpha *= 1 - out2; g.translate(px, py + 3 - 6 * out2); g.rotate((j % 2 ? 0.14 : -0.14)); g.scale(0.46 + 0.1 * pulse, 0.46 + 0.1 * pulse); dcSlip(g, 9, 19, pulse * 0.8); g.restore(); }
    if (pulse > 0) { G.pool(g, w.x * 16 + 8, py + 6, 13, DC.y, 0.5 * pulse); if (!V.lite) for (i = 0; i < 4; i++) { k = (1 - pulse + i / 4) % 1; G.glow(g, w.x * 16 + 8 + (i - 1.5) * 4, py + 4 - 20 * k, 1.8, DC.c, sin(PI * k)); } }
    if (out2 > 0 && out2 < 1 && !V.lite) G.sparks(g, px, py - 4, out2, j + 3, DC.c, { n: 6, r: 14, up: 1.4, grav: -8, len: 3, w: 0.9 });      // 부적이 빛가루로 흩어진다
  }
} });
// 가장 다친 아군 앞의 병풍: 부적 석 장이 하나씩 펴져 서고, 그 사이로 금빛 막이 비친다. 오래 남아 가끔 반짝인다
X.kind('e3dc_ward', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G || p.a.cut) return; var q = FD(V, p), el = f * p.dur - p.w, a = u01(el / 0.12) * u01((p.dur - p.w - el) / 0.4), calm = u01((el - 0.9) * 2), t = V.calmN ? 0 : el, s = 1 - 0.3 * calm, i, u, bx, by, tw; if (el < 0) return;
  g.save(); g.globalAlpha *= a;
  G.pool(g, q[0], q[1] + 6, 17, DC.y, 0.4); G.ring(g, q[0], q[1] + 6, 15, DC.y, 0.5, { w: 1.2 });
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = DC.y; g.lineWidth = 1.4; g.globalAlpha *= 0.5 + 0.2 * sin(t * 3); g.beginPath(); g.ellipse(q[0] + p.s * 4, q[1] - 3, 15, 17, 0, p.s > 0 ? -1.1 : PI - 1.1, p.s > 0 ? 1.1 : PI + 1.1); g.stroke(); g.restore();      // 막는 쪽으로 선 금빛 호
  for (i = 0; i < 3; i++) { u = G.back(u01(el * 5 - i * 0.6)); bx = q[0] + p.s * (11 + i * 5 * s - 4 * (1 - s)); by = q[1] + 9 + i * 3 * s + 1 * sin(t * 2.4 + i); tw = Math.max(0, sin(t * 1.7 + i * 2.1) - 0.8) * 5;
    g.save(); g.translate(bx, by); g.rotate(p.s * (i - 1) * 0.12); g.scale(s * 0.56, s * 0.56 * u); g.globalAlpha *= 0.96 - 0.25 * calm; dcSlip(g, 11, 24, Math.max(tw, 1 - u01((el - i * 0.12) / 0.25))); g.restore();
    if (el - i * 0.12 > 0 && el - i * 0.12 < 0.25) G.flare(g, bx, by - 7, 7 * (1 - (el - i * 0.12) / 0.25), DC.c, 1, i); }
  g.restore();
} });
// 각성: 발밑을 도는 부적 여덟 장이 날아올라 빛의 비가 된다. 박자마다 한 차례씩 금빛 빗줄기가 내리고, 닿은 자리에 작은 고리가 인다
X.kind('e3dc_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cut) return; var el = f * p.dur, t = V.calmN ? 0 : el, al = u01(el * 6), n = 8, up = X.ease(u01((el - p.B[1] + 0.3) / 0.45)), i, z, b, k, px, py, m = V.lite ? 8 : 14;
  if (up < 1) for (i = 0; i < n; i++) { z = i / n * PI * 2 + t * 1.6; if (sin(z) < -0.2 && up < 0.2) g.globalAlpha = 0.6; g.save(); g.globalAlpha *= al * (1 - u01((up - 0.7) * 3.3)) * (sin(z) < 0 ? 0.7 : 1); g.translate(x + cos(z) * 34 * (1 - 0.4 * up), y + 8 + sin(z) * 19 * (1 - 0.4 * up) - 110 * up * up); g.rotate(0.12 * sin(z)); g.scale(0.34 + 0.2 * Math.abs(sin(z)), 0.44); dcSlip(g, 12, 24, up); g.restore(); g.globalAlpha = 1; }
  for (b = 1; b < p.B.length; b++) { k = (el - p.B[b] + 0.28) / 0.5; if (k <= 0 || k >= 1) continue;      // 한 차례의 빗줄기
    for (i = 0; i < m; i++) { px = x + (hs(i + b * 7, 7) - 0.5) * 140; py = y - 90 + Math.pow(u01(k * 1.25 - hs(i + b * 3, 5) * 0.2), 1.4) * 104; if (py < y + 10) G.streak(g, px + 2, py - (b === p.B.length - 1 ? 18 : 12), px, py, 1.1, i % 3 ? DC.y : DC.c, 0.85); else { var e = u01((k * 1.25 - hs(i + b * 3, 5) * 0.2 - 1) * 4); if (e < 1) G.ring(g, px, y + 12 + (hs(i, 9) - 0.5) * 30, 2 + 7 * e, DC.y, (1 - e) * 0.7, { w: 1 }); } } }
} });
// 끝: 아군마다 금빛 막이 둥글게 닫힌다 (아래 테와 위로 모이는 세 가닥 빛, 꼭대기의 반짝임). 차례로 조금씩 늦게 닫히고, 빛가루가 오래 떠오른다
X.kind('e3dc_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, tm = V.calmN ? 0 : time, j, w, px, py, e, k, i, an, fo; if (!G || (p.a && p.a.cancel)) return;
  for (j = 0; j < Q.length; j++) { w = Q[j][2] != null && V.vu ? V.vu[Q[j][2]] : null; px = (w ? w.x : Q[j][0]) * 16 + 8; py = (w ? w.y : Q[j][1]) * 16 + 8; e = u01((t - j * 0.07) / 0.45); if (e <= 0) continue; k = K.G.back(e); fo = u01((p.dur - t) / 0.7);
    G.ring(g, px, py + 5, 13 * k, DC.y, 0.8 * fo, { w: 1.4 }); G.pool(g, px, py + 4, 18, DC.y, 0.45 * fo);
    for (i = 0; i < 3; i++) { an = i * 2.09 + tm * 0.8; G.streak(g, px + cos(an) * 13 * k, py + 5 + sin(an) * 6 * k, px, py - 24 * k, 1, DC.c, 0.7 * fo); }
    G.flare(g, px, py - 24 * k, 4 + 6 * (1 - e), DC.c, fo, tm * 2); if (e < 1) G.ring(g, px, py + 5, 6 + 26 * e, DC.c, (1 - e) * 0.8, { w: 1.2 });
    if (!V.lite) G.embers(g, px, py + 6, 22, 34, tm * 1.1, j + 3, DC.y, 5, fo); }
} });
// 저승 명부의 긴 두루마리: 덕춘의 손에서 풀려 나와 아군 둘레를 크게 한 바퀴 감싸 돈다. 종이에는 붉은 줄과 먹빛 글줄 자국뿐 (글자는 없다). 끝나면 빛으로 풀어진다
X.kind('e3dc_scroll', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, rot = V.calmN ? 0.6 : t * 0.9, open = out(u01(t / 0.55)), end = u01((t - (p.dur - 0.7)) / 0.7), n = V.lite ? 22 : 36, rx = p.rx, ry = p.ry, h = 13, i, pass, z, z1, px, py, qx, qy, bk, lit, k, m;
  g.save(); g.globalAlpha *= u01(t * 8) * (1 - end);
  for (pass = 0; pass < 2; pass++) for (i = 0; i < n; i++) {      // 뒤쪽 절반을 먼저, 앞쪽 절반을 나중에
    if (i / n > open) break; z = rot + p.s * i / n * PI * 2; z1 = z + p.s * PI * 2 / n; bk = sin(z + p.s * PI / n) < 0; if (bk !== !pass) continue;
    px = x + cos(z) * rx; py = y - 4 + sin(z) * ry; qx = x + cos(z1) * rx; qy = y - 4 + sin(z1) * ry; k = bk ? 0.55 : 1; m = 2.2 * sin(z * 3 + t * 3);
    g.globalAlpha = u01(t * 8) * (1 - end) * k;
    g.fillStyle = DC.k; g.beginPath(); g.moveTo(px, py - h - 1.2 + m); g.lineTo(qx, qy - h - 1.2 + m); g.lineTo(qx, qy + 1.2 + m); g.lineTo(px, py + 1.2 + m); g.fill();
    g.fillStyle = bk ? '#d8c07a' : (i % 2 ? '#ffe9a0' : '#fff2bc'); g.beginPath(); g.moveTo(px, py - h + m); g.lineTo(qx, qy - h + m); g.lineTo(qx, qy + m); g.lineTo(px, py + m); g.fill();
    g.strokeStyle = DC.r; g.lineWidth = 1; g.beginPath(); g.moveTo(px, py - h + 2 + m); g.lineTo(qx, qy - h + 2 + m); g.moveTo(px, py - 2 + m); g.lineTo(qx, qy - 2 + m); g.stroke();
    if (i % 2 === 0) { g.strokeStyle = bk ? '#8a7a4a' : DC.k; g.lineWidth = 1.1; g.globalAlpha *= 0.75; g.beginPath(); g.moveTo((px + qx) / 2, (py + qy) / 2 - h + 4 + m); g.lineTo((px + qx) / 2, (py + qy) / 2 - h + 4 + m + 2.4 + 4 * hs(i, 3)); g.moveTo((px + qx) / 2, (py + qy) / 2 - 3.4 + m); g.lineTo((px + qx) / 2, (py + qy) / 2 - 3.4 + m - 1.6 - 2 * hs(i, 5)); g.stroke(); }      // 글줄 자국
    lit = 0; for (k = 0; k < p.a.at.length; k++) if (p.a.at[k] != null) lit = Math.max(lit, 1 - u01((V.gclk - p.a.at[k] - i / n * 0.35) / 0.3));
    if (lit > 0 && !bk) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = lit * 0.6 * (1 - end); g.fillStyle = DC.y; g.beginPath(); g.moveTo(px, py - h + m); g.lineTo(qx, qy - h + m); g.lineTo(qx, qy + m); g.lineTo(px, py + m); g.fill(); g.restore(); }
  }
  g.restore();
  if (open < 1) { z = rot + p.s * open * PI * 2; G.flare(g, x + cos(z) * rx, y - 10 + sin(z) * ry, 9, DC.c, 1, t * 6); }      // 풀려 나가는 끝
  if (end > 0 && !V.lite) for (i = 0; i < 12; i++) { z = rot + i / 12 * PI * 2; G.glow(g, x + cos(z) * rx, y - 8 + sin(z) * ry - 26 * end, 3.4 * (1 - end) + 0.6, i % 2 ? DC.c : DC.y, 1 - end); }
} });
// 땅에 남는 빛의 글줄 (바닥): 두루마리가 돈 자리 아래로 금빛 짧은 줄이 세 겹 둥글게 새겨지고, 회복 박자마다 밝아진다. 끝난 뒤에도 남았다 천천히 꺼진다
X.kind('e3dc_lines', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, a = u01((p.dur - t) / 1.1), pulse = 0, i, j, n, R, z, on, k;
  for (k = 0; k < p.a.at.length; k++) if (p.a.at[k] != null) pulse = Math.max(pulse, 1 - u01((V.gclk - p.a.at[k]) / 0.5));
  g.save(); g.translate(x, y + 5); g.scale(1, p.ry / p.rx); g.lineCap = 'round';
  G.soft(g, 0, 0, p.rx * 1.2, '#2a1c0c', 0.36 * a, 1);      // 글줄이 놓인 자리의 옅은 그늘
  for (j = 0; j < 3; j++) { R = p.rx * (0.62 + 0.2 * j); n = 16 + 6 * j;
    for (i = 0; i < n; i++) { on = u01(t * 2.6 - j * 0.25 - i / n * 0.8); if (on <= 0) continue; z = i / n * PI * 2 + j * 0.3; k = (hs(i + j * 31, 7) > 0.25 ? 0.6 : 0.25) * PI * 2 / n;
      g.strokeStyle = '#4a2e0a'; g.globalAlpha = a * on * 0.85; g.lineWidth = 4.4; g.beginPath(); g.arc(0, 0, R, z, z + k); g.stroke();
      g.strokeStyle = i % 5 ? DC.y : DC.c; g.globalAlpha = a * on * (0.85 + 0.15 * pulse); g.lineWidth = 2.2; g.beginPath(); g.arc(0, 0, R, z, z + k); g.stroke(); } }
  g.strokeStyle = DC.r; g.globalAlpha = a * 0.6 * u01(t * 2); g.lineWidth = 1.2; g.beginPath(); g.arc(0, 0, p.rx * 1.12, 0, PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, p.rx * 0.5, 0, PI * 2); g.stroke();
  g.restore();
} });
// 등 뒤에 서는 커다란 금빛 저울 (한 번씩 구워 둔다): 기둥, 가로대, 접시
function dcPost() {
  return bake('dc_post', 90, 128, 45, 122, function (q) { var gr = q.createLinearGradient(-8, 0, 8, 0), i; gr.addColorStop(0, '#8a5a14'); gr.addColorStop(0.4, '#fff0b4'); gr.addColorStop(0.6, '#e8b848'); gr.addColorStop(1, '#6a3e0a'); q.strokeStyle = '#2a1606'; q.lineWidth = 1.6; function sh(f) { q.fillStyle = gr; q.beginPath(); f(); q.closePath(); q.fill(); q.stroke(); } sh(function () { q.moveTo(-34, 0); q.quadraticCurveTo(-32, -9, -18, -10); q.quadraticCurveTo(-8, -12, -6, -20); q.lineTo(6, -20); q.quadraticCurveTo(8, -12, 18, -10); q.quadraticCurveTo(32, -9, 34, 0); }); sh(function () { q.moveTo(-4, -20); q.lineTo(-3, -98); q.lineTo(3, -98); q.lineTo(4, -20); }); [-34, -60, -84].forEach(function (Y) { sh(function () { q.ellipse(0, Y, 7.4, 4, 0, 0, PI * 2); }); }); q.fillStyle = '#ffe8a0'; for (i = 0; i < 8; i++) { var a = i / 8 * PI * 2; q.beginPath(); q.moveTo(cos(a - 0.22) * 7, -106 + sin(a - 0.22) * 7); q.lineTo(cos(a) * 14, -106 + sin(a) * 14); q.lineTo(cos(a + 0.22) * 7, -106 + sin(a + 0.22) * 7); q.fill(); q.stroke(); } sh(function () { q.arc(0, -106, 8, 0, PI * 2); }); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(-2.4, -108.6, 2.2, 0, PI * 2); q.fill(); });
}
function dcBeam() {
  return bake('dc_beam', 150, 26, 75, 13, function (q) { var s, gr = q.createLinearGradient(0, -6, 0, 6); gr.addColorStop(0, '#fff4c4'); gr.addColorStop(0.5, '#e0a83a'); gr.addColorStop(1, '#7a4a10'); q.fillStyle = gr; q.strokeStyle = '#2a1606'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(0, -6); q.quadraticCurveTo(34, -1, 64, -7); q.quadraticCurveTo(72, -5, 70, 2); q.quadraticCurveTo(64, 7, 60, 1); q.quadraticCurveTo(34, 5, 0, 5); q.quadraticCurveTo(-34, 5, -60, 1); q.quadraticCurveTo(-64, 7, -70, 2); q.quadraticCurveTo(-72, -5, -64, -7); q.quadraticCurveTo(-34, -1, 0, -6); q.closePath(); q.fill(); q.stroke(); });
}
function dcPan(k) {      // 접시 하나 (매단 고리가 원점). 0: 빛나는 마음, 1: 검은 죄의 추
  return bake('dc_pan' + k, 66, 62, 33, 4, function (q) { var i, gr; q.strokeStyle = '#2a1606'; q.lineWidth = 2; [-26, 0, 26].forEach(function (X) { q.beginPath(); q.moveTo(0, 0); q.lineTo(X, 38); q.stroke(); }); q.strokeStyle = '#ffe08a'; q.lineWidth = 1; [-26, 0, 26].forEach(function (X) { q.beginPath(); q.moveTo(0, 0); q.lineTo(X, 38); q.stroke(); }); if (!k) { q.shadowColor = '#ff8ac0'; q.shadowBlur = 9; gr = q.createRadialGradient(-4, 22, 2, 0, 26, 18); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#ffb0d0'); gr.addColorStop(1, '#f0508a'); q.fillStyle = gr; q.beginPath(); q.moveTo(0, 39); q.bezierCurveTo(-24, 22, -14, 8, 0, 19); q.bezierCurveTo(14, 8, 24, 22, 0, 39); q.fill(); q.shadowBlur = 0; } else { q.fillStyle = '#16121e'; q.beginPath(); q.moveTo(-13, 39); q.lineTo(-9, 20); q.lineTo(9, 20); q.lineTo(13, 39); q.closePath(); q.fill(); q.strokeStyle = '#6a5a8a'; q.stroke(); q.fillStyle = '#16121e'; q.beginPath(); q.arc(0, 17, 4.6, 0, PI * 2); q.fill(); q.stroke(); } gr = q.createLinearGradient(0, 36, 0, 54); gr.addColorStop(0, '#fff0b4'); gr.addColorStop(1, '#8a5614'); q.fillStyle = gr; q.strokeStyle = '#2a1606'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(-30, 37); q.quadraticCurveTo(0, 42, 30, 37); q.quadraticCurveTo(22, 54, 0, 54); q.quadraticCurveTo(-22, 54, -30, 37); q.closePath(); q.fill(); q.stroke(); });
}
X.kind('e3dc_scale', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 죄의 추 쪽으로 기울었던 저울이 빌 때마다 마음 쪽으로 기운다. 마지막에 마음이 빛난다
  var G = K.G; if (!G || p.a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.34)), al = u01((p.dur - t) / 0.8), e = V.calmN ? 1 : G.back(u01((t - p.go) / 0.5)), m = u01((t - 0.3) / Math.max(0.2, p.go - 0.3)), an = 0.3 - 0.2 * m - 0.42 * e + 0.02 * sin(tm * 2.4), s; y -= 10; G.soft(g, x, y, 70, '#1a1206', 0.55 * al, 0.32); G.glow(g, x, y - 62, 120, '#ffd870', (0.4 + 0.4 * e) * al * k); g.save(); g.translate(x, y); g.scale(k * 0.84, k * 0.88); put(g, dcPost(), 0, 0, 1, 1, al); for (s = -1; s <= 1; s += 2) { var px = s * 64 * cos(an), py = -96 + s * 64 * sin(an); put(g, dcPan(s < 0 ? 0 : 1), px, py, 1, 1, al); if (s < 0 && e > 0) { G.glow(g, px, py + 26, 42 * e, '#ffb0d8', 0.9 * al); G.flare(g, px, py + 20, 20 * e * (0.8 + 0.2 * sin(tm * 6)), '#ffffff', al * 0.9, tm * 0.4); } } g.save(); g.translate(0, -96); g.rotate(an); put(g, dcBeam(), 0, 0, 1, 1, al); g.restore(); g.restore();
  var q = (t - p.go) / 0.7; if (q > 0 && q < 1 && !V.calmN) { G.ring(g, x, y - 100, 20 + 90 * G.out(q), '#fff0b0', (1 - q) * (1 - q), { w: 6 * (1 - q) + 1, sq: 0.9 }); G.sparks(g, x, y - 96, 100, q, 16, '#ffe08a', 4); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('dukchun', big)], B = S.beats, n = B.length;
  K.reg('dukchun', big, { motion: big ? '부적 고리를 돌리고 빛의 비를 내리기' : '두 손 모아 빌고 부적 막으로 대신 맞기',
    cast: function (c) { var a = c.dc = { at: [] }, s = c.dx < 0 ? -1 : 1, Q = [], w = null, wr = 2;
      con(c); c.dim(B[n - 1] + 0.7).castPose(DC.y).sfx('chant'); K.G.buzz(c, [12, 40, 12]);
      c.fx('dc_floor', { x: c.ux, y: c.uy, a: a, dur: B[n - 1] + 1.8 }); c.fx('e3dc_pray', { x: c.ux, y: c.uy, a: a, s: s, B: B, dur: B[n - 1] + 0.5 });
      c.fx('e3dc_scale', { x: c.ux, y: c.uy, a: a, go: B[n - 1], dur: B[n - 1] + 3 });
      c.fx('e3dc_lines', { x: c.ux, y: c.uy, a: a, rx: big ? 64 : 56, ry: big ? 36 : 32, dur: B[n - 1] + 3.0 }); c.fx('e3dc_scroll', { x: c.ux, y: c.uy, a: a, s: s, rx: big ? 64 : 56, ry: big ? 36 : 32, dur: B[n - 1] + (big ? 1.5 : 1.8) });
      if (big) c.fx('e3dc_rain', { x: c.ux, y: c.uy, a: a, B: B, dur: B[n - 1] + 0.6 });
      c.who(true, function (x, y, k, u) { Q.push([x, y, u.id]); if (u.id === c.u.id) return; var r = u.hp / u.mhp; if (r < wr) { wr = r; w = [x, y, u.id]; } }, 10);
      if (Q.length) c.fx('e3dc_slips', { x: c.ux, y: c.uy, a: a, Q: Q, s: s, t0: B[0] - 0.26, dur: B[n - 1] + 1.6 });
      if (w) { var id = w[2], e = null, ed = 1e9, k; for (k in c.V.vu) { var o = c.V.vu[k], d; if (!o.u || o.u.dead || o.u.side === c.u.side || o.u.side === 'neutral') continue; d = Math.abs(o.x - w[0]) + Math.abs(o.y - w[1]); if (d < ed) { ed = d; e = o; } } c.fx('e3dc_ward', { x: w[0], y: w[1], tid: id, lx: w[0], ly: w[1], a: a, s: e && e.x < w[0] ? -1 : 1, w: B[0], dur: big ? 8 : 6 }); } },
    cancel: function (c) { if (c.dc) c.dc.cancel = c.dc.cut = true; },
    beat: function (c, i, L) { var a = c.dc || (c.dc = { at: [] }); a.at[i] = c.V.gclk;
      c.who(true, function (x, y) { c.burst(x, y - 0.5, [DC.y, '#f4f0e0'], c.lite ? 1 : 2, { spd: 14, up: 30, life: 0.5 }); }, 10); c.sfx(i ? 'heal' : 'ward');
      c.light(c.ux, c.uy, 40, DC.y, 0.5, 0.45).shake(i ? 0.04 : 0.1); K.G.buzz(c, L ? [30, 40, 60] : 20);
      if (L) { var Q = []; c.who(true, function (x, y, k, u) { Q.push([x, y, u.id]); }, 10); if (Q.length) c.fx('e3dc_fin', { x: c.ux, y: c.uy, a: a, Q: Q, dur: 2.0 }); c.flash(DC.c, 0.06).shake(0.14).sfx('holy'); } } });
});

// ── 강림 (8.9.31 다듬기 · 붓은 K.G): 붉은 밧줄이 포물선으로 날아가 올가미가 조여 들고, 명부를 펴 「하나. 둘. 셋.」 부를 때마다 붉은 울림이 번진다.
//   셋째에 밧줄이 팽팽해지며 끌려온다 (각성은 저승 문이 잠깐 열렸다 쾅 닫힌다). 박자와 숫자는 그대로, 그림만 바꿨다 ──
var GR = { r: '#e8243a', d: '#7a0c1a', h: '#ff8a96', k: '#140a0a', p: '#f4e8d8', pd: '#c8b89c' };
function grRope(g, pts, w, a) {      // 밧줄 한 가닥: 먹선 · 붉은 몸 · 밝은 결
  var i, A = g.globalAlpha; g.lineCap = 'round'; g.lineJoin = 'round';
  [[GR.k, w + 1.6, 1], [GR.r, w, 1], [GR.h, w * 0.35, 0.8]].forEach(function (L, j) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = A * a * L[2]; if (j === 2) g.setLineDash([1.6, 2.4]); g.beginPath(); for (i = 0; i < pts.length; i++) g[i ? 'lineTo' : 'moveTo'](pts[i][0], pts[i][1]); g.stroke(); if (j === 2) g.setLineDash([]); });
  g.globalAlpha = A;
}
function grTag(g, x, y, r, a, s) {      // 글자 없는 부적: 종이 · 그늘 · 붉은 테와 두 줄
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s || 1, s || 1); g.globalAlpha *= a; g.fillStyle = GR.k; g.fillRect(-3.8, -6.4, 7.6, 12.8); g.fillStyle = GR.p; g.fillRect(-3, -5.6, 6, 11.2); g.fillStyle = GR.pd; g.fillRect(1.2, -5.6, 1.8, 11.2);
  g.fillStyle = GR.r; g.fillRect(-3, -5.6, 6, 1.1); g.fillRect(-1.8, -2.6, 3.6, 0.9); g.fillRect(-1.8, 0.2, 3.6, 0.9); g.restore();
}
X.kind('gr_throw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, x1 = tx(p.x1), y1 = tx(p.y1), q = out(u01(f / 0.45)), a = f < 0.75 ? 1 : (1 - f) / 0.25, P = [], i, k, hx, hy; if (!G) return;
  for (i = 0; i <= 14; i++) { k = q * i / 14; P.push([x + 6 + (x1 - x - 6) * k + sin(k * 16 + f * 20) * 2.4 * (1 - q * 0.6), y - 12 + (y1 - y + 6) * k - sin(k * PI) * 22]); }
  g.save(); g.globalAlpha *= a; grRope(g, P, 1.8, 1); hx = P[14][0]; hy = P[14][1];
  G.glow(g, hx, hy, 7, GR.r, 0.8); if (f < 0.45) G.flare(g, hx, hy, 7, GR.p, 1, f * 9);
  if (f >= 0.45 && f < 0.75) { k = (f - 0.45) / 0.3; G.hit(g, x1, y1, 18, k, GR.r, 3); }
  g.restore();
} });
// 묶인 자리 (바닥): 검붉게 가라앉은 땅 위로 밧줄 올가미가 부를 때마다 한 단씩 조여 든다. 셋째 부름 뒤에 풀려 사라진다
X.kind('gr_zone', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = p.track; if (!G || a.cancel || typeof document === 'undefined') return;
  var t = f * p.dur, now = V.gclk, al = u01(t * 8) * u01((p.dur - t) / 0.5), R0 = 2.5 * 16, n = a.n, age = n ? now - a.at[n - 1] : 0, R = R0 * (1 - 0.16 * Math.max(0, n - 1) - 0.16 * (n ? K.G.out(age / 0.2) : 0)) * out(u01(t / 0.2)), P = [], i, an, gr;
  g.save(); g.globalAlpha *= al; gr = g.createRadialGradient(x, y + 4, 0, x, y + 4, R0 * 1.15); gr.addColorStop(0, '#140a0ab4'); gr.addColorStop(0.6, '#2a0810a0'); gr.addColorStop(1, '#2a081000');
  g.fillStyle = gr; g.fillRect(x - R0 * 1.15, y + 4 - R0 * 1.15, R0 * 2.3, R0 * 2.3);
  G.glow(g, x, y + 4, R * 0.9, GR.r, 0.18 + 0.3 * (n ? 1 - u01(age / 0.4) : 0), 0.8);
  for (i = 0; i <= 28; i++) { an = i / 28 * PI * 2; P.push([x + cos(an) * R, y + 4 + sin(an) * R * 0.8 + sin(an * 7 + t * 3) * 0.8]); }
  grRope(g, P, 1.7, 1);
  if (n && age < 0.35) G.ring(g, x, y + 4, R * (1.25 - 0.25 * age / 0.35), GR.h, 1 - age / 0.35, { w: 1.4, sq: 0.8 });
  g.restore();
} });
// 몸을 감은 밧줄 (상태 조각): 세 겹으로 감겨 점점 조여 들고, 부를 때마다 부적이 한 장씩 붙는다
X.kind('gr_rope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = f < 0.9 ? 1 : (1 - f) / 0.1, tight = 1 - f * 0.45, t = f * p.dur, jolt = Math.max(0, 1 - Math.abs(t - 0.6) * 6), i, j, P, an, calls; if (!G) return;
  g.save(); g.globalAlpha *= a; G.glow(g, x, y - 8, 12, GR.r, 0.3 + 0.4 * jolt);
  for (i = 0; i < 3; i++) { P = []; for (j = 0; j <= 12; j++) { an = j / 12 * PI * 2; P.push([x + cos(an) * (8.4 * tight + jolt), y - 3 - i * 5 + sin(an) * 2.8 * tight + cos(an) * 0.8]); } grRope(g, P, 1.3, 1); }
  calls = Math.min(2, (t > 0.05 ? 1 : 0) + (t > 0.62 ? 1 : 0));
  for (i = 0; i < calls; i++) grTag(g, x - 6 + i * 12, y - 22 + sin(t * 6 + i) * 0.8, (i - 0.5) * 0.3 + sin(t * 5 + i * 2) * 0.08, G.back(u01((t - (i ? 0.62 : 0.05)) / 0.16)), 0.8);
  g.restore();
} });
// 셋째 부름에 터지는 자리 (상태 조각): 붉은 섬광과 끊어진 밧줄 토막, 흩어지는 부적
X.kind('gr_call', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, e = u01(f / 0.7), i, an; if (!G) return;
  G.hit(g, x, y - 6, 20, e, GR.r, 5); G.ring(g, x, y + 5, 6 + 22 * out(e), GR.h, (1 - e) * (1 - e), { w: 2.2 });
  if (!V.lite) { G.debris(g, x, y - 2, e, 7, GR.r, { n: 6, r: 24, h: 16, s: 2.2, dark: GR.k }); G.sparks(g, x, y - 6, e, 9, GR.p, { n: 8, r: 26, up: 0.5, len: 5 }); }
  for (i = 0; i < 2; i++) { an = -PI / 2 + (i ? 0.9 : -0.9); grTag(g, x + cos(an) * 22 * out(e), y - 16 + sin(an) * 16 * out(e) + 14 * e * e, e * 5 * (i ? 1 : -1), 1 - e, 1); }
} });
// 이름을 부르는 울림: 쓰는 이에게서 겨눈 쪽으로 퍼지는 붉은 호 셋
X.kind('gr_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, k, A; if (!G) return;
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';
  for (i = 0; i < 3; i++) { k = u01(f * 1.5 - i * 0.16); if (k <= 0 || k >= 1) continue; [[GR.r, 3.4, 0.3], [GR.h, 1.4, 0.9], ['#ffffff', 0.5, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = A * L[2] * (1 - k); g.beginPath(); g.arc(x, y - 10, 10 + p.len * k, p.a - 0.5, p.a + 0.5); g.stroke(); }); }
  g.restore();
} });
// 셋째 부름의 끌어당김: 묶인 적마다 밧줄이 팽팽하게 당겨진다. 각성은 가운데에 저승 문이 서서 열렸다가 쾅 닫힌다
X.kind('gr_pull', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, a = u01(t * 10) * u01((p.dur - t) / 0.25), op = p.big ? (t < 0.4 ? out(t / 0.18) : 1 - u01((t - 0.4) / 0.08)) : 0, shut = p.big ? u01((t - 0.48) / 0.5) : 0, j, px, py, w = 15, h = 44, gx = x, gy = y + 6, gr; if (!G) return;
  g.save(); g.globalAlpha *= a;
  if (p.big) {
    G.shadow(g, gx, gy, 18, 0.4); G.glow(g, gx, gy - h / 2, 40, GR.r, 0.4 * op);
    g.fillStyle = GR.k; g.fillRect(gx - w - 3, gy - h - 3, w * 2 + 6, h + 3); g.fillStyle = GR.d; g.fillRect(gx - w - 1.6, gy - h - 1.6, w * 2 + 3.2, h + 1.6); g.fillStyle = GR.r; g.fillRect(gx - w - 1.6, gy - h - 1.6, w * 2 + 3.2, 1.4);      // 문틀
    if (typeof document !== 'undefined') { gr = g.createLinearGradient(0, gy - h, 0, gy); gr.addColorStop(0, '#050204'); gr.addColorStop(1, '#5a0c18'); g.fillStyle = gr; g.fillRect(gx - w, gy - h, w * 2, h); }
    G.glow(g, gx, gy - 6, 16, GR.r, 0.7 * op, 0.6);
    [-1, 1].forEach(function (s) { var dw = w * (1 - op * 0.8); g.fillStyle = GR.k; g.fillRect(s < 0 ? gx - w : gx + w - dw, gy - h, dw, h); g.fillStyle = '#3a1418'; g.fillRect((s < 0 ? gx - w : gx + w - dw) + 0.8, gy - h + 0.8, Math.max(0, dw - 1.6), h - 1.6); g.fillStyle = GR.d; if (dw > 5) { g.fillRect((s < 0 ? gx - w : gx + w - dw) + 2, gy - h + 5, dw - 4, 14); g.fillRect((s < 0 ? gx - w : gx + w - dw) + 2, gy - h + 24, dw - 4, 14); } });      // 두 문짝
    if (shut > 0 && shut < 1) { G.ring(g, gx, gy, 10 + 50 * out(shut), GR.h, (1 - shut) * (1 - shut), { w: 4 * (1 - shut) + 1, sq: 0.7 }); if (!V.lite) { G.dust(g, gx - 14, gy + 4, shut, 3, 0.4); G.dust(g, gx + 14, gy + 4, shut, 5, 0.4); G.sparks(g, gx, gy - h / 2, shut, 3, GR.h, { n: 10, r: 34, up: 0.5, len: 6 }); } }
  }
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 2; if (p.big) { if (op > 0.05) grRope(g, [[gx, gy - 14], [(gx + px) / 2, (gy - 14 + py) / 2 + 3 * (1 - op)], [px, py]], 1.2, op); } else grRope(g, [[tx(p.ux), tx(p.uy) - 10], [(tx(p.ux) + px) / 2, (tx(p.uy) - 10 + py) / 2 + 6 * (1 - out(t / 0.12))], [px, py]], 1.3, 1 - u01((t - 0.25) / 0.2)); }
  g.restore();
} });
// 저승의 문 (한 번 구워 둔다 · 문지방 가운데가 원점): 검은 기와지붕, 붉은 기둥, 쇠못 박힌 문틀. 문짝은 따로 그려 열린다
function grGate() {
  return bake('gr_gate', 210, 190, 105, 180, function (q) { var i, gr, s; q.shadowColor = '#ff2a3a'; q.shadowBlur = 14; q.fillStyle = '#1a0608'; q.fillRect(-66, -112, 132, 114); q.shadowBlur = 0; q.fillStyle = '#3a3436'; q.fillRect(-76, -6, 152, 9); q.fillStyle = '#6a6064'; q.fillRect(-76, -6, 152, 2.4); for (s = -1; s <= 1; s += 2) { gr = q.createLinearGradient(s * 60 - 8, 0, s * 60 + 8, 0); gr.addColorStop(0, '#e8444a'); gr.addColorStop(0.4, '#b01e28'); gr.addColorStop(1, '#4a0a10'); q.fillStyle = '#16060a'; q.fillRect(s * 60 - 9, -112, 18, 108); q.fillStyle = gr; q.fillRect(s * 60 - 7.6, -112, 15.2, 108); q.fillStyle = '#2a2024'; q.fillRect(s * 60 - 10, -14, 20, 9); q.fillStyle = '#e8b84a'; q.fillRect(s * 60 - 8, -92, 16, 2.6); q.fillRect(s * 60 - 8, -22, 16, 2.6); }
    q.fillStyle = '#16060a'; q.fillRect(-72, -116, 144, 17); q.fillStyle = '#8a1620'; q.fillRect(-70, -114, 140, 13); for (i = -6; i <= 6; i++) { q.fillStyle = i % 2 ? '#3aa088' : '#e8b84a'; q.beginPath(); q.arc(i * 10.6, -107.5, 3.4, 0, PI * 2); q.fill(); q.fillStyle = '#fff0c0'; q.beginPath(); q.arc(i * 10.6, -107.5, 1.2, 0, PI * 2); q.fill(); }
    function roof(m) { q.beginPath(); q.moveTo(-100 - m, -126 - m); q.quadraticCurveTo(-72, -122, -56, -150 - m); q.quadraticCurveTo(0, -158 - m, 56, -150 - m); q.quadraticCurveTo(72, -122, 100 + m, -126 - m); q.quadraticCurveTo(92, -112 + m, 78, -112 + m); q.quadraticCurveTo(0, -120 + m, -78, -112 + m); q.quadraticCurveTo(-92, -112 + m, -100 - m, -126 - m); q.closePath(); } q.fillStyle = '#0a0406'; roof(1.8); q.fill(); gr = q.createLinearGradient(0, -156, 0, -112); gr.addColorStop(0, '#5a565e'); gr.addColorStop(1, '#1e1a20'); q.fillStyle = gr; roof(0); q.fill(); q.save(); roof(0); q.clip(); for (i = -13; i <= 13; i++) { q.strokeStyle = '#0e0a0e'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(i * 4.3, -158); q.quadraticCurveTo(i * 5.4, -134, i * 7.6, -110); q.stroke(); q.strokeStyle = '#86828c'; q.lineWidth = 1; q.beginPath(); q.moveTo(i * 4.3 - 1.4, -158); q.quadraticCurveTo(i * 5.4 - 1.5, -134, i * 7.6 - 1.7, -110); q.stroke(); } q.restore(); q.fillStyle = '#0a0406'; q.fillRect(-60, -159, 120, 9); q.fillStyle = '#726e78'; q.fillRect(-58, -157.5, 116, 4); for (s = -1; s <= 1; s += 2) { q.fillStyle = '#0a0406'; q.beginPath(); q.moveTo(s * 52, -152); q.quadraticCurveTo(s * 66, -156, s * 64, -172); q.quadraticCurveTo(s * 54, -168, s * 48, -158); q.fill(); } });
}
function grDoor() {
  return bake('gr_door', 56, 104, 2, 100, function (q) { var i, j, gr = q.createLinearGradient(0, 0, 52, 0); gr.addColorStop(0, '#5a1018'); gr.addColorStop(0.5, '#8a1a24'); gr.addColorStop(1, '#3e0a10'); q.fillStyle = '#12040a'; q.fillRect(0, -99, 53, 97); q.fillStyle = gr; q.fillRect(1.4, -97.6, 50, 94); q.strokeStyle = '#2a060a'; q.lineWidth = 1.2; for (i = 1; i < 4; i++) { q.beginPath(); q.moveTo(i * 13, -97); q.lineTo(i * 13, -4); q.stroke(); } for (i = 0; i < 4; i++) for (j = 0; j < 5; j++) { q.fillStyle = '#1a0a08'; q.beginPath(); q.arc(7 + i * 12.6, -86 + j * 18, 3.2, 0, PI * 2); q.fill(); q.fillStyle = '#d8a040'; q.beginPath(); q.arc(6.6 + i * 12.6, -86.6 + j * 18, 2.1, 0, PI * 2); q.fill(); } q.strokeStyle = '#e8b84a'; q.lineWidth = 2; q.beginPath(); q.arc(43, -46, 5, 0, PI * 2); q.stroke(); });
}
function grSeal(R) {      // 땅의 부적 진: 땋은 붉은 밧줄 두 둘레와 그 사이에 둘러 놓인 글자 없는 부적
  return bake('gr_seal' + R, R * 2.5, R * 1.7, R * 1.25, R * 0.85, function (q) { var i, a, k; q.scale(1, 0.62); var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.15); gr.addColorStop(0, '#5a0a12d0'); gr.addColorStop(0.7, '#200408e0'); gr.addColorStop(1, '#20040800'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.15, 0, PI * 2); q.fill(); [R, R * 0.58].forEach(function (r, m) { var n = m ? 44 : 76; for (i = 0; i < n; i++) { a = i / n * PI * 2; q.save(); q.translate(cos(a) * r, sin(a) * r); q.rotate(a + PI / 2 + 0.6); q.fillStyle = '#2a0408'; q.beginPath(); q.ellipse(0, 0, 5.6, 3, 0, 0, PI * 2); q.fill(); q.fillStyle = i % 2 ? '#e83a44' : '#b81e2a'; q.beginPath(); q.ellipse(0, -0.3, 4.6, 2.1, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ff9a90'; q.fillRect(-2.6, -1.4, 4, 0.8); q.restore(); } }); for (i = 0; i < 12; i++) { a = i / 12 * PI * 2 + 0.13; q.save(); q.translate(cos(a) * R * 0.79, sin(a) * R * 0.79); q.rotate(a + PI / 2); q.fillStyle = '#2a0a06'; q.fillRect(-6.2, -11, 12.4, 22); q.fillStyle = '#f2d890'; q.fillRect(-5, -9.8, 10, 19.6); q.strokeStyle = '#c81e28'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(0, -7.5); q.bezierCurveTo(-6, -3, 6, -1, 0, 2.4); q.bezierCurveTo(-4, 5, 3, 6, 0, 8); q.stroke(); q.beginPath(); q.arc(0, -4, 2.4, 0, PI * 2); q.stroke(); q.restore(); } });
}
X.kind('e3gr_gate', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.track.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.35)), i, a, e, sc = p.big ? 0.84 : 0.76, rise, gy = y - R * 0.5, op, dn, q; y += 6;
  G.soft(g, x, y, R * 1.6, '#10030a', 0.55 * al, 0.62); g.save(); g.translate(x, y); g.scale(1, 0.62); g.rotate(tm * 0.12); g.scale(1, 1 / 0.62); put(g, grSeal(R), 0, 0, k, k, al); g.restore(); G.glow(g, x, y, R * 1.1, GR.r, al * (0.2 + 0.1 * sin(tm * 5)), 0.62);
  if (V.calmN) return; dn = G.io(u01((t - 2.1) / 0.45)); rise = G.back(u01((t - 0.02) / 0.26)) * (1 - dn); if (rise > 0.02) { op = G.io(u01((t - 0.26) / 0.24)) * (1 - G.io(u01((t - 1.65) / 0.16))); g.save(); g.beginPath(); g.rect(x - 200, gy - 300, 400, 303); g.clip(); g.translate(x, gy + 168 * sc * (1 - rise)); g.scale(sc, sc); G.glow(g, 0, -60, 120, '#ff2a3a', 0.45 * rise, 1); put(g, grGate(), 0, 0, 1, 1, 1);      // 등 뒤에서 솟는 저승의 문
    g.save(); g.beginPath(); g.rect(-52, -99, 104, 94); g.clip(); var gr = g.createRadialGradient(0, -46, 2, 0, -46, 66); gr.addColorStop(0, '#fff0d8'); gr.addColorStop(0.3, '#ff5a4a'); gr.addColorStop(1, '#3a0410'); g.fillStyle = gr; g.globalAlpha *= 1; g.fillRect(-52, -99, 104, 94); for (i = 0; i < 9; i++) { q = (tm * 1.6 + hs(i, 2)) % 1; a = hs(i, 3) * PI * 2; G.streak(g, cos(a) * 80 * (1 - q), -46 + sin(a) * 70 * (1 - q), cos(a) * 50 * (1 - q), -46 + sin(a) * 44 * (1 - q), 2.2, '#ffd0b0', op * sin(PI * q)); } g.restore(); for (i = -1; i <= 1; i += 2) { g.save(); g.translate(i * 52, -3); g.transform(-i * (1 - 0.8 * op), 0.0, 0, 1, 0, 0); g.transform(1, 0.16 * op, 0, 1, 0, 0); put(g, grDoor(), 0, 0, 1, 1, 1); g.restore(); } g.restore();
    if (op > 0) for (i = 0; i < 7; i++) { a = i / 7 * PI + 0.2; e = op * (0.85 + 0.15 * sin(tm * 20 + i)); var X1 = x + cos(a) * R * 0.95, Y1 = y + sin(a) * R * 0.5, X0 = x + (i - 3) * 5 * sc, Y0 = gy - 42 * sc; g.save(); g.lineCap = 'round'; for (var j = 0; j < 3; j++) { g.strokeStyle = ['#2a0408', '#d82a36', '#ff9a90'][j]; g.lineWidth = [5, 3.2, 1][j]; if (j === 2) g.setLineDash([4, 5]); g.globalAlpha = op * (j === 2 ? 0.9 : 1); g.lineDashOffset = -tm * 60; g.beginPath(); g.moveTo(X0, Y0); g.quadraticCurveTo((X0 + X1) / 2, (Y0 + Y1) / 2 - 16 * e, X1, Y1); g.stroke(); } g.restore(); } }      // 문에서 뻗은 밧줄이 팽팽히 당긴다
  if (t < 0.6) { e = t / 0.6; G.ring(g, x, y, 14 + 112 * G.out(e), GR.r, (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.62 }); } if (!V.lite) { G.embers(g, x, y, R * 2, 120, tm, 6, '#ff6a5a', 13, al); if (t < 1.0) G.debris(g, x, gy, u01(t), 4, '#5a4a4c', { n: 10, r: 90, h: 60, s: 4, dark: '#140a0c' }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('gangrim', big)], B = S.beats, POP = B[0] + 1.2;
  K.reg('gangrim', big, { motion: big ? '이름을 세 번 불러 저승 문으로 끌어오기' : '붉은 밧줄로 묶고 이름을 세 번 부르기',
    cast: function (c) {
      con(c); var a = c.gr = { n: 0, at: [] }; c.dim(POP + 0.9).sfx('chant'); K.G.buzz(c, 16);
      c.fx('gr_throw', { x: c.ux, y: c.uy, x1: c.cx, y1: c.cy, dur: B[0] + 0.3 }); c.fx('book', { x: c.ux, y: c.uy, hgt: 14, c: GR.k, dur: POP + 0.7 });
      c.fx('gr_zone', { x: c.cx, y: c.cy, track: a, d: B[0] - 0.12, dur: POP - B[0] + 0.55 });
    },
    cancel: function (c) { if (c.gr) c.gr.cancel = true; },
    beat: function (c, i) {
      var a = c.gr || (c.gr = { n: 0, at: [] }), Q = [], s = c.dx < 0 ? -1 : 1, ux = c.ux, uy = c.uy, cx = c.cx, cy = c.cy, id = c.u.id, len = c.dist * 16;
      function call(c2, k) { a.n = k + 1; a.at[k] = c2.V.gclk; c2.fx('gr_wave', { x: ux, y: uy, a: Math.atan2(cy - uy, cx - ux), len: Math.max(30, len), dur: 0.55 }); c2.fx('sk2_say', { x: ux, y: uy, tid: id, lx: ux, ly: uy, T: ['하나.', '둘.', '셋.'][k], s: s, c: [GR.k, '#ffffff', k === 2 ? GR.r : GR.k], big: k === 2, dur: 0.5 }); K.G.buzz(c2, k === 2 ? [70, 40, 120] : 26); }
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y, [GR.r, GR.p], c.lite ? 1 : 3, { spd: 30, up: 20, life: 0.4 }); }, 8);
      c.sfx(i ? 'curse' : 'hook').shake(i ? 0.12 : 0.1).light(cx, cy, 36, GR.r, 0.5, 0.3); call(c, i);
      if (!i) c.at(1.2, function (c2) {      // 셋째 부름: 묶인 적이 끌려온다
        if (a.cancel) return; call(c2, 2); c2.fx('e3gr_gate', { x: cx, y: cy, track: a, R: big ? 74 : 62, big: big, dur: 4.5 }); c2.fx('gr_pull', { x: cx, y: cy, ux: ux, uy: uy, Q: Q, big: false, dur: 0.5 });      // 각성의 작은 문은 등 뒤의 큰 문(e3gr_gate)으로 바꿨다
        c2.boom('quakeHit').shake(big ? 0.34 : 0.26).stop(0.05).flash(GR.h, 0.06); if (big) c2.at(0.46, function (c3) { c3.boom('slam').shake(0.3); K.G.buzz(c3, 60); });
      });
    } });
});

// ── 해원맥 (8.9.34 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 머리 위에서 돌던 큰 칼이 날아가 적을 먹빛 칼바람에 가둔다. 회오리가 쓸 때마다 먹빛 초승달에 얼음빛 날이 선다.
//   마지막에 칼을 세워 들었다가 내리꽂는다 (각성은 붉은 패가 섞여 돈다). 점 그림이던 칼 · 바람 · 패를 붓의 결로 다시 그렸다 (조각 이름과 칸은 그대로: t_sk2ember 가 본다). 박자와 숫자는 그대로 ──
(function () {
var ink = '#100e21', ink2 = '#2c2a48', ice = '#bdeeff', white = '#fffde9', red = '#ff344a', gold = '#ffbd55';
function hwSword(g, G, x, y, ang, len, big, glint) { G.blade(g, x, y, ang, len, len * 0.085, big ? '#c8b0b8' : '#b8cce0', { hilt: '#3a1420', guard: gold, glint: glint }); }      // 큰 칼 한 자루 (등 · 날 · 빛나는 날끝 · 금빛 코등이)
function hwTag(g, x, y, rot, a) { g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.fillStyle = ink; g.fillRect(-3.6, -6.6, 7.2, 13.2); g.fillStyle = '#ac122e'; g.fillRect(-2.8, -5.8, 5.6, 11.6); g.fillStyle = red; g.fillRect(-2.8, -5.8, 2.4, 11.6); g.fillStyle = gold; g.fillRect(-2.8, -5.8, 5.6, 1.6); g.restore(); }      // 붉은 패: 글자 없이 금빛 머리띠만
function hwBand(g, P, w, col, a) { var i, n = P.length - 1, k, dx, dy, L; g.globalAlpha = a; g.fillStyle = col; g.beginPath(); for (i = 0; i <= n; i++) { k = w * sin(PI * i / n); dx = P[Math.min(n, i + 1)][0] - P[Math.max(0, i - 1)][0]; dy = P[Math.min(n, i + 1)][1] - P[Math.max(0, i - 1)][1]; L = sqrt(dx * dx + dy * dy) || 1; P[i][2] = -dy / L * k; P[i][3] = dx / L * k; g[i ? 'lineTo' : 'moveTo'](P[i][0] + P[i][2], P[i][1] + P[i][3]); } for (i = n; i >= 0; i--) g.lineTo(P[i][0] - P[i][2], P[i][1] - P[i][3]); g.closePath(); g.fill(); }      // 가운데가 굵고 끝이 가는 띠
// 칼바람 회오리: 먹빛 띠가 층층이 돌고 띠마다 얼음빛 날이 선다. 위로 갈수록 넓고, 끝 박자 앞에서 조여 든다. 바닥에는 검은 그늘과 얼음빛 테
X.kind('hw_vortex', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G; if (a.cut || V.sim.result || !G) return;
  var q = FD(V, p), low = DS.ultMotion.compact(V), t = V.calmN ? 0.36 : p.t, open = V.calmN ? 1 : out(t / a.first), shut = V.calmN ? 0 : u01((p.t - a.last + 0.21) * 5);
  var r = a.r * (0.57 + 0.43 * out(t / (a.last - 0.16))) * (1 - shut * 0.62), H = (a.big ? 65 : 54) * (0.55 + 0.45 * open) * (1 - 0.45 * shut), alpha = fade(f, 0.12, 0.18), x = q[0], y = q[1] + 7, m = low ? 4 : 7, i, j, v, w, b, P, yy, A;
  g.save(); A = g.globalAlpha * alpha;
  G.soft(g, x, y, r * 1.25, '#05040c', 0.6 * alpha, 0.5); G.ring(g, x, y, r * 1.02, a.big ? red : ice, 0.45 * alpha, { w: 1.2, sq: 0.36 });
  for (i = 0; i < m; i++) {
    v = (i + 0.5) / m; yy = y - H * v + 2 * sin(i * 2 - t * 9); w = r * (0.44 + 0.56 * v); P = [];
    for (j = 0; j <= 12; j++) { b = t * (10 - i * 0.5) + i * 1.9 + j / 12 * 4.1; P.push([x + cos(b) * w, yy + sin(b) * w * 0.32]); }
    hwBand(g, P, 5.2, ink, A * 0.78); hwBand(g, P.map(function (q2) { return [q2[0], q2[1] - 1]; }), 3, ink2, A * 0.8);
    g.save(); g.globalCompositeOperation = 'lighter'; hwBand(g, P.map(function (q2) { return [q2[0], q2[1] - 2.4]; }), 0.9, a.big && i % 2 ? red : ice, A * 0.85); g.restore();      // 띠 위에 서는 날
  }
  g.globalAlpha = A;
  if (!low) for (i = 0; i < 10; i++) { v = (t * 0.84 + i * 0.618) % 1; b = t * 11 + i * 2.4; G.streak(g, x + cos(b - 0.3) * r * (0.65 + v * 0.58), y - H * v + sin(b - 0.3) * 6, x + cos(b) * r * (0.65 + v * 0.58), y - H * v + sin(b) * 6, 0.9, i % 3 ? ice : a.big ? gold : white, sin(PI * v) * alpha); }      // 바람에 실린 빛살
  if (a.big) for (i = 0; i < (low ? 3 : 6); i++) { b = t * 7.5 + i * 2.4; v = (i + 0.5) / (low ? 3 : 6); hwTag(g, x + cos(b) * r * (0.58 + 0.57 * v), y - H * v + sin(b) * 7, cos(b) * 0.65 - 0.37, alpha * (0.82 + sin(b) * 0.18)); }
  g.restore();
} });
// 첫 박자엔 머리 위에서 돌며 날아가는 칼, 가운데 박자엔 번갈아 쓰는 먹빛 초승달 (얼음빛 날)
X.kind('hw_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G; if (a.cut || V.sim.result || !G) return;
  var q = FD(V, p), calm = V.calmN, u = calm ? 0.56 : f, s = a.side, k, x, y, cx, cy, R, d, ang;
  if (p.pre) {
    k = calm ? 0 : u * u * (3 - u * 2); x = tx(p.ux); y = tx(p.uy) - 21; cx = x + (q[0] - x) * k; cy = y + (q[1] - 4 - y) * k - 8 * sin(PI * u);
    g.save(); g.globalAlpha *= fade(f, 0.22, 0.2); ang = -1.65 * s + (calm ? 0 : u * 13 * s);
    G.streak(g, x + (q[0] - x) * Math.max(0, k - 0.3), y + (q[1] - 4 - y) * Math.max(0, k - 0.3), cx, cy, 3.4, ice, 0.7); G.glow(g, cx, cy, 16, ice, 0.45);
    if (!calm) G.slash(g, cx, cy, ang, 15, 0.3, white, { arc: 2.4, w: 0.22, dir: s, tail: 0.2 });
    hwSword(g, G, cx - cos(ang) * 14, cy - sin(ang) * 14, ang, 24, a.big, 0.8); g.restore();
  } else {
    x = q[0]; y = q[1] - 6; R = a.r * (0.95 + 0.25 * out(u * 2)); d = s * (p.i % 2 ? -1 : 1); ang = p.i * 2.2;
    g.save(); g.globalAlpha *= 1 - f * f; moon(g, x, y, R, ang + d * 1.6 * out(u * 1.6) - d * 0.8, 3.0, R * 0.34, ink, g.globalAlpha * 0.8); g.restore();      // 먹빛 초승달
    G.slash(g, x, y, ang, R * 1.04, f, a.big && p.i % 2 ? red : ice, { arc: 3.4, w: 0.16, dir: d, sq: 0.8, stay: 0.45 }); G.slash(g, x, y, ang + PI, R * 0.78, f, white, { arc: 2.8, w: 0.12, dir: d, sq: 0.8, stay: 0.45 });
    if (!V.lite) G.sparks(g, x, y, f, p.i + 3, white, { n: 6, r: R, up: 0.3, len: 5, w: 1 });
  }
} });
// 끝 박자 앞: 회오리 위로 큰 칼을 세워 들고 빛이 모인다. 끝 박자: 곧게 내리꽂혀 땅에 박힌 채 떨다가 옅어진다
X.kind('hw_blade', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G; if (a.cut || V.sim.result || (!p.fin && a.done) || !G) return;
  var q = FD(V, p), calm = V.calmN, x = q[0], y = q[1] + 8, len = a.big ? 46 : 40, col = a.big ? red : ice, d, al, i, an, k;
  if (!p.fin) {
    d = calm ? 0.66 : G.io(f); al = u01(f * 4); g.save(); g.globalAlpha *= al;
    G.glow(g, x, y - 58 - 10 * d, 18 + 8 * d, col, 0.45); if (!V.lite) for (i = 0; i < 8; i++) { an = hs(i, 3) * PI * 2; k = (f * (1.5 + hs(i, 5)) + hs(i, 7)) % 1; G.streak(g, x + cos(an) * (40 - 26 * k), y - 62 + sin(an) * (30 - 20 * k), x + cos(an) * (32 - 26 * k), y - 62 + sin(an) * (24 - 20 * k), 0.9, i % 2 ? col : white, 0.8 * sin(PI * k)); }
    hwSword(g, G, x - a.side * 4, y - 92 - 10 * d, PI / 2 + a.side * 0.12 * (1 - d), len, a.big, d); g.restore(); return;      // 칼끝이 아래를 본다
  }
  d = calm ? 1 : out(u01(f / 0.12)); al = u01((1 - f) * 2.4); g.save(); g.globalAlpha *= al;
  hwSword(g, G, x + (calm ? 0 : sin(f * 60) * 1.2 * (1 - f)), y - 100 + 62 * d, PI / 2, len, a.big, 1 - f); G.glow(g, x, y - 4, 14, col, 0.6 * (1 - f)); g.restore();
} });
// 끝내기: 위에서 아래로 긋는 흰 줄과 퍼지는 고리, 튀는 돌과 불티. 그을린 땅의 금이 빛나다 식는다
X.kind('hw_end', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, e = u01(t / 0.5), big = p.a.big, R = p.a.r, top = Math.max(90, y - V.cam.y + 10), col = big ? red : ice;
  if (t < 0.3) { G.streak(g, x - 3, y - top, x, y + 2, 2.4 * (1 - t / 0.3) + 0.5, white, (1 - t / 0.3) * 0.9); G.streak(g, x - 3, y - top, x, y + 2, 4.6 * (1 - t / 0.3), col, (1 - t / 0.3) * 0.45); }      // 위에서 아래로 긋는 한 줄
  if (t < 0.1) G.glow(g, x, y - 4, R * 1.1, white, (1 - t / 0.1) * 0.55);
  if (e < 1) { G.hit(g, x, y - 2, R * 0.7, e, col, 5); G.ring(g, x, y + 5, 8 + R * 1.5 * out(e), col, (1 - e) * (1 - e), { w: 4.5 * (1 - e) + 1, sq: 0.7 });
    if (!V.lite) { G.debris(g, x, y + 2, e, 9, '#2a2838', { n: big ? 10 : 7, r: R * 1.2, h: 22, s: 2.8 }); G.sparks(g, x, y - 4, e, 11, white, { n: big ? 14 : 9, r: R * 1.3, up: 0.6, len: 7 }); } }
  if (!V.lite) G.embers(g, x, y + 10, R * 1.6, 44, (V.calmN ? 0 : time) * 1.1, 13, col, big ? 10 : 6, u01(t * 4) * u01((p.dur - t) / 0.8));
} });
X.kind('hw_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, a = u01(t * 10) * u01((p.dur - t) / 0.8), hot = 1 - u01(t / 1.3), R = p.a.r, col = p.a.big ? red : ice;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 5, R * 1.1, '#07060c', 0.7, 0.62); G.soft(g, x, y + 5, R * 0.6, '#07060c', 0.6, 0.62);
  G.crack(g, x, y, R * 0.95, 7, 0.8); if (hot > 0) { g.globalAlpha *= hot; G.crack(g, x, y, R * 0.95, 7, 0.9, col); }
  g.restore();
} });
// 저승의 큰 칼 (한 번 구워 둔다 · 칼끝이 원점, 자루가 위): 먹빛 날에 붉은 날끝, 구름 무늬 코등이
function hwSaber() {
  return bake('hw_saber', 74, 236, 37, 230, function (q) { var gr; function bl(m) { q.beginPath(); q.moveTo(4 + m * 0.4, 0 + m * 2); q.bezierCurveTo(-14 - m, -30, -15 - m, -90, -9 - m, -160); q.lineTo(9 + m, -160); q.bezierCurveTo(10 + m, -100, 10 + m, -40, 4 + m * 0.4, m * 2); q.closePath(); } q.shadowColor = '#ff2a3a'; q.shadowBlur = 14; q.fillStyle = '#ff3a46'; bl(1.6); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-15, 0, 10, 0); gr.addColorStop(0, '#ffd0c8'); gr.addColorStop(0.14, '#e8404a'); gr.addColorStop(0.28, '#2c2c40'); gr.addColorStop(0.7, '#4a4a66'); gr.addColorStop(1, '#101018'); q.fillStyle = gr; bl(0); q.fill(); q.strokeStyle = '#a8a8d0'; q.lineWidth = 1; q.beginPath(); q.moveTo(4, -16); q.bezierCurveTo(4, -60, 4, -110, 3, -158); q.stroke(); q.fillStyle = '#16080a'; q.beginPath(); q.ellipse(0, -163, 24, 7.6, 0, 0, PI * 2); q.fill(); q.fillStyle = '#d8a040'; q.beginPath(); q.ellipse(0, -164, 22, 5.8, 0, 0, PI * 2); q.fill(); q.fillStyle = '#fff0b0'; q.beginPath(); q.ellipse(-6, -165.6, 11, 1.8, 0, 0, PI * 2); q.fill(); q.fillStyle = '#0e0a0e'; q.fillRect(-6.4, -216, 12.8, 50); for (var i = 0; i < 7; i++) { q.fillStyle = '#a81e2a'; q.beginPath(); q.moveTo(-5.4, -171 - i * 6.4); q.lineTo(5.4, -174 - i * 6.4); q.lineTo(5.4, -177 - i * 6.4); q.lineTo(-5.4, -174 - i * 6.4); q.fill(); } q.fillStyle = '#d8a040'; q.beginPath(); q.ellipse(0, -218, 8.4, 5, 0, 0, PI * 2); q.fill(); });
}
function hwWhirl(R, hot) {      // 칼바람이 깎아 낸 소용돌이 골: 세 갈래 날이 휘감아 돈 자국
  return bake('hw_whirl' + R + hot, R * 2.7, R * 1.8, R * 1.35, R * 0.9, function (q) { var m, i, n = 40; q.scale(1, 0.62); if (!hot) { var gr = q.createRadialGradient(0, 0, 0, 0, 0, R * 1.3); gr.addColorStop(0, '#08060cd8'); gr.addColorStop(0.7, '#0c0a12b0'); gr.addColorStop(1, '#0c0a1200'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R * 1.3, 0, PI * 2); q.fill(); } for (m = 0; m < 3; m++) { var L = [], Rr = []; for (i = 0; i <= n; i++) { var u = i / n, a = m * PI * 2 / 3 + u * 3.7, r = R * (0.1 + 1.08 * u), w = R * 0.13 * Math.pow(sin(PI * Math.pow(u, 0.8)), 0.9); L.push([a, r, w]); } function sh(k) { q.beginPath(); for (i = 0; i <= n; i++) q.lineTo(cos(L[i][0]) * (L[i][1] + L[i][2] * k), sin(L[i][0]) * (L[i][1] + L[i][2] * k)); for (i = n; i >= 0; i--) q.lineTo(cos(L[i][0]) * (L[i][1] - L[i][2] * k * 0.6), sin(L[i][0]) * (L[i][1] - L[i][2] * k * 0.6)); q.closePath(); q.fill(); } if (!hot) { q.fillStyle = '#5a4c44'; sh(1.7); q.fillStyle = '#a89484'; sh(1.4); q.fillStyle = '#0a070c'; sh(1); } else { q.globalCompositeOperation = 'lighter'; q.shadowColor = '#4a9aff'; q.shadowBlur = 12; q.fillStyle = '#3a7ad8'; sh(0.72); q.shadowBlur = 0; q.fillStyle = '#e8f4ff'; sh(0.26); } } });
}
X.kind('e3hw_saber', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.24, u = t - HIT, hot = 1 - u01((u - 1.0) / 2.5), k = V.calmN ? 1 : G.out(u01(u / 0.25)), i, a, e, by, fl, c = hwSaber(); y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, R * 1.6, '#08060a', 0.5 * al, 0.62); put(g, hwWhirl(R, 0), x, y, k, k, al); put(g, hwWhirl(R, 1), x, y, k, k, al * (0.24 + 0.76 * hot) * (0.9 + 0.1 * sin(tm * 6)), 1); if (!V.calmN) for (i = 0; i < 6; i++) { a = i / 6 * PI * 2 + tm * 2.2; e = R * (0.5 + 0.5 * hs(i, 3)); g.save(); g.strokeStyle = i % 2 ? '#2a2a3e' : '#8ac4ff'; g.globalAlpha *= 0.7 * al; g.lineWidth = 2.6 - i % 3 * 0.6; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, y - 7 - 9 * (i % 3), e, e * 0.6, 0, a, a + 1.3); g.stroke(); g.restore(); } if (!V.lite) G.embers(g, x, y, R * 2, 92, tm, 8, '#a8d4ff', 11, al * (0.3 + 0.7 * hot)); return; }      // 잦아들지 않고 낮게 도는 칼바람
  if (V.calmN) return; fl = 1 - G.io(u01((u - 1.35) / 0.4)); by = u < 0 ? y - 280 * (1 - Math.pow(t / HIT, 2)) : y + 12; if (fl > 0) { if (u < 0) G.streak(g, x, by - 320, x, by, 24, '#e8243a', 0.6); g.save(); g.translate(x, by); g.rotate(u > 0 ? sin(u * 52) * 0.07 * (1 - u01(u / 0.4)) : 0); g.beginPath(); g.rect(-90, -260, 180, u < 0 ? 264 : 247); g.clip(); G.glow(g, 0, -90, 70, '#e8243a', 0.4 * fl, 1.5); put(g, c, 0, 0, p.big ? 0.8 : 0.7, p.big ? 0.8 : 0.7, fl); g.restore(); if (u > 0) for (i = 0; i < 9; i++) { a = (u * 2.6 + i / 9) % 1; e = 15 + 34 * a + 6 * (i % 2); g.save(); g.lineCap = 'round'; g.strokeStyle = i % 3 ? '#1c1c2e' : '#ff4a54'; g.globalAlpha *= fl * sin(PI * a) * 0.95; g.lineWidth = 5.5 * sin(PI * a) + 1; g.beginPath(); g.ellipse(x, y - 14 - 150 * a, e, e * 0.34, 0, u * 15 + i * 2.2, u * 15 + i * 2.2 + 3.5); g.stroke(); g.restore(); } }      // 꽂힌 칼을 감고 오르는 검붉은 회오리
  if (u > 0) { e = u01(u / 0.55); G.ring(g, x, y, 14 + 116 * G.out(e), '#ff4a54', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); if (u < 0.12) G.glow(g, x, y - 12, 92, '#ffffff', (1 - u / 0.12) * 0.75); if (!V.lite) { G.debris(g, x, y, u01(u / 1.1), 6, '#8a7a70', { n: 13, r: R * 1.4, h: 80, s: 4.2, dark: '#120e12' }); G.sparks(g, x, y - 10, e, 4, '#ffd0c8', { n: 16, r: 110, up: 0.6, len: 10 }); } }
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('haewonmaek', big)].beats, n = B.length;
  K.reg('haewonmaek', big, { motion: big ? '붉은 패가 섞인 칼바람으로 넓게 쓸기' : '칼바람 회오리로 가두고 내리베기',
    cast: function (c) {
      QD.open(c); c.dim(B[n - 1] + 0.8).sfx('whirl'); K.G.buzz(c, [14, 30, 14]);
      var a = DS.ultMotion.bindCast(c, 'hw', null, { big: big, first: B[0], last: B[n - 1], r: big ? 40 : 27, side: c.s });
      var q = QD.tgt(c), id = DS.ultMotion.castTarget(c);
      if (id != null) q.id = id;
      c.fx('hw_vortex', QD.on(q, { a: a, dur: a.last + 0.04 }));
      c.fx('hw_sweep', QD.on(q, { a: a, pre: true, ux: c.ux, uy: c.uy, dur: a.first }));
    },
    beat: function (c, i, L) {
      if (!c.ids || !c.ids.length) return;
      var q = QD.tgt(c), a = c.hw;
      if (!L) {
        c.fx('hw_sweep', QD.on(q, { a: a, i: i, dur: 0.36 }));
        if (i === n - 2) c.fx('hw_blade', QD.on(q, { a: a, dur: a.last - B[i] }));
        c.shake(0.12 + 0.02 * i).stop(0.02); K.G.buzz(c, 24);
        c.hits(function (x, y) { c.burst(x, y, ['#2a2a3a', '#e8e8f0'], c.lite ? 1 : 2, { spd: 50, up: 20, life: 0.3 }); }, 8); c.sfx('slash'); return;
      }
      a.done = true;
      c.fx('hw_blade', QD.on(q, { a: a, fin: true, dur: 0.55 }));
      c.hits(function (x, y) { c.burst(x, y, ['#0a0a10', '#e8243a', '#e8e8f0'], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.45 }); }, 6); c.boom('slam').shake(big ? 0.4 : 0.32).stop(big ? 0.08 : 0.06);
      c.fx('e3hw_saber', { x: q.x, y: q.y, R: big ? 74 : 62, dur: 4.6 }); c.fx('e3hw_saber', { x: q.x, y: q.y, L: 1, up: 1, R: big ? 74 : 62, big: big, dur: 2.05 }); c.at(0.24, function (c2) { c2.boom('quakeHit').shake(0.36).stop(0.06); K.G.buzz(c2, [80, 30, 130]); });
      c.fx('hw_scar', { x: q.x, y: q.y, a: a, dur: 2.4 }); c.fx('hw_end', { x: q.x, y: q.y, a: a, dur: 1.8 });      // 8.9.31: 끝내기의 한 줄과 고리, 남는 자국
      c.flash(white, big ? 0.09 : 0.06).light(q.x, q.y, 40, big ? red : ice, 0.7, 0.45); K.G.buzz(c, [80, 40, 150]); if (big) c.at(0.18, function (c2) { c2.shake(0.2); });
    },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});
})();

// ── 라이 (8.9.31 다듬기 · 붓은 K.G): 붉은 눈빛이 번쩍이고 발밑에서 핏빛 물결이 솟구쳐 둥근 진이 된다. 진은 검붉은 바닥 위로 잔물결이 퍼지고 1초마다 한 번 맥이 뛴다.
//   각성은 한마디에 적마다 붉은 빛이 위에서 내리눌러 무릎을 꿇린다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var RAI = { r: '#c41e3a', h: '#ff3a56', d: '#1a0408', p: '#ffd0d8', k: '#08020a' };
X.kind('rai_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || typeof document === 'undefined') return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, grow = G.back(u01(t / 0.22)), end = u01((t - (p.dur - 0.7)) / 0.7), R = 3.4 * 16 * grow * (1 - 0.5 * end * end), a = u01(t * 10) * (1 - end), sq = 0.9, beat = 1 - u01(((t - 0.1) % 1) / 0.45), gr, i, k, an;
  g.save(); g.globalAlpha *= a; g.translate(x, y + 5); g.scale(1, sq);
  gr = g.createRadialGradient(0, 0, 0, 0, 0, R * 1.12); gr.addColorStop(0, '#06041ad0'); gr.addColorStop(0.55, '#0c0824c8'); gr.addColorStop(0.86, '#2a1a6690'); gr.addColorStop(1, '#2a1a6600');
  g.fillStyle = gr; g.fillRect(-R * 1.12, -R * 1.12, R * 2.24, R * 2.24);
  G.glow(g, 0, 0, R * 0.9, '#5a3ae0', 0.22 + 0.25 * beat);
  for (i = 0; i < 3; i++) { k = (tm * 0.45 + i / 3) % 1; G.ring(g, 0, 0, R * (0.12 + 0.86 * k), '#8a6aff', 0.4 * sin(PI * k), { w: 1.1, sq: 1, core: false }); }      // 퍼지는 잔물결
  G.ring(g, 0, 0, R, '#5a3ae0', 0.75 + 0.25 * beat, { w: 1.6 + 1.6 * beat, sq: 1 }); G.ring(g, 0, 0, R * 0.6, '#5a3ae0', 0.35, { w: 1, sq: 1, core: false });
  if (!V.lite) for (i = 0; i < 10; i++) { an = i / 10 * PI * 2 - tm * 0.35; G.streak(g, cos(an) * R * 0.66, sin(an) * R * 0.66, cos(an + 0.16) * R * 0.97, sin(an + 0.16) * R * 0.97, 1.5, i % 2 ? '#8a6aff' : '#5a3ae0', 0.55 + 0.3 * beat); }      // 테 안쪽을 도는 붉은 가시
  g.restore();
  if (!V.lite) G.embers(g, x, y + R * 0.6, R * 1.7, 46, tm * 0.9, 17, '#8a6aff', 12, a * 0.8);
} });
// 붉은 눈빛: 머리께의 붉은 빛 둘이 옆으로 길게 번쩍이고, 발밑으로 검붉은 기운이 모인다
X.kind('rai_eyes', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = f < 0.15 ? f / 0.15 : u01((1 - f) / 0.5), k = G ? G.out(f / 0.3) : 1, t = f * p.dur, i, an, q; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y + 6, 22, RAI.k, 0.6, 0.6); G.pool(g, x, y + 4, 22, RAI.r, 0.7);
  for (i = 0; i < (V.lite ? 5 : 10); i++) { an = hs(i, 3) * PI * 2; q = 1 - ((t * 1.8 + hs(i, 5)) % 1); G.glow(g, x + cos(an) * 40 * q, y + 6 + sin(an) * 26 * q, 2.6 + 2 * (1 - q), RAI.h, 0.8 * (1 - q)); }      // 모여드는 기운
  G.glow(g, x, y - 13, 12, RAI.r, 0.6);
  G.streak(g, x - 2.6, y - 13, x - 2.6 - 16 * k, y - 14, 1.2, RAI.h, 0.9); G.streak(g, x + 2.6, y - 13, x + 2.6 + 16 * k, y - 14, 1.2, RAI.h, 0.9);
  G.flare(g, x - 2.6, y - 13, 4 + 5 * (1 - k), RAI.h, 1, 0); G.flare(g, x + 2.6, y - 13, 4 + 5 * (1 - k), RAI.h, 1, 0);
  g.restore();
} });
// 출렁임: 핏빛 물결이 왕관처럼 솟으며 바깥으로 밀려난다. 맞은 적마다 붉은 가시가 솟고 (각성은 위에서 내리누르는 붉은 빛과 발밑의 고리)
X.kind('rai_surge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, e = u01(t / 0.55), Q = p.Q, R = 3.4 * 16, j, px, py, k, i, an; if (!G) return;
  if (t < 0.1) G.glow(g, x, y, 60, RAI.p, (1 - t / 0.1) * 0.6);
  if (e < 1) {
    G.ring(g, x, y + 5, 10 + (R - 6) * G.out(e), RAI.h, (1 - e) * (1 - e) + 0.15 * (1 - e), { w: 7 * (1 - e) + 1.4, sq: 0.9 }); G.ring(g, x, y + 5, 6 + R * 0.7 * G.out(e), RAI.p, (1 - e) * 0.6, { w: 1.6, sq: 0.9 });
    for (i = 0; i < (V.lite ? 8 : 16); i++) { an = i / 16 * PI * 2 + 0.2; k = (10 + (R - 10) * G.out(e)); G.streak(g, x + cos(an) * k, y + 5 + sin(an) * k * 0.9, x + cos(an) * k, y + 5 + sin(an) * k * 0.9 - (14 + 12 * hs(i, 4)) * sin(PI * e), 2.2, i % 2 ? RAI.h : RAI.r, 1 - e); }      // 솟는 물마루
    if (!V.lite) G.sparks(g, x, y, e, 5, RAI.p, { n: 14, r: R * 0.9, up: 0.7, len: 7 });
  }
  for (j = 0; j < Q.length; j++) {
    px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 8; k = u01((t - 0.06 - j * 0.02) / 0.4); if (k <= 0) continue;
    if (p.big) {      // 내리누른다
      G.beam(g, px, py - 60 * (1 - G.out(k * 2)) - 8, px, py - 90, 2.4 * (1 - k) + 0.5, RAI.r, (1 - u01((t - 0.5) / 0.6)) * 0.85, time);
      G.ring(g, px, py + 5, 12 - 5 * G.out(k), RAI.h, 1 - u01((t - 0.7) / 0.5), { w: 1.6 }); if (k < 1) G.hit(g, px, py - 4, 15, k, RAI.h, j + 2);
    } else if (k < 1) { G.streak(g, px - 4, py + 6, px - 1, py - 22 * sin(PI * k), 2.4, RAI.h, 1 - k); G.streak(g, px + 4, py + 6, px + 2, py - 16 * sin(PI * k), 2, RAI.r, 1 - k); G.hit(g, px, py - 4, 14, k, RAI.h, j + 2); }
  }
} });
function raiWing(b) {      // 핏빛 날개 한 짝 (한 번 구워 둔다 · 어깨가 원점, 오른쪽): 뼈대 셋, 찢긴 막, 안쪽의 밝은 핏줄
  return bake('rai_wing' + b, 104, 124, 6, 92, function (q) { var i, j, gr, T = [[92, -58], [96, -18], [76, 14], [44, 26]]; function body(m) { q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(8, -40, 22, -70, 44, -84 - m); q.quadraticCurveTo(74, -84 - m, 92 + m, -58); q.quadraticCurveTo(80, -42, 96 + m, -18); q.quadraticCurveTo(76, -12, 76 + m, 14 + m); q.quadraticCurveTo(58, 6, 44, 26 + m); q.quadraticCurveTo(28, 8, 0, 0); q.closePath(); } q.shadowColor = '#ff2a50'; q.shadowBlur = 16; q.fillStyle = '#12020a'; body(1.6); q.fill(); q.shadowBlur = 0; gr = q.createRadialGradient(14, -24, 4, 30, -24, 86); gr.addColorStop(0, b ? '#ff8aa0' : '#f0405c'); gr.addColorStop(0.35, '#b4142e'); gr.addColorStop(0.75, '#560818'); gr.addColorStop(1, '#240410'); q.fillStyle = gr; body(0); q.fill(); q.save(); body(0); q.clip(); for (i = 0; i < 26; i++) { q.strokeStyle = i % 2 ? 'rgba(255,90,120,.55)' : 'rgba(30,0,8,.6)'; q.lineWidth = 0.6 + 1.4 * hs(i, 2); var a = -1.75 + i / 26 * 2.3; q.beginPath(); q.moveTo(8, -10); q.quadraticCurveTo(8 + cos(a) * 40 + 9, -12 + sin(a) * 50 - 12, 8 + cos(a) * 110, -10 + sin(a) * 110); q.stroke(); } q.restore();
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) { q.strokeStyle = j ? (b ? '#ff8098' : '#d8304c') : '#16020a'; q.lineWidth = j ? 1.1 : 3.8; q.beginPath(); q.moveTo(4, -4); q.quadraticCurveTo(26, -66 + i * 14, 44, -84 + i * 1.5); q.quadraticCurveTo(66 - i * 6, -62 + i * 10, T[i][0], T[i][1]); q.stroke(); } q.fillStyle = '#ffe0e6'; q.beginPath(); q.moveTo(40, -82); q.lineTo(47, -92); q.lineTo(49, -80); q.closePath(); q.fill(); });
}
X.kind('e3rai_wing', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에서 활짝 펴지는 핏빛 날개와 흩날리는 핏빛 깃
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.32)), al = u01((p.dur - t) / 0.8), s, i, e, fl = 1 + 0.06 * sin(tm * 2.6) - 0.28 * Math.pow(sin(PI * u01((t - 0.34) / 0.4)), 2); y -= 12;
  G.glow(g, x, y - 34, 110, '#ff2a4a', 0.6 * al * k); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * 4, y); g.rotate(s * (1 - k) * 1.1); put(g, raiWing(p.big ? 1 : 0), 0, 0, s * k * fl * (p.big ? 0.92 : 0.82), (0.4 + 0.6 * k) * (p.big ? 0.9 : 0.8), al); g.restore(); }
  if (V.calmN) return; for (i = 0; i < (V.lite ? 8 : 18); i++) { e = (t * 0.42 + hs(i, 1)) % 1; s = i % 2 ? 1 : -1; var px = x + s * (20 + 86 * hs(i, 2)) + 10 * sin(tm * 2 + i), py = y - 84 + 118 * e; g.save(); g.globalAlpha = al * sin(PI * e); g.translate(px, py); g.rotate(sin(tm * 3 + i) * 0.9); g.fillStyle = i % 3 ? '#d81e3c' : '#ff90a4'; g.beginPath(); g.moveTo(0, -5); g.quadraticCurveTo(3, 0, 0, 6); g.quadraticCurveTo(-3, 0, 0, -5); g.fill(); g.restore(); }
  e = u01((t - 0.3) / 0.6); if (e > 0 && e < 1) for (i = 0; i < 12; i++) { var a = i / 12 * PI * 2; G.streak(g, x + cos(a) * 46, y + 14 + sin(a) * 28, x + cos(a) * 52, y + 14 + sin(a) * 28 - (50 + 46 * hs(i, 4)) * sin(PI * Math.sqrt(e)), 7 * (1 - e) + 1, i % 3 ? '#e0203e' : '#ffb0bc', 1 - e); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('rai', big)], B = S.beats, Z = S.zone.dur;
  K.reg('rai', big, { motion: big ? '한 마디에 진 위의 적을 무릎 꿇리기' : '붉은 눈을 뜨고 핏빛 진을 펼치기',
    cast: function (c) {
      con(c); c.dim(B[0] + 1.0).sfx('dark'); K.G.buzz(c, [10, 50, 10, 50, 10]);
      c.fx('rai_eyes', { x: c.ux, y: c.uy, dur: B[0] + 0.7 }); c.fx('rai_field', { x: c.ux, y: c.uy, d: B[0] - 0.08, dur: Z + 0.7 });
      if (big) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '무릎 꿇어라.', s: c.dx < 0 ? -1 : 1, c: [RAI.d, '#ffffff', RAI.r], dur: B[0] + 0.5 });
    },
    beat: function (c) {
      var Q = []; c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y, [RAI.r, RAI.p], c.lite ? 2 : 4, { spd: 50, up: 10, life: 0.4 }); if (big) c.fx('shadow', { x: x, y: y, r: 6, dur: 1 }); }, 10);
      c.fx('e3rai_wing', { x: c.ux, y: c.uy, big: big, dur: big ? 3 : 2.5 });
      c.fx('rai_surge', { x: c.ux, y: c.uy, Q: Q, big: big, dur: big ? 1.3 : 0.9 });
      c.boom(big ? 'quakeHit' : 'thunder').shake(big ? 0.34 : 0.26).stop(big ? 0.07 : 0.05).flash(RAI.h, 0.06).light(c.ux, c.uy, 44, RAI.r, 0.7, 0.5); K.G.buzz(c, [70, 40, 120]);
      if (big) c.wash(RAI.d, 0.12, 0.6);
      for (var k = 1; k <= Math.min(4, Z - 1); k++) c.at(k, function (c2) { c2.shake(0.06); K.G.buzz(c2, 14); });      // 진의 맥이 뛸 때마다 작은 울림
    } });
});

// ── 프랑켄슈타인 (8.9.31 다듬기 · 붓은 K.G): 발밑의 봉인 고리가 깨지며 보랏빛 어둠이 타오르고, 하늘에서 꿈틀대는 검은 창이 내리꽂힌다. 꽂힌 창은 잠깐 서 있다 어둠으로 흩어지고,
//   땅의 금이 보랏빛으로 빛나다 식는다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var FK = { v: '#8a4aff', d: '#120626', p: '#e8d8ff', h: '#c09aff', k: '#06020e' };
function fkSpear(g, L, t, a) {      // 창 한 자루 (촉이 원점, 위로 뻗는다): 꿈틀대는 자루 (밝은 테 · 검은 심), 보랏빛 촉과 흰 날
  var i, n = 10, P = [], A = g.globalAlpha, w;
  for (i = 0; i <= n; i++) { w = sin(t * 14 + i * 1.1) * 2.2 * (i / n); P.push([w, -6 - (L - 6) * i / n]); }
  g.lineCap = 'round'; g.lineJoin = 'round';
  [[FK.p, 5.2], [FK.v, 3.6], [FK.d, 2.2]].forEach(function (S) { g.strokeStyle = S[0]; g.lineWidth = S[1]; g.globalAlpha = A * a; g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); });
  g.fillStyle = FK.d; g.beginPath(); g.moveTo(-6.4, -13); g.lineTo(0, 7.4); g.lineTo(6.4, -13); g.lineTo(0, -7); g.fill();
  g.fillStyle = FK.v; g.beginPath(); g.moveTo(-5, -12); g.lineTo(0, 6); g.lineTo(5, -12); g.lineTo(0, -7.4); g.fill();
  g.fillStyle = FK.p; g.beginPath(); g.moveTo(-1.4, -9); g.lineTo(0, 5); g.lineTo(0, -8); g.fill();
  g.globalAlpha = A;
}
// 쓰는 이: 깨지는 봉인 고리와 타오르는 보랏빛 어둠
X.kind('fk_seal', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, a = fade(f, 0.08, 0.3), k = u01(t / 0.35), i, an, A;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 5, 20, FK.k, 0.6, 0.6); G.pool(g, x, y + 4, 22, FK.v, 0.7);
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'round';      // 봉인 고리: 여덟 토막으로 깨져 바깥으로 튄다
  for (i = 0; i < 8; i++) { an = i / 8 * PI * 2 + 0.2; g.strokeStyle = i % 2 ? FK.h : FK.p; g.lineWidth = 1.6; g.globalAlpha = A * (1 - k); g.beginPath(); g.ellipse(x + cos(an) * 14 * out(k), y + 5 + sin(an) * 7 * out(k) - 10 * k * k, 13, 6.6, 0, an - 0.3, an + 0.3); g.stroke(); }
  g.restore();
  G.fire(g, x, y + 7, 18, 30 * G.back(u01(t / 0.3)), tm * 1.5, 7, 0.55, ['#3a1a7a', FK.v, FK.p]);
  if (!V.lite) { G.embers(g, x, y + 6, 24, 44, tm * 1.4, 5, FK.h, 7, 0.9); if (p.big) for (i = 0; i < 2; i++) { an = hs(Math.floor(tm * 16) + i, 2) * PI * 2; G.bolt(g, x + cos(an) * 6, y - 8 + sin(an) * 6, x + cos(an) * 20, y - 8 + sin(an) * 14, FK.h, 0.8, Math.floor(tm * 16) * 3 + i, { jit: 3, segs: 4, w: 0.8, fork: 1 }); } }
  g.restore();
} });
// 하늘에서 내리꽂히는 창: 겨눈 자리의 그림자와 조여 오는 고리, 떨어지는 긴 창과 어둠의 꼬리
X.kind('fk_spear', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, q = u01(t / p.hit), k = Math.pow(q, 2.4), top = Math.max(120, y - V.cam.y + 40), h = top * (1 - k), L = p.big ? 66 : 54, stuck = t >= p.hit, e = stuck ? (t - p.hit) / (p.dur - p.hit) : 0, a = stuck ? 1 - u01((e - 0.55) / 0.45) : 1, sd = Math.floor(tm * 18), i;
  if (!stuck) { G.shadow(g, x, y + 5, 8 + 16 * q, 0.2 + 0.3 * q); G.ring(g, x, y + 5, 40 - 24 * q, FK.v, 0.3 + 0.5 * q, { w: 1.2 + q, sq: 0.8 }); G.ring(g, x, y + 5, 12 + 30 * ((t * 3) % 1), FK.h, 0.4 * (1 - ((t * 3) % 1)), { w: 0.9, sq: 0.8, core: false }); }
  g.save(); g.globalAlpha *= a;
  if (!stuck) { G.streak(g, x, y - h - L - 70, x, y - h - L * 0.4, 7, FK.v, 0.55); G.streak(g, x, y - h - L - 40, x, y - h - 8, 3, FK.p, 0.5); if (!V.lite) for (i = 0; i < 2; i++) G.bolt(g, x, y - h - L, x + (i ? 16 : -16), y - h - L - 30, FK.h, 0.7, sd * 3 + i, { jit: 4, segs: 4, w: 0.8, fork: 1 }); }
  G.glow(g, x, y - h - L * 0.5, 18, FK.v, 0.6);
  g.translate(x, y + 2 - h + (stuck ? 3 : 0)); g.rotate(stuck ? 0.08 * sin(tm * 30) * Math.max(0, 1 - e * 4) : 0); fkSpear(g, L * (stuck ? 1 - 0.1 * u01(e * 6) : 1), stuck ? tm * 0.4 : tm, 1);
  g.restore();
  if (stuck && !V.lite && e > 0.4) G.embers(g, x, y - 6, 14, L, tm * 1.6, 11, FK.h, 9, (1 - u01((e - 0.8) / 0.2)) * u01((e - 0.4) * 5));      // 어둠으로 흩어진다
} });
// 꽂힌 자리: 보랏빛 섬광과 퍼지는 고리, 땅을 기는 어둠의 가닥, 튀는 돌. 각성은 창이 울어 고리가 두 번 더 번진다
X.kind('fk_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, e = u01(t / 0.55), R = p.big ? 56 : 46, sd = Math.floor((V.calmN ? 0 : time) * 18), i, an, r, k;
  if (t < 0.1) G.glow(g, x, y - 4, R * 0.9, FK.p, (1 - t / 0.1) * 0.7);
  if (e < 1) {
    G.hit(g, x, y - 2, R * 0.55, e, FK.v, 5); G.ring(g, x, y + 5, 10 + R * 1.2 * out(e), FK.v, (1 - e) * (1 - e), { w: 5.5 * (1 - e) + 1, sq: 0.8 });
    for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + hs(i, 3) * 0.5; r = R * (0.6 + 0.5 * hs(i, 5)) * out(e * 1.5); G.bolt(g, x, y + 5, x + cos(an) * r, y + 5 + sin(an) * r * 0.75, i % 2 ? FK.v : FK.h, (1 - e) * 0.9, sd * 5 + i, { jit: 5, segs: 6, w: 1.1, fork: 2 }); }
    if (!V.lite) { G.debris(g, x, y + 2, e, 9, '#3a3048', { n: 8, r: R * 0.9, h: 24, s: 2.8 }); G.sparks(g, x, y - 4, e, 11, FK.p, { n: 12, r: R, up: 0.7, len: 7 }); }
  }
  if (p.big) for (i = 1; i <= 2; i++) { k = u01((t - i * 0.16) / 0.55); if (k > 0 && k < 1) G.ring(g, x, y + 5, 10 + R * 1.5 * out(k), FK.h, (1 - k) * 0.7, { w: 2, sq: 0.8 }); }
  if (!V.lite) G.embers(g, x, y + 10, R * 1.5, 46, (V.calmN ? 0 : time) * 1.1, 13, FK.h, 9, u01(t * 4) * u01((p.dur - t) / 0.8));
} });
X.kind('fk_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, a = u01(t * 10) * u01((p.dur - t) / 0.8), hot = 1 - u01(t / 1.5), R = p.big ? 50 : 42;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y + 5, R, FK.k, 0.72, 0.75); G.soft(g, x, y + 5, R * 0.55, FK.k, 0.6, 0.75);
  G.crack(g, x, y, R * 0.8, 9, 0.8); if (hot > 0) { g.globalAlpha *= hot; G.crack(g, x, y, R * 0.8, 9, 0.9, FK.v); G.glow(g, x, y + 5, R * 0.5, FK.v, 0.5, 0.75); }
  g.restore();
} });
// 변신 중 평타의 창 자국: 비스듬히 꽂혔다 빠지는 작은 창과 보랏빛 번쩍임
X.kind('fk_stab', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = 1 - f;
  G.glow(g, x, y - 4, 10, FK.v, a * 0.7); if (f < 0.4) G.flare(g, x, y - 4, 9 * (1 - f / 0.4), FK.p, 1, 0.4);
  g.save(); g.globalAlpha *= a; g.translate(x + 3, y + 2 - f * 5); g.rotate(-0.4); g.scale(0.55, 0.55); fkSpear(g, 34, 0, 1); g.restore();
} });
// 끝의 내리꽂기 (각성): 창이 하늘로 솟았다가 크게 내리꽂힌다
X.kind('fk_dive', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var q = u01(f / 0.5), up = f < 0.2 ? out(f / 0.2) : 1, h = f < 0.2 ? 110 * up : 110 * (1 - Math.pow(u01((f - 0.2) / 0.3), 2)), e = u01((f - 0.5) / 0.5), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  g.save(); g.globalAlpha *= a; G.shadow(g, x, y + 5, 10, 0.3); if (f < 0.5) G.streak(g, x, y - h - 80, x, y - h - 10, 5, FK.v, 0.6);
  g.save(); g.translate(x, y + 2 - h); fkSpear(g, 50, V.calmN ? 0 : time, 1); g.restore();
  if (f >= 0.5) { G.hit(g, x, y - 2, 24, e, FK.v, 3); G.ring(g, x, y + 5, 8 + 44 * out(e), FK.h, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1, sq: 0.8 }); if (!V.lite) G.sparks(g, x, y - 4, e, 7, FK.p, { n: 10, r: 40, up: 0.7, len: 6 }); }
  g.restore();
} });
// 살아 꿈틀대는 검은 창 (한 번 구워 둔다 · 창끝이 원점, 위로 선다): 뒤틀린 검은 살에 보랏빛 핏줄이 돌고, 자루 끝은 갈고리처럼 갈라진다
function fkLance() {
  return bake('fk_lance', 90, 236, 45, 230, function (q) { var i, n = 40, L = [], Rr = [], u, w, cx, gr; for (i = 0; i <= n; i++) { u = i / n; cx = 5 * sin(u * 9) * u; w = (u < 0.3 ? 15 * sin(PI * 0.5 * u / 0.3) * (1 - 0.5 * Math.pow(u / 0.3, 3)) : 7 + 2.6 * sin(u * 30)) * (1 - 0.35 * Math.max(0, u - 0.7) / 0.3); L.push([cx - w, -u * 200]); Rr.push([cx + w, -u * 200]); }
    function body(m) { q.beginPath(); L.forEach(function (p, i) { q[i ? 'lineTo' : 'moveTo'](p[0] - m, p[1] + (i ? 0 : m * 2)); }); Rr.slice().reverse().forEach(function (p) { q.lineTo(p[0] + m, p[1]); }); q.closePath(); } function barb(x, y, dx, dy, bx, by, m) { q.beginPath(); q.moveTo(x - 1, y + 7 + m); q.quadraticCurveTo(x + bx, y + by + m, x + dx, y + dy - m); q.quadraticCurveTo(x + bx * 0.6, y + by * 0.5 - 5 - m, x, y - 7 - m); q.closePath(); q.fill(); }
    var B = [[8, -52, 24, -26, 24, -2], [-10, -66, -25, -25, -24, 0], [4, -104, 19, -18, 18, 2], [-6, -126, -18, -20, -16, 0], [3, -196, 25, -26, 21, -2], [-2, -196, -22, -28, -20, -2], [1, -200, 2, -32, 6, -14]]; q.shadowColor = '#a05aff'; q.shadowBlur = 16; q.fillStyle = '#9a5aff'; body(1.9); q.fill(); B.forEach(function (b) { barb(b[0], b[1], b[2], b[3], b[4], b[5], 1.7); }); q.shadowBlur = 0; gr = q.createLinearGradient(-15, 0, 15, 0); gr.addColorStop(0, '#4a1e86'); gr.addColorStop(0.35, '#1c0838'); gr.addColorStop(1, '#070210'); q.fillStyle = gr; body(0); q.fill(); B.forEach(function (b) { barb(b[0], b[1], b[2], b[3], b[4], b[5], 0); });
    q.save(); body(0); q.clip(); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { q.strokeStyle = i % 2 ? '#d8b8ff' : '#8a3aff'; q.lineWidth = i % 2 ? 1.1 : 2.6; q.beginPath(); for (var j = 0; j <= n; j++) { u = j / n; q.lineTo(5 * sin(u * 9) * u + 6 * sin(u * 26 + i * 1.7) * (1 - u * 0.4), -u * 200); } q.stroke(); } q.restore(); q.fillStyle = '#f4e8ff'; q.beginPath(); q.ellipse(1, -58, 2.6, 7, 0.1, 0, PI * 2); q.fill(); q.fillStyle = '#5a0ac0'; q.beginPath(); q.ellipse(1, -58, 1.1, 5, 0.1, 0, PI * 2); q.fill(); });      // 창에 뜬 눈 하나
}
function fkMire(R, hot) {      // 창이 꽂힌 땅: 검은 늪이 번지고 보랏빛 핏줄이 나뭇가지처럼 갈라져 뻗는다
  return bake('fk_mire' + R + hot, R * 2.7, R * 1.8, R * 1.35, R * 0.9, function (q) { var i, a, r; q.scale(1, 0.62); function rim(k, sd) { q.beginPath(); for (i = 0; i < 90; i++) { a = i / 90 * PI * 2; r = R * k * (0.86 + 0.16 * Math.pow(0.5 + 0.5 * sin(a * 7 + sd), 2) + 0.1 * sin(a * 3 + sd)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); }
    if (!hot) { q.fillStyle = '#0a041670'; rim(1.18, 1); q.fill(); q.fillStyle = '#1c0a38e8'; rim(1.04, 1); q.fill(); q.fillStyle = '#0c041c'; rim(0.94, 1); q.fill(); q.fillStyle = '#030108'; rim(0.5, 2); q.fill(); return; } q.globalCompositeOperation = 'lighter';
    function vein(x, y, a, len, w, d, sd) { var n = 5, px = x, py = y; for (var j = 0; j < n; j++) { a += (hs(sd * 5 + j, d + 3) - 0.5) * 0.8; var nx = px + cos(a) * len / n, ny = py + sin(a) * len / n; [['#7a2aff', w * 2.4, 0.35], ['#b07aff', w, 0.95], ['#ffffff', w * 0.35, 0.9]].forEach(function (L) { q.strokeStyle = L[0]; q.lineWidth = Math.max(0.4, L[1] * (1 - j / n * 0.5)); q.globalAlpha = L[2]; q.beginPath(); q.moveTo(px, py); q.lineTo(nx, ny); q.stroke(); }); px = nx; py = ny; if (d < 2 && j > 0) vein(px, py, a + (j % 2 ? 0.8 : -0.8), len * 0.42, w * 0.55, d + 1, sd * 2 + j + 1); } } for (i = 0; i < 9; i++) vein(0, 0, i / 9 * PI * 2 + 0.3 * hs(i, 2), R * (0.78 + 0.24 * hs(i, 4)), 2.6, 0, i + 2); });
}
X.kind('e3fk_lance', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.16, u = t - HIT, k = V.calmN ? 1 : G.out(u01(u / 0.4)), hot = 1 - u01((u - 1.1) / 2.4), i, a, e, c = fkLance(), by, h; y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, R * 1.7, '#08030e', 0.55 * al, 0.62); put(g, fkMire(R, 0), x, y, k, k, al); put(g, fkMire(R, 1), x, y, k, k, al * (0.24 + 0.76 * hot) * (0.78 + 0.22 * sin(tm * 7)), 1); if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 10); i++) { a = i / 10 * PI * 2 + 0.2; e = al * k * (0.4 + 0.6 * hot); h = (26 + 30 * hs(i, 3)) * (sin(a) > 0 ? 0.45 : 1) * (0.8 + 0.2 * sin(tm * 4 + i)) * e; var px = x + cos(a) * R * 0.92, py = y + sin(a) * R * 0.57, sw = sin(tm * 3 + i * 2) * 9; g.save(); g.fillStyle = '#9a5aff'; g.globalAlpha *= 0.8; for (var j = 0; j < 2; j++) { g.beginPath(); g.moveTo(px - 5 + j * 1.2, py + 2); g.quadraticCurveTo(px - 3 + sw * 0.3, py - h * 0.6, px + sw, py - h); g.quadraticCurveTo(px + 4 + sw * 0.3, py - h * 0.5, px + 5 - j * 1.2, py + 2); g.fill(); g.fillStyle = '#120626'; g.globalAlpha = 1; } g.restore(); } if (!V.lite) G.embers(g, x, y, R * 2, 100, tm, 8, FK.h, 12, al); return; }      // 늪에서 일렁이는 그림자
  if (V.calmN) return; var lk = 1 - G.io(u01((t - 1.7) / 0.5)); if (u < 0) { by = y - 300 * (1 - Math.pow(t / HIT, 2)); G.streak(g, x + (by - y) * -0.18, by - 260, x + (by - y) * -0.06, by, 20, FK.v, 0.7); } else by = y + 8; if (lk > 0 && c) { g.save(); g.translate(x + (u < 0 ? (y - by) * 0.1 : 0), by); g.rotate(0.13 + (u > 0 ? sin(u * 55) * 0.09 * (1 - u01(u / 0.45)) + 0.015 * sin(tm * 6) : 0)); g.beginPath(); g.rect(-90, -260, 180, u < 0 ? 270 : 250); g.clip(); G.glow(g, 0, -100, 80, FK.v, 0.45 * lk, 1.5); put(g, c, 0, 10, p.big ? 1.02 : 0.86, p.big ? 1.02 : 0.86, lk); g.restore(); }
  if (u > 0) { e = u01(u / 0.55); G.ring(g, x, y, 14 + 118 * G.out(e), FK.v, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); if (u < 0.13) G.glow(g, x, y - 12, 96, '#ffffff', (1 - u / 0.13) * 0.8); for (i = 0; i < 10; i++) { a = (u - 0.03 * i) / 0.32; if (a > 0 && a < 1) { h = i / 10 * PI * 2; G.bolt(g, x, y - 20, x + cos(h) * 120, y - 34 + sin(h) * 96, FK.h, 1 - a, i * 3 + Math.floor(a * 4), { jit: 15, segs: 8, w: 2.8 * (1 - a) + 0.6, fork: 3 }); } } if (!V.lite) G.debris(g, x, y, u01(u / 1.1), 9, '#4a3a6a', { n: 12, r: R * 1.3, h: 78, s: 4.4, dark: '#0c0418' }); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('frank', big)], D0 = S.fall.delay;
  K.reg('frank', big, { motion: big ? '봉인을 풀고 짐승처럼 우는 창으로 싸우기' : '검은 창을 꽂고 창을 든 모습으로',
    cast: function (c) {
      con(c); c.dim(D0 + 1.0).castPose(FK.v).sfx('dark'); K.G.buzz(c, [12, 40, 12, 40, 12]);
      c.fx('fk_seal', { x: c.ux, y: c.uy, big: big, dur: D0 + 0.9 }); c.fx('fk_spear', { x: c.cx, y: c.cy, big: big, hit: D0, dur: D0 + 1.3 });
      if (big) { c.light(c.ux, c.uy, 24, FK.v, 0.6, D0); c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '봉인 해제.', s: c.dx < 0 ? -1 : 1, c: [FK.d, '#ffffff', FK.d], dur: D0 + 0.3 }); }
    },
    beat: function (c) {
      c.fx('e3fk_lance', { x: c.cx, y: c.cy, R: big ? 70 : 60, big: big, dur: 4.7 }); c.fx('e3fk_lance', { x: c.cx, y: c.cy, L: 1, up: 1, R: big ? 70 : 60, big: big, dur: 2.3 }); c.at(0.16, function (c2) { c2.boom('quakeHit').shake(0.36).stop(0.05); K.G.buzz(c2, [70, 30, 120]); });
      c.fx('fk_scar', { x: c.cx, y: c.cy, big: big, dur: 2.6 }); c.fx('fk_burst', { x: c.cx, y: c.cy, big: big, dur: 1.8 });
      c.hits(function (x, y) { c.burst(x, y, [FK.v, FK.p, FK.d], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.45 }); }, 8);
      c.boom('slam').sfx('thunder').shake(big ? 0.4 : 0.32).stop(big ? 0.08 : 0.06).flash(FK.p, big ? 0.09 : 0.06).light(c.cx, c.cy, 44, FK.v, 0.7, 0.5); K.G.buzz(c, [80, 40, 150]);
      if (big) c.at(0.18, function (c2) { c2.shake(0.2); });
    } });
});

// ── 뽀로로 (8.9.31 다듬기 · 붓은 K.G): 눈가루를 뿌리며 하늘로 솟은 썰매가 길게 미끄러져 내리꽂힌다. 눈이 왕관처럼 튀고 눈밭이 남아 천천히 녹는다.
//   각성은 통 하고 한 번 더 튕겨 떨어지고, 눈더미가 쌓였다 무너진다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var PR = { b: '#3a8ae8', bd: '#0a1a3a', bl: '#cfe8ff', w: '#ffffff', y: '#ffe14a', r: '#d8502a', rd: '#7a2a12', rl: '#ff9a6a', sn: ['#9cc0e4', '#e4f2ff', '#ffffff'] };
function prSled(g) {      // 썰매와 작은 탄 이 (오른쪽을 본다): 먹선 · 제 빛깔 · 밝은 면
  g.fillStyle = PR.bd; g.fillRect(-13, 1, 27, 5.4); g.fillRect(-14, 5.6, 30, 2.8); g.fillRect(13, 0, 3.4, 8);
  g.fillStyle = PR.r; g.fillRect(-12, 2, 25, 3.4); g.fillStyle = PR.rl; g.fillRect(-12, 2, 25, 1.1); g.fillStyle = PR.rd; g.fillRect(-13, 6.4, 28, 1.2); g.fillRect(13.8, 1, 1.6, 6);
  g.fillStyle = PR.bd; g.beginPath(); g.ellipse(0, -4.4, 7.2, 8.2, 0, 0, PI * 2); g.fill();
  g.fillStyle = PR.b; g.beginPath(); g.ellipse(0, -4.4, 6.2, 7.2, 0, 0, PI * 2); g.fill(); g.fillStyle = '#7ab8ff'; g.beginPath(); g.ellipse(-2.4, -7.6, 2.6, 2.2, -0.5, 0, PI * 2); g.fill();
  g.fillStyle = PR.w; g.beginPath(); g.ellipse(1.6, -2.4, 4, 5, 0, 0, PI * 2); g.fill();
  g.fillStyle = PR.y; g.beginPath(); g.moveTo(5, -6.4); g.lineTo(9.6, -5.2); g.lineTo(5, -3.8); g.fill();
  g.strokeStyle = PR.bd; g.lineWidth = 0.9; g.beginPath(); g.arc(2.4, -8.2, 1.8, 0, PI * 2); g.stroke();      // 안경
  g.fillStyle = '#ff9a2a'; g.beginPath(); g.ellipse(-0.6, -11, 5.4, 2.6, 0, PI, PI * 2); g.fill(); g.fillStyle = PR.y; g.fillRect(-5.8, -11.4, 10.8, 1.2);      // 모자
}
X.kind('pr_sled', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = f < 0.94 ? 1 : (1 - f) / 0.06, d = p.dir, k, q, cx, cy, an, ux, uy, x0, y0, i; if (!G) return;
  g.save(); g.globalAlpha *= a;
  if (p.hop) {      // 통 튕겨 올랐다 다시 떨어진다
    q = f; cx = x + d * 3 * sin(PI * q); cy = y - 4 - 46 * 4 * q * (1 - q); G.shadow(g, x, y + 4, 8 + 8 * Math.abs(2 * q - 1), 0.32);
    if (!V.lite) G.sparks(g, x, y, u01(f * 2), 5, PR.w, { n: 6, r: 18, up: 0.9, len: 4 });
    g.translate(cx, cy); g.rotate(d * (q - 0.5) * 1.6); g.scale(d * 1.45, 1.45); prSled(g); g.restore(); return;
  }
  ux = tx(p.ux); uy = tx(p.uy) - 8;
  if (f < 0.34) {      // 솟아오른다: 발밑의 눈가루와 위로 뻗는 흰 줄
    k = out(f / 0.3); G.streak(g, ux, uy, ux + d * 16 * k, uy - 150 * k, 3.2 * (1 - f / 0.34) + 0.6, PR.bl, 1 - f / 0.34);
    if (!V.lite) { G.dust(g, ux, uy + 16, f / 0.34, 3, 0.5, false, PR.sn); G.sparks(g, ux, uy + 8, f / 0.34, 9, PR.w, { n: 8, r: 20, up: 1.2, len: 5 }); }
  }
  q = Math.pow(u01((f - 0.26) / 0.66), 1.9); x0 = x - d * 104; y0 = Math.min(y - 150, V.cam.y - 10);
  G.shadow(g, x, y + 5, 7 + 13 * q, 0.16 + 0.24 * q); G.ring(g, x, y + 5, 26 - 8 * q, PR.bl, 0.35 + 0.4 * q, { w: 1.1 });      // 떨어질 자리
  if (f > 0.26) {
    cx = x0 + (x - x0) * q; cy = y0 + (y - 6 - y0) * q; an = atan2(y - y0, x - x0);
    G.streak(g, cx - cos(an) * (40 + 50 * q), cy - sin(an) * (40 + 50 * q), cx, cy, 5, PR.bl, 0.7); G.streak(g, cx - cos(an) * 26, cy - sin(an) * 26 - 4, cx, cy - 4, 1.4, PR.w, 0.8);
    if (!V.lite) for (i = 0; i < 6; i++) { k = (t * 3 + hs(i, 2)) % 1; G.glow(g, cx - cos(an) * (10 + 60 * k) + (hs(i, 4) - 0.5) * 10, cy - sin(an) * (10 + 60 * k) + (hs(i, 6) - 0.5) * 10, 2.4 + 2 * (1 - k), PR.w, 0.8 * (1 - k)); }      // 흩날리는 눈가루
    g.translate(cx, cy); g.scale(d * (1.1 + 0.4 * q), 1.1 + 0.4 * q); g.rotate((d > 0 ? an : PI - an) * 0.75); prSled(g);
  }
  g.restore();
} });
// 눈밭 (바닥): 떨어진 자리에 하얗게 깔렸다가 가장자리부터 천천히 녹는다. 작은 눈 둔덕과 반짝임
X.kind('pr_patch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, k = out(u01(t / 0.25)), melt = u01((t - (p.dur - 1.4)) / 1.4), R = p.r * k * (1 - 0.35 * melt), a = 1 - melt, gr, i, an, d, tw; if (!G || typeof document === 'undefined') return;
  g.save(); g.globalAlpha *= a; gr = g.createRadialGradient(x, y + 4, 0, x, y + 4, R); gr.addColorStop(0, '#ffffffe0'); gr.addColorStop(0.55, '#e4f2ffc8'); gr.addColorStop(0.82, '#bcd8f270'); gr.addColorStop(1, '#bcd8f200');
  g.fillStyle = gr; g.save(); g.translate(x, y + 4); g.scale(1, 0.72); g.translate(-x, -y - 4); g.fillRect(x - R, y + 4 - R, R * 2, R * 2); g.restore();
  for (i = 0; i < (V.lite ? 4 : 8); i++) { an = hs(i, 3) * PI * 2; d = R * (0.25 + 0.5 * hs(i, 5)); G.soft(g, x + cos(an) * d + 1, y + 6 + sin(an) * d * 0.7, 6, '#9cc0e4', 0.7, 0.6); G.soft(g, x + cos(an) * d, y + 4 + sin(an) * d * 0.7, 5.4, '#ffffff', 0.95, 0.6); }
  if (!V.lite) for (i = 0; i < 6; i++) { tw = sin(PI * ((t * 0.9 + hs(i, 7)) % 1)); G.flare(g, x + (hs(i, 9) - 0.5) * R * 1.4, y + 4 + (hs(i, 11) - 0.5) * R * 0.9, 4 * tw, PR.w, tw, 0); }
  g.restore();
} });
// 쿵: 눈이 왕관처럼 튀고 눈가루 고리가 퍼진다. 눈덩이가 구르고 눈송이가 내린다. 각성의 끝에는 눈더미가 쌓였다 무너진다
X.kind('pr_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.5), i, an, d, h, m; if (!G) return;
  if (t < 0.12) G.glow(g, x, y - 4, 40 + 20 * p.big, PR.w, (1 - t / 0.12) * 0.8);
  if (e < 1) {
    G.hit(g, x, y - 2, 24 + 8 * p.big, e, PR.bl, 3); G.splash(g, x, y + 2, 26 + 10 * p.big, e, 7, PR.w, 1);
    G.ring(g, x, y + 4, 12 + (50 + 16 * p.big) * out(e), PR.w, (1 - e) * (1 - e), { w: 4 * (1 - e) + 1, sq: 0.7 });
    for (i = 0; i < (V.lite ? 3 : 5); i++) { an = i / 5 * PI * 2 + 0.3; d = (30 + 26 * out(e)) * (1 + 0.3 * p.big); G.dust(g, x + cos(an) * d, y + 8 + sin(an) * d * 0.6, e, i + 2, 0.4 * (1 - e * 0.6), false, PR.sn); }      // 가운데는 비워 적이 보이게
    if (!V.lite) G.debris(g, x, y + 2, e, 11, '#ffffff', { n: 9 + 4 * p.big, r: 46 + 14 * p.big, h: 26, s: 3, dark: '#9cc0e4' });
  }
  if (p.pile) {      // 눈더미: 쌓였다가 (0.5초) 옆으로 무너진다
    h = t < 0.3 ? G.back(t / 0.3) : 1 - 0.75 * G.io(u01((t - 0.55) / 0.6)); m = u01((t - 0.55) / 0.6); g.save(); g.globalAlpha *= 0.9 * (1 - u01((t - 0.8) / 0.5));
    [[0, 0, 10 + 6 * m, 8 * h], [-7 - 7 * m, 2, 7, 6 * h], [8 + 7 * m, 2, 7, 6 * h], [0, -7 * h, 6.4, 6 * h]].forEach(function (q, j) { G.soft(g, x + q[0] + 1.5, y + 4 + q[1] + 2, q[2] * 1.5, PR.sn[0], 0.9, q[3] / q[2] / 1.2 + 0.3); G.soft(g, x + q[0], y + 2 + q[1], q[2] * 1.4, '#ffffff', 1, q[3] / q[2] / 1.2 + 0.3); });
    if (t < 0.5) G.flare(g, x + 5, y - 14 * h, 7 * sin(PI * t / 0.5), PR.w, 1, 0.4); g.restore();
  }
  if (t > 0.15 && !V.lite) G.drift(g, x, y + 10, 100, 90, tm, 13, ['#ffffff', '#e4f2ff'], 16, u01((t - 0.15) * 4) * u01((p.dur - t) / 0.8), { round: 1, s: 1.8, fall: 0.28, sway: 5 });
} });
// 눈 보호막을 받은 아군들 (한 조각이 모두): 발밑에서 오르는 얼음빛 고리와 머리맡의 반짝임
X.kind('pr_guard', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, Q = p.Q, j, px, py, k; if (!G) return;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 8; k = u01(f * 1.4 - j * 0.05);
    G.ring(g, px, py - 14 * out(k), 11, PR.bl, (1 - k) * 0.9, { w: 1.6, sq: 0.5 }); G.glow(g, px, py - 8, 13, PR.bl, 0.5 * sin(PI * k)); if (k > 0.3) G.flare(g, px + 6, py - 18, 6 * sin(PI * u01((k - 0.3) / 0.7)), PR.w, 1, 0.3); }
} });
// 빈 썰매 (탄 이 없이): 내리꽂힌 뒤 혼자 미끄러져 가는 썰매
function prBare(g) {
  g.fillStyle = PR.bd; g.fillRect(-13, 1, 27, 5.4); g.fillRect(-14, 5.6, 30, 2.8); g.fillRect(13, 0, 3.4, 8);
  g.fillStyle = PR.r; g.fillRect(-12, 2, 25, 3.4); g.fillStyle = PR.rl; g.fillRect(-12, 2, 25, 1.1); g.fillStyle = PR.rd; g.fillRect(-13, 6.4, 28, 1.2); g.fillRect(13.8, 1, 1.6, 6);
  g.strokeStyle = PR.bd; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(13, 7); g.quadraticCurveTo(20, 6, 18, -3); g.stroke(); g.strokeStyle = PR.rl; g.lineWidth = 1.1; g.beginPath(); g.moveTo(13, 7); g.quadraticCurveTo(20, 6, 18, -3); g.stroke();      // 말린 앞코
  g.fillStyle = PR.bd; g.fillRect(-9, -3, 2.4, 5); g.fillRect(4, -3, 2.4, 5); g.fillRect(-10, -4.4, 18, 2.2); g.fillStyle = PR.y; g.fillRect(-9, -4, 16, 1);      // 손잡이 가로대
}
// 눈 왕관: 내리꽂힌 자리에서 눈 기둥이 둥글게 높이 솟았다 주저앉는다 (본보기만큼 화면을 채우는 한 덩이)
X.kind('e3pr_crown', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, n = V.lite ? 8 : 12, i, j, an, bx, by, h, w, k, e = f, up = e < 0.25 ? out(e / 0.25) : 1 - G.io(u01((e - 0.25) / 0.75)) * 0.92, R = p.r * (0.6 + 0.4 * out(e)), al = e < 0.7 ? 1 : (1 - e) / 0.3, m; if (!G) return;
  g.save(); g.globalAlpha *= al;
  for (j = 0; j < n; j++) {      // 뒤쪽 눈 기둥부터 그려 앞이 덮는다. 가운데는 비워 적이 보인다
    i = j < n / 2 ? j : n - 1 - (j - (n >> 1)); an = PI + PI * (j < n / 2 ? (j + 0.5) / (n / 2) : 0) ; an = j < n / 2 ? PI + PI * (j + 0.5) / (n / 2) : PI * (j - n / 2 + 0.5) / (n / 2);
    bx = x + cos(an) * R; by = y + 5 + sin(an) * R * 0.55; h = (p.h || 58) * up * (0.65 + 0.5 * hs(j, 3)); w = 8 + 4 * hs(j, 5); k = cos(an) * 14 * e;
    for (m = 0; m < 4; m++) { G.soft(g, bx + k * m / 3 + 1.5, by - h * m / 3 + 1.5, w * (1.15 - 0.2 * m), PR.sn[0], 0.85, 1); G.soft(g, bx + k * m / 3, by - h * m / 3 - 1, w * (1.05 - 0.2 * m), PR.w, 0.98, 1); }
    if (!V.lite && e < 0.6) G.glow(g, bx + k, by - h - 5, 3, PR.w, 0.9 * (1 - e / 0.6));
  }
  g.restore();
} });
// 미끄러진 자국 (바닥): 패인 눈 구덩이와 두 줄 썰매 골이 눈밭 위에 끝까지 남는다
X.kind('e3pr_track', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = u01(t / 0.12) * u01((p.dur - t) / 0.9), d = p.dir, q = out(u01((t - 0.1) / 0.7)), L = p.len * q, i, an, r0, r1; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.soft(g, x, y + 5, 22, '#5a84b4', 0.55, 0.6); G.soft(g, x, y + 4, 13, '#34588a', 0.5, 0.6);      // 패인 자리의 그늘
  g.lineCap = 'round';
  for (i = 0; i < 9; i++) { an = i / 9 * PI * 2 + 0.2; r0 = 12 + 3 * hs(i, 2); r1 = 24 + 14 * hs(i, 4); g.strokeStyle = '#6a94c4'; g.globalAlpha = a * 0.75; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + cos(an) * r0, y + 5 + sin(an) * r0 * 0.6); g.lineTo(x + cos(an + 0.16) * r1, y + 5 + sin(an + 0.16) * r1 * 0.6); g.stroke(); }      // 눈에 간 금
  g.globalAlpha = a;
  for (i = -1; i <= 1; i += 2) {      // 썰매 날이 판 두 줄 골과 밝은 눈 둑
    g.strokeStyle = '#4a74a8'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + d * 8, y + 5 + i * 3.4); g.lineTo(x + d * (8 + L), y + 5 + i * 3.4); g.stroke();
    g.strokeStyle = '#ffffff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + d * 8, y + 5 + i * 5.6); g.lineTo(x + d * (8 + L), y + 5 + i * 5.6); g.stroke();
  }
  g.restore();
} });
// 혼자 가는 썰매: 눈을 양옆으로 높이 가르며 미끄러지다 눈 둔덕에 콕 박혀 기울어 선다
X.kind('e3pr_skid', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, d = p.dir, q = out(u01(t / 0.7)), sx = x + d * (8 + p.len * q), sy = y + 2, v = 1 - u01(t / 0.7), a = u01((p.dur - t) / 0.5), i, k, m; if (!G) return;
  g.save(); g.globalAlpha *= a;
  if (v > 0.02) for (i = 0; i < (V.lite ? 5 : 10); i++) {      // 뒤로 높이 솟는 눈 날개
    k = (i + 0.5) / 10; m = sin(PI * k);
    G.soft(g, sx - d * (6 + 44 * k), sy + 2 - 46 * m * v - 4, (5 + 9 * m) * (0.6 + 0.4 * v), PR.sn[0], 0.5 * v, 0.9); G.soft(g, sx - d * (4 + 42 * k), sy - 46 * m * v - 6, (4 + 8 * m) * (0.6 + 0.4 * v), PR.w, 0.85 * v, 0.9);
  }
  if (v > 0.02 && !V.lite) G.sparks(g, sx - d * 6, sy + 2, (t * 2.2) % 1, 7, PR.w, { n: 7, r: 26, up: 1.1, len: 5 });
  if (t > 0.6) { k = out(u01((t - 0.6) / 0.25)); G.soft(g, sx + d * 12, sy + 5, 13 * k, PR.sn[0], 0.9, 0.62); G.soft(g, sx + d * 11, sy + 3, 11 * k, PR.w, 1, 0.6); G.soft(g, sx + d * 17, sy + 5, 7 * k, PR.w, 1, 0.6); }      // 박힌 눈 둔덕
  g.save(); g.translate(sx, sy - 2); g.rotate(d * (t > 0.6 ? -0.42 * G.back(u01((t - 0.6) / 0.3)) : 0.06 * sin(t * 40) * v)); g.scale(d * 1.05, 1.05); prBare(g); g.restore();
  if (t > 0.7 && t < 1.3) G.flare(g, sx + d * 4, sy - 16, 8 * sin(PI * (t - 0.7) / 0.6), PR.w, 1, 0.4);
  g.restore();
} });
// 눈밭 (한 번 구워 둔다): 폭신하게 쌓인 눈, 푸른 그늘, 움푹한 썰매 자국과 눈송이 무늬
function prSnow(R) {
  return bake('pr_snow' + R, R * 2.7, R * 1.9, R * 1.35, R * 0.92, function (q) { var i, a, r; function rim(k, dy) { q.beginPath(); var n = 15; for (i = 0; i <= n; i++) { a = i / n * PI * 2; r = R * k * (0.94 + 0.1 * hs(i % n, 2)); var a2 = (i - 0.5) / n * PI * 2, r2 = r * 1.12, p = [cos(a) * r, sin(a) * r * 0.62 + dy]; if (!i) q.moveTo(p[0], p[1]); else q.quadraticCurveTo(cos(a2) * r2, sin(a2) * r2 * 0.62 + dy, p[0], p[1]); } q.closePath(); } q.fillStyle = '#1a3a5a50'; rim(1.06, 7); q.fill(); q.fillStyle = '#6a9ad0'; rim(1.02, 5); q.fill(); q.fillStyle = '#a8cdf0'; rim(1, 2.4); q.fill(); var gr = q.createRadialGradient(-R * 0.3, -R * 0.3, 0, 0, 0, R * 1.1); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.7, '#f2f9ff'); gr.addColorStop(1, '#d4e8fb'); q.fillStyle = gr; rim(0.98, -1); q.fill(); for (i = 0; i < 16; i++) { a = hs(i, 4) * PI * 2; r = R * 0.82 * sqrt(hs(i, 5)); var z = 8 + 15 * hs(i, 6); q.fillStyle = '#c2dcf4'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r * 0.62 + 1.6, z, z * 0.34, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r * 0.62, z * 0.96, z * 0.3, 0, 0, PI * 2); q.fill(); } });
}
function prMan(k) {      // 눈사람: 둥근 세 덩이(또는 두 덩이), 당근 코, 나뭇가지 팔, 목도리와 털모자
  return bake('pr_man' + k, 74, 92, 37, 86, function (q) { var C = [['#e8343a', '#a81a24'], ['#3a8ae8', '#1a4a9a'], ['#ffc83a', '#c8841a']][k], i; function ball(y, r) { q.fillStyle = '#3a5a8a'; q.beginPath(); q.arc(0, y, r + 1.2, 0, PI * 2); q.fill(); var gr = q.createRadialGradient(-r * 0.35, y - r * 0.4, r * 0.1, 0, y, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.65, '#f0f7ff'); gr.addColorStop(1, '#a8c8ec'); q.fillStyle = gr; q.beginPath(); q.arc(0, y, r, 0, PI * 2); q.fill(); } for (i = -1; i <= 1; i += 2) { [['#3a2210', 3], ['#8a5a30', 1.5]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(i * 15, -34); q.lineTo(i * 31, -47); q.moveTo(i * 25, -42); q.lineTo(i * 32, -40); q.moveTo(i * 26, -43); q.lineTo(i * 27, -51); q.stroke(); }); } ball(-20, 20); ball(-54, 14.5); q.fillStyle = C[1]; q.beginPath(); q.ellipse(0, -41, 14.4, 5.4, 0, 0, PI * 2); q.fill(); q.fillStyle = C[0]; q.beginPath(); q.ellipse(0, -42.4, 13.6, 4.2, 0, 0, PI * 2); q.fill(); q.fillStyle = C[1]; q.fillRect(4, -41, 7, 18); q.fillStyle = C[0]; q.fillRect(4.8, -41, 5.2, 16.6); q.fillStyle = '#20283a'; [-5, 5].forEach(function (x) { q.beginPath(); q.arc(x, -57, 1.9, 0, PI * 2); q.fill(); }); [-27, -19, -11].forEach(function (y) { q.beginPath(); q.arc(-2, y, 1.9, 0, PI * 2); q.fill(); }); q.fillStyle = '#b8480a'; q.beginPath(); q.moveTo(-1, -54.6); q.lineTo(13, -50.4); q.lineTo(-1, -49.4); q.fill(); q.fillStyle = '#ff8a2a'; q.beginPath(); q.moveTo(0, -53.8); q.lineTo(12, -50.6); q.lineTo(0, -50.6); q.fill(); q.strokeStyle = '#20283a'; q.lineWidth = 1.2; q.beginPath(); q.arc(-1, -50, 6, 0.9, 2.2); q.stroke(); q.fillStyle = C[1]; q.beginPath(); q.moveTo(-13.6, -61); q.quadraticCurveTo(-12, -82, 0, -81); q.quadraticCurveTo(12, -82, 13.6, -61); q.fill(); q.fillStyle = C[0]; q.beginPath(); q.moveTo(-12.4, -62); q.quadraticCurveTo(-11, -79.6, 0, -79.6); q.quadraticCurveTo(11, -79.6, 12.4, -62); q.fill(); q.fillStyle = '#8ab0dc'; q.fillRect(-15.4, -65.4, 30.8, 7); q.fillStyle = '#ffffff'; q.fillRect(-14.4, -64.6, 28.8, 5); q.fillStyle = '#8ab0dc'; q.beginPath(); q.arc(0, -81, 4.8, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(-0.4, -81.6, 3.8, 0, PI * 2); q.fill(); });
}
function prShade(R) {      // 눈밭에 얹는 푸른 그늘 (같은 모양)
  var s = prSnow(R); return s && bake('pr_shade' + R, s.w, s.h, s.ox, s.oy, function (q) { q.drawImage(s, -s.ox, -s.oy, s.w, s.h); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#4a7ec4'; q.fillRect(-s.ox, -s.oy, s.w, s.h); });
}
X.kind('e3pr_snow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.back(u01(t / 0.3)), i, a, h, e, n = p.big ? 5 : 3, q; y += 6;
  if (!p.up) { G.soft(g, x, y, R * 1.5, '#14304e', 0.35 * al, 0.62); put(g, prSnow(R), x, y, k, k, al * 0.94); put(g, prShade(R), x, y, k, k, 0.4 * al); for (i = 0; i < n; i++) { a = [-2.72, -0.42, -1.57, -2.1, -1.04][i]; h = V.calmN ? 1 : G.back(u01((t - 0.55 - i * 0.12) / 0.32)); if (h <= 0.02) continue; q = Math.abs(sin(tm * 5 + i * 1.3)) * 3.4; put(g, prMan(i % 3), x + cos(a) * R * 1.3, y - 12 + sin(a) * R * 0.5 - q * (t > 1.2 ? 1 : 0), (0.84 + 0.06 * sin(tm * 10 + i)) * (1.4 - 0.4 * h), 0.84 * h, al); } return; }      // 눈사람 친구들이 퐁 솟아 폴짝거린다
  if (V.calmN) return; for (i = 0; i < 26; i++) { e = t / (0.75 + 0.45 * hs(i, 2)); if (e >= 1) continue; a = i / 26 * PI * 2; var r = R * (0.5 + 1.1 * hs(i, 3)) * G.out(e), yy = y + sin(a) * r * 0.62 - (70 + 110 * hs(i, 4)) * 4 * e * (1 - e) * (p.big ? 1.15 : 1), z = (4 + 9 * hs(i, 5)) * (1 - 0.4 * e); g.save(); g.fillStyle = '#7aa8dc'; g.beginPath(); g.arc(x + cos(a) * r, yy, z + 1, 0, PI * 2); g.fill(); g.fillStyle = '#eaf5ff'; g.beginPath(); g.arc(x + cos(a) * r, yy, z, 0, PI * 2); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + cos(a) * r - z * 0.25, yy - z * 0.3, z * 0.6, 0, PI * 2); g.fill(); g.restore(); }      // 하늘로 튄 눈덩이
  e = u01(t / 0.55); if (e < 1) { G.ring(g, x, y, 14 + R * 1.7 * G.out(e), '#ffffff', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); G.ring(g, x, y, 10 + R * 1.2 * G.out(e), '#8ad0ff', (1 - e), { w: 3, sq: 0.62 }); } G.drift(g, x, y + 10, 220, 230, tm, 8, ['#ffffff', '#e0f2ff'], V.lite ? 14 : 34, u01(t * 2) * u01((p.dur - t) / 0.8), { s: 2.4, fall: 0.26, sway: 9, round: 1 });      // 펑펑 내리는 눈
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('pororo', big)], B = S.beats, D0 = S.fall.delay;
  K.reg('pororo', big, { motion: big ? '썰매가 튕기며 두 번 내리꽂기' : '썰매를 타고 하늘에서 미끄러져 내리꽂기',
    cast: function (c) {
      con(c); var d = c.dx >= 0 ? 1 : -1; c.sfx('swoosh').dim(D0 + (big ? 1.0 : 0.6)); K.G.buzz(c, [14, 40, 14]);
      c.fx('pr_sled', { x: c.cx, y: c.cy, ux: c.ux, uy: c.uy, dir: d, dur: D0 + 0.03 }); if (!c.calm) c.pose('hop', 0.3, 5);
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '한 번 더!' : '간다아!', s: d, dur: 0.7 });
    },
    beat: function (c, i, L) {
      var d = c.dx >= 0 ? 1 : -1, Q = [];
      if (!i) c.fx('pr_patch', { x: c.cx, y: c.cy, r: big ? 56 : 52, dur: 3.6 });
      c.fx('e3pr_crown', { x: c.cx, y: c.cy, r: L ? 40 : 30, h: L ? 66 : 44, dur: L ? 0.95 : 0.6 });
      if (L) { c.fx('e3pr_track', { x: c.cx, y: c.cy, dir: d, len: 30, dur: 3.3 }); c.fx('e3pr_skid', { x: c.cx, y: c.cy, dir: d, len: 30, dur: 2.9 }); }
      if (L) { c.fx('e3pr_snow', { x: c.cx, y: c.cy, R: big ? 74 : 62, big: big, dur: 4.8 }); c.fx('e3pr_snow', { x: c.cx, y: c.cy, L: 1, up: 1, R: big ? 74 : 62, big: big, dur: 4.8 }); }
      c.fx('pr_boom', { x: c.cx, y: c.cy, big: i ? 1 : 0, pile: big && L ? 1 : 0, dur: big && L ? 2.2 : 1.8 });
      if (big && !i) c.fx('pr_sled', { x: c.cx, y: c.cy, dir: d, hop: 1, dur: B[1] - B[0] });
      c.hits(function (x, y) { c.burst(x, y, [PR.w, PR.bl, PR.b], c.lite ? 2 : 5, { spd: 60, up: 40, life: 0.5 }); }, 8);
      if (!i) { c.who(true, function (x, y) { Q.push([x, y]); }, 8); if (Q.length) c.fx('pr_guard', { x: Q[0][0], y: Q[0][1], Q: Q, d: 0.15, dur: 0.9 }); }
      c.boom('slam').shake(L ? 0.32 : 0.2).stop(L ? 0.06 : 0.03).flash(PR.w, L ? 0.07 : 0.04).light(c.cx, c.cy, 40, PR.bl, 0.7, 0.4); K.G.buzz(c, L ? [70, 40, 120] : 40);
    } });
});

// ── 크롱 (8.9.34 다시 그림 · 붓은 sk2_gfx.js 의 K.G): "크롱!" 엉덩이를 흔들다 굵은 초록 꼬리를 한 바퀴씩 크게 휘두른다. 꼬리 끝을 따라 풀빛 바람이 돌고 잘린 풀잎이 난다.
//   각성은 쿵쿵쿵 발을 구를 때마다 세 발가락 발자국이 찍힌다. 끝나면 둥글게 쓸린 자리에 풀잎이 천천히 내려앉는다. 점 그림이던 꼬리 · 흙 · 잎을 붓의 결로 다시 그렸다. 박자와 숫자는 그대로 ──
(function () {
var M = DS.ultMotion, CR = { g: '#5ac85a', d: '#0e3a1a', l: '#b6f08c', w: '#e0ffd8', y: '#ffe37e', p: '#ffe0e8' };
function crLeaf(g, x, y, rot, s, gold) {      // 풀잎 한 장: 어두운 테 · 제 빛깔 · 밝은 반쪽
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = CR.d; g.beginPath(); g.ellipse(0, 0, s * 1.25, s * 0.62, 0, 0, PI * 2); g.fill(); g.fillStyle = gold ? '#ffb83a' : '#43bd48'; g.beginPath(); g.ellipse(0, 0, s, s * 0.42, 0, 0, PI * 2); g.fill(); g.fillStyle = gold ? CR.y : CR.l; g.beginPath(); g.ellipse(-s * 0.1, -s * 0.12, s * 0.7, s * 0.16, 0, 0, PI * 2); g.fill(); g.restore();
}
// 꼬리: 몸에서 뻗어 끝이 앞서 도는 굵은 초록 꼬리 (어두운 테 · 초록 등 · 밝은 배 · 등의 작은 돌기). pre 는 엉덩이를 흔드는 동안의 살랑거림
X.kind('cr_tail', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return;
  var t = V.calmN ? 0.3 : f, d = p.dir, a = p.pre ? u01(f * 6) * u01((1 - f) * 6) : u01((1 - f) * 4), r = p.r * (p.pre ? 0.6 : 0.8 + 0.2 * out(t * 4)), tip = p.pre ? p.ang + PI + sin(t * 22) * 0.55 : p.ang + d * PI * 2 * (1.25 - 0.25 * t) * t, n = 12, L = [], R = [], B = [], i, u, z, rr, w, cz, sz, nx, ny, px, py;
  for (i = 0; i <= n; i++) { u = i / n; z = tip - d * (1 - u) * (p.pre ? 0.5 : 1.1); rr = 4 + (r - 4) * u; w = (p.fin ? 8.4 : 6.8) * (1 - u * 0.86) + 0.9; cz = cos(z); sz = sin(z); px = cz * rr; py = sz * rr * 0.62; nx = -sz; ny = cz * 0.62; L.push([px + nx * w, py + ny * w]); R.push([px - nx * w, py - ny * w]); B.push([px - nx * w * 0.35 * d, py - ny * w * 0.35 * d, w]); }
  function shape(k, col) { g.fillStyle = col; g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](B[i][0] + (L[i][0] - B[i][0]) * k + 0, B[i][1] + (L[i][1] - B[i][1]) * k); for (i = n; i >= 0; i--) g.lineTo(B[i][0] + (R[i][0] - B[i][0]) * k, B[i][1] + (R[i][1] - B[i][1]) * k); g.closePath(); g.fill(); }
  g.save(); g.translate(x, y - 2); g.globalAlpha *= a;
  if (!p.pre) { G.slash(g, 0, 4, tip - d * 0.9, r * 1.5, Math.min(0.5, f * 0.9 + 0.1), CR.d, { arc: 3.0, w: 0.34, dir: d, sq: 0.62, stay: 0.5, tail: 0.3 }); G.slash(g, 0, 4, tip - d * 0.9, r * 1.42, Math.min(0.5, f * 0.9 + 0.1), CR.g, { arc: 2.9, w: 0.32, dir: d, sq: 0.62, stay: 0.5, tail: 0.3 }); G.slash(g, 0, 4, tip - d * 0.7, r * 1.05, Math.min(0.5, f * 0.9 + 0.1), CR.w, { arc: 2.4, w: 0.2, dir: d, sq: 0.62, stay: 0.5, tail: 0.3 }); }      // 꼬리 끝을 따르는 풀빛 바람
  g.lineJoin = 'round'; shape(1.28, CR.d); shape(1, CR.g);
  g.fillStyle = CR.l; g.beginPath(); for (i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](B[i][0], B[i][1]); for (i = n; i >= 0; i--) g.lineTo(B[i][0] + (d > 0 ? R : L)[i][0] * 0 + ((d > 0 ? R : L)[i][0] - B[i][0]) * 0.78, B[i][1] + ((d > 0 ? R : L)[i][1] - B[i][1]) * 0.78); g.closePath(); g.fill();      // 밝은 배
  g.fillStyle = CR.y; for (i = 2; i < n - 1; i += 2) { var q = d > 0 ? L[i] : R[i], q2 = d > 0 ? L[i + 1] : R[i + 1]; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo((q[0] + q2[0]) / 2 + (q[0] - B[i][0]) * 0.5, (q[1] + q2[1]) / 2 + (q[1] - B[i][1]) * 0.5); g.lineTo(q2[0], q2[1]); g.fill(); }      // 등의 돌기
  if (!p.pre) G.flare(g, cos(tip) * r, sin(tip) * r * 0.62, 6, CR.w, 0.8, tip);
  g.restore();
} });
// 발 구름과 끝내기의 땅 울림 (조각 이름 cr_turf 는 t_sk2ember 가 센다): 퍼지는 고리와 튀는 흙, 통통 튀는 풀잎. 끝내기(fin)는 큰 고리 둘과 불티
X.kind('cr_turf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var i, an;
  if (p.fin) { G.ring(g, x, y + 6, 10 + p.r * 1.3 * out(f), CR.g, (1 - f) * (1 - f), { w: 4.4 * (1 - f) + 1 }); G.ring(g, x, y + 6, 8 + p.r * 0.9 * out(f), CR.w, (1 - f) * 0.7, { w: 1.6 }); if (!V.lite) G.sparks(g, x, y, f, 5, CR.w, { n: 12, r: p.r, up: 0.6, len: 6 }); if (f < 0.25) G.glow(g, x, y, p.r * 0.9, CR.w, (1 - f / 0.25) * 0.35); return; }
  G.ring(g, x, y + 6, 6 + p.r * out(f), CR.w, (1 - f) * (1 - f), { w: 3 * (1 - f) + 0.8 }); G.ring(g, x, y + 6, 4 + p.r * 0.6 * out(f), CR.g, (1 - f) * 0.7, { w: 1.4 });
  if (f < 0.3) G.glow(g, x + (p.i % 2 ? 6 : -6), y + 8, 12, CR.w, (1 - f / 0.3) * 0.6, 0.6);
  if (!V.lite) { G.debris(g, x, y + 6, f, p.i + 7, '#7a6a4a', { n: 5, r: 22, h: 13, s: 2.2, dark: '#3a2e1e' }); for (i = 0; i < 4; i++) { an = i * 1.6 + p.i; crLeaf(g, x + cos(an) * (8 + 18 * out(f)), y + 6 + sin(an) * (5 + 11 * out(f)) - 14 * 4 * f * (1 - f), an + f * 8, 2.6, 0); } }
} });
// 바닥: 발자국 셋(각성)과 둥글게 쓸린 자리. 꼬리가 돈 만큼 풀이 눕고, 끝난 뒤 천천히 옅어진다
X.kind('e3cr_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cut) return; var t = f * p.dur, fo = u01((p.dur - t) / 1.0) * u01(t * 8), now = V.gclk, i, j, px, py, e, R;
  g.save(); g.globalAlpha *= fo;
  for (i = 0; i < (a.st ? a.st.length : 0); i++) { e = u01((now - a.st[i]) / 0.12); px = x + (i % 2 ? 7 : -7) + (i === 2 ? 0 : 0); py = y + 9 + (i === 2 ? 4 : 0);      // 세 발가락 발자국
    g.save(); g.translate(px, py); g.scale(1 + 0.3 * (1 - e), 0.62 * (1 + 0.3 * (1 - e))); g.fillStyle = '#10200e'; g.globalAlpha *= 0.75; g.beginPath(); g.ellipse(0, 1, 4.4, 4, 0, 0, PI * 2); g.fill(); for (j = -1; j <= 1; j++) { g.beginPath(); g.ellipse(j * 3.4, -4.6 - (j ? 0 : 1.2), 1.7, 2.3, j * 0.3, 0, PI * 2); g.fill(); } g.restore(); }
  for (i = 0; i < (a.sw ? a.sw.length : 0); i++) { e = out(u01((now - a.sw[i][0]) / 0.3)); R = a.sw[i][1] * 1.1;      // 쓸린 고리: 눕는 풀의 밝은 띠와 어두운 가장자리
    g.save(); g.translate(x, y + 5); g.scale(1, 0.62); g.lineCap = 'round'; g.strokeStyle = '#2a1c0c'; g.globalAlpha *= 0.62; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, R, a.sw[i][2], a.sw[i][2] + a.sw[i][3] * PI * 2 * e, a.sw[i][3] < 0); g.stroke(); g.strokeStyle = '#6a4e2a'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, R, a.sw[i][2], a.sw[i][2] + a.sw[i][3] * PI * 2 * e, a.sw[i][3] < 0); g.stroke(); g.strokeStyle = '#a8e87a'; g.globalAlpha *= 0.9; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, R - 1, a.sw[i][2], a.sw[i][2] + a.sw[i][3] * PI * 2 * e, a.sw[i][3] < 0); g.stroke(); g.restore(); }
  g.restore();
} });
// 잘린 풀잎: 꼬리를 따라 바깥으로 휘어 날았다가 천천히 내려앉는다 (끝내기의 것은 cr_leaves, 그 앞의 것은 cr_after: 같은 그림)
function crLeaves(g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, e = u01(t / 0.5), n = V.lite ? 7 : p.fin ? (p.a.big ? 18 : 13) : 6, i, q, z, r, h, R = p.r;
  for (i = 0; i < n; i++) { q = u01(t / (p.dur * (0.62 + 0.38 * hs(i, 3)))); if (q >= 1) continue; z = i * 2 * PI / n + p.dir * out(q) * 1.5 + hs(i, 5); r = R * (0.5 + (p.fin ? 1.0 : 0.6) * out(q)) * (0.8 + 0.4 * hs(i, 7)); h = sin(Math.pow(q, 0.6) * PI) * (10 + hs(i, 9) * (p.fin ? 30 : 14));
    g.save(); g.globalAlpha *= u01(q * 8) * (1 - q * q); crLeaf(g, x + r * cos(z), y + 6 + r * sin(z) * 0.6 - h, z + q * 9 + i, 2.6 + 1.4 * hs(i, 11), !(i % 4)); g.restore(); }
}
X.kind('cr_after', { L: 1, ink: true, draw: crLeaves }); X.kind('cr_leaves', { L: 1, ink: true, draw: crLeaves });
// 끝내기의 땅 (바닥): 꼬리가 판 골 바깥으로 금이 가고 흙덩이가 밀려 쌓인다. 끝까지 남았다 옅어진다
X.kind('e3cr_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, a = u01(t / 0.1) * u01((p.dur - t) / 1.0), k = out(u01(t / 0.25)), R = p.r * 1.1, i, an, r1, mx, my;
  g.save(); g.globalAlpha *= a; g.translate(x, y + 5); g.scale(1, 0.62); g.lineCap = 'round';
  G.soft(g, 0, 0, R * 1.5, '#1a2a10', 0.32, 1);      // 눌린 풀의 그늘
  for (i = 0; i < 11; i++) { an = i / 11 * PI * 2 + 0.3 * hs(i, 2); r1 = R + (10 + 16 * hs(i, 4)) * k; mx = cos(an + 0.12) * (R + r1) / 2; my = sin(an + 0.12) * (R + r1) / 2;
    g.strokeStyle = '#1e1408'; g.globalAlpha = a * 0.8; g.lineWidth = 2.2; g.beginPath(); g.moveTo(cos(an) * R, sin(an) * R); g.lineTo(mx, my); g.lineTo(cos(an - 0.06) * r1, sin(an - 0.06) * r1); g.stroke();
    g.strokeStyle = '#b6f08c'; g.globalAlpha = a * 0.5; g.lineWidth = 0.8; g.beginPath(); g.moveTo(cos(an) * R + 1, sin(an) * R - 1); g.lineTo(mx + 1, my - 1); g.stroke(); }
  g.globalAlpha = a;
  for (i = 0; i < (V.lite ? 6 : 12); i++) { an = i / 12 * PI * 2 + 0.26; r1 = R + 7 + 5 * hs(i, 6); g.fillStyle = '#2e2010'; g.beginPath(); g.ellipse(cos(an) * r1, sin(an) * r1 + 1.4, 3.6 + 2 * hs(i, 8), 3.4, 0, 0, PI * 2); g.fill(); g.fillStyle = '#7a5c34'; g.beginPath(); g.ellipse(cos(an) * r1, sin(an) * r1, 3 + 2 * hs(i, 8), 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = '#a8865a'; g.beginPath(); g.ellipse(cos(an) * r1 - 0.8, sin(an) * r1 - 1, 1.6, 1.1, 0, 0, PI * 2); g.fill(); }      // 밀려 쌓인 흙덩이
  g.restore();
} });
// 끝내기의 큰 바람: 꼬리가 지나간 둘레로 초록 바람이 한 번 더 크게 돌고, 흙먼지가 둥글게 일어 천천히 가라앉는다
X.kind('e3cr_gust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return; var t = f * p.dur, e = u01(t / 0.55), d = p.dir, R = p.r, i, an, q;
  if (e < 1) { g.save(); g.translate(x, y + 2);
    G.slash(g, 0, 4, p.ang + d * (1.2 + 3.4 * out(e)), R * (1.5 + 0.35 * e), 0.18 + 0.5 * e, CR.g, { arc: 3.6, w: 0.26, dir: d, sq: 0.62, stay: 0.4, tail: 0.4 });
    G.slash(g, 0, 4, p.ang + PI + d * (1.2 + 3.4 * out(e)), R * (1.5 + 0.35 * e), 0.18 + 0.5 * e, CR.l, { arc: 3.0, w: 0.2, dir: d, sq: 0.62, stay: 0.4, tail: 0.4 });
    G.slash(g, 0, 4, p.ang + PI / 2 + d * (1.2 + 3.0 * out(e)), R * (1.1 + 0.3 * e), 0.18 + 0.5 * e, CR.w, { arc: 2.4, w: 0.14, dir: d, sq: 0.62, stay: 0.4, tail: 0.4 });
    g.restore(); }
  q = u01(t / p.dur);
  for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + 0.4 + d * q * 0.5; G.dust(g, x + cos(an) * (R * 1.35 + 14 * out(q)), y + 8 + sin(an) * (R * 1.35 + 14 * out(q)) * 0.6, q, i + 3, 0.6 * (1 - q * q), false); }
  if (!V.lite && t < 0.7) G.debris(g, x, y + 4, t / 0.7, 9, '#7a5c34', { n: 12, r: R * 1.7, h: 30, s: 3, dark: '#2e2010' });
} });
// 맞은 자리들 (한 조각이 모두 그린다): 작은 풀빛 별과 고리
X.kind('e3cr_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, j, px, py; if (!G || p.a.cut) return;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 1; G.flare(g, px, py, 4 + (p.fin ? 12 : 8) * (1 - f), j % 2 ? CR.w : CR.y, 1 - f, j + f * 2); G.ring(g, px, py + 8, 4 + (p.fin ? 18 : 12) * out(f), CR.g, (1 - f) * (1 - f), { w: 2 * (1 - f) + 0.6 }); if (!V.lite) G.sparks(g, px, py, f, j + 3, CR.w, { n: p.fin ? 7 : 4, r: p.fin ? 22 : 15, up: 0.6, len: 4 }); }
} });
// 아기 공룡의 커다란 발 (한 번 구워 둔다 · 발바닥이 원점): 통통한 초록 다리, 둥근 발톱 셋, 노란 배 빛깔의 발등
function crFoot() {
  return bake('cr_foot', 190, 230, 95, 210, function (q) { var gr, i, ink = '#0c3a14'; function leg(m) { q.beginPath(); q.moveTo(-38 - m, -210); q.bezierCurveTo(-44 - m, -120, -52 - m, -84, -66 - m, -40); q.bezierCurveTo(-82 - m, -12, -72 - m, 4 + m, -40, 5 + m); q.lineTo(44, 5 + m); q.bezierCurveTo(74 + m, 4 + m, 80 + m, -14, 64 + m, -42); q.bezierCurveTo(48 + m, -86, 44 + m, -124, 42 + m, -210); q.closePath(); } q.shadowColor = '#8aff7a'; q.shadowBlur = 12; q.fillStyle = ink; leg(2); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-66, 0, 66, 0); gr.addColorStop(0, '#b0f08a'); gr.addColorStop(0.3, '#6ad45a'); gr.addColorStop(0.75, '#3aa444'); gr.addColorStop(1, '#1e7030'); q.fillStyle = gr; leg(0); q.fill(); q.fillStyle = '#48b44c'; [[-20, -150, 12], [18, -120, 15], [-26, -96, 9], [26, -168, 9], [4, -72, 8]].forEach(function (c) { q.beginPath(); q.ellipse(c[0], c[1], c[2], c[2] * 1.1, 0, 0, PI * 2); q.fill(); }); q.fillStyle = '#f6eca0'; q.globalAlpha = 0.9; q.beginPath(); q.ellipse(-2, -20, 46, 17, 0, 0, PI * 2); q.fill(); q.globalAlpha = 1; [-46, -1, 44].forEach(function (X0) { q.fillStyle = ink; q.beginPath(); q.ellipse(X0, -3, 19, 18, 0, PI, 0); q.lineTo(X0 + 19, 6); q.lineTo(X0 - 19, 6); q.fill(); gr = q.createLinearGradient(X0 - 14, -20, X0 + 14, 4); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#fff6d0'); gr.addColorStop(1, '#d8bc78'); q.fillStyle = gr; q.beginPath(); q.ellipse(X0, -3, 16.6, 15.6, 0, PI, 0); q.lineTo(X0 + 16.6, 4); q.lineTo(X0 - 16.6, 4); q.fill(); }); });
}
function crTrack(R) {      // 땅에 푹 찍힌 공룡 발자국: 둥근 뒤꿈치와 발가락 셋
  return bake('cr_track' + R, R * 2.8, R * 2, R * 1.4, R * 1.05, function (q) { var i; q.scale(1, 0.66); function pr(m, dy) { q.beginPath(); q.ellipse(0, R * 0.26 + dy, R * 0.56 + m, R * 0.5 + m, 0, 0, PI * 2); q.fill(); [[-0.62, -0.42, -0.5], [0, -0.66, 0], [0.62, -0.42, 0.5]].forEach(function (t) { q.save(); q.translate(t[0] * R, t[1] * R + dy); q.rotate(t[2]); q.beginPath(); q.ellipse(0, 0, R * 0.25 + m, R * 0.43 + m, 0, 0, PI * 2); q.fill(); q.restore(); }); } q.fillStyle = '#1e140a78'; pr(15, 5); q.fillStyle = '#7c5c38'; pr(8, 2); q.fillStyle = '#d2ac74'; pr(5, 0); q.fillStyle = '#2c1e10'; pr(0, 0); q.fillStyle = '#4c3820'; pr(-4, 4); q.fillStyle = '#5c8a3a'; for (i = 0; i < 42; i++) { var a = hs(i, 1) * PI * 2, r = R * (1.06 + 0.2 * hs(i, 2)), X0 = cos(a) * r, Y0 = sin(a) * r; q.save(); q.translate(X0, Y0); q.rotate((hs(i, 3) - 0.5) * 1.2); q.fillStyle = i % 3 ? '#4f9a44' : '#94d468'; q.beginPath(); q.moveTo(-2.4, 0); q.quadraticCurveTo(-1, -7, 1.6, -11 - 6 * hs(i, 4)); q.quadraticCurveTo(2, -4, 2.4, 0); q.fill(); q.restore(); } });
}
X.kind('e3cr_stomp', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a && p.a.cancel) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.28, u = t - HIT, k = V.calmN ? 1 : G.back(u01(u / 0.16)), i, a, e, by, sq, sc = p.big ? 0.92 : 0.78; y += 6;
  if (!p.up) { if (u < 0 && !V.calmN) { G.shadow(g, x, y, R * (0.5 + 0.6 * t / HIT), 0.55); return; } G.soft(g, x, y, R * 1.6, '#140e06', 0.5 * al, 0.64); put(g, crTrack(R), x, y, k, k, al); G.glow(g, x, y, R * 1.1, CR.g, al * (0.14 + 0.4 * (1 - u01((u - 0.5) / 2))), 0.64); if (!V.lite) { G.drift(g, x, y, R * 2.4, 110, tm, 6, ['#6ad45a', '#c8f08a', '#ffe14a'], 12, al * u01(u * 2), { s: 3, fall: 0.22, sway: 9 }); G.embers(g, x, y, R * 1.9, 80, tm, 5, '#c8ffa0', 9, al); } return; }
  if (V.calmN) return; by = u < 0 ? y + 6 - 300 * (1 - Math.pow(t / HIT, 2)) : y + 6 - 330 * Math.pow(u01((u - 0.34) / 0.42), 2); sq = u > 0 && u < 0.34 ? 1 - 0.16 * Math.exp(-u * 10) * Math.cos(u * 30) : 1.04; if (u < 1.12) { g.save(); g.translate(x, by); put(g, crFoot(), 0, 0, sc * (2 - sq), sc * sq, 1); g.restore(); }      // 하늘에서 내려온 커다란 발이 쿵 밟고 올라간다
  if (u > 0) { for (i = 0; i < 3; i++) { e = u01((u - i * 0.12) / 0.6); if (e > 0 && e < 1) G.ring(g, x, y, 16 + 122 * G.out(e), i % 2 ? '#ffffff' : '#8aff7a', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.64 }); } if (u < 0.1) G.glow(g, x, y, 90, '#ffffff', (1 - u / 0.1) * 0.6, 0.6); for (i = 0; i < 9; i++) { a = i / 9 * PI * 2; e = u01(u / 0.9); G.dust(g, x + cos(a) * (R + 46 * G.out(e)), y + sin(a) * (R + 46 * G.out(e)) * 0.64, u01(u / 1.3), i, 0.6 * (1 - u01(u / 1.3)), false); } if (!V.lite) G.debris(g, x, y, u01(u / 1.0), 8, '#7a9a4a', { n: 14, r: R * 1.4, h: 80, s: 4.2, dark: '#22301a' }); }
} });
K.w3.P.crfern = function () {      // 발 구른 둘레에 쑥 자라난 아주 옛날 풀숲 (바닥 가운데가 원점): 큰 고사리 잎과 도르르 말린 새순
  return bake('cr_fern', 190, 104, 95, 98, function (q) { var i, k, s; function frond(x, L, an, c) { q.save(); q.translate(x, 0); q.rotate(an); for (k = 0; k < 2; k++) { for (i = 0; i < 15; i++) { var u = i / 15, px = (an < 0 ? -1 : 1) * 12 * u * u, py = -L * u, w = 21 * Math.pow(sin(PI * (0.12 + 0.86 * u)), 0.8) * L / 80; for (s = -1; s <= 1; s += 2) { q.save(); q.translate(px, py); q.rotate(s * (0.95 - 0.3 * u)); q.fillStyle = k ? c[i % 2 ? 1 : 2] : c[0]; q.beginPath(); q.ellipse(0, -w * 0.5, 3.2 + (k ? 0 : 1.4), w * 0.56 + (k ? 0 : 1.2), 0, 0, PI * 2); q.fill(); q.restore(); } } q.strokeStyle = k ? '#c8f07a' : c[0]; q.lineWidth = k ? 1.8 : 4; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(0, -L * 0.5, (an < 0 ? -1 : 1) * 12, -L); q.stroke(); } q.restore(); } var A = ['#0e2e16', '#2c8a3a', '#3fa84a'], B = ['#123a18', '#5ac04a', '#86dc5a']; [[-52, 74, -0.5, A], [54, 72, 0.52, A], [-18, 86, -0.14, A], [22, 88, 0.16, A], [-72, 48, -0.86, B], [74, 48, 0.88, B], [-38, 60, -0.3, B], [40, 62, 0.32, B], [1, 70, 0.02, B]].forEach(function (f) { frond(f[0], f[1], f[2], f[3]); }); [[-62, 42, -1], [64, 46, 1], [-4, 52, 1]].forEach(function (T) { for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#a8e85a' : '#123a18'; q.lineWidth = k ? 4 : 7; q.beginPath(); q.moveTo(T[0], 0); q.quadraticCurveTo(T[0] - T[2] * 4, -T[1] * 0.6, T[0] + T[2] * 2, -T[1]); for (i = 0; i < 20; i++) { var a = PI + T[2] * 0.0 + i * 0.44, r = 9.4 - i * 0.42; q.lineTo(T[0] + T[2] * (11.4 + cos(a) * r), -T[1] - sin(-a) * r * -1); } q.stroke(); } }); });
};
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('crong', big)].beats;
  K.reg('crong', big, { motion: big ? '쿵쿵쿵 발 구르고 꼬리 세 바퀴' : '꼬리를 크게 두 바퀴 휘두르기',
    cast: function (c) {
      con(c); c.dim(B[B.length - 1] + 0.7).sfx('swoosh');
      M.windup(c, 'shake', B[0] - 0.05, 1);
      var a = M.bindCast(c, 'cr', null, { big: big }); a.st = []; a.sw = [];
      c.fx('e3cr_print', { a: a, x: c.ux, y: c.uy, dur: B[B.length - 1] + 3.0 });
      c.fx('cr_tail', { a: a, x: c.ux, y: c.uy, r: 25, pre: true, dir: 1, ang: c.ang, dur: B[0] });
      c.ring(c.ux, c.uy + 0.3, 22, CR.g, { dur: 0.4 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '크롱!', s: c.dx < 0 ? -1 : 1, dur: 0.6 }); K.G.buzz(c, [12, 30, 12]);
    },
    beat: function (c, i, L) {
      var a = c.cr, step = big && i < 3, d = i % 2 ? -1 : 1, Q = [];
      var r = step ? 17 + i * 2 : big ? 33 + (i - 3) * 6 : L ? 44 : 38;
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y, [CR.g, CR.w], c.lite ? 1 : 3, { spd: 60, up: 30, life: 0.4 }); }, 8);
      if (Q.length) c.fx('e3cr_hit', { a: a, x: Q[0][0], y: Q[0][1], Q: Q, fin: L, dur: L ? 0.5 : 0.36 });
      if (step) { if (a.st) a.st.push(c.V.gclk); c.sfx('slam').shake(0.14 + 0.03 * i).stop(0.02); c.fx('cr_turf', { a: a, x: c.ux, y: c.uy, r: r, i: i, step: true, dur: 0.45 }); K.G.buzz(c, 26 + 6 * i); return; }
      if (a.sw) a.sw.push([c.V.gclk, r, c.ang, d]);
      c.fx('cr_tail', { a: a, x: c.ux, y: c.uy, r: r, dir: d, fin: L, ang: c.ang, dur: L ? 0.45 : Math.min(0.42, B[i + 1] - B[i] + 0.06) });
      if (L) { c.fx('w3_prop', { x: c.ux, y: c.uy, track: a, key: 'crfern', way: 'rise', z: big ? 1.06 : 0.94, dy: 16, gy: 40, gl: '#8af06a', gr: 110, sway: 0.02, em: '#c8ff8a', d: 0.85, dur: 3.8 }); c.at(0.12, function (c2) { if (a.cancel) return; c2.fx('e3cr_stomp', { a: a, x: c.ux, y: c.uy, R: big ? 68 : 58, dur: 4.6 }); c2.fx('e3cr_stomp', { a: a, x: c.ux, y: c.uy, L: 1, up: 1, R: big ? 68 : 58, big: big, dur: 1.7 }); c2.at(0.28, function (c3) { if (a.cancel) return; c3.boom('quakeHit').shake(0.42).stop(0.06); K.G.buzz(c3, [90, 30, 140]); }); }); }
      c.fx(L ? 'cr_leaves' : 'cr_after', { a: a, x: c.ux, y: c.uy, r: r, dir: d, fin: L, dur: L ? 2.8 : 0.8 }); if (L) { c.fx('e3cr_pit', { a: a, x: c.ux, y: c.uy, r: r, dur: 3.0 }); c.fx('e3cr_gust', { a: a, x: c.ux, y: c.uy, r: r, dir: d, ang: c.ang, dur: 1.5 }); } if (L) c.fx('cr_turf', { a: a, x: c.ux, y: c.uy, r: r, i: i, fin: true, dur: 0.5 }); K.G.buzz(c, L ? [70, 40, 120] : 30);
      if (L) { c.stop(0.06).flash(CR.w, 0.06).light(c.ux, c.uy, 40, CR.g, 0.6, 0.4); c.at(0.2, function (c2) { c2.shake(0.14); }); }
      c.sfx(L ? 'slam' : 'whirl').shake(L ? 0.32 : 0.16);
    },
    cancel: function (c) { M.cancelCast(c); }
  });
});
})();

// ── 도라에몽 (8.9.31 다듬기 · 붓은 K.G): 배 주머니의 빛에서 흔한 물건들이 통통 튀어나오고, 따뜻한 빛의 고리가 아군에게 번진다. 마지막에 높이 든 도구 하나가 빛난다.
//   각성은 작은 나무 문이 톡 서서 열리고, 문 안의 빛이 바닥에 쏟아진다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var DR = { b: '#3aa0ff', bl: '#bfe4ff', w: '#ffffff', y: '#ffe14a', k: '#14203a', r: '#e8243a', wood: '#9a6a3a', wd: '#5a3a1a', wl: '#c89a5c', warm: '#ffe8a0' };
function drThing(g, k) {      // 주머니에서 나오는 흔한 물건 여섯 (먹선 · 제 빛깔 · 밝은 면)
  function o(c) { g.fillStyle = c; }
  if (k === 0) { o(DR.k); g.fillRect(-4.6, -4.6, 9.2, 9.2); o('#ff7a3a'); g.fillRect(-3.6, -3.6, 7.2, 7.2); o('#ffc08a'); g.fillRect(-3.6, -3.6, 7.2, 2); o(DR.k); g.fillRect(-0.5, -3.6, 1, 7.2); }      // 상자
  else if (k === 1) { o(DR.k); g.beginPath(); g.arc(0, 0, 4.8, 0, PI * 2); g.fill(); o('#e8243a'); g.beginPath(); g.arc(0, 0, 3.8, 0, PI * 2); g.fill(); o('#ff9a9a'); g.beginPath(); g.arc(-1.2, -1.4, 1.4, 0, PI * 2); g.fill(); }      // 공
  else if (k === 2) { o(DR.k); g.beginPath(); g.moveTo(-4.6, -3.6); g.lineTo(4.6, -3.6); g.lineTo(3.6, 4.6); g.lineTo(-3.6, 4.6); g.fill(); o('#7ad0ff'); g.beginPath(); g.moveTo(-3.6, -2.8); g.lineTo(3.6, -2.8); g.lineTo(2.8, 3.8); g.lineTo(-2.8, 3.8); g.fill(); o('#d8f2ff'); g.fillRect(-3.4, -2.8, 6.8, 1.4); }      // 컵
  else if (k === 3) { o(DR.k); g.fillRect(-6, -1.8, 12, 3.6); g.beginPath(); g.arc(5.4, 0, 3.4, 0, PI * 2); g.fill(); o('#c8ccd8'); g.fillRect(-5.2, -1, 10, 2); g.beginPath(); g.arc(5.4, 0, 2.5, 0, PI * 2); g.fill(); o(DR.k); g.fillRect(5, -1, 3.4, 2); o('#f0f2f8'); g.fillRect(-5.2, -1, 10, 0.7); }      // 멍키 스패너
  else if (k === 4) { o(DR.k); g.beginPath(); g.ellipse(0, 0, 5.6, 3.6, 0, 0, PI * 2); g.fill(); g.beginPath(); g.moveTo(4, 0); g.lineTo(8.4, -3.6); g.lineTo(8.4, 3.6); g.fill(); o('#ffb040'); g.beginPath(); g.ellipse(0, 0, 4.6, 2.7, 0, 0, PI * 2); g.fill(); g.beginPath(); g.moveTo(4.4, 0); g.lineTo(7.4, -2.4); g.lineTo(7.4, 2.4); g.fill(); o('#ffe0a0'); g.fillRect(-3, -1.8, 5, 1); o(DR.k); g.fillRect(-3, -0.6, 1, 1); }      // 붕어빵
  else { o(DR.k); g.fillRect(-2.6, -6.6, 5.2, 12.2); o('#5ac85a'); g.fillRect(-1.8, -3, 3.6, 7.8); o('#c8ccd8'); g.fillRect(-1.2, -5.8, 2.4, 2.8); o('#b6f0a0'); g.fillRect(-1.8, -3, 1.1, 7.8); }      // 병
}
X.kind('dr_items', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = u01((p.dur - t) / 0.6), i, q, an, cx, cy, b, k; if (!G) return;
  g.save(); g.globalAlpha *= a;
  k = u01((p.open - t) / 0.3 + 1); if (k > 0) { G.glow(g, x, y - 2, 11 + 3 * sin(t * 18), DR.w, 0.75 * k); G.glow(g, x, y - 2, 20, DR.b, 0.5 * k); }      // 주머니의 빛
  for (i = 0; i < (V.lite ? 5 : 9); i++) {
    q = u01((t - 0.04 - i * 0.07) / 0.42); if (q <= 0) continue; an = -PI / 2 + (i % 2 ? 1 : -1) * (0.25 + 0.14 * i + 0.3 * hs(i, 3)); b = q < 1 ? 0 : Math.abs(sin((t - 0.46 - i * 0.07) * 14)) * 5 * Math.max(0, 1 - (t - 0.46 - i * 0.07) * 3);
    cx = x + cos(an) * (40 + 3 * i) * q; cy = y - 12 + sin(an) * 26 * q - 4 * (40 + 4 * i) * q * (1 - q) * 0.5 + q * q * (22 + (i % 3) * 5) - b;
    if (q < 1) G.streak(g, x + cos(an) * 40 * Math.max(0, q - 0.25), y - 12 + sin(an) * 26 * Math.max(0, q - 0.25) - 4 * 40 * Math.max(0, q - 0.25) * (1.25 - q) * 0.5, cx, cy, 2.2, i % 2 ? DR.y : DR.bl, 0.7);
    else if (t - 0.46 - i * 0.07 < 0.4 && !V.lite) G.dust(g, cx, y + 10 + sin(an) * 26 * 0.2, (t - 0.46 - i * 0.07) / 0.4, i + 2, 0.3);
    G.shadow(g, cx, y + 6 + sin(an) * 6, 5, 0.25 * q);
    g.save(); g.translate(cx, cy); g.rotate(q < 1 ? q * 9 + i : i * 0.7); g.scale(1.45, 1.45); drThing(g, i % 6); g.restore();
  }
  if (t < 0.3) { k = t / 0.3; G.ring(g, x, y - 2, 6 + 22 * out(k), DR.w, (1 - k) * 0.8, { w: 1.6, sq: 1 }); }
  g.restore();
} });
// 바닥에 번지는 따뜻한 빛 (아군을 감싸는 넓은 고리). L 0
X.kind('dr_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, k = out(u01(t / 0.6)), a = u01(t * 6) * u01((p.dur - t) / 0.8), gr, R = 26 + 70 * k; if (!G || typeof document === 'undefined') return;
  g.save(); g.globalAlpha *= a; gr = g.createRadialGradient(x, y + 4, 0, x, y + 4, R); gr.addColorStop(0, '#bfe4ff48'); gr.addColorStop(0.6, '#bfe4ff24'); gr.addColorStop(1, '#bfe4ff00');
  g.fillStyle = gr; g.fillRect(x - R, y + 4 - R, R * 2, R * 2);
  G.ring(g, x, y + 4, R * 0.92, DR.bl, 0.6 * (1 - k * 0.7), { w: 1.6, sq: 0.6 }); if (t > 0.15) G.ring(g, x, y + 4, (26 + 70 * out(u01((t - 0.15) / 0.6))) * 0.7, DR.w, 0.4 * (1 - u01((t - 0.15) / 0.6)), { w: 1, sq: 0.6, core: false });
  g.restore();
} });
// 4차원의 바닥 (L 0): 발밑에 깊은 남빛 구멍이 열리고 밝은 소용돌이 팔과 작은 별이 천천히 돈다. 도구가 다 나온 뒤에도 남았다 닫힌다
X.kind('e3dr_warp', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, k = G ? G.back(u01(t / 0.35)) : 1, cl = u01((p.dur - t) / 0.7), R = p.r * k * (0.3 + 0.7 * cl), a = u01(t * 8) * cl, rot = V.calmN ? 0.4 : t * 1.3, i, j, an, rr, gr; if (!G || typeof document === 'undefined') return;
  g.save(); g.globalAlpha *= a; g.translate(x, y + 5); g.scale(1, 0.6);
  gr = g.createRadialGradient(0, 0, 0, 0, 0, R); gr.addColorStop(0, '#04081ce8'); gr.addColorStop(0.55, '#0a2040c8'); gr.addColorStop(0.85, '#1c4a9a80'); gr.addColorStop(1, '#3aa0ff00'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, R, 0, PI * 2); g.fill();
  g.lineCap = 'round';
  for (i = 0; i < 3; i++) {      // 소용돌이 팔 셋: 굵은 하늘빛과 가는 흰 심
    g.beginPath(); for (j = 0; j <= 16; j++) { rr = R * 0.1 + R * 0.82 * j / 16; an = rot + i * PI * 2 / 3 + j / 16 * 3.2; g[j ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); }
    g.strokeStyle = DR.b; g.globalAlpha = a * 0.75; g.lineWidth = 3.4; g.stroke(); g.strokeStyle = DR.bl; g.globalAlpha = a * 0.9; g.lineWidth = 1.2; g.stroke(); }
  g.globalAlpha = a; g.strokeStyle = DR.bl; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, R * 0.96, 0, PI * 2); g.stroke();
  if (!V.lite) for (i = 0; i < 9; i++) { an = -rot * 0.6 + i * 0.7; rr = R * (0.25 + 0.6 * hs(i, 3)); j = sin(PI * ((t * 0.8 + hs(i, 5)) % 1)); g.fillStyle = i % 3 ? DR.w : DR.y; g.globalAlpha = a * j; g.fillRect(cos(an) * rr - 1, sin(an) * rr - 1.6, 2, 3.2); g.fillRect(cos(an) * rr - 1.6, sin(an) * rr - 1, 3.2, 2); }      // 깜박이는 별
  g.restore();
} });
// 주머니의 빛 분수: 하늘빛 줄기가 부채처럼 솟았다가 빛 방울이 되어 아군 쪽으로 떨어진다
X.kind('e3dr_fount', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, e = u01(t / 0.45), n = V.lite ? 7 : 13, i, an, h, q; if (!G) return;
  for (i = 0; i < n; i++) { an = -PI / 2 + (i - (n - 1) / 2) * 0.17; h = (58 + 26 * hs(i, 2)) * out(e);
    if (e < 1) G.streak(g, x + cos(an) * h * 0.25, y - 6 + sin(an) * h * 0.25, x + cos(an) * h, y - 6 + sin(an) * h, 3 * (1 - e) + 0.6, i % 3 ? DR.bl : p.col, (1 - e) * 0.9);
    q = u01((t - 0.3 - 0.03 * (i % 5)) / (p.dur - 0.45)); if (q > 0 && q < 1) G.glow(g, x + cos(an) * (58 + 26 * hs(i, 2)) * (1 + 0.5 * q), y - 6 + sin(an) * (58 + 26 * hs(i, 2)) * (1 - q * 1.15) + 18 * q * q, 3.4 * (1 - q) + 1, i % 3 ? DR.w : p.col, 0.9 * (1 - q * q)); }
  if (e < 1) { G.glow(g, x, y - 6, 26 * (1 - e) + 8, DR.w, 0.8 * (1 - e)); G.ring(g, x, y + 5, 10 + 60 * out(e), p.col, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8, sq: 0.6 }); }
} });
// 고쳐지는 아군들 (한 조각이 모두 그린다): 발밑의 빛, 가는 빛기둥, 떠오르는 빛가루와 작은 십자 반짝임
X.kind('dr_aid', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, tm = V.calmN ? 0 : time, a = u01(t * 8) * u01((p.dur - t) / 0.6), j, px, py, k; if (!G) return;
  g.save(); g.globalAlpha *= a;
  for (j = 0; j < Q.length; j++) {
    px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 10; k = u01((t - j * 0.03) / 0.35);
    G.pool(g, px, py - 4, 14, p.col, 0.6); G.pillar(g, px, py, 4.5 * (1 - 0.5 * k), 30 * G.back(k), p.col, 0.55 * (1 - k * 0.6));
    if (k < 1) G.ring(g, px, py - 2, 4 + 12 * out(k), DR.w, (1 - k) * 0.8, { w: 1.2 });
    if (!V.lite) G.embers(g, px, py, 16, 30, tm * 1.5 + j, 5 + j, j % 2 ? DR.w : p.col, 5, 0.9);
    G.flare(g, px + 6 * sin(j * 2.1), py - 18 - 8 * ((t * 1.1 + hs(j, 4)) % 1), 4.5 * sin(PI * ((t * 1.1 + hs(j, 4)) % 1)), DR.w, 0.9, 0);
  }
  g.restore();
} });
// 높이 든 도구 (상태 조각): 뒤에서 도는 빛살과 둥근 빛, 통 하고 튀어 올라 잠깐 머문다. 사라질 때 반짝
function held(draw, col) { return { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = f < 0.1 ? f / 0.1 : f > 0.8 ? (1 - f) / 0.2 : 1, up = G ? G.back(u01(f / 0.22)) : 1, tm = V.calmN ? 0 : time, cy = y - 24 - up * 9 + sin(tm * 3) * 1.2, e; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.glow(g, x, cy, 19, col, 0.55); G.glow(g, x, cy, 11, DR.w, 0.6);
  if (!V.lite) { g.save(); g.translate(x, cy); g.rotate(tm * 0.9); G.lines(g, 0, 0, 11, 22, 10, 3, DR.w, 0.4); g.restore(); }
  if (f < 0.25) { e = f / 0.25; G.ring(g, x, cy, 5 + 20 * out(e), DR.w, (1 - e) * 0.9, { w: 1.5, sq: 1 }); if (!V.lite) G.sparks(g, x, cy, e, 7, col, { n: 8, r: 22, up: 0.3, len: 4, w: 1 }); }
  g.save(); g.translate(x, cy); g.scale(1.3 * (0.6 + 0.4 * up), 1.3 * (0.6 + 0.4 * up)); draw(g, f, tm); g.restore();
  if (f > 0.74) G.flare(g, x + 7, cy - 7, 8 * sin(PI * u01((f - 0.74) / 0.26)), DR.w, 1, 0.4);
  g.restore();
} }; }
X.kind('dr_kit', held(function (g) { g.fillStyle = DR.k; g.fillRect(-8, -6, 16, 12); g.fillRect(-4, -8.4, 8, 3); g.fillStyle = '#ffffff'; g.fillRect(-7, -5, 14, 10); g.fillStyle = '#d4dce8'; g.fillRect(-7, 2, 14, 3); g.fillStyle = '#c8c8d0'; g.fillRect(-3, -7.4, 6, 1.6); g.fillStyle = DR.r; g.fillRect(-1.5, -4, 3, 8); g.fillRect(-4, -1.5, 8, 3); g.fillStyle = '#ff8a8a'; g.fillRect(-1.5, -4, 1, 8); }, '#8af0a0'));
X.kind('dr_umb', held(function (g, f) { var o = out(u01(f / 0.3)), i; g.fillStyle = DR.k; g.fillRect(-1.1, -1, 2.2, 11.4); g.fillRect(-3.2, 8.6, 3.4, 2.2); g.beginPath(); g.moveTo(-11 * o - 1, 1); g.quadraticCurveTo(0, -12.4 * o - 1, 11 * o + 1, 1); g.fill();
  g.fillStyle = DR.b; g.beginPath(); g.moveTo(-10 * o, 0); g.quadraticCurveTo(0, -11 * o, 10 * o, 0); for (i = 2; i >= -2; i--) g.quadraticCurveTo((i * 4 + 2) * o, -2.2, i * 4 * o - 2 * o, 0); g.fill();
  g.fillStyle = '#8ad0ff'; g.beginPath(); g.moveTo(-7 * o, -2.4); g.quadraticCurveTo(-3 * o, -8.6 * o, 1 * o, -9 * o); g.quadraticCurveTo(-3 * o, -6 * o, -5 * o, -2); g.fill(); g.fillStyle = '#8a6a3a'; g.fillRect(-0.5, 0, 1, 9.6); g.fillRect(-2.4, 9, 2.4, 1); }, '#7ac8ff'));
X.kind('dr_hat', held(function (g) { g.fillStyle = DR.k; g.fillRect(-9.4, 1.2, 18.8, 4); g.beginPath(); g.ellipse(0, 1, 7.2, 6.8, 0, PI, PI * 2); g.fill(); g.fillStyle = DR.y; g.fillRect(-8.4, 2, 16.8, 2.4); g.beginPath(); g.ellipse(0, 1, 6.2, 5.8, 0, PI, PI * 2); g.fill(); g.fillStyle = '#fff4a8'; g.beginPath(); g.ellipse(-2, -1.6, 2.6, 1.8, -0.5, 0, PI * 2); g.fill(); g.fillStyle = '#c89a1c'; g.fillRect(-8.4, 3.6, 16.8, 0.8); g.fillStyle = DR.r; g.fillRect(-6, -0.2, 12, 1.4); }, '#ffe14a'));
// 작은 나무 문: 톡 하고 서서 열리면 안쪽의 따뜻한 빛이 바닥에 쏟아지고 빛가루가 흘러나온다. 닫히며 사라진다
X.kind('dr_door', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, a = f < 0.12 ? f / 0.12 : f > 0.78 ? (1 - f) / 0.22 : 1, pop = G ? G.back(u01(f / 0.16)) : 1, op = out(u01((f - 0.12) / 0.3)) * (f > 0.8 ? 1 - u01((f - 0.8) / 0.15) : 1), tm = V.calmN ? 0 : time, w = 9, h = 28, dx, gr; if (!G) return;
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 4, 12, 0.3);
  if (op > 0.05) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= op * 0.6; g.fillStyle = DR.warm; g.beginPath(); g.moveTo(x - w + 1, y + 7); g.lineTo(x + w - 1, y + 7); g.lineTo(x + w + 14, y + 22); g.lineTo(x - w - 14, y + 22); g.fill(); g.restore(); G.pool(g, x, y + 10, 30, DR.warm, 0.6 * op); }      // 바닥에 쏟아지는 빛
  g.translate(x, y + 8); g.scale(1, pop);
  g.fillStyle = DR.k; g.fillRect(-w - 2.6, -h - 2.6, w * 2 + 5.2, h + 2.6); g.fillStyle = DR.wd; g.fillRect(-w - 1.6, -h - 1.6, w * 2 + 3.2, h + 1.6); g.fillStyle = DR.wl; g.fillRect(-w - 1.6, -h - 1.6, w * 2 + 3.2, 1.2);      // 문틀
  if (typeof document !== 'undefined') { gr = g.createLinearGradient(0, -h, 0, 0); gr.addColorStop(0, '#fffbe0'); gr.addColorStop(1, '#ffd870'); g.fillStyle = gr; g.globalAlpha *= 0.25 + 0.75 * op; g.fillRect(-w, -h, w * 2, h); g.globalAlpha /= 0.25 + 0.75 * op; }
  dx = w * 2 * (1 - op * 0.82);      // 열리는 문짝
  g.fillStyle = DR.k; g.beginPath(); g.moveTo(-w, -h); g.lineTo(-w + dx, -h - op * 3); g.lineTo(-w + dx, op * 3); g.lineTo(-w, 0); g.fill();
  g.fillStyle = DR.wood; g.beginPath(); g.moveTo(-w + 0.8, -h + 0.8); g.lineTo(-w + dx - 0.8, -h - op * 3 + 0.8); g.lineTo(-w + dx - 0.8, op * 3 - 0.8); g.lineTo(-w + 0.8, -0.8); g.fill();
  g.fillStyle = DR.wl; g.beginPath(); g.moveTo(-w + 0.8, -h + 0.8); g.lineTo(-w + dx - 0.8, -h - op * 3 + 0.8); g.lineTo(-w + dx - 0.8, -h - op * 3 + 2.4); g.lineTo(-w + 0.8, -h + 2.4); g.fill();
  g.fillStyle = DR.wd; if (dx > 6) { g.fillRect(-w + dx * 0.2, -h + 5, dx * 0.55, 8); g.fillRect(-w + dx * 0.2, -h + 16, dx * 0.55, 8); } g.fillStyle = DR.y; g.beginPath(); g.arc(-w + dx - 2.6, -h * 0.45, 1.3, 0, PI * 2); g.fill();
  g.restore();
  g.save(); g.globalAlpha *= a * op; G.glow(g, x, y - 8, 22, DR.warm, 0.5); if (!V.lite) G.embers(g, x, y + 6, 22, 34, tm * 1.4, 9, DR.warm, 7, 0.9); g.restore();
  if (f < 0.3 && !V.lite) G.dust(g, x, y + 10, f / 0.3, 4, 0.35);
} });
// 등 뒤에 서는 커다란 주머니와 문, 큼직한 도구들 (한 번씩 구워 둔다 · 바닥 가운데가 원점)
function drPouch() {
  return bake('dr_pouch', 148, 82, 74, 76, function (q) { var i, gr; function b(m) { q.beginPath(); q.moveTo(-62 - m, -58 - m); q.lineTo(62 + m, -58 - m); q.bezierCurveTo(64 + m, -18, 40, m, 0, m); q.bezierCurveTo(-40, m, -64 - m, -18, -62 - m, -58 - m); q.closePath(); } q.fillStyle = '#0a2040'; b(2.4); q.fill(); gr = q.createLinearGradient(0, -58, 0, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.55, '#e4f0fc'); gr.addColorStop(1, '#9cc0e4'); q.fillStyle = gr; b(0); q.fill(); q.strokeStyle = '#6a9ccc'; q.lineWidth = 1.4; q.setLineDash([4, 3.4]); q.beginPath(); q.moveTo(-54, -46); q.bezierCurveTo(-54, -18, -34, -7, 0, -7); q.bezierCurveTo(34, -7, 54, -18, 54, -46); q.stroke(); q.setLineDash([]); q.fillStyle = '#0a2040'; q.beginPath(); q.ellipse(0, -58, 66, 14, 0, 0, PI * 2); q.fill(); gr = q.createRadialGradient(0, -56, 4, 0, -58, 60); gr.addColorStop(0, '#5ac8ff'); gr.addColorStop(0.5, '#1c4ab0'); gr.addColorStop(1, '#0a1240'); q.fillStyle = gr; q.beginPath(); q.ellipse(0, -58, 60, 10.5, 0, 0, PI * 2); q.fill(); for (i = 0; i < 26; i++) { q.fillStyle = i % 3 ? '#ffffff' : '#ffe06a'; q.globalAlpha = 0.5 + 0.5 * hs(i, 1); q.beginPath(); q.arc((hs(i, 2) - 0.5) * 106, -58 + (hs(i, 3) - 0.5) * 13, 0.5 + 0.9 * hs(i, 4), 0, PI * 2); q.fill(); } });
}
function drGate() {
  return bake('dr_gate', 112, 128, 48, 122, function (q) { var i, gr; q.fillStyle = '#2a1206'; q.fillRect(-36, -112, 72, 112); gr = q.createLinearGradient(-33, 0, 33, 0); gr.addColorStop(0, '#c87a34'); gr.addColorStop(0.5, '#f0a858'); gr.addColorStop(1, '#a85a20'); q.fillStyle = gr; q.fillRect(-34, -110, 68, 110); q.fillStyle = '#2a1206'; q.fillRect(-27, -103, 54, 103); gr = q.createLinearGradient(0, -102, 0, 0); gr.addColorStop(0, '#141c5a'); gr.addColorStop(0.45, '#4a52c0'); gr.addColorStop(0.72, '#ff9a8a'); gr.addColorStop(1, '#fff2b0'); q.fillStyle = gr; q.fillRect(-25.5, -101.5, 51, 101.5); for (i = 0; i < 34; i++) { q.fillStyle = i % 4 ? '#ffffff' : '#ffe06a'; q.globalAlpha = 0.4 + 0.6 * hs(i, 1); q.beginPath(); q.arc((hs(i, 2) - 0.5) * 48, -98 + 56 * hs(i, 3), 0.5 + 1.1 * hs(i, 4), 0, PI * 2); q.fill(); } q.globalAlpha = 0.9; q.fillStyle = '#ffffff'; for (i = 0; i < 9; i++) { q.beginPath(); q.arc(-22 + i * 5.5, -20 + 5 * hs(i, 6), 4 + 4 * hs(i, 7), 0, PI * 2); q.fill(); } q.globalAlpha = 1;      // 문 너머의 저녁 하늘과 구름
    gr = q.createLinearGradient(26, 0, 56, 0); gr.addColorStop(0, '#8a4a18'); gr.addColorStop(1, '#e09848'); q.fillStyle = '#2a1206'; q.beginPath(); q.moveTo(25, -104); q.lineTo(57, -116); q.lineTo(57, 6); q.lineTo(25, 1); q.closePath(); q.fill(); q.fillStyle = gr; q.beginPath(); q.moveTo(27, -102); q.lineTo(55, -113); q.lineTo(55, 3); q.lineTo(27, -1); q.closePath(); q.fill(); q.strokeStyle = '#6a3410'; q.lineWidth = 1.6; [[-94, -56], [-48, -8]].forEach(function (r) { q.beginPath(); q.moveTo(32, r[0]); q.lineTo(50, r[0] - 6); q.lineTo(50, r[1] + 3); q.lineTo(32, r[1]); q.closePath(); q.stroke(); }); q.fillStyle = '#ffe06a'; q.beginPath(); q.arc(51, -50, 2.6, 0, PI * 2); q.fill(); });
}
function drTool(k) {
  return bake('dr_tool' + k, 48, 48, 24, 24, function (q) { var i, K0 = '#1a1c30'; q.strokeStyle = K0; q.lineWidth = 2; function bx(x, y, w, h, c) { q.fillStyle = c; q.beginPath(); q.rect(x, y, w, h); q.fill(); q.stroke(); }
    if (k === 0) { for (i = 0; i < 4; i++) { q.fillStyle = i % 2 ? '#ffffff' : '#ff5a5a'; q.beginPath(); q.moveTo(0, -18); q.quadraticCurveTo(-20 + i * 10, -14, -20 + i * 10, 2); q.quadraticCurveTo(-15 + i * 10, -3, -10 + i * 10, 2); q.quadraticCurveTo(-10 + i * 10, -14, 0, -18); q.fill(); q.stroke(); } q.beginPath(); q.moveTo(0, 0); q.lineTo(0, 15); q.quadraticCurveTo(0, 21, 6, 19); q.stroke(); }
    else if (k === 1) { bx(-19, -10, 38, 26, '#ffffff'); bx(-7, -16, 14, 6, '#e04848'); q.fillStyle = '#e83a4a'; q.fillRect(-3.5, -6, 7, 18); q.fillRect(-9, -0.5, 18, 7); }
    else if (k === 2) { q.fillStyle = '#3a3a62'; q.beginPath(); q.ellipse(0, 12, 21, 6, 0, 0, PI * 2); q.fill(); q.stroke(); bx(-12, -16, 24, 27, '#4a4a80'); q.fillStyle = '#ffcf3a'; q.fillRect(-11, 3, 22, 5); }
    else if (k === 3) { q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(0, -21); q.quadraticCurveTo(12, -8, 8, 12); q.lineTo(-8, 12); q.quadraticCurveTo(-12, -8, 0, -21); q.fill(); q.stroke(); q.fillStyle = '#ff5a4a'; q.beginPath(); q.moveTo(0, -21); q.quadraticCurveTo(7, -14, 8, -9); q.lineTo(-8, -9); q.quadraticCurveTo(-7, -14, 0, -21); q.fill(); q.stroke(); [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(s * 9, 2); q.lineTo(s * 16, 16); q.lineTo(s * 8, 12); q.closePath(); q.fill(); q.stroke(); }); q.fillStyle = '#5ac8ff'; q.beginPath(); q.arc(0, -2, 4.4, 0, PI * 2); q.fill(); q.stroke(); }
    else if (k === 4) { q.fillStyle = '#ffcf3a'; q.beginPath(); q.arc(0, 2, 16, 0, PI * 2); q.fill(); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(0, 2, 11.5, 0, PI * 2); q.fill(); q.stroke(); q.beginPath(); q.moveTo(0, -5); q.lineTo(0, 2); q.lineTo(5, 5); q.stroke(); q.fillStyle = '#ff7a3a'; [-1, 1].forEach(function (s) { q.beginPath(); q.arc(s * 11, -13, 5, 0, PI * 2); q.fill(); q.stroke(); }); }
    else { bx(-17, -8, 34, 24, '#5ad08a'); bx(-20, -14, 40, 9, '#7ae8a8'); q.fillStyle = '#ff5a8a'; q.fillRect(-4, -13, 8, 28); q.beginPath(); q.ellipse(-7, -17, 7, 4, 0.5, 0, PI * 2); q.ellipse(7, -17, 7, 4, -0.5, 0, PI * 2); q.fill(); q.stroke(); } });
}
X.kind('e3dr_big', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에서 쑥 솟는 큰 주머니 (각성은 큰 문) 와 그 위로 무지개처럼 둘러 떠오르는 도구 여섯
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.36)), al = u01((p.dur - t) / 0.7), i, e, a, C = ['#ff6a6a', '#ffb04a', '#ffe86a', '#6ae08a', '#5ab8ff', '#b08aff']; y -= 8;
  G.soft(g, x, y, 84, '#0a1434', 0.55 * al, 0.3); G.glow(g, x, y - 50, 120, p.big ? '#ffd870' : '#5ab8ff', 0.55 * al * k); var ho = p.big ? 50 : 56, oy = p.big ? y - 50 : y - 46;
  e = V.calmN ? 1 : G.out(u01((t - p.go) / 0.5)); if (e > 0) { g.save(); g.lineCap = 'round'; for (i = 0; i < 6; i++) { g.globalAlpha = 0.5 * al; g.strokeStyle = C[i]; g.lineWidth = 3.2; g.beginPath(); g.ellipse(x, oy, ho + 15 - i * 3, 40 - i * 3, 0, PI, PI + PI * e); g.stroke(); } g.restore(); }
  k *= 0.88; put(g, p.big ? drGate() : drPouch(), x - (p.big ? 4 : 0), y, k, k * (1 + 0.014 * sin(tm * 4)), al);
  if (p.big && k > 0.6) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.34 * al * (0.9 + 0.1 * sin(tm * 5)); g.fillStyle = '#ffe9a0'; g.beginPath(); g.moveTo(x - 29, y); g.lineTo(x + 21, y); g.lineTo(x + 58, y + 58); g.lineTo(x - 66, y + 58); g.closePath(); g.fill(); g.restore(); }
  for (i = 0; i < 6; i++) { e = V.calmN ? 1 : u01((t - p.go - i * 0.06) / 0.5); if (e <= 0) continue; a = PI + PI * (i + 0.5) / 6; var q = G.back(e), px = x + cos(a) * (ho + 14) * q, py = oy + sin(a) * 42 * q + 2.4 * sin(tm * 3 + i * 1.3); G.glow(g, px, py, 22, C[i], 0.6 * al); g.save(); g.translate(px, py); g.rotate((1 - q) * 4 + 0.16 * sin(tm * 2.4 + i)); put(g, drTool(i), 0, 0, 0.3 + 0.52 * q, 0.3 + 0.52 * q, al); g.restore(); }
  if (!V.calmN) for (i = 0; i < 12; i++) { e = (t * 0.7 + hs(i, 1)) % 1; G.flare(g, x + (hs(i, 2) - 0.5) * 120, y - 40 - 70 * e, 6 * sin(PI * e), C[i % 6], al * sin(PI * e), i); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('doraeng', big)], B = S.beats;
  K.reg('doraeng', big, { motion: big ? '작은 나무 문을 열어 도구 둘을 꺼내기' : '배 주머니를 뒤져 도구 하나를 꺼내기',
    cast: function (c) {
      con(c); var s = c.dx >= 0 ? 1 : -1; c.castPose(DR.b).sfx('spawn').pose('shake', B[0], 1.2); K.G.buzz(c, [10, 40, 10, 40, 10]);
      c.fx('dr_floor', { x: c.ux, y: c.uy, dur: B[1] + 1.5 });
      c.fx('e3dr_warp', { x: c.ux, y: c.uy, r: big ? 50 : 44, dur: B[1] + 2.5 });
      c.fx('dr_items', { x: c.ux, y: c.uy, open: B[1] + 0.3, dur: B[1] + 2.3 });
      c.fx('e3dr_big', { x: c.ux, y: c.uy, big: big, go: B[0], dur: B[1] + 3 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '이거다!' : '이거 아니고…', s: s, dur: B[0] + 0.25 });
    },
    beat: function (c, i) {
      var Q = []; c.who(true, function (x, y) { Q.push([x, y]); c.burst(x, y - 0.5, [DR.b, DR.w, DR.y], c.lite ? 1 : 3, { spd: 14, up: 30, life: 0.5 }); }, 10);
      if (Q.length) c.fx('dr_aid', { x: Q[0][0], y: Q[0][1], Q: Q, col: i ? DR.y : DR.bl, dur: i ? 1.5 : 1.0 });
      c.fx('e3dr_fount', { x: c.ux, y: c.uy, col: i ? DR.y : DR.b, dur: i ? 1.3 : 1.0 });
      c.sfx(i ? 'buff' : 'heal').light(c.ux, c.uy, 40, i ? DR.y : DR.bl, 0.5, 0.5); if (!c.calm) c.shake(0.05); K.G.buzz(c, i ? [30, 30, 50] : 22);
      if (i) c.ring(c.ux, c.uy + 0.3, 46, DR.y, { dur: 0.6 });
    } });
});

// ── 기영이 (8.9.31 다듬기 · 붓은 K.G): 흙먼지를 차며 달리고, 벗겨진 고무신 한 짝이 빙글빙글 날아가 통 하고 맞는다. 길에는 바나나 껍질이 톡톡 놓여 가끔 반짝인다.
//   밟으면 껍질이 휙 날아가고 별이 돈다. 박자와 숫자는 그대로, 그림만 바꿨다 ──
var KY = { y: '#ffe14a', yd: '#c89a1c', c: '#fff6c8', k: '#1c1a14', br: '#8a6a1a', w: '#ffffff' };
function kyShoe(g) { g.fillStyle = '#000000'; g.beginPath(); g.ellipse(0, 0, 8, 3.8, 0, 0, PI * 2); g.fill(); g.fillStyle = '#2c2c34'; g.beginPath(); g.ellipse(0, -0.4, 7, 3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#0c0c10'; g.beginPath(); g.ellipse(-1.6, -0.2, 3.6, 1.7, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a8a98'; g.fillRect(1.6, -2.6, 4, 0.9); }      // 검은 고무신: 테 · 몸 · 신 안 · 코의 빛
function kyPeel(g, open) {      // 바나나 껍질: 네 갈래 (먹선 · 노랑 · 속살빛), 갈색 꼭지
  for (var i = 0; i < 3; i++) { var an = PI / 2 + (i - 1) * 1.5 * open; g.save(); g.rotate(an); g.fillStyle = KY.k; g.beginPath(); g.ellipse(6.4, 0, 7.6, 2.7, 0, 0, PI * 2); g.fill(); g.fillStyle = i % 2 ? '#ffd020' : KY.y; g.beginPath(); g.ellipse(6.4, 0, 6.8, 2, 0, 0, PI * 2); g.fill(); g.fillStyle = KY.c; g.beginPath(); g.ellipse(5.4, -0.4, 4.2, 0.8, 0, 0, PI * 2); g.fill(); g.fillStyle = KY.yd; g.fillRect(11.6, -0.8, 1.8, 1.6); g.restore(); }
  g.fillStyle = KY.k; g.fillRect(-2, -2, 4, 4); g.fillStyle = KY.br; g.fillRect(-1.2, -1.2, 2.4, 2.4);
}
X.kind('ky_shoe', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, x1 = tx(p.x1), y1 = tx(p.y1), hit = 0.72, q = u01(f / hit), b = u01((f - hit) / (1 - hit)), cx = x + (x1 - x) * q + (b ? -p.s * 10 * b : 0), cy = y - 10 + (y1 - 8 - y + 10) * q - sin(q * PI) * 30 - (b ? 4 * 22 * b * (1 - b) * 0.6 - 14 * b * b : 0), a = f > 0.92 ? (1 - f) / 0.08 : 1; if (!G) return;
  g.save(); g.globalAlpha *= a; G.shadow(g, x + (x1 - x) * q, y + 6 + (y1 - y) * q, 5, 0.25);
  if (!b && !V.lite) G.streak(g, cx - (x1 - x) * 0.14, cy + 6 * sin(q * PI + 0.5), cx, cy, 1.6, KY.c, 0.5);
  g.translate(cx, cy); g.rotate(f * 16 * p.s); kyShoe(g); g.restore();
  if (b > 0 && b < 0.8) { var e2 = b / 0.8; G.flare(g, x1, y1 - 10, 10 + 24 * (1 - e2), KY.y, 1 - e2, 0.4 + e2); G.flare(g, x1, y1 - 10, 6 + 12 * (1 - e2), KY.w, 1 - e2, 1.2); G.ring(g, x1, y1 - 2, 5 + 26 * out(e2), KY.y, (1 - e2) * (1 - e2), { w: 3 * (1 - e2) + 0.6 }); if (!V.lite) G.lines(g, x1, y1 - 10, 10 + 8 * e2, 18 + 16 * e2, 8, 5, KY.c, (1 - e2) * 0.7); if (!V.lite) G.sparks(g, x1, y1 - 10, e2, 9, KY.c, { n: 7, r: 22, up: 0.7, len: 5 }); }      // 통!
} });
// 달려간 길: 노란 바람 띠가 한 번 훑고, 부딪힌 적마다 작은 별이 튄다. 줄 끝에서는 미끄러지며 멈춘 자국과 흙먼지
X.kind('ky_run', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, ca = p.ca, sa = p.sa, L = p.len * 16, k = out(u01(t / 0.16)), i, Q = p.Q, e, ex = x + ca * L, ey = y + sa * L; if (!G) return;
  if (t < 0.45) { e = 1 - t / 0.45; G.streak(g, x + ca * L * Math.max(0, k - 0.6), y - 6 + sa * L * Math.max(0, k - 0.6), x + ca * L * k, y - 6 + sa * L * k, 2.6 * e + 0.5, KY.y, e * 0.6);
    for (i = -2; i <= 2; i++) if (i) G.streak(g, x + ca * L * Math.max(0, k - 0.45) - sa * i * 6, y - 6 + sa * L * Math.max(0, k - 0.45) + ca * i * 5, x + ca * L * k * (0.9 - 0.08 * Math.abs(i)) - sa * i * 6, y - 6 + sa * L * k * (0.9 - 0.08 * Math.abs(i)) + ca * i * 5, 1, i % 2 ? KY.w : KY.c, e * 0.6); }
  for (i = 0; i < Q.length; i++) { e = u01((t - 0.03 * i) / 0.45); if (e <= 0 || e >= 1) continue; var px = Q[i][0] * 16 + 8, py = Q[i][1] * 16 + 1;      // 통, 통: 작은 별과 고리 (흰 덩어리가 되지 않게 작게)
    G.flare(g, px, py, 5 + 9 * (1 - e), i % 2 ? KY.w : KY.y, 1 - e, i + e * 2); G.ring(g, px, py + 8, 4 + 15 * out(e), KY.y, (1 - e) * (1 - e), { w: 2 * (1 - e) + 0.6 }); if (!V.lite) G.sparks(g, px, py, e, i + 7, KY.c, { n: 5, r: 17, up: 0.6, len: 4 }); }
  e = u01((t - 0.1) / 0.8); if (e > 0 && e < 1) { for (i = -1; i <= 1; i++) G.streak(g, ex - ca * (20 + 6 * i), ey + 7 - sa * (20 + 6 * i) + i * 3, ex - ca * 4, ey + 7 - sa * 4 + i * 3, 1.2, KY.c, (1 - e) * 0.7); if (!V.lite) G.dust(g, ex + ca * 5, ey + 9 + sa * 5, e, 5, 0.26 * (1 - e)); }      // 미끄러지며 멈춘다
  if (p.big && t < 0.5) { e = t / 0.5; G.ring(g, ex, ey + 6, 8 + 40 * out(e), KY.y, (1 - e) * (1 - e), { w: 4 * (1 - e) + 0.8 }); }
} });
// 발자국 (바닥): 달린 길에 좌우로 번갈아 찍힌 고무신 자국과 작은 흙먼지. 천천히 옅어진다
X.kind('e3ky_steps', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, ca = p.ca, sa = p.sa, L = p.len * 16, k = out(u01(t / 0.16)), a = u01((p.dur - t) / 1.0), n = 9, i, d, s, px, py, e; if (!G) return;
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { d = L * (i + 0.6) / n; if (d > L * k) break; s = i % 2 ? 1 : -1; px = x + ca * d - sa * s * 3.4; py = y + 8 + sa * d + ca * s * 2.6;
    g.save(); g.translate(px, py); g.rotate(Math.atan2(sa, ca)); g.fillStyle = '#0e1a0a'; g.globalAlpha *= 0.8; g.beginPath(); g.ellipse(0, 0, 4.6, 2.3, 0, 0, PI * 2); g.fill(); g.fillStyle = '#3a5a2a'; g.beginPath(); g.ellipse(-0.8, -0.5, 2.6, 0.9, 0, 0, PI * 2); g.fill(); g.restore();
    e = u01(t * 2.2 - i * 0.06); if (e > 0 && e < 1 && !V.lite && i % 2 === 0) G.dust(g, px, py - 1, e, i + 2, 0.22 * (1 - e)); }
  g.restore();
} });
// 달리기 전: 바나나 한 송이를 꺼내 먹고 껍질을 위로 던진다. 노란 힘의 고리가 퍼진다 (각성)
function kyBanana(g, r) { g.save(); g.rotate(r); g.fillStyle = KY.k; g.beginPath(); g.moveTo(-9, -1); g.quadraticCurveTo(0, 8.4, 10, -2.4); g.quadraticCurveTo(0, 3.4, -9, -1); g.fill(); g.lineWidth = 1.6; g.strokeStyle = KY.k; g.stroke(); g.fillStyle = KY.y; g.beginPath(); g.moveTo(-8, -0.6); g.quadraticCurveTo(0, 7, 9, -1.8); g.quadraticCurveTo(0, 2.4, -8, -0.6); g.fill(); g.strokeStyle = KY.c; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-5, 1.2); g.quadraticCurveTo(0, 4.4, 6, 0.6); g.stroke(); g.fillStyle = KY.br; g.fillRect(8.4, -3, 1.8, 2); g.restore(); }      // 바나나 하나: 먹선 · 노랑 · 밝은 줄 · 갈색 꼭지
// 끝: 줄 끝에서 끼익 미끄러져 서는 먼지와 바닥의 긁힌 줄, 맞은 적마다 머리 곁을 도는 별 셋 (한 조각이 모두 그린다)
X.kind('e3ky_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, Q = p.Q, t = f * p.dur, tm = V.calmN ? 0 : time, ex = x + p.ca * p.len * 16, ey = y + p.sa * p.len * 16, e = u01(t / 0.5), fo = u01((p.dur - t) / 0.6), j, i, an, px, py; if (!G) return;
  for (i = -1; i <= 1; i += 2) G.streak(g, ex - p.ca * 26 - p.sa * i * 4, ey + 6 - p.sa * 26 + p.ca * i * 3, ex - p.ca * 4 - p.sa * i * 4, ey + 6 - p.sa * 4 + p.ca * i * 3, 1.2, KY.c, 0.6 * (1 - e));
  if (e < 1) { G.dust(g, ex + p.ca * 6, ey + 6, e, 5, 0.3 * (1 - e)); G.ring(g, ex, ey + 6, 5 + 22 * G.out(e), KY.y, (1 - e) * (1 - e), { w: 2 }); if (!V.lite) G.sparks(g, ex, ey + 2, e, 9, KY.w, { n: 7, r: 22, up: 0.6, len: 5 }); }
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 - 12; G.ring(g, px, py, 8, KY.y, 0.35 * fo, { w: 0.8, sq: 0.4, core: false }); for (i = 0; i < 3; i++) { an = tm * 5 + i * 2.09 + j; G.flare(g, px + cos(an) * 8, py + sin(an) * 3.2, 3.4 + 1.2 * sin(tm * 9 + i), i % 2 ? KY.w : KY.y, fo * (sin(an) > -0.3 ? 1 : 0.45), an); } }
} });
X.kind('ky_eat', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, q, an, e = u01((f - 0.5) / 0.5), hx = x + p.s * 9, hy = y - 10; if (!G) return;
  G.pool(g, x, y + 4, 22, KY.y, 0.6 * sin(PI * f)); G.glow(g, x, y - 8, 16 + 8 * e, KY.y, 0.5 * sin(PI * f));
  if (f < 0.55) { g.save(); g.globalAlpha *= 1 - u01((f - 0.35) / 0.2); g.translate(hx, hy - 4 * sin(f * 20)); g.scale(G.back(u01(f / 0.15)), G.back(u01(f / 0.15))); for (i = 0; i < 3; i++) if (f < 0.18 + i * 0.12) kyBanana(g, -0.5 + i * 0.45); g.restore(); }      // 한 송이가 하나씩 사라진다
  for (i = 0; i < 5; i++) { q = u01(f * 1.3 - i * 0.07); if (q <= 0 || q >= 1) continue; an = -PI / 2 + (i - 2) * 0.42; g.save(); g.globalAlpha *= 1 - q * q; g.translate(x + cos(an) * 26 * q, y - 14 + sin(an) * 38 * q + 34 * q * q); g.rotate(q * 9 + i); g.scale(0.8, 0.8); kyPeel(g, 0.7); g.restore(); }
  if (e > 0) { G.ring(g, x, y + 6, 8 + 34 * out(e), KY.y, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8 }); if (!V.lite) { G.lines(g, x, y - 8, 12 + 10 * e, 20 + 22 * e, 9, 3, KY.c, (1 - e) * 0.7, 0.8); G.embers(g, x, y + 6, 26, 40, time * 2, 7, KY.y, 6, 1 - e); } }
} });
X.kind('ky_peel', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, a = f < 0.03 ? f / 0.03 : f > 0.93 ? (1 - f) / 0.07 : 1, pop = G ? G.back(u01(t / 0.18)) : 1, tw = Math.max(0, sin(t * 2.2 + x) - 0.9) * 10; if (!G) return;
  g.save(); g.globalAlpha *= a; G.shadow(g, x, y + 4, 8, 0.28);
  g.translate(x, y + 5 - 6 * sin(PI * u01(t / 0.22))); g.scale(pop, pop * 0.62); kyPeel(g, 1); g.restore();
  if (tw > 0) G.flare(g, x + 4, y + 1, 5 * tw, KY.w, a * tw, 0.3);
} });
X.kind('ky_peel_go', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, k = out(f), a = 1 - f, i, an; if (!G) return;
  g.save(); g.globalAlpha *= a; for (i = 0; i < 3; i++) G.streak(g, x - 8 + i * 2, y + 6 - i * 4, x + 22 * k + i * 3, y + 5 - i * 4, 1.3, i % 2 ? KY.w : KY.y, 0.9);      // 휙 미끄러지는 줄
  g.save(); g.translate(x + 30 * k, y + 2 - 22 * sin(PI * f)); g.rotate(f * 14); g.scale(0.9, 0.9); kyPeel(g, 0.8); g.restore();
  for (i = 0; i < 3; i++) { an = f * 9 + i * 2.1; G.flare(g, x + cos(an) * 9, y - 20 + sin(an) * 3, 4.4, KY.y, 1, an); }      // 머리 위를 도는 별
  if (!V.lite) G.dust(g, x, y + 9, f, 3, 0.3);
  g.restore();
} });
// 달려간 골 (바닥): 고무신이 미끄러지며 판 긴 흙 골. 가장자리의 밝은 긁힌 줄과 밀려난 흙덩이, 멈춘 자리의 부채꼴 금이 끝까지 남는다
X.kind('e3ky_road', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, L = p.len * 16, k = out(u01(t / 0.18)), a = u01((p.dur - t) / 1.0), an = Math.atan2(p.sa, p.ca), i, d, s, w; if (!G) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y + 8); g.rotate(an); g.lineCap = 'round';
  g.strokeStyle = '#1e1408'; g.globalAlpha = a * 0.6; g.lineWidth = 11; g.beginPath(); g.moveTo(6, 0); g.lineTo(L * k, 0); g.stroke();
  g.strokeStyle = '#5a4020'; g.globalAlpha = a * 0.85; g.lineWidth = 6.4; g.beginPath(); g.moveTo(6, 0); g.lineTo(L * k, 0); g.stroke();
  g.strokeStyle = '#3a2810'; g.lineWidth = 1.2; for (i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(8, i * 1.9); g.lineTo(L * k - 2, i * 1.9); g.stroke(); }      // 골 안의 긁힌 결
  g.strokeStyle = '#d8c89a'; g.globalAlpha = a * 0.7; g.lineWidth = 1; for (s = -1; s <= 1; s += 2) { g.beginPath(); g.moveTo(8, s * 5.6); g.lineTo(L * k - 2, s * 5.6); g.stroke(); }
  g.globalAlpha = a;
  for (i = 0; i < (V.lite ? 7 : 14); i++) { d = L * (i + 0.5) / 14; if (d > L * k) break; s = i % 2 ? 1 : -1; w = 2.4 + 2 * hs(i, 3);      // 양옆으로 밀려난 흙덩이
    g.fillStyle = '#2e2010'; g.beginPath(); g.ellipse(d, s * (8.6 + 2 * hs(i, 5)) + 1, w + 0.6, w * 0.7 + 0.5, 0, 0, PI * 2); g.fill(); g.fillStyle = '#8a6a3c'; g.beginPath(); g.ellipse(d, s * (8.6 + 2 * hs(i, 5)), w, w * 0.62, 0, 0, PI * 2); g.fill(); }
  if (k >= 1) { g.strokeStyle = '#1e1408'; g.lineWidth = 1.8; g.globalAlpha = a * 0.8 * u01((t - 0.18) / 0.1);      // 멈춘 자리에서 앞으로 퍼진 금
    for (i = -3; i <= 3; i++) { d = 12 + 12 * hs(i + 4, 7); g.beginPath(); g.moveTo(L, i * 1.4); g.lineTo(L + d * 0.5, i * 3.2 + (hs(i + 4, 9) - 0.5) * 3); g.lineTo(L + d, i * 5.4); g.stroke(); } }
  g.restore();
} });
// 달리는 흙먼지 길: 넓은 노란 바람이 한 번 훑고, 길 양옆으로 흙먼지 덩이가 차례로 솟아 길게 남는다. 멈춘 자리에서는 흙이 앞으로 부채처럼 튄다
X.kind('e3ky_dash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, ca = p.ca, sa = p.sa, L = p.len * 16, k = out(u01(t / 0.18)), ex = x + ca * L, ey = y + sa * L, n = V.lite ? 4 : 7, i, d, s, q, e, an; if (!G) return;
  if (t < 0.4) { e = 1 - t / 0.4; G.streak(g, x + ca * L * Math.max(0, k - 0.75), y - 4 + sa * L * Math.max(0, k - 0.75), x + ca * L * k, y - 4 + sa * L * k, 15 * e + 1, KY.y, e * 0.5); G.streak(g, x + ca * L * Math.max(0, k - 0.6), y - 4 + sa * L * Math.max(0, k - 0.6), x + ca * L * k, y - 4 + sa * L * k, 6 * e + 0.6, KY.w, e * 0.8); }
  for (i = 0; i < n; i++) { d = L * (i + 0.4) / n; q = u01((t - 0.03 * i) / (p.dur - 0.5)); if (q <= 0 || q >= 1) continue; s = i % 2 ? 1 : -1;
    G.dust(g, x + ca * d - sa * s * 17, y + 8 + sa * d + ca * s * 14, q, i + 4, 0.62 * (1 - q) * (1 - q * q), false); }
  e = u01((t - 0.16) / 0.6); if (e > 0 && e < 1) {      // 끼익: 멈춘 자리의 부채꼴 흙
    an = Math.atan2(sa, ca); for (i = -3; i <= 3; i++) G.streak(g, ex + cos(an + i * 0.2) * (8 + 30 * out(e)), ey + 6 + sin(an + i * 0.2) * (8 + 30 * out(e)) * 0.7 - 16 * sin(PI * e), ex + cos(an + i * 0.2) * (16 + 44 * out(e)), ey + 6 + sin(an + i * 0.2) * (16 + 44 * out(e)) * 0.7 - 22 * sin(PI * e), 2.4 * (1 - e) + 0.5, i % 2 ? '#8a6a3c' : '#d8c89a', 1 - e);
    G.dust(g, ex + ca * 22, ey + 7 + sa * 22, e, 11, 0.7 * (1 - e * e), true); if (!V.lite) G.debris(g, ex + ca * 8, ey + 4 + sa * 8, e, 13, '#8a6a3c', { n: 10, r: 40, h: 26, s: 2.8, dark: '#2e2010' });
    G.ring(g, ex, ey + 7, 8 + 34 * out(e), KY.c, (1 - e) * (1 - e), { w: 3 * (1 - e) + 0.8, sq: 0.6 }); }
} });
// 집채만 한 바나나 (한 번 구워 둔다): 껍질 셋이 꽃처럼 벗겨지고 속살이 하얗게 드러난다. k = 0 통째 · 1 벗겨진 것
function kyBigBanana(k) {
  return bake('ky_big' + k, 190, 200, 95, 176, function (q) { var gr, i, ink = '#4a2c08'; function fruit(m) { q.beginPath(); q.moveTo(-20 - m, 0); q.bezierCurveTo(-30 - m, -44, -24 - m, -104, 0, -148 - m); q.quadraticCurveTo(7, -152 - m, 12 + m, -146); q.bezierCurveTo(2, -100, 14 + m, -44, 24 + m, 0); q.closePath(); } if (k) { q.fillStyle = ink; fruit(1.6); q.fill(); gr = q.createLinearGradient(-26, 0, 24, 0); gr.addColorStop(0, '#fffdf0'); gr.addColorStop(0.6, '#fff4cc'); gr.addColorStop(1, '#e8cc8a'); q.fillStyle = gr; fruit(0); q.fill(); q.strokeStyle = '#ecd49a'; q.lineWidth = 1.5; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(-12 + i * 11, -4); q.bezierCurveTo(-18 + i * 11, -50, -12 + i * 6, -100, 2 + i * 2, -136); q.stroke(); } q.save(); fruit(0); q.clip(); q.fillStyle = 'rgba(190,140,60,.45)'; q.beginPath(); q.moveTo(30, 4); q.lineTo(6, 4); q.bezierCurveTo(-2, -46, -2, -104, 8, -152); q.lineTo(34, -152); q.fill(); q.fillStyle = 'rgba(150,100,30,.35)'; q.beginPath(); q.moveTo(34, 4); q.lineTo(17, 4); q.bezierCurveTo(6, -46, 3, -104, 10, -152); q.lineTo(40, -152); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 5; q.beginPath(); q.moveTo(-15, -22); q.bezierCurveTo(-20, -60, -15, -102, -2, -134); q.stroke(); q.fillStyle = '#8a5a1e'; q.beginPath(); q.ellipse(6, -149, 9, 6, 0.1, 0, PI * 2); q.fill(); q.restore(); [[-1, 78, 52], [1, 80, 48], [-0.15, 34, 66]].forEach(function (P, j) { var s = P[0] < -0.5 ? -1 : P[0] > 0.5 ? 1 : 0.3; function peel(m) { q.beginPath(); q.moveTo(-18 - m, 2 + m); q.quadraticCurveTo(-16, -52 - m, s * P[1] * 0.55, -58 - m); q.quadraticCurveTo(s * P[1] * 1.1, -44 - m, s * P[1] * 1.12, P[2] * 0.14 + m * 2); q.quadraticCurveTo(s * P[1] * 0.82, -26, s * P[1] * 0.5, -22 + m); q.quadraticCurveTo(16, -12, 20 + m, 2 + m); q.closePath(); } q.fillStyle = ink; peel(1.6); q.fill(); gr = q.createLinearGradient(0, -60, 0, 10); gr.addColorStop(0, j === 2 ? '#ffd83a' : '#fff0a0'); gr.addColorStop(0.4, '#ffdc3a'); gr.addColorStop(1, '#e09a14'); q.fillStyle = gr; peel(0); q.fill(); q.strokeStyle = '#fff8c8'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(-8, -34); q.quadraticCurveTo(s * P[1] * 0.5, -60, s * P[1] * 0.98, -22); q.stroke(); }); } else { q.fillStyle = ink; fruit(2); q.fill(); gr = q.createLinearGradient(-26, 0, 24, 0); gr.addColorStop(0, '#fff4a0'); gr.addColorStop(0.35, '#ffe03a'); gr.addColorStop(1, '#d88e10'); q.fillStyle = gr; fruit(0); q.fill(); q.strokeStyle = '#c07c10'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(8, -4); q.bezierCurveTo(-2, -50, -4, -100, 6, -140); q.stroke(); q.fillStyle = '#5a3a10'; q.fillRect(1, -160, 9, 14); } q.fillStyle = ink; q.beginPath(); q.ellipse(2, 3, 21, 8, 0, 0, PI * 2); q.fill(); q.fillStyle = '#a86c14'; q.beginPath(); q.ellipse(2, 2, 18, 6, 0, 0, PI * 2); q.fill(); });
}
function kySkin() {      // 땅에 널린 바나나 껍질 하나
  return bake('ky_peelS', 40, 28, 20, 16, function (q) { var i; [[-16, 5], [16, 4], [-7, 9], [8, 10]].forEach(function (P) { [['#4a2c08', 1.4], [P[1] > 6 ? '#ffe66a' : '#f4bc24', 0]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); q.moveTo(-4 - c[1], -6 - c[1]); q.quadraticCurveTo(P[0] * 0.8, -8 - c[1], P[0] + (P[0] > 0 ? c[1] : -c[1]), P[1] + c[1]); q.quadraticCurveTo(P[0] * 0.5, 0, 4 + c[1], -2 + c[1]); q.closePath(); q.fill(); }); }); q.fillStyle = '#4a2c08'; q.beginPath(); q.ellipse(0, -7, 4.4, 3.6, 0, 0, PI * 2); q.fill(); q.fillStyle = '#8a5a18'; q.beginPath(); q.ellipse(0, -7.6, 3, 2.4, 0, 0, PI * 2); q.fill(); });
}
X.kind('e3ky_fall', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), HIT = 0.28, u = t - HIT, i, a, e, sc = p.big ? 0.86 : 0.74, op, by, sq, r; y += 7;
  if (!p.up) { if (u < 0 && !V.calmN) { G.shadow(g, x, y, 50 * t / HIT, 0.5); return; } G.soft(g, x, y, 92, '#3a2404', 0.5 * al, 0.62); G.glow(g, x, y, 84, KY.y, al * (0.32 + 0.06 * sin(tm * 4)), 0.62); G.ring(g, x, y, 62 * sc, '#ffe66a', al * 0.5, { w: 2.4, sq: 0.62 }); for (i = 0; i < 11; i++) { a = i / 11 * PI * 2 + 0.2; r = (52 + 34 * hs(i, 3)) * sc; e = V.calmN ? 1 : u01((u - 0.05 * hs(i, 4)) / 0.5); if (e <= 0) continue; g.save(); g.translate(x + cos(a) * r * e, y + sin(a) * r * 0.6 * e - 64 * 4 * e * (1 - e)); g.rotate((1 - e) * 7 + (hs(i, 5) - 0.5) * 0.6); put(g, kySkin(), 0, 0, 1.05, null, al); g.restore(); if (e >= 1) { e = Math.pow(sin(PI * ((tm * 0.6 + hs(i, 6)) % 1)), 4); G.flare(g, x + cos(a) * r, y + sin(a) * r * 0.6 - 8, 9 * e + 1, '#fffbe0', e * al, 0.3); } } return; }      // 둘레에 널린 껍질이 번갈아 반짝인다
  if (V.calmN) return; by = u < 0 ? y - 280 * (1 - Math.pow(t / HIT, 2)) : y; op = G.back(u01((u - 0.22) / 0.26)); sq = u > 0 ? 1 - 0.3 * Math.exp(-u * 9) * Math.cos(u * 34) : 1.12; a = 1 - G.io(u01((u - 0.95) / 0.35)); if (a > 0) { if (u < 0) G.streak(g, x, by - 320, x, by - 60, 40, KY.y, 0.6); G.glow(g, x, by - 70, 100, KY.y, 0.45 * a); g.save(); g.translate(x, by); g.rotate(0.05 * sin(t * 7)); if (op < 0.02) put(g, kyBigBanana(0), 0, 0, sc * (2 - sq), sc * sq, a); else put(g, kyBigBanana(1), 0, 0, sc * (0.5 + 0.5 * op) * (2 - sq), sc * sq, a); g.restore(); if (op > 0.3) for (i = 0; i < 10; i++) { e = i / 10 * PI * 2 + t * 0.5; G.streak(g, x + cos(e) * 64, by - 88 + sin(e) * 64, x + cos(e) * (96 + 20 * sin(t * 6 + i)), by - 88 + sin(e) * (96 + 20 * sin(t * 6 + i)), 3.4, i % 2 ? '#ffffff' : KY.y, 0.7 * a * u01((u - 0.3) * 4)); } }      // 쿵 떨어져 껍질이 활짝 벗겨진다
  if (u > 0) { e = u01(u / 0.55); G.ring(g, x, y, 14 + 112 * G.out(e), KY.y, (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.62 }); if (u < 0.12) G.glow(g, x, y - 10, 90, '#ffffff', (1 - u / 0.12) * 0.7); if (!V.lite) { G.debris(g, x, y, u01(u / 1.0), 6, '#a8804a', { n: 12, r: 80, h: 64, s: 4, dark: '#2a1a08' }); for (i = 0; i < 8; i++) { e = i / 8 * PI * 2; G.dust(g, x + cos(e) * (40 + 44 * G.out(u01(u / 0.9))), y + sin(e) * (24 + 28 * G.out(u01(u / 0.9))), u01(u / 1.2), i, 0.5 * (1 - u01(u / 1.2)), false); } } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('kiyoung', big)], B = S.beats;
  K.reg('kiyoung', big, { motion: big ? '바나나 한 송이를 먹고 껍질 다섯 흩뿌리기' : '고무신으로 달리며 바나나 껍질 깔기',
    cast: function (c) {
      con(c); c.ky = { o: [c.ux, c.uy], ca: c.dx, sa: c.dy }; c.dim(B[0] + 0.7).sfx('swoosh'); K.G.buzz(c, [12, 30, 12, 30, 12]);
      c.fx('ky_shoe', { x: c.ux, y: c.uy, x1: c.ux + c.dx * 5, y1: c.uy + c.dy * 5, s: c.dx < 0 ? -1 : 1, d: 0.08, dur: B[0] + 0.3 });
      if (big) c.fx('ky_eat', { x: c.ux, y: c.uy, s: c.dx < 0 ? -1 : 1, dur: B[0] + 0.1 });
      c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '힘이 난다!' : '달려라!', s: c.dx < 0 ? -1 : 1, dur: B[0] + 0.25 });
      if (!c.calm) c.streak(5, atan2(c.dy, c.dx), KY.y, 0.2, 0.4).pose('shake', B[0], 1.5);
    },
    beat: function (c) {
      var a = c.ky || { o: [c.ux, c.uy], ca: c.dx, sa: c.dy }, Q = [];
      c.hits(function (x, y) { Q.push([x, y]); c.burst(x, y, [KY.y, KY.c, '#2a2a2a'], c.lite ? 2 : 4, { spd: 60, up: 30, life: 0.4 }); }, 6);
      c.at(0.2, function (c2) { var bx = a.o[0] + a.ca * 3, by = a.o[1] + a.sa * 3; c2.fx('e3ky_fall', { x: bx, y: by, big: big, dur: 4.6 }); c2.fx('e3ky_fall', { x: bx, y: by, L: 0, up: 1, big: big, dur: 2.2 }); c2.at(0.28, function (c3) { c3.boom('slam').shake(0.38).stop(0.06); K.G.buzz(c3, [80, 30, 130]); }); c2.at(0.52, function (c3) { c3.sfx('hf_pop'); }); });
      c.fx('e3ky_road', { x: a.o[0], y: a.o[1], ca: a.ca, sa: a.sa, len: 6, dur: 3.3 }); c.fx('e3ky_steps', { x: a.o[0], y: a.o[1], ca: a.ca, sa: a.sa, len: 6, dur: 3.0 }); c.fx('e3ky_dash', { x: a.o[0], y: a.o[1], ca: a.ca, sa: a.sa, len: 6, dur: big ? 2.2 : 1.9 }); c.fx('ky_run', { x: a.o[0], y: a.o[1], ca: a.ca, sa: a.sa, len: 6, Q: Q, big: big, dur: 1.2 }); c.fx('e3ky_fin', { x: a.o[0], y: a.o[1], ca: a.ca, sa: a.sa, len: 6, Q: Q, d: 0.3, dur: 1.4 }); c.at(0.16, function (c2) { c2.sfx('step').shake(0.1); });
      c.boom('slam').shake(big ? 0.28 : 0.22).stop(0.05).flash(KY.c, 0.05).light(c.cx, c.cy, 36, KY.y, 0.5, 0.3); K.G.buzz(c, [60, 30, 90]);
    } });
});

// ── 도깨비 (8.9.34 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 큰 눈 결정이 갈라져 첫눈이 되고, 발밑에 부드러운 눈밭이 번진다. 눈송이가 어깨에 내려앉은 아군마다 빛이 오르고,
//   눈이 그치면 얇은 눈꽃 막이 남는다. 각성은 눈밭에 메밀꽃이 피고 볕이 든다. 점 그림이던 눈밭 · 결정 · 꽃을 붓의 결로 다시 그렸다 (조각 이름과 칸은 그대로: t_sk2ember 가 본다). 박자와 숫자는 그대로 ──
var DK = { w: '#ffffff', b: '#cfe8ff', d: '#6aa8e0', n: '#2a4a7a', s: '#fff2a8', o: '#ffb441', p: '#ffd6e0', pd: '#d281a0', g: '#3a8a5a' };
function dkFlake(g, G, x, y, r, rot, a, col) {      // 눈 결정 하나: 여섯 가지와 곁가지 (번짐 · 흰 줄)
  if (!(a > 0) || !(r > 0.5)) return; var i, an, c0, s0; G.glow(g, x, y, r * 1.5, col || DK.b, a * 0.6);
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= Math.min(1, a); g.lineCap = 'round';
  [[DK.d, Math.max(1.4, r * 0.24), 0.5], [DK.w, Math.max(0.7, r * 0.11), 1]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha *= L[2]; g.beginPath(); for (i = 0; i < 6; i++) { an = i * PI / 3; c0 = cos(an); s0 = sin(an); g.moveTo(0, 0); g.lineTo(c0 * r, s0 * r); if (r > 4) { g.moveTo(c0 * r * 0.55, s0 * r * 0.55); g.lineTo(c0 * r * 0.55 + cos(an + 0.9) * r * 0.3, s0 * r * 0.55 + sin(an + 0.9) * r * 0.3); g.moveTo(c0 * r * 0.55, s0 * r * 0.55); g.lineTo(c0 * r * 0.55 + cos(an - 0.9) * r * 0.3, s0 * r * 0.55 + sin(an - 0.9) * r * 0.3); } } g.stroke(); g.globalAlpha /= L[2]; });
  g.restore();
}
function dkBloom(g, x, y, r, a) {      // 메밀꽃 한 송이: 분홍 그늘 · 흰 꽃잎 다섯 · 노란 꽃술
  var j, t; g.save(); g.globalAlpha *= a; for (j = 0; j < 5; j++) { t = j * PI * 0.4; g.fillStyle = DK.pd; g.beginPath(); g.arc(x + sin(t) * r, y - cos(t) * r + 0.7, r * 0.82, 0, PI * 2); g.fill(); } for (j = 0; j < 5; j++) { t = j * PI * 0.4; g.fillStyle = j % 2 ? '#ffeef4' : DK.w; g.beginPath(); g.arc(x + sin(t) * r, y - cos(t) * r, r * 0.72, 0, PI * 2); g.fill(); }
  g.fillStyle = DK.o; g.beginPath(); g.arc(x, y, r * 0.55, 0, PI * 2); g.fill(); g.fillStyle = '#fff695'; g.beginPath(); g.arc(x - r * 0.12, y - r * 0.15, r * 0.28, 0, PI * 2); g.fill(); g.restore();
}
// 눈밭 (바닥): 가운데가 밝고 가장자리가 풀린 눈, 가장자리의 눈더미, 반짝임. 각성은 메밀꽃이 자라 피고 눈이 그치면 볕이 든다
X.kind('dk_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (a.cut || !G) return;
  var calm = V.calmN, lite = DS.ultMotion.compact(V), t = p.t, light = a.big && a.done ? u01((t - a.last) * 3) : 0;
  var r = (a.big ? 69 : 56) * (calm ? 1 : out(u01(t / a.last))), alpha = fade(f, 0.16, 0.25), i, th, d, px, py, gr, grow, hgt, lean, k;
  if (r < 2) return; y += 6; g.save(); g.globalAlpha *= alpha;
  g.save(); g.translate(x, y); g.scale(1, 0.54);
  gr = g.createRadialGradient(0, 6, 0, 0, 6, r * 1.1); gr.addColorStop(0, '#1c2c5040'); gr.addColorStop(0.8, '#1c2c5060'); gr.addColorStop(1, '#1c2c5000'); g.fillStyle = gr; g.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);      // 눈 아래의 푸른 그늘
  gr = g.createRadialGradient(-r * 0.2, -r * 0.25, 0, 0, 0, r); gr.addColorStop(0, light > 0.5 ? '#fffaf0ff' : '#ffffffff'); gr.addColorStop(0.6, light > 0.5 ? '#fff0d8f4' : '#e8f4fff4'); gr.addColorStop(0.88, '#b4d8f8d0'); gr.addColorStop(1, '#a8d0f400'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, PI * 2); g.fill();
  g.restore();
  for (i = 0; i < (lite ? 6 : 12); i++) { th = i * 0.55 + hs(i, 2); G.soft(g, x + cos(th) * r * 0.9, y + sin(th) * r * 0.9 * 0.54, 8 + 5 * hs(i, 4), i % 2 ? '#eef8ff' : '#c4e0f8', 0.55, 0.6); }      // 가장자리의 눈더미
  if (light) {      // 눈이 그친 뒤의 볕: 가장자리가 풀린 빛줄기 세 겹
    g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y); gr = g.createLinearGradient(0, -118, 0, 34); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(0.7, '#fff2a8c0'); gr.addColorStop(1, '#fff2a800'); g.fillStyle = gr;      // 아래로 갈수록 풀린다
    for (i = 0; i < 6; i++) { var sx = i * 27 - 80, width = i % 2 ? 5 : 13, sway = calm ? 0 : sin(t * 1.3 + i) * 3;
      for (k = 0; k < 3; k++) { var ww = width * (1.7 - k * 0.55); g.globalAlpha = alpha * light * (0.1 + k * 0.07); g.beginPath(); g.moveTo(sx + 52 + sway - ww * 0.4, -118); g.lineTo(sx + 52 + sway + ww * 0.4, -118); g.lineTo(sx + ww, 34); g.lineTo(sx - ww, 34); g.fill(); } }
    g.restore(); G.glow(g, x, y + 4, r * 0.95, '#ffe9a0', light * 0.22, 0.55);
  }
  for (i = 0; i < (lite ? 9 : 22); i++) {
    th = i * 2.4; d = r * (0.3 + hs(i, 3) * 0.6); px = x + cos(th) * d; py = y + sin(th) * d * 0.53;
    grow = a.big ? u01((t - 0.65 - hs(i, 5) * 0.88) * 3) : 0;
    if (!grow) { k = sin(PI * ((t * 0.7 + hs(i, 7)) % 1)); if (i % 2 === 0) G.flare(g, px, py, 3.6 * k, DK.w, k * 0.9, 0); continue; }      // 눈 위의 반짝임
    hgt = (5 + 8 * hs(i, 13)) * (calm ? 1 : out(grow)); lean = calm ? 0 : sin(i + t * 3) * 2;
    g.save(); g.strokeStyle = '#1e5a44'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + lean * 0.3, py - hgt * 0.6, px + lean, py - hgt); g.stroke(); g.strokeStyle = '#6ab878'; g.lineWidth = 0.7; g.stroke();
    g.fillStyle = DK.g; g.beginPath(); g.ellipse(px + 2.2, py - hgt * 0.4, 2.6, 1.1, -0.5, 0, PI * 2); g.fill(); g.restore();
    if (grow > 0.45) dkBloom(g, px + lean, py - hgt, (i % 3 ? 1.5 : 2.1) * out(u01((grow - 0.45) * 2.2)), 1);
    if (light && i % 3 === 0) G.flare(g, px + 5, py - hgt - 4, 4.4, DK.s, light, 0.4);
  }
  g.restore();
} });
// 눈밭 위의 공기: 둥근 눈송이가 천천히 내리고 (각성은 꽃잎도 함께), 박자마다 부드러운 빛의 고리가 번진다. 눈이 그친 뒤에는 작은 빛이 반짝이다 옅어진다
X.kind('dk_air', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cut) return;
  var t = p.t, tm = V.calmN ? 0 : time, al = fade(f, 0.12, 0.3), done = a.done ? u01((t - a.last) * 2) : 0, R = a.big ? 69 : 56, i, k, tw;
  g.save(); g.globalAlpha *= al;
  if (!V.lite) { G.drift(g, x, y + 24, R * 2.3, 120, tm, 5, ['#ffffff', '#e4f2ff'], a.big ? 22 : 14, 0.95 * (1 - done * 0.7), { round: 1, s: a.big ? 2.3 : 1.8, fall: 0.24, sway: 6 });
    if (a.big) G.drift(g, x, y + 24, R * 2.1, 110, tm * 0.8, 9, ['#ffd6e0', '#ffffff', '#fff0c8'], 9, 0.9, { s: 2.6, fall: 0.2, sway: 9 });
    for (i = 0; i < 5; i++) { k = (tm * 0.22 + hs(i, 3)) % 1; dkFlake(g, G, x + (hs(i, 5) - 0.5) * R * 2 + sin(tm + i) * 5, y - 70 + k * 96, 3.2 + 1.6 * hs(i, 7), tm * 0.8 + i, sin(PI * k) * (1 - done * 0.7)); } }      // 큰 결정 몇 송이
  for (i = 0; i < p.B.length; i++) { k = (t - p.B[i]) / 0.7; if (k > 0 && k < 1) { G.ring(g, x, y + 6, 10 + R * 1.1 * out(k), a.big && i === p.B.length - 1 ? '#ffe9a0' : '#cfe8ff', (1 - k) * (1 - k) * 0.55, { w: 2 * (1 - k) + 0.8, sq: 0.54 }); } }
  if (done && !V.lite) for (i = 0; i < 9; i++) { tw = sin(PI * ((t * 0.8 + hs(i, 7)) % 1)); G.flare(g, x + (hs(i, 9) - 0.5) * R * 1.8, y + 6 + (hs(i, 11) - 0.5) * R * 0.9, 4.4 * tw, a.big ? '#fff2a8' : '#ffffff', tw, 0); }
  g.restore();
} });
// 큰 눈 결정: 여섯 가지가 자라 빛나다가, 첫 회복에 끝이 떨어져 나와 작은 결정 여섯으로 흩어져 내린다 (각성은 가운데에 꽃 한 송이)
X.kind('dk_snow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (a.cut || !G) return;
  var calm = V.calmN, t = calm ? 0.32 : p.t, big = a.big, split = u01((t - a.first) * 1.65), u = G.back(u01(t * 3.4)), alpha = fade(f, 0.11, 0.33), cx = x + a.dir * (38 + 4 * sin(t * 4)), cy = y - 34 + 7 * t, i, an;
  g.save(); g.globalAlpha *= alpha;
  if (split < 1) { G.glow(g, cx, cy, 26 * u, DK.b, 0.3 * (1 - split)); dkFlake(g, G, cx, cy, 17 * u * (1 - split * 0.5), t * 0.83, (1 - split * split) * 0.9); if (big) dkBloom(g, cx, cy, 3.4 * u, 1 - split); else G.flare(g, cx, cy, 7 * u, DK.w, 1 - split, t); G.ring(g, cx, cy, 22 * u + 3 * sin(t * 6), DK.b, 0.35 * (1 - split), { w: 0.9, sq: 1, core: false }); }
  if (split > 0 && split < 1) for (i = 0; i < 6; i++) { an = i * PI / 3 + t * 0.83; dkFlake(g, G, cx + cos(an) * (8 + 26 * split), cy + sin(an) * (8 + 26 * split) + 40 * split * split, 5.4, t * 2 + i, 1 - split * split, big && i % 2 ? DK.p : DK.b); }
  if (t > a.first && t < a.first + 0.3) G.glow(g, cx, cy, 26, DK.w, (1 - (t - a.first) / 0.3) * 0.3);
  g.restore();
} });
// 아군 어깨에 내려앉은 눈송이 (아군마다 한 조각): 내려앉는 결정과 발밑의 빛, 오르는 빛가루. 막(ward)은 몸을 감싸는 얇은 눈꽃 테 (각성은 금빛과 꽃)
X.kind('dk_land', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var w = V.vu[p.tid], G = K.G; if (p.a.cut || !w || w.gone || w.u.dead || w.u.veil || !G) return;
  var calm = V.calmN, lag = 0.1 * hs(p.tid, 3), t = calm ? 0.22 : Math.max(0, p.t - lag), u = out(u01(t * 4)), sun = p.a.big && p.ward, q = FD(V, p), side = p.side, x = q[0], y = q[1], al = fade(f, 0.04, 0.33), C = sun ? DK.s : DK.b, i, k, e;
  g.save(); g.globalAlpha *= al;
  if (p.heal || p.clean) {
    dkFlake(g, G, x + side * (6 + 3 * (1 - u)), y - 5 - 18 * (1 - u) * (1 - u), t < 0.23 ? 5.4 : 3.6, t * 3, 1, C);      // 어깨에 내려앉는 결정
    e = u01(t / 0.45); if (e < 1) G.ring(g, x, y + 8, 4 + 12 * out(e), p.heal ? '#b8f4c8' : C, (1 - e) * (1 - e), { w: 2 * (1 - e) + 0.6 }); G.pool(g, x, y + 6, 12, p.heal ? '#b8f4c8' : C, 0.5 * (1 - e * 0.6));
    if (!calm && !V.lite) for (i = 0; i < 4; i++) { k = (t * 1.6 + i / 4) % 1; G.glow(g, x + (i - 1.5) * 4 + sin(t * 5 + i) * 1.5, y + 4 - 18 * k, 1.8, p.heal ? '#d8ffe0' : DK.w, sin(PI * k)); }      // 오르는 빛가루
  }
  if (p.ward) {
    k = out(u01(t * 2.4)); g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; [[sun ? DK.o : DK.d, 3.2, 0.3], [C, 1.3, 0.85], [DK.w, 0.5, 0.9]].forEach(function (L) { g.strokeStyle = L[0]; g.lineWidth = L[1]; g.globalAlpha = al * L[2]; g.beginPath(); g.ellipse(x, y - 3, 10, 13, 0, PI / 2 - PI * k, PI / 2 + PI * k); g.stroke(); }); g.restore();      // 몸을 감싸는 얇은 막이 아래에서 위로 닫힌다
    for (i = -1; i <= 1; i += 2) { if (sun) dkBloom(g, x + i * 10, y + 4 - 8 * k, 1.6, 1); else dkFlake(g, G, x + i * 10, y + 4 - 8 * k, 3.2, t + i, 1); }
    if (t < 0.35) G.glow(g, x, y - 3, 16, C, (1 - t / 0.35) * 0.5);
  }
  g.restore();
} });
// 겨눈 칸에 있던 이 중 실제로 나았거나 씻겼거나 막을 받은 이만 한 번씩 센다.
function dkRead(c, events, i) {
  var beat = events[i], marks = Object.create(null);
  if (beat.t !== 'beat' || c.dk.cut) return;
  if (beat.last) c.dk.done = true;
  for (var j = i + 1; j < events.length; j++) {
    var e = events[j]; if (DS.ultMotion.beatBoundary(e.t)) break;
    var key = e.t === 'heal' && e.v > 0 ? 'heal' : e.t === 'cleanse' ? 'clean' : e.t === 'buff' && e.s === 'shd' ? 'ward' : '';
    if (!key || beat.ids.indexOf(e.id) < 0) continue;
    var mark = marks[e.id] || (marks[e.id] = {});
    mark[key] = true;
  }
  c.hits(function (x, y, k, v) {
    var m = marks[v.id];
    if (!m || v.side !== c.u.side || v.dead) return;
    c.fx('dk_land', { x: x, y: y, tid: v.id, side: k % 2 ? -1 : 1, a: c.dk, heal: !!m.heal, clean: !!m.clean, ward: !!m.ward, dur: m.ward ? 1.25 : 0.45 });
  }, 16);
}
function dkTree(b) {      // 눈을 잔뜩 인 큰 나무 (한 번 구워 둔다 · 밑동이 원점). 각성은 하얀 꽃과 분홍 꽃이 핀 나무
  return bake('dk_tree' + b, 190, 138, 95, 130, function (q) { var L = [], n = 0, i; function br(x, y, a, l, w, d) { var x1 = x + cos(a) * l, y1 = y + sin(a) * l * 0.92, sd = ++n; q.strokeStyle = '#1e1620'; q.lineWidth = w + 1.8; q.beginPath(); q.moveTo(x, y); q.quadraticCurveTo((x + x1) / 2 + (hs(sd, 1) - 0.5) * l * 0.34, (y + y1) / 2, x1, y1); q.stroke(); q.strokeStyle = d > 3 ? '#5a4850' : '#6e5a60'; q.lineWidth = w; q.stroke(); q.strokeStyle = 'rgba(220,236,255,.8)'; q.lineWidth = w * 0.34; q.beginPath(); q.moveTo(x - w * 0.24, y); q.quadraticCurveTo((x + x1) / 2 - w * 0.24, (y + y1) / 2 - w * 0.2, x1, y1 - w * 0.3); q.stroke(); if (d <= 2) L.push([x1, y1, d]); if (!d) return; var m = d > 3 ? 3 : 2 + (hs(sd, 2) > 0.55 ? 1 : 0); for (var j = 0; j < m; j++) br(x1, y1, a + (j - (m - 1) / 2) * (0.78 + 0.2 * hs(sd, j + 3)) + (hs(sd, j + 7) - 0.5) * 0.3, l * (0.7 + 0.12 * hs(sd, j + 9)), w * 0.62, d - 1); }
    br(0, 0, -PI / 2, 40, 10, 4); for (i = 0; i < 16; i++) L.push([(hs(i, 31) - 0.5) * 104, -74 - 26 * hs(i, 32), 1]); L.sort(function (p, r) { return p[1] - r[1]; }); var C = b ? ['#c88aa8', '#ffc4dc', '#fff4f8', '#ffffff'] : ['#7c9cc4', '#c4dcf4', '#eef7ff', '#ffffff'];
    for (var ps = 0; ps < 4; ps++) for (i = 0; i < L.length; i++) for (var k = 0; k < (ps ? 5 : 3); k++) { var r = (ps === 0 ? 8.5 : ps === 1 ? 6 : ps === 2 ? 3.8 : 1.8) * (0.7 + 0.5 * hs(i * 7 + k, ps)), ox = (hs(i * 5 + k, ps + 3) - 0.5) * 19, oy = (hs(i * 3 + k, ps + 6) - 0.5) * 11 - ps * 1.5 + 2; if (b && ps > 1) { q.fillStyle = C[ps - (hs(i + k, 9) > 0.7 ? 1 : 0)]; for (var z = 0; z < 5; z++) { q.beginPath(); q.ellipse(L[i][0] + ox + cos(z * 1.256) * r * 0.55, L[i][1] + oy + sin(z * 1.256) * r * 0.55, r * 0.5, r * 0.36, z * 1.256, 0, PI * 2); q.fill(); } if (ps === 2) { q.fillStyle = '#ffc040'; q.beginPath(); q.arc(L[i][0] + ox, L[i][1] + oy, 0.8, 0, PI * 2); q.fill(); } } else { q.fillStyle = C[ps]; q.beginPath(); q.ellipse(L[i][0] + ox, L[i][1] + oy, r, r * 0.72, 0, 0, PI * 2); q.fill(); } }
    q.fillStyle = '#c4dcf4'; q.beginPath(); q.ellipse(0, 1, 24, 5.5, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(-2, -1, 20, 4, 0, 0, PI * 2); q.fill(); });
}
X.kind('e3dk_tree', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에서 자라나는 나무와 밤하늘의 달무리, 나무에서 흩날리는 눈송이 (각성은 꽃잎)
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / 0.7)), al = u01((p.dur - t) / 0.9), b = p.big ? 1 : 0, i, e, bl = b ? G.io(u01((t - p.go) / 0.5)) : 0; y -= 8;
  G.soft(g, x, y, 92, '#0e1a34', 0.5 * al, 0.3); G.glow(g, x, y - 66, 128, bl > 0.5 ? '#ffd8a0' : '#a8ccff', 0.62 * al * k); g.save(); g.translate(x, y); g.rotate(0.012 * sin(tm * 1.4)); var gr = (0.25 + 0.75 * k); put(g, dkTree(0), 0, 0, gr, gr * (1 + 0.05 * sin(PI * u01(t / 0.9))), al * (1 - bl)); if (bl > 0) put(g, dkTree(1), 0, 0, 0.94 + 0.06 * G.back(bl), 0.94 + 0.06 * G.back(bl), al * bl); g.restore();
  e = (t - p.go) / 0.7; if (e > 0 && e < 1) { G.ring(g, x, y - 66, 40 + 80 * G.out(e), b ? '#ffe0a0' : '#dcecff', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.9 }); G.sparks(g, x, y - 66, 110, e, 16, b ? '#ffc8dc' : '#ffffff', 2); }
  if (V.calmN) return; for (i = 0; i < (V.lite ? 14 : 34); i++) { e = (t * (0.26 + 0.12 * hs(i, 5)) + hs(i, 1)) % 1; var px = x + (hs(i, 2) - 0.5) * 210 + 12 * sin(tm * 1.6 + i) + 20 * e, py = y - 112 + 166 * e, s = 1.3 + 2.2 * hs(i, 3); g.globalAlpha = al * k * Math.min(1, 4 * e, 4 * (1 - e)); g.fillStyle = bl > 0.5 && i % 2 ? '#ffc4dc' : '#ffffff'; g.beginPath(); g.ellipse(px, py, s, s * (bl > 0.5 ? 0.55 : 0.95), tm * 2 + i, 0, PI * 2); g.fill(); } g.globalAlpha = 1;
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('dokkaebi', big)].beats;
  K.reg('dokkaebi', big, { motion: big ? '함박눈과 메밀꽃, 그친 뒤의 햇살' : '하얀 첫눈을 내려 상처를 메우기',
    cast: function (c) {
      con(c); c.castPose('#e8f0ff').sfx('chant');
      var a = DS.ultMotion.bindCast(c, 'dk', dkRead, { big: big, first: B[0], last: B[B.length - 1], dir: c.u.face < 0 ? -1 : 1 });
      c.fx('dk_field', { x: c.ux, y: c.uy, a: a, dur: a.last + 1.5 }); c.fx('e3dk_tree', { x: c.ux, y: c.uy, big: big, go: a.last, dur: a.last + (big ? 4.4 : 3.2) });
      c.fx('dk_snow', { x: c.ux, y: c.uy, a: a, dur: a.last + 0.47 });
      c.fx('dk_air', { x: c.ux, y: c.uy, a: a, B: B, dur: a.last + 1.8 }); K.G.buzz(c, 14);
    },
    beat: function (c, i, L) { c.sfx(L ? 'heal' : 'buff').light(c.ux, c.uy, 40, big && L ? '#ffe9a0' : '#cfe8ff', 0.5, 0.5); K.G.buzz(c, L ? [30, 40, 60] : 20); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});

// ── 손오공 (8.9.30 다듬기): 손에서 늘어나는 여의봉, 큰 한 바퀴, 「후」 분 털이 펑 하고 원숭이가 된다. 붓은 sk2_gfx.js 의 K.G ──
var WK = { r: '#d8361c', rd: '#5a0e0a', rl: '#ff8a5c', g: '#ffc040', gd: '#8a5410', gl: '#fff0c0', cl: '#fff4dc', k: '#1c0e08', dust: '#d9c79c' };
// 여의봉 한 자루: (0,0) 에서 x 축으로 x0 부터 x1 까지. 붉은 옻칠 몸 (어두운 면 · 제 빛깔 · 밝은 줄), 두 끝의 금빛 마구리
function wkRod(g, x0, x1, th) {
  var len = x1 - x0, cp = Math.min(len * 0.17, th * 2.8), s, q;
  g.fillStyle = WK.k; g.fillRect(x0 - 0.8, -th / 2 - 0.8, len + 1.6, th + 1.6);
  g.fillStyle = WK.rd; g.fillRect(x0, -th / 2, len, th);
  g.fillStyle = WK.r; g.fillRect(x0, -th / 2, len, th * 0.64);
  g.fillStyle = WK.rl; g.fillRect(x0, -th / 2 + th * 0.12, len, Math.max(0.5, th * 0.2));
  for (s = 0; s < 2; s++) {
    q = s ? x1 - cp : x0;
    g.fillStyle = WK.k; g.fillRect(q - 0.8, -th / 2 - 1.6, cp + 1.6, th + 3.2);
    g.fillStyle = WK.gd; g.fillRect(q, -th / 2 - 0.8, cp, th + 1.6);
    g.fillStyle = WK.g; g.fillRect(q, -th / 2 - 0.8, cp, (th + 1.6) * 0.62);
    g.fillStyle = WK.gl; g.fillRect(q, -th / 2 - 0.1, cp, Math.max(0.5, th * 0.22));
    g.fillStyle = WK.gd; g.fillRect(s ? q : q + cp - 0.8, -th / 2 - 0.8, 0.8, th + 1.6);
  }
}
// 바닥: 먼저 금빛 테가 범위를 그리고 구름이 발밑으로 모인다. 휘두른 뒤에는 봉이 쓸고 간 둥근 자국과 금, 천천히 걷히는 흙먼지가 남는다
X.kind('wk_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, R = p.r, tt = t - p.b0, tm = G.t(V, time), lite = V.lite || V.calmN, i, an, k, q, rest = p.dur - p.b0;
  g.save(); g.globalAlpha *= Math.min(1, t * 10) * Math.min(1, (1 - f) * 5); y += 4;
  if (tt < 0) {
    k = G.out(t / (p.b0 * 0.7));
    G.glow(g, x, y, R * 1.25 * k, WK.g, 0.28 + 0.2 * k, 0.5);
    G.ring(g, x, y, R * k, WK.g, 0.45 + 0.35 * k, { w: 1.2 + k });
    if (!lite) G.ring(g, x, y, R * (1.5 - 0.5 * ((t * 2.6) % 1)), WK.gl, 0.25 * (1 - (t * 2.6) % 1), { w: 1, core: false });
    for (i = 0; i < (lite ? 4 : 8); i++) {      // 발밑으로 감겨 드는 구름
      an = i / 8 * PI * 2 + t * 5.2; q = R * (1.5 - 0.75 * k) * (0.8 + 0.3 * hs(i, 4));
      G.soft(g, x + cos(an) * q, y - 1 + sin(an) * q * 0.5, 6 + 4 * hs(i, 6), WK.cl, 0.5 * k, 0.62);
    }
  } else {
    q = u01(tt / rest); k = 1 - q;
    G.soft(g, x, y, R * 1.5, '#0e0703', 0.85 * Math.min(1, k * 2.4), 0.55); G.soft(g, x, y, R * 1.05, '#0e0703', 0.6 * Math.min(1, k * 2.4), 0.55);      // 그을린 땅
    G.glow(g, x, y, R * 1.1, '#ff8a2a', 0.4 * Math.pow(k, 2.5), 0.5);      // 식어 가는 금빛
    G.crack(g, x, y - 4, R * (0.55 + 0.35 * G.out(tt / 0.2)), p.big ? 9 : 5, 0.8 * Math.min(1, k * 2), p.big ? WK.g : null);
    g.save(); g.translate(x, y); g.scale(1, 0.5); g.lineCap = 'round';      // 봉이 쓸고 간 둥근 골
    g.strokeStyle = '#1c0e08'; g.globalAlpha *= 0.9 * Math.min(1, k * 2); g.lineWidth = 4.4; g.beginPath(); g.arc(0, 0, R * 0.97, 0, PI * 2); g.stroke();
    g.strokeStyle = '#6a4a20'; g.lineWidth = 1; g.beginPath(); g.arc(0, 1.6, R * 0.97, 0.2, PI - 0.2); g.stroke(); g.restore();
    G.ring(g, x, y, R * 0.97, WK.g, 0.25 + 0.7 * Math.pow(1 - u01(tt / (rest * 0.8)), 1.5), { w: 2.6 });
    if (tt < 0.55) { G.ring(g, x, y, R * (0.5 + 1.5 * G.out(tt / 0.55)), WK.gl, Math.pow(1 - tt / 0.55, 2), { w: 5 * (1 - tt / 0.55) + 1 }); if (tt > 0.08) G.ring(g, x, y, R * (0.4 + 1.2 * G.out((tt - 0.08) / 0.47)), WK.g, (1 - tt / 0.55) * 0.7, { w: 2 }); }
    for (i = 0; i < (lite ? 5 : 10); i++) {      // 둘레의 흙먼지: 천천히 피어올라 천천히 걷힌다
      an = (i + 0.5 * hs(i, 2)) / 10 * PI * 2;
      G.puff(g, x + cos(an) * R * (0.95 + 0.5 * G.out(tt / 0.8)), y + sin(an) * R * 0.5 * (0.95 + 0.5 * G.out(tt / 0.8)), u01(tt / (rest * 0.95)), 11 + i, i % 3 ? WK.dust : '#f2e6c4', 0.85, { n: 2, r: 9, s: p.big ? 9.5 : 8, rise: 9, flat: 1 });
    }
    if (!lite) { if (tt < 0.5) G.debris(g, x, y - 2, tt / 0.5, 9, '#7a6240', { n: p.big ? 12 : 8, r: R * 1.3, h: 15, s: 2.4 }); G.embers(g, x, y + R * 0.4, R * 2.3, R * 1.7, tm * 0.8, 17, WK.g, p.big ? 14 : 9, 0.8 * k); }
  }
  g.restore();
} });
// 여는 장면: 손안의 바늘만 한 봉이 쑥 늘어난다. 각성은 화면 위 끝을 넘어 하늘까지 늘어났다가 줄며 뒤로 젖혀진다
X.kind('wk_open', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var s = p.s, px = x + s * 7, py = y + 3, top = V.cam.y - 14, full = p.big ? Math.max(90, py - top) : 44, k, len, tilt, a = Math.min(1, f * 12) * (f > 0.9 ? (1 - f) / 0.1 : 1), tip, tm = G.t(V, time), i;
  if (p.big) { k = f < 0.42 ? G.back(f / 0.42) : 1 - 0.78 * G.io((f - 0.42) / 0.5); tilt = f < 0.55 ? 0 : G.io((f - 0.55) / 0.45) * 0.95; }
  else { k = G.back(f / 0.55); tilt = f < 0.62 ? 0 : G.io((f - 0.62) / 0.38) * 0.95; }
  len = 5 + (full - 5) * Math.max(0, k);
  g.save(); g.globalAlpha *= a;
  G.pool(g, px, py + 2, 16 + 8 * k, WK.g, 0.55);
  if (p.big && f < 0.75) G.pillar(g, px, py, 9, len * 1.02, WK.g, 0.45 * (1 - u01((f - 0.45) / 0.3)));
  g.save(); g.translate(px, py); g.rotate(-PI / 2 - s * tilt); wkRod(g, 0, len, p.big ? 4.2 : 3.2);
  if (p.big) { g.fillStyle = WK.g; for (i = 1; i * 46 < len - 12; i++) { g.fillStyle = WK.gd; g.fillRect(i * 46, -2.6, 3, 5.2); g.fillStyle = WK.g; g.fillRect(i * 46, -2.6, 3, 3); } }      // 마디마다 금띠
  g.restore();
  tip = [px - s * sin(tilt) * len, py - cos(tilt) * len];
  if (!V.lite) { G.lines(g, px, py - 12, 10 + 30 * (1 - u01(f * 2)), 20 + 46 * (1 - u01(f * 2)), 12, 3, WK.gl, 0.5 * (1 - u01(f * 1.6)), 0.8); G.embers(g, px, py, 30, len * 0.8 + 14, tm * 2.2, 5, WK.gl, p.big ? 10 : 6, 0.9); }
  if (tip[1] > top + 4) G.flare(g, tip[0], tip[1], 7 + 5 * sin(f * 9), WK.gl, 0.9, f * 3);
  if (p.big) for (i = 0; i < 3; i++) { var cy2 = py - len * (0.3 + 0.25 * i); if (cy2 > top && f < 0.7) G.soft(g, px + sin(tm * 2 + i * 2) * 3, cy2, 13 - i * 2, WK.cl, 0.5 * u01(f * 5) * (1 - u01((f - 0.5) / 0.2)), 0.36); }      // 봉을 감는 구름 띠
  g.restore();
} });
// 큰 한 바퀴: 봉이 제 둘레를 돈다 (땅에 누운 원). 지나간 자리에 금빛 초승달과 잔상, 봉 끝의 불티
X.kind('wk_sweep', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var R = p.r, dir = p.s, stay = 0.42, arc = p.big ? 10.4 : 6.5, a0 = -PI / 2 + dir * 0.95, gr = G.out(f / (1 - stay)), h = a0 + dir * arc * gr, al = f < 1 - stay ? 1 : (1 - f) / stay, cy = y - 7, j, tx, ty;
  g.save();
  if (p.big) { G.slash(g, x, cy, a0 + dir * 3.2, R * 0.66, u01(f * 1.7), WK.gl, { arc: 6.4, w: 0.3, sq: 0.55, dir: dir, stay: 0.4 }); G.slash(g, x, cy, a0 + dir * (arc - 3.2), R, u01((f - 0.16) / 0.84), WK.g, { arc: 6.4, w: 0.44, sq: 0.55, dir: dir, stay: 0.55, tail: 0.55 }); }
  else G.slash(g, x, cy, a0 + dir * arc / 2, R, f, WK.g, { arc: arc, w: 0.44, sq: 0.55, dir: dir, stay: 0.55, tail: 0.55 });
  g.save(); g.translate(x, cy); g.scale(1, 0.55);
  for (j = V.lite ? 1 : 3; j >= 0; j--) {      // 잔상 셋과 봉
    if (j && gr >= 1) continue;
    g.save(); g.rotate(h - dir * j * 0.2 * (1 - gr * 0.6)); g.globalAlpha *= al * (j ? 0.3 / j : 1); wkRod(g, -R * 0.16, R * 1.06, p.big ? 8 : 6.6); if (!j) { g.fillStyle = WK.gd; g.fillRect(R * 0.38, -(p.big ? 4.6 : 3.9), 2.6, p.big ? 9.2 : 7.8); g.fillStyle = WK.g; g.fillRect(R * 0.38, -(p.big ? 4.6 : 3.9), 2.6, p.big ? 5.6 : 4.8); } g.restore();      // 굵은 봉과 금띠 마디
  }
  g.restore();
  tx = x + cos(h) * R; ty = cy + sin(h) * R * 0.55;
  if (f < 1 - stay) { G.flare(g, tx, ty, 9, WK.gl, 0.9, h); if (!V.lite) G.sparks(g, tx, ty, (f * 3) % 1, 3 + Math.floor(f * 3), WK.gl, { n: 6, r: 14, up: 0.6, len: 5 }); }
  g.restore();
} });
// 끝내기 (그림만, 피해는 앞의 한 박자 그대로): 한 바퀴 쓴 봉을 발밑에 꽂는다. 봉이 화면 위 끝을 넘어 솟고, 금빛 고리가 거듭 퍼진다.
//   각성은 근두운이 싸움터를 덮었다가 걷히며 원숭이 떼가 드러난다 (화면이 바뀌는 한 순간)
X.kind('wk_plant', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var t = f * p.dur, px = x + p.s * 9, py = y + 6, top = V.cam.y - 16, H = Math.max(110, py - top), k = V.calmN ? 1 : G.back(u01(t / 0.16)), hold = p.dur - 0.45, wane = G.io(u01((t - hold) / 0.4)), len = 12 + (H - 12) * k * (1 - wane), th = (p.big ? 9 : 7) * (1 - 0.35 * wane), tm = G.t(V, time), a = u01((p.dur - t) / 0.12), i, q, vk = V.k || 2, cx = V.cam.x + V.W / vk / 2, cw = V.W / vk, an, d, ca;
  g.save(); g.globalAlpha *= a;
  if (p.big && !V.calmN) {      // 근두운: 봉에서 밀려 나가 싸움터를 덮었다가 좌우로 걷힌다
    ca = u01(t / 0.18) * (1 - G.io(u01((t - 0.5) / 0.5)));
    if (ca > 0) for (i = 0; i < (V.lite ? 10 : 22); i++) {
      an = hs(i, 3) * PI * 2; d = (0.1 + 0.9 * hs(i, 5)) * cw * 0.62 * G.out(u01(t / 0.3)) + 40 * G.io(u01((t - 0.5) / 0.5));
      G.soft(g, px + cos(an) * d + sin(tm + i) * 3, py - 14 + sin(an) * d * 0.62, 30 + 18 * hs(i, 7), i % 3 ? WK.cl : '#ffe6b0', ca, 0.72);
    }
  }
  G.soft(g, px, py, 20, '#0e0703', 0.7, 0.5);
  G.pillar(g, px, py, th * 2.2, len * 1.02, WK.g, 0.5 * (1 - wane));
  g.save(); g.translate(px, py); g.rotate(-PI / 2); wkRod(g, 0, len, th);
  for (i = 1; i * 38 < len - 12; i++) { g.fillStyle = WK.gd; g.fillRect(i * 38, -th / 2 - 0.8, 3.4, th + 1.6); g.fillStyle = WK.g; g.fillRect(i * 38, -th / 2 - 0.8, 3.4, (th + 1.6) * 0.6); }      // 마디마다 금띠
  g.restore();
  for (i = 0; i < 3; i++) { q = u01((t - i * 0.14) / 0.6); if (q > 0 && q < 1) G.ring(g, px, py, 8 + (p.big ? 96 : 70) * G.out(q), i ? WK.g : WK.gl, (1 - q) * (1 - q), { w: 5 * (1 - q) + 1 }); }
  if (t < 0.5) { G.crack(g, px, py - 4, 24 * G.out(t / 0.15), 13, 0.9, WK.g); if (!V.lite) { G.debris(g, px, py, t / 0.5, 15, '#7a6240', { n: 10, r: 38, h: 22, s: 2.8 }); G.puff(g, px, py + 2, t / 0.5, 17, WK.dust, 0.7, { n: 7, r: 26, s: 9, rise: 6, flat: 1 }); } }
  if (!V.lite) G.embers(g, px, py, 30, len * 0.8, tm * 2.4, 19, WK.gl, 10, 1 - wane);
  g.restore();
} });
// 맞은 자리들 (한 조각이 모두 그린다): 섬광과 고리, 밀려나는 쪽으로 뻗는 금빛 줄기
X.kind('wk_hit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var P = p.pts, j, px, py, d, nx, ny, r = p.big ? 17 : 13;
  for (j = 0; j < P.length; j++) {
    px = x + P[j][0] * 16; py = y + P[j][1] * 16 - 8; d = sqrt(P[j][0] * P[j][0] + P[j][1] * P[j][1]) || 1; nx = P[j][0] / d; ny = P[j][1] / d;
    G.hit(g, px, py, r * 0.62, f, WK.g, j + 2);
    G.streak(g, px - nx * 4, py - ny * 4, px + nx * (8 + 18 * G.out(f)), py + ny * (8 + 18 * G.out(f)), p.big ? 2.6 : 2, WK.gl, 1 - f);
    if (!V.lite) G.puff(g, px, py + 10, f, j + 5, WK.dust, 0.5, { n: 3, r: 10, s: 5, rise: 5, flat: 1 });
  }
} });
// 「후」 분 털: 입김과 함께 금빛 털이 흩어져 날고, 남은 털은 천천히 내려앉는다
X.kind('wk_fur', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var n = G.n(V, p.big ? 10 : 6), t = f * p.dur, k = G.out(t / 0.4), a = f > 0.55 ? (1 - f) / 0.45 : 1, i, an, d, px, py, ro, tm = G.t(V, time), ox = x + p.s * 5, oy = y - 15, A;
  g.save();
  if (t < 0.35) { G.puff(g, ox + p.s * 6, oy, t / 0.35, 3, '#ffffff', 0.7, { n: 5, r: 15, s: 5, rise: 2 }); G.glow(g, ox, oy, 10 + 10 * t / 0.35, WK.gl, 0.7 * (1 - t / 0.35)); }
  A = g.globalAlpha; g.lineCap = 'round';
  for (i = 0; i < n; i++) {
    an = hs(i, 3) * PI * 2; d = (p.big ? 58 : 44) * (0.35 + 0.65 * hs(i, 5)) * k;
    px = ox + (p.big ? (i % 2 ? 6 : -6) : 0) + cos(an) * d + sin(tm * 2.1 + i) * 3 * u01(t - 0.3); py = oy + sin(an) * d * 0.6 - 9 * k + 15 * Math.pow(Math.max(0, t - 0.35), 1.3) * (0.5 + hs(i, 7));
    ro = an + t * (3 + 4 * hs(i, 9)) * (i % 2 ? 1 : -1);
    if (t < 0.7) G.glow(g, px, py, 4, WK.g, 0.55 * (1 - t / 0.7));
    g.globalAlpha = A * a; g.strokeStyle = WK.gd; g.lineWidth = 2.1;
    g.beginPath(); g.moveTo(px - cos(ro) * 5, py - sin(ro) * 5); g.quadraticCurveTo(px + sin(ro) * 2.4, py - cos(ro) * 2.4, px + cos(ro) * 5, py + sin(ro) * 5); g.stroke();
    g.strokeStyle = i % 3 ? WK.g : WK.gl; g.lineWidth = 1.1;
    g.beginPath(); g.moveTo(px - cos(ro) * 4.8, py - sin(ro) * 4.8); g.quadraticCurveTo(px + sin(ro) * 2.4, py - cos(ro) * 2.4, px + cos(ro) * 4.8, py + sin(ro) * 4.8); g.stroke();
  }
  g.restore();
} });
// 원숭이가 서는 자리 (소환수의 등장 조각): 털 한 올이 날아와 꽂히고, 펑 하고 흰 연기가 터진다
X.kind('wk_poof', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, w = V.vu[p.uid]; if (!G || (w && (w.gone || (w.u && w.u.dead)))) return;
  var ow = w && w.u && V.vu[w.u.owner], dx = ow ? (ow.x - w.x) * 16 : -12, dy = ow ? (ow.y - w.y) * 16 - 12 : -22, q, k;
  if (f < 0.3) { k = Math.pow(f / 0.3, 1.6); G.glow(g, x + dx * (1 - k), y - 6 + dy * (1 - k), 5, WK.g, 0.8); G.streak(g, x + dx * (1 - k * 0.7), y - 6 + dy * (1 - k * 0.7), x + dx * (1 - k), y - 6 + dy * (1 - k), 1.5, WK.g, 0.9); return; }
  q = (f - 0.3) / 0.7;
  if (q < 0.25) G.glow(g, x, y - 7, 12 + 14 * q, WK.gl, (1 - q / 0.25) * 0.7);
  G.ring(g, x, y + 4, 5 + 22 * G.out(q), WK.g, (1 - q) * (1 - q), { w: 2.2 });
  G.puff(g, x, y - 7, q, (p.sd || 1) + 2, WK.cl, 0.95, { n: V.lite ? 5 : 9, r: 22, s: 11, rise: 13 });      // 펑: 원숭이가 「나타났다」가 읽힐 만큼 크게
  if (!V.lite) G.sparks(g, x, y - 8, q, (p.sd || 1) + 5, WK.gl, { n: 6, r: 15, up: 0.8, len: 4 });
  if (q < 0.4) G.flare(g, x, y - 8, 9 + 8 * q, WK.gl, 1 - q / 0.4, 0.4);
} });
// 끝날 때의 합동 휘두르기 (상태 wk_whirl 의 조각): 남은 원숭이마다 작은 봉을 돌리고, 손오공의 큰 봉이 둘레 두 칸을 쓴다
X.kind('wk_staff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var R = 42, gr = G.out(f / 0.6), h = -PI / 2 + 6.6 * gr, al = f < 0.6 ? 1 : (1 - f) / 0.4, id, w, n = 0, mx, my;
  g.save();
  G.soft(g, x, y + 4, R * 1.2, '#140a04', 0.35 * al, 0.55);
  G.slash(g, x, y - 7, -PI / 2 + 3.3, R, f, WK.g, { arc: 6.6, w: 0.32, sq: 0.55, stay: 0.4, tail: 0.8 });
  g.save(); g.translate(x, y - 7); g.scale(1, 0.55); g.rotate(h); g.globalAlpha *= al; wkRod(g, -R * 0.14, R * 1.04, 5); g.restore();
  G.ring(g, x, y + 4, R * (0.4 + 0.9 * gr), WK.gl, (1 - f) * (1 - f), { w: 3 * (1 - f) + 1 });
  for (id in V.vu) {
    w = V.vu[id]; if (!w || w.gone || !w.u || w.u.dead || w.u.pet !== 'wk_monkey' || w.u.owner !== p.tid || n++ >= 8) continue;
    mx = w.x * 16 + 8; my = w.y * 16 - 4;
    G.slash(g, mx, my, n * 1.3 + 3.1, 12, f, WK.gl, { arc: 6.2, w: 0.3, sq: 0.6, stay: 0.4, dir: n % 2 ? 1 : -1 });
    g.save(); g.translate(mx, my); g.scale(1, 0.6); g.rotate(n * 1.3 + (n % 2 ? 1 : -1) * 6.2 * gr); g.globalAlpha *= al; wkRod(g, -3, 13, 2.2); g.restore();
  }
  if (!V.lite) { G.puff(g, x, y + 4, f, 7, WK.dust, 0.5, { n: 8, r: R * 1.1, s: 8, rise: 6, flat: 1 }); G.sparks(g, x, y - 6, f, 9, WK.gl, { n: 12, r: R, up: 0.5, len: 6 }); }
  g.restore();
} });
function swCloud() {      // 금빛 뭉게구름 (한 번 구워 둔다 · 바닥 가운데가 원점): 돌돌 말린 물결무늬 구름
  return bake('sw_cloud', 128, 74, 64, 64, function (q) { var i, B = [[-44, -10, 15], [-26, -22, 20], [0, -34, 25], [26, -22, 21], [45, -9, 15], [14, -8, 18], [-14, -8, 18]], gr; q.fillStyle = '#b0641a'; B.forEach(function (b) { q.beginPath(); q.arc(b[0], b[1], b[2] + 1.8, 0, PI * 2); q.fill(); }); B.forEach(function (b) { gr = q.createRadialGradient(b[0] - b[2] * 0.3, b[1] - b[2] * 0.45, 1, b[0], b[1], b[2]); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.55, '#fff0b4'); gr.addColorStop(1, '#ffc24a'); q.fillStyle = gr; q.beginPath(); q.arc(b[0], b[1], b[2], 0, PI * 2); q.fill(); }); q.lineCap = 'round'; B.forEach(function (b, j) { [['#e09a38', 1.5], ['#fffbe6', 0.8]].forEach(function (L, m) { q.strokeStyle = L[0]; q.lineWidth = L[1]; q.beginPath(); for (i = 0; i < 17; i++) { var a = (j % 2 ? 1 : -1) * i * 0.34 + 2.4, r = b[2] * (0.74 - i * 0.026); q.lineTo(b[0] + cos(a) * r - m * 0.7, b[1] + sin(a) * r - m * 0.7); } q.stroke(); }); }); });
}
X.kind('e3sw_cloud', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 금빛 구름이 양쪽에서 몰려와 등 뒤에 탑처럼 쌓이고, 끝에는 저마다 하늘로 흩어진다
  var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, C = [[-58, -4, 0.82], [58, -4, 0.86], [-34, -30, 0.92], [36, -32, 0.9], [0, -54, 1.06], [-74, 20, 0.5], [76, 22, 0.54]], i, e, o; G.glow(g, x, y - 40, 120, '#ffc83a', 0.5 * u01(t * 3) * u01((p.dur - t) / 0.8)); [4, 2, 3, 0, 1, 5, 6].forEach(function (i) { var c = C[i], s = c[0] < 0 ? -1 : c[0] > 0 ? 1 : 0; e = V.calmN ? 1 : G.out(u01((t - 0.05 * i) / 0.5)); o = V.calmN ? 0 : G.io(u01((t - p.dur + 1.1 - 0.06 * i) / 0.9)); var al = Math.min(u01(e * 2), 1 - o); if (V.calmN) al = u01((p.dur - t) / 0.7); put(g, K.w3.lit(swCloud(), 0.22), x + c[0] + s * 90 * (1 - e) + 3 * sin(tm * 1.4 + i * 1.9) + s * 40 * o, y + c[1] + (s ? 0 : 60 * (1 - e)) + 2.4 * sin(tm * 2 + i) - 70 * o, (s < 0 ? -1 : 1) * c[2] * (0.6 + 0.4 * e) * (p.big ? 1.08 : 0.94), c[2] * (0.6 + 0.4 * e) * (p.big ? 1.08 : 0.94), al); }); if (!V.lite) G.embers(g, x, y - 20, 150, 110, tm, 9, '#ffe08a', 14, u01((p.dur - t) / 0.8));
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('sunwukong', big)], B = S.beats, R = big ? 44 : 30;
  K.reg('sunwukong', big, { motion: big ? '털 두 줌으로 원숭이 여덟을 부르기' : '여의봉을 돌리고 털을 불어 원숭이 떼',
    cast: function (c) {
      con(c); var s = c.wkS = c.u.face < 0 ? -1 : 1;
      c.dim(B[0] + (big ? 2.2 : 1.8)).castPose(WK.g).sfx('whirl');
      c.fx('wk_floor', { x: c.ux, y: c.uy, r: R, b0: B[0], big: big, dur: B[0] + (big ? 3.4 : 2.8) });
      c.fx('wk_open', { x: c.ux, y: c.uy, s: s, big: big, dur: B[0] + 0.05 });
      c.light(c.ux, c.uy, 30, WK.g, 0.5, B[0]).pose('back', B[0], 3); K.G.buzz(c, 18);
      if (big) c.at(B[0] * 0.4, function (c2) { c2.shake(0.14).sfx('charge'); K.G.buzz(c2, [14, 60, 14]); });
    },
    beat: function (c) { if (big) c.fx('p3_wk_falls', { x: c.ux, y: c.uy, s: c.wkS, d: 0.12, dur: 4.4 }); else c.fx('e3sw_cloud', { x: c.ux, y: c.uy, big: big, d: 0.1, dur: 2.9 });      // 각성은 구름 대신 화과산 (적이 밝은 구름에 묻히지 않게)
      var s = c.wkS || 1, x = c.ux, y = c.uy, pts = [];
      c.hits(function (tx, ty) { pts.push([tx - x, ty - y]); }, 12);
      c.fx('wk_sweep', { x: x, y: y, r: R, s: s, big: big, dur: big ? 0.85 : 0.62 });
      if (pts.length) c.fx('wk_hit', { x: x, y: y, pts: pts, big: big, dur: 0.45 });
      c.fx('wk_fur', { x: x, y: y, s: s, big: big, d: 0.12, dur: big ? 2 : 1.7 });
      c.fx('sk2_say', { x: x, y: y, tid: c.u.id, lx: x, ly: y, T: big ? '변해라!' : '후!', s: s, c: [WK.k, WK.cl, WK.k], d: 0.12, dur: 0.9 });      // 말풍선은 붓의 것
      c.hits(function (tx, ty) { c.burst(tx, ty, [WK.g, WK.r, WK.gl], c.lite ? 2 : 5, { spd: 70, up: 34, life: 0.5 }); }, 8);
      c.pose('spin', 0.3, 3).wash(WK.g, 0.06, 0.6).light(x, y, 44, WK.gl, 0.8, 0.5);
      c.boom('slam').sfx('swoosh').shake(big ? 0.3 : 0.24).stop(0.04); K.G.buzz(c, 40);
      c.at(0.14, function (c2) { c2.sfx('whirl'); K.G.buzz(c2, 20); });
      c.at(big ? 0.55 : 0.42, function (c2) {      // 끝내기: 봉을 꽂는다 (그림만)
        c2.fx('wk_plant', { x: x, y: y, s: s, big: big, L: big ? 0 : 1, dur: big ? 3.9 : 1.1 });
        c2.flash(WK.gl, big ? 0.1 : 0.07).light(x, y, 44, WK.gl, 0.8, 0.5).boom('slam').boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.06); K.G.buzz(c2, big ? [80, 40, 150, 40, 100] : [70, 40, 120]);
        c2.at(0.25, function (c3) { c3.shake(0.18); });
      });
    } });
});

// ── 무사시 (8.9.30 다듬기): 먹과 종이. 두 칼이 붓처럼 한 획씩 긋고, 십자로 겹친 먹 자국이 늦게 크게 터진다. 붓은 sk2_gfx.js 의 K.G ──
//   흐름은 앞서 그린 것 그대로다: 겨눔(ms_ready) → 한 획씩(ms_cut) → 남은 십자(ms_cross, 상태를 따라간다) → 터짐(ms_ink). 그 밑에 먹이 번지는 땅(ms_ground)을 깔았다
var MS = { k: '#0d0b16', k2: '#2c2838', p: '#fffce1', b: '#a3e9ff', r: '#fa502c', g: '#ffd35b', st: '#cfe2f2' };
// 붓으로 그은 한 획의 테두리: 눌러 시작해 가늘게 빠진다. ang 방향, L 절반 길이, q0~q1 은 그려진 구간 (0~1), k 는 굵기의 몫
function msBand(g, ang, L, q0, q1, w, bow, k) {
  var n = 14, i, q, d, b, th, c0 = cos(ang), s0 = sin(ang), nx = -s0, ny = c0;
  g.beginPath();
  for (i = 0; i <= n; i++) { q = q0 + (q1 - q0) * i / n; d = (q * 2 - 1) * L; b = sin(PI * q) * bow; th = w * k * Math.pow(sin(PI * Math.min(1, (q - q0) / (q1 - q0) * 0.9 + 0.1)), 0.55) * (1.3 - 0.6 * q); g[i ? 'lineTo' : 'moveTo'](c0 * d + nx * (b + th), s0 * d + ny * (b + th)); }
  for (i = n; i >= 0; i--) { q = q0 + (q1 - q0) * i / n; d = (q * 2 - 1) * L; b = sin(PI * q) * bow; th = w * k * Math.pow(sin(PI * Math.min(1, (q - q0) / (q1 - q0) * 0.9 + 0.1)), 0.55) * (1.3 - 0.6 * q); g.lineTo(c0 * d + nx * (b - th * 0.6), s0 * d + ny * (b - th * 0.6)); }
}
// 먹 한 획: 바깥 번짐(빛깔) · 먹 · 날빛(빛깔) · 흰 심
function msInk(g, x, y, ang, L, q0, q1, w, col, a, bow) {
  if (!(q1 > q0 + 0.001) || !(a > 0)) return; var A;
  g.save(); g.translate(x, y); A = g.globalAlpha; bow = bow || 0;
  g.globalCompositeOperation = 'lighter'; g.globalAlpha = A * a * 0.2; g.fillStyle = col; msBand(g, ang, L, q0, q1, w, bow, 1.5); g.fill();
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = A * a; g.fillStyle = MS.k; msBand(g, ang, L, q0, q1, w, bow, 1); g.fill();
  g.fillStyle = col; msBand(g, ang, L, q0, q1, w, bow, 0.5); g.fill();
  g.fillStyle = '#ffffff'; msBand(g, ang, L, q0, q1, w, bow, 0.17); g.fill();
  g.restore();
}
// 붓으로 돌린 동그라미: 굵게 눌러 시작해 가늘게 빠지고, 끝이 살짝 벌어져 있다. 바깥 가장자리에 빛깔 테
function msEnso(g, x, y, r, span, w, col, a) {
  if (!(span > 0.02) || !(a > 0)) return; var n = Math.max(8, Math.round(44 * span)), i, q, an, th, A, pass;
  g.save(); g.translate(x, y); g.scale(1, 0.9); A = g.globalAlpha;
  for (pass = 0; pass < 2; pass++) {
    g.fillStyle = pass ? col : MS.k; g.globalAlpha = A * a; g.beginPath();
    for (i = 0; i <= n; i++) { q = i / n * span; an = -2.3 + q * PI * 2; th = w * (0.3 + 0.7 * sin(PI * Math.min(1, q * 0.8 + 0.16))) * (1.25 - 0.55 * q); g[i ? 'lineTo' : 'moveTo'](cos(an) * (r + th * (pass ? 1.32 : 1)), sin(an) * (r + th * (pass ? 1.32 : 1))); }
    for (i = n; i >= 0; i--) { q = i / n * span; an = -2.3 + q * PI * 2; th = w * (0.3 + 0.7 * sin(PI * Math.min(1, q * 0.8 + 0.16))) * (1.25 - 0.55 * q); g.lineTo(cos(an) * (r + (pass ? th * 0.9 : -th * 0.7)), sin(an) * (r + (pass ? th * 0.9 : -th * 0.7))); }
    g.fill();
  }
  g.restore();
}
// 튀는 먹방울 (씨앗으로 정해진 길). 날아가며 작아지고 아래로 떨어진다
function msSplat(g, x, y, f, seed, n, r, ang) {
  var i, an, d, k = out(f), a = 1 - u01((f - 0.5) / 0.5);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.fillStyle = MS.k;
  for (i = 0; i < n; i++) {
    an = ang == null ? hs(i, seed) * PI * 2 : ang + (i % 2 ? PI / 2 : -PI / 2) + (hs(i, seed) - 0.5) * 1.5; d = r * (0.3 + 0.7 * hs(i, seed + 1)) * k;
    g.beginPath(); g.arc(x + cos(an) * d, y + sin(an) * d * 0.8 + 14 * f * f * hs(i, seed + 2), (0.7 + 1.6 * hs(i, seed + 3)) * (1 - f * 0.5), 0, PI * 2); g.fill();
  }
  g.restore();
}
// 글씨 한 자 (기본 五, 각성 空): 기기 글꼴에 기대지 않게 획을 직접 놓고 한 번만 구워 둔다
var MS_GLYPH = [['16,16 84,13', '47,15 41,50 33,86', '24,50 72,46 69,86', '8,89 94,85'],
  ['50,4 53,14', '15,21 12,36', '15,21 88,18 79,34', '43,27 37,42 20,54', '58,27 65,42 84,52', '30,63 72,60', '51,62 51,89', '14,93 90,88']], msCv = [];
function msGlyph(i) {
  if (msCv[i]) return msCv[i];
  var cv = document.createElement('canvas'); cv.width = cv.height = 128; var b = cv.getContext('2d'); b.translate(9, 8); b.scale(1.1, 1.1); b.fillStyle = MS.k;
  MS_GLYPH[i].forEach(function (s) {
    var P = s.split(' ').map(function (a) { return a.split(',').map(Number); }), n = P.length - 1, k, w0, w1, dx, dy, l, nx, ny;
    b.beginPath(); b.arc(P[0][0], P[0][1], 5.6, 0, PI * 2); b.fill();
    for (k = 1; k <= n; k++) {
      dx = P[k][0] - P[k - 1][0]; dy = P[k][1] - P[k - 1][1]; l = sqrt(dx * dx + dy * dy) || 1; nx = -dy / l; ny = dx / l; w0 = 5.4 * (1 - 0.3 * (k - 1) / n); w1 = 5.4 * (1 - 0.3 * k / n) * (k === n ? 0.4 : 1);
      b.beginPath(); b.moveTo(P[k - 1][0] + nx * w0, P[k - 1][1] + ny * w0); b.lineTo(P[k][0] + nx * w1, P[k][1] + ny * w1); b.lineTo(P[k][0] - nx * w1, P[k][1] - ny * w1); b.lineTo(P[k - 1][0] - nx * w0, P[k - 1][1] - ny * w0); b.fill();
      if (k < n) { b.beginPath(); b.arc(P[k][0], P[k][1], w1, 0, PI * 2); b.fill(); }
    }
  });
  return (msCv[i] = cv);
}
// 땅: 대상의 발밑에 먹이 번진다 (범위를 먼저 보인다). 터지면 크게 튀어 번지고, 천천히 옅어진다
X.kind('ms_ground', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return;
  var w = V.vu[p.tid], t = f * p.dur, pop = w && w.msPopAt != null && w.msPopAt >= p.a.at ? V.gclk - w.msPopAt : -1, k = out(u01(t / 0.3)), a, i, an, d, R;
  if (w && !w.gone) { x = tx(w.x); y = tx(w.y); }
  a = pop >= 0 ? 1 - u01((pop - 0.9) / 1.2) : 1 - u01((t - p.b1 - 1.25) / 0.4); if (!(a > 0)) return;
  R = 24 * k + (pop >= 0 ? (p.big ? 30 : 22) * out(u01(pop / 0.25)) : 0);
  g.save(); g.globalAlpha *= a * Math.min(1, t * 12); y += 4;
  G.soft(g, x, y, R * 1.25, MS.k, 0.62, 0.55);
  for (i = 0; i < 7; i++) { an = hs(i, 3) * PI * 2; d = R * (0.55 + 0.5 * hs(i, 5)); G.soft(g, x + cos(an) * d, y + sin(an) * d * 0.5, R * (0.28 + 0.2 * hs(i, 7)), MS.k, 0.6, 0.6); }
  if (pop >= 0) for (i = 0; i < (V.lite ? 6 : 14); i++) { an = (i + hs(i, 9) * 0.8) / 14 * PI * 2; d = R * (0.9 + 0.7 * hs(i, 11)) * out(u01(pop / 0.3)); G.soft(g, x + cos(an) * d, y + sin(an) * d * 0.5, 3 + 4 * hs(i, 13), MS.k, 0.75, 0.55); }
  G.ring(g, x, y, R * 0.92, p.big ? MS.r : MS.p, (pop >= 0 ? 0.5 * (1 - u01(pop / 0.8)) : 0.28 + 0.14 * sin(G.t(V, time) * 6)), { w: 1.1 });
  g.restore();
} });
// 겨눔: 긴 칼과 짧은 칼을 엇갈려 들었다가 벌린다. 각성은 빈손처럼 서 있다가 긋는 순간에만 두 칼이 번쩍인다
X.kind('ms_ready', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return;
  var s = p.side, t = V.calmN ? 0.6 : out(u01(f / 0.7)), a = (p.big ? u01((f - 0.45) / 0.2) : Math.min(1, f * 8)) * (f > 0.85 ? (1 - f) / 0.15 : 1), hx = x + s * 5, hy = y - 5;
  g.save(); g.globalAlpha *= a;
  G.pool(g, x, y + 3, 15, p.big ? MS.r : MS.b, 0.4);
  G.blade(g, hx - s * 3, hy + 1, -PI / 2 - s * (0.5 - 1.05 * t), 15, 1.3, MS.st, { glint: t > 0.5 ? (t - 0.5) * 2 : 0 });
  G.blade(g, hx + s * 2, hy, -PI / 2 + s * (0.55 - 0.1 * t) + s * 0.75 * t, 23, 1.5, MS.st, { glint: t > 0.4 ? (t - 0.4) * 1.6 : 0 });
  if (!V.lite) G.lines(g, hx, hy - 6, 8 + 18 * (1 - t), 16 + 30 * (1 - t), 10, 4, MS.p, 0.5 * (1 - t), 0.8);
  if (p.big) G.ring(g, x, y + 4, 6 + 26 * f, MS.p, 0.5 * (1 - f), { w: 1.2 });
  g.restore();
} });
// 한 획: 대상을 가로질러 먹이 그어진다. 쓰는 이 쪽에는 칼이 지나간 초승달, 맞은 자리에는 섬광과 튀는 먹방울
//   기본은 오른칼(↘)과 왼칼(↙)이 한 번씩. 각성은 첫 박자에 두 획을 함께 긋고, 둘째 박자에 먹 동그라미를 한 붓에 돌린다
X.kind('ms_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.a.cut) return;
  var t = V.calmN ? 0.4 : f, big = p.big, two = big && p.dir > 0, ring = big && p.dir < 0, L = big ? 38 : 33, head = out(u01(t / 0.3)), a = u01((1 - f) * 3.2), ang = p.dir > 0 ? 0.72 : PI - 0.72, col = big ? (p.dir > 0 ? MS.r : MS.g) : (p.dir > 0 ? MS.p : MS.b), cy = y - 5, ha = atan2(-p.hy, -p.hx);
  g.save();
  G.slash(g, x + p.hx, cy + p.hy - 3, ha, 19, u01(f * 1.5), big ? MS.g : MS.st, { arc: 2.7, w: 0.3, dir: p.dir, sq: 0.8, stay: 0.4 });      // 칼이 지나간 자리
  if (two) G.slash(g, x + p.hx, cy + p.hy - 3, ha, 14, u01(f * 1.5), MS.r, { arc: 2.5, w: 0.3, dir: -1, sq: 0.8, stay: 0.4 });
  if (ring) msEnso(g, x, cy, 23, 0.96 * head, 4.2, MS.r, a);
  else { msInk(g, x, cy, ang, L, 0, head, big ? 6.4 : 5.6, col, a, p.dir * 2.5); if (two) msInk(g, x, cy, PI - 0.72, L, 0, head, 6.4, MS.g, a, -2.5); }
  G.hit(g, x, cy, big ? 17 : 14, f, col, p.dir + 3);
  msSplat(g, x, cy, f, p.dir + 5, G.n(V, big ? 14 : 10), 30, ring ? null : ang);
  if (!V.lite) G.sparks(g, x, cy, f, p.dir + 8, MS.p, { n: 7, r: 24, up: 0.5, len: 6 });
  g.restore();
} });
// 남은 십자: 두 획이 겹친 자리에서 빛이 차오르고, 둘레의 먹방울이 한 점으로 빨려 든다 (각성은 먹 동그라미가 조여 든다)
X.kind('ms_cross', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, w = V.vu[p.tid], s = w && K.has(w.u, 'musashi_x');
  if (!G || !s || w.u.dead || w.gone) return;
  if (!p.mark) p.mark = s;
  if (s !== p.mark) return;
  var t = V.calmN ? 0.55 : u01(1 - (s.until - V.sim.t)), k = t * t * t, big = w.msBig, L = (big ? 17 : 15) - 3 * k, tm = G.t(V, time), i, an, d, x = tx(w.x), y = tx(w.y) - 5;
  g.save(); g.translate(x, y);
  if (big) msEnso(g, 0, 0, 23 - 7 * k, 0.96, 4.2 - 1.2 * k, MS.r, 1);
  msInk(g, 0, 0, 0.72, L, 0, 1, 3.4 + k, big ? MS.r : MS.p, 1, 1.5);
  msInk(g, 0, 0, PI - 0.72, L, 0, 1, 3.4 + k, big ? MS.g : MS.b, 1, -1.5);
  G.ring(g, 0, 0, 34 - 26 * k, MS.p, 0.12 + 0.5 * k, { w: 1 + k, sq: 1 });
  if (!V.lite) { g.fillStyle = MS.k; for (i = 0; i < 10; i++) { an = hs(i, 2) * PI * 2 + t * 1.5; d = (34 - 30 * u01(t * 1.15 - 0.25 * hs(i, 4))); if (d > 5) { g.beginPath(); g.arc(cos(an) * d, sin(an) * d * 0.8, 0.8 + 1.1 * hs(i, 6), 0, PI * 2); g.fill(); } } }
  G.glow(g, 0, 0, 7 + 11 * k + sin(tm * 14) * k * 2, big ? MS.g : MS.b, 0.3 + 0.6 * k);
  G.flare(g, 0, 0, 5 + 15 * k, '#ffffff', 0.35 + 0.65 * k, 0.72);
  g.restore();
} });
// 터짐: 십자가 화면을 가르듯 길게 뻗고, 먹이 사방으로 튄다. 글씨 한 자가 찍히고 (각성은 큰 먹 동그라미도), 먹 안개가 천천히 걷힌다
X.kind('ms_ink', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, w = V.vu[p.tid]; if (!G) return;
  if (p.big == null) { p.big = !!(w && w.msBig); p.mx = w ? tx(w.x) : x; p.my = w ? tx(w.y) : y; if (w) w.msPopAt = V.gclk; }
  var b = p.big, t = V.calmN ? Math.max(0.3, f * p.dur) : f * p.dur, R = b ? 50 : 38, L = b ? 84 : 66, head = out(u01(t / 0.09)), tail = out(u01((t - 0.22) / 0.5)), fade = u01((p.dur - t) / 0.6), i, an, d, s, gs, ga;
  g.save(); g.translate(p.mx, p.my - 5);
  if (t < 0.16) G.glow(g, 0, 0, R * 1.5, '#ffffff', (1 - t / 0.16) * 0.95);
  if (t < 0.7) {      // 먹이 터져 나가는 가시
    g.save(); g.fillStyle = MS.k; g.globalAlpha *= 1 - u01((t - 0.3) / 0.4);
    for (i = 0; i < (V.lite ? 9 : 18); i++) { an = (i + hs(i, 3) * 0.7) / 18 * PI * 2; d = R * (0.5 + 0.8 * hs(i, 5)) * out(u01(t / 0.22)); s = 0.05 + 0.05 * hs(i, 7); g.beginPath(); g.moveTo(cos(an - s) * 5, sin(an - s) * 5); g.lineTo(cos(an) * d, sin(an) * d * 0.85); g.lineTo(cos(an + s) * 5, sin(an + s) * 5); g.fill(); }
    g.restore();
  }
  if (b) msEnso(g, 0, 0, 38 * G.back(u01(t / 0.22)), 0.96, 6, MS.r, fade);
  msInk(g, 0, 0, 0.72, L, tail, head, b ? 8.5 : 7, b ? MS.r : MS.p, 1, 3);
  msInk(g, 0, 0, PI - 0.72, L, tail, head, b ? 8.5 : 7, b ? MS.g : MS.b, 1, -3);
  if (t < 0.6) { G.ring(g, 0, 0, R * (0.45 + 1.2 * out(t / 0.6)), MS.p, Math.pow(1 - t / 0.6, 2), { w: 2.6 * (1 - t / 0.6) + 1, sq: 0.8 }); if (t > 0.08) G.ring(g, 0, 0, 6 + R * 1.2 * out((t - 0.08) / 0.52), b ? MS.r : MS.b, (1 - t / 0.6) * 0.7, { w: 2, sq: 0.8 }); }
  msSplat(g, 0, 0, u01(t / 0.8), 11, G.n(V, b ? 22 : 16), R * 1.5);
  if (!V.lite && t < 0.6) G.sparks(g, 0, 0, t / 0.6, 13, MS.p, { n: 12, r: R * 1.2, up: 0.5, len: 7 });
  if (t > 0.1) G.puff(g, 0, 6, u01((t - 0.1) / (p.dur - 0.1)), 5, MS.k2, 0.6, { n: V.lite ? 5 : 9, r: R * 0.9, s: b ? 11 : 9, rise: 12 });      // 먹 안개
  if (t < 0.45) G.flare(g, 0, 0, R * (0.6 + t), '#ffffff', 1 - t / 0.45, 0.72);
  if (t > 0.12 && typeof document !== 'undefined') {      // 글씨 한 자
    gs = (b ? 30 : 26) * (V.calmN ? 1 : G.back(u01((t - 0.12) / 0.2))); ga = fade;
    g.save(); g.translate(b ? 0 : 0, -(b ? 44 : 36) - 3 * u01(t / p.dur)); g.globalAlpha *= ga;
    G.soft(g, 0, 0, gs * 0.95, MS.p, 0.92); G.glow(g, 0, 0, gs * 1.1, b ? MS.g : MS.p, 0.5);
    g.imageSmoothingEnabled = true; g.rotate(-0.06); g.drawImage(msGlyph(b ? 1 : 0), -gs / 2, -gs / 2, gs, gs);
    g.restore();
  }
  g.restore();
} });
// 실제로 되친 쪽에만 새 자국이 난다.
function msGuard(g, a, w, V, front) {
  if (!front) return;
  var q = w.attire.riposte, t = q && (V.gclk - q.at) / 0.32;
  if (!q || t >= 1) return;
  g.translate(q.dx * 16 * (w.u.face < 0 ? -1 : 1), q.dy * 16 - 12);
  g.globalAlpha *= 1 - t;
  msInk(g, 0, 0, 0.72, 12, 0, 1, 3.2, MS.r, 1, 1); msInk(g, 0, 0, PI - 0.72, 12, 0, 1, 3.2, MS.g, 1, -1);
}
function msRead(c, events, i) {
  if (!events[i].last) return;
  for (var j = i + 1; j < events.length; j++) {
    var e = events[j], w = c.V.vu[e.id];
    if (DS.ultMotion.beatBoundary(e.t)) break;
    if (e.t === 'sk2State' && e.s === 'musashi_x' && e.on && w) w.msBig = c.ms.big;
    if (c.ms.big) DS.ultMotion.wearEvent(c, events, j, 'ctr', msGuard);
  }
}
K.w3.P.mskat = function () {      // 엇갈려 꽂힌 긴 칼과 짧은 칼, 뒤로 번진 먹 한 붓 (꽂힌 자리가 원점)
  return bake('ms_kat', 164, 132, 82, 124, function (q) { var i, gr; q.fillStyle = 'rgba(10,10,16,.82)'; for (i = 0; i < 70; i++) { var a = -2.9 + i / 70 * 3.9, r = 50 + 4 * hs(i, 2), w = 9 * sin(PI * Math.min(1, i / 62)) + 1.5 * hs(i, 3); q.beginPath(); q.ellipse(cos(a) * r, -56 + sin(a) * r, w * 0.9, w * 0.62, a + PI / 2, 0, PI * 2); q.fill(); } for (i = 0; i < 16; i++) { a = hs(i, 5) * PI * 2; q.beginPath(); q.arc(cos(a) * (58 + 14 * hs(i, 6)), -56 + sin(a) * (54 + 12 * hs(i, 7)), 0.8 + 2 * hs(i, 8), 0, PI * 2); q.fill(); }
    [[0.56, 1, '#1c2a5a', -33], [-0.56, 0.9, '#7a1a22', 31]].forEach(function (T) { q.save(); q.translate(T[3], 0); q.rotate(T[0]); q.scale(T[1] * 1.12, T[1]); function bl(m) { q.beginPath(); q.moveTo(0, m); q.quadraticCurveTo(-9 - m, -40, -5.4 - m, -84); q.lineTo(3.4 + m, -84); q.quadraticCurveTo(1 + m, -38, 0, m); q.closePath(); } q.fillStyle = '#0c0e16'; bl(1.7); q.fill(); gr = q.createLinearGradient(-8, 0, 4, 0); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.4, '#dce6f2'); gr.addColorStop(0.52, '#8c9cb2'); gr.addColorStop(1, '#4a586e'); q.fillStyle = gr; bl(0); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 0.9; q.beginPath(); for (i = 0; i < 16; i++) q.lineTo(-3.8 - 2.2 * sin(PI * i / 16) + 1.1 * sin(i * 1.9), -80 + i * 5); q.stroke(); q.fillStyle = '#0c0e16'; q.beginPath(); q.ellipse(-1, -86, 11, 4.6, 0, 0, PI * 2); q.fill(); q.fillStyle = '#d8a83a'; q.beginPath(); q.ellipse(-1, -86.6, 9.4, 3.4, 0, 0, PI * 2); q.fill(); q.fillStyle = '#0c0e16'; q.fillRect(-5.4, -119, 9, 31); q.fillStyle = T[2]; q.fillRect(-4.2, -118, 6.6, 29); q.fillStyle = '#f4ecd8'; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-0.9, -116 + i * 5.8); q.lineTo(1.8, -113.4 + i * 5.8); q.lineTo(-0.9, -110.8 + i * 5.8); q.lineTo(-3.6, -113.4 + i * 5.8); q.fill(); } q.restore(); }); });
};
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('musashi', big)].beats;
  K.reg('musashi', big, { motion: big ? '빈손처럼 서 있다 두 칼로 동시에 긋기' : '두 칼로 십자를 긋고 늦게 터뜨리기',
    cast: function (c) {
      con(c); c.dim(B[1] + (big ? 0.3 : 2.6)).sfx('sword');
      DS.ultMotion.bindCast(c, 'ms', msRead, { big: big });
      c.fx('ms_ground', { x: c.cx, y: c.cy, tid: DS.ultMotion.castTarget(c), big: big, a: c.ms, b1: B[1], dur: B[1] + 3.3 });
      c.fx('ms_ready', { x: c.ux, y: c.uy, big: big, side: c.dx < 0 ? -1 : 1, a: c.ms, dur: B[0] + 0.08 });
      c.light(c.ux, c.uy, 24, big ? MS.r : MS.b, 0.45, B[0]); K.G.buzz(c, 14);
    },
    beat: function (c, i) { if (i && big) c.fx('p3_ms_scroll', { x: c.cx, y: c.cy, ms: c.ms, d: 0.35, dur: 4.3 });
      if (i) c.at(1.0, function (c2) { if (c.ms && c.ms.cut) return; c2.fx('w3_prop', { x: c.cx, y: c.cy, key: 'mskat', way: 'fall', z: big ? 0.98 : 0.86, dy: 9, hot: 0.45, gl: big ? '#8ab8ff' : '#e8ecf4', gr: 96, dur: 3.5 }); c2.at(0.2, function (c3) { c3.sfx('sword').shake(0.24); K.G.buzz(c3, 50); }); });
      var a = c.ms, V = c.V, tid = null;
      c.hits(function (x, y, k, u) { tid = u.id; c.fx('ms_cut', { x: x, y: y, hx: (c.ux - x) * 16, hy: (c.uy - y) * 16, dir: i ? -1 : 1, big: big, a: a, dur: i ? 0.42 : 0.5 }); c.light(x, y, 30, big ? MS.g : MS.p, 0.7, 0.25); }, 1);
      c.sfx('slash').lunge().shake(i ? 0.24 : 0.15).stop(i ? 0.05 : 0.03); if (i) c.flash(MS.p, 0.05); K.G.buzz(c, i ? 34 : 24);
      if (i && tid != null) c.at(1.03, function (c2) {      // 늦게 터지는 순간: 실제로 터졌을 때만 화면이 운다
        var w = V.vu[tid]; if (a.cut || !w || w.msPopAt == null || V.gclk - w.msPopAt > 0.4) return;
        c2.flash(MS.p, 0.09).wash(big ? MS.r : MS.b, 0.06, 0.6).light(w.x, w.y, 44, MS.p, 0.8, 0.5).shake(big ? 0.45 : 0.32).stop(big ? 0.08 : 0.07).boom('slam'); K.G.buzz(c2, [80, 40, 150]);
      });
    },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});

// ── 가프 (8.9.34 다시 그림 · 붓은 sk2_gfx.js 의 K.G): 쌓아 둔 쇠 대포알을 맨손으로 던지고, 금빛 주먹을 내리꽂는다. 점 그림이던 대포알 · 땅의 금 · 솟는 돌을 붓의 결로 다시 그렸다.
//   조각 이름과 칸(np_ball · np_fist · np_front · np_surge)은 그대로다 (t_sk2prism · t_sk2crest 가 본다). 여운은 e3np_ 조각이 맡는다 (np_ 로 시작하지 않아 t_sk2prism 의 2.4초 회수 검사에 걸리지 않는다). 박자와 숫자는 그대로 ──
var NP = { g: '#ffc754', o: '#ff8a2a', r: '#ec4133', w: '#fff6c0', c: '#78eeff', v: '#a83cba', vd: '#331657', st: '#6a5a4a' };
function npBall(g, cx, cy, r, big) {      // 쇠 대포알 한 알: 검은 테 · 쇠빛 몸(밝은 점에서 어두운 가장자리로) · 아래쪽에 비치는 불빛
  var gr = g.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r); gr.addColorStop(0, '#dcecf8'); gr.addColorStop(0.28, '#6a80a8'); gr.addColorStop(0.72, '#262444'); gr.addColorStop(1, '#0c0a1a');
  g.save(); g.fillStyle = '#0c0a1a'; g.beginPath(); g.arc(cx, cy, r + 0.9, 0, PI * 2); g.fill(); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, PI * 2); g.fill();
  g.strokeStyle = big ? NP.c : NP.o; g.lineWidth = 0.9; g.globalAlpha *= 0.85; g.beginPath(); g.arc(cx, cy, r - 0.6, 0.45, 2.35); g.stroke(); g.restore();
}
function npScorch(g, x, y, R, a) { var sh = g.createRadialGradient(0, 0, 0, 0, 0, R); sh.addColorStop(0, '#0a0604c8'); sh.addColorStop(0.6, '#0a0604a0'); sh.addColorStop(0.84, '#0a060440'); sh.addColorStop(1, '#0a060400'); g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(1, 0.62); g.fillStyle = sh; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); }      // 그을린 땅 (가장자리가 풀린다)
function npCrater(R, cols) {      // 갈라진 금을 한 번 구워 둔다: [검은 금, 달아오른 금(더하는 겹), 반지름]
  if (typeof document === 'undefined') return null; var S2 = Math.ceil(R) + 8, o = [], pass, i, j, an, r, cv, q, P, b, n = 10;
  for (pass = 0; pass < 2; pass++) {
    cv = document.createElement('canvas'); cv.width = cv.height = S2 * 4; q = cv.getContext('2d'); q.scale(2, 2); q.translate(S2, S2); q.lineCap = 'round'; q.lineJoin = 'round'; if (pass) q.globalCompositeOperation = 'lighter';
    (pass ? [[cols[0], 3, 0.42], [cols[1], 1.2, 0.9], [cols[2], 0.45, 0.9]] : [['#070403', 1.7, 0.65]]).forEach(function (L) {
      q.strokeStyle = L[0]; q.lineWidth = L[1]; q.globalAlpha = L[2]; q.beginPath();
      for (i = 0; i < n; i++) { an = (i + hs(i, 1) * 0.7) / n * PI * 2; P = [[cos(an) * 3, sin(an) * 2]];
        for (j = 1; j <= 5; j++) { an += (hs(i * 7 + j, 2) - 0.5) * 0.5; r = R * j / 5 * (0.55 + 0.45 * hs(i, 3)); P.push([cos(an) * r, sin(an) * r * 0.62]); }
        q.moveTo(P[0][0], P[0][1]); for (j = 1; j <= 5; j++) q.lineTo(P[j][0], P[j][1]);
        b = P[2 + i % 2]; an += (i % 2 ? 1 : -1) * 0.9; q.moveTo(b[0], b[1]); q.lineTo(b[0] + cos(an) * R * 0.16, b[1] + sin(an) * R * 0.1); q.lineTo(b[0] + cos(an + 0.5) * R * 0.27, b[1] + sin(an + 0.5) * R * 0.16); }
      q.stroke(); });
    o.push(cv);
  }
  o.push(S2); return o;
}
function npCracks(g, bk, x, y, k, a, hot) { if (!bk || !(a > 0)) return; g.save(); g.translate(x, y); g.scale(k, k); g.imageSmoothingEnabled = true; g.globalAlpha *= a; g.drawImage(bk[0], -bk[2], -bk[2], bk[2] * 2, bk[2] * 2); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot; g.drawImage(bk[1], -bk[2], -bk[2], bk[2] * 2, bk[2] * 2); } g.restore(); }
// 날아가는 대포알: 포물선을 그리며 돌고, 달아오른 꼬리를 끈다
X.kind('np_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.cut) return; var G = K.G; if (!G) return;
  var dx = tx(p.x1) - x, dy = tx(p.y1) - y + 6, h = V.calmN ? 0 : p.h, q0 = Math.max(0, f - 0.2), cx = x + dx * f, cy = y - 10 + dy * f - sin(f * PI) * h, sx = x + dx * q0, sy = y - 10 + dy * q0 - sin(q0 * PI) * h;
  G.shadow(g, cx, y + dy * f + 2, 5, 0.25);
  if (!V.calmN) { G.streak(g, sx, sy, cx, cy, 3.2, p.big ? NP.v : NP.r, 0.85); G.streak(g, x + dx * (f + q0) / 2, y - 10 + dy * (f + q0) / 2 - sin((f + q0) / 2 * PI) * h, cx, cy, 2, p.big ? NP.c : NP.g, 0.9); }
  npBall(g, cx, cy, 3.9, p.big); G.glow(g, cx - 1.2, cy - 1.5, 1.8, '#ffffff', 0.7);
} });
// 금빛 주먹: 그림판 fx-palmwind 의 것. 머리 위로 젖혔다가 판정 직전에 가속해 내리꽂고, 접점에서 짧게 눌린다. 그림이 아직 안 읽혔으면 빛 덩이로 대신한다
X.kind('np_fist', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.cut) return; var G = K.G, im = DS.blImg ? DS.blImg('fx-palmwind') : null; if (!G) return;
  var q = V.calmN ? 0 : 1 - u01(p.t / p.wind), rebound = u01((p.t - p.wind) / 0.18), k = 1 - Math.pow(1 - q, 3), h = (p.big ? 84 : 62) * k;
  var w = (p.big ? 66 : 48) * (1 + 0.25 * k) * (1 - rebound * 0.2), ih = w * 117 / 157, a = (1 - rebound * rebound) * u01(p.t / 0.07), cx = x - p.dx * h * 0.45, cy = y - 8 - h, i;
  function fist() { g.scale(p.dx, 1); g.rotate(1.02); g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, -w * 0.56, -ih / 2, w, ih); }
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 4, 8 + 12 * (1 - k), 0.15 + 0.25 * (1 - k));
  G.glow(g, cx, cy, w * (p.big ? 0.9 : 0.6), p.big ? '#ff843d' : NP.g, p.big ? 0.55 : 0.3);
  if (im) {
    if (!V.calmN && !V.lite && q > 0.02 && q < 0.7) for (i = 3; i >= 1; i--) { g.save(); g.globalAlpha *= 0.13; g.translate(cx - p.dx * i * 6, cy - i * 13); fist(); g.restore(); }      // 잔상
    g.save(); g.translate(cx, cy); fist(); g.restore();
  } else G.orb(g, cx, cy, w * 0.3, '#ffb040', 1);
  if (q > 0.04 && q < 0.75 && !V.lite) for (i = -1; i <= 1; i++) G.streak(g, cx - p.dx * 15 + i * 9, cy - 46, cx - p.dx * 3 + i * 9, cy - 20, 1, NP.w, 0.55);      // 내리꽂는 바람줄
  g.restore();
} });
// 쌓아 둔 대포알: 쿵 하고 놓였다가 던질 때마다 하나씩 줄어든다
X.kind('np_pile', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.cut) return; var G = K.G; if (!G) return;
  var t = f * p.dur, left = Math.ceil(6 * (1 - u01((t - 0.1) / (p.dur - 0.16)))), drop = G.back(u01(t / 0.12)), P = [[-4, 0], [4, 0], [12, 0], [0, -7], [8, -7], [4, -14]], i, bx = x - p.dx * 17 - 4, by = y + 7;
  G.shadow(g, bx + 5, by + 3, 18, 0.32);
  for (i = 0; i < left; i++) npBall(g, bx + P[i][0], by + P[i][1] - 14 * (1 - drop), 4, p.big);
  if (t < 0.3 && !V.lite) G.dust(g, bx + 5, by + 6, t / 0.3, 5, 0.3 * (1 - t / 0.3));
} });
// 대포알이 떨어진 자리들 (한 조각이 모두 그린다): 작은 불빛의 터짐, 퍼지는 고리, 튀는 흙과 불티
X.kind('np_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  if (p.cut) return; var G = K.G, Q = p.Q, e = f, j, px, py; if (!G) return;
  for (j = 0; j < Q.length; j++) {
    px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 4;
    G.glow(g, px, py - 2, 9 + 9 * e, NP.o, (1 - e) * 0.9); if (e < 0.35) G.glow(g, px, py - 2, 8, '#ffffff', (1 - e / 0.35) * 0.8);
    G.ring(g, px, py + 6, 5 + 20 * out(e), p.big ? NP.c : NP.g, (1 - e) * (1 - e), { w: 2.6 * (1 - e) + 0.6 });
    if (!V.lite) { G.sparks(g, px, py, e, j + 3, NP.w, { n: 7, r: 24, up: 0.7, len: 5 }); G.debris(g, px, py + 4, e, j + 5, NP.st, { n: 4, r: 18, h: 15, s: 2.4 }); }
  }
} });
// 대포알 자국 (바닥): 그을린 자리와 식어 가는 불빛, 가는 연기. 이름이 np_ 로 시작하지 않아 오래 남아도 된다
X.kind('e3np_burn', { L: 0, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, Q = p.Q, t = f * p.dur, a = u01(t * 8) * u01((p.dur - t) / 0.9), hot = 1 - u01(t / 1.3), j, px, py, k; if (!G || p.ref.cut) return;
  for (j = 0; j < Q.length; j++) { px = Q[j][0] * 16 + 8; py = Q[j][1] * 16 + 12; G.soft(g, px, py, 12, '#0a0606', 0.78 * a, 0.6); if (!V.lite) G.crack(g, px, py - 4, 10, j + 3, 0.6 * a); G.glow(g, px, py, 5 + 6 * hot, NP.o, (0.15 + 0.65 * hot) * a, 0.6);
    k = (t * 0.5 + j * 0.37) % 1; if (!V.lite && j % 2 === 0) G.soft(g, px + sin(t * 2 + j) * 2, py - 8 - 22 * k, 4 + 5 * k, '#3a3640', 0.32 * a * sin(PI * k)); }
} });
// 주먹이 꽂힌 땅: 모으는 타(pull)는 힘이 한 점으로 빨려 들고, 끝내는 타는 금이 갈라지며 돌판이 들린다
X.kind('np_front', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.cut) return; var G = K.G; if (!G) return;
  var big = p.big, a = p.pull ? sin(f * PI) : 1 - f * f, q = V.calmN ? 0.7 : p.pull ? 1 - f * f : out(u01(f * 1.9)), R = 12 + (big ? 44 : 28) * q, C = big ? [NP.v, NP.c, '#ffffff'] : [NP.r, NP.g, NP.w], i, an, k;
  y += 4; g.save(); g.globalAlpha *= a;
  npScorch(g, x, y, R * 1.3, 0.8);
  if (p.pull) {
    G.glow(g, x, y, R, NP.v, 0.5, 0.62); G.ring(g, x, y, R, NP.c, 0.8, { w: 1.4 + 2 * f, sq: 0.62 }); G.ring(g, x, y, R * 0.55, NP.v, 0.6, { w: 1.2, sq: 0.62 });
    for (i = 0; i < (V.lite ? 5 : 11); i++) { an = hs(i, 4) * PI * 2; k = (f * (1.6 + hs(i, 5)) + hs(i, 6)) % 1; G.streak(g, x + cos(an) * (R * 1.5 * (1 - k) + R * 0.5), y + sin(an) * (R * 1.5 * (1 - k) + R * 0.5) * 0.62, x + cos(an) * (R * 1.5 * (1 - k) + R * 0.2), y + sin(an) * (R * 1.5 * (1 - k) + R * 0.2) * 0.62, 1, i % 2 ? NP.c : '#ffffff', 0.9 * sin(PI * k)); }
  } else {
    if (!p.bk) p.bk = npCrater(big ? 56 : 40, C); npCracks(g, p.bk, x, y, 0.35 + 0.65 * q, 1, 1 - f * 0.5);
    G.glow(g, x, y, R * 0.8, C[0], 0.55 * (1 - f), 0.62); G.ring(g, x, y, R * 1.08, C[1], (1 - f) * (1 - f), { w: 5 * (1 - f) + 1, sq: 0.62 });
    if (!V.lite) G.debris(g, x, y, f, 7, '#8a7a6a', { n: big ? 9 : 6, r: R, h: big ? 26 : 16, s: 2.8, dark: '#3a2e2a' });      // 들리는 돌판
  }
  g.restore();
} });
// 솟구치는 별빛 (각성의 끝): 갈라진 땅에서 빛줄과 돌이 위로 튀고 별이 반짝인다
X.kind('np_surge', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (V.calmN) return; var G = K.G; if (!G) return; var q = out(u01(f * 1.6)), a = 1 - f * f, i, px, py, r;
  for (i = 0; i < (V.lite ? 6 : 14); i++) { px = x + (hs(i, 71) - 0.5) * 96; r = (24 + 56 * hs(i, 39)) * q; py = y + 6 + (hs(i, 17) - 0.5) * 30 - r;
    G.streak(g, px, py + 16 + 10 * hs(i, 3), px, py, 1.3, i % 2 ? NP.c : NP.v, a); if (i % 3 === 0) G.flare(g, px, py, 5 + 3 * hs(i, 9), '#ffffff', a, i); }
  if (!V.lite) G.debris(g, x, y + 4, f, 31, '#8a7a9a', { n: 7, r: 50, h: 44, s: 2.6, dark: '#3a2e4a' });
} });
// 끝내기와 여운 (np_ 가 아닌 이름): 금빛 반구와 퍼지는 고리, 맞은 적 머리 곁을 도는 노란 별(정신이 번쩍), 천천히 걷히는 흙먼지.
//   각성은 화면 위까지 서는 별빛 기둥과 둘레에서 반짝이는 별, 떠오르는 빛가루
X.kind('e3np_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  if (p.ref.cut) return; var G = K.G; if (!G) return;
  var t = f * p.dur, tm = V.calmN ? 0 : time, e = u01(t / 0.55), big = p.big, R = big ? 78 : 62, fo = u01((p.dur - t) / 0.9), i, an, d, gr, da = (1 - u01((t - 0.18) / 0.3)) * 0.8, Rd = (big ? 34 : 27) * G.back(t / 0.2), Q = p.Q, k;
  if (t < 0.1) G.glow(g, x, y - 4, R * 0.5, '#ffffff', (1 - t / 0.1) * 0.5);
  if (big && t < 0.9) G.pillar(g, x, y + 4, 8 + 12 * (1 - t / 0.9), Math.max(100, y - V.cam.y + 16) * G.back(t / 0.14), NP.v, (1 - u01((t - 0.35) / 0.55)) * 0.8);
  if (da > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= da; gr = g.createRadialGradient(x, y - 4, 0, x, y - 4, Rd); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.2, NP.w); gr.addColorStop(0.6, (big ? NP.c : NP.g) + 'c0'); gr.addColorStop(0.92, (big ? NP.v : NP.o) + '90'); gr.addColorStop(1, (big ? NP.v : NP.o) + '00'); g.fillStyle = gr; g.beginPath(); g.arc(x, y - 4, Rd, 0, PI * 2); g.fill(); g.restore(); }
  if (e < 1) { G.ring(g, x, y + 4, 12 + R * out(e), big ? NP.c : NP.g, (1 - e) * (1 - e), { w: 5 * (1 - e) + 1, sq: 0.62 });
    if (!V.lite) G.sparks(g, x, y - 4, e, 9, big ? NP.c : NP.w, { n: big ? 16 : 10, r: R * 0.9, up: 0.7, len: 8 }); }
  if (t > 0.1) { k = u01((t - 0.1) / 0.5); G.ring(g, x, y + 4, 8 + R * 0.7 * out(k), big ? NP.v : NP.o, (1 - k) * 0.7, { w: 2, sq: 0.62 }); }
  if (t < 1.5) for (i = 0; i < Q.length; i++) for (d = 0; d < 3; d++) { an = tm * 5 + d * 2.1 + i; G.flare(g, Q[i][0] * 16 + 8 + cos(an) * 8, Q[i][1] * 16 - 12 + sin(an) * 3, 4.4, '#ffe14a', u01(t * 6) * (1 - u01((t - 1.0) / 0.5)), an); }      // 정신이 번쩍: 머리 곁을 도는 별
  if (big) { for (i = 0; i < (V.lite ? 6 : 14); i++) { k = sin(PI * ((t * 0.9 + hs(i, 5)) % 1)); G.flare(g, x + (hs(i, 7) - 0.5) * 150, y - 10 + (hs(i, 9) - 0.5) * 90, 5 * k, i % 2 ? NP.c : '#ffffff', k * fo, i); }
    if (!V.lite) G.embers(g, x, y + 8, R * 1.6, 70, tm * 1.3, 5, NP.c, 12, u01(t * 4) * fo); }
} });
X.kind('e3np_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 구덩이: 그을린 땅과 빛나다 식는 금
  if (p.ref.cut) return; var G = K.G; if (!G) return; var t = f * p.dur, tm = V.calmN ? 0 : time, fo = u01((p.dur - t) / 0.9) * u01(t * 6), cool = 1 - u01(t / 1.8), C = p.big ? [NP.v, NP.c, '#ffffff'] : [NP.r, NP.g, NP.w];
  y += 4; g.save(); g.globalAlpha *= fo; npScorch(g, x, y, (p.big ? 56 : 40) * 1.35, 0.9); if (!p.bk) p.bk = npCrater(p.big ? 56 : 40, C); npCracks(g, p.bk, x, y, 1, 1, cool * (0.8 + 0.2 * sin(tm * 5)));
  if (cool > 0) G.glow(g, x, y, 24, C[0], 0.45 * cool, 0.62); if (!V.lite && cool > 0) G.embers(g, x, y + 8, 70, 40, tm, 21, C[1], 8, cool * 0.9); g.restore();
} });
// 포탄이 겨눈 네다섯 적과 주먹이 실제로 맞힌 근접 상대는 다르다.
function fistHits(c, events, i) {
  if (events[i].t !== 'beat' || !events[i].last) return;
  for (var j = i + 1, n = 0; j < events.length && n < 6; j++) {
    var e = events[j];
    if (DS.ultMotion.beatBoundary(e.t)) break;
    if (e.t !== 'hit' || e.by !== c.u.id || !(e.v > 0)) continue;
    var t = c.pos(e.id);
    if (!t || !c.V.onScreen(t[0], t[1])) continue;
    c.burst(t[0], t[1], ['#ffe4a0', '#ea592b', '#803442'], c.lite ? 2 : 5, { spd: 62, up: 39, life: 0.32 });
    if (c.npAfter) c.npAfter.Q.push([t[0], t[1]]);      // 맞은 적 머리 곁에 별이 돈다
    n++;
  }
}
function volley(c, dur, big) {
  c.tiles.forEach(function (t, i) {
    var d = i * 0.024;
    var ball = c.fx('np_ball', { x: c.ux, y: c.uy, x1: t[0], y1: t[1], big: big, h: (i % 3 + 1) * 5, d: d, dur: dur - d });
    if (ball) c.wind.push(ball);
  });
}
// 주먹 한 방에 사발처럼 꺼진 땅 (한 번 구워 둔다): 매끈하게 파인 바닥, 멀리까지 뻗는 금, 둘레에 반쯤 박힌 쇠 대포알들
function npBowl(R) {
  return bake('np_bowl' + R, R * 3.1, R * 2.1, R * 1.55, R * 1.05, function (q) { var i, j, a, r, gr; q.scale(1, 0.62); function rim(k, dy) { q.beginPath(); for (i = 0; i < 60; i++) { a = i / 60 * PI * 2; r = R * k * (0.97 + 0.04 * sin(a * 6) + 0.04 * hs(i, 3)); q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r + dy); } q.closePath(); } for (i = 0; i < 13; i++) { a = i / 13 * PI * 2 + 0.2 * hs(i, 1); var px = cos(a) * R * 0.9, py = sin(a) * R * 0.9, L = R * (0.35 + 0.3 * hs(i, 2)); for (j = 0; j < 4; j++) { a += (hs(i * 4 + j, 4) - 0.5) * 0.7; var nx = px + cos(a) * L / 4, ny = py + sin(a) * L / 4; q.strokeStyle = '#2a1a0e'; q.lineWidth = 4.4 * (1 - j / 4) + 0.8; q.beginPath(); q.moveTo(px, py); q.lineTo(nx, ny); q.stroke(); px = nx; py = ny; } } q.fillStyle = '#2a1a0e80'; rim(1.1, 3); q.fill(); q.fillStyle = '#7e6040'; rim(1.03, 0); q.fill(); q.fillStyle = '#cfae7e'; rim(1, -2); q.fill(); gr = q.createRadialGradient(0, R * 0.16, 0, 0, 0, R); gr.addColorStop(0, '#1c120a'); gr.addColorStop(0.45, '#3e2c1c'); gr.addColorStop(0.8, '#6e5236'); gr.addColorStop(1, '#8e6e4a'); q.fillStyle = gr; rim(0.94, 2); q.fill(); for (i = 0; i < 46; i++) { a = hs(i, 11) * PI * 2; r = R * 0.86 * sqrt(hs(i, 12)); var z = 2 + 5 * hs(i, 13) * hs(i, 14); q.fillStyle = '#140c0670'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r + 1.6, z * 1.2, z, a, 0, PI * 2); q.fill(); q.fillStyle = i % 2 ? '#6a5036' : '#8a6c4a'; q.beginPath(); q.ellipse(cos(a) * r, sin(a) * r, z, z * 0.8, a, 0, PI * 2); q.fill(); } q.strokeStyle = '#e8cc9a60'; q.beginPath(); q.arc(0, 3, R * 0.9, 0.2, PI - 0.2); q.stroke();
    q.scale(1, 1 / 0.62); for (i = 0; i < 9; i++) { a = i / 9 * PI * 2 + 0.25; r = R * (1.16 + 0.16 * hs(i, 5)); var bx = cos(a) * r, by = sin(a) * r * 0.62, b = 8 + 3.5 * hs(i, 6); q.fillStyle = '#1c120a90'; q.beginPath(); q.ellipse(bx, by + b * 0.5, b * 1.5, b * 0.6, 0, 0, PI * 2); q.fill(); q.fillStyle = '#08080c'; q.beginPath(); q.arc(bx, by, b + 1, PI, 0); q.ellipse(bx, by, b + 1, b * 0.45, 0, 0, PI); q.fill(); gr = q.createRadialGradient(bx - b * 0.4, by - b * 0.5, 0, bx, by, b); gr.addColorStop(0, '#c8ccd8'); gr.addColorStop(0.25, '#5c606e'); gr.addColorStop(1, '#16161e'); q.fillStyle = gr; q.beginPath(); q.arc(bx, by, b, PI, 0); q.ellipse(bx, by, b, b * 0.4, 0, 0, PI); q.fill(); } });
}
X.kind('e3np_bowl', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G || p.ref && p.ref.cut) return; var t = f * p.dur, tm = V.calmN ? 0 : time, R = p.R, al = u01((p.dur - t) / 0.9), HIT = 0.26, u = t - HIT, k = V.calmN ? 1 : G.back(u01(u / 0.18)), i, e, a, C = p.big ? NP.v : NP.g, L2 = p.big ? '#e0a8ff' : NP.w, im, w, h, r, hot = 1 - u01((u - 0.9) / 2.4); x += p.ox; y += p.oy + 6;
  if (!p.up) { if (u < 0 && !V.calmN) return; G.soft(g, x, y, R * 1.7, '#140c06', 0.5 * al, 0.62); put(g, npBowl(R), x, y, k, k, al); G.glow(g, x, y + 4, R * 0.95, C, al * (0.12 + 0.6 * hot), 0.6); if (p.big && !V.calmN) for (i = 0; i < 46; i++) { e = i / 46; a = (i % 2) * PI + e * 5 - tm * 0.7; r = R * 0.9 * e; G.glow(g, x + cos(a) * r, y + 4 + sin(a) * r * 0.58, 2.4 + 3 * hs(i, 2), i % 5 ? '#c86aff' : '#ffffff', al * (0.3 + 0.7 * hot) * (1 - e * 0.5), 0.7); } if (!V.lite) G.embers(g, x, y, R * 1.9, 90, tm, 5, L2, 12, al * (0.3 + 0.7 * hot)); return; }      // 각성은 바닥에 은하가 감긴다
  if (V.calmN) return; im = DS.blImg ? DS.blImg('fx-palmwind') : null; w = p.big ? 196 : 168; h = w * 117 / 157; e = u < 0 ? Math.pow(t / HIT, 2) : 1; a = u < 0 ? 1 : 1 - u01((u - 0.28) / 0.3); var by = y - 12 - 290 * (1 - e) - h * 0.1; if (a > 0) { G.streak(g, x, by - 260, x, by, w * 0.42, C, 0.55 * a); if (im && im.width) { g.save(); g.translate(x, by); g.rotate(PI / 2 + (u > 0 ? 0.03 * sin(u * 60) * (1 - u01(u / 0.25)) : 0)); g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.drawImage(im, 161, 182, 157, 117, -w * 0.94, -h / 2, w, h); g.restore(); } }      // 하늘을 가리는 사랑의 주먹
  if (u > 0) { e = u01(u / 0.6); if (u < 0.13) G.glow(g, x, y - 8, 120, '#ffffff', (1 - u / 0.13) * 0.85); for (i = 0; i < 3; i++) { r = u01((u - i * 0.09) / 0.6); if (r > 0 && r < 1) G.ring(g, x, y, 16 + (150 - i * 28) * G.out(r), i % 2 ? '#ffffff' : C, (1 - r) * (1 - r), { w: (10 - 3 * i) * (1 - r) + 1, sq: 0.62 }); } if (p.big) for (i = 0; i < 12; i++) { a = i / 12 * PI * 2 + 2 * e; G.streak(g, x + cos(a) * 30, y - 10 + sin(a) * 20, x + cos(a + 0.5) * 190 * G.out(e), y - 10 + sin(a + 0.5) * 140 * G.out(e), 6 * (1 - e) + 0.3, i % 2 ? '#c86aff' : '#ffffff', 1 - e); } if (!V.lite) { G.debris(g, x, y, u01(u / 1.15), 9, '#b0905e', { n: 15, r: R * 1.5, h: 100, s: 5, dark: '#22160c' }); for (i = 0; i < 6; i++) { e = u / (0.8 + 0.3 * hs(i, 2)); if (e < 1) { a = i * 1.05 + 0.4; g.save(); g.fillStyle = '#08080c'; g.beginPath(); g.arc(x + cos(a) * R * 1.3 * e, y + sin(a) * R * 0.8 * e - 130 * 4 * e * (1 - e) * (0.6 + 0.4 * hs(i, 3)), 7, 0, PI * 2); g.fill(); g.fillStyle = '#6a6e7c'; g.beginPath(); g.arc(x + cos(a) * R * 1.3 * e - 1.6, y + sin(a) * R * 0.8 * e - 130 * 4 * e * (1 - e) * (0.6 + 0.4 * hs(i, 3)) - 1.8, 3.4, 0, PI * 2); g.fill(); g.restore(); } } } }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('nupi', big)], B = S.beats, n = B.length;
  K.reg('nupi', big, { motion: big ? '포탄 연사 뒤 땅을 뒤집는 갤럭시 임팩트' : '대포알을 맨손으로 던지고 사랑의 주먹',
    cast: function (c) {
      con(c); c.dim(B[n - 1] + (big ? -0.3 : 0.8)).sfx('swoosh'); c.wind = []; c.npRef = {}; c.npAfter = null; c.readBeat = fistHits; volley(c, B[0], big);
      var pile = c.fx('np_pile', { x: c.ux, y: c.uy, dx: c.dx < 0 ? -1 : 1, big: big, dur: (big ? B[1] : B[0]) + 0.1 }); if (pile) c.wind.push(pile); K.G.buzz(c, [18, 30, 18]);
    },
    beat: function (c, i, L) {
      var throws = big ? i < 2 : i < 1;
      if (throws) {
        var Qb = []; c.hits(function (x, y) { Qb.push([x, y]); c.burst(x, y, ['#1a1a20', '#c8a060'], c.lite ? 1 : 3, { spd: 50, up: 30, life: 0.4 }); }, 6);
        c.sfx('boom').shake(0.16).stop(0.02); K.G.buzz(c, 30);
        if (Qb.length) { var hit = c.fx('np_hit', { x: Qb[0][0], y: Qb[0][1], Q: Qb, big: big, dur: 0.45 }); if (hit) c.wind.push(hit); c.fx('e3np_burn', { x: Qb[0][0], y: Qb[0][1], Q: Qb, ref: c.npRef, dur: B[n - 1] - B[i] + 2.2 }); }
        if (big && !i) { volley(c, B[1] - B[0], big); return; }
      }
      if (!L) {
        var lead = B[i + 1] - B[i], wind = Math.min(0.32, lead);
        var fist = c.fx('np_fist', { x: c.ux, y: c.uy, ox: c.dx * 10, oy: c.dy * 10, dx: c.dx < 0 ? -1 : 1,
          big: big && !throws, wind: wind, d: lead - wind, dur: wind + 0.18 });
        if (fist) c.wind.push(fist);
        if (i === n - 2) c.at(Math.max(0, lead - wind - 0.12), function (c2) { c2.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '정신 차려라!', s: c.dx < 0 ? -1 : 1, dur: 0.75 }); });
      }
      if (throws) return;
      var front = c.fx('np_front', { x: c.ux, y: c.uy, ox: c.dx * 7, oy: c.dy * 7, big: big, pull: !L, dur: L ? 0.67 : B[i + 1] - B[i] });
      if (front && !L) c.wind.push(front);
      if (big && L) c.fx('np_surge', { x: c.ux, y: c.uy, ox: c.dx * 7, oy: c.dy * 7, dur: 0.53 });
      c.light(c.ux, c.uy, big && L ? 46 : 22, '#ff9552', 0.55, 0.25);
      c.boom('quakeHit').shake(L ? (big ? 0.45 : 0.34) : 0.2).stop(L ? (big ? 0.08 : 0.06) : 0.025); K.G.buzz(c, L ? [80, 40, 150] : 40);
      if (L) {
        if (big) c.fx('p3_np_sky', { x: c.ux, y: c.uy, ref: c.npRef, d: 0.35, dur: 4.2 });
        c.fx('e3np_bowl', { x: c.ux, y: c.uy, ox: c.dx * 7, oy: c.dy * 7, R: big ? 74 : 62, big: big, ref: c.npRef, dur: 4.7 }); c.fx('e3np_bowl', { x: c.ux, y: c.uy, L: 1, up: 1, ox: c.dx * 7, oy: c.dy * 7, R: big ? 74 : 62, big: big, ref: c.npRef, dur: 1.7 }); c.at(0.26, function (c2) { if (c.npRef && c.npRef.cut) return; c2.boom('quakeHit').shake(0.45).stop(0.08); K.G.buzz(c2, [100, 40, 170]); });
        c.fx('e3np_pit', { x: c.ux, y: c.uy, ox: c.dx * 7, oy: c.dy * 7, big: big, ref: c.npRef, dur: 2.6 });
        c.npAfter = c.fx('e3np_after', { x: c.ux, y: c.uy, ox: c.dx * 7, oy: c.dy * 7, big: big, ref: c.npRef, Q: [], dur: 2.3 });
        c.flash(NP.w, big ? 0.09 : 0.07).wash(big ? NP.v : NP.g, 0.07, 0.5); [0.15, 0.3].forEach(function (d, j) { c.at(d, function (c2) { c2.shake((big ? 0.24 : 0.16) - 0.07 * j); }); });
      }
    },
    cancel: function (c) { c.wind.forEach(function (p) { p.cut = true; }); if (c.npRef) c.npRef.cut = true; }
  });
});
})();

// ═════════ 주인공급 여덟의 기본기 끝내기 (조각 이름은 모두 p3_) ═════════
//   사스케 · 프리렌(6) 루피 · 탄지로 · 나루토(4) 관우(5)의 기본기가 부른다. 숫자와 박자는 그쪽 파일 그대로이고 여기에는 그림만 있다.
//   큰 그림은 모두 사람 뒤(L 0)에 서서 적과 숫자를 가리지 않는다. 앞(L 1)은 짧은 번쩍임뿐이다.
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2, abs = Math.abs, bake = K.w3.bake, put = K.w3.put;
function gnd(g, x, y, a, sq, fn) { g.save(); g.translate(x, y); g.scale(1, sq); g.rotate(atan2(sin(a) / sq, cos(a))); fn(); g.restore(); }      // 땅에 누운 그림을 겨눈 쪽으로 돌린다
function band(g, P, w) {      // 점들을 잇는 두께 있는 띠 하나 (w(u) = 반너비)
  var L = [], R = [], n = P.length - 1, i, a, b, dx, dy, l, v; for (i = 0; i <= n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n ? i + 1 : n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = sqrt(dx * dx + dy * dy) || 1; v = w(i / n, i); L.push([P[i][0] - dy / l * v, P[i][1] + dx / l * v]); R.push([P[i][0] + dy / l * v, P[i][1] - dx / l * v]); }
  g.beginPath(); L.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function slab(q, x, y, s, an, c, sd) {      // 들린 땅 조각
  var i, P = []; for (i = 0; i < 5; i++) { var a = an + i / 5 * PI * 2 + 0.5 * hs(sd, i); P.push([x + cos(a) * s * (0.8 + 0.4 * hs(sd, i + 5)), y + sin(a) * s * 0.66 * (0.8 + 0.4 * hs(sd, i + 9))]); } [[3, c[0]], [0, c[1]], [-1.6, c[2]]].forEach(function (L, k) { q.fillStyle = L[1]; q.beginPath(); P.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](x + (p[0] - x) * (k === 2 ? 0.74 : k ? 1 : 1.12), y + L[0] + (p[1] - y) * (k === 2 ? 0.66 : 1)); }); q.fill(); });
}
// ── 사스케: 번개가 할퀴며 달려간 긴 골 (hot = 골 속의 빛) 과, 등 뒤에 날개를 편 번개 매
function p3Rift(hot) {
  return bake('p3_rift' + hot, 226, 84, 26, 42, function (q) { var i, n = 26, P = [], T = []; for (i = 0; i <= n; i++) P.push([i / n * 186, (hs(i, 3) - 0.5) * 13 * sin(PI * i / n)]);
    function w(k) { return function (u, i) { return k * Math.pow(sin(PI * Math.min(1, 0.06 + u * 0.95)), 0.7) * (0.62 + 0.7 * hs(i, 4)); }; }
    for (i = 0; i < 18; i++) { var u = hs(i, 6), s = i % 2 ? 1 : -1, x = u * 186, y = s * 7, an = s * (0.5 + 0.7 * hs(i, 7)), L = 13 + 20 * hs(i, 8); T.push([[x, y], [x + cos(an) * L * 0.5, y + sin(an) * L * 0.4], [x + cos(an + 0.4 * s) * L, y + sin(an + 0.4 * s) * L * 0.72]]); }
    if (!hot) { q.fillStyle = 'rgba(8,10,22,.5)'; band(q, P, w(21)); for (i = 0; i < 24; i++) slab(q, 4 + i * 7.8, (i % 2 ? 1 : -1) * (12 + 5 * hs(i, 2)), 5 + 4.4 * hs(i, 5), i, ['#120e14', '#5a4c42', '#8a7866'], i); q.fillStyle = '#2a2024'; band(q, P, w(13)); q.fillStyle = '#05060e'; band(q, P, w(9.5)); q.strokeStyle = '#05060e'; q.lineWidth = 2; T.forEach(function (t) { q.beginPath(); t.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); }); return; }
    q.globalCompositeOperation = 'lighter'; [['#2a5aff', 9, 0.22], ['#4a9aff', 5.4, 0.5], ['#bfe6ff', 2.6, 0.9], ['#ffffff', 1.1, 1]].forEach(function (c) { q.fillStyle = q.strokeStyle = c[0]; q.globalAlpha = c[2]; band(q, P, w(c[1])); q.lineWidth = c[1] * 0.42; T.forEach(function (t) { q.beginPath(); t.forEach(function (p, j) { q[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); q.stroke(); }); }); });
}
function p3Hawk() {
  return bake('p3_hawk', 204, 132, 102, 84, function (q) { var s, i, k, C = [['#0c1a50', 3.4], ['#2a62f0', 1.6], ['#7ac4ff', 0], ['#f2fbff', -2]]; q.lineJoin = 'miter'; q.shadowColor = '#3a8aff'; q.shadowBlur = 13;
    C.forEach(function (c, k) { q.fillStyle = c[0]; for (s = -1; s <= 1; s += 2) for (i = 0; i < 11; i++) { var a = -1.18 + i * 0.165, L = (96 - Math.pow(abs(i - 2.6), 1.45) * 4.6) * (1 - k * 0.1 - (k === 3 ? 0.16 : 0)), w = 5.4 + c[1] * (k === 3 ? 1.5 : 0.8), bx = s * (5 + i * 2.1), by = -14 + i * 2.7, x1 = bx + s * cos(a) * L, y1 = by + sin(a) * L * 0.8, mx = (bx + x1) / 2, my = (by + y1) / 2; if (w < 1) continue; q.beginPath(); q.moveTo(bx, by - w); q.lineTo(mx - s * 4, my - w * 0.9 - 3); q.lineTo(mx + s * 3, my - w * 0.5 + 2); q.lineTo(x1, y1); q.lineTo(mx + s * 1, my + w * 0.6 + 2); q.lineTo(mx - s * 7, my + w * 0.5 - 2); q.lineTo(bx, by + w); q.fill(); }      // 번개처럼 꺾인 깃
      for (i = -2; i <= 2; i++) { q.beginPath(); q.moveTo(-5 - c[1] * 0.5, 10); q.lineTo(i * 7 - 4, 24); q.lineTo(i * 9 + 1, 25); q.lineTo(i * 12, 43 - abs(i) * 4 + c[1]); q.lineTo(i * 7 + 5, 27); q.lineTo(5 + c[1] * 0.5, 10); q.fill(); }
      q.beginPath(); q.moveTo(0, -42 - c[1]); q.lineTo(10 + c[1], -31); q.lineTo(7 + c[1], -21); q.lineTo(17 + c[1], -6); q.lineTo(9 + c[1], 15); q.lineTo(0, 24 + c[1]); q.lineTo(-9 - c[1], 15); q.lineTo(-17 - c[1], -6); q.lineTo(-7 - c[1], -21); q.lineTo(-10 - c[1], -31); q.closePath(); q.fillStyle = ['#060c2a', '#0c1c5c', '#163a9c', '#2456c8'][k]; q.fill(); q.shadowBlur = 0; }); q.strokeStyle = '#eaf7ff'; q.lineWidth = 1.5; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-9 + i, -12 + i * 8); q.lineTo(0, -6 + i * 8); q.lineTo(9 - i, -12 + i * 8); q.stroke(); } q.fillStyle = '#ffffff'; q.beginPath(); q.moveTo(-6, -32); q.lineTo(-1.4, -29); q.lineTo(-5, -28); q.fill(); q.beginPath(); q.moveTo(6, -32); q.lineTo(1.4, -29); q.lineTo(5, -28); q.fill(); q.beginPath(); q.moveTo(-3.4, -27); q.lineTo(3.4, -27); q.lineTo(0, -17); q.fillStyle = '#ffd24a'; q.fill(); });
}
X.kind('p3_ss_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / 0.16)), al = u01((p.dur - t) / 0.9), hot = 1 - u01((t - 0.9) / 1.7), i, e, z = p.len / 186, ca = cos(p.a), sa = sin(p.a); if (!G || p.track.cancel) return; y += 6;
  for (i = 0; i < 4; i++) G.soft(g, x + ca * p.len * k * i / 3.4, y + sa * p.len * k * i / 3.4, 34, '#060a1c', 0.4 * al, 0.6); gnd(g, x, y, p.a, 0.8, function () { g.scale(z, 1); g.beginPath(); g.rect(-26, -44, 26 + 204 * k, 88); g.clip(); put(g, p3Rift(0), 0, 0, 1, 1, al); put(g, p3Rift(1), 0, 0, 1, 1, al * (0.08 + 0.92 * hot) * (0.84 + 0.16 * sin(tm * 21)), 1); });
  if (V.calmN) return; for (i = 0; i < (V.lite ? 2 : 5); i++) { e = (tm * 2.2 + i * 0.37) % 1; var s = Math.floor(tm * 2.2 + i * 0.37) + i * 7, u = hs(s, 2) * p.len * k; if (e < 0.4) G.bolt(g, x + ca * u, y + sa * u, x + ca * u + (hs(s, 3) - 0.5) * 46, y + sa * u - 16 - 26 * hs(s, 4), '#9ad4ff', (1 - e / 0.4) * al * (0.35 + 0.65 * hot), Math.floor(tm * 24) + i, { w: 1.5, jit: 5, segs: 6, fork: 1 }); }
  if (t < 0.45) { e = t / 0.45; for (i = -2; i <= 2; i++) G.streak(g, x - sa * i * 8, y - 8 + ca * i * 6, x + ca * p.len * G.out(e) - sa * i * 8, y - 8 + sa * p.len * G.out(e) + ca * i * 6, (6 - abs(i) * 1.6) * (1 - e), i ? '#6ab4ff' : '#ffffff', 1 - e); G.debris(g, x + ca * p.len * 0.5, y + sa * p.len * 0.5, e, 4, '#5a4c42', { n: 12, r: 62, h: 46, s: 3.4 }); }
} });
X.kind('p3_ss_hawk', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 천 마리 새소리가 하나로 뭉친 번개 매: 등 뒤에서 날개를 쫙 펴고, 마지막에는 깃이 흩어져 하늘로 오른다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.back(u01(t / 0.2)), o = V.calmN ? 0 : u01((t - 1.05) / 0.45), al = V.calmN ? u01((p.dur - t) / 0.4) : 1 - o, i, e, fl = 1 + 0.07 * sin(tm * 11); if (!G || p.track.cancel) return; y -= 54 + 30 * o * o;
  G.glow(g, x, y, 124, '#1a5ae0', 0.7 * al * u01(t * 8)); put(g, p3Hawk(), x, y, (0.35 + 0.65 * k) * fl * (1 + 0.16 * o), (0.4 + 0.6 * k) * (2 - fl), al); put(g, p3Hawk(), x, y, (0.35 + 0.65 * k) * fl * (1 + 0.16 * o), (0.4 + 0.6 * k) * (2 - fl), 0.26 * al * (0.6 + 0.4 * sin(tm * 37)), 1);
  if (V.calmN) return; if (al > 0.1) for (i = 0; i < (V.lite ? 3 : 7); i++) { e = i * 0.9 + Math.floor(tm * 15) * 1.7; G.bolt(g, x + cos(e) * 24, y + sin(e) * 20, x + cos(e) * (74 + 32 * hs(i, Math.floor(tm * 15))), y + sin(e) * 62, i % 2 ? '#dff2ff' : '#5aa8ff', al, Math.floor(tm * 15) + i * 3, { w: 1.7, jit: 9, segs: 7, fork: 2 }); }
  e = u01(t / 0.5); if (e < 1) { G.ring(g, x, y, 16 + 100 * G.out(e), '#bfe6ff', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.8 }); }
} });
// ── 프리렌: 하늘에 겹겹이 선 마법진과 꽃길
function p3Ring(n) {      // 위에서 본 마법진 (n = 별의 꼭짓점 수)
  return bake('p3_ring' + n, 152, 152, 76, 76, function (q) { var i, j, k; [['#1a4ac0', 2.6, 0.55], ['#bfe2ff', 0.9, 1], ['#ffffff', 0, 0.9]].forEach(function (L) { q.globalCompositeOperation = 'lighter'; q.strokeStyle = q.fillStyle = L[0]; q.globalAlpha = L[2]; var w = L[1]; [72, 64, 46, 25, 21].forEach(function (r, m) { q.lineWidth = (m % 2 ? 0.8 : 1.7) + w; q.beginPath(); q.arc(0, 0, r, 0, PI * 2); q.stroke(); }); q.lineWidth = 1.1 + w; for (k = 0; k < 2; k++) { q.beginPath(); for (i = 0; i <= n; i++) { var a = (i * (n === 7 ? 3 : 2) + k * 0.5) / n * PI * 2 - PI / 2; q[i ? 'lineTo' : 'moveTo'](cos(a) * 46, sin(a) * 46); } q.stroke(); } for (i = 0; i < 28; i++) { q.save(); q.rotate(i / 28 * PI * 2); q.translate(0, -55); q.lineWidth = 1 + w * 0.7; q.beginPath(); for (j = 0; j < 3; j++) { var x = (hs(i, j + n) - 0.5) * 7, y = (hs(i, j + 4) - 0.5) * 11; q.moveTo(x, y); q.lineTo(x + (hs(i, j + 7) - 0.5) * 9, y + (hs(i, j + 11) - 0.5) * 10); } q.stroke(); q.restore(); } for (i = 0; i < n; i++) { a = i / n * PI * 2 - PI / 2; q.lineWidth = 1 + w; q.beginPath(); q.arc(cos(a) * 46, sin(a) * 46, 6, 0, PI * 2); q.stroke(); q.beginPath(); q.arc(cos(a) * 46, sin(a) * 46, 2 + w * 0.4, 0, PI * 2); q.fill(); } }); });
}
function p3Lawn() {      // 오른쪽으로 번져 가는 푸른 꽃길: 잎이 깔리고 그 위에 다섯 잎 꽃이 크고 작게 핀다
  return bake('p3_lawn', 222, 116, 50, 58, function (q) { var i, k, P = []; for (i = 0; i < 190; i++) { var u = hs(i, 1), s = (hs(i, 2) + hs(i, 3) - 1), x = -38 + u * 196, w = 15 + 34 * Math.pow(u01((x + 38) / 150), 0.8) * (1 - 0.35 * u01((x - 110) / 50)); P.push([x, s * w, i]); } P.sort(function (a, b) { return a[1] - b[1]; }); q.globalAlpha = 0.95; for (i = 0; i < 260; i++) { var p = P[i % 190], a = -PI / 2 + (hs(i, 5) - 0.5) * 1.9, L = 5 + 6 * hs(i, 6), bx = p[0] + (hs(i, 7) - 0.5) * 9, by = p[1] + (hs(i, 8) - 0.5) * 7; q.strokeStyle = ['#123f2c', '#1f6a44', '#3a9a5c'][i % 3]; q.lineWidth = 1.5; q.beginPath(); q.moveTo(bx, by + 2); q.quadraticCurveTo(bx + cos(a) * L * 0.4, by + sin(a) * L * 0.7, bx + cos(a) * L, by + sin(a) * L * 0.8); q.stroke(); }
    P.forEach(function (p) { var i = p[2], r = 2.1 + 2.7 * hs(i, 9), C = [['#122a86', '#3a6af0', '#9ac2ff'], ['#1c2a90', '#5a86ff', '#cfe2ff'], ['#3a3a9a', '#8a9aff', '#e8ecff']][i % 3], m = hs(i, 10) * PI; [[1.1, C[0]], [0, C[1]], [-r * 0.45, C[2]]].forEach(function (c) { q.fillStyle = c[1]; for (k = 0; k < 5; k++) { var a = m + k * 1.2566; q.beginPath(); q.ellipse(p[0] + cos(a) * r * 0.72, p[1] - 2 + sin(a) * r * 0.56, Math.max(0.5, r * 0.6 + c[0]), Math.max(0.4, r * 0.42 + c[0] * 0.9), a, 0, PI * 2); q.fill(); } }); q.fillStyle = '#fff2b0'; q.beginPath(); q.arc(p[0], p[1] - 2, r * 0.27, 0, PI * 2); q.fill(); }); });
}
X.kind('p3_fr_rings', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 마법진 넷이 적 위의 하늘에 차례로 겹쳐 서고, 쏘는 순간 흰 빛줄기가 모두를 꿰뚫는다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, u = t - p.go, D = [[-34, 64, 5], [-58, 52, 7], [-80, 40, 5], [-100, 28, 7]], i, e, k, al, h; if (!G) return; h = u > 0 ? (1 - u01((u - 0.55) / 0.5)) : 0;
  G.glow(g, x, y - 62, 104, '#5aa8ff', 0.55 * u01(t * 4) * u01((p.dur - t) / 0.5)); if (u > 0 && h > 0 && !V.calmN) { e = G.out(u01(u / 0.08)); [[30, '#2a6aff', 0.3], [19, '#7abcff', 0.6], [10, '#ffffff', 1]].forEach(function (b) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= b[2] * h; g.fillStyle = b[1]; var w = b[0] * (0.5 + 0.5 * h) * (1 + 0.06 * sin(tm * 50)); g.beginPath(); g.moveTo(x - w * 0.5, y - 250); g.lineTo(x + w * 0.5, y - 250); g.lineTo(x + w, y - 250 + 256 * e); g.quadraticCurveTo(x, y - 250 + 270 * e, x - w, y - 250 + 256 * e); g.fill(); g.restore(); }); }
  for (i = 3; i >= 0; i--) { k = V.calmN ? 1 : G.back(u01((t - i * p.go * 0.2) / 0.26)); al = u01((p.dur - t - i * 0.07) / 0.45); if (k <= 0 || al <= 0) continue; e = u > 0 ? 1 + 0.2 * G.out(u01(u / 0.15)) * (1 - u01((u - 0.15) / 0.4)) : 1; g.save(); g.translate(x, y + D[i][0]); g.scale(D[i][1] / 74 * k * e, D[i][1] / 74 * k * e * 0.36); g.rotate((i % 2 ? -1 : 1) * tm * 0.9); put(g, p3Ring(D[i][2]), 0, 0, 1, 1, al, 1); put(g, p3Ring(D[i][2]), 0, 0, 1, 1, al * (u > 0 && u < 0.5 ? 0.9 : 0.35), 1); g.restore(); }
  if (u > 0 && u < 0.6 && !V.calmN) { e = u / 0.6; for (i = 0; i < 2; i++) G.ring(g, x, y + 4, 12 + (100 - i * 34) * G.out(e), i ? '#ffffff' : '#7abcff', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.55 }); G.sparks(g, x, y - 10, e, 4, '#dff0ff', { n: 18, r: 92, up: 0.7, len: 10 }); }
} });
X.kind('p3_fr_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 빛이 지나간 길에 푸른 꽃이 번져 핀다. 꽃잎이 바람에 날린다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.io(u01(t / 0.9)), al = u01((p.dur - t) / 0.9), ca = cos(p.a), sa = sin(p.a), i, e; if (!G) return; y += 5; for (i = 0; i < 4; i++) G.soft(g, x + ca * p.len * k * i / 3, y + sa * p.len * k * i / 3, 44, '#0a1e3c', 0.4 * al, 0.62);
  g.save(); g.beginPath(); g.ellipse(x, y, (p.len + 70) * k + 1, ((p.len + 70) * k + 1) * 0.9, 0, 0, PI * 2); g.clip(); gnd(g, x, y, p.a, 0.9, function () { g.scale((p.len + 42) / 160, cos(p.a) < -0.05 ? -1 : 1); put(g, p3Lawn(), 0, 0, 1, 1, al); }); g.restore();
  if (V.calmN) return; for (i = 0; i < (V.lite ? 8 : 22); i++) { e = (t * 0.45 + hs(i, 1)) % 1; var u = hs(i, 2) * (p.len + 30); g.save(); g.globalAlpha = al * k * sin(PI * e); g.translate(x + ca * u + (hs(i, 3) - 0.5) * 60 + 26 * e, y + sa * u - 6 - 82 * e + 7 * sin(tm * 2 + i)); g.rotate(tm * 2 + i); g.fillStyle = ['#6a92ff', '#cfe0ff', '#3a62e0'][i % 3]; g.beginPath(); g.ellipse(0, 0, 3.3, 1.8, 0, 0, PI * 2); g.fill(); g.restore(); }
  if (k < 1) for (i = 0; i < 10; i++) { e = i / 10 * PI * 2; G.flare(g, x + cos(e) * (p.len + 50) * k * 0.7, y + sin(e) * (p.len + 50) * k * 0.36, 9, '#dff0ff', 1 - k, i); }
} });
// ── 루피: 하늘에서 쏟아지는 늘어난 주먹과 땅에 움푹 찍힌 주먹 자국
function p3Fist() {      // 아래를 보는 주먹 (주먹 끝이 원점): 네 손마디, 감싼 엄지, 붉은 소매
  return bake('p3_fist', 84, 108, 42, 102, function (q) { var i, gr, ink = '#3a160c'; function rr(x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); } q.lineWidth = 3; q.strokeStyle = ink; gr = q.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, '#ffd8b0'); gr.addColorStop(0.5, '#f4ac78'); gr.addColorStop(1, '#b8643c'); q.fillStyle = gr; rr(-15, -98, 30, 56, 7); q.stroke(); q.fill(); gr = q.createLinearGradient(-34, -50, 30, 0); gr.addColorStop(0, '#ffe2c0'); gr.addColorStop(0.5, '#f8b482'); gr.addColorStop(1, '#c26c40'); q.fillStyle = gr; rr(-35, -60, 70, 50, 17); q.stroke(); q.fill(); for (i = 0; i < 4; i++) { q.fillStyle = gr; rr(-36 + i * 18, -34, 18, 33 - (i === 0 || i === 3 ? 3 : 0), 8); q.stroke(); q.fill(); q.fillStyle = 'rgba(255,255,255,.55)'; q.beginPath(); q.ellipse(-29 + i * 18, -25, 3.4, 5, 0.3, 0, PI * 2); q.fill(); q.fillStyle = 'rgba(130,56,26,.4)'; q.fillRect(-32 + i * 18, -6, 10, 2.4); } q.fillStyle = gr; q.save(); q.translate(6, -40); q.rotate(0.14); rr(-28, -8, 46, 16, 8); q.stroke(); q.fill(); q.fillStyle = 'rgba(255,255,255,.5)'; q.fillRect(-22, -5, 26, 2.6); q.restore(); });
}
function p3Dent() {      // 땅에 찍힌 주먹 자국 (한가운데가 원점): 네 마디의 골, 둘레로 들린 흙
  return bake('p3_dent', 96, 72, 48, 36, function (q) { var i, a; function pth(m) { q.beginPath(); q.moveTo(-31 - m, -14); q.quadraticCurveTo(-28, -23 - m, 0, -23 - m); q.quadraticCurveTo(28, -23 - m, 31 + m, -14); q.lineTo(32 + m, 8); for (i = 3; i >= 0; i--) q.quadraticCurveTo(-24 + i * 16, 27 + m * 1.2, -32 + i * 16 - (i ? 0 : m), 8); q.closePath(); } q.fillStyle = 'rgba(20,10,6,.45)'; pth(11); q.fill(); for (i = 0; i < 22; i++) { a = i / 22 * PI * 2; slab(q, cos(a) * 39, 1 + sin(a) * 27, 4 + 3.6 * hs(i, 2), i, ['#22160c', '#8a6a48', '#c09a6c'], i); } q.fillStyle = '#9a7650'; pth(4.4); q.fill(); q.fillStyle = '#4a3220'; pth(1.6); q.fill(); var gr = q.createLinearGradient(0, -22, 0, 22); gr.addColorStop(0, '#140b06'); gr.addColorStop(1, '#402a1a'); q.fillStyle = gr; pth(-1.5); q.fill(); q.strokeStyle = '#0c0603'; q.lineWidth = 2.4; for (i = 1; i < 4; i++) { q.beginPath(); q.moveTo(-32 + i * 16, 12); q.lineTo(-32 + i * 16, -7); q.stroke(); } q.strokeStyle = 'rgba(214,170,120,.5)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(-24, -7); q.lineTo(24, -7); q.stroke(); });
}
var P3L = [[-70, -10, 0.02, 0.54], [68, 14, 0.1, 0.52], [-48, 36, 0.18, 0.5], [58, -32, 0.25, 0.46], [-38, -42, 0.32, 0.44], [14, 50, 0.38, 0.48], [14, -50, 0.45, 0.4], [-96, 18, 0.5, 0.4]];
X.kind('p3_lf_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 고무 팔이 하늘에서 줄줄이 늘어져 둘레를 두드리고, 마지막에 집채만 한 주먹이 한가운데를 찍는다. 자국은 그대로 남는다
  var G = K.G, t = f * p.dur, al = u01((p.dur - t) / 0.9), i, e, u, h, o, px, py, z; if (!G || p.a && p.a.cancel) return; y += 5; u = t - p.fin;
  if (u > 0 || V.calmN) { G.soft(g, x, y, 76, '#1c0e06', 0.6 * al, 0.6); put(g, p3Dent(), x, y, 1.12, 1.12, al); }
  for (i = 0; i < 8; i++) { o = P3L[i]; e = t - o[2] * p.fin / 0.56; if (e < 0.07 && !V.calmN) continue; px = x + o[0]; py = y + o[1]; z = o[3]; put(g, p3Dent(), px, py, z, z, al); if (e < 0.5 && !V.calmN) { h = (e - 0.07) / 0.43; G.ring(g, px, py, 5 + 24 * G.out(h), '#ffe6b0', 1 - h, { w: 3 * (1 - h) + 0.6, sq: 0.6 }); } }
  if (V.calmN) return; function arm(px, py, z, e, T, sd) {      // 팔: 화면 위에서 휘며 내려온다 (고무처럼 늘었다가 튕겨 오른다)
    var d = e < T ? 1 - Math.pow(e / T, 2) : 0, r = u01((e - T - 0.1) / 0.16), yy = py - 200 * d - 260 * r * r, P = [], j, tx = px + (px - x) * 0.25 + (sd % 2 ? 18 : -18), sq = e > T && e < T + 0.1 ? 0.86 : 1.08; for (j = 0; j <= 10; j++) { h = j / 10; P.push([px + (tx - px) * h * h + 9 * sin(h * 5 + e * 30 + sd) * h * z, yy - 84 * z - 240 * h]); } g.fillStyle = '#3a160c'; band(g, P, function () { return 14.5 * z; }); g.fillStyle = '#f0a672'; band(g, P, function () { return 12 * z; }); g.fillStyle = '#ffd8b4'; band(g, P.map(function (p) { return [p[0] - 5 * z, p[1]]; }), function () { return 2.6 * z; }); put(g, p3Fist(), px, yy, z * (2 - sq), z * sq, 1); }
  for (i = 0; i < 8; i++) { o = P3L[i]; e = t - o[2] * p.fin / 0.56; if (e > 0 && e < 0.34) arm(x + o[0], y + o[1], o[3] * 0.92, e, 0.07, i); }
  if (u > -0.12 && u < 0.42) { e = u + 0.12; z = 1.22; h = 1 - u01((u - 0.2) / 0.2); g.save(); g.globalAlpha *= h; arm(x, y + 12, z, Math.min(e, 0.2), 0.12, 2); g.restore(); }
  if (u > 0 && u < 0.7) { e = u / 0.7; for (i = 0; i < 3; i++) { h = u01((u - i * 0.07) / 0.6); if (h > 0 && h < 1) G.ring(g, x, y, 20 + (118 - i * 26) * G.out(h), i % 2 ? '#ffffff' : '#ffc870', (1 - h) * (1 - h), { w: (9 - 2 * i) * (1 - h) + 1, sq: 0.6 }); } G.debris(g, x, y, e, 6, '#a88458', { n: 16, r: 92, h: 78, s: 4.4, dark: '#2a180c' }); for (i = 0; i < 16; i++) { var a = i / 16 * PI * 2; G.streak(g, x + cos(a) * 46, y + sin(a) * 28, x + cos(a) * (60 + 86 * G.out(e)), y + sin(a) * (36 + 54 * G.out(e)), 5 * (1 - e), i % 2 ? '#ffe2a8' : '#ffffff', 1 - e); } }
} });
// ── 탄지로: 물의 용
function p3Drake() {      // 물로 빚은 용의 머리 (목이 원점, 오른쪽을 본다): 거품 갈기, 말린 뿔, 흰 이빨
  return bake('p3_drake', 104, 84, 34, 46, function (q) { var i, k, gr; function hd(m) { q.beginPath(); q.moveTo(-14 - m, -13 - m); q.bezierCurveTo(-2, -26 - m, 16, -25 - m, 28, -17 - m); q.bezierCurveTo(38, -18 - m, 52, -16 - m, 60 + m, -9); q.bezierCurveTo(62 + m, -4, 58, 0, 50, 0); q.lineTo(26, 3); q.quadraticCurveTo(40, 9, 52, 9); q.bezierCurveTo(50, 17 + m, 34, 19 + m, 20, 15 + m); q.bezierCurveTo(6, 17 + m, -6, 16 + m, -14 - m, 13 + m); q.closePath(); } for (k = 0; k < 3; k++) { q.fillStyle = ['#0a2a62', '#4aa8ec', '#ffffff'][k]; for (i = 0; i < 9; i++) { var a = PI * 0.62 + i * 0.235, L = (i % 2 ? 27 : 34) - k * 3.4, bx = -2 + 6 * cos(a), by = -1 + 11 * sin(a); q.beginPath(); q.moveTo(bx + sin(a) * (7 - k * 2), by - cos(a) * (7 - k * 2)); q.quadraticCurveTo(bx + cos(a) * L * 0.6, by + sin(a) * L * 0.5 - 5, bx + cos(a - 0.3) * L, by + sin(a - 0.3) * L); q.quadraticCurveTo(bx + cos(a) * L * 0.5, by + sin(a) * L * 0.5 + 4, bx - sin(a) * (7 - k * 2), by + cos(a) * (7 - k * 2)); q.fill(); } } q.fillStyle = '#0a2a62'; hd(2); q.fill(); gr = q.createLinearGradient(0, -24, 0, 18); gr.addColorStop(0, '#c4ecff'); gr.addColorStop(0.35, '#4ab0f2'); gr.addColorStop(1, '#155ab0'); q.fillStyle = gr; hd(0); q.fill(); q.save(); hd(0); q.clip(); for (i = 0; i < 6; i++) { q.strokeStyle = i % 2 ? '#ffffff' : '#0e4696'; q.globalAlpha = 0.75; q.lineWidth = 1.5; q.beginPath(); q.moveTo(-14, -11 + i * 4.4); q.bezierCurveTo(6, -19 + i * 5, 22, -10 + i * 3, 60, -12 + i * 4); q.stroke(); } q.restore(); q.globalAlpha = 1; q.fillStyle = '#081c40'; q.beginPath(); q.moveTo(24, 3); q.lineTo(54, 0); q.lineTo(52, 9); q.quadraticCurveTo(38, 9, 24, 3); q.fill(); q.fillStyle = '#ffffff'; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(31 + i * 5, 2 - i * 0.3); q.lineTo(33.4 + i * 5, 7 - i * 0.2); q.lineTo(35.4 + i * 5, 1.6 - i * 0.3); q.fill(); } for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#eaf8ff' : '#0a2a62'; q.lineWidth = k ? 3.4 : 6.4; q.lineCap = 'round'; [[10, -20, -8, -38, -24, -34], [18, -21, 10, -40, -4, -42]].forEach(function (h) { q.beginPath(); q.moveTo(h[0], h[1]); q.quadraticCurveTo(h[2], h[3], h[4], h[5]); q.stroke(); }); q.lineWidth = k ? 1.6 : 3.6; q.beginPath(); q.moveTo(56, -8); q.bezierCurveTo(70, -18, 62, -28, 52, -28); q.stroke(); } q.fillStyle = '#081c40'; q.beginPath(); q.moveTo(18, -14); q.lineTo(31, -11); q.lineTo(22, -7); q.fill(); q.fillStyle = '#fff6b0'; q.beginPath(); q.moveTo(21, -12); q.lineTo(28, -10.6); q.lineTo(23, -8.6); q.fill(); q.fillStyle = '#081c40'; q.beginPath(); q.ellipse(55, -9, 1.8, 1.2, 0, 0, PI * 2); q.fill(); });
}
function p3Wave() {      // 물길이 쓸고 간 자국: 안으로 감기는 세 가닥의 물결무늬 (못이 아니라 줄이다)
  return bake('p3_wave', 196, 132, 98, 66, function (q) { var m, i, k; q.scale(1, 0.64); for (m = 0; m < 3; m++) { var P = []; for (i = 0; i <= 40; i++) { var u = i / 40, a = m * 2.094 + u * 3.3, r = 22 + 68 * u; P.push([cos(a) * r, sin(a) * r]); } [['rgba(6,24,58,.6)', 15, 0], ['#1254a4', 11.4, 0], ['#3a9ce6', 8, -1.5], ['#a4dcfa', 2.6, -4], ['#0e4690', 1.1, 3]].forEach(function (c) { q.fillStyle = c[0]; band(q, P.map(function (p, j) { var b = P[Math.min(40, j + 1)], a2 = P[Math.max(0, j - 1)], dx = b[0] - a2[0], dy = b[1] - a2[1], l = sqrt(dx * dx + dy * dy) || 1; return [p[0] + dy / l * c[2], p[1] - dx / l * c[2]]; }), function (u) { return c[1] * Math.pow(sin(PI * Math.min(1, 0.05 + u * 0.93)), 0.7); }); }); for (k = 0; k < 2; k++) for (i = 3; i < 39; i++) { u = i / 40; var w = 11 * Math.pow(sin(PI * u), 0.7); var n = P[i], l = sqrt(n[0] * n[0] + n[1] * n[1]); q.fillStyle = k ? '#ffffff' : '#7cc8f2'; q.beginPath(); q.arc(n[0] * (1 + w / l) + 2 * hs(i, m), n[1] * (1 + w / l), (1.5 + 3.2 * hs(i, m + 3)) * (k ? 0.72 : 1.1), 0, PI * 2); q.fill(); } } });
}
X.kind('p3_tn_drake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 물줄기가 용이 되어 적을 휘감고 하늘로 솟았다가, 머리를 숙여 포효하고 물보라로 흩어진다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G.out(u01(t / 0.6)), o = V.calmN ? 0 : u01((t - 1.25) / 0.5), n = 46, P = [], i, e, j, s = p.s, N, w; if (!G || p.a.cancel) return; y += 4; G.soft(g, x, y, 84, '#06183a', 0.5 * al, 0.6); e = V.calmN ? 1 : G.out(u01((t - 0.1) / 0.5)); g.save(); g.translate(x, y); g.scale(s * e, e); put(g, p3Wave(), 0, 0, 1, 1, al); g.restore();
  function at(u) { var a = -0.6 + u * 9.2, r = 58 - 22 * u, yy = -2 - 88 * Math.pow(u, 1.5); return [x + s * (cos(a) * r + 20 * Math.pow(u, 5)), y + yy + sin(a) * r * 0.4 * (1 - 0.5 * u) + 1.6 * sin(tm * 7 + u * 12)]; }
  if (o < 1 && !V.calmN || V.calmN && al > 0) { N = Math.max(3, Math.round(n * k)); for (i = 0; i <= N; i++) P.push(at(i / n)); w = function (u) { return 11.5 * Math.min(1, 0.12 + u * 3) * (1 - 0.25 * u); }; G.glow(g, x, y - 50, 104, '#3aa4ff', 0.7 * (1 - o)); g.save(); g.globalAlpha *= (1 - o) * (V.calmN ? al : 1);
    for (j = 0; j < N; j += 1) { var Q = P.slice(j, j + 3); if (Q.length < 2) break; var u0 = j / N, W = w(u0); [['#0a2a62', 2.2, 0], ['#1c6cc4', 0, 0], ['#5abef6', -3.6, -2.4], ['#e6f8ff', -8.4, -5]].forEach(function (c) { var v = W + c[1]; if (v > 0.5) { g.fillStyle = c[0]; band(g, Q.map(function (p) { return [p[0], p[1] + c[2] * W / 11]; }), function () { return v; }); } }); if (j % 2 === 0) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(P[j][0] + 2 * sin(j), P[j][1] - W - 0.6, 2.2 + 1.6 * hs(j, 2), 0, PI * 2); g.fill(); } }
    e = P[N]; i = P[N - 2]; g.translate(e[0], e[1]); var an = atan2(e[1] - i[1], e[0] - i[0]), dir = k < 0.98 ? (cos(an) < 0 ? -1 : 1) : s; g.scale(dir, 1); g.rotate(k < 0.98 ? atan2(sin(an), abs(cos(an))) * 0.7 : 0.16 + 0.05 * sin(tm * 5)); put(g, p3Drake(), 0, 0, 0.86, 0.86, 1); g.restore(); }
  if (V.calmN) return; for (i = 0; i < (V.lite ? 12 : 30); i++) { e = o > 0 ? u01((t - 1.25) / (0.6 + 0.5 * hs(i, 3))) : ((t * 1.3 + hs(i, 1)) % 1); var b = at(hs(i, 2) * k), vx = (hs(i, 4) - 0.5) * (o > 0 ? 130 : 40), px = b[0] + vx * e, py = b[1] + (o > 0 ? -50 * e + 150 * e * e : 44 * e * e); if (e >= 1 || py > y + 26) continue; g.globalAlpha = al * (1 - e * e); g.fillStyle = i % 3 ? '#d8f2ff' : '#5ab8f4'; g.beginPath(); g.ellipse(px, py, 1.3 + 1.8 * hs(i, 5), 1.8 + 2.6 * hs(i, 6), vx * 0.01, 0, PI * 2); g.fill(); } g.globalAlpha = 1;
  e = u01(t / 0.55); if (e < 1) { G.ring(g, x, y, 14 + 96 * G.out(e), '#dff4ff', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.6 }); G.splash(g, x, y, 78, e, 3, '#eaf8ff', 1); }
} });
// ── 나루토: 땅을 파고드는 큰 푸른 구슬과 소용돌이 골
function p3Screw() {      // 구슬이 갈아 낸 소용돌이 골 (한가운데가 원점): 가운데로 갈수록 깊어지는 네 가닥의 골과 밀려 올라온 흙
  return bake('p3_screw', 208, 140, 104, 70, function (q) { var m, i, k, r, a; q.scale(1, 0.64); var gr = q.createRadialGradient(0, 0, 6, 0, 0, 96); gr.addColorStop(0, 'rgba(16,10,8,.95)'); gr.addColorStop(0.5, 'rgba(46,30,20,.7)'); gr.addColorStop(1, 'rgba(46,30,20,0)'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 96, 0, PI * 2); q.fill(); [[5, '#3a2818', 11], [0, '#b48c5e', 9], [-2.6, '#7a5a3c', 7], [0, '#1a100a', 5.2], [1.6, '#0a0604', 3]].forEach(function (c) { q.fillStyle = c[1]; for (m = 0; m < 5; m++) { var P = []; for (i = 0; i <= 34; i++) { var u = i / 34; a = m * PI * 0.4 + 3.9 * (1 - u); r = 10 + 80 * u + c[0]; P.push([cos(a) * r, sin(a) * r]); } band(q, P, function (u) { return c[2] * Math.pow(sin(PI * Math.min(1, 0.14 + u * 0.84)), 0.8) * (0.55 + 0.6 * u); }); } }); q.fillStyle = '#060302'; q.beginPath(); q.arc(0, 0, 17, 0, PI * 2); q.fill(); for (i = 0; i < 34; i++) { a = i / 34 * PI * 2; r = 78 + 17 * hs(i, 2); slab(q, cos(a) * r, sin(a) * r, 4 + 5 * hs(i, 3), i, ['#1c120a', '#86663f', '#c49a68'], i); } });
}
function p3Orb() {      // 회오리치는 푸른 구슬 (반지름 50)
  return bake('p3_orb', 124, 124, 62, 62, function (q) { var i, k, gr; q.shadowColor = '#3a9aff'; q.shadowBlur = 12; gr = q.createRadialGradient(-10, -14, 2, 0, 0, 50); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.16, '#c8ecff'); gr.addColorStop(0.5, '#3a96f6'); gr.addColorStop(0.88, '#0c3cb0'); gr.addColorStop(1, '#4aa4ff'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 50, 0, PI * 2); q.fill(); q.shadowBlur = 0; q.save(); q.beginPath(); q.arc(0, 0, 49, 0, PI * 2); q.clip(); for (k = 0; k < 2; k++) for (i = 0; i < 16; i++) { var P = [], j; for (j = 0; j <= 14; j++) { var u = j / 14, a = i * 0.393 + u * 2.5, r = 5 + 46 * u; P.push([cos(a) * r, sin(a) * r]); } q.fillStyle = k ? '#ffffff' : '#0c3ca8'; q.globalAlpha = k ? 0.75 : 0.4; band(q, P.map(function (p) { return [p[0] + (k ? 0 : 1.6), p[1] + (k ? 0 : 1.6)]; }), function (u) { return (i % 2 ? 1.1 : 2.2) * sin(PI * Math.min(1, 0.1 + u * 0.9)); }); } q.restore(); });
}
X.kind('p3_nr_drill', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), D = 1.15, k = V.calmN ? 1 : G.back(u01(t / 0.2)), o = V.calmN ? 1 : u01((t - D) / 0.25), e, i, a, r, R = 50 * k * (1 + 0.5 * o), cy; if (!G || p.a.cancel) return; y += 7; e = V.calmN ? 1 : G.out(u01((t - 0.06) / 0.8)); G.soft(g, x, y, 92, '#0c0806', 0.55 * al, 0.62); g.save(); g.translate(x, y); g.scale(e, e); put(g, p3Screw(), 0, 0, 1, 1, al); g.restore(); if (V.calmN) return;
  a = 1 - u01((t - D + 0.1) / 0.8); if (a > 0) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 5; i++) { var Q = [], m; for (m = 0; m <= 12; m++) { r = i * PI * 0.4 + 3.9 * (1 - m / 12); Q.push([x + cos(r) * (14 + 76 * m / 12) * e, y + sin(r) * (14 + 76 * m / 12) * 0.64 * e]); } g.globalAlpha = a * (0.7 + 0.3 * sin(tm * 13 + i)); g.fillStyle = '#2a8aff'; band(g, Q, function (v) { return 5 * sin(PI * Math.min(1, 0.1 + v * 0.88)); }); g.fillStyle = '#d8f4ff'; band(g, Q, function (v) { return 1.7 * sin(PI * Math.min(1, 0.1 + v * 0.88)); }); } g.restore(); }
  if (o < 1) { cy = y - 30 + 16 * u01(t / D); G.glow(g, x, cy, 120, '#3a9aff', 0.9 * (1 - o)); g.save(); g.beginPath(); g.rect(x - 130, cy - 130, 260, y + 8 - cy + 130); g.ellipse(x, y + 8, 46, 15, 0, 0, PI); g.clip(); g.translate(x, cy); g.rotate(-tm * 14); put(g, p3Orb(), 0, 0, R / 50, R / 50, 0.95 * (1 - o)); g.restore(); g.save(); g.translate(x, cy); g.rotate(tm * 19); put(g, p3Orb(), 0, 0, R / 50 * 0.8, R / 50 * 0.8, 0.13 * (1 - o), 1); g.restore(); g.save(); g.globalAlpha *= 1 - o; g.strokeStyle = '#0a2a80'; g.lineWidth = 3; g.beginPath(); g.arc(x, cy, Math.max(0.1, R), PI * 0.82, PI * 2.18); g.stroke(); g.strokeStyle = '#eaf8ff'; g.lineWidth = 3.4; g.beginPath(); g.arc(x, cy, Math.max(0.1, R - 5), PI * 1.1, PI * 1.45); g.stroke(); g.restore();
    for (i = 0; i < 4; i++) { r = tm * (7 - i) + i * 1.7; g.save(); g.translate(x, cy); g.rotate([0.5, -0.5, 1.2, 0][i]); g.strokeStyle = i % 2 ? '#ffffff' : '#9ad8ff'; g.globalAlpha = 0.9 * (1 - o); g.lineWidth = 2.6; g.beginPath(); g.ellipse(0, 0, R * 1.2, R * (0.3 + 0.07 * i), 0, r, r + 3.6); g.stroke(); g.restore(); } }
  for (i = 0; i < (V.lite ? 10 : 24); i++) { r = (t * 1.5 + hs(i, 1)) % 1; if (t > D + 0.2 && r < (t - D) * 1.5 % 1) continue; if (t > D + 0.7) break; a = hs(i, 2) * 6.3 - tm * 4 + r * 3; var d = 44 + 56 * r, z = 2 + 3.4 * hs(i, 4); g.globalAlpha = 1 - r * r; g.fillStyle = i % 3 ? '#8a683f' : '#3a2616'; g.beginPath(); g.ellipse(x + cos(a) * d, y + sin(a) * d * 0.6 - 62 * sin(PI * r) * (0.4 + hs(i, 5)), z, z * 0.8, a, 0, PI * 2); g.fill(); } g.globalAlpha = 1;      // 돌면서 튀어 오르는 흙
  if (o > 0 && t < D + 0.7) { e = u01((t - D) / 0.65); for (i = 0; i < 2; i++) G.ring(g, x, y, 24 + (112 - 36 * i) * G.out(e), i ? '#ffffff' : '#6ac0ff', (1 - e) * (1 - e), { w: 9 * (1 - e) + 1, sq: 0.6 }); }
} });
// ── 관우: 청룡이 감긴 언월도
function p3Glaive() {      // 언월도 (자루 끝이 원점, 날이 위): 넓은 초승달 날, 용머리 쇠, 붉은 술
  return bake('p3_glaive', 76, 186, 30, 180, function (q) { var i, gr; q.fillStyle = '#1c0a06'; q.fillRect(-4, -122, 8, 124); gr = q.createLinearGradient(-3, 0, 3, 0); gr.addColorStop(0, '#d85a34'); gr.addColorStop(0.5, '#a82c1c'); gr.addColorStop(1, '#5a120c'); q.fillStyle = gr; q.fillRect(-2.6, -121, 5.2, 122); q.fillStyle = '#f0c050'; [-12, -62, -108].forEach(function (Y) { q.fillRect(-4.2, Y, 8.4, 5); }); function bl(m) { q.beginPath(); q.moveTo(-6 - m, -116); q.bezierCurveTo(-9 - m, -136, -8 - m, -150, 2, -177 - m); q.bezierCurveTo(28 + m, -168, 42 + m, -138, 24 + m, -114 + m); q.lineTo(20, -124); q.lineTo(14, -117 + m); q.closePath(); } q.shadowColor = '#4affb0'; q.shadowBlur = 11; q.fillStyle = '#0a2c20'; bl(2); q.fill(); q.shadowBlur = 0; gr = q.createLinearGradient(-6, 0, 34, 0); gr.addColorStop(0, '#2a8a66'); gr.addColorStop(0.45, '#9af0cc'); gr.addColorStop(0.7, '#effff8'); gr.addColorStop(1, '#5ac8a0'); q.fillStyle = gr; bl(0); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(3, -174); q.bezierCurveTo(27, -165, 38, -138, 23, -117); q.stroke(); q.strokeStyle = '#167a58'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(2, -164); q.bezierCurveTo(16, -156, 23, -140, 13, -124); q.stroke(); q.fillStyle = '#5a3206'; q.beginPath(); q.ellipse(0, -114, 10, 7, 0, 0, PI * 2); q.fill(); q.fillStyle = '#f0b83c'; q.beginPath(); q.ellipse(0, -115, 8.4, 5.4, 0, 0, PI * 2); q.fill(); for (i = 0; i < 7; i++) { q.strokeStyle = i % 2 ? '#e8402c' : '#8a140c'; q.lineWidth = 2; q.beginPath(); q.moveTo(-5, -110); q.quadraticCurveTo(-12 - i, -102, -9 - i * 1.6 + 3 * hs(i, 2), -88 + 3 * i); q.stroke(); } });
}
function p3Long() {      // 청룡의 머리 (목이 원점, 오른쪽을 본다)
  return bake('p3_long', 84, 68, 28, 40, function (q) { var i, k, gr; for (k = 0; k < 2; k++) { q.fillStyle = k ? '#ffcf5a' : '#4a2606'; for (i = 0; i < 7; i++) { var a = PI * 0.66 + i * 0.27, L = (i % 2 ? 20 : 26) - k * 3; q.beginPath(); q.moveTo(sin(a) * (6 - k * 2), -cos(a) * (6 - k * 2) - 2); q.lineTo(cos(a) * L, sin(a) * L - 2); q.lineTo(-sin(a) * (6 - k * 2), cos(a) * (6 - k * 2) - 2); q.fill(); } } function hd(m) { q.beginPath(); q.moveTo(-10 - m, -10 - m); q.bezierCurveTo(0, -19 - m, 12, -18 - m, 20, -11 - m); q.bezierCurveTo(28, -13 - m, 38, -12 - m, 44 + m, -6); q.quadraticCurveTo(45 + m, 0, 36, 1); q.lineTo(18, 2); q.lineTo(37, 7); q.bezierCurveTo(34, 13 + m, 22, 14 + m, 12, 11 + m); q.quadraticCurveTo(0, 13 + m, -10 - m, 10 + m); q.closePath(); } q.fillStyle = '#062c1e'; hd(1.8); q.fill(); gr = q.createLinearGradient(0, -18, 0, 13); gr.addColorStop(0, '#aef8cc'); gr.addColorStop(0.4, '#34b878'); gr.addColorStop(1, '#0e5a3c'); q.fillStyle = gr; hd(0); q.fill(); q.fillStyle = '#8a1a1a'; q.beginPath(); q.moveTo(17, 2); q.lineTo(38, 1); q.lineTo(37, 7); q.fill(); q.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(23 + i * 4, 1.4); q.lineTo(25 + i * 4, 6); q.lineTo(26.6 + i * 4, 1.2); q.fill(); } q.lineCap = 'round'; for (k = 0; k < 2; k++) { q.strokeStyle = k ? '#ffe08a' : '#4a2606'; q.lineWidth = k ? 2.4 : 4.6; q.beginPath(); q.moveTo(6, -15); q.quadraticCurveTo(-4, -28, -15, -26); q.moveTo(-1, -23); q.lineTo(-4, -31); q.stroke(); q.lineWidth = k ? 1.2 : 2.6; q.beginPath(); q.moveTo(41, -6); q.bezierCurveTo(54, -14, 46, -24, 38, -20); q.stroke(); } q.fillStyle = '#062c1e'; q.beginPath(); q.moveTo(12, -10); q.lineTo(22, -7.4); q.lineTo(15, -4); q.fill(); q.fillStyle = '#ffee7a'; q.beginPath(); q.moveTo(14, -8.6); q.lineTo(19.6, -7); q.lineTo(15.6, -5.2); q.fill(); });
}
function p3Cleave() {      // 언월도가 지나간 길: 비늘처럼 들린 땅과 초록빛이 도는 골
  return bake('p3_cleave', 128, 62, 14, 31, function (q) { var i, P = [], s; for (i = 0; i <= 20; i++) P.push([i * 5, 3 * sin(i * 0.9)]); q.fillStyle = 'rgba(8,20,14,.5)'; band(q, P, function (u) { return 20 * Math.pow(sin(PI * (0.08 + 0.88 * u)), 0.5); }); for (i = 0; i < 17; i++) for (s = -1; s <= 1; s += 2) { q.save(); q.translate(4 + i * 5.8, s * (8 + 4 * hs(i, 3))); q.rotate(s * 0.9); [['#16120c', 1.5], ['#6a5a42', 0], ['#a8926c', -2]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); q.moveTo(-5 - c[1], -4 - c[1]); q.quadraticCurveTo(7 + c[1], -5 - c[1], 11 + c[1] * 2, 0); q.quadraticCurveTo(7 + c[1], 5 + c[1], -5 - c[1], 4 + c[1]); q.fill(); }); q.restore(); } q.fillStyle = '#04120c'; band(q, P, function (u) { return 7.4 * Math.pow(sin(PI * (0.06 + 0.9 * u)), 0.6); }); q.fillStyle = '#2ad08a'; band(q, P, function (u) { return 3 * sin(PI * (0.05 + 0.9 * u)); }); q.fillStyle = '#dcfff0'; band(q, P, function (u) { return 1 * sin(PI * (0.05 + 0.9 * u)); }); });
}
X.kind('p3_gy_drake', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 언월도가 줄을 가르며 날아가 길 끝에 우뚝 꽂히고, 청룡이 땅에서 자루를 타고 감아 올라 날 위에서 머리를 든다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), ca = cos(p.a), sa = sin(p.a), F = 0.2, k = V.calmN ? 1 : u01(t / F), ex = x + ca * (p.len + 15), ey = y + sa * (p.len + 15), u = t - F, i, j, e, s = ca < -0.05 ? -1 : 1, z = 0.78, n = 40, P = [], up, W, q; if (!G) return; y += 5; ey += 3;
  gnd(g, x + ca * 10, y + sa * 10, p.a, 0.84, function () { g.beginPath(); g.rect(-16, -34, 16 + (p.len + 26) * k, 68); g.clip(); put(g, p3Cleave(), 0, 0, (p.len + 8) / 100, 1, al); put(g, p3Cleave(), 0, 0, (p.len + 8) / 100, 1, al * 0.5 * (1 - u01((t - 0.6) / 1.5)), 1); });
  if (u < 0) { e = k * k; g.save(); g.translate(x + ca * (p.len * e - 20), y - 10 + sa * (p.len * e - 20)); g.rotate(p.a + PI / 2); put(g, p3Glaive(), 0, 40, s * z, z, 1); g.restore(); for (i = -2; i <= 2; i++) G.streak(g, x - sa * i * 7, y - 10 + ca * i * 7, x + ca * (p.len + 30) * e - sa * i * 7, y - 10 + sa * (p.len + 30) * e + ca * i * 7, 6 - abs(i) * 1.5, i % 2 ? '#3ae09a' : '#eafff6', 0.8); return; }
  G.soft(g, ex, ey, 42, '#04120c', 0.7 * al, 0.45); G.glow(g, ex, ey - 72, 104, '#3ae09a', 0.6 * al * u01(u * 5)); up = V.calmN ? 1 : G.io(u01((u - 0.08) / 0.62)); q = V.calmN ? 0 : u < 0.4 ? 0.07 * sin(u * 44) * (1 - u / 0.4) : 0;
  function at(v) { var a = v * PI * 2 * 2.6 + 0.6, r = 25 - 7 * v; return [ex + s * (cos(a) * r + (v > 0.86 ? (v - 0.86) * 90 : 0)), ey + 2 - 128 * z * v + sin(a) * r * 0.3 + sin(tm * 3 + v * 9), sin(a)]; }
  for (i = 0; i <= n * up; i++) P.push(at(i / n)); function body(front) { for (j = 0; j < P.length - 1; j++) { if (P[j][2] > 0 !== front) continue; var v = j / n; W = 8.6 * Math.min(1, 0.15 + v * 4) * (1 - 0.12 * v); var Q = P.slice(j, j + 3); [['#062c1e', 1.8, 0], ['#1e9460', 0, 0], ['#6ae8a4', -3.4, -2.2]].forEach(function (c) { g.fillStyle = c[0]; band(g, Q.map(function (o) { return [o[0], o[1] + c[2]]; }), function () { return W + c[1]; }); }); g.fillStyle = '#ffd468'; g.beginPath(); g.moveTo(P[j][0] - 3, P[j][1] - W); g.lineTo(P[j][0] + 1, P[j][1] - W - 6); g.lineTo(P[j][0] + 4, P[j][1] - W); g.fill(); if (j % 2) { g.fillStyle = 'rgba(250,240,190,.85)'; g.fillRect(P[j][0] - 2.4, P[j][1] + W * 0.35, 5, 2); } } }
  g.save(); g.globalAlpha *= al; body(false); g.save(); g.translate(ex, ey); g.rotate(q); put(g, p3Glaive(), 0, 3, s * z, z, 1); g.restore(); body(true); if (P.length > 3) { e = P[P.length - 1]; i = P[P.length - 3]; j = atan2(e[1] - i[1], e[0] - i[0]); W = up > 0.99 ? s : cos(j) < 0 ? -1 : 1; g.translate(e[0], e[1]); g.scale(W, 1); g.rotate(up > 0.99 ? -0.12 + 0.05 * sin(tm * 2.6) : atan2(sin(j), abs(cos(j))) * 0.6); put(g, p3Long(), 0, 0, 0.86, 0.86, 1); } g.restore();
  if (V.calmN) return; if (u < 0.6) { e = u / 0.6; G.ring(g, ex, ey, 12 + 84 * G.out(e), '#bfffe0', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.55 }); G.debris(g, ex, ey, e, 8, '#7a6a4c', { n: 12, r: 58, h: 52, s: 3.6 }); } if (!V.lite) G.embers(g, ex, ey - 20, 110, 130, tm, 9, '#7affc0', 14, al);
} });
})();
// ═════════ 나머지 주인공급의 기본기 끝내기: 고죠 · 곤 · 키르아(1) 성진우(a) ═════════
//   서 있는 큰 그림은 sk2_3a 의 w3_prop 이 세운다 (K.w3.P 에 그림을 올려 둔다). 땅의 자국은 p3_trace 하나가 그린다 (bk = 식은 그림, hot = 단 빛).
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, sqrt = Math.sqrt, atan2 = Math.atan2, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P, TR = K.w3.TR = K.w3.TR || {};
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function ribbon(g, Q, w) { var L = [], R = [], n = Q.length - 1, i, a, b, dx, dy, l, v; for (i = 0; i <= n; i++) { a = Q[i ? i - 1 : 0]; b = Q[i < n ? i + 1 : n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = sqrt(dx * dx + dy * dy) || 1; v = w(i / n, i); L.push([Q[i][0] - dy / l * v, Q[i][1] + dx / l * v]); R.push([Q[i][0] + dy / l * v, Q[i][1] - dx / l * v]); } g.beginPath(); L.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill(); }
function clod(q, x, y, s, c, sd) { var i, V = []; for (i = 0; i < 5; i++) { var a = i * 1.257 + hs(sd, i); V.push([cos(a) * s * (0.8 + 0.4 * hs(sd, i + 5)), sin(a) * s * 0.66 * (0.8 + 0.4 * hs(sd, i + 9))]); } [[3, c[0], 1.14], [0, c[1], 1], [-1.6, c[2], 0.7]].forEach(function (L) { q.fillStyle = L[1]; q.beginPath(); V.forEach(function (v, j) { q[j ? 'lineTo' : 'moveTo'](x + v[0] * L[2], y + L[0] + v[1] * L[2]); }); q.fill(); }); }
X.kind('p3_trace', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 남는 자국: key 의 그림을 겨눈 쪽(a)으로 눕히고, 빛(hot)은 천천히 식는다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, k = V.calmN ? 1 : G.out(u01(t / (p.open || 0.22))), al = u01((p.dur - t) / 0.9), h = 1 - u01((t - 0.6) / (p.cool || 1.9)), T = TR[p.key], i, sq = p.a == null ? 1 : 0.84; if (!G || !T || p.track && (p.track.cancel || p.track.cut)) return; y += 5; G.soft(g, x + (p.a == null ? 0 : cos(p.a) * 46), y + (p.a == null ? 0 : sin(p.a) * 46), p.sr || 74, '#080a10', 0.5 * al, 0.6);
  g.save(); g.translate(x, y); if (p.a != null) { g.scale(1, sq); g.rotate(atan2(sin(p.a) / sq, cos(p.a))); g.beginPath(); g.rect(-40, -70, 40 + 260 * k, 140); g.clip(); } else g.scale(k, k); put(g, T(0), 0, 0, (p.zx || 1), p.z || 1, al); if (T.hot && (t > 0.03 || V.calmN)) put(g, T(1), 0, 0, (p.zx || 1), p.z || 1, al * ((p.keep || 0.1) + (1 - (p.keep || 0.1)) * h) * (0.88 + 0.12 * sin(tm * 11)), 1); g.restore();
  if (p.em && !V.lite && !V.calmN) G.embers(g, x, y, 150, 110, tm, 11, p.em, 12, al); i = u01(t / 0.55); if (i < 1 && !V.calmN && p.rc) { G.ring(g, x, y, 14 + 96 * G.out(i), p.rc, (1 - i) * (1 - i), { w: 8 * (1 - i) + 1, sq: 0.58 }); G.debris(g, x, y, i, 5, p.dc || '#7a6a54', { n: 13, r: 82, h: 64, s: 3.8 }); }
} });
// ── 고죠: 허공에 뚫린 둥근 구멍과 매끈하게 지워진 길
P.p3_void = function () { return bake('p3_void', 150, 150, 75, 75, function (q) { var i, a; q.shadowColor = '#a04aff'; q.shadowBlur = 14; q.fillStyle = '#c88aff'; q.beginPath(); q.arc(0, 0, 60, 0, 7); q.fill(); q.shadowBlur = 0; q.fillStyle = rg(q, 0, 0, 4, 58, [0, '#04020c', 0.55, '#12082e', 0.82, '#3a1a7a', 1, '#8a4af0']); q.beginPath(); q.arc(0, 0, 58, 0, 7); q.fill(); q.save(); q.beginPath(); q.arc(0, 0, 57, 0, 7); q.clip(); for (i = 0; i < 9; i++) { var Q = [], j; for (j = 0; j <= 16; j++) { a = i * 0.698 + j / 16 * 2.3; var r = 9 + 52 * j / 16; Q.push([cos(a) * r, sin(a) * r]); } q.fillStyle = ['rgba(120,80,255,.5)', 'rgba(230,110,255,.45)', 'rgba(90,150,255,.45)'][i % 3]; ribbon(q, Q, function (u) { return 4.6 * sin(PI * Math.min(1, 0.06 + u * 0.9)); }); } for (i = 0; i < 90; i++) { a = hs(i, 1) * 6.283; r = 55 * sqrt(hs(i, 2)); q.fillStyle = i % 4 ? '#ffffff' : '#ffc8ff'; q.globalAlpha = 0.4 + 0.6 * hs(i, 3); q.beginPath(); q.arc(cos(a) * r, sin(a) * r, 0.4 + 1.1 * hs(i, 4) * hs(i, 5), 0, 7); q.fill(); } q.restore(); q.globalAlpha = 1; q.fillStyle = '#000006'; q.beginPath(); q.arc(0, 0, 13, 0, 7); q.fill(); for (i = 0; i < 3; i++) { q.strokeStyle = ['#ffffff', '#e0b0ff', '#7ab0ff'][i]; q.lineWidth = [2.8, 1.6, 1.4][i]; q.beginPath(); q.arc(0, 0, 60 + i * 4, i * 2, i * 2 + 2.6); q.stroke(); q.beginPath(); q.arc(0, 0, 60 + i * 4, i * 2 + 3.4, i * 2 + 5); q.stroke(); } }); };
TR.p3_wipe = function (h) { return bake('p3_wipe' + h, 232, 84, 24, 42, function (q) { var i, Q = []; for (i = 0; i <= 20; i++) Q.push([i * 9.6, 0]); function w(k) { return function (u) { return k * Math.min(1, sqrt(u * 7 + 0.05)) * (u > 0.93 ? sqrt((1 - u) / 0.07 + 0.001) : 1); }; } if (!h) { q.fillStyle = '#1a1030'; ribbon(q, Q, w(27)); q.fillStyle = '#6a5a8a'; ribbon(q, Q, w(25)); q.fillStyle = '#3a2c5c'; ribbon(q, Q, w(22.5)); q.fillStyle = lg(q, 0, -21, 0, 21, [0, '#08041a', 0.55, '#1c1038', 1, '#4a3478']); ribbon(q, Q, w(20)); for (i = 0; i < 7; i++) { q.strokeStyle = i % 2 ? 'rgba(160,120,230,.4)' : 'rgba(10,4,24,.6)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(4, -14 + i * 4.7); q.lineTo(186, -14 + i * 4.7); q.stroke(); } } else { q.globalCompositeOperation = 'lighter'; [[27, '#7a2aff', 0.22], [24, '#b070ff', 0.28], [12, '#6a4aff', 0.35], [4, '#ffffff', 0.5]].forEach(function (c) { q.globalAlpha = c[2]; q.fillStyle = c[1]; ribbon(q, Q, w(c[0])); }); q.globalAlpha = 1; q.strokeStyle = '#f0d8ff'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(8, -23); q.lineTo(182, -23); q.moveTo(8, 23); q.lineTo(182, 23); q.stroke(); } }); }; TR.p3_wipe.hot = 1;
X.kind('p3_me_ball', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 보랏빛 공이 길을 굴러 지우며 지나가고, 지워진 길 위에 부스러기가 떠서 돈다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, k = G ? Math.pow(u01(t / 0.5), 1.4) : 0, ca = cos(p.a), sa = sin(p.a), i, e, al = u01((p.dur - t) / 0.8), d = p.len * k, im = P.p3_void(); if (!G || p.c && p.c.meCut || V.calmN) return; if (t < 0.62) { e = 1 - u01((t - 0.46) / 0.16); G.glow(g, x + ca * d, y - 16 + sa * d, 92, '#a050ff', e); g.save(); g.translate(x + ca * d, y - 16 + sa * d); g.rotate(tm * 12); put(g, im, 0, 0, 0.66, 0.66, e); g.restore(); for (i = -2; i <= 2; i++) G.streak(g, x - sa * i * 9, y - 14 + ca * i * 9, x + ca * d - sa * i * 9, y - 14 + sa * d + ca * i * 9, 7 - abs(i) * 2, i % 2 ? '#c890ff' : '#ffffff', 0.7 * e); }
  for (i = 0; i < (V.lite ? 7 : 18); i++) { var u = hs(i, 1) * p.len; if (u > d) continue; e = Math.min(1, (t - 0.1) * 2); var px = x + ca * u - sa * (hs(i, 2) - 0.5) * 54, py = y + sa * u + ca * (hs(i, 2) - 0.5) * 44 - e * (14 + 46 * hs(i, 3)) - 4 * sin(tm * 2 + i), s = (2.6 + 4.4 * hs(i, 4)) * al; g.save(); g.translate(px, py); g.rotate(tm * (hs(i, 5) - 0.5) * 3 + i); g.globalAlpha = al; g.fillStyle = '#1c1030'; g.fillRect(-s - 0.8, -s * 0.8 - 0.8, s * 2 + 1.6, s * 1.6 + 1.6); g.fillStyle = i % 2 ? '#8a70c0' : '#b89af0'; g.fillRect(-s, -s * 0.8, s * 2, s * 1.6); g.fillStyle = '#e8d4ff'; g.fillRect(-s, -s * 0.8, s * 2, s * 0.5); g.restore(); }
} });
// ── 곤: 땅이 부챗살로 뒤집혀 서고, 그 사이에 낚싯대가 꽂힌다
P.p3_heave = function () { return bake('p3_heave', 210, 136, 105, 126, function (q) { var i, n = 11, L = []; for (i = 0; i < n; i++) L.push([i, abs(i - 5)]); L.sort(function (a, b) { return a[1] - b[1]; }); L.forEach(function (o) { i = o[0]; var a = -PI / 2 + (i - 5) * 0.235, H = (112 - o[1] * 8) * (0.86 + 0.24 * hs(i, 2)), w = 12 + 5 * hs(i, 3), bx = (i - 5) * 11; q.save(); q.translate(bx, 2); q.rotate(a + PI / 2); q.fillStyle = '#1c1208'; poly(q, [-w - 2, 4, -w * 0.9 - 2, -H * 0.55, -w * 0.3, -H - 3, w * 0.6, -H * 0.9, w + 2, -H * 0.5, w + 2, 4]); q.fill(); q.fillStyle = lg(q, -w, 0, w, 0, [0, '#d8b078', 0.45, '#a07a4a', 1, '#553a20']); poly(q, [-w, 3, -w * 0.9, -H * 0.55, -w * 0.3, -H, w * 0.5, -H * 0.88, w, -H * 0.5, w, 3]); q.fill(); q.fillStyle = '#6ab04a'; poly(q, [-w * 0.72, -H * 0.72, -w * 0.3, -H, w * 0.5, -H * 0.88, w * 0.3, -H * 0.76, 0, -H * 0.84]); q.fill(); q.strokeStyle = 'rgba(40,22,8,.65)'; q.lineWidth = 1.5; for (var j = 0; j < 4; j++) { q.beginPath(); q.moveTo(-w * 0.9, -H * (0.12 + j * 0.15)); q.lineTo(w * (hs(i, j) - 0.2), -H * (0.17 + j * 0.15)); q.lineTo(w * 0.9, -H * (0.1 + j * 0.15)); q.stroke(); } q.restore(); }); q.globalCompositeOperation = 'lighter'; for (i = 0; i < n - 1; i++) { q.strokeStyle = '#ff9a1a'; q.globalAlpha = 0.4; q.lineWidth = 1.7; q.beginPath(); q.moveTo((i - 4.5) * 11, 0); q.lineTo((i - 4.5) * 24, -46 - 16 * hs(i, 4)); q.stroke(); } q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; for (i = 0; i < 15; i++) clod(q, -94 + i * 13.4, 1 + 5 * hs(i, 6), 7 + 5 * hs(i, 7), ['#1c1208', '#86623a', '#c49a62'], i); }); };
P.p3_rod = function () { return bake('p3_rod', 96, 150, 22, 144, function (q) { var k; q.lineCap = 'round'; for (k = 0; k < 3; k++) { q.strokeStyle = ['#2a1206', '#c8702a', '#ffd088'][k]; for (var i = 0; i < 9; i++) { q.lineWidth = [7.4, 4.8, 1.3][k] * (1 - i * 0.085); q.beginPath(); q.moveTo(i * i * 0.55 - (k === 2 ? 1 : 0), -i * 14); q.lineTo((i + 1) * (i + 1) * 0.55 - (k === 2 ? 1 : 0), -(i + 1) * 14); q.stroke(); } } q.fillStyle = '#2a1206'; q.beginPath(); q.arc(6, -24, 9, 0, 7); q.fill(); q.fillStyle = '#e8ecf0'; q.beginPath(); q.arc(6, -24, 7, 0, 7); q.fill(); q.fillStyle = '#4a8a3a'; q.beginPath(); q.arc(6, -24, 3, 0, 7); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.beginPath(); q.moveTo(44, -126); q.quadraticCurveTo(62, -90, 58, -52); q.stroke(); q.fillStyle = '#2a0606'; q.beginPath(); q.arc(58, -46, 7, 0, 7); q.fill(); q.fillStyle = '#f04a3a'; q.beginPath(); q.arc(58, -46, 5.6, PI, 0); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(58, -46, 5.6, 0, PI); q.fill(); }); };
TR.p3_burst = function (h) { return bake('p3_burst' + h, 200, 134, 100, 67, function (q) { q.scale(1, 0.64); var i, j, n = 15; if (!h) { q.fillStyle = rg(q, 0, 0, 4, 94, [0, '#1a0e04', 0.45, 'rgba(50,30,12,.85)', 1, 'rgba(50,30,12,0)']); q.beginPath(); q.arc(0, 0, 94, 0, 7); q.fill(); } for (i = 0; i < n; i++) { var a = i / n * 6.283 + 0.24 * hs(i, 1), R = 62 + 34 * hs(i, 2), Q = []; for (j = 0; j <= 7; j++) Q.push([cos(a + (hs(i * 7 + j, 3) - 0.5) * 0.24) * (8 + R * j / 7), sin(a + (hs(i * 7 + j, 3) - 0.5) * 0.24) * (8 + R * j / 7)]); if (!h) { q.fillStyle = '#8a6a40'; ribbon(q, Q, function (u) { return 6.4 * (1 - u * 0.9); }); q.fillStyle = '#120a04'; ribbon(q, Q, function (u) { return 4.6 * (1 - u * 0.95); }); } else { q.globalCompositeOperation = 'lighter'; q.fillStyle = '#ff9a1a'; q.globalAlpha = 0.6; ribbon(q, Q, function (u) { return 3.6 * (1 - u); }); q.fillStyle = '#fff2b0'; q.globalAlpha = 1; ribbon(q, Q, function (u) { return 1.5 * (1 - u); }); } } }); }; TR.p3_burst.hot = 1;
// ── 키르아: 번개를 두른 커다란 요요 둘과 번개가 오간 별 꼴의 길
P.p3_yoyo = function () { return bake('p3_yoyo', 96, 200, 48, 150 + 8, function (q) { var i, a; q.strokeStyle = '#12203a'; q.lineWidth = 4; q.beginPath(); q.moveTo(0, -40); q.lineTo(0, -158); q.stroke(); q.strokeStyle = '#dff4ff'; q.lineWidth = 1.8; q.stroke(); q.shadowColor = '#4ab8ff'; q.shadowBlur = 13; q.fillStyle = '#0c1830'; q.beginPath(); q.ellipse(7, -36, 36, 40, 0, 0, 7); q.fill(); q.shadowBlur = 0; q.fillStyle = lg(q, 0, -76, 0, 4, [0, '#6a7c9a', 1, '#1a2438']); q.beginPath(); q.ellipse(8, -36, 34, 38, 0, 0, 7); q.fill(); q.fillStyle = '#0c1830'; q.beginPath(); q.ellipse(-2, -36, 36, 40, 0, 0, 7); q.fill(); q.fillStyle = lg(q, -30, -70, 24, 0, [0, '#ffffff', 0.35, '#c0d4ea', 0.7, '#6a82a6', 1, '#aac4de']); q.beginPath(); q.ellipse(-3, -36, 33.6, 37.6, 0, 0, 7); q.fill(); [[25, 28, '#2a4468'], [22.6, 25.4, '#e0f0ff'], [15, 17, '#1c3050'], [12.6, 14.4, '#5ac8ff']].forEach(function (r) { q.fillStyle = r[2]; q.beginPath(); q.ellipse(-3, -36, r[0], r[1], 0, 0, 7); q.fill(); }); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(-3, -36, 6, 7, 0, 0, 7); q.fill(); for (i = 0; i < 8; i++) { a = i / 8 * 6.283; q.fillStyle = '#3a5880'; q.beginPath(); q.arc(-3 + cos(a) * 19, -36 + sin(a) * 21.6, 2.4, 0, 7); q.fill(); } q.strokeStyle = 'rgba(255,255,255,.9)'; q.lineWidth = 3; q.beginPath(); q.ellipse(-3, -36, 30, 33.6, 0, 3.5, 4.5); q.stroke(); }); };
TR.p3_dash = function (h) { return bake('p3_dash' + h, 210, 140, 105, 70, function (q) { q.scale(1, 0.66); var i, j, k, N = []; for (i = 0; i < 7; i++) N.push([cos(i * 2.693 - 1.2) * 90, sin(i * 2.693 - 1.2) * 88]); for (k = 0; k < (h ? 3 : 2); k++) for (i = 0; i < 7; i++) { var A = N[i], B = N[(i + 1) % 7], Q = []; for (j = 0; j <= 9; j++) Q.push([A[0] + (B[0] - A[0]) * j / 9 + (j % 9 ? (hs(i * 11 + j, 2) - 0.5) * 15 : 0), A[1] + (B[1] - A[1]) * j / 9 + (j % 9 ? (hs(i * 11 + j, 3) - 0.5) * 15 : 0)]); if (!h) { q.fillStyle = k ? '#060a16' : 'rgba(110,120,140,.55)'; ribbon(q, Q, function (u) { return (k ? 2.7 : 5) * (0.5 + sin(PI * u)); }); } else { q.globalCompositeOperation = 'lighter'; q.globalAlpha = [0.28, 0.6, 1][k]; q.fillStyle = ['#1a6aff', '#5ac4ff', '#ffffff'][k]; ribbon(q, Q, function (u) { return [5.6, 2.6, 0.9][k] * (0.5 + sin(PI * u)); }); } } for (i = 0; i < 7; i++) { if (h) { q.globalAlpha = 0.9; q.fillStyle = rg(q, N[i][0], N[i][1], 0, 12, [0, '#ffffff', 0.4, '#5ac4ff', 1, 'rgba(30,110,255,0)']); q.beginPath(); q.arc(N[i][0], N[i][1], 12, 0, 7); q.fill(); } } }); }; TR.p3_dash.hot = 1;
X.kind('p3_zap', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 서 있는 것(요요) 둘레에 내리치고 튀는 번개
  var G = K.G, t = f * p.dur, al = u01((p.dur - t) / 0.7), i, s, h = 1 - 0.65 * u01((t - 0.5) / 1); if (!G || V.calmN || p.track && p.track.cut) return; s = Math.floor(time * 14); for (i = 0; i < (V.lite ? 2 : 5); i++) { if (hs(s, i) > h) continue; var a = hs(s, i + 5) * 6.283, r = (p.r || 60) * (0.5 + 0.7 * hs(s, i + 9)); G.bolt(g, x + cos(a) * 16, y - (p.h || 50) + sin(a) * 22, x + cos(a) * r * 1.5, y + sin(a) * r * 0.6 - (i % 2 ? 30 : 0), i % 2 ? p.c : '#ffffff', al, s + i, { w: 1.9, jit: 8, segs: 7, fork: 2 }); } if (t < 0.9 || hs(Math.floor(time * 3), 2) > 0.7) { i = t < 0.9 ? 1 - t / 0.9 : 0.5; G.bolt(g, x + 20 * (hs(s, 1) - 0.5), y - 250, x, y - (p.h || 50) * 1.4, '#ffffff', al * (0.3 + 0.7 * i), s, { w: 4.4, jit: 13, segs: 10, fork: 4 }); G.glow(g, x, y - (p.h || 50), 96, p.c, 0.8 * i * al); }
} });
// ── 성진우: 그림자 기사 셋
P.p3_legion = function () { return bake('p3_legion', 228, 150, 114, 142, function (q) { function kn(x, z, k) { q.save(); q.translate(x, 0); q.scale(z * (k ? 1 : -1), z); var i, c = function () { q.beginPath(); q.moveTo(-30, 4); q.bezierCurveTo(-34, -34, -40, -58, -26, -76); q.lineTo(-14, -84); q.lineTo(-12, -96); q.lineTo(-22, -118); q.lineTo(-8, -106); q.quadraticCurveTo(0, -112, 8, -106); q.lineTo(22, -118); q.lineTo(12, -96); q.lineTo(14, -84); q.lineTo(26, -76); q.bezierCurveTo(40, -58, 34, -34, 30, 4); q.lineTo(20, -3); q.lineTo(12, 5); q.lineTo(2, -3); q.lineTo(-10, 5); q.lineTo(-20, -3); q.closePath(); }; q.lineJoin = 'round'; q.strokeStyle = 'rgba(122,74,255,.2)'; q.lineWidth = 11; c(); q.stroke(); q.lineWidth = 6; q.stroke(); q.fillStyle = '#9a6aff'; q.fill(); q.save(); q.translate(0, 1); q.scale(0.955, 0.97); q.fillStyle = lg(q, 0, -112, 0, 0, [0, '#3a2a86', 0.35, '#140c38', 0.75, '#0a061e', 1, '#2a1a6a']); c(); q.fill(); q.restore(); q.save(); c(); q.clip(); q.strokeStyle = 'rgba(140,100,255,.75)'; q.lineWidth = 1.6; [[-24, -72, -4, -60, -2, -40], [24, -72, 4, -60, 2, -40], [-28, -40, -8, -32, 0, -14], [28, -40, 8, -32, 0, -14], [-18, -20, -14, -8, -16, 4], [18, -20, 14, -8, 16, 4]].forEach(function (l) { q.beginPath(); q.moveTo(l[0], l[1]); q.quadraticCurveTo(l[2], l[3], l[4], l[5]); q.stroke(); }); q.fillStyle = 'rgba(150,110,255,.35)'; q.beginPath(); q.ellipse(-25, -73, 12, 7, -0.5, 0, 7); q.ellipse(25, -73, 12, 7, 0.5, 0, 7); q.fill(); q.restore(); q.fillStyle = '#f0e6ff'; poly(q, [-8.6, -97, -1.6, -93, -7.4, -92]); q.fill(); poly(q, [8.6, -97, 1.6, -93, 7.4, -92]); q.fill(); q.strokeStyle = '#3a2a8a'; q.lineWidth = 7; q.beginPath(); q.moveTo(33, 4); q.lineTo(33, -66); q.stroke(); q.fillStyle = '#9a6aff'; poly(q, [26, -62, 40, -62, 38, -120, 33, -134, 28, -120]); q.fill(); q.fillStyle = lg(q, 27, 0, 39, 0, [0, '#d8c8ff', 0.5, '#5a3ac0', 1, '#1c1248']); poly(q, [28, -63, 38, -63, 36, -119, 33, -130, 30, -119]); q.fill(); q.fillStyle = '#b08aff'; q.fillRect(23, -66, 20, 5); q.restore(); } kn(-76, 0.78, 0); kn(76, 0.78, 1); kn(0, 1.02, 1); var i; for (i = 0; i < 26; i++) { q.fillStyle = ['rgba(90,50,220,.6)', 'rgba(150,100,255,.5)', 'rgba(20,10,60,.8)'][i % 3]; var fx = -104 + 208 * hs(i, 1), h = 12 + 22 * hs(i, 2); q.beginPath(); q.moveTo(fx - 8, 6); q.quadraticCurveTo(fx - 7, -h * 0.5, fx + 4, -h); q.quadraticCurveTo(fx + 9, -h * 0.4, fx + 8, 6); q.fill(); } }); };
})();
// ═════════ 나머지 주인공급의 기본기 끝내기 둘: 이순신 · 세종(5) 광개토대왕(1) ═════════
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P || !K.w3.TR) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, sqrt = Math.sqrt, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P, TR = K.w3.TR;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function ribbon(g, Q, w) { var L = [], R = [], n = Q.length - 1, i, a, b, dx, dy, l, v; for (i = 0; i <= n; i++) { a = Q[i ? i - 1 : 0]; b = Q[i < n ? i + 1 : n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = sqrt(dx * dx + dy * dy) || 1; v = w(i / n, i); L.push([Q[i][0] - dy / l * v, Q[i][1] + dx / l * v]); R.push([Q[i][0] + dy / l * v, Q[i][1] - dx / l * v]); } g.beginPath(); L.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill(); }
// ── 이순신: 물살을 가르고 정면으로 솟는 거북선
P.p3_turtle = function () { return bake('p3_turtle', 204, 146, 102, 136, function (q) { var i, s, k = '#1a0e08'; q.lineJoin = 'round';
  q.strokeStyle = k; q.lineWidth = 2; for (i = 0; i < 9; i++) for (s = -1; s <= 1; s += 2) { q.save(); q.translate(s * (44 + i * 1.2), -22 + i * 2.4); q.rotate(s * 0.55); q.fillStyle = k; q.fillRect(-2.6, 0, 5.2, 46); q.fillStyle = '#b07a44'; q.fillRect(-1.5, 0, 3, 44); q.restore(); }      // 노
  q.fillStyle = k; q.beginPath(); q.moveTo(-76, -44); q.bezierCurveTo(-74, -100, -40, -122, 0, -124); q.bezierCurveTo(40, -122, 74, -100, 76, -44); q.closePath(); q.fill(); q.save(); q.beginPath(); q.moveTo(-73, -46); q.bezierCurveTo(-71, -98, -38, -119, 0, -121); q.bezierCurveTo(38, -119, 71, -98, 73, -46); q.closePath(); q.clip(); q.fillStyle = lg(q, 0, -120, 0, -44, [0, '#8ad0b0', 0.4, '#3a8a72', 1, '#14443c']); q.fillRect(-80, -130, 160, 90); var r, c; for (r = 0; r < 6; r++) for (c = -6; c <= 6; c++) { var x = c * 15 + (r % 2 ? 7.5 : 0), y = -114 + r * 13.5; q.strokeStyle = '#0c2c26'; q.lineWidth = 2; q.beginPath(); for (i = 0; i < 6; i++) q[i ? 'lineTo' : 'moveTo'](x + cos(i * 1.047 + 0.52) * 8.6, y + sin(i * 1.047 + 0.52) * 8.6); q.closePath(); q.stroke(); q.fillStyle = 'rgba(220,255,236,.3)'; q.beginPath(); q.arc(x - 2, y - 3, 2.6, 0, 7); q.fill(); } q.restore();
  for (r = 0; r < 3; r++) for (c = -5 + r; c <= 5 - r; c++) { var a = c / 6 * 1.2, R = 76 - r * 22, px = sin(a) * R * 1.02, py = -46 - cos(a) * (R + 1) * 1; if (r) { px = c * 15; py = -62 - r * 17 + abs(c) * 2.4; } q.fillStyle = k; poly(q, [px - 4.2, py + 3, px + sin(a) * 4, py - 14, px + 4.2, py + 3]); q.fill(); q.fillStyle = '#f0f4f8'; poly(q, [px - 2.3, py + 1.6, px + sin(a) * 3.4, py - 10.6, px + 2.3, py + 1.6]); q.fill(); }      // 쇠못
  q.fillStyle = k; poly(q, [-84, -48, 84, -48, 74, -20, 54, 2, -54, 2, -74, -20]); q.fill(); q.fillStyle = lg(q, 0, -46, 0, 0, [0, '#c8803e', 0.5, '#8a4e22', 1, '#40200c']); poly(q, [-81, -46, 81, -46, 72, -21, 53, 0, -53, 0, -72, -21]); q.fill(); q.strokeStyle = 'rgba(40,18,6,.7)'; q.lineWidth = 1.6; for (i = 1; i < 5; i++) { q.beginPath(); q.moveTo(-80 + i * 5, -46 + i * 9.4); q.lineTo(80 - i * 5, -46 + i * 9.4); q.stroke(); } for (s = -1; s <= 1; s += 2) for (i = 0; i < 2; i++) { x = s * (38 + i * 24); q.fillStyle = k; q.beginPath(); q.arc(x, -33 + i * 1.5, 8.6, 0, 7); q.fill(); q.fillStyle = '#5a6674'; q.beginPath(); q.arc(x, -33 + i * 1.5, 6.6, 0, 7); q.fill(); q.fillStyle = rg(q, x, -33, 0, 5, [0, '#fff6c0', 0.5, '#ff9a2a', 1, '#5a1a06']); q.beginPath(); q.arc(x, -33 + i * 1.5, 4.6, 0, 7); q.fill(); }
  function hd(m) { q.beginPath(); q.moveTo(-15 - m, -20); q.lineTo(-20 - m, -50); q.lineTo(-29 - m, -64 - m); q.lineTo(-19, -66 - m); q.lineTo(-22 - m, -86 - m); q.lineTo(-9, -76 - m); q.quadraticCurveTo(0, -81 - m, 9, -76 - m); q.lineTo(22 + m, -86 - m); q.lineTo(19, -66 - m); q.lineTo(29 + m, -64 - m); q.lineTo(20 + m, -50); q.lineTo(15 + m, -20); q.quadraticCurveTo(0, -12 + m, -15 - m, -20); q.closePath(); } q.fillStyle = k; hd(2.4); q.fill(); q.fillStyle = lg(q, 0, -84, 0, -16, [0, '#ffe08a', 0.4, '#e09a2a', 1, '#8a4410']); hd(0); q.fill(); for (s = -1; s <= 1; s += 2) { q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(s * 9, -60, 5.4, 4.2, s * 0.3, 0, 7); q.fill(); q.fillStyle = '#c01818'; q.beginPath(); q.arc(s * 8.4, -59.6, 2.6, 0, 7); q.fill(); q.strokeStyle = k; q.lineWidth = 2.6; q.beginPath(); q.moveTo(s * 2, -64); q.lineTo(s * 15, -69); q.stroke(); q.fillStyle = k; q.beginPath(); q.ellipse(s * 4.2, -48, 2.2, 1.6, 0, 0, 7); q.fill(); } q.fillStyle = k; q.beginPath(); q.moveTo(-13, -42); q.quadraticCurveTo(0, -47, 13, -42); q.quadraticCurveTo(14, -24, 0, -22); q.quadraticCurveTo(-14, -24, -13, -42); q.fill(); q.fillStyle = rg(q, 0, -32, 0, 12, [0, '#fff6c8', 0.4, '#ffa02a', 1, '#8a1c06']); q.beginPath(); q.ellipse(0, -32, 9.4, 7.6, 0, 0, 7); q.fill(); q.fillStyle = '#ffffff'; for (i = -2; i <= 2; i++) { poly(q, [i * 5 - 2.2, -43.6 + abs(i) * 0.6, i * 5 + 2.2, -43.6 + abs(i) * 0.6, i * 5, -36.6]); q.fill(); }
  for (var m = 0; m < 2; m++) for (i = 0; i < 17; i++) { q.fillStyle = m ? '#ffffff' : '#6ac0e8'; q.beginPath(); q.ellipse(-92 + i * 11.5, 3 - 6 * hs(i, 2) + (m ? 1 : 0), (9 + 4 * hs(i, 3)) * (m ? 0.7 : 1), (6 + 4 * hs(i, 4)) * (m ? 0.66 : 1), 0, 0, 7); q.fill(); } }); };
TR.p3_sea = function () { return bake('p3_sea', 232, 104, 24, 52, function (q) { var i, k, Q = []; for (i = 0; i <= 30; i++) Q.push([-8 + i * 6.8, 3 * sin(i * 0.8)]); function w(m) { return function (u) { return m * Math.pow(sin(PI * Math.min(1, 0.04 + u * 0.93)), 0.4) * (1 + 0.08 * sin(u * 40)); }; } [['rgba(6,24,54,.6)', 42], ['#0e4a8a', 37], ['#1c78c0', 31], ['#3a9ee0', 22]].forEach(function (c) { q.fillStyle = c[0]; ribbon(q, Q, w(c[1])); }); q.save(); ribbon(q, Q, w(36)); q.clip(); for (k = 0; k < 15; k++) { q.strokeStyle = k % 3 ? '#9adcf8' : '#ffffff'; q.lineWidth = k % 3 ? 1.6 : 2.6; var X0 = -10 + 190 * hs(k, 1), Y0 = -32 + k * 4.6; q.beginPath(); for (i = 0; i <= 5; i++) q.quadraticCurveTo(X0 + i * 11 - 5, Y0 - 7, X0 + i * 11, Y0); q.stroke(); } q.restore(); for (i = 0; i < 60; i++) { var u = (i >> 1) / 30, y = (i % 2 ? 1 : -1) * w(37)(u); q.fillStyle = '#eefaff'; q.beginPath(); q.ellipse(-8 + u * 204, y + 3 * sin(u * 24), 4 + 4 * hs(i, 3), 2.6 + 2.4 * hs(i, 4), 0, 0, 7); q.fill(); } for (i = 0; i < 9; i++) { q.save(); q.translate(10 + i * 21, (i % 2 ? 24 : -25) + 7 * hs(i, 5)); q.rotate((hs(i, 6) - 0.5) * 2); q.fillStyle = '#2a1408'; q.fillRect(-10, -3.4, 20, 6.8); q.fillStyle = ['#b8783c', '#8a5226', '#d09a58'][i % 3]; q.fillRect(-9, -2.4, 18, 4.4); q.restore(); } }); };
// ── 세종: 금빛 자음 기둥
P.p3_hangul = function () { return bake('p3_hangul', 236, 138, 118, 128, function (q) { q.lineCap = 'butt'; q.lineJoin = 'miter'; function gl(k) { q.beginPath(); if (k === 0) { q.moveTo(-15, -15); q.lineTo(14, -15); q.lineTo(14, 17); } if (k === 1) { q.moveTo(-14, -17); q.lineTo(-14, 14); q.lineTo(16, 14); } if (k === 2) { q.moveTo(15, -15); q.lineTo(-14, -15); q.lineTo(-14, 14); q.lineTo(16, 14); } if (k === 3) { q.rect(-14, -15, 28, 29); } if (k === 4) { q.moveTo(2, -18); q.quadraticCurveTo(0, 4, -16, 17); q.moveTo(0, -6); q.quadraticCurveTo(4, 9, 17, 17); } if (k === 5) q.ellipse(0, 0, 15, 15, 0, 0, 7); } [[-88, 0.72, 0], [88, 0.72, 5], [-54, 0.9, 1], [54, 0.9, 4], [-18, 1.06, 2], [19, 1.06, 3]].forEach(function (L, n) { var h = 14 + 76 * (L[1] - 0.68); q.save(); q.translate(L[0], 0); q.scale(L[1], L[1]); q.fillStyle = '#2a1606'; q.fillRect(-21, -h, 42, h + 4); q.fillStyle = lg(q, -19, 0, 19, 0, [0, '#a8743c', 0.45, '#7a4c22', 1, '#402208']); q.fillRect(-19, -h + 2, 38, h); q.strokeStyle = 'rgba(30,14,4,.6)'; q.lineWidth = 1.4; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(-15 + i * 7.6, -h + 3); q.quadraticCurveTo(-12 + i * 7.6, -h * 0.5, -15 + i * 7.6, 0); q.stroke(); } q.translate(0, -h - 22); q.fillStyle = '#2a1606'; q.fillRect(-27, -26, 54, 52); q.fillStyle = lg(q, -24, -24, 24, 24, [0, '#d8a468', 0.5, '#9a6430', 1, '#5a3412']); q.fillRect(-25, -24, 50, 48); q.fillStyle = 'rgba(255,236,190,.5)'; q.fillRect(-25, -24, 50, 3); q.save(); q.translate(0, 3); q.strokeStyle = '#4a2406'; q.lineWidth = 11.5; gl(L[2]); q.stroke(); q.restore(); q.shadowColor = '#ffc83a'; q.shadowBlur = 9; q.strokeStyle = '#e89a1a'; q.lineWidth = 9.4; gl(L[2]); q.stroke(); q.shadowBlur = 0; q.strokeStyle = '#ffe892'; q.lineWidth = 6; gl(L[2]); q.stroke(); q.save(); q.translate(-0.8, -1.2); q.strokeStyle = '#ffffff'; q.lineWidth = 1.7; gl(L[2]); q.stroke(); q.restore(); q.restore(); }); }); };
X.kind('p3_sj_rays', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 글자마다 땅으로 퍼지는 금빛 결과 떠오르는 획들
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01(t * 4) * u01((p.dur - t) / 0.7), i, e; if (!G || p.book && p.book.cut) return; for (i = 0; i < 6; i++) { var X0 = x - 84 + i * 33.6; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * (0.22 + 0.1 * sin(tm * 3 + i)); g.fillStyle = '#ffd86a'; poly(g, [X0 - 11, y - 30, X0 + 11, y - 30, x + (X0 - x) * 1.25 + 17, y + 46, x + (X0 - x) * 1.25 - 17, y + 46]); g.fill(); g.restore(); } if (V.calmN) return; for (i = 0; i < (V.lite ? 8 : 20); i++) { e = (t * 0.5 + hs(i, 1)) % 1; g.save(); g.globalAlpha = al * sin(PI * e); g.translate(x + (hs(i, 2) - 0.5) * 200, y + 20 - 130 * e); g.rotate(0.3 * sin(tm + i)); g.strokeStyle = i % 2 ? '#ffe08a' : '#fff8d8'; g.lineWidth = 2; g.beginPath(); if (i % 4 === 0) { g.moveTo(-4, -4); g.lineTo(4, -4); g.lineTo(4, 4); } else if (i % 4 === 1) { g.moveTo(-4, -4); g.lineTo(-4, 4); g.lineTo(4, 4); } else if (i % 4 === 2) g.arc(0, 0, 4, 0, 7); else { g.moveTo(0, -5); g.lineTo(0, 5); g.moveTo(0, 0); g.lineTo(4, 0); } g.stroke(); g.restore(); }
} });
// ── 광개토대왕: 땅을 뚫고 솟는 큰 비석과 네모로 넓어진 영토
P.p3_stele = function () { return bake('p3_stele', 196, 158, 98, 150, function (q) { var i, j, s, k = '#14161c'; function bd(m) { poly(q, [-33 - m, 4, -35 - m, -60, -31 - m, -112, -22, -138 - m, -4, -146 - m, 20, -139 - m, 32 + m, -116, 35 + m, -64, 33 + m, 4]); } for (s = -1; s <= 1; s += 2) { q.strokeStyle = k; q.lineWidth = 6.4; q.beginPath(); q.moveTo(s * 60, 4); q.lineTo(s * 60, -112); q.stroke(); q.strokeStyle = '#c89a4a'; q.lineWidth = 3.4; q.stroke(); q.fillStyle = '#ffd86a'; q.beginPath(); q.arc(s * 60, -115, 5, 0, 7); q.fill(); q.fillStyle = k; q.beginPath(); q.moveTo(s * 61, -109); q.quadraticCurveTo(s * 78, -117, s * 97, -107); q.lineTo(s * 90, -84); q.lineTo(s * 97, -58); q.quadraticCurveTo(s * 78, -67, s * 61, -58); q.closePath(); q.fill(); q.fillStyle = lg(q, s * 60, 0, s * 96, 0, [0, '#a81818', 0.5, '#e83a2a', 1, '#8a1010']); q.beginPath(); q.moveTo(s * 62, -107); q.quadraticCurveTo(s * 78, -114.5, s * 94, -105); q.lineTo(s * 87.6, -84); q.lineTo(s * 94, -61); q.quadraticCurveTo(s * 78, -69, s * 62, -60); q.closePath(); q.fill(); q.fillStyle = '#ffd24a'; q.beginPath(); q.arc(s * 76, -87, 10.4, 0, 7); q.fill(); q.fillStyle = '#1c0c08'; q.beginPath(); q.ellipse(s * 76, -87, 3.4, 4.4, 0, 0, 7); q.fill(); poly(q, [s * 76, -89, s * 68, -93, s * 69, -87, s * 76, -85]); q.fill(); poly(q, [s * 76, -89, s * 84, -93, s * 83, -87, s * 76, -85]); q.fill(); q.fillRect(s * 76 - 3, -83.4, 1.3, 4); q.fillRect(s * 76 - 0.6, -83.4, 1.3, 4.6); q.fillRect(s * 76 + 1.8, -83.4, 1.3, 4); q.fillRect(s * 76 - 1, -93.6, 2.4, 4); } q.fillStyle = k; bd(2.6); q.fill(); q.fillStyle = lg(q, -34, 0, 34, 0, [0, '#c4c8c8', 0.35, '#8c9498', 0.75, '#565e68', 1, '#343a46']); bd(0); q.fill(); q.save(); bd(0); q.clip(); q.fillStyle = 'rgba(255,255,255,.28)'; poly(q, [-34, 4, -36, -62, -31, -112, -22, -138, -14, -140, -24, -106, -27, -50, -25, 4]); q.fill(); for (j = 0; j < 5; j++) for (i = 0; i < 12; i++) { var x = -22 + j * 11, y = -122 + i * 10 + 2 * hs(j, 3); if (hs(i * 7 + j, 1) < 0.08) continue; for (var m = 0; m < 2; m++) { q.strokeStyle = m ? '#ffdf7a' : '#20242c'; q.lineWidth = m ? 1.1 : 2.2; q.beginPath(); for (var n = 0; n < 4; n++) { var a = hs(i * 5 + j * 13 + n, 4) > 0.5, o = (n % 2 ? 1 : -1) * (1 + 2.2 * hs(i + n, j + 5)); if (a) { q.moveTo(x - 3.4, y + o); q.lineTo(x + 3.4, y + o); } else { q.moveTo(x + o, y - 3.4); q.lineTo(x + o, y + 3.4); } } q.stroke(); } } q.fillStyle = 'rgba(70,120,60,.5)'; for (i = 0; i < 12; i++) { q.beginPath(); q.ellipse(-32 + 64 * hs(i, 6), -4 - 30 * hs(i, 7), 7, 4, 0, 0, 7); q.fill(); } q.restore(); for (i = 0; i < 12; i++) { x = -46 + i * 8.4; s = 6 + 5 * hs(i, 8); q.fillStyle = k; poly(q, [x - s - 1, 8, x - s * 0.5, -s * 1.3, x + s * 0.5, -s * 1.1, x + s + 1, 8]); q.fill(); q.fillStyle = i % 2 ? '#8a7458' : '#a88e6a'; poly(q, [x - s + 1, 6, x - s * 0.4, -s, x + s * 0.4, -s * 0.9, x + s - 1, 6]); q.fill(); } }); };
TR.p3_realm = function (h) { return bake('p3_realm' + h, 212, 150, 106, 75, function (q) { q.scale(1, 0.68); var k, i, s; function sq(r, c, w) { q.strokeStyle = c; q.lineWidth = w; q.strokeRect(-r, -r, r * 2, r * 2); } if (!h) { q.fillStyle = 'rgba(40,24,12,.45)'; q.fillRect(-98, -98, 196, 196); [94, 66, 38].forEach(function (r) { sq(r, '#9a7a4e', 11); sq(r, '#1c1008', 6.4); }); for (i = 0; i < 46; i++) { var x = -84 + 168 * hs(i, 1), y = -84 + 168 * hs(i, 2), a = Math.round(hs(i, 3) * 4) * 1.571; q.save(); q.translate(x, y); q.rotate(a); q.strokeStyle = '#1c1008'; q.lineWidth = 2.6; q.beginPath(); q.arc(0, 0, 4.4, 0.6, 5.7); q.stroke(); q.restore(); } } else { q.globalCompositeOperation = 'lighter'; [94, 66, 38].forEach(function (r) { q.globalAlpha = 0.4; sq(r, '#e0701a', 8); q.globalAlpha = 1; sq(r, '#ffd86a', 2.6); }); q.globalAlpha = 0.9; for (k = 0; k < 4; k++) { q.save(); q.rotate(k * PI / 2); q.fillStyle = '#ffb83a'; poly(q, [-7, -40, 7, -40, 7, -72, 15, -72, 0, -95, -15, -72, -7, -72]); q.fill(); q.restore(); } } }); }; TR.p3_realm.hot = 1;
})();
// ═════════ 주인공급 각성의 큰 장면 하나: 고죠 · 곤 · 키르아 · 광개토대왕(1) 성진우(a) 이순신 · 세종(5) ═════════
//   기본기와 같은 사람의 다른 그림으로, 기본기보다 한 단계 크게. 모두 사람 뒤(L 0)에 선다. 땅의 자국은 p3_trace 가 그린다.
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P || !K.w3.TR) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, sqrt = Math.sqrt, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P, TR = K.w3.TR;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
function ribbon(g, Q, w) { var L = [], R = [], n = Q.length - 1, i, a, b, dx, dy, l, v; for (i = 0; i <= n; i++) { a = Q[i ? i - 1 : 0]; b = Q[i < n ? i + 1 : n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = sqrt(dx * dx + dy * dy) || 1; v = w(i / n, i); L.push([Q[i][0] - dy / l * v, Q[i][1] + dx / l * v]); R.push([Q[i][0] + dy / l * v, Q[i][1] - dx / l * v]); } g.beginPath(); L.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill(); }
function off(p) { return p.c && (p.c.meCut || p.c.wuCut || p.c.haCut || p.c.jwCut || p.c.ysOff || p.c.ss && p.c.ss.cancel || p.c.lfa && p.c.lfa.cancel || p.c.tna && p.c.tna.cancel || p.c.nra && p.c.nra.cancel) || p.book && p.book.cut; }
function env(p, t, V) { return (V.calmN ? 1 : u01(t / 0.3)) * u01((p.dur - t) / 0.8); }
// ── 고죠: 하늘을 가득 채운 은하와 별이 비치는 바닥
P.p3_galaxy = function () { return bake('p3_galaxy', 236, 236, 118, 118, function (q) { var i, j, a, r; q.fillStyle = rg(q, 0, 0, 4, 116, [0, 'rgba(120,90,255,.75)', 0.5, 'rgba(60,40,190,.5)', 1, 'rgba(20,10,80,0)']); q.beginPath(); q.arc(0, 0, 116, 0, 7); q.fill(); q.globalCompositeOperation = 'lighter'; for (j = 0; j < 4; j++) for (i = 0; i < 3; i++) { var Q = [], k; for (k = 0; k <= 30; k++) { a = j * PI / 2 + k / 30 * 4.1 + i * 0.1; r = 10 + 98 * Math.pow(k / 30, 0.9); Q.push([cos(a) * r, sin(a) * r]); } q.globalAlpha = [0.34, 0.5, 0.62][i]; q.fillStyle = [['#5a3aff', '#3a6aff', '#8ac4ff'], ['#a03ae8', '#e05aff', '#ffc0ff']][j % 2][i]; ribbon(q, Q, function (u) { return [15, 8.4, 3][i] * sin(PI * (0.1 + u * 0.88)); }); } for (i = 0; i < 260; i++) { k = hs(i, 1); a = (i % 4) * PI / 2 + k * 4.1 + (hs(i, 2) - 0.3) * 0.5; r = 10 + 98 * k; q.globalAlpha = 0.5 + 0.5 * hs(i, 3); disc(q, cos(a) * r, sin(a) * r, 0.4 + 1.3 * hs(i, 4) * hs(i, 5), i % 5 ? '#ffffff' : '#ffd8f8'); } q.globalAlpha = 1; q.fillStyle = rg(q, 0, 0, 0, 34, [0, '#ffffff', 0.3, '#fff0d8', 0.6, 'rgba(200,150,255,.7)', 1, 'rgba(120,80,255,0)']); q.beginPath(); q.arc(0, 0, 34, 0, 7); q.fill(); }); };
TR.p3_stars = function (h) { return bake('p3_stars' + h, 230, 156, 115, 78, function (q) { q.scale(1, 0.66); var i, S = []; for (i = 0; i < 15; i++) { var a = i * 2.4, r = 20 + 78 * sqrt(hs(i, 1)); S.push([cos(a) * r, sin(a) * r, Math.atan2(sin(a), cos(a))]); } S.sort(function (a, b) { return a[2] - b[2]; }); if (!h) { q.fillStyle = '#b89aff'; q.beginPath(); q.arc(0, 0, 110, 0, 7); q.fill(); q.fillStyle = rg(q, 0, 0, 6, 108, [0, '#2a1a6a', 0.6, '#100a34', 1, '#060416']); q.beginPath(); q.arc(0, 0, 108, 0, 7); q.fill(); for (i = 0; i < 80; i++) { var b = hs(i, 4) * 6.283, R = 104 * sqrt(hs(i, 5)); q.globalAlpha = 0.5; disc(q, cos(b) * R, sin(b) * R, 0.5 + 0.7 * hs(i, 6), '#c8d4ff'); } } else { q.globalCompositeOperation = 'lighter'; q.strokeStyle = '#8ab4ff'; q.lineWidth = 1.3; q.beginPath(); S.forEach(function (s, i) { if (i % 5) q.lineTo(s[0], s[1]); else q.moveTo(s[0], s[1]); }); q.stroke(); S.forEach(function (s, i) { var r = 4 + 4 * hs(i, 7); q.fillStyle = '#ffffff'; poly(q, [s[0] - r, s[1], s[0], s[1] - 1.1, s[0] + r, s[1], s[0], s[1] + 1.1]); q.fill(); poly(q, [s[0], s[1] - r * 1.4, s[0] + 1.1, s[1], s[0], s[1] + r * 1.4, s[0] - 1.1, s[1]]); q.fill(); }); } }); }; TR.p3_stars.hot = 1;
X.kind('p3_me_cosmos', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 비스듬히 누운 은하가 천천히 돌고 별똥별이 떨어진다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = env(p, t, V), k = V.calmN ? 1 : G ? G.out(u01(t / 0.7)) : 1, i, e, im = P.p3_galaxy(); if (!G || off(p)) return; y -= 84; G.glow(g, x, y, 150, '#6a4aff', 0.6 * al, 0.7); g.save(); g.translate(x, y); g.rotate(-0.2); g.scale(k, 0.5 * k); g.rotate(tm * 0.9 + (1 - k) * 4); put(g, im, 0, 0, 1.06, 1.06, al); g.restore(); G.flare(g, x, y, 46 + 6 * sin(tm * 5), '#ffffff', 0.9 * al, 0.1); if (V.calmN) return; for (i = 0; i < (V.lite ? 3 : 8); i++) { e = (t * 0.9 + hs(i, 1)) % 1; var sx = x - 110 + 230 * hs(i, 2) - 60 * e, sy = y - 40 + 150 * e; G.streak(g, sx + 20, sy - 46, sx, sy, 2.4, i % 2 ? '#c8b0ff' : '#ffffff', al * sin(PI * e)); }
} });
// ── 곤: 땅에서 솟은 바위 주먹
P.p3_stonefist = function () { return bake('p3_stonefist', 190, 176, 95, 166, function (q) { var i, k = '#1c1208', G0 = [0, '#f0cc90', 0.4, '#b08850', 1, '#57391c']; function blk(a, n) { q.fillStyle = k; q.lineJoin = 'round'; q.strokeStyle = k; q.lineWidth = 5; poly(q, a); q.stroke(); q.fill(); q.fillStyle = lg(q, a[0], 0, a[4], 0, G0); q.fill(); } blk([-46, 6, -40, -30, 36, -30, 46, 6]); q.strokeStyle = 'rgba(40,22,8,.7)'; q.lineWidth = 2; for (i = 0; i < 2; i++) { q.beginPath(); q.moveTo(-42 + i * 3, -4 - i * 8); q.lineTo(-12 + 12 * hs(i, 1), -9 - i * 7); q.lineTo(40 - i * 2, -3 - i * 8); q.stroke(); } q.save(); q.translate(0, 26); blk([-52, -66, -58, -112, 52, -118, 56, -64, 40, -52, -38, -52]); for (i = 0; i < 4; i++) { var x = -57 + i * 28.6, y = -112 - [6, 14, 12, 3][i]; blk([x, y + 40, x - 1, y + 6, x + 6, y - 8, x + 20, y - 9, x + 27, y + 4, x + 27, y + 40, x + 14, y + 47]); q.fillStyle = 'rgba(255,240,205,.6)'; poly(q, [x + 3, y + 5, x + 8, y - 4, x + 19, y - 5, x + 23, y + 4, x + 13, y + 9]); q.fill(); q.strokeStyle = 'rgba(40,22,8,.75)'; q.lineWidth = 1.8; q.beginPath(); q.moveTo(x + 4, y + 22); q.lineTo(x + 13, y + 26 + 3 * hs(i, 3)); q.lineTo(x + 24, y + 21); q.stroke(); } blk([-46, -72, -60, -62, -58, -44, -30, -38, 20, -44, 30, -58, 22, -70, -14, -66]); q.fillStyle = 'rgba(255,240,205,.5)'; poly(q, [-54, -60, -44, -67, -14, -61, 20, -65, 24, -60, -14, -54]); q.fill(); [[-50, -116, 12], [30, -122, 9], [-30, -44, 10], [40, -58, 8], [-36, -44, 9], [6, -40, 8]].forEach(function (m, i) { q.fillStyle = '#2a5a1c'; q.beginPath(); q.ellipse(m[0], m[1], m[2], m[2] * 0.5, 0.2, 0, 7); q.fill(); q.fillStyle = '#7ac04a'; q.beginPath(); q.ellipse(m[0] - 1, m[1] - 1.6, m[2] * 0.8, m[2] * 0.34, 0.2, 0, 7); q.fill(); }); q.restore(); for (i = 0; i < 16; i++) { var a = -1.5 + i * 0.2, bx = sin(a) * 74, h = (abs(sin(a)) > 0.72 ? 12 : 1) + 11 * hs(i, 5); q.fillStyle = k; poly(q, [bx - 12, 10, bx - 7 + sin(a) * 10, -h, bx + 7 + sin(a) * 12, -h + 5, bx + 12, 10]); q.fill(); q.fillStyle = ['#b08850', '#d0a870', '#7c5a32'][i % 3]; poly(q, [bx - 9, 8, bx - 5 + sin(a) * 10, -h + 4, bx + 5 + sin(a) * 12, -h + 8, bx + 9, 8]); q.fill(); } }); };
// ── 키르아: 뇌신의 북 일곱과 그 사이를 뛰는 번개
P.p3_drum = function () { return bake('p3_drum', 60, 60, 30, 30, function (q) { var i, a; disc(q, 0, 0, 27, 'rgba(90,190,255,.3)'); disc(q, 0, 0, 24, '#0a1428'); q.fillStyle = lg(q, -20, -20, 20, 20, [0, '#8ae0ff', 0.4, '#2a6ac8', 1, '#102a5a']); q.beginPath(); q.arc(0, 0, 22.4, 0, 7); q.fill(); for (i = 0; i < 12; i++) { a = i * 0.5236; disc(q, cos(a) * 20, sin(a) * 20, 1.7, '#ffe89a'); } disc(q, 0, 0, 17.4, '#0a1428'); q.fillStyle = rg(q, -4, -5, 1, 17, [0, '#ffffff', 0.7, '#dcecfa', 1, '#8ab0d4']); q.beginPath(); q.arc(0, 0, 16, 0, 7); q.fill(); for (i = 0; i < 3; i++) { q.save(); q.rotate(i * 2.094); q.fillStyle = '#16345e'; q.beginPath(); q.arc(0, -7.4, 4.4, 0, 7); q.fill(); q.beginPath(); q.moveTo(-4.4, -7.4); q.quadraticCurveTo(-4, 1.4, 5, 2.6); q.quadraticCurveTo(0, -1, 1.4, -6); q.fill(); q.restore(); } }); };
X.kind('p3_ha_drums', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = env(p, t, V), i, n = 9, im = P.p3_drum(), C = [], s = Math.floor(tm * 13), e, b = Math.floor(t * 9) % n; if (!G || off(p)) return; G.glow(g, x, y - 58, 140, '#2a8aff', 0.6 * al, 0.9); for (i = 0; i < n; i++) { var a = PI * 1.06 + i / (n - 1) * PI * 0.88, r = 96 * (V.calmN ? 1 : G.back(u01((t - i * 0.025) / 0.35))); C.push([x + cos(a) * r, y - 14 + sin(a) * r * 0.76]); } for (i = 0; i < n; i++) { if (i && !V.calmN) { e = hs(s, i) > 0.35; if (e || t < 0.8) G.bolt(g, C[i - 1][0], C[i - 1][1], C[i][0], C[i][1], i % 2 ? '#8ae0ff' : '#ffffff', al, s + i * 7, { w: 2.2, jit: 7, segs: 5, fork: 1 }); } } C.forEach(function (c, i) { e = !V.calmN && i === b ? 1 - (t * 9) % 1 : 0; if (e) { G.glow(g, c[0], c[1], 46, '#bfeaff', e * al); G.ring(g, c[0], c[1], 22 + 26 * (1 - e), '#ffffff', e * al, { w: 3 * e + 0.5, sq: 1 }); } put(g, im, c[0], c[1], 0.86 + 0.16 * e, null, al); }); if (!V.calmN && (hs(s, 3) > 0.45 || t < 0.9)) { i = C[b]; G.bolt(g, i[0], i[1], x + 50 * (hs(s, 5) - 0.5), y, '#ffffff', al, s, { w: 3.6, jit: 12, segs: 9, fork: 4 }); }
} });
// ── 성진우: 그림자 임금의 자리
P.p3_throne = function () { return bake('p3_throne', 226, 176, 113, 166, function (q) { var i, s, k = '#05030e', R = '#a07aff'; for (i = 0; i < 20; i++) { var fx = -104 + 208 * hs(i, 1), h = 40 + 62 * hs(i, 2) * (1 - abs(fx) / 150), w = 11 + 6 * hs(i, 3); [['rgba(80,40,210,.55)', 1], ['rgba(150,100,255,.45)', 0.6]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); q.moveTo(fx - w * c[1], 4); q.quadraticCurveTo(fx - w * c[1], -h * 0.5 * c[1], fx + 8 * (hs(i, 4) - 0.5) * 3, -h * c[1]); q.quadraticCurveTo(fx + w * 1.3 * c[1], -h * 0.4 * c[1], fx + w * c[1], 4); q.fill(); }); } function bk(m) { q.beginPath(); q.moveTo(-36 - m, 0); q.lineTo(-40 - m, -92); q.lineTo(-52 - m, -130 - m); q.lineTo(-30, -118 - m); q.lineTo(-24, -148 - m); q.lineTo(-10, -126 - m); q.lineTo(0, -163 - m); q.lineTo(10, -126 - m); q.lineTo(24, -148 - m); q.lineTo(30, -118 - m); q.lineTo(52 + m, -130 - m); q.lineTo(40 + m, -92); q.lineTo(36 + m, 0); q.closePath(); } q.lineJoin = 'round'; q.fillStyle = 'rgba(130,90,255,.28)'; bk(8); q.fill(); bk(4.6); q.fill(); q.fillStyle = R; bk(1.8); q.fill(); q.fillStyle = lg(q, 0, -160, 0, 0, [0, '#4a34a8', 0.3, '#1c1248', 1, '#0a0620']); bk(0); q.fill(); q.fillStyle = k; poly(q, [-24, -14, -28, -88, -18, -110, 0, -120, 18, -110, 28, -88, 24, -14]); q.fill(); q.fillStyle = lg(q, 0, -116, 0, -14, [0, '#6a3ad0', 0.5, '#3a1a86', 1, '#1c0c4a']); poly(q, [-21, -16, -25, -87, -16, -107, 0, -116, 16, -107, 25, -87, 21, -16]); q.fill(); for (i = 0; i < 3; i++) for (s = -1; s <= 1; s++) disc(q, s * 13, -90 + i * 20, 2, '#c8b0ff'); q.fillStyle = '#e8dcff'; poly(q, [-4.6, -134, 0, -146, 4.6, -134, 0, -124]); q.fill(); for (s = -1; s <= 1; s += 2) { q.fillStyle = k; poly(q, [s * 26, 4, s * 26, -44, s * 58, -50, s * 64, -36, s * 56, -30, s * 58, 4]); q.fill(); q.fillStyle = lg(q, s * 26, 0, s * 60, 0, [0, '#1c1248', 1, '#5a3ac0']); poly(q, [s * 29, 2, s * 29, -41, s * 56, -46, s * 60, -36, s * 53, -32, s * 55, 2]); q.fill(); disc(q, s * 57, -42, 7.4, R); disc(q, s * 57, -42, 5.6, '#160c38'); q.fillStyle = '#f0e6ff'; poly(q, [s * 57 - 4, -44, s * 57 - 0.6, -41.4, s * 57 - 3.6, -40.6]); q.fill(); poly(q, [s * 57 + 4, -44, s * 57 + 0.6, -41.4, s * 57 + 3.6, -40.6]); q.fill(); q.strokeStyle = R; q.lineWidth = 7.6; q.beginPath(); q.moveTo(s * 84, 6); q.lineTo(s * 84, -96); q.stroke(); q.strokeStyle = '#160c38'; q.lineWidth = 4.8; q.stroke(); q.fillStyle = R; poly(q, [s * 84 - 8, -94, s * 84, -128, s * 84 + 8, -94, s * 84, -84]); q.fill(); q.fillStyle = '#2a1a6a'; poly(q, [s * 84 - 5, -94, s * 84, -119, s * 84 + 5, -94, s * 84, -88]); q.fill(); q.fillStyle = 'rgba(122,74,255,.9)'; q.beginPath(); q.moveTo(s * 86, -82); q.quadraticCurveTo(s * 100, -74, s * 108, -80); q.lineTo(s * 104, -58); q.lineTo(s * 110, -34); q.lineTo(s * 98, -42); q.lineTo(s * 87, -30); q.closePath(); q.fill(); q.fillStyle = '#1a1046'; q.beginPath(); q.moveTo(s * 88, -78); q.quadraticCurveTo(s * 99, -70, s * 105, -75); q.lineTo(s * 101, -58); q.lineTo(s * 105, -42); q.lineTo(s * 97, -47); q.lineTo(s * 88, -36); q.closePath(); q.fill(); } q.fillStyle = k; poly(q, [-32, -22, 32, -22, 36, -12, 36, 4, -36, 4, -36, -12]); q.fill(); q.fillStyle = lg(q, 0, -22, 0, 4, [0, '#7a52e0', 1, '#1c1048']); poly(q, [-29, -20, 29, -20, 33, -11, 33, 2, -33, 2, -33, -11]); q.fill(); for (i = 0; i < 3; i++) { q.fillStyle = k; q.fillRect(-52 - i * 15, -2 + i * 4 - (i ? 0 : 1), 104 + i * 30, 6); q.fillStyle = ['#8a62f0', '#5a3ac0', '#3a2290'][i]; q.fillRect(-50 - i * 15, -1 + i * 4, 100 + i * 30, 2.2); } }); };
// ── 이순신: 큰 파도를 타고 밀려오는 판옥선
P.p3_ship = function () { return bake('p3_ship', 96, 118, 48, 108, function (q) { var i, s, k = '#1a0e08'; q.strokeStyle = k; q.lineWidth = 4.4; q.beginPath(); q.moveTo(0, -40); q.lineTo(0, -106); q.stroke(); q.strokeStyle = '#b07a44'; q.lineWidth = 2.2; q.stroke(); q.fillStyle = k; q.beginPath(); q.moveTo(-27, -102); q.quadraticCurveTo(0, -96, 27, -102); q.quadraticCurveTo(22, -74, 29, -50); q.quadraticCurveTo(0, -42, -29, -50); q.quadraticCurveTo(-22, -74, -27, -102); q.fill(); q.fillStyle = lg(q, 0, -100, 0, -46, [0, '#fff6e0', 0.6, '#e8d4a8', 1, '#b89868']); q.beginPath(); q.moveTo(-24.6, -99); q.quadraticCurveTo(0, -93.6, 24.6, -99); q.quadraticCurveTo(20, -74, 26.4, -52); q.quadraticCurveTo(0, -44.6, -26.4, -52); q.quadraticCurveTo(-20, -74, -24.6, -99); q.fill(); q.strokeStyle = 'rgba(120,80,40,.7)'; q.lineWidth = 1.2; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-23, -90 + i * 11); q.quadraticCurveTo(0, -85 + i * 11, 23, -90 + i * 11); q.stroke(); } disc(q, 0, -73, 8.4, '#c8281e'); q.fillStyle = '#1e5ac0'; q.beginPath(); q.arc(0, -73, 8.4, 0, PI); q.fill(); disc(q, -4.2, -73, 4.2, '#c8281e'); disc(q, 4.2, -73, 4.2, '#1e5ac0'); q.fillStyle = k; poly(q, [-44, -44, 44, -44, 42, -26, -42, -26]); q.fill(); q.fillStyle = '#c8803e'; poly(q, [-42, -42, 42, -42, 40, -28, -40, -28]); q.fill(); for (i = 0; i < 9; i++) { q.fillStyle = i % 2 ? '#e8c070' : '#a82a1c'; q.beginPath(); q.arc(-36 + i * 9, -37, 4, 0, 7); q.fill(); q.strokeStyle = k; q.lineWidth = 1; q.stroke(); } q.fillStyle = k; poly(q, [-46, -28, 46, -28, 34, 4, -34, 4]); q.fill(); q.fillStyle = lg(q, 0, -26, 0, 2, [0, '#a86430', 1, '#4a260e']); poly(q, [-43, -26, 43, -26, 32, 2, -32, 2]); q.fill(); for (i = -2; i <= 2; i++) { disc(q, i * 15, -17, 5, k); disc(q, i * 15, -17, 3.6, '#59646f'); disc(q, i * 15, -17, 2, '#0a0a0c'); } q.strokeStyle = 'rgba(30,14,4,.7)'; q.lineWidth = 1.3; for (i = 0; i < 2; i++) { q.beginPath(); q.moveTo(-38 + i * 4, -9 + i * 6); q.lineTo(38 - i * 4, -9 + i * 6); q.stroke(); } for (s = -1; s <= 1; s += 2) { q.fillStyle = k; q.fillRect(s * 40 - 1, -74, 2, 32); q.fillStyle = s > 0 ? '#e83a2a' : '#ffcf3a'; poly(q, [s * 40, -74, s * 40 + 7, -69, s * 40, -63]); q.fill(); } }); };
P.p3_surge = function () { return bake('p3_surge', 250, 120, 125, 112, function (q) { var i, k, T = [], n = 9; for (i = 0; i < n; i++) T.push([-122 + i * 30.5, -58 - 34 * sin(PI * i / (n - 1)) - 9 * hs(i, 1)]); function w(m) { q.beginPath(); q.moveTo(-124 + m, 8); q.lineTo(-124 + m, -40 + m); T.forEach(function (t, i) { q.quadraticCurveTo(t[0] - 20, t[1] + 20 + m, t[0] - 3, t[1] + m); q.quadraticCurveTo(t[0] + 13, t[1] - 5 + m, t[0] + 12, t[1] + 12 + m); q.quadraticCurveTo(t[0] + 6, t[1] + 7 + m, t[0] + 5, t[1] + 16 + m); }); q.lineTo(124 - m, -34 + m); q.lineTo(124 - m, 8); q.closePath(); } q.fillStyle = '#06224c'; w(-2); q.fill(); q.fillStyle = '#ffffff'; w(0); q.fill(); q.fillStyle = '#8ad4f6'; w(5); q.fill(); q.fillStyle = lg(q, 0, -90, 0, 8, [0, '#4ab0ea', 0.5, '#1c6cb8', 1, '#0c3c7c']); w(9); q.fill(); q.save(); w(9); q.clip(); for (i = 0; i < 26; i++) { q.strokeStyle = i % 3 ? 'rgba(170,226,250,.75)' : '#ffffff'; q.lineWidth = i % 3 ? 1.5 : 2.4; var X0 = -120 + 240 * hs(i, 2), Y0 = -66 + 70 * hs(i, 3); q.beginPath(); q.moveTo(X0 - 16, Y0 + 12); q.quadraticCurveTo(X0 - 6, Y0 - 4, X0 + 14, Y0 - 3); q.stroke(); } q.restore(); for (i = 0; i < 34; i++) disc(q, -122 + i * 7.4, 5 - 5 * hs(i, 5), 4 + 4 * hs(i, 6), i % 3 ? '#ffffff' : '#c8ecfc'); for (i = 0; i < 26; i++) { k = T[i % n]; disc(q, k[0] + 16 * (hs(i, 7) - 0.3), k[1] - 3 - 9 * hs(i, 8), 1 + 2.4 * hs(i, 9), '#ffffff'); } }); };
X.kind('p3_ys_fleet', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 뒤에서 큰 파도가 솟고 판옥선 다섯이 학이 날개를 편 꼴로 올라타 포를 쏜다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), i, e, k = V.calmN ? 1 : G ? G.back(u01(t / 0.45)) : 1, sh = P.p3_ship(), w = P.p3_surge(), n; if (!G || off(p)) return; y -= 8; G.soft(g, x, y, 130, '#06183a', 0.6 * al, 0.4); G.glow(g, x, y - 60, 140, '#3aa4ea', 0.5 * al); g.save(); g.beginPath(); g.rect(x - 200, y - 260, 400, 268); g.clip(); put(g, w, x + 7 * sin(tm * 1.6), y + 74 * (1 - k) - 6, 0.98, 0.9, al * 0.95); [[-1.9, 0.5, -44], [1.9, 0.5, -44], [-1.06, 0.62, -30], [1.06, 0.62, -30], [0, 0.78, -14]].forEach(function (o, i) { n = V.calmN ? 1 : G.back(u01((t - 0.1 - 0.06 * i) / 0.4)); if (n <= 0) return; var X0 = x + o[0] * 47, Y0 = y + o[2] + 90 * (1 - n) + 3 * sin(tm * 2.4 + i * 1.3); g.save(); g.translate(X0, Y0); g.rotate(0.05 * sin(tm * 2 + i)); put(g, sh, 0, 0, o[1], null, al); g.restore(); e = (t * 1.1 + i * 0.23) % 1; if (!V.calmN && e < 0.35 && t > 0.4 && t < 2.6) { var m = Math.floor(hs(i, Math.floor(t * 1.1 + i * 0.23)) * 5) - 2; G.glow(g, X0 + m * 15 * o[1], Y0 - 17 * o[1], 24 * o[1] + 8, '#ffb04a', (1 - e / 0.35) * al); G.flare(g, X0 + m * 15 * o[1], Y0 - 17 * o[1], 16, '#fff6c8', (1 - e / 0.35) * al, i); } }); put(g, w, x - 9 * sin(tm * 1.9), y + 40 * (1 - k) + 2, -1, 0.34, al); g.restore(); if (t < 0.7 && !V.calmN) G.splash(g, x, y, 110, t / 0.7, 5, '#eaf8ff', 1);
} });
// ── 세종: 밤하늘 아래 도는 혼천의
P.p3_globe = function () { return bake('p3_globe', 150, 70, 75, 60, function (q) { var i, s, k = '#2a1606', G0 = [0, '#fff0b0', 0.4, '#e0a83a', 1, '#8a5414']; for (s = -1; s <= 1; s += 2) { [['#2a1606', 11], ['#c88a28', 7.4], ['#ffe49a', 2.2]].forEach(function (c, i) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(s * 50, 2); q.bezierCurveTo(s * 66, -12, s * 34, -26, s * 50 + (i === 2 ? -1.4 : 0), -44); q.stroke(); }); disc(q, s * 50, -48, 7.4, k); disc(q, s * 50, -48, 5.6, '#ffcf5a'); disc(q, s * 50 - 1.6, -49.6, 1.8, '#ffffff'); } q.fillStyle = k; poly(q, [-9, 0, -6, -26, 6, -26, 9, 0]); q.fill(); q.fillStyle = lg(q, -7, 0, 7, 0, G0); poly(q, [-7, -1, -4.4, -24, 4.4, -24, 7, -1]); q.fill(); q.fillStyle = k; q.fillRect(-66, -4, 132, 12); q.fillStyle = lg(q, 0, -2, 0, 6, G0); q.fillRect(-64, -2, 128, 8); q.fillStyle = k; for (i = 0; i < 12; i++) q.fillRect(-60 + i * 10.6, 0, 1.4, 4); }); };
P.p3_night2 = function () { return bake('p3_night2', 240, 130, 120, 120, function (q) { var i; q.fillStyle = rg(q, 0, -50, 10, 122, [0, 'rgba(24,36,96,.95)', 0.7, 'rgba(14,20,62,.8)', 1, 'rgba(10,14,46,0)']); q.beginPath(); q.ellipse(0, -52, 119, 68, 0, 0, 7); q.fill(); q.strokeStyle = 'rgba(255,224,150,.65)'; q.lineWidth = 1.1; var S = []; for (i = 0; i < 24; i++) S.push([-104 + 208 * ((i % 8) / 7) + 12 * (hs(i, 1) - 0.5), -98 + 32 * Math.floor(i / 8) + 22 * hs(i, 2)]); for (i = 0; i < 24; i++) if (i % 4) { q.beginPath(); q.moveTo(S[i - 1][0], S[i - 1][1]); q.lineTo(S[i][0], S[i][1]); q.stroke(); } S.forEach(function (s, i) { var r = 2.6 + 3.4 * hs(i, 3); q.fillStyle = '#fff6d0'; poly(q, [s[0], s[1] - r, s[0] + r * 0.24, s[1] - r * 0.24, s[0] + r, s[1], s[0] + r * 0.24, s[1] + r * 0.24, s[0], s[1] + r, s[0] - r * 0.24, s[1] + r * 0.24, s[0] - r, s[1], s[0] - r * 0.24, s[1] - r * 0.24]); q.fill(); }); }); };
X.kind('p3_sj_sphere', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘의 고리들이 제각기 돌고, 별자리가 그 뒤에 켜진다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0.6 : time, al = env(p, t, V), k = V.calmN ? 1 : G ? G.back(u01(t / 0.5)) : 1, i, j, R = 44 * k, cy; if (!G || off(p)) return; y -= 12; cy = y - 50; if (t > 0.04 || V.calmN) put(g, P.p3_night2(), x, y + 8, 1.04 * (0.6 + 0.4 * k), null, al); G.glow(g, x, cy, 96, '#ffc83a', 0.55 * al); g.save(); g.globalAlpha *= al;
  function ring(r, sq, rot, w, a0, a1) { [['#2a1606', w + 2.6], ['#d89a2c', w], ['#ffeeb0', w * 0.34]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.ellipse(x, cy, Math.max(0.1, r), Math.max(0.1, r * abs(sq)), rot, a0, a1); g.stroke(); }); } var A = [[R * 0.98, 0.26, 0.42, 5], [R * 0.9, cos(tm * 0.9), -0.5 + PI / 2, 3.6], [R * 0.82, cos(tm * 1.3 + 1.4), 0.9, 3.2]]; A.forEach(function (a) { ring(a[0], a[1], a[2], a[3], PI, PI * 2); }); G.glow(g, x, cy, 30, '#fff2c0', 0.9); disc(g, x, cy, 13 * k, '#2a1606'); disc(g, x, cy, 11.4 * k, '#3a7ac8'); g.fillStyle = '#8ac47a'; g.beginPath(); g.ellipse(x - 3 * k, cy - 2 * k, 5 * k, 3.4 * k, 0.5, 0, 7); g.ellipse(x + 5 * k, cy + 4 * k, 3 * k, 2.2 * k, 0, 0, 7); g.fill(); disc(g, x - 4 * k, cy - 5 * k, 2.4 * k, 'rgba(255,255,255,.8)'); A.forEach(function (a) { ring(a[0], a[1], a[2], a[3], 0, PI); }); ring(R * 1.06, 1, 0, 5.4, 0, PI * 2); for (i = 0; i < 24; i++) { j = i * 0.2618; disc(g, x + cos(j) * R * 1.06, cy + sin(j) * R * 1.06, i % 6 ? 1.3 : 2.8, i % 6 ? '#6a3c08' : '#ffffff'); } g.restore(); for (i = 0; i < 3; i++) { j = tm * (0.9 + 0.3 * i) + i * 2.1; var a = A[i], ux = cos(j) * a[0], uy = sin(j) * a[0] * a[1]; G.flare(g, x + ux * cos(a[2]) - uy * sin(a[2]), cy + ux * sin(a[2]) + uy * cos(a[2]), 17, '#ffffff', al, tm); } put(g, P.p3_globe(), x, y + 6, 0.8, 0.8 * k, al);
} });
// ── 광개토대왕: 태양을 등지고 날개를 편 세발까마귀
P.p3_crow = function () { return bake('p3_crow', 244, 176, 122, 108, function (q) { var i, s, a; for (i = 0; i < 24; i++) { a = i * 0.2618; q.save(); q.rotate(a); q.fillStyle = i % 2 ? '#ff8a1c' : '#ffd24a'; q.beginPath(); q.moveTo(-7, -62); q.quadraticCurveTo(-5, -76, i % 2 ? 7 : -1, i % 2 ? -82 : -92); q.quadraticCurveTo(7, -74, 7, -62); q.fill(); q.restore(); } disc(q, 0, 0, 66, '#8a2408'); q.fillStyle = rg(q, 0, 0, 6, 64, [0, '#fff4b0', 0.55, '#ffc23a', 0.85, '#ff7a1c', 1, '#e0400e']); q.beginPath(); q.arc(0, 0, 64, 0, 7); q.fill(); q.strokeStyle = 'rgba(160,50,10,.55)'; q.lineWidth = 2; q.beginPath(); q.arc(0, 0, 57, 0, 7); q.stroke(); function wing(m, c) { q.fillStyle = c; for (s = -1; s <= 1; s += 2) { q.beginPath(); q.moveTo(s * 5, -10 - m); q.quadraticCurveTo(s * 40, -60 - m, s * (112 + m), -62 - m); for (i = 0; i < 7; i++) { var X0 = 112 - i * 15.4, Y0 = -62 + i * 11.4 + i * i * 0.6; q.quadraticCurveTo(s * (X0 - 4), Y0 + 9 + m, s * (X0 - 7 + m * 0.5), Y0 + 19 + m); q.lineTo(s * (X0 - 15), Y0 + 10 + m); } q.lineTo(s * 6, 22 + m); q.closePath(); q.fill(); } } wing(2.4, '#ffd86a'); wing(0, '#16101a'); for (s = -1; s <= 1; s += 2) for (i = 0; i < 7; i++) { q.strokeStyle = i % 2 ? '#8a3a1a' : '#4a2c4a'; q.lineWidth = 2; q.beginPath(); q.moveTo(s * (14 + i * 4), -12 - i * 3); q.quadraticCurveTo(s * (60 - i * 4), -40 + i * 7, s * (100 - i * 14), -50 + i * 11.4); q.stroke(); } function bd(m) { q.beginPath(); q.moveTo(-14 - m, -12); q.quadraticCurveTo(-13 - m, -36, -8 - m, -42); q.quadraticCurveTo(-7 - m, -56 - m, 3, -57 - m); q.quadraticCurveTo(12 + m, -56 - m, 13 + m, -47); q.lineTo(27 + m * 2, -42); q.lineTo(12 + m, -38 + m); q.quadraticCurveTo(16 + m, -20, 14 + m, -6); q.quadraticCurveTo(12 + m, 18, 22 + m, 50 + m); q.lineTo(8, 42 + m); q.lineTo(0, 56 + m * 1.6); q.lineTo(-8, 42 + m); q.lineTo(-22 - m, 50 + m); q.quadraticCurveTo(-12 - m, 18, -14 - m, -12); q.closePath(); } for (i = -1; i <= 1; i++) for (s = 0; s < 2; s++) { q.strokeStyle = s ? '#e8862a' : '#2a0e06'; q.lineWidth = s ? 3 : 6; q.beginPath(); q.moveTo(i * 6, 26); q.lineTo(i * 15, 52); q.lineTo(i * 15 - 7, 61); q.moveTo(i * 15, 52); q.lineTo(i * 15, 63); q.moveTo(i * 15, 52); q.lineTo(i * 15 + 7, 61); q.stroke(); } q.fillStyle = '#ffd86a'; bd(2); q.fill(); q.fillStyle = lg(q, -14, 0, 16, 0, [0, '#3a2438', 0.5, '#1a121e', 1, '#0c080e']); bd(0); q.fill(); q.fillStyle = '#e8862a'; poly(q, [12, -47, 27, -42, 12, -39]); q.fill(); disc(q, 6, -47, 2.7, '#fff2b0'); disc(q, 6.6, -47, 1.3, '#a81808'); q.strokeStyle = '#ffd86a'; q.lineWidth = 2.6; q.beginPath(); q.moveTo(-3, -56); q.quadraticCurveTo(-12, -70, -24, -66); q.stroke(); for (i = 0; i < 9; i++) { q.strokeStyle = '#6a3a4a'; q.lineWidth = 1.5; q.beginPath(); q.arc(-7 + (i % 3) * 7, -22 + Math.floor(i / 3) * 12, 3.6, 0.3, PI - 0.3); q.stroke(); } }); };
})();
// ═════════ 주인공급 각성의 큰 장면 둘: 사스케 · 프리렌(6) 루피 · 탄지로 · 나루토(4) 관우(5) ═════════
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P || !K.w3.TR) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, sqrt = Math.sqrt, abs = Math.abs, atan2 = Math.atan2, bake = K.w3.bake, put = K.w3.put, P = K.w3.P, TR = K.w3.TR;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
function ribbon(g, Q, w) { var L = [], R = [], n = Q.length - 1, i, a, b, dx, dy, l, v; for (i = 0; i <= n; i++) { a = Q[i ? i - 1 : 0]; b = Q[i < n ? i + 1 : n]; dx = b[0] - a[0]; dy = b[1] - a[1]; l = sqrt(dx * dx + dy * dy) || 1; v = w(i / n, i); L.push([Q[i][0] - dy / l * v, Q[i][1] + dx / l * v]); R.push([Q[i][0] + dy / l * v, Q[i][1] - dx / l * v]); } g.beginPath(); L.forEach(function (p, j) { g[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); for (i = n; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill(); }
function off(p) { return p.a && p.a.cancel; }
// ── 사스케: 하늘에서 몸을 튼 번개 기린
P.p3_kirin = function () { return bake('p3_kirin', 130, 96, 40, 52, function (q) { var i, k = '#0a1a52', B = [0, '#ffffff', 0.35, '#bfeaff', 0.7, '#4a9aff', 1, '#1a3ac0']; function hd(m) { q.beginPath(); q.moveTo(-26 - m, 18 + m); q.lineTo(-20 - m, -8); q.lineTo(-6, -20 - m); q.lineTo(10, -22 - m); q.lineTo(30, -12 - m); q.lineTo(62, -6 - m); q.lineTo(70 + m, 1); q.lineTo(64 + m, 7 + m); q.lineTo(30, 7 + m * 0.4); q.lineTo(58 + m, 17); q.lineTo(54 + m, 24 + m); q.lineTo(24, 20 + m); q.lineTo(6, 30 + m); q.closePath(); } for (i = 0; i < 6; i++) { q.save(); q.translate(-12 + i * 2, -4 + i * 7); q.rotate(-0.55 + i * 0.3); q.fillStyle = k; poly(q, [4, -8, -44 - 6 * hs(i, 1), -3, -24, 0, -38, 9, 4, 8]); q.fill(); q.fillStyle = i % 2 ? '#8ad4ff' : '#ffffff'; poly(q, [2, -5, -38, -2, -20, 1, -30, 6, 2, 5]); q.fill(); q.restore(); } for (i = 0; i < 2; i++) { q.fillStyle = k; poly(q, [-4 + i * 11, -14, -26 + i * 6, -47 - i * 2, -15 + i * 6, -41, -10 + i * 8, -50, 12 + i * 9, -15]); q.fill(); q.fillStyle = '#ffffff'; poly(q, [-1 + i * 11, -16, -22 + i * 6, -43 - i * 2, -13 + i * 6, -37, -9 + i * 8, -44, 8 + i * 9, -17]); q.fill(); } q.lineJoin = 'round'; q.fillStyle = k; hd(3); q.fill(); q.fillStyle = lg(q, 0, -24, 0, 30, B); hd(0); q.fill(); q.fillStyle = '#0a1a52'; poly(q, [30, 6, 60, 6, 54, 16, 26, 17, 14, 12]); q.fill(); q.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) { poly(q, [34 + i * 7, 6, 40 + i * 7, 6, 37.4 + i * 7, 12 - i]); q.fill(); poly(q, [30 + i * 7, 17, 36 + i * 7, 18, 33.4 + i * 7, 11.6]); q.fill(); } q.fillStyle = k; poly(q, [10, -14, 29, -7, 26, -1, 13, -5]); q.fill(); q.fillStyle = '#fff27a'; poly(q, [13, -11.4, 26, -6.4, 24, -3, 14.6, -6.6]); q.fill(); q.strokeStyle = '#1a3ac0'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(-16, 10); q.lineTo(-4, 2); q.lineTo(-6, 14); q.lineTo(6, 8); q.moveTo(40, -6); q.lineTo(56, -1); q.stroke(); }); };
TR.p3_scorch = function (h) { return bake('p3_scorch' + h, 216, 146, 108, 73, function (q) { q.scale(1, 0.66); var i, j; if (!h) { q.fillStyle = rg(q, 0, 0, 6, 102, [0, 'rgba(6,8,20,.9)', 0.6, 'rgba(10,14,34,.55)', 1, 'rgba(10,14,34,0)']); q.beginPath(); q.arc(0, 0, 102, 0, 7); q.fill(); } function br(x, y, a, l, w, d, sd) { var Q = [[x, y]], n = 6; for (var z = 1; z <= n; z++) { a += (hs(sd, z) - 0.5) * 0.9; x += cos(a) * l / n; y += sin(a) * l / n; Q.push([x, y]); if (d && z > 1 && hs(sd, z + 9) > 0.45) br(x, y, a + (hs(sd, z + 19) > 0.5 ? 0.8 : -0.8), l * 0.45, w * 0.55, d - 1, sd * 3 + z); } if (!h) { q.fillStyle = '#04060e'; ribbon(q, Q, function (u) { return w * (1 - 0.7 * u) + 0.4; }); } else { q.globalAlpha = 0.45; q.fillStyle = '#3a7aff'; ribbon(q, Q, function (u) { return w * (1 - 0.7 * u) + 0.8; }); q.globalAlpha = 1; q.fillStyle = '#e8f8ff'; ribbon(q, Q, function (u) { return w * 0.36 * (1 - 0.8 * u); }); } } if (h) q.globalCompositeOperation = 'lighter'; for (i = 0; i < 9; i++) br(cos(i * 0.698) * 8, sin(i * 0.698) * 8, i * 0.698 + 0.2, 84, 4.4, 2, i + 3); }); }; TR.p3_scorch.hot = 1;
X.kind('p3_ss_kirin', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 번개로 된 짐승이 하늘에서 몸을 틀며 내려와 포효한다. 몸은 늘 새로 꺾인다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G ? G.out(u01(t / 0.45)) : 1, n = 26, i, j, Q = [], N, s = p.s || 1, sd = Math.floor(tm * 11), e; if (!G || off(p)) return; G.glow(g, x, y - 66, 150, '#2a6aff', 0.65 * al, 0.8);
  for (i = 0; i <= n; i++) { var u = i / n, a = -2.5 + u * 6.6, r = 92 - 44 * u, w = sin(PI * Math.min(1, u * 1.3)) * 6; Q.push([x - s * (cos(a) * r - 8 * u) + (hs(sd, i) - 0.5) * w, y - 74 + sin(a) * r * 0.42 + 3 * sin(tm * 4 + u * 9) + (hs(sd, i + 40) - 0.5) * w]); } N = Math.max(3, Math.round(n * k)); Q = Q.slice(0, N + 1);
  g.save(); g.globalAlpha *= al; [['#0a1a52', 11.5], ['#2a6aff', 9], ['#8ad4ff', 5.6], ['#ffffff', 2.6]].forEach(function (c) { g.fillStyle = c[0]; ribbon(g, Q, function (u, i) { return c[1] * (0.25 + 0.75 * Math.min(1, u * 1.6)) * (i % 2 ? 1.12 : 0.86); }); }); g.fillStyle = '#ffffff'; for (i = 3; i < N - 2; i += 2) { j = atan2(Q[i + 1][1] - Q[i - 1][1], Q[i + 1][0] - Q[i - 1][0]); var nx = sin(j), ny = -cos(j), h = (i % 4 === 3 ? 17 : 12) * Math.min(1, i / 9); if (ny > 0) { nx = -nx; ny = -ny; } poly(g, [Q[i - 1][0] + nx * 5, Q[i - 1][1] + ny * 5, Q[i][0] + nx * h - cos(j) * 9, Q[i][1] + ny * h - sin(j) * 9, Q[i + 1][0] + nx * 5, Q[i + 1][1] + ny * 5]); g.fill(); } g.restore();
  e = Q[N]; i = Q[N - 1]; g.save(); g.translate(e[0], e[1]); g.scale(s, 1); g.rotate(k < 1 ? 0.2 : 0.24 + 0.06 * sin(tm * 5)); put(g, P.p3_kirin(), 0, 0, 0.94, null, al); put(g, P.p3_kirin(), 0, 0, 0.94, null, al * 0.3 * hs(sd, 77), 1); g.restore(); if (V.calmN) return; for (i = 0; i < (V.lite ? 2 : 4); i++) { if (hs(sd, i + 60) < 0.45 + 0.3 * u01(t - 1)) continue; e = Q[Math.floor(hs(sd, i + 65) * N)]; G.bolt(g, e[0], e[1], x + (hs(sd, i + 70) - 0.5) * 190, y + (hs(sd, i + 75) - 0.3) * 50, i % 2 ? '#8ad4ff' : '#ffffff', al, sd + i, { w: 2.2, jit: 9, segs: 8, fork: 2 }); } if (t < 0.5) { e = t / 0.5; G.ring(g, x, y, 16 + 100 * G.out(e), '#dff4ff', (1 - e) * (1 - e), { w: 8 * (1 - e) + 1, sq: 0.6 }); }
} });
// ── 프리렌: 하늘을 메운 겹겹의 마법진과 흰 꽃
function p3Gate(n) { return bake('p3_gate' + n, 216, 216, 108, 108, function (q) { var i, j, a, L = function (c, w) { q.strokeStyle = c; q.lineWidth = w; }; function dr(c, w) { q.lineCap = 'butt'; if (!n) { [104, 98, 80].forEach(function (r, i) { L(c, w * (i === 1 ? 0.7 : 1.3)); q.beginPath(); q.arc(0, 0, r, 0, 7); q.stroke(); }); L(c, w); for (i = 0; i < 36; i++) { a = i * 0.17453; q.save(); q.rotate(a); q.translate(0, -89); q.beginPath(); j = i % 6; if (j === 0) { q.moveTo(-3, 4); q.lineTo(0, -5); q.lineTo(3, 4); } else if (j === 1) { q.moveTo(0, -5); q.lineTo(0, 5); q.moveTo(-3, -1); q.lineTo(3, -3); } else if (j === 2) q.arc(0, 0, 3.4, 0, 7); else if (j === 3) { q.moveTo(-3, -4); q.lineTo(3, 4); q.moveTo(3, -4); q.lineTo(-3, 4); } else if (j === 4) { q.moveTo(-3, 5); q.lineTo(-3, -4); q.lineTo(3, 1); } else { q.moveTo(-2, -5); q.quadraticCurveTo(5, 0, -2, 5); } q.stroke(); q.restore(); } } else { L(c, w * 1.1); for (j = 0; j < 2; j++) { q.beginPath(); for (i = 0; i < 9; i++) { a = (i * 4) * PI * 2 / 9 + j * PI / 9; q[i ? 'lineTo' : 'moveTo'](cos(a) * 76, sin(a) * 76); } q.closePath(); if (!j) q.stroke(); } [50, 46, 26].forEach(function (r) { q.beginPath(); q.arc(0, 0, r, 0, 7); q.stroke(); }); for (i = 0; i < 9; i++) { a = i * PI * 2 / 9; q.beginPath(); q.arc(cos(a) * 62, sin(a) * 62, 7, 0, 7); q.stroke(); } for (i = 0; i < 6; i++) { a = i * 1.0472; q.beginPath(); q.moveTo(cos(a) * 26, sin(a) * 26); q.quadraticCurveTo(cos(a + 0.5) * 24, sin(a + 0.5) * 24, 0, 0); q.stroke(); } } } if (!n) { q.fillStyle = rg(q, 0, 0, 10, 104, [0, 'rgba(190,220,255,.5)', 0.7, 'rgba(90,140,230,.32)', 1, 'rgba(90,140,230,.2)']); q.beginPath(); q.arc(0, 0, 104, 0, 7); q.fill(); } dr('rgba(40,80,190,.75)', 5); dr('#9ac8ff', 2.8); dr('#ffffff', 1.4); }); }
TR.p3_meadow = function () { return bake('p3_meadow', 232, 158, 116, 79, function (q) { var i, j, F = []; q.fillStyle = rg(q, 0, 0, 10, 112, [0, 'rgba(150,200,255,.5)', 0.7, 'rgba(90,150,210,.3)', 1, 'rgba(90,150,210,0)']); q.save(); q.scale(1, 0.66); q.beginPath(); q.arc(0, 0, 112, 0, 7); q.fill(); q.restore(); for (i = 0; i < 130; i++) { var a = i * 2.39996, r = 24 + 84 * sqrt(i / 130); F.push([cos(a) * r, sin(a) * r * 0.64, 3.2 + 2.6 * hs(i, 1), hs(i, 2)]); } F.sort(function (a, b) { return a[1] - b[1]; }); F.forEach(function (f, i) { q.save(); q.translate(f[0], f[1]); q.strokeStyle = '#2a6a4a'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(0, 7); q.lineTo(0, 0); q.stroke(); q.rotate(f[3] * 2); for (var m = 0; m < 2; m++) for (j = 0; j < 5; j++) { q.fillStyle = m ? f[3] > 0.68 ? '#a8d0ff' : '#ffffff' : '#4a6ab0'; q.beginPath(); q.ellipse(cos(j * 1.2566) * f[2] * 0.72, sin(j * 1.2566) * f[2] * 0.6, f[2] * 0.66 + (m ? 0 : 0.9), f[2] * 0.44 + (m ? 0 : 0.9), j * 1.2566, 0, 7); q.fill(); } disc(q, 0, 0, f[2] * 0.28, '#ffd86a'); q.restore(); }); }); };
X.kind('p3_fr_gates', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘만 한 마법진 둘이 맞물려 돌고, 둘레에 작은 진 여섯이 켜지며 꽃잎이 오른다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G ? G.back(u01(t / 0.5)) : 1, i, e, cy = y - 62; if (!G) return; G.glow(g, x, cy, 150, '#6aa8ff', 0.7 * al); g.save(); g.translate(x, cy); g.save(); g.rotate(tm * 0.35); put(g, p3Gate(0), 0, 0, 0.62 * k, null, al); g.restore(); g.save(); g.rotate(-tm * 0.6); put(g, p3Gate(1), 0, 0, 0.62 * k, null, al); g.restore(); for (i = 0; i < 6; i++) { e = V.calmN ? 1 : G.back(u01((t - 0.25 - i * 0.07) / 0.3)); if (e <= 0) continue; var a = PI + (i < 3 ? i * 0.36 - 0.24 : PI - (i - 3) * 0.36 + 0.24); g.save(); g.translate(cos(a) * 92, sin(a) * 76 + 8); g.rotate(tm * (i % 2 ? 1 : -1)); put(g, p3Gate(1), 0, 0, 0.21 * e, null, al); g.restore(); } g.restore(); G.flare(g, x, cy, 40 + 5 * sin(tm * 4), '#ffffff', 0.9 * al, tm * 0.3); if (V.calmN) return; for (i = 0; i < (V.lite ? 10 : 26); i++) { e = (t * 0.42 + hs(i, 1)) % 1; g.save(); g.globalAlpha = al * sin(PI * e); g.translate(x + (hs(i, 2) - 0.5) * 210 + 12 * sin(tm * 2 + i), y + 40 - 150 * e); g.rotate(tm * 2 + i); g.fillStyle = i % 3 ? '#ffffff' : '#a8d0ff'; g.beginPath(); g.ellipse(0, 0, 3.4, 1.7, 0, 0, 7); g.fill(); g.restore(); }
} });
// ── 루피: 땅이 터져 솟은 화산
P.p3_volcano = function () { return bake('p3_volcano', 224, 120, 112, 108, function (q) { var i, s, k = '#1a0a08'; function bd(m) { poly(q, [-104 - m, 8, -78 - m, -14, -58 - m, -24, -44 - m, -50, -32 - m, -62 - m, -24, -84 - m, -12, -78 - m, 0, -82 - m, 12, -77 - m, 24, -85 - m, 32 + m, -63 - m, 45 + m, -48, 60 + m, -24, 80 + m, -12, 104 + m, 8]); } q.fillStyle = k; bd(2.6); q.fill(); q.fillStyle = lg(q, -60, 0, 70, 0, [0, '#9a6a5a', 0.45, '#5e3630', 1, '#2a1616']); bd(0); q.fill(); q.save(); bd(0); q.clip(); for (i = 0; i < 16; i++) { q.fillStyle = i % 2 ? 'rgba(255,200,170,.16)' : 'rgba(20,6,6,.4)'; var a = -1.1 + i * 0.15; poly(q, [sin(a) * 12, -84, sin(a) * 110 - 8, 10, sin(a) * 110 + 7, 10]); q.fill(); } q.restore(); [[-16, -80, -30, -50, -22, -26, -46, 8, 7], [4, -80, 2, -48, 14, -20, 4, 9, 9], [18, -80, 34, -54, 30, -30, 60, 8, 6.4], [-8, -80, -12, -60, -6, -44, -14, -18, 4.4]].forEach(function (c) { var Q = [], u; for (i = 0; i <= 14; i++) { u = i / 14; Q.push([c[0] * Math.pow(1 - u, 3) + 3 * c[2] * u * (1 - u) * (1 - u) + 3 * c[4] * u * u * (1 - u) + c[6] * u * u * u, c[1] * Math.pow(1 - u, 3) + 3 * c[3] * u * (1 - u) * (1 - u) + 3 * c[5] * u * u * (1 - u) + c[7] * u * u * u]); } [['#4a0c06', 2.4], ['#e8340e', 0], ['#ff8a1c', -1.8], ['#fff0a0', -4.2]].forEach(function (w) { q.fillStyle = w[0]; ribbon(q, Q, function (u) { return Math.max(0.2, c[8] * (0.6 + 0.5 * u) + w[1]); }); }); }); q.fillStyle = '#fff0a0'; q.beginPath(); q.ellipse(0, -79, 23, 5.4, 0, 0, 7); q.fill(); q.fillStyle = '#ff8a1c'; q.beginPath(); q.ellipse(0, -77.4, 20, 3, 0, 0, 7); q.fill(); for (i = 0; i < 13; i++) { s = 7 + 7 * hs(i, 3); var x = -100 + i * 16.6; q.fillStyle = k; poly(q, [x - s - 2, 11, x - s * 0.6, 4 - s, x + s * 0.5, 5 - s * 1.1, x + s + 2, 11]); q.fill(); q.fillStyle = i % 2 ? '#7a4a40' : '#4a2a26'; poly(q, [x - s, 9, x - s * 0.5, 6 - s, x + s * 0.4, 7 - s, x + s, 9]); q.fill(); } }); };
X.kind('p3_lf_erupt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 분화구에서 불기둥과 불덩이가 쉼 없이 뿜어 오르고, 불덩이는 꼬리를 끌며 떨어진다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), h = (V.calmN ? 1 : u01(t / 0.25)) * (1 - 0.55 * u01((t - 1.6) / 1.4)), i, e, Y = y - 73, j; if (!G || off(p)) return; G.glow(g, x, Y - 14, 120, '#ff5a14', 0.9 * al * h); [['#5a0c06', 24, 1], ['#e8340e', 19, 0.94], ['#ff9a1c', 12.5, 0.84], ['#fff2b0', 6, 0.7]].forEach(function (c, n) { var Q = []; for (j = 0; j <= 9; j++) { var u = j / 9; Q.push([x + sin(tm * 9 - u * 7 + n) * 5 * u, Y + 4 - u * 62 * h * c[2]]); } g.globalAlpha = al; g.fillStyle = c[0]; ribbon(g, Q, function (u) { return c[1] * (0.62 + 0.7 * sin(PI * Math.min(1, u * 0.9 + 0.1))) * (1 - 0.55 * u) * (0.94 + 0.06 * sin(tm * 21 + u * 14)); }); }); g.globalAlpha = 1; if (V.calmN) return; for (i = 0; i < (V.lite ? 6 : 15); i++) { e = (t * 0.85 + hs(i, 1)) % 1; var vx = (hs(i, 2) - 0.5) * 230, H = 60 + 60 * hs(i, 3), px = x + vx * e, py = Y + (118 * e * e - 2 * H * e * (1 - e) * 1.3) * 1, b = Math.max(0.01, e - 0.07), qx = x + vx * b, qy = Y + (118 * b * b - 2 * H * b * (1 - b) * 1.3), s = 2.6 + 3.6 * hs(i, 4), v = al * u01((1 - e) * 6); G.streak(g, qx, qy, px, py, s * 1.5, '#ff7a1c', v); g.globalAlpha = v; disc(g, px, py, s, '#8a1c08'); disc(g, px - s * 0.2, py - s * 0.2, s * 0.66, '#ffb03a'); g.globalAlpha = 1; }
} });
TR.p3_lava = function (h) { return bake('p3_lava' + h, 216, 146, 108, 73, function (q) { q.scale(1, 0.66); var i, j, n = 26, C = []; for (i = 0; i < n; i++) { var a = i * 2.39996, r = 100 * sqrt((i + 0.4) / n); C.push([cos(a) * r, sin(a) * r, 17 + 5 * hs(i, 1)]); } if (!h) { q.fillStyle = rg(q, 0, 0, 20, 106, [0, '#3a0c06', 0.8, 'rgba(50,16,8,.85)', 1, 'rgba(50,16,8,0)']); q.beginPath(); q.arc(0, 0, 106, 0, 7); q.fill(); C.forEach(function (c, i) { for (var m = 0; m < 3; m++) { q.fillStyle = ['#140806', '#54332c', '#7c5246'][m]; q.beginPath(); for (j = 0; j < 7; j++) { var b = j * 0.8976 + hs(i, 5), R = (c[2] - 3.4) * (0.84 + 0.3 * hs(i * 7 + j, 3)) * [1, 0.9, 0.56][m]; q[j ? 'lineTo' : 'moveTo'](c[0] + cos(b) * R - m, c[1] + sin(b) * R - [0, 2, 4][m]); } q.fill(); } }); } else { q.globalCompositeOperation = 'lighter'; C.forEach(function (c, i) { q.beginPath(); for (j = 0; j < 7; j++) { var b = j * 0.8976 + hs(i, 5), R = (c[2] - 1.4) * (0.84 + 0.3 * hs(i * 7 + j, 3)); q[j ? 'lineTo' : 'moveTo'](c[0] + cos(b) * R, c[1] + sin(b) * R); } q.closePath(); q.strokeStyle = '#ff3a0e'; q.lineWidth = 5; q.globalAlpha = 0.6; q.stroke(); q.strokeStyle = '#ffd05a'; q.lineWidth = 1.8; q.globalAlpha = 1; q.stroke(); }); } }); }; TR.p3_lava.hot = 1;
TR.p3_fwave = function (h) { return bake('p3_fwave' + h, 220, 150, 110, 75, function (q) { q.scale(1, 0.66); var i, j, n, C = h ? [['#ff3a0e', 1.5, 0.5], ['#ff9a1c', -2, 0.8], ['#fff0a0', -5.4, 1]] : [['#2a0c06', 3, 1], ['#6a1e0c', 0, 1], ['#a83a12', -3, 1]]; if (h) q.globalCompositeOperation = 'lighter'; else { q.fillStyle = rg(q, 0, 0, 10, 106, [0, 'rgba(40,12,6,.75)', 0.75, 'rgba(40,12,6,.5)', 1, 'rgba(40,12,6,0)']); q.beginPath(); q.arc(0, 0, 106, 0, 7); q.fill(); } for (n = 0; n < 5; n++) C.forEach(function (c) { var Q = []; for (j = 0; j <= 22; j++) { var u = j / 22, a = n * 1.2566 + u * 2.7, r = 24 + 72 * u; Q.push([cos(a) * r, sin(a) * r]); } q.globalAlpha = c[2]; q.fillStyle = c[0]; ribbon(q, Q, function (u) { return Math.max(0.1, 9.6 * sin(PI * (0.06 + 0.86 * u)) + c[1]); }); for (i = 0; i < 3; i++) { var b = Q[22 - i * 4], t = n * 1.2566 + (1 - i * 0.18) * 2.7 + 1.9, l = 15 - i * 3 + c[1]; if (l < 2) continue; q.beginPath(); q.moveTo(b[0] - cos(t + 1.57) * 6, b[1] - sin(t + 1.57) * 6); q.quadraticCurveTo(b[0] + cos(t) * l, b[1] + sin(t) * l, b[0] + cos(t - 0.9) * l * 1.5, b[1] + sin(t - 0.9) * l * 1.5); q.quadraticCurveTo(b[0] + cos(t - 0.6) * l * 0.5, b[1] + sin(t - 0.6) * l * 0.5, b[0] + cos(t + 1.57) * 6, b[1] + sin(t + 1.57) * 6); q.fill(); } }); }); }; TR.p3_fwave.hot = 1;
// ── 탄지로: 떠오른 해와 그 둘레를 감는 불의 용
P.p3_sun = function () { return bake('p3_sun', 180, 180, 90, 90, function (q) { var i, n, a; [['#8a1206', 88, 62, 1], ['#f0380e', 84, 60, 1], ['#ff8a1c', 76, 58, 1], ['#ffd24a', 67, 56, 1]].forEach(function (c, m) { q.fillStyle = c[0]; q.beginPath(); for (i = 0; i < 18; i++) { a = i * 0.34907; n = a + 0.12; var R = c[1] * (i % 2 ? 0.9 : 1); if (!i) q.moveTo(cos(a) * c[2], sin(a) * c[2]); q.quadraticCurveTo(cos(a + 0.02) * R * 0.9, sin(a + 0.02) * R * 0.9, cos(a + 0.3) * R, sin(a + 0.3) * R); q.quadraticCurveTo(cos(a + 0.24) * R * 0.84, sin(a + 0.24) * R * 0.84, cos(a + 0.349) * c[2], sin(a + 0.349) * c[2]); } q.fill(); }); q.fillStyle = rg(q, -10, -14, 4, 60, [0, '#ffffff', 0.35, '#fff0a8', 0.75, '#ffb02a', 1, '#f0500e']); q.beginPath(); q.arc(0, 0, 57, 0, 7); q.fill(); q.lineCap = 'round'; for (i = 0; i < 7; i++) { q.strokeStyle = i % 2 ? 'rgba(255,250,210,.8)' : 'rgba(240,90,14,.55)'; q.lineWidth = 3 - i * 0.25; q.beginPath(); q.arc(0, 0, 12 + i * 6.6, i * 1.9, i * 1.9 + 2.2); q.stroke(); } }); };
P.p3_fdrake = function () { return bake('p3_fdrake', 96, 74, 34, 40, function (q) { var i, k = '#4a0a06'; for (i = 0; i < 6; i++) { q.save(); q.translate(-8, -6 + i * 4); q.rotate(-0.7 + i * 0.3); [['#4a0a06', 30, 7], ['#f0480e', 27, 5], ['#ffc83a', 19, 2.8]].forEach(function (c) { q.fillStyle = c[0]; q.beginPath(); q.moveTo(4, -c[2]); q.quadraticCurveTo(-c[1] * 0.5, -c[2] - 3, -c[1], 1); q.quadraticCurveTo(-c[1] * 0.4, c[2] * 0.5, 4, c[2]); q.fill(); }); q.restore(); } for (i = 0; i < 2; i++) { q.strokeStyle = i ? '#ffe48a' : k; q.lineWidth = i ? 3 : 6.4; q.lineCap = 'round'; q.beginPath(); q.moveTo(2, -12); q.quadraticCurveTo(-6, -26, -20, -31); q.moveTo(9, -13); q.quadraticCurveTo(6, -26, -3, -34); q.stroke(); } function hd(m) { q.beginPath(); q.moveTo(-14 - m, 10 + m); q.quadraticCurveTo(-16 - m, -12 - m, 2, -16 - m); q.quadraticCurveTo(16, -18 - m, 24, -10 - m); q.quadraticCurveTo(40, -12 - m, 50 + m, -4); q.quadraticCurveTo(53 + m, 1, 48 + m, 4 + m); q.lineTo(22, 5 + m * 0.3); q.lineTo(44 + m, 11); q.quadraticCurveTo(44 + m, 17 + m, 36, 17 + m); q.quadraticCurveTo(14, 22 + m, -2, 17 + m); q.closePath(); } q.fillStyle = k; hd(2.6); q.fill(); q.fillStyle = lg(q, 0, -17, 0, 20, [0, '#fff0a0', 0.35, '#ff9a1c', 0.75, '#e8340e', 1, '#9a1408']); hd(0); q.fill(); q.fillStyle = '#5a0a06'; poly(q, [20, 5, 46, 4, 40, 11, 18, 12, 10, 9]); q.fill(); q.fillStyle = '#ffffff'; for (i = 0; i < 4; i++) { poly(q, [25 + i * 6, 4.6, 30 + i * 6, 4.4, 27.6 + i * 6, 9]); q.fill(); } disc(q, 11, -5, 4.4, k); disc(q, 11.6, -5, 3, '#ffffff'); disc(q, 12.4, -4.6, 1.5, '#5a0a06'); q.strokeStyle = k; q.lineWidth = 2.4; q.beginPath(); q.moveTo(5, -11); q.lineTo(18, -7); q.stroke(); disc(q, 45, -4, 1.5, k); }); };
X.kind('p3_tn_dawn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 해가 떠오르고 불의 용이 그 둘레를 돈다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G ? G.out(u01(t / 0.55)) : 1, i, j, cy = y - 62 + 50 * (1 - k), n = 24, a0 = tm * 2.3 + 0.6, hd = P.p3_fdrake(), F = [], B = []; if (!G || off(p)) return; G.glow(g, x, cy, 150, '#ff6a1c', 0.9 * al);
  function at(u) { var a = a0 - (1 - u) * 4.9 * k; return [x + cos(a) * 88, cy + 6 + sin(a) * 30 + 4 * sin(u * 12 - tm * 7), sin(a)]; } for (i = 0; i <= n; i++) F.push(at(i / n)); function seg(front) { g.save(); g.globalAlpha *= al; for (i = 0; i < n; i++) { if ((F[i][2] > 0) !== front) continue; var Q = [F[i], F[i + 1]], u = i / n, w = 9.4 * Math.min(1, 0.15 + u * 2); if (i + 2 <= n) Q.push(F[i + 2]); [['#4a0a06', 2.4, 0], ['#f0480e', 0, 0], ['#ff9a1c', -2.6, -1.6], ['#fff0a0', -6, -3.4]].forEach(function (c) { var v = w + c[1]; if (v > 0.4) { g.fillStyle = c[0]; ribbon(g, Q.map(function (b) { return [b[0], b[1] + c[2] * w / 9.4]; }), function () { return v; }); } }); if (i % 2) { j = 9 + 5 * sin(tm * 14 + i); g.fillStyle = i % 4 === 1 ? '#ffc83a' : '#ff6a1c'; g.beginPath(); g.moveTo(F[i][0] - 5, F[i][1] - w * 0.8); g.quadraticCurveTo(F[i][0] - 2, F[i][1] - w - j * 0.4, F[i][0] + 2, F[i][1] - w - j); g.quadraticCurveTo(F[i][0] + 6, F[i][1] - w - 2, F[i][0] + 6, F[i][1] - w * 0.8); g.fill(); } } if ((F[n][2] > 0) === front) { i = F[n - 1]; j = F[n]; var an = atan2(j[1] - i[1], j[0] - i[0]), s = j[0] < i[0] ? -1 : 1; g.translate(j[0], j[1]); g.scale(s, 1); g.rotate(atan2(sin(an), abs(cos(an))) * 0.8); put(g, hd, 0, 0, 0.9, null, 1); } g.restore(); } seg(false); g.save(); g.translate(x, cy); g.rotate(tm * 0.4); put(g, P.p3_sun(), 0, 0, 0.66 * k, null, al); g.restore(); seg(true); if (!V.lite) G.embers(g, x, y, 190, 130, V.calmN ? 0 : time, 9, '#ffb04a', 14, al);
} });
// ── 나루토: 주황 기운으로 타오르는 아홉 꼬리와 땅에 탄 발톱 자국
P.p3_tail = function () { return bake('p3_tail', 60, 122, 30, 116, function (q) { [['#6a1a06', 2.6], ['#ff7a14', 0], ['#ffb03a', -5], ['#fff0b0', -9.6]].forEach(function (c) { var m = c[1]; q.fillStyle = c[0]; q.beginPath(); q.moveTo(-6 - m * 0.5, 4); q.bezierCurveTo(-26 - m, -34, -22 - m, -74, 6, -110 - m); q.bezierCurveTo(4, -92, 22 + m, -72, 20 + m, -48); q.bezierCurveTo(18 + m, -24, 9 + m * 0.5, -12, 7 + m * 0.5, 4); q.closePath(); q.fill(); }); q.fillStyle = '#fff8dc'; q.beginPath(); q.moveTo(6, -106); q.bezierCurveTo(-5, -93, -10, -84, -11, -74); q.lineTo(-4, -80); q.lineTo(0, -71); q.lineTo(5, -80); q.lineTo(11, -72); q.bezierCurveTo(12, -84, 6, -94, 6, -106); q.fill(); }); };
TR.p3_claw = function (h) { return bake('p3_claw' + h, 236, 150, 118, 75, function (q) { q.scale(1, 0.66); var i, j, s; if (!h) { q.fillStyle = rg(q, 0, 0, 10, 112, [0, 'rgba(40,14,4,.7)', 0.7, 'rgba(40,14,4,.4)', 1, 'rgba(40,14,4,0)']); q.beginPath(); q.arc(0, 0, 112, 0, 7); q.fill(); } else q.globalCompositeOperation = 'lighter'; for (s = -1; s <= 1; s += 2) for (i = 0; i < 4; i++) { var Q = []; for (j = 0; j <= 14; j++) { var u = j / 14; Q.push([s * (16 + i * 21 + 16 * sin(PI * u) + 22 * u), -66 + 8 * abs(i - 1.5) + (138 - 12 * abs(i - 1.5)) * u]); } (h ? [['#ff4a0e', 1, 0.5], ['#ffa42a', -2.6, 0.85], ['#fff2b8', -5.2, 1]] : [['#8a5a34', 3.4, 1], ['#2a0e06', 0, 1]]).forEach(function (c) { q.globalAlpha = c[2]; q.fillStyle = c[0]; ribbon(q, Q, function (u) { return Math.max(0.1, 7.6 * Math.pow(sin(PI * (0.03 + 0.94 * u)), 0.8) * (1 - 0.35 * u) + c[1]); }); }); } }); }; TR.p3_claw.hot = 1;
X.kind('p3_nr_tails', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 타오르는 주황 기운에서 아홉 꼬리가 부채처럼 일어나 넘실거린다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), i, e; if (!G || off(p)) return; y -= 10; G.soft(g, x, y + 4, 110, '#1a0a06', 0.5 * al, 0.4); G.glow(g, x, y - 56, 150, '#ff7a1c', 0.8 * al); [0, 8, 1, 7, 2, 6, 3, 5, 4].forEach(function (i) { e = V.calmN ? 1 : G.back(u01((t - 0.05 - 0.05 * abs(i - 4)) / 0.45)); if (e <= 0) return; g.save(); g.translate(x + (i - 4) * 9, y - 2); g.rotate((i - 4) * 0.31 * Math.min(1, e) + 0.1 * sin(tm * 2.3 + i * 1.1)); g.transform(1, 0, 0.1 * sin(tm * 3.1 + i * 0.9), 1, 0, 0); put(g, K.w3.lit(P.p3_tail(), 0.1), 0, 0, (i < 4 ? -1 : 1) * 1.02, 0.94 * e, al); g.restore(); });
  for (i = 0; i < 12; i++) { e = x - 70 + i * 12.7; var fh = (20 + 22 * hs(i, 3)) * (1 - 0.35 * abs(i - 5.5) / 5.5) * (0.85 + 0.25 * sin(tm * 9 + i * 2)); [['#a82c08', 1.2], ['#ff8a1c', 1], ['#ffe08a', 0.56]].forEach(function (c) { g.globalAlpha = al; g.fillStyle = c[0]; g.beginPath(); g.moveTo(e - 9 * c[1], y + 9); g.quadraticCurveTo(e - 8 * c[1], y + 7 - fh * 0.5 * c[1], e + 3 * sin(tm * 7 + i), y + 8 - fh * c[1]); g.quadraticCurveTo(e + 9 * c[1], y + 7 - fh * 0.4 * c[1], e + 9 * c[1], y + 9); g.quadraticCurveTo(e, y + 9 + 4 * c[1], e - 9 * c[1], y + 9); g.fill(); }); } g.globalAlpha = 1; if (!V.lite) G.embers(g, x, y, 200, 130, tm, 21, '#ffc04a', 16, al); if (t > 0.2 && t < 0.8 && !V.calmN) { e = (t - 0.2) / 0.6; G.ring(g, x, y - 26, 12 + 120 * G.out(e), '#fff0b0', (1 - e) * (1 - e), { w: 7 * (1 - e) + 1, sq: 0.9 }); }
} });
// 큰 그림의 발치: 풀 덤불과 돌로 아래와 양옆의 곧은 끝을 덮는다
P.p3_turf = function () { return bake('p3_turf', 270, 96, 135, 74, function (q) { var i, j, L = []; for (i = 0; i < 8; i++) { q.fillStyle = rg(q, 0, 0, 0, 24, [0, 'rgba(96,160,92,.95)', 1, 'rgba(96,160,92,0)']); q.save(); q.translate(-108 + i * 31, 3); q.scale(1, 0.42); q.beginPath(); q.arc(0, 0, 24, 0, 7); q.fill(); q.restore(); } for (i = 0; i < 34; i++) if ([0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0][i]) L.push([-112 + i * 6.8, 2 + 7 * hs(i, 1), 6 + 7 * hs(i, 2), i % 4 === 1]); [-1, 1].forEach(function (s) { for (i = 0; i < 9; i++) if (i % 4 === 1 || i === 8) L.push([s * (106 + 15 * hs(i, 3 + s)), -52 + i * 7, 11 + 7 * hs(i, 8), 0]); }); L.sort(function (a, b) { return a[1] - b[1]; }); L.forEach(function (o, i) { var x = o[0], y = o[1], r = o[2]; if (o[3]) { q.fillStyle = '#1a1814'; poly(q, [x - r - 1, y + 5, x - r * 0.7, y - r * 0.6, x + r * 0.2, y - r, x + r, y - r * 0.3, x + r + 1, y + 5]); q.fill(); q.fillStyle = '#8a8676'; poly(q, [x - r + 1, y + 3, x - r * 0.6, y - r * 0.4, x + r * 0.2, y - r + 2, x + r - 1, y - r * 0.2, x + r - 1, y + 3]); q.fill(); q.fillStyle = '#bcb8a6'; poly(q, [x - r * 0.6, y - r * 0.4, x + r * 0.2, y - r + 2, x, y - r * 0.2]); q.fill(); return; } [['#0e2a18', 1.5], ['#24603a', 0], ['#3f8a4e', -2.6]].forEach(function (c, m) { q.fillStyle = c[0]; for (j = 0; j < 5; j++) { var a = -PI / 2 + (j - 2) * 0.62, R = Math.max(0.5, r * 0.6 + c[1]); q.beginPath(); q.arc(x + cos(a) * r * 0.66 - m, y + sin(a) * r * 0.42 - m * 1.6, R, 0, 7); q.fill(); } }); q.fillStyle = '#7cc070'; for (j = 0; j < 3; j++) { q.beginPath(); q.ellipse(x - 5 + 5 * j, y - r * 0.5 - 3 * hs(i, j + 7), 2, 1, 0.5, 0, 7); q.fill(); } }); }); };
// ── 관우: 두 쪽으로 갈라진 관문과 하늘에 걸린 언월도의 빛
P.p3_fort = function () { return bake('p3_fort', 232, 132, 116, 120, function (q) { var i, j, s, k = '#140c0a'; q.fillStyle = k; q.fillRect(-110, -62, 220, 68); q.fillStyle = lg(q, 0, -60, 0, 4, [0, '#b8b4a8', 0.5, '#8a8478', 1, '#4a463e']); q.fillRect(-108, -60, 216, 64); for (j = 0; j < 7; j++) for (i = -1; i < 13; i++) { var x = -108 + i * 18 + (j % 2) * 9, y = -60 + j * 9.2; q.fillStyle = 'rgba(20,16,10,.5)'; q.fillRect(Math.max(-108, x), y, 1.3, 9); q.fillStyle = hs(i * 3 + j, 2) > 0.6 ? 'rgba(255,250,230,.2)' : 'rgba(0,0,0,.07)'; if (x > -108 && x < 92) q.fillRect(x + 1.5, y + 1, 16, 7.4); } q.fillStyle = 'rgba(20,16,10,.55)'; for (j = 1; j < 7; j++) q.fillRect(-108, -60 + j * 9.2, 216, 1.3); for (i = 0; i < 12; i++) { if (i > 3 && i < 8) continue; q.fillStyle = k; q.fillRect(-110 + i * 18.6, -74, 13, 14); q.fillStyle = '#c4c0b4'; q.fillRect(-108 + i * 18.6, -72, 9.4, 13); } q.fillStyle = k; q.beginPath(); q.moveTo(-31, 6); q.lineTo(-31, -26); q.arc(0, -26, 31, PI, 0); q.lineTo(31, 6); q.fill(); q.fillStyle = lg(q, 0, -56, 0, 4, [0, '#c83a22', 1, '#6a140c']); q.beginPath(); q.moveTo(-27, 4); q.lineTo(-27, -26); q.arc(0, -26, 27, PI, 0); q.lineTo(27, 4); q.fill(); q.fillStyle = k; q.fillRect(-1, -53, 2, 58); for (i = -2; i <= 2; i++) for (j = 0; j < 4; j++) if (i) disc(q, i * 9.6, -38 + j * 11, 2.3, '#ffd05a'); q.fillStyle = k; q.fillRect(-46, -88, 92, 28); for (i = 0; i < 6; i++) { q.fillStyle = '#b02a1a'; q.fillRect(-44 + i * 16.8, -86, 5, 25); if (i < 5) { q.fillStyle = '#ffdf9a'; q.fillRect(-37 + i * 16.8, -82, 8, 15); q.fillStyle = '#5a3010'; q.fillRect(-33.6 + i * 16.8, -82, 1.2, 15); q.fillRect(-37 + i * 16.8, -75, 8, 1.2); } } function rf(y, w, h) { q.fillStyle = k; q.beginPath(); q.moveTo(-w - 12, y - 1); q.quadraticCurveTo(-w * 0.7, y - 6, -w * 0.56, y - h); q.lineTo(w * 0.56, y - h); q.quadraticCurveTo(w * 0.7, y - 6, w + 12, y - 1); q.lineTo(w + 5, y + 5); q.lineTo(-w - 5, y + 5); q.fill(); q.fillStyle = lg(q, 0, y - h, 0, y + 3, [0, '#4ab09a', 0.6, '#1e6a5c', 1, '#0e3a34']); q.beginPath(); q.moveTo(-w - 8, y); q.quadraticCurveTo(-w * 0.68, y - 4, -w * 0.53, y - h + 2); q.lineTo(w * 0.53, y - h + 2); q.quadraticCurveTo(w * 0.68, y - 4, w + 8, y); q.lineTo(w + 4, y + 2.6); q.lineTo(-w - 4, y + 2.6); q.fill(); q.strokeStyle = 'rgba(8,40,34,.6)'; q.lineWidth = 1.3; for (var z = -6; z <= 6; z++) { q.beginPath(); q.moveTo(z / 6 * w * 0.52, y - h + 3); q.lineTo(z / 6 * w * 0.98, y + 2); q.stroke(); } q.fillStyle = '#ffd05a'; q.fillRect(-w * 0.56, y - h - 2, w * 1.12, 3); } rf(-88, 50, 20); }); };
X.kind('p3_gy_gate', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 관문이 솟자마자 빛 한 줄에 두 쪽이 나서 양옆으로 기운다. 갈라진 틈에서 푸른 빛이 샌다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G ? G.out(u01(t / 0.18)) : 1, c = V.calmN ? 1 : Math.pow(u01((t - 0.3) / 0.9), 1.6), im = P.p3_fort(), s, e, i; if (!G) return; y -= 9; G.soft(g, x, y, 120, '#0a0c0a', 0.5 * al, 0.35); G.glow(g, x, y - 50, 130, '#3ae0a8', 0.55 * al); if (c > 0) { G.pillar(g, x, y + 2, 16 + 20 * c, 190, '#4affc0', al * (0.55 + 0.1 * sin(tm * 9)), tm); G.pillar(g, x, y + 2, 6 + 8 * c, 200, '#ffffff', al * 0.8, tm); } g.save(); g.beginPath(); g.rect(x - 220, y - 260, 440, 266); g.clip(); for (s = -1; s <= 1; s += 2) { g.save(); g.translate(x + s * (4 + 9 * c), y + 110 * (1 - k)); g.rotate(s * 0.2 * c); g.beginPath(); g.moveTo(s * 1, 20); for (i = 0; i <= 8; i++) g.lineTo(s * (i % 2 ? 3.4 : -1.4) + s * (i - 4) * 0.7, 8 - i * 17); g.lineTo(s * 130, -140); g.lineTo(s * 130, 20); g.closePath(); g.clip(); put(g, im, 0, 0, 0.92, null, al); g.restore(); } g.restore(); put(g, P.p3_turf(), x, y + 3, 1.04, null, al * k); if (V.calmN) return; e = u01((t - 0.18) / 0.3); if (e > 0 && e < 1) { G.slash(g, x, y - 52, 86, -PI / 2, 2.8, 30 * (1 - e) + 2, '#eafff4', 1 - e); G.streak(g, x, y - 190, x, y + 26, 16 * (1 - e), '#ffffff', 1 - e); } e = u01((t - 0.35) / 0.9); if (e > 0 && e < 1) G.debris(g, x, y - 30, e, 8, '#8a8478', { n: 16, r: 96, h: 70, s: 4 }); if (!V.lite) G.embers(g, x, y, 130, 130, tm, 15, '#8affd8', 12, al * c);
} });
})();
// ═════════ 셋째 몫 각성의 얇던 이들: 도플라밍고의 새장 · 이노스케의 멧돼지 떼 · 크리링의 두 동강 난 바위 · 스네이프의 은빛 암사슴 · 최무선의 화차 · 키자루의 빛 칼과 거울 ═════════
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
// ── 도플라밍고: 하늘에서 내려와 덮는 커다란 새장 (front 는 적 앞의 가는 살)
X.kind('p3_df_cage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), q = V.calmN ? 1 : u01(t / 0.24), dy = -190 * (1 - q * q), wob = V.calmN ? 0 : 3 * sin(t * 42) * u01(1 - (t - 0.24) / 0.5) * (t > 0.24 ? 1 : 0), R = p.R, ry = R * 0.42, H = p.H, i, n = 18, C = p.big ? ['#ff5aa8', '#ffd24a', '#6ad8ff', '#a8ff7a', '#c89aff'] : ['#ff8ac4', '#ffffff'], m, a, pass; if (!G || p.track.cancel) return; y += 6;
  g.save(); g.globalAlpha *= al * Math.min(1, t * 9); g.translate(x + wob, y + dy); g.lineCap = 'round'; if (!p.front) { G.soft(g, 0, -dy, R * 1.25, '#1a0614', 0.6, 0.5); G.glow(g, 0, -H * 0.55, 110, '#ff5aa8', 0.45); }
  function bar(a) { var bx = cos(a) * R, by = sin(a) * ry; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by - H * 0.46); g.bezierCurveTo(bx, by - H * 0.82, bx * 0.5, by * 0.4 - H * 0.98, 0, -H); g.stroke(); }
  for (pass = 0; pass < 2; pass++) for (i = 0; i < n; i++) { a = (i + 0.5) / n * PI * 2; if (sin(a) > 0 !== !!p.front) continue; g.strokeStyle = pass ? C[i % C.length] : 'rgba(40,6,30,.8)'; g.lineWidth = (pass ? 1.9 : 4) * (p.front ? 0.62 : 1); bar(a); if (pass && !p.front) { g.strokeStyle = '#ffffff'; g.lineWidth = 0.7; bar(a); } }
  [[0, 0, 1], [-H * 0.24, 0, 1], [-H * 0.46, 0, 1], [-H * 0.8, 0, 0.66]].forEach(function (r, j) { for (m = 0; m < 3; m++) { g.strokeStyle = ['rgba(40,6,30,.85)', '#ff9acc', '#ffffff'][m]; g.lineWidth = [5.4, 3, 1][m] * (j ? 0.7 : 1.15) * (p.front ? 0.75 : 1); g.beginPath(); g.ellipse(0, r[0], R * r[2], ry * r[2], 0, p.front ? 0 : PI, p.front ? PI : PI * 2); g.stroke(); } });
  if (!p.front) { disc(g, 0, -H, 8, '#2a0620'); disc(g, 0, -H, 6, '#ffd24a'); disc(g, -1.8, -H - 2, 2, '#ffffff'); g.strokeStyle = '#2a0620'; g.lineWidth = 5; g.beginPath(); g.arc(0, -H - 13, 7, 0, 7); g.stroke(); g.strokeStyle = '#ffd24a'; g.lineWidth = 2.6; g.stroke(); for (i = -2; i <= 2; i++) { g.strokeStyle = C[(i + 2) % C.length]; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, -H - 18); g.quadraticCurveTo(i * 10, -H - 60, i * 46 + 5 * sin(tm * 2 + i), -H - 150); g.stroke(); } } g.restore();
  if (V.calmN) return; i = (t - 0.24) / 0.5; if (i > 0 && i < 1 && !p.front) { G.ring(g, x, y, R * (0.9 + 0.7 * G.out(i)), '#ffd0ea', (1 - i) * (1 - i), { w: 7 * (1 - i) + 1, sq: 0.45 }); G.debris(g, x, y, i, 6, '#6a5a50', { n: 12, r: R * 1.2, h: 46, s: 3.4 }); } if (!p.front) for (i = 0; i < 9; i++) { a = PI + PI * (i + 0.5) / 9; m = (tm * 0.55 + hs(i, 3)) % 1; G.flare(g, x + cos(a) * R, y + sin(a) * ry - H * 0.46 * m, 9, '#ffffff', al * sin(PI * m), tm); }
} });
// ── 이노스케: 흙먼지 속을 달려 지나가는 멧돼지 떼의 등 (머리는 먼지에 묻힌다)
P.p3_hump = function () { return bake('p3_hump', 96, 62, 48, 54, function (q) { var i, k = '#160e0a'; function bd(m) { q.beginPath(); q.moveTo(-38 - m, 2 + m); q.quadraticCurveTo(-44 - m, -22, -26, -30 - m); for (i = 0; i < 9; i++) { var x = -24 + i * 6.4, y = -32 - 9 * sin(PI * (i + 1) / 10); q.lineTo(x - 1.5, y - 8 - m - 4 * (i % 2)); q.lineTo(x + 2.4, y - m); } q.quadraticCurveTo(42 + m, -24, 42 + m, 2 + m); q.closePath(); } q.fillStyle = k; bd(2.4); q.fill(); q.fillStyle = lg(q, 0, -50, 0, 2, [0, '#c8a27a', 0.3, '#8a6242', 0.75, '#52341f', 1, '#2c1a10']); bd(0); q.fill(); q.strokeStyle = 'rgba(30,16,8,.6)'; q.lineWidth = 1.5; for (i = 0; i < 16; i++) { var X = -28 + 62 * hs(i, 1), Y = -26 + 22 * hs(i, 2); q.beginPath(); q.moveTo(X, Y); q.lineTo(X - 7, Y + 2.4); q.stroke(); } q.strokeStyle = 'rgba(255,230,196,.55)'; q.lineWidth = 2; q.beginPath(); q.moveTo(-22, -28); q.quadraticCurveTo(4, -43, 30, -29); q.stroke(); q.strokeStyle = k; q.lineWidth = 4.4; q.beginPath(); q.moveTo(-37, -20); q.quadraticCurveTo(-47, -27, -42, -33); q.stroke(); q.strokeStyle = '#8a6242'; q.lineWidth = 2; q.stroke(); }); };
K.w3.TR.p3_churn = function () { return bake('p3_churn', 232, 92, 24, 46, function (q) { var i, j, L; for (L = 0; L < 4; L++) { var y0 = -27 + L * 18; for (i = 0; i < 3; i++) { q.fillStyle = ['#a8845a', '#5a3c22', '#26150a'][i]; q.beginPath(); for (j = 0; j <= 40; j++) { var x = -6 + j * 4.8, w = (7.6 - i * 2.2) * Math.pow(sin(PI * (0.03 + 0.94 * j / 40)), 0.5); q[j ? 'lineTo' : 'moveTo'](x, y0 - w * (0.7 + 0.6 * hs(j, L + i * 7)) + 3 * sin(j * 0.5 + L)); } for (j = 40; j >= 0; j--) { x = -6 + j * 4.8; w = (7.6 - i * 2.2) * Math.pow(sin(PI * (0.03 + 0.94 * j / 40)), 0.5); q.lineTo(x, y0 + w * (0.7 + 0.6 * hs(j, L + 20 + i * 7)) + 3 * sin(j * 0.5 + L)); } q.fill(); } for (i = 0; i < 9; i++) { x = 6 + 180 * hs(i, L + 3); q.fillStyle = '#120a06'; q.beginPath(); q.ellipse(x, y0 - 2.6, 4.6, 2, 0, 0, 7); q.ellipse(x, y0 + 2.6, 4.6, 2, 0, 0, 7); q.fill(); q.fillStyle = '#c8a070'; q.beginPath(); q.arc(x + 9, y0 + (i % 2 ? 9 : -9), 2 + 2 * hs(i, 5), 0, 7); q.fill(); } } }); };
P.p3_dust = function () { return bake('p3_dust', 84, 64, 42, 34, function (q) { var i, m, C = []; for (i = 0; i < 15; i++) { var a = i * 2.39996, r = 22 * Math.sqrt(i / 15); C.push([cos(a) * r * 1.2, sin(a) * r * 0.72 + 3, 11 + 7 * hs(i, 1)]); } [['#6e5436', 2, 0], ['#a88558', 0, 0], ['#d0ae7e', -3.4, -2.6], ['#f0d8ae', -8, -5]].forEach(function (c) { C.forEach(function (b) { m = b[2] + c[1]; if (m > 0.5) disc(q, b[0] - 1, b[1] + c[2], m, c[0]); }); }); }); };
X.kind('p3_ino_herd', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떼가 한쪽에서 밀려와 줄 뒤를 지나간다. 앞머리는 늘 먼지에 묻히고, 지나간 땅은 헤집힌 골로 남는다
  var G = K.G, t = f * p.dur, s = p.s, n = V.lite ? 12 : 24, i, B = [], e, k, j, al = u01((p.dur - t) / 0.8), du = P.p3_dust(), q; if (!G || p.track.cancel) return; y -= 22; function puff(px, py, z, a) { put(g, du, px, py, z, null, a); }
  q = V.calmN ? 1 : u01(t / 1.1); g.save(); g.translate(x, y + 2); g.scale(s, 1); g.beginPath(); g.rect(-120, -50, 236 * q, 100); g.clip(); put(g, K.w3.TR.p3_churn(0), -96, 0, 1.06, 0.84, al); g.restore();
  for (i = 0; i < n; i++) { k = V.calmN ? 0.14 + 0.72 * ((i * 0.377) % 1) : (t - 0.095 * i - 0.06 * hs(i, 1)) / 0.95; if (k > 0 && k < 1) B.push([x + s * (-150 + 300 * k), y - 25 + 15 * ((i * 2) % 4) + 3 * hs(i, 6), i, k]); } B.sort(function (a, b) { return a[1] - b[1]; });
  B.forEach(function (b) { i = b[2]; j = V.calmN ? 0 : sin(t * 27 + i * 2); var z = 0.54 + 0.12 * hs(i, 4), Y0 = b[1] - 7 * abs(j); e = (V.calmN ? al : 1) * u01(b[3] * 7) * u01((1 - b[3]) * 7); puff(b[0] - s * 34, b[1] + 2, 0.46, 0.55 * e); g.save(); g.translate(b[0], Y0 + 6); g.rotate(s * 0.12 * j); put(g, P.p3_hump(), 0, 0, s * z, z, e); g.restore(); puff(b[0] + s * 23, b[1] - 3 - 3 * abs(j), 0.52 + 0.08 * sin(t * 20 + i), 0.94 * e); puff(b[0] + s * 10, b[1] + 8, 0.4, 0.85 * e); puff(b[0] - s * 12, b[1] + 9, 0.38, 0.75 * e); });
  if (V.calmN) return; for (i = 0; i < 12; i++) { e = (t - 0.15 - 0.2 * i) / 1.3; if (e > 0 && e < 1) puff(x + s * (-110 + 220 * ((i * 0.43) % 1)), y - 14 - 44 * e, 0.5 + 0.7 * e, 0.5 * (1 - e)); } if (t < 2.8) for (i = 0; i < 4; i++) { e = (t * 1.7 + i / 4) % 1; G.debris(g, x + (hs(i, Math.floor(t * 1.7 + i / 4)) - 0.5) * 180, y + 2, e, i + 3, '#7a5a3a', { n: 5, r: 34, h: 40, s: 3.4 }); }
} });
// ── 크리링: 산만 한 바위가 비스듬히 잘려 위쪽이 미끄러진다
P.p3_crag = function () { return bake('p3_crag', 200, 128, 100, 118, function (q) { var i, k = '#1c1610', V0 = [-84, 6, -74, -38, -54, -58, -44, -92, -14, -108, 16, -98, 40, -104, 58, -70, 76, -48, 88, 6]; q.lineJoin = 'round'; q.fillStyle = q.strokeStyle = k; q.lineWidth = 5; poly(q, V0); q.stroke(); q.fill(); q.fillStyle = '#9a8a70'; poly(q, V0); q.fill(); [['#d8c8a4', [-44, -92, -14, -108, 16, -98, -2, -64, -32, -56]], ['#c0ae8a', [-74, -38, -54, -58, -44, -92, -32, -56, -52, -18]], ['#b8a684', [-52, -18, -32, -56, -2, -64, 12, -24, -14, 6, -60, 6]], ['#7c6c54', [16, -98, 40, -104, 58, -70, 34, -46, -2, -64]], ['#66573f', [58, -70, 76, -48, 88, 6, 46, 6, 34, -46]], ['#8a785c', [-2, -64, 34, -46, 46, 6, -14, 6, 12, -24]]].forEach(function (p) { q.fillStyle = p[0]; poly(q, p[1]); q.fill(); }); q.strokeStyle = 'rgba(40,28,14,.55)'; q.lineWidth = 1.7; for (i = 0; i < 9; i++) { var x = -60 + 120 * hs(i, 1), y = -14 - 62 * hs(i, 2); q.beginPath(); q.moveTo(x, y); q.lineTo(x + 9, y + 7); q.lineTo(x + 7, y + 17); q.stroke(); } for (i = 0; i < 6; i++) { q.fillStyle = '#3c6a2a'; q.beginPath(); q.ellipse([-30, -60, 40, 66, -74, 8][i], [-102, -56, -101, -56, -34, -97][i], 11, 4.4, 0.1, 0, 7); q.fill(); q.fillStyle = '#7ab04a'; q.beginPath(); q.ellipse([-31, -61, 39, 65, -75, 7][i], [-103.6, -57.4, -102.6, -57.4, -35.4, -98.4][i], 8.6, 2.8, 0.1, 0, 7); q.fill(); } }); };
// 벤 자리는 적이 선 줄의 높이에 온다 (적 위쪽의 하늘이 아니라)
X.kind('p3_kr_split', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G ? G.out(u01(t / 0.2)) : 1, c = V.calmN ? 1 : G.io(u01((t - 0.5) / 0.9)), im = P.p3_crag(), j, e, hot = 1 - 0.8 * u01((t - 0.9) / 1.8); if (!G || p.track.cancel) return; y += 9; G.soft(g, x, y, 96, '#0c0a06', 0.55 * al, 0.35); G.glow(g, x, y - 50, 116, '#ffc83a', 0.5 * al); g.save(); g.translate(x, y + 60 * (1 - k)); for (j = 0; j < 2; j++) { g.save(); if (j) { g.translate(30 * c, -1 * c); g.rotate(0.05 * c); } g.beginPath(); if (j) { g.moveTo(-120, -55); g.lineTo(120, -5); g.lineTo(120, -160); g.lineTo(-120, -160); } else { g.moveTo(-120, -55); g.lineTo(120, -5); g.lineTo(120, 20); g.lineTo(-120, 20); } g.closePath(); g.clip(); put(g, im, 0, 0, 0.98, null, al); g.restore(); } put(g, P.p3_turf(), 0, 4, 0.84, 0.9, al); if (t > 0.3 || V.calmN) { g.globalAlpha = al * hot; g.globalCompositeOperation = 'lighter'; [['#ff8a1c', 9], ['#ffd24a', 5], ['#ffffff', 2]].forEach(function (w) { g.fillStyle = w[0]; poly(g, [-92, -49, 0, -30 - w[1] * 0.5, 96, -10, 0, -30 + w[1] * 0.5]); g.fill(); }); } g.restore(); if (V.calmN) return; e = u01((t - 0.24) / 0.3); if (e > 0 && e < 1) { j = -130 + 290 * e; G.glow(g, x + j, y - 30 + j * 0.208, 50, '#ffd24a', 1); g.save(); g.translate(x + j, y - 30 + j * 0.208); g.rotate(0.2); g.scale(1, 0.3); g.rotate(time * 30); g.fillStyle = '#ffb01c'; g.beginPath(); for (var i = 0; i < 24; i++) g[i ? 'lineTo' : 'moveTo'](cos(i * 0.2618) * (i % 2 ? 46 : 36), sin(i * 0.2618) * (i % 2 ? 46 : 36)); g.fill(); disc(g, 0, 0, 30, '#ffffff'); g.restore(); } e = u01((t - 0.6) / 0.9); if (e > 0 && e < 1) G.debris(g, x + 50, y - 30, e, 3, '#9a8a70', { n: 15, r: 90, h: 50, s: 4 }); G.embers(g, x, y - 20, 150, 90, tm, 8, '#ffe08a', V.lite ? 5 : 12, al * hot);
} });
// ── 스네이프: 은빛으로 빛나는 암사슴
P.p3_doe = function () { return bake('p3_doe', 190, 156, 95, 146, function (q) { var i, m; function rb(Pt, w) { q.lineCap = 'round'; q.lineJoin = 'round'; q.lineWidth = w; q.beginPath(); q.moveTo(Pt[0], Pt[1]); for (var j = 2; j < Pt.length; j += 2) q.lineTo(Pt[j], Pt[j + 1]); q.stroke(); } function all(o, c) { q.fillStyle = q.strokeStyle = c; q.beginPath(); q.moveTo(-50 - o, -74); q.quadraticCurveTo(-48, -92 - o, -18, -88 - o); q.quadraticCurveTo(6, -86 - o, 22, -92 - o); q.quadraticCurveTo(34, -104, 36 - o, -122); q.quadraticCurveTo(40, -134 - o, 52, -133 - o); q.lineTo(72 + o, -121); q.quadraticCurveTo(75 + o, -115, 68 + o, -113 + o); q.lineTo(54, -112 + o); q.quadraticCurveTo(50 + o, -92, 40 + o, -74); q.quadraticCurveTo(28, -56 + o, 2, -58 + o); q.quadraticCurveTo(-26, -58 + o, -38, -54 + o); q.quadraticCurveTo(-54 - o, -58, -50 - o, -74); q.closePath(); q.fill(); [[34, -76, 52, -54, 44, -30], [26, -66, 62, -50, 70, -30], [-42, -66, -58, -40, -48, -8], [-34, -62, -36, -36, -62, -12]].forEach(function (l) { rb(l, 7.4 + o * 2); rb([l[2], l[3], l[4], l[5]], 4.6 + o * 2); }); q.beginPath(); q.moveTo(40 - o, -128); q.quadraticCurveTo(20 - o, -146 - o, 24 - o, -138); q.quadraticCurveTo(28, -124 + o, 44, -122 + o); q.fill(); q.beginPath(); q.moveTo(48 - o, -130); q.quadraticCurveTo(44 - o, -150 - o, 51, -148 - o); q.quadraticCurveTo(58 + o, -138, 56, -128); q.fill(); q.beginPath(); q.moveTo(-48, -80); q.quadraticCurveTo(-64 - o, -90 - o, -60 - o, -76); q.quadraticCurveTo(-58, -68 + o, -48, -68 + o); q.fill(); } q.globalAlpha = 0.12; for (m = 11; m > 3; m -= 2) all(m, '#8ab4ff'); q.globalAlpha = 1; all(2, '#5a78c8'); all(0, lg(q, 0, -140, 0, -6, [0, '#ffffff', 0.5, '#dce8ff', 1, '#9ab8f4'])); q.globalAlpha = 0.9; q.strokeStyle = 'rgba(110,140,220,.7)'; rb([-36, -70, -20, -64, 2, -66], 1.6); rb([26, -84, 34, -76, 32, -68], 1.6); q.fillStyle = '#3a4a8a'; q.beginPath(); q.ellipse(56, -124, 2.6, 3, 0.3, 0, 7); q.fill(); disc(q, 55.2, -125, 1, '#ffffff'); disc(q, 71, -117, 1.8, '#5a78c8'); q.fillStyle = '#ffffff'; for (i = 0; i < 9; i++) disc(q, -34 + i * 6.4, -80 + 6 * hs(i, 1), 1.3 + hs(i, 2), '#ffffff'); }); };
X.kind('p3_sn_doe', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 은빛 암사슴이 안개 속에서 걸어 나와 멈춰 선다. 둘레에 은빛 고리와 별빛이 번진다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01(t / 0.35) * u01((p.dur - t) / 1), k = V.calmN ? 1 : G ? G.out(u01(t / 0.9)) : 1, i, e, s = p.s || 1, hp = V.calmN ? 0 : 20 * sin(PI * u01(t / 0.8)), X0 = x - s * 74 * (1 - k); if (!G || p.track.cancel) return; y -= 12; G.glow(g, x, y - 60, 150, '#9abcff', 0.75 * al); G.glow(g, x, y - 76, 80, '#ffffff', 0.5 * al); for (i = 0; i < 3; i++) { e = (tm * 0.35 + i / 3) % 1; G.ring(g, x, y + 2, 20 + 92 * e, '#dce8ff', al * (1 - e) * 0.8, { w: 2.6 * (1 - e) + 0.5, sq: 0.36 }); } if (!V.calmN && t < 1) for (i = 3; i > 0; i--) put(g, P.p3_doe(), X0 - s * i * 17 * (1 - k), y - hp, s * 0.74, 0.74, al * 0.18 * (1 - t)); put(g, K.w3.lit(P.p3_doe(), 0.15), X0, y - hp + 1.4 * sin(tm * 2), s * 0.74, 0.74, al); if (V.calmN) return; for (i = 0; i < (V.lite ? 8 : 22); i++) { e = (tm * 0.3 + hs(i, 1)) % 1; G.flare(g, x + (hs(i, 2) - 0.5) * 210, y + 14 - 120 * e, 3 + 5 * hs(i, 3), i % 3 ? '#dce8ff' : '#ffffff', al * sin(PI * e), 0); }
} });
// ── 최무선: 구멍마다 불화살을 꽂은 커다란 화차
P.p3_hwacha = function () { return bake('p3_hwacha', 176, 118, 88, 108, function (q) { var i, j, s, k = '#1e0e06', W = [0, '#e0a060', 0.5, '#a8683a', 1, '#5c3216']; for (s = -1; s <= 1; s += 2) { q.save(); q.translate(s * 62, -25); disc(q, 0, 0, 27, k); disc(q, 0, 0, 24.6, '#b87840'); disc(q, 0, 0, 19, k); for (i = 0; i < 8; i++) { q.save(); q.rotate(i * 0.7854); q.fillStyle = '#c8884a'; q.fillRect(-2, -21, 4, 21); q.restore(); } disc(q, 0, 0, 7, k); disc(q, 0, 0, 5, '#ffcf5a'); q.restore(); } q.fillStyle = k; poly(q, [-58, -102, 58, -102, 52, -26, -52, -26]); q.fill(); q.fillStyle = lg(q, 0, -100, 0, -26, W); poly(q, [-55, -99, 55, -99, 49, -29, -49, -29]); q.fill(); q.fillStyle = 'rgba(255,230,180,.5)'; q.fillRect(-54, -99, 108, 2.4); for (j = 0; j < 6; j++) for (i = 0; i < 9; i++) { var x = (-44 + i * 11) * (1 - j * 0.018), y = -91 + j * 11; disc(q, x, y, 4.5, k); disc(q, x, y, 3.5, '#e83a22'); q.fillStyle = '#f4f6fa'; poly(q, [x - 2.5, y + 1.6, x, y - 3.4, x + 2.5, y + 1.6]); q.fill(); } q.fillStyle = k; q.fillRect(-54, -28, 108, 11); q.fillStyle = '#c8884a'; q.fillRect(-52, -26, 104, 6.6); for (i = 0; i < 7; i++) disc(q, -45 + i * 15, -22.6, 2, '#ffcf5a'); q.fillStyle = k; poly(q, [-34, -18, 34, -18, 22, 4, -22, 4]); q.fill(); q.fillStyle = '#8a5028'; poly(q, [-31, -16, 31, -16, 20, 2, -20, 2]); q.fill(); for (s = -1; s <= 1; s += 2) { q.fillStyle = k; q.fillRect(s * 56 - 1.3, -124, 2.6, 30); } }); };
X.kind('p3_cm_cart', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 박자마다 한 줄씩 불을 뿜어 불화살 떼를 하늘로 올린다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = Math.min(1, t * 6) * u01((p.dur - t) / 0.6), k = V.calmN ? 1 : G ? G.back(u01(t / 0.35)) : 1, i, j, e, h = 0, B = p.B, s = p.s; if (!G || p.track.cancel) return; y -= 10; for (i = 0; i < B.length; i++) { e = t - B[i] + 0.5; if (e > 0 && e < 0.3) h = 1 - e / 0.3; } G.glow(g, x, y - 56, 84 + 40 * h, '#ff8a2a', (0.35 + 0.6 * h) * al); put(g, P.p3_hwacha(), x - s * 5 * h, y + 2 * h + 40 * (1 - k), 0.88, null, al); if (V.calmN) return; for (i = 0; i < B.length; i++) { e = (t - B[i] + 0.5) / 0.62; if (e <= 0 || e >= 1) continue; for (j = 0; j < (V.lite ? 5 : 12); j++) { var X0 = x - 38 + 76 * hs(i * 13 + j, 1), q = Math.max(0, e - 0.1 * hs(j, 2)), Y0 = y - 50 - 30 * hs(j, 3) - 190 * q, dx = s * 46 * q + (hs(j, 4) - 0.5) * 60 * q; if (e < 0.3) G.flare(g, X0, y - 50 - 30 * hs(j, 3), 15, '#fff0b0', al * (1 - e / 0.3), j); G.streak(g, X0 + dx * 0.72, Y0 + 32, X0 + dx, Y0, 4.4, '#ff8a2a', al * (1 - e)); G.streak(g, X0 + dx * 0.86, Y0 + 14, X0 + dx, Y0, 2, '#fffbe0', al * (1 - e)); } if (e < 0.9) for (j = 0; j < 4; j++) G.soft(g, x - 40 + 27 * j, y - 30 - 34 * e, 12 + 18 * e, '#c8b8a8', 0.4 * (1 - e) * al, 0.8); }
} });
// ── 키자루: 하늘에서 내려와 꽂힌 빛의 칼과 그 뒤의 여덟 잎 거울
P.p3_relic = function () { return bake('p3_relic', 200, 132, 100, 122, function (q) { var i, a, k = '#5a3204', cy = -66; q.fillStyle = 'rgba(255,226,90,.16)'; for (i = 0; i < 16; i++) { a = i * 0.3927 + 0.1; poly(q, [cos(a - 0.05) * 30, cy + sin(a - 0.05) * 30, cos(a - 0.03) * 98, cy + sin(a - 0.03) * 54, cos(a + 0.03) * 98, cy + sin(a + 0.03) * 54, cos(a + 0.05) * 30, cy + sin(a + 0.05) * 30]); q.fill(); } [[3, k], [0, '#ffc62a'], [-3.4, '#fff3b0']].forEach(function (c) { for (i = 0; i < 8; i++) { a = i * 0.7854 + 0.3927; disc(q, cos(a) * 36, cy + sin(a) * 36, 15 + c[0], c[1]); } disc(q, 0, cy, 42 + c[0], c[1]); }); disc(q, 0, cy, 37, k); q.fillStyle = lg(q, -30, cy - 30, 30, cy + 30, [0, '#ffffff', 0.35, '#ffe88a', 0.7, '#f0a82a', 1, '#ffe07a']); q.beginPath(); q.arc(0, cy, 35, 0, 7); q.fill(); for (i = 0; i < 8; i++) { a = i * 0.7854; disc(q, cos(a) * 29, cy + sin(a) * 29, 3.2, k); disc(q, cos(a) * 29, cy + sin(a) * 29, 2.1, '#fff8d0'); } q.strokeStyle = 'rgba(255,255,255,.9)'; q.lineWidth = 3; q.beginPath(); q.arc(0, cy, 22, 3.4, 4.9); q.stroke(); [-1, 1].forEach(function (s) { q.save(); q.translate(s * 74, cy + 8); q.scale(s, 1); [[2.6, k], [0, '#ffd23a'], [-3.4, '#fffbe0']].forEach(function (c) { var m = c[0]; q.fillStyle = c[1]; q.beginPath(); q.arc(0, -8, 12 + m, 0, 7); q.fill(); q.beginPath(); q.moveTo(-12 - m, -8); q.quadraticCurveTo(-14 - m, 16 + m, 10 + m, 22 + m); q.quadraticCurveTo(-1, 10, 11 + m, -5); q.fill(); }); disc(q, 0, -9, 3.4, k); q.restore(); }); function bl(m) { poly(q, [-7 - m, -96, -9 - m, -30, 0, 6 + m * 1.6, 9 + m, -30, 7 + m, -96]); } q.fillStyle = k; bl(2.6); q.fill(); q.fillStyle = lg(q, -9, 0, 9, 0, [0, '#ffffff', 0.48, '#fff6c4', 0.52, '#ffd84a', 1, '#f0a01c']); bl(0); q.fill(); q.fillStyle = k; poly(q, [-25, -102, 25, -102, 20, -92, -20, -92]); q.fill(); q.fillStyle = '#ffcf3a'; poly(q, [-22, -100, 22, -100, 18, -94, -18, -94]); q.fill(); q.fillStyle = k; q.fillRect(-5, -120, 10, 20); q.fillStyle = '#fff0a0'; q.fillRect(-3, -118, 6, 17); disc(q, 0, -119, 5.4, k); disc(q, 0, -119, 3.6, '#ffffff'); }); };
K.w3.TR.p3_halo = function (h) { return bake('p3_halo' + h, 216, 146, 108, 73, function (q) { q.scale(1, 0.66); var i, a; if (!h) { q.fillStyle = 'rgba(70,46,6,.5)'; q.beginPath(); q.arc(0, 0, 98, 0, 7); q.fill(); } else q.globalCompositeOperation = 'lighter'; [96, 70].forEach(function (r, j) { q.strokeStyle = h ? '#ffb01c' : '#3a2604'; q.lineWidth = h ? 5 : 7; q.globalAlpha = h ? 0.5 : 0.9; q.beginPath(); q.arc(0, 0, r, 0, 7); q.stroke(); if (h) { q.globalAlpha = 1; q.strokeStyle = '#fff6c0'; q.lineWidth = 1.8; q.stroke(); } }); for (i = 0; i < 16; i++) { a = i * 0.3927; var r1 = i % 2 ? 92 : 68, w = i % 2 ? 0.05 : 0.09; q.globalAlpha = 1; q.fillStyle = h ? i % 2 ? '#ffd24a' : '#fff0a8' : '#4a3208'; poly(q, [cos(a) * r1, sin(a) * r1, cos(a + w) * 24, sin(a + w) * 24, cos(a) * 14, sin(a) * 14, cos(a - w) * 24, sin(a - w) * 24]); q.fill(); } }); }; K.w3.TR.p3_halo.hot = 1;
})();
// ═════════ 셋째 몫 각성의 한 바퀴: 손오반의 구멍 난 산 · 코비의 닻 · 젠이츠의 번개비 · 덴데의 별나라 나무 · 샹크스의 갈라진 하늘 · 징베의 고래상어 떼 · 헤르미온느의 나는 책 ═════════
//   벽처럼 서는 것보다 하늘 · 쏟아지는 것 · 지나가는 것으로 기본과 갈라놓는다
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); }
function off(p) { return p.track && p.track.cancel; }
// 구름 한 덩이 (k 0 잿빛 금 · 1 검붉음): 위는 밝고 밑은 어둡다
function p3Cloud(k) { return bake('p3_cloud' + k, 150, 76, 75, 40, function (q) { var i, C = [], D = [['#14121c', '#2e2a38', '#5a5058', '#d8b45a'], ['#0c0306', '#2a0a10', '#54141e', '#c03a48']][k]; for (i = 0; i < 17; i++) { var x = -56 + 7 * i; C.push([x, 6 - 17 * sin(PI * i / 16) * hs(i, 1), 11 + 10 * sin(PI * i / 16) * (0.6 + 0.5 * hs(i, 2))]); } [[2, 0], [0, -1], [-4, -4.5], [-11.5, -9.5]].forEach(function (c, m) { C.forEach(function (b) { var r = b[2] + c[0]; if (r > 0.6) disc(q, b[0], b[1] + c[1], r, D[m]); }); }); }); }
// ── 손오반: 빛줄기의 끝에 선 산과, 빛줄기가 지나간 바로 그 줄에 뚫린 구멍 (원점 = 구멍의 가운데)
//   side 1 = 옆으로 쏠 때: 구멍은 옆에서 본 좁은 타원. side 0 = 위아래로 쏠 때: 둥근 구멍
function p3Ridge(side) { return bake('p3_ridge' + side, 224, 180, 112, 122, function (q) { var i, a, H = [-104, 50, -88, 10, -74, 16, -60, -40, -48, -32, -28, -84, -10, -70, 9, -112, 28, -80, 40, -90, 59, -38, 71, -44, 88, 6, 104, 50], rx = side ? 17 : 33, ry = 34; function ln(m) { q.beginPath(); q.moveTo(-106 - m, 56); for (i = 0; i < H.length; i += 2) q.lineTo(H[i], H[i + 1] - m); q.lineTo(106 + m, 56); q.closePath(); } q.fillStyle = '#1a1420'; ln(2.6); q.fill(); q.fillStyle = lg(q, 0, -112, 0, 54, [0, '#b8a8c8', 0.4, '#7a6c96', 1, '#443e62']); ln(0); q.fill(); q.save(); ln(0); q.clip(); [[-60, -40], [-28, -84], [9, -112], [40, -90], [71, -44], [-88, 10]].forEach(function (p) { q.fillStyle = 'rgba(24,18,44,.42)'; poly(q, [p[0], p[1], p[0] + 11, p[1] + 30, p[0] + 4, p[1] + 58, p[0] + 34, 56, p[0] + 52, 56]); q.fill(); q.fillStyle = '#f4f0ff'; poly(q, [p[0], p[1] - 2, p[0] + 12, p[1] + 16, p[0] + 5, p[1] + 12, p[0] + 1, p[1] + 20, p[0] - 5, p[1] + 12, p[0] - 12, p[1] + 18]); q.fill(); }); q.restore(); q.strokeStyle = '#1a1420'; q.lineJoin = 'round'; for (i = 0; i < 13; i++) { a = i * 0.4833 + 0.3 * hs(i, 3); var r = 14 + 18 * hs(i, 4); q.lineWidth = 2.6; q.beginPath(); q.moveTo(cos(a) * (rx + 4), sin(a) * (ry + 4)); q.lineTo(cos(a + 0.12) * (rx + r * 0.55), sin(a + 0.12) * (ry + r * 0.55)); q.lineTo(cos(a) * (rx + r), sin(a) * (ry + r)); q.stroke(); } q.fillStyle = '#5a1604'; q.beginPath(); for (i = 0; i < 26; i++) { a = i * 0.24166; r = 5.5 + 4 * hs(i, 7); q[i ? 'lineTo' : 'moveTo'](cos(a) * (rx + r), sin(a) * (ry + r)); } q.fill(); function el(k, c) { q.fillStyle = c; q.beginPath(); q.ellipse(0, 0, rx + k, ry + k, 0, 0, 7); q.fill(); } el(4, '#ff5a14'); el(2, '#ffc02a'); el(0.4, '#fff6b8'); q.save(); q.beginPath(); q.ellipse(0, 0, rx - 1.2, ry - 1.6, 0, 0, 7); q.clip(); q.fillStyle = lg(q, 0, -ry, 0, ry, [0, '#3a78d8', 0.55, '#9ad0ff', 1, '#fff6d8']); q.fillRect(-rx, -ry, rx * 2, ry * 2); if (side) { q.fillStyle = lg(q, -rx, 0, 0, 0, [0, 'rgba(70,24,10,.95)', 1, 'rgba(160,70,24,.2)']); q.beginPath(); q.ellipse(-5, 0, rx, ry + 2, 0, 0, 7); q.ellipse(4.6, 0, rx - 1, ry, 0, 0, 7, true); q.fill('evenodd'); } q.fillStyle = '#ffffff'; (side ? [[-3, 13, 6], [5, 10, 7.4], [12, 15, 5]] : [[-12, 13, 8], [-2, 9, 9.4], [8, 13, 8], [16, 16, 5]]).forEach(function (b) { q.beginPath(); q.arc(b[0], b[1], b[2], 0, 7); q.fill(); }); q.restore(); q.globalCompositeOperation = 'destination-out'; q.fillStyle = lg(q, 0, 34, 0, 57, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(-112, 34, 224, 26); [-1, 1].forEach(function (s) { q.fillStyle = lg(q, s * 110, 0, s * 78, 0, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(s > 0 ? 78 : -112, -122, 34, 182); }); }); }
X.kind('p3_gh_ridge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // (x, y) = 빛줄기가 나간 자리. 골이 끝나는 곳에 구멍이 오게 세운다
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01((p.dur - t) / 0.7), k = V.calmN ? 1 : G ? G.back(u01(t / 0.28)) : 1, side = abs(p.ca) > abs(p.sa) ? 1 : 0, e, i, X0, Y0, s = p.ca < 0 ? -1 : 1, D = p.len - 2; if (!G || off(p)) return; X0 = x + p.ca * D; Y0 = y + p.sa * D + 5; if (!p.up) G.glow(g, X0, Y0, 96, '#ffc83a', 0.6 * al); g.save(); g.translate(X0, Y0 + 48 * (1 - k)); g.scale(s, 1); if (p.up) { g.beginPath(); if (side) g.rect(0, -140, 130, 210); else g.rect(-130, p.sa < 0 ? -140 : 0, 260, 140); g.ellipse(0, 0, (side ? 17 : 33) + 11, 45, 0, 0, 7); g.clip(); } put(g, p3Ridge(side), 0, 0, 0.7 + 0.3 * k, k, al); g.restore(); if (!p.up) return;      // 산기슭은 골 밑에 (up 없이), 구멍과 그 너머는 골 위에 (up) 그린다: 골이 구멍으로 이어진다
  e = 0.55 + 0.45 * (1 - u01((t - 0.8) / 2)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * e * 0.55; g.fillStyle = '#ffe89a'; if (side) { poly(g, [X0 + s * 10, Y0 - 24, X0 + s * 92, Y0 - 46, X0 + s * 92, Y0 + 46, X0 + s * 10, Y0 + 24]); g.globalAlpha *= 0.5; g.fill(); } g.restore(); G.flare(g, X0, Y0 - 12, 17 + 4 * sin(tm * 5), '#fffbe0', al * e, tm * 0.3); if (V.calmN) return;
  e = t / 0.6; if (e < 1) { G.debris(g, X0, Y0, e, 5, '#8a7ca4', { n: 15, r: 88, h: 60, s: 4.4 }); G.ring(g, X0, Y0, 12 + 70 * G.out(e), '#fff0b0', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: side ? 1.3 : 1 }); } for (i = 0; i < 7; i++) { e = (t * 0.7 + hs(i, 1)) % 1; G.soft(g, X0 + (hs(i, 2) - 0.5) * 50, Y0 - 24 - 44 * e, 7 + 9 * e, '#d8d0e0', 0.35 * sin(PI * e) * al, 0.8); }
} });
// ── 코비: 하늘에서 떨어져 땅에 박힌 커다란 닻과 갈매기
P.p3_anchor = function () { return bake('p3_anchor', 150, 132, 75, 120, function (q) { var i, k = '#0c1420', C = [[0, k], [3, '#4a627e'], [6, '#9ab4cc'], [9.6, '#e4f0fa']]; q.save(); q.rotate(0.16); C.forEach(function (c) { var m = c[0]; q.fillStyle = q.strokeStyle = c[1]; q.lineCap = 'round'; q.lineJoin = 'round'; q.lineWidth = Math.max(1.2, 17 - m * 1.7); q.beginPath(); q.moveTo(0, -84); q.lineTo(0, -12); q.stroke(); q.beginPath(); q.moveTo(-29, -76); q.lineTo(29, -76); q.stroke(); q.beginPath(); q.arc(0, -100, 12.5, 0, 7); q.stroke(); q.beginPath(); q.moveTo(-50, -38); q.quadraticCurveTo(-42, -4, 0, -8); q.quadraticCurveTo(42, -4, 50, -38); q.stroke(); }); [-1, 1].forEach(function (s) { q.fillStyle = k; poly(q, [s * 52, -66, s * 70, -32, s * 50, -37, s * 33, -28]); q.fill(); q.fillStyle = '#9ab4cc'; poly(q, [s * 52, -60, s * 64, -36, s * 50, -40, s * 39, -33]); q.fill(); q.fillStyle = '#e4f0fa'; poly(q, [s * 52, -60, s * 50, -40, s * 39, -33]); q.fill(); disc(q, s * 31, -76, 7, k); disc(q, s * 31, -76, 4.6, '#ffd24a'); }); for (i = 0; i < 9; i++) { var t = i / 8, x = 14 + 52 * t, y = -102 + 26 * sin(t * 3) - 20 * t; q.strokeStyle = k; q.lineWidth = 6; q.beginPath(); q.ellipse(x, y, 6.4, 3.8, i % 2 ? 0.9 : -0.3, 0, 7); q.stroke(); q.strokeStyle = '#a8bcd0'; q.lineWidth = 2.8; q.stroke(); } q.restore(); for (i = 0; i < 9; i++) { x = -52 + i * 13; var s = 6 + 6 * hs(i, 5); q.fillStyle = k; poly(q, [x - s - 1, 9, x - s * 0.5, -s, x + s * 0.5, -s * 0.8, x + s + 1, 9]); q.fill(); q.fillStyle = i % 2 ? '#a8865a' : '#7e603c'; poly(q, [x - s + 1, 7, x - s * 0.4, -s + 2, x + s * 0.4, -s * 0.7 + 2, x + s - 1, 7]); q.fill(); } }); };
X.kind('p3_kb_gull', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01(t / 0.4) * u01((p.dur - t) / 0.7), i; if (!G) return; for (i = 0; i < 7; i++) { var a = tm * 0.9 + i * 0.9, X0 = x + cos(a) * (62 + 16 * hs(i, 1)), Y0 = y - 78 + sin(a) * 17 - 12 * hs(i, 2), w = V.calmN ? 0.3 : sin(time * 9 + i * 2), z = 0.8 + 0.5 * hs(i, 3) + 0.2 * sin(a); g.save(); g.globalAlpha = al; g.translate(X0, Y0); g.scale(z * (sin(a) > 0 ? -1 : 1), z); g.lineCap = 'round'; [['#16243a', 4.6], ['#ffffff', 2.8]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); g.moveTo(-13, -5 * w - 1); g.quadraticCurveTo(-6, -7 * w - 3, 0, 0); g.quadraticCurveTo(6, -7 * w - 3, 13, -5 * w - 1); g.stroke(); g.beginPath(); g.moveTo(-3, 1); g.lineTo(5, 1); g.stroke(); }); g.fillStyle = '#ffb02a'; g.fillRect(6, 0, 3, 1.6); g.restore(); } } });
// ── 젠이츠: 금빛 먹구름이 깔리고 번개가 비처럼 쏟아진다
X.kind('p3_zn_storm', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01(t / 0.25) * u01((p.dur - t) / 0.7), i, e, n, sd; if (!G || off(p)) return; for (i = 0; i < 9; i++) { var c = [[-96, -94, 1], [96, -96, 1], [-50, -106, 1.14], [52, -108, 1.14], [0, -112, 1.24], [-74, -78, 0.8], [76, -78, 0.8], [-24, -84, 0.9], [28, -86, 0.9]][i]; put(g, p3Cloud(0), x + c[0] * (1.5 - 0.5 * u01(t / 0.4)) + 4 * sin(tm * 0.9 + i), y + c[1] + 2 * sin(tm * 1.3 + i * 2), c[2] * (i % 2 ? -1 : 1), c[2], al); }
  n = V.lite ? 4 : 8; for (i = 0; i < n; i++) { e = V.calmN ? (i % 2 ? 0.1 : 1) : (t * 1.5 + hs(i, 1)) % 1; if (e > 0.42 || t > p.dur - 0.5) continue; sd = V.calmN ? 0 : Math.floor(t * 1.5 + hs(i, 1)); var X0 = x + (hs(i, sd + 3) - 0.5) * 210, Y1 = y + (hs(i, sd + 7) - 0.45) * 74, a = (1 - e / 0.42) * al; G.bolt(g, X0 + (hs(i, sd + 9) - 0.5) * 40, y - 86, X0, Y1, i % 2 ? '#ffe86a' : '#ffffff', a, sd * 7 + i + (e > 0.14 ? 50 : 0), { w: 3.6, jit: 11, segs: 10, fork: 3 }); G.glow(g, X0, Y1, 30, '#ffe24a', a, 0.6); G.ring(g, X0, Y1 + 2, 4 + 34 * e, '#fff6b0', a, { w: 2.4, sq: 0.5 }); G.glow(g, X0, y - 90, 50, '#ffffff', 0.6 * a, 0.6); }
} });
// ── 덴데: 하늘을 이고 선 별나라의 나무 셋
P.p3_ajisa = function () { return bake('p3_ajisa', 220, 124, 110, 112, function (q) { var i, k = '#0a2a30'; [[-66, 76, 25, -0.06], [60, 70, 23, 0.07], [0, 84, 32, 0]].forEach(function (T, n) { var x0 = T[0], h = T[1], R = T[2], x1 = x0 + T[3] * h; [[k, 7], ['#a87c50', 4.4], ['#e0b888', 1.4]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.lineCap = 'round'; q.beginPath(); q.moveTo(x0, 4); q.quadraticCurveTo(x0 + (n - 1) * 5, -h * 0.5, x1, -h + 8); q.stroke(); }); disc(q, x1, -h, R + 2.6, k); q.fillStyle = rg(q, x1 - R * 0.3, -h - R * 0.4, 2, R * 1.4, [0, '#d8fff4', 0.35, '#5ad8c8', 0.75, '#1e96a4', 1, '#0e5a74']); q.beginPath(); q.arc(x1, -h, R, 0, 7); q.fill(); q.save(); q.beginPath(); q.arc(x1, -h, R, 0, 7); q.clip(); for (i = 0; i < 46; i++) { var a = i * 2.39996, r = R * Math.sqrt(i / 46), px = x1 + cos(a) * r, py = -h + sin(a) * r; q.strokeStyle = i % 3 ? 'rgba(220,255,246,.55)' : 'rgba(8,70,90,.5)'; q.lineWidth = 1.4; q.beginPath(); q.arc(px, py, 3.6, 0.3 + a, 2.6 + a); q.stroke(); } q.restore(); for (i = 0; i < 7; i++) { var gx = x0 - 15 + i * 5; q.fillStyle = i % 2 ? '#2a9a8a' : '#5ad0a8'; poly(q, [gx - 3, 6, gx + (i - 3) * 1.4, -8 - 6 * hs(i, n), gx + 3, 6]); q.fill(); } }); }); };
// ── 샹크스: 기세에 하늘의 구름이 둘로 갈라진다
X.kind('p3_sh_sky', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01(t / 0.2) * u01((p.dur - t) / 0.8), o = V.calmN ? 1 : G ? G.out(u01((t - 0.25) / 0.7)) : 1, i, j, s, sd = Math.floor(tm * 12), T = y - 98, B = y - 26, mid = []; if (!G || off(p)) return; for (i = 0; i <= 8; i++) mid.push([x + (hs(i, 2) - 0.5) * 20, T - 74 + (B - T + 78) * i / 8]);
  for (i = 0; i < 3; i++) { var w = [46, 28, 13][i] * o; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * [0.35, 0.6, 1][i]; g.fillStyle = ['#ff1a2a', '#ff6a5a', '#ffffff'][i]; g.beginPath(); mid.forEach(function (m, j) { g[j ? 'lineTo' : 'moveTo'](m[0] - w * (1 - j / 8.4), m[1]); }); for (j = 8; j >= 0; j--) g.lineTo(mid[j][0] + w * (1 - j / 8.4), mid[j][1]); g.fill(); g.restore(); } G.glow(g, x, T + 10, 120, '#ff2a3a', 0.7 * al * o);
  for (j = 0; j < 3; j++) for (s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) { var d = 30 + i * 52 + (j % 2) * 14 + o * (52 - j * 12); put(g, p3Cloud(1), x + s * d + 3 * sin(tm + i + j), T + 8 + j * 24 - i * 4, s * (1.02 - 0.1 * j), 1 - 0.1 * j, al); }
  if (V.calmN) return; for (i = 0; i < (V.lite ? 2 : 5); i++) { if (hs(sd, i) < 0.4) continue; s = i % 2 ? 1 : -1; var X0 = x + s * (20 + 90 * hs(sd, i + 9)); G.bolt(g, mid[2 + i % 4][0], mid[2 + i % 4][1], X0, T + 90 * hs(sd, i + 19) + 20, i % 3 ? '#ff4a5a' : '#1a0408', al, sd + i, { w: 2.6, jit: 10, segs: 8, fork: 3 }); } if (t < 0.5) G.ring(g, x, T + 30, 10 + 150 * G.out(t / 0.5), '#ffd0d4', 1 - t / 0.5, { w: 7 * (1 - t / 0.5) + 1, sq: 0.5 });
} });
// ── 징베: 물길을 타고 하늘을 헤엄쳐 지나가는 고래상어 셋
X.kind('p3_jb_pod', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01(t / 0.3) * u01((p.dur - t) / 0.7), i, j, s = p.s, im = K.w3.whale && K.w3.whale(), k, Q; if (!G || !im) return; for (j = 0; j < 3; j++) { g.save(); g.globalAlpha = al * [0.5, 0.75, 0.9][j]; g.strokeStyle = ['#1c6cc4', '#5ab8f0', '#e6f8ff'][j]; g.lineWidth = [30, 17, 3][j]; g.lineCap = 'round'; g.beginPath(); for (i = 0; i <= 18; i++) { k = i / 18; g[i ? 'lineTo' : 'moveTo'](x - 150 + 300 * k, y - 66 - 17 * sin(k * 7 - tm * 2.4 * s) + (j === 2 ? -9 : 0)); } g.stroke(); g.restore(); }
  [[-0.1, -92, 0.62], [0.28, -48, 0.72], [0.02, -66, 1.02]].forEach(function (o, i) { k = V.calmN ? 0.34 + 0.24 * i : (t / p.dur) * 0.88 + o[0]; var X0 = x + s * (-190 + 380 * k), a = 0.13 * cos(k * 9 + i); g.save(); g.translate(X0, y + o[1] + 9 * sin(k * 9 + i)); g.scale(s, 1); g.rotate(a); g.globalAlpha *= al; g.scale(o[2] * 0.8, o[2] * 0.8 * (1 + 0.05 * sin(tm * 6 + i))); g.drawImage(im[0], -im[1] / 2, -im[2] / 2, im[1], im[2]); g.restore(); if (!V.calmN) for (j = 0; j < 5; j++) { Q = (t * 1.3 + hs(i, j)) % 1; disc(g, X0 - s * (26 + 40 * Q) * o[2], y + o[1] + 12 * (hs(j, i + 4) - 0.5) + 26 * Q * Q, (2.6 - 2 * Q), 'rgba(220,244,255,' + (0.9 * al * (1 - Q)).toFixed(2) + ')'); } });
} });
// ── 헤르미온느: 날개처럼 책장을 펄럭이며 도는 책 떼
function p3Book(k) { return bake('p3_book' + k, 50, 34, 25, 20, function (q) { var s, i, C = ['#a82a2a', '#2a5aa8', '#2a8a4a', '#8a4ab0'][k >> 2], h = [-11, -4, 3, 7][k & 3]; for (s = -1; s <= 1; s += 2) { [['#1a1008', 2.4, 0], [C, 1, 0], ['#fff8e0', -0.6, -1.6], ['#ffffff', -1.6, -3.4]].forEach(function (c) { var m = c[1]; q.fillStyle = c[0]; q.beginPath(); q.moveTo(0, 7 + m + c[2]); q.quadraticCurveTo(s * 9, h * 0.5 + 9 + m + c[2], s * (20 + m), h + 7 + m + c[2]); q.lineTo(s * (20 + m), h - 6 - m + c[2]); q.quadraticCurveTo(s * 9, h * 0.5 - 6 - m + c[2], 0, -5 - m + c[2]); q.fill(); }); q.strokeStyle = 'rgba(120,100,70,.7)'; q.lineWidth = 0.9; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(s * 3, -3.6 + i * 2.8); q.quadraticCurveTo(s * 9, h * 0.5 - 5.4 + i * 2.8, s * 17, h - 5.6 + i * 2.8); q.stroke(); } } }); }
X.kind('p3_hm_books', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01(t / 0.3) * u01((p.dur - t) / 0.8), k = V.calmN ? 1 : G ? G.out(u01(t / 0.8)) : 1, n = V.lite ? 10 : 20, i, B = []; if (!G || off(p)) return; G.glow(g, x, y - 66, 130, '#ffd66a', 0.6 * al); for (i = 0; i < 2; i++) { g.save(); g.translate(x, y - 58 + i * -22); g.scale(1, 0.34); g.rotate(tm * (i ? -0.7 : 0.7)); g.globalAlpha = al; g.strokeStyle = i ? '#fff6dc' : '#ffd66a'; g.lineWidth = 3; g.setLineDash([16, 9]); g.beginPath(); g.arc(0, 0, (98 - i * 26) * k, 0, 7); g.stroke(); g.restore(); } for (i = 0; i < n; i++) { var a = tm * (1.5 - 0.3 * (i % 3)) + i * 2.39996, R = (40 + 64 * hs(i, 1)) * k; B.push([x + cos(a) * R, y - 30 - 76 * hs(i, 2) * k + sin(a) * R * 0.3, i, sin(a)]); } B.sort(function (a, b) { return a[3] - b[3]; }); B.forEach(function (b) { i = b[2]; var w = V.calmN ? 1 : [0, 1, 2, 3, 2, 1][Math.floor(time * 15 + i * 1.7) % 6]; g.save(); g.translate(b[0], b[1]); g.rotate(0.3 * sin(tm * 2 + i)); put(g, p3Book((i % 4) * 4 + w), 0, 0, 0.72 + 0.2 * b[3] + 0.3 * hs(i, 4), null, al); g.restore(); if (!V.calmN && !V.lite && i % 3 === 0) G.flare(g, b[0] + 9, b[1] + 8, 6, '#fff0b0', al * (0.5 + 0.5 * sin(time * 8 + i)), 0); });
} });
})();
// ═════════ 셋째 몫 각성의 한 바퀴 둘: 카이도의 용오름 · 아카이누의 용암비 · 맥고나걸의 돌 말 · 엔도르시의 바늘비 · 트랭크스의 시간 기계 · 죠타로의 별똥별 · 벨라트릭스의 검은 연기 ═════════
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r > 0 ? r : 0.01, 0, 7); q.fill(); }
function off(p) { return p.track && p.track.cancel || p.c && p.c.edx; }
function env(p, t, a) { return u01(t / (a || 0.3)) * u01((p.dur - t) / 0.7); }
// ── 카이도: 용이 부른 용오름 셋이 몸을 비틀며 다가온다
X.kind('p3_kd_twister', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = env(p, t), i, j, n = 12; if (!G) return; [[-78, -14, 0.8], [80, -18, 0.84], [8, -34, 1.06]].forEach(function (o, k) { var e = V.calmN ? 1 : G.back(u01((t - 0.12 * k) / 0.55)), bx = x + o[0] + 8 * sin(tm * 1.1 + k * 2), by = y + o[1]; if (e <= 0) return; G.glow(g, bx, by - 60, 70 * o[2], k === 2 ? '#ff8a2a' : '#5ab0ff', 0.5 * al); g.save(); g.globalAlpha = al; for (i = 0; i < n; i++) { var u = i / (n - 1), R = (5 + 40 * Math.pow(u, 1.5)) * o[2] * Math.min(1, e), Y = by - 104 * o[2] * u * e, xx = bx + 9 * sin(u * 5 - tm * 4 + k) * (0.3 + u), sq = 0.3; [['#0c1a3a', R + 2.4, 0], [k === 2 ? '#a8420e' : '#2a5a9a', R, 0], [k === 2 ? '#ff9a2a' : '#6aa8e0', R * 0.84, -R * 0.07]].forEach(function (c) { g.fillStyle = c[0]; g.beginPath(); g.ellipse(xx, Y + c[2], c[1], c[1] * sq, 0, 0, 7); g.fill(); }); g.lineCap = 'round'; for (j = 0; j < 2; j++) { g.strokeStyle = j ? '#ffffff' : k === 2 ? '#ffe08a' : '#c8e6ff'; g.lineWidth = (j ? 1.6 : 3) * o[2]; var a = -tm * (9 - 4 * u) + i * 1.27 + j * 2.6; g.beginPath(); g.ellipse(xx, Y, R * 0.93, R * 0.93 * sq, 0, a, a + 1.5); g.stroke(); } } for (i = 0; i < (V.lite ? 4 : 9); i++) { var q = (tm * 0.7 + hs(i, k)) % 1, a2 = tm * 6 + i * 2.1; g.save(); g.translate(bx + cos(a2) * (12 + 48 * q) * o[2], by - 100 * q * o[2] + sin(a2) * 10); g.rotate(a2); g.fillStyle = i % 2 ? '#6a5236' : '#8a8a94'; g.fillRect(-3, -2, 6, 4.4); g.restore(); } g.restore(); for (i = 0; i < 3; i++) { q = (tm * 1.1 + i / 3) % 1; G.ring(g, bx, by + 2, 6 + 30 * q, '#dfeeff', al * (1 - q) * 0.8, { w: 3 * (1 - q) + 0.5, sq: 0.35 }); } });
} });
// ── 아카이누: 하늘에서 용암 덩이가 비처럼 쏟아진다
X.kind('p3_ak_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, al = env(p, t), i, e, n = V.lite ? 10 : 22; if (!G) return; G.glow(g, x, y - 120, 170, '#ff4a14', 0.7 * al, 0.6); for (i = 0; i < n; i++) { var T0 = 2.4 * hs(i, 1), fl = 0.42, X1 = x + (hs(i, 2) - 0.5) * 220, Y1 = y - 26 + 70 * hs(i, 3) * (abs(X1 - x) > 56 ? 1 : 0) - (abs(X1 - x) > 56 ? 0 : 20 * hs(i, 4)), r = 6 + 6 * hs(i, 5); e = V.calmN ? 2 : (t - T0) / fl; if (e <= 0) continue; if (e < 1) { var X0 = X1 - 54 * (1 - e), Y0 = Y1 - 190 * (1 - e); G.streak(g, X0 - 20, Y0 - 62, X0, Y0, r * 0.95, '#ff6a1a', al); G.streak(g, X0 - 11, Y0 - 34, X0, Y0, r * 0.5, '#fff0a0', al); g.globalAlpha = al; disc(g, X0, Y0, r + 1.6, '#3a0a06'); disc(g, X0, Y0, r, '#e8340e'); disc(g, X0 - r * 0.2, Y0 - r * 0.2, r * 0.66, '#ff9a1c'); disc(g, X0 - r * 0.3, Y0 - r * 0.3, r * 0.32, '#fff2b0'); g.globalAlpha = 1; continue; } e = V.calmN ? 1 : u01((t - T0 - fl) / 0.5); g.globalAlpha = al; g.fillStyle = '#2a0a06'; g.beginPath(); g.ellipse(X1, Y1 + 2, r * 2.3, r * 1.1, 0, 0, 7); g.fill(); g.fillStyle = '#e8340e'; g.beginPath(); g.ellipse(X1, Y1 + 1, r * 1.8, r * 0.8, 0, 0, 7); g.fill(); g.fillStyle = '#ffb02a'; g.beginPath(); g.ellipse(X1 - 1, Y1, r * 1.1, r * 0.46, 0, 0, 7); g.fill(); disc(g, X1, Y1 - r * 0.4, r * 0.8, '#3a1210'); disc(g, X1 - 1, Y1 - r * 0.6, r * 0.56, '#7a3022'); g.globalAlpha = 1; if (e < 1 && !V.calmN) { G.glow(g, X1, Y1, 40, '#ffb03a', (1 - e) * al); G.ring(g, X1, Y1, 5 + 30 * e, '#fff0b0', (1 - e) * al, { w: 3, sq: 0.45 }); G.debris(g, X1, Y1, e, i, '#8a2a14', { n: 5, r: 24, h: 30, s: 2.6 }); } }
} });
// ── 맥고나걸: 하늘에서 쿵쿵 내려와 늘어서는 검은 돌 말 (룩 · 기사 · 왕 · 여왕 · 기사)
function p3Piece(k) { return bake('p3_piece' + k, 76, 116, 38, 108, function (q) { var Kk = '#0a0c12', i; function body(m, c) { q.fillStyle = c; q.beginPath(); q.moveTo(-27 - m, 4 + m); q.lineTo(-27 - m, -6); q.quadraticCurveTo(-20 - m, -12 - m, -13 - m, -18); q.quadraticCurveTo(-7 - m, -36, -8 - m, -54); q.lineTo(-14 - m, -58); q.lineTo(-14 - m, -64 - m); q.lineTo(14 + m, -64 - m); q.lineTo(14 + m, -58); q.lineTo(8 + m, -54); q.quadraticCurveTo(7 + m, -36, 13 + m, -18); q.quadraticCurveTo(20 + m, -12 - m, 27 + m, -6); q.lineTo(27 + m, 4 + m); q.closePath(); q.fill(); if (k === 0) { q.beginPath(); q.moveTo(-15 - m, -60); q.lineTo(-17 - m, -90 - m); [-17, -9, -9, -4, -4, 4, 4, 9, 9, 17].forEach(function (x, j) { q.lineTo(x + (j === 9 ? m : 0), -90 + ((j + 1) >> 1) % 2 * 7 - m); }); q.lineTo(15 + m, -60); q.fill(); } if (k === 1) { q.beginPath(); q.moveTo(-13 - m, -60); q.quadraticCurveTo(-18 - m, -84, -4, -100 - m); q.lineTo(-1, -107 - m); q.lineTo(6, -99 - m); q.quadraticCurveTo(18 + m, -93, 25 + m, -79); q.quadraticCurveTo(25 + m, -71 + m, 17, -72 + m); q.quadraticCurveTo(9, -77 + m, 5, -73); q.quadraticCurveTo(14 + m, -66, 13 + m, -60); q.fill(); } if (k > 1) { q.beginPath(); q.moveTo(-9 - m, -60); q.lineTo(-16 - m, -86 - m); if (k === 3) [-16, -10, -7, 0, 7, 10, 16].forEach(function (x, j) { q.lineTo(x, j % 2 ? -78 - m : -91 - m); }); else q.quadraticCurveTo(0, -95 - m, 16 + m, -86 - m); q.lineTo(9 + m, -60); q.fill(); if (k === 2) { q.fillRect(-3 - m, -106 - m, 6 + m * 2, 17); q.fillRect(-8 - m, -102 - m, 16 + m * 2, 5 + m * 2); } else { q.beginPath(); q.arc(0, -94, 4 + m, 0, 7); q.fill(); } } } body(2.4, Kk); body(0, lg(q, -26, 0, 27, 0, [0, '#aab4c8', 0.3, '#5c667e', 0.7, '#2c3346', 1, '#161b2a'])); q.strokeStyle = 'rgba(8,10,18,.75)'; q.lineWidth = 2; q.beginPath(); q.moveTo(-25, -5); q.lineTo(25, -5); q.moveTo(-13, -18); q.lineTo(13, -18); q.moveTo(-12, -58); q.lineTo(12, -58); q.stroke(); q.strokeStyle = 'rgba(255,255,255,.65)'; q.lineWidth = 2; q.beginPath(); q.moveTo(-9, -22); q.quadraticCurveTo(-4, -38, -5, -52); q.stroke(); if (k === 1) { disc(q, 9, -87, 2.2, '#ffe89a'); q.strokeStyle = 'rgba(8,10,18,.7)'; q.lineWidth = 1.8; for (i = 0; i < 4; i++) { q.beginPath(); q.moveTo(-12 + i * 0.6, -66 - i * 8); q.lineTo(-4 + i, -68 - i * 8); q.stroke(); } } q.strokeStyle = 'rgba(8,10,18,.5)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(4, -48); q.lineTo(1, -40); q.lineTo(6, -32); q.stroke(); }); }
X.kind('p3_mg_march', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, al = u01((p.dur - t) / 0.7), i, e, u; if (!G || off(p)) return; y -= 9; [[-82, 0, 0.86], [82, 0, 0.86], [-44, 1, 0.96], [44, 1, -0.96], [0, 2, 1.06]].forEach(function (o, k) { e = V.calmN ? 1 : u01((t - 0.15 * k) / 0.2); if (e <= 0) return; u = V.calmN ? 9 : t - 0.15 * k - 0.2; var X0 = x + o[0], wob = u > 0 && u < 0.4 ? 0.05 * sin(u * 44) * (1 - u / 0.4) : 0, z = abs(o[2]); G.soft(g, X0, y + 1, 34, '#06080e', 0.7 * al * e, 0.4); g.save(); g.translate(X0, y - 190 * (1 - e * e)); g.rotate(wob); put(g, p3Piece(o[1]), 0, 0, o[2] * 0.95, z * 0.95, al); g.restore(); if (u > 0 && u < 0.5) { G.ring(g, X0, y + 2, 8 + 44 * G.out(u * 2), '#e8eef8', 1 - u * 2, { w: 4 * (1 - u * 2) + 0.6, sq: 0.4 }); G.debris(g, X0, y, u * 2, k + 2, '#8a8e9a', { n: 7, r: 34, h: 28, s: 3 }); } }); } });
// ── 엔도르시: 실을 꼬리처럼 끌며 쏟아져 꽂히는 분홍 바늘
X.kind('p3_ed_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = env(p, t, 0.1), i, e, n = V.lite ? 12 : p.vt ? 16 : 20, B = []; if (!G || off(p)) return; G.glow(g, x, y - 110, 160, '#ff7ac8', 0.55 * al, 0.6); for (i = 0; i < n; i++) { var q = -52 + 104 * ((i * 0.618) % 1), s = i % 2 ? 1 : -1, w = hs(i, 3); B.push(p.vt ? [x + s * (22 + 34 * w), y + 8 + q, i, 0.62] : [x + q * 1.12, y + (s < 0 ? -12 - 12 * w : 32 + 16 * w), i, s < 0 ? 0.86 : 0.5]); }      // 꿰맨 줄의 양옆에 꽂힌다 (vt = 위아래로 꿰뚫을 때)
     B.sort(function (a, b) { return a[1] - b[1]; }); B.forEach(function (b) { i = b[2]; e = V.calmN ? 1 : u01((t - 1.5 * hs(i, 1)) / 0.22); if (e <= 0) return; var dy = -200 * (1 - e), z = (0.8 + 0.4 * hs(i, 4)) * b[3], a = (hs(i, 5) - 0.5) * 0.24, u = t - 1.5 * hs(i, 1) - 0.22, H = 52 * z; g.save(); g.globalAlpha = al; g.translate(b[0], b[1] + dy); g.rotate(a + (u > 0 && u < 0.4 && !V.calmN ? 0.07 * sin(u * 50) * (1 - u / 0.4) : 0)); if (e >= 1) { g.fillStyle = 'rgba(60,10,44,.5)'; g.beginPath(); g.ellipse(0, 1, 8, 3, 0, 0, 7); g.fill(); } g.fillStyle = '#4a0a34'; poly(g, [0, 4, -3.8, -H * 0.8, -2.6, -H - 6, 2.6, -H - 6, 3.8, -H * 0.8]); g.fill(); g.fillStyle = '#ff9ad4'; poly(g, [0, 1.4, -2.5, -H * 0.8, -1.6, -H - 4, 1.6, -H - 4, 2.5, -H * 0.8]); g.fill(); g.fillStyle = '#ffffff'; poly(g, [-0.4, -2, -1.8, -H * 0.8, -0.4, -H * 0.9]); g.fill(); g.fillStyle = '#4a0a34'; g.beginPath(); g.ellipse(0, -H + 1, 1, 3.4, 0, 0, 7); g.fill(); [['#a8246e', 2.6], ['#ffd0ec', 1.2]].forEach(function (c) { g.strokeStyle = c[0]; g.lineWidth = c[1]; g.beginPath(); var h = p.vt ? 0.34 : b[3] < 0.6 ? 0.2 : 0.9; g.moveTo(0, -H); g.bezierCurveTo(14 * h, -H - 20 * h, (-10 + 4 * sin(tm * 2 + i)) * h, -H - 34 * h, (8 + 5 * sin(tm * 1.7 + i)) * h, -H - 56 * h); g.stroke(); }); g.restore(); if (u > 0 && u < 0.35 && !V.calmN) { G.ring(g, b[0], b[1], 3 + 22 * u / 0.35, '#ffd0ec', 1 - u / 0.35, { w: 2, sq: 0.45 }); G.flare(g, b[0], b[1] - H, 11, '#ffffff', 1 - u / 0.35, i); } });
} });
// ── 트랭크스: 놋쇠 틀에 시계판이 박히고 톱니가 도는 둥근 시간 기계가 내려앉는다
function p3Cog(n, R) { return bake('p3_cog' + n + '_' + R, R * 2 + 14, R * 2 + 14, R + 7, R + 7, function (q) { var i, m; for (m = 0; m < 3; m++) { q.fillStyle = ['#241204', '#c8862a', '#f4cc72'][m]; q.beginPath(); for (i = 0; i < n * 4; i++) { var a = i / (n * 4) * PI * 2, r = ((i % 4) < 2 ? R + 3.4 : R - 1.6) + [2, 0, -3.4][m]; q[i ? 'lineTo' : 'moveTo'](cos(a) * r, sin(a) * r); } q.closePath(); q.arc(0, 0, R * 0.3 + [-2, 0, 2.4][m], 0, 7, true); q.fill(); } q.strokeStyle = '#8a5414'; q.lineWidth = 2; for (i = 0; i < 5; i++) { a = i * 1.2566; q.beginPath(); q.arc(cos(a) * R * 0.62, sin(a) * R * 0.62, R * 0.15, 0, 7); q.stroke(); } }); }
P.p3_tmach = function () { return bake('p3_tmach', 132, 118, 66, 108, function (q) { var i, s, a, k = '#241204', cy = -54; for (s = -1; s <= 1; s += 2) { [[k, 9.4], ['#b87424', 6], ['#ffe2a0', 1.8]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(s * 26, -26); q.bezierCurveTo(s * 50, -24, s * 32, 0, s * 54, -1); q.stroke(); }); disc(q, s * 54, -3, 5.6, k); disc(q, s * 54, -3, 3.8, '#ffcf5a'); } disc(q, 0, cy, 47, k); q.fillStyle = rg(q, -14, cy - 18, 4, 50, [0, '#fff0b8', 0.35, '#e8b048', 0.75, '#a8661c', 1, '#5c3410']); q.beginPath(); q.arc(0, cy, 44.6, 0, 7); q.fill(); for (i = 0; i < 16; i++) { a = i * 0.3927; disc(q, cos(a) * 40, cy + sin(a) * 40, 2.3, k); disc(q, cos(a) * 40 - 0.4, cy + sin(a) * 40 - 0.5, 1.5, '#fff0b8'); } disc(q, 0, cy, 34, k); q.fillStyle = rg(q, -6, cy - 8, 2, 33, [0, '#ffffff', 0.7, '#fbeecb', 1, '#d8b878']); q.beginPath(); q.arc(0, cy, 31.6, 0, 7); q.fill(); for (i = 0; i < 60; i++) { a = i * PI / 30; q.strokeStyle = '#4a2c0c'; q.lineWidth = i % 5 ? 0.9 : i % 15 ? 2.4 : 3.8; q.beginPath(); q.moveTo(cos(a) * (i % 5 ? 27.6 : 23), cy + sin(a) * (i % 5 ? 27.6 : 23)); q.lineTo(cos(a) * 29.6, cy + sin(a) * 29.6); q.stroke(); } q.fillStyle = k; poly(q, [-9, -97, -6, -107, 6, -107, 9, -97]); q.fill(); q.fillStyle = '#e8b048'; poly(q, [-6, -99, -4, -105, 4, -105, 6, -99]); q.fill(); q.strokeStyle = 'rgba(255,255,255,.8)'; q.lineWidth = 3; q.beginPath(); q.arc(0, cy, 37.4, 3.5, 4.7); q.stroke(); }); };
X.kind('p3_tr_ship', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01(t / 0.25) * u01((p.dur - t) / 0.7), k = V.calmN ? 1 : G ? G.io(u01(t / 1.3)) : 1, h = 120 * (1 - k), i, e, Y, sp = tm * (k < 1 ? 7 : 2.2); if (!G || off(p)) return; y -= 9; Y = y - h; G.soft(g, x, y + 1, 58, '#0a0c12', 0.6 * al * k, 0.35); G.glow(g, x, Y - 54, 104, '#ffcf5a', 0.55 * al); for (i = 0; i < 2; i++) { e = (tm * 0.8 + i / 2) % 1; G.ring(g, x, Y - 54, 46 + 52 * e, i ? '#8ae0ff' : '#fff0a0', al * (1 - e) * 0.8, { w: 3 * (1 - e) + 0.6, sq: 1 }); } [[-45, -78, 10, 17, 1], [47, -82, 9, 14, -1.25], [-48, -36, 8, 11, -1.5], [49, -40, 10, 16, 1]].forEach(function (c) { g.save(); g.translate(x + c[0], Y + c[1]); g.rotate(sp * c[4]); put(g, p3Cog(c[2], c[3]), 0, 0, 1, null, al); g.restore(); }); put(g, P.p3_tmach(), x, Y, 1, null, al); g.save(); g.globalAlpha *= al; g.translate(x, Y - 54); [[20, 3.4, -sp * 0.5], [27, 2.3, -sp * 3]].forEach(function (c) { g.save(); g.rotate(c[2]); g.fillStyle = '#3a1e06'; poly(g, [-c[1], 5, 0, -c[0], c[1], 5]); g.fill(); g.restore(); }); disc(g, 0, 0, 4.4, '#3a1e06'); disc(g, 0, 0, 2.6, '#ffcf5a'); g.restore(); if (k < 1) for (i = -1; i <= 1; i += 2) G.streak(g, x + i * 30, Y - 2, x + i * 30, Y + 26, 9, '#ffe08a', al * (1 - k)); e = (t - 1.2) / 0.7; if (e > 0 && e < 1 && !V.calmN) { G.ring(g, x, y + 2, 20 + 90 * G.out(e), '#fff6d0', (1 - e) * (1 - e), { w: 6 * (1 - e) + 1, sq: 0.4 }); G.debris(g, x, y, e, 4, '#8a7a5a', { n: 11, r: 74, h: 30, s: 3 }); } } });
// ── 죠타로: 멈춘 밤하늘에서 별이 한꺼번에 쏟아진다
function p3Star(q, x, y, r, c, a) { q.fillStyle = c; q.beginPath(); for (var i = 0; i < 10; i++) q[i ? 'lineTo' : 'moveTo'](x + cos(a + i * PI / 5 - PI / 2) * r * (i % 2 ? 0.45 : 1), y + sin(a + i * PI / 5 - PI / 2) * r * (i % 2 ? 0.45 : 1)); q.closePath(); q.fill(); }
P.p3_nightsky = function () { return bake('p3_nightsky', 260, 130, 130, 120, function (q) { var i; q.fillStyle = rg(q, 0, -64, 10, 126, [0, 'rgba(46,26,120,.95)', 0.55, 'rgba(24,18,84,.9)', 0.85, 'rgba(14,12,56,.55)', 1, 'rgba(14,12,56,0)']); q.beginPath(); q.ellipse(0, -62, 128, 64, 0, 0, 7); q.fill(); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 16; i++) { q.fillStyle = rg(q, -90 + i * 12, -44 - i * 3 + 8 * sin(i), 0, 20, [0, i % 2 ? 'rgba(140,90,255,.35)' : 'rgba(70,120,255,.35)', 1, 'rgba(60,40,200,0)']); q.beginPath(); q.arc(-90 + i * 12, -44 - i * 3 + 8 * sin(i), 20, 0, 7); q.fill(); } for (i = 0; i < 110; i++) { var a = hs(i, 1) * 6.283, r = Math.sqrt(hs(i, 2)); q.globalAlpha = 0.4 + 0.6 * hs(i, 3); disc(q, cos(a) * r * 116, -62 + sin(a) * r * 54, 0.5 + 1.1 * hs(i, 4) * hs(i, 5), '#ffffff'); } q.globalAlpha = 1; }); };
X.kind('p3_jt_shower', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = env(p, t), i, e, n = V.lite ? 8 : 18; if (!G || off(p)) return; put(g, P.p3_nightsky(), x, y - 4, 1, 0.96, al); for (i = 0; i < 9; i++) { var X0 = x - 96 + 24 * i, Y0 = y - 50 - 48 * hs(i, 6), r = 5 + 5 * hs(i, 7); g.globalAlpha = al; p3Star(g, X0, Y0, r + 2.4, '#1a1050', tm * 0.4 + i); p3Star(g, X0, Y0, r, i % 2 ? '#ffe86a' : '#d8c8ff', tm * 0.4 + i); p3Star(g, X0, Y0, r * 0.5, '#ffffff', tm * 0.4 + i); g.globalAlpha = 1; G.flare(g, X0, Y0, r * 1.8, '#ffffff', al * (0.4 + 0.4 * sin(tm * 5 + i * 2)), 0); } if (V.calmN) return; for (i = 0; i < n; i++) { e = (t * 1.15 + hs(i, 1)) % 1; var sd = Math.floor(t * 1.15 + hs(i, 1)), X1 = x + (hs(i, sd + 2) - 0.4) * 230, Y1 = y - 20 + 66 * hs(i, sd + 5) * (abs(X1 - x) > 50 ? 1 : 0), px = X1 + 70 * (1 - e * 1.25), py = Y1 - 150 * (1 - e * 1.25); if (e < 0.8) { G.streak(g, px + 26, py - 56, px, py, 7, '#8a7aff', al); G.streak(g, px + 15, py - 32, px, py, 3, '#ffffff', al); p3Star(g, px, py, 6.4, '#ffe86a', e * 9); p3Star(g, px, py, 3, '#ffffff', e * 9); } else { e = (e - 0.8) / 0.2; G.ring(g, X1, Y1, 4 + 24 * e, '#d8c8ff', al * (1 - e), { w: 2.6, sq: 0.45 }); G.glow(g, X1, Y1, 26, '#a89aff', al * (1 - e)); } } } });
// ── 벨라트릭스: 검은 연기가 되어 하늘을 휘도는 넷과 그 사이를 튀는 푸른 번개
function p3Smoke() { return bake('p3_smoke', 52, 52, 26, 26, function (q) { var i; for (i = 0; i < 9; i++) { var a = i * 2.4, r = 10 * Math.sqrt(i / 9); disc(q, cos(a) * r, sin(a) * r, 12 + 3 * hs(i, 1), i % 3 ? 'rgba(34,40,84,.5)' : 'rgba(10,12,34,.6)'); } for (i = 0; i < 6; i++) { a = i * 1.05; q.strokeStyle = 'rgba(140,160,240,.55)'; q.lineWidth = 1.8; q.beginPath(); q.arc(cos(a) * 9, sin(a) * 9, 8, a + 3.4, a + 4.9); q.stroke(); } }); }
X.kind('p3_bl_smoke', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0.5 : t, al = env(p, t), i, j, H = [], n = V.lite ? 12 : 20; if (!G || off(p)) return; G.glow(g, x, y - 78, 140, '#3a5aff', 0.45 * al); function at(k, u) { var a = u * 2.9 * (k % 2 ? -1 : 1) + k * 1.6; return [x + cos(a) * (88 - 12 * k), y - 72 + sin(a * 1.0) * 20 + 22 * sin(u * 1.7 + k * 2)]; } for (i = 0; i < 4; i++) { for (j = n; j >= 0; j--) { var u = tm - j * 0.045, b = at(i, u), z = (1 - j / (n + 2)); put(g, p3Smoke(), b[0], b[1] - j * 0.5, 0.34 + 0.62 * z, null, al * (0.25 + 0.75 * z)); } b = at(i, tm); H.push(b); G.glow(g, b[0], b[1], 22, '#4a7aff', 0.8 * al); G.flare(g, b[0], b[1], 9, '#dfe8ff', al, tm * 3); } if (V.calmN) return; var sd = Math.floor(time * 13); for (i = 0; i < 4; i++) { if (hs(sd, i) < 0.5) continue; G.bolt(g, H[i][0], H[i][1], H[(i + 1) % 4][0], H[(i + 1) % 4][1], i % 2 ? '#8aa4ff' : '#ffffff', al, sd + i, { w: 2, jit: 9, segs: 8, fork: 2 }); if (hs(sd, i + 9) > 0.6) G.bolt(g, H[i][0], H[i][1], x + (hs(sd, i + 5) - 0.5) * 170, y + 20 * (hs(sd, i + 7) - 0.5), '#6a8aff', al, sd + i + 30, { w: 2.4, jit: 10, segs: 9, fork: 3 }); } } });
})();
// ═════════ 셋째 몫 각성의 마지막 손질: 끝이 비던 이들에게 남는 장면 (베지터 · 무사시 · 볼드모트 · 해그리드 · 디오 · 텐신한 · 누피 · 락 · 밤 · 마르코 · 해리) ═════════
(function () {
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K || !X || !U || !K.w3 || !K.w3.P) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, abs = Math.abs, bake = K.w3.bake, put = K.w3.put, P = K.w3.P;
function lg(q, x0, y0, x1, y1, s) { var g = q.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function rg(q, x, y, r0, r1, s) { var g = q.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); return g; }
function poly(q, a) { q.beginPath(); for (var i = 0; i < a.length; i += 2) q[i ? 'lineTo' : 'moveTo'](a[i], a[i + 1]); q.closePath(); }
function disc(q, x, y, r, c) { q.fillStyle = c; q.beginPath(); q.arc(x, y, r > 0 ? r : 0.01, 0, 7); q.fill(); }
function off(p) { return p.track && p.track.cancel || p.ms && p.ms.cut || p.ref && p.ref.cut; }
function env(p, t, a) { return u01(t / (a || 0.3)) * u01((p.dur - t) / 0.7); }
function st(p, t, V) { return V.calmN ? 1 : K.G.back(u01(t / 0.4)); }
// ── 베지터: 금빛 기운이 하늘로 치솟고 부서진 바위가 그 둘레를 떠오른다
function p3Chunk(k) { return bake('p3_chunk' + k, 44, 40, 22, 20, function (q) { var A = [[-17, 2, -11, -13, 3, -17, 16, -7, 17, 8, 4, 16, -11, 13], [-14, -9, 2, -16, 15, -10, 18, 5, 7, 15, -9, 14, -18, 4]][k]; q.fillStyle = q.strokeStyle = '#1a1206'; q.lineJoin = 'round'; q.lineWidth = 4; poly(q, A); q.stroke(); q.fill(); q.fillStyle = '#8a7048'; poly(q, A); q.fill(); q.fillStyle = '#d8b878'; poly(q, [A[0], A[1], A[2], A[3], A[4], A[5], 0, -3]); q.fill(); q.fillStyle = '#5a4628'; poly(q, [0, -3, A[8], A[9], A[10], A[11], A[12], A[13]]); q.fill(); q.strokeStyle = '#ffe27a'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(A[0], A[1]); q.lineTo(0, -3); q.lineTo(A[8], A[9]); q.moveTo(0, -3); q.lineTo(A[4], A[5]); q.stroke(); }); }
// 파이널 플래시가 지나간 골: 빛줄기의 줄을 그대로 따라 파이고, 바닥은 금빛으로 녹아 있다 (원점 = 맞은 적의 가운데, 가로로 구워 쏜 쪽으로 돌린다)
P.p3_vg_cut = function () { return bake('p3_vg_cut', 260, 56, 170, 28, function (q) { var i, n = 26, L = -166, R = 84; function jag(w, sd, j) { q.beginPath(); for (i = 0; i <= n; i++) { var u = i / n; q[i ? 'lineTo' : 'moveTo'](L + (R - L) * u, -w * (0.5 + 0.5 * u) * (1 + j * (hs(i, sd) - 0.5)) * Math.min(1, u * 9 + 0.25)); } q.lineTo(R + w * 0.32, 0); for (i = n; i >= 0; i--) { u = i / n; q.lineTo(L + (R - L) * u, w * (0.5 + 0.5 * u) * (1 + j * (hs(i, sd + 1) - 0.5)) * Math.min(1, u * 9 + 0.25)); } q.closePath(); q.fill(); } q.fillStyle = '#1c1006'; jag(26, 1, 0.5); q.fillStyle = '#7a5228'; jag(23, 1, 0.5); q.fillStyle = '#3a1c08'; jag(16, 3, 0.35); q.fillStyle = '#e07a10'; jag(12.5, 5, 0.35); q.fillStyle = '#ffcf3a'; jag(9, 7, 0.4); q.fillStyle = '#fff8cc'; jag(4, 9, 0.6); q.strokeStyle = '#7a3a08'; q.lineWidth = 1.4; for (i = 0; i < 16; i++) { var x = L + 14 + (R - L - 20) * i / 16, a = hs(i, 11) - 0.5; q.beginPath(); q.moveTo(x, -9); q.lineTo(x + 5 + 8 * a, -2); q.lineTo(x + 2, 4); q.lineTo(x + 8 + 6 * a, 10); q.stroke(); } }); };
X.kind('p3_vg_aura', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), k = st(p, t, V), i, j, e, sd = Math.floor(time * 12); if (!G || off(p)) return; y -= 4; var hz = abs(p.ca) > abs(p.sa) ? 1 : 0, kl = V.calmN ? 1 : u01(t / 0.16); G.glow(g, x, y - 56, 120, '#ffd23a', 0.6 * al); g.save(); g.translate(x, y + 9); g.scale(1, hz ? 0.86 : 1); g.rotate(Math.atan2(p.sa, p.ca)); g.beginPath(); g.rect(-Math.max(20, p.len - 12), -34, (Math.max(20, p.len - 12) + 96) * kl, 68); g.clip(); put(g, P.p3_vg_cut(), 0, 0, 1, null, al); g.restore(); for (j = 0; j < 3; j++) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al * [0.35, 0.5, 0.75][j]; g.fillStyle = ['#ff9a1c', '#ffd83a', '#fff8c8'][j]; for (i = -3; i <= 3; i++) { var w = [26, 17, 8][j] * (1 - 0.1 * abs(i)), H = (128 - 19 * abs(i) - 15 * j) * k * (hz ? 0.86 : 0.58) * (0.9 + 0.1 * sin(tm * 13 + i * 2 + j)), b = x + (hz ? i * 24 : i * 7 * (i % 2 ? 1 : -1)), by = y + (hz ? 8 : 10 + i * 17), sw = 9 * sin(tm * 7 + i * 1.7); g.beginPath(); g.moveTo(b, by + 5); g.bezierCurveTo(b - w * 1.3, by + 3, b - w * 0.9, by - H * 0.5, b + sw, by - H); g.bezierCurveTo(b + w * 0.9, by - H * 0.5, b + w * 1.3, by + 3, b, by + 5); g.fill(); } g.restore(); } for (i = 0; i < 9; i++) { e = V.calmN ? 0.3 + 0.07 * i : (t * 0.26 + hs(i, 1)) % 1; var a = i * 0.7 + tm * 0.6, px = x + cos(a) * (62 + 36 * hs(i, 2)), py = y + 6 - 108 * e + 8 * sin(a); g.save(); g.translate(px, py); g.rotate(tm * (hs(i, 3) - 0.5) * 2 + i); put(g, p3Chunk(i % 2), 0, 0, 0.5 + 0.6 * hs(i, 4), null, al * u01(e * 6) * u01((1 - e) * 5)); g.restore(); } if (!V.calmN) for (i = 0; i < 3; i++) if (hs(sd, i) > 0.5) G.bolt(g, x + (hs(sd, i + 3) - 0.5) * 120, y - 110 * hs(sd, i + 6), x + (hs(sd, i + 9) - 0.5) * 190, y - 90 * hs(sd, i + 12), '#ffffff', al, sd + i, { w: 1.8, jit: 8, segs: 7, fork: 2 }); } });
// ── 무사시: 허공에 걸린 먹 그림 (달 · 산 · 소나무 가지) 과 흩날리는 먹 방울
P.p3_inkscroll = function () { return bake('p3_inkscroll', 232, 122, 116, 112, function (q) { var i, j; q.fillStyle = lg(q, 0, -104, 0, 6, [0, '#fffbe8', 0.7, '#f4e8c4', 1, '#d8c490']); q.beginPath(); q.moveTo(-104, -96); for (i = 0; i <= 20; i++) q.lineTo(-104 + i * 10.4, -98 + 2.5 * hs(i, 1)); for (i = 20; i >= 0; i--) q.lineTo(-104 + i * 10.4, 2 - 3.5 * hs(i, 2)); q.closePath(); q.strokeStyle = '#2a1c10'; q.lineWidth = 3; q.stroke(); q.fill(); disc(q, 46, -68, 19.5, '#3a3448'); disc(q, 46, -68, 17, '#fffef4'); for (j = 0; j < 3; j++) { q.fillStyle = ['rgba(60,58,76,.3)', 'rgba(40,38,54,.55)', '#14121c'][j]; q.beginPath(); q.moveTo(-102, -2); for (i = 0; i <= 26; i++) { var u = i / 26; q.lineTo(-102 + 204 * u, -12 - (62 - 20 * j) * Math.pow(abs(sin(u * (4.2 + j * 1.7) + j * 1.3)), 1.5) - 5 * hs(i, j + 4)); } q.lineTo(102, -2); q.fill(); } q.strokeStyle = '#0d0b16'; q.lineCap = 'round'; [[-102, -90, -70, -84, -44, -70, 7], [-76, -84, -62, -96, -50, -95, 3.4], [-60, -77, -48, -62, -38, -60, 3]].forEach(function (b) { q.lineWidth = b[6]; q.beginPath(); q.moveTo(b[0], b[1]); q.quadraticCurveTo(b[2], b[3], b[4], b[5]); q.stroke(); }); for (i = 0; i < 46; i++) { var c = [[-44, -72], [-50, -93], [-38, -61], [-72, -88]][i % 4], a = -PI * hs(i, 7), r = 9 + 9 * hs(i, 8); q.lineWidth = 1.2; q.beginPath(); q.moveTo(c[0] + 8 * (hs(i, 9) - 0.5), c[1]); q.lineTo(c[0] + cos(a) * r, c[1] + sin(a) * r * 0.7); q.stroke(); } q.fillStyle = '#d8301c'; q.fillRect(82, -26, 12, 12); q.strokeStyle = '#fff6e0'; q.lineWidth = 1.4; q.strokeRect(84.6, -23.4, 6.8, 6.8); [-1, 1].forEach(function (s) { q.fillStyle = '#1c0e06'; q.fillRect(s * 108 - 6, -106, 12, 114); q.fillStyle = lg(q, s * 108 - 5, 0, s * 108 + 5, 0, [0, '#e0a060', 0.5, '#9a5a2a', 1, '#4a2610']); q.fillRect(s * 108 - 4, -104, 8, 110); disc(q, s * 108, -107, 5, '#1c0e06'); disc(q, s * 108, -107, 3.2, '#ffcf5a'); }); }); };
X.kind('p3_ms_scroll', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, al = u01((p.dur - t) / 0.7), k = V.calmN ? 1 : G ? G.out(u01(t / 0.5)) : 1, i, e; if (!G || off(p)) return; y -= 16; g.save(); g.beginPath(); g.rect(x - 110 * k, y - 130, 220 * k, 150); g.clip(); put(g, P.p3_inkscroll(), x, y, 0.94, null, al * u01(t / 0.1)); g.restore(); if (k < 1) for (i = -1; i <= 1; i += 2) { g.globalAlpha = al; g.fillStyle = '#1c0e06'; g.fillRect(x + i * 102 * k - 6, y - 100, 12, 106); g.fillStyle = '#c8824a'; g.fillRect(x + i * 102 * k - 4, y - 98, 8, 102); g.globalAlpha = 1; } if (V.calmN) return; for (i = 0; i < 12; i++) { e = (t * 0.45 + hs(i, 1)) % 1; g.globalAlpha = al * sin(PI * e); disc(g, x + (hs(i, 2) - 0.5) * 200 + 20 * e, y - 90 + 120 * e, 1.6 + 2.6 * hs(i, 3), '#14121c'); g.globalAlpha = 1; } } });
// ── 볼드모트: 초록 심지가 타는 일곱 조각이 하늘에서 돈다
function p3Shard() { return bake('p3_shard', 40, 62, 20, 31, function (q) { q.fillStyle = q.strokeStyle = '#02100a'; q.lineJoin = 'round'; q.lineWidth = 4; poly(q, [0, -26, 12, -8, 8, 18, 0, 26, -10, 14, -13, -6]); q.stroke(); q.fill(); q.fillStyle = '#12402a'; poly(q, [0, -26, 12, -8, 8, 18, 0, 26, -10, 14, -13, -6]); q.fill(); q.fillStyle = '#3ad87a'; poly(q, [0, -26, 2, -4, -10, 14, -13, -6]); q.fill(); q.fillStyle = '#0a2418'; poly(q, [2, -4, 12, -8, 8, 18, 0, 26]); q.fill(); q.fillStyle = '#e8fff0'; poly(q, [0, -26, 2, -4, -5, -8]); q.fill(); q.fillStyle = rg(q, 0, 2, 0, 11, [0, '#ffffff', 0.4, '#8affb0', 1, 'rgba(60,220,120,0)']); q.beginPath(); q.arc(0, 2, 11, 0, 7); q.fill(); }); }
X.kind('p3_bd_seven', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), k = st(p, t, V), i, B = [], sd = Math.floor(time * 11); if (!G || off(p)) return; G.glow(g, x, y - 70, 130, '#2ad86a', 0.6 * al); for (i = 0; i < 7; i++) { var a = tm * 0.9 + i * 0.8976; B.push([x + cos(a) * 84 * k, y - 70 + sin(a) * 27 * k + 5 * sin(tm * 2.4 + i * 2), sin(a), i]); } for (i = 0; i < 7; i++) { var q = B[(i + 2) % 7]; if (V.calmN || hs(sd, i) > 0.45) G.bolt(g, B[i][0], B[i][1], q[0], q[1], i % 2 ? '#4aff8a' : '#d8ffe4', 0.8 * al, sd + i, { w: 1.5, jit: 7, segs: 7, fork: 1 }); } B.sort(function (a, b) { return a[2] - b[2]; }).forEach(function (b) { var z = 0.84 + 0.22 * b[2]; G.glow(g, b[0], b[1], 30 * z, '#3aff8a', 0.6 * al); g.save(); g.translate(b[0], b[1]); g.rotate(0.3 * sin(tm * 1.7 + b[3])); put(g, p3Shard(), 0, 0, z, null, al); g.restore(); }); } });
// ── 해그리드: 우산이 날아간 자리에 집채만 하게 자란 호박과 작은 용 한 마리
P.p3_pumpkin = function () { return bake('p3_pumpkin', 224, 108, 112, 98, function (q) { var i; [[-70, 0.66], [72, 0.6], [0, 1]].forEach(function (o) { q.save(); q.translate(o[0], 0); q.scale(o[1], o[1]); q.fillStyle = '#3a1404'; q.beginPath(); q.ellipse(0, -32, 53, 38, 0, 0, 7); q.fill(); for (i = 0; i < 7; i++) { var X0 = [-36, 36, -24, 24, -12, 12, 0][i], w = [15, 15, 18, 18, 19, 19, 20][i]; q.fillStyle = '#8a3608'; q.beginPath(); q.ellipse(X0, -32, w + 1.6, 35, 0, 0, 7); q.fill(); q.fillStyle = rg(q, X0 - 4, -48, 2, 42, [0, '#ffd87a', 0.35, '#ff9a2a', 0.8, '#e0620e', 1, '#a83e08']); q.beginPath(); q.ellipse(X0, -32, w, 33.6, 0, 0, 7); q.fill(); } q.strokeStyle = '#1c2a0c'; q.lineWidth = 12; q.lineCap = 'round'; q.beginPath(); q.moveTo(0, -64); q.quadraticCurveTo(1, -78, 12, -84); q.stroke(); q.strokeStyle = '#5a8a2a'; q.lineWidth = 7.6; q.stroke(); q.strokeStyle = '#a8d85a'; q.lineWidth = 2; q.beginPath(); q.moveTo(-2, -66); q.quadraticCurveTo(-1, -78, 9, -85); q.stroke(); q.restore(); }); for (i = 0; i < 14; i++) { if ([1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1][i]) continue; var x = -100 + i * 15.4, r = 8 + 5 * hs(i, 1); q.fillStyle = '#122c0e'; q.beginPath(); q.ellipse(x, 2, r + 2, r * 0.66 + 1.6, hs(i, 2) - 0.5, 0, 7); q.fill(); q.fillStyle = i % 2 ? '#3e8a34' : '#5aa844'; q.beginPath(); q.ellipse(x, 1, r, r * 0.66, hs(i, 2) - 0.5, 0, 7); q.fill(); q.strokeStyle = '#a8d878'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(x - r * 0.7, 1); q.lineTo(x + r * 0.7, 0); q.stroke(); } }); };
// ── 디오: 멎은 시간 위로 커다란 달과 박쥐, 그리고 느리게 떨어지는 칼들
P.p3_moon = function () { return bake('p3_moon', 150, 150, 75, 75, function (q) { var i; q.fillStyle = 'rgba(255,220,110,.16)'; disc(q, 0, 0, 72, 'rgba(255,220,110,.16)'); disc(q, 0, 0, 64, 'rgba(255,220,110,.2)'); disc(q, 0, 0, 56, '#4a2c06'); q.fillStyle = rg(q, -16, -20, 4, 62, [0, '#fffbe0', 0.5, '#ffe07a', 1, '#d89a2a']); q.beginPath(); q.arc(0, 0, 53.6, 0, 7); q.fill(); [[-20, -14, 12], [16, 8, 15], [-10, 24, 8], [26, -22, 7], [-32, 12, 6], [4, -32, 6]].forEach(function (c) { disc(q, c[0], c[1], c[2], 'rgba(190,126,30,.5)'); disc(q, c[0] + 1.6, c[1] + 2, c[2] * 0.84, 'rgba(255,224,130,.7)'); }); }); };
X.kind('p3_do_night', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), i, e, w; if (!G || off(p)) return; G.glow(g, x, y - 70, 130, '#ffcf4a', 0.5 * al); put(g, P.p3_moon(), x, y - 68, 0.98 * st(p, t, V), null, al); for (i = 0; i < 13; i++) { e = V.calmN ? 0.5 : (t * 0.2 + hs(i, 1)) % 1; var px = x + (hs(i, 2) - 0.5) * 220, py = y - 122 + 130 * e, a = 0.5 * (hs(i, 3) - 0.5) + PI; g.save(); g.globalAlpha = al * u01(e * 7) * u01((1 - e) * 5); g.translate(px, py); g.rotate(a); g.scale(1.3, 1.3); g.fillStyle = '#141018'; poly(g, [-3.2, 6, -3, -10, 0, -17, 3, -10, 3.2, 6]); g.fill(); g.fillStyle = '#e8eef8'; poly(g, [-2, 5, -1.8, -9.4, 0, -14.4, 1.8, -9.4, 2, 5]); g.fill(); g.fillStyle = '#8a98b4'; poly(g, [0, 5, 0, -14.4, 1.8, -9.4, 2, 5]); g.fill(); g.fillStyle = '#141018'; g.fillRect(-5, 5, 10, 3); g.fillStyle = '#ffcf3a'; g.fillRect(-2, 8, 4, 8); g.restore(); } for (i = 0; i < 6; i++) { var b = tm * 0.7 + i * 1.05; w = V.calmN ? 0.5 : sin(time * 12 + i * 2); g.save(); g.globalAlpha = al; g.translate(x + cos(b) * (54 + 10 * i), y - 72 + sin(b * 1.3) * 30); g.scale(0.8 + 0.1 * i, 0.8 + 0.1 * i); g.fillStyle = '#120a16'; g.beginPath(); g.moveTo(0, -3); g.quadraticCurveTo(-7, -9 - 5 * w, -15, -3 - 7 * w); g.quadraticCurveTo(-9, -1, -7, 3); g.lineTo(0, 4); g.lineTo(7, 3); g.quadraticCurveTo(9, -1, 15, -3 - 7 * w); g.quadraticCurveTo(7, -9 - 5 * w, 0, -3); g.fill(); g.restore(); } } });
// ── 텐신한: 구덩이 위로 겹겹이 떠오르는 네모난 빛의 틀
X.kind('p3_tn_frames', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), i, e, j; if (!G || off(p)) return; G.glow(g, x, y - 60, 120, '#ffb03a', 0.6 * al); for (i = 0; i < 6; i++) { e = V.calmN ? (i + 0.5) / 6 : (t * 0.22 + i / 6) % 1; var Y = y - 4 - 116 * e, R = 84 * (1 - 0.55 * e), a = al * u01(e * 6) * u01((1 - e) * 3.4); g.save(); g.translate(x, Y); g.scale(1, 0.5); g.rotate(PI / 4 + 0.25 * sin(tm + i) * e); g.globalCompositeOperation = 'lighter'; [['#ff7a1c', 11, 0.4], ['#ffc84a', 5, 0.9], ['#ffffff', 1.8, 1]].forEach(function (c) { g.globalAlpha = a * c[2]; g.strokeStyle = c[0]; g.lineWidth = c[1]; g.strokeRect(-R * 0.74, -R * 0.74, R * 1.48, R * 1.48); }); g.restore(); } for (j = 0; j < 4; j++) G.streak(g, x + [-82, 82, 0, 0][j], y + [0, 0, -40, 40][j] - 2, x + [-38, 38, 0, 0][j], y - 118 + [0, 0, -18, 18][j], 3, '#ffd87a', 0.5 * al); if (!V.lite) G.embers(g, x, y, 120, 130, tm, 5, '#ffe09a', 12, al); } });
// ── 누피: 주먹에 깨진 하늘. 틈으로 별바다가 보이고 유리 조각이 떠 있다
P.p3_rift = function () { return bake('p3_rift', 236, 126, 118, 66, function (q) { var i, A = [], B = []; for (i = 0; i < 22; i++) { var a = i * 0.2856, r = (i % 2 ? 0.62 : 1) * (0.84 + 0.3 * hs(i, 1)); A.push(cos(a) * 86 * r, sin(a) * 46 * r); B.push(cos(a) * 96 * r, sin(a) * 52 * r); } q.fillStyle = '#120420'; poly(q, B); q.fill(); q.fillStyle = '#e0b0ff'; poly(q, B.map(function (v) { return v * 0.97; })); q.fill(); q.save(); poly(q, A); q.fillStyle = rg(q, 0, 0, 6, 88, [0, '#fff0ff', 0.14, '#e070ff', 0.4, '#5a1ac0', 0.75, '#1c0a5a', 1, '#0a0430']); q.fill(); q.clip(); for (i = 0; i < 90; i++) disc(q, -90 + 180 * hs(i, 2), -50 + 100 * hs(i, 3), 0.5 + 1.3 * hs(i, 4) * hs(i, 5), i % 4 ? '#ffffff' : '#ffb8ff'); q.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { q.strokeStyle = ['rgba(200,90,255,.5)', 'rgba(90,140,255,.5)', 'rgba(255,150,230,.5)'][i]; q.lineWidth = 9 - i * 2; q.beginPath(); for (var j = 0; j <= 24; j++) { var b = i * 2.1 + j * 0.16, R = 5 + j * 3; q[j ? 'lineTo' : 'moveTo'](cos(b) * R, sin(b) * R * 0.55); } q.stroke(); } q.restore(); q.strokeStyle = '#f4e0ff'; q.lineCap = 'round'; for (i = 0; i < 14; i++) { a = i * 0.4488 + 0.2 * hs(i, 6); r = 1.02 + 0.26 * hs(i, 7); q.lineWidth = 1.8; q.beginPath(); q.moveTo(cos(a) * 84, sin(a) * 45); q.lineTo(cos(a + 0.07) * 100 * r * 0.96, sin(a + 0.07) * 54 * r * 0.96); q.lineTo(cos(a) * 104 * r, sin(a) * 56 * r); q.stroke(); } }); };
X.kind('p3_np_sky', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t, 0.12), i; if (!G || off(p)) return; y -= 66; G.glow(g, x, y, 130, '#b04aff', 0.65 * al); put(g, P.p3_rift(), x, y, st(p, t, V), null, al); for (i = 0; i < 16; i++) { var a = i * 0.393 + 0.2, r = (74 + 34 * hs(i, 1)) * (V.calmN ? 1 : G.out(u01(t / 0.8))), s = 4 + 6 * hs(i, 2); g.save(); g.globalAlpha = al; g.translate(x + cos(a) * r, y + sin(a) * r * 0.56 + 4 * sin(tm * 1.6 + i)); g.rotate(tm * (hs(i, 3) - 0.5) * 2 + i); g.fillStyle = '#1c0830'; poly(g, [-s - 1.4, s * 0.5, 0, -s - 1.6, s + 1.4, s * 0.8]); g.fill(); g.fillStyle = i % 2 ? '#b88aff' : '#f0dcff'; poly(g, [-s, s * 0.4, 0, -s, s, s * 0.6]); g.fill(); g.restore(); } for (i = 0; i < 3; i++) G.flare(g, x + 60 * (hs(i, 8) - 0.5), y + 30 * (hs(i, 9) - 0.5), 14 + 8 * sin(tm * 4 + i * 2), '#ffffff', al * 0.8, 0.3); } });
// ── 락: 땅 끝까지 박힌 커다란 돌창
P.p3_rspear = function () { return bake('p3_rspear', 96, 158, 48, 134, function (q) { var i, k = '#14100a'; q.save(); q.rotate(0.2); [[k, 13], ['#7a4a22', 8.6], ['#c88a4a', 2.4]].forEach(function (c, j) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(j === 2 ? -2 : 0, -126); q.lineTo(j === 2 ? -2 : 0, -40); q.stroke(); }); for (i = 0; i < 6; i++) { q.strokeStyle = k; q.lineWidth = 7; q.beginPath(); q.moveTo(-7, -58 + i * 4); q.lineTo(7, -54 + i * 4); q.stroke(); q.strokeStyle = '#e8d8a8'; q.lineWidth = 2.6; q.stroke(); } q.fillStyle = k; poly(q, [-23, -38, 0, -50, 23, -38, 19, -12, 0, 14, -19, -12]); q.fill(); q.fillStyle = '#7e9a72'; poly(q, [-20, -36, 0, -46, 20, -36, 16, -12, 0, 9, -16, -12]); q.fill(); q.fillStyle = '#c0d8ae'; poly(q, [-20, -36, 0, -46, -2, -20, -16, -12]); q.fill(); q.fillStyle = '#4a6448'; poly(q, [20, -36, -2, -20, 0, 9, 16, -12]); q.fill(); [[9, '#e83a2a'], [-9, '#3ac05a'], [14, '#ffcf3a']].forEach(function (f, i) { q.strokeStyle = k; q.lineWidth = 2; q.beginPath(); q.moveTo(0, -66); q.lineTo(f[0], -52); q.stroke(); q.fillStyle = k; q.beginPath(); q.ellipse(f[0] * 1.4, -40, 5, 13, -f[0] * 0.02, 0, 7); q.fill(); q.fillStyle = f[1]; q.beginPath(); q.ellipse(f[0] * 1.4, -40, 3.4, 11, -f[0] * 0.02, 0, 7); q.fill(); }); q.restore(); [[-32, 0, 6], [31, 1, 7], [-20, 7, 9], [20, 8, 8], [-6, 13, 11], [9, 14, 8], [-38, 8, 3.5], [36, 11, 4], [-14, 17, 4]].forEach(function (r, i) { var x = r[0], b = r[1], s = r[2]; q.fillStyle = k; poly(q, [x - s - 1.4, b, x - s * 0.9, b - s * 0.9, x - s * 0.1, b - s * 1.5 - 1, x + s * 0.9, b - s * 0.8, x + s + 1.4, b + 0.4, x + s * 0.3, b + s * 0.4 + 1]); q.fill(); q.fillStyle = i % 2 ? '#8a8a6a' : '#a8a888'; poly(q, [x - s + 0.6, b - 0.6, x - s * 0.7, b - s * 0.8, x - s * 0.1, b - s * 1.3, x + s * 0.7, b - s * 0.7, x + s - 0.6, b - 0.4, x + s * 0.3, b + s * 0.3]); q.fill(); q.fillStyle = 'rgba(24,24,14,.35)'; poly(q, [x - s * 0.1, b - s * 1.3, x + s * 0.7, b - s * 0.7, x + s - 0.6, b - 0.4, x + s * 0.2, b + s * 0.2]); q.fill(); });      // 창이 튀겨 낸 돌은 둥글게 둘러선다
  }); };
// ── 밤: 하늘에 걸려 천천히 도는 푸른 별무리의 문
X.kind('p3_bm_gate', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), k = st(p, t, V), i, j; if (!G || off(p)) return; y -= 68; G.glow(g, x, y, 130, '#3a5aff', 0.7 * al); g.save(); g.globalAlpha *= al; disc(g, x, y, 48 * k, '#05061c'); for (i = 0; i < 30; i++) { j = i * 2.4; disc(g, x + cos(j) * 44 * k * Math.sqrt(i / 30), y + sin(j) * 44 * k * Math.sqrt(i / 30), 0.6 + 0.9 * hs(i, 1), i % 3 ? '#ffffff' : '#8ac0ff'); } g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 4; i++) for (j = 0; j < 7; j++) { var a = tm * (1.5 - 0.5 * i) * (i % 2 ? -1 : 1) + j * 0.8976; g.strokeStyle = ['#ffffff', '#8ac0ff', '#5a7aff', '#9a6aff'][i]; g.globalAlpha = al * (0.95 - 0.16 * i); g.lineWidth = 4 - 0.7 * i; g.beginPath(); g.arc(x, y, (48 + i * 8.5) * k, a, a + 0.62 - 0.07 * i); g.stroke(); } g.restore(); for (i = 0; i < 8; i++) { a = tm * 0.8 + i * 0.7854; G.flare(g, x + cos(a) * 62 * k, y + sin(a) * 62 * k, 9, '#dfe8ff', al, a); } if (!V.calmN) for (i = 0; i < 10; i++) { j = (t * 0.7 + hs(i, 4)) % 1; G.streak(g, x + (hs(i, 5) - 0.5) * 180 * (1 - j), y + 92 * (1 - j) + 12, x + (hs(i, 5) - 0.5) * 180 * (1 - Math.min(1, j + 0.1)), y + 92 * (1 - Math.min(1, j + 0.1)), 2.4, '#8ac0ff', al * sin(PI * j)); } } });
// ── 마르코: 하늘에서 쏟아져 내리는 푸른 불꽃 깃
function p3Plume2() { return bake('p3_bluefeather', 26, 62, 13, 31, function (q) { [['#0a2a6a', 2], ['#2a8af0', 0], ['#8ae8ff', -2.6]].forEach(function (c) { var m = c[1]; q.fillStyle = c[0]; q.beginPath(); q.moveTo(0, 27 + m); q.bezierCurveTo(-13 - m, 8, -10 - m, -16, 1, -27 - m); q.bezierCurveTo(12 + m, -14, 11 + m, 10, 0, 27 + m); q.fill(); }); q.strokeStyle = '#fff6b0'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(0, 28); q.quadraticCurveTo(-1, 0, 1, -22); q.stroke(); q.fillStyle = '#ffd24a'; q.beginPath(); q.ellipse(0.6, -14, 3, 5.4, 0, 0, 7); q.fill(); }); }
X.kind('p3_mc_rain', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = env(p, t), i, e, n = V.lite ? 10 : 20; if (!G) return; G.glow(g, x, y - 90, 130, '#3aa8ff', 0.5 * al); for (i = 0; i < n; i++) { e = V.calmN ? hs(i, 1) * 0.8 + 0.1 : (t * (0.28 + 0.14 * hs(i, 6)) + hs(i, 1)) % 1; var px = x - 110 + 220 * hs(i, 2) + 16 * sin(tm * 1.8 + i), py = y - 130 + 136 * e, a = al * u01(e * 7) * u01((1 - e) * 5); G.glow(g, px, py, 20, '#4ad8ff', 0.5 * a); g.save(); g.translate(px, py); g.rotate(0.9 * sin(tm * 1.9 + i * 2)); put(g, p3Plume2(), 0, 0, 0.62 + 0.5 * hs(i, 3), null, a); g.restore(); } } });
// ── 해리: 은빛 뿔을 편 수사슴
P.p3_stag = function () { return bake('p3_stag', 200, 176, 100, 166, function (q) { var i, D = P.p3_doe(); function an(w, c) { q.strokeStyle = c; q.lineCap = q.lineJoin = 'round'; [[46, -128, 40, -146, 20, -156, w], [37, -146, 30, -140, 18, -140, w * 0.8], [30, -151, 26, -160, 27, -164, w * 0.7], [53, -128, 60, -146, 82, -152, w], [62, -144, 72, -142, 80, -138, w * 0.8], [70, -149, 72, -158, 69, -164, w * 0.7]].forEach(function (b) { q.lineWidth = b[6]; q.beginPath(); q.moveTo(b[0], b[1]); q.quadraticCurveTo(b[2], b[3], b[4], b[5]); q.stroke(); }); } q.globalAlpha = 0.14; an(17, '#8ab4ff'); an(12, '#8ab4ff'); q.globalAlpha = 1; an(8.4, '#5a78c8'); if (D) q.drawImage(D, -D.ox, -D.oy, D.w, D.h); an(5, '#f4f9ff'); q.fillStyle = '#eef5ff'; for (i = 0; i < 7; i++) { q.beginPath(); q.ellipse(30 - i * 1.5, -94 + i * 5.4, 6.4 - 0.4 * i, 5, 0.6, 0, 7); q.fill(); } }); };
X.kind('p3_hr_stag', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : time, al = u01(t / 0.25) * u01((p.dur - t) / 0.9), k = V.calmN ? 1 : G ? G.out(u01(t / 0.7)) : 1, s = p.s || 1, i, e, hp = V.calmN ? 0 : 26 * sin(PI * u01(t / 0.7)), X0 = x - s * 90 * (1 - k); if (!G || off(p)) return; y -= 12; G.glow(g, x, y - 60, 130, '#8ab4ff', 0.75 * al); if (k < 1) for (i = 3; i > 0; i--) put(g, P.p3_stag(), X0 - s * i * 20 * (1 - k), y - hp, s * 0.64, 0.64, al * 0.2 * (1 - k)); put(g, K.w3.lit(P.p3_stag(), 0.12), X0, y - hp, s * 0.64, 0.64, al); for (i = 0; i < 2; i++) { e = (tm * 0.4 + i / 2) % 1; G.ring(g, x, y + 2, 24 + 90 * e, '#dce8ff', al * (1 - e) * 0.8, { w: 3 * (1 - e) + 0.5, sq: 0.36 }); } if (V.calmN) return; for (i = 0; i < 16; i++) { e = (t * 0.5 + hs(i, 1)) % 1; G.flare(g, x + (hs(i, 2) - 0.5) * 210, y + 10 - 120 * e, 3 + 5 * hs(i, 3), '#eaf2ff', al * sin(PI * e), 0); } } });
// ── 손오공: 복숭아꽃이 핀 화과산과 쏟아지는 폭포
P.p3_huaguo = function () { return bake('p3_huaguo', 236, 124, 118, 110, function (q) { var i, j, k = '#10221c'; function rk(A, m) { poly(q, A); q.lineJoin = 'round'; q.strokeStyle = k; q.lineWidth = 5; q.stroke(); q.fillStyle = m; q.fill(); } [[[-112, 6, -104, -40, -88, -72, -72, -86, -56, -70, -46, -34, -40, 6], '#4c8a78'], [[40, 6, 46, -38, 58, -74, 76, -92, 92, -70, 106, -36, 114, 6], '#4c8a78'], [[-66, 6, -58, -54, -44, -90, -24, -106, -13, -98, -14, 6], '#6aa890'], [[14, 6, 13, -99, 26, -108, 46, -88, 60, -50, 68, 6], '#6aa890']].forEach(function (r) { rk(r[0], r[1]); }); [[-88, -72, 1], [-72, -86, 1], [76, -92, 1], [-44, -90, 1], [-24, -106, 1], [26, -108, 1], [46, -88, 1]].forEach(function (c, i) { q.fillStyle = 'rgba(200,244,214,.55)'; poly(q, [c[0], c[1] + 2, c[0] - 9, c[1] + 30, c[0] - 13, c[1] + 66, c[0] - 3, c[1] + 40]); q.fill(); q.fillStyle = 'rgba(10,40,36,.35)'; poly(q, [c[0], c[1] + 2, c[0] + 9, c[1] + 26, c[0] + 15, c[1] + 70, c[0] + 3, c[1] + 44]); q.fill(); }); q.fillStyle = '#0e4a78'; poly(q, [-15, -100, 15, -101, 24, 6, -24, 6]); q.fill(); q.fillStyle = lg(q, 0, -100, 0, 6, [0, '#eafaff', 0.3, '#8ad4f6', 1, '#dff6ff']); poly(q, [-13, -98, 13, -99, 21, 6, -21, 6]); q.fill(); [[-98, -52, 15], [-62, -78, 15], [-38, -52, 12], [88, -70, 16], [62, -62, 13], [36, -96, 13], [-30, -104, 12], [100, -30, 13], [-104, -22, 13]].forEach(function (t, n) { q.strokeStyle = '#3a1e10'; q.lineWidth = 4; q.lineCap = 'round'; q.beginPath(); q.moveTo(t[0] + 3, t[1] + 20); q.quadraticCurveTo(t[0] - 2, t[1] + 10, t[0], t[1]); q.stroke(); [['#7a2448', 2], ['#f07aa8', 0], ['#ffb8d4', -3.4], ['#fff0f6', -7]].forEach(function (c) { for (j = 0; j < 7; j++) { var a = j * 0.8976 + n, r = t[2] * 0.42 + c[1] * 0.6; if (r > 0.4) disc(q, t[0] + cos(a) * t[2] * 0.62 - (c[1] < 0 ? 1 : 0), t[1] + sin(a) * t[2] * 0.4 + c[1] * 0.35, r, c[0]); } }); }); q.globalCompositeOperation = 'destination-out'; q.fillStyle = lg(q, 0, -12, 0, 9, [0, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(-118, -12, 236, 26); }); };
X.kind('p3_wk_falls', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, t = f * p.dur, tm = V.calmN ? 0 : t, al = u01(t / 0.12) * u01((p.dur - t) / 0.7), k = st(p, t, V), i, e; if (!G) return; y -= 12; x -= (p.s || 1) * 15; G.glow(g, x, y - 60, 120, '#ffe08a', 0.5 * al); g.save(); g.translate(x, y); g.scale(1, k); put(g, P.p3_huaguo(), 0, 0, 0.98, 0.86, al); g.restore(); g.save(); g.globalAlpha *= al; for (i = 0; i < 16; i++) { e = V.calmN ? i / 16 : (t * 1.5 + hs(i, 1)) % 1; var w = 12 + 8 * e, px = x + (hs(i, 2) - 0.5) * 2 * w; g.fillStyle = i % 3 ? '#ffffff' : '#5ab8ec'; g.fillRect(px, y - 82 * k * (1 - e), 1.8, 12); } g.restore(); for (i = 0; i < 9; i++) { e = V.calmN ? 0.4 : (t * 0.8 + i / 9) % 1; G.soft(g, x + (hs(i, 3) - 0.5) * 66, y + 2 - 12 * e, 12 + 12 * e, '#ffffff', 0.75 * (1 - e) * al, 0.7); } if (V.calmN) return; for (i = 0; i < 18; i++) { e = (t * 0.34 + hs(i, 4)) % 1; g.save(); g.globalAlpha = al * sin(PI * e); g.translate(x + (hs(i, 5) - 0.5) * 220 + 22 * e, y - 104 + 140 * e); g.rotate(tm * 2 + i); g.fillStyle = i % 2 ? '#ffb8d4' : '#ffe8f2'; g.beginPath(); g.ellipse(0, 0, 3.4, 1.8, 0, 0, 7); g.fill(); g.restore(); } } });
})();
