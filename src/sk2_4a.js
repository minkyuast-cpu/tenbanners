// 필살기 대개편 (sk2) 4번 몫 첫 묶음. 설계는 docs/sk2/design-4.json, 만드는 법은 docs/sk2/BUILD.md
//   드라큘라 군단(피박쥐) · 탄지로 휩쓸기 · 존 스노우 진(눈보라) · 대너리스 수호수(용) · 피터 팬 북돋움 · 링크 시간 · 루피 난무
//   나루토 분신 · 요다 반격 · 다스 베이더 끌어모으기 · 웬즈데이 연쇄 · 알라딘 속임수 · 레골라스 연사
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;
function E(o, b) { if (b) o.b = b; return o; }
// 옛 병과 방향 장면(direction.js)도 그리지 않는다: 틀의 QUIET 에는 scene 이 없어 옛 줄기 그림이 새 장면 위에 남는다
var MUTE = { floor: 0, delay: 0, span: 0.01, draw: function () {}, scene: function () {} };

// ── 4번 몫의 도구 (그림이 아니라 그리는 손이다: 굽기, 화면 끝, 번짐 색). 그림은 영웅마다 따로 그린다 ──
K.F4 = {
  bk: (K.G && K.G.store ? K.G.store() : {}),      // 공용 창고: 오래 안 쓴 것은 버린다
  // 한 번 구워 두는 그림: 크기 w × h (칸 좌표), s 배로 또렷하게. fn(q) 는 왼쪽 위가 (0, 0)
  //   한 장에 몰아 굽지 않는다: 방금 많이 구웠으면 이번에는 빈 그림을 돌려주고 다음 장에 굽는다 (처음 쓸 때 화면이 멈칫하지 않게). 굽는 도중에 부른 것은 바로 굽는다
  bq: { t: 0, n: 0, d: 0 },
  bake: function (key, w, h, s, fn) { var B = K.F4.bk, c = B[key], Q = K.F4.bq, T; if (c) return c; if (typeof document === 'undefined') return null; if (!Q.d) { T = performance.now(); if (T - Q.t > 28) { Q.t = T; Q.n = 0; } if (Q.n > 300000) { if (!Q.b) { Q.b = document.createElement('canvas'); Q.b.width = Q.b.height = 1; } Q.b.bw = w; Q.b.bh = h; return Q.b; } Q.n += w * h * s * s + 30000; } c = document.createElement('canvas'); c.width = Math.ceil(w * s); c.height = Math.ceil(h * s); var q = c.getContext('2d'); q.scale(s, s); q.lineCap = q.lineJoin = 'round'; Q.d++; try { fn(q); } finally { Q.d--; } c.bw = w; c.bh = h; return (B[key] = c); },
  // 구운 그림을 (x, y) 를 가운데로 찍는다. kx · ky 배율, rot 기울기, add 더하는 겹
  mist: function (k, o) {      // 뒤에 선 큰 배경을 o.at(p) 초부터 아래에서 위로 안개로 걷는다 (o.H 높이, o.W 너비, o.c(p, x, y) 밑 가운데)
    var D = DS.skfx.KINDS[k], d = D.draw, u = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }; D.draw = function (g, p, f, time, V, x, y) { var m = u((f * p.dur - o.at(p)) / 1.1); if (!(m > 0)) return d.apply(this, arguments); if (x == null) { x = (p.x || 0) * 16 + 8; y = (p.y || 0) * 16 + 8; } var b = o.c ? o.c(p, x, y) : [x, y], ln = b[1] - o.H * m, i; if (m < 1) { g.save(); g.beginPath(); g.rect(b[0] - 160, ln - 260, 320, 260); g.clip(); g.globalAlpha *= 1 - 0.35 * m; try { d.apply(this, arguments); } finally { g.restore(); } } if (V.calmN) return; for (i = 0; i < 7; i++) DS.sk2.G.soft(g, b[0] + (i - 3) * o.W / 6 + 7 * Math.sin(time * 2 + i), ln + 4 * Math.sin(i * 2), 27, '#e2eaec', 0.55 * Math.min(1, m * 5) * (1 - m * m), 0.5); }; },
  // 뒤에 선 배경의 밑과 옆이 자로 자른 듯 보이지 않게, 들쭉날쭉한 풀 · 바위 · 눈 · 구름을 앞에 둔다. tone 0 풀 1 바위 2 눈 3 구름, side 면 양 끝에 더미를 쌓는다
  clump: function (tone, k) { var F = DS.sk2.F4, hs = DS.skfx.hs; return F.bake('f4_clump' + tone + k, 56, 34, 3, function (q) { var i, C = [['#16301a', '#2c6a34', '#5aa84e', '#a8dc78'], ['#1c1614', '#54463e', '#8a7868', '#c8b49a'], ['#4a5e84', '#a8c0e0', '#e4eefc', '#ffffff'], ['#3a4470', '#8a98cc', '#d4dcf8', '#ffffff']][tone]; q.lineJoin = q.lineCap = 'round'; function sh(P, fill, w, e) { F.path(q, P); q.lineWidth = w || 2.8; q.strokeStyle = e || '#14141e'; q.stroke(); q.fillStyle = fill; q.fill(); } if (tone === 4) { for (i = 0; i < 6; i++) { var bx = 5 + i * 8 + 3 * hs(i, k), bw = 7 + 5 * hs(i, k + 2), bh = 6 + 9 * hs(i, k + 4), t = (hs(i, k + 6) - 0.5) * 8; sh([[bx, 32], [bx + t * 0.3, 32 - bh], [bx + bw + t * 0.3, 32 - bh + t * 0.5], [bx + bw, 32]], ['#4a5474', '#5e6a8c', '#3a4260'][i % 3]); q.fillStyle = 'rgba(200,214,246,.5)'; q.fillRect(bx + 1.6, 32 - bh + 1.6, bw - 3.4, 1.6); } return; } if (tone === 5) { var tl = [-0.22, 0.16, -0.06][k]; q.save(); q.translate(20 + 8 * k * 0.5, 32); q.rotate(tl); sh([[-9, 1], [-9, -18], [-6, -25], [0, -28], [6, -25], [9, -18], [9, 1]], F.lg(q, -9, 0, 9, 0, [0, '#8a7a82', 0.5, '#5a4a54', 1, '#2e222a']), 3, '#120508'); q.strokeStyle = '#120508'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(3, -26); q.lineTo(-1, -18); q.lineTo(3, -11); q.stroke(); q.fillStyle = 'rgba(18,5,8,.55)'; q.fillRect(-5, -16, 7, 1.6); q.fillRect(-5, -12, 5, 1.6); q.restore(); [[34, 7], [43, 5], [6, 5]].forEach(function (b, n) { sh([[b[0] - b[1], 32], [b[0] - b[1] * 0.5, 32 - b[1] * 1.2], [b[0] + b[1] * 0.6, 32 - b[1]], [b[0] + b[1], 32]], '#4e3e48', 2.4, '#120508'); }); return; } if (tone === 6) { [[14, 11], [31, 14], [45, 9]].forEach(function (b, n) { var r = b[1]; sh([[b[0] - r, 32], [b[0] - r * 0.7, 32 - r * 0.9], [b[0] + (hs(n, k) - 0.5) * 6, 32 - r * 1.35], [b[0] + r * 0.7, 32 - r * 0.8], [b[0] + r, 32]], F.lg(q, 0, 32 - r * 1.3, 0, 32, [0, '#4a3a40', 1, '#1a1014']), 2.8, '#0c0608'); [['#ff5a1a', 2.6], ['#ffd88a', 1]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(b[0] - r * 0.5, 31); q.lineTo(b[0] - r * 0.1, 32 - r * 0.55); q.lineTo(b[0] + r * 0.16, 32 - r * 0.4); q.lineTo(b[0] + r * 0.3, 32 - r * 0.95); q.stroke(); }); }); return; } if (tone === 7) { [[14, 11], [32, 15], [46, 9]].forEach(function (b, n) { var r = b[1], tx = b[0] + (hs(n, k) - 0.5) * 6; sh([[b[0] - r, 32], [b[0] - r * 0.7, 32 - r * 0.85], [tx, 32 - r * 1.35], [b[0] + r * 0.7, 32 - r * 0.8], [b[0] + r, 32]], F.lg(q, b[0] - r, 0, b[0] + r, 0, [0, '#a8b4d0', 1, '#4e5a80']), 2.8, '#1c2442'); sh([[b[0] - r * 0.78, 32 - r * 0.72], [tx, 32 - r * 1.38], [b[0] + r * 0.74, 32 - r * 0.72], [b[0] + r * 0.3, 32 - r * 0.5], [b[0], 32 - r * 0.8], [b[0] - r * 0.4, 32 - r * 0.42]], '#ffffff', 1.4, '#8a98c4'); }); return; } if (tone === 8) { [[15, 9], [38, 12]].forEach(function (b, n) { var r = b[1]; sh([[b[0] - r - 4, 32], [b[0] - r, 28], [b[0] - r, 18 - n * 3], [b[0] + r, 18 - n * 3], [b[0] + r, 28], [b[0] + r + 4, 32]], F.lg(q, b[0] - r, 0, b[0] + r, 0, [0, '#7a5a42', 1, '#3a281c']), 2.8, '#160e0a'); q.fillStyle = '#160e0a'; q.beginPath(); q.ellipse(b[0], 18 - n * 3, r + 1.4, r * 0.42 + 1.4, 0, 0, Math.PI * 2); q.fill(); q.fillStyle = '#d8b07a'; q.beginPath(); q.ellipse(b[0], 18 - n * 3, r - 0.6, r * 0.42 - 0.6, 0, 0, Math.PI * 2); q.fill(); q.strokeStyle = '#8a6038'; q.lineWidth = 1.1; q.beginPath(); q.ellipse(b[0], 18 - n * 3, r * 0.55, r * 0.2, 0, 0, Math.PI * 2); q.stroke(); }); return; } if (tone === 1) { [[16, 22, 14], [38, 23, 15], [27, 16, 12]].forEach(function (b, n) { var P = [], m = 7; for (i = 0; i < m; i++) { var z = i * Math.PI * 2 / m + k + n, r = b[2] * (0.8 + 0.3 * hs(i, k * 5 + n)); P.push([b[0] + Math.cos(z) * r, b[1] + Math.sin(z) * r * 0.74]); } F.path(q, P); q.lineWidth = 3.4; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, 0, b[1] - b[2], 0, b[1] + b[2], [0, C[3], 0.4, C[2], 1, C[1]]); q.fill(); }); return; } var B = []; for (i = 0; i < 7; i++) B.push([7 + i * 7, 22 - 7 * Math.sin(Math.PI * (i + 0.5) / 7) - 5 * hs(i, k + 3), 7 + 4.6 * hs(i, k + 7)]); [[C[0], 2, 0], [C[1], 0, 0], [C[2], -2, -2], [C[3], -5.4, -4]].forEach(function (c) { B.forEach(function (b) { var r = b[2] + c[1]; if (r < 0.6) return; q.fillStyle = c[0]; q.beginPath(); q.arc(b[0], b[1] + c[2], r, 0, Math.PI * 2); q.fill(); }); }); if (!tone) for (i = 0; i < 9; i++) { var x = 4 + i * 6, h = 9 + 9 * hs(i, k + 11), l = (hs(i, k + 13) - 0.5) * 8; [[C[0], 4], [i % 2 ? C[2] : C[3], 1.9]].forEach(function (c) { q.strokeStyle = c[0]; q.lineWidth = c[1]; q.beginPath(); q.moveTo(x, 32); q.quadraticCurveTo(x, 32 - h * 0.6, x + l, 30 - h); q.stroke(); }); } }); },
  foot: function (k, o) { var D = DS.skfx.KINDS[k], d = D.draw, hs = DS.skfx.hs, OFF = DS.sk2.F4; D.draw = function (g, p, f, time, V, x, y) { var F = DS.sk2.F4, G = DS.sk2.G, el = f * p.dur, at = o.at ? o.at(p) : p.dur - 1.5, i, tx = x == null ? (p.x || 0) * 16 + 8 : x, ty = y == null ? (p.y || 0) * 16 + 8 : y, by = ty + o.y, S = F.scr(V), cv = g.canvas, c = null, m, h = o.fade || 34, q; if (V && V.sim && V.sim.result) return; if (!V.lite && cv && cv.width > 1 && g.getTransform && (m = g.getTransform()) && !m.b && !m.c && m.d > 0) { var y0 = Math.max(0, Math.round(m.d * (by - h) + m.f)), y1 = Math.min(cv.height, Math.round(m.d * (by + 9) + m.f)), bh = y1 - y0; if (bh < 2) { d.call(this, g, p, f, time, V, x, y); } else { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, 0, cv.width, y0); g.rect(0, y1, cv.width, cv.height - y1); g.clip(); g.setTransform(m); d.call(this, g, p, f, time, V, x, y); g.restore(); c = OFF.off || (OFF.off = document.createElement('canvas')); if (c.width !== cv.width || c.height < bh || c.height > bh * 2) { c.width = cv.width; c.height = bh + 8; } q = c.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalCompositeOperation = 'source-over'; q.globalAlpha = 1; q.clearRect(0, 0, c.width, c.height); q.setTransform(m.a, 0, 0, m.d, m.e, m.f - y0); q.save(); d.call(this, q, p, f, time, V, x, y); q.restore(); q.setTransform(m.a, 0, 0, m.d, m.e, m.f - y0); q.globalAlpha = 1; q.globalCompositeOperation = 'destination-out'; var gr = q.createLinearGradient(0, by - h, 0, by + 9); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.45, 'rgba(0,0,0,.34)'); gr.addColorStop(0.76, 'rgba(0,0,0,.95)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(S.x0 - 10, by - h, S.x1 - S.x0 + 20, h + 9); q.globalCompositeOperation = 'source-over'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0, cv.width, bh, 0, y0, cv.width, bh); g.restore(); } } else d.call(this, g, p, f, time, V, x, y);      // 밑단은 잔디로 옅게 녹인다
    var a = Math.min(1, el / 0.3, (p.dur - el) / 0.5) * (1 - Math.min(1, Math.max(0, (el - at) / 0.35))); if (!(a > 0)) return; var W = o.W || S.x1 - S.x0 + 16, mx = o.W ? Math.min(S.x1 - (o.m || 88), Math.max(S.x0 + (o.m || 88), tx)) : (S.x0 + S.x1) / 2, n = Math.round(W / 15), T = o.tone || 0, sd = (T + 1) * 7, run = 0; for (i = 0; i <= n; i++) { var u = i / n, on = T === 3 || hs(Math.floor(i / 2), sd) < (T ? 0.46 : 0.58); if (!on) continue; var s = (T === 3 ? 0.5 : 0.4) + 0.36 * hs(i, sd + 2); F.put(g, F.clump(T, i % 3), mx - W / 2 + W * u + (hs(i, sd + 3) - 0.5) * 10, by + 2 - 9 * s + 7 * (hs(i, sd + 4) - 0.4), s * (i % 2 ? -1 : 1), s, 0, a); } if (o.side) [-1, 1].forEach(function (e) { for (i = 0; i < 4; i++) { var r = 1.02 - i * 0.17; F.put(g, F.clump(T, (i + (e > 0 ? 1 : 0)) % 3), mx + e * (W / 2 - 3 - i * 1.5), by - 5 - i * 13, r * e, r, 0, a); } }); }; },
  under: function (c, p, t) { c.at(t, function () { if (p) p.L = 0; }); return p; },      // 오래 머무는 조각을 잠시 뒤 유닛 뒤로 보낸다 (적과 체력 막대가 드러난다)
  put: function (g, c, x, y, kx, ky, rot, a, add) { if (a == null) a = 1; if (!c || !(a > 0)) return; g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(kx, ky == null ? kx : ky); g.globalAlpha *= Math.min(1, a); if (add) g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.drawImage(c, -c.bw / 2, -c.bh / 2, c.bw, c.bh); g.restore(); },
  // 지금 보이는 화면의 네 끝 (맨 위는 HUD 아래)
  scr: function (V) { var k = V.k || 2; return { x0: V.cam.x, x1: V.cam.x + V.W / k, y0: V.cam.y + 58 / k, y1: V.cam.y + V.H / k }; },
  lg: function (g, x0, y0, x1, y1, S) { var r = g.createLinearGradient(x0, y0, x1, y1), i; for (i = 0; i < S.length; i += 2) r.addColorStop(S[i], S[i + 1]); return r; },
  rg: function (g, x, y, r0, r1, S) { var r = g.createRadialGradient(x, y, r0, x, y, r1), i; for (i = 0; i < S.length; i += 2) r.addColorStop(S[i], S[i + 1]); return r; },
  path: function (g, P, open) { g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](P[i][0], P[i][1]); if (!open) g.closePath(); },
  // 점들을 지나는 부드러운 선
  curve: function (g, P, open) { var n = P.length, i, a, b; g.beginPath(); if (open) { g.moveTo(P[0][0], P[0][1]); for (i = 1; i < n - 1; i++) { a = P[i]; b = P[i + 1]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.lineTo(P[n - 1][0], P[n - 1][1]); } else { a = P[n - 1]; b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath(); } },
  // 구워 둔 불꽃 한 송이 (48 × 96, 밑이 (x, y)). pal 0 주홍 · 1 푸른 · 2 검붉은. 네 장을 돌려 쓴다
  FP: [['#8a1206', '#e83a0c', '#ff8a1a', '#ffd04a', '#fffbdc'], ['#0c2a8a', '#1a6ae8', '#4ab4ff', '#a8e4ff', '#ffffff'], ['#14060c', '#4a0c14', '#a81a10', '#ff6a1a', '#ffd890']],
  flame: function (g, x, y, w, h, time, seed, a, pal) { if (!(a > 0) || !(h > 1)) return; pal = pal || 0; var F = K.F4, k = Math.floor(time * 11 + seed * 2.7) & 3, c = F.bake('fl' + pal + k, 48, 96, 2.5, function (q) { var C = F.FP[pal], L, j = function (i) { return (K.G.hs(i, k + 3) - 0.5) * 9; }; q.translate(24, 90); for (L = 0; L < 5; L++) { var s = 1 - L * 0.19, v = 1 - L * 0.17, P = [[-15, 0], [-21, -14], [-15 + j(1), -28], [-20 + j(2), -46], [-20 + j(2), -47], [-10, -36], [-8 + j(3), -56], [j(4), -84], [j(4), -85], [5 + j(5), -54], [9, -34], [18 + j(6), -50], [18 + j(6), -51], [15 + j(7), -26], [21, -13], [15, 0], [0, 4]].map(function (b) { return [b[0] * s + j(8) * L * 0.12, b[1] * v]; }); F.curve(q, P); q.globalAlpha = L ? 0.95 : 0.8; q.fillStyle = F.lg(q, 0, -84 * v, 0, 4, [0, C[L], 0.75, C[Math.min(4, L + 1)], 1, C[Math.min(4, L + 1)]]); q.fill(); } }); F.put(g, c, x, y - h * 0.44, w / 48 * (seed % 2 < 1 ? 1 : -1), h / 96, Math.sin(time * 4 + seed * 1.7) * 0.05, a); },
  // 굵기가 변하는 띠 몸통 (P[i] = [x, y, 0 머리 ~ 1 꼬리])
  rib: function (g, P, w0, m) { var A = [], B = [], i, n = P.length - 1; for (i = 0; i <= n; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, w = w0 * Math.pow(Math.max(0, 1 - P[i][2]), 0.55) * (0.72 + 0.28 * Math.min(1, P[i][2] * 7)) * m; A.push([P[i][0] - dy / l * w, P[i][1] + dx / l * w]); B.unshift([P[i][0] + dy / l * w, P[i][1] - dx / l * w]); } K.F4.path(g, A.concat(B)); },
  // 빛나는 길: 바깥 번짐 · 몸 · 흰 심. path(g) 가 길을 놓는다
  neon: function (g, path, w, col, a, core) { if (!(a > 0)) return; var A; g.save(); A = g.globalAlpha * Math.min(1, a); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round'; [[w * 4, 0.16, col], [w * 2.1, 0.4, col], [w, 0.95, col], [w * 0.42, 1, core || '#ffffff']].forEach(function (C) { g.lineWidth = C[0]; g.globalAlpha = A * C[1]; g.strokeStyle = C[2]; path(g); g.stroke(); }); g.restore(); }
};

// ───────── 드라큘라 · 망토가 찢어져 피박쥐 떼가 된다 ─────────
K.pet('dr_bat', { name: '피박쥐', base: 'm_griffin', sprite: 'sk2_dr_bat', size: 1.15, hp: 0.5, leech: 0.5, over: { rng: [1, 1] }, c: ['#e0304a', '#1a0610', '#ffc8d0'] });
K.hero('dracula', { solo: MUTE, arch: 'legion', c: ['#e0304a', '#1a0610', '#ffc8d0'],
  base: { name: '피의 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.55],
    eff: [{ t: 'dmg', m: 0.9, type: 'magic', drain: 0.5 }, { t: 'buff', s: 'def', p: -20, dur: 10 }, { t: 'wPet', pet: 'dr_bat', n: 6, dur: 8, k: 0.35, ka: 0.38, kh: 0.3, kd: 0.8 }],
    desc: '망토를 펴면 붉은 달빛이 깔리고 망토 끝이 찢어져 피박쥐 여섯이 된다. 둘레 2칸 적에게 흑마법 90%, 방어 −20% (10초). 박쥐는 8초 동안 적을 물고, 문 피해의 절반만큼 내가 회복한다.' },
  aw: { name: '영원한 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'dark', ic: 'drain', beats: [0.6],
    eff: [{ t: 'dmg', m: 1.1, type: 'magic', drain: 0.7 }, { t: 'buff', s: 'def', p: -30, dur: 12 }, { t: 'status', s: 'slow', dur: 8 }, { t: 'wPet', pet: 'dr_bat', n: 9, dur: 9, k: 0.4, ka: 0.44, kh: 0.32, kd: 0.8 }],
    desc: '하늘이 검붉게 물들고 박쥐 떼가 두 배로 쏟아진다. 둘레 2칸 적에게 흑마법 110%, 방어 −30% (12초)와 둔화. 피박쥐 아홉이 9초 동안 물고, 문 피해의 절반만큼 내가 회복한다.' } });

// ───────── 탄지로 · 몸을 비틀어 물결 칼길로 둘레를 휘감는다 ─────────
K.hero('tanjiro', { solo: MUTE, arch: 'sweep', c: ['#3aa8ff', '#0a2a5a', '#e8f8ff'],
  base: { name: '물의 호흡', tg: 'enemy', rng: [1, 2], fx: 'water', ic: 'wave', beats: [0.25, 0.5, 0.8],
    eff: [{ t: 'dmg', m: 0.8 }, { t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, E({ t: 'dmg', m: 0.8 }, 1), E({ t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.95 }, 2), E({ t: 'dmg', m: 0.13, to: 'foe', r: 1, at: 'tgt' }, 2),
      E({ t: 'wMore', when: 'water', m: 0.9, say: '물가의 칼' }, 2), E({ t: 'gauge', v: -35, to: 'self' }, 2)],
    desc: '숨을 들이쉬고 몸을 비틀어 물결 같은 칼길로 세 번 감아 돈다. 2칸 안의 적 하나에게 모두 255%, 칼길에 걸린 그 둘레 적에게도 조금씩. 물가에 서 있으면 물줄기가 한 번 더 감아 90%.' },
  aw: { name: '해의 호흡', tg: 'enemy', rng: [1, 2], fx: 'fire', ic: 'wave', beats: [0.25, 0.5, 0.75, 1.1],
    eff: [{ t: 'dmg', m: 0.72 }, { t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, E({ t: 'dmg', m: 0.72 }, 1), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.72 }, 2), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 2),
      E({ t: 'dmg', m: 1.05 }, 3), E({ t: 'dmg', m: 0.12, to: 'foe', r: 1, at: 'tgt' }, 3), E({ t: 'status', s: 'burn', dur: 6, p: 3 }, 3), E({ t: 'wMore', when: 'water', m: 1.1, say: '물가의 칼' }, 3), E({ t: 'gauge', v: -25, to: 'self' }, 3)],
    desc: '물결 칼길이 붉은 불길로 바뀐다. 네 번 감아 돌며 적 하나에게 모두 320%, 그 둘레 적에게도 조금씩. 마지막 한 바퀴는 칼을 높이 들어 큰 원을 긋고 불태운다. 물가에서는 한 번 더 110%.' } });

// ───────── 존 스노우 · 눈보라가 내려앉아 땅이 언다 ─────────
K.hero('jonsnow', { solo: MUTE, arch: 'field', c: ['#cfe8ff', '#1a2a44', '#ffffff'],
  base: { name: '겨울이 온다', tg: 'self', area: 'r2', side: 'enemy', fx: 'frost', ic: 'gust', beats: [0.35, 1.25],
    eff: [{ t: 'dmg', m: 0.4, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 10 }, E({ t: 'dmg', m: 1.25, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5 }, 1)],
    zone: { dur: 6, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.25, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '하늘에서 눈이 쏟아져 둘레 2칸에 눈보라 땅이 6초 동안 깔린다. 처음 40%, 땅 위의 적은 느려지고 2초마다 25%. 이어 얼어붙은 적을 크게 베어 125% (느린 적에게 1.5배).' },
  aw: { name: '긴 밤', tg: 'self', area: 'r2', side: 'enemy', fx: 'frost', ic: 'gust', beats: [0.35, 0.9, 1.45],
    eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 12 }, E({ t: 'dmg', m: 0.35, type: 'magic', stat: 'atk' }, 1), E({ t: 'dmg', m: 1.45, type: 'magic', stat: 'atk', vs: 'slow', vx: 1.5 }, 2), E({ t: 'buff', s: 'def', p: 20, dur: 12, to: 'self' }, 2)],
    zone: { dur: 8, every: 2, to: 'foe', eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'slow', dur: 3 }] },
    desc: '눈보라가 더 짙어지고 흰 늑대가 눈 속을 한 바퀴 달린다. 둘레 2칸 눈보라 땅 8초. 처음 30%, 늑대 35%, 2초마다 30%. 마지막에 얼어붙은 적을 145% (느린 적 1.5배). 내 방어 +20% (12초).' } });

// ───────── 대너리스 · 검붉은 용이 내려와 곁을 날며 불을 뿜는다 ─────────
K.pet('dn_dragon', { name: '검붉은 용', base: 'm_griffin', sprite: 'sk2_dn_dragon', size: 1.7, rise: 'dn_land', hp: 1.2, over: { rng: [1, 2] }, pulse: { every: 3, first: 3, r: 2, eff: [{ t: 'dmg', m: 0.3, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 4, p: 3 }] }, c: ['#ff6a2a', '#3a0a06', '#ffd28a'] });
K.pet('dn_whelp', { name: '작은 용', base: 'm_griffin', sprite: 'sk2_dn_whelp', size: 1.25, rise: 'dn_land', hp: 0.6, c: ['#5ad06a', '#0a2a10', '#e8ffe8'] });
K.hero('daenerys', { solo: MUTE, arch: 'beast', c: ['#ff6a2a', '#3a0a06', '#ffd28a'],
  base: { name: '드라카리스', tg: 'dir', len: 5, fx: 'fire', ic: 'gust', beats: [0.7],
    eff: [{ t: 'dmg', m: 1.6, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 8, p: 3 }, { t: 'hazard', k: 'fire', dur: 5, p: 3 }, { t: 'buff', s: 'def', p: -35, dur: 10, to: 'self' }, { t: 'wPet', pet: 'dn_dragon', n: 1, dur: 10, k: 0.5, ka: 0.6, kh: 0.8, kd: 1 }],
    desc: '큰 날개 그림자가 땅을 덮고 검붉은 용이 내려와 직선 5칸에 불을 뿜는다. 160%, 불태우고 불탄 땅이 5초 남는다. 용은 10초 동안 곁에서 싸우며 3초마다 둘레에 불을 뿜는다. 그동안 내 방어 −35%.' },
  aw: { name: '세 마리 용', tg: 'dir', len: 6, fx: 'fire', ic: 'gust', beats: [0.8],
    eff: [{ t: 'dmg', m: 1.9, type: 'magic', stat: 'atk' }, { t: 'status', s: 'burn', dur: 10, p: 4 }, { t: 'hazard', k: 'fire', dur: 6, p: 3 }, { t: 'buff', s: 'def', p: -25, dur: 10, to: 'self' }, { t: 'wPet', pet: 'dn_dragon', n: 1, dur: 12, k: 0.55, ka: 0.65, kh: 0.9, kd: 1 }, { t: 'wPet', pet: 'dn_whelp', n: 2, dur: 6, k: 0.4, ka: 0.4, kh: 0.4, kd: 0.8 }],
    desc: '검붉은 용 곁으로 초록 용과 흰 용이 함께 내려와 세 갈래로 불을 뿜는다. 직선 6칸 190%, 크게 불태우고 불탄 땅 6초. 큰 용은 12초, 작은 용 둘은 6초 동안 싸운다. 그동안 내 방어 −25%.' } });

// ───────── 피터 팬 · 요정 가루로 다 함께 떠오른다 ─────────
K.hero('peterpan', { solo: MUTE, arch: 'hymn', c: ['#ffe27a', '#2a5a2a', '#fffbe0'],
  base: { name: '요정 가루', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.2],
    eff: [{ t: 'buff', s: 'quick', p: 20, dur: 10 }, { t: 'wAloft', n: 3, dur: 10 }],
    desc: '작은 빛 요정이 아군 머리 위를 한 바퀴 돌며 금빛 가루를 뿌린다. 모든 아군의 행동 소모 −20% (10초). 가까운 아군 셋이 10초 동안 떠올라 땅의 위험과 붙어 때리는 공격을 피한다.' },
  aw: { name: '네버랜드로', tg: 'self', area: 'all', side: 'ally', fx: 'buffGold', ic: 'haste', beats: [0.35],
    eff: [{ t: 'buff', s: 'quick', p: 30, dur: 14 }, { t: 'wAloft', n: 5, dur: 14 }],
    desc: '요정이 큰 원을 그리며 가루를 흩뿌리고 별빛 길이 열린다. 모든 아군의 행동 소모 −30% (14초). 가까운 아군 다섯이 14초 동안 떠오른다.' } });

// ───────── 링크 · 맞은 적이 시간째 멈춘다 ─────────
K.hero('link', { solo: MUTE, arch: 'time', c: ['#ffd23a', '#2a4a10', '#fff8c8'],
  base: { name: '시간 멈춤 화살', tg: 'enemy', rng: [2, 7], fx: 'mark', ic: 'mark', beats: [0.3],
    eff: [{ t: 'dmg', m: 1.6 }, { t: 'wStasis', dur: 2.5, k: 0.3 }],
    desc: '화살촉이 노랗게 빛난다. 맞은 적이 회색으로 2.5초 동안 멈춘다 (160%). 멈춘 동안 받은 피해가 노란 화살표로 쌓였다가 풀릴 때 30% 더해 한꺼번에 터진다.' },
  aw: { name: '시간의 화살', tg: 'enemy', rng: [2, 7], fx: 'mark', ic: 'mark', beats: [0.42],
    eff: [{ t: 'dmg', m: 2 }, { t: 'wStasis', dur: 2.5, k: 0.5 }, { t: 'knock', n: 2 }],
    desc: '0.4초 모아 쏜다. 맞은 적이 2.5초 동안 멈춘다 (200%). 쌓인 피해가 50% 더해 터지고, 그 힘으로 두 칸 날아간다.' } });

// ───────── 루피 · 한 적 앞에 주먹 구름 ─────────
K.hero('luffy', { solo: MUTE, arch: 'flurry', c: ['#ff3a2a', '#3a0a06', '#ffe0a0'],
  base: { name: '고무고무 총난타', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, ic: 'fist', beats: [0.4, 0.54, 0.68, 0.82, 1.0],
    eff: [{ t: 'dmg', m: 0.6 }, E({ t: 'dmg', m: 0.6 }, 1), E({ t: 'dmg', m: 0.6 }, 2), E({ t: 'dmg', m: 0.6 }, 3), E({ t: 'dmg', m: 0.6 }, 4), E({ t: 'knock', n: 1 }, 4)],
    desc: '팔을 고무처럼 뒤로 늘였다가 튕겨 4칸 안의 적 하나에게 주먹 구름을 다섯 묶음 퍼붓는다. 모두 300%. 마지막에 두 손바닥으로 밀어 날린다. 그 적이 쓰러지면 남은 주먹은 곁의 적에게.' },
  aw: { name: '고무고무 화식권', tg: 'enemy', rng: [1, 4], fx: 'fist', fist: true, ic: 'fist', beats: [0.42, 0.6, 0.78, 0.96, 1.2],
    eff: [{ t: 'dmg', m: 0.75 }, E({ t: 'dmg', m: 0.75 }, 1), E({ t: 'dmg', m: 0.75 }, 2), E({ t: 'dmg', m: 0.75 }, 3), E({ t: 'dmg', m: 0.75 }, 4), E({ t: 'knock', n: 2 }, 4), E({ t: 'status', s: 'burn', dur: 6, p: 3 }, 4)],
    desc: '주먹에 불이 붙고 주먹 구름이 붉게 타오른다. 적 하나에게 다섯 묶음 모두 375%. 마지막 손바닥이 불기둥처럼 뻗어 불태우고 2칸 밀어낸다.' } });

// ───────── 나루토 · 연기 넷이 펑, 같은 모습들이 달려든다 ─────────
K.pet('nr_clone', { name: '분신', base: 'm_sword', sprite: 'sk2_nr_clone', clone: true, hp: 0.6, rise: 'nr_pop', c: ['#ff9a2a', '#3a1a06', '#fff2c8'] });
K.hero('naruto', { solo: MUTE, arch: 'clone', c: ['#ff9a2a', '#3a1a06', '#fff2c8'],
  base: { name: '그림자 분신', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'fist', beats: [0.35, 0.75], wx: [{ k: 'clone', pop: 10 }],
    eff: [{ t: 'dmg', m: 1, type: 'magic', stat: 'mix' }, { t: 'wPet', pet: 'nr_clone', n: 4, dur: 10, k: 0.45, ka: 0.8, kh: 0.5, kd: 0.8 }, E({ t: 'dmg', m: 1.6, type: 'magic', stat: 'mix' }, 1), E({ t: 'knock', n: 1 }, 1)],
    desc: '연기 넷이 펑펑 터지며 같은 모습의 분신이 선다. 분신이 사방에서 달려들어 둘레 2칸에 100%, 분신 둘이 받친 회오리 주먹 160%. 분신은 10초 동안 싸운다.' },
  aw: { name: '다중 그림자 분신', tg: 'self', area: 'r2', side: 'enemy', fx: 'fist', fist: true, ic: 'fist', beats: [0.4, 0.95], wx: [{ k: 'clone', pop: 10 }],
    eff: [{ t: 'dmg', m: 1.2, type: 'magic', stat: 'mix' }, { t: 'wPet', pet: 'nr_clone', n: 5, dur: 12, k: 0.55, ka: 0.85, kh: 0.6, kd: 0.8 }, E({ t: 'dmg', m: 2, type: 'magic', stat: 'mix' }, 1), E({ t: 'knock', n: 2 }, 1)],
    desc: '연기가 열 군데서 터지고 분신 다섯이 달려들어 120%. 분신들이 나를 하늘로 던져 큰 회오리를 내리꽂는다 200%. 분신은 12초 동안 싸운다.' } });

// ───────── 요다 · 작은 손 앞의 초록 막 ─────────
K.hero('yoda', { solo: MUTE, arch: 'counter', c: ['#7aff8a', '#0a3a14', '#e8ffe8'],
  base: { name: '포스', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.45],
    eff: [{ t: 'dmg', m: 1.6, type: 'magic' }, { t: 'wHold', dur: 1 }, { t: 'knock', n: 2 }, { t: 'wDeflect', dur: 6, p: 0.5 }],
    desc: '눈을 감고 손바닥을 펴면 둘레 2칸 적이 천천히 떠오른다. 손을 밀어 내던져 160%, 2칸 밀어낸다. 초록 막이 남아 6초 동안 날아오는 화살과 마법의 절반을 되돌린다.' },
  aw: { name: '포스와 함께하길', tg: 'self', area: 'r2', side: 'enemy', fx: 'holy', ic: 'gust', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 0.8, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'dmg', m: 1.2, type: 'magic' }, 1), E({ t: 'knock', n: 3 }, 1), E({ t: 'wDeflect', dur: 8, p: 0.7 }, 1)],
    desc: '막이 두 겹으로 커진다. 둘레 2칸 적을 띄워 80%, 내던져 120%, 3칸 밀어낸다. 8초 동안 날아오는 것의 70%를 초록 빛줄기로 되돌린다.' } });

