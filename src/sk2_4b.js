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
function w4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }      // 이 박자에 맞은 적의 자리 (화면 좌표)
function w4low(V) { return V.calmN || V.lite || V.fxK < 1; }
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function tgt(c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; return { id: id, q: q || [c.cx, c.cy] }; }
function bat(g, x, y, s, c) { poly(g, [[x, y - s * 0.3], [x - s * 0.4, y - s * 0.6], [x - s, y - s * 0.5], [x - s * 0.7, y], [x - s * 0.4, y - s * 0.1], [x, y + s * 0.5], [x + s * 0.4, y - s * 0.1], [x + s * 0.7, y], [x + s, y - s * 0.5], [x + s * 0.4, y - s * 0.6]], c); }

// ───────── 쵸파 · 커다래진 몸과 뿔에서 피는 벚꽃 ─────────
//   동그란 약을 깨물면 (ch_ball) 몸이 쑥쑥 부풀고 (ch_big: 제 모습 그대로 크게), 등 뒤에서 순록 뿔이 나무처럼 자라 가지마다 벚꽃이 핀다 (ch_tree)
//   → 고치는 박자에 꽃보라가 한 바퀴 돌아 아군마다 발밑에 벚꽃이 벌어지고 (ch_mend), 가장 다친 아군에게는 털 난 큰 손이 토닥토닥 얹힌다 (ch_hand)
//   → 꽃잎이 눈처럼 내려 땅을 덮었다가 옅어진다 (이 영웅만의 여운). 변신한 동안에는 등 뒤에 작은 꽃뿔이 남는다 (ch_paw)
function chFlower(q, x, y, r, rot, k) { var i; q.save(); q.translate(x, y); q.rotate(rot); for (i = 0; i < 5; i++) { q.save(); q.rotate(i * PI2 / 5); q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(-r * 0.75, -r * 0.35, -r * 0.55, -r * 1.05, -r * 0.12, -r); q.lineTo(0, -r * 0.84); q.lineTo(r * 0.12, -r); q.bezierCurveTo(r * 0.55, -r * 1.05, r * 0.75, -r * 0.35, 0, 0); q.fillStyle = K.F4.rg(q, 0, 0, 0, r * 1.05, [0, k ? '#f0609a' : '#ff86b4', 0.45, k ? '#ffb0d0' : '#ffcfe2', 1, '#fff4f9']); q.fill(); q.lineWidth = Math.max(0.3, r * 0.06); q.strokeStyle = 'rgba(190,70,120,.55)'; q.stroke(); q.restore(); } q.strokeStyle = '#d8346e'; q.lineWidth = Math.max(0.3, r * 0.07); for (i = 0; i < 7; i++) { q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(i * 0.9) * r * 0.42, sin(i * 0.9) * r * 0.42); q.stroke(); q.fillStyle = '#ffe06a'; q.beginPath(); q.arc(cos(i * 0.9) * r * 0.45, sin(i * 0.9) * r * 0.45, r * 0.09, 0, PI2); q.fill(); } q.restore(); }
function chBunch(k) { return K.F4.bake('ch_bunch' + k, 56, 46, 3, function (q) { var i, F = K.F4, an, d; for (i = 0; i < 12; i++) { an = i * 2.4; d = 15 * Math.sqrt(hs(i, 3 + k)); q.fillStyle = F.rg(q, 28 + cos(an) * d * 1.2, 24 + sin(an) * d, 0, 10, [0, 'rgba(216,90,146,.95)', 0.7, 'rgba(180,60,116,.8)', 1, 'rgba(150,40,96,0)']); q.beginPath(); q.arc(28 + cos(an) * d * 1.2, 24 + sin(an) * d, 10, 0, PI2); q.fill(); } for (i = 0; i < 26; i++) { an = i * 2.4 + k; d = 16 * Math.sqrt((i + 1) / 26); chFlower(q, 28 + cos(an) * d * 1.25, 23 + sin(an) * d * 0.95, 4.2 + 2.2 * hs(i, 7), hs(i, 9) * 6, i % 3 === 0); } }); }
var CHT = [[[0, 130], [-9, 104], [-24, 84], [-35, 60], [-38, 34], [-33, 8]], [[-24, 84], [-12, 70], [-8, 54]], [[-34, 64], [-50, 54], [-58, 40]], [[-38, 40], [-26, 30], [-20, 16]], [[-38, 26], [-50, 18], [-54, 6]], [[-9, 104], [-26, 102], [-38, 94]]];
function chAntler() {      // 뿔 나무 (130 × 140): 밑동에서 갈라지는 두 갈래 순록 뿔
  return K.F4.bake('ch_antler', 136, 140, 3, function (q) { q.translate(68, 6); [-1, 1].forEach(function (s) { [['#2a1408', 3], ['#7a4a26', 0], ['#b8804a', -3], ['#e8c088', -5.4]].forEach(function (C, n) { CHT.forEach(function (P, k) { var i, w0 = k ? 6.4 : 11; for (i = 0; i < P.length - 1; i++) { var w = w0 * (1 - i / P.length * 0.72) + C[1] * (k ? 0.62 : 1); if (w <= 0.3) continue; q.strokeStyle = C[0]; q.lineWidth = w; q.beginPath(); q.moveTo(s * P[i][0] - (n > 1 ? 0.8 : 0), P[i][1]); var a = P[i + 1]; q.lineTo(s * a[0] - (n > 1 ? 0.8 : 0), a[1]); q.stroke(); } }); }); }); });
}
function chBloom() { var L = [], s; CHT.forEach(function (P, k) { for (var i = k ? 1 : 3; i < P.length; i++) for (s = -1; s < 2; s += 2) L.push([s * P[i][0], P[i][1] - 124, i === P.length - 1 ? 1 : 0.72]); }); L.push([0, -62, 0.8]); return L.sort(function (a, b) { return b[1] - a[1]; }); }
function chTree(g, x, y, s, el, a, V) {      // el = 자란 시간. 밑에서부터 자라고 가지 끝부터 핀다
  var F = K.F4, gr = V.calmN ? 1 : out(u01(el / 0.45)), t = V.calmN ? 0 : el; if (!(a > 0)) return; g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= a; g.save(); g.beginPath(); g.rect(-80, -140 * gr + 4, 160, 140 * gr + 8); g.clip(); F.put(g, chAntler(), 0, -62, 1, 1, 0, 1); g.restore(); chBloom().forEach(function (b, i) { var u = V.calmN ? 1 : K.G.back(u01((el - 0.16 - 0.4 * (-b[1] / 124) - 0.02 * (i % 5)) / 0.24)); if (u > 0) F.put(g, chBunch(i % 3), b[0] + sin(t * 1.5 + i) * 0.9, b[1] + cos(t * 1.2 + i) * 0.7, b[2] * u * 0.86, b[2] * u * 0.86, sin(t * 1.1 + i * 2) * 0.05, 1); }); g.restore(); }
function chPetal(g, x, y, s, rot, fl, k, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, Math.max(0.2, Math.abs(fl))); g.globalAlpha *= a; g.fillStyle = k % 3 ? '#ffc4da' : '#ff96bc'; g.beginPath(); g.moveTo(0, s); g.bezierCurveTo(-s, s * 0.2, -s * 0.8, -s, -s * 0.15, -s * 0.9); g.lineTo(0, -s * 0.66); g.lineTo(s * 0.15, -s * 0.9); g.bezierCurveTo(s * 0.8, -s, s, s * 0.2, 0, s); g.fill(); g.strokeStyle = 'rgba(200,70,124,.7)'; g.lineWidth = 0.5; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-s * 0.2, -s * 0.2, s * 0.2, s * 0.42, 0.3, 0, PI2); g.fill(); g.restore(); }
kind('ch_tree', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, (p.dur - el) / 1), s = p.big ? 1.12 : 0.86, i, t = V.calmN ? 0 : time, n = V.lite ? 22 : 62; y += 2; G.glow(g, x, y - 62 * s, 96 * s, '#ff8ab8', a * 0.5 * u01(el / 0.6), 0.9); chTree(g, x, y, s, el, a, V); G.glow(g, x, y + 4, 90 * s, '#ffb8d4', a * 0.25 * u01((el - 0.6) / 0.6), 0.45);
  for (i = 0; i < n; i++) { var q = u01((el - 1 - 1.6 * hs(i, 3)) / 0.5); if (q <= 0) continue; var an = i * 2.4, d = 82 * s * Math.sqrt(hs(i, 5)); chPetal(g, x + cos(an) * d, y + 6 + sin(an) * d * 0.48, 2.9 + 1.4 * hs(i, 7), i, 0.55, i, q * a * 0.95); } } });      // 땅에 쌓이는 꽃잎
kind('ch_ball', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, q = u01(el / 0.26), h = el - 0.26, sx = x + p.s * 15, sy = y - 9 - 18 * sin(PI * q * 0.9), c = F.bake('ch_rb', 30, 30, 4, function (b) { b.fillStyle = F.rg(b, 10, 9, 1, 17, [0, '#fffbe0', 0.3, '#ffe05a', 0.75, '#f0a020', 1, '#a85a08']); b.beginPath(); b.arc(15, 15, 13.4, 0, PI2); b.fill(); b.strokeStyle = '#5a2c04'; b.lineWidth = 1.6; b.stroke(); b.strokeStyle = '#ff6a9a'; b.lineWidth = 2.6; b.beginPath(); b.arc(15, 15, 7.6, 0.4, 5.2); b.stroke(); b.fillStyle = 'rgba(255,255,255,.95)'; b.beginPath(); b.ellipse(10, 8, 3.6, 2.1, -0.6, 0, PI2); b.fill(); }); if (h < 0) { G.glow(g, sx, sy, 20, '#ffe06a', 0.9); F.put(g, c, sx, sy, 0.72, 0.72, el * 9, 1); return; } q = u01(h / 0.45); if (q >= 1) return; G.flare(g, x, y - 12, 34 * (1 - q * 0.5), '#ffe06a', 1 - q, 0.3); G.ring(g, x, y + 4, 8 + 62 * out(q), '#ffa8c8', 1 - q, { w: 5 * (1 - q) + 0.6, sq: 0.5 }); G.lines(g, x, y - 10, 14 + 20 * q, 36 + 40 * q, 13, 3, '#fff0b0', (1 - q) * 0.8); if (!V.calmN) G.sparks(g, x, y - 12, q, 4, '#ffd0e0', { n: 12, r: 46, up: 0.7 }); } });
kind('ch_big', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 제 모습 그대로 부풀었다가 돌아온다 (통통 튀며 커지고, 고칠 때 발을 구른다)
  if (!p.cv) return; var G = K.G, el = f * p.dur, o = at(V, p), M = p.big ? 3.6 : 2.6, s, i, st = [0, 0.13, 0.26], k = 1; if (el < 0.4) { st.forEach(function (T, n) { k += (M - 1) / 3 * (V.calmN ? (el >= T ? 1 : 0) : G.back(u01((el - T) / 0.13))); }); s = k; } else s = 1 + (M - 1) * (1 - G.io(u01((el - p.hold) / 0.3))); var land = el - p.hit, sq = land > 0 && land < 0.22 ? 1 - 0.16 * sin(PI * land / 0.22) : 1, hop = land < 0 && land > -0.2 && !V.calmN ? sin(PI * (land + 0.2) / 0.2) * 12 : 0, w = p.w * s / Math.sqrt(sq), h = p.w * s * sq; if (s <= 1.02) return; G.soft(g, o[0], o[1] + 5, 15 * s, '#10060c', 0.55, 0.4); G.glow(g, o[0], o[1] - h * 0.4, h * 0.75, '#ff9ac0', 0.45); g.save(); g.imageSmoothingEnabled = false; g.drawImage(p.cv, o[0] - w / 2, o[1] + 7 - h * 0.97 - hop, w, h); g.restore(); } });
kind('ch_mend', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꽃보라와 아군 발밑의 벚꽃
  var G = K.G, F = K.F4, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, i, q, t = V.calmN ? 0 : time, c = F.bake('ch_fl', 60, 60, 4, function (b) { chFlower(b, 30, 30, 27, 0, 0); }); q = u01(el / 0.6); G.ring(g, x, y + 4, 14 + (p.big ? 104 : 80) * out(q), '#ffa8c8', 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 });
  (p.pts || []).forEach(function (b, k) { var d = el - 0.04 * k, o = b[2] != null && V.vu && V.vu[b[2]] ? [V.vu[b[2]].x * 16 + 8, V.vu[b[2]].y * 16 + 4] : b, e, a; if (d <= 0) return; e = V.calmN ? 1 : G.back(u01(d / 0.3)); a = 1 - u01((d - 1.5) / 0.8); if (a <= 0) return; g.save(); g.translate(o[0], o[1] + 5); g.scale(1, 0.48); F.put(g, c, 0, 0, 0.5 * e, 0.5 * e, d * 0.5 + k, a * 0.62); g.restore(); G.glow(g, o[0], o[1] + 3, 18, '#ff9ac0', a * 0.25, 0.5); if (d < 0.5) G.pillar(g, o[0], o[1] + 5, 9, 58, '#ffa8c8', (1 - d / 0.5) * 0.85); if (!low) G.embers(g, o[0], o[1] + 4, 24, 36, t, k + 2, '#c8ffd8', 5, a); });
  var n = low ? 16 : 54; if (!V.calmN) for (i = 0; i < n; i++) { var T = 1.9 + 1.5 * hs(i, 3), u = (el - 0.5 * hs(i, 5)) / T; if (u <= 0 || u >= 1) continue; var an = i * 2.4 + 3.4 * out(u01(u * 1.5)), R = 18 + 74 * out(u01(u * 1.8)) * (0.5 + 0.6 * hs(i, 7)), px = x + cos(an) * R + 7 * sin(t * 2 + i), py = y - 52 - 34 * hs(i, 9) + sin(an) * R * 0.34 + 74 * u * u; chPetal(g, px, py, 2.5 + 1.9 * hs(i, 11), t * 2 + i, cos(t * 4 + i * 2), i, Math.min(1, u * 8, (1 - u) * 5)); } } });
kind('ch_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 털 난 큰 손이 토닥토닥
  var G = K.G, F = K.F4, el = f * p.dur, o = at(V, p), a = Math.min(1, el / 0.08, (p.dur - el) / 0.3), pat = V.calmN ? 0 : Math.abs(cos(PI * Math.min(2, el / 0.3))), up = el < 0.15 ? 1 - el / 0.15 : 0, c = F.bake('ch_palm', 64, 74, 4, function (q) { var i, k, C = ['#2a1408', '#8a4e24', '#b8743a', '#e0a468']; for (k = 0; k < 4; k++) { q.fillStyle = C[k]; q.beginPath(); for (i = 0; i < 18; i++) { var an = i / 18 * PI2, rx = 17 - k * 3.4, ry = 22 - k * 4, bx = 32 - k * 1.2 + cos(an) * rx, by = 25 - k * 1.2 + sin(an) * ry, r = [8, 6.6, 5, 3][k]; q.moveTo(bx + r, by); q.arc(bx, by, r, 0, PI2); } q.fill(); q.beginPath(); q.ellipse(32 - k, 25, 17 - k * 3, 22 - k * 4, 0, 0, PI2); q.fill(); } [-1, 1].forEach(function (s) { q.beginPath(); q.moveTo(32 + s * 1.2, 46); q.quadraticCurveTo(32 + s * 19, 42, 32 + s * 19, 56); q.quadraticCurveTo(32 + s * 18, 71, 32 + s * 8, 72); q.quadraticCurveTo(32 + s * 1.4, 70, 32 + s * 1.2, 46); q.lineWidth = 2.6; q.strokeStyle = '#1a0c04'; q.stroke(); q.fillStyle = F.lg(q, 14, 44, 50, 72, [0, '#8a7060', 0.5, '#4a342a', 1, '#22140e']); q.fill(); q.fillStyle = 'rgba(255,240,224,.5)'; q.beginPath(); q.ellipse(32 + s * 11 - 2, 52, 2.4, 5, 0.2, 0, PI2); q.fill(); }); }); G.glow(g, o[0], o[1] - 8, 34, '#a8ffc8', a * 0.55); F.put(g, c, o[0] + 2, o[1] - 43 - 9 * pat - 26 * up, 0.62, 0.62, -0.08, a); [0.15, 0.45].forEach(function (T) { var q = u01((el - T) / 0.35); if (q > 0 && q < 1) { G.ring(g, o[0], o[1] - 14, 7 + 25 * out(q), '#c8ffd8', 1 - q, { w: 2.6 * (1 - q) + 0.5, sq: 0.7 }); g.save(); g.globalAlpha *= 1 - q; g.fillStyle = '#ffffff'; [-1, 1].forEach(function (s) { var hx = o[0] + s * 17, hy = o[1] - 16 - 16 * q; g.fillStyle = '#2a8a50'; g.fillRect(hx - 4.8, hy - 1.9, 9.6, 3.8); g.fillRect(hx - 1.9, hy - 4.8, 3.8, 9.6); g.fillStyle = '#d8ffe4'; g.fillRect(hx - 4, hy - 1.1, 8, 2.2); g.fillRect(hx - 1.1, hy - 4, 2.2, 8); }); g.restore(); } }); } });
kind('ch_paw', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 변신하는 동안 등 뒤에 남는 작은 꽃뿔과 맴도는 꽃잎
  var G = K.G, el = f * p.dur, o = at(V, p), a = env(f, 0.03, 0.08), t = V.calmN ? 0 : time, i; G.pool(g, o[0], o[1] + 2, 22, '#ff9ac0', a * 0.6); chTree(g, o[0], o[1] + 1, 0.25, Math.max(0, el - 1.2), a * u01((el - 1.2) / 0.3), V); for (i = 0; i < 4; i++) chPetal(g, o[0] + cos(t * 1.6 + i * 1.57) * 17, o[1] + 1 + sin(t * 1.6 + i * 1.57) * 7, 2.6, t * 2 + i, cos(t * 3 + i), i, a); } });
[false, true].forEach(function (big) {
  var B = DS.SKILLS[DS.wiUlt('chopper', big)].beats, Z = B[0];
  K.reg('chopper', big, { motion: big ? '하늘만큼 커져 발을 구르며 꽃피우기' : '약을 깨물고 커져서 벚꽃 피우기',
    cast: function (c) { start(c, '#ff9ac0', 'sink'); c.sfx('hf_pop').sfx('magic'); var x = c.ux, y = c.uy, cv = null, w = 16, o = { x: x, y: y, tid: c.u.id, lx: x, ly: y, big: big }; try { var sp = DS.unitSprite(c.u); cv = DS.spriteCanvas((c.v && c.v.dn) || sp[0], sp[1], { flip: c.u.face < 0, hd: 1 }); w = cv.lw || cv.width / 2; } catch (e) {}
      c.chAll = [c.fx('ch_ball', { x: x, y: y, s: c.dx < -0.01 ? -1 : 1, dur: 0.75 })]; c.at(0.2, function (c2) { if (c2.chX) return; c2.chAll.push(c2.fx('ch_big', Object.assign({ cv: cv, w: w, hit: Z - 0.2, hold: Z + 0.75, dur: Z + 1.1 }, o)), c2.fx('ch_tree', Object.assign({ dur: Z + 4.2 }, o))); c2.sfx('hf_rubber'); }); K.G.buzz(c, 14); },
    cancel: function (c) { c.chX = 1; (c.chAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { c.sfx('heal').sfx('star').shake(big ? 0.36 : 0.16).light(c.ux, c.uy, 44, '#ffb8d4', 0.8, 1); K.G.buzz(c, [40, 30, 70]); var best = null, low = 2, P = []; c.who(true, function (x, y, n, v) { P.push([x * 16 + 8, y * 16 + 8, v && v.id]); if (v && v.mhp && v.hp / v.mhp < low) { low = v.hp / v.mhp; best = [x, y, v.id]; } }, 10);
      c.fx('ch_mend', { x: c.ux, y: c.uy, pts: P, big: big, dur: 4 }); if (best) c.fx('ch_hand', { x: best[0], y: best[1], tid: best[2], lx: best[0], ly: best[1], dur: 1.2 }); if (big) c.boom('quakeHit').stop(0.05); } });
});

// ───────── 간달프 · 빛의 벽과 무너지는 길 ─────────
//   굽은 나무 지팡이가 높이 들리며 수정에 빛이 모이고 (c4gd_staff) → 내리꽂는 순간 빛기둥과 흰 반구가 터져 나가고 땅의 판돌이 뒤집힌다 (c4gd_burst)
//   → 앞쪽 땅이 활처럼 갈라져 깊은 골이 되고 그 위로 흰 빛의 벽이 선다 (c4gd_wall, 넘어오려는 적을 되미는 동안 내내). 각성은 하늘 한쪽에서 새벽 햇살이 비껴 내린다 (c4gd_dawn, 이 영웅만의 여운)
function gdStaff2() { return K.F4.bake('gd_staff2', 40, 128, 4, function (q) { var F = K.F4, i; q.lineJoin = q.lineCap = 'round'; [['#21140a', 8], ['#6e4a28', 5], ['#b58a54', 1.8]].forEach(function (C, k) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(20 - (k === 2 ? 1 : 0), 126); q.bezierCurveTo(23, 92, 16, 70, 20 - (k === 2 ? 1 : 0), 34); q.stroke(); q.lineWidth = C[1] * 0.82; [[20, 38, 4, 28, 8, 4], [20, 38, 36, 30, 32, 5], [20, 36, 10, 20, 15, 1], [20, 36, 31, 22, 25, 2]].forEach(function (b) { q.beginPath(); q.moveTo(b[0], b[1]); q.quadraticCurveTo(b[2], b[3], b[4], b[5]); q.stroke(); }); }); for (i = 0; i < 5; i++) { q.strokeStyle = '#3a2412'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(18, 52 + i * 15); q.lineTo(22, 56 + i * 15); q.stroke(); } F.path(q, [[20, 8], [26, 17], [20, 29], [14, 17]]); q.lineWidth = 2.6; q.strokeStyle = '#3a5a9a'; q.stroke(); q.fillStyle = '#e8f4ff'; q.fill(); F.path(q, [[20, 8], [20, 29], [14, 17]]); q.fillStyle = '#ffffff'; q.fill(); F.path(q, [[20, 20], [26, 17], [20, 29]]); q.fillStyle = '#8ab8f4'; q.fill(); }); }
kind('c4gd_staff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, T = p.hit, up = V.calmN ? 0 : el < T ? G.io(u01(el / (T * 0.72))) * (1 - Math.pow(u01((el - T * 0.8) / (T * 0.2)), 2)) : 0, a = Math.min(1, el / 0.1, (p.dur - el) / 0.4), q = u01(el / T), cy = y + 8 - 24 * up, sh = el > T ? sin((el - T) * 70) * 2 * Math.max(0, 1 - (el - T) / 0.35) : 0, hx = x + p.s * 15 + (V.calmN ? 0 : sh), top = cy - 76; if (!(a > 0)) return; G.soft(g, hx, y + 8, 15, '#0a0c1c', 0.6 * a, 0.45); G.glow(g, hx, top, 26 + 34 * q, p.big ? '#fff0c0' : '#bcd8ff', 0.95 * a * (0.3 + 0.7 * q)); if (!V.calmN && el < T) G.lines(g, hx, top, 14 + 44 * (1 - q), 36 + 76 * (1 - q), 15, 5, '#ffffff', q); K.F4.put(g, gdStaff2(), hx, cy - 42, 0.72, 0.72, p.s * 0.1 * up, a); G.orb(g, hx, top, 3 + 5 * q, p.big ? '#ffe8a0' : '#9ac8ff', a); G.flare(g, hx, top, 16 + 26 * q, '#ffffff', a * q, 0); } });
kind('c4gd_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), C = p.big ? '#ffe8b0' : '#a8ccff', i, q, a, low = w4low(V); y += 7; if (el < 0.12) G.glow(g, x, y - 20, 84, '#ffffff', 1 - el / 0.12); a = 1 - u01((el - 0.35) / 0.5); if (a > 0) { G.pillar(g, x, y, 30 * a + 6, (y - S.y0 + 30) * out(u01(el / 0.1)), C, a); G.pillar(g, x, y, 13 * a + 3, (y - S.y0 + 30) * out(u01(el / 0.1)), '#ffffff', a); } for (i = 0; i < 2; i++) { q = u01((el - 0.1 * i) / 0.62); if (q <= 0 || q >= 1) continue; var R = 18 + 92 * out(q); g.save(); g.globalCompositeOperation = 'lighter'; g.beginPath(); g.ellipse(x, y, R, R * 0.8, 0, PI, PI2); g.ellipse(x, y, R, R * 0.5, 0, 0, PI); g.fillStyle = F.rg(g, x, y - R * 0.1, R * 0.45, R, [0, 'rgba(160,200,255,0)', 0.75, p.big ? 'rgba(255,226,160,.28)' : 'rgba(150,196,255,.3)', 1, 'rgba(255,255,255,.95)']); g.globalAlpha *= 1 - q; g.fill(); g.lineWidth = 3.4 * (1 - q) + 0.5; g.strokeStyle = '#ffffff'; g.stroke(); g.restore(); G.ring(g, x, y, R, C, 1 - q, { w: 8 * (1 - q) + 0.6, sq: 0.5 }); } if (!V.calmN) for (i = 0; i < (low ? 6 : 16); i++) { q = u01(el / 0.7 - 0.1 * hs(i, 3)); if (q <= 0 || q >= 1) continue; var z = i * 2.4, r = 22 + (54 + 34 * hs(i, 5)) * out(q), px = x + cos(z) * r, py = y + sin(z) * r * 0.5 - 60 * q * (1 - q) * 4 * hs(i, 7) * 0.5; g.save(); g.translate(px, py); g.rotate(q * 7 + i); g.scale(1, 0.5 + 0.5 * cos(q * 9 + i)); g.globalAlpha *= 1 - q * q; poly(g, [[-7, -4], [5, -6], [8, 2], [1, 7], [-7, 4]], '#2a2420'); poly(g, [[-5.6, -3], [4.2, -4.6], [6.4, 1.6], [0.8, 5.4], [-5.6, 3]], i % 2 ? '#a89a84' : '#c8bca4'); g.restore(); } (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.02 * k) / 0.5); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, 26 * (1 - h), '#ffffff', 1 - h, 0.4); G.ring(g, b[0], b[1] + 5, 5 + 24 * out(h), C, 1 - h, { w: 3.4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) for (i = 0; i < 3; i++) { var an = Math.atan2(b[1] - y, b[0] - x) + (i - 1) * 0.16; G.streak(g, b[0] - cos(an) * 6, b[1] - 6 - sin(an) * 6, b[0] + cos(an) * 34 * out(h), b[1] - 6 + sin(an) * 34 * out(h), 3 * (1 - h), '#ffffff', 0.9 * (1 - h)); } }); } });
function gdArc(p, x, y, u, R) { var z = p.a + (u - 0.5) * 2.5; return [x + cos(z) * R, y + 7 + sin(z) * R * 0.62]; }
kind('c4gd_wall', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 활처럼 갈라진 깊은 골과 그 위에 선 빛의 벽 (뒤쪽은 몸들 밑, 앞쪽은 몸들 위)
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.7), gr = V.calmN ? 1 : out(u01(el / 0.3)), n = 22, i, t = V.calmN ? 0 : time, A = [], Bb = [], M = [], R = p.R, C = p.big ? ['rgba(255,232,170,', '#ffe8a8'] : ['rgba(150,196,255,', '#9ac8ff'], low = w4low(V); if (!(a > 0)) return; if (!p.top) { for (i = 0; i <= n; i++) { var u = 0.5 + (i / n - 0.5) * gr, w = 9 * Math.pow(sin(PI * i / n), 0.6) * (0.75 + 0.5 * hs(i, 3)); A.push(gdArc(p, x, y, u, R + w + 1)); Bb.unshift(gdArc(p, x, y, u, R - w)); M.push(gdArc(p, x, y, u, R)); } g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; F.path(g, A.concat(Bb)); g.strokeStyle = '#8a7c68'; g.lineWidth = 7; g.stroke(); g.strokeStyle = '#4a4036'; g.lineWidth = 3.6; g.stroke(); g.fillStyle = '#05060e'; g.fill(); F.path(g, Bb, true); g.strokeStyle = '#c8bca4'; g.lineWidth = 1.6; g.stroke(); g.restore(); F.neon(g, function (c) { F.path(c, M, true); }, 2.4, C[1], a); for (i = 1; i < 6; i++) { var e = gdArc(p, x, y, 0.5 + (i / 6 - 0.5) * gr * 0.95, R + 8), e2 = gdArc(p, x, y, 0.5 + (i / 6 - 0.5) * gr * 0.95 + 0.03 * (hs(i, 5) - 0.5), R + 20 + 9 * hs(i, 7)); g.save(); g.globalAlpha *= a; g.strokeStyle = '#1c1814'; g.lineWidth = 2; g.beginPath(); g.moveTo(e[0], e[1]); g.lineTo(e2[0], e2[1]); g.stroke(); g.restore(); } if (!V.calmN && !low) for (i = 0; i < 9; i++) { var q = (time * 0.55 + hs(i, 9)) % 1, b = gdArc(p, x, y, hs(i, 11), R); g.save(); g.globalAlpha *= a * (1 - q); g.translate(b[0], b[1] - 7 + 15 * q * q); g.rotate(i + q * 4); var s = 1 - 0.7 * q; poly(g, [[-3 * s, -2 * s], [3 * s, -2.4 * s], [2.4 * s, 2.4 * s], [-2 * s, 2 * s]], '#a8987e'); g.restore(); } }
  g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < n; i++) { var P0 = gdArc(p, x, y, 0.5 + (i / n - 0.5) * gr, R), P1 = gdArc(p, x, y, 0.5 + ((i + 1) / n - 0.5) * gr, R), mid = (P0[1] + P1[1]) / 2, front = mid > y + 7; if (front !== !!p.top) continue; var ed = Math.min(1, sin(PI * (i + 0.5) / n) * 1.8), H = (p.big ? 78 : 62) * gr * (0.72 + 0.28 * sin(t * 3.1 + i * 1.3) * sin(t * 1.7 + i * 0.6)) * (0.5 + 0.5 * ed), al = (front ? 0.5 : 0.85) * ed; g.globalAlpha = a * al; g.fillStyle = F.lg(g, 0, mid - H, 0, mid + 2, [0, C[0] + '0)', 0.55, C[0] + '.34)', 0.9, C[0] + '.8)', 1, 'rgba(255,255,255,1)']); F.path(g, [[P0[0], P0[1]], [P1[0] + 0.3, P1[1]], [P1[0] + 0.3, P1[1] - H], [P0[0], P0[1] - H]]); g.fill(); if (i % 3 === 0) { g.globalAlpha = a * al * 0.9; g.fillStyle = F.lg(g, 0, mid - H * 1.3, 0, mid, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,.95)']); g.fillRect(P0[0] - 0.8, mid - H * 1.3, 1.6, H * 1.3); } } g.restore(); if (p.top && !V.calmN) for (i = 0; i < (low ? 4 : 14); i++) { q = (time * (0.4 + 0.3 * hs(i, 3)) + hs(i, 5)) % 1; b = gdArc(p, x, y, 0.5 + (hs(i, 7) - 0.5) * gr, R); G.glow(g, b[0] + 3 * sin(time * 3 + i), b[1] - 84 * q, 4.6, '#ffffff', a * sin(PI * q)); } } });
kind('c4gd_dawn', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘 한쪽에서 비껴 내리는 새벽 햇살
  var F = K.F4, G = K.G, S = F.scr(V), a = G.env(f, 0.14, 0.35), t = V.calmN ? 0 : time, i, W = S.x1 - S.x0, H = S.y1 - S.y0, sx = p.s > 0 ? S.x1 + 6 : S.x0 - 6, sy = S.y0 - 10, d = p.s > 0 ? -1 : 1, C = p.big ? ['rgba(255,214,120,', '#ffd890'] : ['rgba(190,214,255,', '#c8dcff']; if (!(a > 0)) return; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 7; i++) { var z = 0.24 + i * 0.17 + 0.03 * sin(t * 0.6 + i), w = 0.045 + 0.03 * hs(i, 3), L = H * 0.95, al = a * (p.big ? 0.62 : 0.42) * (0.65 + 0.35 * sin(t * 0.9 + i * 2)); g.globalAlpha = al; g.fillStyle = F.rg(g, sx, sy, 10, L, [0, C[0] + '.95)', 0.5, C[0] + '.34)', 1, C[0] + '0)']); g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + d * cos(z - w) * L, sy + sin(z - w) * L); g.lineTo(sx + d * cos(z + w) * L, sy + sin(z + w) * L); g.fill(); } g.restore(); G.glow(g, sx, sy + 4, 120, C[1], a * 0.95); G.glow(g, sx, sy + 4, 54, '#ffffff', a); if (!V.calmN) for (i = 0; i < (w4low(V) ? 6 : 30); i++) { var q = (t * 0.09 * (0.6 + hs(i, 3)) + hs(i, 5)) % 1; G.glow(g, S.x0 + W * hs(i, 7) + 9 * sin(t + i), S.y0 + H * 0.66 * (1 - q), 3.2 + 2 * hs(i, 9), C[1], a * sin(PI * q) * 0.9); } } });
