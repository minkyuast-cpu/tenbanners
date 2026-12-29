// 명품 필살기 (aa): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   웃긴 사람들. 그림은 진지하게 훌륭해야 더 웃기다. 원작의 얼굴과 몸은 옮기지 않는다: 물건, 그림자, 동작으로. 글자와 상표도 없다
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
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function pk(g, K, C, P, w) { pts(g, P); g.lineJoin = 'round'; g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }      // 테두리가 있는 다각형
function dk(g, K, C, x, y, a, b, w) { ell(g, x, y, a, b == null ? a : b); g.lineWidth = w || 2.6; g.strokeStyle = K; g.stroke(); g.fillStyle = C; g.fill(); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리
// 역광 그림자: 모양들을 먼저 빛나는 테로, 다음에 어둡게 채운다. S = [['p', 점들] · ['d', x, y, a, b] · ['l', 점들, 굵기]]
function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
function puffs(g, L) { g.beginPath(); L.forEach(function (q) { g.moveTo(q[0] + q[2], q[1]); g.arc(q[0], q[1], max(0, q[2]), 0, PI * 2); }); g.fill(); }      // 뭉게구름 한 덩어리

// 흰 강아지와 빛줄기는 skyknot.js가 타격에 맞춰 그린다.
// 뒤집개 연타의 셈은 그대로 두고 그림은 griddle.js에서 실제 타격마다 그린다.
function spong(sid, big) {
  var B = big ? [0.34,0.48,0.62,0.76,1.42] : [0.34,0.5,0.66,1.08];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2.6] : [1,1,1,1.8], k: big ? 1.23 : 1.23, desc: big ? '뒤집개를 네 번 휘두르고, 겹겹이 떨어진 큰 햄버거로 누른다. 둘레 2칸 적에게 모두 더해 290%, 마지막에 두 칸 밀어낸다. 내 공격이 12초 동안 35% 오른다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' : '뒤집개를 세 번 휘두르고 땅까지 뒤집는다. 둘레 2칸 적에게 모두 더해 220%, 마지막에 한 칸 밀어낸다. 신이 나서 내 공격이 10초 동안 25% 오른다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
}