// ───────── 다스 베이더 · 쥔 손에 목이 걸려 끌려온다 ─────────
K.hero('darthvader', { solo: MUTE, arch: 'gather', c: ['#ff3a3a', '#0a0a0e', '#ffd0d0'],
  base: { name: '어둠의 손', tg: 'enemy', rng: [2, 6], fx: 'dark', ic: 'drain', beats: [0.45, 1.0, 1.5],
    eff: [{ t: 'dmg', m: 0.65, type: 'magic' }, { t: 'wPullTo', r: 2, n: 2 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'atk', p: -25, dur: 10, to: 'foe', r: 2, at: 'tgt' },
      E({ t: 'dmg', m: 0.65, type: 'magic' }, 1), E({ t: 'dmg', m: 0.1, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 0.85, type: 'magic' }, 2), E({ t: 'dmg', m: 0.15, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 2)],
    desc: '숨소리가 울리고 검은 손이 천천히 쥐어진다. 멀리 있는 적 하나의 목을 쥐어 띄우고 둘레 2칸 적을 그 곁으로 끌어온다. 세 번 조여 모두 215%, 끌려온 적도 함께 조인다. 둘레 2칸 적의 공격 −25% (10초).' },
  aw: { name: '제국의 손', tg: 'enemy', rng: [2, 6], fx: 'dark', ic: 'drain', beats: [0.5, 1.1, 1.7],
    eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, { t: 'wPullTo', r: 2, n: 2 }, { t: 'wHold', dur: 1.5 }, { t: 'buff', s: 'atk', p: -35, dur: 12, to: 'foe', r: 2, at: 'tgt' },
      E({ t: 'dmg', m: 0.85, type: 'magic' }, 1), E({ t: 'dmg', m: 0.1, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 1), E({ t: 'dmg', m: 1.1, type: 'magic' }, 2), E({ t: 'dmg', m: 0.18, type: 'magic', to: 'foe', r: 1, at: 'tgt' }, 2), E({ t: 'wHold', dur: 1 }, 2)],
    desc: '붉은 빛이 손끝에 감돈다. 적 하나의 목을 쥐어 띄우고 둘레 적을 끌어와 공중에서 부딪친다. 세 번 조여 모두 280%, 마지막에 땅에 내리꽂아 묶는다. 둘레 2칸 적의 공격 −35% (12초).' } });

// ───────── 웬즈데이 · 검은 실이 적을 꿰맨다 ─────────
K.hero('wednesday', { solo: MUTE, arch: 'chain', c: ['#b06aff', '#0a0610', '#efe0ff'],
  base: { name: '검은 실', tg: 'multi', n: 3, area: 'single', fx: 'poison', ic: 'plague', beats: [0.5, 1.0],
    eff: [{ t: 'dmg', m: 1, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'status', s: 'poison', dur: 10, p: 4 }, 1), E({ t: 'dmg', m: 0.8, type: 'magic' }, 1)],
    desc: '무표정하게 바늘을 들면 검은 실이 적에서 적으로 튀며 셋을 꿰어 묶는다 (100%, 1.5초 멈춤). 실을 당기면 보랏빛 독이 실을 타고 번진다 (80%, 중독).' },
  aw: { name: '네버모어', tg: 'multi', n: 4, area: 'single', fx: 'poison', ic: 'plague', beats: [0.6, 1.3],
    eff: [{ t: 'dmg', m: 1.2, type: 'magic' }, { t: 'wHold', dur: 1.5 }, E({ t: 'status', s: 'poison', dur: 12, p: 5 }, 1), E({ t: 'dmg', m: 1, type: 'magic' }, 1)],
    desc: '실이 넷을 꿰어 묶는다 (120%, 1.5초 멈춤). 검은 까마귀 떼가 실 위에 내려앉아 쪼면 독이 번진다 (100%, 크게 중독).' } });

// ───────── 알라딘 · 양탄자와 램프의 푸른 연기 손 ─────────
K.hero('aladdin', { solo: MUTE, arch: 'trick', c: ['#4ab8ff', '#3a1a5a', '#fff0b0'],
  base: { name: '양탄자와 램프', tg: 'dir', len: 6, fx: 'holy', ic: 'gust', beats: [0.12],
    eff: [{ t: 'dmg', m: 1.8, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 1, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }],
    desc: '양탄자에 올라 직선 6칸을 날며 180%. 멈추면 램프를 문지르고, 푸른 연기 손이 손가락 하나를 편다: 아군 모두 체력 15%, 아군 모두 공격 +25%, 맞은 적에게 120% 더 가운데 하나. 내린 뒤 6초 동안 내 방어 −30%.' },
  aw: { name: '세 가지 소원', tg: 'dir', len: 6, fx: 'holy', ic: 'gust', beats: [0.6],
    eff: [{ t: 'dmg', m: 2.2, type: 'magic', stat: 'atk' }, { t: 'wWish', n: 2, hp: 15, atk: 25, m: 1.2 }, { t: 'buff', s: 'def', p: -30, dur: 6, to: 'self' }],
    desc: '직선 6칸을 날며 220%. 푸른 연기 손이 두 번 손가락을 펴 선물 둘을 준다. 내린 뒤 6초 동안 내 방어 −30%.' } });

// ───────── 레골라스 · 부챗살 화살비 ─────────
K.hero('legolas', { solo: MUTE, arch: 'barrage', c: ['#9ae86a', '#1a3a10', '#f4ffe0'],
  base: { name: '쉬지 않는 화살', tg: 'multi', n: 4, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.2, 0.42],
    eff: [{ t: 'dmg', m: 1.1 }, E({ t: 'dmg', m: 1.1 }, 1), E({ t: 'status', s: 'slow', dur: 6 }, 1)],
    desc: '한쪽 무릎을 꿇고 시위를 연달아 당긴다. 화살이 부챗살처럼 흩어져 네 적에게 두 번씩 꽂힌다. 모두 220%, 둔화.' },
  aw: { name: '방패를 타고', tg: 'multi', n: 5, area: 'single', fx: 'arrow', ic: 'volley', beats: [0.3, 0.7],
    eff: [{ t: 'dmg', m: 1.3 }, E({ t: 'dmg', m: 1.3 }, 1), E({ t: 'status', s: 'slow', dur: 8 }, 1), E({ t: 'status', s: 'mark', dur: 8, p: 20 }, 1)],
    desc: '방패를 타고 미끄러지며 다섯 적에게 두 번씩 쏜다. 모두 260%, 둔화와 표식.' } });

// ═════════ 소환수 그림 ═════════
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, dot = A.dot, line = A.line;
  // 피박쥐: 검은 몸, 날개 안쪽만 붉다. 날갯짓은 걸음 수로
  A.add('sk2_dr_bat', { g: 'pet', rim: '#e0304a', glow: function (g) { A.halo(g, 32, 30, 18, '#b0102a', 0.25); }, draw: function (g, pose, step) {
    if (pose === 'die') { P(g, B([22, 58, 32, 54, 42, 58, 32, 61]), '#1a0610', 1, 0.3); return; }
    var up = pose === 'atk' ? 6 : 0, fl = step === 1 ? -7 : step === 2 ? 5 : 0, cy = 28 + up;
    [-1, 1].forEach(function (k) { P(g, V([32 + k * 4, cy - 2, 32 + k * 16, cy - 12 + fl, 32 + k * 27, cy - 6 + fl, 32 + k * 22, cy + 2, 32 + k * 17, cy - 1, 32 + k * 12, cy + 5, 32 + k * 4, cy + 4]), '#1a0610', 1.4, 0.6);
      P(g, V([32 + k * 7, cy - 1, 32 + k * 16, cy - 8 + fl, 32 + k * 22, cy - 4 + fl, 32 + k * 15, cy + 1]), '#7a1024', 0, 0.3); });
    P(g, B([27, cy - 5, 32, cy - 9, 37, cy - 5, 36, cy + 6, 32, cy + 9, 28, cy + 6]), '#22080e', 1.2, 0.6);
    P(g, V([28, cy - 7, 29, cy - 13, 31, cy - 8]), '#22080e', 0.6, 0.3); P(g, V([33, cy - 8, 35, cy - 13, 36, cy - 7]), '#22080e', 0.6, 0.3);
    dot(g, 30, cy - 4, 1.2, '#ff4a5a'); dot(g, 34, cy - 4, 1.2, '#ff4a5a');
  } });
  // 용: 옆모습 (오른쪽을 본다). 몸 · 목 · 뿔 머리 · 박쥐 날개 · 꼬리. k = 빛깔 묶음
  function dragon(g, pose, step, C, s) {
    var fl = step === 1 ? -6 : step === 2 ? 4 : 0, atk = pose === 'atk';
    g.save(); g.translate(32, 60); g.scale(s, s); g.translate(-32, -60);
    P(g, B([6, 40, 14, 36, 22, 40, 14, 44]), C[0], 1, 0.4);      // 꼬리 끝
    line(g, [12, 41, 20, 42, 26, 40], C[0], 3.2);
    P(g, V([28, 30, 22, 14 + fl, 10, 8 + fl, 16, 20 + fl, 8, 24 + fl, 20, 30]), C[1], 1.4, 0.5); P(g, V([26, 30, 21, 17 + fl, 14, 13 + fl, 18, 22 + fl, 13, 26 + fl, 22, 30]), C[2], 0, 0.3);      // 뒷날개
    P(g, B([20, 38, 30, 30, 42, 32, 44, 40, 34, 46, 24, 44]), C[0], 1.6, 0.7);      // 몸
    P(g, B([26, 42, 34, 44, 40, 42, 34, 46]), C[3], 0, 0.4);      // 배
    line(g, [26, 45, 25, 54], C[0], 2.6); line(g, [38, 44, 40, 54], C[0], 2.6);
    P(g, V([40, 34, 48, atk ? 26 : 22, 52, atk ? 28 : 24, 46, 36]), C[0], 1.2, 0.5);      // 목
    P(g, B([46, atk ? 22 : 18, 54, atk ? 21 : 16, 60, atk ? 25 : 20, 54, atk ? 28 : 24, 47, atk ? 27 : 23]), C[0], 1.4, 0.6);      // 머리
    P(g, V([48, atk ? 21 : 17, 46, atk ? 14 : 10, 51, atk ? 20 : 16]), C[1], 0.6, 0.3);
    dot(g, 53, atk ? 23 : 19, 1.1, '#fff2a0');
    if (atk) P(g, V([60, 25, 66, 22, 68, 26, 66, 30, 60, 27]), '#ffb03a', 0, 0.2);
    P(g, V([34, 32, 30, 12 + fl, 20, 4 + fl, 25, 18 + fl, 16, 20 + fl, 28, 32]), C[1], 1.4, 0.5); P(g, V([33, 32, 29, 15 + fl, 23, 9 + fl, 26, 20 + fl, 21, 23 + fl, 30, 32]), C[2], 0, 0.3);      // 앞날개
    g.restore();
  }
  A.add('sk2_nr_clone', { g: 'pet', rim: '#ff9a2a', draw: function (g, pose, step) {      // 분신은 부른 이의 모습으로 서고, 그 모습을 못 읽을 때만 이 그림
    if (pose === 'die') { P(g, B([18, 58, 32, 54, 46, 58, 32, 61]), '#f4f0e8', 1, 0.3); return; }
    A.lean(g, pose, 0.16, function () { var k = step === 1 ? 2 : step === 2 ? -2 : 0;
      line(g, [28, 46, 26 - k, 58], '#3a2a1a', 3); line(g, [36, 46, 38 + k, 58], '#3a2a1a', 3);
      P(g, B([24, 30, 32, 26, 40, 30, 40, 46, 24, 46]), '#ff9a2a', 1.2, 0.6); P(g, V([24, 38, 40, 38, 40, 41, 24, 41]), '#3a1a06', 0, 0.3);
      dot(g, 32, 20, 7, '#ffd8b0'); P(g, V([24, 18, 27, 9, 30, 15, 33, 8, 36, 15, 40, 10, 40, 19]), '#ffd23a', 0.8, 0.4);
      line(g, [40, 32, 46, pose === 'atk' ? 28 : 38], '#ff9a2a', 2.6); });
  } });
  [['sk2_dn_dragon', ['#9a1e14', '#3a0a06', '#e0502a', '#ffb070'], 1, '#ff6a2a'], ['sk2_dn_whelp', ['#2e8a3a', '#0a2a10', '#7ad06a', '#e8ffd0'], 0.72, '#5ad06a']].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: q[3], glow: function (g) { A.halo(g, 32, 36, 24 * q[2], q[3], 0.22); }, draw: function (g, pose, step) {
      if (pose === 'die') { P(g, B([12, 58, 32, 52, 52, 58, 32, 62]), q[1][1], 1, 0.4); return; }
      dragon(g, pose, step, q[1], q[2]);
    } });
  });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01, PI2 = PI * 2;
function ob(g, x, y, rx, ry, c) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, PI2); g.fill(); }
function poly(g, P, c) { g.fillStyle = c; g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); g.fill(); }
function lens(g, a, b, w, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a, 0); g.quadraticCurveTo((a + b) / 2, -w, b, 0); g.quadraticCurveTo((a + b) / 2, w, a, 0); g.fill(); }
function fr(g, x, y, an, fn) { g.save(); g.translate(x, y); g.rotate(an); fn(); g.restore(); }
// 판이 끝나면 남은 그림도 그리지 않는다 (t_impactend)
function kind(n, spec) { var d = spec.src = spec.draw; spec.draw = function (g, p, f, time, V) { if (V && V.sim && V.sim.result) return; return d.apply(this, arguments); }; X.kind(n, spec); }
function at(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w && !w.gone) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }
function w4pts(c, n) { var o = []; c.hits(function (tx, ty) { o.push([tx * 16 + 8, ty * 16 + 8]); }, n || 8); return o; }      // 이 박자에 맞은 적의 자리 (화면 좌표)
function env(f, a, b) { return Math.min(1, f / a, (1 - f) / b); }
function start(c, col, back) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); var S = DS.SKILLS[c.id], B = S.beats || [0.3]; c.dim(B[B.length - 1] + 0.9).castPose(col); if (!c.calm && back) c.pose(back, B[0] * 0.8, 2); return B; }
function face(c) { var ex = 0, n = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; n++; }, 12); return n ? (ex / n < c.ux ? -1 : 1) : (c.dx < -0.01 ? -1 : 1); }

// ───────── 드라큘라 · 붉은 달이 뜬 성 ─────────
//   밤이 내려앉고 커다란 붉은 달이 떠오르며 그 앞에 뾰족한 검은 성이 솟는다 (dra_moon) → 시전자의 망토가 날개처럼 펼쳐졌다 찢어져 박쥐 떼가 된다 (c4dr_cape · c4dr_swarm)
//   → 박쥐가 적을 훑고 지나가면 송곳니 자국에서 피가 솟아 굵은 줄기로 시전자에게 빨려 든다 (c4dr_bite · dra_thread) → 달이 걸린 성 둘레를 박쥐가 오래 맴돌고 창마다 불이 켜진다 (이 영웅만의 여운)
function drBat2(k) { return K.F4.bake('dr_bat2' + k, 64, 40, 4, function (q) { var F = K.F4, s, u = [-12, -2, 9][k]; q.lineJoin = 'round'; for (s = -1; s <= 1; s += 2) { F.path(q, [[32, 18], [32 + s * 9, 14 + u * 0.4], [32 + s * 17, 12 + u], [32 + s * 31, 19 + u * 0.9], [32 + s * 25, 23 + u * 0.5], [32 + s * 21, 29 + u * 0.3], [32 + s * 15, 23 + u * 0.2], [32 + s * 10, 29], [32 + s * 5, 24]]); q.lineWidth = 2.6; q.strokeStyle = '#ff3a4a'; q.stroke(); q.fillStyle = F.lg(q, 32, 0, 32 + s * 31, 0, [0, '#12040a', 0.6, '#3a0814', 1, '#7a1222']); q.fill(); q.strokeStyle = '#8a1a2a'; q.lineWidth = 1; q.beginPath(); q.moveTo(32 + s * 6, 17); q.lineTo(32 + s * 21, 29 + u * 0.3); q.moveTo(32 + s * 12, 13 + u * 0.6); q.lineTo(32 + s * 25, 23 + u * 0.5); q.stroke(); } F.path(q, [[26, 8], [29, 13], [35, 13], [38, 8], [39, 18], [36, 28], [32, 33], [28, 28], [25, 18]]); q.lineWidth = 2.2; q.strokeStyle = '#ff3a4a'; q.stroke(); q.fillStyle = '#12040a'; q.fill(); q.fillStyle = '#ffd24a'; q.fillRect(28.6, 15.4, 2.4, 2); q.fillRect(33, 15.4, 2.4, 2); q.fillStyle = '#ffffff'; F.path(q, [[30, 21], [31.4, 21], [30.7, 24]]); q.fill(); F.path(q, [[32.8, 21], [34.2, 21], [33.5, 24]]); q.fill(); }); }
function drCastle() { return K.F4.bake('dr_castle', 220, 130, 3, function (q) { var F = K.F4, T = [[14, 62, 18], [40, 44, 20], [66, 66, 16], [84, 26, 26], [116, 8, 30], [150, 34, 24], [176, 58, 18], [198, 48, 16]], i, j; function body() { q.beginPath(); q.moveTo(0, 130); q.lineTo(4, 100); T.forEach(function (t) { var x = t[0], y = t[1] + 24, w = t[2]; q.lineTo(x - 1, y + 22); q.lineTo(x - 1, y); q.lineTo(x - 4, y); q.lineTo(x + w / 2, t[1] - 8); q.lineTo(x + w + 4, y); q.lineTo(x + w + 1, y); q.lineTo(x + w + 1, y + 24); }); q.lineTo(216, 100); q.lineTo(220, 130); q.closePath(); } q.lineJoin = 'miter'; body(); q.lineWidth = 3; q.strokeStyle = '#c81e34'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, 0, 130, [0, '#1c0612', 0.6, '#12030c', 1, 'rgba(18,3,12,.0)']); q.fill(); T.forEach(function (t, k) { var n = t[2] > 22 ? 2 : 1; for (i = 0; i < 3; i++) for (j = 0; j < n; j++) { if (hs(i * 3 + j, k) < 0.25) continue; var x = t[0] + t[2] * (j + 0.5) / n, y = t[1] + 31 + i * 15; q.fillStyle = '#ff8a2a'; q.beginPath(); q.moveTo(x - 2.2, y + 6); q.lineTo(x - 2.2, y); q.quadraticCurveTo(x, y - 4, x + 2.2, y); q.lineTo(x + 2.2, y + 6); q.fill(); q.fillStyle = '#ffe89a'; q.fillRect(x - 1, y, 2, 5); } q.strokeStyle = 'rgba(255,80,90,.6)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(t[0] + 1, t[1] + 26); q.lineTo(t[0] + 1, t[1] + 76); q.stroke(); }); }); }
function drMoon() { return K.F4.bake('dr_moon', 140, 140, 3, function (q) { var F = K.F4, i; q.fillStyle = F.rg(q, 56, 52, 6, 76, [0, '#ffb08a', 0.3, '#ff5a3a', 0.7, '#c81a24', 1, '#5a0616']); q.beginPath(); q.arc(70, 70, 64, 0, PI2); q.fill(); q.save(); q.clip(); for (i = 0; i < 17; i++) { var z = i * 2.4, d = 56 * Math.sqrt(hs(i, 3)), r = 4 + 12 * hs(i, 5), x = 70 + cos(z) * d, y = 70 + sin(z) * d; q.fillStyle = 'rgba(90,6,20,.45)'; q.beginPath(); q.ellipse(x, y, r, r * 0.86, 0, 0, PI2); q.fill(); q.fillStyle = 'rgba(255,140,110,.35)'; q.beginPath(); q.ellipse(x + 1.4, y + 1.6, r * 0.8, r * 0.68, 0, 0, PI2); q.fill(); } q.restore(); q.strokeStyle = 'rgba(255,210,170,.9)'; q.lineWidth = 2; q.beginPath(); q.arc(70, 70, 63, 2.6, 5); q.stroke(); }); }
function drTint(key, c, w, h, col) { var Q = K.F4.bq; if (!c || c === Q.b) return c; return K.F4.bake(key, w, h, 2, function (q) { q.drawImage(c, 0, 0, w, h); q.globalCompositeOperation = 'color'; q.fillStyle = col; q.fillRect(0, 0, w, h); q.globalCompositeOperation = 'destination-in'; q.drawImage(c, 0, 0, w, h); }); }      // 각성은 붉은 밤 대신 보랏빛 밤
kind('dra_moon', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, up = V.calmN ? 1 : out(u01(el / (p.beat * 0.95))), a = Math.min(1, el / 0.2, (p.dur - el) / 0.9), t = V.calmN ? 0 : time, mx = x + p.dir * 22, my = Math.max(S.y0 + 56, y - 92) + 46 * (1 - up), s = p.big ? 1 : 0.82, i; if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.fillStyle = F.lg(g, 0, S.y0 - 20, 0, y + 90, p.big ? [0, 'rgba(14,6,40,.92)', 0.5, 'rgba(50,22,96,.62)', 1, 'rgba(40,16,80,0)'] : [0, 'rgba(24,0,14,.92)', 0.5, 'rgba(70,4,22,.62)', 1, 'rgba(60,0,16,0)']); g.fillRect(S.x0, S.y0 - 20, S.x1 - S.x0, y + 110 - S.y0); g.restore(); G.glow(g, mx, my, 128 * s, p.big ? '#a86aff' : '#ff2a2a', 0.8 * a); F.put(g, p.big ? drTint('dr_moon_v', drMoon(), 140, 140, '#b88aff') : drMoon(), mx, my, s * (0.7 + 0.3 * up), s * (0.7 + 0.3 * up), 0, a); var cu = V.calmN ? 1 : G.back(u01((el - p.beat * 0.25) / 0.4)); g.save(); g.beginPath(); g.rect(S.x0 - 10, S.y0 - 30, S.x1 - S.x0 + 20, y - 4 - S.y0 + 30); g.clip(); F.put(g, p.big ? drTint('dr_castle_v', drCastle(), 220, 130, '#a878ff') : drCastle(), mx - p.dir * 4, y - 46 * s + 108 * (1 - cu), 0.94 * s, 0.94 * s, 0, a); g.restore(); if (!V.calmN) for (i = 0; i < (p.lean ? 4 : 11); i++) { var z = t * (0.9 + 0.5 * hs(i, 3)) + i * 1.9, r = 46 + 46 * hs(i, 5), bs = 0.3 + 0.16 * hs(i, 7); F.put(g, drBat2(Math.floor(time * 11 + i) % 3), mx + cos(z) * r, my + 10 + sin(z) * r * 0.45, bs * (sin(z) > 0 ? 1 : -1), bs, 0.2 * cos(z), a * up); } for (i = 0; i < 7; i++) G.soft(g, x + (i - 3) * 32 + 9 * sin(t * 0.7 + i * 1.7), y + 2 + 6 * sin(i * 2.3), 34, i % 2 ? '#6a5a8a' : '#3a3054', a * 0.6, 0.42); } });
kind('c4dr_cape', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var F = K.F4, G = K.G, el = f * p.dur, T = p.beat, op = V.calmN ? 1 : G.back(u01(el / (T * 0.8))), tear = u01((el - T) / 0.3), s, a = Math.min(1, el / 0.06) * (1 - tear), t = V.calmN ? 0 : time, W = p.big ? 74 : 60; if (!(a > 0)) return; y -= 4; for (s = -1; s <= 1; s += 2) { var w = W * op * (1 + 0.3 * tear), fl = 4 * sin(t * 7), P = [[x, y - 14], [x + s * 10, y - 26 * op], [x + s * w * 0.5, y - 44 * op + fl], [x + s * w, y - 30 * op + fl], [x + s * w * 0.9, y - 6], [x + s * w * 0.74, y + 11], [x + s * w * 0.6, y - 1], [x + s * w * 0.46, y + 17], [x + s * w * 0.3, y + 3], [x + s * w * 0.16, y + 18], [x, y + 8]]; g.save(); g.globalAlpha *= a; g.lineJoin = 'round'; F.path(g, P); g.strokeStyle = '#ff3a4a'; g.lineWidth = 4; g.stroke(); g.fillStyle = F.lg(g, x, 0, x + s * w, 0, [0, '#8a1226', 0.4, '#3a0614', 1, '#12030a']); g.fill(); g.strokeStyle = '#c81e34'; g.lineWidth = 1.6; [[3, 5], [2, 7], [1, 9]].forEach(function (b) { g.beginPath(); g.moveTo(P[b[0]][0], P[b[0]][1]); g.quadraticCurveTo(x + s * w * 0.4, y - 14, P[b[1]][0], P[b[1]][1]); g.stroke(); }); g.restore(); } } });
kind('c4dr_swarm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var F = K.F4, G = K.G, el = f * p.dur, n = V.calmN ? 6 : p.lean ? 10 : p.big ? 40 : 28, i; for (i = 0; i < n; i++) { var d = el - 0.16 * hs(i, 3), q = V.calmN ? 0.5 : u01(d / (0.62 + 0.3 * hs(i, 5))); if (d <= 0 || q >= 1) continue; var z = i * 2.4 + q * 4.6, r = 12 + (66 + 62 * hs(i, 7)) * out(q), s = (0.5 + 0.46 * hs(i, 9)) * (p.big ? 1.1 : 1), px = x + cos(z) * r, py = y - 8 + sin(z) * r * 0.52 - 70 * q * q * hs(i, 11); F.put(g, drBat2(Math.floor(time * 13 + i) % 3), px, py, s * (sin(z) > 0 ? -1 : 1), s, 0.4 * cos(z), sin(PI * Math.min(1, q * 1.05 + 0.08))); } i = u01(el / 0.5); G.ring(g, x, y + 6, 12 + 88 * out(i), '#ff2a3a', 1 - i, { w: 8 * (1 - i) + 0.6, sq: 0.5 }); } });
kind('c4dr_bite', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var F = K.F4, G = K.G, el = f * p.dur; (p.pts || []).forEach(function (b, k) { var d = el - 0.03 * k, cl = V.calmN ? 1 : Math.pow(u01(d / 0.11), 2), a = 1 - u01((d - 0.3) / 0.3), i, j, h = u01((d - 0.1) / 0.55); if (d <= 0) return; if (a > 0) for (j = -1; j < 0; j += 2) for (i = -1; i <= 1; i += 2) { var gap = 22 * (1 - cl) + 1, tx = b[0] + i * 7, ty = b[1] - 7 + j * gap; g.save(); g.globalAlpha *= a; F.path(g, [[tx - 3.6, ty + j * 11], [tx + 3.6, ty + j * 11], [tx + i, ty - j * 3]]); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = '#3a0410'; g.stroke(); g.fillStyle = F.lg(g, 0, ty + j * 17, 0, ty, [0, '#ffe0d0', 0.6, '#ffffff', 1, '#ff3a4a']); g.fill(); g.restore(); } if (h > 0 && h < 1) { G.flare(g, b[0], b[1] - 7, 28 * (1 - h), '#ff5a5a', 1 - h, 0.3); G.ring(g, b[0], b[1] + 5, 5 + 25 * out(h), '#ff2a3a', 1 - h, { w: 3.6 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) for (i = 0; i < (p.lean ? 3 : 8); i++) { var z = -PI / 2 + (i - 3.5) * 0.34, r = 34 * out(h) * (0.5 + 0.6 * hs(i, k)); ob(g, b[0] + cos(z) * r, b[1] - 6 + sin(z) * r + 40 * h * h, 3.4 * (1 - h), 4.4 * (1 - h), '#2a1444'); ob(g, b[0] + cos(z) * r - 0.6, b[1] - 7 + sin(z) * r + 40 * h * h, 2 * (1 - h), 2.6 * (1 - h), '#b88aff'); } } }); } });
kind('dra_thread', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 물린 자리에서 시전자에게 빨려 드는 굵은 피의 줄기
  var F = K.F4, G = K.G, el = f * p.dur - p.lag, o = at(V, p), w = V.vu && V.vu[p.owner], ox = w && !w.gone ? w.x * 16 + 8 : x, oy = (w && !w.gone ? w.y * 16 + 4 : y) - 7, q, i, n = 18, P = [], T = p.dur - p.lag, h0 = V.calmN ? 1 : out(u01(el / (T * 0.45))), h1 = V.calmN ? 0 : u01((el - T * 0.45) / (T * 0.5)), sx = o[0], sy = o[1] - 6, sd = (sx + sy) % 2 > 1 ? 1 : -1; if (el <= 0) return; for (i = 0; i <= n; i++) { q = h1 + (h0 - h1) * i / n; var b = sin(PI * q), dx = ox - sx, dy = oy - sy, l = Math.hypot(dx, dy) || 1; P.push([sx + dx * q - dy / l * b * 15 * sd + 2.4 * sin(q * 14 - time * 9) * b, sy + dy * q + dx / l * b * 15 * sd - 26 * b]); } g.save(); g.lineCap = g.lineJoin = 'round'; [['#1c0a30', 5.6], ['#7a2ac0', 3.8], ['#c88aff', 1.5], ['#ffffff', 0.6]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1] * (1 - h1 * 0.5); F.path(g, P, true); g.stroke(); }); g.restore(); if (h0 >= 1 || V.calmN) { G.glow(g, ox, oy, 26, '#ff2a3a', 0.8 * (1 - h1)); G.ring(g, ox, oy + 12, 24 * (1 - h1) + 4, '#ff5a5a', 0.7 * (1 - h1), { w: 2.4, sq: 0.5 }); } } });
