// 필살기 대개편 (sk2) 4번 몫 둘째 묶음. 설계는 docs/sk2/design-4.json, 만드는 법은 docs/sk2/BUILD.md
//   쵸파 변신(고치는 주먹) · 간달프 반격(빛의 선) · 배트맨 표식 · 원더우먼 반격(팔찌) · 플래시 시간 · 슈퍼맨 한 방 · 로빈 휩쓸기
//   캣우먼 속임수(훔치기) · 조커 진(웃음 연기) · 카라 낙하 · 그린 애로우 연쇄 · 자타나 끌어모으기 · 레이븐 변신(검은 날개)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }
// 옛 병과 방향 장면(direction.js)도 그리지 않는다: 틀의 QUIET 에는 scene 이 없어 옛 줄기 그림이 새 장면 위에 남는다
var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };

// ───────── 배트맨 · 꽂힌 표창: 각성은 아군이 치면 한 번 더 작게 터진다 ─────────
K.state('bt_dart', { every: 1, k: 'bt_dart',
  took: function (sim, v, dmg, src, o, st) {
    if (!st.e.pop || st.n >= 1 || !src || src.dead || src.id === st.by || o.skill) return;
    var by = sim.byId[st.by]; if (!by || by.dead || src.side !== by.side) return;
    st.n = 1; K.sub(sim, by, st.sid, v, { r: 0, eff: [{ t: 'dmg', m: st.e.pop }] });
  } });
// ───────── 캣우먼 · 채찍 끝에 걸린 좋은 효과를 걷어 온다 ─────────
var GOOD = ['atk', 'def', 'quick', 'spd', 'mag', 'res', 'shd'];
K.state('cw_take', { every: 0.05,
  tick: function (sim, v, st) {
    if (st.n) return; st.n = 1;
    var by = sim.byId[st.by], s, b, got = null; if (!by || by.dead || !v.buffs) { K.off(sim, v, 'cw_take'); return; }
    for (var i = 0; i < GOOD.length && !got; i++) { s = GOOD[i]; b = v.buffs[s]; if (b && b.p > 0 && s !== 'shd') got = s; }
    if (got) {
      var p = v.buffs[got].p, dur = st.e.keep || 6, give = [by];
      delete v.buffs[got]; sim.emit({ t: 'buff', id: v.id, s: got, p: 0 });
      if (st.e.share) K.near(sim, by, st.e.share, by, false).forEach(function (a) { if (a !== by && give.length < 3) give.push(a); });
      give.forEach(function (a) { var ob = a.buffs[got]; if (ob && ob.p >= p) return; a.buffs[got] = { p: p, t: dur }; sim.emit({ t: 'buff', id: a.id, s: got, p: p }); });
    }
    K.off(sim, v, 'cw_take');
  } });

// ───────── 쵸파 · 럼블볼: 큰 순록 의사가 되어 평타가 곁의 아군을 고친다 ─────────
K.hero('chopper', { solo: MUTE, arch: 'form', c: ['#ff8ab0', '#3a1a0a', '#e8fff0'],
  base: { name: '럼블볼', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.5],
    eff: [{ t: 'heal', m: 0.5 }, { t: 'mend', r: 6, m: 1.8 }, { t: 'buff', s: 'atk', p: 30, dur: 10, to: 'self' }, { t: 'buff', s: 'def', p: 30, dur: 10, to: 'self' }, { t: 'wForm', dur: 10, r: 1, aid: [{ t: 'heal', m: 0.15 }], k: 'ch_paw' }],
    desc: '동그란 약을 깨물면 몸이 부풀어 큰 털북숭이 의사가 된다. 모든 아군을 조금 고치고 가장 다친 아군에게 큰 손을 얹어 크게 고친다. 10초 동안 공격 · 방어 +30%, 평타가 맞은 곳 둘레 1칸의 아군을 조금씩 고친다.' },
  aw: { name: '몬스터 포인트', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'haste', beats: [0.7],
    eff: [{ t: 'heal', m: 0.64 }, { t: 'mend', r: 6, m: 2.4 }, { t: 'buff', s: 'atk', p: 50, dur: 12, to: 'self' }, { t: 'buff', s: 'def', p: 40, dur: 12, to: 'self' }, { t: 'wForm', dur: 12, r: 2, aid: [{ t: 'heal', m: 0.15 }], k: 'ch_paw' }],
    desc: '몸이 아주 커져 머리가 하늘에 닿는다. 모든 아군을 고치고 가장 다친 아군은 더 크게. 12초 동안 공격 +50%, 방어 +40%, 평타가 둘레 2칸의 아군을 고친다.' } });

// ───────── 간달프 · 지팡이를 꽂아 넘을 수 없는 빛의 선 ─────────
K.hero('gandalf', { solo: MUTE, arch: 'counter', c: ['#ffffff', '#6a6a72', '#e8f0ff'],
  base: { name: '너는 지나갈 수 없다', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.45],
    eff: [{ t: 'dmg', m: 1.7, type: 'magic' }, { t: 'knock', n: 2 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'shd', m: 1, dur: 12, to: 'ally', r: 2 }],
    zone: { dur: 4, every: 1, to: 'foe', eff: [{ t: 'knock', n: 1 }] },
    desc: '지팡이를 높이 들었다가 땅에 꽂으면 하얀 빛이 땅을 가로지른다. 둘레 2칸 적에게 마법 170%, 2칸 밀어내고 1.5초 묶는다. 둘레 2칸 아군에게 보호막. 빛은 4초 동안 남아 넘어오려는 적을 한 칸씩 되민다.' },
  aw: { name: '백색의 마법사', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.55],
    eff: [{ t: 'dmg', m: 2.2, type: 'magic' }, { t: 'knock', n: 3 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'shd', m: 1.4, dur: 14, to: 'ally', r: 2 }, { t: 'cleanse', to: 'ally', r: 2 }],
    zone: { dur: 6, every: 1, to: 'foe', eff: [{ t: 'knock', n: 1 }] },
    desc: '회색 옷이 하얗게 바뀌고 빛의 선이 두 줄이 된다. 둘레 2칸 적에게 마법 220%, 3칸 밀어내고 1.5초 묶는다. 둘레 2칸 아군에게 큰 보호막과 상태 이상 풀기. 빛은 6초 동안 넘어오려는 적을 되민다.' } });

// ───────── 배트맨 · 연막 속 박쥐 표창, 망토를 펴면 터진다 ─────────
K.hero('batman', { solo: MUTE, arch: 'mark', c: ['#2a2a34', '#0a0a10', '#ffd84a'],
  base: { name: '어둠 속의 주먹', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.3, 0.9],
    eff: [{ t: 'dmg', m: 0.35, drain: 0.3 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'wState', s: 'bt_dart', dur: 8 }, E({ t: 'dmg', m: 1.75, drain: 0.3 }, 1)],
    desc: '연막탄이 터져 둘레가 검게 덮이고, 연기 속에서 박쥐 표창이 둘레 2칸 적마다 꽂힌다 (표식: 8초 동안 받는 피해 +20%). 연기가 걷히며 망토를 펴면 꽂힌 표창이 차례로 터진다. 준 피해의 30%만큼 회복.' },
  aw: { name: '나는 밤이다', tg: 'self', area: 'r2', side: 'enemy', fx: 'slash', ic: 'skewer', beats: [0.3, 1.0],
    eff: [{ t: 'dmg', m: 0.45, drain: 0.4 }, { t: 'status', s: 'mark', dur: 10, p: 25 }, { t: 'wState', s: 'bt_dart', dur: 10, pop: 0.4 }, E({ t: 'dmg', m: 2.2, drain: 0.4 }, 1), E({ t: 'buff', s: 'atk', p: 20, dur: 10, to: 'self' }, 1)],
    desc: '박쥐 떼가 연기 대신 몰려와 둘레 2칸에 표창을 꽂고 (표식), 하늘을 덮은 망토가 접히며 한꺼번에 터진다. 40% 회복, 내 공격 +20% (10초). 표식이 남은 적을 아군이 치면 표창이 한 번 더 작게 터진다.' } });

// ───────── 원더우먼 · 팔찌를 맞부딪치고 올가미로 끌어온다 ─────────
K.hero('wonder', { solo: MUTE, arch: 'counter', c: ['#ffd23a', '#8a1a1a', '#fff4c0'],
  base: { name: '진실의 올가미', tg: 'dir', len: 5, fx: 'slash', ic: 'brace', beats: [0.38, 0.77, 1.15],
    eff: [{ t: 'dmg', m: 0.64 }, E({ t: 'dmg', m: 0.64 }, 1), E({ t: 'dmg', m: 1.16 }, 2), E({ t: 'taunt', dur: 5 }, 2), E({ t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10, to: 'ally', r: 2 }, 2), E({ t: 'wDeflect', dur: 5, p: 0.3 }, 2)],
    desc: '두 팔찌를 머리 위에서 맞부딪치면 금빛 물결이 퍼지고, 빛나는 올가미가 직선 5칸으로 날아가 세 번 휘감는다. 끌려온 적은 5초 동안 나를 노려본다. 둘레 2칸 아군에게 보호막. 5초 동안 날아오는 공격의 30%를 팔찌로 되돌린다.' },
  aw: { name: '팔찌 부딪치기', tg: 'dir', len: 5, fx: 'slash', ic: 'brace', beats: [0.26, 0.51, 0.77, 1.03],
    eff: [{ t: 'dmg', m: 0.5 }, E({ t: 'dmg', m: 0.5 }, 1), E({ t: 'dmg', m: 0.5 }, 2), E({ t: 'dmg', m: 1.7 }, 3), E({ t: 'taunt', dur: 6 }, 3), E({ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12, to: 'ally', r: 3 }, 3), E({ t: 'wDeflect', dur: 6, p: 0.5 }, 3)],
    desc: '팔찌를 크게 부딪쳐 퍼지는 물결로 앞을 세 번 휩쓸고 마지막에 더 크게 부딪친다. 6초 동안 나를 노려보게 하고, 둘레 3칸 아군에게 큰 보호막. 6초 동안 날아오는 공격의 50%를 되돌린다.' } });

