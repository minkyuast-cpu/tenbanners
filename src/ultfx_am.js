// 명품 필살기 (am): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   원작의 얼굴과 몸은 옮기지 않는다: 물건, 그림자, 동작으로 그 사람을 읽힌다. 글자와 상표도 없다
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
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리
// 역광 그림자: 모양들을 먼저 빛나는 테로, 다음에 어둡게 채운다. S = [['p', 점들] · ['d', x, y, a, b] · ['l', 점들, 굵기]]
function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = Math.abs(c.cx - c.ux) > 0.01 ? (c.cx < c.ux ? -1 : 1) : c.u && c.u.face < 0 ? -1 : 1; }
function marks(c) { var Q = []; (c.ids || []).forEach(function (id) { var p = c.pos(id); if (p) Q.push([p[0], p[1], id]); }); return Q.length ? Q : (c.tiles || []).map(function (t) { return [t[0], t[1], null]; }); }      // 맞는 이들의 지금 자리
     // 화면의 우리 편
function bits(c, x, y, C, n, o) { c.burst(x, y, C, n, o || { spd: 120, up: 60, grav: 160, life: 0.55, size: 2.1 }); }
function trail(Q, n) { var P = [], i, j, t, a, b, d, e; for (i = 0; i < Q.length - 1; i++) { a = Q[max(0, i - 1)]; b = Q[i]; d = Q[i + 1]; e = Q[min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { t = j / n; P.push([0,1].map(function (k) { return 0.5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t * t * t); })); } } P.push(Q[Q.length - 1].slice(0,2)); return P; }      // 점들을 매끈한 길로
function at(P, u) { var i = min(P.length - 2, max(0, Math.floor(u))), z = u - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * z, P[i][1] + (P[i + 1][1] - P[i][1]) * z]; }
function reg(sid, id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg(sid, o); }
     // 뭉게구름 한 덩어리


// 한 발의 피해와 설명은 그대로 두고, 조준부터 총성이 잦아들 때까지는 longglass.js에서 그린다.
function akaif(sid, big) {
  var T = big ? 1.24 : 0.9;
  U.combo(sid, { beats: [T], w: [1], k: 1, desc: big ? '달 너머 먼 곳에서 숨을 멎고 쏜다. 2~9칸의 적에게 320%. 12초 동안 표식(+30%)과 공격 −40%, 게이지를 50 깎는다. 둘레 2칸 아군의 방어 +20% (12초). 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' : '숨을 멎고 겨눈 뒤, 2~9칸 밖의 적을 저격한다. 260%, 12초 동안 표식(받는 피해 +25%), 10초 동안 공격 −30%, 게이지를 40 깎는다. 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' });
}

// 텐텐의 타격 배율과 설명. 두루마리와 표식은 spindle.js가 실제 타격을 읽어 그린다.
function tent(sid, big) {
  var B = big ? [0.56,0.72,0.88,1.44] : [0.56,0.74,0.92,1.12];
  U.combo(sid, { beats: B, w: big ? [1,1,1,3] : [1,1,1,1.6], k: big ? 1.35 : 1.42, desc: big ? '두루마리에서 무기를 세 번 쏟고, 적마다 붙은 꼬리표를 한꺼번에 터뜨린다. 적 다섯에게 모두 더해 200%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 6초 동안 화상. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' : '두루마리 둘을 쌍룡처럼 펼쳐 무기를 네 번 쏟는다. 적 다섯에게 모두 더해 160%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' });
}