[false, true].forEach(function (big) {
  var Z = DS.SKILLS[DS.wiUlt('gandalf', big)].zone;
  K.reg('gandalf', big, { motion: big ? '새벽빛 속에 지팡이를 꽂아 빛의 벽 세우기' : '지팡이를 꽂아 땅을 가르고 빛의 벽 세우기',
    cast: function (c) { var B = start(c, '#ffffff', 'rise'), s = c.dx < -0.01 ? -1 : 1; c.sfx('charge'); c.gdS = c.fx('c4gd_staff', { x: c.ux, y: c.uy, hit: B[0], s: s, big: big, dur: B[0] + 2 });
      c.gdSay = c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '물러가라!', s: s, dur: 0.85 }); if (big) c.wash('#ffffff', 0.08, 0.6); K.G.buzz(c, 14); },
    beat: function (c) { var s = c.dx < -0.01 ? -1 : 1; c.fx('c4gd_burst', { x: c.ux, y: c.uy, pts: w4pts(c, 8), big: big, dur: 1.2 }); c.fx('c4gd_dawn', { x: c.ux, y: c.uy, s: s, big: big, dur: big ? 6 : 4 });
      c.boom('shieldSlam').boom('quakeHit').sfx('thunder').shake(big ? 0.5 : 0.42).stop(0.09).flash('#eaf4ff', 0.06).light(c.ux, c.uy, 56, big ? '#ffe8b0' : '#b8d4ff', 0.9, 1); K.G.buzz(c, [80, 40, 150]);
      c.who(true, function (x, y) { c.ring(x, y + 0.2, 14, '#bfe0ff', { dur: 0.5, w: 2 }); }, 6); },
    zone: function (c) { for (var k = 0; k < 2; k++) c.fx('c4gd_wall', { x: c.ux, y: c.uy, a: c.ang, R: big ? 64 : 56, top: k, L: k, big: big, dur: Z.dur + 0.2 }); },
    cancel: function (c) { [c.gdS, c.gdSay].forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 배트맨 · 연막, 깜빡이는 박쥐 표창, 펼쳐지는 망토 ─────────
// 8.9.30 다시 그림 (붓은 K.G). 차례: 발밑에서 터져 번지는 검은 연막 (범위), 연기 속의 두 눈 → 표창이 적마다 꽂힌다 → 깜빡임이 빨라진다 → 망토를 펴는 순간 차례로 터진다 → 연기가 천천히 걷힌다.
//   각성은 밤이 내리고 (화면 위의 달과 어둠), 박쥐 떼가 휩쓸고, 하늘을 덮은 망토의 그림자가 땅에 번졌다가 접히며 한꺼번에 터진다. 숫자와 박자는 그대로다
var BT = { k: '#07070c', d: '#14141c', m: '#2a2a3a', l: '#4a4e68', y: '#ffd84a', w: '#fff6d0', o: '#ff9a2a', bl: '#3a4a7a', mn: '#dfe8ff' };
function btG() { return K.G; }
// 나는 박쥐 한 마리 (날갯짓 fl -1~1)
function btFly(g, x, y, s, fl, c) { var h = s * (0.25 + 0.55 * fl); poly(g, [[x, y], [x - s * 0.5, y - h - s * 0.2], [x - s * 1.1, y - h], [x - s * 0.8, y - h * 0.3 + s * 0.2], [x - s * 0.45, y + s * 0.1], [x, y + s * 0.35], [x + s * 0.45, y + s * 0.1], [x + s * 0.8, y - h * 0.3 + s * 0.2], [x + s * 1.1, y - h], [x + s * 0.5, y - h - s * 0.2]], c); }
// 표창 한 개: 검은 날에 밝은 모서리, 가운데의 노란 불
function btBlade(g, x, y, s, rot, lit) { fr(g, x, y, rot, function () { bat(g, 0, 0.4, s * 1.16, BT.k); bat(g, 0, 0, s, BT.m); bat(g, 0, s * 0.12, s * 0.8, BT.d); stroke(g, BT.l, 0.6, [[-s, -s * 0.5], [-s * 0.4, -s * 0.6], [0, -s * 0.3], [s * 0.4, -s * 0.6], [s, -s * 0.5]]); }); }
kind('bt_dart', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적에게 꽂힌 표창 (표창이 남은 동안): 노란 불이 깜빡인다
  var G = btG(), o = at(V, p), blink = V.calmN ? 1 : 0.5 + 0.5 * sin(time * 9), a = env(f, 0.02, 0.05), px = o[0] + 5, py = o[1] - 14;
  g.save(); g.globalAlpha *= a; btBlade(g, px, py, 4.6, 0.3); g.restore();
  if (G) { G.glow(g, px, py, 2.5 + 3 * blink, BT.y, a * (0.35 + 0.6 * blink)); G.glow(g, px, py, 1.2, BT.w, a * blink); } else { g.save(); g.globalAlpha = a * 0.6 * blink; ob(g, px, py, 2, 2, BT.y); g.restore(); }
} });
// 검은 연막: 발밑에서 터져 둘레를 덮는다. 뭉게뭉게 세 겹, 가장자리는 풀린다. 망토를 펴면(go) 바깥으로 밀려나 천천히 걷힌다. 안에서 두 눈만 빛난다
kind('bt_smoke', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, e = G.out(el / 0.3), push = u01((el - p.go) / 0.35), pq = G.out(push), tail = u01((el - p.go) / (p.dur - p.go)), a = Math.min(1, el * 12) * (1 - tail * tail), t = G.t(V, time), i, n = G.n(V, 18), R = p.r;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a; y -= 4;
  G.soft(g, x, y, R * 1.5 * e * (1 + 0.5 * pq), BT.k, 0.5 * (1 - 0.7 * pq), 0.8);
  if (el < 0.2) { G.glow(g, x, y + 6, 10 + 30 * el / 0.2, BT.w, (1 - el / 0.2) * 0.9); G.ring(g, x, y + 8, 4 + R * G.out(el / 0.2), '#8a8ea8', (1 - el / 0.2) * 0.7, { w: 2 }); }      // 연막탄이 터지는 빛
  for (i = 0; i < n; i++) { var an = hs(i, 2) * PI2 + t * 0.35 * (i % 2 ? 1 : -1), d = R * (0.15 + 0.85 * hs(i, 4)) * e * (1 + 0.8 * pq), s = (11 + 7 * hs(i, 6)) * (0.6 + 0.4 * e) * (1 + 0.3 * pq), px = x + cos(an) * d, py = y + sin(an) * d * 0.7 - 5 * hs(i, 8) - 8 * tail, al = (0.62 - 0.26 * u01((el - 0.3) / (p.go - 0.3)) - 0.3 * pq) * (p.thin || 1);
    g.globalAlpha = a * al; ob(g, px, py + s * 0.18, s * 1.04, s * 0.84, BT.k); ob(g, px, py, s, s * 0.78, i % 3 ? BT.d : '#1c1c28'); g.globalAlpha = a * al * 0.8; ob(g, px - s * 0.24, py - s * 0.26, s * 0.56, s * 0.38, i % 3 ? BT.m : '#34344a'); }
  if (el > 0.1 && push <= 0) { var bk = V.calmN ? 1 : (sin(t * 3.1) > -0.92 ? 1 : 0.1), o = at(V, p); g.globalAlpha = a * u01((el - 0.1) / 0.1) * bk; [-1, 1].forEach(function (k) { poly(g, [[o[0] + k * 1.1, o[1] - 6.6], [o[0] + k * 4.4, o[1] - 8.4], [o[0] + k * 3.6, o[1] - 5.8]], '#ffffff'); }); G.glow(g, o[0], o[1] - 7, 7, BT.mn, 0.4 * a * bk); }      // 연기 속의 두 눈
  g.restore();
} });
// 표창 던지기 (한 조각이 모두 그린다): 어둠에서 적마다 날아가 꽂히고, 꽂힌 뒤에는 조여 드는 노란 고리가 점점 빨리 깜빡인다
kind('bt_throw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, P = p.pts, i, sx = x, sy = y - 12;
  for (i = 0; i < P.length; i++) { var tx = x + P[i][0] * 16 + 5, ty = y + P[i][1] * 16 - 18, d0 = i * 0.02, u = u01((el - d0) / 0.13), e = u * u;
    if (u < 1) { if (el < d0) continue; var px = sx + (tx - sx) * e, py = sy + (ty - sy) * e - sin(PI * u) * 6; G.streak(g, sx + (tx - sx) * Math.max(0, e - 0.35), sy + (ty - sy) * Math.max(0, e - 0.35), px, py, 1.5, BT.y, 0.85); btBlade(g, px, py, 4.6, el * 40 + i); continue; }
    var at2 = el - d0 - 0.13; if (at2 < 0.2) { G.flare(g, tx, ty, 6 + 6 * at2 / 0.2, BT.w, 1 - at2 / 0.2, 0.5 + i); if (!V.lite) G.sparks(g, tx, ty, at2 / 0.2, i + 3, BT.y, { n: 4, r: 11, up: 0.4, len: 4 }); }
    var rate = 3 + 9 * u01(at2 / (p.dur - 0.2)), q = (at2 * rate) % 1; G.ring(g, tx, ty, 2.5 + 9 * (1 - q), BT.y, 0.75 * q * (1 - u01((el - p.dur + 0.06) / 0.06)), { w: 1, sq: 1, core: false }); }
} });
// 터지는 표창들 (한 조각이 모두 그린다): stag 초씩 차례로. 노란 불꽃과 튀는 조각, 그을린 자리
kind('bt_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, P = p.pts, i, r = p.big ? 26 : 20, life = p.dur - P.length * p.stag;
  for (i = 0; i < P.length; i++) { var q = (el - i * p.stag) / Math.max(0.2, life); if (q < 0 || q >= 1) continue; var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 10, a = 1 - q;
    if (q < 0.3) G.glow(g, px, py, r * (0.6 + q * 1.5), BT.w, (0.3 - q) / 0.3 * 0.85);
    G.glow(g, px, py, r * (0.8 + 0.6 * G.out(q)), BT.o, a * 0.7); G.hit(g, px, py, r, q, BT.y, i + 2); G.ring(g, px, py + 8, r * (0.3 + 1.5 * G.out(q)), BT.y, a * a, { w: 3 * a + 0.8 }); if (q < 0.5) G.flare(g, px, py, r * (1.1 + q), BT.w, 1 - q / 0.5, 0.2 + i);
    if (!V.lite) { G.sparks(g, px, py, q, i + 5, BT.y, { n: p.big ? 9 : 7, r: r * 1.7, up: 0.6, len: 6 }); G.debris(g, px, py + 8, q, i + 9, BT.m, { n: 4, r: r, h: 14, s: 2 }); G.puff(g, px, py + 2, q, i + 13, '#34343e', 0.45, { n: 4, r: r * 0.8, s: 6, rise: 10 }); } }
} });
// 망토: 쓰는 이의 어깨에서 양옆으로 크게 펼쳐져 화면을 한 번 덮었다가 걷힌다. 부드럽게 물결치는 끝자락의 검은 실루엣, 옅은 남빛 테, 접힌 주름 세 줄
kind('bt_cape', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, e = (V.calmN ? u01(el / 0.14) : G.back(el / 0.14)) * (1 - G.io(u01((el - p.hold) / (p.dur - p.hold)))), a = Math.min(1, el * 16) * (1 - u01((el - p.dur + 0.14) / 0.14)), W = p.w * e, H = p.h * (0.45 + 0.55 * e), o = at(V, p), i, z, n = 5, t = V.calmN ? 0 : time, top, tipY;
  if (!(a > 0) || W < 2) return; x = o[0]; y = o[1] - 10; top = y - 8 - H * 0.5; tipY = y - H * 0.28;
  function hem(i, z) { var q = i / n; return [x + z * W * q * (0.96 - 0.1 * q * q), y + 6 + H * (0.34 - 0.5 * q * q) + sin(t * 7 + i * 1.3 + z) * 1.6 * q]; }      // 끝자락의 매달린 점들
  function path() { g.beginPath(); g.moveTo(x - W, tipY); g.bezierCurveTo(x - W * 0.7, top - H * 0.12, x - W * 0.3, top - H * 0.05, x, top + 3); g.bezierCurveTo(x + W * 0.3, top - H * 0.05, x + W * 0.7, top - H * 0.12, x + W, tipY);
    for (i = n - 1; i >= 0; i--) { var A = hem(i + 1, 1), B = hem(i, 1); g.quadraticCurveTo((A[0] + B[0]) / 2, Math.min(A[1], B[1]) - H * 0.2, B[0], B[1]); }
    for (i = 1; i <= n; i++) { var C = hem(i - 1, -1), D = hem(i, -1); g.quadraticCurveTo((C[0] + D[0]) / 2, Math.min(C[1], D[1]) - H * 0.2, D[0], D[1]); }
    g.closePath(); }
  g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 12, W * 0.8, 0.3);
  var gr = g.createLinearGradient(0, top - H * 0.1, 0, y + 6 + H * 0.34); gr.addColorStop(0, '#1c2036'); gr.addColorStop(0.35, '#0c0d18'); gr.addColorStop(1, '#050509');
  path(); g.fillStyle = gr; g.fill();
  g.save(); g.clip(); g.lineCap = 'round';
  for (z = -1; z <= 1; z += 2) for (i = 1; i <= 3; i++) { var Hm = hem(i + 1, z); g.strokeStyle = '#262b48'; g.lineWidth = 2.2; g.globalAlpha = a * 0.75; g.beginPath(); g.moveTo(x + z * 3, top + 5); g.quadraticCurveTo(x + z * W * (i + 1) / n * 0.55, top + H * 0.1, Hm[0], Hm[1]); g.stroke(); g.strokeStyle = '#000000'; g.lineWidth = 1; g.globalAlpha = a * 0.6; g.beginPath(); g.moveTo(x + z * 3, top + 7); g.quadraticCurveTo(x + z * W * (i + 1) / n * 0.5, top + H * 0.16, Hm[0] - z * 2, Hm[1]); g.stroke(); }      // 주름
  if (p.lit) G.glow(g, x, y + H * 0.3, W * 0.9, BT.y, 0.3 * (1 - u01(el / 0.45)), 0.5);      // 아래에서 터지는 빛이 안쪽을 비춘다
  g.restore();
  g.globalAlpha = a * 0.9; g.strokeStyle = BT.bl; g.lineWidth = 1.2; g.lineJoin = 'round'; path(); g.stroke();
  g.globalAlpha = a * 0.8; g.strokeStyle = '#8a9ad0'; g.lineWidth = 0.7; g.beginPath(); g.moveTo(x - W, tipY); g.bezierCurveTo(x - W * 0.7, top - H * 0.12, x - W * 0.3, top - H * 0.05, x, top + 3); g.bezierCurveTo(x + W * 0.3, top - H * 0.05, x + W * 0.7, top - H * 0.12, x + W, tipY); g.stroke();
  g.restore();
} });
// 터진 뒤 쏟아져 흩어지는 박쥐 떼: 쓰는 이의 자리에서 화면 위로, 부채꼴로 커지며 날아오른다
kind('bt_flock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, i, n = G.n(V, p.n), t = V.calmN ? 0 : time, top = V.cam.y - 20;
  g.save();
  for (i = 0; i < n; i++) { var d0 = hs(i, 3) * 0.35, q = u01((el - d0) / (p.dur - 0.35)); if (q <= 0 || q >= 1) continue; var an = -PI / 2 + (hs(i, 5) - 0.5) * 2.5, e = 1 - (1 - q) * (1 - q), L = (y - top + 40) * (0.7 + 0.5 * hs(i, 7)), bx = x + cos(an) * L * e * 0.9 + sin(q * 9 + i) * 6, by = y - 10 + sin(an) * L * e, s = (4 + 5 * hs(i, 9)) * (0.6 + 0.7 * q);
    g.globalAlpha = Math.min(1, q * 8) * (1 - q * q); btFly(g, bx + 0.6, by + 0.8, s * 1.12, V.calmN ? 0.4 : sin(t * 20 + i * 2.1), BT.bl); btFly(g, bx, by, s, V.calmN ? 0.4 : sin(t * 20 + i * 2.1), i % 3 ? BT.k : '#14162a'); }
  g.restore();
} });
// 밤: 화면 위에서 어둠이 내리고 달이 뜬다. 박쥐 떼가 가로질러 휩쓸고, 하늘을 덮은 망토의 큰 그림자가 땅에 번졌다가 (go) 접힌다. 끝에는 천천히 밝아진다
kind('bt_night', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, a = Math.min(1, el * 5) * (1 - u01((el - p.dur + 1.4) / 1.4)), sp = G.io(u01((el - p.b0) / (p.go - p.b0 - 0.05))) * (1 - G.out(u01((el - p.go) / 0.16))), R = 96 * sp, i, t = G.t(V, time);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  if (R > 2) { var sh = g.createRadialGradient(x, y, 0, x, y, R); sh.addColorStop(0, '#05050a78'); sh.addColorStop(0.7, '#05050a60'); sh.addColorStop(1, '#05050a00'); g.fillStyle = sh;      // 망토의 그림자: 물결진 가장자리
    g.beginPath(); for (i = 0; i <= 28; i++) { var an = i / 28 * PI2, rr = R * (0.86 + 0.14 * Math.abs(sin(an * 3.5 + 0.6))); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + 2 + sin(an) * rr * 0.86); } g.fill(); }
  g.restore();
} });
kind('bt_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, a = Math.min(1, el * 4) * (1 - u01((el - p.dur + 1.5) / 1.5)), t = G.t(V, time), k = V.k || 2, vw = V.W / k, vh = V.H / k, x0 = V.cam.x, y0 = V.cam.y + 58 / k, H = Math.min(120, vh * 0.34), i, n = G.n(V, 22);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  var sky = g.createLinearGradient(0, y0 - 10, 0, y0 + H); sky.addColorStop(0, '#060814e0'); sky.addColorStop(0.45, '#0a103070'); sky.addColorStop(1, '#0a103000'); g.fillStyle = sky; g.fillRect(x0 - 4, y0 - 10, vw + 8, H + 10);
  var mx = Math.max(x0 + vw * 0.22, Math.min(x0 + vw * 0.78, x + 34)), my = y0 + 26 + 6 * (1 - G.out(el / 0.8));      // 달
  G.glow(g, mx, my, 44, BT.mn, 0.45); g.globalAlpha = a; ob(g, mx, my, 13.5, 13.5, '#aab8e0'); ob(g, mx - 0.6, my - 0.6, 12.6, 12.6, BT.mn); g.globalAlpha = a * 0.5; ob(g, mx + 3.5, my - 2.5, 3, 2.6, '#b8c6ea'); ob(g, mx - 4, my + 4, 2.2, 2, '#b8c6ea'); ob(g, mx - 2.5, my - 5, 1.6, 1.4, '#b8c6ea');
  g.globalAlpha = a;
  for (i = 0; i < n; i++) {      // 박쥐 떼: 처음엔 화면을 가로질러 휩쓸고, 터진 뒤에는 위로 흩어진다
    var q = (el * (0.55 + 0.5 * hs(i, 3)) + hs(i, 5)) % 1, dir = i % 2 ? 1 : -1, bx = x0 + vw * (dir > 0 ? q : 1 - q) * 1.2 - vw * 0.1, sweep = el < p.go, by = sweep ? y - 30 + (hs(i, 7) - 0.5) * 90 + sin(q * PI * 2 + i) * 14 : y0 + H * (0.1 + 0.7 * hs(i, 7)) - (el - p.go) * 14 + sin(q * PI * 2 + i) * 8;
    if (Math.abs(bx - mx) < 20 && Math.abs(by - my) < 20) continue;      // 달 앞은 비워 둔다 (달에 박쥐가 겹치면 문장처럼 보인다)
    g.globalAlpha = a * Math.sin(PI * q) * (sweep ? 1 : 0.85); btFly(g, bx, by, 4 + 3.4 * hs(i, 9), V.calmN ? 0.4 : sin(t * 18 + i * 2.1), i % 4 ? BT.k : '#1a1a28'); }
  g.restore();
} });
// 그을린 자리들 (한 조각이 모두 그린다): 표창이 터진 발밑. 천천히 옅어진다
kind('bt_scar', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = btG(); if (!G) return; var el = f * p.dur, a = Math.min(1, el * 8) * (1 - u01((el - p.dur + 1.2) / 1.2)), P = p.pts, i, t = G.t(V, time);
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 + 5; G.soft(g, px, py, 13, '#07060a', 0.8 * a, 0.6); G.glow(g, px, py, 8, BT.o, 0.45 * a * (1 - u01(el / 1.2)), 0.6); if (!V.lite && i % 2 === 0) G.soft(g, px + sin(t + i) * 2, py - 12 - ((el * 0.3 + i * 0.3) % 1) * 26, 6 + 8 * ((el * 0.3 + i * 0.3) % 1), '#2c2c36', 0.3 * a * sin(PI * ((el * 0.3 + i * 0.3) % 1)), 0.9); }
} });
[false, true].forEach(function (big) {
  K.reg('batman', big, { motion: big ? '박쥐 떼로 휩쓸고 망토로 터뜨리기' : '연막 속 표창을 망토로 터뜨리기',
    cast: function (c) { var B = start(c, BT.y, 'sink'), G = btG(); c.dim(B[1] + 1).sfx('hf_pop');
      if (big) { c.fx('bt_sky', { x: c.ux, y: c.uy, go: B[1], dur: B[1] + 3 }); c.fx('bt_night', { x: c.ux, y: c.uy, b0: B[0], go: B[1], dur: B[1] + 0.3 }); c.sfx('dark'); }
      c.fx('bt_smoke', { tid: c.u.id, lx: c.ux, ly: c.uy, x: c.ux, y: c.uy, r: 42, thin: big ? 0.6 : 1, go: B[1], dur: B[1] + (big ? 1.2 : 2) });
      c.light(c.ux, c.uy, 26, BT.mn, 0.35, 0.3); if (G) G.buzz(c, 18); },
    beat: function (c, i, L) { var G = btG(), B = c.S && c.S.beats || DS.SKILLS[c.id].beats, P = []; c.hits(function (tx, ty) { P.push([tx - c.ux, ty - c.uy]); }, 12);
      if (!L) { if (P.length) c.fx('bt_throw', { x: c.ux, y: c.uy, pts: P, dur: B[1] - B[0] }); c.sfx('slash').sfx('arrow').shake(0.12).stop(0.02).lunge(); if (G) G.buzz(c, 22);
        [0.2, 0.36, 0.48, 0.56].forEach(function (t) { if (t < B[1] - B[0] - 0.04) c.at(t, function (c2) { c2.sfx('tap'); if (G) G.buzz(c2, 8); }); }); return; }
      var stag = big ? 0 : 0.07;
      c.fx('bt_cape', { tid: c.u.id, lx: c.ux, ly: c.uy, x: c.ux, y: c.uy, w: big ? 104 : 72, h: big ? 58 : 40, lit: 1, hold: big ? 0.3 : 0.24, dur: big ? 0.72 : 0.6 });      // 끝내기: 큰 조각부터. 망토가 덮은 위에서 표창이 터진다
      if (P.length) c.fx('bt_pop', { x: c.ux, y: c.uy, pts: P, stag: stag, big: big, d: 0.1, dur: 0.6 + P.length * stag });
      c.fx('bt_flock', { x: c.ux, y: c.uy, n: big ? 22 : 9, d: 0.16, dur: big ? 1.7 : 1.3 });
      if (P.length) c.fx('bt_scar', { x: c.ux, y: c.uy, pts: P, dur: big ? 3.2 : 2.6 });
      c.boom('curse').boom('boom').sfx('swoosh').shake(big ? 0.42 : 0.28).stop(big ? 0.08 : 0.05).flash(BT.w, big ? 0.1 : 0.06).light(c.ux, c.uy, 44, BT.y, 0.75, 0.45).pose('rise', 0.4, 3);
      if (big) { c.wash(BT.y, 0.08, 0.5).ring(c.ux, c.uy + 0.3, 46, BT.y, { dur: 0.5, w: 2 }); c.at(0.2, function (c2) { c2.shake(0.22); }); if (G) G.buzz(c, [80, 40, 150, 40, 90]); }
      else { P.forEach(function (q, j) { c.at(j * stag, function (c2) { c2.shake(0.16).sfx('tap'); if (G) G.buzz(c2, 26); }); }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.6, [BT.y, '#ffffff', BT.d], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.4 }); }, 8); } });
});