[false, true].forEach(function (big) {
  K.reg('dracula', big, { motion: big ? '붉은 달과 성을 세우고 박쥐 떼를 쏟기' : '망토를 펴 박쥐 떼로 흩어지기',
    cast: function (c) { var B = start(c, '#e0304a', 'sink'); c.sfx('dark'); c.draAll = [c.fx('dra_moon', { x: c.ux, y: c.uy, big: big, dir: face(c), lean: c.lite, beat: B[0], dur: B[0] + (big ? 4.6 : 4) }), c.fx('c4dr_cape', { x: c.ux, y: c.uy, big: big, beat: B[0], dur: B[0] + 0.32 })]; K.G.buzz(c, 14); },
    cancel: function (c) { (c.draAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { c.draAll = c.draAll || []; c.draAll.push(c.fx('c4dr_swarm', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: 1.15 }), c.fx('c4dr_bite', { x: c.ux, y: c.uy, pts: w4pts(c, 8), lean: c.lite, dur: 0.95 }));
      c.boom('curse').boom('quakeHit').sfx('wind').shake(0.44).stop(0.08).flash('#c8162e', 0.05).light(c.ux, c.uy, 50, '#ff3a4a', 0.8, 0.9); K.G.buzz(c, [80, 40, 150]);
      c.hits(function (tx, ty, j, u) { if (j < (c.lite || c.calm ? 2 : 5)) c.fx('dra_thread', { x: c.ux, y: c.uy, owner: c.u && c.u.id, tid: u && u.id, lx: tx, ly: ty, lag: 0.34 + j * 0.06, dur: 1.5 }); }, 8); } });
});

// ───────── 탄지로 · 몸을 비틀어 솟구치는 물결 소용돌이 (납작한 고리가 아니라 올라가며 감기는 물줄기와 물마루)
// ── 8.9.30 주인공급 다듬기: 탄지로 · 루피 · 나루토가 함께 쓰는 작은 손 (붓은 sk2_gfx.js 의 K.G. 이름 앞에 f1 을 붙여 남의 것과 겹치지 않게 한다) ──
// 먼지 · 연기 덩이: 세 빛깔(그늘 · 몸 · 밝은 면)의 둥근 덩이가 부풀며 천천히 떠오른다. q 0~1 = 나이, a = 진하기, s = 크기
function f1dust(g, x, y, q, seed, a, s, C) {
  if (!(a > 0.01)) return; var n = s > 1.4 ? 8 : 5, k = 1 - Math.pow(1 - q, 3), i; C = C || ['#a8946e', '#d2c09a', '#efe4c6'];
  g.save(); g.globalAlpha *= a;
  for (i = 0; i < n; i++) { var an = hs(i, seed) * PI2, d = 15 * s * k * (0.45 + 0.55 * hs(i, seed + 1)), r = 7 * Math.sqrt(s) * (0.55 + 0.75 * k) * (0.7 + 0.6 * hs(i, seed + 2)), cx = x + cos(an) * d, cy = y + sin(an) * d * 0.42 - (6 + 14 * hs(i, seed + 3)) * q * s - r * 0.3;
    ob(g, cx, cy + r * 0.22, r * 1.06, r * 0.9, C[0]); ob(g, cx, cy, r, r * 0.84, C[1]); ob(g, cx - r * 0.22, cy - r * 0.26, r * 0.62, r * 0.48, C[2]); }
  g.restore();
}
// 작은 불혀 (더하는 겹 안에서 부른다): 바깥 · 속 두 겹이 흔들린다
function f1lick(g, x, y, w, h, t, k, c1, c2) {
  var j, hh, sw;
  for (j = 0; j < 2; j++) { hh = h * (j ? 0.62 : 1) * (0.7 + 0.3 * Math.abs(sin(t * (5 + k % 3) + k * 1.9 + j))); sw = sin(t * 6 + k * 2.3 + j) * w * 0.5;
    g.fillStyle = j ? c2 : c1; g.beginPath(); g.moveTo(x - w * (j ? 0.55 : 1), y); g.quadraticCurveTo(x - w * 0.7 + sw * 0.4, y - hh * 0.55, x + sw, y - hh); g.quadraticCurveTo(x + w * 0.7 + sw * 0.4, y - hh * 0.55, x + w * (j ? 0.55 : 1), y); g.fill(); }
}
function f1buzz(c, ms) { if (K.G) K.G.buzz(c, ms); }
// 8.9.30 잔손질: 옛 그림책의 파도처럼 (짙은 테 · 푸른 몸 · 밝은 물결 줄 · 흰 물마루) 박자마다 다른 칼길을 긋는다.
//   ① 가로로 크게 감는 물결 ② 세로로 도는 물레방아 ③ 솟구쳐 감기는 소용돌이 (각성의 넷째는 땅에 긋는 큰 원과 떠오르는 해).
//   길잡이(a): n 맞은 박자 수 · at[] 그 시각 · tx ty 맞는 적의 자리(칸) · end 끝난 시각 · cancel 끊김
var TN = { w: { d: '#0a2a6a', m: '#2a8ae8', l: '#bfe6ff', g: '#3aa8ff' }, f: { d: '#5a0a06', m: '#ff5a1a', l: '#ffd05a', g: '#ff6a1a' } };
function tnBand(g, P, wf, col) {      // 길을 따라 굵기가 달라지는 띠 (wf(q) = 반 굵기)
  var n = P.length, i, L = [], R = [], dx, dy, d, w;
  for (i = 0; i < n; i++) { dx = P[Math.min(n - 1, i + 1)][0] - P[Math.max(0, i - 1)][0]; dy = P[Math.min(n - 1, i + 1)][1] - P[Math.max(0, i - 1)][1]; d = Math.sqrt(dx * dx + dy * dy) || 1; w = wf(i / (n - 1)); L.push([P[i][0] - dy / d * w, P[i][1] + dx / d * w]); R.push([P[i][0] + dy / d * w, P[i][1] - dx / d * w]); }
  g.fillStyle = col; g.beginPath(); for (i = 0; i < n; i++) g[i ? 'lineTo' : 'moveTo'](L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
// 물결 칼길 한 줄: 짙은 테, 몸, 밝은 물결 줄 둘, 머리 쪽의 흰 물마루 (불길이면 바깥으로 타는 불혀)
function tnRibbon(g, G, P, W, C, fire, t, al, lite) {
  var n = P.length, i, q, prof = function (k) { return function (q) { return (W * Math.pow(sin(PI * Math.min(1, q * 0.92 + 0.08)), 0.6) + (k > 0 ? 1.5 : 0)) * (k < 0 ? 0.32 : 1); }; };
  if (n < 3 || !(al > 0)) return;
  g.save(); g.globalAlpha *= al;
  tnBand(g, P, prof(1), C.d); tnBand(g, P, prof(0), C.m);
  g.lineCap = 'round'; g.strokeStyle = C.l; g.lineWidth = 0.9;
  [-0.5, 0.42].forEach(function (off) { g.beginPath(); for (i = 1; i < n - 1; i++) { var dx = P[i + 1][0] - P[i - 1][0], dy = P[i + 1][1] - P[i - 1][1], d = Math.sqrt(dx * dx + dy * dy) || 1, w = prof(0)(i / (n - 1)) * off; g[i > 1 ? 'lineTo' : 'moveTo'](P[i][0] - dy / d * w, P[i][1] + dx / d * w); } g.stroke(); });
  tnBand(g, P, prof(-1), '#ffffff');
  if (fire) { g.globalCompositeOperation = 'lighter'; for (i = 2; i < n - 1; i += lite ? 4 : 2) { q = i / (n - 1); f1lick(g, P[i][0], P[i][1] - 1, 3.4, (7 + 9 * hs(i, 3)) * sin(PI * q), t, i, C.m, C.l); } }
  else for (i = Math.max(1, Math.floor(n * 0.55)); i < n; i += lite ? 3 : 2) {      // 물마루: 흰 거품 알 (짙은 테가 있다)
    var dx2 = P[i][0] - P[i - 1][0], dy2 = P[i][1] - P[i - 1][1], d2 = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1, w2 = prof(0)(i / (n - 1)) + 1.5, r = 1.6 + 2 * hs(i, 5), fx = P[i][0] + dy2 / d2 * w2, fy = P[i][1] - dx2 / d2 * w2;
    ob(g, fx, fy, r + 0.9, r + 0.9, C.d); ob(g, fx, fy, r, r, '#ffffff'); ob(g, fx + 0.5, fy + 0.5, r * 0.45, r * 0.45, C.l); }
  g.restore();
  G.glow(g, P[n - 1][0], P[n - 1][1], W * 2.2, C.g, 0.7 * al);
}
// 바닥: 쓰는 이와 맞는 적 사이에 깔리는 물거울과 잔물결 (각성은 달아오른 땅). 끝나면 웅덩이에 물결이 잦아든다 (각성은 그을린 큰 원에 불이 남는다)
kind('tn_pool', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var C = TN[p.fire ? 'f' : 'w'], el = f * p.dur, now = V.gclk, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 1) / 1), t = G.t(V, time), tx = a.tx * 16 + 8, ty = a.ty * 16 + 10, mx = (x + tx) / 2, my = (y + 2 + ty) / 2, k = G.out(el / 0.35), R = 36, i, q;
  g.save(); g.globalAlpha *= fade;
  G.soft(g, mx, my, R * 1.5 * k, p.fire ? '#1a0604' : '#061a3a', 0.5 * u01(el / 0.2), 0.6);
  G.glow(g, mx, my, R * 1.3 * k, C.g, (p.fire ? 0.3 : 0.22) * (0.8 + 0.2 * sin(t * 4)), 0.55);
  for (i = 0; i < 3; i++) { q = (el * 0.9 + i / 3) % 1; G.ring(g, i ? tx : x, (i ? ty : y + 2), 4 + R * 0.9 * q, p.fire ? C.l : C.l, (1 - q) * 0.5 * k, { w: 1.1, core: false }); }      // 잔물결 (각성은 열기의 고리)
  for (i = 0; i < Math.min(a.n, 4); i++) { q = (now - a.at[i]) / 0.5; if (q < 1) G.ring(g, tx, ty, 6 + 34 * G.out(q), '#ffffff', (1 - q) * 0.8, { w: 2 * (1 - q) + 0.5 }); }
  if (!V.lite) { if (p.fire) G.embers(g, mx, my + 8, R * 2, 40, t, 7, C.l, 10, k); else for (i = 0; i < 9; i++) { q = (t * 0.9 + hs(i, 2)) % 1; G.glow(g, mx + (hs(i, 3) - 0.5) * R * 2.2, my + (hs(i, 4) - 0.5) * R * 0.9, 1.5 + 1.5 * sin(PI * q), '#ffffff', 0.8 * sin(PI * q) * k); } }      // 물비늘
  if (end && p.fire) {      // 그을린 큰 원: 검은 홈에 불씨가 남아 잦아든다
    q = 1 - u01(ue / 2.2);
    g.save(); g.translate(tx, ty - 2); g.scale(1, 0.5); g.strokeStyle = '#1a0a08'; g.lineWidth = 4; g.globalAlpha = fade * 0.75; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke();
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = C.m; g.lineWidth = 2.2; g.globalAlpha = fade * q; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke(); g.strokeStyle = C.l; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 0, 30, 0, PI2); g.stroke(); g.restore();
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= q;
    for (i = 0; i < (V.lite ? 6 : 14); i++) { var an = i / 14 * PI2; f1lick(g, tx + cos(an) * 30, ty - 2 + sin(an) * 15, 3.6, (8 + 8 * hs(i, 6)) * (0.4 + 0.6 * q), t, i, C.m, C.l); }
    g.restore();
  }
  g.restore();
} });
// 칼길 한 번. cut: 0 가로로 감는 물결 · 1 세로 물레방아 · 2 솟구치는 소용돌이 · 3 땅에 긋는 큰 원
kind('tn_cut', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = TN[p.fire ? 'f' : 'w'], t = G.t(V, time), tx = x + p.qx * 16, ty = y + p.qy * 16, d = p.dir, an0 = Math.atan2(ty - y, tx - x), D = Math.sqrt((tx - x) * (tx - x) + (ty - y) * (ty - y)), n = V.lite ? 16 : 28, i, P = [];
  var hq = G.out(u01(f / 0.42)), tq = G.out(u01((f - 0.3) / 0.62)) * 0.96, al = f < 0.6 ? 1 : (1 - f) / 0.4, W = p.cut > 1 ? 6.5 : 5.2;
  function pt(u) {
    var an, r;
    if (p.cut === 0) { an = an0 + d * (u - 0.5) * 2.7; r = D + 7; return [x + cos(an) * r, y - 8 + sin(an) * r * 0.66]; }
    if (p.cut === 1) { an = -PI / 2 - d * 0.5 + d * u * PI2 * 1.2; return [tx + cos(an) * 12 * (0.7 + 0.3 * u), ty - 15 + sin(an) * 20 * (0.7 + 0.3 * u)]; }
    if (p.cut === 2) { an = an0 + PI + d * u * PI2 * 1.7; r = 24 * (0.45 + 0.55 * u); return [tx + cos(an) * r, ty - 2 + sin(an) * r * 0.46 - u * 50]; }
    an = an0 + PI + d * u * PI2 * 1.06; return [tx + cos(an) * 30, ty - 2 + sin(an) * 15];
  }
  if (hq <= tq + 0.02) return;
  for (i = 0; i <= n; i++) P.push(pt(tq + (hq - tq) * i / n));
  tnRibbon(g, G, P, W, C, p.fire, t, al, V.lite);
  var h = P[n];
  if (f < 0.45) { G.flare(g, h[0], h[1], 11, p.fire ? C.l : '#ffffff', 1 - f / 0.45, t * 2); if (!V.lite) G.sparks(g, h[0], h[1], f / 0.45, 3 + p.cut, p.fire ? C.l : C.l, { n: 7, r: 20, up: 0.5, len: 6 }); }
  if (!p.fire && !V.calmN) for (i = 0; i < (V.lite ? 4 : 10); i++) { var q2 = pt(tq + (hq - tq) * hs(i, 3 + p.cut)), dr = u01(f * 1.8 - hs(i, 5)); g.save(); g.globalAlpha *= al * (1 - dr); ob(g, q2[0] + (hs(i, 7) - 0.5) * 14, q2[1] + 4 + dr * 16, 1.5, 2.4, '#ffffff'); ob(g, q2[0] + (hs(i, 7) - 0.5) * 14, q2[1] + 5 + dr * 16, 1, 1.5, C.l); g.restore(); }      // 떨어지는 물방울
} });
// 맞은 자리들 (한 조각이 모두 그린다): 물보라나 불티, 어긋난 칼금 하나씩
kind('tn_nick', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, C = TN[p.fire ? 'f' : 'w'], P = p.pts, j; if (!G) return;
  for (j = 0; j < P.length; j++) { var px = x + P[j][0] * 16, py = y + P[j][1] * 16 - 9, an = p.i * 1.3 + j * 0.8, ca = cos(an) * 13, sa = sin(an) * 9;
    if (p.fire) { G.glow(g, px, py, 10 + 8 * f, C.m, (1 - f) * 0.8); if (!V.lite) G.sparks(g, px, py, f, j + 2, C.l, { n: 6, r: 18, up: 0.8, len: 6 }); } else G.splash(g, px, py + 8, 11, f, j + p.i, C.l, 0.9);
    if (f < 0.7) G.streak(g, px - ca, py - sa, px + ca, py + sa, 1.7, '#ffffff', 1 - f / 0.7); }
} });
// 끝내기. 기본: 솟는 물기둥과 큰 물보라, 흰 거품의 고리, 그 뒤에 내리는 빗줄기와 물안개. 각성: 떠오르는 해와 화면 위로 솟는 불기둥
kind('tn_fin', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = TN[p.fire ? 'f' : 'w'], el = f * p.dur, t = G.t(V, time), lite = V.lite, i, q, k, al;
  if (el < 0.14) G.glow(g, x, y - 8, 60, '#ffffff', (1 - el / 0.14) * 0.7);
  if (el < 0.75) { q = el / 0.75; G.ring(g, x, y + 4, 10 + 64 * G.out(q), '#ffffff', (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) G.ring(g, x, y + 4, 8 + 48 * G.out((el - 0.08) / 0.67), C.g, (1 - q) * 0.8, { w: 2.2 }); }
  if (p.fire) {
    var top = Math.max(120, y + 4 - (V.cam.y - 20)), hh = top * G.back(el / 0.22) * (1 - 0.85 * u01((el - 0.75) / 0.5)), sy = y - 40 - 16 * G.out(el / 0.7), sr;
    al = 1 - u01((el - 0.8) / 0.45);
    if (al > 0) { G.pillar(g, x, y + 6, 24 * (0.96 + 0.06 * sin(t * 21)), hh, C.g, al); G.pillar(g, x, y + 6, 12, hh * 0.96, C.l, al * 0.9); }
    sr = 18 * G.back(el / 0.26) * (1 + 0.25 * u01((el - 0.7) / 0.6)); al = 1 - u01((el - 0.7) / 0.6);      // 해: 번짐 · 붉은 테 · 주황 몸 · 밝은 속, 둘레의 햇살
    if (al > 0) { G.glow(g, x, sy, sr * 2.6, C.g, 0.55 * al); G.lines(g, x, sy, sr * 1.15, sr * (1.7 + 0.25 * sin(t * 6)), 18, 9, C.l, 0.8 * al, 1);
      g.save(); g.globalAlpha *= al; ob(g, x, sy, sr + 1.6, sr + 1.6, C.d); ob(g, x, sy, sr, sr, C.m); ob(g, x, sy, sr * 0.78, sr * 0.78, '#ff8a2a'); ob(g, x - sr * 0.12, sy - sr * 0.12, sr * 0.52, sr * 0.52, C.l); g.restore(); G.glow(g, x, sy, sr * 0.8, '#ffffff', 0.6 * al); }
    if (!lite) { G.embers(g, x, y + 8, 70, 120, t * 2.4, 13, C.l, 16, Math.min(1, el * 6) * (1 - u01((el - 1) / 1))); if (el < 0.9) { G.sparks(g, x, y - 6, el / 0.9, 6, C.l, { n: 16, r: 50, up: 1, len: 9 }); G.debris(g, x, y + 4, el / 0.9, 9, '#5a2a1a', { n: 8, r: 36, h: 24, s: 2.6 }); } }
    q = u01((el - 0.5) / (p.dur - 0.5)); if (q > 0) f1dust(g, x, y - 6, q, 41, 0.5 * (1 - Math.pow(q, 2)), 1, ['#3a2a2a', '#6a5650', '#a4928a']);
    return;
  }
  al = 1 - u01((el - 0.35) / 0.35); k = G.back(el / 0.2);      // 물기둥
  if (al > 0) { G.pillar(g, x, y + 6, 18, 86 * k, C.g, al); G.pillar(g, x, y + 6, 8, 76 * k, '#ffffff', al * 0.8); }
  if (el < 0.9) { G.splash(g, x, y + 4, 34, el / 0.9, 4, C.l, 1); q = G.out(el / 0.6);      // 흰 거품의 고리 (짙은 테)
    g.save(); g.globalAlpha *= 1 - u01((el - 0.45) / 0.45); for (i = 0; i < (lite ? 8 : 16); i++) { var an = i / 16 * PI2 + hs(i, 2), r = (12 + 34 * q) * (0.9 + 0.2 * hs(i, 3)), br = 2.2 + 2.4 * hs(i, 4), fx = x + cos(an) * r, fy = y + 4 + sin(an) * r * 0.5 - 12 * sin(PI * Math.min(1, el / 0.6)) * hs(i, 5); ob(g, fx, fy, br + 0.9, br + 0.9, C.d); ob(g, fx, fy, br, br, '#ffffff'); } g.restore(); }
  al = Math.min(1, el * 5) * (1 - u01((el - 1.1) / 0.8));      // 빗줄기: 솟았던 물이 비가 되어 내린다
  if (al > 0 && !V.calmN) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = C.l; g.lineWidth = 1; g.lineCap = 'round'; g.beginPath();
    for (i = 0; i < (lite ? 10 : 24); i++) { q = (t * 1.9 + hs(i, 6)) % 1; var rx = x + (hs(i, 7) - 0.5) * 96, ry = y - 70 + q * 78; g.moveTo(rx, ry); g.lineTo(rx - 1.5, ry + 7); }
    g.globalAlpha *= al * 0.7; g.stroke(); g.restore(); }
  q = u01(el / p.dur); for (i = 0; i < (lite ? 2 : 5); i++) G.soft(g, x + (hs(i, 8) - 0.5) * 60 + sin(t * 0.7 + i) * 4, y + 2 - 6 * q - 8 * hs(i, 9), 16 + 10 * q, '#e8f6ff', 0.32 * sin(PI * Math.min(1, q * 1.15)));      // 물안개
} });
[false, true].forEach(function (big) {
  K.reg('tanjiro', big, { motion: big ? '불길 칼로 둘레를 감아 돌고 큰 원 긋기' : '몸을 비틀어 물결 칼로 감아 돌기',
    cast: function (c) {
      var B = start(c, big ? '#ff6a1a' : '#3aa8ff', 'back'), T = B[B.length - 1], a = c.tna = { n: 0, at: [], tx: c.cx, ty: c.cy }, s = c.cx < c.ux - 0.05 ? -1 : 1;
      c.dim(T - 0.35).sfx('charge');
      c.fx('tn_pool', { x: c.ux, y: c.uy, a: a, fire: big, dur: T + (big ? 2.8 : 2.4) });
      if (c.u && !c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, T: '후우…', c: big ? ['#3a0a06', '#fff0d0'] : ['#0a2a5a', '#f0faff'], dur: Math.max(0.55, B[0] + 0.3) });
      c.ring(c.ux, c.uy + 0.3, 30, big ? '#ffd05a' : '#bfe6ff', { dur: 0.4, inv: true });
      c.light(c.ux, c.uy, 28, big ? '#ff6a1a' : '#3aa8ff', 0.5, 0.3); f1buzz(c, 16);
    },
    beat: function (c, i, L) {
      var a = c.tna || (c.tna = { n: 0, at: [], tx: c.cx, ty: c.cy }), id = c.ids && c.ids[0], q = id != null && c.pos(id) || [a.tx, a.ty], now = c.V.gclk, pts = [], x = c.ux, y = c.uy, C = TN[big ? 'f' : 'w'];
      a.n = i + 1; a.at[i] = now; a.tx = q[0]; a.ty = q[1];
      if (L && big) { c.fx('p3_trace', { x: q[0], y: q[1], key: 'p3_fwave', track: a, cool: 3, keep: 0.25, rc: '#ffd08a', dur: 4 }); c.fx('p3_tn_dawn', { x: q[0], y: q[1], a: a, d: 0.07, dur: 3.83 }); }      // 그림은 sk2_3e 의 p3_ 조각
      if (L) { a.end = now; c.fx(big ? 'tn_fin' : 'p3_tn_drake', { x: q[0], y: q[1], fire: big, a: a, s: q[0] < x - 0.05 ? -1 : 1, dur: big ? 2.3 : 3.5 }); }      // 끝내기의 큰 조각을 먼저
      c.fx('tn_cut', { x: x, y: y, qx: q[0] - x, qy: q[1] - y, cut: L ? (big ? 3 : 2) : i % 3, dir: i % 2 ? -1 : 1, fire: big, dur: L ? 0.8 : 0.55 });
      c.hits(function (tx, ty) { pts.push([tx - x, ty - y]); }, 6);
      if (pts.length) c.fx('tn_nick', { x: x, y: y, pts: pts, i: i, fire: big, dur: 0.45 });
      c.sfx(big ? 'fire' : 'water').sfx('slash').light(q[0], q[1], 30, C.g, 0.55, 0.25);
      if (!c.calm) c.pose('spin', 0.22, 3);
      if (!L) { c.shake(0.13).stop(0.025); f1buzz(c, 24); return; }
      c.shake(big ? 0.45 : 0.3).stop(big ? 0.09 : 0.06).flash('#ffffff', big ? 0.1 : 0.07).boom('quakeHit').sfx('slam');
      if (big) c.wash('#ff4a1c', 0.1, 0.9);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, big ? ['#ffe08a', '#ff6a1a'] : ['#e8f8ff', '#3aa8ff'], c.lite ? 2 : 5, { spd: 60, up: 30, life: 0.45 }); }, 6);
      f1buzz(c, big ? [80, 40, 150, 40, 100] : [70, 40, 130]);
      if (big && !c.calm) [0.25, 0.5].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.2 - 0.06 * j); }); });
    },
    cancel: function (c) { if (c.tna) c.tna.cancel = true; } });
});
// ───────── 존 스노우 · 얼음 장벽과 흰 늑대 ─────────
//   등 뒤로 하늘만큼 높은 얼음 장벽이 땅에서 솟아오르고 눈보라가 옆으로 몰아친다 (jon_ridge · jon_snow) → 각성은 집채만 한 흰 늑대가 장벽 앞을 뛰어넘으며 적을 훑는다 (jon_wolf)
//   → 거대한 검이 하늘에서 내리꽂혀 얼어붙은 적을 깨뜨린다 (jon_cleave · c4jn_break) → 검은 꽂힌 채 눈에 덮여 가고, 눈발은 땅이 식을 때까지 비껴 날린다 (jon_field, 이 영웅만의 여운)
function jnWall() { return K.F4.bake('jn_wall', 250, 112, 3, function (q) { var F = K.F4, i, j, T = [], B = [], n = 12; for (i = 0; i <= n; i++) T.push([i / n * 250, 14 + 9 * hs(i, 3) - 5 * (i % 2)]); F.path(q, T.concat([[250, 112], [0, 112]])); q.lineJoin = 'round'; q.lineWidth = 4; q.strokeStyle = '#12305a'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, 0, 112, [0, '#f4fcff', 0.35, '#b4dcf6', 1, '#4a86c0']); q.fill(); for (i = 0; i < n; i++) { var x0 = T[i][0], x1 = T[i + 1][0], m = (x0 + x1) / 2 + 6 * (hs(i, 5) - 0.5), y1 = 48 + 20 * hs(i, 7); F.path(q, [T[i], T[i + 1], [m, y1]]); q.fillStyle = i % 2 ? 'rgba(255,255,255,.75)' : 'rgba(200,234,252,.7)'; q.fill(); F.path(q, [T[i + 1], [x1 + 2, 112], [m + 2, 112], [m, y1]]); q.fillStyle = i % 2 ? 'rgba(44,104,166,.55)' : 'rgba(70,134,196,.5)'; q.fill(); F.path(q, [[m, y1], [m + 2, 112], [x0 + 5, 112]]); q.fillStyle = 'rgba(150,206,240,.45)'; q.fill(); q.strokeStyle = 'rgba(255,255,255,.85)'; q.lineWidth = 1.5; q.beginPath(); q.moveTo(T[i][0], T[i][1]); q.lineTo(m, y1); q.lineTo(T[i + 1][0], T[i + 1][1]); q.stroke(); } for (j = 0; j < 9; j++) { q.strokeStyle = '#1e4a80'; q.lineWidth = 1.4; q.beginPath(); var cx = 12 + j * 28, cy = 30 + 30 * hs(j, 9); q.moveTo(cx, cy); q.lineTo(cx + 6, cy + 12); q.lineTo(cx + 1, cy + 22); q.lineTo(cx + 7, cy + 34); q.stroke(); } T.forEach(function (b, k) { q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(b[0], b[1] - 1, 15, 6 + 3 * hs(k, 11), 0, 0, PI2); q.fill(); q.fillStyle = '#d0e8f8'; q.beginPath(); q.ellipse(b[0] + 2, b[1] + 3, 11, 3, 0, 0, PI2); q.fill(); }); q.globalCompositeOperation = 'destination-out'; q.fillStyle = F.lg(q, 0, 0, 250, 0, [0, 'rgba(0,0,0,1)', 0.1, 'rgba(0,0,0,0)', 0.9, 'rgba(0,0,0,0)', 1, 'rgba(0,0,0,1)']); q.fillRect(0, 0, 250, 112); }); }
function jnFlake() { return K.F4.bake('jn_bank', 60, 26, 3, function (q) { var i, F = K.F4; for (i = 0; i < 12; i++) { var x = 10 + 40 * hs(i, 3), y = 15 + 4 * hs(i, 5), r = 5 + 5 * hs(i, 7); q.fillStyle = F.rg(q, x - 1, y - r * 0.5, 0, r, [0, '#ffffff', 0.6, '#eaf6fe', 1, 'rgba(160,204,234,0)']); q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } }); }
kind('jon_ridge', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, up = V.calmN ? 1 : G.back(u01(el / 0.45)), dn = u01((el - p.dur + 0.9) / 0.9), a = 1 - dn, t = V.calmN ? 0 : time, base = y - 22, H = 112 * (p.big ? 0.98 : 0.8), i; if (!(a > 0)) return; G.soft(g, x, base + 6, 140, '#0c2448', 0.7 * a, 0.3); G.glow(g, x, base - H * 0.6 * up, 100, '#7ac4ff', 0.62 * a); g.save(); g.beginPath(); g.rect(S.x0 - 10, S.y0 - 80, S.x1 - S.x0 + 20, base + 6 - S.y0 + 80); g.clip(); F.put(g, jnWall(), x + (el < 0.45 && !V.calmN ? sin(el * 80) * 1.5 : 0), base - H / 2 + H * (1 - up) + 40 * dn * dn, 0.98, H / 112, 0, a); g.restore(); for (i = 0; i < 9; i++) { F.put(g, jnFlake(), x + (i - 4) * 27, base + 5 + 2 * hs(i, 3), 0.8, 0.62, 0, a * Math.min(1, el / 0.3)); if (el < 0.7 && !V.calmN) G.dust(g, x + (i - 4) * 27, base + 4, u01(el / 0.7), i * 3, 0.8 * (1 - el / 0.7), 1, ['#9cc4e4', '#dceefa', '#ffffff']); } if (!V.calmN) for (i = 0; i < 5; i++) G.flare(g, x + (hs(i, 7) - 0.5) * 200, base - H * (0.3 + 0.6 * hs(i, 9)), 12, '#ffffff', a * u01(sin(t * 2.8 + i * 2) * 1.7 - 0.7), 0.3); } });
kind('jon_snow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 옆으로 몰아치는 눈보라 (화면 전체)
  if (V.calmN) return; var S = K.F4.scr(V), el = f * p.dur, a = Math.min(1, el / 0.3, (p.dur - el) / 0.8) * (p.zid != null ? 0.85 : 1), W = S.x1 - S.x0, H = S.y1 - S.y0, n = p.lean ? 12 : p.zid != null ? 40 : 64, i; if (!(a > 0)) return; g.save(); g.lineCap = 'round'; for (i = 0; i < n; i++) { var dp = 0.5 + 0.9 * hs(i, 3), q = (time * (0.5 + 0.55 * dp) + hs(i, 5)) % 1, px = S.x0 - 20 + (W + 40) * (1 - q), py = S.y0 + ((hs(i, 7) + q * 0.42) % 1) * H * 0.86 + 5 * sin(time * 3 + i); g.globalAlpha = a * (0.55 + 0.4 * hs(i, 9)) * sin(PI * q); if (i % 3) { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(px, py, 1 + 1.5 * dp, 0, PI2); g.fill(); } else { g.strokeStyle = '#eaf6ff'; g.lineWidth = 1.1 * dp; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 15 * dp, py - 5 * dp); g.stroke(); } } g.restore(); } });
function jnWolf(k) {      // 달리는 큰 흰 늑대 (150 × 96, 오른쪽을 본다). k 0 뻗은 몸 · 1 모은 몸
  return K.F4.bake('jn_wolf' + k, 156, 100, 3, function (q) { var F = K.F4, i; q.lineJoin = 'round'; function sh(P, c, w) { F.path(q, P); q.lineWidth = w || 4; q.strokeStyle = '#1a3050'; q.stroke(); q.fillStyle = c; q.fill(); } var far = F.lg(q, 0, 30, 0, 96, [0, '#8aa4c4', 1, '#5a7698']), near = F.lg(q, 0, 16, 0, 92, [0, '#ffffff', 0.45, '#e0eef8', 1, '#9cb8d4']);
  (k ? [[[46, 54], [60, 58], [70, 76], [80, 90], [70, 92], [60, 82], [44, 70]], [[100, 54], [110, 60], [98, 74], [84, 86], [76, 82], [88, 70]]] : [[[36, 46], [44, 58], [26, 70], [8, 86], [0, 82], [16, 64]], [[104, 50], [118, 58], [134, 74], [148, 82], [144, 88], [128, 82], [108, 68]]]).forEach(function (P) { sh(P, far); });      // 먼 쪽 다리
  sh(k ? [[36, 42], [18, 30], [4, 34], [-2, 46], [6, 44], [4, 52], [14, 47], [14, 55], [26, 50], [34, 54]] : [[34, 38], [18, 22], [4, 20], [-4, 28], [4, 30], [-2, 38], [10, 36], [8, 44], [22, 42], [32, 50]], near);      // 꼬리
  sh([[30, 42], [44, 32], [66, 30], [86, 22], [104, 20], [116, 30], [118, 48], [110, 62], [92, 66], [70, 62], [50, 64], [36, 58]], near);
  (k ? [[[40, 50], [54, 54], [60, 70], [74, 86], [88, 90], [86, 96], [70, 95], [52, 84], [38, 66]], [[104, 52], [116, 58], [112, 74], [98, 88], [88, 94], [84, 89], [96, 76], [100, 66]]] : [[[34, 46], [48, 54], [42, 68], [22, 78], [12, 94], [4, 93], [10, 76], [28, 64]], [[106, 50], [118, 52], [132, 62], [146, 66], [154, 74], [150, 80], [136, 76], [114, 70], [102, 62]]]).forEach(function (P) { sh(P, near); });
  sh([[92, 30], [90, 16], [98, 20], [98, 6], [106, 13], [110, 0], [116, 12], [126, 14], [138, 20], [152, 26], [154, 32], [142, 36], [150, 40], [140, 44], [126, 42], [120, 52], [112, 48], [108, 58], [102, 48], [96, 52]], near); F.path(q, [[136, 34], [154, 32], [142, 36], [150, 40], [138, 41], [130, 38]]); q.fillStyle = '#7a1a22'; q.fill(); q.fillStyle = '#ffffff'; [[148, 32], [142, 33.4]].forEach(function (t) { F.path(q, [[t[0] - 1.6, t[1]], [t[0] + 1.6, t[1]], [t[0], t[1] + 5]]); q.fill(); }); q.fillStyle = '#1a2030'; q.beginPath(); q.arc(152, 27, 2.6, 0, PI2); q.fill(); F.path(q, [[122, 20], [132, 24], [124, 26]]); q.fillStyle = '#3a0408'; q.fill(); F.path(q, [[124, 21.4], [130.4, 24], [125, 25]]); q.fillStyle = '#ff2a2a'; q.fill(); q.strokeStyle = 'rgba(90,130,170,.7)'; q.lineWidth = 1.5; for (i = 0; i < 9; i++) { q.beginPath(); q.moveTo(44 + i * 7, 40 + (i % 3) * 6); q.lineTo(39 + i * 7, 45 + (i % 3) * 6); q.stroke(); } }); }
kind('jon_wolf', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적 사이를 뛰어넘는 흰 늑대
  var F = K.F4, G = K.G, el = f * p.dur, q = V.calmN ? 0.5 : u01(f), s = p.s || 1, px = x + s * (-170 + 350 * q), hop = Math.abs(sin(q * PI * 2)), py = y - 22 - 34 * hop, a = Math.min(1, f / 0.1, (1 - f) / 0.12), i; if (!(a > 0)) return; G.soft(g, px, y + 10, 48 - 14 * hop, '#0c2448', 0.6 * a, 0.36); if (!V.calmN) for (i = 3; i >= 1; i--) { var u = q - i * 0.035; F.put(g, jnWolf(hop > 0.5 ? 0 : 1), x + s * (-170 + 350 * u), y - 22 - 34 * Math.abs(sin(u * PI * 2)), s, 1, 0, a * 0.16); } F.put(g, jnWolf(hop > 0.45 ? 0 : 1), px, py, s, 1, s * 0.3 * cos(q * PI * 2) * (sin(q * PI * 2) > 0 ? -1 : 1), a); G.glow(g, px + s * 50, py - 26, 13, '#ff2a2a', a * 0.9); if (!V.calmN) for (i = 0; i < (p.lean ? 3 : 9); i++) { var d = q - 0.045 * i - 0.02; if (d < 0) break; G.dust(g, x + s * (-170 + 350 * d) - s * 26, y + 10, u01(i / 9 + 0.1), i + 2, 0.7 * (1 - i / 9) * a, i % 2, ['#9cc4e4', '#dceefa', '#ffffff']); } } });
function jnSword() { return K.F4.bake('jn_sword', 44, 190, 3, function (q) { var F = K.F4; q.lineJoin = 'round'; F.path(q, [[15, 52], [29, 52], [28, 170], [22, 188], [16, 170]]); q.lineWidth = 4; q.strokeStyle = '#0c1830'; q.stroke(); q.fillStyle = F.lg(q, 15, 0, 29, 0, [0, '#eef6ff', 0.46, '#a4b6cc', 0.5, '#4a5a74', 1, '#8a9cb8']); q.fill(); q.fillStyle = '#34425a'; q.fillRect(20.4, 54, 3.2, 92); q.strokeStyle = 'rgba(140,210,255,.8)'; q.lineWidth = 1; for (var i = 0; i < 9; i++) { q.beginPath(); q.moveTo(17, 62 + i * 12); q.quadraticCurveTo(20, 66 + i * 12, 17.6, 70 + i * 12); q.stroke(); } F.path(q, [[1, 44], [12, 42], [32, 42], [43, 44], [42, 52], [30, 53], [14, 53], [2, 52]]); q.lineWidth = 3.4; q.strokeStyle = '#0c1830'; q.stroke(); q.fillStyle = F.lg(q, 0, 42, 0, 53, [0, '#dfe8f4', 1, '#5a6a84']); q.fill(); q.fillStyle = '#0c1830'; q.fillRect(17, 16, 10, 27); q.fillStyle = '#5a4232'; q.fillRect(18.4, 17, 7.2, 25); q.fillStyle = '#2a1c14'; for (i = 0; i < 4; i++) q.fillRect(18.4, 20 + i * 6, 7.2, 1.8); F.path(q, [[12, 14], [12, 6], [17, 9], [22, 2], [27, 9], [32, 6], [32, 14], [26, 20], [18, 20]]); q.lineWidth = 3; q.strokeStyle = '#0c1830'; q.stroke(); q.fillStyle = '#f0f6fc'; q.fill(); q.fillStyle = '#ff3a3a'; q.fillRect(16.4, 11.4, 2.6, 2); q.fillRect(25, 11.4, 2.6, 2); }); }
kind('jon_cleave', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 하늘에서 내리꽂혀 그대로 남는 큰 검
  var F = K.F4, G = K.G, el = f * p.dur, a = 1 - u01((el - p.dur + 0.8) / 0.8), s = p.big ? 0.7 : 0.62, q = V.calmN ? 1 : u01((el + 0.07) / 0.09), px = x + p.dir * 30, gy = y + 4, vib = el > 0 && el < 0.4 && !V.calmN ? sin(el * 90) * 0.05 * (1 - el / 0.4) : 0, sn = u01((el - 0.6) / (p.dur - 1.6)), i; if (!(a > 0)) return; if (el < 0.3) { G.streak(g, px, gy - 260, px, gy, 26 * (1 - el / 0.3), '#8ad0ff', 1 - el / 0.3); G.pillar(g, px, gy + 4, 16 * (1 - el / 0.3), 230, '#bfe6ff', 1 - el / 0.3); } G.soft(g, px, gy + 4, 22, '#0c2448', 0.6 * a, 0.4); g.save(); g.beginPath(); g.rect(px - 60, gy - 420, 120, 423); g.clip(); g.translate(px, gy + 16 * s); g.rotate(p.dir * 0.09 + vib); F.put(g, jnSword(), 0, -95 * s - 220 * (1 - q), s, s, 0, a); if (sn > 0) { g.globalAlpha *= a * sn; F.put(g, jnFlake(), 0, -142 * s, 0.84 * s, 0.5 * s, 0, 1); F.put(g, jnFlake(), -1, -184 * s, 0.4 * s, 0.34 * s, 0, 1); } g.restore(); for (i = -1; i <= 1; i++) F.put(g, jnFlake(), px + i * 13, gy + 4 + Math.abs(i) * 2, 0.55 * (0.5 + 0.5 * sn), 0.5 * (0.5 + 0.6 * sn), 0, a * Math.min(1, el / 0.15)); if (el < 0.5) G.flare(g, px, gy - 12, 62 * (1 - el / 0.5), '#ffffff', 1 - el / 0.5, 0); } });
function jnChip(k) { return K.F4.bake('jn_chip' + k, 24, 24, 3, function (q) { var P = [[[12, 1], [22, 9], [17, 22], [3, 15]], [[6, 3], [20, 4], [22, 17], [8, 22]]][k], m = [12, 11]; K.F4.path(q, P); q.lineWidth = 2; q.strokeStyle = '#1a4a80'; q.stroke(); P.forEach(function (b, i) { K.F4.path(q, [b, P[(i + 1) % 4], m]); q.fillStyle = ['#ffffff', '#b4e0fa', '#5aa4dc', '#dff4ff'][i]; q.fill(); }); }); }
kind('c4jn_break', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var F = K.F4, G = K.G, el = f * p.dur, i; if (p.fin) { var q = u01(el / 0.6); G.ring(g, x, y + 7, 14 + 96 * out(q), '#bfe6ff', 1 - q, { w: 9 * (1 - q) + 0.6, sq: 0.5 }); if (!V.calmN) for (i = 0; i < (p.lean ? 6 : 20); i++) { var z = i * 2.4, r = (34 + 62 * hs(i, 3)) * out(q); if (q < 1) F.put(g, jnChip(i % 2), x + cos(z) * r, y + 4 + sin(z) * r * 0.5 - 80 * q * (1 - q) * 2 * (0.3 + hs(i, 5)), 0.3 + 0.5 * hs(i, 7), 0.3 + 0.5 * hs(i, 7), q * 8 + i, 1 - q * q); } } (p.pts || []).forEach(function (b, k) { var d = el - 0.02 * k, h = u01(d / (p.fin ? 0.6 : 0.5)), n = p.lean ? 3 : 7; if (!p.fin) { var gr = V.calmN ? 1 : G.back(u01(d / 0.16)), a = 1 - u01((d - p.dur + 0.25) / 0.25); if (gr > 0) for (i = 0; i < 4; i++) { var ox = [-10, 9, -3, 4][i], H = [24, 27, 17, 13][i] * gr; g.save(); g.globalAlpha *= a * 0.9; poly(g, [[b[0] + ox - 6, b[1] + 8], [b[0] + ox * 1.5, b[1] + 8 - H - 2], [b[0] + ox + 6, b[1] + 8]], '#1a4a80'); poly(g, [[b[0] + ox - 4.6, b[1] + 7], [b[0] + ox * 1.5, b[1] + 8 - H], [b[0] + ox, b[1] + 7]], '#f0fbff'); poly(g, [[b[0] + ox, b[1] + 7], [b[0] + ox * 1.5, b[1] + 8 - H], [b[0] + ox + 4.6, b[1] + 7]], '#7ac0ee'); g.restore(); } } if (h < 1) { G.ring(g, b[0], b[1] + 5, 5 + 24 * out(h), '#bfe6ff', 1 - h, { w: 3.4 * (1 - h) + 0.5, sq: 0.5 }); if (p.fin) { G.flare(g, b[0], b[1] - 7, 32 * (1 - h), '#ffffff', 1 - h, 0.4); if (!V.calmN) for (i = 0; i < n; i++) { z = -PI / 2 + (i - n / 2) * 0.5; r = 34 * out(h) * (0.6 + 0.4 * hs(i, k)); F.put(g, jnChip(i % 2), b[0] + cos(z) * r, b[1] - 4 + sin(z) * r + 26 * h * h, 0.44, 0.44, h * 7 + i, 1 - h * h); } } } }); } });
kind('jon_field', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 눈 덮인 땅 (남은 칸마다 눈더미가 얹힌다)
  var F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.4, (p.dur - el) / 0.8), T = p.tiles || []; if (!(a > 0)) return; T.forEach(function (b, i) { var tx = (b[0] != null ? b[0] : b.x) * 16 + 8, ty = (b[1] != null ? b[1] : b.y) * 16 + 10, d = V.calmN ? 1 : u01((el - 0.03 * (i % 9)) / 0.4); K.G.soft(g, tx, ty + 1, 15, '#3a6a9a', 0.35 * a * d, 0.6); F.put(g, jnFlake(), tx + 3 * (hs(i, 3) - 0.5), ty, 0.46 * d, 0.56 * d, 0, a); }); if (!V.calmN) T.forEach(function (b, i) { if (i % 3) return; var tx = (b[0] != null ? b[0] : b.x) * 16 + 8, ty = (b[1] != null ? b[1] : b.y) * 16 + 8; K.G.flare(g, tx, ty, 7, '#ffffff', a * u01(sin(time * 3 + i * 1.3) * 1.7 - 0.7), 0.3); }); } });
[false, true].forEach(function (big) {
  K.reg('jonsnow', big, { motion: big ? '장벽 앞에 흰 늑대를 달리고 큰 검 꽂기' : '얼음 장벽을 세우고 큰 검 내리꽂기',
    cast: function (c) {
      var B = start(c, '#cfe8ff', 'rise'), s = face(c); c.sfx('frost').sfx('wind');
      c.flurry = c.fx('jon_snow', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: B[B.length - 1] + 0.5 }); K.G.buzz(c, 14);
      if (big) c.at(B[1] - 0.42, function () {
        if (c.snowStopped) return;
        c.wolf = c.fx('jon_wolf', { x: c.ux, y: c.uy, s: s, lean: c.lite, dur: 0.86 }); c.sfx('hf_roar');
      });
    },
    cancel: function (c) {
      // 시전 때 예약한 눈바람만 거둔다. 이미 깔린 눈밭은 땅의 남은 시간을 따른다.
      c.snowStopped = true;
      if (c.flurry) c.flurry.t = c.flurry.dur;
      if (c.wolf) c.wolf.t = c.wolf.dur;
      if (c.ridge) c.ridge.t = c.ridge.dur;
    },
    beat: function (c, i, L) {
      var B = c.S.beats, gap = B[B.length - 1] - B[0];
      if (!i) c.ridge = c.fx('jon_ridge', { x: c.ux, y: c.uy, big: big, lean: c.lite, beat: gap, dur: gap + (big ? 4 : 3.6) });
      if (L) c.fx('jon_cleave', { x: c.ux, y: c.uy, big: big, lean: c.lite, dir: face(c), dur: big ? 4.6 : 4.2 });
      c.fx('c4jn_break', { x: c.ux, y: c.uy, pts: w4pts(c, 8), fin: L, lean: c.lite, dur: L ? 0.9 : Math.min(0.8, gap) });
      if (L) c.boom('quakeHit').flash('#dff0ff', 0.05);
      K.G.buzz(c, L ? [80, 40, 150] : 24);
      c.sfx(L ? 'iceBreak' : 'frost').shake(L ? 0.48 : 0.24).stop(L ? 0.09 : 0.03).light(c.ux, c.uy, 50, '#a8dcff', 0.7, L ? 0.8 : 0.3);
    },
    zone: function (c, e) {
      c.fx('jon_field', { x: c.ux, y: c.uy, tiles: e.tiles, zid: e.zid, big: big, lean: c.lite, dur: e.dur });
      c.fx('jon_snow', { x: c.ux, y: c.uy, zid: e.zid, lean: c.lite, dur: e.dur });
    } });
});

