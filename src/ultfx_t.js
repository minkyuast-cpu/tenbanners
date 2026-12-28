// 명품 필살기 (t): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   신호탄은 signalflight.js에서 실제로 합류한 병사의 칼과 함께 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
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
function kn(V, el, r) { return V.calmN ? 0 : Math.floor(el * r); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function star4(g, c, x, y, r) { poly(g, c, [[x - r, y],[x - r * 0.2, y - r * 0.2],[x, y - r * 1.4],[x + r * 0.2, y - r * 0.2],[x + r, y],[x + r * 0.2, y + r * 0.2],[x, y + r * 1.4],[x - r * 0.2, y + r * 0.2]]); }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
function mid(Q, c) { var x = 0, y = 0; if (!Q.length) return [c.cx, c.cy]; Q.forEach(function (q) { x += q[0] / Q.length; y += q[1] / Q.length; }); return [x, y]; }
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리


// 돌창의 판정은 원래 순서로 등록하고 그림은 stonepress.js에서 붙인다.
function edw(sid, big) {
  var B = big ? [0.44,0.6,0.76,1.4] : [0.44,0.64,1.14];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.3] : [1,1,1.8], k: big ? 1.15 : 1.12, desc: big ? '손뼉 한 번에 돌창이 세 겹으로 솟고, 큰 돌손이 내려친다. 둘레 2칸 적에게 모두 더해 290%. 마지막에 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' : '손뼉을 치고 땅을 짚으면 돌창이 두 겹으로 솟고, 돌손이 내려친다. 둘레 2칸 적에게 모두 더해 220%. 마지막에 두 칸 밀어내고 게이지를 30 깎는다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
}