// ───────── 원더우먼 · 맞부딪친 두 팔찌의 금빛 물결과 올가미 ─────────
//   커다란 은빛 팔찌 둘이 양옆에서 날아와 쾅 부딪친다 (c4ww_cuffs). 기본은 굵게 꼬인 금빛 올가미가 적을 세 겹으로 휘감아 조이고 (c4ww_lasso), 각성은 부딪칠 때마다 사람 키 두 배의 금빛 초승달이 줄을 달린다 (c4ww_wave)
//   → 끝 박자에 줄 전체가 금빛으로 터진다 (c4ww_fin) → 초승달이 지나간 자국이 땅에 줄지어 새겨져 금빛으로 오래 타오른다 (c4ww_mark, 이 영웅만의 여운)
function wwCuff2() { return K.F4.bake('ww_cuff2', 52, 46, 4, function (q) { var F = K.F4, i; F.path(q, [[4, 5], [48, 2], [50, 44], [2, 41]]); q.lineJoin = 'round'; q.lineWidth = 4; q.strokeStyle = '#161a30'; q.stroke(); q.fillStyle = F.lg(q, 0, 2, 0, 44, [0, '#8c98b8', 0.18, '#ffffff', 0.4, '#c8d2e8', 0.62, '#7c88a8', 0.8, '#dfe6f6', 1, '#5a6484']); q.fill(); [[4, 5, 48, 2], [2, 41, 50, 44]].forEach(function (l, k) { q.strokeStyle = '#5a3a08'; q.lineWidth = 7; q.beginPath(); q.moveTo(l[0], l[1] + (k ? -2 : 2)); q.lineTo(l[2], l[3] + (k ? -2 : 2)); q.stroke(); q.strokeStyle = '#ffd24a'; q.lineWidth = 4.6; q.stroke(); q.strokeStyle = '#fff6c8'; q.lineWidth = 1.3; q.stroke(); }); q.save(); q.translate(26, 23); q.fillStyle = '#5a3a08'; q.beginPath(); for (i = 0; i < 10; i++) { var z = -PI / 2 + i * PI / 5, r = i % 2 ? 5 : 12.5; q.lineTo(cos(z) * r, sin(z) * r); } q.fill(); q.fillStyle = '#ffd24a'; q.beginPath(); for (i = 0; i < 10; i++) { z = -PI / 2 + i * PI / 5; r = i % 2 ? 4 : 10; q.lineTo(cos(z) * r, sin(z) * r); } q.fill(); q.restore(); }); }
kind('c4ww_cuffs', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, i, ca = cos(p.a), sa = sin(p.a), cx = x + ca * 20, cy = y - 12 + sa * 16; p.at.forEach(function (T, k) { var d = el - T, L = k === p.at.length - 1, pr = k ? Math.min(0.2, (T - p.at[k - 1]) * 0.8) : Math.min(0.24, T), q, s = (L ? 1 : 0.76) * (p.big ? 1 : 0.9), gap, a; if (d < -pr || d > 0.5) return; if (V.calmN && !(d > -0.06 && d < 0.4)) return; q = d < 0 ? 1 + d / pr : 1; gap = d < 0 ? 64 * (1 - q * q * q) : 7 * sin(PI * u01(d / 0.14)) + 40 * Math.pow(u01((d - 0.16) / 0.3), 2); a = d < 0 ? Math.min(1, q * 3) : 1 - u01((d - 0.16) / 0.28); for (i = -1; i <= 1; i += 2) { g.save(); g.translate(cx + i * (gap + 15 * s), cy - (d < 0 ? 12 * (1 - q) : 0)); g.rotate(i * (0.34 - 0.5 * (1 - q))); K.F4.put(g, wwCuff2(), 0, 0, s * i, s, 0, a); g.restore(); } if (d >= 0) { var h = u01(d / 0.36); if (d < 0.1) G.glow(g, cx, cy, 50 * s, '#ffffff', 1 - d / 0.1); G.flare(g, cx, cy, 58 * s * (1 - h), '#fff4c0', 1 - h, 0); G.flare(g, cx, cy, 36 * s * (1 - h), '#ffffff', 1 - h, PI / 4); G.ring(g, cx, cy, 8 + 62 * s * out(h), '#ffd24a', 1 - h, { w: 7 * (1 - h) + 0.5, sq: 1 }); if (!V.calmN) G.sparks(g, cx, cy, h, k + 3, '#ffe89a', { n: w4low(V) ? 6 : 14, r: 54 * s, up: 0.3, len: 10 }); } }); } });
function wwRope2(g, P, a, lit, ph) { var F = K.F4, i; if (!(a > 0) || P.length < 2) return; g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; if (lit) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5 * lit; g.strokeStyle = '#ffb02a'; g.lineWidth = 15; F.path(g, P, true); g.stroke(); g.restore(); } [['#5a3204', 7.4], ['#f0a820', 5.2], ['#ffe27a', 2.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; F.path(g, P, true); g.stroke(); }); g.strokeStyle = '#8a5408'; g.lineWidth = 1.3; g.beginPath(); for (i = 1; i < P.length; i++) { var dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], l = Math.hypot(dx, dy) || 1, mx = (P[i][0] + P[i - 1][0]) / 2, my = (P[i][1] + P[i - 1][1]) / 2; if ((i + Math.floor(ph || 0)) % 2) continue; g.moveTo(mx - dy / l * 2.7 - dx / l * 1.6, my + dx / l * 2.7 - dy / l * 1.6); g.lineTo(mx + dy / l * 2.7 + dx / l * 1.6, my - dx / l * 2.7 + dy / l * 1.6); } g.stroke(); g.globalAlpha *= 0.9; g.strokeStyle = '#ffffff'; g.lineWidth = 0.9; F.path(g, P.map(function (b) { return [b[0], b[1] - 1.1]; }), true); g.stroke(); g.restore(); }
kind('c4ww_lasso', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적을 세 겹으로 휘감는 올가미 (back: 고리의 뒤쪽 반)
  var G = K.G, el = f * p.dur, n = 30, i, k, T1 = p.at[1], T2 = p.at[2], mx = p.mid[0], my = p.mid[1], ca = Math.abs(cos(p.a)), rx = (p.half + 24) * ca + 30 * (1 - ca), ry = (p.half * 0.8 + 18) * (1 - ca) + 21 * ca, sq = 1 - 0.16 * out(u01((el - T1) / 0.1)) - 0.14 * out(u01((el - T2) / 0.1)), a = Math.min(1, (p.dur - el) / 0.35), lit = el > T2 ? 1 : 0.35 + 0.5 * Math.max(0, 1 - Math.abs(el - T1) / 0.2), fly = V.calmN ? 1 : u01(el / 0.14), P; if (!p.back && el < T2 + 0.2) { P = []; var ex = mx - cos(p.a) * rx * 0.96 * sq, ey = my - sin(p.a) * ry * 0.96; for (i = 0; i <= 16; i++) { var u = i / 16 * fly, wob = sin(u * PI * 3 - el * 22) * 9 * (el < T1 ? 1 : 0.15) * sin(PI * u); P.push([x + (ex - x) * u - sin(p.a) * wob, y - 10 + (ey - y + 8) * u + cos(p.a) * wob * 0.8]); } wwRope2(g, P, a * (1 - u01((el - T2) / 0.2)), lit, 0); } for (k = 0; k < 3; k++) { var g0 = V.calmN ? 1 : u01((el - 0.07 - 0.07 * k) / 0.16), yy = my - 2 - k * 12 - (el > T2 ? 15 * (k - 1) * u01((el - T2) / 0.35) + 12 * u01((el - T2) / 0.5) : 0), ro = (el > T2 ? 1 + 0.22 * out(u01((el - T2) / 0.3)) : 1) * (1 - 0.06 * k), sp = V.calmN ? 0 : el * (k % 2 ? -3 : 3); if (!(g0 > 0)) continue; P = []; for (i = 0; i <= n; i++) { var z = (p.back ? PI : 0) + PI * i / n; if ((p.back ? 0.5 + i / n * 0.5 : i / n * 0.5) > g0) break; P.push([mx + cos(z) * rx * sq * ro, yy + sin(z) * ry * 0.72 * ro + sin(z * 3 + sp) * 1.4]); } wwRope2(g, P, a * (el > T2 ? 1 - u01((el - T2 - 0.5 - 0.15 * k) / 0.5) : 1), lit, k + sp * 2); } } });
kind('c4ww_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄을 달리는 금빛 초승달
  var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), D = 22 + (p.len * 16 + 30) * (V.calmN ? 0.7 : out(f * 1.15)), a = 1 - u01((f - 0.6) / 0.4), H = (p.fin ? 62 : 44) * (0.55 + 0.45 * out(f * 2)), i, k; for (k = p.fin ? 3 : 2; k >= 0; k--) { var d = D - k * 17, al = a * (1 - k * 0.27); if (d < 8) continue; g.save(); g.translate(x + ca * d, y - 6 + sa * d); g.rotate(p.a); g.scale(1, 0.55 + 0.45 * Math.abs(ca)); g.rotate((p.n === 1 ? 0.3 : p.n === 0 ? -0.3 : 0)); [['#8a4a04', 1.12, 0.5, 0], ['#ffb02a', 1.06, 0.95, 0], ['#ffe27a', 0.92, 1, 0], ['#fffdf0', 0.74, 1, 0]].forEach(function (C, j) { g.globalAlpha = al * C[2]; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-26 * C[1] - 10, -H * C[1]); g.quadraticCurveTo(28 * C[1], -H * 0.5 * C[1], 20 * C[1], 0); g.quadraticCurveTo(28 * C[1], H * 0.5 * C[1], -26 * C[1] - 10, H * C[1]); g.quadraticCurveTo(4 + j * 4, H * 0.42, 2 + j * 5, 0); g.quadraticCurveTo(4 + j * 4, -H * 0.42, -26 * C[1] - 10, -H * C[1]); g.fill(); }); g.restore(); } G.glow(g, x + ca * D, y - 6 + sa * D, H, '#ffb02a', a * 0.7); if (!V.calmN) for (i = 0; i < (w4low(V) ? 4 : 12); i++) { k = hs(i, p.n + 3); G.streak(g, x + ca * (D * k - 16) - sa * (hs(i, 5) - 0.5) * H * 1.6, y - 6 + sa * (D * k - 16) + ca * (hs(i, 5) - 0.5) * H * 1.5, x + ca * (D * k + 12) - sa * (hs(i, 5) - 0.5) * H * 1.6, y - 6 + sa * (D * k + 12) + ca * (hs(i, 5) - 0.5) * H * 1.5, 2, '#ffe89a', a * 0.8); } } });
kind('c4ww_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, el = f * p.dur; (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.03 * k) / (p.fin ? 0.6 : 0.34)); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, (p.fin ? 30 : 17) * (1 - h), '#ffd86a', 0.8 * (1 - h), 0.3 + k); G.ring(g, b[0], b[1] + 5, 5 + (p.fin ? 30 : 20) * out(h), '#ffd24a', 1 - h, { w: 3.6 * (1 - h) + 0.5, sq: 0.5 }); if (p.fin) G.pillar(g, b[0], b[1] + 6, 13 * (1 - h), 120 * out(h * 3), '#ffc83a', 1 - h); if (!V.calmN) G.sparks(g, b[0], b[1] - 6, h, k + 3, '#ffe89a', { n: p.fin ? 11 : 6, r: p.fin ? 44 : 26, up: 0.8 }); }); } });
kind('c4ww_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅에 줄지어 새겨진 금빛 초승달 자국
  var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), n = p.big ? 6 : 4, i, t = V.calmN ? 0 : time, LL = p.len * 16; y += 7; for (i = 0; i < n; i++) { var d = 20 + (LL - 6) * i / (n - 1), e = el - 0.05 * i, a = Math.min(1, e / 0.1) * (1 - u01((el - p.dur + 1.5 - 0.16 * i) / 0.7)), H = (p.big ? 30 : 24) * (0.84 + 0.08 * i), gl = 0.7 + 0.3 * sin(t * 4 - i * 0.9); if (e <= 0 || !(a > 0)) continue; G.soft(g, x + ca * d, y + sa * d, 30, '#1c1002', 0.5 * a, 0.5); g.save(); g.translate(x + ca * d, y + sa * d); g.scale(1, 0.56); g.rotate(Math.atan2(sa / 0.56, ca)); g.lineJoin = 'round'; function cr(m, c, al) { g.globalAlpha = a * al; g.fillStyle = c; g.beginPath(); g.moveTo(-14 - m, -H - m); g.quadraticCurveTo(13 + m, -H * 0.5, 13 + m, 0); g.quadraticCurveTo(13 + m, H * 0.5, -14 - m, H + m); g.quadraticCurveTo(3 - m, H * 0.4, 3 - m, 0); g.quadraticCurveTo(3 - m, -H * 0.4, -14 - m, -H - m); g.fill(); } cr(3.4, '#1c1002', 0.85); cr(1, '#c87a10', 1); cr(-1.4, '#ffd24a', gl); cr(-3.2, '#fff8d8', gl); g.restore(); G.glow(g, x + ca * (d + 8), y + sa * (d + 8), 26, '#ffb02a', a * 0.6 * gl, 0.6); } if (!w4low(V)) for (i = 0; i < 3; i++) G.embers(g, x + ca * LL * (i + 0.6) / 3, y + sa * LL * (i + 0.6) / 3, 44, 78, t, i + 4, '#ffd86a', 7, 1 - u01((f - 0.6) / 0.4)); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('wonder', big)], B = S.beats, Z = B[B.length - 1], pre = Math.min(0.2, B[0] * 0.6);
  K.reg('wonder', big, { motion: big ? '팔찌를 네 번 부딪쳐 금빛 물결로 휩쓸기' : '팔찌를 부딪치고 올가미로 휘감기',
    cast: function (c) { start(c, '#ffd23a', 'rise');
      c.wwAll = [c.fx('c4ww_cuffs', { x: c.ux, y: c.uy, a: c.ang, big: big, at: big ? B : [pre], dur: big ? Z + 0.5 : pre + 0.5 })];
      if (!big) c.at(pre, function (c2) { if (c.wwOff) return; c2.sfx('shieldSlam'); if (!c.calm) c2.shake(0.14); K.G.buzz(c, 18); }); else K.G.buzz(c, 12); },
    beat: function (c, i, L) { var pts = w4pts(c, 6), k; c.wwAll = c.wwAll || []; c.fx('c4ww_hit', { x: c.ux, y: c.uy, pts: pts, fin: L, dur: L ? 0.8 : 0.45 });
      if (big) c.wwAll.push(c.fx('c4ww_wave', { x: c.ux, y: c.uy, a: c.ang, len: S.len, n: i, fin: L, dur: L ? 0.62 : 0.4 }));
      else if (!i) { var mx = 0, my = 0, half = 8; pts.forEach(function (b) { mx += b[0]; my += b[1]; }); if (pts.length) { mx /= pts.length; my /= pts.length; pts.forEach(function (b) { half = Math.max(half, Math.abs((b[0] - mx) * c.dx + (b[1] - my) * c.dy)); }); } else { mx = c.cx * 16 + 8; my = c.cy * 16 + 8; half = 30; } for (k = 0; k < 2; k++) c.wwAll.push(c.fx('c4ww_lasso', { x: c.ux, y: c.uy, a: c.ang, at: [0, B[1] - B[0], B[2] - B[0]], mid: [mx, my + 2], half: half, back: !k, L: k, dur: B[2] - B[0] + 1.6 })); }
      if (L) { c.fx('c4ww_mark', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, dur: big ? 4.6 : 4 }); if (!big) c.fx('c4ww_wave', { x: c.ux, y: c.uy, a: c.ang, len: S.len, n: 2, fin: 1, dur: 0.6 }); }
      c.sfx(big || L ? 'shieldSlam' : 'hf_whip').shake(L ? 0.44 : 0.2).stop(L ? 0.08 : 0.03).light(c.cx, c.cy, 46, '#ffd24a', 0.8, L ? 0.8 : 0.25); K.G.buzz(c, L ? [80, 40, 150] : 24);
      if (L) { c.boom('quakeHit').flash('#fff4c0', 0.06); c.who(true, function (x, y) { c.ring(x, y + 0.2, 14, '#ffd23a', { dur: 0.5, w: 2 }); }, 6); } },
    cancel: function (c) { c.wwOff = true; (c.wwAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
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
// 둘째 마당 다시 그리기 (멈춘 세상 · 지그재그 번개 · 되짚는 번개는 그대로 두고, 끝 박자와 여운을 이 영웅의 것으로). 붓은 K.G
//   색이 돌아오는 순간: 달린 길이 땅에 그을린 자국으로 남고 (fl_scorch, 몸들 밑), 맞은 적마다 하늘에서 번개가 한 줄씩 내리친다 (fl_after).
//   그 뒤로는 그을린 자국 위를 작은 불꽃이 튀어 다니다 식는다. 흰 덩어리 타격(G.hit)은 쓰지 않는다
kind('fl_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, P = p.pts, low = V.calmN || V.lite || V.fxK < 1, cool = u01((el - 0.3) / (p.dur - 0.3)), a = 1 - cool * cool, i, k;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < P.length - 1; i++) { var A = P[i], B = P[i + 1], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, Q = [[A[0], A[1] + 6]]; for (k = 1; k < 5; k++) Q.push([A[0] + dx * k / 5 + nx * (k % 2 ? 4 : -4), A[1] + 6 + dy * k / 5 + ny * (k % 2 ? 4 : -4) * 0.5]); Q.push([B[0], B[1] + 6]);
    [['#1c140a', 4.6, 0.55], ['#0c0804', 2, 0.8]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.beginPath(); Q.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); });      // 달린 길의 그을음
    if (cool < 0.5) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = p.C[1]; g.lineWidth = 1.2; g.globalAlpha = (1 - cool / 0.5) * 0.8; g.beginPath(); Q.forEach(function (q, j) { g[j ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); g.globalCompositeOperation = 'source-over'; }      // 아직 달아오른 속
    if (!low && cool < 0.85) { var sq = (time * 1.7 + i * 0.37) % 1, sx = A[0] + dx * sq, sy = A[1] + 6 + dy * sq; G.bolt(g, sx - 5, sy - 1, sx + 5, sy - 5 - 4 * hs(i, Math.floor(time * 12)), p.C[2], (1 - cool / 0.85) * 0.9, i * 5 + Math.floor(time * 14), { jit: 3, w: 1, fork: 0 }); } }      // 자국 위를 튀어 다니는 작은 불꽃
  g.restore();
  for (i = 1; i < P.length - 1; i++) { G.soft(g, P[i][0], P[i][1] + 5, 13, '#14100a', a * 0.55, 0.5); if (!low) G.crack(g, P[i][0], P[i][1] + 1, 12, i + 3, a * 0.8, cool < 0.6 ? p.C[1] : null); }
} });
kind('fl_after', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, P = p.pts, low = V.calmN || V.lite || V.fxK < 1, a = 1 - u01((el - 0.15) / 0.5), cool = u01((el - 0.3) / (p.dur - 0.3)), i, h;
  if (a > 0 && !V.calmN) for (i = 0; i < P.length - 1; i++) G.bolt(g, P[i][0], P[i][1] - 4, P[i + 1][0], P[i + 1][1] - 4, p.C[1], a * 0.6, i * 3 + Math.floor(el * 24), { jit: 6, w: 1.3, fork: 0 });
  for (i = 1; i < P.length - 1; i++) { var d = el - (i - 1) * 0.045, s = u01(d / 0.3); if (d <= 0 || s >= 1) continue;      // 적마다 하늘에서 한 줄씩 내리치는 번개
    if (!V.calmN) { G.bolt(g, P[i][0] + (hs(i, 3) - 0.5) * 26, P[i][1] - 150, P[i][0], P[i][1] - 2, p.C[0], (1 - s) * 0.35, i * 7 + Math.floor(el * 30), { jit: 9, w: 3.4, fork: 0 }); G.bolt(g, P[i][0] + (hs(i, 3) - 0.5) * 26, P[i][1] - 150, P[i][0], P[i][1] - 2, p.C[1], (1 - s * s) * 0.9, i * 7 + Math.floor(el * 30), { jit: 9, w: 1.8, fork: low ? 0 : 1 }); }
    G.ring(g, P[i][0], P[i][1] + 5, 4 + 15 * out(s), p.C[1], (1 - s) * 0.9, { w: 2.4 * (1 - s) + 0.6, sq: 0.5 }); if (!low) G.sparks(g, P[i][0], P[i][1] - 5, s, i + 8, p.C[2], { n: 6, r: 22, up: 0.6 }); }
  h = u01(el / 0.5); if (h < 1) G.ring(g, x, y + 5, 10 + 60 * out(h), p.C[1], (1 - h) * 0.7, { w: 2.4 * (1 - h) + 0.6, sq: 0.5 });      // 색이 돌아오는 물결
  if (!low && cool < 0.8) for (i = 1; i < P.length - 1; i++) G.embers(g, P[i][0], P[i][1] + 2, 16, 22, time, i, p.C[1], 3, (1 - cool / 0.8) * 0.9);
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
      if (!i) { c.sfx('wind'); c.ring(c.ux, c.uy + 0.2, 46, C[1], { dur: 0.5, w: 2 }); K.G.buzz(c, 18); return; }
      if (L && pts.length) { c.fl.push(c.fx('fl_scorch', { x: c.ux, y: c.uy, pts: [home].concat(pts, [home]), C: C, dur: 2.6 }), c.fx('fl_after', { x: c.ux, y: c.uy, pts: [home].concat(pts, [home]), C: C, dur: 2 })); c.boom('quakeHit').flash(C[1], 0.05).stop(0.07); }
      K.G.buzz(c, L ? [80, 40, 150] : 26);
      c.sfx('thunder').shake(L ? (big ? 0.4 : 0.32) : 0.14); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, big ? ['#7ad0ff', '#ffffff'] : ['#ffe03a', '#ffffff'], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.35 }); }, 6); } });
});