// ───────── 대너리스 · 긴 목을 드리운 용과 줄을 삼키는 불 ─────────
//   큰 날개 그림자가 땅을 훑고 지나간다 (dn_shadow) → 화면 밖에서 비늘 덮인 긴 목이 휘어 내려와 입을 벌리고, 목을 타고 불빛이 올라온다 (dn_head)
//   → 불길이 덩이덩이 부풀며 줄 끝까지 몰아친다 (dn_breath: 흰 불 · 노란 불 · 붉은 불 · 검은 연기로 식는다). 각성은 초록 용과 흰 용이 함께 세 갈래로 뿜어 끝에서 불기둥으로 합쳐진다
//   → 땅이 유리처럼 녹아 붉게 갈라지고 불길이 줄지어 타다 잦아들며 재가 날린다 (dn_scorch, 이 영웅만의 여운)
var DNC = [['#1e0504', '#5e100c', '#a8241a', '#ef6a3c', '#ffd08a'], ['#061408', '#14401e', '#2f7a38', '#7ac85a', '#e4f0a0'], ['#241a10', '#8a6a44', '#d8c098', '#fff4dc', '#ffe08a']];
function dnSkull(k) {      // 용의 위쪽 머리 (100 × 66, 오른쪽을 본다, 목은 왼쪽 30,38 에 닿는다)
  return K.F4.bake('dn_skull' + k, 104, 66, 4, function (q) { var F = K.F4, C = DNC[k], i, j; function horn(a, b, c, w) { q.beginPath(); q.moveTo(a[0], a[1] - w); q.quadraticCurveTo(b[0], b[1] - w, c[0], c[1]); q.quadraticCurveTo(b[0], b[1] + w, a[0], a[1] + w); q.closePath(); q.lineWidth = 2.2; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, c[0], c[1], a[0], a[1], [0, '#f6e6c4', 0.4, '#a8865a', 1, '#3a2416']); q.fill(); }
    horn([36, 24], [20, 20], [3, 2], 4); horn([32, 31], [16, 32], [1, 20], 3.4); horn([33, 40], [20, 45], [8, 40], 2.6);
    q.beginPath(); q.moveTo(20, 30); q.bezierCurveTo(28, 19, 40, 14, 50, 15); q.bezierCurveTo(56, 11, 62, 13, 66, 18); q.bezierCurveTo(78, 20, 90, 24, 98, 30); q.bezierCurveTo(103, 34, 102, 41, 97, 42); q.lineTo(56, 42); q.bezierCurveTo(50, 47, 40, 52, 22, 54); q.closePath(); q.lineWidth = 2.8; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, 0, 14, 0, 52, [0, C[3], 0.2, C[2], 0.55, C[1], 1, C[0]]); q.fill(); q.save(); q.clip();
    for (j = 0; j < 6; j++) for (i = 0; i < 14; i++) { var x = 18 + i * 6 + (j % 2) * 3, y = 17 + j * 6; q.strokeStyle = C[0]; q.globalAlpha = 0.5; q.lineWidth = 0.8; q.beginPath(); q.arc(x, y, 3.3, 0.2, PI - 0.2); q.stroke(); q.strokeStyle = C[3]; q.globalAlpha = 0.28; q.beginPath(); q.arc(x, y - 0.9, 3, 0.4, PI - 0.4); q.stroke(); } q.globalAlpha = 1; q.fillStyle = 'rgba(0,0,0,.35)'; q.beginPath(); q.moveTo(44, 30); q.quadraticCurveTo(64, 34, 98, 38); q.lineTo(98, 46); q.lineTo(30, 56); q.fill(); q.restore();
    q.fillStyle = C[0]; q.beginPath(); q.moveTo(48, 22); q.quadraticCurveTo(58, 18, 68, 25); q.quadraticCurveTo(60, 31, 50, 29); q.fill(); q.fillStyle = C[4]; q.beginPath(); q.ellipse(59, 25.6, 5.2, 2.7, 0.25, 0, PI2); q.fill(); q.fillStyle = '#ffffff'; q.beginPath(); q.ellipse(58, 24.9, 2, 1, 0.25, 0, PI2); q.fill(); q.fillStyle = '#120202'; q.beginPath(); q.ellipse(60, 25.6, 0.9, 2.5, 0.1, 0, PI2); q.fill(); q.strokeStyle = C[3]; q.lineWidth = 1.5; q.beginPath(); q.moveTo(46, 21); q.quadraticCurveTo(57, 15.6, 69, 23.6); q.stroke();
    q.fillStyle = C[0]; q.beginPath(); q.ellipse(93, 31, 2.6, 1.5, 0.5, 0, PI2); q.fill(); [62, 70, 78].forEach(function (x2, n) { q.fillStyle = C[0]; F.path(q, [[x2 - 3, 19 + n * 1.6], [x2 - 1.5, 13 + n * 2.2], [x2 + 3, 20.5 + n * 1.6]]); q.fill(); }); for (i = 0; i < 9; i++) { var tx = 58 + i * 4.5, tl = i === 7 ? 9 : 5 + (i % 2) * 2; q.fillStyle = '#4a2c14'; F.path(q, [[tx - 2, 41], [tx + 2, 41], [tx + 0.2, 42 + tl]]); q.fill(); q.fillStyle = '#fff6dc'; F.path(q, [[tx - 1.4, 41], [tx + 1.4, 41], [tx, 41 + tl - 1]]); q.fill(); } });
}
function dnJaw(k) { return K.F4.bake('dn_jaw' + k, 74, 30, 4, function (q) { var F = K.F4, C = DNC[k], i; q.beginPath(); q.moveTo(2, 4); q.lineTo(68, 9); q.bezierCurveTo(74, 12, 72, 18, 66, 18); q.bezierCurveTo(44, 21, 24, 26, 4, 22); q.closePath(); q.lineWidth = 2.6; q.strokeStyle = C[0]; q.stroke(); q.fillStyle = F.lg(q, 0, 4, 0, 26, [0, C[1], 0.4, C[2], 1, C[0]]); q.fill(); q.fillStyle = '#7a1420'; q.beginPath(); q.moveTo(6, 5.4); q.lineTo(64, 10); q.quadraticCurveTo(40, 14, 6, 12); q.fill(); for (i = 0; i < 8; i++) { var x = 26 + i * 5.2, l = i === 7 ? 8 : 4.5 + (i % 2) * 1.6; q.fillStyle = '#4a2c14'; F.path(q, [[x - 2, 8 + i * 0.3], [x + 2, 8.3 + i * 0.3], [x, 7 - l]]); q.fill(); q.fillStyle = '#fff6dc'; F.path(q, [[x - 1.4, 8 + i * 0.3], [x + 1.4, 8.3 + i * 0.3], [x, 8 - l]]); q.fill(); } for (i = 0; i < 4; i++) { q.fillStyle = C[0]; F.path(q, [[12 + i * 9, 22 - i * 0.6], [18 + i * 9, 21 - i * 0.6], [11 + i * 9, 28 - i]]); q.fill(); } }); }
function dnPuff(k) {      // 불덩이 네 단계: 흰 불 · 노란 불 · 붉은 불 · 연기 (가장자리가 뭉게뭉게)
  return K.F4.bake('dn_puff' + k, 64, 64, 2, function (q) { var F = K.F4, C = [['#ffffff', '#fff6c0', '#ffd24a'], ['#ffe67a', '#ffab24', '#ff6a10'], ['#ff7a1c', '#d8300c', '#7a0e06'], ['#4a3a36', '#2a201e', '#140e0e']][k], i, an, d, r, x, y; for (i = 0; i < 17; i++) { an = i * 2.4; d = 15 * Math.sqrt(hs(i, 3)); r = 9 + 8 * hs(i, 5); x = 32 + cos(an) * d; y = 32 + sin(an) * d; q.fillStyle = F.rg(q, x - r * 0.25, y - r * 0.3, 0, r, [0, C[0], 0.45, C[1], 0.8, C[2], 1, 'rgba(0,0,0,0)']); q.globalAlpha = 0.85; q.beginPath(); q.arc(x, y, r, 0, PI2); q.fill(); } q.globalCompositeOperation = 'destination-in'; q.globalAlpha = 1; q.fillStyle = F.rg(q, 32, 32, 12, 31, [0, 'rgba(0,0,0,1)', 1, 'rgba(0,0,0,0)']); q.fillRect(0, 0, 64, 64); });
}
function dnFire(g, x, y, r, q, rot) {      // 나이 q 의 불덩이 하나. rot 는 덩이의 번호: 돌려 그리면 값이 배로 들어 뒤집기로 저마다 다르게 보인다
  var F = K.F4, k = q * 3.2, i = Math.min(3, Math.floor(k)), u = k - i, a = q > 0.8 ? (1 - q) / 0.2 : 1; var h = Math.abs(Math.floor(rot)), fx = h % 2 ? -1 : 1, fy = h % 3 ? 1 : -1, w = 1 + 0.06 * sin(q * 6 + h); F.put(g, dnPuff(i), x, y, fx * w * r / 24, fy * r / 24, 0, a * (i === 3 ? 0.55 : 1)); if (i < 3) F.put(g, dnPuff(i + 1), x, y, -fx * r / 24, fy * w * r / 24, 0, a * u * (i === 2 ? 0.55 : 1)); }
kind('dn_shadow', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 훑고 지나가는 용의 그림자
  var F = K.F4, a = env(f, 0.15, 0.25), c = F.bake('dn_shade', 220, 120, 1, function (q) { q.fillStyle = '#0c0404'; q.beginPath(); q.moveTo(216, 60); q.quadraticCurveTo(196, 50, 172, 54); q.quadraticCurveTo(160, 30, 118, 4); q.quadraticCurveTo(122, 24, 112, 30); q.quadraticCurveTo(100, 18, 80, 14); q.quadraticCurveTo(88, 34, 92, 52); q.quadraticCurveTo(46, 54, 2, 46); q.lineTo(14, 60); q.lineTo(2, 74); q.quadraticCurveTo(46, 66, 92, 68); q.quadraticCurveTo(88, 86, 80, 106); q.quadraticCurveTo(100, 102, 112, 90); q.quadraticCurveTo(122, 96, 118, 116); q.quadraticCurveTo(160, 90, 172, 66); q.quadraticCurveTo(196, 70, 216, 60); q.fill(); }), s = p.big ? 1.15 : 1; g.save(); g.translate(x + cos(p.a) * (-150 + 320 * f), y + sin(p.a) * (-110 + 240 * f) + 4); g.scale(s, s * 0.62); g.rotate(p.a); g.scale(1, 1 - 0.16 * sin(f * 12)); F.put(g, c, 0, 0, 1, 1, 0, a * 0.62); g.restore(); } });
kind('dn_head', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, F = K.F4, el = f * p.dur, D = DNC[p.col], ca = cos(p.a), sa = sin(p.a), sd = ca < -0.01 ? -1 : 1, inn = V.calmN ? 1 : G.back(u01(el / 0.36)), go = u01((p.dur - el) / 0.35), k = inn * (1 - (1 - go) * (1 - go)), t = V.calmN ? 0 : time, on = el >= p.hit && el < p.hit + p.blow, jaw = el < p.hit ? u01((el - p.hit + 0.3) / 0.25) : on ? 1 : 1 - u01((el - p.hit - p.blow) / 0.2), s = p.s, i, j; if (k <= 0) return;
  // 머리가 닿는 자리 (쓰는 이 앞쪽 위), 목은 뒤쪽 위 화면 밖에서 휘어 온다
  var hx = x + ca * (4 + p.ox) - sa * p.oy * 0.6, hy = y - 25 + sa * 12 + ca * sd * p.oy - 4, bx = x - sd * (92 + 8 * p.col), by = y - 118 - p.oy * 0.3; hx = bx + (hx - bx) * k; hy = by + (hy - by) * k + sin(t * 2.3 + p.col) * 1.6 + (on ? sin(el * 50) * 1.2 : 0); var rot = p.a * (sd > 0 ? 1 : 1) + (sd < 0 ? PI : 0), nx = hx - cos(p.a) * 24 * s, ny = hy - sin(p.a) * 24 * s + 1, c1 = [bx + sd * 62, by - 14], c2 = [nx - cos(p.a) * 46 * s - 4 * sd, ny - 30 * s - sin(p.a) * 30], N = [], n = 22, u, w;
  for (i = 0; i <= n; i++) { u = i / n; var m = 1 - u; N.push([m * m * m * bx + 3 * m * m * u * c1[0] + 3 * m * u * u * c2[0] + u * u * u * nx, m * m * m * by + 3 * m * m * u * c1[1] + 3 * m * u * u * c2[1] + u * u * u * ny, (17 - 7 * u) * s]); }
  g.save(); g.lineCap = g.lineJoin = 'round'; for (i = 0; i <= n; i += 1) { var A = N[Math.max(0, i - 1)], B = N[Math.min(n, i + 1)], an = Math.atan2(B[1] - A[1], B[0] - A[0]) - PI / 2 * sd; w = N[i][2]; if (i % 2 === 0) { g.fillStyle = D[0]; var q0 = [N[i][0] + cos(an) * w * 0.8, N[i][1] + sin(an) * w * 0.8], tl = [N[i][0] + cos(an - 0.5 * sd) * w * 1.75, N[i][1] + sin(an - 0.5 * sd) * w * 1.75]; F.path(g, [[q0[0] - 4 * s, q0[1]], tl, [q0[0] + 4 * s, q0[1] + 2]]); g.fill(); } }
  [[D[0], 1.16, 0], [D[1], 1, 0], [D[2], 0.66, -0.2], [D[3], 0.24, -0.42]].forEach(function (C) { for (i = 0; i < n; i++) { g.strokeStyle = C[0]; g.lineWidth = N[i][2] * 2 * C[1]; g.beginPath(); g.moveTo(N[i][0], N[i][1] + N[i][2] * C[2]); g.lineTo(N[i + 1][0], N[i + 1][1] + N[i + 1][2] * C[2]); g.stroke(); } });
  g.strokeStyle = D[0]; g.globalAlpha *= 0.5; g.lineWidth = 1; for (i = 1; i < n; i++) { g.beginPath(); g.arc(N[i][0], N[i][1], N[i][2] * 0.86, sd > 0 ? -0.9 : PI - 0.9, sd > 0 ? 1.2 : PI + 1.2); g.stroke(); } g.globalAlpha /= 0.5;
  u = u01((el - p.hit + 0.42) / 0.42); if (u > 0 && el < p.hit + p.blow) { for (i = 0; i <= n; i++) { var gk = el < p.hit ? Math.max(0, 1 - Math.abs(i / n - u) * 5) : 0.65; if (gk > 0) G.glow(g, N[i][0], N[i][1] + 4, N[i][2] * 1.5, '#ff7a1a', gk * 0.8); } }      // 목을 타고 오르는 불빛
  g.save(); g.translate(hx, hy); g.rotate(rot); g.scale(sd * s, s); if (jaw > 0.3) G.glow(g, 22, 14, 26, '#ffb03a', jaw * 0.8); g.save(); g.translate(-12, 3); g.rotate(0.06 + jaw * 0.5); g.imageSmoothingEnabled = true; g.drawImage(dnJaw(p.col), -4, -4, 74, 30); g.restore(); g.rotate(-jaw * 0.14); g.imageSmoothingEnabled = true; g.drawImage(dnSkull(p.col), -42, -36, 104, 66); if (jaw > 0.5) G.glow(g, 17, -10, 7, D[4], 0.9); g.restore(); g.restore();
} });
kind('dn_breath', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 줄 끝까지 몰아치는 불덩이들
  var G = K.G, el = f * p.dur, L = p.len * 16 + 22, low = V.calmN || V.lite || V.fxK < 1, n = low ? 18 : p.side ? 26 : 46, i, ca = cos(p.a), sa = sin(p.a), T = 0.42, L2 = []; G.beam(g, x + ca * 14, y - 12 + sa * 14, x + ca * L * 0.62 * out(u01(el / 0.2)), y - 8 + sa * L * 0.62 * out(u01(el / 0.2)), 4, '#ffb02a', (1 - u01((el - p.blow) / 0.15)) * 0.7, el);
  for (i = 0; i < n; i++) { var b0 = (i + hs(i, 3)) / n * p.blow, u = (el - b0) / (T * (0.8 + 0.5 * hs(i, 5))); if (u <= 0 || u >= 1) continue; L2.push([u, i]); } L2.sort(function (a, b) { return b[0] - a[0]; });
  L2.forEach(function (o) { var u = o[0], i = o[1], d = 12 + L * (1 - Math.pow(1 - u, 1.7)), wd = (2 + 15 * u) * (p.side ? 0.7 : 1), off = (hs(i, 7) - 0.5) * 2 * wd, r = (5 + 21 * Math.pow(u, 0.7)) * (p.side ? 0.72 : 1) * (0.75 + 0.5 * hs(i, 9)); dnFire(g, x + ca * d - sa * off, y - 12 + sa * d + ca * off * 0.8 - 16 * u * u, r, u * 0.92, i); });
  if (!low) for (i = 0; i < 3; i++) G.sparks(g, x + ca * L * (0.3 + i * 0.3), y - 10 + sa * L * (0.3 + i * 0.3), (el * 2 + i * 0.3) % 1, i + Math.floor(el * 2 + i * 0.3), '#ffd28a', { n: 6, r: 32, up: 1, grav: -10, len: 7 });
} });
kind('dn_burst', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 끝에서 솟는 불기둥: 불덩이가 돌며 화면 위로 오른다
  var G = K.G, el = f * p.dur, i, n = V.calmN || V.lite ? 16 : p.big ? 46 : 26, H = p.big ? 190 : 96, W = p.big ? 21 : 14, q = u01(el / 0.55), L2 = []; y += 5; G.glow(g, x, y - 10, 70, '#ff8a1a', (1 - u01(el / 1.1)) * 0.8, 0.8); G.ring(g, x, y, 12 + (p.big ? 92 : 62) * out(q), '#ffb03a', 1 - q, { w: 7 * (1 - q) + 0.6, sq: 0.5 }); for (i = 0; i < n; i++) { var b0 = hs(i, 3) * 0.62, T = 0.5 + 0.3 * hs(i, 5), u = (el - b0) / T; if (u > 0 && u < 1) L2.push([u, i]); } L2.sort(function (a, b) { return b[0] - a[0]; }); L2.forEach(function (o) { var u = o[0], i = o[1], an = i * 2.4 + u * 7, w = W * (1.3 - 0.9 * u * (1 - u) * 2 + 0.6 * u); dnFire(g, x + cos(an) * w, y - 6 - H * Math.pow(u, 1.15) + sin(an) * w * 0.3, (12 + 17 * u) * (p.big ? 1.1 : 0.85), u * 0.95, i); }); if (q < 1 && !V.calmN) G.sparks(g, x, y - 12, q, 6, '#ffe08a', { n: 18, r: 78, up: 1.2, len: 10 }); } });
kind('dn_scorch', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 녹아 갈라진 땅과 줄지어 타는 불
  var G = K.G, F = K.F4, el = f * p.dur, low = V.calmN || V.lite || V.fxK < 1, L = p.len * 16 + 8, grow = u01(el / 0.22), cool = u01((el - 1) / (p.dur - 1.3)), a = 1 - u01((el - p.dur + 1) / 1), c, i, t = V.calmN ? 0 : time, ca = cos(p.a), sa = sin(p.a);
  function lava(k) { return F.bake('dn_melt' + k, 160, 52, 2.5, function (q) { var i, j, x0, y0; if (!k) { for (i = 0; i < 40; i++) { x0 = 12 + i * 3.5; y0 = 26 + (hs(i, 3) - 0.5) * 16; j = 12 + 7 * hs(i, 5); q.fillStyle = F.rg(q, x0, y0, 0, j, [0, 'rgba(14,6,4,.95)', 0.6, 'rgba(24,10,6,.7)', 1, 'rgba(20,8,4,0)']); q.fillRect(x0 - j, y0 - j, j * 2, j * 2); } return; } var S = []; for (i = 0; i < 26; i++) { x0 = 8 + i * 5.6; y0 = 26 + (hs(i, 7) - 0.5) * 22; for (j = 0; j < 4; j++) { var x1 = x0 + (hs(i * 5 + j, 2) - 0.3) * 13, y1 = y0 + (hs(i * 7 + j, 4) - 0.5) * 11; if (y1 < 6 || y1 > 46) y1 = 26; S.push([x0, y0, x1, y1]); x0 = x1; y0 = y1; } } [['rgba(255,60,10,.28)', 5.5], ['#ff5a14', 2.4], ['#ffc04a', 1], ['#fff4c0', 0.4]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); S.forEach(function (s) { q.moveTo(s[0], s[1]); q.lineTo(s[2], s[3]); }); q.stroke(); }); }); }
  g.save(); g.translate(x + ca * 6, y + 6 + sa * 6); g.rotate(p.a); g.globalAlpha *= a; g.beginPath(); g.rect(-8, -40, (L + 24) * grow, 80); g.clip(); g.imageSmoothingEnabled = true; var W = 23 + (p.big ? 7 : 0), k2 = Math.abs(ca) * 0.72 + 0.28 * 1; g.drawImage(lava(0), 0, -W * k2, L + 12, W * 2 * k2); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= (1 - cool) * (0.8 + 0.2 * sin(t * 5)); g.drawImage(lava(1), 0, -W * k2, L + 12, W * 2 * k2); g.restore();
  var n = low ? 4 : 9; for (i = 0; i < n; i++) { var u = (i + 0.5) / n, life = 1 - u01((el - 0.9 - 1.6 * hs(i, 3)) / 1.3), j, px = x + ca * (14 + u * L), py = y + 8 + sa * (14 + u * L) + (i % 2 ? 7 : -6) * Math.abs(ca); if (u > grow * 1.1 || life <= 0) continue; G.glow(g, px, py, 17 * life, '#ff6a14', 0.55 * life * a, 0.5); G.fire(g, px, py + 3, 17, (17 + 9 * hs(i, 4)) * (0.35 + 0.65 * life), t * 0.8 + i, i + 2, life * 0.95 * a, ['#d8240a', '#ff8a1a', '#ffe890']); }
  if (!low) { G.embers(g, x + ca * L * 0.55, y + 8 + sa * L * 0.55, 30 + L * Math.abs(ca), 60 + L * Math.abs(sa) * 0.4, t, 3, '#ff9a3a', 14, a * 0.9); G.drift(g, x + ca * L * 0.55, y + 10 + sa * L * 0.55, 40 + L, 90, t * 0.8, 8, ['#8a8078', '#c8c0b8', '#4a4240'], 14, a * u01(el - 0.8) * 0.8, { s: 1.3, fall: 0.2, sway: 9 }); }
} });
kind('dn_land', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 용이 내려앉는다: 천천히 나타나고 발밑에 불바람이 인다
  var G = K.G, w = V.vu[p.uid], e = out(u01(f / 0.55)), i; if (w) w.alpha = Math.max(0.05, e); var a = 1 - u01((f - 0.4) / 0.6);
  G.ring(g, x, y + 6, 6 + e * 30, '#ff7a2a', a * 0.85, { w: 3.4 * a + 0.6, sq: 0.45 }); for (i = 0; i < 8; i++) { var an = i * PI / 4; dnFire(g, x + cos(an) * 26 * e, y + 5 + sin(an) * 12 * e - 8 * f, 9 * (1 - f * 0.4), 0.2 + f * 0.78, i); } } });
kind('dn_puff', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, R = 6 + out(f) * 32, i, n = V.lite ? 6 : 12; G.ring(g, x, y + 2, R, '#ffb03a', (1 - f) * 0.8, { w: 3 * (1 - f) + 0.6, sq: 0.5 }); if (!V.calmN) for (i = 0; i < n; i++) { var an = i / n * PI2 + f; dnFire(g, x + cos(an) * R, y + 2 + sin(an) * R * 0.5 - 7 * f, 11 - 4 * f, 0.1 + 0.88 * f, i); } } });
K.PET.dn_dragon.pulse.k = 'dn_puff';
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('daenerys', big)], B0 = S.beats[0];
  K.reg('daenerys', big, { motion: big ? '세 마리 용을 불러 세 갈래로 불 뿜기' : '용을 불러 직선으로 불 뿜기',
    cast: function (c) { start(c, '#ff6a2a', 'rise'); var s = c.dx < -0.01 ? -1 : 1, x = c.ux, y = c.uy, a = c.ang, bl = big ? 0.75 : 0.62; c.sfx('fly_roar'); c.dnA = a;
      c.dnAll = [c.fx('dn_shadow', { x: x, y: y, a: a, big: big, dur: 0.75 })]; (big ? [[1, 0.58, 2, -36], [2, 0.58, 0, 34], [0, 0.8, 4, 0]] : [[0, 0.76, 0, 0]]).forEach(function (h) { c.dnAll.push(c.fx('dn_head', { x: x, y: y, a: a + (h[3] ? (h[3] < 0 ? -0.16 : 0.16) * s : 0), col: h[0], s: h[1], ox: h[2], oy: h[3], hit: B0 - 0.2, blow: bl, d: 0.2, dur: B0 + bl + 0.3 })); });
      c.dnAll.push(c.fx('sk2_say', { x: x, y: y, tid: c.u.id, lx: x, ly: y, T: '태워라!', s: s, c: ['#3a0a06', '#fff4e0', '#9a1e14'], dur: 0.75 })); K.G.buzz(c, 14); },
    beat: function (c) { var a = c.ang, x = c.ux, y = c.uy, L = S.len, bl = big ? 0.7 : 0.58; c.fx('dn_scorch', { x: x, y: y, a: a, len: L, big: big, dur: big ? 5 : 4.4 }); c.fx('dn_breath', { x: x, y: y, a: a, len: L, blow: bl, dur: bl + 0.6 }); if (big) [-0.3, 0.3].forEach(function (o) { c.fx('dn_breath', { x: x, y: y, a: a + o, len: L - 1.2, side: 1, blow: bl - 0.1, dur: bl + 0.5 }); });
      c.at(big ? 0.42 : 0.34, function (c2) { c2.fx('dn_burst', { x: x + cos(a) * (L - 0.6), y: y + sin(a) * (L - 0.6), big: big, dur: 1.45 }); c2.sfx('hf_fire').shake(0.34); K.G.buzz(c, 60); });
      c.sfx('fireRoar').boom('quakeHit').shake(0.42).stop(0.07).flash('#ffd28a', 0.06).light(c.cx, c.cy, 44, '#ffa03a', 0.85, 1.2); K.G.buzz(c, [80, 40, 150]); },
    cancel: function (c) { (c.dnAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 피터팬 · 네버랜드로 가는 하늘배 ─────────
//   작은 요정의 빛이 나선을 그리며 솟아 금빛 가루를 쏟고 (c4pp_fairy), 아군 발밑에서 별가루가 몸을 감아올린다 (c4pp_lift)
//   → 밤하늘에 초승달과 별길이 열리고 돛을 부풀린 배가 그 위를 미끄러져 간다 (c4pp_sky, 이 영웅만의 여운. 각성은 배가 크고 돛이 금빛이다)
function ppStarS(g, x, y, r, rot, c, a) { if (!(a > 0) || !(r > 0.2)) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.fillStyle = c; g.beginPath(); for (var i = 0; i < 10; i++) { var z = -PI / 2 + i * PI / 5, q = i % 2 ? r * 0.44 : r; g[i ? 'lineTo' : 'moveTo'](cos(z) * q, sin(z) * q); } g.closePath(); g.fill(); g.restore(); }
function ppShip(k) { return K.F4.bake('pp_ship' + k, 190, 160, 3, function (q) { var F = K.F4, i; q.lineJoin = q.lineCap = 'round'; function sail(P, c0, c1) { F.curve(q, P); q.lineWidth = 3.4; q.strokeStyle = '#3a2208'; q.stroke(); q.fillStyle = F.lg(q, P[0][0], P[0][1], P[0][0] + 50, P[0][1] + 30, [0, c0, 0.5, '#fffdf0', 1, c1]); q.fill(); }
  [[62, 14, 116], [100, 4, 116], [134, 24, 114]].forEach(function (m) { q.strokeStyle = '#3a2208'; q.lineWidth = 5; q.beginPath(); q.moveTo(m[0], m[1]); q.lineTo(m[0], m[2]); q.stroke(); q.strokeStyle = '#a8743a'; q.lineWidth = 2.4; q.stroke(); }); q.strokeStyle = '#3a2208'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(62, 16); q.lineTo(14, 100); q.moveTo(134, 26); q.lineTo(182, 96); q.moveTo(100, 6); q.lineTo(62, 16); q.moveTo(100, 6); q.lineTo(134, 26); q.stroke();
  var A = k ? '#ffe27a' : '#dfe6f4', B = k ? '#ffb83a' : '#a8b4d0'; sail([[46, 24], [62, 20], [84, 24], [94, 44], [84, 56], [60, 54], [44, 58], [52, 42]], A, B); sail([[42, 62], [62, 58], [86, 62], [98, 84], [86, 98], [60, 96], [38, 100], [48, 82]], A, B); sail([[84, 14], [100, 10], [122, 14], [134, 34], [122, 48], [98, 46], [82, 50], [92, 32]], A, B); sail([[80, 54], [100, 50], [126, 54], [140, 78], [126, 94], [98, 92], [76, 96], [88, 76]], A, B); sail([[122, 34], [134, 32], [150, 36], [160, 54], [150, 66], [132, 64], [120, 66], [128, 52]], A, B); sail([[120, 70], [134, 67], [152, 71], [164, 90], [152, 102], [132, 100], [116, 103], [126, 88]], A, B); sail([[140, 60], [166, 84], [184, 98], [160, 104], [146, 92]], A, B);
  F.curve(q, [[8, 84], [22, 86], [30, 104], [60, 110], [110, 111], [150, 106], [174, 98], [188, 92], [180, 112], [160, 134], [122, 144], [70, 144], [34, 136], [16, 116]]); q.lineWidth = 4.4; q.strokeStyle = '#2a1606'; q.stroke(); q.fillStyle = F.lg(q, 0, 88, 0, 144, [0, '#d89a52', 0.4, '#96602c', 1, '#4a2a12']); q.fill(); q.strokeStyle = 'rgba(42,22,6,.8)'; q.lineWidth = 1.5; for (i = 0; i < 3; i++) { q.beginPath(); q.moveTo(22 + i * 5, 116 + i * 8); q.quadraticCurveTo(96, 128 + i * 7, 168 - i * 10, 112 + i * 9); q.stroke(); } q.strokeStyle = '#ffd24a'; q.lineWidth = 3; q.beginPath(); q.moveTo(12, 88); q.quadraticCurveTo(26, 106, 60, 112); q.quadraticCurveTo(120, 115, 184, 94); q.stroke(); for (i = 0; i < 6; i++) { q.fillStyle = '#2a1606'; q.beginPath(); q.arc(52 + i * 18, 124, 4.4, 0, PI2); q.fill(); q.fillStyle = '#ffd86a'; q.beginPath(); q.arc(52 + i * 18, 124, 2.8, 0, PI2); q.fill(); } q.fillStyle = '#2a1606'; q.fillRect(8, 68, 10, 16); q.fillStyle = '#ffe89a'; q.fillRect(10, 70, 6, 11); F.path(q, [[100, 4], [122, -1], [116, 5], [123, 10], [100, 10]]); q.fillStyle = '#3aa84a'; q.fill(); }); }
kind('c4pp_sky', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, a = Math.min(1, el / 0.5, (p.dur - el) / 1), W = S.x1 - S.x0, t = V.calmN ? 0 : time, i, top = S.y0, hz = Math.min(y - 20, top + 128), s = p.s; if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.fillStyle = F.lg(g, 0, top - 20, 0, hz + 50, [0, 'rgba(14,18,70,.95)', 0.55, 'rgba(40,44,130,.72)', 1, 'rgba(80,70,160,0)']); g.fillRect(S.x0, top - 20, W, hz + 70 - top); g.restore(); var mx = S.x0 + W * (s > 0 ? 0.16 : 0.84), my = top + 34; G.glow(g, mx, my, 52, '#fff0b0', 0.8 * a); g.save(); g.globalAlpha *= a; g.fillStyle = '#fff6cc'; g.beginPath(); g.arc(mx, my, 22, 0.6, 0.6 + PI * 1.25); g.arc(mx + s * 9, my - 5, 18, 0.6 + PI * 1.18, 0.65, true); g.fill(); g.restore(); for (i = 0; i < 46; i++) { var sx = S.x0 + W * hs(i, 3), sy = top - 6 + (hz - top) * hs(i, 5); g.save(); g.globalAlpha *= a * (0.45 + 0.55 * Math.abs(sin(t * 2 + i * 1.7))); g.fillStyle = '#ffffff'; g.fillRect(sx, sy, 1.3, 1.3); g.restore(); if (i % 6 === 0) G.flare(g, sx, sy, 9, '#fff6cc', a * u01(sin(t * 2.4 + i) * 1.6 - 0.5), 0); } var q = V.calmN ? 0.52 : 0.04 + 0.88 * u01((el - 0.3) / (p.dur - 0.6)), sc = p.big ? 0.72 : 0.5; function road(u) { return [S.x0 - 30 + (s > 0 ? u : 1 - u) * (W + 60), hz - 4 - 34 * sin(u * PI * 0.94) - 7 * sin(u * 9)]; } F.neon(g, function (c) { c.beginPath(); for (var j = 0; j <= 24; j++) { if (j / 24 > q + 0.16) break; var b = road(j / 24); c[j ? 'lineTo' : 'moveTo'](b[0], b[1]); } }, 3.4, '#ffd24a', a * 0.85); for (i = 0; i < (p.lean || V.calmN ? 12 : 44); i++) { var u = hs(i, 7) * (q + 0.1), b = road(u); ppStarS(g, b[0] + (hs(i, 9) - 0.5) * 12, b[1] + (hs(i, 11) - 0.5) * 20 + 5 * sin(t * 2 + i), 1.6 + 3 * hs(i, 13), t + i, i % 3 ? '#fff0a8' : '#ffffff', a * (0.5 + 0.5 * Math.abs(sin(t * 3 + i)))); } b = road(q); var b2 = road(q + 0.02), an = Math.atan2(b2[1] - b[1], Math.abs(b2[0] - b[0])); G.glow(g, b[0], b[1] - 40 * sc, 110 * sc, '#ffd86a', 0.6 * a); g.save(); g.translate(b[0], b[1] + 3 * sin(t * 2)); g.scale(s, 1); g.rotate(an * 0.7 + 0.03 * sin(t * 1.7)); F.put(g, ppShip(p.big ? 1 : 0), 0, -60 * sc, sc, sc, 0, a); g.restore(); } });
kind('c4pp_fairy', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 나선으로 솟으며 가루를 쏟는 요정의 빛
  var G = K.G, el = f * p.dur, T = p.fly, i, low = V.calmN || p.lean, a = 1 - u01((el - T) / 0.6); function way(t) { var q = u01(t / T), z = q * PI2 * (p.big ? 2.6 : 2), r = (p.big ? 74 : 58) * sin(PI * Math.min(1, q * 0.9 + 0.08)); return [p.cx + cos(z) * r, p.cy + 6 + sin(z) * r * 0.45 - 88 * q * q]; } if (V.calmN) { G.glow(g, p.cx, p.cy - 50, 30, '#ffe27a', 1 - f); return; } for (i = 0; i < (low ? 20 : 64); i++) { var t0 = el - i * 0.017; if (t0 < 0 || t0 > T) continue; var b = way(t0), ag = i / 64, dy = 46 * ag * ag; G.glow(g, b[0] + (hs(i, 3) - 0.5) * 12 * ag, b[1] + dy, 9 * (1 - ag) + 2, '#ffd24a', (1 - ag) * 0.9); if (i % 3 === 0) ppStarS(g, b[0] + (hs(i, 5) - 0.5) * 20 * ag, b[1] + dy * 1.5, 4.4 * (1 - ag), time * 3 + i, '#fffbe0', 1 - ag); } b = way(Math.min(el, T)); if (a > 0) { var fl = Math.abs(sin(time * 26)), s; g.save(); g.translate(b[0], b[1]); for (s = -1; s <= 1; s += 2) { g.save(); g.scale(s * (0.45 + 0.55 * fl), 1); g.globalAlpha *= a * 0.85; g.fillStyle = '#c8fff0'; g.beginPath(); g.ellipse(11, -9, 13, 6.4, -0.7, 0, PI2); g.ellipse(8, 5, 8, 4, 0.6, 0, PI2); g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 1; g.stroke(); g.restore(); } g.restore(); G.orb(g, b[0], b[1], 7, '#ffe27a', a); G.flare(g, b[0], b[1], 26, '#ffffff', a, time * 2); } } });
kind('c4pp_lift', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 아군을 감아올리는 별가루
  var G = K.G, F = K.F4, el = f * p.dur, i; p.pts.forEach(function (b, k) { var d = el - 0.07 * k, a = Math.min(1, d / 0.15) * (1 - u01((f - 0.7) / 0.3)), up = V.calmN ? 0.6 : u01(d / 0.7); if (!(a > 0)) return; G.glow(g, b[0], b[1] + 6, 22, '#ffd24a', a * 0.45, 0.5); G.pillar(g, b[0], b[1] + 6, 9, 76 * out(up), '#ffe27a', a * 0.2); for (var h = 0; h < 2; h++) F.neon(g, function (c) { c.beginPath(); for (i = 0; i <= 16; i++) { var u = i / 16 * up, z = u * PI2 * 1.8 + h * PI - (V.calmN ? 0 : time * 5); c[i ? 'lineTo' : 'moveTo'](b[0] + cos(z) * (13 - 5 * u), b[1] + 7 - 46 * u + sin(z) * 4); } }, 0.9, '#ffd24a', a * 0.6); if (!V.calmN) for (i = 0; i < (p.lean ? 2 : 6); i++) { var q = (time * 0.9 + hs(i, k)) % 1, z2 = i * 1.05 + time * 2; ppStarS(g, b[0] + cos(z2) * 15, b[1] + 6 - 50 * q, 3.6 * sin(PI * q), time * 3 + i, i % 2 ? '#fffbe0' : '#ffe27a', a); } var h2 = u01(d / 0.5); if (d > 0 && h2 < 1) G.ring(g, b[0], b[1] + 6, 5 + 25 * out(h2), '#ffe89a', 1 - h2, { w: 3 * (1 - h2) + 0.5, sq: 0.5 }); }); } });
[false, true].forEach(function (big) {
  K.reg('peterpan', big, { motion: big ? '별길을 열고 금빛 돛배를 띄우기' : '요정 가루를 뿌려 아군 띄우기',
    cast: function (c) { var B = start(c, '#ffe27a', 'rise'), s = c.dx < -0.01 ? -1 : 1, FLY = big ? 1.5 : 1.2; c.sfx('magic'); c.ppAll = [c.fx('c4pp_fairy', { x: c.ux, y: c.uy, cx: c.ux * 16 + 8, cy: c.uy * 16 + 4, lean: c.lite, big: big, fly: FLY, dur: FLY + 0.8 }), c.fx('c4pp_sky', { x: c.ux, y: c.uy, s: s, lean: c.lite, big: big, d: B[0] * 0.6, dur: big ? 5.6 : 4.6 })]; K.G.buzz(c, 12); },
    cancel: function (c) { c.ppOff = true; (c.ppAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c) { var P = [], j = 0; c.who(true, function (x, y, k, u) { P.push([x * 16 + 8, y * 16 + 8]); var w = u && c.V.vu[u.id]; if (!c.calm && w && j++ < (big ? 6 : 4)) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: 1.4, amp: 10, dx: 0, dy: 0, ox: 0, oy: 0 }; } }, 8); K.F4.under(c, c.fx('c4pp_lift', { x: c.ux, y: c.uy, pts: P, lean: c.lite, dur: big ? 3 : 2.5 }), 0.8);
      c.sfx('buff').sfx('star').flash('#fff0b0', 0.05).shake(0.12).light(c.ux, c.uy, 50, '#ffe27a', 0.8, 0.9); K.G.buzz(c, [30, 40, 60]); } });
});