// ───────── 엘빈 스미스 · 신호탄 연기 아래 칼을 뻗으면 모두가 달린다 / 날아오는 바위 속으로 ─────────
var EW = { ink: '#1c2420', cloak: '#3c6a4c', lit: '#6c9c74', coat: '#b08a5c', skin: '#f0cca4', hair: '#e8c468', steel: '#e8f0f4', smoke: '#8ad070', red: '#e05444', pants: '#e8e0d0', rock: '#7c7066' };
function scout(g, z, a, C) {      // 두 칼을 끌며 달리는 병사. 두건 달린 망토 (앞이 +x, 발이 0)
  g.globalAlpha = a; [[EW.ink, 1.2],[EW.pants, 0]].forEach(function (m) { bf(g, m[0], z ? [[0,-14],[8,-8],[14,0]] : [[0,-14],[5,-8],[1,0]], function (v) { return 3 - v + m[1]; }); band(g, z ? [[-2,-14],[-9,-8],[-18,-5]] : [[-2,-14],[-3,-7],[-12,-8]], function (v) { return 3 - v + m[1]; }); }); poly(g, EW.ink, [[-5,-12],[6,-13],[10,-31],[-1,-33]]); poly(g, C, [[9,-31],[2,-35],[-10,-27],[-28 - z * 4,-20 + z * 3],[-24,-13],[-10,-12],[3,-14]]); poly(g, EW.lit, [[6,-32],[-8,-25],[-24 - z * 4,-18 + z * 3],[-8,-20]]); disc(g, C, 9,-36,5.6); disc(g, EW.skin, 11,-35.4,3.4); bf(g, EW.coat, [[7,-28],[15,-25],[21,-28]], 2.4); poly(g, EW.steel, [[20,-30],[46,-36],[21,-26.6]]); poly(g, EW.steel, [[2,-22],[-24,-14],[1,-19.6]]);
}
X.kind('erw_flare', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하늘로 오르는 색 연기 줄기
  var h = out(f * 2.4), a = min(1, (1 - f) * 2.4), i, j, P; for (i = 0; i < p.n; i++) { P = []; for (j = 0; j <= 10; j++) { var u = j / 10 * h; P.push([x - p.s * (i * 30) + p.s * u * u * 92, y - 6 - sin(u * PI * 0.62) * (92 - i * 9) + sin(u * 14 + i) * 1.6]); } var C = i % 3 === 1 ? EW.red : EW.smoke; g.globalAlpha = a * 0.4; bf(g, C, P, function (v) { return 8 - v * 5; }); g.globalAlpha = a * 0.9; band(g, P, function (v) { return 3.6 - v * 2; }); if (h < 1) { g.globalAlpha = 1; star4(g, W, P[10][0], P[10][1], 7); } } g.globalAlpha = 1;
} });
X.kind('erw_lead', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 칼을 뻗어 가리키는 단장의 윗몸. 빈 소매가 날린다
  var el = f * p.dur, q = X.ease(sg(el, 0.12, p.go)), a = 0.96 * min(1, f * 7) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 9) * 3; put(g, x, y + 4, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, EW.ink, [[-13,-58],[-34 - w, -46],[-56 - w, -22],[-60 - w, 4],[-28,0],[-20,6],[22,6],[18,-34],[12,-58]]); poly(g, EW.cloak, [[-12,-56],[-33 - w, -44],[-53 - w, -21],[-56 - w, 1],[-28,-3],[-18,3],[2,3],[-3,-40]]); poly(g, EW.lit, [[-12,-56],[-33 - w, -44],[-52 - w, -22],[-30,-30],[-10,-42]]); poly(g, EW.coat, [[-6,-52],[10,-54],[16,-32],[18,4],[-1,4],[-3,-36]]); poly(g, EW.pants, [[4,-53],[11,-53],[13,-38],[7,-40]]); if (p.one) { poly(g, EW.coat, [[-8,-48],[-20,-36 + w],[-30,-20 + w * 2],[-23,-16 + w],[-10,-32]]); } disc(g, EW.ink, 4,-67,10,11); disc(g, EW.skin, 4.6,-66.4,8.6,9.6); poly(g, EW.hair, [[-5,-64],[-6,-74],[2,-79],[12,-77],[14,-70],[6,-72],[0,-70],[-1,-62]]); g.fillStyle = EW.ink; poly(g, '#a87c30', [[6,-69.6],[13,-68.4],[13,-66.6],[6,-67.4]]); g.fillRect(9,-66,2.6,1.8); poly(g, EW.ink, [[8,-60.6],[12.6,-61],[12,-57 - q * 0.4],[8,-58]]);
    var ex = 20 + q * 10, ey = -58 + q * 6, hx = 14 + q * 38, hy = -84 + q * 26, b = -1.5 + q * 1.36; bf(g, EW.ink, [[10,-48],[ex, ey],[hx, hy]], 6); bf(g, EW.coat, [[10,-48],[ex, ey],[hx, hy]], 4.6); g.save(); g.translate(hx, hy); g.rotate(b); poly(g, EW.ink, [[-6,-3],[10,-4],[72,-5],[80,1],[70,3],[10,4],[-6,3]]); poly(g, EW.steel, [[8,-2.6],[71,-3.6],[77,0.6],[69,1.6],[8,2.6]]); g.fillStyle = '#9ab0bc'; for (var i = 0; i < 6; i++) g.fillRect(17 + i * 9,-3,1,5); g.fillStyle = EW.ink; g.fillRect(6,-6,3.4,12); g.restore(); disc(g, EW.skin, hx, hy, 5); });
} });
X.kind('erw_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄지어 내달리는 병사들
  var el = f * p.dur, a = min(1, f * 7) * min(1, (1 - f) * 6), z = V.calmN ? 0 : Math.floor(el * 12), s = p.s, dx = cos(p.a), dy = sin(p.a), i, d, R = p.R, w; for (i = 0; i < R.length; i++) { d = p.len * (f * 1.5 - 0.35) - R[i][0]; w = R[i][1]; if (d < -20) continue; put(g, x + dx * d - dy * w * (Math.abs(dy) > 0.7 ? 1 : 0), y + 8 + dy * d + (Math.abs(dy) > 0.7 ? 0 : w) + (V.calmN ? 0 : (z + i) % 2 * -2), s * p.sz, p.sz, 0, function () { scout(g, (z + i) % 2, a, i % 3 ? EW.cloak : '#2f5640'); }); } g.globalAlpha = 1;
} });
X.kind('erw_rock', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은편에서 날아와 부서지는 바위들
  var i, u, X1, Y1, r, s = p.s; for (i = 0; i < p.n; i++) { u = f * 1.5 - hs(i, 3) * 0.5; if (u <= 0 || u >= 1) continue; X1 = x + cos(p.a) * p.len * (1 - u) + (hs(i, 5) - 0.5) * 20; Y1 = y + sin(p.a) * p.len * (1 - u) + (hs(i, 7) - 0.5) * 44 - sin(PI * u) * 26 - 8; r = 5 + hs(i, 9) * 7; g.globalAlpha = 0.4 * (1 - u); g.fillStyle = W; U.frame(g, X1, Y1, p.a, function () { U.lens(g, 0,50, r * 0.6); g.fill(); }); put(g, X1, Y1,1,1, u * 8, function () { g.globalAlpha = min(1, (1 - u) * 6); poly(g, EW.ink, [[-r, -r * 0.5],[-r * 0.2, -r],[r, -r * 0.4],[r * 0.8, r * 0.7],[-r * 0.4, r]]); poly(g, EW.rock, [[-r * 0.8, -r * 0.4],[-r * 0.2, -r * 0.8],[r * 0.8, -r * 0.3],[r * 0.6, r * 0.5],[-r * 0.3, r * 0.8]]); }); } g.globalAlpha = 1;
} });
function erw(sid, big) {
  var B = big ? [0.42,0.58,0.74,1.24] : [0.4,0.58,1.02], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.2] : [1,1,1.8], k: big ? 1.12 : 1.1, desc: big ? '날아오는 바위 속으로 병사들과 함께 달린다. 직선 5칸을 네 번 휩쓸어 모두 더해 320%. 마지막에 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '신호탄을 올리고 칼을 뻗어 돌격을 외친다. 병사들이 직선 5칸을 세 번 휩쓸어 모두 더해 250%. 마지막에 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'erwin', big, {
    cast: function (c) { con(c); var o = c.o, a = c.a0, s = c.s0, L = 5 * 16; c.dim(big ? 1.6 : 1.3).castPose(EW.lit).sfx('gandalHorn').fx('erw_flare', { x: o[0] - s, y: o[1], s: s, n: big ? 3 : 2, dur: big ? 1.6 : 1.35 }); c.fx('erw_lead', { x: o[0] - s * 0.5, y: o[1] - 0.4, s: s, sz: big ? 1.05 : 0.88, one: big, go: 0.36, dur: B[n] + 0.35 }); if (big) c.at(0.4, function () { c.sfx('fallWhistle').fx('erw_rock', { x: o[0], y: o[1], x1: c.cx, y1: c.cy, a: a, s: s, len: L + 50, n: c.lite ? 6 : 11, dur: 0.95 }); });
      function run(at0, R, dur) { c.at(at0, function () { c.sfx('swoosh').fx('erw_wave', { x: o[0], y: o[1], x1: c.cx, y1: c.cy, a: a, s: s, len: L, R: R, sz: big ? 0.72 : 0.7, dur: dur }); }); } run(B[0] - 0.3, big ? [[0,-9],[16,5],[34,-2],[50,9]] : [[0,-6],[18,7],[34,-1]], 0.7); run(B[n] - 0.42, big ? [[0,0],[10,-14],[14,13],[28,-5],[32,8],[46,-12],[50,3]] : [[0,0],[14,-12],[16,11],[32,-3]], 0.8); },
    beat: function (c, i, last) {
      var a = c.a0, o = c.o, s = c.s0, L = 5, ex = o[0] + cos(a) * L * 0.6, ey = o[1] + sin(a) * L * 0.6; c.hits(function (x, y, j) { c.fx('uf_slit', { x: x, y: y, tid: c.ids[j], lx: x, ly: y, jx: 0, jy: -4, a: a + ((i + j) % 2 ? 0.5 : -0.5), len: last ? 50 : 34, w: last ? 3.4 : 2.2, core: W, c: EW.lit, dur: last ? 0.32 : 0.22 }); c.spray(x, y, [EW.steel, EW.lit, '#8a7050'], last ? 5 : 3, a, 0.5, { spd: 120, up: 34, life: 0.4, size: 2 }); }, 6); if (!last) { c.sfx('slash').shake(0.16); return; }
      c.boom('shout').shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash(W, big ? 0.09 : 0.06).light(ex, ey, 44, EW.smoke, 0.65,0.4).streak(big ? 12 : 6, a, W, 0.35,0.22); if (big) c.wash(EW.lit, 0.09,0.7); c.fx('uf_scar', { x: o[0], y: o[1] + 0.35, a: a, len: L * 16 + 10, w: big ? 3 : 2.2, c: EW.ink, c2: EW.lit, grow: 0.16, dur: 2.4 }); bits(c, ex, ey, [EW.rock, '#8a7050', EW.steel], big ? 18 : 11);
    } });
}