// ───────── 슈퍼맨 · 하늘의 실루엣에서 내리꽂는 두 줄기 붉은 빛 ─────────
// 8.9.30 다시 그림 (붓은 K.G). 차례: 하늘 높이 뜬 망토의 그림자와 땅의 붉은 점 (범위) → 두 눈이 달아오른다 → 두 줄기 빛이 내리꽂혀 땅을 녹인다 → 끓는 땅과 잔불이 천천히 식는다.
//   각성은 등 뒤에 해를 지고 빛을 모으고, 녹은 땅이 십자로 갈라져 불길이 화면 위 끝까지 솟는다. 숫자와 박자는 그대로다
var SU = { r: '#ff3a2a', o: '#ff8a2a', y: '#ffe27a', w: '#fff6e8', bl: '#1a2a8a', bl2: '#3c56d0', cp: '#d02020', cpd: '#7a0e14', cpl: '#ff6a50', dk: '#10122a', sun: '#ffd86a', fire: ['#ff3a1c', '#ff8a2a', '#ffe27a'] };
function suG() { return K.G; }
// 하늘에 뜬 사람의 그림자 (머리가 0,-9). 얼굴도 가슴의 무늬도 없다: 푸른 몸, 붉은 망토와 장화뿐
function suMan(g, time, calm, lit) {
  var w = calm ? 0 : sin(time * 5), w2 = calm ? 0 : sin(time * 5 + 1.3);
  poly(g, [[-4.6, -4.6], [4.6, -4.6], [9 + w * 1.4, 8], [13 + w * 2.4, 21 + w2 * 2], [5 + w2 * 1.6, 24], [-3 + w * 1.2, 22 + w2 * 1.4], [-9 - w2, 17], [-6.4, 6]], SU.cpd);      // 망토: 어두운 면
  poly(g, [[-3.8, -4.2], [3.8, -4.2], [7.6 + w * 1.4, 8], [10.6 + w * 2.4, 19.6 + w2 * 2], [4.6 + w2 * 1.6, 21.6], [-2.4 + w * 1.2, 20 + w2 * 1.4], [-7 - w2, 15.6], [-5.2, 6]], SU.cp);
  poly(g, [[3.8, -4], [7.6 + w * 1.4, 8], [10.6 + w * 2.4, 19.6 + w2 * 2], [8.4 + w * 2, 19], [5.4 + w, 8], [2.4, -3.4]], SU.cpl);
  poly(g, [[-5.4, -5.4], [5.4, -5.4], [6.6, 0.4], [4.2, 9.4], [3.8, 19], [1, 19], [0, 11], [-1, 19], [-3.8, 19], [-4.2, 9.4], [-6.6, 0.4]], SU.dk);      // 몸의 테
  poly(g, [[-4.6, -4.8], [4.6, -4.8], [5.6, 0.2], [3.4, 9], [3, 18.2], [1.4, 18.2], [0.4, 9.6], [-0.4, 9.6], [-1.4, 18.2], [-3, 18.2], [-3.4, 9], [-5.6, 0.2]], SU.bl);
  poly(g, [[0.6, -4.8], [4.6, -4.8], [5.6, 0.2], [3.4, 9], [3, 18.2], [2.2, 18.2], [2.4, 9], [3.6, 0.4]], SU.bl2);
  poly(g, [[-3.2, 15], [-1.2, 15], [-1.2, 20.6], [-3.6, 20.6]], SU.cp); poly(g, [[1.2, 15], [3.2, 15], [3.6, 20.6], [1.2, 20.6]], SU.cp); poly(g, [[-3.4, 7.6], [3.4, 7.6], [3.2, 9.2], [-3.2, 9.2]], SU.sun);
  poly(g, [[-5.6, -4.6], [-7.8, 0.6], [-6.2, 6.4], [-4.4, 5.8], [-5.4, 0.8], [-4, -3.4]], SU.bl); poly(g, [[5.6, -4.6], [7.8, 0.6], [6.2, 6.4], [4.4, 5.8], [5.4, 0.8], [4, -3.4]], SU.bl2);      // 허리에 얹은 두 팔
  ob(g, 0, -8.6, 4, 4.3, SU.dk); ob(g, 0, -8.8, 3.3, 3.6, '#2a2c44'); ob(g, 1, -9.8, 1.8, 1.6, lit ? '#5a4a58' : '#3a3c5a');
}
// 하늘의 사람: 떠오르고, (각성) 등 뒤에 해가 뜨고, 두 눈이 달아오른다
kind('su_sky', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var el = f * p.dur, big = p.big, t = G.t(V, time), up = G.out(el / 0.3), a = Math.min(1, el * 8) * (1 - u01((el - p.dur + 0.4) / 0.4)), hx = x, hy = Math.max(V.cam.y + 30, y - 8 - p.hgt * up) + (V.calmN ? 0 : sin(time * 2.4) * 1.5), ch = u01((el - 0.08) / (p.go - 0.08)), on = el >= p.go && el < p.go + p.hold ? 1 : 0, i;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  if (up < 1) G.streak(g, x, y - 8, hx, hy + 14, 3, SU.cp, (1 - up) * 0.8);      // 솟구친 자취
  if (big) {      // 등 뒤의 해: 빛살이 모여든다
    var sun = G.io(u01(el / 0.5)) * (1 - 0.5 * u01((el - p.go - p.hold) / 0.6));
    G.glow(g, hx, hy, 58 * sun, SU.sun, 0.55); G.glow(g, hx, hy, 30 * sun, SU.w, 0.7); G.ring(g, hx, hy, 24 * sun, SU.sun, 0.5 * sun, { w: 1.2, sq: 1, core: false });
    if (!V.lite) { g.save(); g.translate(hx, hy); g.rotate(t * 0.25); G.lines(g, 0, 0, 20, 52 + 8 * sin(t * 3), 16, 7, SU.sun, 0.42 * sun); g.restore(); if (el < p.go) G.lines(g, hx, hy, 16 + 40 * (1 - ch), 30 + 60 * (1 - ch), 12, 3, SU.w, 0.5 * ch); }
  } else G.glow(g, hx, hy, 26, SU.o, 0.22 + 0.25 * ch);
  G.shadow(g, x, y + 4, 7 + 3 * (1 - up), 0.3);
  g.save(); g.translate(hx, hy); g.scale(big ? 1.12 : 1, big ? 1.12 : 1); suMan(g, time, V.calmN, big); g.restore();
  var ey = hy - 9.4 * (big ? 1.12 : 1), k = on ? 1 : ch;
  for (i = -1; i <= 1; i += 2) { G.glow(g, hx + i * 1.5, ey, 2 + 4.5 * k + (on ? 2 : 0), SU.r, 0.5 + 0.5 * k); G.glow(g, hx + i * 1.5, ey, 0.9 + 1.6 * k, SU.w, k); }
  if (ch > 0.75 && el < p.go) G.flare(g, hx, ey, 6 + 26 * (ch - 0.75), SU.w, (ch - 0.75) / 0.25, 0.2);
  if (el < p.go && !V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = SU.r; g.lineWidth = 0.7; g.globalAlpha *= 0.25 + 0.45 * ch; g.setLineDash([3, 4]); g.lineDashOffset = -t * 40; g.beginPath(); for (i = -1; i <= 1; i += 2) { g.moveTo(hx + i * 1.5, ey); g.lineTo(p.qx * 16 + 8 + i * 2.5, p.qy * 16 + 10); } g.stroke(); g.restore(); }      // 겨누는 가는 줄
  g.restore();
} });
// 겨눈 자리: 붉은 점과 조여 드는 고리, 범위의 테. 달아오를수록 땅이 붉어진다
kind('su_aim', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var el = f * p.dur, ch = u01(el / p.go), a = Math.min(1, el * 9) * (1 - u01((el - p.go) / 0.15)), t = G.t(V, time), R = p.r, i;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a; y += 2;
  G.soft(g, x, y, R * 1.2, '#1a0604', 0.4 * ch); G.glow(g, x, y, R * (0.5 + 0.5 * ch), SU.r, (0.2 + 0.35 * ch) * (0.8 + 0.2 * sin(t * 20)));
  G.ring(g, x, y, R * G.out(el / 0.3), SU.r, 0.55, { w: 1.1, sq: 1, core: false });
  G.ring(g, x, y, 5 + R * 0.9 * (1 - ch), SU.o, 0.5 + 0.4 * ch, { w: 1.2 + ch, sq: 1 });
  if (!V.lite) G.ring(g, x, y, 4 + R * (1 - (el * 3.2) % 1), SU.r, 0.3 * ((el * 3.2) % 1), { w: 0.9, sq: 1, core: false });
  g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = SU.y; g.lineWidth = 1; g.globalAlpha *= 0.8; g.beginPath(); for (i = 0; i < 4; i++) { var an = i * PI / 2 + PI / 4, r0 = 7 + R * 0.5 * (1 - ch), r1 = r0 + 5; g.moveTo(x + cos(an) * r0, y + sin(an) * r0); g.lineTo(x + cos(an) * r1, y + sin(an) * r1); } g.stroke(); g.restore();
  G.orb(g, x, y, 1.6 + 2.4 * ch, SU.r, 0.9);
  if (!V.lite) G.embers(g, x, y + R * 0.4, R * 1.5, 26, t * 1.6, 5, SU.o, 6, ch);
  g.restore();
} });
// 두 줄기 빛: 하늘의 두 눈에서 겨눈 자리까지. 떨리며 내리꽂히고, 닿은 자리가 끓는다
kind('su_ray', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var el = f * p.dur, t = G.t(V, time), on = el < 0.05 ? el / 0.05 : 1 - u01((el - p.hold) / (p.dur - p.hold)), w = p.w * on * (1 + 0.1 * sin(t * 55)), sx = p.sx, sy = Math.max(V.cam.y + 30, p.sy - 8 - p.hgt) - 9.4 * (p.big ? 1.12 : 1), tx = x, ty = y + 2, i, jx = V.calmN ? 0 : sin(t * 37) * 1.2, jy = V.calmN ? 0 : cos(t * 29) * 0.8;
  if (!(on > 0)) return;
  for (i = -1; i <= 1; i += 2) { G.beam(g, sx + i * 1.5, sy, tx + i * (p.big ? 2 : 3.4) + jx, ty + jy, w, SU.r, on, t + i); }
  if (p.big) G.beam(g, sx, sy + 2, tx + jx, ty + jy, w * 1.5, SU.o, on * 0.7, t + 3);
  if (el < 0.16) G.flare(g, sx, sy, 10 + 26 * el / 0.16, SU.w, 1 - el / 0.16, 0.3);
  G.glow(g, tx, ty - 2, (p.big ? 24 : 17) + 4 * sin(t * 40), SU.y, 0.85 * on); G.glow(g, tx, ty - 2, (p.big ? 12 : 9), SU.w, on); G.pool(g, tx, ty, p.r * (0.5 + 0.5 * u01(el / 0.3)), SU.r, 0.7 * on);
  if (!V.lite) { G.sparks(g, tx, ty - 3, (el * 4) % 1, 3 + Math.floor(el * 4), SU.y, { n: p.big ? 12 : 8, r: p.big ? 34 : 26, up: 1.1, len: 7 }); G.embers(g, tx, ty, 24, p.big ? 90 : 60, t * 3, 9, SU.o, p.big ? 10 : 6, on);
    if (!V.calmN) for (i = 0; i < 3; i++) { var q = (el * 5 + i / 3) % 1; G.glow(g, sx + (tx - sx) * q, sy + (ty - sy) * q, w * 2.4, SU.w, 0.6 * on); } }      // 줄기를 타고 내리는 빛 알
} });
// 닿는 순간의 터짐
kind('su_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var R = p.r, a = 1 - f, k = G.out(f);
  if (f < 0.3) G.glow(g, x, y - 2, R * (0.45 + f * 1.2), SU.w, (0.3 - f) / 0.3 * 0.75);
  G.glow(g, x, y, R * (0.5 + 0.6 * k), SU.o, a * 0.6);
  G.ring(g, x, y + 2, R * (0.2 + 1.1 * k), SU.r, a * a, { w: 4.5 * a + 0.8 }); if (f > 0.1) G.ring(g, x, y + 2, R * (0.1 + 0.9 * G.out((f - 0.1) / 0.9)), SU.y, a * 0.8, { w: 2 });
  G.lines(g, x, y - 2, R * (0.3 + 0.4 * k), R * (0.7 + 0.7 * k), 10, 4, SU.y, a * (f < 0.5 ? 1 : 2 - f * 2) * 0.5, 0.7);
  if (!V.lite) { G.sparks(g, x, y - 4, f, 6, SU.y, { n: p.big ? 18 : 12, r: R * 1.3, up: 0.8, len: 8 }); G.debris(g, x, y + 2, f, 8, '#5a4638', { n: p.big ? 12 : 8, r: R * 1.1, h: p.big ? 30 : 22, s: 2.8 }); }
} });
// 맞은 이들 (한 조각이 모두 그린다)
kind('su_hits', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var P = p.pts, i, a = 1 - f, r = p.big ? 14 : 10;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 10; G.glow(g, px, py, r * (0.8 + f), SU.o, a * 0.7); G.ring(g, px, py + 8, r * (0.3 + G.out(f)), SU.r, a * a, { w: 1.6 }); if (f < 0.45) G.flare(g, px, py, r * (0.7 + f), SU.y, 1 - f / 0.45, 0.5 + i); if (!V.lite) { G.sparks(g, px, py, f, i + 3 + (p.sd || 0), SU.y, { n: 5, r: r * 1.8, up: 0.6, len: 5 }); G.fire(g, px, py + 12, 5, 12 * Math.sin(PI * f), G.t(V, time), i, a, SU.fire); } }
} });
// 녹은 땅: 검게 탄 자리와 끓는 금, 잔불, 천천히 걷히는 연기. cross 면 십자로 갈라진 골이 함께 식는다
kind('su_melt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var el = f * p.dur, R = p.r, a = Math.min(1, el * 10) * (1 - u01((el - p.dur + 1.2) / 1.2)), cool = u01((el - 0.3) / (p.dur - 1)), t = G.t(V, time), i, n = G.n(V, p.big ? 8 : 5), ct = p.ct != null ? u01((el - p.ct) / 0.25) : 0, L = p.cl || 0;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a; y += 2;
  var sh = g.createRadialGradient(x, y, 0, x, y, R * 1.2); sh.addColorStop(0, '#0c0506dc'); sh.addColorStop(0.55, '#0c0506b8'); sh.addColorStop(0.8, '#0c050660'); sh.addColorStop(1, '#0c050600'); g.fillStyle = sh; g.fillRect(x - R * 1.2, y - R * 1.2, R * 2.4, R * 2.4);
  if (ct > 0) { for (i = 0; i < 4; i++) { var c = cos(i * PI / 2), s = sin(i * PI / 2), j; for (j = 1; j <= 5; j++) G.soft(g, x + c * L * ct * j / 5, y + s * L * ct * j / 5, 13 - j, '#0c0506', 0.9, 0.9); }
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; for (i = 0; i < 2; i++) { g.strokeStyle = i ? SU.y : SU.r; g.lineWidth = i ? 1.6 : 6; g.globalAlpha = a * (i ? 0.9 : 0.6) * (1 - cool * 0.85); g.beginPath(); g.moveTo(x - L * ct, y); g.lineTo(x + L * ct, y); g.moveTo(x, y - L * ct); g.lineTo(x, y + L * ct); g.stroke(); } g.restore(); }
  G.crack(g, x, y - 4, R * (0.5 + 0.5 * G.out(el / 0.3)), 6, 0.95, SU.o);
  G.glow(g, x, y, R * 0.75, SU.r, 0.65 * (1 - cool) * (0.85 + 0.15 * sin(t * 7)), 0.85); G.glow(g, x, y, R * 0.32, SU.y, 0.7 * (1 - u01(cool * 2.2)), 0.85);      // 끓는 가운데
  for (i = 0; i < n; i++) { var an = hs(i, 31) * PI2, d = (ct > 0 && i % 2 ? L * (0.4 + 0.5 * hs(i, 32)) : R * (0.25 + 0.6 * hs(i, 32))), fx = x + (ct > 0 && i % 2 ? Math.round(cos(i * PI / 2)) * d : cos(an) * d), fy = y + 2 + (ct > 0 && i % 2 ? Math.round(sin(i * PI / 2)) * d : sin(an) * d * 0.8), life = 1 - u01((el - p.dur * (0.35 + 0.4 * hs(i, 33))) / (p.dur * 0.25));
    if (life > 0 && el > (p.ct || 0) * (i % 2)) G.fire(g, fx, fy, 5 + 3 * hs(i, 34), (9 + 8 * hs(i, 35)) * life * Math.min(1, el * 5), t, i, 0.9 * life, SU.fire); }
  if (!V.lite) { G.embers(g, x, y + R * 0.5, R * 1.8, R * 1.7, t * 0.8, 37, SU.o, p.big ? 11 : 7, 0.85 * (1 - cool * 0.7)); for (i = 0; i < 3; i++) { var sq = (el / p.dur * 1.25 + i * 0.22) % 1; G.soft(g, x + (hs(i, 41) - 0.5) * R * 1.2 + sin(t * 0.7 + i) * 3, y - 8 - sq * 44, 8 + 13 * sq, '#3a3238', 0.34 * sin(PI * sq), 0.9); } }
  g.restore();
} });
// 십자로 갈라지는 불길: 가운데의 큰 기둥은 화면 위 끝을 넘고, 네 갈래로 불기둥이 차례로 솟아 달려 나간다 (기둥은 한 번 구워 둔다)
function suPyre(G) { if (SU.spr) return SU.spr; var cv = document.createElement('canvas'); cv.width = 96; cv.height = 512; var q = cv.getContext('2d'); q.scale(2, 2); G.pillar(q, 24, 250, 19, 240, SU.r, 0.6); G.pillar(q, 24, 250, 12, 246, SU.o, 1); G.pillar(q, 24, 250, 13, 116, SU.y, 0.85); return (SU.spr = cv); }
kind('su_cross', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = suG(); if (!G) return; var el = f * p.dur, t = G.t(V, time), wane = u01((el - p.hold) / (p.dur - p.hold)), spr = suPyre(G), top = V.cam.y - 30, i, j, A, L = p.cl, n = V.lite ? 3 : 5; y += 4;
  g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; A = g.globalAlpha;
  var k0 = V.calmN ? u01(el / 0.14) : G.back(el / 0.14), H0 = Math.max(130, y - top) * k0 * (1 - 0.82 * wane * wane), w0 = (1.7 - 0.6 * wane) * (1 + 0.06 * sin(t * 17));
  g.globalAlpha = A * (1 - wane * wane); g.drawImage(spr, x - 24 * w0, y - H0 * 1.016, 48 * w0, H0 * 1.04); g.globalAlpha = A * 0.5 * (1 - wane); g.drawImage(spr, x - 42 * w0, y - H0 * 0.66, 84 * w0, H0 * 0.68);
  for (i = 0; i < 4; i++) for (j = 1; j <= n; j++) {      // 네 갈래의 불기둥: 멀수록 늦게, 낮게
    var tt = el - 0.05 - j * 0.045; if (tt < 0) continue; var q = j / n, px = x + cos(i * PI / 2) * L * q, py = y + sin(i * PI / 2) * L * q, k = V.calmN ? u01(tt / 0.16) : G.back(tt / 0.16), H = (74 - 34 * q) * k * (1 - 0.85 * Math.min(1, wane * (1.1 + 0.3 * q))) * (0.94 + 0.06 * sin(t * 23 + i + j)), ws = 0.9 - 0.25 * q;
    g.globalAlpha = A * 0.8 * (1 - wane); g.drawImage(spr, px - 24 * ws, py - H * 1.016, 48 * ws, H * 1.04); }
  g.restore();
  G.glow(g, x, y - 4, 26 + 6 * sin(t * 30), SU.w, 0.7 * (1 - wane));
  var rq = u01(el / 0.5); G.ring(g, x, y, L * (0.2 + 1.1 * G.out(rq)), SU.o, (1 - rq) * (1 - rq), { w: 5 * (1 - rq) + 1, sq: 1 });
  if (!V.lite) { G.sparks(g, x, y - 8, (el * 2.6) % 1, 5 + Math.floor(el * 2.6), SU.y, { n: 12, r: L * 0.9, up: 1.4, grav: -8, len: 8 }); G.embers(g, x, y + 6, L * 2, 150, t * 3, 43, SU.o, 16, 1 - wane); }
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('superman', big)], T0 = (S.fall && S.fall.delay || 0) + S.beats[0], GAP = big ? S.beats[1] - S.beats[0] : 0, HGT = big ? 100 : 84;
  K.reg('superman', big, { motion: big ? '높이 올라 빛을 모아 십자로 태우기' : '하늘에서 눈빛을 내리쏘기',
    cast: function (c) { var G = suG(); start(c, SU.r, 'rise'); c.dim(T0 + GAP + 1.2).sfx('charge'); c.at(0.04, function (c2) { c2.sfx('swoosh'); });
      c.fx('su_aim', { x: c.cx, y: c.cy, r: 40, go: T0, dur: T0 + 0.15 });
      c.fx('su_sky', { x: c.ux, y: c.uy, qx: c.cx, qy: c.cy, hgt: HGT, big: big, go: T0, hold: big ? GAP + 0.75 : 0.55, dur: T0 + (big ? GAP + 1.5 : 1.2) });
      c.light(c.cx, c.cy, 30, SU.r, 0.4, T0); if (G) G.buzz(c, big ? [14, 90, 14, 90, 14, 90, 18] : [14, 90, 18]); },
    beat: function (c, i, L) { var G = suG(), P = []; c.hits(function (hx, hy) { P.push([hx - c.cx, hy - c.cy]); }, 12);
      if (i === 0) {
        c.fx('su_ray', { x: c.cx, y: c.cy, sx: c.ux * 16 + 8, sy: c.uy * 16 + 8, hgt: HGT, big: big, w: big ? 3.4 : 2.6, r: 40, hold: big ? GAP + 0.7 : 0.5, dur: big ? GAP + 1 : 0.75 });
        c.fx('su_melt', { x: c.cx, y: c.cy, r: big ? 38 : 34, big: big, ct: big ? GAP : null, cl: 54, dur: big ? 4.2 : 3.2 });
        c.fx('su_blast', { x: c.cx, y: c.cy, r: big ? 44 : 40, big: big, dur: 0.6 }); if (P.length) c.fx('su_hits', { x: c.cx, y: c.cy, pts: P, big: !big, dur: 0.45 });
        c.boom('hf_laser').boom('fireRoar').shake(big ? 0.3 : 0.34).stop(0.06).flash(SU.w, 0.08).wash(SU.r, 0.07, 0.6).light(c.cx, c.cy, 44, SU.o, 0.8, 0.5);
        [0.12, 0.24, 0.36].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.2 - 0.04 * j); }); }); if (G) G.buzz(c, big ? [60, 30, 60, 30, 60, 30, 60] : [70, 40, 120, 40, 70]);
        if (!c.lite) c.spray(c.cx, c.cy, [SU.y, SU.o, SU.r], 14, -PI / 2, 1.3, { spd: 70, grav: 150, life: 0.6, size: 1.5 }); return; }
      c.fx('su_cross', { x: c.cx, y: c.cy, cl: 54, hold: 0.7, dur: 1.3 });      // 각성의 끝내기: 큰 조각부터
      if (P.length) c.fx('su_hits', { x: c.cx, y: c.cy, pts: P, big: 1, sd: 7, dur: 0.5 });
      c.boom('fireRoar').boom('quakeHit').sfx('slam').shake(0.48).stop(0.09).flash(SU.w, 0.1).wash(SU.o, 0.1, 0.8).light(c.cx, c.cy, 44, SU.y, 0.85, 0.7);
      [0.2, 0.4, 0.6].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.3 - 0.07 * j); }); }); if (G) G.buzz(c, [80, 40, 150, 40, 110, 50, 80, 60, 60]);
      if (!c.lite) c.spray(c.cx, c.cy, [SU.y, SU.o, SU.w], 20, -PI / 2, 1.5, { spd: 84, grav: 150, life: 0.7, size: 1.5 }); } });
});