// ───────── 링크 · 멈춘 시간의 큰 시계 ─────────
//   금빛 화살이 꽂히는 순간 (c4lk_bow · c4lk_shot) 세상의 빛깔이 빠지고, 적 뒤에 톱니가 맞물린 커다란 시계가 서서 바늘이 딱 멈춘다 (c4lk_clock). 적은 금빛 사슬에 묶인 채 굳는다 (c4lk_chain)
//   → 멈춘 동안 화살표가 점점 커지고 → 풀리는 순간 사슬이 끊기고 시계가 산산이 깨지며 쌓인 힘이 한꺼번에 터진다 (c4lk_burst) → 떨어진 톱니들이 땅을 굴러다닌다 (이 영웅만의 여운)
function lkGear(k) { return K.F4.bake('lk_gear' + k, 60, 60, 3, function (q) { var F = K.F4, n = [10, 8, 12][k], i, C = [['#ffe89a', '#d89a1c', '#7a4c08'], ['#ffd86a', '#b87a14', '#5a3606'], ['#fff2c0', '#e8b03a', '#8a5a0c']][k]; q.translate(30, 30); q.beginPath(); for (i = 0; i < n; i++) { var z = i * PI2 / n, w = PI / n; q.lineTo(cos(z - w * 0.9) * 21, sin(z - w * 0.9) * 21); q.lineTo(cos(z - w * 0.5) * 27, sin(z - w * 0.5) * 27); q.lineTo(cos(z + w * 0.5) * 27, sin(z + w * 0.5) * 27); q.lineTo(cos(z + w * 0.9) * 21, sin(z + w * 0.9) * 21); } q.closePath(); q.lineJoin = 'round'; q.lineWidth = 3.4; q.strokeStyle = '#2a1a02'; q.stroke(); q.fillStyle = F.rg(q, -8, -8, 2, 32, [0, C[0], 0.6, C[1], 1, C[2]]); q.fill(); q.globalCompositeOperation = 'destination-out'; for (i = 0; i < 4; i++) { z = i * PI / 2 + 0.78; q.beginPath(); q.arc(cos(z) * 12, sin(z) * 12, 4.8, 0, PI2); q.fill(); } q.beginPath(); q.arc(0, 0, 3.4, 0, PI2); q.fill(); q.globalCompositeOperation = 'source-over'; q.strokeStyle = '#2a1a02'; q.lineWidth = 1.4; for (i = 0; i < 4; i++) { z = i * PI / 2 + 0.78; q.beginPath(); q.arc(cos(z) * 12, sin(z) * 12, 4.8, 0, PI2); q.stroke(); } }); }
function lkFace() { return K.F4.bake('lk_face', 150, 150, 3, function (q) { var F = K.F4, i; q.translate(75, 75); [[72, '#2a1a02'], [69, '#ffd24a'], [64, '#8a5a0c'], [61.6, '#2a1a02']].forEach(function (C) { q.fillStyle = C[1]; q.beginPath(); q.arc(0, 0, C[0], 0, PI2); q.fill(); }); q.fillStyle = F.rg(q, -14, -18, 6, 66, [0, 'rgba(255,250,222,.97)', 0.6, 'rgba(244,222,160,.95)', 1, 'rgba(196,150,70,.95)']); q.beginPath(); q.arc(0, 0, 60, 0, PI2); q.fill(); q.strokeStyle = '#8a5a0c'; q.lineWidth = 1.6; q.beginPath(); q.arc(0, 0, 41, 0, PI2); q.stroke(); q.beginPath(); q.arc(0, 0, 22, 0, PI2); q.stroke(); for (i = 0; i < 60; i++) { var z = i * PI / 30, b = i % 5 === 0; q.strokeStyle = '#3a2404'; q.lineWidth = b ? 4 : 1.2; q.beginPath(); q.moveTo(cos(z) * (b ? 46 : 54), sin(z) * (b ? 46 : 54)); q.lineTo(cos(z) * 58, sin(z) * 58); q.stroke(); } for (i = 0; i < 12; i++) { z = i * PI / 6 + PI / 12; q.fillStyle = '#c8901c'; q.beginPath(); q.moveTo(cos(z) * 38, sin(z) * 38); q.lineTo(cos(z + 0.1) * 31, sin(z + 0.1) * 31); q.lineTo(cos(z) * 25, sin(z) * 25); q.lineTo(cos(z - 0.1) * 31, sin(z - 0.1) * 31); q.fill(); } q.strokeStyle = 'rgba(255,255,255,.95)'; q.lineWidth = 2.6; q.beginPath(); q.arc(0, 0, 67, 3.4, 4.9); q.stroke(); }); }
kind('c4lk_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, pull = el < p.hit ? out(u01(el / (p.hit * 0.85))) : 0, a = Math.min(1, el / 0.07, (p.dur - el) / 0.25), vib = el > p.hit && !V.calmN ? sin((el - p.hit) * 100) * 4 * (1 - (el - p.hit) / (p.dur - p.hit)) : 0, c = F.bake('lk_bow2', 46, 110, 4, function (q) { q.lineCap = 'round'; [['#1c1204', 10], ['#3a7ad8', 6.4], ['#bfe0ff', 2]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(7, 6); q.bezierCurveTo(34, 20, 38, 42, 34, 55); q.bezierCurveTo(38, 68, 34, 90, 7, 104); q.stroke(); }); q.fillStyle = '#1c1204'; q.fillRect(27, 44, 15, 22); q.fillStyle = '#ffd24a'; q.fillRect(29, 46, 11, 18); q.fillStyle = '#8a5a0c'; q.fillRect(29, 54, 11, 2); [[9, 8], [9, 102]].forEach(function (b) { ob(q, b[0], b[1], 5, 5, '#1c1204'); ob(q, b[0], b[1], 3.4, 3.4, '#ffd24a'); }); }); if (!(a > 0)) return; g.save(); g.translate(x + cos(p.a) * 15, y - 8 + sin(p.a) * 15); g.rotate(p.a); var sx = -16 - 22 * pull + vib; G.glow(g, 20, 0, 54 * pull + 10, '#ffd24a', 0.8 * a); g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.globalAlpha *= a; g.beginPath(); g.moveTo(-14, -47); g.lineTo(sx, 0); g.lineTo(-14, 47); g.stroke(); F.put(g, c, 2, 0, 0.94, 0.94, 0, 1); if (pull > 0) { lkArr2(g, sx, 0, 0, 1, 1); G.orb(g, sx + 62, 0, 4 + 6 * pull, '#ffe27a', 1); G.flare(g, sx + 62, 0, 34 * pull, '#ffffff', 1, time * 3); if (!V.calmN) G.lines(g, sx + 62, 0, 10 + 34 * (1 - pull), 30 + 54 * (1 - pull), 12, 4, '#fff0b0', pull); } g.restore(); } });
function lkArr2(g, x, y, an, s, a) { var c = K.F4.bake('lk_arr2', 74, 20, 4, function (q) { var F = K.F4; q.fillStyle = '#2a1a02'; q.fillRect(8, 7.8, 48, 4.4); q.fillStyle = '#ffe89a'; q.fillRect(8, 8.8, 48, 2.4); F.path(q, [[52, 2], [73, 10], [52, 18], [57, 10]]); q.lineJoin = 'round'; q.lineWidth = 2.6; q.strokeStyle = '#2a1a02'; q.stroke(); q.fillStyle = '#ffd24a'; q.fill(); F.path(q, [[52, 2], [73, 10], [57, 10]]); q.fillStyle = '#fffbe0'; q.fill(); [1, -1].forEach(function (s) { F.path(q, [[6, 10], [1, 10 + s * 8], [14, 10 + s * 8], [21, 10]]); q.stroke(); q.fillStyle = s > 0 ? '#d89a1c' : '#ffe27a'; q.fill(); }); }); g.save(); g.translate(x, y); g.rotate(an); g.scale(s, s); K.F4.put(g, c, 34, 0, 1, 1, 0, a); g.restore(); }
kind('c4lk_shot', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, o = at(V, p), q = V.calmN ? 1 : u01(el / p.fly), tx = o[0], ty = o[1] - 7, x0 = x + cos(p.a) * 20, y0 = y - 8 + sin(p.a) * 20, px = x0 + (tx - x0) * q, py = y0 + (ty - y0) * q, a = 1 - u01((el - p.fly) / 0.35); if (!(a > 0)) return; G.streak(g, x0, y0, px, py, 15 * a, '#ffb82a', a); G.streak(g, x0, y0, px, py, 6 * a, '#ffffff', a); if (q < 1) lkArr2(g, px - cos(p.a) * 60, py - sin(p.a) * 60, p.a, 1, 1); else { G.flare(g, tx, ty, 60 * a, '#ffffff', a, 0.4); G.ring(g, tx, ty, 10 + 60 * (1 - a), '#ffd24a', a, { w: 7 * a + 0.5, sq: 0.9 }); } } });
kind('c4lk_clock', { L: 0, ink: true, draw: function (g, p, f, time, V) {      // 적 뒤에 서는 큰 시계와 빛깔이 빠진 세상
  var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, o = at(V, p), H = p.hold, up = V.calmN ? 1 : G.back(u01(el / 0.3)), a = Math.min(1, el / 0.08), i, s = p.big ? 0.86 : 0.72, x = p.cx0, y; if (p.cx0 == null) { p.cx0 = o[0]; p.cy0 = o[1]; } x = p.cx0; y = p.cy0 - 42 * s; if (el < H) { g.save(); g.globalCompositeOperation = 'saturation'; g.globalAlpha *= 0.85 * Math.min(1, el / 0.25, (H - el) / 0.2); g.fillStyle = '#808080'; g.fillRect(S.x0, S.y0 - 40, S.x1 - S.x0, S.y1 - S.y0 + 60); g.restore(); G.soft(g, x, p.cy0 + 8, 70, '#1a1202', 0.7 * a, 0.45); G.glow(g, x, y, 98 * s, '#ffc83a', (0.55 + 0.35 * u01(el / H)) * a); var tick = V.calmN ? 0 : el < 0.4 ? (1 - out(el / 0.4)) * 9 : 0.03 * sin(el * 30) * (el % 0.5 < 0.12 ? 1 : 0); [[-58, -36, 0.66, 0], [60, -28, 0.56, 1], [54, 34, 0.7, 2], [-56, 32, 0.52, 1]].forEach(function (b, k) { F.put(g, lkGear(b[3]), x + b[0] * s * up, y + b[1] * s * up, b[2] * s * 1.3 * up, b[2] * s * 1.3 * up, (k % 2 ? -1 : 1) * tick * 1.4 + k, a); }); F.put(g, lkFace(), x, y, s * up, s * up, 0, a); [[-1.9 - tick, 30, 6], [-0.35 + tick * 2, 46, 4]].forEach(function (h) { g.save(); g.translate(x, y); g.rotate(h[0]); g.scale(s * up, s * up); g.globalAlpha *= a; F.path(g, [[-9, 0], [0, -h[2]], [h[1] - 9, -h[2] * 0.6], [h[1], 0], [h[1] - 9, h[2] * 0.6], [0, h[2]]]); g.lineWidth = 2.6; g.strokeStyle = '#1a1002'; g.stroke(); g.fillStyle = '#4a2e06'; g.fill(); g.restore(); }); ob(g, x, y, 5 * s, 5 * s, '#1a1002'); ob(g, x, y, 3 * s, 3 * s, '#ffd24a'); var cr = u01((el - H * 0.72) / (H * 0.28)); if (cr > 0) { g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 1.8; for (i = 0; i < 9; i++) { var z = i * 0.7 + 0.2; g.beginPath(); g.moveTo(x, y); for (var j = 1; j <= 4; j++) g.lineTo(x + cos(z + (hs(i * 4 + j, 3) - 0.5) * 0.5) * 15 * j * s * cr, y + sin(z + (hs(i * 4 + j, 3) - 0.5) * 0.5) * 15 * j * s * cr); g.stroke(); } g.restore(); } } else { var d = el - H, e = p.dur - el; for (i = 0; i < 9; i++) { var q = V.calmN ? 1 : u01(d / 0.62), dir = i % 2 ? 1 : -1, r = (24 + 70 * hs(i, 3)), gx = x + dir * r * out(q), gy = p.cy0 + 9 + 15 * (hs(i, 5) - 0.3) - (p.cy0 - y + 20 * hs(i, 7)) * (1 - q) * (1 - q) - 44 * sin(PI * q) * hs(i, 9), ro = q < 1 ? q * 12 * dir : 12 * dir + dir * 6 * out(u01((d - 0.62) / 1.4)), slide = q < 1 ? 0 : dir * 26 * out(u01((d - 0.62) / 1.4)), gs = 0.3 + 0.24 * hs(i, 11), al = Math.min(1, e / 0.5); G.soft(g, gx + slide, gy + 13 * gs * 1.6, 11, '#1a1202', 0.6 * al * q, 0.45); F.put(g, lkGear(i % 3), gx + slide, gy, gs, gs * (q < 1 ? Math.abs(cos(q * 9 + i)) * 0.6 + 0.4 : 1), ro, al); } } } });
kind('c4lk_chain', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 몸을 묶은 금빛 사슬과 커지는 화살표
  var G = K.G, F = K.F4, el = f * p.dur, o = at(V, p), x = o[0], y = o[1] - 6, H = p.hold, i, j, a = Math.min(1, el / 0.1), gr = V.calmN ? 1 : u01(el / 0.22), c = F.bake('lk_link', 16, 11, 4, function (q) { [['#2a1a02', 5], ['#e8a81c', 3], ['#fff2b0', 1]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.ellipse(8, 5.5, 5.2, 2.9, 0, 0, PI2); q.stroke(); }); }); if (el >= H) return; var sh = V.calmN ? 0 : u01((el - H * 0.7) / (H * 0.3)) * sin(el * 90) * 1.6; for (j = 0; j < 4; j++) { var z = [0.5, 2.64, 3.7, 5.72][j], L = 84, n = 9; for (i = 0; i < n; i++) { var u = i / n; if (u > gr) break; var r = 7 + L * u; F.put(g, c, x + sh + cos(z) * r, y + sin(z) * r * 0.72, 0.86, i % 2 ? 0.86 : 0.42, Math.atan2(sin(z) * 0.72, cos(z)), a * (1 - u * 0.5)); } var ex = x + cos(z) * (7 + L) * gr, ey = y + sin(z) * (7 + L) * 0.72 * gr; G.glow(g, ex, ey, 11, '#ffd24a', a); } for (i = 0; i < 9; i++) { z = i * PI2 / 9 + 0.2; F.put(g, c, x + sh + cos(z) * 13, y + 2 + sin(z) * 5, 0.72, i % 2 ? 0.72 : 0.36, z + PI / 2, sin(z) > -0.2 ? a : a * 0.3); } var q = u01((el - 0.25) / (H - 0.3)), s = 0.45 + (p.big ? 1.05 : 0.75) * q; lkArr2(g, x - cos(p.a) * 20 * s + sh * 2, y - 34 - 7 * q - sin(p.a) * 20 * s, p.a, s, a * (0.8 + 0.2 * sin(time * 12))); G.glow(g, x + cos(p.a) * 20 * s, y - 34 - 7 * q + sin(p.a) * 20 * s, 30 * s, ['#ffd24a', '#ff9a2a', '#ff4a2a'][Math.min(2, Math.floor(q * 3))], a * 0.7); } });
kind('c4lk_burst', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, F = K.F4, el = f * p.dur, o = at(V, p), i, q = u01(el / 0.65), x = p.px != null ? p.px : (p.px = o[0]), y = p.py != null ? p.py : (p.py = o[1] - 4), low = V.calmN || p.lean; if (el < 0.12) G.glow(g, x, y - 20, 96, '#fffbe0', 1 - el / 0.12); G.ring(g, x, y + 8, 12 + 104 * out(q), '#ffc83a', 1 - q, { w: 9 * (1 - q) + 0.6, sq: 0.5 }); G.ring(g, x, y - 30, 20 + 86 * out(q), '#ffffff', 1 - q, { w: 5 * (1 - q) + 0.5, sq: 0.95 }); G.pillar(g, x, y + 8, 24 * (1 - q), 220 * out(q * 3), '#ffd24a', 1 - q); i = u01(el / 0.3); if (!V.calmN && i < 1) { var L = 40 + 230 * i; G.streak(g, x + cos(p.a) * (L - 110), y + sin(p.a) * (L - 110), x + cos(p.a) * L, y + sin(p.a) * L, 30 * (1 - i), '#ffb82a', 1 - i); lkArr2(g, x + cos(p.a) * (L - 60), y + sin(p.a) * (L - 60), p.a, 1.6, 1 - i * i); } if (!V.calmN) for (i = 0; i < (low ? 7 : 26); i++) { var z = i * 2.4, r = (26 + 84 * hs(i, 3)) * out(q), s = 3.4 + 7 * hs(i, 7); if (q >= 1) break; g.save(); g.translate(x + cos(z) * r, y - 30 + sin(z) * r * 0.8 + 62 * q * q); g.rotate(q * 8 + i); g.scale(1, 0.4 + 0.6 * Math.abs(cos(q * 10 + i))); g.globalAlpha *= 1 - q * q; poly(g, [[-s, -s * 0.5], [s * 0.3, -s], [s, s * 0.4], [-s * 0.3, s]], '#7a4c08'); poly(g, [[-s * 0.8, -s * 0.36], [s * 0.25, -s * 0.76], [s * 0.76, s * 0.3], [-s * 0.2, s * 0.74]], i % 3 ? '#ffe89a' : '#ffffff'); g.restore(); } } });
[false, true].forEach(function (big) {
  K.reg('link', big, { motion: big ? '큰 시계로 시간을 멈추고 화살의 힘 터뜨리기' : '노란 화살로 적의 시간을 멈추기',
    cast: function (c) { var B = start(c, '#ffd23a', 'back'), FLY = 0.11, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy]; if (!q) q = [c.cx, c.cy]; c.sfx('charge'); var an = Math.atan2(q[1] - c.uy, q[0] - c.ux);
      c.lkAll = [c.fx('c4lk_bow', { x: c.ux, y: c.uy, a: an, hit: B[0] - FLY, dur: B[0] + 0.35 }), c.fx('c4lk_shot', { x: c.ux, y: c.uy, tid: id, lx: q[0], ly: q[1], a: an, fly: FLY, d: B[0] - FLY, dur: 0.55 })];      // 박자에 맞춰 꽂히도록 조금 먼저 떠난다
      c.at(B[0] - FLY, function (c2) { if (!c.lkOff) c2.sfx('arrow'); }); K.G.buzz(c, 12); },
    beat: function (c) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy]; if (!q) return; var an = Math.atan2(q[1] - c.uy, q[0] - c.ux), o = { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], a: an, hold: 2.5, big: big }, k; c.lkAll = c.lkAll || [];
      c.lkAll.push(c.fx('c4lk_clock', Object.assign({}, o, { dur: big ? 5.2 : 4.8 })), K.F4.under(c, c.fx('c4lk_chain', Object.assign({}, o, { dur: 2.6 })), 0.55)); c.sfx('magic').shake(0.3).stop(0.06).flash('#fff6cc', 0.05); c.light(q[0], q[1], 44, '#ffd23a', 0.7, 0.6); K.G.buzz(c, 30);
      c.at(2.5, function (c2) { if (c.lkOff) return; var r = id != null && c.pos(id) || q; c.lkAll.push(c2.fx('c4lk_burst', { x: r[0], y: r[1], tid: id, lx: r[0], ly: r[1], a: an, big: big, lean: c.lite, dur: 0.75 })); c2.boom('quakeHit').sfx('thunder').shake(0.46).flash('#ffd23a', 0.05); K.G.buzz(c, [80, 40, 150]); }); },
    cancel: function (c) { c.lkOff = true; (c.lkAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 루피 · 번갈아 튀어나오는 주먹, 마지막엔 손바닥을 편다 ─────────
(function () {
var honey = ['#220f26','#6a2037','#b8473e','#f77a45','#ffb861','#ffe8a2','#fffef5'],
    ember = ['#210d23','#701531','#cb1c30','#ff4917','#ff9516','#ffe948','#ffffde'], prints = {};
// 굽힌 네 마디의 높이를 달리하고, 검지와 중지 위에 엄지를 포갠다.
function hand(open, C) {
  var key = C[1] + open, cv = prints[key], row, g, i, j, v;
  if (cv) return cv;
  row = open ? [
    '.........00',
    '........0560',
    '.....00.0560.00',
    '....06600550.060',
    '....05500540.0560',
    '....05400540.0450',
    '....0540054000440.00',
    '....04500540005400560',
    '....04530543045300550',
    '....0344154314530440',
    '....0444344344330440',
    '....0344444444344530',
    '.00.035543333344440',
    '0560034554444334430',
    '0455004555555444430',
    '.045545544445544330',
    '.035565433334444430',
    '..04555444334444330',
    '...0555544434433320',
    '...0455454434333320',
    '....04554443333320',
    '.....0455443222320',
    '......04443222320',
    '.......033222220',
    '........0121110',
    '.........00000'
  ] : [
    '..............00000',
    '........0000005666500000',
    '.......056660566665056650',
    '......05665505555440566550',
    '.....055544305444430455450000',
    '....04454443044444304444305660',
    '...034454443044444304444304550',
    '...034454433044443304443304440',
    '..0345533343033334303344304440',
    '..0455434553044555304555303330',
    '.04554345553045554304554304450',
    '.04544345543045443204443304540',
    '045443234432033332003332034430',
    '05434550000001111011121033320',
    '04345555556650000100000222210',
    '0345566545666650012221011100',
    '03455554345555430111101100',
    '023455544344443201000000',
    '01234444433333201333220',
    '.012334433222201233220',
    '..0123332221111333220',
    '...01122223333332210',
    '.....01122222221100',
    '.......0011111000',
    '.........00000'
  ];
  cv = prints[key] = document.createElement('canvas'); cv.width = open ? 21 : 30; cv.height = row.length;
  g = cv.getContext('2d');
  for (i = 0; i < row.length; i++) for (j = 0; j < row[i].length; j++) {
    v = row[i][j]; if (v !== '.') { g.fillStyle = C[v]; g.fillRect(j, i, 1, 1); }
  }
  return cv;
}
kind('lf_fists', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var u = V.vu[p.uid]; if (!u || u.gone || u.dying >= 0 || u.u && u.u.dead) return;
  var o = at(V, p), dx = o[0] - x, dy = o[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy);
  var C = p.fire ? ember : honey, calm = V.calmN, lean = p.lean || calm, load = p.i < 0, last = p.fin;
  var t = u01(p.t / p.span), a = load ? u01(t * 3) : last ? u01((1 - t) * 2) : 1;
  var side = p.i % 2 > 0 ? 1 : -1, kick = calm ? 0 : out(t), i, r, h;
  fr(g, x, y - 11, Math.atan2(dy, dx), function () {
    if (dx < 0) g.scale(1, -1);
    // 뒤로 당긴 쪽에서 다음 타를 준비한다. 주먹이 닿은 곳에만 충격선을 남긴다.
    function send(d, z, s, open, flip, alpha) {
      var wrist = d - (open ? 6 : 11) * s, bend = z + flip * (calm ? 0 : 10), j, w;
      g.globalAlpha = a * alpha;
      for (j = 0; j < 4; j++) {
        w = [6, 4.6, 3.2, 1][j] * s;
        g.beginPath(); g.moveTo(0, flip * 2 - w * 0.55);
        g.quadraticCurveTo(wrist * 0.37, bend - w - j, wrist, z - w - j);
        g.lineTo(wrist, z + w - j);
        g.quadraticCurveTo(wrist * 0.37, bend + w - j, 0, flip * 2 + w * 0.55);
        g.fillStyle = C[j * 2]; g.fill();
      }
      g.save(); g.translate(d, z); g.rotate(-flip * (open ? 0.4 : 0.14)); g.scale(s, s);
      if (!lean && !open) for (j = -2; j <= 2; j++) {
        r = j * 4; h = 18 + hs(j, p.i + 2) * 15;
        poly(g, [[-7,r-2],[-h,r+flip*3],[-13,r+2],[4,r]], C[p.fire ? 3 : 5]);
        if (p.fire) poly(g, [[-8,r-1],[-h+7,r+flip*3],[2,r+2]], C[5]);
      }
      g.imageSmoothingEnabled = false;
      if (open) { if (flip > 0) g.scale(-1, 1); g.drawImage(hand(true, C), -10, -15); }
      else g.drawImage(hand(false, C), -15, -12);
      g.restore();
    }
    if (!load) {
      g.globalAlpha = a * (1 - 0.6 * t);
      for (i = 0; i < (lean ? 5 : 11); i++) {
        g.save(); g.translate(D, 0); g.rotate((i / (lean ? 4 : 10) - 0.5) * 4.2);
        r = kick * (last ? 15 : 12); h = (last ? 31 : 25) * (i % 2 ? 0.52 : 1);
        poly(g, [[r,-1],[r+7,-4],[h+r,0],[r+6,3]], C[p.fire ? 3 : 4]);
        poly(g, [[r,-1],[h+r-4,0],[r+2,2]], C[6]); g.restore();
      }
      g.globalAlpha = a;
      if (last && p.fire) for (i = -2; i <= 2; i++) {
        r = i * 6; h = D + (i ? 23 : 42) * (0.5 + kick);
        poly(g, [[D-15,r-6],[h-16,r*1.3-7],[h-20,r*1.5-2],[h,2*r],[D+8,r+6]], C[3]);
        poly(g, [[D-10,r-5],[h-9,r*2],[D+7,r+4]], C[5]);
      }
    }
    if (last) {
      if (p.fire) send(D - 13, 0, 1.58, true, -1, 1);
      else for (i = -1; i <= 1; i += 2) send(D - 8, i * 13, 1, true, i, 1);
    } else {
      if (!calm) {
        r = load ? t : u01((t - 0.35) / 0.65);
        h = u01((r - 0.56) / 0.44);
        if (r > 0) send(-7 - 14 * sin(r * PI) + (D - 10) * h * h, (load ? -1 : -side) * (14 - 9 * h), 0.7 + h * 0.25, false, load ? -1 : -side, load ? 1 : r);
      }
      if (!load) {
        r = calm ? 0 : u01((t - 0.32) / 0.68);
        send(D - 12 - r * r * D, side * (4 + 8 * r), 1.1 - r * 0.4, false, side, 1 - r * r);
      }
    }
  });
} });
// ── 8.9.30 잔손질: 주먹 하나가 아니라 주먹 구름이 보이게 (잔상 주먹과 늘어난 팔), 발밑과 맞는 자리의 땅, 끝내기의 큰 터짐과 오래 남는 먼지 ──
//   한 기술에 길잡이(a) 하나: n 맞은 박자 수 · at[] 그 시각 · tid 지금 맞는 적 · end 끝난 시각 · hx hy ang 마지막에 맞은 자리와 방향 · cancel 끊김
// 바닥: 디딘 발의 먼지, 맞는 자리의 그늘과 테, 박자마다 깊어지는 금. 끝난 뒤에는 밀려난 쪽으로 패인 골 (불주먹은 타는 길)
kind('lf_stage', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var C = p.fire ? ember : honey, now = V.gclk, el = f * p.dur, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 0.9) / 0.9), t = G.t(V, time), o, i, q;
  if (!end) { p.tid = a.tid; o = at(V, p); o = [o[0], o[1] + 4]; } else o = [a.hx * 16 + 8, a.hy * 16 + 8];
  if (el < 0.5) { q = el / 0.5; G.ring(g, x, y + 5, 5 + 24 * G.out(q), '#ffffff', (1 - q) * 0.7, { w: 1.4 }); if (!V.lite) G.puff(g, x, y + 7, q, 3, '#d8cdb4', 0.55, { n: 6, r: 20, s: 5, rise: 3, flat: 1 }); }
  g.save(); g.globalAlpha *= fade;
  G.soft(g, o[0], o[1] + 2, 24 + 3 * a.n, '#0a0406', (0.2 + 0.07 * a.n) * u01(el / 0.18), 0.46);
  if (p.fire) G.glow(g, o[0], o[1] + 2, 20 + 4 * a.n, C[3], (0.12 + 0.07 * a.n) * (end ? 1 - u01(ue / 1.6) : 1), 0.46);
  if (!end) G.ring(g, o[0], o[1] + 1, 15 - 2.5 * Math.abs(sin(t * 9)), p.fire ? C[4] : '#ffffff', 0.55 * u01(el / 0.15), { w: 1.2 });
  if (a.n) G.crack(g, o[0], o[1] - 3, 9 + 5 * a.n, 7, Math.min(1, 0.4 + 0.15 * a.n), p.fire ? C[3] : null);
  if (end) {
    var L = (20 + p.kn * 16) * G.out(ue * 5), ca = cos(a.ang), sa = sin(a.ang);
    fr(g, o[0], o[1] + 1, a.ang, function () {      // 밀려난 쪽으로 패인 골: 그늘 · 흙 · 밝은 턱
      g.scale(1, 0.62 + 0.38 * Math.abs(ca));
      G.soft(g, L * 0.5, 0, L * 0.75, p.fire ? '#140606' : '#2a1c0e', 0.5, 0.3);
      poly(g, [[-5, -3.4], [L, -5], [L + 10, 0], [L, 5], [-5, 3.4]], p.fire ? '#1a0a08b0' : '#5a402890');
      poly(g, [[-3, -1.6], [L, -2.6], [L + 6, 0], [L, 2.6], [-3, 1.6]], p.fire ? '#3a1410d0' : '#3a2816b0');
      if (p.fire) G.glow(g, L * 0.5, 0, L * 0.7, C[3], 0.5 * (1 - u01(ue / 2)), 0.25); else poly(g, [[0, -3.2], [L, -4.8], [L, -4], [0, -2.6]], '#d8c89cb0');
    });
    if (p.fire && ue < 2.2) {      // 타는 길: 불혀가 잦아들고 불티가 오른다
      q = 1 - u01((ue - 0.5) / 1.7);
      g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= q;
      for (i = 0; i < (V.lite ? 3 : 7); i++) { var d = (i + 0.5) / 7 * (L + 8); f1lick(g, o[0] + ca * d + (hs(i, 3) - 0.5) * 5, o[1] + 3 + sa * d, 4.4, (11 + 9 * hs(i, 5)) * (0.5 + 0.5 * q), t, i, C[3], C[5]); }
      g.restore();
      if (!V.lite) G.embers(g, o[0] + ca * L * 0.5, o[1] + 4 + sa * L * 0.5, L + 24, 40, t, 9, C[4], 9, q);
    }
  }
  g.restore();
} });
// 주먹 구름: 박자마다 잔상 주먹 여섯이 늘어난 팔 끝에서 엇갈려 꽂힌다. 맞는 자리마다 별빛, 쓰는 이의 몸에서는 김이 오른다
kind('lf_cloud', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G, u = V.vu[p.uid]; if (!G || a.cancel || !u || u.gone || u.dying >= 0 || u.u && u.u.dead) return;
  var C = p.fire ? ember : honey, now = V.gclk, el = f * p.dur, end = a.end != null, lite = V.lite || V.calmN, t = G.t(V, time), o, i, j, q, age;
  if (!end) { p.tid = a.tid; o = at(V, p); } else o = [a.hx * 16 + 8, a.hy * 16 + 4];
  var dx = o[0] - x, dy = o[1] + 4 - y, D = Math.sqrt(dx * dx + dy * dy) || 1, img = hand(false, C);
  if (!end || now - a.end < 0.3) fr(g, x, y - 11, Math.atan2(dy, dx), function () {
    if (dx < 0) g.scale(1, -1);
    for (i = 0; i < Math.min(a.n, 4); i++) {
      age = now - a.at[i]; if (age < 0 || age > 0.4) continue;
      q = age / 0.3; if (q < 1) { G.ring(g, D, 0, 6 + 24 * G.out(q), C[5], (1 - q) * 0.9, { w: 2.2 * (1 - q) + 0.5, sq: 1 }); if (!lite) G.sparks(g, D, 0, q, i + 3, C[5], { n: 8, r: 30, grav: 0, up: 0, len: 7 }); }
      for (j = 0; j < (lite ? 3 : 6); j++) {
        q = u01((age - j * 0.024) / 0.22); if (q <= 0 || q >= 1) continue;
        var z = (hs(j, i * 7 + 1) - 0.5) * 40, th = G.out(Math.min(1, q / 0.42)), back = q > 0.42 ? (q - 0.42) / 0.58 : 0, d = D - 13 - (1 - th) * D * 0.6 - back * 22, al = 0.92 * (1 - back * back), bend = z * 1.5 + (j % 2 ? 7 : -7);
        g.save(); g.globalAlpha *= al; g.lineCap = 'round';
        [[4.6, C[0]], [3, C[3]], [0.9, C[5]]].forEach(function (s) { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(0, z * 0.08); g.quadraticCurveTo(d * 0.42, bend, d - 10, z); g.stroke(); });      // 늘어난 팔: 먹 · 살빛 · 밝은 줄
        g.translate(d, z); g.rotate((j % 2 ? 1 : -1) * 0.12); g.scale(0.8, 0.8); g.imageSmoothingEnabled = false; g.drawImage(img, -15, -12);
        g.restore();
        if (back <= 0) G.streak(g, d - 40 - 14 * hs(j, i), z, d - 9, z, p.fire ? 4.2 : 2, p.fire ? C[3] : '#ffffff', (p.fire ? 0.75 : 0.5) * th);      // 주먹 뒤의 바람 (불주먹은 불꼬리)
        if (q > 0.36 && q < 0.8) G.flare(g, D - 2 + (hs(j, i + 9) - 0.5) * 12, z * 0.62, 10 + 5 * hs(j, 2), p.fire ? C[4] : C[5], 1 - (q - 0.36) / 0.44, j * 0.7);      // 꽂힌 자리의 별빛
      }
    }
  });
  if (!a.n && !V.calmN) {      // 여는 장면: 한 팔을 등 뒤 멀리까지 늘인다. 팽팽한 떨림, 뒤로 쓸리는 먼지, 모여드는 바람
    q = u01(el / p.wind); var k2 = G.out(q), Ls = 16 + 62 * k2, tr = sin(time * 70) * 1.2 * q;
    fr(g, x, y - 11, Math.atan2(dy, dx), function () {
      if (dx < 0) g.scale(1, -1);
      g.save(); g.lineCap = 'round'; g.globalAlpha *= u01(q * 5);
      [[5.2 - 2 * k2, C[0]], [3.6 - 1.6 * k2, C[3]], [1, C[5]]].forEach(function (s) { g.strokeStyle = s[1]; g.lineWidth = s[0]; g.beginPath(); g.moveTo(-2, -2); g.quadraticCurveTo(-Ls * 0.5, -9 + tr, -Ls, -5 + tr * 0.5); g.stroke(); });
      g.translate(-Ls - 8, -5 + tr * 0.5); g.scale(-0.95, 0.95); g.imageSmoothingEnabled = false; g.drawImage(img, -15, -12); g.restore();
      for (i = 0; i < (lite ? 3 : 7); i++) { var lx = -Ls * (0.2 + 0.8 * hs(i, 21)), ly = (hs(i, 22) - 0.5) * 30; G.streak(g, lx + 26 * (1 - q), ly, lx - 8, ly, 1.4, '#ffffff', 0.45 * q); }
      G.flare(g, -Ls - 10, -5, 8 + 10 * q, p.fire ? C[3] : C[5], q * 0.9, time * 3);
    });
    G.lines(g, x, y - 11, 14 + 46 * (1 - k2), 30 + 70 * (1 - k2), 12, 5, p.fire ? C[4] : '#ffffff', 0.2 + 0.45 * q, 0.8);
    if (p.fire) G.glow(g, x, y - 11, 12 + 16 * q, C[3], 0.35 + 0.4 * q);
  }
  q = Math.min(1, el / 0.25) * (1 - u01((el - p.dur + 0.8) / 0.8));      // 달아오른 몸에서 오르는 김 (불주먹은 열기)
  for (i = 0; i < (lite ? 3 : 7); i++) { var r = (t * 0.7 + hs(i, 11)) % 1; G.soft(g, x + (hs(i, 12) - 0.5) * 16 + sin(t * 2 + i) * 2, y - 8 - r * 30, 4 + 5 * r, p.fire ? '#ffb070' : '#ffe2e2', 0.42 * q * sin(PI * r)); }
  if (p.fire && !lite) G.embers(g, x, y + 2, 22, 34, t, 5, C[4], 5, q);
} });
// 끝내기: 만화 같은 별 모양 터짐, 밀어내는 쪽으로 뻗는 바람 줄기와 고리, 튀는 흙. 불주먹은 손바닥에서 불기둥이 옆으로 뻗는다. 먼지는 오래 남아 천천히 걷힌다
kind('lf_blast', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var C = p.fire ? ember : honey, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), lite = V.lite, t = G.t(V, time), hy = y - 12, i, k, q, L, al;
  var DC = p.fire ? ['#3a2a2a', '#6a5650', '#a4928a'] : null;
  q = u01(el / (p.dur - 0.1));                                                                   // 먼지 (별 뒤에 깔린다)
  for (i = 2; i >= 0; i--) { var d = 16 + i * 15, tt = u01((el - 0.04 - i * 0.05) / (p.dur - 0.5)); if (d > p.kn * 16 + 22 || tt <= 0) continue; f1dust(g, x + ca * d, y + 2 + sa * d * 0.8, tt, 21 + i, 0.7 * (1 - Math.pow(tt, 2.2)), 0.7, DC); }
  f1dust(g, x, y + 3, q, 61, 0.8 * (1 - Math.pow(q, 2.4)), 1.3, DC);
  if (p.fire && el < 0.62) {                                                                     // 옆으로 뻗는 불기둥
    L = (p.kn * 16 + 36) * G.out(el / 0.14); al = 1 - u01((el - 0.24) / 0.38);
    G.beam(g, x - ca * 10, hy - sa * 10, x + ca * L, hy + sa * L, 7.5, C[3], al, t); G.beam(g, x - ca * 6, hy - sa * 6, x + ca * L, hy + sa * L, 3, C[5], al, t + 1);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= al;
    for (i = 0; i < (lite ? 4 : 9); i++) { k = (i + 0.5) / 9 * L; f1lick(g, x + ca * k, hy + sa * k + 5, 5, 15 + 11 * hs(i, 2), t, i, C[3], C[5]); }
    g.restore();
  }
  if (p.fire && el < 1.5) G.fire(g, x, y + 4, 26, 40 * (1 - el / 1.5), t, 5, 1 - u01((el - 0.9) / 0.6));
  if (el < 0.5) {
    al = 1 - el / 0.5;
    for (i = 0; i < (lite ? 5 : 11); i++) { var an = p.a + ((i + hs(i, 6) * 0.6) / 11 - 0.5) * 1.5, r0 = 16 + (38 + 40 * hs(i, 7)) * G.out(el / 0.3), r1 = r0 + 22 + 26 * hs(i, 8); G.streak(g, x + cos(an) * r0, hy + sin(an) * r0 * 0.85, x + cos(an) * r1, hy + sin(an) * r1 * 0.85, 2.4, i % 3 ? '#ffffff' : C[4], al * al); }      // 밀어내는 쪽의 바람 줄기
  }
  if (el < 0.44) {                                                                               // 별 모양 터짐: 먹 · 빛깔 · 흰 심
    k = V.calmN ? 1 : G.back(el / 0.13); al = el < 0.2 ? 1 : 1 - (el - 0.2) / 0.24;
    g.save(); g.globalAlpha *= al; g.translate(x + ca * 4, hy + sa * 4); g.rotate(p.a); g.scale(1.3 * k, k);
    [[34, C[0]], [31, p.fire ? C[3] : C[4]], [21, p.fire ? C[5] : C[5]], [12, C[6]]].forEach(function (S2) { g.fillStyle = S2[1]; g.beginPath(); for (i = 0; i < 20; i++) { var r = S2[0] * (i % 2 ? 0.5 : 0.8 + 0.4 * hs(i, 4)), a2 = i / 20 * PI2; g[i ? 'lineTo' : 'moveTo'](cos(a2) * r, sin(a2) * r); } g.closePath(); g.fill(); });
    g.restore();
  }
  if (el < 0.6) G.hit(g, x, hy, 32, el / 0.6, p.fire ? C[4] : C[5], 3);
  if (el < 0.7) { q = el / 0.7; G.ring(g, x, y + 4, 10 + 66 * G.out(q), '#ffffff', (1 - q) * (1 - q), { w: 3.4 * (1 - q) + 0.6 }); if (el > 0.08) G.ring(g, x, y + 4, 8 + 50 * G.out((el - 0.08) / 0.62), p.fire ? C[3] : C[4], (1 - q) * 0.7, { w: 2 }); }
  if (!lite && el < 0.8) { G.sparks(g, x, hy, el / 0.8, 5, C[5], { n: 14, r: 44, up: 0.55, len: 9 }); G.debris(g, x, y + 2, el / 0.8, 8, p.fire ? '#5a2a1a' : '#8a7456', { n: 9, r: 36, h: 24, s: 2.8 }); }
} });
function cut(c) { if (c.lf) c.lf.t = c.lf.dur; }
[false, true].forEach(function (big) {
  function strike(c, i, L) {
    cut(c);
    var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy], B = c.S.beats, a = c.lfa;
    if (!q || !c.u) return;
    var span = L ? 0.4 : B[i + 1] - (B[i] || 0);
    if (L && big) { c.fx('p3_trace', { x: q[0], y: q[1], key: 'p3_lava', track: a, cool: 3.2, keep: 0.35, rc: '#ffd08a', dc: '#5a2a1e', dur: 4 }); c.fx('w3_prop', { x: q[0], y: q[1], track: a, key: 'p3_volcano', way: 'rise', z: 0.84, dy: 12, gy: 50, gl: '#ff5a1c', gr: 130, hot: 0.1, dur: 3.9 }); c.fx('p3_lf_erupt', { x: q[0], y: q[1] - 0.1, a: a, d: 0.22, dur: 3.6 }); }      // 그림은 sk2_3e 의 p3_ 조각
    if (i === 0 && !big) c.fx('p3_lf_rain', { x: q[0], y: q[1], a: a, fin: B[B.length - 1] - B[0], dur: B[B.length - 1] - B[0] + 3.3 });
    if (L && big) c.fx('lf_blast', { x: q[0], y: q[1], a: Math.atan2(q[1] - c.uy, q[0] - c.ux), fire: big, kn: big ? 2 : 1, dur: 1.3 });      // 끝내기의 큰 조각을 먼저
    c.lf = c.fx('lf_fists', { x: c.ux, y: c.uy, uid: c.u.id, tid: id, lx: q[0], ly: q[1], i: i, fin: L, fire: big, lean: c.lite, span: span, dur: L ? span : span + 0.12, d: L ? 0 : c.V.gdt });
    if (i < 0) return;
    if (a) { a.n = i + 1; a.at[i] = c.V.gclk; a.tid = id; if (L) { a.end = c.V.gclk; a.hx = q[0]; a.hy = q[1]; a.ang = Math.atan2(q[1] - c.uy, q[0] - c.ux); } }
    c.sfx('punch').light(q[0], q[1], 26, big ? '#ff8a2a' : '#ffe8a2', 0.5, 0.2);
    if (!L) { c.shake(0.12).stop(0.02); f1buzz(c, 22); c.burst(q[0], q[1] - 0.4, big ? ['#ff6a1a', '#ffe08a'] : ['#ffe8a2', '#ffffff'], c.lite ? 2 : 4, { spd: 70, up: 24, life: 0.3 }); return; }
    c.shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash('#ffffff', big ? 0.1 : 0.08).boom('quakeHit').sfx('slam').light(q[0], q[1], 40, big ? '#ff6a1a' : '#fff4c8', 0.75, 0.5);
    if (big) { c.wash('#ff4a1c', 0.1, 0.8); c.sfx('fire'); }
    c.burst(q[0], q[1] - 0.3, big ? ['#ff6a1a', '#ffe08a'] : ['#ffd0a8', '#ffffff'], c.lite ? 4 : 8, { spd: 80, up: 20, life: 0.4 });
    f1buzz(c, big ? [80, 40, 150, 40, 90] : [80, 40, 150]);
    if (!c.calm) [0.3, 0.6].forEach(function (t, j) { c.at(t, function (c2) { if (!a || !a.cancel) c2.shake(0.14 - 0.05 * j); }); });      // 먼지가 걷히는 동안 땅이 잠깐 더 운다
  }
  K.reg('luffy', big, { motion: big ? '불붙은 주먹 구름을 퍼붓기' : '고무 팔로 주먹 구름을 퍼붓기',
    cast: function (c) {
      var B = start(c, '#ff3a2a', 'back'), T = B[B.length - 1], a = c.lfa = { n: 0, at: [], tid: null }, s = c.cx < c.ux - 0.05 ? -1 : 1;
      c.dim(big ? T - 0.35 : 0.4).sfx('charge');
      c.fx('lf_stage', { x: c.ux, y: c.uy, lx: c.cx, ly: c.cy, a: a, fire: big, kn: big ? 2 : 1, dur: T + (big ? 2.6 : 2.2) });
      if (c.u) c.fx('lf_cloud', { x: c.ux, y: c.uy, uid: c.u.id, lx: c.cx, ly: c.cy, a: a, fire: big, wind: B[0], dur: T + 1.5 });
      if (c.u && !c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: s, T: big ? '타올라라!' : '간다!', c: big ? ['#3a0a06', '#fff0d0', '#3a0a06'] : null, dur: Math.max(0.6, T) });
      c.light(c.ux, c.uy, 26, big ? '#ff6a1a' : '#ffe0a0', 0.5, 0.3); f1buzz(c, 18);
      strike(c, -1, false);
    },
    beat: strike, cancel: function (c) { cut(c); if (c.lfa) c.lfa.cancel = true; } });
});
})();