// ───────── 플래시 · 색이 빠진 세상, 지그재그 번개 ─────────
K.hero('flash', { solo: MUTE, arch: 'time', c: ['#ffe03a', '#8a0a0a', '#fffbe0'],
  base: { name: '번개 달리기', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust', beats: [0.2, 0.95],
    eff: [E({ t: 'dmg', m: 1.9 }, 1), { t: 'wHold', dur: 1 }, E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 1)],
    desc: '몸을 낮추면 색이 빠지고 세상이 멈춘다. 적 넷이 1초 동안 멈춘 사이 노란 번개가 그 사이를 지그재그로 오가며 친다. 색이 돌아오는 순간 맞은 자국이 한꺼번에 터진다 (200%, 표식).' },
  aw: { name: '시간보다 빠르게', tg: 'multi', n: 4, area: 'single', fx: 'slash', ic: 'gust', beats: [0.2, 0.9, 1.3],
    eff: [E({ t: 'dmg', m: 1.32, drain: 0.3 }, 1), { t: 'wHold', dur: 1.5 }, E({ t: 'dmg', m: 1.32, drain: 0.3 }, 2), E({ t: 'status', s: 'mark', dur: 10, p: 25 }, 2)],
    desc: '번개가 푸른빛으로 바뀌고 잔상이 여럿 남는다. 적 넷이 1.5초 동안 멈춘 사이 두 바퀴 돌며 친다 (모두 245%, 표식). 준 피해의 30%만큼 회복.' } });

// ───────── 슈퍼맨 · 하늘에서 내리꽂는 두 줄기 붉은 빛 ─────────
K.hero('superman', { solo: MUTE, arch: 'snipe', c: ['#ff3a2a', '#1a2a8a', '#fff0e0'],
  base: { name: '눈에서 나가는 빛', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.05],
    eff: [{ t: 'dmg', m: 2.2 }, { t: 'status', s: 'burn', dur: 6, p: 2 }],
    desc: '하늘로 떠올라 아래를 내려다본다. 두 눈이 붉게 달아오르고 겨눈 자리에 붉은 점이 생긴다. 0.4초 뒤 굵은 두 줄기 빛이 내리꽂혀 둘레 2칸을 녹인다 (220%, 불태운다).' },
  aw: { name: '하늘에서 내려온 사람', tg: 'tile', rng: [2, 6], area: 'r2', fx: 'meteor', ic: 'meteor', fall: { delay: 0.4 }, beats: [0.3, 0.7],
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'status', s: 'burn', dur: 8, p: 3 }, E({ t: 'dmg', m: 0.6 }, 1), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 1)],
    desc: '더 높이 올라 빛을 길게 모은다. 빛줄기가 땅에 닿아 둘레 2칸을 녹이고 (230%, 크게 불태운다), 땅에서 십자로 갈라져 한 번 더 태운다 (60%, 표식).' } });

// ───────── 로빈 · 봉을 짚고 몸을 띄워 돌고, 내려서며 찌른다 ─────────
K.hero('robin', { solo: MUTE, arch: 'sweep', c: ['#3aa84a', '#a81a1a', '#ffe03a'],
  base: { name: '긴 봉 찌르기', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.3, 0.6, 0.95],
    eff: [{ t: 'dmg', m: 0.6, to: 'foe', r: 1 }, E({ t: 'dmg', m: 0.6, to: 'foe', r: 1 }, 1), E({ t: 'dmg', m: 2.1 }, 2), E({ t: 'buff', s: 'def', p: -20, dur: 8 }, 2), E({ t: 'gauge', v: 20, to: 'ally', r: 2 }, 2)],
    desc: '봉을 땅에 짚고 몸을 띄워 봉 끝에 매달린 채 둘레 1칸을 두 바퀴 돌며 걷어찬다. 내려서며 봉을 곧게 찔러 직선 5칸을 뚫는다. 맞은 적은 방어 −20% (8초). 둘레 2칸 아군에게 손짓 (게이지 +20).' },
  aw: { name: '이럴 수가', tg: 'dir', len: 5, fx: 'thunder', ic: 'bolt', beats: [0.3, 0.55, 0.8, 1.2],
    eff: [{ t: 'dmg', m: 0.5, to: 'foe', r: 2 }, E({ t: 'dmg', m: 0.5, to: 'foe', r: 2 }, 1), E({ t: 'dmg', m: 0.5, to: 'foe', r: 2 }, 2), E({ t: 'dmg', m: 2.6 }, 3), E({ t: 'buff', s: 'def', p: -25, dur: 10 }, 3), E({ t: 'gauge', v: 30, to: 'ally', r: 3 }, 3)],
    desc: '봉이 길게 늘어나 둘레 2칸을 세 바퀴 돌고, 높이 뛰어올라 앞 5칸을 내려찍는다. 맞은 적은 방어 −25% (10초). 둘레 3칸 아군 게이지 +30.' } });

// ───────── 캣우먼 · 채찍 끝에 걸려 오는 보석 ─────────
K.hero('catwoman', { solo: MUTE, arch: 'trick', c: ['#b06aff', '#14101e', '#ffe8a0'],
  base: { name: '채찍 네 번', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.3],
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'slow', dur: 6 }, { t: 'knock', n: 1 }, { t: 'wState', s: 'cw_take', dur: 1, keep: 6 }],
    desc: '지붕에서 내려오듯 채찍을 네 번 휘둘러 적 넷을 친다 (160%, 둔화, 한 칸 밀어낸다). 채찍 끝이 적마다 좋은 효과 하나를 걷어 오고, 걷어 온 것은 6초 동안 내 것이 된다.' },
  aw: { name: '아홉 목숨', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.35, 0.75],
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'knock', n: 1 }, { t: 'wState', s: 'cw_take', dur: 1, keep: 10, share: 1 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 1)],
    desc: '채찍이 고양이 꼬리처럼 휘어 네 번, 마지막엔 크게 한 바퀴 돈다 (모두 270%, 둔화, 표식). 걷어 온 좋은 효과를 10초 동안 쓰고 둘레 1칸 아군과 나눈다.' } });

// ───────── 조커 · 꽃에서 터지는 웃음 연기 ─────────
K.hero('joker', { solo: MUTE, arch: 'field', c: ['#7ad04a', '#5a2a8a', '#f4e8ff'],
  base: { name: '웃음 꽃', tg: 'enemy', rng: [1, 3], area: 'r1', fx: 'dark', ic: 'mark', beats: [0.4],
    eff: [{ t: 'dmg', m: 2.1, type: 'magic', to: 'foe', r: 0, at: 'tgt' }, { t: 'buff', s: 'atk', p: -30, dur: 10 }, { t: 'blink' }],
    zone: { dur: 5, every: 1, to: 'foe', eff: [{ t: 'dmg', m: 1.0, hitShare: 0.06, type: 'magic' }] },
    desc: '옷깃의 꽃을 내밀면 꽃잎이 부풀다 펑 터진다. 3칸 안의 적 하나에게 마법 210%, 둘레 1칸에 웃음 연기가 5초 동안 남아 1초마다 조금씩. 연기 속 적은 웃다가 공격 −30% (10초). 나는 연기 속으로 사라져 다른 자리에 나타난다.' },
  aw: { name: '마지막 농담', tg: 'enemy', rng: [1, 3], area: 'r1', fx: 'dark', ic: 'mark', beats: [0.5],
    eff: [{ t: 'dmg', m: 2.6, type: 'magic', to: 'foe', r: 0, at: 'tgt' }, { t: 'buff', s: 'atk', p: -35, dur: 12 }, { t: 'gauge', v: -40 }, { t: 'blink' }],
    zone: { dur: 6, every: 1, to: 'foe', eff: [{ t: 'dmg', m: 1.0, hitShare: 0.04, type: 'magic' }], end: [{ t: 'dmg', m: 1.0, hitShare: 0.15, type: 'magic' }] },
    desc: '연기 가운데에 깜짝 상자가 튀어나온다. 적 하나에게 마법 260%, 연기 6초 동안 1초마다 조금씩, 공격 −35%와 게이지 −40. 연기가 걷힐 때 깜짝 상자가 연기 속 적 모두에게 터진다.' } });

