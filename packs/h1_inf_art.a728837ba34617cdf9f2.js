


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#e8c060', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', skin = '#f2d6b0';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function grip(g, c, w) { line(g, [-(w || 3), -1, w || 3, -1], ink, 2.6); line(g, [-(w || 3), -1, w || 3, -1], c, 1.3); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }

function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.9, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.5, 24.4, r * 0.55, c); }

function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id, w = DS.WI[id];
  DS.h1Look(id, look[0], look[1], look[2], look[3]);
  if (look[4] && w && w.look) w.look.head = look[4];
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


hero('shanks', ['#c8282a', '#1c1c24', '#0e0e14', '#ece6d8'], function (g, S) {
  var h = '#c8282a';
  face(g, [14.6, 30, 14, 14, 20, 7, 28, 4.6, 37, 5, 44, 9, 47.6, 17, 46, 23, 43, 15.6, 38, 18, 34, 13.6, 29, 17, 24, 14, 20.4, 20, 19, 31], h);
  face(g, [16, 30, 13, 36, 18, 33.6, 20, 30], h);
  line(g, [37.2, 19.6, 39.4, 28.4], '#8a2a2a', 0.8); line(g, [38.8, 19.2, 41, 28], '#8a2a2a', 0.8); line(g, [40.4, 19.6, 42.2, 27.2], '#8a2a2a', 0.8);
  if (S.wa) {
    line(g, [9, 18, 6, 14, 9.6, 12, 6.4, 7], '#1b0e12', 1.8); line(g, [9, 18, 6, 14, 9.6, 12, 6.4, 7], '#e0303a', 0.9);
    line(g, [53, 20, 56.4, 16, 53, 13, 57, 9], '#1b0e12', 1.8); line(g, [53, 20, 56.4, 16, 53, 13, 57, 9], '#e0303a', 0.9);
  }
}, function (g, S) {
  cape(g, '#1c1c24'); face(g, [41, 21, 54, 25, 57, 46, 42, 46], '#1c1c24');
  if (S.wa) { line(g, [10, 25, 6, 47], '#c8282a', 1); line(g, [54, 25, 57, 46], '#c8282a', 1); }
}, function (g, S) {
  curve(g, 0, 4, 2.6, -14, -1.6, -28, ink, 3.4); curve(g, 0, 4, 2.6, -14, -1.6, -28, silver, 2); curve(g, 0.8, 1, 2.2, -12, -0.6, -25, white, 0.6);
  grip(g, gold, 3.4);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -22, -1, -34, 8, -26, '#e0303a', 1.2); }
}, function (g) {
  chest(g, '#ece6d8'); face(g, [28.6, 38, 35.4, 38, 32, 44], skin); line(g, [22, 45.6, 42, 45.6], '#5a3a22', 1.6);
});


hero('sasuke', ['#1e2236', '#d8d4e0', '#9a96a8', '#7a5aa0'], function (g, S) {
  var h = '#1e2236';
  face(g, [14, 28, 8, 22, 12, 19, 6, 13, 13, 12, 10, 5, 19, 7, 22, 2, 28, 5.6, 37, 4.6, 45, 9, 47, 18, 45, 25, 42.6, 16, 38, 20.6, 35, 15, 29.4, 19.6, 26, 15, 22, 20, 20.6, 30], h);
  face(g, [43, 15, 46.6, 22, 46, 30, 44, 24], h);
  dot(g, 30.4, 24.4, 1.4, '#d02030'); dot(g, 30.4, 24.4, 0.5, ink);
  if (S.wa) { dot(g, 39, 24.4, 1.7, '#b89ae0'); T.part(g, A.el(39, 24.4, 1.1, 1.1), '#b89ae0', { sd: 0, hl: 0, ln: 0.5 }); dot(g, 39, 24.4, 0.4, ink); }
}, function (g, S) {
  if (S.wa) {
    curve(g, 12, 44, 2, 26, 14, 6, '#5a3a8a', 3); curve(g, 12, 44, 2, 26, 14, 6, '#b89ae0', 1.4);
    for (var i = 0; i < 3; i++) curve(g, 7 + i, 36 - i * 8, 14, 32 - i * 8, 21, 34 - i * 8, '#9a7ad0', 1.2);
    cape(g, '#3a3a46');
  }
}, function (g, S) {
  blade(g, '#d8dce6', 26, 1.6); grip(g, '#3a3a46', 2);
  if (S.pose === 'atk' || S.wa) {
    line(g, [-6, 2, -10, -3, -7, -6, -12, -11], '#2a5ad0', 1.8); line(g, [-6, 2, -10, -3, -7, -6, -12, -11], '#a8e0ff', 0.8);
    line(g, [-4, 4, -1, 8, -5, 10], '#a8e0ff', 0.8);
  }
}, function (g) {
  chest(g, '#d8d4e0'); face(g, [28, 38, 36, 38, 32, 44.6], skin);
  line(g, [22, 45.4, 42, 45.4], '#4a2a6a', 2.6); line(g, [22, 45.4, 42, 45.4], '#9a7ad0', 1.2); dot(g, 34, 45.6, 1.6, '#7a5aa0');
});


hero('yoriichi', ['#3a1a1a', '#7a1e1e', '#4a1012', '#2a2028'], function (g, S) {
  var h = '#3a1a1a';
  face(g, [13, 30, 13.6, 13, 21, 6.4, 30, 4.6, 39, 6, 46, 12, 47, 21, 43.6, 15, 37, 14.4, 31, 17.6, 26, 14, 21.6, 17, 20, 31], h);
  face(g, [15, 14, 9, 16, 4, 26, 2, 40, 7, 34, 10, 26, 16, 20], h);
  line(g, [14.6, 13, 17, 17], '#c8302a', 1.6);
  face(g, [38, 19.6, 39, 15, 40.6, 17, 42, 13, 43, 17.6, 42, 20.4], '#d8402a');
  line(g, [20.6, 28, 20.6, 30.6], '#8a8a8a', 0.5); oval(g, 20.6, 33, 2.2, 2.2, '#f0d8a0'); dot(g, 20.6, 33, 1, '#d8402a');
}, null, function (g, S) {
  var hot = S.wa || S.pose === 'atk';
  blade(g, hot ? '#e0402a' : '#2a2a30', 28, 1.6); line(g, [0.7, 2, 0.7, -27], hot ? '#ffb05a' : '#6a6a74', 0.5);
  grip(g, '#c8a040', 2.4);
  if (S.wa) { dot(g, -4, -14, 0.9, '#ffb05a'); dot(g, 4, -20, 0.8, '#ffb05a'); dot(g, -3, -26, 0.7, '#ffe0a0'); }
}, function (g) {
  chest(g, '#7a1e1e'); face(g, [28.4, 38, 35.6, 38, 32, 44], '#2a2028'); line(g, [22, 45.6, 42, 45.6], '#2a2028', 1.6);
});


hero('yuta', ['#1a1a20', '#e8e8ec', '#a8a8b4', '#2a2a36'], function (g) {
  var h = '#1a1a20';
  face(g, [15, 27, 14.6, 12, 21, 6, 30, 4.6, 39, 6, 46, 11, 47, 21, 44, 16.6, 40, 20, 37, 15.6, 33, 20.6, 29, 16, 25, 20, 21.6, 16, 20.6, 28], h);
  line(g, [28.6, 27, 32, 27], '#8a8094', 0.6); line(g, [37.4, 27, 40.6, 27], '#8a8094', 0.6);
}, function (g, S) {
  var c = S.wa ? '#e8e4ec' : '#d8d4dc';
  if (S.wa) { oval(g, 14, 14, 10, 9, '#d8d4dc'); line(g, [9, 15, 12, 17], '#3a2a4a', 0.9); line(g, [16, 17, 19, 15], '#3a2a4a', 0.9); }
  face(g, [10, 40, 6, 28, 8, 26, 10.6, 33, 11, 22, 13.6, 22, 13.6, 32, 15, 21, 17.6, 22, 17, 32, 19, 24, 21.4, 25, 20, 40], c);
  line(g, [10, 40, 20, 40], '#5a4a6a', 0.8);
}, function (g, S) {
  blade(g, silver, 26, 1.6); grip(g, '#2a2a36', 2.4);
  if (S.wa) { dot(g, -2, 3, 1, '#e0f0ff'); dot(g, -2, 3, 0.5, '#9aa0ff'); }
}, function (g) {
  chest(g, '#e8e8ec'); face(g, [29, 38, 35, 38, 35, 40.4, 29, 40.4], '#d0d0d8'); dot(g, 32, 42.4, 0.8, '#8a8a96'); dot(g, 32, 45, 0.8, '#8a8a96');
});


hero('chahaein', ['#f0d070', '#f2f0ea', '#b8b4aa', '#c8a040'], function (g, S) {
  var h = '#f0d070';
  face(g, [13.6, 36, 14, 13, 21, 6, 30, 4.6, 39, 6, 46, 12, 47.6, 24, 46, 36, 43.6, 35, 44, 20, 41, 14.6, 34, 13.4, 27, 16, 23, 14.6, 20.6, 22, 19.6, 36], h);
  line(g, [27, 15.6, 22, 21], '#c8a040', 0.6); line(g, [34, 14, 31, 19], '#c8a040', 0.6);
}, null, function (g, S) {
  blade(g, '#e0f0ff', 32, 1.2); grip(g, gold, 3);
  if (S.wa || S.pose === 'atk') { dot(g, -5, -12, 1.2, '#ffc0dc'); dot(g, 5, -20, 1, '#ffd8f0'); dot(g, -3, -28, 1.1, '#ffc0dc'); dot(g, 6, -8, 0.9, '#ffd8f0'); }
}, function (g) {
  chest(g, '#f2f0ea'); line(g, [22, 38.6, 42, 38.6], '#c8a040', 1.2); line(g, [32, 38.6, 32, 47], '#c8a040', 1); line(g, [22, 45.6, 42, 45.6], '#3a4a6a', 1.6);
});


hero('luke', ['#c8a868', '#1c1c22', '#0c0c10', '#9a9aa4'], function (g, S) {
  var h = S.wa ? '#b8b0a0' : '#c8a868';
  face(g, [15, 28, 14.6, 13, 21, 6, 30, 4.6, 39, 6, 46, 12, 46.6, 21, 43, 15, 35, 17, 30, 14.6, 25, 18.6, 21, 16, 20.6, 28], h);
  if (S.wa) { face(g, [26, 30, 44, 29, 43, 35, 36, 38.6, 29, 37], '#a8a090'); face(g, [33, 31.6, 39, 31.6, 37, 33.4, 34, 33.4], '#e8b890'); }
}, function (g, S) {
  if (S.wa) { cape(g, '#6a4a2c'); face(g, [41, 21, 52, 25, 55, 46, 42, 46], '#6a4a2c'); }
}, function (g, S) {
  var on = S.pose !== 'hit';
  line(g, [0, 5, 0, -4], ink, 3.6); line(g, [0, 5, 0, -4], '#9a9aa4', 2.2); dot(g, 0, 1, 0.7, ink);
  if (on) { line(g, [0, -4, 0, -30], '#2a8a3a', 4.2); line(g, [0, -4, 0, -30], '#5aff6a', 2.6); line(g, [0, -4, 0, -29], '#e8ffe8', 1); }
  if (S.wa && on) { line(g, [-2.6, -6, -2.6, -28], 'rgba(255,255,255,.5)', 0.6); line(g, [2.6, -6, 2.6, -28], 'rgba(255,255,255,.5)', 0.6); }
}, function (g, S) {
  chest(g, S.wa ? '#8a6a44' : '#1c1c22'); line(g, [26, 38, 36, 47], S.wa ? '#6a4a2c' : '#3a3a44', 1); line(g, [22, 45.6, 42, 45.6], '#3a3a44', 1.4);
});


hero('boromir', ['#6a4a2a', '#7a2a2a', '#4a1818', '#5a3a22'], function (g, S) {
  var h = '#6a4a2a';
  face(g, [14, 35, 14, 13, 21, 6, 30, 4.6, 39, 6, 46, 12, 47, 23, 46, 33, 44, 33, 43.6, 18, 38, 15, 31, 14.6, 25, 16.4, 21, 21, 20, 35], h);
  face(g, [27, 31, 30, 34, 34, 35, 38, 35, 42, 33, 44, 29, 44, 33, 40, 38, 34, 39.6, 28, 37], '#5a3a22');
}, function (g, S) {
  oval(g, 13, 32, 10, 10, '#9a9aa4'); oval(g, 13, 32, 3, 3, '#6a6a74');
  if (S.wa) { cape(g, '#5a1c1c'); line(g, [7, 26, 2, 21], '#5a3a22', 1); line(g, [10, 36, 4, 38], '#5a3a22', 1); dot(g, 2, 21, 1, white); dot(g, 4, 38, 1, white); }
}, function (g, S) {
  blade(g, silver, 26, 2.4); grip(g, '#8a8a94', 4.4);
  if (S.pose === 'atk' || S.wa) curve(g, -7, -22, 0, -30, 7, -22, gold, 1);
}, function (g, S) {
  chest(g, '#7a2a2a'); line(g, [22, 44.6, 42, 44.6], '#5a3a22', 2); dot(g, 32, 44.6, 1.2, gold);
  curve(g, 21, 43, 24, 48, 29, 47, ink, 3.6); curve(g, 21, 43, 24, 48, 29, 47, '#ece2c8', 2.4);
  if (S.wa) { dot(g, 21.4, 43.4, 1.3, silver); }
});


hero('brienne', ['#d8b868', '#5a6a8a', '#3a4a66', '#a8b8d0', 'bald'], function (g) {
  var h = '#d8b868';
  face(g, [15, 24, 14.6, 13, 18, 8, 22, 6.4, 25, 4, 29, 6, 33, 3.6, 37, 6, 41, 5, 44, 9, 46.4, 14, 46, 19, 43, 15.6, 38, 15, 33, 16.6, 27, 15.6, 22, 17, 19.6, 24], h);
  line(g, [27, 8, 31, 12.6], '#a88a48', 0.6); line(g, [36, 7, 38, 11.6], '#a88a48', 0.6);
}, function (g, S) {
  if (S.wa) { cape(g, '#f2f0ea'); face(g, [41, 21, 52, 25, 55, 46, 42, 46], '#f2f0ea'); }
}, function (g, S) {
  blade(g, '#c0c8d8', 30, 2.2); grip(g, '#5a6a8a', 4);
  if (S.wa) { line(g, [-0.6, -6, 0.6, -10, -0.6, -14, 0.6, -18, -0.6, -22, 0.6, -26], '#c8303a', 0.7); }
}, function (g) {
  chest(g, '#5a6a8a'); line(g, [22, 41.6, 42, 41.6], '#a8b8d0', 0.8); line(g, [32, 38, 32, 47], '#a8b8d0', 0.8); line(g, [22, 45.6, 42, 45.6], '#3a4a66', 1.4);
});


hero('gamora', ['#2a1a2a', '#2a2a32', '#16161c', '#5a3a3a'], function (g, S) {
  oval(g, 34, 25, 12.6, 10.6, '#5aa86a'); eye2(g, '#3a1a3a', 1.5);
  line(g, [33, 30.6, 37, 30.6], '#2a5a3a', 0.8); dot(g, 43, 22, 0.5, '#d8dce4'); dot(g, 44, 24.4, 0.5, '#d8dce4'); dot(g, 26.6, 22, 0.5, '#d8dce4');
  face(g, [13.6, 40, 14, 13, 21, 6, 30, 4.6, 39, 6, 46, 12, 47.6, 24, 47, 34, 44.6, 33, 45, 20, 41, 15, 34, 14, 27, 16, 22, 19, 21, 40], '#2a1a2a');
  face(g, [13.8, 33, 21.2, 33, 21, 40, 17, 43, 13.6, 40], '#c83a6a'); face(g, [44.8, 28.6, 47.6, 28, 47, 34, 45.6, 36, 44.6, 33], '#c83a6a');
}, function (g, S) {
  if (S.wa) { cape(g, '#16161c'); face(g, [41, 21, 52, 25, 55, 46, 42, 46], '#16161c'); }
}, function (g, S) {
  blade(g, S.wa ? '#f4f8ff' : '#d8dce4', 28, 1.8); line(g, [-1.6, -9, 1.6, -9], ink, 0.6); line(g, [-1.6, -18, 1.6, -18], ink, 0.6);
  grip(g, '#5a3a3a', 2.4);
  if (S.wa) { line(g, [-3, -26, -3, -10], 'rgba(255,255,255,.6)', 0.6); }
}, function (g) {
  chest(g, '#2a2a32'); line(g, [26, 38, 32, 47], '#5a3a3a', 1.2); line(g, [38, 38, 32, 47], '#5a3a3a', 1.2); line(g, [22, 45.6, 42, 45.6], '#5a3a3a', 1.4);
});


hero('puss', ['#e0902a', '#e0902a', '#a85a1a', '#7a4a22', 'bald'], function (g, S) {
  var fur = '#e0902a', st = '#a85a1a';
  face(g, [18, 14, 21, 3, 27, 11], fur); face(g, [37, 10, 44, 2, 46, 14], fur); face(g, [20, 11, 21.4, 6, 24, 11], '#f0b8a0'); face(g, [40, 10, 43.6, 5.6, 44, 12], '#f0b8a0');
  oval(g, 32, 23, 15.4, 13, fur);
  line(g, [27, 11, 28, 15], st, 1.2); line(g, [32, 10.4, 32, 14.6], st, 1.2); line(g, [37, 11, 36, 15], st, 1.2); line(g, [18, 22, 21, 23], st, 1); line(g, [18, 27, 21, 27], st, 1);
  oval(g, 35.6, 30, 6, 4, '#f8e8d0'); dot(g, 35.6, 28, 1.1, '#d86a6a');
  line(g, [38, 30, 48, 28], '#fff8ea', 0.4); line(g, [38, 31.4, 48, 32], '#fff8ea', 0.4); line(g, [33, 30, 24, 29], '#fff8ea', 0.4);
  dot(g, 30, 23.6, 2.4, '#e8d050'); dot(g, 30.4, 23.6, 1.1, ink); dot(g, 39.6, 23.6, 2.4, '#e8d050'); dot(g, 40, 23.6, 1.1, ink);
  if (S.wa) line(g, [42.6, 19, 44.6, 27], '#8a3a2a', 0.7);
  face(g, [9, 14, 55, 14, 53, 17, 11, 17.6], '#3a2a22'); face(g, [18, 14, 20, 5, 32, 2, 44, 5, 46, 14], '#3a2a22'); line(g, [18, 12.4, 46, 12.4], '#7a4a22', 1.2);
  curve(g, 20, 9, 10, 1, 4, 9, ink, 3.2); curve(g, 20, 9, 10, 1, 4, 9, S.wa ? '#e0303a' : '#f0ece0', 2);
}, null, function (g, S) {
  line(g, [0, 4, 0, -28], ink, 2); line(g, [0, 4, 0, -28], '#d0d4dc', 0.9);
  T.part(g, A.el(0, -1, 3.6, 2, 0), '#c8a040', { sd: 0.5, hl: 0.5, ln: 0.6 });
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -30, 1.2, '#fff8ea'); line(g, [-3, -30, 3, -30], '#fff8ea', 0.5); }
}, function (g, S) {
  chest(g, '#e0902a'); face(g, [27, 38, 37, 38, 35, 47, 29, 47], '#f8e8d0'); line(g, [22, 44.6, 42, 44.6], '#5a3a22', 2); dot(g, 32, 44.6, 1.3, '#c8a040');
  if (S.wa) face(g, [22, 38, 42, 38, 44, 41, 20, 41], '#8a2a2a');
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1 || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var brown = '#7a4a2c', black = '#22222c', skin = '#f2d6b0', orange = '#e8862a', sky = '#8fd0ff', blue = '#3f6fd0', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function flat(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 0, hl: 0, ln: 0.6 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
function note(g, x, y, c) { oval(g, x, y, 1.8, 1.4, c); line(g, [x + 1.5, y, x + 1.5, y - 5.6], ink, 0.9); line(g, [x + 1.5, y - 5.6, x + 3.8, y - 4.4], ink, 0.9); }
function hero(id, cols, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look(id, cols[0], cols[1], cols[2], cols[3]);
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


hero('eomer', ['#c89a4a', '#3f6a3a', '#2a4a28', '#c8a050'], function (g, S) {
  var tail = S.wa ? [30, 3, 18, 2, 8, 10, 2, 26, 0, 40, 6, 30, 10, 18, 20, 8] : [30, 3, 20, 3, 11, 10, 6, 22, 7, 32, 11, 21, 15, 13, 22, 8];
  face(g, tail, white); if (S.wa) line(g, [4, 30, 1, 40], '#d8d2c4', 0.8);
  face(g, [24, 28, 45, 28, 44, 35, 38, 39, 34, 36, 30, 39, 26, 35], '#c89a4a'); line(g, [33, 31, 41, 31], '#8a6430', 0.7);
  face(g, [16, 18, 17, 9, 24, 4.6, 31, 3.6, 38, 4.6, 45, 9, 46, 18, 42, 16, 20, 16], steel);
  face(g, [16, 17, 21, 17, 21, 29, 17, 27], steel); line(g, [17, 17.2, 45, 17.2], '#4a5468', 1.4);
  line(g, [31, 3.8, 31, 16.4], '#4a5468', 0.9); dot(g, 31, 3.2, 1.6, S.wa ? gold : silver);
  if (S.wa) line(g, [17, 15.6, 45, 15.6], gold, 1);
}, function (g, S) {
  if (S.wa) cape(g, '#3f6a3a');
  oval(g, 13, 39, 7.4, 8.4, '#8a5a30'); g.lineWidth = 1.3; g.strokeStyle = '#d8b450'; g.beginPath(); A.el(13, 39, 6.6, 7.6)(g); g.stroke();
}, function (g, S) {
  staff(g, brown, 34); face(g, [0, -42, -2.4, -34, 0, -32.6, 2.4, -34], silver); line(g, [-2.6, -32, 2.6, -32], '#d8b450', 1.4);
  face(g, [0.6, -31, 6, -29, 0.6, -27.4], S.wa ? '#3f6a3a' : '#c8a050');
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -44, -6, -47], cream, 0.9); line(g, [4, -44, 6, -47], cream, 0.9); }
}, function (g) { chest(g, '#3f6a3a'); line(g, [22, 45, 42, 45], '#8a6a3a', 1.8); dot(g, 32, 45, 1, '#d8b450'); line(g, [26, 38.4, 30, 42], '#c8a050', 0.8); line(g, [38, 38.4, 34, 42], '#c8a050', 0.8); });


hero('drogo', ['#1e1a20', '#6a4a30', '#3a2d26', '#d9b25c'], function (g, S) {
  face(g, [16, 22, 16, 12, 22, 6, 31, 4.6, 40, 6, 45, 11, 46, 18, 41, 13, 31, 12.6, 21, 14], '#1e1a20');
  face(g, [26, 29.6, 45, 29.6, 44, 34, 38, 36, 32, 34, 27, 33], '#1e1a20');
  line(g, [27.4, 21.2, 33, 21.8], '#1e1a20', 1.6); line(g, [36.4, 21.8, 42, 21.2], '#1e1a20', 1.6);
  if (S.wa) { line(g, [28, 26.6, 32, 27], '#a8302c', 1); line(g, [37, 27, 41, 26.6], '#a8302c', 1); }
}, function (g, S) {
  if (S.wa) face(g, [23, 22, 12, 25, 7, 46, 14, 44, 18, 47, 22, 46], '#8a6a4a');
  var x = 20, y = 18, i, n = S.wa ? 6 : 4;
  for (i = 0; i < 7; i++) { var px = x - i * 1.4 + (i % 2 ? 1.4 : -1.4), py = y + i * 4.3; oval(g, px, py, 3.2, 2.8, i === 6 && S.wa ? '#a8302c' : '#3a3036', i % 2 ? 0.5 : -0.5); line(g, [px - 2, py - 1, px + 1.6, py + 1], '#5a4c54', 0.6); }
  for (i = 0; i < n; i++) { dot(g, x - 1 - i * 1.7, y + 5 + i * 5.2, 1.5, ink); dot(g, x - 1 - i * 1.7, y + 5 + i * 5.2, 1.1, '#f2cc5c'); }
}, function (g, S) {
  line(g, [0, 6, 0, -6], ink, 2.8); line(g, [0, 6, 0, -6], '#6a4a30', 1.4);
  curve(g, 0, -6, -1, -18, 8, -24, ink, 3.6); curve(g, 0, -6, -1, -18, 8, -24, silver, 2);
  curve(g, 8, -24, 12, -20, 11, -15, ink, 2.6); curve(g, 8, -24, 12, -20, 11, -15, silver, 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -4, -10, -4, -22, 6, -28, cream, 0.8); }
}, function (g) { chest(g, '#5a3e2a'); face(g, [22, 38, 27, 38, 29, 47, 22, 47], '#6a4a30'); face(g, [37, 38, 42, 38, 42, 47, 35, 47], '#6a4a30'); line(g, [22, 45.4, 42, 45.4], '#3a2d26', 1.8); dot(g, 30, 45.4, 0.9, '#d9b25c'); dot(g, 34, 45.4, 0.9, '#d9b25c'); });


hero('valkyrie', ['#2a1e1a', '#3a3a48', '#22222c', '#b8bcc4'], function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 45, 10, 46, 17, 40, 12.6, 31, 12, 22, 14], '#2a1e1a');
  face(g, [15, 14, 9, 18, 6, 27, 9, 34, 12, 26, 16, 20], '#2a1e1a'); dot(g, 15.4, 14.6, 1.6, S.wa ? sky : '#b8bcc4');
}, function (g, S) {
  if (S.wa) cape(g, white);
  line(g, [16, 44, 26, 21], ink, 3.2); line(g, [16, 44, 26, 21], grey, 1.6); line(g, [22, 26, 28, 28], ink, 2.4); line(g, [22, 26, 28, 28], '#b8bcc4', 1.2);
}, function (g, S) {
  blade(g, '#d8dde8', 24, 2.2); line(g, [-4, 0, 4, 0], ink, 2.6); line(g, [-4, 0, 4, 0], '#b8bcc4', 1.3);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -26, -6, -29], S.wa ? sky : cream, 1); line(g, [4, -26, 6, -29], S.wa ? sky : cream, 1); }
}, function (g, S) {
  chest(g, '#3a3a48'); face(g, [21, 37, 28, 37, 27, 41, 21, 41], '#b8bcc4'); face(g, [36, 37, 43, 37, 43, 41, 37, 41], '#b8bcc4');
  if (S.wa) { line(g, [21, 41, 28, 41], sky, 0.9); line(g, [36, 41, 43, 41], sky, 0.9); }
  line(g, [22, 45, 42, 45], '#6a5a4a', 1.6);
});


hero('mumen', ['#3a2d26', '#3a4a44', '#26302c', '#e8862a'], function (g, S) {
  face(g, [15, 20, 16, 10, 23, 4.6, 31, 3.6, 39, 4.6, 46, 10, 47, 20, 43, 18.4, 20, 18.4], '#f4f0e8');
  line(g, [16, 18.6, 46, 18.6], '#a8a49c', 1.2);
  face(g, [25, 19.6, 44, 19.6, 44, 27.4, 25, 27.4], orange); oval(g, 30.4, 23.6, 3.2, 3, '#bfe4ff'); oval(g, 39.2, 23.6, 3.2, 3, '#bfe4ff');
  dot(g, 31, 23.8, 1, ink); dot(g, 39.8, 23.8, 1, ink); line(g, [17, 22, 25, 22.6], ink, 1);
  flat(g, [40, 29, 45, 28, 45.4, 30, 40.4, 31], '#f0c8a0'); line(g, [42.6, 28.4, 42.8, 30.6], '#c89870', 0.5);
  if (S.wa) { line(g, [34, 4.4, 32, 9, 35, 12, 33, 17], ink, 0.8); flat(g, [23, 29, 27, 28.6, 27.4, 31, 23.4, 31.4], '#f0c8a0'); flat(g, [37, 6, 42, 8, 41, 10, 36, 8], '#f0c8a0'); }
}, function (g, S) { if (S.wa) cape(g, white); }, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, '#3a4a44'); line(g, [-2.2, -7, -2.2, -2], ink, 0.5); line(g, [0.4, -7.4, 0.4, -2], ink, 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -10, -9, -13], cream, 0.9); line(g, [0, -11, 0, -15], cream, 0.9); line(g, [6, -10, 9, -13], cream, 0.9); }
}, function (g, S) { chest(g, '#3a4a44'); face(g, [22, 38, 42, 38, 40, 41, 24, 41], '#26302c'); line(g, [22, 45, 42, 45], '#e8862a', 1); });


hero('iida', ['#1e2230', '#e8ecf0', '#b8c4d0', '#3f6fd0'], function (g, S) {
  if (S.wa) {
    face(g, [15, 30, 15, 12, 22, 5, 31, 4, 40, 5, 47, 12, 47, 31, 43, 34, 20, 34], '#e8ecf0');
    face(g, [24, 20.6, 45, 20.6, 45, 26.6, 24, 26.6], blue); line(g, [26, 22.6, 43, 22.6], sky, 0.8); line(g, [31, 4.4, 31, 19], '#b8c4d0', 1.2);
    return;
  }
  face(g, [16, 20, 16, 10, 22, 5.6, 31, 4.6, 40, 5.6, 46, 10, 46, 17, 36, 12, 34, 14.6, 30, 12.6, 22, 14], '#1e2230');
  g.fillStyle = 'rgba(191,228,255,.55)'; g.fillRect(26.6, 21.4, 7.4, 5.6); g.fillRect(35.4, 21.4, 7.4, 5.6); g.lineWidth = 1.4; g.strokeStyle = '#2a2a38'; g.strokeRect(26.6, 21.4, 7.4, 5.6); g.strokeRect(35.4, 21.4, 7.4, 5.6);
  line(g, [34, 23.4, 35.4, 23.4], '#3a3a48', 0.8); line(g, [17, 22.6, 26.6, 23], '#3a3a48', 0.8);
  line(g, [27.6, 22.6, 30, 22.6], white, 0.6); line(g, [36.4, 22.6, 38.8, 22.6], white, 0.6);
}, function (g, S) {
  for (var i = 0; i < 2; i++) { face(g, [17 - i * 3, 44 - i * 2, 21 - i * 3, 44 - i * 2, 20 - i * 3, 50 - i * 2, 16 - i * 3, 50 - i * 2], '#8a8a94'); if (S.wa || S.pose === 'atk') face(g, [16.4 - i * 3, 50 - i * 2, 20.6 - i * 3, 50 - i * 2, 18.5 - i * 3, 55 - i * 2], sky); }
}, function (g, S) {
  g.translate(0, -6); face(g, [-3.6, 2, 3.6, 2, 3.4, -14, 1.4, -17, -1.4, -17, -3.4, -14], skin); face(g, [-3.8, 2, 3.8, 2, 3.8, 5, -3.8, 5], '#e8ecf0'); line(g, [-1.2, -12, -1.2, -16], '#c89870', 0.5); line(g, [1.2, -12, 1.2, -16], '#c89870', 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -14, -6, -4], cream, 0.9); line(g, [6, -14, 6, -4], cream, 0.9); }
}, function (g) { chest(g, '#e8ecf0'); line(g, [32, 38, 32, 47], '#3f6fd0', 1.2); line(g, [22, 42, 42, 42], '#3f6fd0', 0.9); face(g, [22, 38, 26, 38, 26, 41, 22, 41], '#b8c4d0'); face(g, [38, 38, 42, 38, 42, 41, 38, 41], '#b8c4d0'); });


hero('quicksilver', ['#d8dce4', '#8a8a94', '#5a5a66', '#3a3a48'], function (g, S) {
  face(g, [14, 26, 14, 12, 20, 6, 27, 3, 33, 5, 39, 2.6, 44, 7, 48, 13, 47, 20, 42, 15, 36, 17, 30, 14, 23, 16, 19, 22, 18, 28], '#d8dce4');
  line(g, [22, 7, 30, 10], '#a8acb8', 0.7); line(g, [34, 6, 42, 10], '#a8acb8', 0.7);
  face(g, [21, 13, 45, 13, 45, 17, 21, 17], '#3a3a48'); oval(g, 30, 15, 3.4, 2.6, '#c8c8cc'); oval(g, 39.4, 15, 3.4, 2.6, '#c8c8cc'); dot(g, 29, 14.4, 0.8, white); dot(g, 38.4, 14.4, 0.8, white);
  curve(g, 15, 22, 17, 1, 34, 1.4, ink, 2.4); curve(g, 15, 22, 17, 1, 34, 1.4, '#5a5a66', 1.2); oval(g, 17, 24, 3.4, 4.4, '#3a3a48'); dot(g, 17, 24, 1.4, '#8a8a94');
}, function (g, S) {
  if (!S.wa) return;
  g.save(); g.globalAlpha = 0.35; face(g, [8, 46, 9, 32, 14, 24, 21, 22, 20, 46], '#bfe4ff'); g.globalAlpha = 0.2; face(g, [1, 46, 2, 33, 7, 26, 13, 24, 12, 46], '#bfe4ff'); g.restore();
}, function (g, S) {
  face(g, [-3.6, -1, 3.6, -1, 3.6, -9, -3.6, -9], '#5a5a66'); face(g, [-2.4, -7.4, 2.4, -7.4, 2.4, -4.6, -2.4, -4.6], '#c8c8cc'); dot(g, -1, -6, 0.6, ink); dot(g, 1, -6, 0.6, ink);
  curve(g, 3.6, -8, 8, -12, 6, -20, ink, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -6, -12, -6], '#bfe4ff', 1); line(g, [-7, -10, -11, -11], '#bfe4ff', 1); }
}, function (g) { chest(g, '#8a8a94'); face(g, [28, 38, 36, 38, 36, 47, 28, 47], '#3a3a48'); line(g, [28, 38, 28, 47], '#5a5a66', 0.7); line(g, [36, 38, 36, 47], '#5a5a66', 0.7); });


hero('dash', ['#e8b84a', '#c8322c', '#8a1c1c', '#22222c'], function (g, S) {
  var top = S.wa ? [16, 22, 12, 10, 6, 8, 16, 6, 10, 2, 22, 3, 30, 1, 38, 4, 45, 10, 46, 18, 40, 13, 31, 13, 22, 15]
    : [16, 22, 15, 10, 20, 6, 19, 1, 26, 5, 29, -1.6, 33, 4, 38, 0, 40, 6, 45, 9, 46, 18, 40, 13, 31, 13, 22, 15];
  face(g, top, '#e8b84a');
  face(g, [24, 20.6, 45, 20.6, 45, 26.6, 24, 26.6], '#22222c'); oval(g, 30.4, 23.6, 2.4, 2, white); oval(g, 39.2, 23.6, 2.4, 2, white); dot(g, 31, 23.8, 1, ink); dot(g, 39.8, 23.8, 1, ink);
  curve(g, 33, 31, 37, 33, 41, 30.6, ink, 0.7);
}, function (g, S) {
  if (!S.wa) return; for (var i = 0; i < 4; i++) line(g, [4, 26 + i * 5, 18, 26 + i * 5], i % 2 ? '#e8b84a' : '#c8322c', 1.2);
}, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, '#22222c'); line(g, [-2.2, -7, -2.2, -2], '#3a3a48', 0.5); line(g, [0.4, -7.4, 0.4, -2], '#3a3a48', 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -4, -12, -4], cream, 1); line(g, [-6, -8, -11, -9], cream, 1); line(g, [-6, 0, -11, 1], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [22, 45, 42, 45], '#22222c', 1.6); line(g, [22, 38.6, 42, 38.6], '#f2c84a', 0.8); });


hero('jessie', ['#c8322c', '#f4f0e8', '#d8d2c4', '#f2c84a'], function (g, S) {
  face(g, [16, 22, 16, 12, 22, 7, 31, 6, 40, 7, 46, 12, 46, 18, 40, 14, 31, 13.6, 22, 15], '#c8322c');
  face(g, [8, 13.6, 54, 13.6, 50, 10, 12, 10], '#b8282c'); face(g, [20, 10.6, 42, 10.6, 41, 2, 31, 4, 21, 2], '#c8322c'); line(g, [20.6, 9.6, 41.4, 9.6], S.wa ? '#f2c84a' : '#7a1c1c', 1.4);
  if (S.wa) star(g, 25, 9.6, 2, '#f2c84a');
}, function (g) {
  for (var i = 0; i < 6; i++) oval(g, 18 - i * 0.8 + (i % 2 ? 1 : -1), 22 + i * 4.2, 2.6, 2.4, '#c8322c', i % 2 ? 0.5 : -0.5);
  face(g, [13, 46, 17, 45, 17, 48, 13, 48], '#f2c84a');
}, function (g, S) {
  oval(g, 0, -4, 3.6, 3.6, skin); line(g, [-2.4, -6, -3.6, -11], skin, 1.6); line(g, [-0.6, -7, -0.8, -12.4], skin, 1.6); line(g, [1.2, -7, 2.2, -12], skin, 1.6);
  if (S.pose === 'atk' || S.wa) { note(g, -7, -14, '#f2c84a'); note(g, 6, -18, '#f2c84a'); }
}, function (g) {
  chest(g, '#f4f0e8'); face(g, [22, 38, 42, 38, 39, 42, 32, 40.6, 25, 42], '#f2c84a'); line(g, [22, 42, 25, 42], '#c8322c', 0.8); line(g, [39, 42, 42, 42], '#c8322c', 0.8);
  oval(g, 26, 45.4, 1.8, 1.3, brown); oval(g, 36, 44.6, 2, 1.4, brown); oval(g, 31, 46.4, 1.2, 0.9, brown);
});


hero('grievous', ['#e8e4d8', '#5a5a68', '#3a3a48', '#3a2a2a'], function (g, S) {
  face(g, [15, 26, 15, 12, 21, 5, 31, 3, 41, 5, 47, 11, 48, 22, 46, 30, 40, 37, 34, 38, 28, 34, 20, 32], '#e8e4d8');
  face(g, [26, 19.6, 34, 21, 33.4, 27, 27, 26], '#2a2228'); face(g, [36, 21, 44, 19.6, 43, 26, 37, 27], '#2a2228');
  dot(g, 30.6, 23.6, 1.3, '#f2c84a'); dot(g, 39.6, 23.6, 1.3, '#f2c84a');
  line(g, [31, 6, 31, 18], '#b8b4a8', 0.8); line(g, [34, 30, 34, 36], '#8a8478', 0.6); line(g, [37, 30, 37, 35.6], '#8a8478', 0.6); line(g, [40, 30, 40, 34.6], '#8a8478', 0.6);
  line(g, [18, 22, 24, 30], '#b8b4a8', 0.7);
}, function (g, S) {
  if (!S.wa) face(g, [23, 21, 10, 26, 7, 47, 22, 47], '#3a2a2a');
  line(g, [22, 40, 12, 34, 6, 24], ink, 2.6); line(g, [22, 40, 12, 34, 6, 24], '#8a8a94', 1.3);
  line(g, [6, 24, 2, 12], ink, 2.6); line(g, [6, 24, 2, 12], '#7ac8f8', 1.4);
  line(g, [22, 43, 10, 42, 4, 36], ink, 2.6); line(g, [22, 43, 10, 42, 4, 36], '#8a8a94', 1.3);
  line(g, [4, 36, -2, 28], ink, 2.6); line(g, [4, 36, -2, 28], '#7ae08a', 1.4);
}, function (g, S) {
  line(g, [0, 4, 0, -2], ink, 3); line(g, [0, 4, 0, -2], '#b8bcc4', 1.6);
  line(g, [0, -2, 0, -26], '#7ac8f8', 3.2); line(g, [0, -2, 0, -26], '#e8f8ff', 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -26, -6, -29], cream, 0.9); line(g, [4, -26, 6, -29], cream, 0.9); }
}, function (g, S) {
  chest(g, '#5a5a68'); face(g, [24, 38, 31, 38, 30, 44, 24, 43], '#e8e4d8'); face(g, [33, 38, 40, 38, 40, 43, 34, 44], '#e8e4d8');
  if (S.wa) { line(g, [32, 41, 32, 44], '#c83a2c', 1.2); for (var i = 0; i < 4; i++) line(g, [24 + i * 4.4, 45.4, 24 + i * 4.4, 47.4], '#b8bcc4', 1.4); }
  else line(g, [22, 45.4, 42, 45.4], '#3a3a48', 1.6);
});


hero('kakashi', ['#e4e6ea', '#4a6a3a', '#2a3448', '#2a3448'], function (g, S) {
  face(g, [16, 24, 13, 14, 8, 4, 18, 8, 17, 0, 26, 5, 30, -2.6, 35, 4, 42, 0, 43, 7, 48, 8, 46, 18, 40, 15, 31, 15, 22, 17], '#e4e6ea');
  face(g, [24, 27, 46, 27, 46, 32, 42, 36.6, 34, 38, 26, 34], '#2a3448'); line(g, [38, 27.6, 43, 30], '#3a4458', 0.6);
  if (S.wa) {
    face(g, [17, 14, 45, 12, 45, 16.4, 17, 18], '#2a3448'); face(g, [24, 13.2, 38, 12.6, 38, 16.2, 24, 16.8], '#b8bcc4');
    dot(g, 30.4, 24.2, 1.7, '#e04a4a'); dot(g, 30.4, 24.2, 0.7, ink); line(g, [29, 19.6, 30.6, 27], '#c89870', 0.5);
  } else {
    face(g, [16, 15, 46, 14, 45, 18, 34, 25.6, 26, 27, 17, 20], '#2a3448'); face(g, [22, 15.4, 36, 15, 36, 20.6, 28, 25, 22, 21], '#b8bcc4');
    line(g, [24, 17, 33, 16.8], '#8a8e9a', 0.5);
  }
}, function (g, S) { if (S.wa) cape(g, white); }, function (g, S) {
  face(g, [-4, -2, 4, -2, 4, -10, -4, -10], orange); line(g, [0, -2, 0, -10], '#a85a1c', 0.7); oval(g, 0, 0, 3, 3, '#2a3448');
  if (S.pose === 'atk' || S.wa) { var c = S.wa ? '#b48cff' : '#cfeaff'; line(g, [-2, -12, 2, -16, -1, -18, 3, -22], c, 1.1); line(g, [2, -12, 6, -14], c, 0.8); }
}, function (g) {
  chest(g, '#4a6a3a'); face(g, [24, 41, 29, 41, 29, 45, 24, 45], '#3a5a2c'); face(g, [35, 41, 40, 41, 40, 45, 35, 45], '#3a5a2c');
  face(g, [22, 38, 42, 38, 40, 40, 24, 40], '#2a3448');
});



var M = DS.WI_MOUNT, BE = DS.artBeasts, part = T.part, blob = T.blob, RRp = T.RR, E2 = T.E;
if (M && BE) {
  var mix2 = function (H, o) { var r = {}, k; for (k in H) r[k] = H[k]; for (k in o) r[k] = o[k]; return r; };
  var steed = function (o) { return { draw: function (g, H) { var h = mix2(H, o); BE.horse(g, h, true); BE.horse(g, h); } }; };
  var sway = function (H) { return H.pose === 'atk' ? 1.4 : H.pose === 'hit' ? -1.2 : 0; };
  var wheel = function (g, x, y, r, st, rim, hub) {
    g.lineWidth = 2.4; g.strokeStyle = ink; g.beginPath(); E2(g, x, y, r, r); g.stroke();
    g.lineWidth = 1.2; g.strokeStyle = rim; g.beginPath(); E2(g, x, y, r, r); g.stroke();
    for (var i = 0; i < 3; i++) { var a = (i / 3 + st * 0.11) * Math.PI; line(g, [x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r], hub, 0.45); }
    dot(g, x, y, 1.1, hub);
  };

  var trail = function (cA, cB, flame) { return { none: true, under: function (g, H) {
    var k = H.step ? 1 : 0.55, at = H.pose === 'atk' ? 1.3 : 1;
    line(g, [28 - 24 * k * at, 61.4, 30, 61.4], ink, 2.6); line(g, [28 - 24 * k * at, 61.4, 30, 61.4], cA, 1.5);
    line(g, [16 - 12 * k * at, 63.2, 22, 63.2], ink, 2); line(g, [16 - 12 * k * at, 63.2, 22, 63.2], cB, 1);
    line(g, [12 - 9 * k * at, 57, 15, 57], cB, 0.9);
    if (flame) { var f = H.step === 1 ? 1.4 : 1; part(g, function (g) { g.moveTo(26, 53); g.lineTo(26 - 5 * f * at, 54.4); g.lineTo(26, 55.8); g.closePath(); }, flame, { sd: 0, hl: 0.4, ln: 0.3 }); part(g, function (g) { g.moveTo(34, 53); g.lineTo(34 - 4 * f * at, 54.4); g.lineTo(34, 55.8); g.closePath(); }, flame, { sd: 0, hl: 0.4, ln: 0.3 }); }
  } }; };
  M.eomer = steed({ c: '#8a5a30', mane: '#3a2418', cloth: '#3f6a3a', trim: '#d8b450', helm: null, horn: null, wings: null });
  M.drogo = steed({ c: '#2e2630', mane: '#151018', cloth: null, trim: '#d9b25c', helm: null, horn: null, wings: null });
  M.valkyrie = { draw: function (g, H, S) { var h = mix2(H, { c: '#f2f0ea', mane: '#d8e0ec', wings: S.wa ? '#e4f2ff' : '#f4f6fa', cloth: S.wa ? '#3a3a48' : null, trim: '#8fd0ff', helm: null, horn: null }); BE.horse(g, h, true); h.wings = null; BE.horse(g, h); } };

  M.jessie = { draw: function (g, H, S) {
    var h = mix2(H, { c: '#b8844a', mane: '#3a2418', cloth: null, helm: null, horn: null, wings: null }); BE.horse(g, h, true); BE.horse(g, h);
    curve(g, 18, 47, 30, 49.6, 44, 46, '#7a5030', 0.5); line(g, [47.6, 27, 52, 25], '#7a5030', 0.5);
    if (S.wa) part(g, function (g) { RRp(g, 24, 38, 13, 5, 2); }, '#c8322c', { sd: 0.8, hl: 0.5 });
  } };

  M.mumen = { at: [27.4, 43.6, 0.8], draw: function (g, H) {
    var st = H.step || 0, b = sway(H);
    wheel(g, 18, 54, 7, st, '#3a3a48', '#c8c8cc'); wheel(g, 45 + b, 54, 7, st, '#3a3a48', '#c8c8cc');
    line(g, [18, 54, 28, 44, 41 + b, 44, 45 + b, 54], ink, 2.6); line(g, [18, 54, 28, 44, 41 + b, 44, 45 + b, 54], '#c8c8cc', 1.3);
    line(g, [28, 44, 31, 54, 41 + b, 44], ink, 2.2); line(g, [28, 44, 31, 54, 41 + b, 44], '#c8c8cc', 1);
    line(g, [41 + b, 44, 43 + b, 37, 47 + b, 36], ink, 2); line(g, [41 + b, 44, 43 + b, 37, 47 + b, 36], '#8a8a94', 0.9);
    line(g, [14, 45, 26, 45], ink, 1.8); line(g, [14, 45, 26, 45], '#8a8a94', 0.8); line(g, [14, 45, 18, 54], '#8a8a94', 0.6);
    part(g, function (g) { RRp(g, 25, 42.4, 6, 2.2, 1); }, '#3a3a48', { sd: 0.4, hl: 0.4 });
    var a = st * 2.1; line(g, [31 - Math.cos(a) * 3, 54 - Math.sin(a) * 3, 31 + Math.cos(a) * 3, 54 + Math.sin(a) * 3], ink, 1.2); dot(g, 47.4 + b, 36, 1.1, '#f2c84a');
  } };

  M.kakashi = { at: [27.6, 46.4, 0.8], draw: function (g, H) {
    var st = H.step || 0, c = '#8a6a4a', d = '#6a4e34', hy = H.pose === 'atk' ? 1.4 : H.pose === 'hit' ? -1.6 : 0;
    [[20, st === 1], [40, st === 2]].forEach(function (L) { part(g, function (g) { RRp(g, L[0] - 2.6, 50, 5.2, 10 - (L[1] ? 2 : 0), 2); }, d, { sd: 0.8 }); });
    part(g, function (g) { g.moveTo(16, 47); g.quadraticCurveTo(9, 44, 10, 39); g.quadraticCurveTo(13, 43, 17, 44); g.closePath(); }, c, { sd: 0.8 });
    part(g, function (g) { blob(g, [15, 47, 18, 41, 30, 40, 42, 41, 47, 46, 45, 54, 30, 55, 18, 54]); }, c, { sd: 3 });
    part(g, function (g) { blob(g, [20, 42, 30, 40.6, 40, 42, 41, 48, 30, 49, 20, 48]); }, '#2a3448', { sd: 1.6 });
    [[25, st === 2], [44, st === 1]].forEach(function (L) { part(g, function (g) { RRp(g, L[0] - 2.8, 50, 5.6, 11 - (L[1] ? 2 : 0), 2); }, c, { sd: 0.8 }); });
    part(g, function (g) { blob(g, [42, 38 + hy, 47, 32 + hy, 54, 32 + hy, 58, 38 + hy, 57, 45 + hy, 50, 47 + hy, 44, 45 + hy]); }, c, { sd: 2, hl: 0.6 });
    part(g, function (g) { blob(g, [50, 41 + hy, 58, 40 + hy, 59, 45 + hy, 54, 47 + hy]); }, '#d8b890', { sd: 0.8 });
    part(g, function (g) { g.moveTo(45, 34 + hy); g.lineTo(42, 41 + hy); g.lineTo(47, 37 + hy); g.closePath(); }, d, { sd: 0.6 });
    dot(g, 58.4, 41.4 + hy, 1, ink); dot(g, 52.4, 37 + hy, 1, ink); line(g, [51, 35.6 + hy, 54, 35 + hy], d, 0.6);
    part(g, function (g) { RRp(g, 44, 44 + hy, 10, 2.4, 1); }, '#2a3448', { sd: 0.4, hl: 0.3 });
  } };

  M.grievous = { at: [28.4, 42.4, 0.8], draw: function (g, H) {
    var st = H.step || 0, b = sway(H);
    part(g, function (g) { E2(g, 27, 51, 10, 10); }, '#2a2830', { sd: 1.4, hl: 0.3 });
    g.lineWidth = 1.6; g.strokeStyle = '#8a8a94'; g.beginPath(); E2(g, 27, 51, 8.4, 8.4); g.stroke();
    for (var i = 0; i < 4; i++) { var a = (i / 4 + st * 0.08) * Math.PI; line(g, [27 - Math.cos(a) * 8, 51 - Math.sin(a) * 8, 27 + Math.cos(a) * 8, 51 + Math.sin(a) * 8], '#5a5a68', 0.7); }
    part(g, function (g) { blob(g, [14, 45, 20, 40, 34, 39, 48 + b, 41, 53 + b, 45, 44, 48, 30, 47, 18, 49]); }, '#8a8e98', { sd: 2.4, gl: function (g) { E2(g, 30, 41, 5, 1, 0); } });
    line(g, [20, 44, 46 + b, 44], '#5a5a68', 0.8); dot(g, 51 + b, 44.6, 1.2, '#f2c84a');
    line(g, [40 + b, 41, 45 + b, 35], ink, 2); line(g, [40 + b, 41, 45 + b, 35], '#5a5a68', 1);
  } };
  M.iida = trail('#7ac8f8', '#c8ecff', '#7ac8f8');
  M.quicksilver = trail('#d8dce4', '#bfe4ff', null);
  M.dash = trail('#c8322c', '#f2c84a', null);
}
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools, LK = DS.h1Look;
if (!A || !T || !LK || !DS.WI || !DS.WI.carol) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var sky = '#8fd0ff', black = '#22222c', yellow = '#f5cf3f', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }

function skin(id, s, S) { var L = DS.WI[id].look; L.pal.s = s; L.pal.S = S; }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }
function fist(g, c, k) { oval(g, 0, -6, 4.2 * k, 4.4 * k, c); line(g, [-2.2 * k, -9, -2.2 * k, -5], ink, 0.6); line(g, [0, -9.4, 0, -5], ink, 0.6); line(g, [2.2 * k, -9, 2.2 * k, -5], ink, 0.6); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function bolt(g, x, y, k, c) { line(g, [x, y, x + 3 * k, y - 4 * k, x, y - 5 * k, x + 3 * k, y - 10 * k], ink, 2.4); line(g, [x, y, x + 3 * k, y - 4 * k, x, y - 5 * k, x + 3 * k, y - 10 * k], c, 1.1); }
function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id;
  LK.apply(null, [id].concat(look));
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


hero('carol', ['#e8c45a', '#2a3a7a', '#1a2450', '#c8322c'], function (g, S) {
  var hc = '#e8c45a';
  if (S.wa) {
    face(g, [14, 31, 15, 13, 22, 6, 31, 5, 40, 6, 47, 13, 48, 31, 44.6, 31, 45, 18, 38, 13.4, 28, 16, 22, 14.6, 18.6, 31], hc);
    flame(g, 20, 9, 0.55, '#ffd84a', '#fff6c8'); flame(g, 31, 6, 0.7, '#ffd84a', '#fff6c8'); flame(g, 42, 9, 0.55, '#ffd84a', '#fff6c8');
    dot(g, 30.4, 24.4, 1.9, white); dot(g, 39, 24.4, 1.9, white); dot(g, 30.4, 24.4, 0.9, '#ffe98a'); dot(g, 39, 24.4, 0.9, '#ffe98a');
    star(g, 9, 18, 1.8, yellow); star(g, 53, 14, 1.6, cream); star(g, 55, 27, 1.2, yellow);
  } else {
    face(g, [14, 31, 15, 13, 22, 6, 31, 5, 40, 6, 47, 13, 48, 31, 44.6, 31, 45, 18, 38, 13.4, 28, 16, 22, 14.6, 18.6, 31], hc);
    face(g, [28, 6.4, 22, 15.4, 26, 14.6], '#c8a040');
  }
}, null, function (g, S) {
  if (S.wa || S.pose === 'atk') { dot(g, 0, -6, 7.4, '#ffd84a44'); dot(g, 0, -6, 5.6, '#ffe98a66'); }
  fist(g, '#d8b040', 1.05); dot(g, -3, -11.6, 1, '#ffe98a'); dot(g, 3.4, -11, 0.9, '#ffe98a'); dot(g, 0, -13.2, 1.1, white);
  if (S.wa) { line(g, [-6, -12, -9, -17], '#ffd84a', 1); line(g, [0, -14, 0, -20], '#ffd84a', 1); line(g, [6, -12, 9, -17], '#ffd84a', 1); }
}, function (g, S) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2a3a7a');
  face(g, [22, 38, 42, 38, 42, 42.6, 35, 44.6, 32, 42.6, 29, 44.6, 22, 42.6], '#c8322c');
  line(g, [22, 45.6, 42, 45.6], '#d8b040', 1.3);
  if (S.wa) { line(g, [21, 38, 21, 47], '#ffd84a', 0.8); line(g, [43, 38, 43, 47], '#ffd84a', 0.8); }
});


hero('storm', ['#f4f0e8', '#22222c', '#14141c', '#bfe4ff'], function (g, S) {
  face(g, [13, 44, 12, 14, 20, 6, 31, 4, 41, 5, 49, 10, 55, 16, 58, 26, 52, 22, 48, 18, 49, 40, 45.4, 40, 45, 19, 40, 13.6, 30, 13, 21, 15, 18.4, 30, 17, 44], '#f4f0e8');
  line(g, [22, 9, 36, 7], '#c8c4bc', 0.7); line(g, [40, 8, 52, 14], '#c8c4bc', 0.7);
  if (S.wa) {
    dot(g, 30.4, 24.4, 2, '#e8f6ff'); dot(g, 39, 24.4, 2, '#e8f6ff'); dot(g, 30.4, 24.4, 3.2, '#bfe4ff44'); dot(g, 39, 24.4, 3.2, '#bfe4ff44');
    oval(g, 31, -3, 13, 4, '#4a4a62'); oval(g, 23, -2, 6, 3.4, '#5a5a74'); oval(g, 39, -2.6, 7, 3.6, '#5a5a74');
    bolt(g, 28, 4, 0.7, '#fff6a0');
  } else { eyes(g, '#1b1626', 1.4); dot(g, 30.8, 24, 0.5, white); dot(g, 39.4, 24, 0.5, white); }
  line(g, [32, 30.4, 37, 30.4], '#4a2a1c', 0.8);
}, function (g, S) {
  face(g, S.wa ? [24, 21, 4, 20, -2, 47, 23, 47] : [23, 21, 9, 24, 5, 47, 22, 47], '#22222c');
  face(g, S.wa ? [22, 24, 7, 25, 3, 45, 21, 45] : [21, 25, 11, 27, 9, 45, 21, 45], '#3a3a58');
  if (S.wa) { line(g, [6, 30, 1, 38], '#bfe4ff', 0.7); line(g, [10, 34, 6, 44], '#bfe4ff', 0.7); }
}, function (g, S) {
  oval(g, 0, -4, 3, 3.2, '#7a4a30');
  bolt(g, -3, -8, 0.9, '#fff6a0');
  if (S.pose === 'atk' || S.wa) { bolt(g, 2, -12, 1.1, '#ffffff'); dot(g, 1, -18, 2.4, '#bfe4ff55'); }
}, function (g) {
  chest(g, '#22222c'); line(g, [22, 41, 42, 41], '#4a4a62', 0.8); face(g, [29, 38, 35, 38, 32, 42.6], '#7a4a30');
  line(g, [22, 45.6, 42, 45.6], '#c9d2e4', 1.1);
});


hero('kara', ['#f2d25c', '#2f4fa8', '#1c3566', '#c8322c'], function (g, S) {
  face(g, [14, 37, 14.6, 13, 22, 6, 31, 4.6, 40, 6, 47.6, 13, 48, 37, 44.6, 37, 45, 19, 41, 14, 33, 12.4, 26, 15.4, 22, 14.4, 18.6, 37], '#f2d25c');
  line(g, [23, 8, 30, 6.4], '#fff1b6', 0.8); line(g, [16.4, 20, 17, 34], '#c8a83c', 0.7); line(g, [46, 20, 46, 34], '#c8a83c', 0.7);
  if (S.wa) { line(g, [30.4, 24.4, 33, 24.4], '#ff6a4a', 1.4); line(g, [39, 24.4, 41.6, 24.4], '#ff6a4a', 1.4); dot(g, 30.4, 24.4, 2.6, '#ff6a4a44'); dot(g, 39, 24.4, 2.6, '#ff6a4a44'); }
}, function (g, S) {
  face(g, S.wa ? [23, 21, 9, 26, 5, 50, 22, 49] : [23, 21, 12, 26, 11, 40, 22, 40], '#c8322c');
  if (S.wa) { line(g, [11, 30, 8, 46], '#ffffff66', 0.8); curve(g, 2, 22, -2, 32, 3, 44, '#ffffff88', 0.8); }
}, function (g, S) {
  fist(g, '#f4d0b0', 0.95);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -4, -12, -2], '#ffffff', 0.9); line(g, [-6, -8, -12, -8], '#ffffff', 0.9); line(g, [-5, -12, -10, -14], '#ffffff', 0.8); }
}, function (g) {
  chest(g, '#2f4fa8'); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#c8322c'); line(g, [22, 44, 42, 44], '#f2c84a', 0.9);
  face(g, [26, 38, 32, 41.4, 38, 38], '#1c3566');
});


hero('marco', ['#e8c45a', '#7a4fa8', '#4a2f6a', '#3f6fd0'], function (g, S) {
  face(g, [24, 14, 22, 6, 26, 8, 27, -1, 31, 5, 33, -3, 36, 5, 40, 0, 40, 8, 44, 6, 41, 14, 32, 12], '#e8c45a');
  face(g, [16, 18, 18, 13, 23, 12.6, 22, 17], '#d8b450'); face(g, [46, 18, 44, 13, 41, 12.6, 42, 17], '#d8b450');
  line(g, [28, 22.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 41.6, 22.6], ink, 1.1);
  if (S.wa) { flame(g, 33, 1, 0.55, '#4ad8ff', '#f2e05a'); dot(g, 30.4, 24.6, 1.2, '#4ad8ff'); dot(g, 39, 24.6, 1.2, '#4ad8ff'); }
}, function (g, S) {
  if (!S.wa) return;
  face(g, [22, 26, 10, 16, 2, 14, 6, 22, -2, 26, 6, 31, 0, 37, 9, 38, 4, 45, 16, 41, 22, 40], '#3fa8f0');
  face(g, [20, 28, 10, 21, 6, 25, 10, 31, 6, 36, 14, 36, 20, 37], '#8ae8ff');
  dot(g, 2, 15, 1.2, '#f2e05a'); dot(g, -1.4, 26, 1.2, '#f2e05a'); dot(g, 1, 37, 1.2, '#f2e05a');
}, function (g, S) {
  oval(g, 0, -4, 3, 3.2, '#f0c8a0');
  flame(g, 0, -8, S.wa || S.pose === 'atk' ? 0.75 : 0.5, '#4ad8ff', '#f2e05a');
}, function (g, S) {
  chest(g, '#7a4fa8'); face(g, [28, 38, 36, 38, 35, 44, 29, 44], '#f0c8a0'); line(g, [32, 39, 32, 43], '#d8a888', 0.6);
  face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#3f6fd0');
  if (S.wa) { line(g, [22, 39, 26, 42], '#4ad8ff', 0.9); line(g, [42, 39, 38, 42], '#4ad8ff', 0.9); }
});


hero('boba', ['#4a6b52', '#5a7a4a', '#3a5030', '#7a5a3a'], function (g, S) {
  var hm = S.wa ? '#3a5a42' : '#4a6b52';
  oval(g, 31, 20, 15.4, 15, hm);
  face(g, [21, 19.6, 43, 19.6, 43, 23.6, 34.4, 23.6, 34.4, 32, 29.6, 32, 29.6, 23.6, 21, 23.6], '#16161e');
  face(g, [17, 16, 45, 16, 45, 18, 17, 18], S.wa ? '#22222c' : '#8a3a2c');
  line(g, [46, 18, 50, 6], ink, 2); line(g, [46, 18, 50, 6], grey, 1); dot(g, 50, 6, 1.2, '#c8322c');
  if (!S.wa) { line(g, [22, 10, 26, 12.6], '#2f4a36', 0.7); line(g, [38, 27, 41, 30], '#2f4a36', 0.7); line(g, [37, 9, 39, 8], '#c8d8b8', 0.6); }
  else line(g, [24, 9, 38, 9], '#6a8a72', 0.7);
}, function (g, S) {
  oval(g, 14, 28, 4, 9, '#6a6a74'); oval(g, 8, 29, 3.6, 8.4, '#6a6a74');
  face(g, [10, 36, 17, 36, 16, 40, 11, 40], '#3a3a44'); face(g, [5, 36.6, 11, 36.6, 10, 40.4, 6, 40.4], '#3a3a44');
  dot(g, 11, 20, 2.4, '#c8322c');
  if (S.wa) face(g, [22, 22, 13, 26, 10, 46, 22, 46], '#c8b48a');
}, function (g, S) {
  line(g, [0, 4, 0, -16], ink, 4); line(g, [0, 4, 0, -16], '#5a5a62', 2.4); line(g, [-3, -2, 3, -2], ink, 2.6); line(g, [-3, -2, 3, -2], '#3a3a44', 1.2);
  line(g, [0, -10, 2.6, -10], '#8a8a94', 1); dot(g, 0, -17, 1, '#3a3a44');
  if (S.pose === 'atk') { dot(g, 0, -20, 2.6, '#ff9a3a'); dot(g, 0, -20, 1.2, white); }
}, function (g, S) {
  chest(g, S.wa ? '#3a5a42' : '#5a7a4a');
  face(g, [24, 38.6, 31, 38.6, 31, 42.6, 24, 42.6], S.wa ? '#2a3a2e' : '#6a8a5a'); face(g, [33, 38.6, 40, 38.6, 40, 42.6, 33, 42.6], S.wa ? '#2a3a2e' : '#6a8a5a');
  face(g, [22, 44.4, 42, 44.4, 42, 47, 22, 47], '#7a5a3a');
  if (S.wa) face(g, [22, 37, 30, 37, 24, 44, 22, 44], '#c8b48a');
  else line(g, [26, 40, 29, 41.6], '#3a5030', 0.6);
});


hero('tatsumaki', ['#4ac46a', '#22222c', '#121218', '#7af08a'], function (g, S) {
  var hc = '#4ac46a', up = S.wa ? -3 : 0;
  face(g, [15, 22 + up, 14, 12 + up, 22, 5 + up, 31, 3.6 + up, 40, 5 + up, 48, 12 + up, 47, 22, 42, 15, 31, 13.4, 21, 15], hc);
  face(g, [16, 18, 8, 26, 9, 32, 13, 28, 17, 33, 21, 22], hc); face(g, [46, 18, 54, 26, 53, 32, 49, 28, 45, 33, 42, 22], hc);
  curve(g, 9, 31, 7, 35, 11, 35, '#2f8a48', 1); curve(g, 53, 31, 55, 35, 51, 35, '#2f8a48', 1);
  line(g, [27, 21.6, 32.4, 22.6], ink, 1.1); line(g, [37, 22.6, 42.4, 21.6], ink, 1.1);
  if (S.wa) {
    dot(g, 9, 10, 2, '#8a7a6a'); dot(g, 54, 8, 1.6, '#8a7a6a'); dot(g, 5, 22, 1.4, '#8a7a6a'); dot(g, 58, 20, 1.8, '#8a7a6a');
    curve(g, 6, 14, 31, -10, 56, 14, '#7af08a', 0.8); curve(g, 4, 18, 31, -14, 58, 18, '#7af08a55', 1.4);
  }
}, null, function (g, S) {
  oval(g, 0, -4, 2.8, 3, '#f4d6b8'); line(g, [0, -6, 0, -12], ink, 2.4); line(g, [0, -6, 0, -12], '#f4d6b8', 1.2);
  dot(g, 0, -14, S.wa || S.pose === 'atk' ? 4.4 : 3, '#7af08a55'); dot(g, 0, -14, 1.4, '#c8ffd0');
  if (S.wa || S.pose === 'atk') { curve(g, -6, -10, 0, -20, 6, -10, '#7af08a', 0.9); }
}, function (g, S) {
  chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 42], '#3a3a4a'); line(g, [36, 41, 38, 47], '#3a3a4a', 0.8);
  if (S.wa) { line(g, [21, 38, 21, 47], '#7af08a', 0.9); line(g, [43, 38, 43, 47], '#7af08a', 0.9); }
});


hero('hange', ['#7a4a2c', '#8a6a4a', '#5a4430', '#e8e0d0'], function (g, S) {
  var hc = '#7a4a2c';
  face(g, [15, 24, 15, 12, 22, 6, 31, 5, 40, 6, 47, 12, 47, 22, 43, 16, 36, 18, 31, 13.4, 25, 17, 20, 16, 18, 26], hc);
  face(g, [44, 10, 52, 6, 56, 12, 53, 13, 55, 19, 49, 15], hc); line(g, [45, 10, 48, 13], '#c8322c', 1.2);
  line(g, [16, 12.6, 46, 12.6], ink, 1.6);
  dot(g, 26, 11, 4, ink); dot(g, 26, 11, 3, '#9fd8ff'); dot(g, 36, 11, 4, ink); dot(g, 36, 11, 3, '#9fd8ff'); dot(g, 25, 10, 0.9, white); dot(g, 35, 10, 0.9, white);
  if (S.wa) { line(g, [17, 19, 46, 27], ink, 1); dot(g, 30.4, 24.4, 3, '#16161e'); }
}, function (g, S) { if (S.wa) cape(g, '#3f6b42'); }, function (g, S) {
  face(g, [-3, 0, 3, 0, 3, 5, -3, 5], '#6a6a74');
  if (S.wa) { line(g, [0, 2, 0, -18], ink, 4.4); line(g, [0, 2, 0, -18], '#4a4a54', 3); face(g, [-2.2, -18, 2.2, -18, 0, -23], silver); line(g, [-2.4, -6, 2.4, -6], '#c8322c', 1); }
  else { line(g, [0, 2, 0, -22], ink, 2.6); line(g, [0, 2, 0, -22], silver, 1.4); line(g, [0.5, -2, 0.5, -20], white, 0.4); }
}, function (g, S) {
  chest(g, '#8a6a4a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#e8e0d0');
  line(g, [23, 38.6, 30, 47], ink, 1.3); line(g, [41, 38.6, 34, 47], ink, 1.3); line(g, [22, 45.2, 42, 45.2], '#5a4430', 1.2);
});


hero('kaitokid', ['#3a2a22', '#f4f4f0', '#c8c8c4', '#3a6fd0'], function (g, S) {
  face(g, [16, 20, 18, 14, 24, 17, 30, 13, 36, 16.4, 42, 13.6, 46, 18, 47, 24, 43, 20, 36, 18, 30, 16, 22, 19], '#3a2a22');
  face(g, [13, 14, 49, 14, 49, 17, 13, 17], '#f4f4f0'); face(g, [19, 14, 20, -4, 43, -4, 44, 14], '#f4f4f0');
  face(g, [19.6, 9, 43.4, 9, 43.6, 12, 19.4, 12], '#3a6fd0');
  dot(g, 39, 24.4, 3, ink); dot(g, 39, 24.4, 2.2, '#e8f4ff'); dot(g, 39.3, 24.4, 1, ink); line(g, [41.6, 26, 45, 34], '#c9d2e4', 0.6);
  if (S.wa) { line(g, [22, -2, 40, -2], '#ffffff', 0.7); }
}, function (g, S) {
  if (S.wa) { dot(g, 12, 6, 11, '#fff6c855'); dot(g, 12, 6, 8, '#fff6c8'); dot(g, 9, 4, 1.6, '#e8dca8'); dot(g, 15, 9, 1.2, '#e8dca8'); }
  face(g, [23, 21, 8, 24, 3, 47, 22, 47], '#f4f4f0'); face(g, [21, 26, 10, 28, 7, 46, 21, 46], '#d8d8d4');
}, function (g, S) {
  face(g, [-2.4, 0, 2.4, 0, 2.4, 4, -2.4, 4], '#d8d8d4'); face(g, [-3, -2, 4, -2, 4, -8, -3, -8], '#f4f4f0'); face(g, [3.6, -7, 9, -7, 9, -4, 3.6, -4], '#d8d8d4');
  face(g, [-2, -9, 3, -9, 3, -15, -2, -15], '#c8322c'); line(g, [-1, -14, 2, -10], '#ffffff', 0.5);
  if (S.pose === 'atk' || S.wa) { face(g, [10, -10, 14, -10, 14, -15, 10, -15], '#c8322c'); face(g, [15, -14, 19, -14, 19, -19, 15, -19], '#c8322c'); }
}, function (g, S) {
  chest(g, '#f4f4f0'); face(g, [28, 38, 36, 38, 34, 44, 30, 44], '#3a6fd0'); face(g, [31, 38, 33, 38, 33.6, 44, 32, 46, 30.4, 44], '#c8322c');
  line(g, [22, 38.4, 28, 46], '#c8c8c4', 0.8); line(g, [42, 38.4, 36, 46], '#c8c8c4', 0.8);
  if (S.wa) { oval(g, 43, 36, 3.6, 2.6, '#ffffff'); dot(g, 46, 35, 1.6, '#ffffff'); dot(g, 46.6, 34.6, 0.5, ink); face(g, [47.4, 35, 49, 35.4, 47.4, 36], '#f2a03a'); }
});

skin('storm', '#7a4a30', '#5a3422');


hero('gohan', ['#22222c', '#6a4a9a', '#4a2f6a', '#c8322c'], function (g, S) {
  if (S.wa) {
    face(g, [14, 24, 10, 8, 18, 10, 18, -2, 25, 6, 28, -8, 33, 4, 39, -7, 40, 5, 47, -2, 46, 10, 54, 8, 48, 24, 43, 15, 31, 13.6, 21, 15], '#eef0f4');
    face(g, [30, 12, 33, 22, 34.6, 13], '#eef0f4');
    dot(g, 30.4, 24.4, 1.7, '#e0242c'); dot(g, 39, 24.4, 1.7, '#e0242c');
    line(g, [8, 14, 4, 20, 7, 21, 3, 28], '#ffffff', 0.8); line(g, [54, 12, 58, 18, 55, 19, 59, 26], '#ffffff', 0.8);
  } else {
    face(g, [14, 22, 12, 10, 18, 11, 19, 3, 25, 7, 29, 1, 33, 6, 39, 1.6, 41, 7, 46, 5, 46, 12, 50, 13, 48, 22, 43, 15, 31, 13.6, 21, 15], '#22222c');
    face(g, [30, 12, 32.6, 21, 34.6, 13], '#22222c');
  }
}, null, function (g, S) {
  oval(g, 0, -4, 3, 3.2, '#f0c8a0');
  dot(g, 0, -10, S.wa || S.pose === 'atk' ? 5.4 : 3.8, S.wa ? '#bfe8ff66' : '#f2e05a66'); dot(g, 0, -10, S.wa || S.pose === 'atk' ? 3 : 2.2, S.wa ? '#e8f8ff' : '#fff6a0');
}, function (g, S) {
  chest(g, S.wa ? '#5a3a8a' : '#6a4a9a'); face(g, [27, 38, 32, 43, 37, 38], '#4a2f6a');
  face(g, [22, 44, 42, 44, 42, 46.6, 22, 46.6], '#c8322c'); line(g, [30, 46.6, 28.6, 49], '#c8322c', 1.2); line(g, [34, 46.6, 35.4, 49], '#c8322c', 1.2);
  if (S.wa) { line(g, [22, 38, 22, 42], '#f0c8a0', 2); line(g, [42, 38, 42, 42], '#f0c8a0', 2); }
});


hero('ulquiorra', ['#22222c', '#f4f4f0', '#c8c8c4', '#4ad86a'], function (g, S) {
  face(g, [14, 36, 14, 12, 22, 6, 31, 5, 40, 6, 48, 12, 48, 36, 45, 36, 45, 18, 39, 14, 34, 18, 30, 13.6, 22, 16, 18, 36], '#22222c');
  dot(g, 30.4, 24, 1.6, '#3aa85a'); dot(g, 39, 24, 1.6, '#3aa85a'); dot(g, 30.4, 24, 0.7, '#0e2a16'); dot(g, 39, 24, 0.7, '#0e2a16');
  line(g, [30.4, 26, 30.2, 30], '#3aa85a', S.wa ? 1.4 : 0.9); line(g, [39, 26, 39.2, 30], '#3aa85a', S.wa ? 1.4 : 0.9);
  if (S.wa) {
    face(g, [17, 10, 10, -4, 20, 6], '#e8e8e0'); face(g, [45, 10, 52, -4, 42, 6], '#e8e8e0');
  } else {
    face(g, [14, 16, 15, 8, 22, 4, 26, 9, 21, 13, 16, 18], '#e8e8e0'); face(g, [16, 8, 11, -2, 19, 5], '#e8e8e0'); line(g, [17, 9, 22, 12], '#b8b8b0', 0.6);
  }
}, function (g, S) {
  if (S.wa) {
    face(g, [22, 26, 12, 12, 4, 10, 6, 18, -2, 20, 4, 28, -4, 34, 6, 36, 4, 44, 14, 38, 22, 40], '#16161e');
    line(g, [20, 28, 6, 14], '#3a3a48', 0.7); line(g, [20, 32, 1, 26], '#3a3a48', 0.7); line(g, [20, 36, 4, 40], '#3a3a48', 0.7);
  } else face(g, [23, 21, 12, 24, 9, 47, 22, 47], '#e8e8e4');
}, function (g, S) {
  if (S.wa) {
    line(g, [0, 6, 0, -26], '#2a8a4a', 3); line(g, [0, 6, 0, -26], '#9affb0', 1.2); face(g, [-3, -24, 3, -24, 0, -32], '#4ad86a');
    line(g, [-2, -8, 2, -12, -2, -14, 2, -18], '#c8ffd8', 0.6);
  } else {
    oval(g, 0, -4, 2.8, 3, '#eef0ec'); line(g, [0, -6, 0, -11], ink, 2); line(g, [0, -6, 0, -11], '#eef0ec', 1);
    if (S.pose === 'atk') { dot(g, 0, -13, 4.4, '#4ad86a66'); dot(g, 0, -13, 2.2, '#c8ffd8'); } else dot(g, 0, -13, 1.2, '#4ad86a');
  }
}, function (g, S) {
  chest(g, S.wa ? '#16161e' : '#f4f4f0'); dot(g, 32, 39.6, 1.6, '#0e0e14');
  if (!S.wa) { line(g, [32, 41.4, 32, 47], '#c8c8c4', 0.8); face(g, [22, 44.4, 42, 44.4, 42, 46.6, 22, 46.6], '#22222c'); }
  else { line(g, [24, 42, 40, 42], '#2a8a4a', 0.7); }
});
skin('ulquiorra', '#eef0ec', '#c8ccc6');




var MT = DS.WI_MOUNT;
if (MT) {
  var lean = function (H) { return H.pose === 'atk' ? 0.24 : H.pose === 'hit' ? -0.06 : 0.13; };
  var AT = [30, 40.6, 0.8];

  var glow = function (g, c, c2) { line(g, [22, 54.6, 38, 54.6], c, 3); line(g, [25, 54.6, 35, 54.6], c2, 1.2); };      // 반투명 빛깔은 면(part) 붓에 넣지 않는다: 그늘을 섞어 빛깔이 틀어졌다

  var wind = function (g, H, c) { var k = H.pose === 'atk' ? 1.4 : 1; line(g, [14 - 8 * k, 26, 20, 26], c, 0.9); line(g, [10 - 8 * k, 34, 18, 34], c, 0.9); line(g, [14 - 6 * k, 44, 22, 44], c, 0.8); };
  var fly = function (back, front) { return { at: AT, tilt: lean, back: back, front: front }; };
  MT.carol = fly(function (g, H, S) {
    wind(g, H, '#ffe98a'); glow(g, '#ffd84a88', '#fff6c8');
    if (S.wa) { star(g, 8, 20, 1.6, '#ffd84a'); star(g, 12, 46, 1.3, '#fff6c8'); }
  });
  MT.storm = fly(function (g, H, S) {
    curve(g, 8, 50, 20, 58, 34, 52, '#bfe4ff', 1); curve(g, 14, 44, 26, 52, 40, 47, '#bfe4ff88', 0.9);
    oval(g, 24, 54, 6, 2.4, '#8a8aa0'); oval(g, 33, 54.6, 7, 2.6, '#9a9ab0'); oval(g, 40, 54, 4.6, 2, '#8a8aa0');
    if (S.wa) bolt(g, 30, 60, 0.5, '#fff6a0');
  });
  MT.kara = fly(function (g, H) { wind(g, H, '#ffffff'); line(g, [2, 30, 12, 30], '#ffffff88', 0.7); glow(g, '#8ab8ff66', '#ffffff'); });
  MT.marco = fly(function (g, H, S) {
    var k = S.wa ? 1.2 : 1, up = H.pose === 'atk' ? -3 : 0;
    face(g, [28, 30, 16, 16 + up, 4, 12 + up, 8, 20, 0, 24, 8, 29, 2, 35, 12, 36, 8, 43, 20, 39, 28, 38], '#3fa8f0');
    face(g, [27, 31, 17, 21 + up, 9, 20 + up, 12, 26, 7, 30, 13, 33, 12, 38, 20, 36, 27, 36], '#8ae8ff');
    if (S.wa) { dot(g, 4, 12 + up, 1.2, '#f2e05a'); dot(g, 0, 24, 1.2, '#f2e05a'); dot(g, 2, 35, 1.2, '#f2e05a'); }
    face(g, [26, 50, 22, 58, 30, 54, 34, 60, 36, 52], '#3fa8f0'); dot(g, 30, 55, 1 * k, '#f2e05a');
  });
  MT.boba = fly(function (g, H, S) {
    var f = H.pose === 'atk' ? 1.4 : 1;
    face(g, [17, 42, 15, 42 + 9 * f, 19, 46, 21, 42 + 8 * f, 23, 42], '#ff9a3a'); face(g, [18, 42, 17.6, 42 + 5 * f, 20, 44, 21, 42], '#fff6a0');
    face(g, [24, 43, 22.6, 43 + 7 * f, 26, 47, 28, 43 + 6 * f, 29, 43], '#ff9a3a'); face(g, [25, 43, 25, 43 + 4 * f, 27, 45, 28, 43], '#fff6a0');
    line(g, [15, 58, 21, 58], '#9a9aa466', 2.4); line(g, [25, 59, 30, 59], '#9a9aa466', 2);
    if (S.wa) line(g, [8, 52, 14, 50], '#c8b48a', 1);
  });
  MT.tatsumaki = fly(function (g, H, S) {
    curve(g, 12, 30, 30, 4, 48, 30, '#7af08a', 0.8); curve(g, 12, 32, 30, 58, 48, 32, '#7af08a88', 0.8);
    dot(g, 9, 40, 1.8, '#8a7a6a'); dot(g, 52, 44, 1.5, '#8a7a6a'); dot(g, 14, 54, 1.3, '#8a7a6a'); glow(g, '#7af08a66', '#c8ffd0');
    if (S.wa) { dot(g, 50, 16, 1.8, '#8a7a6a'); dot(g, 6, 22, 1.4, '#8a7a6a'); }
  });
  MT.hange = fly(function (g, H) {
    var k = H.pose === 'atk' ? 3 : 0;
    line(g, [30, 38, 62, 2 + k], ink, 1.4); line(g, [30, 38, 62, 2 + k], '#c9d2e4', 0.6);
    line(g, [34, 38, 63, 12 + k], ink, 1.4); line(g, [34, 38, 63, 12 + k], '#c9d2e4', 0.6);
    line(g, [15, 46, 21, 46], '#e8e8e8aa', 3); line(g, [10, 48, 14, 48], '#e8e8e866', 2.4);
  });
  MT.kaitokid = fly(function (g, H, S) {
    var b = H.pose === 'atk' ? 2 : 0;
    face(g, [30, 18, 2, 24 + b, 4, 28 + b, 10, 26 + b, 14, 30 + b, 20, 27, 26, 30, 32, 27, 38, 30, 44, 27, 50, 30 - b, 56, 26 - b, 62, 22 - b, 34, 16], '#f4f4f0');
    line(g, [4, 26 + b, 30, 19, 60, 23 - b], '#c8c8c4', 0.6); line(g, [20, 27, 30, 19, 44, 27], '#c8c8c4', 0.5);
    if (S.wa) { dot(g, 56, 8, 5, '#fff6c855'); dot(g, 56, 8, 3.6, '#fff6c8'); }
  });
  MT.gohan = fly(function (g, H, S) {
    var c = S.wa ? '#e8f8ff' : '#f2e05a';
    curve(g, 18, 46, 12, 32, 18, 16, c + 'aa', 1); curve(g, 42, 46, 48, 32, 42, 14, c + 'aa', 1);
    line(g, [16, 40, 12, 46], c, 0.8); line(g, [44, 40, 48, 47], c, 0.8); glow(g, c + '88', '#ffffff');
  });
  MT.ulquiorra = fly(function (g, H, S) {
    glow(g, '#4ad86a77', '#c8ffd8');
    if (!S.wa) { line(g, [14, 28, 8, 28], '#e8e8e488', 0.7); line(g, [16, 38, 9, 38], '#e8e8e488', 0.7); }
  });
}
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1 || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', black = '#22222c';
var skin = '#f2d6b0', sky = '#8fd0ff', pink = '#ff9db8', brown = '#7a4a2c', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }

function skinOver(g, c) { oval(g, 31, 21.4, 14.6, 13.4, c); }
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
function shine(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.8); line(g, [x, y - r, x, y + r], c, 0.8); dot(g, x, y, 0.7, white); }
function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look(id, look[0], look[1], look[2], look[3]);
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


hero('kizaru', ['#3a2a1c', '#e8c84a', '#a88a2c', '#fff6a0'], function (g, S) {
  face(g, [16, 21, 16.6, 11, 24, 6, 31, 5.2, 39, 6, 46, 11, 46.4, 19, 41, 12.6, 31, 11.6, 22, 13], '#3a2a1c');
  face(g, [24, 6.6, 31, 9.6, 38, 6.6, 31, 5.2], '#4a382a');
  oval(g, 30.2, 24.4, 3.4, 3, '#6a4a2c'); oval(g, 39.2, 24.4, 3.4, 3, '#6a4a2c');
  line(g, [33.6, 24, 35.8, 24], ink, 0.8); line(g, [26.8, 23.6, 21, 22.4], ink, 0.7);
  dot(g, 29, 23.4, 0.8, S.wa ? '#fff6a0' : '#a8805a'); dot(g, 38, 23.4, 0.8, S.wa ? '#fff6a0' : '#a8805a');
  curve(g, 33, 31.4, 36, 32.6, 39, 31.2, ink, 0.8);
  if (S.wa) { shine(g, 12, 16, 2.4, '#fff6a0'); shine(g, 51, 11, 2, '#fff6a0'); dot(g, 49, 26, 0.9, '#fff6a0'); dot(g, 13, 28, 0.8, '#fff6a0'); }
}, function (g, S) {
  cape(g, '#f4f0e8'); line(g, [10, 26, 7, 46], '#d8d2c4', 0.8);
  if (S.wa) { dot(g, 8, 44, 1, '#fff6a0'); dot(g, 5, 40, 0.8, '#fff6a0'); dot(g, 9, 36, 0.7, '#fff6a0'); }
}, function (g, S) {
  if (S.wa) {
    line(g, [0, 4, 0, -30], '#e8c84a', 4.2); line(g, [0, 4, 0, -30], '#fff6a0', 2.4); line(g, [0, 2, 0, -28], white, 0.8);
    line(g, [-4, 0, 4, 0], '#a88a2c', 2.2); fist(g, skin, 0.7);
    if (S.pose === 'atk') { shine(g, 0, -33, 3, white); curve(g, -8, -22, -11, -30, -5, -34, '#fff6a0', 1); }
    return;
  }
  oval(g, 0, -4, 3.4, 3.6, skin); line(g, [-1, -7, -1, -12], skin, 1.6); line(g, [1.4, -7, 1.6, -12], skin, 1.6);
  dot(g, 0.3, -15, S.pose === 'atk' ? 3.4 : 2.2, '#fff6a0'); dot(g, 0.3, -15, S.pose === 'atk' ? 1.6 : 1, white);
  if (S.pose === 'atk') { line(g, [-6, -15, 6, -15], '#fff6a0', 0.8); line(g, [0.3, -21, 0.3, -9], '#fff6a0', 0.8); }
}, function (g) {
  chest(g, '#e8c84a'); line(g, [25.4, 38, 25.4, 47], '#a88a2c', 0.8); line(g, [38.6, 38, 38.6, 47], '#a88a2c', 0.8);
  face(g, [28.6, 38, 35.4, 38, 32, 42], white); face(g, [31, 39, 33, 39, 33.6, 45, 32, 46.4, 30.4, 45], '#a88a2c');
});


hero('sengoku', ['#22222c', '#e8e4dc', '#2a3a6a', '#f2c84a'], function (g, S) {
  var gl = S.wa ? '#f2c84a' : null;
  dot(g, 16.4, 19, 6, black); dot(g, 45.6, 19, 6, black); dot(g, 19.4, 13, 5.4, black); dot(g, 42.6, 13, 5.4, black);
  if (gl) { skinOver(g, gl); dot(g, 30.4, 24.4, 1, ink); dot(g, 39, 24.4, 1, ink); curve(g, 28, 21.6, 30.4, 20.6, 33, 21.6, '#a8801c', 0.7); curve(g, 37, 21.6, 39, 20.6, 41.4, 21.6, '#a8801c', 0.7); }
  else { oval(g, 30.4, 24.4, 2.9, 2.6, '#dcecf4'); oval(g, 39.2, 24.4, 2.9, 2.6, '#dcecf4'); dot(g, 30.6, 24.6, 1, ink); dot(g, 39.4, 24.6, 1, ink); line(g, [33.3, 24, 36.3, 24], ink, 0.7); line(g, [27.5, 23.8, 22, 22.6], ink, 0.6); }
  face(g, [19, 13, 43, 13, 42, 7.4, 20, 7.4], white); face(g, [18, 13, 44, 13, 44, 15.6, 18, 15.6], '#2a3a6a');
  face(g, [24, 7.6, 27.6, 4, 30, 5.6, 33, 3.4, 38, 5, 35, 7.6], '#f4f4f4'); line(g, [27, 6.4, 37, 5.4], '#b8b8c0', 0.5); dot(g, 29, 5.4, 0.7, ink); face(g, [27.8, 5, 25, 6, 27.6, 6.4], gold);
  curve(g, 26, 30.6, 31, 29.2, 36, 30.6, black, 1.3); curve(g, 36, 30.6, 41, 29.2, 44, 30.6, black, 1.3);
  var bx = [34.6, 35, 35.2, 35.6, 36, 36.4], i;
  for (i = 0; i < bx.length; i++) oval(g, bx[i], 34 + i * 3, 2.2 - i * 0.12, 1.9, black);
  dot(g, 36.4, 51.6, 1.2, gold);
  if (S.wa) { curve(g, 6, 26, 7, 8, 18, 4, gold, 1.4); curve(g, 56, 26, 55, 8, 44, 4, gold, 1.4); }
}, function (g, S) { cape(g, S.wa ? '#f2c84a' : '#f4f0e8'); }, function (g, S) {
  var c = S.wa ? '#f2c84a' : skin;
  oval(g, 0, -6, 4.6, 5.4, c); line(g, [-3, -11, -3.4, -16], c, 1.7); line(g, [-1, -11.4, -1, -17], c, 1.7); line(g, [1, -11.4, 1.2, -17], c, 1.7); line(g, [3, -11, 3.6, -15.4], c, 1.7);
  if (S.pose === 'atk' || S.wa) { curve(g, -9, -6, -10, -16, 0, -20, gold, 1.2); curve(g, 9, -6, 10, -16, 0, -20, gold, 1.2); }
}, function (g, S) {
  chest(g, '#2a3a6a'); face(g, [22, 38, 27, 38, 27, 47, 22, 47], S.wa ? '#f2c84a' : '#f4f0e8'); face(g, [37, 38, 42, 38, 42, 47, 37, 47], S.wa ? '#f2c84a' : '#f4f0e8');
  line(g, [27, 43, 37, 43], '#1a2440', 1);
});


hero('kisame', ['#3a5a8a', '#22222c', '#16161e', '#a8323c'], function (g, S) {
  var sk = S.wa ? '#5a88b4' : '#7a9ab0';
  face(g, [16, 22, 12, 10, 19, 11.6, 21, 5, 27, 9, 31.6, 3.4, 36.6, 8.6, 42, 4.6, 44.6, 11.6, 51, 10, 47, 22, 41, 14, 31, 13, 21, 15], '#3a5a8a');
  skinOver(g, sk);
  face(g, [18, 13.4, 45, 13.4, 45, 17, 18, 17], '#5a5a66'); face(g, [27, 13.8, 37, 13.8, 37, 16.6, 27, 16.6], silver); line(g, [28, 16, 36, 14.4], ink, 0.6);
  dot(g, 30.4, 24, 1.6, white); dot(g, 30.6, 24, 0.6, ink); dot(g, 39, 24, 1.6, white); dot(g, 39.2, 24, 0.6, ink);
  line(g, [22, 25, 24.6, 26.6], '#3a5a7a', 0.7); line(g, [22, 27.4, 24.6, 29], '#3a5a7a', 0.7); line(g, [22, 29.8, 24.6, 31.4], '#3a5a7a', 0.7);
  face(g, [29, 30, 43, 30, 41.6, 33, 30, 33], ink); line(g, [29.6, 30.4, 31.2, 32.2, 32.8, 30.4, 34.4, 32.2, 36, 30.4, 37.6, 32.2, 39.2, 30.4, 40.8, 32.2, 42.4, 30.4], white, 0.8);
  if (S.wa) { face(g, [27, 6, 31.4, 3, 36, 6], sk); face(g, [46, 21, 53, 16, 50, 26], sk); face(g, [16, 21, 10, 17, 13, 26], sk); }
}, function (g) { cape(g, '#22222c'); }, function (g, S) {
  if (S.wa) {
    oval(g, 0, -5, 4.4, 4.6, '#5a88b4'); face(g, [-3, -8, 0, -22, 3, -8], '#5a88b4'); line(g, [0, -10, 0, -19], '#3a5a7a', 0.6);
    if (S.pose === 'atk') { curve(g, -8, -12, -10, -20, -3, -24, sky, 1.1); curve(g, 8, -12, 10, -20, 3, -24, sky, 1.1); }
    return;
  }
  line(g, [0, 8, 0, 1], ink, 3); line(g, [0, 8, 0, 1], '#d8d2c4', 1.6);
  face(g, [-4.6, 1, -6, -10, -5, -24, 0, -30, 5, -24, 6, -10, 4.6, 1], '#8aa0b8');
  var i; for (i = 0; i < 5; i++) { line(g, [-5, -3 - i * 5, 5, -5 - i * 5], '#e8e0d0', 1.2); }
  dot(g, -2, -26, 0.8, '#5a6a80'); dot(g, 2, -22, 0.8, '#5a6a80');
  if (S.pose === 'atk') { curve(g, -9, -14, -11, -24, -4, -30, sky, 1.1); }
}, function (g) {
  chest(g, '#22222c'); face(g, [26, 38, 32, 43, 38, 38, 36, 38, 32, 41, 28, 38], '#a8323c'); line(g, [22, 46, 42, 46], '#16161e', 1);
});


hero('attuma', ['#22222c', '#2a6a7a', '#1a3a4a', '#e8dcc0'], function (g, S) {
  face(g, [16, 22, 17, 12, 24, 7, 31, 6, 39, 7, 46, 12, 46, 21, 40, 14, 31, 13, 22, 14.6], black);
  skinOver(g, '#4a7aa8');
  face(g, [18, 14, 44, 14, 42, 10, 20, 10], '#e8dcc0');
  face(g, [21.6, 10, 19, 3.4, 25.4, 9.6], '#e8dcc0'); face(g, [28.4, 9.6, 31, 3, 33.6, 9.6], '#e8dcc0'); face(g, [37, 9.6, 43, 3.4, 40.6, 10], '#e8dcc0'); line(g, [19, 13.4, 44, 13.4], '#c8b89a', 0.6);
  if (S.wa) { face(g, [16, 13, 6, 6, 18.6, 10], '#e8dcc0'); face(g, [46, 13, 56, 6, 43.4, 10], '#e8dcc0'); }
  line(g, [27, 21.4, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.4, 21.4], ink, 1.1);
  dot(g, 30.4, 24.6, 1.5, '#e8f8ff'); dot(g, 30.7, 24.6, 0.7, ink); dot(g, 39, 24.6, 1.5, '#e8f8ff'); dot(g, 39.3, 24.6, 0.7, ink);
  face(g, [27, 28.4, 43, 28.4, 42, 34, 28, 34], '#7ad8e8'); line(g, [30, 30, 30, 33], '#2a6a7a', 0.7); line(g, [33.6, 30, 33.6, 33], '#2a6a7a', 0.7); line(g, [37.2, 30, 37.2, 33], '#2a6a7a', 0.7); line(g, [40.6, 30, 40.6, 33], '#2a6a7a', 0.7);
  line(g, [27, 30, 20, 27], '#1a3a4a', 0.8);
}, function (g, S) {
  if (S.wa) { g.save(); g.globalAlpha = 0.45; face(g, [24, 18, 4, 14, -4, 22, 2, 32, 16, 34, 24, 30], '#16303e'); face(g, [-4, 22, -10, 16, -9, 28], '#16303e'); g.restore(); }
  cape(g, '#1a3a4a');
}, function (g, S) {
  line(g, [0, 8, 0, -4], ink, 3); line(g, [0, 8, 0, -4], brown, 1.6);
  face(g, [-2, -4, 3.6, -4, 4.6, -30, 0, -34, -2.6, -28], '#e8dcc0');
  var i; for (i = 0; i < 6; i++) face(g, [-2.4, -6 - i * 4, -5.4, -7.6 - i * 4, -2.4, -9 - i * 4], white);
  line(g, [1, -6, 2, -30], '#c8b89a', 0.6);
  if (S.pose === 'atk' || S.wa) { curve(g, 7, -8, 10, -18, 5, -28, '#7ad8e8', 1.2); dot(g, 8, -20, 0.9, white); }
}, function (g) {
  chest(g, '#2a6a7a'); line(g, [23, 39, 41, 46], '#e8dcc0', 1.6); dot(g, 28, 41, 1.1, '#e8dcc0'); dot(g, 36, 44, 1.1, '#e8dcc0');
});


hero('blackmanta', ['#22222c', '#22222c', '#3a3a4a', '#e83a3a'], function (g, S) {
  oval(g, 31, 20, 18, 16.6, '#22222c'); face(g, [17, 26, 45, 26, 43, 34, 19, 34], '#3a3a4a');
  oval(g, 25.6, 19.4, 6, 6.4, '#a81c1c'); oval(g, 37.6, 19.4, 6, 6.4, '#a81c1c');
  oval(g, 25.6, 19.4, 4.4, 4.8, S.wa ? '#ff6a5a' : '#e83a3a'); oval(g, 37.6, 19.4, 4.4, 4.8, S.wa ? '#ff6a5a' : '#e83a3a');
  dot(g, 24, 17.4, 1.2, '#ffd0c8'); dot(g, 36, 17.4, 1.2, '#ffd0c8');
  line(g, [27, 29, 35, 29], grey, 0.7); line(g, [27, 31.2, 35, 31.2], grey, 0.7);
  line(g, [31, 3.6, 31, 9], '#3a3a4a', 1);
  if (S.wa) { line(g, [20, 19.4, 9, 17], '#ff6a5a', 0.9); line(g, [43, 19.4, 54, 17], '#ff6a5a', 0.9); }
}, function (g) {
  face(g, [14, 24, 20, 24, 20, 40, 14, 40], '#5a5a66'); dot(g, 17, 24, 3, '#5a5a66'); line(g, [17, 21, 17, 19], silver, 1.2);
}, function (g, S) {
  face(g, [-3.6, 2, 3.6, 2, 3.6, -6, -3.6, -6], '#3a3a4a'); face(g, [-2.4, -6, 2.4, -6, 1.6, -9, -1.6, -9], grey);
  if (S.wa) face(g, [3.6, 0, 11, -4, 3.6, -6], '#3a3a4a');
  var out = S.pose === 'atk' ? -30 : -22;
  line(g, [0, -9, 0, out], ink, 2.2); line(g, [0, -9, 0, out], silver, 1);
  face(g, [-2.6, out + 1, 0, out - 6, 2.6, out + 1], silver); line(g, [-2.6, out + 1, -4, out + 4], silver, 0.8); line(g, [2.6, out + 1, 4, out + 4], silver, 0.8);
  if (S.pose === 'atk') curve(g, 0, -9, -6, -16, -1, out + 3, '#8a8a9a', 0.6);
}, function (g) {
  chest(g, '#22222c'); line(g, [24, 40, 40, 40], '#3a3a4a', 1.1); line(g, [24, 42.6, 40, 42.6], '#3a3a4a', 1.1); line(g, [24, 45.2, 40, 45.2], '#3a3a4a', 1.1);
  dot(g, 23.4, 39, 1, '#e83a3a'); dot(g, 40.6, 39, 1, '#e83a3a');
});


hero('captainhook', ['#22222c', '#b8323c', '#5a1a2a', '#f2c84a'], function (g, S) {
  var i;
  for (i = 0; i < 4; i++) { oval(g, 16.4 - i * 0.4, 20 + i * 4.6, 2.8, 2.6, black); oval(g, 46 + i * 0.4, 20 + i * 4.6, 2.8, 2.6, black); }
  face(g, [17, 18, 22, 13, 40, 13, 45, 18, 31, 15], black);
  curve(g, 30, 29.6, 27, 31.4, 25, 28.4, black, 1.3); curve(g, 38, 29.6, 41, 31.4, 43, 28.4, black, 1.3); dot(g, 34, 29.4, 1.3, black);
  line(g, [27, 21.2, 33, 22.6], ink, 1); line(g, [36.6, 22.6, 42.6, 21.2], ink, 1);
  face(g, [6, 14, 18, 9, 31, 7.6, 44, 9, 56, 14, 44, 13, 31, 12, 18, 13], '#5a1a2a');
  face(g, [18, 10, 21, 4.6, 31, 3, 41, 4.6, 44, 10, 31, 8.6], '#5a1a2a'); line(g, [18.4, 9.4, 43.6, 9.4], '#f2c84a', 1);
  curve(g, 39, 7, 49, 2.6, 59, 6, '#f4f0e8', 3.2); curve(g, 40, 7.6, 49, 4.2, 57, 7.4, pink, 1.2);
  if (S.wa) { shine(g, 54, 20, 2, gold); }
}, function (g, S) {
  if (S.wa) { face(g, [20, 18, 2, 8, -2, 16, 4, 30, 18, 30], '#7a4a2c'); line(g, [2, 8, -8, 2], '#7a4a2c', 2); line(g, [6, 16, 18, 18], '#5a3a1c', 0.8); line(g, [5, 23, 18, 24], '#5a3a1c', 0.8); }
  cape(g, '#8a1c2a');
}, function (g, S) {
  face(g, [-3.4, 3, 3.4, 3, 2.6, -2, -2.6, -2], '#5a1a2a'); line(g, [-3.6, 1, 3.6, 1], white, 1.2);
  line(g, [0, -2, 0, -10], ink, 2.6); line(g, [0, -2, 0, -10], S.wa ? gold : silver, 1.4);
  curve(g, 0, -10, 1, -19, 7, -17, ink, 2.6); curve(g, 0, -10, 1, -19, 7, -17, silver, 1.4); dot(g, 7, -16.4, 0.9, silver);
  if (S.pose === 'atk' || S.wa) shine(g, 3, -18, 2.6, white);
}, function (g) {
  chest(g, '#b8323c'); face(g, [27, 38, 37, 38, 35, 44, 32, 46, 29, 44], white); line(g, [29, 40, 35, 40], '#d8d2c4', 0.6); line(g, [30, 42, 34, 42], '#d8d2c4', 0.6);
  dot(g, 24.6, 41, 1.1, '#f2c84a'); dot(g, 24.6, 44.4, 1.1, '#f2c84a'); dot(g, 39.4, 41, 1.1, '#f2c84a'); dot(g, 39.4, 44.4, 1.1, '#f2c84a');
});


hero('tsuyu', ['#3a6a4a', '#4a9a5a', '#2a5a3a', '#f2c84a'], function (g, S) {
  face(g, [14, 46, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 34, 44.4, 34, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.4, 46], '#3a6a4a');
  face(g, [11, 44, 16, 42, 19, 46, 16, 49], '#f4f0e8'); face(g, [17, 46, 22, 43, 21, 49], '#f4f0e8'); dot(g, 16.6, 46.2, 1, '#d8d2c4');
  dot(g, 30.4, 24.6, 2.6, ink); dot(g, 39, 24.6, 2.6, ink); dot(g, 29.6, 23.6, 0.9, white); dot(g, 38.2, 23.6, 0.9, white);
  curve(g, 28, 31, 34.4, 32.6, 42, 30.6, ink, 0.8);
  oval(g, 25.6, 11.4, 3.6, 3, '#f2c84a'); oval(g, 36.4, 11.4, 3.6, 3, '#f2c84a'); oval(g, 25.6, 11.4, 2.2, 1.8, '#9ad8e8'); oval(g, 36.4, 11.4, 2.2, 1.8, '#9ad8e8');
  line(g, [29.2, 11.4, 32.8, 11.4], '#c89a2a', 1); line(g, [22, 11.4, 16, 13], '#2a5a3a', 1.2); line(g, [40, 11.4, 46, 13], '#2a5a3a', 1.2);
  if (S.pose === 'atk') { curve(g, 41, 31, 50, 28, 58, 31, '#e86a8a', 2.4); dot(g, 58, 31, 1.6, '#e86a8a'); }
  if (S.wa) { line(g, [14, -2, 13, 2], sky, 1); line(g, [24, -6, 23, -2], sky, 1); line(g, [38, -6, 37, -2], sky, 1); line(g, [48, -2, 47, 2], sky, 1); }
}, function (g, S) { if (S.wa) cape(g, '#f2c84a'); }, function (g, S) {
  oval(g, 0, -5, 4, 4, '#4a9a5a'); dot(g, -3, -9.6, 1.3, '#4a9a5a'); dot(g, 0, -10.6, 1.3, '#4a9a5a'); dot(g, 3, -9.6, 1.3, '#4a9a5a');
  dot(g, -3, -9.6, 0.6, '#9ad87a'); dot(g, 0, -10.6, 0.6, '#9ad87a'); dot(g, 3, -9.6, 0.6, '#9ad87a');
  if (S.pose === 'atk' || S.wa) { face(g, [6, -12, 8, -16, 10, -12, 8, -10.6], sky); dot(g, 7.4, -12.6, 0.6, white); }
}, function (g, S) {
  chest(g, '#4a9a5a'); face(g, [27, 40, 37, 40, 36, 47, 28, 47], '#9ad87a'); line(g, [22, 46, 42, 46], '#2a5a3a', 1.2);
  if (S.wa) { line(g, [22, 38.6, 42, 38.6], '#f2c84a', 1); }
});


hero('reiner', ['#e8d08a', '#8a6a4a', '#4a3a2a', '#c8b89a'], function (g, S) {
  face(g, [16, 19, 17, 11, 24, 7, 31, 6, 39, 7, 46, 11, 46, 18, 41, 13, 35, 13.6, 31, 11.4, 26, 13.4, 21, 13.6], '#e8d08a');
  line(g, [26.6, 20.8, 33.4, 21.8], '#a8904a', 1.7); line(g, [36.4, 21.8, 43, 20.8], '#a8904a', 1.7);
  dot(g, 30.4, 24.4, 1.2, ink); dot(g, 39, 24.4, 1.2, ink); line(g, [28.6, 26.6, 32, 26.8], '#c8a888', 0.6); line(g, [37.4, 26.8, 40.8, 26.6], '#c8a888', 0.6);
  line(g, [32, 31.4, 38, 31.4], ink, 0.8);
  if (S.wa) {
    face(g, [17, 16, 22, 15, 24.6, 31, 20, 34, 16.4, 28], '#e8dcc0'); face(g, [45, 16, 40.6, 15, 41.6, 31, 45, 33, 46.4, 26], '#e8dcc0');
    face(g, [21, 15.6, 41, 15.6, 40, 18.6, 22, 18.6], '#e8dcc0'); line(g, [20, 20, 22, 30], '#b8a888', 0.6); line(g, [43, 20, 43.6, 28], '#b8a888', 0.6);
    dot(g, 49, 12, 2, '#f4f0e8aa'); dot(g, 51.6, 8.6, 1.5, '#f4f0e888'); dot(g, 13.4, 13, 1.8, '#f4f0e8aa'); dot(g, 11, 9.6, 1.3, '#f4f0e888');
  }
}, null, function (g, S) {
  fist(g, S.wa ? '#e8dcc0' : skin, 1);
  if (S.wa) { line(g, [-4.4, -3, 4.4, -3], '#b8a888', 0.7); line(g, [-3, -11, 3, -11], '#b8a888', 0.6); }
  line(g, [-4, 0, 4, 0], '#4a3a2a', 1.4);
  if (S.pose === 'atk') { line(g, [-7, -14, -9, -17], '#f2e8c8', 1); line(g, [0, -15, 0, -19], '#f2e8c8', 1); line(g, [7, -14, 9, -17], '#f2e8c8', 1); }
}, function (g) {
  chest(g, '#8a6a4a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#f0ece0');
  line(g, [23, 39, 30, 47], '#4a3a2a', 1.3); line(g, [41, 39, 34, 47], '#4a3a2a', 1.3); line(g, [22, 44.6, 42, 44.6], '#4a3a2a', 1.3); dot(g, 32, 44.6, 1, '#c8b89a');
});


hero('colossus', ['#22222c', '#c8102e', '#7a1020', '#f2c84a'], function (g, S) {
  var st = S.wa ? '#d8e0ec' : '#b8c0cc';
  face(g, [16, 19, 17, 10, 24, 5.6, 31, 4.6, 39, 5.6, 46, 10, 46, 18, 41, 12.6, 31, 11, 22, 12.6], black);
  skinOver(g, st);
  face(g, [18, 12, 45, 12, 44, 15, 19, 15], black);
  line(g, [24, 17, 24.6, 33], '#7a8494', 0.7); line(g, [25, 27.6, 44, 27.6], '#7a8494', 0.6); line(g, [35, 15.4, 35, 22], '#7a8494', 0.5);
  line(g, [27, 21, 33, 22], ink, 1.1); line(g, [36.6, 22, 42.6, 21], ink, 1.1);
  dot(g, 30.4, 24.4, 1.3, ink); dot(g, 39, 24.4, 1.3, ink); line(g, [32, 31.4, 38.4, 31.4], '#5a6474', 0.8);
  if (S.wa) { shine(g, 41, 17, 2.4, '#e8f0ff'); shine(g, 12, 22, 1.8, '#e8f0ff'); }
}, null, function (g, S) {
  var st = S.wa ? '#d8e0ec' : '#b8c0cc';
  oval(g, 0, -6, 5.4, 5.6, st); line(g, [-2.6, -10.6, -2.6, -5], '#5a6474', 0.6); line(g, [0, -11.2, 0, -5], '#5a6474', 0.6); line(g, [2.6, -10.6, 2.6, -5], '#5a6474', 0.6);
  line(g, [-5, -1, 5, -1], '#7a8494', 0.6); line(g, [-5, 0, 5, 0], '#f2c84a', 1.6);
  if (S.pose === 'atk' || S.wa) shine(g, -3, -10, 2.2, '#e8f0ff');
}, function (g, S) {
  chest(g, '#c8102e'); face(g, [28, 38, 36, 38, 32, 41.6], S.wa ? '#d8e0ec' : '#b8c0cc');
  face(g, [22, 38, 26, 38, 29, 47, 25, 47], '#f2c84a'); face(g, [42, 38, 38, 38, 35, 47, 39, 47], '#f2c84a'); line(g, [22, 45.6, 42, 45.6], '#f2c84a', 1.6);
  if (S.wa) { dot(g, 40, 39.4, 1.6, pink); dot(g, 40, 39.4, 0.7, '#f2c84a'); line(g, [40, 40.6, 39, 43], '#3f8a4a', 0.7); }
});


hero('hagrid', ['#22222c', '#6a4a2c', '#3a2a1c', '#f08ab8'], function (g, S) {
  face(g, [11, 31, 9, 17, 15, 7.4, 23, 4, 31, 3, 39, 4, 48, 7.4, 53, 17, 51, 31, 46, 22, 44, 15, 31, 13, 19, 15, 17, 22], '#2a2630');
  line(g, [14, 12, 18, 9], '#4a4450', 0.6); line(g, [44, 9, 49, 13], '#4a4450', 0.6);
  face(g, [18, 28, 22, 29.4, 27, 30, 31, 30.6, 37, 30, 43, 29.4, 46, 28, 48, 34, 45, 42, 38, 47, 26, 47, 19, 42, 16, 34], '#3a3440'); line(g, [26, 36, 28, 42], '#5a5260', 0.6); line(g, [34, 37, 34, 44], '#5a5260', 0.6); line(g, [41, 36, 39, 42], '#5a5260', 0.6);
  oval(g, 34.6, 27.6, 2.6, 2.2, '#e8a888');
  dot(g, 30, 23.4, 1.6, ink); dot(g, 39.4, 23.4, 1.6, ink); dot(g, 29.6, 22.8, 0.6, white); dot(g, 39, 22.8, 0.6, white);
  curve(g, 26.6, 20.4, 30, 19.2, 33, 20.6, ink, 1.1); curve(g, 36.6, 20.6, 39.6, 19.2, 43, 20.4, ink, 1.1);
  curve(g, 30.6, 32.6, 34.6, 34, 38.6, 32.6, '#c88a7a', 0.8);
}, function (g) { cape(g, '#3a2a1c'); }, function (g, S) {
  line(g, [0, 6, 0, -30], ink, 2.4); line(g, [0, 6, 0, -30], '#c8b8a0', 1.1);
  curve(g, 0, 6, 0, 10, 4, 9, '#5a3a1c', 1.6);
  face(g, [-2, -2, 2, -2, 4.6, -24, 0, -30, -4.6, -24], '#f08ab8'); line(g, [0, -2, 0, -28], '#c8608a', 0.6); line(g, [-2.6, -12, 2.6, -12], '#c8608a', 0.5);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -32, 1.8, '#ffd0e8'); shine(g, 0, -32, 3.4, '#ffd0e8'); }
}, function (g, S) {
  chest(g, '#6a4a2c');
  face(g, [23, 40, 28, 40, 28, 45, 23, 45], '#4a3420'); face(g, [36, 40, 41, 40, 41, 45, 36, 45], '#4a3420'); line(g, [23, 40, 28, 40], '#8a6a4a', 0.8); line(g, [36, 40, 41, 40], '#8a6a4a', 0.8);
  if (S.wa) { oval(g, 25.6, 39, 2.4, 2, '#5aa84a'); dot(g, 26.4, 38.6, 0.6, ink); face(g, [24, 37.6, 23, 35.4, 25.4, 37], '#5aa84a'); oval(g, 38.6, 39.2, 1.8, 1.6, '#e8c84a'); face(g, [40, 39, 42, 38.6, 40, 40], '#e8862a'); }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools, W = DS.WI || {};
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', black = '#22222c', sky = '#8fd0ff';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function al(g, a, f) { g.save(); g.globalAlpha = a; f(g); g.restore(); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function spark(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.9); line(g, [x, y - r, x, y + r], c, 0.9); }

function skinFace(g, c) { oval(g, 31.4, 21, 14.8, 14, c); }
function spearHead(g, c, y, w, h) { face(g, [-w, y, 0, y - h, w, y, 0, y + 2], c); }
function hero(id, look, hat, back, hand, front) {
  if (!W[id] || !W[id].look) return;
  var key = 'par' + id;
  DS.h1Look(id, look[0], look[1], look[2], look[3]);
  var L = W[id].look; if (look[4]) { L.pal.s = look[4]; L.pal.S = look[5]; } if (look[6]) L.sx = look[6]; if (look[7]) L.head = look[7];
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


var OK = '#6a4632';
hero('okoye', [OK, '#b8322c', '#6e1a1e', '#e2c058', OK, '#4a2e20', 'f', 'bald'], function (g, S) {

  line(g, [27, 21, 32.6, 21.8], ink, 1.1); line(g, [36.6, 21.8, 42, 21], ink, 1.1);
  if (S.wa) { line(g, [24, 9, 30, 6.6], '#8a7ad8', 0.8); line(g, [32, 6, 38, 6.6], '#8a7ad8', 0.8); }
}, function (g, S) { if (S.wa) cape(g, '#8a1e22'); }, function (g, S) {
  line(g, [0, 10, 0, -34], ink, 2.6); line(g, [0, 10, 0, -34], silver, 1.3);
  spearHead(g, silver, -34, 2.8, 9); line(g, [0, -35, 0, -41], S.wa ? '#b8a8ff' : white, 0.7);
  line(g, [-2, -30, 2, -30], gold, 1.2);
  if (S.wa) { line(g, [-1, -18, 1, -24], '#8a7ad8', 0.9); line(g, [-1, -6, 1, -12], '#8a7ad8', 0.9); }
  if (S.pose === 'atk') { line(g, [-5, -38, -8, -42], cream, 0.9); line(g, [5, -38, 8, -42], cream, 0.9); }
}, function (g) {
  chest(g, '#b8322c'); face(g, [22, 38, 27, 38, 25, 47, 22, 47], '#8a1e22'); face(g, [42, 38, 37, 38, 39, 47, 42, 47], '#8a1e22');
  for (var i = 0; i < 4; i++) line(g, [27.4, 34.2 + i * 1.3, 37.6, 34.2 + i * 1.3], i % 2 ? '#b8902c' : gold, 1.1);
  line(g, [22, 45.4, 42, 45.4], gold, 1.2);
});


hero('oberyn', ['#22222c', '#e8b84a', '#a8742a', '#5ab84a', '#c8966a', '#9a6a44'], function (g) {
  face(g, [16, 22, 15, 13, 19, 9, 22, 5.6, 26, 6.6, 29, 3.6, 33, 5.6, 37, 3.6, 40, 6.6, 44, 6, 46, 10, 47, 15, 46, 22, 43, 15, 37, 13, 31, 14, 24, 13.6, 20, 16], black);
  dot(g, 21, 8, 1.6, '#3a3a48'); dot(g, 30, 5, 1.6, '#3a3a48'); dot(g, 41, 6, 1.4, '#3a3a48');
  face(g, [27, 29, 30, 32.4, 35, 34, 40, 32.6, 43.6, 28.6, 43, 33, 39, 37.6, 35, 38.4, 30.6, 36.4], black);
  face(g, [34, 30.4, 38.4, 29.4, 42, 30.6, 38.4, 31.4], black);
  line(g, [27, 21.4, 32.4, 21], ink, 1); line(g, [36.4, 21, 42, 20.6], ink, 1);
}, null, function (g, S) {
  staff(g, '#8a6a3c', 30); spearHead(g, silver, -30, 2.4, 8);
  face(g, [-1.4, -34, 0, -38.4, 1.4, -34], '#5ab84a');
  if (S.wa) { dot(g, 0, -40, 1.1, '#5ab84a'); dot(g, 1, -43, 0.8, '#7ae06a'); line(g, [0, -30, 0, -20], '#5ab84a', 0.6); }
  if (S.pose === 'atk') { curve(g, -8, -26, 0, -40, 8, -26, '#7ae06a', 1); }
}, function (g, S) {
  if (S.wa) { chest(g, '#e8b84a'); face(g, [22, 38, 29, 38, 28, 47, 22, 47], '#7a4a2c'); face(g, [42, 38, 35, 38, 36, 47, 42, 47], '#7a4a2c'); }
  else { chest(g, '#e8b84a'); line(g, [26, 38, 32, 44, 38, 38], '#a8742a', 1); }
  face(g, [22, 43.4, 42, 43.4, 42, 46.6, 22, 46.6], '#e8862a'); face(g, [38, 46, 41, 46, 42, 49, 38.6, 49], '#e8862a');
});


hero('katakuri', ['#8a2a3a', '#3a3a48', '#22222c', '#a8323a'], function (g, S) {
  face(g, [17, 19, 15, 10, 20, 11, 21, 4, 26, 8, 29, 2, 33, 7, 37, 2, 40, 8, 45, 4, 44, 11, 48, 11, 46, 19, 41, 14, 31, 13, 22, 14], '#8a2a3a');
  line(g, [27, 21, 32.6, 22], ink, 1.3); line(g, [36.4, 22, 42, 21], ink, 1.3);

  face(g, [20, 27.6, 31, 26.4, 44, 27.6, 46, 34, 42, 38, 31, 39, 22, 37.6, 18.6, 33], '#a8323a');
  line(g, [21, 31, 45, 31], '#7a1e28', 0.8); line(g, [22, 35, 44, 35], '#7a1e28', 0.8);
  if (S.wa) { line(g, [26, 24.6, 22, 23], '#ff5a5a', 1); line(g, [43, 24.6, 47, 23], '#ff5a5a', 1); }
}, function (g, S) {
  face(g, [24, 28, 14, 31, 10, 46, 20, 47, 22, 36], '#a8323a');      // 목도리 자락
  if (S.wa) { oval(g, 14, 45, 6, 3.6, white); oval(g, 22, 47, 5, 3, '#f4f0e8'); }
}, function (g, S) {
  line(g, [0, 10, 0, -26], ink, 3.2); line(g, [0, 10, 0, -26], '#3a3a48', 1.8);
  face(g, [-7, -24, 7, -24, 6, -21, -6, -21], '#3a3a48');
  [-6, 0, 6].forEach(function (x) { line(g, [x, -22, x, -34], ink, 2.4); line(g, [x, -22, x, -34], silver, 1.1); face(g, [x - 1.6, -33, x, -37.4, x + 1.6, -33], silver); });
  if (S.wa) { oval(g, -5, 6, 3.6, 2.6, white); oval(g, 4, 9, 3, 2.2, white); }
  if (S.pose === 'atk') { line(g, [-9, -36, -12, -40], cream, 0.9); line(g, [9, -36, 12, -40], cream, 0.9); }
}, function (g, S) {
  chest(g, '#3a3a48'); line(g, [32, 38, 32, 47], '#22222c', 1); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#5a1a22');
  if (S.wa) { oval(g, 26, 47, 5, 2.6, white); oval(g, 36, 47.6, 6, 2.6, white); }
});


var MR = '#c8322c';
hero('maul', [MR, '#22222c', '#141416', '#e83a3a', MR, '#8a1e1e', null, 'bald'], function (g, S) {
  skinFace(g, MR);

  face(g, [25, 9, 31, 13.6, 33, 9, 35, 13.6, 41, 9, 38, 17, 31, 18, 27, 17], black);
  oval(g, 30.4, 24.4, 3.2, 2.6, black); oval(g, 39, 24.4, 3.2, 2.6, black);
  dot(g, 30.6, 24.4, 1.2, '#f5cf3f'); dot(g, 39.2, 24.4, 1.2, '#f5cf3f');
  face(g, [28, 27, 31, 27, 30, 33, 28.6, 32], black); face(g, [38.4, 27, 41.4, 27, 40.4, 32, 39, 33], black); line(g, [32, 33.4, 37.6, 33.4], black, 1.2);
  if (S.wa) {
    [[22, 10], [27, 6], [33, 5], [39, 6], [43, 10], [25, 13], [41, 13]].forEach(function (p) { face(g, [p[0] - 1.4, p[1] + 1, p[0], p[1] - 3.2, p[0] + 1.4, p[1] + 1], '#e8d8b0'); });
  } else face(g, [15, 32, 14, 14, 19, 6, 31, 2.6, 43, 6, 48, 14, 47, 32, 44, 32, 45, 16, 40, 10, 31, 8, 22, 10, 18, 16, 18.6, 32], '#1a1a22');
}, function (g) { cape(g, '#1a1a22'); }, function (g, S) {
  var on = S.wa || S.pose === 'atk';
  face(g, [-1.6, -6, 1.6, -6, 1.6, 6, -1.6, 6], '#5a5a66'); line(g, [-1.6, -1, 1.6, -1], ink, 0.6); line(g, [-1.6, 2, 1.6, 2], ink, 0.6);
  al(g, 0.5, function (g) { line(g, [0, -6, 0, -26], '#ff6a5a', 4.4); line(g, [0, 6, 0, 20], '#ff6a5a', 4.4); });
  line(g, [0, -6, 0, -26], '#e83a3a', 2.2); line(g, [0, -6, 0, -26], '#ffd0c8', 0.8);
  line(g, [0, 6, 0, 20], '#e83a3a', 2.2); line(g, [0, 6, 0, 20], '#ffd0c8', 0.8);
  if (on) { curve(g, -9, -18, 0, -30, 9, -18, '#ff6a5a', 1); curve(g, -9, 14, 0, 24, 9, 14, '#ff6a5a', 1); }
}, function (g) { chest(g, '#22222c'); line(g, [26, 38, 32, 43, 38, 38], '#3a3a48', 1); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#3a3a48'); });


hero('renji', ['#c8322c', '#22222c', '#141418', '#f4f0e8'], function (g, S) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 15, 31, 14, 22, 15], '#c8322c');
  face(g, [28, 6, 33, 0, 40, -3, 48, -1, 52, 4, 49, 6, 44, 3, 38, 4, 34, 7], '#c8322c');      // 높이 묶은 꽁지
  line(g, [31, 5.4, 34, 6.6], '#f4f0e8', 1.4);
  face(g, [18, 12.6, 45, 12.6, 45, 15.4, 18, 15.4], '#f4f0e8');
  line(g, [27, 18, 31, 19.6], ink, 1); line(g, [27.6, 20.4, 32.6, 21.6], ink, 1.2); line(g, [37, 21.6, 42, 20.4], ink, 1.2); line(g, [38, 19.6, 42, 18], ink, 1);
  if (S.wa) { line(g, [24, 28, 27, 26], ink, 0.8); line(g, [45, 26, 48, 28], ink, 0.8); }
}, function (g, S) { if (S.wa) { face(g, [23, 22, 12, 26, 6, 44, 10, 47, 22, 47], '#c8b088'); line(g, [10, 32, 14, 30], '#8a6a4a', 0.8); line(g, [8, 40, 13, 38], '#8a6a4a', 0.8); } }, function (g, S) {
  var i;
  if (S.wa) {      // 뼈 뱀: 한 줄로 굽은 등뼈(끊기지 않는 굵은 띠) 위에 마디 가시, 끝에 입을 벌린 큰 머리
    var sp = [0, 2, -3, -5, 2, -11, -2, -17, 1, -22];
    line(g, sp, ink, 5.4); line(g, sp, '#e8dcc0', 3.4); line(g, sp, '#c8b088', 1);
    [[-3, -5], [2, -11], [-2, -17]].forEach(function (p) { face(g, [p[0] - 1.6, p[1], p[0], p[1] - 3.4, p[0] + 1.6, p[1]], '#e8dcc0'); });
    face(g, [-4, -21, -3, -29, 3, -33, 8, -31, 7, -27, 3, -26, 7, -24, 4, -21], '#e8dcc0');      // 위턱과 아래턱
    face(g, [3, -26, 7, -27, 7, -24], '#5a1a1a'); dot(g, 1, -29.4, 1.2, red); face(g, [-3, -29, -2, -33.6, 0.6, -30.4], '#e8dcc0');
    if (S.pose === 'atk') { line(g, [8, -25.6, 13, -25.6], '#ff5a3a', 1.6); line(g, [8, -25.6, 13, -25.6], white, 0.6); }
    return;
  }
  line(g, [-3, 0, 3, 0], ink, 2.6); line(g, [-3, 0, 3, 0], '#7a4a2c', 1.3);
  for (i = 0; i < 4; i++) {
    var y0 = -2 - i * 7.4, off = S.pose === 'atk' ? i * 1.6 : 0;
    face(g, [-2 + off, y0, 2 + off, y0, 2 + off, y0 - 5.6, 4 + off, y0 - 6.4, 2 + off, y0 - 6.8, -2 + off, y0 - 6.8], silver);
  }
  if (S.pose === 'atk') line(g, [0, -2, 5, -30], '#8a8a96', 0.5);
}, function (g) { chest(g, '#22222c'); face(g, [27, 38, 32, 44, 37, 38], '#f4f0e8'); line(g, [22, 45, 42, 45], '#f4f0e8', 1.3); });


hero('orm', ['#e8d08a', '#2a3a6a', '#141e3a', '#c9d2e4'], function (g, S) {
  if (S.wa) {
    face(g, [16, 22, 16, 11, 23, 6, 31, 5, 39, 6, 46, 11, 46, 20, 42, 16, 31, 15, 21, 16], '#8a9ab8');
    face(g, [28, 7, 34, -8, 40, -4, 37, 7], silver); line(g, [33, -4, 35, 6], '#5a6a88', 0.7);
    dot(g, 14, 12, 1, '#5ac8e8'); dot(g, 50, 16, 1.2, '#5ac8e8'); dot(g, 48, 6, 0.8, '#5ac8e8');
    return;
  }
  face(g, [16, 22, 16, 12, 21, 7, 28, 4.6, 36, 4.6, 43, 7, 47, 13, 46, 22, 44, 14, 38, 11, 31, 10.6, 24, 12, 19, 16], '#e8d08a');
  line(g, [24, 8, 40, 7], '#c8a858', 0.7); line(g, [22, 11, 42, 9.6], '#c8a858', 0.7);
  line(g, [27, 21.4, 32.4, 22], ink, 1); line(g, [36.4, 22, 42, 21.4], ink, 1);
}, function (g) { cape(g, '#1e2a4a'); }, function (g, S) {
  staff(g, silver, 26);
  face(g, [-8, -25, 8, -25, 7, -22, -7, -22], silver);
  [-7, 0, 7].forEach(function (x, j) { var h = j === 1 ? 14 : 10; line(g, [x, -23, x + (x ? x * 0.2 : 0), -23 - h], ink, 2.2); line(g, [x, -23, x + (x ? x * 0.2 : 0), -23 - h], '#e8eef8', 1); });
  if (S.wa || S.pose === 'atk') { dot(g, -10, -30, 1.2, '#5ac8e8'); dot(g, 10, -34, 1, '#5ac8e8'); dot(g, 0, -42, 1.1, '#8ae0f8'); }
}, function (g) {
  chest(g, '#2a3a6a');
  for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) face(g, [24 + c * 5 + (r % 2) * 2.4, 39 + r * 2.6, 26.4 + c * 5 + (r % 2) * 2.4, 41.4 + r * 2.6, 21.6 + c * 5 + (r % 2) * 2.4, 41.4 + r * 2.6], '#8a9ab8');
  line(g, [22, 46, 42, 46], silver, 1.2);
});


hero('endorsi', ['#7a5ab8', '#2a2a4a', '#16162a', '#e8c64a', null, null, 'f'], function (g, S) {
  if (S.wa) {
    hair(g, '#7a5ab8'); face(g, [30, 6, 36, -4, 46, -6, 50, 2, 44, 0, 38, 2, 36, 7], '#7a5ab8'); line(g, [33, 5, 37, 4], gold, 1.4);
    al(g, 0.6, function (g) { curve(g, 12, 30, 8, 18, 14, 8, '#8ac8f0', 1.2); curve(g, 50, 30, 54, 18, 48, 8, '#8ac8f0', 1.2); });
  } else { longhair(g, '#7a5ab8'); line(g, [20, 12.6, 26, 9], gold, 1.2); }
  line(g, [27, 21, 32.6, 19.8], ink, 1); line(g, [36.6, 19.8, 42, 21], ink, 1);
  line(g, [36, 31, 40, 30], '#c8506a', 0.8);
}, function (g, S) { if (!S.wa) face(g, [17, 30, 13, 46, 21, 47], '#5a3a98'); }, function (g, S) {

  al(g, S.wa ? 0.75 : 0.55, function (g) { oval(g, 0, -6, 7.4, 7.6, '#8ac8f0'); });
  oval(g, 0, -6, 4.2, 4.4, '#f0d8c8'); line(g, [-2, -9, -2, -4.6], ink, 0.5); line(g, [0.4, -9.4, 0.4, -4.6], ink, 0.5);
  face(g, [-4.6, -1, 4.6, -1, 4.6, 2, -4.6, 2], '#e8c64a');
  if (S.wa || S.pose === 'atk') { line(g, [-8, -14, -11, -18], '#8ac8f0', 1); line(g, [8, -14, 11, -18], '#8ac8f0', 1); spark(g, 0, -17, 1.8, white); }
}, function (g) {
  chest(g, '#2a2a4a'); line(g, [26, 38, 26, 47], '#e8c64a', 1); line(g, [38, 38, 38, 47], '#e8c64a', 1); line(g, [22, 44.4, 42, 44.4], '#e8c64a', 1);
});


hero('saturn', ['#1e1a22', '#4a2a6a', '#22183a', '#b89ae8', '#f4e0d4', '#d8bcb0', 'f'], function (g) {
  face(g, [15, 31, 15, 12, 22, 6, 31, 5, 40, 6, 47, 12, 47, 31, 43.6, 31, 44, 19, 40, 17, 36, 19.6, 32, 17, 28, 19.6, 24, 17, 19.4, 20, 18.6, 31], '#1e1a22');
  line(g, [27, 22.6, 32, 22.2], ink, 0.7); line(g, [36.6, 22.2, 41.6, 22.6], ink, 0.7);
}, function (g, S) {
  if (!S.wa) return;
  al(g, 0.7, function (g) { face(g, [24, 34, 8, 22, 4, 32, 12, 38, 6, 44, 22, 42], '#d8c8ff'); face(g, [40, 34, 56, 22, 60, 32, 52, 38, 58, 44, 42, 42], '#d8c8ff'); });
}, function (g, S) {
  line(g, [0, 12, 0, -36], ink, 2.6); line(g, [0, 12, 0, -36], '#9a8ab8', 1.3);

  face(g, [-1, -34, 4, -38, 11, -38, 16, -34, 18, -26, 14, -30, 9, -32.6, 4, -32, -1, -29], silver);
  line(g, [4, -35.4, 11, -35.4, 15, -31], '#8a7ab0', 0.7); line(g, [-2, -33, 1, -33], '#6a2a5a', 2);
  face(g, [-1.4, -36, 0, -42, 1.4, -36], silver);
  if (S.wa) { dot(g, 0, -42, 1.6, '#b89ae8'); spark(g, 17, -24, 1.8, '#e8d8ff'); }
}, function (g, S) {
  chest(g, '#4a2a6a'); face(g, [22, 38, 42, 38, 39, 42, 32, 40, 25, 42], '#22183a'); line(g, [22, 39.6, 42, 39.6], white, 0.8);
  face(g, [29, 41, 32, 42.6, 35, 41, 35, 44.4, 32, 43.4, 29, 44.4], '#6a2a5a');
  if (S.wa) { face(g, [31, 43, 28, 49, 30, 49.6, 32, 44], '#6a2a5a'); face(g, [33, 43, 36, 49, 34, 49.6, 32, 44], '#6a2a5a'); }
});


hero('polnareff', ['#e8e8f0', '#22222c', '#141418', '#d8dce8'], function (g) {
  face(g, [17, 20, 17, 11, 21, 6, 23, -4, 27, -7, 34, -7, 38, -5, 40, 5, 45, 10, 46, 20, 40, 14, 31, 13, 22, 14], '#e8e8f0');
  line(g, [26, -4, 26.6, 6], '#b8bcc8', 0.7); line(g, [31, -6, 31, 6], '#b8bcc8', 0.7); line(g, [35.6, -4, 35, 6], '#b8bcc8', 0.7);
  line(g, [26.6, 21, 32.4, 21.6], ink, 1.1); line(g, [36.6, 21.6, 42.4, 21], ink, 1.1);
}, function (g, S) {

  al(g, S.wa ? 0.55 : 0.9, function (g) {
    oval(g, 11, 18, 5, 5.4, '#d8dce8'); face(g, [8, 17.4, 14.6, 17.4, 14.6, 19, 8, 19], ink); line(g, [11, 13, 11, 22], '#8a90a8', 0.5);
    face(g, [11, 12.8, 9, 6, 15, 9], '#c8b8f0'); line(g, [16, 30, 22, 18], silver, 0.9);
    face(g, [5, 23, 15, 23, 16, 40, 4, 40], S.wa ? '#aab0c8' : '#d8dce8'); line(g, [5, 30, 15, 30], '#8a90a8', 0.7);
  });
  if (S.wa) al(g, 0.35, function (g) { oval(g, 4, 20, 4.4, 4.8, '#d8dce8'); oval(g, 16, 16, 4.4, 4.8, '#d8dce8'); });
}, function (g, S) {
  line(g, [0, 4, 0, -32], ink, 1.8); line(g, [0, 4, 0, -32], '#e8eef8', 0.8);
  curve(g, -3.6, 1, 0, 4.6, 3.6, 1, gold, 1.1); line(g, [-3, -1, 3, -1], gold, 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -26, -4, -34], '#c8b8f0', 0.7); line(g, [4, -22, 4, -30], '#c8b8f0', 0.7); spark(g, 0, -34, 1.8, white); }
}, function (g) { chest(g, '#22222c'); face(g, [22, 38, 25, 38, 24, 44, 22, 44], '#f0d8c8'); face(g, [42, 38, 39, 38, 40, 44, 42, 44], '#f0d8c8'); line(g, [22, 46, 42, 46], '#8a6a4a', 1.4); });


var NK = '#a8b8c8';
hero('nightking', [NK, '#3a4a6a', '#1e2a40', '#a8e0f0', NK, '#7a8ca0', null, 'bald'], function (g) {
  [[20, 10], [24, 6.4], [28.6, 4.6], [33.4, 4.4], [38, 5.6], [42, 8.6]].forEach(function (p, i) { face(g, [p[0] - 1.6, p[1] + 2, p[0] + (i - 2.5) * 0.4, p[1] - 4.6, p[0] + 1.6, p[1] + 2], '#d8e8f0'); });
  oval(g, 30.4, 24.4, 2.2, 1.7, '#1a2a40'); oval(g, 39, 24.4, 2.2, 1.7, '#1a2a40');
  dot(g, 30.6, 24.4, 1.2, '#5ac8ff'); dot(g, 39.2, 24.4, 1.2, '#5ac8ff');
  line(g, [27, 21.4, 32.6, 22.4], '#5a6a80', 0.9); line(g, [36.4, 22.4, 42, 21.4], '#5a6a80', 0.9);
  line(g, [24, 15, 27, 18], '#8a9ab0', 0.6); line(g, [40, 15, 37, 17], '#8a9ab0', 0.6);
}, function (g, S) {
  face(g, [23, 22, 12, 28, 8, 47, 22, 47], '#2a3448');
  if (S.wa) al(g, 0.7, function (g) { [[8, 44], [14, 40], [4, 36], [12, 30], [56, 44], [50, 38], [58, 32]].forEach(function (p) { dot(g, p[0], p[1], 1, '#f4f8ff'); }); });
}, function (g, S) {
  var len = S.wa ? 38 : 32;
  line(g, [0, 10, 0, -len], '#2a3a50', 2.6); line(g, [0, 10, 0, -len], '#a8e0f0', 1.4);
  face(g, [-2.6, -len, 0, -len - 10, 2.6, -len, 0, -len + 3], '#d8f4ff'); line(g, [0, -len - 2, 0, -len - 8], white, 0.6);
  if (S.wa || S.pose === 'atk') { spark(g, -6, -len - 4, 1.6, '#f4f8ff'); dot(g, 6, -len + 4, 1, '#a8e0f0'); }
}, function (g) {
  chest(g, '#3a4a6a'); line(g, [22, 41, 42, 41], '#1e2a40', 1); line(g, [24, 44, 40, 44], '#1e2a40', 0.8);
  face(g, [22, 38, 28, 38, 26, 42, 22, 42], '#5a6a80'); face(g, [42, 38, 36, 38, 38, 42, 42, 42], '#5a6a80');
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var black = '#22222c', skin = '#f2d6b0', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }

function bow(g, c, h, k) {
  curve(g, -1, h, 6 * k, 0, -1, -h, ink, 3); curve(g, -1, h, 6 * k, 0, -1, -h, c, 1.7);
  line(g, [-1, h, -1, -h], '#ece4d0', 0.6); line(g, [3.4, -2, 3.4, 2], ink, 2.4);
}

function rifle(g, stock, body, len, scope) {
  face(g, [-2.6, 8, 2.2, 8, 1.6, 1, -1.8, 1], stock);
  face(g, [-1.8, 1, 1.6, 1, 1.4, -8, -1.6, -8], body);
  line(g, [0, -8, 0, -len], ink, 2.4); line(g, [0, -8, 0, -len], body, 1.1);
  if (scope) { face(g, [-4.6, -4, -2, -4, -2, -12, -4.6, -12], ink); line(g, [-3.3, -11, -3.3, -5], '#5a6070', 0.8); }
}

function pistol(g, body, len, tip) {
  face(g, [-2, 3, 1.4, 3, 2.4, -4, -1, -4], '#3a2a24');
  face(g, [-2, -4, len, -4, len, -7.4, -2, -7.4], body); line(g, [len, -5.7, len + 3, -5.7], ink, 1.6);
  if (tip) dot(g, len + 3.6, -5.7, 1.4, tip);
}
function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look.apply(null, [id].concat(look));
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}


hero('riza', ['#e8c770', '#2f4a86', '#1e2c52', '#f0e6c8'], function (g, S) {
  if (S.wa) { longhair(g, '#e8c770'); face(g, [22, 13.6, 27, 19, 30, 14, 36, 18.6, 42, 13.6], '#e8c770'); return; }
  oval(g, 15.6, 15, 5.4, 5, '#d8b45a'); hair(g, '#e8c770'); face(g, [22, 13.6, 25.6, 19.6, 29, 14, 34, 17.6, 41, 13.6], '#e8c770');
  face(g, [44, 14, 47, 24, 44.6, 26, 43, 17], '#e8c770');
}, null, function (g, S) {
  rifle(g, '#7a4a2c', '#4a4a54', S.wa ? 30 : 27, S.wa);
  if (S.pose === 'atk') { dot(g, 0, S.wa ? -31 : -28, 1.6, cream); line(g, [-3, -30, -5, -33], cream, 0.8); line(g, [3, -30, 5, -33], cream, 0.8); }
}, function (g, S) {
  if (S.wa) { chest(g, '#8a5a34'); face(g, [28, 38, 36, 38, 32, 44], '#22222c'); line(g, [28, 38, 26, 47], '#5a3a20', 0.9); line(g, [36, 38, 38, 47], '#5a3a20', 0.9); return; }
  chest(g, '#2f4a86'); face(g, [28, 38, 36, 38, 32, 42.6], '#1e2c52'); line(g, [32, 42, 32, 47], '#1e2c52', 0.9); dot(g, 33.6, 43.4, 0.8, gold); dot(g, 33.6, 45.8, 0.8, gold);
  line(g, [22, 45.6, 42, 45.6], '#14141a', 1.2);
});


hero('hansolo', ['#5a3a24', '#22222a', '#14141a', '#f0ece2'], function (g, S) {
  face(g, [16, 20, 16, 10, 24, 4.6, 33, 3.6, 41, 5.6, 47, 11, 46, 20, 41, 14, 31, 13, 22, 14], '#5a3a24'); face(g, [22, 13.6, 23, 19.6, 27, 14.6, 33, 18, 34, 13.4], '#5a3a24'); face(g, [43, 12, 47.4, 18, 45.6, 24, 43.6, 16], '#5a3a24'); line(g, [26, 7, 38, 6], '#7a5434', 0.8);
  curve(g, 33, 30.6, 37, 31.4, 40.6, 29.2, ink, 0.8);
  if (S.wa) line(g, [27, 21.2, 32.6, 22], ink, 1);
}, null, function (g, S) {
  pistol(g, '#5a5a64', 10, '#ff5a4a');
  face(g, [1, -7.4, 7, -7.4, 7, -10, 1, -10], '#2a2a30'); line(g, [2, -8.7, 6, -8.7], '#9a9aa4', 0.6);
  if (S.pose === 'atk') { line(g, [13, -5.7, 19, -5.7], '#ff5a4a', 1.4); line(g, [16, -5.7, 22, -5.7], '#ffd0c8', 0.6); }
}, function (g, S) {
  if (S.wa) { chest(g, '#24304e'); face(g, [29, 38, 35, 38, 32, 42], '#f0ece2'); line(g, [36.6, 39.6, 40.6, 39.6], gold, 1.2); line(g, [22, 45.6, 42, 45.6], '#14141a', 1.2); return; }
  chest(g, '#f0ece2'); face(g, [22, 38, 28, 38, 27, 47, 22, 47], '#22222a'); face(g, [42, 38, 36, 38, 37, 47, 42, 47], '#22222a');
  line(g, [29, 38, 32, 41], '#c8c4b8', 0.8); line(g, [35, 38, 32, 41], '#c8c4b8', 0.8); line(g, [22, 45.6, 42, 45.6], '#3a2a24', 1.4);
});


hero('sasha', ['#7a4a2a', '#8a6a44', '#5a4430', '#e8e0cc'], function (g, S) {
  var hy = S.wa ? 8 : 15;
  face(g, [17, hy, 8, hy + 5, 5, hy + 22, 10, hy + 14, 13.6, hy + 19, 15.6, hy + 4], '#8a5432');
  hair(g, '#7a4a2a'); face(g, [22, 13.6, 26, 19, 29.6, 14.4, 35, 18, 41, 13.6], '#7a4a2a');
  line(g, [15.6, hy + 1, 18, hy + 4], '#c8322c', 1.4);
  if (!S.wa) { oval(g, 39.6, 31, 3, 2.4, '#d8b070'); dot(g, 38.6, 30.4, 0.6, '#a8803a'); dot(g, 40.6, 31.6, 0.5, '#a8803a'); }
}, function (g, S) { face(g, [23, 30, 16, 33, 14, S.wa ? 50 : 45, 22, 47], '#3e6a3a'); }, function (g, S) {
  bow(g, '#9a6a3a', S.wa ? 17 : 13, S.wa ? 1.4 : 1);
  if (S.pose === 'atk') { line(g, [-1, 0, 14, 0], '#ece4d0', 1); face(g, [14, -1.6, 17, 0, 14, 1.6], silver); line(g, [-1, 0, 1, -1.6], '#3e6a3a', 1); }
}, function (g) {
  chest(g, '#8a6a44'); face(g, [29, 38, 35, 38, 32, 41.6], '#e8e0cc');
  line(g, [25, 38, 27, 47], '#3a2a1c', 1.1); line(g, [39, 38, 37, 47], '#3a2a1c', 1.1); line(g, [22, 44.6, 42, 44.6], '#3a2a1c', 1.4);
});


hero('quill', ['#9a5a30', '#a8342a', '#6a1c18', '#3a2e2a'], function (g, S) {
  if (S.wa) {
    oval(g, 31, 20, 15, 14.4, '#9aa0ac'); face(g, [21, 14, 41, 14, 39, 17, 23, 17], '#6a707c');
    face(g, [26, 21, 34, 21.6, 33, 26, 27, 25.6], '#e0443c'); face(g, [36, 21.6, 44, 21, 43, 25.6, 37, 26], '#e0443c');
    dot(g, 29, 22.6, 0.8, cream); dot(g, 39, 22.6, 0.8, cream); line(g, [26, 30, 42, 30], '#6a707c', 1); line(g, [28, 33, 40, 33], '#6a707c', 1);
    oval(g, 18, 24, 3, 3.6, '#6a707c'); return;
  }
  face(g, [16, 20, 15, 10, 23, 5, 33, 3.6, 42, 5, 47, 10, 46, 20, 41, 13, 33, 11, 24, 13], '#9a5a30'); line(g, [24, 8, 36, 5.6], '#b8743a', 0.9);
  curve(g, 19, 21, 31, 2.6, 45, 18, ink, 2.2); curve(g, 19, 21, 31, 2.6, 45, 18, '#6a6e78', 1.1);
  oval(g, 18.6, 24, 3.2, 3.8, '#e8862a'); dot(g, 18.6, 24, 1.2, '#3a3a42');
}, function (g) { face(g, [23, 30, 14, 34, 11, 52, 23, 50], '#8a2a22'); }, function (g, S) {
  pistol(g, '#b8bcc4', 8, '#7ad0ff'); face(g, [-2, -7.4, 8, -7.4, 8, -9.6, -2, -9.6], '#8a8e98'); dot(g, 3, -5.7, 1, '#7ad0ff');
  if (S.pose === 'atk' || S.wa) { line(g, [12, -5.7, 19, -5.7], '#7ad0ff', 1.6); line(g, [12, -5.7, 21, -5.7], white, 0.5); }
}, function (g, S) {
  chest(g, '#a8342a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3a2e2a'); line(g, [28, 38, 26.6, 47], '#6a1c18', 1); line(g, [36, 38, 37.4, 47], '#6a1c18', 1);
  face(g, [28.6, 44, 33.4, 44, 33.4, 47, 28.6, 47], '#4a4a52'); line(g, [33.4, 45.4, 36, 44], '#2a2a30', 0.6);
  if (S.wa) dot(g, 31, 45.4, 0.7, '#7ad0ff');
});


hero('rocket', ['#7a6a5a', '#e07a2a', '#a8501a', '#3a3a42'], function (g, S) {
  oval(g, 18, 9, 4.4, 4.6, '#6a5a4a'); oval(g, 42, 8, 4.4, 4.6, '#6a5a4a'); dot(g, 18, 9.6, 2, '#d8ccb8'); dot(g, 42, 8.6, 2, '#d8ccb8');
  oval(g, 30.6, 20.6, 15, 13.4, '#7a6a5a'); face(g, [16, 16, 31, 13, 45, 16, 44, 20, 31, 18, 18, 21], '#5a4a3c');
  face(g, [22, 21, 44, 20, 45, 27, 37, 28.4, 34.6, 25.6, 32, 28.4, 23, 27], '#2a2420');
  oval(g, 35, 30.6, 7.6, 4.6, '#d8ccb8'); dot(g, 35, 28.6, 1.6, ink);
  dot(g, 29.6, 24, 2, white); dot(g, 30.2, 24.2, 1, ink); dot(g, 39.4, 23.6, 2, white); dot(g, 40, 23.8, 1, ink);
  curve(g, 31, 32.4, 35, 34, 39, 32, ink, 0.7); line(g, [34.4, 33.4, 34.4, 35.2], white, 0.9);
  if (S.wa) { dot(g, 46, 6, 1.2, '#7ad0ff'); line(g, [44, 3, 47, 2], '#8a8e98', 1.2); }
}, function (g) {
  face(g, [24, 42, 12, 46, 4, 40, 8, 36, 18, 40], '#7a6a5a'); line(g, [9, 37.6, 11, 43], '#3a2e26', 1.4); line(g, [14, 39.6, 15, 44.6], '#3a2e26', 1.4);
}, function (g, S) {
  var L = S.wa ? 16 : 13;
  face(g, [-3, 4, 1, 4, 1, -2, -3, -2], '#3a3a42');
  face(g, [-4, -2, L, -2, L, -9, -4, -9], '#6a6e78'); face(g, [L, -3.4, L + 4, -3.4, L + 4, -7.6, L, -7.6], '#3a3a42');
  line(g, [0, -5.5, L - 2, -5.5], S.wa ? '#7ad0ff' : '#e07a2a', 1.4); face(g, [-1, -9, 4, -9, 4, -12, -1, -12], '#4a4a52');
  if (S.pose === 'atk') { dot(g, L + 6, -5.5, 2.4, '#ff9a3a'); dot(g, L + 6, -5.5, 1, cream); }
}, function (g) {
  chest(g, '#e07a2a'); line(g, [32, 38, 32, 47], '#a8501a', 1); face(g, [24, 41, 28, 41, 28, 44, 24, 44], '#c8641e'); face(g, [36, 41, 40, 41, 40, 44, 36, 44], '#c8641e');
  line(g, [22, 46, 42, 46], '#3a3a42', 1.6);
});


hero('greenarrow', ['#c8a050', '#2e7a3a', '#1e4a26', '#7a5a3a'], function (g, S) {
  face(g, [13, 32, 13, 14, 20, 5, 31, 2, 42, 5, 48, 14, 48, 24, 44, 18, 40, 13.6, 31, 12.6, 22, 14, 18.6, 22, 18, 34], '#2e7a3a');
  face(g, [13, 32, 10, 40, 22, 40, 18, 34], '#1e4a26'); line(g, [22, 14, 40, 13.6], '#1e4a26', 1);
  face(g, [31, 30.4, 34, 34, 37, 35, 40, 34, 43, 30.4, 40, 31.6, 37, 32.6, 34, 31.6], '#c8a050'); line(g, [33.6, 29.6, 40.6, 29.6], '#c8a050', 1.2);
  if (S.wa) { face(g, [24.6, 21.4, 45, 21, 44.4, 26.6, 25, 26.8], '#1e4a26'); dot(g, 30.4, 24.2, 1.1, white); dot(g, 39.2, 24, 1.1, white); }
}, function (g) {
  face(g, [14, 30, 20, 26, 26, 46, 20, 49], '#6a4a2a'); line(g, [16, 27, 13, 20], '#c8c4b8', 1); line(g, [19, 26, 18, 18], '#c8c4b8', 1); line(g, [21.6, 26, 23, 19], '#c8c4b8', 1);
  dot(g, 13, 19.4, 1.4, red); face(g, [17, 18.6, 18, 15.6, 19, 18.6], silver); face(g, [22, 19.6, 23.6, 16.6, 24.6, 19.6], '#9aff7a');
}, function (g, S) {
  if (S.wa) { line(g, [-1, 14, 4, 6, 4, -6, -1, -14], ink, 3); line(g, [-1, 14, 4, 6, 4, -6, -1, -14], '#8a9488', 1.6); line(g, [-1, 14, -1, -14], '#ece4d0', 0.6); line(g, [2.8, -2, 2.8, 2], ink, 2.4); }
  else bow(g, '#5a4028', 14, 1.1);
  if (S.pose === 'atk' || S.wa) { line(g, [-1, 0, 13, 0], '#d8d2c4', 1); face(g, [13, -1.8, 16.6, 0, 13, 1.8], '#9aff7a'); }
}, function (g) {
  chest(g, '#2e7a3a'); line(g, [24, 38, 40, 47], '#6a4a2a', 1.8); face(g, [29, 38, 35, 38, 32, 41], '#1e4a26'); line(g, [22, 45.6, 42, 45.6], '#1e4a26', 1.4);
});


hero('akai', ['#1e1e24', '#2a2a30', '#18181c', '#4a4a54'], function (g, S) {
  face(g, [16, 22, 16, 14, 22, 15, 26, 21, 29, 15, 34, 20, 37, 15, 42, 15, 46, 22, 46, 26, 43, 18, 20, 18, 18.6, 26], '#1e1e24');
  face(g, [15, 16, 16, 9.6, 23, 5.8, 31, 5, 39, 5.8, 46, 9.6, 47, 16], '#26262e'); face(g, [14.6, 13, 47.4, 13, 47.4, 17.4, 14.6, 17.4], '#4a4a56');
  line(g, [17, 15, 45, 15], '#22222c', 0.6); for (var i = 0; i < 7; i++) line(g, [19 + i * 4, 7 + (i === 0 || i === 6 ? 2 : 0), 19 + i * 4, 12.6], '#3a3a44', 0.6);
  line(g, [27, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1.1);
  line(g, [28.6, 27, 32, 27.4], '#a88a78', 0.6); line(g, [37.4, 27.4, 40.6, 27], '#a88a78', 0.6);
}, function (g, S) { face(g, [23, 24, 14, 30, 12, 52, 23, 50], '#1c1c22'); if (S.wa) face(g, [22, 30, 17, 24, 24, 26], '#2a2a30'); }, function (g, S) {
  rifle(g, S.wa ? '#9aa2b0' : '#4a4a54', S.wa ? '#c8d0dc' : '#7a808c', 33, 1);
  line(g, [2, -14, 4, -8], ink, 1); line(g, [-1, -33, 1, -33], ink, 2);
  if (S.pose === 'atk') { dot(g, 0, -35, 1.4, '#c8d8ff'); line(g, [0, -37, 0, -42], '#c8d8ff', 0.8); }
}, function (g, S) {
  chest(g, '#2a2a30'); face(g, [29, 38, 35, 38, 34, 47, 30, 47], '#4a4a54'); line(g, [29, 38, 27, 47], '#14141a', 1); line(g, [35, 38, 37, 47], '#14141a', 1);
  if (S.wa) { face(g, [22, 38, 28, 38, 26, 33, 22, 34], '#2a2a30'); face(g, [42, 38, 36, 38, 38, 33, 42, 34], '#2a2a30'); }
});


hero('kamo', ['#1e1e26', '#e8e4dc', '#b8b2a8', '#2a2a3a'], function (g, S) {
  face(g, [16, 24, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46, 24, 44, 17, 38, 12.6, 33, 9, 31, 12, 25, 13, 19, 17, 18.6, 26], '#1e1e26'); line(g, [32, 6, 32, 10], '#3a3a48', 0.7);
  face(g, [15.6, 22, 13.6, 33, 18, 33, 18.4, 22], '#1e1e26'); face(g, [45, 21, 47, 32, 44, 32, 43, 21], '#1e1e26');
  dot(g, 30.4, 24.4, 1.5, skin); dot(g, 39, 24.4, 1.5, skin); line(g, [28.4, 24.6, 32.4, 24.2], ink, 0.9); line(g, [37, 24.2, 41, 24.6], ink, 0.9);
  if (S.wa) { line(g, [24, 27, 26, 31], '#d8202a', 0.8); line(g, [44, 27, 42.6, 31], '#d8202a', 0.8); }
}, null, function (g, S) {
  bow(g, '#5a3a2a', S.wa ? 18 : 17, 0.9); line(g, [3.4, -4.6, 3.4, -2], '#d8d2c4', 2.2);
  if (S.pose === 'atk' || S.wa) { dot(g, 9, -9, 1.6, '#d8202a'); dot(g, 11, -4, 1.1, '#d8202a'); dot(g, 9.6, 1, 1.3, '#d8202a'); dot(g, 8.6, -9.6, 0.5, '#ff9a9a'); }
}, function (g, S) {
  chest(g, '#e8e4dc'); face(g, [27, 38, 32, 44, 37, 38, 39.4, 38, 32, 47, 24.6, 38], '#2a2a3a');
  line(g, [22, 44.6, 42, 44.6], '#4a4458', 1.4); dot(g, 24.6, 45.6, 1.4, '#c8202a'); dot(g, 28, 46, 1.4, '#c8202a'); dot(g, 39.4, 45.6, 1.4, '#c8202a');
  if (S.wa) { line(g, [23, 39, 26, 44], '#d8202a', 0.9); line(g, [41, 39, 38, 44], '#d8202a', 0.9); }
});


hero('haewonmaek', ['#1a1a20', '#22222a', '#121216', '#4a3a5a'], function (g, S) {
  hair(g, '#1a1a20'); face(g, [16, 24, 16, 17, 20, 18, 20, 26], '#1a1a20');
  face(g, [21.6, 11, 22.6, 4.4, 39.4, 4.4, 40.4, 11], '#1a1a20'); line(g, [23, 6, 39, 6], '#3a3a44', 0.7);
  oval(g, 31, 11.4, 22, 3.2, '#16161c'); line(g, [10, 11.4, 52, 11.4], '#3a3a44', 0.6);
  line(g, [17.6, 13, 21, 34], '#2a2a34', 0.8); line(g, [45, 13, 43.6, 33], '#2a2a34', 0.8);
  line(g, [26.6, 21.6, 33, 22.8], ink, 1.3); line(g, [36.6, 22.8, 43, 21.6], ink, 1.3);
  if (S.wa) { curve(g, 24, 34, 18, 40, 15, 47, '#2a2a34', 0.9); curve(g, 40, 34, 46, 40, 50, 46, '#2a2a34', 0.9); dot(g, 15, 47.4, 1, '#b8a0ff'); dot(g, 50, 46.6, 1, '#b8a0ff'); }
}, function (g, S) {
  face(g, [23, 24, 12, 30, 8, 50, 23, 50], '#16161c');
  if (S.wa) { face(g, [8, 50, 6, 42, 10, 45, 11, 38, 14, 44, 16, 40, 18, 50], '#8a5ad8'); face(g, [10, 50, 10, 46, 12, 47, 13, 44, 15, 50], '#d0b8ff'); }
}, function (g, S) {
  face(g, [-3.4, 2, 3.4, 2, 3.4, -14, -3.4, -14], '#e8dcc0'); oval(g, 0, -14, 3.6, 1.6, '#c8b898'); oval(g, 0, 2, 3.6, 1.6, '#c8b898');
  line(g, [-3.4, -4, 3.4, -6], '#b02a2a', 1.4); line(g, [-3.4, -8, 3.4, -10], '#b02a2a', 1.4); curve(g, 3.4, -6, 8, -3, 6, 4, '#b02a2a', 1.1);
  if (S.pose === 'atk' || S.wa) { curve(g, 6, 4, 12, 0, 16, -8, '#b02a2a', 1.1); dot(g, 16, -8, 1.3, '#b8a0ff'); }
}, function (g) {
  chest(g, '#22222a'); line(g, [28, 38, 33, 45], '#f0ece2', 1.6); line(g, [36, 38, 33, 45], '#f0ece2', 1.2); line(g, [33, 45, 33, 47], '#121216', 1);
  line(g, [34, 42, 38, 46.6], '#4a3a5a', 1);
});


hero('tenten', ['#5a3a2a', '#e88aa8', '#b8607a', '#3a3a4a'], function (g, S) {
  oval(g, 19.6, 9.6, 4.8, 4.6, '#5a3a2a'); oval(g, 42.4, 9.2, 4.8, 4.6, '#5a3a2a'); line(g, [17.4, 8.6, 21.8, 10.6], '#7a5442', 0.7); line(g, [40.2, 8.2, 44.6, 10.2], '#7a5442', 0.7);
  hair(g, '#5a3a2a'); face(g, [22, 13.6, 25, 18.6, 28.4, 14, 32, 17.6, 35.6, 14, 41, 13.6], '#5a3a2a');
  if (S.wa) { face(g, [17, 14, 45, 13, 45, 17.4, 17, 18.4], '#3a3a4a'); face(g, [26, 13.6, 36, 13.2, 36, 17.6, 26, 18], '#aeb6c4'); dot(g, 27.4, 15.6, 0.6, '#6a7080'); dot(g, 34.6, 15.4, 0.6, '#6a7080'); }
}, function (g, S) {
  var k = S.wa ? 1.2 : 1;
  face(g, [14, 46, 10, 24 - 4 * k, 15, 22 - 4 * k, 19, 44], '#e8d8b0'); oval(g, 12.6, 23 - 4 * k, 3, 2, '#c8a870'); line(g, [12, 30, 16.6, 30], '#c8322c', 1.2);
  face(g, [20, 44, 18, 21 - 4 * k, 23, 20 - 4 * k, 24, 42], '#f0e4c4'); oval(g, 20.6, 20.6 - 4 * k, 3, 2, '#c8a870'); line(g, [19, 28, 23.6, 28], '#c8322c', 1.2);
  if (S.wa) { line(g, [12.6, 21, 9, 15], '#c8322c', 1); line(g, [20.6, 16.6, 18, 11], '#c8322c', 1); }
}, function (g, S) {
  line(g, [0, 4, 0, -1], ink, 2.2); line(g, [0, 4, 0, -1], '#5a3a2a', 1); oval(g, 0, 6, 2, 2, ink); dot(g, 0, 6, 0.9, '#e88aa8');
  face(g, [-2.6, -1, 2.6, -1, 0, -12], '#c8c8d0'); line(g, [0, -1.4, 0, -10], white, 0.6);
  if (S.wa) { face(g, [1, -2, 7, -2, 7, -8, 1, -8], '#f0e4b0'); line(g, [3, -3.6, 5, -6.6], '#c8322c', 0.8); }
  if (S.pose === 'atk') { line(g, [-6, -10, -10, -14], cream, 0.9); line(g, [6, -10, 10, -14], cream, 0.9); }
}, function (g) {
  chest(g, '#e88aa8'); face(g, [28, 38, 36, 38, 32, 41.6], '#f8f0e8'); line(g, [32, 41, 32, 47], '#b8607a', 0.9); dot(g, 33.6, 43, 0.8, '#f8f0e8'); dot(g, 33.6, 45.4, 0.8, '#f8f0e8');
  line(g, [22, 45.6, 42, 45.6], '#3a3a4a', 1.4);
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var sky = '#8fd0ff', black = '#22222c', skin = '#f2d6b0', steel = '#9aa6b4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }

function palm(g, c) { oval(g, 0, -5, 4.2, 4, c); for (var i = -1.5; i <= 1.5; i++) { line(g, [i * 2.1, -7, i * 2.3, -12], ink, 2.2); line(g, [i * 2.1, -7, i * 2.3, -12], c, 1.2); } }

function band(g, cloth) { face(g, [16, 12, 46, 12, 46, 16.6, 16, 16.6], cloth); face(g, [26, 11.4, 38, 11.4, 38, 17.2, 26, 17.2], steel); dot(g, 27.6, 14.3, 0.7, ink); dot(g, 36.4, 14.3, 0.7, ink); }
function hero(id, hat, back, hand, front) {
  var key = 'par' + id;
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}

function ghost(g, a, f) { g.save(); g.globalAlpha *= a; f(); g.restore(); }

function look(id, hair, a, A2, b, head) { DS.h1Look(id, hair, a, A2, b); var w = DS.WI[id]; if (head && w && w.look) w.look.head = head; }


look('sakura', '#f29bb8', '#c8343c', '#8a2028', '#3a3a46');
hero('sakura', function (g, S) {
  var p = '#f29bb8';
  face(g, [14.4, 34, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 47.6, 34, 44.2, 34, 44.6, 19, 40, 15.6, 31, 15, 22, 15.6, 18.2, 19, 18, 34], p);
  face(g, [22, 15, 26, 21, 28, 15.6], p); face(g, [40, 15.6, 43, 21, 44.6, 16], p);
  if (S.wa) {
    face(g, [32.6, 13, 34.6, 10.6, 36.6, 13, 34.6, 15.4], '#9a5ad8');
    line(g, [24.6, 27, 28.4, 28.6], '#9a5ad8', 0.9); line(g, [44.6, 27, 40.8, 28.6], '#9a5ad8', 0.9);
  } else band(g, '#2f4a8a');
}, null, function (g, S) {
  fist(g, '#2e2e38', 1.05);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -12, 0, -17, 6, -12, '#7fe0a0', 1.4); dot(g, -5, -4, 1, '#7fe0a0'); dot(g, 5, -3, 1, '#7fe0a0'); }
}, function (g) { chest(g, '#c8343c'); face(g, [27, 38, 37, 38, 32, 42.6], '#f2d3b8'); line(g, [22, 46, 42, 46], '#3a3a46', 1.4); });


look('neji', '#2a2430', '#e8dfcc', '#b8aa90', '#6b5a4a');
hero('neji', function (g, S) {
  var hc = '#2a2430';
  face(g, [13.6, 40, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48.4, 40, 44.4, 40, 45, 19, 41, 15, 31, 14.6, 22, 15, 19.6, 40], hc);
  face(g, [19.6, 15, 17.6, 27, 21, 26, 22, 16], hc); face(g, [42, 16, 44, 26, 46.4, 27, 45, 15], hc);
  dot(g, 30.4, 24.4, 1.9, '#eeeaf6'); dot(g, 39, 24.4, 1.9, '#eeeaf6'); dot(g, 30.6, 24.4, 0.7, '#b8aed8'); dot(g, 39.2, 24.4, 0.7, '#b8aed8');
  if (S.wa) { face(g, [28, 14.6, 34, 12, 40, 14.6, 34, 16.4], hc); curve(g, 8, 36, 4, 30, 9, 26, sky, 1.2); curve(g, 56, 36, 60, 30, 55, 26, sky, 1.2); dot(g, 6, 22, 1, sky); dot(g, 58, 22, 1, sky); }
  else band(g, '#3a3a46');
}, null, function (g, S) {
  palm(g, '#f0d6bf');
  if (S.pose === 'atk' || S.wa) { ghost(g, 0.3, function () { oval(g, 0, -8, 8.6, 8.6, '#a8d8ff'); }); dot(g, -4, -15, 0.9, sky); dot(g, 4, -15, 0.9, sky); }
}, function (g) { chest(g, '#e8dfcc'); line(g, [26, 38, 35, 47], '#6b5a4a', 1.4); line(g, [22, 45.4, 42, 45.4], '#6b5a4a', 1.2); });


look('tigress', '#e8873a', '#b8283a', '#7a1a28', '#2e2a30');
hero('tigress', function (g, S) {
  var o = '#e8873a', st = '#2a1e16';
  face(g, [18, 12, 17, 3, 26, 8], o); face(g, [44, 12, 46, 3, 37, 8], o); dot(g, 20, 8, 1.4, '#f4e6c8'); dot(g, 43, 8, 1.4, '#f4e6c8');
  oval(g, 31, 20.6, 15, 13.6, o); oval(g, 34.6, 28.4, 7.4, 4.8, '#f4e6c8');
  line(g, [31, 8, 31.6, 13], st, 1.4); line(g, [27, 9, 28.4, 13.4], st, 1.1); line(g, [35.6, 9, 34.6, 13.4], st, 1.1);
  line(g, [17, 19, 22.6, 20.6], st, 1.2); line(g, [17, 23.6, 22.4, 24], st, 1.2); line(g, [45.6, 19, 41, 20.6], st, 1.2); line(g, [45.6, 23.6, 41.4, 24], st, 1.2);
  dot(g, 30.2, 21.6, 2.2, '#ffcf3a'); dot(g, 30.5, 21.6, 0.9, ink); dot(g, 39, 21.6, 2.2, '#ffcf3a'); dot(g, 39.3, 21.6, 0.9, ink);
  line(g, [26.6, 18.6, 33, 19.6], ink, 1.2); line(g, [36.4, 19.6, 42.6, 18.6], ink, 1.2);
  face(g, [33.4, 26, 36.6, 26, 35, 27.8], '#3a2a2a'); curve(g, 32, 30.4, 35, 32.4, 38, 30.4, ink, 0.8);
}, null, function (g, S) {
  oval(g, 0, -5, 4.6, 4.4, '#e8873a'); line(g, [-2, -8, -2.4, -3], '#2a1e16', 0.9); line(g, [2, -8, 2.4, -3], '#2a1e16', 0.9);
  if (S.pose === 'atk' || S.wa) for (var i = -1; i <= 1; i++) { line(g, [i * 2.6, -9.4, i * 3.4, -13], white, 1.1); line(g, [i * 2.6 - 6, -6, i * 3.4 - 9, -12], '#ffb040', 0.9); }
}, function (g, S) { chest(g, '#b8283a'); face(g, [28.6, 38, 35.4, 38, 32, 42.6], '#f4e6c8'); line(g, [22, 45.6, 42, 45.6], '#2e2a30', 1.6); if (S.wa) { line(g, [22.6, 38.6, 22.6, 46], gold, 1); line(g, [41.4, 38.6, 41.4, 46], gold, 1); dot(g, 32, 44, 1, gold); } });


look('shifu', '#b8562a', '#5a2a1e', '#3a1a12', '#c8a060');
hero('shifu', function (g, S) {
  var fur = '#b8562a', wt = '#f2ede2';
  face(g, [15, 16, 12, 3, 25, 9], fur); face(g, [47, 16, 50, 3, 37, 9], fur); face(g, [16.6, 13, 15, 6, 22.6, 10], wt); face(g, [45.4, 13, 47, 6, 39.4, 10], wt);
  oval(g, 31, 21, 15, 13.4, fur);
  line(g, [26, 19, 31, 18], wt, 1.6); line(g, [38, 18, 43, 19], wt, 1.6); oval(g, 34.6, 29.4, 7, 4, wt);
  eyes(g, ink, 1.6); dot(g, 30.8, 23.8, 0.5, white); dot(g, 39.4, 23.8, 0.5, white);
  oval(g, 34.6, 27, 1.8, 1.2, ink);
  var bc = S.wa ? silver : wt;
  curve(g, 32.4, 27.6, 22, 26, 13, 31, bc, 0.9); curve(g, 36.8, 27.6, 47, 26, 56, 31, bc, 0.9); line(g, [13, 31, 12, 34], bc, 0.8); line(g, [56, 31, 57, 34], bc, 0.8);
  if (S.wa) { curve(g, 6, 30, 2, 18, 10, 8, white, 1); curve(g, 58, 30, 62, 18, 54, 8, white, 1); dot(g, 12, 34, 0.9, white); dot(g, 57, 34, 0.9, white); }
}, null, function (g, S) {
  line(g, [0, 8, 0, -18], ink, 2.8); line(g, [0, 8, 0, -18], '#3a2a22', 1.6); dot(g, 0, -6, 0.6, '#c8a060'); dot(g, 0, -11, 0.6, '#c8a060');
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -20, 1.8, white); line(g, [-4, -20, 4, -20], '#e8f0ff', 0.8); line(g, [0, -24, 0, -16], '#e8f0ff', 0.8); }
}, function (g) { chest(g, '#5a2a1e'); face(g, [29.6, 38, 34.4, 38, 32, 41.6], '#f2ede2'); line(g, [22, 44.6, 42, 44.6], '#c8a060', 1.4); });


look('tien', skin, '#3a8a4a', '#24603a', '#c83030', 'bald');
hero('tien', function (g, S) {
  curve(g, 22, 12, 27, 8, 32, 7.4, white, 0.9);
  oval(g, 34.6, 14.6, 2.2, 3.2, white); dot(g, 34.6, 14.8, 1.2, S.wa ? '#ffb020' : ink); line(g, [31.6, 11.2, 37.6, 11.2], ink, 0.7);
  line(g, [27, 21.2, 33, 22.4], ink, 1.1); line(g, [36.4, 22.4, 42.4, 21.2], ink, 1.1);
  if (S.wa) { for (var i = 0; i < 3; i++) { curve(g, 12 - i * 2, 40, 6 - i * 2, 26 - i * 4, 13 - i, 12 - i * 3, '#ffe060', 1.2); curve(g, 52 + i * 2, 40, 58 + i * 2, 26 - i * 4, 51 + i, 12 - i * 3, '#ffe060', 1.2); } dot(g, 34.6, 14.8, 0.6, white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [-6, -4, 0, -13, 6, -4], skin); face(g, [-2.6, -6, 0, -10, 2.6, -6], '#ffe060'); line(g, [-6, -4, 6, -4], ink, 0.6); return; }
  fist(g, skin, 1.05);
}, function (g) { chest(g, '#3a8a4a'); face(g, [22, 38, 26, 38, 26, 47, 22, 47], skin); face(g, [38, 38, 42, 38, 42, 47, 38, 47], skin); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#c83030'); });


look('widow', '#c8402a', '#1e1e26', '#111118', '#b8c0cc');
hero('widow', function (g, S) {
  var r = '#c8402a';
  if (S.wa) {
    face(g, [15, 28, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 47.4, 28, 44.4, 27, 44, 18, 38, 14, 30, 15.6, 22, 14.6, 18, 19, 18, 28], r);
    face(g, [15, 28, 18, 28, 17, 31.6], '#f0b070'); face(g, [44.4, 27, 47.4, 28, 46, 31.6], '#f0b070');
  } else {
    face(g, [14, 36, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 36, 45, 38, 44.2, 30, 44.4, 18, 38, 14, 30, 15.6, 22, 14.6, 18, 19, 18, 30, 17, 38], r);
    curve(g, 16, 30, 13.6, 33, 16, 36, '#a8301e', 0.9); curve(g, 46, 30, 48.4, 33, 46, 36, '#a8301e', 0.9);
  }
}, null, function (g, S) {
  fist(g, '#f0d0b8', 0.95); face(g, [-5, -1.6, 5, -1.6, 5, 1, -5, 1], '#b8c0cc');
  if (S.pose === 'atk' || S.wa) { line(g, [5, 0, 9, -3, 7, -5, 11, -9], '#6ad0ff', 1.1); line(g, [-5, 0, -9, -2, -7, -4, -10, -7], '#6ad0ff', 1.1); dot(g, 11, -9, 1, white); }
}, function (g) { chest(g, '#1e1e26'); line(g, [32, 38, 32, 44], '#3a3a48', 1); line(g, [22, 45.6, 42, 45.6], '#b8c0cc', 1.4); });


look('ran', '#2a2230', '#f6f6f0', '#cfcfc6', '#1e1e1e');
hero('ran', function (g, S) {
  var hc = '#2a2230';
  face(g, [13.6, 42, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48.4, 42, 44.6, 42, 45, 20, 41, 15, 36, 16.6, 33, 14.6, 28, 17, 22, 15.6, 19.4, 42], hc);
  face(g, [29, 6.4, 31, -2, 34, 6], hc);
}, function (g, S) {
  if (!S.wa) return;
  ghost(g, 0.7, function () {
    face(g, [10, 46, 6, 30, 11, 34, 9, 18, 15, 26, 18, 14, 22, 30, 22, 46], '#ff8aa0');
    face(g, [54, 46, 58, 30, 53, 34, 55, 18, 49, 26, 46, 14, 42, 30, 42, 46], '#ff8aa0');
  });
}, function (g, S) {
  fist(g, '#f4d8c0', 1.05); face(g, [-5, -2, 5, -2, 5, 2, -5, 2], '#f6f6f0');
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -6, -12, -6], white, 1.1); line(g, [-8, -10, -11, -12], white, 1.1); line(g, [-7, -2, -10, 0], white, 1.1); }
}, function (g, S) { chest(g, '#f6f6f0'); line(g, [27, 38, 32, 44], '#cfcfc6', 1.2); line(g, [37, 38, 32, 44], '#cfcfc6', 1.2); line(g, [22, 45.4, 42, 45.4], '#1e1e1e', 2); if (S.wa) { face(g, [20, 38, 23, 38, 23, 42, 20, 42], '#f4d8c0'); face(g, [41, 38, 44, 38, 44, 42, 41, 42], '#f4d8c0'); } });


look('garou', '#d8dce4', '#24242c', '#14141a', '#e8e0d0');
hero('garou', function (g, S) {
  var hc = '#d8dce4';
  face(g, S.wa ? [15, 22, 8, 8, 18, 10, 17, -1, 26, 7, 30, -3, 35, 6, 43, -1, 44, 9, 54, 5, 47, 22, 42, 15, 31, 14, 21, 15]
    : [15, 22, 11, 10, 18, 10, 18, 2, 26, 7, 31, 0, 36, 6, 43, 2, 44, 10, 51, 8, 47, 22, 42, 15, 31, 14, 21, 15], hc);
  line(g, [26.6, 20, 33, 22.6], ink, 1.3); line(g, [36.4, 22.6, 42.8, 20], ink, 1.3);
  dot(g, 30.4, 24.6, 1.3, ink); dot(g, 39, 24.6, 1.3, ink);
  line(g, [41, 27, 44.4, 30.4], '#b07a6a', 0.8); line(g, [44.4, 27, 41, 30.4], '#b07a6a', 0.8);
  if (S.wa) { line(g, [22, 18, 25, 23, 23.6, 27], '#8a1a24', 0.9); line(g, [44, 17, 41.6, 21], '#8a1a24', 0.9); line(g, [27, 31, 29.6, 33.6], '#8a1a24', 0.8); }
}, null, function (g, S) {
  palm(g, '#ecc8a8');
  if (S.pose === 'atk' || S.wa) { curve(g, -9, 2, -12, -12, 0, -18, '#6ab8ff', 1.2); curve(g, 9, 0, 12, -10, 3, -15, '#6ab8ff', 1); }
}, function (g, S) { chest(g, '#24242c'); face(g, [22, 38, 25, 38, 25, 44, 22, 44], '#ecc8a8'); face(g, [39, 38, 42, 38, 42, 44, 39, 44], '#ecc8a8'); line(g, [22.4, 40, 25, 41], '#e8e0d0', 1.2); if (S.wa) line(g, [30, 39, 33, 43, 31, 46], '#8a1a24', 0.9); });


look('daewi', '#1e1e24', '#6a7280', '#4a5260', '#f2f2ee');
function haetae(g, k, a) {
  g.save(); g.globalAlpha *= a; g.translate(47, 13); g.scale(0.72 * k, 0.72 * k);
  var c = '#5ac8e8', d = '#2878b4';
  face(g, [-9, 4, -10, -4, -6, -9, 0, -11, 6, -9, 10, -4, 9, 4, 5, 9, -5, 9], c);
  face(g, [-1.2, -10, 0, -17, 1.2, -10], d);
  face(g, [-11, -2, -14, -6, -10, -8], d); face(g, [11, -2, 14, -6, 10, -8], d);
  oval(g, 0, 5, 5, 3, '#9ae4f4'); dot(g, -4, -2, 1.4, white); dot(g, 4, -2, 1.4, white); dot(g, -4, -2, 0.6, d); dot(g, 4, -2, 0.6, d);
  line(g, [-2.6, 6, 2.6, 6], d, 0.7);
  g.restore();
}
hero('daewi', function (g, S) {
  face(g, [16.4, 19, 17, 11, 24, 7, 31, 6.2, 38, 7, 45, 11, 45.6, 19, 42, 14, 31, 12.8, 20, 14], '#1e1e24');
  line(g, [27, 21.4, 33, 22], ink, 1.3); line(g, [36.4, 22, 42.4, 21.4], ink, 1.3);
}, function (g, S) { haetae(g, S.wa ? 1.2 : 1, S.wa ? 0.85 : 0.6); }, function (g, S) {
  fist(g, '#e8c4a0', 1.1);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, 0, -8, -10, 0, -14, '#5ac8e8', 1.4); curve(g, 6, -2, 8, -11, 1, -15, '#5ac8e8', 1.1); dot(g, 0, -16, 1, white); }
}, function (g) { chest(g, '#f2f2ee'); face(g, [22, 38, 28, 38, 30, 47, 22, 47], '#6a7280'); face(g, [42, 38, 36, 38, 34, 47, 42, 47], '#6a7280'); line(g, [32, 38.6, 32, 42], '#2a4a8a', 1.2); });


look('gyomei', skin, '#3a3a30', '#24241e', '#8a7a50', 'bald');
hero('gyomei', function (g, S) {
  curve(g, 38, 8, 42, 9.4, 44, 13, white, 0.9);
  line(g, [30, 8.6, 33, 16.6], '#8a5a44', 1.6); line(g, [30, 8.6, 33, 16.6], '#c08a6a', 0.6);
  line(g, [26.6, 20.6, 33, 21.6], ink, 1.4); line(g, [36.4, 21.6, 42.8, 20.6], ink, 1.4);
  dot(g, 30.4, 24.4, 1.8, '#f4f4f0'); dot(g, 39, 24.4, 1.8, '#f4f4f0');
  line(g, [30, 26.4, 29.4, 33], '#8fd0ff', 1); line(g, [39.4, 26.4, 40, 33], '#8fd0ff', 1);
  if (S.wa) { line(g, [20, 25, 23.6, 28, 22, 31], '#7a6a5a', 0.8); line(g, [44.6, 25, 42, 28.6, 44, 31], '#7a6a5a', 0.8); }
}, null, function (g, S) {
  var ball = S.wa ? '#ff6a3a' : '#7a7a84';
  for (var i = 0; i < 5; i++) dot(g, -1 + i * 0.4, -4 - i * 3, 1.2, i % 2 ? '#a8a8b0' : '#5a5a64');
  oval(g, 1.6, -21, 5.2, 5.2, ball); line(g, [-1.4, -24, 4.6, -18], S.wa ? '#ffd0a0' : '#a8a8b0', 0.8);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -14, -9, -24, -1, -29, S.wa ? '#ff6a3a' : white, 1.1); }
}, function (g) {
  chest(g, '#3a3a30'); face(g, [22, 38, 26, 38, 26, 47, 22, 47], '#8a7a50'); face(g, [38, 38, 42, 38, 42, 47, 38, 47], '#8a7a50');
  for (var i = 0; i < 7; i++) dot(g, 25 + i * 2.3, 38.6 + Math.sin(i / 6 * Math.PI) * 3.4, 1.3, '#c8a878');
});
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1 || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c';
var black = '#22222c', pink = '#ff9db8', sky = '#8fd0ff', brown = '#7a4a2c', skin = '#f2d6b0';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }
function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }

function vial(g, c, l, k) {
  k = k || 1;
  face(g, [-3 * k, -3, 3 * k, -3, 3 * k, -10 * k, 1.4 * k, -12 * k, 1.4 * k, -15 * k, -1.4 * k, -15 * k, -1.4 * k, -12 * k, -3 * k, -10 * k], c);
  face(g, [-2 * k, -4, 2 * k, -4, 2 * k, -8 * k, -2 * k, -8 * k], l); line(g, [-1.8 * k, -16 * k, 1.8 * k, -16 * k], brown, 1.4);
}
function glow(g, x, y, r, c) { dot(g, x, y, r * 1.7, c + '44'); dot(g, x, y, r, c + 'aa'); dot(g, x, y, r * 0.45, white); }
function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look(id, look[0], look[1], look[2], look[3]);

  if (look[4] && DS.WI[id] && DS.WI[id].look) DS.WI[id].look.head = look[4];
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}

hero('heiter', ['#8a5a32', '#f4f0e8', '#c9c2b0', '#2f4fa8', 'bald'], function (g, S) {

  var hc = S.wa ? '#d4cfc6' : '#8a5a32', st = S.wa ? '#9a948a' : '#5e3a1e', hl = S.wa ? '#ffffff' : '#b07c50';
  face(g, [15, 27, 15.6, 13, 20, 8, 23, 14, 19.6, 27], hc);
  face(g, [16, 20, 16, 12, 21, 7, 29, 4.8, 38, 5, 45, 8.6, 47, 14, 46.4, 18, 43, 13.6, 37, 11.6, 30, 11.8, 24, 13.4, 19.4, 17], hc);
  curve(g, 21, 11, 29, 6.8, 40, 7.4, st, 0.7); curve(g, 23, 13, 31, 9.4, 43, 10.6, st, 0.6); curve(g, 17.6, 17, 19, 10, 25, 7, hl, 0.6); curve(g, 32, 6, 38, 6.6, 44, 9.4, hl, 0.5);
  face(g, [17.4, 17, 19.6, 17, 19.4, 23.4, 17.8, 23.4], hc);

  if (S.C) dot(g, 33.5, 16.5, 1.3, T.css(S.C('s'))); line(g, [27, 21.6, 33, 21.8], ink, 0.9); line(g, [36.6, 21.8, 42, 21.4], ink, 0.9);
  if (S.wa) { line(g, [28, 29, 31, 28.4], '#b8a898', 0.6); line(g, [38, 28.4, 41, 29], '#b8a898', 0.6); }
}, null, function (g, S) {
  if (S.wa) { line(g, [0, 8, 0, -30], ink, 3); line(g, [0, 8, 0, -30], '#c8a060', 1.6); oval(g, 0, -32, 3.4, 3.4, gold); dot(g, 0, -32, 1.2, white); return; }
  face(g, [-3.6, -3, 3.6, -3, 4.2, -11, -4.2, -11], '#a8742c'); face(g, [-3.6, -10, 3.6, -10, 3.6, -11.6, -3.6, -11.6], cream);
  curve(g, 4, -9, 7, -8, 4, -5, ink, 1.6); curve(g, 4, -9, 7, -8, 4, -5, '#a8742c', 0.8); line(g, [-2.4, -9, -2.4, -4], '#7a4a2c', 0.6);
  if (S.pose === 'atk') { dot(g, 0, -16, 1, cream); dot(g, 3, -19, 0.8, cream); }
}, function (g, S) {
  chest(g, '#f4f0e8'); face(g, [27, 38, 30, 38, 30, 47, 27, 47], '#2f4fa8'); face(g, [34, 38, 37, 38, 37, 47, 34, 47], '#2f4fa8');
  if (S.wa) { line(g, [27, 46.4, 30, 46.4], gold, 0.9); line(g, [34, 46.4, 37, 46.4], gold, 0.9); }
});

hero('recoverygirl', ['#e8e4dc', '#f4f0e8', '#c8d2dc', '#e85a6a'], function (g, S) {
  oval(g, 31, 7.4, 8, 5.4, '#ece8e0'); line(g, [25.6, 6.6, 36.4, 6.6], '#c8c4bc', 0.6);
  face(g, [16, 22, 16, 13, 22, 8, 31, 7, 40, 8, 46, 13, 46.4, 20, 41, 14.6, 31, 13.6, 21, 14.6], '#ece8e0'); line(g, [24, 9.6, 30, 12], '#c8c4bc', 0.6);
  g.save(); g.globalAlpha = 0.5; T.part(g, A.el(30.4, 24.4, 3.4, 3.2), '#fff8ea', { sd: 0, hl: 0, ln: 0 }); T.part(g, A.el(39, 24.4, 3.4, 3.2), '#fff8ea', { sd: 0, hl: 0, ln: 0 }); g.restore();
  g.save(); g.lineWidth = 1.1; g.strokeStyle = '#e85a6a'; g.beginPath(); A.el(30.4, 24.4, 3.4, 3.2)(g); g.stroke(); g.beginPath(); A.el(39, 24.4, 3.4, 3.2)(g); g.stroke(); g.restore();
  line(g, [33.8, 24, 35.6, 24], '#e85a6a', 0.9); line(g, [27, 24, 20, 22], '#e85a6a', 0.7);
  dot(g, 30.4, 24.6, 1.2, ink); dot(g, 39, 24.6, 1.2, ink); curve(g, 33, 30.4, 35, 31.4, 37, 30.4, '#c8506a', 0.8);
}, null, function (g, S) {
  line(g, [0, 8, 0, -16], ink, 3.4); line(g, [0, 8, 0, -16], '#e85a6a', 2);
  face(g, [-3.4, -16, 3.4, -16, 3.4, -30, -3.4, -30], '#f4f0e8'); face(g, [-2.4, -18, 2.4, -18, 2.4, -26, -2.4, -26], S.wa ? '#ffb0c8' : '#ffd0e0');
  line(g, [-5, -16, 5, -16], ink, 1.6); line(g, [-4.6, -31, 4.6, -31], '#e85a6a', 2); line(g, [0, -31, 0, -36], '#9aa4b4', 1);
  line(g, [-2.4, -21, 0, -21], '#e85a6a', 0.6); line(g, [-2.4, -24, 0, -24], '#e85a6a', 0.6);
  if (S.wa) { face(g, [0, -38, -2.4, -40.4, -1.2, -42, 0, -41, 1.2, -42, 2.4, -40.4], pink); }
  if (S.pose === 'atk') glow(g, 0, -38, 2.2, '#ff9db8');
}, function (g, S) {
  chest(g, '#f4f0e8'); line(g, [32, 38, 32, 47], '#c8d2dc', 1);
  if (S.wa) { face(g, [25, 40, 39, 40, 40, 47, 24, 47], '#ffb0c8'); line(g, [25, 40, 28, 38], '#ffb0c8', 1.2); line(g, [39, 40, 36, 38], '#ffb0c8', 1.2); }
  else face(g, [30.4, 41, 33.6, 41, 33.6, 44, 30.4, 44], '#e85a6a');
});

hero('shoko', ['#6a4a32', '#f4f0e8', '#c8ccd4', '#2a2a34'], function (g, S) {
  face(g, [14, 34, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 47.6, 33, 44.4, 33, 45, 21, 42, 15, 33, 13, 24, 18, 21, 15.6, 18.6, 34], '#6a4a32');
  line(g, [24, 9, 34, 8], '#8a6a4a', 0.7);
  line(g, [28.6, 27, 32.4, 27], '#7a6a80', 0.9); line(g, [37.2, 27, 41, 27], '#7a6a80', 0.9); dot(g, 42, 28.6, 0.7, ink);
  if (S.wa) { line(g, [28.6, 28, 32.4, 28], '#7a6a8088', 0.7); line(g, [37.2, 28, 41, 28], '#7a6a8088', 0.7); }
}, null, function (g, S) {
  if (S.wa || S.pose === 'atk') { glow(g, 0, -8, 3.2, '#a0e8d8'); line(g, [-3, -14, -5, -17], '#a0e8d8', 0.8); line(g, [3, -14, 5, -17], '#a0e8d8', 0.8); return; }
  face(g, [-5, -2, 5, -2, 5, -16, -5, -16], '#9a7a5a'); face(g, [-4, -3, 4, -3, 4, -14, -4, -14], white);
  line(g, [-2, -16.6, 2, -16.6], '#5a5a66', 1.6); line(g, [-2.6, -11, 2.6, -11], '#b8bcc8', 0.6); line(g, [-2.6, -8, 2.6, -8], '#b8bcc8', 0.6); line(g, [-2.6, -5, 1, -5], '#b8bcc8', 0.6);
}, function (g, S) {
  chest(g, '#f4f0e8'); face(g, [28.6, 38, 35.4, 38, 34, 47, 30, 47], '#2a2a34'); line(g, [28.6, 38, 26, 47], '#c8ccd4', 0.8); line(g, [35.4, 38, 38, 47], '#c8ccd4', 0.8);
  if (S.wa) { line(g, [22, 44, 26, 44], '#a0e8d8', 0.9); line(g, [38, 44, 42, 44], '#a0e8d8', 0.9); }
});

hero('mantis', ['#2a3a2a', '#3f6a4a', '#22322a', '#e8f4a0'], function (g, S) {
  var tip = S.wa ? '#fff4b0' : '#e8f4a0';
  curve(g, 28, 12, 25, 6, 20, 3.4, ink, 1.8); curve(g, 28, 12, 25, 6, 20, 3.4, '#c8e0b0', 0.9);
  curve(g, 36, 12, 39, 6, 44, 3.4, ink, 1.8); curve(g, 36, 12, 39, 6, 44, 3.4, '#c8e0b0', 0.9);
  oval(g, 20, 3.4, 1.8, 1.8, tip); oval(g, 44, 3.4, 1.8, 1.8, tip);
  face(g, [15, 30, 15, 12, 23, 6.6, 31, 6, 39, 6.6, 46.6, 12, 47, 30, 44, 30, 44.6, 18, 38, 13.4, 31, 15, 24, 13.4, 19.4, 18, 18, 30], '#2a3a2a');
  oval(g, 30.4, 24.4, 2.6, 3, '#14141a'); oval(g, 39, 24.4, 2.6, 3, '#14141a'); dot(g, 29.6, 23.2, 0.8, white); dot(g, 38.2, 23.2, 0.8, white);
  if (S.wa) { glow(g, 10, 10, 1.2, '#fff4b0'); glow(g, 53, 7, 1.3, '#fff4b0'); glow(g, 8, 20, 1, '#fff4b0'); }
}, null, function (g, S) {
  glow(g, 0, -6, S.pose === 'atk' || S.wa ? 3.4 : 2.2, '#e8f4a0');
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -12, 0, -16, 6, -12, '#e8f4a0', 0.8); curve(g, -9, -15, 0, -21, 9, -15, '#e8f4a066', 0.8); }
}, function (g, S) {
  chest(g, '#3f6a4a'); face(g, [28, 38, 36, 38, 32, 43], '#22322a'); if (S.wa) { line(g, [28, 38, 32, 43, 36, 38], silver, 0.8); }
  line(g, [22, 45.6, 42, 45.6], '#22322a', 1.2);
});

hero('tamayo', ['#1c1824', '#5a3a6a', '#3a2648', '#c8506a'], function (g, S) {
  oval(g, 30, 6, 7, 4.6, '#1c1824'); face(g, [16, 22, 16, 12, 23, 6.6, 31, 6, 39, 6.6, 46, 12, 46.4, 21, 41, 14, 31, 12.6, 21, 14.6], '#1c1824');
  face(g, [16, 18, 15, 30, 18, 30, 19.6, 18], '#1c1824');
  oval(g, 38.6, 6, 2.4, 2.4, '#c8506a'); dot(g, 38.6, 6, 1, '#f0a0c0');
  if (S.wa) { oval(g, 22.6, 7, 2, 2, '#f0a0c0'); dot(g, 22.6, 7, 0.9, white); line(g, [40.6, 7.6, 44, 11], '#c8506a', 0.6); }
  line(g, [28.4, 25, 32.4, 25], ink, 1.1); line(g, [37, 25, 41, 25], ink, 1.1); dot(g, 30.4, 23.8, 0.9, '#8a3a6a'); dot(g, 39, 23.8, 0.9, '#8a3a6a');
}, null, function (g, S) {
  vial(g, '#e8d8f0', S.wa ? '#f0506a' : '#c8506a', 0.9);
  if (S.pose === 'atk' || S.wa) { dot(g, -3, -19, 1.4, '#f0a0c088'); dot(g, 2, -23, 1.8, '#f0a0c066'); dot(g, -1, -27, 1.2, '#f0a0c055'); }
}, function (g, S) {
  chest(g, '#5a3a6a'); line(g, [26, 38, 32, 45], '#f4e4dc', 1.6); line(g, [38, 38, 32, 45], '#3a2648', 1.6); line(g, [22, 44.6, 42, 44.6], '#c8506a', 1.8);
  if (S.wa) { line(g, [22, 46.4, 42, 46.4], '#f0506a', 0.6); }
});

hero('seolhwa', ['#1e1e28', '#f0f0ea', '#3f8a6a', '#8ad8a0'], function (g, S) {

  face(g, [19, 6, 13, 3.4, 7.6, 10, 6.4, 26, 8, 42, 12.4, 41, 11.4, 27, 13, 14, 19.6, 10], '#1e1e28'); line(g, [10, 14, 9, 34], '#3a3a48', 0.6);
  hair(g, '#1e1e28'); face(g, [22, 13.6, 25, 20, 28, 14, 34, 16, 41, 13.6], '#1e1e28'); oval(g, 18.6, 6.6, 2.4, 2, '#3f8a6a'); line(g, [17, 8, 14.6, 11.6], '#3f8a6a', 0.9);
}, null, function (g, S) {
  vial(g, '#e8f4ec', S.wa ? '#9a5ad8' : '#8ad8a0');
  if (S.pose === 'atk') { dot(g, -4, -19, 1, '#8ad8a0'); dot(g, 3, -21, 0.9, '#8ad8a0'); }
}, function (g, S) {
  chest(g, '#f0f0ea'); face(g, [28, 38, 36, 38, 34, 44, 30, 44], '#3f8a6a'); line(g, [22, 45, 42, 45], '#5a4a3a', 1.8);
  dot(g, 25, 45, 1.1, '#8ad8a0'); dot(g, 28.4, 45, 1.1, S.wa ? '#9a5ad8' : '#8ad8a0'); dot(g, 35.6, 45, 1.1, '#8ad8a0'); dot(g, 39, 45, 1.1, '#f0c050');
});

hero('byunggu', ['#1a1a20', '#4a4e58', '#2c2e36', '#f4f0e8'], function (g, S) {

  face(g, [17, 20, 16, 12, 19, 8.4, 20.6, 4.4, 24, 7.4, 27, 3.4, 30, 6.8, 34, 3, 37, 7, 41, 4.4, 42, 9, 46.4, 8, 45.6, 14, 46, 20, 41.6, 15, 37, 13.6, 33, 16.4, 31, 13.6, 25, 15.4, 21, 14.6], '#1a1a20');
  line(g, [27, 6, 25, 10], '#3a3a48', 0.6); line(g, [37, 6, 39, 10], '#3a3a48', 0.6);
  line(g, [27, 21.2, 33, 21.6], ink, 1.3); line(g, [36.6, 21.6, 42.6, 21.2], ink, 1.3); line(g, [33, 30.6, 37, 30.6], '#8a6a5a', 0.7);
}, function (g, S) {
  if (!S.wa) return;
  curve(g, 22, 22, 10, 30, 6, 46, '#fffbe0', 2.2); curve(g, 22, 22, 14, 34, 12, 48, '#fffbe0aa', 1.6);
}, function (g, S) {
  glow(g, 0, -5, S.pose === 'atk' || S.wa ? 3.8 : 2.6, '#f8f4c0');
  line(g, [-4, -2, 4, -2], '#f4f0e8', 1.6);
}, function (g, S) {
  chest(g, '#4a4e58'); line(g, [32, 38, 32, 47], '#2c2e36', 1.2); face(g, [22, 40, 25, 40, 25, 43, 22, 43], '#f4f0e8');
  if (S.wa) { line(g, [26, 46, 29, 44], '#8a8a90', 0.6); line(g, [37, 41, 40, 43], '#8a8a90', 0.6); }
});

hero('galadriel', ['#f4dc8a', '#f8f8f4', '#c8d0e0', '#b0e0ff'], function (g, S) {
  face(g, [13, 47, 14, 12, 23, 6, 31, 5, 39, 6, 48, 12, 49, 47, 45, 47, 45, 20, 41, 14, 31, 13, 22, 14.6, 18, 47], '#f4dc8a');
  line(g, [16, 24, 15, 44], '#d8b860', 0.7); line(g, [46.6, 24, 47.4, 44], '#d8b860', 0.7);
  line(g, [18, 13.6, 31, 11.4, 44, 13.6], '#d8dce8', 1.2); dot(g, 31, 11.4, 1.2, S.wa ? '#b0e0ff' : white);
}, function (g, S) { if (S.wa) cape(g, '#d8ecf8'); }, function (g, S) {
  oval(g, 0, -8, 3.2, 4.2, '#e8f4ff'); line(g, [-1.2, -12.4, 1.2, -12.4], '#c8d0e0', 1.6);
  glow(g, 0, -8, S.pose === 'atk' || S.wa ? 3.2 : 2, '#b0e0ff');
  if (S.wa) dot(g, -3.4, -3, 1, white);
}, function (g, S) {
  chest(g, '#f8f8f4'); line(g, [27, 38, 32, 41.4, 37, 38], '#c8d0e0', 0.9); line(g, [22, 46, 42, 46], S.wa ? '#b0e0ff' : '#e8e0c0', 0.9);
});

hero('dende', ['#3f8a3a', '#f4f0e8', '#c8c8d8', '#3f6fd0'], function (g, S) {
  oval(g, 31.4, 20.6, 14.4, 13.6, '#6ac45a');
  line(g, [27, 8, 25.4, 3.4], ink, 1.8); line(g, [27, 8, 25.4, 3.4], '#6ac45a', 1); dot(g, 25.4, 3.2, 1.3, '#6ac45a');
  line(g, [35, 8, 36.6, 3.4], ink, 1.8); line(g, [35, 8, 36.6, 3.4], '#6ac45a', 1); dot(g, 36.6, 3.2, 1.3, '#6ac45a');
  face(g, [17.6, 19, 12, 14, 18.6, 25], '#6ac45a'); face(g, [45, 19, 50.6, 14.6, 45.4, 25], '#6ac45a');
  line(g, [26, 13, 30, 12.4], '#3f8a3a', 0.6); line(g, [33, 12.4, 37, 13], '#3f8a3a', 0.6);
  eye2(g, ink, 1.6); curve(g, 32, 29.6, 34.6, 31, 37, 29.6, '#2a5a2a', 0.8);
}, null, function (g, S) {
  if (S.wa) { line(g, [0, 8, 0, -30], ink, 3); line(g, [0, 8, 0, -30], '#8a6a3c', 1.6); curve(g, 0, -30, 5, -33, 2, -37, '#8a6a3c', 1.4); return; }
  glow(g, 0, -6, S.pose === 'atk' ? 3.4 : 2.2, '#f8f0a0');
}, function (g, S) {
  chest(g, '#f4f0e8'); line(g, [22, 44.6, 42, 44.6], '#3f6fd0', 2.2);
  if (S.wa) { face(g, [22, 38, 28, 38, 28, 43.4, 22, 43.4], '#c8322c'); face(g, [36, 38, 42, 38, 42, 43.4, 36, 43.4], '#c8322c'); }
});

hero('josuke', ['#22222c', '#2a3a6a', '#1a2244', '#e88ab8'], function (g, S) {
  face(g, [16, 22, 16, 13, 20, 8, 28, 5.4, 38, 3.8, 50, 2.6, 53, 5, 50, 9, 46, 11, 46.6, 20, 41, 14.6, 31, 13.4, 21, 15], '#22222c');
  line(g, [30, 5.4, 49, 3.8], '#4a4a58', 0.8); line(g, [28, 9, 46, 7.6], '#4a4a58', 0.6);
  line(g, [27, 21.6, 33, 22.4], ink, 1.1); line(g, [36.6, 22.4, 42.6, 21.6], ink, 1.1);
}, function (g, S) {
  g.save(); g.globalAlpha = S.wa ? 0.85 : 0.5;
  T.part(g, A.el(16, 24, 5, 5), '#e88ab8', { sd: 0, hl: 0.3, ln: 0.4 }); face(g, [11, 31, 21, 31, 22, 46, 10, 46], '#e88ab8'); g.restore();
  dot(g, 14.4, 23.6, 0.9, '#c8f0ff'); dot(g, 17.6, 23.6, 0.9, '#c8f0ff'); line(g, [16, 18.4, 16, 20.6], '#c8f0ff', 0.8);
}, function (g, S) {
  oval(g, 0, -7, 4.8, 4.8, '#e88ab8'); line(g, [-2.6, -10, -2.6, -6], ink, 0.6); line(g, [0, -10.6, 0, -6], ink, 0.6); line(g, [2.6, -10, 2.6, -6], ink, 0.6);
  if (S.pose === 'atk' || S.wa) { g.save(); g.globalAlpha = 0.6; oval(g, -6, -14, 3, 3, '#e88ab8'); oval(g, 5, -17, 2.6, 2.6, '#e88ab8'); g.restore(); face(g, [0, -21, -1.6, -23, 0, -25, 1.6, -23], '#c8f0ff'); }
}, function (g, S) {
  chest(g, '#2a3a6a'); face(g, [24, 38, 29, 38, 27, 42], '#1a2244'); face(g, [35, 38, 40, 38, 37, 42], '#1a2244'); line(g, [32, 38, 32, 47], '#1a2244', 1);
  dot(g, 32, 41, 0.8, gold); dot(g, 32, 44.4, 0.8, gold);
  if (S.wa) { line(g, [24, 38, 29, 38], gold, 0.8); line(g, [35, 38, 40, 38], gold, 0.8); face(g, [30, 39.4, 31, 38.4, 32, 39.4, 31, 40.4], '#e88ab8'); }
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1_IDS || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', grey = '#9a9aa4';
var orange = '#e8862a', yellow = '#f5cf3f', black = '#22222c', skin = '#f2d6b0', brown = '#7a4a2c';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function wand(g, c, tip) { line(g, [0, 4, 3, -16], ink, 2.2); line(g, [0, 4, 3, -16], c, 1.1); dot(g, 3.1, -16.6, 0.9, tip || cream); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }

function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function hero(id, look, hat, back, hand, front) {
  var key = 'par' + id;
  DS.h1Look.apply(null, [id].concat(look));
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}

hero('wanda', ['#8a3a2a', '#7a1a2a', '#3a1a22', '#c8323c'], function (g, S) {
  face(g, [14, 35, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 35, 44.6, 35, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.4, 35], '#8a3a2a');
  face(g, [15, 35, 18, 37, 19.4, 33], '#8a3a2a'); face(g, [48, 35, 45, 37, 44.6, 33], '#8a3a2a');
  if (S.wa) face(g, [18.6, 15, 21, 3, 26, 11, 31, -1.6, 36, 11, 41, 3, 43.4, 15, 31, 20.4], '#b8222c');
  else face(g, [19.4, 13.4, 31, 18.6, 42.6, 13.4, 42.6, 15.8, 31, 21.4, 19.4, 15.8], '#c8323c');
  if (S.wa) { line(g, [26, 11, 31, 18], '#ff6a7a', 0.6); line(g, [36, 11, 31, 18], '#ff6a7a', 0.6); }
}, function (g, S) { if (S.wa) face(g, [23, 21, 8, 26, 3, 50, 12, 46, 22, 50], '#a8222c'); }, function (g, S) {
  var big = S.pose === 'atk' || S.wa, c = '#ff4a6a';
  dot(g, 0, -4, 2.4, '#f2d6c4');
  curve(g, -6, -2, -9, -12, -2, -14, c, big ? 1.4 : 1); curve(g, 5, -3, 9, -11, 2, -16, '#ff8a9a', big ? 1.2 : 0.9);
  curve(g, -2, -14, 2, -19, 6, -15, c, 0.9);
  if (big) { curve(g, -10, -8, -14, -18, -6, -22, c, 1); dot(g, 6, -20, 1.2, '#ffd0d8'); dot(g, -12, -4, 1, '#ffd0d8'); dot(g, 2, -24, 0.9, c); }
}, function (g) {
  chest(g, '#7a1a2a'); face(g, [28, 38, 32, 44, 36, 38], '#3a1a22'); line(g, [22, 46, 42, 46], '#3a1a22', 1.2);
});

hero('jeangrey', ['#d8402a', '#2f8a4a', '#1f5a32', '#e8c64a'], function (g, S) {
  face(g, [13, 46, 14, 13, 22, 6, 31, 4.6, 40, 6, 48, 13, 49, 46, 45, 46, 45, 20, 41, 14, 31, 12.6, 22, 14.6, 19, 46], '#d8402a');
  face(g, [22, 14.4, 28, 18.6, 31, 13], '#d8402a');
  if (S.wa) { flame(g, 15, 47, 0.45, orange, yellow); flame(g, 47, 47, 0.45, orange, yellow); }
}, function (g, S) {
  if (!S.wa) return;
  face(g, [24, 30, 10, 18, 2, 22, 6, 30, 1, 34, 8, 40, 22, 42], '#ff8a2a'); face(g, [24, 32, 12, 24, 8, 30, 14, 36, 22, 40], yellow);
  face(g, [40, 30, 54, 18, 62, 22, 58, 30, 63, 34, 56, 40, 42, 42], '#ff8a2a'); face(g, [40, 32, 52, 24, 56, 30, 50, 36, 42, 40], yellow);
}, function (g, S) {
  var big = S.pose === 'atk' || S.wa, c = S.wa ? '#ff9a3a' : '#ff8ad0';
  dot(g, 0, -3, 2.4, '#f4dcc8');
  dot(g, 0, -14, big ? 5.4 : 4.2, c + '55'); dot(g, 0, -14, big ? 3.6 : 2.8, c); dot(g, -1, -15, 1.1, white);
  face(g, [5, -20, 9, -21, 10, -18, 6, -17], grey);
  if (big) { curve(g, -6, -8, -8, -14, -6, -20, c, 0.8); curve(g, 6, -8, 8, -13, 6, -19, c, 0.8); }
}, function (g, S) {
  var a = S.wa ? '#c8322c' : '#2f8a4a', b = S.wa ? gold : '#e8c64a';
  chest(g, a); line(g, [22.6, 38.6, 22.6, 46.4], b, 1.2); line(g, [41.4, 38.6, 41.4, 46.4], b, 1.2); line(g, [22, 45.6, 42, 45.6], b, 1.4);
});

hero('endeavor', ['#c8321a', '#22263a', '#14182a', '#e8862a'], function (g, S) {
  var c1 = S.wa ? '#fff0d0' : orange, c2 = S.wa ? '#ffb03a' : yellow;
  face(g, [15, 21, 13, 9, 19, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 43, 11, 49, 9, 47, 21, 41, 15, 31, 14, 21, 15], '#c8321a');
  line(g, [27, 21, 33, 22.6], ink, 1.3); line(g, [36.4, 22.6, 42.4, 21], ink, 1.3);
  face(g, [23, 27, 24, 35, 27, 32, 29, 39, 32, 33.6, 35, 40, 38, 33.6, 41, 39, 43, 32, 45, 35, 46, 27, 42, 30, 35, 31.4, 27, 30], c1);
  face(g, [26, 29, 28, 33, 31, 31.4, 35, 35, 38, 31.4, 41, 33, 43, 29, 35, 31], c2);
  if (S.wa) { line(g, [41.6, 22, 44.6, 27.4], '#a83a2a', 0.9); line(g, [42.4, 23.6, 43.8, 23], '#a83a2a', 0.5); }
}, null, function (g, S) {
  var big = S.pose === 'atk' || S.wa;
  fist(g, '#e8b894', 1);
  flame(g, 0, -10, big ? 0.9 : 0.6, S.wa ? '#fff0d0' : orange, S.wa ? '#ffb03a' : yellow);
}, function (g, S) {
  var c1 = S.wa ? '#fff0d0' : orange, c2 = S.wa ? '#ffb03a' : yellow;
  chest(g, '#22263a'); line(g, [22, 42, 42, 42], '#3a3f5a', 1); line(g, [32, 38, 32, 47], '#14182a', 0.9);
  flame(g, 22.6, 40, 0.55, c1, c2); flame(g, 41.4, 40, 0.55, c1, c2);
});

hero('zatanna', ['#1a1a24', '#22222c', '#14141c', '#f4f0e8'], function (g, S) {
  face(g, [14, 41, 15, 14, 23, 9, 31, 8.6, 39, 9, 47, 14, 48, 41, 44.4, 41, 45, 20, 41, 15, 31, 14, 22, 15.6, 19.6, 41], '#1a1a24');
  face(g, [13.6, 12.6, 48.4, 12.6, 48.4, 15.4, 13.6, 15.4], black);
  face(g, [20, 12.8, 20.6, -0.6, 41.4, -0.6, 42, 12.8], black);
  face(g, [20.2, 8.8, 41.8, 8.8, 41.9, 11.4, 20.1, 11.4], S.wa ? '#9a5ae8' : '#c8322c');
  if (S.wa) { oval(g, 50, 33, 3.6, 2.6, white); dot(g, 52.6, 31, 1.8, white); dot(g, 53.4, 30.6, 0.5, ink); face(g, [54, 31, 56, 31.6, 54, 32], orange); face(g, [46, 32, 49, 30, 49, 35], '#e8e8f0'); }
}, null, function (g, S) {
  dot(g, 0, -3, 2.6, white);
  line(g, [0, 4, 3, -16], ink, 2.4); line(g, [0, 4, 3, -16], black, 1.2); line(g, [2.5, -13.6, 3, -16], white, 1.2); line(g, [-0.2, 2, 0.1, 4], white, 1.2);
  if (S.pose === 'atk' || S.wa) { var c = '#c8a0ff'; dot(g, 7, -20, 1.2, c); dot(g, 1, -22, 0.9, cream); dot(g, 9, -15, 0.8, c); line(g, [4, -18, 8, -24], c, 0.7); }
}, function (g) {
  chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 45], '#f4f0e8'); face(g, [29.4, 38.4, 32, 39.6, 34.6, 38.4, 34.6, 40.6, 32, 39.8, 29.4, 40.6], '#c8322c');
  dot(g, 32, 43.4, 0.6, ink);
});

hero('saruman', ['#eef0f4', '#e8e6de', '#b8b4aa', '#8a6ad8'], function (g, S) {
  face(g, [14, 35, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 35, 44.6, 35, 45, 20, 40, 15, 31, 13, 22, 15, 19.4, 35], '#eef0f4');
  face(g, [25, 28.6, 44, 28.6, 43, 38, 39, 44, 35, 52, 31, 44, 27, 38], '#f4f4f8');
  line(g, [35, 32, 35, 48], silver, 0.6); line(g, [30.6, 32, 32, 42], silver, 0.5); line(g, [39.4, 32, 38, 42], silver, 0.5);
  line(g, [27, 20.6, 33, 22.4], '#d8d8e0', 1.4); line(g, [36.4, 22.4, 42.4, 20.6], '#d8d8e0', 1.4);
}, null, function (g, S) {
  line(g, [0, 9, 0, -38], ink, 3.2); line(g, [0, 9, 0, -38], '#3a3a44', 1.7);
  line(g, [0, -37, -4.6, -45], ink, 2.4); line(g, [0, -37, -4.6, -45], '#3a3a44', 1.2);
  line(g, [0, -37, 4.6, -45], ink, 2.4); line(g, [0, -37, 4.6, -45], '#3a3a44', 1.2);
  line(g, [0, -38, 0, -46], ink, 2.2); line(g, [0, -38, 0, -46], '#3a3a44', 1.1);
  if (S.wa) { dot(g, 0, -42, 2.8, '#14141c'); dot(g, -0.8, -43, 0.8, '#8a6ad8'); }
  if (S.pose === 'atk') { curve(g, -6, -48, 0, -52, 6, -48, '#b89aff', 0.8); curve(g, -8, -51, 0, -56, 8, -51, '#b89aff66', 0.7); }
}, function (g, S) {
  chest(g, '#e8e6de'); line(g, [22, 44.6, 42, 44.6], '#9a968a', 1.2);
  if (S.wa) { line(g, [22.6, 39, 22.6, 46.6], '#ff7a7a', 0.8); line(g, [24, 39, 24, 46.6], '#7ad0ff', 0.8); line(g, [41.4, 39, 41.4, 46.6], '#9aff9a', 0.8); line(g, [40, 39, 40, 46.6], '#ffd84a', 0.8); }
});

hero('mcgonagall', ['#3e3a40', '#1f5a3a', '#163a28', '#c8a85a'], function (g, S) {
  face(g, [17, 21, 17.6, 13, 24, 9, 31, 8, 38, 9, 44.4, 13, 45, 21, 42, 16, 31, 14, 20, 16], '#3e3a40'); oval(g, 46.6, 20, 3.2, 3, '#3e3a40');
  face(g, [12, 14.6, 50, 14.6, 50, 17.2, 12, 17.2], '#1f4a32');
  face(g, [19, 15, 24, 4, 30, -2, 37, -6, 34, 0, 38, 6, 43, 15], '#1f5a3a'); line(g, [19.6, 13.6, 42.4, 13.6], '#c8a85a', 1.2);
  line(g, [27, 22.6, 33.4, 22.6, 33.4, 26.4, 27, 26.4, 27, 22.6], ink, 0.8); line(g, [36, 22.6, 42.4, 22.6, 42.4, 26.4, 36, 26.4, 36, 22.6], ink, 0.8); line(g, [33.4, 24, 36, 24], ink, 0.7); dot(g, 28.4, 23.4, 0.5, white); dot(g, 37.4, 23.4, 0.5, white);
  line(g, [29, 31.4, 35, 31.2], '#8a5a4a', 0.8);
}, function (g, S) {
  face(g, [23, 21, 11, 25, 7, 47, 22, 47], S.wa ? '#a8282c' : '#163a28');
  if (S.wa) { oval(g, 51, 54, 4.4, 3.4, '#b8905a'); oval(g, 51, 48.6, 3, 2.7, '#b8905a'); face(g, [48.4, 47, 49, 44, 50.4, 46.4], '#b8905a'); face(g, [53.6, 47, 53, 44, 51.6, 46.4], '#b8905a');
    line(g, [48, 53, 54, 53], '#6a4a2a', 0.7); line(g, [48.4, 55.4, 53.6, 55.4], '#6a4a2a', 0.7); dot(g, 50, 48.6, 0.5, ink); dot(g, 52, 48.6, 0.5, ink); curve(g, 55, 55, 58, 52, 56.6, 48, '#b8905a', 1.2); }
}, function (g, S) {
  wand(g, '#4a3020');
  if (S.pose === 'atk' || S.wa) { dot(g, 3.2, -18, 2.6, '#c8b88a66'); face(g, [6, -22, 9, -22, 9, -26, 7.5, -28, 6, -26], '#9a968a'); }
}, function (g) {
  chest(g, '#1f5a3a'); face(g, [29, 38, 35, 38, 32, 41.6], '#163a28'); dot(g, 32, 39, 1, '#c8a85a');
});

hero('denken', ['#dcdcdc', '#2a3046', '#1a1e2e', '#8a6a3a'], function (g, S) {
  face(g, [16, 20, 17, 12, 23, 8, 31, 7.4, 39, 8, 45, 12, 46, 20, 42, 15.6, 37, 14.6, 31, 15.4, 24, 14.6, 20, 16], '#dcdcdc');
  face(g, [16, 20, 15.4, 27, 18, 26, 18.6, 18], '#dcdcdc'); face(g, [46, 20, 46.6, 27, 44, 26, 43.4, 18], '#dcdcdc');
  face(g, [29, 29.2, 32, 28, 34.6, 29.2, 37.4, 28, 40.4, 29.2, 39, 31, 34.6, 30.4, 30.4, 31], '#e8e8ec');
  line(g, [27, 21.4, 32.6, 21.8], '#b8b8c0', 1.1); line(g, [36.6, 21.8, 42.2, 21.4], '#b8b8c0', 1.1);
  line(g, [26.6, 26.6, 28.4, 27.4], '#c8a890', 0.5); line(g, [42.4, 26.6, 40.8, 27.4], '#c8a890', 0.5);
}, null, function (g, S) {
  if (S.wa) { fist(g, '#e4ccb4', 1.05); if (S.pose === 'atk') { line(g, [-6, -14, -9, -18], cream, 0.9); line(g, [0, -15, 0, -19], cream, 0.9); line(g, [6, -14, 9, -18], cream, 0.9); } return; }
  line(g, [0, 6, 1, -15], ink, 2.6); line(g, [0, 6, 1, -15], '#8a6a3a', 1.3); dot(g, 1.1, -16.4, 2.4, '#6a4a2a'); dot(g, 0.6, -17, 0.8, '#c8a878');
  if (S.pose === 'atk') { curve(g, -5, -20, 1, -26, 7, -20, '#9ad0e8', 0.9); curve(g, -3, -24, 1, -29, 5, -24, '#9ad0e8', 0.8); }
}, function (g, S) {
  chest(g, '#2a3046'); line(g, [32, 38, 32, 47], '#1a1e2e', 0.9);
  for (var i = 0; i < 4; i++) dot(g, 33.6, 39.4 + i * 2.2, 0.6, '#c8a85a');
  face(g, [27, 37, 37, 37, 36, 39, 28, 39], '#1a1e2e');
  if (S.wa) { line(g, [22, 41, 25, 41], '#e4ccb4', 2); line(g, [39, 41, 42, 41], '#e4ccb4', 2); }
});

hero('mera', ['#c8322c', '#1f8a96', '#145a66', '#e8c64a'], function (g, S) {
  face(g, [13, 44, 14, 13, 22, 6, 31, 5, 40, 6, 48, 13, 49, 44, 45, 44, 45, 20, 41, 14, 31, 13, 22, 14.6, 19, 44], '#c8322c');
  curve(g, 15, 30, 17, 36, 15, 42, '#a8222c', 0.8); curve(g, 47, 30, 45, 36, 47, 42, '#a8222c', 0.8);
  if (S.wa) face(g, [21, 12.6, 22, 2, 26, 8, 31, -1, 36, 8, 40, 2, 41, 12.6], gold);
  else face(g, [24, 12.4, 25, 7, 28, 10, 31, 5.6, 34, 10, 37, 7, 38, 12.4], gold);
  dot(g, 31, S.wa ? 6 : 9.6, 1, '#4ac8e8');
}, function (g, S) { if (S.wa) { face(g, [23, 21, 9, 26, 4, 52, 13, 48, 22, 52], '#4ac8e8aa'); curve(g, 10, 30, 7, 40, 9, 50, '#d8f6ff', 0.8); } }, function (g, S) {
  if (S.wa) {
    line(g, [0, 9, 0, -22], '#2a8ab8', 2.4); line(g, [0, 9, 0, -22], '#8ae0ff', 1.2);
    line(g, [-4, -18, -4, -26], '#8ae0ff', 1.3); line(g, [4, -18, 4, -26], '#8ae0ff', 1.3); line(g, [0, -22, 0, -29], '#d8f6ff', 1.3); line(g, [-4, -18, 4, -18], '#8ae0ff', 1.3);
    return;
  }
  dot(g, 0, -3, 2.4, '#f2dcc8');
  face(g, [-4, -10, 0, -16, 4, -10, 2, -7, -2, -7], '#4ac8e8'); line(g, [-1.6, -12, 0, -14.4], white, 0.8);
  if (S.pose === 'atk') { dot(g, -6, -16, 1, '#8ae0ff'); dot(g, 6, -18, 1.2, '#8ae0ff'); dot(g, 1, -21, 0.9, white); }
}, function (g) {
  chest(g, '#1f8a96');
  for (var r = 0; r < 3; r++) for (var i = 0; i < 5; i++) curve(g, 23.4 + i * 4 + (r % 2) * 2, 40 + r * 2.4, 25 + i * 4 + (r % 2) * 2, 41.6 + r * 2.4, 26.6 + i * 4 + (r % 2) * 2, 40 + r * 2.4, '#145a66', 0.7);
  line(g, [22, 46.4, 42, 46.4], gold, 1);
});

hero('yamamoto', ['#eef0f4', '#1a1a22', '#0e0e14', '#f4f0e8'], function (g, S) {
  oval(g, 31, 15.6, 13.8, 8.6, '#efd0ac');
  dot(g, 30.4, 24.4, 2.1, '#efd0ac'); dot(g, 39, 24.4, 2.1, '#efd0ac');
  line(g, [25, 10, 28.6, 14.4], '#c09070', 0.8); line(g, [36.6, 9, 34, 13.6], '#c09070', 0.8);
  face(g, [25, 20.6, 33, 21.6, 30, 24.6, 24, 25.6, 22, 28], '#f4f4f8'); face(g, [36.6, 21.6, 44.6, 20.6, 47.6, 28, 45.6, 25.6, 39.6, 24.6], '#f4f4f8');
  line(g, [28.4, 24.6, 32, 25.2], ink, 0.9); line(g, [37.4, 25.2, 41, 24.6], ink, 0.9);
  face(g, [25, 28, 45, 28, 44, 38, 39, 44, 37, 53, 35, 57, 33, 53, 31, 44, 26, 38], '#f4f4f8');
  line(g, [31.4, 45.6, 38.6, 45.6], '#8a6a3a', 1.6); line(g, [35, 32, 35, 44], silver, 0.6); line(g, [30, 32, 31, 42], silver, 0.5); line(g, [40, 32, 39, 42], silver, 0.5);
}, function (g, S) {
  if (!S.wa) return;
  flame(g, 12, 46, 0.7, '#ff6a1a', '#ffb03a'); flame(g, 52, 46, 0.7, '#ff6a1a', '#ffb03a'); flame(g, 8, 34, 0.5, '#ff6a1a', '#ffb03a'); flame(g, 56, 34, 0.5, '#ff6a1a', '#ffb03a');
}, function (g, S) {
  if (S.wa) {
    line(g, [0, 5, 0, -24], ink, 3); line(g, [0, 5, 0, -24], '#3a2a2a', 1.6); line(g, [-0.4, -2, -0.4, -22], '#ff6a1a', 0.5);
    line(g, [-3, 4, 3, 4], ink, 2.4); line(g, [-3, 4, 3, 4], '#8a6a3a', 1.2);
    return;
  }
  line(g, [0, 9, 0, -20], ink, 3); line(g, [0, 9, 0, -20], '#8a6a3a', 1.6);
  curve(g, 0, -20, -1, -25, -5, -24, ink, 3); curve(g, 0, -20, -1, -25, -5, -24, '#8a6a3a', 1.6);
  dot(g, 0, -8, 1, '#6a4a2a'); dot(g, 0, 0, 1, '#6a4a2a');
  if (S.pose === 'atk') flame(g, 1, -27, 0.5, '#ff6a1a', '#ffb03a');
}, function (g, S) {
  chest(g, '#1a1a22');
  if (!S.wa) { face(g, [22, 38, 27, 38, 27, 47, 22, 47], '#f4f0e8'); face(g, [42, 38, 37, 38, 37, 47, 42, 47], '#f4f0e8'); }
});

hero('jiraiya', ['#eef0f4', '#3a6a3a', '#244a24', '#c8322c'], function (g, S) {
  face(g, [15, 21, 9, 30, 13, 34, 8, 42, 15, 44, 17, 30, 18, 14, 31, 12, 44, 14, 46, 21, 50, 12, 46, 6, 39, 4, 31, 4, 23, 5, 17, 9], '#eef0f4');
  face(g, [18, 16.4, 44, 16.4, 44.6, 19.6, 17.4, 19.6], silver); line(g, [18, 18, 44.6, 18], '#8a94a8', 0.6);
  face(g, [24, 16.6, 25, 10, 28, 16.4], '#a8b0c4'); face(g, [34, 16.4, 37, 10, 38, 16.6], '#a8b0c4');
  line(g, [31, 28, 30, 32, 31.4, 33], '#c8322c', 0.9); line(g, [40, 28, 41, 32, 39.6, 33], '#c8322c', 0.9);
  if (S.wa) { line(g, [27.4, 21.8, 33.4, 22.2], '#e8862a', 1.3); line(g, [27.4, 27, 33, 27.2], '#e8862a', 1.1); line(g, [36.2, 22.2, 42.2, 21.8], '#e8862a', 1.3); line(g, [36.6, 27.2, 42.2, 27], '#e8862a', 1.1); dot(g, 34.6, 28.4, 1.5, '#e8b090'); }
}, function (g) {
  oval(g, 12, 36, 4.4, 8.4, '#e8e0c8', 0.15); oval(g, 12, 36, 2.6, 8.4, '#c8322c', 0.15); line(g, [9, 29, 15, 43], '#8a6a3a', 0.8);
}, function (g, S) {
  dot(g, 0, -3, 2.4, '#e8ccb0');
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -12, S.wa ? 5.6 : 4.4, '#7ac8ff66'); dot(g, 0, -12, S.wa ? 4 : 3, '#5aa8ff'); curve(g, -2.4, -13, 0, -10, 2.4, -13, white, 0.8); curve(g, -1.6, -11, 0, -14, 1.6, -11, white, 0.6); }
  else { line(g, [-2, -5, -2, -10], ink, 1.6); line(g, [2, -5, 2, -11], ink, 1.6); line(g, [-2, -5, -2, -10], '#e8ccb0', 0.8); line(g, [2, -5, 2, -11], '#e8ccb0', 0.8); }
}, function (g, S) {
  chest(g, '#3a6a3a'); face(g, [22, 38, 28, 38, 28, 47, 22, 47], '#c8322c'); face(g, [42, 38, 36, 38, 36, 47, 42, 47], '#c8322c');
  line(g, [22, 46, 42, 46], '#8a6a3a', 1.2);
  if (S.wa) {
    oval(g, 19, 36, 3.6, 2.6, '#7ac85a'); dot(g, 17.6, 34.6, 0.9, '#f4f0e8'); dot(g, 17.6, 34.6, 0.4, ink); dot(g, 20.4, 34.6, 0.9, '#f4f0e8'); dot(g, 20.4, 34.6, 0.4, ink);
    oval(g, 45, 36, 3.6, 2.6, '#7a6ac8'); dot(g, 43.6, 34.6, 0.9, '#f4f0e8'); dot(g, 43.6, 34.6, 0.4, ink); dot(g, 46.4, 34.6, 0.9, '#f4f0e8'); dot(g, 46.4, 34.6, 0.4, ink);
  }
});
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.H1 || !DS.h1Look) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', white = '#fff8ea', red = '#d8342c', black = '#22222c', night = '#1c1a24';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }

function skin(g, c) { oval(g, 31.6, 22.6, 12.4, 12, c); }
function eyes(g, c, r, y) { dot(g, 30.4, y || 24.4, r || 1.5, c); dot(g, 39, y || 24.4, r || 1.5, c); }
function hero(id, cols, hat, back, hand, front) {
  var key = 'par' + id;
  if (!DS.WI[id]) return;
  DS.h1Look(id, cols[0], cols[1], cols[2], cols[3]);
  A.HAT[key] = hat; A.BACK[key] = back || function () {}; A.FRONT[key] = front || function () {};
  A.REPL[key] = 1;
  A.PROP[key] = function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? 0.32 : S.pose === 'hit' ? -0.18 : 0.05);
    if (S.ride) g.translate(4, -12);
    hand(g, S); g.restore();
  };
}

function fringe(x0, y0, x1, y1, n, d) {
  var p = [], i, t, nx = -(y1 - y0), ny = x1 - x0, L = Math.sqrt(nx * nx + ny * ny) || 1;
  for (i = 0; i <= n * 2; i++) { t = i / (n * 2); p.push(x0 + (x1 - x0) * t + (i % 2 ? nx / L * d : 0), y0 + (y1 - y0) * t + (i % 2 ? ny / L * d : 0)); }
  return p;
}



hero('orochimaru', ['#1c1a24', '#d8d2c4', '#a8a294', '#7a4fa8'], function (g, S) {
  skin(g, '#ece6e0');
  face(g, [13, 48, 14, 12, 22, 5.4, 31, 4.4, 40, 5.4, 48, 12, 49, 48, 45, 48, 45.6, 20, 42, 15, 34, 13.6, 27, 13.6, 21, 15, 18.4, 20, 18, 48], night);
  line(g, [27.4, 22.6, 26.8, 27], '#6a3f8a', 1.2); line(g, [42, 22.6, 42.6, 27], '#6a3f8a', 1.2);
  dot(g, 30.4, 24.4, 1.8, '#e8c64a'); dot(g, 39, 24.4, 1.8, '#e8c64a'); line(g, [30.4, 23, 30.4, 25.8], ink, 0.7); line(g, [39, 23, 39, 25.8], ink, 0.7);
  curve(g, 31, 31, 35, 32.4, 39.6, 30.6, '#8a5a7a', 0.9);
}, function (g, S) {
  if (!S.wa) return;
  for (var i = 0; i < 8; i++) {
    var a = -2.95 + i * 0.4, x = 31 + Math.cos(a) * 29, y = 36 + Math.sin(a) * 26;
    curve(g, 31, 40, (31 + x) / 2 + (i % 2 ? 4 : -4), (40 + y) / 2, x, y, '#4a3a5a', 3.4); curve(g, 31, 40, (31 + x) / 2 + (i % 2 ? 4 : -4), (40 + y) / 2, x, y, '#9a8aaa', 1.6);
    oval(g, x, y, 3, 2.2, '#b8a8c8'); dot(g, x + 0.8, y - 0.6, 0.6, '#e8c64a');
  }
}, function (g, S) {
  curve(g, -2, 6, -7, -2, -1, -8, '#5a5a66', 3.2); curve(g, -2, 6, -7, -2, -1, -8, '#a8a0b8', 1.6);
  curve(g, -1, -8, 5, -13, 1, -17, '#5a5a66', 3); curve(g, -1, -8, 5, -13, 1, -17, '#a8a0b8', 1.4);
  oval(g, 1, -18, 2.6, 2, '#a8a0b8'); dot(g, 1.8, -18.6, 0.6, '#e8c64a');
  if (S.pose === 'atk' || S.wa) { line(g, [3, -19, 6, -20], '#c8322c', 0.7); line(g, [6, -20, 7, -19], '#c8322c', 0.6); }
}, function (g) {
  chest(g, '#d8d2c4'); face(g, [27, 38, 32, 43, 37, 38], '#8a8478');
  face(g, [21, 44, 43, 44, 43, 47, 21, 47], '#7a4fa8'); face(g, [17, 42, 22, 44.6, 17, 47.6], '#7a4fa8'); face(g, [47, 42, 42, 44.6, 47, 47.6], '#7a4fa8');
});



hero('doflamingo', ['#f2d25c', '#f4f0e8', '#c8c0b0', '#e8862a'], function (g, S) {
  face(g, [16, 19, 16, 11, 21, 6, 27, 7, 31, 4.6, 35, 7, 41, 6, 46, 11, 46, 19, 42, 14, 31, 13, 21, 14], '#f2d25c');
  face(g, [22, 21.4, 45, 21.4, 45, 25.6, 36, 26, 34.6, 24, 32, 26, 22, 25.6], '#e8862a'); line(g, [23, 22.4, 44, 22.4], '#ffd08a', 0.7);
  curve(g, 26, 29.6, 34, 35.6, 43, 29, ink, 1.6); curve(g, 27.6, 30.2, 34, 33.6, 41.4, 29.8, white, 1);
}, function (g, S) {
  var c = '#f07ab0';
  face(g, [2, 50].concat(fringe(2, 50, 4, 30, 4, -2.4), [10, 26, 20, 24, 20, 50]), '#c84a8a');
  face(g, [62, 50].concat(fringe(62, 50, 60, 30, 4, 2.4), [54, 26, 44, 24, 44, 50]), '#c84a8a');
  if (S.wa) { line(g, [2, 50, 4, 30], white, 0.9); line(g, [62, 50, 60, 30], white, 0.9); }
  void c;
}, function (g, S) {
  var L = S.wa ? 30 : 22, i;
  for (i = -2; i <= 2; i++) line(g, [i * 1.6, -6, i * 3.2, -6 - L + Math.abs(i) * 3], S.wa ? '#fffbe8' : '#f4f0e8', 0.7);
  oval(g, 0, -4, 3.4, 3, '#f2d6b0');
  if (S.pose === 'atk' || S.wa) for (i = -2; i <= 2; i++) dot(g, i * 3.2, -6 - L + Math.abs(i) * 3, 0.9, cream);
}, function (g, S) {
  chest(g, '#f4f0e8'); face(g, [27, 38, 32, 45, 37, 38], '#f2d6b0');
  face(g, fringe(12, 36, 26, 36, 3, -2.6).concat([26, 47, 14, 47]), '#f07ab0');
  face(g, fringe(38, 36, 52, 36, 3, -2.6).concat([50, 47, 38, 47]), '#f07ab0');
  face(g, [22, 46, 42, 46, 42, 48, 22, 48], '#5a8ac8');
  if (S.wa) { line(g, [12, 36, 26, 36], white, 0.8); line(g, [38, 36, 52, 36], white, 0.8); }
});



hero('chrollo', ['#1c1a24', '#22222c', '#14141f', '#e8e6de'], function (g, S) {
  if (S.wa) {
    face(g, [15, 26, 15, 12, 22, 6, 31, 5, 40, 6, 47, 12, 47, 26, 44, 20, 40, 21, 37, 16, 33, 21, 29, 16, 25, 21, 20, 20], night);
    face(g, [17, 15.4, 46, 15.4, 46, 18.6, 17, 18.6], '#f4f0e8'); line(g, [17, 17, 46, 17], '#d8d2c4', 0.5);
  } else {
    face(g, [15, 22, 14.6, 12, 20, 5, 31, 3.6, 43, 5, 49, 10, 50, 18, 47, 22, 46, 15, 40, 11, 31, 10.6, 22, 11, 18, 15, 18, 22], night);
    line(g, [24, 9, 36, 7.6, 46, 9.6], '#3a3a48', 0.8); line(g, [22, 12, 34, 10, 45, 12.6], '#3a3a48', 0.6);
  }
  line(g, [27, 21.4, 33, 21.8], ink, 1); line(g, [36.6, 21.8, 42.6, 21.4], ink, 1);
}, function (g) { face(g, [23, 21, 9, 25, 5, 52, 22, 52], '#16161e'); }, function (g, S) {
  var up = S.wa ? -6 : 0;
  face(g, [0, -4 + up, -11, -7 + up, -12, -18 + up, 0, -15 + up], '#8a5a3a'); face(g, [0, -4 + up, 11, -7 + up, 12, -18 + up, 0, -15 + up], '#8a5a3a');
  face(g, [0, -5 + up, -9.6, -7.6 + up, -10.4, -16.6 + up, 0, -14 + up], '#f4ecd8'); face(g, [0, -5 + up, 9.6, -7.6 + up, 10.4, -16.6 + up, 0, -14 + up], '#f4ecd8');
  line(g, [-7, -10 + up, -2, -9 + up], '#b8a88a', 0.5); line(g, [-7, -12.6 + up, -2, -11.6 + up], '#b8a88a', 0.5); line(g, [2, -9 + up, 7, -10 + up], '#b8a88a', 0.5);
  dot(g, -10.4, -12 + up, 1.1, '#c8322c');
  if (S.pose === 'atk' || S.wa) { dot(g, 4.6, -13 + up, 2.6, '#c8a0e888'); dot(g, 4.6, -13 + up, 1.3, '#e8d8ff'); }
}, function (g) {
  chest(g, '#22222c'); face(g, [28, 38, 32, 44, 36, 38], '#f4f0e8');
  face(g, fringe(17, 39, 47, 39, 6, 2.4).concat([46, 35, 18, 35]), '#f4f2ea');
});



hero('douma', ['#e8e6de', '#3a3a48', '#22222c', '#e8c64a'], function (g, S) {
  face(g, [15, 27, 14, 12, 21, 6, 31, 4.6, 41, 6, 48, 12, 47, 27, 44, 18, 40, 14, 36, 18, 31, 13.6, 27, 18, 22, 14.6, 18.6, 19], '#ece8e0');
  face(g, [21, 6, 31, 4.6, 41, 6, 43, 9.4, 31, 8, 19.6, 9.4], '#c8322c');
  dot(g, 30.4, 24.4, 1.8, '#8fd0ff'); dot(g, 39, 24.4, 1.8, '#8fd0ff'); dot(g, 30.4, 25.2, 1, '#f0a8d8'); dot(g, 39, 25.2, 1, '#f0a8d8');
  curve(g, 28, 22, 30.4, 21, 33, 22, ink, 0.6); curve(g, 36.4, 22, 39, 21, 41.6, 22, ink, 0.6);
  curve(g, 30, 30, 35, 34, 40, 30, ink, 1.1);
}, function (g, S) {
  if (!S.wa) return;
  [[8, 30], [55, 30]].forEach(function (p) {
    var x = p[0], y = p[1], i;
    for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.55; face(g, [x, y + 4, x + Math.cos(a - 0.25) * 5, y + Math.sin(a - 0.25) * 5, x + Math.cos(a) * 9, y + Math.sin(a) * 9, x + Math.cos(a + 0.25) * 5, y + Math.sin(a + 0.25) * 5], i % 2 ? '#d8f4ff' : '#a8e0f0'); }
  });
  oval(g, 54, 52, 3.4, 4, '#c8ecf8'); oval(g, 54, 46.4, 2.6, 2.4, '#e4f6ff'); dot(g, 53, 46.4, 0.5, ink); dot(g, 55, 46.4, 0.5, ink);
}, function (g, S) {
  var n = 6, i;
  for (i = 0; i <= n; i++) { var a = -Math.PI / 2 - 1.05 + i * 2.1 / n; line(g, [0, 0, Math.cos(a) * 15, Math.sin(a) * 15], '#a8802c', 1.6); }
  T.part(g, function (g) { g.moveTo(0, 0); g.arc(0, 0, 15, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); g.closePath(); }, '#e8c64a', { sd: 0.6, hl: 0.6, ln: 0.65 });
  for (i = 1; i < n; i++) { var b = -Math.PI / 2 - 1.05 + i * 2.1 / n; line(g, [Math.cos(b) * 4, Math.sin(b) * 4, Math.cos(b) * 14, Math.sin(b) * 14], '#b8902c', 0.5); }
  if (S.pose === 'atk' || S.wa) { dot(g, -8, -16, 1.2, '#d8f4ff'); dot(g, 3, -19, 1, '#d8f4ff'); dot(g, 10, -14, 1.2, '#a8e0f0'); }
}, function (g) {
  chest(g, '#3a3a48'); face(g, [26, 38, 32, 46, 38, 38], '#f4f0e8'); face(g, [28, 38, 32, 44, 36, 38], '#ecd6c0');
  face(g, [21, 45, 43, 45, 43, 47, 21, 47], '#5a5a66');
});



hero('palpatine', ['#c9c2b4', '#22222c', '#14141f', '#4a5a7a'], function (g, S) {
  skin(g, '#c9c2b4');
  g.save(); g.globalAlpha = 0.72; face(g, [18, 14, 45, 14, 46, 27, 18, 27], '#14141f'); g.restore();
  face(g, [12, 40, 13, 12, 20, 4, 31, 2.6, 42, 4, 49, 12, 50, 40, 46, 40, 45.4, 22, 42, 14.6, 31, 12.6, 21, 14.6, 18, 22, 17.4, 40], '#16161e');
  line(g, [18, 22, 21, 14.6, 31, 12.6, 42, 14.6, 45.4, 22], '#2e2e3a', 0.8);
  eyes(g, '#f2c84a', 1.3, 23.6);
  line(g, [28, 29, 31, 30], '#8a8274', 0.6); line(g, [38, 30, 41, 29], '#8a8274', 0.6); curve(g, 30, 32.4, 34.6, 33.6, 39.4, 32.4, '#6a6254', 0.8);
  if (S.wa) { line(g, [13, 30, 10, 26, 13, 22], '#a8c8ff', 0.9); line(g, [49, 30, 52, 26, 49, 22], '#a8c8ff', 0.9); }
}, function (g) { face(g, [23, 21, 8, 26, 4, 54, 24, 54], '#14141f'); }, function (g, S) {
  face(g, [-3, 0, 3, 0, 2, -6, -2, -6], '#16161e');
  line(g, [-1.6, -6, -3, -11], '#c9c2b4', 1.2); line(g, [0, -6.4, 0, -12], '#c9c2b4', 1.2); line(g, [1.6, -6, 3, -11], '#c9c2b4', 1.2);
  if (S.pose === 'atk' || S.wa) {
    line(g, [0, -13, -3, -17, 2, -20, -1, -25], '#a8c8ff', 1.4); line(g, [0, -13, -3, -17, 2, -20, -1, -25], white, 0.6);
    line(g, [3, -12, 7, -15, 5, -19], '#a8c8ff', 1);
  } else dot(g, 0, -13, 1.4, '#d8e8ff');
}, function (g) {
  chest(g, '#22222c'); face(g, [26, 38, 32, 47, 38, 38], '#14141f'); line(g, [32, 40, 32, 47], '#2e2e3a', 0.6);
});



hero('bellatrix', ['#1c1a24', '#22222c', '#3a2a3a', '#c84a8a'], function (g, S) {
  var k = S.wa ? 1.12 : 1, p = [], i, n = 22;
  for (i = 0; i <= n; i++) {
    var a = Math.PI * (0.92 + i / n * 1.16), r = (i % 2 ? 19 : 22) * k;
    p.push(31.6 + Math.cos(a) * r * 1.02, 24 + Math.sin(a) * r * 0.95);
  }
  p.push(51 * k - 2, 44, 45, 44, 45.4, 21, 41, 15, 31, 14, 22, 15.4, 18, 21, 18.6, 44, 13 - (k - 1) * 20, 44);
  face(g, p, night);
  curve(g, 27, 22, 30.4, 21, 33.4, 22.4, ink, 1.3); curve(g, 36.4, 22.4, 39.4, 21, 42.4, 22, ink, 1.3);
  dot(g, 30.4, 24.8, 1.8, '#3a2a3a'); dot(g, 39, 24.8, 1.8, '#3a2a3a'); eyes(g, ink, 1.2, 24.8);
  curve(g, 30, 30.4, 35, 33.4, 40, 30.4, '#5a2a3a', 1);
}, null, function (g, S) {
  line(g, [0, 6, -1, -4, 1.6, -10, 0, -19], '#2a1c14', 2.6); line(g, [0, 6, -1, -4, 1.6, -10, 0, -19], '#6a4a30', 1.3); dot(g, 1.4, -9, 1, '#6a4a30');
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -21, 3, '#c84a8a88'); dot(g, 0, -21, 1.8, '#f0a0d0'); dot(g, 0, -21.4, 0.8, white); }
}, function (g) {
  chest(g, '#22222c'); face(g, [25, 38, 32, 42, 39, 38], '#e8e0d8');
  for (var i = 0; i < 3; i++) { line(g, [29, 41 + i * 2, 35, 42 + i * 2], '#5a4a5a', 0.6); line(g, [35, 41 + i * 2, 29, 42 + i * 2], '#5a4a5a', 0.6); }
});



hero('raven', ['#6a4fa8', '#3a3a8a', '#22225a', '#c8322c'], function (g, S) {
  skin(g, '#c9c2d4');
  face(g, [12, 42, 14, 14, 22, 3.4, 31, 0.6, 40, 3.4, 48, 14, 50, 42, 45.6, 42, 45.4, 23, 42, 15.6, 31, 13.4, 21, 15.6, 18, 23, 17.4, 42], '#3a3a8a');
  face(g, [18, 23, 21, 15.6, 31, 13.4, 42, 15.6, 45.4, 23, 41, 19, 37, 21, 33, 18, 29, 21, 24, 19.4], '#6a4fa8');
  dot(g, 34.6, 18.6, 1.2, '#c8322c'); dot(g, 34.4, 18.2, 0.45, white);
  if (S.wa) { dot(g, 30.4, 22.4, 1.2, red); dot(g, 39, 22.4, 1.2, red); dot(g, 30.4, 26, 1.3, red); dot(g, 39, 26, 1.3, red); }
  else eyes(g, '#4a3a7a', 1.4, 24.6);
  line(g, [31.6, 31, 37, 31], '#7a6a8a', 0.7);
}, function (g, S) {
  if (S.wa) {
    face(g, [24, 22].concat(fringe(4, 28, 8, 54, 4, 2.8), [24, 54]), '#2a2a6a');
    face(g, [40, 22].concat(fringe(60, 28, 56, 54, 4, -2.8), [40, 54]), '#2a2a6a');
  } else face(g, [23, 21, 9, 25, 4, 54, 24, 54], '#2a2a6a');
}, function (g, S) {
  var r = S.pose === 'atk' || S.wa ? 6 : 4.4;
  dot(g, 0, -10, r + 1, '#2a1a3a'); dot(g, 0, -10, r, '#4a2a6a'); dot(g, -1, -11, r * 0.45, '#8a6ac8');
  oval(g, 0, -4, 3, 2.6, '#c9c2d4');
}, function (g) {
  chest(g, '#22225a'); face(g, [21, 44.6, 43, 44.6, 43, 46.6, 21, 46.6], '#e8c64a');
  [24.6, 32, 39.4].forEach(function (x) { dot(g, x, 45.6, 1.4, '#e8c64a'); dot(g, x, 45.6, 0.7, red); });
});



hero('aura', ['#e8a8c0', '#5a3a6a', '#3a2448', '#e8c64a'], function (g, S) {
  face(g, [15, 26, 14, 12, 21, 6, 31, 4.6, 41, 6, 48, 12, 48, 26, 45, 19, 41, 14.6, 31, 14, 22, 15, 18, 20], '#e8a8c0');
  face(g, [14, 24, 18.4, 24, 18, 42, 16, 46, 13.6, 42], '#e8a8c0'); face(g, [44.6, 24, 49, 24, 49.4, 42, 47, 46, 45, 42], '#e8a8c0');
  for (var i = 0; i < 4; i++) { line(g, [14, 27 + i * 4, 18.4, 29 + i * 4], '#c8889a', 0.6); line(g, [45, 27 + i * 4, 49.4, 29 + i * 4], '#c8889a', 0.6); }
  face(g, [18, 11, 13, 7, 11.6, 1.4, 15, 4.6, 21, 7.6], '#3a3a48'); face(g, [44, 11, 49, 7, 50.4, 1.4, 47, 4.6, 41, 7.6], '#3a3a48');
  eyes(g, '#7a3a6a', 1.5, 24.4); line(g, [27, 21.6, 33, 22.4], '#8a5a6a', 0.8); line(g, [36.6, 22.4, 42.6, 21.6], '#8a5a6a', 0.8);
  curve(g, 32, 30.6, 35, 31.6, 38, 30.4, '#8a5a6a', 0.8);
}, function (g, S) {
  if (!S.wa) return;
  [[7, 34], [57, 34]].forEach(function (p) {
    var x = p[0], y = p[1];
    face(g, [x - 5, y + 18, x - 6, y + 4, x + 6, y + 4, x + 5, y + 18], '#6a6a78');
    face(g, [x - 5, y + 2, x - 4.6, y - 6, x, y - 9, x + 4.6, y - 6, x + 5, y + 2], '#8a8a98');
    face(g, [x - 3, y - 4, x + 3, y - 4, x + 3, y - 1, x - 3, y - 1], '#16141c');
    dot(g, x - 1.4, y - 2.6, 0.6, '#a8e0c8'); dot(g, x + 1.4, y - 2.6, 0.6, '#a8e0c8');
  });
}, function (g, S) {
  line(g, [0, 8, 0, -22], ink, 2.6); line(g, [0, 8, 0, -22], '#e8c64a', 1.3); dot(g, 0, -23, 1.6, '#e8c64a');
  var tilt = S.pose === 'atk' ? 0.25 : 0.08, lx = -9, rx = 9, ly = -18 + tilt * 9, ry = -18 - tilt * 9;
  line(g, [lx, ly, rx, ry], ink, 2.2); line(g, [lx, ly, rx, ry], '#e8c64a', 1.1);
  [[lx, ly], [rx, ry]].forEach(function (q) {
    line(g, [q[0], q[1], q[0] - 3, q[1] + 7], '#b8902c', 0.5); line(g, [q[0], q[1], q[0] + 3, q[1] + 7], '#b8902c', 0.5);
    T.part(g, function (g) { g.moveTo(q[0] - 4, q[1] + 7); g.lineTo(q[0] + 4, q[1] + 7); g.lineTo(q[0] + 2, q[1] + 9); g.lineTo(q[0] - 2, q[1] + 9); g.closePath(); }, '#e8c64a', { sd: 0.5, hl: 0.5, ln: 0.65 });
    if (S.wa) { dot(g, q[0], q[1] + 5.4, 1.8, '#a8e0c8aa'); dot(g, q[0], q[1] + 5, 0.8, '#e8fff4'); }
  });
}, function (g) {
  chest(g, '#5a3a6a'); face(g, [27, 38, 32, 42, 37, 38], '#f0e0d8'); face(g, [21, 45, 43, 45, 43, 47, 21, 47], '#3a2448'); dot(g, 32, 46, 1, '#e8c64a');
});



hero('hela', ['#1c1a24', '#22222c', '#14141f', '#3f8a4a'], function (g, S) {
  var k = S.wa ? 1.25 : 1;
  face(g, [15, 30, 14, 12, 21, 6, 31, 4.6, 41, 6, 48, 12, 47, 30, 44, 18, 40, 14.4, 31, 13.6, 22, 14.6, 18.4, 18], night);
  [[19, 10, 7, 4], [24, 6.4, 16, 0.6], [31, 5, 31, 0.4], [38, 6.4, 46, 0.6], [43, 10, 55, 4]].forEach(function (b) {
    var x = b[0] + (b[2] - b[0]) * k, y = Math.max(0.4, b[1] + (b[3] - b[1]) * k);
    face(g, [b[0] - 2.4, b[1] + 2, x, y, b[0] + 2.4, b[1] + 2], '#16141c');
    if (S.wa) line(g, [b[0], b[1], x, y], '#7ac88a', 0.6);
  });
  line(g, [26, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 43.4, 21.6], ink, 1.1); eyes(g, '#3f8a4a', 1.4, 24.6);
  curve(g, 31, 30.6, 35, 31.8, 39, 30.6, '#5a2a3a', 1.3);
}, function (g, S) { if (S.wa) face(g, [23, 21, 8, 26, 4, 54, 24, 54], '#14141f'); }, function (g, S) {
  line(g, [0, 5, 0, -24], ink, 3.6); line(g, [0, 5, 0, -24], '#2a2a34', 2.2); face(g, [-1.6, -24, 0, -29, 1.6, -24], '#2a2a34');
  line(g, [0.8, 2, 0.8, -24], S.pose === 'atk' || S.wa ? '#a8f0b8' : '#7ac88a', 0.6);
  line(g, [-3.4, 3, 3.4, 3], ink, 2.4); line(g, [-3.4, 3, 3.4, 3], '#3f8a4a', 1.1);
}, function (g) {
  chest(g, '#22222c'); line(g, [24, 38, 30, 47], '#3f8a4a', 1.1); line(g, [40, 38, 34, 47], '#3f8a4a', 1.1); face(g, [29, 38, 32, 41, 35, 38], '#e8e0d8');
});



hero('ryuk', ['#14141f', '#22222c', '#14141f', '#e83a3a'], function (g, S) {
  skin(g, '#6a7a8a');
  face(g, [14, 26, 10, 12, 16, 12, 17, 4, 24, 8, 28, 0.6, 33, 7, 38, 0.4, 42, 7, 48, 3, 47, 12, 53, 12, 48, 26, 45, 17, 40, 13.6, 31, 13, 22, 13.6, 17.6, 17], '#14141f');
  dot(g, 29.6, 23.6, 3, '#f2d25c'); dot(g, 39.4, 23.6, 3, '#f2d25c'); dot(g, 29.6, 23.6, 0.9, ink); dot(g, 39.4, 23.6, 0.9, ink);
  T.part(g, function (g) { g.moveTo(23, 28); g.quadraticCurveTo(34.4, 38, 46, 28); g.quadraticCurveTo(34.4, 32.4, 23, 28); g.closePath(); }, '#c8322c', { sd: 0.4, hl: 0.3, ln: 0.65 });
  for (var i = 0; i < 6; i++) line(g, [25.6 + i * 3.6, 29 + (i > 0 && i < 5 ? 1.6 : 0.4), 25.6 + i * 3.6, 30.6 + (i > 0 && i < 5 ? 1.6 : 0.4)], white, 0.8);
}, function (g, S) {
  var k = S.wa ? 1.3 : 1;
  face(g, [24, 24, 24 - 20 * k, 14 - 8 * k, 24 - 14 * k, 30, 24 - 18 * k, 38 + 4 * k, 22, 44], '#14141f');
  face(g, [40, 24, 40 + 20 * k, 14 - 8 * k, 40 + 14 * k, 30, 40 + 18 * k, 38 + 4 * k, 42, 44], '#14141f');
  line(g, [24, 24, 24 - 20 * k, 14 - 8 * k], '#3a3a48', 0.7); line(g, [40, 24, 40 + 20 * k, 14 - 8 * k], '#3a3a48', 0.7);
}, function (g, S) {
  function apple(x, y) { oval(g, x, y, 4.4, 4, '#e83a3a'); line(g, [x, y - 4, x + 0.6, y - 6.4], '#5a3a1c', 0.8); face(g, [x + 0.8, y - 5.4, x + 3.6, y - 6.8, x + 2, y - 4.6], '#5aa83a'); dot(g, x - 1.6, y - 1.6, 0.9, '#ffb0b0'); }
  apple(0, -8);
  if (S.wa) apple(-7, -3);
}, function (g) {
  chest(g, '#22222c'); curve(g, 22, 40, 32, 44, 42, 40, '#8a8a98', 0.8); dot(g, 32, 44, 1.1, '#c9d2e4');
  face(g, [21, 45, 43, 45, 43, 47, 21, 47], '#14141f');
});
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools, W = DS.WI;
if (!A || !T || !W) return;
var ink = '#222039', white = '#fff8ea', black = '#22202a', gold = '#e8c050', red = '#c8302e', steel = '#c8ccd6', iron = '#4a4f60', wood = '#7a5434', sky = '#8fd0ff', jade = '#7ad0b0', bronze = '#c8903a', straw = '#d8b868';
var line = T.line, curve = T.curve, dot = T.dot, PO = { sd: 1, hl: 0.6, ln: 0.65 }, PF = { sd: 0, hl: 0, ln: 0 };
function shape(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, PO); }
function shapes(g, a, c, o) { T.part(g, function (g) { for (var i = 0; i < a.length; i++) T.poly(g, a[i]); }, c, o || PO); }      // 서로 겹치지 않는 조각 여럿
function flats(g, a, c) { shapes(g, a, c, PF); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function ovals(g, a, c) { T.part(g, function (g) { a.forEach(function (p) { var r = p[4] || 0; g.moveTo(p[0] + p[2] * Math.cos(r), p[1] + p[2] * Math.sin(r)); T.E(g, p[0], p[1], p[2], p[3], r); g.closePath(); }); }, c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }      // 서로 겹치지 않는 둥근 조각 여럿: [x, y, 가로, 세로, 기울기]
function pen(g, c, w) { g.lineWidth = w || 0.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.stroke(); }
function seg(g, a, c, w) { g.beginPath(); a.forEach(function (p) { g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); }); pen(g, c, w); }      // 꺾은선 여럿
function rod(g, a, c, w) { seg(g, a, ink, w + 1.2); seg(g, a, c, w); }      // 먹선을 두른 막대
function arcs(g, a, c, w) { g.beginPath(); a.forEach(function (p) { g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[2], p[3], p[4], p[5]); }); pen(g, c, w); }      // 굽은 선 여럿: [x0, y0, cx, cy, x1, y1]
function arcs2(g, a, c, w) { arcs(g, a, ink, w + 1); arcs(g, a, c, w); }
function dots(g, a, r, c) { g.beginPath(); a.forEach(function (p) { var q = p[2] || r; g.moveTo(p[0] + q, p[1]); T.E(g, p[0], p[1], q, q); }); g.fillStyle = c; g.fill(); }      // 점 여럿: [x, y, 크기]
function rings(g, a, c, w) { g.beginPath(); a.forEach(function (p) { g.moveTo(p[0] + p[2], p[1]); T.E(g, p[0], p[1], p[2], p[3] || p[2]); }); pen(g, c, w); }      // 고리 여럿: [x, y, 가로, 세로]
function rings2(g, a, c, w) { rings(g, a, ink, w + 1.2); rings(g, a, c, w); }
function none() {}

function cap(g, c, fr, low) { shape(g, [15, low || 28, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 19].concat(fr || [41, 15, 36, 17, 31, 14, 26, 17, 22, 15], [22, low || 28]), c); }
function spikes(g, c, a) { shapes(g, a.map(function (p) { var w = p[4] || 3; return [p[0] - w, p[1], p[2], p[3], p[0] + w, p[1]]; }), c); }      // 삐죽 솟은 가닥: [밑 가운데 x, y, 끝 x, y, 밑 너비]
function brows(g, w) { seg(g, [[30.2, 21.4, 34.8, 22.8], [38.4, 22.8, 42.6, 21.4]], ink, w || 0.9); }
function eyes(g, c, r) { dots(g, [[32.8, 27, r], [40.2, 26.8, r * 0.85]], r, c); dots(g, [[32.3, 25, 0.6], [39.8, 24.8, 0.5]], 0.6, white); }      // 빛나는 눈 (눈 자리는 art2 face 와 같다)
function beads(g, x0, y0, cx, cy, x1, y1, c, r) { g.save(); g.setLineDash([0.01, r * 2.5]); curve(g, x0, y0, cx, cy, x1, y1, ink, r * 2 + 0.9); curve(g, x0, y0, cx, cy, x1, y1, c, r * 2); g.restore(); }      // 구슬 한 줄
function spark(g, x, y, r, c) { seg(g, [[x - r, y, x + r, y], [x, y - r, x, y + r]], c, 0.9); dot(g, x, y, r * 0.35, white); }

function dome(g, c, top) { var t = top || 4.6; shape(g, [15.4, 20, 16, 12, 22, t + 1.8, 31, t, 40, t + 1.8, 46, 12, 46.6, 18.6, 31, 15.6, 22.6, 17.6, 22.6, 20], c); }
function nape(g, c, c2) { shape(g, [15.6, 17, 13, 31, 20.4, 34.4, 22.6, 21], c); seg(g, [[14.4, 23, 21.8, 25], [13.8, 28, 21.2, 30]], c2, 0.6); }
function rim(g, c, w) { arcs2(g, [[16.4, 19, 31, 14.2, 46.4, 17.8]], c, w || 1.6); }

function side(g, c) { shape(g, [16.8, 16, 16.2, 24.6, 18.4, 28.8, 21.4, 26, 22.6, 19], c); }
function band(g, c) { shape(g, [17, 17.8, 31, 13.8, 45.8, 15.6, 45.8, 18.4, 31, 16.6, 17.4, 20.8], c); }
function tails(g, c) { shapes(g, [[17.4, 18.2, 10, 19.4, 4.6, 24.4, 10, 23.4, 17.4, 20], [17.6, 20.6, 12, 25.6, 10.4, 32, 14, 28, 18.4, 22.4]], c); }

function samo(g, tc) { ovals(g, [[12.6, 10.4, 6, 1.8, -0.08], [49.4, 10, 6, 1.8, 0.08]], black); shape(g, [19.4, 16.6, 19, 9, 23, 4.6, 31, 2.6, 39, 4.6, 43, 9, 42.6, 16.6, 31, 13.6], black); curve(g, 20, 11.6, 31, 8, 42, 11.6, tc, 0.8); }

function mantle(g, S, c) { var sw = S.pose === 'atk' ? -3 : S.pose === 'hit' ? 2 : S.step ? -1 : 0; T.part(g, function (g) { g.moveTo(24, 37); g.quadraticCurveTo(15 + sw, 46, 12 + sw * 1.4, 58.5); g.quadraticCurveTo(17, 57, 19 + sw * 0.6, 60); g.quadraticCurveTo(24, 57.5, 30, 59); g.lineTo(37, 38); g.closePath(); }, c, { sd: 3.2 }); }

function plain(g, S, low) { if (S.body !== 'robe' || S.ride) return; flats(g, low ? [[29.2, 49, 33.4, 49, 33.4, 58.8, 29.2, 58.8]] : [[29.2, 41.6, 33.4, 41.6, 33.4, 45.8, 29.2, 45.8], [29.2, 49, 33.4, 49, 33.4, 58.8, 29.2, 58.8]], S.C('a')); }

function pole(g, c, y0, y1, w) { rod(g, [[0, y0, 0, y1]], c, w || 1.6); }
function sword(g, len, w, c) { shape(g, [-w, -3, -w, -len + w * 1.6, 0, -len - 1, w, -len + w * 1.6, w, -3], c); }      // 곧은 양날
function saber(g, len, w, c, b) { shape(g, [-w, -3, -w - b * 0.3, -len * 0.55, -w - b * 0.9, -len + 2, -b * 1.1, -len - 1.2, w - b * 0.55, -len + 5, w - b * 0.2, -len * 0.55, w, -3], c); }      // 외날 (b 만큼 뒤로 휜다)
function hilt(g, gw, gc, len, hc) { seg(g, [[0, -2, 0, len], [-gw, -3, gw, -3]], ink, 2.8); line(g, [0, -1.6, 0, len - 0.4], hc || '#5a3a2a', 1.5); line(g, [-gw + 0.2, -3, gw - 0.2, -3], gc || gold, 1.5); }      // 자루와 코등이
function bow(g, H, d, c) { T.part(g, function (g) { g.moveTo(-0.6, -H); g.bezierCurveTo(d, -H * 0.55, d, H * 0.55, -0.6, H); g.lineTo(0.9, H - 0.3); g.bezierCurveTo(d - 2.4, H * 0.5, d - 2.4, -H * 0.5, 0.9, -H + 0.3); g.closePath(); }, c, { sd: 1, hl: 0.4, ln: 0.65 }); }

var ANG = { sword: [0.32, 1.15, -0.12, -0.55], long: [0.07, 1.25, -0.12, -0.55], staff: [0.24, 1.25, -0.12, -0.55], bow: [0, 0, -0.1, -0.4], hold: [0, 0.5, -0.25, -0.3], fan: [0.45, 0.95, 0.6, -0.3] }, HANDS = { sword: 1, long: 1, bow: 1 };
function angOf(S, k) { var a = ANG[k] || ANG.hold, p = S.pose; return p === 'atk' ? a[1] : p === 'cast' ? a[2] : p === 'hit' ? a[3] : a[0]; }
function backHand(S) { return S.pose === 'atk' ? [21.5, 45] : S.pose === 'hit' ? [17.5, 42] : [19.5, 47]; }      // 뒷손 자리 (art2 backArm 과 같다)
var MY = {};

function hero(id, o) {
  var k = 'pa' + id, w = W[id]; if (!w || !w.look) return;
  A.HAT[k] = function (g, S) { try { dot(g, 33.5, 16.5, 1.5, T.css(S.C('s'))); } catch (x) {} if (o.hat) o.hat(g, S); };      // 민머리 바탕(art2 의 bald)이 찍는 이마 점을 살빛으로 덮고 머리를 그린다
  A.BACK[k] = o.back || none; A.FRONT[k] = o.front || none; A.FACE[k] = o.face || none;
  if (o.repl) A.REPL[k] = 1;
  A.PROP[k] = o.prop ? function (g, S, h) {
    var gk = typeof o.grip === 'function' ? o.grip(S) : o.grip;
    g.save(); g.translate(h[0], h[1]); g.rotate(angOf(S, gk) + (S.ride && !S.pose && gk === 'long' ? 0.2 : 0));      // 탄 사람의 긴 무기는 머리쓰개에 가리지 않게 조금 눕힌다
    o.prop(g, S);
    if (o.repl && HANDS[gk] && S.body !== 'gi') { try { T.part(g, A.el(0, 0, 2.15, 2.15), S.body === 'armor' ? '#6a5444' : S.C('s'), { sd: 0.8 }); } catch (x) {} }      // 자루를 쥔 손
    g.restore();
  } : none;
  var L = w.look; L.head = 'bald'; L.hat = k; L.front = k; L.face = k; L.back = o.cape ? 'cape' : k; L.beard = o.beard || '';
  if (o.prop) L.prop = k; else delete L.prop;
  if (o.pal) { L.pal = L.pal || {}; for (var pk in o.pal) L.pal[pk] = o.pal[pk]; }
  MY[id] = o;
}

var H1 = DS.artHuman;
if (H1) DS.artHuman = function (g, S) {
  var o = S && !S.maskOnly && typeof S.wi === 'string' && MY.hasOwnProperty(S.wi) ? MY[S.wi] : null, w = o ? W[S.wi] : null, wp = o && S.wa ? o.wpal : null, ns = o && o.noshield && Array.isArray(S.items) && S.items.indexOf('shield') >= 0;
  if (!w || !w.look || (!wp && !ns)) return H1.apply(this, arguments);
  var L = w.look, p0 = L.pal, it0 = S.items, p, k;
  if (wp) { p = {}; for (k in p0) p[k] = p0[k]; for (k in wp) p[k] = wp[k]; L.pal = p; }
  if (ns) S.items = it0.filter(function (x) { return x !== 'shield'; });
  try { return H1.apply(this, arguments); } finally { L.pal = p0; S.items = it0; }
};



hero('kimyusin', { cape: 1, beard: 'short', grip: 'sword', repl: 1,
  hat: function (g, S) {
    nape(g, '#3a3f4e', '#8a8f9e');
    shape(g, [31, 2.4, 26, 0.6, 20, 1.6, 15, 5.6, 12.6, 11.6, 18, 8, 23.6, 6.4, 28.6, 6.4], red);      // 뒤로 날리는 붉은 술
    dome(g, S.wa ? '#d8b450' : iron);
    seg(g, [[31, 5.6, 31, 15.4], [23.6, 7.8, 22.8, 16.8], [38.4, 7.8, 39.2, 16.4]], S.wa ? '#fff0b0' : '#8a8f9e', 0.65);
    rim(g, S.wa ? '#fff0b0' : gold); rod(g, [[31, 6.4, 31, 2.8]], gold, 1.8);
    if (S.wa) { shape(g, [33.6, 15.2, 33.6, 8.6, 35.6, 10.6, 37, 6, 38.4, 10.6, 40.4, 8.6, 40.4, 15.6], gold); dot(g, 37, 12.6, 1, jade); }
  },
  front: function (g) {
    seg(g, [[24, 42.4, 36, 42.4], [24, 44.8, 36, 44.8]], '#8a8f9e', 0.6);
    seg(g, [[26, 41.4, 26, 46], [28.6, 41.4, 28.6, 46], [31.2, 41.4, 31.2, 46], [33.8, 41.4, 33.8, 46]], '#262a38', 0.5);      // 찰갑의 결
    line(g, [21.6, 48.4, 40.6, 48.4], '#a8303a', 2.4); dot(g, 31, 48.4, 1.3, gold);
  },
  prop: function (g, S) {
    saber(g, 27, 1.5, S.wa ? '#f0e0a0' : steel, 0); line(g, [0.8, -5, 0.8, -22], white, 0.6);
    hilt(g, 2.6, gold, 4.6); rings2(g, [[0, 6.8, 1.9]], gold, 1.1);      // 고리 자루
    if (S.wa) dots(g, [[-0.2, -9], [-0.2, -15], [-0.2, -21]], 0.9, '#fff8d0');
  }
});

hero('jeanne', { grip: 'sword', repl: 1,
  hat: function (g, S) {
    cap(g, S._hc, [44.8, 21, 42, 17.6, 38, 18.8, 34, 17.4, 30, 18.8, 27, 20.6, 25.4, 25, 24.6, 33], 34.6);
    shape(g, [43.6, 16, 47, 21.6, 46.4, 31, 44.2, 25], S._hc);
    curve(g, 19, 12, 25, 7.6, 34, 7.6, '#b88a5a', 0.8);
    if (S.wa) { arcs2(g, [[17.4, 16.4, 31, 11.4, 45.6, 14.4]], gold, 1.2); dot(g, 36.6, 12.6, 1.1, white); }
  },
  back: function (g, S) {
    var sw = S.pose === 'atk' ? -1.4 : S.pose === 'hit' ? 1.2 : 0, L = S.wa ? 31 : 23;
    rod(g, [[13.6, 59, 13.6, 2.4]], '#8a6a44', 1.5);
    shape(g, [13.2, 3.4, 1.6, 4 + sw, 3, L * 0.5, 0.8, L + sw, 5.4, L - 5 + sw, 9, L + 1 + sw, 13.2, L - 3], '#f4f0e6');      // 제비 꼬리 깃발
    line(g, [2.8, 5.6 + sw, 4.2, L * 0.5, 2.4, L - 2 + sw], gold, S.wa ? 1.4 : 0.8);
    dots(g, [[8.6, 8], [10.6, 13.6], [7.4, 17.6], [10, L - 7]], 0.8, gold);
    if (S.wa) shape(g, [13.6, 0.2, 11.8, 3.6, 15.4, 3.6], gold); else dot(g, 13.6, 2.2, 1.5, gold);
  },
  front: function (g) {
    shape(g, [26, 37.6, 38, 37.6, 36.4, 41, 32, 42.8, 27.6, 41], '#e2e8f0');      // 목가리개
    line(g, [32, 42.8, 32, 46.4], '#8f99ab', 0.7); line(g, [21.6, 48.4, 40.6, 48.4], '#3a5fae', 2.4); dot(g, 31, 48.4, 1.2, gold);
  },
  prop: function (g, S) {
    if (S.wa) line(g, [0, -4, 0, -28.6], '#ffe9a0', 5);      // 빛나는 날
    sword(g, 28, 1.7, S.wa ? '#fffbe6' : '#e2e8f0'); line(g, [0, -5, 0, -25], '#8f99ab', 0.6);
    hilt(g, 4.6, gold, 4.6, '#6a4a2e'); dot(g, 0, 5.6, 1.5, gold);
    if (S.wa) spark(g, 0, -30, 2.6, '#fff0b0');
  }
});

hero('musashi', { beard: 'stubble', grip: 'sword', repl: 1, noshield: 1,
  hat: function (g, S) {
    spikes(g, S._hc, S.wa ? [[20, 9, 10, 0.6, 4], [18, 12, 4, 6, 3.8], [17.6, 17, 2, 15, 3.4], [17.6, 22, 5, 25, 3]] : [[19.6, 9.6, 9, 2, 3.6], [18, 13, 6, 9.6, 3.2]]);
    cap(g, S._hc, [44.6, 17, 41, 13.6, 37.6, 19, 34, 13.6, 30, 19, 26.6, 14.6, 23.6, 22], 25);
    band(g, white); tails(g, white); brows(g, 1.1);
  },
  back: function (g, S) {      // 허리 뒤로 나온 칼집 (각성하면 짧은 칼은 뽑아 들었다)
    var a = S.wa ? [[24, 48.6, 8, 54.6]] : [[24, 48.6, 8, 54.6], [24, 46.4, 10, 50.4]];
    seg(g, a, ink, 3); line(g, a[0], '#6a2a2a', 1.7); if (!S.wa) line(g, a[1], '#3a2a2a', 1.5);
  },
  front: function (g, S) {
    line(g, [26.6, 37.8, 32, 44, 37.4, 37.8], white, 1.2); line(g, [21.6, 48.4, 40.6, 48.4], '#8a6a4a', 2.4);
    if (!S.wa) { rod(g, [[25.6, 47.8, 20.4, 45]], '#3a3040', 1.5); oval(g, 25.4, 47.6, 1.5, 2, gold, 0.5); return; }      // 허리에 찬 짧은 칼의 자루
    var h = backHand(S); g.save(); g.translate(h[0], h[1] + 0.6); g.rotate(-0.75);
    saber(g, 17, 1.1, steel, 1.4); rod(g, [[0, -1.6, 0, 3.4]], '#3a3040', 1.4); oval(g, 0, -3, 2.3, 1.1, '#3a3040');
    g.restore();
  },
  prop: function (g, S) {
    saber(g, 29, 1.25, steel, 2.2); curve(g, 0.6, -5, 0.2, -16, -1.6, -27, white, 0.6);
    rod(g, [[0, -1.6, 0, 5.8]], '#3a3040', 1.6); dots(g, [[0, 0.4], [0, 2.6], [0, 4.8]], 0.55, white);
    oval(g, 0, -3, 2.9, 1.3, '#8a6a3a');      // 둥근 코등이
  }
});



hero('gwanggaeto', { cape: 1, beard: 'mustache', grip: 'long', repl: 1,
  hat: function (g, S) {
    shapes(g, [[21, 11, 12, -3, 16.6, -4, 24.6, 9], [40.6, 11, 45.6, -3, 41.6, -4, 37, 9]], S.wa ? gold : '#ece6d6');      // 새 깃 둘
    seg(g, [[22.6, 10, 14.6, -3], [38.8, 10, 43.4, -3]], '#8a8478', 0.6);
    nape(g, '#6a2428', gold); dome(g, iron); rim(g, gold);
    shape(g, S.wa ? [24, 15.6, 22, 6, 26, 9.6, 27.6, 1, 30, 6, 31, -2, 32, 6, 34.4, 1, 36, 9.6, 40, 6, 38, 15.6] : [26.6, 15.2, 25.6, 9, 28.6, 11, 31, 4.6, 33.4, 11, 36.4, 9, 35.4, 15.2], gold);      // 불꽃 금 장식
    dot(g, 31, 11.8, 1.2, red);
  },
  front: function (g) {
    seg(g, [[25, 42.6, 37, 42.6], [25, 45, 37, 45]], gold, 0.7);
    seg(g, [[27.4, 41.4, 27.4, 46.2], [31, 41.4, 31, 46.2], [34.6, 41.4, 34.6, 46.2]], '#5a1a1e', 0.5);
    line(g, [21.6, 48.4, 40.6, 48.4], '#2a2228', 2.4); dot(g, 31, 48.4, 1.4, gold);
  },
  prop: function (g, S) {
    pole(g, '#5a3a2a', 10, -30); shape(g, [-2, -29, 0, -39, 2, -29, 0, -27], steel); line(g, [-1.8, -27, 1.8, -27], gold, 1.6);
    if (S.wa) { shape(g, [0.6, -26, 15, -24.6, 10.6, -21.6, 14.6, -18, 0.6, -18], red); line(g, [2, -24.4, 11, -23], gold, 0.8); }
    else shape(g, [0.4, -26, 4.8, -23, 3.2, -18.4, 0.4, -22], red);
  }
});

hero('napoleon', { cape: 1, grip: 'sword', repl: 1, wpal: { q: '#a8202a', Q: '#6a141c' },
  hat: function (g, S) {
    cap(g, S._hc, [44, 18, 40.6, 15.6, 37.6, 20.4, 33, 16, 28, 19.6, 24.6, 22.6], 27);
    if (S.wa) { var lv = []; for (var i = 0; i < 9; i++) { var t = i / 8; lv.push([17.6 + t * 27.6, 18.6 - Math.sin(t * 3.1416) * 5 - t * 2.4, 2.3, 1.2, (t - 0.5) * 1.1 + (i % 2 ? 0.7 : -0.7)]); } ovals(g, lv, '#e2b848'); return; }      // 금 월계관
    shape(g, [6.6, 16, 12, 8.6, 22, 6.4, 31, 1.4, 40, 6.4, 50, 8.6, 55.4, 16, 44, 13, 31, 11.6, 18, 13], black);      // 이각모
    curve(g, 8.6, 15.2, 31, 9.8, 53.4, 15.2, gold, 0.8);
    dot(g, 38.6, 8.6, 2.3, '#3a5aa8'); dot(g, 38.6, 8.6, 1.5, white); dot(g, 38.6, 8.6, 0.75, red);
  },
  front: function (g, S) {
    shape(g, [28, 38, 36, 38, 35, 46.6, 29, 46.6], white); line(g, [26, 38.2, 38, 38.2], red, 1.5);
    dots(g, [[26.8, 41.4], [26.8, 44.4], [37.2, 41.4], [37.2, 44.4]], 0.8, gold);
    ovals(g, [[21.8, 38.6, 3.6, 1.9], [40.6, 38.4, 3.6, 1.9]], gold);      // 금 어깨 술
    if (S.wa) line(g, [26, 39.4, 37.6, 46.4], red, 2);
  },
  prop: function (g, S) {
    saber(g, 27, 1.3, steel, 3.4); arcs2(g, [[0.6, -3.4, 5.4, 0.6, 0.6, 5]], gold, 1.1);      // 손가리개
    hilt(g, 2.2, gold, 5, '#2a2228');
    if (S.wa) spark(g, -3.6, -28, 2.4, '#fff0b0');
  }
});

hero('alexander', { cape: 1, grip: 'sword', repl: 1,
  hat: function (g, S) {
    if (S.wa) {
      shape(g, [42, 9.6, 37, 2.6, 28, 0.4, 18, 2.6, 11, 9, 6.6, 20, 9, 28, 13, 18, 18, 10.6, 25, 7, 33, 6.4, 38, 10], '#f0ece2');      // 앞에서 뒤로 넘어가는 흰 말총 갈기
      curve(g, 13.6, 16, 22, 5.6, 38, 8.6, '#7a2a5a', 1.3); seg(g, [[33, 1.6, 33.6, 6], [24, 1.2, 25, 6.6], [14.6, 5.6, 17.6, 10], [8.6, 16, 12, 18]], '#b8b0a0', 0.6);
      shape(g, [15.6, 17, 14, 29, 20, 31.6, 22.6, 21], '#b88a2a'); dome(g, '#e2b848', 5.6); rim(g, '#fff0b0', 1.3);
      arcs2(g, [[25, 16.6, 13.6, 15, 16, 25.6], [16, 25.6, 19.6, 30, 23, 25.6]], '#e8dcc0', 2.2);      // 숫양 뿔
      return;
    }
    shape(g, [14.4, 25, 13.4, 19.6, 16, 17.6, 13.2, 14, 16.4, 11.2, 15.4, 7.6, 19.6, 7.4, 20.4, 3.8, 24.6, 5.2, 27, 2, 30.4, 4.4, 33.6, 1.8, 36, 4.8, 40, 3.4, 41, 7, 45, 6.8, 44.6, 10.6, 48.6, 12.6, 46, 15.6, 48, 19.4, 44.6, 21, 31, 13, 20, 22], S._hc);      // 곱슬머리의 둘레
    cap(g, S._hc, [44.6, 18, 41.6, 13, 37.6, 17, 34.6, 10.6, 30.6, 16.6, 26, 14, 23.6, 22], 27);
    band(g, white); shape(g, [17.4, 20.6, 11, 23, 9.6, 30, 13, 27, 18, 22.4], white);      // 흰 머리띠와 늘어진 끝
  },
  front: function (g) {
    arcs(g, [[24.6, 41.4, 28, 44.4, 31, 41.6], [31, 41.6, 34.4, 44.4, 37.4, 41.4]], '#7a5a1e', 0.8);      // 가슴 갑옷의 결
    seg(g, [[24, 50, 24, 52.4], [27.5, 50, 27.5, 52.4], [31, 50, 31, 52.4], [34.5, 50, 34.5, 52.4], [38, 50, 38, 52.4]], '#e8dcc0', 1.2);      // 허리의 가죽 띠들
    line(g, [21.6, 48.4, 40.6, 48.4], '#7a2a5a', 2.2);
  },
  prop: function (g, S) {
    shape(g, [-1.3, -3, -1.6, -12, -0.4, -20, 3.2, -27.6, 4.8, -22, 3.4, -15, 1.6, -9, 1.3, -3], S.wa ? '#f0d878' : '#9aa8c8');      // 앞으로 휜 칼
    curve(g, 0.9, -5, 1.2, -13, 3.4, -24, white, 0.6);
    hilt(g, 2.4, gold, 4.6, '#6a4a2e'); curve(g, 0, 4.6, 2.6, 6.6, 3, 3.4, gold, 1.3);
    if (S.wa) spark(g, 3.2, -29, 2.4, '#fff0b0');
  }
});



hero('davinci', { beard: 'white', grip: 'long', repl: 1,
  hat: function (g, S) {
    shapes(g, [[16.4, 14, 14.6, 26, 15.6, 36, 19, 37.6, 21.4, 32, 22.6, 22], [43.8, 15, 46.4, 22, 46.2, 31, 44.6, 33, 44, 26]], S._hc);
    if (S.wa) { shape(g, [23, 7.6, 15, 1.6, 5, -2.6, 8.6, 3.6, 17.6, 9.6], '#f4f0e8'); curve(g, 21.6, 7.6, 14, 4, 6.6, -1, '#b0a898', 0.6); }      // 각성: 베레의 흰 깃
    shape(g, [13.6, 15, 14.6, 8, 22, 3.4, 33, 2.2, 42, 4.6, 47.4, 10, 46.6, 15.6, 38, 13.2, 29, 12.8, 20, 15.6], '#6a2e3a');      // 기운 베레
    line(g, [15.6, 14.8, 30, 11.8, 46, 14.6], '#3a1a22', 1.3); dot(g, 30, 3.6, 1.1, '#3a1a22');
    arcs(g, [[30, 21.6, 32.6, 20, 35.4, 22.4], [38, 22.4, 40.6, 20, 43.2, 21.6]], white, 1.5);      // 짙은 흰 눈썹
  },
  back: function (g, S) {
    var b = '#6a4a2a';
    if (S.wa) shapes(g, [[29, 22, 8, 2, 9, 9, 5, 13, 12, 14, 12, 20, 19, 19.6, 21, 25], [33, 22, 54, 2, 53, 9, 57, 13, 50, 14, 50, 20, 43, 19.6, 41, 25]], '#c8a070');      // 각성: 윗날개
    shapes(g, [[28, 28, 4, 12, 5.6, 19.6, 2.6, 25, 9.6, 25, 8.6, 31, 16, 30, 16.6, 35, 24, 34], [34, 28, 58, 12, 56.4, 19.6, 59.4, 25, 52.4, 25, 53.4, 31, 46, 30, 45.4, 35, 38, 34]], '#d8c8a0');      // 천을 댄 날개
    seg(g, [[28, 28, 4, 12], [34, 28, 58, 12]], b, 1.1); seg(g, [[26, 29, 9.6, 25], [26, 30, 16, 30], [36, 29, 52.4, 25], [36, 30, 46, 30]], b, 0.6);
  },
  front: function (g) { seg(g, [[24, 38.6, 38, 46.4], [38, 38.6, 24, 46.4]], wood, 1.5); dot(g, 31, 42.5, 1.3, gold); },      // 날틀 멜빵
  prop: function (g, S) {
    pole(g, wood, 10, -26); rod(g, [[0, -25.2, 0, -28.4]], gold, 2.4);
    shape(g, [-2.4, -28.6, -2.6, -32, 0, -38.6, 2.6, -32, 2.4, -28.6], '#5a3a26');      // 붓털
    flats(g, [[-1.8, -33, 0, -38, 1.8, -33]], S.wa ? gold : '#c8402a');
    if (S.wa) { curve(g, 2, -36, 9, -40, 12, -33, gold, 1.4); dot(g, 12.4, -31.6, 1.1, gold); }
  }
});

hero('honggildong', { grip: 'sword', repl: 1, wpal: { a: '#b8323a', A: '#7a1e26', b: '#e8c050' },
  hat: function (g, S) {
    shape(g, [16.4, 14, 15.6, 27, 20.6, 29.6, 22.6, 19], S._hc); cap(g, S._hc, [44.6, 16, 31, 13, 23, 16.6], 22);
    if (S.wa) {
      shape(g, [21.6, 16.6, 22, 8, 40, 6.6, 41, 15], black);      // 면류관: 관 몸 · 위의 평평한 판 · 앞뒤의 구슬 줄
      shape(g, [13.6, 6.6, 48.4, 3, 49.4, 5.6, 14.6, 9.6], black); line(g, [14.2, 8.2, 48.8, 4.4], gold, 0.9);
      seg(g, [[46.6, 5.6, 46.6, 14.6], [43, 6, 43, 13.4], [16.6, 9.4, 16.6, 18.6]], '#8a8478', 0.5);
      dots(g, [[46.6, 8], [43, 8.4], [16.6, 11.8]], 0.9, red); dots(g, [[46.6, 10.6], [43, 11], [16.6, 14.4]], 0.9, white); dots(g, [[46.6, 14.6], [43, 13.4], [16.6, 18.6]], 0.9, '#3a6ab0');
      rod(g, [[18.6, 12.6, 44.6, 10.6]], gold, 1);      // 금비녀
      return;
    }
    shape(g, [24.6, 14, 25, 6.4, 28, 4, 34, 4, 37, 6.4, 37.4, 14], straw);      // 초립의 모자집
    oval(g, 31, 14.6, 15.6, 3.2, straw); line(g, [25, 11.4, 37.2, 11.4], black, 1.4); curve(g, 16.6, 15.6, 31, 18.6, 45.6, 15.6, '#a88a3a', 0.6);
    beads(g, 19.6, 17.6, 19, 30, 26, 36.4, '#e8a030', 0.8);      // 구슬 갓끈
  },
  back: function (g, S) {
    shape(g, [21, 30, 14, 34, 9.6, 44, 8.6, 52, 12.6, 53.6, 15, 45, 19, 38, 23, 34], S._hc || black);      // 길게 땋은 머리
    seg(g, [[16.6, 34, 13, 39], [13.6, 40, 11, 45.6]], '#4a4450', 0.7);
    shape(g, [8.6, 51, 12.8, 52.6, 13.6, 59, 10.6, 56.6, 7.6, 59.4], red);      // 붉은 댕기
  },
  front: function (g) {
    line(g, [26.6, 37.8, 32, 43.6, 37.4, 37.8], white, 1.3);
    line(g, [21.6, 48.4, 40.6, 48.4], red, 2.4); seg(g, [[26, 49, 24.6, 54.6], [27.4, 49, 28, 53.6]], red, 1.5);      // 붉은 띠와 늘어진 끝
  },
  prop: function (g, S) {
    saber(g, 25, 1.25, steel, 1.4); curve(g, 0.7, -5, 0.4, -14, -0.6, -23, white, 0.6);
    hilt(g, 2.2, gold, 5, '#2a2228'); oval(g, 0, -3, 2.5, 1.2, gold);
    curve(g, 0, 5, -3.4, 7.6, -2.4, 11.6, red, 1.3); dot(g, -2.4, 12, 1, red);      // 붉은 술
    if (S.wa) { flats(g, [[3, -20, 8.6, -22, 9.6, -12, 4, -10]], '#f0d860'); line(g, [5, -19.6, 7.6, -18, 5.4, -16, 8, -14.4, 6.4, -12.6], red, 0.8); }      // 각성: 칼끝에 붙인 부적
  }
});



hero('yisunsin', { cape: 1, beard: 'goatee', grip: 'sword', repl: 1,
  hat: function (g, S) {
    if (S.wa) {
      shape(g, [15.6, 17, 12, 33, 20.6, 36.4, 22.8, 22], '#8a2e24'); dots(g, [[16, 22.6], [18.6, 27.6], [15.6, 31.6], [19.6, 33]], 0.7, gold);      // 붉은 드림과 금빛 못
      shape(g, [31, 6.6, 26.6, 5, 24, 8.6, 28.6, 8.6, 31, 9.6, 33.4, 8.6, 38, 8.6, 35.4, 5], red);      // 붉은 삭모
      dome(g, '#3a3f4e', 6.4); seg(g, [[31, 7, 31, 15.4], [24, 9, 23, 17], [38, 9, 39, 16.6]], gold, 0.8);
      shape(g, [26.6, 16.4, 46.6, 15.6, 50.4, 18.6, 46.6, 19.6, 27.6, 20], '#2a2e3a'); line(g, [27.6, 16.8, 46.6, 16], gold, 1);      // 차양
      rod(g, [[31, 6.6, 31, 1], [28.2, 1, 28.2, 3.8, 33.8, 3.8, 33.8, 1]], gold, 1.1);      // 삼지창 꼭지
      return;
    }
    side(g, S._hc);
    shape(g, [31, 5, 26, 2.4, 20.6, 4, 18.6, 9.6, 23.6, 8, 28.6, 7.6], red);      // 붉은 술
    shape(g, [22, 15, 22.6, 8.4, 26.6, 4.8, 35.4, 4.8, 39.4, 8.4, 40, 15], black);      // 전립의 모자집
    curve(g, 22.6, 11.6, 31, 9.6, 39.6, 11.6, red, 1.2);
    oval(g, 31, 15.4, 18.6, 3.5, black);      // 넓은 챙
    arcs2(g, [[33, 5.6, 40, 0.6, 46.6, 2.6]], '#4a9a6a', 1.2); dot(g, 46.2, 2.6, 1.4, '#3a6ab0');      // 공작 깃
    dot(g, 31, 5, 1.3, gold); beads(g, 18.6, 18.4, 18.4, 31, 26.6, 36.6, '#e8a030', 0.75);      // 구슬 끈
  },
  front: function (g) {
    dots(g, [[25, 42.2], [29, 42.2], [33, 42.2], [27, 44.8], [31, 44.8], [35, 44.8]], 0.7, gold);      // 금빛 못
    line(g, [21.6, 48.4, 40.6, 48.4], '#2a4a8a', 2.6); line(g, [25, 49.6, 23.6, 54], '#2a4a8a', 1.5);
    rod(g, [[23, 51, 17.4, 43.6]], '#8a5a36', 1.1); line(g, [17.4, 43.6, 14.6, 47], red, 1.1); line(g, [17.4, 43.6, 16.4, 48.6], '#3a6ab0', 1.1);      // 허리의 등채
  },
  prop: function (g, S) {
    var n = S.wa ? 36 : 33;
    saber(g, n, 1.35, steel, 1.6); curve(g, 0.8, -5, 0.5, -n * 0.55, -0.8, -n + 3, white, 0.6);
    if (S.wa) curve(g, -0.4, -6, -1, -n * 0.55, -1.6, -n + 4, gold, 0.6);
    rod(g, [[0, -1.6, 0, 8.4]], red, 1.6); seg(g, [[-0.8, 1, 0.8, 1], [-0.8, 3.6, 0.8, 3.6], [-0.8, 6.2, 0.8, 6.2]], gold, 0.6);      // 두 손으로 쥐는 긴 자루
    oval(g, 0, -3, 2.9, 1.3, gold);
    if (S.wa) { curve(g, 0, 8.6, -4, 11, -3, 16, '#3a6ab0', 1.4); dot(g, -3, 16.4, 1.1, '#3a6ab0'); }
  }
});

hero('jangbogo', { beard: 'full', grip: 'long', repl: 1,
  hat: function (g, S) {
    oval(g, 30.6, 7, 4, 3.8, S._hc);      // 상투
    if (S.wa) { shape(g, [26, 9.6, 25.6, 3, 28.4, 5.6, 30.6, 1.4, 32.8, 5.6, 35.6, 3, 35.2, 9.6], gold); dot(g, 30.6, 7, 1, jade); }
    else line(g, [26.8, 9.6, 34.4, 9.6], '#2f6ab0', 1.8);
    cap(g, S._hc, [44.6, 15.6, 31, 12.6, 23, 16.6], 24);
    band(g, '#2f6ab0'); tails(g, '#2f6ab0'); dot(g, 37.6, 15.6, 1.2, S.wa ? gold : jade); brows(g, 1.2);
  },
  back: function (g, S) {
    var c = '#4a5266';
    seg(g, [[11, 21, 11, 44], [6, 24.6, 16, 24.6]], ink, 3.2); line(g, [11, 21, 11, 44], c, 2); line(g, [6, 24.6, 16, 24.6], wood, 1.6);      // 닻
    rings2(g, [[11, 18.6, 2.3]], c, 1.3); arcs2(g, [[2.6, 37, 11, 50, 19.6, 38.6]], c, 2.2);
    shapes(g, [[0.6, 39, 2.4, 33.6, 5.4, 38], [21.6, 40.6, 20.4, 35, 17, 39]], c);
    if (S.wa) { ovals(g, [[13, 58.6, 7, 3.2], [51, 58.6, 8, 3.4]], '#d8ecf8'); curve(g, 45, 57, 51, 51, 57, 56, '#8fc8e8', 1); }      // 각성: 물보라
  },
  front: function (g) {
    rod(g, [[24, 38.6, 38, 46.4]], '#c8b07a', 1.3);      // 닻을 멘 밧줄
    arcs(g, [[24.6, 44, 27, 46.4, 29.4, 44], [33, 41, 35.4, 43.4, 37.6, 41]], '#1e3c52', 0.7);
    line(g, [21.6, 48.4, 40.6, 48.4], '#2a2228', 2.4); dot(g, 31, 48.4, 1.3, gold);
  },
  prop: function (g, S) {
    pole(g, '#4a3424', 12, -30);
    if (S.wa) { shapes(g, [-4.4, 0, 4.4].map(function (x) { var u = x ? 0 : 3.4; return [x - 1, -29, x - 1, -35 - u, x, -38 - u, x + 1, -35 - u, x + 1, -29]; }), gold); rod(g, [[-4.4, -29, 4.4, -29]], gold, 1.6); }      // 금 삼지창
    else shapes(g, [[-2, -29, 0, -39, 2, -29, 0, -27], [-2.4, -27.4, -6.4, -30.6, -5.6, -26.4, -2, -25.4]], steel);      // 갈고리 달린 창날
    shape(g, [0.6, -24.6, 12, -23, 8.6, -20, 11.6, -17, 0.6, -17.4], '#2f6ab0'); line(g, [2, -21.6, 9, -20.4], white, 0.7);      // 푸른 깃
  }
});



hero('guanyu', { cape: 1, grip: 'long', repl: 1,
  hat: function (g, S) {
    if (S.wa) {
      shape(g, [15.6, 17, 13.6, 30, 20.4, 33, 22.6, 21], '#2e6a3e');
      seg(g, [[19, 6.6, 15, 3.6], [43, 6.6, 47, 3.6], [31, 5, 31, 1.6]], gold, 1);
      dome(g, '#d8b450', 5.4); rim(g, '#2e6a3e', 2);
      ovals(g, [[15, 2.6, 2.6, 2.6], [47, 2.6, 2.6, 2.6], [31, 2.6, 3.2, 2.8]], red);      // 붉은 방울 셋
      shape(g, [27, 15, 28.6, 9.6, 31, 12, 33.4, 9.6, 35, 15], '#fff0b0');
    } else {
      shape(g, [16.8, 21, 15.6, 5.4, 31, 4.4, 46.6, 5.4, 45.8, 19.4, 31, 14.4], '#2e6a3e');      // 풀빛 두건
      shape(g, [17, 16, 10.6, 19, 9, 26, 12.6, 23.6, 17.4, 20], '#2e6a3e');
      curve(g, 19.6, 17.6, 31, 12.4, 43.6, 15.8, gold, 1.1); oval(g, 37, 9, 2.4, 2.4, red); line(g, [24, 6.6, 23, 15], '#1c4428', 0.6);
    }
    seg(g, [[29.6, 20.4, 35.2, 22.8], [38, 22.8, 43.4, 20.2]], ink, 1.6);      // 치켜 올라간 눈썹
  },
  face: function (g, S, hc) {
    shape(g, [23.6, 27, 25.8, 30, 27.6, 43, 24.6, 37], hc);      // 귀밑 수염
    shape(g, [26.4, 30, 33, 33.8, 43.6, 29.2, 43.4, 39, 40.4, 50, 37, S.wa ? 59 : 56.6, 33.4, 51, 29, 42], hc);      // 긴 수염
    arcs2(g, [[35, 30.4, 30.4, 37, 29.4, 47.6], [42.6, 30.2, 46, 37, 44.6, 46]], hc, 1.3);      // 늘어진 콧수염
    arcs(g, [[34, 37, 35.6, 44, 36.4, 52], [39, 37, 39.4, 43, 38, 51]], '#4a4450', 0.5); line(g, [36, 32.4, 39.6, 32.2], '#5a3a3a', 0.6);
  },
  front: function (g) {
    shape(g, [34.6, 38.4, 40, 38.4, 40.4, 46.6, 37.6, 46.6], '#d8b450'); arcs(g, [[35.6, 41.4, 37.6, 43, 39.6, 41.4], [37, 44, 38.6, 45.6, 40, 44]], '#7a5a1e', 0.6);      // 한쪽 가슴의 금 갑옷
    line(g, [21.6, 48.4, 40.6, 48.4], '#8a2a1e', 2.6); dot(g, 26, 48.4, 1.4, gold);
  },
  prop: function (g, S) {
    pole(g, '#3a2a22', 13, -22, 1.8); line(g, [0, 13.4, 0, 15.6], gold, 1.6);
    shape(g, [-1.2, -21.6, -1.6, -27, -4.6, -28.6, -1.6, -30.6, -0.6, -36, 3, -42, 8, -38, 9.4, -31, 6, -24.6, 1.2, -21.6], S.wa ? '#e8f0e8' : steel);      // 언월도
    curve(g, 4, -39.6, 8.4, -32, 4.6, -24.6, S.wa ? '#5ad0a0' : white, S.wa ? 1.1 : 0.6);
    oval(g, 0, -21.4, 2.3, 1.7, gold); shape(g, [1.6, -20, 5.6, -17, 4.6, -11.6, 1.2, -15.6], red);      // 금 목과 붉은 술
    if (S.wa) arcs(g, [[-2, -8, 3.6, -11, -2, -14], [-2, -14, 3.6, -17, -1.6, -19.6]], '#5ad0a0', 1);      // 각성: 자루를 감은 푸른 기운
  }
});

hero('zhaoyun', { cape: 1, grip: 'long', repl: 1,
  hat: function (g, S) {
    if (S.wa) {
      var h = '#5a8ad0'; arcs(g, [[21, 10, 11, 9, 7, 1], [41, 9, 50, 8, 53.6, 1]], ink, 3.4); seg(g, [[12.6, 7.4, 9, 9.6], [48.6, 6.6, 52.6, 8.6]], ink, 2.8);
      arcs(g, [[21, 10, 11, 9, 7, 1], [41, 9, 50, 8, 53.6, 1]], h, 2.1); seg(g, [[12.6, 7.4, 9, 9.6], [48.6, 6.6, 52.6, 8.6]], h, 1.5);      // 가지 친 푸른 용 뿔
      shape(g, [31, 3.6, 25, 0.8, 18, 3, 13.6, 9, 19.6, 6.6, 26, 6], red);
      nape(g, '#b8c0d0', h); dome(g, '#e8eaf0', 5.4); rim(g, h, 1.8);
      shape(g, [28.6, 15, 31, 7.6, 33.4, 15], h); dot(g, 31, 13.4, 1, white);
      return;
    }
    shape(g, [30.6, 3.6, 24, 0.6, 16.6, 2.6, 11, 8.6, 17.6, 6.4, 25, 5.8], red);      // 관의 긴 붉은 술
    oval(g, 30.6, 7, 3.8, 3.6, S._hc); shape(g, [27, 9.4, 27.6, 3.4, 30.6, 5.6, 33.6, 3.4, 34.2, 9.4], '#e8eaf0');      // 상투와 은관
    cap(g, S._hc, [44.6, 17, 41, 14, 37.6, 18.6, 34, 13.6, 30, 18.6, 26.6, 14.6, 23.6, 22], 26);
    shapes(g, [[43.6, 15, 46.8, 21, 45.8, 31, 44, 24], [16, 20, 14.6, 33, 18, 33, 21, 22]], S._hc);      // 옆으로 내린 머리
    band(g, '#e8eaf0'); dot(g, 37, 15.6, 1.3, '#5a8ad0'); shape(g, [17.4, 18.4, 9, 18, 3.6, 22.6, 9, 22, 17.6, 20.8], white);
  },
  front: function (g, S) {
    rod(g, [[23, 38.6, 37.6, 46.4]], '#5a8ad0', 1.3);
    var h = backHand(S), x = h[0] + 4.6, y = h[1] - 2.6;
    shape(g, [x - 4.6, y - 1.6, x - 1, y - 4.4, x + 4, y - 3, x + 5, y + 1.6, x + 1.6, y + 4, x - 3.6, y + 3], '#f0e8d8'); line(g, [x - 4, y + 1.4, x + 4.4, y - 0.6], '#5a8ad0', 1.1);      // 뒷팔로 안은 강보
    T.part(g, A.el(x + 0.6, y - 3.4, 2.3, 2.1), S.C('s'), { sd: 0.5, hl: 0.3, ln: 0.6 }); curve(g, x - 1.2, y - 4.6, x + 0.6, y - 6.4, x + 2.6, y - 4.6, ink, 1); dots(g, [[x - 0.2, y - 3.2], [x + 1.6, y - 3.2]], 0.35, ink);      // 아기 얼굴
    line(g, [21.6, 48.4, 40.6, 48.4], '#5a8ad0', 2.2);
  },
  prop: function (g, S) {
    pole(g, '#e0e4ee', 13, -28, 1.7);
    shape(g, [-2.2, -28, -1.4, -35, 0, -41, 1.4, -35, 2.2, -28, 0, -26], S.wa ? '#f4fbff' : steel); line(g, [0, -29, 0, -38], '#8f99ab', 0.6);
    shape(g, [1.2, -26.4, 6.6, -24.6, 5.6, -17, 1.2, -21], red);      // 붉은 술
    if (S.wa) { arcs(g, [[-2.4, -6, 4, -9.6, -2.4, -13], [-2.4, -13, 4, -16.6, -2, -20]], sky, 1.1); spark(g, 0, -42, 2.4, sky); }
  }
});

hero('leonidas', { cape: 1, beard: 'full', grip: 'long', repl: 1,
  hat: function (g, S) {
    shape(g, [42, 8, 36, 1, 26, 0.4, 16, 4, 9.6, 13, 10.6, 23, 15.6, 13.6, 21.6, 8, 29.6, 6, 36.6, 8.6], '#b8282e');      // 붉은 갈기
    curve(g, 15.6, 13.6, 24, 5.6, 37, 8, '#f0ece2', 1.1);
    if (S.wa) {
      shape(g, [15.4, 33, 16, 12, 22, 6.6, 31, 5, 40, 6.6, 46, 12, 46.6, 25, 45, 35.4, 39.6, 37.6, 30, 37.6, 22, 36], bronze);      // 얼굴을 덮은 투구
      shapes(g, [[29.6, 24.8, 33, 23.2, 35.8, 25.6, 33, 28], [38.4, 25.4, 40.8, 23.2, 43.8, 24.6, 41, 27.8], [36, 29, 38.2, 29, 38.8, 37.4, 35.4, 37.4]], '#2a1e16');
      dots(g, [[33, 25.8, 1], [41, 25.4, 0.9]], 1, '#fff0a0'); line(g, [31, 6, 31, 21], '#8a5a1e', 0.6); curve(g, 17, 20, 31, 16, 46, 19, '#8a5a1e', 0.7);
      return;
    }
    shape(g, [15.4, 22, 16, 12, 22, 6.6, 31, 5, 40, 6.6, 46, 11, 50, 14.6, 46.6, 18.4, 31, 15.8, 22.6, 17.8, 22.6, 23], bronze);      // 젖혀 쓴 투구
    shape(g, [36.6, 11.6, 41, 10.2, 45, 12.6, 41, 14], '#2a1e16'); line(g, [31, 6, 31, 15], '#8a5a1e', 0.6); brows(g, 1.2);
  },
  front: function (g, S) {
    arcs(g, [[27, 41.6, 30.6, 44.4, 33.6, 41.6], [33.6, 41.6, 36, 44, 38, 41.6]], '#7a5224', 0.8);
    var h = backHand(S), x = h[0] - 0.6, y = h[1] - 1.6;
    oval(g, x, y, 7.8, 8.6, bronze); rings(g, [[x, y, 5.6, 6.4]], '#8a5a1e', 0.8); oval(g, x, y, 2, 2.2, '#e8c878');      // 둥근 청동 방패
    if (S.wa) { var ar = [[x - 3, y - 3, x - 10, y - 9], [x + 1.6, y + 3, x - 5, y + 10.6]]; rod(g, ar, '#c8b07a', 0.8); seg(g, ar.map(function (p) { return [p[2] + 1.6, p[3] - 1.8, p[2], p[3], p[2] - 1.8, p[3] + 1.4]; }), white, 1.2); }      // 각성: 방패에 박힌 화살
  },
  prop: function (g, S) {
    pole(g, wood, 11, -30); shape(g, [-1.2, 11, 0, 16.6, 1.2, 11], bronze);
    shape(g, [-2.4, -29, 0, -40, 2.4, -29, 0, -27], S.wa ? '#f0d878' : bronze); line(g, [0, -29.6, 0, -37], '#8a5a1e', 0.6); line(g, [-1.6, -26.6, 1.6, -26.6], '#e8c878', 1.6);
    if (S.wa) spark(g, 0, -41, 2.4, '#fff0b0');
  }
});



hero('genghis', { grip: 'bow', repl: 1,
  hat: function (g, S) {
    rings2(g, [[19, 30.4, 2.6, 3.4]], S._hc, 1.5);      // 귀 뒤의 땋아 올린 머리
    if (S.wa) {
      var wf = '#6a7a9a';
      shape(g, [17, 15, 11.6, 28, 14.6, 36, 20, 32.6, 22.6, 20], wf);
      shapes(g, [[20.6, 9, 18.6, 0.8, 25.6, 5.8], [34.6, 5.8, 39.4, 0.4, 41.8, 7.6]], wf);      // 늑대 귀
      shape(g, [15, 18.6, 15.6, 10.6, 21, 5.8, 31, 4.2, 40, 5.8, 46, 9.6, 52.4, 13, 52, 16.6, 46.4, 18, 31, 15.6], wf);      // 늑대 머리
      shapes(g, [[41, 17.2, 42.2, 20.4, 43.4, 17.4], [46, 17.6, 47, 20, 48.2, 17.2]], white);
      dot(g, 40.4, 11.6, 1.3, '#f0d040'); dots(g, [[40.6, 11.6, 0.5], [51.6, 14, 1.2]], 1, ink); line(g, [22, 16.8, 38, 15.6], '#c8d0e0', 0.8);
      return;
    }
    shape(g, [17, 15, 13.6, 27, 18, 29.8, 21.6, 19], '#3a5a8a');
    shape(g, [20, 14, 23.6, 6.6, 31.4, 2.4, 39, 6.6, 42.6, 14], '#3a5a8a'); seg(g, [[31.4, 3.6, 31, 12], [25.6, 7.6, 24.6, 13], [37, 7.6, 38, 13]], gold, 0.65);
    shape(g, [15, 18.4, 16, 12.4, 31, 9.8, 46, 12, 47, 17.6, 43, 16, 39.6, 17.8, 36, 15.6, 32, 17.4, 28, 15.8, 24, 18.2, 20, 16.6], '#b89a72');      // 털 테
    oval(g, 31.4, 2.6, 1.7, 1.7, red);
  },
  face: function (g, S, hc) {
    arcs(g, [[37.4, 30.4, 33, 31, 31.4, 36.4], [39.6, 30.4, 44.4, 31, 45.4, 36]], hc, 1.2);      // 가늘게 늘어진 콧수염
    shape(g, [35.6, 34.8, 39.8, 34.6, 38.6, 40.6, 37.2, 42.6, 36, 39.6], hc);
  },
  back: function (g, S) {
    rod(g, [[11, 60, 11, 4]], wood, 1.5);
    shape(g, [6.6, 7, 15.4, 7, 16.6, 18, 14, 16.6, 12.6, 20, 11, 16.8, 9.4, 20, 8, 16.6, 5.4, 18], S.wa ? '#26222c' : '#e8e2d0');      // 말총 깃대
    oval(g, 11, 6.6, 5, 1.5, gold); shape(g, [11, 0.4, 9.4, 5, 12.6, 5], gold);
  },
  front: function (g) {
    seg(g, [[26, 37.8, 36.4, 46.4], [36.4, 37.8, 33, 41]], gold, 1.2);      // 여민 깃
    line(g, [21.6, 48.4, 40.6, 48.4], '#3a5a8a', 2.6); dot(g, 31, 48.4, 1.4, gold);
  },
  prop: function (g, S) {
    g.translate(2.6, 0); line(g, [-2.8, -17.6, -2.8, 17.6], 'rgba(235,228,210,.95)', 0.55);
    bow(g, 15, 9.6, S.wa ? '#2a3a5a' : '#3a2a22'); rod(g, [[-0.2, -14.6, -3, -18], [-0.2, 14.6, -3, 18]], gold, 1.2);      // 젖혀진 활고자
    line(g, [5.6, -3, 5.6, 3], red, 2.4);
  }
});

hero('robinhood', { beard: 'goatee', grip: 'bow', repl: 1,
  hat: function (g, S) {
    shape(g, [15.6, 15, 15, 29, 18.6, 32, 22, 28.6, 22.6, 19], S._hc); shape(g, [23.6, 17, 27, 21.6, 31, 17.6, 35, 21, 39, 17.6, 43, 20.6, 45.6, 16, 31, 13], S._hc);
    shape(g, [25, 8.6, 15, 1.4, 8.6, 2.6, 16.6, 5.4, 21.6, 10.6], red); line(g, [23, 8.6, 11, 2.6], '#8a1e1c', 0.6);      // 붉은 깃털
    shape(g, [14.6, 17.8, 17, 8, 25, 3.6, 34, 4.6, 41, 9, 55.4, 13.8, 44, 16.8, 31, 14.8, 20, 18.8], '#3a7a3a');      // 앞이 뾰족한 모자
    line(g, [15.6, 16.8, 31, 13.2, 44, 15.2, 54, 13.8], '#245224', 1.2);
    if (S.wa) ovals(g, [[21, 14.6, 3, 1.7, -0.5], [27, 12.6, 3, 1.7, 0.3], [33.6, 12.4, 3, 1.7, -0.3], [40, 13.6, 3, 1.7, 0.5]], '#8ac04a');      // 각성: 떡갈잎 관
  },
  back: function (g, S) {
    shape(g, [9.6, 23, 16.4, 20.6, 21, 40, 14.6, 42.6], '#8a5a36'); line(g, [10.4, 26, 17, 23.6], '#5e3a22', 0.8);      // 화살통
    var ar = [[11, 22.6, 7, 10], [13, 21.8, 11.6, 9], [15, 21, 15.6, 9.6]]; rod(g, ar, '#c8b07a', 0.7);
    shapes(g, ar.map(function (p) { return [p[2] - 1.8, p[3] + 4, p[2], p[3] - 1.4, p[2] + 1.8, p[3] + 4]; }), S.wa ? gold : white);      // 화살 깃
  },
  front: function (g) {
    shape(g, [21, 37.6, 41, 37.6, 42, 41, 39, 43.6, 36, 41, 33.6, 44, 31, 41, 28.4, 44, 26, 41, 23, 43.6, 20, 41], '#2e5e2e');      // 톱니 깃 어깨 덮개
    line(g, [24, 39, 37, 46.6], '#8a5a36', 1.4); line(g, [21.6, 48.4, 40.6, 48.4], '#5e3a22', 2.4); dot(g, 31, 48.4, 1.3, gold);
  },
  prop: function (g, S) {
    line(g, [-0.5, -22, -0.5, 22], 'rgba(235,228,210,.95)', 0.55); bow(g, 23, 8, '#9a7044'); line(g, [4.4, -3, 4.4, 3], '#5e3a22', 2.4);
    if (S.wa) { rod(g, [[-3, 0, 15, 0]], gold, 1); shape(g, [14, -1.8, 18.6, 0, 14, 1.8], gold); seg(g, [[-1, -1.8, -3, 0, -1, 1.8]], gold, 1); }      // 각성: 메긴 금 화살
  }
});

hero('jangyeongsil', { beard: 'short', grip: 'sword', repl: 1,
  hat: function (g, S) {
    side(g, S._hc); samo(g, '#4a4450');
    if (S.wa) { seg(g, [[50.2, 3, 53.8, 3], [52, 1.2, 52, 4.8], [7.6, 3.6, 10.4, 3.6], [9, 2.2, 9, 5]], '#fff0b0', 0.9); dots(g, [[52, 3], [9, 3.6]], 0.6, white); }
  },
  back: function (g, S) {
    var x = 9.6, y = 21, r = S.wa ? 8.6 : 7.4, c = '#d8b450';
    rod(g, [[x, y + r, x, 46], [x - 3.6, 46, x + 3.6, 46]], wood, 1.5);      // 받침대
    rings2(g, [[x, y, r]], c, 1.4);
    g.save(); g.translate(x, y); g.rotate(-0.5); rings2(g, [[0, 0, r, r * 0.36]], c, 1.1); g.rotate(1.2); rings(g, [[0, 0, r, r * 0.3]], c, 0.9); g.restore();      // 혼천의의 고리
    line(g, [x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7], '#8a6a2a', 0.8); dot(g, x, y, 1.5, S.wa ? sky : '#3a6ab0');
    if (S.wa) dots(g, [[x - r - 0.6, y - 4], [x + 3, y - r - 1.6], [x - 4, y + r + 1.6]], 0.9, white);
  },
  front: function (g) {
    line(g, [26.6, 37.8, 32, 43.6, 37.4, 37.8], white, 1.3);
    line(g, [21.6, 48.4, 40.6, 48.4], '#2a2228', 2.6); dots(g, [[25, 48.4], [29, 48.4], [33, 48.4], [37, 48.4]], 0.8, gold);      // 띠돈
  },
  prop: function (g, S) {
    var xs = S.wa ? [-3.4, -1.7, 0, 1.7, 3.4] : [-2.4, 0, 2.4];
    rod(g, xs.map(function (x) { return [x, -11, x, -25]; }), '#c8b07a', 0.7); seg(g, xs.map(function (x) { return [x, -17, x, -22]; }), '#e8dcc0', 1.7);      // 약통을 단 화살
    shapes(g, xs.map(function (x) { return [x - 1, -24.6, x, -28, x + 1, -24.6]; }), steel);
    if (S.wa) { dots(g, xs.map(function (x) { return [x, -15.6]; }), 1.2, '#ffb040'); dots(g, xs.map(function (x) { return [x, -14.4]; }), 0.6, '#fff0a0'); }      // 각성: 붙은 불
    shape(g, [-4.4, -1.6, 4.4, -1.6, 4.4, -12, -4.4, -12], '#8a6440'); seg(g, [[-4.4, -5, 4.4, -5], [-4.4, -8.6, 4.4, -8.6]], '#5e3a22', 0.7);      // 나무 틀
    rod(g, [[0, -1.6, 0, 4.8]], wood, 1.5);
  }
});



hero('sunwukong', { grip: 'staff', wpal: { a: '#e2b848', A: '#a87a24', b: '#c8302e', q: '#c8302e', Q: '#8a1e1c' },
  hat: function (g, S) {
    var f = S._hc;
    if (S.wa) { arcs2(g, [[29, 8, 16, -3, 3, 10], [33, 8, 22, 0, 7, 19]], '#c8702a', 1.8); dots(g, [[19.6, 3.6], [10.6, 4], [16, 8.6], [10, 14.6]], 0.8, '#3a2a22'); }      // 긴 꿩 깃 둘
    spikes(g, f, [[18.6, 31, 12.6, 34.6, 3], [18, 25, 11.6, 25.6, 3], [44.6, 29, 49.6, 32, 2.4]]);      // 볼 털
    cap(g, f, [45, 22, 43, 15.6, 39.6, 13.8, 36, 18.4, 32.6, 13.6, 28, 14.6, 25, 19.6, 24, 26], 30);      // 가운데가 내려온 털 머리
    band(g, gold); arcs2(g, [[33, 15.6, 36, 10.4, 39.6, 15.4]], gold, 1.2);      // 금 머리테
    if (S.wa) { shape(g, [27, 9.6, 26.6, 4.4, 29, 6.4, 31, 2.6, 33, 6.4, 35.4, 4.4, 35, 9.6], gold); dot(g, 31, 7.4, 1, red); eyes(g, '#f0c020', 1.3); }
  },
  back: function (g, S) {
    arcs2(g, [[24, 52, 7, 56, 9, 43], [9, 43, 10, 38, 14, 40]], S._hc || '#c8803a', 2.4);      // 꼬리
    if (S.wa) shape(g, [10, 60.6, 13, 57.8, 18, 58.8, 22, 57.2, 27, 58.8, 31, 57.4, 35, 58.8, 40, 57.2, 44, 58.8, 49, 57.8, 52, 60.6, 49, 63.2, 13, 63.2], '#f4f6fa');      // 각성: 발밑의 구름
  },
  front: function (g) {
    shape(g, [20.6, 49.6, 41.6, 49.6, 42.6, 55.6, 37, 53.6, 31, 56.6, 25, 53.6, 19.6, 55.6], '#e8a030');      // 호랑이 가죽 치마
    seg(g, [[24, 50.4, 25, 53], [29, 50.4, 28.6, 54.6], [34, 50.4, 34.6, 54.4], [38.6, 50.4, 38, 53.4]], '#3a2a22', 1.1);
    shape(g, [25, 37.6, 38, 37.6, 36.4, 40.8, 31, 41.8, 29, 41.4, 27.6, 44.4, 24, 45.6, 26.4, 40.6], red);      // 붉은 목수건
  },
  prop: function (g, S) {
    var n = S.wa ? 34 : 29, cp = [[0, 14.8, 0, 11.6], [0, -n + 3.4, 0, -n + 0.2]];
    pole(g, '#c0302a', 15, -n, 2.2); seg(g, cp, ink, 4.4); seg(g, cp, gold, 3.2);      // 금테
    seg(g, [[-1.1, -6, 1.1, -6], [-1.1, -14, 1.1, -14]], gold, 1);
    if (S.wa) spark(g, 0, -n - 2.6, 2.6, '#fff0b0');
  }
});

hero('seosan', { beard: 'white', grip: function (S) { return S.wa ? 'sword' : 'long'; },
  hat: function (g, S) {
    T.part(g, A.el(20.4, 30, 1.8, 3.4), S.C('s'), { sd: 0.6, hl: 0.3, ln: 0.6 });      // 긴 귓불
    arcs2(g, [[35, 21.6, 29, 19.8, 26.4, 27.8], [38.4, 21.6, 44, 19.8, 46.8, 26.8]], white, 1.6);      // 길게 처진 흰 눈썹
    if (S.wa) {
      shape(g, [5.6, 18, 31, 2, 56.4, 17, 45, 19.6, 31, 20.4, 17, 20.4], straw);      // 삿갓
      seg(g, [[31, 3, 14, 18.6], [31, 3, 23.6, 19.6], [31, 3, 38.4, 19.6], [31, 3, 48, 18.4]], '#a88a3a', 0.6);
      curve(g, 12, 15.6, 31, 12.4, 50, 15, '#a88a3a', 0.6); curve(g, 20.6, 20, 20, 31, 26.6, 36.6, '#5a4a3a', 0.7);
    }
  },
  front: function (g) {
    shape(g, [22, 37.8, 29.6, 37.8, 40.6, 46.6, 40, 49.6, 33, 49.6], '#a8302a'); line(g, [23.6, 38.4, 35.6, 49], gold, 0.7);      // 어깨에서 비스듬히 내려온 붉은 가사
    beads(g, 24.6, 39, 31, 47.6, 37.6, 39, '#7a5034', 1.15); oval(g, 31, 44.6, 1.7, 1.7, '#c0404c');      // 굵은 염주
  },
  prop: function (g, S) {
    if (S.wa) { saber(g, 26, 1.3, steel, 1.2); curve(g, 0.7, -5, 0.4, -14, -0.4, -23, white, 0.6); hilt(g, 2.3, gold, 5, '#3a3040'); oval(g, 0, -3, 2.6, 1.2, gold); return; }
    pole(g, '#6a4a2a', 13, -27, 1.7); line(g, [0, -26, 0, -28], gold, 2.2);
    rings2(g, [[0, -31, 3.6]], gold, 1.4); rings2(g, [[-3.6, -29, 1.5], [3.6, -29, 1.5], [-2.4, -26.6, 1.5], [2.4, -26.6, 1.5]], gold, 0.9);      // 지팡이 머리의 큰 고리와 작은 고리들
  }
});



hero('heojun', { beard: 'short', grip: 'hold', repl: 1, wpal: { a: '#b8323a', A: '#7a1e26', b: '#e8c050' },
  hat: function (g, S) {
    side(g, S._hc);
    if (S.wa) { samo(g, gold); return; }      // 어의의 사모
    shape(g, [24.6, 15, 25, 5.6, 27.6, 3.4, 34.4, 3.4, 37, 5.6, 37.4, 15], black);      // 갓의 모자집
    g.save(); g.globalAlpha = 0.86; oval(g, 31, 15.4, 19.6, 3.2, '#1e1a22'); g.restore(); curve(g, 13, 15.6, 31, 19, 49, 15.6, '#4a4450', 0.6);
    line(g, [25, 12.6, 37.2, 12.6], '#4a4450', 0.9); beads(g, 19.6, 17.6, 19.4, 30, 26.6, 36.6, '#3a6ab0', 0.75);
  },
  back: function (g, S) {
    ovals(g, [[8.6, 18, 2, 5, -0.5], [13.6, 16, 2, 5, 0.2], [18, 19.6, 2, 5, 0.7]], '#5a9a4a');      // 약초 잎
    dots(g, [[11, 13.6, 1.2], [13.4, 12.6, 1.1]], 1.2, red);
    shape(g, [6.6, 23.6, 20.4, 22, 21, 43, 9, 45.6], '#b89a5a');      // 약초 망태
    seg(g, [[7.6, 28.8, 20.6, 27], [7.6, 34.4, 20.6, 32.6], [7.6, 39.8, 20.6, 38], [11, 23.6, 12, 44.4], [15.6, 23.6, 16.6, 44.4]], '#7a5e2a', 0.65);
  },
  front: function (g, S) {
    plain(g, S); line(g, [26.6, 37.8, 32, 43.6, 37.4, 37.8], white, 1.3); line(g, [24.6, 38.6, 25.6, 46.6], '#8a6a3a', 1.2);
    line(g, [21.6, 48.2, 40.6, 48.2], '#3a6ab0', 1.6); seg(g, [[28, 48.6, 26.6, 55], [29.4, 48.6, 30, 54]], '#3a6ab0', 1.1);      // 쪽빛 끈
  },
  prop: function (g, S) {
    g.save(); g.globalAlpha = 0.8; ovals(g, S.wa ? [[3, -11.6, 2.2, 1.8], [5.6, -15.6, 2.8, 2.2], [4, -20.6, 3.2, 2.4]] : [[3, -11.6, 2.2, 1.8], [5.6, -15.6, 2.8, 2.2]], S.wa ? '#ffe89a' : '#f0f0f0'); g.restore();      // 김
    rod(g, [[3.6, -3.6, 9.6, -5.6]], wood, 1.6);      // 손잡이
    oval(g, 0, -3.6, 5.2, 4.4, '#4a3a34'); shape(g, [-4, -7.4, 4, -7.4, 3, -9.6, -3, -9.6], '#e8dcc0'); line(g, [-3.6, -4, 3.6, -4], '#7a5e4a', 0.7);      // 약탕기와 종이 뚜껑
    if (S.wa) { line(g, [-1.6, -9.6, -3, -13.6], '#d8b07a', 1.2); dots(g, [[-3.4, -14.6, 1.1], [-1.6, -15, 0.9]], 1, red); }      // 각성: 산삼
  }
});

hero('nightingale', { grip: 'hold', repl: 1, pal: { q: '#3a4a6a', Q: '#26324a' },
  hat: function (g, S) {
    oval(g, 14.4, 23, 4, 4.8, S._hc);      // 뒤로 올린 머리
    cap(g, S._hc, [44.6, 20, 41.6, 15, 36.6, 13.4, 31, 17, 27, 21.6, 25, 28], 30); shape(g, [43.6, 15, 46.8, 21, 45.8, 28, 44, 23], S._hc);
    shape(g, [13.6, 21, 14.6, 10, 22, 4.6, 31, 3.6, 38.6, 5.6, 36.6, 10, 28, 11, 21.6, 15, 19.6, 22], '#f4f4f0');      // 흰 모자
    ovals(g, [[37, 7.8, 2.3, 2.1], [31.6, 9.6, 2.3, 2.1], [26, 11.6, 2.3, 2.1], [21.6, 15.2, 2.3, 2.1], [19.4, 20, 2.3, 2.1]], '#f4f4f0');      // 주름 단
    arcs2(g, [[19, 21, 18, 31, 24.6, 37]], '#f4f4f0', 1.5);      // 턱 끈
  },
  back: function (g, S) {
    if (!S.wa) return;
    shapes(g, [[23, 40, 8, 22, 2.6, 28, 7, 29.6, 3.6, 35, 9, 35.6, 6.6, 41, 13, 40.6, 20, 44.6], [39, 40, 54, 22, 59.4, 28, 55, 29.6, 58.4, 35, 53, 35.6, 55.4, 41, 49, 40.6, 42, 44.6]], '#f4f6fa');      // 각성: 흰 날개
    seg(g, [[21, 40, 8.6, 24], [41, 40, 53.4, 24]], '#b8c0d0', 0.7);
  },
  front: function (g, S) {
    plain(g, S); shape(g, [20.6, 37.6, 41.4, 37.6, 42, 42.4, 36.4, 41.4, 32, 45.6, 27.6, 41.4, 22, 42.4], '#3a4a6a');      // 남빛 어깨 덮개
    shape(g, [28.6, 37.6, 35.4, 37.6, 34, 40, 32, 41, 30, 40], white); dot(g, 32, 42.6, 1, '#c8a050');      // 흰 깃과 금빛 단추
    seg(g, [[26, 48.6, 26, 58], [36.6, 48.6, 37, 58]], '#b8bcc8', 0.6);      // 앞치마의 주름
  },
  prop: function (g, S) {
    var k = S.wa ? 2.7 : 1.6;      // 빛살
    seg(g, [[-5.4, 7.6, -2.2, 0], [5.4, 7.6, 2.2, 0], [-4.6, 2.6, -1.6, -1.6], [4.6, 2.6, 1.6, -1.6], [-4.6, 12.6, -1.6, 1.6], [4.6, 12.6, 1.6, 1.6]].map(function (p) { return [p[0], p[1], p[0] + p[2] * k, p[1] + p[3] * k]; }), '#ffe89a', S.wa ? 1.3 : 0.9);
    rings2(g, [[0, -0.6, 2.4]], '#c8a050', 1.1);      // 고리 손잡이
    shapes(g, [[-3.2, 3.4, -1.6, 1.4, 1.6, 1.4, 3.2, 3.4], [-4, 11.8, 4, 11.8, 3, 13.8, -3, 13.8]], '#c8a050'); shape(g, [-3.6, 3.6, 3.6, 3.6, 3, 11.6, -3, 11.6], '#f6cf6a');
    seg(g, [[-1.4, 4, -1.2, 11.4], [1.4, 4, 1.2, 11.4]], '#c8a050', 0.6); shape(g, [-1.1, 10.4, 0, 5.6, 1.1, 10.4], '#fff6d0');      // 금빛 살과 불꽃
  }
});



hero('sejong', { beard: 'short', grip: 'hold', repl: 1,
  hat: function (g, S) {
    side(g, S._hc);
    shapes(g, [[24.4, 9, 23.2, 2.4, 26.6, 0.6, 29.6, 3.4, 29.8, 9], [32.2, 9, 32.4, 3.4, 35.4, 0.6, 38.8, 2.4, 37.6, 9]], black);      // 뒤로 솟은 두 뿔
    shape(g, [18.6, 17.6, 18.6, 10, 22.6, 6.6, 31, 5.2, 39.4, 6.6, 43.4, 10, 43.4, 17, 31, 14], black);      // 익선관
    curve(g, 19.6, 13.6, 31, 9.8, 42.4, 13.4, S.wa ? gold : '#4a4450', S.wa ? 1 : 0.8);
    if (S.wa) { seg(g, [[49, 4.6, 54, 4.6, 54, 10], [52.6, 20, 55, 15.6, 57.4, 20], [5, 17, 5, 21.6, 10, 21.6]], gold, 1.35); rings(g, [[8.6, 7.6, 2.5]], gold, 1.3); }      // 각성: 떠오른 닿소리
  },
  front: function (g, S) {
    plain(g, S); line(g, [26.6, 37.8, 31.4, 42.6, 36, 37.8], white, 1.4);      // 흰 동정
    rod(g, [[21.6, 47.4, 41, 47.4]], jade, 2.4); dots(g, [[25, 47.4], [31.3, 47.4], [37.6, 47.4]], 0.8, gold);      // 옥 띠
    curve(g, 23, 52, 31, 54.6, 40, 52, gold, 0.7);
  },
  prop: function (g, S) {
    if (S.wa) {
      shapes(g, [[-7, -5, -0.4, -3.6, -0.4, 3, -7, 1.6], [7, -5, 0.4, -3.6, 0.4, 3, 7, 1.6]], '#f6f0dc');      // 펼친 책
      seg(g, [[-5.6, -3, -1.6, -2], [5.6, -3, 1.6, -2], [-5.6, -1, -1.6, 0], [5.6, -1, 1.6, 0]], '#8a7a5a', 0.5);
      line(g, [-7, 1.6, -0.4, 3, 0.4, 3, 7, 1.6], '#2f4f8a', 1.2); spark(g, 0, -8.6, 2.2, '#fff0b0');
      return;
    }
    shape(g, [-4.6, -5.6, 4.6, -5.6, 4.6, 3.6, -4.6, 3.6], '#d8c8a0'); shape(g, [0.6, -4.2, 3.4, -4.2, 3.4, 1, 0.6, 1], white);      // 실로 맨 책과 제목 띠
    seg(g, [[-4.6, -4, -3, -4], [-4.6, -1.9, -3, -1.9], [-4.6, 0.2, -3, 0.2], [-4.6, 2.2, -3, 2.2], [-3, -5.6, -3, 3.6]], red, 0.65);
  }
});

hero('zhugeliang', { grip: 'fan', repl: 1,
  hat: function (g, S) {
    var c = '#2a3650';
    side(g, S._hc); shape(g, [17.4, 13, 9.6, 17, 6.6, 27, 10.6, 24, 17.6, 18], c);      // 뒤로 늘어진 끈
    shape(g, [17.6, 18.4, 16.4, 8, 21, 2.6, 31, 1, 41, 2.6, 45.8, 8, 45.4, 17.4, 31, 13.6], c);      // 윤건
    seg(g, [[24, 15.6, 22.6, 4.6], [29, 14, 28.4, 2.2], [34, 14, 34.4, 2.2], [39.4, 15.2, 40.6, 4.4]], '#5a6e92', 0.8);
    curve(g, 18, 17.2, 31, 12.6, 45.4, 16.2, '#141a2a', 1.6); dot(g, 36.6, 13.6, 1.3, jade);
    if (S.wa) { seg(g, [[3, 15, 6.6, 10.4, 11, 8.6, 14.6, 4, 50, 3, 55.6, 5, 58, 10.6, 52.6, 12, 50, 3]], sky, 0.45); dots(g, [[3, 15], [6.6, 10.4], [11, 8.6], [14.6, 4, 1.5], [50, 3], [55.6, 5], [58, 10.6]], 1.1, '#fff8d0'); }      // 각성: 북두칠성
  },
  face: function (g, S, hc) {
    shape(g, [34.6, 34.4, 40, 34.2, 39.4, 45, 37.4, 53, 35.6, 45], hc);      // 긴 턱수염
    arcs2(g, [[36.4, 30.4, 31.6, 33, 30.8, 44.6], [40.2, 30.4, 44.8, 33, 44.4, 43.6]], hc, 1.1);      // 길게 늘어진 콧수염
  },
  front: function (g, S) {
    var c = '#2a3650'; plain(g, S);
    seg(g, [[25.6, 37.8, 33.6, 46.4], [37.4, 37.8, 30.6, 44]], c, 2.2);      // 여민 검은 깃
    line(g, [21.4, 47.4, 41.2, 47.4], c, 2.8); seg(g, [[27, 48, 26.4, 54], [22.6, 58.6, 40.4, 58.6]], c, 1.2); dot(g, 26.4, 55, 1.3, jade);      // 띠와 옥 노리개
  },
  prop: function (g, S) {
    if (S.wa) arcs(g, [[12, -8, 18, -17, 9, -26], [15, -4, 20, -11, 17, -19]], sky, 1.1);      // 각성: 바람
    rod(g, [[0, 3, 0, -5]], '#6a4a2a', 1.4);
    shape(g, [-1.6, -6, -9.6, -9.6, -12.6, -16, -9.4, -18.4, -7.4, -15.6, -6.6, -21, -3, -22, -2.6, -17.6, 0, -23.4, 2.6, -17.6, 3, -22, 6.6, -21, 7.4, -15.6, 9.4, -18.4, 12.6, -16, 9.6, -9.6, 1.6, -6], '#f4f0e6');      // 흰 깃 다섯을 편 부채
    seg(g, [[0, -7, -7.4, -15.6], [0, -7, -2.6, -17.6], [0, -7, 2.6, -17.6], [0, -7, 7.4, -15.6]], '#a8a08e', 0.6);
    dots(g, [[-10.6, -16], [-5, -20], [0, -21.6], [5, -20], [10.6, -16]], 0.9, '#4a4450');      // 깃 끝의 검은 점
    oval(g, 0, -5.6, 2.6, 2, '#2a3650'); dot(g, 0, -5.6, 0.9, jade);
  }
});



hero('dracula', { grip: 'hold', repl: 1,
  hat: function (g, S) {
    T.part(g, function (g) { T.poly(g, [22, 24.4, 15.4, 18.6, 19.6, 30]); }, S.C('s'), { sd: 0.6, hl: 0.3, ln: 0.65 });      // 뾰족한 귀
    cap(g, S._hc, [45.2, 21, 43, 15.4, 39, 14.2, 35.8, 20.4, 32.6, 14.2, 27, 15.8, 24.6, 21, 23.6, 27], 29.6);      // 이마 가운데가 뾰족한 머리
    arcs(g, [[19.6, 11, 27, 7, 37, 8], [18.6, 16, 22, 11.6, 27, 10.4]], '#4a4058', 0.75);
    seg(g, [[29.8, 20.6, 35, 22.6], [38.2, 22.6, 43, 20.4]], ink, 1.1);
    shapes(g, [[35.4, 32.2, 36.3, 35, 37.2, 32.2], [38.8, 32.2, 39.6, 34.8, 40.4, 32]], white);      // 송곳니
    if (S.wa) { eyes(g, '#ff3040', 1.4); flats(g, [[55, 8, 1], [8.6, 9.6, 0.85]].map(function (p) { var x = p[0], y = p[1], k = p[2]; return [x - 7.6 * k, y - 4 * k, x - 3 * k, y - 1.6 * k, x - 1.2 * k, y - 3.6 * k, x, y - 1.8 * k, x + 1.2 * k, y - 3.6 * k, x + 3 * k, y - 1.6 * k, x + 7.6 * k, y - 4 * k, x + 5.6 * k, y + 1.6 * k, x + 3.6 * k, y - 0.4 * k, x + 1.8 * k, y + 1.8 * k, x, y + 0.2 * k, x - 1.8 * k, y + 1.8 * k, x - 3.6 * k, y - 0.4 * k, x - 5.6 * k, y + 1.6 * k]; }), '#1a1620'); }      // 각성: 붉은 눈과 박쥐
  },
  back: function (g, S) {
    var c = '#1e1a26', r = '#a8202a';
    if (S.wa) {
      shapes(g, [[24, 40, 7, 13, 1.6, 21, 5.6, 22.6, 2.6, 29.6, 7.6, 30, 5.6, 36.6, 11.6, 36, 12.6, 42, 20, 42.6], [38, 40, 55, 13, 60.4, 21, 56.4, 22.6, 59.4, 29.6, 54.4, 30, 56.4, 36.6, 50.4, 36, 49.4, 42, 42, 42.6]], '#2a1a2e');      // 각성: 박쥐 날개
      seg(g, [[24, 40, 7, 13], [22, 39, 5.6, 22.6], [21, 40, 7.6, 30], [38, 40, 55, 13], [40, 39, 56.4, 22.6], [41, 40, 54.4, 30]], r, 0.7);
    }
    mantle(g, S, c);
    shapes(g, [[23, 39.6, 7.6, 15, 11.6, 29, 15.6, 38.6], [39, 39.6, 54.4, 15, 50.4, 29, 46.4, 38.6]], c); flats(g, [[21, 38, 9.8, 19.6, 13, 29.6, 16.6, 37.4], [41, 38, 52.2, 19.6, 49, 29.6, 45.4, 37.4]], r);      // 머리 양옆으로 높이 선 깃 (안은 붉다)
  },
  front: function (g, S) {
    plain(g, S, 1); shape(g, [27.4, 37.8, 36.6, 37.8, 35, 45.8, 29, 45.8], white);      // 흰 셔츠
    shape(g, [29.6, 38, 34.4, 38, 33.6, 41, 32, 43, 30.4, 41], '#c0303a'); dot(g, 32, 39.6, 0.9, '#7a1420');      // 붉은 목수건
    seg(g, [[27.4, 37.8, 29, 45.8], [36.6, 37.8, 35, 45.8]], '#3a3048', 1);
  },
  prop: function (g, S) {
    shape(g, [-3.6, -9.6, 3.6, -9.6, 2.6, -4.6, 0.9, -3.4, 0.9, 1, 3, 2.4, -3, 2.4, -0.9, 1, -0.9, -3.4, -2.6, -4.6], '#d8b450');      // 금 술잔
    flats(g, [[-3, -9.2, 3, -9.2, 2.4, -7, -2.4, -7]], '#a8141e');
    if (S.wa) dots(g, [[0, -13, 1.5], [2.4, -17, 1.1], [-1.6, -20, 0.8]], 1, '#d8202a');      // 각성: 떠오르는 붉은 방울
  }
});
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools, W = DS.WI;
if (!A || !T || !W) return;
var ink = '#222039', white = '#fff8ea', black = '#1e1e26', gold = '#e8be50', red = '#d8342c', silver = '#c9d2e4', sky = '#8fd0ff', wood = '#7a5434', yellow = '#f5cf3f', orange = '#e8862a';
var line = T.line, curve = T.curve, dot = T.dot;
var SH = { sd: 1, hl: 0.6, ln: 0.65 }, FL = { sd: 0, hl: 0, ln: 0 }, SM = { sd: 0.4, hl: 0.4, ln: 0.55 };
function P(g, p, c, o) { T.part(g, function (g) { T.poly(g, p); }, c, o || SH); }
function multi(g, list, c, o) { T.part(g, function (g) { list.forEach(function (p) { T.poly(g, p); }); }, c, o || SH); }      // 서로 겹치지 않는 여러 조각을 한 번에
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function blobs(g, pts, rx, ry, c, ln) { T.part(g, function (g) { pts.forEach(function (p) { g.moveTo(p[0] + rx, p[1]); T.E(g, p[0], p[1], rx, ry); }); }, c, { sd: 0, hl: 0, ln: ln == null ? 0.65 : ln }); }      // 겹치는 둥근 덩이(곱슬 · 털 · 김 · 땋은 머리): 명암 없이 한 번에
function strokes(g, segs, c, w) { g.beginPath(); segs.forEach(function (p) { g.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); }); g.lineWidth = w || 0.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.stroke(); }      // 여러 줄을 한 번에
function dots(g, pts, r, c) { g.beginPath(); pts.forEach(function (p) { var q = p[2] || r; g.moveTo(p[0] + q, p[1]); T.E(g, p[0], p[1], q, q); }); g.fillStyle = c; g.fill(); }      // 여러 점을 한 번에
function ring(g, x, y, rx, ry, c, w) { g.beginPath(); T.E(g, x, y, rx, ry); g.lineWidth = w || 0.9; g.strokeStyle = c; g.stroke(); }
function glow(g, x, y, r, c, a) { g.save(); g.globalAlpha = a || 0.35; dot(g, x, y, r, c); g.restore(); }
function none() {}
function skinOf(S) { try { return S.C('s'); } catch (x) { return T.mute('#f2d6b0'); } }

var CB = {}, cape0 = A.BACK.cape;
A.BACK.cape = function (g, S) { if (cape0) cape0(g, S); var f = S && CB[S.wi]; if (f) f(g, S); };
var ROT = { sword: [0.3, 1, -0.45], pole: [0.08, 0.55, -0.25], bow: [0, 0, -0.2], item: [0, 0.25, -0.15], club: [0.2, 1, -0.4] };      // 손에 든 것의 기울기: 서기 · 치기 · 맞기
function hero(id, o) {
  var w = W[id], L = w && w.look; if (!L) return;
  var k = 'a2' + id, rot = o.rot || ROT.item, dx = o.dx || 0, dy = o.dy || 0;      // dx · dy: 걸어 다닐 때 손의 물건을 얼굴에서 조금 뗀다
  A.HAT[k] = function (g, S) { try { dot(g, 33.5, 16.5, 1.5, T.css(S.C('s'))); } catch (x) {} if (o.hat) o.hat(g, S); };      // 민머리 바탕(art2 의 bald)이 찍는 이마 점을 살빛으로 덮고 머리를 그린다
  A.FRONT[k] = o.front || none; A.FACE[k] = o.face || none;
  A.PROP[k] = o.prop ? function (g, S, h) { g.save(); g.translate(h[0], h[1]); if (S.ride) g.translate(4, -12); else g.translate(dx, dy); g.rotate(S.pose === 'atk' ? rot[1] : S.pose === 'hit' ? rot[2] : rot[0]); o.prop(g, S); g.restore(); } : none;
  if (o.repl) A.REPL[k] = 1;      // 병과의 무기 대신 든다 (초상에도 보인다)
  if (o.cape) { L.back = 'cape'; CB[id] = o.back || null; } else { L.back = k; A.BACK[k] = o.back || none; }
  L.head = 'bald'; L.hat = k; L.front = k; L.face = k; L.prop = k; delete L.patch; delete L.monkey;
  if (o.beard !== undefined) { if (o.beard) L.beard = o.beard; else delete L.beard; }
  if (o.hair) L.hair = o.hair;
  if (o.pal) { L.pal = L.pal || {}; for (var c in o.pal) L.pal[c] = o.pal[c]; }
}


function cap(g, c, fr, low) { P(g, [15, low || 28, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 19].concat(fr || [41, 15, 36, 17, 31, 14, 26, 17, 22, 15], [22, low || 28]), c); }

function spikes(g, c, a) { multi(g, a.map(function (p) { var w = p[4] || 3; return [p[0] - w, p[1], p[2], p[3], p[0] + w, p[1]]; }), c); }
function eyesOpen(S) { return S.pose !== 'hit' && S.pose !== 'cast' && !(S.age === 'elder' && S.pose !== 'atk'); }      // 눈을 뜬 얼굴인가 (맞을 때 · 외울 때 · 늙어서 감은 눈에는 눈빛을 덧그리지 않는다)
function eyes(g, S, c, r) { if (!eyesOpen(S)) return; r = r || 1.5; dots(g, [[32.8, 27, r], [40.2, 26.8, r * 0.85]], 1, c); dots(g, [[32.3, 25, 0.6], [39.8, 24.8, 0.5]], 1, white); }      // 빛나는 눈 (눈 자리는 art2 face 와 같다)
function brows(g, w) { strokes(g, [[30.2, 21.4, 34.8, 22.8], [38.4, 22.8, 42.6, 21.4]], ink, w || 0.9); }
function glasses(g, c) { ring(g, 32.6, 26, 3.6, 3.8, c, 0.8); ring(g, 40.4, 25.8, 3.2, 3.8, c, 0.8); strokes(g, [[36.2, 25.6, 37.2, 25.6], [29, 25.4, 21, 24]], c, 0.7); }

function dome(g, c) { P(g, [16, 19, 16.2, 12, 19.6, 7.6, 25, 5, 31, 4.2, 37, 5, 42.4, 7.6, 45.8, 12, 46.2, 17.6, 38, 15.2, 31, 14.4, 23, 15.8], c, { sd: 1.4, hl: 0.8, ln: 0.7 }); }
function rim(g, c) { P(g, [15.6, 19, 23, 15.8, 31, 14.4, 38, 15.2, 46.6, 17.6, 46.6, 20.2, 38, 17.8, 31, 17, 23, 18.4, 15.8, 21.8], c, { sd: 0.6, hl: 0.6, ln: 0.6 }); }
function cheek(g, c) { P(g, [16.2, 20, 22.4, 18.4, 23.4, 28, 20, 31, 16.6, 27], c); }
var RIBS = [[31, 5, 31, 14.4], [24, 6.4, 23, 15.6], [38, 6.4, 39.4, 15]];      // 투구의 세로 줄

function quill(g, a, c, c2, w) {
  w = w || 1.6; curve(g, a[0], a[1], a[2], a[3], a[4], a[5], ink, w + 1.2); curve(g, a[0], a[1], a[2], a[3], a[4], a[5], c, w);
  if (c2) dots(g, [0.4, 0.62, 0.84].map(function (t) { var u = 1 - t; return [u * u * a[0] + 2 * u * t * a[2] + t * t * a[4], u * u * a[1] + 2 * u * t * a[3] + t * t * a[5]]; }), w * 0.42, c2);
}
function flame(g, x, y, k, c, c2) {
  P(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  P(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2, SM);
}
function star4(x, y, r) { return [x, y - r, x + r * 0.28, y - r * 0.28, x + r, y, x + r * 0.28, y + r * 0.28, x, y + r, x - r * 0.28, y + r * 0.28, x - r, y, x - r * 0.28, y - r * 0.28]; }
function spark(g, x, y, r, c) { P(g, star4(x, y, r), c, { sd: 0, hl: 0, ln: 0.4 }); }
function sparks(g, a, c) { multi(g, a.map(function (p) { return star4(p[0], p[1], p[2]); }), c, { sd: 0, hl: 0, ln: 0.4 }); }

function pole(g, top, c, bot, w) { line(g, [0, bot || 10, 0, -top], ink, (w || 1.4) + 1.2); line(g, [0, bot || 10, 0, -top], c || wood, w || 1.4); }
function blade(g, len, w, c, two) {      // 칼날: 한쪽 날(끝이 비스듬) 또는 양날(two) · 날 선 한 줄
  P(g, two ? [-w, -2, -w, -len + 3.4, 0, -len, w, -len + 3.4, w, -2] : [-w, -2, -w, -len + 3, w * 0.5, -len, w, -len + 2, w, -2], c, { sd: 0.6, hl: 0.5, ln: 0.7 });
  line(g, [two ? 0 : w * 0.45, -4, two ? 0 : w * 0.45, -len + 4], two ? 'rgba(40,40,60,.45)' : 'rgba(255,255,255,.75)', 0.5);
}
function hilt(g, gc, gw, grip, pom) {      // 코등이 · 자루 · 자루 끝
  line(g, [-gw, -2.2, gw, -2.2], ink, 2.6); line(g, [-gw, -2.2, gw, -2.2], gc, 1.4);
  line(g, [0, -1, 0, 4.4], grip || '#6a3a2a', 2);
  if (pom) dot(g, 0, 5.4, 1.4, pom);
}
function bow(g, c) {      // 짧게 휜 뿔활: 줌통이 손 · 배가 오른쪽 · 끝이 앞으로 말린다
  line(g, [-3.6, -20.6, -4, 0, -3.6, 18], '#e8e2d0', 0.5);
  [[-1, 8, -10, -5.4, -18, -3.4, -21], [1, 8, 9, -5.4, 15.6, -3.4, 18.4]].forEach(function (a) { g.beginPath(); g.moveTo(0, a[0]); g.quadraticCurveTo(a[1], a[2], a[3], a[4]); g.lineTo(a[5], a[6]); g.lineWidth = 2.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = ink; g.stroke(); g.lineWidth = 1.5; g.strokeStyle = c; g.stroke(); });
  line(g, [0, -2.2, 0, 2.2], '#3a2a22', 2.2);
}
function arrow(g, y, c, hc) { strokes(g, [[-8, y, 9, y], [-10, y - 1.6, -8, y, -10, y + 1.6]], c || '#c8a070', 1); P(g, [9, y - 1.6, 13, y, 9, y + 1.6], hc || silver, { sd: 0, hl: 0.4, ln: 0.6 }); }
function saber(g, c, len) {      // 빛의 칼: 자루와 빛나는 날
  g.save(); g.globalAlpha = 0.4; line(g, [0, -4, 0, -len], c, 4.4); g.restore();
  line(g, [0, -4, 0, -len], c, 2.4); line(g, [0, -4.4, 0, -len + 0.6], '#ffffff', 1);
  line(g, [0, 3.6, 0, -4], ink, 3); line(g, [0, 3.6, 0, -4], '#8a8e9a', 1.7);
}
function fist(g, c, k) { oval(g, 0, -4, 4.6 * k, 4.8 * k, c); strokes(g, [[-2.4 * k, -4 - 3 * k, -2.4 * k, -4 + k], [0, -4 - 3.6 * k, 0, -4 + k], [2.4 * k, -4 - 3 * k, 2.4 * k, -4 + k]], ink, 0.6); }
function banner(g, x, c, c2, top) {      // 등 뒤의 긴 깃발: 장대와 세로로 긴 천
  top = top || 4; line(g, [x + 4.6, 52, x + 4.6, top - 1], ink, 2.2); line(g, [x + 4.6, 52, x + 4.6, top - 1], wood, 1.1);
  P(g, [x - 4.4, top + 1, x + 4.4, top, x + 4.6, top + 19, x + 1, top + 16.6, x - 1.6, top + 20.6, x - 4, top + 17.6], c); line(g, [x - 3, top + 3, x + 3.4, top + 2.4], c2, 1);
}



hero('gyebaek', { cape: 1, repl: 1, rot: ROT.sword, beard: 'short',
  hat: function (g, S) {
    multi(g, [[19.6, 11, 9, 4.4, 12.4, 10.6, 17.6, 14], [42.6, 10.4, 53, 4.4, 49.6, 10.6, 44.6, 13.4]], S.wa ? '#e8502c' : '#ece6d6');
    if (S.wa) multi(g, [[17.4, 11.6, 12.4, 7, 14.4, 11.4], [44.6, 11, 49.6, 7, 47.6, 11.2]], yellow, { sd: 0, hl: 0, ln: 0.4 });
    cheek(g, '#4a2224'); dome(g, '#5e2a2c'); rim(g, gold);
    strokes(g, [[23, 8.4, 22, 15.4], [39.6, 8, 41, 14.8]], '#3a1618', 0.7);
    P(g, [32.6, 14.8, 31.4, 10, 33.4, 11, 34.4, 6, 36.2, 10.4, 38.2, 9, 37.2, 15], gold, { sd: 0.5, hl: 0.7, ln: 0.6 }); dot(g, 34.8, 12.6, 0.9, red);
    brows(g, 1);
  },
  back: function (g, S) { if (S.wa) banner(g, 7.6, '#8a1e22', gold, 5); },
  front: function (g) { strokes(g, [[23, 41.4, 41, 41.4], [23, 44.6, 41, 44.6]], '#3a1214', 0.8); dots(g, [[26, 43], [30, 43], [34, 43], [38, 43]], 0.6, gold); },
  prop: function (g, S) {
    blade(g, 29, 1.8, silver); hilt(g, gold, 2.8, '#5a2a22'); ring(g, 0, 6.4, 2, 2, ink, 2.2); ring(g, 0, 6.4, 2, 2, gold, 1.1);
    if (S.wa) { line(g, [-0.8, -6, -0.8, -24], '#ff8a5a', 0.7); spark(g, 0.6, -29, 2.6, '#ffd8a0'); }
  }
});

hero('liubei', { repl: 1, rot: ROT.sword, beard: 'goatee',
  hat: function (g, S) {
    cap(g, S._hc, [44, 16, 38, 13.6, 31, 12.6, 25, 15, 23, 20], 26);
    if (S.wa) {
      P(g, [24, 13.6, 24.6, 7.8, 38, 7.2, 39, 13], black);
      P(g, [13.6, 7.6, 48, 4.8, 48.6, 7.4, 14.2, 10.2], black); line(g, [14.6, 9.6, 48.2, 6.9], red, 0.8);
      strokes(g, [[15.4, 10.2, 15.4, 18.8], [17.8, 10.2, 17.8, 18.8], [45, 7.6, 45, 16.2], [47.4, 7.6, 47.4, 16.2], [20.6, 11, 42, 9.8]], gold, 0.7);
      dots(g, [[15.4, 13.2], [17.8, 16], [45, 10.6], [47.4, 13.4]], 0.8, '#6ac0a0'); dots(g, [[15.4, 18.8], [17.8, 13.2], [45, 16.2], [47.4, 10.6]], 0.8, red);
    } else {
      P(g, [27, 10.4, 27.4, 4.6, 35, 4.2, 35.6, 10], '#2a2a30'); P(g, [26.4, 9.6, 36.2, 9.2, 36.2, 11.2, 26.4, 11.6], gold, { sd: 0.4, hl: 0.6, ln: 0.5 });
      line(g, [22, 6.8, 40.6, 6.2], gold, 1.1); dot(g, 40.8, 6.2, 1, '#6ac0a0');
    }
  },
  face: function (g, S) { oval(g, 22.8, 29.4, 2.6, 4.8, skinOf(S)); curve(g, 22.6, 26.6, 24, 29, 22.8, 31.6, 'rgba(120,70,50,.6)', 0.6); },
  back: function (g, S) { line(g, [22, 45, 9.4, 22.6], ink, 3.2); line(g, [22, 45, 9.4, 22.6], S.wa ? '#f4e8b0' : silver, 1.7); line(g, [18, 43.6, 22.6, 40.6], gold, 1.4); },
  front: function (g, S) { strokes(g, [[26, 38, 33, 45.4], [38, 38, 32, 43.4]], gold, 1.3); line(g, [22, 46.4, 42, 46.4], S.wa ? gold : '#1e4a2a', 1.6); if (S.wa) dot(g, 32, 46.4, 1.3, '#6ac0a0'); },
  prop: function (g, S) {
    blade(g, 27, 1.6, S.wa ? '#f4e8b0' : silver, 1); hilt(g, gold, 3, '#2e5a3a', gold);
    curve(g, 0, 6.6, -3.6, 9, -2.4, 13, red, 1.1);
  }
});

hero('caesar', { cape: 1, repl: 1, rot: ROT.sword, beard: 0,
  hat: function (g, S) {
    cap(g, S._hc, [44, 16.6, 41, 14.6, 38, 16.6, 35, 14.4, 32, 16.6, 29, 14.6, 26, 17, 23.4, 20], 25);
    var lf = [], i, t, x, y, a, c, s;
    for (i = 0; i < 9; i++) { t = i / 8; x = 17.6 + t * 27; y = 19 - Math.sin(t * 2.6 + 0.3) * 7.4; a = (t - 0.5) * 1.4 + (i % 2 ? 0.7 : -0.5); c = Math.cos(a); s = Math.sin(a); lf.push([x - 2.8 * c, y - 2.8 * s, x + 1.3 * s, y - 1.3 * c, x + 2.8 * c, y + 2.8 * s, x - 1.3 * s, y + 1.3 * c]); }
    multi(g, lf, S.wa ? gold : '#5e9a48', { sd: 0.4, hl: 0.5, ln: 0.6 });
    if (S.wa) dot(g, 45, 15.4, 1.2, red);
  },
  back: function (g, S) {
    if (!S.wa) return;
    strokes(g, [[11, 52, 11, 4], [5, 6.6, 17, 6.6]], ink, 2.2); strokes(g, [[11, 52, 11, 4], [5, 6.6, 17, 6.6]], gold, 1.1);
    P(g, [6, 7.4, 16, 7.4, 16, 19, 11, 21.6, 6, 19], '#8a1e2a'); dots(g, [[7.4, 20.6], [11, 22.2], [14.6, 20.6], [11, 4, 1.5]], 0.8, gold);
  },
  front: function (g, S) {
    strokes(g, [[24, 40.6, 26, 42.4, 30, 42.4, 32, 40.8, 34, 42.4, 38, 42.4, 40, 40.6]], '#8a7a52', 0.7);
    if (S.wa) { P(g, [22, 38, 29, 38, 42, 45.4, 42, 47, 35, 47, 22, 41], '#6a2a7a'); line(g, [29, 38, 42, 45.4], gold, 0.9); }
    else { line(g, [23, 44.6, 41, 44.6], '#a8202a', 1.7); dot(g, 32, 44.6, 1.2, gold); }
  },
  prop: function (g, S) {
    blade(g, 21.6, 2.3, silver, 1); hilt(g, gold, 3.4, '#6a3a2a', gold);
    if (S.wa) spark(g, 0, -22, 2.4, '#fff2c0');
  }
});

hero('tanjiro', { repl: 1, rot: ROT.sword,
  hat: function (g, S) {
    spikes(g, S._hc, [[17, 15, 10, 10, 3], [19.6, 10, 14.6, 4, 3], [25.6, 7, 23.6, 2, 3], [32.6, 6.4, 33.6, 1.6, 3], [39.4, 7.6, 43.6, 3, 3], [44, 12.6, 51, 9.6, 2.8]]);
    cap(g, S._hc, [44, 16.6, 40.6, 21, 37.6, 16, 34.6, 20.6, 31, 15, 27, 18, 24, 22], 26);
    if (S.wa) P(g, [25.6, 22.6, 25, 18.6, 27, 19.8, 28.2, 16.6, 29.8, 19.4, 31.4, 18.2, 30.8, 22.6], red, { sd: 0.4, hl: 0.3, ln: 0.5 });
    else oval(g, 28.2, 20.4, 2.4, 1.8, '#b0443a');
    P(g, [21.6, 30.4, 24.6, 30.4, 24.6, 36.4, 21.6, 36.4], white, { sd: 0, hl: 0, ln: 0.5 }); dot(g, 23.1, 32.4, 0.9, red);
  },
  back: function (g) { P(g, [8.6, 28, 21, 26.6, 21, 46.6, 8.6, 46.6], '#8a5a34'); strokes(g, [[10.6, 28.6, 10.6, 46], [9, 37, 21, 36.4]], '#5a3a22', 0.7); },
  front: function (g) {
    P(g, [22, 38, 42, 38, 42, 47, 22, 47], '#3f8a5a', { sd: 0.6, hl: 0.3, ln: 0.5 });
    var sq = [], i, j; for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) if ((i + j) % 2 === 0) sq.push([22 + i * 4, 38 + j * 3, 26 + i * 4, 38 + j * 3, 26 + i * 4, 41 + j * 3, 22 + i * 4, 41 + j * 3]);
    multi(g, sq, '#22222a', FL);
    P(g, [28, 38, 36, 38, 32, 44.6], '#26262e'); line(g, [28, 38, 32, 44.6, 36, 38], white, 0.7);
  },
  prop: function (g, S) {
    blade(g, 28, 1.5, '#2a2a34'); hilt(g, '#3a3a44', 2.6, '#c8302e');
    if (S.wa) { flame(g, 0, -24, 0.7, orange, yellow); curve(g, -4, -8, -8, -16, -3, -22, orange, 1.4); curve(g, 4, -12, 8, -20, 3, -28, '#ffb040', 1.2); }
  }
});

hero('jonsnow', { cape: 1, repl: 1, rot: ROT.sword, beard: 'stubble',
  hat: function (g, S) {
    blobs(g, [[18, 27], [17, 20], [17.6, 13.4], [21, 8.4], [26.6, 5.8], [33, 5.4], [39, 7], [44, 11], [46, 17]], 4.2, 3.9, S._hc);
    cap(g, S._hc, [44, 18.6, 41, 15, 37.6, 18.6, 34, 14.6, 30.6, 18.6, 27, 15, 23.6, 21], 29);
    line(g, [41.4, 19.6, 42.8, 29.6], '#9a5248', 0.8);
    if (S.wa) dots(g, [[50, 8, 0.9], [12, 5.6, 0.8], [53, 17, 0.7]], 0.8, white);
  },
  back: function (g, S) {
    if (!S.wa) return;
    P(g, [4.6, 39, 4.4, 28, 6.4, 20, 9, 25.4, 12.4, 25, 14.8, 19.8, 16.8, 28, 16.4, 37, 13, 42, 8, 42], '#f0eee8');
    dots(g, [[8.4, 30.6], [13.2, 30.4]], 1.1, '#c8302e'); P(g, [9.2, 36, 12.4, 36, 10.8, 38.2], '#2a2228', { sd: 0, hl: 0, ln: 0.4 });
  },
  front: function (g, S) {
    blobs(g, [[21, 39.2], [25, 40], [29, 39.2], [35, 40], [39, 39.2], [43, 40]], 3.3, 2.5, S.wa ? '#eceae4' : '#3e383e');
    strokes(g, [[26, 42, 38, 47], [38, 42, 26, 47]], '#5a4a3a', 1.1);
  },
  prop: function (g, S) {
    blade(g, 31, 1.7, '#7a8296', 1); hilt(g, '#3a3a44', 3.8, '#2a2228');
    P(g, [-2, 4.4, -1.7, 2.4, -0.4, 3.8, 0.4, 3.8, 1.7, 2.4, 2, 4.4, 1.6, 6.8, 0, 7.8, -1.6, 6.8], white, { sd: 0, hl: 0, ln: 0.6 }); dots(g, [[-0.8, 5.4], [0.8, 5.4]], 0.4, '#c8302e');
    if (S.wa) { line(g, [-1, -6, -1, -27], '#d8f0ff', 0.6); sparks(g, [[3.6, -22, 1.8], [-4, -12, 1.4]], white); }
  }
});



hero('gwakjaeu', { cape: 1, repl: 1, rot: ROT.sword, beard: 'short',
  hat: function (g, S) {
    var hc = S.wa ? '#a8202a' : A.BLACK;
    cap(g, S._hc, [44, 17, 31, 15, 24, 17], 24);
    if (S.wa) quill(g, [33, 7, 40, -6, 50, -3], '#f0ece2', '#c8c4d0', 2.2); else quill(g, [33, 7, 40, -1, 47, 1.6], '#5a8a6a', '#3a6ab0', 1.4);
    oval(g, 31, 11.4, 9.6, 5.8, hc); oval(g, 31, 15.2, 18.4, 3.3, hc);
    line(g, [22, 13.6, 40, 13.6], S.wa ? gold : '#c8302e', 1);
    curve(g, 31, 6.2, 37, 5.6, 41.6, 11.6, '#c8302e', 1.8); dot(g, 41.8, 12, 1.5, '#c8302e'); dot(g, 31, 6, 1.3, gold);
    dots(g, [[21, 20], [21.6, 25], [23.4, 30], [26.6, 35]], 0.8, '#e8a040');
  },
  back: function (g, S) {
    if (!S.wa) return;
    line(g, [13, 52, 10, -2], ink, 2.2); line(g, [13, 52, 10, -2], wood, 1.1);
    P(g, [10, -1, 0, 0.6, 3, 6, 0, 11.4, 10.6, 13], '#c8282e'); strokes(g, [[9, 1.6, 3.4, 2.6], [9.6, 10.6, 3.6, 9.8]], white, 0.9);
  },
  front: function (g) { line(g, [27, 38, 32, 43.6, 37, 38], white, 1.4); strokes(g, [[22, 45.6, 42, 45.6], [30, 45.6, 29, 50]], '#2a3a6a', 1.7); },
  prop: function (g, S) {
    P(g, [-1.5, -2, -1.7, -19, 0.6, -27, 2.4, -27.6, 1.9, -19, 1.5, -2], silver, { sd: 0.6, hl: 0.5, ln: 0.7 }); line(g, [0.9, -4, 1.2, -22], 'rgba(255,255,255,.75)', 0.5);
    line(g, [0, -1, 0, 4.4], '#3a2a2a', 2); oval(g, 0, -2.2, 2.8, 1.3, gold);
    curve(g, 0, 4.6, -4, 7, -3, 12, '#c8302e', 1.3);
    if (S.wa) spark(g, 2.6, -28, 2.2, '#ffe0c0');
  }
});

hero('lubu', { cape: 1, repl: 1, rot: ROT.pole, beard: 0,
  hat: function (g, S) {
    var fw = S.wa ? 2.1 : 1.6;
    quill(g, [27, 9, 20, -9, 2, 1], '#c8682e', '#3a2a22', fw); quill(g, [35, 9, 44, -9, 61, 0], '#c8682e', '#3a2a22', fw);
    if (S.wa) { dots(g, [[2, 1], [61, 0]], 2, gold); dots(g, [[2, 1], [61, 0]], 0.9, '#3a6ab0'); }
    cap(g, S._hc, [44, 17, 38, 15, 31, 14.4, 25, 16, 23, 21], 31);
    P(g, [21.6, 15.6, 22.4, 9, 25.6, 11.8, 28, 5.4, 31, 10.2, 34, 5.4, 36.6, 11.8, 40, 9, 40.8, 15, 31, 13.2], gold, { sd: 1, hl: 0.8, ln: 0.7 });
    dots(g, [[31, 11.8, 1.3], [24.6, 13.2], [37.8, 12.8]], 0.8, red);
    brows(g, 1.1);
  },
  back: function (g, S) { if (!S.wa) return; g.save(); g.globalAlpha = 0.85; flame(g, 7, 36, 1.2, '#c8302e', '#ff9a3a'); g.restore(); },
  front: function (g, S) {
    line(g, [22, 45.6, 42, 45.6], '#5a1a1a', 2); oval(g, 32, 45.4, 2.4, 2.2, gold);
    if (S.wa) { oval(g, 21.4, 39.4, 4, 3, gold); oval(g, 42.6, 39.4, 3.6, 3, gold); }
  },
  prop: function (g, S) {
    pole(g, 26, '#5a2a22'); P(g, [-1.7, -25, 0, -34, 1.7, -25, 0, -23], silver, { sd: 0.5, hl: 0.5, ln: 0.7 });
    var cr = [[3.4, -31.6, 7, -28, 7.4, -22, 3.6, -18, 5, -24.8]], br = [[0, -28, 4.4, -28], [0, -21.6, 4.4, -21.6]];
    if (S.wa) { cr.push([-3.4, -31.6, -7, -28, -7.4, -22, -3.6, -18, -5, -24.8]); br.push([0, -28, -4.4, -28], [0, -21.6, -4.4, -21.6]); }
    strokes(g, br, ink, 1.8); multi(g, cr, silver, { sd: 0.5, hl: 0.5, ln: 0.7 });
    P(g, [-2.4, -17.6, 2.4, -17.6, 0, -11.6], '#c8302e', { sd: 0.4, hl: 0.3, ln: 0.5 });
    if (S.wa) spark(g, 0, -35, 2.4, '#fff0b0');
  }
});

hero('gangkamchan', { cape: 1, repl: 1, rot: ROT.pole, beard: 'white', hair: '#d4d0c8',
  hat: function (g, S) {
    P(g, [15, 18, 22.4, 17, 23, 31, 19.6, 34, 15, 31], '#2a3450'); dots(g, [[17.6, 22], [20.4, 22], [17.6, 26], [20.4, 26], [18.6, 30]], 0.6, gold);
    dome(g, '#3e4e70'); rim(g, gold); strokes(g, RIBS, '#26324a', 0.7);
    line(g, [31, 4.6, 31, 0.6], gold, 1.3);
    P(g, [31, 1.4, 27.6, -1.6, 23.6, 0.6, 21, 5, 25.6, 3.4, 28.6, 3.6], '#c8302e', { sd: 0.5, hl: 0.3, ln: 0.6 });
    strokes(g, [[30, 21.6, 32.6, 20.6, 35.4, 21.8], [38, 21.8, 40.4, 20.6, 43, 21.4]], '#ece8e0', 1.3);
  },
  back: function (g, S) {
    if (!S.wa) return;
    g.save(); g.globalAlpha = 0.55; strokes(g, [[9, 3, 1, -3], [7, 5.6, -1, 2], [11.6, 1, 6, -4]], '#fff2b0', 1.5); g.restore();
    glow(g, 10.6, 5, 5.6, '#fff2b0', 0.35); spark(g, 10.6, 5, 5, '#fff6c8'); dot(g, 10.6, 5, 1.3, white);
  },
  front: function (g) { strokes(g, [[23, 41.4, 41, 41.4], [23, 44, 41, 44]], '#1a2236', 0.8); line(g, [22, 46.4, 42, 46.4], gold, 1.6); dot(g, 32, 46.4, 1.2, '#3a6ab0'); },
  prop: function (g, S) {
    pole(g, 26, '#6a4a2a'); P(g, [-1.6, -25, 0, -33, 1.6, -25, 0, -23], silver, { sd: 0.5, hl: 0.5, ln: 0.7 });
    P(g, [-0.6, -22, -10, -19.6, -0.6, -15], '#3a6ab0'); line(g, [-0.8, -21, -8, -19.4], gold, 0.7);
    if (S.wa) spark(g, 0, -34, 2.2, '#fff6c8');
  }
});



hero('daenerys', { repl: 1,
  hat: function (g, S) {
    cap(g, S._hc, [44, 21, 41.6, 15, 37, 13, 32, 16, 27, 21, 24.6, 29, 24.2, 35], 36);
    P(g, [43.4, 15, 46.6, 21, 46.2, 32, 44, 25], S._hc);
    blobs(g, [[20.6, 11.8], [25.1, 10.2], [29.6, 9.3], [34.1, 9.3], [38.6, 10.2], [43.1, 11.8], [23.4, 26], [23.1, 29.4], [22.8, 32.8]], 2.3, 1.8, '#c8c0d8', 0.55); dot(g, 22.8, 35.4, 0.9, '#3a6ab0');
    if (S.wa) { P(g, [26, 13, 27.6, 8, 30, 11.4, 32.6, 5.4, 35, 11.4, 37.6, 8, 39, 13, 32.6, 11.8], silver, { sd: 0.5, hl: 0.8, ln: 0.6 }); dot(g, 32.6, 9.8, 1, red); }
  },
  back: function (g, S) { P(g, [22, 22, 12, 26, 9, 41, 13, 48, 23, 47, 24, 30], S._hc); curve(g, 14.6, 30, 12.4, 38, 15, 45.6, '#a8a0b8', 0.7); },
  front: function (g, S) {
    curve(g, 26, 38.6, 32, 43, 38, 38.6, silver, 1.2); dot(g, 32, 41.6, 1.1, S.wa ? red : '#3a6ab0');
    if (S.wa) { curve(g, 24.6, 39.6, 32, 46, 39.4, 39.6, silver, 0.9); line(g, [22, 46.4, 42, 46.4], '#8a1e22', 1.6); }
  },
  prop: function (g, S) {
    if (!S.wa) { oval(g, 0, -6, 4.4, 5.8, '#3f7a5a'); dots(g, [[-1.6, -8.6], [1.6, -8.6], [0, -6], [-1.8, -3.6], [1.8, -3.6]], 0.8, '#7ac49a'); return; }
    multi(g, [[-1, -7, -9, -16, -4.6, -14, -6.4, -9.6, -2.6, -8.6], [0.6, -7.6, 2.6, -18, 4.6, -13.4, 3.6, -8.6]], '#d8a850');
    curve(g, -3, -3, -8, -1, -7, -6, ink, 2.4); curve(g, -3, -3, -8, -1, -7, -6, '#f0e2b0', 1.3);
    oval(g, 0, -4.6, 3.8, 3.2, '#f0e2b0'); P(g, [1.6, -6.6, 5.6, -11.6, 9.4, -11, 8.6, -8, 4, -4.6], '#f0e2b0'); dot(g, 6.8, -10, 0.7, '#c8302e');
    P(g, [9.4, -11, 15.6, -14, 13.4, -11.2, 16.4, -9, 9.4, -8.6], orange, { sd: 0, hl: 0.4, ln: 0.5 });
  }
});

hero('peterpan', { repl: 1, rot: ROT.sword,
  hat: function (g, S) {
    cap(g, S._hc, [45, 16.8, 42, 20.6, 39, 16.6, 36, 21, 33, 16.6, 30, 22, 27, 17.6, 24, 23], 26);
    quill(g, [25, 9, 21, 2, 13.6, 0.6], '#c8302e', '#f0a0a0', S.wa ? 2.2 : 1.7);
    P(g, [16, 18.6, 18, 9.6, 26, 5.4, 36, 5.6, 52, 3.6, 45.6, 10.6, 46.4, 17, 31, 13.8], '#4a9a4a', { sd: 1.4, hl: 0.6, ln: 0.7 });
    P(g, [15.8, 18.6, 31, 13.8, 46.4, 17, 46.6, 19.4, 31, 16.2, 16.2, 21], '#2e6a2e', { sd: 0.4, hl: 0.3, ln: 0.5 });
  },
  face: function (g, S) { P(g, [21.4, 24, 14.6, 20, 20.4, 30], skinOf(S), { sd: 0.6, hl: 0.3, ln: 0.6 }); },
  back: function (g, S) {
    if (!S.wa) return;
    g.save(); g.globalAlpha = 0.62;
    T.part(g, function (g) { T.poly(g, [-2, 11, 9, 3, 22, 0.6, 13, 10]); T.poly(g, [-2, 32, 17, 30, 20, 51, -3, 51]); T.poly(g, [-2, 22, -8, 17, -5, 25]); g.moveTo(20.2, 19.6); T.E(g, 8.6, 19.6, 11.6, 11); }, '#1a1a2a', FL);
    g.restore();
  },
  front: function (g) {
    P(g, [22, 38, 25, 42.4, 28, 38.6, 31, 43, 34, 38.6, 37, 42.4, 40, 38.6, 42, 38], '#2e6a2e', { sd: 0.4, hl: 0.3, ln: 0.5 });
    line(g, [22, 45.8, 42, 45.8], '#6a4a2a', 1.7); dot(g, 32, 45.8, 1.2, gold);
  },
  prop: function (g, S) {
    blade(g, 15, 1.5, silver, 1); hilt(g, gold, 2.6, '#6a4a2a');
    glow(g, 7, -19, 4.6, '#fff0a0', 0.4); blobs(g, [[5, -20.6], [9, -20.6]], 1.9, 1, '#e8f4ff', 0.4); dot(g, 7, -19, 1.6, '#fff6c8');
    if (S.wa) dots(g, [[4, -14, 1], [0.6, -10.6, 0.8], [-3, -9.6, 0.7], [-6, -12, 0.8], [-7.6, -16, 0.6], [11, -24.6, 0.7]], 0.8, yellow);
  }
});

hero('thor', { cape: 1, repl: 1, rot: ROT.club, beard: 'full',
  hat: function (g, S) {
    var k = S.wa ? 1.25 : 1;
    multi(g, [[19, 13, 19 - 9 * k, 13 - 4 * k, 19 - 12 * k, 13 - 11.6 * k, 19 - 7 * k, 13 - 9 * k, 19 - 6 * k, 13 - 12.4 * k, 19 - 2 * k, 13 - 8 * k, 19 - 0.4 * k, 13 - 10.4 * k, 21.6, 10],
      [43, 13, 43 + 9 * k, 13 - 4 * k, 43 + 12 * k, 13 - 11.6 * k, 43 + 7 * k, 13 - 9 * k, 43 + 6 * k, 13 - 12.4 * k, 43 + 2 * k, 13 - 8 * k, 43 + 0.4 * k, 13 - 10.4 * k, 40.4, 10]], S.wa ? gold : '#f0ece2');
    P(g, [16, 18, 12.4, 30, 14.6, 40, 20, 38, 22.4, 22], S._hc);
    dome(g, '#aab2c2'); rim(g, gold); line(g, [31, 4.6, 31, 14.4], '#6a7286', 0.8); dot(g, 31, 15.8, 1.2, S.wa ? sky : red);
    if (S.wa) { eyes(g, S, '#bfe8ff', 1.7); strokes(g, [[8, 20, 11, 24, 8.6, 25, 12, 30], [54, 16, 51, 20, 53.6, 21, 50, 26]], '#fff6a0', 1.1); }
  },
  front: function (g) {
    blobs(g, [[22, 39.4], [26.6, 40], [37.4, 39.4], [42, 40]], 3, 2.4, '#7a5a3a');
    line(g, [22, 45.4, 42, 45.4], ink, 3.6); line(g, [22, 45.4, 42, 45.4], gold, 2.4); P(g, [29.6, 43.4, 34.4, 43.4, 34.4, 47.4, 29.6, 47.4], '#f6e08a', { sd: 0.4, hl: 0.6, ln: 0.6 });
  },
  prop: function (g, S) {
    line(g, [0, 7, 0, -11], ink, 3); line(g, [0, 7, 0, -11], '#6a4a2a', 1.8); strokes(g, [[-1, -1, 1, -1.8], [-1, 2, 1, 1.2], [-1, 5, 1, 4.2]], '#3a2a1a', 0.6);
    P(g, [-7.6, -10.6, 7.6, -10.6, 8.6, -12.6, 8.6, -19, 7.6, -21, -7.6, -21, -8.6, -19, -8.6, -12.6], '#9aa4bc', { sd: 1.2, hl: 0.8, ln: 0.8 });
    strokes(g, [[-5, -11, -5, -20.6], [5, -11, 5, -20.6], [-3, -15.8, 3, -15.8]], '#5a6478', 0.7);
    if (S.wa) { glow(g, 0, -16, 9, '#bfe8ff', 0.3); var z = [[0, -21, -3, -26, 0.6, -27, -2, -33], [8.6, -16, 12.6, -18.6, 11, -21, 15, -24], [-8.6, -16, -12.6, -15, -11.6, -18.6, -15, -19]]; strokes(g, z, ink, 2); strokes(g, z, '#fff6a0', 1.1); }
  }
});



hero('wanggeon', { repl: 1, rot: ROT.pole, dx: 3.4, beard: 'full',
  hat: function (g, S) {
    if (S.wa) {
      cap(g, S._hc, [44, 17, 31, 15, 24, 17], 25);
      P(g, [20, 16.4, 21, 6.6, 25, 4.6, 31, 4, 37, 4.6, 41, 6.6, 42, 16.2, 31, 13.6], black, { sd: 1.2, hl: 0.6, ln: 0.7 });
      strokes(g, [[25, 5.6, 24.4, 14.4], [31, 4.6, 31, 13.4], [37, 5.6, 37.6, 14.2]], gold, 1);
      P(g, [19.6, 16.4, 31, 13.6, 42.4, 16.2, 42.4, 18.6, 31, 16, 19.8, 19], gold, { sd: 0.5, hl: 0.7, ln: 0.6 });
      line(g, [14.6, 10.8, 47.4, 9.4], ink, 2.2); line(g, [14.6, 10.8, 47.4, 9.4], gold, 1.2); dots(g, [[14.6, 10.8], [47.4, 9.4]], 1.3, gold);
      line(g, [17, 12, 17.6, 25.6], '#c8302e', 1.1); return;
    }
    P(g, [31, 6.4, 27, 3.6, 20.6, 4.6, 14.6, 9.6, 21, 8, 27, 8.6], '#c8302e', { sd: 0.5, hl: 0.3, ln: 0.6 });
    cheek(g, '#22485a'); dome(g, '#2e5e72'); rim(g, gold); line(g, [31, 5, 31, 14.4], '#1c3a48', 0.7); dot(g, 31, 5.4, 1.3, gold);
  },
  back: function (g, S) {
    line(g, [13.4, 52, 13.4, 3.4], ink, 2.2); line(g, [13.4, 52, 13.4, 3.4], wood, 1.1);
    if (S.wa) { P(g, [2.6, 5.4, 13, 4.6, 13.2, 23, 9.6, 20.6, 6.4, 24.6, 3, 21.6], gold); line(g, [3.8, 20, 3.6, 6.6, 12, 6], '#c8302e', 0.9); }
    else { P(g, [3, 6, 13, 5, 13.4, 22.6, 3, 23.6], '#ece6d2'); strokes(g, [[3.2, 11, 13.2, 10.4], [3.2, 15.4, 13.2, 14.8], [3.2, 19.8, 13.2, 19.2]], '#a89a7a', 0.6); }
  },
  front: function (g, S) {
    if (S.wa) { P(g, [22, 38, 42, 38, 40, 42, 32, 45.6, 24, 42], gold, { sd: 0.6, hl: 0.7, ln: 0.6 }); dot(g, 32, 42, 1.3, red); }
    else strokes(g, [[23, 41.4, 41, 41.4], [23, 44, 41, 44]], '#1c3a48', 0.8);
    line(g, [22, 46.6, 42, 46.6], S.wa ? '#8a1e22' : '#7a2a2a', 1.7);
  },
  prop: function (g, S) {
    var mc = S.wa ? gold : silver, tn = [[0, -22, -4.6, -22.8, -6, -25.6, -5.6, -30], [0, -22, 4.6, -22.8, 6, -25.6, 5.6, -30]];
    pole(g, 24, '#5a3a2a'); P(g, [-1.5, -23, 0, -34, 1.5, -23], mc, { sd: 0.5, hl: 0.5, ln: 0.7 });
    strokes(g, tn, ink, 2.6); strokes(g, tn, mc, 1.4);
    P(g, [-2.2, -20.6, 2.2, -20.6, 0, -15], '#c8302e', { sd: 0.4, hl: 0.3, ln: 0.5 });
  }
});

hero('blackbeard', { repl: 1, rot: ROT.sword, beard: 'long', pal: { eye: '#3a6a7a' },
  hat: function (g, S) {
    P(g, [16, 17, 11.6, 29, 16.6, 36, 22, 30, 21.6, 18], S._hc);
    P(g, [41, 8, 46.6, 2.6, 54, 3.6, 50, 5.6, 53.4, 8.6, 46, 9.6], '#c8302e');
    P(g, [9, 15.6, 15, 8.6, 24, 5.4, 31, 4, 38, 5.4, 47, 8.6, 53, 15.6, 46, 12.4, 40, 16.6, 31, 12.8, 22, 16.6, 16, 12.4], A.BLACK, { sd: 1.4, hl: 0.5, ln: 0.7 });
    curve(g, 10.6, 14.6, 31, 3.4, 51.6, 14.6, gold, 0.8);
    brows(g, 1.1);
    if (S.wa) { eyes(g, S, '#ff5a3a', 1.6); g.save(); g.globalAlpha = 0.7; blobs(g, [[11, 12], [7.6, 5.6], [53.6, 22], [56, 15.6]], 3.8, 3, '#b8b8c0'); g.restore(); }
  },
  face: function (g, S) {
    strokes(g, [[17, 21, 13.6, 31.6], [46.8, 19.6, 50.4, 29.6]], '#b89a6a', 1); dots(g, [[13.6, 31.6], [50.4, 29.6]], 1.3, '#ff8a2a');
    dots(g, [[31, 41], [37.4, 44.6]], 1, '#c8302e');
    g.save(); g.globalAlpha = 0.65; blobs(g, S.wa ? [[13, 26.6], [51.4, 25], [11.6, 21.4], [52.6, 20.4]] : [[13, 26.6], [51.4, 25]], 2.3, 1.8, '#c8c8d0'); g.restore();
  },
  front: function (g) {
    line(g, [23, 38.6, 41, 46.6], ink, 3.2); line(g, [23, 38.6, 41, 46.6], '#6a4a2a', 2);
    line(g, [26, 39, 29.6, 43, 28, 44.6], black, 1.8); dot(g, 36.6, 44.6, 1.1, gold);
    line(g, [22, 46.8, 30, 46.8], '#a8202a', 1.8);
  },
  prop: function (g, S) {
    P(g, [-1.7, -2, -2.2, -15, 0, -23.6, 4.4, -27, 3.4, -18, 2.2, -2], silver, { sd: 0.6, hl: 0.5, ln: 0.7 }); line(g, [1.4, -4, 2.6, -20], 'rgba(255,255,255,.75)', 0.5);
    line(g, [0, -1, 0, 4.4], '#3a2a2a', 2); var gd = [[3, -2.2, -3, -2.2, -5, 0, -4.4, 3, -0.6, 5]]; strokes(g, gd, ink, 2.4); strokes(g, gd, gold, 1.2);
    if (S.wa) flame(g, 3, -24, 0.45, '#ff8a2a', yellow);
  }
});



hero('zhangfei', { repl: 1, rot: ROT.pole, dx: 2.4, beard: 'full',
  hat: function (g, S) {
    var up = S.wa ? 1.5 : 0;
    spikes(g, S._hc, [[17, 22, 10.6 - up, 20, 3], [17, 15, 10 - up, 10, 3.2], [20.6, 9.6, 15.6, 3.6 - up * 0.6, 3.2], [26.6, 7, 25, 1.6, 3.2], [33.6, 6.4, 35, 1.4, 3.2], [40, 8, 45, 2.6, 3.2], [44.6, 13, 51.6 + up, 8, 3]]);
    cap(g, S._hc, [44, 15, 37, 13.6, 31, 14.4, 25, 16], 27);
    P(g, [16, 18.4, 31, 13.4, 46.2, 16, 46.2, 18.8, 31, 16.4, 16.2, 21.4], A.BLACK, { sd: 0.5, hl: 0.3, ln: 0.6 });
    P(g, [16.6, 19.6, 10, 20.6, 7, 25.6, 10.6, 24, 16.8, 22], S.wa ? '#a8202a' : A.BLACK);
    if (eyesOpen(S)) { dots(g, [[32.8, 26.1, 2.8], [40.2, 25.9, 2.4]], 1, ink); dots(g, [[32.8, 26.1, 2.3], [40.2, 25.9, 1.9]], 1, white); dots(g, [[33.2, 26.1], [40.6, 25.9]], 1.15, '#2a2030'); }
    strokes(g, [[29.6, 20.6, 35.4, 23], [37.8, 23, 43, 20.6]], ink, 1.6);
  },
  face: function (g, S) {
    spikes(g, S._hc, [[24.6, 32.6, 18.6, 36.6, 2.2], [27.6, 37, 23.4, 43, 2.2], [32.6, 39.6, 31.6, 46, 2.2], [38, 39, 41, 45, 2.2], [42.6, 34.6, 48, 38.6, 2.2]]);
    if (S.wa) {
      P(g, [33.4, 30.4, 41.6, 29.8, 41, 35.4, 34.4, 35.8], '#6a1e22', { sd: 0, hl: 0, ln: 0.7 }); line(g, [34, 31, 41, 30.4], white, 1);
      strokes(g, [[49, 22, 51.6, 25, 51.6, 31, 49, 34], [53, 18, 56.6, 23, 56.6, 33, 53, 38]], '#fff2b0', 1.2);
    }
  },
  front: function (g) {
    line(g, [22, 46, 42, 46], '#3a3a44', 1.8); dot(g, 32, 46, 1.2, gold);
    oval(g, 24.6, 51, 2.8, 3, '#c89a4a'); oval(g, 24.6, 47.2, 1.7, 1.7, '#c89a4a'); line(g, [23, 49, 26.2, 49], '#c8302e', 0.8);
  },
  prop: function (g, S) {
    pole(g, 22, '#5a2a22');
    P(g, [-1.9, -21, -3, -24.6, -0.8, -27.6, -2.8, -31, -1.8, -37, 0, -33.6, 1.8, -37, 2.8, -31.6, 0.8, -28.2, 3, -25, 1.9, -21], silver, { sd: 0.5, hl: 0.5, ln: 0.7 });
    line(g, [0, -22, 0.6, -25, -0.6, -28, 0.6, -31, 0, -33], '#5a6478', 0.6);
    P(g, [-2.4, -20.4, 2.4, -20.4, 0, -14.6], '#c8302e', { sd: 0.4, hl: 0.3, ln: 0.5 });
    if (S.wa) sparks(g, [[-1.8, -37.6, 1.6], [1.8, -37.6, 1.6]], '#fff0b0');
  }
});

hero('xiangyu', { cape: 1, repl: 1, rot: ROT.pole, dx: 3.4, beard: 'stubble',
  hat: function (g, S) {
    P(g, [31, 6, 27, 3.4, 20, 4.4, 13, 9.6, 9, 17, 14.6, 13.4, 20.6, 9.4, 27, 8.6], '#c8302e', { sd: 0.6, hl: 0.3, ln: 0.6 });
    if (S.wa) multi(g, [[22.6, 10, 17.6, 3.6, 12.6, 5, 17, 6.6, 19.6, 13], [39.6, 9.6, 44.6, 3.6, 49.6, 5, 45.2, 6.6, 42.6, 12.6]], gold, { sd: 0.5, hl: 0.7, ln: 0.6 });
    cheek(g, '#1e1c24'); dome(g, '#2c2a34'); rim(g, S.wa ? gold : '#a8302a');
    strokes(g, RIBS, '#4a4854', 0.7); dot(g, 31, 5.4, 1.4, gold);
    brows(g, 1.3);
    if (S.wa) eyes(g, S, '#c890ff', 1.6);
  },
  back: function (g, S) {
    if (!S.wa) return;
    g.save(); g.globalAlpha = 0.8;
    multi(g, [[4, 40, 3, 31, 7, 34.6, 9, 24, 12.6, 33, 16, 30, 15, 40, 9.6, 43.6], [50.6, 40, 49.6, 32.6, 53, 35.6, 55, 27, 58, 34.6, 61, 32, 60, 40, 55.4, 43]], '#5a2a8a');
    multi(g, [[7, 40, 7, 34, 9, 29.6, 11.4, 35.4, 11.4, 40, 9.2, 41.8], [53, 40, 53, 35.4, 55, 31.6, 57, 36.4, 57, 40, 55, 41.6]], '#b070e0', SM);
    g.restore();
  },
  front: function (g) {
    strokes(g, [[23, 41, 41, 41], [23, 44.2, 41, 44.2]], '#101016', 0.8);
    strokes(g, [25, 29, 33, 37].reduce(function (a, x) { a.push([x, 39.8, x + 1.6, 42.2], [x, 43, x + 1.6, 45.4]); return a; }, []), '#c8302e', 0.7);
    line(g, [22, 46.6, 42, 46.6], '#a8302a', 1.7);
  },
  prop: function (g, S) {
    pole(g, 24, '#2a2228', 10, 1.6);
    P(g, [-3.6, -25, 0, -37, 3.6, -25, 0, -21.6], S.wa ? '#d8c8f0' : silver, { sd: 0.6, hl: 0.6, ln: 0.7 }); line(g, [0, -23, 0, -35], S.wa ? '#b070e0' : '#5a6478', 0.6);
    line(g, [-6.4, -18, -5.6, -21, 5.6, -21, 6.4, -18], ink, 2.6); line(g, [-5.6, -21, 5.6, -21], gold, 1.4);
    P(g, [-2.4, -19.6, 2.4, -19.6, 0, -13.6], '#c8302e', { sd: 0.4, hl: 0.3, ln: 0.5 });
  }
});

hero('achilles', { repl: 1, rot: ROT.pole, dx: 2.4, beard: 0,
  hat: function (g, S) {
    var cc = S.wa ? '#f6ecc8' : '#b8282e', hm = '#d0a848';
    if (S.wa) { P(g, [16, 20, 10, 26, 8.6, 38, 13.6, 35, 15.6, 28, 21, 24], S._hc); P(g, [12, 9, 6, 17, 4, 30, 8, 37, 9.6, 26, 12.6, 19, 16, 14], cc); }
    P(g, [44.6, 12, 40.6, 4.8, 31, 3, 20.6, 4.6, 12, 9.6, 8.6, 19.6, 13.6, 17.6, 19, 10.6, 27, 8, 36, 8.8, 41, 14], cc, { sd: 1.2, hl: 0.5, ln: 0.7 });
    strokes(g, [[14.6, 12, 17, 14.6], [20, 7.6, 21.6, 10.4], [28, 5.6, 28.6, 8.4], [36, 5.6, 35.6, 8.8]], S.wa ? gold : '#7a1a1e', 0.6);
    P(g, [16, 19, 16.4, 13, 20, 9.6, 26, 8, 31, 7.6, 37, 8.2, 42.4, 10, 45.8, 13.6, 46.2, 18.6, 38, 16.6, 31, 16, 23, 17.2], hm, { sd: 1.4, hl: 0.9, ln: 0.7 });
    multi(g, [[16, 19, 23, 17.2, 25.6, 24, 26.6, 31, 28.6, 37.6, 22.6, 36, 17.6, 29], [46.2, 18.6, 45.6, 29, 42, 36.6, 43.2, 29, 43.4, 22, 42.6, 17.8], [35.4, 16.2, 37.8, 16.4, 37.6, 28.4, 36.6, 30, 35.6, 28.4]], hm, { sd: 0.8, hl: 0.7, ln: 0.7 });
    if (S.wa) { eyes(g, S, '#8ad8ff', 1.5); spark(g, 51, 9, 2.2, '#fff6c8'); }
  },
  back: function (g, S) {
    oval(g, 11, 41.6, 10, 10.6, '#b8863a'); ring(g, 11, 41.6, 7, 7.4, '#7a5622', 1); ring(g, 11, 41.6, 3.6, 3.8, '#7a5622', 0.9); dot(g, 11, 41.6, 1.6, '#e8c868');
    if (S.wa) { ring(g, 11, 41.6, 9, 9.6, '#f6e08a', 1.1); strokes(g, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * 0.785; return [11 + Math.cos(a) * 4.4, 41.6 + Math.sin(a) * 4.6, 11 + Math.cos(a) * 6.4, 41.6 + Math.sin(a) * 6.8]; }), '#f6e08a', 0.8); }
  },
  front: function (g) {
    strokes(g, [[24, 40.6, 26, 42.4, 30, 42.4, 32, 40.8, 34, 42.4, 38, 42.4, 40, 40.6], [32, 41, 32, 46]], '#8a6a2a', 0.8);
    line(g, [22, 46.6, 42, 46.6], '#a8282e', 1.6);
  },
  prop: function (g, S) {
    pole(g, 26, '#7a5a3a', 12); multi(g, [[-2.2, -26, 0, -36, 2.2, -26, 0, -23.4], [-1, 11, 1, 11, 0, 14.6]], S.wa ? '#f6e08a' : '#c8b070', { sd: 0.5, hl: 0.6, ln: 0.7 });
    line(g, [-1.6, -22.6, 1.6, -22.6], gold, 1.2);
    if (S.wa) spark(g, 0, -37, 2.6, '#fff6c8');
  }
});



hero('jumong', { repl: 1, rot: ROT.bow, dx: 1.6, dy: -8, beard: 0,
  hat: function (g, S) {
    cap(g, S._hc, [44, 17, 38, 15.4, 31, 15, 25, 16.6, 23, 21], 27);
    if (S.wa) {
      multi(g, [21.6, 26.4, 31.2, 36, 40.8].map(function (x, i) { var t = 4.6 + Math.abs(i - 2) * 1.5; return [x - 2.5, 14.6, x - 2.9, 9.6, x - 1, 11, x, t, x + 1, 11, x + 2.9, 9.6, x + 2.5, 14.6]; }), gold, { sd: 0.5, hl: 0.8, ln: 0.6 });
      dots(g, [[21.6, 12.6], [26.4, 12.4], [31.2, 12.2], [36, 12.4], [40.8, 12.6]], 0.7, red);
      P(g, [18.6, 17, 31, 13.4, 43.6, 16.4, 43.6, 19, 31, 16, 18.8, 19.8], gold, { sd: 0.5, hl: 0.8, ln: 0.6 });
    } else {
      multi(g, [[25, 10, 19.6, 3.6, 16.6, 4.6, 21.6, 12], [37, 10, 43, 3.6, 46, 4.8, 40.4, 12]], '#ece6d6'); strokes(g, [[18, 4.4, 20, 6.6], [44.6, 4.4, 42.6, 6.6]], '#3a2a22', 1);
      P(g, [22.6, 15.6, 25.6, 6.6, 31, 4.6, 36.4, 6.6, 39.4, 15.4, 31, 13.2], '#a8302a', { sd: 1.2, hl: 0.5, ln: 0.7 });
      P(g, [22, 15.8, 31, 13.2, 40, 15.4, 40, 17.4, 31, 15.4, 22.2, 18], gold, { sd: 0.4, hl: 0.7, ln: 0.5 });
    }
    line(g, [22, 18, 23.4, 28, 26.6, 35.6], '#3a2a22', 0.7);
  },
  back: function (g, S) {
    var ar = [[12, 26, 8, 12], [14, 25, 12, 10.6], [16, 25, 16, 11.6]];
    strokes(g, ar, ink, 1.6); strokes(g, ar, S.wa ? gold : '#c8a070', 0.8);
    multi(g, ar.map(function (p) { return [p[2] - 1.6, p[3] + 4, p[2], p[3], p[2] + 1.6, p[3] + 4]; }), S.wa ? '#fff2b0' : '#c8302e', { sd: 0, hl: 0.3, ln: 0.5 });
    P(g, [9.6, 26, 17.6, 24.4, 21, 44, 14.6, 46.4], '#6a4a2a'); line(g, [10.6, 29.6, 18.2, 28], gold, 0.9);
  },
  front: function (g) { strokes(g, [[26, 38, 33, 45.4], [38, 38, 32.6, 43]], '#3a2222', 1.7); strokes(g, [[22, 46.4, 42, 46.4], [27, 47.4, 27, 50], [32, 47.4, 32, 50], [37, 47.4, 37, 50]], gold, 1.2); },
  prop: function (g, S) {
    bow(g, '#8a5a34');
    if (S.wa) { g.save(); g.rotate(-0.22); arrow(g, -1, gold, '#fff2b0'); g.rotate(0.44); arrow(g, -1, gold, '#fff2b0'); g.restore(); arrow(g, -1, gold, '#fff2b0'); glow(g, 12, -1, 4, '#fff2b0', 0.4); }
    else arrow(g, -1);
  }
});

hero('choemuseon', { repl: 1, rot: [0.5, 1.2, 0.1], beard: 'short',
  hat: function (g, S) {
    multi(g, [[18, 13, 11, 16, 8.6, 26, 11.6, 26, 13.6, 19, 19, 17], [18, 17.6, 13.6, 21, 13, 30, 15.6, 30, 16.6, 24, 20, 20.6]], A.BLACK);
    cap(g, S._hc, [44, 18, 31, 16, 24, 18], 25);
    P(g, [19.4, 17, 19, 9, 24, 5.6, 31, 4.6, 38, 5.6, 42.8, 9, 42.8, 16.6, 31, 13.8], A.BLACK, { sd: 1.4, hl: 0.6, ln: 0.7 });
    strokes(g, [[19.6, 12.6, 42.6, 12.2], [31, 4.8, 31, 12.4]], '#4a4a56', 0.8);
    g.save(); g.globalAlpha = 0.4; dot(g, 29, 31.4, 1.8, '#3a3a40'); g.restore();
    if (S.wa) dots(g, [[50, 9, 1], [53, 14, 0.8], [48, 4.6, 0.7]], 0.8, '#ff9a2a');
  },
  back: function (g, S) {
    if (S.wa) {
      var rk = [[16, 42, 3.6, 10], [17, 42, 8.6, 6], [18, 42, 14, 5], [19, 42, 19, 7]], tb = rk.map(function (p) { var dx = (p[2] - p[0]) * 0.16, dy = (p[3] - p[1]) * 0.16; return [p[2] - dx * 1.6, p[3] - dy * 1.6, p[2] - dx * 0.2, p[3] - dy * 0.2]; });
      strokes(g, rk, ink, 1.8); strokes(g, rk, '#c8a070', 0.9); strokes(g, tb, ink, 3.4); strokes(g, tb, '#c8302e', 2.2);
      multi(g, rk.map(function (p) { return [p[2] - 1.4, p[3] + 0.6, p[2] + 0.3, p[3] - 3.4, p[2] + 1.4, p[3] + 0.4]; }), silver, { sd: 0, hl: 0.4, ln: 0.5 });
      P(g, [11.6, 34, 20.6, 32, 22, 46, 14, 47.6], '#6a4a2a'); line(g, [12.6, 37, 21, 35.2], gold, 0.9); return;
    }
    line(g, [8.6, 19, 21, 45], ink, 6.4); line(g, [8.6, 19, 21, 45], '#a8863a', 5); strokes(g, [[8, 24.6, 13.2, 22.2], [11.6, 32.2, 16.8, 29.8], [15.2, 39.6, 20.4, 37.2]], '#6a5422', 1.1); oval(g, 8.2, 18.2, 2.9, 2.3, '#3a3028', -0.4);
  },
  front: function (g) { line(g, [24, 38, 40, 47], '#5a4a3a', 1.5); line(g, [22, 46, 42, 46], '#c8a050', 1.5); oval(g, 26.6, 49, 2.6, 2.4, '#3a3028'); },
  prop: function (g, S) {
    line(g, [0, 8, 0, -7], ink, 3); line(g, [0, 8, 0, -7], wood, 1.8);
    P(g, [-2.6, -6, 2.6, -6, 2.6, -19, 3.4, -20.6, 3.4, -23, -3.4, -23, -3.4, -20.6, -2.6, -19], '#a8863a', { sd: 0.9, hl: 0.7, ln: 0.7 }); strokes(g, [[-2.6, -10, 2.6, -10], [-2.6, -15, 2.6, -15]], '#6a5422', 0.9);
    dot(g, -3.2, -8, 1.1, '#ff8a2a');
    if (S.wa || S.pose === 'atk') { flame(g, 0, -23, 0.62, '#ff8a2a', yellow); g.save(); g.globalAlpha = 0.7; blobs(g, [[-4.6, -31], [4, -34]], 2.8, 2.2, '#c8c8d0'); g.restore(); }
  }
});

hero('link', { repl: 1, rot: ROT.bow, dx: 1.6, dy: -8,
  hat: function (g, S) {
    P(g, [18.6, 9, 9, 11.6, 3, 22, 5.4, 30.6, 10, 21.6, 17.6, 18.6], '#3a8a3a');
    multi(g, [[15.6, 17.6, 19.6, 17.6, 20, 29, 16.6, 27.4], [22, 15.6, 31, 12, 45.6, 14.4, 46.2, 21, 42.8, 17, 40, 22.6, 36.6, 16.4, 33, 22.4, 29.6, 17, 26, 24.4, 24.2, 18.6, 22.4, 30.6, 19.4, 29.6, 19, 18]], S._hc);
    P(g, [16.6, 19.6, 17.6, 9.6, 25, 5.4, 34, 5.2, 42, 8, 45.8, 14.4, 31, 11.8, 22, 15.6], '#3f963f', { sd: 1.4, hl: 0.6, ln: 0.7 });
    line(g, [17.6, 17.6, 22, 14.4, 31, 10.8, 45, 13], '#246024', 0.8);
    if (S.wa) { glow(g, 51, 9, 4.4, '#bfe8ff', 0.45); blobs(g, [[48, 6.8], [54, 6.8]], 2.4, 1.1, '#e8f4ff', 0.4); dot(g, 51, 9, 1.7, '#e8f8ff'); }
  },
  face: function (g, S) { P(g, [22, 25, 14.6, 21.6, 20.6, 30.4], skinOf(S), { sd: 0.6, hl: 0.3, ln: 0.6 }); dot(g, 22.6, 33, 0.8, '#3a6ab0'); },
  back: function (g, S) {
    var hl = [[6.6, 20.6, 13.6, 17.4], [9, 14.6, 7.4, 10.8]];
    line(g, [9, 14.6, 22, 44], ink, 3.2); line(g, [9, 14.6, 22, 44], S.wa ? '#bfe8ff' : silver, 1.7); strokes(g, hl, ink, 2.8); strokes(g, hl, '#5a3a9a', 1.6);
    if (S.wa) { glow(g, 14, 26, 6, '#bfe8ff', 0.3); spark(g, 5.6, 8.6, 2, '#e8f8ff'); }
    P(g, [5, 25, 19.6, 22.6, 21, 38, 13, 48.6, 5.6, 40], '#2f5fb8'); line(g, [6.6, 26.6, 18.4, 24.6, 19.4, 37.4, 13, 46, 7, 39.4, 6.6, 26.6], silver, 0.9);
  },
  front: function (g) { line(g, [27, 38, 32, 42.6, 37, 38], '#ece6d2', 1.2); line(g, [24, 38.6, 40, 47], ink, 2.6); strokes(g, [[24, 38.6, 40, 47], [22, 46.2, 42, 46.2]], '#7a5434', 1.6); P(g, [30.4, 44.8, 33.6, 44.8, 33.6, 47.6, 30.4, 47.6], gold, { sd: 0, hl: 0.5, ln: 0.5 }); },
  prop: function (g, S) {
    bow(g, '#8a5a34');
    if (S.wa) { line(g, [-8, -1, 9, -1], '#fff2b0', 2); line(g, [-8, -1, 9, -1], white, 0.9); glow(g, 11, -1, 5, '#fff2b0', 0.4); spark(g, 11, -1, 3.2, '#fff6c8'); }
    else arrow(g, -1);
  }
});



hero('samyeong', { repl: 1, rot: ROT.pole, dx: 2.4, beard: 'long',
  hat: function (g, S) {
    strokes(g, [[29.6, 21.6, 35.4, 21], [38, 21, 43, 21.6]], ink, 1.6);
    strokes(g, [[27, 15.6, 31, 14.8, 35, 15.6], [28.6, 18, 31.6, 17.4, 34.6, 18]], 'rgba(120,80,60,.5)', 0.6);
  },
  back: function (g, S) {
    if (S.wa) multi(g, [-1.25, -0.8, -0.35, 0.1, 0.55, 1, 1.45].map(function (a) { var x = 31 + Math.sin(a) * 17, y = 23 - Math.cos(a) * 14.5, c = Math.cos(a), s = Math.sin(a); return [[-3.6, 4], [-2.6, -2], [0, -6], [2.6, -2], [3.6, 4]].reduce(function (r, p) { r.push(x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c); return r; }, []); }), '#f4b4c2', { sd: 0.5, hl: 0.5, ln: 0.6 });
    oval(g, 12, 38, 9, 10.4, '#c8a868'); ring(g, 12, 38, 5, 5.8, '#8a6a34', 0.8); strokes(g, [[12, 28, 12, 33], [4, 38, 7.6, 38], [12, 43.6, 12, 48]], '#8a6a34', 0.6);
  },
  front: function (g, S) {
    if (S.wa) { P(g, [22, 38, 30, 38, 42, 45.6, 42, 47, 34, 47, 22, 41.4], '#b8302a'); strokes(g, [[30, 38, 42, 45.6], [25, 39.6, 37, 47]], gold, 0.8); }
    var bd = [], i, a; for (i = 0; i < 9; i++) { a = 0.2 + i / 8 * 2.74; bd.push([31.6 + Math.cos(a) * 7.6, 37.8 + Math.sin(a) * 5.4, i === 4 ? 1.7 : 1.25]); }
    dots(g, bd.map(function (p) { return [p[0], p[1], p[2] + 0.5]; }), 1, ink); dots(g, bd, 1, '#8a5a34'); dot(g, bd[4][0], bd[4][1], 1.3, '#c0404c');
  },
  prop: function (g, S) {
    var mc = S.wa ? gold : '#b89a5a', i;
    pole(g, 25, S.wa ? '#a8863a' : '#6a4a2a', 13);
    for (i = 0; i < 2; i++) { g.beginPath(); g.moveTo(4, -29); T.E(g, 0, -29, 4, 4.4); [[-5.6, -25], [5.6, -25], [-4.4, -30.6], [4.4, -30.6]].forEach(function (p) { g.moveTo(p[0] + 1.4, p[1]); T.E(g, p[0], p[1], 1.4, 1.5); }); g.lineWidth = i ? 1.1 : 2.3; g.strokeStyle = i ? mc : ink; g.stroke(); }
    if (S.wa) { glow(g, 0, -29, 7, '#fff2b0', 0.35); spark(g, 0, -29, 2.2, '#fff6c8'); }
  }
});

hero('luffy', { repl: 1, rot: [0, 0.2, -0.2],
  hat: function (g, S) {
    if (S.wa) {
      spikes(g, '#f4f2ec', [[17, 20, 10, 15, 3], [18, 13, 12, 6, 3.2], [22.6, 8.6, 20, 2.4, 3.2], [29, 6.6, 29.6, 1.4, 3.2], [35.6, 6.6, 38.6, 1.6, 3.2], [41, 9, 47, 4, 3.2], [45, 14, 52, 11, 3]]);
      cap(g, '#f4f2ec', [44, 16, 40.6, 19.6, 37.6, 15, 34, 19.6, 30.6, 15, 27, 20, 24, 16.6], 26);
      strokes(g, [[29.6, 21.6, 31.6, 19.6, 35, 21], [38, 21, 41, 19.6, 43.4, 21.6]], '#f4f2ec', 1.5); eyes(g, S, '#e8502c', 1.4);
    } else {
      cap(g, S._hc, [44, 18, 41, 21.6, 38, 17.6, 35, 22, 32, 17.6, 29, 22, 26, 18, 23.6, 23], 27);
      oval(g, 31, 14.8, 19.6, 3.7, '#e8c86a');
      P(g, [22, 14.4, 22.6, 7.6, 26, 4.8, 31, 4.2, 36, 4.8, 39.4, 7.6, 40, 14.4], '#ecd078', { sd: 1.4, hl: 0.6, ln: 0.7 });
      P(g, [22.2, 10.6, 39.8, 10.6, 40, 13.6, 22, 13.6], '#c8282e', { sd: 0.4, hl: 0.3, ln: 0.5 });
      strokes(g, [[14, 15.6, 20, 16.6], [42, 16.6, 48, 15.6], [27, 5.6, 27.6, 10], [35, 5.6, 34.6, 10]], '#b89a4a', 0.6);
    }
  },
  face: function (g, S) {
    strokes(g, [[30.6, 30.6, 32.6, 31.4, 34.8, 30.4], [31.8, 30, 31.6, 31.8], [33.6, 30.2, 33.6, 32]], '#7a3a34', 0.8);
    P(g, [34.4, 32, 42, 31, 41, 35, 35.4, 35.4], white, { sd: 0, hl: 0, ln: 0.8 }); strokes(g, [[35, 33.6, 41.6, 33], [38.2, 31.6, 38.2, 35]], ink, 0.5);
  },
  back: function (g, S) {
    if (!S.wa) return;
    oval(g, 13.6, 34, 8.6, 9.6, '#e8c86a'); ring(g, 13.6, 34, 5, 5.6, '#c8282e', 1.5); line(g, [20, 28, 26, 38], '#b89a4a', 0.7);
  },
  front: function (g, S) {
    P(g, [28, 38, 36, 38, 35, 47, 29, 47], skinOf(S), { sd: 0.6, hl: 0.3, ln: 0.5 }); strokes(g, [[29.6, 40, 34.4, 45], [34.4, 40, 29.6, 45]], '#a8503c', 1);
    line(g, [22, 46.6, 42, 46.6], yellow, 1.6);
    if (S.wa) blobs(g, [[20, 38.6], [24.4, 39.4], [28.6, 38.6], [35.4, 39.4], [39.6, 38.6], [44, 39.4]], 3.2, 2.6, '#f8f6f0');
  },
  prop: function (g, S) {
    var sk = skinOf(S), k = S.wa ? 1.7 : 1.15;
    if (S.pose === 'atk') { line(g, [-12, 1, 4, -3], ink, 5); line(g, [-12, 1, 4, -3], T.css(sk), 3.6); g.translate(6, 0); }
    if (S.wa) { g.save(); g.globalAlpha = 0.8; blobs(g, [[-7, -11], [8.6, -12], [0, 5]], 3.2, 2.5, '#f8f6f0'); g.restore(); }
    fist(g, sk, k);
  }
});

hero('naruto', { repl: 1, rot: [0.2, 0.7, -0.3],
  hat: function (g, S) {
    spikes(g, S._hc, [[17, 16, 9, 11, 3.2], [19.6, 10, 13.6, 3, 3.2], [25.6, 7.4, 23, 1, 3.2], [32, 6.6, 33, 0.8, 3.2], [38.6, 7.6, 42.6, 1.6, 3.2], [43.6, 11.6, 51, 6, 3.2], [45.6, 17, 53.4, 15, 2.6]]);
    cap(g, S._hc, [44, 16, 40.6, 19.4, 37.6, 15, 34, 19.4, 30.6, 15, 27, 19.6, 24, 16.6], 24);
    multi(g, [[16.6, 19.4, 10, 19, 4.6, 24, 9.6, 22.6, 16.8, 22], [16.6, 22.6, 11.6, 25.6, 9, 32, 12.6, 29, 17, 25]], '#22284a');
    P(g, [16, 18.6, 31, 13.6, 46.2, 16.4, 46.2, 19.8, 31, 17.2, 16.2, 22.2], '#2a3260', { sd: 0.5, hl: 0.4, ln: 0.6 });
    if (S.wa) { eyes(g, S, '#f0a020', 1.5); g.save(); g.globalAlpha = 0.85; multi(g, [[12, 9, 9, 2, 13.6, 5, 15.6, 0.6, 17.6, 7], [47, 6, 50, 0.6, 51.6, 4.6, 55, 2.6, 52, 9.6]], '#ffd24a', { sd: 0, hl: 0.4, ln: 0.5 }); g.restore(); }
  },
  face: function (g, S) {
    strokes(g, [29.2, 30.8, 32.4].reduce(function (a, y, i) { a.push([25.6, y, 30, y + (i - 1) * 0.5], [41, y + (i - 1) * 0.5 - 0.2, 44, y - 0.2]); return a; }, []), '#5a3a3a', S.wa ? 1 : 0.7);
  },
  back: function (g, S) {
    if (!S.wa) return;
    multi(g, [[23, 21, 9, 25, 4.6, 48, 22, 48], [39, 22, 53, 26, 57, 48, 42, 48]], '#f6f4ee');
    multi(g, [[4.6, 48, 6, 41, 9.4, 45.6, 11.6, 39.6, 14.6, 45.6, 17.6, 40.6, 22, 48], [42, 48, 45, 42, 48, 46, 50.6, 40.6, 53.6, 46, 57, 48]], '#d8342c', { sd: 0.4, hl: 0.3, ln: 0.5 });
  },
  front: function (g, S) {
    P(g, [22, 38, 42, 38, 42, 40.6, 32, 43, 22, 40.6], '#2a2a3a', { sd: 0.5, hl: 0.3, ln: 0.5 }); line(g, [32, 43, 32, 47], '#c9d2e4', 0.9);
    if (S.wa) strokes(g, [[22.6, 38, 25, 47], [41.4, 38, 39, 47]], '#f6f4ee', 1.8);
  },
  prop: function (g, S) {
    if (S.wa) {
      glow(g, 0, -9, 9, sky, 0.35); oval(g, 0, -9, 6, 6, '#6ab8ff'); dot(g, 0, -9, 3, '#d8f0ff');
      curve(g, -5, -9, -3, -15, 3, -13.6, white, 1); curve(g, 5, -9, 3, -3, -3, -4.4, white, 1); return;
    }
    P(g, [-1.9, -5, 0, -15, 1.9, -5, 0, -3], '#3a3a48', { sd: 0.5, hl: 0.6, ln: 0.7 });
    line(g, [0, -3, 0, 3], '#e8e2d0', 1.8); ring(g, 0, 5, 1.7, 1.7, ink, 2); ring(g, 0, 5, 1.7, 1.7, '#3a3a48', 1);
  }
});



hero('janggeum', { repl: 1,
  hat: function (g, S) {
    cap(g, S._hc, [44, 20, 40, 14, 34, 12, 30, 13.6, 26, 19, 23.6, 27], 30);
    if (S.wa) {
      blobs(g, [[15.6, 21], [15, 14.6], [17.6, 9], [22.6, 5.6], [28.6, 4.2], [34.6, 4.2], [40.4, 5.8], [45, 9.6], [47.4, 15]], 4.4, 3.6, S._hc);
      dots(g, [[22.6, 6], [31.6, 4.4], [40.4, 6]], 1.8, gold); dots(g, [[22.6, 6], [40.4, 6]], 0.8, '#6ac0a0'); dot(g, 31.6, 4.4, 0.8, red);
      line(g, [16, 23, 14.6, 30], '#c8302e', 1.4);
    } else {
      P(g, [19.6, 14, 23.6, 7, 40, 5.6, 44.6, 11.4, 40, 10, 26, 11, 17.6, 22.6, 14, 21.6], A.BLACK, { sd: 0.8, hl: 0.5, ln: 0.7 }); line(g, [34, 6.4, 33, 12.6], '#3a343c', 0.6);
    }
    line(g, [19, 26.6, 26, 25.2], ink, 1.8); line(g, [19, 26.6, 26, 25.2], S.wa ? gold : silver, 0.9);
  },
  back: function (g, S) {
    blobs(g, [[18.6, 26], [16, 31], [14.4, 36], [14, 41]], 3, 3.2, S._hc);
    P(g, [11.6, 43, 16.6, 43, 18.6, 52, 15, 48.6, 11, 52], '#c8302e');
  },
  front: function (g, S) {
    strokes(g, [[26, 38, 33, 44.6], [38, 38, 32.6, 42.6]], white, 1.5);
    P(g, [31.6, 43, 27, 45.6, 30.6, 46, 29.6, 51.6, 33, 45.6], '#a83a5a', { sd: 0.4, hl: 0.3, ln: 0.5 });
    if (S.wa) { strokes(g, [[22.6, 38.4, 25.6, 44], [41.4, 38.4, 38.4, 44]], gold, 0.9); line(g, [37.6, 45, 37.6, 50.6], red, 1); dot(g, 37.6, 45, 1.3, red); }
  },
  prop: function (g, S) {
    if (S.wa) {
      P(g, [-5.6, -6, 5.6, -6, 3.8, -0.6, -3.8, -0.6], '#bcd8c8', { sd: 0.8, hl: 0.6, ln: 0.7 }); oval(g, 0, -6, 5.6, 1.5, '#5a3a2a');
      strokes(g, [[-2, -8, -3.8, -10, -3.4, -12.6, -1.6, -14.6], [2, -8.6, 3.8, -11, 3.4, -14, 1.6, -16.6]], 'rgba(255,255,255,.8)', 1);
      var nd = [[7, -4, 9.6, -17], [9, -3.6, 13, -15.6], [11, -3, 16, -13.6]]; strokes(g, nd, ink, 1.3); strokes(g, nd, gold, 0.7); return;
    }
    curve(g, -5, -5.6, 0, -13.6, 5, -5.6, ink, 2.2); curve(g, -5, -5.6, 0, -13.6, 5, -5.6, '#8a6a3a', 1.1);
    P(g, [-5.6, -6, 5.6, -6, 4.4, 0.6, -4.4, 0.6], '#a8803e', { sd: 0.8, hl: 0.5, ln: 0.7 }); strokes(g, [[-5, -3.6, 5, -3.6], [-4.6, -1.2, 4.6, -1.2]], '#6a4a22', 0.6);
    blobs(g, [[-2.6, -7.2], [0.6, -8], [3.4, -7]], 2, 1.3, '#5e9a48', 0.5); dot(g, -0.6, -6.4, 0.9, '#c8302e');
  }
});

hero('seondeok', { repl: 1,
  hat: function (g, S) {
    cap(g, S._hc, [44, 21, 41, 16.6, 36, 15.6, 31, 15.6, 26, 18, 24, 26], 32);
    P(g, [43.4, 16, 46.6, 21, 46.2, 31, 44, 24], S._hc);
    var up = [23.4, 31, 38.6].map(function (x, i) { var t = i === 1 ? 3.4 : 4.6; return [x, 14.6, x, t + 7.6, x - 2.9, t + 7.6, x - 2.9, t + 5.6, x - 2.9, t + 7.6, x + 2.9, t + 7.6, x + 2.9, t + 5.6, x + 2.9, t + 7.6, x, t + 7.6, x, t + 3.6, x - 2.5, t + 3.6, x - 2.5, t + 1.6, x - 2.5, t + 3.6, x + 2.5, t + 3.6, x + 2.5, t + 1.6, x + 2.5, t + 3.6, x, t + 3.6, x, t]; });
    if (S.wa) up.push([19.6, 14, 14, 8, 10.6, 9, 14, 8, 13.4, 3.6], [42.6, 13.6, 48, 7.6, 51.4, 8.6, 48, 7.6, 48.6, 3.4]);
    strokes(g, up, ink, 2.6); strokes(g, up, gold, 1.4);
    P(g, [18.6, 17.6, 31, 13.6, 43.8, 16.6, 43.8, 19.6, 31, 16.6, 18.8, 20.6], gold, { sd: 0.5, hl: 0.8, ln: 0.6 });
    dots(g, [[21.6, 17.6], [26.4, 16.2], [31.2, 15.7], [36, 16.2], [40.6, 17.6]], 0.9, '#4aa888');
    var dl = S.wa ? 11 : 6; strokes(g, [[19.6, 20.6, 19.6, 20.6 + dl], [44.6, 19.6, 44.6, 19.6 + dl]], gold, 0.8);
    multi(g, [[18.2, 20.6 + dl, 21, 20.6 + dl, 19.6, 23.6 + dl], [43.2, 19.6 + dl, 46, 19.6 + dl, 44.6, 22.6 + dl]], gold, { sd: 0, hl: 0.5, ln: 0.5 });
  },
  back: function (g, S) {
    P(g, [22, 22, 12, 26, 9, 42, 13, 48, 23, 47, 24, 30], S._hc);
    if (!S.wa) return;
    g.save(); g.globalAlpha = 0.6; strokes(g, [[2.6, 22, 5, 15.6, 3.4, 9.6, 7.6, 4.6], [53, 4, 57.6, 9, 60, 15.6]], '#fff2b0', 0.6); g.restore();
    sparks(g, [[2.6, 22, 2.2], [5, 15.6, 1.6], [3.4, 9.6, 1.6], [7.6, 4.6, 2.2], [53, 4, 1.6], [57.6, 9, 1.6], [60, 15.6, 2.2]], '#fff6c8');
  },
  front: function (g) {
    line(g, [25, 38, 32, 45.4, 39, 38], ink, 2.8); line(g, [25, 38, 32, 45.4, 39, 38], gold, 1.7); dot(g, 32, 47.2, 0.9, red);
    strokes(g, [[22, 47.6, 42, 47.6], [26, 48.4, 26, 51.6], [30, 48.4, 30, 51.6], [34, 48.4, 34, 51.6], [38, 48.4, 38, 51.6]], gold, 1.2);
  },
  prop: function (g, S) {
    if (S.wa) {
      var sc = [[0, 8, 0, -14.6], [-4.4, -17, -2.6, -15, 0, -14.4, 2.6, -15, 4.4, -17]]; strokes(g, sc, ink, 2.6); strokes(g, sc, gold, 1.4);
      glow(g, 0, -22, 6.4, '#fff2b0', 0.4); spark(g, 0, -22, 4.6, '#fff6c8'); dot(g, 0, -22, 1.2, white); return;
    }
    curve(g, 0, 6, 1.6, -4, -1, -12, ink, 2); curve(g, 0, 6, 1.6, -4, -1, -12, '#4a7a3a', 1);
    blobs(g, [[3.6, -5], [-3.4, -8]], 3, 1.5, '#5e9a48', 0.5);
    blobs(g, [[-3.4, -15], [1.4, -15.6], [-1, -18.6], [-4, -12], [2, -12]], 2.7, 2.5, '#e86a8a'); dot(g, -1, -14.6, 1.5, '#f6d0a0');
  }
});



hero('euljimundeok', { repl: 1, beard: 'long',
  hat: function (g, S) {
    P(g, [15, 18, 22.4, 17, 23, 30.6, 19.6, 33.6, 15, 30.6], '#3a4a6a');
    P(g, [28.6, 6.4, 25.6, 1.6, 29.2, 3.2, 31, 0.8, 32.8, 3.2, 36.4, 1.6, 33.4, 6.4], '#c8302e', { sd: 0.4, hl: 0.3, ln: 0.6 });
    multi(g, [[15.8, 21.6, 11.6, 16.6, 16, 17.6], [46.6, 20, 51, 15, 46.4, 16.2]], '#c8a050', { sd: 0.3, hl: 0.6, ln: 0.6 });
    dome(g, '#5a6a8a'); rim(g, gold);
    strokes(g, [[21, 7.4, 19.6, 16.6], [26, 5.4, 25.2, 15.4], [31, 4.6, 31, 14.4], [36, 5.4, 36.8, 15], [41, 7.4, 42.4, 16.2], [15.6, 22, 22.6, 21.4], [15.6, 26, 22.6, 25.4], [15.6, 30, 22.6, 29.4]], '#2a3852', 0.7);
    dot(g, 31, 5.6, 1.4, gold); brows(g, 1);
  },
  back: function (g, S) {
    if (!S.wa) return;
    multi(g, [[0, 52, 1.6, 36, 7, 27, 14, 28.6, 10, 32.6, 12.6, 40, 17, 52], [47, 52, 51.6, 37, 57.6, 30, 63, 33, 58.6, 35.6, 60.6, 44, 63, 52]], '#3a7ad0');
    strokes(g, [[3, 40, 4.6, 34, 8, 31, 12.6, 30], [52.6, 42, 54, 37, 57, 34.4, 61.6, 33.6]], '#d8f0ff', 1.1);
    dots(g, [[14.6, 27.6], [10.6, 25], [63, 31], [58, 28]], 1, '#e8f8ff');
  },
  front: function (g) {
    strokes(g, [[21, 40.6, 23, 42.8, 25, 40.6, 27, 42.8, 29, 40.6, 31, 42.8, 33, 40.6, 35, 42.8, 37, 40.6, 39, 42.8, 41, 40.6], [23, 43.4, 25, 45.6, 27, 43.4, 29, 45.6, 31, 43.4, 33, 45.6, 35, 43.4, 37, 45.6, 39, 43.4]], '#1a2a4a', 0.6);
    line(g, [22, 46.6, 42, 46.6], gold, 1.6); dot(g, 32, 46.6, 1.2, '#a8302a');
  },
  prop: function (g, S) {
    if (S.wa) {
      P(g, [-2.6, -2, 3.4, -3, 7, -9, 1.6, -15, 5, -22, 12, -25.6, 11, -21, 6.6, -19, 9, -13.6, 5.6, -7.6, 3, 2.6, -2.6, 3], '#f4eeda', { sd: 0.8, hl: 0.5, ln: 0.7 });
      strokes(g, [[0, -0.4, 2.6, -1], [3.6, -8.6, 5.6, -10], [4.6, -14, 6.4, -15], [7.6, -21.6, 9.6, -22.6]], '#2a2a34', 0.9);
      line(g, [-3, -3, -3, 4], ink, 2.6); line(g, [-3, -3, -3, 4], '#6a3a2a', 1.4); return;
    }
    P(g, [-5.4, -8, 5.4, -9, 5.4, -1, -5.4, 0], '#f4eeda', { sd: 0.8, hl: 0.5, ln: 0.7 }); strokes(g, [[-3.4, -6, 3.6, -6.6], [-3.4, -4.2, 2.6, -4.8], [-3.4, -2.4, 1.6, -3]], '#2a2a34', 0.7);
    var rl = [[-5.6, -9.6, -5.6, 1.4], [5.6, -10.4, 5.6, 0.4]]; strokes(g, rl, ink, 2.8); strokes(g, rl, '#6a3a2a', 1.6);
  }
});

hero('jeongyakyong', { repl: 1, beard: 'short',
  hat: function (g, S) {
    cap(g, S._hc, [44, 18, 31, 16, 24, 18], 25);
    if (S.wa) {
      P(g, [19, 17, 20, 9, 23, 12, 26, 5, 29, 10, 31, 3.6, 33, 10, 36, 5, 39, 12, 42, 9, 43, 16.6, 31, 13.6], A.BLACK, { sd: 1.2, hl: 0.6, ln: 0.7 });
      line(g, [21.6, 15, 22.6, 12.6, 26, 8, 29, 12, 31, 7, 33, 12, 36, 8, 39.4, 12.6, 40.6, 14.8], '#5a5a66', 0.6);
      glasses(g, '#3a2a22'); return;
    }
    g.save(); g.globalAlpha = 0.88; oval(g, 31, 15.4, 19.6, 3.2, '#1e1a22'); g.restore();
    T.part(g, function (g) { T.RR(g, 25, 4, 12, 11.4, 3.2); }, '#1e1a22', { sd: 1.2, hl: 0.5, ln: 0.7 }); line(g, [25.2, 12.6, 36.8, 12.6], '#4a4450', 0.8);
    dots(g, [[20.6, 19], [21.4, 24], [23, 29], [26, 34]], 0.8, '#e8a040');
  },
  back: function (g, S) {
    var fr = [[3.6, 52, 10, 7, 16.4, 52], [6, 34, 14, 34]], by = S.wa ? 15 : 25;
    strokes(g, fr, ink, 2.4); strokes(g, fr, wood, 1.3);
    dot(g, 10, 8, 2.4, ink); dot(g, 10, 8, 1.5, '#8a8e9a');
    line(g, [10, 10, 10, by], '#e8e2d0', 0.8);
    P(g, [6, by, 14, by, 14.6, by + 6, 5.4, by + 6], '#9a9aa4');
    if (S.wa) strokes(g, [[3, by + 9, 5, by + 11], [17, by + 9, 15, by + 11], [10, by + 9.6, 10, by + 12]], '#fff2b0', 0.8);
  },
  front: function (g) { strokes(g, [[26, 38, 33, 45], [38, 38, 32.6, 43]], '#fff8ea', 1.5); strokes(g, [[23, 44.6, 41, 44.6], [30, 44.6, 29, 50.6], [31.6, 44.6, 32, 50]], '#3a5a9a', 1); },
  prop: function (g, S) {
    if (S.wa) {
      multi(g, [[-6.6, -3.4, 5.4, -3.4, 5.4, 0.4, -6.6, 0.4], [-6.6, -11.8, 5.4, -11.8, 5.4, -8, -6.6, -8]], '#3a5a9a', { sd: 0.6, hl: 0.4, ln: 0.7 });
      P(g, [-5.4, -7.6, 6.6, -7.6, 6.6, -3.8, -5.4, -3.8], '#a8803e', { sd: 0.6, hl: 0.4, ln: 0.7 }); P(g, [-5.4, -16, 6.6, -16, 6.6, -12.2, -5.4, -12.2], '#8a3a3a', { sd: 0.6, hl: 0.4, ln: 0.7 });
      strokes(g, [[-5.8, -1.5, -2.8, -1.5], [-4.6, -5.7, -1.6, -5.7], [-5.8, -9.9, -2.8, -9.9], [-4.6, -14.1, -1.6, -14.1]], white, 0.9);
      line(g, [8.6, 2, 10.4, -17], '#8a5a34', 1.3); P(g, [9.6, -17, 11.4, -17, 10.8, -21], '#2a2a34', { sd: 0, hl: 0, ln: 0.5 }); return;
    }
    P(g, [-6, -8.6, 5, -8.6, 5, -0.6, -6, -0.6], '#3a5a9a', { sd: 0.7, hl: 0.4, ln: 0.7 }); P(g, [-5, -7.6, -3, -7.6, -3, -3, -5, -3], white, FL); dots(g, [[4, -7], [4, -5], [4, -3], [4, -1.6]], 0.4, white);
    line(g, [7.6, 3, 9, -14], '#8a5a34', 1.3); P(g, [8.2, -14, 10, -14, 9.4, -18], '#2a2a34', { sd: 0, hl: 0, ln: 0.5 });
  }
});

hero('newton', { repl: 1, beard: 0, hair: '#d8d0bc',
  hat: function (g, S) {
    blobs(g, [[17.6, 16], [16.4, 22], [16.6, 28], [17.6, 34]], 4, 3.6, S._hc);
    cap(g, S._hc, [44.6, 20, 42, 14.6, 37, 12.6, 34, 14.6, 31, 12.6, 27, 15, 24, 22], 30);
    blobs(g, [[45.6, 19], [46.6, 24.6], [46.2, 30], [45, 35]], 2.6, 3.2, S._hc);
    strokes(g, [[34, 5.6, 34, 13], [24, 8, 21.6, 12, 21.6, 17], [41, 8.6, 43.4, 11, 44, 15]], '#a8a294', 0.7);
    if (S.wa) { ring(g, 31, 8.6, 21, 4.8, 'rgba(255,230,150,.85)', 0.9); dot(g, 10.6, 9.6, 1.8, '#6ab8ff'); dot(g, 51, 7.4, 1.4, '#e8a040'); }
  },
  back: function (g, S) { P(g, [16, 12, 9.6, 24, 8.6, 40, 14, 46, 22.6, 44, 23.6, 22], S._hc); blobs(g, [[10, 41], [15, 45], [20.6, 44.6]], 3, 2.6, S._hc); },
  front: function (g) {
    P(g, [29, 38, 35, 38, 36, 42, 33.8, 41.4, 34.2, 46, 32, 44.4, 29.8, 46, 30.2, 41.4, 28, 42], white, { sd: 0.5, hl: 0.3, ln: 0.6 });
    dots(g, [[39, 41], [39, 44], [39, 47]], 0.8, gold);
  },
  prop: function (g, S) {
    if (S.wa) {
      line(g, [-12, -6, -1, -9], white, 1.4);
      P(g, [-5, -3, 0, -14, 5, -3], '#d8f0ff', { sd: 0.6, hl: 0.8, ln: 0.7 });
      [['#e8342c', -15], ['#f08a2a', -12.4], ['#f5cf3f', -9.8], ['#4aa858', -7.2], ['#3a7ad0', -4.6], ['#7a4fa8', -2]].forEach(function (c) { line(g, [2.6, -8, 15, c[1]], c[0], 1.1); }); return;
    }
    strokes(g, [[0, -22, 0, -19], [-3, -21, -3, -18.6], [3, -21, 3, -18.6]], '#fff8ea', 0.7);
    oval(g, 0, -11, 5, 4.8, '#d8342c'); line(g, [0, -15.4, 0.8, -17.6], '#5a3a22', 1); oval(g, 2.8, -17.2, 2.2, 1.1, '#5e9a48', -0.4); dot(g, -1.8, -12.6, 1, '#ff9a8a');
  }
});

hero('yoda', { repl: 1, rot: [0.1, 0.9, -0.3], beard: 0,
  hat: function (g, S) {
    strokes(g, [[21, 13, 17, 10, 15, 9.6], [24, 10, 21, 6.6, 20, 5.6], [28.6, 8.6, 27, 5.6, 27, 4.6], [39.6, 9.6, 41, 6.4, 43.6, 5.6], [42.6, 12, 45, 9.6, 48, 9.6]], '#e8e4dc', 1.1);
    strokes(g, [[27, 15.6, 32, 14.4, 38, 15.6], [28, 18.2, 32.6, 17.2, 37.6, 18.2]], 'rgba(60,90,40,.55)', 0.7);
    if (S.wa) { var rk = [[8, 12, 12.6, 9, 15.6, 13, 12, 16.6], [50, 6.6, 55, 6, 56, 10.6, 51.6, 12], [8, 35, 12.4, 33, 13.4, 37.6, 9, 39]]; multi(g, rk, '#8a8a8e'); strokes(g, rk.reduce(function (a, p) { a.push([p[0] + 1, p[7] + 2.6, p[0] + 1, p[7] + 5], [p[4] - 1, p[7] + 2.6, p[4] - 1, p[7] + 4.6]); return a; }, []), 'rgba(220,255,220,.7)', 0.7); }
  },
  face: function (g, S) {
    multi(g, [[19.6, 23.6, 4.6, 17.6, 8.6, 24.4, 18.6, 30.6], [43.6, 21.6, 58, 15.6, 55, 22.6, 44.6, 28.4]], skinOf(S), { sd: 1, hl: 0.5, ln: 0.7 });
    strokes(g, [[8.6, 20.6, 17.6, 26], [54, 19, 46, 24]], '#c88a8a', 0.9);
  },
  front: function (g) { P(g, [21, 38, 43, 38, 40, 42.8, 32, 45, 24, 42.8], '#d0c098', { sd: 0.6, hl: 0.4, ln: 0.6 }); line(g, [27, 38.6, 32, 44, 37, 38.6], '#8a7a52', 0.8); line(g, [22, 46.6, 42, 46.6], '#4e3a26', 1.5); },
  prop: function (g, S) {
    if (S.wa) { saber(g, '#6aff7a', 27); return; }
    line(g, [0, 12, 0.6, -6, -1, -14, 3, -19], ink, 3); line(g, [0, 12, 0.6, -6, -1, -14, 3, -19], '#7a5a34', 1.7); dot(g, 3.2, -19.2, 1.5, '#7a5a34');
  }
});



hero('darthvader', { cape: 1, repl: 1, rot: [0.25, 1, -0.4], beard: 0, pal: { eye: '#e8b020', s: '#e6d8cc', S: '#c0b0a6' },
  hat: function (g, S) {
    var mk = '#2c2c36', dk = '#16161c', gy = '#8a8e9a';
    if (S.wa) {
      P(g, [19.6, 23, 31, 19.6, 37.6, 20, 36, 24, 38, 27.6, 35.6, 31, 37.6, 34.6, 35.6, 39.4, 33, 39.8, 26, 37.8, 20.6, 31.6], mk, { sd: 1, hl: 0.5, ln: 0.7 }); line(g, [39.6, 20.6, 42.6, 29.6], '#a85248', 0.9);
      oval(g, 32.4, 26, 3.1, 2.7, dk); line(g, [28.6, 22.4, 36, 21.6], dk, 1.1);
      P(g, [32.6, 31.6, 36.6, 31.4, 36, 37.6], '#6a6a78', { sd: 0.5, hl: 0.5, ln: 0.6 }); dots(g, [[31.4, 25, 0.8], [29.6, 34.4, 1.1]], 1, gy);
    } else {
      P(g, [19.6, 23, 31, 19.6, 45, 21.6, 45.4, 30, 41.6, 37, 33, 39.8, 26, 37.8, 20.6, 31.6], mk, { sd: 1, hl: 0.5, ln: 0.7 });
      blobs(g, [[32.4, 26], [40.6, 25.8]], 2.9, 2.7, dk); strokes(g, [[28.6, 22.4, 36, 21.6], [37.6, 21.6, 44, 22.4]], dk, 1.1);
      P(g, [32.6, 31.6, 41.4, 31, 37.2, 38], '#6a6a78', { sd: 0.5, hl: 0.5, ln: 0.6 }); strokes(g, [[34.6, 32, 35.4, 36], [37, 31.8, 37.2, 37], [39.4, 31.8, 38.6, 35.6]], dk, 0.5);
      dots(g, [[31.4, 25, 0.8], [39.8, 24.8, 0.7], [29.6, 34.4, 1.1], [43, 33.4, 1]], 1, gy);
    }
    P(g, [13.6, 31, 12.6, 20, 16, 10.4, 23, 5.4, 31, 4.2, 39, 5.4, 46, 10.4, 49.4, 20, 49.4, 29.6, 45.4, 23.6, 38, 20.4, 31, 19.4, 24, 20.8, 19.6, 25], '#1c1a22', { sd: 1.8, hl: 0.9, ln: 0.7 });
    line(g, [31, 4.6, 31, 19.4], '#3a3a46', 0.8); curve(g, 18, 12, 24, 7, 30, 6, 'rgba(255,255,255,.35)', 1);
    if (S.wa) { line(g, [38, 6, 36.6, 11, 39.6, 14, 37.6, 20], '#4a4a56', 0.8); spark(g, 52, 12, 1.8, '#ff8a7a'); }
  },
  front: function (g) {
    P(g, [20, 38, 44, 38, 42, 41.4, 32, 43, 22, 41.4], '#22202a', { sd: 0.6, hl: 0.7, ln: 0.6 }); strokes(g, [[26, 38.6, 26, 41.6], [29, 38.6, 29, 41.6], [32, 38.6, 32, 41.6], [35, 38.6, 35, 41.6], [38, 38.6, 38, 41.6]], '#4a4a56', 0.6);
    line(g, [22, 46.6, 42, 46.6], '#3a3a46', 1.9); P(g, [29.6, 45.2, 34.4, 45.2, 34.4, 48, 29.6, 48], '#8a8e9a', { sd: 0, hl: 0.5, ln: 0.5 });
  },
  prop: function (g, S) {
    saber(g, '#ff3a3a', S.wa ? 31 : 27);
    if (S.wa) strokes(g, [[1, -14, 4.6, -16, 3, -19, 6.6, -21], [-1, -22, -4.6, -24, -3, -27, -6, -29]], '#ffb0a0', 0.9);
  }
});

hero('wednesday', { repl: 1, dx: 4.6, dy: -1,
  hat: function (g, S) {
    cap(g, S._hc, [44.6, 21, 41.6, 15.6, 36.6, 12.4, 34, 12, 30, 13.6, 26, 19, 23.6, 26], 27);
    blobs(g, [[19.6, 30], [18.6, 35], [18.4, 40], [18.6, 45], [45, 26], [45.6, 31], [45.4, 36]], 2.7, 3, S._hc); dots(g, [[18.6, 48.6, 1.3], [45.2, 39.4, 1.2]], 1, '#5a3a9a');
    strokes(g, [[30.2, 21.8, 35, 21.8], [38.2, 21.8, 42.6, 21.8]], ink, 1);
    T.part(g, A.el(37, 32.2, 2.6, 1.3), skinOf(S), FL); line(g, [35.2, 32.4, 38.8, 32.4], '#5a3a3a', 0.8);
    strokes(g, [[31.4, 30, 34, 30.2], [39, 30, 41.4, 29.8]], 'rgba(90,60,90,.5)', 0.7);
  },
  back: function (g, S) {
    if (!S.wa) return;
    line(g, [33, 12, 52, 46], ink, 2.2); line(g, [33, 12, 52, 46], '#8a8e9a', 1.1);
    P(g, [3.6, 20, 7.6, 11.6, 18, 5.6, 33, 2.6, 48, 5.6, 58.4, 11.6, 62.4, 20, 57, 17, 52, 20.4, 46, 17, 40, 20.4, 33, 17, 26, 20.4, 20, 17, 14, 20.4, 9, 17], '#2a2434', { sd: 1.4, hl: 0.6, ln: 0.7 });
    strokes(g, [[33, 3, 9, 16.6], [33, 3, 20, 16.6], [33, 3, 46, 16.6], [33, 3, 57, 16.6]], '#5a5468', 0.7); dots(g, [[9, 17.6], [20, 17.6], [46, 17.6], [57, 17.6], [33, 3.2, 1.2]], 0.8, '#d8d4e0');
    strokes(g, [[57, 17.4, 57, 26], [54.2, 26.2, 59.8, 29], [54.2, 29, 59.8, 26.2]], '#16141a', 0.6); dot(g, 57, 27.6, 1.8, '#16141a');
  },
  front: function (g) {
    P(g, [26, 38, 32, 41.6, 38, 38, 37.4, 43, 32, 40.8, 26.6, 43], white, { sd: 0.4, hl: 0.3, ln: 0.6 }); dots(g, [[32, 42.6], [32, 45.2], [32, 47.6]], 0.7, '#ece8e0');
  },
  prop: function (g, S) {
    var sk = skinOf(S), fg = [-4.4, -1.5, 1.5, 4.4].map(function (x) { return [x * 0.6, -8, x, -1.4]; }); fg.push([-3.6, -10, -7.4, -6.4]);
    strokes(g, fg, ink, 2.8); strokes(g, fg, T.css(sk), 1.6);
    oval(g, 0, -10.6, 4.6, 3.8, sk); strokes(g, [[-3, -13.8, 3, -13.8], [-2, -14.8, -2, -12.8], [0, -14.8, 0, -12.8], [2, -14.8, 2, -12.8]], '#3a3640', 0.6);
  }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools, W = DS.WI;
if (!A || !T || !W) return;
var ink = '#222039', white = '#fff8ea', black = '#1e1e26', gold = '#f0c860', dgold = '#b8862e', red = '#d8342c', dred = '#8a1e22', steel = '#9aa4bc', silver = '#d6dce6';
var sky = '#8fd0ff', wood = '#7a5434', dwood = '#4e3420', hemp = '#c8b890', pink = '#f0a0b8', cream = '#fff1b6', leaf = '#5a9a4a', jade = '#8ad0b0';
var line = T.line, curve = T.curve, dot = T.dot;
var OPT = { sd: 1, hl: 0.6, ln: 0.65 };
function shape(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, OPT); }
function soft(g, p, c) { T.part(g, function (g) { T.blob(g, p); }, c, OPT); }      // 둥글린 덩어리
function flat(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 0, hl: 0, ln: 0 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }

function multi(g, ps, c) { T.part(g, function (g) { ps.forEach(function (p) { T.poly(g, p); }); }, c, OPT); }
function ovals(g, es, c) { T.part(g, function (g) { es.forEach(function (e) { g.moveTo(e[0] + e[2], e[1]); T.E(g, e[0], e[1], e[2], e[3]); }); }, c, { sd: 0.9, hl: 0.55, ln: 0.6 }); }
function dots(g, ps, r, c) { g.beginPath(); ps.forEach(function (p) { g.moveTo(p[0] + r, p[1]); T.E(g, p[0], p[1], r, r); }); g.fillStyle = c; g.fill(); }
function lines(g, segs, c, w) { g.beginPath(); segs.forEach(function (s) { g.moveTo(s[0], s[1]); for (var i = 2; i < s.length; i += 2) g.lineTo(s[i], s[i + 1]); }); g.lineWidth = w || 0.8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.stroke(); }
function rim(g, segs, c, w) { lines(g, segs, ink, w + 1.3); lines(g, segs, c, w); }      // 테두리 있는 굵은 줄 (자루 · 뿔 · 활)
function ring(g, x, y, a, b, c, w, r) { g.save(); g.lineWidth = w; g.strokeStyle = c; g.beginPath(); T.E(g, x, y, a, b, r); g.stroke(); g.restore(); }

function star(g, x, y, r, c) { flat(g, [x, y - r, x + r * 0.26, y - r * 0.26, x + r, y, x + r * 0.26, y + r * 0.26, x, y + r, x - r * 0.26, y + r * 0.26, x - r, y, x - r * 0.26, y - r * 0.26], c); }
function flame(g, x, y, k, c, c2) {
  shape(g, [x - 3 * k, y, x - 3.6 * k, y - 5 * k, x - 1.2 * k, y - 3.4 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 3.6 * k, y - 5.6 * k, x + 3 * k, y, x, y + 2 * k], c);
  if (c2) dot(g, x, y - 1.4 * k, 1.5 * k, c2);
}
function skinP(g, S, p) { T.part(g, function (g) { T.poly(g, p); }, S.C ? S.C('s') : '#f2d6b0', { sd: 0.8, hl: 0.4, ln: 0.65 }); }

function scales(g, x0, x1, y, c) { var p = [], x, i = 0; for (x = x0; x <= x1 + 0.01; x += 2.2, i++) p.push(x, y + (i % 2 ? 1.6 : 0)); line(g, p, c, 0.7); }

function cap(g, c, fr, low, top) {
  var f = fr || [41, 15, 36, 17, 31, 14, 26, 17, 22, 15], y = low || 28, t = top || 6.4;
  T.part(g, function (g) { g.moveTo(15, y); g.quadraticCurveTo(13.2, t + 0.6, 31, t); g.quadraticCurveTo(47.6, t + 0.6, 46, 19); for (var i = 0; i < f.length; i += 2) g.lineTo(f[i], f[i + 1]); g.lineTo(22, y); g.closePath(); }, c, OPT);
}
function spikes(g, c, a) { multi(g, a.map(function (p) { var w = p[4] || 3; return [p[0] - w, p[1], p[2], p[3], p[0] + w, p[1]]; }), c); }
function eyes(g, c, r) { dot(g, 32.8, 27, r || 1.5, c); dot(g, 40.2, 26.8, (r || 1.5) * 0.85, c); dot(g, 32.3, 25, 0.6, white); dot(g, 39.8, 24.8, 0.5, white); }      // 빛나는 눈 (눈 자리는 art2 face 와 같다)
function brows(g, c, w) { lines(g, [[30.2, 21.4, 34.8, 22.8], [38.4, 22.8, 42.6, 21.4]], c || ink, w || 0.9); }

function helm(g, c, trim, neck) {
  if (neck) { shape(g, [15, 19, 13.4, 33, 17, 37, 22.6, 35.6, 23.4, 21], neck); lines(g, [[14.4, 25, 22.8, 24.4], [14, 29.4, 22.8, 28.8], [14.6, 33.6, 22.6, 33]], 'rgba(255,255,255,.28)', 0.6); }
  shape(g, [15.8, 20, 16.8, 11.6, 22, 6.4, 31, 4.6, 40, 6.4, 45.2, 11.6, 46.2, 18, 31, 15], c);
  shape(g, [15.8, 20, 31, 15, 46.2, 18, 48, 20.6, 31, 17.6, 16, 22.6], trim);
}

function pole(g, c, len, w, dn) { rim(g, [[0, dn == null ? 9 : dn, 0, -len]], c, w || 1.5); }
function sword(g, len, wd, c, gc, hc) {      // 칼: 날 · 피홈 · 날 빛 · 날밑 · 자루 · 자루 끝
  shape(g, [-wd, -2, -wd, -len + wd * 2.4, 0, -len, wd, -len + wd * 2.4, wd, -2], c);
  line(g, [0, -4, 0, -len + wd * 2.6], 'rgba(40,50,80,.5)', 0.6); line(g, [wd - 0.5, -3, wd - 0.5, -len + wd * 2.4], white, 0.5);
  rim(g, [[0, 5.4, 0, -1]], hc, 1.5); rim(g, [[-wd - 2.6, -1.8, wd + 2.6, -1.8]], gc, 1.6);
  dot(g, 0, 6.4, 1.8, ink); dot(g, 0, 6.4, 1.1, gc);
}
function charm(g, x, y, r) {      // 부적 한 장
  g.save(); g.translate(x, y); g.rotate(r);
  shape(g, [-2.2, -11, 2.2, -11, 2.2, -1, -2.2, -1], '#f0d070'); lines(g, [[0, -9.6, 0, -2.4], [-1.2, -7.6, 1.2, -7.6], [-1.2, -4.6, 1.2, -4.6]], red, 0.6);
  g.restore();
}
function none() {}

var WA = {};
function hero(id, o) {
  var w = W[id], k = 'p3' + id; if (!w || !w.look) return;
  var L = w.look, ti = o.tilt || [0.05, 0.32];
  A.HAT[k] = function (g, S) { try { dot(g, 33.5, 16.5, 1.5, T.css(S.C('s'))); } catch (x) {} if (o.hat) o.hat(g, S); };      // 민머리 바탕(art2 의 bald)이 찍는 이마 점을 살빛으로 덮고 머리를 그린다
  A.FRONT[k] = o.front || none; A.FACE[k] = o.face || none;
  A.PROP[k] = o.prop ? function (g, S, h) {
    g.save(); g.translate(h[0], h[1]); g.rotate(S.pose === 'atk' ? ti[1] : S.pose === 'hit' ? -0.18 : ti[0]);
    if (S.ride) g.translate(4, -12);      // 탄 사람은 말 목에 가리지 않게 든 것을 올린다
    o.prop(g, S); g.restore();
  } : none;
  if (o.prop) A.REPL[k] = 1;      // 병과의 무기 대신 든다 (초상에도 보인다)
  L.head = 'bald'; L.hat = k; L.front = k; L.face = k; L.prop = k;
  if (o.back) { A.BACK[k] = o.back; L.back = k; }
  if (o.beard !== undefined) { if (o.beard) L.beard = o.beard; else delete L.beard; }
  if (o.wa) { var p = {}, q; for (q in (L.pal || {})) p[q] = L.pal[q]; for (q in o.wa) p[q] = o.wa[q]; WA[id] = p; }
}
var H1 = DS.artHuman;
if (H1) DS.artHuman = function (g, S) {
  var id = S && S.wa && !S.maskOnly && typeof S.wi === 'string' && Object.prototype.hasOwnProperty.call(WA, S.wi) ? S.wi : null;
  if (!id) return H1.apply(this, arguments);
  var L = W[id].look, keep = L.pal; L.pal = WA[id];
  try { return H1.apply(this, arguments); } finally { L.pal = keep; }
};
var CAPE = [23, 21, 9, 25, 5, 47, 22, 47];



hero('arthur', {
  hat: function (g, S) {
    shape(g, [15, 26, 13.4, 33.6, 17, 36, 21, 33, 22.4, 26], S._hc);
    cap(g, S._hc, [44, 17, 40, 14.6, 36, 18, 32, 14.6, 28, 18.6, 25, 22, 23.4, 29], 30);
    if (S.wa) {
      soft(g, [20.6, 13, 22.6, 5.6, 31, 3.4, 39.4, 5.6, 41.6, 13], '#a8202a');
      shape(g, [18.6, 16.8, 18.2, 8, 22.4, 11.6, 25, 5, 28.2, 11, 31, 3.6, 33.8, 11, 37, 5, 39.6, 11.6, 43.8, 8, 43.4, 16.8, 31, 13.8], gold);
      lines(g, [[31, 4, 31, 0.6], [29.4, 2, 32.6, 2]], gold, 1.2);
      dots(g, [[18.2, 7.6], [25, 4.6], [37, 4.6], [43.8, 7.6]], 1, white);
    } else {
      shape(g, [19.4, 16.8, 19.2, 11, 23, 13.2, 26, 9, 29, 12.8, 31, 7.6, 33, 12.8, 36, 9, 39, 13.2, 42.8, 11, 42.6, 16.8, 31, 14], gold);
    }
    curve(g, 19.6, 16, 31, 13, 42.4, 16, dgold, 0.7);
    dot(g, 31, 13.6, 1.5, red); dots(g, [[24.6, 14.4], [37.4, 14.4]], 0.9, '#3a6ab0');
  },
  front: function (g, S) {
    lines(g, [[27, 42, 27, 53], [37, 42, 37, 53]], gold, 0.8);
    line(g, [21, 49, 42, 49], dwood, 1.8); dot(g, 32, 49, 1.4, gold);
    if (S.wa) { ovals(g, [[22, 39.4, 2.8, 2.3], [26, 40, 2.8, 2.3], [30, 40.4, 2.8, 2.3], [34, 40.4, 2.8, 2.3], [38, 40, 2.8, 2.3], [42, 39.4, 2.8, 2.3]], white); dots(g, [[22.4, 39.8], [26.4, 40.6], [30.4, 40.8], [34.4, 40.8], [38.4, 40.4], [42, 39.8]], 0.55, black); }
    else { line(g, [24, 39.2, 32, 41.4, 40, 39.2], gold, 1.1); dots(g, [[24, 39.2], [40, 39.2]], 1.2, gold); }
  },
  tilt: [0.3, 0.5],
  prop: function (g, S) {
    if (S.wa) line(g, [0, -3, 0, -32.6], '#fff0a8', 7.2);
    sword(g, 32, 2.3, silver, gold, '#2f4f9a');
    lines(g, [[-4.9, -1.8, -5.6, 0.4], [4.9, -1.8, 5.6, 0.4]], gold, 1.3);
    if (S.wa) { lines(g, [[-5, -27, -8, -30], [5, -27, 8, -30], [-6, -17, -9.6, -17], [6, -17, 9.6, -17]], cream, 0.9); star(g, 0, -33, 3.2, white); }
  }
});

hero('cheokjungyeong', {
  wa: { a: '#2a2a32', A: '#16161c', b: '#d8342c' },
  hat: function (g, S) {
    helm(g, '#4a4a56', '#70707e', '#2e2e38');
    lines(g, [[31, 5, 31, 15], [23.4, 8, 24.6, 17], [38.6, 8, 38, 16.4]], '#8a8a96', 0.9);
    dots(g, [[20, 13], [27.4, 9.6], [34.6, 9.6], [42, 12.6]], 0.7, silver);
    line(g, [31, 4.6, 31, 1.4], steel, 1.4);
    shape(g, [31, 1, 27, 1.4, 24.4, 6, 28, 4.6, 29.6, 7.4, 31, 4.4, 32.4, 7.4, 34, 4.6, 37.6, 6, 35, 1.4], red);
    brows(g, ink, 1.4);
    line(g, [27.6, 29.6, 30.6, 33.6], '#a84a44', 0.9);
    if (S.wa) { multi(g, [[19.6, 10.6, 13.6, 7.6, 12.4, 1, 16.8, 4.8, 23, 7.2], [42.4, 10.6, 48.4, 7.6, 49.6, 1, 45.2, 4.8, 39, 7.2]], gold); dot(g, 32.8, 26.8, 1.3, '#ff6a4a'); dot(g, 40.2, 26.6, 1.1, '#ff6a4a'); }
  },
  back: function (g, S) {
    shape(g, [23, 21, 9, 25, 4, 45, 8, 48, 10, 43, 13, 48, 16, 43, 19, 48, 22, 47], S.wa ? '#6a1418' : '#4a2026');
    lines(g, [[11, 33, 3.6, 26.6], [14, 41, 5, 37.6]], hemp, 1); multi(g, [[3.6, 26.6, 1, 26.6, 2.6, 23.4, 5.6, 25], [5, 37.6, 2.4, 38.4, 3, 35, 6.4, 35.6]], white);
  },
  front: function (g) {
    scales(g, 22.4, 41.4, 41, '#70707e'); scales(g, 22.4, 41.4, 44.6, '#70707e');
    line(g, [21, 49.6, 42, 49.6], red, 2.2); shape(g, [29, 49, 33, 49, 34.4, 54.6, 31, 52.4, 27.6, 54.6], red);
  },
  tilt: [0.3, 0.5],
  prop: function (g, S) {
    if (S.wa) line(g, [0, -3, 0, -34], '#e8442c', 10);
    shape(g, [-3.6, -2, -3.6, -27, 0, -34, 3.6, -27, 3.6, -2], '#3a3a46');
    line(g, [3, -3, 3, -27, 0.4, -33], silver, 0.9); line(g, [0, -4, 0, -26], '#22222a', 0.7);
    rim(g, [[0, 6, 0, -1]], dred, 1.5); rim(g, [[-6, -1.8, 6, -1.8]], '#8a8a96', 1.8);
    ring(g, 0, 8.4, 2, 2, ink, 2); ring(g, 0, 8.4, 2, 2, steel, 0.9);
    curve(g, 0, 10.4, -3.6, 12.6, -2.4, 16.6, red, 1.3);
    if (S.wa) dots(g, [[-6, -22], [6.4, -14], [-5.6, -8], [5, -30]], 0.8, '#ffb060');
  }
});



hero('ondal', {
  wa: { a: '#8a2a2a', A: '#5e1a1a', b: '#e2c058', q: '#a8282e', Q: '#6e1a1e', m: '#aab2c2' },
  hat: function (g, S) {
    if (S.wa) {
      multi(g, [[21.6, 9, 15, 1, 13, -4, 18, -0.6, 24, 7.4], [40, 8.4, 45.4, 1, 47.6, -4, 43, -0.4, 37.6, 7]], white);
      lines(g, [[15.6, 0.4, 18, 1.6], [17.6, 3.4, 20.2, 4.4], [45.2, 0.4, 42.8, 1.6], [43.4, 3.4, 40.8, 4.4]], dwood, 0.8);
      helm(g, '#5a6074', gold, '#3e4250');
      lines(g, [[31, 5, 31, 15], [23.4, 8, 24.6, 17], [38.6, 8, 38, 16.4]], silver, 0.7);
      line(g, [31, 4.6, 31, 1.6], gold, 1.4); oval(g, 31, 0.6, 2.2, 2.2, red);
      brows(g, ink, 1.2); return;
    }
    spikes(g, S._hc, [[17, 22, 10, 25, 2.6], [17, 15, 9.6, 13, 2.8], [20, 10, 14.6, 4.6, 2.8], [40.6, 9, 45, 4, 2.6]]);
    cap(g, S._hc, [44, 16, 40, 13, 36, 17, 32, 13.6, 28, 17.6, 25, 15, 23, 20], 27);
    oval(g, 30.6, 5, 3.8, 3.6, S._hc);
    shape(g, [17.4, 19.4, 10, 20, 5.6, 25.6, 9.6, 25, 13, 22.6, 17.6, 21.8], '#a89870');
    shape(g, [17, 18.6, 31, 13.4, 45.6, 16.6, 45.4, 19.4, 31, 16.4, 17.4, 21.6], hemp);
    line(g, [27.2, 8.4, 34, 8.6], hemp, 1.5);
    line(g, [38.6, 32, 47, 30.4, 51.6, 27], leaf, 0.9); shape(g, [51.6, 27, 53, 23.6, 55.6, 24.6, 54, 27.6], '#7ac45a');
  },
  back: function (g, S) {
    if (S.wa) {
      shape(g, CAPE, '#a8282e');
      line(g, [14, 50, 9.6, 0], wood, 1.6); shape(g, [9.6, 0.6, 0.6, 2.6, 4, 6, 0.8, 9.6, 10.4, 9], red); line(g, [9.6, 1.6, 2.6, 3.4], gold, 0.7);
      return;
    }
    shape(g, [22, 37, 12, 39, 7, 47, 12, 50, 22, 48], '#8a6a44'); dots(g, [[11, 44], [15, 41], [16, 46.6]], 1, '#5e4630');
    curve(g, 12, 21, 3, 36, 14, 51, ink, 2.8); curve(g, 12, 21, 3, 36, 14, 51, wood, 1.5); line(g, [12, 21, 14, 51], cream, 0.5);
  },
  front: function (g, S) {
    if (S.wa) { shape(g, [26, 38, 38, 38, 36, 42, 28, 42], gold); scales(g, 22.4, 41.4, 43.6, silver); line(g, [22, 47.6, 42, 47.6], '#3a2a22', 1.6); dot(g, 32, 47.6, 1.3, gold); return; }
    ovals(g, [[23.6, 39.6, 2.7, 2.3], [27.4, 40.2, 2.7, 2.3], [31.2, 40.4, 2.7, 2.3], [35, 40.2, 2.7, 2.3], [38.8, 39.6, 2.7, 2.3]], '#a8845a');
    line(g, [22, 47.4, 42, 47.4], hemp, 1.5); line(g, [30, 47.4, 29, 52], hemp, 1.1);
  },
  prop: function (g, S) {
    if (S.wa) { pole(g, wood, 29); shape(g, [-2.3, -28.6, 0, -38, 2.3, -28.6, 0, -26.6], silver); shape(g, [-3.2, -26.6, 0, -27.6, 3.2, -26.6, 2.2, -22, 0, -24.6, -2.2, -22], red); return; }
    shape(g, [-1.6, 6, -1.6, -8, -3.6, -19, -2.8, -24.6, 0, -26.6, 2.8, -24.6, 3.6, -19, 1.6, -8, 1.6, 6], '#8a6038');
    dots(g, [[-1, -17], [1.2, -21.6], [0.4, -12.6]], 0.8, dwood); line(g, [-1.6, -4, 1.6, -4], hemp, 1);
  }
});

hero('mulan', {
  hat: function (g, S) {
    shape(g, [44, 16, 46.6, 24, 45.4, 31, 43.6, 23], S._hc);
    if (S.wa) {
      cap(g, S._hc, [44, 17, 40, 19.6, 36, 18.6, 32, 19.8, 28, 18.6, 25, 21, 23.6, 28], 33);
      shape(g, [16, 24, 8, 27, 1.6, 36, 7, 35.4, 4, 43.6, 10.6, 40, 12, 46.6, 17.6, 39, 22, 31], S._hc);
      T.part(g, function (g) { [0, 1, 2, 3, 4].forEach(function (i) { var a = i * 1.2566 - 1.57, x = 22 + Math.cos(a) * 2.6, y = 15.6 + Math.sin(a) * 2.6; g.moveTo(x + 2 * Math.cos(a), y + 2 * Math.sin(a)); T.E(g, x, y, 2, 1.5, a); }); }, white, { sd: 0.4, hl: 0.3, ln: 0.5 });
      dot(g, 22, 15.6, 1, gold); return;
    }
    cap(g, S._hc, [44, 17, 40, 19.6, 36, 18.6, 32, 19.8, 28, 18.6, 25, 21, 23.6, 28], 30);
    oval(g, 29, 4.2, 4.6, 4, S._hc);
    shape(g, [25, 8, 18, 9.6, 12.6, 15.6, 17, 14.4, 21, 11.8, 25, 10.2], '#b8282e');
    shape(g, [24.4, 6.8, 33.8, 7.2, 33.6, 9.8, 24.4, 9.6], red);
    line(g, [22, 2.4, 36.4, 5.4], gold, 1); dot(g, 22, 2.4, 1, gold);
  },
  back: function (g, S) {
    shape(g, CAPE, '#8a2026');
    rim(g, [[11, 29, 21, 50]], '#6e1a1e', 1.8); line(g, [10.4, 27.8, 11.6, 30.2], gold, 1.6);
  },
  front: function (g) {
    ovals(g, [[21.6, 39.8, 3.5, 2.7], [41.4, 39.8, 3.1, 2.5]], '#3a3a44');
    scales(g, 23.4, 40.6, 43.4, '#c8a050'); scales(g, 23.4, 40.6, 46.6, '#c8a050');
    shape(g, [25, 37.4, 39, 37.4, 36.4, 40.8, 32, 42.4, 27.6, 40.8], red);
  },
  tilt: [0.3, 0.5],
  prop: function (g, S) {
    if (S.wa) line(g, [0, -3, 0, -27.4], '#ffd0e0', 5.4);
    sword(g, 27, 1.5, silver, gold, '#6e1a1e');
    curve(g, 0, 7.6, -3.6, 10, -2.4, 14.6, red, 1.4); dot(g, -2.4, 15, 1.1, red);
    if (S.wa) dots(g, [[-5, -20], [5.4, -12], [-4.6, -7], [4, -27]], 1, '#ffd8e4');
  }
});



hero('jeongpyeonggu', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 15, 31, 12.6, 24, 15], 25);
    shape(g, [17.4, 19.6, 31, 13.6, 45.6, 17, 45.4, 20, 31, 16.6, 17.6, 22.4], black);
    oval(g, 30.6, 6.2, 3.4, 3.8, S._hc);
    line(g, [25.4, 5.2, 36, 7], gold, 1); dot(g, 36.4, 7.1, 0.9, red);
    dot(g, 22.6, 20.4, 1.1, jade);
    line(g, [21.6, 27, 15.4, 17.6], wood, 1.3); line(g, [15.4, 17.6, 13.6, 14.8], black, 1.7);
    if (S.wa) lines(g, [[49, 9, 56, 7.4], [50, 14, 58, 13], [48, 4.6, 53, 2.6]], 'rgba(255,255,255,.8)', 0.8);
  },
  back: function (g, S) {
    var tiers = S.wa ? [[-11, 0.74], [0, 1]] : [[0, 1]];
    tiers.forEach(function (t) {
      var up = t[0] + (S.pose === 'atk' ? -2 : 0), k = t[1], x = 31;
      multi(g, [-1, 1].map(function (d) { return [x, 29 + up, x + d * 27 * k, 15 + up, x + d * 29 * k, 20 + up, x + d * 25 * k, 22.6 + up, x + d * 26 * k, 27 + up, x + d * 20 * k, 27.6 + up, x + d * 19 * k, 31.6 + up, x + d * 13 * k, 31 + up, x + d * 10 * k, 35 + up]; }), '#e8dcc0');
      lines(g, [[x - 27 * k, 15 + up, x, 29 + up, x + 27 * k, 15 + up]], wood, 1.2);
      lines(g, [[x - 9 * k, 26.4 + up, x - 25 * k, 22.6 + up], [x - 7 * k, 28.4 + up, x - 19 * k, 31.6 + up], [x + 9 * k, 26.4 + up, x + 25 * k, 22.6 + up], [x + 7 * k, 28.4 + up, x + 19 * k, 31.6 + up]], '#a88a5a', 0.6);
    });
    if (S.wa) { curve(g, 4, 15, 0, 22, 3, 28, red, 1.3); curve(g, 58, 15, 62, 22, 59, 28, red, 1.3); }
  },
  front: function (g) {
    lines(g, [[23, 38.6, 40, 48], [40, 38.6, 23, 48]], '#8a6a44', 1.2); dot(g, 31.6, 43.4, 1.5, wood); dot(g, 31.6, 43.4, 0.6, dwood);
    line(g, [21, 49.4, 42, 49.4], dwood, 1.6); shape(g, [36, 49, 40.6, 49, 40.6, 53.4, 36, 53.4], '#8a6a44');
  },
  prop: function (g, S) {
    if (S.wa) {
      pole(g, wood, 16, 1.3);
      multi(g, [[0, -17, 6.4, -18.4, 6.4, -24], [0, -17, -6.4, -15.6, -6.4, -10]], white); multi(g, [[0, -17, 1.4, -23.4, 7, -23.4], [0, -17, -1.4, -10.6, -7, -10.6]], red);
      dot(g, 0, -17, 1.2, gold); return;
    }
    pole(g, wood, 13, 1.4, 7);
    shape(g, [-5.4, -19.4, 5.4, -19.4, 5.4, -12.6, -5.4, -12.6], '#a8845a'); lines(g, [[-3.6, -19.4, -3.6, -12.6], [3.6, -19.4, 3.6, -12.6]], dwood, 0.7);
  }
});

hero('seonnyeo', {
  wa: { a: '#fff0f4', A: '#e8c0cc', b: '#f0c860' },
  hat: function (g, S) {
    shape(g, [15, 24, 13, 38, 16.6, 44, 20.6, 40, 22, 26], S._hc);
    shape(g, [44, 16, 46.8, 24, 46, 36, 43.8, 30, 43.4, 22], S._hc);
    ring(g, 23.6, 2.6, 4, 5, ink, 3.6); ring(g, 38, 2.2, 4, 5, ink, 3.6); ring(g, 23.6, 2.6, 4, 5, S._hc, 2.3); ring(g, 38, 2.2, 4, 5, S._hc, 2.3);
    cap(g, S._hc, [44, 16.6, 38, 14, 33, 17.6, 28, 14.6, 25, 19, 23.6, 26], 30);
    if (S.wa) { shape(g, [25, 10.6, 25.6, 4.6, 28.6, 7.6, 31, 2.4, 33.4, 7.6, 36.4, 4.6, 37, 10.6], gold); dots(g, [[31, 6.6], [27.2, 8.6], [34.8, 8.6]], 0.9, red); }
    else { dot(g, 31, 9, 1.7, pink); dot(g, 31, 9, 0.7, cream); }
    line(g, [18.6, 10.6, 43.4, 9.6], gold, 1); line(g, [19, 10.6, 18.4, 16], gold, 0.7); dot(g, 18.4, 16.6, 1, sky);
    dot(g, 37, 20, 0.9, red);
  },
  back: function (g, S) {
    var c1 = '#cfe8f4', c2 = '#f4d0dc';
    if (S.wa) {
      multi(g, [[22, 36, 6, 21, 1.6, 25, 7, 27.6, 2.4, 32.6, 9, 34, 5.6, 39, 13, 38, 22, 42], [41, 36, 57, 21, 61.4, 25, 56, 27.6, 60.6, 32.6, 54, 34, 57.4, 39, 50, 38, 41, 42]], white);
      lines(g, [[20, 37.6, 8, 25], [19, 39, 8.6, 31.6], [43, 37.6, 55, 25], [44, 39, 54.4, 31.6]], '#c8d4e4', 0.6);
    }
    g.save(); g.lineCap = 'round'; g.lineWidth = 4.6; g.strokeStyle = ink;
    g.beginPath(); g.moveTo(17, 42); g.bezierCurveTo(-2, 22, 10, -3, 31, -2.4); g.bezierCurveTo(52, -3, 64, 22, 45, 42); g.stroke();
    g.lineWidth = 3.2; g.strokeStyle = c1; g.beginPath(); g.moveTo(17, 42); g.bezierCurveTo(-2, 22, 10, -3, 31, -2.4); g.stroke();
    g.strokeStyle = c2; g.beginPath(); g.moveTo(31, -2.4); g.bezierCurveTo(52, -3, 64, 22, 45, 42); g.stroke(); g.restore();
    shape(g, [17, 41, 8, 46, 4, 58, 10, 52, 14, 58, 18.6, 48], c1); shape(g, [45, 41, 54, 46, 58, 56, 53, 52, 49, 58, 45, 48], c2);
  },
  front: function (g) {
    line(g, [26, 37.6, 32, 41, 38, 37.6], white, 1.2);
    shape(g, [22, 41.6, 42, 41.6, 42, 44.2, 22, 44.2], '#e87a9a');
    shape(g, [32.4, 43.6, 34.6, 43.6, 37, 53.4, 34, 52], red); shape(g, [31.6, 43.6, 29.6, 52, 32.2, 50.6], '#c8302e'); dot(g, 33, 42.8, 1.6, red);
  },
  prop: function (g, S) {
    rim(g, [[-7, 3, 9.6, -7.4]], '#9ad8b0', 1.8); dots(g, [[-2, -0.1], [1.4, -2.2], [4.8, -4.4]], 0.6, '#2a5a44');
    curve(g, -7, 3, -9.6, 7, -7.4, 11.6, red, 1.2); dot(g, -7.4, 12, 1.1, red);
    if (S.wa) { star(g, 10.6, -13.6, 2.8, cream); star(g, 3.6, -18, 1.8, white); dot(g, 14, -8, 0.8, cream); }
  }
});

hero('aladdin', {
  hat: function (g, S) {
    if (S.wa) {
      shape(g, [34.6, 11, 33.4, 3, 36.6, -3.4, 40, 2, 37.4, 6, 37, 11], '#8a4ac0');
      soft(g, [16.4, 21, 15.6, 9.6, 22, 3.8, 31, 2.4, 40, 3.8, 46.6, 9.6, 46, 19.6, 31, 14.4], '#f4f0e6');
      curve(g, 18, 17, 30, 7.6, 44, 14.6, '#c0b8a8', 0.7); curve(g, 19, 11, 31, 4.8, 43, 8.6, '#c0b8a8', 0.7);
      oval(g, 35.4, 13, 2.1, 2.5, '#3a7ad0'); dot(g, 34.8, 12.2, 0.6, white);
      ring(g, 22.6, 31.4, 1.5, 1.7, gold, 1); return;
    }
    ovals(g, [[18, 20, 3.8, 3.4], [17, 13, 3.8, 3.4], [21, 8, 3.8, 3.4], [27, 5.6, 3.8, 3.4], [35, 5.6, 3.8, 3.4], [41, 8, 3.8, 3.4], [45, 13, 3.6, 3.4]], S._hc);
    cap(g, S._hc, [44, 18, 41, 14.6, 37.6, 18.6, 34, 14.6, 30.6, 19, 27, 15, 24, 20], 27);
    shape(g, [26, 9, 27.2, 2, 36.2, 2, 37.6, 9], red);
    line(g, [32, 2, 38.6, 0.6, 41, 5.6], black, 0.9); dot(g, 41, 6.4, 1.2, black);
  },
  back: function (g) {
    shape(g, [5, 57.4, 57, 57.4, 60.4, 60, 58, 62.6, 4, 62.6, 1.6, 60], '#6a2a8a');
    line(g, [6, 58.8, 56, 58.8], gold, 0.8);
    line(g, [6, 61.4, 10, 60, 14, 61.4, 18, 60, 22, 61.4, 26, 60, 30, 61.4, 34, 60, 38, 61.4, 42, 60, 46, 61.4, 50, 60, 54, 61.4, 57, 60.2], gold, 0.6);
    lines(g, [[2, 60, -0.6, 63.4], [4, 62.4, 2, 65], [60, 60, 62.6, 63.4], [58, 62.4, 60, 65]], gold, 0.8);
  },
  front: function (g, S) {
    multi(g, [[29.6, 38, 22, 37.6, 22, 50, 28, 50], [32.4, 38, 40, 37.6, 40, 50, 34, 50]], S.wa ? '#f4f0e6' : '#6a3a8a');
    lines(g, [[29.6, 38, 28, 50], [32.4, 38, 34, 50]], gold, 0.9);
    shape(g, [21, 46.6, 42, 45.8, 42, 49, 21, 49.8], red); shape(g, [23, 49, 27, 49, 26.4, 55, 23.4, 54], '#a8202a');
  },
  prop: function (g, S) {
    if (S.wa) {
      g.save(); g.globalAlpha = 0.92; shape(g, [9.6, -6.4, 12.6, -10, 9, -14, 5.6, -20, 8.6, -26.6, 15, -28, 19, -23, 17.4, -16.6, 13.4, -12.6, 14, -9.6, 11, -5.6], '#5aa8e8'); g.restore();
      dots(g, [[10.4, -22.6], [14.4, -23]], 1.1, white); dots(g, [[10.6, -22.4], [14.6, -22.8]], 0.5, ink); curve(g, 10, -19.4, 12.6, -17.6, 15.4, -19.6, white, 0.8);
      dot(g, 12, -27.6, 1, gold);
    } else { g.save(); g.globalAlpha = 0.7; ovals(g, [[12.4, -8.4, 1.6, 1.4], [14.6, -12, 2.2, 1.9]], '#b8d8f8'); g.restore(); }
    curve(g, -5, -1.6, -10, -4, -5, -6.4, ink, 2.4); curve(g, -5, -1.6, -10, -4, -5, -6.4, gold, 1.2);
    shape(g, [-5.4, -2.6, -3, 1.6, 3, 1.6, 5.6, -1, 10.6, -5.6, 9.6, -6.8, 4.6, -4.6, 1.6, -5.8, -2.6, -5.8], gold);
    shape(g, [-1.8, -5.8, 0, -8.4, 1.8, -5.8], gold); dot(g, 0, -9, 0.9, gold);
    line(g, [-2.6, 2.4, 2.6, 2.4], dgold, 1.3);
  }
});



hero('anyongbok', {
  wa: { a: '#2f5a9a', A: '#1e3c6a', b: '#f0ece2' },
  hat: function (g, S) {
    cap(g, S._hc, [44, 16, 31, 13.6, 24, 16], 27);
    if (S.wa) {
      g.save(); g.globalAlpha = 0.88; oval(g, 31, 14.8, 19.6, 3.2, '#1e1a22'); g.restore();
      shape(g, [24.6, 14, 25.6, 3.4, 36.4, 3.4, 37.4, 14], '#1e1a22'); line(g, [24.8, 11.6, 37.2, 11.6], '#4a4050', 1);
      dots(g, [[20, 17.6], [20.4, 21.4], [21.4, 25], [23, 28.6], [25.4, 31.8], [28.6, 34.6]], 0.9, '#e8a040');
      return;
    }
    shape(g, [17.4, 19.4, 31, 14, 45.6, 17, 45.4, 19.8, 31, 16.8, 17.6, 22.2], white);
    oval(g, 31, 14, 18.6, 3.2, '#c8a868');
    shape(g, [22.6, 13.6, 24, 6.4, 28, 3.8, 34, 3.8, 38, 6.4, 39.4, 13.6, 31, 12.2], '#d8b878');
    lines(g, [[25, 12.6, 27, 5.2], [29.6, 12.2, 30.4, 4.2], [34, 12.2, 33.6, 4.4], [37.6, 12.6, 36, 5.8]], '#a88850', 0.5);
    shape(g, [23, 10.2, 39, 10.2, 39.4, 12.2, 22.6, 12.2], '#3a5a7a');
    line(g, [20.6, 16, 24, 30, 30, 36], '#3a3a44', 0.6);
  },
  back: function (g, S) {
    line(g, [10, 60, 10, 3], wood, 1.6);
    shape(g, [9.6, 7, 0.6, 9, 0.6, 31, 9.6, 33], '#d8c8a0'); lines(g, [[0.8, 14.4, 9.6, 13], [0.8, 20, 9.6, 19], [0.8, 25.6, 9.6, 25]], '#a88850', 0.6);
    if (S.wa) { shape(g, [10, 2.6, 1, 0.6, 4, 3.8, 0.6, 6.6, 10, 6.2], red); }
    ring(g, 16, 46, 2.8, 3.2, ink, 2.4); ring(g, 16, 46, 2.8, 3.2, '#c8a868', 1.2);
  },
  front: function (g, S) {
    if (S.wa) {
      shape(g, [26, 37.6, 32, 43.6, 38, 37.6, 40, 39, 32, 46.4, 24, 39], '#f0ece2');
      line(g, [21, 48.4, 42, 48.4], black, 1.8); dot(g, 32, 48.4, 1.3, gold);
      shape(g, [35.6, 45.4, 41, 43.6, 41.8, 45.8, 36.4, 47.6], white); line(g, [38.2, 44.4, 39, 46.8], red, 0.9);
      return;
    }
    lines(g, [[26, 38, 29, 48], [38, 38, 35, 48]], '#a89f88', 1);
    line(g, [21, 48.6, 42, 48.6], '#c8a868', 1.6);
    line(g, [24, 48.6, 24, 51], '#c8a868', 0.7); shape(g, [24, 50.6, 22.4, 53.6, 24, 57, 22.6, 59.6, 25.4, 59.6, 24, 57, 25.6, 53.6], '#8ab0c8'); dot(g, 23.6, 52.6, 0.5, ink);
  },
  tilt: [0.24, 0.5],
  prop: function (g, S) {
    pole(g, wood, 19); line(g, [-2.6, 9, 2.6, 9], wood, 1.7);
    shape(g, [-2.6, -18, -3.4, -30, 0, -35, 3.4, -30, 2.6, -18], '#a8845a'); line(g, [0, -19, 0, -33], dwood, 0.6);
    if (S.wa) { shape(g, [0.6, -17.6, 7, -20, 10.6, -15.4, 6, -16.4, 1, -14.6], white); line(g, [-1.6, -16.4, 1.6, -16.4], red, 1.2); }
  }
});



hero('gwonyul', {
  hat: function (g, S) {
    if (S.wa) {
      helm(g, '#3a3e4c', gold, '#2f4f8a'); dots(g, [[16.6, 24], [20.6, 23.6], [16.4, 30], [20.4, 29.6]], 0.7, gold);
      lines(g, [[31, 5, 31, 15], [23.4, 8, 24.6, 17], [38.6, 8, 38, 16.4]], gold, 0.9);
      lines(g, [[31, 5, 31, 0.8], [28.2, 0.8, 28.2, 3, 33.8, 3, 33.8, 0.8]], gold, 1.2);
      shape(g, [29, 5, 25.6, 8, 28.6, 7.2, 31, 9.4, 33.4, 7.2, 36.4, 8, 33, 5], red);
      return;
    }
    shape(g, [16, 17, 22.6, 16.6, 23.4, 23, 22, 29, 19.8, 26, 17.6, 29.6, 15.8, 24], S._hc);
    oval(g, 31, 15, 18.6, 3.3, black);
    oval(g, 31, 10.6, 9.8, 6.2, black);
    curve(g, 21.6, 12.6, 31, 15.6, 40.4, 12.6, red, 1.2);
    curve(g, 33, 5.4, 41, -0.2, 49, 2.4, '#4f8a6a', 1.7); dot(g, 48.6, 2.4, 1.6, '#3a6ab0'); dot(g, 48.6, 2.4, 0.7, gold);
    shape(g, [30, 5.6, 26, 3.6, 22.6, 7.6, 26.6, 6.8, 28.4, 9.6, 31, 6.8], red); dot(g, 31, 5.2, 1.3, gold);
    dots(g, [[19.4, 18.6], [19.8, 22], [20.8, 25.4], [22.4, 28.6], [24.8, 31.6]], 0.9, '#e8a040');
  },
  back: function (g, S) {
    line(g, [18.6, 60, 18.6, 1.6], wood, 1.6); dot(g, 18.6, 1.6, 1.3, gold);
    shape(g, [18, 3, 3, 3, 6.6, 5.8, 2, 8.6, 6.6, 11.4, 2, 14.2, 6.6, 17, 18, 17], '#c8302e'); line(g, [16.4, 4.8, 8, 4.8, 10, 10, 8, 15.2, 16.4, 15.2], gold, 0.7);
    if (S.wa) { lines(g, [[49, 22, 53, 8], [53.6, 26, 58.6, 13], [57, 31, 62, 20]], hemp, 0.9); lines(g, [[49, 22, 48.2, 25], [53.6, 26, 52.6, 29], [57, 31, 56, 34]], '#ffb040', 1.6); multi(g, [[52, 9, 53.6, 5, 54.4, 9.6], [57.6, 14, 59.4, 10, 60, 14.6], [61, 21, 62.8, 17, 63.4, 21.6]], steel); }
  },
  front: function (g) {
    dots(g, [[24, 41], [28, 41], [32, 41], [36, 41], [40, 41], [26, 44.4], [30, 44.4], [34, 44.4], [38, 44.4]], 0.7, gold);
    shape(g, [21, 47.4, 42, 47.4, 42, 50.2, 21, 50.2], red); shape(g, [29.6, 50, 33, 50, 34, 55.6, 31, 53.6, 28.4, 55.6], '#a8202a');
  },
  tilt: [0.2, 0.5],
  prop: function (g, S) {
    pole(g, wood, 29);
    g.save(); g.lineCap = 'round'; [3, 1.4].forEach(function (w, i) { g.lineWidth = w; g.strokeStyle = i ? (S.wa ? gold : silver) : ink; g.beginPath(); g.moveTo(-1, -28); g.quadraticCurveTo(-6.4, -28, -5.6, -34.6); g.moveTo(1, -28); g.quadraticCurveTo(6.4, -28, 5.6, -34.6); g.stroke(); }); g.restore();
    shape(g, [-1.5, -28.6, 0, -38.6, 1.5, -28.6], S.wa ? gold : silver);
    shape(g, [-3, -26.6, 3, -26.6, 2.2, -22, 0, -24.6, -2.2, -22], red);
    if (S.wa) shape(g, [0.8, -21, 9, -19.6, 6, -17, 9, -14.4, 0.8, -14], '#2f5fb8');
  }
});



hero('yangmanchun', {
  hat: function (g, S) {
    if (S.wa) { multi(g, [[29.4, 5.4, 22, 3.8, 12, 0.8, 9, 3.2, 20, 6.8, 28.6, 8.4], [32.6, 5.4, 40, 3.8, 50, 0.8, 53, 3.2, 42, 6.8, 33.4, 8.4]], '#f0e6c8'); lines(g, [[14, 1.6, 15, 4.6], [19, 3, 19.6, 6.2], [48, 1.6, 47, 4.6], [43, 3, 42.4, 6.2]], dwood, 0.8); }
    helm(g, '#8a2a2a', gold, '#5a2020');
    scales(g, 20, 42, 8.6, '#c8604e'); scales(g, 18.6, 43.6, 12, '#c8604e');
    dot(g, 31, 4.6, 1.5, gold);
    if (S.wa) shape(g, [34, 15.6, 36, 9.6, 38, 13, 40, 8.6, 41.6, 13.6, 43.6, 11, 43.2, 16.8], gold);
    else shape(g, [31, 4, 28.4, 0.8, 31, 2, 33.6, 0.8], red);
    brows(g, ink, 1.2);
  },
  back: function (g) {
    line(g, [8.6, 60, 8.6, 5], wood, 1.4); shape(g, [8.4, 6, 1, 6, 1, 27, 4.6, 24, 8.4, 27], '#1e1a22'); line(g, [2.4, 7.4, 2.4, 23.4], red, 1);
    g.save(); g.translate(15.4, 36); g.rotate(-0.4);
    lines(g, [[-1.4, -10, -1.4, -17], [0, -10, 0, -18], [1.4, -10, 1.4, -17]], hemp, 0.7); multi(g, [[-2.4, -17, -0.4, -17, -1.4, -20], [-1, -18, 1, -18, 0, -21], [0.4, -17, 2.4, -17, 1.4, -20]], red);
    shape(g, [-2.8, -10, 2.8, -10, 2.8, 10, -2.8, 10], '#6a3a2a'); lines(g, [[-2.8, -7, 2.8, -7], [-2.8, 6.6, 2.8, 6.6]], gold, 0.8);
    g.restore();
  },
  front: function (g) {
    shape(g, [25, 37.6, 39, 37.6, 37, 41.4, 32, 43, 27, 41.4], gold);
    scales(g, 22.4, 41.4, 44.4, '#c8604e'); scales(g, 22.4, 41.4, 47.6, '#c8604e');
    line(g, [21, 50.4, 42, 50.4], black, 1.8); dot(g, 32, 50.4, 1.3, gold);
  },
  tilt: [0.05, 0],
  prop: function (g, S) {
    var pull = S.pose === 'atk' ? -9.6 : -4.6;
    g.translate(1, -6);
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; [3.2, 1.8].forEach(function (w, i) { g.lineWidth = w; g.strokeStyle = i ? '#4a2a22' : ink; g.beginPath(); g.moveTo(-4.6, -18.6); g.quadraticCurveTo(-1, -18, 0.6, -14); g.quadraticCurveTo(5.4, -8, 1.6, 0); g.quadraticCurveTo(5.4, 8, 0.6, 14); g.quadraticCurveTo(-1, 18, -4.6, 18.6); g.stroke(); }); g.restore();
    lines(g, [[-4.6, -18.6, -3, -17.8], [-4.6, 18.6, -3, 17.8]], gold, 1.4); line(g, [1.8, -2.6, 1.8, 2.6], red, 2.2);
    line(g, [-4.6, -18.6, pull, 0, -4.6, 18.6], cream, 0.5);
    line(g, [pull, 0, pull + 17, 0], hemp, 1); shape(g, [pull + 16.4, -1.7, pull + 20.6, 0, pull + 16.4, 1.7], steel); multi(g, [[pull, 0, pull + 1.4, -1.8, pull + 4, -1.8, pull + 3, 0], [pull, 0, pull + 1.4, 1.8, pull + 4, 1.8, pull + 3, 0]], red);
    if (S.wa) { star(g, pull + 20.6, 0, 4.4, cream); dot(g, pull + 20.6, 0, 1.2, white); }
  }
});

hero('legolas', {
  hat: function (g, S) {
    shape(g, [44, 15, 46.6, 22, 46.4, 34, 44.6, 40, 43.4, 30, 43.6, 21], S._hc);
    cap(g, S._hc, [44, 16, 38, 13, 31, 12.4, 25.6, 15, 23.6, 22], 33);
    shape(g, [15, 30, 13.6, 40, 16, 46, 19.6, 41, 22, 32], S._hc);
    skinP(g, S, [21.4, 29.8, 22.8, 24, 16, 19, 19.8, 26.6]);
    line(g, [25.6, 15.6, 21.6, 19.6, 19, 27, 19.4, 37], '#b89840', 1.5); dots(g, [[20.6, 22], [19.2, 28], [19.3, 34]], 0.6, cream);
    if (S.wa) { curve(g, 17.6, 18.8, 31, 12.4, 45.6, 16.6, ink, 2.2); curve(g, 17.6, 18.8, 31, 12.4, 45.6, 16.6, silver, 1.2); shape(g, [37, 13, 38.6, 15.6, 37, 18.4, 35.4, 15.6], white); shape(g, [19.6, 17.4, 13, 12, 14.6, 18.6, 18.6, 20.4], silver); }
  },
  back: function (g, S) {
    shape(g, CAPE, '#52604a');
    shape(g, [18, 22, 13, 30, 12, 44, 17, 47.6, 22, 40, 22, 24], S._hc);
    g.save(); g.translate(12.6, 31); g.rotate(-0.45);
    lines(g, [[-1.4, -11, -1.4, -17], [0, -11, 0, -18], [1.4, -11, 1.4, -17]], hemp, 0.7); multi(g, [[-2.4, -17, -0.4, -17, -1.4, -20], [-1, -18, 1, -18, 0, -21], [0.4, -17, 2.4, -17, 1.4, -20]], white);
    shape(g, [-2.6, -11, 2.6, -11, 2.6, 9, -2.6, 9], '#6a4a2a'); line(g, [-2.6, -8, 2.6, -8], silver, 0.8);
    g.restore();
    if (S.wa) { rim(g, [[41, 37, 50.6, 23.4], [20, 37, 7, 25.6]], '#f0ece2', 1.5); dots(g, [[50.9, 23], [6.6, 25.2]], 1.1, gold); }
  },
  front: function (g) {
    line(g, [24, 38.4, 32, 40.6, 40, 38.4], '#52604a', 1.8);
    shape(g, [32, 37.8, 34.8, 40, 32, 43.6, 29.2, 40], '#4f9a4a'); line(g, [32, 38.6, 32, 42.6], silver, 0.5);
    line(g, [32, 44.6, 32, 49], hemp, 0.6);
    line(g, [21, 49.6, 42, 49.6], '#6a4a2a', 1.6); dot(g, 32, 49.6, 1.2, silver);
  },
  tilt: [0.05, 0],
  prop: function (g, S) {
    var pull = S.pose === 'atk' ? -9.6 : -3.6;
    g.translate(1, -7);
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; [2.8, 1.5].forEach(function (w, i) { g.lineWidth = w; g.strokeStyle = i ? '#d8c890' : ink; g.beginPath(); g.moveTo(-5.4, -25.6); g.quadraticCurveTo(-2.6, -24.6, -1, -21); g.quadraticCurveTo(4.6, -10, 1.6, 0); g.quadraticCurveTo(4.6, 9, -1, 17.6); g.quadraticCurveTo(-2.6, 20.6, -5.4, 21.6); g.stroke(); }); g.restore();
    dots(g, [[1.4, -14], [2.6, -7], [2.6, 6], [1.2, 12]], 0.6, dgold); line(g, [1.8, -2.4, 1.8, 2.4], '#4f9a4a', 2);
    line(g, [-5.4, -25.6, pull, 0, -5.4, 21.6], white, 0.5);
    var arrow = function (dy) { line(g, [pull, 0, pull + 18, dy], hemp, 1); shape(g, [pull + 17, dy - 1.6, pull + 21.6, dy, pull + 17, dy + 1.6], silver); };
    arrow(0); if (S.wa) arrow(-3.4);
    multi(g, [[pull, 0, pull + 1.4, -1.8, pull + 4.4, -1.8, pull + 3.2, 0], [pull, 0, pull + 1.4, 1.8, pull + 4.4, 1.8, pull + 3.2, 0]], '#4f9a4a');
    if (S.wa) { star(g, pull + 21.6, 0, 3, white); star(g, pull + 21.6, -3.4, 3, white); }
  }
});



hero('brucelee', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 19, 40, 17.6, 35, 19.4, 30, 17.6, 26.4, 19.6, 24.6, 26], 28, 7.6);
    shape(g, [43.4, 15, 46.6, 20, 46.4, 25.6, 44.4, 21.6], S._hc);
    shape(g, [22.4, 24, 24.6, 24, 25, 30.6, 23, 31.6], S._hc);
    curve(g, 22, 10, 31, 7, 41, 10.6, '#4a4a58', 0.6);
    brows(g, ink, 1.4);
    if (S.wa) lines(g, [[26.6, 29, 29.6, 31.6], [26.2, 30.8, 29.2, 33.4], [26, 32.6, 28.6, 35]], '#c8302e', 0.8);
  },
  front: function (g, S) {
    lines(g, [[21.6, 40, 22.6, 54], [41.4, 40, 40.4, 54]], black, 1.8);
    if (S.wa) {
      skinP(g, S, [26, 37.8, 38, 37.8, 35.4, 50, 28.6, 50]);
      curve(g, 27.6, 43.4, 32, 45.2, 36.4, 43.4, 'rgba(120,70,50,.6)', 0.7); line(g, [32, 45, 32, 49.6], 'rgba(120,70,50,.5)', 0.6);
      lines(g, [[28, 40.6, 32.6, 43], [29.4, 39.6, 34, 42], [31, 38.8, 35.4, 41]], '#c8302e', 0.9);
      line(g, [21.6, 50.6, 41.4, 50.6], black, 1.8); return;
    }
    line(g, [27, 37.6, 32, 42.6, 37, 37.6], black, 1.3); line(g, [32, 42.6, 32, 53], black, 0.7);
  },
  tilt: [0.05, 0.5],
  prop: function (g, S) {
    var out = S.pose === 'atk' || S.wa;
    if (S.wa) { curve(g, -9, -15, 2, -30, 14, -19, 'rgba(255,240,160,.85)', 1.2); curve(g, -5, -11, 3, -23, 11, -14, 'rgba(255,255,255,.7)', 0.8); }
    rim(g, [[0, 3.4, 0, -9]], '#5a3a22', 1.8); dots(g, [[0, 3.4], [0, -9]], 0.9, gold);
    if (out) { line(g, [0, -9, 2, -12.6, 4, -13.6], steel, 0.8); rim(g, [[4, -13.6, 11.6, -23.6]], '#5a3a22', 1.8); dots(g, [[4, -13.6], [11.6, -23.6]], 0.9, gold); }
    else { line(g, [0, -9, 3, -12.6, 6, -10.6], steel, 0.8); rim(g, [[6, -10.6, 9, 1]], '#5a3a22', 1.8); dots(g, [[6, -10.6], [9, 1]], 0.9, gold); }
  }
});



hero('leejema', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 15, 31, 12.6, 24, 15], 24);
    shape(g, [17.4, 19.6, 31, 13.6, 45.6, 17, 45.4, 19.6, 31, 16.4, 17.6, 22.2], black);
    g.save(); g.globalAlpha = 0.86; oval(g, 31, 14.6, 20, 3.2, '#1e1a22'); g.restore();
    shape(g, [24.6, 14, 25.6, 2.6, 36.4, 2.6, 37.4, 14], '#1e1a22'); line(g, [24.8, 11.6, 37.2, 11.6], '#4a4050', 1);
    dots(g, [[20.4, 17.6], [21.6, 25], [25, 31.4]], 0.9, '#e8a040'); dots(g, [[20.8, 21.4], [23, 28.4], [27.6, 34]], 0.9, jade);
    ring(g, 32.6, 26, 3.6, 3.8, '#5a4a3a', 0.8); ring(g, 40.4, 25.8, 3.2, 3.8, '#5a4a3a', 0.8); lines(g, [[36.2, 25.6, 37.2, 25.6], [29, 25.4, 22, 24]], '#5a4a3a', 0.7);
    if (S.wa) { ovals(g, [[6, 9, 2.6, 2.6]], '#e8503c'); ovals(g, [[56, 9, 2.6, 2.6]], '#f0c040'); ovals(g, [[3.6, 27, 2.6, 2.6]], '#4a8ad8'); ovals(g, [[58.4, 27, 2.6, 2.6]], '#f4f4f0'); dots(g, [[5.2, 8.2], [55.2, 8.2], [2.8, 26.2], [57.6, 26.2]], 0.7, white); }
  },
  back: function (g) {
    oval(g, 12.4, 24.6, 7.6, 2.2, hemp);
    shape(g, [5, 26, 20, 26, 20, 48, 5, 48], '#8a6a44');
    lines(g, [[5, 33.4, 20, 33.4], [5, 40.6, 20, 40.6], [12.5, 26, 12.5, 48]], dwood, 0.7);
    dots(g, [[8.8, 29.8], [16.2, 29.8], [8.8, 37], [16.2, 37], [8.8, 44.4], [16.2, 44.4]], 0.7, gold);
  },
  front: function (g) {
    line(g, [26, 37.6, 32, 43.6, 38, 37.6], '#2a3a6a', 1.4);
    line(g, [21, 47, 42, 47], '#2a3a6a', 1.6); lines(g, [[30, 47, 29, 54], [32.4, 47, 34, 54]], '#2a3a6a', 1.1);
    shape(g, [37, 48, 39.6, 48, 39.6, 55, 37, 55], '#c8a050'); line(g, [38.3, 55, 38.3, 58], red, 0.9);
  },
  prop: function (g, S) {
    shape(g, [-5.4, -10, 5.4, -10, 5.4, 2.6, -5.4, 2.6], '#2a3a6a'); shape(g, [-3.8, -8.4, -1, -8.4, -1, -1, -3.8, -1], white);
    lines(g, [[3.8, -9, 3.8, 1.6], [3, -6.6, 4.6, -6.6], [3, -3.6, 4.6, -3.6], [3, -0.6, 4.6, -0.6]], cream, 0.5);
    if (S.wa) { line(g, [5, -11, 9, -20], silver, 0.9); star(g, 9, -20, 2.8, cream); dot(g, 9, -20, 0.8, white); }
  }
});

hero('simcheong', {
  wa: { a: '#c8302e', A: '#8a1e1e', b: '#e2c058', q: '#2a3a8a', Q: '#1a2458' },
  hat: function (g, S) {
    if (S.wa) soft(g, [13, 23, 11.6, 12, 20, 4.6, 31, 2.8, 42, 4.6, 50, 12, 48.6, 20, 44.6, 15, 31, 11.6, 21, 14.6, 20, 26, 16, 28], S._hc);
    shape(g, [43.6, 15, 46.4, 21, 45.6, 27, 44, 22], S._hc);
    cap(g, S._hc, [44, 17, 38, 14, 33.6, 12.4, 28, 15, 25, 20, 23.6, 27], 30);
    line(g, [33.6, 6.4, 33.6, 12.4], '#4a4050', 0.6);
    if (S.wa) {
      shape(g, [27.6, 9.8, 28.6, 4, 35.4, 4, 36.4, 9.8], '#22202a'); dot(g, 32, 2.8, 1.5, red); dots(g, [[29.8, 7], [34.2, 7]], 0.8, jade);
      line(g, [11.6, 17.4, 22, 15], gold, 1.5); dot(g, 11.2, 17.6, 1.6, jade);
      dots(g, [[22, 8.6], [41.6, 8]], 1.5, gold); dots(g, [[21.6, 8.2], [41.2, 7.6]], 0.6, white);
      line(g, [45.4, 18, 46.8, 26], gold, 0.7); dot(g, 46.8, 26.8, 1.1, red);
      return;
    }
    ovals(g, [[16.6, 31, 2.6, 2.6], [15.6, 35.4, 2.5, 2.6], [14.8, 39.8, 2.4, 2.6], [14.2, 44.2, 2.3, 2.6], [13.8, 48.4, 2.2, 2.5]], S._hc);
    shape(g, [12, 50, 16, 50, 17.6, 58.6, 14, 56, 10.4, 58.6], red); line(g, [12, 50.6, 16, 50.6], '#a8202a', 1.2);
  },
  back: function (g, S) {
    if (!S.wa) return;
    multi(g, [[22, 48, 2, 44, 6, 54, 20, 54], [22, 44, 3, 28, 12, 44], [24, 40, 12, 16, 22, 34], [38, 40, 50, 16, 40, 34], [40, 44, 59, 28, 50, 44], [40, 48, 60, 44, 56, 54, 42, 54]], '#f4b0c4');
    lines(g, [[20, 50, 7, 47.6], [19, 43, 7.6, 32], [22, 36, 14.6, 21], [40, 36, 47.4, 21], [43, 43, 54.4, 32], [42, 50, 55, 47.6]], '#d87a98', 0.6);
  },
  front: function (g, S) {
    if (S.wa) {
      shape(g, [26, 37.8, 32, 43.8, 38, 37.8, 36, 37.8, 32, 41.8, 28, 37.8], white);
      dots(g, [[24.6, 43], [39.4, 43], [26, 47], [38, 47], [32, 49.6]], 0.8, gold);
      shape(g, [32.6, 44, 34.6, 44, 37, 54, 34, 52.6], '#6a3a9a'); dot(g, 33.4, 43.6, 1.4, '#6a3a9a'); return;
    }
    line(g, [26, 37.6, 32, 43.6, 38, 37.6], '#c4c0b6', 1.2);
    shape(g, [32.6, 44, 34.6, 44, 37, 54, 34, 52.6], red); shape(g, [32, 44, 30.4, 52, 32.6, 50.6], '#a8202a'); dot(g, 33.4, 43.6, 1.4, red);
  },
  prop: function (g, S) {
    curve(g, 0, 5, 2.4, -3, 0, -9.6, ink, 2.4); curve(g, 0, 5, 2.4, -3, 0, -9.6, leaf, 1.3);
    oval(g, 5, -1.6, 4.4, 1.8, leaf, -0.3);
    if (S.wa) {
      multi(g, [[-7.6, -11, -4.6, -19.6, -1, -11.6], [-2.8, -12.6, 0, -22.6, 2.8, -12.6], [1, -11.6, 4.6, -19.6, 7.6, -11]], '#f8c8d4');
      multi(g, [[-9, -9, -4.8, -14, -1, -8.4], [-3.2, -8, 0, -15, 3.2, -8], [1, -8.4, 4.8, -14, 9, -9]], pink);
      dot(g, 0, -9, 1.3, gold); return;
    }
    shape(g, [0, -18.6, -3.2, -13, 0, -9, 3.2, -13], pink); line(g, [0, -17.6, 0, -10], '#d87a98', 0.6);
  }
});

hero('chopper', {
  hat: function (g, S) {
    var segs = [];
    [-1, 1].forEach(function (d) {
      var x = 31 + d * 11.6;
      if (S.wa) segs.push([x, 10, x + d * 5, 5.4, x + d * 10.6, 1.2], [x + d * 5, 5.4, x + d * 10.6, 6.6], [x + d * 7.8, 3.2, x + d * 13.4, 3.6], [x + d * 2.6, 7.6, x + d * 2.4, 1.6]);
      else segs.push([x, 10, x + d * 4, 5.4, x + d * 7, 1.4], [x + d * 4, 5.4, x + d * 8.4, 6]);
    });
    rim(g, segs, '#8a5a3a', 1.6);
    shape(g, [18, 17, 17.6, 6.6, 21, 3.2, 31, 1.8, 41, 3.2, 44.4, 6.6, 44, 17, 31, 13.6], '#f08aae');
    oval(g, 31, 17.4, 16.6, 2.8, '#e0709a');
    lines(g, [[27.6, 5, 34.4, 11.4], [34.4, 5, 27.6, 11.4]], white, 1.6);
    shape(g, [16.6, 8.8, 20.6, 8, 21, 11.2, 17, 12], steel);
    skinP(g, S, [17.6, 28, 13.6, 31, 17.8, 32, 15, 36, 21, 35.6]);
  },
  face: function (g, S) {
    g.save(); g.globalAlpha = 0.5; flat(g, [31.6, 30.6, 34, 28, 41.6, 28, 44, 30.6, 42, 34.6, 34, 35], '#f4dcb4'); g.restore();
    oval(g, 41.6, 28.6, 2.6, 2, '#3a6ac8'); dot(g, 40.8, 27.8, 0.7, white);
    if (S.wa) dots(g, [[32.2, 24.6], [39.6, 24.4]], 0.9, white);
  },
  back: function (g) {
    shape(g, [6, 30, 20, 28, 21, 48, 7, 50], '#3a6ab0'); shape(g, [6, 30, 20, 28, 20.4, 36, 6.4, 38], '#4a7ac8');
    dot(g, 13.4, 37, 1.2, gold); shape(g, [3.6, 40, 7, 39.6, 7.4, 48, 4, 48.4], '#2f5a9a');
  },
  front: function (g) { lines(g, [[24.6, 38, 23, 49], [39.4, 38, 40.6, 49]], '#3a6ab0', 1.7); },
  prop: function (g, S) {
    if (S.wa) {
      oval(g, 0, -5, 3.7, 3.7, '#f5cf3f'); dot(g, -1.1, -6.2, 1, white);
      lines(g, [[-6, -10, -8.4, -13], [6, -10, 8.4, -13], [0, -11, 0, -15]], gold, 1); return;
    }
    rim(g, [[0, 7, 0, -10]], white, 1.1);
    ovals(g, [[0, -15, 5.6, 5], [-3.8, -12, 3.6, 3.2], [3.8, -12, 3.6, 3.2], [0, -19.4, 3.6, 3]], '#f8b8d0');
    curve(g, -2.6, -17, 0, -19, 2.6, -17, white, 0.8);
  }
});



hero('jeonwoochi', {
  hat: function (g, S) {
    shape(g, [24.4, 9.6, 14, 10, 5, 16, 2, 24, 6.6, 20, 13, 14.6, 24.4, 12], '#3a6a9a');
    shape(g, [24, 11, 13, 16, 8, 26, 7, 33, 11, 27, 16, 20, 24.6, 13], '#2a4a7a');
    shape(g, [43.6, 15, 46.6, 21, 46, 29, 44, 22], S._hc);
    cap(g, S._hc, [44, 18, 40.6, 14, 37, 18.6, 33, 13.6, 28, 17, 25, 15, 23.4, 22], 27);
    shape(g, [25, 10, 26, 1.8, 31, 0.6, 36, 1.8, 37, 10], '#34466e');
    lines(g, [[28.4, 2.4, 28, 8.4], [31, 1.6, 31, 8.4], [33.6, 2.4, 34, 8.4]], '#5a70a0', 0.6);
    shape(g, [24, 8.4, 38, 8.4, 38.4, 11.2, 23.6, 11.2], gold);
    line(g, [21.6, 5.4, 40.4, 5.4], gold, 1.1); dot(g, 21.4, 5.4, 1.1, gold);
    if (S.wa) { charm(g, 53, 14, 0.4); flame(g, 55.6, 4, 0.7, '#6ac8ff', white); charm(g, 58, 34, -0.3); flame(g, 55.4, 23.6, 0.6, '#6ac8ff'); }
  },
  back: function (g, S) {
    ovals(g, [[8, 52, 6, 4], [15, 49, 5.6, 4.4], [4, 56, 4.6, 3.2], [14, 56, 7, 3.6]].concat(S.wa ? [[50, 55, 6, 3.6], [57, 52, 4.6, 3.4], [24, 58, 8, 3.2], [40, 58.6, 8, 3]] : []), '#e8f0f8');
    curve(g, 6, 53, 10, 49, 13, 53, '#9ab8d8', 0.8); if (S.wa) curve(g, 49, 56, 53, 52, 56, 55.6, '#9ab8d8', 0.8);
  },
  front: function (g) {
    line(g, [26, 37.6, 32, 43.6, 38, 37.6], white, 1.3);
    line(g, [21, 47, 42, 47], gold, 1.4); line(g, [34, 47, 35, 53], gold, 1);
    ovals(g, [[25.6, 52.4, 2.8, 3.2], [25.6, 48.4, 1.7, 1.8]], '#c8a050'); line(g, [25.6, 46.6, 25.6, 45.4], dred, 1.1);
  },
  prop: function (g, S) {
    charm(g, 0, 0, -0.5); charm(g, 0, 0, 0.5); charm(g, 0, -1, 0);
    if (S.wa) flame(g, 0, -13, 0.8, '#6ac8ff', white);
  }
});

hero('curie', {
  hat: function (g, S) {
    soft(g, [13, 14, 14, 6, 21, 2.8, 28, 4.8, 27, 11, 21, 15], S._hc);
    cap(g, S._hc, [44, 18, 41, 15, 37.6, 17.6, 34, 14, 29.6, 17, 26, 15.6, 23.6, 21], 27);
    shape(g, [43.4, 15.4, 46.4, 20.4, 45.4, 25.6, 44, 21], S._hc);
    curve(g, 17, 25, 13, 28, 16, 32, S._hc, 1.2); curve(g, 17.6, 8, 21, 6, 24.6, 8.4, 'rgba(255,255,255,.3)', 0.7);
    if (S.wa) { star(g, 9, 6, 2.2, '#b8ffd0'); star(g, 52, 9, 1.8, '#b8ffd0'); dots(g, [[5, 16], [56, 18], [49, 3]], 0.8, '#8affaa'); }
  },
  back: function (g, S) {
    if (!S.wa) return;
    dots(g, [[8, 32], [5, 42], [12, 24], [55, 30], [58, 40], [52, 22]], 0.9, '#8affaa'); lines(g, [[4, 34, 4, 37], [2.6, 35.5, 5.4, 35.5], [59, 32, 59, 35], [57.6, 33.5, 60.4, 33.5]], '#b8ffd0', 0.8);
  },
  front: function (g, S) {
    ovals(g, [[26, 38.6, 2.2, 1.7], [29, 39.6, 2.2, 1.7], [32, 40, 2.2, 1.7], [35, 39.6, 2.2, 1.7], [38, 38.6, 2.2, 1.7]], white);
    oval(g, 32, 42.4, 1.3, 1.5, S.wa ? '#8affaa' : jade);
    dots(g, [[32, 45.6], [32, 48.4], [32, 51.2]], 0.7, '#9a9aa6');
    shape(g, [21, 44, 26, 43.4, 26.6, 51, 21.6, 51.6], '#8a5a3a'); line(g, [21.6, 51, 26.4, 50.4], white, 0.8);
  },
  prop: function (g, S) {
    if (S.wa) {
      shape(g, [-1.5, -14, 1.5, -14, 1.5, -8, -1.5, -8], '#d8f0e8'); oval(g, 0, -4.6, 4.8, 4.6, '#d8f0e8');
      flat(g, [-4.2, -4, 4.2, -4, 3.4, -1.4, 0, -0.4, -3.4, -1.4], '#6af09a'); dot(g, -1.6, -6.4, 0.9, white);
      ring(g, 0, -5, 9.6, 3.4, '#b8ffd0', 0.7, 0.6); ring(g, 0, -5, 9.6, 3.4, '#b8ffd0', 0.7, -0.6);
      dots(g, [[7.6, 0.6], [-7.8, 0.2], [0, -13.6]], 0.9, white); return;
    }
    g.rotate(0.2);
    shape(g, [-1.7, -13, 1.7, -13, 1.7, -2, 0, 0, -1.7, -2], '#d8f0e8'); flat(g, [-1.5, -7, 1.5, -7, 1.5, -2.2, 0, -0.4, -1.5, -2.2], '#6af09a');
    line(g, [-2.2, -13, 2.2, -13], silver, 0.9);
  }
});

hero('gandalf', {
  beard: null,
  wa: { a: '#f4f2ec', A: '#c8c4bc', b: '#d8dce6', q: '#eceae4', Q: '#c0bcb4' },
  hat: function (g, S) {
    var hc = S.wa ? '#fbf8f0' : S._hc;
    shape(g, [16, 17, 14, 26, 12, 36, 14.4, 41.6, 16.8, 37.6, 19, 42.6, 22, 35, 23.4, 21], hc);
    shape(g, [43.6, 16, 46.6, 21, 46.8, 28, 45.4, 32.6, 44.2, 26], hc);
    if (S.wa) { cap(g, hc, [44, 15, 38, 12.6, 31, 12, 25, 14, 23.4, 20], 30, 7); curve(g, 20, 12, 27, 8.6, 36, 9.6, '#d8d4cc', 0.6); }
    else {
      oval(g, 31, 15, 20.6, 3.6, '#6e6e78');
      shape(g, [21, 14.6, 22.6, 9, 22, 5.8, 17, 4.8, 11.6, 6.6, 16.6, 1.6, 24, 0.8, 30, 2.6, 35, 7, 41, 14.6, 31, 12.6], '#8a8a94');
      curve(g, 21.6, 12.6, 31, 10.4, 40.4, 12.6, '#4e4e58', 1.4); line(g, [23.4, 6.4, 29.4, 4.6], '#5e5e68', 0.6);
    }
    lines(g, [[29.6, 21.6, 35.2, 22.6], [38, 22.6, 43, 21.6]], white, 1.7);
    shape(g, [26, 31, 33, 35, 43.6, 30, 43, 40, 39, 49, 35, 53.6, 31.6, 48, 28, 40], S.wa ? '#fffdf6' : '#ece8e0');
    lines(g, [[32, 37, 33.6, 44, 34.4, 50], [38, 36.6, 38.4, 42, 37, 47.6]], '#c8c4bc', 0.5);
    shape(g, [32.6, 30.4, 38.4, 28.8, 44.6, 30.4, 41.6, 33, 38.4, 31.6, 35.4, 33], '#f8f4ec');
  },
  back: function (g, S) { shape(g, [23, 21, 8, 26, 4, 48, 22, 48], S.wa ? '#e4e2dc' : '#5e5e68'); },
  front: function (g, S) { line(g, [21, 48.4, 42, 48.4], S.wa ? silver : '#4e4e58', 1.6); line(g, [29, 48.4, 28, 54], S.wa ? silver : '#4e4e58', 1.1); },
  prop: function (g, S) {
    var c = S.wa ? '#f4f0e6' : wood;
    if (S.wa) star(g, 1.6, -27.4, 7, cream);
    rim(g, [[0, 10, 0.6, -22]], c, 1.6);
    g.save(); g.lineCap = 'round'; [2.8, 1.4].forEach(function (w, i) { g.lineWidth = w; g.strokeStyle = i ? c : ink; g.beginPath(); g.moveTo(0.6, -22); g.quadraticCurveTo(-3.6, -26, -1, -30.6); g.moveTo(0.6, -22); g.quadraticCurveTo(5.6, -25, 4, -30.6); g.stroke(); }); g.restore();
    shape(g, [1.6, -31, 3.6, -27.4, 1.6, -23.6, -0.4, -27.4], S.wa ? white : '#bfe8ff');
    if (S.wa) { lines(g, [[1.6, -34.6, 1.6, -37], [-4.6, -31.6, -6.6, -33.4], [7.8, -31.6, 9.8, -33.4], [-6, -26, -8.6, -26], [9.2, -26, 11.8, -26]], cream, 0.9); }
    else dot(g, 1.2, -28.4, 0.6, white);
  }
});



function tail(g, x, y, c, tc) {
  var bx = 30, by = 50, dx = x - bx, dy = y - by, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * 4.4, ny = dx / L * 4.4;
  soft(g, [bx, by, bx + dx * 0.45 + nx, by + dy * 0.45 + ny, bx + dx * 0.85 + nx * 0.8, by + dy * 0.85 + ny * 0.8, x, y, bx + dx * 0.85 - nx * 0.8, by + dy * 0.85 - ny * 0.8, bx + dx * 0.45 - nx, by + dy * 0.45 - ny], c);
  dot(g, bx + dx * 0.9, by + dy * 0.9, 2, tc);
}
hero('gumiho', {
  hat: function (g, S) {
    var hc = S.wa ? '#f4f2ee' : S._hc, inn = S.wa ? '#f08a9a' : pink;
    shape(g, [15, 22, 12.6, 36, 14, 46, 19.6, 47, 22.6, 38, 23, 24], hc);
    shape(g, [43.6, 15, 46.8, 22, 46.2, 31, 44.6, 34, 43.8, 26], hc);
    multi(g, [[17.6, 12.6, 18.4, 1.4, 26.4, 8], [36.6, 8, 44.8, 1.4, 45.4, 12.6]], hc); multi(g, [[19.8, 10.4, 20, 4.6, 24.2, 8.4], [38.8, 8.4, 43.2, 4.6, 43.6, 10.4]], inn);
    cap(g, hc, [44, 17, 40, 19.6, 36, 16, 32, 19.6, 28, 16.6, 25, 20, 23.6, 27], 30);
    eyes(g, S.wa ? '#8fe0ff' : '#f0c040'); lines(g, [[34.4, 24.2, 36.6, 22.6], [41.6, 24, 43.6, 22.4]], red, 0.9);
    dot(g, 22, 15.4, 1.7, red); dot(g, 22, 15.4, 0.7, gold);
    if (S.wa) { shape(g, [37.4, 17, 38.6, 19, 37.4, 21.4, 36.2, 19], red); flame(g, 6, 12, 0.8, '#6ac8ff', white); flame(g, 57, 16, 0.7, '#6ac8ff', white); flame(g, 51, 4.6, 0.5, '#6ac8ff'); }
  },
  back: function (g, S) {
    var c = S.wa ? '#ffffff' : '#f4f0e6', c2 = S.wa ? '#f0f4fa' : '#ece2cf', tc = S.wa ? '#6ac8ff' : '#e87a8a';
    [[31, 1.6], [17, 8], [45, 8], [9, 19], [53, 19], [4, 31], [58, 31], [2, 44], [60, 44]].forEach(function (p, i) { tail(g, p[0], p[1], i % 2 ? c2 : c, tc); });
  },
  front: function (g) {
    line(g, [26, 37.6, 32, 43.6, 38, 37.6], red, 1.5);
    shape(g, [32.6, 44, 34.6, 44, 36.6, 52, 34, 50.6], red); dot(g, 33.4, 43.6, 1.3, red);
    line(g, [27, 46, 27, 51], gold, 0.7); dot(g, 27, 50.6, 1.2, jade); shape(g, [25.8, 52, 28.2, 52, 28.6, 57, 25.4, 57], red);
  },
  prop: function (g, S) {
    if (S.wa) { shape(g, [1, -24, -3, -16.6, -5, -10, -2.4, -5.6, 1, -4.6, 4.4, -5.6, 7, -10, 4.4, -14, 5, -18.6, 2.4, -16], '#6ac8ff'); oval(g, 1, -9.6, 3, 3, '#e8f8ff'); dot(g, 0, -10.6, 0.9, white); return; }
    oval(g, 1, -9, 4.6, 4.6, '#bfe6ff'); oval(g, 1, -9, 3, 3, '#5aa8ec'); dot(g, -0.2, -10.2, 1, white);
    lines(g, [[-4.6, -14, -6, -16], [6.6, -14, 8, -16]], sky, 0.8);
  }
});
})();

;document.getElementById('firstLight').parts++;
