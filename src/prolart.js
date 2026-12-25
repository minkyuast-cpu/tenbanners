// 서막의 큰 그림 (6.0 · prologue.js 가 튼다): 별 스무 개 · 빨간 눈 · 하늘 높이의 문 · 별을 하나씩 등진 열 사람 · 하늘에서 본 왕의 등 · 닫히는 문틈의 얼굴 · 날마다 온 열 사람 · 이천 년 · 오늘 밤.
//   그림마다 함수 하나다. g 는 CSS 화소 좌표(가로 W · 세로 H), T 는 그 장면이 시작한 뒤의 초. 같은 T 를 주면 언제나 같은 그림이 나온다 (멈춘 그림 · 건너뛰기 · 시험이 모두 이것에 기댄다).
//   장면 = { segs: [{ text, d 머무는 초, still 멈춘 그림의 때 }], draw(g, W, H, T, still), cues: [[T, 할 일]] }  →  DS.prolArt.scene(이름, opt)
//   별 스무 개 · 빨간 눈 · 한빛탑은 본편의 큰 그림(scene6.js)을 그대로 빌린다. 처음과 끝에 같은 별, 같은 눈, 같은 탑이 나와야 하기 때문이다.
//   글자는 그림에 넣지 않는다. 아무것도 말로 짚지 않는다: 위의 별 열과 아래의 별 열은 꼭짓점을 맞댄 모래시계 꼴이다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T0 = DS.artTools; if (!T0 || typeof document === 'undefined') return;
var PI2 = 6.2832, LINE = ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'arc', 'mag', 'sha'], LORD = 'warlord_mundong';
var WCOL = { inf: '#ffd257', cle: '#9fb0ff', arc: '#ff9a5a', cav: '#ff86c8', mag: '#9be37a', mon: '#c79bff', pike: '#ff7b6a', mar: '#6fd0ff', fly: '#f0cf8a', sha: '#fff3cf' };      // 가문이 등진 세계의 빛깔
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function sm(a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function mixN(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function cvs(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function rgb(h) { if (h.charAt(0) === 'r') { var m = /(\d+)\D+(\d+)\D+(\d+)/.exec(h); return [+m[1], +m[2], +m[3]]; } return T0.rgb(h); }
function ca(h, a) { var c = rgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, a).toFixed(3) + ')'; }
function mixC(a, b, k) { a = rgb(a); b = rgb(b); return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }
function sky(g, W, H, stops) { var q = g.createLinearGradient(0, 0, 0, H); stops.forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, 0, W, H); }
function glow(g, x, y, r, col, a) { if (a <= 0.004 || r <= 0) return; var q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, ca(col, a)); q.addColorStop(0.4, ca(col, a * 0.4)); q.addColorStop(1, ca(col, 0)); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
var C = {};      // 한 번 구운 그림 (창이 닫히면 DS.prolArt.free 로 버린다)
function once(k, fn) { return C[k] || (C[k] = fn()); }
// 크기에 맞춰 한 번 굽는 층 (두 배 화소까지)
function plate(k, W, H, fn) { return once(k + '|' + Math.round(W) + 'x' + Math.round(H), function () { var s = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), c = cvs(W * s, H * s), g = c.getContext('2d'); g.scale(s, s); fn(g); return c; }); }