// ───────── 카라 · 붉은 꼬리를 끌며 곧장 내리꽂힌다 ─────────
K.hero('kara', { solo: MUTE, arch: 'fall', c: ['#ff3a3a', '#1a3aa8', '#dfe8ff'],
  base: { name: '빨간 망토 낙하', tg: 'tile', rng: [2, 6], area: 'r2', fall: { delay: 0.5 }, fx: 'dive', ic: 'dive', beats: [0.05],
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }],
    desc: '하늘 높이 사라지고 땅에 붉은 동그라미가 그려진다. 0.5초 뒤 붉은 꼬리를 끌며 곧장 내리꽂혀 둘레 2칸에 230%, 한 칸 밀어낸다. 둘레 2칸 아군에게 은빛 보호막.' },
  aw: { name: '크립톤의 딸', tg: 'tile', rng: [2, 6], area: 'r2', fall: { delay: 0.5 }, fx: 'dive', ic: 'dive', beats: [0.05, 0.55],
    eff: [{ t: 'dmg', m: 2.3 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }, E({ t: 'dmg', m: 0.7 }, 1), E({ t: 'knock', n: 2 }, 1)],
    zone: { dur: 4, every: 1, to: 'foe', eff: [{ t: 'status', s: 'slow', dur: 2 }] },
    desc: '내리꽂혀 둘레 2칸에 230%, 두 주먹으로 땅을 한 번 더 내려쳐 70%, 두 칸 밀어낸다. 둘레 3칸 아군에게 큰 보호막. 움푹 꺼진 땅이 4초 남아 들어온 적이 느려진다.' } });

// ───────── 그린 애로우 · 꽂히는 순간 갈라지는 화살촉 ─────────
K.hero('greenarrow', { solo: MUTE, arch: 'chain', c: ['#5ac84a', '#1a3a10', '#e8ffe0'],
  base: { name: '꼼수 화살', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [0.5],
    eff: [{ t: 'dmg', m: 3.6, vs: 'mark', vx: 1.4 }, { t: 'chain', n: 1, r: 3, m: 0.6 }, { t: 'gauge', v: 20, to: 'ally', r: 2 }],
    desc: '끝이 갈라진 화살을 뽑아 8칸 안의 적 하나에게 쏜다 (360%, 표식이 있으면 1.4배). 꽂히는 순간 화살촉이 갈라져 곁의 적 하나에게 튄다 (60%). 둘레 2칸 아군 게이지 +20.' },
  aw: { name: '화살통을 다 비운다', tg: 'enemy', rng: [2, 8], fx: 'mark', ic: 'mark', beats: [1.2],
    eff: [{ t: 'dmg', m: 4.5, vs: 'mark', vx: 1.4 }, { t: 'chain', n: 2, r: 3, m: 0.7 }, { t: 'gauge', v: 30, to: 'ally', r: 3 }],
    desc: '화살을 쉬지 않고 쏘아 적 하나에게 450% (표식이면 1.4배). 갈라진 화살이 곁의 적 둘에게 튕겨 70%, 마지막 화살은 그물이 되어 퍼진다. 둘레 3칸 아군 게이지 +30.' } });

// ───────── 자타나 · 거꾸로 외친 주문에 바닥에서 솟는 밧줄 ─────────
K.hero('zatanna', { solo: MUTE, arch: 'gather', c: ['#ffffff', '#1a1a2a', '#ff5a7a'],
  base: { name: '라어묶 두모', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.6],
    eff: [E({ t: 'dmg', m: 1.9, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 9 }, 1), E({ t: 'gauge', v: -30 }, 1)],
    desc: '지팡이를 돌리며 거꾸로 주문을 외치면 바닥에서 하얀 밧줄이 솟는다. 6칸 안 한 점 둘레 2칸의 적을 한가운데로 감아 끌어오고, 한 다발로 묶인 적 위에서 모자가 펑 튄다 (마법 190%, 둔화 9초, 게이지 −30).' },
  aw: { name: '라져라사 두모', tg: 'tile', rng: [1, 6], area: 'r2', fx: 'ward', ic: 'mark', fall: { delay: 0.4 }, beats: [0.05, 0.6, 1.0],
    eff: [E({ t: 'dmg', m: 2.0, type: 'magic' }, 1), { t: 'wPullTo', r: 2, n: 2 }, E({ t: 'status', s: 'slow', dur: 12 }, 1), E({ t: 'gauge', v: -45 }, 1), E({ t: 'dmg', m: 0.6, type: 'magic' }, 2), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 2)],
    desc: '밧줄로 끌어모아 묶고 마법 200%, 둔화 12초, 게이지 −45. 뒤집힌 모자에서 비둘기 떼가 날아오르며 묶인 적을 한 번 더 띄운다 (60%, 표식).' } });