function rein(sid, big) {
  var B = big ? [0.4,0.58,0.76,1.42] : [0.4,0.6,1.0];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,2], k: big ? 1.12 : 1.1, desc: big ? '갑옷 거인이 땅을 구르며 지나가고, 온몸을 굳혀 되돌아와 들이받는다. 둘레 2칸 적에게 네 번에 모두 더해 310%, 마지막에 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' : '갑옷 거인이 땅을 두 번 구르고 어깨로 들이받는다. 둘레 2칸 적에게 모두 더해 240%, 마지막에 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 다치지 않았을 때 세고, 체력이 절반 아래면 약하다.' });
}

// ───────── 한지 조에 · 줄을 타고 돌며 꽂는 뇌창, 안전핀이 뽑히면 차례로 터진다 / 번쩍이는 안경 ─────────
function hang(sid, big) {
  var B = big ? [0.3,0.42,0.54,0.66,1.16] : [0.3,0.44,0.58,1.0];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.2] : [1,1,1,1.8], k: big ? 1.4 : 1.38, desc: big ? '적 넷을 네 번 베며 뇌창을 꽂고, 한꺼번에 터뜨린다. 모두 더해 220%. 마지막에 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 터지기 전에 나는 자리를 옮긴다. 약점: 싸움이 길어질수록 세고 막 시작했을 때는 약하다.' : '적 넷 사이를 돌며 세 번 베고, 꽂아 둔 뇌창을 터뜨린다. 모두 더해 170%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 싸움이 길어질수록 세고 막 시작했을 때는 약하다.' });
}

