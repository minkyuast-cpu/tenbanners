// 명품 필살기 (o): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   저마다 그 사람의 이야기 한 장면: 나폴레옹 = 곡사포와 안개 속의 해, 알렉산드로스 = 매듭과 긴 창의 숲, 곽재우 = 칼집에서 풀리는 붉은 비단, 강감찬 = 터지는 둑,
//   뮬란 = 무너지는 눈산, 키르아 = 무거운 요요와 튀는 발자국
//   기병의 전법(riding.js)은 치는 칸이 달라진다: 길은 c.tiles 를 따라 그리고, 돌진하는 기술의 엔진 값은 건드리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, lens = U.lens;
// ── 함께 쓰는 붓 ──
function at(g, x, y, r, s, fn) { g.save(); g.translate(x, y); g.rotate(r); if (s.length) g.scale(s[0], s[1]); else g.scale(s, s); fn(); g.restore(); }
function band(g, P, w) {      // 점을 잇는 띠. w(0~1) = 그 자리의 반 굵기
  var n = P.length - 1, i, A, B, d, q, L = []; if (n < 1) return; g.beginPath();
  for (i = 0; i <= n; i++) { A = P[max(0, i - 1)]; B = P[min(n, i + 1)]; d = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1])) || 1; q = w(i / n); L.push([(B[1] - A[1]) / d * q, -(B[0] - A[0]) / d * q]); g.lineTo(P[i][0] + L[i][0], P[i][1] + L[i][1]); }
  for (i = n; i >= 0; i--) g.lineTo(P[i][0] - L[i][0], P[i][1] - L[i][1]); g.closePath(); g.fill();
}
function open(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var t = c.tiles && c.tiles[0], x = t ? t[0] - c.ux : 0, y = t ? t[1] - c.uy : 0; c.a0 = c.ang; c.o = [c.ux, c.uy]; if (c.S.tg === 'dir' && x * x + y * y > 0.2) c.a0 = Math.abs(x) >= Math.abs(y) ? (x < 0 ? PI : 0) : (y < 0 ? -PI / 2 : PI / 2); c.s = cos(c.a0) < -0.01 ? -1 : 1; return c; }
function reg(id, big, o) { o.tier = big ? 5 : 4; o.guest = id; o.own = 1; X.reg('w_' + id + (big ? '_x' : ''), o); }
function both(fn) { fn(false); fn(true); }

// 나폴레옹의 포탄은 예고가 끝날 때 땅에 닿는다. 이동 뒤에도 여진은 제자리에 남는다.
both(function(big){
  reg('napoleon',big,{
    motion:big?'큰 포탄이 떨어지고 땅이 두 번 더 울린다':'안개를 가른 포탄 뒤에 해가 뜬다',
    cast:function(c){DS.fogBattery.start(open(c),big);},
    mark:function(c,e){DS.fogBattery.warn(c,e);},
    pulse:function(c){DS.fogBattery.land(c,false);},
    beat:function(c,i,last){DS.fogBattery.land(c,last);},
    cancel:function(c){DS.fogBattery.cancel(c);}
  });
});

// ───────── 알렉산드로스 · 매듭과 긴 창의 숲 ─────────
both(function (big) {
  var B = big ? [0.36, 0.54, 0.72, 1.3] : [0.34, 0.86];
  U.combo('w_alexander' + (big ? '_x' : ''), big ? { beats: B, w: [1, 1, 1, 3.4], k: 1.1, desc: '5칸 안의 적에게 달려들어 긴 창으로 세 번 찌르고, 말과 함께 뛰어들어 꿰뚫는다. 모두 더해 430%, 방어 −40% (14초), 게이지를 크게 깎는다. 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' }
    : { beats: B, w: [1, 2.8], k: 1.05, desc: '5칸 안의 적에게 달려들어 굵은 매듭으로 조인 뒤, 매듭째 한 칼에 벤다. 모두 더해 340%, 방어를 30% 깎는다 (12초). 약점: 강적과 큰 몸에게 세고, 보통 적에게는 약하다.' });
});

// ───────── 곽재우 · 베기가 끝나야 붉은 매듭이 생긴다.
both(function(big){
  reg('gwakjaeu',big,{
    motion:big?'세 번 베어 홍의 펼치기':'칼집에서 붉은 띠 뽑기',
    cast:function(c){DS.redTide.start(open(c),big);},
    pulse:function(c){DS.redTide.slash(c,false);},
    beat:function(c,i,last){DS.redTide.slash(c,last);},
    cancel:function(c){DS.redTide.cancel(c);}
  });
});