// ───────── 레이븐 · 숙인 두건 둘레로 피어나는 검은 새 날개 ─────────
K.hero('raven', { solo: MUTE, arch: 'form', c: ['#5a3aa8', '#0a0614', '#ff3a4a'],
  base: { name: '감춰 둔 마음', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.1, 0.45], wx: [{ k: 'healcut', k2: 0.5, dur: 12 }],
    eff: [{ t: 'buff', s: 'atk', p: 60, dur: 12, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 12, to: 'self' }, E({ t: 'dmg', m: 2.0 }, 1), E({ t: 'knock', n: 1 }, 1), E({ t: 'wForm', dur: 12, r: 1, hit: [{ t: 'dmg', m: 0.25 }], k: 'rv_claw' }, 1)],
    desc: '두건을 눌러쓰고 고개를 숙이면 발밑에서 검은 기운이 솟아 큰 새의 날개가 된다. 날개가 펼쳐지며 둘레 적을 할퀴어 밀어낸다 (200%). 12초 동안 공격 +60%, 방어 −30%, 받는 회복 절반, 평타가 둘레 1칸을 함께 할퀸다.' },
  aw: { name: '네 개의 붉은 눈', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.1, 0.45, 0.8], wx: [{ k: 'healcut', k2: 0.5, dur: 12 }],
    eff: [{ t: 'buff', s: 'atk', p: 80, dur: 14, to: 'self' }, { t: 'buff', s: 'def', p: -30, dur: 14, to: 'self' }, E({ t: 'dmg', m: 1.35 }, 1), E({ t: 'dmg', m: 1.35 }, 2), E({ t: 'knock', n: 2 }, 2), E({ t: 'wForm', dur: 14, r: 2, hit: [{ t: 'dmg', m: 0.25 }], k: 'rv_claw' }, 2)],
    desc: '검은 날개 위에 붉은 눈 넷이 뜨고 날개가 두 번 펼쳐진다 (모두 270%), 두 칸 밀어낸다. 14초 동안 공격 +80%, 방어 −30%, 받는 회복 절반, 평타가 둘레 2칸을 할퀸다.' } });

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, PI2 = PI * 2;
function ob(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI2); g.fill(); }
function poly(g, P, c) { g.fillStyle = c; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fill(); }
function fr(g, x, y, an, fn) { g.save(); g.translate(x, y); g.rotate(an); fn(); g.restore(); }
function stroke(g, c, w, P) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }
// 판이 끝나면 남은 그림도 그리지 않는다 (t_impactend)
function kind(n, spec) { var d = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function tgt(c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; return { id: id, q: q || [c.cx, c.cy] }; }
function bat(g, x, y, s, c) { poly(g, [[x, y - s * 0.3], [x - s * 0.4, y - s * 0.6], [x - s, y - s * 0.5], [x - s * 0.7, y], [x - s * 0.4, y - s * 0.1], [x, y + s * 0.5], [x + s * 0.4, y - s * 0.1], [x + s * 0.7, y], [x + s, y - s * 0.5], [x + s * 0.4, y - s * 0.6]], c); }

// ───────── 쵸파 · 작은 순록에서 부풀어 오르는 큰 털북숭이 의사 (뿔이 달린 큰 털 실루엣)
function fur(g, x, y, R, col, dark, an) {      // 털 뭉치를 겹쳐 그린 큰 몸과 순록 뿔
  var i; for (i = 0; i < 14; i++) { var a = i * PI2 / 14; ob(g, x + cos(a) * R * 0.78, y - R + sin(a) * R * 0.9, R * 0.34, R * 0.38, i % 2 ? col : dark); }
  ob(g, x, y - R, R * 0.8, R * 0.9, col); ob(g, x, y - R * 0.7, R * 0.45, R * 0.4, '#e8c8a0');      // 몸통과 배
  g.strokeStyle = '#8a5a2a'; g.lineWidth = Math.max(1, R * 0.1); g.lineCap = 'round';
  [-1, 1].forEach(function (k) { var bx = x + k * R * 0.35, by = y - R * 1.75; g.beginPath(); g.moveTo(bx, by + R * 0.2); g.lineTo(bx + k * R * 0.35, by - R * 0.4 - an); g.lineTo(bx + k * R * 0.6, by - R * 0.55 - an); g.moveTo(bx + k * R * 0.22, by - R * 0.15); g.lineTo(bx + k * R * 0.05, by - R * 0.55 - an); g.stroke(); });      // 순록 뿔
  ob(g, x, y - R * 1.35, R * 0.12, R * 0.1, '#3a7aff');      // 파란 코
}
kind('ch_grow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 약을 깨물고 부풀어 오르는 순간
  var o = at(V, p), e = out(u01(f / 0.45)), a = 1 - u01((f - 0.7) / 0.3), R = (6 + e * (p.big ? 16 : 12)), i;
  g.save(); g.globalAlpha = a * 0.55; g.strokeStyle = '#7aff9a'; g.lineWidth = 2.4; g.beginPath(); g.ellipse(o[0], o[1] + 4, R * 1.8, R * 0.7, 0, 0, PI2); g.stroke();
  g.globalAlpha = a * 0.92; fur(g, o[0], o[1] + 2, R, '#b0703a', '#8a5226', sin(time * 6) * 1.5);
  if (f < 0.35) { g.globalAlpha = 1; ob(g, o[0], o[1] - 30 - R, 3.4, 3.4, '#ff8ab0'); }      // 깨문 동그란 약
  for (i = 0; i < 8; i++) { var an = i * PI / 4 + f * 3; g.globalAlpha = a * (1 - e * 0.5); ob(g, o[0] + cos(an) * (R + 10), o[1] - R + sin(an) * (R * 0.8 + 6), 2, 2, '#7aff9a'); }
  g.restore();
} });
kind('ch_paw', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 변신하는 동안 등 뒤에 비친 큰 털북숭이 그림자
  var o = at(V, p), a = env(f, 0.03, 0.06), br = V.calmN ? 1 : 1 + sin(time * 3) * 0.04;
  g.save(); g.globalAlpha = a * 0.3; ob(g, o[0], o[1] + 4, 16, 6, '#7aff9a'); g.globalAlpha = a * 0.38; fur(g, o[0], o[1] + 4, 15 * br, '#a8683a', '#7a4a22', 0); g.restore();
} });
kind('ch_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가장 다친 아군에게 얹는 큰 털 손
  var o = at(V, p), a = env(f, 0.1, 0.3), d = (1 - out(u01(f / 0.35))) * 16, i;
  g.save(); g.globalAlpha = a * 0.5; ob(g, o[0], o[1] - 8, 16, 16, '#7aff9a'); g.globalAlpha = a; ob(g, o[0], o[1] - 32 - d, 10, 7, '#a8683a');
  for (i = 0; i < 4; i++) ob(g, o[0] - 7 + i * 4.6, o[1] - 26 - d, 2.4, 4, '#a8683a'); ob(g, o[0], o[1] - 33 - d, 4, 3, '#e8fff0'); g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('chopper', big, { motion: big ? '아주 커져 발을 구르며 고치기' : '약을 깨물고 커져서 고치기',
    cast: function (c) { start(c, '#7aff9a', 'sink'); c.sfx('magic'); c.fx('ch_grow', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, big: big, dur: 1.3 }); },
    beat: function (c) { c.sfx('heal'); var best = null, low = 2; c.who(true, function (x, y, n, v) { c.burst(x, y - 0.5, ['#7aff9a', '#e8fff0'], c.lite ? 2 : 5, { spd: 12, up: 26, life: 0.7 }); if (v && v.mhp && v.hp / v.mhp < low) { low = v.hp / v.mhp; best = [x, y, v.id]; } }, 8); if (best) c.fx('ch_hand', { x: best[0], y: best[1], tid: best[2], lx: best[0], ly: best[1], dur: 1.0 }); c.shake(big ? 0.26 : 0.12); } });
});
// ───────── 간달프 · 땅에 꽂힌 지팡이에서 가로로 뻗는 하얀 빛의 선 ─────────
kind('gd_line', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.04, 0.1), L = 42 * out(u01(f / 0.08)), t = V.calmN ? 0 : time, i, j;
  g.save(); for (j = 0; j < (p.big ? 2 : 1); j++) { var yy = y + 6 - j * 7, w = 1 + j * 0.2;
    g.globalAlpha = a * 0.35; ob(g, x, yy, L + 6, 5, '#ffffff'); g.globalAlpha = a * 0.9; g.fillStyle = '#ffffff'; g.fillRect(x - L, yy - 1.2 * w, L * 2, 2.4 * w);
    for (i = 0; i < 5; i++) { var q = (t * 0.7 + i / 5) % 1; g.globalAlpha = a * (1 - q) * 0.8; ob(g, x - L + (i / 5) * L * 2 + 6, yy - q * 12, 1.2, 2, '#e8f0ff'); } }
  g.restore();
} });
kind('gd_staff', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 들었다 꽂히는 지팡이와 그 끝의 빛
  var dn = u01(f / 0.3), hy = y - 6 - (1 - out(dn)) * 18, a = 1 - u01((f - 0.75) / 0.25);
  g.save(); g.globalAlpha = a; stroke(g, '#5a4028', 2.2, [[x, hy - 26], [x, hy + 4]]); g.globalAlpha = a * 0.5; ob(g, x, hy - 28, 8 + dn * 6, 8 + dn * 6, '#ffffff'); g.globalAlpha = a; ob(g, x, hy - 28, 3, 3, '#ffffff');
  if (dn >= 1) { g.globalAlpha = a * (1 - u01((f - 0.3) / 0.3)); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 6, 10 + (f - 0.3) * 60, (10 + (f - 0.3) * 60) * 0.4, 0, 0, PI2); g.stroke(); }
  g.restore();
} });
[false, true].forEach(function (big) {
  var Z = DS.SKILLS[DS.wiUlt('gandalf', big)].zone;
  K.reg('gandalf', big, { motion: big ? '하얀 옷으로 두 줄의 선 긋기' : '지팡이를 꽂아 빛의 선 긋기',
    cast: function (c) { var B = start(c, '#ffffff', 'rise'); c.sfx('charge'); c.fx('gd_staff', { x: c.ux + c.dx * 0.5, y: c.uy, dur: B[0] + 0.8 }); if (big) c.wash('#ffffff', 0.08, 0.6); },
    beat: function (c) { c.boom('shieldSlam').shake(0.22).stop(0.05); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffffff', '#e8f0ff'], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.4 }); }, 8); c.who(true, function (x, y) { c.burst(x, y - 0.6, ['#ffffff'], c.lite ? 1 : 2, { spd: 10, up: 20, life: 0.6 }); }, 6); },
    zone: function (c) { c.fx('gd_line', { x: c.ux + c.dx * 1.4, y: c.uy + c.dy * 1.4, big: big, dur: Z.dur + 0.2 }); } });
});

// ───────── 배트맨 · 연막, 깜빡이는 박쥐 표창, 펼쳐지는 망토 ─────────
kind('bt_dart', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적에게 꽂힌 박쥐 표창 (표창이 남은 동안)
  var o = at(V, p), blink = V.calmN ? 1 : 0.6 + 0.4 * sin(time * 9), a = env(f, 0.02, 0.05);
  g.save(); g.globalAlpha = a; fr(g, o[0] + 5, o[1] - 14, 0.3, function () { bat(g, 0, 0, 4.4, '#14141c'); }); g.globalAlpha = a * 0.6 * blink; ob(g, o[0] + 5, o[1] - 14, 2, 2, '#ffd84a'); g.restore();
} });
kind('bt_smoke', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.5 ? 1 : 1 - u01((f - 0.5) / 0.5), e = out(u01(f / 0.25)), i, n = p.lean ? 8 : 16;
  g.save(); for (i = 0; i < n; i++) { var an = hs(i, 2) * PI2, r = (8 + hs(i, 4) * 34) * e; g.globalAlpha = a * 0.8; ob(g, x + cos(an) * r, y - 6 + sin(an) * r * 0.5, 9 - f * 3, 7 - f * 2, i % 3 ? '#26262e' : '#3a3a44'); }
  if (p.bats && !V.calmN) for (i = 0; i < 10; i++) { var an2 = i * PI2 / 10 + f * 6, r2 = 14 + f * 30; g.globalAlpha = a; bat(g, x + cos(an2) * r2, y - 16 + sin(an2) * r2 * 0.4, 4, '#0a0a10'); }
  g.restore();
} });
kind('bt_cape', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 펼쳐지는 망토
  var e = out(u01(f / 0.3)), a = 1 - u01((f - 0.55) / 0.45), W = (p.big ? 46 : 32) * e;
  g.save(); g.globalAlpha = a * 0.92; poly(g, [[x, y - 26], [x - W * 0.4, y - 22], [x - W, y - 12 - 6 * e], [x - W * 0.8, y - 2], [x - W * 0.55, y - 6], [x - W * 0.3, y + 2], [x, y - 4], [x + W * 0.3, y + 2], [x + W * 0.55, y - 6], [x + W * 0.8, y - 2], [x + W, y - 12 - 6 * e], [x + W * 0.4, y - 22]], '#14141c');
  g.globalAlpha = a * 0.5; poly(g, [[x, y - 24], [x - W * 0.6, y - 14], [x, y - 8], [x + W * 0.6, y - 14]], '#2a2a3a'); g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('batman', big, { motion: big ? '박쥐 떼로 휩쓸고 망토로 터뜨리기' : '연막 속 표창을 망토로 터뜨리기',
    cast: function (c) { var B = start(c, '#ffd84a', 'sink'); c.sfx('smoke'); c.fx('bt_smoke', { x: c.ux, y: c.uy, bats: big, lean: c.lite, dur: B[1] + 0.2 }); },
    beat: function (c, i, L) { if (!L) { c.sfx('slash'); c.hits(function (tx, ty) { c.burst(tx, ty - 0.6, ['#ffd84a'], 1, { spd: 20, up: 10, life: 0.3 }); }, 8); return; }
      c.fx('bt_cape', { x: c.ux, y: c.uy, big: big, dur: 0.8 }); c.boom('curse').shake(big ? 0.3 : 0.22); c.hits(function (tx, ty) { c.burst(tx, ty - 0.6, ['#ffd84a', '#ffffff', '#14141c'], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.4 }); }, 8); } });
});