// ───────── 로빈 · 만화책처럼 터지는 긴 봉 ─────────
//   긴 봉이 커다란 바람개비가 되어 둘레를 휩쓸고 (c4rb_spin) 맞을 때마다 만화책의 소리 글자가 큼직하게 터진다 (sk2_rbpow: 퍽 · 팍 · 쾅) → 끝 박자에 통나무만큼 커진 봉이 줄 전체를 내려찍는다 (c4rb_smash)
//   → 터진 소리 글자들이 종이 조각이 되어 흔들흔들 떨어져 땅에 붙어 있다 (이 영웅만의 여운)
function rbStaff2() { return K.F4.bake('rb_staff2', 200, 18, 4, function (q) { var F = K.F4, i; q.fillStyle = '#1c1206'; q.fillRect(1, 2, 198, 14); q.fillStyle = F.lg(q, 0, 3, 0, 15, [0, '#f0cc8a', 0.35, '#b07c3c', 1, '#5a3814']); q.fillRect(3, 4, 194, 10); q.strokeStyle = 'rgba(70,40,14,.55)'; q.lineWidth = 0.9; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(20 + i * 18, 7 + (i % 3) * 2); q.lineTo(34 + i * 18, 7.6 + (i % 3) * 2); q.stroke(); } [[1, 22], [177, 22], [88, 24]].forEach(function (b, k) { q.fillStyle = '#1c1206'; q.fillRect(b[0], 0, b[1], 18); q.fillStyle = k === 2 ? F.lg(q, 0, 1, 0, 17, [0, '#ff6a5a', 0.5, '#c81e1e', 1, '#6a0c0c']) : F.lg(q, 0, 1, 0, 17, [0, '#fff8c8', 0.35, '#ffd83a', 1, '#a86a08']); q.fillRect(b[0] + 1.4, 1.4, b[1] - 2.8, 15.2); q.fillStyle = k === 2 ? '#3a0606' : '#8a5408'; q.fillRect(b[0] + 5, 1.4, 1.6, 15.2); q.fillRect(b[0] + b[1] - 7, 1.4, 1.6, 15.2); }); }); }
var RBW = ['퍽!', '팍!', '탁!', '쾅!'];
function rbBurst(k, big) { return K.F4.bake('rb_burst' + k + (big ? 'b' : ''), 96, 78, big ? 5 : 3, function (q) { var i, n = 13, C = [['#ffe03a', '#ff7a1a', '#d81a1a'], ['#7ae0ff', '#2a8ae8', '#ffe03a'], ['#a8f07a', '#3aa84a', '#ffffff'], ['#ffe03a', '#e8201a', '#ffffff']][k]; function st(r, c) { q.fillStyle = c; q.beginPath(); for (i = 0; i < n * 2; i++) { var z = i * PI / n + 0.1, l = i % 2 ? 0.66 : 0.9 + 0.14 * hs(i, k + 3); q.lineTo(48 + cos(z) * 44 * l * r, 39 + sin(z) * 35 * l * r); } q.closePath(); q.fill(); } st(1.08, '#14101a'); st(1, '#ffffff'); st(0.93, C[1]); q.save(); q.beginPath(); for (i = 0; i < n * 2; i++) { var z2 = i * PI / n + 0.1, l2 = i % 2 ? 0.66 : 0.9 + 0.14 * hs(i, k + 3); q.lineTo(48 + cos(z2) * 44 * l2 * 0.93, 39 + sin(z2) * 35 * l2 * 0.93); } q.clip(); q.fillStyle = 'rgba(255,255,255,.4)'; for (var yy = 0; yy < 20; yy++) for (var xx = 0; xx < 24; xx++) { var d = Math.hypot(xx * 4 + (yy % 2) * 2 - 48, yy * 4 - 39) / 48, r2 = 1.7 * (1 - d); if (r2 > 0.2) { q.beginPath(); q.arc(xx * 4 + (yy % 2) * 2, yy * 4, r2, 0, PI2); q.fill(); } } q.restore(); st(0.66, C[0]); q.save(); q.translate(48, 40); q.rotate(-0.13); q.font = '700 32px "TB Body B", sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.lineJoin = 'round'; q.strokeStyle = '#14101a'; q.lineWidth = 8; q.strokeText(RBW[k], 1, 1); q.lineWidth = 4; q.strokeStyle = '#ffffff'; if (k !== 3 && k !== 2) q.strokeText(RBW[k], 0, 0); q.fillStyle = C[2]; q.fillText(RBW[k], 0, 0); q.restore(); }); }
kind('sk2_rbpow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, G = K.G, pop = V.calmN ? 1 : el < 0.1 ? 0.3 + 1 * out(el / 0.1) : 1 + 0.3 * (1 - u01((el - 0.1) / 0.1)), fall = V.calmN ? (el > 0.5 ? 1 : 0) : u01((el - 0.42) / 0.75), a = 1 - u01((el - p.dur + 0.5) / 0.5), s = p.s, px = p.px + (V.calmN ? 0 : sin(fall * 9 + p.wd) * 13 * (1 - fall)) + p.ox * fall, py = p.py + (p.gy - p.py) * fall * fall; if (fall < 1 && el < 0.16) G.glow(g, px, py, 48 * s, '#ffffff', 0.8 * (1 - el / 0.16)); K.F4.put(g, rbBurst(p.wd, p.big), px, py, s * pop * (1 - 0.3 * fall), s * pop * (1 - 0.3 * fall) * (V.calmN ? 1 - 0.45 * fall : fall > 0 && fall < 1 ? 0.55 + 0.45 * Math.abs(cos(fall * 8)) : fall >= 1 ? 0.55 : 1), (p.r || 0) + (V.calmN ? 0 : fall < 1 ? 0.5 * sin(fall * 9 + p.wd) * fall : 0.2 * sin(p.wd * 3)), a); } });
kind('c4rb_spin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 바람개비처럼 도는 긴 봉과 세 빛깔 자취
  var G = K.G, F = K.F4, el = f * p.dur, R = p.R, k = u01(el / p.T), z = p.a + p.s * (k * p.spins * PI2), a = Math.min(1, el / 0.06) * (1 - u01((el - p.T) / 0.14)), i, j, tr = V.calmN ? 1.2 : 2.5; if (!(a > 0)) return; y += 1; G.soft(g, x, y + 7, R * 1.15, '#101808', 0.5 * a, 0.52); for (j = 0; j < 2; j++) ['#ffe03a', '#e82a1a', '#3ac84a'].forEach(function (C, m) { var r = R * (0.98 - m * 0.2), n = 16, A = [], Bb = []; for (i = 0; i <= n; i++) { var u = i / n, an = z + j * PI - p.s * u * tr, w = 6.5 * (1 - u); A.push([x + cos(an) * (r + w), y - 5 + sin(an) * (r + w) * 0.52]); Bb.unshift([x + cos(an) * (r - w), y - 5 + sin(an) * (r - w) * 0.52]); } g.save(); g.globalAlpha *= a * 0.92; F.path(g, A.concat(Bb)); g.fillStyle = C; g.fill(); g.restore(); }); G.ring(g, x, y + 5, R, '#fff6c0', a * 0.7, { w: 2.4, sq: 0.52 }); g.save(); g.translate(x, y - 7); g.scale(1, 0.52); g.rotate(z); F.put(g, rbStaff2(), 0, 0, R * 2 / 200, 0.95, 0, a); g.restore(); G.flare(g, x + cos(z) * R, y - 7 + sin(z) * R * 0.52, 15, '#fffbe0', a, 0); G.flare(g, x - cos(z) * R, y - 7 - sin(z) * R * 0.52, 15, '#fffbe0', a, 0); if (!V.calmN) for (i = 0; i < (w4low(V) ? 3 : 8); i++) { j = z + i * 0.8; G.puff(g, x + cos(j) * R * 1.05, y + 7 + sin(j) * R * 0.5, (el * 3 + i / 8) % 1, i + 2, '#e8e0c0', 0.5 * a, { n: 2, r: 9, s: 7, rise: 9 }); } } });
kind('c4rb_smash', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 통나무만큼 커진 봉이 줄 전체를 내려찍는다
  var G = K.G, F = K.F4, el = f * p.dur, T = p.hit, ca = cos(p.a), sa = sin(p.a), LL = p.len * 16 + 34, d = el - T, i, h; if (d < 0.5) { var q = V.calmN ? 1 : Math.pow(u01(el / T), 2.6), up = 1 - q, sz = (p.big ? 1.9 : 1.4), a = Math.min(1, el / 0.06) * (1 - u01((d - 0.26) / 0.24)), side = Math.abs(ca) > 0.4, an = side ? p.a - (ca < 0 ? -1 : 1) * 1.35 * up : p.a, x0 = x + ca * 4, y0 = y + (side ? 0 : -70 * up); for (i = V.calmN ? 0 : 4; i >= 0; i--) { var b = side ? an - (ca < 0 ? -1 : 1) * i * 0.13 * (d < 0 ? q : 0) : an; if (i && d > 0) continue; g.save(); g.translate(x0, y0 - (d > 0 ? 5 * sin(PI * u01(d / 0.1)) : 0)); g.rotate(b); F.put(g, rbStaff2(), LL / 2, 0, LL / 200, sz, 0, a * (i ? 0.18 : 1)); g.restore(); } } if (d < 0) return; h = u01(d / 0.55); for (i = 0; i <= 5; i++) { var px = x + ca * LL * i / 5, py = y + 6 + sa * LL * i / 5; if (!V.calmN && h < 1) { G.dust(g, px, py, h, i * 3 + 1, 0.8 * (1 - h), 1); } if (h < 1) G.ring(g, px, py, 7 + 30 * out(h), '#ffe89a', (1 - h) * 0.8, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); } if (d < 0.1) for (i = 0; i <= 3; i++) G.glow(g, x + ca * LL * i / 3, y + sa * LL * i / 3, 46, '#fff8d0', 1 - d / 0.1); if (!V.calmN) for (i = 0; i < (w4low(V) ? 6 : 20); i++) { var u = hs(i, 3), s = -1 + 2 * (i % 2), r = 30 * out(h) * (0.5 + hs(i, 5)), qx = x + ca * LL * u - sa * s * r, qy = y + 5 + sa * LL * u + ca * s * r * 0.5 - 76 * h * (1 - h) * 2 * hs(i, 7); if (h < 1) { g.save(); g.translate(qx, qy); g.rotate(h * 9 + i); g.globalAlpha *= 1 - h * h; poly(g, [[-5, -3.6], [4, -5], [6, 2], [-3, 5]], '#1c140c'); poly(g, [[-3.6, -2.6], [3, -3.6], [4.4, 1.4], [-2.2, 3.6]], i % 3 ? '#a88860' : '#d8c098'); g.restore(); } } } });
kind('c4rb_rift', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.05, (p.dur - el) / 0.7), ca = cos(p.a), sa = sin(p.a), LL = p.len * 16 + 24, c = F.bake('rb_rift', 160, 44, 3, function (q) { var A = [], B = [], j; for (j = 0; j <= 20; j++) { var u = j / 20, w = (4 + 7 * (j % 2 ? 1 : 0.35)) * Math.pow(sin(PI * Math.min(1, u * 0.92 + 0.06)), 0.5); A.push([2 + u * 156, 22 - w * (0.7 + 0.6 * hs(j, 3))]); B.unshift([2 + u * 156, 22 + w * (0.7 + 0.6 * hs(j, 5))]); } F.path(q, A.concat(B)); q.lineJoin = 'miter'; q.lineWidth = 8; q.strokeStyle = '#8a7048'; q.stroke(); q.lineWidth = 3; q.strokeStyle = '#d8c090'; q.stroke(); q.fillStyle = F.lg(q, 0, 10, 0, 34, [0, '#0c0804', 0.6, '#2a1c10', 1, '#5a4024']); q.fill(); for (j = 2; j < 19; j += 3) { q.strokeStyle = '#2a1c10'; q.lineWidth = 2; q.beginPath(); q.moveTo(A[j][0], A[j][1]); q.lineTo(A[j][0] + 4, A[j][1] - 8); q.lineTo(A[j][0] + 2, A[j][1] - 12); q.stroke(); } }); if (!(a > 0)) return; g.save(); g.translate(x, y + 7); g.rotate(p.a); g.scale(1, 0.62 + 0.38 * Math.abs(sa)); F.put(g, c, 8 + LL / 2, 0, LL / 160, p.big ? 1.1 : 0.85, 0, a); g.restore(); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('robin', big)], B = S.beats, e = B[B.length - 1], T = B[B.length - 2], lead = Math.min(0.3, e - T - 0.04);
  K.reg('robin', big, { motion: big ? '긴 봉을 바람개비로 돌리고 통째로 내려찍기' : '봉을 바람개비로 돌리고 내려찍기',
    cast: function (c) { start(c, '#ffe03a', 'back'); c.sfx('hf_whip'); K.G.buzz(c, 12); var s = c.dx < -0.01 ? -1 : 1;
      c.rbAll = [c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '이럴 수가!' : '간다!', s: s, c: ['#1a3a10', '#fffbe0', '#a81a1a'], dur: 0.7 }), c.fx('c4rb_spin', { x: c.ux, y: c.uy, spins: big ? 3 : 2, R: big ? 58 : 40, s: s, a: c.ang, T: T + 0.1, dur: T + 0.26 })];
      c.at(e - lead, function (c2) { if (c.rbX) return; c.rbAll.push(c2.fx('c4rb_smash', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, hit: lead, dur: lead + 0.7 })); c2.sfx('wind'); }); },
    beat: function (c, i, L) { var P = w4pts(c, 8), n = P.length, A = L ? [P[Math.floor(n / 2)] || [c.cx * 16 + 8, c.cy * 16 + 8]] : n ? [P[i % n]] : []; c.rbAll = c.rbAll || [];
      A.forEach(function (b, k) { c.fx('sk2_rbpow', { x: c.cx, y: c.cy, wd: L ? 3 : i % 3, big: L, px: b[0] + (L ? 0 : (i % 2 ? 15 : -7)), py: b[1] - (L ? 40 : 27), gy: b[1] + (L ? 27 : 20 + 6 * (i % 2)), ox: L ? 12 : (i % 2 ? 34 : -22), s: L ? (big ? 1.5 : 1.25) : 0.78, r: (i % 2 ? 0.16 : -0.14), dur: L ? (big ? 4.4 : 3.8) : e - B[i] + (big ? 3.8 : 3.2) }); });
      P.forEach(function (b, k) { if (k < 5) c.fx('c4rb_star', { x: 0, y: 0, b: b, wd: k, fin: L, dur: L ? 0.6 : 0.36 }); }); if (L) c.fx('c4rb_rift', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, dur: big ? 4.4 : 3.8 });
      c.sfx(L ? 'slam' : 'punch').shake(L ? 0.48 : 0.2).stop(L ? 0.09 : 0.035).light(c.cx, c.cy, 46, '#ffe03a', 0.7, L ? 0.5 : 0.2); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) { c.boom('quakeHit').flash('#fff0a0', 0.05); if (big) c.sfx('thunder'); } },
    cancel: function (c) { c.rbX = 1; (c.rbAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});
kind('c4rb_star', { L: 1, ink: true, draw: function (g, p, f, time, V) { var b = p.b, h = f, G = K.G, i; G.flare(g, b[0], b[1] - 7, (p.fin ? 34 : 24) * (1 - h), '#fff6c0', 1 - h, 0.4 + p.wd); G.ring(g, b[0], b[1] + 5, 5 + 22 * out(h), '#ffe03a', 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) for (i = 0; i < 5; i++) { var z = i * 1.257 + p.wd, r = 27 * out(h), s = 5 * (1 - h); g.save(); g.translate(b[0] + cos(z) * r, b[1] - 7 + sin(z) * r * 0.8); g.rotate(h * 6 + i); poly(g, [[0, -s], [s * 0.3, -s * 0.3], [s, 0], [s * 0.3, s * 0.3], [0, s], [-s * 0.3, s * 0.3], [-s, 0], [-s * 0.3, -s * 0.3]], ['#ffe03a', '#ff5a3a', '#ffffff'][i % 3]); g.restore(); } } });

// ───────── 캣우먼 · 땋은 검보라 채찍이 적마다 감기고, 깎인 보석이 끌려와 손에 모인다 (금빛 올가미와 갈리게 검보라) ─────────
//   둘째 마당 다시 그리기 (검수: 보석과 채찍이 옛 납작한 도형이었다). 붓은 K.G.
//   차례: 땋은 채찍이 넷에게 차례로 뻗어 끝에서 「딱」 하고 튄다 (cw_whip) → 맞은 자리에 세 줄 발톱 자국 (cw_claw) → 채찍이 걷히며 깎인 보석을 하나씩 물고 돌아온다
//   → 보석이 손 위에 모여 돈다 (기본은 몸에 스며들고, 각성은 둘레를 맴돈다) → 각성의 끝 박자는 채찍이 둘레를 크게 한 바퀴 돌며 엇갈린 발톱 자국을 남긴다
//   → 적에게서 쓰는 이 쪽으로 고양이 발자국이 차례로 찍혔다 사라진다 (이 영웅만의 여운)
function star4(g, x, y, r, c) { poly(g, [[x, y - r], [x + r * 0.3, y - r * 0.3], [x + r, y], [x + r * 0.3, y + r * 0.3], [x, y + r], [x - r * 0.3, y + r * 0.3], [x - r, y], [x - r * 0.3, y - r * 0.3]], c); }
function cwGem(g, x, y, s, k, a) { var C = k % 3 === 0 ? ['#6a2ab8', '#c07aff', '#f0d8ff'] : k % 3 === 1 ? ['#a8781a', '#ffd86a', '#fff6d0'] : ['#1a7a8a', '#6adcec', '#e0fbff']; if (!(a > 0)) return; g.save(); g.globalAlpha = a;      // 깎인 보석: 어두운 테, 몸, 밝은 면, 반짝임
  poly(g, [[x, y - s * 1.25], [x + s * 1.05, y - s * 0.35], [x + s * 0.7, y + s * 1.05], [x - s * 0.7, y + s * 1.05], [x - s * 1.05, y - s * 0.35]], '#14101e'); poly(g, [[x, y - s], [x + s * 0.82, y - s * 0.28], [x + s * 0.54, y + s * 0.82], [x - s * 0.54, y + s * 0.82], [x - s * 0.82, y - s * 0.28]], C[0]);
  poly(g, [[x, y - s], [x + s * 0.82, y - s * 0.28], [x, y + s * 0.1], [x - s * 0.82, y - s * 0.28]], C[1]); poly(g, [[x, y - s], [x - s * 0.82, y - s * 0.28], [x - s * 0.2, y - s * 0.2]], C[2]); g.restore(); }