// ───────── 사람: 싸움터의 그림을 크게 새로 굽는다 (작은 그림을 늘리지 않는다) ─────────
function outline(L, r) { var o = cvs(L.width, L.height), g = o.getContext('2d'), s = cvs(L.width, L.height), q = s.getContext('2d'), i, a; q.drawImage(L, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#0e0b16'; q.fillRect(0, 0, s.width, s.height); for (i = 0; i < 20; i++) { a = i / 20 * PI2; g.drawImage(s, Math.cos(a) * r, Math.sin(a) * r); } g.drawImage(L, 0, 0); return o; }
var PAD = 0.2;      // 날개와 창이 그림 칸 밖으로 잘리지 않게 두르는 여백
function fig(name, px, o) {
  o = o || {}; px = Math.round(px); return once('fig|' + name + '|' + px + '|' + (o.pose || '') + (o.step || 0) + (o.flip ? 'f' : ''), function () {
    if (o.flip) { var b = fig(name, px, { pose: o.pose, step: o.step }), f = cvs(b.width, b.height), fg = f.getContext('2d'); fg.translate(f.width, 0); fg.scale(-1, 1); fg.drawImage(b, 0, 0); return f; }
    var sp = null, hs = name.indexOf('#'), X = px / 16, L0 = T0.layer, L = null;
    try { sp = DS.ART === 'new' && DS.artSpecOf(hs > 0 ? name.slice(0, hs) : name, null, hs > 0 ? name.slice(hs + 1) : ''); } catch (x) {}
    if (sp && DS.artPaint) { T0.layer = function (lw) { var c = cvs(lw * X * (1 + PAD * 2), lw * X * (1 + PAD * 2)), q = c.getContext('2d'); q.translate(lw * X * PAD, lw * X * PAD); q.scale(X / 4, X / 4); return c; }; try { L = DS.artPaint(sp, { pose: o.pose || '', step: o.step || 0 }, false); } catch (x2) { L = null; } finally { T0.layer = L0; } }
    if (!L) { L = cvs(px * (1 + PAD * 2), px * (1 + PAD * 2)); var g = L.getContext('2d'); try { g.drawImage(DS.spriteCanvas(name, null, { hd: 1, flip: false }), px * PAD, px * PAD, px, px); } catch (x3) {} return L; }
    return outline(L, 1.35 * X / 4);
  });
}
function bust(name, px, grim) {      // grim: 싸움 끝의 얼굴 (웃는 입을 지우고 다문 입, 흙과 생채기)
  px = Math.round(px); return once('bust|' + name + '|' + px + (grim ? 'g' : ''), function () {
    var c = cvs(px, px), g = c.getContext('2d'), s = px / 50, sp = null; try { sp = DS.artSpecOf(name, null, ''); } catch (x) {}
    if (!sp || !sp.S || DS.ART !== 'new') { try { g.drawImage(DS.spriteCanvas(name, null, { hd: 1 }), -px * 0.2, 0, px * 1.4, px * 1.4); } catch (x1) {} return c; }
    g.scale(s, s); g.translate(-7, -3); sp.S.pose = ''; sp.S.step = 0; sp.S.maskOnly = false; sp.S.bust = 1; var P0 = sp.S.post; if (grim) sp.S.post = function (g2, S2, up, headT) { if (P0) P0.apply(this, arguments); headT(function () { grimFace(g, S2); }); }; try { DS.artHuman(g, sp.S); } finally { sp.S.bust = 0; if (grim) sp.S.post = P0; } return outline(c, 1.3 * s);
  });
}
function grimFace(g, S) {      // 얼굴의 자리는 art2.js 의 얼굴 칸 그대로 (prologue.js wGrim 과 같은 자리)
  var AT = DS.artTools, sk = S.C('s'), ink = AT.css(AT.ink(sk)); g.fillStyle = AT.css(sk); g.beginPath(); AT.E(g, 37, 32.1, 3, 1.7); g.fill(); AT.curve(g, 34.9, 32.5, 37, 31.7, 39.1, 32.6, ink, 0.95);
  g.fillStyle = 'rgba(70,48,50,.3)'; g.beginPath(); AT.E(g, 23.6, 31.4, 2.7, 1.1, 0.4); g.fill(); g.beginPath(); AT.E(g, 41.4, 30, 1.6, 0.8, -0.5); g.fill();      // 재
  AT.line(g, [24.4, 27.6, 27.6, 29.2], 'rgba(176,40,48,.95)', 0.7); AT.line(g, [25.4, 29.4, 27.4, 30.4], 'rgba(176,40,48,.8)', 0.5);      // 생채기
  g.fillStyle = 'rgba(214,240,255,.95)'; g.beginPath(); g.moveTo(43, 24.4); g.quadraticCurveTo(41.7, 27, 43, 27.6); g.quadraticCurveTo(44.3, 27, 43, 24.4); g.fill();      // 땀
}
function shade(c, col, a) { return once('sh|' + (c._id = c._id || ++shade.n) + '|' + col + a, function () { var o = cvs(c.width, c.height), g = o.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = col; g.fillRect(0, 0, o.width, o.height); return o; }); } shade.n = 0;
// 발밑 (x, y) 에 사람을 세운다
function put(g, c, x, y, h) { var p = h * PAD; g.drawImage(c, x - h / 2 - p, y - h * 0.965 - p, h + p * 2, h + p * 2); }
// 가문의 무늬 (방패 문장 그대로 · 읽는 동안은 비어 있다)
var CREST = {};
function crest(cls) { var c = CREST[cls]; if (!c) { c = CREST[cls] = new Image(); try { c.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(DS.houseCrest(cls, 128).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); } catch (x) {} } return c.complete && c.naturalWidth ? c : null; }
// 깃발: (x, y) 깃대 밑 · h 깃대 길이 · up 1 = 곧게 0 = 땅을 본다 · dir 천이 날리는 쪽. cls 가 없으면 무늬 없는 깃발
function flag(g, x, y, h, cls, T, up, dir, dark) {
  h *= 0.8 + 0.2 * up; var a = (1 - up) * 0.3 * (dir || 1), w = h * 0.52, fh = h * 0.42, i, n = 8, col = dark || (cls ? (DS.HOUSE_CREST_COL && DS.HOUSE_CREST_COL[cls] || [])[0] || '#444' : '#f3ecdc'), rim = dark || (cls ? DS.FLAG[cls] : '#fffaf0'), hang = 1 - up;
  g.save(); g.translate(x, y); g.rotate(a); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = '#0e0b16'; g.lineWidth = h * 0.05 + 1.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -h); g.stroke(); g.strokeStyle = dark || '#a07c50'; g.lineWidth = h * 0.05 - 0.4; g.stroke();
  g.translate(0, -h * 0.97); g.rotate(-a * 0.9); g.scale(dir || 1, 1);
  function wave(q) { return Math.sin(T * 4.2 - q * 5 + x * 0.05) * fh * 0.09 * q; }
  g.beginPath(); g.moveTo(0, 0); for (i = 1; i <= n; i++) g.lineTo(w * i / n * (1 - 0.35 * hang), wave(i / n) + fh * 0.5 * hang * i / n); for (i = n; i >= 0; i--) g.lineTo(w * i / n * (1 - 0.35 * hang) - (i === n ? w * 0.05 : 0), fh + wave(i / n) + fh * 0.5 * hang * i / n); g.closePath();
  g.lineWidth = Math.max(1.4, h * 0.03); g.strokeStyle = '#0e0b16'; g.stroke(); g.fillStyle = col; g.fill();
  if (!dark) { g.save(); g.clip(); g.strokeStyle = rim; g.lineWidth = fh * 0.13; g.stroke(); if (cls) { var c = crest(cls); if (c && up > 0.4) g.drawImage(c, w * 0.5 - fh * 0.36, fh * 0.14 + wave(0.5), fh * 0.72, fh * 0.72); } g.fillStyle = 'rgba(0,0,0,.16)'; for (i = 0; i < 3; i++) { g.beginPath(); g.ellipse(w * (0.24 + 0.3 * i) + Math.sin(T * 4.2 - i) * 2, fh / 2, w * 0.05, fh, 0.2, 0, PI2); g.fill(); } g.restore(); }
  g.restore();
}

// ───────── 열 세계: 별 속에 비치는 그림 (100 × 100 · 둥글게 잘라 쓴다) ─────────
function houses(g, x, y, n, col, win) { for (var i = 0; i < n; i++) { var w = 8 + rnd(i + x) * 5, h = 7 + rnd(i * 3 + x) * 9; g.fillStyle = col; g.fillRect(x, y - h, w, h); g.beginPath(); g.moveTo(x - 2, y - h); g.lineTo(x + w / 2, y - h - 6); g.lineTo(x + w + 2, y - h); g.fill(); if (win) { g.fillStyle = win; g.fillRect(x + w / 2 - 1.5, y - h + 3, 3, 3); } x += w + 2.5; } }
function grad(g, a, b, c) { var q = g.createLinearGradient(0, 0, 0, 100); q.addColorStop(0, a); q.addColorStop(c ? 0.6 : 1, b); if (c) q.addColorStop(1, c); g.fillStyle = q; g.fillRect(0, 0, 100, 100); }
var WORLD = {
  inf: function (g) {      // 강이 하늘로 흐른다
    grad(g, '#12405e', '#5fb4c0', '#f0d89a'); g.fillStyle = '#2c4a4a'; g.beginPath(); g.moveTo(0, 78); g.quadraticCurveTo(28, 68, 50, 78); g.quadraticCurveTo(74, 68, 100, 76); g.lineTo(100, 100); g.lineTo(0, 100); g.fill();
    g.fillStyle = '#8fe4f4'; g.beginPath(); g.moveTo(0, 96); g.quadraticCurveTo(38, 90, 42, 62); g.quadraticCurveTo(45, 30, 18, 0); g.lineTo(82, 0); g.quadraticCurveTo(58, 32, 60, 62); g.quadraticCurveTo(62, 90, 100, 96); g.lineTo(100, 100); g.lineTo(0, 100); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.lineCap = 'round'; [[46, 80, 48, 24, 32, 2], [52, 84, 52, 30, 52, 4], [57, 80, 55, 26, 70, 3]].forEach(function (l) { g.beginPath(); g.moveTo(l[0], l[1]); g.quadraticCurveTo(l[2], l[3], l[4], l[5]); g.stroke(); });
    g.save(); g.translate(76, 22); g.rotate(Math.PI - 0.3); g.fillStyle = '#5a3a30'; g.fillRect(-7, -5, 14, 10); g.fillStyle = '#c96a4a'; g.beginPath(); g.moveTo(-10, -5); g.lineTo(0, -14); g.lineTo(10, -5); g.fill(); g.restore();
  },
  cle: function (g) { grad(g, '#05060f', '#151a34'); g.fillStyle = '#dfe6ff'; for (var i = 0; i < 26; i++) g.fillRect(rnd(i) * 100, rnd(i + 40) * 52, 1.4, 1.4); g.strokeStyle = '#39406a'; g.lineWidth = 1.6; g.beginPath(); g.arc(50, 30, 13, 0, PI2); g.stroke(); g.fillStyle = '#05060f'; g.beginPath(); g.arc(50, 30, 12, 0, PI2); g.fill(); g.fillStyle = '#0c0f20'; g.fillRect(0, 74, 100, 26); houses(g, 4, 78, 9, '#0a0c1a', '#ffb545'); },      // 해가 없는 밤
  arc: function (g) {      // 거인의 손
    grad(g, '#f2a55e', '#ffd9a0', '#c97a4a'); g.fillStyle = '#7a4a34'; g.fillRect(0, 82, 100, 18); houses(g, 22, 84, 5, '#5e3528', '#ffe39a');
    g.fillStyle = '#e9b48a'; g.strokeStyle = '#6a3a28'; g.lineWidth = 2.2; g.lineJoin = 'round'; g.beginPath(); g.moveTo(14, -4); g.lineTo(18, 26); g.quadraticCurveTo(16, 46, 20, 60); g.quadraticCurveTo(25, 66, 29, 60); g.lineTo(31, 42); g.lineTo(35, 68); g.quadraticCurveTo(41, 74, 45, 67); g.lineTo(45, 43); g.lineTo(51, 70); g.quadraticCurveTo(57, 75, 60, 67); g.lineTo(58, 42); g.lineTo(65, 62); g.quadraticCurveTo(71, 66, 73, 58); g.lineTo(70, 30); g.quadraticCurveTo(82, 40, 88, 38); g.quadraticCurveTo(90, 32, 82, 24); g.lineTo(78, -4); g.closePath(); g.fill(); g.stroke();
  },
  cav: function (g) {      // 하늘에 층층이 놓인 길
    grad(g, '#3b2a78', '#e06a9a', '#ffd0a0'); g.lineCap = 'round'; [[86, 60, '#2a1c4e', 13], [62, 38, '#3a2766', 10], [42, 22, '#50357e', 7], [26, 10, '#6a4a98', 5]].forEach(function (r, i) { function p() { g.beginPath(); g.moveTo(-6, r[0]); g.bezierCurveTo(30, r[0] - 26, 62, r[0] + 14, 108, r[1]); } p(); g.strokeStyle = r[2]; g.lineWidth = r[3]; g.stroke(); p(); g.strokeStyle = '#ffe9a0'; g.lineWidth = 1.3; g.setLineDash([5, 5]); g.lineDashOffset = i * 3; g.stroke(); g.setLineDash([]); }); g.fillStyle = '#fff'; [[24, 72], [58, 66], [70, 44], [36, 33]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], 1.8, 0, PI2); g.fill(); });
  },
  mag: function (g) {      // 산이 걷는다
    grad(g, '#7ec8e8', '#dff2c0'); g.fillStyle = '#8fbf6a'; g.fillRect(0, 84, 100, 16); g.fillStyle = '#5a4634'; g.strokeStyle = '#2a3a22'; g.lineWidth = 2.2; [[34, 66, 26, 90], [62, 64, 72, 88]].forEach(function (l) { g.beginPath(); g.moveTo(l[0] - 6, l[1]); g.lineTo(l[2] - 5, l[3]); g.lineTo(l[2] - 11, l[3] + 4); g.lineTo(l[2] + 13, l[3] + 4); g.lineTo(l[2] + 5, l[3]); g.lineTo(l[0] + 7, l[1]); g.fill(); g.stroke(); });
    g.fillStyle = '#3f7a48'; g.beginPath(); g.moveTo(10, 70); g.lineTo(30, 32); g.lineTo(38, 42); g.lineTo(54, 12); g.lineTo(70, 38); g.lineTo(76, 32); g.lineTo(92, 68); g.quadraticCurveTo(50, 78, 10, 70); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#eef6ee'; g.beginPath(); g.moveTo(54, 12); g.lineTo(62, 25); g.lineTo(54, 22); g.lineTo(47, 26); g.fill(); g.fillStyle = '#2c5a36'; for (var i = 0; i < 12; i++) { var x = 18 + rnd(i) * 64; g.beginPath(); g.moveTo(x - 3, 68); g.lineTo(x, 56 + rnd(i + 7) * 5); g.lineTo(x + 3, 68); g.fill(); }
  },
  mon: function (g) { grad(g, '#2c1e4a', '#8a66b8', '#4a3468'); for (var r = 0; r < 5; r++) for (var i = 0; i < 9; i++) { var s = 0.55 + r * 0.17, x = (i + (r % 2) * 0.5) * 13 - 6, y = 36 + r * 16, c = ['#c96a5a', '#e0b45a', '#6aa8a0', '#a47ac8', '#dfd0b8'][(i * 3 + r) % 5]; g.fillStyle = '#1a1230'; g.fillRect(x - 5.4 * s, y - 15 * s, 10.8 * s, 16 * s); g.fillStyle = c; g.beginPath(); g.moveTo(x - 4 * s, y); g.lineTo(x - 4 * s, y - 10 * s); g.arc(x, y - 10 * s, 4 * s, Math.PI, 0); g.lineTo(x + 4 * s, y); g.fill(); if ((i + r) % 4 === 0) { g.fillStyle = '#fff3c0'; g.fillRect(x - 4 * s, y - 11 * s, 2.4 * s, 11 * s); } } },      // 문 만 개의 산비탈
  pike: function (g) {      // 첫 기차
    grad(g, '#e8a070', '#f6dcae', '#8a5a40'); g.fillStyle = 'rgba(255,255,255,.85)'; [[60, 26, 10], [72, 17, 13], [88, 9, 15], [50, 34, 6]].forEach(function (p) { g.beginPath(); g.arc(p[0], p[1], p[2], 0, PI2); g.fill(); }); g.fillStyle = '#6a4632'; g.fillRect(0, 84, 100, 16); g.fillStyle = '#2a1c18'; g.fillRect(0, 84, 100, 2.4); g.fillStyle = '#26242e'; g.fillRect(30, 46, 46, 26); g.fillRect(70, 34, 24, 38); g.beginPath(); g.arc(30, 59, 13, 0, PI2); g.fill(); g.fillRect(40, 32, 9, 16); g.fillRect(37, 29, 15, 5); g.fillStyle = '#c23a34'; g.fillRect(12, 72, 82, 6); g.fillStyle = '#d9b45a'; g.fillRect(56, 46, 3, 26); g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(25, 56, 5, 0, PI2); g.fill(); g.fillStyle = '#ffd98a'; g.fillRect(76, 40, 12, 11); g.strokeStyle = '#26242e'; g.lineWidth = 3; g.fillStyle = '#8a4a3a'; [32, 52, 72, 88].forEach(function (x) { g.beginPath(); g.arc(x, 79, 6, 0, PI2); g.fill(); g.stroke(); });
  },
  mar: function (g) { grad(g, '#8fd4f0', '#e8f6ea', '#2f7ea8'); g.fillStyle = '#4a7a5a'; [[14, 60, 16, 26], [58, 60, 22, 40], [88, 60, 13, 20]].forEach(function (m) { g.beginPath(); g.moveTo(m[0] - m[2], m[1]); g.lineTo(m[0], m[1] - m[3]); g.lineTo(m[0] + m[2], m[1]); g.fill(); }); g.fillStyle = '#2f86b4'; g.fillRect(0, 58, 100, 42); g.strokeStyle = '#a8e4f6'; g.lineWidth = 1.8; for (var i = 0; i < 10; i++) { var x = rnd(i) * 84, y = 64 + i * 3.6; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 4, x + 14, y); g.stroke(); } g.fillStyle = '#5a3424'; g.beginPath(); g.moveTo(24, 74); g.lineTo(50, 74); g.lineTo(45, 82); g.lineTo(29, 82); g.fill(); g.fillStyle = '#fff6e0'; g.beginPath(); g.moveTo(37, 48); g.lineTo(37, 72); g.lineTo(53, 72); g.fill(); },      // 산꼭대기만 섬으로 남았다
  fly: function (g) {      // 모래: 뾰족한 탑 꼭대기만 나와 있다
    grad(g, '#e8a860', '#fbe2a8', '#c98a4a'); g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(24, 24, 9, 0, PI2); g.fill(); g.fillStyle = '#8a5a3a'; g.beginPath(); g.moveTo(62, 14); g.lineTo(66, 40); g.lineTo(74, 74); g.lineTo(50, 74); g.lineTo(58, 40); g.fill(); g.fillRect(44, 44, 36, 7); g.fillStyle = '#e0ae6a'; g.beginPath(); g.moveTo(0, 66); g.quadraticCurveTo(30, 48, 58, 68); g.quadraticCurveTo(80, 60, 100, 70); g.lineTo(100, 100); g.lineTo(0, 100); g.fill(); g.fillStyle = '#c88a48'; g.beginPath(); g.moveTo(0, 86); g.quadraticCurveTo(40, 66, 100, 90); g.lineTo(100, 100); g.lineTo(0, 100); g.fill();
  },
  sha: function (g) { grad(g, '#ffd35a', '#fff0b8', '#f6b65a'); var q = g.createRadialGradient(50, 34, 4, 50, 34, 44); q.addColorStop(0, '#ffffff'); q.addColorStop(0.5, 'rgba(255,255,230,.95)'); q.addColorStop(1, 'rgba(255,240,170,0)'); g.fillStyle = q; g.fillRect(0, 0, 100, 100); g.strokeStyle = '#fff8d8'; g.lineWidth = 3; for (var i = 0; i < 12; i++) { var a = i / 12 * PI2; g.beginPath(); g.moveTo(50 + Math.cos(a) * 30, 34 + Math.sin(a) * 30); g.lineTo(50 + Math.cos(a) * 42, 34 + Math.sin(a) * 42); g.stroke(); } g.fillStyle = '#e8c890'; g.fillRect(0, 82, 100, 18); houses(g, 6, 84, 8, '#c08a52', '#fff8e0'); }      // 해가 지지 않는다
};
function vign(cls, px) { px = px > 70 ? 220 : 88; return once('w|' + cls + px, function () { var c = cvs(px, px), g = c.getContext('2d'); g.beginPath(); g.arc(px / 2, px / 2, px / 2, 0, PI2); g.clip(); g.scale(px / 100, px / 100); try { WORLD[cls](g); } catch (x) {} var q = g.createRadialGradient(50, 50, 34, 50, 50, 50); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(6,4,20,.55)'); g.fillStyle = q; g.fillRect(0, 0, 100, 100); return c; }); }
// 별 하나: r 반지름 · lit 밝기 · show 속의 그림이 비치는 만큼
function orb(g, x, y, r, cls, lit, show, ring) {
  var col = WCOL[cls]; glow(g, x, y, r * 3.4, col, 0.5 * lit);
  if (show > 0.01) { g.globalAlpha = show * Math.min(1, 0.25 + lit); g.drawImage(vign(cls, r * 2), x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; }
  if (show < 1) { g.globalAlpha = (1 - show) * lit; g.fillStyle = '#fffdf4'; g.beginPath(); g.arc(x, y, r * 0.42, 0, PI2); g.fill(); g.globalAlpha = 1; }
  if (ring) { g.strokeStyle = '#0e0b16'; g.lineWidth = r * 0.34; g.beginPath(); g.arc(x, y, r * 1.06, 0, PI2); g.stroke(); g.strokeStyle = mixC('#6b6580', col, lit); g.lineWidth = r * 0.2; g.stroke(); }
  else { g.strokeStyle = ca(col, 0.85 * lit * Math.max(show, 0.3)); g.lineWidth = Math.max(1, r * 0.09); g.beginPath(); g.arc(x, y, r, 0, PI2); g.stroke(); }
}

// ───────── 밤하늘 ─────────
function nightPlate(W, H) {
  return plate('night', W, H, function (g) {
    sky(g, W, H, [[0, '#04040d'], [0.45, '#0b0b24'], [0.8, '#231b46'], [1, '#3a2a5a']]); var i;
    for (i = 0; i < 26; i++) { var q = rnd(i), x = W * (0.5 + (q - 0.5) * 1.3), y = H * (0.06 + rnd(i + 9) * 0.6); glow(g, x, y, Math.min(W, H) * (0.12 + rnd(i + 5) * 0.2), i % 3 ? '#3a2f7a' : '#1f4a7a', 0.1); }
    for (i = 0; i < 230; i++) { g.globalAlpha = 0.14 + rnd(i * 7) * 0.4; g.fillStyle = i % 9 ? '#e8e4ff' : '#ffe0b0'; var s = rnd(i * 3) > 0.93 ? 1.5 : 0.9; g.fillRect(rnd(i * 13) * W, rnd(i * 17) * H * 0.86, s, s); } g.globalAlpha = 1;
  });
}
// 별 스무 개는 본편의 큰 그림(scene6.js starsTwenty)과 같은 별이다: 같은 은하, 같은 자리, 같은 빛깔. 4화에 꺼지고 32화에 켜지는 그 별이 여기서 먼저 꺼진다
var OUTSEQ = [0, 3, 5, 2, 6, 1, 4, 8, 7, 9];      // 꺼지는 차례 (넷째가 다가가 보는 별 · 마지막이 꼭짓점: 우리 별과 가장 가까운 별)
function sky20(W, H) { var d = Math.min(2, Math.max(1, window.devicePixelRatio || 1)); return once('sky20|' + Math.round(W) + 'x' + Math.round(H), function () { return DS.sceneFlat('starsTwenty', { old: 1, up: 10, down: 10 }, { w: Math.round(W), h: Math.round(H), dpr: d }); }); }
// S = { lit(i 위의 별 0..1), low 아래 별의 밝기, zoom 0..1 (넷째 별로), city 0..1 (창문이 꺼진 만큼), pulse(i), burst(i) }
function stars(g, W, H, T, S) {
  var P = sky20(W, H), z = S.zoom || 0, f = P.stars[0][OUTSEQ[3]], e = z * z * (3 - 2 * z), k = 1 + 2.6 * e * e, R = f.d * 0.16 + (Math.min(W * 0.4, H * 0.27) - f.d * 0.16) * e * e, fx = mixN(f.x, W / 2, e), fy = mixN(f.y, H * 0.4, e);
  var ox = Math.min(0, Math.max(W - W * k, fx - f.x * k)), oy = Math.min(0, Math.max(H - H * k, fy - f.y * k)); g.drawImage(P.pic, ox, oy, W * k, H * k); if (e > 0) { g.fillStyle = 'rgba(4,4,16,' + (0.55 * e).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
  for (var up = 1; up >= 0; up--) for (var i = 0; i < 10; i++) {
    if (up && i === OUTSEQ[3] && z > 0) continue; var p = P.stars[up ? 0 : 1][i], x = ox + p.x * k, y = oy + p.y * k, L = up ? S.lit(i) : S.low == null ? 1 : S.low, pu = S.pulse ? S.pulse(i, !!up) : 0, d = p.d * (1 + 0.8 * e), dim = 1 - 0.8 * e;
    if (x < -d || x > W + d || y < -d || y > H + d) continue;
    if (L < 1) { g.globalAlpha = (1 - L) * dim; g.drawImage(p.off, x - d / 2, y - d / 2, d, d); }
    if (L > 0.01) { d *= 1 + 0.32 * pu + 0.05 * Math.sin(T * 1.7 + i * 2.3 + up); g.globalAlpha = Math.min(1, L) * dim; g.drawImage(p.on, x - d / 2, y - d / 2, d, d); }
    g.globalAlpha = 1; if (S.burst && up) { var b = S.burst(i); if (b > 0 && b < 1) { g.strokeStyle = ca('#ffffff', 0.8 * (1 - b)); g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, p.d * (0.46 - 0.36 * b), 0, PI2); g.stroke(); } }
  }
  if (z > 0) { var L4 = S.lit(OUTSEQ[3]); if (e < 0.35) { var s4 = f.d * (1 + 1.4 * e); g.globalAlpha = L4 * (1 - e / 0.35); g.drawImage(f.on, fx - s4 / 2, fy - s4 / 2, s4, s4); g.globalAlpha = 1; } if (e > 0.12) dyingCity(g, fx, fy, R, S.city || 0, sm(0.12, 0.4, e), L4, T); }
}
function spark(g, x, y, r, col, a, tw) {      // 별빛: 네 갈래 살과 하얀 속
  glow(g, x, y, r * 4.6, col, 0.6 * a); g.save(); g.translate(x, y); g.globalAlpha = a; g.fillStyle = mixC(col, '#ffffff', 0.55);
  for (var q = 0; q < 2; q++) { var l = r * (q ? 1.5 : 2.7 + 0.5 * tw); g.beginPath(); for (var i = 0; i < 4; i++) { var b = i * 1.5708 + q * 0.7854; g.lineTo(Math.cos(b) * l, Math.sin(b) * l); g.lineTo(Math.cos(b + 0.7854) * r * 0.42, Math.sin(b + 0.7854) * r * 0.42); } g.closePath(); g.fill(); }
  g.fillStyle = '#fffef6'; g.beginPath(); g.arc(0, 0, r * 0.62, 0, PI2); g.fill(); g.restore();
}
// 별 속의 작은 도시: 창문이 왼쪽부터 툭툭 꺼진다 (off 0..1)
function dyingCity(g, x, y, r, off, a, L, T) {
  if (a <= 0) return; var s = r / 100, i, j, B = once('cityB', function () { var o = [], x0 = -104, n = 0; while (x0 < 104) { var w = 13 + Math.floor(rnd(n + 3) * 3) * 5; o.push([x0, w, 26 + rnd(n * 5 + 1) * 62]); x0 += w + 2; n++; } return o; });
  g.save(); g.globalAlpha = a; g.beginPath(); g.arc(x, y, r, 0, PI2); g.clip(); g.translate(x, y); g.scale(s, s);
  var q = g.createLinearGradient(0, -100, 0, 100); q.addColorStop(0, mixC('#1a2452', '#05040c', off)); q.addColorStop(0.62, mixC('#e08a5e', '#0c0a16', off)); q.addColorStop(1, mixC('#40305a', '#040308', off)); g.fillStyle = q; g.fillRect(-100, -100, 200, 200);
  g.fillStyle = mixC('#3a3058', '#08060f', off); g.beginPath(); g.moveTo(-100, 22); g.lineTo(-62, -4); g.lineTo(-30, 16); g.lineTo(6, -16); g.lineTo(44, 14); g.lineTo(76, -6); g.lineTo(100, 14); g.lineTo(100, 60); g.lineTo(-100, 60); g.fill();
  DS.scene6kit.hanbit(g, -1, 52, 118, { c: ['#1c1732', '#4a4070', '#ffd2a8'].map(function (c) { return KM(c, '#040308', off); }), win: off < 0.35 ? '#ffe6a8' : null });      // 도시 한가운데의 탑: 그 세계의 한빛탑
  B.forEach(function (b, n) { g.fillStyle = mixC(n % 2 ? '#241c3c' : '#2e2549', '#050409', off * 0.9); g.fillRect(b[0], 52 - b[2], b[1], b[2]); for (j = 0; j * 9 < b[2] - 10; j++) for (i = 0; i * 5 + 5 < b[1]; i++) { var wx = b[0] + 3 + i * 5, on = rnd(n * 31 + j * 7 + i) > 0.3, t = (wx + 104) / 208 * 0.92 + rnd(n * 9 + j * 3 + i) * 0.05; if (!on || off > t) continue; g.fillStyle = (n + i + j) % 5 ? '#ffd98a' : '#fff4cf'; g.fillRect(wx, 52 - b[2] + 5 + j * 9, 2.8, 4.4); } });
  g.fillStyle = mixC('#2f4a7a', '#04030a', off); g.fillRect(-100, 52, 200, 48); g.fillStyle = 'rgba(255,217,138,.5)'; for (i = 0; i < 26; i++) { var rx = -96 + i * 7.6; if ((rx + 104) / 208 > off) g.fillRect(rx, 56 + rnd(i) * 30, 4, 1.4); }
  g.restore(); g.globalAlpha = 1;
  g.strokeStyle = ca('#fff4d8', 0.7 * a * L + 0.1 * a); g.lineWidth = Math.max(1.4, r * 0.022); g.beginPath(); g.arc(x, y, r, 0, PI2); g.stroke(); glow(g, x, y, r * 1.7, '#ffcf8a', 0.24 * L * a * (1 - off)); g.save(); g.globalAlpha = 0.3 * a * L; g.strokeStyle = '#fff'; g.lineWidth = r * 0.05; g.beginPath(); g.arc(x, y, r * 0.86, 3.5, 4.5); g.stroke(); g.restore();
}
// 빨간 눈 한 쌍: 별인가 싶은 점 둘. 깜빡이지 않는다. a 밝기 · s 크기
function eyes(g, x, y, s, a, only) {      // 멀리서 본 눈 한 쌍. 꿈돌이의 눈과 같은 세로로 긴 꼴
  if (a <= 0.005) return; for (var i = -1; i <= 1; i += 2) { if (only && only !== i) continue; var ex = x + i * s * 3.1, w = s * 1.05, h = s * 2.3; glow(g, ex, y, s * 6, '#ff2436', 0.55 * a); g.globalAlpha = a; g.fillStyle = '#ff2a3a'; g.beginPath(); g.ellipse(ex, y, w, h, 0, 0, PI2); g.fill(); g.fillStyle = '#8c0016'; g.beginPath(); g.ellipse(ex, y + h * 0.08, w * 0.45, h * 0.66, 0, 0, PI2); g.fill(); g.fillStyle = '#ffe0e0'; g.beginPath(); g.ellipse(ex - w * 0.3, y - h * 0.5, w * 0.3, h * 0.2, 0, 0, PI2); g.fill(); g.globalAlpha = 1; }
}
function eyes20(W, H) { return once('eyes20|' + Math.round(W) + 'x' + Math.round(H), function () { return DS.sceneFlat('redEyes', { old: 1 }, { w: Math.round(W), h: Math.round(H), dpr: Math.min(2, Math.max(1, window.devicePixelRatio || 1)) }); }); }
function bigEyes(g, W, H, a, T) {      // 하늘을 채운 눈: 4화의 그 눈 (scene6.js redEyes)
  if (a <= 0.005) return; var P = eyes20(W, H), k = 1 + 0.035 * T;
  g.globalAlpha = a; g.drawImage(P.pic, W / 2 - W * k / 2, H * 0.38 - H * 0.38 * k, W * k, H * k); g.globalAlpha = 1;
}
function eyeAt(W, H) { return { x: W / 2, y: H * (W > H ? 0.15 : 0.19) }; }
function cloud(g, x, y, r, col, a) { for (var i = 0; i < 6; i++) { var q = i / 5 - 0.5; glow(g, x + q * r * 2.2, y + Math.sin(i * 2.1) * r * 0.22, r * (0.9 - Math.abs(q) * 0.6), col, a); } }
// 억새 언덕 (이천 년 전, 가을)
function reeds(g, W, H, T, y0, a) {
  g.fillStyle = '#0a0818'; g.beginPath(); g.moveTo(0, y0 + H * 0.03); g.quadraticCurveTo(W * 0.3, y0 - H * 0.02, W * 0.62, y0 + H * 0.02); g.quadraticCurveTo(W * 0.85, y0 + H * 0.045, W, y0 + H * 0.01); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  g.lineCap = 'round'; for (var i = 0; i < 84; i++) {      // 대는 가늘게, 이삭은 바람 부는 쪽으로 휘는 붓 자국 하나
    var x = (i + rnd(i)) / 84 * W, h = H * (0.05 + rnd(i * 3) * 0.055), b = y0 + H * 0.05 + rnd(i * 5) * H * 0.11, w = (0.24 + Math.sin(T * 0.8 + x * 0.013) * 0.13) * h, tx = x + w, ty = b - h, k = 0.45 + rnd(i * 7) * 0.55, l = h * (0.34 + rnd(i * 9) * 0.12);
    g.strokeStyle = '#1d1734'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, b); g.quadraticCurveTo(x + w * 0.12, b - h * 0.62, tx, ty); g.stroke();
    g.fillStyle = 'rgba(' + (i % 3 ? '176,162,206' : '214,196,206') + ',' + (0.5 * k * a).toFixed(3) + ')'; g.beginPath(); g.moveTo(tx - w * 0.1, ty + l * 0.34); g.quadraticCurveTo(tx + l * 0.02, ty - l * 0.34, tx + l * 0.82, ty - l * 0.02); g.quadraticCurveTo(tx + l * 0.34, ty + l * 0.2, tx - w * 0.1, ty + l * 0.34); g.fill();
  }
}

// ───────── 불이 켜진 마을 (6.0.3): 누를 때마다 불이 켜지고, 아이가 공을 던지고, 그대로 멈춘다. 물러나 보면 그 마을이 별 하나다 ─────────
//   이름 없는 마을이다. 탑도 시계도 기차도 없다 (본편의 열 세계나 우리 동네로 읽히지 않게)
//   V = { cx, cy, z 카메라 · lamp 등불 · win 앞집의 창 · all 온 동네 · off 꺼진 만큼(먼 데부터 뭉텅이로) · t 흐르는 때(멈추면 그대로) · ball [x, y] · arm 아이가 팔을 든 만큼 · puff 연기 · ox, oy, u 화면에 놓는 자리 }
var HAND = [142, 634], HOUSES = null;
function townHouses() { if (HOUSES) return HOUSES; HOUSES = []; [[374, 17, 34], [402, 23, 26], [438, 32, 19], [486, 45, 13]].forEach(function (r, n) { for (var i = 0; i < r[2]; i++) { var x = -430 + (i + 0.5 + (rnd(i * 7 + n * 31) - 0.5) * 0.6) * 1240 / r[2]; if (n === 3 && x > 96 && x < 214) continue; HOUSES.push([x, r[0] + (rnd(i * 3 + n) - 0.5) * r[1] * 0.5, r[1] * (0.86 + rnd(i * 11 + n) * 0.32), i + n, 1 - n * 0.24 - rnd(i * 5 + n) * 0.12]); } }); return HOUSES; }      // [x, y, 크기, 모양, 먼 만큼]
function litOf(d, all, off, k) { var c = Math.floor((1 - d) * 3.999), on = sm(d * 0.66, d * 0.66 + 0.2, all); return off > c * 0.22 + rnd(k * 13) * 0.05 ? 0 : on; }
function hutLit(g, x, y, s, k, L) {      // 초가와 기와. L 켜진 만큼
  var tile = k % 3 === 0; if (L > 0.05) glow(g, x, y - s * 0.2, s * 1.25, '#ffa84e', 0.3 * L);
  g.fillStyle = mixC('#17132c', '#c99a6a', L * 0.85); g.fillRect(x - s * 0.44, y - s * 0.42, s * 0.88, s * 0.42); g.fillStyle = mixC('#0f0c20', '#5a3428', L); g.fillRect(x - s * 0.46, y - s * 0.03, s * 0.92, s * 0.05);
  g.fillStyle = L > 0.05 ? mixC('#17132c', '#ffe09a', L) : '#0c0a1a'; g.fillRect(x - s * 0.33, y - s * 0.32, s * 0.22, s * 0.19); g.fillRect(x + s * 0.06, y - s * 0.34, s * 0.2, s * 0.34); g.fillStyle = mixC('#0c0a1a', '#8a5a34', L); g.fillRect(x - s * 0.225, y - s * 0.32, s * 0.018, s * 0.19); g.fillRect(x + s * 0.152, y - s * 0.34, s * 0.018, s * 0.34);
  g.beginPath(); g.moveTo(x - s * 0.66, y - s * 0.36); if (tile) { g.quadraticCurveTo(x - s * 0.36, y - s * 0.5, x - s * 0.3, y - s * 0.76); g.lineTo(x + s * 0.3, y - s * 0.76); g.quadraticCurveTo(x + s * 0.36, y - s * 0.5, x + s * 0.66, y - s * 0.36); } else { g.quadraticCurveTo(x - s * 0.4, y - s * 0.84, x, y - s * 0.88); g.quadraticCurveTo(x + s * 0.4, y - s * 0.84, x + s * 0.66, y - s * 0.36); } g.quadraticCurveTo(x, y - s * 0.27, x - s * 0.66, y - s * 0.36); g.closePath();
  g.fillStyle = mixC(tile ? '#1b1a38' : '#241c34', tile ? '#4a5a80' : '#c08a48', L * 0.8); g.fill(); g.strokeStyle = '#0c0918'; g.lineWidth = Math.max(0.8, s * 0.03); g.stroke();
  if (s > 28) { g.strokeStyle = 'rgba(12,8,24,.28)'; g.lineWidth = s * 0.016; for (var i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * s * 0.1, y - s * 0.76); g.quadraticCurveTo(x + i * s * 0.17, y - s * 0.5, x + i * s * 0.24, y - s * 0.35); g.stroke(); } }
}
function lantern(g, x, y, r, L, sw, warm) {      // 처마의 종이 등. (x, y) 매단 자리 · sw 흔들린 각
  g.save(); g.translate(x, y); g.rotate(sw || 0); if (L > 0.02) glow(g, 0, r * 1.7, r * 6, warm || '#ffb45a', 0.62 * L); g.strokeStyle = '#0c0918'; g.lineWidth = r * 0.12; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, r * 0.7); g.stroke();
  var q = g.createRadialGradient(0, r * 1.75, r * 0.1, 0, r * 1.7, r * 1.1); q.addColorStop(0, mixC('#3d3653', '#fffbe0', L)); q.addColorStop(0.55, mixC('#2f2944', '#ffd884', L)); q.addColorStop(1, mixC('#1d1830', '#e88a3c', L)); g.fillStyle = q; g.beginPath(); g.ellipse(0, r * 1.7, r * 0.92, r, 0, 0, PI2); g.fill(); g.strokeStyle = '#0c0918'; g.lineWidth = r * 0.12; g.stroke();
  g.strokeStyle = mixC('#120e22', '#b8662c', L); g.lineWidth = r * 0.055; [0.32, 0.66].forEach(function (k) { g.beginPath(); g.ellipse(0, r * 1.7, r * 0.92 * k, r * 0.98, 0, 0, PI2); g.stroke(); }); g.fillStyle = mixC('#1a1430', '#8a3a30', L * 0.8); g.strokeStyle = '#0c0918'; [[0.62, 0.24], [2.6, 0.22]].forEach(function (k) { g.beginPath(); g.rect(-r * 0.42, r * k[0], r * 0.84, r * k[1]); g.fill(); g.lineWidth = r * 0.09; g.stroke(); });
  g.strokeStyle = mixC('#1a1430', '#c8483c', L * 0.8); g.lineWidth = r * 0.1; g.lineCap = 'round'; [-0.16, 0, 0.16].forEach(function (k) { g.beginPath(); g.moveTo(r * k * 0.5, r * 2.8); g.lineTo(r * k - (sw || 0) * r, r * 3.5); g.stroke(); });
  if (L < 0.5) { g.strokeStyle = 'rgba(150,146,206,' + (0.5 * (1 - L * 2)).toFixed(2) + ')'; g.lineWidth = r * 0.09; g.beginPath(); g.ellipse(0, r * 1.7, r * 0.8, r * 0.88, 0, 3.5, 4.9); g.stroke(); }      // 달빛이 스친 자리
  g.restore();
}
function kidBall(g, x, y, s, L, arm) {      // 공 던지는 아이 (한복). (x, y) 발밑 · s 키 · arm 팔을 든 만큼
  var c = function (a, b) { return mixC(a, b, 0.18 + 0.82 * L); }, ink = '#0c0918'; g.save(); g.translate(x, y); g.scale(s / 46, s / 46); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = ink; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 0, 13, 3, 0, 0, PI2); g.fill();
  function P(f, col) { g.beginPath(); f(); g.closePath(); g.lineWidth = 2.6; g.stroke(); g.fillStyle = col; g.fill(); }
  P(function () { g.rect(-6.4, -7, 5, 6.4); }, c('#2a2440', '#f4ead6')); P(function () { g.rect(1.4, -7, 5, 6.4); }, c('#2a2440', '#f4ead6'));
  P(function () { g.moveTo(-6, -20); g.quadraticCurveTo(-12, -10, -10.5, -5); g.lineTo(10.5, -5); g.quadraticCurveTo(12, -10, 6, -20); }, c('#1c2448', '#4a78c8'));
  [-1, 1].forEach(function (d) { var hx = d * mixN(9, 7.5, arm), hy = mixN(-13, -37, arm); g.beginPath(); g.moveTo(d * 6, -21); g.quadraticCurveTo(d * mixN(12, 13, arm), mixN(-18, -26, arm), hx, hy); g.strokeStyle = ink; g.lineWidth = 7; g.stroke(); g.strokeStyle = c('#4a2438', '#f0b83c'); g.lineWidth = 4.4; g.stroke(); g.strokeStyle = ink; g.fillStyle = c('#4a3a50', '#ffd9b4'); g.beginPath(); g.arc(hx, hy, 2.4, 0, PI2); g.lineWidth = 2; g.stroke(); g.fill(); });
  P(function () { g.moveTo(-7, -25); g.lineTo(7, -25); g.lineTo(7.6, -17); g.lineTo(-7.6, -17); }, c('#4a2438', '#f0b83c'));
  P(function () { g.arc(0, -33.5, 9.2, 0, PI2); }, c('#4a3a50', '#ffd9b4')); g.fillStyle = c('#0e0a1c', '#3a2620'); g.beginPath(); g.arc(0, -34.6, 9.3, Math.PI * 0.98, PI2 * 1.01); g.quadraticCurveTo(0, -38.5, -9.2, -34.6); g.fill(); g.beginPath(); g.arc(0, -44, 3, 0, PI2); g.lineWidth = 2; g.stroke(); g.fill();
  g.fillStyle = ink; [-3.3, 3.3].forEach(function (k) { g.beginPath(); g.ellipse(k, -33.6 - arm * 1.6, 1.1, 1.6, 0, 0, PI2); g.fill(); }); g.fillStyle = c('#6a3a50', '#ff9a8a'); g.beginPath(); g.ellipse(-5.6, -30.6, 1.6, 1, 0, 0, PI2); g.ellipse(5.6, -30.6, 1.6, 1, 0, 0, PI2); g.fill(); g.fillStyle = '#8a2a34'; g.beginPath(); g.ellipse(0, -29.6 - arm, 1.9, 1.3 + arm * 0.6, 0, 0, PI2); g.fill();
  g.restore();
}
function pup(g, x, y, s, L, t) { var c = mixC('#241c30', '#e8c088', 0.15 + 0.85 * L), w = Math.sin(t * 9) * 3; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = g.lineCap = 'round'; [['#0c0918', 2.6], [c, 0]].forEach(function (q) { g.strokeStyle = g.fillStyle = q[0]; g.lineWidth = 3 + q[1]; g.beginPath(); g.moveTo(8, -9); g.quadraticCurveTo(14, -12, 12 + w, -18); g.moveTo(-6, -4); g.lineTo(-6, -1); g.moveTo(6, -4); g.lineTo(6, -1); g.stroke(); g.lineWidth = 0.1 + q[1]; g.beginPath(); g.ellipse(0, -8, 9.4, 5.4, 0, 0, PI2); g.fill(); g.stroke(); g.beginPath(); g.arc(-9, -14, 5.6, 0, PI2); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-13, -17); g.lineTo(-14, -23); g.lineTo(-9, -19); g.moveTo(-8, -19); g.lineTo(-4, -23); g.lineTo(-4.6, -16); g.fill(); g.stroke(); }); g.fillStyle = '#0c0918'; g.beginPath(); g.arc(-11, -14.6, 1, 0, PI2); g.arc(-7, -14.6, 1, 0, PI2); g.arc(-10.4, -12, 1.2, 0, PI2); g.fill(); g.restore(); }
function ballArt(g, x, y, r, L, spin) { glow(g, x, y, r * 5, '#ffd8a0', 0.5 * L); g.save(); g.translate(x, y); g.rotate(spin || 0); g.fillStyle = '#0c0918'; g.beginPath(); g.arc(0, 0, r * 1.22, 0, PI2); g.fill(); g.fillStyle = mixC('#5a2a3c', '#ff5a48', L); g.beginPath(); g.arc(0, 0, r, 0, PI2); g.fill(); g.save(); g.clip(); g.fillStyle = mixC('#6a6080', '#fff4dc', L); g.fillRect(-r, -r * 0.26, r * 2, r * 0.52); g.fillStyle = mixC('#3a3a5c', '#ffd04a', L); g.beginPath(); g.arc(0, 0, r * 0.4, 0, PI2); g.fill(); g.restore(); g.fillStyle = 'rgba(255,255,255,' + (0.7 * L).toFixed(2) + ')'; g.beginPath(); g.ellipse(-r * 0.36, -r * 0.44, r * 0.24, r * 0.14, -0.6, 0, PI2); g.fill(); g.restore(); }
function smokeCol(g, x, y, s, t, a) { for (var i = 0; i < 9; i++) { var q = i / 9 + (t * 0.09) % (1 / 9), r = s * (0.16 + q * 0.5); glow(g, x + Math.sin(q * 5 + x) * s * 0.4 * q + q * s * 0.7, y - q * s * 3.4, r * 1.8, '#c8bcd8', a * 0.34 * (1 - q)); } }
function town(g, W, H, V) {
  var u = V.u || (W > H ? W / 620 : Math.max(W / 390, H / 844)), z = V.z, all = V.all, off = V.off || 0, i, q, L, dk = Math.max(1 - all, sm(0, 1, off)), day = 1 - dk, t = V.t, last = off >= 1 ? 0 : 1, front = off > 0.86 ? 0 : 1;
  g.save(); g.translate(V.ox == null ? W / 2 : V.ox, V.oy == null ? H * 0.42 : V.oy); g.scale(z * u, z * u); g.translate(-V.cx, -V.cy);
  q = g.createLinearGradient(0, -120, 0, 372); q.addColorStop(0, mixC('#04040f', '#161a4c', day)); q.addColorStop(0.5, mixC('#080718', '#4a3a84', day)); q.addColorStop(0.82, mixC('#0d0a20', '#c86a72', day)); q.addColorStop(1, mixC('#120e28', '#ffb878', day)); g.fillStyle = q; g.fillRect(-620, -520, 1640, 900);
  for (i = 0; i < 90; i++) { g.fillStyle = 'rgba(236,230,255,' + (0.18 + rnd(i * 7) * 0.4).toFixed(2) + ')'; g.fillRect(-430 + rnd(i * 13) * 1240, -240 + rnd(i * 17) * 440, 1.3, 1.3); }
  glow(g, 316, 92, 92, '#ffeec0', 0.22 + 0.12 * day); g.fillStyle = mixC('#8f8cb4', '#fff4d2', day); g.beginPath(); g.arc(316, 92, 19, 0, PI2); g.fill(); g.fillStyle = mixC('#080718', '#4a3a84', day * 0.86); g.beginPath(); g.arc(308, 87, 17, 0, PI2); g.fill();
  g.fillStyle = mixC('#0b0920', '#5a4684', day); g.beginPath(); g.moveTo(-620, 380); [[-430, 300], [-300, 336], [-160, 282], [-40, 322], [70, 288], [180, 330], [290, 276], [420, 326], [560, 290], [700, 330], [1020, 300]].forEach(function (p) { g.lineTo(p[0], p[1]); }); g.lineTo(1020, 400); g.lineTo(-620, 400); g.fill();
  q = g.createLinearGradient(0, 344, 0, 900); q.addColorStop(0, mixC('#0c0a1e', '#54406a', day)); q.addColorStop(0.45, mixC('#0a0818', '#4a3444', day)); q.addColorStop(1, '#0b0914'); g.fillStyle = q; g.beginPath(); g.moveTo(-620, 372); g.quadraticCurveTo(-200, 340, 150, 356); g.quadraticCurveTo(560, 372, 1020, 348); g.lineTo(1020, 1200); g.lineTo(-620, 1200); g.fill();
  // 골목: 불빛이 고인 길
  g.fillStyle = mixC('#0f0c1e', '#a8785a', day * 0.75); g.beginPath(); g.moveTo(150, 470); g.quadraticCurveTo(120, 540, 60, 620); g.quadraticCurveTo(-60, 800, -260, 1200); g.lineTo(640, 1200); g.quadraticCurveTo(340, 780, 214, 610); g.quadraticCurveTo(176, 540, 166, 470); g.fill();
  townHouses().forEach(function (h, k) { hutLit(g, h[0], h[1], h[2], h[3], litOf(h[4], all, off, k)); }); [[-72, 398], [52, 424], [330, 430], [252, 384]].forEach(function (p, k) { smokeCol(g, p[0], p[1], 22 + k * 3, t + k * 3, 0.9 * (0.35 + 0.65 * day)); });
  hutLit(g, 30, 612, 128, 1, all > 0.4 ? litOf(0.12, all, off, 91) : sm(0.1, 0.35, all) * front);
  // 집과 집 사이의 등불 줄
  [[[-120, 452], [20, 516], [150, 494]], [[150, 494], [200, 536], [300, 520]], [[-140, 520], [-40, 566], [20, 560]]].forEach(function (c, n) { g.strokeStyle = '#0c0918'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(c[0][0], c[0][1]); g.quadraticCurveTo(c[1][0], c[1][1], c[2][0], c[2][1]); g.stroke(); for (i = 1; i < 7; i++) { var k = i / 7, m = 1 - k, x = m * m * c[0][0] + 2 * m * k * c[1][0] + k * k * c[2][0], y = m * m * c[0][1] + 2 * m * k * c[1][1] + k * k * c[2][1]; lantern(g, x, y, 4.2, front * sm(0.16 + i * 0.04, 0.3 + i * 0.04, all), Math.sin(t * 1.4 + i + n) * 0.08); } });
  // 앞집: 처마 밑의 등, 저녁상이 보이는 창
  L = V.win * front; hutLit(g, 318, 668, 196, 1, Math.max(L, sm(0.05, 0.3, all) * front)); if (L > 0.05) glow(g, 292, 606, 90, '#ffb45a', 0.4 * L);
  g.fillStyle = '#0c0918'; g.fillRect(249, 581, 86, 50); g.fillStyle = mixC('#0e0c1e', '#ffd98c', L); g.fillRect(252, 584, 80, 44); if (L > 0.05) { g.save(); g.beginPath(); g.rect(252, 584, 80, 44); g.clip(); q = g.createLinearGradient(0, 584, 0, 628); q.addColorStop(0, 'rgba(255,246,206,.9)'); q.addColorStop(1, 'rgba(232,140,60,.2)'); g.globalAlpha = L; g.fillStyle = q; g.fillRect(252, 584, 80, 44); g.fillStyle = '#5a2c24'; g.fillRect(268, 616, 46, 4); g.fillRect(272, 619, 3, 10); g.fillRect(307, 619, 3, 10); [[262, 609, 7, 0], [292, 602, 5.4, 1], [322, 608, 7.4, 2]].forEach(function (p) { var b = Math.sin(t * 2.2 + p[3] * 2) * 0.8; g.beginPath(); g.arc(p[0], p[1] + b, p[2], 0, PI2); g.fill(); g.beginPath(); g.moveTo(p[0] - p[2] * 1.5, 632); g.quadraticCurveTo(p[0] - p[2] * 1.3, p[1] + p[2] + b, p[0], p[1] + p[2] * 0.8 + b); g.quadraticCurveTo(p[0] + p[2] * 1.3, p[1] + p[2] + b, p[0] + p[2] * 1.5, 632); g.fill(); }); g.fillStyle = '#7a4030'; [[280, 614], [292, 613], [303, 614]].forEach(function (p) { g.beginPath(); g.ellipse(p[0], p[1], 4, 2.4, 0, 0, PI2); g.fill(); }); g.restore(); smokeCol(g, 291, 612, 5, t * 3, 0.8 * L); }
  g.strokeStyle = '#0c0918'; g.lineWidth = 2; g.beginPath(); g.moveTo(292, 584); g.lineTo(292, 628); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(228, 598); g.lineTo(218, 556); g.stroke();
  lantern(g, 226, 560, 13, V.lamp * last * (V.dead ? 0 : 1) * (0.94 + 0.06 * Math.sin(t * 11)), Math.sin(t * 1.5) * 0.06);
  if (V.puff > 0) { for (i = 0; i < 6; i++) { q = V.puff * 0.9 - i * 0.08; if (q > 0 && q < 1) glow(g, 226 + Math.sin(i * 2 + q * 4) * 6 * q, 566 - q * 44, 7 + q * 15, '#b8b0d0', 0.5 * (1 - q)); } }
  if (V.spark > 0) { glow(g, 226, 582, 26 * V.spark, '#fff2c0', V.spark); g.strokeStyle = ca('#fff6d8', V.spark); g.lineWidth = 1.2; for (i = 0; i < 6; i++) { q = i * 1.05 + 0.3; g.beginPath(); g.moveTo(226 + Math.cos(q) * 3, 582 + Math.sin(q) * 3); g.lineTo(226 + Math.cos(q) * 10, 582 + Math.sin(q) * 10); g.stroke(); } }
  L = front * Math.max(sm(0.08, 0.3, all), V.win * 0.4); if (z < 3) { kidBall(g, 140, 676, 50, Math.max(L, V.lamp * last * 0.35), V.arm || 0); pup(g, 182, 684, 1, Math.max(L, V.lamp * last * 0.3), V.stop ? 0.2 : t); } if (V.ball) ballArt(g, V.ball[0], V.ball[1], 7, Math.max(0.35, L), V.stop ? 1 : t * 3);
  g.restore();
}
// 언덕의 아이: 등불을 들고 하늘을 본다 (뒷모습). arm 0 내렸다 → 1 높이 들었다 · lamp 불빛
function hillKid(g, x, y, s, arm, lamp, t) {
  var a = mixN(0.5, -1.05, arm), sx = x + s * 0.12, sy = y - s * 0.56, hx = sx + Math.cos(a) * s * 0.36, hy = sy + Math.sin(a) * s * 0.36, INK = '#080613', rim = ca('#ffb45a', 0.85 * lamp); if (lamp > 0.02) { glow(g, hx, hy + s * 0.2, s * 1.5, '#ff9e48', 0.5 * lamp); glow(g, x, y, s * 0.9, '#ff9e48', 0.25 * lamp); }
  g.save(); g.lineCap = g.lineJoin = 'round'; g.fillStyle = INK; g.strokeStyle = INK; g.lineWidth = s * 0.1; g.beginPath(); g.moveTo(sx, sy); g.lineTo(hx, hy); g.stroke();
  function body() { g.beginPath(); g.moveTo(x - s * 0.12, y - s * 0.62); g.quadraticCurveTo(x - s * 0.3, y - s * 0.2, x - s * 0.27, y); g.lineTo(x + s * 0.27, y); g.quadraticCurveTo(x + s * 0.3, y - s * 0.2, x + s * 0.13, y - s * 0.62); g.closePath(); } body(); g.fill(); g.beginPath(); g.arc(x, y - s * 0.76, s * 0.18, 0, PI2); g.fill(); g.beginPath(); g.moveTo(x - s * 0.05, y - s * 0.64); g.quadraticCurveTo(x - s * 0.08, y - s * 0.4, x - s * 0.02 + Math.sin(t * 1.4) * s * 0.02, y - s * 0.26); g.lineWidth = s * 0.07; g.stroke();
  if (lamp > 0.02) { g.strokeStyle = rim; g.lineWidth = Math.max(1, s * 0.022); g.beginPath(); g.arc(x, y - s * 0.76, s * 0.175, -1.2, 0.9); g.stroke(); g.beginPath(); g.moveTo(x + s * 0.13, y - s * 0.6); g.quadraticCurveTo(x + s * 0.29, y - s * 0.2, x + s * 0.26, y - s * 0.02); g.stroke(); g.beginPath(); g.moveTo(sx + s * 0.02, sy + s * 0.05); g.lineTo(hx, hy + s * 0.05); g.stroke(); }
  g.restore(); lantern(g, hx, hy, s * 0.1, lamp, Math.sin(t * 2) * 0.1);
}