// ───────── 원더우먼 · 맞부딪친 두 팔찌의 금빛 물결과 올가미 ─────────
kind('ww_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 팔찌가 부딪칠 때 퍼지는 금빛 물결
  var R = 6 + out(f) * (p.big ? 40 : 30), a = 1 - f; g.save(); g.globalAlpha = a; g.strokeStyle = '#ffd23a'; g.lineWidth = 3 * (1 - f) + 0.6; g.beginPath(); g.ellipse(x, y - 18, R, R * 0.6, 0, 0, PI2); g.stroke();
  g.globalAlpha = a * (f < 0.2 ? 1 : 0); ob(g, x - 3, y - 30, 3, 2, '#fff4c0'); ob(g, x + 3, y - 30, 3, 2, '#fff4c0'); g.restore();
} });
kind('ww_lasso', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 직선으로 날아가 휘감는 빛나는 올가미
  var L = p.len * 16 * out(u01(f / 0.4)), a = f < 0.75 ? 1 : (1 - f) / 0.25, t = V.calmN ? 0 : time * 8, i;
  fr(g, x, y - 12, p.a, function () { g.globalAlpha = a * 0.35; stroke(g, '#ffe88a', 4, [[0, 0], [L, 0]]); g.globalAlpha = a; g.strokeStyle = '#ffd23a'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(0, 0); for (i = 1; i <= 16; i++) g.lineTo(L * i / 16, sin(i * 1.2 + t) * 2.4 * (1 - i / 20)); g.stroke();
    g.beginPath(); g.ellipse(L, 0, 6, 4, 0, 0, PI2); g.stroke(); });
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('wonder', big)];
  K.reg('wonder', big, { motion: big ? '팔찌를 네 번 부딪쳐 휩쓸기' : '팔찌를 부딪치고 올가미 던지기',
    cast: function (c) { start(c, '#ffd23a', 'rise'); c.sfx('shieldSlam'); c.fx('ww_ring', { x: c.ux, y: c.uy, big: big, dur: 0.6 }); },
    beat: function (c, i, L) { if (big && !L) c.fx('ww_ring', { x: c.ux, y: c.uy, big: 0, dur: 0.5 }); else c.fx('ww_lasso', { x: c.ux, y: c.uy, a: c.ang, len: S.len, dur: L ? 0.9 : 0.5 }); c.sfx(L ? 'shieldSlam' : 'whip').shake(L ? 0.24 : 0.1); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffd23a', '#fff4c0'], c.lite ? 2 : 3, { spd: 40, up: 20, life: 0.35 }); }, 6); } });
});

// ───────── 플래시 · 빗방울과 초침이 멎은 사이 돌아오는 번개 ─────────
var flGold = ['#c74316', '#ffca1c', '#fffee1'], flBlue = ['#3952cf', '#27dfff', '#ebffff'];
function flStar(g, x, y, r, C) {
  x = Math.round(x); y = Math.round(y);
  g.fillStyle = C[0]; g.fillRect(x - 3, y - 1, 7, 3); g.fillRect(x - 1, y - 3, 3, 7);
  g.fillStyle = C[1]; g.fillRect(x - r, y, 2 * r + 1, 1); g.fillRect(x, y - r, 1, 2 * r + 1); g.fillRect(x - 2, y - 2, 5, 5);
  g.fillStyle = C[2]; g.fillRect(x - 1, y - 1, 3, 3); g.fillRect(x - 4, y, 9, 1); g.fillRect(x, y - 4, 1, 9);
}
kind('fl_grey', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.12, 0.16), u = out(p.t / p.stop), C = p.C, i, t, r, m, dx, dy;
  g.save(); g.globalAlpha = a * (p.low ? 0.28 : 0.53); g.fillStyle = '#36435f'; g.fillRect(x - 200, y - 200, 400, 400);
  if (!p.low) for (i = 0; i < 42; i++) {
    dx = Math.round(x + hs(i, 19) * 228 - 114); dy = Math.round(y + hs(i, 47) * 152 - 76 - (1 - u) * 18 + 18 * (1 - a) * u);
    g.globalAlpha = a * 0.73; g.fillStyle = '#95d4ed'; g.fillRect(dx, dy, 1, i % 3 ? 2 : 4);
    g.fillStyle = '#ebffff'; g.fillRect(dx, dy, 1, 1);
  }
  y -= 3; r = p.low ? 24 : 24 + 9 * (1 - u) + 6 * (1 - a) * u;
  g.globalAlpha = a * 0.52; ob(g, x, y, r, r, '#16213f');
  g.globalAlpha = a * 0.8; g.strokeStyle = C[1]; g.lineWidth = 0.7; g.stroke();
  for (i = 0; i < 36; i++) {
    t = PI2 * i / 36; m = i % 3 ? 1 : 3;
    g.fillStyle = m === 1 ? '#96bacf' : C[2];
    g.fillRect(Math.round(x + cos(t) * (r - 2) - m / 2), Math.round(y + sin(t) * (r - 2) - m / 2), m, m);
  }
  t = p.low ? -0.8 : -4 + 3.2 * u;
  stroke(g, C[1], 1.3, [[x - 9, y - 9], [x, y], [x + cos(t) * 19, y + sin(t) * 19]]);
  if (p.t < p.stop && !p.low) flStar(g, x + cos(t) * 19, y + sin(t) * 19, 5, C);
  g.restore();
} });
// 적마다 꺾이는 위치를 한 번만 잡는다. 번개 끝도 같은 꺾임을 지나야 되짚어 올 때 길이 어긋나지 않는다.
function flPath(A, B, dir) {
  var dx = B[0] - A[0], dy = B[1] - A[1], k = dir * 6 / Math.max(15, Math.sqrt(dx * dx + dy * dy));
  function q(u, h) { return [Math.round(A[0] + dx * u - dy * k * h), Math.round(A[1] + dy * u + dx * k * h)]; }
  return [A, q(0.38, 0.9), q(0.32, 0.15), q(0.67, -0.6), q(0.61, -0.05), B];
}
// 위아래로 붙어 선 적 사이를 통과할 때도 체력 줄은 남긴다.
function flClear(g, p) {
  if (!g.clip || !g.rect) return;
  g.beginPath(); g.rect(-128, -128, 16384, 16384);
  p.bars.forEach(function (b) { g.rect(b[0], b[1], b[2], 4); });
  g.clip('evenodd');
}
kind('fl_bolt', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var n = p.path.length, pos = u01(p.t / p.span) * n, a = u01((p.dur - p.t) / 0.18), C = p.C, i, j, P, u, t, A, B, dx, dy, glow;
  g.save(); flClear(g, p); g.lineJoin = 'bevel';
  for (i = 0; i < pos; i++) {
    P = p.path[i]; u = Math.min(1, pos - i) * 5; glow = a * (1 - u01((pos - i - 1) / 3) * 0.69);
    g.beginPath(); g.moveTo(P[0][0], P[0][1]);
    for (j = 0; j < u; j++) {
      A = P[j]; B = P[j + 1]; t = Math.min(1, u - j);
      dx = A[0] + (B[0] - A[0]) * t; dy = A[1] + (B[1] - A[1]) * t;
      g.lineTo(dx, dy);
    }
    if (!p.low && C === flBlue) { g.save(); g.translate(-3, 3); g.globalAlpha = glow * 0.54; g.strokeStyle = C[1]; g.lineWidth = 1.3; g.stroke(); g.restore(); }
    g.globalAlpha = glow * 0.78; g.lineWidth = p.rev ? 5 : 4; g.strokeStyle = C[0]; g.stroke();
    g.globalAlpha = glow; g.lineWidth = 2.6; g.strokeStyle = C[1]; g.stroke();
    g.lineWidth = 1; g.strokeStyle = C[2]; g.stroke();
    if (!p.low && u >= 2) {
      A = P[1]; j = (i % 2 ? -1 : 1) * (p.rev ? -1 : 1);
      stroke(g, C[1], 1, [A, [A[0] + j * 5, A[1] - 4], [A[0] + j * 2, A[1] - 4], [A[0] + j * 7, A[1] - 10]]);
      g.fillStyle = C[2]; g.fillRect(A[0] + j * 6, A[1] - 11, 1, 2);
    }
  }
  if (pos > 0 && !p.low) flStar(g, dx, dy, p.rev ? 10 : 7, C);
  g.restore();
} });
kind('fl_return', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var u = out(f), C = p.C, r = p.low ? 5 : (p.fin ? 17 : 9) * u, i, j, x, y, d;
  g.save(); flClear(g, p);
  for (i = 0; i < p.pts.length; i++) {
    x = p.pts[i][0]; y = p.pts[i][1]; d = i % 2 ? -1 : 1;
    g.globalAlpha = u01((1 - f) * 1.4);
    for (j = -1; j <= 1; j += 2) {
      var h = r * j, q = [[x + h * d * f, y - h * f * 0.6], [x + h * d * 0.68, y - h * 0.6], [x + h * d * 0.43, y - h * 0.58], [x + h * d, y - h * 0.91]];
      stroke(g, C[0], 3 * (1 - f), q); stroke(g, C[1], 2 * (1 - f), q); stroke(g, C[2], 0.84, q);
    }
    if (f < 0.58) { g.globalAlpha = 1 - f / 0.58; flStar(g, x, y, p.fin ? 10 : 6, C); }
  }
  g.restore();
} });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('flash', big)].beats, C = big ? flBlue : flGold;
  K.reg('flash', big, { motion: big ? '멈춘 세상을 두 바퀴 달리기' : '멈춘 세상 속을 번개로 달리기',
    cast: function (c) {
      start(c, '#ffe03a', 'sink'); c.sfx('thunder');
      c.flLow = c.lite || c.calm || c.V.fxK < 1;
      c.fl = [c.fx('fl_grey', { x: c.ux, y: c.uy, C: C, low: c.flLow, stop: B[0], dur: B[B.length - 1] + 0.12 })];
    },
    cancel: function (c) { (c.fl || []).forEach(function (p) { if (p) p.t = p.dur; }); },
    beat: function (c, i, L) {
      var pts = [], bars = [], home = [c.ux * 16 + 8, c.uy * 16 + 7], path = [], A = home, j;
      c.hits(function (tx, ty, ix, target) {
        pts.push([tx * 16 + 8, ty * 16 + 7]);
        var v = target && c.V.vu[target.id];
        if (!v || v.dying >= 0) return;
        var w = target.big ? 12 : 8, fly = target.tags && target.tags.indexOf('fly') >= 0;
        bars.push([tx * 16 + 8 - w, ty * 16 - (target.big ? 14 : 6) - (fly ? 3 : 0) - Math.round(38 * ((v.bz || 1) - 1)) / 2, 2 * w]);
      }, 6);
      if (i && pts.length) c.fl.push(c.fx('fl_return', { x: pts[0][0] / 16 - 0.5, y: (pts[0][1] - 7) / 16, pts: pts, bars: bars, C: C, fin: L, low: c.flLow, dur: L ? 0.42 : 0.21 }));
      if (!L && pts.length) {
        if (i) pts = pts.slice().reverse();
        for (j = 0; j <= pts.length; j++) { path.push(flPath(A, pts[j] || home, (j % 2 ? -1 : 1) * (i ? -1 : 1))); A = pts[j]; }
        c.fl.push(c.fx('fl_bolt', { x: c.ux, y: c.uy, C: C, path: path, bars: bars, rev: i, low: c.flLow, span: B[i + 1] - B[i], dur: B[i + 1] - B[i] + 0.18 }));
      }
      if (!i) { c.sfx('wind'); return; }
      c.sfx('thunder').shake(L ? 0.26 : 0.12); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, big ? ['#7ad0ff', '#ffffff'] : ['#ffe03a', '#ffffff'], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.35 }); }, 6); } });
});