function cwPaw(g, x, y, s, rot, a) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; ob(g, 0, 0, s * 1.1, s * 0.85, '#2a1a44'); ob(g, s * 1.5, -s * 0.9, s * 0.42, s * 0.36, '#2a1a44'); ob(g, s * 1.9, 0, s * 0.42, s * 0.36, '#2a1a44'); ob(g, s * 1.5, s * 0.9, s * 0.42, s * 0.36, '#2a1a44'); }); }      // 고양이 발자국 (발가락이 가는 쪽)
function cwRope(g, P, a, w) { var i; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; [['#0c0814', w + 2.2, 1, null], ['#5a2a9a', w, 1, null], ['#d0a8ff', w * 0.4, 0.9, [2.2, 2.6]]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * C[2]; g.setLineDash(C[3] || []); g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); }); g.restore(); }      // 땋은 채찍 한 줄
kind('cw_whip', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.25), n = p.pts.length, hx = x, hy = y - 8, i, t = V.calmN ? 0 : time, GA = 0.24 + 0.3 + (n - 1) * 0.07;
  p.pts.forEach(function (q, j) { var tx = q[0] * 16 + 8, ty = q[1] * 16 + 2, d = el - j * 0.07, s = out(u01(d / 0.13)), back = u01((d - 0.24) / 0.3); if (d <= 0 || back >= 1) return;
    var reach = s * (1 - back), ex = hx + (tx - hx) * reach, ey = hy + (ty - hy) * reach, dx = tx - hx, dy = ty - hy, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, sd = j % 2 ? 1 : -1, bow = sd * (16 * (1 - s) + 7) * (1 - back * 0.6), P = [], k;
    for (k = 0; k <= 12; k++) { var u = k / 12, bx = hx + (ex - hx) * u, by = hy + (ey - hy) * u, w = sin(PI * u) * bow + sin(u * PI * 3 + el * 26) * 2.4 * (1 - u * 0.5) * (s < 1 || back > 0 ? 1 : 0.3); P.push([bx + nx * w, by + ny * w - sin(PI * u) * 7 * (1 - back)]); }
    cwRope(g, P, a, 2.4);
    if (s >= 1 && d < 0.13 + 0.16 && !V.calmN) { var cq = (d - 0.13) / 0.16; g.save(); g.globalAlpha = 1 - cq; star4(g, tx, ty - 2, 4 + 7 * out(cq), '#f0d8ff'); g.restore(); G.ring(g, tx, ty - 2, 3 + 9 * out(cq), '#b06aff', (1 - cq) * 0.9, { w: 1.6 }); }      // 끝에서 「딱」
    if (back > 0) { cwGem(g, ex, ey - 2, 4.8, j, a); if (!V.calmN) { g.save(); g.globalAlpha = a * (0.5 + 0.5 * sin(t * 9 + j)); star4(g, ex + 3.4, ey - 6, 3, '#ffffff'); g.restore(); } } });      // 물고 돌아오는 보석
  for (i = 0; i < n; i++) { var g0 = el - (0.54 + i * 0.07); if (g0 <= 0) continue; var merge = p.orbit ? 0 : u01((el - GA - 0.25) / 0.3), an = t * (p.orbit ? 3.4 : 2.4) + i * PI2 / n, r = (p.orbit ? 17 : 10) * (1 - merge), gx = x + cos(an) * r, gy = y - 14 * (1 - merge * 0.5) + sin(an) * r * 0.45; if (merge < 1) cwGem(g, gx, gy, 4.2 * (1 - merge * 0.4), i, a * Math.min(1, g0 / 0.08)); }      // 손 위에 모여 도는 보석
  if (!p.orbit && el > GA + 0.5 && el < GA + 0.9 && !V.calmN) { var mq = (el - GA - 0.5) / 0.4; G.ring(g, x, y - 6, 5 + 16 * out(mq), '#ffd86a', (1 - mq) * 0.9, { w: 2 }); g.save(); g.globalAlpha = 1 - mq; star4(g, x, y - 9, 5 + 6 * out(mq), '#fff6d0'); g.restore(); }      // 몸에 스며드는 순간의 금빛
} });
kind('cw_claw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, q, i, k, tail = 1 - u01((el - (p.dur - 0.5)) / 0.5);
  (p.pts || []).forEach(function (b, k2) { var d = el - k2 * 0.07 - 0.13, h = u01(d / 0.45), bx = b[0], by = b[1] - 6, s = k2 % 2 ? 1 : -1, j; if (d < 0) return;
    if (h < 1) { g.save(); g.lineCap = 'round'; for (j = 0; j < (p.fin ? 2 : 1); j++) { var ss = j ? -s : s; for (i = -1; i <= 1; i++) { var g0 = Math.min(1, h * 3.5), x0 = bx + ss * (8 - i * 4.4), y0 = by - 9 + i * 1.5, x1 = x0 - ss * 15 * g0, y1 = y0 + 17 * g0, mx = (x0 + x1) / 2 + ss * 3, my = (y0 + y1) / 2 - 2;      // 휘어진 발톱 자국 셋 (끝 박자는 엇갈려 여섯)
          [['#14101e', 3.4, 0.7], ['#b06aff', 2, 1], ['#f0d8ff', 0.7, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (i ? 0.85 : 1); g.globalAlpha = (1 - h * h) * C[2]; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); g.stroke(); }); } } g.restore();
      if (!low) G.sparks(g, bx, by, h, k2 + 5, '#ffe8a0', { n: 4, r: 16, up: 0.5 }); }
    if (!V.calmN) for (i = 0; i < 3; i++) { var pq = u01((d - 0.25 - i * 0.12) / 0.12), u = 0.2 + i * 0.22, px = bx + (x - bx) * u, py = b[1] + 6 + (y + 6 - b[1] - 6) * u, rot = Math.atan2(y - b[1], x - bx); if (pq > 0) cwPaw(g, px - sin(rot) * (i % 2 ? 3 : -3), py + cos(rot) * (i % 2 ? 3 : -3), 1.9, rot, pq * 0.6 * tail); } });      // 쓰는 이 쪽으로 찍히는 발자국
  if (p.fin) { q = u01(el / 0.4); if (q < 1 || el < 0.6) { var R = 32, a2 = 1 - u01((el - 0.4) / 0.2), head = -PI / 2 + q * PI2 * 1.15, P = []; for (k = 0; k <= 16; k++) { var an = head - 2.6 * (1 - k / 16); P.push([x + cos(an) * R * (0.6 + 0.4 * k / 16), y - 6 + sin(an) * R * 0.5 * (0.6 + 0.4 * k / 16)]); } cwRope(g, P, a2, 2.8);      // 둘레를 크게 한 바퀴 도는 채찍
      if (!V.calmN) { G.glow(g, P[16][0], P[16][1], 7, '#d0a8ff', a2 * 0.8); g.save(); g.globalAlpha = a2; star4(g, P[16][0], P[16][1], 4.4, '#f0d8ff'); g.restore(); } }
    q = u01((el - 0.1) / 0.5); if (q > 0 && q < 1) G.ring(g, x, y + 4, 12 + 40 * out(q), '#b06aff', (1 - q) * 0.85, { w: 2.6 * (1 - q) + 0.6, sq: 0.5 });
    q = u01((el - 0.25) / (p.dur - 0.25)); if (q > 0 && !V.calmN) G.drift(g, x, y + 12, 110, 70, time * 0.8, 6, ['#b06aff', '#ffe8a0', '#efe0ff'], low ? 8 : 16, Math.min(1, (1 - q) * 1.8), { s: 2.2, fall: 0.45, sway: 5, round: 1 }); }
} });
[false, true].forEach(function (big) {
  K.reg('catwoman', big, { motion: big ? '꼬리 채찍으로 보석을 걷어 돌리기' : '채찍 네 번으로 보석 걷어 오기',
    cast: function (c) { start(c, '#b06aff', 'back'); c.sfx('hf_whip'); K.G.buzz(c, 12); },
    beat: function (c, i, L) { var pts = []; c.hits(function (tx, ty) { pts.push([tx, ty]); }, 6); c.cwAll = c.cwAll || []; if (!i && pts.length) c.cwAll.push(c.fx('cw_whip', { x: c.ux, y: c.uy, pts: pts, orbit: big, dur: big ? 2.4 : 2 }));
      c.cwAll.push(c.fx('cw_claw', { x: c.ux, y: c.uy, pts: pts.map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 8]; }), fin: big && L, dur: big && L ? 2.2 : 1.6 }));
      c.sfx('hf_whip').sfx('slash').shake(L ? (big ? 0.34 : 0.24) : 0.12).stop(L ? 0.05 : 0.025); K.G.buzz(c, L ? [60, 30, 110] : 24); if (L) c.flash('#b06aff', 0.04); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffe8a0', '#b06aff'], c.lite ? 1 : 3, { spd: 40, up: 20, life: 0.35 }); }, 6); },
    cancel: function (c) { (c.cwAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});
// ───────── 조커 · 웃음 연기와 장난감, 허공에 걸린 큰 웃음 ─────────
//   옷깃의 꽃이 빙글빙글 날아가 적 앞에서 부푼다 (jk_flower) → 펑 터지며 초록 · 보랏빛 연기가 버섯처럼 솟고, 연기 속에 큰 웃는 입이 허공에 걸린다 (jk_pop). 「하」 소리가 여기저기 튄다
//   → 연기가 땅에 깔려 일렁이고 태엽 이빨들이 딱딱거리며 뛰어다닌다 (jk_gas). 흩어진 카드가 땅에 꽂혀 있다. 각성은 연기 가운데 깜짝 상자가 손잡이를 돌리다가, 걷힐 때 불꽃놀이로 터진다
function jkBloom() { return K.F4.bake('jk_bloom', 60, 60, 4, function (q) { var i, F = K.F4, r; q.translate(30, 30); for (r = 0; r < 2; r++) for (i = 0; i < 7; i++) { q.save(); q.rotate(i * PI2 / 7 + r * 0.45); q.beginPath(); q.moveTo(0, 0); q.bezierCurveTo(-11 + r * 3, -9, -9 + r * 2, -27 + r * 8, 0, -27 + r * 8); q.bezierCurveTo(9 - r * 2, -27 + r * 8, 11 - r * 3, -9, 0, 0); q.fillStyle = F.lg(q, 0, 0, 0, -26 + r * 8, r ? [0, '#7a1a78', 0.6, '#e050c8', 1, '#ffb0f0'] : [0, '#2a0c4a', 0.5, '#7a3ac8', 1, '#c890ff']); q.fill(); q.lineWidth = 1.5; q.strokeStyle = '#1c0834'; q.stroke(); q.restore(); } q.fillStyle = F.rg(q, -2, -3, 0, 9, [0, '#fffde0', 0.4, '#ffe03a', 1, '#c88a08']); q.beginPath(); q.arc(0, 0, 7.6, 0, PI2); q.fill(); q.strokeStyle = '#5a3a04'; q.lineWidth = 1.2; q.stroke(); for (i = 0; i < 12; i++) { q.fillStyle = '#a86a08'; q.beginPath(); q.arc(cos(i * 2.4) * 1.5 * Math.sqrt(i + 1), sin(i * 2.4) * 1.5 * Math.sqrt(i + 1), 0.6, 0, PI2); q.fill(); } }); }
function jkPuff(k) { return K.F4.bake('jk_puff' + k, 64, 64, 2, function (q) { var i, F = K.F4, C = [['#e0ffb0', '#7ad83a', '#2a6a14'], ['#e8c8ff', '#9a52e0', '#3a1470'], ['#f4ffd8', '#b4f05a', '#4a9a1c']][k]; for (i = 0; i < 18; i++) { var an = i * 2.4, d = 15 * Math.sqrt(hs(i, 3 + k)), r = 9 + 8 * hs(i, 5), x = 32 + cos(an) * d, y = 32 + sin(an) * d; q.globalAlpha = 0.8; q.fillStyle = F.rg(q, x - r * 0.3, y - r * 0.35, 0, r, [0, C[0], 0.45, C[1], 0.85, C[2], 1, 'rgba(0,0,0,0)']); q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F.rg(q, 32, 32, 10, 31, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 64, 64); }); }
function jkGrin() {      // 허공에 걸린 웃는 입 (130 × 64): 붉은 입술과 고른 이, 입꼬리의 주름
  return K.F4.bake('jk_grin', 132, 66, 4, function (q) { var F = K.F4, i; function lip(o) { q.beginPath(); q.moveTo(6 - o, 10 - o); q.bezierCurveTo(30, 27 - o, 102, 27 - o, 126 + o, 10 - o); q.bezierCurveTo(112 + o, 50 + o, 84, 60 + o, 66, 60 + o); q.bezierCurveTo(48, 60 + o, 20 - o, 50 + o, 6 - o, 10 - o); q.closePath(); } lip(4); q.fillStyle = '#2a0410'; q.fill(); lip(2.6); q.fillStyle = F.lg(q, 0, 8, 0, 64, [0, '#ff5a6a', 0.3, '#d8142e', 0.8, '#8a0818', 1, '#ff3a50']); q.fill(); q.beginPath(); q.moveTo(14, 18); q.bezierCurveTo(36, 31, 96, 31, 118, 18); q.bezierCurveTo(104, 45, 82, 53, 66, 53); q.bezierCurveTo(50, 53, 28, 45, 14, 18); q.closePath(); q.fillStyle = '#1c0208'; q.fill(); q.save(); q.clip(); q.fillStyle = F.lg(q, 0, 20, 0, 54, [0, '#d8e8b8', 0.25, '#fffff0', 0.6, '#f0f0d0', 1, '#a8b080']); q.fillRect(0, 0, 132, 66); q.strokeStyle = '#4a5030'; q.lineWidth = 1.1; for (i = -7; i < 8; i++) { q.beginPath(); q.moveTo(66 + i * 8.4, 10); q.quadraticCurveTo(66 + i * 7.4, 38, 66 + i * 5.8, 60); q.stroke(); } q.lineWidth = 1.6; q.beginPath(); q.moveTo(10, 24); q.quadraticCurveTo(66, 56, 122, 24); q.stroke(); q.restore(); q.strokeStyle = '#d8142e'; q.lineWidth = 2.2; [[6, 10, -1], [126, 10, 1]].forEach(function (c) { q.beginPath(); q.moveTo(c[0], c[1]); q.quadraticCurveTo(c[0] + c[2] * 5, c[1] - 4, c[0] + c[2] * 3, c[1] - 9); q.stroke(); }); q.fillStyle = 'rgba(255,255,255,.5)'; q.beginPath(); q.ellipse(50, 56.6, 12, 1.5, 0.12, 0, PI2); q.fill(); });
}
function jkCard(k) { return K.F4.bake('jk_card' + k, 22, 30, 4, function (q) { var F = K.F4, i; q.fillStyle = '#1a0c2c'; q.fillRect(0.5, 0.5, 21, 29); q.fillStyle = F.lg(q, 0, 0, 22, 30, [0, '#ffffff', 1, '#dcd4e8']); q.fillRect(1.6, 1.6, 18.8, 26.8); q.fillStyle = k ? '#d8142e' : '#5a2a8a'; function dia(x, y, s) { F.path(q, [[x, y - s * 1.3], [x + s, y], [x, y + s * 1.3], [x - s, y]]); q.fill(); } dia(11, 15, 5); dia(4.6, 5.4, 1.5); dia(17.4, 24.6, 1.5); q.fillStyle = '#7ad04a'; dia(11, 15, 2.2); }); }
function jkTeeth(g, x, y, s, open, flip) {      // 태엽 이빨: 분홍 잇몸에 흰 이, 작은 발과 태엽
  g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.lineJoin = 'round'; function gum(d) { g.beginPath(); g.moveTo(-8, 0); g.quadraticCurveTo(-8.6, -7 * d, 0, -7 * d); g.quadraticCurveTo(8.6, -7 * d, 8, 0); g.closePath(); g.lineWidth = 2; g.strokeStyle = '#3a0818'; g.stroke(); g.fillStyle = d > 0 ? '#ff7a9a' : '#d84a70'; g.fill(); g.fillStyle = '#fffff4'; g.strokeStyle = '#6a5a5a'; g.lineWidth = 0.6; for (var i = -2; i < 3; i++) { g.beginPath(); g.rect(i * 3 - 1.5, d > 0 ? -2.6 : 0, 3, 2.6); g.fill(); g.stroke(); } } ob(g, -4, 1.5, 3, 1.7, '#1a1a24'); ob(g, 4.4, 1.5, 3, 1.7, '#1a1a24'); g.translate(0, -5); gum(-0.72); g.save(); g.translate(-7, 0); g.rotate(-open * 0.62); g.translate(7, 0); gum(1); g.restore(); g.fillStyle = '#ffe03a'; g.fillRect(8.4, -2.4, 3, 1.6); ob(g, 12.4, -3.6, 1.5, 1.9, '#ffe03a'); ob(g, 12.4, 0, 1.5, 1.9, '#ffe03a'); g.restore(); }
function jkHa(g, x, y, s, rot, a, k) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.font = '700 ' + s.toFixed(1) + 'px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = s * 0.28; g.strokeStyle = '#1c0834'; g.strokeText('하', 0, 0); g.fillStyle = k % 2 ? '#b4f05a' : '#e0a8ff'; g.fillText('하', 0, 0); g.restore(); }
function jkBox(g, x, y, s, el, left, a) {      // 깜짝 상자 (손잡이가 돌고, 끝이 다가오면 뚜껑이 들썩인다)
  var F = K.F4, c = F.bake('jk_box', 52, 50, 4, function (q) { q.fillStyle = '#140626'; q.fillRect(1, 4, 50, 45); q.fillStyle = F.lg(q, 3, 6, 49, 47, [0, '#8a4ae0', 0.5, '#5a2aa8', 1, '#341464']); q.fillRect(3, 6, 46, 41); var i; q.fillStyle = '#7ad04a'; for (i = 0; i < 4; i++) { F.path(q, [[3 + i * 11.5, 6], [8.7 + i * 11.5, 26], [14.5 + i * 11.5, 6]]); q.fill(); F.path(q, [[3 + i * 11.5, 47], [8.7 + i * 11.5, 27], [14.5 + i * 11.5, 47]]); q.fill(); } q.fillStyle = '#ffe03a'; q.strokeStyle = '#5a3a04'; q.lineWidth = 1.4; F.path(q, [[26, 13], [30, 22], [40, 23], [32, 30], [35, 40], [26, 34], [17, 40], [20, 30], [12, 23], [22, 22]]); q.fill(); q.stroke(); q.fillStyle = 'rgba(255,255,255,.28)'; q.fillRect(3, 6, 46, 3); }); var sh = left < 1.2 ? sin(el * 46) * 1.8 * (1.2 - left) : 0, lid = left < 1.2 ? Math.abs(sin(el * 17)) * 7 * (1.2 - left) : Math.max(0, sin(el * 3)) * 1.5; K.G.shadow(g, x, y, 22 * s, 0.6 * a); g.save(); g.translate(x + sh, y); g.scale(s, s); F.put(g, c, 0, -23, 1, 1, sh * 0.02, a); g.globalAlpha *= a; g.fillStyle = '#140626'; g.fillRect(-28, -54 - lid, 56, 9); g.fillStyle = '#9a5cf0'; g.fillRect(-26.4, -52.6 - lid, 52.8, 5.8); g.fillStyle = '#c8a0ff'; g.fillRect(-26.4, -52.6 - lid, 52.8, 1.4); var w = el * 5; g.strokeStyle = '#140626'; g.lineWidth = 4; g.beginPath(); g.moveTo(25, -22); g.lineTo(31, -22); g.lineTo(31 + 3 * cos(w), -22 + 11 * sin(w)); g.stroke(); g.strokeStyle = '#ffe03a'; g.lineWidth = 2; g.stroke(); ob(g, 31 + 3 * cos(w), -22 + 11 * sin(w), 3.4, 3.4, '#140626'); ob(g, 31 + 3 * cos(w), -22 + 11 * sin(w), 2.4, 2.4, '#ff3a5a'); g.restore(); if (left < 1.2) K.G.glow(g, x, y - 48 * s, 30, '#ffe03a', (1.2 - left) * 0.7 * a); }
kind('jk_flower', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, q = V.calmN ? 1 : f, sx = p.sx * 16 + 8, sy = p.sy * 16 - 2, k, i; for (i = 3; i >= 0; i--) { k = Math.max(0, q - i * 0.07); var px = sx + (x - sx) * k, py = sy + (y - 14 - sy) * k - 34 * sin(PI * k), s = (0.3 + 0.55 * k * k) * (k > 0.8 ? 1 + 0.5 * (k - 0.8) * 5 * (0.8 + 0.3 * sin(f * 70)) : 1); if (!i) { G.glow(g, px, py, 40 * s, '#c070ff', 0.8); G.shadow(g, px, y + 4, 10, 0.4); } F.put(g, jkBloom(), px, py, s, s, k * 11, i ? 0.22 : 1); } } });
kind('jk_gas', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.3, (p.dur - el) / 0.7), t = V.calmN ? 0 : time, low = V.calmN || p.lean || V.fxK < 1, i, n = low ? 9 : 20, gr = out(u01(el / 0.5)), R = p.box ? 60 : 50; if (!(a > 0)) return; y += 5; G.soft(g, x, y, R * 1.35 * gr, '#14240a', a * 0.75, 0.5); G.glow(g, x, y, R * 1.1 * gr, '#7ad83a', a * 0.4, 0.5);
  for (i = 0; i < 7; i++) { var ca = i * 0.9 + 0.3, cr = R * (0.85 + 0.35 * hs(i, 21)); g.save(); g.beginPath(); g.rect(x - 200, y - 200, 400, 200 + sin(ca) * cr * 0.48 + 2); g.clip(); F.put(g, jkCard(i % 2), x + cos(ca) * cr, y + sin(ca) * cr * 0.48 - 7, 0.62, 0.62, (hs(i, 23) - 0.5) * 1.5, a * u01((el - 0.25) / 0.1)); g.restore(); }      // 땅에 꽂힌 카드
  for (i = 0; i < n; i++) { var an = i * 2.4 + t * (0.3 + 0.2 * hs(i, 3)) * (i % 2 ? 1 : -1), r = R * Math.sqrt((i + 0.5) / n) * gr, s = (0.38 + 0.2 * hs(i, 5)) * (1 + 0.14 * sin(t * 1.5 + i * 2)); F.put(g, jkPuff(i % 3), x + cos(an) * r, y + sin(an) * r * 0.5 - 2 - 3 * sin(t * 1.3 + i), s * gr, s * 0.78 * gr, i + t * 0.25, a * 0.62); }
  if (p.box) { var bs = V.calmN ? 1 : G.back(u01((el - 0.25) / 0.3)); if (bs > 0) jkBox(g, x, y + 2, 0.7 * bs, el, p.dur - 0.3 - el, a); }      // 상자는 적의 뒤에 선다 (가리지 않게)
} });
kind('jk_toys', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 연기 위: 뛰어다니는 이빨, 떠오르는 「하」, 깜짝 상자
  var G = K.G, el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.5), t = V.calmN ? 0 : el, low = V.calmN || V.lite || V.fxK < 1, i, n = low ? 2 : p.box ? 3 : 4, R = p.box ? 52 : 44; if (!(a > 0)) return; y += 7;
  for (i = 0; i < n; i++) { var w = t * (0.8 + 0.3 * hs(i, 3)) * (i % 2 ? 1 : -1) + i * 1.7, px = x + cos(w) * R, py = y + sin(w) * R * 0.46, hop = Math.abs(sin(t * 8 + i * 1.3)) * 7, ap = V.calmN ? 1 : G.back(u01((el - 0.3 - 0.12 * i) / 0.25)); if (ap <= 0) continue; G.shadow(g, px, py - 3, 9, 0.5 * a); g.save(); g.globalAlpha *= a; jkTeeth(g, px, py - hop, 0.82 * ap, V.calmN ? 0.5 : Math.abs(sin(t * 15 + i)), (i % 2 ? 1 : -1) * sin(w) > 0); g.restore(); }
  for (i = 0; i < (low ? 2 : 4); i++) { var v = t * 0.55 + i / 4, q = v % 1, m = Math.floor(v); jkHa(g, x + (hs(i + m * 5, 7) - 0.5) * R * 2.1 + 4 * sin(el * 4 + i), y - 12 - 50 * q, 8 + 5 * hs(i + m, 9), sin(el * 7 + i) * 0.25, a * sin(PI * q), i + m); }
} });
kind('jk_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, i, q, an, n = low ? 12 : p.big ? 34 : 26, gy = y + 5, S = F.scr(V), H = p.big ? 104 : 78, L2 = []; q = u01(el / 0.55); G.ring(g, x, gy, 10 + (p.big ? 96 : 70) * out(q), '#a8f04a', 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 }); G.ring(g, x, gy, 6 + (p.big ? 66 : 48) * out(u01(q * 1.15)), '#c880ff', (1 - q) * 0.9, { w: 3.4, sq: 0.5 }); if (el < 0.16) G.glow(g, x, y - 12, 54, '#fff8b0', 1 - el / 0.16);
  if (!V.calmN) for (i = 0; i < n; i++) { var T = 0.9 + 0.5 * hs(i, 3), u = (el - 0.14 * hs(i, 5)) / T; if (u <= 0 || u >= 1) continue; var cap = i % 5 < 2, px, py; an = i * 2.4; if (cap) { px = x + cos(an) * 34 * out(u); py = y - 10 - H * 0.78 * out(u) + sin(an) * 9; } else { px = x + cos(an) * (p.big ? 70 : 52) * out(u); py = gy - 4 + sin(an) * (p.big ? 32 : 24) * out(u) - 16 * u; } F.put(g, jkPuff(i % 3), px, py, 0.3 + 0.6 * out(u), 0.3 + 0.55 * out(u), i + u * 2, Math.pow(1 - u, 0.8) * 0.9); }      // 버섯처럼 솟는 연기
  for (i = 0; i < (low ? 5 : 11); i++) { an = -PI / 2 + (i - 5) * 0.27; q = el / (0.95 + 0.3 * hs(i, 7)); if (q >= 1) continue; var d = (44 + 46 * hs(i, 9)) * out(u01(q * 1.3)); F.put(g, jkCard(i % 2), x + cos(an) * d * 1.3, y - 12 + sin(an) * d + 78 * q * q, 0.6, 0.6 * cos(el * 15 + i), el * 9 * (i % 2 ? 1 : -1) + i, 1 - q * q * q); }      // 날리는 카드
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.45); if (h >= 1) return; for (i = 0; i < 7; i++) { an = i / 7 * PI2 + k; fr(g, b[0] + cos(an) * 20 * out(h), b[1] - 6 + sin(an) * 16 * out(h), an + h * 3, function () { g.globalAlpha *= 1 - h * h; ob(g, 0, 0, 5, 2.8, '#1c0834'); ob(g, 0, 0, 4.2, 2.1, i % 2 ? '#e050c8' : '#a8f04a'); ob(g, -1, -0.6, 1.8, 0.7, '#ffffff'); }); } });
  // 허공의 큰 웃음
  q = el - 0.16; var gd = p.big ? 1.7 : 1.45, gs = (p.big ? 1.12 : 0.86) * (V.calmN ? 1 : G.back(u01(q / 0.24))), ga = Math.min(1, q / 0.08) * (1 - u01((q - gd + 0.45) / 0.45)), my = Math.max(S.y0 + 34, y - H - 2); if (q > 0 && ga > 0) { G.soft(g, x, my, 84 * gs, '#1c0834', ga * 0.55, 0.6); for (i = 0; i < (low ? 4 : 9); i++) F.put(g, jkPuff(i % 2), x + (i - 4) * 15 * gs, my + 9 * sin(i * 2.2) + 2 * sin(el * 3 + i), 0.72 * gs, 0.66 * gs, i + el * 0.5, ga * 0.75); var ch = V.calmN ? 0 : sin(el * 26) * (q < 1.1 ? 1 : 0); F.put(g, jkGrin(), x, my + ch * 1.4, gs * (1 + (1 - ga) * 0.3), gs * (1 + 0.07 * ch), 0.05 * sin(el * 9), ga); }
  for (i = 0; i < (p.big ? 7 : 5); i++) { var v = (el - 0.2 - i * 0.11) / 0.85; if (v <= 0 || v >= 1) continue; an = -2.7 + i * (p.big ? 0.37 : 0.56); d = 40 + 50 * out(v); jkHa(g, x + cos(an) * d * 1.05, my + 12 + sin(an) * d * 0.42 + 6 * v, (11 + 7 * hs(i, 11)) * (V.calmN ? 1 : G.back(u01(v / 0.25))), (hs(i, 13) - 0.5) * 0.8 + sin(el * 12 + i) * 0.1, Math.min(1, (1 - v) * 3), i); }
  if (p.big) { var C = ['#b4f05a', '#e080ff', '#ffe03a', '#ff5a8a']; for (i = 0; i < 4; i++) { q = (el - 0.1 - i * 0.2) / 0.9; if (q <= 0 || q >= 1) continue; var fx = x + [-44, 46, -8, 30][i], fy = y - [54, 76, 112, 34][i]; if (q < 0.2) G.glow(g, fx, fy, 40, C[i], 1 - q / 0.2); G.sparks(g, fx, fy, q, i + 3, C[i], { n: low ? 8 : 22, r: 42, up: 0.05, grav: 22, len: 9, w: 1.8 }); G.ring(g, fx, fy, 5 + 34 * out(q), C[i], (1 - q) * 0.6, { w: 1.6, sq: 1 }); } }      // 깜짝 상자의 불꽃놀이
} });
[false, true].forEach(function (big) {
  var Z = DS.SKILLS[DS.wiUlt('joker', big)].zone;
  K.reg('joker', big, { motion: big ? '웃음 연기 속 깜짝 상자 터뜨리기' : '꽃을 터뜨려 웃음 연기 퍼뜨리기',
    cast: function (c) { var B = start(c, '#7ad04a', 'back'), t = tgt(c).q, s = c.dx < -0.01 ? -1 : 1; c.sfx('magic');
      c.jkAll = [c.fx('jk_flower', { x: t[0], y: t[1], sx: c.ux + s * 0.3, sy: c.uy, dur: B[0] }), c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '하하하!', s: s, c: ['#2a1448', '#f4e8ff', '#5a2a8a'], dur: 0.7 })]; K.G.buzz(c, 12); },
    beat: function (c) { var t = tgt(c).q, pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); }, 6); c.fx('jk_pop', { x: t[0], y: t[1], pts: pts, dur: 2 }); c.sfx('hf_pop').boom('boom').sfx('poison').shake(0.32).stop(0.07).flash('#eaffc8', 0.05).light(t[0], t[1], 44, '#a8f04a', 0.8, 0.6); K.G.buzz(c, [60, 30, 90]); },
    zone: function (c) { c.fx('jk_gas', { x: c.cx, y: c.cy, box: big, lean: c.lite, dur: Z.dur + 0.4 }); c.fx('jk_toys', { x: c.cx, y: c.cy, box: big, dur: Z.dur + 0.1 }); },
    zoneEnd: function (c) { if (big) { c.fx('jk_pop', { x: c.cx, y: c.cy, big: 1, dur: 2.2 }); c.sfx('slam').boom('hf_boom').shake(0.42).stop(0.07).flash('#fff8c0', 0.07); K.G.buzz(c, [80, 40, 150]); } },
    cancel: function (c) { (c.jkAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 카라 · 붉은 망토의 별똥별 ─────────
//   겨눈 땅에 붉은 과녁이 좁혀 든다 (c4ka_mark) → 하늘 꼭대기에서 불타는 살별이 긴 망토를 끌며 내리꽂힌다 (c4ka_dive) → 땅이 사발처럼 꺼지고 바위 판이 꽃잎처럼 둘러 일어선다 (c4ka_crater)
//   → 각성은 두 주먹으로 한 번 더 내려쳐 바위가 더 높이 솟구친다 → 꺼진 땅 한가운데 꽂힌 듯 커다란 붉은 망토가 바람에 길게 나부낀다 (c4ka_cape, 이 영웅만의 여운)
kind('c4ka_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, q = V.calmN ? 0.7 : f, a = Math.min(1, el / 0.08), i, R = 84 - 46 * q; y += 6; G.soft(g, x, y, 60 * q + 20, '#1c0406', 0.75 * a * q, 0.5); G.glow(g, x, y, 80 * q, '#ff3a2a', 0.6 * a * q, 0.5); G.ring(g, x, y, R, '#ff4a3a', a, { w: 5, sq: 0.5 }); G.ring(g, x, y, R * 0.62, '#ff8a6a', a * 0.8, { w: 2.4, sq: 0.5 }); g.save(); g.translate(x, y); g.scale(1, 0.5); g.rotate(el * 2.4); g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ff6a4a'; g.globalAlpha *= a; for (i = 0; i < 4; i++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(R - 4, -9); g.lineTo(R - 22, 0); g.lineTo(R - 4, 9); g.fill(); } g.restore(); } });
function kaCapeP(x, y, L, d, t, sw) { var A = [], Bb = [], i, n = 14; for (i = 0; i <= n; i++) { var u = i / n, w = (7 + 30 * Math.pow(u, 0.8)) * sw, cx = x + d[0] * L * u + d[1] * sin(t * 6 - u * 6) * 9 * u, cy = y + d[1] * L * u - d[0] * sin(t * 6 - u * 6) * 9 * u; A.push([cx - d[1] * w * 0.5, cy + d[0] * w * 0.5 + (i === n ? 4 * sin(t * 5) : 0)]); Bb.unshift([cx + d[1] * w * 0.5, cy - d[0] * w * 0.5]); } return [A, Bb]; }
function kaCape(g, x, y, L, d, t, sw, a) { var C = kaCapeP(x, y, L, d, t, sw), A = C[0], Bb = C[1], F = K.F4, n = A.length, i, k; if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; F.path(g, A.concat(Bb)); g.strokeStyle = '#3a0408'; g.lineWidth = 4; g.stroke(); for (k = 0; k < 5; k++) { var P = [], R = [], v0 = k / 5, v1 = (k + 1) / 5; for (i = 0; i < n; i++) { var a0 = A[i], b0 = Bb[n - 1 - i]; P.push([a0[0] + (b0[0] - a0[0]) * v0, a0[1] + (b0[1] - a0[1]) * v0]); R.unshift([a0[0] + (b0[0] - a0[0]) * (v1 + 0.01), a0[1] + (b0[1] - a0[1]) * (v1 + 0.01)]); } F.path(g, P.concat(R)); g.fillStyle = F.lg(g, x, y, x + d[0] * L, y + d[1] * L, [0, '#a81018', 0.25, k % 2 ? '#ff4a3a' : '#c81a20', 0.55, k % 2 ? '#c01820' : '#f03a30', 0.8, k % 2 ? '#ff5a46' : '#b0141c', 1, '#8a0c14']); g.fill(); } F.path(g, A.map(function (b, j) { var c = Bb[n - 1 - j]; return [b[0] + (c[0] - b[0]) * 0.93, b[1] + (c[1] - b[1]) * 0.93]; }), true); g.strokeStyle = '#ffd24a'; g.lineWidth = 2; g.stroke(); g.restore(); }
kind('c4ka_dive', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), T = p.hit, q = V.calmN ? u01(el / T) : Math.pow(u01(el / T), 2.2), a = 1 - u01((el - T) / 0.16), x0 = x - p.s * 118, y0 = S.y0 - 50, px = x0 + (x - x0) * q, py = y0 + (y - 2 - y0) * q, dx = x0 - x, dy = y0 - y, l = Math.hypot(dx, dy), d = [dx / l, dy / l], i; if (!(a > 0)) return; for (i = 0; i < 3; i++) G.streak(g, px + d[0] * (230 - i * 50) + (i - 1) * 9, py + d[1] * (230 - i * 50), px, py, 30 - i * 9, ['#c81a10', '#ff6a2a', '#ffd890'][i], a * 0.85); kaCape(g, px + d[0] * 10, py + d[1] * 10, 74, d, V.calmN ? 0 : time * 2, 0.9, a); if (!V.calmN) for (i = 0; i < 3; i++) { var k = (el * 4 + i / 3) % 1, rx = px + d[0] * 90 * k, ry = py + d[1] * 90 * k; g.save(); g.translate(rx, ry); g.rotate(Math.atan2(d[1], d[0])); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffd8b0'; g.globalAlpha *= a * (1 - k); g.lineWidth = 2.6; g.beginPath(); g.ellipse(0, 0, 5 + 6 * k, 14 + 32 * k, 0, 0, PI2); g.stroke(); g.restore(); } G.glow(g, px, py, 44, '#ff8a3a', a); G.orb(g, px, py, 12, '#ffb06a', a); G.flare(g, px, py, 36, '#ffffff', a, el * 8); } });
function kaSlab(k) { return K.F4.bake('ka_slab' + k, 44, 62, 3, function (q) { var F = K.F4, P = [[[6, 60], [2, 30], [12, 4], [27, 1], [38, 18], [42, 60]], [[4, 60], [6, 22], [20, 2], [36, 10], [40, 34], [38, 60]]][k], R = [[[27, 1], [38, 18], [42, 60], [28, 60], [24, 26]], [[20, 2], [36, 10], [40, 34], [38, 60], [26, 60], [23, 24]]][k]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 3.4; q.strokeStyle = '#1c120c'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, 0, 60, [0, '#e0c8a0', 0.4, '#a88a64', 1, '#5a4430']); q.fill(); F.path(q, R); q.fillStyle = F.lg(q, 0, 0, 0, 60, [0, '#94785a', 1, '#3a2a1e']); q.fill(); q.strokeStyle = 'rgba(30,18,12,.75)'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(12, 14); q.lineTo(16, 30); q.lineTo(10, 44); q.stroke(); q.strokeStyle = 'rgba(255,244,214,.9)'; q.lineWidth = 1.6; q.beginPath(); q.moveTo(P[1][0] + 2, P[1][1]); q.lineTo(P[2][0] + 1, P[2][1] + 2); q.lineTo(P[3][0] - 1, P[3][1] + 2); q.stroke(); }); }
kind('c4ka_crater', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 사발처럼 꺼진 땅과 둘러 일어선 바위 판 (front: 앞쪽 낮은 판)
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.05, (p.dur - el) / 0.9), up = V.calmN ? 1 : G.back(u01(el / 0.22)), up2 = p.big ? (V.calmN ? 1 : G.back(u01((el - p.T2) / 0.22))) : 0, hot = 1 - u01((el - 0.6) / 2.2), i, c = F.bake('ka_bowl', 168, 92, 3, function (q) { var P = [], R = [], j; for (j = 0; j < 30; j++) { var z = j * PI2 / 30, r = 1 + 0.14 * (hs(j, 3) - 0.5); P.push([84 + cos(z) * 80 * r, 46 + sin(z) * 42 * r]); R.push([84 + cos(z) * 66 * r, 48 + sin(z) * 33 * r]); } F.path(q, P); q.fillStyle = '#8a7050'; q.fill(); q.strokeStyle = '#3a2a1c'; q.lineWidth = 2; q.stroke(); F.path(q, R); q.fillStyle = F.rg(q, 84, 58, 4, 70, [0, '#4a2a1a', 0.5, '#2c1a12', 1, '#120a08']); q.fill(); q.strokeStyle = '#140c08'; q.lineWidth = 2.4; q.stroke(); q.strokeStyle = 'rgba(220,190,150,.5)'; q.lineWidth = 1.4; for (j = 1; j < 3; j++) { q.beginPath(); q.ellipse(84, 50 + j * 2, 62 - j * 17, 30 - j * 8, 0, 0.1, PI - 0.1); q.stroke(); } }), h = F.bake('ka_hot', 168, 92, 3, function (q) { for (var L = 0; L < 3; L++) { q.strokeStyle = ['rgba(255,50,10,.45)', '#ff6a1a', '#ffe08a'][L]; q.lineWidth = [6, 2.4, 0.9][L]; q.beginPath(); for (var k = 0; k < 11; k++) { var z = k * PI2 / 11 + 0.3 * hs(k, 3); q.moveTo(84, 52); for (var j = 1; j < 5; j++) q.lineTo(84 + cos(z + (hs(k * 5 + j, 2) - 0.5) * 0.5) * 15 * j, 52 + sin(z + (hs(k * 5 + j, 2) - 0.5) * 0.5) * 7 * j); } q.stroke(); } }); if (!(a > 0)) return; y += 6; var s = (V.calmN ? 1 : out(u01(el / 0.12))) * (0.92 + 0.12 * up2); G.soft(g, x, y, 100 * s, '#120806', 0.6 * a, 0.52); F.put(g, c, x, y, s, s, 0, a); F.put(g, h, x, y - 2, s, s, 0, a * hot, true); G.glow(g, x, y, 60, '#ff5a1a', a * hot * 0.7, 0.5); var L = []; for (i = 0; i < 13; i++) { var z = i * PI2 / 13 + 0.12; L.push([z, sin(z), i]); } L.sort(function (b, d) { return b[1] - d[1]; }); L.forEach(function (b) { var z = b[0], i = b[2], back = b[1] < 0.25, H = (back ? 0.66 : 0.3) * (0.8 + 0.4 * hs(i, 5)) * (0.72 * up + 0.5 * up2), px = x + cos(z) * 76 * s, py = y + b[1] * 39 * s + 6; if (!(H > 0)) return; g.save(); g.translate(px, py); g.rotate(cos(z) * 0.55); F.put(g, kaSlab(i % 2), 0, -31 * H, 0.72, H, 0, a); g.restore(); }); } });
kind('c4ka_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, q = u01(el / 0.6), i, low = w4low(V); y += 6; if (el < 0.12) G.glow(g, x, y - 12, 104, '#fff4e0', 1 - el / 0.12); G.ring(g, x, y, 16 + 104 * out(q), '#ff9a5a', 1 - q, { w: 10 * (1 - q) + 0.6, sq: 0.5 }); i = u01((el - 0.09) / 0.6); if (i > 0) G.ring(g, x, y, 10 + 78 * out(i), '#ffffff', 1 - i, { w: 5 * (1 - i) + 0.6, sq: 0.5 }); G.pillar(g, x, y, 26 * (1 - q), 210 * out(q * 3), '#ff7a3a', 1 - q); if (!V.calmN) { for (i = 0; i < (low ? 7 : 22); i++) { var z = i * 2.4, r = (34 + 74 * hs(i, 3)) * out(q), h = 104 * q * (1 - q) * 2 * (0.3 + hs(i, 5)), s = (0.5 + 0.8 * hs(i, 7)) * (1 - 0.3 * q); g.save(); g.translate(x + cos(z) * r, y + sin(z) * r * 0.5 - h); g.rotate(q * 9 + i); g.globalAlpha *= 1 - q * q; poly(g, [[-5 * s, -4 * s], [4 * s, -5 * s], [6 * s, 2 * s], [0, 6 * s], [-6 * s, 3 * s]], '#1c120c'); poly(g, [[-3.8 * s, -3 * s], [3 * s, -3.8 * s], [4.6 * s, 1.5 * s], [0, 4.6 * s], [-4.6 * s, 2.2 * s]], i % 3 ? '#b0906a' : '#e0c8a0'); g.restore(); } for (i = 0; i < (low ? 3 : 8); i++) { z = i * PI2 / 8 + 0.3; var k = u01((el - 0.05) / 0.9); if (k > 0 && k < 1) G.dust(g, x + cos(z) * 78 * out(k), y + sin(z) * 38 * out(k), k, i * 3 + 1, 0.75 * (1 - k), 1); } } (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.02 * k) / 0.5); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, 34 * (1 - h), '#ffe8c0', 1 - h, 0.4 + k); }); } });
kind('c4ka_cape', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꺼진 땅 뒤쪽에 꽂혀 바람에 길게 나부끼는 망토
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.2) * (1 - u01((f - 0.84) / 0.16)), gr = V.calmN ? 1 : out(u01(el / 0.5)), t = V.calmN ? 0 : time, i, s = p.s, hx = x - s * 26, hy = y - 46; if (!(a > 0)) return; kaCape(g, hx, hy - 8 * (1 - gr), 112 * gr * (p.big ? 1 : 0.84), [s * 0.975, -0.22 - 0.05 * sin(t * 1.4)], t * 0.9, p.big ? 1.15 : 0.95, a * 0.96); G.glow(g, hx, hy, 12, '#ffd24a', a * 0.8); poly(g, [[hx - 5, hy - 5], [hx + 5, hy - 5], [hx + 6, hy + 2], [hx, hy + 8], [hx - 6, hy + 2]], '#3a2004'); poly(g, [[hx - 3.6, hy - 3.6], [hx + 3.6, hy - 3.6], [hx + 4.4, hy + 1.4], [hx, hy + 6], [hx - 4.4, hy + 1.4]], '#ffd24a'); if (!V.calmN) for (i = 0; i < (w4low(V) ? 3 : 9); i++) { var q = (time * 0.9 + hs(i, 3)) % 1; G.streak(g, x + s * (-80 + 190 * q), hy + 46 * (hs(i, 5) - 0.4), x + s * (-54 + 190 * q), hy + 46 * (hs(i, 5) - 0.4) - 4, 1.5, '#ffffff', a * sin(PI * q) * 0.5); } } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('kara', big)], Z = S.zone, B = S.beats, D = S.fall.delay + B[0];
  K.reg('kara', big, { motion: big ? '별똥별로 내리꽂힌 뒤 두 주먹으로 내려치기' : '빨간 망토를 끌며 별똥별로 내리꽂히기',
    cast: function (c) { start(c, '#ff3a3a', 'rise'); c.sfx('wind'); var s = c.dx < -0.01 ? -1 : 1; c.kaAll = [c.fx('c4ka_mark', { x: c.cx, y: c.cy, dur: D + 0.02 }), c.fx('c4ka_dive', { x: c.cx, y: c.cy, s: s, hit: D, dur: D + 0.18 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.kaAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { var s = c.dx < -0.01 ? -1 : 1; c.fx('c4ka_boom', { x: c.cx, y: c.cy, pts: w4pts(c, 8), dur: 1.05 }); if (!i) { c.fx('c4ka_crater', { x: c.cx, y: c.cy, big: big, T2: big ? B[1] - B[0] : 0, dur: (Z ? Z.dur : 3.6) + 0.6 }); c.fx('c4ka_cape', { x: c.cx, y: c.cy, s: s, big: big, d: L ? 0.3 : B[1] - B[0] + 0.25, dur: big ? 4 : 3.5 }); }
      c.boom('slam').boom('quakeHit').shake(L ? 0.52 : 0.46).stop(0.09).flash('#ffb07a', 0.05).light(c.cx, c.cy, 50, '#ff7a3a', 0.9, 0.8); K.G.buzz(c, [80, 40, 150]); } });
});

// ───────── 그린 애로우 · 꽂히는 순간 세 갈래로 갈라지는 화살촉 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 차례: 활을 당기는 동안 화살촉에 초록빛이 모인다 (ga_draw: 각성은 그동안 화살이 쉬지 않고 날아가 과녁 둘레에 꽂혀 남는다)
//   → 끝이 갈라진 화살이 꼬리를 끌며 박자에 맞춰 꽂힌다 (ga_shot) → 꽂히는 순간 촉이 「딱」 벌어져 작은 화살이 곁의 적에게 포물선으로 튄다 (ga_arrow)
//   → 각성의 마지막 화살은 추가 달린 그물로 펼쳐져 덮는다 → 꽂힌 화살들이 파르르 떨다 사라진다 (ga_pop). 흰 덩어리 타격은 쓰지 않는다
function gaArrow(g, L, head, a) { g.globalAlpha = a; g.fillStyle = '#0c1c08'; g.fillRect(-L - 1, -1.3, L + 1, 2.6); g.fillStyle = '#c8a060'; g.fillRect(-L, -0.7, L, 1.4); poly(g, [[-L, 0], [-L - 5, -3.6], [-L + 3, -0.6], [-L + 3, 0.6], [-L - 5, 3.6]], '#0c1c08'); poly(g, [[-L + 0.6, 0], [-L - 3.6, -2.6], [-L + 2, 0], [-L - 3.6, 2.6]], '#5ac84a');
  if (head) { poly(g, [[-1, -3.6], [6.4, 0], [-1, 3.6]], '#0c1c08'); poly(g, [[0, -2.4], [5, 0], [0, 2.4]], '#dfe8f0'); } else { poly(g, [[-2, -4.4], [6.6, -3], [2.6, 0], [6.6, 3], [-2, 4.4]], '#0c1c08'); poly(g, [[-1, -3.2], [5.2, -2.4], [1.6, 0], [5.2, 2.4], [-1, 3.2]], '#dfe8f0'); poly(g, [[-1, -3.2], [5.2, -2.4], [1.6, -0.4]], '#ffffff'); } }      // 화살 한 대 (촉 끝이 0, head 가 없으면 끝이 갈라진 촉)
function gaStuck(g, x, y, i, a, t) { var an = PI * 0.5 + (i - 2) * 0.32 + (i % 2 ? 0.1 : -0.1), ox = (i - 2) * 5.5, oy = (i % 2 ? 3 : -2); fr(g, x + ox, y + oy, an + sin(t * 30 + i) * 0.06 * a, function () { gaArrow(g, 11, 1, a); }); }      // 꽂혀 남은 화살 (비스듬히 박혀 떤다)
kind('ga_draw', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, pull = u01(el / p.hit), rel = el >= p.hit, a = Math.min(1, el / 0.06, (p.dur - el) / 0.2), d = rel ? 0 : 5 * out(Math.min(1, pull * 1.4)), o = at(V, p), i, t = V.calmN ? 0 : time;
  if (p.big) for (i = 0; i < 5; i++) { var q = (el - 0.12 - i * 0.2) / 0.12; if (q <= 0) continue; var u = Math.min(1, q), u0 = Math.max(0, u - 0.6), sx = x + cos(p.a) * 14, sy = y - 2 + sin(p.a) * 14, ex = o[0] + (i - 2) * 5.5, ey = o[1] + 2 + (i % 2 ? 3 : -2);
    if (q < 1) { if (!V.calmN) G.streak(g, sx + (ex - sx) * u0, sy + (ey - sy) * u0 - sin(PI * u0) * 9, sx + (ex - sx) * u, sy + (ey - sy) * u - sin(PI * u) * 9, 2, '#9af08a', 0.9); fr(g, sx + (ex - sx) * u, sy + (ey - sy) * u - sin(PI * u) * 9, Math.atan2(ey - sy, ex - sx), function () { gaArrow(g, 11, 1, 1); }); }
    else { gaStuck(g, o[0], o[1] + 2, i, a, q < 2.4 ? t : 0); if (q < 2.2 && !V.calmN) G.ring(g, ex, ey + 2, 3 + 7 * out((q - 1) / 1.2), '#9af08a', (1 - (q - 1) / 1.2) * 0.8, { w: 1.4 }); } }      // 쉬지 않고 날아가 과녁 둘레에 꽂히는 화살
  fr(g, x, y - 2, p.a, function () { g.globalAlpha = a; g.lineCap = 'round'; g.scale(1.15, 1.15);
    [['#0c1c08', 3.6], ['#2a6a22', 2.2], ['#8ae070', 0.8]].forEach(function (C, k) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); g.moveTo(5 - d * 0.3, -13); g.quadraticCurveTo(13 + (k === 2 ? -0.8 : 0), 0, 5 - d * 0.3, 13); g.stroke(); });
    g.strokeStyle = '#e8ffe0'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(5 - d * 0.3, -13); g.lineTo(4 - d, 0); g.lineTo(5 - d * 0.3, 13); g.stroke();
    if (!rel) { g.translate(21 - d, 0); gaArrow(g, 17, 0, a); } });      // 끝이 갈라진 화살촉
  if (!rel && !V.calmN) { var tx = x + cos(p.a) * (26 - d), ty = y - 2 + sin(p.a) * (26 - d); G.orb(g, tx, ty, 1.5 + 3 * pull, '#5ac84a', a * (0.4 + 0.6 * pull)); if (pull > 0.5) G.lines(g, tx, ty, 5 + 12 * (1 - pull), 10 + 20 * (1 - pull), 6, 3, '#e8ffe0', a * pull * 0.6); }
} });
kind('ga_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝이 갈라진 화살: 초록 꼬리를 끌며 박자에 맞춰 꽂힌다
  var G = K.G, o = at(V, p), el = f * p.dur, q = u01(el / p.fly), x0 = x + cos(p.a) * 14, y0 = y - 2 + sin(p.a) * 14, x1 = o[0], y1 = o[1] - 2, px = x0 + (x1 - x0) * q, py = y0 + (y1 - y0) * q, q0 = Math.max(0, q - 0.55); if (q >= 1) return;
  G.streak(g, x0 + (x1 - x0) * q0, y0 + (y1 - y0) * q0, px, py, 6, '#2a8a2a', 0.35); G.streak(g, x0 + (x1 - x0) * q0, y0 + (y1 - y0) * q0, px, py, 2.4, '#9af08a', 1); fr(g, px, py, Math.atan2(y1 - y0, x1 - x0), function () { g.scale(1.25, 1.25); gaArrow(g, 13, 0, 1); }); G.glow(g, px, py, 6, '#e8ffe0', 0.9);
} });
kind('ga_arrow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꽂힌 순간: 촉이 세 갈래로 벌어지고, 작은 화살이 곁의 적에게 포물선으로 튄다. 각성은 그물이 펼쳐진다
  var G = K.G, el = f * p.dur, q = p.tq, tx = q[0] * 16 + 8, ty = q[1] * 16 + 6, an = Math.atan2(ty - (y - 2), tx - x), tail = 1 - u01((el - (p.dur - 0.4)) / 0.4), i, low = V.calmN || V.lite || V.fxK < 1, t = V.calmN ? 0 : time;
  var open = V.calmN ? 1 : G.back(u01(el / 0.12));
  fr(g, tx - cos(an) * 2, ty - sin(an) * 2, an, function () { g.globalAlpha = tail; g.fillStyle = '#0c1c08'; g.fillRect(-15, -1.3, 14, 2.6); g.fillStyle = '#c8a060'; g.fillRect(-14.4, -0.7, 13, 1.4); poly(g, [[-14, 0], [-19, -3.6], [-11, 0], [-19, 3.6]], '#5ac84a');
    for (i = -1; i <= 1; i++) { g.save(); g.rotate(i * 0.62 * open); poly(g, [[-2, -2.2], [8.6, 0], [-2, 2.2]], '#0c1c08'); poly(g, [[-1, -1.3], [7, 0], [-1, 1.3]], i ? '#9af08a' : '#dfe8f0'); g.restore(); } });      // 세 갈래로 벌어진 촉
  if (el < 0.3 && !V.calmN) { var cq = el / 0.3; G.ring(g, tx, ty, 4 + 14 * out(cq), '#9af08a', (1 - cq) * 0.9, { w: 2 }); G.streak(g, tx, ty, tx + cos(an) * 26 * out(cq), ty + sin(an) * 26 * out(cq), 3, '#9af08a', (1 - cq) * 0.7); }      // 뚫고 나간 빛
  p.sides.forEach(function (o2, j) { var ox = o2[0] * 16 + 8, oy = o2[1] * 16 + 6, d = el - 0.06 - j * 0.05, u = u01(d / 0.24); if (d <= 0) return; var bx = tx + (ox - tx) * u, by = ty + (oy - ty) * u - sin(PI * u) * 18, u0 = Math.max(0, u - 0.35), bx0 = tx + (ox - tx) * u0, by0 = ty + (oy - ty) * u0 - sin(PI * u0) * 18;
    if (u < 1) { if (!V.calmN) G.streak(g, bx0, by0, bx, by, 1.8, '#9af08a', 0.9); fr(g, bx, by, u * 14 + j, function () { g.scale(0.8, 0.8); gaArrow(g, 9, 1, 1); }); }      // 빙글 돌며 튀는 작은 화살
    else { fr(g, ox, oy, PI * 0.5 + (j ? -0.4 : 0.4), function () { g.scale(0.8, 0.8); gaArrow(g, 9, 1, tail); }); var h = u01((d - 0.24) / 0.35); if (h < 1 && !V.calmN) { G.ring(g, ox, oy + 2, 3 + 10 * out(h), '#9af08a', (1 - h) * 0.85, { w: 1.6 }); if (!low) G.sparks(g, ox, oy - 4, h, j + 5, '#e8ffe0', { n: 5, r: 16, up: 0.5 }); } } });
  if (p.net) { var nq = u01((el - 0.12) / 0.35), R = 34 * (V.calmN ? 1 : out(nq)), drop = u01((el - 0.47) / 0.3), cy = ty - 16 * (1 - drop) - 14 * (1 - nq), na = tail * Math.min(1, nq * 3); if (nq > 0) { g.save(); g.translate(tx, cy); g.scale(1, 0.55 + 0.1 * (1 - drop)); g.lineCap = 'round';      // 추가 달린 그물이 펼쳐져 덮는다
      [['#0c1c08', 2.4, 0.5], ['#9af08a', 1.1, 1]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = na * C[2]; for (i = -3; i <= 3; i++) { var hw = Math.sqrt(Math.max(0, 1 - (i / 3.4) * (i / 3.4))) * R, wob = V.calmN ? 0 : sin(t * 5 + i) * 1.2 * (1 - drop); g.beginPath(); g.moveTo(-hw, i * R / 3.4 + wob); g.quadraticCurveTo(0, i * R / 3.4 - 2 + wob, hw, i * R / 3.4 + wob); g.stroke(); g.beginPath(); g.moveTo(i * R / 3.4 + wob, -hw); g.quadraticCurveTo(i * R / 3.4 - 2 + wob, 0, i * R / 3.4 + wob, hw); g.stroke(); } g.beginPath(); g.arc(0, 0, R, 0, PI2); g.stroke(); });
      g.globalAlpha = na; for (i = 0; i < 6; i++) { var wa = i * PI / 3 + 0.3; ob(g, cos(wa) * R, sin(wa) * R, 2.6, 2.6, '#0c1c08'); ob(g, cos(wa) * R - 0.5, sin(wa) * R - 0.6, 1.4, 1.4, '#8a9aa8'); } g.restore(); } }
} });
kind('ga_pop', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 꽂힌 자리의 땅: 갈라진 금, 퍼지는 고리, 꽂혀 남아 떠는 화살
  var G = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, q, i, tail = 1 - u01((el - (p.dur - 0.5)) / 0.5);
  q = u01((el - 0.3) / (p.dur - 0.3)); G.soft(g, x, y + 5, 24, '#0c1c08', (1 - q) * 0.6, 0.5); G.crack(g, x, y + 1, (p.big ? 28 : 20) * (V.calmN ? 1 : out(el / 0.12)), 4, (1 - q) * 0.9, q < 0.7 ? '#5ac84a' : null);
  q = u01(el / 0.5); G.ring(g, x, y + 3, 6 + (p.big ? 48 : 34) * out(q), '#9af08a', (1 - q) * 0.9, { w: 3 * (1 - q) + 0.8, sq: 0.55 });
  if (!low && el < 0.7) G.debris(g, x, y + 2, el / 0.7, 6, '#6a8a4a', { n: 6, r: 24, h: 18, s: 2.2, dark: '#1a2a10' });
  if (p.big) for (i = 0; i < 5; i++) gaStuck(g, x, y - 2, i, tail, el < 0.8 && !V.calmN ? time : 0);
  q = u01((el - 0.2) / (p.dur - 0.2)); if (q > 0 && !V.calmN) G.drift(g, x, y + 12, 70, 56, time * 0.8, 5, ['#5ac84a', '#9af08a', '#e8ffe0'], low ? 6 : 12, Math.min(1, (1 - q) * 1.8), { s: 2.2, fall: 0.45, sway: 5 });
} });
[false, true].forEach(function (big) {
  K.reg('greenarrow', big, { motion: big ? '쉬지 않고 쏘고 그물로 퍼뜨리기' : '갈라지는 꼼수 화살 쏘기',
    cast: function (c) { var B = start(c, '#5ac84a', 'back'), FLY = 0.11, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; if (!q) q = [c.cx, c.cy]; c.sfx('charge'); K.G.buzz(c, 12);
      c.gaAll = [c.fx('ga_draw', { x: c.ux, y: c.uy, a: c.ang, tid: id, lx: q[0], ly: q[1], hit: B[0] - FLY, big: big, dur: B[0] + 0.3 }), c.fx('ga_shot', { x: c.ux, y: c.uy, a: Math.atan2(q[1] - c.uy, q[0] - c.ux), tid: id, lx: q[0], ly: q[1], fly: FLY, d: B[0] - FLY, dur: FLY + 0.02 })];
      if (big) [0.25, 0.45, 0.65, 0.85, 1.05].forEach(function (T) { c.at(T, function (c2) { if (!c.gaOff) { c2.sfx('arrow'); K.G.buzz(c, 14); } }); }); },
    cancel: function (c) { c.gaOff = true; (c.gaAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { var pts = []; c.hits(function (tx, ty) { pts.push([tx, ty]); }, 4); if (!pts.length) return; c.gaAll = c.gaAll || [];
      c.gaAll.push(c.fx('ga_arrow', { x: c.ux, y: c.uy, tq: pts[0], sides: pts.slice(1), net: big, dur: big ? 2 : 1.6 }), c.fx('ga_pop', { x: pts[0][0], y: pts[0][1], big: big, dur: 2.2 }));
      c.sfx('arrow').shake(big ? 0.34 : 0.26).stop(0.06).flash('#5ac84a', 0.04); if (big) c.boom('quakeHit'); K.G.buzz(c, [70, 40, 130]); c.burst(pts[0][0], pts[0][1] - 0.4, ['#9af08a', '#e8ffe0'], c.lite ? 3 : 6, { spd: 60, up: 30, life: 0.4 }); } });
});

// ───────── 자타나 · 바닥에서 솟아 가운데로 감기는 하얀 밧줄과 뒤집힌 모자 ─────────
//   둘째 마당 다시 그리기 (붓은 K.G). 무대 마술이다: 겨눈 자리에 조명이 떨어지고 별이 거꾸로 도는 마법진이 깔린다 (zt_ring)
//   → 분홍 줄무늬로 꼬인 하얀 밧줄이 둘레에서 솟아 가운데로 감기고 세 겹 고리로 조인다 (zt_rope) → 묶인 다발 위로 실크 모자가 「펑」 튀며 분홍 연기와 카드가 부채처럼 날린다 (zt_pop)
//   → 각성은 뒤집힌 모자에서 비둘기 떼가 날아오른다 → 카드가 팔랑이며 내려앉아 땅에 잠깐 남는다 (이 영웅만의 여운). 흰 번쩍임은 쓰지 않는다
function ztCard(g, x, y, s, rot, flip, a, k) { if (!(a > 0)) return; fr(g, x, y, rot, function () { g.globalAlpha = a; var w = s * Math.max(0.12, Math.abs(flip)); g.fillStyle = '#1a1a2a'; g.fillRect(-w - 0.8, -s * 1.4 - 0.8, w * 2 + 1.6, s * 2.8 + 1.6); g.fillStyle = flip < 0 ? '#c8284a' : '#ffffff'; g.fillRect(-w, -s * 1.4, w * 2, s * 2.8); if (flip > 0.3) { g.fillStyle = k % 2 ? '#c8284a' : '#1a1a2a'; g.beginPath(); g.moveTo(0, -s * 0.6); g.lineTo(w * 0.5, 0); g.lineTo(0, s * 0.6); g.lineTo(-w * 0.5, 0); g.closePath(); g.fill(); } else if (flip < -0.3) { g.fillStyle = '#ff8aa4'; g.fillRect(-w * 0.6, -s * 1, w * 1.2, s * 2); } }); }      // 카드 한 장 (글자 없이 무늬 하나, 뒤집히면 붉은 뒷면)
function ztHat(g, x, y, s, flip, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.scale(s, flip ? -s : s); g.globalAlpha = a;      // 실크 모자: 검은 통, 밝은 줄, 분홍 띠, 둥근 챙
  ob(g, 0, 0, 10.4, 3.2, '#07070c'); ob(g, 0, 0, 9.2, 2.4, '#2a2a3a'); g.fillStyle = '#07070c'; g.fillRect(-6.4, -11.4, 12.8, 11.4); ob(g, 0, -11.4, 6.4, 1.8, '#07070c'); g.fillStyle = '#1a1a2a'; g.fillRect(-5.6, -11, 11.2, 10.6); g.fillStyle = '#4a4a62'; g.fillRect(-4.4, -10.6, 1.6, 7); ob(g, 0, -11.2, 5.4, 1.2, '#2a2a3a'); g.fillStyle = '#ff5a7a'; g.fillRect(-5.6, -3.4, 11.2, 2.6); g.fillStyle = '#ffb0c0'; g.fillRect(-5.6, -3.4, 11.2, 0.8); g.restore(); }
function ztDove(g, x, y, s, flap, dir, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.scale(dir, 1); g.globalAlpha = a; poly(g, [[-s * 1.3, 0.2 * s], [-s * 0.4, -s * 0.5], [s * 0.9, -s * 0.3], [s * 1.3, -s * 0.7], [s * 1.1, 0.1 * s], [s * 0.4, s * 0.5], [-s * 0.5, s * 0.4]], '#6a6a82'); poly(g, [[-s * 1.1, 0.15 * s], [-s * 0.4, -s * 0.36], [s * 0.86, -s * 0.18], [s * 1.12, -s * 0.5], [s * 0.96, 0], [s * 0.36, s * 0.36], [-s * 0.44, s * 0.28]], '#ffffff');
  poly(g, [[-s * 0.3, -s * 0.2], [s * 0.5, -s * 0.2], [s * 0.1 - flap * s * 0.5, -s * (0.4 + 1.5 * flap)], [-s * 0.9, -s * (0.3 + 1.1 * flap)]], '#6a6a82'); poly(g, [[-s * 0.2, -s * 0.24], [s * 0.4, -s * 0.24], [s * 0.05 - flap * s * 0.4, -s * (0.36 + 1.25 * flap)], [-s * 0.7, -s * (0.3 + 0.9 * flap)]], '#eef2ff'); g.fillStyle = '#ff8a4a'; g.fillRect(s * 1.2, -s * 0.6, s * 0.4, s * 0.22); g.restore(); }      // 비둘기 한 마리
function ztStar(g, x, y, r, rot, col, a) { var i, P = []; if (!(a > 0)) return; for (i = 0; i < 10; i++) { var an = rot + i * PI / 5, rr = i % 2 ? r * 0.45 : r; P.push([x + cos(an) * rr, y + sin(an) * rr]); } g.save(); g.globalAlpha = a; poly(g, P.map(function (q) { return [x + (q[0] - x) * 1.35, y + (q[1] - y) * 1.35]; }), '#1a1a2a'); poly(g, P, col); g.restore(); }
kind('zt_rope', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var el = f * p.dur, a = Math.min(1, (p.dur - el) / 0.25), e = out(u01(el / 0.4)), tight = out(u01((el - 0.4) / 0.2)), i, j, n = p.lean ? 4 : 7;
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (i = 0; i < n; i++) { var an = i * PI2 / n + 0.3, R0 = 36, sx = x + cos(an) * R0, sy = y + 5 + sin(an) * R0 * 0.5, P = [[sx, sy]]; for (j = 1; j <= 10; j++) { var u = j / 10 * e; P.push([sx + (x + cos(an) * 6 * (1 - tight) - sx) * u + sin(u * 9 + i + el * 6) * 2.6 * (1 - tight), sy + (y - 7 - sy) * u - sin(PI * u) * (13 - 5 * tight)]); }
    [['#1a1a2a', 4.6, null], ['#e8e8f4', 3, null], ['#ff8aa4', 3, [1.6, 3.4]], ['#ffffff', 1, null]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a; g.setLineDash(C[2] || []); g.beginPath(); P.forEach(function (q, k) { g[k ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.stroke(); }); g.setLineDash([]);
    if (e < 1 && !V.calmN) K.G.dust(g, sx, sy + 2, e, i + 2, 0.45 * (1 - e), false, ['#6a6050', '#a89a80', '#d8ccb0']); }      // 솟는 자리의 흙먼지
  if (e > 0.9) for (j = 0; j < 3; j++) { var ry = y - 4 - j * 4.6, rw = 12 - 2.5 * tight; [['#1a1a2a', 4], ['#e8e8f4', 2.6], ['#ffffff', 0.9]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a * u01((e - 0.9) * 10); g.beginPath(); g.ellipse(x, ry, rw, 3.4, 0, 0, PI); g.stroke(); }); }      // 세 겹으로 조이는 고리 (몸 앞쪽)
  if (tight > 0) { g.globalAlpha = a * tight; poly(g, [[x, y - 15], [x - 8, y - 20], [x - 8, y - 11]], '#c8284a'); poly(g, [[x, y - 15], [x + 8, y - 20], [x + 8, y - 11]], '#c8284a'); poly(g, [[x - 1, y - 15], [x - 6.6, y - 18.4], [x - 6.6, y - 15]], '#ff8aa4'); poly(g, [[x + 1, y - 15], [x + 6.6, y - 18.4], [x + 6.6, y - 15]], '#ff8aa4'); ob(g, x, y - 15, 2.2, 2.2, '#ff5a7a'); }      // 매듭의 분홍 리본
  g.restore();
} });
kind('zt_ring', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.15, (p.dur - el) / 0.6), R = 38 * (V.calmN ? 1 : G.back(u01(el / 0.3))), t = V.calmN ? 0 : time, i, an; y += 4;
  if (!(a > 0)) return;
  G.soft(g, x, y, R * 1.45, '#0c0a16', a * 0.66, 0.5); G.glow(g, x, y, R, '#ffe8f0', a * 0.2, 0.5);
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.13; poly(g, [[x - 12, y - 190], [x + 12, y - 190], [x + R, y], [x - R, y]], '#ffe8f0'); g.globalAlpha = a * 0.1; poly(g, [[x - 5, y - 190], [x + 5, y - 190], [x + R * 0.6, y], [x - R * 0.6, y]], '#ffffff'); g.restore();      // 위에서 떨어지는 무대 조명
  G.ring(g, x, y, R, '#ffffff', a * 0.8, { w: 1.8, sq: 0.5 }); G.ring(g, x, y, R * 0.72, '#ff8aa4', a * 0.6, { w: 1.2, sq: 0.5 });
  for (i = 0; i < (V.lite ? 4 : 7); i++) { an = -t * 1.3 + i / 7 * PI2; ztStar(g, x + cos(an) * R * 0.86, y + sin(an) * R * 0.86 * 0.5, 3.2, -t * 2 + i, i % 2 ? '#ffffff' : '#ff8aa4', a * 0.95); }      // 거꾸로 도는 별
} });
kind('zt_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, q = u01(el / 0.5), i, tail = 1 - u01((el - (p.dur - 0.6)) / 0.6), t = V.calmN ? 0 : time, flip = p.flip;
  G.ring(g, x, y + 4, 6 + (p.fin ? 50 : 34) * out(q), '#ff8aa4', (1 - q) * 0.9, { w: 3 * (1 - q) + 0.8, sq: 0.5 });
  var hp = V.calmN ? 1 : G.back(u01(el / 0.16)), hy = y - 20 - 13 * hp - (flip ? 4 : 0), ha = 1 - u01((el - (flip ? 1.5 : 1)) / 0.3);      // 모자가 튀어 오른다 (각성의 끝 박자는 뒤집혀서)
  if (el < 0.5 && !V.calmN) for (i = 0; i < (low ? 3 : 6); i++) { an = i / 6 * PI2; G.puff(g, x + cos(an) * 10, y - 22 + sin(an) * 5, el / 0.5, i * 3 + 1, i % 2 ? '#ff8aa4' : '#ffe8f0', 0.7, { n: 3, r: 12, s: 8, rise: 10 }); }      // 「펑」 분홍 연기
  var an;
  ztHat(g, x, hy, 1.15, flip, ha);
  (p.pts || []).forEach(function (b, k) { var h = u01(el / 0.42); if (h < 1 && !V.calmN) { ztStar(g, b[0] + (hs(k, 2) - 0.5) * 8, b[1] - 8 - 8 * out(h), 4.4 * G.back(u01(h / 0.3)), h * 4 + k, k % 2 ? '#ffffff' : '#ff8aa4', 1 - h * h); G.ring(g, b[0], b[1] + 4, 4 + 9 * out(h), '#ff8aa4', (1 - h) * 0.7, { w: 1.4 }); } });
  if (!V.calmN) for (i = 0; i < (low ? 4 : p.fin ? 10 : 6); i++) { var d = el - 0.05 - i * 0.02, T = 1 + hs(i, 4) * 0.5, u = u01(d / T); if (d <= 0) continue; var fa = -PI / 2 + (i / ((p.fin ? 10 : 6) - 1) - 0.5) * 2.4, dist = 22 + 30 * hs(i, 5), cx2 = x + cos(fa) * dist * out(u01(u * 2.2)) + sin(u * 8 + i) * 4 * u, gy = y + 6 + (hs(i, 6) - 0.5) * 26, cy2 = u < 1 ? hy + sin(fa) * dist * out(u01(u * 2.2)) * 0.7 + (gy - hy + dist * 0.7) * u * u : gy;      // 부채처럼 날렸다 팔랑이며 내려앉는 카드
    ztCard(g, cx2, cy2, 3, u < 1 ? fa + PI / 2 + sin(u * 9 + i) * 0.6 : hs(i, 7) * 1.4, u < 1 ? cos(u * 14 + i) : (i % 2 ? 1 : -1), tail * Math.min(1, d / 0.06) * (u < 1 ? 1 : 0.85), i); }
  if (flip && !V.calmN) for (i = 0; i < (low ? 3 : 7); i++) { var dq = u01((el - 0.12 - i * 0.05) / 1.1); if (dq <= 0 || dq >= 1) continue; var dir = i % 2 ? 1 : -1; ztDove(g, x + dir * (6 + 44 * dq * (0.5 + hs(i, 2))) + sin(dq * 7 + i) * 4, hy - 6 - 80 * dq * (0.6 + 0.4 * hs(i, 3)), 4.2, 0.5 + 0.5 * sin(t * 24 + i * 2), dir, env(dq, 0.1, 0.25)); }      // 뒤집힌 모자에서 날아오르는 비둘기 떼
  q = u01((el - 0.15) / (p.dur - 0.15)); if (q > 0 && !V.calmN && p.fin) G.drift(g, x, y + 10, 90, 70, time * 0.8, 7, ['#ffffff', '#ff8aa4', '#ffe27a'], low ? 6 : 12, Math.min(1, (1 - q) * 1.8), { s: 2.4, fall: 0.45, sway: 6 });
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('zatanna', big)];
  K.reg('zatanna', big, { motion: big ? '밧줄로 묶고 모자에서 비둘기 날리기' : '거꾸로 주문으로 밧줄 솟게 하기',
    cast: function (c) { var B = start(c, '#ffffff', 'rise'), s2 = c.dx < -0.01 ? -1 : 1; c.sfx('magic'); c.ztAll = [c.fx('zt_ring', { x: c.cx, y: c.cy, dur: S.fall.delay + B[B.length - 1] + 1.2 }), c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: big ? '라져라사 두모!' : '라어묶 두모!', s: s2, c: ['#1a1a2a', '#ffffff', '#c8284a'], dur: 0.9 })]; K.G.buzz(c, 12); },
    cancel: function (c) { (c.ztAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { c.ztAll = c.ztAll || []; if (!i) { c.ztAll.push(c.fx('zt_rope', { x: c.cx, y: c.cy, lean: c.lite, dur: B2(S) + 0.5 })); c.sfx('hf_whip'); K.G.buzz(c, 20); return; }
      var pts = []; c.hits(function (tx, ty) { pts.push([tx * 16 + 8, ty * 16 + 8]); }, 8); c.ztAll.push(c.fx('zt_pop', { x: c.cx, y: c.cy, pts: pts, fin: L, flip: big && L, dur: L ? 2.6 : 0.7 }));
      c.sfx(L ? 'star' : 'curse').shake(L ? 0.32 : 0.16).stop(L ? 0.06 : 0.03); K.G.buzz(c, L ? [70, 40, 130] : 26); if (L) c.boom('boom').flash('#ff8aa4', 0.04); c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, ['#ffffff', '#ff5a7a'], c.lite ? 2 : 3, { spd: 40, up: 30, life: 0.4 }); }, 8); } });
});
function B2(S) { var B = S.beats; return B[B.length - 1] - B[0]; }      // 밧줄은 끝 박자까지 묶고 있는다

