// 필살기 대개편 (sk2) 2번 몫, 첫 묶음: 스티브 로저스 · 토니 · 헐크 · 로키 · 클린트 · 스파이더맨 · 그루트 · 스트레인지 · 타노스 · 앤트맨 · 캐시 · 샘 · 호아킨
//   설계는 docs/sk2/design-2.json, 만드는 법은 docs/sk2/BUILD.md. 유명한 이의 얼굴과 몸은 그리지 않는다: 물건, 그림자, 동작으로
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2; if (!K) return;
// 고른 무리에게만 효과를 푼다 (밀기 · 표식까지 엔진 규칙 그대로)
function some(sim, u, st, L, eff) { L = L.filter(function (v) { return !v.dead; }); if (L.length && !u.dead && !sim.result) sim.resolve(u, st.sid, null, null, { eff: eff, vs: L }); }
function foes(sim, u, r) { return K.near(sim, u, r, u, true).sort(function (a, b) { return K.dist(u, a) - K.dist(u, b) || (a.id < b.id ? -1 : 1); }); }
var HUSH = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };      // 별 장면(stellar)이 깔던 옛 무기 그림까지 거둔다
function hero(id, spec) {
  spec.solo = HUSH; K.hero(id, spec); var w = DS.WI[id], a = DS.SKILLS[DS.wiUlt(id, false)], b = DS.SKILLS[DS.wiUlt(id, true)];
  if (w && w.sk) { w.sk.name = a.name; w.sk.desc = a.desc; if (w.sk.aw) { w.sk.aw.name = b.name; w.sk.aw.desc = b.desc; } }      // 위인 표의 이름과 설명도 함께 (t_scr 가 둘이 같은지 본다)
}
var Q = K.two = { some: some, foes: foes, hero: hero };      // 2번 몫의 다섯 파일이 함께 쓰는 손

// ═════════ 쓰임새 ═════════
// ── 스티브: 방패가 적에서 적으로 튕기다 손으로 돌아온다. 한 적은 한 번 던질 때 두 번까지 맞는다
function toss(name, N, per, every, m, end) {
  K.state(name, { every: every, k: 'sv_disc', tick: function (sim, u, st) {
    if (!st.plan) { st.cnt = {}; st.plan = []; }
    var last = st.at || u, best = null, bs = 1e9; if (st.n >= N) { K.off(sim, u, name); return; }
    sim.units.forEach(function (v) { if (v.dead || v.veil || v.side === u.side || v.side === 'neutral' || (st.cnt[v.id] || 0) >= per || K.dist(u, v) > 7) return; var d = K.dist(last, v), s = d * 10 + (st.cnt[v.id] || 0) * 25 + (st.lid === v.id ? 200 : 0); if (d <= 5 && (s < bs || (s === bs && v.id < best.id))) { bs = s; best = v; } });
    if (!best) { K.off(sim, u, name); return; }
    st.cnt[best.id] = (st.cnt[best.id] || 0) + 1; st.at = { x: best.x, y: best.y }; st.lid = best.id; st.n++; st.plan.push([best.x, best.y]); some(sim, u, st, [best], [{ t: 'dmg', m: m }]);
  }, end: function (sim, u, st, why) { if (why !== 'dead') end(sim, u, st); } });
}
toss('sv_toss', 9, 2, 0.12, 1.18, function (sim, u, st) { K.sub(sim, u, st.sid, u, { r: 2, aid: [{ t: 'buff', s: 'shd', m: 0.8, stat: 'atk', dur: 10 }] }); K.sub(sim, u, st.sid, u, { r: 4, eff: [{ t: 'taunt', dur: 5 }] }); });
toss('sv_toss2', 17, 4, 0.085, 0.86, function (sim, u, st) { K.sub(sim, u, st.sid, u, { r: 3, aid: [{ t: 'buff', s: 'shd', m: 1.2, stat: 'atk', dur: 12 }] }); K.sub(sim, u, st.sid, u, { r: 5, eff: [{ t: 'taunt', dur: 6 }] }); });
hero('stibu', { arch: 'chain', c: ['#4c84d8', '#142444', '#e8f2ff'],
  base: { name: '튕기고 받기', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.34], eff: [{ t: 'dmg', m: 1.18 }, { t: 'wState', s: 'sv_toss', dur: 2.4, to: 'self' }],
    desc: '방패를 던지면 적에서 적으로 열 번까지 튕긴다. 한 번에 110%, 한 적은 많아야 세 번. 튕길 적이 없으면 바로 돌아온다. 받아 든 방패로 둘레 2칸 아군에게 보호막(공격의 80%)을 주고 5초 동안 나를 노리게 한다.' },
  aw: { name: '다시 일어선다', tg: 'enemy', rng: [1, 5], side: 'enemy', fx: 'slash', ic: 'brace', beats: [0.34], eff: [{ t: 'dmg', m: 0.86 }, { t: 'wState', s: 'sv_toss2', dur: 2.6, to: 'self' }],
    desc: '방패가 더 빠르게 열여덟 번까지 튕긴다. 한 번에 75%, 한 적은 많아야 다섯 번. 돌아온 방패를 땅에 세워 둘레 3칸 아군에게 보호막(공격의 120%)을 주고 6초 동안 나를 노리게 한다.' } });

// ── 토니: 빈 갑옷들이 날아와 함께 쏜다
K.pet('tn_suit', { size: 1.3, name: '빈 갑옷', rise: 'tn_land', base: 'm_griffin', over: { rng: [2, 4], atk: 'arrow', kite: 2 }, sprite: 'sk2_tn_suit', c: ['#ff9a3c', '#5c1420', '#fff0b8'] });
hero('toni', { arch: 'legion', c: ['#ffb040', '#5c1420', '#fff6d8'],
  base: { name: '갑옷 두 벌 더', tg: 'tile', rng: [2, 6], area: 'r2', side: 'enemy', fx: 'meteor', ic: 'meteor', beats: [0.75], eff: [{ t: 'dmg', m: 1.65 }, { t: 'status', s: 'burn', dur: 6, p: 2 }, { t: 'wPet', pet: 'tn_suit', n: 2, dur: 12, k: 0.6, ka: 0.62, kh: 0.6 }],
    desc: '빈 갑옷 둘을 불러 셋이 함께 손바닥 빛을 쏜다. 2~6칸 밖, 둘레 2칸에 160%와 화상 6초. 빈 갑옷은 12초 남아 떠다니며 쏜다. 차고에 아직 많다.' },
  aw: { name: '차고 비우는 날', tg: 'tile', rng: [2, 6], area: 'r2', side: 'enemy', fx: 'meteor', ic: 'meteor', beats: [0.6, 0.95, 1.7], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 1.15, b: 2 }, { t: 'status', s: 'burn', dur: 8, p: 3, b: 2 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 2 }, { t: 'wPet', pet: 'tn_suit', n: 3, dur: 12, k: 0.6, ka: 0.62, kh: 0.6, b: 2 }],
    desc: '갑옷들이 둘러서서 두 번 쏘고, 가슴의 빛을 한데 모아 크게 쏜다. 둘레 2칸에 모두 195%, 화상과 표식 8초(받는 피해 +20%). 빈 갑옷 셋이 12초 남아 떠다니며 쏜다.' } });

// ── 헐크: 커져서 걸음마다 땅을 울린다. 맞을수록 더 커진다
function rage(name, r, m, dur) { K.state(name, { every: 2.4, k: 'hk_body', L: 0, took: function (sim, v, d, src, o, st) { if (st.v < 5 && !(o && (o.type === 'burn' || o.type === 'poison'))) st.v++; }, tick: function (sim, u, st) { st.n++; st.hitT = sim.t; K.sub(sim, u, st.sid, u, { r: r, eff: [{ t: 'dmg', m: m * (1 + st.v * 0.06) }] }); sim.emit({ t: 'sk2OrbitHit', id: u.id, ids: [] }); } }); }
rage('hk_rage', 2, 0.52, 10.1); rage('hk_rage2', 2, 0.74, 12.1);
hero('hunk', { arch: 'form', c: ['#6cc04c', '#1c3c18', '#e8ffc0'],
  base: { name: '커지는 화', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.62], eff: [{ t: 'dmg', m: 1.4 }, { t: 'knock', n: 1 }, { t: 'wState', s: 'hk_rage', dur: 10.1, to: 'self' }, { t: 'wForm', dur: 10, r: 1, k: 'hk_none', hit: [{ t: 'dmg', m: 0.1 }] }],
    desc: '악! 몸이 커지는 것이다! 땅을 내리쳐 둘레 2칸에 110%, 한 칸 밀어낸다. 10초 동안 커진 채로 2초 남짓마다 땅을 울려 30%, 평타도 곁의 적까지 때린다. 맞을 때마다 조금씩 더 커진다.' },
  aw: { name: '계산이 끝났다', tg: 'self', area: 'r2', side: 'enemy', fx: 'quake', ic: 'brace', beats: [0.6, 1.25], eff: [{ t: 'dmg', m: 1.0 }, { t: 'dmg', m: 1.55, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }, { t: 'wState', s: 'hk_rage2', dur: 12.1, to: 'self', b: 1 }, { t: 'wForm', dur: 12, r: 1, k: 'hk_none', hit: [{ t: 'dmg', m: 0.12 }], b: 1 }],
    desc: '악! 계산이 끝난 것이다! 자로 잰 자리를 두 번 내리쳐 둘레 2칸에 모두 160%, 두 칸 밀고 6초 느리게 한다. 12초 동안 커진 채로 2초 남짓마다 땅을 울려 30%. 맞을 때마다 더 커진다.' } });

// ── 로키: 가짜와 자리를 바꾼다. 가짜는 사라질 때 초록 연기로 터진다
K.pet('rk_fake', { name: '초록 가짜', base: 'm_sword', clone: true, sprite: 'sk2_rk_fake', c: ['#58d878', '#0c3420', '#e0ffd8'], end: { r: 1, eff: [{ t: 'status', s: 'slow', dur: 3 }], k: 'rk_puff', dur: 0.8 } });
hero('rokki', { arch: 'clone', c: ['#58d878', '#0c3420', '#e8ffd8'],
  base: { name: '어느 쪽이 나일까', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.55], eff: [{ t: 'dmg', m: 1.8 }, { t: 'wPet', pet: 'rk_fake', n: 2, dur: 18, k: 0.7, ka: 0.66, kh: 0.9, kd: 1.1 }, { t: 'wSwap' }],
    desc: '창을 휘둘러 둘레 적에게 180%. 18초 동안 싸울 가짜 둘을 세우고 그 하나와 자리를 바꾼다. 가짜는 사라질 때 초록 연기로 터져 곁의 적을 3초 느리게 한다.' },
  aw: { name: '장례식은 다음에', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.5, 1.05, 1.4], eff: [{ t: 'dmg', m: 0.5 }, { t: 'dmg', m: 0.7, b: 1 }, { t: 'dmg', m: 1.15, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'wPet', pet: 'rk_fake', n: 3, dur: 22, k: 0.75, ka: 0.7, kh: 0.9, kd: 1.1, b: 1 }, { t: 'wSwap', b: 2 }],
    desc: '쓰러진 척하다 웃으며 일어난다. 둘레 적을 세 번 쳐 모두 210%, 게이지를 30 깎는다. 22초 동안 싸울 가짜 셋을 세우고 하나와 자리를 바꾼다. 가짜는 사라질 때 터져 곁의 적을 느리게 한다.' } });

// ── 클린트: 다섯 대가 저마다 휘어 제 짝을 찾는다
hero('klintu', { arch: 'barrage', c: ['#a878f0', '#281848', '#f0e8ff'],
  base: { name: '한 활에 다섯 대', tg: 'multi', area: 'single', n: 5, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.62, 1.05], eff: [{ t: 'dmg', m: 0.92 }, { t: 'dmg', m: 0.92, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '등을 돌린 채 화살 다섯 대를 한꺼번에 쏜다. 화살이 저마다 휘어 적 다섯에게 따로 꽂힌다. 두 차례 모두 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다.' },
  aw: { name: '마지막 한 대는 하늘로', tg: 'multi', area: 'single', n: 5, side: 'enemy', fx: 'arrow', ic: 'volley', beats: [0.55, 0.9, 1.95], eff: [{ t: 'dmg', m: 0.74 }, { t: 'dmg', m: 0.74, b: 1 }, { t: 'dmg', m: 1.05, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 2 }, { t: 'status', s: 'burn', dur: 6, p: 2, b: 2 }],
    desc: '적 다섯에게 두 차례 쏘고 한 대는 하늘로 올린다. 셋을 세면 돌아온 화살이 꽂힌 촉을 모두 터뜨린다. 모두 더해 200%, 화상 6초. 표식으로 10초 동안 피해를 25% 더 받게 한다.' } });

// ── 스파이더맨: 줄로 엮어 한데 당긴다
hero('pito', { arch: 'gather', c: ['#f05048', '#38101c', '#ffffff'],
  base: { name: '한 묶음으로', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.5, 1.05], eff: [{ t: 'dmg', m: 0.85, type: 'magic', stat: 'mix' }, { t: 'wPullTo', r: 3, n: 2, b: 1 }, { t: 'dmg', m: 1.08, type: 'magic', stat: 'mix', b: 1 }, { t: 'status', s: 'slow', dur: 8, b: 1 }, { t: 'gauge', v: -30, b: 1 }],
    desc: '둘레 3칸 적마다 거미줄을 붙이고, 한 손에 모아 쥐고 휙 당긴다. 모두 기공 180%, 적을 두 칸 끌어모아 8초 느리게 하고 게이지를 30 깎는다. 숙제는 아직 안 했다.' },
  aw: { name: '천장부터 바닥까지', tg: 'self', area: 'r3', side: 'enemy', fx: 'chi', ic: 'gust', beats: [0.5, 0.85, 1.75], eff: [{ t: 'dmg', m: 0.62, type: 'magic', stat: 'mix' }, { t: 'wPullTo', r: 3, n: 2, b: 1 }, { t: 'dmg', m: 0.62, type: 'magic', stat: 'mix', b: 1 }, { t: 'wHold', dur: 0.8, b: 1 }, { t: 'dmg', m: 1.32, type: 'magic', stat: 'mix', b: 2 }, { t: 'status', s: 'slow', dur: 10, b: 2 }, { t: 'gauge', v: -40, b: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 2 }],
    desc: '둘레 3칸 적을 그물로 끌어모아 번쩍 들었다가 떨어뜨린다. 세 번 모두 기공 225%, 10초 느리게 하고 게이지를 40 깎는다. 둘레 3칸 아군은 게이지 +20.' } });

// ── 그루트: 묘목을 심어 두면 자라며 살린다
K.pet('gr_sprout', { size: 1.35, name: '묘목', base: 'm_sister', still: true, idle: true, sprite: 'sk2_gr_sprout', hp: 0.8, c: ['#8cc850', '#3c2814', '#f0ffc0'], rise: 'gr_rise', pulse: { every: 2.4, r: 3, aid: [{ t: 'heal', m: 0.2 }], k: 'gr_seed', dur: 1 } });
hero('grut', { arch: 'turret', c: ['#8cc850', '#4c3018', '#f0ffc0'],
  base: { name: '작은 화분 하나', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.8], eff: [{ t: 'heal', m: 0.75 }, { t: 'buff', s: 'def', p: 20, dur: 10 }, { t: 'gauge', v: 20 }, { t: 'wPet', pet: 'gr_sprout', n: 1, dur: 10, k: 0.6, kh: 0.8 }],
    desc: '땅에 묘목을 심는다. 모든 아군을 마공의 75%만큼 회복하고 방어를 10초 동안 20% 올리며 게이지 +20. 묘목은 10초 동안 둘레 3칸 아군을 네 번, 20%씩 더 회복한다. 할 말은 하나뿐이다.' },
  aw: { name: '숲이 되는 중', tg: 'self', area: 'all', side: 'ally', fx: 'heal', ic: 'lamp', beats: [0.9, 1.5], eff: [{ t: 'heal', m: 0.72 }, { t: 'cleanse' }, { t: 'buff', s: 'def', p: 25, dur: 12 }, { t: 'gauge', v: 30, b: 1 }, { t: 'wPet', pet: 'gr_sprout', n: 3, dur: 5, k: 0.6, kh: 0.8, b: 1 }],
    desc: '가지를 엮어 모두를 덮는다. 모든 아군을 마공의 70%만큼 회복하고 상태 이상을 푼다. 방어를 12초 동안 25% 올리고 게이지 +30. 묘목 셋이 5초 동안 둘레 3칸 아군을 20%씩 거듭 회복한다.' } });

// ── 스트레인지: 발밑의 문으로 빠진 적이 하늘의 문에서 떨어진다. 각성은 처음 자리로 되감는다
K.state('tr_spot', { every: 0.02, tick: function (sim, v, st) { if (!st.p) st.p = [v.x, v.y]; }, end: function (sim, v, st, why) {
  if (why === 'dead' || !st.p || v.dead || v.role === 'boss' || v.big) return; var x = st.p[0], y = st.p[1], fx = v.x, fy = v.y; if ((x === fx && y === fy) || sim.occ[y * sim.w + x] || !sim.pass(v.mt || 'foot', x, y)) return;
  sim.moveTo(v, x, y); sim.emit({ t: 'blink', id: v.id, x: x, y: y, from: [fx, fy], to: [x, y] }); } });
hero('toru', { arch: 'time', c: ['#ff9830', '#401808', '#fff0c0'],
  base: { name: '발밑의 문', tg: 'tile', rng: [1, 6], area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.75, 1.45], eff: [{ t: 'dmg', m: 0.97, type: 'magic' }, { t: 'dmg', m: 1.38, type: 'magic', b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }, { t: 'knock', n: 1, b: 1 }],
    desc: '적의 발밑과 하늘에 문을 연다. 빠진 적이 하늘에서 떨어지기를 두 번. 6칸 안, 둘레 2칸에 모두 마법 220%, 6초 느리게 하고 한 칸 밀어낸다.' },
  aw: { name: '다시, 처음부터', tg: 'tile', rng: [1, 6], area: 'r2', side: 'enemy', fx: 'holy', ic: 'sun', beats: [0.7, 1.25, 2.1], eff: [{ t: 'dmg', m: 0.86, type: 'magic' }, { t: 'wState', s: 'tr_spot', dur: 1, half: 0 }, { t: 'dmg', m: 0.98, type: 'magic', b: 1 }, { t: 'knock', n: 1, b: 1 }, { t: 'dmg', m: 1.4, type: 'magic', b: 2 }, { t: 'status', s: 'slow', dur: 8, b: 2 }, { t: 'gauge', v: -30, b: 2 }, { t: 'knock', n: 2, b: 2 }],
    desc: '두 번 떨어뜨린 뒤 손목을 거꾸로 돌려 적을 처음 자리로 되감고, 한 번 더 떨어뜨린다. 둘레 2칸에 모두 마법 290%, 8초 느리게 하고 게이지를 30 깎고 두 칸 밀어낸다.' } });

// ── 타노스: 번갈아 고른 절반만 크게 맞는다
function halves(sim, u, st, r) { var L = foes(sim, u, r), A = [], B = [], s = sim.rand() < 0.5 ? 0 : 1; if (L.length === 1) return [L, []]; L.sort(function (a, b) { return a.x - b.x || a.y - b.y; }).forEach(function (v, i) { (i % 2 === s ? A : B).push(v); }); return [A, B]; }
function dust(sim, u, st, L, m) { L.forEach(function (v) { K.put(sim, v, 'ts_dust', { dur: 0.9, by: u, sid: st.sid }); }); some(sim, u, st, L, [{ t: 'dmg', m: m, type: 'magic' }]); }
K.state('ts_dust', { k: 'ts_ash' });
K.state('ts_half', { end: function (sim, u, st, why) { if (why === 'dead') return; var H = halves(sim, u, st, 3); dust(sim, u, st, H[0], H[1].length ? 1.95 : 1); } });
K.state('ts_both', { every: 0.05, tick: function (sim, u, st) { if (!st.H) st.H = halves(sim, u, st, 3); if (!st.n) { st.n = 1; dust(sim, u, st, st.H[0], 1.95); } }, end: function (sim, u, st, why) { if (why !== 'dead' && st.H) dust(sim, u, st, st.H[1], 1.95); } });
hero('tanosu', { arch: 'trick', c: ['#b070f0', '#241038', '#ffe49c'],
  base: { name: '반만', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.7], eff: [{ t: 'dmg', m: 1, type: 'magic' }, { t: 'gauge', v: -40 }, { t: 'wState', s: 'ts_half', dur: 0.12, to: 'self' }],
    desc: '손가락을 튕긴다. 둘레 3칸 적에게 마법 100%, 게이지를 40 깎는다. 그 가운데 꼭 절반은 재처럼 흩날리며 195%를 더 맞는다. 누가 걸릴지는 나도 모른다.' },
  aw: { name: '남은 반도', tg: 'self', area: 'r3', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.65, 1.75], eff: [{ t: 'dmg', m: 0.3, type: 'magic' }, { t: 'wState', s: 'ts_both', dur: 1.12, to: 'self' }, { t: 'dmg', m: 0.45, type: 'magic', b: 1 }, { t: 'gauge', v: -55, b: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20, b: 1 }],
    desc: '두 번 튕긴다. 첫 번은 절반, 둘째 번은 남은 절반이 크게 맞아 둘레 3칸 적마다 마법 250%. 게이지를 55 깎고, 표식으로 8초 동안 피해를 20% 더 받게 한다. 이제 똑같다.' } });

// ── 앤트맨: 개미 떼가 적을 떠메고 간다
K.pet('sk_ants', { name: '개미 떼', base: 'm_lancer', over: { mt: 'foot', atk: 'melee', mv: 0.8, tags: [] }, sprite: 'sk2_sk_ants', bare: true, hp: 0.8, c: ['#c86848', '#1c1014', '#ffe0a0'], on: ['slow', 2, 0], rise: 'sk_pour' });
hero('skat', { arch: 'legion', c: ['#e05848', '#1c1014', '#ffe8b0'],
  base: { name: '이사 가는 개미들', tg: 'dir', len: 6, ride: 'split', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.5], eff: [{ t: 'dmg', m: 1.8 }, { t: 'knock', n: 1 }, { t: 'status', s: 'mark', dur: 8, p: 20 }, { t: 'wPet', pet: 'sk_ants', n: 2, dur: 10, k: 0.5, ka: 0.56, kh: 0.6 }],
    desc: '아주 작아져 개미 떼와 함께 직선 6칸을 휩쓴다. 180%, 한 칸 떠메어 옮기고 표식으로 8초 동안 피해를 20% 더 받게 한다. 개미 떼 둘이 10초 남아 달라붙어 깨문다.' },
  aw: { name: '개미보다 조금 큰', tg: 'dir', len: 6, ride: 'split', dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.5, 1.2], eff: [{ t: 'dmg', m: 0.75 }, { t: 'dmg', m: 1.6, b: 1 }, { t: 'knock', n: 2, b: 1 }, { t: 'status', s: 'slow', dur: 6, b: 1 }, { t: 'wPet', pet: 'sk_ants', n: 3, dur: 10, k: 0.5, ka: 0.58, kh: 0.6 }],
    desc: '개미 떼가 직선 6칸의 적을 붙잡아 두면 갑자기 집채만 해져 깔고 앉는다. 모두 235%, 두 칸 밀고 6초 느리게 한다. 개미 떼 셋이 10초 남아 깨문다. 본인이 더 놀란다.' } });

// ── 캐시: 한 걸음마다 커져서 길이 넓어진다
hero('cassie', { arch: 'dash', c: ['#c070e8', '#2c1444', '#ffe8ff'],
  base: { name: '한 걸음에 한 뼘', tg: 'dir', len: 5, fan: 1, ride: null, dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.42, 0.85], eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 1.42, b: 1 }, { t: 'knock', n: 2, b: 1 }],
    desc: '달릴수록 커져서 발자국도 커진다. 직선 5칸을 밟는데 앞으로 갈수록 옆 칸까지 넓어진다. 두 번 모두 240%, 두 칸 밀어낸다. 멈추는 법은 아직 배우는 중이다.' },
  aw: { name: '나 좀 봐', tg: 'dir', len: 5, fan: 1, ride: null, dash: true, side: 'enemy', fx: 'charge', ic: 'hoof', beats: [0.4, 0.8, 1.35, 1.75], eff: [{ t: 'dmg', m: 0.6 }, { t: 'dmg', m: 0.76, b: 1 }, { t: 'dmg', m: 0.76, b: 2 }, { t: 'dmg', m: 1.12, b: 3 }, { t: 'knock', n: 2, b: 3 }, { t: 'status', s: 'slow', dur: 7, b: 3 }],
    desc: '커진 채로 달려갔다가 온 길을 되밟는다. 앞으로 갈수록 넓어지는 직선 5칸을 네 번 밟아 모두 320%. 두 칸 밀고 7초 느리게 한다. 아빠보다 크다.' } });

// ── 샘: 날개를 접어 동료를 덮고, 막은 만큼 달아오른 깃을 쏜다
function wings(name, r, m, hot, push) { K.state(name, { every: 0.5, k: 'sm_dome', end: function (sim, u, st, why) { if (why === 'dead') return; K.near(sim, u, 3, u, false).forEach(function (v) { var c = K.has(v, 'sm_under'); if (c) { st.v += c.n; } }); K.sub(sim, u, st.sid, u, { r: r, eff: [{ t: 'dmg', m: m + Math.min(5, st.v) * hot }], push: push }); } }); }
wings('sm_wing', 3, 1.42, 0.05, 1); wings('sm_wing2', 3, 1.42, 0.06, 0);
K.state('sm_under', { took: function (sim, v, d, src, o, st) { st.n++; } });
hero('sam', { arch: 'counter', c: ['#d85048', '#34141c', '#f4f0f0'],
  base: { name: '날개 우산', tg: 'self', area: 'r2', side: 'enemy', fx: 'dive', ic: 'dive', beats: [0.4], eff: [{ t: 'dmg', m: 1.0 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 0.6, stat: 'atk', dur: 10, to: 'ally', r: 2 }, { t: 'wState', s: 'sm_under', dur: 2.8, to: 'ally', r: 2 }, { t: 'wState', s: 'sm_wing', dur: 2.4, to: 'self' }],
    desc: '동료들 사이로 내려앉으며 둘레 2칸에 90%, 한 칸 밀고 날개로 덮어 둘레 2칸 아군에게 보호막(공격의 60%)을 준다. 잠시 뒤 날개를 펴 달아오른 깃을 쏜다. 둘레 3칸에 135%, 막아 낸 만큼 더 세다.' },
  aw: { name: '잔소리하는 날개', tg: 'self', area: 'r2', side: 'enemy', fx: 'dive', ic: 'dive', beats: [0.4], eff: [{ t: 'dmg', m: 1.1 }, { t: 'knock', n: 1 }, { t: 'buff', s: 'shd', m: 1, stat: 'atk', dur: 12, to: 'ally', r: 3 }, { t: 'wState', s: 'sm_under', dur: 3, to: 'ally', r: 3 }, { t: 'wState', s: 'sm_wing2', dur: 2.2, to: 'self' }, { t: 'wState', s: 'sm_disc', dur: 2.65, to: 'self' }],
    desc: '내려앉으며 둘레 2칸에 100%, 둘레 3칸 아군에게 보호막(공격의 100%)을 준다. 날개를 펴면 깃이 3칸까지 퍼져 130%, 막아 낸 만큼 더 세다. 끝으로 방패를 돌려 60%, 한 칸씩 밀어낸다.' } });
K.state('sm_disc', { end: function (sim, u, st, why) { if (why !== 'dead') K.sub(sim, u, st.sid, u, { r: 4, eff: [{ t: 'dmg', m: 0.7 }], push: 1 }); } });

// ── 호아킨: 서투르게 떨어져 세 번 튕긴다. 각성은 한 번에 내려선다
hero('joaquin', { arch: 'fall', c: ['#48b0e8', '#102c44', '#fff0a8'],
  base: { name: '착지는 연습 중', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [0.7, 1.05, 1.4], eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.62, b: 1 }, { t: 'dmg', m: 0.78, b: 2 }, { t: 'status', s: 'mark', dur: 10, p: 25, b: 2 }, { t: 'gauge', v: 20, to: 'ally', r: 3, b: 2 }],
    desc: '하늘에서 서투르게 떨어져 튕기고, 구르고, 미끄러진다. 적 넷에게 세 번 모두 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 본인은 멀쩡하다.' },
  aw: { name: '착지까지 완벽', tg: 'multi', area: 'single', n: 4, side: 'enemy', fx: 'arrow', ic: 'gust', beats: [1.0, 1.4], eff: [{ t: 'dmg', m: 1.55 }, { t: 'dmg', m: 0.85, b: 1 }, { t: 'status', s: 'mark', dur: 12, p: 30, b: 1 }, { t: 'gauge', v: 30, to: 'ally', r: 3, b: 1 }, { t: 'blink', b: 1 }],
    desc: '이번에는 한 무릎과 한 주먹으로 정확히 내려선다. 적 넷에게 150%, 퍼지는 먼지 고리로 70% 더. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, el = A.el;
  A.add('sk2_tn_suit', { g: 'pet', rim: '#ffd890', glow: function (g) { A.halo(g, 32, 34, 25, '#ffb040', 0.32); }, draw: function (g, pose, st) {      // 속이 빈 붉은 갑옷: 관절과 눈에서 빛이 샌다
    var R = '#c83028', D = '#7c1820', G = '#f0b848', E = '#fff4c0', f = pose === 'atk' || pose === 'cast', b = st === 1 ? -1.5 : st === 2 ? 1.5 : 0;
    if (pose === 'die') { P(g, V([12, 58, 24, 50, 40, 52, 52, 58, 32, 62]), D, 2, 0.6); P(g, el(26, 52, 6, 5), R, 1, 0.6); dot(g, 26, 52, 1.6, G); return; }
    A.lean(g, pose, -0.08, function () {
      [27, 37].forEach(function (x, i) { P(g, V([x - 1.6, 56 + b * (i ? 1 : -1), x + 1.6, 56 + b * (i ? 1 : -1), x, 64 + b * (i ? 1 : -1)]), E, 0, 0, 0); P(g, cap(x, 42, x + (i ? 1 : -1), 53, 3.6), R, 1.4, 0.8); P(g, V([x - 3.6, 50, x + 3.6, 50, x + 3, 56, x - 3, 56]), G, 1, 0.8); });
      P(g, V([22, 25, 42, 25, 38, 43, 26, 43]), R, 3, 1.2); P(g, V([26, 38, 38, 38, 36, 44, 28, 44]), D, 1, 0.4); dot(g, 32, 31, 3.6, G); dot(g, 32, 31, 2.4, E);
      P(g, el(19, 26, 5.6, 5), R, 2, 1.2); P(g, el(45, 26, 5.6, 5), R, 2, 1.2);
      P(g, cap(17, 30, 16, 40, 2.8), G, 1, 0.8); P(g, cap(16, 41, 19, 48, 3), R, 1, 0.8);
      if (f) { P(g, cap(46, 28, 54, 28, 3), G, 1, 0.8); P(g, el(57, 28, 3.6, 4), R, 1, 0.8); dot(g, 60, 28, 3, E); } else { P(g, cap(47, 30, 48, 40, 2.8), G, 1, 0.8); P(g, cap(48, 41, 45, 48, 3), R, 1, 0.8); dot(g, 45, 49, 1.6, E); }
      P(g, V([25, 10, 39, 10, 40, 18, 36, 24, 28, 24, 24, 18]), R, 2.4, 1.2); P(g, V([27, 14, 37, 14, 37, 19, 34.6, 23, 29.4, 23, 27, 19]), G, 1.2, 1); line(g, [28, 17.4, 31, 17.8], E, 1.8); line(g, [33, 17.8, 36, 17.4], E, 1.8);
    });
  } });
  A.add('sk2_rk_fake', { g: 'pet', rim: '#80ffa0', draw: function (g, pose) {      // 부른 이의 모습을 못 읽을 때만 쓰인다: 뿔 달린 초록 그림자
    var C = '#1c5c38', L = '#58d878'; if (pose === 'die') { P(g, B([12, 60, 20, 54, 32, 53, 46, 54, 52, 60, 32, 63]), L, 1, 0.4); return; }
    A.lean(g, pose, 0.14, function () { P(g, V([20, 58, 26, 26, 38, 26, 46, 58, 32, 54]), C, 2, 1); P(g, el(32, 19, 6, 7), L, 1.6, 1); P(g, V([27, 14, 20, 2, 30, 11]), '#e8c860', 1, 0.6); P(g, V([37, 14, 44, 2, 34, 11]), '#e8c860', 1, 0.6); line(g, pose === 'atk' ? [34, 36, 62, 32] : [48, 58, 50, 6], '#e0ffd8', 2); });
  } });
  A.add('sk2_gr_sprout', { g: 'pet', rim: '#e0ffa0', draw: function (g, pose, st) {      // 동그란 나무 몸, 점 눈 둘, 두 잎
    var T = '#8c5c34', D = '#5c3820', G = '#7cc048', L = '#b8e870', s = st === 1 ? -1.5 : st === 2 ? 1.5 : 0, up = pose === 'cast' || pose === 'atk' ? -3 : 0;
    if (pose === 'die') { P(g, V([20, 58, 44, 54, 46, 60, 22, 62]), T, 1, 0.6); P(g, el(48, 54, 5, 3), G, 1, 0.6); return; }
    [[24, 58, 14, 61], [40, 58, 50, 61], [32, 59, 32, 63]].forEach(function (q) { P(g, cap(q[0], q[1], q[2], q[3], 2.2), D, 1, 0.4); });
    P(g, B([22, 58, 21, 40, 26, 30, 38, 30, 43, 40, 42, 58, 32, 61]), T, 3, 1.4); line(g, [26, 40, 27, 55], D, 1.1); line(g, [38, 38, 37, 54], D, 1.1);
    dot(g, 28, 43, 2.2, '#1c1410'); dot(g, 36, 43, 2.2, '#1c1410'); dot(g, 28.6, 42.2, 0.8, '#ffffff'); dot(g, 36.6, 42.2, 0.8, '#ffffff'); line(g, [30.6, 48.4, 32, 49.4, 33.6, 48.4], D, 1.1);
    P(g, cap(22, 44, 13 + s, 38 + up, 1.9), T, 1, 0.6); P(g, cap(42, 44, 51 + s, 38 + up, 1.9), T, 1, 0.6); P(g, el(12 + s, 36 + up, 4, 2.6), G, 1, 0.8); P(g, el(52 + s, 36 + up, 4, 2.6), G, 1, 0.8);
    P(g, cap(32, 31, 32 + s * 0.5, 21 + up, 1.6), G, 1, 0.6); P(g, V([32, 22 + up, 14, 20 + up, 11, 9 + up, 25, 10 + up]), G, 2, 1.2); P(g, V([32, 22 + up, 50, 20 + up, 53, 9 + up, 39, 10 + up]), L, 2, 1.2);
  } });
  A.add('sk2_sk_ants', { g: 'pet', rim: '#ffb070', draw: function (g, pose, st) {      // 한 덩어리로 움직이는 개미 스무 마리. 맨 앞 하나는 크고, 등에 깨알만 한 기수
    var C = '#3c2420', L = '#8c5440', i, q; function ant(x, y, s) { [-1, 0, 1].forEach(function (k) { line(g, [x + k * 3 * s, y, x + (k * 3 + (k || 0.6) * 1.6) * s, y + 4.6 * s], C, 1); }); P(g, el(x - 4 * s, y - 0.6 * s, 3.4 * s, 2.6 * s), C, 1, 0.8, 0.6); P(g, el(x, y, 2.2 * s, 1.8 * s), L, 0.6, 0.6, 0.6); P(g, el(x + 3.6 * s, y - 0.8 * s, 2.4 * s, 2.2 * s), C, 0.8, 0.8, 0.6); line(g, [x + 4.6 * s, y - 2.6 * s, x + 7 * s, y - 5.4 * s, x + 8.6 * s, y - 4.6 * s], L, 0.9); }
    var a = pose === 'atk' ? 5 : 0; for (i = 0; i < 13; i++) { q = i / 13 * 6.283 + 0.4; ant(30 + Math.cos(q) * (12 + i % 3 * 6) + (i % 2 ? a : 0), 50 + Math.sin(q) * (4 + i % 3 * 2.6) + ((i + st) % 2) * 1.2, pose === 'die' ? 0.6 : 0.85); }
    if (pose === 'die') return; ant(38 + a, 44 - (st === 1 ? 1 : 0), 1.9); P(g, V([36 + a, 40, 40 + a, 40, 39.4 + a, 34, 36.6 + a, 34]), '#c83830', 0.8, 0.6); P(g, el(38 + a, 31.6, 2.6, 2.8), '#c8ccd8', 0.8, 0.8); dot(g, 39 + a, 31.6, 0.9, '#ff5040');
  } });
})();

var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리
// 역광 그림자: 모양들을 먼저 빛나는 테로, 다음에 어둡게 채운다. S = [['p', 점들] · ['d', x, y, a, b] · ['l', 점들, 굵기]]
function sil(g, S, C, R, w) { [0, 1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
var putN = 0; function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); putN++; try { fn(); } finally { putN--; g.restore(); } if (!putN) g.globalAlpha = 1; }      // 겹쳐 쓰면 바깥의 옅기를 지킨다
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function pals(c, n) { var V = c.V, Q = [], id, w; for (id in V.vu) { w = V.vu[id]; if (Q.length < n && w.u && !w.u.dead && !(w.dying >= 0) && c.u && w.u.side === c.u.side && c.vis(w.x, w.y)) Q.push([w.x, w.y, id]); } return Q; }      // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function volt(g, P, w, core, rim, a) { [[3, rim, 0.25], [1.5, rim, 1], [0.7, core, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[1]; band(g, P, function (q) { return w * m[0] * (1 - q * 0.8); }); }); }
function zig(x0, y0, x1, y1, n, amp, sd, k) { var P = [], i, d = Math.hypot(x1 - x0, y1 - y0) || 1, j; for (i = 0; i <= n; i++) { j = i && i < n ? ((i % 2 ? 1 : -1) * (0.45 + hs(i + k * 13, sd) * 0.55)) * amp : 0; P.push([x0 + (x1 - x0) * i / n - (y1 - y0) / d * j, y0 + (y1 - y0) * i / n + (x1 - x0) / d * j]); } return P; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리
// 승패가 나면 그림 시계가 멎는다: 남은 조각이 화면에 얼어붙지 않게 그 순간부터 그리지 않는다 (t_impactend)
function kind(name, spec) { var d = spec.src = spec.draw; spec.draw = function (g, p, f, time, V) { if (V.sim && V.sim.result) return; return d.apply(this, arguments); }; return X.kind(name, spec); }
function st(V, p, n) { var w = V.vu && V.vu[p.tid]; return w && w.u && w.u.sk2S && w.u.sk2S[n] || null; }      // 화면이 엔진의 상태를 읽는다 (고치지 않는다)
Q.b = { kind: kind, sg: sg, pts: pts, poly: poly, ell: ell, disc: disc, band: band, bf: bf, pk: pk, dk: dk, lim: lim, sil: sil, kn: kn, put: put, star4: star4, con: con, marks: marks, mid: mid, pals: pals, bits: bits, trail: trail, at: at, volt: volt, zig: zig, puffs: puffs, st: st, hs: hs, u01: u01, out: out, sin: sin, cos: cos, PI: PI, max: max, min: min, W: W, X: X, U: U };
// 둘레에 놓기: 둥글게 벌여 놓은 자리를 뒤에서 앞 순서로 준다 (b0ring). 구운 그림을 밑동에 맞춰 찍기 (b0stamp)
// 시간 감기: 큰 장면이 첫 1초 안에 다 펼쳐지게 한다 (warp 은 그림의 시계, unw 는 소리와 진동의 때)
Q.b.warp = function b0warp(t, B) { B = B || 1; return t < 1 ? t * B : t + B - 1; }; Q.b.unw = function b0unw(d, B) { return d < B ? d / B : d - B + 1; };
Q.b.ring = function b0ring(x, y, n, rx, ry, a0) { var I = [], k; for (k = 0; k < n; k++) { var b = k / n * PI * 2 + (a0 || 0); I.push([x + cos(b) * rx, y + sin(b) * ry, k]); } return I.sort(function (A, B) { return A[1] - B[1]; }); };
Q.b.stamp = function b0stamp(g, im, x, y, ox, oy, rot, sx, sy, a) { if (!im || a <= 0) return; g.save(); if (a != null) g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.translate(x, y); if (rot) g.rotate(rot); g.scale(sx, sy == null ? sx : sy); g.drawImage(im, -ox, -oy); g.restore(); };
function reg(id, big, o) { K.reg(id, big, o); }
function two(id, fn) { fn(id, false, DS.SKILLS[DS.wiUlt(id, false)].beats); fn(id, true, DS.SKILLS[DS.wiUlt(id, true)].beats); }

// 한 번만 구워 두는 작은 그림 (w × h, 그리는 손 fn(q)). 두 번째부터는 그대로 돌려준다
var a2SP = (K.G && K.G.store ? K.G.store() : {});      // 공용 창고: 오래 안 쓴 것은 버린다
function a2bake(k, w, h, fn) { if (a2SP[k]) return a2SP[k]; if (typeof document === 'undefined') return null; var cv = document.createElement('canvas'); cv.width = w; cv.height = h; fn(cv.getContext('2d')); return (a2SP[k] = cv); }
function a2scr(V) { var k = V.k || 2; return { x: V.cam.x, y: V.cam.y, w: V.W / k, h: V.H / k, top: V.cam.y + 58 / k }; }      // 지금 보이는 화면 (싸움터 픽셀)
Q.b.bake = a2bake; Q.b.scr = a2scr;
// 지평선을 푸는 안개: 가로로 번진 옅은 띠와 들쭉날쭉한 풀 그림자
function a2seam(g, S, by, c, a, t) { var i, gr = g.createLinearGradient(0, by - 15, 0, by + 20); gr.addColorStop(0, c + '00'); gr.addColorStop(0.42, c + 'd0'); gr.addColorStop(1, c + '00'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(S.x - 4, by - 15, S.w + 8, 35); for (i = 0; i < 9; i++) { var cx = S.x + ((i * 0.137 + 0.04 * sin(t * 0.3 + i)) % 1) * S.w, rw = 26 + 24 * hs(i, 3); disc(g, c + '30', cx, by + 2 + 5 * (hs(i, 5) - 0.5), rw, 6 + 4 * hs(i, 7)); } }
function a2edge(g, S, a) { var w = S.w * 0.13, h = S.h * 0.08; [[S.x - 4, 0, S.x + w, 0, S.x - 4, S.y - 4, w + 4, S.h + 8], [S.x + S.w + 4, 0, S.x + S.w - w, 0, S.x + S.w - w, S.y - 4, w + 4, S.h + 8], [0, S.y - 4, 0, S.y + h, S.x - 4, S.y - 4, S.w + 8, h + 4], [0, S.y + S.h + 4, 0, S.y + S.h - h, S.x - 4, S.y + S.h - h, S.w + 8, h + 4]].forEach(function (o) { var gr = g.createLinearGradient(o[0], o[1], o[2], o[3]); gr.addColorStop(0, '#080610c0'); gr.addColorStop(1, '#08061000'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(o[4], o[5], o[6], o[7]); }); }
Q.b.seam = a2seam; Q.b.edge = a2edge;
// 각성의 먼 그림자 (L0): 바닥은 깔지 않고 위쪽에만 풍경을 옅게 비추며 아래로 풀린다. 란 · 미카사 · 발키리 셋만 쓴다. o = { sky, bake(q) 440×220, mv(g, G, S, t, x, y, by, a, p, V) }
function a2scene(name, o) { kind(name, { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), a = u01(el / 0.4) * (1 - u01((el - p.dur + 1) / 1)), by = y - 26, t = V.calmN ? 0.4 : G.t(V, time), W2 = S.w + 16, H2 = min(W2 / 2, by - S.top + 12), h0 = by - H2 - S.y, im = a2bake(name, 440, 220, function (q) { o.bake(q); q.globalCompositeOperation = 'destination-in'; var m = q.createLinearGradient(0, 0, 0, 220); m.addColorStop(0, '#000'); m.addColorStop(0.5, '#000000d0'); m.addColorStop(1, '#00000000'); q.fillStyle = m; q.fillRect(0, 0, 440, 220); }), gr = g.createLinearGradient(0, S.y, 0, by); if (!im) return; g.save(); gr.addColorStop(0, o.sky[0] + 'e0'); gr.addColorStop(0.45, o.sky[1] + 'a0'); gr.addColorStop(1, o.sky[2] + '00'); g.globalAlpha = a * 0.8; g.fillStyle = gr; g.fillRect(S.x - 4, S.y - 4, S.w + 8, by - S.y + 4); g.globalAlpha = a * 0.72; g.imageSmoothingEnabled = true; g.drawImage(im, S.x - 8, by - H2 + (1 - G.out(el / 0.5)) * 18, W2, H2); if (o.mv) o.mv(g, G, S, t, x, y, by, a, p, V); g.restore(); g.globalAlpha = 1;
} }); }
Q.b.scene = a2scene;
// ───────── 스티브 로저스 ─────────
var SV = { ink: '#142444', blue: '#3c78d0', lit: '#8cc0ff', st: '#dce8f8', red: '#c8404c' };
function sdisc(g, r, sq, a) {      // 8.9.33 다시 그린 둥근 방패: 볼록한 쇠의 빛, 동심원 골과 밝은 턱, 가운데 돔, 도는 빛 (무늬와 색 고리는 그리지 않는다)
  var gr, A = g.globalAlpha; g.save(); g.scale(1, sq);
  ell(g, 0, 0, r + 1.7, r + 1.7); g.fillStyle = SV.ink; g.fill();
  gr = g.createRadialGradient(-r * 0.36, -r * 0.42, r * 0.05, 0, 0, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.34, '#dce8f8'); gr.addColorStop(0.74, '#8ea4c6'); gr.addColorStop(1, '#46587a'); ell(g, 0, 0, r, r); g.fillStyle = gr; g.fill();
  [0.8, 0.57, 0.34].forEach(function (k) { g.lineWidth = r * 0.055; g.strokeStyle = '#34446a'; ell(g, 0, 0, r * k, r * k); g.stroke(); g.lineWidth = r * 0.035; g.strokeStyle = '#f6faff'; g.beginPath(); g.arc(0, 0, r * k - r * 0.05, PI * 0.95, PI * 1.62); g.stroke(); g.strokeStyle = '#26324e'; g.beginPath(); g.arc(0, 0, r * k + r * 0.045, PI * 0.0, PI * 0.6); g.stroke(); });
  gr = g.createRadialGradient(-r * 0.09, -r * 0.1, 0, 0, 0, r * 0.3); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.5, '#b8c8e2'); gr.addColorStop(1, '#55678a'); ell(g, 0, 0, r * 0.28, r * 0.28); g.fillStyle = gr; g.fill(); g.lineWidth = r * 0.04; g.strokeStyle = '#34446a'; g.stroke();
  g.save(); g.globalCompositeOperation = 'lighter'; g.rotate(a); g.globalAlpha = A * 0.5; poly(g, W, [[0, 0], [r * 0.98, -r * 0.22], [r * 0.98, r * 0.08]]); poly(g, W, [[0, 0], [-r * 0.98, r * 0.22], [-r * 0.98, -r * 0.08]]); g.restore();
  g.globalAlpha = A * 0.85; g.strokeStyle = W; g.lineWidth = r * 0.07; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, r * 0.94, PI * 1.08, PI * 1.5); g.stroke(); g.globalAlpha = A; g.restore(); }
kind('sv_disc', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 튕겨 다닌 길을 잇는 푸른 금과, 그 끝을 달리는 방패
  var o = U.follow(V, p), B = st(V, p, 'sv_toss2') || st(V, p, 'sv_toss'), big = !!st(V, p, 'sv_toss2'), ev = big ? 0.085 : 0.12; if (B) { p.pl = B.plan || p.pl; } var P = [[o[0], o[1] - 8]].concat((p.pl || []).map(function (q) { return [q[0] * 16 + 8, q[1] * 16 + 2]; })), n = P.length - 1, i, e = p.t; if (!B && p.offT == null) p.offT = p.t;
  var a = p.offT == null ? 1 : max(0, 1 - (p.t - p.offT) / 0.5); var G = K.G, fr = p.offT == null ? u01((e - n * ev) / ev) : 1; for (i = max(1, n - 9); i <= n; i++) { var al = a * (0.25 + 0.6 * (i - max(1, n - 9)) / 9); if (G) { g.globalAlpha = 1; G.streak(g, P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], 2.6 + (i === n ? 2.6 : 0), SV.blue, al); if (i < n) G.flare(g, P[i][0], P[i][1], i === n - 1 ? 18 * (1 - fr * 0.6) : 6, SV.lit, al, 0.4); if (i === n - 1 && p.offT == null) { G.hit(g, P[i][0], P[i][1], 17, fr, SV.lit, i + 2); G.ring(g, P[i][0], P[i][1] + 4, 5 + 22 * fr, '#ffffff', (1 - fr) * (1 - fr), { w: 2.4 * (1 - fr) + 0.5 }); if (!V.lite) { G.sparks(g, P[i][0], P[i][1], fr, i + 3, SV.st, { n: 9, r: 26, up: 0.5, len: 8 }); G.slash(g, P[i][0], P[i][1], Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0]) + PI, 13, fr, SV.lit, { arc: 2.4, w: 0.34, stay: 0.3 }); } } } else { g.globalAlpha = al; bf(g, SV.blue, [P[i - 1], P[i]], 2.2); bf(g, W, [P[i - 1], P[i]], 0.8); } }
  var u = p.offT == null ? u01((e - n * ev) / ev) : 1, A = n ? P[max(0, n - 1)] : P[0], C = P[n], X1 = A[0] + (C[0] - A[0]) * u, Y1 = A[1] + (C[1] - A[1]) * u; if (p.offT != null) { u = u01((p.t - p.offT) / 0.16); X1 = C[0] + (o[0] - C[0]) * u; Y1 = C[1] + (o[1] - 8 - C[1]) * u; if (u >= 1) return; } g.globalAlpha = 1; if (G) { G.glow(g, X1, Y1, 30, SV.blue, 0.7); G.shadow(g, X1, Y1 + 12, 12, 0.35); if (!V.lite) [0.34, 0.18].forEach(function (k, j) { g.globalAlpha = 0.18 + 0.12 * j; put(g, X1 + (A[0] - C[0]) * k * (p.offT == null ? 1 : 0), Y1 + (A[1] - C[1]) * k * (p.offT == null ? 1 : 0), 1, 1, 0.3, function () { sdisc(g, big ? 15 : 14, 0.62, 0); }); }); } g.globalAlpha = 1; put(g, X1, Y1, 1, 1, 0.3, function () { sdisc(g, big ? 15 : 14, 0.62, V.calmN ? 0 : e * 30); }); g.globalAlpha = 1;
} });
kind('sv_wall', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 받아 세운 방패. 각성은 양옆으로 반달 벽이 선다
  var o = out(f * 6), a = min(1, (1 - f) * 4), i, G = K.G, el = f * p.dur, h = u01(el / 0.6), R = p.big ? 56 : 40; if (G) { g.globalAlpha = 1; G.pool(g, x + p.s * 13, y + 2, 26, SV.blue, 0.7 * a); G.glow(g, x + p.s * 13, y - 8, p.big ? 40 : 32, SV.lit, 0.5 * a); if (h < 1) { G.ring(g, x, y + 6, 10 + R * G.out(h), SV.lit, (1 - h) * (1 - h), { w: 3 * (1 - h) + 0.6 }); G.hit(g, x + p.s * 13, y + 4, 24, h, SV.st, 3); if (!V.lite) G.sparks(g, x + p.s * 13, y, h, 5, SV.lit, { n: 10, r: 36, up: 0.7, len: 8 }); } G.ring(g, x, y + 6, R, SV.blue, 0.45 * a * u01(el / 0.3), { w: 1.4 }); G.embers(g, x, y + 6, R * 1.6, 34, G.t(V, time) * 1.2, 4, SV.lit, V.lite ? 4 : 9, a); } if (p.big) for (i = -3; i <= 3; i++) if (i) { var h = 34 - Math.abs(i) * 4; put(g, x + p.s * (15 - Math.abs(i) * 2.6), y + 6 + i * 9, 1, o, 0, function () { g.globalAlpha = a * 0.75; pk(g, SV.blue, SV.lit, [[-3, 0], [-3, -h], [0, -h - 4], [3, -h], [3, 0]], 1.6); }); } put(g, x + p.s * 13, y - 8 + (1 - o) * -14, 0.66 + 0.1 * (1 - o), 1, 0, function () { g.globalAlpha = a; sdisc(g, p.big ? 20 : 17, 1, 0.5); }); g.globalAlpha = 1;
} });
kind('sv_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 방패를 꽂은 자리: 눌린 땅과 푸른 금, 흙먼지
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), q = u01(el / (p.dur - 0.2)), R = p.big ? 30 : 22; y += 4; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.5, '#0a1020', 1, 0.6); G.soft(g, x, y, R * 1.6, '#0a1020', 0.9, 0.6); G.crack(g, x, y - 4, R * G.out(el * 6), 8, 0.9, el < 1.2 ? SV.lit : null); g.restore(); G.puff(g, x, y, q, 41, '#c8d0e0', 0.5, { n: 7, r: R * 1.4, s: 9, flat: 1 });
} });
kind('sv_wind', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = X.ease(sg(f, 0.55, 0.9)), b = -0.9 + q * 2.4, G = K.G, aa = min(1, f * 6) * min(1, (1 - f) * 6); if (G) { g.globalAlpha = 1; G.soft(g, x, y + 10, 60, '#0a1020', 0.7 * aa, 0.5); G.ring(g, x, y + 10, 18 + 34 * (1 - f), SV.lit, 0.7 * aa * f, { w: 1.6 }); G.lines(g, x + p.s * (cos(b) * 17 - 4), y - 10 + sin(b) * 8, 16 + 26 * (1 - f), 30 + 50 * (1 - f), 12, 3, SV.lit, 0.5 * aa * f, 0.9); G.glow(g, x + p.s * (cos(b) * 17 - 4), y - 10 + sin(b) * 8, 20 + 14 * f, SV.blue, 0.5 + 0.4 * f); if (f > 0.75) G.flare(g, x + p.s * (cos(b) * 17 - 4), y - 10 + sin(b) * 8, 40 * (f - 0.75) * 4, '#ffffff', (f - 0.75) * 4, 0.4); } g.globalAlpha = aa; put(g, x + p.s * (cos(b) * 17 - 4), y - 10 + sin(b) * 8, 1, 1, 0, function () { sdisc(g, 12, 0.7, f * 9); }); g.globalAlpha = 1; } });
// 땅에 찍힌 큰 방패 자국: 겹겹의 둥근 골이 은빛으로 눌리고, 골마다 푸른 빛이 안에서 바깥으로 돈다 (한 번 구워 둔다)
function svSeal() { return a2bake('svSeal', 420, 420, function (q) { var i, r, gr, k; q.translate(210, 210);
  gr = q.createRadialGradient(0, 0, 0, 0, 0, 200); gr.addColorStop(0, '#5c7cb0'); gr.addColorStop(0.5, '#33507e'); gr.addColorStop(1, '#16264a'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, 200, 0, PI * 2); q.fill();
  [198, 158, 116, 72, 34].forEach(function (R2, n) { gr = q.createRadialGradient(-R2 * 0.45, -R2 * 0.5, R2 * 0.1, 0, 0, R2); gr.addColorStop(0, n % 2 ? '#c8dcf8' : '#8cacdc'); gr.addColorStop(0.55, n % 2 ? '#6c8cc0' : '#4c6ca4'); gr.addColorStop(1, n % 2 ? '#34507e' : '#243c68'); q.fillStyle = gr; q.beginPath(); q.arc(0, 0, R2 - 4, 0, PI * 2); q.fill(); q.lineWidth = 7; q.strokeStyle = '#0c1834'; q.beginPath(); q.arc(0, 0, R2 - 2, 0, PI * 2); q.stroke(); q.lineWidth = 2; q.strokeStyle = '#e8f4ff'; q.beginPath(); q.arc(0, 0, R2 - 7, PI * 0.95, PI * 1.75); q.stroke(); q.strokeStyle = '#7ca4e0'; q.beginPath(); q.arc(0, 0, R2 + 2.4, PI * 0.0, PI * 0.72); q.stroke(); });
  q.globalCompositeOperation = 'lighter'; for (i = 0; i < 90; i++) { k = hs(i, 3) * PI * 2; r = 30 + 165 * hs(i, 5); q.strokeStyle = '#ffffff'; q.globalAlpha = 0.05 + 0.1 * hs(i, 6); q.lineWidth = 1; q.beginPath(); q.arc(0, 0, r, k, k + 0.15 + 0.3 * hs(i, 8)); q.stroke(); } q.globalAlpha = 0.16; q.fillStyle = '#ffffff'; [[-2.5, 0.28], [0.64, 0.24]].forEach(function (o) { q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 196, o[0] - o[1], o[0] + o[1]); q.fill(); });
  q.globalAlpha = 1; q.globalCompositeOperation = 'destination-in'; gr = q.createRadialGradient(0, 0, 176, 0, 0, 204); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#0000'); q.fillStyle = gr; q.fillRect(-210, -210, 420, 420); }); }
kind('a2sv_seal', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = svSeal(); if (!G || !im) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2), r = p.R * G.back(el / 0.26), t = V.calmN ? 0 : el, i; y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 2, '#060c1c', 1, 0.6); G.soft(g, x, y, r * 1.5, '#060c1c', 0.8, 0.6);
  g.save(); g.translate(x, y); g.scale(1, 0.58); g.imageSmoothingEnabled = true; g.globalAlpha *= 0.72 + 0.28 * hot; g.drawImage(im, -r * 1.05, -r * 1.05, r * 2.1, r * 2.1); g.restore();
  for (i = 0; i < 3; i++) { var u = (t * 0.7 + i / 3) % 1; G.ring(g, x, y, r * (0.12 + 0.86 * u), i % 2 ? W : SV.lit, sin(PI * u) * (0.5 + 0.5 * hot), { w: 2.2, sq: 0.58 }); } G.ring(g, x, y, r, SV.lit, 0.6 + 0.4 * hot, { w: 2.4, sq: 0.58 }); if (hot > 0) G.glow(g, x, y, r * 1.1, SV.blue, 0.6 * hot, 0.58); G.embers(g, x, y + 8, r * 1.8, 60, t, 5, SV.lit, V.lite ? 5 : 12, 0.8); g.restore();
} });
// 끝내기: 육각 빛판이 안쪽에서 바깥으로 차례차례 맞물려 큰 둥근 지붕이 된다. 쇳소리가 겹겹의 고리로 화면 끝까지 퍼진다
kind('a2sv_dome', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, R = p.R, H = R * 1.16, a = 1 - u01((el - p.dur + 0.7) / 0.7), i, j, k, m, t = V.calmN ? 0 : el, b = u01(el / 0.8); y += 7; g.save();
  if (b < 1) { for (i = 0; i < 4; i++) { var q = u01(b * 1.5 - i * 0.14); if (q > 0 && q < 1) G.ring(g, x + p.s * 12, y - 12, 14 + 210 * G.out(q), i % 2 ? W : SV.lit, (1 - q) * 0.9, { w: 3.4 * (1 - q) + 0.7, sq: 0.9 }); } G.flare(g, x + p.s * 12, y - 12, 70 * (1 - b), W, 1 - b, 0.3); G.flare(g, x + p.s * 12, y - 12, 44 * (1 - b), SV.lit, 1 - b, 1.1); }
  g.globalCompositeOperation = 'lighter'; var gr = g.createRadialGradient(x, y - H * 0.35, R * 0.25, x, y - H * 0.3, R * 1.05); gr.addColorStop(0, '#3c78d000'); gr.addColorStop(0.7, '#3c78d018'); gr.addColorStop(1, '#8cc0ffa0'); g.globalAlpha = a * G.io(el / 0.4) * (0.6 - 0.44 * u01((el - 0.7) / 0.6)); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, R, H, 0, PI, PI * 2); g.ellipse(x, y, R, R * 0.58, 0, 0, PI); g.fill(); g.save(); g.clip();
  var rows = V.lite ? 4 : 6; for (j = 0; j < rows; j++) { var v0 = j === rows - 1 ? PI / 2 : (j + 0.3) / (rows - 0.5) * 1.5, n = j === rows - 1 ? 1 : Math.max(3, Math.round(11 * cos(v0))); for (i = 0; i < n; i++) { var u0 = ((i + (j % 2) * 0.5 + 0.5) / n - 0.5) * PI * 0.98, su = sin(u0), T = 0.05 + 0.34 * (Math.abs(su) * 0.5 + v0 / 1.42 * 0.5), on = u01((el - T) / 0.16); if (!on) continue; var cx2 = x + su * cos(v0) * R, cy2 = y - sin(v0) * H + cos(u0) * cos(v0) * R * 0.5, sx = j === rows - 1 ? 1 : max(0.2, cos(u0 * (0.6 + 0.4 * cos(v0)))), z = R * 0.235 * G.back(on), fl = 1 - u01((el - T) / 0.5), gl = Math.pow(max(0, sin(t * 2.2 - su * 2.4 - v0 * 1.6)), 8);
      g.beginPath(); for (k = 0; k < 6; k++) { m = PI / 6 + k * PI / 3; g[k ? 'lineTo' : 'moveTo'](cx2 + cos(m) * z * sx, cy2 + sin(m) * z * (0.62 + 0.38 * cos(v0))); } g.closePath(); g.fillStyle = fl > 0.5 ? W : SV.lit; g.globalAlpha = a * (0.45 * fl + 0.06 * gl); g.fill(); g.strokeStyle = SV.blue; g.lineWidth = 2.6; g.globalAlpha = a * 0.3; g.stroke(); g.strokeStyle = W; g.lineWidth = 0.8; g.globalAlpha = a * (0.22 + 0.7 * max(fl, gl)); g.stroke(); } }
  g.restore(); var ug = G.io(el / 0.4); [[6, SV.blue, 0.35], [2.2, SV.lit, 0.9], [0.8, W, 1]].forEach(function (m2) { g.lineWidth = m2[0]; g.strokeStyle = m2[1]; g.globalAlpha = a * m2[2]; g.beginPath(); g.ellipse(x, y, R, H, 0, PI * 1.5 - PI / 2 * ug, PI * 1.5 + PI / 2 * ug); g.stroke(); }); g.restore(); G.flare(g, x - R * 0.52, y - H * 0.84, 15, W, a * 0.8 * ug, 0.3); G.ring(g, x, y, R, SV.lit, a * 0.9, { w: 2.2, sq: 0.58 });
} });
function svBike() { return Q.b.bake('svBike', 190, 120, function (q) {      // 가죽 가방 단 옛 오토바이 (오른쪽을 본다, 원점 95, 106). 표식은 없다
  q.translate(95, 106); q.lineJoin = q.lineCap = 'round'; [-54, 54].forEach(function (x) { q.fillStyle = '#10141c'; q.beginPath(); q.arc(x, -25, 27, 0, PI * 2); q.fill(); q.fillStyle = '#98a4b0'; q.beginPath(); q.arc(x, -25, 17, 0, PI * 2); q.fill(); q.fillStyle = '#28303c'; q.beginPath(); q.arc(x, -25, 14, 0, PI * 2); q.fill(); q.strokeStyle = '#c8d4e0'; q.lineWidth = 2.4; for (var i = 0; i < 5; i++) { q.beginPath(); q.moveTo(x - cos(i * PI / 5) * 15, -25 - sin(i * PI / 5) * 15); q.lineTo(x + cos(i * PI / 5) * 15, -25 + sin(i * PI / 5) * 15); q.stroke(); } q.fillStyle = '#10141c'; q.beginPath(); q.arc(x, -25, 4, 0, PI * 2); q.fill(); }); q.strokeStyle = '#10141c'; q.lineWidth = 11; q.beginPath(); q.moveTo(54, -25); q.lineTo(36, -76); q.moveTo(-54, -25); q.lineTo(-20, -30); q.lineTo(18, -28); q.lineTo(32, -60); q.stroke(); q.strokeStyle = '#98a8b8'; q.lineWidth = 5; q.stroke(); q.strokeStyle = '#10141c'; q.lineWidth = 5; q.fillStyle = '#70808c'; q.beginPath(); q.moveTo(-18, -50); q.lineTo(16, -50); q.lineTo(20, -18); q.lineTo(-16, -16); q.closePath(); q.fill(); q.stroke(); q.lineWidth = 2.4; [-42, -35, -28].forEach(function (y) { q.beginPath(); q.moveTo(-14, y); q.lineTo(15, y); q.stroke(); }); q.lineWidth = 5; q.fillStyle = '#386088'; q.beginPath(); q.moveTo(-16, -56); q.quadraticCurveTo(4, -84, 34, -68); q.quadraticCurveTo(32, -52, 14, -50); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#90c0e8'; q.beginPath(); q.ellipse(10, -66, 11, 3.4, -0.3, 0, PI * 2); q.fill(); q.fillStyle = '#704024'; q.beginPath(); q.moveTo(-52, -62); q.quadraticCurveTo(-34, -74, -12, -60); q.lineTo(-18, -52); q.lineTo(-48, -54); q.closePath(); q.fill(); q.stroke(); q.fillStyle = '#9c6034'; q.fillRect(-62, -52, 28, 21); q.strokeRect(-62, -52, 28, 21); q.lineWidth = 7; q.strokeStyle = '#10141c'; q.beginPath(); q.moveTo(36, -76); q.lineTo(20, -92); q.stroke(); q.lineWidth = 4; q.fillStyle = '#fff4b8'; q.beginPath(); q.arc(49, -70, 10, 0, PI * 2); q.fill(); q.stroke(); q.strokeStyle = '#10141c'; q.lineWidth = 9; q.beginPath(); q.moveTo(8, -14); q.lineTo(-70, -13); q.stroke(); q.strokeStyle = '#d8e4ec'; q.lineWidth = 4.4; q.stroke(); }); }
// 끝내기: 부릉! 가죽 가방 단 옛 오토바이들이 줄지어 둘레를 돈다. 앞등이 길을 훑고 흙먼지가 인다. 각성은 두 줄이 서로 엇갈려 달리고, 밤하늘에 불꽃이 터진다
kind('a2sv_ride', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var S = Q.b.scr(V), I = [], D = p.big ? [[106, 68, 1, 4], [132, 92, -1, 5]] : [[106, 68, 1, 5]]; D.forEach(function (d, k) { var m = V.lite ? 3 : d[3]; for (i = 0; i < m; i++) { var b = d[2] * tm * (1.35 - k * 0.25) + i * PI * 2 / m + k; I.push([x + cos(b) * d[0], y + sin(b) * d[1], i + k * 7, -sin(b) * d[2] < 0 ? -1 : 1, b, d]); } }); G.soft(g, x, y, 120, '#141820', 0.4, 0.6); D.forEach(function (d) { [['#3c3428', 7], ['#64543c', 4.4]].forEach(function (m) { g.globalAlpha = al * 0.55 * u01(t * 3); g.strokeStyle = m[0]; g.lineWidth = m[1]; g.beginPath(); g.ellipse(x, y + 2, d[0], d[1], 0, 0, PI * 2); g.stroke(); }); g.globalAlpha = al; }); if (p.big && t > 0.45) for (i = 0; i < (V.lite ? 3 : 7); i++) { var tt = (t - 0.45) * 0.95 + i * 0.29, w = tt % 1, r0 = Math.floor(tt), c = ['#70b8ff', '#ffffff', '#ff8878'][(i + r0) % 3], fx = S.x + S.w * (0.08 + 0.84 * hs(i, r0 + 2)), fy = S.top + 12 + 52 * hs(i, r0 + 5), R = 34 * G.out(w * 1.4); G.glow(g, fx, fy, 40, c, (1 - w) * 0.8); for (j = 0; j < 18; j++) { var a = j * PI / 9, q = 0.62 + 0.38 * (j % 2); g.globalAlpha = al * (1 - w); bf(g, c, [[fx + cos(a) * R * q * 0.55, fy + sin(a) * R * q * 0.55 + 6 * w * w], [fx + cos(a) * R * q, fy + sin(a) * R * q + 10 * w * w]], 1.4); disc(g, '#ffffff', fx + cos(a) * R * q, fy + sin(a) * R * q + 10 * w * w, 1.3); } g.globalAlpha = al; }
  I.sort(function (A, B) { return A[1] - B[1]; }).forEach(function (o) { var k = o[2], T = (k % 7) * 0.06, u = G.out((t - T) / 0.3), d = o[3], z = (o[1] < y ? 0.4 : 0.36) * (p.big ? 0.88 : 1), jit = V.calmN ? 0 : 0.7 * sin(t * 40 + k), vx = -sin(o[4]) * o[5][0] * o[5][2], vy = cos(o[4]) * o[5][1] * o[5][2], l = Math.hypot(vx, vy) || 1; if (t < T) return; G.shadow(g, o[0], o[1] + 1, 23, 0.5 * u); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * 0.4 * u; var lx = o[0] + d * 20, ly = o[1] - 25; g.fillStyle = '#ffe8a0'; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + vx / l * 62 - vy / l * 13, o[1] + vy / l * 40 + vx / l * 13 * 0.6); g.lineTo(lx + vx / l * 62 + vy / l * 13, o[1] + vy / l * 40 - vx / l * 13 * 0.6); g.fill(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; for (j = 0; j < 3; j++) G.dust(g, o[0] - vx / l * (22 + j * 8), o[1] + 1 - vy / l * (12 + j * 5), (tm * 2.2 + j * 0.33 + k * 0.17) % 1, j + k, 0.32); Q.b.stamp(g, svBike(), o[0], o[1] + 2 + jit, 95, 106, 0.03 * sin(tm * 9 + k) * d, z * d, z, u); G.glow(g, o[0] + d * 20, o[1] - 26, 13, '#fff0b0', u); }); g.restore();
} });
two('stibu', function (id, big, B) { reg(id, big, { motion: big ? '두 배로 튕기고 반달 벽 세우기' : '방패를 튕기고 되받기',
  cast: function (c) { con(c); c.dim(big ? 2.6 : 0.9).castPose(SV.lit).pose('back', B[0], 3); c.fx('sv_wind', { x: c.o[0], y: c.o[1], s: c.s0, dur: B[0] + 0.06 }); },
  cancel: function (c) { c.svCut = true; if (c.svP) c.svP.t = c.svP.dur; },
  beat: function (c) { var N = big ? 17 : 9, ev = big ? 0.085 : 0.12, i; c.boom('guard').shake(0.2).stop(0.04); K.G.buzz(c, 24); for (i = 1; i <= N; i += big ? 2 : 1) c.at(i * ev, function () { c.sfx('shield').shake(0.08); K.G.buzz(c, 14); }); c.at(N * ev + 0.22, function () { var s = c.s0; c.boom('shieldSlam').shake(big ? 0.4 : 0.26).stop(0.06).flash(SV.st, 0.06).light(c.ux, c.uy, 36, SV.blue, 0.6, 0.4); c.fx('sv_mark', { x: c.ux + s * 0.8, y: c.uy, big: big, dur: 2.2 }); c.at(0.3, function (c2) { if (c.svCut) return; c2.sfx('swoosh').sfx('quakeHit').shake(0.14); c.svP = c2.fx('a2sv_ride', { x: c.ux, y: c.uy, big: big, dur: 4.4 }); K.G.buzz(c2, [20, 15, 20, 15, 20, 15, 20, 15, 20]); if (big) [0.5, 0.9, 1.4].forEach(function (d) { c2.at(d, function (c3) { if (!c.svCut) c3.sfx('emberPop').shake(0.06); }); }); }); c.fx('a2sv_seal', { x: c.ux, y: c.uy, R: big ? 92 : 74, dur: 2.6 }); c.fx('sv_wall', { x: c.ux, y: c.uy, s: s, big: big, dur: big ? 2 : 1.7 }); c.fx('a2sv_dome', { x: c.ux, y: c.uy, s: s, R: big ? 88 : 68, dur: big ? 1.7 : 1.5 }); c.sfx('cle_bell'); c.wash(SV.blue, 0.07, 0.5); K.G.buzz(c, [80, 40, 150]); [0.2, 0.42].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.18 - 0.06 * j); }); }); }); c.hits(function (x, y) { bits(c, x, y, [SV.st, SV.lit], 6); }, 3); } }); });

// ───────── 토니 ─────────
// 8.9.30 다시 그림 (붓은 K.G). 차례: 땅에 뜨는 겨눔 고리 → 하늘에서 꼬리를 끌며 오는 빈 갑옷 → 손바닥 빛 → (각성) 가슴 빛을 한 점에 모아 굵은 한 줄기 → 그을린 땅과 잔불.
//   하늘의 갑옷은 소환수의 그림(sk2_tn_suit)을 그대로 쓴다: 쏘고 나면 그 갑옷이 제 칸으로 내려앉아 소환수가 된다 (tn_land). 숫자와 박자는 그대로다
var TN = { ink: '#4c101c', red: '#c83028', gold: '#ffb040', hot: '#fff4c8', w: '#ffffff', cy: '#7fe9ff', bl: '#2f9dff', fire: ['#ff4a1c', '#ff9a2a', '#ffe27a'] };
function tnG() { return K.G; }
function tnSlot(big, i, s) { var P = big ? [[-22, -15], [-9, -32], [8, -35], [23, -20]] : [[-14, -25], [15, -20]], q = P[i % P.length]; return [q[0] * s, q[1]]; }      // 하늘에 뜬 갑옷들의 자리 (쓰는 이의 몸에서, 픽셀)
// 빈 갑옷 한 벌 (x, y 는 가슴). left 면 왼쪽을 본다. thr 는 발밑 불꽃의 세기
function tnSuit(g, G, x, y, left, pose, time, V, i, a, thr) {
  if (!(a > 0)) return; var cv = null, t = G.t(V, time), j; try { cv = DS.spriteCanvas('sk2_tn_suit', null, pose ? { hd: 1, flip: !!left, pose: pose } : { hd: 1, flip: !!left }); } catch (e) {}
  y += V.calmN ? 0 : sin(time * 5 + i * 1.7) * 1.1;
  if (thr > 0) { for (j = -1; j <= 1; j += 2) G.streak(g, x + j * 2.2, y + 11 + (6 + 2.5 * sin(t * 31 + i + j)) * thr, x + j * 2.2, y + 9.5, 1.3, TN.cy, a * 0.9); G.glow(g, x, y + 11, 7, TN.cy, 0.45 * a * thr); }
  if (cv) { g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = true; g.drawImage(cv, x - 12, y - 11.6, 24, 24); g.restore(); }
  else { g.save(); g.globalAlpha *= a; pk(g, TN.ink, TN.red, [[-5, -4], [5, -4], [4, 6], [-4, 6]], 1.6); pk(g, TN.ink, TN.red, [[-3.4, -11], [3.4, -11], [4, -6], [-4, -6]], 1.4); g.restore(); }
  G.glow(g, x, y + 0.4, 2.2, TN.cy, 0.7 * a);
}
// 땅의 겨눔 고리: 바깥에서 조여 들어와 맞물리고, 적마다 네모 표시가 하나씩 잠긴다. 쏘기 직전에는 붉게 달아오른다
kind('tn_lock', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var el = f * p.dur, R = p.r, k = V.calmN ? 1 : G.back(el / 0.34), a = min(1, el * 9) * (1 - sg(el, p.go, p.go + 0.2)), t = G.t(V, time), hot = sg(el, p.hot, p.go), r = R * (1.55 - 0.55 * k), i, q, A, P = p.pts || [];
  if (!(a > 0)) return;
  g.save(); g.translate(x, y); g.globalAlpha *= a;
  G.soft(g, 0, 0, R * 1.3, '#04121c', 0.42);
  if (hot > 0) G.glow(g, 0, 0, R * 1.15, '#ff5a2a', 0.42 * hot * (0.75 + 0.25 * sin(t * 26)));
  G.ring(g, 0, 0, r, TN.cy, 0.85, { w: 1.3, sq: 1 });
  if (hot > 0) G.ring(g, 0, 0, r, '#ff8a2a', hot, { w: 1.4 + 1.6 * hot, sq: 1 });
  G.ring(g, 0, 0, r * 0.2 + 3 * (1 - k), TN.w, 0.7, { w: 0.8, sq: 1, core: false });
  g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.lineCap = 'butt';
  g.strokeStyle = TN.cy; g.lineWidth = 2.4; g.globalAlpha = A * 0.9; g.beginPath(); for (i = 0; i < 4; i++) { q = t * 1.3 + i * PI / 2 + (1 - k) * 2; g.moveTo(cos(q - 0.3) * (r + 5), sin(q - 0.3) * (r + 5)); g.arc(0, 0, r + 5, q - 0.3, q + 0.3); } g.stroke();      // 도는 꺾쇠 넷
  g.strokeStyle = TN.w; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 4; i++) { q = t * 1.3 + i * PI / 2 + (1 - k) * 2; g.moveTo(cos(q - 0.3) * (r + 5), sin(q - 0.3) * (r + 5)); g.arc(0, 0, r + 5, q - 0.3, q + 0.3); } g.stroke();
  if (!V.lite) {
    g.strokeStyle = TN.cy; g.lineWidth = 0.8; g.globalAlpha = A * 0.7; g.beginPath(); for (i = 0; i < 36; i++) { q = i / 36 * PI * 2; var r0 = r - (i % 9 ? 3 : 7); g.moveTo(cos(q) * r0, sin(q) * r0); g.lineTo(cos(q) * (r - 1), sin(q) * (r - 1)); } g.stroke();      // 눈금
    g.setLineDash([5, 4]); g.lineDashOffset = -t * 22; g.lineWidth = 1; g.globalAlpha = A * 0.6; g.beginPath(); g.arc(0, 0, r * 0.58, 0, PI * 2); g.stroke(); g.setLineDash([]);
    for (i = 0; i < 6; i++) { q = -t * 2.6 + i * 0.09; g.globalAlpha = A * 0.5 * (1 - i / 6); g.lineWidth = 1.4; g.beginPath(); g.moveTo(cos(q) * r * 0.24, sin(q) * r * 0.24); g.lineTo(cos(q) * r * 0.96, sin(q) * r * 0.96); g.stroke(); }      // 훑는 줄
  }
  g.globalAlpha = A * 0.85; g.lineWidth = 1; g.beginPath(); for (i = 0; i < 4; i++) { q = i * PI / 2; g.moveTo(cos(q) * r * 0.26, sin(q) * r * 0.26); g.lineTo(cos(q) * r * 0.5, sin(q) * r * 0.5); } g.stroke();
  g.lineWidth = 1.3; g.lineJoin = 'miter';
  for (i = 0; i < P.length; i++) {      // 적마다 잠기는 네모 표시
    var lt = el - 0.16 - i * 0.055; if (lt < 0) continue; var z = V.calmN ? 1 : G.back(lt / 0.16), s = 6.5 + 9 * (1 - z), px = P[i][0] * 16, py = P[i][1] * 16 - 5, c, m = 2.6;
    g.strokeStyle = hot > 0.5 ? TN.gold : TN.cy; g.globalAlpha = A * min(1, lt * 12) * (lt < 0.3 && !V.calmN ? 0.6 + 0.4 * sin(lt * 50) : 0.95); g.beginPath();
    for (c = 0; c < 4; c++) { var sx = c & 1 ? 1 : -1, sy = c & 2 ? 1 : -1; g.moveTo(px + sx * (s - m), py + sy * s); g.lineTo(px + sx * s, py + sy * s); g.lineTo(px + sx * s, py + sy * (s - m)); }
    g.stroke();
  }
  g.restore();
  if (el < 0.3) G.flare(g, 0, 0, 10 + 10 * (1 - el / 0.3), TN.cy, 1 - el / 0.3, 0.8);
  g.restore();
} });
// 하늘에서 오는 빈 갑옷들 (한 조각이 모두 그린다): 꼬리를 끌며 와서 멈추고, 손바닥에 빛을 모은다. 각성은 가슴의 빛을 머리 위 한 점으로 잇는다
kind('tn_squad', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var el = f * p.dur, big = p.big, n = p.n, s = p.s, B = p.bt, last = B[B.length - 1], t = G.t(V, time), i, tx = p.qx * 16 + 8, ty = p.qy * 16 + 4, bx = x, by = y - 4, fx = bx + s * 12, fy = by - 30;
  var gat = big ? sg(el, B[1] + 0.12, last) : 0, uni = big ? sg(el, last, last + 0.62) : 0, off = big ? last + 0.75 : 1e9;
  for (i = 0; i < n; i++) {
    var t0 = 0.03 + i * (big ? 0.07 : 0.1), u = sg(el, t0, t0 + 0.3); if (el < t0) continue;
    var S = tnSlot(big, i, s), hx = bx + S[0], hy = by + S[1], sx0 = hx - s * (62 + 16 * i), sy0 = min(V.cam.y - 26, hy - 150), e = V.calmN ? u : G.back(u), px = sx0 + (hx - sx0) * e, py = sy0 + (hy - sy0) * e, left = tx < hx, d = left ? -1 : 1;
    var keep = !(big && i === n - 1), gone = keep ? sg(el, last + 0.1, last + 0.2) : sg(el, off, off + 0.32), a = min(1, (el - t0) * 12) * (1 - gone);
    if (u < 1) { var e0 = max(0, e - 0.42); G.streak(g, sx0 + (hx - sx0) * e0, sy0 + (hy - sy0) * e0, px, py, 2.4, TN.gold, 0.95 * (1 - u * 0.6)); G.streak(g, sx0 + (hx - sx0) * max(0, e - 0.2), sy0 + (hy - sy0) * max(0, e - 0.2), px, py, 1.1, TN.w, 0.9 * (1 - u)); G.glow(g, px, py, 9, TN.hot, 0.7 * (1 - u)); }
    else if (el - t0 - 0.3 < 0.24) { var bq = (el - t0 - 0.3) / 0.24; G.ring(g, hx, hy + 11, 4 + 15 * G.out(bq), TN.cy, 1 - bq, { w: 1.4 }); }      // 멈춰 서며 발밑의 바람
    var fire = 0, ch = 0, mine = big ? (i % 2 ? 1 : 0) : 0, T = B[mine]; ch = u >= 1 ? sg(el, T - 0.3, T) * (el < T ? 1 : 0) : 0; fire = el >= T && el < T + 0.3 ? 1 : 0;
    tnSuit(g, G, px, py, left, u >= 1 && (ch > 0 || fire || gat > 0 && uni <= 0) ? 'atk' : '', time, V, i, a, u < 1 ? 1.5 : 1);
    if (a <= 0) continue;
    var bob = V.calmN ? 0 : sin(time * 5 + i * 1.7) * 1.1, mx = px + d * 10.6, my = py - 1.2 + bob;
    if (ch > 0) { G.orb(g, mx, my, 0.8 + 2.6 * ch, TN.cy, 0.5 + 0.5 * ch); if (!V.lite) G.lines(g, mx, my, 3 + 9 * (1 - ch), 6 + 15 * (1 - ch), 6, i + 3, TN.w, 0.55 * ch); }
    if (gat > 0 && uni < 1) { G.orb(g, px, py + bob + 0.4, 1.4 + 2.2 * gat, TN.cy, 0.9 * (1 - uni)); G.beam(g, px, py + bob + 0.4, fx, fy, 0.35 + 0.9 * gat + (uni > 0 ? 0.8 : 0), TN.cy, (0.3 + 0.6 * gat) * (1 - uni * uni), t + i); }
    if (!keep && el > off - 0.05) {      // 다 쏜 한 벌이 조각조각 풀려 쓰는 이에게 덧입혀진다
      var dq = sg(el, off, off + 0.5), j; for (j = 0; j < 8; j++) { var w0 = sg(dq, j * 0.06, j * 0.06 + 0.5), ee = w0 * w0, ax = hx + (hs(j, 3) - 0.5) * 12, ay = hy + (hs(j, 4) - 0.5) * 16, qx2 = ax + (bx - ax) * ee + sin(PI * w0) * (j % 2 ? 9 : -9), qy2 = ay + (by - 2 - ay) * ee - sin(PI * w0) * 6; if (w0 <= 0 || w0 >= 1) continue;
        G.streak(g, qx2 - (bx - ax) * 0.12, qy2 - (by - ay) * 0.12, qx2, qy2, 1.2, j % 2 ? TN.gold : '#ff5a48', 0.9); g.save(); g.translate(qx2, qy2); g.rotate(j + w0 * 7); g.fillStyle = TN.ink; g.fillRect(-2.2, -1.7, 4.4, 3.4); g.fillStyle = j % 2 ? TN.gold : TN.red; g.fillRect(-1.6, -1.1, 3.2, 2.2); g.restore(); }
      if (dq > 0.55) { var wq = (dq - 0.55) / 0.45; G.flare(g, bx, by - 2, 8 + 12 * wq, TN.gold, 1 - wq, 0.5); G.ring(g, bx, by + 6, 5 + 16 * G.out(wq), TN.gold, 1 - wq, { w: 1.6 }); }
    }
  }
  var T0 = B[0], c0 = sg(el, T0 - 0.32, T0) * (el < T0 ? 1 : 0);      // 쓰는 이의 손바닥
  if (c0 > 0) { G.orb(g, bx + s * 7, by - 3, 0.8 + 2.8 * c0, TN.cy, 0.5 + 0.5 * c0); if (!V.lite) G.lines(g, bx + s * 7, by - 3, 3 + 9 * (1 - c0), 6 + 15 * (1 - c0), 6, 9, TN.w, 0.55 * c0); }
  if (el < 0.26) { var wk = el / 0.26; G.ring(g, bx - s * 4, by, 2 + 9 * G.out(wk), TN.cy, 1 - wk, { w: 1.2, sq: 1 }); G.flare(g, bx - s * 4, by, 5, TN.cy, 1 - wk, 0.6); }      // 손목을 톡
  if (gat > 0 && uni < 1) {      // 머리 위의 한 점: 가슴의 빛들이 모인다
    var k = G.io(gat); G.beam(g, bx, by - 2, fx, fy, 0.4 + 0.9 * gat, TN.cy, (0.3 + 0.6 * gat) * (1 - uni * uni), t + 7);
    G.ring(g, fx, fy, 5 + 22 * (1 - k), TN.cy, (0.3 + 0.5 * k) * (1 - uni), { w: 1 + 1.4 * k, sq: 1 });
    if (!V.lite) { G.ring(g, fx, fy, 30 * (1 - (gat * 2.6) % 1) + 4, TN.bl, 0.35 * (1 - gat) * (1 - uni), { w: 1, sq: 1, core: false }); G.lines(g, fx, fy, 6 + 22 * (1 - k), 12 + 34 * (1 - k), 12, 5, TN.w, (0.25 + 0.55 * k) * (1 - uni)); }
    G.orb(g, fx, fy, 1.5 + 6.5 * k, TN.cy, (0.6 + 0.4 * k) * (1 - uni));
    if (gat > 0.8 && uni <= 0) G.flare(g, fx, fy, 10 + 34 * (gat - 0.8), TN.w, (gat - 0.8) / 0.2, 0.3);
  }
} });
// 갑옷이 제 칸으로 내려앉는다 (소환수의 등장 조각). 쓰는 이가 남긴 자리(w.tn)에서 잠깐 머물다 내려온다
kind('tn_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(), w = V.vu && V.vu[p.uid], u = w && w.u, ow = u && V.vu[u.owner], m = ow && ow.tn, i = (p.sd || 1) - 1, hold = m ? (m.big ? 0.62 : 0.42) : 0.1, q = sg(f, hold, 0.86), e = q * q * (3 - 2 * q), fin = sg(f, 0.84, 1);
  if (w && !w.gone && !(u && u.dead)) w.alpha = max(0.02, fin);
  if (!G || !w || w.gone || (u && u.dead)) return;
  var tx = w.x * 16 + 8, ty = w.y * 16 + 8 - 8.6, S = m ? tnSlot(m.big, i, m.s) : [0, -34], ax = m ? ow.x * 16 + 8 + S[0] : tx, ay = m ? ow.y * 16 + 4 + S[1] : ty - 34, px = ax + (tx - ax) * e, py = ay + (ty - ay) * e - sin(PI * q) * 4, left = m ? m.qx * 16 + 8 < ax : u.face < 0;
  if (!m && f < 0.2) G.streak(g, tx, ty - 34 - 70 * (1 - f / 0.2), px, py, 2.2, TN.gold, 1 - f / 0.2);
  tnSuit(g, G, px, py, left, q > 0 ? '' : 'atk', time, V, i, 1 - fin, 1 + q * (1 - q) * 3);
  if (q > 0.7) { var lq = sg(f, 0.72, 1); G.ring(g, tx, ty + 15, 3 + 12 * G.out(lq), TN.cy, (1 - lq) * 0.9, { w: 1.3 }); if (!V.lite) G.puff(g, tx, ty + 14, lq, i + 5, '#c8d8e0', 0.3, { n: 4, r: 11, s: 4, rise: 2, flat: 1 }); }
} });
// 손바닥 빛 한 묶음: 쏘는 자리들(src)에서 한 점으로. sw 면 끝이 땅을 훑고 지나가며 달군 줄을 남긴다
kind('tn_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var el = f * p.dur, on = 1 - sg(el, 0.16, p.dur), w = p.w * (el < 0.05 ? el / 0.05 : 1) * (0.55 + 0.45 * on), t = G.t(V, time), i, S = p.src, tx = p.qx * 16 + 8, ty = p.qy * 16 + 6;
  for (i = 0; i < S.length; i++) {
    var ex = tx, ey = ty; if (p.sw) { var k = G.io(sg(el, 0, p.dur * 0.8)), an = p.sw + i * 2.2, L = p.r * 0.85; ex = tx + cos(an) * L * (k * 2 - 1); ey = ty + sin(an) * L * (k * 2 - 1) * 0.8;
      var e0x = tx - cos(an) * L, e0y = ty - sin(an) * L * 0.8; g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = '#ff7a2a'; g.globalAlpha *= 0.55 * on; g.lineWidth = 3.4; g.beginPath(); g.moveTo(e0x, e0y); g.lineTo(ex, ey); g.stroke(); g.strokeStyle = TN.hot; g.lineWidth = 1; g.globalAlpha *= 1.4; g.stroke(); g.restore();
      if (!V.lite) G.sparks(g, ex, ey, (el * 5 + i * 0.3) % 1, i + Math.floor(el * 5), TN.gold, { n: 5, r: 12, up: 0.9, len: 4 }); }
    G.beam(g, S[i][0], S[i][1], ex, ey, w, TN.cy, on, t + i);
    if (el < 0.14) G.flare(g, S[i][0], S[i][1], 7 + 16 * el / 0.14, TN.w, 1 - el / 0.14, 0.4 + i);
    if (!V.lite && !V.calmN) { var q = (el * 6 + i * 0.37) % 1; G.glow(g, S[i][0] + (ex - S[i][0]) * q, S[i][1] + (ey - S[i][1]) * q, w * 2.6, TN.w, 0.7 * on); }      // 줄기를 타고 달리는 빛 알
  }
} });
// 맞은 이들 (한 조각이 모두 그린다): 하늘빛 섬광과 튀는 불티
kind('tn_hits', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var P = p.pts, i, a = 1 - f, r = p.big ? 15 : 10;
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 12; G.glow(g, px, py, r * (0.8 + f), TN.cy, a * 0.7); G.ring(g, px, py + 8, r * (0.3 + G.out(f)), p.big ? TN.gold : TN.cy, a * a, { w: 1.6 }); if (f < 0.45) G.flare(g, px, py, r * (0.7 + f), TN.w, 1 - f / 0.45, 0.5 + i); if (!V.lite) G.sparks(g, px, py, f, i + 3 + (p.sd || 0), i % 2 ? TN.gold : TN.cy, { n: p.big ? 8 : 5, r: r * 1.8, up: 0.5, len: 5 }); }
} });
// 터지는 자리: 흰 섬광, 퍼지는 고리 둘, 튀는 흙과 불티
kind('tn_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var R = p.r, a = 1 - f, k = G.out(f);
  if (f < 0.3) G.glow(g, x, y - 4, R * (0.45 + f * 1.2), TN.w, (0.3 - f) / 0.3 * 0.7);
  G.glow(g, x, y - 4, R * (0.5 + k * 0.6), TN.cy, a * 0.6); G.glow(g, x, y, R * (0.5 + k * 0.5), '#ff8a2a', a * 0.55, 0.6);
  G.ring(g, x, y + 2, R * (0.2 + 1.15 * k), TN.cy, a * a, { w: 4.5 * a + 0.8 }); if (f > 0.08) G.ring(g, x, y + 2, R * (0.1 + 0.95 * G.out((f - 0.08) / 0.92)), TN.hot, a * 0.8, { w: 2 });
  G.lines(g, x, y - 4, R * (0.35 + k * 0.45), R * (0.7 + k * 0.75), 10, 6, TN.hot, a * (f < 0.5 ? 1 : 2 - f * 2) * 0.5, 0.7);
  if (f < 0.4) G.flare(g, x, y - 4, R * (0.6 + f), TN.cy, (1 - f / 0.4) * 0.8, 0.3);
  if (!V.lite) { G.sparks(g, x, y - 4, f, 7, TN.gold, { n: p.big ? 18 : 12, r: R * 1.3, up: 0.7, len: 8 }); G.debris(g, x, y + 2, f, 9, '#6a5a48', { n: p.big ? 12 : 8, r: R * 1.1, h: p.big ? 30 : 22, s: 2.8 }); }
} });
// 그을린 땅: 검게 탄 자리, 빛이 새는 금, 잦아드는 잔불, 천천히 걷히는 연기. ln 이 있으면 굵은 빛이 훑고 간 골도 남는다
kind('tn_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var el = f * p.dur, R = p.r, a = min(1, el * 10) * (1 - sg(el, p.dur - 1.1, p.dur)), cool = sg(el, 0.2, p.dur - 0.6), t = G.t(V, time), i, n = G.n(V, p.big ? 7 : 5);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  var sh = g.createRadialGradient(x, y + 2, 0, x, y + 2, R * 1.2); sh.addColorStop(0, '#0a0608d8'); sh.addColorStop(0.55, '#0a0608b4'); sh.addColorStop(0.8, '#0a060860'); sh.addColorStop(1, '#0a060800'); g.fillStyle = sh; g.fillRect(x - R * 1.2, y + 2 - R * 1.2, R * 2.4, R * 2.4);
  if (p.ln) { var c = cos(p.ln[2]), s = sin(p.ln[2]), L = p.ln[3], gr = G.out(el / 0.35), j; for (j = 0; j < 7; j++) G.soft(g, x - c * L * gr * j / 6, y + 2 - s * L * gr * j / 6, 15 - j, '#0a0608', 0.95, 0.8);
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = '#ff5a1c'; g.globalAlpha *= 0.7 * (1 - cool); g.lineWidth = 5; g.beginPath(); g.moveTo(x, y + 2); g.lineTo(x - c * L * gr, y + 2 - s * L * gr); g.stroke(); g.strokeStyle = TN.hot; g.lineWidth = 1.4; g.stroke(); g.restore(); }
  G.crack(g, x, y - 2, R * (0.5 + 0.5 * G.out(el / 0.3)), 4, 0.9, '#ff6a24'); G.glow(g, x, y + 2, R * 0.8, '#ff5a1c', 0.5 * (1 - cool) * (0.8 + 0.2 * sin(t * 6)), 0.8);
  for (i = 0; i < n; i++) { var an = hs(i, 11) * PI * 2, d = R * (0.25 + 0.65 * hs(i, 12)), fx2 = x + cos(an) * d, fy2 = y + 4 + sin(an) * d * 0.8, life = 1 - sg(el, p.dur * (0.35 + 0.4 * hs(i, 13)), p.dur * (0.6 + 0.35 * hs(i, 13)));
    if (life > 0) G.fire(g, fx2, fy2, 5 + 3 * hs(i, 14), (9 + 7 * hs(i, 15)) * life * min(1, el * 5), t, i, 0.9 * life); }
  if (!V.lite) { G.embers(g, x, y + R * 0.5, R * 1.8, R * 1.6, t * 0.8, 17, '#ffb040', p.big ? 10 : 7, 0.8 * (1 - cool * 0.7)); for (i = 0; i < 3; i++) { var sq = (el / p.dur * 1.25 + i * 0.22) % 1; G.soft(g, x + (hs(i, 21) - 0.5) * R * 1.2 + sin(t * 0.7 + i) * 3, y - 6 - sq * 40, 8 + 12 * sq, '#3a3640', 0.32 * sin(PI * sq), 0.9); } }
  g.restore();
} });
// 굵은 한 줄기: 머리 위의 한 점에서 겨눈 자리까지. 고리가 줄기를 타고 달리고, 닿은 자리에서 빛 기둥이 화면 위 끝까지 솟는다
function tnPyre(G) { if (TN.spr) return TN.spr; var cv = document.createElement('canvas'); cv.width = 96; cv.height = 512; var q = cv.getContext('2d'); q.scale(2, 2); G.pillar(q, 24, 250, 19, 240, TN.bl, 0.6); G.pillar(q, 24, 250, 12, 246, TN.cy, 1); G.pillar(q, 24, 250, 13, 110, TN.hot, 0.8); return (TN.spr = cv); }
kind('tn_uni', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = tnG(); if (!G) return; var el = f * p.dur, t = G.t(V, time), sx = x + p.s * 12, sy = y - 34, tx = p.qx * 16 + 8, ty = p.qy * 16 + 6, on = el < 0.07 ? el / 0.07 : 1 - sg(el, p.hold, p.hold + 0.3), w = 7.5 * on * (1 + 0.08 * sin(t * 50)), D = Math.hypot(tx - sx, ty - sy) || 1, ux = (tx - sx) / D, uy = (ty - sy) / D, i, A;
  var rise = sg(el, 0.04, 0.26), wane = sg(el, p.hold, p.dur), top = V.cam.y - 30, H = max(130, ty - top) * (V.calmN ? rise : G.back(rise)) * (1 - 0.8 * wane * wane), ws = (1.5 - 0.5 * wane) * (1 + 0.06 * sin(t * 17));
  if (on > 0) {
    G.beam(g, sx, sy, tx, ty, w * 1.5, TN.bl, on * 0.8, t); G.beam(g, sx, sy, tx, ty, w, TN.cy, on, t + 1);
    g.save(); g.globalCompositeOperation = 'lighter'; A = g.globalAlpha; g.translate(sx, sy); g.rotate(Math.atan2(uy, ux)); g.strokeStyle = TN.w; g.lineWidth = 1.1;      // 줄기를 타고 달리는 고리
    for (i = 0; i < (V.lite ? 2 : 5); i++) { var q = ((V.calmN ? 0.3 : el * 3.2) + i / 5) % 1; g.globalAlpha = A * on * 0.8 * sin(PI * q); g.beginPath(); g.ellipse(q * D, 0, 2 + w * 0.5, w * (1.5 + 0.9 * sin(PI * q)), 0, 0, PI * 2); g.stroke(); }
    g.restore();
    G.orb(g, sx, sy, 5 + 5 * on, TN.cy, on); G.flare(g, sx, sy, 16 + 8 * sin(t * 40), TN.w, on * 0.9, t * 3);
  }
  if (rise > 0 && wane < 1) {
    var spr = tnPyre(G); g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= (1 - wane * wane); g.drawImage(spr, tx - 24 * ws, ty + 4 - H * 1.016, 48 * ws, H * 1.04); g.globalAlpha *= 0.55; g.drawImage(spr, tx - 40 * ws, ty + 4 - H * 0.7, 80 * ws, H * 0.72); g.restore();
    G.glow(g, tx, ty - 2, 24 + 6 * sin(t * 30), TN.w, 0.6 * (1 - wane)); G.ring(g, tx, ty + 2, p.r * (0.3 + 0.9 * ((el * 2.4) % 1)), TN.cy, (1 - (el * 2.4) % 1) * (1 - wane) * 0.8, { w: 2.2 });
    if (!V.lite) { G.sparks(g, tx, ty - 6, (el * 3) % 1, 3 + Math.floor(el * 3), TN.hot, { n: 12, r: p.r * 1.2, up: 1.3, grav: -8, len: 8 }); G.embers(g, tx, ty + 6, p.r * 1.6, 150, t * 3, 41, TN.cy, 14, 1 - wane); }
  }
} });
function tnPts(c) { var Q = []; c.hits(function (hx, hy) { Q.push([hx - c.cx, hy - c.cy]); }, 12); return Q; }
// 끝내기: 하늘의 갑옷들이 쏘아 내린 푸른 빛기둥 여섯이 원을 그리며 돈다
kind('a2tn_sky', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), i, n = V.lite ? 4 : 6, a = u01(el / 0.12) * (1 - u01((el - p.dur + 0.3) / 0.3)), sp = V.calmN ? 0.25 : 1, R = 74 - 8 * u01(el / p.dur), w = (1 - 0.6 * u01((el - p.dur + 0.5) / 0.5)), L = []; for (i = 0; i < n; i++) { var b = i / n * PI * 2 + p.s * el * 2.2 * sp; L.push([x + cos(b) * R, y + 8 + sin(b) * R * 0.58, x + cos(b) * R * 0.34, i, b]); } L.sort(function (A, B) { return A[1] - B[1]; }); g.save(); g.globalCompositeOperation = 'lighter'; L.forEach(function (o) { var i = o[3], up = u01((el - i * 0.03) / 0.1), y0 = S.y - 10, C = [[o[2], y0], [o[2] + (o[0] - o[2]) * up, y0 + (o[1] - y0) * up]]; [[TN.bl, 6.5, 0.4], [TN.cy, 3.4, 0.8], ['#ffffff', 1.5, 1]].forEach(function (m) { g.globalAlpha = a * m[2]; bf(g, m[0], C, function () { return m[1] * w * (0.85 + 0.15 * sin(el * 60 + i)); }); }); if (up >= 1) { G.glow(g, o[0], o[1], 26, TN.cy, a); G.flare(g, o[0], o[1], 22, '#ffffff', a, el * 7 + i); G.ring(g, o[0], o[1], 5 + 15 * ((el * 4 + i * 0.3) % 1), TN.hot, a * (1 - (el * 4 + i * 0.3) % 1), { w: 2, sq: 0.58 }); } }); g.globalCompositeOperation = 'source-over'; if (!V.lite) L.forEach(function (o) { G.sparks(g, o[0], o[1], (el * 3 + o[3] * 0.2) % 1, o[3] + Math.floor(el * 3), TN.gold, { n: 5, r: 22, up: 1.1, len: 5 }); }); g.restore(); g.globalAlpha = 1;
} });
kind('a2tn_melt', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 빛이 지나간 둥근 고랑이 금빛으로 녹아 흐르다 식는다. 안쪽에는 겨눔 눈금이 푸르게 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.4) / 1.4), hot = 1 - u01((el - 1.1) / 2.2), i, j, t = V.calmN ? 0 : el, done = u01(el / 0.55), C = [], R = 70; y += 8; g.save(); g.globalAlpha = a; for (i = 0; i <= 64; i++) { var b = i / 64 * PI * 2; C.push([x + cos(b) * R * (1 + 0.03 * hs(i % 64, 3)), y + sin(b) * R * 0.58 * (1 + 0.03 * hs(i % 64, 5))]); } for (j = 0; j < 6; j++) { var st = Math.round(j * 64 / 6), D = []; for (i = 0; i <= Math.ceil(11 * done); i++) D.push(C[((st + p.s * i) % 64 + 64) % 64]); if (D.length < 2) continue; bf(g, '#1c0c08', D, 5.4); bf(g, '#5c3c28', D.map(function (o) { return [o[0], o[1] + 3]; }), 1.4); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * hot; bf(g, '#ff5a1c', D, 4.2); bf(g, '#ffc050', D, 2.1 + 0.4 * sin(t * 9 + j)); bf(g, '#fffbe0', D, 0.8); g.globalCompositeOperation = 'source-over'; g.globalAlpha = a; } } if (hot > 0) G.glow(g, x, y, 98, '#ff8a30', 0.35 * hot, 0.58);
  g.globalAlpha = a * (0.4 + 0.35 * hot); g.lineCap = 'butt'; [[52, 2, 14, 0.5], [36, 1.4, 9, -0.8]].forEach(function (m) { g.strokeStyle = TN.cy; g.lineWidth = m[1]; for (i = 0; i < m[2]; i++) { var b2 = i / m[2] * PI * 2 + t * m[3]; g.beginPath(); g.ellipse(x, y, m[0], m[0] * 0.58, 0, b2, b2 + PI / m[2] * 1.1); g.stroke(); } }); for (i = 0; i < 12; i++) { b = i * PI / 6; bf(g, TN.cy, [[x + cos(b) * 57, y + sin(b) * 33], [x + cos(b) * (i % 3 ? 61 : 65), y + sin(b) * (i % 3 ? 35.4 : 37.7)]], 0.6); } G.embers(g, x, y, 150, 60, t * 1.3, 4, TN.gold, V.lite ? 4 : 14, a * hot); g.restore();
} });
two('toni', function (id, big, B) { reg(id, big, { motion: big ? '갑옷들의 가슴 빛을 한 줄로 모으기' : '빈 갑옷을 불러 나란히 쏘기',
  cast: function (c) { con(c); var last = B[B.length - 1], P = [], G = tnG(); if (c.v) c.v.tn = { s: c.s0, big: big, qx: c.cx };
    c.who(false, function (hx, hy) { P.push([hx - c.cx, hy - c.cy]); }, 9);
    c.dim(last + (big ? 1.4 : 0.15)).castPose(TN.cy).sfx('ready'); c.at(0.08, function (c2) { c2.sfx('swoosh'); }); if (big) c.at(0.3, function (c2) { c2.sfx('swoosh'); });
    c.fx('tn_lock', { x: c.cx, y: c.cy, r: 40, pts: P, go: last, hot: big ? B[1] + 0.15 : last - 0.22, dur: last + 0.22 });
    c.fx('tn_squad', { x: c.o[0], y: c.o[1], qx: c.cx, qy: c.cy, s: c.s0, big: big, n: big ? 4 : 2, bt: B.slice(), dur: last + (big ? 1.35 : 0.24) });
    c.light(c.cx, c.cy, 30, TN.cy, 0.45, 0.5); if (G) G.buzz(c, 18);
    c.at(last - 0.3, function (c2) { c2.sfx('charge'); });
    if (big) c.at(B[1] + 0.14, function (c2) { c2.sfx('charge').pose('rise', last - B[1] - 0.14, 3); if (G) G.buzz(c2, [10, 70, 10, 70, 10, 70, 14, 50, 18]); }); },
  beat: function (c, i, L) { var G = tnG(), P = tnPts(c), s = c.s0, ox = c.o[0] * 16 + 8, oy = c.o[1] * 16 + 4, src = [], j, S, d = c.cx * 16 + 8 < ox ? -1 : 1, an = Math.atan2(c.cy - c.o[1], c.cx - c.o[0]);
    function palm(k) { S = tnSlot(big, k, s); var hx = ox + S[0], left = c.cx * 16 + 8 < hx; src.push([hx + (left ? -10.6 : 10.6), oy + S[1] - 1.2]); }
    if (!big) {      // 기본: 셋이 한 번에
      palm(0); palm(1); src.push([ox + s * 7, oy - 3]);
      c.fx('tn_blast', { x: c.cx, y: c.cy, r: 40, dur: 0.6 }); c.fx('tn_shot', { x: c.o[0], y: c.o[1], qx: c.cx, qy: c.cy, src: src, w: 3.4, dur: 0.5 });
      if (P.length) c.fx('tn_hits', { x: c.cx, y: c.cy, pts: P, big: 1, dur: 0.45 }); c.fx('tn_burn', { x: c.cx, y: c.cy, r: 34, dur: 3 }); c.at(0.2, function (c2) { c2.sfx('hf_laser').shake(0.12); c2.fx('a2tn_melt', { x: c.cx, y: c.cy, s: s, dur: 4.3 }); c2.fx('a2tn_sky', { x: c.cx, y: c.cy, s: s, dur: 1.5 }); if (G) G.buzz(c2, [30, 60, 30, 60, 30]); });
      c.boom('boom').sfx('thunder').shake(0.3).stop(0.06).flash(TN.w, 0.08).wash(TN.cy, 0.06, 0.5).light(c.cx, c.cy, 42, TN.cy, 0.8, 0.45).lunge(); if (G) G.buzz(c, [60, 30, 90]);
      c.at(0.25, function (c2) { c2.shake(0.14); }); bits(c, c.cx, c.cy, [TN.gold, TN.hot, TN.cy], 8); return; }
    if (!L) {      // 각성의 두 번: 왼쪽 둘이 곧게, 오른쪽 둘이 엇갈려 훑는다
      palm(i ? 1 : 0); palm(i ? 3 : 2); if (!i) src.push([ox + s * 7, oy - 3]);
      c.fx('tn_shot', { x: c.o[0], y: c.o[1], qx: c.cx, qy: c.cy, src: src, w: 2.2, sw: i ? an + 0.9 : 0, r: 40, dur: i ? 0.4 : 0.3 });
      if (P.length) c.fx('tn_hits', { x: c.cx, y: c.cy, pts: P, sd: i * 5, dur: 0.36 });
      c.boom('thunder').sfx(i ? 'swoosh' : 'tap').shake(0.16).stop(0.03).light(c.cx, c.cy, 36, TN.cy, 0.6, 0.3); if (!i) c.lunge(); if (G) G.buzz(c, 24); bits(c, c.cx, c.cy, [TN.cy, TN.hot], 4); return; }
    c.fx('tn_uni', { x: c.o[0], y: c.o[1], qx: c.cx, qy: c.cy, s: s, r: 40, hold: 0.62, dur: 1.15 });      // 끝내기: 큰 조각부터
    c.fx('tn_burn', { x: c.cx, y: c.cy, r: 38, big: 1, ln: [0, 0, an, Math.min(70, Math.hypot(c.cx - c.o[0], c.cy - c.o[1]) * 16 - 26)], dur: 3.6 });
    c.at(0.75, function (c2) { c2.sfx('hf_laser').shake(0.14); c2.fx('a2tn_melt', { x: c.cx, y: c.cy, s: s, dur: 4.4 }); c2.fx('a2tn_sky', { x: c.cx, y: c.cy, s: s, dur: 1.9 }); });
    c.fx('tn_blast', { x: c.cx, y: c.cy, r: 46, big: 1, dur: 0.75 }); if (P.length) c.fx('tn_hits', { x: c.cx, y: c.cy, pts: P, big: 1, sd: 9, dur: 0.5 });
    c.boom('boom').sfx('thunder').shake(0.45).stop(0.08).flash(TN.w, 0.1).wash(TN.cy, 0.1, 0.8).light(c.cx, c.cy, 44, TN.cy, 0.85, 0.7).pose('back', 0.6, 4);
    [0.15, 0.3, 0.45, 0.6].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.3 - 0.05 * j); }); }); c.at(0.5, function (c2) { c2.boom('quakeHit'); });
    if (G) G.buzz(c, [80, 40, 150, 40, 110, 50, 80, 60, 60]); if (!c.lite) c.spray(c.cx, c.cy, [TN.cy, TN.hot, TN.gold], 18, -PI / 2, 1.4, { spd: 80, grav: 150, life: 0.7, size: 1.5 }); } }); });

// ───────── 헐크 ─────────
var HK = { ink: '#14301c', skin: '#5cb848', lit: '#a0e070', dark: '#2c6c34', cloth: '#6c4c9c', rock: '#8c7c64', dust: '#d8ccb0' };
kind('hk_none', { L: 0, draw: function () {} });
function fistd(g, s) {      // 8.9.33 다시 그렸다. 아래로 내리친 초록 주먹 하나 (손마디가 원점에 닿는다): 둥근 팔뚝의 명암과 힘줄, 손가락 넷의 마디, 찢긴 소매
  var gr, i; g.scale(s, 1); g.lineJoin = 'round';
  pts(g, [[-10, -14], [-15, -34], [-13, -54], [13, -54], [16, -34], [11, -14]]); g.lineWidth = 3; g.strokeStyle = HK.ink; g.stroke(); gr = g.createLinearGradient(-15, 0, 16, 0); gr.addColorStop(0, HK.lit); gr.addColorStop(0.28, HK.skin); gr.addColorStop(0.7, '#3f9238'); gr.addColorStop(1, HK.dark); g.fillStyle = gr; g.fill();      // 팔뚝
  g.strokeStyle = HK.dark; g.lineWidth = 1.3; g.beginPath(); g.moveTo(-3, -50); g.quadraticCurveTo(2, -36, -2, -20); g.moveTo(6, -48); g.quadraticCurveTo(9, -34, 6, -22); g.stroke(); g.strokeStyle = HK.lit; g.lineWidth = 1; g.beginPath(); g.moveTo(-9, -48); g.quadraticCurveTo(-11, -34, -7, -22); g.stroke();
  pk(g, HK.ink, HK.cloth, [[-17, -48], [-9, -44], [-4, -50], [3, -43], [9, -49], [17, -45], [15, -60], [-15, -60]], 2.4); poly(g, '#8c6cc0', [[-15, -58], [-6, -58], [-8, -48], [-15, -50]]); poly(g, '#46306c', [[8, -58], [15, -58], [16, -47], [9, -50]]);
  g.beginPath(); g.moveTo(-18, -8); g.bezierCurveTo(-20, -24, -10, -27, 0, -26); g.bezierCurveTo(12, -27, 21, -22, 19, -7); g.bezierCurveTo(18, 2, -17, 2, -18, -8); g.closePath(); g.lineWidth = 3.4; g.strokeStyle = HK.ink; g.stroke(); gr = g.createRadialGradient(-7, -19, 2, 0, -12, 24); gr.addColorStop(0, '#c4f494'); gr.addColorStop(0.35, HK.skin); gr.addColorStop(1, HK.dark); g.fillStyle = gr; g.fill();      // 손등
  for (i = 0; i < 4; i++) { var kx = -12.6 + i * 8.6; gr = g.createRadialGradient(kx - 1.4, -5, 0.5, kx, -3.4, 5.4); gr.addColorStop(0, '#d4fca4'); gr.addColorStop(0.5, HK.skin); gr.addColorStop(1, '#2f7a30'); ell(g, kx, -3.4, 4.8, 4.6); g.lineWidth = 2.2; g.strokeStyle = HK.ink; g.stroke(); g.fillStyle = gr; g.fill(); g.strokeStyle = HK.dark; g.lineWidth = 0.9; g.beginPath(); g.moveTo(kx - 2.6, -7.4); g.lineTo(kx + 2.6, -7.8); g.stroke(); }      // 손마디
  gr = g.createRadialGradient(12.6, -15, 0.5, 14, -13, 7); gr.addColorStop(0, '#d4fca4'); gr.addColorStop(0.5, HK.skin); gr.addColorStop(1, HK.dark); ell(g, 14, -13, 5, 7); g.lineWidth = 2.2; g.strokeStyle = HK.ink; g.stroke(); g.fillStyle = gr; g.fill();      // 엄지
}
kind('hk_smash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 소매가 터지며 두 주먹이 부풀어 오르고, 함께 내리찍는다
  var el = f * p.dur, grow = X.ease(sg(el, 0.04, p.go * 0.6)), up = X.ease(sg(el, p.go * 0.3, p.go - 0.1)), h = sg(el, p.go - 0.1, p.go), j = V.calmN ? 0 : sin(el * 70) * 1.4 * (1 - h) * grow; h *= h; if (K.G) K.G.glow(g, x, y - 26, 50 * (0.5 + 0.5 * grow), HK.skin, 0.45 * min(1, f * 8) * min(1, (1 - f) * 6)); [-1, 1].forEach(function (s) { put(g, x + s * p.w + j, y + 9 - (10 + up * 30) * (1 - h), p.sz * (0.55 + 0.45 * grow) * (1 + h * 0.06), p.sz * (0.55 + 0.45 * grow) * (1 - h * 0.06), s * (0.24 - h * 0.18), function () { g.globalAlpha = min(1, f * 8) * min(1, (1 - f) * 6); fistd(g, s); }); }); if (p.big && !h) { g.globalAlpha = 0.9 * min(1, f * 6); g.strokeStyle = W; g.lineWidth = 1.8; ell(g, x - 6, y - 22, 4.6, 4); g.stroke(); ell(g, x + 6, y - 22, 4.6, 4); g.stroke(); bf(g, W, [[x - 1.6, y - 22], [x + 1.6, y - 22]], 0.8); } g.globalAlpha = 1;
} });
kind('hk_grid', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 그어지는 초록 네모칸. 내리치면 칸마다 솟는다
  var el = f * p.dur, u = X.ease(sg(el, 0, 0.4)), h = el > p.go ? sin(PI * sg(el, p.go, p.go + 0.5)) : 0, a = min(1, (1 - f) * 4), i, k; for (k = -2; k <= 2; k++) for (i = -2; i <= 2; i++) { if (Math.abs(i) + Math.abs(k) > 2) continue; var X1 = x + i * 16, Y1 = y + k * 16, H = h * (15 - 4 * (Math.abs(i) + Math.abs(k))); if (h) { g.globalAlpha = a; pk(g, HK.ink, HK.rock, [[X1 - 7.6, Y1 + 7], [X1 - 7.6, Y1 - 7 - H], [X1 + 7.6, Y1 - 7 - H], [X1 + 7.6, Y1 + 7]], 1.6); poly(g, HK.lit, [[X1 - 7, Y1 - 7 - H], [X1 + 7, Y1 - 7 - H], [X1 + 7, Y1 + 4 - H], [X1 - 7, Y1 + 4 - H]]); } g.globalAlpha = a * 0.9; g.strokeStyle = HK.lit; g.lineWidth = 1.6; g.strokeRect(X1 - 7.6 * u, Y1 - 7.6 * u - H, 15.2 * u, 15.2 * u); } g.globalAlpha = 1;
} });
kind('hk_body', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 커진 동안: 큰 주먹 둘이 몸 양옆에서 흔들리다 번갈아 땅을 울린다. 맞을수록 커진다
  var o = U.follow(V, p), B = st(V, p, 'hk_rage') || st(V, p, 'hk_rage2'), v = B ? B.v : 0, a = min(1, p.t * 3) * min(1, (p.dur - p.t) * 2), k = p.t % 2.4, n = Math.floor(p.t / 2.4), h = p.t > 2.3 && k < 0.5 ? 1 - k / 0.5 : 0, up = X.ease(sg(k, 1.8, 2.36)), z = 0.36 + v * 0.05; [-1, 1].forEach(function (s, i) { var me = (n + i) % 2, hitme = h && !me; put(g, o[0] + s * 15, o[1] + 7 - (me ? up * 16 : 0) - (hitme ? 0 : 4) + (V.calmN ? 0 : sin(p.t * 5 + i * PI) * 1.4), z, z, s * 0.2, function () { g.globalAlpha = a * 0.92; fistd(g, s); }); }); if (h && K.G) { g.globalAlpha = 1; K.G.ring(g, o[0], o[1] + 6, 12 + 46 * (1 - h), HK.lit, h * a, { w: 2 }); K.G.dust(g, o[0], o[1] + 6, 1 - h, 7 + n, 0.7 * h * a, false); K.G.pool(g, o[0], o[1] + 2, 30, HK.lit, 0.5 * h * a); } if (h) { var R = 40 * (1 - h) + 12; g.globalAlpha = h * a; g.strokeStyle = HK.dust; g.lineWidth = 3 * h; ell(g, o[0], o[1] + 6, R, R * 0.55); g.stroke(); for (var i = 0; i < 9; i++) { var b = i * 0.7, d = R * (0.7 + hs(i, 3) * 0.4); disc(g, HK.rock, o[0] + cos(b) * d, o[1] + 6 + sin(b) * d * 0.55 - sin(PI * (1 - h)) * 16, 2.4); } } g.globalAlpha = 1;
} });
// 8.9.32 내리친 순간: 초록 섬광과 퍼지는 고리, 튀는 돌과 불티 (한 조각). 끝 박자는 둘레에 돌기둥이 솟는다
kind('hk_boom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, h = u01(el / 0.55), R = p.R, i, an, d, k, H, bx, by, a = 1 - u01((el - p.dur + 0.5) / 0.5);
  y += 4;
  if (p.fin) { var ck = G.out(el / 0.32), ca2 = 1 - u01((el - 0.9) / (p.dur - 0.9)), j; for (i = 0; i < (V.lite ? 5 : 9); i++) { an = i / 9 * PI * 2 + 0.5; j = (150 + 50 * hs(i, 7)) * ck; g.save(); g.strokeStyle = '#0c1408'; g.lineWidth = 4.2; g.lineCap = 'round'; g.globalAlpha *= 0.85 * ca2; g.beginPath(); g.moveTo(x + cos(an) * R * 0.5, y + sin(an) * R * 0.28); g.lineTo(x + cos(an) * j, y + sin(an) * j * 0.55); g.stroke(); g.restore(); G.bolt(g, x + cos(an) * R * 0.5, y + sin(an) * R * 0.28, x + cos(an) * j, y + sin(an) * j * 0.55, '#3f9238', 0.6 * ca2 * (1 - u01(el / 0.9) * 0.7), i + 3, { jit: 3, segs: 9, w: 1, fork: 0 }); }      // 화면 끝까지 달리는 땅의 금
    if (el > 0.12 && el < 0.8) G.ring(g, x, y, 30 + 190 * G.out((el - 0.12) / 0.68), HK.lit, (1 - (el - 0.12) / 0.68) * 0.8, { w: 2.6 }); }
  if (h < 1) { G.hit(g, x, y - 6, p.fin ? 34 : 26, h, HK.lit, 3); G.ring(g, x, y, 12 + R * 1.25 * G.out(h), HK.dust, (1 - h) * (1 - h), { w: 3.6 * (1 - h) + 0.6 }); G.ring(g, x, y, 8 + R * 0.8 * G.out(h), HK.lit, (1 - h) * 0.8, { w: 1.6 });
    if (!V.lite) { G.sparks(g, x, y - 6, h, 5, HK.lit, { n: 12, r: R * 0.9, up: 0.7, len: 8 }); G.debris(g, x, y, h, 8, HK.rock, { n: p.fin ? 14 : 9, r: R, h: p.fin ? 38 : 26, s: 3.4 }); } }
} });
// 내리친 자리: 꺼진 땅과 초록빛이 새는 금, 천천히 걷히는 흙먼지
kind('hk_crater', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 1.4), R = p.R, q = u01(el / (p.dur - 0.2)), i;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 2.5, '#0c1408', 1, 0.6); G.soft(g, x, y, R * 1.7, '#0c1408', 1, 0.6); G.crack(g, x, y - 4, R * 1.05 * G.out(el * 6), 7, 0.95, hot > 0 ? HK.lit : null);
  if (hot > 0) { G.pool(g, x, y - 4, R, HK.lit, 0.6 * hot); G.embers(g, x, y, R * 1.6, 40, G.t(V, time) * 1.3, 4, HK.lit, V.lite ? 4 : 9, hot); }
  g.restore();
  G.puff(g, x, y + 2, q, 61, HK.dust, 0.5, { n: 8, r: R * 1.3, s: 13, flat: 1 });
} });
// 여는 장면: 발밑이 어두워지고 초록 기운이 오르며 잔돌이 떤다
kind('hk_rise', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.12) * min(1, (p.dur - el) / 0.15), k = G.io(f), t = G.t(V, time), i, an, r;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, 80 * G.out(el * 4), '#0c1408', 0.85, 0.6); G.ring(g, x, y, 40 + 24 * (1 - k), HK.lit, 0.5 * k, { w: 1.4 }); G.pool(g, x, y - 4, 26 + 14 * k, HK.skin, 0.5 + 0.4 * k); G.crack(g, x, y - 4, 10 + 20 * k, 3, 0.8 * k);
  G.embers(g, x, y, 56, 40 + 20 * k, t * 1.6, 5, HK.lit, V.lite ? 5 : 10, k);
  if (!V.lite) for (i = 0; i < 8; i++) { an = hs(i, 2) * PI * 2; r = 14 + 26 * hs(i, 3); put(g, x + cos(an) * r, y + 2 + sin(an) * r * 0.5 - k * (4 + 12 * hs(i, 5)) + sin(t * 30 + i) * 0.8, 1, 1, i, function () { g.globalAlpha = a * k; poly(g, '#2a2420', [[-2.4, 1.6], [0.2, -2.4], [2.5, 1.4]]); poly(g, HK.rock, [[-1.6, 1], [0.2, -1.7], [0.9, 0.8]]); }); }
  g.restore();
} });
// 깨진 땅 한 판 (한 번 구워 둔다): 한가운데가 꺼지고 둘레의 땅 조각이 저마다 기울어 솟았다. 틈마다 초록빛이 샌다
function hkSlab() { return a2bake('hkSlab', 440, 440, function (q) {
  var R = [34, 78, 128, 178, 214], N = [7, 10, 14, 18], i, j, k, gr = q.createRadialGradient(220, 220, 10, 220, 220, 216); q.lineJoin = 'round';
  gr.addColorStop(0, '#f4ffc0'); gr.addColorStop(0.16, '#a8f060'); gr.addColorStop(0.5, '#4ca838'); gr.addColorStop(0.85, '#1c5820a0'); gr.addColorStop(1, '#1c582000'); q.fillStyle = gr; q.fillRect(0, 0, 440, 440);
  function at2(r, a, sd) { var z = r * (1 + (hs(sd, 3) - 0.5) * 0.16); return [220 + cos(a) * z, 220 + sin(a) * z]; }
  for (i = 3; i >= 0; i--) for (j = 0; j < N[i]; j++) { if (i === 3 && hs(j, 17) < 0.35) continue; var a0 = (j + 0.3 * hs(j, i + 1)) / N[i] * PI * 2 + i, a1 = (j + 1 + 0.3 * hs((j + 1) % N[i], i + 1)) / N[i] * PI * 2 + i, g0 = 2.6 / R[i], A = at2(R[i] + 3, a0 + g0, i * 50 + j), B = at2(R[i] + 3, a1 - g0, i * 50 + j + 1), C = at2(R[i + 1] - 3, a1 - g0 * 0.6, i * 50 + j + 21), D = at2(R[i + 1] - 3, a0 + g0 * 0.6, i * 50 + j + 20), M = at2((R[i] + R[i + 1]) / 2 + 3, (a0 + a1) / 2, j + 70), am = (a0 + a1) / 2, lt = -sin(am) * 0.5 - cos(am) * 0.35, Z = [A, B, C, M, D], base = hs(j, i + 30) < 0.4 ? '#6c5c46' : '#7c6a50';
    q.fillStyle = '#0e140a'; pts(q, [A, B, C, D].map(function (o) { return [o[0], o[1] + 7 - i]; })); q.fill(); q.fillStyle = K.G.tone(base, lt * 0.55 - 0.08); pts(q, [A, B, C, D]); q.fill(); q.fillStyle = K.G.tone(base, lt * 0.55 + 0.16); pts(q, [D, C, M]); q.fill(); q.fillStyle = K.G.tone(base, lt * 0.55 - 0.22); pts(q, [A, B, M]); q.fill(); q.strokeStyle = '#12180c'; q.lineWidth = 1.6; pts(q, [A, B, C, D]); q.stroke(); q.strokeStyle = lt > 0 ? '#d8c8a0' : '#8c7c60'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(D[0], D[1]); q.lineTo(C[0], C[1]); q.stroke();
    if (i > 1) { q.fillStyle = '#3c7c38'; q.globalAlpha = 0.8; for (k = 0; k < 4; k++) { var u = hs(k, j + i), v = 0.55 + 0.35 * hs(k, j + 9), ex = A[0] + (B[0] - A[0]) * u, ey = A[1] + (B[1] - A[1]) * u; q.beginPath(); q.ellipse(ex + (D[0] - A[0]) * v, ey + (D[1] - A[1]) * v, 7, 4, am, 0, PI * 2); q.fill(); } q.globalAlpha = 1; } }
  q.globalCompositeOperation = 'destination-in'; gr = q.createRadialGradient(220, 220, 120, 220, 220, 218); gr.addColorStop(0, '#000'); gr.addColorStop(0.6, '#000'); gr.addColorStop(1, '#0000'); q.fillStyle = gr; q.fillRect(0, 0, 440, 440); }); }
function hkRock(k) { return a2bake('hkRock' + k, 72, 72, function (q) { var P = [], i; for (i = 0; i < 9; i++) P.push([36 + cos(i * 0.698) * (22 + 9 * hs(i, k + 1)), 36 + sin(i * 0.698) * (19 + 9 * hs(i, k + 5))]); q.lineJoin = 'round'; pts(q, P); q.lineWidth = 5; q.strokeStyle = '#16120c'; q.stroke(); q.fillStyle = '#75644c'; q.fill(); q.fillStyle = '#a8966f'; pts(q, [P[4], P[5], P[6], P[7], [40, 26], [24, 34]]); q.fill(); q.fillStyle = '#e0d0a4'; pts(q, [P[5], P[6], [33, 20], [22, 25]]); q.fill(); q.fillStyle = '#453824'; pts(q, [P[0], P[1], P[2], P[3], [32, 48], [48, 38]]); q.fill(); q.strokeStyle = '#2c2418'; q.lineWidth = 2; q.beginPath(); q.moveTo(24, 34); q.lineTo(40, 26); q.lineTo(48, 38); q.lineTo(32, 48); q.closePath(); q.moveTo(48, 38); q.lineTo(P[0][0], P[0][1]); q.stroke(); q.fillStyle = '#4c9c3c'; pts(q, [P[6], P[7], [44, 18], [36, 20]]); q.fill(); }); }
kind('a2hk_land', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = hkSlab(); if (!G || !im) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2.6), r = p.R * (0.35 + 0.65 * G.out(el / 0.16)), t = G.t(V, time); y += 6; g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 1.9, '#0a0e06', 1, 0.6); G.soft(g, x, y, r * 1.5, '#0a0e06', 0.9, 0.6);
  g.save(); g.translate(x, y); g.scale(1, 0.6); g.imageSmoothingEnabled = true; g.drawImage(im, -r, -r, r * 2, r * 2); g.restore(); G.glow(g, x, y, r * (0.5 + 0.5 * hot), HK.lit, 0.3 + 0.55 * hot, 0.6); G.glow(g, x, y, r * 0.34, '#e8ffb0', (0.5 + 0.2 * sin(t * 5)) * (0.3 + 0.7 * hot), 0.6);
  G.embers(g, x, y + 8, r * 1.6, 84, t * 1.2, 4, HK.lit, V.lite ? 6 : 16, 0.5 + 0.5 * hot); g.restore();
} });
// 끝내기: 초록 충격이 하늘까지 솟고, 들린 바윗덩이들이 화면 위로 날아올랐다가 하나씩 떨어져 박힌다
kind('a2hk_fly', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), H = y - S.y + 30, i, b = u01(el / 0.55), n = V.lite ? 6 : 13; y += 6;
  if (b < 1) { G.pillar(g, x, y, p.R * 0.62 * (1 - b * 0.5), H * 1.15 * G.out(b * 2.6), '#58c83c', (1 - b) * 0.95); g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var q = u01(b * 1.5 - i * 0.14), rr = p.R * (0.4 + 1.5 * G.out(q)); if (q <= 0 || q >= 1) continue; g.strokeStyle = i ? HK.lit : W; g.lineWidth = 5 * (1 - q) + 0.8; g.globalAlpha = (1 - q) * 0.85; g.beginPath(); g.ellipse(x, y, rr, rr * 1.15, 0, PI * 1.02, PI * 1.98); g.stroke(); g.beginPath(); g.ellipse(x, y, rr, rr * 0.6, 0, 0, PI * 2); g.stroke(); } g.restore(); }
  g.imageSmoothingEnabled = true; for (i = 0; i < n; i++) { var an = (i + 0.6 * hs(i, 2)) / n * PI * 2, T = 0.95 + 0.75 * hs(i, 3), d = p.R * (0.9 + 0.75 * hs(i, 4)), u = el / T, land = u >= 1, k = min(1, u), h = (H * (0.5 + 0.65 * hs(i, 5))) * 4 * k * (1 - k), px = x + cos(an) * d * (0.2 + 0.8 * k), py = y + sin(an) * d * 0.6 * (0.2 + 0.8 * k), z = 5 + 8 * hs(i, 6), im = hkRock(i % 4), e = u01((el - T) / 0.4), a = 1 - u01((el - p.dur + 0.7) / 0.7); if (!im) break;
    g.save(); g.globalAlpha *= a; G.shadow(g, px, py - 3, z * (1.6 - h / (H * 1.6)), 0.5); if (!land && !V.calmN && !V.lite) G.streak(g, px - cos(an) * 8, py - h - (k < 0.5 ? -1 : 1) * 26, px, py - h, z * 0.5, HK.lit, 0.4); g.save(); g.translate(px, py - h - (land ? z * 0.35 : 0)); g.rotate(i + k * 7 * (i % 2 ? 1 : -1)); g.drawImage(im, -z * 1.3, -z * 1.3, z * 2.6, z * 2.6); g.restore(); g.restore();
    if (land && e < 1) { G.puff(g, px, py, e, i, '#d8ccb0', 0.7, { n: 5, r: 18, s: 7, flat: 1 }); G.debris(g, px, py, e, i + 4, HK.rock, { n: 5, r: 18, h: 14, s: 2.2 }); } }
} });
function hkTown(k) { return a2bake('hkTown' + k, 180, 260, function (q) {      // 거리의 물건 넷 (원점 90, 246): 휘어진 가로등 · 신호등 · 소화전 · 찌그러진 차
  q.translate(90, 246); q.lineJoin = q.lineCap = 'round'; function L(P, w, a, b) { [['#101418', w + 9], [a, w], [b, w * 0.3]].forEach(function (m) { q.strokeStyle = m[0]; q.lineWidth = m[1]; q.beginPath(); q.moveTo(P[0], P[1]); q.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); q.stroke(); }); } function R2(x, y, w, h, r, c) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); q.fillStyle = c; q.fill(); q.lineWidth = 6; q.strokeStyle = '#101418'; q.stroke(); }
  if (k === 0) { L([0, 0, -8, -90, 44, -120, 4, -196], 13, '#5c7080', '#a8c0d0'); L([4, -196, -6, -226, 40, -232, 56, -206], 11, '#5c7080', '#a8c0d0'); q.fillStyle = '#101418'; q.beginPath(); q.moveTo(34, -208); q.lineTo(78, -204); q.lineTo(70, -186); q.lineTo(40, -188); q.fill(); q.fillStyle = '#fff0a0'; q.beginPath(); q.ellipse(56, -188, 15, 8, 0.1, 0, PI * 2); q.fill(); } else if (k === 1) { L([0, 0, 10, -60, -26, -90, -6, -130], 13, '#506070', '#98acbc'); q.save(); q.translate(-6, -128); q.rotate(-0.24); R2(-25, -100, 50, 104, 11, '#f0b828'); ['#ff4838', '#ffd838', '#50e068'].forEach(function (c, i) { q.fillStyle = '#281c08'; q.beginPath(); q.arc(0, -80 + i * 31, 14, 0, PI * 2); q.fill(); q.fillStyle = c; q.beginPath(); q.arc(0, -80 + i * 31, 11, 0, PI * 2); q.fill(); q.fillStyle = '#ffffffb0'; q.beginPath(); q.arc(-4, -84 + i * 31, 3, 0, PI * 2); q.fill(); }); q.restore(); } else if (k === 2) { R2(-27, -18, 54, 18, 5, '#b02420'); R2(-20, -84, 40, 70, 7, '#e83c30'); R2(-34, -62, 68, 20, 7, '#c82c28'); R2(-25, -96, 50, 15, 6, '#f8685c'); q.beginPath(); q.arc(0, -96, 17, PI, 0); q.fillStyle = '#e83c30'; q.fill(); q.stroke(); q.fillStyle = '#ffffff60'; q.fillRect(-14, -80, 7, 58); } else { q.rotate(-0.13); R2(-78, -52, 156, 42, 15, '#3890e0'); q.beginPath(); q.moveTo(-46, -50); q.quadraticCurveTo(-34, -88, -6, -84); q.lineTo(8, -74); q.lineTo(22, -86); q.quadraticCurveTo(44, -84, 52, -50); q.closePath(); q.fillStyle = '#60b0f4'; q.fill(); q.stroke(); q.fillStyle = '#c8f0ff'; q.beginPath(); q.moveTo(-34, -54); q.quadraticCurveTo(-26, -78, -6, -76); q.lineTo(-4, -54); q.fill(); q.beginPath(); q.moveTo(4, -54); q.lineTo(20, -76); q.quadraticCurveTo(36, -76, 42, -54); q.fill(); q.strokeStyle = '#101418'; q.lineWidth = 3; q.beginPath(); q.moveTo(-26, -58); q.lineTo(-14, -70); q.lineTo(-10, -58); q.moveTo(0, -48); q.lineTo(0, -14); q.stroke(); [-44, 46].forEach(function (x) { q.fillStyle = '#101418'; q.beginPath(); q.arc(x, -9, 20, 0, PI * 2); q.fill(); q.fillStyle = '#98a8b8'; q.beginPath(); q.arc(x, -9, 9, 0, PI * 2); q.fill(); }); q.fillStyle = '#fff0a0'; q.beginPath(); q.ellipse(72, -36, 6, 9, 0, 0, PI * 2); q.fill(); } }); }
// 끝내기: 땅이 뒤집히며 거리가 통째로 튀어 오른다. 휘어진 가로등이 깜박이고 소화전은 물을 뿜고 신호등은 정신없이 바뀐다. 각성은 찌그러진 차들이 하늘에서 떨어져 구른다
kind('a2hk_town', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var I = Q.b.ring(x, y, p.big ? 12 : 9, 86, 52, 0.3); al *= 1 - 0.42 * u01((t - 2.7) / 0.8); g.save(); g.globalAlpha *= al; I.forEach(function (o) { if (p.big && o[2] % 3 === 2) o = [x + (o[0] - x) * 1.2, y + (o[1] - y) * 1.36, o[2]]; var k = p.big && o[2] % 3 === 2 ? 3 : [0, 2, 1][o[2] % 3], T = 0.05 + o[2] * 0.06 + (k === 3 ? 0.6 : 0), u = (t - T) / 0.3, z = (o[1] < y ? 0.36 : 0.28) * (k === 3 ? 1.05 : 1), fl = o[2] % 2 ? 1 : -1; if (u <= 0) return; var h = k === 3 ? (u < 1 ? -160 * (1 - u * u) : -10 * Math.abs(sin((t - T - 0.3) * 9)) * Math.exp(-(t - T - 0.3) * 4)) : 0, r = k === 3 && u < 1 ? (1 - u) * 5 : 0.06 * sin((t - T) * 22) * Math.exp(-(t - T) * 4), s2 = k === 3 ? 1 : G.back(u); G.shadow(g, o[0], o[1] + 2, k === 3 ? 30 : 15, 0.5); var dq = (t - T - (k === 3 ? 0.3 : 0)) / 0.8; if (dq > 0 && dq < 1) G.dust(g, o[0], o[1] + 3, dq, o[2], 0.8); Q.b.stamp(g, hkTown(k), o[0], o[1] + 3 + h, 90, 246, r, z * fl, z * s2); if (u < 1) return; if (k === 0) { var on = V.calmN ? 1 : hs(o[2], Math.floor(t * 9)) > 0.28 ? 1 : 0.15, lx = o[0] + fl * 56 * z, ly = o[1] - 185 * z; G.glow(g, lx, ly, 26, '#ffe880', on); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * 0.22 * on; poly(g, '#fff0a0', [[lx - 4, ly], [lx + 4, ly], [lx + 22, ly + 52], [lx - 22, ly + 52]]); g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; } else if (k === 1) { var w = Math.floor(tm * 5 + o[2]) % 3; G.glow(g, o[0] + fl * (-6 - 17 + w * 7) * z, o[1] - (204 - w * 31) * z, 20, ['#ff4838', '#ffd838', '#50ff70'][w], 1); } else if (k === 2) { for (i = 0; i < (V.lite ? 8 : 20); i++) { var q = (tm * 1.3 + i / 20) % 1, sd = (i % 2 ? 1 : -1) * (5 + 26 * hs(i, 3)), wx = o[0] + sd * q, wy = o[1] - 110 * z - 54 * 4 * q * (1 - q) * (0.6 + 0.5 * hs(i, 4)) + 40 * q * q; disc(g, '#2878c0', wx, wy, 2.5, 2.9); disc(g, i % 3 ? '#a0e4ff' : '#ffffff', wx, wy - 0.4, 1.7, 2.1); } } }); g.restore(); g.globalAlpha = 1;
} });
two('hunk', function (id, big, B) { reg(id, big, { motion: big ? '자로 잰 자리를 두 주먹으로 내리치기' : '커져서 땅을 울리며 걷기',
  cast: function (c) { con(c); var g = B[B.length - 1]; c.dim(g + (big ? 0.8 : 0.15)).castPose(HK.lit).sfx('charge'); c.hkR = c.fx('hk_rise', { x: c.o[0], y: c.o[1], dur: B[0] + 0.1 }); K.G.buzz(c, [12, 70, 12, 70, 12]); c.at(0.2, function () { c.sfx('shout'); }); if (big) c.fx('hk_grid', { x: c.o[0], y: c.o[1], go: g, dur: g + 1 }); c.fx('hk_smash', { x: c.o[0], y: c.o[1], sz: big ? 0.8 : 0.92, w: 19, big: big, go: B[0], dur: big ? B[0] + 0.24 : B[0] + 0.4 }); if (big) c.at(B[0] + 0.2, function () { c.fx('hk_smash', { x: c.o[0], y: c.o[1], sz: 1.05, w: 21, big: 1, go: B[1] - B[0] - 0.2, dur: B[1] - B[0] + 0.2 }); }); },
  cancel: function (c) { c.hkCut = true; if (c.hkT) c.hkT.dur = c.hkT.t; if (c.hkR) c.hkR.t = c.hkR.dur; },
  beat: function (c, i, L) { var R = big && L ? 50 : 38; c.fx('hk_boom', { x: c.ux, y: c.uy, R: R, fin: L, dur: L ? 1.8 : 0.6 }); if (L) c.at(0.4, function (c2) { if (c.hkCut) return; c2.boom('quakeHit').shake(0.4); c.hkT = c2.fx('a2hk_town', { B: (big ? 1.5 : 1), x: c.ux, y: c.uy, big: big, dur: big ? 5 : 4.4 }); K.G.buzz(c2, [60, 30, 30, 30, 30, 30, 30]); if (big) [0.9, 1.2, 1.5].forEach(function (d) { c2.at(K.two.b.unw(d, (big ? 1.5 : 1)), function (c3) { if (!c.hkCut) { c3.sfx('slam').shake(0.26); K.G.buzz(c3, 50); } }); }); }); if (L) { c.fx('a2hk_land', { x: c.ux, y: c.uy, R: big ? 98 : 84, dur: 4.6 }); c.fx('a2hk_fly', { x: c.ux, y: c.uy, R: big ? 64 : 54, dur: 3 }); [1, 1.2, 1.4, 1.6].forEach(function (t, j) { c.at(t, function (c2) { if (c.hkCut) return; c2.sfx('quakeHit').shake(0.16 - 0.02 * j); K.G.buzz(c2, 18); }); }); } else c.fx('hk_crater', { x: c.ux, y: c.uy, R: R, dur: 1.4 }); K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) { c.flash(W, 0.1).wash(HK.skin, 0.08, 0.6); [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c.hkCut) c2.shake(0.26 - 0.06 * j); }); }); } c.boom(L ? 'quakeHit' : 'slam').shake(L ? (big ? 0.45 : 0.32) : 0.24).stop(L ? 0.09 : 0.04).light(c.ux, c.uy, 42, HK.lit, 0.5, 0.3); c.fx('shock', { x: c.ux, y: c.uy + 0.3, r0: 8, r: big && L ? 62 : 46, w: 5, dust: HK.dust, c: HK.dust, dur: 0.5 }); c.hits(function (x, y) { bits(c, x, y, [HK.rock, HK.dust, HK.lit], 5, { spd: 90, up: 90, grav: 200, life: 0.6, size: 2.8 }); }, 6); } }); });

// ───────── 로키 ─────────
var RK = { ink: '#0c2c1c', green: '#48c870', lit: '#c0ffc8', gold: '#e8c050', dark: '#1c5438' };
// 8.9.33 다시 그렸다. 뿔 투구의 헛것 하나 (발밑이 원점): 망토의 주름과 금빛 테, 휜 금뿔, 푸른 보석이 빛나는 홀. 얼굴은 그리지 않는다 (투구의 그늘)
function rkStaff(g, G, x0, y0, an, L, lit) { g.save(); g.translate(x0, y0); g.rotate(an); bf(g, RK.ink, [[0, 0], [L, 0]], 2.1); bf(g, '#a8842c', [[0, 0], [L, 0]], 1.2); bf(g, '#fff0a8', [[1, -0.5], [L - 2, -0.5]], 0.35); pk(g, RK.ink, RK.gold, [[L - 2, -1.6], [L + 5, -5.4], [L + 12, 0], [L + 5, 5.4], [L - 2, 1.6], [L + 4, 0]], 1.4); poly(g, '#fff0a8', [[L + 1, -1.8], [L + 5, -4.2], [L + 9, -1.4], [L + 5, -1.6]]); disc(g, '#0c2c5c', L + 5, 0, 2.6); disc(g, '#58c0ff', L + 4.6, -0.4, 1.9); disc(g, '#ffffff', L + 4, -1, 0.7); if (G) { G.glow(g, L + 5, 0, 7 + 6 * lit, '#58c0ff', 0.6 + 0.4 * lit); if (lit > 0) G.flare(g, L + 5, 0, 10 * lit + 3, '#dff4ff', lit, 0.5); } g.restore(); }
function horned(g, bow, G, lit) {      // 사람 꼴이 아니라 초록 불꽃 위에 떠 있는 금빛 뿔 투구와 창
  var i, b = bow ? 0.34 : 0; [[RK.ink, 12.4], [RK.dark, 11], [RK.green, 8.2], [RK.lit, 4.2], ['#f0fff0', 1.7]].forEach(function (m, n) { [[0, 0], [-8, 0.66], [8, 0.66]].forEach(function (o) { if (o[0] && (n === 1 || n === 4)) return; bf(g, m[0], [[o[0] * 0.5, 1], [o[0] * 1.1 - 2, -10 * (o[1] || 1)], [o[0] * 0.9 + 2, -22 * (o[1] || 1)], [o[0] * 0.5, -34 * (o[1] || 1)]], function (v) { return m[1] * (o[0] ? 0.55 : 1) * Math.pow(1 - v, 0.7) * (0.6 + 0.7 * sin(PI * Math.min(1, v * 1.4 + 0.1))); }); }); });
  rkStaff(g, G, 15, 2, -PI / 2 + 0.1, 42, lit); g.save(); g.translate(0, -34); g.rotate(b); for (i = -1; i < 2; i += 2) { var H = [[i * 6, -5], [i * 15, -7], [i * 17, -18], [i * 11, -33]]; bf(g, RK.ink, H, function (v) { return 4.4 * (1 - v * 0.8); }); bf(g, '#a8842c', H, function (v) { return 3.2 * (1 - v * 0.85); }); bf(g, '#fff0a8', H.map(function (q) { return [q[0] - 0.7, q[1] - 0.5]; }), function (v) { return 1.1 * (1 - v); }); }
  pk(g, RK.ink, RK.gold, [[-9, 3], [-8, -7], [-3, -11], [3, -11], [8, -7], [9, 3], [5, 7], [3, -1], [0, 2], [-3, -1], [-5, 7]], 2); poly(g, '#fff0a8', [[-7, -1], [-6, -6], [-2, -9], [-3, -4]]); disc(g, '#98ffb0', -3.4, 3.4, 1.7, 1); disc(g, '#98ffb0', 3.4, 3.4, 1.7, 1); g.restore();
}
kind('rk_split', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 절하던 하나가 카드처럼 여럿으로 갈라진다
  var el = f * p.dur, u = X.ease(sg(el, 0.16, p.go)), a = min(1, f * 8) * min(1, (1 - f) * 5), i, n = p.n; for (i = 0; i < n; i++) { var k = i - (n - 1) / 2; if (K.G) { g.globalAlpha = 1; K.G.glow(g, x + k * 27 * u, y - 22 + Math.abs(k) * 4 * u, 26, RK.green, a * 0.5); } put(g, x + k * 27 * u, y + 6 + Math.abs(k) * 4 * u, 0.94, 0.94, 0, function () { g.globalAlpha = a * (k ? 0.5 + 0.4 * u : 1); horned(g, 0.5 * (1 - sg(el, 0.1, 0.3)) + (1 - sg(el, p.go - 0.1, p.go)) * 0.12, K.G, u); if (k && K.G && !V.calmN) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.28 * (0.6 + 0.4 * sin(el * 30 + i)); g.fillStyle = RK.lit; for (var sc = -60; sc < 2; sc += 5) g.fillRect(-13, sc + (el * 40 + i * 3) % 5, 26, 1); g.globalCompositeOperation = 'source-over'; } }); } g.globalAlpha = 1;
} });
kind('rk_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 창끝이 둘레를 한 바퀴 긋는다
  var u = X.ease(min(1, f * 1.7)), a = min(1, (1 - f) * 2.4), b = p.b + u * 6.6, P = [], i, r = p.r; for (i = 0; i <= 18; i++) { var c = b - (1 - i / 18) * min(4.2, u * 6.6); P.push([x + cos(c) * r, y + 1 + sin(c) * r * 0.58]); } g.globalAlpha = a; bf(g, RK.ink, P, function (v) { return 7 * v; }); bf(g, RK.green, P, function (v) { return 5 * v; }); bf(g, RK.lit, P, function (v) { return 2 * v; }); if (K.G) { g.globalAlpha = 1; K.G.slash(g, x, y + 1, p.b + 3.3, r + 4, f, RK.green, { arc: 5.6, w: 0.2, sq: 0.58, stay: 0.4 }); K.G.slash(g, x, y + 1, p.b + 3.3, r, f, RK.gold, { arc: 5.2, w: 0.12, sq: 0.58, stay: 0.4 }); } g.globalAlpha = a; rkStaff(g, K.G, x + cos(b) * (r - 30), y + 1 + sin(b) * (r - 30) * 0.58, Math.atan2(sin(b) * 0.58, cos(b)), 26, 1); g.globalAlpha = 1; if (K.G) { K.G.glow(g, P[18][0], P[18][1], 16, RK.green, a); K.G.flare(g, P[18][0], P[18][1], 12, RK.gold, a, b); K.G.ring(g, x, y + 1, r, RK.green, 0.5 * a, { w: 1.2, sq: 0.58 }); }
} });
kind('rk_puff', { L: 1, draw: function (g, p, f, time, V, x, y) { var o = out(f * 2), a = 1 - f, i; [[RK.dark, 1.15], [RK.green, 0.9], [RK.lit, 0.45]].forEach(function (m) { g.globalAlpha = a * 0.75; g.fillStyle = m[0]; puffs(g, [0, 1, 2, 3, 4, 5, 6].map(function (i) { var b = i * 0.9, d = 17 * o; return [x + cos(b) * d, y - 6 + sin(b) * d * 0.7 - f * 9, 8.4 * m[1] * (1 - f * 0.3)]; })); }); g.globalAlpha = a; for (i = -1; i <= 1; i += 2) bf(g, RK.gold, [[x + i * 3, y - 14 - f * 18], [x + i * 9, y - 18 - f * 18], [x + i * 6, y - 28 - f * 18]], 1.4); g.globalAlpha = 1; } });
kind('rk_dead', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 쓰러진 척: 망토를 덮고 누운 뿔 투구. 한쪽 눈만 뜬다
  var a = min(1, f * 7) * min(1, (1 - f) * 7); g.globalAlpha = a; pk(g, RK.ink, RK.dark, [[x - 26, y + 8], [x - 18, y - 2], [x + 6, y - 5], [x + 20, y + 2], [x + 24, y + 10], [x - 2, y + 13]], 2.6); dk(g, RK.ink, RK.green, x + 24, y + 1, 6, 5.4); [[0, -4], [6, 0]].forEach(function (q) { bf(g, RK.gold, [[x + 27 + q[0], y - 3 + q[1]], [x + 37, y - 8 + q[1]], [x + 42, y - 2 + q[1]]], 1.7); }); if (f > 0.55) star4(g, RK.lit, x + 25, y, 4); g.globalAlpha = 1;
} });
// 8.9.32 바닥: 어두워지는 둘레와 도는 금빛 조각, 초록 안개. 끝 박자 뒤에는 그을린 금과 안개가 남는다
kind('rk_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, aft = el - p.fin, a = min(1, el / 0.15) * (1 - u01((el - p.dur + 1.2) / 1.2)), R = p.R, k = G.out(el / 0.4), t = G.t(V, time), i, an;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 3.6 * k, '#04140c', 1, 0.6); G.soft(g, x, y, R * 2.4 * k, '#04140c', 1, 0.6);
  G.ring(g, x, y, R * (1.4 - 0.4 * k), RK.green, 0.55, { w: 1.5, sq: 0.58 }); G.ring(g, x, y, R * 0.62 * k, RK.gold, 0.35, { w: 1, sq: 0.58 });
  for (i = 0; i < (V.lite ? 4 : 8); i++) { an = i / 8 * PI * 2 + t * 0.9; G.flare(g, x + cos(an) * R * k, y + sin(an) * R * 0.58 * k, 4.5, RK.gold, 0.8, an); }
  if (!V.lite) for (i = 0; i < 5; i++) G.puff(g, x + cos(i * 1.3) * R * 0.7, y + sin(i * 1.3) * R * 0.4, (el * 0.5 + i * 0.2) % 1, i + 3, RK.green, 0.28, { n: 3, r: 12, s: 9, rise: 10 });
  if (aft > 0) { G.crack(g, x, y - 4, R * 0.95 * G.out(aft * 6), 6, 0.9, aft < 1.1 ? RK.green : null); G.embers(g, x, y, R * 1.7, 42, t * 1.2, 5, RK.lit, V.lite ? 4 : 10, 1 - u01((aft - 0.8) / 1)); }
  g.restore();
} });
// 창끝에 베인 자리들과 (한 조각이 모두 그린다), 끝 박자의 초록 불길 고리
kind('rk_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, i, an; if (!G) return;
  p.pts.forEach(function (q, j) { var px = x + q[0] * 16, py = y + q[1] * 16 - 4; G.slash(g, px, py, p.b + j * 1.3, 12, f, j % 2 ? RK.lit : RK.green, { arc: 1.8, w: 0.36, dir: j % 2 ? 1 : -1 }); G.glow(g, px, py, 14 * (1 - f) + 4, RK.green, 0.7 * (1 - f)); G.flare(g, px, py, 9 * (1 - f) + 2, RK.gold, 1 - f, j); if (!V.lite) G.sparks(g, px, py, f, j + 7, RK.gold, { n: 5, r: 16, up: 0.5, len: 5 }); });
  if (p.fin) { var h = u01(f * p.dur / 0.6), R = p.R; if (h < 1) { G.ring(g, x, y + 4, 10 + R * 1.5 * G.out(h), RK.lit, (1 - h) * (1 - h), { w: 3.2 * (1 - h) + 0.6, sq: 0.58 }); G.glow(g, x, y - 6, R * 1.6 * (1 - h * 0.5), RK.green, 0.7 * (1 - h)); }
    if (h < 1 && !V.lite) { G.debris(g, x, y - 12, h, 6, '#86e8a0', { n: 18, r: 120, h: 40, s: 5, dark: RK.dark }); G.flare(g, x, y - 14, 30 * (1 - h), RK.gold, 0.8 * (1 - h), 0.4); } if (p.fin) { var rq = u01(f * p.dur / 0.9); if (rq < 1) { G.ring(g, x, y + 4, 20 + 210 * G.out(rq), RK.gold, (1 - rq) * 0.9, { w: 2.6, sq: 0.58 }); G.ring(g, x, y + 4, 10 + 170 * G.out(rq), RK.green, (1 - rq) * 0.7, { w: 1.6, sq: 0.58, core: false }); } } for (i = 0; i < (V.lite ? 5 : 9); i++) { an = i / 9 * PI * 2 + 0.2; G.fire(g, x + cos(an) * R, y + 6 + sin(an) * R * 0.58, 9, (20 + 10 * hs(i, 3)) * G.back(f * 5), G.t(V, time) + i, i, 1 - u01((f - 0.45) / 0.55), ['#14703c', RK.green, RK.lit]); } }
} });
// 땅을 감은 초록 구렁이 (제 꼬리를 문다): 비늘과 금빛 등줄, 번뜩이는 눈. 한 번 구워 천천히 돌린다
function rkSerp() { return a2bake('rkSerp', 400, 400, function (q) {
  var i, a, r = 150, n = 260, w, P = []; q.translate(200, 200); q.lineJoin = 'round';
  function W0(u) { return u < 0.05 ? 15 + 60 * u : 19 * Math.pow(1 - u, 0.55) + 2; }
  for (i = 0; i <= n; i++) { a = 0.16 + i / n * 5.98; w = r + 4 * sin(a * 9); P.push([cos(a) * w, sin(a) * w, W0(i / n), a]); }
  function body(c, k, off) { q.fillStyle = c; for (i = n; i >= 0; i--) { var o = P[i]; q.beginPath(); q.arc(o[0] - cos(o[3]) * off * o[2], o[1] - sin(o[3]) * off * o[2], max(0.5, o[2] * k), 0, PI * 2); q.fill(); } }
  body('#04180e', 1.16, 0); body('#0e5230', 1, 0); body('#1e8a4c', 0.78, 0.16); body('#48c870', 0.46, 0.34); body('#b8ffc8', 0.12, 0.62);
  for (i = 8; i < n - 6; i += 3) { var o = P[i], k2; for (k2 = -2; k2 <= 2; k2++) { var d = (k2 + (i % 2 ? 0.5 : 0)) * 0.36 * o[2], an = o[3]; q.strokeStyle = k2 > 0 ? '#04180eb0' : '#0a3c22c0'; q.lineWidth = 1.1; q.beginPath(); q.arc(o[0] + cos(an) * d, o[1] + sin(an) * d, o[2] * 0.24, an + 0.3, an + PI - 0.3); q.stroke(); } if (i % 6 === 2) { q.fillStyle = '#e8c050'; q.beginPath(); q.moveTo(o[0] + cos(o[3]) * o[2] * 0.36, o[1] + sin(o[3]) * o[2] * 0.36); q.lineTo(o[0] - sin(o[3]) * 4, o[1] + cos(o[3]) * 4); q.lineTo(o[0] - cos(o[3]) * o[2] * 0.36, o[1] - sin(o[3]) * o[2] * 0.36); q.lineTo(o[0] + sin(o[3]) * 4, o[1] - cos(o[3]) * 4); q.fill(); } }
  q.save(); q.translate(P[0][0], P[0][1]); q.rotate(P[0][3] - PI / 2);      // 머리: 왼쪽 위로 물러나며 제 꼬리를 문다
  q.fillStyle = '#04180e'; q.beginPath(); q.moveTo(-18, -21); q.quadraticCurveTo(14, -28, 40, -12); q.lineTo(46, 0); q.lineTo(40, 12); q.quadraticCurveTo(14, 28, -18, 21); q.closePath(); q.fill();
  var gr = q.createLinearGradient(0, -22, 0, 22); gr.addColorStop(0, '#9cf0ac'); gr.addColorStop(0.4, '#36b060'); gr.addColorStop(1, '#0c4428'); q.fillStyle = gr; q.beginPath(); q.moveTo(-18, -18); q.quadraticCurveTo(13, -25, 37, -10); q.lineTo(43, 0); q.lineTo(37, 10); q.quadraticCurveTo(13, 25, -18, 18); q.closePath(); q.fill();
  [-1, 1].forEach(function (z) { q.fillStyle = '#e8c050'; q.beginPath(); q.moveTo(-6, z * 15); q.quadraticCurveTo(-26, z * 24, -34, z * 38); q.quadraticCurveTo(-14, z * 32, 4, z * 20); q.fill(); q.fillStyle = '#04180e'; q.beginPath(); q.ellipse(15, z * 12, 7, 5, z * 0.3, 0, PI * 2); q.fill(); q.fillStyle = '#ffe86a'; q.beginPath(); q.ellipse(15, z * 12, 5.4, 3.6, z * 0.3, 0, PI * 2); q.fill(); q.fillStyle = '#04180e'; q.fillRect(14, z * 12 - 3.4, 2, 6.8); q.fillStyle = '#04180e'; q.beginPath(); q.arc(36, z * 4, 1.5, 0, PI * 2); q.fill(); });
  q.restore(); }); }
kind('a2rk_serp', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = rkSerp(); if (!G || !im) return; var el = f * p.dur, a = min(1, el / 0.2) * (1 - u01((el - p.dur + 1.4) / 1.4)), hot = 1 - u01(el / 1.8), t = V.calmN ? 0 : el, r = p.R * (0.6 + 0.4 * G.back(el / 0.45)), i, b; y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 2.1, '#03120a', 1, 0.58); G.soft(g, x, y, r * 1.6, '#03120a', 0.9, 0.58); G.glow(g, x, y, r * 1.3, RK.green, 0.2 + 0.4 * hot, 0.58);
  g.save(); g.translate(x, y); g.scale(1, 0.58); g.rotate(-(1.9 * G.out(el / 1.2) + t * 0.22)); g.imageSmoothingEnabled = true; g.drawImage(im, -r * 1.29, -r * 1.29, r * 2.58, r * 2.58); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha *= hot * 0.9; g.drawImage(im, -r * 1.29, -r * 1.29, r * 2.58, r * 2.58); } g.restore();
  G.ring(g, x, y, r * 0.72, RK.green, 0.35 + 0.4 * hot, { w: 1.3, sq: 0.58 }); G.ring(g, x, y, r * 1.2, RK.gold, 0.25 + 0.35 * hot, { w: 1, sq: 0.58 });
  for (i = 0; i < (V.lite ? 5 : 10); i++) { b = i / 10 * PI * 2 + t * 0.35; G.fire(g, x + cos(b) * r * 1.22, y + 2 + sin(b) * r * 0.71, 8, (9 + 12 * hot + 5 * hs(i, 3)), t + i, i, 0.35 + 0.6 * hot, ['#0c5c30', RK.green, RK.lit]); }
  if (!V.lite) G.embers(g, x, y + 8, r * 2.2, 70, t * 1.1, 5, RK.lit, 12, 0.8); g.restore();
} });
// 끝내기: 땅에서 화면 위까지 솟아오르는 금빛 뿔 한 쌍 (각성은 두 쌍). 마디마다 골이 지고 초록 불이 감아 오른다
function rkHorn() { return a2bake('rkHorn', 200, 520, function (q) {
  var n = 120, P = [], i, u; for (i = 0; i <= n; i++) { u = i / n; P.push([52 + 92 * sin(u * PI * 0.72) - 58 * u * u * u, 505 - 480 * u, 27 * Math.pow(1 - u, 0.72) + 1.2]); }
  function lay(c, k, dx) { q.fillStyle = c; q.beginPath(); P.forEach(function (o, j) { q[j ? 'lineTo' : 'moveTo'](o[0] - o[2] * k + dx * o[2], o[1]); }); for (i = n; i >= 0; i--) q.lineTo(P[i][0] + P[i][2] * k + dx * P[i][2], P[i][1]); q.fill(); }
  lay('#2c1a04', 1.14, 0); lay('#7c5410', 1, 0); lay('#c8942c', 0.74, -0.16); lay('#f0cc60', 0.42, -0.34); lay('#fff6c4', 0.1, -0.56);
  q.lineCap = 'round'; for (i = 4; i < n - 10; i += 5) { var o = P[i]; q.strokeStyle = '#3c2406'; q.lineWidth = 2.6 * (1 - i / n) + 0.8; q.beginPath(); q.moveTo(o[0] - o[2] * 0.95, o[1] - 2); q.quadraticCurveTo(o[0], o[1] + o[2] * 0.42, o[0] + o[2] * 0.95, o[1] - 2); q.stroke(); q.strokeStyle = '#ffe89a90'; q.lineWidth = 1; q.beginPath(); q.moveTo(o[0] - o[2] * 0.8, o[1] + 1.4); q.quadraticCurveTo(o[0] - o[2] * 0.1, o[1] + o[2] * 0.46 + 2, o[0] + o[2] * 0.4, o[1] + 2); q.stroke(); } }); }
kind('a2rk_horns', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = rkHorn(); if (!G || !im) return; var el = f * p.dur, S = a2scr(V), H = min(250, y + 20 - S.top), up = G.back(el / 0.34), dn = X.ease(sg(el, p.dur - 0.6, p.dur)), a = min(1, el * 12) * (1 - dn), t = V.calmN ? 0 : el, j, z, i; y += 8;
  for (j = (p.n || 1) - 1; j >= 0; j--) [-1, 1].forEach(function (s) {
    var hh = H * (j ? 0.62 : 1) * up * (1 - dn * 0.35), ww = hh * 0.385, bx = x + s * (j ? 30 : 50), by = y - (j ? 12 : 0); if (hh < 4) return;
    g.save(); g.globalAlpha *= a * (0.5 + 0.5 * (1 - u01((el - 0.7) / 0.6))); g.translate(bx, by); g.scale(s, 1); g.beginPath(); g.rect(-60, -H * 1.6, 200, H * 1.6 + 4); g.clip(); g.imageSmoothingEnabled = true; g.drawImage(im, -ww * 0.26, -hh * 0.97, ww, hh);
    g.globalCompositeOperation = 'lighter'; g.globalAlpha *= 0.5 * (1 - u01(el / 0.6)); g.drawImage(im, -ww * 0.26, -hh * 0.97, ww, hh); g.restore();
    G.pool(g, bx, by, 26, RK.green, 0.8 * a); G.fire(g, bx, by + 3, 24, 30 * up, t * 1.2 + j, j + s + 3, a, ['#0c5c30', RK.green, RK.lit]);
    if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; for (z = 0; z < 2; z++) { g.strokeStyle = z ? RK.lit : RK.green; g.lineWidth = z ? 1 : 3.4; g.globalAlpha = a * (z ? 0.9 : 0.5); g.beginPath(); for (i = 0; i <= 30; i++) { var u = i / 30 * min(1, el * 2.2), cxx = bx + s * ww * (-0.26 + 0.26 + 0.46 * sin(u * PI * 0.72) - 0.29 * u * u * u) + sin(u * 20 - t * 11) * (13 * (1 - u) + 2), cyy = by - hh * 0.93 * u; if (cos(u * 20 - t * 11) < -0.2) g.moveTo(cxx, cyy); else g[i ? 'lineTo' : 'moveTo'](cxx, cyy); } g.stroke(); } g.restore(); }
    if (el < 0.5) G.debris(g, bx, by, el / 0.5, 6 + j, '#5a7a4c', { n: 8, r: 34, h: 40, s: 3.4 });
  });
  if (el < 0.9) for (i = 0; i < 2; i++) G.flare(g, x + (i ? 1 : -1) * 54, y - H * 0.93, 26 * (1 - el / 0.9), RK.gold, 1 - el / 0.9, 0.4);
} });
function rkCane() { return a2bake('rkCane', 70, 220, function (q) {      // 초승달 날에 초록 구슬이 물린 금지팡이 (원점 35, 210)
  q.translate(35, 210); q.lineJoin = q.lineCap = 'round'; var gr = q.createLinearGradient(-8, 0, 8, 0); gr.addColorStop(0, '#fff4b0'); gr.addColorStop(0.5, '#e8a828'); gr.addColorStop(1, '#8c5408'); q.strokeStyle = '#1c1408'; q.lineWidth = 5; q.fillStyle = gr; q.fillRect(-5, -150, 10, 150); q.strokeRect(-5, -150, 10, 150); q.fillStyle = '#207848'; [-52, -62, -72].forEach(function (y) { q.fillRect(-5, y, 10, 5); }); [-24, -96, -140].forEach(function (y) { q.fillStyle = gr; q.fillRect(-9, y, 18, 8); q.lineWidth = 3.4; q.strokeRect(-9, y, 18, 8); }); q.lineWidth = 5; q.fillStyle = gr; q.beginPath(); q.moveTo(-4, -146); q.bezierCurveTo(-32, -152, -32, -186, -10, -206); q.bezierCurveTo(-20, -186, -14, -172, 0, -168); q.bezierCurveTo(16, -172, 20, -182, 24, -194); q.bezierCurveTo(32, -168, 20, -148, 4, -146); q.closePath(); q.fill(); q.stroke(); var g2 = q.createRadialGradient(-3, -181, 1, 0, -178, 11); g2.addColorStop(0, '#ffffff'); g2.addColorStop(0.4, '#90ffc0'); g2.addColorStop(1, '#108850'); q.fillStyle = g2; q.beginPath(); q.arc(1, -178, 10, 0, PI * 2); q.fill(); q.lineWidth = 3; q.stroke(); }); }
// 끝내기: 진짜는 하나뿐. 둘레에 금지팡이들이 꽂히는데 나머지는 초록 연기로 어른거리다 자리를 바꾼다. 각성은 뒤에서 빛나는 커다란 나무가 가지를 뻗고, 가지마다 초록 별이 열린다
kind('a2rk_tree', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var n = V.lite ? 6 : 10, S = a2scr(V), I = Q.b.ring(x, y, n, 92, 58, 0).filter(function (o) { return Math.abs(o[0] - x) > (o[1] > y ? 50 : 24); }), sw = Math.floor(tm / 0.9), ph = (tm / 0.9) % 1, real = I[Math.floor(hs(sw, 5) * I.length)][2]; if (p.big) { var ug = G.out((t - 0.1) / 0.85), by = y - 36, br = function (x0, y0, a, L, w, d, id) { if (L < 7) return; var t0 = 0.1 + d * 0.16, u = G.out((t - t0) / 0.3), x1 = x0 + cos(a) * L * u, y1 = y0 + sin(a) * L * u, mxx = (x0 + x1) / 2 + 5 * sin(id * 3 + tm * 0.8) * u, P = [[x0, y0], [mxx, (y0 + y1) / 2], [x1, y1]]; if (u <= 0) return; bf(g, '#0c4828', P, function (v) { return w * (1 - 0.35 * v) + 1.3; }); bf(g, '#38c878', P, function (v) { return w * (1 - 0.35 * v); }); bf(g, '#d0ffe0', P, function (v) { return w * 0.4 * (1 - 0.35 * v); }); if (u < 0.6) return; if (d >= (V.lite ? 2 : 4)) { var tw = 0.6 + 0.4 * sin(tm * 4 + id); G.glow(g, x1, y1, 12, '#80ffb0', tw); star4(g, '#f0ffe0', x1, y1, 5 * tw); return; } [-0.5, 0.42].forEach(function (da, q) { br(x1, y1, a + da + 0.14 * sin(id * 7 + q), L * 0.74, w * 0.64, d + 1, id * 2 + q + 1); }); }; G.glow(g, x, by - 50, 100 * ug, '#40e088', 0.5); br(x, by, -PI / 2, 29, 8, 0, 1); }
  I.forEach(function (o) { var k = o[2], T = k * 0.045, u = (t - T) / 0.2, z = o[1] < y ? 0.44 : 0.28, me = k === real, gh = me ? 1 : 0.68 + 0.14 * sin(tm * 9 + k * 2), dx = me ? 0 : 2.4 * sin(tm * 7 + k); if (u <= 0) return; var h = u < 1 ? -120 * (1 - u * u) : 0; G.shadow(g, o[0], o[1] + 1, 11, 0.4 * gh); if (me) G.glow(g, o[0], o[1] - 45, 42, '#ffe080', 0.6); G.glow(g, o[0], o[1] - 178 * z, 17, '#50ff98', gh); Q.b.stamp(g, rkCane(), o[0] + dx, o[1] + 2 + h, 35, 210, (o[0] - x) * 0.0012, z, z, gh); if (me) G.flare(g, o[0], o[1] - 178 * z, 24, '#ffffff', 1, tm); if (ph < 0.3 && u > 2) G.puff(g, o[0], o[1] - 20, ph / 0.3, k, '#58e090', (1 - ph / 0.3) * 0.7, { n: 4, r: 15, s: 8, rise: 12 }); if (u > 1 && u < 3.4) G.ring(g, o[0], o[1], 5 + 9 * (u - 1), '#90ffb8', 1 - (u - 1) / 2.4, { w: 2, sq: 0.55 }); }); g.restore();
} });
two('rokki', function (id, big, B) { reg(id, big, { motion: big ? '쓰러진 척하다 일어나 갈라지기' : '절하며 셋으로 갈라지기',
  cast: function (c) { if (K.G && K.G.warm) K.G.warm(c, [function () { rkSerp(); }, function () { rkHorn(); }, function () { rkCane(); }]); con(c); var o = c.o, d = big ? B[0] - 0.05 : 0; c.dim(B[B.length - 1] + (big ? 0.7 : 0.15)).castPose(RK.lit).sfx('curse'); c.rkF = c.fx('rk_field', { x: o[0], y: o[1], R: big ? 38 : 30, fin: B[B.length - 1], dur: B[B.length - 1] + 2.3 }); K.G.buzz(c, [20, 40, 20]); if (big) c.fx('rk_dead', { x: o[0], y: o[1], dur: B[0] }); c.at(d, function () { if (c.rkCut) return; c.sfx('swoosh').fx('rk_split', { x: o[0], y: o[1], n: big ? 5 : 3, go: B[big ? 1 : 0] - d, dur: B[big ? 1 : 0] - d + 0.3 }); }); },
  cancel: function (c) { c.rkCut = true; if (c.rkT) c.rkT.t = c.rkT.dur; if (c.rkF) c.rkF.t = c.rkF.dur; },
  beat: function (c, i, L) { var Q = []; c.hits(function (x, y) { Q.push([x - c.o[0], y - c.o[1]]); }, 8); if (L) c.at(0.36, function (c2) { if (c.rkCut) return; c2.sfx('magic').sfx('holy').shake(0.14); c.rkT = c2.fx('a2rk_tree', { x: c.o[0], y: c.o[1], big: big, dur: 4.4 }); K.G.buzz(c2, [16, 20, 16, 20, 16, 20, 16]); }); if (L) { c.fx('a2rk_serp', { x: c.o[0], y: c.o[1], R: big ? 72 : 62, dur: 4.4 }); c.fx('a2rk_horns', { x: c.o[0], y: c.o[1], n: big ? 2 : 1, dur: big ? 1.5 : 1.7 }); c.sfx('hf_roar'); } c.fx('rk_cut', { x: c.o[0], y: c.o[1], pts: Q, b: i * 2, fin: L, R: big ? 38 : 30, dur: L ? 1.1 : 0.32 }); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) { c.wash(RK.green, 0.08, 0.6); [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { if (!c.rkCut) c2.shake(0.2 - 0.06 * j); }); }); } c.sfx('slash').shake(L ? 0.34 : 0.16).stop(L ? 0.06 : 0.03).fx('rk_spin', { x: c.o[0], y: c.o[1], r: big && L ? 38 : 28, b: i * 2, dur: 0.42 }); if (big && !i) c.fx('rk_puff', { x: c.o[0], y: c.o[1], dur: 0.7 }); if (L) c.boom('dark').light(c.o[0], c.o[1], 38, RK.green, 0.6, 0.4).flash(W, 0.09); } }); });

// ───────── 클린트 ─────────
var KL = { ink: '#201438', v: '#9868e8', lit: '#dcc8ff', st: '#e8ecf4', fire: '#ff9c40', hot: '#fff0b0' };
function shaft(g, l, C) {      // 8.9.33 다시 그린 화살: 어두운 대와 밝은 줄, 세 겹의 쇠 촉, 보랏빛 깃 두 장
  bf(g, KL.ink, [[-l, 0], [0, 0]], 1.9); bf(g, C || '#c8b090', [[-l, 0], [0, 0]], 0.95); bf(g, '#fff4dc', [[-l + 2, -0.45], [-2, -0.45]], 0.28);
  pk(g, KL.ink, '#9aa4b8', [[-3.4, -3.8], [7, 0], [-3.4, 3.8], [-1, 0]], 1.5); poly(g, KL.st, [[-2.6, -3], [6, 0], [-0.6, 0]]); poly(g, '#ffffff', [[-2, -2.2], [3, -0.5], [-0.8, -0.5]]);
  [[-1, KL.v], [1, '#7048c0']].forEach(function (q) { pk(g, KL.ink, q[1], [[-l - 3.4, q[0] * 4.4], [-l + 6.6, q[0] * 0.8], [-l + 0.4, q[0] * 0.5]], 1); }); poly(g, KL.lit, [[-l - 2.4, -3.6], [-l + 5, -1], [-l + 1, -1]]); }
kind('kl_back', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등을 돌리고 어깨 너머로 당긴 큰 활
  var el = f * p.dur, dr = 0, a = min(1, f * 9) * min(1, (1 - f) * 6), i; p.ts.forEach(function (t, k) { var t0 = k ? p.ts[k - 1] : 0; if (el >= t0 && el < t) dr = X.ease(sg(el, t0 + 0.08, t - 0.04)); }); put(g, x - p.s * 2, y - 18, p.s, 1, -0.5, function () { g.globalAlpha = a; var C = [[-12 - dr * 6, -36], [2, -26], [9, -9], [9, 9], [2, 26], [-12 - dr * 6, 36]]; if (K.G) { K.G.streak(g, C[0][0], C[0][1], -12 - dr * 24, 0, 0.7, KL.lit, 0.9); K.G.streak(g, C[5][0], C[5][1], -12 - dr * 24, 0, 0.7, KL.lit, 0.9); K.G.glow(g, -12 - dr * 24, 0, 6 + 8 * dr, KL.lit, 0.5 + 0.5 * dr); } else bf(g, KL.lit, [C[0], [-12 - dr * 24, 0], C[5]], 0.8); bf(g, KL.ink, C, function (v) { return 5.2 - Math.abs(v - 0.5) * 5; }); bf(g, '#5c3c9c', C, function (v) { return 3.8 - Math.abs(v - 0.5) * 4; }); bf(g, KL.v, C.map(function (q) { return [q[0] + 0.8, q[1]]; }), function (v) { return 2.4 - Math.abs(v - 0.5) * 3; }); bf(g, KL.lit, C.map(function (q) { return [q[0] + 1.8, q[1]]; }), function (v) { return 0.7 - Math.abs(v - 0.5) * 0.9; }); [C[0], C[5]].forEach(function (q) { disc(g, KL.ink, q[0], q[1], 2.6); disc(g, '#e8c050', q[0], q[1], 1.7); }); pk(g, KL.ink, '#3c2860', [[7, -7], [11, -7], [11, 7], [7, 7]], 1.2); if (dr) for (i = -2; i <= 2; i++) { g.save(); g.translate(-12 - dr * 24, 0); g.rotate(i * 0.17); g.translate(48, 0); shaft(g, 46); g.restore(); } }); g.globalAlpha = 1;
} });
kind('kl_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 제 길로 휘어 날아가는 한 대
  var q = U.follow(V, p), tx = q[0], ty = q[1] - 5, b = p.b, u = u01(f * p.dur / p.go), cx = x + cos(b) * p.w, cy = y - 24 + sin(b) * p.w * 0.8, P = [], i, n = 10; for (i = 0; i <= n; i++) { var v = u * i / n, m = 1 - v; P.push([m * m * x + 2 * m * v * cx + v * v * tx, m * m * (y - 20) + 2 * m * v * cy + v * v * ty]); } var a = u < 1 ? 1 : 1 - sg(f * p.dur, p.go + p.stay, p.dur); g.globalAlpha = u < 1 ? 0.9 : 0.9 * max(0, 1 - (f * p.dur - p.go) * 5); bf(g, KL.v, P, function (v) { return 3 * v; }); bf(g, KL.lit, P, function (v) { return 1.2 * v; }); var A = P[n - 1], C = P[n], G = K.G, hf = (f * p.dur - p.go) / 0.22; g.globalAlpha = 1; if (G && u < 1) { G.streak(g, P[max(0, n - 4)][0], P[max(0, n - 4)][1], C[0], C[1], 1.6, KL.v, 0.9); G.glow(g, C[0], C[1], 9, KL.lit, 0.8); } if (G && u >= 1 && hf < 1) { G.hit(g, tx, ty, 12, hf, KL.lit, 3); if (!V.lite) G.sparks(g, tx, ty, hf, 5, KL.lit, { n: 5, r: 16, up: 0.5, len: 5 }); } g.globalAlpha = a; U.frame(g, C[0], C[1], Math.atan2(C[1] - A[1], C[0] - A[0]), function () { shaft(g, 18); }); if (p.glow && u >= 1) { var pu = 0.5 + 0.5 * sin(f * p.dur * (8 + 16 * f)); g.globalAlpha = 1; if (G) { G.glow(g, tx, ty, 8 + 6 * pu, KL.fire, a * (0.5 + 0.5 * pu)); G.glow(g, tx, ty, 3.5, KL.hot, a); } else disc(g, KL.fire, tx, ty, 3.4); } g.globalAlpha = 1;
} });
kind('kl_star', { L: 1, draw: function (g, p, f, time, V, x, y) { var q = U.follow(V, p), o = out(f * 2.4), a = 1 - f, i, G = K.G; x = q[0]; y = q[1] - 6; if (G) { g.globalAlpha = 1; G.hit(g, x, y, 24, f, KL.fire, p.sd + 2); G.ring(g, x, y + 8, 6 + 30 * out(f), KL.hot, a * a, { w: 2.4 * a + 0.5 }); G.fire(g, x, y + 8, 14, 22 * (1 - f * 0.6), f * 3 + p.sd, p.sd, a); if (!V.lite) { G.sparks(g, x, y, f, p.sd + 9, KL.hot, { n: 8, r: 30, up: 0.7, len: 7 }); G.debris(g, x, y + 6, f, p.sd + 4, '#5c4a3a', { n: 5, r: 22, h: 20, s: 2.4 }); } } [[KL.ink, 1.15], [KL.fire, 1], [KL.hot, 0.6], [W, 0.28]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); for (i = 0; i < 16; i++) { var b = i * PI / 8 + p.sd, r = 24 * o * m[1] * (i % 2 ? 0.5 : 1); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r, y + sin(b) * r); } g.closePath(); g.fill(); }); g.globalAlpha = 1; } });
kind('kl_up', { L: 1, draw: function (g, p, f, time, V, x, y) { var el = f * p.dur, up = sg(el, 0, 0.32), dn = sg(el, p.go - 0.2, p.go), tx = p.x1 * 16 + 8, ty = p.y1 * 16, G = K.G; if (G) { g.globalAlpha = 1; if (el < 0.4) G.beam(g, x, y - 24, x, y - 24 - up * 170, 2.2 * (1 - el / 0.4), KL.lit, 1 - el / 0.4, el); if (dn) { var a2 = 1 - sg(el, p.go + 0.1, p.dur); G.beam(g, tx, V.cam.y - 10, tx, ty - (1 - dn) * 180, 2.6, KL.fire, a2 * 0.9, el); G.ring(g, tx, ty + 6, 44 * (1 - dn) + 6, KL.fire, 0.8 * dn * a2, { w: 1.6 }); } } if (el < 0.4) { g.globalAlpha = 1; bf(g, KL.lit, [[x, y - 24], [x, y - 24 - up * 170]], function (v) { return 2.6 * v; }); U.frame(g, x, y - 24 - up * 170, -PI / 2, function () { shaft(g, 20); }); } if (dn) { var Y = ty - (1 - dn) * 180; g.globalAlpha = 1 - sg(el, p.go + 0.1, p.dur); bf(g, KL.hot, [[tx, Y - 70], [tx, Y]], function (v) { return 5 * v; }); U.frame(g, tx, Y, PI / 2, function () { shaft(g, 26, KL.fire); }); } g.globalAlpha = 1; } });
// 8.9.32 겨눔: 쏘기 전에 적마다 조여드는 과녁 (한 조각이 모두 그린다)
kind('kl_aim', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.1) * min(1, (p.dur - el) / 0.15), k = G.out(el / 0.3);
  p.who.forEach(function (id, j) { var w = V.vu && V.vu[id]; if (!w) return; var px = w.x * 16 + 8, py = w.y * 16 + 2, r = 7 + 14 * (1 - k), i; G.ring(g, px, py, r, KL.v, 0.8 * a, { w: 1.2, sq: 1 }); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = a * 0.9; g.fillStyle = KL.lit; for (i = 0; i < 4; i++) { g.save(); g.translate(px, py); g.rotate(i * PI / 2 + (1 - k) * 1.2 + j); g.fillRect(r - 1, -0.6, 5, 1.2); g.restore(); } g.restore(); });
} });
// 꽂힌 자리에 남는 것: 그을린 바닥과 불씨 (각성), 보랏빛 표식의 빛가루
kind('kl_burn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), t = G.t(V, time), q = u01(el / (p.dur - 0.2));
  p.pts.forEach(function (o, j) { var px = x + o[0] * 16, py = y + o[1] * 16 + 4; g.save(); g.globalAlpha *= a; G.soft(g, px, py, 34, '#120c10', 1, 0.6); G.soft(g, px, py, 20, '#120c10', 0.9, 0.6); if (p.fire) { G.crack(g, px, py - 4, 12, j + 3, 0.8, el < 1 ? KL.fire : null); if (el < 1.3) G.fire(g, px, py, 9, 10 * (1 - el / 1.3), t + j, j, 0.8 * (1 - el / 1.3)); } G.embers(g, px, py, 18, 26, t * 1.2, j + 5, p.fire ? KL.hot : KL.lit, V.lite ? 2 : 4, 1); g.restore(); });
} });
// 끝 박자: 꽂힌 자리들이 별자리처럼 보랏빛 줄로 이어졌다가 한꺼번에 번쩍이고, 가운데에서 물결이 화면 끝까지 퍼진다
kind('a2kl_link', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, n = p.pts.length, i, mx = 0, my = 0, P = p.pts.map(function (q) { return [x + q[0] * 16, y + q[1] * 16 - 6]; }), fl = u01((el - 0.22) / 0.18), a = 1 - u01((el - 0.5) / (p.dur - 0.5)), col = p.fire ? KL.fire : KL.v;
  if (!n) return; P.forEach(function (q) { mx += q[0] / n; my += q[1] / n; });
  for (i = 0; i < n; i++) { var A = P[i], B = P[(i + 1) % n], k = u01((el - i * 0.04) / 0.14); if (k <= 0 || n < 2) continue; G.streak(g, A[0], A[1], A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k, 1.2 + 1.6 * fl * (1 - fl) * 4, col, a * 0.9); }
  P.forEach(function (q, j) { G.flare(g, q[0], q[1], 7 + 12 * fl * (1 - fl) * 4, j % 2 ? KL.lit : '#ffffff', a, j + el * 2); G.ring(g, q[0], q[1] + 8, 5 + 12 * u01(el / 0.3), col, a * 0.8, { w: 1.3 }); });
  if (el > 0.22) { var rq = u01((el - 0.22) / 0.7); if (rq < 1) { G.ring(g, mx, my + 8, 16 + 200 * G.out(rq), col, (1 - rq) * 0.9, { w: 2.6 }); G.ring(g, mx, my + 8, 10 + 150 * G.out(rq), KL.lit, (1 - rq) * 0.6, { w: 1.2, core: false }); } if (fl < 1) G.glow(g, mx, my, 70, '#ffffff', 0.5 * (1 - fl)); }
} });
function klPts(c) { var Q = []; marks(c).slice(0, 5).forEach(function (q) { Q.push([q[0] - c.o[0], q[1] - c.o[1]]); }); return Q; }
// 빛의 매 한 마리 (위에서 본 모습, 머리가 아래. 한 번 구워 둔다): 화살깃을 닮은 날개깃이 세 겹으로 포개진다. fi 는 불빛
function G0(v) { return 1 - Math.pow(1 - u01(v), 3); }
function klBoard() { return a2bake('klBoard', 180, 230, function (q) {      // 짚으로 엮은 과녁과 세 발 받침 (원점이 발치 90, 216)
  var i; q.translate(90, 216); q.lineCap = q.lineJoin = 'round'; [[-46, 0, -14, -120], [46, 0, 14, -120], [0, 6, 0, -110]].forEach(function (o) { q.strokeStyle = '#201810'; q.lineWidth = 15; q.beginPath(); q.moveTo(o[0], o[1]); q.lineTo(o[2], o[3]); q.stroke(); q.strokeStyle = '#a87844'; q.lineWidth = 8; q.stroke(); }); q.translate(0, -128); q.fillStyle = '#201810'; q.beginPath(); q.arc(0, 0, 80, 0, PI * 2); q.fill(); q.fillStyle = '#d8b060'; q.beginPath(); q.arc(0, 0, 75, 0, PI * 2); q.fill(); q.strokeStyle = '#94702c'; q.lineWidth = 3; for (i = 0; i < 44; i++) { var a = i / 44 * PI * 2; q.beginPath(); q.moveTo(cos(a) * 64, sin(a) * 64); q.lineTo(cos(a + 0.05) * 75, sin(a + 0.05) * 75); q.stroke(); } ['#fffbf0', '#503888', '#fffbf0', '#503888', '#ffc838'].forEach(function (c, k) { q.fillStyle = c; q.beginPath(); q.arc(0, 0, 65 - k * 13, 0, PI * 2); q.fill(); }); q.fillStyle = '#ffffff50'; q.beginPath(); q.ellipse(-20, -28, 32, 22, -0.6, 0, PI * 2); q.fill(); }); }
function klRoof() { return a2bake('klRoof', 480, 320, function (q) {      // 옥상 바닥 (비스듬히 본다): 낮은 담, 네모 판, 환풍기와 채광창
  var i, j; q.translate(240, 150); q.lineJoin = 'round'; function P(A, c, w, k) { q.beginPath(); A.forEach(function (o, n) { q[n ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.fillStyle = c; q.fill(); if (w) { q.lineWidth = w; q.strokeStyle = k || '#14141c'; q.stroke(); } } P([[-226, 84], [226, 84], [226, 128], [-226, 128]], '#54303c', 7); q.fillStyle = '#7c4450'; for (i = 0; i < 3; i++) for (j = 0; j < 16; j++) q.fillRect(-222 + j * 28 + (i % 2) * 12, 91 + i * 12, 24, 9); P([[-200, -126], [200, -126], [232, 92], [-232, 92]], '#3c4050', 8); q.save(); q.beginPath(); q.moveTo(-192, -118); q.lineTo(192, -118); q.lineTo(222, 84); q.lineTo(-222, 84); q.closePath(); q.clip(); for (i = 0; i < 9; i++) for (j = 0; j < 7; j++) { var y = -118 + j * 29, k = 1 + j * 0.022, x = (-192 + i * 43) * k; q.fillStyle = (i + j) % 2 ? '#787c90' : '#8c90a4'; q.fillRect(x, y, 43 * k - 2, 27); q.fillStyle = '#ffffff24'; q.fillRect(x, y, 43 * k - 2, 3); } for (i = 0; i < 90; i++) { q.fillStyle = i % 2 ? '#50546880' : '#b8bccc80'; q.fillRect(-220 + 440 * hs(i, 3), -116 + 198 * hs(i, 5), 4, 3); } q.restore(); q.lineWidth = 9; q.strokeStyle = '#b0b4c4'; q.beginPath(); q.moveTo(-226, 88); q.lineTo(-196, -122); q.lineTo(196, -122); q.lineTo(226, 88); q.closePath(); q.stroke(); q.lineWidth = 2.6; q.strokeStyle = '#14141c'; q.stroke(); }); }
var KLT = ['#ff8c28', '#50d0ff', '#ffe040', '#b070ff', '#70e060', '#ff70b0'];      // 촉마다 다른 빛: 불 · 얼음 · 번개 · 연막 · 끈끈이 · 꽃종이
function klTrick(g, G, V, x, y, k, f, z) {      // 촉 하나가 터지는 모습 (여섯 가지)
  var i, c = KLT[k], a = 1 - f, o = G.out(f); if (f <= 0 || f >= 1) return; G.glow(g, x, y, 34 * z * (1 - f * 0.4), c, a); if (f < 0.25) G.flare(g, x, y, 36 * z * (1 - f * 4), '#ffffff', 1, k);
  if (k === 0) G.fire(g, x, y + 8 * z, 20 * z, 40 * z * Math.pow(a, 0.6), f * 4, k, Math.pow(a, 0.5)); else if (k === 1) { for (i = 0; i < 8; i++) { var b = i * PI / 4 + 0.2, L = 30 * z * G.out(f * 3); bf(g, '#184c80', [[x, y], [x + cos(b) * L, y + sin(b) * L * 0.8]], function (v) { return 5.4 * z * (1 - v) * Math.min(1, a * 2) + 0.4; }); bf(g, i % 2 ? '#a8ecff' : '#f0ffff', [[x, y], [x + cos(b) * L * 0.94, y + sin(b) * L * 0.75]], function (v) { return 3.8 * z * (1 - v) * Math.min(1, a * 2); }); } } else if (k === 2) { for (i = 0; i < 5; i++) { var b2 = i * 1.257 + 0.5; G.bolt(g, x, y, x + cos(b2) * 40 * z, y + sin(b2) * 32 * z, i % 2 ? '#ffffff' : c, a, i + Math.floor(f * 14), { jit: 6, segs: 6, w: 1.8, fork: 1 }); } } else if (k === 3) { for (i = 0; i < 7; i++) { var b3 = i * 0.9; g.globalAlpha *= 1; disc(g, '#402068', x + cos(b3) * 22 * z * o, y + sin(b3) * 15 * z * o - 14 * f * z, (11 + 4 * (i % 3)) * z * Math.pow(a, 0.5)); } for (i = 0; i < 7; i++) { b3 = i * 0.9; disc(g, i % 2 ? '#b080f0' : '#d0b0ff', x + cos(b3) * 22 * z * o - 1.5, y + sin(b3) * 15 * z * o - 14 * f * z - 1.5, (9.6 + 4 * (i % 3)) * z * Math.pow(a, 0.5)); } } else if (k === 4) { for (i = 0; i < 9; i++) { var b4 = i * 0.7, L4 = (18 + 16 * hs(i, 3)) * z * G.out(f * 2.6); bf(g, '#20581c', [[x, y], [x + cos(b4) * L4, y + sin(b4) * L4 * 0.7]], function (v) { return (4.4 - 2.6 * v) * z * Math.min(1, a * 2) + 0.5; }); disc(g, '#20581c', x + cos(b4) * L4, y + sin(b4) * L4 * 0.7, 4.8 * z * Math.min(1, a * 2)); disc(g, '#98f078', x + cos(b4) * L4, y + sin(b4) * L4 * 0.7, 3.8 * z * Math.min(1, a * 2)); } disc(g, '#98f078', x, y, 12 * z * Math.min(1, a * 2), 9 * z * Math.min(1, a * 2)); } else for (i = 0; i < 18; i++) { var b5 = i * 2.4, r5 = 44 * z * o * (0.4 + 0.6 * hs(i, 4)); put(g, x + cos(b5) * r5, y + sin(b5) * r5 * 0.7 - 20 * z * f * (1 - f) * 3 + 20 * f * f, 1, 1, f * 9 + i, function () { g.fillStyle = KLT[i % 6]; g.fillRect(-2.8, -1.5, 5.6, 3); }); }
  G.ring(g, x, y + 3, (6 + 34 * o) * z, c, a, { w: 3 * a + 0.5, sq: 0.65 }); g.globalAlpha = 1;
}
function klSpots(big) { var Q = [], i, n = big ? 5 : 6; for (i = 0; i < n; i++) { var b = i / n * PI * 2 - PI / 2 + (big ? 0 : 0.5); Q.push([cos(b) * 77, sin(b) * 46, i, 0.16 + i * 0.14]); } return Q; }
// 끝내기 앞: 하늘을 까맣게 채운 화살이 빛 꼬리를 끌며 한꺼번에 쏟아진다. 촉마다 빛깔이 다르다
kind('a2kl_volley', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), n = V.lite ? 12 : p.big ? 40 : 26, i; g.save(); for (i = 0; i < n; i++) { var T = p.go - 0.3 + 0.34 * (i / n), u = u01((el - T + 0.3) / 0.3), b = i * 2.4, r = Math.sqrt((i + 0.5) / n), tx = x + cos(b) * 78 * r, ty = y + 6 + sin(b) * 46 * r, an = PI / 2 + (hs(i, 3) - 0.5) * 0.5, L = ty - S.top + 60, c = KLT[i % 6]; if (u <= 0) continue; if (u < 1) { var d = L * (1 - u * u), hx = tx - cos(an) * d, hy = ty - sin(an) * d; G.streak(g, hx - cos(an) * 64, hy - sin(an) * 64, hx, hy, 3.4, c, 0.95); U.frame(g, hx, hy, an, function () { shaft(g, 19); }); G.glow(g, hx, hy, 9, c, 0.9); } else { var z = (el - T) / 0.4; if (z < 1) { G.ring(g, tx, ty, 3 + 17 * G.out(z), c, 1 - z, { w: 2, sq: 0.6 }); G.glow(g, tx, ty, 17 * (1 - z), c, 1); } } } g.restore(); g.globalAlpha = 1;
} });
// 끝내기: 발밑이 훈련장 옥상으로 바뀌고 둘레에 짚 과녁이 벌떡 선다. 과녁마다 한가운데에 화살이 꽂히며 저마다 다른 촉이 펑! 펑! 잇달아 터진다
kind('a2kl_roof', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, rf = klRoof(), bd = klBoard(); if (!G || !rf || !bd) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), t = V.calmN ? 0.4 : el, k0 = G.out(el / 0.25), i; y += 8; g.save(); g.globalAlpha *= a * (1 - 0.5 * u01((el - 1.8) / 0.8)); g.imageSmoothingEnabled = true; G.soft(g, x, y + 10, 120, '#08080e', 0.7, 0.6); var w = 212 * k0, h = 212 * 320 / 480 * k0; g.drawImage(rf, x - w / 2, y - h * 0.47, w, h);
  for (i = 0; i < (V.lite ? 8 : 20); i++) { var b0i = i * 2.4 + 0.7, r0 = 20 + 40 * hs(i, 5), ax = x + cos(b0i) * r0, ay = y + sin(b0i) * r0 * 0.6; U.frame(g, ax, ay, PI / 2 + (hs(i, 3) - 0.5) * 0.7, function () { shaft(g, 13); }); disc(g, KLT[i % 6], ax, ay, 2.6, 1.4); }      // 바닥에 꽂혀 남은 화살
  var Q = klSpots(p.big).sort(function (A, B) { return A[1] - B[1]; }); Q.forEach(function (o) { var bx = x + o[0], by = y + o[1] + 4, T = o[3], up = G.back((el - 0.05 - o[2] * 0.02) / 0.22), z = (o[1] < 0 ? 0.3 : 0.25), cy = by - 128 * z, rk = el > T ? 0.16 * sin((el - T) * 26) * Math.exp(-(el - T) * 5) : 0, c = KLT[o[2] % 6]; if (up <= 0) return; G.shadow(g, bx, by + 1, 17, 0.5); g.save(); g.translate(bx, by); g.rotate(rk); g.scale(z, z * up); g.drawImage(bd, -90, -216); g.restore(); if (el > T - 0.16) { var u = u01((el - T + 0.16) / 0.16), fx2 = bx + (o[0] < 0 ? 1 : -1) * 90 * (1 - u), fy = cy - 110 * (1 - u); if (u < 1) G.streak(g, fx2 + (o[0] < 0 ? 24 : -24), fy - 30, fx2, fy, 3, c, 1); U.frame(g, fx2, fy, Math.atan2(110, (o[0] < 0 ? -1 : 1) * 90) + rk, function () { shaft(g, 12); }); G.glow(g, bx, cy, 15, c, a * (0.55 + 0.25 * sin(t * 5 + o[2]))); } });
  Q.forEach(function (o) { klTrick(g, G, V, x + o[0], y + o[1] + 4 - 34, o[2] % 6, (el - o[3]) / 0.75, p.big ? 1.15 : 1); if (p.big) klTrick(g, G, V, x + o[0] * 0.45 + 12 * (hs(o[2], 4) - 0.5), y + o[1] * 0.5 - 2, (o[2] + 2) % 6, (el - o[3] - 1.2) / 0.75, 1); }); g.restore(); g.globalAlpha = 1;
} });
two('klintu', function (id, big, B) { reg(id, big, { motion: big ? '하늘로 쏜 한 대로 촉을 모두 터뜨리기' : '등 돌린 채 다섯 대를 휘어 쏘기',
  cast: function (c) { con(c); var o = c.o, s = c.s0; var W0 = []; marks(c).slice(0, 5).forEach(function (q) { if (q[2] != null) W0.push(q[2]); }); if (W0.length) c.fx('kl_aim', { x: o[0], y: o[1], who: W0, dur: B[0] }); var ZL = B[B.length - 1], HG = big ? 0.75 : 0.55; c.at(ZL - HG, function (c2) { var HM = mid(marks(c), c); c2.sfx('arrow').sfx('fallWhistle'); c2.fx('a2kl_volley', { x: HM[0], y: HM[1], big: big, go: HG, dur: HG + 0.5 }); }); K.G.buzz(c, 20); c.dim(B[B.length - 1] + (big ? 0.7 : 0.15)).castPose(KL.lit).sfx('ready').fx('kl_back', { x: o[0], y: o[1], s: s, ts: [B[0] - 0.26, B[1] - 0.26], dur: B[1] - 0.1 }); [0, 1].forEach(function (k) { c.at(B[k] - 0.26, function () { c.sfx('arrow'); marks(c).slice(0, 5).forEach(function (q, j) { c.fx('kl_fly', { x: o[0], y: o[1], tid: q[2], lx: q[0], ly: q[1], b: -PI / 2 + (j - 2) * 0.72 + (k ? 0.3 : 0) + (s < 0 ? PI * 0.1 : 0), w: 74 + j % 2 * 18, go: 0.26, stay: big ? 1.1 : 0.4, glow: big, dur: big ? B[2] - B[k] + 0.26 : 0.9 }); }); }); }); if (big) c.at(B[1] + 0.05, function () { var M = mid(marks(c), c); c.sfx('arrow').fx('kl_up', { x: o[0], y: o[1], x1: M[0], y1: M[1], go: B[2] - B[1] - 0.05, dur: B[2] - B[1] + 0.2 }); [0.2, 0.45, 0.7].forEach(function (t) { c.at(t, function () { c.sfx('tellTick'); }); }); }); },
  beat: function (c, i, L) { K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) { var HM = mid(marks(c), c); c.at(0.3, function (c2) { c2.fx('a2kl_roof', { x: HM[0], y: HM[1], big: big, dur: big ? 4.8 : 4.3 }); klSpots(big).forEach(function (o) { c2.at(o[3], function (c3) { c3.sfx(o[2] % 2 ? 'boom' : 'emberPop').shake(0.13); K.G.buzz(c3, 22); }); }); }); c.fx('a2kl_link', { x: c.o[0], y: c.o[1], pts: klPts(c), fire: big, dur: 1.1 }); c.flash(W, big ? 0.1 : 0.08).wash(KL.v, 0.07, 0.5); c.fx('kl_burn', { x: c.o[0], y: c.o[1], pts: klPts(c), fire: big, dur: big ? 2.3 : 1.6 }); if (!big) { var KM = mid(marks(c), c); c.boom('slash').light(KM[0], KM[1], 50, KL.v, 0.8, 0.6); } [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.16 - 0.05 * j); }); }); } if (big && L) { c.boom('boom').shake(0.42).stop(0.08).flash(W, 0.1).wash(KL.fire, 0.08, 0.6); marks(c).slice(0, 5).forEach(function (q, j) { c.fx('kl_star', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], sd: j, dur: 0.6 }); c.light(q[0], q[1], 26, KL.fire, 0.7, 0.3); }); return; } c.sfx('slash').shake(L ? 0.24 : 0.14).stop(L ? 0.05 : 0.02); c.hits(function (x, y) { c.shape({ k: 'impact', x: x, y: y - 0.3, dur: 0.18, c: KL.lit, r: 8 }); bits(c, x, y, [KL.lit, KL.v], 3); }, 5); } }); });

// ───────── 스파이더맨 ─────────
// 8.9.30 다시 그림 (붓은 K.G). 차례: 발밑에서 퍼지는 거미줄 (범위) → 손목에서 적마다 날아가 붙는 줄 → 팽팽하게 모아 쥐기 → 휙 당겨 한 덩어리 → 찢긴 거미줄이 천천히 걷힌다.
//   각성은 머리 위의 찌릿한 금으로 열고, 하늘에서 내려온 그물이 통째로 들어 올렸다 떨어뜨린다. 숫자와 박자는 그대로다
var PT = { ink: '#1c2844', red: '#e04048', dk: '#8a1c2c', web: '#ffffff', sh: '#b8c8e0', gl: '#9fc4ff', bl: '#3a6ad8' };
function ptG() { return K.G; }
// 거미줄 한 가닥 (점들의 길): 푸른 번짐 · 어두운 테 · 흰 심
function ptLine(g, P, a, w) {
  if (!(a > 0) || P.length < 2) return; var A = g.globalAlpha, i, z; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  for (z = 0; z < 3; z++) { g.globalCompositeOperation = z ? 'source-over' : 'lighter'; g.strokeStyle = z === 0 ? PT.gl : z === 1 ? PT.ink : PT.web; g.globalAlpha = A * a * (z === 0 ? 0.3 : z === 1 ? 0.6 : 1); g.lineWidth = (w || 1) * (z === 0 ? 3.6 : z === 1 ? 2 : 1); g.beginPath(); for (i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); g.stroke(); }
  g.restore();
}
// 둥근 거미줄 한 장 (가운데 0,0). grow 0~1 로 바깥으로 자란다. 살은 열두 가닥, 고리는 살 사이에서 안으로 휜다
function ptWeb(g, R, grow, seed, lw) {
  var n = 12, i, k, an = [], rr, m = 5, z;
  for (i = 0; i < n; i++) an.push((i + (hs(i, seed) - 0.5) * 0.5) / n * PI * 2);
  for (z = 0; z < 2; z++) {
    g.strokeStyle = z ? PT.web : PT.gl; g.lineWidth = (lw || 1) * (z ? 0.9 : 3); g.globalAlpha = z ? 0.95 : 0.22; g.beginPath();
    for (i = 0; i < n; i++) { g.moveTo(0, 0); g.lineTo(cos(an[i]) * R * grow, sin(an[i]) * R * grow); }
    for (k = 1; k <= m; k++) { rr = R * k / m * (0.96 + 0.08 * hs(k, seed + 1)); if (rr > R * grow) break; for (i = 0; i < n; i++) { var a0 = an[i], a1 = an[(i + 1) % n] + (i === n - 1 ? PI * 2 : 0), am = (a0 + a1) / 2; g.moveTo(cos(a0) * rr, sin(a0) * rr); g.quadraticCurveTo(cos(am) * rr * 0.8, sin(am) * rr * 0.8, cos(a1) * rr, sin(a1) * rr); } }
    g.stroke();
  }
  g.globalAlpha = 1;
}
function ptBake(R, seed, lw) { var S = R + 8, cv = document.createElement('canvas'); cv.width = cv.height = S * 4; var q = cv.getContext('2d'); q.scale(2, 2); q.translate(S, S); q.lineCap = 'round'; ptWeb(q, R, 1, seed, lw); q.globalCompositeOperation = 'destination-in'; var gr = q.createRadialGradient(0, 0, 0, 0, 0, R + 4); gr.addColorStop(0, '#000f'); gr.addColorStop(0.7, '#000e'); gr.addColorStop(1, '#0000'); q.fillStyle = gr; q.fillRect(-S, -S, S * 2, S * 2); cv.S = S; return cv; }
// 땅의 거미줄: 발밑에서 바깥으로 퍼져 범위를 보인다. pop 이면 쾅 찍히며 나타난다. 끝에는 찢긴 조각이 흩날리며 천천히 걷힌다
kind('pt_floor', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var el = f * p.dur, R = p.r, grow = p.pop ? (V.calmN ? 1 : G.back(el / 0.16)) : G.out(el / 0.42), a = min(1, el * 10) * (1 - sg(el, p.dur - 1.3, p.dur)), t = G.t(V, time), i, tw = p.tw != null ? sg(el, p.tw, p.tw + 0.18) : 0;
  if (!(a > 0)) return; g.save(); g.translate(x, y + 2); g.globalAlpha *= a;
  G.soft(g, 0, 0, R * 1.25 * min(1, grow), '#0a1020', 0.5);
  G.glow(g, 0, 0, R * grow, PT.gl, 0.16 + 0.2 * tw * (1 - sg(el, p.tw + 0.18, p.tw + 0.6)));
  if (grow < 1 && !p.pop) { g.lineCap = 'round'; ptWeb(g, R, grow, p.sd || 3, 1); G.ring(g, 0, 0, R * grow, PT.web, 0.8 * (1 - grow), { w: 1.6, sq: 1 }); }
  else { if (!p.baked) p.baked = ptBake(R, p.sd || 3, p.pop ? 1.3 : 1); var S = p.baked.S * (p.pop ? grow : 1); g.imageSmoothingEnabled = true; g.globalAlpha *= 0.55 + 0.45 * (1 - sg(el, 0.6, p.dur - 0.8)); g.drawImage(p.baked, -S, -S, S * 2, S * 2); }
  g.restore();
  if (!V.lite && el > (p.pop ? 0.1 : 0.5)) G.drift(g, x, y + R * 0.5, R * 2, R * 1.7, t * 0.6, 23, [PT.web, PT.sh, '#e6eeff'], p.pop ? 14 : 8, 0.8 * a * sg(el, p.pop ? 0.1 : 0.5, 1), { s: 1.8, fall: 0.22, sway: 5 });
} });
// 머리 위의 찌릿한 금 (미리 안다)
kind('pt_sense', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var o = U.follow(V, p), a = min(1, f * 10) * (1 - sg(f, 0.6, 1)), i, k = V.calmN ? 1 : 0.7 + 0.3 * sin(f * p.dur * 50), cx = o[0], cy = o[1] - 15;
  for (i = 0; i < 7; i++) { var an = -PI / 2 + (i - 3) * 0.36, r0 = 8 + 2 * (i % 2), r1 = 13 + 4 * (i % 2) + 4 * G.out(f), m = (r0 + r1) / 2, n = an + PI / 2, j = (i % 2 ? 1 : -1) * 1.6;
    ptLine(g, [[cx + cos(an) * r0, cy + sin(an) * r0], [cx + cos(an) * (m - 1.2) + cos(n) * j, cy + sin(an) * (m - 1.2) + sin(n) * j], [cx + cos(an) * (m + 1.2) - cos(n) * j, cy + sin(an) * (m + 1.2) - sin(n) * j], [cx + cos(an) * r1, cy + sin(an) * r1]], a * k, 0.9); }
  G.glow(g, cx, cy + 2, 12, PT.gl, 0.5 * a); if (f < 0.3) G.ring(g, cx, cy + 4, 6 + 16 * G.out(f / 0.3), PT.web, 1 - f / 0.3, { w: 1.2, sq: 1 });
} });
// 붉은 장갑 주먹 (줄을 모아 쥔 손)
function ptFist(g, G, x, y, r) { disc(g, PT.ink, x, y, r + 1.3, r + 1); disc(g, PT.dk, x, y + 0.6, r, r * 0.92); disc(g, PT.red, x - 0.3, y - 0.5, r * 0.86, r * 0.76); disc(g, '#ff8a86', x - r * 0.3, y - r * 0.36, r * 0.34, r * 0.24); g.strokeStyle = PT.ink; g.lineWidth = 0.7; g.globalAlpha *= 0.7; g.beginPath(); g.moveTo(x - r * 0.7, y + r * 0.1); g.quadraticCurveTo(x, y + r * 0.5, x + r * 0.7, y + r * 0.1); g.moveTo(x, y - r * 0.7); g.lineTo(x, y + r * 0.6); g.stroke(); }
// 손목에서 뻗은 줄들 (한 조각이 모두 그린다): 날아가 붙고, 팽팽해지고, 휙 당기면 적들이 딸려 온다
kind('pt_web', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var el = f * p.dur, a = 1 - sg(el, p.go + 0.1, p.dur), ten = sg(el, 0.3, p.go - 0.05), yank = sg(el, p.go - 0.14, p.go), hx = x + (V.calmN ? 0 : sin(yank * PI) * 9 * p.s), hy = y - 16 - 14 * G.io(sg(el, 0.05, p.go - 0.1)) + yank * yank * 10, i, t = G.t(V, time);
  p.Q.forEach(function (q, i) {
    var o = V.vu && V.vu[q[2]], tx = (o ? o.x : q[0]) * 16 + 8, ty = (o ? o.y : q[1]) * 16 + 1, d0 = i * 0.028, u = sg(el, d0, d0 + 0.16); if (!u) return; u = 1 - (1 - u) * (1 - u);
    var X1 = hx + (tx - hx) * u, Y1 = hy + (ty - hy) * u, P = [], k, sag = 9 * (1 - ten) * (u >= 1 ? 1 : 0.3), vib = u >= 1 && !V.calmN ? sin(t * 70 + i * 2) * 1.1 * ten * (1 - yank) : 0, dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy) || 1;
    for (k = 0; k <= 8; k++) { var v = k / 8, b = sin(PI * v); P.push([hx + (X1 - hx) * v - dy / L * vib * b, hy + (Y1 - hy) * v + sag * b + dx / L * vib * b]); }
    ptLine(g, P, a, 1 + 0.5 * yank);
    if (u < 1) { G.glow(g, X1, Y1, 6, PT.web, 0.9); G.streak(g, hx + (X1 - hx) * 0.6, hy + (Y1 - hy) * 0.6, X1, Y1, 1.4, PT.web, 0.8); return; }
    var at = el - d0 - 0.16;      // 붙은 자리: 작은 거미줄 별과 감긴 고리
    if (at < 0.22) { G.flare(g, tx, ty, 6 + 8 * at / 0.22, PT.web, 1 - at / 0.22, 0.6 + i); G.ring(g, tx, ty + 6, 3 + 10 * G.out(at / 0.22), PT.web, 1 - at / 0.22, { w: 1.2 }); }
    g.save(); g.globalAlpha *= a; for (k = 0; k < 3; k++) { g.strokeStyle = PT.ink; g.lineWidth = 2; g.globalAlpha = a * 0.5; g.beginPath(); g.ellipse(tx, ty + (k - 1) * 4.6, 8, 3, 0, 0.2, PI - 0.2); g.stroke(); g.strokeStyle = PT.web; g.lineWidth = 1.1; g.globalAlpha = a; g.stroke(); } g.restore();
    if (!V.lite && !V.calmN && ten > 0) { var gq = (el * 2.4 + i * 0.31) % 1; G.glow(g, tx + (hx - tx) * gq, ty + (hy - ty) * gq + sag * sin(PI * gq), 3, PT.web, 0.8 * a * sin(PI * gq)); }      // 줄을 타고 손으로 달리는 빛
  });
  g.save(); g.globalAlpha *= a; ptFist(g, G, hx, hy, 5); g.restore(); G.glow(g, hx, hy, 9 + 5 * yank, PT.gl, 0.5 * a);
  if (yank > 0 && yank < 1) G.lines(g, hx, hy, 8, 22, 8, 4, PT.web, 0.7 * sin(PI * yank));
} });
// 맞은 이들 (한 조각이 모두 그린다): 흰 거미줄이 철썩 붙는다
kind('pt_hits', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var P = p.pts, i, j, a = 1 - f, r = p.big ? 14 : 9, k = G.out(f * 2.5);
  for (i = 0; i < P.length; i++) { var px = x + P[i][0] * 16, py = y + P[i][1] * 16 - 10; G.glow(g, px, py, r * (0.9 + f), PT.web, a * 0.7);
    g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = PT.web; g.lineWidth = 1.1; g.globalAlpha *= a; g.beginPath(); for (j = 0; j < 7; j++) { var an = j / 7 * PI * 2 + i; g.moveTo(px, py); g.lineTo(px + cos(an) * r * k * (0.7 + 0.5 * hs(j, i)), py + sin(an) * r * k * (0.7 + 0.5 * hs(j, i))); } g.stroke(); g.restore();
    G.ring(g, px, py + 8, r * (0.3 + G.out(f)), PT.gl, a * a, { w: 1.5 }); if (!V.lite) G.sparks(g, px, py, f, i + 2 + (p.sd || 0), PT.web, { n: p.big ? 7 : 4, r: r * 1.7, up: 0.5, len: 4 }); }
} });
// 쾅 부딪친 자리: 흰 섬광, 먼지 고리, 튀는 거미줄 조각
kind('pt_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var R = p.r, a = 1 - f, k = G.out(f);
  if (f < 0.3) G.glow(g, x, y - 4, R * (0.5 + f), PT.web, (0.3 - f) / 0.3 * 0.8);
  G.glow(g, x, y - 2, R * (0.5 + 0.6 * k), PT.gl, a * 0.55);
  G.ring(g, x, y + 3, R * (0.2 + 1.1 * k), PT.web, a * a, { w: 4 * a + 0.8 }); if (f > 0.1) G.ring(g, x, y + 3, R * (0.1 + 0.9 * G.out((f - 0.1) / 0.9)), PT.gl, a * 0.7, { w: 1.8 });
  G.lines(g, x, y - 4, R * (0.3 + 0.4 * k), R * (0.7 + 0.7 * k), 12, 8, PT.web, a * (f < 0.5 ? 1 : 2 - f * 2) * 0.6, 0.7);
  if (!V.lite) { G.puff(g, x, y + 4, f, 5, '#d8dce8', 0.5, { n: p.big ? 10 : 7, r: R * 0.95, s: p.big ? 11 : 8, rise: 8, flat: 1 }); G.sparks(g, x, y - 6, f, 9, PT.web, { n: p.big ? 16 : 10, r: R * 1.2, up: 0.8, len: 7 }); G.debris(g, x, y + 2, f, 12, '#eef2ff', { n: p.big ? 10 : 6, r: R, h: p.big ? 28 : 20, s: 2.2, dark: '#1c284488' }); }
} });
// 한데 뭉친 덩어리: 돌돌 감긴 흰 고치에 붉은 리본. 통 튀었다 가라앉고 천천히 풀린다
kind('pt_ball', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var el = f * p.dur, o = V.calmN ? 1 : G.back(el / 0.22), a = 1 - sg(el, p.dur - 0.5, p.dur), r = p.r * o, cy = y - 6 - (V.calmN ? 0 : Math.abs(sin(min(1, el / 0.5) * PI)) * 5), i;
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 4, r * 1.1, 0.3);
  g.globalAlpha = a * 0.5; disc(g, PT.ink, x, cy, r + 1.4, r * 0.8 + 1.4); g.globalAlpha = a * 0.42; disc(g, PT.sh, x, cy + 1, r, r * 0.8); disc(g, PT.web, x - r * 0.1, cy - r * 0.12, r * 0.86, r * 0.62); g.globalAlpha = a * 0.5; disc(g, PT.web, x - r * 0.3, cy - r * 0.34, r * 0.4, r * 0.24);
  g.lineCap = 'round'; for (i = 0; i < 7; i++) { var rot = i * PI / 7 + (V.calmN ? 0 : (1 - o) * 3); g.strokeStyle = PT.ink; g.globalAlpha = a * 0.35; g.lineWidth = 2.2; g.beginPath(); g.ellipse(x, cy, r, r * (0.16 + 0.1 * hs(i, 2)), rot, 0, PI * 2); g.stroke(); g.strokeStyle = PT.web; g.globalAlpha = a; g.lineWidth = 1.1; g.stroke(); }
  g.globalAlpha = a; put(g, x, cy - r * 0.78, o, o, 0, function () { g.globalAlpha = a; pk(g, PT.ink, PT.dk, [[0, 0], [-13, -8], [-13, 6]], 1.8); pk(g, PT.ink, PT.dk, [[0, 0], [13, -8], [13, 6]], 1.8); poly(g, PT.red, [[-1, -0.6], [-12, -7], [-12, 1]]); poly(g, PT.red, [[1, -0.6], [12, -7], [12, 1]]); poly(g, '#ff8a86', [[-4, -2.8], [-11, -6.2], [-11, -4]]); poly(g, '#ff8a86', [[4, -2.8], [11, -6.2], [11, -4]]); dk(g, PT.ink, PT.red, 0, 0, 3.2, 3.2, 1.8); });
  g.restore(); G.glow(g, x, cy, r * 1.2, PT.gl, 0.25 * a);
} });
// 하늘에서 내려온 큰 그물: 네 귀퉁이의 줄이 화면 위 끝 너머에 걸려 있다. 덮고, 조여 들어 올리고, 줄을 놓으면 떨어진다
kind('pt_net', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = ptG(); if (!G) return; var el = f * p.dur, dn = G.out(el / 0.24), up = G.io(sg(el, 0.3, p.go - 0.28)), dr = sg(el, p.go - 0.09, p.go), h = up * 44 * (1 - dr * dr), a = min(1, el * 9) * (1 - sg(el, p.go, p.dur)), r = p.r * (1.12 - up * 0.5), sw = V.calmN ? 0 : sin(el * 7) * 3 * up * (1 - dr), cx = x + sw, y0 = y + 2 - 110 * (1 - dn) - h, top = min(V.cam.y - 20, y0 - 150), i, k, n = 12, m = 4, bag = up * 16, z, t = G.t(V, time);
  if (!(a > 0)) return; g.save(); g.globalAlpha *= a;
  G.shadow(g, x, y + 3, r * (1.1 - 0.4 * up), 0.22 + 0.18 * up);
  if (up > 0.05) { g.save(); g.globalAlpha *= 0.55 * up; disc(g, '#141c30', cx, y0 + bag * 0.4, r * 0.8, r * 0.5 + bag * 0.5); g.restore(); G.glow(g, cx, y0 + bag * 0.3, r * 0.9, PT.gl, 0.3 * up); }      // 자루 속의 그림자
  [-1, -0.35, 0.35, 1].forEach(function (s2, i) { var ax = cx + s2 * r * (Math.abs(s2) < 0.5 ? 0.5 : 0.92), ay = y0 - (Math.abs(s2) < 0.5 ? 0.45 : 0.1) * r * 0.6 - up * 6; if (dr > 0) { var P = [], c; for (c = 0; c <= 5; c++) P.push([ax + (s2 * 26) * (c / 5) * (1 - dr * 0.3) + sin(c * 2 + el * 30) * 5 * dr, ay - (c / 5) * 60 * (1 - dr) - dr * 8 + (c / 5) * (c / 5) * 40 * dr]); ptLine(g, P, 1 - dr * 0.7, 1); } else ptLine(g, [[ax, ay], [ax + s2 * 26, top]], 1, 1 + 0.4 * up); });
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (z = 0; z < 3; z++) { g.globalCompositeOperation = z ? 'source-over' : 'lighter'; g.strokeStyle = z === 0 ? PT.gl : z === 1 ? PT.ink : PT.web; g.globalAlpha = a * (z === 0 ? 0.28 : z === 1 ? 0.55 : 1); g.lineWidth = z === 0 ? 3.4 : z === 1 ? 2.1 : 1.05; g.beginPath();
    for (i = 0; i < n; i++) { var b = i * PI / 6; g.moveTo(cx, y0 + bag); g.quadraticCurveTo(cx + cos(b) * r * 0.62, y0 + sin(b) * r * 0.36 + bag * 0.8, cx + cos(b) * r, y0 + sin(b) * r * 0.6 - up * 10); }
    for (k = 1; k <= m; k++) for (i = 0; i <= n; i++) { var c2 = i * PI / 6, d = r * k / m, py = y0 + sin(c2) * d * 0.6 + bag * (1 - k / m) * (1 - k / m) * 1.2 - up * 10 * (k / m) * (k / m), pxx = cx + cos(c2) * d; if (!i) g.moveTo(pxx, py); else { var cm = c2 - PI / 12; g.quadraticCurveTo(cx + cos(cm) * d * 0.9, y0 + sin(cm) * d * 0.54 + bag * (1 - k / m) * (1 - k / m) * 1.2 - up * 10 * (k / m) * (k / m), pxx, py); } }
    g.stroke(); }
  g.globalCompositeOperation = 'source-over'; g.restore();
  if (el < 0.3) { G.ring(g, x, y + 4, p.r * (0.4 + 0.7 * dn), PT.web, (1 - el / 0.3) * 0.7, { w: 1.6 }); }
  if (!V.lite && up > 0 && dr <= 0) G.embers(g, x, y + 6, r * 1.6, 46, t * 1.4, 19, PT.web, 7, 0.7 * up);
} });
function ptPts(c, cx, cy) { var Q = []; c.hits(function (hx, hy) { Q.push([hx - cx, hy - cy]); }, 12); return Q; }
kind('a2pt_hang', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 사방에서 굵은 줄이 날아와 한가운데를 팽팽히 매단다. 줄마다 이슬이 맺혀 반짝이고, 줄 끝은 땅에 찰싹 붙는다
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), a = (1 - 0.45 * u01((el - 1.6) / 0.8)) * (1 - u01((el - p.dur + 1.2) / 1.2)), t = V.calmN ? 0 : el, i, j, n = V.lite ? 7 : 12; y += 6; g.save(); g.globalAlpha = a; G.soft(g, x, y, 150, PT.ink, 0.7, 0.6); for (i = 0; i < n; i++) { var b = i / n * PI * 2 + 0.2, k = X.ease(u01((el - i * 0.03) / 0.16)), x0 = x + cos(b) * 170, y0 = y + sin(b) * 120, x1 = x + cos(b) * 47, y1 = y + sin(b) * 27, vb = V.calmN ? 0 : sin(el * 34 + i) * 3.4 * Math.exp(-max(0, el - 0.2) * 3.2), sag = 5 + 3 * hs(i, 3), C = []; if (sin(b) < -0.2) y0 = S.y - 12; if (k <= 0) continue; for (j = 0; j <= 12; j++) { var v = j / 12 * k; C.push([x0 + (x1 - x0) * v, y0 + (y1 - y0) * v + sin(PI * v) * (sag + vb)]); } bf(g, PT.ink, C, 2.5); bf(g, '#ffffff', C, 1.5); bf(g, PT.sh, C.map(function (o) { return [o[0], o[1] + 0.9]; }), 0.5); if (k < 1) continue; for (j = 1; j < 12; j += 2) { var o = C[j], tw = Math.pow(0.5 + 0.5 * sin(t * 3 + i * 2 + j), 6); disc(g, PT.bl, o[0], o[1] + 2.2, 1.7, 2); disc(g, '#e8f8ff', o[0] - 0.3, o[1] + 1.7, 1, 1.2); if (tw > 0.6) G.flare(g, o[0], o[1] + 2, 10 * tw, '#ffffff', tw, 0.3); } var e = C[12]; for (j = 0; j < 5; j++) { var b2 = j * 1.257 + i; bf(g, PT.ink, [[e[0], e[1]], [e[0] + cos(b2) * 9, e[1] + sin(b2) * 5.4]], function (v) { return 3.4 * (1 - v * 0.6); }); } for (j = 0; j < 5; j++) { b2 = j * 1.257 + i; bf(g, '#ffffff', [[e[0], e[1]], [e[0] + cos(b2) * 8, e[1] + sin(b2) * 4.8]], function (v) { return 2.3 * (1 - v * 0.6); }); } disc(g, '#ffffff', e[0], e[1], 4, 2.6); }
  for (j = 0; j < 3; j++) { var D = [], r = 50 + j * 21; if (el < 0.24 + j * 0.05) break; for (i = 0; i <= n; i++) { b = i / n * PI * 2 + 0.2; var q = [x + cos(b) * r, y + sin(b) * r * 0.58]; if (i) { var l = D[D.length - 1], mx = (l[0] + q[0]) / 2, my = (l[1] + q[1]) / 2; D.push([mx + (x - mx) * 0.07, my + (y - my) * 0.07]); } D.push(q); } bf(g, PT.ink, D, 1.7); bf(g, '#ffffff', D, 0.9); } g.restore();
} });
function ptHouse(k) { return Q.b.bake('ptHouse' + k, 120, 230, function (q) {      // 벽돌 아파트 (원점 60, 218). 창의 불은 따로 켠다. k 1 은 옥상에 물탱크
  var C = [['#b85840', '#e08868', '#783028'], ['#5878a0', '#88a8d0', '#344c70'], ['#c89850', '#f0c880', '#845c28']][k]; q.translate(60, 218); q.lineJoin = 'round'; q.strokeStyle = '#141424'; q.lineWidth = 5; var h = [150, 128, 170][k]; if (k === 1) { q.fillStyle = '#8c5c38'; q.fillRect(-20, -h - 42, 40, 32); q.strokeRect(-20, -h - 42, 40, 32); q.beginPath(); q.moveTo(-26, -h - 42); q.lineTo(0, -h - 64); q.lineTo(26, -h - 42); q.closePath(); q.fillStyle = '#543424'; q.fill(); q.stroke(); q.beginPath(); q.moveTo(-15, -h); q.lineTo(-15, -h - 10); q.moveTo(15, -h); q.lineTo(15, -h - 10); q.stroke(); } q.fillStyle = C[0]; q.fillRect(-42, -h, 84, h + 2); q.fillStyle = C[2]; q.fillRect(16, -h, 26, h + 2); q.fillStyle = C[1]; q.fillRect(-42, -h, 7, h + 2); q.strokeRect(-42, -h, 84, h + 2); q.fillStyle = C[1]; q.fillRect(-48, -h - 8, 96, 11); q.strokeRect(-48, -h - 8, 96, 11); for (var r = 0; r * 30 < h - 44; r++) for (var c = 0; c < 3; c++) { q.fillStyle = '#1c2848'; q.fillRect(-33 + c * 24, -h + 14 + r * 30, 16, 19); q.lineWidth = 2.6; q.strokeRect(-33 + c * 24, -h + 14 + r * 30, 16, 19); } q.fillStyle = '#483048'; q.fillRect(-10, -26, 20, 27); q.lineWidth = 4; q.strokeRect(-10, -26, 20, 27); }); }
function ptNeon(h) { return Q.b.bake('ptNeon' + h, 180, 180, function (q) {      // 거미줄에 매달린 피자 네온 간판. h 1 은 켜진 불빛만. 글자는 없다
  q.translate(90, 90); q.lineJoin = q.lineCap = 'round'; function L(P, c, w) { q.beginPath(); P.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.strokeStyle = c; q.lineWidth = w; q.stroke(); } function C(x, y, r, c, w) { q.beginPath(); q.arc(x, y, r, 0, PI * 2); q.strokeStyle = c; q.lineWidth = w; q.stroke(); } if (!h) { q.fillStyle = '#10142c'; q.beginPath(); q.moveTo(-58, -66); q.quadraticCurveTo(0, -88, 58, -66); q.quadraticCurveTo(70, -58, 62, -42); q.lineTo(9, 70); q.quadraticCurveTo(0, 82, -9, 70); q.lineTo(-62, -42); q.quadraticCurveTo(-70, -58, -58, -66); q.fill(); q.strokeStyle = '#48588c'; q.lineWidth = 5; q.stroke(); } var A = h ? [['#ff3878', 13], ['#ffb0cc', 6.5], ['#ffffff', 2.6]] : [['#582038', 6]], B = h ? [['#ffb020', 12], ['#fff0a0', 6], ['#ffffff', 2.4]] : [['#584018', 6]], D = h ? [['#20c8ff', 10], ['#c0f4ff', 5], ['#ffffff', 2]] : [['#184858', 5]], cr = []; for (var i = 0; i <= 14; i++) { var v = i / 14; cr.push([-50 + 100 * v, -56 - 13 * sin(PI * v)]); } A.forEach(function (m) { if (h && m[1] === 13) q.globalAlpha = 0.5; else q.globalAlpha = 1; L([[-46, -38], [0, 62], [46, -38]], m[0], m[1]); C(-15, -22, 10, m[0], m[1] * 0.8); C(17, -14, 10, m[0], m[1] * 0.8); C(1, 18, 9, m[0], m[1] * 0.8); }); B.forEach(function (m) { q.globalAlpha = h && m[1] === 12 ? 0.5 : 1; L(cr, m[0], m[1]); L([[-46, -38], [46, -38]], m[0], m[1]); }); D.forEach(function (m) { q.globalAlpha = h && m[1] === 10 ? 0.5 : 1; L([[-4, -26], [3, -31]], m[0], m[1]); L([[-24, 0], [-17, 6]], m[0], m[1]); L([[22, 8], [16, 14]], m[0], m[1]); }); }); }
// 끝내기: 거미줄 둘레로 벽돌 아파트들이 쑥쑥 솟아 골목이 되고, 창마다 불이 켜진다. 각성은 뒤에 커다란 달이 뜨고, 그 앞에 거미줄에 매달린 피자 네온 간판이 내려와 깜박이다 켜지며, 집과 집 사이에 걸린 줄을 타고 빛나는 물방울이 미끄러진다
kind('a2pt_block', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 2.7) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var n = V.lite ? 7 : 11, S = Q.b.scr(V), I = Q.b.ring(x, y, n, 92, 58, 0.29).map(function (o) { var dx = o[0] - x; return p.big && o[1] < y && Math.abs(dx) < 40 ? [x + (dx < 0 ? -44 : 44), o[1] + 3, o[2]] : o; }), N = I.slice().sort(function (A, B) { return A[2] - B[2]; }), HH = [150, 128, 170]; function zz(o) { return (o[1] < y ? 0.44 : 0.25) * (0.92 + 0.16 * hs(o[2], 3)); } if (p.big) { var um = G.out((t - 0.15) / 0.6), mx = x, my = S.top + 46 + 50 * (1 - um); if (um > 0) { g.save(); g.globalAlpha *= um; G.glow(g, mx, my, 92, '#a8c8ff', 0.7); disc(g, '#fff8dc', mx, my, 33); disc(g, '#e8dcb0', mx - 11, my - 7, 6, 5); disc(g, '#e8dcb0', mx + 10, my + 8, 8, 6); disc(g, '#e8dcb0', mx + 7, my - 14, 4, 3.4); g.restore(); } var un = (t - 0.5) / 0.3; if (un > 0) { var sw = 0.16 * sin(tm * 2.2) + 0.5 * Math.exp(-max(0, un - 1) * 1.1) * sin(un * 5) * 0.4, drop = un < 1 ? -120 * (1 - un * un) : 0, lit = un < 1.3 ? 0 : un < 1.9 && !V.calmN ? (hs(Math.floor(t * 22), 3) > 0.45 ? 1 : 0.15) : 0.9 + 0.1 * sin(tm * 9), ax = x, ay = S.top - 14; g.save(); g.translate(ax, ay); g.rotate(sw); g.translate(0, my - ay + 2 + drop); [-1, 1].forEach(function (d) { bf(g, '#384868', [[d * 7, -140], [d * 19, -24]], 1.5); bf(g, '#ffffff', [[d * 7, -140], [d * 19, -24]], 0.8); }); g.globalAlpha *= 1; if (lit > 0.2) { G.glow(g, 0, 2, 58, '#ff5890', 0.8 * lit); G.glow(g, 0, 2, 34, '#ffe070', 0.5 * lit); } Q.b.stamp(g, ptNeon(0), 0, 0, 90, 90, 0, 0.36); if (lit > 0) Q.b.stamp(g, ptNeon(1), 0, 0, 90, 90, 0, 0.36, 0.36, lit); g.restore(); } }
  function wires(back) { if (!p.big) return; for (i = 0; i < n; i++) { var A = N[i], B = N[(i + 1) % n], u = u01((t - 0.6 - i * 0.03) / 0.25); if (!u || (A[1] + B[1] < 2 * y) !== back) continue; var ya = A[1] - HH[A[2] % 3] * zz(A), yb = B[1] - HH[B[2] % 3] * zz(B), D = []; for (j = 0; j <= 12 * u; j++) { var v = j / 12; D.push([A[0] + (B[0] - A[0]) * v, ya + (yb - ya) * v + 10 * sin(PI * v)]); } if (D.length < 2) continue; bf(g, '#384868', D, 1.9); bf(g, '#ffffff', D, 1); for (j = 0; j < 2; j++) { var q = D[Math.floor(((tm * 0.5 + j / 2 + i * 0.17) % 1) * (D.length - 1))]; G.glow(g, q[0], q[1] + 1.5, 9, '#b0e0ff', 1); disc(g, '#ffffff', q[0], q[1] + 1.5, 1.7); } } }
  I.forEach(function (o, a) { var k = o[2], m = k % 3, T = k * 0.045, u = G.back((t - T) / 0.32), z = zz(o); if (a && I[a - 1][1] < y && o[1] >= y) wires(true); if (t < T) return; G.shadow(g, o[0], o[1] + 2, 20, 0.5); g.save(); g.beginPath(); g.rect(o[0] - 32, o[1] - 120, 64, 123); g.clip(); var oy = o[1] + 2 + 215 * z * (1 - min(1.03, u)); Q.b.stamp(g, ptHouse(m), o[0], oy, 60, 218, 0, z); for (var r = 0; r * 30 < HH[m] - 44; r++) for (j = 0; j < 3; j++) { var hsv = hs(r * 3 + j, k), on = u01((t - T - 0.35 - hsv * 0.4) / 0.06); if (!on || hsv > 0.8 || (!V.calmN && hs(r * 3 + j + 9, Math.floor(t * 1.3) + k) > 0.94)) continue; g.fillStyle = hsv < 0.25 ? '#fff4c0' : '#ffd060'; g.fillRect(o[0] + (-33 + j * 24) * z, oy + (-HH[m] + 14 + r * 30) * z, 16 * z, 19 * z); } g.restore(); if (t > T + 0.6) G.glow(g, o[0], o[1] - HH[m] * z * 0.55, 24, '#ffc860', 0.28); if (t - T < 0.5) G.dust(g, o[0], o[1] + 3, (t - T) * 2, k, 0.55); }); wires(false); g.restore();
} });
two('pito', function (id, big, B) { reg(id, big, { motion: big ? '그물로 들어 올렸다 떨어뜨리기' : '줄을 한 손에 모아 휙 당기기',
  cast: function (c) { if (K.G && K.G.warm) K.G.warm(c, [function () { ptHouse(0); }, function () { ptHouse(1); }, function () { ptHouse(2); }, function () { if (big) ptNeon(0); }, function () { if (big) ptNeon(1); }]); con(c); var last = B[B.length - 1], G = ptG(); c.dim(last + (big ? 0.9 : 0.15)).castPose(PT.web).pose('hop', 0.4, 4).sfx('swoosh');
    c.fx('pt_floor', { x: c.o[0], y: c.o[1], r: 56, tw: B[1], sd: 3, dur: last + (big ? 0.2 : 2.6) });
    if (big) { c.fx('pt_sense', { tid: c.u.id, lx: c.ux, ly: c.uy, x: c.ux, y: c.uy, dur: 0.5 }); c.sfx('tap'); }
    c.light(c.ux, c.uy, 30, PT.gl, 0.4, 0.5); if (G) G.buzz(c, 16); },
  cancel: function (c) { c.ptCut = true; if (c.ptP) c.ptP.t = c.ptP.dur; },
  beat: function (c, i, L) { var o = c.o, H = marks(c), G = ptG(), P = ptPts(c, o[0], o[1]);
    if (!i) { c.sfx('arrow').fx('pt_web', { x: o[0], y: o[1], s: c.s0, Q: H.slice(0, 9), go: B[1] - B[0], dur: B[1] - B[0] + 0.32 }); if (P.length) c.fx('pt_hits', { x: o[0], y: o[1], pts: P, d: 0.14, dur: 0.34 }); c.shake(0.12).stop(0.02).pose('back', B[1] - B[0], 3); if (G) G.buzz(c, 22); c.at(B[1] - B[0] - 0.16, function (c2) { c2.sfx('hf_whip'); }); return; }
    if (big && !L) { c.sfx('whirl').sfx('swoosh').shake(0.2).stop(0.03).fx('pt_net', { x: o[0], y: o[1], r: 58, go: B[2] - B[1], dur: B[2] - B[1] + 0.3 }); if (P.length) c.fx('pt_hits', { x: o[0], y: o[1], pts: P, sd: 4, dur: 0.34 }); c.light(o[0], o[1], 40, PT.gl, 0.5, 0.3).pose('rise', B[2] - B[1] - 0.1, 5); if (G) G.buzz(c, [24, 60, 12, 90, 12, 90, 12, 90, 16]); c.at(0.32, function (c2) { c2.sfx('charge'); }); return; }
    c.fx('pt_slam', { x: o[0], y: o[1], r: big ? 52 : 38, big: big, dur: big ? 0.75 : 0.6 });      // 끝내기: 큰 조각부터
    if (big) c.fx('pt_floor', { x: o[0], y: o[1], r: 62, pop: 1, sd: 7, dur: 3.4 });
    c.at(0.36, function (c2) { if (c.ptCut) return; c2.sfx('wallUp').shake(0.16); c.ptP = c2.fx('a2pt_block', { x: o[0], y: o[1], big: big, dur: 4.4 }); if (G) G.buzz(c2, [20, 20, 20, 20, 20, 20, 20]); c2.at(0.7, function (c3) { if (!c.ptCut) { c3.sfx('cle_bell'); if (G) G.buzz(c3, [10, 30, 10, 30, 10]); } }); }); c.at(0.15, function (c2) { c2.sfx('hf_whip').shake(0.1); c2.fx('a2pt_hang', { x: o[0], y: o[1], dur: 4.3 }); if (G) G.buzz(c2, 24); });
    c.fx('pt_ball', { x: o[0], y: o[1], r: big ? 26 : 21, dur: big ? 2.2 : 1.8 }); if (P.length) c.fx('pt_hits', { x: o[0], y: o[1], pts: P, big: 1, sd: 8, dur: 0.45 });
    c.fx('crack', { x: o[0], y: o[1] + 0.4, r: big ? 44 : 30, n: 9, c: PT.sh, dur: 2.4 });
    c.boom('slam').sfx('quakeHit').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(PT.web, big ? 0.1 : 0.06).light(o[0], o[1], 44, PT.web, 0.7, 0.4); if (big) { c.wash(PT.gl, 0.08, 0.7).boom('quakeHit'); c.at(0.2, function (c2) { c2.shake(0.22); }); c.at(0.4, function (c2) { c2.shake(0.12); }); }
    if (G) G.buzz(c, big ? [80, 40, 150, 40, 80] : [50, 30, 80]); bits(c, o[0], o[1], [PT.web, PT.sh, PT.red], big ? 10 : 6); } }); });

// ───────── 그루트 ─────────
var GR = { ink: '#38200f', bark: '#8c5c34', lit: '#c08c54', leaf: '#7cc048', pale: '#e8ffb0' };
kind('gr_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 나무 손가락 하나가 땅에 구멍을 콕 낸다. 그 자리에서 새싹이 쏙
  var el = f * p.dur, dn = X.ease(sg(el, 0.02, p.go - 0.2)), up = X.ease(sg(el, p.go - 0.12, p.go + 0.1)), a = min(1, f * 8) * min(1, (1 - f) * 5), Y = y + 6 - 44 * (1 - dn) - 34 * up; put(g, x, Y, p.s, 1, 0.1, function () { g.globalAlpha = a; var gr = g.createLinearGradient(-16, 0, 14, 0), i; gr.addColorStop(0, '#d6a468'); gr.addColorStop(0.35, GR.bark); gr.addColorStop(1, '#5a3a1e');      // 8.9.34 다시 그린 나무 손: 둥근 나무의 명암, 나뭇결과 옹이, 마디의 이끼와 새잎
      function twig(P, w) { bf(g, GR.ink, P, function (v) { return w * (1 - v * 0.35) + 1.3; }); g.fillStyle = gr; band(g, P, function (v) { return w * (1 - v * 0.35); }); bf(g, '#e8c088', P.map(function (q) { return [q[0] - w * 0.45, q[1]]; }), function (v) { return w * 0.16; }); }
      twig([[-8, -24], [-20, -34], [-26, -58], [-27, -66]], 5.4); twig([[-4, -26], [-8, -40], [-10, -66], [-10, -74]], 5.4);      // 위로 뻗은 두 가지(팔뚝)
      pts(g, [[-15, -22], [-13, -40], [3, -44], [12, -36], [11, -21], [2, -16], [-9, -16]]); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = GR.ink; g.stroke(); g.fillStyle = gr; g.fill();      // 손등
      g.strokeStyle = '#5a3a1e'; g.lineWidth = 0.9; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-11 + i * 5.4, -38 + i * 0.6); g.quadraticCurveTo(-9 + i * 5.4, -30, -10 + i * 5.2, -20); } g.stroke(); dk(g, '#5a3a1e', '#3c2612', 2, -31, 2.4, 3, 1); disc(g, '#8c5c34', 1.6, -31.4, 1, 1.3);      // 나뭇결과 옹이
      twig([[0, -20], [1, -9], [0, 0]], 3.6); twig([[-9, -18], [-11, -9]], 3.2); twig([[8, -20], [11, -12]], 3.2);      // 땅을 짚는 손가락과 접은 두 마디
      [[-13, -38, 4], [6, -42, 3.4], [-24, -50, 3]].forEach(function (q) { disc(g, '#3c7c2c', q[0], q[1], q[2], q[2] * 0.7); disc(g, GR.leaf, q[0] - 0.6, q[1] - 0.6, q[2] * 0.7, q[2] * 0.45); });      // 이끼
      pk(g, GR.ink, GR.leaf, [[10, -36], [22, -46], [24, -34]], 2); poly(g, GR.pale, [[12, -37], [21, -44], [18, -38]]); if (K.G) K.G.glow(g, 0, 0, 7 + 6 * dn, GR.pale, 0.7 * dn); }); if (up) { g.globalAlpha = a; disc(g, GR.ink, x, y + 7, 7, 3); var z = up; bf(g, GR.leaf, [[x, y + 7], [x, y + 7 - 15 * z]], 1.6); pk(g, GR.ink, GR.leaf, [[x, y + 7 - 14 * z], [x - 13 * z, y - 2 - 14 * z], [x - 9 * z, y + 6 - 14 * z]], 1.8); pk(g, GR.ink, GR.pale, [[x, y + 7 - 14 * z], [x + 13 * z, y - 2 - 14 * z], [x + 9 * z, y + 6 - 14 * z]], 1.8); } g.globalAlpha = 1;
} });
kind('gr_roof', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 가지들이 뻗어 엮은 둥근 지붕. 안에 반딧불이 뜬다
  var o = X.ease(sg(f, 0, 0.35)), a = min(1, f * 7) * (1 - sg(f, 0.72, 1)), i, r = p.r, k; g.globalAlpha = a * 0.16; disc(g, GR.pale, x, y - 12, r * o, r * 0.75 * o); for (i = 0; i < 7; i++) { var b = PI + (i + 0.5) / 7 * PI, P = []; for (k = 0; k <= 8; k++) { var v = k / 8 * o, ang = PI / 2 - (PI / 2 - (b - PI)) * 1; P.push([x + cos(b) * r * sin(v * PI / 2) + cos(i * 2.2 + k) * 2, y + 8 - (1 - cos(v * PI / 2) * 0.2) * r * 0.9 * v * (0.55 + 0.45 * sin(b - PI))]); } g.globalAlpha = a; bf(g, GR.ink, P, function (v) { return 5.4 * (1 - v * 0.6); }); bf(g, GR.bark, P, function (v) { return 3.6 * (1 - v * 0.6); }); if (o > 0.8) for (k = 3; k <= 8; k += 2) pk(g, GR.ink, k % 4 ? GR.leaf : GR.pale, [[P[k][0], P[k][1]], [P[k][0] - 7, P[k][1] - 6], [P[k][0] + 1, P[k][1] - 10], [P[k][0] + 6, P[k][1] - 4]], 1.4); } for (i = 0; i < 12; i++) { var t = V.calmN ? 0 : time; g.globalAlpha = a * o * (0.5 + 0.5 * sin(t * 3 + i * 2)); disc(g, GR.pale, x + (hs(i, 3) - 0.5) * r * 1.5 + sin(t + i) * 4, y - 6 - hs(i, 5) * r * 0.6, 2); } g.globalAlpha = 1;
} });
kind('gr_rise', { L: 1, draw: function (g, p, f, time, V) { var w = V.vu[p.uid]; if (w) w.alpha = f > 0.6 ? 1 : 0.02; } });
kind('gr_big', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 크게 쑥 자란 묘목이 기지개를 켜고 제 크기로 돌아온다
  var o = X.ease(sg(f, 0, 0.3)), sh = X.ease(sg(f, 0.65, 1)), z = p.sz * (0.3 + 1.2 * o) * (1 - sh * 0.4), i, sw = V.calmN ? 0 : sin(f * 12) * 0.12, up = sin(PI * sg(f, 0.25, 0.7)) * 9; g.globalAlpha = 1 - sg(f, 0.85, 1); put(g, x, y + 9, z, z, sw, function () { [-1, 1].forEach(function (s) { lim(g, GR.ink, GR.bark, [[s * 7, -13], [s * 16, -16 - up]], 2); dk(g, GR.ink, GR.leaf, s * 18, -18 - up, 4.6, 3.2, 1.8); lim(g, GR.ink, GR.bark, [[s * 4, -2], [s * 9, 1]], 2); }); pk(g, GR.ink, GR.bark, [[-9, 0], [-10, -16], [-6, -26], [6, -26], [10, -16], [9, 0]], 2.8); bf(g, GR.lit, [[-6, -18], [-5, -4]], 1); [-3.6, 3.6].forEach(function (q) { disc(g, GR.ink, q, -15, 2.1); disc(g, W, q + 0.5, -15.7, 0.7); }); bf(g, GR.ink, [[-2, -10], [0, -9], [2, -10]], 0.6); lim(g, GR.ink, GR.leaf, [[0, -25], [0, -34]], 1.3); pk(g, GR.ink, GR.leaf, [[0, -33], [-15, -36], [-19, -47], [-6, -45]], 2.2); pk(g, GR.ink, GR.pale, [[0, -33], [15, -36], [19, -47], [6, -45]], 2.2); }); for (i = 0; i < 7; i++) { var b = -PI * (0.1 + 0.8 * i / 6); g.globalAlpha = max(0, 1 - f * 1.8); disc(g, i % 2 ? GR.bark : GR.leaf, x + cos(b) * 26 * o, y + 6 + sin(b) * 20 * o + f * f * 18, 2.8); } g.globalAlpha = 1;
} });
kind('gr_seed', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 연두 씨앗이 빙 돌며 퍼져 나간다
  var i, r = (p.r + 0.4) * 16 * out(f * 1.4), a = min(1, (1 - f) * 2.4); for (i = 0; i < 9; i++) { var b = i * 0.7 + f * 1.6, X1 = x + cos(b) * r, Y1 = y - 8 + sin(b) * r * 0.6 - sin(PI * f) * 14; put(g, X1, Y1, 1, 1, b + f * 4, function () { g.globalAlpha = a; poly(g, GR.pale, [[-5, 0], [0, -2.4], [6, 0], [0, 2.4]]); disc(g, GR.leaf, -4, 0, 2.2, 1.6); }); } g.globalAlpha = 1;
} });
// 8.9.32 숲의 빛: 발밑에서 연둣빛이 번지고 둘레에 작은 꽃이 차례로 핀다. 박자에 고리가 퍼지고, 반딧불과 잎이 오래 남는다
kind('gr_glade', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.2) * (1 - u01((el - p.dur + 1.3) / 1.3)), R = p.R, k = G.out(el / 0.7), t = G.t(V, time), i, an, b, px, py, age;
  y += 5; g.save(); g.globalAlpha *= a;
  G.glow(g, x, y, R * 1.9 * k, GR.leaf, 0.42, 0.6); G.glow(g, x, y, R * 1.1 * k, GR.pale, 0.3, 0.6); G.ring(g, x, y, R * k, GR.pale, 0.45, { w: 1.3, sq: 0.6 });
  for (i = 0; i < (V.lite ? 7 : 14); i++) { an = i / 14 * PI * 2 + 0.2; b = G.back((el - 0.25 - i * 0.04) / 0.3); if (!(b > 0)) continue; px = x + cos(an) * R * (0.86 + 0.18 * hs(i, 3)); py = y + sin(an) * R * 0.6 * (0.86 + 0.18 * hs(i, 3));
    g.fillStyle = '#2c6c24'; g.fillRect(px - 0.6, py - 5 * b, 1.2, 5 * b); [0, 1, 2, 3, 4].forEach(function (j) { disc(g, i % 3 ? '#ffd8ec' : '#fff6b0', px + cos(j * 1.257) * 2.2 * b, py - 5 * b + sin(j * 1.257) * 2.2 * b, 1.5 * b); }); disc(g, '#ffb030', px, py - 5 * b, 1.1 * b); }
  p.at.forEach(function (T, j) { age = el - T; if (age > 0 && age < 0.7) G.ring(g, x, y, R * (0.15 + 1.1 * G.out(age / 0.7)), j ? GR.pale : GR.leaf, (1 - age / 0.7) * 0.9, { w: 2.2, sq: 0.6 }); });
  G.embers(g, x, y, R * 1.8, 52, t * 0.7, 5, GR.pale, V.lite ? 6 : 14, 0.9);
  if (el > p.at[0]) G.drift(g, x, y + 6, R * 2, 70, t, 9, [GR.leaf, '#4c9c38', GR.pale], V.lite ? 5 : 10, 0.9, { s: 2.6, fall: 0.2, sway: 8 });
  g.restore();
} });
// 나은 아군마다 발밑에서 오르는 연둣빛 (한 조각이 모두 그린다)
kind('gr_bless', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var a = min(1, f * 6) * (1 - f);
  p.pts.forEach(function (q, j) { var px = x + q[0] * 16, py = y + q[1] * 16 + 8; G.pillar(g, px, py, 7, 30 + 14 * f, GR.leaf, a * 0.9); G.flare(g, px, py - 24 - 12 * f, 6, GR.pale, a, j); if (!V.lite) G.sparks(g, px, py - 8, f, j + 3, GR.pale, { n: 4, r: 12, up: 1.4, grav: -8, len: 4 }); });
} });
kind('a2gr_bloom', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.40 기본기의 끝내기: 심은 자리에서 풀빛 햇살 기둥이 화면 위로 오르고, 잎사귀 고리가 돌며 화면 끝까지 번진다. 그 뒤로 꽃가루가 오래 떠오른다
  var G = K.G; if (!G) return; var el = f * p.dur, top = V.cam.y - 20, q = u01(el / 0.8), a = 1 - sg(f, 0.8, 1), i, n = V.lite ? 8 : 16;
  if (q < 1) { G.pillar(g, x, y + 4, 44 * (1 - q * 0.5), y - top + 40, GR.leaf, (1 - q) * 0.8); G.pillar(g, x, y + 4, 16 * (1 - q * 0.5), y - top + 40, GR.pale, (1 - q) * 0.9);
    G.ring(g, x, y + 3, 14 + 230 * out(q), GR.leaf, (1 - q) * 0.8, { w: 3.5, sq: 0.6 }); G.ring(g, x, y + 3, 8 + 150 * out(q), GR.pale, (1 - q) * 0.7, { w: 2, sq: 0.6 });
    for (i = 0; i < n; i++) { var b = i * PI * 2 / n + el * 1.6, r = 20 + 200 * out(q), lx = x + cos(b) * r, ly = y + 3 + sin(b) * r * 0.6; put(g, lx, ly, 1.3, 1.3, b + PI / 2 + (V.calmN ? 0 : sin(el * 9 + i) * 0.5), function () { g.globalAlpha = 1 - q; pk(g, GR.ink, i % 2 ? GR.leaf : '#a8e060', [[-6, 0], [0, -3.4], [7, 0], [0, 3.4]], 0.9); bf(g, GR.pale, [[-4, 0], [5, 0]], 0.4); }); } g.globalAlpha = 1; }
  G.glow(g, x, y + 2, 26, GR.leaf, a * 0.45 * (1 - u01(el / 2)));
  if (!V.calmN) G.embers(g, x, y + 2, 90, 90, time, 23, GR.pale, V.lite ? 7 : 16, a * 0.9);
} });
// 하늘을 덮는 잎 (한 번 구워 둔다): 밝고 어두운 잎 뭉치가 겹겹이
function grTop() { return a2bake('grTop', 620, 250, function (q) { var i, L = []; for (i = 0; i < 190; i++) { var u = hs(i, 3) * 2 - 1, v = hs(i, 5); L.push([310 + u * 285, 20 + v * (185 - 105 * u * u * u * u) * 0.92, 17 + 17 * hs(i, 7), v]); } L.sort(function (A, B) { return B[1] - A[1]; }).forEach(function (o, k) { var c = o[3] > 0.72 ? ['#1c4c24', '#2c6c2c'] : o[3] > 0.4 ? ['#2c6c2c', '#58a838'] : ['#4c9c34', '#a0e050']; q.fillStyle = '#0c2410'; q.beginPath(); q.arc(o[0], o[1] + 2, o[2] + 2, 0, PI * 2); q.fill(); q.fillStyle = c[0]; q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); for (var j = 0; j < 9; j++) { var b = hs(k, j) * PI * 2, r = o[2] * 0.7 * hs(k, j + 9), x = o[0] + cos(b) * r, y = o[1] - 3 + sin(b) * r; q.save(); q.translate(x, y); q.rotate(b * 3); q.fillStyle = j % 3 ? c[1] : '#d8ff90'; q.beginPath(); q.moveTo(-7, 0); q.quadraticCurveTo(0, -5, 7, 0); q.quadraticCurveTo(0, 5, -7, 0); q.fill(); q.restore(); } }); }); }
function grTrunk() { return a2bake('grTrunk', 240, 330, function (q) { var i, gr = q.createLinearGradient(60, 0, 180, 0); gr.addColorStop(0, '#3c2414'); gr.addColorStop(0.35, '#a87444'); gr.addColorStop(0.6, '#7c5030'); gr.addColorStop(1, '#2c180c'); function sh() { q.beginPath(); q.moveTo(70, 0); q.bezierCurveTo(92, 90, 84, 190, 66, 250); q.quadraticCurveTo(50, 300, 4, 326); q.quadraticCurveTo(52, 314, 74, 318); q.quadraticCurveTo(98, 296, 118, 326); q.quadraticCurveTo(140, 298, 162, 318); q.quadraticCurveTo(190, 312, 236, 326); q.quadraticCurveTo(190, 298, 174, 250); q.bezierCurveTo(156, 190, 150, 90, 172, 0); q.closePath(); } sh(); q.lineWidth = 8; q.strokeStyle = GR.ink; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); for (i = 0; i < 34; i++) { var x = 50 + 140 * hs(i, 3), y = 320 * hs(i, 5), l = 40 + 70 * hs(i, 7); q.strokeStyle = i % 3 ? '#341c0e' : '#d8a468'; q.globalAlpha = 0.65; q.lineWidth = 2 + 3 * hs(i, 9); q.beginPath(); q.moveTo(x, y); q.bezierCurveTo(x + 12 * (hs(i, 11) - 0.5), y + l * 0.3, x + 20 * (hs(i, 13) - 0.5), y + l * 0.7, x + 6, y + l); q.stroke(); } q.globalAlpha = 1; q.restore(); [[92, 150], [140, 210], [104, 268]].forEach(function (o) { q.fillStyle = '#1c0c06'; q.beginPath(); q.ellipse(o[0], o[1], 8, 13, 0.1, 0, PI * 2); q.fill(); q.fillStyle = '#ffe880'; q.beginPath(); q.ellipse(o[0], o[1] + 2, 4, 8, 0.1, 0, PI * 2); q.fill(); }); }); }
// 끝내기: 등 뒤에서 아름드리나무가 쑥 솟아 화면 위를 잎으로 덮는다. 뿌리가 사방으로 뻗고 잎 사이로 햇살이 내린다
kind('a2gr_tree', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, T = grTop(), K2 = grTrunk(); if (!G || !T || !K2) return; var el = f * p.dur, S = a2scr(V), a = 1 - u01((el - p.dur + 1.3) / 1.3), up = G.back(u01(el / 0.55)), lf = G.back(u01((el - 0.28) / 0.5)), t = V.calmN ? 0 : G.t(V, time), i, j, by = y - 14, H = p.lo ? 62 : by - S.top + 26, gr; g.save(); g.globalAlpha = a * 0.5; g.fillStyle = '#0c2c14'; if (!p.lo) g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y + 8, 160, '#10280c', 0.9, 0.6);
  for (i = 0; i < 15; i++) { var b = i / 15 * PI * 2 + 0.15, k = G.out((el - 0.12 - 0.02 * (i % 4)) / 0.5), R = (78 + 20 * hs(i, 3)) * k, C = []; if (!(k > 0)) continue; for (j = 0; j <= 8; j++) { var v = j / 8, w = b + 0.24 * sin(v * 6 + i * 2); C.push([x + cos(w) * R * v, y + 9 + sin(w) * R * v * 0.58]); } bf(g, GR.ink, C, function (v) { return 5.4 * (1 - v) + 0.8; }); bf(g, GR.bark, C, function (v) { return 3.8 * (1 - v) + 0.4; }); bf(g, GR.lit, C.map(function (o) { return [o[0], o[1] - 1.2]; }), function (v) { return 1.3 * (1 - v); }); var e = C[8], h = 5 * G.back(u01((el - 0.6) / 0.3)); if (h > 0) [-1, 1].forEach(function (d) { bf(g, GR.ink, [[e[0], e[1]], [e[0] + d * h * 0.8, e[1] - h * 0.9], [e[0] + d * h * 1.3, e[1] - h * 0.9]], function (v) { return 2.6 * sin(PI * (0.2 + v * 0.75)) + 0.3; }); bf(g, GR.leaf, [[e[0], e[1]], [e[0] + d * h * 0.8, e[1] - h * 0.9], [e[0] + d * h * 1.3, e[1] - h * 0.9]], function (v) { return 1.7 * sin(PI * (0.2 + v * 0.75)); }); }); }
  g.imageSmoothingEnabled = true; var tw = p.lo ? 30 : 74; g.drawImage(K2, x - tw / 2, by - H * up, tw, H * up + 4); g.save(); g.globalCompositeOperation = 'lighter'; if (!p.lo) for (i = 0; i < 6; i++) { var sx = S.x + S.w * (0.08 + i * 0.17); gr = g.createLinearGradient(0, S.top + 40, 0, y + 50); gr.addColorStop(0, '#e8ff90a0'); gr.addColorStop(1, '#e8ff9000'); g.fillStyle = gr; g.globalAlpha = a * lf * (0.3 + 0.2 * sin(t * 1.1 + i * 2)); pts(g, [[sx, S.top + 30], [sx + 12, S.top + 30], [sx + 38, y + 50], [sx + 4, y + 50]]); g.fill(); } g.restore(); if (lf > 0) { var W2 = (p.lo ? 104 : S.w + 66) * lf, H2 = W2 * 250 / 620, sw = sin(t * 1.2) * 2; g.globalAlpha = a; g.drawImage(T, x - W2 / 2 + sw, p.lo ? by - H * up - H2 * 0.62 : S.top - 26, W2, H2 * 1.05); } if (!p.lo) a2edge(g, S, a); g.restore();
} });
kind('a2gr_light', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 내려앉는 잎과 포자 불빛
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), a = min(1, el / 0.5) * (1 - u01((el - p.dur + 1) / 1)), t = V.calmN ? el * 0.5 : el, n = V.lite ? 14 : 46, i; g.save(); for (i = 0; i < n; i++) { var q = (t * (0.2 + 0.14 * hs(i, 3)) + hs(i, 4)) % 1, px = S.x + S.w * hs(i, 5) + sin(t * 1.6 + i) * 9; if (i % 2) { var py = y + 54 - q * (y - S.top + 10), z = 1.6 + 1.8 * hs(i, 6); g.globalAlpha = a * sin(PI * q); G.glow(g, px, py, z * 4, '#ffe860', 0.5); G.glow(g, px, py, z * 1.4, '#fffbd0', 1); } else { py = S.top + 46 + q * (y + 46 - S.top - 46); var w = cos(t * 4 + i); g.globalAlpha = a * min(1, (1 - q) * 4, q * 6); g.save(); g.translate(px, py); g.rotate(t * 1.5 + i); g.scale(1, 0.35 + 0.65 * Math.abs(w)); pk(g, GR.ink, i % 4 ? GR.leaf : GR.pale, [[-5, 0], [-1, -2.5], [5, 0], [-1, 2.5]], 1.4); g.restore(); } } g.restore(); g.globalAlpha = 1;
} });
two('grut', function (id, big, B) { reg(id, big, { motion: big ? '가지로 지붕을 엮고 묘목 셋 심기' : '손가락으로 땅을 짚어 묘목 심기',
  cast: function (c) { con(c); var o = c.o; c.dim(big ? 2 : 1, 0.7).castPose(GR.leaf).sfx('wallUp'); c.grG = c.fx('gr_glade', { x: o[0], y: o[1], R: big ? 62 : 48, at: B, dur: B[B.length - 1] + 2.6 }); K.G.buzz(c, 20); if (big) c.fx('gr_roof', { x: o[0], y: o[1], r: 62, dur: 2.2 }); else c.fx('gr_hand', { x: o[0] + c.s0 * 1.1, y: o[1], s: c.s0, go: B[0], dur: B[0] + 0.5 }); },
  cancel: function (c) { [c.grG, c.grT, c.grL].forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) { var Q = []; c.hits(function (x, y) { Q.push([x - c.o[0], y - c.o[1]]); }, 10); if (Q.length) c.fx('gr_bless', { x: c.o[0], y: c.o[1], pts: Q, dur: 0.9 }); K.G.buzz(c, L ? [40, 40, 80] : 24); if (L) { c.grT = c.fx('a2gr_tree', { lo: !big,  x: c.o[0], y: c.o[1], dur: 3.7 }); c.grL = c.fx('a2gr_light', { x: c.o[0], y: c.o[1], dur: 3.7 }); c.shake(0.18); } if (L) c.flash(GR.pale, 0.06).wash(GR.leaf, 0.06, 0.7); if (L && !big) c.fx('a2gr_bloom', { x: c.o[0], y: c.o[1], dur: 2.4 }); if (L) c.at(0.06, function () { Object.keys(c.V.vu).forEach(function (k) { var u = c.V.vu[k].u; if (u && !u.dead && u.pet === 'gr_sprout' && String(u.owner) === String(c.u.id)) c.fx('gr_big', { x: u.x, y: u.y, sz: big ? 0.62 : 0.9, dur: 1.5 }); }); }); c.sfx(i ? 'spawn' : 'heal').light(c.ux, c.uy, 40, GR.leaf, 0.5, 0.5); if (!i) { c.shake(0.1); c.hits(function (x, y) { c.burst(x, y, [GR.leaf, GR.pale], 6, { spd: 40, up: 70, grav: -20, life: 0.8, size: 2.2 }); }, 8); } } }); });

// ───────── 스트레인지 ─────────
var TR = { ink: '#32132f', o: '#ff792a', lit: '#ffd361', hot: '#fff9cf', jade: '#2ef0b1', ice: '#d5ffed' };
// 위아래 문은 서로 반대로 돈다. 두 번째 착지 뒤에는 불티까지 거꾸로 빨려 들어간다.
function gate(g, p, V, x, y, sky) {
  var q = p.pair, t = V.gclk - q.start, d = t - q.hit, rewind = q.until;
  var blink = V.calmN ? 0 : sin(PI * sg(d, 0, 0.25)), a = X.ease(sg(t, sky ? 0.11 : 0, sky ? 0.36 : 0.25)) * (q.done ? 1 - X.ease(sg(d, 0.04, 0.25)) : 1);
  if (!a) return;
  var r = (sky ? 31 : 37) * (0.16 + 0.84 * a + 0.1 * blink), h = (sky ? 9 : 21) * a * a * (1 - blink * 0.52);
  var rev = rewind ? min(t, q.until) - q.back : 0, phase = V.calmN ? 0 : (t - 3 * rev) * (sky ? -1.8 : 1.8);
  var edge = rewind ? TR.jade : TR.o, light = rewind ? TR.ice : TR.lit, i, u, b, j, l;
  g.save(); g.translate(x, y); g.globalAlpha = a * 0.24;
  if (!V.lite) disc(g, edge, 0, 0, r + 6, h + 5);
  g.globalAlpha = a;
  disc(g, TR.ink, 0, 0, r + 3, h + 3); disc(g, edge, 0, 0, r + 2.3, h + 2.3);
  disc(g, TR.hot, 0, 0, r + 0.7, h + 0.8); disc(g, rewind ? '#15657a' : '#58478d', 0, 0, r - 1, h);
  disc(g, '#221d4e', 0, sky ? -1 : 1, r * 0.86, h * 0.84);
  disc(g, '#100f2c', 0, 0, r * 0.59, h * 0.63);
  // 빛이 안쪽으로 두 번 굽어 들어가게 해 문 너머의 깊이를 보인다.
  if (!V.lite) {
    g.strokeStyle = rewind ? '#62ccdc' : '#ae8de8'; g.lineWidth = 0.8;
    for (i = 0; i < 2; i++) {
      b = phase * 1.8 + PI * i; g.beginPath();
      g.ellipse(0, 0, r * 0.76, h * 0.73, 0, b, b + 1.5); g.stroke();
    }
  }
  // 네 방향의 큰 톱니와 작은 여덟 개를 한 묶음씩 칠한다.
  for (j = 0; j < 2; j++) {
    g.beginPath();
    for (i = 0; i < 12; i++) {
      b = phase + PI * i / 6; l = (i % 3 ? 3 : 6) - j * 1.3;
      g.moveTo(cos(b - 0.14) * r, sin(b - 0.14) * h);
      g.lineTo(cos(b) * (r + l), sin(b) * (h + l));
      g.lineTo(cos(b + (j ? 0.03 : 0.14)) * r, sin(b + (j ? 0.03 : 0.14)) * h);
      g.lineTo(cos(b) * (r - 2), sin(b) * (h - 1));
    }
    g.fillStyle = j ? TR.hot : TR.ink; g.fill();
  }
  for (i = 0; i < (V.lite || V.calmN ? 8 : 24); i++) {
    u = (hs(i, 31) + phase / 2 + 5) % 1; b = i * 2.4 + phase * 0.58; l = i % 2 ? 8 * u : -r * 0.67 * u;
    g.fillStyle = i % 3 ? light : edge;
    g.fillRect(Math.round(cos(b) * (r + l)), Math.round(sin(b) * (h + (l < 0 ? l * h / r : l))), i % 2 ? 2 : 1, 1);
  }
  if (K.G) { var G = K.G; g.globalAlpha = 1; G.glow(g, 0, 0, r * 1.5, edge, 0.34 * a, h / r * 1.2 + 0.1); for (i = 0; i < (V.lite ? 5 : 11); i++) { b = i * 0.571 + phase * 0.9; G.streak(g, cos(b - 0.28) * (r + 1), sin(b - 0.28) * (h + 1), cos(b) * (r + 5 + 4 * hs(i, 9)), sin(b) * (h + 3), 0.9, i % 2 ? light : edge, 0.85 * a); } }      // 8.9.32 문 테두리의 빛과 튀는 불티
  g.restore();
}
kind('tr_low', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { gate(g, p, V, x, y + 5, false); } });
function trFlight(i) { return i === 2 ? 0.34 : 0.43; }
// 발밑에 잠긴 조각이 윗문에서 다시 나온다. 두 번째는 서로 엇갈리고 마지막은 길게 늘어난다.
// 윗문도 몸 뒤에 둬서 위쪽 줄의 체력과 피해 숫자를 가리지 않는다.
kind('tr_high', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var q = p.pair, z = q.i, t = V.gclk - q.start, u = q.done ? 1 : 1 - (q.ts[z] - t) / trFlight(z), Y = y - 43;
  gate(g, p, V, x, Y, true);
  if (u <= 0 || u >= 1) return;
  var col = z === 2 ? TR.jade : TR.o, v = sg(u, 0.18, 1), s = v * (0.38 + 0.62 * v), n = q.ids.length, i, w, X1, Y1, dx, dy, from, tail;
  for (i = 0; i < n; i++) {
    w = V.vu[q.ids[i]]; if (!w || w.u.dead) continue;
    dx = 16 * (w.x - p.x); dy = 16 * (w.y - p.y) + 5;
    from = ((i + 0.5) / n - 0.5) * (z === 1 ? -52 : 52);
    if (!v) {
      g.fillStyle = col; g.fillRect(x + dx - 5, y + dy + u * 14, 10, 2);
      g.fillStyle = TR.hot; g.fillRect(x + dx - 2, y + dy + u * 14, 4, 1); continue;
    }
    X1 = Math.round(x + from + (dx - from) * s); Y1 = Math.round(Y + (y + dy - Y) * s);
    tail = V.calmN ? 0 : min(s, z === 2 ? 0.82 : 0.6);
    if (tail) {
      var tx = X1 - (dx - from) * tail, ty = Y1 - (y + dy - Y) * tail;
      g.globalAlpha = 0.78; poly(g, col, [[X1 - 3, Y1], [tx, ty], [X1 + 3, Y1]]);
      g.globalAlpha = 1; poly(g, TR.hot, [[X1 - 1.3, Y1], [tx, ty], [X1 + 1.3, Y1]]);
    }
    g.globalAlpha = 1; g.fillStyle = TR.ink; g.fillRect(X1 - 3, Y1 - 2, 6, 5); g.fillRect(X1 - 2, Y1 - 4, 4, 9);
    g.fillStyle = col; g.fillRect(X1 - 2, Y1 - 1, 4, 3); g.fillRect(X1 - 1, Y1 - 3, 2, 7);
    g.fillStyle = TR.hot; g.fillRect(X1 - 1, Y1 - 2, 2, 5); g.fillRect(X1 - 2, Y1, 4, 1);
  }
} });
kind('tr_dial', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var q = p.pair, t = V.gclk - q.start - q.back, life = q.until - q.back, u = sg(t, 0, life), a = X.ease(sg(t, 0, 0.1)) * (1 - X.ease(sg(t, life, life + 0.12)));
  var i, b, r = 16 * a, w, m, dx, dy;
  g.globalAlpha = a;
  // 되감을 수 있는 적만 처음 자리와 잇고, 막힌 자리는 남겨 둔다.
  for (i = 0; i < q.marked.length; i++) {
    w = V.vu[q.marked[i]]; if (!w || w.u.dead || w.u.big || w.u.role === 'boss') continue;
    m = K.has(w.u, 'tr_spot'); if (!m || m.by !== q.by || !m.p || V.sim.occ[m.p[1] * V.sim.w + m.p[0]] || !V.sim.pass(w.u.mt || 'foot', m.p[0], m.p[1])) continue;
    dx = x + 16 * (m.p[0] - p.x); dy = y + 16 * (m.p[1] - p.y) + 6;
    bf(g, TR.jade, [[dx, dy], [dx + (w.x - m.p[0]) * 16 * (1 - u), dy + (w.y - m.p[1]) * 16 * (1 - u)]], 1.1);
    g.fillStyle = TR.ice; g.fillRect(dx - 4, dy - 1, 8, 2);
  }
  g.save(); g.translate(x, y - 38);
  dk(g, TR.ink, TR.jade, 0, 0, r + 1, r + 1, 3); disc(g, '#113147', 0, 0, r - 0.5);
  for (i = 0; i < 12; i++) {
    b = PI * i / 6; g.fillStyle = i % 3 ? TR.ice : TR.lit;
    g.fillRect(Math.round(cos(b) * r * 0.8) - 1, Math.round(sin(b) * r * 0.8) - 1, i % 3 ? 1 : 3, 2);
  }
  b = -PI * (0.5 + (V.calmN ? 0 : 2 * X.ease(u)));
  bf(g, TR.ice, [[0, 0], [cos(b) * r * 0.74, sin(b) * r * 0.74]], 1);
  bf(g, TR.lit, [[0, 0], [cos(1 - u) * r * 0.52, sin(1 - u) * r * 0.52]], 1.2);
  g.fillStyle = TR.hot; g.fillRect(-1.5, -1.5, 3, 3); g.restore();
} });
kind('tr_land', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var u = p.recall ? sin(PI * f) : out(f), i, b, r = (p.fin ? 52 : 40) * (V.calmN ? 0.9 : 0.65 + 0.35 * u);
  g.globalAlpha = p.recall ? 0.84 : 1 - f;
  // 마지막에는 톱니가 문에서 풀려나며 착지한 자리 바깥으로 퍼진다.
  if (p.fin) {
    for (var j = 0; j < 2; j++) {
      g.beginPath();
      for (i = 0; i < 12; i++) {
        b = PI * i / 6; var l = r + (p.aw ? 11 : 7) * (1 - f) - j * 3;
        g.moveTo(x + cos(b - 0.16) * r, y + 5 + sin(b - 0.16) * r * 0.57);
        g.lineTo(x + cos(b) * l, y + 5 + sin(b) * l * 0.57);
        g.lineTo(x + cos(b + 0.16) * r, y + 5 + sin(b + 0.16) * r * 0.57);
        g.lineTo(x + cos(b) * (r - 4), y + 5 + sin(b) * (r - 4) * 0.57);
      }
      g.fillStyle = j ? TR.hot : p.col; g.fill();
    }
  }
  for (i = 0; i < (V.lite ? 8 : 16); i++) {
    b = PI * i / (V.lite ? 4 : 8); g.fillStyle = i % 2 ? TR.hot : p.col;
    var dx = x + cos(b) * r, dy = y + 6 + sin(b) * r * 0.55;
    if (!p.fin) g.fillRect(dx - 3, dy, 6, 2);
    if (!V.calmN) g.fillRect(dx + cos(b) * u * 6, dy - u * (i % 3 + 1) * 4, 2, 3);
  }
} });
// 8.9.32 떨어진 순간의 빛과 (끝 박자는 하늘의 문에서 내리꽂히는 빛줄기), 남는 자리
kind('tru_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, h = u01(el / 0.5), R = p.fin ? 52 : 36, a = 1 - u01((el - 0.15) / (p.dur - 0.15));
  if (p.fin) { var mq = u01(el / 0.8), mr = 24 + 190 * G.out(mq), mi, mt = G.t(V, time); if (mq < 1) { G.ring(g, x, y + 5, mr, p.col, (1 - mq) * 0.9, { w: 2.4, sq: 0.57 }); G.ring(g, x, y + 5, mr * 0.78, TR.lit, (1 - mq) * 0.7, { w: 1.2, sq: 0.57 }); g.save(); g.translate(x, y + 5); g.scale(1, 0.57); g.globalCompositeOperation = 'lighter'; g.strokeStyle = TR.lit; g.lineWidth = 1.1; g.globalAlpha *= (1 - mq) * 0.8; for (mi = 0; mi < 2; mi++) { g.save(); g.rotate(mt * (mi ? -0.8 : 0.8) + mi * 0.785); g.strokeRect(-mr * 0.55, -mr * 0.55, mr * 1.1, mr * 1.1); g.restore(); } g.restore(); }      // 끝 박자: 겹친 네모와 두 겹 고리의 진이 화면 끝까지 퍼진다
    G.pillar(g, x, y + 8, 30 * (0.5 + 0.5 * a), 74, p.col, a * 0.8); G.beam(g, x, y - 62, x, y + 2, 5 * a + 1, p.col, a, G.t(V, time)); }
  if (h < 1) { G.hit(g, x, y - 2, p.fin ? 34 : 22, h, TR.lit, 3); G.ring(g, x, y + 5, 10 + R * 1.2 * G.out(h), p.col, (1 - h) * (1 - h), { w: 3 * (1 - h) + 0.6, sq: 0.57 });
    p.pts.forEach(function (q, j) { var px = x + q[0] * 16, py = y + q[1] * 16; G.flare(g, px, py - 4, 12 * (1 - h) + 3, TR.hot, 1 - h, 0.4); if (!V.lite) G.sparks(g, px, py - 2, h, j + 5, TR.lit, { n: 5, r: 18, up: 0.7, len: 6 }); });
    if (!V.lite && p.fin) G.debris(g, x, y + 4, h, 8, '#8a7456', { n: 10, r: 44, h: 28, s: 3 }); }
} });
// 빛의 진 한 장 (한 번 구워 둔다): 겹고리와 눈금, 엇갈린 네모 둘, 별 그물, 작은 고리 속의 글씨 꼴. ck 는 옥빛 시계판
var trMC = {};
function trMandala(ck) {
  if (trMC[ck]) return trMC[ck]; if (typeof document === 'undefined') return null;
  var cv = document.createElement('canvas'), q, C = ck ? ['#0a9c78', '#2ef0b1', '#e4fff4'] : ['#ff5208', '#ffa02c', '#fff4c4'], i, j, b; cv.width = cv.height = 320; q = cv.getContext('2d'); q.translate(160, 160); q.scale(0.8, 0.8); q.globalCompositeOperation = 'lighter'; q.lineJoin = 'round';
  function line(w, fn) { [[w * 4.2, 0.2, 0], [w * 1.7, 0.85, 1], [w * 0.6, 1, 2]].forEach(function (m) { q.lineWidth = m[0]; q.globalAlpha = m[1]; q.strokeStyle = C[m[2]]; q.beginPath(); fn(); q.stroke(); }); }
  function ci(r, x, y) { q.moveTo((x || 0) + r, y || 0); q.arc(x || 0, y || 0, r, 0, PI * 2); }
  function star(n, k, r, o) { for (i = 0; i < n; i++) { b = o + i * k / n * PI * 2; q[i ? 'lineTo' : 'moveTo'](cos(b) * r, sin(b) * r); } q.closePath(); }
  line(2.6, function () { ci(184); }); line(1.6, function () { ci(168); ci(108); }); line(2, function () { ci(62); ci(24); });
  line(1.3, function () { for (i = 0; i < 60; i++) { b = i / 60 * PI * 2; j = i % 5 ? 176 : 170; q.moveTo(cos(b) * j, sin(b) * j); q.lineTo(cos(b) * 183, sin(b) * 183); } });
  if (ck) { line(3, function () { for (i = 0; i < 12; i++) { b = i / 12 * PI * 2; j = i % 3 ? 146 : 130; q.moveTo(cos(b) * j, sin(b) * j); q.lineTo(cos(b) * 162, sin(b) * 162); } }); line(1.4, function () { for (i = 0; i < 24; i++) { b = i / 24 * PI * 2; q.moveTo(cos(b) * 108, sin(b) * 108); q.lineTo(cos(b + 0.05) * 120, sin(b + 0.05) * 120); q.lineTo(cos(b + 0.16) * 120, sin(b + 0.16) * 120); q.lineTo(cos(b + 0.21) * 108, sin(b + 0.21) * 108); } }); line(1.3, function () { star(8, 3, 60, 0); }); }
  else { line(1.9, function () { star(4, 1, 166, 0); }); line(1.9, function () { star(4, 1, 166, PI / 4); }); line(1.1, function () { star(12, 5, 106, 0.1); }); line(1.5, function () { star(3, 1, 60, PI / 2); }); line(1.5, function () { star(3, 1, 60, -PI / 2); }); }
  for (j = 0; j < 8; j++) { b = (j + 0.5) / 8 * PI * 2; var mx = cos(b) * 138, my = sin(b) * 138; line(1.4, function () { ci(15, mx, my); }); line(1.3, function () { for (i = 0; i < 4; i++) { q.moveTo(mx + (hs(i, j + 1) - 0.5) * 18, my + (hs(i, j + 4) - 0.5) * 18); q.lineTo(mx + (hs(i, j + 7) - 0.5) * 18, my + (hs(i, j + 9) - 0.5) * 18); } }); }
  return (trMC[ck] = cv);
}
// 진을 눕혀 그린다 (r 반지름, sq 납작함, an 도는 각). 시계판은 바늘 둘이 거꾸로 돈다
function trLay(g, x, y, r, sq, an, a, ck, hand) {
  var im = trMandala(ck), G = K.G; if (!im || !(a > 0) || r < 2) return;
  g.save(); g.translate(x, y); g.scale(1, sq); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.globalAlpha *= min(1, a);
  g.save(); g.rotate(an); g.drawImage(im, -r * 1.087, -r * 1.087, r * 2.174, r * 2.174); g.restore();
  if (hand != null) { G.streak(g, 0, 0, cos(hand) * r * 0.8, sin(hand) * r * 0.8, r * 0.045, TR.jade, 1); G.streak(g, 0, 0, cos(hand / 12 + 2) * r * 0.52, sin(hand / 12 + 2) * r * 0.52, r * 0.032, TR.ice, 0.9); }
  g.restore();
}
function trRim(g, x, y, r, sq, t, n, sd, a, c1, c2) { var i, b, l, e; for (i = 0; i < n; i++) { b = i / n * PI * 2 + t; l = 5 + 9 * hs(i, sd); e = r + l * 0.7; K.G.streak(g, x + cos(b - 0.2) * r, y + sin(b - 0.2) * r * sq, x + cos(b) * e, y + sin(b) * e * sq, 1, i % 3 ? c1 : c2, a * (0.5 + 0.5 * hs(i, sd + 3))); } }      // 테두리를 따라 튀는 불티
// 여는 장면: 범위에 진이 먼저 그려지며 돈다
kind('a2tr_sig', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.12) * (1 - u01((el - p.dur + 0.3) / 0.3)), r = 62 * G.back(el / 0.36), t = V.calmN ? 0 : el; y += 5;
  g.save(); g.globalAlpha *= a; G.soft(g, x, y, r * 1.7, '#140a10', 0.8, 0.57); trLay(g, x, y, r, 0.57, t * 1.5, 0.75, 0); if (p.ck && el < 0.1) trLay(g, x, y, 3, 0.57, 0, 0.02, 1); if (!V.lite) trRim(g, x, y, r, 0.57, t * 3.2, 16, 4, 0.9, TR.o, TR.lit); g.restore();
} });
// 끝내기: 하늘에서 땅까지 층층이 내려와 쌓이는 빛의 진. 저마다 엇갈려 돌다가 위에서부터 접혀 사라진다
kind('a2tr_tower', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, k = V.k || 2, top = V.cam.y + 74 / k, n = V.lite ? 3 : p.ck ? 6 : 5, gap = min(46, max(24, (y - 20 - top) / n)), t = V.calmN ? 0 : el, i, c1 = p.ck ? TR.jade : TR.o, c2 = p.ck ? TR.ice : TR.lit, H = gap * n + 14;
  y += 5; var lit = 1 - u01((el - 0.2) / 0.7); if (lit > 0) { G.pillar(g, x, y, 34, H + 40, c1, 0.55 * lit); G.glow(g, x, y - H * 0.5, 70, c1, 0.5 * lit, H / 90); }
  for (i = n; i >= 1; i--) {
    var T = (n - i) * 0.055, u = u01((el - T) / 0.22), off = X.ease(sg(el, p.dur - 0.75 + (n - i) * 0.1, p.dur - 0.3 + (n - i) * 0.1)); if (u <= 0 || off >= 1) continue;
    var h = i * gap + (1 - G.back(u)) * 90, r = (54 - i * 3.4 + (i % 2 ? 9 : 0)) * (1 - off * 0.8), sq = 0.34 * (1 - off * 0.5), a = u * (1 - off) * (0.55 + 0.45 * (1 - u01((el - 0.5) / 0.8))), sp = (i % 2 ? 1 : -1) * (1.1 + i * 0.16);
    trLay(g, x, y - h, r, sq, t * sp + i, a, p.ck && i % 2 ? 1 : p.ck ? (i === 2 ? 0 : 1) : 0, p.ck && i === n - 1 ? -t * 9 : null);
    if (!V.lite) trRim(g, x, y - h, r, sq, t * sp * 2.4 + i, 9, i + 3, a, c1, c2);
  }
  if (!V.lite) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 26; i++) { var q = (t * (0.7 + 0.5 * hs(i, 3)) + hs(i, 4)) % 1, b = hs(i, 5) * PI * 2, rr = 40 + 14 * hs(i, 6), px = x + cos(b + t) * rr, py = y - H * (p.ck ? q : 1 - q) + sin(b + t) * rr * 0.34; g.globalAlpha = sin(PI * q) * min(1, (p.dur - el) * 2); g.fillStyle = i % 3 ? c2 : '#ffffff'; g.fillRect(px, py, 1.2, p.ck ? 5 : 6); } g.restore(); }      // 진 사이로 쏟아지는 불티 (되감은 뒤에는 거꾸로 오른다)
} });
kind('tru_mark', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 땅에 새겨진 큰 진이 천천히 돌며 식는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.5) / 1.5), hot = 1 - u01(el / 2.2), t = V.calmN ? 0 : el, ck = p.ck ? 1 : 0, r = 84 * G.back(el / 0.3), c2 = ck ? TR.ice : TR.lit; y += 5; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, 190, '#120812', 1, 0.57); G.soft(g, x, y, 150, '#120812', 1, 0.57); G.soft(g, x, y, 110, '#120812', 0.8, 0.57); G.glow(g, x, y, 100, p.col, 0.18 + 0.4 * hot, 0.57);
  trLay(g, x, y, r, 0.57, (ck ? -1 : 1) * t * (0.35 + 0.9 * hot), 0.5 + 0.5 * hot, ck, ck ? -t * (1.2 + 5 * hot) : null); if (hot > 0) trLay(g, x, y, r * 0.56, 0.57, t * 1.3, hot * 0.7, ck);
  if (!V.lite) { trRim(g, x, y, r, 0.57, (ck ? -1 : 1) * t * 1.6, 20, 7, 0.35 + 0.65 * hot, p.col, c2); G.embers(g, x, y + 10, 150, 60, t * 1.1, 4, c2, 12, 0.5 + 0.5 * hot); }
  g.restore();
} });
two('toru', function (id, big, B) { reg(id, big, { motion: big ? '떨어뜨리고 되감아 다시 떨어뜨리기' : '발밑과 하늘에 문을 이어 떨어뜨리기',
  cast: function (c) {
    con(c); trMandala(0); if (big) trMandala(1); var e = B[B.length - 1], q = c.tr = { start: c.t0, by: c.u.id, ts: B, hit: -1, i: 0, ids: [] }; c.trFx = [];
    c.dim(0.46).castPose(TR.o).sfx('runeTick'); c.at(0.12, function () { if (!q.cut) c.sfx('open'); });
    c.trFx.push(c.fx('a2tr_sig', { x: c.cx, y: c.cy, ck: big, dur: e + 0.2 })); K.G.buzz(c, 18);
    ['tr_low', 'tr_high'].forEach(function (k) { c.trFx.push(c.fx(k, { x: c.cx, y: c.cy, pair: q, dur: e + 0.28 })); });
    // 세 번째는 되감기가 끝난 뒤에 다시 세어, 밖으로 밀렸다가 돌아온 적도 담는다.
    B.forEach(function (t, i) { c.at(t - trFlight(i), function () {
      if (q.cut || i !== q.i) return; q.ids = []; c.who(false, function (x, y, k, u) { q.ids.push(u.id); }, c.lite ? 4 : 7);
      q.ids.sort(function (a, b) { return c.V.vu[a].x - c.V.vu[b].x || c.V.vu[a].y - c.V.vu[b].y; });
    }); });
  },
  cancel: function (c) { c.tr.cut = true; c.trFx.forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) {
    var q = c.tr, col = i === 2 ? TR.jade : TR.o, now = c.V.gclk, sim = c.V.sim;
    q.i = i + 1; q.ids = []; q.done = L; q.hit = now - q.start;
    if (big && !i) q.marked = (c.ids || []).slice();
    if (big && i === 1) q.marked.forEach(function (id) {
      var m = K.has(sim.byId[id], 'tr_spot');
      if (q.until || !m || m.by !== q.by || m.until <= sim.t) return;
      q.back = q.hit; q.until = m.until - q.start; c.sfx('ready');
      c.trFx.push(c.fx('tr_dial', { x: c.cx, y: c.cy, pair: q, dur: q.until - q.hit + 0.16 }));
    });
    c.boom(L ? 'slam' : 'kick').shake(L ? (big ? 0.42 : 0.3) : 0.18).stop(L ? 0.07 : 0.03).light(c.cx, c.cy, 38, col, 0.6, 0.3);
    c.trFx.push(c.fx('tr_land', { x: c.cx, y: c.cy, fin: L, aw: big, col: col, recall: !!q.until && !L, dur: L ? 0.54 : q.until ? max(0.04, q.until - q.hit) : 0.33 }));
    var tq = []; c.hits(function (x, y) { tq.push([x - c.cx, y - c.cy]); }, 8); c.trFx.push(c.fx('tru_fin', { x: c.cx, y: c.cy, pts: tq, fin: L, col: col, dur: L ? 0.9 : 0.5 })); K.G.buzz(c, L ? [80, 40, 150] : 30);
    if (L) { c.fx('tru_mark', { x: c.cx, y: c.cy, col: col, ck: big, dur: 4.4 }); c.fx('a2tr_tower', { x: c.cx, y: c.cy, ck: big, dur: 2.6 }); c.sfx('runeTick'); c.flash(W, 0.1).wash(col, 0.08, 0.6); [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { if (!q.cut) c2.shake(0.2 - 0.06 * j); }); }); }
    c.hits(function (x, y) { c.shape({ k: 'impact', x: x, y: y + 0.25, dur: 0.16, c: TR.lit, r: L ? 9 : 7 }); bits(c, x, y, [col, TR.lit, TR.hot], c.calm ? 1 : 3, { spd: 70, up: 50, grav: 180, life: 0.4, size: 1.7 }); }, 6);
  } }); });

// ───────── 타노스 ─────────
var TS = { ink: '#1c0c2c', gold: '#e8b040', goldL: '#ffe898', goldD: '#8c5c1c', v: '#b070f0', pale: '#f0dcff', ash: '#5c4468' };
var GEM = ['#58a8ff', '#ff5858', '#ffa040', '#58e078', '#c868ff', '#ffe060'];
// 금빛 장갑 (8.9.33 다시 그렸다): 마디마다 어두운 면 · 금빛 · 밝은 줄 세 겹, 손등의 판과 손목의 띠, 제 빛깔로 빛나는 보석 여섯.
//   엄지와 가운뎃손가락을 맞대고 떨다가(ch 0~1) 튕긴다(sn 1→0). 원점은 손목 아래
function tsSeg(g, P, w) { lim(g, TS.ink, TS.goldD, P, w); bf(g, TS.gold, P.map(function (q) { return [q[0] - w * 0.2, q[1] - w * 0.1]; }), w * 0.7); bf(g, TS.goldL, P.map(function (q) { return [q[0] - w * 0.46, q[1] - w * 0.2]; }), w * 0.2); P.slice(1, -1).forEach(function (q) { g.strokeStyle = TS.ink; g.lineWidth = 1; g.beginPath(); g.moveTo(q[0] - w, q[1] + 0.5); g.lineTo(q[0] + w, q[1] - 0.5); g.stroke(); }); }
function tsGlove(g, G, sn, ch, a) {
  var gr = g.createLinearGradient(-18, 0, 18, 0), open = sn > 0; gr.addColorStop(0, TS.goldD); gr.addColorStop(0.3, TS.gold); gr.addColorStop(0.46, TS.goldL); gr.addColorStop(0.7, TS.gold); gr.addColorStop(1, '#6c4410');
  g.lineJoin = 'round'; pts(g, [[-17, 31], [17, 31], [13, 9], [-14, 9]]); g.lineWidth = 3; g.strokeStyle = TS.ink; g.stroke(); g.fillStyle = gr; g.fill();      // 손목
  [[25, 3.4], [14, 2.2]].forEach(function (q) { g.fillStyle = TS.ink; g.fillRect(-17, q[0] - 0.8, 34, q[1] + 1.6); g.fillStyle = TS.goldL; g.fillRect(-16, q[0], 32, q[1] * 0.45); g.fillStyle = TS.goldD; g.fillRect(-16, q[0] + q[1] * 0.45, 32, q[1] * 0.55); });
  if (!open) { tsSeg(g, [[5, -16], [8, -25], [5, -21]], 3.6); tsSeg(g, [[12, -13], [15, -21], [12, -17]], 3.2); }      // 접은 약지와 새끼손가락
  pts(g, [[-16, 11], [-19, -8], [-13, -18], [11, -19], [17, -7], [14, 11]]); g.lineWidth = 3; g.strokeStyle = TS.ink; g.stroke(); g.fillStyle = gr; g.fill();      // 손등
  poly(g, TS.goldL, [[-15, -7], [-11, -15], [-3, -16], [-5, 5], [-13, 8]]); g.globalAlpha = a * 0.5; poly(g, '#ffffff', [[-14, -8], [-11, -14], [-8, -14.6], [-10, 2]]); g.globalAlpha = a; poly(g, TS.goldD, [[9, -17], [16, -7], [13, 10], [8, 10]]);
  g.strokeStyle = TS.ink; g.lineWidth = 1.1; g.beginPath(); g.moveTo(-14, -2); g.quadraticCurveTo(0, 3, 14, -2); g.moveTo(-12, 6); g.quadraticCurveTo(0, 9, 12, 6); g.stroke();
  if (open) { tsSeg(g, [[5, -16], [9, -30], [11, -39]], 3.6); tsSeg(g, [[12, -13], [17, -24], [19, -31]], 3.2); tsSeg(g, [[-13, -15], [-17, -31], [-16, -45]], 4); tsSeg(g, [[-4, -17], [-2, -7], [5, 1]], 4.2); tsSeg(g, [[14, -1], [23, -13], [22, -27]], 4.4); }      // 튕긴 뒤: 가운뎃손가락이 손바닥을 치고 엄지가 벌어진다
  else { tsSeg(g, [[-13, -15], [-18, -30], [-15, -42]], 4); tsSeg(g, [[-4, -17], [-4, -32], [4, -37]], 4.2); tsSeg(g, [[14, -1], [18, -19], [8, -35]], 4.4); }      // 맞댄 엄지와 가운뎃손가락
  GEM.forEach(function (C, i) { var X1 = [-13, -5, 3, 11, 15, -1][i], Y1 = [-11, -13, -13, -10, 3, -2][i], z = i === 5 ? 5.4 : 2.9, lit = ch > i / 6 || open;
    dk(g, TS.ink, TS.goldD, X1, Y1, z + 1.3, z + 1.3, 1.4); disc(g, G.tone(C, -0.45), X1, Y1, z); disc(g, C, X1 - z * 0.12, Y1 - z * 0.12, z * 0.78); disc(g, '#ffffff', X1 - z * 0.34, Y1 - z * 0.36, z * 0.3);
    if (lit) { G.glow(g, X1, Y1, z * (2.6 + 1.4 * max(ch, sn)), C, 0.85); G.flare(g, X1, Y1, z * 1.9, '#ffffff', 0.5 + 0.5 * max(ch, sn), i); } });
}
kind('ts_hand', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), sn = 0, ch = 0, wh = 0, k = V.k || 2, H = tsAt(V, p, x, y), n = p.ts.length, j, cx, cy;
  p.ts.forEach(function (t, i) { var t0 = i ? p.ts[i - 1] + 0.3 : 0; if (el >= t) { sn = max(sn, 1 - sg(el, t + 0.3, t + 0.5)); wh = max(wh, (i === n - 1 ? 0.6 : 0.4) * (1 - sg(el, t, t + (i === n - 1 ? 0.28 : 0.16)))); } else if (el > t0) ch = sg(el, t0, t - 0.05); });
  if (n < 2 && el >= p.ts[0]) sn = max(sn, 0.001);
  j = V.calmN ? 0 : sin(el * 64) * ch * 1.2; cx = H[0] + j; cy = H[1] + 34 - 8 * X.ease(sg(el, 0, 0.3));
  g.save(); g.globalAlpha = a; G.soft(g, cx, cy - 14, 46, TS.ink, 0.55); G.glow(g, cx, cy - 22, 36 + 30 * ch, TS.v, 0.3 + 0.5 * ch);
  if (ch > 0 && !V.lite) G.lines(g, cx + p.s * 5 * p.sz, cy - 36 * p.sz, 8, 26 + 20 * (1 - ch), 10, 3, TS.goldL, 0.5 * ch, 1);
  g.translate(cx, cy); g.scale(p.s * p.sz, p.sz); g.rotate(0.08); tsGlove(g, G, sn, ch, a); g.restore();
  if (sn > 0) { var fx0 = cx + p.s * 5 * p.sz, fy0 = cy - 35 * p.sz; g.save(); g.globalAlpha = a; G.glow(g, fx0, fy0, 34 * sn + 8, '#ffffff', sn); G.flare(g, fx0, fy0, 60 * sn, TS.goldL, sn, 0.4); G.flare(g, fx0, fy0, 34 * sn, '#ffffff', sn, 1.2); g.restore(); }
  if (wh > 0) { g.save(); g.globalAlpha = wh * (V.calmN ? 0.5 : 1); g.fillStyle = '#ffffff'; g.fillRect(V.cam.x - 4, V.cam.y - 4, V.W / k + 8, V.H / k + 8); g.restore(); }      // 튕기는 순간 화면이 하얗게 빈다
} });
// 장갑이 뜨는 자리: 쓰는 이의 앞쪽 위. 화면 밖으로 나가지 않게 당긴다
function tsAt(V, p, x, y) { var k = V.k || 2, m = 26; return [max(V.cam.x + m, min(V.cam.x + V.W / k - m, x + p.s * 26)), y - 44]; }
// 바닥: 범위가 먼저 어두워지고 여섯 빛이 돌며 장갑으로 모인다. 튕길 때마다 여섯 빛깔 고리가 퍼지고, 그 뒤로 재가 천천히 날린다
kind('ts_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, e = p.ts[p.ts.length - 1], aft = el - e, a = min(1, el / 0.15) * (1 - u01((el - p.dur + 1.2) / 1.2)), R = 58, k = G.out(el / 0.4), t = G.t(V, time), H = tsAt(V, p, x, y), i, q, an, r, mx, my, lite = V.lite;
  y += 4; g.save(); g.globalAlpha *= a;
  G.soft(g, x, y, R * 2.4 * k, TS.ink, 0.9, 0.62); G.soft(g, x, y, R * 1.6 * k, TS.ink, 0.8, 0.62); G.ring(g, x, y, R * (1.35 - 0.35 * k), TS.v, 0.5, { w: 1.4, sq: 0.62 });
  p.ts.forEach(function (T, j) { var t0 = j ? p.ts[j - 1] + 0.3 : 0, age = el - T; if (el > t0 && el < T) { q = (el - t0) / (T - t0); for (i = 0; i < 6; i++) { an = i / 6 * PI * 2 + el * 3.2; r = R * 0.9 * (1 - q * 0.6) + 6; mx = x + cos(an) * r; my = y + sin(an) * r * 0.62; mx += (H[0] - mx) * q * q * q; my += (H[1] + 14 - my) * q * q * q; G.streak(g, mx - cos(an + 1.2) * 9, my - sin(an + 1.2) * 6, mx, my, 1.1, GEM[i], 0.8); G.orb(g, mx, my, 2.4 + 1.4 * q, GEM[i], 1); } }
    if (age > 0 && age < 1.1) { for (i = 0; i < 6; i++) G.ring(g, x, y, (14 + 250 * G.out(age / 1.1)) * (1 - i * 0.085), GEM[i], (1 - age / 1.1) * 0.9, { w: 2.4 - i * 0.2, sq: 0.62, core: i === 0 }); G.glow(g, x, y, 60 + 200 * G.out(age / 0.8), TS.v, 0.35 * (1 - age / 1.1), 0.62); } });
  if (aft > 0) { q = 1 - u01((aft - 1.1) / 1.2); G.crack(g, x, y - 4, R * 0.75 * G.out(aft * 5), 5, 0.7, aft < 1 ? TS.v : null); G.drift(g, x, y + 8, R * 2.3, 64, t, 7, [TS.ash, '#8c7898', TS.v, '#2c2038'], lite ? 10 : 20, q, { s: 3.6, fall: 0.22, sway: 9 }); G.drift(g, V.cam.x + V.W / (V.k || 2) / 2, y + 40, V.W / (V.k || 2), 150, t * 0.8, 11, [TS.ash, '#8c7898', '#2c2038'], lite ? 8 : 18, q * 0.9, { s: 3, fall: 0.16, sway: 12 }); G.embers(g, x, y, R * 1.8, 40, t * 0.9, 4, TS.v, lite ? 4 : 9, q * 0.8); }
  g.restore();
} });
kind('ts_ash', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 걸린 절반: 한쪽부터 재로 부서져 바람에 날린다
  var o = U.follow(V, p), i, a = 1 - sg(f, 0.7, 1); x = o[0]; y = o[1] - 6; if (K.G) { g.globalAlpha = 1; K.G.glow(g, x, y, 24, TS.v, a * 0.7 * (1 - f)); K.G.ring(g, x, y + 10, 6 + 22 * out(f), TS.pale, a * (1 - f), { w: 1.4 }); } for (i = 0; i < (V.lite ? 10 : 18); i++) { var X0 = (hs(i, 3) - 0.5) * 16, Y0 = (hs(i, 5) - 0.5) * 24, u = u01((f - (X0 + 8) / 16 * 0.3) * 1.6); g.globalAlpha = a * (u ? 1 - u * 0.7 : 0.9); g.fillStyle = [TS.ash, TS.v, TS.ink, TS.goldL][i % 4]; var z = (2.6 + hs(i, 7) * 3) * (1 - u * 0.5), fx0 = x + X0 + u * (22 + hs(i, 9) * 18), fy0 = y + Y0 - u * (12 + hs(i, 8) * 16) + sin(u * 6 + i) * 3, rr = u * 5 + i; g.beginPath(); g.moveTo(fx0 + cos(rr) * z, fy0 + sin(rr) * z); g.lineTo(fx0 - sin(rr) * z * 0.5, fy0 + cos(rr) * z * 0.5); g.lineTo(fx0 - cos(rr) * z, fy0 - sin(rr) * z); g.lineTo(fx0 + sin(rr) * z * 0.5, fy0 - cos(rr) * z * 0.5); g.fill(); } g.globalAlpha = 1;
} });
kind('ts_scale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 저울. 기울었다가 두 접시가 똑같아진다
  var a = min(1, f * 6) * min(1, (1 - f) * 5), t = 0.34 * (1 - X.ease(sg(f, 0.2, 0.6))) * cos(f * 9); if (K.G) { g.globalAlpha = 1; K.G.glow(g, x, y - 34, 52, TS.gold, a * 0.45); } put(g, x, y - 6, 1, 1, 0, function () { g.globalAlpha = a; bf(g, TS.ink, [[0, 12], [0, -40]], 3.6); bf(g, TS.gold, [[0, 11], [0, -39]], 2.2); pk(g, TS.ink, TS.gold, [[-12, 12], [12, 12], [7, 6], [-7, 6]], 2.2); g.translate(0, -38); g.rotate(t); bf(g, TS.ink, [[-36, 0], [36, 0]], 3); bf(g, TS.goldL, [[-35, 0], [35, 0]], 1.6); [-1, 1].forEach(function (s) { put(g, s * 34, 0, 1, 1, -t, function () { g.globalAlpha = a; g.strokeStyle = TS.goldL; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-11, 22); g.lineTo(0, 0); g.lineTo(11, 22); g.stroke(); disc(g, TS.ash, 0, 20, 8, 5); disc(g, TS.v, -2, 18, 3, 2); g.beginPath(); g.moveTo(-14, 21); g.quadraticCurveTo(0, 34, 14, 21); g.closePath(); g.lineWidth = 2.4; g.strokeStyle = TS.ink; g.stroke(); g.fillStyle = TS.gold; g.fill(); }); }); dk(g, TS.ink, TS.goldL, 0, 0, 4, 4, 2); }); g.globalAlpha = 1;
} });
// 튕긴 뒤: 세상의 절반이 빛깔을 잃는다. 땅이 한쪽에서부터 잿빛으로 바래고 재가 되어 위로 벗겨져 날아간다. 각성은 남은 반쪽까지 바래고, 가운데에서 금빛 아침이 번져 빛깔이 돌아온다
function tsFlake(i) { return a2bake('tsFl' + i, 40, 40, function (q) { var C = [['#1c1424', '#5c4468', '#b8a0c8'], ['#241a14', '#6c5848', '#c8b49c'], ['#18101f', '#7c50a8', '#e0b8ff'], ['#201820', '#4c4450', '#a8a0b0']][i], P = [], j, a; for (j = 0; j < 7; j++) { a = j / 7 * PI * 2; P.push([20 + cos(a) * (8 + 9 * hs(j, i + 2)), 20 + sin(a) * (5 + 7 * hs(j, i + 5))]); } q.lineJoin = 'round'; q.strokeStyle = C[0]; q.lineWidth = 3; pts(q, P); q.stroke(); q.fillStyle = C[1]; q.fill(); q.fillStyle = C[2]; pts(q, [P[3], P[4], P[5], [21, 19]]); q.fill(); q.strokeStyle = C[0]; q.lineWidth = 1; q.beginPath(); q.moveTo(P[1][0], P[1][1]); q.lineTo(20, 20); q.lineTo(P[5][0], P[5][1]); q.stroke(); }); }
kind('a2ts_grey', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), u = G.io(el / 0.55), s = p.s, gr, x0 = S.x - 4, w = S.w + 8, mx = x, e1, i;
  g.save(); gr = g.createLinearGradient(x0, 0, x0 + w, 0);
  function stop(px, al, c) { gr.addColorStop(u01((px - x0) / w), 'rgba(' + c + ',' + al + ')'); }
  function lay(c, al) { gr = g.createLinearGradient(x0, 0, x0 + w, 0); if (s > 0) { e1 = mx + (S.w * 0.6) * u; stop(mx - 10, 0, c); stop(mx + 14, al, c); stop(max(mx + 15, e1 - 30), al, c); stop(max(mx + 16, e1), u < 1 ? 0 : al, c); } else { e1 = mx - (S.w * 0.6) * u; stop(min(mx - 16, e1), u < 1 ? 0 : al, c); stop(min(mx - 15, e1 + 30), al, c); stop(mx - 14, al, c); stop(mx + 10, 0, c); } g.fillStyle = gr; g.fillRect(x0, S.y - 4, w, S.h + 8); }
  g.globalAlpha = a; g.globalCompositeOperation = 'saturation'; lay('128,128,128', 1); g.globalCompositeOperation = 'source-over'; lay('22,14,30', 0.66); g.restore();
  g.save(); g.globalAlpha = a; for (i = 0; i < 12; i++) { var yy = S.y + S.h * (i + 0.5) / 12, zx = mx + s * (10 * sin(yy * 0.05) + 7 * sin(yy * 0.13 + 2)); G.glow(g, zx, yy, 20, TS.v, 0.35 + 0.4 * (1 - u01(el / 1.6)), 1.3); }
  for (i = 0; i < (V.lite ? 16 : 40); i++) { var fy = S.y + S.h * (i + hs(i, 2)) / 40, fz = 5 + 9 * hs(i, 4), im = tsFlake(i % 4), fq = 1 - u01((el - 0.2 - hs(i, 6)) / 3); if (!im) break; g.save(); g.globalAlpha = a * (0.35 + 0.65 * fq); g.translate(mx + s * (10 * sin(fy * 0.05) + 7 * sin(fy * 0.13 + 2) + Math.pow(hs(i, 7), 2.2) * 62 - 6), fy); g.scale(i % 2 ? 1 : -1, (i % 3 ? 1 : -1) * 0.7); g.drawImage(im, -fz, -fz, fz * 2, fz * 2); g.restore(); }
  for (i = 0; i < (V.lite ? 10 : 26); i++) { var cx2 = mx + s * (14 + hs(i, 11) * S.w * 0.5), cy2 = S.y + S.h * hs(i, 12), cz = 6 + 10 * hs(i, 13), im2 = tsFlake(i % 4), cu = u01((el - 0.3 - hs(i, 14) * 0.5) * 3); if (!im2 || !cu) continue; g.save(); g.globalAlpha = a * 0.5 * cu; g.translate(cx2, cy2); g.scale(i % 2 ? 1 : -1, (i % 3 ? 1 : -1) * 0.55); g.drawImage(im2, -cz, -cz, cz * 2, cz * 2); g.restore(); }      // 부서져 들뜬 땅 조각
  g.restore();      // 바래는 가장자리는 재로 부서진다
} });
kind('a2ts_dawn', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), u = G.out(el / (p.dur - 0.6)), a = min(1, el * 5) * (1 - u01((el - p.dur + 1.3) / 1.3)), t = G.t(V, time), i; g.save(); g.globalAlpha = a;
  var cl = 1 - 0.75 * u01((el - 0.5) / 0.9); G.glow(g, x, y, 40 + 190 * u, '#ffb040', 0.16 + 0.5 * cl * 0.8, 0.7); G.glow(g, x, y, 30 + 90 * u, '#ffe8a0', 0.45 * cl - 0.1, 0.6); for (i = 0; i < 9; i++) { var da = i / 9 * PI * 2 + t * 0.12, dl = 120 + 90 * u; G.streak(g, x + cos(da) * dl, y + 4 + sin(da) * dl * 0.6, x + cos(da) * 24, y + 4 + sin(da) * 15, 7, '#ffb850', 0.42); }
  GEM.forEach(function (C, j) { var b = j / 6 * PI * 2 + t * 0.5, r = 66; G.orb(g, x + cos(b) * r, y + 4 + sin(b) * r * 0.6, 3, C, 0.9); }); G.ring(g, x, y + 4, 66, '#ffd070', 0.6, { w: 1.2, sq: 0.6 }); G.embers(g, x, y + 20, 170, 90, t, 6, '#ffe8a0', V.lite ? 6 : 16, 0.9); g.restore();
} });
kind('a2ts_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 튕기는 순간 여섯 빛이 하늘로 뻗고, 바랜 쪽의 재가 소용돌이치며 화면 위로 날아오른다
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), s = p.s, n = V.lite ? 18 : 64, i, H = tsAt(V, { s: p.gs }, x, y), b = u01(el / 0.75), t = V.calmN ? el * 0.3 : el; g.save();
  if (b < 1) GEM.forEach(function (C, j) { var an = -PI / 2 + (j - 2.5) * 0.3, L = (S.h * 0.62) * G.out(b * 2.4); G.streak(g, H[0], H[1], H[0] + cos(an) * L, H[1] + sin(an) * L, 9 * (1 - b) + 1, C, (1 - b)); });
  g.imageSmoothingEnabled = true; for (i = 0; i < n; i++) { var T = hs(i, 2) * (p.dur - 1.9), q = (t - T) / (1.3 + 0.8 * hs(i, 4)); if (q <= 0 || q >= 1) continue; var side = p.both ? (i % 2 ? 1 : -1) : s, X0 = x + side * (8 + hs(i, 5) * S.w * 0.5), Y0 = y + 30 - hs(i, 6) * 110, px = X0 + sin(q * 5 + i) * 16 + side * q * q * 46, py = Y0 - (Y0 - S.y + 30) * Math.pow(q, 1.5), z = (5 + 8 * hs(i, 7)) * (1 - q * 0.4), im = tsFlake(i % 4); if (!im) continue;
    g.save(); g.globalAlpha *= min(1, q * 7) * (1 - q * q); g.translate(px, py); g.rotate(q * 6 * (i % 2 ? 1 : -1) + i); g.scale(1, 0.45 + 0.55 * Math.abs(sin(q * 8 + i))); g.drawImage(im, -z, -z, z * 2, z * 2); g.restore(); if (i % 5 === 0) G.glow(g, px, py, z * 1.3, TS.v, 0.5 * (1 - q)); }
  g.restore();
} });
// 끝내기: 재가 가라앉은 땅이 정확히 반으로 갈린다. 한쪽은 보랏빛 결정이 돋고 한쪽은 아무것도 없다. 각성은 빈 쪽에 황금빛 밭이 물결치고, 저울이 맞았다는 듯 가운데 금이 환히 빛난다
kind('a2ts_half', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var R = 94 * G.out(t / 0.4), d = p.s, lit = u01((t - 1) / 0.4), I = [], n = V.lite ? 12 : 26; al *= 1 - 0.5 * u01((t - (p.big ? 2.3 : 2)) / 0.7); g.save(); g.globalAlpha *= al; function half(sd, c0, c1) { [[c0, 1.05], [c1, 1]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); for (i = 0; i <= 26; i++) { var b = -PI / 2 + sd * PI * i / 26, r = R * m[1] * (1 + 0.03 * sin(b * 9)); g[i ? 'lineTo' : 'moveTo'](x + cos(b) * r + sd * 2, y + sin(b) * r * 0.6); } g.closePath(); g.fill(); }); } half(d, '#180c28', '#3c2858'); half(-d, '#3c2c20', p.big ? '#b88838' : '#787078'); for (i = 0; i < 20; i++) { var b2 = i * 2.4, r2 = R * 0.9 * Math.sqrt(hs(i, 3)); disc(g, (cos(b2) * d > 0) ? '#58407c' : p.big ? '#d8a850' : '#98909a', x + cos(b2) * r2, y + sin(b2) * r2 * 0.6, 7 + 6 * hs(i, 4), 2.4); } for (i = 0; i < n; i++) { var b3 = (hs(i, 5) - 0.5) * 2.7 + (d > 0 ? 0 : PI), r3 = 66 + 28 * hs(i, 6); I.push([x + cos(b3) * r3, y + sin(b3) * r3 * 0.58, 0, i]); } if (p.big) for (i = 0; i < n * 2.4; i++) { var b4 = (hs(i, 7) - 0.5) * 2.8 + (d > 0 ? PI : 0), r4 = 16 + 74 * Math.sqrt(hs(i, 8)); I.push([x + cos(b4) * r4, y + sin(b4) * r4 * 0.58, 1, i]); } I.sort(function (A, B) { return A[1] - B[1]; });
  I.forEach(function (o) { var k = o[3], T = o[2] ? 0.9 + 0.5 * hs(k, 9) : 0.15 + 0.6 * hs(k, 9), u = G.back((t - T) / 0.34); if (t < T) return; if (!o[2]) { var h = (17 + 30 * hs(k, 10)) * u * (o[1] < y ? 1.1 : 0.72), ln = (hs(k, 11) - 0.5) * 0.7, w = 4 + 3.4 * hs(k, 12), tx = o[0] + sin(ln) * h, ty = o[1] - cos(ln) * h; G.glow(g, o[0], o[1] - h * 0.5, h * 0.8, '#a858ff', 0.5 + 0.25 * sin(tm * 3 + k)); pk(g, '#1c0838', '#7838d0', [[o[0] - w, o[1]], [o[0] - w * 0.8 + sin(ln) * h * 0.72, o[1] - h * 0.7], [tx, ty], [o[0] + w * 0.8 + sin(ln) * h * 0.72, o[1] - h * 0.66], [o[0] + w, o[1]]], 2); poly(g, '#d8a8ff', [[o[0] - w, o[1]], [o[0] - w * 0.8 + sin(ln) * h * 0.72, o[1] - h * 0.7], [tx, ty], [o[0] - w * 0.1, o[1]]]); if (Math.pow(max(0, sin(tm * 2.6 + k * 1.7)), 10) > 0.3) G.flare(g, tx, ty + 3, 12, '#ffffff', 1, 0.3); return; } var h2 = (15 + 9 * hs(k, 10)) * u, sw = 5 * sin(tm * 2 + o[0] * 0.05) * u, C = [[o[0], o[1]], [o[0] + sw * 0.4, o[1] - h2 * 0.6], [o[0] + sw, o[1] - h2]]; bf(g, '#583808', C, 1.3); bf(g, '#e0b040', C, 0.7); disc(g, '#704808', o[0] + sw * 1.1, o[1] - h2 - 2, 2.7, 4.5); disc(g, k % 3 ? '#ffd050' : '#fff0a0', o[0] + sw * 1.1 - 0.3, o[1] - h2 - 2.4, 1.9, 3.5); });
  var M = []; for (i = 0; i <= 12; i++) M.push([x + 2.6 * (i % 2 ? 1 : -1) * (i > 0 && i < 12 ? 1 : 0), y - 56 * R / 94 + 112 * R / 94 * i / 12]); bf(g, '#0c0614', M, 3); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al * (0.4 + 0.6 * lit); bf(g, p.big ? '#ffb030' : '#a050ff', M, 2.4 + lit); bf(g, '#fff4d8', M, 0.9); if (p.big && lit > 0) { G.pillar(g, x, y + 4, 13 * lit, 130 * lit, '#ffd860', 0.55 * lit); } g.globalCompositeOperation = 'source-over'; g.globalAlpha = al; for (i = 0; i < (V.lite ? 6 : 22); i++) { var q = (tm * 0.3 + hs(i, 13)) % 1, px2 = x + (hs(i, 14) - 0.5) * 180; g.globalAlpha = al * sin(PI * q); if ((px2 - x) * d > 0 || !p.big) disc(g, '#b888e8', px2, y + 24 - 90 * q, 1.5); else star4(g, '#fff0a0', px2, y + 24 - 90 * q, 3.2); } g.restore(); g.globalAlpha = 1;
} });
two('tanosu', function (id, big, B) { reg(id, big, { motion: big ? '두 번 튕겨 저울을 맞추기' : '손가락을 튕겨 절반을 지우기',
  cast: function (c) { con(c); var e = B[B.length - 1]; c.dim(e + (big ? 0.9 : 0.15)).castPose(TS.v).sfx('charge'); c.tsP = [c.fx('ts_field', { x: c.o[0], y: c.o[1], s: c.s0, ts: B, dur: e + 1.7 }), c.fx('ts_hand', { x: c.o[0], y: c.o[1], s: c.s0, sz: big ? 0.8 : 0.74, ts: B, dur: e + 0.55 })]; K.G.buzz(c, [12, 70, 12, 70, 12, 70, 12]); },
  cancel: function (c) { c.tsCut = true; (c.tsP || []).forEach(function (p) { if (p) p.t = p.dur; }); },
  beat: function (c, i, L) { K.G.buzz(c, L ? [80, 40, 150] : 40); if (L) [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { if (!c.tsCut) c2.shake(0.2 - 0.06 * j); }); }); if (L) c.at(big ? 0.35 : 0.4, function (c2) { if (c.tsCut) return; c2.sfx('quakeHit').sfx(big ? 'holy' : 'dark').shake(0.3); (c.tsP = c.tsP || []).push(c2.fx('a2ts_half', { B: (big ? 1.5 : 1.1), x: c.o[0], y: c.o[1], s: c.s0, big: big, dur: big ? 5 : 4.4 })); K.G.buzz(c2, [70, 40, 20, 40, 20, 40, 20]); }); if (!i) c.fx('a2ts_grey', { x: c.o[0], y: c.o[1], s: c.s0, dur: big ? 2.8 : 2.2 }); if (L && big) { c.fx('a2ts_grey', { x: c.o[0], y: c.o[1], s: -c.s0, dur: 2 }); c.at(0.75, function (c2) { if (!c.tsCut) { c2.sfx('holy'); c2.fx('a2ts_dawn', { x: c.o[0], y: c.o[1], dur: 1.5 }); } }); } c.fx('a2ts_rise', { x: c.o[0], y: c.o[1], s: L && big ? -c.s0 : c.s0, gs: c.s0, both: L && big, dur: L ? 3.8 : 2.4 }); c.boom('tellTick').sfx('dark').shake(L ? 0.34 : 0.16).stop(big && L ? 0.09 : 0.06).flash(L ? W : TS.pale, L ? 0.1 : 0.07).light(c.o[0], c.o[1] - 1.6, 44, TS.v, 0.7, 0.4); c.wash(TS.v, 0.07, 0.8); c.hits(function (x, y, k) { c.burst(x, y - 0.5, [TS.pale], 2, { spd: 20, up: 30, life: 0.4, size: 1.8 }); }, 8); if (big && L) c.at(0.02, function () { if (c.tsCut) return; c.sfx('coinLand').fx('ts_scale', { x: c.o[0] + c.s0 * 2.4, y: c.o[1] + 0.6, dur: 0.95 }); }); } }); });

// ── 8.9.32 이 묶음이 함께 쓰는 세 조각 (붓은 K.G): 내리찍힌 순간 · 남는 자리 · 맞은 이들의 빛 ──
// q2a_thud { R 크기, c 빛깔, fin 끝내기(돌 조각이 많다), rock 돌 빛깔 }
kind('q2a_thud', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var R = p.R; G.hit(g, x, y - 4, R * 0.62, f, p.c, 3); G.ring(g, x, y + 5, 10 + R * 1.25 * G.out(f), '#ffffff', (1 - f) * (1 - f), { w: 3.4 * (1 - f) + 0.6 }); G.ring(g, x, y + 5, 6 + R * 0.8 * G.out(f), p.c, (1 - f) * 0.8, { w: 1.6 });
  if (!V.lite) { G.sparks(g, x, y - 4, f, 5, p.c, { n: p.fin ? 14 : 8, r: R * 0.9, up: 0.7, len: 8 }); G.debris(g, x, y + 4, f, 8, p.rock || '#8a7456', { n: p.fin ? 13 : 7, r: R, h: p.fin ? 36 : 22, s: 3.2 }); }
} });
// q2a_pit { R, c 금에서 새는 빛 (없으면 그냥 금), dust [그늘, 몸, 밝은 곳], big 먼지를 크게 }
kind('q2a_pit', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.2) / 1.2), hot = 1 - u01(el / 1.3), R = p.R, q = u01(el / (p.dur - 0.2)), i;
  y += 4; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.6, p.dark || '#100c08', 1, 0.6); G.soft(g, x, y, R * 1.7, p.dark || '#100c08', 1, 0.6); G.crack(g, x, y - 4, R * 1.05 * G.out(el * 6), 7, 0.95, p.c && hot > 0 ? p.c : null);
  if (p.c && hot > 0) { G.pool(g, x, y - 4, R, p.c, 0.55 * hot); G.embers(g, x, y, R * 1.6, 40, G.t(V, time) * 1.3, 4, p.c, V.lite ? 4 : 9, hot); }
  g.restore(); if (p.clean) return; G.dust(g, x, y - 2, q, 61, 0.88 * (1 - Math.pow(q, 2.4)), p.big !== 0, p.dust);
  if (!V.lite && p.big !== 0) for (i = 0; i < 3; i++) G.dust(g, x + cos(i * 2.1 + 0.5) * R * 0.9, y - 2 + sin(i * 2.1 + 0.5) * R * 0.5, u01(q * 1.1 - i * 0.04), 21 + i, 0.7 * (1 - Math.pow(q, 2.2)), false, p.dust);
} });
// q2a_pts { pts [[칸 x, 칸 y]…], c, r }: 맞은 이마다 섬광과 불티
kind('q2a_pts', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; p.pts.forEach(function (q, j) { var px = x + q[0] * 16, py = y + q[1] * 16 - 4; G.hit(g, px, py, p.r || 13, f, p.c, j + 2); if (!V.lite) G.sparks(g, px, py, f, j + 7, p.c, { n: 5, r: 18, up: 0.6, len: 6 }); if (p.dust) G.dust(g, px, py + 10, f, j + 3, 0.6 * (1 - f), false); });
} });
function q2pts(c, ox, oy) { var Q = []; c.hits(function (x, y) { Q.push([x - ox, y - oy]); }, 10); return Q; }
// ───────── 앤트맨 ─────────
var SA = { ink: '#1c1010', ant: '#3c2018', lit: '#9c5c44', red: '#d83c38', st: '#c8d0dc', dust: '#d8c8a0' };
// 개미 한 마리 (한 번 구워 둔다, 걸음 둘): 마디진 다리, 줄무늬 진 둥근 배, 반질거리는 머리와 집게턱. 오른쪽을 본다
function skAnt(k) { return a2bake('skAnt' + k, 200, 150, function (q) {
  q.translate(96, 75); q.scale(7.4, 7.4); q.lineCap = q.lineJoin = 'round';
  function ball(x, y, a, b, c) { var gr = q.createRadialGradient(x - a * 0.25, y - b * 0.45, 0.1, x, y, a * 1.05); gr.addColorStop(0, '#ffd8b0'); gr.addColorStop(0.16, c[0]); gr.addColorStop(0.55, c[1]); gr.addColorStop(1, c[2]); q.fillStyle = '#160806'; q.beginPath(); q.ellipse(x, y, a + 0.55, b + 0.55, 0, 0, PI * 2); q.fill(); q.fillStyle = gr; q.beginPath(); q.ellipse(x, y, a, b, 0, 0, PI * 2); q.fill(); }
  function limb(P, w) { [[w + 0.7, '#160806'], [w, '#8c3420'], [w * 0.36, '#f09870']].forEach(function (m) { q.lineWidth = m[0]; q.strokeStyle = m[1]; q.beginPath(); P.forEach(function (o, n) { q[n ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.stroke(); }); }
  [-1, 0, 1].forEach(function (l) { [-1, 1].forEach(function (z) { var sw = (k ? 1 : -1) * (l === 0 ? -1 : 1) * z * 1.1; limb([[l * 1.5, z * 1.2], [l * 3 + sw * 0.5, z * 4.6], [l * 4.6 + sw, z * 8]], 0.75); }); });
  limb([[6.4, -1], [8.6, -4.2], [11.4, -3.4]], 0.5); limb([[6.4, 1], [8.6, 4.2], [11.4, 3.4]], 0.5); limb([[7, -1.1], [9, -1.3], [9.2, -0.1]], 0.6); limb([[7, 1.1], [9, 1.3], [9.2, 0.1]], 0.6);
  ball(-6.4, 0, 5.4, 3.9, ['#f07848', '#a83820', '#3c100a']); q.strokeStyle = '#2c0c08a0'; q.lineWidth = 0.55; [-8.6, -6.4, -4.2].forEach(function (o) { q.beginPath(); q.ellipse(o, 0, 1.3, 3.5, 0, -1.3, 1.3); q.stroke(); }); q.fillStyle = '#ffffffb0'; q.beginPath(); q.ellipse(-7.6, -1.9, 1.9, 0.6, -0.15, 0, PI * 2); q.fill();
  ball(0, 0, 2.8, 2.2, ['#e07048', '#98301c', '#380e08']); ball(5, 0, 3.1, 2.8, ['#f88858', '#b04026', '#42120a']); [-1, 1].forEach(function (z) { q.fillStyle = '#0c0404'; q.beginPath(); q.ellipse(6.3, z * 1.7, 0.95, 0.75, 0, 0, PI * 2); q.fill(); q.fillStyle = '#ffffff'; q.fillRect(6.3, z * 1.7 - 0.4, 0.45, 0.4); });
}); }
function antk(g, s, ph) { var im = skAnt(sin(ph) > 0 ? 1 : 0); if (!im) return; g.imageSmoothingEnabled = true; g.drawImage(im, -13 * s, -10.1 * s, 27 * s, 20.2 * s); }
kind('sk_river', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 개미 강. 까만 등이 물결치며 흘러가 적을 떠멘다
  var el = f * p.dur, hd = X.ease(sg(el, 0.05, p.go)) * p.D, tl = X.ease(sg(el, p.go * 0.7, p.dur)) * p.D, i, n = p.n, t = V.calmN ? 0 : el * 60; if (K.G) for (i = 0; i < (V.lite ? 3 : 6); i++) { var dd = 10 + i * 16; if (dd < hd) K.G.puff(g, x + cos(p.a) * dd, y + 8 + sin(p.a) * dd, u01((el - dd / 300) / (p.dur - 0.1)), 9 + i, '#d8c8a0', 0.4, { n: 4, r: 14, s: 7, flat: 1 }); } if (K.G) { g.globalAlpha = 1; K.G.soft(g, x + cos(p.a) * (tl + hd) / 2, y + 8 + sin(p.a) * (tl + hd) / 2, 30 + (hd - tl) * 0.45, '#000000', 0.5 * min(1, (1 - f) * 4), 0.4); if (f < 0.6) K.G.lines(g, x + cos(p.a) * hd, y + 4 + sin(p.a) * hd, 8, 40, 9, 4, '#ffe8c0', 0.5 * (1 - f / 0.6), 0.7); } U.frame(g, x, y + 4, p.a, function () { g.globalAlpha = 0.5 * min(1, (1 - f) * 4); var A = [], B2 = []; for (i = 0; i <= 14; i++) { var v = tl + (hd - tl) * i / 14, w = 9 + 2.4 * sin(v * 0.2 - el * 9); A.push([v, -w]); B2.unshift([v, w]); } poly(g, SA.ink, A.concat(B2)); for (i = 0; i < n; i++) { var u = (i / n + el * 0.5) % 1, X1 = tl + (hd - tl) * u, Y1 = (hs(i, 3) - 0.5) * 20 + sin(X1 * 0.12 + i) * 2; g.globalAlpha = min(1, (1 - f) * 4); g.save(); g.translate(X1, Y1); antk(g, 0.85 + hs(i, 5) * 0.3, t + i); g.restore(); } g.save(); g.translate(hd, 0); antk(g, 2, t); g.save(); g.scale(cos(p.a) < 0 ? -1 : 1, 1); g.rotate(cos(p.a) < 0 ? p.a - PI : -p.a); lim(g, SA.ink, SA.red, [[0, -4], [0, -10]], 2); dk(g, SA.ink, SA.st, 0, -13, 2.8, 2.8, 1.5); disc(g, SA.red, 1, -13, 1); lim(g, SA.ink, SA.red, [[0, -9], [5, -14 - sin(el * 16) * 2]], 0.9); g.restore(); g.restore(); }); g.globalAlpha = 1;
} });
kind('sk_pour', { L: 1, draw: function (g, p, f, time, V, x, y) { var w = V.vu[p.uid], i; if (w) w.alpha = max(0.02, sg(f, 0.3, 0.9)); for (i = 0; i < 9; i++) { var b = i * 0.7, d = 26 * (1 - X.ease(f)); g.globalAlpha = 1 - f * 0.6; put(g, x + cos(b) * d, y + 5 + sin(b) * d * 0.5, 1, 1, b + PI, function () { antk(g, 0.8, f * 40 + i); }); } g.globalAlpha = 1; } });
// 8.9.33 갑자기 집채만 해진 발: 온몸은 그리지 않는다. 땅에 그림자가 먼저 커지고, 붉은 테의 은빛 밑창 둘이 화면 위에서 내려찍는다
function skSole(g, r, flip) {
  var gr = g.createLinearGradient(-r * 0.5, 0, r * 0.5, 0), i; gr.addColorStop(0, '#eef2f8'); gr.addColorStop(0.5, SA.st); gr.addColorStop(1, '#7c8698'); g.lineJoin = 'round';
  [[-r, r * 0.22, 0.5], [r * 0.4, r, 0.42]].forEach(function (q, k) { var w = r * q[2]; g.beginPath(); g.moveTo(-w, q[0] + w * 0.5); g.quadraticCurveTo(-w, q[0], 0, q[0] - (k ? 0 : r * 0.12)); g.quadraticCurveTo(w, q[0], w, q[0] + w * 0.5); g.lineTo(w * 0.92, q[1] - w * 0.3); g.quadraticCurveTo(w * 0.9, q[1], 0, q[1]); g.quadraticCurveTo(-w * 0.9, q[1], -w * 0.92, q[1] - w * 0.3); g.closePath(); g.lineWidth = r * 0.16; g.strokeStyle = SA.ink; g.stroke(); g.lineWidth = r * 0.09; g.strokeStyle = SA.red; g.stroke(); g.fillStyle = gr; g.fill();
    g.fillStyle = '#4c5464'; for (i = 0; i < (k ? 3 : 6); i++) { var ty = q[0] + (q[1] - q[0]) * (i + 0.7) / (k ? 3.6 : 6.8); g.fillRect(-w * 0.72, ty, w * 1.44, r * 0.055); } g.fillStyle = '#ffffff'; g.globalAlpha *= 0.6; g.fillRect(-w * 0.74 * flip - (flip > 0 ? 0 : w * 0.16), q[0] + w * 0.3, w * 0.16, (q[1] - q[0]) * 0.6); g.globalAlpha /= 0.6; });
}
kind('sk_sit', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, u = sg(el, 0, p.go), d = u * u * u, q = sg(el, p.go, p.go + 0.16), up = X.ease(sg(el, p.go + 0.3, p.dur)), a = min(1, f * 9) * (1 - up), R = 26 * p.sz * 1.5, top = V.cam.y - 40;
  G.soft(g, x, y + 6, 90 * (0.3 + 0.7 * u) * (1 - up), '#000000', 0.75 * u * (1 - up), 0.5);      // 커지는 그림자
  [-1, 1].forEach(function (s) { var sx = x + s * R * 0.62, sy = top + (y - 2 - top) * d - up * 60, z = (0.6 + 0.4 * u) * (1 - up * 0.5), sq = 1 - 0.12 * sin(PI * q); g.save(); g.globalAlpha = a; g.translate(sx, sy); g.rotate(s * 0.14); g.scale(z / sq, z * sq * 0.82); skSole(g, R, s); g.restore();
    if (!V.calmN && u < 1 && u > 0.3) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.35 * a; g.fillStyle = '#ffffff'; for (var i = 0; i < 4; i++) g.fillRect(sx - R * 0.4 + i * R * 0.27, sy - R * 1.2 - 30 - 16 * hs(i, s + 2), 1.2, 26); g.restore(); } });
} });
// 내려찍힌 자리: 눌린 밑창 자국 둘과, 놀라 사방으로 흩어지는 개미들, 천천히 걷히는 흙먼지
kind('sk_prints', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.1) / 1.1), q = u01(el / (p.dur - 0.2)), i, an, d, R = p.R;
  y += 5; g.save(); g.globalAlpha *= a; G.soft(g, x, y, R * 2.6, '#100c08', 1, 0.6);
  if (p.soles) [-1, 1].forEach(function (s) { g.save(); g.translate(x + s * R * 0.42, y - 2); g.rotate(s * 0.14); g.scale(0.62, 0.36); g.globalAlpha = a * 0.72; g.fillStyle = '#0c0806'; [[-R, R * 0.22, 0.5], [R * 0.4, R, 0.42]].forEach(function (o) { g.beginPath(); g.ellipse(0, (o[0] + o[1]) / 2, R * o[2], (o[1] - o[0]) / 2, 0, 0, PI * 2); g.fill(); }); g.restore(); });
  G.crack(g, x, y - 4, R * 1.1 * G.out(el * 6), 7, 0.9, null);
  for (i = 0; i < (V.lite ? 8 : 16); i++) { an = i / 16 * PI * 2 + hs(i, 3) * 0.3; d = R * 0.4 + (R * 1.9 + 30 * hs(i, 5)) * G.out(el / (1.1 + 0.6 * hs(i, 7))); g.save(); g.globalAlpha = a * min(1, el * 6); g.translate(x + cos(an) * d, y + sin(an) * d * 0.6); g.rotate(Math.atan2(sin(an) * 0.6, cos(an))); antk(g, 0.8 + 0.3 * hs(i, 9), V.calmN ? 0 : el * 40 + i); g.restore(); }
  g.restore(); G.puff(g, x, y + 2, q, 61, '#d8c8a0', 0.5, { n: 9, r: R * 2, s: 13, rise: 10, flat: 1 });
} });
// 아주 작은 세상의 빛: 벌집 꼴 칸이 붉은빛, 보랏빛, 하늘빛으로 깔려 오래 일렁인다 (한 번 구워 둔다)
function skHex() { return a2bake('skHex', 420, 420, function (q) { var C = ['#ff4a3c', '#ff8a5c', '#b060ff', '#48c8ff', '#ff5c9c'], i, j, k, m; q.globalCompositeOperation = 'lighter'; for (j = -8; j <= 8; j++) for (i = -8; i <= 8; i++) { var x = 210 + (i + (j & 1) * 0.5) * 40, y = 210 + j * 34.6, d = Math.hypot(x - 210, y - 210) / 205, z = hs(i + 20, j + 30), c = C[Math.floor(z * 5)]; if (d > 1 || z < 0.16) continue; var r = 20.6 * (1 - 0.18 * d), al = 1 - d * d * d; function hex(rr) { q.beginPath(); for (k = 0; k < 6; k++) { m = PI / 6 + k * PI / 3; q[k ? 'lineTo' : 'moveTo'](x + cos(m) * rr, y + sin(m) * rr); } q.closePath(); } q.fillStyle = c; q.globalAlpha = al * (z > 0.72 ? 0.62 : 0.2); hex(r - 1); q.fill(); q.strokeStyle = c; q.lineWidth = 4; q.globalAlpha = al * 0.3; hex(r); q.stroke(); q.lineWidth = 1.4; q.globalAlpha = al; hex(r); q.stroke(); if (z > 0.72) { q.strokeStyle = '#ffffff'; q.lineWidth = 0.8; hex(r); q.stroke(); } } }); }
kind('a2sk_cells', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = skHex(); if (!G || !im) return; var el = f * p.dur, a = (1 - u01((el - p.dur + 1.5) / 1.5)) * (1 - 0.72 * u01((el - 0.9) / 1)), hot = 1 - u01(el / 1), u = G.out(el / 0.6), t = V.calmN ? 0 : el, i, W0 = p.W * u, H0 = p.H * u; g.save(); g.globalAlpha *= a; g.translate(x, y + 5); g.rotate(p.a || 0);
  G.soft(g, 0, 0, W0 * 1.25, '#14060c', 1, H0 / W0 * 1.1); G.soft(g, 0, 0, W0 * 1.05, '#14060c', 1, H0 / W0); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; var A = g.globalAlpha; g.globalAlpha = A * (0.9 + 0.1 * sin(t * 5)); g.drawImage(im, -W0, -H0, W0 * 2, H0 * 2); g.globalAlpha = A * (0.35 + 0.65 * hot); g.drawImage(im, -W0, -H0, W0 * 2, H0 * 2); g.globalAlpha = A * (0.25 + 0.5 * hot) * (0.6 + 0.4 * sin(t * 3)); g.drawImage(im, -W0 * 0.62, -H0 * 0.62, W0 * 1.24, H0 * 1.24); g.restore();
  g.save(); g.globalAlpha *= a; for (i = 0; i < (V.lite ? 5 : 13); i++) { var q = (t * 0.32 + hs(i, 3)) % 1, d = (hs(i, 5) - 0.5) * 1.5 * W0, e = (hs(i, 6) - 0.5) * 1.3 * H0, px = x + cos(p.a || 0) * d - sin(p.a || 0) * e, py = y + 5 + sin(p.a || 0) * d + cos(p.a || 0) * e - q * 54, r = (7 + 6 * hs(i, 7)) * (1 - q); G.ring(g, px, py, r, i % 3 ? '#ff5a4c' : '#58c8ff', sin(PI * q) * 0.9, { w: 1.1, sq: 1 }); } g.restore();      // 떠오르며 점점 작아지는 방울
} });
// 끝내기 (기본): 떼를 따라온 개미 셋이 붉은 빛을 맞고 집채만 해져 화면 끝까지 짓밟고 지나간다
kind('a2sk_giant', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, t = V.calmN ? 0 : el, i;
  U.frame(g, x, y + 2, p.a, function () { [[-4, -34, 1.9, 0.16], [-24, 35, 1.9, 0.1], [14, 0, 2.5, 0]].forEach(function (o, j) { var tt = el - o[3]; if (tt < 0) return; var gr = G.back(tt / 0.26), run = Math.pow(max(0, tt - 0.16), 1.7) * 250, X0 = o[0] + run, sh = o[2] * (0.25 + 0.75 * gr), al = 1 - u01((el - p.dur + 0.2) / 0.2), bob = sin(t * 26 + j) * 1.6;
    g.save(); g.globalAlpha *= al; G.soft(g, X0, o[1] + 6, sh * 13, '#000000', 0.6, 0.6); for (i = 2; i >= 1; i--) if (run > 20 && !V.lite) { g.save(); g.globalAlpha *= 0.16; g.translate(X0 - i * 20, o[1]); antk(g, sh, t * 34 + j); g.restore(); } g.translate(X0, o[1] + bob); g.rotate(sin(t * 20 + j) * 0.04); antk(g, sh, t * 34 + j * 2); g.restore();
    if (tt < 0.34) { var h = tt / 0.34; G.ring(g, X0, o[1], sh * 15 * (0.4 + h), SA.red, 1 - h, { w: 3 * (1 - h) + 0.8, sq: 1 }); G.ring(g, X0, o[1], sh * 11 * (1.5 - h), '#58c8ff', (1 - h) * 0.8, { w: 1.4, sq: 1 }); }
    if (run > 6) { G.lines(g, X0 + sh * 11, o[1], 6, sh * 8, 8, j + 2, '#ffe0c0', 0.35 * al, 1); } }); });
} });
kind('a2sk_steps', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 큰 발이 콕콕 찍고 간 구멍이 두 줄로 남는다
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1.4) / 1.4); g.save(); g.globalAlpha *= a; U.frame(g, x, y + 4, p.a, function () { for (var i = 0; i < 18; i++) { var d = 10 + i * 9.5, s = i % 2 ? 1 : -1, T = Math.pow(d / 250, 0.6) + 0.1, hot = 1 - u01((el - T) / 1.3), h = u01((el - T) * 8) * hot, e = s * (26 + 10 * hs(i, 4)); if (h <= 0) continue; g.fillStyle = '#0c0606'; ell(g, d, e, 6.4 * h, 4.4 * h); g.globalAlpha = a * 0.85; g.fill(); g.globalAlpha = a; if (hot > 0) { G.glow(g, d, e, 11, SA.red, hot * 0.8); G.debris(g, d, e, u01((el - T) * 2), i, '#7a5c40', { n: 4, r: 14, h: 15, s: 2.2 }); } } }); g.restore();
} });
kind('a2sk_nest', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 남는 자리: 개미집 흙무더기가 솟고, 꼬마 개미들이 부스러기를 이고 줄지어 오간다
  var G = K.G; if (!G) return; var el = f * p.dur, a = u01(el / 0.2) * (1 - u01((el - p.dur + 1.2) / 1.2)), t = V.calmN ? 0.5 : el, i, j, H = [[-70, -16, 1], [72, 4, 1.15], [-44, 38, 0.85], [38, 42, 1], [30, -32, 0.8]]; y += 8; g.save(); g.globalAlpha = a; for (i = 0; i < H.length; i++) { var A = H[i], B = H[(i + 1) % H.length], mx = (A[0] + B[0]) * 0.62, my = (A[1] + B[1]) * 0.62, P = []; for (j = 0; j <= 14; j++) { var v = j / 14, q = 1 - v; P.push([x + q * q * A[0] + 2 * q * v * mx + v * v * B[0], y + q * q * A[1] + 2 * q * v * my + v * v * B[1] + 1.4 * sin(j * 2)]); } bf(g, '#2c1a0e', P, 1.5); g.globalAlpha = a * 0.6; bf(g, '#a8845c', P, 0.6); g.globalAlpha = a; for (j = 0; j < (V.lite ? 2 : 5); j++) { var u = (t * 0.16 + j / 5 + i * 0.07) % 1, k = u * 14, n = Math.floor(k), w = k - n, o = P[n], o2 = P[Math.min(14, n + 1)], ax = o[0] + (o2[0] - o[0]) * w, ay = o[1] + (o2[1] - o[1]) * w, d = o2[0] < o[0] ? -1 : 1; [-2, 0, 2].forEach(function (z) { bf(g, '#300a08', [[ax + z * 0.8, ay - 1], [ax + z + sin(t * 30 + z + j) * 1, ay + 1.8]], 0.5); }); disc(g, '#300a08', ax - d * 3, ay - 1.6, 2.8, 2.2); disc(g, '#300a08', ax + d * 2.6, ay - 1.8, 2, 1.8); disc(g, '#d84028', ax - d * 3, ay - 1.8, 2, 1.5); disc(g, '#e85c38', ax, ay - 1.6, 1.2, 1); disc(g, '#d84028', ax + d * 2.6, ay - 2, 1.3, 1.1); if (j % 2) pk(g, '#4c3410', '#ffe090', [[ax - 2, ay - 4], [ax + 0.4, ay - 6.6], [ax + 2.6, ay - 4]], 1); } }
  H.forEach(function (o, i) { var k = G.back(u01((el - i * 0.07) / 0.25)), px = x + o[0], py = y + o[1], w = 15 * o[2] * k, h = 13 * o[2] * k; if (k <= 0) return; G.shadow(g, px, py + 2, w * 1.3, 0.4); pk(g, '#24140a', '#8c6038', [[px - w, py + 2], [px - w * 0.5, py - h * 0.7], [px - w * 0.2, py - h], [px + w * 0.25, py - h * 0.95], [px + w * 0.55, py - h * 0.6], [px + w, py + 2], [px, py + 5]], 2.4); poly(g, '#c08c58', [[px - w * 0.8, py + 1], [px - w * 0.45, py - h * 0.62], [px - w * 0.18, py - h * 0.9], [px - w * 0.05, py - h * 0.3], [px - w * 0.3, py + 2]]); disc(g, '#180c06', px + w * 0.02, py - h * 0.9, w * 0.26, w * 0.14); for (var j = 0; j < 7; j++) disc(g, j % 2 ? '#5c3c20' : '#d8a870', px + (hs(i, j) - 0.5) * w * 1.3, py - h * 0.5 * hs(j, i) + 1, 0.9); }); g.restore();
} });
two('skat', function (id, big, B) { reg(id, big, { motion: big ? '개미가 모은 자리에 커져서 주저앉기' : '작아져서 개미 떼와 휩쓸기',
  cast: function (c) { con(c); var D = 6 * 16; c.dim(B[B.length - 1] + (big ? 0.7 : 0.15)).castPose(SA.red).sfx('step'); K.G.buzz(c, [10, 40, 10, 40, 10, 40, 10]); c.ring(c.o[0], c.o[1] + 0.2, 34, '#ffe8c0', { dur: 0.3, w: 2, inv: 1 }).ring(c.o[0], c.o[1] + 0.2, 20, SA.red, { dur: 0.22, w: 1, inv: 1, d: 0.08 }).light(c.o[0], c.o[1], 30, '#ffe8c0', 0.6, 0.25); [0.12, 0.2, 0.28, 0.36].forEach(function (t) { c.at(t, function () { c.sfx('step'); }); }); c.fx('sk_river', { x: c.o[0], y: c.o[1], a: c.a0, D: D, n: c.lite ? 14 : 34, go: B[0], dur: B[0] + (big ? 0.75 : 0.6) }); if (big) c.at(B[0] + 0.1, function () { c.sfx('fallWhistle').fx('sk_sit', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, sz: 0.92, go: B[1] - B[0] - 0.1, dur: B[1] - B[0] + 0.6 }); }); },
  beat: function (c, i, L) { if (big && L) { var X1 = c.o[0] + cos(c.a0) * 3, Y1 = c.o[1] + sin(c.a0) * 3; c.boom('quakeHit').shake(0.45).stop(0.09).light(X1, Y1, 42, SA.dust, 0.5, 0.3).fx('shock', { x: X1, y: Y1 + 0.3, r0: 10, r: 62, w: 5, c: SA.dust, dust: SA.dust, dur: 0.5 }); c.fx('q2a_thud', { x: X1, y: Y1, R: 56, c: '#fff0c0', fin: 1, dur: 0.6 }); c.fx('sk_prints', { x: X1, y: Y1, R: 34, soles: 1, dur: 2.6 }); c.flash(W, 0.1).wash(SA.dust, 0.07, 0.5); [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.24 - 0.06 * j); }); }); } else c.boom('kick').shake(0.22).stop(0.04); var Q = q2pts(c, c.o[0], c.o[1]); if (Q.length) c.fx('q2a_pts', { x: c.o[0], y: c.o[1], pts: Q, c: big && L ? '#fff0c0' : SA.red, dur: 0.45 }); K.G.buzz(c, L ? [80, 40, 150] : 30); if (L) c.fx('a2sk_cells', big ? { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, W: 92, H: 56, dur: 4.4 } : { x: c.o[0] + cos(c.a0) * 3.2, y: c.o[1] + sin(c.a0) * 3.2, W: Math.abs(sin(c.a0)) > 0.7 ? 74 : 108, H: Math.abs(sin(c.a0)) > 0.7 ? 84 : 44, dur: 4.2 }); if (L) c.at(big ? 1.5 : 1.0, function (c2) { c2.fx('a2sk_nest', { x: c.o[0] + cos(c.a0) * 3, y: c.o[1] + sin(c.a0) * 3, dur: 3.9 }); }); if (L && big) c.at(0.55, function (c2) { c2.sfx('cav_stomp').shake(0.2); c2.fx('a2sk_giant', { x: c.o[0] + cos(c.a0) * 0.6, y: c.o[1] + sin(c.a0) * 0.6, a: c.a0, dur: 1.35 }); c2.fx('a2sk_steps', { x: c.o[0], y: c.o[1], a: c.a0, dur: 3.9 }); K.G.buzz(c2, 30); }); if (L && !big) { c.fx('a2sk_steps', { x: c.o[0], y: c.o[1], a: c.a0, dur: 3.8 }); c.at(0.08, function (c2) { c2.sfx('cav_stomp').wash(SA.red, 0.07, 0.3); c2.fx('a2sk_giant', { x: c.o[0] + cos(c.a0) * 1.2, y: c.o[1] + sin(c.a0) * 1.2, a: c.a0, dur: 1.25 }); }); [0.3, 0.5, 0.7, 0.9].forEach(function (t) { c.at(t, function (c2) { c2.boom('cav_stomp').shake(0.26 - t * 0.12); K.G.buzz(c2, 22); }); }); c.flash(W, 0.08); } c.hits(function (x, y) { bits(c, x, y, [SA.dust, SA.ant, SA.lit], 4, { spd: 70, up: 80, grav: 190, life: 0.5, size: 2.3 }); }, 6); } }); });

// ───────── 캐시 ─────────
var CS = { ink: '#281440', v: '#a858e0', lit: '#e8c0ff', w: '#fff8ff', dust: '#d8c8a0', sole: '#5c3c80' };
function shoe(g, r) { g.beginPath(); g.moveTo(-r * 0.36, r * 0.9); g.bezierCurveTo(-r * 0.62, r * 0.1, -r * 0.6, -r, 0, -r); g.bezierCurveTo(r * 0.62, -r, r * 0.52, r * 0.1, r * 0.36, r * 0.9); g.bezierCurveTo(r * 0.2, r * 1.14, -r * 0.2, r * 1.14, -r * 0.36, r * 0.9); g.closePath(); }
function csSide(g) { var lw = 1.5, gr = g.createLinearGradient(-9, 0, 8, 0), i; gr.addColorStop(0, '#d8a0ff'); gr.addColorStop(0.45, CS.v); gr.addColorStop(1, '#5c2c88');      // 8.9.34 다시 그린 운동화: 둥근 바짓단, 흰 가죽의 명암, 끈과 구멍, 고무 앞코, 줄무늬 밑창
      g.lineJoin = 'round'; pts(g, [[-9, -9], [-8, -82], [6, -82], [8, -14]]); g.lineWidth = lw; g.strokeStyle = CS.ink; g.stroke(); g.fillStyle = gr; g.fill(); bf(g, '#3c1c5c', [[-8.4, -13], [7.6, -16]], 1.1); bf(g, '#e8c0ff', [[-6, -80], [-6.6, -16]], 0.7);
      g.beginPath(); g.moveTo(-12, -2); g.lineTo(-12, -14); g.quadraticCurveTo(-4, -10, 3, -16); g.quadraticCurveTo(10, -9, 18, -8); g.quadraticCurveTo(24, -6, 23, -2); g.closePath(); g.lineWidth = lw; g.strokeStyle = CS.ink; g.stroke(); gr = g.createLinearGradient(0, -16, 0, -2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#f4ecff'); gr.addColorStop(1, '#c8b4e0'); g.fillStyle = gr; g.fill();
      poly(g, CS.lit, [[-11, -12], [-4, -9], [-4, -3], [-11, -3]]); g.beginPath(); g.moveTo(14, -8.6); g.quadraticCurveTo(21, -7.4, 22.6, -3); g.lineTo(13, -3); g.closePath(); g.fillStyle = '#e0d4f0'; g.fill(); g.strokeStyle = CS.ink; g.lineWidth = 0.8; g.stroke();
      g.strokeStyle = CS.v; g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(3 + i * 4, -13 + i * 2); g.lineTo(6 + i * 4, -8 + i); } g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.7; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(1.6 + i * 3.6, -14 + i * 2.2); g.lineTo(4.4 + i * 3.6, -15 + i * 2.2); } g.stroke();
      pk(g, CS.ink, CS.sole, [[-13, -3], [24, -3], [23, 1], [-12, 1]], 0.9); bf(g, '#8c6cb8', [[-12, -2.2], [23, -2.2]], 0.5); g.fillStyle = CS.ink; for (i = 0; i < 7; i++) g.fillRect(-10 + i * 5, -0.6, 1, 1.6); }
kind('cs_step', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅에 찍힌 운동화 자국. 갈수록 커진다
  var o = X.ease(sg(f, 0, 0.12)), a = 1 - sg(f, 0.6, 1), r = p.r, G = K.G, h = u01(f * p.dur / 0.45); if (G) { g.globalAlpha = 1; G.soft(g, x, y + 4, r * 2.2, '#140a1c', 0.9 * a, 0.6); if (h < 1) { G.ring(g, x, y + 4, r * (0.5 + 1.3 * G.out(h)), CS.lit, (1 - h) * (1 - h), { w: 2.6 * (1 - h) + 0.5 }); G.glow(g, x, y, r * 1.6 * (1 - h), CS.v, 0.7 * (1 - h)); if (!V.lite && r > 14) G.debris(g, x, y + 4, h, 5, '#8a7456', { n: 6, r: r * 1.2, h: r * 0.7, s: 2.6 }); } } put(g, x, y + 4, 0.92, 0.92, p.a + PI / 2, function () { g.globalAlpha = a * 0.8 * o; shoe(g, r); g.fillStyle = CS.ink; g.fill(); g.globalAlpha = a * o; g.lineWidth = 1.6 + r * 0.05; g.strokeStyle = CS.v; g.stroke(); g.fillStyle = CS.lit; for (var i = 0; i < 5; i++) { g.globalAlpha = a * 0.8 * o; g.fillRect(-r * 0.34, -r * 0.74 + i * r * 0.34, r * 0.68, r * 0.13); } }); g.globalAlpha = 1;
} });
kind('cs_shoe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려밟는 큰 운동화 (옆모습)
  var u = sg(f, 0, 0.42), h = (1 - u * u) * p.r * 1.3 + X.ease(sg(f, 0.66, 1)) * p.r * 0.9, a = min(1, f * 9) * (1 - sg(f, 0.72, 1)), r = p.r / 16; put(g, x, y + 7 - h, p.s * r, r, (1 - u) * -0.3, function () { g.globalAlpha = a; var lw = 2.6 / r + 0.8, gr = g.createLinearGradient(-9, 0, 8, 0), i; gr.addColorStop(0, '#d8a0ff'); gr.addColorStop(0.45, CS.v); gr.addColorStop(1, '#5c2c88');      // 8.9.34 다시 그린 운동화: 둥근 바짓단, 흰 가죽의 명암, 끈과 구멍, 고무 앞코, 줄무늬 밑창
      g.lineJoin = 'round'; pts(g, [[-9, -9], [-8, -34], [6, -34], [8, -14]]); g.lineWidth = lw; g.strokeStyle = CS.ink; g.stroke(); g.fillStyle = gr; g.fill(); bf(g, '#3c1c5c', [[-8.4, -13], [7.6, -16]], 1.1); bf(g, '#e8c0ff', [[-6, -32], [-6.6, -16]], 0.7);
      g.beginPath(); g.moveTo(-12, -2); g.lineTo(-12, -14); g.quadraticCurveTo(-4, -10, 3, -16); g.quadraticCurveTo(10, -9, 18, -8); g.quadraticCurveTo(24, -6, 23, -2); g.closePath(); g.lineWidth = lw; g.strokeStyle = CS.ink; g.stroke(); gr = g.createLinearGradient(0, -16, 0, -2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.6, '#f4ecff'); gr.addColorStop(1, '#c8b4e0'); g.fillStyle = gr; g.fill();
      poly(g, CS.lit, [[-11, -12], [-4, -9], [-4, -3], [-11, -3]]); g.beginPath(); g.moveTo(14, -8.6); g.quadraticCurveTo(21, -7.4, 22.6, -3); g.lineTo(13, -3); g.closePath(); g.fillStyle = '#e0d4f0'; g.fill(); g.strokeStyle = CS.ink; g.lineWidth = 0.8; g.stroke();
      g.strokeStyle = CS.v; g.lineWidth = 1.5; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(3 + i * 4, -13 + i * 2); g.lineTo(6 + i * 4, -8 + i); } g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.7; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(1.6 + i * 3.6, -14 + i * 2.2); g.lineTo(4.4 + i * 3.6, -15 + i * 2.2); } g.stroke();
      pk(g, CS.ink, CS.sole, [[-13, -3], [24, -3], [23, 1], [-12, 1]], 1.8 / r + 0.4); bf(g, '#8c6cb8', [[-12, -2.2], [23, -2.2]], 0.5); g.fillStyle = CS.ink; for (i = 0; i < 7; i++) g.fillRect(-10 + i * 5, -0.6, 1, 1.6); if (K.G && u < 1) K.G.glow(g, 6, -2, 16, CS.lit, 0.5); }); g.globalAlpha = 1;
} });
// 집채만 한 밑창 자국 (한 번 구워 둔다): 물결무늬가 땅을 눌러 놓고, 눌린 골마다 보랏빛이 고인다
function csSole() { return a2bake('csSole', 240, 420, function (q) { q.translate(120, 206); q.lineJoin = 'round'; shoe(q, 178); q.lineWidth = 16; q.strokeStyle = '#120820'; q.stroke(); q.fillStyle = '#1c0c30'; q.fill(); q.lineWidth = 7; q.strokeStyle = '#b060f0'; q.stroke(); q.lineWidth = 2.4; q.strokeStyle = '#f8e8ff'; q.stroke(); q.save(); q.clip(); var i, j; for (j = -7; j < 8; j++) { if (j === 2) continue; [[17, '#3c1c60'], [11, '#8038c0'], [3.4, '#e8c0ff']].forEach(function (m) { q.strokeStyle = m[1]; q.lineWidth = m[0]; q.beginPath(); for (i = -9; i <= 9; i++) q[i > -9 ? 'lineTo' : 'moveTo'](i * 20, j * 26 + (i % 2 ? 9 : -9)); q.stroke(); }); } q.restore(); [[62, -96], [44, 142]].forEach(function (o) { q.lineWidth = 3; q.strokeStyle = '#f8e8ff'; q.beginPath(); q.ellipse(0, o[1], o[0] * 0.5, o[0] * 0.42, 0, 0, PI * 2); q.fillStyle = '#2c1448'; q.fill(); q.stroke(); }); }); }
kind('a2cs_print', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = csSole(); if (!G || !im) return; var el = f * p.dur - p.hit, a, hot, t = G.t(V, time), i, vert = Math.abs(sin(p.a)) > 0.7; y += 6; if (el < 0) { var u = u01(1 + el / p.hit); G.soft(g, x, y, 120 * (0.3 + 0.7 * u), '#0a0414', 0.9 * u, 0.55); G.soft(g, x, y, 80 * (0.3 + 0.7 * u), '#0a0414', 0.8 * u, 0.55); return; } a = 1 - u01((el - p.dur + p.hit + 1.5) / 1.5); hot = 1 - u01(el / 1.1); g.save(); g.globalAlpha *= a; G.soft(g, x, y, 170, '#0e0618', 1, 0.58); G.soft(g, x, y, 130, '#0e0618', 1, 0.58); G.glow(g, x, y, 110, CS.v, 0.3 + 0.5 * hot, 0.55);
  g.save(); g.translate(x, y); g.scale(1, vert ? 0.72 : 0.62); g.rotate(p.a + PI / 2); g.imageSmoothingEnabled = true; var z = 0.4, zw = 0.56; var mud = a2bake('csMud', im.width, im.height, function (q) { q.drawImage(im, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#22160ce8'; q.fillRect(0, 0, im.width, im.height); q.globalAlpha = 0.16; q.globalCompositeOperation = 'source-atop'; q.drawImage(im, 0, 5); }), A1 = g.globalAlpha, W3 = 240 * zw, H3 = 420 * z; g.globalAlpha = A1 * 0.5; g.drawImage(mud, -120 * zw - 3, -206 * z - 3, W3 + 6, H3 + 6); g.globalAlpha = A1; g.drawImage(mud, -120 * zw, -206 * z, W3, H3); if (hot > 0) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = A1 * 0.55 * hot * hot; g.drawImage(im, -120 * zw, -206 * z, W3, H3); } g.restore(); for (i = 0; i < 26; i++) { var mb = i * 2.4, mx2 = x + cos(mb) * (104 + 12 * hs(i, 21)) * (vert ? 0.7 : 1), my2 = y + sin(mb) * (46 + 7 * hs(i, 22)) * (vert ? 1.5 : 1), mz = 3 + 4 * hs(i, 23); pk(g, '#1c1008', i % 2 ? '#7c5838' : '#a07c50', [[mx2 - mz, my2 + mz * 0.4], [mx2 - mz * 0.5, my2 - mz * 0.7], [mx2 + mz * 0.6, my2 - mz * 0.6], [mx2 + mz, my2 + mz * 0.5]], 1.5); }
  G.crack(g, x, y - 4, 112 * G.out(el * 5), 5, 0.9, hot > 0.1 ? CS.v : null); for (i = 0; i < (V.lite ? 5 : 14); i++) { var q = (t * 0.36 + hs(i, 3)) % 1, px = x + (hs(i, 5) - 0.5) * 190, py = y + (hs(i, 6) - 0.5) * 80 - q * 90; G.ring(g, px, py, (3 + 11 * q) * (0.6 + 0.6 * hs(i, 7)), i % 3 ? CS.v : CS.lit, sin(PI * q), { w: 1.3, sq: 1 }); } g.restore();      // 떠오르며 점점 커지는 방울
} });
// 끝내기: 화면 위에서 집채만 해진 운동화가 쿵 내려온다. 땅이 들썩이고 보랏빛 충격이 벽처럼 둘러 솟는다
kind('a2cs_giant', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), dn = u01(el / p.hit), k = dn * dn * dn, af = el - p.hit, up = X.ease(sg(af, 0.35, 0.8)), z = 3.6, by = S.y - 40 + (y + 12 - S.y + 40) * k - up * (y - S.y + 90), i; if (up < 1) { var im = a2bake('csGiant', 330, 620, function (q) { q.translate(118, 606); q.scale(7.4, 7.4); csSide(q); }); if (im) { g.save(); if (af < 0) { g.globalCompositeOperation = 'source-over'; } g.translate(x - p.s * 20, by); g.scale(p.s * z / 7.4, z / 7.4 * (1 - 0.07 * sin(PI * u01(af / 0.25)))); g.globalAlpha *= 1 - sg(up, 0.5, 1); g.imageSmoothingEnabled = true; g.drawImage(im, -118, -606); g.restore(); } if (dn < 1 && dn > 0.2) for (i = 0; i < 5; i++) G.streak(g, x - 44 + i * 22, by - 190 - 30 * hs(i, 3), x - 44 + i * 22, by - 120, 2, CS.lit, 0.5 * dn); }
  if (af >= 0 && af < 0.9) { var b = af / 0.9, m = V.lite ? 36 : 90, R = 30 + 170 * G.out(b), h = 40 * sin(PI * min(1, b * 1.1 + 0.08)), A0 = g.globalAlpha; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < m; i++) { var b0a = i / m * PI * 2, b1 = (i + 1) / m * PI * 2, hh = h * (0.75 + 0.25 * sin(b0a * 7 + 1)); g.fillStyle = CS.v; g.globalAlpha = A0 * (1 - b) * (0.24 + 0.16 * sin(b0a * 5 + b * 9)); pts(g, [[x + cos(b0a) * R, y + 6 + sin(b0a) * R * 0.6], [x + cos(b1) * R, y + 6 + sin(b1) * R * 0.6], [x + cos(b1) * R * 1.06, y + 6 + sin(b1) * R * 0.6 - hh], [x + cos(b0a) * R * 1.06, y + 6 + sin(b0a) * R * 0.6 - hh]]); g.fill(); } g.restore(); G.ring(g, x, y + 6, R, CS.lit, 1 - b, { w: 4 * (1 - b) + 1, sq: 0.6 }); G.debris(g, x, y + 4, b, 4, '#8a7456', { n: V.lite ? 7 : 16, r: 130, h: 70, s: 5 }); if (b < 0.3) G.glow(g, x, y, 90, W, (1 - b / 0.3) * 0.5); }
} });
function csBug() { return a2bake('csBug', 130, 110, function (q) {      // 커다란 무당벌레 (옆, 오른쪽을 본다. 원점 62, 98)
  q.translate(62, 98); q.lineJoin = q.lineCap = 'round'; q.strokeStyle = '#140a10'; q.lineWidth = 5; [-24, -4, 18].forEach(function (x) { q.beginPath(); q.moveTo(x, -18); q.lineTo(x - 5, -4); q.lineTo(x + 4, 0); q.stroke(); }); q.fillStyle = '#201420'; q.beginPath(); q.arc(38, -28, 20, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(46, -44); q.quadraticCurveTo(50, -62, 62, -62); q.moveTo(36, -46); q.quadraticCurveTo(36, -66, 46, -72); q.stroke(); q.fillStyle = '#ffffff'; q.beginPath(); q.arc(46, -31, 7, 0, PI * 2); q.fill(); q.fillStyle = '#140a10'; q.beginPath(); q.arc(48, -30, 4, 0, PI * 2); q.fill(); q.beginPath(); q.moveTo(-48, -14); q.bezierCurveTo(-54, -80, 32, -84, 30, -14); q.closePath(); q.fillStyle = '#e82c30'; q.fill(); q.lineWidth = 6; q.stroke(); q.fillStyle = '#ff8078'; q.beginPath(); q.ellipse(-20, -52, 14, 7, -0.5, 0, PI * 2); q.fill(); q.fillStyle = '#140a10'; [[-30, -28, 8], [-10, -38, 9], [12, -26, 8], [6, -54, 6]].forEach(function (o) { q.beginPath(); q.arc(o[0], o[1], o[2], 0, PI * 2); q.fill(); }); }); }
// 끝내기: 몸이 커졌다 작아졌다 하는 통에 둘레가 온통 집채만 한 풀밭이 된다. 네 잎 클로버와 민들레가 쑥쑥 자라고 무당벌레가 기어 나온다. 각성은 민들레 씨가 한꺼번에 날아오르고 벌레가 줄지어 행진한다
kind('a2cs_meadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = 1 - G.io((t - p.dur + 1.2) / 1.2), i, j; y += 8; var I = Q.b.ring(x, y, V.lite ? 10 : 18, 86, 52, 0.17).map(function (o) { return [o[0], o[1], o[2], 0]; }), nb = p.big ? 7 : 3; for (i = 0; i < nb; i++) { var b = i / nb * PI * 2 + tm * 0.28; I.push([x + cos(b) * 67, y + sin(b) * 41, i, 1, -sin(b) < 0 ? -1 : 1]); } I.sort(function (A, B) { return A[1] - B[1]; }); al *= 1 - 0.42 * u01((t - 2.7) / 0.8); g.save(); g.globalAlpha *= al; I.forEach(function (o) { var k = o[2], z = o[1] < y ? 1 : 0.72, T, u, sw = 2.6 * sin(tm * 1.8 + k); if (o[3]) { T = 0.8 + k * 0.1; u = G.back((t - T) / 0.34); if (t < T) return; G.shadow(g, o[0], o[1] + 1, 13, 0.5); Q.b.stamp(g, csBug(), o[0], o[1] + 1 - Math.abs(sin(tm * 7 + k)) * 1.3, 62, 98, 0, 0.24 * o[4] * u, 0.24 * u); return; } T = 0.05 + k * 0.045; u = G.back((t - T) / 0.42); if (t < T) return; G.shadow(g, o[0], o[1] + 2, 11, 0.4); if (k % 3 === 0) { var h = 62 * z * u, S = [[o[0], o[1]], [o[0] + sw * 0.5, o[1] - h * 0.5], [o[0] + sw, o[1] - h]], go = p.big ? u01((t - 1.7) / 0.3) : 0; bf(g, '#143814', S, 2.6); bf(g, '#78c050', S, 1.5); var cx = o[0] + sw, cy = o[1] - h, rr = 15 * z * u; if (go < 1) { g.globalAlpha = al * (1 - go); G.glow(g, cx, cy, rr * 1.6, '#ffffff', 0.5); for (i = 0; i < 22; i++) { var a = i / 22 * PI * 2; bf(g, '#98a8b8', [[cx, cy], [cx + cos(a) * rr, cy + sin(a) * rr]], 0.45); star4(g, '#ffffff', cx + cos(a) * rr, cy + sin(a) * rr, 3.4); if (i % 2) star4(g, '#f0f8ff', cx + cos(a) * rr * 0.62, cy + sin(a) * rr * 0.62, 3); } g.globalAlpha = al; } disc(g, '#584018', cx, cy, 2.8); } else if (k % 3 === 1) { var h2 = 44 * z * u, cx2 = o[0] + sw, cy2 = o[1] - h2, S2 = [[o[0], o[1]], [o[0] + sw * 0.4, o[1] - h2 * 0.5], [cx2, cy2]]; bf(g, '#143814', S2, 2.8); bf(g, '#58a840', S2, 1.6); for (i = 0; i < 4; i++) { var a2 = i * PI / 2 + PI / 4 + sw * 0.03, L = 15 * z * u, lx = cx2 + cos(a2) * L * 0.62, ly = cy2 + sin(a2) * L * 0.5; [['#103410', 1.5], [i % 2 ? '#3ca040' : '#50bc4c', 0]].forEach(function (m) { disc(g, m[0], lx + cos(a2 + 1.1) * L * 0.27, ly + sin(a2 + 1.1) * L * 0.22, L * 0.46 + m[1], L * 0.38 + m[1]); disc(g, m[0], lx + cos(a2 - 1.1) * L * 0.27, ly + sin(a2 - 1.1) * L * 0.22, L * 0.46 + m[1], L * 0.38 + m[1]); }); bf(g, '#c8f0a0', [[cx2, cy2], [lx + cos(a2) * L * 0.2, ly + sin(a2) * L * 0.16]], 0.7); } } else for (i = -2; i < 3; i++) { var h3 = (58 - Math.abs(i) * 13) * z * u, B = [[o[0] + i * 3, o[1]], [o[0] + i * 6 + sw * 0.4, o[1] - h3 * 0.55], [o[0] + i * 12 + sw * 1.5, o[1] - h3]]; bf(g, '#0c300c', B, function (v) { return 4.6 * (1 - v) + 0.6; }); bf(g, i % 2 ? '#48b040' : '#78d050', B, function (v) { return 3.4 * (1 - v) + 0.1; }); bf(g, '#d0f498', B.map(function (q) { return [q[0] - 0.8, q[1]]; }), function (v) { return 0.7 * (1 - v); }); } });
  for (i = 0; i < (V.lite ? 8 : p.big ? 46 : 16); i++) { var e = t - (p.big ? 1.7 : 1) - 0.5 * hs(i, 3), q3 = p.big ? e / 2.6 : (tm * 0.24 + hs(i, 4)) % 1; if (e < 0 || q3 >= 1) continue; var b5 = i * 2.4, sx = x + cos(b5) * (70 + 30 * q3) + 16 * sin(q3 * 5 + i), sy = y + sin(b5) * 42 - 50 - 92 * q3; g.globalAlpha = al * Math.min(1, (1 - q3) * 3, q3 * 9); bf(g, '#586878', [[sx, sy + 7], [sx, sy]], 0.5); for (j = -2; j < 3; j++) bf(g, '#ffffff', [[sx, sy], [sx + j * 2.5, sy - 4.5 + Math.abs(j) * 0.6]], 0.55); disc(g, '#584018', sx, sy + 7.5, 1, 1.5); } g.restore(); g.globalAlpha = 1;
} });
two('cassie', function (id, big, B) { reg(id, big, { motion: big ? '커진 발로 갔던 길을 되밟기' : '한 걸음마다 커지며 달리기',
  cast: function (c) { con(c); var a = c.a0, o = c.o, s = c.s0, n = 5; c.dim(B[B.length - 1] + (big ? 0.6 : 0.15)).castPose(CS.lit).sfx('ready'); function stp(k, t, r, bk) { c.at(t, function () { var X1 = o[0] + cos(a) * k, Y1 = o[1] + sin(a) * k, sd = k % 2 ? 1 : -1; c.sfx(r > 22 ? 'quakeHit' : 'step').shake(r / 150); K.G.buzz(c, r > 22 ? 40 : 16); c.fx('cs_step', { x: X1 - sin(a) * sd * r / 60, y: Y1 + cos(a) * sd * r / 60, a: a + (bk ? PI : 0), r: r, dur: 1.7 }); c.fx('cs_shoe', { L: 0, x: X1 - sin(a) * sd * r / 60, y: Y1 + cos(a) * sd * r / 60, s: bk ? -s : s, r: r, dur: 0.34 }); }); } var i; for (i = 1; i <= n; i++) stp(i, 0.04 + (i - 1) * (B[1] - 0.12) / 4, 7 + i * i * 1.15, 0); if (big) for (i = 0; i < 4; i++) stp(5 - i, B[1] + 0.22 + i * 0.22, 33 - i * 2, 1); },
  beat: function (c, i, L) { c.shake(L ? (big ? 0.42 : 0.3) : 0.12).stop(L ? 0.07 : 0.02); var Q = q2pts(c, c.o[0], c.o[1]); if (Q.length) c.fx('q2a_pts', { x: c.o[0], y: c.o[1], pts: Q, c: CS.lit, dur: 0.4 }); K.G.buzz(c, L ? [80, 40, 150] : 24); if (L) { var fx1 = c.o[0] + cos(c.a0) * (big ? 2 : 5), fy1 = c.o[1] + sin(c.a0) * (big ? 2 : 5); c.fx('cs_wave', { x: fx1, y: fy1, a: c.a0 + (big ? PI : 0), dur: 1.2 }); var gx1 = c.o[0] + cos(c.a0) * 3.4, gy1 = c.o[1] + sin(c.a0) * 3.4; c.at(0.18, function (c2) { c2.sfx('fallWhistle'); c2.fx('a2cs_print', { x: gx1, y: gy1, a: c.a0, hit: 0.34, dur: 4.6 }); c2.fx('a2cs_giant', { x: gx1, y: gy1, s: c.s0, hit: 0.34, dur: 1.1 }); }); c.at(0.55, function (c2) { c2.sfx('swoosh').sfx('cle_bell'); c2.fx('a2cs_meadow', { B: (big ? 1.6 : 1.3), x: gx1, y: gy1, big: big, dur: big ? 5 : 4.4 }); K.G.buzz(c2, [12, 40, 12, 40, 12, 40, 12]); if (big) c2.at(K.two.b.unw(1.7, (big ? 1.6 : 1.3)), function (c3) { c3.sfx('wind'); }); }); c.at(0.52, function (c2) { c2.boom('quakeHit').shake(0.5).stop(0.08).flash(CS.lit, 0.07).light(gx1, gy1, 56, CS.v, 0.8, 0.5); K.G.buzz(c2, [90, 40, 130]); }); c.flash(W, 0.1).wash(CS.v, 0.07, 0.5); [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.2 - 0.06 * j); }); }); c.boom('slam').light(c.cx, c.cy, 40, CS.v, 0.5, 0.3).fx('shock', { x: c.o[0] + cos(c.a0) * (big ? 2 : 5), y: c.o[1] + sin(c.a0) * (big ? 2 : 5) + 0.3, r0: 8, r: 46, w: 4, c: CS.lit, dust: CS.dust, dur: 0.45 }); } c.hits(function (x, y) { bits(c, x, y, [CS.dust, CS.lit], 4, { spd: 70, up: 80, grav: 190, life: 0.5, size: 2.4 }); }, 6); } }); });

// 8.9.33 마지막 한 발: 밟은 자리에서 보랏빛 초승달 물결 셋이 길을 따라 나아가며 흙먼지 줄을 세운다
kind('cs_wave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, i, ca = cos(p.a), sa = sin(p.a), d, k, a;
  for (i = 0; i < 3; i++) { k = u01((el - i * 0.09) / 0.55); if (k <= 0 || k >= 1) continue; d = 10 + 110 * G.out(k); a = 1 - k; G.slash(g, x + ca * (d - 22), y + 4 + sa * (d - 22), p.a, 22 + 14 * k + i * 4, 0.5, i % 2 ? CS.lit : CS.v, { arc: 2 + 0.5 * k, w: 0.3, stay: 1 }); G.glow(g, x + ca * d, y + 2 + sa * d, 20, CS.v, 0.5 * a); }
  for (i = 0; i < (V.lite ? 4 : 7); i++) { d = 12 + i * 17; k = u01((el - d / 260) / (p.dur - 0.5)); if (k <= 0) continue;  if (k < 0.4 && !V.lite) G.debris(g, x + ca * d, y + 4 + sa * d, k / 0.4, 5 + i, '#8a7456', { n: 3, r: 12, h: 18, s: 2.6 }); }
  if (el < 0.4) { G.hit(g, x, y - 2, 30, el / 0.4, CS.lit, 3); G.ring(g, x, y + 5, 10 + 50 * G.out(el / 0.4), '#ffffff', 1 - el / 0.4, { w: 3 * (1 - el / 0.4) + 0.5 }); }
} });
// ───────── 샘 윌슨 ─────────
var SM = { ink: '#1c1824', st: '#b8c0d0', lit: '#f0f4ff', red: '#c83c40', hot: '#ffb050', dark: '#5c6478' };
function feather(g, l, w, h) {      // 8.9.33 다시 그린 쇠 깃 하나 (+x 쪽이 끝): 위는 밝고 아래는 어두운 쇠의 면, 가운데 등줄기와 밝은 줄, 깃 결. 달아오르면(h) 뿌리는 붉고 끝은 희다
  var P = [[0, -w * 0.6], [l * 0.3, -w], [l * 0.78, -w * 0.8], [l, 0], [l * 0.78, w * 0.8], [l * 0.3, w], [0, w * 0.6]], gr = g.createLinearGradient(0, -w, 0, w), i;
  gr.addColorStop(0, '#f6f9ff'); gr.addColorStop(0.45, SM.st); gr.addColorStop(1, SM.dark); g.lineJoin = 'round'; pts(g, P); g.lineWidth = 1.6; g.strokeStyle = SM.ink; g.stroke(); g.fillStyle = gr; g.fill();
  if (h > 0.02) { g.save(); g.globalAlpha *= h; gr = g.createLinearGradient(0, 0, l, 0); gr.addColorStop(0, SM.red); gr.addColorStop(0.55, '#ff8a30'); gr.addColorStop(1, '#fff4c0'); pts(g, P.map(function (q) { return [q[0] * 0.96 + 0.6, q[1] * 0.8]; })); g.fillStyle = gr; g.fill(); if (K.G) K.G.glow(g, l * 0.8, 0, w * 2.6, SM.hot, 0.8); g.restore(); }
  g.strokeStyle = '#3c4458'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(1, 0); g.lineTo(l * 0.96, 0); for (i = 1; i <= 4; i++) { g.moveTo(l * i / 5, 0); g.lineTo(l * i / 5 + l * 0.08, w * 0.62); } g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 0.5; g.beginPath(); g.moveTo(2, -w * 0.32); g.lineTo(l * 0.8, -w * 0.3); g.stroke();
}
kind('sm_dome', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 접은 쇠 날개가 우산처럼 동료들을 덮는다. 맞을수록 깃이 달아오른다. 끝에 활짝 편다
  var o = U.follow(V, p), B = st(V, p, 'sm_wing') || st(V, p, 'sm_wing2'), n = 0, id, w, a = min(1, p.t * 6), i, s; for (id in V.vu) { w = V.vu[id]; if (w.u && w.u.sk2S && w.u.sk2S.sm_under) n += w.u.sk2S.sm_under.n; } if (!B && p.offT == null) p.offT = p.t; var op = p.offT == null ? 0 : u01((p.t - p.offT) / 0.2), h = min(1, 0.12 + n * 0.17 + sg(p.t, 0.6, 2.4) * 0.5), R = 42; x = o[0]; y = o[1]; a *= 1 - op; if (a <= 0) return;
  K.G.soft(g, x, y - 4, 60, SM.lit, a * 0.3, 0.5);      // 8.9.39 날개 밑에 은빛이 고인다
  for (i = 0; i < 7; i++) for (s = -1; s <= 1; s += 2) put(g, x + s * 1.5, y - 44, 1, 1, 0, function () { g.rotate(PI / 2 - s * (0.12 + i * 0.2 + op * 0.9)); g.translate(3, 0); g.globalAlpha = a * (i < 3 ? 0.42 : 0.92); feather(g, R + 11 - i * 1.2, 6.2 - i * 0.3, h > i / 7 ? h : 0); }); g.globalAlpha = a; [-1, 1].forEach(function (s) { bf(g, SM.ink, [[x, y - 47], [x + s * 22, y - 42], [x + s * 44, y - 22]], function (v) { return 4.4 * (1 - v * 0.6); }); bf(g, SM.st, [[x, y - 47], [x + s * 22, y - 42], [x + s * 43, y - 22]], function (v) { return 2.8 * (1 - v * 0.6); }); }); g.globalAlpha = 1;
  var sw = sin(p.t * 2.4); K.G.glow(g, x + sw * 36, y - 36 + Math.abs(sw) * 12, 13, '#ffffff', a * 0.55); K.G.flare(g, x, y - 47, 7 + 3 * sin(p.t * 5), SM.lit, a * 0.8, p.t);      // 쇠 깃을 훑는 빛과 꼭대기의 반짝임
  [0.6, 1.1, 1.6].forEach(function (t0, j) { var q = (p.t - t0) / 0.35; if (q <= 0 || q >= 1) return; var hx = x + [-26, 22, -4][j], hy = y - 28 + [4, 0, -10][j]; K.G.ring(g, hx, hy, 6 + q * 22, SM.hot, a * (1 - q)); K.G.glow(g, hx, hy, 12 * (1 - q), '#ffffff', a * (1 - q)); K.G.sparks(g, hx, hy, q, 11 + j, SM.hot); });      // 막아 낼 때마다 깃 위에 튀는 불티
} });
kind('sm_fly', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 활짝 펴며 사방으로 날아가는 깃. 각성은 두 겹
  var k, i; for (k = 0; k < p.n; k++) for (i = 0; i < 14; i++) { var u = out(u01(f * 1.7 - k * 0.24)), b = i * PI / 7 + k * 0.22; if (!u) continue; var d = 12 + u * p.r; U.frame(g, x + cos(b) * d, y - 6 + sin(b) * d * 0.68, Math.atan2(sin(b) * 0.68, cos(b)), function () { g.globalAlpha = min(1, (1 - f) * 3); bf(g, SM.hot, [[-24 * (1 - f), 0], [0, 0]], function (v) { return 4 * v; }); feather(g, 17, 3.6, 0.9); }); } g.globalAlpha = 1;
} });
kind('sm_dive', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = sg(f, 0, 0.7), d = u * u, a = min(1, f * 8) * (1 - sg(f, 0.8, 1)); [-1, 1].forEach(function (s) { put(g, x - p.s * (1 - d) * 60, y - 12 - (1 - d) * 90, 1, 1, 0, function () { for (var i = 4; i >= 0; i--) { g.save(); g.rotate(-PI / 2 + s * (0.5 + i * 0.3 - u * 0.2)); g.translate(6, 0); g.globalAlpha = a; feather(g, 40 - i * 3, 5, 0); g.restore(); } }); }); g.globalAlpha = 1; } });
kind('sm_ring', { L: 1, draw: function (g, p, f, time, V, x, y) { var b = f * 9 * p.s, r = 54 * sin(PI * min(1, f * 1.05)); var G = K.G, b0 = b - 0.7 * p.s; if (G) { G.streak(g, x + cos(b0) * r, y - 6 + sin(b0) * r * 0.64, x + cos(b) * r, y - 6 + sin(b) * r * 0.64, 3, SM.lit, 0.8); G.glow(g, x + cos(b) * r, y - 6 + sin(b) * r * 0.64, 18, SM.lit, 0.6); } put(g, x + cos(b) * r, y - 6 + sin(b) * r * 0.64, 1, 1, 0, function () { g.globalAlpha = 1; sdisc(g, 10, 0.8, V.calmN ? 0 : f * 40); }); } });
// 8.9.33 쏜 깃이 둘레의 땅에 비스듬히 꽂힌다: 쇠 깃 세 겹과 달아오른 끝, 피어오르는 김. 천천히 식는다
kind('sm_stuck', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 0.9) / 0.9), hot = 1 - u01(el / 1.5), n = V.lite ? 8 : p.n, i, an, R, px, py, k, t = G.t(V, time);
  for (i = 0; i < n; i++) { an = i / n * PI * 2 + 0.26; R = p.R * (0.86 + 0.18 * hs(i, 3)); px = x + cos(an) * R; py = y + 6 + sin(an) * R * 0.62; k = G.back((el - 0.1 - 0.015 * i) / 0.14); if (!(k > 0)) continue;
    g.save(); g.globalAlpha *= a; G.soft(g, px, py, 12, '#0a0c14', 0.8, 0.5); g.translate(px, py); g.rotate(Math.atan2(sin(an) * 0.62, cos(an)) * 0.35 - PI / 2 + cos(an) * 0.5); g.scale(k, k);
    poly(g, SM.ink, [[-1, 1], [-3.4, -7], [0, -19], [3.4, -7], [1, 1]]); poly(g, SM.dark || '#5c6478', [[0, 0], [2.6, -7], [0, -17.6]]); poly(g, SM.st, [[0, 0], [-2.6, -7], [0, -17.6]]); poly(g, SM.lit, [[-0.4, -3], [-2, -7.4], [-0.4, -15]]);
    if (hot > 0) { g.globalAlpha = a * hot; poly(g, SM.hot, [[0, 0], [-2.2, -5], [0, -8], [2.2, -5]]); G.glow(g, 0, -3, 8, SM.hot, 0.9 * hot); }
    g.restore(); if (hot > 0 && i % 2 === 0) G.puff(g, px, py - 6, (el * 0.6 + i * 0.13) % 1, i + 3, '#dfe4ee', 0.35 * a * hot, { n: 2, r: 4, s: 4, rise: 14 }); }
  if (el < 0.5) { G.ring(g, x, y + 6, 14 + p.R * 1.05 * G.out(el / 0.5), SM.hot, (1 - el / 0.5), { w: 2.6 * (1 - el / 0.5) + 0.5, sq: 0.62 }); G.hit(g, x, y - 4, 26, el / 0.5, SM.hot, 3); }
  G.embers(g, x, y + 6, p.R * 2, 30, t, 7, SM.hot, V.lite ? 4 : 8, a * hot);
} });
// 은빛 깃 하나 (위가 끝. 한 번 구워 둔다)
function smPlume() { return a2bake('smPlume', 60, 190, function (q) { var gr = q.createLinearGradient(6, 0, 54, 0), i; gr.addColorStop(0, '#5c6478'); gr.addColorStop(0.45, '#f4f8ff'); gr.addColorStop(0.55, '#a8b4c8'); gr.addColorStop(1, '#3c4458'); function sh() { q.beginPath(); q.moveTo(30, 6); q.quadraticCurveTo(58, 50, 50, 130); q.quadraticCurveTo(46, 168, 30, 184); q.quadraticCurveTo(14, 168, 10, 130); q.quadraticCurveTo(2, 50, 30, 6); q.closePath(); } q.lineJoin = 'round'; sh(); q.lineWidth = 7; q.strokeStyle = SM.ink; q.stroke(); q.fillStyle = gr; q.fill(); q.save(); q.clip(); q.fillStyle = SM.red; q.beginPath(); q.moveTo(0, 0); q.lineTo(60, 0); q.lineTo(60, 44); q.lineTo(30, 62); q.lineTo(0, 44); q.fill(); q.fillStyle = '#ffffff70'; q.beginPath(); q.moveTo(14, 20); q.lineTo(28, 8); q.lineTo(28, 60); q.lineTo(12, 46); q.fill(); q.strokeStyle = SM.ink; q.lineWidth = 2; for (i = 0; i < 9; i++) { q.globalAlpha = 0.55; q.beginPath(); q.moveTo(30, 62 + i * 14); q.lineTo(4, 48 + i * 14); q.moveTo(30, 62 + i * 14); q.lineTo(56, 48 + i * 14); q.stroke(); } q.restore(); q.globalAlpha = 1; q.strokeStyle = '#ffffff'; q.lineWidth = 3; q.beginPath(); q.moveTo(30, 22); q.lineTo(30, 176); q.stroke(); }); }
// 남는 자리: 쇠깃이 바닥에 세 겹으로 활짝 펼쳐진다. 커다란 은빛 꽃 같다
kind('a2sm_fan', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = smPlume(); if (!G || !im) return; var el = f * p.dur, S = a2scr(V), a = (1 - u01((el - p.dur + 1.4) / 1.4)) * (1 - 0.45 * u01((el - 1.1) / 0.9)), i, j, t = V.calmN ? 0 : G.t(V, time), hot = 1 - u01(el / 1.6); y += 7; g.save(); g.globalAlpha = a * 0.6 * u01(el / 0.25); g.fillStyle = '#0c0e20'; g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; G.soft(g, x, y, 165, SM.ink, 1, 0.6); g.imageSmoothingEnabled = true; [[14, 92, 0, 0.3], [10, 58, 0.12, 0.27]].forEach(function (m, r) { for (i = 0; i < m[0]; i++) { var b = i / m[0] * PI * 2 + r * 0.17, k = G.back(u01((el - m[2] - 0.012 * i) / 0.25)), L = m[1] * k; if (k <= 0) continue; g.save(); g.translate(x, y); g.scale(1, 0.58); g.rotate(b + PI / 2); g.drawImage(im, -L * 0.185, -L, L * 0.37, L * 0.74); g.restore(); } }); g.globalAlpha = a * 0.5 * (1 - 0.6 * hot); disc(g, '#10142a', x, y, 72, 42); g.globalAlpha = a * 0.3; disc(g, '#10142a', x, y, 96, 56); g.globalAlpha = a; disc(g, SM.ink, x, y, 13, 7.6); disc(g, SM.red, x, y, 10.6, 6); disc(g, SM.lit, x, y - 0.6, 5, 2.8); var w = t * 1.8; g.globalCompositeOperation = 'lighter'; for (i = 0; i < 3; i++) { var b = w + i * 2.094; G.glow(g, x + cos(b) * 66, y + sin(b) * 38, 22, '#c8e0ff', 0.6); } if (hot > 0) G.glow(g, x, y, 108, SM.hot, 0.6 * hot, 0.58); g.restore();
} });
// 끝내기: 솟구치는 바람을 타고 쇠깃 수십 장이 소용돌이쳐 오른다. 햇빛을 받아 번쩍번쩍 빛난다
kind('a2sm_gust', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = smPlume(); if (!G || !im) return; var el = f * p.dur, S = a2scr(V), H = y - S.top + 34, n = V.lite ? 12 : p.big ? 30 : 24, i, j, L = [], t = V.calmN ? el * 0.6 : el; g.save(); g.imageSmoothingEnabled = true; for (i = 0; i < 5; i++) { var q = (el * 0.8 + i * 0.2) % 1, C = [], r0 = 30 + 42 * q, a = sin(PI * q) * (1 - u01((el - p.dur + 0.7) / 0.7)); for (j = 0; j <= 16; j++) { var b = el * 5 * p.s + i * 2 + j * 0.2; C.push([x + cos(b) * r0, y - 20 - H * 0.85 * q + sin(b) * r0 * 0.3 - j * 1.2]); } g.globalAlpha = a * 0.7; bf(g, '#d8ecff', C, function (v) { return 1.9 * sin(PI * v); }); }
  for (i = 0; i < n; i++) { var T = 1.3 * hs(i, 3), u = (t - T) / (1.1 + 0.5 * hs(i, 4)); if (u <= 0 || u >= 1) continue; var b2 = i * 2.4 + u * 9 * p.s, r = (76 - 30 * sin(PI * u * 0.8)) * (0.72 + 0.34 * hs(i, 5)); L.push([x + cos(b2) * r, y - 34 - (H - 44) * u * (0.4 + 0.6 * u) * 1.05 + sin(b2) * r * 0.32, i, u, b2, sin(b2)]); } L.sort(function (A, B) { return A[5] - B[5]; }); L.forEach(function (o) { var i = o[2], fl = sin(el * 9 + i * 2), z = 0.19 * (1 + 0.25 * o[5]); g.globalAlpha = min(1, o[3] * 7, (1 - o[3]) * 6); g.save(); g.translate(o[0], o[1]); g.rotate(o[4] + 0.8); g.scale(z * (0.35 + 0.65 * Math.abs(fl)), z); g.drawImage(im, -30, -95); g.restore(); if (fl > 0.93) G.flare(g, o[0], o[1], 13, W, 1, i); }); g.restore(); g.globalAlpha = 1;
} });
two('sam', function (id, big, B) { reg(id, big, { motion: big ? '날개로 덮고 두 겹 깃과 방패로 갚기' : '날개를 접어 덮고 달군 깃 쏘기',
  cast: function (c) { con(c); c.dim(big ? 3.4 : 1.1).castPose(SM.lit).sfx('fallWhistle').fx('sm_dive', { x: c.o[0], y: c.o[1], s: c.s0, dur: B[0] + 0.12 }); },
  beat: function (c) { var T = big ? 2.2 : 2.4; c.fx('q2a_thud', { x: c.ux, y: c.uy, R: 44, c: SM.lit, rock: '#8a8c98', dur: 0.5 }); c.fx('q2a_pit', { x: c.ux, y: c.uy, R: 30, dark: '#10121c', big: 0, dur: T + 2.4, c: null }); K.G.buzz(c, 40); c.light(c.ux, c.uy, 40, SM.lit, 0.6, 0.3); c.boom('slam').sfx('shieldUp').shake(0.26).stop(0.05).fx('shock', { x: c.ux, y: c.uy + 0.3, r0: 8, r: 44, w: 4, c: SM.lit, dust: SM.st, dur: 0.45 }); c.hits(function (x, y) { bits(c, x, y, [SM.lit, SM.st], 4); }, 6); [0.6, 1.1, 1.6].forEach(function (t) { c.at(t, function () { c.sfx('guard'); K.G.buzz(c, 14); }); }); c.at(T, function () { c.fx('a2sm_fan', { x: c.ux, y: c.uy, dur: 4.5 }); c.fx('a2sm_gust', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: 3 }); c.sfx('wind'); c.fx('sm_stuck', { x: c.ux, y: c.uy, R: big ? 66 : 54, n: big ? 18 : 12, dur: 2.5 }); c.wash(SM.hot, 0.08, 0.6); K.G.buzz(c, [80, 40, 150]); [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.2 - 0.06 * j); }); }); c.boom('slash').shake(big ? 0.42 : 0.32).stop(0.07).flash(W, 0.1).light(c.ux, c.uy, 44, SM.hot, 0.7, 0.4).fx('sm_fly', { x: c.ux, y: c.uy, n: big ? 2 : 1, r: big ? 150 : 118, dur: 0.9 }); c.fx('shock', { x: c.ux, y: c.uy + 0.3, r0: 20, r: big ? 170 : 130, w: 5, c: SM.hot, dust: SM.st, dur: 0.7 }); }); if (big) c.at(T + 0.1, function () { c.sfx('whirl').fx('sm_ring', { x: c.ux, y: c.uy, s: c.s0, dur: 0.75 }); }); } }); });

// ───────── 호아킨 ─────────
var JQ = { ink: '#102438', g: '#58a850', sky: '#48b0e8', lit: '#d8f4ff', gold: '#ffe070', dust: '#d8c8a0', st: '#a8b4c4' };
function flyer(g, ph, up) {      // 8.9.33 다시 그렸다. 사람은 그리지 않는다: 쇠 날개 한 쌍(밝은 앞전, 풀빛 판, 깃 마디)과 등의 분사 통, 금빛 눈가리개, 꽁무니의 불꽃. up = 날개를 치켜든 만큼
  var fl = K.G, i; up = up || 0;
  [-1, 1].forEach(function (s) { var w = sin(ph) * 5 - up * 14, gr = g.createLinearGradient(0, -16, 0, 6); gr.addColorStop(0, '#f4f8ff'); gr.addColorStop(0.5, JQ.st); gr.addColorStop(1, '#6c7890');
    pts(g, [[s * 3, -4], [s * 25, -15 + w], [s * 33, -7 + w], [s * 27, -1 + w * 0.6], [s * 20, 3 + w * 0.4], [s * 12, 4], [s * 4, 5]]); g.lineJoin = 'round'; g.lineWidth = 2.2; g.strokeStyle = JQ.ink; g.stroke(); g.fillStyle = gr; g.fill();
    poly(g, '#2c6c34', [[s * 8, -3], [s * 23, -11 + w], [s * 21, -4 + w * 0.7], [s * 8, 2]]); poly(g, JQ.g, [[s * 8, -3], [s * 23, -11 + w], [s * 22, -8 + w * 0.9], [s * 8, -0.6]]); bf(g, '#ffffff', [[s * 4, -4.4], [s * 24, -14.6 + w]], 0.6);
    g.strokeStyle = JQ.ink; g.lineWidth = 0.8; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(s * (14 + i * 6), -8 + w * (0.5 + i * 0.16) + i * -1.4); g.lineTo(s * (13 + i * 6), 3 + w * (0.3 + i * 0.1)); } g.stroke();
    if (fl) fl.glow(g, s * 31, -5 + w, 5, JQ.lit, 0.8); });
  pk(g, JQ.ink, '#2c3c50', [[-5, -6], [5, -6], [6, 6], [0, 10], [-6, 6]], 2.2); poly(g, '#5c7088', [[-4, -5], [0, -5], [-1, 7], [-5, 5]]); dk(g, JQ.ink, JQ.st, 0, -10, 4.6, 4.2, 2); bf(g, JQ.gold, [[-3.4, -10], [3.4, -10]], 1.5); bf(g, '#fff8d0', [[-3, -10.6], [0, -10.6]], 0.5);
  if (fl) { [-3, 3].forEach(function (q) { fl.streak(g, q, 18 + sin(ph * 2 + q) * 3, q, 8, 2, JQ.sky, 0.9); fl.glow(g, q, 9, 5, '#ffffff', 0.9); }); fl.glow(g, 0, -10, 7, JQ.gold, 0.6); }
}
kind('jq_fall', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 팔다리를 휘저으며 떨어져 통, 데굴, 미끄러진다
  var el = f * p.dur, P = p.P, T = p.ts, i, X1, Y1, r, sx = 1, sy = 1; if (el < T[0]) { var u = el / T[0]; X1 = P[0][0] * 16 + 8 - p.s * (1 - u) * 46; Y1 = P[0][1] * 16 - (1 - u * u) * 130; r = V.calmN ? 0.4 : el * 7; } else { for (i = 0; i < T.length - 1 && el >= T[i + 1]; i++); if (i < T.length - 1) { var v = (el - T[i]) / (T[i + 1] - T[i]); X1 = (P[i][0] + (P[i + 1][0] - P[i][0]) * v) * 16 + 8; Y1 = (P[i][1] + (P[i + 1][1] - P[i][1]) * v) * 16 - sin(PI * v) * (i ? 14 : 34); r = V.calmN ? 0.6 : el * 11; } else { var q = sg(el, T[i], T[i] + 0.35); X1 = P[i][0] * 16 + 8 + p.s * q * 26; Y1 = P[i][1] * 16 + 2; r = p.s * 1.5 * (1 - sg(el, T[i] + 0.45, T[i] + 0.55)); } } var a = 1 - sg(f, 0.92, 1); g.globalAlpha = a * 0.4; disc(g, JQ.ink, X1, Y1 + 12, 12, 4); put(g, X1, Y1, p.s, 1, r, function () { g.globalAlpha = a; flyer(g, el * 24); }); g.globalAlpha = 1;
} });
kind('jq_mark', { L: 0, draw: function (g, p, f, time, V, x, y) { var a = min(1, f * 8) * (1 - sg(f, 0.8, 1)), r = p.r * (1.3 - 0.3 * X.ease(f)); g.globalAlpha = a * 0.25; disc(g, JQ.gold, x, y + 5, r, r * 0.56); g.globalAlpha = a; g.setLineDash([5, 4]); g.lineDashOffset = V.calmN ? 0 : -time * 26; [[JQ.ink, 3.4], [JQ.gold, 1.8]].forEach(function (m) { g.strokeStyle = m[0]; g.lineWidth = m[1]; ell(g, x, y + 5, r, r * 0.56); g.stroke(); }); g.setLineDash([]); g.globalAlpha = 1; } });
kind('jq_drone', { L: 1, draw: function (g, p, f, time, V, x, y) { var a = min(1, f * 6) * min(1, (1 - f) * 5), Y = y - 46 + (V.calmN ? 0 : sin(time * 7 + p.sd) * 3); g.globalAlpha = a * 0.2; poly(g, JQ.gold, [[x - 3, Y + 4], [x + 3, Y + 4], [x + p.r, y + 5], [x - p.r, y + 5]]); put(g, x, Y, 1, 1, 0, function () { g.globalAlpha = a; [-1, 1].forEach(function (s) { pk(g, JQ.ink, JQ.g, [[s * 3, -2], [s * 17, -8], [s * 15, 0], [s * 3, 3]], 2); }); dk(g, JQ.ink, JQ.st, 0, 0, 5, 4, 2); disc(g, JQ.gold, 0, 1.6, 2); }); g.globalAlpha = 1; } });
kind('jq_land', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 무릎과 한 주먹으로 내려선 그림자. 옆으로 삐끗하면 정찰기가 받쳐 준다
  var el = f * p.dur, u = sg(el, 0, p.go), d = u * u * u, q = sg(el, p.go, p.go + 0.12), t = sg(el, p.go + 0.5, p.go + 0.75), Y = y + 9 - (1 - d) * 150, a = min(1, f * 9) * (1 - sg(f, 0.9, 1)); if (u < 1) { g.globalAlpha = 0.7; bf(g, JQ.lit, [[x, Y - 90], [x, Y - 10]], function (v) { return 9 * v; }); } if (K.G) { g.globalAlpha = 1; K.G.soft(g, x, y + 8, 44 * (0.3 + 0.7 * u), '#000000', 0.7 * u * a, 0.45); } put(g, x, Y - 14, p.s * 1.9, 1.9 * (1 - 0.12 * sin(PI * q)), sin(PI * t) * 0.24, function () { g.globalAlpha = a; flyer(g, 0, u < 1 ? 1 : 0.55 + 0.45 * (1 - q)); }); g.globalAlpha = 1;
} });
// 8.9.33 기본의 끝: 미끄러진 자리에 길게 패인 자국과 줄줄이 이는 먼지, 튀는 불티
kind('jq_skid', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = 1 - u01((el - p.dur + 1) / 1), k = G.out(el / 0.3), L = 46, i, d, q;
  y += 6; g.save(); g.globalAlpha *= a; g.translate(x, y); g.lineCap = 'round';
  [[5, '#1c140c', 0.5], [2.6, '#0c0806', 0.8]].forEach(function (m) { g.strokeStyle = m[1]; g.lineWidth = m[0]; g.globalAlpha = a * m[2]; [-3, 3].forEach(function (o) { g.beginPath(); g.moveTo(-p.s * L * k, o); g.quadraticCurveTo(-p.s * L * 0.4 * k, o + 2, 0, o); g.stroke(); }); });
  g.restore();
  if (el < 0.5 && !V.lite) G.sparks(g, x, y - 2, el / 0.5, 5, JQ.gold, { n: 10, r: 30, up: 0.5, len: 7 });
} });
// 각성의 끝: 정찰기가 위에서 비추는 조명. 내려선 자리가 둥글게 밝아지고 빛가루가 내린다
kind('jq_spot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, a = min(1, el / 0.12) * (1 - u01((el - p.dur + 0.8) / 0.8)), top = V.cam.y + 58 / (V.k || 2), t = G.t(V, time), w = 30 + 3 * sin(t * 3);
  g.save(); g.globalCompositeOperation = 'lighter'; [[1, 0.13], [0.6, 0.16]].forEach(function (m) { g.globalAlpha = a * m[1]; g.fillStyle = m[0] === 1 ? JQ.lit : '#ffffff'; g.beginPath(); g.moveTo(x - 4 * m[0], top); g.lineTo(x + 4 * m[0], top); g.lineTo(x + w * m[0], y + 8); g.lineTo(x - w * m[0], y + 8); g.fill(); }); g.restore();
  G.glow(g, x, y + 6, w * 1.5, JQ.lit, 0.5 * a, 0.5); G.ring(g, x, y + 6, w, JQ.gold, 0.7 * a, { w: 1.4 }); G.flare(g, x, top + 2, 9, '#ffffff', a, t);
  G.drift(g, x, y + 6, w * 1.6, y - top, t * 0.7, 5, [JQ.gold, JQ.lit, '#ffffff'], V.lite ? 5 : 10, a, { s: 1.8, fall: 0.3, sway: 4, round: 1 });
} });
kind('a2jq_wings', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 8.9.40 기본기의 끝내기: 미끄러져 멈춘 자리에서 빛의 날개 한 쌍이 화면 끝까지 활짝 펴지고 하늘빛 기둥이 솟는다. 그 뒤로 금빛 가루가 천천히 내린다
  var G = K.G; if (!G) return; var el = f * p.dur, top = V.cam.y - 20, q = u01(el / 0.7), a = 1 - sg(f, 0.8, 1), i, m, n = V.lite ? 4 : 7;
  if (q < 1) { G.pillar(g, x, y + 4, 30 * (1 - q * 0.6), y - top + 40, JQ.sky, (1 - q) * 0.9); G.pillar(g, x, y + 4, 10 * (1 - q * 0.6), y - top + 40, '#ffffff', (1 - q) * 0.9);
    for (m = -1; m <= 1; m += 2) for (i = 0; i < n; i++) { var b = -0.95 + i * 0.26, r0 = 14 + 30 * q, r1 = (70 + 190 * out(q)) * (1 - i * 0.07); G.streak(g, x + m * cos(b) * r0, y - 6 + sin(b) * r0, x + m * cos(b) * r1, y - 6 + sin(b) * r1, (6 - i * 0.5) * (1 - q) + 1, i % 2 ? JQ.lit : JQ.sky, (1 - q) * 0.95); }
    G.ring(g, x, y + 3, 14 + 220 * out(q), JQ.gold, (1 - q) * 0.8, { w: 3, sq: 0.6 }); G.flare(g, x, y - 4, 22 * (1 - q) + 5, '#ffffff', 1 - q, el * 5); }
  G.glow(g, x, y + 2, 22, JQ.sky, a * 0.45 * (1 - u01(el / 1.8)));
  if (!V.calmN) G.embers(g, x, y + 2, 100, 80, time, 41, JQ.gold, V.lite ? 6 : 14, a * 0.85);
} });
// 날개 편 기계 새 (위에서 본 모습, 오른쪽을 본다. 한 번 구워 둔다)
function jqBird() { return a2bake('jqBird', 130, 130, function (q) { q.translate(65, 65); q.lineJoin = 'round'; function P2(c, A, w) { q.beginPath(); A.forEach(function (o, i) { q[i ? 'lineTo' : 'moveTo'](o[0], o[1]); }); q.closePath(); q.lineWidth = w || 5; q.strokeStyle = JQ.ink; q.stroke(); q.fillStyle = c; q.fill(); } [-1, 1].forEach(function (s) { P2('#e8f0f4', [[14, 4 * s], [6, 30 * s], [-14, 58 * s], [-20, 54 * s], [-12, 26 * s], [-16, 5 * s]]); P2(JQ.g, [[2, 26 * s], [-12, 48 * s], [-15, 45 * s], [-7, 24 * s]], 1.5); q.strokeStyle = JQ.ink; q.lineWidth = 1.6; [14, 24, 34].forEach(function (d, i) { q.beginPath(); q.moveTo(11 - i * 4, d * s); q.lineTo(-13, (d + 5) * s); q.stroke(); }); P2('#a8b4c4', [[-20, 2 * s], [-38, 15 * s], [-32, 2 * s]], 4); }); P2('#c8d4dc', [[34, 0], [22, 8], [-18, 7], [-30, 0], [-18, -7], [22, -8]]); P2(JQ.gold, [[26, 0], [18, 4.4], [8, 4], [8, -4], [18, -4.4]], 2); q.fillStyle = '#ffffffb0'; q.fillRect(-16, -5, 26, 2.4); }); }
// 남는 자리: 밤의 비행장. 길게 뻗은 검은 길 위로 흰 금과 불이 차례로 달리고, 바퀴 자국이 그을려 있다
kind('a2jq_strip', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var el = f * p.dur, S = a2scr(V), a = 1 - u01((el - p.dur + 1.5) / 1.5), k = X.ease(u01(el / 0.3)), t = V.calmN ? 0.3 : el, gr, i, j, Lx = 130 * k, H = 31; y += 7; g.save(); gr = g.createLinearGradient(0, S.y, 0, S.y + S.h); gr.addColorStop(0, '#040c28e8'); gr.addColorStop(0.6, '#08183cb0'); gr.addColorStop(1, '#040c2490'); g.globalAlpha = a * min(1, el / 0.3); g.fillStyle = gr; if (p.lo) g.globalAlpha *= 1 - u01((el - 1.3) / 0.7); g.fillRect(S.x - 4, S.y - 4, S.w + 8, S.h + 8); g.globalAlpha = a; g.translate(x, y);
  poly(g, '#04060c', [[-Lx - 4, -H - 3], [Lx + 4, -H - 3], [Lx + 14, H + 4], [-Lx - 14, H + 4]]); poly(g, '#242c3c', [[-Lx, -H], [Lx, -H], [Lx + 9, H], [-Lx - 9, H]]); g.strokeStyle = '#e8f0f8'; g.lineWidth = 1.4; g.globalAlpha = a * 0.7; [-H + 4, H - 5].forEach(function (yy) { g.beginPath(); g.moveTo(-Lx, yy); g.lineTo(Lx, yy); g.stroke(); }); for (i = -4; i <= 4; i++) if (Math.abs(i * 30) < Lx) poly(g, '#e8f0f8', [[i * 30 - 9, -1.6], [i * 30 + 9, -1.6], [i * 30 + 9, 1.6], [i * 30 - 9, 1.6]]); g.globalAlpha = a * 0.85; [-9, 9].forEach(function (o) { bf(g, '#06080e', [[-p.s * 92 * k, o], [-p.s * 30, o + 1], [p.s * 8, o]], 2.2); }); g.globalAlpha = a; for (i = 0; i < 5; i++) { var cx = p.s * (-60 + i * 30), on = 0.35 + 0.65 * Math.pow(max(0, cos(t * 7 - i * 0.9)), 3); [-1, 1].forEach(function (d) { g.globalAlpha = a * on; bf(g, '#fff080', [[cx - p.s * 7, d * 17 + d * 4], [cx + p.s * 3, d * 17 - d * 1]], 1.4); }); } g.globalAlpha = a;
  for (i = 0; i < 12; i++) for (j = 0; j < 2; j++) { var px = (-115 + i * 21) * k, yy = j ? H + 4 : -H - 3, z = Math.pow(max(0, cos(t * 8 - i * p.s * 0.75)), 4), c = i % 4 === 3 ? '#70ff90' : '#58c8ff'; disc(g, '#04060c', px, yy, 3.2, 2.5); disc(g, '#ffffff', px, yy - 1, 1.6, 1.3); G.glow(g, px, yy - 1, 11 + 16 * z, c, 0.75 + 0.25 * z); if (z > 0.3) G.flare(g, px, yy - 1, 13 * z, '#ffffff', z, 0); } g.restore();
} });
// 끝내기: 기계 새 떼가 브이 꼴로 화면을 가르며 두 번 지나간다. 흰 구름 길이 하늘에 겹겹이 남는다
kind('a2jq_flock', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, im = jqBird(); if (!G || !im) return; var el = f * p.dur, S = a2scr(V), W2 = S.w + 150, i, j, m, n = V.lite ? 5 : 9; g.save(); g.imageSmoothingEnabled = true; for (m = 0; m < 2; m++) { var d = m ? -p.s : p.s, T = m * 0.75, cx = S.x + S.w / 2; for (i = 0; i < n; i++) { var row = Math.ceil(i / 2), sd = i % 2 ? 1 : -1, off = row * 19, dy = sd * row * 12, Y0 = S.top + (m ? 34 : 58) + dy, u = (el - T) / 0.95, at3 = function (z) { var q = z * W2 - 75 - off; return [cx + d * (q - S.w / 2), Y0 - 30 * sin(PI * u01(z)) + 16]; }, P = at3(u), Q = at3(u - 0.03), C = []; if (u <= 0) continue; for (j = 0; j <= 10; j++) { var v = max(0, u - j * 0.085), o = at3(v); C.push([o[0], o[1] + sin(v * 9 + i) * 1.6 * j / 10]); } var fa = (1 - u01((u - 0.9) / 1.1)); if (fa > 0) { g.globalAlpha = fa * 0.5; bf(g, '#ffffff', C, function (z) { return 2 * (1 - z) + 0.5; }); g.globalAlpha = fa * 0.35; bf(g, JQ.sky, C, function (z) { return 4.4 * (1 - z * 0.5); }); } if (u < 1.35) { g.globalAlpha = 1; G.glow(g, P[0] - d * 10, P[1], 12, JQ.sky, 1); g.save(); g.translate(P[0], P[1]); g.rotate(Math.atan2(P[1] - Q[1], P[0] - Q[0])); g.scale(0.34, 0.34 * (0.8 + 0.2 * cos(el * 6 + i))); g.drawImage(im, -65, -65); g.restore(); } } } g.restore(); g.globalAlpha = 1;
} });
// 끝내기: 에어쇼. 작은 비행 날개들이 초록 · 하양 · 빨강 연기를 끌며 크게 고리를 그린다. 각성은 밤하늘에 수많은 빛 점이 모여 날갯짓하는 커다란 매가 된다
kind('a2jq_show', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return; var t = Q.b.warp(f * p.dur, p.B), tm = V.calmN ? 0.4 : t, al = (1 - u01((f * p.dur - p.dur + 1) / 1)) * (1 - 0.42 * u01((t - 3) / 0.8)), i, j; y += 8; g.save(); g.globalAlpha *= al; var C = [['#1c7c3c', '#70e890'], ['#98a8b8', '#ffffff'], ['#a82030', '#ff7068']], m = V.lite ? 26 : 54, S = Q.b.scr(V); for (i = 0; i < 3; i++) { var hd = min(1, t / 1) * 1.02, P = []; for (j = 0; j <= m * hd; j++) { var v = j / m, b = -PI * 0.9 + v * PI * 2.3 + i * 0.09, lp = Math.pow(sin(PI * v * 2), 2) * 20, r = 78 + i * 9 + lp * 0.4; P.push([x + cos(b) * r, y + sin(b) * (r * 0.6) - lp + 3 * sin(tm * 1.4 + j * 0.3 + i)]); } if (P.length < 2) continue; g.globalAlpha = al * 0.95; var wd = function (v) { return (1.6 + 3.2 * sin(PI * min(1, v * 0.9 + 0.1))) * (0.85 + 0.15 * sin(v * 40)); }; bf(g, C[i][0], P, function (v) { return wd(v) + 1.3; }); bf(g, C[i][1], P, wd); bf(g, '#ffffff', P.map(function (q) { return [q[0] - 1, q[1] - 1.4]; }), function (v) { return 0.3 * wd(v); }); for (j = 2; j < P.length; j += 3) disc(g, C[i][1], P[j][0], P[j][1] + 2, 3.6 + 2 * hs(j, i), 2.9); if (hd < 1.02) { var e = P[P.length - 1], e0 = P[P.length - 2], an = Math.atan2(e[1] - e0[1], e[0] - e0[0]); G.glow(g, e[0], e[1], 22, '#a0e8ff', 1); put(g, e[0], e[1], 1, 1, an, function () { pk(g, '#101c28', '#f0f8ff', [[12, 0], [-3, -3], [-11, -13], [-7, -2], [-10, 0], [-7, 2], [-11, 13], [-3, 3]], 1.5); disc(g, '#50d878', 1, 0, 2.6, 1.4); }); G.flare(g, e[0], e[1], 20, '#ffffff', 1, t * 9); } } g.globalAlpha = al;
  if (p.big) { var u = G.io((t - 0.35) / 0.65), fl = 0.5 + 0.5 * sin(tm * 3.4), cx = x, cy = S.top + 62 + 4 * sin(tm * 3.4), N = V.lite ? 70 : 190, lf = function (w) { return -46 * sin(w * 2) * (0.5 + 0.7 * fl) + 16 * w * w; }; if (u > 0) { g.globalAlpha = al * 0.8 * u01((t - 0.8) / 0.3); [-1, 1].forEach(function (s) { var W2 = []; for (i = 0; i <= 12; i++) W2.push([cx + s * (4 + i / 12 * 92), cy + lf(i / 12)]); for (i = 12; i >= 0; i--) W2.push([cx + s * (4 + i / 12 * 92), cy + lf(i / 12) + 30 - 17 * i / 12 + (i % 2) * 6]); pk(g, '#083028', '#0f5c48', W2, 1.4); }); pk(g, '#083028', '#0f5c48', [[cx, cy - 20], [cx + 8, cy - 8], [cx + 8, cy + 20], [cx + 17, cy + 50], [cx - 17, cy + 50], [cx - 8, cy + 20], [cx - 8, cy - 8]], 1.4); g.globalAlpha = al; G.glow(g, cx, cy, 105, '#48e0a0', 0.3 * u, 0.55); for (i = 0; i < N; i++) { var s = i % 2 ? 1 : -1, v = Math.floor(i / 2) / (N / 2), q = (i * 0.618) % 1, px, py, c; if (v < 0.78) { var w = v / 0.78, sp = w * 92, lift = lf(w), ch = (q < 0.34 ? 0 : q < 0.67 ? 0.55 : 1) * (30 - 17 * w) + (q > 0.66 ? (Math.floor(w * 11) % 2) * 6 : 0); px = cx + s * (7 + sp); py = cy + lift + ch; c = q < 0.3 ? '#ffffff' : w > 0.72 ? '#ff9078' : '#70ffb0'; } else { var w2 = (v - 0.78) / 0.22; px = cx + s * (w2 < 0.6 ? 7 * (1 - Math.abs(w2 - 0.25)) * q + 1 : (w2 - 0.6) * 40 * q); py = cy - 14 + w2 * 62; c = w2 < 0.15 ? '#ffe070' : '#c8fff0'; } var sx = S.x + S.w * hs(i, 7), sy = S.top + 130 * hs(i, 8); px = sx + (px - sx) * u; py = sy + (py - sy) * u; var tw = 0.7 + 0.3 * sin(tm * 7 + i * 1.7); g.globalAlpha = al * tw * min(1, u * 3); if (i % 3 === 0) G.glow(g, px, py, 9, c, 0.9); disc(g, c, px, py, 2.3); disc(g, '#ffffff', px, py, 1.1); } g.globalAlpha = al; if (u >= 1 && t < 2.1) G.ring(g, cx, cy, 20 + 90 * G.out((t - 1) / 1.1), '#a0ffd0', 1 - u01((t - 1) / 1.1), { w: 3, sq: 0.6 }); } } g.restore();
} });
two('joaquin', function (id, big, B) { reg(id, big, { motion: big ? '한 무릎과 한 주먹으로 내려서기' : '튕기고 구르고 미끄러져 착지하기',
  cast: function (c) { con(c); var s = c.s0, H = marks(c).slice(0, 4).sort(function (a, b) { return (a[0] - b[0]) * s; }), M = mid(H, c), P; c.dim(B[B.length - 1] + (big ? 0.8 : 0.15)).castPose(JQ.sky).sfx('ready'); c.M = M; if (big) { c.fx('jq_mark', { x: M[0], y: M[1], r: 30, dur: B[0] }); c.fx('jq_drone', { x: M[0], y: M[1], r: 26, sd: 1, dur: B[0] }); c.at(0.35, function () { c.sfx('fallWhistle').fx('jq_land', { x: M[0], y: M[1], s: s, go: B[0] - 0.35, dur: B[0] + 0.65 }); }); return; } P = [H[0] || M, H[Math.floor(H.length / 2)] || M, H[H.length - 1] || M]; P.forEach(function (q, i) { c.fx('jq_mark', { x: q[0], y: q[1], r: 14 + i, dur: B[i] }); }); c.fx('jq_drone', { x: P[0][0], y: P[0][1], r: 14, sd: 1, dur: B[0] + 0.2 }); c.at(0.15, function () { c.sfx('fallWhistle'); }); c.fx('jq_fall', { x: M[0], y: M[1], s: s, P: P, ts: B, dur: B[2] + 0.9 }); },
  cancel: function (c) { c.jqCut = true; if (c.jqP) c.jqP.t = c.jqP.dur; },
  beat: function (c, i, L) { var M = c.M || [c.cx, c.cy]; c.boom(big && !i ? 'slam' : 'kick').shake(big && !i ? 0.42 : 0.2 + i * 0.05).stop(big && !i ? 0.09 : 0.03); if (big) c.fx('shock', { x: M[0], y: M[1] + 0.3, r0: i ? 18 : 6, r: i ? 66 : 34, w: 5, c: JQ.lit, dur: 0.5 }); var Q = q2pts(c, M[0], M[1]); if (Q.length) c.fx('q2a_pts', { x: M[0], y: M[1], pts: Q, c: JQ.gold, dur: 0.45 }); K.G.buzz(c, (big ? !i : L) ? [80, 40, 150] : 30); if (big ? !i : L) { var SP = big ? M : c.pos((c.ids || [])[0]) || M; c.at(0.35, function (c2) { if (c.jqCut) return; c2.sfx('swoosh').sfx('wind'); c.jqP = c2.fx('a2jq_show', { x: SP[0], y: SP[1], big: big, dur: 4.6 }); K.G.buzz(c2, [20, 20, 20, 20, 20]); if (big) c2.at(1, function (c3) { if (!c.jqCut) { c3.sfx('holy'); K.G.buzz(c3, 50); } }); }); c.fx('a2jq_strip', { lo: !big, x: SP[0], y: SP[1], s: c.s0, dur: 3.7 }); c.fx('a2jq_flock', { x: SP[0], y: SP[1], s: c.s0, dur: 1.5 }); c.sfx('swoosh'); c.at(0.75, function (c2) { c2.sfx('swoosh').shake(0.1); K.G.buzz(c2, 20); }); if (big) { c.fx('q2a_thud', { x: M[0], y: M[1], R: 58, c: JQ.gold, fin: 1, dur: 0.6 }); c.fx('q2a_pit', { x: M[0], y: M[1], R: 38, c: JQ.gold, clean: 1, dur: 2.4 }); c.fx('jq_spot', { x: M[0], y: M[1], dur: 2.2 }); } else { var hq = c.pos((c.ids || [])[0]) || M; c.fx('jq_skid', { x: hq[0], y: hq[1], s: c.s0, dur: 2.2 }); c.fx('a2jq_wings', { x: hq[0], y: hq[1], dur: 2.4 }); c.light(hq[0], hq[1], 50, JQ.sky, 0.8, 0.6); } c.flash(W, big ? 0.1 : 0.07).wash(JQ.sky, 0.06, 0.5); [0.2, 0.45].forEach(function (t, j) { c.at(t, function (c2) { c2.shake(0.2 - 0.06 * j); }); }); } c.hits(function (x, y) { bits(c, x, y, [JQ.dust, JQ.gold], 5, { spd: 80, up: 80, grav: 190, life: 0.5, size: 2.4 }); }, 4); } }); });
})();