// ───────── 슈퍼맨 · 하늘의 실루엣에서 내리꽂는 두 줄기 붉은 빛 ─────────
kind('sm_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.7 ? 1 : (1 - f) / 0.3, sx = p.sx, sy = p.sy - 90, R = 8 + f * (p.big ? 40 : 28), i;
  g.save(); g.globalAlpha = a; poly(g, [[sx - 4, sy - 6], [sx + 4, sy - 6], [sx + 6, sy + 10], [sx + 2, sy + 22], [sx - 2, sy + 22], [sx - 6, sy + 10]], '#1a2a8a'); ob(g, sx, sy - 9, 3.4, 3.6, '#2a2a3a');      // 하늘의 사람 실루엣
  poly(g, [[sx - 5, sy - 4], [sx - 12, sy + 20 + sin(time * 6) * 2], [sx - 2, sy + 12]], '#c81a1a');
  [-1, 1].forEach(function (k) { g.globalAlpha = a * 0.4; stroke(g, '#ff6a4a', 5, [[sx + k * 1.4, sy - 9], [x + k * 4, y - 4]]); g.globalAlpha = a; stroke(g, '#fff0e0', 1.4, [[sx + k * 1.4, sy - 9], [x + k * 4, y - 4]]); });
  g.globalAlpha = a * 0.6; ob(g, x, y, R, R * 0.45, '#ff3a2a'); g.globalAlpha = a; ob(g, x, y, R * 0.4, R * 0.18, '#ffe0a0');
  if (p.cross && f > 0.4) { var e = out(u01((f - 0.4) / 0.4)); g.globalAlpha = a; g.fillStyle = '#ff6a2a'; g.fillRect(x - 36 * e, y - 1.5, 72 * e, 3); g.fillRect(x - 1.5, y - 18 * e, 3, 36 * e); }
  g.restore();
} });
kind('sm_dot', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.1, 0.1); g.save(); g.globalAlpha = a; g.strokeStyle = '#ff3a2a'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(x, y + 2, 6 + f * 8, 3 + f * 4, 0, 0, PI2); g.stroke(); ob(g, x, y + 2, 2, 1.2, '#ff3a2a'); g.restore(); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('superman', big)];
  K.reg('superman', big, { motion: big ? '높이 올라 빛을 모아 십자로 태우기' : '하늘에서 눈빛을 내리쏘기',
    cast: function (c) { start(c, '#ff3a2a', 'rise'); c.sfx('charge'); c.fx('sm_dot', { x: c.cx, y: c.cy, dur: S.fall.delay + S.beats[0] }); },
    beat: function (c, i, L) { if (i === 0) c.fx('sm_beam', { x: c.cx, y: c.cy, sx: c.ux * 16 + 8, sy: c.uy * 16, big: big, cross: big, dur: big ? 1.1 : 0.8 }); c.boom(L ? 'fireRoar' : 'laser').shake(L ? 0.3 : 0.15); c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, ['#ff3a2a', '#ffe0a0'], c.lite ? 2 : 4, { spd: 50, up: 40, life: 0.45 }); }, 8); } });
});

