// 명품 필살기 (r): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   몸짓과 도구의 실루엣이 먼저다: 채찍 팔, 일어서는 거인, 갈라지는 하늘, 사슬. 조각에 k 라는 칸을 주지 않는다 (fx 가 덮어쓴다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, W = '#ffffff', u01 = U.u01, out = U.out;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q; if (n < 1) return;
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리

// 가시 채찍과 거꾸로 매달린 누각은 thornvault.js에서 그린다.
// 원래 솟아오르던 몸통을 그대로 쓰고 팔의 관절만 새 공성추와 맞춘다.
var ER = { ink: '#2a140e', skin: '#b87450', dark: '#7c4430', lit: '#e0a07a', hair: '#1e1614', eye: '#7cffb0', tooth: '#f4ead8' };
U.ramBody = function (g, raised) {
  var i;
  poly(g, ER.ink, [[-30,8],[-36,-40],[-54,-76],[-46,-96],[-14,-104],[14,-104],[46,-96],[54,-76],[36,-40],[30,8]]); poly(g, ER.skin, [[-27,8],[-33,-42],[-50,-76],[-43,-93],[-12,-101],[12,-101],[43,-93],[50,-76],[33,-42],[27,8]]); poly(g, ER.lit, [[-42,-88],[-6,-92],[-4,-70],[-22,-62],[-40,-70]]); poly(g, ER.lit, [[42,-88],[6,-92],[4,-70],[22,-62],[40,-70]]); g.fillStyle = ER.dark; for (i = 0; i < 3; i++) { g.fillRect(-15,-52 + i * 15,13,3); g.fillRect(2,-52 + i * 15,13,3); } g.fillRect(-1.2,-92,2.4,92); poly(g, ER.dark, [[-33,-42],[-24,-52],[-21,-20],[-28,0]]); poly(g, ER.dark, [[33,-42],[24,-52],[21,-20],[28,0]]);
  poly(g, ER.hair, [[-22,-100],[-25,-124],[-20,-142],[-6,-152],[10,-151],[22,-140],[26,-122],[22,-98],[15,-108],[-15,-108]]); poly(g, ER.skin, [[-15,-134],[-10,-142],[10,-142],[16,-134],[15,-114],[8,-103],[-7,-103],[-14,-114]]); poly(g, ER.hair, [[-17,-132],[-13,-146],[0,-148],[14,-146],[18,-130],[11,-138],[4,-132],[-2,-140],[-9,-131]]); poly(g, ER.ink, [[-13,-131],[-2,-127],[-2,-123],[-12,-125]]); poly(g, ER.ink, [[13,-131],[2,-127],[2,-123],[12,-125]]); disc(g, ER.eye, -7,-126.6,2.6,2); disc(g, ER.eye, 7,-126.6,2.6,2); var jw = raised ? 5 : 0; poly(g, ER.ink, [[-12,-118],[12,-118],[10,-107 + jw],[-10,-107 + jw]]); g.fillStyle = ER.tooth; for (i = 0; i < 6; i++) { g.fillRect(-10.6 + i * 3.6,-117,2.8,3.6); g.fillRect(-9.4 + i * 3.2,-110.6 + jw, 2.4,3); } poly(g, ER.dark, [[-2,-124],[2,-124],[3,-119],[-3,-119]]);
};
// 공성추와 아군의 갑옷은 keelplate.js에서 그린다.
function eren(sid, big) {
  var B = big ? [0.56,0.78,1.0,1.5] : [0.56,0.8,1.24];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.4] : [1,1,1.9], k: big ? 1.225 : 1.195, desc: big ? '커다란 두 팔에 공성추를 단다. 둘레 2칸 적을 세 번 후려치고 두 주먹으로 내리찍어 모두 더해 230%, 마지막에 2칸 밀어낸다. 둘레 4칸 아군의 상태 이상을 풀고 공격 +30%, 방어 +15% (14초). 약점: 거인의 힘을 쓴 값으로 받는 회복이 30% 적다.' : '거인의 두 팔이 솟는다. 둘레 2칸 적을 두 번 후려치고 두 주먹으로 내리찍어 모두 더해 180%, 마지막에 밀어낸다. 둘레 3칸 아군의 상태 이상을 풀고 공격 +20% (12초). 약점: 거인의 힘을 쓴 값으로 받는 회복이 30% 적다.' });
}