// ───────── 문: 지평선에 세로로 금이 가고, 하늘 높이의 문이 열린다 (o 0..1 열린 만큼 · c 금이 자란 만큼) ─────────
function ground(g, W, H, y, c0, c1) { var q = g.createLinearGradient(0, y, 0, H); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(0, y, W, H - y); }
function bigGate(g, cx, y, w, h, o, c, T, still) {      // cx 가운데 · y 지평선 · w 문짝 하나의 너비 · h 높이
  var i, ow = w * o, lf = Math.min(1, c);
  if (c <= 0) return;
  glow(g, cx, y - h * 0.45, h * 0.72, '#6a3ad0', 0.34 * lf + 0.2 * o); glow(g, cx, y, w * 3.4, '#a070ff', 0.24 * o);
  if (o > 0) {
    var a = cl(o * 5); g.globalAlpha = a; g.fillStyle = '#140f26'; g.fillRect(cx - w * 1.32, y - h * 1.06, w * 2.64, h * 1.06);      // 문틀
    g.fillStyle = '#2b2446'; g.fillRect(cx - w * 1.3, y - h * 1.04, w * 0.27, h * 1.04); g.fillRect(cx + w * 1.03, y - h * 1.04, w * 0.27, h * 1.04); g.fillRect(cx - w * 1.38, y - h * 1.1, w * 2.76, h * 0.075); g.fillStyle = '#4a3f70'; g.fillRect(cx - w * 1.38, y - h * 1.1, w * 2.76, h * 0.012); g.fillRect(cx - w * 1.3, y - h * 1.02, w * 0.05, h); g.fillRect(cx + w * 1.03, y - h * 1.02, w * 0.05, h);
    g.fillStyle = '#1c1632'; for (i = 1; i < 9; i++) { g.fillRect(cx - w * 1.3, y - h * i * 0.115, w * 0.27, 1.6); g.fillRect(cx + w * 1.03, y - h * i * 0.115, w * 0.27, 1.6); }
    g.save(); g.beginPath(); g.rect(cx - w, y - h, w * 2, h); g.clip(); g.fillStyle = '#030208'; g.fillRect(cx - w, y - h, w * 2, h);
    for (i = 0; i < 9; i++) { var q = still ? 0.5 : 0.5 + 0.5 * Math.sin(T * 0.7 + i * 1.9); glow(g, cx + Math.sin(i * 2.4 + T * 0.12) * w * 0.7, y - h * (0.1 + i * 0.1), w * (0.4 + 0.25 * q), i % 2 ? '#4a2a9a' : '#2a1a6a', 0.4 * o); }
    [-1, 1].forEach(function (d) {      // 문짝: 안쪽으로 젖혀진다
      var x1 = cx + d * w, x0 = cx + d * ow, sk = h * 0.05 * o; g.fillStyle = '#1b1530'; g.beginPath(); g.moveTo(x1, y - h); g.lineTo(x0, y - h + sk); g.lineTo(x0, y - sk * 0.4); g.lineTo(x1, y); g.fill(); g.strokeStyle = '#4c4078'; g.lineWidth = 1.2; for (i = 1; i < 5; i++) { var px = mixN(x0, x1, i / 5); g.beginPath(); g.moveTo(px, y - h + sk * (1 - i / 5)); g.lineTo(px, y); g.stroke(); }
      g.fillStyle = '#7a683c'; [0.16, 0.5, 0.82].forEach(function (k) { g.fillRect(Math.min(x0, x1), y - h * k, Math.abs(x1 - x0), h * 0.02); }); g.fillStyle = ca('#d8c4ff', 0.85); g.fillRect(x0 - (d < 0 ? 0 : 1.6), y - h + sk, 1.6, h - sk * 1.4);
    }); g.restore(); g.globalAlpha = 1;
  }
  if (o < 0.25) { var k = 1 - o * 4, hh = h * lf; g.save(); g.globalAlpha = k; g.strokeStyle = '#f3e8ff'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, y); for (i = 1; i <= 12; i++) g.lineTo(cx + (i < 12 ? (rnd(i) - 0.5) * 7 : 0), y - hh * i / 12); g.stroke(); g.globalAlpha = k * 0.4; g.strokeStyle = '#a070ff'; g.lineWidth = 9; g.stroke(); g.restore(); }
}
function mist(g, cx, y, W, H, k, T) { if (k <= 0) return; for (var i = 0; i < 14; i++) { var q = (i + 0.5) / 14, d = sm(q * 0.6, q * 0.6 + 0.4, k); if (d <= 0) continue; var x = cx + (rnd(i * 3) - 0.5) * W * (0.24 + 1.15 * q) + Math.sin(T * 0.4 + i) * 8, yy = y + (H - y) * q * 0.95; glow(g, x, yy, W * (0.14 + 0.22 * q), i % 4 ? '#0a0414' : '#5a3a9a', (i % 4 ? 0.9 : 0.5) * d); } }
function folk(g, x, y, s) { g.fillStyle = '#04030a'; g.beginPath(); g.arc(x, y - s * 0.84, s * 0.15, 0, PI2); g.fill(); g.beginPath(); g.moveTo(x - s * 0.18, y); g.quadraticCurveTo(x - s * 0.22, y - s * 0.6, x, y - s * 0.72); g.quadraticCurveTo(x + s * 0.22, y - s * 0.6, x + s * 0.18, y); g.fill(); }
var GATE = 11.2;
function gateScene(g, W, H, t, still) {      // t 0..GATE
  var y = H * 0.7, m = Math.min(W, H * 0.7), c = sm(0.2, 1.7, t), o = sm(2.2, 9.5, t), q, sx = 0, sy = 0, rush = still ? 0 : sm(GATE - 1.5, GATE - 0.1, t);
  g.save(); g.translate(sx, sy); g.drawImage(nightPlate(W, H), -4, -4, W + 8, H + 8); g.fillStyle = 'rgba(4,2,12,.4)'; g.fillRect(-4, -4, W + 8, H);
  g.fillStyle = '#0d0a1c'; g.beginPath(); g.moveTo(-6, y + 2); g.lineTo(W * 0.12, y - H * 0.03); g.lineTo(W * 0.26, y - 2); g.lineTo(W * 0.78, y - 2); g.lineTo(W * 0.9, y - H * 0.022); g.lineTo(W + 6, y); g.lineTo(W + 6, y + 6); g.lineTo(-6, y + 6); g.fill();
  ground(g, W, H + 8, y, '#1a1430', '#08060f'); bigGate(g, W / 2, y, m * 0.26, H * 0.62, o, c, t, still);
  if (o > 0) { var lq = g.createLinearGradient(0, y, 0, H); lq.addColorStop(0, ca('#8a5af0', 0.4 * o)); lq.addColorStop(1, ca('#8a5af0', 0)); g.fillStyle = lq; g.beginPath(); g.moveTo(W / 2 - m * 0.26 * o, y); g.lineTo(W / 2 + m * 0.26 * o, y); g.lineTo(W / 2 + m * 0.6 * o, H); g.lineTo(W / 2 - m * 0.6 * o, H); g.fill(); }
  mist(g, W / 2, y - 6, W, H, sm(4, 12, t), t);
  if (o > 0.45) { var n = Math.floor(sm(0.45, 1, o) * 46); for (var i = 0; i < n; i++) { var ex = W / 2 + (rnd(i * 5) - 0.5) * m * 0.42 * o, ey = y - 6 - rnd(i * 11) * H * 0.2, r = 0.9 + rnd(i) * 0.9; g.fillStyle = 'rgba(240,234,255,' + (0.45 + 0.5 * rnd(i * 2)) + ')'; g.beginPath(); g.ellipse(ex - r * 1.7, ey, r, r * 0.6, 0.3, 0, PI2); g.ellipse(ex + r * 1.7, ey, r, r * 0.6, -0.3, 0, PI2); g.fill(); } }
  g.fillStyle = '#05040c'; g.beginPath(); g.moveTo(-6, H * 0.985); g.quadraticCurveTo(W * 0.22, H * 0.94, W * 0.52, H * 1.0); g.lineTo(W * 0.52, H + 9); g.lineTo(-6, H + 9); g.fill(); var fs = Math.min(46, H * 0.052); { glow(g, W * 0.165, H * 0.93, fs * 1.7, '#ff9a4a', 0.55); g.strokeStyle = '#3a2a20'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * 0.165, H * 0.968); g.lineTo(W * 0.165, H * 0.932); g.stroke(); g.fillStyle = '#ffcf7a'; flame(g, W * 0.165, H * 0.934, fs * 0.12, still ? 0 : Math.sin(t * 9) * 0.3); } folk(g, W * 0.12, H * 0.968, fs); folk(g, W * 0.2, H * 0.966, fs * 0.9); folk(g, W * 0.265, H * 0.972, fs * 0.62);      // 먼저 본 사람들
  g.restore();
  if (rush > 0) {      // 참고 있던 것이 한꺼번에: 까만 물결과 그 속의 눈이 앞으로 쏟아진다
    var rr = H * (0.06 + 1.3 * rush * rush), rx = W / 2, ry = y - H * 0.1 * (1 - rush); for (i = 0; i < 26; i++) { var an = i / 26 * PI2, wob = 1 + 0.18 * Math.sin(i * 2.7 + t * 6), bx = rx + Math.cos(an) * rr * 0.62 * wob, by = ry + Math.sin(an) * rr * 0.62 * wob; glow(g, bx, by, rr * 0.5, '#5a2aa8', 0.35 * (1 - rush)); g.fillStyle = '#05030c'; g.beginPath(); g.arc(bx, by, rr * 0.34, 0, PI2); g.fill(); } g.fillStyle = '#05030c'; g.beginPath(); g.arc(rx, ry, rr * 0.7, 0, PI2); g.fill();
    for (i = 0; i < 80; i++) { an = rnd(i * 7) * PI2; var d = Math.pow(rnd(i * 3), 0.6) * rr * 0.86, es = (1.2 + 5 * rush) * (0.6 + rnd(i) * 0.8); bx = rx + Math.cos(an) * d; by = ry + Math.sin(an) * d; g.fillStyle = 'rgba(244,238,255,' + (0.95 * (1 - sm(0.86, 1, rush))).toFixed(2) + ')'; g.beginPath(); g.ellipse(bx - es * 1.7, by, es, es * 0.55, 0.35, 0, PI2); g.ellipse(bx + es * 1.7, by, es, es * 0.55, -0.35, 0, PI2); g.fill(); }
    g.fillStyle = 'rgba(5,3,12,' + sm(0.86, 1, rush).toFixed(3) + ')'; g.fillRect(0, 0, W, H);
  }
}