// ───────── 사보 · 용의 발톱을 닮은 불의 손 / 불의 용이 입을 벌려 삼킨다 ─────────
var SB = { ink: '#4a1008', deep: '#c0280c', fire: '#ff7a1c', mid: '#ffc040', hot: '#fff4c4', coat: '#28406c', hat: '#1c2434', iron: '#8a96a4' };
function claw(g, C, e, o) {      // 엄지와 두 손가락을 갈고리처럼 구부린 큰 손 (앞이 +x). o = 벌린 정도
  poly(g, C, [[-60,-8 - e],[-22,-15 - e],[4,-17 - e],[14 + e, -6],[14 + e, 8],[2,17 + e],[-22,13 + e],[-60,8 + e]]); [[6,-11,-0.55],[9,1,0.02],[-6,12,0.72]].forEach(function (f, i) { var b = f[2] * o, l = i === 2 ? 20 : 26, x1 = f[0] + cos(b) * l, y1 = f[1] + sin(b) * l, c = b + (i === 2 ? -1.1 : i ? 0.5 : 1) * (1.15 - o * 0.4); bf(g, C, [[f[0] - 6, f[1]],[x1, y1]], 6.4 + e); disc(g, C, x1, y1,6.4 + e); poly(g, C, [[x1 - cos(c + 1.57) * (6 + e), y1 - sin(c + 1.57) * (6 + e)],[x1 + cos(c) * (26 + e * 2), y1 + sin(c) * (26 + e * 2)],[x1 + cos(c + 1.57) * (6 + e), y1 + sin(c + 1.57) * (6 + e)]]); });
}
X.kind('sabo_claw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불의 손이 날아가 움켜쥔다
  var q = p.tid != null ? U.follow(V, p) : [p.x1 * 16 + 8, p.y1 * 16 + 4], el = f * p.dur, u = out(el / p.go), cl = X.ease(sg(el, p.go * 0.7, p.go + 0.05)), a = f > 0.7 ? (1 - f) / 0.3 : 1, k = kn(V, el, 18), X1 = x + (q[0] - x) * u, Y1 = y - 8 + (q[1] - 2 - y + 8) * u, b = Math.atan2(q[1] - y + 6, q[0] - x), s = cos(b) < -0.01 ? -1 : 1, i; U.frame(g, X1, Y1, b, function () { g.scale(p.sz, p.sz * s); g.translate(-22,0); g.globalAlpha = a * 0.75; g.fillStyle = SB.deep; for (i = 0; i < 5; i++) { pts(g, [[-20,-14 + i * 7],[-74 - hs(i + k, 3) * 34,-20 + i * 10 + (hs(i + k, 5) - 0.5) * 8],[-20,-7 + i * 7]]); g.fill(); } [[SB.ink, 5,0.35],[SB.deep, 2.6,1],[SB.fire, 0,1],[SB.mid, -2.6,1],[SB.hot, -4.6,1]].forEach(function (m) { g.globalAlpha = a * m[2]; claw(g, m[0], m[1], 1 - cl * 0.8); }); }); g.globalAlpha = 1;
} });
X.kind('sabo_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높은 모자와 긴 외투, 어깨에 멘 쇠막대
  var el = f * p.dur, a = 0.95 * min(1, f * 8) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 8) * 3, k = kn(V, el, 16), i, q = X.ease(sg(el, 0.1,0.3)); put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; g.save(); g.translate(-6,-34); g.rotate(-0.62); g.fillStyle = SB.hat; g.fillRect(-34,-3.4,74,6.8); g.fillStyle = SB.iron; g.fillRect(-33,-2,72,4); g.restore(); poly(g, SB.hat, [[-9,-40],[9,-40],[12,-20],[16,2],[6,3],[2,-14],[-4,3],[-22 - w, 4],[-26 - w, -8],[-14,-24]]); poly(g, SB.coat, [[-7,-38],[7,-38],[9,-20],[12,0],[7,1],[2,-18],[-6,1],[-19 - w, 1],[-22 - w, -8],[-12,-23]]); poly(g, W, [[-2,-38],[6,-38],[3,-26]]); disc(g, '#f0cca4', 2,-47,6.4,7.2); poly(g, '#e8c060', [[-6,-42],[-7,-50],[8,-51],[9,-44],[5,-48],[-2,-47]]); g.fillStyle = SB.hat; g.fillRect(-10,-54,23,3.4); poly(g, SB.hat, [[-6,-53],[-7,-69],[10,-69],[9,-53]]); poly(g, '#5078b8', [[-6,-54],[-6.4,-58],[9.4,-58],[9,-54]]); g.strokeStyle = SB.iron; g.lineWidth = 1.6; ell(g, -1,-61,3,2.6); g.stroke(); ell(g, 5,-61,3,2.6); g.stroke(); bf(g, SB.coat, [[6,-34],[18,-30 - q * 6],[28,-34 - q * 8]], 3.8); for (i = 0; i < 3; i++) { g.globalAlpha = a * (i ? 1 : 0.6); g.fillStyle = [SB.deep, SB.fire, SB.mid][i]; pts(g, [[24,-36 - q * 8],[24 + i, -52 + i * 5 - hs(i + k, 2) * 9],[30,-44 - q * 6],[36 - i, -58 + i * 6 - hs(i + k, 4) * 8],[36,-34 - q * 8],[30,-26 - q * 8]]); g.fill(); } });
} });
X.kind('sabo_drake', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 불로 된 용의 머리: 뿔과 갈기, 크게 벌린 턱이 덮쳐 다문다
  var el = f * p.dur, u = X.ease(sg(el, 0, p.go)), bt = X.ease(sg(el, p.go - 0.08, p.go + 0.03)), a = min(1, f * 8) * (1 - sg(f, 0.66,1)), k = kn(V, el, 16), s = p.s, i, X1 = x - s * (88 * (1 - u)), Y1 = y - 16 - 62 * (1 - u), jw = 0.62 * (1 - bt * 0.92); put(g, X1, Y1, s * p.sz, p.sz, 0.5 * (1 - u * 0.75), function () { g.fillStyle = SB.deep; g.globalAlpha = a * 0.85; for (i = 0; i < 7; i++) { pts(g, [[-18,-30 + i * 9],[-78 - hs(i + k, 3) * 40,-52 + i * 14],[-14,-20 + i * 9]]); g.fill(); } [[SB.ink, 5,0.4],[SB.deep, 2.6,1],[SB.fire, 0,1],[SB.mid, -3.4,1]].forEach(function (m) { var e = m[1]; g.globalAlpha = a * m[2]; g.save(); g.rotate(jw * 0.8); poly(g, m[0],[[-22 - e, 2],[-14,16 + e],[10,19 + e],[38,13 + e],[50 + e, 5],[46,2 - e * 0.4],[20,6 - e * 0.4],[0,3 - e * 0.4]]); g.restore(); g.save(); g.rotate(-jw * 0.55); poly(g, m[0],[[-24 - e, 4],[-32 - e, -8],[-22,-14 - e],[-46 - e * 2,-34 - e],[-14,-28 - e],[-24 - e, -52 - e * 2],[4,-30 - e],[16,-20 - e],[34,-22 - e],[44,-15 - e],[58 + e, -10 - e],[62 + e, -2],[56,3 + e * 0.4],[20,1 + e * 0.4],[0,4 + e * 0.4]]); g.restore(); }); g.globalAlpha = a; g.fillStyle = SB.hot; g.save(); g.rotate(-jw * 0.55); for (i = 0; i < 5; i++) { pts(g, [[54 - i * 9,1],[50 - i * 9,13 - i],[47 - i * 9,1]]); g.fill(); } poly(g, W, [[8,-18],[24,-13],[12,-11]]); g.fillStyle = SB.ink; g.fillRect(15,-15.4,3,3.6); disc(g, SB.ink, 54,-7.6,2); g.restore(); g.save(); g.rotate(jw * 0.8); g.fillStyle = SB.hot; for (i = 0; i < 4; i++) { pts(g, [[45 - i * 10,4],[42 - i * 10,-7],[38 - i * 10,5]]); g.fill(); } g.restore(); }); g.globalAlpha = 1;
} });
X.kind('sabo_burn', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 움킨 자리에서 터지는 발톱 자국 모양의 불
  var o = out(f * 3.6), a = f > 0.45 ? (1 - f) / 0.55 : 1, i, z, k = V.calmN ? 0 : f * p.dur * 14; y += 5; [[SB.deep, 1.25,0.6],[SB.fire, 1,1],[SB.mid, 0.68,1],[SB.hot, 0.38,1]].forEach(function (m) { g.globalAlpha = a * m[2]; g.fillStyle = m[0]; for (i = 0; i < 5; i++) { z = (i - 2) / 2; var h = p.r * (1.5 - Math.abs(z) * 0.55) * o * m[1], w = p.r * 0.24 * m[1], X1 = x + z * p.r * 0.7, bd = z * p.r * 0.55 + sin(k + i) * 3; g.beginPath(); g.moveTo(X1 - w, y); g.quadraticCurveTo(X1 - w * 1.4 + bd * 0.2, y - h * 0.5, X1 + bd, y - h); g.quadraticCurveTo(X1 + w * 0.6 + bd * 0.4, y - h * 0.4, X1 + w, y); g.quadraticCurveTo(X1, y + w * 0.9, X1 - w, y); g.fill(); } }); g.globalAlpha = 1;
} });
function sabo(sid, big) {
  var B = big ? [0.34,0.47,0.6,1.16] : [0.34,0.47,0.6,1], n = B.length - 1;
  U.combo(sid, { beats: B, w: big ? [1,1,1,1.9] : [1,1,1,1.5], k: big ? 1.283 : 1.352, desc: big ? '용의 발톱 같은 불의 손을 세 번 날리고, 불의 용이 적 셋을 삼킨다. 모두 더해 260%와 화상 8초. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' : '용의 발톱 같은 불의 손으로 적 셋을 네 번 할퀴어 모두 더해 200%와 화상 6초. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 형제에게서 이어받은 불이다. 약점: 체력이 60%보다 낮은 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
  reg(sid, 'sabo', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, Q = marks(c), M = mid(Q, c); c.dim(big ? 1.6 : 1.3).castPose(SB.fire).sfx('fire').fx('sabo_man', { x: o[0], y: o[1], s: s, sz: big ? 1.05 : 0.92, dur: B[n] + 0.1 }); B.slice(0, n).forEach(function (t, i) { c.at(t - 0.18, function () { var q = marks(c)[i % max(1, Q.length)] || Q[0]; c.sfx('fire').fx('sabo_claw', { x: o[0] + s * 1.2, y: o[1] - 0.8, tid: q[2], lx: q[0], ly: q[1], x1: q[0], y1: q[1], sz: 0.72, go: 0.18, dur: 0.46 }); }); }); c.at(B[n] - 0.36, function () { M = mid(marks(c), c); c.sfx('fireRoar'); if (big) c.fx('sabo_drake', { x: M[0], y: M[1], x1: c.cx, y1: c.cy, s: s, sz: 1.35, go: 0.36, dur: 0.95 }); else c.fx('sabo_claw', { x: o[0] + s * 0.6, y: o[1] - 2.4, x1: M[0], y1: M[1], sz: 1.45, go: 0.36, dur: 0.78 }); }); },
    beat: function (c, i, last) {
      var Q = marks(c), M = mid(Q, c); if (!last) { c.sfx('punch').shake(0.16); Q.slice(0,4).forEach(function (q, j) { c.fx('sabo_burn', { x: q[0], y: q[1], r: j === i % Q.length ? 15 : 10, dur: 0.36 }); c.burst(q[0], q[1],[SB.fire, SB.mid, SB.ink], 3, { spd: 90, up: 50, life: 0.4, size: 2 }); }); c.light(M[0], M[1], 36, SB.fire, 0.6,0.2); return; }
      c.boom('boom').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash(SB.mid, big ? 0.1 : 0.07).light(M[0], M[1], 44, SB.fire, 0.85,0.6); if (big) c.wash(SB.fire, 0.1,0.8); Q.slice(0,4).forEach(function (q) { c.fx('sabo_burn', { x: q[0], y: q[1], r: big ? 24 : 18, dur: big ? 0.8 : 0.62 }); bits(c, q[0], q[1],[SB.fire, SB.mid, SB.ink], big ? 6 : 4); }); [-0.5,0,0.5].forEach(function (d) { c.fx('uf_scar', { x: M[0] - 2.6, y: M[1] + 0.5 + d, a: 0.12 + d * 0.2, len: 84, w: 2.2, c: SB.ink, c2: SB.fire, grow: 0.1, dur: 2.3 }); });
    } });
}