// 손목시계와 신발은 snapdial.js에서 실제 판정과 함께 그린다.
function conan(sid, big) {
  var B = big ? [0.92] : [0.72];
  U.combo(sid, { beats: B, w: [1], k: 1, desc: big ? '번쩍이는 신발로 찬 공이 날아가며 커진다. 6칸 안의 적 하나에게 400%. 게이지를 90 깎고 10초 동안 느리게 하며 두 칸 밀어낸다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' : '검은 그림자를 손끝으로 가리키고, 손목시계의 바늘을 쏘아 6칸 안의 적 하나에게 320%. 게이지를 70 깎고 8초 동안 느리게 한다. 맞은 사람이 대신 추리를 한다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
}

// ───────── 괴도 키드 · 하얀 망토의 활공과 부채처럼 펼친 카드 / 비둘기 떼로 흩어진다 ─────────
function kaito(sid, big) {
  var B = big ? [0.36,0.49,0.62,0.75,1.28] : [0.36,0.5,0.64,1.02];
  U.combo(sid, { beats: B, w: big ? [1,1,1,1,2] : [1,1,1,1.6], k: big ? 1.297 : 1.285, desc: big ? '달을 등지고 날며 카드를 네 번 쏘고, 비둘기 떼와 함께 흩어진다. 적 넷에게 모두 더해 230%. 마지막에 공격을 10초 동안 25% 낮추고 게이지도 30 깎는다. 나는 다른 자리로 옮긴다. 약점: 어두운 땅에서 세고 밝은 들판에서 약하다.' : '카드 총으로 적 넷의 손을 네 번 맞혀 모두 더해 180%. 무기를 놓친 적은 9초 동안 공격이 20% 낮아진다. 연기와 함께 나는 다른 자리로 옮긴다. 약점: 어두운 땅에서 세고 밝은 들판에서 약하다.' });
}
// 문에 비친 그림자는 새 빗자루와 같은 박자로 키운다. 밥상이 엎어지면 문부터 어두워진다.
var GD={ink:'#3a1c18',wood:'#a8602c'};
DS.trayShadow=function(g,p,f,V,x,y){
  var el = f * p.dur, an = sg(el, 0, p.go - 0.1), q = X.ease(sg(el, p.go - 0.12, p.go)), a = min(1, f * 7) * min(1, (1 - f) * 6), z = 0.46 + an * 0.36 + q * 0.14, j = V.calmN ? 0 : sin(el * 80) * an * 1.7 * (1 - q), sw = p.sw.reduce(function (m, t) { return el > t - 0.14 && el < t + 0.18 ? sg(el, t - 0.14, t + 0.06) : m; }, -1), i, s, C = q > 0.3 ? '#6c1414' : '#3c2018', W0 = 70, H = 104, fk = V.calmN ? 1 : 0.94 + 0.06 * sin(el * 23), S; put(g, x, y - 4, p.sz, p.sz, 0, function () { g.globalAlpha = a * 0.3 * fk; disc(g, '#ffd890', 0,-52, W0 * 1.24, H * 0.66); g.globalAlpha = a * 0.96; pk(g, GD.ink, q > 0.3 ? '#ffb878' : '#f4dca8', [[-W0,0],[-W0, -H],[W0, -H],[W0,0]], 3); g.save(); g.beginPath(); g.rect(-W0 + 1, -H + 1, W0 * 2 - 2, H - 2); g.clip(); g.strokeStyle = q > 0.3 ? '#e89858' : '#dcbc80'; g.lineWidth = 1.6; g.beginPath(); for (i = -3; i <= 3; i++) { g.moveTo(i * 20, -H); g.lineTo(i * 20,0); } g.moveTo(-W0,-30); g.lineTo(W0,-30); g.stroke(); g.fillStyle = GD.wood; g.fillRect(-W0,-7, W0 * 2,7); g.save(); g.translate(j, 4); g.scale(z * 1.16, z * 1.16); S = [['p', [[-14,0],[14,0],[17,-36],[13,-45],[-13,-45],[-17,-36]]],['d', 0,-57,14,13.4 + q * 2],['d', -14,-56,3.4,4.4],['d', 14,-56,3.4,4.4],['l', [[-2,-69],[-2 - q * 6,-76],[1 - q * 11,-81]], 1.5],['l', [[3,-69],[5 + q * 4,-76],[7 + q * 11,-81]], 1.5]]; if (sw >= 0) { var b = -2 + sw * 2.8, bx = 10 + cos(b) * 58, by = -34 + sin(b) * 58; S.push(['l', [[12,-40],[21,-34],[10 + cos(b) * 20,-34 + sin(b) * 20]], 4.6],['l', [[10,-34],[bx, by]], 2.2],['p', [[bx, by],[bx + cos(b - 0.5) * 30, by + sin(b - 0.5) * 30],[bx + cos(b) * 34, by + sin(b) * 34],[bx + cos(b + 0.5) * 30, by + sin(b + 0.5) * 30]]]); } else for (s = -1; s <= 1; s += 2) S.push(['l', q > 0.1 ? [[s * 13,-40],[s * 25,-47],[s * 26,-66 - q * 10]] : [[s * 13,-40],[s * 22,-30],[s * 8,-24]], 4.8]); sil(g, S, C, C, 0.2); if (q > 0.4) { g.globalAlpha = a; disc(g, '#ffe8a0', 0,-51,6.4,5.4 + (V.calmN ? 0 : sin(el * 40))); poly(g, '#ffe8a0', [[-9,-63],[-2,-59],[-8,-58]]); poly(g, '#ffe8a0', [[9,-63],[2,-59],[8,-58]]); } g.restore(); if (an > 0.45) for (i = -1; i <= 1; i += 2) { var u = V.calmN ? 0.5 : (el * 2.2) % 1; g.globalAlpha = a * (1 - u) * 0.7; g.fillStyle = C; puffs(g, [[i * (24 + u * 24) * z, -72 * z - u * 12,5 + u * 7],[i * (33 + u * 28) * z, -78 * z - u * 16,4 + u * 6]]); } g.restore(); g.globalAlpha = a; pk(g, GD.ink, GD.wood, [[-W0 - 5, -H - 5],[W0 + 5, -H - 5],[W0 + 5, -H + 1],[-W0 - 5, -H + 1]], 2.4); }); g.globalAlpha = 1;
};
// 고길동의 박자와 피해. 빗자루와 밥상은 trayturn.js에서 그린다.
function gild(sid, big) {
  var B = big ? [0.38,0.6,0.82,1.62] : [0.38,0.62,1.2];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.8] : [1,1,2], k: big ? 1.19 : 1.17, desc: big ? '빗자루를 세 번 휘두르고 참다가, 밥상을 뒤엎으며 고함을 지른다. 둘레 2칸 적에게 모두 더해 300%. 마지막에 두 칸 밀어내고 6초 동안 느리게 한다. 목소리가 동네 끝까지 간다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' : '빗자루를 두 번 휘두르고 참다가, 끝내 밥상을 뒤엎는다. 둘레 2칸 적에게 모두 더해 230%, 마지막에 한 칸 밀어낸다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' });
}