// ───────── 강감찬 · 터지는 둑 ─────────
both(function (big) {
  reg('gangkamchan', big, {
    motion: big ? '두 물살이 만나 귀주의 별로' : '묶은 둑을 풀어 물길 열기',
    cast: function (c) { open(c); DS.floodgate.start(c, big); },
    pulse: function (c) { DS.floodgate.tap(c, false); },
    beat: function (c, i, last) { DS.floodgate.tap(c, last); },
    cancel: function (c) { DS.floodgate.cancel(c); }
  });
});

// 뮬란의 눈사태는 눈이 터지는 순간과 마지막 밀침을 따로 그린다.
both(function (big) {
  reg('mulan', big, {
    motion: big ? '눈말이 달린 자리에 목란꽃' : '',
    cast: function (c) { open(c); DS.snowPass.cast(c, big); },
    pulse: function (c) { DS.snowPass.strike(c, false); },
    beat: function (c, i, last) { DS.snowPass.strike(c, last); },
    cancel: function (c) { c.pass.cancel = true; }
  });
});

// ───────── 키르아 · stormstep에서 쓰는 준비 동작과 번개 ─────────
var KL = { volt: '#8fe6ff', blue: '#3f9bff', pale: '#f2fdff' };
function jag(x0, y0, x1, y1, n, j, sd) { var P = [], i, dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1; for (i = 0; i <= n; i++) { var o = i && i < n ? (hs(i, sd) - 0.5) * j * (i % 2 ? 2 : -2) : 0; P.push([x0 + dx * i / n - dy / L * o, y0 + dy * i / n + dx / L * o]); } return P; }
function volt(g, a, P, w) { [[KL.blue, 2.3, 0.35], [KL.volt, 1, 1], [KL.pale, 0.42, 1]].forEach(function (C) { g.globalAlpha = a * C[2]; g.fillStyle = C[0]; band(g, P, function (v) { return w * C[1] * (1 - 0.55 * v); }); }); }
// 질풍신뢰: 적 둘레의 점에서 점으로 튀는 발자국. 지나간 줄이 번개 그물로 남는다
X.kind('killua_hops', { L: 1, draw: function (g, p, f, time, V) {
  var t = U.follow(V, p), el = f * p.dur, n = p.n, i, q = el / p.gap, fin = max(0, el - n * p.gap), a = 1 - u01((fin - 0.1) * 5), k = V.calmN ? 0 : Math.floor(el * 14); function pt(i) { var z = i * 2.4 + 0.5, R = (36 + 14 * hs(i, 4)) * (1 - 0.75 * X.ease(u01(fin * 9))); return [t[0] + cos(z) * R, t[1] - 4 + sin(z) * R * 0.72]; }
  for (i = 0; i < n && i < q; i++) { var A = pt(i), B = pt(i + 1), u = u01(q - i); volt(g, a * (0.45 + 0.55 * u01(1.4 - (q - i) * 0.12)), jag(A[0], A[1], A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, 6, 6, i * 5 + k), 2.6); g.globalAlpha = a; g.fillStyle = KL.pale; at(g, A[0], A[1], i, 1, function () { lens(g, -7, 7, 2); g.fill(); g.rotate(PI / 2); lens(g, -7, 7, 2); g.fill(); }); } g.globalAlpha = 1;
} });
// 번개 손톱: 다섯 갈래가 위에서 한 점으로 내리꽂힌다
X.kind('killua_claw', { L: 1, draw: function (g, p, f, time, V, x, y) { var u = out(f * 7), a = f < 0.4 ? 1 : (1 - f) / 0.6, i, k = V.calmN ? 0 : Math.floor(f * p.dur * 14); for (i = 0; i < 5; i++) { var s = i - 2, X0 = x + s * 21, Y0 = y - 78 + Math.abs(s) * 9; volt(g, a, jag(X0, Y0, X0 + (x + s * 5 - X0) * u, Y0 + (y + 4 - Y0) * u, 7, 8, i * 7 + k), 5.4 - Math.abs(s) * 0.7); } for (i = 0; i < 7; i++) { var z = i / 7 * PI * 2 + 0.2; volt(g, a, jag(x, y + 3, x + cos(z) * 44 * u, y + 3 + sin(z) * 27 * u, 6, 7, i * 3 + k + 9), 2.4); } g.globalAlpha = 1; } });
both(function (big) {
  reg('hannibal', big, {
    cast: function (c) { open(c).dim(big ? 1.6 : 1.2).castPose(KL.volt).sfx('sasukeBirds').light(c.ux, c.uy, 38, KL.volt, 0.6, 0.35); } });
});

})();