// ───────── 게토 스구루 · 부리던 저주의 영들이 소용돌이로 한 점에 모인다 / 우즈마키 ─────────
var GT = { ink: '#0e0a18', body: '#4a3470', lit: '#8a68c0', pale: '#e8dcf8', eye: '#ffe05a', gum: '#c23a5c', teal: '#2e6a6c', moss: '#6a7038', robe: '#1c1830', sash: '#d8b048', skin: '#f0d0b0' };
function ghost(g, t, a, C, jw) {      // 저주의 영 셋: 0 = 이빨 물고기, 1 = 눈이 셋인 구더기, 2 = 뿔 난 얼굴 (앞이 +x)
  g.globalAlpha = a; if (t === 0) { poly(g, GT.ink, [[24,-4],[10,-14],[-10,-12],[-22,-4],[-36,-14],[-32,0],[-36,13],[-22,5],[-10,13],[8,14],[20,7],[6,1]]); poly(g, C, [[21,-4.4],[9,-11.6],[-9,-10],[-22,-1],[-32,-9],[-29,0],[-32,9],[-22,3],[-9,10],[7,11],[15,7],[2,1]]); g.fillStyle = GT.pale; g.beginPath(); for (var i = 0; i < 5; i++) { g.moveTo(20 - i * 4,-3 + i * 0.7); g.lineTo(18 - i * 4,3 + i * 0.6 - jw); g.lineTo(16 - i * 4,-2 + i * 0.7); g.moveTo(17 - i * 3,7 - i); g.lineTo(15 - i * 3,1.6 - i * 0.4 + jw); g.lineTo(13.6 - i * 3,6 - i); } g.fill(); disc(g, GT.eye, 8,-7,3); disc(g, GT.ink, 9,-7,1.2); }
  else if (t === 1) { g.fillStyle = GT.ink; puffs(g, [[14,0,12],[2,2,11],[-10,0,9.6],[-20,3,7.6],[-29,1,5.4]]); g.fillStyle = C; puffs(g, [[14,0,10],[2,2,9],[-10,0,7.6],[-20,3,5.8],[-29,1,3.6]]); [[17,-5],[10,-3],[19,2]].forEach(function (q) { disc(g, W, q[0], q[1], 3); disc(g, GT.gum, q[0] + 0.8, q[1], 1.4); }); poly(g, GT.gum, [[22,5],[10,5],[12,9 + jw],[18,9 + jw]]); }
  else { poly(g, GT.ink, [[-14,-10],[-20,-26],[-6,-16],[6,-17],[18,-27],[16,-10],[18,4],[8,16],[-8,16],[-17,4],[-30,12],[-26,0],[-36,-4],[-20,-6]]); poly(g, C, [[-12,-9],[-16,-20],[-6,-13],[6,-14],[15,-21],[13,-9],[15,3],[7,13],[-7,13],[-14,3]]); poly(g, GT.eye, [[-9,-5],[-2,-2],[-8,0]]); poly(g, GT.eye, [[10,-5],[3,-2],[9,0]]); poly(g, GT.ink, [[-8,4],[9,4],[5,11 + jw],[-4,11 + jw]]); g.fillStyle = GT.pale; g.fillRect(-6,4,3,3); g.fillRect(-1,4,3,3); g.fillRect(4,4,3,3); }
}
X.kind('geto_swirl', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 사방의 영들이 나선을 그리며 빨려 든다
  var el = f * p.dur, i, n = p.n, C = [GT.body, GT.moss, GT.teal, GT.gum], q, b, r, a, u, j, P, X1, Y1, sp = p.s; y -= p.h; for (i = 0; i < n; i++) { q = sg(el, (i % 3) * 0.05, p.go * (0.82 + (i % 4) * 0.06)); if (q <= 0 || q >= 1) continue; q *= q * 0.6 + 0.4; a = min(1, el * 6 - (i % 3) * 0.2) * min(1, (1 - q) * 6); b = i / n * PI * 2 + sp * q * 5.4; r = p.r * (1 - q); P = []; for (j = 0; j <= 6; j++) { u = max(0, q - (1 - j / 6) * 0.16); var c = i / n * PI * 2 + sp * u * 5.4, d = p.r * (1 - u); P.push([x + cos(c) * d, y + sin(c) * d * 0.62]); } g.globalAlpha = max(0, a) * 0.55; g.fillStyle = C[i % 4]; band(g, P, function (v) { return 7 * v * p.sz; }); X1 = x + cos(b) * r; Y1 = y + sin(b) * r * 0.62; var dx = P[6][0] - P[5][0], fl = dx < 0 ? -1 : 1, z = p.sz * (0.5 + 0.5 * (1 - q)); put(g, X1, Y1, fl * z, z, Math.atan2(P[6][1] - P[5][1], Math.abs(dx) + 0.01) * 0.7, function () { ghost(g, i % 3, max(0, a), C[i % 4], V.calmN ? 1 : 2 * Math.abs(sin(el * 12 + i))); }); }
  r = p.core * out(el / p.go); [[GT.lit, 1.5,0.35],[GT.ink, 1.12,1],[GT.body, 0.9,1]].forEach(function (m) { g.globalAlpha = m[2]; disc(g, m[0], x, y, r * m[1]); }); for (i = 0; i < 3; i++) { P = []; for (j = 0; j <= 7; j++) { u = j / 7; b = i * 2.1 + sp * ((V.calmN ? 0 : el * 13) - u * 3.4); P.push([x + cos(b) * r * u, y + sin(b) * r * u]); } g.globalAlpha = 1; g.fillStyle = i ? GT.lit : GT.pale; band(g, P, function (v) { return r * 0.14 * sin(PI * v) + 0.3; }); } g.globalAlpha = 1;
} });
X.kind('geto_burst', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뭉친 것이 터져 나오는 굵은 나선. 결마다 눈이 떠 있다
  var o = out(f * 2.6), a = f > 0.45 ? (1 - f) / 0.55 : 1, r = p.r * o, i, j, u, b, P, k = p.s * (V.calmN ? 0.5 : f * p.dur * 7), n = 5; for (i = 0; i < n; i++) { P = []; for (j = 0; j <= 10; j++) { u = j / 10; b = i * PI * 2 / n + k + p.s * u * 2.6; P.push([x + cos(b) * r * u, y - 4 + sin(b) * r * u * 0.64]); } [[GT.ink, 0.25],[i % 2 ? GT.body : GT.teal, 0.19],[GT.lit, 0.07]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; band(g, P, function (v) { return r * m[1] * Math.pow(sin(PI * min(1,0.08 + v * 0.92)), 0.8) * (1 - f * 0.5) + 0.2; }); }); if (!p.lean) [5,8].forEach(function (z) { disc(g, W, P[z][0], P[z][1], 3.6 * (1 - f * 0.4)); disc(g, GT.gum, P[z][0], P[z][1], 1.7); }); } g.globalAlpha = a; disc(g, GT.pale, x, y - 4, r * 0.17 * (1 - f)); g.globalAlpha = 1;
} });
X.kind('geto_man', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 넓은 소매를 든 스님 옷의 그림자
  var el = f * p.dur, a = 0.95 * min(1, f * 7) * min(1, (1 - f) * 6), up = X.ease(sg(f, 0.05,0.3)), w = V.calmN ? 0 : sin(el * 4) * 2; put(g, x, y + 7, p.s * p.sz, p.sz, 0, function () { g.globalAlpha = a; poly(g, GT.robe, [[-9,-46],[9,-46],[13,-20],[18 + w, 3],[-19 + w, 3],[-13,-20]]); poly(g, GT.sash, [[-9,-46],[-3,-46],[13,-14],[13,-7],[-4,-24],[-12,-32]]); poly(g, '#8a6a28', [[-4,-40],[11,-14],[12,-11],[-6,-34]]); poly(g, GT.robe, [[6,-45],[18,-48 - up * 8],[30,-56 - up * 14],[34,-40 - up * 8],[28,-24],[10,-32]]); poly(g, GT.robe, [[-7,-45],[-18,-36],[-23,-18],[-12,-16],[-6,-30]]); disc(g, GT.skin, 32,-54 - up * 14,3.8); disc(g, GT.skin, 0,-54,6.6,7.6); poly(g, GT.ink, [[-7,-52],[-9,-62],[0,-67],[8,-62],[7,-57],[2,-61],[-2,-50],[-7,-40],[-11,-36]]); disc(g, GT.ink, -3,-67,4.6,4); g.fillStyle = GT.ink; g.fillRect(2,-55,4,1.2); });
} });
// 소환과 공격 박자는 bonewake.js에서 실제 사건에 맞춘다.