// ───────── 슈렉 · 늪이 부글거리고, 진흙 물결을 일으키는 으르렁 / 양파 껍질처럼 겹겹이 벗겨지는 포효 ─────────
var SH = { lit: '#c0e868', gas: '#b8d850', mud: '#84412b', mudL: '#d4763a', mudD: '#392128' };
X.kind('sh_ogre', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 늪 안개 위로 솟은 둥근 머리와 나팔 같은 두 귀의 그림자. 으르렁거릴 때 부푼다
  var el = f * p.dur, a = min(1, el * 6) * min(1, (p.dur - el) * 5), in0 = X.ease(sg(el, p.go - 0.36, p.go - 0.1)) * (1 - sg(el, p.go - 0.08, p.go)), q = X.ease(sg(el, p.go - 0.08, p.go)) * (1 - sg(el, p.go + 0.5, p.go + 0.66)), st = 0, i, s, j = V.calmN ? 0 : sin(el * 70) * q * 2, up = X.ease(sg(el, 0,0.21)), S; p.st.forEach(function (t) { if (el > t - 0.16 && el < t + 0.1) st = sin(PI * sg(el, t - 0.16, t + 0.1)); }); put(g, x + j, y + 6, p.sz * (1 + q * 0.2 - in0 * 0.06), p.sz * (1 + q * 0.2 + in0 * 0.05), 0, function () { g.save(); g.beginPath(); g.rect(-120,-190,240,192); g.clip(); g.translate(0, (1 - up) * 90 - st * 9 - in0 * 5); g.globalAlpha = a * (0.3 + q * 0.3); g.fillStyle = SH.gas; for (i = 0; i < 11; i++) { var b = -PI * (0.04 + 0.92 * i / 10), l = 96 + (i % 2) * 20 + q * 22; pts(g, [[cos(b - 0.06) * 30,-40 + sin(b - 0.06) * 30],[cos(b) * l, -40 + sin(b) * l],[cos(b + 0.06) * 30,-40 + sin(b + 0.06) * 30]]); g.fill(); } S = [['p', [[-46,20],[-44,-18],[-30,-36],[30,-36],[44,-18],[46,20]]],['d', 0,-56,29,28]]; for (s = -1; s <= 1; s += 2) S.push(['l', [[s * 20,-70],[s * 36,-84 - q * 5]], 5],['d', s * 40,-87 - q * 6,8,9.6]); g.globalAlpha = a * 0.96; sil(g, S, '#1c3014', SH.lit, 2.2); for (s = -1; s <= 1; s += 2) disc(g, '#0c1808', s * 41.6,-88 - q * 6,4.4,5.8); g.restore(); g.globalAlpha = a * 0.55; g.fillStyle = '#a8bc78'; puffs(g, [-3,-2,-1,0,1,2,3].map(function (i) { return [i * 17 + (V.calmN ? 0 : sin(el * 2 + i) * 4), -2 + (i & 1) * 4,11 + (i & 1) * 4]; })); }); g.globalAlpha = 1;
} });
X.kind('sh_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 둥글게 일어나 밀려가는 진흙 물결. 방울이 튄다
  var o = out(f * 2), a = 1 - sg(f, 0.55,1), r = p.r * o, n = p.n, i, A = [], k = V.calmN ? 0 : f * 7; for (i = 0; i < n; i++) A.push(i / n * PI * 2); A.sort(function (u, v) { return sin(u) - sin(v); }); A.forEach(function (b, i) { var X1 = x + cos(b) * r, Y1 = y + 9 + sin(b) * r * 0.56, h = p.h * (0.75 + 0.4 * sin(i * 2.1 + k)) * (1 - o * 0.35), w = r * PI / n * 1.3 + 4, bd = cos(b) * h * 0.8; [[SH.mudD, 1.16],[SH.mud, 1],[SH.mudL, 0.5]].forEach(function (m) { g.globalAlpha = a; g.fillStyle = m[0]; g.beginPath(); g.moveTo(X1 - w * m[1], Y1); g.quadraticCurveTo(X1 - w * 0.7 * m[1], Y1 - h * 1.1 * m[1], X1 + bd * m[1], Y1 - h * m[1]); g.quadraticCurveTo(X1 + bd * 0.4 + w * 0.4, Y1 - h * 0.6 * m[1], X1 + w * m[1], Y1); g.quadraticCurveTo(X1, Y1 + 7, X1 - w * m[1], Y1); g.fill(); }); disc(g, SH.mud, X1 + bd * 1.5, Y1 - h * 1.4 + f * 26,2.8 * (1 - f)); }); g.globalAlpha = 1;
} });
// 그림자와 진흙 물결은 그대로 두고, 늪과 양파는 bogbell.js에서 실제 발구름과 밀림에 맞춘다.
function shre(sid, big) {
  var B = big ? [0.4,0.62,0.84,1.56] : [0.4,0.64,1.14];
  U.combo(sid, { beats: B, w: big ? [1,1,1,2.6] : [1,1,1.9], k: big ? 1.21 : 1.18, desc: big ? '늪을 세 번 구르고, 양파 껍질이 벗겨지듯 겹겹이 포효한다. 둘레 2칸 적에게 모두 더해 300%. 마지막에 두 칸 밀어내고 6초 동안 느리게 한다. 귀지로 초도 만든다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' : '늪을 두 번 구르고 크게 으르렁거려 둘레 2칸 적에게 모두 더해 230%. 마지막에 한 칸 밀어낸다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
}

// 우디의 나무 말과 장화는 그대로 두고, 줄과 뱀의 움직임은 rawhide.js에서 각 타격에 맞춘다.
var WD = { ink:'#3a2418', hatD:'#6c4020', red:'#e04838', horse:'#d8a868', horseL:'#f0cc94', mane:'#8c5a34',
  boot:'#8c5030', bootL:'#c08050', snake:'#58b048', star:'#ffc838' };
U.woodToy = function(g,c) {
  lim(g, WD.ink, '#94582c', [[12,-14],[20 + c * 6,-8],[24 + c * 13,-1]], 3.4); lim(g, WD.ink, '#94582c', [[-14,-14],[-20 - c * 6,-8],[-26 - c * 13,-1]], 3.4); pk(g, WD.ink, WD.mane, [[-20,-25],[-34,-30],[-42,-20],[-33,-21],[-30,-12],[-20,-18]], 2); pk(g, WD.ink, WD.horse, [[-22,-26],[-10,-29],[8,-28],[18,-31],[22,-20],[16,-10],[-16,-10],[-24,-16]]); lim(g, WD.ink, WD.horse, [[14,-13],[22 + c * 8,-6],[28 + c * 14,0]], 3.6); lim(g, WD.ink, WD.horse, [[-16,-13],[-20 - c * 8,-6],[-24 - c * 14,0]], 3.6); pk(g, WD.ink, WD.horse, [[10,-28],[18,-50],[26,-54],[30,-49],[44,-42],[46,-34],[40,-31],[29,-35],[24,-20]]); poly(g, WD.horseL, [[37,-41],[44,-40],[45,-34],[39,-32],[34,-35]]); pk(g, WD.ink, WD.horse, [[19,-52],[17,-62],[25,-55]], 2); pk(g, WD.ink, WD.mane, [[12,-31],[8,-42],[15,-40],[12,-51],[20,-48],[20,-57],[28,-56],[22,-48],[18,-34]], 1.8); disc(g, WD.ink, 30,-45,2,2.4); pk(g, WD.ink, WD.red, [[-14,-31],[10,-31],[12,-20],[-14,-20]], 2); g.strokeStyle = WD.hatD; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-20,-15); g.quadraticCurveTo(-4,-11,14,-15); g.moveTo(26,-36); g.quadraticCurveTo(30,-28,22,-22); g.stroke(); disc(g, WD.ink, 43.6,-38,1.1); g.strokeStyle = WD.ink; g.lineWidth = 1.6; g.beginPath(); g.moveTo(38,-34); g.quadraticCurveTo(41,-32,44,-35); g.stroke(); pk(g, WD.ink, WD.hatD, [[-10,-30],[6,-30],[8,-24],[-12,-24]], 2); bf(g, WD.hatD, [[36,-38],[22,-40],[8,-42]], 1.1);
    [[-22,3],[24,3]].forEach(function (q) { dk(g, WD.ink, WD.red, q[0], q[1], 6.4,6.4,2.2); disc(g, WD.star, q[0], q[1], 2.4); }); sil(g, [['l', [[-2,-31],[6,-24],[6,-12]], 4],['p', [[-7,-30],[5,-30],[7,-50],[-8,-50]]],['l', [[3,-47],[11,-43],[17,-44]], 3],['l', [[-6,-47],[-12,-58],[-6,-71]], 3],['d', 1,-58,6.6,7.8],['p', [[-15,-64],[-7,-66.4],[-6,-78],[0,-75],[8,-78],[8,-66.4],[18,-64.6],[14,-61],[-11,-60]]]], '#2a1a20', '#ffe0a0', 1.8);
};
U.toyBoot = function(g) {
  pk(g, WD.ink, WD.boot, [[-28,-50],[6,-50],[7,-20],[18,-16],[35,-13],[40,-5],[39,0],[-27,0]], 3); poly(g, WD.bootL, [[-23,-44],[-15,-44],[-14,-8],[-22,-8]]); g.strokeStyle = WD.star; g.lineWidth = 2; g.beginPath(); g.moveTo(-6,-40); g.bezierCurveTo(-14,-30,4,-28,-5,-16); g.moveTo(8,-13); g.quadraticCurveTo(20,-14,28,-6); g.stroke(); pk(g, WD.ink, WD.hatD, [[-29,0],[41,0],[41,5],[6,5],[4,10],[-28,10]], 2.4); dk(g, WD.ink, WD.hatD, -11,-50,17,5,2.6); disc(g, '#241410', -11,-50,13,3); dk(g, WD.ink, WD.star, -31,-8,5.4,5.4,2); disc(g, WD.ink, -31,-8,1.6);
};
U.toyFangs = function(g,bt) {
  g.save(); g.rotate(0.34 + bt * 0.2); pk(g, WD.ink, WD.snake, [[-10,1],[4,3],[22,2],[18,9],[0,11],[-10,8]], 2.2); g.restore(); pk(g, WD.ink, WD.snake, [[-13,4],[-14,-7],[-4,-13],[10,-11],[25,-4],[26,1],[6,3]], 2.4); pk(g, WD.ink, W, [[21,0],[19,9],[16,0]], 1.4); pk(g, WD.ink, W, [[14,1],[12,7],[9,1]], 1.4); dk(g, WD.ink, WD.star, 1,-8,4.4,4.6,1.8); disc(g, WD.ink, 2.4,-7.6,1.2,3); bf(g, WD.red, [[20,4],[32,7],[39,4]], 1.2); bf(g, WD.red, [[32,7],[39,11]], 1.1);
};

spong('w_ppopa', false); spong('w_ppopa_x', true); conan('w_gonan', false); conan('w_gonan_x', true); kaito('w_kaitokid', false); kaito('w_kaitokid_x', true);
gild('w_gildong', false); gild('w_gildong_x', true); shre('w_shrek', false); shre('w_shrek_x', true);
})();