// ───────── 레이븐 · 등 뒤에서 일어서는 집채만 한 까마귀 ─────────
//   발밑에서 검은 기운이 소용돌이치며 솟고 (c4rv_smoke) → 몸들 뒤에서 커다란 까마귀가 일어나 날개를 활짝 편다 (c4rv_bird, 각성은 붉은 눈 넷). 박자마다 날개를 내리치면 검은 발톱 자국이 적을 찢는다 (c4rv_rake)
//   → 까마귀는 서서히 깃털로 풀려 사라지고, 화면 가득 검은 깃털이 내린다. 어둠 속에 붉은 눈만 마지막까지 남아 깜빡인다 (c4rv_rain, 이 영웅만의 여운)
function rvWing2(k) {      // 펼친 날개 한쪽 (150 × 110, 어깨가 왼쪽 아래 (8, 74)). k 0 펼침 · 1 내리침
  return K.F4.bake('rv_wing2' + k, 156, 124, 3, function (q) { var F = K.F4, i, u, bone = k ? [[8, 62], [44, 40], [84, 44], [124, 70]] : [[8, 74], [40, 34], [84, 14], [132, 10]]; function at2(u) { var s = u * 3, j = Math.min(2, Math.floor(s)), t = s - j, a = bone[j], b = bone[j + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } function feather(x, y, an, L, w, c1, c2) { q.save(); q.translate(x, y); q.rotate(an); q.beginPath(); q.moveTo(0, -w * 0.5); q.quadraticCurveTo(L * 0.6, -w * 0.95, L, 0); q.quadraticCurveTo(L * 0.6, w * 0.8, 0, w * 0.5); q.closePath(); q.lineWidth = 2; q.strokeStyle = '#a478ff'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, L, 0, [0, c1, 1, c2]); q.fill(); q.strokeStyle = 'rgba(170,130,255,.55)'; q.lineWidth = 0.9; q.beginPath(); q.moveTo(2, 0); q.lineTo(L * 0.9, 0); q.stroke(); q.restore(); }
    for (i = 10; i >= 0; i--) { u = 0.14 + i * 0.086; var b = at2(u); feather(b[0], b[1], 1.72 - u * (k ? 1.05 : 1.5), 42 + 30 * u, 13, '#140b30', i % 2 ? '#3a2280' : '#2a1862'); } for (i = 9; i >= 0; i--) { u = 0.06 + i * 0.096; b = at2(u); feather(b[0], b[1], 1.8 - u * (k ? 0.9 : 1.3), 24 + 15 * u, 11, '#1c1040', '#4a2ea0'); } for (i = 8; i >= 0; i--) { u = 0.04 + i * 0.1; b = at2(u); feather(b[0], b[1] - 1, 1.5 - u * 1.1, 13 + 7 * u, 9, '#2c1a62', '#7a56dc'); }
    q.lineCap = q.lineJoin = 'round'; [['#8a5cff', 9], ['#07040e', 6.4], ['#5a3ab8', 1.6]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; F.curve(q, bone, true); q.stroke(); }); }); }