// linkshift.js에 이어지는 눈빛.
var KP = { red: '#f02a3c', deep: '#6a0c1c', lit: '#ff9a90', ink: '#160c14', steel: '#c8d4e4', shade: '#6a788e', core: '#f8fcff', gold: '#f0c860', white: '#f6eef0' };
X.kind('kura_eyes', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에서 뜨이는 붉은 두 눈
  var o = X.ease(sg(f, 0.04,0.22)) * (1 - X.ease(sg(f, 0.86,1))), a = min(1, f * 8) * min(1, (1 - f) * 8), s, r = p.r; g.globalAlpha = a * 0.55; g.fillStyle = KP.ink; g.beginPath(); g.ellipse(x, y, r * 3.3, r * 1.15,0,0, PI * 2); g.fill(); for (s = -1; s <= 1; s += 2) put(g, x + s * r * 1.5, y, s, 1,0.1, function () { function lid(m) { g.beginPath(); g.moveTo(-r * 1.02 * m, r * 0.16); g.quadraticCurveTo(-r * 0.2, -r * 0.84 * o * m, r * 1.12 * m, -r * 0.14); g.quadraticCurveTo(r * 0.2, r * 0.66 * o * m, -r * 1.02 * m, r * 0.16); g.closePath(); } g.globalAlpha = a; g.fillStyle = KP.deep; lid(1.16); g.fill(); g.fillStyle = KP.white; lid(1); g.fill(); g.save(); lid(1); g.clip(); disc(g, KP.deep, 0, -r * 0.05, r * 0.54); disc(g, KP.red, 0, -r * 0.05, r * 0.47); g.fillStyle = KP.lit; for (var i = 0; i < 8; i++) { g.save(); g.translate(0, -r * 0.05); g.rotate(i * PI / 4 + (V.calmN ? 0 : f * 1.6)); pts(g, [[r * 0.2, -r * 0.04],[r * 0.42,0],[r * 0.2, r * 0.04]]); g.fill(); g.restore(); } disc(g, KP.ink, 0, -r * 0.05, r * 0.19); disc(g, W, r * 0.17, -r * 0.24, r * 0.1); g.restore(); g.strokeStyle = KP.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(-r * 1.1, r * 0.18); g.quadraticCurveTo(-r * 0.2, -r * 0.94 * o, r * 1.26, -r * 0.24); g.stroke(); g.lineWidth = 2.4; g.beginPath(); g.moveTo(-r * 0.9, -r * 0.74 * o - r * 0.1); g.lineTo(r * 1.1, -r * 1.06 * o); g.stroke(); });
} });

eren('w_spartacus', false); eren('w_spartacus_x', true);
})();