// ───────── 나루토 · 펑 터지는 연기와 회오리 주먹 ─────────
// 8.9.30 잔손질: 나뭇잎이 도는 둘레(범위) → 펑 터지는 연기와 사방에서 꽂히는 주황 줄기 → 손에서 자라는 회오리 구슬 → 갈아 내는 큰 구슬과 패인 소용돌이 자국 → 흩날리는 나뭇잎.
//   길잡이(a): s 보는 쪽 · g0 gap 구슬을 모으기 시작한 때와 길이 · end 터진 때 · ix iy 터진 자리(칸) · cancel 끊김
var NR = { a: '#3a8aff', b: '#9ad4ff', d: '#0c2c7a', o: '#ff9a2a', g: '#ffd23a' };
// 회오리 구슬: 바깥 번짐 · 푸른 몸(속이 밝다) · 엇갈려 도는 흰 줄 · 둘레를 감는 바람 (각성은 금빛 바람)
function nrBall(g, G, x, y, R, t, al, gold) {
  if (!(al > 0) || !(R > 0.5)) return; var i, gr, r, a0;
  G.glow(g, x, y, R * 2.6, gold ? NR.o : NR.a, 0.5 * al);
  g.save(); g.globalAlpha *= al;
  gr = g.createRadialGradient(x - R * 0.25, y - R * 0.3, R * 0.1, x, y, R); gr.addColorStop(0, '#ffffff'); gr.addColorStop(0.35, NR.b); gr.addColorStop(0.8, NR.a); gr.addColorStop(1, NR.d);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, PI2); g.fill();
  g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = '#ffffff';
  for (i = 0; i < 7; i++) { r = R * (0.22 + 0.11 * i); a0 = t * (13 - i) * (i % 2 ? 1 : -1) + i * 1.7; g.globalAlpha = al * (0.9 - i * 0.08); g.lineWidth = Math.min(2.6, Math.max(0.7, R * 0.09)); g.beginPath(); g.arc(x, y, r, a0, a0 + 1.6 + 0.2 * i); g.stroke(); }
  g.strokeStyle = gold ? NR.g : NR.b; for (i = 0; i < 4; i++) { a0 = -t * 9 + i * PI / 2; g.globalAlpha = al * 0.6; g.lineWidth = Math.min(2.4, Math.max(0.8, R * 0.12)); g.beginPath(); g.ellipse(x, y, R * 1.35, R * (0.5 + 0.2 * (i % 2)), i * 0.8 + t * 2, a0, a0 + 1.1); g.stroke(); }
  g.restore(); G.glow(g, x, y, R * 0.7, '#ffffff', al);
}
function nrLeaf(g, x, y, an, s) { fr(g, x, y, an, function () { g.scale(s, s); lens(g, -3.6, 3.6, 1.9, '#1e5a16'); lens(g, -3, 3, 1.2, '#5aa83a'); lens(g, -2.4, 1, 0.5, '#b6e88a'); }); }
// 분신이 나타나는 연기: 흰 섬광, 세 빛깔 연기 덩이, 퍼지는 고리 (분신의 몸은 연기 속에서 서서히 드러난다)
kind('nr_pop', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var w = V.vu[p.uid], G = K.G, i; if (w) w.alpha = Math.min(1, Math.max(0.02, (f - 0.15) / 0.3)); if (!G) return;
  if (f < 0.3) { G.glow(g, x, y - 8, 12 + 40 * f, '#ffffff', (1 - f / 0.3) * 0.9); G.lines(g, x, y - 8, 6 + 30 * f, 14 + 50 * f, 8, 3, '#ffffff', 1 - f / 0.3, 0.8); }
  G.ring(g, x, y + 4, 4 + 18 * G.out(f), '#ffffff', (1 - f) * (1 - f), { w: 1.6 });
  f1dust(g, x, y - 3, f, 5 + (p.uid % 7 || 0), 0.95 * (1 - Math.pow(f, 2)), 0.9, ['#aaa8b4', '#e4e2ea', '#ffffff']);
} });
// 바닥: 둘레(2칸)를 도는 나뭇잎과 테. 구슬을 모으면 나뭇잎이 안으로 빨려 들고, 터진 자리에는 갈려 패인 소용돌이 자국이 남는다
kind('nr_field', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var a = p.a, G = K.G; if (!G || a.cancel) return;
  var el = f * p.dur, now = V.gclk, end = a.end != null, ue = end ? now - a.end : 0, fade = 1 - u01((el - p.dur + 0.9) / 0.9), t = G.t(V, time), R = 40, k = G.out(el / 0.3), gq = a.g0 != null && !end ? u01((now - a.g0) / a.gap) : 0, i, n = V.lite ? 7 : 14;
  g.save(); g.globalAlpha *= fade;
  G.soft(g, x, y, R * 1.55 * k, '#050a16', 0.42 * u01(el / 0.2) * (end ? 1 - u01(ue / 1.3) : 1));
  if (!end) { G.ring(g, x, y, R * k, NR.o, 0.5 + 0.3 * gq, { w: 1.3 + gq, sq: 1 }); G.ring(g, x, y, R * k * (1 - 0.72 * gq), p.big ? NR.g : NR.b, 0.5 * gq, { w: 1.2, sq: 1, core: false }); }
  if (!end || ue < 0.5) for (i = 0; i < n; i++) {      // 도는 나뭇잎 (터지면 바깥으로 날린다)
    var an = i / n * PI2 + t * (1.6 + 0.8 * hs(i, 2)) + gq * 3, r = R * k * (0.55 + 0.45 * hs(i, 3)) * (1 - 0.6 * gq * gq) + (end ? 90 * G.out(ue / 0.5) : 0);
    g.save(); g.globalAlpha *= end ? 1 - ue / 0.5 : u01(el / 0.25); nrLeaf(g, x + cos(an) * r, y + sin(an) * r * 0.9, an + 1.9 + sin(t * 5 + i), 0.8 + 0.5 * hs(i, 4)); g.restore();
  }
  if (end) {
    var ix = a.ix * 16 + 8, iy = a.iy * 16 + 10, S2 = p.big ? 1.7 : 1, gk = G.out(ue / 0.25), lit = 1 - u01(ue / 1.4);
    G.soft(g, ix, iy, 34 * S2 * gk, '#0a0a10', 0.6, 0.6);
    g.save(); g.translate(ix, iy); g.scale(1, 0.58); g.lineCap = 'round';
    for (i = 0; i < 6; i++) { var rr = (6 + i * 5) * S2 * gk, a0 = hs(i, 7) * PI2 + i * 0.9;      // 갈린 자국: 어두운 홈 · 밝은 턱 · 식어 가는 푸른 빛
      g.globalAlpha = fade * 0.55; g.strokeStyle = '#2a2420'; g.lineWidth = 1.8; g.beginPath(); g.arc(0, 0, rr, a0, a0 + 2.2 + 0.5 * hs(i, 8)); g.stroke();
      g.strokeStyle = '#8a7a66'; g.lineWidth = 0.8; g.beginPath(); g.arc(0, 1.4, rr, a0 + 0.2, a0 + 1.9); g.stroke();
      if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= lit * 0.8; g.strokeStyle = NR.a; g.lineWidth = 1.6; g.beginPath(); g.arc(0, 0, rr, a0, a0 + 2.2); g.stroke(); g.restore(); } }
    g.restore();
    if (lit > 0) G.glow(g, ix, iy, 30 * S2, NR.a, 0.4 * lit, 0.6);
  }
  g.restore();
} });
// 사방에서 달려드는 분신: 적마다 주황 줄기 둘이 엇갈려 지나가고 그 자리에 별빛이 터진다 (한 조각이 모두 그린다)
kind('nr_rush', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G, P = p.pts, j, m; if (!G) return;
  for (j = 0; j < P.length; j++) {
    var tx = x + P[j][0] * 16, ty = y + P[j][1] * 16 - 10, b = hs(j, 3) * PI2;
    for (m = 0; m < 2; m++) { var an = b + m * 1.9 + 0.3, h = -36 + 74 * G.out(u01((f - m * 0.12) / 0.4)), tl = -36 + 66 * G.out(u01((f - m * 0.12 - 0.22) / 0.5)), ca = cos(an), sa = sin(an) * 0.75;
      if (h > tl + 1) G.streak(g, tx + ca * tl, ty + sa * tl, tx + ca * h, ty + sa * h, 3, NR.o, 1 - u01((f - 0.65) / 0.35));
      if (f < 0.35 && !V.lite) G.puff(g, tx - ca * 36, ty - sa * 36 + 8, f / 0.35, j * 3 + m, '#ffffff', 0.5, { n: 3, r: 8, s: 5 }); }
    if (f > 0.14) G.hit(g, tx, ty, 10, u01((f - 0.14) / 0.7), '#ffc46a', j + 1);
  }
} });
// 회오리 구슬: 손끝에서 자라고 (각성은 머리 위 높이 떠올라 커진다), 박자에 꽂혀 크게 부풀며 갈아 낸다. 그 뒤 바람이 풀리고 나뭇잎이 흩날린다
kind('nr_orb', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var a = p.a, G = K.G, u = V.vu[p.tid]; if (!G || a.cancel || !u || u.gone || u.dying >= 0) return;
  var o = at(V, p), now = V.gclk, el = f * p.dur, end = a.end != null, ue = end ? now - a.end : 0, t = G.t(V, time), lite = V.lite, big = p.big, hx = o[0] + a.s * 9, hy = o[1] - 8, i, q, R;
  if (a.g0 == null) {      // 여는 장면: 맞댄 손끝의 빛과 모여드는 바람
    q = u01(el / 0.3); G.flare(g, o[0] + a.s * 3, o[1] - 10, 6 + 8 * q, NR.g, 0.9 * q, t * 2); G.lines(g, o[0], o[1] - 8, 12 + 36 * (1 - q), 22 + 54 * (1 - q), 10, 4, '#ffffff', 0.5 * q, 0.8); return;
  }
  if (!end) {
    q = u01((now - a.g0) / a.gap); var k = G.io(q); R = big ? 4 + 15 * k : 2.5 + 7.5 * k; if (big) { hx = o[0]; hy = o[1] - 18 - 44 * k; }
    G.pool(g, o[0], o[1] + 6, 18 + 14 * k, NR.a, 0.5 * k);
    G.lines(g, hx, hy, R + 4 + 30 * (1 - k), R + 12 + 52 * (1 - k), lite ? 8 : 16, 6, NR.b, 0.25 + 0.55 * q, 1);
    if (!lite) for (i = 0; i < 8; i++) { var r2 = (t * 1.4 + hs(i, 5)) % 1, an = hs(i, 6) * PI2 + t * 4; nrLeaf(g, hx + cos(an) * (R + 40 * (1 - r2)), hy + sin(an) * (R + 40 * (1 - r2)) * 0.8, an + 2, 0.7); }      // 빨려 드는 나뭇잎
    nrBall(g, G, hx, hy, R, t, 1, big);
    if (q > 0.8) G.flare(g, hx, hy, R + 30 * (q - 0.8), '#ffffff', (q - 0.8) / 0.2, 0.3);
    return;
  }
  var ix = a.ix * 16 + 8, iy = a.iy * 16 + 2, S2 = big ? 1.75 : 1, R0 = big ? 19 : 10, grow = G.out(ue / 0.22), al = 1 - u01((ue - 0.32) / 0.5);
  if (big && ue < 0.5) { G.beam(g, ix, iy - 150 * (1 - u01(ue / 0.1)) - 60, ix, iy, 9 * (1 - ue / 0.5), NR.b, 1 - ue / 0.5, t); }      // 하늘에서 내리꽂힌 자취
  if (ue < 1.3) {      // 갈아 내는 바람: 납작한 고리들이 엇갈려 돌며 풀린다
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.translate(ix, iy + 6);
    for (i = 0; i < (lite ? 5 : 10); i++) { var rr = (14 + i * 5.5) * S2 * (0.5 + 0.5 * grow) * (1 + 0.5 * ue), a1 = t * (9 - i * 0.5) * (i % 2 ? 1 : -1) + i * 2.1;
      g.globalAlpha = (1 - ue / 1.3) * (0.85 - i * 0.05); g.strokeStyle = i % 3 === 0 ? '#ffffff' : big && i % 3 === 1 ? NR.g : NR.b; g.lineWidth = 2.2 - i * 0.12; g.beginPath(); g.ellipse(0, -i * 2.4 * S2, rr, rr * 0.42, 0, a1, a1 + 1.5 + 0.5 * hs(i, 9)); g.stroke(); }
    g.restore();
  }
  nrBall(g, G, ix, iy, R0 * (1 + 1.5 * grow), t, al, big);
  if (ue < 0.16) G.glow(g, ix, iy, 70 * S2, '#ffffff', (1 - ue / 0.16) * 0.8);
  if (ue < 0.7) { q = ue / 0.7; G.ring(g, ix, iy + 6, (10 + 62 * G.out(q)) * S2, '#ffffff', (1 - q) * (1 - q), { w: 3.6 * (1 - q) + 0.6 }); if (ue > 0.09) G.ring(g, ix, iy + 6, (8 + 48 * G.out((ue - 0.09) / 0.61)) * S2, big ? NR.g : NR.b, (1 - q) * 0.8, { w: 2.2 }); G.lines(g, ix, iy, (18 + 30 * G.out(q)) * S2, (34 + 60 * G.out(q)) * S2, 14, 8, '#ffffff', (1 - q) * 0.8, 0.8); }
  if (!lite && ue < 0.9) { G.sparks(g, ix, iy, ue / 0.9, 4, NR.b, { n: 16, r: 50 * S2, up: 0.6, len: 9 }); G.debris(g, ix, iy + 6, ue / 0.9, 6, '#7a6a54', { n: 10, r: 40 * S2, h: 26, s: 2.8 }); }
  q = u01(ue / (p.tail || 1.6)); f1dust(g, ix, iy + 9, q, 31, 0.45 * (1 - Math.pow(q, 2.2)), big ? 1.2 : 0.8);
  if (!lite) G.drift(g, ix, iy + 10, 110 * S2, 90, t + 3, 12, ['#5aa83a', '#b6e88a', '#1e5a16'], big ? 14 : 9, Math.min(1, ue * 4) * (1 - u01((ue - 0.9) / 0.9)), { s: 2.6, fall: 0.45, sway: 9 });      // 흩날리는 나뭇잎
} });
[false, true].forEach(function (big) {
  K.reg('naruto', big, { motion: big ? '분신이 던져 올린 하늘에서 회오리 꽂기' : '연기 속 분신과 회오리 주먹',
    cast: function (c) {
      var B = start(c, '#ff9a2a', 'sink'), T = B[B.length - 1], a = c.nra = { s: face(c) };
      c.dim(T - 0.35).sfx('magic');
      c.fx('nr_field', { x: c.ux, y: c.uy, a: a, big: big, dur: T + (big ? 3 : 2.6) });
      if (c.u) { c.fx('nr_orb', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, a: a, big: big, tail: big ? 1.9 : 1.6, dur: T + (big ? 2.2 : 1.9) });
        if (!c.lite) c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, s: a.s, T: '분신술!', c: ['#3a1a06', '#fff6dc', '#3a1a06'], dur: Math.max(0.6, B[0] + 0.3) }); }
      c.light(c.ux, c.uy, 30, '#ff9a2a', 0.5, 0.3); f1buzz(c, [18, 30, 18]);
    },
    beat: function (c, i, L) {
      var a = c.nra || (c.nra = { s: face(c) }), now = c.V.gclk, B = c.S.beats, pts = [], x = c.ux, y = c.uy;
      c.hits(function (tx, ty) { pts.push([tx - x, ty - y]); }, 8);
      if (!L) {
        a.g0 = now; a.gap = B[1] - B[0];
        if (pts.length) c.fx('nr_rush', { x: x, y: y, pts: pts, dur: 0.5 });
        c.sfx('curse').sfx('swoosh').shake(0.16).stop(0.03).light(x, y, 40, '#ffb04a', 0.5, 0.25); f1buzz(c, 26);
        if (!c.calm) c.pose(big ? 'hop' : 'sink', a.gap, big ? 16 : 3);
        c.at(0.08, function (c2) { if (!a.cancel) { c2.sfx('charge'); f1buzz(c2, [10, 60, 10, 60, 10]); } });
        return;
      }
      a.end = now; a.ix = x + (big ? 0 : a.s * 0.85); a.iy = y; if (big) { c.fx('p3_trace', { x: a.ix, y: a.iy, key: 'p3_claw', track: a, cool: 3, keep: 0.3, rc: '#ffd08a', d: 0.05, dur: 3.95 }); c.fx('p3_nr_tails', { x: a.ix, y: a.iy, a: a, d: 0.1, dur: 3.9 }); } if (!big) { c.fx('p3_nr_drill', { x: a.ix, y: a.iy, a: a, dur: 3.6 }); c.at(1.15, function (c2) { if (!a.cancel) c2.boom('whirl').shake(0.24); }); }
      c.boom('whirl').boom('quakeHit').sfx('slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.07).flash('#ffffff', big ? 0.1 : 0.08).light(a.ix, a.iy, 44, NR.b, 0.8, 0.5);
      if (big) c.wash(NR.a, 0.1, 0.8);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [NR.a, '#cfeaff', '#ffffff'], c.lite ? 3 : 6, { spd: 70, up: 20, life: 0.4 }); }, 8);
      f1buzz(c, big ? [90, 40, 160, 40, 100] : [80, 40, 150]);
      if (!c.calm) [0.25, 0.5, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!a.cancel) c2.shake(0.2 - 0.05 * j); }); });      // 구슬이 갈아 내는 동안 땅이 운다
    },
    cancel: function (c) { if (c.nra) c.nra.cancel = true; } });
});
// ───────── 요다 · 떠오르는 바위섬 ─────────
//   눈을 감고 손을 들면 땅이 통째로 뜯겨 이끼 낀 바위들이 천천히 떠오른다 (c4yd_rocks, 각성은 뒤에서 집채만 한 바위섬이 솟는다 c4yd_isle) → 떠오른 적 위로 바위가 한꺼번에 내리꽂힌다
//   → 부서진 뒤에도 작은 바위들은 떨어지지 않고 초록빛을 두른 채 시전자 둘레에 둥실둥실 떠 있다 (c4yd_calm, 이 영웅만의 여운). 되돌리는 막은 옅은 물방울처럼 몸을 감싼다
function ydStone(k) { return K.F4.bake('yd_stone' + k, 54, 50, 3, function (q) { var F = K.F4, P = [[[8, 30], [6, 16], [18, 5], [34, 4], [47, 14], [49, 30], [38, 42], [22, 46]], [[5, 24], [12, 10], [28, 4], [44, 10], [50, 24], [42, 38], [27, 47], [12, 40]], [[9, 34], [4, 20], [14, 8], [30, 7], [44, 5], [50, 20], [44, 36], [26, 44]]][k], m = [27, 20]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 3.6; q.strokeStyle = '#161410'; q.stroke(); P.forEach(function (b, i) { F.path(q, [b, P[(i + 1) % P.length], m]); q.fillStyle = ['#8a7c62', '#b8a684', '#d8c8a2', '#c8b690', '#9a8868', '#6a5c46', '#4c4234', '#645640'][i]; q.fill(); }); q.fillStyle = '#3a6a1e'; F.curve(q, [[P[1][0] - 1, P[1][1] + 4], [P[2][0], P[2][1] - 2], [P[3][0], P[3][1] - 2], [P[4][0] + 1, P[4][1] + 2], [38, 17], [30, 14], [24, 21], [17, 15], [11, 23]]); q.fill(); q.fillStyle = '#7ab83a'; F.curve(q, [[P[1][0] + 2, P[1][1] + 1], [P[2][0] + 1, P[2][1]], [P[3][0], P[3][1]], [P[4][0] - 2, P[4][1] + 1], [32, 10], [22, 13], [14, 12]]); q.fill(); q.strokeStyle = 'rgba(20,16,10,.7)'; q.lineWidth = 1.3; q.beginPath(); q.moveTo(20, 24); q.lineTo(26, 32); q.lineTo(23, 40); q.stroke(); }); }
function ydIsle() { return K.F4.bake('yd_isle', 190, 192, 3, function (q) { q.translate(0, 42); var F = K.F4, i, P = [[6, 46], [30, 34], [70, 30], [118, 30], [162, 36], [186, 48], [174, 62], [160, 74], [150, 92], [132, 100], [122, 124], [104, 132], [96, 146], [84, 128], [66, 118], [58, 98], [36, 88], [26, 68]], m = [98, 62]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 4.5; q.strokeStyle = '#161410'; q.stroke(); P.forEach(function (b, i) { F.path(q, [b, P[(i + 1) % P.length], m]); q.fillStyle = i < 5 ? '#a8946e' : i < 11 ? ['#5a4c3a', '#6a5a44', '#463a2c'][i % 3] : ['#8a7658', '#a48e6a', '#766448'][i % 3]; q.fill(); }); for (i = 0; i < 9; i++) { q.strokeStyle = '#3a2a1a'; q.lineWidth = 3 - i % 3 * 0.7; q.beginPath(); var x0 = 36 + i * 15, y0 = 88 + 18 * sin(i * 0.8); q.moveTo(x0, y0); q.quadraticCurveTo(x0 + 7 * (hs(i, 3) - 0.5), y0 + 14, x0 + 12 * (hs(i, 5) - 0.5), y0 + 22 + 14 * hs(i, 7)); q.stroke(); } F.curve(q, [[2, 46], [14, 34], [36, 26], [70, 21], [96, 19], [126, 21], [160, 27], [184, 38], [190, 48], [176, 52], [164, 62], [150, 50], [132, 58], [118, 50], [98, 62], [82, 50], [62, 58], [46, 50], [30, 60], [18, 50]]); q.lineWidth = 3; q.strokeStyle = '#1a3010'; q.stroke(); q.fillStyle = F.lg(q, 0, 18, 0, 62, [0, '#a8dc5a', 0.5, '#5a9a2c', 1, '#2c5a18']); q.fill(); [[48, 30, 1], [140, 32, 0.84], [98, 26, 1.3]].forEach(function (t) { var s = t[2]; q.save(); q.translate(t[0], t[1]); q.scale(s, s); q.fillStyle = '#2a1a0e'; F.path(q, [[-4, 2], [-2.4, -14], [2.4, -14], [5, 2]]); q.fill(); [[-9, -17, 9], [9, -18, 9], [0, -25, 10], [0, -15, 9]].forEach(function (b) { q.fillStyle = '#12300c'; q.beginPath(); q.arc(b[0], b[1], b[2] + 1.6, 0, PI2); q.fill(); }); [[-9, -17, 9], [9, -18, 9], [0, -25, 10], [0, -15, 9]].forEach(function (b) { q.fillStyle = '#4a8a2a'; q.beginPath(); q.arc(b[0], b[1], b[2], 0, PI2); q.fill(); q.fillStyle = '#8acc4a'; q.beginPath(); q.arc(b[0] - 2.4, b[1] - 3, b[2] * 0.55, 0, PI2); q.fill(); }); q.restore(); }); }); }
kind('c4yd_isle', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, S = F.scr(V), T = p.hit, up = V.calmN ? 1 : G.io(u01(el / (T * 0.85))), back = u01((el - T - 1) / 1.4), t = V.calmN ? 0 : time, a = Math.min(1, el / 0.15) * (1 - u01((back - 0.7) / 0.3)), cy = y - 44 - 50 * up + 2.4 * sin(t * 1.6) + 84 * back * back, i; cy = Math.max(cy, S.y0 + 82); if (!(a > 0)) return; G.soft(g, x, y + 2, 104, '#06100a', 0.65 * a, 0.45); G.glow(g, x, cy, 122, '#3aff6a', 0.42 * a * (1 - back)); g.save(); g.beginPath(); g.rect(x - 130, S.y0 - 60, 260, y + 8 - S.y0 + 60); g.clip(); F.put(g, ydIsle(), x, cy - 16, 0.84, 0.84, 0.02 * sin(t * 1.3), a); g.restore(); if (!V.calmN) for (i = 0; i < (V.lite ? 5 : 15); i++) { var q = (time * 0.9 + hs(i, 3)) % 1, px = x + (hs(i, 5) - 0.5) * 130; poly(g, [[px - 2, cy + 34 + 60 * q * q], [px + 2, cy + 33 + 60 * q * q], [px + 1, cy + 38 + 60 * q * q]], i % 2 ? '#8a7658' : '#4a3c2c'); } } });
kind('c4yd_rocks', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떠올랐다가 적에게 내리꽂히는 바위
  var G = K.G, F = K.F4, el = f * p.dur, T = p.hit, n = p.pts.length, i, low = V.calmN || V.lite || V.fxK < 1, t = V.calmN ? 0 : time; G.ring(g, x, y + 7, 70 * u01(el / 0.3), '#7aff8a', 0.55 * u01(1 - (el - T) / 0.3), { w: 3, sq: 0.52 }); for (i = 0; i < n; i++) { var b = p.pts[i], up = V.calmN ? 1 : G.back(u01((el - 0.05 * i) / (T * 0.62))), q = Math.pow(u01((el - T + 0.13) / 0.13), 2), hx = b[0] + (b[0] - x) * 0.2 + 3 * sin(t * 3 + i), hy = b[1] - 74 * up + 3 * sin(t * 2.6 + i * 2), px = hx + (b[0] - hx) * q, py = hy + (b[1] - 6 - hy) * q, s = (p.big ? 0.94 : 0.8) * (0.85 + 0.3 * hs(i, 3)); if (el > T) { var h = u01((el - T - 0.02 * i) / 0.6), k; if (h >= 1) continue; if (h < 0.18) G.glow(g, b[0], b[1] - 4, 42, '#e8ffe0', 1 - h / 0.18); G.ring(g, b[0], b[1] + 6, 8 + 34 * out(h), '#7aff8a', 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) { for (k = 0; k < (low ? 3 : 8); k++) { var z = k * 2.4 + i, r = 36 * out(h) * (0.5 + 0.6 * hs(k, i)); F.put(g, ydStone(k % 3), b[0] + cos(z) * r, b[1] + 3 + sin(z) * r * 0.5 - 70 * h * (1 - h) * 2 * hs(k, 5), 0.22, 0.22, h * 9 + k, 1 - h * h); } G.dust(g, b[0], b[1] + 6, h, i * 3 + 1, 0.6 * (1 - h), 1); } continue; } var a = Math.min(1, el / 0.08); G.soft(g, b[0], b[1] + 7, 13 + 9 * q, '#06100a', 0.7 * a, 0.45); G.glow(g, px, py, 34 * s, '#4aff7a', 0.85 * a); if (q > 0) G.streak(g, hx, hy - 20, px, py, 24 * s, '#9affa0', 0.8 * q); F.put(g, ydStone(i % 3), px, py, s, s, 0.3 * sin(t * 1.4 + i) + q * 2, a); if (!low && q <= 0) for (k = 0; k < 3; k++) { z = (time * 1.1 + k / 3 + i * 0.2) % 1; poly(g, [[px - 8 + k * 8, py + 16 + 30 * z * z], [px - 5 + k * 8, py + 15 + 30 * z * z], [px - 6 + k * 8, py + 19 + 30 * z * z]], '#a8946e'); } } } });
kind('c4yd_calm', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 떨어지지 않고 떠 있는 바위들과 옅은 막
  var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.3, (p.dur - el) / 0.8), n = p.big ? 9 : 6, i, t = V.calmN ? 0 : time, R = p.big ? 54 : 44, L = []; if (!(a > 0)) return; if (!p.back) { var R2 = R * 0.72; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.fillStyle = F.rg(g, x, y - 12, R2 * 0.55, R2, [0, 'rgba(90,255,130,0)', 0.8, 'rgba(90,255,130,.16)', 1, 'rgba(200,255,210,.6)']); g.beginPath(); g.arc(x, y - 12, R2, 0, PI2); g.fill(); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(x, y - 12, R2 * 0.86, -2.5, -1.9); g.stroke(); g.restore(); } for (i = 0; i < n; i++) { var z = i * PI2 / n + t * 0.55, s2 = sin(z), w = 0.3 + 0.16 * hs(i, 3); if ((s2 < 0) !== !!p.back) continue; L.push([x + cos(z) * (R + 9 * hs(i, 5)), y - 10 + s2 * R * 0.5 + 5 * sin(t * 2 + i * 1.7) - 8 * hs(i, 7), w, i]); } L.forEach(function (b) { var drop = V.calmN ? 0 : Math.pow(u01((el - p.dur + 0.7) / 0.5), 2); G.soft(g, b[0], y + 9 + (b[1] - y) * 0.3, 9, '#06100a', 0.45 * a, 0.45); G.glow(g, b[0], b[1], 42 * b[2], '#4aff7a', 0.9 * a); F.put(g, ydStone(b[3] % 3), b[0], b[1] + 22 * drop, b[2], b[2], t * 0.5 + b[3], a); }); if (!p.back && !V.calmN) G.embers(g, x, y + 8, R * 2, 70, time, 3, '#8affa0', V.lite ? 4 : 12, a); } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('yoda', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('yoda', big, { motion: big ? '바위섬을 띄우고 바위를 내리꽂기' : '바위를 띄워 내리꽂기',
    cast: function (c) { start(c, '#7aff8a', 'sink'); c.sfx('magic'); var s = c.dx < -0.01 ? -1 : 1, P = []; c.ydIds = [];
      c.who(false, function (tx, ty, j, u) { P.push([tx * 16 + 8, ty * 16 + 8]); var w = u && c.V.vu[u.id]; if (w && !c.calm) { if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: Z + 0.12, amp: big ? 15 : 12, dx: 0, dy: 0, ox: 0, oy: 0 }; c.ydIds.push(u.id); } }, 8);
      c.ydAll = [c.fx('c4yd_rocks', { x: c.ux, y: c.uy, pts: P, big: big, hit: Z, dur: Z + 0.7 }), c.fx('sk2_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, T: '음…', s: s, c: ['#0a3a14', '#f0fff0', '#0a3a14'], dur: Math.min(0.7, Z - 0.05) })];
      if (big) c.ydAll.push(c.fx('c4yd_isle', { x: c.ux, y: c.uy, hit: Z, dur: Z + 1.1 })); K.G.buzz(c, 12); },
    beat: function (c, i, L) { var k; c.ydAll = c.ydAll || [];
      if (L) { for (k = 0; k < 2; k++) c.ydAll.push(c.fx('c4yd_calm', { x: c.ux, y: c.uy, big: big, back: !k, L: k, d: 0.15, dur: big ? 5 : 4.2 })); c.boom('quakeHit').boom('slam').flash('#c8ffd0', 0.05).stop(0.08); K.G.buzz(c, [80, 40, 150]); }
      else { c.hits(function (tx, ty) { c.ring(tx, ty + 0.2, 15, '#7aff8a', { dur: 0.45, w: 2.4 }); }, 8); K.G.buzz(c, 24); }
      c.sfx(L ? 'shieldSlam' : 'wind').shake(L ? 0.48 : 0.2).light(c.ux, c.uy, 50, '#7aff8a', 0.7, L ? 0.8 : 0.3); },
    cancel: function (c) { (c.ydAll || []).forEach(function (o) { if (o) o.dur = 0; }); (c.ydIds || []).forEach(function (id) { var w = c.V.vu[id]; if (w && w.skp && w.skp.k === 'rise') w.skp = null; }); } });
});