// ───────── 별을 등진 열 사람 ─────────
function flagFig(g, cls, x, y, h, T, up, dir) { flag(g, x - h * 0.17 * (dir || 1), y - h * 0.02, h * 1.12, cls, T, up, -(dir || 1)); put(g, fig(DS.lookName(cls, 10), Math.min(560, h * Math.min(2, window.devicePixelRatio || 1))), x, y, h); }
function oneShot(g, W, H, i, k, T, still) {      // 한 사람 1초 남짓: 얼굴 · 깃발 무늬 · 바로 머리 위의 별 하나
  var cls = LINE[i], col = WCOL[cls], land = W > H, h = Math.min(W * 0.78, H * 0.46), x = W * 0.54 + (0.5 - k) * W * 0.05 * (i % 2 ? 1 : -1), y = H * 0.76, z = 1 + 0.05 * k, oy = H * (land ? 0.2 : 0.2), r = Math.min(W * 0.15, H * 0.12);
  g.drawImage(nightPlate(W, H), 0, 0, W, H); var q = g.createLinearGradient(0, H * 0.4, 0, H); q.addColorStop(0, ca(col, 0)); q.addColorStop(1, ca(col, 0.26)); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, y); g.scale(z, z); g.translate(-W / 2, -y);
  q = g.createLinearGradient(0, oy, 0, y); q.addColorStop(0, ca(col, 0.42)); q.addColorStop(1, ca(col, 0)); g.fillStyle = q; g.beginPath(); g.moveTo(x - r * 0.5, oy); g.lineTo(x + r * 0.5, oy); g.lineTo(x + h * 0.42, y); g.lineTo(x - h * 0.42, y); g.fill();      // 별빛이 등으로 내린다
  orb(g, x, oy, r, cls, 1, 1); g.fillStyle = '#08060f'; g.beginPath(); g.ellipse(x, y + h * 0.02, W * 0.9, h * 0.13, 0, 0, PI2); g.fill(); g.fillRect(0, y + h * 0.02, W, H);
  flagFig(g, cls, x + h * 0.03, y, h, T, 1, 1); g.restore();
  if (!still && k < 0.12) { g.fillStyle = ca('#ffffff', 0.34 * (1 - k / 0.12)); g.fillRect(0, 0, W, H); }
}
function tenWide(g, W, H, T, k) {      // 넓은 화면: 열 사람 위에 남은 별 열 개가 한 줄
  var land = W > H, sp = Math.min(W / 10.6, 96), h = Math.min(sp * 2.9, H * 0.3), y = H * (land ? 0.72 : 0.71), i, p, ord = [0, 9, 1, 8, 2, 7, 3, 6, 4, 5];
  g.drawImage(nightPlate(W, H), 0, 0, W, H); g.fillStyle = '#120d24'; g.beginPath(); g.moveTo(0, y - h * 0.5); g.lineTo(W * 0.18, y - h * 0.86); g.lineTo(W * 0.36, y - h * 0.5); g.lineTo(W * 0.6, y - h * 0.95); g.lineTo(W * 0.84, y - h * 0.52); g.lineTo(W, y - h * 0.8); g.lineTo(W, H); g.lineTo(0, H); g.fill(); glow(g, W / 2, y, W * 0.62, '#ff9a4a', 0.26); ground(g, W, H, y - h * 0.16, '#1c1430', '#07050d');
  for (i = 0; i < 90; i++) { p = rnd(i * 7); g.fillStyle = 'rgba(22,16,40,.95)'; var bx = rnd(i * 3) * W, by = y - h * 0.16 + p * h * 0.14; g.beginPath(); g.arc(bx, by - 6, 2.6, 0, PI2); g.fill(); g.fillRect(bx - 3, by - 5, 6, 8); }      // 뒤에 선 사람들
  function at(i) { var c = i - 4.5; return { x: W / 2 + c * sp, y: y + Math.abs(c) * -sp * 0.045 + h * 0.06, oy: H * (land ? 0.17 : 0.27) + Math.pow(Math.abs(c) / 4.5, 2) * H * 0.045 }; }
  for (i = 0; i < 10; i++) { p = at(i); var a = sm(i * 0.05, 0.4 + i * 0.05, k), q = g.createLinearGradient(0, p.oy, 0, p.y); q.addColorStop(0, ca(WCOL[LINE[i]], 0.38 * a)); q.addColorStop(1, ca(WCOL[LINE[i]], 0)); g.fillStyle = q; g.beginPath(); g.moveTo(p.x - 2, p.oy); g.lineTo(p.x + 2, p.oy); g.lineTo(p.x + sp * 0.5, p.y - h * 0.3); g.lineTo(p.x - sp * 0.5, p.y - h * 0.3); g.fill(); }
  for (i = 0; i < 10; i++) { p = at(i); orb(g, p.x, p.oy, Math.min(sp * 0.43, 34) * (1 + 0.04 * Math.sin(T * 1.6 + i)), LINE[i], 1, 1); }
  for (i = 0; i < 10; i++) { p = at(i); flag(g, p.x - h * 0.2, p.y - h * 0.08, h * 1.2, LINE[i], T, 1, i < 5 ? -1 : 1); }
  ord.forEach(function (n) { p = at(n); g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.ellipse(p.x, p.y, h * 0.3, h * 0.05, 0, 0, PI2); g.fill(); put(g, fig(DS.lookName(LINE[n], 10), Math.min(420, h * Math.min(2, window.devicePixelRatio || 1))), p.x, p.y, h); });
}
function hut(g, x, y, s, lit, T) { g.fillStyle = '#120d22'; g.fillRect(x - s * 0.42, y - s * 0.42, s * 0.84, s * 0.44); g.fillStyle = '#221a3a'; g.strokeStyle = '#4a3d6c'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - s * 0.62, y - s * 0.38); g.quadraticCurveTo(x - s * 0.3, y - s * 0.86, x, y - s * 0.9); g.quadraticCurveTo(x + s * 0.3, y - s * 0.86, x + s * 0.62, y - s * 0.38); g.closePath(); g.fill(); g.stroke(); if (lit > 0) { var f = 0.85 + 0.15 * Math.sin(T * 5 + x); glow(g, x, y - s * 0.2, s * 0.8, '#ffb04a', 0.34 * lit * f); g.fillStyle = ca('#ffcf7a', lit * f); g.fillRect(x - s * 0.2, y - s * 0.3, s * 0.15, s * 0.17); g.fillRect(x + s * 0.06, y - s * 0.3, s * 0.15, s * 0.17); } }
function tenBack(g, W, H, T, still) {      // 뒤에서: 불 켜진 마을 너머, 문 앞에 선 열 사람
  var y = H * 0.56, m = Math.min(W, H * 0.7), i; g.drawImage(nightPlate(W, H), 0, 0, W, H); ground(g, W, H, y, '#1a1430', '#0a0812'); bigGate(g, W / 2, y, m * 0.17, H * 0.4, 0.9, 1, T, still); mist(g, W / 2, y - 4, W, H * 0.8, 0.75, T);
  g.fillStyle = '#0b0818'; g.beginPath(); g.moveTo(0, y + H * 0.1); g.quadraticCurveTo(W / 2, y + H * 0.05, W, y + H * 0.1); g.lineTo(W, H); g.lineTo(0, H); g.fill(); var sp = Math.min(W / 11, 74), s = Math.min(H * 0.052, sp * 1.05);
  for (i = 0; i < 46; i++) folk(g, W / 2 + (rnd(i * 3) - 0.5) * sp * 11, y + H * 0.092 + rnd(i * 5) * H * 0.03, s * 0.62);
  for (i = 0; i < 10; i++) { var x = W / 2 + (i - 4.5) * sp, yy = y + H * 0.08 + Math.pow((i - 4.5) / 4.5, 2) * H * 0.018; flag(g, x + s * 0.24, yy, s * 1.9, LINE[i], T, 1, 1); folk(g, x, yy, s); g.strokeStyle = ca(WCOL[LINE[i]], 0.8); g.lineWidth = 1.3; g.beginPath(); g.arc(x, yy - s * 0.84, s * 0.17, 3.5, 5.9); g.stroke(); }
  g.fillStyle = '#07050d'; g.beginPath(); g.moveTo(0, H * 0.79); g.quadraticCurveTo(W * 0.4, H * 0.75, W, H * 0.8); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  var S = Math.min(W * 0.2, 96); for (i = 0; i < 13; i++) hut(g, W * ((i * 0.37 + 0.06) % 1.04), H * (0.8 + (i % 4) * 0.055), S * (0.62 + (i % 4) * 0.17), 1, T);
}