// ───────── 로빈 · 땅에 짚은 긴 봉 끝에 매달려 원을 그리며 도는 몸 (봉과 몸을 크게, 지나간 원을 남긴다)
kind('rb_pole', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var spins = p.spins, sw = u01(f / p.kk), an = sw * spins * PI2, R = p.r * 16 + 4, a = 1 - u01((f - 0.9) / 0.1), bx = x + cos(an) * R, by = y - 12 + sin(an) * R * 0.5, i;
  g.save(); g.lineCap = 'round';
  if (sw < 1) { g.globalAlpha = a * 0.3; g.strokeStyle = '#ffe03a'; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y - 12, R, R * 0.5, 0, an - 2.6, an); g.stroke(); g.globalAlpha = a * 0.95; g.strokeStyle = '#3aa84a'; g.lineWidth = 3.4; g.stroke();
    g.globalAlpha = a; g.strokeStyle = '#6a4a22'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(bx, by - 2); g.stroke(); g.strokeStyle = '#c8a060'; g.lineWidth = 1.2; g.stroke();      // 땅에 짚은 긴 봉
    fr(g, bx, by - 6, an + PI / 2, function () { ob(g, 0, 0, 5.4, 6.4, '#a81a1a'); ob(g, 0, 2, 4.4, 3, '#3aa84a'); ob(g, 0, -8, 3.8, 3.8, '#ffd8b0'); poly(g, [[-5, 3], [-12, 10], [-3, 6]], '#ffe03a'); poly(g, [[5, 3], [12, 10], [3, 6]], '#ffe03a'); }); }      // 봉 끝에 매달린 몸과 망토
  else { var t = u01((f - p.kk) / (1 - p.kk)), L = p.len * 16 * out(u01(t / 0.3)); fr(g, x, y - 10, p.a, function () { g.globalAlpha = a; g.strokeStyle = '#6a4a22'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.stroke(); g.globalAlpha = a * (1 - t); ob(g, L, 0, 9, 6, '#ffe03a'); for (i = 1; i < 4; i++) { g.globalAlpha = a * (1 - t) * 0.5; ob(g, L - i * 10, 0, 6 - i, 3, '#ffe03a'); } }); }
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('robin', big)], B = S.beats, d = B[B.length - 1] + 0.5;
  K.reg('robin', big, { motion: big ? '긴 봉으로 세 바퀴 돌고 내려찍기' : '봉을 짚고 두 바퀴 돌고 찌르기',
    cast: function (c) { start(c, '#ffe03a', 'back'); c.sfx('whip'); c.fx('rb_pole', { x: c.ux, y: c.uy, spins: big ? 3 : 2, r: big ? 2 : 1, kk: (B[B.length - 2] + 0.08) / d, a: c.ang, len: S.len, dur: d }); },
    beat: function (c, i, L) { c.sfx(L ? 'slam' : 'punch').shake(L ? 0.24 : 0.08); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffe03a', '#3aa84a'], c.lite ? 2 : 4, { spd: 50, up: 20, life: 0.35 }); }, 6); if (L) c.who(true, function (x, y) { c.burst(x, y - 0.8, ['#ffe03a'], 1, { spd: 5, up: 20, life: 0.5 }); }, 4); } });
});
// ───────── 캣우먼 · 굵은 보랏빛 채찍이 휘어 적마다 걸고, 반짝이는 보석이 끌려와 손에 모인다 (금빛 올가미와 갈리게 검보라)
kind('cw_whip', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.8 ? 1 : (1 - f) / 0.2, i;
  g.save(); g.lineCap = 'round'; p.pts.forEach(function (q, j) { var tx = q[0] * 16 + 8, ty = q[1] * 16 - 8, s = out(u01((f - j * 0.07) / 0.25)), back = u01((f - 0.32 - j * 0.05) / 0.35); if (s <= 0) return;
    var reach = s - back * 0.95, ex = x + (tx - x) * reach, ey = y - 14 + (ty - y + 14) * reach, mx = (x + ex) / 2 + (j % 2 ? 18 : -18) * (1 - back), my = Math.min(y, ey) - 26 * (1 - back);
    g.globalAlpha = a; g.strokeStyle = '#14101e'; g.lineWidth = 3.6; g.beginPath(); g.moveTo(x, y - 14); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.strokeStyle = '#b06aff'; g.lineWidth = 1.4; g.stroke();
    if (s >= 1 && back < 0.1) { g.globalAlpha = a * (1 - back * 10); ob(g, tx, ty, 9, 5, '#b06aff'); }      // 채찍이 감긴 자리
    if (back > 0) { var gs = 4.6, gl = (time * 8 + j) % PI2; g.globalAlpha = a; poly(g, [[ex, ey - gs * 1.3], [ex + gs, ey], [ex, ey + gs * 1.3], [ex - gs, ey]], j % 2 ? '#ffe8a0' : '#e080ff'); g.globalAlpha = a * (0.5 + 0.5 * sin(gl)); star4(g, ex + 3, ey - 4, 3.6, '#ffffff'); } });      // 걷어 오는 보석
  if (f > 0.55) for (i = 0; i < p.pts.length; i++) { var an = time * (p.orbit ? 4 : 2) + i * PI2 / p.pts.length, r = p.orbit ? 16 : 7, gx = x + cos(an) * r, gy = y - 16 + sin(an) * r * 0.5; g.globalAlpha = a; poly(g, [[gx, gy - 5], [gx + 3.4, gy], [gx, gy + 5], [gx - 3.4, gy]], i % 2 ? '#ffe8a0' : '#e080ff'); }      // 손에 모인 (각성은 둘레를 맴도는) 보석
  g.restore();
} });
function star4(g, x, y, r, c) { poly(g, [[x, y - r], [x + r * 0.3, y - r * 0.3], [x + r, y], [x + r * 0.3, y + r * 0.3], [x, y + r], [x - r * 0.3, y + r * 0.3], [x - r, y], [x - r * 0.3, y - r * 0.3]], c); }
[false, true].forEach(function (big) {
  K.reg('catwoman', big, { motion: big ? '꼬리 채찍으로 보석을 걷어 돌리기' : '채찍 네 번으로 보석 걷어 오기',
    cast: function (c) { start(c, '#b06aff', 'back'); c.sfx('whip'); },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { pts.push([tx, ty]); }, 6); if (!i && pts.length) c.fx('cw_whip', { x: c.ux, y: c.uy, pts: pts, orbit: big, dur: big ? 1.6 : 1.2 }); c.sfx('whip').shake(L ? 0.16 : 0.08); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffe8a0', '#b06aff'], c.lite ? 1 : 3, { spd: 40, up: 20, life: 0.35 }); }, 6); } });
});
// ───────── 조커 · 꽃에서 터져 둥글게 번지는 웃음 연기 (장난스럽게) ─────────
kind('jk_gas', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var a = env(f, 0.08, 0.15), t = V.calmN ? 0 : time, i, n = p.lean ? 8 : 16;
  g.save(); g.globalAlpha = a * 0.3; ob(g, x, y + 2, 34, 17, '#7ad04a'); for (i = 0; i < n; i++) { var an = i * PI2 / n + t * 0.4, r = 10 + hs(i, 3) * 18; g.globalAlpha = a * 0.7; ob(g, x + cos(an) * r, y + 2 + sin(an) * r * 0.5 - 4, 13, 9, i % 2 ? '#7ad04a' : '#a87ad8'); }
  for (i = 0; i < 6; i++) { var q = (t * 0.5 + i / 6) % 1, bx = x + (hs(i, 7) - 0.5) * 44, by = y - 8 - q * 30; g.globalAlpha = a * sin(PI * q); ob(g, bx, by, 6, 6, '#f4e8ff'); g.strokeStyle = '#5a2a8a'; g.lineWidth = 1.4; g.beginPath(); g.arc(bx, by + 0.6, 3.4, 0.2, PI - 0.2); g.stroke(); }      // 웃는 입 모양 거품
  if (p.box) { var up = f > 0.85 ? 1 - u01((f - 0.85) / 0.15) : 1; g.globalAlpha = a; g.fillStyle = '#5a2a8a'; g.fillRect(x - 5, y - 10, 10, 10); g.fillStyle = '#7ad04a'; g.fillRect(x - 5, y - 10, 10, 2); g.globalAlpha = a * up; stroke(g, '#b0b0b8', 1, [[x, y - 10], [x - 2, y - 14], [x + 2, y - 17], [x, y - 20]]); ob(g, x, y - 23, 3.4, 3.4, '#f4e8ff'); }      // 깜짝 상자
  g.restore();
} });
kind('jk_pop', { L: 1, draw: function (g, p, f, time, V, x, y) { var e = out(f), a = 1 - f, i; g.save(); for (i = 0; i < 8; i++) { var an = i * PI / 4; g.globalAlpha = a; fr(g, x + cos(an) * e * 18, y - 10 + sin(an) * e * 12, an, function () { ob(g, 0, 0, 4 * (1 - f) + 1, 2.4, i % 2 ? '#a87ad8' : '#ff8ac8'); }); } g.globalAlpha = a; ob(g, x, y - 10, 4 * (1 - e), 4 * (1 - e), '#ffe03a'); g.restore(); } });
[false, true].forEach(function (big) {
  var Z = DS.SKILLS[DS.wiUlt('joker', big)].zone;
  K.reg('joker', big, { motion: big ? '연기 속 깜짝 상자 터뜨리기' : '꽃을 터뜨려 웃음 연기 퍼뜨리기',
    cast: function (c) { start(c, '#7ad04a', 'back'); c.sfx('magic'); },
    beat: function (c) { var t = tgt(c).q; c.fx('jk_pop', { x: t[0], y: t[1], dur: 0.6 }); c.sfx('poison').shake(0.14); },
    zone: function (c, e) { var t = [c.cx, c.cy]; c.fx('jk_gas', { x: t[0], y: t[1], box: big, lean: c.lite, dur: Z.dur + 0.3 }); },
    zoneEnd: function (c) { if (big) { c.fx('jk_pop', { x: c.cx, y: c.cy, dur: 0.7 }); c.sfx('slam').shake(0.2); } } });
});