// ───────── 타이그리스 · 줄무늬 앞발이 왼쪽, 오른쪽, 그리고 위에서 / 호랑이 그림자가 포개지며 철나무가 결대로 쪼개진다 ─────────
var TG = { ink: '#28140c', fur: '#f08428', furD: '#c05814', belly: '#fff0d0', pad: '#ffb0a0', cuff: '#a82430', gold: '#ffd458', hot: '#fff4c8', wood: '#6c4028', woodL: '#a8704c', core: '#e8b888', leaf: '#5c9c48' };
function tpaw(g) {      // 옆으로 뻗은 앞발 (끝이 +x)
  pk(g, TG.ink, TG.fur, [[-60,-13],[-16,-11],[-16,12],[-60,16]], 3); poly(g, TG.furD, [[-59,8],[-16,5],[-16,11],[-59,14]]); g.fillStyle = TG.ink; [-52,-40,-28].forEach(function (q) { pts(g, [[q, -13],[q + 6,-12.6],[q + 5,2],[q + 2,5]]); g.fill(); pts(g, [[q + 5,15],[q + 10,14],[q + 8,7]]); g.fill(); }); pk(g, TG.ink, TG.cuff, [[-20,-13],[-12,-12],[-12,12],[-20,14]], 2.4); bf(g, TG.gold, [[-16,-12],[-16,12]], 1); pk(g, TG.ink, TG.fur, [[-13,-11],[0,-17],[16,-16],[25,-9],[26,8],[18,16],[0,16],[-13,11]], 3); poly(g, TG.belly, [[8,-14],[16,-14],[23,-8],[24,7],[17,14],[9,14],[14,0]]); g.strokeStyle = TG.ink; g.lineWidth = 2; g.beginPath(); for (var i = 0; i < 3; i++) { g.moveTo(14,-7.5 + i * 7.6); g.lineTo(25.4,-6.6 + i * 6.8); } g.stroke(); poly(g, TG.ink, [[-7,-15],[-2,-17],[-1,-6]]); poly(g, TG.ink, [[2,-17],[6,-17],[5,-8]]);
}
X.kind('tg_paw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 짧고 곧게 꽂히는 앞발. 닿는 자리에 별 모양 충격
  var q = U.follow(V, p), el = f * p.dur, u = X.ease(sg(el, 0,0.09)), t = X.ease(sg(f, 0.5,1)), a = min(1, (1 - f) * 5), D = (1 - u) * 60 + t * 22 + 16; U.frame(g, q[0], q[1] - 8, p.a, function () { if (u < 1) { g.globalAlpha = 0.7; bf(g, TG.gold, [[-130,0],[-D, 0]], function (v) { return 13 * v; }); } g.globalAlpha = a; g.save(); g.translate(-D, 0); g.scale(p.sz, p.sz * (cos(p.a) < 0 ? -1 : 1)); tpaw(g); g.restore(); if (u >= 1) { var z = sg(el, 0.09,0.3); g.globalAlpha = 1 - z; g.save(); g.scale(0.7,1); [[TG.gold, 1],[W, 0.55]].forEach(function (m) { g.fillStyle = m[0]; g.beginPath(); for (var i = 0; i < 14; i++) { var b = i * PI / 7, r = (15 + z * 18) * m[1] * (i % 2 ? 0.5 : 1); g[i ? 'lineTo' : 'moveTo'](14 + cos(b) * r, sin(b) * r); } g.fill(); }); g.restore(); } }); g.globalAlpha = 1;
} });
X.kind('tg_slam', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 위에서 내려찍는 큰 앞발과 발톱 자국 넷
  var q = U.follow(V, p), el = f * p.dur, u = sg(el, 0, p.go), d = u * u, a = min(1, f * 9) * min(1, (1 - f) * 5), t = sg(el, p.go, p.go + 0.24), i; put(g, q[0], q[1] + 2 - (1 - d) * 92, p.sz * (1 + (t && t < 1 ? 0.1 * (1 - t) : 0)), p.sz, 0, function () { g.globalAlpha = a; g.rotate(PI / 2); g.translate(-22,0); tpaw(g); }); if (t) { g.globalAlpha = 1 - sg(f, 0.6,1); for (i = 0; i < 4; i++) U.frame(g, q[0] + (i - 1.5) * 15 * p.sz, q[1] + 6, PI / 2 + (i - 1.5) * -0.16, function () { var l = 30 * p.sz * out(t * 1.4); g.fillStyle = TG.ink; U.lens(g, -l * 0.5, l, 5); g.fill(); g.fillStyle = TG.gold; U.lens(g, -l * 0.4, l * 0.9,2.8); g.fill(); }); } g.globalAlpha = 1;
} });
X.kind('tg_tiger', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에 어리는 호랑이의 그림자. 웅크렸다가 앞발을 치켜든다
  var el = f * p.dur, a = 0.92 * min(1, f * 5) * min(1, (1 - f) * 5), u = X.ease(sg(el, 0.1, p.go - 0.05)), q = X.ease(sg(el, p.go - 0.08, p.go + 0.04)), i; put(g, x - p.s * 14, y + 4, p.s * p.sz, p.sz, u * -0.1 + q * 0.16, function () { g.globalAlpha = a; sil(g, [['p', [[-36,0],[-38,-26],[-22,-46 - u * 10],[6,-52 - u * 14],[22,-40 - u * 14],[20,-16],[6,0]]],['d', 24,-56 - u * 15,15,13.4],['p', [[12,-64 - u * 15],[11,-79 - u * 15],[21,-68 - u * 15]]],['p', [[28,-68 - u * 15],[36,-78 - u * 15],[37,-63 - u * 15]]],['p', [[32,-56 - u * 15],[44,-51 - u * 15],[42,-45 - u * 15],[30,-44 - u * 15]]],['l', [[14,-40 - u * 12],[34,-36 - u * 40 + q * 44],[52,-44 - u * 54 + q * 90]], 6],['l', [[-34,-8],[-54,-14],[-62,-32],[-54,-46]], 3.6]], TG.ink, TG.gold, 1.8); g.fillStyle = TG.fur; for (i = 0; i < 5; i++) { pts(g, [[-28 + i * 10,-36 - i * 4 - u * i * 2.4],[-23 + i * 10,-38 - i * 4 - u * i * 2.4],[-26 + i * 9,-14 - i * 2]]); g.fill(); } poly(g, TG.gold, [[27,-60 - u * 15],[36,-58 - u * 15],[28,-55.6 - u * 15]]); }); g.globalAlpha = 1;
} });
X.kind('tg_tree', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쇠처럼 단단한 나무둥치. 결을 따라 금이 가다 두 쪽으로 쪼개진다
  var el = f * p.dur, up = X.ease(sg(el, 0,0.12)), q = X.ease(sg(el, p.go, p.go + 0.42)), a = min(1, f * 12) * min(1, (1 - f) * 4), i, s, c = sg(el, 0.14, p.go), H = 78 * up, J = [[0,0],[3,-14],[-4,-30],[4,-46],[-2,-62],[1,-78]]; for (s = -1; s <= 1; s += 2) put(g, x + s * q * 10, y + 6,1,1, s * q * 0.78, function () { g.globalAlpha = a; var P = J.map(function (v) { return [v[0], v[1] / 78 * H]; }), O = [[s * 18, -H - 3],[s * 14, -H * 0.6],[s * 16, -H * 0.2],[s * 24,2]]; pk(g, TG.ink, TG.wood, P.concat(O), 3); if (q) { pts(g, P.concat(P.map(function (v) { return [v[0] + s * 5, v[1]]; }).reverse())); g.fillStyle = TG.core; g.fill(); } g.strokeStyle = TG.woodL; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 2; i++) { g.moveTo(s * (8 + i * 4), -H * 0.95); g.lineTo(s * (7 + i * 4), -H * 0.55); g.lineTo(s * (10 + i * 5), -4); } g.stroke(); }); if (!q && c) { g.globalAlpha = a; bf(g, TG.hot, J.slice(0,2 + Math.floor(c * 4)).map(function (v) { return [x + v[0], y + 6 + v[1]]; }), 1.8); } if (q && q < 1) for (i = 0; i < p.n; i++) { var b = -PI * (0.1 + 0.8 * i / p.n), d = 18 + q * (50 + hs(i, 3) * 30); g.globalAlpha = 1 - q; g.save(); g.translate(x + cos(b) * d, y - 34 + sin(b) * d * 0.8 + q * q * 30); g.rotate(b + q * 6); pk(g, TG.ink, i % 2 ? TG.core : TG.woodL, [[-7,-1.8],[7,-0.6],[6,1.6],[-6,2]], 1.6); g.restore(); } g.globalAlpha = 1;
} });
function tigr(sid, big) {
  reg(sid, 'tigress', big, {
    cast: function (c) { con(c); var o = c.o, s = c.s0, q = marks(c)[0] || [c.cx, c.cy, null]; c.dim(big ? 1.4 : 1.1).castPose(TG.gold).sfx('leap'); if (big) c.fx('tg_tiger', { x: o[0], y: o[1], s: s, sz: 1.05, go: 0.6, dur: 1.1 }); c.at(0.06, function () { c.fx('tg_paw', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: c.a0 - s * 0.3, sz: big ? 0.92 : 0.84, dur: 0.32 }); }); c.at(0.26, function () { q = marks(c)[0] || q; c.fx('tg_paw', { x: q[0], y: q[1], tid: q[2], lx: q[0], ly: q[1], a: c.a0 + PI + s * 0.3, sz: big ? 0.92 : 0.84, dur: 0.32 }); }); if (big) c.at(0.32, function () { q = marks(c)[0] || q; c.fx('tg_tree', { x: q[0], y: q[1], go: 0.28, n: c.lite ? 5 : 14, dur: 1.15 }); }); c.at(0.34, function () { q = marks(c)[0] || q; c.fx('tg_slam', { x: q[0], y: q[1] - (big ? 1.4 : 0), tid: big ? null : q[2], lx: q[0], ly: q[1] - (big ? 1.4 : 0), sz: big ? 1.2 : 1.1, go: 0.26, dur: big ? 0.5 : 0.75 }); }); },
    beat: function (c, i, last) {
      var q = marks(c)[0] || [c.cx, c.cy, null], x = q[0], y = q[1]; if (!last) { c.sfx('punch').shake(0.2).stop(0.03); bits(c, x, y, [TG.gold, W], 5, { spd: 110, up: 40, grav: 90, life: 0.35, size: 2 }); return; }
      c.boom('slam').sfx(big ? 'quakeHit' : 'kick').shake(big ? 0.5 : 0.34).stop(big ? 0.1 : 0.08).flash(TG.hot, big ? 0.1 : 0.07).light(x, y, 44, TG.gold, 0.8,0.45); if (big) c.wash(TG.fur, 0.09,0.7); c.fx('crack', { x: x, y: y + 0.4, r: big ? 46 : 34, n: 11, c: TG.fur, dur: 2.4 }); bits(c, x, y, big ? [TG.woodL, TG.core, TG.leaf] : [TG.fur, TG.gold, TG.belly], big ? 20 : 13, { spd: 150, up: 90, grav: 190, life: 0.6, size: 2.6 });
    } });
}

akaif('w_akai', false); akaif('w_akai_x', true);
tent('w_tenten', false); tent('w_tenten_x', true); tigr('w_tigress', false); tigr('w_tigress_x', true);
})();