// ───────── 왕의 등: 하늘에서 내려다본 반 초. 어깨가 떨린다 ─────────
//   서막에서는 띠와 칼이 어스름에 반쯤 가려 있다. 열쇠가 되는 것은 어깨뿐이다
function kingBack(g, x, y, h, T, o) {      // x, y 발밑 가운데 · h 키 · o.slit 투구 문이 열려 앞으로 새는 빛. 앞모습(mon6 duskking)과 같은 기와 투구, 같은 고리 사슬, 같은 어깨다
  o = o || {}; var u = h / 100, sh = 0, br = Math.sin(T * 2.3) * 0.9, i, a, X = [], K = DS.scene6kit, INK = '#0a0714', sway = Math.sin(T * 1.3) * 1.2;
  g.save(); g.translate(x, y); g.scale(u, u); g.lineJoin = 'round'; g.lineCap = 'round';
  function P(fn, c, w, sd, hl) { K.part(g, function (q) { q.beginPath(); fn(q); q.closePath(); }, c, { ln: w || 1.5, ink: INK, sd: sd == null ? 2 : sd, hl: hl == null ? 0.7 : hl }); }
  function S(fn, c, w) { g.beginPath(); fn(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
  if (o.slit) { var q = g.createRadialGradient(0, -74, 1, 0, -74, 46); q.addColorStop(0, 'rgba(255,252,240,' + 0.95 * o.slit + ')'); q.addColorStop(0.35, 'rgba(255,226,160,' + 0.5 * o.slit + ')'); q.addColorStop(1, 'rgba(255,210,120,0)'); g.fillStyle = q; g.fillRect(-50, -124, 100, 100); g.fillStyle = 'rgba(255,248,220,' + 0.9 * o.slit + ')'; g.beginPath(); g.moveTo(-3, -74); g.lineTo(-15, -128); g.lineTo(15, -128); g.lineTo(3, -74); g.fill(); }
  // 등 뒤에 이고 선 꺼진 고리 열: 사슬로 이어져 있다
  for (i = 0; i < 10; i++) { a = Math.PI * (1.1 - i / 9 * 1.2); X.push([Math.cos(a) * 49, -62 - Math.sin(a) * 50]); }
  S(function () { X.forEach(function (p) { g.lineTo(p[0], p[1]); }); }, INK, 4); S(function () { X.forEach(function (p) { g.lineTo(p[0], p[1]); }); }, '#5a5372', 1.8);
  X.forEach(function (p, n) { S(function () { g.arc(p[0], p[1], 5.6, 0, PI2); }, INK, 5.2); S(function () { g.arc(p[0], p[1], 5.6, 0, PI2); }, '#5d566f', 3.2); S(function () { g.arc(p[0], p[1], 6.1, 3.4, 5.2); }, '#a59dba', 0.9); S(function () { g.arc(p[0], p[1], 5.2, 0.4, 1.9); }, '#37304c', 1); if (n % 3 === 1) S(function () { g.moveTo(p[0] + 3.4, p[1] - 5); g.lineTo(p[0] + 5, p[1] - 3.6); g.lineTo(p[0] + 7, p[1] - 3.8); }, INK, 0.9); });
  // 찢긴 망토: 가시처럼 솟은 깃, 안감, 주름
  P(function (g) { g.moveTo(-9 + sh, -68); g.quadraticCurveTo(-22 + sh, -67, -32, -58); g.quadraticCurveTo(-39, -50, -42 + sway * 0.4, -30); g.quadraticCurveTo(-44, -14, -47 + sway, -2); g.lineTo(-38 + sway, -7); g.lineTo(-32 + sway, 3); g.lineTo(-24 + sway, -5); g.lineTo(-16 + sway, 4); g.lineTo(-8 + sway, -4); g.lineTo(0 + sway, 5); g.lineTo(8 + sway, -4); g.lineTo(16 + sway, 4); g.lineTo(24 + sway, -5); g.lineTo(32 + sway, 3); g.lineTo(38 + sway, -7); g.lineTo(47 + sway, -2); g.quadraticCurveTo(44, -14, 42 + sway * 0.4, -30); g.quadraticCurveTo(39, -50, 32, -58); g.quadraticCurveTo(22 + sh, -67, 9 + sh, -68); }, '#2d2246', 1.8, 3.4, 0.9);
  [[-26, -33], [-13, -16], [0, 1], [13, 17], [26, 34]].forEach(function (k, n) { S(function () { g.moveTo(k[0] * 0.55 + sh, -52); g.bezierCurveTo(k[0] * 0.9, -38, k[1], -22, k[1] + sway, -6); }, 'rgba(10,6,20,.75)', 1.5); S(function () { g.moveTo(k[0] * 0.55 + 1.6 + sh, -51); g.bezierCurveTo(k[0] * 0.9 + 1.8, -38, k[1] + 2, -22, k[1] + 2.2 + sway, -8); }, n % 2 ? 'rgba(126,98,190,.42)' : 'rgba(126,98,190,.28)', 1); });
  [[-34, -40, -30, -33], [21, -26, 25, -17], [-9, -18, -5, -10]].forEach(function (k) { g.fillStyle = 'rgba(8,5,16,.85)'; g.beginPath(); g.moveTo(k[0], k[1]); g.lineTo(k[2] + 1.6, k[3] - 3); g.lineTo(k[2], k[3]); g.closePath(); g.fill(); });      // 뚫린 자국
  // 금빛 띠: 해질 대로 해졌다
  P(function (g) { g.moveTo(-9 + sh, -70); g.quadraticCurveTo(-22, -70, -33 + sway * 1.6, -61); g.lineTo(-28 + sway * 1.6, -58); g.lineTo(-31 + sway * 1.6, -54); g.quadraticCurveTo(-20, -63, -7 + sh, -65); }, '#c9a13e', 1.3, 1.4, 0.5); P(function (g) { g.moveTo(-8 + sh, -67); g.quadraticCurveTo(-17, -60, -21 + sway * 1.4, -47); g.lineTo(-16.5 + sway * 1.4, -50); g.lineTo(-13 + sway * 1.4, -46); g.quadraticCurveTo(-11, -57, -4 + sh, -64); }, '#a8822e', 1.3, 1.4, 0.5);
  // 어깨: 우리 맹주와 같은 풀빛 갑옷을 세 겹으로 덧댔다. 숨을 쉴 때마다 무겁게 오르내린다. 두 어깨 사이에 망토를 맨 사슬
  [-1, 1].forEach(function (d) { var X0 = d * 26 + sh * 1.7, Y0 = -60 - br; [[7, 11, 6.4, 5], [3.4, 5.4, 8.6, 6.4], [-1, 0, 10.6, 7.6]].forEach(function (k, n) { P(function (g) { g.ellipse(X0 + d * k[0], Y0 + k[1], k[2], k[3], d * 0.5, 0, PI2); }, ['#434f3a', '#505e46', '#5d6b50'][n], 1.5, 2.2, 0.8); S(function () { g.ellipse(X0 + d * k[0], Y0 + k[1], k[2] - 1.2, k[3] - 1.2, d * 0.5, d > 0 ? -0.7 : 2.1, d > 0 ? 1.1 : 3.9); }, '#c29c44', 1.1); }); });
  S(function () { g.moveTo(-17 + sh, -61); g.quadraticCurveTo(0, -52.5, 17 + sh, -61); }, INK, 2.8); g.setLineDash([2.2, 1.5]); S(function () { g.moveTo(-17 + sh, -61); g.quadraticCurveTo(0, -52.5, 17 + sh, -61); }, '#c9a548', 1.5); g.setLineDash([]);
  // 투구의 뒤통수
  P(function (g) { g.moveTo(-6, -64); g.lineTo(-6, -71); g.lineTo(6, -71); g.lineTo(6, -64); }, '#17112a', 1.3, 1, 0);
  P(function (g) { g.moveTo(-13, -88); g.lineTo(-13.4, -74); g.quadraticCurveTo(-12, -68.4, 0, -67.4); g.quadraticCurveTo(12, -68.4, 13.4, -74); g.lineTo(13, -88); }, '#3b3156', 1.6, 2.6, 0.8); g.fillStyle = '#a8863a'; g.fillRect(-12.8, -73.8, 25.6, 1.7); g.fillStyle = '#e4c266'; [-10, -5, 0, 5, 10].forEach(function (k) { g.beginPath(); g.arc(k, -77.4, 0.7, 0, PI2); g.fill(); }); S(function () { g.moveTo(0, -86); g.lineTo(0, -75); }, 'rgba(10,6,20,.6)', 0.9);
  // 기와지붕: 처마 끝이 들린다. 처마 밑에 막새 구슬
  P(function (g) { g.moveTo(-32, -96); g.quadraticCurveTo(-28, -88.6, -17, -87); g.quadraticCurveTo(0, -84.4, 17, -87); g.quadraticCurveTo(28, -88.6, 32, -96); g.quadraticCurveTo(22, -93, 15, -98); g.quadraticCurveTo(11, -101, 10, -106); g.lineTo(-10, -106); g.quadraticCurveTo(-11, -101, -15, -98); g.quadraticCurveTo(-22, -93, -32, -96); }, '#565080', 1.7, 2.6, 0.9);
  [-8, -4.8, -1.6, 1.6, 4.8, 8].forEach(function (k) { S(function () { g.moveTo(k * 0.92, -105); g.quadraticCurveTo(k * 1.2, -96, k * 2.1, -87.6 - Math.abs(k) * 0.12); }, 'rgba(24,18,46,.7)', 0.9); S(function () { g.moveTo(k * 0.92 + 0.8, -105); g.quadraticCurveTo(k * 1.2 + 0.9, -96, k * 2.1 + 1.1, -88 - Math.abs(k) * 0.12); }, 'rgba(158,150,206,.4)', 0.6); });
  [-15, -10, -5, 0, 5, 10, 15].forEach(function (k) { g.fillStyle = INK; g.beginPath(); g.arc(k, -85.8 - Math.abs(k) * 0.08, 1.9, 0, PI2); g.fill(); g.fillStyle = '#7a74a4'; g.beginPath(); g.arc(k, -85.9 - Math.abs(k) * 0.08, 1.25, 0, PI2); g.fill(); });
  P(function (g) { g.rect(-11.4, -109, 22.8, 4.2); }, '#6f6996', 1.4, 1.2, 0.7); [-1, 1].forEach(function (d) { S(function () { g.moveTo(d * 10.4, -108); g.bezierCurveTo(d * 16.5, -110, d * 16, -117, d * 11, -116.4); g.quadraticCurveTo(d * 7.6, -115.6, d * 9.4, -112.6); }, INK, 3.4); S(function () { g.moveTo(d * 10.4, -108); g.bezierCurveTo(d * 16.5, -110, d * 16, -117, d * 11, -116.4); g.quadraticCurveTo(d * 7.6, -115.6, d * 9.4, -112.6); }, '#7a74a4', 1.7); });
  g.restore();
}
function kingBackShot(g, W, H, T, still) {      // 하늘에서 내려다본 왕의 등. 저 앞에 열 사람이 콩알만 하게 섰다
  var zm = still ? 1.03 : 1 + 0.05 * sm(0, 2.2, T); g.save(); g.translate(W / 2, H * 0.6); g.scale(zm, zm); g.translate(-W / 2, -H * 0.6);
  var h = Math.min(H * 0.52, W * 0.92), x = W / 2, y = H * 0.85, i, q; g.drawImage(plate('kback', W, H, function (g) {      // 움직이지 않는 것은 한 번만 그린다
  var i, q, d = Math.min(2, window.devicePixelRatio || 1); ground(g, W, H, 0, '#0d0a1a', '#2a1f46');
  for (i = 0; i < 64; i++) { q = rnd(i * 9); g.fillStyle = 'rgba(' + (i % 2 ? '70,54,110' : '8,5,18') + ',.28)'; g.beginPath(); g.ellipse(rnd(i * 3) * W, q * H, 8 + q * 34, 2.4 + q * 8, 0, 0, PI2); g.fill(); }
  q = g.createLinearGradient(0, H * 0.06, 0, y); q.addColorStop(0, 'rgba(255,214,140,.2)'); q.addColorStop(0.5, 'rgba(150,90,220,.1)'); q.addColorStop(1, 'rgba(120,60,200,.06)'); g.fillStyle = q; for (i = 0; i < 4; i++) { g.globalAlpha = 0.4; g.beginPath(); g.moveTo(x - W * (0.2 + i * 0.025), 0); g.lineTo(x + W * (0.2 + i * 0.025), 0); g.lineTo(x + W * (0.3 + i * 0.03), H); g.lineTo(x - W * (0.3 + i * 0.03), H); g.fill(); } g.globalAlpha = 1;
  glow(g, x, H * 0.09, W * 0.5, '#ffc070', 0.34); for (i = 0; i < 40; i++) folk(g, x + (rnd(i * 3) - 0.5) * W * 0.8, H * (0.052 + rnd(i * 7) * 0.02), H * 0.014);
  for (i = 0; i < 10; i++) { var px = x + (i - 4.5) * W * 0.072, py = H * 0.115 + Math.pow((i - 4.5) / 4.5, 2) * H * 0.012; glow(g, px, py - H * 0.012, W * 0.05, WCOL[LINE[i]], 0.7); flag(g, px + 3, py, H * 0.04, LINE[i], 1, 0.2, 1); folk(g, px, py, H * 0.027); }
  // 양옆으로 길을 비킨 어스름: 가까울수록 크다
  for (i = 0; i < 30; i++) { var sd = i % 2 ? 1 : -1, r = Math.floor(i / 2) / 15, z = H * (0.05 + r * 0.075), by = H * (0.2 + Math.pow(r, 1.25) * 0.78), bx = x + sd * (W * (0.3 + r * 0.1) + (i % 4 < 2 ? 0 : z * 0.72)); g.globalAlpha = 0.5 + r * 0.5; g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(bx, by, z * 0.34, z * 0.08, 0, 0, PI2); g.fill(); put(g, fig('duskSoldier', 75 * d, { flip: sd > 0 }), bx, by, z); g.globalAlpha = 1; }
  g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.ellipse(x, y, h * 0.48, h * 0.075, 0, 0, PI2); g.fill();
  }), 0, 0, W, H);
  for (i = 0; i < 9; i++) { var a = (i - 4) * 0.1, f = still ? 0 : Math.sin(T * 5 + i * 1.7) * 0.05, l = h * (0.66 + 0.3 * rnd(i * 5) + f) * (1 - Math.abs(i - 4) * 0.07), fx = x + a * h * 1.05; q = g.createLinearGradient(0, y, 0, y - l * 1.25); q.addColorStop(0, 'rgba(122,48,210,0)'); q.addColorStop(0.16, 'rgba(122,48,210,.6)'); q.addColorStop(0.55, 'rgba(84,30,150,.4)'); q.addColorStop(1, 'rgba(60,20,120,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(fx - h * 0.1, y); g.quadraticCurveTo(fx - h * 0.07, y - l * 0.6, fx + a * h * 0.2, y - l * 1.25); g.quadraticCurveTo(fx + h * 0.08, y - l * 0.6, fx + h * 0.1, y); g.fill(); }      // 발밑에서 솟는 어두운 불길
  kingBack(g, x, y, h, still ? 0 : T);
  // 화면 끝에 걸린 날개 (이 등을 본 사람)
  g.save(); g.translate(-W * 0.03, H * 1.03); g.rotate(still ? 0 : Math.sin(T * 1.6) * 0.03); g.scale(W * 0.0042, W * 0.0042); [[-0.18, 92], [-0.4, 104], [-0.64, 104], [-0.9, 96], [-1.18, 82]].forEach(function (k, n) { g.save(); g.rotate(k[0]); DS.scene6kit.part(g, function (q) { q.beginPath(); q.moveTo(0, -9); q.quadraticCurveTo(k[1] * 0.6, -15, k[1], -3); q.quadraticCurveTo(k[1] * 0.62, 11, 0, 9); q.closePath(); }, n % 2 ? '#dfe8f6' : '#f2f6fd', { ln: 2.2, sd: 3, hl: 1 }); g.strokeStyle = 'rgba(90,108,150,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(8, 0); g.lineTo(k[1] * 0.86, -3); g.stroke(); g.restore(); }); g.restore();
  q = g.createRadialGradient(x, H * 0.5, H * 0.3, x, H * 0.5, H * 0.72); q.addColorStop(0, 'rgba(4,2,10,0)'); q.addColorStop(1, 'rgba(4,2,10,.66)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.restore();
}
// ───────── 닫히는 문틈: 얼굴 반쪽 (gap 1..0) ─────────
function halfFace(g, W, H, gap, T, still) {
  var m = Math.min(W, H * 0.8), w = m * 0.3 * gap, cx = W / 2, i, px = m * 1.02, y = H * 0.4; g.fillStyle = '#04030a'; g.fillRect(0, 0, W, H);
  g.save(); g.beginPath(); g.rect(cx - w, 0, w * 2, H); g.clip(); glow(g, cx, H * 0.4, m * 0.7, '#4a2a9a', 0.55); for (i = 0; i < 16; i++) { var ex = cx + (rnd(i * 5) - 0.5) * m * 0.8, ey = H * (0.12 + rnd(i * 3) * 0.6); g.fillStyle = 'rgba(236,230,255,.6)'; g.beginPath(); g.ellipse(ex - 4, ey, 2.4, 1.3, 0.3, 0, PI2); g.ellipse(ex + 4, ey, 2.4, 1.3, -0.3, 0, PI2); g.fill(); }
  g.drawImage(bust(LORD, Math.min(900, px * Math.min(2, window.devicePixelRatio || 1)), 1), cx - px * 0.56, y - px * 0.5 + (still ? 0 : Math.sin(T * 1.1) * 1.4), px, px); var fd = g.createLinearGradient(0, y + px * 0.02, 0, y + px * 0.34); fd.addColorStop(0, 'rgba(4,3,10,0)'); fd.addColorStop(1, 'rgba(4,3,10,1)'); g.fillStyle = fd; g.fillRect(cx - w, y + px * 0.02, w * 2, H); g.fillStyle = 'rgba(10,4,24,.24)'; g.fillRect(cx - w, 0, w * 2, H); g.restore();
  [-1, 1].forEach(function (d) {
    var x0 = cx + d * w; g.save(); g.beginPath(); g.rect(d < 0 ? 0 : x0, 0, d < 0 ? x0 : W - x0, H); g.clip(); var q = g.createLinearGradient(x0, 0, x0 + d * m * 0.6, 0); q.addColorStop(0, '#554a78'); q.addColorStop(0.12, '#2d2546'); q.addColorStop(1, '#130f22'); g.fillStyle = q; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(8,5,16,.55)'; for (i = 1; i < 7; i++) g.fillRect(x0 + d * m * 0.13 * i, 0, 2, H); g.fillStyle = '#6a5a34'; [0.14, 0.52, 0.86].forEach(function (k) { g.fillRect(d < 0 ? 0 : x0, H * k, W, H * 0.022); }); g.fillStyle = '#e0bd62'; [0.14, 0.52, 0.86].forEach(function (k) { for (i = 0; i < 7; i++) { g.beginPath(); g.arc(x0 + d * m * (0.05 + i * 0.13), H * (k + 0.011), 2.6, 0, PI2); g.fill(); } });
    g.restore(); g.fillStyle = 'rgba(240,228,255,.75)'; g.fillRect(x0 - 1, 0, 2, H);
  });
  if (!still && gap > 0.02) { g.fillStyle = 'rgba(190,178,220,.5)'; for (i = 0; i < 16; i++) { q = (T * (0.3 + rnd(i) * 0.4) + rnd(i * 3)) % 1; g.fillRect(cx + (i % 2 ? 1 : -1) * (w + 2 + rnd(i * 7) * 10), q * H, 1.8, 1.8); } var q; }      // 문이 돌을 긁어 떨어지는 가루
}

// ───────── 빛의 탑과 열 고리 ─────────
var KIT = DS.scene6kit; function KM(a, b, k) { return KIT.mix(a, b, cl(k)); }
function towerC(a, day) { return [KM('#1c1a36', KM('#4a4a80', '#4a5a78', day), a), KM('#3a3850', KM('#b4b4d8', '#c4ccd8', day), a), KM('#5a5670', '#fff6e2', a)]; }
function tower(g, x, y, h, a, T, day, mk) {      // a 불빛 0~1 · day 낮 0~1 · mk 0 = 고리에 감긴 옛 탑(창도 전망대도 없다) → 1 = 본편의 한빛탑 (scene6.js hanbit)
  day = day || 0; mk = mk == null ? 1 : cl(mk); glow(g, x, y - h * 0.5, h * 0.62, '#ffe39a', 0.3 * a * (1 - day * 0.7)); var C0 = towerC(a, day);
  if (mk < 1) { KIT.hanbit(g, x, y, h, { c: C0, plain: 1, nodish: 1, beacon: a > 0.5 ? '#ffd890' : null }); if (a > 0.3) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.34 * a * (1 - mk) * (1 - day * 0.5); var q = g.createLinearGradient(x - h * 0.04, 0, x + h * 0.04, 0); q.addColorStop(0, 'rgba(255,226,150,0)'); q.addColorStop(0.5, 'rgba(255,236,180,1)'); q.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = q; g.fillRect(x - h * 0.04, y - h * 0.98, h * 0.08, h * 0.98); g.restore(); } }
  if (mk > 0) { g.save(); g.globalAlpha *= mk; KIT.hanbit(g, x, y, h, { c: C0, win: a > 0.5 ? KM('#ffe6a8', '#8fb4c8', day * 0.8) : null, beacon: a > 0.5 ? '#ff6a5a' : null }); g.restore(); }
}
// 고리 열이 탑을 감는다: 맨 아래 것부터 차례로 꿰여 내려와 조인다. 다섯째(가운데의 넓은 것)가 훗날의 전망대 자리, 그 위의 다섯은 원뿔의 마디가 된다
//   고리마다 제 세계를 담은 구슬이 하나씩 좌우로 엇갈려 달려 있다. 자리는 언제나 같다: 봉인하던 밤, 날마다 온 문 앞, 이천 년, 오늘
var RU = [0.07, 0.155, 0.24, 0.325, 0.522, 0.605, 0.672, 0.735, 0.793, 0.846];
function halfW(u) { u *= 1000; if (u < 470) return 44 + 134 * Math.pow(1 - u / 470, 1.75); if (u < 566) return 50; if (u < 846) return mixN(50, 17, (u - 566) / 280); return 14; }
function boundAt(i, x, y, h, o) {      // 고리 하나의 자리. o.p(i) 0 = 아직 하늘의 별(o.from) → 1 = 탑에 감겼다 · o.sq(i) 조이는 떨림
  o = o || {}; var w = (halfW(RU[i]) * 1.14 + (i === 4 ? 92 : i > 4 ? 52 : 36)) / 1000 * h, sd = i % 2 ? 1 : -1, p = o.p ? cl(o.p(i)) : 1, br = h * (i > 4 ? 0.029 : 0.036), R = { i: i, sd: sd, p: p, x: x, y: y - RU[i] * h, rx: w * (o.sq ? o.sq(i) : 1), open: 1, k: 1 }; R.ry = R.rx * 0.25;
  if (p < 1) { var f = o.from(i), e1 = sm(0, 0.42, p), e2 = sm(0.3, 1, p); R.open = sm(0.14, 0.46, p); R.x = mixN(f.x, x, e1); R.y = mixN(f.y, R.y, e2) - Math.sin(Math.PI * cl(p / 0.5)) * h * 0.02; R.rx = mixN(f.r, w * (1 + 0.7 * (1 - sm(0.62, 1, p))), R.open); R.ry = R.rx * mixN(1, 0.25, R.open); br = mixN(f.r, br, R.open); }
  R.bx = R.x + sd * R.rx * 0.84 * R.open; R.by = R.y + R.ry * 0.54 * R.open; R.br = br; return R;
}
function boundHoop(g, R, h, o, front) { var a = (o.a ? o.a(R.i) : 1) * R.open; if (a <= 0.01) return; var m = o.metal || 0, col = KM(KM(WCOL[LINE[R.i]], '#ffe6ae', 0.82), '#b98f4c', m), w = h * (R.i === 4 ? 0.026 : 0.0165); g.save(); g.globalAlpha = a; KIT.hoop(g, R.x, R.y, R.rx, R.ry, '#120c1c', w * 1.7, false, front); g.restore(); g.save(); g.globalAlpha = a; g.beginPath(); g.ellipse(R.x, R.y, R.rx, R.ry, 0, front ? 0 : Math.PI, front ? Math.PI : PI2); g.lineCap = 'round'; g.strokeStyle = '#120c1c'; g.lineWidth = w * 1.7; g.stroke(); if (o.glow !== 0) { g.globalCompositeOperation = 'lighter'; g.strokeStyle = ca(col, 0.2 * (o.glow == null ? 1 : o.glow)); g.lineWidth = w * 4.4; g.stroke(); g.globalCompositeOperation = 'source-over'; } g.strokeStyle = front ? col : KM(col, '#1a1430', 0.4); g.lineWidth = w; g.stroke(); g.beginPath(); g.ellipse(R.x, R.y - w * 0.24, R.rx, R.ry, 0, front ? 0.25 : Math.PI + 0.3, front ? Math.PI - 0.25 : PI2 - 0.3); g.strokeStyle = ca(front ? '#fffbe8' : '#ffffff', front ? 0.85 - m * 0.4 : 0.25); g.lineWidth = w * 0.3; g.stroke(); g.restore(); }
function boundBead(g, R, T, still, o) {
  var i = R.i, a = o.bead ? o.bead(i) : 1, r = R.br; if (a <= 0.01) return; g.save(); g.globalAlpha = a; var L = o.lit ? o.lit(i) : 1; orb(g, R.bx, R.by, r, LINE[i], L, o.show ? o.show(i) : 1, true); g.globalAlpha = a;
  if (o.turn && !still) { var sp = 0.5 + ((i * 7) % 10) * 0.42, q = T * sp + i, d = 0.5 + 0.5 * Math.cos(q); g.save(); g.beginPath(); g.arc(R.bx, R.by, r * 0.96, 0, PI2); g.clip(); g.fillStyle = 'rgba(8,8,34,' + (0.66 * d).toFixed(3) + ')'; g.fillRect(R.bx - r, R.by - r, r * 2, r * 2); g.fillStyle = 'rgba(255,250,220,' + (0.9 * (1 - d)).toFixed(3) + ')'; g.beginPath(); g.arc(R.bx + Math.sin(q) * r * 0.72, R.by - Math.cos(q) * r * 0.34 - r * 0.2, r * 0.15, 0, PI2); g.fill(); g.restore(); }      // 세계마다 해가 다른 빠르기로 뜨고 진다
  var b = o.blue ? o.blue(i) : 0; if (b > 0) { var f = still ? 0 : Math.sin(T * 7 + i * 2) * 0.12; glow(g, R.bx, R.by, r * 4, '#4fb4ff', 0.6 * b); g.fillStyle = ca('#7fd0ff', b); flame(g, R.bx, R.by + r * 0.72, r * 1.05 * b, f); g.fillStyle = ca('#eefaff', b); flame(g, R.bx, R.by + r * 0.68, r * 0.56 * b, f); }
  g.restore();
}
function bound(g, x, y, h, T, still, o) {      // o.body(g) 탑 · o.between(g, 자리들) 뒤 고리와 앞 고리 사이(줄다리기의 줄) · o.hit(i) 방금 잠긴 번쩍임 0~1
  var R = [], i; for (i = 0; i < 10; i++) R.push(boundAt(i, x, y, h, o)); R.forEach(function (r) { boundHoop(g, r, h, o, false); }); o.body(g); if (o.between) o.between(g, R); R.forEach(function (r) { boundHoop(g, r, h, o, true); });
  if (o.hit) R.forEach(function (r) { var k = o.hit(r.i); if (k <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = ca('#fff6d0', k); g.lineWidth = h * 0.02 * k + 0.6; g.beginPath(); g.ellipse(r.x, r.y, r.rx * (1.5 - 0.5 * k), r.ry * (1.5 - 0.5 * k), 0, 0, PI2); g.stroke(); g.restore(); glow(g, r.x, r.y, r.rx * 1.9, WCOL[LINE[r.i]], 0.5 * k); });
  R.forEach(function (r) { boundBead(g, r, T, still, o); }); return R;
}
function crane(g, x, y, h, d, T, still) {      // 고리에 유리를 두르던 기중기
  var j = still ? 0 : Math.sin(T * 0.9 + d) * h * 0.03, i; g.strokeStyle = '#2a2230'; g.lineCap = 'round'; g.lineWidth = Math.max(1.6, h * 0.016); g.beginPath(); g.moveTo(x - h * 0.02, y); g.lineTo(x - h * 0.02, y - h); g.moveTo(x + h * 0.02, y); g.lineTo(x + h * 0.02, y - h); g.moveTo(x - d * h * 0.16, y - h * 0.98); g.lineTo(x + d * h * 0.5, y - h * 0.98); g.moveTo(x, y - h * 1.08); g.lineTo(x + d * h * 0.46, y - h * 0.98); g.moveTo(x, y - h * 1.08); g.lineTo(x - d * h * 0.16, y - h * 0.98); g.stroke();
  g.lineWidth = Math.max(0.8, h * 0.007); g.strokeStyle = '#e8a03c'; g.beginPath(); for (i = 0; i < 12; i++) { var q = y - h * i / 12; g.moveTo(x - h * 0.02, q); g.lineTo(x + h * 0.02, q - h / 12); } g.stroke(); g.strokeStyle = '#2a2230'; g.beginPath(); g.moveTo(x + d * h * 0.4 + j, y - h * 0.98); g.lineTo(x + d * h * 0.4 + j, y - h * 0.8); g.stroke(); g.fillStyle = 'rgba(190,232,244,.9)'; g.fillRect(x + d * h * 0.4 + j - h * 0.035, y - h * 0.8, h * 0.07, h * 0.05); g.strokeRect(x + d * h * 0.4 + j - h * 0.035, y - h * 0.8, h * 0.07, h * 0.05); g.fillStyle = '#4a3c48'; g.fillRect(x - d * h * 0.17 - h * 0.03, y - h * 0.98, h * 0.06, h * 0.06);
}
function flame(g, x, y, s, f) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - s * 1.1, y, x - s * 0.9, y - s * 1.1, x + s * f, y - s * 2); g.bezierCurveTo(x + s * 0.9, y - s * 1.1, x + s * 1.1, y, x, y); g.fill(); }

// ───────── 날마다 왔다: 같은 자리, 같은 각도 ─────────
//   DAYS = [시작, 끝, 철, 온 사람, 늙은 만큼]. 철: 0 가을 1 겨울 2 봄 3 여름
var DAYS = [[0, 8.6, 0, LINE, 0], [8.6, 11.4, 1, LINE, 0], [11.4, 14.2, 2, LINE, 0], [14.2, 17, 3, LINE, 1], [17, 20, 0, ['pike', 'cav', 'mar', 'inf', 'cle', 'mon', 'fly', 'mag', 'sha'], 1], [20, 23, 1, ['pike', 'inf', 'cle', 'mon', 'mag', 'sha'], 1], [23, 27, 2, ['pike'], 1], [27, 37, 0, [], 1]];
var HALF = { pike: [-0.13, 0], mar: [-0.24, 0.02], cav: [-0.35, 0], inf: [-0.18, 0.045], cle: [-0.31, 0.05], mon: [0.13, 0], fly: [0.24, 0.02], arc: [0.35, 0], mag: [0.18, 0.045], sha: [0.31, 0.05] };
function daysOf(T) { for (var i = 0; i < DAYS.length; i++) if (T < DAYS[i][1]) return i; return DAYS.length - 1; }
function days(g, W, H, T, still) {
  var n = daysOf(T), D = DAYS[n], t = T - D[0], dur = D[1] - D[0], m = Math.min(W, H * 0.66), cx = W / 2, y = H * 0.665, th = H * 0.38, gw = m * 0.115, gh = H * 0.17, s = D[2], i, night = n === 7 ? sm(2.4, 4.2, t) : 0;
  var day = n === 0 ? sm(0, 5, t) : 1 - night, noon = n === 0 ? sm(1, 7, t) : 1, S = [['#b9683e', '#ffcf9a'], ['#8fa4bc', '#dfe8f0'], ['#86bfe0', '#fbe6ea'], ['#4f9fd0', '#e8f4d0']][s];
  sky(g, W, H, [[0, mixC('#080818', mixC('#5a5a94', S[0], noon), day)], [0.66, mixC('#2a2048', mixC('#ff9a5a', S[1], noon * 0.8), day)], [1, '#201a30']]);
  if (day < 0.6) { g.globalAlpha = 1 - day / 0.6; g.drawImage(nightPlate(W, H), 0, 0, W, H); g.globalAlpha = 1; }
  var su = n === 0 ? t / 9 : t / dur, sx = W * (0.08 + 0.84 * su), sy = H * (0.6 - Math.sin(Math.PI * cl(su * 0.94 + 0.03)) * 0.5); if (night < 1) { glow(g, sx, sy, m * 0.5, '#fff0b0', 0.7 * (1 - night)); g.fillStyle = ca('#fffbe6', (1 - night)); g.beginPath(); g.arc(sx, sy, m * 0.045, 0, PI2); g.fill(); }
  var E = eyeAt(W, H); if (night > 0) eyes(g, E.x, H * 0.075, 1.5, 0.75 * night);
  g.fillStyle = mixC('#1b1630', s === 1 ? '#a8b4c4' : '#6a5a80', day * 0.8); g.beginPath(); g.moveTo(0, y - H * 0.07); g.lineTo(W * 0.16, y - H * 0.13); g.lineTo(W * 0.34, y - H * 0.06); g.lineTo(W * 0.66, y - H * 0.06); g.lineTo(W * 0.86, y - H * 0.12); g.lineTo(W, y - H * 0.07); g.lineTo(W, y); g.lineTo(0, y); g.fill();
  bound(g, cx, y - gh * 0.98, th, T, still, { body: function (q) { tower(q, cx, y - gh * 0.98, th, 1, T, day * 0.75, 0); }, glow: 0.35 + 0.65 * Math.max(night, 1 - day), lit: function () { return 0.6 + 0.4 * night; }, show: function () { return 1; }, turn: true, blue: n === 7 ? function (i) { return sm(5 + i * 0.3, 5.5 + i * 0.3, t); } : null });
  // 성벽과 닫힌 문
  var wl = mixC('#241d38', s === 1 ? '#8f92a6' : '#8b7f98', day * 0.75), wd = mixC('#17122a', '#5a5070', day * 0.7); g.fillStyle = wd; g.fillRect(0, y - gh * 0.62, W, gh * 0.62); g.fillStyle = wl; g.fillRect(0, y - gh * 0.6, W, gh * 0.08); for (i = 0; i * 20 < W; i++) g.fillRect(i * 20, y - gh * 0.68, 12, gh * 0.09);
  g.fillStyle = 'rgba(10,6,20,.3)'; for (i = 0; i < 5; i++) for (var j = 0; j * 34 < W + 34; j++) g.fillRect(j * 34 + (i % 2) * 17, y - gh * 0.5 + i * gh * 0.1, 1.2, gh * 0.1);
  g.fillStyle = '#120e1f'; g.fillRect(cx - gw * 1.4, y - gh * 1.02, gw * 2.8, gh * 1.02); g.fillStyle = wl; g.fillRect(cx - gw * 1.34, y - gh, gw * 0.3, gh); g.fillRect(cx + gw * 1.04, y - gh, gw * 0.3, gh); g.fillRect(cx - gw * 1.44, y - gh * 1.06, gw * 2.88, gh * 0.1);
  g.fillStyle = mixC('#2a2342', '#6a5c86', day * 0.6); g.fillRect(cx - gw, y - gh * 0.94, gw * 2, gh * 0.94); g.fillStyle = '#120e1f'; g.fillRect(cx - 0.8, y - gh * 0.94, 1.6, gh * 0.94); for (i = 1; i < 5; i++) { g.fillRect(cx - gw + gw * i / 5, y - gh * 0.94, 0.8, gh); g.fillRect(cx + gw * i / 5, y - gh * 0.94, 0.8, gh); } g.fillStyle = '#a8863e'; g.fillRect(cx - gw, y - gh * 0.76, gw * 2, 2.6); g.fillRect(cx - gw, y - gh * 0.2, gw * 2, 2.6);
  var G = [['#8a6a4a', '#4a3630'], ['#e6ecf4', '#a8b4c8'], ['#7aa86a', '#4a6a4a'], ['#6a9a4a', '#3a5a38']][s]; ground(g, W, H, y, mixC('#1c1630', G[0], day * 0.85), mixC('#0a0812', G[1], day * 0.8)); g.fillStyle = 'rgba(90,70,60,' + (0.36 * day) + ')'; g.beginPath(); g.moveTo(cx - gw, y); g.lineTo(cx + gw, y); g.lineTo(cx + gw * 3.4, H); g.lineTo(cx - gw * 3.4, H); g.fill();      // 날마다 밟아 난 길
  if (s === 1) { g.fillStyle = 'rgba(244,248,255,.95)'; for (i = 0; i * 20 < W; i++) g.fillRect(i * 20 - 1, y - gh * 0.7, 14, 3); g.fillRect(cx - gw * 1.46, y - gh * 1.085, gw * 2.92, 4); }
  if (s === 2 && n !== 0) for (i = 0; i < 40; i++) { g.fillStyle = i % 3 ? '#ffd3e0' : '#fff6c8'; g.fillRect(rnd(i * 3) * W, y + 6 + rnd(i * 7) * (H - y - 10), 3, 3); }
  // 사람들
  var fs = Math.min(W * 0.215, H * 0.115), old = D[4], wk = n === 0 ? 1.6 : 0.7, pre = t < wk ? 1 - t / wk : 0, post = t > dur - 0.55 && n !== 7 ? (t - dur + 0.55) / 0.55 : 0, alone = D[3].length === 1; if (still) { pre = 0; post = 0; }
  D[3].slice().sort(function (a, b) { return HALF[a][1] - HALF[b][1]; }).forEach(function (c, k) {
    var P = HALF[c], sd = P[0] < 0 ? 1 : -1, x = cx + P[0] * m * 0.98 - sd * (pre * m * 0.5 + post * m * 0.1), yy = y + P[1] * H + H * 0.018, hit = !still && pre === 0 && knock(T, n, k), pose = hit ? 'atk' : '', st = pre > 0 ? 1 + (Math.floor(T * 6 + k) % 2) : 0, sh = alone ? fs * 1.06 : fs; if (alone) x = cx - m * 0.12 - pre * m * 0.42;
    g.globalAlpha = 1 - post; g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(x, yy, sh * 0.3, sh * 0.06, 0, 0, PI2); g.fill();
    if (alone) { g.strokeStyle = '#0e0b16'; g.lineWidth = 4.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x + sh * 0.3, yy - sh * 0.42); g.lineTo(x + sh * 0.37, yy); g.stroke(); g.strokeStyle = '#8a6a44'; g.lineWidth = 2.4; g.stroke(); }      // 지팡이 하나
    put(g, fig(DS.prologueFigName ? DS.prologueFigName(c, old) : DS.lookName(c, 10), Math.min(260, sh * Math.min(2, window.devicePixelRatio || 1)), { pose: pose, step: st, flip: sd < 0 }), x + (hit ? sd * 2 : 0), yy, sh); g.globalAlpha = 1;
    if (hit) { g.strokeStyle = 'rgba(255,240,200,.7)'; g.lineWidth = 1.6; g.beginPath(); g.arc(cx + P[0] * m * 0.4, y - gh * 0.3, 5, 0, PI2); g.stroke(); }
  });
  // 철마다 내리는 것
  if (n !== 0 && !night) for (i = 0; i < (s === 3 ? 0 : 60); i++) { var q = still ? rnd(i) : (T * (0.12 + rnd(i) * 0.14) + rnd(i * 3)) % 1, px = (rnd(i * 5) + Math.sin(T * 0.8 + i) * 0.03) * W; g.fillStyle = s === 1 ? 'rgba(255,255,255,.9)' : s === 2 ? 'rgba(255,206,222,.95)' : 'rgba(226,130,60,.9)'; g.beginPath(); if (s === 1) g.arc(px, q * H, 1.6 + rnd(i) * 1.4, 0, PI2); else g.ellipse(px, q * H, 3.2, 1.9, T + i, 0, PI2); g.fill(); }
  if (n > 0 && !still) { var fa = t < 0.35 ? 1 - t / 0.35 : 0; if (fa > 0) { g.fillStyle = ca('#0b0916', 0.5 * fa); g.fillRect(0, 0, W, H); } }
}
function knock(T, n, k) { if (n === 7) return false; var p = n === 6 ? 1.35 : 0.72; return ((T * 1 + k * 0.11) % p) < 0.2; }

// ───────── 이천 년 · 오늘 밤 ─────────
function mountains(g, W, y, H, c1, c2) { g.fillStyle = c1; g.beginPath(); g.moveTo(0, y); [[0, 0.1], [0.1, 0.16], [0.2, 0.09], [0.32, 0.18], [0.44, 0.1], [0.56, 0.14], [0.7, 0.19], [0.82, 0.1], [0.92, 0.15], [1, 0.08]].forEach(function (p) { g.lineTo(W * p[0], y - H * p[1]); }); g.lineTo(W, y); g.fill(); g.fillStyle = c2; g.beginPath(); g.moveTo(0, y); g.lineTo(0, y - H * 0.05); g.quadraticCurveTo(W * 0.2, y - H * 0.11, W * 0.4, y - H * 0.05); g.quadraticCurveTo(W * 0.65, y - H * 0.1, W, y - H * 0.04); g.lineTo(W, y); g.fill(); }
function tent(g, x, y, s) { g.fillStyle = '#e6ad6c'; g.strokeStyle = '#1a1224'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(x - s * 0.6, y); g.lineTo(x, y - s * 0.8); g.lineTo(x + s * 0.6, y); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#2a1c24'; g.beginPath(); g.moveTo(x - s * 0.16, y); g.lineTo(x, y - s * 0.62); g.lineTo(x + s * 0.18, y); g.fill(); }
function cottage(g, x, y, s, i) { g.fillStyle = '#e8d6b4'; g.fillRect(x - s * 0.45, y - s * 0.42, s * 0.9, s * 0.42); g.fillStyle = '#4a3428'; g.fillRect(x - s * 0.08, y - s * 0.32, s * 0.2, s * 0.32); g.fillStyle = '#ffd98a'; g.fillRect(x - s * 0.36, y - s * 0.3, s * 0.18, s * 0.15); g.fillStyle = i % 3 ? '#c9974e' : '#3a4a66'; g.strokeStyle = '#1a1224'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - s * 0.62, y - s * 0.38); g.quadraticCurveTo(x - s * 0.34, y - s * 0.86, x, y - s * 0.88); g.quadraticCurveTo(x + s * 0.34, y - s * 0.86, x + s * 0.62, y - s * 0.38); g.closePath(); g.fill(); g.stroke(); }
function cityRow(g, W, y, H, seed, col, lit, hmax) { var x = -6, n = 0; while (x < W + 6) { var w = W * 0.045 + rnd(seed + n) * W * 0.05, h = H * (0.03 + rnd(seed * 3 + n * 7) * hmax); g.fillStyle = col; g.fillRect(x, y - h, w, h); if (lit > 0) for (var j = 0; j * 7 < h - 7; j++) for (var i = 0; i * 5 + 5 < w; i++) if (rnd(seed + n * 31 + j * 5 + i) > 0.42) { g.fillStyle = ca((i + j + n) % 6 ? '#ffd98a' : '#bfe6ff', lit * 0.9); g.fillRect(x + 3 + i * 5, y - h + 4 + j * 7, 2.2, 3.4); } x += w + 1.6; n++; } }
function river(g, W, H, y, c1, c2, T, still, lit) { ground(g, W, H, y, c1, c2); for (var i = 0; i < 70; i++) { var q = rnd(i * 7), yy = y + 5 + q * q * (H - y), x = ((rnd(i * 3) * W + (still ? 0 : T * (6 + q * 18))) % (W + 40)) - 20; g.fillStyle = i % 4 ? 'rgba(200,232,250,.26)' : ca('#ffd98a', 0.3 * lit); g.fillRect(x, yy, 7 + q * 24, 1.2 + q); } }
function bridge(g, W, y, s, k) { if (k <= 0) return; var w = W * k; g.fillStyle = '#1b2238'; g.fillRect(0, y, w, s * 0.09); g.strokeStyle = '#e06a62'; g.lineWidth = s * 0.05; for (var i = 0; i < 3; i++) { var x0 = W * (0.02 + i * 0.33), x1 = x0 + W * 0.3; if (x1 > w + 2) break; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y - s * 0.95, x1, y); g.stroke(); g.lineWidth = 1; g.strokeStyle = '#cfd8ee'; for (var j = 1; j < 9; j++) { var q = j / 9; g.beginPath(); g.moveTo(mixN(x0, x1, q), y); g.lineTo(mixN(x0, x1, q), y - s * 0.95 * 2 * q * (1 - q)); g.stroke(); } g.strokeStyle = i ? '#6fb0ea' : '#ffb45a'; g.lineWidth = s * 0.05; } g.fillStyle = '#141a2c'; for (i = 0; i < 7; i++) if (W * i / 6 <= w) g.fillRect(W * i / 6 - 3, y + s * 0.08, 6, s * 0.22); }
var NOW = 32.5;
function years(g, W, H, T, still) {      // T 0..32.5 이천 년 (글 다섯 줄 · 한 줄에 6.5초) · 그 뒤는 오늘 밤
  var now = T >= NOW, t2 = T - NOW, y = H * 0.66, hh = H * 0.4, e = [sm(5.9, 7.1, T), sm(12.4, 13.8, T), sm(15.4, 17.6, T), sm(31, 32.9, T)], mk = sm(21.4, 25.4, T), i, m = Math.min(W, H * 0.7), dt = still ? 0.4 : (T * 0.34) % 1, sun = 0.5 + 0.5 * Math.cos(dt * PI2), lit = now ? 1 : 0.25 + 0.5 * (1 - sun);
  var A = [['#3f7cae', '#ffd9a0'], ['#3f8cc4', '#ffe9b0'], ['#5a4a90', '#ff9a68'], ['#0c1230', '#6a5a94']], k = e[3] > 0 ? 3 : e[1] > 0 ? 2 : e[0] > 0 ? 1 : 0, f = [1, e[0], e[1], e[3]][k], a0 = A[Math.max(0, k - 1)], a1 = A[k], nt = (1 - sun) * 0.75 * (1 - e[3]);
  sky(g, W, H, [[0, mixC(mixCx(a0[0], a1[0], f), '#0a0c24', nt)], [0.66, mixC(mixCx(a0[1], a1[1], f), '#2a2450', nt)], [1, '#141a30']]); if (nt > 0.1 || e[3] > 0) { g.globalAlpha = Math.max(nt, e[3]) * 0.8; g.drawImage(nightPlate(W, H), 0, 0, W, H); g.globalAlpha = 1; }
  if (!now) { var sx = W * (0.5 + 0.56 * Math.sin(dt * PI2)), sy = H * (0.46 - 0.34 * Math.cos(dt * PI2)); if (sy < y) { glow(g, sx, sy, m * 0.36, '#fff0b8', 0.6 * sun); g.fillStyle = ca('#fffbe8', sun); g.beginPath(); g.arc(sx, sy, m * 0.036, 0, PI2); g.fill(); } }      // 해가 몇 번이고 지나간다
  var E = eyeAt(W, H); eyes(g, E.x, H * 0.075, 1.5, 0.85);      // 이천 년 내내 같은 자리
  if (now) skyCrack(g, W, H, sm(4.2, 6.6, t2), T, still);
  mountains(g, W, y, H, mixC('#5a5a86', '#12162c', Math.max(nt, e[3] * 0.9)), mixC('#2e5a5e', '#0c1424', Math.max(nt, e[3] * 0.9)));
  if (e[2] > 0) { g.globalAlpha = e[2]; cityRow(g, W, y + 2 + (1 - e[2]) * 30, H, 11, mixC('#4a5a84', '#141a34', e[3]), 0.35 + 0.65 * lit, 0.075); g.globalAlpha = 1; }
  var bl = now && !still ? (t2 > 1.4 && t2 < 1.75) || (t2 > 2.4 && t2 < 2.8) ? 0.12 : 1 : 1, wake = !now ? 0 : bl < 1 ? 1 : still ? 0.5 * sm(4.2, 6.6, t2) : sm(4.4, 7, t2) * (0.42 + 0.16 * Math.sin(T * 3)), tx = W / 2, work = sm(19.6, 20.6, T) * (1 - sm(25, 26, T));
  // 불이 깜빡이는 사이, 그리고 하늘에 금이 간 뒤에는 묻혀 있던 고리 열이 비친다
  if (work > 0) { g.globalAlpha = work; crane(g, tx - hh * 0.36, y + 2, hh * 0.76, 1, T, still); crane(g, tx + hh * 0.38, y + 2, hh * 0.68, -1, T, still); g.globalAlpha = 1; }
  bound(g, tx, y + 2, hh, T, still, { metal: now ? 0 : sm(4, 15, T) * 0.85, glow: now ? wake : 1 - 0.8 * sm(3, 14, T), body: function (q) { tower(q, tx, y + 2, hh, bl, T, 0.15 * sun * (now ? 0 : 1), mk); },
    sq: function (i) { return now ? 1 : i > 4 ? mixN(1, 0.62, mk) : i === 4 ? mixN(1, 1.04, mk) : mixN(1, 0.8, mk); }, a: function (i) { return now ? wake : i === 4 ? 1 - sm(0.6, 1, mk) : 1 - sm(0.35, 0.85, mk); },
    lit: function () { return now ? wake : 1; }, show: function () { return 1; }, bead: function (i) { return now ? wake : 1 - sm(0.12 + i * 0.05, 0.4 + i * 0.05, mk); }, turn: true, blue: function (i) { return now ? 0.7 * wake : 0.5; } });
  if (work > 0) { g.globalAlpha = work * 0.8; g.strokeStyle = '#c98a3c'; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 9; i++) { var wx = tx + (i - 4) * hh * 0.036; g.moveTo(wx, y - hh * 0.43); g.lineTo(wx, y - hh * 0.6); } for (i = 0; i < 4; i++) { g.moveTo(tx - hh * 0.15, y - hh * (0.44 + i * 0.05)); g.lineTo(tx + hh * 0.15, y - hh * (0.44 + i * 0.05)); } g.stroke(); g.globalAlpha = 1; for (i = 0; i < 3; i++) if (!still && Math.sin(T * 9 + i * 2.1) > 0.55) glow(g, tx + (i - 1) * hh * 0.1, y - hh * (0.5 + 0.03 * i), hh * 0.05, '#fff0b0', 0.9 * work); }      // 발판과 용접 불꽃
  if (e[2] > 0) { g.globalAlpha = e[2]; cityRow(g, W, y + H * 0.045 + (1 - e[2]) * 40, H, 29, mixC('#33406a', '#0c1126', e[3]), 0.35 + 0.65 * lit, 0.05); g.globalAlpha = 1; }
  if (e[2] < 1) { var bk = mixC('#5f7a50', '#16203a', nt); g.fillStyle = bk; g.fillRect(0, y - 1, W, H * 0.045); g.fillStyle = 'rgba(255,240,200,.12)'; g.fillRect(0, y - 1, W, 2); }
  river(g, W, H, y + H * 0.04, mixC('#4f93b0', '#1a2350', Math.max(nt, e[3])), mixC('#1f4468', '#070a1c', Math.max(nt, e[3])), T, still, lit);
  var bY = H * 0.765, s = Math.min(W * 0.13, H * 0.07); if (e[0] < 1) { g.globalAlpha = 1 - e[0]; bank(g, W, bY, H, '#6a7a4a'); for (i = 0; i < 10; i++) tent(g, W * (0.05 + i * 0.1), bY + (i % 3) * s * 0.24, s * 0.9); [0.2, 0.52, 0.83].forEach(function (q) { glow(g, W * q, bY + s * 0.36, s * 1.4, '#ff9a3c', 0.5); g.fillStyle = '#ffcf6a'; flame(g, W * q, bY + s * 0.42, s * 0.2, still ? 0 : Math.sin(T * 9) * 0.2); }); g.globalAlpha = 1; }
  if (e[0] > 0 && e[2] < 1) { g.globalAlpha = e[0] * (1 - e[2]); bank(g, W, bY, H, '#5f7a44'); for (i = 0; i < 21; i++) cottage(g, W * (0.02 + ((i * 0.09) % 1.0)), bY + (i / 7 | 0) * s * 0.44 + (i % 3) * s * 0.1, s * (0.74 + (i / 7 | 0) * 0.16), i); g.globalAlpha = 1; }
  if (e[1] > 0) bridge(g, W, y + H * 0.085, s, still ? 1 : sm(12.8, 16.6, T));
  if (e[2] > 0) { g.globalAlpha = e[2]; bank(g, W, H * 0.835, H, mixC('#2c3a4a', '#0a0e1e', e[3])); cityRow(g, W, H * 0.862 + (1 - e[2]) * 50, H, 53, mixC('#22304c', '#0a0e20', e[3]), 0.3 + 0.7 * lit, 0.06); g.fillStyle = mixC('#1c2636', '#070a16', e[3]); g.fillRect(0, H * 0.86, W, H); g.globalAlpha = 1; }
  if (now) { drops(g, W, H, y + H * 0.06, cl((t2 - 6) / 3), T); faller(g, W, H, t2, T, still); }
}
function mixCx(a, b, k) { a = rgb(a); b = rgb(b); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * k).toString(16)).slice(-2); }).join(''); }
function bank(g, W, y, H, c) { g.fillStyle = c; g.beginPath(); g.moveTo(0, y - H * 0.012); g.quadraticCurveTo(W * 0.4, y - H * 0.03, W, y - H * 0.008); g.lineTo(W, H); g.lineTo(0, H); g.fill(); }
var CR = [[-1.35, 0.17, 1.5], [1.75, 0.2, 1.7], [-0.45, 0.1, 0.8], [0.35, 0.12, 0.9], [2.65, 0.13, 0.9], [-2.3, 0.12, 0.8], [3.5, 0.08, 0.6]];      // 가지마다 [방향, 길이, 굵기]: 유리에 돌이 맞은 것처럼 한 점에서 갈라진다
function skyCrack(g, W, H, k, T, still) {      // 하늘에 금이 간다
  if (k <= 0) return; var cx = W * 0.71, cy = H * 0.2, m = Math.min(W * 1.5, H), L = [];
  CR.forEach(function (b, n) { var pts = [[cx, cy]], N = 7, q = cl(k * 1.5 - n * 0.07), x = cx, y = cy; for (var i = 1; i <= N; i++) { if (i / N > q + 0.01) break; var a = b[0] + (rnd(n * 17 + i * 3) - 0.5) * 1.5, l = m * b[1] / N; x += Math.cos(a) * l; y += Math.sin(a) * l; pts.push([x, y]); } L.push([pts, b[2] * m * 0.0085 * k]); });
  glow(g, cx, cy, m * 0.3, '#9ad8ff', 0.5 * k); g.lineJoin = 'round'; g.lineCap = 'round';
  function run(grow, col) { L.forEach(function (c) { var P = c[0], n = P.length; if (n < 2) return; g.fillStyle = col; g.beginPath(); for (var d = 0; d < 2; d++) for (var i = d ? n - 1 : 0; d ? i >= 0 : i < n; i += d ? -1 : 1) { var p = P[i], nx = P[Math.min(n - 1, i + 1)], pv = P[Math.max(0, i - 1)], dx = nx[0] - pv[0], dy = nx[1] - pv[1], len = Math.hypot(dx, dy) || 1, w = (c[1] * (1 - i / n) + 0.35 + grow) * (d ? -1 : 1); g.lineTo(p[0] - dy / len * w, p[1] + dx / len * w); } g.closePath(); g.fill(); }); }
  run(2.6, 'rgba(6,8,26,.9)'); run(1, 'rgba(150,220,255,.85)'); run(0, '#f6fdff');
  g.strokeStyle = 'rgba(200,238,255,' + (0.55 * k).toFixed(2) + ')'; g.lineWidth = 0.9; g.beginPath(); [[0, 3, 2, 2], [1, 3, 3, 3], [1, 5, 4, 4], [5, 3, 0, 5], [4, 2, 5, 2]].forEach(function (j) { var a = L[j[0]][0][j[1]], b = L[j[2]][0][j[3]]; if (a && b) { g.moveTo(a[0], a[1]); g.lineTo((a[0] + b[0]) / 2 + 5, (a[1] + b[1]) / 2 - 4); g.lineTo(b[0], b[1]); } }); g.stroke();      // 가지 사이를 잇는 실금
}
function drops(g, W, H, y, k, T) {      // 갑천이 한 방울씩 위로 올라간다
  if (k <= 0) return; for (var i = 0; i < 70; i++) { if (rnd(i * 13) > 0.12 + k) continue; var q = (T * (0.07 + rnd(i) * 0.09) + rnd(i * 3)) % 1, x = (0.03 + 0.94 * rnd(i * 5)) * W, yy = y + (H * 0.14) * rnd(i * 11) - q * H * 0.62, a = Math.min(1, q * 8) * (1 - q) * 1.4, r = 1.6 + rnd(i * 7) * 2.4; g.fillStyle = ca('#a8e8ff', Math.min(1, a)); g.beginPath(); g.moveTo(x, yy + r * 2.4); g.quadraticCurveTo(x - r * 1.2, yy, x, yy - r); g.quadraticCurveTo(x + r * 1.2, yy, x, yy + r * 2.4); g.fill(); g.fillStyle = ca('#ffffff', Math.min(1, a)); g.fillRect(x - r * 0.3, yy - r * 0.2, r * 0.4, r * 0.5); }
}
function faller(g, W, H, t, T, still) {      // 금 사이로 떨어지는 작은 그림자. 깃발에는 무늬가 없다
  var q = still ? 0.5 : (t - 8.4) / 5.6; if (q <= 0 || q >= 1) return; var e = q * q * 0.6 + q * 0.4, x = W * (0.71 - 0.38 * e), y = H * (0.21 + 0.41 * e), s = Math.min(34, W * 0.075) * (0.75 + 0.35 * q), a = Math.min(1, q * 7) * Math.min(1, (1 - q) * 6);
  g.save(); g.globalAlpha = a; var tr = g.createLinearGradient(x, y, x + W * 0.16, y - H * 0.16); tr.addColorStop(0, 'rgba(210,240,255,.6)'); tr.addColorStop(1, 'rgba(210,240,255,0)'); g.strokeStyle = tr; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + W * 0.16, y - H * 0.16); g.stroke();
  g.translate(x, y); g.rotate(-0.5 + (still ? 0 : Math.sin(T * 2.2) * 0.12)); glow(g, 0, 0, s * 2, '#dff4ff', 0.34); flag(g, s * 0.1, -s * 0.1, s * 1.9, null, T * 2, 1, 1); g.fillStyle = '#070912'; g.beginPath(); g.arc(0, -s * 0.5, s * 0.16, 0, PI2); g.fill(); g.lineWidth = s * 0.15; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#070912'; g.beginPath(); g.moveTo(0, -s * 0.36); g.lineTo(-s * 0.04, s * 0.06); g.moveTo(-s * 0.04, s * 0.06); g.lineTo(-s * 0.26, s * 0.36); g.moveTo(-s * 0.04, s * 0.06); g.lineTo(s * 0.12, s * 0.42); g.moveTo(0, -s * 0.3); g.lineTo(s * 0.2, -s * 0.16); g.moveTo(0, -s * 0.3); g.lineTo(-s * 0.34, -s * 0.44); g.stroke(); g.restore();
}