// ───────── 카라 · 예고하는 동안 하늘에서 붉은 꼬리를 끌며 곧장 내리꽂히는 망토의 사람 (예고 시간 내내 보인다)
kind('ka_ring', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.1, 0.05); g.save(); g.globalAlpha = a * 0.85; g.strokeStyle = '#ff3a3a'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 4, 34, 16, 0, 0, PI2); g.stroke(); g.globalAlpha = a * 0.22; ob(g, x, y + 4, 34 * f, 16 * f, '#ff3a3a'); g.restore(); } });
kind('ka_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var k = p.kk, d = u01(f / k), dd = d * d, hy = y - 95 * (1 - dd), hx = x + 30 * (1 - dd), a = 1 - u01((f - k - 0.25) / 0.3), i;
  g.save(); if (d < 1) { var tl = 60 + 40 * d; g.globalAlpha = 0.35; poly(g, [[hx - 7, hy - 4], [hx + 7, hy - 4], [hx + 7 + tl * 0.4, hy - tl], [hx - 7 + tl * 0.4, hy - tl]], '#ff6a4a'); g.globalAlpha = 0.75; poly(g, [[hx - 3, hy - 4], [hx + 3, hy - 4], [hx + 3 + tl * 0.35, hy - tl * 0.8], [hx - 3 + tl * 0.35, hy - tl * 0.8]], '#ffd0a0');      // 붉은 꼬리
    g.globalAlpha = 1; poly(g, [[hx - 8, hy - 16], [hx + 8, hy - 16], [hx + 13 + tl * 0.15, hy - 40], [hx - 3 + tl * 0.15, hy - 44]], '#c81a1a'); poly(g, [[hx - 5, hy - 14], [hx + 5, hy - 14], [hx + 4, hy + 6], [hx - 4, hy + 6]], '#1a3aa8'); ob(g, hx, hy + 9, 4, 4, '#2a2a3a'); }      // 망토와 몸 (머리는 아래로)
  else { var e = out(u01((f - k) / 0.35)); g.globalAlpha = a; ob(g, x, y + 4, 12 + e * 34, (12 + e * 34) * 0.45, '#5a4028'); for (i = 0; i < 7; i++) { var an = i * PI2 / 7 + 0.3, L = 14 + e * 26; g.strokeStyle = '#2a1a0a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + cos(an) * L, y + 4 + sin(an) * L * 0.45); g.stroke(); }
    g.globalAlpha = a * (1 - e); ob(g, x, y - 10, 14, 26, '#ffd0a0'); }      // 갈라진 땅과 꽂힌 자리의 빛
  g.restore();
} });
kind('ka_pit', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = env(f, 0.05, 0.15); g.save(); g.globalAlpha = a * 0.5; ob(g, x, y + 4, 26, 12, '#3a2a1a'); g.globalAlpha = a * 0.4; ob(g, x, y + 5, 18, 8, '#1a1008'); g.restore(); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('kara', big)], Z = S.zone, D = S.fall.delay + S.beats[0], dur = D + 0.9;
  K.reg('kara', big, { motion: big ? '내리꽂힌 뒤 두 주먹으로 내려치기' : '빨간 망토로 곧장 내리꽂히기',
    cast: function (c) { start(c, '#ff3a3a', 'rise'); c.sfx('wind'); c.fx('ka_ring', { x: c.cx, y: c.cy, dur: D + 0.05 }); c.fx('ka_dive', { x: c.cx, y: c.cy, kk: D / dur, dur: dur }); },
    beat: function (c, i, L) { c.boom('slam').shake(L ? 0.34 : 0.26).stop(0.06); c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, ['#ff6a4a', '#8a6a4a', '#dfe8ff'], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.45 }); }, 8); },
    zone: function (c) { if (Z) c.fx('ka_pit', { x: c.cx, y: c.cy, dur: Z.dur + 0.2 }); } });
});
// ───────── 그린 애로우 · 꽂히는 순간 세 갈래로 갈라지는 화살촉 ─────────
kind('ga_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var q = p.tq, tx = q[0] * 16 + 8, ty = q[1] * 16 - 8, s = out(u01(f / 0.3)), ax = x + (tx - x) * s, ay = y - 12 + (ty - y + 12) * s, an = Math.atan2(ty - y + 12, tx - x), a = f < 0.75 ? 1 : (1 - f) / 0.25, i;
  g.save(); g.globalAlpha = a * 0.5 * (1 - u01((f - 0.3) / 0.3)); g.strokeStyle = '#5ac84a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - 12); g.lineTo(ax, ay); g.stroke(); g.strokeStyle = '#e8ffe0'; g.lineWidth = 1.2; g.stroke();      // 초록 빛 자취
  g.globalAlpha = a; fr(g, ax, ay, an, function () { g.fillStyle = '#c8a060'; g.fillRect(-20, -1.2, 20, 2.4); poly(g, [[-20, 0], [-26, -5], [-17, 0], [-26, 5]], '#5ac84a'); if (s < 1) poly(g, [[0, -4], [9, 0], [0, 4]], '#ffffff'); });
  if (s >= 1 && f < 0.5) { g.globalAlpha = (0.5 - f) * 2; ob(g, tx, ty, 12, 9, '#c8ffb0'); }      // 꽂힌 자리의 섬광
  if (s >= 1) { var e = out(u01((f - 0.3) / 0.35)); p.sides.forEach(function (o, j) { var ox = o[0] * 16 + 8, oy = o[1] * 16 - 8; for (i = -1; i <= 1; i++) { var an2 = Math.atan2(oy - ty, ox - tx) + i * 0.35, L = Math.hypot(ox - tx, oy - ty) * (i ? 0.6 : 1) * e; g.globalAlpha = a; stroke(g, '#5ac84a', 2.2, [[tx, ty], [tx + cos(an2) * L, ty + sin(an2) * L]]); fr(g, tx + cos(an2) * L, ty + sin(an2) * L, an2, function () { poly(g, [[0, -3.6], [7, 0], [0, 3.6]], '#dfe8f0'); poly(g, [[-9, 0], [-13, -3], [-7, 0], [-13, 3]], '#5ac84a'); }); } });
    if (p.net && f > 0.6) { var r = u01((f - 0.6) / 0.3) * 20; g.globalAlpha = a * 0.8; g.strokeStyle = '#5ac84a'; g.lineWidth = 0.8; for (i = 0; i < 6; i++) { var an3 = i * PI / 3; stroke(g, '#5ac84a', 0.8, [[tx, ty], [tx + cos(an3) * r, ty + sin(an3) * r * 0.6]]); } g.beginPath(); g.ellipse(tx, ty, r * 0.6, r * 0.36, 0, 0, PI2); g.stroke(); } }      // 그물이 되어 퍼진다
  g.restore();
} });
[false, true].forEach(function (big) {
  K.reg('greenarrow', big, { motion: big ? '쉬지 않고 쏘고 그물로 퍼뜨리기' : '갈라지는 꼼수 화살 쏘기',
    cast: function (c) { start(c, '#5ac84a', 'back'); c.sfx('charge'); },
    beat: function (c) { var pts = []; c.hits(function (tx, ty) { pts.push([tx, ty]); }, 4); if (!pts.length) return; c.fx('ga_arrow', { x: c.ux, y: c.uy, tq: pts[0], sides: pts.slice(1), net: big, dur: big ? 1.1 : 0.8 }); c.sfx('arrow').shake(0.15); } });
});

// ───────── 자타나 · 바닥에서 솟아 가운데로 감기는 하얀 밧줄과 뒤집힌 모자 ─────────
kind('zt_rope', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = f < 0.8 ? 1 : (1 - f) / 0.2, e = out(u01(f / 0.45)), i, j;
  g.save(); for (i = 0; i < (p.lean ? 4 : 7); i++) { var an = i * PI2 / 7, R0 = 34, sx = x + cos(an) * R0, sy = y + 4 + sin(an) * R0 * 0.5; g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(sx, sy);
    for (j = 1; j <= 8; j++) { var u = j / 8 * e; g.lineTo(sx + (x - sx) * u + sin(u * 9 + i) * 3, sy + (y - 8 - sy) * u - sin(PI * u) * 10); } g.stroke(); }
  if (e > 0.9) { g.globalAlpha = a; g.strokeStyle = '#e8e8f0'; g.lineWidth = 2; for (j = 0; j < 3; j++) { g.beginPath(); g.ellipse(x, y - 8 - j * 4, 10, 3, 0, 0, PI2); g.stroke(); } }      // 한 다발로 묶은 매듭
  if (f > 0.5) { var hp = u01((f - 0.5) / 0.2), hy = y - 26 - hp * 6 * (p.flip ? -1 : 1); g.globalAlpha = a; g.fillStyle = '#1a1a2a'; if (!p.flip) { g.fillRect(x - 5, hy - 8, 10, 8); g.fillRect(x - 8, hy, 16, 2); } else { g.fillRect(x - 8, hy - 2, 16, 2); g.fillRect(x - 5, hy, 10, 8); } g.fillStyle = '#ff5a7a'; g.fillRect(x - 5, hy - (p.flip ? -1 : 3), 10, 1.4); }      // 모자
  if (p.flip && f > 0.65 && !V.calmN) for (i = 0; i < 6; i++) { var q = u01((f - 0.65) / 0.35), bx = x + (hs(i, 2) - 0.5) * 40 * q, by = y - 26 - q * 40 - hs(i, 3) * 10; g.globalAlpha = a; ob(g, bx, by, 3, 2, '#ffffff'); poly(g, [[bx - 1, by], [bx - 5, by - 3 - sin(time * 30 + i) * 2], [bx + 1, by]], '#ffffff'); }      // 비둘기 떼
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('zatanna', big)];
  K.reg('zatanna', big, { motion: big ? '밧줄로 묶고 모자에서 비둘기 날리기' : '거꾸로 주문으로 밧줄 솟게 하기',
    cast: function (c) { start(c, '#ffffff', 'rise'); c.sfx('magic'); },
    beat: function (c, i, L) { if (!i) { c.fx('zt_rope', { x: c.cx, y: c.cy, flip: big, lean: c.lite, dur: big ? 1.6 : 1.2 }); c.sfx('whip'); return; } c.sfx(L ? 'star' : 'curse').shake(L ? 0.2 : 0.1); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffffff', '#ff5a7a'], c.lite ? 2 : 3, { spd: 40, up: 30, life: 0.4 }); }, 8); } });
});

// ───────── 레이븐 · 숙인 두건 둘레로 피어나는 큰 검은 새 날개 ─────────
function wings(g, x, y, W, e, a, eyes) {
  [-1, 1].forEach(function (k) { var P = [[x, y - 14]]; for (var i = 0; i <= 5; i++) { var u = i / 5; P.push([x + k * W * sin(u * 1.5) * e, y - 14 - cos(u * 1.4) * W * 0.55 * e + (i % 2 ? 6 : 0)]); } P.push([x + k * W * 0.4 * e, y + 2]); g.globalAlpha = a * 0.9; poly(g, P, '#0a0614'); });
  g.globalAlpha = a * 0.5; ob(g, x, y - 12, W * 0.25 * e, W * 0.3 * e, '#5a3aa8');
  if (eyes) for (var j = 0; j < 4; j++) { g.globalAlpha = a; ob(g, x + (j < 2 ? -1 : 1) * (W * 0.32 + (j % 2) * 7) * e, y - 22 - (j % 2) * 4, 2.4, 1.4, '#ff3a4a'); }
}
kind('rv_claw', { L: 0, draw: function (g, p, f, time, V, x, y) { var o = at(V, p), a = env(f, 0.03, 0.06) * 0.45, br = V.calmN ? 1 : 0.9 + 0.1 * sin(time * 3); g.save(); wings(g, o[0], o[1], 20 * br, 1, a, false); g.restore(); } });      // 변신하는 동안 등 뒤의 옅은 날개
kind('rv_wing', { L: 1, draw: function (g, p, f, time, V, x, y) { var e = out(u01(f / 0.35)), a = 1 - u01((f - 0.6) / 0.4); g.save(); wings(g, x, y, (p.big ? 44 : 34), e, a, p.big); g.restore(); } });
[false, true].forEach(function (big) {
  K.reg('raven', big, { motion: big ? '붉은 눈 넷의 날개를 두 번 펴기' : '검은 새 날개를 펼쳐 할퀴기',
    cast: function (c) { start(c, '#5a3aa8', 'sink'); c.sfx('dark'); },
    beat: function (c, i, L) { if (!i) return; c.fx('rv_wing', { x: c.ux, y: c.uy, big: big, dur: 0.9 }); c.boom('curse').shake(L ? 0.28 : 0.16); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#5a3aa8', '#0a0614', '#ff3a4a'], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.4 }); }, 8); } });
});
})();