// ───────── 다스 베이더 · 하늘에서 내려온 검은 강철 손 ─────────
//   시전자가 손을 뻗으면 하늘에서 집채만 한 검은 강철 손이 내려와 적을 움켜쥔다 (c4dv_hand: 손등과 엄지는 몸 뒤, 네 손가락은 몸 앞). 박자마다 손가락이 더 조이고 공기가 안으로 빨려 든다 (c4dv_choke)
//   → 끝 박자에 땅에 내리꽂고 (c4dv_slam), 붉은 빛의 칼이 화면을 가로질러 한 번 벤다 (c4dv_saber) → 길게 베인 땅이 붉게 녹아 오래 타오르고 불똥이 튄다 (c4dv_cut, 이 영웅만의 여운)
function dvLift(c, id, dur, amp) { var w = c.V.vu[id]; if (!w || c.calm) return; if (!w.skp) c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: dur, amp: amp, dx: 0, dy: 0, ox: 0, oy: 0 }; }      // 목이 걸려 떠오른다
function dvCuff() { return K.F4.bake('dv_cuff', 92, 92, 4, function (q) { var F = K.F4, i; q.lineJoin = 'round'; function sh(P, c, w) { F.path(q, P); q.lineWidth = w || 4; q.strokeStyle = '#020204'; q.stroke(); q.fillStyle = c; q.fill(); }
  sh([[22, 0], [70, 0], [66, 40], [26, 40]], F.lg(q, 22, 0, 70, 0, [0, '#08080e', 0.25, '#4a4c60', 0.42, '#1a1a26', 0.7, '#0c0c14', 1, '#30323f'])); for (i = 0; i < 4; i++) { q.fillStyle = '#020204'; q.fillRect(24, 5 + i * 8, 44, 2.2); q.fillStyle = 'rgba(150,156,190,.5)'; q.fillRect(26, 7.4 + i * 8, 40, 1); } sh([[16, 34], [76, 34], [80, 48], [12, 48]], F.lg(q, 12, 0, 80, 0, [0, '#16161f', 0.3, '#8a8ea8', 0.5, '#2a2c3a', 1, '#0a0a12'])); [30, 46, 62].forEach(function (x, k) { q.fillStyle = '#020204'; q.fillRect(x - 5, 37, 10, 7); q.fillStyle = ['#ff2a2a', '#ff6a4a', '#ff2a2a'][k]; q.fillRect(x - 3.6, 38.4, 7.2, 4.2); });
  F.curve(q, [[18, 48], [74, 48], [86, 62], [84, 80], [66, 90], [46, 91], [26, 90], [8, 80], [6, 62]]); q.lineWidth = 4; q.strokeStyle = '#020204'; q.stroke(); q.fillStyle = F.rg(q, 38, 58, 4, 56, [0, '#5a5c74', 0.4, '#262834', 1, '#0a0a12']); q.fill(); for (i = 0; i < 4; i++) { q.strokeStyle = '#020204'; q.lineWidth = 2; q.beginPath(); q.moveTo(18 + i * 18.6, 54); q.quadraticCurveTo(17 + i * 19, 70, 15 + i * 20.6, 86); q.stroke(); q.strokeStyle = 'rgba(170,176,210,.45)'; q.lineWidth = 1.2; q.beginPath(); q.moveTo(20 + i * 18.6, 54); q.quadraticCurveTo(19 + i * 19, 70, 17 + i * 20.6, 84); q.stroke(); } }); }
function dvFing(g, P, w, red) { var i, k; g.save(); g.lineCap = 'round'; for (k = 0; k < 2; k++) for (i = 0; i < P.length - 1; i++) { var ww = w * (1 - i * 0.14), a = P[i], b = P[i + 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!k) { g.strokeStyle = '#020204'; g.lineWidth = ww + 4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); continue; } g.save(); g.translate(a[0], a[1]); g.rotate(an); g.fillStyle = K.F4.lg(g, 0, -ww / 2, 0, ww / 2, [0, '#6a6e88', 0.35, '#2c2e3c', 0.7, '#12121a', 1, '#33354a']); g.beginPath(); g.ellipse(0, 0, ww / 2, ww / 2, 0, PI / 2, PI * 1.5); g.lineTo(L, -ww * 0.44); g.ellipse(L, 0, ww * 0.44, ww * 0.44, 0, -PI / 2, PI / 2); g.closePath(); g.fill(); g.fillStyle = '#020204'; g.fillRect(-1.2, -ww * 0.52, 2.4, ww * 1.04); g.fillStyle = 'rgba(200,206,240,.75)'; g.fillRect(3, -ww * 0.34, L * 0.7, 1.3); g.restore(); } i = P[P.length - 1]; K.G.glow(g, i[0], i[1], w * 1.5, '#ff2a2a', red); g.restore(); }
kind('c4dv_hand', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, el = f * p.dur, o = at(V, p), T = p.at, Z = T[T.length - 1], n = 0, lt = -9, i, s = p.big ? 1 : 0.84, dn = V.calmN ? 1 : G.back(u01(el / 0.32)), a = Math.min(1, el / 0.1) * (1 - u01((el - p.dur + 0.3) / 0.3)); T.forEach(function (t) { if (el >= t) { n++; lt = t; } }); var tight = (n ? 0.34 + 0.22 * n - 0.22 * (1 - out(u01((el - lt) / 0.14))) : 0.22 * u01(el / T[0])), lift = V.calmN ? 0 : 20 * u01((el - 0.3) / 0.3) * (1 - Math.pow(u01((el - Z + 0.12) / 0.12), 2)), sh = V.calmN ? 0 : el - lt < 0.25 ? sin(el * 90) * 2.2 * (1 - (el - lt) / 0.25) : sin(el * 40) * 0.5 * n, x = o[0] + sh, y = o[1] - lift - 190 * (1 - dn); if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); var op = 1 - tight; if (p.back) { G.soft(g, 0, 10 + lift, 50, '#000004', 0.8, 0.5); G.glow(g, 0, -18, 74, p.big ? '#ff2020' : '#a01828', 0.75); K.F4.put(g, dvCuff(), 0, -74, 1, 1, 0, 1); dvFing(g, [[-30, -40], [-42 - 10 * op, -22], [-30 - 14 * op, -2], [-12 - 16 * op, 8]], 15, 0.5 + 0.5 * tight); } else [[-15, -34, 0], [1, -32, 1], [17, -33, 2], [32, -38, 3]].forEach(function (b, k) { var v = [-0.7, -0.1, 0.5, 1.1][k]; dvFing(g, [[b[0], b[1]], [b[0] * 1.05 + 8 * v * (0.5 + op), -18 - 2 * op], [b[0] * 0.8 + 16 * v * op + 1, -3 + 5 * op], [b[0] * 0.34 + 22 * v * op, 3 + 11 * op]], 12.6, 0.5 + 0.5 * tight); }); g.restore(); } });
kind('c4dv_choke', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, o = at(V, p), h = f, i, x = o[0], y = o[1] - 14; for (i = 0; i < 3; i++) { var q = u01(h * 1.5 - i * 0.2); if (q > 0 && q < 1) G.ring(g, x, y, 84 * (1 - out(q)) + 9, i % 2 ? '#ffffff' : '#ff3a3a', q, { w: 2 + 5 * q, sq: 0.62 }); } if (!V.calmN) G.lines(g, x, y, 20 + 30 * (1 - h), 52 + 54 * (1 - h), 14, p.n + 2, '#ff8a7a', 1 - h); G.glow(g, x, y, 30, '#ff3a2a', 1 - h); if (h < 0.5 && !V.calmN) for (i = 0; i < 4; i++) G.bolt(g, x + cos(i * 1.6 + p.n) * 44, y + sin(i * 1.6 + p.n) * 30, x, y, '#ff3a3a', 1 - h * 2, Math.floor(time * 18) + i); (p.pts || []).forEach(function (b, k) { var q2 = u01(f * 1.3); G.ring(g, b[0], b[1] + 5, 5 + 20 * out(q2), '#ff5a4a', 1 - q2, { w: 3 * (1 - q2) + 0.5, sq: 0.5 }); if (!V.calmN) G.streak(g, b[0] + (b[0] - x) * 0.7, b[1] - 6 + (b[1] - y) * 0.5, b[0], b[1] - 6, 5 * (1 - q2), '#ff8a7a', 0.8 * (1 - q2)); }); } });
kind('c4dv_slam', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, q = u01(el / 0.6), i, low = V.calmN || V.lite || V.fxK < 1; y += 7; if (el < 0.11) G.glow(g, x, y - 10, 84, '#ffd8d0', 1 - el / 0.11); G.ring(g, x, y, 12 + 92 * out(q), '#ff3a2a', 1 - q, { w: 9 * (1 - q) + 0.6, sq: 0.5 }); G.ring(g, x, y, 8 + 62 * out(q), '#ffffff', 1 - q, { w: 4 * (1 - q) + 0.5, sq: 0.5 }); if (!V.calmN) for (i = 0; i < (low ? 6 : 20); i++) { var z = i * 2.4, r = (26 + 60 * hs(i, 3)) * out(q), s = (0.5 + 0.7 * hs(i, 7)) * (1 - 0.3 * q); if (q >= 1) break; g.save(); g.translate(x + cos(z) * r, y + sin(z) * r * 0.5 - 92 * q * (1 - q) * 2 * (0.25 + hs(i, 5))); g.rotate(q * 9 + i); g.globalAlpha *= 1 - q * q; poly(g, [[-5 * s, -4 * s], [4 * s, -5 * s], [6 * s, 2 * s], [0, 6 * s], [-6 * s, 3 * s]], '#08060a'); poly(g, [[-3.6 * s, -2.8 * s], [3 * s, -3.6 * s], [4.4 * s, 1.5 * s], [0, 4.4 * s]], i % 3 ? '#4a4450' : '#8a3a34'); g.restore(); } } });
kind('c4dv_saber', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 화면을 가로지르는 붉은 빛의 칼
  var F = K.F4, G = K.G, el = f * p.dur, s = p.s, q = V.calmN ? 1 : G.io(u01(el / 0.2)), a = 1 - u01((el - 0.22) / 0.3), i, px = x - s * 74, py = y - 46, A0 = s > 0 ? -2.2 : PI + 2.2, A1 = s > 0 ? 0.62 : PI - 0.62, an = A0 + (A1 - A0) * q, L = p.big ? 190 : 156; if (!(a > 0)) return; g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 12; i++) { var b0 = A0 + (an - A0) * i / 12, b1 = A0 + (an - A0) * (i + 1) / 12 + 0.004; g.globalAlpha = a * Math.pow((i + 1) / 12, 1.6) * 0.75; g.fillStyle = F.rg(g, px, py, L * 0.3, L, [0, 'rgba(255,20,20,0)', 0.6, 'rgba(255,24,20,.55)', 0.96, 'rgba(255,110,90,1)', 1, 'rgba(255,60,40,0)']); g.beginPath(); g.moveTo(px, py); g.arc(px, py, L, Math.min(b0, b1), Math.max(b0, b1)); g.fill(); } g.restore(); F.neon(g, function (c) { c.beginPath(); c.moveTo(px + cos(an) * 20, py + sin(an) * 20); c.lineTo(px + cos(an) * L, py + sin(an) * L); }, 9, '#ff1a1a', a); G.flare(g, px + cos(an) * L * 0.9, py + sin(an) * L * 0.9, 30, '#ffd0c8', a, an); } });
kind('c4dv_cut', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 길게 베여 녹아내린 땅
  var F = K.F4, G = K.G, el = f * p.dur, a = Math.min(1, el / 0.06, (p.dur - el) / 0.8), gr = V.calmN ? 1 : u01(el / 0.14), s = p.s, L = p.big ? 220 : 176, hot = 1 - 0.88 * u01((el - 1.1) / (p.dur - 2.2)), i, low = V.calmN || V.lite || V.fxK < 1, c = F.bake('dv_cut', 220, 40, 3, function (q) { var A = [], B = [], j; for (j = 0; j <= 30; j++) { var u = j / 30, w = 9 * Math.pow(sin(PI * u), 0.5) * (0.75 + 0.5 * hs(j, 3)); A.push([2 + 216 * u, 20 - w]); B.unshift([2 + 216 * u, 20 + w * 0.9]); } F.path(q, A.concat(B)); q.lineJoin = 'round'; q.lineWidth = 6; q.strokeStyle = '#140608'; q.stroke(); q.fillStyle = '#1c0406'; q.fill(); }), h = F.bake('dv_cuth', 220, 40, 3, function (q) { var P = [], j; for (j = 0; j <= 30; j++) P.push([6 + 208 * j / 30, 20 + (hs(j, 5) - 0.5) * 5]); [['rgba(255,20,10,.5)', 13], ['#ff2a14', 7], ['#ff8a4a', 3.4], ['#fff0d8', 1.2]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.lineJoin = 'round'; F.path(q, P, true); q.stroke(); }); }); if (!(a > 0)) return; G.soft(g, x, y + 8, 100, '#08020a', 0.55 * a, 0.4); g.save(); g.translate(x - s * L * 0.5, y + 8 - 22); g.rotate(s > 0 ? 0.2 : PI - 0.2); g.beginPath(); g.rect(-6, -40, (L + 12) * gr, 80); g.clip(); F.put(g, c, L / 2, 0, L / 220, 0.9, 0, a); F.put(g, h, L / 2, 0, L / 220, 0.9, 0, a * hot * (0.88 + 0.12 * sin(time * 7)), true); g.restore(); for (i = 0; i < 5; i++) { var u = (i + 0.5) / 5, px = x + s * L * (u - 0.5) * 0.98, py = y - 14 + L * u * 0.2; if (u > gr) continue; G.glow(g, px, py, 27, '#ff2a14', a * hot * 0.6, 0.6); if (!V.calmN) { var k = (time * 1.1 + i * 0.37) % 1; if (!low || i % 2) G.sparks(g, px, py, k, i + Math.floor(time * 1.1 + i * 0.37), '#ffb08a', { n: 5, r: 24, up: 1.1 }); } } if (!low) G.embers(g, x, y + 4, L * 0.9, 76, time, 5, '#ff5a3a', 16, a); } });
['c4dv_saber', 'c4dv_cut'].forEach(function (k) { var d = X.KINDS[k].draw; X.KINDS[k].draw = function (g, p, f, time, V, x, y) { if (!p.r) return d.apply(this, arguments); g.save(); g.translate(x, y); g.rotate(p.r); g.translate(-x, -y); try { return d.apply(this, arguments); } finally { g.restore(); } }; });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('darthvader', big)], B = S.beats, Z = B[B.length - 1];
  K.reg('darthvader', big, { motion: big ? '검은 강철 손으로 내리꽂고 붉은 칼로 베기' : '검은 강철 손으로 움켜쥐어 조이기',
    cast: function (c) { start(c, '#ff3a3a', 'rise'); c.sfx('dark'); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy], k; if (!q) q = [c.cx, c.cy]; c.dvAll = []; for (k = 0; k < 2; k++) c.dvAll.push(c.fx('c4dv_hand', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], big: big, back: !k, L: k, at: B, d: 0.08, dur: Z + 0.35 })); K.F4.under(c, c.dvAll[1], 0.6);
      if (id != null) c.at(0.3, function () { if (!c.dvOff) dvLift(c, id, Z - 0.4, 20); }); K.G.buzz(c, 14); },
    beat: function (c, i, L) { var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : [c.cx, c.cy], pts = [], s = c.dx < -0.01 ? -1 : 1; if (!q) return; c.dvAll = c.dvAll || [];
      c.hits(function (tx, ty, j, u) { if (!u || u.id !== id) pts.push([tx * 16 + 8, ty * 16 + 8]); }, 6);
      c.fx('c4dv_choke', { x: q[0], y: q[1], tid: id, lx: q[0], ly: q[1], n: i, pts: pts, dur: 0.5 }); var vr = Math.abs(c.dy) > Math.abs(c.dx) * 1.2 ? (c.dy < 0 ? -PI / 2 : PI / 2) : 0;      // 위아래로 쓰면 칼자국도 그쪽으로
      if (L) { c.fx('c4dv_slam', { x: q[0], y: q[1], dur: 0.9 }); c.fx('c4dv_saber', { x: q[0], y: q[1], s: vr ? 1 : s, r: vr, big: big, d: 0.14, dur: 0.56 }); c.fx('c4dv_cut', { x: q[0], y: q[1], s: vr ? 1 : s, r: vr, big: big, d: 0.28, dur: big ? 4.4 : 3.8 }); c.at(0.2, function (c2) { c2.sfx('hf_laser'); if (!c.calm) c2.shake(0.24); }); }
      c.sfx(L ? 'slam' : 'curse').shake(L ? 0.48 : 0.22).stop(L ? 0.08 : 0.04).light(q[0], q[1], 46, '#ff3a2a', 0.8, L ? 0.9 : 0.3); K.G.buzz(c, L ? [80, 40, 150] : 26);
      if (L) c.boom('quakeHit').flash('#ff8a7a', 0.06); },
    cancel: function (c) { c.dvOff = true; (c.dvAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 웬즈데이 · 거미줄 창과 까마귀 ─────────
//   등 뒤로 비 내리는 밤과 거미줄 무늬의 커다란 둥근 창이 솟는다 (c4wd_window · c4wd_rain) → 사람 키만 한 은빛 바늘이 번쩍이고 (wd_needle) 굵은 검은 실로 적을 차례로 꿰뚫어 꿰맨다 (wd_thread)
//   → 실이 팽팽히 당겨지면 보랏빛 독이 실을 타고 번지고, 각성은 까마귀가 내려앉아 쫀다 (wd_crows) → 검은 비가 내리는 창 앞에 깃털이 떨어진다. 창은 반은 잿빛, 반은 무지갯빛이다 (이 영웅만의 여운)
function wdPin2() { return K.F4.bake('wd_pin2', 120, 16, 4, function (q) { var F = K.F4, P = [[2, 8], [30, 4.6], [104, 2.6], [116, 4.6], [118, 8], [116, 11.4], [104, 13.4], [30, 11.4]]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 3; q.strokeStyle = '#0c0618'; q.stroke(); q.fillStyle = F.lg(q, 0, 3, 0, 13, [0, '#ffffff', 0.4, '#cfd2e8', 0.55, '#7a7c9c', 1, '#dfe0f2']); q.fill(); q.fillStyle = '#0c0618'; q.beginPath(); q.ellipse(107, 8, 7, 2.5, 0, 0, PI2); q.fill(); q.strokeStyle = '#ffffff'; q.lineWidth = 1; q.beginPath(); q.moveTo(10, 7); q.lineTo(94, 5); q.stroke(); }); }
function wdLine(g, P, a, w, hot) { var F = K.F4; if (!(a > 0) || P.length < 2) return; g.save(); g.globalAlpha *= a; g.lineCap = g.lineJoin = 'round'; if (hot) { g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#c04aff'; g.lineWidth = w * 3.4; g.globalAlpha *= 0.45 * hot; F.path(g, P, true); g.stroke(); g.restore(); } [[hot ? '#e0a0ff' : '#b06aff', w + 2.4], ['#0c0618', w], [hot ? '#e04aff' : '#4a3a6a', w * 0.34]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; F.path(g, P, true); g.stroke(); }); g.restore(); }
kind('wd_needle', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, el = f * p.dur, q = V.calmN ? 1 : out(u01(f / 0.5)), a = Math.min(1, f / 0.12), an = p.dir > 0 ? -0.5 + 5.6 * (1 - q) : PI + 0.5 - 5.6 * (1 - q), hx = x + p.dir * 24, hy = y - 34; G.glow(g, hx, hy, 54, '#b06aff', 0.7 * a); g.save(); g.translate(hx, hy); g.rotate(an); K.F4.put(g, wdPin2(), 0, 0, -0.95, 0.95, 0, a); g.restore(); var tx = hx + cos(an) * 55, ty = hy + sin(an) * 55, k = u01((f - 0.5) / 0.4); if (k > 0) G.flare(g, tx, ty, 34 * sin(PI * k), '#ffffff', 1, 0); wdLine(g, [[hx - cos(an) * 50, hy - sin(an) * 50], [hx - cos(an) * 66, hy - sin(an) * 50 + 16], [x - p.dir * 14, y + 2], [x, y - 4]], a * 0.95, 2.4, 0); } });
kind('wd_thread', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 적에서 적으로 꿰는 바늘과 실. 독이 번질 때는 실이 팽팽해지며 보랏빛으로 탄다
  var G = K.G, F = K.F4, el = f * p.dur, n = p.pts.length, i, j, Q = [[x, y - 5]], go = p.poison || V.calmN ? 1 : u01(el / p.span), a = p.poison ? 1 - u01((f - 0.6) / 0.4) : 1, tens = p.poison ? out(u01(el / 0.14)) : 0; p.pts.forEach(function (b) { var w = b.tid != null && V.vu && V.vu[b.tid]; if (w && !w.gone) { b.lx = w.x; b.ly = w.y; } Q.push([b.lx * 16 + 8, b.ly * 16 - 2]); }); var P = [], seg = n + 0.4, hd = go * seg, last = null, prev = null; for (i = 0; i <= n; i++) { var A = Q[i], B = i < n ? Q[i + 1] : [Q[n][0] + (Q[n][0] - Q[n - 1][0]) * 0.5, Q[n][1] - 16], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, sd = i % 2 ? 1 : -1, m = i < n ? 10 : 4; for (j = 0; j <= m; j++) { var u = j / m; if (i + u > hd) break; var bow = sin(PI * u) * (22 * (1 - tens) + 3 * sin(time * 40 + i) * tens * (1 - f)) * sd; prev = last; last = [A[0] + dx * u - dy / l * bow, A[1] + dy * u + dx / l * bow]; P.push(last); } if (i + 1 > hd) break; } wdLine(g, P, a, 3.4, p.poison ? 1 : 0); for (i = 1; i <= n; i++) if (hd >= i) { var b = Q[i], h = p.poison ? 0 : u01((hd - i) * p.span / seg / 0.22); for (j = -1; j <= 1; j++) { var kx = b[0] + j * 6; wdLine(g, [[kx - 4, b[1] - 7], [kx + 4, b[1] + 5]], a, 1.7, p.poison ? 1 : 0); wdLine(g, [[kx + 4, b[1] - 7], [kx - 4, b[1] + 5]], a, 1.7, p.poison ? 1 : 0); } if (!p.poison && h < 1) { G.flare(g, b[0], b[1], 30 * (1 - h), '#ffffff', 1 - h, 0.5); G.ring(g, b[0], b[1] + 12, 5 + 20 * out(h), '#c88aff', 1 - h, { w: 3 * (1 - h) + 0.5, sq: 0.5 }); } } if (!p.poison && last && prev && go < 1) { var an = Math.atan2(last[1] - prev[1], last[0] - prev[0]); g.save(); g.translate(last[0], last[1]); g.rotate(an); F.put(g, wdPin2(), 22, 0, -0.7, 0.7, 0, 1); g.restore(); G.streak(g, last[0] - cos(an) * 60, last[1] - sin(an) * 60, last[0], last[1], 9, '#d8b0ff', 0.6); } if (p.poison && !V.calmN) for (i = 0; i < 12; i++) { u = (el * 1.7 + i / 12) % 1; b = P[Math.floor(u * (P.length - 1))]; if (b) G.glow(g, b[0], b[1], 10, '#e04aff', a); } } });
kind('wd_crows', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 실 위에 내려앉아 쪼는 까마귀
  var G = K.G, F = K.F4, el = f * p.dur; function crow(k) { return F.bake('wd_crow' + k, 74, 60, 4, function (q) { q.lineJoin = 'round'; function sh(P, c) { F.path(q, P); q.lineWidth = 3; q.strokeStyle = '#c88aff'; q.stroke(); q.fillStyle = c; q.fill(); } if (k === 2) { sh([[30, 30], [22, 40], [6, 52], [16, 52], [12, 58], [28, 52], [44, 48]], '#1a1030'); } else { var u = k ? 22 : -14; sh([[34, 28], [26, 18 + u * 0.5], [10, 10 + u], [2, 14 + u], [8, 20 + u], [2, 24 + u], [12, 28 + u * 0.8], [8, 33 + u * 0.7], [24, 36]], '#241840'); sh([[30, 34], [14, 42], [4, 50], [14, 48], [12, 54], [30, 46]], '#120a24'); } sh([[24, 30], [34, 22], [46, 20], [54, 14], [63, 15], [66, 20], [72, 24], [65, 26], [60, 32], [52, 42], [38, 48], [26, 42]], F.lg(q, 24, 14, 50, 48, [0, '#4a3478', 0.5, '#1c1236', 1, '#0a0616'])); F.path(q, [[64, 18], [73, 24], [64, 25]]); q.fillStyle = '#8a86a4'; q.fill(); q.fillStyle = '#ff3a6a'; q.beginPath(); q.arc(60, 19, 2, 0, PI2); q.fill(); if (k !== 2) { sh([[36, 28], [32, 14 + u * 0.4], [22, 2 + u], [12, -1 + Math.max(4, u)], [18, 8 + u], [10, 10 + u], [20, 18 + u * 0.8], [16, 24 + u * 0.7], [30, 38]], '#32225a'); } q.strokeStyle = '#8a86a4'; q.lineWidth = 2; q.beginPath(); q.moveTo(40, 47); q.lineTo(40, 56); q.moveTo(46, 45); q.lineTo(47, 55); q.stroke(); }); } p.pts.forEach(function (pt, i) { var w = pt.tid != null && V.vu && V.vu[pt.tid]; if (w && !w.gone) { pt.lx = w.x; pt.ly = w.y; } var s = pt.side || 1, d = el - 0.05 * i, q = V.calmN ? 1 : out(u01(d / 0.3)), lv = V.calmN ? 0 : Math.pow(u01((d - 0.82) / 0.34), 2), bx = pt.lx * 16 + 8 - s * (12 + 110 * (1 - q) + 90 * lv), by = pt.ly * 16 - 20 - 96 * (1 - q) - 120 * lv, peck = q >= 1 && lv <= 0 ? Math.abs(sin((d - 0.3) * 13)) : 0, a = Math.min(1, d / 0.1) * (1 - u01((lv - 0.7) / 0.3)), fly = q < 1 || lv > 0; if (d <= 0) return; F.put(g, crow(fly ? Math.floor(time * 12 + i) % 2 : 2), bx + s * 5 * peck, by + 4 * peck, 0.72 * s, 0.72, s * (0.3 * peck - 0.2 * lv), a); if (peck > 0.8) G.flare(g, bx + s * 26, by + 6, 17, '#ffd0ff', 1, 0.4); }); } });
kind('c4wd_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, el = f * p.dur, i; (p.pts || []).forEach(function (b, k) { var bx = b.lx * 16 + 8, by = b.ly * 16 + 8, h = u01((el - 0.05 * k) / (p.dur - 0.2)); if (h >= 1) return; G.ring(g, bx, by + 5, 6 + 28 * out(h * 1.4), '#c04aff', 1 - h, { w: 5 * (1 - h) + 0.5, sq: 0.5 }); G.flare(g, bx, by - 6, 32 * (1 - h), '#f0c8ff', 1 - h, 0.4 + k); if (!V.calmN) for (i = 0; i < 7; i++) { var z = -PI / 2 + (i - 3) * 0.42, r = 32 * out(h) * (0.5 + 0.6 * hs(i, k)), s = 4.6 * (1 - h); ob(g, bx + cos(z) * r, by - 5 + sin(z) * r + 30 * h * h, s + 1, s + 1, '#1a0828'); ob(g, bx + cos(z) * r, by - 5 + sin(z) * r + 30 * h * h, s, s, '#a82ae8'); ob(g, bx + cos(z) * r - s * 0.3, by - 5 + sin(z) * r + 30 * h * h - s * 0.3, s * 0.35, s * 0.35, '#f0c8ff'); } }); } });
kind('c4wd_window', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, S = F.scr(V), el = f * p.dur, up = V.calmN ? 1 : out(u01(el / 0.45)), a = Math.min(1, el / 0.15, (p.dur - el) / 0.9), s = p.big ? 0.82 : 0.68, cy = Math.max(S.y0 + 76 * s + 4, y - 70 * s - 30) + 40 * (1 - up), c = F.bake('wd_win', 176, 176, 3, function (q) { var i, r, n = 12; q.translate(88, 88); q.fillStyle = '#0c0618'; q.beginPath(); q.arc(0, 0, 85, 0, PI2); q.fill(); q.fillStyle = F.lg(q, -60, -60, 60, 60, [0, '#8a86a0', 0.5, '#4a465e', 1, '#242034']); q.beginPath(); q.arc(0, 0, 81, 0, PI2); q.fill(); q.fillStyle = '#0c0618'; q.beginPath(); q.arc(0, 0, 73, 0, PI2); q.fill(); for (r = 0; r < 4; r++) for (i = 0; i < n; i++) { var z0 = i * PI2 / n - PI / 2, z1 = z0 + PI2 / n, r0 = 18 * r + 1, r1 = 18 * (r + 1), L = i >= n / 2, hue = ['#e84a6a', '#ff9a3a', '#ffe05a', '#5ad86a', '#4ab0ff', '#a86aff'][i % 6], gr = ['#e8e8f4', '#b4b4c8', '#8a8aa2', '#c8c8da', '#9a9ab2', '#d8d8e8'][(i + r) % 6]; q.beginPath(); q.moveTo(cos(z0) * r0, sin(z0) * r0); q.lineTo(cos(z0) * r1, sin(z0) * r1); q.quadraticCurveTo(cos((z0 + z1) / 2) * r1 * 0.86, sin((z0 + z1) / 2) * r1 * 0.86, cos(z1) * r1, sin(z1) * r1); q.lineTo(cos(z1) * r0, sin(z1) * r0); q.quadraticCurveTo(cos((z0 + z1) / 2) * r0 * 0.86, sin((z0 + z1) / 2) * r0 * 0.86, cos(z0) * r0, sin(z0) * r0); q.closePath(); q.fillStyle = L ? gr : hue; q.globalAlpha = 0.72 + 0.28 * hs(i * 4 + r, 3); q.fill(); q.globalAlpha = 1; q.strokeStyle = '#0c0618'; q.lineWidth = 3; q.stroke(); } q.strokeStyle = '#e8e0ff'; q.lineWidth = 0.9; for (i = 0; i < n; i++) { z0 = i * PI2 / n - PI / 2; q.beginPath(); q.moveTo(0, 0); q.lineTo(cos(z0) * 73, sin(z0) * 73); q.stroke(); } for (r = 1; r < 4; r++) { q.beginPath(); for (i = 0; i <= n; i++) { z0 = i * PI2 / n - PI / 2; z1 = z0 - PI / n; if (i) q.quadraticCurveTo(cos(z1) * r * 18 * 0.86, sin(z1) * r * 18 * 0.86, cos(z0) * r * 18, sin(z0) * r * 18); else q.moveTo(cos(z0) * r * 18, sin(z0) * r * 18); } q.stroke(); } ob(q, 0, 0, 5, 6, '#0c0618'); q.strokeStyle = '#0c0618'; q.lineWidth = 1.6; for (i = 0; i < 8; i++) { z0 = i * PI / 4 + 0.3; q.beginPath(); q.moveTo(0, 0); q.quadraticCurveTo(cos(z0) * 11, sin(z0) * 11 - 4, cos(z0) * 15, sin(z0) * 13); q.stroke(); } q.strokeStyle = 'rgba(255,255,255,.55)'; q.lineWidth = 2; q.beginPath(); q.arc(0, 0, 79, 3.5, 4.9); q.stroke(); }); if (!(a > 0)) return; g.save(); g.globalAlpha *= a; g.fillStyle = F.lg(g, 0, S.y0 - 20, 0, y + 80, [0, 'rgba(10,6,26,.95)', 0.6, 'rgba(26,16,54,.6)', 1, 'rgba(20,10,40,0)']); g.fillRect(S.x0, S.y0 - 20, S.x1 - S.x0, y + 100 - S.y0); g.restore(); var fl = V.calmN ? 0 : Math.max(0, 1 - Math.abs(((time * 0.7) % 1) - 0.08) / 0.05); G.glow(g, x, cy, 130 * s, fl > 0.2 ? '#ffffff' : '#9a5aff', (0.65 + 0.35 * fl) * a); F.put(g, c, x, cy, s, s, 0, a); g.save(); g.globalCompositeOperation = 'lighter'; ['#e84a6a', '#ffb03a', '#5ad86a', '#4ab0ff', '#c8c8dc', '#9a9ab4'].forEach(function (C, i) { var x0 = x + (2.5 - i) * 21 * s, x1 = x + (2.5 - i) * 40 * s; g.globalAlpha = a * 0.26; g.fillStyle = C; F.path(g, [[x0 - 10 * s, cy + 50 * s], [x0 + 10 * s, cy + 50 * s], [x1 + 19 * s, y + 44], [x1 - 19 * s, y + 44]]); g.fill(); }); g.restore(); } });
kind('c4wd_rain', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { if (V.calmN) return; var S = K.F4.scr(V), a = K.G.env(f, 0.1, 0.25), W = S.x1 - S.x0, H = (S.y1 - S.y0) * 0.86, n = p.lean ? 14 : 62, i; g.save(); g.lineCap = 'round'; for (i = 0; i < n; i++) { var dp = 0.5 + 0.8 * hs(i, 3), q = (time * (1.1 + 0.6 * dp) + hs(i, 5)) % 1, px = S.x0 + ((hs(i, 7) * 1.2 - 0.12 * q + 1) % 1) * W, py = S.y0 - 20 + q * H; g.globalAlpha = a * (0.3 + 0.4 * dp); g.strokeStyle = i % 4 ? '#b8b0dc' : '#1a1030'; g.lineWidth = 1 + 0.6 * dp; g.beginPath(); g.moveTo(px, py); g.lineTo(px - 3.4 * dp, py + 17 * dp); g.stroke(); } for (i = 0; i < (p.lean ? 3 : 10); i++) { q = (time * 1.7 + hs(i, 9)) % 1; px = S.x0 + hs(i + Math.floor(time * 1.7 + hs(i, 9)) * 3, 11) * W; py = y - 24 + 90 * hs(i, 13); g.globalAlpha = a * (1 - q); g.strokeStyle = '#d8d0f4'; g.lineWidth = 1; g.beginPath(); g.ellipse(px, py, 1 + 7 * q, 0.5 + 3 * q, 0, 0, PI2); g.stroke(); } g.restore(); if (p.big) for (i = 0; i < 9; i++) { q = (time * 0.2 + hs(i, 15)) % 1; g.save(); g.translate(x + (hs(i, 17) - 0.5) * 190 + 12 * sin(time * 1.6 + i), y - 96 + 116 * q); g.rotate(0.9 * sin(time * 1.5 + i)); g.globalAlpha *= a * sin(PI * q); g.fillStyle = '#b06aff'; g.beginPath(); g.ellipse(0, 0, 9, 2.9, 0, 0, PI2); g.fill(); g.fillStyle = '#120a24'; g.beginPath(); g.ellipse(0, 0, 8, 2, 0, 0, PI2); g.fill(); g.restore(); } } });
[false, true].forEach(function (big) {
  K.reg('wednesday', big, { motion: big ? '굵은 실로 꿰매고 까마귀를 앉히기' : '큰 바늘로 적을 차례로 꿰매기',
    cast: function (c) {
      var B = start(c, '#b06aff', 'back'), e = B[B.length - 1]; c.sfx('magic').sfx('thunder'); c.wdDir = face(c); K.G.buzz(c, 12);
      c.wdAll = [c.fx('c4wd_window', { x: c.ux, y: c.uy, big: big, dur: e + (big ? 4.4 : 4) }), c.fx('c4wd_rain', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: e + (big ? 4.4 : 4) })];
      c.wd = c.fx('wd_needle', { x: c.ux, y: c.uy, dir: c.wdDir, big: big, dur: B[0] });
    },
    cancel: function (c) { if (c.wd) c.wd.t = c.wd.dur; (c.wdAll || []).forEach(function (o) { if (o) o.dur = 0; }); },
    beat: function (c, i, L) {
      if (c.wd) c.wd.t = c.wd.dur;
      var pts = [];
      c.hits(function (tx, ty, j, u) { pts.push({ lx: tx, ly: ty, tid: u && u.id }); }, 6);
      if (!pts.length) return;
      var gap = c.S.beats[1] - c.S.beats[0];
      c.wd = c.fx('wd_thread', { x: c.ux, y: c.uy, dir: c.wdDir, pts: pts, poison: L, span: gap * 0.56, dur: L ? 1.3 : gap + 0.1 });
      c.fx('c4wd_hit', { x: c.ux, y: c.uy, pts: pts, d: L ? 0.05 : 0, dur: L ? 1 : 0.55 });
      if (L && !c.calm) pts.forEach(function (pt) { var w = pt.tid != null && c.V.vu[pt.tid]; if (w && !w.skp) { c.V.skPoses.push(w); w.skp = { k: 'rise', t: 0, dur: 0.32, amp: 7, dx: 0, dy: 0, ox: 0, oy: 0 }; } });      // 당겨진 몸이 움찔 들린다 (그림만)
      c.shake(L ? 0.42 : 0.2).stop(L ? 0.08 : 0.03).light(c.cx, c.cy, 46, '#b06aff', 0.7, L ? 0.7 : 0.3); K.G.buzz(c, L ? [70, 40, 130] : 24); if (L) c.boom('quakeHit').flash('#d8a8ff', 0.05);
      c.sfx(L ? 'poison' : 'slash');
      if (L && big) {
        // 양쪽에서 안으로 쪼아야 붙어 선 적 사이에서 두 날개가 겹치지 않는다.
        var mid = pts.reduce(function (sum, pt) { return sum + pt.lx; }, 0) / pts.length;
        pts.forEach(function (pt) { pt.side = pt.lx <= mid ? 1 : -1; });
        c.fx('wd_crows', { x: c.ux, y: c.uy, pts: pts, dur: 1.3 });
      }
    } });
});