// ───────── 소리: 게임의 합성 소리에 서막의 것을 더한다 ─────────
var PEN = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880];      // 별 열의 음
if (DS.Audio && DS.Audio.def) {
  var def = function (n, f) { DS.Audio.def(n, f); };
  def('prStar', function (tone, n, i) { var f = PEN[i % 10]; tone(f, f, 1.5, 'sine', 0.05); tone(f * 2, f * 2, 0.9, 'sine', 0.016, 0.01); tone(f * 3, f * 3.01, 0.4, 'sine', 0.007, 0.01); });
  def('prOut', function (tone, noise, i) { var f = PEN[i % 10]; tone(f, f * 0.5, 0.7, 'sine', 0.055); tone(f * 2, f * 0.8, 0.4, 'triangle', 0.016); noise(0.35, 0.05, 700, 0.6, 0.02, 'lowpass'); });
  def('prLamp', function (tone, noise, i) { noise(0.05, 0.16, 2600, 1.4); noise(0.3, 0.07, 900, 0.7, 0.05); var f = PEN[i % 10]; tone(f, f, 1.2, 'sine', 0.06, 0.05); tone(f * 1.5, f * 1.5, 0.9, 'sine', 0.024, 0.07); });      // 탁, 불이 붙는다
  def('prBall', function (tone, noise, hi) { tone(hi ? 330 : 250, hi ? 520 : 170, 0.16, 'sine', 0.11); noise(0.05, 0.08, 500, 0.8, 0, 'lowpass'); });      // 통
  def('prHome', function (tone, noise) { for (var i = 0; i < 6; i++) { var f = 210 + i * 47; tone(f, f * (i % 2 ? 1.12 : 0.93), 0.22 + (i % 3) * 0.08, 'triangle', 0.012, 0.1 + i * 0.13); } noise(0.05, 0.03, 3400, 3, 0.35); noise(0.05, 0.03, 3900, 3, 0.62); [523, 659, 784].forEach(function (f, i) { tone(f, f, 0.7, 'sine', 0.012, 0.2 + i * 0.18); }); });      // 저녁의 말소리와 수저
  def('prDick', function (tone, noise) { noise(0.035, 0.2, 3000, 2.4); tone(900, 420, 0.04, 'square', 0.03); });      // 딱. 불이 안 붙는다
  def('prPuff', function (tone, noise) { noise(0.5, 0.07, 700, 0.7, 0, 'lowpass'); });
  def('prHeart', function (tone, noise) { tone(62, 40, 0.24, 'sine', 0.22); tone(56, 36, 0.28, 'sine', 0.16, 0.22); noise(0.16, 0.12, 110, 0.6, 0, 'lowpass'); });
  def('prWin', function (tone, noise) { noise(0.03, 0.05, 1500, 2); tone(240, 170, 0.05, 'square', 0.012); });      // 창문이 툭 꺼진다
  def('prEye', function (tone) { tone(2093, 2093, 1.1, 'sine', 0.018); tone(2794, 2794, 0.8, 'sine', 0.008, 0.02); });
  def('prLow', function (tone, noise) { noise(1.9, 0.2, 110, 0.5, 0, 'lowpass'); tone(41, 37, 1.9, 'sine', 0.12); tone(55, 49, 1.6, 'triangle', 0.05, 0.1); });
  def('prCrack', function (tone, noise) { noise(0.25, 0.26, 900, 0.5); noise(0.9, 0.2, 200, 0.5, 0.05, 'lowpass'); tone(1200, 90, 0.5, 'sawtooth', 0.03); tone(65, 38, 1, 'square', 0.07, 0.04); });
  def('prDrum', function (tone, noise, i) { var k = 0.7 + (i || 0) * 0.045; noise(0.24, 0.24 * k, 170, 0.6, 0, 'lowpass'); tone(110, 46, 0.32, 'sine', 0.16 * k); tone(74, 40, 0.4, 'square', 0.05 * k); });
  def('prHorn', function (tone, noise) { [[196, 0], [294, 0.32], [392, 0.7]].forEach(function (h) { tone(h[0], h[0] * 1.004, h[1] > 0.6 ? 1.7 : 0.42, 'sawtooth', 0.045, h[1]); tone(h[0] / 2, h[0] / 2, h[1] > 0.6 ? 1.7 : 0.42, 'square', 0.03, h[1]); tone(h[0] * 1.5, h[0] * 1.5, h[1] > 0.6 ? 1.5 : 0.36, 'triangle', 0.022, h[1]); }); noise(1.6, 0.04, 800, 0.6, 0.7); });
  def('prHorde', function (tone, noise, big) { for (var i = 0; i < 13; i++) { var f = 62 + i * 13.7 + (i % 3) * 5; tone(f, f * (i % 2 ? 0.84 : 1.12), 0.9 + (i % 4) * 0.16, i % 2 ? 'sawtooth' : 'square', big ? 0.024 : 0.017, (i % 5) * 0.045); } noise(1.2, big ? 0.16 : 0.1, 420, 1.2); noise(1, 0.08, 1100, 2, 0.1); });      // 수백이 한꺼번에 말한다
  def('prCrowd', function (tone, noise, k) { k = k || 1; for (var i = 0; i < 8; i++) { var f = 150 + i * 31; tone(f, f * 1.28, 0.34 + (i % 3) * 0.08, 'sawtooth', 0.016 * k, (i % 4) * 0.035); } noise(0.5, 0.13 * k, 900, 0.7); noise(0.36, 0.07 * k, 1700, 1, 0.06); });
  def('prSwap', function (tone, noise, k) { k = k || 1; noise(0.3, 0.26 * k, 190, 0.6, 0, 'lowpass'); tone(98, 45, 0.36, 'square', 0.09 * k); for (var i = 0; i < 10; i++) { var f = 165 + i * 27; tone(f, f * 1.4, 0.4 + (i % 3) * 0.1, 'sawtooth', 0.017 * k, 0.05 + (i % 4) * 0.03); } noise(0.6, 0.15 * k, 1000, 0.7, 0.05); [392, 494, 587, 784].forEach(function (q, j) { tone(q, q, 0.5, 'square', 0.022 * k, 0.12 + j * 0.05); }); });
  def('prPant', function (tone, noise) { noise(0.36, 0.05, 1300, 0.7); noise(0.44, 0.035, 700, 0.7, 0.46); });
  def('prWind', function (tone, noise) { noise(2.2, 0.085, 520, 1.6); noise(1.8, 0.05, 1100, 2.4, 0.3); });
  def('prStep', function (tone, noise) { noise(0.5, 0.3, 120, 0.6, 0, 'lowpass'); tone(62, 30, 0.6, 'sine', 0.19); tone(48, 32, 0.5, 'square', 0.05, 0.01); noise(0.12, 0.05, 1800, 1, 0.03); });
  def('prFoot', function (tone, noise) { noise(0.09, 0.09, 620, 0.9); tone(150, 88, 0.09, 'triangle', 0.05); });
  def('prShot', function (tone, noise) { noise(0.5, 0.09, 3800, 1.8); tone(1500, 620, 0.42, 'sine', 0.028); });
  def('prDoor', function (tone, noise) { noise(1.7, 0.16, 260, 1.4); noise(1.5, 0.05, 1500, 2.6, 0.1); tone(58, 50, 1.6, 'sawtooth', 0.035); });
  def('prShut', function (tone, noise) { noise(0.8, 0.34, 130, 0.6, 0, 'lowpass'); tone(70, 30, 0.9, 'square', 0.12); noise(0.2, 0.1, 1400, 0.7); });
  def('prKnock', function (tone, noise, v) { v = v || 1; noise(0.09, 0.2 * v, 330, 0.9, 0, 'lowpass'); tone(150, 78, 0.12, 'square', 0.055 * v); });
  def('prBlue', function (tone, n, i) { var f = PEN[i % 10]; tone(f, f * 1.003, 1.6, 'sine', 0.045); tone(f / 2, f / 2, 1.6, 'triangle', 0.02); });
  def('prRope', function (tone, noise, v) { var f = 120 + 160 * (v || 0); tone(f, f * 1.14, 0.12, 'sawtooth', 0.028); noise(0.09, 0.09, 900 + 900 * (v || 0), 3); tone(66, 48, 0.1, 'square', 0.05); });
  def('prLate', function (tone, noise) { [[1.0, 520], [1.24, 760], [1.5, 640]].forEach(function (q) { noise(0.2, 0.045, q[1], 4, q[0] - 1); tone(q[1] * 0.36, q[1] * 0.33, 0.2, 'sawtooth', 0.009, q[0] - 1); }); noise(1.6, 0.05, 700, 1.4); });      // 멀리서 작게 「늦었다」
}
function A(n, a) { try { DS.Audio.sfx(n, a); } catch (x) {} }