// 징베. 연타 수와 피해는 기존대로 둔다. 깨진 기와와 물 상어는 breaker.js에서 그린다.
function jinb(sid, big) {
  var B = big ? [0.44,0.62,0.8,1.36] : [0.44,0.66,1.1];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,1.9], k: big ? 1.18 : 1.16, desc: big ? '정권 한 번에 물의 울림이 세 겹으로 번지고, 물 상어들이 솟아 문다. 둘레 3칸 적에게 모두 더해 280%. 마지막에 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' : '정권 한 번에 기와가 깨지고, 물의 울림이 세 번 번진다. 둘레 3칸 적에게 모두 더해 210%. 마지막에 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
}

// ───────── 샬롯 카타쿠리 · 떡 고리에서 떨어지는 쫀득한 주먹 셋 / 땅까지 떡이 되어 일어선다 ─────────
var KT = { mochi: '#fbf4ea', shade: '#dcc8bc', line: '#8c6c64', ink: '#2a2028', haki: '#3a2c3c', hakiL: '#7c6884', scarf: '#d8d0c8', hair: '#a83050', skin: '#e8b890', jam: '#e05878' };
function gob(g, C, L) { g.fillStyle = C; puffs(g, L); }
X.kind('kata_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 입을 가린 두툼한 목도리, 팔짱을 낀 큰 사람
  var el = f * p.dur, a = 0.95 * min(1, f * 7) * min(1, (1 - f) * 6), w = V.calmN ? 0 : sin(el * 4) * 2, i; put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, KT.ink, [[-9,-30],[-13,4],[-3,4],[0,-20],[4,4],[14,4],[10,-30]]); poly(g, '#4a3c48', [[-7,-30],[-10,1],[-5,1],[0,-24],[6,1],[11,1],[8,-30]]); poly(g, KT.ink, [[-12,-28],[12,-28],[19,-58],[-19,-58]]); poly(g, KT.skin, [[-10,-30],[10,-30],[16,-56],[-16,-56]]); poly(g, KT.ink, [[-16,-57],[-7,-57],[-4,-31],[-11,-29]]); poly(g, KT.ink, [[16,-57],[7,-57],[4,-31],[11,-29]]); g.fillStyle = KT.jam; g.fillRect(-2,-52,1.6,20); g.fillRect(1,-50,1.6,16); bf(g, KT.ink, [[-17,-54],[-21,-42],[4,-40]], 5.4); band(g, [[17,-54],[21,-43],[-4,-44]], 5.4); bf(g, KT.skin, [[-17,-54],[-20,-42],[4,-40]], 4); band(g, [[17,-54],[20,-43],[-4,-44]], 4); gob(g, KT.ink, [[-13,-60,7.6],[-4,-58,8.6],[6,-58,8.6],[14,-60,7.6]]); gob(g, KT.scarf, [[-13,-60,6.2],[-4,-58,7.2],[6,-58,7.2],[14,-60,6.2]]); poly(g, KT.scarf, [[-14,-58],[-26 - w, -46],[-24 - w * 2,-28],[-18 - w, -30],[-12,-50]]); disc(g, KT.skin, 1,-70,7.6,8); poly(g, KT.hair, [[-8,-70],[-9,-80],[-2,-84],[3,-80],[9,-84],[11,-74],[6,-76],[-2,-76]]); g.fillStyle = KT.jam; g.fillRect(3,-71.6,4.4,2); g.fillRect(-4,-71.6,3.4,2); gob(g, KT.scarf, [[-6,-64,5],[2,-63,5.6],[9,-64,4.6]]); });
} });
// 떡을 늘이고 접는 손과 땅은 knead.js에서 박자마다 그린다.

edw('w_edward', false); edw('w_edward_x', true); erw('w_erwin', false); erw('w_erwin_x', true); rein('w_reiner', false); rein('w_reiner_x', true); hang('w_hange', false); hang('w_hange_x', true);
sabo('w_sabo', false); sabo('w_sabo_x', true); jinb('w_jinbe', false); jinb('w_jinbe_x', true);
})();