// ───────── 알라딘 · 금은보화가 쏟아지는 소원 ─────────
//   무늬 짙은 커다란 양탄자가 금가루를 날리며 줄 위를 쏜살같이 가른다 (c4al_carpet) → 램프에서 푸른 연기가 솟아 커다란 손이 되고 손가락을 딱 튕긴다 (c4al_lamp, 각성은 두 번)
//   → 튕길 때마다 하늘에서 금화와 보석이 쏟아져 줄을 따라 산더미처럼 쌓이고 오래 반짝인다 (c4al_gold, 이 영웅만의 여운)
function alRug() { return K.F4.bake('al_rug', 130, 54, 4, function (q) { var F = K.F4, i, P = [[6, 10], [36, 5], [70, 11], [104, 6], [125, 12], [122, 42], [100, 37], [68, 43], [34, 37], [3, 42]]; for (i = 0; i < 9; i++) { q.strokeStyle = i % 2 ? '#ffd24a' : '#b8780c'; q.lineWidth = 2; q.beginPath(); q.moveTo(5, 11 + i * 3.8); q.lineTo(-3, 12 + i * 3.9); q.moveTo(124, 13 + i * 3.4); q.lineTo(131, 14 + i * 3.5); q.stroke(); } F.curve(q, P); q.lineJoin = 'round'; q.lineWidth = 4; q.strokeStyle = '#24062a'; q.stroke(); q.fillStyle = F.lg(q, 0, 0, 130, 0, [0, '#7a1478', 0.25, '#b82a9a', 0.5, '#6a1070', 0.75, '#c8349c', 1, '#7a1478']); q.fill(); q.save(); q.clip(); function pt(u, v) { var ty = [10, 5, 11, 6, 12], by = [42, 37, 43, 37, 42], s = u * 4, j = Math.min(3, Math.floor(s)), t = s - j; return [5 + u * 119, (ty[j] + (ty[j + 1] - ty[j]) * t) * (1 - v) + (by[j] + (by[j + 1] - by[j]) * t) * v]; } [0.1, 0.9].forEach(function (v) { q.strokeStyle = '#ffd24a'; q.lineWidth = 3; q.beginPath(); for (i = 0; i <= 20; i++) { var b = pt(i / 20, v); q.lineTo(b[0], b[1]); } q.stroke(); q.strokeStyle = '#3ad0e8'; q.lineWidth = 1.2; q.stroke(); }); for (i = 0; i < 9; i++) { var b = pt(0.08 + i * 0.105, 0.5), s = i === 4 ? 11 : 6.4; F.path(q, [[b[0] - s, b[1]], [b[0], b[1] - s * 0.9], [b[0] + s, b[1]], [b[0], b[1] + s * 0.9]]); q.fillStyle = i % 2 ? '#ffd24a' : '#2ab8d8'; q.fill(); q.lineWidth = 1.2; q.strokeStyle = '#24062a'; q.stroke(); ob(q, b[0], b[1], s * 0.36, s * 0.32, i % 2 ? '#b8204a' : '#fff6c8'); } q.restore(); [[4, 10], [4, 42], [125, 12], [122, 42]].forEach(function (b) { ob(q, b[0], b[1], 4.4, 4.4, '#24062a'); ob(q, b[0], b[1], 3, 3, '#ffd24a'); }); }); }
kind('c4al_carpet', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), LL = p.len * 16, T = p.hit, q = V.calmN ? 0.6 : Math.pow(u01((el - T + 0.12) / 0.34), 0.8), pre = u01(el / Math.max(0.05, T - 0.12)), a = Math.min(1, el / 0.08) * (1 - u01((el - p.dur + 0.25) / 0.25)), d = -16 * pre * (1 - q) + (LL + 60) * q, px = x + ca * d, py = y + 2 + sa * d - 8 * sin(PI * q), i, s = p.big ? 1.1 : 0.94; if (!(a > 0)) return; G.soft(g, px, y + 10 + sa * d, 42, '#0c0418', 0.6 * a, 0.35); if (q > 0 && q < 1) { G.streak(g, px - ca * 170, py - sa * 170, px, py, 34, '#ff5ac8', 0.5 * a); G.streak(g, px - ca * 150, py - sa * 150, px, py, 17, '#ffd24a', 0.85 * a); } g.save(); g.translate(px, py); g.rotate((Math.abs(ca) > 0.4 ? p.a * (ca > 0 ? 1 : 1) : p.a) + (V.calmN ? 0 : 0.08 * sin(el * 13))); g.scale(s, (ca < -0.4 ? -1 : 1) * s * (0.9 + 0.14 * sin(el * 17))); F.put(g, alRug(), 0, 0, 1, 1, 0, a); g.restore(); if (!V.calmN) for (i = 0; i < (p.lean ? 8 : 34); i++) { var u = hs(i, 3) * q, e = el - T, yy = 26 * e * e * (0.4 + hs(i, 7)); if (q <= 0) break; G.glow(g, x + ca * (LL + 60) * u - sa * (hs(i, 5) - 0.5) * 30, y - 2 + sa * (LL + 60) * u + ca * (hs(i, 5) - 0.5) * 26 + yy, 4.4 + 3 * hs(i, 9), '#ffd86a', a * u01(1 - e / 0.9)); } } });
kind('c4al_hit', { L: 1, ink: true, draw: function (g, p, f, time, V) { var G = K.G, el = f * p.dur, i; (p.pts || []).forEach(function (b, k) { var h = u01((el - 0.03 * k) / 0.5); if (h >= 1) return; G.flare(g, b[0], b[1] - 7, 34 * (1 - h), '#fff0b0', 1 - h, 0.4 + k); G.ring(g, b[0], b[1] + 5, 5 + 26 * out(h), '#ff8ad8', 1 - h, { w: 3.6 * (1 - h) + 0.5, sq: 0.5 }); if (!V.calmN) G.sparks(g, b[0], b[1] - 6, h, k + 2, '#ffe89a', { n: 9, r: 34, up: 0.8 }); }); } });
function alHand(k) {      // 푸른 연기 손. k 0 손가락을 모은 손 · 1 튕긴 손
  return K.F4.bake('al_hand' + k, 96, 120, 3, function (q) { var F = K.F4; q.lineJoin = q.lineCap = 'round'; function fg(P, w) { [['#08285a', w + 4.6], ['#3aa0f4', w], ['#a8e4ff', w * 0.4]].forEach(function (C, j) { q.strokeStyle = C[0]; q.lineWidth = C[1]; F.curve(q, j === 2 ? P.map(function (b) { return [b[0] - 2, b[1] - 1.5]; }) : P, true); q.stroke(); }); } F.curve(q, [[30, 118], [36, 104], [30, 92], [66, 92], [62, 104], [68, 118]]); q.lineWidth = 4.6; q.strokeStyle = '#08285a'; q.stroke(); q.fillStyle = '#2a80d8'; q.fill(); if (k) { fg([[36, 62], [30, 44], [28, 26], [30, 12]], 12); fg([[48, 58], [47, 40], [48, 22], [50, 8]], 12.6); fg([[60, 60], [66, 46], [64, 58], [56, 70]], 12); fg([[68, 66], [76, 58], [74, 68], [64, 78]], 11); } else { fg([[36, 62], [32, 46], [34, 32], [42, 24]], 12); fg([[48, 58], [50, 40], [46, 28], [36, 24]], 12.6); fg([[60, 60], [68, 46], [66, 58], [58, 70]], 12); fg([[68, 66], [77, 58], [75, 68], [66, 78]], 11); } F.curve(q, [[28, 60], [48, 53], [70, 60], [76, 76], [66, 94], [48, 97], [30, 94], [22, 78]]); q.lineWidth = 4.6; q.strokeStyle = '#08285a'; q.stroke(); q.fillStyle = F.rg(q, 40, 66, 4, 42, [0, '#c8f0ff', 0.4, '#4ab0f8', 1, '#1a68c8']); q.fill(); if (k) fg([[28, 76], [14, 68], [6, 58], [4, 48]], 13); else fg([[28, 76], [18, 62], [22, 46], [32, 34]], 13); q.fillStyle = '#5a3a04'; q.fillRect(27, 97, 44, 12); q.fillStyle = F.lg(q, 0, 98, 0, 108, [0, '#fff2b0', 0.5, '#ffc83a', 1, '#a86a08']); q.fillRect(28.4, 98.4, 41, 9.2); q.fillStyle = '#e8284a'; q.beginPath(); q.arc(48, 103, 3.4, 0, PI2); q.fill(); }); }
kind('c4al_lamp', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, a = Math.min(1, el / 0.12, (p.dur - el) / 0.4), i, up = V.calmN ? 1 : out(u01((el - 0.08) / 0.35)), sn = 0, last = -9, t = V.calmN ? 0 : time, lx = x, ly = y + 8, hx = x + p.s * 10, S = F.scr(V), hy = Math.max(S.y0 + 50, y - 92 * up), c = F.bake('al_lamp', 74, 44, 4, function (q) { q.lineJoin = 'round'; F.curve(q, [[4, 14], [14, 15], [24, 21], [34, 16], [50, 15], [60, 20], [58, 30], [48, 36], [32, 37], [20, 31], [10, 22]]); q.lineWidth = 3.6; q.strokeStyle = '#4a2c02'; q.stroke(); q.fillStyle = F.lg(q, 0, 12, 0, 38, [0, '#fff6c0', 0.4, '#ffc83a', 1, '#a86a08']); q.fill(); q.beginPath(); q.ellipse(63, 24, 7, 6, 0, 0, PI2); q.lineWidth = 6; q.stroke(); q.lineWidth = 3; q.strokeStyle = '#ffc83a'; q.stroke(); q.strokeStyle = '#4a2c02'; q.lineWidth = 3; F.curve(q, [[34, 16], [37, 8], [42, 6], [47, 8], [50, 16]]); q.stroke(); q.fillStyle = '#ffd86a'; q.fill(); ob(q, 42, 4, 3, 3, '#4a2c02'); ob(q, 42, 4, 1.8, 1.8, '#e8284a'); F.path(q, [[32, 36], [50, 36], [54, 43], [28, 43]]); q.stroke(); q.fillStyle = '#d8982a'; q.fill(); q.fillStyle = 'rgba(255,255,255,.85)'; q.beginPath(); q.ellipse(36, 21, 8, 2, -0.1, 0, PI2); q.fill(); }); p.at.forEach(function (T) { if (el >= T) last = T; }); sn = el - last; if (!(a > 0)) return; G.soft(g, lx, ly + 7, 26, '#0c0418', 0.6 * a, 0.4); G.glow(g, hx, hy, 72, '#3ab0ff', 0.75 * a * up); for (i = 0; i < 9; i++) { var u = i / 8, w = 6 + 19 * u * u, wx = lx - p.s * 22 * (1 - u) + (hx - lx) * u + 9 * sin(t * 3.4 + u * 6) * sin(PI * u), wy = ly - 9 + (hy + 44 - ly) * u; if (u > up) break; g.save(); g.globalAlpha *= a * 0.9; ob(g, wx, wy, w + 1.8, w * 0.8 + 1.8, '#0c3a7a'); g.restore(); } for (i = 0; i < 9; i++) { u = i / 8; w = 6 + 19 * u * u; wx = lx - p.s * 22 * (1 - u) + (hx - lx) * u + 9 * sin(t * 3.4 + u * 6) * sin(PI * u); wy = ly - 9 + (hy + 44 - ly) * u; if (u > up) break; g.save(); g.globalAlpha *= a; ob(g, wx, wy, w, w * 0.8, '#2a88e0'); ob(g, wx - w * 0.25, wy - w * 0.2, w * 0.56, w * 0.44, '#8ad4ff'); g.restore(); } F.put(g, c, lx, ly - 4, p.s * 0.72, 0.72, V.calmN ? 0 : 0.06 * sin(el * 24) * (1 - u01(el / 0.5)), a); var op = sn >= 0 && sn < 0.3; F.put(g, alHand(op ? 1 : 0), hx, hy, p.s * (0.5 + 0.5 * up) * (op ? 1.08 : 1) * (p.big ? 0.98 : 0.84), (0.5 + 0.5 * up) * (op ? 1.08 : 1) * (p.big ? 0.98 : 0.84), 0.05 * sin(t * 2.2), a * up); if (sn >= 0 && sn < 0.5) { i = sn / 0.5; var fx = hx - p.s * 14, fy = hy - 30; G.flare(g, fx, fy, 62 * (1 - i), '#ffffff', 1 - i, 0.2); G.ring(g, fx, fy, 8 + 54 * out(i), '#ffe27a', 1 - i, { w: 6 * (1 - i) + 0.5, sq: 1 }); if (!V.calmN) G.sparks(g, fx, fy, i, 5, '#ffe89a', { n: 14, r: 54, up: 0.2 }); } } });
function alCoin(k) { return K.F4.bake('al_coin' + k, 18, 18, 4, function (q) { var F = K.F4, i; if (k < 2) { ob(q, 9, 9, k ? 7.6 : 4.4, 7.6, '#5a3604'); q.fillStyle = F.lg(q, 2, 2, 16, 16, [0, '#fff8c8', 0.45, '#ffc83a', 1, '#b87408']); q.beginPath(); q.ellipse(9, 9, k ? 6.2 : 3.2, 6.2, 0, 0, PI2); q.fill(); q.strokeStyle = '#a86a08'; q.lineWidth = 1; q.beginPath(); q.ellipse(9, 9, k ? 4 : 1.8, 4, 0, 0, PI2); q.stroke(); } else { var C = [['#ff9ab0', '#e8204a', '#7a0820'], ['#a8f0ff', '#2aa8e8', '#0c4a8a'], ['#b0ffc8', '#2ac86a', '#0a5a2a']][k - 2], P = [[5, 4], [13, 4], [17, 9], [9, 17], [1, 9]]; F.path(q, P); q.lineJoin = 'round'; q.lineWidth = 2.4; q.strokeStyle = C[2]; q.stroke(); q.fillStyle = C[1]; q.fill(); F.path(q, [[5, 4], [13, 4], [11, 9], [7, 9]]); q.fillStyle = '#ffffff'; q.fill(); F.path(q, [[1, 9], [5, 4], [7, 9], [9, 17]]); q.fillStyle = C[0]; q.fill(); } }); }
kind('c4al_gold', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 쏟아져 쌓이는 금화와 보석 (pile: 바닥의 더미, 아니면 떨어지는 것)
  var G = K.G, F = K.F4, el = f * p.dur, ca = cos(p.a), sa = sin(p.a), LL = p.len * 16, i, t = V.calmN ? 0 : time, a = 1 - u01((el - p.dur + 0.8) / 0.8), n; if (p.pile) { n = p.big ? 7 : 5; var c = F.bake('al_pile', 72, 40, 3, function (q) { var j, L = []; q.fillStyle = '#5a3604'; F.curve(q, [[2, 38], [12, 26], [26, 14], [37, 9], [48, 15], [60, 27], [70, 38]]); q.fill(); for (j = 0; j < 76; j++) { var u = hs(j, 3) * 2 - 1, h = (1 - Math.abs(u)) * hs(j, 5); L.push([36 + u * 31, 36 - h * 27, j]); } L.sort(function (b, d) { return b[1] - d[1]; }); L.forEach(function (b) { var s = 0.5; q.save(); q.translate(b[0], b[1]); q.rotate(hs(b[2], 7) * 6); q.scale(s, s * (b[2] % 9 ? 0.72 : 1)); q.drawImage(alCoin(b[2] % 9 === 0 ? 2 + b[2] % 3 : 1), -9, -9, 18, 18); q.restore(); }); q.fillStyle = '#ffffff'; for (j = 0; j < 9; j++) { q.globalAlpha = 0.9; q.fillRect(14 + 44 * hs(j, 9), 16 + 16 * hs(j, 11), 1.6, 1.6); } }); for (i = 0; i < n; i++) { var u = (i + 0.6) / n, gr = V.calmN ? 1 : G.back(u01((el - 0.16 - 0.05 * i) / 0.45)), s = (0.62 + 0.34 * hs(i, 3)) * (p.big ? 1 : 0.84) * (1 + 0.28 * (p.add && el > p.add ? out(u01((el - p.add - 0.16) / 0.4)) : 0)), px = x + ca * (LL * u + 6) - sa * (i % 2 ? 9 : -9), py = y + 3 + sa * (LL * u + 6) + ca * (i % 2 ? 7 : -9); if (!(gr > 0)) continue; G.glow(g, px, py, 40 * s, '#ffc83a', 0.7 * a * gr, 0.6); F.put(g, c, px, py - 12 * s * gr, s, s * gr, 0, a); G.flare(g, px + (hs(i, 5) - 0.5) * 34, py - 20 * s * hs(i, 7) - 4, 14, '#ffffff', a * u01(sin(t * 4 + i * 2.1) * 1.7 - 0.6), 0); } return; }
  if (V.calmN) return; n = p.lean ? 12 : p.big ? 58 : 44; for (i = 0; i < n; i++) { var d = el - 0.5 * hs(i, 3), q = u01(d / 0.34), b = u01((d - 0.34) / 0.3); if (d <= 0 || b >= 1) continue; u = hs(i, 5); px = x + ca * (LL * u + 6) - sa * (hs(i, 7) - 0.5) * 30; py = y + 5 + sa * (LL * u + 6) + ca * (hs(i, 7) - 0.5) * 24; var yy = py - 170 * (1 - q * q) - 24 * sin(PI * b) * (b > 0 ? 1 : 0); if (q < 1) G.streak(g, px, yy - 34, px, yy, 4, '#ffd86a', 0.6); F.put(g, alCoin(i % 6 === 0 ? 2 + i % 3 : Math.floor(time * 14 + i) % 2), px + 12 * b * (hs(i, 9) - 0.5), yy, 0.72, 0.72, time * 6 + i, 1 - b * b); } } });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('aladdin', big)];
  K.reg('aladdin', big, { motion: big ? '양탄자로 가르고 램프의 손이 두 번 튕기기' : '양탄자로 가르고 램프의 손이 튕기기',
    cast: function (c) { var B = start(c, '#4ab8ff', 'back'), s = c.dx < -0.01 ? -1 : 1; c.sfx('wind'); c.alAll = [c.fx('c4al_carpet', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, lean: c.lite, hit: Math.max(0.13, B[0]), dur: B[0] + 1 })]; K.G.buzz(c, 12);
      var t0 = B[0] + 0.35, A = big ? [0.55, 1.25] : [0.6]; c.at(t0, function (c2) { if (c.alOff) return; c.alAll.push(c2.fx('c4al_lamp', { x: c.ux + (Math.abs(c.dy) > Math.abs(c.dx) ? 2.6 : 0), y: c.uy, L: 0, s: s, at: A, big: big, dur: big ? 2.3 : 1.7 })); c2.sfx('magic'); });
      A.forEach(function (T, i) { c.at(t0 + T, function (c2) { if (c.alOff) return; if (!i) c.alAll.push(c2.fx('c4al_gold', { x: c.ux, y: c.uy, a: c.ang, len: S.len, pile: 1, L: 0, big: big, add: big ? A[1] - A[0] : 0, dur: big ? 4.6 : 3.9 })); c.alAll.push(c2.fx('c4al_gold', { x: c.ux, y: c.uy, a: c.ang, len: S.len, big: big, lean: c.lite, dur: 1.2 })); c2.sfx('star').boom('quakeHit').flash('#fff0b0', 0.05).shake(0.28).light(c.cx, c.cy, 50, '#ffd24a', 0.8, 0.8); K.G.buzz(c, [40, 30, 70]); }); }); },
    beat: function (c) { c.fx('c4al_hit', { x: c.cx, y: c.cy, pts: w4pts(c, 6), dur: 0.7 }); c.sfx('star').boom('slam').shake(0.42).stop(0.07).flash('#ffc8f0', 0.04); K.G.buzz(c, [60, 30, 90]); },
    cancel: function (c) { c.alOff = true; (c.alAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

// ───────── 레골라스 · 빛의 활과 금빛 숲 ─────────
//   은빛 잎이 감긴 커다란 활이 나타나 시위가 끝까지 당겨지고 (c4lg_bow), 하늘로 쏜 화살이 적마다 다발로 쏟아진다 (c4lg_rain). 각성은 둥근 방패가 불똥을 튀기며 땅을 가르고 미끄러진다 (c4lg_shield)
//   → 화살이 꽂힌 자리마다 은빛 줄기가 자라 금빛 잎의 나무가 되고, 잎이 천천히 흩날린다 (c4lg_wood, 이 영웅만의 여운)
function lgBow2() { return K.F4.bake('lg_bow2', 60, 150, 4, function (q) { var F = K.F4, i; q.lineCap = q.lineJoin = 'round'; [['#1a2a10', 9], ['#7a5a2a', 6], ['#e8c878', 2.4]].forEach(function (C) { q.strokeStyle = C[0]; q.lineWidth = C[1]; q.beginPath(); q.moveTo(8, 4); q.bezierCurveTo(22, 12, 20, 30, 34, 42); q.bezierCurveTo(50, 56, 46, 66, 42, 75); q.bezierCurveTo(46, 84, 50, 94, 34, 108); q.bezierCurveTo(20, 120, 22, 138, 8, 146); q.stroke(); }); q.fillStyle = '#1a2a10'; q.fillRect(35, 62, 13, 26); q.fillStyle = '#4a8a2a'; q.fillRect(37, 64, 9, 22); q.strokeStyle = '#a8e06a'; q.lineWidth = 1.4; for (i = 0; i < 5; i++) { q.beginPath(); q.moveTo(37, 67 + i * 4); q.lineTo(46, 65 + i * 4); q.stroke(); } [[16, 14, -0.6], [24, 30, 0.5], [40, 48, -0.3], [46, 60, 0.7], [46, 91, -0.7], [40, 103, 0.3], [24, 121, -0.5], [16, 137, 0.6]].forEach(function (b, k) { q.save(); q.translate(b[0], b[1]); q.rotate(b[2]); q.fillStyle = '#1a2a10'; q.beginPath(); q.moveTo(-1, 0); q.quadraticCurveTo(6, -8, 17, 0); q.quadraticCurveTo(6, 8, -1, 0); q.fill(); q.fillStyle = k % 2 ? '#a8e86a' : '#e8ffd8'; q.beginPath(); q.moveTo(1, 0); q.quadraticCurveTo(6, -5.6, 14.6, 0); q.quadraticCurveTo(6, 5.6, 1, 0); q.fill(); q.restore(); }); }); }
function lgArr() { return K.F4.bake('lg_arr', 60, 14, 4, function (q) { var F = K.F4; q.fillStyle = '#1a2a10'; q.fillRect(6, 5.4, 46, 3.2); q.fillStyle = '#e8d8a8'; q.fillRect(6, 6, 46, 2); F.path(q, [[48, 2], [59, 7], [48, 12], [51, 7]]); q.lineWidth = 2; q.strokeStyle = '#1a2a10'; q.stroke(); q.fillStyle = '#f4ffe8'; q.fill(); [[1, '#5aa83a'], [-1, '#a8e86a']].forEach(function (b) { F.path(q, [[4, 7], [1, 7 + b[0] * 5.6], [12, 7 + b[0] * 5.6], [17, 7]]); q.lineWidth = 1.4; q.stroke(); q.fillStyle = b[1]; q.fill(); }); }); }
kind('c4lg_bow', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { var G = K.G, F = K.F4, el = f * p.dur, B = p.at, i, s = p.s, a = Math.min(1, el / 0.08, (p.dur - el) / 0.3), nx = 0, last = -9; B.forEach(function (T) { if (el >= T) last = T; }); for (i = 0; i < B.length && el >= B[i]; i++); var T1 = i < B.length ? B[i] : null, T0 = i ? B[i - 1] : 0, pull = V.calmN ? 0.8 : T1 == null ? 0 : out(u01((el - T0 - (i ? 0.08 : 0)) / ((T1 - T0) * 0.72))), vib = el - last < 0.3 && !V.calmN ? sin(el * 110) * 4 * (1 - (el - last) / 0.3) : 0, an = -0.95, k; if (!(a > 0)) return; g.save(); g.translate(x + s * 15, y - 30); g.scale(s, 1); g.rotate(an); G.glow(g, 8, 0, 66, '#8aff5a', 0.55 * a * (0.5 + 0.5 * pull)); var sx = -27 - 30 * pull + vib; g.lineCap = 'round'; [['rgba(160,255,110,.5)', 5], ['#ffffff', 1.5]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.globalAlpha = a; g.beginPath(); g.moveTo(-20, -68); g.lineTo(sx, 0); g.lineTo(-20, 68); g.stroke(); }); F.put(g, lgBow2(), 2, 0, 0.96, 0.96, 0, a); if (pull > 0.05) for (k = -1; k <= 1; k++) { g.save(); g.translate(sx, 0); g.rotate(k * 0.13); F.put(g, lgArr(), 36, 0, 1.1, 1.1, 0, a); G.flare(g, 68, 0, 17 * pull, '#e8ffc8', a, 0); g.restore(); } g.restore(); if (el - last >= 0 && el - last < 0.3) for (k = -2; k <= 2; k++) { var q = (el - last) / 0.3, z = an + k * 0.12, d0 = 40 + 210 * q; G.streak(g, x + s * (15 + cos(z) * (d0 - 70)), y - 30 + sin(z) * (d0 - 70), x + s * (15 + cos(z) * d0), y - 30 + sin(z) * d0, 6, '#c8ff8a', 1 - q); } } });
kind('c4lg_rain', { L: 1, ink: true, draw: function (g, p, f, time, V) {      // 적마다 다발로 쏟아지는 화살
  var G = K.G, F = K.F4, el = f * p.dur, n = V.calmN || V.lite ? 2 : p.fin ? 4 : 3, s = p.s, an = PI / 2 - s * 0.26, i; p.pts.forEach(function (b, k) { var h = u01((el - p.lead - 0.02 * k) / 0.5); for (i = 0; i < n; i++) { var T = p.lead - 0.03 * i + 0.02 * k + (i ? 0.05 * i : 0), ox = (hs(i, k + 2) - 0.5) * 34, oy = (hs(i, k + 5) - 0.5) * 16, q = V.calmN ? 1 : u01(1 - (T - el) / 0.16), tx = b[0] + ox * (i ? 1 : 0), ty = b[1] + 3 + oy * (i ? 1 : 0), a = 1 - u01((el - p.dur + 0.3) / 0.3); if (q <= 0) continue; var D = 190 * (1 - q), px = tx - cos(an) * (D + 20), py = ty - sin(an) * (D + 20); if (q < 1) { G.streak(g, px - cos(an) * 90, py - sin(an) * 90, px, py, 3.4, i % 2 ? '#e8ffc8' : '#9aff5a', 0.9); } else G.soft(g, tx, ty + 1, 6, '#0a1406', 0.5 * a, 0.5); g.save(); if (q >= 1) { g.beginPath(); g.rect(tx - 60, ty - 90, 120, 91); g.clip(); } F.put(g, lgArr(), px + cos(an) * (q >= 1 ? 7 : 0), py + sin(an) * (q >= 1 ? 7 : 0), 0.72, 0.72, an + (q >= 1 && !V.calmN ? 0.12 * sin((el - T) * 70) * Math.max(0, 1 - (el - T) / 0.25) : 0), a); g.restore(); } if (h > 0 && h < 1) { G.ring(g, b[0], b[1] + 5, 6 + 28 * out(h), '#a8ff6a', 1 - h, { w: 4 * (1 - h) + 0.5, sq: 0.5 }); G.flare(g, b[0], b[1] - 5, (p.fin ? 32 : 22) * (1 - h), '#f4ffe0', 1 - h, 0.4); if (!V.calmN) for (i = 0; i < (V.lite ? 2 : 6); i++) { var z = i * 1.05 + k, r = 30 * out(h); lgLeaf(g, b[0] + cos(z) * r, b[1] - 4 + sin(z) * r * 0.6 - 14 * h * (1 - h) * 4, 4.4, h * 7 + i, i % 2 ? '#7ad84a' : '#e8ffb0', 1 - h * h); } } }); } });
function lgLeaf(g, x, y, s, rot, c, a) { if (!(a > 0)) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= a; g.fillStyle = 'rgba(40,40,8,.8)'; g.beginPath(); g.moveTo(-s * 1.2, 0); g.quadraticCurveTo(0, -s * 0.95, s * 1.3, 0); g.quadraticCurveTo(0, s * 0.95, -s * 1.2, 0); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(0, -s * 0.72, s * 1.05, 0); g.quadraticCurveTo(0, s * 0.72, -s, 0); g.fill(); g.restore(); }
kind('c4lg_shield', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {      // 땅을 가르며 미끄러지는 둥근 방패
  var G = K.G, F = K.F4, el = f * p.dur, q = V.calmN ? 0.7 : G.io(u01(el / (p.dur - 0.25))), s = p.s, px = x + s * (-96 + 236 * q), py = y + 24 + 15 * sin(PI * q), a = Math.min(1, el / 0.06, (p.dur - el) / 0.2), i, c = F.bake('lg_shield', 72, 40, 4, function (q2) { [[34, 18, '#1c1408'], [32, 16.4, '#c8a24a'], [27.6, 13.8, '#3a2a12'], [26.4, 13, '#5a8a3a'], [13, 6.4, '#1c1408'], [11.6, 5.6, '#e8c868']].forEach(function (C) { q2.fillStyle = C[2]; q2.beginPath(); q2.ellipse(36, 20, C[0], C[1], 0, 0, PI2); q2.fill(); }); q2.strokeStyle = '#e8ffc0'; q2.lineWidth = 2; for (var j = 0; j < 8; j++) { var z = j * PI / 4; q2.beginPath(); q2.moveTo(36 + cos(z) * 13, 20 + sin(z) * 6.4); q2.lineTo(36 + cos(z) * 25, 20 + sin(z) * 12.2); q2.stroke(); } q2.strokeStyle = '#fff6c8'; q2.lineWidth = 1.4; q2.beginPath(); q2.ellipse(36, 19.4, 31, 15.4, 0, PI * 1.05, PI * 1.75); q2.stroke(); }); for (i = 0; i < 12; i++) { var u = q - i * 0.045; if (u < 0) break; var bx = x + s * (-96 + 236 * u), by = y + 30 + 15 * sin(PI * u); G.soft(g, bx, by, 14, '#1a1206', 0.6 * a, 0.4); G.glow(g, bx, by, 15 - i * 0.7, '#ffd86a', a * (1 - i / 12) * 0.9, 0.5); } if (!V.calmN) for (i = 0; i < 3; i++) G.sparks(g, px - s * 24, py + 9, (el * 4 + i / 3) % 1, Math.floor(el * 4 + i / 3) + i, '#ffe8a0', { n: V.lite ? 4 : 9, r: 44, up: 0.9, len: 10 }); F.put(g, c, px, py, 0.94, 0.94, s * (-0.14 + 0.1 * sin(el * 20)), a); } });
function lgTree() { return K.F4.bake('lg_tree', 96, 140, 3, function (q) { var F = K.F4, i, C; q.lineCap = q.lineJoin = 'round'; [['#3a3c30', 0], ['#c8ccb8', -3], ['#ffffff', -8]].forEach(function (c, L) { q.strokeStyle = c[0]; [[[48, 138], [46, 100], [50, 66], [48, 34], 11], [[47, 92], [34, 78], [24, 62], [18, 50], 7], [[49, 82], [62, 70], [72, 56], [78, 44], 7], [[49, 62], [40, 50], [36, 36], [34, 24], 5.6], [[49, 56], [58, 44], [62, 32], [63, 20], 5.6]].forEach(function (b) { var w = b[4] + c[1]; if (w < 0.6) return; q.lineWidth = w; q.beginPath(); q.moveTo(b[0][0] - (L === 2 ? 1.4 : 0), b[0][1]); q.bezierCurveTo(b[1][0], b[1][1], b[2][0], b[2][1], b[3][0], b[3][1]); q.stroke(); }); }); var B = [[18, 46, 17], [78, 42, 17], [33, 24, 17], [63, 20, 17], [48, 30, 19], [30, 52, 14], [66, 50, 14], [48, 12, 13]]; B.forEach(function (b) { q.fillStyle = '#5a3a04'; q.beginPath(); q.arc(b[0], b[1], b[2] + 1.6, 0, PI2); q.fill(); }); B.forEach(function (b, k) { q.fillStyle = F.rg(q, b[0] - b[2] * 0.3, b[1] - b[2] * 0.4, 1, b[2] * 1.1, [0, '#fff8b8', 0.4, '#ffd23a', 0.8, '#e09a14', 1, '#b8700a']); q.beginPath(); q.arc(b[0], b[1], b[2], 0, PI2); q.fill(); }); for (i = 0; i < 90; i++) { C = B[i % 8]; var z = hs(i, 3) * PI2, d = C[2] * Math.sqrt(hs(i, 5)) * 1.06; q.save(); q.translate(C[0] + cos(z) * d, C[1] + sin(z) * d); q.rotate(hs(i, 7) * 6); q.fillStyle = ['#fff2a0', '#ffc82a', '#c8820c', '#ffe068'][i % 4]; q.beginPath(); q.moveTo(-4, 0); q.quadraticCurveTo(0, -3.2, 4.6, 0); q.quadraticCurveTo(0, 3.2, -4, 0); q.fill(); q.restore(); } }); }
kind('c4lg_wood', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {      // 화살 자리에서 자란 금빛 나무들
  var G = K.G, F = K.F4, el = f * p.dur, i, t = V.calmN ? 0 : time, P = p.pts.slice(0, 4).sort(function (b, c) { return b[1] - c[1]; }); P.forEach(function (b, i) { var d = el - 0.07 * i, gr = V.calmN ? 1 : G.back(u01(d / 0.5)), a = 1 - u01((el - p.dur + 0.9 - 0.06 * i) / 0.7), s = (p.big ? 0.66 : 0.56) * (0.86 + 0.28 * hs(i, 3)), bx = b[0] + [-30, 34, -6, 14][i], by = b[1] - 3; if (d <= 0 || !(a > 0)) return; G.soft(g, bx, by + 2, 30 * s, '#0a1406', 0.65 * a, 0.45); G.glow(g, bx, by - 84 * s * gr, 62 * s, '#ffd24a', 0.55 * a); g.save(); g.translate(bx, by + 2); g.rotate(0.03 * sin(t * 1.5 + i)); F.put(g, lgTree(), 0, -69 * s * gr, s * (0.3 + 0.7 * gr), s * gr, 0, a); g.restore(); }); } });
kind('c4lg_leaves', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) { if (V.calmN) return; var n = V.lite || V.fxK < 1 ? 8 : 30, i, a = K.G.env(f, 0.16, 0.3); for (i = 0; i < n; i++) { var b = p.pts[i % p.pts.length], q = (time * (0.17 + 0.1 * hs(i, 3)) + hs(i, 5)) % 1; lgLeaf(g, b[0] + (hs(i, 7) - 0.5) * 66 + 11 * sin(time * 1.6 + i) + p.s * 24 * q, b[1] - 74 + 84 * q, 3 + 1.8 * hs(i, 9), time * 1.7 + i, ['#ffe27a', '#ffc02a', '#fff6b8'][i % 3], a * sin(PI * q)); } } });
[false, true].forEach(function (big) {
  K.reg('legolas', big, { motion: big ? '방패를 타고 미끄러지며 하늘에서 화살 쏟기' : '큰 활로 쉬지 않고 화살 쏟기',
    cast: function (c) { var B = start(c, '#9ae86a', 'sink'), s = c.dx < -0.01 ? -1 : 1, P = []; c.sfx('charge'); c.lgS = s; c.lgAll = [c.fx('c4lg_bow', { x: c.ux, y: c.uy, s: s, at: B, dur: B[B.length - 1] + 0.5 })];
      if (big) c.lgAll.push(c.fx('c4lg_shield', { x: c.ux, y: c.uy, s: s, dur: B[B.length - 1] + 0.2 })); c.lgT = c.who ? (c.who(false, function (x, y) { P.push([x * 16 + 8, y * 16 + 8]); }, 6), P) : P;
      if (P.length) B.forEach(function (T, i) { var ld = Math.min(0.16, T * 0.8); c.at(T - ld, function (c2) { if (c.lgX) return; var Q = []; c.who(false, function (x, y) { Q.push([x * 16 + 8, y * 16 + 8]); }, 6); if (Q.length) c.lgAll.push(c2.fx('c4lg_rain', { x: c.cx, y: c.cy, pts: Q, lead: ld, fin: i === B.length - 1, s: s, dur: i === B.length - 1 ? 1.5 : 1 })); }); }); K.G.buzz(c, 12); },
    beat: function (c, i, L) { var P = w4pts(c, 6); if (L && P.length) { c.fx('c4lg_wood', { x: c.cx, y: c.cy, pts: P, big: big, d: 0.15, dur: big ? 2 : 4 }); c.fx('c4lg_leaves', { x: c.cx, y: c.cy, pts: P, s: c.lgS || 1, d: 0.5, dur: big ? 4.2 : 3.6 }); }
      c.sfx('arrow').shake(L ? 0.4 : 0.2).stop(L ? 0.07 : 0.03).light(c.cx, c.cy, 46, L ? '#ffd24a' : '#9aff5a', 0.7, L ? 0.8 : 0.25); K.G.buzz(c, L ? [60, 30, 110] : 24); if (L) { c.flash('#e8ffc8', 0.05).sfx('wind').boom('quakeHit'); } },
    cancel: function (c) { c.lgX = 1; (c.lgAll || []).forEach(function (o) { if (o) o.dur = 0; }); } });
});

})();