// ───────── 장면: 글과 그림과 소리의 차례 ─────────
var OURS = 5, GONE = [[4, 2, 7], [0, 6, 9], [1, 3, 8]];      // 그 마을이었던 별(위의 다섯째 언저리) · 그 뒤로 뭉텅이로 꺼지는 아홉. 33화의 끝에서 이 별이 다시 켜진다
function camOf(a, b, k) { k = k * k * (3 - 2 * k); return [mixN(a[0], b[0], k), mixN(a[1], b[1], k), Math.exp(mixN(Math.log(a[2]), Math.log(b[2]), k))]; }
var CAM = { lamp: [226, 580, 4.4], win: [268, 594, 2.7], kid: [176, 600, 1.95], all: [196, 470, 1], ball: [186, 372, 1.34], dead: [226, 578, 3.3] };
function skyScene(TX, short) {
  // 줄마다 [이름, 길이, 글]. 짧게 볼 때는 마을 → 멈춤 → 별
  var D = short ? [['all', 2.4, TX[0]], ['stop', 4.2, ''], ['pull', 5.6, TX[3]]] : [['lamp', 5, ''], ['win', 2.4, ''], ['kid', 3.2, ''], ['all', 4.6, TX[0]], ['stop', 5.8, ''], ['dead', 3.9, TX[1]], ['pull', 6.6, TX[2]], ['nine', 6, TX[3]], ['eye', 6.4, ''], ['gate', 5.6, TX[4]], ['pour', GATE - 5.6, TX[5]]], B = {}, acc = 0, cues = [], END;
  D.forEach(function (d) { B[d[0]] = acc; acc += d[1]; }); END = acc; function at(k, t, n, a) { if (B[k] != null) cues.push([B[k] + t, function () { A(n, a); }]); } function has(k, T) { return B[k] != null && T >= B[k]; }
  var STOP = B.stop + 1.05, STAR = B.pull + (short ? 3.4 : 4.7), OUT = short ? [STAR + 0.5, STAR + 0.9, STAR + 1.3] : [B.nine + 1.6, B.nine + 2.9, B.nine + 4.2];
  at('lamp', 0.4, 'prWind'); at('win', 0.02, 'prLamp', 0); at('kid', 0.02, 'prLamp', 2); at('all', 0.02, 'prLamp', 4); [0.5, 0.9, 1.3].forEach(function (t, i) { at('all', t, 'prStar', [3, 5, 7][i]); }); at('win', 0.5, 'prHome'); at('kid', 0.4, 'prHome'); at('all', 0.3, 'prHome'); at('all', 2.3, 'prHome'); [0.15, 1.3, 2.45].forEach(function (t) { at('kid', t, 'prBall'); }); [0.1, 1.25, 2.4, 3.55].forEach(function (t) { at('all', t, 'prBall'); }); at('stop', 0.05, 'prBall', 1);
  [2.5, 2.62, 3.1, 3.18, 3.3, 3.62, 3.7, 4.0].forEach(function (t) { at('stop', t * (short ? 0.8 : 1), 'prWin'); }); if (!short) { at('stop', 4.9, 'prPuff'); at('dead', 0.45, 'prDick'); at('dead', 1.9, 'prDick'); } at('pull', 0.1, 'prLow'); cues.push([STAR, function () { A('prOut', 9); }]); OUT.forEach(function (t, i) { cues.push([t, function () { A('prHeart'); GONE[i].forEach(function (q) { A('prOut', q); }); }]); });
  at('eye', 0.5, 'prWind'); at('eye', 2.2, 'prEye'); at('eye', 3, 'prEye'); at('eye', 5, 'prPuff'); at('gate', 0.2, 'prCrack'); [0.6, 2.4, 4.3, 6.2, 8.1].forEach(function (t) { at('gate', t, 'prLow'); }); at('gate', 2.2, 'prDoor'); at('gate', 5.4, 'prDoor'); at('gate', GATE - 1.6, 'prHorde', true); at('gate', GATE - 1.3, 'prLow');
  function starsLeft(T) { var n = T < STAR ? 10 : 9; OUT.forEach(function (t) { if (T >= t) n -= 3; }); return n; }
  function toss(t, h) { var q = (t / 1.15) % 1; return [HAND[0] + Math.sin(q * Math.PI) * 5, HAND[1] - h * 4 * q * (1 - q) - 4, Math.max(0, 1 - 5 * Math.min(q, 1 - q))]; }
  function townAt(T) {      // 그때의 마을
    var V = { lamp: B.lamp == null ? 1 : has('win', T) ? 1 : 0, win: B.win == null ? 1 : has('win', T) ? sm(0.1, 0.5, T - B.win) : 0, all: 0, off: 0, t: T }, c = CAM.all, k;
    if (!short) { if (!has('win', T)) c = CAM.lamp; else if (!has('kid', T)) c = camOf(CAM.lamp, CAM.win, cl((T - B.win) / 0.9)); else if (!has('all', T)) { c = camOf(CAM.win, CAM.kid, cl((T - B.kid) / 0.9)); V.all = 0.34 * sm(0.05, 0.6, T - B.kid); } else { c = camOf(CAM.kid, CAM.all, cl((T - B.all) / 1.5)); V.all = 0.34 + 0.66 * sm(0, 1.7, T - B.all); } } else V.all = 1;
    var b = has('all', T) ? toss(T - B.all, 96) : has('kid', T) ? toss(T - B.kid, 58) : null; V.ball = b ? [b[0], b[1]] : [HAND[0] + 2, HAND[1] - 4]; V.arm = b ? 0.35 + 0.65 * b[2] : 0.5;
    if (has('stop', T)) { k = T - B.stop; var q = Math.min(k, 1.05) / 1.05 * 0.66; V.ball = [HAND[0] + q * 34, HAND[1] - 392 * 4 * q * (1 - q) - 4]; V.arm = 1; V.t = Math.min(T, STOP); V.stop = k >= 1.05; V.all = 1; c = camOf(CAM.all, CAM.ball, cl(k / (short ? 4.2 : 5.8))); var o = (short ? 1.25 : 1) * k; V.off = o < 2.5 ? 0 : o < 3.1 ? 0.2 : o < 3.6 ? 0.42 : o < 4 ? 0.64 : o < 4.35 ? 0.87 : o < 4.9 ? 0.95 : 1; if (o > 4.9) V.puff = cl((o - 4.9) / 1.6); }
    if (has('dead', T) || has('pull', T)) { k = has('pull', T) ? 9 : T - B.dead; V.off = 1; V.dead = 1; c = camOf(CAM.dead, [226, 574, 3.5], cl(k / 4)); V.spark = Math.max(0, 1 - Math.abs(k - 0.5) / 0.09, 1 - Math.abs(k - 1.95) / 0.09); V.puff = k < 1.95 ? cl((k - 0.6) / 1.4) : cl((k - 2.05) / 1.6); }
    V.cx = c[0]; V.cy = c[1]; V.z = c[2]; return V;
  }
  function hill(g, W, H, T, still, o) {      // 언덕에서 본 하늘. o = { k 다가간 만큼 · arm · lamp · dim }
    DS.prolArt.stars(g, W, H, still ? 0 : T, { lit: function (i) { if (i === OURS) return T < STAR ? (o.ours || 0) : cl(1 - (T - STAR) / 0.3); var n = GONE.findIndex(function (q) { return q.indexOf(i) >= 0; }); return cl(1 - (T - OUT[n]) / 0.25); }, low: 1 - 0.55 * (o.dim || 0), burst: function (i) { if (i === OURS) return (T - STAR) / 0.5; var n = GONE.findIndex(function (q) { return q.indexOf(i) >= 0; }); return (T - OUT[n]) / 0.5; } });
    if (o.dim > 0) { g.fillStyle = 'rgba(3,3,12,' + (0.6 * o.dim).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
  }
  function onHill(g, W, H, T, still, o) { var land = W > H, y0 = H * (land ? 0.72 : 0.76), s = Math.min(H * 0.085, W * 0.17); reeds(g, W, H, still ? 0 : T, y0, 1 - 0.5 * (o.dim || 0)); hillKid(g, W * (land ? 0.3 : 0.5), y0 + H * 0.035, s, o.arm, o.lamp, still ? 0 : T); }
  function blinkLamp(t) { return (t > 0.35 && t < 0.62) || (t > 0.9 && t < 1.17) ? 0.06 : 1; }      // 소매로 가렸다 뗀다: 깜, 빡
  return { name: 'sky', off: OUT, cues: cues, gate: B.gate, base: B,
    segs: D.map(function (d) { return { text: d[2], d: d[1], k: d[0], tap: d[0] === 'lamp' ? DS.PROLOGUE_TEXT.lampTap : d[0] === 'win' || d[0] === 'kid' ? DS.PROLOGUE_TEXT.lampMore : '', hold: d[0] === 'stop' ? 2 : d[0] === 'dead' ? 0.7 : 0, still: B[d[0]] + { lamp: 1, win: 2.2, kid: 2, all: 3, stop: short ? 1.8 : 2.2, dead: 3, pull: short ? 5.4 : 6.2, nine: 5.6, eye: 3.4, gate: 3.4, pour: 4 }[d[0]] }; }),
    left: starsLeft,
    draw: function (g, W, H, T, still) {
      if (B.gate != null && T >= B.gate) return gateScene(g, W, H, T - B.gate, still);
      if (T < B.pull) { town(g, W, H, townAt(T)); if (T < 1.1 && !short) { g.fillStyle = 'rgba(3,3,8,' + (1 - T / 1.1).toFixed(3) + ')'; g.fillRect(0, 0, W, H); } return; }
      var t = T - B.pull, P0 = sky20(W, H).stars[0][OURS], dur = STAR - B.pull, e = cl(t / (dur - 0.35)), f;
      if (T < STAR + 0.1 && e < 1) {      // 마을이 작아지고, 둥근 세계가 되고, 별이 된다. 끊지 않는다
        var Rm = Math.hypot(W, H) * 0.56, u = W > H ? W / 620 : Math.max(W / 390, H / 844), ez = sm(0, 1, e), R = Rm * Math.pow(P0.d * 0.1 / Rm, ez), k = 1 + 2.4 * Math.pow(1 - e, 1.6), C0 = camOf([226, 574, 3.5], [196, 500, 0.95], cl(t / (dur * 0.42)));
        var ox = Math.min(0, Math.max(W - W * k, W / 2 - P0.x * k)), oy = Math.min(0, Math.max(H - H * k, H * 0.42 - P0.y * k)), m = sm(0.2, 0.75, e), cx = mixN(W / 2, ox + P0.x * k, m), cy = mixN(H * 0.42, oy + P0.y * k, m), V = townAt(B.pull);
        if (R < Rm * 0.98) { g.save(); g.translate(ox, oy); g.scale(k, k); hill(g, W, H, T, still, {}); g.restore(); if (e > 0.62) { g.globalAlpha = sm(0.62, 0.9, e); onHill(g, W, H, T, still, { arm: 0.15, lamp: 1 }); g.globalAlpha = 1; } }
        g.save(); g.beginPath(); g.arc(cx, cy, R, 0, PI2); g.clip(); if (t < dur * 0.42) { V.cx = C0[0]; V.cy = C0[1]; V.z = C0[2] * R / Rm; V.ox = cx; V.oy = cy; town(g, W, H, V); } else { var pl = plate('deadTown', Rm * 2, Rm * 2, function (q) { var V2 = townAt(B.pull); V2.puff = 0; V2.cx = 196; V2.cy = 500; V2.z = 0.95; V2.ox = Rm; V2.oy = Rm; V2.u = u; town(q, Rm * 2, Rm * 2, V2); }); g.drawImage(pl, cx - R, cy - R, R * 2, R * 2); } g.restore();
        if (R < Rm * 0.98) { f = sm(0.98, 0.5, R / Rm); g.strokeStyle = ca('#cfd8ff', 0.75 * f); g.lineWidth = Math.max(1.2, R * 0.02); g.beginPath(); g.arc(cx, cy, R, 0, PI2); g.stroke(); glow(g, cx, cy, R * 1.5 + 6, '#8fa0ff', 0.28 * f); g.strokeStyle = ca('#ffffff', 0.4 * f); g.lineWidth = R * 0.05; g.beginPath(); g.arc(cx, cy, R * 0.86, 3.6, 4.5); g.stroke(); }
        if (e > 0.86) { var S0 = sky20(W, H).stars[0][OURS], a = sm(0.86, 1, e), d = S0.d * (0.7 + 0.6 * a); g.globalAlpha = a; g.drawImage(S0.on, cx - d / 2, cy - d / 2, d, d); g.globalAlpha = 1; }
        return;
      }
      var dim = OUT.reduce(function (n, o) { return n + 0.333 * sm(0, 0.4, T - o); }, 0), arm = 0.15, lamp = 1, q;
      if (has('nine', T)) { q = T - B.nine; arm = mixN(0.15, 0.95, sm(0.05, 0.4, q)) - 0.25 * sm(4.4, 5, q); lamp = blinkLamp(q); }
      if (has('eye', T)) { q = T - B.eye; arm = mixN(0.7, 0.95, sm(0, 0.3, q)) + 0.05 * sm(2.2, 2.5, q) - 0.9 * sm(3.5, 4.8, q); lamp = q < 1.5 ? blinkLamp(q) : 1 - sm(4.95, 5.05, q); }
      hill(g, W, H, T, still, { ours: 1, dim: dim }); if (has('eye', T)) { q = T - B.eye; var es = 3.4 + 2.6 * sm(3, 6.2, q); eyes(g, P0.x, P0.y, es, sm(2.1, 2.3, q), -1); eyes(g, P0.x, P0.y, es, sm(2.9, 3.1, q), 1); }
      onHill(g, W, H, T, still, { arm: arm, lamp: lamp, dim: dim }); if (has('eye', T) && !still) { q = T - B.eye; if (q > 6) { g.fillStyle = 'rgba(3,3,8,' + sm(6, 6.4, q).toFixed(3) + ')'; g.fillRect(0, 0, W, H); } }
    } };
}
function tenScene(TX, short) {
  var D = 0.66, n = short ? 0 : 10, w0 = n * D, cues = []; for (var i = 0; i < n; i++) (function (i) { cues.push([i * D + 0.02, function () { A('prDrum', i); }]); })(i); cues.push([w0 + 0.05, function () { A('prDrum', 9); A('prCrowd', 0.5); }]); if (!short) cues.push([w0 + 8.05, function () { A('prWind'); }]);
  return { name: 'ten', cues: cues, segs: short ? [{ text: TX[0], d: 3, still: 2.6 }, { text: TX[1], d: 3, still: 2.6 }] : [{ text: TX[0], d: w0, still: w0 + 1.4 }, { text: TX[1], d: 8, still: w0 + 1.4 }, { text: TX[2], d: 8, still: w0 + 9 }],
    draw: function (g, W, H, T, still) { if (T < w0) return oneShot(g, W, H, Math.min(9, Math.floor(T / D)), (T / D) % 1, T, still); var t = T - w0; if (short || t < 8) tenWide(g, W, H, still ? 0 : T, still ? 1 : cl(t / 1.1)); else tenBack(g, W, H, still ? 0 : T, still); if (!short && !still && t > 7.7 && t < 8.3) { g.fillStyle = 'rgba(5,4,10,' + (1 - Math.abs(t - 8) / 0.3).toFixed(3) + ')'; g.fillRect(0, 0, W, H); } } };
}
function daysScene(TX) {
  var cues = [], V = [1, 0.95, 0.9, 0.8, 0.66, 0.46, 0.3]; DAYS.forEach(function (D, n) { if (n === 7) return; var p = n === 6 ? 1.35 : 0.72, t = D[0] + (n ? 0.9 : 2), m = Math.max(1, Math.round(D[3].length / 3)); for (; t < D[1] - 0.6; t += p) (function (t) { for (var q = 0; q < m; q++) cues.push([t + q * 0.12, function () { A('prKnock', V[n]); }]); })(t); });
  cues.push([0.4, function () { A('holy'); }]); [9, 20.4].forEach(function (t) { cues.push([t, function () { A('prWind'); }]); }); cues.push([27.6, function () { A('prWind'); }]); for (var i = 0; i < 10; i++) (function (i) { cues.push([32.1 + i * 0.3, function () { A('prBlue', i); }]); })(i);
  return { name: 'days', cues: cues, segs: [{ text: TX[0], d: 8.6, still: 6.5 }, { text: TX[1], d: 11.4, still: 21.5 }, { text: TX[2], d: 7, still: 25 }, { text: TX[3], d: 10, still: 28.2, still2: 36.6 }], who: function (T) { return DAYS[daysOf(T)][3].length; }, draw: days };
}
function yearsScene(TX) { var cues = []; for (var i = 0; i < 32; i++) (function (i) { cues.push([0.4 + i, function () { var top = Math.min(9, Math.floor(i / 3)); A('prStar', i % 3 === 0 ? top : (i * 3) % (top + 1)); }]); })(i); return { name: 'years', cues: cues, segs: TX.map(function (t, i) { return { text: t, d: 6.5, still: [3, 10, 18.4, 22.8, 29][i] }; }), draw: years }; }      // 가락이 한 음씩 쌓인다
function todayScene(TX) {
  var cues = [[1.4, function () { A('dark'); }], [2.4, function () { A('dark'); }], [4.2, function () { A('prCrack'); }], [6, function () { A('prWind'); }], [8.5, function () { A('fallWhistle'); }], [9.6, function () { A('prLate'); }], [11.5, function () { A('prWind'); }]];
  return { name: 'today', cues: cues, segs: [{ text: TX[0], d: 8, still: 7 }, { text: TX[1], d: 8.4, still: 11.4, last: true }], draw: function (g, W, H, T, still) { years(g, W, H, NOW + Math.max(0.001, T), still); } };
}
DS.prolArt = { stars: stars, eyes: eyes, scene: function (k, TX, short) { return { sky: skyScene, ten: tenScene, days: daysScene, years: yearsScene, today: todayScene }[k](TX, short); },
  kingBack: kingBack, kingBackShot: kingBackShot, halfFace: halfFace, vign: vign, orb: orb, flag: flag, crest: crest, fig: fig, bust: bust, WCOL: WCOL, LINE: LINE, town: town, tower: tower, bound: bound, boundAt: boundAt, knock: knock,
  warm: function (W, H) { LINE.forEach(crest); if (!W) return []; var d = Math.min(2, window.devicePixelRatio || 1), h = Math.min(560, Math.min(W * 0.78, H * 0.46) * d), sp = Math.min(W / 10.6, 96), h2 = Math.min(420, Math.min(sp * 2.9, H * 0.3) * d); return [function () { sky20(W, H); }, function () { eyes20(W, H); }, function () { kingBackShot(cvs(4, 4).getContext('2d'), W, H, 0, true); bust(LORD, Math.min(900, Math.min(W, H * 0.8) * 1.02 * Math.min(2, window.devicePixelRatio || 1)), 1); }].concat(LINE.map(function (c) { return function () { fig(DS.lookName(c, 10), h); vign(c, 100); }; })).concat(LINE.map(function (c) { return function () { fig(DS.lookName(c, 10), h2); vign(c, 40); }; })); },      // 큰 사람 그림을 미리 하나씩 굽는 일감 (한 사람 1초의 장면이 끊기지 않게)
  free: function () { C = {}; } };
})();