function rvHead2(n) { return K.F4.bake('rv_head3' + n, 92, 104, 4, function (q) { var F = K.F4, s, i; q.lineJoin = 'round'; function sh(P, c, w, e) { F.path(q, P); q.lineWidth = w || 3.4; q.strokeStyle = e || '#a478ff'; q.stroke(); q.fillStyle = c; q.fill(); }
  for (i = 0; i < 7; i++) { var z = -PI / 2 + (i - 3) * 0.27; q.save(); q.translate(46, 40); q.rotate(z); sh([[14, -6], [30, -4], [40 - Math.abs(i - 3) * 3, 0], [30, 4], [14, 6]], i % 2 ? '#3a2478' : '#22144e', 2.4); q.restore(); }      // 세운 정수리 깃
  for (i = 0; i < 9; i++) { s = i - 4; sh([[46 + s * 7 - 6, 58], [46 + s * 7 + 6, 58], [46 + s * 9 + 3, 84 + 9 * hs(i, 3)], [46 + s * 9.6, 98 - Math.abs(s) * 4], [46 + s * 9 - 4, 84]], i % 2 ? '#2c1a5e' : '#180d38', 2.2); }      // 목의 깃
  F.curve(q, [[46, 12], [64, 17], [75, 32], [72, 50], [62, 64], [46, 70], [30, 64], [20, 50], [17, 32], [28, 17]]); q.lineWidth = 3.6; q.strokeStyle = '#a478ff'; q.stroke(); q.fillStyle = F.lg(q, 0, 12, 0, 70, [0, '#5a3ab0', 0.45, '#2a1858', 1, '#10082a']); q.fill();
  sh([[32, 38], [46, 31], [60, 38], [58, 52], [51, 70], [46, 92], [41, 70], [34, 52]], F.lg(q, 32, 0, 60, 0, [0, '#8a86a8', 0.48, '#d8d4ee', 0.52, '#5a567a', 1, '#2c2846']), 3, '#120a26'); q.strokeStyle = '#120a26'; q.lineWidth = 2; q.beginPath(); q.moveTo(36, 54); q.quadraticCurveTo(44, 62, 46, 74); q.quadraticCurveTo(48, 62, 56, 54); q.stroke(); q.fillStyle = '#120a26'; q.fillRect(40, 43, 3, 4); q.fillRect(49, 43, 3, 4);      // 굵은 부리
  for (s = -1; s <= 1; s += 2) for (i = 0; i < n; i++) { var ex = 46 + s * (15 + i * 1.5), ey = 36 - i * 11; F.path(q, [[ex - s * 7.4, ey + 4.6], [ex + s * 9, ey - 5], [ex + s * 6.4, ey + 3], [ex - s * 2, ey + 6]]); q.fillStyle = '#1a0408'; q.lineWidth = 2.6; q.strokeStyle = '#1a0408'; q.stroke(); q.fillStyle = '#ff2a3a'; q.fill(); F.path(q, [[ex - s * 3, ey + 3.2], [ex + s * 5.4, ey - 1.8], [ex + s * 3, ey + 2.4]]); q.fillStyle = '#ffe8d0'; q.fill(); } }); }
function rvEye(g, x, y, s, n, a, V, time) { var k, i; for (k = -1; k <= 1; k += 2) for (i = 0; i < n; i++) K.G.glow(g, x + k * (15 + i * 1.5) * s, y + (-16 - i * 11) * s, 15 * s, '#ff2a3a', a * (V.calmN ? 0.8 : 0.7 + 0.3 * sin(time * 5 + i))); }
kind('c4rv_bird', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, rise = V.calmN ? 1 : out(u01(el / 0.32)), a = Math.min(1, el / 0.14) * (1 - u01((el - p.end0) / (p.dur - p.end0))), t = V.calmN ? 0 : time, hit = 0, W = p.big ? 0.98 : 0.8, k, i; if (!(a > 0)) return; p.at.forEach(function (T) { var d = el - T; if (d > -0.14 && d < 0.4) hit = Math.max(hit, d < 0 ? 0 : 1 - u01((d - 0.1) / 0.3)); }); y += 6; G.soft(g, x, y - 6, 104 * rise, '#05030c', 0.75 * a, 0.62); G.glow(g, x, y - 50 * rise, 130, '#6a3aff', 0.85 * a); G.glow(g, x, y - 58 * rise, 70, '#b04aff', 0.6 * a); var cy = y - 62 * W * rise - 3 * sin(t * 2.2), sp = (V.calmN ? 1 : G.back(u01((el - 0.06) / 0.36))) * (1 + 0.07 * hit), fl = 0.06 * sin(t * 2.2); for (k = -1; k <= 1; k += 2) { g.save(); g.translate(x + k * 9 * W, cy + 10); g.scale(k, 1); g.rotate(fl + 0.16 * hit); var c = rvWing2(hit > 0.5 ? 1 : 0); F.put(g, c, 68 * W * sp, (hit > 0.5 ? -2 : -14) * W, W * sp, W * (0.5 + 0.5 * rise), 0, a); g.restore(); } F.put(g, rvHead2(p.big ? 2 : 1), x, cy + 4, W * 0.94, W * 0.94 * (0.6 + 0.4 * rise), 0, a); rvEye(g, x, cy + 4, W * 0.94, p.big ? 2 : 1, a, V, time); if (!V.calmN) for (i = 0; i < (w4low(V) ? 4 : 11); i++) { var q = (time * 0.6 + hs(i, 3)) % 1, px = x + (hs(i, 5) - 0.5) * 230 * W; G.soft(g, px, y - 20 - 74 * q, 15 * (1 - q * 0.4), '#120828', a * sin(PI * q) * 0.9, 1.2); } } });
kind('c4rv_smoke', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, a = Math.min(1, el / 0.1, (p.dur - el) / 0.8), R = 62 * (V.calmN ? 1 : out(u01(el / 0.35))), i, j, t = V.calmN ? 0 : el; if (!(a > 0)) return; y += 7; G.soft(g, x, y, R * 1.3, '#05030c', a, 0.5); for (j = 0; j < 4; j++) { g.save(); g.globalAlpha *= a; for (var pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? '#7a4cff' : '#0a0618'; g.lineCap = 'round'; for (i = 0; i < 9; i++) { var u = i / 9, z = j * PI / 2 + u * 2.4 - t * 2.6, z2 = z + 0.27, r = R * (0.2 + 0.85 * u), r2 = R * (0.2 + 0.85 * (u + 0.11)); g.lineWidth = (pass ? 1.4 : 9) * sin(PI * (u * 0.9 + 0.08)); g.beginPath(); g.moveTo(x + cos(z) * r, y + sin(z) * r * 0.5); g.lineTo(x + cos(z2) * r2, y + sin(z2) * r2 * 0.5); g.stroke(); } } g.restore(); } } });
kind('c4rv_rake', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, i; (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.03 * k) / (p.fin ? 0.62 : 0.42)); if (h >= 1) return; var d = b[0] < x ? -1 : 1; for (i = -1; i <= 1; i++) { var gr = out(u01(h * 4 - 0.2 * (i + 1))), L = (p.fin ? 31 : 24), ox = b[0] + i * 9 * d, oy = b[1] - 9; if (!(gr > 0)) continue; g.save(); g.translate(ox, oy); g.rotate(d * (0.5 + i * 0.07)); g.globalAlpha *= 1 - h * h; [['#b48aff', 5.6], ['#0a0516', 3.8], ['#ff3a5a', 0.9]].forEach(function (C) { g.fillStyle = C[0]; g.beginPath(); g.moveTo(0, -L); g.quadraticCurveTo(C[1] * 1.5, -L + L * gr, 0, -L + 2 * L * gr); g.quadraticCurveTo(-C[1] * 0.5, -L + L * gr, 0, -L); g.fill(); }); g.restore(); } G.ring(g, b[0], b[1] + 5, 5 + 24 * out(h), '#9a6aff', 1 - h, { w: 3.4 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) G.sparks(g, b[0], b[1] - 6, h, k + 2, '#c8a8ff', { n: 7, r: 32, up: 0.7 }); }); i = u01(el / 0.55); G.ring(g, x, y + 7, 14 + (p.fin ? 92 : 66) * out(i), '#8a5cff', 1 - i, { w: 7 * (1 - i) + 0.6, sq: 0.5 }); } });
function rvPlume(k) { return K.F4.bake('rv_plume' + k, 12, 34, 4, function (q) { q.beginPath(); q.moveTo(6, 1); q.quadraticCurveTo(12, 10, 9, 24); q.lineTo(7.4, 22); q.lineTo(7, 27); q.lineTo(6, 33); q.lineTo(5, 27); q.quadraticCurveTo(0, 14, 6, 1); q.lineWidth = 1.6; q.strokeStyle = k ? '#8a5cff' : '#5a3ab8'; q.stroke(); q.fillStyle = K.F4.lg(q, 0, 0, 12, 0, [0, '#120a28', 0.5, '#2c1a5c', 1, k ? '#6a48c8' : '#4a2ea0']); q.fill(); q.strokeStyle = '#8a70d8'; q.lineWidth = 0.7; q.beginPath(); q.moveTo(6, 3); q.lineTo(6, 32); q.stroke(); }); }
kind('c4rv_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var S = K.F4.scr(V), a = K.G.env(f, 0.06, 0.3), W = S.x1 - S.x0, H = S.y1 - S.y0, n = w4low(V) ? 9 : 34, i, el = f * p.dur, bl; if (!V.calmN) for (i = 0; i < n; i++) { var dp = 0.55 + 0.7 * hs(i, 3), q = (time * (0.1 + 0.07 * dp) + hs(i, 5)) % 1, sw = sin(time * 1.7 + i * 1.9); K.F4.put(g, rvPlume(i % 2), S.x0 + hs(i, 7) * W + 15 * sw, S.y0 - 10 + q * H * 0.82, 0.62 * dp, 0.62 * dp, 0.9 * sw + 1.2, a * sin(PI * q)); } if (el > p.eye) { bl = V.calmN ? 1 : Math.abs(sin((el - p.eye) * 3.2)) > 0.12 ? 1 : 0.1; var b = Math.min(1, (el - p.eye) / 0.5) * (1 - u01((f - 0.84) / 0.16)) * bl, ey = y - (p.big ? 51 : 40), k, j; for (k = -1; k <= 1; k += 2) for (j = 0; j < (p.big ? 2 : 1); j++) { var ex = x + k * (14 + j * 1.5), e2 = ey - 15 - j * 10.4; K.G.glow(g, ex, e2, 15, '#ff2a3a', b); g.save(); g.globalAlpha *= b; poly(g, [[ex - k * 6, e2 + 3.4], [ex + k * 7.4, e2 - 4], [ex + k * 5, e2 + 2.4], [ex - k * 2, e2 + 4.6]], '#ff2a3a'); poly(g, [[ex - k * 2.4, e2 + 2.4], [ex + k * 4.4, e2 - 1.4], [ex + k * 2.4, e2 + 1.8]], '#ffe8d8'); g.restore(); } } } });
kind('rv_claw', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var o = at(V, p), a = env(f, 0.03, 0.06) * 0.6, k, t = V.calmN ? 0 : time; for (k = -1; k <= 1; k += 2) { g.save(); g.translate(o[0] + k * 3, o[1] - 5); g.scale(k, 1); g.rotate(0.07 * sin(t * 2.6)); K.F4.put(g, rvWing2(0), 24, -6, 0.33, 0.33, 0, a); g.restore(); } } });      // 변신하는 동안 등 뒤의 날개
[false, true].forEach(function (big) {
  K.reg('raven', big, { motion: big ? '붉은 눈 넷의 까마귀가 날개를 두 번 내리치기' : '검은 까마귀가 일어나 날개로 할퀴기',
    cast: function (c) { var B = start(c, '#5a3aa8', 'sink'), e = B[B.length - 1]; c.sfx('dark').sfx('wind'); c.rvAll = [c.fx('c4rv_smoke', { x: c.ux, y: c.uy, dur: e + 2 }), c.fx('c4rv_bird', { x: c.ux, y: c.uy, big: big, at: B.slice(1), end0: e + 1, dur: e + 2 })]; K.G.buzz(c, 14); },
    cancel: function (c) { (c.rvAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) { if (!i) return; (c.rvAll = c.rvAll || []).push(c.fx('c4rv_rake', { x: c.ux, y: c.uy, pts: w4pts(c, 8), fin: L, dur: L ? 0.8 : 0.5 })); if (L) c.fx('c4rv_rain', { x: c.ux, y: c.uy, big: big, eye: 1.3, dur: big ? 4.6 : 4 });
      c.boom('curse').sfx('wind').shake(L ? 0.44 : 0.26).stop(L ? 0.08 : 0.04).light(c.ux, c.uy, 50, '#8a5cff', 0.7, L ? 0.7 : 0.3); K.G.buzz(c, L ? [80, 40, 150] : 26); if (L) c.boom('quakeHit').flash('#5a3aa8', 0.05); } });
});

})();
