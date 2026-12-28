


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {};
function okId(id) { return typeof id === 'string' && Object.prototype.hasOwnProperty.call(W, id); }
function addWi(name, id, wa) { if (typeof name !== 'string' || !okId(id) || name.indexOf('wi=') >= 0) return name; return name + (name.indexOf('#') >= 0 ? ',' : '#') + 'wi=' + id + (wa ? ',wa=1' : ''); }
DS.wiDressAdd = addWi;

var dn0 = DS.dressName;
if (dn0) DS.dressName = function (base, o) { var r = dn0.apply(this, arguments); return o && o.wi ? addWi(r, o.wi, o.wa) : r; };
function mercOf(S, id) { var a = S && Array.isArray(S.mercs) ? S.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function whoU(u) {
  var S = DS.G && DS.G.save; if (!S || !u) return null;
  if (u.ch != null && S.chars && S.chars[u.ch]) { if (+u.ch === +S.hero) return S.chars[u.ch].ps || null; }
  if (u.bear) return mercOf(S, u.bear);
  if (u.mid != null) return mercOf(S, u.mid);
  return null;
}
var ud0 = DS.unitDress;
if (ud0) DS.unitDress = function (u) { var o = ud0.apply(this, arguments); try { var w = whoU(u); if (o && w && okId(w.wi)) { o.wi = w.wi; if (w.wa) o.wa = 1; } } catch (x) {} return o; };
var cl0 = DS.charLook;
if (cl0) DS.charLook = function (ch, save, tier, who) {
  var r = cl0.apply(this, arguments);
  try { if (r && typeof r[0] === 'string' && r[2] === 1) { var S = save || (DS.G && DS.G.save), b = who || (DS.bearer ? DS.bearer(S, ch) : null); if (b && okId(b.wi)) r[0] = addWi(r[0], b.wi, b.wa); } } catch (x) {}
  return r;
};
var pl0 = DS.personLook;
if (pl0) DS.personLook = function (m) { var r = pl0.apply(this, arguments); if (r && m && okId(m.wi) && typeof r[0] === 'string' && r[2] === 1) r[0] = addWi(r[0], m.wi, m.wa); return r; };
var cs0 = DS.charSprite;
if (cs0) DS.charSprite = function (ch, save) {
  var r = cs0.apply(this, arguments);
  try { var S = save || (DS.G && DS.G.save), w = ch && S && +ch.id === +S.hero ? ch.ps : (DS.bearer && S ? DS.bearer(S, ch) : null); if (w && okId(w.wi)) r = addWi(r, w.wi, w.wa); } catch (x) {}
  return r;
};


var T = DS.artTools; if (!T || !DS.artHuman) return;
var part = T.part, E = T.E, line = T.line, curve = T.curve, dot = T.dot, css = T.css, mute = T.mute, lt = T.lt, sh1 = T.sh1;
function mx(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
var NONW = { cape: 1, scarf: 1, beads: 1, shield: 1, mwing: 1, mwing2: 1, gaunt: 1, wraps: 1 };
var HATHEAD = { gcrest: 'helm', screst: 'helm', whelm: 'plume', slick: 'bald', bob: 'bald' };
var REPL = { fan: 1, lamp: 1, book: 1 };      // 손의 무기 대신 든다
function el(x, y, rx, ry, a) { return function (g) { E(g, x, y, rx, ry, a); }; }
var BLACK = '#26222c';

var HAT = {
  jgun: function (g, S) {      // 전립: 둥근 꼭지 · 넓은 챙 · 붉은 술 · 공작 깃
    part(g, el(31, 11.6, 9.4, 5.6), BLACK, { sd: 1.4 });
    part(g, el(31, 15, 18, 3.2), BLACK, { sd: 1, hl: 0.5 });
    part(g, function (g) { g.moveTo(31, 6.4); g.quadraticCurveTo(27, 1.6, 30.6, 0.6); g.quadraticCurveTo(35, 1.4, 31, 6.4); g.closePath(); }, '#c8302e', { sd: 0.6 });
    curve(g, 33, 6, 40, 0.8, 46, 2.4, css(mute('#5a8a6a')), 1.1); dot(g, 45.6, 2.4, 1.3, css(mute('#3a6ab0')));
    dot(g, 31, 6.6, 1.1, css(mute('#d8b450')));
  },
  shelm: function (g) {      // 신라 투구: 쇠 투구 · 금테 · 곧게 선 금빛 꼭지와 붉은 술 · 볼가리개
    part(g, function (g) { T.RR(g, 19.6, 12.4, 4.4, 9.6, 1.6); T.RR(g, 38, 12.4, 4.4, 9.6, 1.6); }, '#3e4250', { sd: 0.8, hl: 0.3 });
    part(g, el(31, 11.4, 11.6, 7.4), '#4a4f60', { sd: 1.4, hl: 0.6 });
    part(g, el(31, 15.4, 12.6, 2.4), '#d8b450', { sd: 0.6, hl: 0.6 });
    line(g, [31, 4.6, 31, -2.4], css(mute('#d8b450')), 1.6);
    part(g, function (g) { g.moveTo(31, -1.6); g.quadraticCurveTo(26.4, -5, 29.6, -7.4); g.quadraticCurveTo(34.6, -6, 31, -1.6); g.closePath(); }, '#c8302e', { sd: 0.6 });
    dot(g, 31, 4.6, 1.4, css(mute('#f0d070')));
  },
  gat: function (g) {      // 갓: 비치는 넓은 챙과 높은 대우
    g.save(); g.globalAlpha = 0.86; part(g, el(31, 15.4, 19.5, 3.1), '#1e1a22', { sd: 0.8, hl: 0.4 }); g.restore();
    part(g, function (g) { T.RR(g, 25, 3.6, 12, 11.6, 3.2); }, '#1e1a22', { sd: 1.2, hl: 0.5 });
    line(g, [20.4, 16.6, 22.6, 27, 24.6, 36], css(mute('#3a3040')), 0.6);
  },
  gcrown: function (g, S) {      // 고구려 금관: 띠 · 곧게 선 가지 셋 · 매달린 구슬
    var gold = '#e2b848';
    [[24, 0.8], [31, -1.4], [38, 0.6]].forEach(function (p) {
      part(g, function (g) { var x = p[0], t = p[1]; g.moveTo(x - 1, 14); g.lineTo(x - 1, t + 3); g.lineTo(x - 3.2, t + 1.4); g.lineTo(x - 3.2, t + 3.4); g.lineTo(x - 1, t + 5.6); g.lineTo(x - 1, t + 7); g.lineTo(x - 3.2, t + 5.6); g.lineTo(x - 3.2, t + 7.8); g.lineTo(x - 1, t + 9.4); g.lineTo(x + 1, t + 9.4); g.lineTo(x + 3.2, t + 7.8); g.lineTo(x + 3.2, t + 5.6); g.lineTo(x + 1, t + 7); g.lineTo(x + 1, t + 5.6); g.lineTo(x + 3.2, t + 3.4); g.lineTo(x + 3.2, t + 1.4); g.lineTo(x + 1, t + 3); g.lineTo(x + 1, 14); g.closePath(); }, gold, { sd: 0.6, hl: 0.5 });
    });
    part(g, function (g) { g.moveTo(19.6, 17); g.quadraticCurveTo(31, 11.6, 43.2, 16.6); g.lineTo(43, 13.4); g.quadraticCurveTo(31, 9, 19.8, 13.8); g.closePath(); }, gold, { sd: 0.8, hl: 0.8 });
    [21, 26, 31, 36, 41].forEach(function (x, i) { dot(g, x, 16.6 + (i % 2) * 1.2, 0.9, css(mute(i % 2 ? '#6ac0a0' : '#f4e2a0'))); });
  },
  bicorne: function (g, S) {      // 옆으로 쓴 이각모 · 세 빛깔 표지
    part(g, function (g) { g.moveTo(8, 15.4); g.quadraticCurveTo(14, 7, 22, 6.4); g.quadraticCurveTo(31, -1.6, 40, 6.4); g.quadraticCurveTo(48, 7, 54, 15.4); g.quadraticCurveTo(31, 10.4, 8, 15.4); g.closePath(); }, BLACK, { sd: 1.6, hl: 0.6 });
    curve(g, 9, 15, 31, 9.8, 53, 15, css(mute('#d8b450')), 0.7);
    dot(g, 38, 9, 2.1, css(mute('#3a5aa8'))); dot(g, 38, 9, 1.4, css(mute('#f4f0e8'))); dot(g, 38, 9, 0.7, css(mute('#c8302e')));
  },
  bicorneF: function (g) {      // 앞뒤로 쓴 이각모 (금테)
    part(g, function (g) { g.moveTo(14.6, 15.6); g.quadraticCurveTo(18, 3.4, 33, 2.6); g.quadraticCurveTo(48.6, 3.6, 49.6, 15.2); g.quadraticCurveTo(31, 11, 14.6, 15.6); g.closePath(); }, BLACK, { sd: 1.6, hl: 0.6 });
    curve(g, 15.6, 14.6, 31, 10.6, 48.6, 14.4, css(mute('#e2c058')), 1.0); curve(g, 18, 9, 33, 2.4, 47, 9, css(mute('#e2c058')), 0.6);
  },
  beret: function (g, S) { part(g, function (g) { E(g, 29, 11.6, 14.6, 5.2, -0.12); }, S.pal.q2 || '#3a2a3a', { sd: 1.4, hl: 0.5 }); dot(g, 28, 6.8, 1, css(mute('#3a2a3a'))); },
  scholar: function (g, S) { HAT.beret(g, S); },
  laurel: function (g) {      // 월계관
    for (var i = 0; i < 11; i++) { var t = i / 10, x = 18 + t * 26, y = 17.6 - Math.sin(t * 3.1416) * 5; part(g, el(x, y, 2.2, 1.1, (t - 0.5) * 1.2 + (i % 2 ? 0.6 : -0.6)), '#6a9a4a', { sd: 0.4, hl: 0.3, ln: 0.5 }); }
  },
  hband: function (g, S) { band(g, '#ece6d6'); },
  hbandB: function (g, S) { band(g, '#3a6aa8'); },
  gband: function (g) { band(g, '#e2b848', true); },
  gwan: function (g) {      // 녹색 두건과 붉은 구슬
    part(g, function (g) { g.moveTo(16.8, 21); g.quadraticCurveTo(15.6, 5.4, 31, 4.6); g.quadraticCurveTo(46.6, 5.4, 45.8, 19.4); g.quadraticCurveTo(31, 13.4, 16.8, 21); g.closePath(); }, '#2e6a3e', { sd: 1.6, hl: 0.6 });
    curve(g, 20, 17, 31, 11.6, 43, 15.6, css(mute('#d8b450')), 0.8); part(g, el(38.4, 10.6, 1.6, 1.6), '#c8302e', { sd: 0.4 });
  },
  mongol: function (g) {      // 털 테 뾰족 모자
    part(g, function (g) { g.moveTo(20.4, 14.6); g.quadraticCurveTo(24, 3.6, 31.4, 0.8); g.quadraticCurveTo(38.6, 3.6, 42, 14.6); g.closePath(); }, '#3a5a8a', { sd: 1.4 });
    part(g, el(31, 15, 13.4, 3.6), '#8a6a4a', { sd: 1, hl: 0.6 }); dot(g, 31.4, 1.2, 1.2, css(mute('#c8302e')));
  },
  feather: function (g) {      // 로빈 후드의 뾰족 모자와 붉은 깃털
    part(g, function (g) { g.moveTo(22, 2.4); g.quadraticCurveTo(29, 7, 33.4, 9.4); g.quadraticCurveTo(27, 6.4, 22, 2.4); g.closePath(); g.moveTo(21.6, 2); g.quadraticCurveTo(24, 5.6, 34, 9.8); g.lineTo(33, 8.6); g.quadraticCurveTo(25, 4.6, 21.6, 2); g.closePath(); }, '#c8302e', { sd: 0.4 });
    part(g, function (g) { g.moveTo(16, 17.4); g.quadraticCurveTo(19, 5.6, 33, 4.6); g.lineTo(51, 9); g.quadraticCurveTo(41.6, 9.6, 45.6, 17.2); g.quadraticCurveTo(31, 12.6, 16, 17.4); g.closePath(); }, '#3a7a3a', { sd: 1.6, hl: 0.6 });
  },
  tang: function (g) {      // 사모: 검은 관과 양 옆 날개
    part(g, el(13.6, 9.6, 5.4, 1.7, -0.1), BLACK, { sd: 0.6, hl: 0.4 }); part(g, el(48.4, 9.2, 5.4, 1.7, 0.1), BLACK, { sd: 0.6, hl: 0.4 });
    part(g, function (g) { g.moveTo(19.4, 16.4); g.quadraticCurveTo(18.6, 5.6, 25, 5); g.quadraticCurveTo(31, 2.4, 37, 5); g.quadraticCurveTo(43.4, 5.6, 42.6, 16.4); g.quadraticCurveTo(31, 13.4, 19.4, 16.4); g.closePath(); }, BLACK, { sd: 1.4, hl: 0.6 });
  },
  ikseon: function (g) {      // 익선관: 뒤로 솟은 두 날개
    part(g, el(25.6, 4.6, 4.2, 3.4, -0.4), BLACK, { sd: 0.8, hl: 0.5 }); part(g, el(36.4, 4.4, 4.2, 3.4, 0.4), BLACK, { sd: 0.8, hl: 0.5 });
    part(g, function (g) { g.moveTo(19.2, 16.6); g.quadraticCurveTo(18.6, 6.6, 31, 6); g.quadraticCurveTo(43.4, 6.6, 42.8, 16.6); g.quadraticCurveTo(31, 13.6, 19.2, 16.6); g.closePath(); }, BLACK, { sd: 1.4, hl: 0.6 });
    curve(g, 20, 14.6, 31, 11.8, 42, 14.6, css(mute('#d8b450')), 0.6);
  },
  ryungeon: function (g) {      // 윤건: 띠를 두른 천 관
    part(g, function (g) { g.moveTo(18, 17.4); g.quadraticCurveTo(17.4, 3.6, 31, 3); g.quadraticCurveTo(44.6, 3.6, 44.6, 17); g.quadraticCurveTo(31, 12.4, 18, 17.4); g.closePath(); }, '#2a3650', { sd: 1.6, hl: 0.5 });
    [24, 29, 34, 39].forEach(function (x) { line(g, [x, 4.6, x - 0.6, 14], css(mute('#46587a')), 0.5); });
  },
  square: function (g) {      // 네모난 학자 모자
    part(g, function (g) { g.moveTo(19, 15.6); g.lineTo(20, 6.4); g.quadraticCurveTo(31, 2.6, 42, 6.4); g.lineTo(43, 15.6); g.quadraticCurveTo(31, 12.4, 19, 15.6); g.closePath(); }, '#2a1e40', { sd: 1.4, hl: 0.5 });
    part(g, function (g) { g.moveTo(17, 5); g.lineTo(31, 1.4); g.lineTo(45, 5); g.lineTo(31, 8.4); g.closePath(); }, '#3a2a5a', { sd: 0.8, hl: 0.4 });
  },
  gcrest: function (g) {      // 그리스 투구의 흰 갈기
    part(g, function (g) { g.moveTo(43, 10.4); g.quadraticCurveTo(31, -6.4, 13.4, 12.6); g.lineTo(16.6, 14); g.quadraticCurveTo(31, 0.4, 40.4, 12); g.closePath(); }, '#f0ece2', { sd: 1.2, hl: 0.5 });
  },
  screst: function (g) {      // 스파르타 투구의 가로 붉은 갈기
    part(g, function (g) { T.RR(g, 29.6, 4.6, 3, 6, 1); }, '#7a5224', { sd: 0.4 });
    part(g, function (g) { g.moveTo(14.6, 6); g.quadraticCurveTo(31, -4, 47.4, 6); g.quadraticCurveTo(31, 2.6, 14.6, 6); g.closePath(); }, '#b8282e', { sd: 1, hl: 0.4 });
  },
  whelm: function () {},
  slick: function (g, S) {      // 뒤로 넘긴 검은 머리와 뾰족한 이마선
    part(g, function (g) { g.moveTo(16.8, 27); g.quadraticCurveTo(15.6, 8, 31, 8.2); g.quadraticCurveTo(46, 8.4, 45.6, 21); g.lineTo(42.6, 17.4); g.quadraticCurveTo(38, 15, 34.6, 19.6); g.lineTo(32.6, 15); g.quadraticCurveTo(27, 16, 25.8, 22); g.lineTo(23.8, 27.6); g.quadraticCurveTo(19, 29, 16.8, 27); g.closePath(); }, S._hc, { sd: 2, hl: 0.8 });
  },
  bob: function (g, S) {      // 짧은 단발
    part(g, function (g) { g.moveTo(16.4, 33); g.quadraticCurveTo(13.6, 8.4, 31, 8.6); g.quadraticCurveTo(46.4, 9, 45.8, 22.4); g.lineTo(42.2, 19.4); g.lineTo(38.8, 21.6); g.lineTo(35.6, 18.4); g.lineTo(32, 20.8); g.lineTo(29, 18.6); g.quadraticCurveTo(25.8, 21.6, 25.6, 26.4); g.lineTo(24.6, 33.6); g.quadraticCurveTo(20, 35.6, 16.4, 33); g.closePath(); }, S._hc, { sd: 2, hl: 0.8 });
  }
};
function band(g, c, metal) {
  part(g, function (g) { g.moveTo(17.2, 18.6); g.quadraticCurveTo(31, 12.6, 45.6, 16.6); g.lineTo(45.4, 19.4); g.quadraticCurveTo(31, 15.6, 17.4, 21.6); g.closePath(); }, c, { sd: 0.8, hl: metal ? 0.8 : 0.3 });
  if (metal) { part(g, el(17.8, 20.4, 1.7, 1.7), c, { sd: 0.4, hl: 0.6 }); dot(g, 17.8, 20.4, 0.7, css(mute('#5a3a1a'))); }
}

function beard(g, k, col) {
  var c = col;
  if (k === 'stubble') { g.save(); g.globalAlpha = 0.3; part(g, function (g) { g.moveTo(26.4, 30.6); g.quadraticCurveTo(33, 34.6, 43, 29.6); g.quadraticCurveTo(42, 37, 35, 38.8); g.quadraticCurveTo(28.6, 38.4, 26.4, 30.6); g.closePath(); }, '#2a2228', { sd: 0, hl: 0, ln: 0 }); g.restore(); return; }
  if (k === 'mustache' || k === 'goatee') {
    part(g, function (g) { g.moveTo(33.4, 30.6); g.quadraticCurveTo(36.4, 28.4, 38.6, 30); g.quadraticCurveTo(41, 28.4, 43.8, 30.6); g.quadraticCurveTo(41.4, 32.4, 38.6, 31.2); g.quadraticCurveTo(35.8, 32.4, 33.4, 30.6); g.closePath(); }, c, { sd: 0.6, hl: 0.3, ln: 0.6 });
    if (k === 'goatee') part(g, function (g) { g.moveTo(34.6, 34.8); g.quadraticCurveTo(37.4, 35.8, 40, 34.6); g.quadraticCurveTo(39, 38.4, 37, 40.6); g.quadraticCurveTo(35.4, 38, 34.6, 34.8); g.closePath(); }, c, { sd: 0.6, hl: 0.3, ln: 0.6 });
    return;
  }
  var long = k === 'long', full = k === 'full' || k === 'gray', white = k === 'white';
  part(g, function (g) {
    g.moveTo(25.8, 29.4); g.quadraticCurveTo(33, 34.4, 43.6, 28.6);
    if (long) { g.quadraticCurveTo(43, 41, 37.6, 51); g.quadraticCurveTo(34.6, 54.4, 32.4, 50.4); g.quadraticCurveTo(28, 41, 25.8, 29.4); }
    else if (white) { g.quadraticCurveTo(43, 40, 37, 46.6); g.quadraticCurveTo(33.6, 48, 31.6, 45); g.quadraticCurveTo(27, 38, 25.8, 29.4); }
    else if (full) { g.quadraticCurveTo(44, 39.6, 35.6, 43); g.quadraticCurveTo(27, 42.4, 25.8, 29.4); }
    else { g.quadraticCurveTo(42, 37, 35.4, 39.4); g.quadraticCurveTo(28.6, 39, 25.8, 29.4); }
    g.closePath();
  }, c, { sd: 1.2, hl: 0.5 });
  part(g, function (g) { g.moveTo(33.4, 30.2); g.quadraticCurveTo(36.4, 28.2, 38.6, 29.8); g.quadraticCurveTo(41, 28.2, 44, 30.2); g.quadraticCurveTo(41.4, 32, 38.6, 31); g.quadraticCurveTo(35.8, 32, 33.4, 30.2); g.closePath(); }, c, { sd: 0.5, hl: 0.3, ln: 0.6 });
  line(g, [36, 32.2, 39.4, 32], '#5a3a3a', 0.6);
  if (long || white) { curve(g, 32, 36, 34, 42, 34.6, 48, css(sh1(mute(c))), 0.5); curve(g, 38, 36, 38.6, 41, 37, 46, css(sh1(mute(c))), 0.5); }
}

var BACK = {
  flag: function (g, S) {      // 깃발: 장대와 흰 천, 금빛 표
    part(g, function (g) { T.RR(g, 18.6, 1.6, 1.8, 58, 0.8); }, '#7a5434', { sd: 0.4, hl: 0.3 });
    var sw = S.pose === 'atk' ? -1.6 : S.pose === 'hit' ? 1.2 : 0;
    part(g, function (g) { g.moveTo(18.8, 2.6); g.quadraticCurveTo(10, 1.4 + sw, 2.4, 3.4 + sw); g.quadraticCurveTo(5.4, 9.6, 2.2, 16 + sw); g.quadraticCurveTo(10.4, 14 + sw, 18.8, 16.4); g.closePath(); }, '#f2eee4', { sd: 1.4, hl: 0.4 });
    curve(g, 3, 4, 5.6, 9.8, 2.8, 15.6, css(mute('#d8b450')), 0.8);
    part(g, function (g) { g.moveTo(11, 6.4); g.quadraticCurveTo(9, 9, 11, 11.8); g.quadraticCurveTo(13, 9, 11, 6.4); g.closePath(); g.moveTo(8.4, 9.2); g.lineTo(13.6, 9.2); g.lineTo(13.6, 10); g.lineTo(8.4, 10); g.closePath(); }, '#d8b450', { sd: 0.3, hl: 0, ln: 0.4 });
    dot(g, 19.5, 1.6, 1.3, css(mute('#d8b450')));
  },
  glider: function (g, S) {      // 박쥐 날개 날틀
    var c = '#c8a070';
    [-1, 1].forEach(function (d) {
      part(g, function (g) { var x = 31; g.moveTo(x, 27); g.lineTo(x + d * 27, 13); g.quadraticCurveTo(x + d * 24, 19, x + d * 25, 24); g.quadraticCurveTo(x + d * 19, 22.4, x + d * 18, 28.6); g.quadraticCurveTo(x + d * 12, 26.6, x + d * 9, 32); g.closePath(); }, c, { sd: 1.4, hl: 0.4 });
      line(g, [31, 27, 31 + d * 27, 13], css(mute('#6a4a2a')), 0.8); line(g, [31 + d * 8, 25, 31 + d * 25, 24], css(mute('#8a6a44')), 0.5); line(g, [31 + d * 6, 27, 31 + d * 18, 28.6], css(mute('#8a6a44')), 0.5);
    });
  },
  collar: function (g, S) {      // 높이 선 망토 깃 (안은 붉다)
    [[-1, 22.4], [1, 39.6]].forEach(function (p) {
      var d = p[0], x = p[1];
      part(g, function (g) { g.moveTo(x, 38.6); g.lineTo(x + d * 9.6, 18.6); g.quadraticCurveTo(x + d * 4, 24, x - d * 1.6, 33); g.closePath(); }, '#1a1620', { sd: 0.8, hl: 0.4 });
      part(g, function (g) { g.moveTo(x - d * 0.6, 36.6); g.lineTo(x + d * 7.6, 21.4); g.quadraticCurveTo(x + d * 3.4, 25.4, x - d * 1.2, 33.6); g.closePath(); }, '#a8202a', { sd: 0.6, hl: 0.3, ln: 0 });
    });
  }
};

var PROP = {
  fan: function (g, S, h) {      // 깃털 부채
    g.save(); g.translate(h[0], h[1]); g.rotate(-0.25 + (S.pose === 'atk' ? 0.8 : 0));
    line(g, [0, 1.6, 0, -4.4], css(mute('#6a4a2a')), 1.2);
    part(g, function (g) { g.moveTo(0, -3.4); g.quadraticCurveTo(-9, -10, -5.6, -18.6); g.quadraticCurveTo(0, -21.4, 5.6, -18.6); g.quadraticCurveTo(9, -10, 0, -3.4); g.closePath(); }, '#cdbf9e', { sd: 1.4, hl: 0.5 });      // 흰 옷 위에서도 보이게 누런 깃
    for (var i = -2; i <= 2; i++) line(g, [0, -4, i * 2.6, -18], css(mute('#6e5e44')), 0.6);
    dot(g, 0, -3.6, 1.2, css(mute('#3a4a6a')));
    g.restore();
  },
  lamp: function (g, S, h) {      // 등불
    g.save(); g.translate(h[0], h[1]);
    curve(g, -2, 0, 0, -3, 2, 0, css(mute('#5a4a3a')), 0.7);
    g.fillStyle = 'rgba(255,214,120,.28)'; g.beginPath(); E(g, 0, 6, 8, 8); g.fill();
    part(g, function (g) { T.RR(g, -3, 1.4, 6, 8, 1.6); }, '#f6cf6a', { sd: 0.8, hl: 0.6 });
    part(g, function (g) { T.RR(g, -3.6, 0.4, 7.2, 1.6, 0.6); T.RR(g, -3.6, 9, 7.2, 1.6, 0.6); }, '#5a4a3a', { sd: 0.3 });
    dot(g, 0, 5.4, 1.4, '#fff6d0');
    g.restore();
  },
  book: function (g, S, h) {      // 펼친 책
    g.save(); g.translate(h[0] - 1, h[1] - 2); g.rotate(-0.15);
    part(g, function (g) { T.RR(g, -5, -3.6, 10, 7.2, 0.8); }, S._bk || '#6a3a2a', { sd: 0.6, hl: 0.3 });
    part(g, function (g) { g.moveTo(-4.2, -2.8); g.lineTo(-0.2, -2); g.lineTo(-0.2, 2.8); g.lineTo(-4.2, 2.2); g.closePath(); g.moveTo(4.2, -2.8); g.lineTo(0.2, -2); g.lineTo(0.2, 2.8); g.lineTo(4.2, 2.2); g.closePath(); }, '#f2ecdc', { sd: 0.3, hl: 0, ln: 0.4 });
    g.restore();
  },
  staff: function (g, S, h) {      // 여의봉
    g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + 0.3);
    part(g, function (g) { T.RR(g, -1.1, -24, 2.2, 38, 1); }, '#c0302a', { sd: 0.5, hl: 0.4 });
    part(g, function (g) { T.RR(g, -1.6, -25, 3.2, 3.6, 0.8); T.RR(g, -1.6, 11.4, 3.2, 3.6, 0.8); }, '#e2b848', { sd: 0.4, hl: 0.6 });
    g.restore();
  },
  sword2: function (g) {      // 허리에 찬 둘째 칼
    line(g, [26, 47.6, 13.6, 37.6], css(mute('#d6dce6')), 1.5); line(g, [26, 47.6, 29.4, 50.4], css(mute('#2a2228')), 1.8); line(g, [25.4, 46.2, 27, 49.2], css(mute('#d8b450')), 0.9);
  },
  needle: function (g) {      // 허리의 약 호리병
    part(g, el(25, 48.4, 2.6, 3), '#c8a050', { sd: 0.6, hl: 0.5 }); part(g, el(25, 44.4, 1.6, 1.7), '#c8a050', { sd: 0.4, hl: 0.4 }); line(g, [25, 42.6, 25, 41.6], css(mute('#6a3a2a')), 0.8);
  },
  beads: function () {}
};
var FACE = {}, FRONT = {};      // 2.18: 얼굴(머리 좌표) · 윗몸 앞(윗몸 좌표) — wi_art2.js 가 채운다

function frame(S) {
  var pose = S.pose || '', age = S.age || '', child = age === 'child';
  return { bs: child ? 0.74 : age === 'teen' ? 0.9 : 1, hs: child ? 0.92 : age === 'teen' ? 0.96 : 1, bend: age === 'elder' ? 0.15 : 0,
    lean: pose === 'atk' ? 0.12 : pose === 'hit' ? -0.17 : pose === 'cast' ? -0.05 : 0, dx: pose === 'hit' ? -1.6 : pose === 'atk' ? 1.2 : 0, pose: pose };
}
function upperT(g, F) { g.translate(32 + F.dx, 61.5); g.scale(F.bs, F.bs); g.translate(-32, -61.5); g.translate(31, 51); g.rotate(F.lean + F.bend); g.translate(-31, -51); }
function headT(g, F) { upperT(g, F); g.translate(31, 37); if (F.bend) g.translate(1.2, 1.4); g.rotate((F.pose === 'hit' ? -0.12 : F.pose === 'atk' ? 0.06 : F.bend * 0.4) + (F.nod || 0)); g.scale(F.hs / F.bs, F.hs / F.bs); g.translate(-31, -37); }
DS.WI_ART = { HAT: HAT, BACK: BACK, PROP: PROP, FACE: FACE, FRONT: FRONT, REPL: REPL, NONW: NONW, HATHEAD: HATHEAD, band: band, el: el, BLACK: BLACK };      // 2.18: 다른 파일이 그림을 더한다
var H0 = DS.artHuman;
DS.artHuman = function (g, S) {
  var w = S && okId(S.wi) ? W[S.wi] : null;
  if (!w || (S.maskOnly && !(S.act && S.act.own))) return H0.apply(this, arguments);
  var L = w.look || {}, hat = L.hat || '', pal = mx(S.pal || {}, L.pal || {});
  delete pal._ph; if (L.hair) pal.h = L.hair;
  if (L.back === 'tiger') { pal.q = '#d88a2a'; pal.Q = '#9a5a1a'; }
  if (L.back === 'collar') { pal.q = '#1e1a26'; pal.Q = '#a8202a'; }
  if (L.back === 'wings') pal.w = L.wingc || '#f4efe2';      // wingc: 날개 빛깔 (호크스의 붉은 날개)
  var items = (S.items || []).slice();
  if (L.prop && REPL[L.prop]) items = items.filter(function (k) { return NONW[k]; });
  if ((L.back === 'cape' || L.back === 'tiger' || L.back === 'collar') && items.indexOf('cape') < 0) items.push('cape');
  if (L.back === 'wings' && items.indexOf('mwing') < 0) items.push('mwing');
  if (L.prop === 'beads' && items.indexOf('beads') < 0) items.push('beads');
  var S2 = mx(S, { pal: pal, items: items, head: L.head || HATHEAD[hat] || '', sx: L.sx === 'f' ? 'f' : 'm', a: null });
  if (L.prop && REPL[L.prop]) S2.w = null;
  var F = frame(S2);
  if (S.act) {
    F.lean += S.act.lean;
    F.nod = S.act.nod;
    if (S.maskOnly) {
      g.save(); upperT(g, F); DS.heroProp(g, S2, PROP[L.prop], S.act.hand); g.restore(); return;
    }
  }
  var hc = S.age === 'elder' ? '#e6e2da' : (L.hair || pal.h || '#3a2a22');
  S2._hc = hc; S2._bk = pal.a;

  if (S.wa) { g.save(); headT(g, F); g.lineWidth = 1.5; g.strokeStyle = 'rgba(240,200,96,.9)'; g.beginPath(); E(g, 31, 22.6, 16.4, 15.6); g.stroke(); g.lineWidth = 0.6; g.strokeStyle = 'rgba(255,246,208,.8)'; g.beginPath(); E(g, 31, 22.6, 14.8, 14); g.stroke(); g.restore(); }
  if (BACK[L.back]) { g.save(); upperT(g, F); BACK[L.back](g, S2); g.restore(); }
  H0.call(this, g, S2);
  S._hand = S2._hand; S._ang = S2._ang; S._wd = S2._wd; S.C = S2.C; S._fist = S2._fist;
  if (FRONT[L.front]) { g.save(); upperT(g, F); FRONT[L.front](g, S2); g.restore(); }      // 2.18: 윗몸 앞 (깃 · 무늬)

  if (PROP[L.prop] && (!S.bust || REPL[L.prop])) {      // 무기 대신 드는 것(부채 · 등불 · 책)은 초상에도
    g.save(); upperT(g, F);
    if (S.act) DS.heroProp(g, S2, PROP[L.prop], S2._hand);
    else PROP[L.prop](g, S2, S2._hand || [44.5, 47.5]);
    g.restore(); }
  g.save(); headT(g, F);
  if (L.monkey) { part(g, el(18.4, 25.6, 3, 3.6), '#c8903a', { sd: 0.8 }); part(g, el(44.6, 24, 2.4, 3.2), '#c8903a', { sd: 0.6 }); g.save(); g.globalAlpha = 0.55; part(g, el(37.6, 31, 6.4, 4.2), '#f4dcb4', { sd: 0, hl: 0, ln: 0 }); g.restore(); }
  if (L.beard) beard(g, L.beard, L.beard === 'white' ? '#ece8e0' : L.beard === 'gray' ? '#aaa69e' : hc);
  if (S.act && S.act.beard) DS.heroBeard(g, S2, FACE[L.face], hc);
  else if (FACE[L.face]) FACE[L.face](g, S2, hc);      // 2.18: 얼굴 (귀 · 흉터 · 수염 줄)
  if (L.patch) { line(g, [37.6, 24.2, 18.4, 19.4], '#1a1620', 0.7); line(g, [42.4, 24.4, 45.4, 22.2], '#1a1620', 0.7); part(g, el(40.2, 26, 2.6, 2.4), '#1a1620', { sd: 0, hl: 0.3, ln: 0.5 }); }
  if (HAT[hat]) HAT[hat](g, S2);
  g.restore();
  if (S.act && S.act.free) { g.save(); upperT(g, F); DS.heroFreeArm(g, S2); g.restore(); }
  if (S.wa && !S.bust) { g.save(); upperT(g, F); part(g, function (g) { var x = 36.4, y = 41.6; g.moveTo(x, y - 2.6); g.lineTo(x + 0.8, y - 0.8); g.lineTo(x + 2.6, y); g.lineTo(x + 0.8, y + 0.8); g.lineTo(x, y + 2.6); g.lineTo(x - 0.8, y + 0.8); g.lineTo(x - 2.6, y); g.lineTo(x - 0.8, y - 0.8); g.closePath(); }, '#f6d870', { sd: 0.3, hl: 0.5, ln: 0.5 }); g.restore(); }
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools; if (!A || !T) return;
var part = T.part, E = T.E, line = T.line, curve = T.curve, dot = T.dot, css = T.css, mute = T.mute, el = A.el, BLACK = A.BLACK;
var HAT = A.HAT, BACK = A.BACK, PROP = A.PROP, FACE = A.FACE, FRONT = A.FRONT;
function C(c) { return css(mute(c)); }
function poly(pts) { return function (g) { g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); }; }
function hairCap(g, c, long) {      // 머리 덮개 (머리빛)
  part(g, function (g) { g.moveTo(16.6, long ? 36 : 27); g.quadraticCurveTo(14.8, 8.4, 31, 8); g.quadraticCurveTo(46.6, 8.6, 45.8, 21.6); g.lineTo(42.4, 18.6); g.quadraticCurveTo(33, 15.6, 26, 21); g.lineTo(24.4, long ? 36.6 : 27.4); g.quadraticCurveTo(20, long ? 39 : 29.4, 16.6, long ? 36 : 27); g.closePath(); }, c, { sd: 2, hl: 0.8 });
}

HAT.bjhelm = function (g) {      // 백제 투구: 검붉은 쇠 · 금테 · 양옆 깃
  part(g, function (g) { T.RR(g, 19.4, 12.6, 4.4, 10, 1.6); T.RR(g, 38.2, 12.6, 4.4, 10, 1.6); }, '#4a2224', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.6, 11.8, 7.4), '#5a2a2c', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.6, 12.8, 2.3), '#c8a050', { sd: 0.6, hl: 0.6 });
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 9; g.moveTo(x, 8); g.quadraticCurveTo(x + d * 6, 0, x + d * 3, -5); g.quadraticCurveTo(x + d * 1, 1, x - d * 1.4, 7); g.closePath(); }, '#e8e2d0', { sd: 0.6, hl: 0.3 }); });
  dot(g, 31, 5, 1.5, C('#c8a050'));
};
HAT.lbcap = function (g, S) {      // 유비: 작은 상투관과 비녀
  hairCap(g, S._hc);
  part(g, function (g) { T.RR(g, 27.4, 3.4, 7.4, 6.4, 2); }, '#2a2a30', { sd: 0.8, hl: 0.5 });
  part(g, function (g) { T.RR(g, 26.6, 8.4, 9, 1.8, 0.8); }, '#d8b450', { sd: 0.4, hl: 0.6 });
  line(g, [22.4, 5.6, 39.6, 5.6], C('#d8b450'), 1);
};
HAT.curls = function (g, S) {      // 존 스노우: 어깨까지 오는 검은 곱슬머리
  hairCap(g, S._hc, true);
  [[19, 22], [18, 28], [19, 33], [22, 14], [27, 11], [33, 10], [39, 12]].forEach(function (p) { part(g, el(p[0], p[1], 2.4, 2.2), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
};
HAT.gatR = function (g) {      // 붉은 갓
  g.save(); g.globalAlpha = 0.9; part(g, el(31, 15.4, 19.5, 3.1), '#a8202a', { sd: 0.8, hl: 0.4 }); g.restore();
  part(g, function (g) { T.RR(g, 25, 3.6, 12, 11.6, 3.2); }, '#8a1a22', { sd: 1.2, hl: 0.5 });
  line(g, [20.4, 16.6, 22.6, 27, 24.6, 36], C('#5a3040'), 0.6);
  dot(g, 37, 4.6, 1.1, C('#f0e0a0'));
};
HAT.pheas = function (g) {      // 여포: 금관과 길게 휜 꿩 깃 둘
  [-1, 1].forEach(function (d) { curve(g, 31 + d * 3, 6, 31 + d * 14, -10, 31 + d * 26, -4, C('#c8302e'), 1.6); curve(g, 31 + d * 3, 6, 31 + d * 14, -9, 31 + d * 25, -3.2, C('#f0d070'), 0.5); });
  part(g, el(31, 11.6, 11, 6.6), '#c8a040', { sd: 1.2, hl: 0.8 });
  part(g, el(31, 15.4, 12, 2.2), '#8a2a2a', { sd: 0.6, hl: 0.4 });
  dot(g, 31, 9, 1.6, C('#c8302e'));
};
HAT.hplume = function (g) {      // 한니발: 쇠 투구와 붉은 깃털 갈기
  part(g, el(31, 11.6, 11.6, 7.2), '#8a7a5a', { sd: 1.4, hl: 0.7 });
  part(g, el(31, 15.6, 12.6, 2.2), '#d8b450', { sd: 0.5, hl: 0.6 });
  part(g, function (g) { g.moveTo(22, 7); g.quadraticCurveTo(31, -8, 42, 5); g.quadraticCurveTo(36, 1, 31, 3); g.quadraticCurveTo(26, 3, 22, 7); g.closePath(); }, '#b8282e', { sd: 1, hl: 0.4 });
};
HAT.starhelm = function (g) {      // 강감찬: 별 무늬 투구
  part(g, function (g) { T.RR(g, 19.6, 12.4, 4.4, 9.6, 1.6); T.RR(g, 38, 12.4, 4.4, 9.6, 1.6); }, '#2a3450', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.4, 11.6, 7.4), '#3a4a6a', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.4, 12.6, 2.4), '#e2c058', { sd: 0.6, hl: 0.6 });
  part(g, poly([31, 5.4, 32.4, 8.6, 35.8, 8.8, 33.2, 11, 34.2, 14.2, 31, 12.4, 27.8, 14.2, 28.8, 11, 26.2, 8.8, 29.6, 8.6]), '#f6e08a', { sd: 0.4, hl: 0.6, ln: 0.4 });
  line(g, [31, 4, 31, -1.6], C('#e2c058'), 1.4); dot(g, 31, -1.8, 1.2, C('#f6e08a'));
};
HAT.silver = function (g, S) {      // 대너리스: 은빛 긴 머리와 땋은 띠
  hairCap(g, S._hc, true);
  part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(13, 42, 18, 52); g.quadraticCurveTo(21, 44, 22, 32); g.closePath(); }, S._hc, { sd: 1.2, hl: 0.6 });
  for (var i = 0; i < 4; i++) part(g, el(29 + i * 3, 13 - i * 0.6, 1.6, 1.2, 0.4), '#d0ccd8', { sd: 0.4, hl: 0.5, ln: 0.4 });
};
HAT.pphat = function (g) {      // 피터 팬: 초록 고깔과 붉은 깃털
  part(g, function (g) { g.moveTo(17, 17); g.quadraticCurveTo(20, 6, 31, 5); g.lineTo(49, 7); g.quadraticCurveTo(41, 9, 45, 16.6); g.quadraticCurveTo(31, 12.6, 17, 17); g.closePath(); }, '#4a9a4a', { sd: 1.6, hl: 0.6 });
  curve(g, 24, 9, 22, 1, 15, -2, C('#c8302e'), 1.6); curve(g, 24, 9, 22, 1.6, 15.6, -1.4, C('#f0a0a0'), 0.4);
};
HAT.winghelm = function (g) {      // 토르: 날개 달린 투구
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 11; g.moveTo(x, 12); g.quadraticCurveTo(x + d * 8, 2, x + d * 7, -4); g.quadraticCurveTo(x + d * 5, 2, x + d * 2, 4); g.quadraticCurveTo(x + d * 4, 6, x, 9); g.closePath(); }, '#f0ece2', { sd: 0.8, hl: 0.4 }); });
  part(g, el(31, 11.4, 11.6, 7.2), '#aab2c2', { sd: 1.4, hl: 0.8 });
  part(g, el(31, 15.4, 12.6, 2.2), '#e2c058', { sd: 0.5, hl: 0.6 });
};
HAT.wgcrown = function (g) {      // 왕건: 금빛 띠 관과 푸른 구슬
  part(g, function (g) { g.moveTo(19.4, 16.6); g.lineTo(19.8, 9.4); g.quadraticCurveTo(31, 6, 42.4, 9.2); g.lineTo(42.8, 16.4); g.quadraticCurveTo(31, 13.2, 19.4, 16.6); g.closePath(); }, '#e2b848', { sd: 1.2, hl: 0.8 });
  [24, 31, 38].forEach(function (x, i) { dot(g, x, 11.6, i === 1 ? 1.6 : 1.1, C(i === 1 ? '#3a6ab0' : '#c8302e')); });
};
HAT.tricornB = function (g) {      // 검은 수염: 삼각 모자 · 금테 · 해골 표
  part(g, function (g) { g.moveTo(11, 14); g.quadraticCurveTo(18, 4, 31, 3.4); g.quadraticCurveTo(44, 4, 51, 14); g.quadraticCurveTo(43, 9.6, 38, 15); g.quadraticCurveTo(31, 11, 24, 15); g.quadraticCurveTo(19, 9.6, 11, 14); g.closePath(); }, BLACK, { sd: 1.6, hl: 0.5 });
  curve(g, 12, 13.4, 31, 3.4, 50, 13.4, C('#c8a050'), 0.8);
  part(g, el(31, 8.4, 2.2, 2), '#ece8e0', { sd: 0.3, hl: 0.3, ln: 0.4 }); line(g, [28.6, 11.4, 33.4, 12.6], C('#ece8e0'), 0.7); line(g, [33.4, 11.4, 28.6, 12.6], C('#ece8e0'), 0.7);
};
HAT.hbandK = function (g) { A.band(g, '#1e1a22'); };
HAT.bkhelm = function (g) {      // 항우: 검은 쇠 투구 · 붉은 술 · 높은 꼭지
  part(g, function (g) { T.RR(g, 19.4, 12.6, 4.4, 11, 1.6); T.RR(g, 38.2, 12.6, 4.4, 11, 1.6); }, '#1e1c24', { sd: 0.8, hl: 0.3 });
  part(g, el(31, 11.4, 12, 7.6), '#2a2830', { sd: 1.4, hl: 0.6 });
  part(g, el(31, 15.6, 13, 2.4), '#a8302a', { sd: 0.6, hl: 0.4 });
  line(g, [31, 4, 31, -4], C('#5a5a66'), 1.8);
  part(g, function (g) { g.moveTo(31, -3); g.quadraticCurveTo(25, -1, 26, 6); g.quadraticCurveTo(31, 1, 36, 6); g.quadraticCurveTo(37, -1, 31, -3); g.closePath(); }, '#c8302e', { sd: 0.6 });
};
HAT.acrest = function (g) {      // 아킬레우스: 금빛 투구와 붉은 갈기
  part(g, function (g) { T.RR(g, 19.6, 12.4, 4.4, 11, 1.6); }, '#a8883a', { sd: 0.8, hl: 0.4 });
  part(g, el(31, 11.4, 11.8, 7.4), '#c8a050', { sd: 1.4, hl: 0.9 });
  part(g, function (g) { g.moveTo(43, 10.4); g.quadraticCurveTo(31, -6.4, 13.4, 12.6); g.lineTo(16.6, 14); g.quadraticCurveTo(31, 0.4, 40.4, 12); g.closePath(); }, '#b8282e', { sd: 1.2, hl: 0.5 });
};
HAT.jowoo = function (g) {      // 주몽: 고구려 깃털 모자 (조우관)
  [-1, 1].forEach(function (d) { part(g, function (g) { var x = 31 + d * 3; g.moveTo(x, 6); g.quadraticCurveTo(x + d * 5, -3, x + d * 3, -9); g.quadraticCurveTo(x + d * 1, -2, x - d * 1, 6); g.closePath(); }, '#ece6d6', { sd: 0.6, hl: 0.3 }); });
  part(g, function (g) { g.moveTo(21, 16.4); g.quadraticCurveTo(20, 6, 31, 5); g.quadraticCurveTo(42, 6, 41, 16.4); g.quadraticCurveTo(31, 13.4, 21, 16.4); g.closePath(); }, '#a8302a', { sd: 1.4, hl: 0.5 });
  line(g, [21.4, 14.6, 40.6, 14.6], C('#d8b450'), 0.8);
};
HAT.tellhat = function (g) {      // 윌리엄 텔: 챙 모자와 흰 깃털
  part(g, el(31, 15, 16, 3), '#5e4630', { sd: 1, hl: 0.4 });
  part(g, function (g) { T.RR(g, 22.6, 5.6, 16.8, 10, 3.4); }, '#6a5038', { sd: 1.4, hl: 0.5 });
  line(g, [22.8, 12.4, 39.2, 12.4], C('#3a2a1a'), 1.2);
  curve(g, 36, 10, 44, 2, 49, -4, C('#ece8e0'), 1.6);
};
HAT.bokdu = function (g) {      // 최무선: 검은 복두
  part(g, function (g) { g.moveTo(19.4, 16.4); g.quadraticCurveTo(18.6, 4.6, 31, 4); g.quadraticCurveTo(43.4, 4.6, 42.6, 16.4); g.quadraticCurveTo(31, 13.4, 19.4, 16.4); g.closePath(); }, BLACK, { sd: 1.4, hl: 0.6 });
  line(g, [20, 12.6, 42, 12.6], C('#3a3a44'), 0.8);
  part(g, el(43.6, 14.6, 4.2, 1.3, 0.2), BLACK, { sd: 0.5, hl: 0.4 });
};
HAT.lcap = function (g, S) {      // 링크: 뒤로 늘어진 초록 고깔
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(17.4, 18.6); g.quadraticCurveTo(18, 6, 31, 5.4); g.quadraticCurveTo(40, 5.6, 44, 12); g.quadraticCurveTo(31, 9, 22, 14); g.quadraticCurveTo(12, 22, 6, 34); g.quadraticCurveTo(8, 22, 17.4, 18.6); g.closePath(); }, '#3a8a3a', { sd: 1.6, hl: 0.6 });
};
HAT.straw = function (g) {      // 루피: 밀짚모자와 붉은 띠
  part(g, el(31, 14.6, 19, 3.6), '#e8c86a', { sd: 1, hl: 0.6 });
  part(g, function (g) { T.RR(g, 22, 4.4, 18, 10.6, 5); }, '#ecd078', { sd: 1.4, hl: 0.6 });
  part(g, function (g) { T.RR(g, 22, 10.4, 18, 2.8, 0.6); }, '#c8282e', { sd: 0.4, hl: 0.3 });
};
HAT.hitai = function (g, S) {      // 나루토: 뾰족한 금빛 머리와 이마 보호대
  part(g, function (g) { g.moveTo(16, 24); g.lineTo(14, 14); g.lineTo(19, 15); g.lineTo(18, 6); g.lineTo(24, 10); g.lineTo(26, 1.6); g.lineTo(31, 8); g.lineTo(36, 1); g.lineTo(38.6, 9); g.lineTo(45, 4.6); g.lineTo(44, 13); g.lineTo(49, 14); g.lineTo(45.6, 20); g.quadraticCurveTo(31, 13, 16, 24); g.closePath(); }, S._hc, { sd: 1.6, hl: 0.8 });
  part(g, function (g) { g.moveTo(17.2, 19.6); g.quadraticCurveTo(31, 13.6, 45.6, 17.4); g.lineTo(45.4, 20.6); g.quadraticCurveTo(31, 16.8, 17.4, 22.8); g.closePath(); }, '#2a2a3a', { sd: 0.6, hl: 0.3 });
  part(g, function (g) { T.RR(g, 32, 15.2, 8, 4, 1); }, '#c0c8d6', { sd: 0.5, hl: 0.8 });
  curve(g, 34, 16.6, 36, 18.6, 38, 16.6, C('#3a3a4a'), 0.5);
};
HAT.garma = function (g, S) {      // 장금: 가르마 낸 쪽머리와 비녀
  hairCap(g, S._hc);
  line(g, [31, 8.4, 30, 15], C('#5a4a4a'), 0.6);
  part(g, el(15.6, 26, 4.4, 4), S._hc, { sd: 1, hl: 0.5 });
  line(g, [9, 26.4, 22, 25], C('#d8b450'), 1);
};
HAT.sgcrown = function (g, S) {      // 선덕여왕: 신라 금관 (나뭇가지 꼴 · 곱은옥)
  hairCap(g, S._hc);
  var gold = '#e2b848';
  [[23, 2], [31, -1], [39, 2]].forEach(function (p) { var x = p[0], t = p[1]; line(g, [x, 14, x, t], C(gold), 1.6); line(g, [x, t + 4, x - 2.6, t + 2], C(gold), 1.2); line(g, [x, t + 4, x + 2.6, t + 2], C(gold), 1.2); line(g, [x, t + 8, x - 2.6, t + 6], C(gold), 1.2); line(g, [x, t + 8, x + 2.6, t + 6], C(gold), 1.2); });
  part(g, function (g) { g.moveTo(19.6, 17); g.quadraticCurveTo(31, 11.6, 43.2, 16.6); g.lineTo(43, 13.4); g.quadraticCurveTo(31, 9, 19.8, 13.8); g.closePath(); }, gold, { sd: 0.8, hl: 0.8 });
  [22, 27, 35, 40].forEach(function (x) { dot(g, x, 18, 0.9, C('#5ac08a')); });
};
HAT.gocap = function (g) {      // 을지문덕: 고구려 관 (푸른 천과 금 띠)
  part(g, function (g) { g.moveTo(19.4, 16.6); g.quadraticCurveTo(19, 2.4, 31, 2); g.quadraticCurveTo(43, 2.4, 42.6, 16.6); g.quadraticCurveTo(31, 13.4, 19.4, 16.6); g.closePath(); }, '#2a3a6a', { sd: 1.4, hl: 0.5 });
  line(g, [20, 13.6, 42, 13.6], C('#e2c058'), 1); dot(g, 31, 6.4, 1.4, C('#e2c058'));
};
HAT.wig = function (g, S) {      // 뉴턴: 어깨까지 오는 흰 곱슬 가발
  hairCap(g, S._hc, true);
  [[17, 20], [16, 26], [17, 32], [19, 38], [22, 13], [27, 9.6], [33, 9], [39, 10.6], [43.6, 15]].forEach(function (p) { part(g, el(p[0], p[1], 2.8, 2.4), S._hc, { sd: 0.6, hl: 0.5, ln: 0.4 }); });
};
HAT.vader = function (g) {      // 다스 베이더: 검은 투구와 마스크
  part(g, function (g) { g.moveTo(14, 36); g.quadraticCurveTo(12, 6, 31, 5.4); g.quadraticCurveTo(50, 6, 48, 36); g.lineTo(43, 32); g.lineTo(19, 32); g.closePath(); }, '#141218', { sd: 2, hl: 1 });
  part(g, function (g) { g.moveTo(24, 18); g.quadraticCurveTo(36, 16, 46, 18.6); g.lineTo(46, 26); g.quadraticCurveTo(44, 34, 38, 39); g.lineTo(30, 39); g.quadraticCurveTo(25, 33, 24, 26); g.closePath(); }, '#2a2830', { sd: 1.2, hl: 0.8 });
  part(g, el(30.6, 23.6, 3, 2.2, -0.15), '#0a080c', { sd: 0, hl: 0.6, ln: 0.4 }); part(g, el(40.4, 23.8, 3, 2.2, 0.15), '#0a080c', { sd: 0, hl: 0.6, ln: 0.4 });
  part(g, poly([33, 31, 38, 31, 39, 37, 32, 37]), '#3a3a44', { sd: 0.4, hl: 0.4 });
  line(g, [33.4, 33, 37.6, 33], C('#8a8a96'), 0.5); line(g, [33.4, 35, 37.6, 35], C('#8a8a96'), 0.5);
};
HAT.messy = function (g, S) {      // 프랑켄슈타인 박사: 헝클어진 머리
  hairCap(g, S._hc);
  [[18, 12, -2.4], [22, 6, -1.6], [28, 3.6, -0.4], [35, 4, 0.4], [41, 7, 1.2], [45, 13, 2]].forEach(function (p) { part(g, function (g) { g.moveTo(p[0] - 2, p[1] + 5); g.lineTo(p[0] + p[2] * 2, p[1] - 3); g.lineTo(p[0] + 2.4, p[1] + 5); g.closePath(); }, S._hc, { sd: 0.8, hl: 0.4 }); });
};
HAT.braids = function (g, S) {      // 웬즈데이: 가운데 가르마와 땋은 머리 둘
  hairCap(g, S._hc);
  line(g, [31, 8.4, 31, 14], C('#ece0d8'), 0.6);
  [17, 45].forEach(function (x) { for (var i = 0; i < 5; i++) part(g, el(x + (x < 31 ? -1 : 1) * i * 0.3, 28 + i * 4.2, 2.2, 2.4, 0.3), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
};

FACE.ears = function (g, S) { part(g, el(18.6, 26, 3.4, 5.4), S.C ? S.C('s') : '#e8c8a0', { sd: 0.8, hl: 0.3 }); line(g, [18.6, 23.4, 18.6, 29], C('#b88a6a'), 0.5); };
FACE.bigears = function (g, S) {
  var sk = S.C ? S.C('s') : '#9ab86a';
  part(g, function (g) { g.moveTo(20, 22); g.quadraticCurveTo(6, 16, 1.6, 20); g.quadraticCurveTo(8, 27, 20, 29); g.closePath(); }, sk, { sd: 1, hl: 0.4 });
  part(g, function (g) { g.moveTo(43, 21); g.quadraticCurveTo(56, 15, 60, 19); g.quadraticCurveTo(54, 26, 43, 27.6); g.closePath(); }, sk, { sd: 1, hl: 0.4 });
  curve(g, 18, 23.4, 9, 21, 5, 21.4, C('#6a8a4a'), 0.6);
};
FACE.pointy = function (g, S) { part(g, function (g) { g.moveTo(20.4, 23); g.lineTo(11, 18); g.lineTo(19.4, 29); g.closePath(); }, S.C ? S.C('s') : '#e8c8a0', { sd: 0.8, hl: 0.3 }); };
FACE.scarF = function (g) { part(g, function (g) { g.moveTo(26, 15.6); g.quadraticCurveTo(29, 13.6, 31.6, 16.6); g.quadraticCurveTo(29, 18, 26, 15.6); g.closePath(); }, '#a8443a', { sd: 0, hl: 0, ln: 0.4 }); part(g, function (g) { T.RR(g, 17.2, 28.6, 2.6, 4, 0.4); }, '#f0ece2', { sd: 0.3, hl: 0.3, ln: 0.4 }); line(g, [17.4, 30.2, 19.6, 30.2], C('#c8302e'), 0.6); };
FACE.scarL = function (g) { line(g, [35, 28.6, 37.4, 29.4], C('#8a3a2a'), 0.6); line(g, [35.6, 28, 36, 30.2], C('#8a3a2a'), 0.4); line(g, [36.6, 28.2, 37, 30.4], C('#8a3a2a'), 0.4); };
FACE.whisk = function (g) { [[27, 27.6], [27, 29.4], [27.4, 31.2]].forEach(function (p) { line(g, [p[0], p[1], p[0] + 3.4, p[1] - 0.2], C('#7a4a2a'), 0.55); line(g, [p[0] + 15, p[1] - 0.4, p[0] + 18, p[1] - 0.6], C('#7a4a2a'), 0.55); }); };
FACE.glare = function (g) { line(g, [32.4, 20.4, 37.4, 22.2], C('#141216'), 1.4); line(g, [39.6, 22.2, 44, 20.6], C('#141216'), 1.4); dot(g, 35.4, 24.6, 0.9, '#ffffff'); dot(g, 41.4, 24.6, 0.9, '#ffffff'); };
FACE.fuse = function (g) { [[24, 33], [44, 32]].forEach(function (p, i) { line(g, [p[0], p[1], p[0] + (i ? 1 : -1), p[1] - 5], C('#5a4a3a'), 0.8); dot(g, p[0] + (i ? 1 : -1), p[1] - 5.6, 1, C('#ffb040')); g.save(); g.globalAlpha = 0.35; dot(g, p[0] + (i ? 2 : -2), p[1] - 8, 1.8, '#c8c0b8'); g.restore(); }); };

FRONT.check = function (g) {      // 탄지로: 초록 · 검정 바둑무늬 겉옷 어깨
  var x0 = 20.4, y0 = 38.4, s = 2.6;
  g.save(); g.beginPath(); g.moveTo(20, 38); g.lineTo(42, 38); g.lineTo(42, 45); g.lineTo(37, 46); g.lineTo(31, 42); g.lineTo(25, 46); g.lineTo(20, 45); g.closePath(); g.clip();
  for (var r = 0; r < 4; r++) for (var c = 0; c < 9; c++) { g.fillStyle = (r + c) % 2 ? '#2a8a5a' : '#16161c'; g.fillRect(x0 + c * s, y0 + r * s, s, s); }
  g.restore();
};
FRONT.furcol = function (g) { part(g, function (g) { g.moveTo(18.6, 40); g.quadraticCurveTo(22, 35, 31, 36.4); g.quadraticCurveTo(40, 35, 43.4, 40); g.quadraticCurveTo(38, 41, 31, 40.4); g.quadraticCurveTo(24, 41, 18.6, 40); g.closePath(); }, '#3a3034', { sd: 1, hl: 0.4 }); for (var i = 0; i < 6; i++) line(g, [21 + i * 4, 37.4, 21.6 + i * 4, 40.4], C('#5a5058'), 0.5); };
FRONT.wcollar = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31, 38); g.lineTo(31 + d * 7, 37.4); g.lineTo(31 + d * 5.4, 41.6); g.closePath(); }, '#f4f0ea', { sd: 0.6, hl: 0.3 }); }); };

BACK.dragon = function (g, S) {      // 대너리스: 어깨 위 작은 검은 용
  var up = S.pose === 'atk' ? -2 : 0;
  part(g, function (g) { g.moveTo(40, 36 + up); g.quadraticCurveTo(52, 22 + up, 58, 26 + up); g.quadraticCurveTo(52, 30 + up, 46, 38 + up); g.closePath(); }, '#3a2a3a', { sd: 1, hl: 0.4 });
  part(g, function (g) { g.moveTo(42, 37 + up); g.quadraticCurveTo(46, 30 + up, 50, 31 + up); g.lineTo(54, 29 + up); g.lineTo(51, 33 + up); g.quadraticCurveTo(47, 36 + up, 44, 39 + up); g.closePath(); }, '#2a1e2a', { sd: 0.8, hl: 0.4 });
  dot(g, 51.4, 30.6 + up, 0.6, C('#ffb040'));
};
BACK.shipflag = function (g, S) {      // 배 깃발 (돛배 무늬)
  part(g, function (g) { T.RR(g, 18.6, 1.6, 1.8, 58, 0.8); }, '#6a4a2a', { sd: 0.4, hl: 0.3 });
  var sw = S.pose === 'atk' ? -1.6 : 0;
  part(g, function (g) { g.moveTo(18.8, 2.6); g.lineTo(3, 3 + sw); g.lineTo(5, 9); g.lineTo(3, 15 + sw); g.lineTo(18.8, 15.4); g.closePath(); }, S.pal && S.pal.q ? S.pal.q : '#2a4a6a', { sd: 1.2, hl: 0.4 });
  part(g, poly([7, 11, 15, 11, 13.4, 13, 8.6, 13]), '#f0e0b0', { sd: 0.3, hl: 0, ln: 0.4 });
  line(g, [11, 5, 11, 11], C('#f0e0b0'), 0.6); part(g, poly([11, 5, 14.6, 9.6, 11, 9.6]), '#f0e0b0', { sd: 0, hl: 0, ln: 0.3 });
};
BACK.hwatong = function (g) {      // 최무선: 등에 멘 화통
  g.save(); g.translate(16, 30); g.rotate(-0.5);
  part(g, function (g) { T.RR(g, -3, -16, 6, 26, 2); }, '#5a4a3a', { sd: 1, hl: 0.4 });
  part(g, function (g) { T.RR(g, -3.4, -14, 6.8, 1.6, 0.6); T.RR(g, -3.4, 4, 6.8, 1.6, 0.6); }, '#8a7a5a', { sd: 0.3 });
  dot(g, 0, -16.4, 1.6, C('#2a2228'));
  g.restore();
};
BACK.pulley = function (g) {      // 정약용: 등 뒤 도르래 틀
  line(g, [14, 52, 18, 6, 22, 52], C('#7a5434'), 1.4); line(g, [15, 30, 21, 30], C('#7a5434'), 1);
  part(g, el(18, 8.6, 3, 3), '#8a8a96', { sd: 0.6, hl: 0.6 }); dot(g, 18, 8.6, 0.8, C('#3a3a44'));
  line(g, [18, 11.6, 18, 22], C('#c8b890'), 0.6); part(g, function (g) { T.RR(g, 16, 22, 4, 3, 0.6); }, '#5a5a66', { sd: 0.3 });
};
BACK.hshield = function (g) {      // 링크: 등에 멘 방패
  part(g, function (g) { g.moveTo(12, 32); g.lineTo(26, 32); g.lineTo(25, 44); g.quadraticCurveTo(19, 52, 19, 52); g.quadraticCurveTo(13, 46, 12, 32); g.closePath(); }, '#2a4a8a', { sd: 1.2, hl: 0.5 });
  part(g, poly([19, 36, 21.4, 40, 16.6, 40]), '#e2c058', { sd: 0.3, hl: 0.5, ln: 0.4 });
  line(g, [12, 32, 26, 32], C('#aab2c2'), 1);
};
BACK.monster = function (g) {      // 프랑켄슈타인 박사: 뒤에 선 큰 꿰맨 사람
  part(g, function (g) { T.RR(g, 0, 0, 20, 20, 3); }, '#8aa070', { sd: 1.4, hl: 0.4 });
  part(g, function (g) { T.RR(g, 0, -1.4, 20, 5, 1.4); }, '#1e1a22', { sd: 0.6, hl: 0.3 });
  line(g, [3, 9, 9, 9], C('#2a3a2a'), 0.6); [4, 6, 8].forEach(function (x) { line(g, [x, 8, x, 10], C('#2a3a2a'), 0.4); });
  dot(g, 6, 13, 1, C('#1e1a22')); dot(g, 14, 13, 1, C('#1e1a22')); line(g, [7, 17, 13, 17], C('#2a3a2a'), 0.6);
  part(g, function (g) { T.RR(g, -1.6, 14, 2.4, 2, 0.6); T.RR(g, 19.2, 14, 2.4, 2, 0.6); }, '#8a8a96', { sd: 0.3 });
  part(g, function (g) { T.RR(g, -2, 21, 24, 18, 3); }, '#3a3a44', { sd: 1.2, hl: 0.3 });
};

A.REPL.hammer = 1; A.REPL.basket = 1; A.REPL.asclep = 1; A.REPL.apple = 1; A.REPL.lsG = 1; A.REPL.lsR = 1; A.REPL.brush = 1; A.REPL.scroll = 1; A.REPL.ember = 1;
PROP.rshield = function (g) { part(g, el(22, 47, 6.4, 7.4), '#a8302a', { sd: 1.2, hl: 0.5 }); part(g, el(22, 47, 2.2, 2.4), '#e2c058', { sd: 0.4, hl: 0.6 }); };
PROP.fairy = function (g, S) { g.save(); g.fillStyle = 'rgba(255,240,150,.35)'; g.beginPath(); E(g, 50, 30, 5, 5); g.fill(); g.restore(); dot(g, 50, 30, 1.6, '#fff6c0'); part(g, el(48.4, 28.6, 1.6, 0.9, -0.6), '#e8f4ff', { sd: 0, hl: 0, ln: 0.3 }); part(g, el(51.6, 28.6, 1.6, 0.9, 0.6), '#e8f4ff', { sd: 0, hl: 0, ln: 0.3 }); };
PROP.hammer = function (g, S, h) { g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 0.9 : 0.2)); part(g, function (g) { T.RR(g, -1, -12, 2, 15, 0.8); }, '#6a4a2a', { sd: 0.4, hl: 0.3 }); part(g, function (g) { T.RR(g, -5, -17, 10, 6.4, 1.2); }, '#9aa2b0', { sd: 1, hl: 0.8 }); g.restore(); };
PROP.pistols = function (g) { [[24, 46], [37, 46]].forEach(function (p, i) { g.save(); g.translate(p[0], p[1]); g.rotate(i ? 0.5 : -0.5); part(g, function (g) { T.RR(g, -1, -1, 6, 2, 0.6); T.RR(g, -1.6, -1, 2, 4, 0.6); }, '#3a3034', { sd: 0.4, hl: 0.4 }); g.restore(); }); };
PROP.compass = function (g) { part(g, el(24, 49, 2.8, 2.8), '#c8a050', { sd: 0.6, hl: 0.6 }); dot(g, 24, 49, 1.8, '#f0ece2'); line(g, [24, 47.6, 24, 50.4], C('#c8302e'), 0.6); };
PROP.ember = function (g, S, h) { g.save(); g.fillStyle = 'rgba(255,160,60,.3)'; g.beginPath(); E(g, h[0], h[1] - 3, 4.6, 4.6); g.fill(); g.restore(); part(g, function (g) { g.moveTo(h[0], h[1] - 7); g.quadraticCurveTo(h[0] + 3, h[1] - 3, h[0], h[1]); g.quadraticCurveTo(h[0] - 3, h[1] - 3, h[0], h[1] - 7); g.closePath(); }, '#ff9a3a', { sd: 0.3, hl: 0.6, ln: 0.3 }); dot(g, h[0], h[1] - 2.4, 1, '#fff2b0'); };
PROP.basket = function (g, S, h) { part(g, function (g) { g.moveTo(h[0] - 5, h[1] - 2); g.lineTo(h[0] + 5, h[1] - 2); g.lineTo(h[0] + 4, h[1] + 4); g.lineTo(h[0] - 4, h[1] + 4); g.closePath(); }, '#b8925a', { sd: 0.8, hl: 0.4 }); curve(g, h[0] - 4.6, h[1] - 2, h[0], h[1] - 8, h[0] + 4.6, h[1] - 2, C('#8a6a3a'), 0.8); dot(g, h[0] - 1.6, h[1] - 3, 1.2, C('#5a9a4a')); dot(g, h[0] + 1.6, h[1] - 3.2, 1.2, C('#c8502a')); };
PROP.asclep = function (g, S, h) { line(g, [h[0], h[1] + 10, h[0], h[1] - 22], C('#7a5434'), 1.6); for (var i = 0; i < 4; i++) curve(g, h[0] - 2, h[1] - 18 + i * 6, h[0] + 3, h[1] - 15 + i * 6, h[0] - 2, h[1] - 12 + i * 6, C('#5a9a4a'), 1); dot(g, h[0] - 2, h[1] - 19, 1, C('#5a9a4a')); };
PROP.apple = function (g, S, h) { part(g, el(h[0], h[1] - 1, 3, 2.8), '#c8302e', { sd: 0.6, hl: 0.8 }); line(g, [h[0], h[1] - 3.6, h[0] + 0.6, h[1] - 5.4], C('#5a3a2a'), 0.6); part(g, el(h[0] + 1.8, h[1] - 4.6, 1.4, 0.7, -0.5), '#5a9a4a', { sd: 0, hl: 0, ln: 0.3 }); };
function saber(g, S, h, col) { g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 1.1 : 0.3)); g.save(); g.globalAlpha = 0.4; part(g, function (g) { T.RR(g, -2, -24, 4, 22, 2); }, col, { sd: 0, hl: 0, ln: 0 }); g.restore(); part(g, function (g) { T.RR(g, -0.8, -23, 1.6, 21, 0.8); }, '#ffffff', { sd: 0, hl: 0, ln: 0.3 }); part(g, function (g) { T.RR(g, -1.2, -2, 2.4, 6, 0.6); }, '#8a8a96', { sd: 0.4, hl: 0.6 }); g.restore(); }
PROP.lsG = function (g, S, h) { saber(g, S, h, '#7aff7a'); };
PROP.lsR = function (g, S, h) { saber(g, S, h, '#ff4a4a'); };
PROP.brush = function (g, S, h) { g.save(); g.translate(h[0], h[1]); g.rotate(-0.4); part(g, function (g) { T.RR(g, -0.8, -12, 1.6, 12, 0.6); }, '#7a5434', { sd: 0.3, hl: 0.3 }); part(g, function (g) { g.moveTo(-1.4, -12); g.quadraticCurveTo(0, -18, 1.4, -12); g.closePath(); }, '#1e1a22', { sd: 0.3 }); g.restore(); };
PROP.scroll = function (g, S, h) { g.save(); g.translate(h[0], h[1] - 2); g.rotate(-0.2); part(g, function (g) { T.RR(g, -6, -3, 12, 6, 1); }, '#ece2c8', { sd: 0.6, hl: 0.3 }); part(g, function (g) { T.RR(g, -7, -3.6, 2, 7.2, 0.8); T.RR(g, 5, -3.6, 2, 7.2, 0.8); }, '#7a5434', { sd: 0.3 }); line(g, [-3, -1, 3, -1], C('#5a5058'), 0.4); line(g, [-3, 1, 2, 1], C('#5a5058'), 0.4); g.restore(); };
PROP.hand = function (g) {      // 웬즈데이의 걸어다니는 손 (발치)
  part(g, function (g) { T.RR(g, 44, 55, 7, 4, 1.6); }, '#ece0d8', { sd: 0.8, hl: 0.4 });
  [44.6, 46.4, 48.2, 50].forEach(function (x, i) { line(g, [x, 58.6, x - 0.6 + i * 0.3, 61], C('#c8bcb4'), 0.9); });
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools; if (!A || !T) return;
var part = T.part, E = T.E, line = T.line, curve = T.curve, dot = T.dot, css = T.css, mute = T.mute, el = A.el, BLACK = A.BLACK;
var HAT = A.HAT, BACK = A.BACK, PROP = A.PROP, FACE = A.FACE, FRONT = A.FRONT;
function C(c) { return css(mute(c)); }
function poly(pts) { return function (g) { g.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.closePath(); }; }
function hairCap(g, c, long) {      // 머리 덮개 (머리빛)
  part(g, function (g) { g.moveTo(16.6, long ? 36 : 27); g.quadraticCurveTo(14.8, 8.4, 31, 8); g.quadraticCurveTo(46.6, 8.6, 45.8, 21.6); g.lineTo(42.4, 18.6); g.quadraticCurveTo(33, 15.6, 26, 21); g.lineTo(24.4, long ? 36.6 : 27.4); g.quadraticCurveTo(20, long ? 39 : 29.4, 16.6, long ? 36 : 27); g.closePath(); }, c, { sd: 2, hl: 0.8 });
}
function dome(g, c, trim, y) {      // 둥근 쇠 투구 (뺨 가리개는 따로)
  part(g, el(31, y || 11.4, 11.8, 7.4), c, { sd: 1.4, hl: 0.8 });
  if (trim) part(g, el(31, (y || 11.4) + 4, 12.8, 2.3), trim, { sd: 0.6, hl: 0.6 });
}

A.HATHEAD.khelm = 'bald'; A.HATHEAD.gladhelm = 'bald'; A.HATHEAD.thelm = 'bald'; A.HATHEAD.grhelm = 'bald'; A.HATHEAD.gohelm = 'bald';
A.HATHEAD.turban = 'bald'; A.HATHEAD.chopper = 'bald';


HAT.acrown = function (g, S) {      // 아서 왕: 금빛 띠 관과 붉은 구슬
  hairCap(g, S._hc);
  var gold = '#e2c058';
  part(g, function (g) { g.moveTo(19.6, 16.4); g.lineTo(19.4, 8.6); g.lineTo(23.4, 11.4); g.lineTo(27, 6); g.lineTo(31, 10.4); g.lineTo(35, 6); g.lineTo(38.6, 11.4); g.lineTo(42.6, 8.6); g.lineTo(42.4, 16.4); g.quadraticCurveTo(31, 13.4, 19.6, 16.4); g.closePath(); }, gold, { sd: 1.2, hl: 0.9 });
  dot(g, 31, 13.4, 1.5, C('#c8302e')); dot(g, 24.6, 14.2, 0.9, C('#3a6ab0')); dot(g, 37.4, 14.2, 0.9, C('#3a6ab0'));
};
HAT.grhelm = function (g) {      // 척준경: 고려 쇠 투구 · 뺨 가리개 · 붉은 술
  part(g, function (g) { T.RR(g, 19.2, 12.6, 4.6, 12, 1.6); T.RR(g, 38.2, 12.6, 4.6, 10, 1.6); }, '#2e2e38', { sd: 0.8, hl: 0.3 });
  dome(g, '#4a4a56', '#8a8a96');
  line(g, [31, 4.4, 31, -1], C('#5a5a66'), 1.6);
  part(g, function (g) { g.moveTo(31, -1); g.quadraticCurveTo(26, 0, 27, 5); g.quadraticCurveTo(31, 2, 35, 5); g.quadraticCurveTo(36, 0, 31, -1); g.closePath(); }, '#b8282e', { sd: 0.6 });
};
HAT.ondal = function (g) {      // 온달: 상투를 묶은 거친 베 띠
  part(g, function (g) { g.moveTo(17.4, 19.4); g.quadraticCurveTo(31, 13.8, 45.4, 17.4); g.lineTo(45.2, 19.8); g.quadraticCurveTo(31, 16.4, 17.6, 21.8); g.closePath(); }, '#c8b890', { sd: 0.6, hl: 0.3 });
  curve(g, 17.6, 20.4, 12, 22, 9.6, 27, C('#c8b890'), 1.2); curve(g, 17.6, 21, 13, 24, 12, 29, C('#a89870'), 1);
};
HAT.basin = function (g, S) {      // 돈키호테: 이발소 대야 투구
  hairCap(g, S._hc);
  part(g, el(31, 13.4, 15.6, 2.4), '#d8b450', { sd: 0.8, hl: 0.8 });
  part(g, function (g) { g.moveTo(21, 13.4); g.quadraticCurveTo(22, 3, 31, 3); g.quadraticCurveTo(40, 3, 41, 13.4); g.closePath(); }, '#e2c058', { sd: 1.4, hl: 1 });
  part(g, function (g) { g.moveTo(40, 12.6); g.lineTo(46.6, 12); g.quadraticCurveTo(47.6, 15, 44, 15); g.closePath(); }, '#c8a040', { sd: 0.4, hl: 0.4 });      // 대야의 홈
};
HAT.mulan = function (g, S) {      // 뮬란: 올려 묶은 머리와 붉은 끈
  hairCap(g, S._hc);
  part(g, el(29, 5.6, 4.4, 3.6), S._hc, { sd: 1.2, hl: 0.5 });
  part(g, function (g) { T.RR(g, 25.4, 7.4, 7.6, 2, 0.8); }, '#c8302e', { sd: 0.4, hl: 0.3 });
  curve(g, 25.6, 8.4, 20, 12, 18, 18, C('#c8302e'), 1);
};
HAT.manggeon = function (g, S) {      // 정평구: 망건 위 상투와 동곳
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(17.6, 19.6); g.quadraticCurveTo(31, 13.4, 45.4, 17.6); g.lineTo(45.2, 20.4); g.quadraticCurveTo(31, 16.6, 17.8, 22.4); g.closePath(); }, BLACK, { sd: 0.6, hl: 0.3 });
  part(g, el(30.6, 6.4, 3.6, 3.4), S._hc, { sd: 1.2, hl: 0.4 });
  line(g, [25.6, 6, 35.6, 6.8], C('#e2c058'), 0.9);
};
HAT.seonhair = function (g, S) {      // 선녀: 높이 올린 쪽머리 둘과 꽃 비녀
  hairCap(g, S._hc, true);
  part(g, el(24.6, 5.6, 4, 4.4), S._hc, { sd: 1.2, hl: 0.5 }); part(g, el(36.6, 5.2, 4, 4.4), S._hc, { sd: 1.2, hl: 0.5 });
  [[24.6, 1.6], [36.6, 1.2]].forEach(function (p) { dot(g, p[0], p[1], 1.6, C('#f0a0b8')); dot(g, p[0], p[1], 0.6, C('#fff0b0')); });
  line(g, [20, 9, 42, 8], C('#e2c058'), 0.7);
};
HAT.aladhair = function (g, S) {      // 알라딘: 덥수룩한 검은 머리와 작은 붉은 모자
  hairCap(g, S._hc);
  [[19, 13], [24, 8.6], [31, 7.4], [38, 8.6], [43, 13]].forEach(function (p) { part(g, el(p[0], p[1], 3, 2.6), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 }); });
  part(g, function (g) { g.moveTo(27, 8.4); g.quadraticCurveTo(28, 2.4, 33, 2.6); g.quadraticCurveTo(37.4, 3, 37.4, 8.4); g.closePath(); }, '#c8302e', { sd: 1, hl: 0.5 });
  line(g, [32.4, 2.6, 33.4, 0], C('#2a2228'), 0.8);
};
HAT.aviator = function (g) {      // 에어하트: 가죽 비행 모자와 눈 가리개
  part(g, function (g) { g.moveTo(16.4, 30); g.quadraticCurveTo(14.6, 7.6, 31, 7.4); g.quadraticCurveTo(46.6, 8, 45.6, 21); g.quadraticCurveTo(31, 16, 24.6, 22); g.lineTo(24, 33); g.quadraticCurveTo(19.6, 34, 16.4, 30); g.closePath(); }, '#7a4a2a', { sd: 2, hl: 0.7 });
  line(g, [19, 28, 21, 36], C('#5a3a20'), 1.2);
  [[29.6, 12.4], [38.6, 12.4]].forEach(function (p) { part(g, el(p[0], p[1], 3.4, 2.8), '#8ab8c8', { sd: 0.4, hl: 1, ln: 0.6 }); });
  line(g, [26.2, 12.4, 20, 15], C('#3a2a1a'), 1); line(g, [33, 12.4, 35.2, 12.4], C('#3a2a1a'), 0.8);
};
HAT.tricornR = function (g) {      // 후크 선장: 붉은 삼각 모자 · 흰 깃털 · 금테
  part(g, function (g) { g.moveTo(11, 14); g.quadraticCurveTo(18, 4, 31, 3.4); g.quadraticCurveTo(44, 4, 51, 14); g.quadraticCurveTo(43, 9.6, 38, 15); g.quadraticCurveTo(31, 11, 24, 15); g.quadraticCurveTo(19, 9.6, 11, 14); g.closePath(); }, '#8a1a22', { sd: 1.6, hl: 0.5 });
  curve(g, 12, 13.4, 31, 3.4, 50, 13.4, C('#e2c058'), 0.9);
  curve(g, 24, 6, 14, -4, 6, 0, C('#f4f0ea'), 2.2); curve(g, 24, 6, 15, -2.6, 7, 0.8, C('#d8d0c8'), 0.5);
};
HAT.turban = function (g) {      // 신드바드: 흰 터번과 붉은 보석
  part(g, function (g) { g.moveTo(17.4, 22); g.quadraticCurveTo(14, 4, 31, 3); g.quadraticCurveTo(48, 4, 45.4, 20); g.quadraticCurveTo(31, 14, 17.4, 22); g.closePath(); }, '#f0ece2', { sd: 1.8, hl: 0.6 });
  curve(g, 18, 18, 30, 8, 44, 15, C('#c8c0b0'), 0.7); curve(g, 19, 12, 31, 5, 43, 9, C('#c8c0b0'), 0.7);
  part(g, el(34, 13.6, 2, 2.4), '#c8302e', { sd: 0.4, hl: 0.8 }); line(g, [34, 11.2, 35, 4], C('#3a6ab0'), 1);
};
HAT.sailor = function (g, S) {      // 뽀빠이: 흰 수병 모자
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(20, 15); g.quadraticCurveTo(20, 6.6, 31, 6.6); g.quadraticCurveTo(42, 6.6, 42, 15); g.quadraticCurveTo(31, 12, 20, 15); g.closePath(); }, '#f4f0ea', { sd: 1.4, hl: 0.5 });
  part(g, el(31, 14.6, 12.6, 2), '#e8e2d6', { sd: 0.6, hl: 0.4 });
};
HAT.paeraengi = function (g, S) {      // 안용복: 패랭이 (대오리 삿갓)
  hairCap(g, S._hc);
  part(g, el(31, 15, 17, 2.8), '#c8a868', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(23, 15); g.quadraticCurveTo(24, 5.4, 31, 5); g.quadraticCurveTo(38, 5.4, 39, 15); g.closePath(); }, '#d8b878', { sd: 1.2, hl: 0.5 });
  for (var i = 0; i < 4; i++) line(g, [25 + i * 4, 14.6, 28 + i * 2, 6], C('#a88850'), 0.4);
  part(g, function (g) { T.RR(g, 23.4, 11.6, 15.2, 1.8, 0.6); }, '#3a3a44', { sd: 0.3 });
};
HAT.thelm = function (g) {      // 헥토르: 청동 투구와 높은 말총 갈기
  part(g, function (g) { T.RR(g, 19.4, 12.4, 4.6, 13, 1.6); }, '#8a5e2e', { sd: 0.8, hl: 0.4 });
  dome(g, '#b8864a', '#d8b878');
  part(g, function (g) { g.moveTo(42, 8); g.quadraticCurveTo(31, -10, 12, 10); g.quadraticCurveTo(16, 14, 18, 18); g.quadraticCurveTo(28, 0, 39, 11); g.closePath(); }, '#2a2228', { sd: 1.2, hl: 0.4 });
  line(g, [26, 14, 26, 24], C('#8a5e2e'), 1.4);      // 코 가리개
};
HAT.khelm = function (g) {      // 랜슬롯: 눈구멍 난 큰 기사 투구와 푸른 깃
  part(g, function (g) { g.moveTo(16, 34); g.quadraticCurveTo(14, 7, 31, 6.4); g.quadraticCurveTo(48, 7, 46.4, 34); g.quadraticCurveTo(31, 37, 16, 34); g.closePath(); }, '#c8ccd6', { sd: 2.2, hl: 1 });
  part(g, function (g) { T.RR(g, 28, 21, 18, 2.2, 0.6); }, '#2a2a32', { sd: 0, hl: 0.3, ln: 0.4 });
  for (var i = 0; i < 4; i++) dot(g, 34 + i * 3, 28, 0.6, C('#3a3a44'));
  line(g, [31, 8, 31, 34], C('#9aa0ae'), 0.6);
  curve(g, 31, 7, 26, -3, 16, -2, C('#3a5aa8'), 2.4);
};
HAT.gladhelm = function (g) {      // 스파르타쿠스: 넓은 챙 검투사 투구와 격자 얼굴 가리개
  part(g, el(31, 17, 18, 2.6), '#a88a4a', { sd: 0.8, hl: 0.6 });
  dome(g, '#c8a050', null, 11);
  part(g, function (g) { g.moveTo(41, 4); g.quadraticCurveTo(31, -4, 21, 4); g.lineTo(23, 6); g.quadraticCurveTo(31, 0, 39, 6); g.closePath(); }, '#a88a4a', { sd: 0.6, hl: 0.4 });
  g.save(); g.globalAlpha = 0.75; for (var i = 0; i < 4; i++) line(g, [30 + i * 4, 19, 30 + i * 4, 30], C('#6a5430'), 0.6); line(g, [28, 24, 46, 24], C('#6a5430'), 0.6); g.restore();
};
HAT.gohelm = function (g) {      // 양만춘: 고구려 비늘 투구와 깃 장식
  part(g, function (g) { T.RR(g, 19.2, 12.4, 4.6, 12, 1.6); T.RR(g, 38.2, 12.4, 4.6, 10, 1.6); }, '#5a2020', { sd: 0.8, hl: 0.3 });
  dome(g, '#7a2a2a', '#e2c058');
  for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) part(g, el(24 + c * 3.6 + r * 1.8, 8 + r * 3, 1.4, 1.2), '#9a3a3a', { sd: 0.3, hl: 0.3, ln: 0.3 });
  [-1, 1].forEach(function (d) { curve(g, 31 + d * 2, 4.6, 31 + d * 5, -3, 31 + d * 3, -8, C('#ece6d6'), 1.4); });
};
HAT.elfhair = function (g, S) {      // 레골라스: 긴 금빛 머리와 옆 땋은 머리
  hairCap(g, S._hc, true);
  part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(14, 42, 18, 50); g.quadraticCurveTo(21, 42, 22, 32); g.closePath(); }, S._hc, { sd: 1.2, hl: 0.6 });
  for (var i = 0; i < 3; i++) part(g, el(28 + i * 4, 13.6 - i * 0.6, 1.8, 1.2, 0.4), S._hc, { sd: 0.6, hl: 0.5, ln: 0.4 });
};
HAT.pilos = function (g, S) {      // 오디세우스: 뾰족한 펠트 모자
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(20, 15.6); g.quadraticCurveTo(24, 2, 31, -2); g.quadraticCurveTo(38, 2, 42, 15.6); g.quadraticCurveTo(31, 12.6, 20, 15.6); g.closePath(); }, '#8a6a44', { sd: 1.4, hl: 0.5 });
  curve(g, 20.4, 14.4, 31, 11.6, 41.6, 14.4, C('#5e4630'), 0.8);
};
HAT.bowl = function (g, S) {      // 이소룡: 반듯하게 자른 검은 머리
  part(g, function (g) { g.moveTo(16.8, 27); g.quadraticCurveTo(15.4, 8, 31, 7.8); g.quadraticCurveTo(46.4, 8.4, 45.8, 19.6); g.lineTo(26, 19.2); g.lineTo(24.6, 27.6); g.quadraticCurveTo(20, 29.6, 16.8, 27); g.closePath(); }, S._hc, { sd: 2, hl: 1 });
  curve(g, 26, 12, 34, 10, 42, 13, C('#3a3a44'), 0.5);
};
HAT.crew = function (g, S) {      // 최배달 · 알리: 짧게 깎은 머리
  part(g, function (g) { g.moveTo(17, 25); g.quadraticCurveTo(16, 9.4, 31, 9.2); g.quadraticCurveTo(45, 9.6, 44.8, 18.4); g.quadraticCurveTo(31, 15, 24.6, 19); g.lineTo(23.8, 25.6); g.quadraticCurveTo(20, 27, 17, 25); g.closePath(); }, S._hc, { sd: 1.4, hl: 0.6 });
};
HAT.kenhair = function (g, S) {      // 켄시로: 바람에 선 검은 머리
  hairCap(g, S._hc);
  [[17, 13, -3], [21, 7, -2], [27, 4, -0.6], [34, 4, 0.6], [40, 6.4, 1.6]].forEach(function (p) { part(g, function (g) { g.moveTo(p[0] - 2.4, p[1] + 5); g.lineTo(p[0] + p[2] * 2 - 2, p[1] - 3); g.lineTo(p[0] + 2.4, p[1] + 5); g.closePath(); }, S._hc, { sd: 0.8, hl: 0.4 }); });
};
HAT.daenggi = function (g, S) {      // 심청: 땋아 내린 머리와 붉은 댕기
  hairCap(g, S._hc);
  line(g, [31, 8.4, 30.4, 14], C('#5a4a4a'), 0.6);
  for (var i = 0; i < 5; i++) part(g, el(17 - i * 0.3, 29 + i * 4, 2.2, 2.4, 0.3), S._hc, { sd: 0.6, hl: 0.4, ln: 0.4 });
  part(g, function (g) { g.moveTo(15, 48); g.lineTo(19, 48); g.lineTo(20, 56); g.lineTo(17, 54); g.lineTo(14, 56); g.closePath(); }, '#c8302e', { sd: 0.6, hl: 0.3 });
};
HAT.pith = function (g) {      // 슈바이처: 흰 탐험 모자
  part(g, el(31, 15, 17, 3), '#e8e2d0', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(21, 15); g.quadraticCurveTo(21, 3.4, 31, 3.4); g.quadraticCurveTo(41, 3.4, 41, 15); g.closePath(); }, '#f0ece2', { sd: 1.6, hl: 0.6 });
  part(g, function (g) { T.RR(g, 21.2, 11.6, 19.6, 2, 0.6); }, '#8a6a44', { sd: 0.3 });
};
HAT.chopper = function (g) {      // 쵸파: 분홍 모자와 X 표 · 뿔
  [-1, 1].forEach(function (d) { var x = 31 + d * 10; line(g, [x, 8, x + d * 6, -2], C('#8a5a3a'), 1.6); line(g, [x + d * 3, 3, x + d * 7, 3], C('#8a5a3a'), 1.2); line(g, [x + d * 5, -0.4, x + d * 8, -3], C('#8a5a3a'), 1); });
  part(g, function (g) { g.moveTo(16.8, 20); g.quadraticCurveTo(15, 3, 31, 2.4); g.quadraticCurveTo(47, 3, 45.4, 20); g.quadraticCurveTo(31, 15.6, 16.8, 20); g.closePath(); }, '#e888a8', { sd: 1.8, hl: 0.6 });
  part(g, el(31, 18.4, 15, 2.4), '#d07090', { sd: 0.6, hl: 0.4 });
  line(g, [28, 7, 34, 13], C('#f4f0ea'), 1.4); line(g, [34, 7, 28, 13], C('#f4f0ea'), 1.4);
};
HAT.dogwan = function (g, S) {      // 전우치: 도사 관과 푸른 끈
  hairCap(g, S._hc);
  part(g, function (g) { T.RR(g, 25, 2.6, 12, 7.6, 1.6); }, BLACK, { sd: 1, hl: 0.5 });
  part(g, function (g) { T.RR(g, 24.2, 9, 13.6, 1.8, 0.6); }, '#3a6a9a', { sd: 0.4, hl: 0.3 });
  curve(g, 24.4, 10, 19, 16, 16, 24, C('#3a6a9a'), 0.9);
  dot(g, 31, 6.2, 1.2, C('#e2c058'));
};
HAT.bun = function (g, S) {      // 퀴리: 뒤로 묶은 쪽머리
  hairCap(g, S._hc);
  part(g, el(16.4, 18.6, 4.6, 4.4), S._hc, { sd: 1.2, hl: 0.5 });
  curve(g, 24, 11, 31, 9, 40, 12, C('#5a4a3a'), 0.5);
};
HAT.wizhat = function (g) {      // 간달프: 챙 넓은 회색 뾰족 모자
  part(g, el(31, 15.4, 19, 3), '#7a7a82', { sd: 1, hl: 0.5 });
  part(g, function (g) { g.moveTo(21, 15.4); g.quadraticCurveTo(26, 6, 30, -2); g.quadraticCurveTo(33, -8, 40, -10); g.quadraticCurveTo(35, -4, 36, 4); g.quadraticCurveTo(39, 10, 41, 15.4); g.closePath(); }, '#8a8a92', { sd: 1.8, hl: 0.6 });
  curve(g, 22, 13, 31, 11, 40, 13, C('#5a5a62'), 1);
};
HAT.foxears = function (g, S) {      // 구미호: 긴 검은 머리와 여우 귀
  hairCap(g, S._hc, true);
  [[22, -1], [38, 1]].forEach(function (p) { var x = p[0], d = p[1]; part(g, poly([x - 4, 10, x + d * 1, -1, x + 4, 10]), S._hc, { sd: 1, hl: 0.4 }); part(g, poly([x - 2, 9, x + d * 0.6, 2, x + 2, 9]), '#f0b8c8', { sd: 0, hl: 0, ln: 0.3 }); });
  dot(g, 39.6, 13.4, 1.2, C('#f0a0b8'));
};
HAT.snakes = function (g) {      // 메두사: 뱀 머리
  var cs = ['#4a8a3a', '#5a9a44', '#3a7a30'];
  [[17, 22, -1], [18, 14, -1], [22, 8, -0.6], [28, 5, -0.2], [34, 5, 0.2], [40, 7, 0.7], [44, 13, 1]].forEach(function (p, i) {
    var x = p[0], y = p[1], d = p[2];
    curve(g, x + 2, y + 6, x - d * 3, y + 2, x + d * 4, y - 3, C(cs[i % 3]), 2);
    part(g, el(x + d * 4.4, y - 3.4, 1.6, 1.2), cs[i % 3], { sd: 0.3, hl: 0.4, ln: 0.3 }); dot(g, x + d * 4.8, y - 3.8, 0.35, '#f6d870');
  });
};
HAT.tophat = function (g, S) {      // 지킬 박사: 검은 높은 모자
  hairCap(g, S._hc);
  part(g, el(31, 14.6, 15, 2.4), BLACK, { sd: 0.8, hl: 0.4 });
  part(g, function (g) { T.RR(g, 23, -3, 16, 17.6, 1.6); }, '#1e1c24', { sd: 1.4, hl: 0.6 });
  part(g, function (g) { T.RR(g, 23, 10, 16, 2.4, 0.4); }, '#5a2a3a', { sd: 0.3 });
};
HAT.phmask = function (g, S) {      // 오페라의 유령: 반쪽 흰 가면과 넘긴 머리
  hairCap(g, S._hc);
  part(g, function (g) { g.moveTo(31.6, 16); g.quadraticCurveTo(40, 14.6, 45.2, 18); g.quadraticCurveTo(46, 28, 42, 33); g.quadraticCurveTo(37.6, 30, 37, 25); g.quadraticCurveTo(33, 22, 31.6, 16); g.closePath(); }, '#f4f0ea', { sd: 1, hl: 0.8 });
  part(g, el(41, 24.4, 1.8, 1.3), '#1a1820', { sd: 0, hl: 0, ln: 0.3 });
};


FACE.pipe = function (g) {      // 뽀빠이: 입에 문 옥수수 파이프
  line(g, [39, 32, 46, 34], C('#6a4a2a'), 0.9);
  part(g, function (g) { T.RR(g, 45, 29.4, 3.6, 5.4, 0.8); }, '#c8a050', { sd: 0.5, hl: 0.4 });
  g.save(); g.globalAlpha = 0.4; dot(g, 47.6, 26, 1.4, '#d8d0c8'); dot(g, 49, 22.6, 1.8, '#d8d0c8'); g.restore();
};
FACE.bluenose = function (g) { part(g, el(41.4, 28.4, 2.2, 1.7), '#3a6ac8', { sd: 0.4, hl: 0.9, ln: 0.4 }); };      // 쵸파의 파란 코
FACE.medeye = function (g) {      // 메두사: 빛나는 노란 눈
  g.save(); g.fillStyle = 'rgba(246,216,112,.35)'; g.beginPath(); E(g, 37.6, 25, 7.6, 3.4); g.fill(); g.restore();
  dot(g, 34.2, 25, 1.1, C('#f6d870')); dot(g, 40.8, 24.8, 1, C('#f6d870'));
  line(g, [34.2, 24, 34.2, 26], '#1a1820', 0.4); line(g, [40.8, 23.8, 40.8, 25.8], '#1a1820', 0.4);
};
FACE.sideburn = function (g, S) { part(g, function (g) { T.RR(g, 23.6, 21, 2.4, 9, 1); }, S._hc || '#3a2a22', { sd: 0.4, hl: 0.3 }); };      // 지킬: 구레나룻


FRONT.dragonT = function (g) {      // 아서 왕: 가슴의 붉은 용
  part(g, function (g) { g.moveTo(27, 44); g.quadraticCurveTo(31, 40, 35, 43); g.lineTo(37, 41); g.lineTo(36, 45); g.quadraticCurveTo(33, 49, 28, 48); g.lineTo(26, 50); g.lineTo(26.6, 46.4); g.closePath(); }, '#c8302e', { sd: 0.5, hl: 0.4, ln: 0.4 });
  dot(g, 35, 42.6, 0.4, C('#f6d870'));
};
FRONT.vest = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31 + d * 1.4, 38); g.lineTo(31 + d * 9, 37.6); g.lineTo(31 + d * 9, 52); g.lineTo(31 + d * 3, 52); g.closePath(); }, '#6a3a8a', { sd: 0.8, hl: 0.3 }); }); };      // 알라딘: 보라 조끼
FRONT.scarfW = function (g) {      // 에어하트: 흰 목도리
  part(g, function (g) { g.moveTo(22.6, 39); g.quadraticCurveTo(31, 35.4, 39.4, 39); g.quadraticCurveTo(31, 42, 22.6, 39); g.closePath(); }, '#f4f0ea', { sd: 0.8, hl: 0.4 });
  part(g, function (g) { g.moveTo(25, 40); g.quadraticCurveTo(19, 44, 14, 42); g.quadraticCurveTo(18, 40, 22, 39); g.closePath(); }, '#ece6d6', { sd: 0.6, hl: 0.3 });
};
FRONT.sash = function (g) { part(g, poly([21, 46, 41, 45, 41, 48.4, 21, 49.4]), '#c8302e', { sd: 0.6, hl: 0.3 }); part(g, poly([23, 48, 27, 48, 26, 54, 23, 53]), '#a8202a', { sd: 0.4 }); };      // 신드바드: 붉은 허리띠
FRONT.sailorcol = function (g) {      // 뽀빠이: 수병 깃과 붉은 매듭
  part(g, poly([22, 38, 40, 38, 31, 45]), '#2a3a6a', { sd: 0.6, hl: 0.3 });
  line(g, [23.6, 39, 38.4, 39], C('#f4f0ea'), 0.6);
  part(g, poly([29, 44, 33, 44, 34.4, 48, 31, 46.4, 27.6, 48]), '#c8302e', { sd: 0.4, hl: 0.3 });
};
FRONT.chain = function (g) {      // 스파르타쿠스: 끊어진 쇠사슬
  for (var i = 0; i < 6; i++) part(g, el(21 + i * 3, 41 + i * 1.6, 1.8, 1.1, 0.5), '#8a8a96', { sd: 0.3, hl: 0.6, ln: 0.4 });
  line(g, [39.6, 50, 41.6, 52.4], C('#8a8a96'), 0.8);
};
FRONT.stripe = function (g) { line(g, [20.4, 40, 22, 54], C('#141216'), 1.2); line(g, [41.6, 40, 40, 54], C('#141216'), 1.2); };      // 이소룡: 노란 옷의 검은 줄
FRONT.dogi = function (g) {      // 최배달: 흰 도복 깃과 검은 띠
  [-1, 1].forEach(function (d) { line(g, [31 + d * 6, 38, 31 - d * 2, 47], C('#d8d4c8'), 1.6); });
  part(g, poly([20.6, 47, 41.4, 47, 41.4, 49.6, 20.6, 49.6]), '#16141a', { sd: 0.4, hl: 0.3 });
  part(g, poly([30, 49.4, 32.4, 49.4, 33, 54, 29.4, 54]), '#16141a', { sd: 0.3 });
};
FRONT.robeA = function (g) { [-1, 1].forEach(function (d) { part(g, function (g) { g.moveTo(31 + d * 1, 38); g.lineTo(31 + d * 10, 37.6); g.lineTo(31 + d * 10, 46); g.lineTo(31 + d * 4, 44); g.closePath(); }, '#f0ece2', { sd: 0.8, hl: 0.4 }); }); };      // 알리: 흰 권투 가운 깃
FRONT.scar7 = function (g) {      // 켄시로: 가슴의 일곱 흉터 (북두칠성)
  [[24, 41], [27, 43], [30, 42.6], [33, 44], [35, 47], [38.6, 47.6], [39.6, 44.4]].forEach(function (p) { dot(g, p[0], p[1], 0.9, C('#c8605a')); });
};


BACK.bigeo = function (g, S) {      // 정평구: 대나무 살과 베 날개의 비거
  var up = S.pose === 'atk' ? -2 : 0;
  [-1, 1].forEach(function (d) {
    part(g, function (g) { var x = 31; g.moveTo(x, 30 + up); g.lineTo(x + d * 26, 18 + up); g.lineTo(x + d * 24, 26 + up); g.lineTo(x + d * 10, 34 + up); g.closePath(); }, '#e8dcc0', { sd: 1.2, hl: 0.4 });
    line(g, [31, 30 + up, 31 + d * 26, 18 + up], C('#7a5434'), 0.9); line(g, [31 + d * 8, 28 + up, 31 + d * 22, 26 + up], C('#a88a5a'), 0.5); line(g, [31 + d * 15, 24 + up, 31 + d * 16, 30 + up], C('#a88a5a'), 0.5);
  });
};
BACK.hagoromo = function (g, S) {      // 선녀: 어깨에 두른 날개옷 (하늘거리는 띠)
  var sw = S.pose === 'atk' ? 2 : 0;
  part(g, function (g) { g.moveTo(20, 40); g.quadraticCurveTo(8, 34 - sw, 2, 44); g.quadraticCurveTo(6, 52, 4, 60); g.quadraticCurveTo(12, 50, 21, 46); g.closePath(); }, '#cfe8f4', { sd: 0.8, hl: 0.6 });
  part(g, function (g) { g.moveTo(42, 40); g.quadraticCurveTo(54, 34 + sw, 60, 42); g.quadraticCurveTo(56, 50, 58, 58); g.quadraticCurveTo(50, 50, 41, 46); g.closePath(); }, '#f4d0dc', { sd: 0.8, hl: 0.6 });
};
BACK.carpet = function (g) {      // 알라딘: 발밑의 요술 양탄자
  part(g, poly([6, 58, 56, 58, 58, 62, 4, 62]), '#6a2a6a', { sd: 0.8, hl: 0.4 });
  line(g, [7, 59.6, 55, 59.6], C('#e2c058'), 0.7);
  [5, 57].forEach(function (x) { line(g, [x, 60, x + (x < 31 ? -2 : 2), 63], C('#e2c058'), 0.6); });
};
BACK.quiver = function (g) {      // 레골라스: 등의 화살통
  g.save(); g.translate(17, 34); g.rotate(-0.45);
  part(g, function (g) { T.RR(g, -2.6, -12, 5.2, 20, 1.6); }, '#6a4a2a', { sd: 0.8, hl: 0.4 });
  [-1.4, 0, 1.4].forEach(function (x) { line(g, [x, -12, x, -17], C('#c8b890'), 0.6); part(g, poly([x - 1, -17, x + 1, -17, x, -19.4]), '#ece6d6', { sd: 0, hl: 0, ln: 0.3 }); });
  g.restore();
};
BACK.tails9 = function (g) {      // 구미호: 아홉 꼬리
  for (var i = 0; i < 9; i++) {
    var a = -0.9 + i * 0.22, x = 31 + Math.sin(a) * 26, y = 48 - Math.cos(a) * 20;
    part(g, function (g) { g.moveTo(29, 50); g.quadraticCurveTo((29 + x) / 2 - 3, (50 + y) / 2 + 3, x, y); g.quadraticCurveTo((29 + x) / 2 + 3, (50 + y) / 2 + 1, 33, 50); g.closePath(); }, i % 2 ? '#f4f0e6' : '#ece2cf', { sd: 0.6, hl: 0.4, ln: 0.4 });
    dot(g, x, y, 1.2, C('#f8f6f0'));
  }
};


A.REPL.glamp = 1; A.REPL.hookhand = 1; A.REPL.lotus = 1; A.REPL.talisman = 1; A.REPL.vial = 1; A.REPL.wstaff = 1; A.REPL.potion = 1; A.REPL.nunchaku = 1; A.REPL.gloves = 1;
PROP.glamp = function (g, S, h) {      // 알라딘: 금빛 요술 램프
  part(g, function (g) { g.moveTo(h[0] - 4, h[1]); g.quadraticCurveTo(h[0], h[1] + 3.6, h[0] + 4, h[1]); g.lineTo(h[0] + 7, h[1] - 2.4); g.lineTo(h[0] + 4.6, h[1] - 0.6); g.quadraticCurveTo(h[0], h[1] - 3.4, h[0] - 4, h[1]); g.closePath(); }, '#e2c058', { sd: 0.8, hl: 0.9 });
  dot(g, h[0], h[1] - 2.6, 1, C('#e2c058'));
  if (S.pose === 'cast' || S.pose === 'atk') { g.save(); g.globalAlpha = 0.45; dot(g, h[0] + 8, h[1] - 6, 2.4, '#8ab8f0'); dot(g, h[0] + 10, h[1] - 11, 3.2, '#8ab8f0'); g.restore(); }
};
PROP.hookhand = function (g, S, h) {      // 후크 선장: 쇠 갈고리
  part(g, function (g) { T.RR(g, h[0] - 2, h[1] - 1, 4, 4, 1); }, '#2a2a32', { sd: 0.4, hl: 0.3 });
  g.save(); g.lineCap = 'round'; curve(g, h[0], h[1] - 1, h[0] + 1, h[1] - 9, h[0] + 6, h[1] - 7, C('#c8ccd6'), 1.6); g.restore();
};
PROP.bshield = function (g) {      // 헥토르: 둥근 청동 방패
  part(g, el(22, 47, 7.4, 8), '#b8864a', { sd: 1.2, hl: 0.8 });
  part(g, el(22, 47, 4.4, 4.8), '#8a5e2e', { sd: 0.6, hl: 0.4 });
  dot(g, 22, 47, 1.4, C('#e2c058'));
};
PROP.kshield = function (g) {      // 랜슬롯: 흰 방패와 붉은 띠
  part(g, function (g) { g.moveTo(15, 40); g.lineTo(29, 40); g.lineTo(28.4, 50); g.quadraticCurveTo(22, 57, 22, 57); g.quadraticCurveTo(16, 51, 15, 40); g.closePath(); }, '#f0ece2', { sd: 1.2, hl: 0.5 });
  part(g, poly([15.4, 44, 28.8, 44, 28.6, 47, 15.8, 47]), '#c8302e', { sd: 0.3, hl: 0.3, ln: 0.3 });
};
PROP.nunchaku = function (g, S, h) {      // 이소룡: 쌍절곤
  g.save(); g.translate(h[0], h[1]); g.rotate((S._ang || 0) + (S.pose === 'atk' ? 1.4 : 0.2));
  part(g, function (g) { T.RR(g, -1, -9, 2, 9, 0.8); }, '#3a2a1a', { sd: 0.4, hl: 0.4 });
  line(g, [0, -9, 3, -12], C('#aab2c2'), 0.5);
  part(g, function (g) { T.RR(g, 2.4, -21, 2, 9, 0.8); }, '#3a2a1a', { sd: 0.4, hl: 0.4 });
  g.restore();
};
PROP.gloves = function (g, S, h) {      // 알리: 붉은 권투 장갑
  part(g, el(h[0], h[1] - 1, 3.6, 3.2), '#c8302e', { sd: 0.8, hl: 0.9 });
  part(g, function (g) { T.RR(g, h[0] - 2.6, h[1] + 1.4, 5.2, 2.2, 0.6); }, '#f0ece2', { sd: 0.3 });
};
PROP.lotus = function (g, S, h) {      // 심청: 연꽃
  for (var i = -2; i <= 2; i++) part(g, function (g) { var x = h[0] + i * 2; g.moveTo(x - 1.6, h[1]); g.quadraticCurveTo(x, h[1] - 6 + Math.abs(i), x + 1.6, h[1]); g.closePath(); }, i % 2 ? '#f0a0b8' : '#f8c8d4', { sd: 0.4, hl: 0.5, ln: 0.3 });
  part(g, el(h[0], h[1] + 0.8, 5, 1.4), '#5a9a4a', { sd: 0.3, hl: 0.3, ln: 0.3 });
};
PROP.talisman = function (g, S, h) {      // 전우치: 노란 부적
  [[-2, 0, -0.2], [2, -2, 0.25]].forEach(function (p) { g.save(); g.translate(h[0] + p[0], h[1] + p[1]); g.rotate(p[2]); part(g, function (g) { T.RR(g, -2, -7, 4, 8, 0.4); }, '#f0d070', { sd: 0.4, hl: 0.3, ln: 0.3 }); line(g, [0, -6, 0, 0], C('#c8302e'), 0.5); line(g, [-1, -4, 1, -4], C('#c8302e'), 0.5); g.restore(); });
};
PROP.vial = function (g, S, h) {      // 퀴리: 은은하게 빛나는 유리병
  g.save(); g.fillStyle = 'rgba(140,255,170,.3)'; g.beginPath(); E(g, h[0], h[1] - 3, 5, 5); g.fill(); g.restore();
  part(g, function (g) { g.moveTo(h[0] - 1, h[1] - 7); g.lineTo(h[0] + 1, h[1] - 7); g.lineTo(h[0] + 1, h[1] - 4); g.lineTo(h[0] + 3, h[1]); g.lineTo(h[0] - 3, h[1]); g.lineTo(h[0] - 1, h[1] - 4); g.closePath(); }, '#d8f0e0', { sd: 0.3, hl: 0.8, ln: 0.4 });
  part(g, poly([h[0] - 2.4, h[1] - 1, h[0] + 2.4, h[1] - 1, h[0] + 3, h[1], h[0] - 3, h[1]]), '#8affaa', { sd: 0, hl: 0.5, ln: 0 });
};
PROP.wstaff = function (g, S, h) {      // 간달프: 긴 나무 지팡이와 흰 빛
  line(g, [h[0], h[1] + 10, h[0] + 1, h[1] - 24], C('#7a5434'), 1.8);
  curve(g, h[0] + 1, h[1] - 24, h[0] + 4, h[1] - 27, h[0] + 2, h[1] - 29, C('#7a5434'), 1.4);
  g.save(); g.fillStyle = 'rgba(255,255,240,.4)'; g.beginPath(); E(g, h[0] + 2.4, h[1] - 26, 3.6, 3.6); g.fill(); g.restore();
  dot(g, h[0] + 2.4, h[1] - 26, 1.1, '#fffff0');
};
PROP.potion = function (g, S, h) {      // 지킬 박사: 끓는 초록 약병
  part(g, el(h[0], h[1] - 1.6, 3.2, 3), '#7ad04a', { sd: 0.6, hl: 0.9 });
  part(g, function (g) { T.RR(g, h[0] - 1, h[1] - 8, 2, 4, 0.4); }, '#d8f0e0', { sd: 0.3, hl: 0.5 });
  g.save(); g.globalAlpha = 0.5; dot(g, h[0] + 1, h[1] - 10, 1, '#b8f08a'); dot(g, h[0] - 1, h[1] - 12.4, 0.8, '#b8f08a'); g.restore();
};
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#516082', mint = '#58e6cd', blue = '#62bfff', white = '#fff8ea', rose = '#ff8eb6', leaf = '#95db67', ember = '#ff873c', purple = '#9e67e1';
var dwood = '#56381f', bronze = '#c08a3a', dgold = '#a8782a', red = '#d8442c';
var line = T.line, curve = T.curve, dot = T.dot;
var OPT = {sd:1, hl:0.6, ln:0.65};
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, OPT); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x,y,a,b,r), c, {sd:0.9, hl:0.55, ln:0.65}); }

function multi(g, ps, c) { T.part(g, function (g) { ps.forEach(function (p) { T.poly(g, p); }); }, c, OPT); }
function dots(g, ps, r, c) { g.beginPath(); ps.forEach(function (p) { g.moveTo(p[0]+r, p[1]); T.E(g, p[0], p[1], r, r); }); g.fillStyle = c; g.fill(); }
function lines(g, segs, c, w) { g.beginPath(); segs.forEach(function (s) { g.moveTo(s[0], s[1]); for (var i=2; i<s.length; i+=2) g.lineTo(s[i], s[i+1]); }); g.lineWidth = w || .8; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.stroke(); }
function rim(g, segs, c, w) { lines(g, segs, ink, w+1.3); lines(g, segs, c, w); }
function ring(g, x, y, a, b, c, w) { g.save(); g.lineWidth = w; g.strokeStyle = c; g.beginPath(); T.E(g, x, y, a, b); g.stroke(); g.restore(); }
function stone(g, x, y, r, c) {
  face(g,[x,y-r*1.25,x+r,y,x,y+r*1.25,x-r,y],c);
  dot(g,x-r*.18,y-r*.42,r*.22,white);
}
function flower(g,x,y,r,c) {
  T.part(g, function (g) {
    for (var i=0; i<5; i++) { var a=i*1.2566-1.57, px=x+Math.cos(a)*r*.63, py=y+Math.sin(a)*r*.63; g.moveTo(px+Math.cos(a)*r*.6, py+Math.sin(a)*r*.6); T.E(g,px,py,r*.6,r*.38,a); }
  }, c, {sd:.5, hl:.4, ln:.55});
  dot(g,x,y,r*.38,gold);
}
function star(g,x,y,r,c) {
  face(g,[x,y-r,x+r*.27,y-r*.25,x+r*.88,y,x+r*.27,y+r*.25,x,y+r,x-r*.27,y+r*.25,x-r*.88,y,x-r*.27,y-r*.25],c);
}
function feather(g,x,y,a,r,c) {
  g.save(); g.translate(x,y); g.rotate(a); g.scale(r,r);
  face(g,[0,0,-2,-5,-1,-8,0,-7,1,-10,4,-13,4,-8,2,-6,4,-7,3,-3],c);
  line(g,[0,0,2,-8],white,.52); g.restore();
}
function rod(g,x,y,c) {
  line(g,[0,9,0,0,x,y],ink,3);
  line(g,[0,9,0,0,x,y],c,1.7);
  line(g,[-1,5,1,5],gold,1.4);
}
function ribbon(g,c,hi,dy) {
  g.save(); g.translate(0,dy);
  face(g,[25,29,14,28,4,34,11,33,5,38,18,34,26,35],c);
  curve(g,8,33,14,29,24,31,hi,.7);
  g.restore();
}
function leafs(g, ps, c) { T.part(g, function (g) { ps.forEach(function (p) { g.moveTo(p[0]+Math.cos(p[4])*p[2], p[1]+Math.sin(p[4])*p[2]); T.E(g, p[0], p[1], p[2], p[3], p[4]); }); }, c, {sd:.5, hl:.4, ln:.55}); }      // 잎 여럿: [x, y, 길이, 너비, 기울기]
function flame(g,x,y,k,c,c2) {
  face(g,[x-3*k,y,x-3.6*k,y-5*k,x-1.2*k,y-3.4*k,x,y-9*k,x+2*k,y-4*k,x+3.6*k,y-5.6*k,x+3*k,y,x,y+2*k],c);
  if (c2) dot(g,x,y-1.4*k,1.5*k,c2);
}
function envelope(g,x,y,a,k) {      // 편지 한 통
  g.save(); g.translate(x,y); g.rotate(a); g.scale(k,k);
  face(g,[-5,-3.4,5,-3.4,5,3.4,-5,3.4],white); line(g,[-5,-3.4,0,.6,5,-3.4],'#c9b9a0',.6); dot(g,0,.8,1.1,red);
  g.restore();
}
function hero(id,c,trim,hat,back,hand,front) {
  var key = 'dawn'+id;
  A.HAT[key]=function(g,S) {
    hat(g,S);

    if (id==='narae'||id==='onyu'||id==='muyeong') {
      face(g,[25,29,37,31,46,29,43,36,34,39,27,36],ink);
      line(g,[29,32,35,35,43,32],trim,.8);
      stone(g,35,35,1.35,c);
    }
    if (id==='haesol'||id==='baram'||id==='nol') {
      oval(g,20,30,2.4,3.4,gold); oval(g,20,30,1.2,2.1,ink);
      if (id!=='haesol') {
        line(g,[33,14,33,19],gold,1);
        curve(g,30,17,33,21,36,17,gold,.9);
        dot(g,33,14,1,cream);
      }
    }
  }; A.BACK[key]=back;
  A.FRONT[key]=function(g,S) {
    line(g,[23,38,32,43,40,38],ink,2.5);
    line(g,[23,38,32,43,40,38],trim,1.25);
    stone(g,32,42.5,2.2,c);
    if (S.wa) line(g,[28,44,32,47,36,44],gold,1);
    if (front) front(g,S);
  };
  A.REPL[key]=1;
  A.PROP[key]=function(g,S,h) {
    g.save(); g.translate(h[0],h[1]); g.rotate(S.pose==='atk' ? .32 : S.pose==='hit' ? -.18 : .05);
    if (S.ride) {
      line(g,[0,0,5,-30],ink,2.8); line(g,[0,0,5,-30],gold,1.4);
      g.translate(4,-16);
    }
    hand(g,S); g.restore();
  };
}

hero('seongdol',mint,gold,function(g,S){
  face(g,[17,17,22,18,21,30,17,27],steel);
  if (S.wa) { face(g,[27,7,27,1.4,35,1.4,35,7],'#d6cfba'); lines(g,[[29,1.4,29,3],[31,1.4,31,3],[33,1.4,33,3]],ink,.7); face(g,[30,3.6,32,3.6,32,6.4,30,6.4],ink); line(g,[43,8,43,.8],dwood,.9); face(g,[43.2,.8,50,2.4,43.2,4.4],red); }
  face(g,[17,19,17,8,22,8,22,11,27,11,27,6,35,6,35,11,40,11,40,8,45,8,45,19,34,17],'#c9c2ae');
  lines(g,[[17.6,13,22,13],[24,13.6,31,13.6],[33,13,40,13],[41,13.6,45,13.6],[27,9,35,9],[31,6.4,31,9],[20,13,20,17],[29,13.6,29,16.6],[37,13,37,16.6]],'#8a8472',.6);
  face(g,[17,19,34,17,45,19,45,21.6,34,19.6,17,21.6],gold);
  stone(g,31,18.4,2.2,mint);
},function(g){
  face(g,[23,21,11,25,8,46,22,47],'#754227');
  ring(g,9.6,22,3.6,3.6,ink,3.2); ring(g,9.6,22,3.6,3.6,gold,1.7);
  rim(g,[[12,25,20,45],[18,40.6,14.6,42.2],[19.4,44,16,45.6]],gold,1.7);
},function(g,S){
  face(g,[-9,9,-9,-9,-6,-14.6,0,-17,6,-14.6,9,-9,9,9],'#a86c38');
  lines(g,[[-4.6,-15,-4.6,9],[0,-17,0,9],[4.6,-15,4.6,9]],dwood,.6);
  lines(g,[[-9,-8,9,-8],[-9,3,9,3]],ink,2.6); lines(g,[[-9,-8,9,-8],[-9,3,9,3]],steel,1.5);
  dots(g,[[-6.8,-8],[-2.3,-8],[2.3,-8],[6.8,-8],[-6.8,3],[6.8,3]],.6,cream);
  ring(g,3.4,-2.6,1.7,1.7,gold,1);
  face(g,[-2.6,9,-2.6,5.6,0,4,2.6,5.6,2.6,9],ink);
  if (S.wa) {
    line(g,[0,-16,0,3.4],cream,1.3);
    face(g,[-3.4,-16.6,-4,-21.6,-1.6,-19.8,1.6,-19.8,4,-21.6,3.4,-16.6,0,-15.4],'#f0a040'); dots(g,[[-1.5,-18],[1.5,-18]],.6,ink);
  }
});

hero('dalma',blue,white,function(g,S){
  face(g,[16,17,20,11,30,15,44,11,44,16,32,20],steel);
  T.part(g,function(g){ g.moveTo(19,0); g.quadraticCurveTo(31,23,45,0); g.quadraticCurveTo(31,12.6,19,0); },cream,{sd:.7,hl:.5,ln:.65});
  star(g,32,6,2.6,white); stone(g,31.6,15.6,1.8,blue);
  feather(g,20,16,-1.37,1.05,blue);
},function(g,S){
  if (S.wa) { oval(g,31,13,18.6,18.6,'#fff3c4'); dots(g,[[20,4],[43,8],[16,16],[46,22]],1.8,'#ecd89a'); dots(g,[[25,-1],[39,1]],1.1,'#ecd89a'); }
  ribbon(g,blue,white,-9); ribbon(g,steel,blue,0);
},function(g,S){
  rod(g,4,-19,steel);
  T.part(g,function(g){ g.moveTo(1,-30); g.quadraticCurveTo(15,-27,11,-14); g.quadraticCurveTo(9,-22,1,-23.6); g.closePath(); },white,{sd:.6,hl:.5,ln:.65});
  line(g,[3,-17.6,-2.6,-16.6,-2.6,-13.6],gold,.9);
  oval(g,-2.6,-10.4,2.9,3.4,gold); dot(g,-2.6,-10.4,1.4,cream); line(g,[-4.6,-7,-0.6,-7],dgold,1.1);
  if (S.wa) lines(g,[[-7.4,-10.4,-9.8,-10.4],[-6,-14,-7.8,-15.8],[-6,-6.8,-7.8,-5],[2.2,-10.4,4.4,-10.4]],cream,.9);
});

hero('narae',rose,white,function(g,S){
  oval(g,19,11,5,4.4,S._hc);
  face(g,[18,17,20,9,31,6,42,8.6,45.4,15.4,31,12.6],'#813866');
  face(g,[17.4,17.4,31,12.6,45.6,15.4,48.6,18.6,31,15.6,17.6,20.2],'#5a2548');
  curve(g,18.6,18.4,31,13.6,46.6,16.6,gold,.8);
  face(g,[34,9.4,40.2,8.8,40.8,12.6,34.6,13.2],white); dot(g,37.4,11.2,.9,red);
  feather(g,21,16,-1.25,1.5,white); feather(g,22,17,-.72,1.15,rose);
  flower(g,22,17,2.6,rose);
  if (S.wa) { envelope(g,53,7,.35,.9); envelope(g,8,3,-.3,.75); }
},function(g,S){
  if (S.wa) for(var i=0;i<4;i++) feather(g,21,30+i*4,-1.05-i*.3,2-i*.22,i%2?white:rose);
  face(g,[6,36,20,34,21,47,7,49],'#a85a3a'); face(g,[6,36,20,34,20.4,39.6,6.4,41.6],'#8a4428');
  multi(g,[[8,36,13,31.4,15,35],[13,35.4,18,31,19.6,34.2]],white);
  dot(g,13.4,40.6,1.1,gold); line(g,[20,34,26,38],'#8a4428',1.2);
},function(g,S){
  feather(g,1,-4,.5,1.6,S.wa ? '#813866' : rose);
  if (S.wa) { feather(g,-1,-4,-.1,1.4,'#5a2548'); feather(g,3,-3,1.05,1.4,'#5a2548'); }
  envelope(g,0,-3,-.12,1.15);
  if (S.wa) lines(g,[[-7,-9,-9.6,-11.6],[7.6,-9,10,-11.6]],gold,.9);
});

hero('haesol',mint,cream,function(g,S){
  if (S.wa) multi(g,[[27,5,9,0,9,9.6],[35,5,53,0,53,9.6]],'#fff3c4');
  face(g,[27,7.6,27.6,2.6,34.4,2.6,35,7.6],cream); lines(g,[[29.4,2.6,29.2,7.6],[32.6,2.6,32.8,7.6]],gold,.8);
  face(g,[25.6,3.2,31,.4,36.4,3.2],red); line(g,[26,7.8,36,7.8],gold,1.3);
  face(g,[17.6,18.6,18.6,11,31,7.6,43.4,11,45,17.6,31,14.6],'#13576b');
  face(g,[17.2,18.6,31,14.6,45,17.6,52.6,19.4,52,21.6,31,17.6,17.4,21.4],'#0d3f50');
  curve(g,19.6,15.6,26,9.6,42.6,14.6,mint,1.3);
  line(g,[19,18,14,25,16,30],mint,2);
},function(g,S){
  face(g,[23,20,7,26,13,28,4,34,13,34,6,42,22,38],mint);
  curve(g,10,32,16,27,18,31,white,1.4);
  ring(g,15,45,2.8,3.2,ink,2.4); ring(g,15,45,2.8,3.2,'#d8c08a',1.2);
  if (S.wa) { T.part(g,function(g){ g.moveTo(40,48); g.quadraticCurveTo(62,44,58,22); g.quadraticCurveTo(52,16,47,23); g.quadraticCurveTo(53,24,52,31); g.quadraticCurveTo(50,40,40,42); g.closePath(); },mint,OPT); curve(g,48,22.6,53.6,19,57,24,white,1.3); dots(g,[[45,19],[60,18],[55,13]],1,white); }
},function(g,S){
  rod(g,4,-18,'#379597');
  face(g,[4,-14,-2,-18,-2,-25,1,-20.6,3,-20.6,5,-30,7,-20.6,9,-20.6,12,-25,11,-17],mint);
  stone(g,4.6,-17.6,2,gold);
  line(g,[-1.4,-17,-4.6,-15.6,-4.6,-13],gold,.9);
  oval(g,-4.6,-10,2.7,3.2,gold); dot(g,-4.6,-10,1.3,cream);
  if (S.wa) lines(g,[[-9,-10,-11.4,-10],[-7.8,-13.6,-9.6,-15.2],[-7.8,-6.6,-9.6,-5]],cream,.9);
});

hero('baram',leaf,cream,function(g,S){
  face(g,[18,14,9,9,1.6,13,6.4,15,.6,21,8,20,4.6,26.6,13,21.6,18.4,20.6],S._hc);
  face(g,[17,18.6,31,13,45.6,16,45.4,19.8,31,16.8,17.4,22.2],'#328467');
  curve(g,18,20.6,31,15,45,18,leaf,.9);
  face(g,[17.4,19,12,20.6,8,26,11.6,24.6,14,22.6,17.6,21.8],'#29544a');
  leafs(g,[[20.6,13.6,4.6,1.9,-1.15],[23.6,13.2,4.2,1.8,-.55]],leaf);
  stone(g,21.6,18.4,2.1,gold);
  line(g,[38.6,32,47,29.6,52,24.6],'#4f9f48',1);
  if (S.wa) { leafs(g,[[52,9,3.2,1.5,.6],[9,3,3,1.4,-.5],[56,30,3,1.4,1.2]],leaf); flower(g,27,13.4,2.4,white); flower(g,40,13.6,2.2,white); curve(g,48,13,55,15,57,22,'rgba(255,255,255,.85)',.9); }
},function(g,S){
  face(g,[23,22,10,24,4,30,8.6,31,3,37,8.6,38,4,44,10,44.6,8,49.6,22,47],'#b8a860');
  lines(g,[[14,27,9,33],[17,30,11,39],[19,36,13,45],[20,26,16,31]],'#8a7a3c',.7);
},function(g,S){
  rim(g,[[0,9,0,0,5,-20]],'#8a9a4a',1.7); lines(g,[[-.9,3.6,.9,3.6],[1.2,-6.4,3,-6],[3.2,-14,5,-13.6]],'#56621f',.8);
  face(g,[4.4,-19,1.6,-26,7.6,-36,10.4,-26.4,7,-19],leaf); line(g,[5.6,-20,7.6,-33.6],white,.8);
  line(g,[3.4,-19.6,7.6,-18.8],cream,1.4);
  face(g,[3.6,-18.6,-2.6,-19.6,-5.6,-14.6,.6,-15.6],'#34936e');
  if (S.wa) { curve(g,0,2,5,-2,1.6,-7,'#34936e',1); curve(g,1.6,-7,-1.4,-11,4,-15,'#34936e',1); flower(g,-1.6,-9.6,2.3,white); flower(g,5,-3,2,rose); curve(g,11,-34,17,-28,13,-20,'rgba(255,255,255,.85)',.9); }
});

hero('nol',ember,gold,function(g,S){
  multi(g,[[18,16,10,8,21,10],[21,11,18,1.6,27,7.6],[27,8,29,-.4,34,7.6]],S._hc);
  multi(g,[[12.4,10.4,10,8,14.4,9],[19.6,5,18,1.6,21.6,4],[28.6,3.4,29,-.4,30.6,3.4]],gold);
  face(g,[17.4,19,9,19,2.6,24.6,7.6,24,11.6,22,17.6,21.6],'#8a2a1e');
  face(g,[17.6,20.6,11,25,7,33,11.6,30,14,26,18,22.8],'#b53e26');
  face(g,[17,18.6,31,13.6,45.6,16.6,45.4,20,31,17,17.4,22.2],'#b53e26');
  curve(g,18,20.4,31,15.4,45,18.4,gold,.8);
  oval(g,21,18,2.6,2.6,gold); dot(g,21,18,1.3,'#e64227');
},function(g,S){
  if (S.wa) { oval(g,31,21.4,21,21,'#ffb347'); oval(g,31,21.4,17.4,17.4,'#ffd76a'); lines(g,[[12,5,9.6,2.6],[50,5,52.4,2.6],[8,21,4.6,21],[54,21,57.4,21]],'#ffb347',1.4); }
  line(g,[13,52,9.6,5],dwood,1.5);
  face(g,[9.6,6.6,.6,23,11.4,23],'#c8382a'); line(g,[8.6,10,3.6,21.4],gold,.7);
  face(g,[12,26,19,24,23,44,17,46.6],'#7d402c');
  lines(g,[[14,25.4,11.6,19.6],[16.6,24.6,15,18.4]],cream,.8); flame(g,11.4,19.6,.42,ember); flame(g,14.8,18.4,.42,gold);
},function(g,S){
  var big = S.wa || S.pose==='atk';
  g.save(); g.lineCap='round'; [3.8,2.1].forEach(function(w,i){ g.lineWidth=w; g.strokeStyle=i?ember:ink; g.beginPath(); g.moveTo(-5,-17.6); g.quadraticCurveTo(-1,-17,1,-12); g.quadraticCurveTo(7.6,-1,1,10); g.quadraticCurveTo(-1,14.4,-5,15); g.stroke(); }); g.restore();
  lines(g,[[-5,-17.6,-3.4,-16.8],[-5,15,-3.4,14.2]],gold,1.5);
  line(g,[-5,-17.6,-5,15],cream,.6);
  line(g,[-7,-1,11,-1],gold,1.2); multi(g,[[-7,-1,-5.6,-2.8,-3,-2.8,-4,-1],[-7,-1,-5.6,.8,-3,.8,-4,-1]],'#c8382a');
  g.save(); g.translate(12.6,-1); g.rotate(1.5708); flame(g,0,0,big?1.15:.8,ember,gold); g.restore();
  if (S.wa) dots(g,[[20,-7],[24,2],[18,5.6]],.9,gold);
});

hero('bitna',mint,gold,function(g,S){
  oval(g,30.6,7.4,5.6,4.4,S._hc);
  face(g,[26,9,27.2,3,30.6,1,34,3,35.2,9],gold); line(g,[25.4,9,35.8,9],dgold,1.5); dot(g,30.6,10.6,1.1,dgold);
  curve(g,18,20,31,14.4,45,18,gold,1.2); stone(g,33,16.6,1.9,mint);
  line(g,[19.6,30,19.6,33],gold,.8); face(g,[17.6,36.6,18.4,33.4,20.8,33.4,21.6,36.6],gold); dot(g,19.6,37.2,.8,dgold);
  if (S.wa) { curve(g,50,8,56,16,50,24,gold,1.2); curve(g,54,4,62,16,54,28,cream,1); curve(g,12,6,7,14,11,22,gold,1.2); }
},function(g,S){
  ring(g,12.6,10.4,2.6,2.6,ink,3); ring(g,12.6,10.4,2.6,2.6,gold,1.6);
  face(g,[6,17,8.6,12.6,16.6,12.6,19.6,17,21.6,40,23.6,44.6,2,44.6,3.6,40],bronze);
  lines(g,[[5.6,20,20,20],[3.6,39.6,21.6,39.6]],dgold,1.1);
  oval(g,12.6,30,2.6,2.6,gold); dots(g,[[8,24.6],[12.6,24.6],[17,24.6]],.8,cream);
  if (S.wa) { curve(g,1,24,-3,32,1,40,cream,1.1); lines(g,[[3,9,.6,6.6],[22,8,24.4,5.6]],cream,.9); }
},function(g,S){
  var hit = S.wa || S.pose==='atk';
  face(g,[-4.4,3.6,-4,1,4,1,4.4,3.6],mint);
  oval(g,.4,-3,5.6,5,gold);
  lines(g,[[-2.6,-6.6,-2.6,-2.2],[.2,-7.4,.2,-2.6],[3,-6.6,3,-2.2]],dgold,.8); curve(g,-4,-.4,.4,1.4,4.6,-.6,dgold,.8);
  if (hit) { curve(g,8,-9,12,-3,8,3,cream,1.1); curve(g,11,-12,17,-3,11,6,gold,1); }
});

hero('onyu',rose,leaf,function(g,S){
  leafs(g,[[19.6,17,3.8,1.7,-1.2],[23.6,13,3.8,1.7,-.7],[29,10.6,3.8,1.7,-.25],[35,10.6,3.8,1.7,.2],[40.6,12.6,3.8,1.7,.6]],leaf);
  curve(g,18,20,30,11.6,44,16,'#3a9f65',1.3);
  flower(g,21.6,16,4.6,white);
  if (S.wa) { flower(g,30.6,10.4,3.4,rose); flower(g,39.6,12,3,cream); dots(g,[[51,8],[55,20],[8,6],[5,22],[49,30]],.9,rose); dots(g,[[53,14],[10,14]],.8,white); }
  else flower(g,29.6,11,2.4,rose);
},function(g,S){
  leafs(g,[[9,25,5,2,-1.2],[14,23.6,5,2,-1.75],[18.6,25.6,4.6,1.9,-2.2]],'#4ca666');
  face(g,[5.6,28,20.4,27,21.4,46,7,47.6],'#b89a5a');
  lines(g,[[6,33,20.8,32],[6.4,38,21,37],[6.8,43,21.2,42],[10,28,10.8,47],[15,27.6,16,46.6]],'#8a6e34',.6);
  line(g,[20.4,28,26,38],'#8a6e34',1.2);
  flower(g,12,24.6,S.wa?3.4:2.6,rose);
  if (S.wa) { flower(g,17.4,22.6,2.8,white); flower(g,6.6,24,2.4,cream); }
},function(g,S){
  curve(g,0,5,-1,-12,6,-18.6,ink,2.6); curve(g,0,5,-1,-12,6,-18.6,'#399e6b',1.4);
  leafs(g,[[-3.4,-4,3.8,1.6,.5],[3.6,-8,3.6,1.5,-.6]],leaf);
  face(g,[4,-19.6,10,-18.4,12.6,-10.4,9.6,-12.4,7.6,-9.4,5.6,-12.6,2.6,-11.4],S.wa ? cream : rose);
  dot(g,7.6,-9.6,1.2,gold);
  if (S.wa) lines(g,[[7.6,-6.6,7.6,-4],[12.6,-8.6,14.6,-6.8],[2.6,-8.6,.8,-6.8]],cream,.9);
});

hero('byeol',blue,gold,function(g,S){
  oval(g,31,15.4,19.6,3.3,'#27386f');
  face(g,[20.6,15,21.6,8.6,19,6,13,6.6,8.6,10.6,11.6,3.6,18,1,25,1.2,31,3.4,36,7.6,41.6,15,31,13],'#344887');
  curve(g,21.4,13,31,11,40.6,13,gold,1.3);
  dots(g,[[27,5.6],[33.6,8.6],[21.6,3.6]],.8,gold);
  line(g,[8.6,10.6,8.4,13],gold,.7); star(g,8.4,15.4,2.8,gold);
  star(g,31,9,2.2,white);
},function(g,S){
  if (S.wa) { lines(g,[[5,34,7,8,22,-1],[40,-1,55,8,58,34]],'#bfe6ff',.8); star(g,5,34,3,white); star(g,7,8,3.6,gold); star(g,55,8,3.6,gold); star(g,58,34,3,white); }
  rim(g,[[8,25,20,46]],cream,3.4); lines(g,[[10.6,24,6,26.4],[22.4,45,18,47.4]],gold,1.6);
  dots(g,[[12,31],[15,36.6],[17.6,41]],.6,'#344887');
  star(g,6,40,2,blue);
},function(g,S){
  g.rotate(.42);
  face(g,[-2.2,4,2.2,4,2.9,-8.6,-1.5,-8.6],gold); face(g,[-1,-8.6,2.4,-8.6,3,-18.6,-.2,-18.6],'#d8a548');
  lines(g,[[-2,-.4,2.4,-.4],[-1.4,-8.6,2.9,-8.6]],dgold,1.2);
  face(g,[-1,-18.6,3.8,-18.6,4.2,-21,-1.2,-21],'#344887'); line(g,[-.6,-21.2,3.6,-21.2],blue,1);
  if (S.wa) { star(g,1.6,-27,4,gold); star(g,8,-23,2.6,white); lines(g,[[-4,-25,-6,-27],[6,-31,7.6,-33]],cream,.8); }
  else star(g,6.6,-25,2,white);
});

hero('muyeong',purple,rose,function(g,S){
  multi(g,[[17,9,6,.6,10,10,15,14],[44,8,56,.6,51.6,10,46.6,13]],ink);
  face(g,[14,25,13.4,10,20,4.6,31,3,42,4.6,48,10,46,19,40,13.6,31,12,24,14.6,21,22,20,31],ink);
  line(g,[16,12,23,16,32,11,40,15,45,11],purple,1);
  lines(g,[[8,3.6,13,10.6],[54,3.6,49,10.6]],purple,.8);
  stone(g,32,8,2.4,'#ec4394');
  dots(g,[[32.8,26.8],[40.2,26.6]],1.2,'#ff60d1');
},function(g,S){
  if (S.wa) { oval(g,31,20.6,21.4,21.4,'#ff7ac8'); oval(g,31,20.6,19,19,'#1a1226'); lines(g,[[11,5,8.6,2.6],[51,5,53.4,2.6],[7.6,20,4.6,20],[54.4,20,57.4,20]],'#ff7ac8',1.3); }
  face(g,[23,42,6,39,12,33,4,24,14,27,8,12,26,26],'#673589');
  oval(g,12,29,3,1.4,'#ef51cb',.4); dot(g,13,29,.7,ink);
  line(g,[10,36,9.4,40],cream,.7); face(g,[6.6,45.4,7.6,40.6,11.2,40.6,12.2,45.4],gold); dot(g,9.4,46.2,.9,dgold);
},function(g,S){
  curve(g,0,6,-7,2,-4,-6,'#ff60d1',.8); curve(g,-4,-6,-1,-13,-6,-17,'#ff60d1',.8);
  rim(g,[[0,7,3.6,-30]],'#b89ae8',1.2); line(g,[.4,4,3.2,-26],'#3a2460',.5);
  ring(g,0,7.6,1.4,1.7,'#ff60d1',.8);
  if (S.wa) { dot(g,4.6,-33,3.6,gold); dot(g,3.4,-34,3.3,'#1a1226'); lines(g,[[9,-33,11,-33],[7.6,-29.6,9,-28.2],[7.6,-36.4,9,-37.8]],gold,.9); }
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', white = '#fff8ea', red = '#d8342c', straw = '#e8c56a', strawD = '#b98f3c';
var green = '#4f9a58', orange = '#f08a24', blue = '#3f7fd0', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', skin = '#f2d6b0', silver = '#c9d2e4', grey = '#9a9aa4';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }

function al(g, a, f) { g.save(); g.globalAlpha = a; f(g); g.restore(); }
function spark(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.9); line(g, [x, y - r, x, y + r], c, 0.9); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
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

hero('nupi', function (g, S) {
  face(g, [18, 14, 44, 14, 43, 6, 19, 6], white); face(g, [18, 14, 46, 14, 50, 17, 18, 17], '#2f4fa8'); line(g, [19, 12.4, 43.6, 12.4], gold, 1.1);
  face(g, [30, 30, 45, 30, 44.6, 36, 42, 37.6, 40.6, 40, 38, 38, 35.6, 39.6, 33.6, 37, 31, 36], '#c8c8cc'); line(g, [33, 31, 37, 30, 41.6, 31], '#9a9aa4', 1.1);
  line(g, [26, 26, 30, 30], ink, 0.7); line(g, [41, 19.6, 43.6, 23], '#a8503c', 0.9);
  if (S.wa) { line(g, [47, 8, 51, 5], cream, 1); line(g, [48, 11, 53, 10], cream, 1); line(g, [27, 21, 33, 22.6], ink, 1.3); line(g, [36.6, 22.6, 42.6, 21], ink, 1.3); }
}, function (g, S) {
  if (S.wa) face(g, [23, 21, 9, 20, 11, 29, 7, 32, 10, 39, 7, 47, 22, 47], white); else face(g, [23, 21, 9, 25, 7, 47, 22, 47], white);
  line(g, [10, 28, 9, 46], '#2f4fa8', 1.2);
  face(g, [23, 30, 13, 28, 9, 32, 14, 34.6, 23, 34], gold); line(g, [10.6, 33, 10, 36], gold, 0.9); line(g, [13, 34, 12.6, 37], gold, 0.9); line(g, [15.6, 34.6, 15.4, 37.6], gold, 0.9);
}, function (g, S) {
  if (S.wa) {
    oval(g, 0, -9, 6.8, 6.8, '#3a3a48'); curve(g, -3.6, -12, -1.6, -14.4, 1.6, -14, silver, 1); dot(g, 3.6, -6, 0.7, '#22222c');
    line(g, [-9, -15, -12, -19], cream, 1); line(g, [9, -15, 12, -19], cream, 1); line(g, [0, -18, 0, -23], cream, 1);
    return;
  }
  dot(g, 0, -8, 6, '#c88a4a'); dot(g, 0, -8, 2.2, '#3b4558'); curve(g, -5, -10, 0, -15, 5, -10, pink, 2);
  dot(g, -2, -12.6, 0.5, white); dot(g, 2, -12.4, 0.5, yellow); dot(g, 0, -13.4, 0.5, sky);
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2f4fa8'); face(g, [28, 38, 36, 38, 34, 47, 30, 47], white); line(g, [32, 40, 32, 46], '#d8342c', 1.2);
  dot(g, 25, 41, 0.8, gold); dot(g, 25, 44.4, 0.8, gold); dot(g, 39, 41, 0.8, gold); dot(g, 39, 44.4, 0.8, gold);
});

hero('soro', function (g, S) {
  face(g, [17, 15, 15, 9, 21, 9.6, 22, 5, 27, 7.6, 31, 3.6, 35, 7.6, 40, 5, 41, 9.6, 47, 9, 45, 15, 31, 12], S.wa ? black : green);
  if (S.wa) { line(g, [17, 15, 31, 12, 45, 15], ink, 1); face(g, [16, 14, 10, 18, 9, 24, 13, 22, 18, 17], black); face(g, [15, 16, 12, 24, 15.6, 25], black); }
  dot(g, 19.6, 29, 1, gold); dot(g, 19.2, 31.4, 1, gold); dot(g, 19.8, 33.8, 1, gold);
  line(g, [22, 33.4, 52, 31.4], ink, 2.2); line(g, [22, 33.4, 52, 31.4], white, 1.1);
  line(g, [26, 31.6, 26, 35.2], gold, 1.6); line(g, [22, 33.4, 25, 33.2], '#3d2a44', 1.6);
  line(g, [35, 19, 38, 26], ink, 0.8);
}, function (g, S) {
  if (S.wa) {
    al(g, 0.6, function (g) { face(g, [22, 46, 8, 47, 7, 36, 11, 39, 9, 26, 15, 33, 16, 22, 22, 32], '#5a3a8a'); face(g, [42, 46, 55, 47, 56, 37, 52, 40, 53, 29, 48, 35, 42, 36], '#5a3a8a'); });
    line(g, [15, 40, 12, 26], ink, 2.4); line(g, [15, 40, 12, 26], '#3d2a44', 1.2); line(g, [19, 40, 17, 25], ink, 2.4); line(g, [19, 40, 17, 25], '#8e1d22', 1.2);
    return;
  }
  line(g, [15, 40, 9, 16], ink, 2.6); line(g, [15, 40, 9, 16], white, 1.2); line(g, [10, 20, 14, 19], gold, 1.6);
  line(g, [19, 40, 15, 14], ink, 2.6); line(g, [19, 40, 15, 14], red, 1.2); line(g, [16, 18, 20, 17], gold, 1.6);
}, function (g, S) {
  if (S.wa) { g.save(); g.rotate(0.62); blade(g, '#e8a0a0', 26, 1.5); line(g, [-3, 0, 3, 0], gold, 2); line(g, [0, 0, 0, 5], '#8e1d22', 2.4); g.restore(); }
  line(g, [0, 5, 0, -27], ink, 3); line(g, [0, 5, 0, -27], white, 1.5);
  line(g, [-3, 0, 3, 0], gold, 2); line(g, [0, 0, 0, 5], '#3d2a44', 2.4);
  if (S.wa) { line(g, [3, -24, 6, -28], cream, 0.9); line(g, [-3, -22, -6, -26], cream, 0.9); }
}, function (g, S) {
  if (S.wa) { face(g, [22, 38, 28, 38, 30, 43, 22, 43], '#1f4a36'); face(g, [42, 38, 36, 38, 34, 43, 42, 43], '#1f4a36'); line(g, [26, 39, 38, 43], '#a8503c', 0.9); }
  else { face(g, [22, 38, 42, 38, 42, 43, 22, 43], white); line(g, [29, 38, 32, 41, 35, 38], '#c8c0b0', 0.9); }
  face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], green); line(g, [22, 45, 42, 45], '#2e6a3c', 0.8);
  if (S.wa) line(g, [24, 43.4, 28, 43.4], red, 1.4);
});

hero('sanji', function (g, S) {
  face(g, [16, 16, 20, 8, 31, 5.6, 42, 8, 46, 16, 40, 12, 31, 10.4, 24, 12, 22, 27, 17, 28], yellow);
  face(g, [22, 13, 30, 12, 31, 24, 27, 27, 22, 27], yellow); line(g, [24, 14, 24.6, 25], '#c8a82a', 0.7); line(g, [27.6, 13.6, 28.4, 24.6], '#c8a82a', 0.7);
  curve(g, 36, 20, 41, 18.4, 43, 20.6, ink, 0.9); curve(g, 43, 20.6, 44.4, 22.4, 42.6, 22.6, ink, 0.8);
  line(g, [41, 33, 47, 34.4], white, 1.2); dot(g, 47.6, 34.4, 1, pink);
  if (S.wa) { face(g, [46, 16, 49, 9, 50.6, 13, 53, 8, 52.6, 17, 49, 19.6], orange); face(g, [48.4, 16.6, 49.6, 13, 51, 16.6], cream); }
}, function (g, S) {
  if (!S.wa) return;
  face(g, [22, 47, 8, 47, 7, 38, 10.6, 41, 9, 29, 14.6, 36, 15.6, 26, 22, 36], orange); face(g, [21, 46, 11, 46, 12, 40, 15, 43, 16, 35, 21, 41], yellow);
  face(g, [42, 46, 54, 47, 55, 39, 51.6, 42, 51, 33, 47, 39, 42, 38], orange);
}, function (g, S) {
  line(g, [0, 4, 0, -8], ink, 2.4); line(g, [0, 4, 0, -8], brown, 1.2);
  oval(g, 0, -14, 7.4, 6, black); oval(g, 0, -14.4, 5.4, 4, '#4a4a58');
  if (S.wa) { flame(g, 0, -17, 1, orange, cream); dot(g, -7, -27, 0.9, yellow); dot(g, 7, -29, 0.9, yellow); }
  else if (S.pose === 'atk') { face(g, [-3, -17, 0, -24, 1, -19, 4, -23, 3, -16], orange); face(g, [-1, -17, 0, -21, 2, -17], cream); }
  else { oval(g, 0, -15, 2.6, 2, white); dot(g, 0, -15.2, 1.1, yellow); }
}, function (g) {
  face(g, [29, 38, 35, 38, 33.6, 41, 35, 47, 32, 49, 29, 47, 30.4, 41], black);
  line(g, [26, 38, 32, 41, 38, 38], white, 1.4); dot(g, 25.6, 43, 0.8, gold); dot(g, 25.6, 46, 0.8, gold);
});

hero('narutto', function (g, S) {
  face(g, [15, 26, 10, 30, 9, 41, 13.6, 42, 16, 32], black); line(g, [14, 30, 17, 31], red, 1.2);
  face(g, [15, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 41, 15, 36, 17, 31, 14, 26, 17, 22, 15, 22, 30], black);
  face(g, [17, 13, 45, 13, 45, 17, 17, 17], '#3a3a48'); face(g, [26, 13.4, 38, 13.4, 38, 16.6, 26, 16.6], steel); line(g, [27, 15, 37, 15], ink, 0.9);
  dot(g, 30.6, 24.6, 1.4, red); dot(g, 38.4, 24.6, 1.4, red);
  line(g, [32, 26, 30, 31], ink, 0.6); line(g, [36.6, 26, 38.6, 31], ink, 0.6);
  if (S.wa) { dot(g, 30.6, 24.6, 0.5, ink); dot(g, 38.4, 24.6, 0.5, ink); line(g, [30.6, 26.4, 30.2, 31], '#8e1d22', 0.8); }
}, function (g, S) {
  face(g, [17, 22, 13, 24, 11, 44, 16, 44], black); face(g, [23, 21, 10, 25, 7, 47, 22, 47], '#16161e'); line(g, [11, 27, 9, 46], '#8e1d22', 0.9);
  if (S.wa) {      // 갈비뼈 기운은 옷자락 위에 겹쳐야 왼쪽에서도 보인다
    var c = '#f08a24', i, p = [[22, 45, 6, 43, 9, 31], [22, 38, 7, 33, 11, 21], [23, 30, 9, 23, 14, 11], [42, 45, 57, 43, 55, 31], [42, 38, 56, 33, 53, 21], [41, 30, 54, 23, 50, 11]];
    for (i = 0; i < p.length; i++) { curve(g, p[i][0], p[i][1], p[i][2], p[i][3], p[i][4], p[i][5], '#a8501c', 3.6); curve(g, p[i][0], p[i][1], p[i][2], p[i][3], p[i][4], p[i][5], c, 2.2); }
  }
}, function (g, S) {
  function crow(x, y, k) {
    oval(g, x, y, 5 * k, 3.6 * k, black); dot(g, x + 4 * k, y - 2.6 * k, 2.2 * k, black); face(g, [x + 5.6 * k, y - 3 * k, x + 9.6 * k, y - 2 * k, x + 5.6 * k, y - 1.4 * k], '#4a4a58');
    face(g, [x - 4 * k, y, x - 10 * k, y - 4 * k, x - 9 * k, y + 2 * k], black); dot(g, x + 4.6 * k, y - 3 * k, 0.6 * k, red);
    if (S.pose === 'atk' || S.wa) { face(g, [x - 2 * k, y - 3 * k, x - 6 * k, y - 10 * k, x + 2 * k, y - 4 * k], black); face(g, [x + 2 * k, y - 3 * k, x + 4 * k, y - 11 * k, x + 5 * k, y - 3 * k], black); }
  }
  crow(0, -9, 1);
  if (S.wa) { oval(g, -2, -24, 3.6, 2.6, black); face(g, [-4, -25, -9, -30, -1, -26, 1, -32, 2, -25], black); dot(g, 1.4, -26, 1.6, black); dot(g, 1.8, -26.4, 0.5, red); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#16161e'); face(g, [23, 35.6, 41, 35.6, 43, 39.6, 21, 39.6], '#16161e'); line(g, [23, 39.4, 41, 39.4], '#8e1d22', 1);
  line(g, [32, 40, 32, 47], '#3a3a48', 0.8); dot(g, 30, 42, 0.8, '#3a3a48'); dot(g, 30, 45, 0.8, '#3a3a48');
});

hero('ribawi', function (g, S) {
  face(g, [16, 22, 17, 12, 24, 7, 31, 6, 38, 7, 45, 12, 46, 20, 41, 13, 33, 11, 31, 16, 29, 11, 21, 13], black);
  line(g, [31, 7, 31, 15], '#3a3a48', 0.7);
  if (S.wa) { line(g, [27, 21, 33, 22.8], ink, 1.3); line(g, [36.6, 22.8, 42.6, 21], ink, 1.3); }
  else { face(g, [16, 15, 18, 9, 24, 5.6, 31, 4.6, 38, 5.6, 44, 9, 46, 15, 31, 10.6], white); face(g, [16.6, 13, 10, 12, 12.6, 16, 9.6, 19, 16, 17.6], white); line(g, [20, 11.6, 31, 8, 42, 11.6], '#cfc8b4', 0.7); }
  face(g, [23, 36, 41, 36, 39, 39.6, 25, 39.6], white); dot(g, 36, 37.6, 0.9, steel);
}, function (g, S) {
  if (S.wa) { face(g, [22, 21, 8, 19, 11, 28, 4, 31, 10, 37, 5, 45, 21, 47], '#4a6b52'); line(g, [10, 23, 13, 30], '#2a3f33', 0.8); }
  else face(g, [22, 21, 9, 25, 7, 46, 21, 47], '#4a6b52');
  face(g, [9, 38, 20, 36, 21, 43, 10, 45], steel); line(g, [12, 38.6, 12.6, 44], '#5a6478', 0.7); line(g, [15, 38, 15.6, 43.6], '#5a6478', 0.7); line(g, [18, 37.4, 18.6, 43], '#5a6478', 0.7);
}, function (g, S) {
  var i;
  if (S.wa) {
    for (i = -1; i <= 1; i += 2) {
      g.save(); g.rotate(i * 0.5); blade(g, silver, 27, 1.2);
      for (var k = 0; k < 5; k++) line(g, [-1, -5 - k * 4.4, 1, -6 - k * 4.4], '#5a6478', 0.5);
      line(g, [-2.6, 0, 2.6, 0], '#3a3a48', 2.2); line(g, [0, 4, 0, 0], brown, 1.8); g.restore();
    }
    curve(g, -12, -16, 0, -30, 12, -18, cream, 1);
    return;
  }
  line(g, [0, 6, 0, -14], ink, 2.4); line(g, [0, 6, 0, -14], brown, 1.2);
  for (i = -2; i <= 2; i++) { line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], ink, 2.2); line(g, [0, -14, i * 2.6, -23 - (2 - Math.abs(i))], i % 2 ? cream : white, 1.2); }
  dot(g, 0, -14, 1.6, gold);
}, function (g) {
  face(g, [27, 39, 37, 39, 35, 45, 32, 47, 29, 45], white); line(g, [32, 40, 32, 46], '#cfc8b4', 0.7);
  line(g, [23, 41, 27, 42], brown, 1.1); line(g, [41, 41, 37, 42], brown, 1.1); line(g, [22, 45.6, 42, 45.6], brown, 1.2);
});

hero('taku', function (g, S) {
  if (S.wa) {
    face(g, [16, 20, 13, 13, 18, 12, 16, 7, 23, 8, 26, 5, 36, 6, 44, 10, 46, 18, 40, 12, 31, 13, 22, 12], '#3a2d26');
    line(g, [27, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1.1);
    line(g, [9, 15, 4, 15], white, 0.9); line(g, [10, 20, 3, 20], white, 0.9); line(g, [9, 25, 5, 25], white, 0.9);
    return;
  }
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 12, 31, 13, 22, 12], '#3a2d26'); face(g, [22, 12, 26, 17, 29, 12.6, 33, 16, 36, 12.4], '#3a2d26');
  line(g, [27.6, 24.2, 33, 24.2], ink, 1.1); line(g, [36.4, 24.2, 41.6, 24.2], ink, 1.1);
}, function (g, S) {
  line(g, [13, 46, 13, 8], ink, 2); line(g, [13, 46, 13, 8], brown, 1);
  if (S.wa) face(g, [1, 10, 13, 9, 13, 24, 2, 22, 5, 19, 1, 16, 4.6, 13], white); else face(g, [3, 9, 13, 9, 13, 24, 3, 24], white);
  face(g, [5, 15.4, 10, 15.4, 10, 20.4, 5, 20.4], '#f4f0e0'); face(g, [5, 15.4, 6.6, 13.4, 11.6, 13.4, 10, 15.4], '#fffaf0'); face(g, [10, 15.4, 11.6, 13.4, 11.6, 18.4, 10, 20.4], '#d8d2c4');
  if (S.wa) al(g, 0.8, function (g) { dot(g, 8, 40, 4, white); dot(g, 4.6, 36, 3, white); dot(g, 11.6, 34, 2.6, white); dot(g, 5, 44, 2.4, white); });
}, function (g, S) {
  if (S.wa) {
    g.lineWidth = 4; g.strokeStyle = ink; g.beginPath(); g.arc(0, -9, 7, 0, 6.2832); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = '#3a3a48'; g.beginPath(); g.arc(0, -9, 7, 0, 6.2832); g.stroke();
    line(g, [0, -9, 0, -15.6], '#5a5a66', 1.6); line(g, [0, -9, -5.6, -5.6], '#5a5a66', 1.6); line(g, [0, -9, 5.6, -5.6], '#5a5a66', 1.6); dot(g, 0, -9, 2, '#5a5a66');
    return;
  }
  face(g, [-4, -12, 4, -12, 3, -2, -3, -2], '#e9f4ff'); face(g, [-3.4, -9, 3.4, -9, 3, -2.6, -3, -2.6], sky);
  line(g, [-4, -12, 4, -12], white, 1);
  if (S.pose === 'atk') { dot(g, -5, -14, 0.9, sky); dot(g, 5.4, -15, 0.8, sky); }
}, function (g) {
  face(g, [25, 40, 39, 40, 40, 47.4, 24, 47.4], white); line(g, [28, 44, 36, 44], '#d8d2c4', 0.8); line(g, [27, 40, 25, 38], white, 1.2); line(g, [37, 40, 39, 38], white, 1.2);
});

hero('tanjiru', function (g, S) {
  oval(g, 31, 19, 16, 14.6, '#9a8a7a');
  face(g, [18, 10, 13, 3.4, 23, 6], '#8a7a6a'); face(g, [44, 10, 49, 3.4, 39, 6], '#8a7a6a');
  oval(g, 37, 26, 6.6, 5, '#c8b8a4'); dot(g, 35, 26, 1, '#6a4a3a'); dot(g, 39, 26, 1, '#6a4a3a');
  dot(g, 27, 19, 2.4, white); dot(g, 41, 19, 2.4, white); dot(g, 27.4, 19.2, 1.2, '#3f6fd0'); dot(g, 41.4, 19.2, 1.2, '#3f6fd0');
  face(g, [31, 30, 33, 26, 34.6, 30], white); face(g, [39.4, 30, 41, 26, 43, 30], white);
  line(g, [22, 8, 28, 12], '#6a5a4a', 0.8); line(g, [31, 5, 31, 11], '#6a5a4a', 0.8);
  if (S.wa) { curve(g, 44, 26, 49, 25, 50, 21, white, 1.3); curve(g, 44, 28, 50, 29, 52, 26, white, 1.1); line(g, [23, 15.6, 29, 17], '#5a4a3a', 1.3); line(g, [39, 17, 45, 15.6], '#5a4a3a', 1.3); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -26], ink, 3); line(g, [0, 6, 0, -26], steel, 1.6);
  for (var i = 0; i < 5; i++) face(g, [0.8, -4 - i * 4.4, 3.4, -6 - i * 4.4, 0.8, -7.6 - i * 4.4], steel);
  line(g, [-3, 0, 3, 0], '#3a2d26', 2.2);
  if (S.wa) { g.save(); g.translate(5, 2); g.rotate(0.5); line(g, [0, 6, 0, -22], ink, 3); line(g, [0, 6, 0, -22], steel, 1.6); g.restore(); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 44, 22, 44], skin); line(g, [32, 38.6, 32, 43.4], '#d8b890', 0.7);
  face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], '#8a6a4a'); line(g, [24, 44.6, 25, 47], '#6a4a2c', 0.7); line(g, [30, 44.6, 31, 47], '#6a4a2c', 0.7); line(g, [36, 44.6, 37, 47], '#6a4a2c', 0.7);
});

hero('youngi', function (g, S) {
  oval(g, 13, 22, 4.6, 7, black); oval(g, 49, 22, 4.6, 7, black);
  dot(g, 16.6, 17, 1.4, pink); dot(g, 45.4, 17, 1.4, pink);
  face(g, [17, 16, 19, 8, 31, 6, 43, 8, 45, 16, 45, 18, 17, 18], black);
  line(g, [18, 18.4, 44, 18.4], '#3a3440', 0.8);
  dot(g, 37, 24, 2.2, white); dot(g, 37, 24, 1.1, S.wa ? red : ink);
  if (S.wa) {
    dot(g, 29.6, 24, 2.2, white); dot(g, 29.6, 24, 1.1, red);
    al(g, 0.3, function (g) { face(g, [38, 24, 57, 16, 57, 32], red); }); line(g, [38, 24, 57, 16], '#ff7a6a', 0.7); line(g, [38, 24, 57, 32], '#ff7a6a', 0.7);
  }
}, null, function (g) {
  curve(g, 0, 10, 9, -6, 0, -22, ink, 3); curve(g, 0, 10, 9, -6, 0, -22, brown, 1.6);
  line(g, [0, 10, 0, -22], cream, 0.6);
  for (var i = 0; i < 5; i++) { var a = i * 1.2566 - 1.57; oval(g, 5 + Math.cos(a) * 2.6, -6 + Math.sin(a) * 2.6, 2.2, 1.5, pink, a); }
  dot(g, 5, -6, 1.3, red);
}, function (g) {
  face(g, [22, 39, 42, 39, 43, 47.4, 21, 47.4], orange);
  face(g, [26, 38, 32, 41, 38, 38, 36, 42, 32, 44, 28, 42], yellow);
});

hero('dokkaebi', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 33, 5.6, 42, 8, 46, 16, 42, 13, 34, 11, 27, 13, 21, 15], '#2a2430'); face(g, [27, 13, 30, 18.6, 34, 11], '#2a2430');
  face(g, [18, 37, 12, 27, 22, 32], '#3c3a52'); face(g, [44, 37, 50, 28, 42, 32], '#3c3a52');
  if (S.wa) { dot(g, 14, 12, 1, white); dot(g, 49, 9, 1, white); dot(g, 22, 4, 0.9, white); dot(g, 41, 4, 0.9, white); dot(g, 11, 22, 0.8, white); dot(g, 52, 19, 0.8, white); oval(g, 14.6, 30.6, 3, 1.3, white); oval(g, 47.6, 30.6, 2.6, 1.2, white); }
}, function (g) {
  face(g, [23, 21, 10, 25, 7, 47, 22, 47], '#3c3a52'); line(g, [10, 27, 8, 46], '#55526e', 0.9);
}, function (g, S) {
  if (S.wa) {
    face(g, [-6, -8, -7, -20, -3.6, -15, -2, -30, 0, -40, 2.6, -31, 4, -17, 7, -22, 6, -8], '#3f7fd0'); face(g, [-3, -6, -2.6, -20, 0, -34, 2.6, -20, 3, -6], silver); line(g, [0, -8, 0, -31], white, 0.6);
    line(g, [-5, -5, 5, -5], ink, 3); line(g, [-5, -5, 5, -5], gold, 1.7); line(g, [0, -4, 0, 5], ink, 3); line(g, [0, -4, 0, 5], '#3a2d26', 1.7); dot(g, 0, 6, 1.3, gold);
    dot(g, -7, -27, 0.9, sky); dot(g, 7, -30, 0.9, sky);
    return;
  }
  face(g, [-2, -12, 2, -12, 2, 4, -2, 4], cream); line(g, [0, -12, 0, -14.6], ink, 0.7);
  face(g, [-2.2, -15, 0, -21.6, 2.2, -15, 0, -13.6], orange); face(g, [-1, -15, 0, -18.6, 1, -15], cream);
  oval(g, 0, 5, 4.4, 1.4, gold);
}, function (g, S) {
  face(g, [22, 37, 30, 40, 27, 47.4, 21, 47.4], '#3c3a52'); face(g, [42, 37, 34, 40, 37, 47.4, 43, 47.4], '#3c3a52');
  if (S.wa) { line(g, [31, 44, 35, 40], '#8fd0ff', 1.6); return; }
  line(g, [30.4, 44.6, 36.4, 39], ink, 2.6); line(g, [30.4, 44.6, 36.4, 39], steel, 1.3);
  line(g, [33.6, 38.6, 38.6, 42.6], gold, 1.8); dot(g, 37.6, 37.6, 1.3, sky);
});

hero('youngu', function (g, S) {
  face(g, [16, 30, 16, 13, 23, 7, 31, 6, 39, 7, 46, 13, 46, 21, 42, 14, 31, 12.4, 21, 14, 21, 30], '#2c2630');
  curve(g, 17, 17, 31, 1, 45, 17, ink, 3.2); curve(g, 17, 17, 31, 1, 45, 17, white, 1.8);
  oval(g, 18, 23, 3.8, 5.2, white); oval(g, 18, 23, 2, 3, blue);
  if (S.wa) {
    oval(g, 47, 10, 8.6, 4.8, blue, 0.16); oval(g, 46, 11.6, 6, 2, white, 0.16); face(g, [54, 10, 57, 5, 56, 10.6, 58, 14], blue); dot(g, 41.6, 8.6, 0.8, ink);
    curve(g, 44, 5.6, 43, 3.4, 40.6, 3.6, sky, 1); curve(g, 44, 5.6, 45.4, 3.4, 47.6, 3.6, sky, 1);
    g.lineWidth = 0.8; g.strokeStyle = '#dff2ff'; g.beginPath(); g.arc(12, 9, 2.2, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(9.6, 15, 1.4, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(53, 20, 1.6, 0, 6.2832); g.stroke();
  }
}, null, function (g, S) {
  oval(g, 0, -8, 8, 4.6, blue, -0.2); oval(g, 1, -6.4, 6, 2, white, -0.2);
  face(g, [-7, -9, -12, -13, -11, -8, -13, -4], blue);
  dot(g, 4.4, -9.6, 0.8, ink);
  if (S.wa || S.pose === 'atk') { curve(g, 1, -13, 0, -18, -3, -19, sky, 1); curve(g, 1, -13, 2.4, -18, 5.4, -19, sky, 1); }
}, function (g) {
  face(g, [24, 38, 31, 41, 28, 47.4, 23, 47.4], '#27447a'); face(g, [40, 38, 33, 41, 36, 47.4, 41, 47.4], '#27447a');
  face(g, [29, 38, 35, 38, 32, 41.4], white); dot(g, 37.6, 42.4, 1.5, gold); dot(g, 37.6, 42.4, 0.6, cream);
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#5aa544', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function belt(g, c, b) { face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], c); if (b) face(g, [30.4, 43.6, 33.6, 43.6, 33.6, 47.6, 30.4, 47.6], b); }

function al(g, a, f) { g.save(); g.globalAlpha = a; f(g); g.restore(); }
function mask(g, c) { oval(g, 31, 20, 15.4, 14.6, c); }

function helm(g, c) { face(g, [16, 27, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 21, 42, 19.6, 31, 18, 24, 19.6, 23, 27], c); }
function bald(g, c) { face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 16, 31, 15, 22, 16], c); }
function eye2(g, c, r) { dot(g, 30.4, 24.6, r, white); dot(g, 30.8, 24.8, r * 0.5, c); dot(g, 39, 24.6, r, white); dot(g, 39.4, 24.8, r * 0.5, c); }
function spark(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.9); line(g, [x, y - r, x, y + r], c, 0.9); }
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -6 - 3 * k, -2.4 * k, -6 + k], ink, 0.6); line(g, [0, -6 - 3.6 * k, 0, -6 + k], ink, 0.6); line(g, [2.4 * k, -6 - 3 * k, 2.4 * k, -6 + k], ink, 0.6); }

function round(g, rim, c) {
  oval(g, 0, -8, 9.4, 9.4, rim); oval(g, 0, -8, 7, 7, c);
  dot(g, -8, -8, 0.6, ink); dot(g, 8, -8, 0.6, ink); dot(g, 0, -16, 0.6, ink); dot(g, 0, 0, 0.6, ink);
  curve(g, -4.6, -10.6, -2, -13.6, 2.6, -13, white, 0.9);
}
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

hero('stibu', function (g, S) {
  helm(g, blue); line(g, [24, 19.6, 31, 18, 42, 19.6], '#1c3566', 1);
  face(g, [16, 14, 8.6, 9.6, 12.6, 15.4, 8, 17, 15.4, 19.6], white); face(g, [46, 14, 53.4, 9.6, 49.4, 15.4, 54, 17, 46.6, 19.6], white);
  line(g, [22.6, 27, 30, 35.4], brown, 1.3);
  if (S.wa) { line(g, [10, 3.6, 13, 7, 10.6, 8, 13.6, 12], sky, 1.1); line(g, [52, 3.6, 49, 7, 51.4, 8, 48.4, 12], sky, 1.1); }
}, function (g, S) {
  if (!S.wa) return;
  oval(g, 15, 35, 9, 9.6, red); oval(g, 15, 35, 6.6, 7.2, '#4a6fb8'); curve(g, 10.6, 32, 12.6, 28.6, 16.6, 28, white, 0.9);
}, function (g, S) {
  if (S.wa) {
    line(g, [0, 6, 0, -16], ink, 3); line(g, [0, 6, 0, -16], brown, 1.6); line(g, [0, 1, 0, 5], '#4a2a1c', 2);
    face(g, [-7.6, -24, 7.6, -24, 7.6, -15, -7.6, -15], silver); line(g, [-5, -23.6, -5, -15.4], steel, 0.9); line(g, [5, -23.6, 5, -15.4], steel, 0.9);
    line(g, [8, -24, 11.6, -29, 9, -30, 12.6, -35], sky, 1.2); line(g, [-8, -22, -11.6, -26, -9.6, -28], sky, 1.1); line(g, [9, -17, 13, -16], white, 0.9);
    return;
  }
  round(g, red, '#4a6fb8');
  if (S.pose === 'atk') { line(g, [-10, -17, -13, -20], cream, 1); line(g, [10, -17, 13, -20], cream, 1); }
}, function (g) {
  chest(g, blue); line(g, [25, 38, 32, 42.6, 39, 38], brown, 1.5); face(g, [30.6, 41.4, 33.4, 41.4, 33.4, 43.8, 30.6, 43.8], silver);
  line(g, [26, 44.6, 26, 47.4], red, 1.4); line(g, [30, 44.6, 30, 47.4], white, 1.4); line(g, [34, 44.6, 34, 47.4], red, 1.4); line(g, [38, 44.6, 38, 47.4], white, 1.4);
});

hero('toni', function (g, S) {
  if (S.wa) {
    mask(g, red); face(g, [23, 14, 31, 12.4, 43, 14, 45.6, 25, 42, 33.6, 34.6, 36, 27, 33.6, 22, 25], gold);
    face(g, [25.6, 22.4, 32, 23.6, 31.4, 25.6, 26.2, 25], white); face(g, [36, 23.6, 43, 22.4, 42.4, 25, 36.6, 25.6], white);
    line(g, [31, 31.6, 39, 31.6], '#b8862c', 0.9); line(g, [26, 27, 28.6, 31.6], '#b8862c', 0.7); line(g, [43, 27, 41, 31.6], '#b8862c', 0.7); line(g, [34, 13, 34, 20], '#b8862c', 0.7);
    dot(g, 18.6, 22, 2.4, gold);
    return;
  }
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 41, 15, 31, 14, 21, 15], red);
  face(g, [23, 5.6, 39, 5.6, 41, 13.6, 21, 13.6], gold); line(g, [25, 9.6, 37, 9.6], '#b8862c', 0.8); line(g, [27, 7.4, 30, 8.4], ink, 0.8); line(g, [35, 7.4, 32, 8.4], ink, 0.8);
  dot(g, 18.6, 22, 2.4, gold);
  line(g, [35, 32.6, 41, 32.6], ink, 0.9); face(g, [36, 33.4, 40, 33.4, 38, 36.6], ink);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [21, 28, 9, 24, 13, 30, 5, 33, 13, 35, 9, 41, 21, 37], sky); face(g, [21, 30, 14, 29, 12, 33, 15, 36, 21, 35], white);
}, function (g, S) {
  oval(g, 0, -5, 4.8, 5.8, red); line(g, [-4, -1.6, 4, -1.6], gold, 1.3); dot(g, 0.4, -6, 2.6, sky); dot(g, 0.4, -6, 1.3, white);
  if (S.wa) { line(g, [1.6, -8, 12, -17], sky, 3.2); line(g, [1.6, -8, 12, -17], white, 1.3); al(g, 0.5, function (g) { dot(g, 0.4, -6, 4.6, sky); }); }
  else if (S.pose === 'atk') { line(g, [2, -8, 10, -14], sky, 2); line(g, [2, -8, 10, -14], white, 0.9); }
}, function (g) {
  chest(g, red); face(g, [26, 42, 38, 42, 37, 47.4, 27, 47.4], gold); line(g, [28, 44.6, 36, 44.6], '#b8862c', 0.7);
  face(g, [22, 38, 26, 38, 24.6, 41.6, 22, 41.6], gold); face(g, [42, 38, 38, 38, 39.4, 41.6, 42, 41.6], gold); line(g, [29, 40, 35, 40], sky, 1.2);
});

hero('hunk', function (g, S) {
  oval(g, 32, 21.4, 14.4, 13.4, green);
  face(g, [15, 22, 14, 12, 19, 13, 20, 6, 26, 10, 30, 4, 35, 9, 41, 5, 42, 11, 48, 12, 46, 22, 40, 15, 31, 14, 22, 15], '#2a3a24');
  if (S.wa) { line(g, [26, 19.6, 33, 22.8], ink, 2); line(g, [36, 22.8, 43, 19.6], ink, 2); }
  else { line(g, [26, 21, 33, 22.6], ink, 1.8); line(g, [35.6, 22.6, 42.6, 21], ink, 1.8); }
  eye2(g, '#2a3a24', 1.7);
  if (S.wa) { face(g, [31, 28.6, 42, 28.6, 41, 34, 32, 34], '#2a1a1c'); face(g, [32, 28.8, 41, 28.8, 40.6, 30.4, 32.4, 30.4], white); face(g, [33, 32.6, 40, 32.6, 39.6, 33.8, 33.4, 33.8], white); }
  else line(g, [33, 32, 36.6, 30.8, 40.6, 32], '#2f6a2c', 1.2);
}, function (g, S) {
  if (S.wa) { face(g, [23, 30, 13, 28, 7, 33, 6, 43, 10, 47, 22, 47], green); face(g, [41, 32, 50, 30, 56, 35, 56, 44, 52, 47, 42, 47], green); line(g, [11, 33, 14, 38], '#2f6a2c', 0.9); line(g, [51, 34, 49, 39], '#2f6a2c', 0.9); }
  else { face(g, [23, 32, 14, 31, 9, 36, 8, 43, 11, 47, 22, 47], green); face(g, [41, 34, 49, 33, 54, 38, 54, 44, 51, 47, 42, 47], green); }
}, function (g, S) {
  var k = S.wa ? 1.9 : 1.6;
  fist(g, green, k); line(g, [-6 * k / 1.6, -2, 6 * k / 1.6, -2], '#2f6a2c', 0.9);
  if (S.wa) { face(g, [-12, -15, -9, -18, -8, -14], grey); face(g, [10, -17, 13, -18, 12, -14], grey); face(g, [-2, -19, 1, -21, 1.6, -17.6], grey); }
  if (S.pose === 'atk' || S.wa) { line(g, [-11, -9, -15, -11], cream, 1); line(g, [11, -10, 15, -12], cream, 1); }
}, function (g, S) {
  chest(g, green); line(g, [32, 38.6, 32, 43], '#2f6a2c', 0.9); curve(g, 25, 41, 28.6, 43, 31.4, 41, '#2f6a2c', 0.8); curve(g, 32.6, 41, 35.4, 43, 39, 41, '#2f6a2c', 0.8);
  if (S.wa) face(g, [22, 45, 26, 44, 30, 45.6, 34, 44, 38, 45.6, 42, 44.4, 42, 47.4, 22, 47.4], purple);
  else { face(g, [22, 42, 26, 40, 30, 43, 34, 40, 38, 43, 42, 41, 42, 47.4, 22, 47.4], purple); face(g, [22, 38, 26, 38, 24, 42], purple); }
});

hero('rokki', function (g, S) {
  face(g, [16, 20, 14.6, 33, 19, 33, 21, 21], black); face(g, [45, 19, 47, 31, 44, 32, 42, 20], black);
  curve(g, 20, 11, 6, 13, 9, 4, ink, 3.6); curve(g, 20, 11, 6, 13, 9, 4, gold, 2.2); curve(g, 42, 11, 56, 13, 53, 4, ink, 3.6); curve(g, 42, 11, 56, 13, 53, 4, gold, 2.2);
  face(g, [17, 19, 18, 10, 25, 6, 31, 5, 37, 6, 44, 10, 45, 19, 31, 13.6], gold); line(g, [31, 6, 31, 13.6], '#b8862c', 0.8); line(g, [24, 8, 26, 14.6], '#b8862c', 0.7); line(g, [38, 8, 36, 14.6], '#b8862c', 0.7);
  if (S.wa) { dot(g, 30.4, 24.4, 0.8, leaf); dot(g, 39, 24.4, 0.8, leaf); }
}, function (g, S) {
  cape(g, '#3f8a4a'); line(g, [10, 27, 8, 46], '#1f4a2a', 0.9);
  if (S.wa) al(g, 0.4, function (g) { oval(g, 19, 20, 12, 13.6, leaf); curve(g, 11, 12, 5, 12, 8, 5, leaf, 2.2); });
}, function (g, S) {
  line(g, [0, 8, 0, -28], ink, 2.8); line(g, [0, 8, 0, -28], gold, 1.4);
  face(g, [-4, -27, -3, -36, -1.2, -41, -0.6, -29], gold); face(g, [4, -27, 3, -36, 1.2, -41, 0.6, -29], gold); line(g, [-4.4, -27, 4.4, -27], gold, 1.8);
  if (S.wa || S.pose === 'atk') al(g, 0.5, function (g) { dot(g, 0, -31.6, 4.4, sky); });
  dot(g, 0, -31.6, 2.2, sky); dot(g, -0.6, -32.2, 0.8, white);
  if (S.wa) { spark(g, 6, -37, 1.8, sky); spark(g, -6.6, -30, 1.4, sky); }
}, function (g) {
  face(g, [24, 38, 40, 38, 38, 47, 26, 47], '#1f4a2a'); line(g, [27, 40, 32, 45, 37, 40], gold, 1.2);
  face(g, [22, 38, 26, 38, 24.6, 41.6, 22, 41.6], gold); face(g, [42, 38, 38, 38, 39.4, 41.6, 42, 41.6], gold);
});

hero('klintu', function (g, S) {
  if (S.wa) { face(g, [14, 33, 15, 11, 22, 5.4, 31, 4, 40, 5.4, 47, 11, 48, 30, 44, 27, 43.6, 17, 31, 14, 21.6, 17, 21, 31], '#2a2a34'); line(g, [21.6, 17, 31, 14, 43.6, 17], gold, 1); }
  else { face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 12, 31, 12, 22, 12], '#6a4a30'); face(g, [22, 12, 25, 17, 28, 12.4, 31, 16, 34, 12, 37, 15.6, 40, 12], '#6a4a30'); }
  face(g, [26, 22, 44, 22, 43, 26.4, 27, 26.4], purple); line(g, [26, 22, 18, 21], ink, 0.9); line(g, [29, 23.4, 34, 23.4], '#c9a0ff', 0.8);
  line(g, [34.6, 28, 37.6, 28.6], white, 1.3); dot(g, 18.6, 24.6, 1.2, purple);
}, function (g) {
  face(g, [9, 20, 16, 18, 19, 40, 12, 42], brown); line(g, [10, 26, 17, 24.6], '#4a2a1c', 0.9);
  line(g, [11, 20, 9.6, 11], cream, 1); line(g, [13, 19, 13, 10], cream, 1); line(g, [15, 19, 17, 10], cream, 1);
  face(g, [8.2, 12, 9.6, 8, 11, 12], red); face(g, [11.6, 11, 13, 7, 14.4, 11], red); face(g, [15.6, 11, 17.4, 7, 18.6, 11.4], red);
}, function (g, S) {
  curve(g, 0, 10, 10, -6, 0, -22, ink, 3); curve(g, 0, 10, 10, -6, 0, -22, purple, 1.6); line(g, [0, 10, 1.6, 8], black, 2); line(g, [0, -22, 1.6, -20], black, 2);
  line(g, [0, 10, 0, -22], cream, 0.6);
  if (S.wa) {
    line(g, [-4, -6, 9, -10], cream, 1); line(g, [-4, -6, 9, -2], cream, 1); dot(g, 10.4, -10.4, 2, red); dot(g, 10.4, -10.4, 0.9, yellow); dot(g, 10.4, -1.6, 2, red); dot(g, 10.4, -1.6, 0.9, yellow);
    spark(g, 14.6, -6, 2, cream);
  } else { line(g, [-4, -6, 9, -6], cream, 1); face(g, [9, -8, 13, -6, 9, -4], steel); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#2c2238'); line(g, [26, 40, 32, 45, 38, 40], purple, 1.6); line(g, [24, 38, 39, 47], brown, 1.4);
});

hero('pito', function (g, S) {
  var w = S.wa ? '#b8862c' : '#8e1d22';
  mask(g, red);
  line(g, [31, 6, 31, 34], w, 0.6); curve(g, 17, 16, 31, 12, 45, 16, w, 0.6); curve(g, 17, 26, 31, 22, 45, 26, w, 0.6); line(g, [20, 9, 31, 20, 42, 9], w, 0.5);
  if (S.wa) {
    face(g, [23, 20, 31.6, 23, 30.4, 29, 24.4, 28], ink); face(g, [24.2, 21.4, 30.4, 23.8, 29.6, 27.8, 25.2, 27], white);
    face(g, [34.6, 23, 44, 20, 43, 28, 36, 29], ink); face(g, [35.8, 23.8, 42.8, 21.4, 42, 27, 36.6, 27.8], white);
    return;
  }
  face(g, [24, 21, 31, 23, 30, 28, 25, 27], ink); face(g, [25, 22, 30, 23.6, 29.4, 27, 25.6, 26.4], white);
  face(g, [35, 23, 43, 21, 42, 27, 36, 28], ink); face(g, [36, 23.8, 42, 22.2, 41.2, 26.4, 36.6, 27], white);
}, function (g, S) {
  function leg(p) { line(g, p, ink, 2.6); line(g, p, gold, 1.4); dot(g, p[2], p[3], 1.3, '#4a4a58'); }
  if (S.wa) {
    leg([21, 30, 11, 20, 9, 6]); leg([21, 35, 9, 32, 8, 46]); leg([42, 30, 52, 21, 54, 7]); leg([42, 35, 54, 33, 55, 46]);
    return;
  }
  face(g, [8, 24, 19, 22, 20, 42, 9, 43], blue); line(g, [10, 30, 19, 29], '#1c3566', 0.9); dot(g, 14, 36, 1.4, yellow); line(g, [12, 24, 12, 20, 16, 20, 16, 23], '#1c3566', 1.1);
}, function (g, S) {
  curve(g, 0, 0, 6, -12, 2, -24, white, 1.2);
  if (S.wa) {
    line(g, [2, -24, -7, -31], white, 0.9); line(g, [2, -24, 10, -32], white, 0.9); line(g, [2, -24, 2, -35], white, 0.9); line(g, [2, -24, -8, -24], white, 0.9); line(g, [2, -24, 11, -23], white, 0.9);
    curve(g, -4, -28.6, 2, -27, 7.4, -29.6, white, 0.7); curve(g, -6.6, -30.6, 2, -31, 9.6, -31.6, white, 0.7);
  } else if (S.pose === 'atk') { line(g, [2, -24, -4, -30], white, 0.9); line(g, [2, -24, 8, -31], white, 0.9); line(g, [2, -24, 2, -33], white, 0.9); curve(g, -3, -28, 2, -26, 7, -29, white, 0.7); }
}, function (g, S) {
  var w = S.wa ? '#b8862c' : '#8e1d22';
  chest(g, red); face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], '#2f4fa8'); face(g, [22, 38, 25.4, 38, 26.4, 43, 22, 43], '#2f4fa8'); face(g, [42, 38, 38.6, 38, 37.6, 43, 42, 43], '#2f4fa8');
  line(g, [27, 38, 28.6, 43], w, 0.6); line(g, [37, 38, 35.4, 43], w, 0.6); line(g, [26.4, 40.6, 37.6, 40.6], w, 0.6);
});

hero('grut', function (g, S) {
  var bark = '#8a6a3c', dk = '#4a3520';
  oval(g, 31, 20.6, 15, 14.6, bark);
  face(g, [15, 20, 16, 10, 22, 6, 28, 8, 33, 4.6, 38, 8, 44, 7, 46, 14, 47, 20, 40, 14, 31, 13, 22, 14], '#7a5a30');
  line(g, [22, 7, 19.6, 3.6], brown, 1.6); line(g, [33, 5.6, 34, 3.4], brown, 1.6); line(g, [43, 8, 46.6, 4.4], brown, 1.4);
  oval(g, 18.6, 4.4, 2.6, 1.6, leaf, 0.6); oval(g, 36.4, 4, 2.6, 1.6, leaf, -0.4); oval(g, 48.6, 4.6, 2.4, 1.5, leaf, 0.3);
  line(g, [19, 15, 21, 21], dk, 0.7); line(g, [43, 15, 44, 20], dk, 0.7); line(g, [20, 28, 23, 32], dk, 0.7); line(g, [27, 16, 28, 19], dk, 0.6);
  dot(g, 30.4, 24.6, 2.3, ink); dot(g, 39, 24.6, 2.3, ink); dot(g, 29.8, 23.8, 0.8, white); dot(g, 38.4, 23.8, 0.8, white);
  curve(g, 32.6, 30.4, 35.6, 32.6, 38.6, 30.4, dk, 1);
  if (S.wa) {
    line(g, [17, 13, 9.6, 9, 8, 4], ink, 2.8); line(g, [17, 13, 9.6, 9, 8, 4], brown, 1.5); line(g, [10.6, 9.6, 13.6, 5], brown, 1.3);
    line(g, [45, 12, 52.4, 9, 54, 4], ink, 2.8); line(g, [45, 12, 52.4, 9, 54, 4], brown, 1.5); line(g, [51.4, 9.6, 49, 5], brown, 1.3);
    dot(g, 7.6, 4.4, 2, leaf); dot(g, 14.6, 4.6, 1.8, leaf); dot(g, 55, 4.6, 2, leaf); dot(g, 48.4, 9.6, 1.7, leaf);
    dot(g, 26, 6.4, 1.5, pink); dot(g, 26, 6.4, 0.6, yellow); dot(g, 12, 16, 0.9, yellow); dot(g, 51, 17, 0.9, yellow); dot(g, 40, 4, 0.8, yellow);
  }
}, function (g, S) {
  line(g, [16, 40, 9, 27], ink, 3.2); line(g, [16, 40, 9, 27], brown, 2); line(g, [11, 30, 8, 30], brown, 1.4); oval(g, 8.6, 25.6, 2.4, 1.5, leaf, 0.4);
  if (S.wa) { line(g, [46, 38, 53, 28], ink, 3.2); line(g, [46, 38, 53, 28], brown, 2); dot(g, 54, 26.4, 2, leaf); dot(g, 10.6, 33, 1.8, leaf); }
}, function (g, S) {
  face(g, [-5, -8, 5, -8, 3.6, 0, -3.6, 0], '#b8623c'); line(g, [-5.6, -8, 5.6, -8], '#8e4a2c', 1.4);
  line(g, [0, -8, 0, -15], leaf, 1.2); oval(g, -2.4, -14.6, 2.6, 1.5, leaf, -0.5); oval(g, 2.4, -16, 2.6, 1.5, leaf, 0.5);
  if (S.wa) { line(g, [0, -15, 0, -20], leaf, 1.2); dot(g, 0, -21.6, 2.2, pink); dot(g, 0, -21.6, 0.9, yellow); dot(g, 6, -18, 0.9, yellow); dot(g, -6, -22, 0.9, yellow); dot(g, 4, -27, 0.8, yellow); }
}, function (g) {
  chest(g, '#8a6a3c'); line(g, [26, 38, 27, 47], '#4a3520', 0.7); line(g, [33, 38, 32, 47], '#4a3520', 0.7); line(g, [38, 38, 39, 47], '#4a3520', 0.7);
  oval(g, 25, 40.4, 2.4, 1.4, '#5a8a3c', 0.3); oval(g, 37.6, 45, 2, 1.2, '#5a8a3c', -0.3);
});

hero('toru', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], '#22222c');
  face(g, [16, 20, 17, 13, 21, 14, 21, 21], silver); face(g, [46, 20, 45, 13, 41, 14, 41, 21], silver); face(g, [24, 13.6, 28, 17, 32, 13.4], '#22222c');
  line(g, [35, 32.6, 41, 32.6], ink, 0.9); face(g, [36, 33.4, 40, 33.4, 38, 36.6], ink);
  face(g, [18, 36, 13, 24, 22, 32], '#c8322c'); face(g, [44, 36, 51, 24, 42, 32], '#c8322c');
}, function (g, S) {
  if (S.wa) {
    var c = '#f5a03a', i, a;
    g.lineWidth = 1.3; g.strokeStyle = c; g.beginPath(); g.arc(31, 21, 22, 0, 6.2832); g.stroke(); g.lineWidth = 0.8; g.beginPath(); g.arc(31, 21, 19, 0, 6.2832); g.stroke();
    for (i = 0; i < 8; i++) { a = i * 0.7854 + 0.39; line(g, [31 + Math.cos(a) * 19, 21 + Math.sin(a) * 19, 31 + Math.cos(a) * 22, 21 + Math.sin(a) * 22], c, 0.8); }
    face(g, [23, 21, 9, 23, 7, 47, 22, 47], '#c8322c'); face(g, [41, 30, 51, 30, 56, 47, 42, 47], '#c8322c');
    return;
  }
  cape(g, '#c8322c');
}, function (g, S) {
  var r = S.pose === 'atk' || S.wa ? 9 : 7, c = '#f5a03a';
  for (var i = 0; i < 12; i++) { var a = i * 0.5236, b = (i + 1) * 0.5236; line(g, [Math.cos(a) * r, -11 + Math.sin(a) * r, Math.cos(b) * r, -11 + Math.sin(b) * r], c, 1.2); }
  line(g, [-r * 0.7, -11 - r * 0.7, r * 0.7, -11 + r * 0.7], c, 0.8); line(g, [r * 0.7, -11 - r * 0.7, -r * 0.7, -11 + r * 0.7], c, 0.8);
  al(g, 0.34, function (g) { face(g, [0, -11 - r * 0.55, r * 0.55, -11, 0, -11 + r * 0.55, -r * 0.55, -11], '#f5a03a'); }); dot(g, 0, -11, 1.4, cream);
}, function (g) {
  chest(g, '#2f4fa8'); line(g, [26, 38, 38, 47], '#1c3566', 1); belt(g, brown, 0); line(g, [24, 45.6, 40, 45.6], '#5a3a1c', 0.8);
  line(g, [28, 38, 32, 41, 36, 38], gold, 0.8); oval(g, 32, 42, 2.4, 1.8, gold); dot(g, 32, 42, 0.9, '#3fd08a');
});

hero('tanosu', function (g, S) {
  var P = '#8a5fb8', Pd = '#5a3a8a';
  oval(g, 32, 21.6, 14.2, 13.4, P);
  if (S.wa) bald(g, P);
  else {
    face(g, [16, 31, 16, 11, 23, 5.4, 31, 4, 39, 5.4, 46, 11, 46, 30, 43, 30, 42, 15, 31, 12.6, 21, 15, 20, 31], gold);
    line(g, [31, 5, 31, 12.6], '#b8862c', 0.9); line(g, [24, 7, 26, 13.6], '#b8862c', 0.7); line(g, [38, 7, 36, 13.6], '#b8862c', 0.7);
  }
  line(g, [26.6, 21, 33, 22.6], Pd, 1.6); line(g, [36, 22.6, 42.6, 21], Pd, 1.6); eye2(g, '#3a2a5a', 1.5);
  line(g, [33, 30.6, 41, 30.6], Pd, 1); line(g, [34.6, 32, 34.6, 35.4], Pd, 0.9); line(g, [37, 32.4, 37, 36], Pd, 0.9); line(g, [39.4, 32, 39.4, 35.4], Pd, 0.9);
}, function (g) {
  face(g, [23, 31, 14, 29, 8, 34, 9, 41, 22, 43], gold); line(g, [11, 34.6, 20, 37], '#b8862c', 0.8);
  face(g, [41, 32, 50, 30, 55, 35, 54, 41, 42, 43], gold); line(g, [52, 35.6, 44, 38], '#b8862c', 0.8);
}, function (g, S) {
  var gems = [red, blue, yellow, purple, leaf, orange], off = '#7a5a2c', on = S.wa, i;
  face(g, [-4.6, 5, -4, -2, 4, -2, 4.6, 5], gold); line(g, [-4.4, 1.6, 4.4, 1.6], '#b8862c', 0.8);
  oval(g, 0, -7.6, 6.2, 6.6, gold);
  for (i = 0; i < 4; i++) dot(g, -3.9 + i * 2.6, -12.6, 1.1, on || i === 1 || i === 3 ? gems[i] : off);
  dot(g, 5.4, -6.6, 1.1, on ? gems[4] : off); dot(g, 0, -6.4, 2.1, on ? gems[5] : off);
  if (on) { al(g, 0.5, function (g) { dot(g, 0, -8, 9.6, cream); }); for (i = 0; i < 6; i++) { var a = -2.6 + i * 0.42; line(g, [Math.cos(a) * 8.6, -8 + Math.sin(a) * 8.6, Math.cos(a) * 12.6, -8 + Math.sin(a) * 12.6], gems[i], 1.1); } }
  else if (S.pose === 'atk') al(g, 0.5, function (g) { dot(g, 0, -6.4, 3.6, white); });
}, function (g) {
  chest(g, '#3a2a5a'); line(g, [22, 41, 32, 44, 42, 41], gold, 1.6); belt(g, gold, 0); line(g, [27, 44, 27, 47.4], '#b8862c', 0.7); line(g, [37, 44, 37, 47.4], '#b8862c', 0.7);
});

hero('skat', function (g, S) {
  helm(g, red); face(g, [27, 6.4, 35, 6.4, 36, 10, 26, 10], '#8e1d22');
  line(g, [24, 7, 20, 3.6], ink, 1.2); dot(g, 20, 3.6, 1.3, red); line(g, [38, 7, 42, 3.6], ink, 1.2); dot(g, 42, 3.6, 1.3, red);
  face(g, [24.6, 20.6, 45.4, 20.6, 44.6, 27.4, 25.4, 27.4], '#3a3a48'); oval(g, 30.4, 24, 3, 2.3, '#c8322c'); oval(g, 39, 24, 3, 2.3, '#c8322c'); dot(g, 29.6, 23.4, 0.7, white); dot(g, 38.2, 23.4, 0.7, white);
  face(g, [31, 28.6, 44, 28.6, 43, 35, 32, 35], silver); line(g, [33.6, 30.6, 41.6, 30.6], ink, 0.6); line(g, [33.6, 32.8, 41.6, 32.8], ink, 0.6);
  line(g, [31, 32, 22, 27], silver, 1.3);
  if (S.wa) { spark(g, 16, 5, 1.6, cream); spark(g, 46, 5, 1.6, cream); }
}, function (g, S) {
  if (!S.wa) return;
  al(g, 0.7, function (g) { oval(g, 8, 20, 8, 3.6, '#dfe8f4', 0.7); oval(g, 6, 28, 6.6, 3, '#dfe8f4', 0.1); });
  oval(g, 13, 33, 6.6, 5.6, '#2a2228'); dot(g, 10.6, 31.6, 1.1, red); line(g, [9, 36, 5, 38.6, 7, 41], ink, 1.3); line(g, [12, 38, 10.6, 42], ink, 1.3);
  curve(g, 12, 28, 9, 21, 4, 22, ink, 1); curve(g, 15, 28, 15, 21, 11, 18, ink, 1);
}, function (g, S) {
  function ant(x, y) { dot(g, x, y, 1.3, ink); dot(g, x + 1.8, y, 1, ink); dot(g, x - 1.6, y, 0.9, ink); line(g, [x - 1.6, y, x - 3, y - 2], ink, 0.5); line(g, [x - 1.6, y, x - 3.2, y + 1], ink, 0.5); line(g, [x, y, x + 0.6, y + 2], ink, 0.5); }
  oval(g, 0, -2, 5, 2.6, red);
  for (var i = 0; i < 3; i++) ant(-4 + i * 4, -6 - (i % 2) * 3);
  if (S.wa) { ant(1, -14); ant(-2, -20); }
}, function (g) {
  chest(g, red); face(g, [28, 38, 36, 38, 34, 47, 30, 47], black); line(g, [22, 43, 28, 42], black, 1); line(g, [36, 42, 42, 43], black, 1); line(g, [24, 39, 27.6, 40.6], silver, 0.9); line(g, [40, 39, 36.4, 40.6], silver, 0.9);
});

hero('gandal', function (g, S) {
  face(g, [15, 33, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 36, 18, 31, 13, 22, 15, 22, 33], '#3a2d26'); face(g, [44, 19, 46.6, 31, 44, 32, 42, 21], '#3a2d26');
  for (var i = 0; i < 6; i++) dot(g, 32 + i * 2.2, 33.2 + (i % 2) * 0.9, 0.5, '#3a2d26');
  if (S.wa) { face(g, [20, 11, 22, 6.6, 31, 4.6, 40, 6.6, 42, 11, 31, 9], silver); face(g, [20, 9.6, 12, 4, 17, 11.6], white); face(g, [42, 9.6, 50, 4, 45, 11.6], white); dot(g, 31, 7, 1.3, white); line(g, [14.6, 6.4, 18.6, 10], silver, 0.6); line(g, [47.4, 6.4, 43.4, 10], silver, 0.6); }
}, function (g, S) {
  if (S.wa) { face(g, [23, 21, 9, 23, 7, 47, 22, 47], '#22222c'); face(g, [41, 30, 51, 30, 55, 47, 42, 47], '#22222c'); line(g, [11, 26, 9, 46], silver, 0.9); }
  else { cape(g, '#3a4a3a'); line(g, [10, 27, 8, 46], '#22302a', 0.9); }
}, function (g, S) {
  line(g, [0, 6, 0, -30], ink, 3.2); line(g, [0, 6, 0, -30], silver, 1.7); line(g, [0, -4, 0, -28], white, 0.5);
  line(g, [-4.4, 0, 4.4, 0], gold, 2); line(g, [0, 0, 0, 6], '#3a2d26', 2.4); dot(g, 0, 6.6, 1.3, gold);
  if (S.wa) { line(g, [0, -6, 0, -29], cream, 0.9); spark(g, 0, -33, 2.4, cream); line(g, [3, -24, 6, -28], cream, 0.9); line(g, [-3, -18, -6, -22], cream, 0.9); }
  else if (S.pose === 'atk') { line(g, [3, -26, 6, -31], cream, 0.9); line(g, [-3, -24, -6, -29], cream, 0.9); }
}, function (g, S) {
  chest(g, S.wa ? '#2a2a34' : '#22302a');
  if (S.wa) { line(g, [24, 40, 40, 40], silver, 0.8); line(g, [24, 42.6, 40, 42.6], silver, 0.8); }
  else { line(g, [26, 38.4, 28, 44], '#16201a', 0.8); line(g, [38, 38.4, 36, 44], '#16201a', 0.8); }
  oval(g, 32, 39.4, 2.2, 1.4, S.wa ? silver : leaf, 0.4); belt(g, '#3a2d26', S.wa ? silver : 0);
});

hero('jjangi', function (g, S) {
  oval(g, 44.6, 29, 4.6, 4.4, skin); dot(g, 45, 29.6, 1.3, pink);
  if (S.wa) {
    face(g, [16, 27, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 22, 24, 22, 23, 27], red); face(g, [29, 6, 31, 2.6, 33, 6, 32.4, 11, 29.6, 11], yellow);
    face(g, [24, 20, 46, 20, 45.4, 27, 25, 27], black); face(g, [26.6, 22.4, 32.4, 23.4, 31.8, 25.6, 27, 25.2], white); face(g, [36.4, 23.4, 43, 22.4, 42.4, 25.2, 37, 25.6], white);
    curve(g, 40, 31, 43, 33, 45, 31.6, ink, 0.9);
    return;
  }
  face(g, [16, 24, 16, 13, 22, 7, 31, 6, 40, 7, 46, 13, 46, 21, 41, 16, 31, 15, 21, 16], '#1e1a20');
  line(g, [26, 20.6, 33, 21.6], ink, 2.2); line(g, [35, 21.6, 42, 20.6], ink, 2.2);
  oval(g, 41.6, 31.6, 1.6, 1.3, '#8e3a3a');
}, function (g, S) {
  if (!S.wa) return;
  face(g, [23, 30, 12, 31, 8, 47, 22, 47], '#3f8a4a'); curve(g, 12, 36, 14, 34, 16, 36, white, 0.9); curve(g, 10.6, 42, 12.6, 40, 14.6, 42, white, 0.9); curve(g, 16.6, 42, 18.6, 40, 20.6, 42, white, 0.9);
}, function (g, S) {
  face(g, [-5, -12, 5, -12, 5, -2, -5, -2], brown); face(g, [-5, -12, 5, -12, 5, -8.6, -5, -8.6], yellow);
  dot(g, -2, -5.4, 1.2, '#4a2a1c'); dot(g, 2, -5.4, 1.2, '#4a2a1c');
  if (S.wa || S.pose === 'atk') { dot(g, 2, -15, 1.3, '#4a2a1c'); dot(g, -3, -18, 1.1, '#4a2a1c'); line(g, [6.6, -13, 9, -16], cream, 0.9); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 43.6, 22, 43.6], red); face(g, [22, 43.6, 42, 43.6, 42, 47.4, 22, 47.4], yellow);
});

hero('sera', function (g, S) {
  oval(g, 18, 8, 4.4, 4.2, yellow); oval(g, 44, 8, 4.4, 4.2, yellow); dot(g, 18, 8, 1.5, red); dot(g, 44, 8, 1.5, red);
  face(g, [45, 11, 49, 11, 54, 42, 50, 44], yellow);
  face(g, [16, 20, 18, 10, 26, 6, 36, 6, 44, 10, 46, 18, 40, 13, 36, 17, 31, 12, 26, 17, 22, 13], yellow);
  line(g, [24, 14.6, 31, 17.6, 38, 14.6], gold, 1.3); dot(g, 31, 17.2, 1.3, red);
  if (S.wa) { face(g, [27, 7.6, 28.4, 4, 31, 6.6, 33.6, 4, 35, 7.6], gold); spark(g, 12, 16, 1.6, cream); spark(g, 52, 6, 1.6, cream); }
}, function (g, S) {
  if (S.wa) { face(g, [21, 25, 9, 12, 3, 4, 5, 16, 1, 17, 6, 24, 2, 27, 8, 32, 5, 36, 13, 38, 21, 35], white); line(g, [19, 26, 7, 14], pink, 0.9); line(g, [19, 30, 5, 23], pink, 0.9); line(g, [19, 33.6, 8, 31], pink, 0.8); }
  face(g, [15, 11, 19, 11, 13, 46, 8, 46], yellow); line(g, [16, 14, 11, 44], '#d8a83c', 0.7);
}, function (g, S) {
  line(g, [0, 6, 0, -14], ink, 2.2); line(g, [0, 6, 0, -14], pink, 1.1);
  curve(g, -4, -16, 0, -26, 5, -18, ink, 3); curve(g, -4, -16, 0, -26, 5, -18, gold, 1.7);
  dot(g, 0.4, -17, 1.6, red);
  if (S.pose === 'atk' || S.wa) { spark(g, 6.6, -26, 2.2, cream); spark(g, -6, -24, 1.6, cream); }
  if (S.wa) { al(g, 0.5, function (g) { dot(g, 0.4, -19, 6, cream); }); spark(g, 9, -15, 1.4, pink); }
}, function (g) {
  face(g, [22, 38, 42, 38, 41, 47, 23, 47], white); face(g, [22, 38, 32, 43, 42, 38, 42, 40.6, 32, 46, 22, 40.6], '#3f6fd0');
  face(g, [27, 41, 32, 43.4, 27, 46], red); face(g, [37, 41, 32, 43.4, 37, 46], red); dot(g, 32, 43.4, 1.3, gold);
});

hero('ppopa', function (g, S) {
  face(g, [15, 4, 47, 4, 48, 34, 14, 34], yellow);
  dot(g, 19, 9, 1.6, '#c8a82a'); dot(g, 43, 8, 1.3, '#c8a82a'); dot(g, 18, 28, 1.4, '#c8a82a'); dot(g, 44, 27, 1.7, '#c8a82a'); dot(g, 24, 15, 1, '#c8a82a');
  dot(g, 28.6, 17, 4.4, white); dot(g, 37.4, 17, 4.4, white); dot(g, 29, 17.4, 1.9, sky); dot(g, 37.8, 17.4, 1.9, sky); dot(g, 29, 17.4, 0.9, ink); dot(g, 37.8, 17.4, 0.9, ink);
  line(g, [26.6, 12.4, 26, 10.6], ink, 0.7); line(g, [28.6, 12, 28.6, 10], ink, 0.7); line(g, [30.6, 12.4, 31.2, 10.6], ink, 0.7); line(g, [35.4, 12.4, 34.8, 10.6], ink, 0.7); line(g, [37.4, 12, 37.4, 10], ink, 0.7); line(g, [39.4, 12.4, 40, 10.6], ink, 0.7);
  curve(g, 24, 25, 33, 31, 42, 25, ink, 0.9); face(g, [30.6, 27.6, 32.8, 27.8, 32.8, 30.4, 30.6, 30.2], white); face(g, [33.6, 27.8, 35.8, 27.6, 35.8, 30.2, 33.6, 30.4], white);
  dot(g, 23, 24, 1.4, pink); dot(g, 43, 24, 1.4, pink);
  if (S.wa) { g.lineWidth = 0.8; g.strokeStyle = '#dff2ff'; g.beginPath(); g.arc(52, 9, 2.6, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(10.6, 14, 2, 0, 6.2832); g.stroke(); g.beginPath(); g.arc(53, 17, 1.4, 0, 6.2832); g.stroke(); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -8], ink, 2.4); line(g, [0, 6, 0, -8], brown, 1.2);
  face(g, [-4, -18, 4, -18, 4, -8, -4, -8], silver); line(g, [-2, -16, -2, -10], steel, 0.7); line(g, [0, -16, 0, -10], steel, 0.7); line(g, [2, -16, 2, -10], steel, 0.7);
  if (S.pose === 'atk' || S.wa) { oval(g, 0, -22, 4, 2, '#8a5a2c'); line(g, [-4, -21, 4, -21], leaf, 0.9); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 43, 22, 43], white); face(g, [22, 43, 42, 43, 42, 47.4, 22, 47.4], '#8a5a2c');
  face(g, [31, 38.6, 33, 38.6, 33.6, 42.6, 32, 44, 30.4, 42.6], red); line(g, [22, 43.2, 42, 43.2], ink, 0.8);
});

hero('akua', function (g, S) {
  face(g, [15, 34, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 41, 14, 36, 18, 31, 13, 22, 15, 22, 34], '#c8a05a'); face(g, [44, 19, 47, 32, 44, 33, 42, 21], '#c8a05a');
  line(g, [18, 16, 17, 30], '#a8803c', 0.7); line(g, [20, 20, 19.6, 32], '#a8803c', 0.7);
  face(g, [32, 30.6, 45, 30.6, 44, 36, 41, 37, 39.6, 40, 37, 37.6, 34.6, 38.6, 33, 35.6], '#b8862c'); line(g, [34, 31.6, 37.6, 30.6, 41.6, 31.6], '#8a6020', 1.1);
  if (S.wa) { face(g, [19, 13, 21, 6.6, 25.6, 10.6, 31, 4.6, 36.4, 10.6, 41, 6.6, 43, 13, 31, 10.4], gold); dot(g, 31, 8.6, 1.2, '#3fd0c0'); }
}, function (g, S) {
  if (S.wa) {
    face(g, [22, 47, 7, 47, 8, 31, 11, 23, 17, 20, 21, 22, 16, 24.6, 17, 29, 13, 33, 22, 36], '#5aa8e0'); curve(g, 11, 24, 15, 21.6, 20, 22.6, white, 1.2);
    dot(g, 10, 29, 0.9, white); dot(g, 12.6, 38, 0.9, white); dot(g, 9.6, 43, 0.8, white); curve(g, 44, 46, 54, 44, 55, 34, '#5aa8e0', 2.2); dot(g, 55.4, 32, 1.2, white);
    return;
  }
  cape(g, '#2f7a5a');
}, function (g, S) {
  line(g, [0, 9, 0, -30], ink, 2.8); line(g, [0, 9, 0, -30], gold, 1.5);
  line(g, [-5, -30, 5, -30], gold, 1.8); face(g, [-6, -30, -5, -41, -3.6, -30], gold); face(g, [-1.2, -30, 0, -43, 1.2, -30], gold); face(g, [3.6, -30, 5, -41, 6, -30], gold);
  line(g, [-5, -37, -6.6, -35], gold, 1); line(g, [5, -37, 6.6, -35], gold, 1);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -28, 0, -36, 8, -28, sky, 1.2); }
  if (S.wa) { curve(g, -7, -20, -11, -27, -5, -33, sky, 1.2); curve(g, 7, -22, 11, -29, 5, -35, sky, 1.2); }
}, function (g) {
  chest(g, orange);
  for (var r = 0; r < 2; r++) for (var i = 0; i < 4; i++) curve(g, 23 + i * 5 + r * 2.5, 40 + r * 3.4, 25.5 + i * 5 + r * 2.5, 43 + r * 3.4, 28 + i * 5 + r * 2.5, 40 + r * 3.4, '#b85a1c', 0.7);
  belt(g, '#2f7a5a', gold);
});

hero('gonan', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 30, 7, 33, 3.4, 35, 7, 40, 6, 45, 11, 46, 20, 40, 14, 36, 18, 31, 13, 26, 17, 22, 14], '#1e1a20');
  var lens = S.wa ? white : '#e9f4ff';
  dot(g, 29.6, 24, 4.6, ink); dot(g, 29.6, 24, 3.6, lens); dot(g, 38.4, 24, 4.6, ink); dot(g, 38.4, 24, 3.6, lens);
  line(g, [33.4, 24, 34.8, 24], ink, 1); line(g, [25, 23.6, 19, 22.6], ink, 0.9);
  if (S.wa) { spark(g, 41, 21, 2.6, cream); curve(g, 33, 31, 36.6, 33.4, 40.6, 30.4, ink, 0.9); }
  else { line(g, [28, 22.4, 30, 21.6], white, 0.8); line(g, [37, 22.4, 39, 21.6], white, 0.8); }
}, function (g) {
  line(g, [20, 45, 10, 19], ink, 4.6); line(g, [20, 45, 10, 19], '#e8c64a', 3); line(g, [18, 40, 12, 24], '#3f8a4a', 1);
  dot(g, 9.4, 23, 1.6, '#3a3a48'); dot(g, 16.6, 42, 1.6, '#3a3a48');
}, function (g, S) {
  if (S.wa) al(g, 0.5, function (g) { dot(g, 0, -8, 8.6, yellow); });
  dot(g, 0, -8, 5.6, white); face(g, [-1.6, -10, 1.6, -10, 2.4, -7.4, 0, -5.6, -2.4, -7.4], ink);
  dot(g, -4, -5, 1, ink); dot(g, 4, -5, 1, ink); dot(g, 0, -12.6, 1, ink);
  if (S.wa) { line(g, [-8, -15, -11, -18], sky, 1.1); line(g, [8, -15, 11, -18], sky, 1.1); line(g, [0, -17.6, 0, -22], sky, 1.1); curve(g, -9, -3, -12, -8, -9, -13, sky, 1); }
  else if (S.pose === 'atk') { line(g, [-7, -3, -11, 0], cream, 1); line(g, [-7, -8, -12, -8], cream, 1); }
}, function (g) {
  chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 32, 44], white);
  face(g, [27, 38, 32, 40.6, 27, 43.4], red); face(g, [37, 38, 32, 40.6, 37, 43.4], red); dot(g, 32, 40.6, 1.2, '#8e1d22'); dot(g, 32, 45.6, 0.8, gold);
});

hero('saita', function (g, S) {
  bald(g, skin); curve(g, 36, 8, 40, 9, 42, 13, white, 1.2);
  if (S.wa) {
    line(g, [26, 20, 33, 22.6], ink, 1.6); line(g, [36.6, 22.6, 43.6, 20], ink, 1.6);
    line(g, [28, 27.6, 32.6, 28], '#a8806a', 0.8); line(g, [37, 28, 41.6, 27.6], '#a8806a', 0.8); line(g, [34, 31.6, 40, 31.6], ink, 1);
    line(g, [22, 18, 20, 24], '#a8806a', 0.7); line(g, [45, 17, 46, 22], '#a8806a', 0.7);
  }
}, function (g, S) {
  if (S.wa) { face(g, [23, 21, 10, 17, 12, 27, 7, 30, 11, 38, 7, 47, 22, 47], white); line(g, [12, 22, 14, 30], '#c8c8cc', 0.8); }
  else cape(g, white);
}, function (g, S) {
  if (S.wa) {
    fist(g, red, 1.6); line(g, [-6, -1.6, 6, -1.6], '#8e1d22', 1.2);
    line(g, [-10, -13, -14, -16], cream, 1.1); line(g, [10, -14, 14, -17], cream, 1.1); line(g, [0, -16, 0, -21], cream, 1.1); curve(g, -11, -6, -14, -10, -11, -15, cream, 0.9); curve(g, 11, -6, 14, -10, 11, -15, cream, 0.9);
    return;
  }
  face(g, [-5, -9, 5, -9, 6, 2, -6, 2], white); curve(g, -3.6, -9, 0, -14, 3.6, -9, silver, 1);
  line(g, [2, -8, 5, -19], leaf, 1.8); line(g, [0, -8, 1, -17], '#f4f8e8', 1.6);
}, function (g) {
  chest(g, yellow); line(g, [32, 40, 32, 44], '#b8962c', 0.8); face(g, [27, 38, 37, 38, 32, 41], white);
  face(g, [22, 44.4, 42, 44.4, 42, 46.4, 22, 46.4], ink); face(g, [30.4, 43.8, 33.6, 43.8, 33.6, 47, 30.4, 47], gold);
});

hero('doraeng', function (g, S) {
  oval(g, 31, 19, 15.6, 14, '#3f8fd8'); oval(g, 34, 23.6, 10.6, 9.4, white);
  dot(g, 30.6, 19.6, 2.3, white); dot(g, 36.4, 19.6, 2.3, white); dot(g, 31.4, 20, 0.9, ink); dot(g, 35.6, 20, 0.9, ink);
  dot(g, 33.6, 23, 1.6, red); line(g, [33.6, 24.4, 33.6, 29], ink, 0.6); curve(g, 28, 28, 33.6, 32, 40, 28, ink, 0.8);
  line(g, [25, 24, 29.6, 25], ink, 0.5); line(g, [25, 26.6, 29.6, 26.6], ink, 0.5); line(g, [38, 25, 43, 24], ink, 0.5); line(g, [38, 26.6, 43, 26.6], ink, 0.5);
  if (S.wa) {
    line(g, [22, 9, 22, 5.8], ink, 2); line(g, [22, 9, 22, 5.8], yellow, 1); line(g, [14.6, 5.8, 29.4, 5.8], ink, 2.6); line(g, [14.6, 5.8, 29.4, 5.8], yellow, 1.4);
    curve(g, 12, 9, 10, 7, 12, 5, cream, 0.8); curve(g, 32, 4.6, 34, 5.6, 33.6, 8, cream, 0.8);
  }
}, null, function (g, S) {
  oval(g, 0, -7, 6, 4.4, '#b8763c'); oval(g, 0, -8.2, 4.4, 2, '#d89a5a');
  dot(g, -1.6, -8.6, 0.5, ink); dot(g, 0, -9, 0.5, ink); dot(g, 1.6, -8.6, 0.5, ink);
  if (S.wa) { spark(g, 7, -14, 2, cream); spark(g, -6, -15, 1.4, cream); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#3f8fd8'); line(g, [22, 38.6, 42, 38.6], red, 1.8); dot(g, 32, 40.4, 1.9, gold); line(g, [32, 40.4, 32, 41.8], ink, 0.5);
  T.part(g, function (g) { g.moveTo(26, 42.6); g.lineTo(38, 42.6); g.quadraticCurveTo(38, 48.4, 32, 48.4); g.quadraticCurveTo(26, 48.4, 26, 42.6); }, white, { sd: 0.6, hl: 0.4, ln: 0.6 });
});

hero('elssa', function (g, S) {
  face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 18, 40, 12, 31, 11, 22, 13], '#f0e6c8'); face(g, [22, 13, 25, 20, 29, 12.6, 33, 16, 36, 11.6], '#f0e6c8');
  dot(g, 24, 9, 1.2, sky); line(g, [21.6, 9, 26.4, 9], white, 0.6); line(g, [24, 6.6, 24, 11.4], white, 0.6);
  if (S.wa) { spark(g, 12, 10, 1.6, white); spark(g, 50, 7, 1.6, white); dot(g, 52, 15, 0.8, white); dot(g, 11, 17, 0.8, white); }
}, function (g, S) {
  if (S.wa) {
    face(g, [20, 30, 9, 5, 16, 22], '#bfe8ff'); face(g, [44, 34, 53, 14, 47, 30], '#bfe8ff');
    al(g, 0.6, function (g) { face(g, [23, 24, 10, 26, 7, 47, 22, 47], '#bfe8ff'); }); dot(g, 11, 34, 0.8, white); dot(g, 13, 41, 0.8, white); dot(g, 16, 30, 0.7, white);
  }
  for (var i = 0; i < 5; i++) oval(g, 17 - i * 0.6, 22 + i * 5, 3.2, 3, '#f0e6c8', 0.3);
  dot(g, 14.4, 46, 1.4, sky);
}, function (g, S) {
  var k = S.wa ? 1.4 : 1;
  for (var i = 0; i < 3; i++) { g.save(); g.translate(0, -10); g.rotate(i * 1.047); line(g, [0, -7 * k, 0, 7 * k], ink, 2); line(g, [0, -7 * k, 0, 7 * k], white, 1); line(g, [-2, -5 * k, 0, -3 * k, 2, -5 * k], white, 0.7); line(g, [-2, 5 * k, 0, 3 * k, 2, 5 * k], white, 0.7); g.restore(); }
  dot(g, 0, -10, 1.5, sky);
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -21, 0.9, white); dot(g, 7, -22, 0.9, white); dot(g, 10, -5, 0.8, white); }
}, function (g) {
  face(g, [22, 38, 42, 38, 43, 47.4, 21, 47.4], '#6ac4e8'); line(g, [22, 38.6, 32, 42, 42, 38.6], white, 1);
  dot(g, 27, 44, 0.8, white); dot(g, 36, 45, 0.8, white); dot(g, 32, 46, 0.7, white);
});

hero('beida', function (g, S) {
  bald(g, '#e8e6de');
  oval(g, 34, 24, 10.4, 9.6, '#e8e6de');
  dot(g, 30.6, 23.6, S.wa ? 1.7 : 1.4, red); dot(g, 38.4, 23.6, S.wa ? 1.7 : 1.4, red); line(g, [28.6, 21.6, 32.6, 22.4], ink, 0.7); line(g, [36.4, 22.4, 40.4, 21.6], ink, 0.7);
  line(g, [33.6, 26.4, 33.6, 28.4], ink, 0.6); line(g, [35.4, 26.4, 35.4, 28.4], ink, 0.6); line(g, [31, 31.6, 38, 31.6], ink, 0.7);
  if (S.wa) {
    oval(g, 16.6, 8.6, 4.6, 3.4, '#3f8a4a', -0.3); dot(g, 18, 7.6, 0.8, yellow); line(g, [20.6, 9.6, 24, 11, 25.6, 9.6], red, 0.7); line(g, [24, 11, 25.6, 12.6], red, 0.7);
    line(g, [25, 6, 22, 5], '#8a8a80', 0.6); line(g, [39, 7, 41, 5.4], '#8a8a80', 0.6);
  }
}, function (g, S) {
  cape(g, '#16161e');
  if (S.wa) { curve(g, 21, 42, 4, 38, 11, 22, ink, 4.6); curve(g, 21, 42, 4, 38, 11, 22, '#3f8a4a', 3); curve(g, 11, 22, 13, 14, 15, 10, ink, 4.6); curve(g, 11, 22, 13, 14, 15, 10, '#3f8a4a', 3); line(g, [10, 30, 13, 31], '#7ac45a', 0.8); line(g, [10.6, 24, 13.6, 24.6], '#7ac45a', 0.8); return; }
  curve(g, 8, 40, 14, 28, 22, 34, ink, 3); curve(g, 8, 40, 14, 28, 22, 34, '#3f8a4a', 1.6); dot(g, 22.6, 34, 1.6, '#3f8a4a'); dot(g, 23.2, 33.6, 0.4, yellow);
}, function (g, S) {
  var hot = S.pose === 'atk' || S.wa;
  line(g, [0, 5, 2, -20], ink, 2.2); line(g, [0, 5, 2, -20], '#e8e0c8', 1.1);
  al(g, 0.55, function (g) { dot(g, 2, -21, hot ? 4.6 : 2.6, leaf); }); dot(g, 2, -21, 1.4, '#b8f09a');
  if (hot) { line(g, [2, -21, 7, -29], '#7ac45a', 1.4); line(g, [2, -21, -3, -30], '#7ac45a', 1.2); }
}, function (g) {
  face(g, [22, 38, 42, 38, 42, 47, 22, 47], '#16161e'); line(g, [28, 38, 32, 44, 36, 38], '#3a3a48', 1.2);
});
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', teal = '#2f8a6a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function belt(g, c, b) { face(g, [22, 44, 42, 44, 42, 47.4, 22, 47.4], c); if (b) face(g, [30.4, 43.6, 33.6, 43.6, 33.6, 47.6, 30.4, 47.6], b); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }

function al(g, a, f) { g.save(); g.globalAlpha = a; f(g); g.restore(); }
function mask(g, c) { oval(g, 31, 20, 15.4, 14.6, c); }

function cowl(g, c) { face(g, [16, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 30, 42, 30, 42, 26, 24, 26, 24, 30], c); }
function slits(g, c) { face(g, [26, 22.6, 32, 24, 31.4, 26, 26.6, 25.6], c); face(g, [36, 24, 42, 22.6, 41.4, 25.6, 36.6, 26], c); }

function helm(g, c) { face(g, [16, 27, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 21, 42, 19.6, 31, 18, 24, 19.6, 23, 27], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function spark(g, x, y, r, c) { line(g, [x - r, y, x + r, y], c, 0.9); line(g, [x, y - r, x, y + r], c, 0.9); }
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -6 - 3 * k, -2.4 * k, -6 + k], ink, 0.6); line(g, [0, -6 - 3.6 * k, 0, -6 + k], ink, 0.6); line(g, [2.4 * k, -6 - 3 * k, 2.4 * k, -6 + k], ink, 0.6); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}

function round(g, rim, c) {
  oval(g, 0, -8, 9.4, 9.4, rim); oval(g, 0, -8, 7, 7, c);
  dot(g, -8, -8, 0.6, ink); dot(g, 8, -8, 0.6, ink); dot(g, 0, -16, 0.6, ink); dot(g, 0, 0, 0.6, ink);
  curve(g, -4.6, -10.6, -2, -13.6, 2.6, -13, white, 0.9);
}

function bigwing(g, c, hi, up) {
  face(g, [21, 25, 9, 12, 2, up ? 2 : 8, 5, 16, 1, 17, 6, 24, 2, 27, 8, 32, 5, 36, 13, 38, 21, 35], c);
  line(g, [19, 26, 7, 14], hi, 0.9); line(g, [19, 29, 5, 22], hi, 0.9); line(g, [19, 32, 7, 30], hi, 0.9); line(g, [19, 34.6, 10, 35.6], hi, 0.8);
}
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


hero('bucky', function (g, S) {
  if (S.wa) {
    face(g, [15, 24, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 21, 24], '#3a2d26'); oval(g, 13.6, 15, 3.4, 3.8, '#3a2d26');
    for (var i = 0; i < 5; i++) dot(g, 33 + i * 2.2, 33.2 + (i % 2) * 0.9, 0.5, '#3a2d26');
    return;
  }
  face(g, [15, 33, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 36, 19, 33, 13, 22, 15, 22, 33], '#3a2d26');
  face(g, [29, 27.4, 45.6, 27.4, 45, 33, 41, 36, 33, 36, 29.4, 33], black); line(g, [34, 30, 34, 34], '#4a4a58', 0.7); line(g, [37, 30, 37, 34.6], '#4a4a58', 0.7); line(g, [40, 30, 40, 34], '#4a4a58', 0.7);
}, function (g, S) {
  if (S.wa) { face(g, [23, 29, 11, 30, 8, 47, 22, 47], '#2f4f9a'); line(g, [12, 33, 10, 46], '#1c3566', 0.9); return; }
  line(g, [20, 44, 7, 9], ink, 3.4); line(g, [20, 44, 7, 9], '#4a4a58', 1.8); line(g, [9.6, 22, 12.6, 14], black, 2.6); line(g, [16, 37, 19.4, 36], '#7a4a2c', 2);
}, function (g, S) {
  var m = S.wa ? '#2a2a34' : silver, s = S.wa ? gold : steel;
  face(g, [-3.4, 5, -3, -5, 3, -5, 3.4, 5], m); line(g, [-3.2, 1.6, 3.2, 1.6], s, 0.8); line(g, [-3, -2, 3, -2], s, 0.8);
  oval(g, 0, -9, 5, 4.8, m); line(g, [-2.4, -12.4, -2.4, -7.4], s, 0.7); line(g, [0, -13, 0, -7.4], s, 0.7); line(g, [2.4, -12.4, 2.4, -7.4], s, 0.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -15, -10, -19], cream, 1); line(g, [7, -15, 10, -19], cream, 1); }
}, function (g, S) { chest(g, S.wa ? '#26365e' : '#22222c'); line(g, [24, 38, 40, 46], S.wa ? gold : '#4a4a58', 1); line(g, [26, 38, 26, 47], '#4a4a58', 0.8); dot(g, 33, 42.6, 1, silver); belt(g, '#3a2d26', silver); });

hero('redg', function (g, S) {
  helm(g, red); face(g, [27, 6.4, 35, 6.4, 37, 12, 25, 12], '#a8221c'); line(g, [24, 19.6, 31, 18, 42, 19.6], S.wa ? gold : white, 1.2);
  face(g, [29, 29, 46, 29, 46, 35, 43.6, 37, 42, 40, 39.6, 38.6, 37.6, 41.6, 35.6, 38.6, 33, 39.6, 32, 36, 29.6, 34], '#5a3a26'); line(g, [33, 30.8, 37, 29.6, 41, 30.8], '#3a2416', 1.2);
  if (S.wa) { line(g, [36, 33, 37.6, 39], '#c8c8cc', 1); line(g, [41, 33, 41.6, 37], '#c8c8cc', 0.9); }
}, function (g, S) {
  if (!S.wa) return;
  cape(g, '#a8221c'); face(g, [24, 32, 14, 30, 8, 34, 12, 36, 9, 39, 16, 39, 23, 38], white);
}, function (g, S) {
  round(g, silver, red); line(g, [-3.6, -4.6, 2, -10.6], '#8e1d22', 0.8); line(g, [1.6, -3.6, 4.6, -7], '#8e1d22', 0.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-10, -17, -13, -20], cream, 1); line(g, [10, -17, 13, -20], cream, 1); line(g, [0, -19, 0, -23], cream, 1); }
}, function (g) { chest(g, red); face(g, [22, 38, 25.4, 38, 26.4, 47, 22, 47], '#7a1c20'); face(g, [42, 38, 38.6, 38, 37.6, 47, 42, 47], '#7a1c20'); line(g, [22, 45.4, 42, 45.4], white, 1.4); face(g, [30.4, 43.8, 33.6, 43.8, 33.6, 47, 30.4, 47], gold); });

hero('wolvie', function (g, S) {
  if (S.wa) {
    cowl(g, yellow); face(g, [17, 16, 8, 3.6, 25, 8], black); face(g, [45, 16, 55, 3.6, 37, 8], black);
    face(g, [24.4, 20.6, 33, 23.4, 32.4, 27, 25, 27], black); face(g, [35, 23.4, 43.6, 20.6, 43, 27, 35.6, 27], black); slits(g, white);
    face(g, [33, 30, 41, 30, 40.4, 32.6, 33.6, 32.6], white); line(g, [35.6, 30.2, 35.6, 32.4], ink, 0.5); line(g, [38.4, 30.2, 38.4, 32.4], ink, 0.5);
    return;
  }
  face(g, [15, 22, 8, 4, 20, 10, 24, 5, 31, 9, 38, 5, 42, 10, 54, 4, 47, 22, 41, 15, 31, 14, 21, 15], '#22222c');
  face(g, [39, 26, 46, 24, 45, 34, 40, 35], '#22222c'); face(g, [17, 24, 21, 24, 22, 33, 18, 34], '#22222c');
  line(g, [26.6, 20.6, 33, 22.6], ink, 1.5); line(g, [36.6, 22.6, 43, 20.6], ink, 1.5);
}, null, function (g, S) {
  var hot = S.wa, c = hot ? '#ffb04a' : silver;
  oval(g, 0, -3, 4.6, 4.6, blue); line(g, [-4.4, -1, 4.4, -1], yellow, 1.2);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2.6, -6, i * 3.8, -26], ink, 2.4); line(g, [i * 2.6, -6, i * 3.8, -26], c, 1.3); if (hot) line(g, [i * 2.6, -7, i * 3.7, -24], cream, 0.5); }
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -20, -10, -24], cream, 0.9); line(g, [7, -20, 10, -24], cream, 0.9); }
}, function (g) {
  chest(g, yellow); face(g, [22, 38, 27, 38, 30, 47, 22, 47], blue); face(g, [42, 38, 37, 38, 34, 47, 42, 47], blue);
  line(g, [22, 40, 25, 40.6], black, 1); line(g, [22, 42.4, 24.6, 43], black, 1); line(g, [42, 40, 39, 40.6], black, 1); line(g, [42, 42.4, 39.4, 43], black, 1); belt(g, red, silver);
});


hero('cassie', function (g, S) {
  face(g, [15, 22, 9, 26, 8, 36, 12.6, 35, 14, 28, 18, 24], '#6a4a30');
  helm(g, purple); face(g, [27, 6.4, 35, 6.4, 36, 10, 26, 10], '#3a2a5a');
  line(g, [24, 7, 19, 3.6], ink, 1.2); dot(g, 19, 3.6, 1.3, silver); line(g, [38, 7, 43, 3.6], ink, 1.2); dot(g, 43, 3.6, 1.3, silver);
  al(g, S.wa ? 0.7 : 0.45, function (g) { face(g, [24.6, 20.6, 45.4, 20.6, 44.6, 27, 25.4, 27], S.wa ? red : pink); });
  line(g, [27, 22, 33, 22], white, 0.7); dot(g, 19.6, 22, 2, silver);
  if (S.wa) { spark(g, 16, 3, 1.6, cream); spark(g, 46, 3, 1.6, cream); }
}, function (g, S) {
  if (!S.wa) return;
  al(g, 0.7, function (g) { oval(g, 9, 21, 9, 4.2, '#dfe8f4', 0.6); oval(g, 9, 31, 8, 3.6, '#dfe8f4', -0.2); });
  line(g, [17, 26, 4, 17], steel, 0.6); line(g, [16, 30, 3, 32], steel, 0.6);
}, function (g, S) {
  if (S.wa) {
    fist(g, purple, 1.9); line(g, [-8, -1.6, 8, -1.6], black, 1.6);
    line(g, [-11, -15, -14, -19], cream, 1); line(g, [11, -15, 14, -19], cream, 1); line(g, [0, -17, 0, -22], cream, 1);
    return;
  }
  oval(g, 0, -2, 4.6, 2.6, purple);
  dot(g, 0, -6.6, 1.7, ink); dot(g, 2.6, -7.2, 1.3, ink); dot(g, -2.8, -6.4, 2.1, ink);
  line(g, [3.4, -8, 5.4, -10.6], ink, 0.5); line(g, [3.4, -8, 6, -8.6], ink, 0.5); line(g, [-1, -5.6, -2, -3.6], ink, 0.5); line(g, [0.6, -5.4, 0.6, -3.4], ink, 0.5); line(g, [2, -6, 3.4, -4], ink, 0.5);
}, function (g) { chest(g, purple); face(g, [28, 38, 36, 38, 34, 47, 30, 47], black); line(g, [22, 43, 28, 42], silver, 1); line(g, [36, 42, 42, 43], silver, 1); line(g, [24, 38.6, 27, 40], red, 1.2); line(g, [40, 38.6, 37, 40], red, 1.2); });

hero('dpool', function (g, S) {
  mask(g, red); curve(g, 32, 6, 34, 20, 32, 34, '#8e1d22', 0.6);
  oval(g, 28, 24, 4.4, 5.6, black, -0.3); oval(g, 39, 24, 4.4, 5.6, black, 0.3);
  if (S.wa) line(g, [26.4, 25.2, 30, 25.6], white, 1.3); else face(g, [26, 23, 30, 24.4, 29.4, 26.6, 26.4, 26], white);
  face(g, [37, 24.4, 41, 23, 40.6, 26, 37.6, 26.6], white);
}, function (g, S) {
  var c = S.wa ? black : silver;
  line(g, [20, 40, 9, 12], ink, 2.6); line(g, [20, 40, 9, 12], c, 1.2); if (!S.wa) line(g, [10, 17, 14, 15], black, 2);
  line(g, [12, 42, 21, 12], ink, 2.6); line(g, [12, 42, 21, 12], c, 1.2); if (!S.wa) line(g, [18, 16, 22, 17], black, 2);
}, function (g, S) {
  if (S.wa) {
    for (var i = -1; i <= 1; i += 2) { g.save(); g.rotate(i * 0.46); blade(g, silver, 27, 1.3); line(g, [-3, -1, 3, -1], black, 2.4); line(g, [0, 4, 0, 0], red, 1.6); g.restore(); }
    face(g, [5, -25, 16, -25, 16, -17, 5, -17], yellow); line(g, [7, -22.6, 14, -22.6], ink, 0.6); line(g, [7, -20, 11.6, -20], ink, 0.6);
    return;
  }
  T.part(g, function (g) { g.moveTo(-8, -20); g.lineTo(8, -20); g.lineTo(8, -8); g.lineTo(1, -8); g.lineTo(-2, -3); g.lineTo(-2, -8); g.lineTo(-8, -8); g.closePath(); }, white, { sd: 0.5, hl: 0.3, ln: 0.6 });
  dot(g, -4, -14, 1, ink); dot(g, 0, -14, 1, ink); dot(g, 4, -14, 1, ink);
}, function (g) {
  chest(g, red); face(g, [22, 38, 27, 38, 29, 47, 22, 47], black); face(g, [42, 38, 37, 38, 35, 47, 42, 47], black);
  belt(g, '#5a4a3a', silver); face(g, [24, 43, 27.6, 43, 27.6, 47.6, 24, 47.6], '#3a2d26'); face(g, [36.4, 43, 40, 43, 40, 47.6, 36.4, 47.6], '#3a2d26');
});

hero('walker', function (g, S) {
  face(g, [15, 27, 14, 33, 20, 33, 21, 27], '#d9b25c');
  helm(g, '#2a2a34'); line(g, [24, 19.6, 31, 18, 42, 19.6], red, 1.6); line(g, [18, 12, 31, 7.6, 44, 12], '#4a4a58', 0.8);
  line(g, [22, 27, 30, 35], '#2a2a34', 1.2);
  if (S.wa) {
    face(g, [24, 20.6, 45.4, 20.6, 44.6, 26.8, 25, 26.8], '#3a1c20'); line(g, [27, 22.4, 33, 22.4], '#ff7a6a', 0.9); line(g, [37, 22.4, 42, 22.4], '#ff7a6a', 0.9);
    line(g, [33, 31.6, 40, 30.6], ink, 1);
  }
}, null, function (g, S) {
  face(g, [-8.6, -17, 8.6, -17, 8.6, -4, 0, 4, -8.6, -4], silver); face(g, [-6.6, -15, 6.6, -15, 6.6, -5, 0, 1.4, -6.6, -5], black);
  face(g, [-6.6, -15, 6.6, -15, 6.6, -10.6, -6.6, -10.6], red); line(g, [-6.4, -9, 6.4, -9], white, 1.4);
  dot(g, -7.6, -15.8, 0.6, ink); dot(g, 7.6, -15.8, 0.6, ink); dot(g, 0, 2.4, 0.6, ink);
  if (S.wa) { line(g, [-8.6, -17, 8.6, -17], '#ffb04a', 1.3); line(g, [8.6, -17, 8.6, -4, 0, 4], '#ffb04a', 1.1); line(g, [11, -19, 14, -22], cream, 1); line(g, [0, -20, 0, -24], cream, 1); }
  else if (S.pose === 'atk') { line(g, [11, -19, 14, -22], cream, 1); line(g, [-11, -19, -14, -22], cream, 1); }
}, function (g) { chest(g, black); line(g, [22, 42, 42, 42], red, 1.6); line(g, [22, 44.6, 42, 44.6], white, 1.2); line(g, [25, 38, 30, 47], '#7a4a2c', 1.6); dot(g, 27.4, 42, 0.9, silver); });


hero('sam', function (g, S) {
  if (S.wa) { helm(g, blue); line(g, [24, 19.6, 31, 18, 42, 19.6], white, 1.2); face(g, [16, 16, 16, 27, 23, 27, 23, 20], white); }
  else hair(g, '#22222c');
  face(g, [25, 21.4, 45, 21.4, 44, 26.4, 26, 26.4], red); line(g, [25, 22, 17, 21], ink, 1.1); line(g, [28, 22.8, 34, 22.8], '#ffb0a0', 0.8); line(g, [35.6, 21.6, 35.6, 26.2], '#8e1d22', 0.7);
}, function (g, S) {
  if (S.wa) { bigwing(g, white, blue, 1); face(g, [44, 27, 54, 14, 62, 6, 59, 16, 63, 18, 58, 25, 61, 28, 54, 33, 46, 33], white); line(g, [47, 29, 58, 15], blue, 0.9); line(g, [5, 16, 2, 4], red, 1.2); }
  else bigwing(g, '#8a8f9e', '#c8322c', 0);
}, function (g, S) {
  if (S.wa) { round(g, blue, silver); if (S.pose === 'atk') { line(g, [-10, -17, -13, -20], cream, 1); line(g, [10, -17, 13, -20], cream, 1); } return; }
  face(g, [-7, -11, 0, -15, 7, -11, 0, -8], red); face(g, [-11, -9.6, -6, -11.6, -6, -9], silver); face(g, [11, -9.6, 6, -11.6, 6, -9], silver); dot(g, 0, -11.6, 1.2, sky);
  line(g, [0, -8, 0, -3], steel, 0.6); if (S.pose === 'atk') line(g, [0, -15, 0, -21], sky, 1);
}, function (g, S) {
  if (S.wa) { chest(g, white); face(g, [22, 38, 42, 38, 32, 44], blue); line(g, [22, 45.6, 42, 45.6], red, 1.4); return; }
  chest(g, '#5a5f6e'); face(g, [22, 38, 27, 38, 29, 47, 22, 47], '#c8322c'); face(g, [42, 38, 37, 38, 35, 47, 42, 47], '#c8322c'); line(g, [27, 38, 32, 43, 37, 38], black, 1.2); dot(g, 32, 43.4, 1, silver);
});

hero('joaquin', function (g, S) {
  hair(g, '#22222c'); face(g, [25, 21.4, 45, 21.4, 44, 26.4, 26, 26.4], leaf); line(g, [25, 22, 17, 21], ink, 1.1); line(g, [28, 22.8, 34, 22.8], white, 0.8);
  dot(g, 19.6, 24, 2, '#4a4a58'); line(g, [20, 26, 26, 31.6, 32, 32], '#4a4a58', 0.9); dot(g, 32.6, 32, 0.9, red);
  if (S.wa) { line(g, [20, 22, 16, 13], steel, 0.9); dot(g, 16, 12.6, 1, red); }
}, function (g, S) {
  face(g, [21, 24, 3, 9, 7, 21, 1, 22, 11, 31, 21, 33], green); line(g, [19, 25.6, 5, 12], red, 1); line(g, [19, 29.6, 5, 22.8], red, 0.8);
  face(g, [14.6, 33, 19.4, 33, 18.6, 38.4, 15.4, 38.4], '#4a4a58');
  if (S.wa) { face(g, [14.6, 38.4, 17, 47.4, 19.4, 38.4], orange); face(g, [16, 38.4, 17, 43.6, 18, 38.4], yellow); line(g, [3, 9, 1.4, 3], leaf, 1.2); }
}, function (g, S) {
  function bird(y) { face(g, [-6, y, 0, y - 3.4, 6, y, 0, y + 3], red); face(g, [-10, y + 1, -6, y - 0.6, -6, y + 1.8], silver); face(g, [10, y + 1, 6, y - 0.6, 6, y + 1.8], silver); dot(g, 0, y, 1.2, sky); }
  bird(-10); line(g, [0, -7, 0, -3], steel, 0.6);
  if (S.wa) { face(g, [-6, -21, 0, -24.4, 6, -21, 0, -18], red); dot(g, 0, -21, 1.2, sky); line(g, [0, -18, 0, -13.4], sky, 1); }
  else if (S.pose === 'atk') line(g, [0, -13.4, 0, -19], sky, 1);
}, function (g) { chest(g, green); line(g, [25, 38, 32, 43.4, 39, 38], '#22222c', 1.4); face(g, [30.4, 42, 33.6, 42, 33.6, 45, 30.4, 45], silver); line(g, [22, 46, 42, 46], red, 1.4); });

hero('johnny', function (g, S) {
  if (S.wa) {
    face(g, [14, 30, 9, 16, 15, 18, 13, 6, 20, 11, 22, 1.6, 27, 8, 31, 1.2, 35, 8, 41, 1.6, 43, 11, 50, 6, 48, 18, 53, 16, 48, 30, 40, 35, 31, 36, 22, 35], orange);
    oval(g, 32.6, 22.4, 11.4, 10.6, yellow); slits(g, white); curve(g, 32, 30, 36, 32.4, 40, 30, orange, 1.1);
    dot(g, 9, 6, 1, yellow); dot(g, 54, 9, 1, yellow);
    return;
  }
  face(g, [15, 20, 13, 9, 19, 12, 20, 2, 26, 9, 31, 1.2, 35, 8, 41, 2, 43, 12, 49, 8, 47, 20, 40, 14, 31, 13, 22, 14], orange);
  face(g, [20, 16, 22, 9, 27, 13, 31, 5, 35, 12, 40, 9, 42, 16, 31, 13], yellow);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [23, 24, 12, 20, 3, 12, 7, 24, 1, 28, 8, 34, 3, 42, 12, 41, 22, 47], orange); face(g, [22, 28, 13, 26, 9, 32, 14, 37, 21, 42], yellow);
}, function (g, S) {
  var k = S.wa ? 1.35 : 1;
  flame(g, 0, -4, k, orange, yellow);
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -20, 1, yellow); dot(g, 7, -22, 1, yellow); dot(g, 1, -26, 1.1, cream); }
}, function (g, S) {
  if (S.wa) { chest(g, orange); line(g, [25, 39, 28, 43, 26, 47], yellow, 1); line(g, [38, 39, 35, 43, 37, 47], yellow, 1); line(g, [32, 38, 32, 42], yellow, 0.9); return; }
  chest(g, blue); face(g, [26, 38, 38, 38, 32, 42.6], white); belt(g, black, 0);
});


hero('namor', function (g, S) {
  hair(g, '#22222c'); face(g, [27, 13, 31, 18.6, 35, 13], '#22222c'); face(g, [17, 22, 11, 17, 17, 27.6], skin); dot(g, 17.4, 28.6, 1.3, '#3fd0c0');
  line(g, [27, 21.4, 33, 22.8], ink, 1.1); line(g, [36.6, 22.8, 42.6, 21.4], ink, 1.1);
  if (S.wa) {
    face(g, [18, 12, 7.6, 4, 14, 6, 15, 3.4, 21, 6.6, 24, 3.4, 28, 8], '#2fa88a'); line(g, [17, 10, 10, 5.4], gold, 0.8); line(g, [21, 8.6, 16.6, 5], gold, 0.8);
    face(g, [17, 11, 44, 11, 45, 15.6, 17, 15.6], gold); face(g, [42, 10.6, 50, 5.6, 55, 9, 53, 13, 46, 15.6], gold); dot(g, 50.6, 9.4, 0.9, red); line(g, [49, 12.6, 53.6, 11.4], '#b8862c', 0.7);
    dot(g, 24, 13.2, 1.1, '#3fd0c0'); dot(g, 31, 13.2, 1.1, '#3fd0c0'); dot(g, 38, 13.2, 1.1, '#3fd0c0');
  }
}, function (g, S) {
  if (!S.wa) return;
  face(g, [23, 23, 11, 24, 5, 34, 9, 35, 4, 42, 10, 42, 7, 47, 22, 47], '#2fa88a'); line(g, [13, 28, 9, 34], gold, 0.8); line(g, [16, 34, 11, 41], gold, 0.8); line(g, [19, 40, 15, 46], gold, 0.8);
}, function (g, S) {
  staff(g, gold, 28); face(g, [-3, -28, -1.6, -36, 0, -42, 1.6, -36, 3, -28], '#3fd0c0'); line(g, [-4.4, -28, 4.4, -28], gold, 2); dot(g, 0, -24, 1.1, white); dot(g, 0, -20.6, 0.9, white);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -27, 0, -36, 8, -27, sky, 1.3); curve(g, -6, -20, -10, -26, -5, -31, sky, 1); }
}, function (g) {
  chest(g, skin); face(g, [23, 38, 41, 38, 38, 42.6, 32, 44.4, 26, 42.6], gold); dot(g, 28, 40.2, 1, '#3fd0c0'); dot(g, 32, 41.6, 1.2, '#3fd0c0'); dot(g, 36, 40.2, 1, '#3fd0c0');
  belt(g, teal, gold);
});

hero('namora', function (g, S) {
  face(g, [16, 20, 13, 38, 17.6, 39, 20, 22], '#22222c'); dot(g, 15.6, 33, 1.5, gold); hair(g, '#22222c');
  if (S.wa) {
    face(g, [18, 13, 7, 8, 14, 10, 10, 3.6, 19, 7, 20, 3.4, 26, 7, 31, 3, 36, 7, 42, 3.4, 43, 7, 52, 3.6, 48, 10, 56, 8, 44, 13, 31, 10], '#3f9a8a');
    dot(g, 8, 8, 1.1, '#9af0e0'); dot(g, 10.6, 4.2, 1.1, '#9af0e0'); dot(g, 20, 4, 1.1, '#9af0e0'); dot(g, 31, 3.6, 1.1, '#9af0e0'); dot(g, 42, 4, 1.1, '#9af0e0'); dot(g, 51.4, 4.2, 1.1, '#9af0e0'); dot(g, 55, 8, 1.1, '#9af0e0');
  } else {
    face(g, [18, 13, 12, 5, 20, 8, 22, 3.6, 28, 7.6, 31, 3.4, 34, 7.6, 40, 3.6, 42, 8, 50, 5, 44, 13, 31, 10], '#3f9a8a');
    face(g, [29, 27.4, 45.6, 27.4, 45, 32.6, 41, 35.6, 33, 35.6, 29.4, 32.6], '#2f7a6e'); line(g, [33, 31, 42, 31], '#9af0e0', 0.8); dot(g, 37.4, 28.8, 0.8, white);
  }
  dot(g, 31, 10.6, 2, gold); dot(g, 22, 11.4, 1.2, gold); dot(g, 40, 11.4, 1.2, gold);
  line(g, [19, 9, 15, 5], white, 0.7); line(g, [43, 9, 47, 5], white, 0.7);
}, function (g, S) {
  face(g, [22, 26, 12, 24, 5, 30, 11, 32, 6, 39, 13, 39, 21, 45], '#3f9a8a'); line(g, [19, 29, 9, 29], '#1c4a4a', 0.8); line(g, [19, 34, 10, 36], '#1c4a4a', 0.8);
  if (S.wa) { line(g, [12, 24, 5, 30], '#9af0e0', 1); line(g, [11, 32, 6, 39], '#9af0e0', 1); }
}, function (g, S) {
  staff(g, brown, 28); face(g, [-3.4, -28, -2, -37, 0, -42, 2, -37, 3.4, -28, 0, -25.6], '#3fd0c0'); line(g, [-4, -25.6, 4, -25.6], gold, 1.6); line(g, [0, -21, 0, -15], '#3f9a8a', 2);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -28, 0, -40], white, 0.7); curve(g, -7, -24, -11, -32, -4, -38, sky, 1.2); curve(g, 7, -26, 11, -34, 4, -40, sky, 1.2); }
}, function (g) { chest(g, '#1c4a4a'); face(g, [24, 38, 40, 38, 37, 41.6, 27, 41.6], gold); line(g, [26, 43.4, 32, 46, 38, 43.4], gold, 1.2); dot(g, 32, 39.8, 1.2, '#3fd0c0'); });

hero('thing', function (g, S) {
  var k = S.wa ? '#ffd24a' : '#8a4a24';
  oval(g, 31, 19, 15.6, 14.4, '#c8743c');
  line(g, [20, 12, 26, 16], k, 0.9); line(g, [26, 16, 24, 22], k, 0.9); line(g, [36, 8, 34, 14, 40, 17], k, 0.9); line(g, [18, 24, 23, 27], k, 0.9); line(g, [42, 26, 45, 21], k, 0.9); line(g, [28, 6, 31, 11], k, 0.9);
  if (S.wa) face(g, [24, 17, 34, 20, 45, 17, 44, 22.4, 25, 22.4], '#8a4a24'); else face(g, [24, 18.6, 45, 18.6, 44, 22.4, 25, 22.4], '#8a4a24');
  dot(g, 30.6, 24.8, 1.6, white); dot(g, 38.4, 24.8, 1.6, white); dot(g, 30.8, 25, 0.8, blue); dot(g, 38.6, 25, 0.8, blue);
  if (S.wa) { face(g, [31, 29.6, 41, 29.6, 40.4, 32.6, 31.6, 32.6], white); line(g, [34, 29.8, 34, 32.4], ink, 0.5); line(g, [37, 29.8, 37, 32.4], ink, 0.5); }
  else line(g, [31, 31, 40, 31], '#8a4a24', 1.2);
}, function (g, S) {
  var k = S.wa ? '#ffd24a' : '#8a4a24';
  face(g, [23, 32, 14, 31, 8, 36, 7, 43, 11, 47, 22, 47], '#c8743c'); line(g, [11, 35, 15, 39, 11, 44], k, 0.9); line(g, [18, 33, 17, 37], k, 0.8);
  face(g, [41, 34, 50, 33, 55, 38, 55, 44, 52, 47, 42, 47], '#c8743c'); line(g, [48, 36, 51, 40, 48, 45], k, 0.9);
}, function (g, S) {
  var k = S.wa ? '#ffd24a' : '#8a4a24';
  oval(g, 0, -7, 8, 7.6, '#c8743c'); line(g, [-4.6, -13, -3.6, -6], k, 0.9); line(g, [0, -14, 0, -6.4], k, 0.9); line(g, [4.4, -13, 3.6, -6], k, 0.9); line(g, [-7, -5, 7, -5], k, 0.9);
  if (S.wa) { face(g, [-11, -15, -8, -18, -7, -14], '#c8743c'); face(g, [9, -17, 12, -18, 11, -14], '#c8743c'); face(g, [-1, -20, 2, -21, 1, -17.6], '#c8743c'); }
  if (S.pose === 'atk' || S.wa) { line(g, [-10, -10, -14, -12], cream, 1); line(g, [10, -11, 14, -13], cream, 1); }
}, function (g, S) { chest(g, '#c8743c'); line(g, [26, 38, 28, 42, 25, 44], S.wa ? '#ffd24a' : '#8a4a24', 0.9); line(g, [37, 38, 35, 41, 38, 44], S.wa ? '#ffd24a' : '#8a4a24', 0.9); belt(g, blue, 0); line(g, [22, 44.2, 42, 44.2], white, 1); });


hero('mbaku', function (g, S) {
  hair(g, '#22222c');
  if (S.wa) {
    face(g, [19, 11, 24, 5, 31, 3.4, 39, 5, 45, 11, 46.6, 26, 42, 34, 34, 36.6, 25, 34, 20, 26], '#8a6a3c');
    face(g, [22, 16, 33, 19, 46, 16, 45.6, 20.6, 33, 22.6, 22.6, 20.6], '#5a4020');
    oval(g, 29.6, 24.6, 2.8, 2, ink); oval(g, 39.4, 24.6, 2.8, 2, ink); dot(g, 33.6, 28.6, 0.7, ink); dot(g, 36.4, 28.6, 0.7, ink);
    face(g, [27, 30.6, 29, 33, 31, 30.6, 33, 33, 35, 30.6, 37, 33, 39, 30.6, 41, 33, 43, 30.6, 43, 34, 27, 34], white);
    face(g, [19, 11, 17, 5, 22, 7.6, 24, 3.4, 28, 6, 31, 3, 35, 6, 39, 3.4, 41, 7.6, 46, 5, 45, 11, 31, 8.6], white);
    return;
  }
  face(g, [20, 13.6, 21, 6, 27, 3.4, 36, 3.4, 42, 6, 43, 13.6, 31, 11.6], '#8a6a3c'); oval(g, 27, 8, 2.2, 1.6, ink); oval(g, 36.6, 8, 2.2, 1.6, ink);
  line(g, [26, 12, 28, 10.6, 30, 12, 32, 10.6, 34, 12, 36, 10.6, 38, 12], white, 0.9);
  face(g, [34.6, 32.6, 42, 32.6, 41, 36.6, 38.4, 38, 35.6, 36.6], '#22222c');
}, function (g) {
  face(g, [23, 30, 13, 28, 6, 33, 10, 36, 4, 41, 10, 43, 7, 47, 22, 47], white); line(g, [12, 32, 15, 36], '#c8c0b0', 0.8); line(g, [10, 40, 14, 43], '#c8c0b0', 0.8);
  face(g, [41, 32, 50, 30, 56, 35, 52, 38, 57, 43, 52, 44, 54, 47, 42, 47], white); line(g, [49, 34, 47, 38], '#c8c0b0', 0.8);
}, function (g, S) {
  staff(g, '#8a6a3c', 25); oval(g, 0, -29, 4.4, 5.8, '#8a6a3c'); line(g, [-4, -25.6, 4, -25.6], white, 1.3); line(g, [-3.6, -32.6, 3.6, -32.6], white, 1.1); line(g, [-2.6, -10, 2.6, -10], white, 1.2);
  if (S.wa) { face(g, [-2.4, -34, 0, -43, 2.4, -34], silver); line(g, [5, -38, 8, -42], cream, 0.9); line(g, [-5, -38, -8, -42], cream, 0.9); }
  else if (S.pose === 'atk') { line(g, [6, -32, 9, -36], cream, 0.9); line(g, [-6, -32, -9, -36], cream, 0.9); }
}, function (g) { chest(g, '#3a2d26'); face(g, [22, 38, 42, 38, 40, 41, 24, 41], white); line(g, [25, 42, 39, 47], '#8a6a3c', 1.4); line(g, [39, 42, 25, 47], '#8a6a3c', 1.4); belt(g, '#5a4020', 0); });

hero('shuri', function (g, S) {
  if (S.wa) {
    face(g, [20, 10, 17, 3.4, 26, 6], black); face(g, [42, 10, 45, 3.4, 36, 6], black); mask(g, black);
    face(g, [25, 22.6, 32, 24.4, 31, 27, 26, 26.4], silver); face(g, [36, 24.4, 43, 22.6, 42, 26.4, 37, 27], silver);
    dot(g, 24, 15, 0.7, gold); dot(g, 27.6, 13.6, 0.7, gold); dot(g, 31.4, 13, 0.7, gold); dot(g, 35.2, 13.6, 0.7, gold); dot(g, 38.8, 15, 0.7, gold); dot(g, 34, 30, 0.6, gold); dot(g, 34, 17.6, 0.6, gold);
    line(g, [24, 33.6, 26, 35.6, 28, 33.8, 30, 36, 32, 34, 34, 36, 36, 34, 38, 36, 40, 33.8, 42, 35.6], silver, 1);
    return;
  }
  hair(g, '#22222c'); oval(g, 19, 7.6, 4.4, 4.2, '#22222c'); oval(g, 43, 7.6, 4.4, 4.2, '#22222c'); line(g, [16.6, 11, 21.6, 11.6], gold, 1.3); line(g, [40.4, 11.6, 45.4, 11], gold, 1.3);
  face(g, [16, 20, 14.6, 31, 18, 31, 20, 20], '#22222c');
  dot(g, 29, 20, 0.7, white); dot(g, 31.6, 19.4, 0.7, white); dot(g, 34.2, 19.4, 0.7, white); dot(g, 36.8, 20, 0.7, white); dot(g, 43.4, 27.6, 0.6, white); dot(g, 43.8, 29.6, 0.6, white);
}, null, function (g, S) {
  if (S.wa) {
    oval(g, 0, -4, 4.6, 5, black); line(g, [-3.6, -3, 3.6, -3], purple, 1);
    for (var i = -1; i <= 1; i++) { line(g, [i * 2.4, -8, i * 3.4, -16], ink, 2); line(g, [i * 2.4, -8, i * 3.4, -16], silver, 1); }
    al(g, 0.6, function (g) { dot(g, 0, -11, 6, purple); }); spark(g, 6, -18, 1.6, '#c9a0ff');
    return;
  }
  face(g, [-5, 2, -5.6, -8, -3, -12.6, 3, -12.6, 5.6, -8, 5, 2], '#3a2a5a'); face(g, [-5.6, -9, -7.4, -13, -3.6, -11.6], '#3a2a5a'); face(g, [5.6, -9, 7.4, -13, 3.6, -11.6], '#3a2a5a');
  dot(g, 0, -7, 2.6, sky); dot(g, 0, -7, 1.3, white); line(g, [-4, -1.6, 4, -1.6], silver, 0.8);
  if (S.pose === 'atk') { line(g, [0, -12, 0, -24], sky, 2); line(g, [0, -12, 0, -24], white, 0.8); }
}, function (g, S) {
  chest(g, black);
  if (S.wa) { line(g, [24, 39, 32, 42.6, 40, 39], silver, 1.4); dot(g, 26, 44, 0.7, gold); dot(g, 29, 45.4, 0.7, gold); dot(g, 32, 46, 0.7, gold); dot(g, 35, 45.4, 0.7, gold); dot(g, 38, 44, 0.7, gold); return; }
  face(g, [22, 38, 27, 38, 29, 47, 22, 47], white); face(g, [42, 38, 37, 38, 35, 47, 42, 47], white); line(g, [27, 39, 32, 43, 37, 39], purple, 1.4);
});

hero('gambit', function (g, S) {
  face(g, [15, 24, 14, 10, 20, 12, 22, 5, 27, 10, 31, 4, 35, 10, 40, 5, 42, 12, 48, 10, 47, 24, 41, 16, 31, 15, 21, 16], '#6a3a26');
  face(g, [17, 16, 45, 16, 45.6, 20, 21, 20, 21.6, 32, 17, 32], black); line(g, [21.6, 32, 30, 35.6], black, 1.6);
  eyes(g, S.wa ? '#ff5aa8' : red, S.wa ? 1.5 : 1);
  if (S.wa) { line(g, [40, 24, 47, 22.6], '#ff9db8', 0.9); line(g, [31.6, 24, 25, 22.6], '#ff9db8', 0.9); }
}, function (g) { cape(g, '#7a5a3c'); face(g, [18, 37, 12, 25, 22, 32], '#7a5a3c'); face(g, [44, 37, 51, 26, 42, 32], '#7a5a3c'); line(g, [10, 27, 8, 46], '#5a4028', 0.9); },
function (g, S) {
  if (S.wa) {
    staff(g, '#5a5a66', 30); line(g, [0, -22, 0, -30], '#ff5aa8', 2.2); line(g, [0, 3, 0, 9], '#ff5aa8', 2.2); al(g, 0.5, function (g) { dot(g, 0, -30, 3.6, pink); });
    g.save(); g.translate(8, -20); g.rotate(0.5); face(g, [-3, -5, 3, -5, 3, 5, -3, 5], pink); dot(g, 0, 0, 1.1, '#a83a7a'); g.restore(); line(g, [5, -13, 3, -9], pink, 0.9);
    return;
  }
  for (var i = -1; i <= 1; i++) { g.save(); g.translate(0, -4); g.rotate(i * 0.42); face(g, [-3, -14, 3, -14, 3, -4, -3, -4], S.pose === 'atk' ? pink : white); dot(g, 0, -9, 1.1, '#a83a7a'); g.restore(); }
}, function (g) { chest(g, '#a83a7a'); face(g, [22, 38, 27, 38, 29, 47, 22, 47], '#7a5a3c'); face(g, [42, 38, 37, 38, 35, 47, 42, 47], '#7a5a3c'); line(g, [29, 41, 35, 41], black, 1); line(g, [29, 44, 35, 44], black, 1); });


hero('kate', function (g, S) {
  hair(g, '#22222c'); face(g, [16, 12, 10, 8, 6, 22, 9, 36, 13, 34, 12, 22, 15, 16], '#22222c'); line(g, [13, 10, 17, 13], purple, 2);
  face(g, [22, 13.6, 27, 21, 30, 14, 34, 18, 37, 13.6], '#22222c');
  if (S.wa) { line(g, [27, 21.4, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.4], ink, 1.1); line(g, [9, 30, 5, 34], purple, 1.6); line(g, [11, 31, 8.6, 36], purple, 1.6); }
}, null, function (g, S) {
  curve(g, 0, 10, 10, -6, 0, -22, ink, 3); curve(g, 0, 10, 10, -6, 0, -22, purple, 1.6); line(g, [0, 10, 1.6, 8], black, 2); line(g, [0, -22, 1.6, -20], black, 2);
  line(g, [0, 10, 0, -22], cream, 0.6); line(g, [-4, -6, 9, -6], cream, 1); face(g, [9, -8, 13, -6, 9, -4], steel);
  face(g, [-3, -4.6, 2, -4.6, 2, -1, -3, -1], white); line(g, [-2, -3, 1, -3], ink, 0.5);
  if (S.wa) { line(g, [-4, -6, 9, -11], cream, 1); dot(g, 10, -11.4, 1.6, red); line(g, [-4, -6, 9, -1], cream, 1); dot(g, 10, -0.6, 1.6, sky); spark(g, 14, -6, 2, cream); }
}, function (g) { chest(g, purple); line(g, [26, 38, 40, 47], black, 1.6); belt(g, black, silver); });

hero('cyclops', function (g, S) {
  if (S.wa) { face(g, [16, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 21, 42, 19.6, 24, 19.6, 23, 30], blue); line(g, [31, 5.6, 31, 19], navy, 0.8); }
  else { hair(g, '#6a4a30'); face(g, [22, 13.6, 26, 18, 30, 14, 35, 17, 38, 13.6], '#6a4a30'); }
  face(g, [23, 20.6, 46, 20.6, 45, 27, 24, 27], gold); face(g, [25.4, 22.2, 44, 22.2, 43.2, 25.4, 26, 25.4], red); line(g, [23, 22, 17, 21], gold, 1.2);
  if (S.wa) { line(g, [44, 23.8, 62, 23.8], '#ff5a4a', 4); line(g, [44, 23.8, 62, 23.8], '#ffd0c8', 1.6); dot(g, 44.6, 23.8, 2.6, '#ffd0c8'); }
  else if (S.pose === 'atk') { line(g, [44, 23.8, 58, 23.8], '#ff5a4a', 2.4); line(g, [44, 23.8, 58, 23.8], '#ffd0c8', 1); }
  else line(g, [28, 23.2, 36, 23.2], '#ff9a8a', 0.8);
}, null, function (g, S) {
  fist(g, yellow, 1.05); line(g, [-4.6, -2.4, 4.6, -2.4], blue, 1.4);
  if (S.pose === 'atk' || S.wa) { line(g, [4, -15, 7, -18], '#ff9a8a', 1); line(g, [-5, -15, -8, -18], '#ff9a8a', 1); }
}, function (g) { chest(g, blue); line(g, [26, 38, 26, 44], yellow, 1.8); line(g, [38, 38, 38, 44], yellow, 1.8); belt(g, yellow, silver); });

hero('yelena', function (g, S) {
  for (var i = 0; i < 4; i++) oval(g, 16 - i * 0.6, 22 + i * 5, 2.8, 2.8, '#e6c45a', 0.3);
  if (S.wa) {
    face(g, [14, 33, 15, 11, 22, 5.4, 31, 4, 40, 5.4, 47, 11, 48, 30, 44, 27, 43.6, 17, 31, 14, 21.6, 17, 21, 31], white);
    face(g, [25, 9, 39, 9, 39.6, 13.6, 24.4, 13.6], '#3a3a48'); line(g, [27, 11, 31, 11], sky, 0.9); line(g, [33.6, 11, 37.6, 11], sky, 0.9);
    face(g, [23, 16, 27, 21, 31, 15, 36, 19, 40, 15], '#e6c45a');
    return;
  }
  hair(g, '#e6c45a'); face(g, [22, 13.6, 26, 20, 30, 14, 35, 18, 38, 13.6], '#e6c45a'); line(g, [31, 5.6, 30, 13], '#b8962c', 0.7);
}, function (g, S) { if (S.wa) { face(g, [23, 28, 12, 30, 10, 44, 22, 47], white); line(g, [13, 33, 12, 43], '#c8c8cc', 0.8); } },
function (g, S) {
  oval(g, 0, -4, 4.4, 5.2, black); line(g, [-3, -6, 3, -6], '#3fd0ff', 1.4); line(g, [-3, -3, 3, -3], '#3fd0ff', 1.4);
  if (S.wa) { line(g, [0, -8, 0, -24], ink, 3); line(g, [0, -8, 0, -24], '#4a4a58', 1.6); line(g, [0, -20, 0, -24], '#3fd0ff', 1.8); line(g, [0, -24, 4, -28, 1, -29, 5, -34], '#3fd0ff', 1.2); line(g, [0, -24, -4, -27, -2, -30], '#3fd0ff', 1); }
  else if (S.pose === 'atk') line(g, [0, -10, 3, -15, 0, -16, 4, -22], '#3fd0ff', 1.2);
}, function (g) {
  chest(g, '#3f6a4a'); line(g, [32, 38, 32, 47], ink, 0.8);
  face(g, [24, 40, 29, 40, 29, 43.6, 24, 43.6], '#2f4a34'); face(g, [35, 40, 40, 40, 40, 43.6, 35, 43.6], '#2f4a34'); face(g, [24, 44.4, 29, 44.4, 29, 47, 24, 47], '#2f4a34'); face(g, [35, 44.4, 40, 44.4, 40, 47, 35, 47], '#2f4a34');
});


hero('shangchi', function (g, S) {
  hair(g, '#22222c'); face(g, [22, 14, 26, 19, 31, 13.6, 30, 18], '#22222c'); line(g, [33, 6, 32, 13], '#4a4a58', 0.7);
  if (S.wa) {
    line(g, [27, 21.4, 33, 22.8], ink, 1.1); line(g, [36.6, 22.8, 42.6, 21.4], ink, 1.1);
    face(g, [10, 19, 9, 11, 13, 6, 21, 4.6, 27, 8, 22, 11.6, 19, 17], '#e8f0f4'); face(g, [9, 11, 8, 5, 12, 7.6], red); face(g, [13, 6, 14.6, 3.4, 17, 5.4], red);
    dot(g, 19, 8.4, 1.1, red); line(g, [25, 9, 29, 12], red, 0.8); line(g, [23, 11, 26, 15], red, 0.8);
  }
}, function (g, S) {
  if (!S.wa) return;
  curve(g, 21, 46, 2, 42, 12, 18, ink, 7.4); curve(g, 21, 46, 2, 42, 12, 18, '#e8f0f4', 5.4);
  line(g, [11, 40, 14, 43], red, 1); line(g, [8.6, 33, 12, 35], red, 1); line(g, [9, 25, 12.6, 26], red, 1);
}, function (g, S) {
  var c = S.wa ? '#8fd0ff' : gold;
  oval(g, 0, -3, 4, 4.4, skin);
  for (var i = 0; i < 5; i++) oval(g, 0, -8 - i * 2.6, 4.6, 1.5, c);
  if (S.wa) { oval(g, 8, -24, 4.6, 1.7, c, -0.5); oval(g, -6, -28, 4.6, 1.7, c, 0.4); curve(g, 4, -19, 9, -18, 12, -22, '#8fd0ff', 0.8); curve(g, -3, -22, -8, -22, -10, -26, '#8fd0ff', 0.8); }
  else if (S.pose === 'atk') { al(g, 0.55, function (g) { dot(g, 0, -24, 2.4, sky); }); dot(g, 6, -14, 1.2, sky); dot(g, -6, -18, 1.2, sky); }
}, function (g) { chest(g, red); face(g, [22, 38, 28, 38, 32, 43, 28, 47, 22, 47], black); line(g, [28, 38, 32, 43, 28, 47], gold, 0.9); dot(g, 34.6, 40.6, 0.8, gold); dot(g, 34.6, 44.6, 0.8, gold); for (var i = 0; i < 2; i++) curve(g, 36.6 + i * 3, 42, 38 + i * 3, 44, 39.6 + i * 3, 42, '#8e1d22', 0.6); });

hero('beast', function (g, S) {
  face(g, [14, 24, 9, 12, 18, 13, 20, 4, 27, 9, 31, 3, 35, 9, 42, 4, 44, 13, 53, 12, 48, 24, 41, 16, 31, 15, 21, 16], '#3f6fd0');
  face(g, [16, 22, 9, 20, 15, 29], '#3f6fd0'); line(g, [15, 23, 12, 22], pink, 1);
  face(g, [31, 29, 46, 29, 44, 36, 38, 38, 33, 36], '#3f6fd0'); face(g, [34, 31.6, 35.2, 34.4, 36.4, 31.6], white); face(g, [39.6, 31.6, 40.8, 34.4, 42, 31.6], white);
  var lens = S.wa ? white : '#e9f4ff';
  dot(g, 30.6, 26.4, 3, ink); dot(g, 30.6, 26.4, 2.2, lens); dot(g, 38.4, 26.4, 3, ink); dot(g, 38.4, 26.4, 2.2, lens); line(g, [33.6, 26.4, 35.4, 26.4], ink, 0.8);
  if (S.wa) { line(g, [29, 25, 31, 27.6], sky, 0.8); line(g, [37, 25, 39, 27.6], sky, 0.8); }
}, function (g, S) { if (S.wa) { cape(g, white); line(g, [10, 27, 8, 46], '#c8c8cc', 0.9); } }, function (g, S) {
  if (S.wa) {
    face(g, [-1.6, -17, 1.6, -17, 1.6, -12, 5, -3, -5, -3, -1.6, -12], '#e9f4ff'); face(g, [-3.4, -7.6, 3.4, -7.6, 5, -3, -5, -3], leaf); line(g, [-2.4, -17, 2.4, -17], steel, 1.2);
    dot(g, 0, -20.6, 1.2, leaf); dot(g, 3, -24, 1.6, leaf); dot(g, -2, -27, 1, leaf);
    return;
  }
  face(g, [-6, -13, 6, -13, 6, -2, -6, -2], '#7a2a2a'); face(g, [-5, -12, 5, -12, 5, -3, -5, -3], cream); line(g, [0, -12, 0, -3], '#b8a878', 0.7);
  line(g, [-3.6, -9.6, -1.2, -9.6], ink, 0.5); line(g, [-3.6, -7.2, -1.2, -7.2], ink, 0.5); line(g, [1.2, -9.6, 3.6, -9.6], ink, 0.5); line(g, [1.2, -7.2, 3.6, -7.2], ink, 0.5);
}, function (g, S) {
  chest(g, '#3f6fd0'); line(g, [26, 38.6, 28, 41, 30, 38.6, 32, 41, 34, 38.6, 36, 41, 38, 38.6], '#8fb0f0', 0.9); belt(g, '#22222c', yellow);
  if (S.wa) { face(g, [22, 38, 27.6, 38, 29.6, 47.4, 22, 47.4], white); face(g, [42, 38, 36.4, 38, 34.4, 47.4, 42, 47.4], white); line(g, [24, 40, 24, 43], blue, 0.8); line(g, [25.6, 40, 25.6, 43], red, 0.8); }
});

hero('kurt', function (g, S) {
  hair(g, '#1e2a5a'); face(g, [17, 22, 9, 15, 16, 28], '#2a3a7a'); face(g, [45, 22, 53, 15, 46, 28], '#2a3a7a'); face(g, [24, 13.6, 27, 19, 30, 14, 33, 17.6, 36, 13.6], '#1e2a5a');
  eyes(g, yellow, 1.7); face(g, [33.6, 31, 34.6, 33.4, 35.6, 31], white); face(g, [38.6, 31, 39.6, 33.4, 40.6, 31], white);
}, function (g, S) {
  if (S.wa) {
    curve(g, 20, 44, 6, 44, 9, 24, ink, 2.6); curve(g, 20, 44, 6, 44, 9, 24, '#2a3a7a', 1.3); curve(g, 9, 24, 9, 15, 13, 13, ink, 2.6); curve(g, 9, 24, 9, 15, 13, 13, '#2a3a7a', 1.3);
    line(g, [12, 14, 17, 4], ink, 2); line(g, [12, 14, 17, 4], silver, 1); line(g, [10, 11.6, 15, 14], gold, 1.6);
    return;
  }
  curve(g, 20, 44, 6, 44, 8, 28, ink, 2.6); curve(g, 20, 44, 6, 44, 8, 28, '#2a3a7a', 1.3); face(g, [8, 28, 4, 22, 12, 23], '#2a3a7a');
}, function (g, S) {
  var hot = S.pose === 'atk' || S.wa, c = hot ? '#7a4fa8' : '#5a5a66';
  al(g, hot ? 0.8 : 0.66, function (g) { dot(g, 0, -8, 4.6, c); dot(g, -4, -13, 3.4, c); dot(g, 4, -14, 3, c); dot(g, 0, -19, 2.4, c); if (S.wa) { dot(g, 7, -22, 2, c); dot(g, -6, -24, 1.6, c); } });
  if (S.wa) { spark(g, 3, -26, 1.6, '#c9a0ff'); spark(g, -9, -17, 1.3, '#c9a0ff'); }
}, function (g) { chest(g, black); face(g, [22, 38, 42, 38, 32, 46], red); line(g, [22, 38, 32, 46, 42, 38], gold, 0.9); face(g, [22, 38, 17.6, 35.6, 22, 42.6], red); face(g, [42, 38, 46.4, 35.6, 42, 42.6], red); });


hero('sue', function (g, S) {
  al(g, S.wa ? 0.6 : 1, function (g) {
    face(g, [15, 32, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 32], '#e6c45a'); face(g, [22, 14, 27, 20, 33, 13.6], '#e6c45a'); line(g, [19, 10, 31, 7, 43, 10], blue, 1.4);
  });
  if (S.wa) {
    al(g, 0.2, function (g) { dot(g, 31, 30, 26, sky); });
    g.beginPath(); g.arc(31, 30, 26, 0, 6.2832); g.lineWidth = 0.9; g.strokeStyle = '#dff2ff'; g.stroke();
    curve(g, 12, 18, 18, 8, 30, 5.6, white, 1.2); curve(g, 9, 26, 9.6, 22, 11, 20, white, 0.9);
  }
}, null, function (g, S) {
  var hot = S.pose === 'atk' || S.wa;
  al(g, hot ? 0.5 : 0.32, function (g) { dot(g, 0, -10, 9, sky); });
  line(g, [-3, -15, 3, -15, 6, -10, 3, -5, -3, -5, -6, -10, -3, -15], white, 0.8); line(g, [-3, -15, -5, -18], white, 0.6); line(g, [6, -10, 8.6, -10], white, 0.6); line(g, [-3, -5, -5, -2], white, 0.6);
  curve(g, -7, -14, 0, -20, 7, -14, white, 0.9);
}, function (g) { chest(g, blue); face(g, [26, 38, 38, 38, 32, 42.6], white); belt(g, black, 0); });

hero('profx', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 16, 31, 15, 22, 16], skin);
  line(g, [27, 21.6, 33, 22], '#6a5a4a', 1); line(g, [36.6, 22, 42.6, 21.6], '#6a5a4a', 1);
  if (S.wa) {
    face(g, [16, 22, 17, 10, 24, 5, 31, 4, 38, 5, 45, 10, 46, 19, 41, 16, 31, 14.6, 22, 16], silver); line(g, [22, 16, 31, 14.6, 41, 16], sky, 1.4); dot(g, 31, 9, 1.6, sky);
    curve(g, 20, 8, 12, 6, 9, 1.4, '#5a6478', 1.2); curve(g, 27, 5.6, 24, 3, 25, 1, '#5a6478', 1.2); curve(g, 40, 6, 44, 3, 43, 1, '#5a6478', 1.2);
    curve(g, 48, 14, 52, 20, 48, 26, sky, 1); curve(g, 51, 11, 57, 20, 51, 29, sky, 0.8); curve(g, 14, 14, 10, 20, 14, 26, sky, 1); curve(g, 11, 11, 5, 20, 11, 29, sky, 0.8);
  } else {
    curve(g, 36, 8, 40, 9, 42, 13, white, 1.2);
    if (S.pose === 'atk') { curve(g, 48, 14, 52, 20, 48, 26, sky, 0.9); curve(g, 51, 11, 57, 20, 51, 29, sky, 0.7); }
  }
}, function (g, S) {
  face(g, [7, 19, 21, 17, 22, 46, 5, 46], yellow); face(g, [9.6, 22, 19, 21, 20, 43, 8.6, 43], '#3a3a48'); line(g, [5, 46, 22, 46], black, 2);
  face(g, [42, 41, 54, 41, 55, 45, 42, 45], yellow); dot(g, 53, 40.4, 1.3, S.wa ? sky : red);
  if (S.wa) { line(g, [4, 44, 2, 47], sky, 1); line(g, [56, 44, 58, 47], sky, 1); }
}, function (g, S) {
  oval(g, 0, -4, 3.6, 4.4, skin); line(g, [0, -8, 1, -15], ink, 2.4); line(g, [0, -8, 1, -15], skin, 1.4);
  if (S.pose === 'atk' || S.wa) { curve(g, -4, -18, 0, -22, 5, -18, sky, 0.9); curve(g, -6, -20, 0, -26, 7, -20, sky, 0.7); }
}, function (g) { chest(g, '#3a3a48'); line(g, [29, 38, 32, 42, 35, 38], white, 1.4); face(g, [31, 42, 33, 42, 33.6, 47, 30.4, 47], '#5a2a2a'); });

hero('peggy', function (g, S) {
  face(g, [15, 32, 16, 13, 23, 8, 31, 7, 39, 8, 46, 13, 46, 21, 40, 15, 31, 14, 22, 16, 22, 32], '#6a3a26');
  curve(g, 16, 22, 13, 27, 17, 32, '#6a3a26', 2.4);
  oval(g, 33, 9, 13, 3.6, red, -0.12); face(g, [25, 8, 28, 2, 39, 1, 42, 7], red); line(g, [26, 7.6, 41, 6.6], '#8e1d22', 1.2);
  line(g, [35.6, 32.4, 40.4, 32.4], red, 1.6);
  if (S.wa) { line(g, [27, 21.4, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.4], ink, 1.1); }
}, null, function (g, S) {
  if (S.wa) {
    face(g, [-4, -13, 4, -13, 4, 1, -4, 1], '#3a4a3a'); face(g, [-2.6, -11, 2.6, -11, 2.6, -7, -2.6, -7], '#22222c'); dot(g, 0, -3, 1.4, '#9a9aa4'); line(g, [2.6, -13, 4.6, -24], ink, 1.6); line(g, [2.6, -13, 4.6, -24], silver, 0.8);
    curve(g, 7, -20, 10, -24, 7, -28, sky, 1); curve(g, 9.6, -18, 14, -24, 9.6, -30, sky, 0.9);
    return;
  }
  face(g, [-6, -14, 6, -14, 6, -1, -6, -1], '#c8a05a'); face(g, [-4.6, -12, 4.6, -12, 4.6, -3, -4.6, -3], white);
  line(g, [-3, -10, 3, -10], ink, 0.5); line(g, [-3, -8, 3, -8], ink, 0.5); line(g, [-3, -6, 1, -6], ink, 0.5); dot(g, 3, -5, 1.1, red);
}, function (g) { chest(g, '#2a3a5a'); line(g, [27, 38, 32, 43, 37, 38], white, 1.4); dot(g, 26, 41, 1.2, gold); });


hero('reed', function (g, S) {
  hair(g, '#6a4a30'); face(g, [16, 20, 17, 13, 21, 14, 21, 21], silver); face(g, [46, 20, 45, 13, 41, 14, 41, 21], silver); face(g, [22, 14, 26, 18, 31, 13.6], '#6a4a30');
  if (S.wa) { oval(g, 19.6, 7, 2.8, 2.6, skin); line(g, [21, 6, 27, 4.6], ink, 2.6); line(g, [21, 6, 27, 4.6], steel, 1.4); line(g, [26, 6.4, 28.4, 3.4], steel, 1.4); }
}, function (g, S) {
  if (!S.wa) return;
  curve(g, 21, 40, 2, 36, 11, 15, ink, 5.4); curve(g, 21, 40, 2, 36, 11, 15, blue, 3.6); curve(g, 11, 15, 12, 8, 18, 7, ink, 5.4); curve(g, 11, 15, 12, 8, 18, 7, blue, 3.6);
}, function (g, S) {
  var n = S.pose === 'atk' || S.wa ? 4 : 2;
  T.part(g, function (g) { g.moveTo(-2, 2); for (var i = 0; i < n; i++) g.bezierCurveTo(-9, -4 - i * 8, 9, -6 - i * 8, 0, -10 - i * 8); g.lineTo(2, -10 - (n - 1) * 8); for (var j = n - 1; j >= 0; j--) g.bezierCurveTo(12, -6 - j * 8, -6, -4 - j * 8, 2, 2 - j * 8); g.closePath(); }, blue, { sd: 0.6, hl: 0.4, ln: 0.6 });
  oval(g, 1, -11 - (n - 1) * 8, 3.4, 3, skin);
}, function (g, S) {
  chest(g, blue); face(g, [27, 38, 37, 38, 32, 41.6], black); belt(g, black, 0);
  if (!S.wa) { face(g, [22, 38, 27, 38, 29, 47.4, 22, 47.4], white); face(g, [42, 38, 37, 38, 35, 47.4, 42, 47.4], white); line(g, [38.4, 41, 38.4, 44], blue, 0.8); }
});

hero('magneto', function (g, S) {
  face(g, [15, 30, 16, 11, 23, 5, 31, 4, 39, 5, 46, 11, 47, 30, 42, 30, 42, 19, 31, 17, 22, 19, 22, 30], '#a8322c');
  face(g, [29, 6, 33, 6, 32.4, 17, 29.6, 17], '#5a2a6a'); face(g, [20, 12, 11, 3, 18, 16], '#5a2a6a'); face(g, [42, 12, 51, 3, 44, 16], '#5a2a6a');
  if (S.wa) {
    face(g, [8, 13, 12, 10, 13, 14], silver); face(g, [8, 25, 12, 23, 12.6, 27], steel); face(g, [50, 8, 54, 10, 51, 13], silver); face(g, [52, 22, 56, 23, 53, 26.6], steel); face(g, [14, 5, 18, 4, 17, 7.6], steel);
    curve(g, 9, 31, 6, 19, 13, 8, '#c9a0ff', 0.9); curve(g, 55, 30, 58, 19, 51, 7, '#c9a0ff', 0.9);
  }
}, function (g, S) {
  if (S.wa) { face(g, [23, 21, 8, 23, 1, 47, 22, 47], '#5a2a6a'); face(g, [41, 30, 53, 30, 61, 47, 42, 47], '#5a2a6a'); }
  else cape(g, '#5a2a6a');
  face(g, [18, 37, 12, 26, 22, 32], '#5a2a6a'); face(g, [44, 37, 51, 27, 42, 32], '#5a2a6a');
}, function (g, S) {
  dot(g, 0, -12, 3.6, silver); dot(g, -1, -13, 1.2, white);
  dot(g, -6, -6, 1.6, steel); dot(g, 6, -7, 1.6, steel); dot(g, 4, -19, 1.4, steel);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -12, 0, -22, 8, -12, '#c9a0ff', 0.9); curve(g, -8, -12, 0, -2, 8, -12, '#c9a0ff', 0.9); }
}, function (g) { chest(g, '#a8322c'); line(g, [22, 41, 32, 45, 42, 41], '#5a2a6a', 1.8); belt(g, '#5a2a6a', 0); });

hero('sentry', function (g, S) {
  face(g, [15, 34, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 14, 31, 13, 22, 15, 22, 34], '#e6c45a'); face(g, [22, 14.6, 26, 21, 30, 14, 34, 18, 38, 13.6], '#e6c45a');
  if (S.wa) {
    face(g, [15, 34, 16, 12, 23, 6, 29, 5, 27, 12, 25, 21, 22, 15, 22, 28, 20, 34, 18.6, 30, 17, 36], '#101018');
    face(g, [9, 9, 12.6, 10, 12.2, 12, 9.4, 11.4], white); face(g, [14, 10, 17, 9, 16.8, 11.4, 14.4, 12], white); eyes(g, yellow, 1.3);
  }
}, function (g, S) {
  if (S.wa) {
    face(g, [23, 47, 22, 26, 20, 12, 18, 5, 13, 3.4, 9, 6, 7, 13, 9, 20, 5, 27, 9, 31, 4, 39, 8, 41, 5, 47], '#101018');
    curve(g, 42, 46, 54, 44, 56, 31, '#101018', 2.2); curve(g, 44, 40, 52, 36, 53, 27, '#101018', 1.6);
    return;
  }
  cape(g, blue);
}, function (g, S) {
  if (S.wa) {
    al(g, 0.45, function (g) { dot(g, 0, -9, 8.6, gold); }); dot(g, 0, -9, 5.2, yellow); dot(g, 0, -9, 3.4, '#101018');
    for (var i = 0; i < 8; i++) { var a = i * 0.785; line(g, [Math.cos(a) * 6.4, -9 + Math.sin(a) * 6.4, Math.cos(a) * 11.6, -9 + Math.sin(a) * 11.6], i % 2 ? '#101018' : yellow, 1.1); }
    return;
  }
  al(g, 0.4, function (g) { dot(g, 0, -9, 7.6, gold); }); dot(g, 0, -9, 4.6, yellow); dot(g, 0, -9, 2.2, white);
  if (S.pose === 'atk') { for (var j = 0; j < 8; j++) { var b = j * 0.785; line(g, [Math.cos(b) * 6, -9 + Math.sin(b) * 6, Math.cos(b) * 11, -9 + Math.sin(b) * 11], yellow, 1); } }
}, function (g) { chest(g, yellow); line(g, [29, 38.6, 32, 42, 35, 38.6], blue, 1.2); belt(g, black, gold); });


hero('doom', function (g, S) {
  face(g, [14, 34, 15, 11, 22, 4, 31, 2, 40, 4, 47, 11, 48, 34, 43, 31, 43, 16, 31, 13, 21, 16, 21, 31], '#3f7a4a');
  face(g, [22, 16, 31, 14, 43, 16, 44, 30, 40, 36, 27, 36, 22, 30], silver);
  face(g, [26, 22, 31.6, 22.6, 31, 26, 26.4, 25.4], ink); face(g, [35, 22.6, 42, 22, 41.6, 25.4, 35.6, 26], ink);
  face(g, [30, 30, 40, 30, 39, 34.6, 31, 34.6], '#5a6478'); line(g, [32.6, 30.4, 32.6, 34.2], ink, 0.7); line(g, [35, 30.4, 35, 34.2], ink, 0.7); line(g, [37.4, 30.4, 37.4, 34.2], ink, 0.7);
  dot(g, 24, 19, 0.8, '#5a6478'); dot(g, 42, 19, 0.8, '#5a6478'); line(g, [33.4, 26, 33.4, 29], '#5a6478', 0.8);
  if (S.wa) {
    dot(g, 29, 24, 1.3, '#b8f09a'); dot(g, 38.6, 24, 1.3, '#b8f09a');
    line(g, [10, 3, 13, 8, 10, 9, 13, 14], '#b8f09a', 1.1); line(g, [52, 2, 49, 7, 52, 8, 49, 13], '#b8f09a', 1.1);
  }
}, function (g, S) {
  if (S.wa) { face(g, [23, 21, 8, 24, 1, 47, 22, 47], '#1f3a2a'); face(g, [41, 31, 52, 31, 60, 47, 42, 47], '#1f3a2a'); line(g, [9, 27, 5, 46], '#3f7a4a', 0.9); }
  else cape(g, '#1f3a2a');
}, function (g, S) {
  var hot = S.pose === 'atk' || S.wa;
  oval(g, 0, -4, 4.6, 5.2, silver); line(g, [-3, -6, 3, -6], '#5a6478', 0.8); line(g, [-3, -3, 3, -3], '#5a6478', 0.8);
  al(g, 0.5, function (g) { dot(g, 0, -13, hot ? 5.6 : 3.6, leaf); }); dot(g, 0, -13, 2.4, '#b8f09a'); dot(g, 0, -13, 1, white);
  if (S.wa) { line(g, [0, -18, 3, -22, 0, -23, 3, -28], '#b8f09a', 1.1); line(g, [-5, -15, -9, -17, -7, -20], '#b8f09a', 1); }
}, function (g) { chest(g, '#3f7a4a'); dot(g, 25.6, 39.6, 2.2, gold); dot(g, 38.4, 39.6, 2.2, gold); line(g, [25.6, 39.6, 38.4, 39.6], gold, 1.2); belt(g, brown, gold); });

hero('mystique', function (g, S) {
  oval(g, 32, 21.4, 14, 13.2, '#3f6fd0');
  face(g, [15, 36, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 20, 40, 13, 31, 12, 22, 14, 22, 36], red); line(g, [24, 8, 30, 12], '#8e1d22', 0.7); line(g, [34, 6.6, 37, 12], '#8e1d22', 0.7);
  if (S.wa) {
    face(g, [35, 12.6, 46, 16, 46, 26, 43, 32.6, 36, 34.6, 34, 28, 36, 23, 34, 18], skin); face(g, [34.6, 12.4, 40, 13, 46, 20, 46, 12, 39, 6], '#6a4a30');
    dot(g, 39.6, 24.4, 1.4, '#3a2d26'); line(g, [35, 13, 34, 18, 36.6, 20, 36, 23, 38.6, 25, 34, 28, 36.6, 30, 36, 34.4], '#3f6fd0', 1.5);
    dot(g, 30.4, 24.4, 1.6, yellow); dot(g, 30.4, 24.4, 0.5, ink);
  } else { eyes(g, yellow, 1.6); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink); line(g, [34, 31, 39, 31], '#1c3566', 0.9); }
  dot(g, 25, 19, 0.7, '#2a4a9a'); dot(g, 27, 17.4, 0.7, '#2a4a9a'); dot(g, 25.6, 29, 0.7, '#2a4a9a'); dot(g, 27.6, 30.6, 0.7, '#2a4a9a');
}, null, function (g, S) {
  if (S.wa) { oval(g, 5, -13, 5.2, 6.2, '#c89a6a', 0.3); dot(g, 3.6, -14, 1, ink); dot(g, 7, -13, 1, ink); }
  oval(g, 0, -9, 5.6, 6.6, skin); dot(g, -2, -10, 1.2, ink); dot(g, 2, -10, 1.2, ink); curve(g, -2, -6.6, 0, -5.4, 2, -6.6, ink, 0.7);
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -17, 0.9, '#3f6fd0'); dot(g, -8, -12, 0.9, '#3f6fd0'); dot(g, -5, -3, 0.9, '#3f6fd0'); }
}, function (g) { chest(g, white); line(g, [22, 38, 32, 44, 42, 38], '#1c3566', 1.4); face(g, [22, 38, 19, 34, 25, 37], white); face(g, [42, 38, 45, 34, 39, 37], white); for (var i = 0; i < 5; i++) oval(g, 24 + i * 4, 46, 1.6, 1.1, gold); });

hero('ghost', function (g, S) {
  if (S.wa) { g.save(); g.translate(-10, 0); al(g, 0.22, function (g) { mask(g, white); }); g.translate(5, 0); al(g, 0.42, function (g) { mask(g, white); }); g.restore(); }
  mask(g, white); line(g, [17, 14, 31, 8, 45, 14], grey, 0.8);
  face(g, [25, 22, 31, 23.4, 30.4, 27, 25.6, 26.4], ink); face(g, [35, 23.4, 42, 22, 41.4, 26.4, 35.6, 27], ink); line(g, [26.6, 23.6, 29.6, 24.4], '#ff7a6a', 0.8); line(g, [36.6, 24.4, 40.6, 23.6], '#ff7a6a', 0.8);
  line(g, [33, 30, 33, 33], grey, 0.7); line(g, [35.4, 30, 35.4, 33.4], grey, 0.7); line(g, [37.8, 30, 37.8, 33], grey, 0.7);
}, function (g) { al(g, 0.4, function (g) { face(g, [22, 22, 11, 26, 9, 46, 21, 47], silver); }); }, function (g, S) {
  var n = S.pose === 'atk' || S.wa ? 5 : 3;
  for (var i = n - 1; i >= 0; i--) { g.save(); g.globalAlpha = 0.86 - i * 0.17; oval(g, i * 3, -5 - i * 3, 4.2, 5, white); g.restore(); }
}, function (g) { chest(g, '#c9d2e4'); line(g, [26, 38, 26, 47], grey, 0.8); line(g, [32, 38, 32, 47], grey, 0.8); line(g, [38, 38, 38, 47], grey, 0.8); face(g, [24, 38, 40, 38, 37, 41, 27, 41], white); });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T) return;
var ink = '#222039', white = '#fff8ea', black = '#1e1e26', gold = '#f0c860', red = '#d8342c', skin = '#f2d6b0', steel = '#9aa4bc', sky = '#8fd0ff';
var line = T.line, curve = T.curve, dot = T.dot;
function shape(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function flat(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 0, hl: 0, ln: 0 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function none() {}
function hero(id, o) { var k = 'rf' + id; A.HAT[k] = function (g, S) { try { dot(g, 33.5, 16.5, 1.5, T.css(S.C('s'))); } catch (x) {} if (o.hat) o.hat(g, S); };      // 민머리 바탕(art2 의 bald)이 찍는 이마 점을 살빛으로 덮고 머리를 그린다
   A.BACK[k] = o.back || none; A.FRONT[k] = o.front || none; A.FACE[k] = o.face || none; A.PROP[k] = o.prop ? function (g, S, h) { g.save(); g.translate(h[0], h[1]); o.prop(g, S); g.restore(); } : none; }

function cap(g, c, fr, low) { shape(g, [15, low || 28, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 19].concat(fr || [41, 15, 36, 17, 31, 14, 26, 17, 22, 15], [22, low || 28]), c); }

function spikes(g, c, a) { a.forEach(function (p) { var w = p[4] || 3; shape(g, [p[0] - w, p[1], p[2], p[3], p[0] + w, p[1]], c); }); }
function eyes(g, c, r) { dot(g, 32.8, 27, r || 1.5, c); dot(g, 40.2, 26.8, (r || 1.5) * 0.85, c); dot(g, 32.3, 25, 0.6, white); dot(g, 39.8, 24.8, 0.5, white); }      // 빛나는 눈 (눈 자리는 art2 face 와 같다)
function brows(g) { line(g, [30.2, 21.4, 34.8, 22.8], ink, 0.9); line(g, [38.4, 22.8, 42.6, 21.4], ink, 0.9); }
function glasses(g, c, round) {
  if (round) { g.save(); g.lineWidth = 0.8; g.strokeStyle = c; g.beginPath(); T.E(g, 32.6, 26, 3.6, 3.8); g.stroke(); g.beginPath(); T.E(g, 40.4, 25.8, 3.2, 3.8); g.stroke(); g.restore(); line(g, [36.2, 25.6, 37.2, 25.6], c, 0.7); line(g, [29, 25.4, 21, 24], c, 0.6); return; }
  line(g, [29.4, 22.6, 36, 22.6, 36, 29.6, 29.4, 29.6, 29.4, 22.6], c, 0.8); line(g, [37.4, 22.6, 43.4, 22.6, 43.4, 29.4, 37.4, 29.4, 37.4, 22.6], c, 0.8); line(g, [36, 25, 37.4, 25], c, 0.7); line(g, [29.4, 24.6, 21, 23.6], c, 0.6);
}
var CAPE = [23, 21, 9, 25, 5, 47, 22, 47];



hero('icarus', {
  hat: function (g, S) {
    spikes(g, S._hc, [[17, 16, 9, 8, 3.4], [20, 10, 14, 0, 3.4], [26, 7, 24, -4, 3.4], [33, 6, 35, -5, 3.4], [40, 8, 46, -1, 3.4], [44, 13, 53, 7, 3.2], [45, 18, 54, 16, 2.6]]);
    cap(g, S._hc, [43, 13, 39, 18, 35, 13, 31, 18, 27, 13, 23, 18], 26);
    shape(g, [44, 21, 52, 18, 47, 24], '#e8802a'); shape(g, [18, 22, 11, 19, 16, 25], '#e8802a');
    brows(g);
    if (S.wa) { dot(g, 50, 6, 1.2, '#ffb040'); dot(g, 12, 4, 1, '#ffb040'); dot(g, 30, -6, 1, '#ffd870'); }
  },
  front: function (g) { line(g, [24, 39, 40, 47], '#e8802a', 1.8); line(g, [40, 39, 24, 47], '#e8802a', 1.8); },
  prop: function (g) { oval(g, 0, 1, 5, 4, '#4a8a4a'); line(g, [-4.4, 1, 4.4, 1], '#e8802a', 1.2); dot(g, 5.4, 1, 1.4, '#c8302e'); }
});

hero('earhart', {
  hat: function (g, S) {
    spikes(g, S._hc, [[18, 14, 8, 10, 3], [19, 20, 9, 19, 2.6], [22, 9, 15, 2, 3], [28, 7, 24, 0, 3]]);
    cap(g, S._hc, [43, 14, 38, 15, 33, 13, 27, 15, 23, 17], 25);
    g.save(); g.globalAlpha = 0.6; flat(g, [28.6, 22, 44.8, 21.6, 44.8, 29.6, 28.6, 30], '#f5cf3f'); g.restore();
    line(g, [28.6, 22, 44.8, 21.6, 44.8, 29.6, 28.6, 30, 28.6, 22], ink, 0.7); line(g, [28.6, 25, 20, 25], ink, 1);
    oval(g, 19, 26.4, 2.4, 3.2, black);
    if (S.wa) { line(g, [8, 6, 5, 2], '#c8302e', 1.4); line(g, [12, 3, 10, -2], '#c8302e', 1.4); }
  },
  front: function (g) { [23, 27, 31, 35, 39].forEach(function (x, i) { oval(g, x, 39 + (i % 2) * 0.6, 3, 2.2, white); }); }
});



hero('nelson', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 15, 31, 12, 24, 15], 24);
    var sk = S.C('s'); T.part(g, A.el(32.8, 26.1, 2.6, 3.5), sk, { sd: 0, hl: 0, ln: 0 }); T.part(g, A.el(40.2, 25.9, 2.2, 3.5), sk, { sd: 0, hl: 0, ln: 0 });      // 감은 눈: 눈을 살빛으로 덮고 줄 하나
    curve(g, 30.6, 26.4, 32.8, 27.6, 35, 26.4, ink, 0.9); curve(g, 38.4, 26.2, 40.2, 27.4, 42, 26.2, ink, 0.9);
    line(g, [30, 18.6, 43, 30], '#8a3a3a', 1.1); line(g, [42, 18.4, 31, 30.4], '#8a3a3a', 1.1);
    line(g, [34, 30.4, 41.4, 30.2], S._hc, 1);
  },
  front: function (g) { shape(g, [26, 38, 32, 45, 38, 38, 36, 38, 32, 42.6, 28, 38], white); line(g, [22, 44.6, 42, 44.6], '#e8c050', 1.2); },
  prop: function (g) { line(g, [0, 6, 0, -22], '#6a4a2a', 2.2); line(g, [0, -8, 0, -22], '#8a6a4a', 1.2); line(g, [-2, -8, 2, -8], gold, 1.4); }
});

hero('zhenghe', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 16, 39, 13, 34, 17, 30, 13, 25, 19, 23, 26], 33);
    shape(g, [44, 16, 46.6, 24, 45, 30, 43.4, 22], S._hc);
    if (S.wa) { dot(g, 22, 12, 1.6, '#f5cf3f'); dot(g, 22, 12, 0.7, white); }
  },
  back: function (g, S) { shape(g, [22, 22, 13, 26, 10, 40, 14, 47, 23, 47, 24, 30], S._hc); curve(g, 15, 30, 13, 38, 16, 45, '#c8681a', 0.7); },
  front: function (g) { [40.4, 43, 45.6].forEach(function (y) { line(g, [23, y, 41, y], '#3a6ab0', 1.1); }); },
  prop: function (g) { line(g, [0, 6, 0, -20], '#3a7ad0', 2); dot(g, 0, -21, 2.2, sky); dot(g, 0, -7, 1.6, '#3a7ad0'); dot(g, 0, -21, 0.9, white); }
});

hero('sindbad', {
  hat: function (g, S) {
    [[18, 20], [17, 13], [21, 7], [27, 4], [34, 4], [40, 6], [45, 11], [46, 17], [23, 12], [30, 9], [37, 10]].forEach(function (p) { oval(g, p[0], p[1], 4.4, 4, S._hc); });
    shape(g, [19, 14.6, 31, 12.6, 45, 14, 45, 19.4, 31, 17.6, 19, 20], '#2e5a4a');
    oval(g, 27, 16.4, 3, 1.8, '#4a8a70'); oval(g, 38, 16, 3, 1.8, '#4a8a70');
    if (S.wa) { dot(g, 48, 8, 1.2, sky); dot(g, 14, 6, 1, sky); dot(g, 51, 15, 0.9, white); }
  },
  front: function (g) { shape(g, [27, 38, 37, 38, 35, 47, 29, 47], '#3a5a9a'); shape(g, [31, 38.4, 33.4, 38.4, 34, 45, 32.2, 47, 30.4, 45], '#f5cf3f'); line(g, [27, 38, 29, 47], white, 1.2); line(g, [37, 38, 35, 47], white, 1.2); },
  prop: function (g) { shape(g, [-2, -4, 2, -4, 3, -16, 0, -22, -3, -16], sky); line(g, [0, -6, 0, -18], white, 0.8); }
});

hero('hook', {
  hat: function (g, S) { cap(g, S._hc, [44, 14, 31, 11, 24, 14], 24); brows(g); },
  face: function (g, S) {
    line(g, [38, 31.4, 47.6, 29.6], '#7a4a2c', 1.7); line(g, [38.6, 32.8, 48, 33], '#7a4a2c', 1.7); dot(g, 48, 29.6, 0.9, '#f08a24'); dot(g, 48.4, 33, 0.9, '#f08a24');
    g.save(); g.globalAlpha = 0.75; oval(g, 51, 25, 2.6, 2, '#e8e8e8'); oval(g, 53.6, 20, 3.2, 2.4, '#e8e8e8'); if (S.wa) oval(g, 56, 14, 3.8, 2.8, '#e8e8e8'); g.restore();
  },
  front: function (g) { [22.6, 26, 38, 41.4].forEach(function (x, i) { oval(g, x, 39.4 + (i % 2), 2.8, 2.4, '#5a8a5a'); }); line(g, [27.6, 40, 27.6, 47], '#c0bcb0', 0.9); line(g, [36.4, 40, 36.4, 47], '#c0bcb0', 0.9); },
  prop: function (g) { line(g, [0, 6, 0, -24], ink, 2.6); line(g, [0, 6, 0, -24], steel, 1.4); line(g, [0, -4, 3.4, -4, 3.4, -10], steel, 1.3); }
});

hero('popeye', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 15, 31, 12, 24, 15], 23);
    oval(g, 37, 8.6, 10.6, 6, S._hc, -0.2); oval(g, 43.6, 6.6, 5.6, 4, S._hc, -0.3);
    shape(g, [28.6, 22.4, 44, 22, 44, 29.4, 38, 29.8, 36.8, 27, 35.6, 30, 28.6, 30], black); line(g, [28.6, 24.6, 20, 24], black, 1);
    line(g, [30.4, 24, 33.4, 23.8], steel, 0.7);
    shape(g, [43, 28.6, 46.2, 28.6, 46.2, 31.6, 43, 31.6], steel);
    if (S.wa) { dot(g, 50, 0, 1.2, gold); dot(g, 24, -1, 1, gold); }
  },
  front: function (g) {
    shape(g, [28, 38, 36, 38, 35, 47, 29, 47], skin);
    [[24.4, 41], [25.4, 45], [39.6, 41], [38.8, 45]].forEach(function (p) { dot(g, p[0], p[1], 1, '#f0d060'); });
    curve(g, 28.6, 39, 32, 43.4, 35.4, 39, gold, 1);
  },
  prop: function (g) { shape(g, [-2.2, 2, 2.2, 2, 2.2, -5, 1, -7, 1, -10, -1, -10, -1, -7, -2.2, -5], '#5a3a2a'); line(g, [-2.2, -1.6, 2.2, -1.6], red, 2); dot(g, 0, -10.4, 0.9, steel); }
});



hero('hector', {
  hat: function (g, S) {
    shape(g, [16, 18, 14, 30, 18, 33, 21, 22], S._hc);
    shape(g, [16, 19, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46, 16.4, 31, 13.6], black);
    shape(g, [16, 17, 10, 20, 12, 23, 17, 20], black);
    shape(g, [38, 31, 30, 33.6, 21, 30.6, 13, 20.6, 21.6, 26.6, 30, 28.8, 38, 28.6, 46, 28.8, 53, 24, 57.4, 17.4, 55.6, 27, 48.4, 32.4], '#f4f2ec');
    line(g, [38, 28.8, 38, 31], '#b0aca4', 0.6);
    if (S.wa) { line(g, [8, 12, 4, 9], white, 1); line(g, [56, 9, 60, 6], white, 1); }
  },
  back: function (g) { shape(g, CAPE, '#f0ece4'); line(g, [10, 27, 7.6, 46], gold, 1.3); shape(g, [39, 22, 53, 26, 56, 47, 42, 47], '#f0ece4'); line(g, [52, 28, 54, 46], gold, 1.3); },
  front: function (g) { line(g, [27, 40, 31, 46], '#a86a5a', 0.9); line(g, [33, 39.6, 37, 45], '#a86a5a', 0.9); line(g, [22, 46, 42, 46], '#3a3a4a', 1.6); }
});

hero('lancelot', {
  hat: function (g, S) {
    shape(g, [21, 9, 14, 4, 6, 10, 4, 24, 9, 30, 11, 18, 17, 13], S._hc); dot(g, 19.6, 9.6, 1.6, '#c8a050');
    cap(g, S._hc, [44, 17, 40, 14, 36, 18, 32, 14, 27, 19, 23, 24], 30);
    if (S.wa) { line(g, [26, 29, 30, 33], '#a86a5a', 1); line(g, [41, 18.6, 44, 22.4], '#a86a5a', 1); }
    else glasses(g, ink, 1);
  },
  front: function (g) { line(g, [32, 38, 32, 47], '#101420', 0.9); dot(g, 34.4, 41, 1.2, gold); line(g, [27, 38, 32, 41, 37, 38], '#3a4060', 1.2); }
});

hero('spartacus', {
  hat: function (g, S) {
    if (S.wa) { oval(g, 16.6, 13, 3.6, 3.4, S._hc); cap(g, S._hc, [44, 15, 36, 12.6, 30, 16, 25, 22], 31); line(g, [43, 15, 45.4, 25], S._hc, 1.2); }
    else cap(g, S._hc, [44, 19, 40.6, 14, 37, 19.6, 34, 12.6, 30, 20, 26, 15, 23, 22], 29);
    brows(g);
  },
  front: function (g) { line(g, [28, 38, 32, 43, 36, 38], '#5a4a3a', 0.7); line(g, [32, 43, 32, 46.4], gold, 1.2); dot(g, 32, 43.4, 1.3, gold); line(g, [32, 45.4, 33.6, 45.4], gold, 0.9); },
  back: function (g) { line(g, [13, 30, 17, 35], white, 1.2); line(g, [17, 30, 13, 35], '#3a5a9a', 1.2); }
});



hero('williamtell', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 22, 41, 15, 35.6, 11.6, 33, 16, 28, 22, 25, 30, 23, 32], 32);
    shape(g, [43, 15, 46.4, 22, 45.6, 30, 43.6, 23], S._hc);
    glasses(g, S.wa ? '#3a6ad0' : ink);
  },
  front: function (g) { line(g, [32, 38.6, 32, 47], '#3a6ad0', 1.8); line(g, [27.6, 41.6, 36.4, 41.6], '#3a6ad0', 1.8); },
  back: function (g) { line(g, [14, 27, 14, 37], '#3a6ad0', 1.4); line(g, [10.6, 30.6, 17.4, 30.6], '#3a6ad0', 1.4); }
});

hero('odysseus', {
  hat: function (g, S) {
    if (S.wa) cap(g, S._hc, [44, 16, 38, 13.6, 31, 15, 25, 17], 24);
    else { cap(g, S._hc, [44, 20, 40, 18.6, 36, 20, 32, 18.6, 28, 20.6, 25.6, 24, 24.6, 33], 34); shape(g, [43.4, 16, 46.6, 22, 46, 31, 44, 24], S._hc); }
  },
  front: function (g) { line(g, [25, 38, 30, 47], '#5a3a2a', 1.1); line(g, [39, 38, 34, 47], '#5a3a2a', 1.1); line(g, [23, 42.6, 41, 42.6], '#5a3a2a', 1); },
  back: function (g) { line(g, [13, 30, 17, 35], white, 1.2); line(g, [17, 30, 13, 35], '#3a5a9a', 1.2); }
});



hero('hannibal', {
  hat: function (g, S) {
    var up = S.wa ? 4 : 0;
    spikes(g, S._hc, [[17, 18, 8, 13 - up, 3.2], [18, 12, 11, 3 - up, 3.2], [23, 8, 19, -2 - up, 3.2], [29, 6, 28, -4 - up, 3.2], [35, 6, 37, -4 - up, 3.2], [41, 8, 46, 0 - up, 3.2], [45, 13, 53, 9 - up, 3], [17, 24, 8, 23, 2.8]]);
    cap(g, S._hc, [44, 20, 41, 14, 37.6, 19.6, 34, 13, 30.6, 20, 27, 14, 23.6, 21], 28);
    if (S.wa) { line(g, [10, 2, 13, 6, 10.6, 7, 14, 12], sky, 1); line(g, [50, 0, 47.6, 4, 50.6, 5, 48, 9], sky, 1); }
  },
  front: function (g) { shape(g, [27, 37.4, 37, 37.4, 36, 41, 28, 41], '#2a3a8a'); line(g, [26, 38, 32, 45, 38, 38], '#b0b6c6', 0.9); },
  back: function (g) { shape(g, [8, 22, 13, 20.6, 19, 44, 14, 45.4], '#4a9a4a'); line(g, [11, 25, 15, 40], red, 1.2); dot(g, 8.6, 25, 1.4, ink); dot(g, 13.6, 44.6, 1.4, ink); }
});

hero('donquixote', {
  hat: function (g, S) {
    var a = [[18, 20, 4, 22, 2.6], [17, 14, 3, 10, 2.8], [20, 9, 8, -2, 2.8], [26, 6, 20, -7, 2.8], [33, 5, 34, -8, 2.8], [40, 7, 48, -4, 2.8], [45, 12, 57, 4, 2.6]];
    spikes(g, S._hc, a); cap(g, S._hc, [44, 15, 31, 12, 24, 15], 26);
    a.forEach(function (p) { dot(g, p[2], p[3], 1.5, gold); dot(g, p[2] - 0.4, p[3] - 0.4, 0.5, white); });
    line(g, [32.2, 14, 33.2, 34], '#8a3a3a', 1.1);
    if (S.wa) { line(g, [5, 30, 8, 34], gold, 1); line(g, [56, 12, 59, 9], gold, 1); }
  },
  back: function (g) { shape(g, [23, 21, 9, 25, 4, 44, 8, 47, 10, 43, 13, 47, 16, 43, 19, 47, 22, 47], '#f0ece4'); shape(g, [12, 30, 15, 27, 18, 30, 15, 33], black); }
});



hero('merlin', {
  hat: function (g, S) {
    if (S.wa) {
      cap(g, S._hc, [44, 20, 41, 15, 37.6, 20, 34, 14.6, 30.6, 20.6, 27, 15, 23.6, 21], 27);
      spikes(g, S._hc, [[20, 11, 14, 5, 3], [27, 10, 25, 4.6, 3], [35, 10, 37, 4.6, 3], [42, 11, 48, 5.6, 3]]);
      eyes(g, '#4ac8ff', 1.8);
    } else {
      spikes(g, S._hc, [[17, 16, 8, 9, 3.4], [20, 12, 13, 5, 3.4], [26, 10, 23.6, 4.6, 3.4], [32, 10, 33, 4.6, 3.4], [38, 10, 41.6, 4.6, 3.4], [43, 12, 50, 5.4, 3.4], [46, 17, 54, 11, 2.8]]);
      cap(g, S._hc, [44, 18, 31, 16, 23, 19], 22);
      shape(g, [16.4, 21.6, 31, 20.4, 45.6, 21, 45.6, 30, 31, 30.4, 16.6, 30.6], black);
      line(g, [18, 24, 44, 23.4], '#3a3a4a', 0.6);
    }
  },
  front: function (g) { shape(g, [25.6, 35.6, 38.4, 35.6, 39.6, 41, 24.4, 41], '#22263a'); line(g, [32, 36, 32, 47], '#141726', 0.8); dot(g, 34.6, 43, 1.1, '#c8a050'); },
  prop: function (g, S) { if (!S.wa) return; g.save(); g.globalAlpha = 0.8; dot(g, 0, -8, 3.4, '#a060f0'); dot(g, 0, -8, 1.6, '#f0d8ff'); g.restore(); }
});



hero('faust', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 21, 41, 18, 37.6, 21, 34, 17.6, 30, 21, 26.6, 19, 24.6, 26, 24, 33], 34); shape(g, [43.4, 16, 46.6, 22, 46, 30, 44, 24], S._hc);
    dot(g, 21.6, 31.6, 1.2, red);
    if (S.wa) eyes(g, '#f0302a', 1.7);
  },
  front: function (g) { shape(g, [27, 38, 37, 38, 37, 47, 27, 47], '#2a4a9a'); line(g, [27, 38, 27, 47], gold, 1.1); line(g, [37, 38, 37, 47], gold, 1.1); line(g, [29.6, 42.4, 34.4, 42.4], gold, 1); line(g, [32, 40, 32, 45], gold, 1); },
  prop: function (g) { for (var i = 0; i < 5; i++) { dot(g, (i % 2) * 1.2 - 0.6, 2 + i * 2.4, 1.2, steel); dot(g, (i % 2) * 1.2 - 0.6, 2 + i * 2.4, 0.5, '#4a4f60'); } shape(g, [-1.4, 13.6, 1.4, 13.6, 0, 17.6], steel); }
});

hero('nostradamus', {
  hat: function (g, S) {
    if (S.wa) { cap(g, S._hc, [44, 14, 38, 10.6, 31, 10, 24, 13], 27); curve(g, 37, 10, 42.6, 15, 37.4, 23, S._hc, 1.5); brows(g); }
    else { cap(g, S._hc, [44, 19, 40, 16, 36, 19.6, 32, 16, 28, 20, 24.6, 18, 23, 24], 29); glasses(g, ink); }
  },
  front: function (g) { line(g, [26.6, 38, 32, 44, 37.4, 38], '#c0bcb0', 1.1); line(g, [22, 45.4, 42, 45.4], '#6a4a9a', 1.8); },
  prop: function (g) { line(g, [0, 5, 0, -22], ink, 2.4); line(g, [0, -2, 0, -22], '#d6dce6', 1.3); line(g, [-2.4, -2, 2.4, -2], '#3a8a5a', 1.6); }
});

hero('frankenstein', {
  hat: function (g, S) {
    oval(g, 18.6, 8.6, 4.2, 3.8, S._hc);
    cap(g, S._hc, [44, 14, 38, 10.6, 31, 10.4, 24, 14], 25);
    shape(g, [39, 10, 42.6, 11, 44.6, 20, 43.6, 27, 42, 19], S._hc);
    oval(g, 19.4, 30, 2.2, 2.2, black); dot(g, 19.4, 30, 0.8, '#4a4a5a');
  },
  front: function (g) { shape(g, [22, 38, 30, 38, 42, 47, 31, 47], '#8a8a4a'); line(g, [22, 38, 31, 47], '#c8a050', 0.9); line(g, [30, 38, 42, 47], '#c8a050', 0.9); },
  back: function (g, S) {
    oval(g, 11, 19, 7, 6, '#3a2a4a'); oval(g, 6.6, 26, 3.6, 4.4, '#3a2a4a', 0.4);
    dot(g, 8.6, 17.6, 1.5, white); dot(g, 13, 17.2, 1.5, white); dot(g, 8.8, 17.8, 0.6, red); dot(g, 13.2, 17.4, 0.6, red);
    line(g, [7.4, 21.6, 9, 23, 10.6, 21.6, 12.2, 23, 13.8, 21.6], white, 0.8);
    if (S.wa) { oval(g, 53, 22, 4.6, 4, '#4a2a3a'); dot(g, 53, 21.4, 1.4, '#f5cf3f'); dot(g, 53, 21.4, 0.5, ink); }
  }
});

hero('jekyll', {
  hat: function (g, S) {
    spikes(g, S._hc, [[19, 13, 12, 5.6, 3.2], [25, 10, 22, 4.6, 3.2], [32, 10, 32, 4.6, 3.2], [39, 10, 43, 4.6, 3.2], [44, 13, 52, 7, 3]]);
    cap(g, S._hc, [44, 14, 38, 11.6, 31, 11, 24, 14], 23);
    line(g, [33, 13.6, 34.4, 18.6], ink, 1.2); line(g, [39.6, 13.6, 38.4, 18.6], ink, 1.2);
    line(g, [24, 31.6, 30, 33], ink, 1.2); line(g, [41.6, 32.6, 44.6, 31], ink, 1.2); line(g, [35.6, 24.4, 37.8, 24.4], ink, 1);
    line(g, [30.8, 30.4, 34.6, 30.8], '#a8202a', 1); line(g, [38.6, 30.8, 42, 30.4], '#a8202a', 1);
    line(g, [35.6, 35.6, 37.6, 37.4], ink, 1); brows(g);
  },
  front: function (g) { line(g, [26, 38, 32, 45.4, 38, 38], black, 1.8); line(g, [22, 45.6, 42, 45.6], black, 1.6); },
  back: function (g, S) {
    if (!S.wa) return;
    shape(g, [22, 30, 12, 24, 7, 12, 10.6, 10, 15, 20, 24, 25], skin); line(g, [9, 15, 12.6, 14], ink, 1); line(g, [10.6, 19, 14, 18], ink, 1);
    shape(g, [41, 30, 51, 24, 56, 12, 52.4, 10, 48, 20, 39, 25], skin); line(g, [54, 15, 50.4, 14], ink, 1); line(g, [52.4, 19, 49, 18], ink, 1);
  }
});

hero('phantom', {
  hat: function (g, S) {
    if (S.wa) {
      cap(g, '#f0f0f4', [44, 20, 41, 15, 37.6, 20, 34, 14.6, 30.6, 20.6, 27, 15, 23.6, 21, 23, 34], 36);
      spikes(g, '#f0f0f4', [[19, 12, 12, 6, 3], [27, 10, 25, 4.8, 3], [35, 10, 38, 4.8, 3], [43, 12, 50, 7, 3]]);
      line(g, [28, 31.6, 32, 33], '#a8202a', 1); line(g, [40, 33, 44, 31.4], '#a8202a', 1);
    } else {
      shape(g, [16.6, 30, 17, 16, 22, 17, 23, 22, 22, 27, 23.4, 32, 19.6, 33], S._hc); shape(g, [43, 16, 46.4, 17, 46, 24, 44, 21], S._hc);
      oval(g, 31, 15.6, 18.4, 3.2, '#f4f2ec', -0.04);
      shape(g, [20.4, 15, 21.6, 4.6, 27, 2.6, 31, 4.6, 35.6, 2.6, 41, 4.6, 42, 14.6, 31, 12.6], '#f4f2ec');
      shape(g, [20.6, 14.6, 20.9, 11.4, 31, 9.2, 41.6, 11, 41.9, 14.2, 31, 12.4], '#a8202a');
    }
  },
  front: function (g) { shape(g, [28, 38, 36, 38, 34.6, 47, 29.4, 47], '#f4f2ec'); shape(g, [30.8, 38.6, 33.2, 38.6, 33.8, 44, 32, 46.4, 30.2, 44], '#d8d4cc'); line(g, [28, 38, 29.4, 47], black, 1.2); line(g, [36, 38, 34.6, 47], black, 1.2); }
});

hero('medusa', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 19.6, 33, 18.6, 25.6, 20, 24.6, 34], 35); shape(g, [43.4, 15, 46.8, 21, 46.2, 33, 44, 24], S._hc);
    curve(g, 20, 31, 16.6, 34, 20, 37, gold, 1.3); dot(g, 20.4, 37.4, 0.9, gold);
    if (S.wa) { shape(g, [47, 14, 49, 10.4, 51, 14, 53.6, 11.6, 52.6, 16, 49, 17.6, 45.6, 16], '#ff9db8'); }
  },
  back: function (g, S) {
    shape(g, [22, 22, 12, 26, 9, 42, 13, 47, 23, 47, 24, 30], S._hc);
    curve(g, 44, 40, 56, 34, 50, 22, '#f4f2ec', 3.4); curve(g, 50, 22, 47, 15, 53, 12, '#f4f2ec', 3.2); oval(g, 54, 11, 3, 2.4, '#f4f2ec', -0.4);
    dot(g, 55, 10.4, 0.6, ink); shape(g, [51.6, 8.6, 55, 7.4, 55.6, 9.6, 52.4, 10.4], '#ff9db8');
  },
  front: function (g) { line(g, [26, 38, 32, 44.6, 38, 38], gold, 1.3); line(g, [22, 45.6, 42, 45.6], gold, 1.4); }
});



hero('huatuo', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 20, 40.6, 14, 36, 13, 32, 18, 28, 22, 25, 30], 32); shape(g, [43.4, 15, 46.6, 21, 46, 31, 44, 24], S._hc);
    line(g, [16, 29, 17.6, 32], '#8a5ac0', 1.6); line(g, [45, 28, 45.6, 31], '#8a5ac0', 1.4); line(g, [24.6, 27, 25, 30.6], '#8a5ac0', 1.3);
    shape(g, [15, 12, 8, 6.6, 6.4, 12.6, 10, 15], '#8ad0c8'); shape(g, [15, 13, 9, 20, 13, 21.6, 16, 17], '#ff9db8'); dot(g, 15, 12.6, 1.1, ink);
    if (S.wa) { shape(g, [50, 8, 53.6, 5, 53, 9.6], '#8ad0c8'); shape(g, [50, 8.6, 54, 11, 51, 12.4], '#ff9db8'); }
  },
  back: function (g) {
    shape(g, CAPE, '#f4f4f0'); shape(g, [7, 38, 21.6, 38, 22, 47, 5, 47], '#8ad0c8'); line(g, [5.4, 46, 22, 46], '#ff9db8', 1.6);
    line(g, [12, 26, 9.6, 38], '#b8c8c4', 0.6); line(g, [17, 24, 15.6, 38], '#b8c8c4', 0.6);
  },
  front: function (g) { line(g, [27, 38, 32, 43, 37, 38], white, 1.1); dot(g, 33.6, 43.6, 1, '#c8a050'); line(g, [22, 46, 42, 46], white, 1.4); }
});

hero('hippocrates', {
  hat: function (g, S) {
    cap(g, S._hc, [44, 20, 41.6, 14, 37, 12.6, 33, 17, 28, 21, 25, 29, 24.4, 34], 35); shape(g, [43.4, 15, 46.8, 21, 46.2, 33, 44, 24], S._hc);
    [[22.6, 19.6], [45, 18.6]].forEach(function (p) { [[0, -1.6], [1.5, -0.6], [1.5, 0.9], [0, 1.8], [-1.5, 0.9], [-1.5, -0.6]].forEach(function (d) { dot(g, p[0] + d[0], p[1] + d[1], 0.9, '#5ac8f0'); }); dot(g, p[0], p[1], 0.7, white); });
    if (S.wa) { g.save(); g.globalAlpha = 0.7; shape(g, [49, 6, 55, 9, 52, 15], '#ffd870'); g.restore(); }
  },
  back: function (g, S) { shape(g, [22, 22, 12, 26, 9, 42, 13, 47, 23, 47, 24, 30], S._hc); curve(g, 14.6, 30, 12.6, 38, 15, 45, '#c06a22', 0.7); },
  front: function (g) { shape(g, [32, 40.6, 27, 38.4, 27.6, 43.6], red); shape(g, [32, 40.6, 37, 38.4, 36.4, 43.6], red); dot(g, 32, 40.8, 1.1, '#a8202a'); }
});

hero('schweitzer', {
  hat: function (g, S) {
    shape(g, [20, 9, 12, 5, 5, 12, 5, 28, 9, 34, 10.6, 20, 16, 13.6], S._hc);
    cap(g, S._hc, [44, 21, 41.6, 15, 37, 13, 33, 18, 28, 22, 25, 30], 31); shape(g, [43.4, 15, 46.6, 21, 46, 31, 44, 24], S._hc);
    shape(g, [16.4, 15.6, 17.6, 9.6, 24, 5.6, 31, 4.6, 39, 5.8, 45.4, 11, 46, 14.6, 31, 9.6], '#c8302e');
    [[23, 9.6], [30, 7], [38, 8.4]].forEach(function (p) { dot(g, p[0], p[1], 0.8, white); });
    dot(g, 19.8, 30.4, 0.9, steel); dot(g, 19.6, 32.6, 0.9, steel);
  },
  front: function (g) { line(g, [26, 38, 27, 47], '#5e5270', 1.6); line(g, [38, 38, 37, 47], '#5e5270', 1.6); line(g, [26.6, 44, 37.4, 44], '#5e5270', 1.4); },
  prop: function (g) { line(g, [0, 6, 0, -14], ink, 2.8); line(g, [0, 6, 0, -14], steel, 1.6); shape(g, [-3.4, -13, -3.4, -19.6, -1.2, -17, 1.2, -17, 3.4, -19.6, 3.4, -13, 0, -11.6], steel); }
});



hero('wusong', {
  hat: function (g, S) {
    shape(g, [15.6, 25, 14.6, 14, 16.6, 5.6, 20.4, 11.6, 22.6, 4.8, 26.4, 11, 29.4, 4.6, 32.6, 11, 35.8, 4.6, 38.8, 11, 42, 4.8, 44, 11.6, 47.6, 6, 46.8, 20, 43, 18, 31, 16.6, 23.6, 19, 22.4, 25], S._hc);      // 그림 틀의 위 끝이 4.5쯤이라 그 안에서 곧게 세운다
    [[22.6, 9, 22.4, 15], [29.4, 8, 29.4, 14.6], [35.8, 8, 36, 14.6], [42, 9, 42.2, 15]].forEach(function (p) { line(g, p, '#3a5a46', 0.7); });
    if (S.wa) { line(g, [10, 6, 13, 10, 10.6, 11, 14, 16], '#f0c860', 1); line(g, [52, 4, 49.6, 8, 52.6, 9, 50, 13], '#f0c860', 1); }
  },
  front: function (g) { line(g, [26, 38, 32, 44, 38, 38], '#e8802a', 1.5); line(g, [32, 44, 32, 47], '#e8802a', 1.3); },
  back: function (g) { line(g, [17, 46, 9, 2], '#7a4a2c', 1.8); line(g, [9, 2, 6, 14], '#d8d4cc', 0.6); dot(g, 6, 15, 1.7, red); dot(g, 6, 14.2, 0.8, white); }
});

hero('kenshiro', {
  hat: function (g, S) {
    spikes(g, S._hc, [[20, 12, 16, 6, 3], [26, 10, 25, 4.8, 3], [33, 10, 34, 4.8, 3], [40, 11, 45, 5.6, 3]]);
    cap(g, S._hc, [44, 15, 37, 13, 31, 14.6, 25, 16], 20);
    shape(g, [15.6, 20, 22.6, 19.6, 22.4, 27.6, 16.4, 28], '#4a3036');
    line(g, [31.4, 30.4, 34.2, 30.6], '#5a3a3a', 0.8); line(g, [39, 30.6, 41.6, 30.4], '#5a3a3a', 0.8);
  },
  back: function (g) { shape(g, [22, 40, 19, 31, 24, 27.6, 32, 27, 40, 27.6, 44.6, 31, 42, 40], '#c8302e'); },
  front: function (g) { line(g, [25, 38.6, 32, 42, 39, 38.6], '#c8302e', 2.2); dot(g, 34.6, 44.4, 1.1, '#c8a050'); },
  prop: function (g, S) { if (!S.wa) return; line(g, [-5, -4, -2, -1, -4, 0, 0, 3], black, 1.2); line(g, [5, -5, 2, -2, 4.4, -1, 1, 3], red, 1); }
});

hero('ali', {
  hat: function (g, S) {
    shape(g, [22, 12, 18, 7, 11, 6, 6, 11, 5, 21, 9, 16, 15, 12.6, 19, 15], S._hc); dot(g, 21.4, 12.4, 1.4, ink);
    curve(g, 35, 21.4, 29, 19.6, 26, 27, white, 1.6); curve(g, 38.4, 21.4, 44, 19.6, 47, 26.6, white, 1.6);
    oval(g, 18.6, 27, 2, 4, skin);
    if (S.wa) { g.save(); g.globalAlpha = 0.7; line(g, [49, 4, 55, 4], gold, 1.2); line(g, [52, 1, 52, 7], gold, 1.2); g.restore(); }
  },
  front: function (g) { line(g, [26, 38, 32, 45, 38, 38], black, 1.6); line(g, [22, 46, 42, 46], black, 1.8); }
});

hero('choibaedal', {
  hat: function (g, S) {
    [[18, 19], [17, 12], [21, 7], [27, 4.6], [34, 4.6], [40, 7], [45, 12], [46, 18]].forEach(function (p) { oval(g, p[0], p[1], 4, 3.8, S._hc); });
    cap(g, S._hc, [44, 19, 40.6, 15, 37, 19.6, 33.6, 14.6, 30, 20, 26.6, 15, 23.6, 21], 27);
    [[22, 8], [29, 6], [37, 7], [43, 12]].forEach(function (p) { line(g, [p[0], p[1], p[0] + 2, p[1] - 1.6], '#4a8a5a', 0.9); });
    [[30, 30.6], [32, 31.6], [41, 30.4], [42.8, 31.4]].forEach(function (p) { dot(g, p[0], p[1], 0.55, '#8a5a3a'); });
    if (S.wa) { line(g, [8, 10, 11, 14, 8.6, 15, 12, 20], '#7af0b0', 1); line(g, [52, 6, 49.6, 10, 52.6, 11, 50, 15], '#7af0b0', 1); }
  },
  front: function (g) { shape(g, [27, 37.6, 37, 37.6, 36, 40.6, 28, 40.6], '#c8ccd6'); line(g, [29.6, 38, 29.6, 40.4], ink, 0.5); line(g, [32, 38, 32, 40.4], ink, 0.5); line(g, [34.4, 38, 34.4, 40.4], ink, 0.5); line(g, [25, 41, 28, 47], white, 1); line(g, [39, 41, 36, 47], white, 1); line(g, [22, 46.4, 42, 46.4], '#c8302e', 1.6); }
});
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_OPN_IDS) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function spiky(g, c) { face(g, [15, 22, 11, 10, 18, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 44, 11, 51, 9, 47, 22, 41, 15, 31, 14, 21, 15], c); }
function locks(g, c) { face(g, [16, 20, 14, 32, 18.4, 32, 21, 20], c); face(g, [44, 18, 47, 31, 44, 32, 42, 20], c); }

function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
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


hero('mihawk', function (g, S) {
  hair(g, black); face(g, [9, 13.6, 53, 13.6, 49, 9.6, 13, 9.6], '#2a2030'); face(g, [20, 10, 42, 10, 40, 3, 22, 3], '#2a2030');
  curve(g, 40, 5, 47, 1.6, 53, 6, S.wa ? cream : white, 1.8);
  eyes(g, yellow); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink);
  face(g, [35, 33.4, 41, 33.4, 38, 37.6], black); line(g, [25, 26, 27, 31], black, 1);
}, function (g) { cape(g, '#2a2030'); }, function (g, S) {
  blade(g, '#2a2a34', 34, 3); line(g, [1.2, 0, 1.2, -33], S.wa ? '#7ac45a' : steel, 0.8);
  line(g, [-7, -3, 7, -3], ink, 3.2); line(g, [-7, -3, 7, -3], gold, 1.8); dot(g, 0, -3, 1.3, sky);
  if (S.pose === 'atk' || S.wa) curve(g, -9, -30, 0, -40, 9, -30, '#7ac45a', 1.2);
}, function (g) { chest(g, '#4a2a3a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], skin); line(g, [32, 39.6, 32, 45], gold, 1); line(g, [30.2, 41.4, 33.8, 41.4], gold, 1); });

hero('trunks', function (g, S) {
  if (S.wa) { nape(g, yellow); hair(g, yellow); spiky(g, yellow); return; }
  hair(g, '#b9a3e0'); face(g, [16, 20, 15, 27, 19, 27, 21, 20], '#b9a3e0'); line(g, [31, 6, 32, 13.4], '#7a68a8', 0.7);
}, function (g) {
  line(g, [22, 42, 10, 12], ink, 3); line(g, [22, 42, 10, 12], '#a8703c', 1.6); line(g, [8.4, 16, 14.4, 13.6], gold, 2);
}, function (g, S) {
  blade(g, silver, 26, 2); line(g, [-4.4, -2, 4.4, -2], ink, 2.8); line(g, [-4.4, -2, 4.4, -2], gold, 1.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -22, -9, -27], cream, 1); line(g, [6, -22, 9, -27], cream, 1); }
}, function (g) { chest(g, '#3f4fa8'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], black); line(g, [22, 45.4, 42, 45.4], '#e8862a', 1.4); });

hero('himmel', function (g, S) {
  hair(g, '#7ab8e8'); face(g, [16, 20, 15, 30, 19, 30, 21, 20], '#7ab8e8'); face(g, [24, 13, 28, 21, 33, 13.4], '#7ab8e8');
  dot(g, 41.6, 27.6, 0.55, ink);
  if (S.wa) { dot(g, 13, 8, 1.5, sky); dot(g, 13, 8, 0.6, white); dot(g, 50, 6, 1.5, sky); dot(g, 50, 6, 0.6, white); dot(g, 8, 17, 1.2, sky); }
}, function (g) { cape(g, white); line(g, [10, 27, 7, 46], blue, 1.2); }, function (g, S) {
  blade(g, silver, 26, 2.2); face(g, [-6, -1, 0, -4.6, 6, -1, 0, 1], gold); dot(g, 0, -1.6, 1.2, blue);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, -24, 1.3, sky); dot(g, 5, -27, 1.3, sky); dot(g, 0, -30, 0.8, white); }
}, function (g) { chest(g, white); line(g, [22, 38.6, 32, 44, 42, 38.6], blue, 1.5); dot(g, 32, 44.4, 1.5, gold); });


hero('minato', function (g, S) {
  spiky(g, '#f2d25c'); locks(g, '#f2d25c');
  face(g, [20, 13.6, 43, 13.6, 43, 17, 20, 17], '#2f4fa8'); face(g, [26, 13.8, 38, 13.8, 38, 16.8, 26, 16.8], silver); line(g, [30, 15.3, 34, 15.3], steel, 0.7);
  if (S.wa) { line(g, [8, 6, 3, 2], yellow, 1.2); line(g, [54, 6, 59, 2], yellow, 1.2); line(g, [6, 16, 1, 16], yellow, 1); }
}, function (g) {
  cape(g, white); face(g, [6, 47, 8, 41, 11, 45.6, 13.4, 40, 16, 45.6, 19, 41, 22, 47], red);
}, function (g, S) {
  line(g, [0, 5, 0, -15], ink, 2.6); line(g, [0, 5, 0, -15], silver, 1.2);
  line(g, [-4, -5, 4, -5], ink, 2.2); line(g, [-4, -5, -4, -11], ink, 2.2); line(g, [4, -5, 4, -11], ink, 2.2);
  line(g, [-4, -5, 4, -5], silver, 1); line(g, [-4, -5, -4, -11], silver, 1); line(g, [4, -5, 4, -11], silver, 1);
  face(g, [-1.6, 0.6, 1.6, 0.6, 1.6, 5, -1.6, 5], cream);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -14, -12, -18], yellow, 1); line(g, [8, -14, 12, -18], yellow, 1); }
}, function (g) { chest(g, '#4f7a4a'); line(g, [27, 38, 27, 47], '#2f4a2f', 0.8); line(g, [37, 38, 37, 47], '#2f4a2f', 0.8); face(g, [28, 38, 36, 38, 32, 42], '#2f4fa8'); });

hero('maitogai', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43, 16, 31, 15, 19, 17], black); curve(g, 22, 9.6, 28, 6.4, 36, 8.4, white, 1);
  line(g, [27.4, 20.4, 33, 20.8], black, 1.9); line(g, [36.4, 20.8, 42, 20.4], black, 1.9);
  face(g, [33, 30.6, 41, 30.6, 40, 33, 34, 33], white); dot(g, 42.6, 30, 1.1, cream);
  if (S.wa) { curve(g, 12, 12, 7, 5, 12, -1, red, 1.4); curve(g, 50, 12, 55, 5, 50, -1, red, 1.4); curve(g, 8, 24, 3, 18, 6, 11, '#ff7a5a', 1); }
}, null, function (g, S) {
  oval(g, 0, -4, 3.8, 3.8, skin); line(g, [-0.6, -7, -0.6, -13], ink, 3); line(g, [-0.6, -7, -0.6, -13], skin, 1.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -14, -8, -17], cream, 0.9); line(g, [4, -14, 7, -17], cream, 0.9); line(g, [-0.6, -16, -0.6, -19], cream, 0.9); }
}, function (g) {
  chest(g, '#3f8a4a'); face(g, [24, 38, 40, 38, 40, 44.6, 24, 44.6], '#5a7a4a'); line(g, [29, 39, 29, 44], '#2f4a2f', 0.7); line(g, [35, 39, 35, 44], '#2f4a2f', 0.7);
  line(g, [22, 45.8, 42, 45.8], red, 1.6); dot(g, 32, 45.8, 1.3, silver);
});

hero('buggy', function (g, S) {
  hair(g, '#3f8fd8'); face(g, [15, 17, 7, 20, 9, 30, 16, 27], '#3f8fd8'); face(g, [46, 16, 54, 19, 52, 28, 46, 25], '#3f8fd8');
  face(g, [14, 12.4, 48, 12.4, 44, 4, 18, 4], orange); dot(g, 31, 8.4, 2.2, white); dot(g, 30.2, 8, 0.5, ink); dot(g, 31.8, 8, 0.5, ink);
  line(g, [27.6, 19.6, 33, 21.4], '#3f6fd0', 0.9); line(g, [27.6, 21.4, 33, 19.6], '#3f6fd0', 0.9);
  dot(g, 36, 28.4, 3, red); dot(g, 35.2, 27.4, 0.8, '#ff9a8a');
  if (S.wa) { dot(g, 55, 8, 1, cream); dot(g, 6, 9, 1, cream); }
}, null, function (g, S) {
  var up = S.wa ? -7 : 0;
  if (S.wa) { dot(g, 0, 1, 0.9, cream); dot(g, 0, -2, 0.9, cream); }
  oval(g, 0, -4 + up, 3.6, 3.6, white);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7 + up, i * 5, -17 + up], ink, 2); line(g, [i * 2, -7 + up, i * 5, -17 + up], silver, 1); }
}, function (g) { chest(g, white); line(g, [25, 38, 25, 47], red, 1.8); line(g, [29.6, 38, 29.6, 47], red, 1.8); line(g, [34.4, 38, 34.4, 47], red, 1.8); line(g, [39, 38, 39, 47], red, 1.8); });


hero('vegeta', function (g, S) {
  if (S.wa) nape(g, yellow);
  face(g, [16, 20, 15, 8, 19, 10, 20, 1.6, 25, 6, 28, 1, 31, 5, 34, 1, 37, 6, 42, 1.6, 43, 10, 47, 8, 46, 20, 41, 14.6, 36, 13, 32, 17.6, 28, 13, 21, 14.6], S.wa ? yellow : black);
  line(g, [27.6, 21.2, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42, 21.2], ink, 1.1);
}, null, function (g, S) {
  dot(g, 0, -11, S.pose === 'atk' || S.wa ? 6 : 4.4, '#8fd0ff66'); dot(g, 0, -11, 2.8, S.wa ? cream : sky); dot(g, 0, -11, 1.2, white);
  oval(g, 0, -3, 3.4, 3, white);
}, function (g) { chest(g, white); face(g, [27, 41, 37, 41, 36, 47, 28, 47], '#e8c64a'); face(g, [22, 38, 25.6, 38, 25.6, 47, 22, 47], '#2f4fa8'); face(g, [42, 38, 38.4, 38, 38.4, 47, 42, 47], '#2f4fa8'); });

hero('frieza', function (g, S) {
  var body = S.wa ? '#f2c84a' : white;
  oval(g, 31, 20, 15.2, 14.4, body); oval(g, 31, 10, 9.4, 6, S.wa ? '#8a5ac8' : purple);
  face(g, [25.6, 22.4, 31.4, 24.2, 30.6, 26.8, 26, 26.2], red); face(g, [36, 24.2, 42.4, 22.4, 42, 26.2, 36.6, 26.8], red);
  dot(g, 29, 24.8, 0.6, ink); dot(g, 39, 24.8, 0.6, ink);
  curve(g, 33, 31.4, 36.6, 32.6, 40, 31.2, purple, 0.9); line(g, [21, 25, 23, 30], purple, 0.8); line(g, [45, 24, 44.4, 29], purple, 0.8);
}, function (g, S) { curve(g, 21, 45, 6, 46, 5, 29, ink, 4.4); curve(g, 21, 45, 6, 46, 5, 29, S.wa ? '#f2c84a' : white, 2.8); }, function (g, S) {
  oval(g, 0, -3, 3, 3, S.wa ? '#f2c84a' : white); line(g, [0, -5, 0, -11], ink, 2.2); line(g, [0, -5, 0, -11], S.wa ? '#f2c84a' : white, 1.1);
  dot(g, 0, -13, S.pose === 'atk' || S.wa ? 3.6 : 2.4, '#ff7ab877'); dot(g, 0, -13, 1.3, '#ffd0e8');
  if (S.pose === 'atk' || S.wa) line(g, [0, -13, 9, -24], '#ff7ab8', 1.1);
}, function (g, S) { chest(g, S.wa ? '#f2c84a' : white); oval(g, 32, 42.4, 4.6, 3.4, S.wa ? '#8a5ac8' : purple); });

hero('ochako', function (g) {
  hair(g, '#8a5a34'); locks(g, '#8a5a34');
  dot(g, 26.4, 28.6, 1.9, '#ff9db8bb'); dot(g, 42.6, 28.6, 1.9, '#ff9db8bb');
}, null, function (g, S) {
  oval(g, 0, -4, 3.6, 3.8, skin); dot(g, -2.4, -7.4, 0.8, pink); dot(g, -0.8, -8.2, 0.8, pink); dot(g, 0.9, -8.2, 0.8, pink); dot(g, 2.5, -7.4, 0.8, pink);
  face(g, [-5, -15, -1, -19, 4, -17, 5, -13, 0, -11], grey); line(g, [-2, -16, 1, -14], '#6a6a74', 0.6);
  if (S.pose === 'atk' || S.wa) { face(g, [5, -24, 9, -26, 11, -22, 7, -20], grey); face(g, [-10, -24, -6, -27, -4, -23, -8, -21], grey); dot(g, 1, -23, 0.8, cream); }
}, function (g) { chest(g, black); face(g, [27, 38, 37, 38, 35.4, 47, 28.6, 47], '#f4a8bc'); dot(g, 24.6, 40.4, 1.3, '#f4a8bc'); dot(g, 39.4, 40.4, 1.3, '#f4a8bc'); });


hero('jinbe', function (g, S) {
  dot(g, 31, 3, 3.4, black); face(g, [18, 14, 20, 7, 31, 4.4, 42, 7, 45, 13, 31, 10], black);
  oval(g, 31, 21.4, 14.6, 13.4, '#5a9ad8');
  dot(g, 30.4, 24.4, 1.7, white); dot(g, 30.7, 24.4, 0.8, ink); dot(g, 39, 24.4, 1.7, white); dot(g, 39.3, 24.4, 0.8, ink);
  line(g, [27, 20.6, 33, 22], '#f2e6b0', 1.8); line(g, [36.6, 22, 42.4, 20.6], '#f2e6b0', 1.8);
  face(g, [31.6, 31.6, 33, 26.6, 34.6, 31.6], white); face(g, [39.4, 31.6, 41, 26.6, 42.6, 31.6], white); line(g, [31, 31.8, 43, 31.8], ink, 0.7);
  if (S.wa) { curve(g, 10, 14, 6, 6, 13, 2, sky, 1.3); curve(g, 52, 14, 56, 6, 49, 2, sky, 1.3); }
}, null, function (g, S) {
  oval(g, 0, -4, 4, 4.2, '#5a9ad8'); line(g, [-2, -7.4, -2, -3.4], ink, 0.6); line(g, [0.4, -7.8, 0.4, -3.4], ink, 0.6);
  face(g, [0, -18, 3.4, -12.6, 0, -9.6, -3.4, -12.6], sky); dot(g, -0.8, -12.4, 0.8, white);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -11, -10, -18, -4, -22, sky, 1.2); curve(g, 8, -11, 10, -18, 4, -22, sky, 1.2); }
}, function (g) { chest(g, '#c8a04a'); line(g, [26, 38, 32, 46], brown, 1.5); line(g, [38, 38, 32, 46], brown, 1.5); dot(g, 25, 44, 1.2, '#e8c64a'); dot(g, 39, 44, 1.2, '#e8c64a'); });

hero('akainu', function (g, S) {
  face(g, [16, 22, 17, 14, 21, 14, 21.6, 23], black);
  face(g, [18, 14, 44, 14, 43, 6, 19, 6], white); face(g, [18, 14, 46, 14, 50, 17, 18, 17], '#2f4fa8'); line(g, [22, 11.4, 41, 11.4], '#2f4fa8', 1.2);
  line(g, [27, 21, 33, 22.6], ink, 1.2); line(g, [36.6, 22.6, 42.6, 21], ink, 1.2);
  line(g, [39, 31.6, 46.4, 32.6], ink, 2.4); line(g, [39, 31.6, 46.4, 32.6], brown, 1.3); dot(g, 46.8, 32.6, 0.9, S.wa ? yellow : orange);
  if (S.wa) curve(g, 48, 30, 51, 26, 48, 22, grey, 0.8);
}, function (g) { cape(g, white); dot(g, 20, 24, 2.2, gold); line(g, [10, 27, 7, 46], '#2f4fa8', 1); }, function (g, S) {
  oval(g, 0, -6, 5.2, 5.6, '#3a1a14'); line(g, [-3, -9, 0, -5, 3, -8], orange, 1.2); line(g, [-2, -3, 1, -1.6], yellow, 0.9); dot(g, -1, -7, 0.8, yellow);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, 0.6, 1.2, orange); dot(g, 4, 2, 1, red); line(g, [-3, -1, -3.6, 2.4], orange, 1.3); line(g, [3, -1.4, 3.4, 1], red, 1.1); }
}, function (g) { chest(g, '#a8322c'); face(g, [28.6, 38, 35.4, 38, 32, 43], white); dot(g, 25.6, 41.4, 1.7, pink); dot(g, 25.6, 41.4, 0.7, red); line(g, [26.8, 42.8, 28, 44.6], leaf, 0.9); });

hero('koby', function (g, S) {
  hair(g, '#f08ab0'); face(g, [18.6, 11, 44.4, 11, 45.4, 14.6, 17.8, 14.6], '#3f6fd0');
  dot(g, 27, 10, 2.7, ink); dot(g, 27, 10, 1.8, sky); dot(g, 35.4, 10, 2.7, ink); dot(g, 35.4, 10, 1.8, sky); line(g, [29.6, 10, 32.8, 10], ink, 0.8);
  line(g, [36.6, 18.6, 40.4, 21.4], '#b84a4a', 0.8); line(g, [40.4, 18.6, 36.6, 21.4], '#b84a4a', 0.8);
  if (S.wa) { line(g, [11, 9, 7, 6], sky, 1.1); line(g, [51, 9, 55, 6], sky, 1.1); }
}, function (g) { cape(g, white); line(g, [10, 27, 7, 46], '#2f4fa8', 1); }, function (g, S) {
  fist(g, skin, 1);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -8, -8, -15, -2, -17, sky, 1.2); curve(g, 7, -8, 8, -15, 2, -17, sky, 1.2); dot(g, 0, -14, 1, white); }
}, function (g) { chest(g, white); face(g, [26, 38, 38, 38, 32, 45.4], '#2f4fa8'); line(g, [22, 46.2, 42, 46.2], '#2f4fa8', 1.2); });


hero('kaido', function (g, S) {
  face(g, [14, 35, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 35, 44.4, 35, 45, 20, 40, 14, 31, 13, 22, 15, 19.6, 35], black);
  face(g, [19, 11, 9, 8.6, 5, 1.4, 11, 4, 15, 4, 23, 7], '#d8c08a'); face(g, [43, 7, 48, 4, 52, 4, 57, 1.4, 55, 9, 47, 11.6], '#d8c08a');
  line(g, [27, 21, 33, 22.6], ink, 1.2); line(g, [36.6, 22.6, 42.6, 21], ink, 1.2);
  line(g, [35.6, 30.6, 32.6, 37.6], black, 1.4); line(g, [39.6, 30.6, 43.4, 37.6], black, 1.4);
}, function (g) { cape(g, '#3a2a5a'); }, function (g, S) {
  line(g, [0, 9, 0, -29], ink, 6); line(g, [0, 9, 0, -29], '#4a4458', 4.2); line(g, [0, 9, 0, 2], brown, 2.6);
  for (var i = 0; i < 5; i++) { dot(g, i % 2 ? 1.8 : -1.8, -4 - i * 5.4, 1, silver); }
  if (S.pose === 'atk' || S.wa) line(g, [6, -30, 3.6, -23, 7.6, -22, 4.6, -14], yellow, 1.1);
}, function (g) { chest(g, purple); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#e8b890'); line(g, [22, 45.4, 42, 45.4], '#e8e0c8', 1.8); line(g, [30, 40, 34, 43], '#c85a4a', 0.8); });

hero('sabo', function (g) {
  hair(g, '#f2d25c'); locks(g, '#f2d25c');
  face(g, [13, 11.6, 49, 11.6, 48, 8.4, 14, 8.4], black); face(g, [19.6, 8.6, 42.4, 8.6, 41.6, 1, 20.4, 1], black); line(g, [20.4, 7.4, 41.6, 7.4], '#7a3a2a', 1.2);
  dot(g, 27, 4.4, 2.6, ink); dot(g, 27, 4.4, 1.7, sky); dot(g, 35.4, 4.4, 2.6, ink); dot(g, 35.4, 4.4, 1.7, sky); line(g, [29.6, 4.4, 32.8, 4.4], ink, 0.8);
  dot(g, 39.4, 22.2, 3, '#c8584888'); dot(g, 41, 20.6, 1.6, '#c8584888');
}, function (g) { cape(g, black); }, function (g, S) {
  staff(g, steel, 30); line(g, [-1.6, -30, 1.6, -30], ink, 2.4); line(g, [-1.4, -8, 1.4, -8], ink, 1.6);
  if (S.pose === 'atk' || S.wa) flame(g, 0, -31, 0.8, orange, yellow);
}, function (g) { chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 35, 43.6, 32, 46, 29, 43.6], white); dot(g, 25.4, 42, 0.9, gold); dot(g, 38.6, 42, 0.9, gold); });

hero('stark', function (g, S) {
  face(g, [15, 21, 13, 9, 19, 11, 22, 4, 27, 9, 31, 2, 36, 9, 41, 4, 44, 11, 49, 9, 47, 21, 41, 15, 36, 16.6, 31, 13, 26, 16.6, 21, 15], '#c8322c');
  if (!S.wa) { face(g, [48.6, 13, 50.4, 16.4, 48.6, 18, 46.8, 16.4], sky); }
}, null, function (g, S) {
  staff(g, brown, 27);
  face(g, [0.6, -28, 8, -32, 10.4, -23, 8, -14, 0.6, -18], silver); line(g, [8, -31, 10, -23, 8, -15], S.wa ? cream : white, 1.1);
  face(g, [-0.6, -27, -5, -26, -5, -20, -0.6, -19], steel);
  if (S.pose === 'atk' || S.wa) curve(g, 5, -37, 13, -24, 6, -9, cream, 1.3);
}, function (g) { chest(g, '#a8322c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3a2d26'); line(g, [22, 45.4, 42, 45.4], brown, 1.5); });


hero('usopp', function (g, S) {
  hair(g, black); dot(g, 15, 22, 3.2, black); dot(g, 14, 28, 3, black); dot(g, 17, 33, 2.6, black);
  face(g, [17, 13.4, 45, 13.4, 44, 7, 24, 4, 18, 7], '#8a8a4a');
  dot(g, 28, 10.6, 2.8, ink); dot(g, 28, 10.6, 1.8, '#f2c84a'); dot(g, 36.4, 10.6, 2.8, ink); dot(g, 36.4, 10.6, 1.8, '#f2c84a'); line(g, [30.8, 10.6, 33.6, 10.6], ink, 0.8);
  line(g, [37, 27.4, 52.6, 26.4], ink, 3.4); line(g, [37, 27.4, 52.4, 26.4], skin, 2);
}, null, function (g, S) {
  line(g, [0, 7, 0, -6], ink, 2.8); line(g, [0, -6, -5.6, -16], ink, 2.8); line(g, [0, -6, 5.6, -16], ink, 2.8);
  line(g, [0, 7, 0, -6], '#3f8a4a', 1.4); line(g, [0, -6, -5.6, -16], '#3f8a4a', 1.4); line(g, [0, -6, 5.6, -16], '#3f8a4a', 1.4);
  curve(g, -5.6, -16, 0, S.pose === 'atk' ? -6 : -11, 5.6, -16, brown, 1);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -12, 1.9, leaf); line(g, [0, -13.6, -1.6, -17], leaf, 0.9); line(g, [0, -13.6, 2, -16.6], leaf, 0.9); }
}, function (g) { chest(g, '#7a5a2c'); line(g, [26, 38, 26, 47], '#4a3520', 1.4); line(g, [38, 38, 38, 47], '#4a3520', 1.4); face(g, [22, 44, 42, 44, 42, 47, 22, 47], white); });

hero('krillin', function (g) {
  for (var i = 0; i < 3; i++) { dot(g, 32.6, 10 + i * 2.7, 0.75, ink); dot(g, 36.2, 10 + i * 2.7, 0.75, ink); }
  curve(g, 22, 12, 27, 8, 33, 7.4, white, 0.9);
}, null, function (g, S) {
  oval(g, 0, -3, 3.2, 3, skin);
  oval(g, 0, -12, 8.4, 2.8, cream); line(g, [-8, -12, 8, -12], yellow, 0.8);
  line(g, [-9.6, -12, -11.6, -13.4], yellow, 1); line(g, [9.6, -12, 11.6, -13.4], yellow, 1);
  if (S.pose === 'atk' || S.wa) { oval(g, 1, -19, 6.4, 2.2, cream); line(g, [-5, -19, 7, -19], yellow, 0.7); }
}, function (g) { chest(g, orange); face(g, [28, 38, 36, 38, 32, 43], '#2f4fa8'); line(g, [22, 45.6, 42, 45.6], '#2f4fa8', 1.8); });

hero('fern', function (g, S) {
  face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 43, 16.4, 31, 15.4, 21, 16.4, 19.6, 41], '#7a4fa8');
  dot(g, 21.6, 18.4, 1.2, white); dot(g, 21.6, 21.2, 1, white);
  if (S.wa) {
    dot(g, 26.6, 29, 2.2, '#ff9db8cc'); dot(g, 42.6, 29, 2.2, '#ff9db8cc');
    line(g, [50, 4, 53, 7], red, 1.2); line(g, [53, 4, 50, 7], red, 1.2); line(g, [50, 9.4, 53, 9.4], red, 1.2);
  }
}, null, function (g, S) {
  staff(g, brown, 30); curve(g, -4.4, -30, 0, -39, 4.4, -30, gold, 1.8); dot(g, 0, -31.6, 2, red); dot(g, -0.6, -32.2, 0.6, white);
  if (S.pose === 'atk' || S.wa) { dot(g, 7, -34, 1.2, cream); dot(g, 10, -29, 1, cream); dot(g, 8, -24, 0.9, cream); dot(g, -7, -35, 1, cream); }
}, function (g) { chest(g, white); face(g, [22, 38, 26, 38, 25, 47, 22, 47], black); face(g, [42, 38, 38, 38, 39, 47, 42, 47], black); line(g, [32, 39, 32, 46], silver, 0.8); });


hero('allmight', function (g, S) {
  hair(g, '#f2d25c'); face(g, [26, 13.6, 21.6, 1.4, 26, 2.6, 31.6, 12.6], '#f2d25c'); face(g, [34, 12.6, 41.6, 1, 44.6, 3.4, 38.4, 13.6], '#f2d25c');
  line(g, [26.6, 24.2, 43.4, 24.2], '#22203988', 4.6); eyes(g, sky, 0.8);
  face(g, [32, 30.2, 43, 30.2, 42, 33.8, 33, 33.8], white); line(g, [32.6, 32, 42.6, 32], ink, 0.5);
  if (S.wa) { line(g, [10, 8, 5, 4], cream, 1.2); line(g, [52, 8, 57, 4], cream, 1.2); }
}, null, function (g, S) {
  fist(g, skin, 1.15);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -8, -11, -17, -3, -20, cream, 1.2); curve(g, 8, -8, 11, -17, 3, -20, cream, 1.2); }
}, function (g) { chest(g, '#2f4fa8'); line(g, [24, 38.6, 32, 45, 40, 38.6], white, 1.8); line(g, [25, 41.6, 32, 47, 39, 41.6], red, 1.5); dot(g, 32, 40.4, 1, yellow); });

hero('jotaro', function (g) {
  hair(g, black); face(g, [16, 14, 10.6, 10, 15, 18, 10, 18.6, 15, 24, 17.4, 22], black);
  face(g, [17, 13.4, 46, 13.4, 45, 7, 38, 4, 24, 4, 18, 8], '#2a2a4a'); face(g, [35, 13.2, 52.4, 13.2, 50.6, 16, 35, 16], '#2a2a4a');
  dot(g, 39.6, 9.4, 1.7, gold); face(g, [28, 7.6, 33.6, 7.6, 33.6, 11, 28, 11], gold);
  line(g, [27, 21.4, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.4], ink, 1.1);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -13, 4.2, '#7a6ad888'); dot(g, 7, -14, 4.2, '#7a6ad888'); dot(g, 1, -19.6, 4.2, '#7a6ad866'); }
  oval(g, 0, -7, 5, 5.2, '#7a6ad8'); dot(g, -2.6, -9.6, 0.9, gold); dot(g, 0, -10.4, 0.9, gold); dot(g, 2.6, -9.6, 0.9, gold);
  line(g, [-2.4, -6.4, -2.4, -3.4], ink, 0.6); line(g, [0.2, -6.6, 0.2, -3.2], ink, 0.6); line(g, [2.6, -6.4, 2.6, -3.4], ink, 0.6);
}, function (g) {
  chest(g, '#2a2a4a'); face(g, [22, 38, 27.6, 38, 26.6, 33.6, 22, 35.6], '#2a2a4a'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3f8a8a');
  line(g, [24, 39, 26.6, 42.4, 30, 43.6], ink, 1.8); line(g, [24, 39, 26.6, 42.4, 30, 43.6], gold, 0.9);
});

hero('rocklee', function (g, S) {
  face(g, [16, 23, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 23, 43.6, 17.4, 31, 16.4, 18.6, 17.4], black); curve(g, 22, 9.6, 28, 6.4, 36, 8.4, white, 1);
  dot(g, 30.4, 24.6, 2.3, white); dot(g, 30.7, 24.6, 1, ink); dot(g, 39, 24.6, 2.3, white); dot(g, 39.3, 24.6, 1, ink);
  line(g, [27.6, 20.8, 33, 21], black, 1.8); line(g, [36.4, 21, 41.8, 20.8], black, 1.8);
  if (S.wa) { curve(g, 12, 12, 7, 5, 12, -1, leaf, 1.4); curve(g, 50, 12, 55, 5, 50, -1, leaf, 1.4); }
}, null, function (g, S) {
  oval(g, 0, -5, 4.2, 4.6, white); line(g, [-3.6, -7, 3.6, -5], grey, 0.7); line(g, [-3.8, -4.4, 3.6, -2.4], grey, 0.7); line(g, [-3, -9, 2.6, -7.6], grey, 0.7);
  curve(g, 3.4, -2, 8, 0, 9, 5, white, 1.3);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -8, -9, -15, -3, -18, leaf, 1.2); curve(g, 7, -8, 9, -15, 3, -18, leaf, 1.2); }
}, function (g) { chest(g, '#3f8a4a'); line(g, [22, 45.4, 42, 45.4], red, 1.8); face(g, [29, 44, 35, 44, 35, 46.8, 29, 46.8], silver); });


hero('tsunade', function (g, S) {
  face(g, [14, 24, 8, 30, 9, 44, 14.6, 44, 16, 32], '#f2d9a0');
  hair(g, '#f2d9a0'); locks(g, '#f2d9a0'); line(g, [32.6, 6, 33.4, 13.4], '#c8a868', 0.7);
  face(g, [34.6, 14.6, 36.2, 17, 34.6, 19.4, 33, 17], '#8a5ac8');
  if (S.wa) { line(g, [33, 17, 27, 19.6, 25, 27], '#8a5ac8', 0.9); line(g, [36.2, 17, 43, 19.6, 44.6, 27], '#8a5ac8', 0.9); line(g, [34.6, 19.4, 34.6, 21.6], '#8a5ac8', 0.9); }
}, null, function (g, S) {
  oval(g, 0, -5, 5.4, 3.4, white); line(g, [-4, -5.6, 4, -5.6], '#5a8ad8', 1.2);
  line(g, [2.6, -7.6, 4, -11.6], ink, 1.4); line(g, [2.6, -7.6, 4, -11.6], white, 0.7); line(g, [4.4, -7, 6.6, -10.6], ink, 1.4); line(g, [4.4, -7, 6.6, -10.6], white, 0.7);
  if (S.pose === 'atk' || S.wa) { dot(g, -4, -12, 1.2, leaf); dot(g, 0, -14.6, 1, leaf); dot(g, -7, -8, 0.9, cream); }
}, function (g) { chest(g, silver); face(g, [22, 38, 27, 38, 25.6, 47, 22, 47], '#5a9a5a'); face(g, [42, 38, 37, 38, 38.4, 47, 42, 47], '#5a9a5a'); line(g, [28, 38.6, 32, 44, 36, 38.6], '#3a3a48', 1); dot(g, 32, 41, 1.1, '#3fd0c0'); });

hero('brook', function (g, S) {
  dot(g, 31, 10, 14.4, black); dot(g, 19, 17, 6, black); dot(g, 44, 16, 6, black);
  oval(g, 32, 23.4, 11.6, 11, white);
  oval(g, 29.4, 23.6, 2.9, 3.3, ink); oval(g, 38.6, 23.6, 2.9, 3.3, ink); face(g, [33.2, 28.4, 34.4, 26, 35.6, 28.4], ink);
  line(g, [28.4, 31.4, 40.4, 31.4], ink, 0.7); line(g, [31, 30.4, 31, 32.6], ink, 0.5); line(g, [34.4, 30.4, 34.4, 32.6], ink, 0.5); line(g, [37.8, 30.4, 37.8, 32.6], ink, 0.5);
  if (S.wa) face(g, [24, 0.6, 26, -4.6, 28.6, -1, 31, -5.6, 33.4, -1, 36, -4.6, 38, 0.6], gold);
}, null, function (g, S) {
  oval(g, 0, -5, 3.6, 5, '#a85a2c'); line(g, [0, -10, 0, -18], ink, 2); line(g, [0, -10, 0, -18], brown, 1); line(g, [-1, -8, -1, -2], cream, 0.4); line(g, [1, -8, 1, -2], cream, 0.4);
  line(g, [-7, 0, 6, -14], ink, 1.4); line(g, [-7, 0, 6, -14], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { dot(g, 7, -19, 1.3, ink); line(g, [8.2, -19, 8.2, -24], ink, 0.8); dot(g, -6, -17, 1.1, ink); line(g, [-5, -17, -5, -21.6], ink, 0.8); }
}, function (g) { chest(g, black); face(g, [29, 38, 35, 38, 34, 43.6, 30, 43.6], white); line(g, [22, 46, 42, 46], '#f2c84a', 1.1); });

hero('king', function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], '#e8d08a'); line(g, [24, 8, 38, 7], '#c8a868', 0.7); line(g, [22, 11, 40, 9.6], '#c8a868', 0.7);
  line(g, [37.4, 19.6, 37, 28.6], '#8a3a3a', 0.8); line(g, [39.2, 19.2, 39, 29], '#8a3a3a', 0.8); line(g, [41, 19.6, 41, 28.6], '#8a3a3a', 0.8);
  if (S.wa) { curve(g, 11, 30, 5, 24, 9, 16, cream, 1.1); curve(g, 7, 33, 0, 24, 5, 13, cream, 0.8); }
}, null, function (g, S) {
  face(g, [-6.6, -10, 6.6, -10, 7.6, -3, 4, -2, 0, -4.6, -4, -2, -7.6, -3], '#4a4a5a');
  line(g, [-5, -6.6, -2.4, -6.6], silver, 0.9); line(g, [-3.7, -8, -3.7, -5.2], silver, 0.9);
  dot(g, 3, -7.6, 0.8, red); dot(g, 4.8, -6, 0.8, sky); dot(g, 1.4, -6, 0.8, yellow);
  if (S.pose === 'atk' || S.wa) { curve(g, -4, -13, 0, -16, 4, -13, cream, 1); curve(g, -6, -16, 0, -20.6, 6, -16, cream, 0.8); }
}, function (g, S) {
  chest(g, black); line(g, [22, 39.4, 42, 39.4], '#3a3a48', 1.2);
  if (S.wa) line(g, [24, 43.6, 28, 43.6, 30, 40.6, 32.6, 46, 34.6, 43.6, 40, 43.6], red, 0.9);
});


hero('frieren', function (g, S) {
  face(g, [15, 16, 8.6, 20, 7, 41, 12.6, 44, 15, 30, 17, 22], '#eef0f4'); face(g, [46, 16, 51.6, 20, 53, 41, 48.6, 44, 46.6, 30, 45, 22], '#eef0f4');
  hair(g, '#eef0f4'); line(g, [32.6, 6, 33.4, 13.4], silver, 0.7);
  face(g, [17.4, 22, 9.6, 18.6, 16.4, 27.4], skin); dot(g, 15.6, 29.4, 1.3, red);
  if (S.wa) { curve(g, 9, 10, 4, 2, 11, -3, '#bfe0ff', 1.3); curve(g, 53, 10, 58, 2, 51, -3, '#bfe0ff', 1.3); curve(g, 31, 0, 28, -4, 32, -7, '#bfe0ff', 1.1); }
}, null, function (g, S) {
  staff(g, brown, 30); curve(g, -5, -29, -6, -38, 1, -39, gold, 1.8); dot(g, 0, -32, 2.6, gold); dot(g, 0, -32, 1.7, red); dot(g, -0.6, -32.6, 0.5, white);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -32, 5, '#bfe0ff55'); dot(g, 7, -37, 0.9, white); dot(g, -8, -30, 0.9, white); }
}, function (g) { chest(g, white); line(g, [32, 38, 32, 47], gold, 1.5); face(g, [22, 38, 25.6, 38, 25, 47, 22, 47], '#3a3a48'); face(g, [42, 38, 38.4, 38, 39, 47, 42, 47], '#3a3a48'); line(g, [24, 39.4, 40, 39.4], gold, 1); });

hero('law', function (g, S) {
  face(g, [16, 23, 17, 14, 21, 14, 22, 24], black); face(g, [42, 14, 46, 14, 46, 22, 43.4, 20], black);
  face(g, [15, 15, 47, 15, 46, 5, 38, 1, 24, 1, 16, 5], white); face(g, [12.6, 14.6, 49.4, 14.6, 49.4, 17.6, 12.6, 17.6], white);
  dot(g, 21, 9.4, 1.7, '#5a4a3a'); dot(g, 28, 5, 1.7, '#5a4a3a'); dot(g, 36, 5.6, 1.7, '#5a4a3a'); dot(g, 42, 10, 1.6, '#5a4a3a'); dot(g, 30.6, 11, 1.4, '#5a4a3a'); dot(g, 37, 11.6, 1.2, '#5a4a3a');
  line(g, [28, 27, 32.6, 27], '#5a4a5a', 0.7); line(g, [36.8, 27, 41.4, 27], '#5a4a5a', 0.7);
  face(g, [35.4, 33.4, 40.4, 33.4, 37.9, 37.2], black);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -15, 11, '#8fd0ff33'); curve(g, -10.6, -13, 0, -30, 10.6, -13, sky, 0.9); }
  line(g, [0, 9, 0, -35], ink, 3.2); line(g, [0, 9, 0, -35], '#3a2a4a', 1.8);
  for (var i = 0; i < 4; i++) { line(g, [-1, -12 - i * 6, 1, -12 - i * 6], cream, 0.7); line(g, [0, -13 - i * 6, 0, -11 - i * 6], cream, 0.7); }
  dot(g, 0, -5, 2.8, white); line(g, [-2.6, 2, 2.6, 2], red, 1);
}, function (g) { chest(g, black); face(g, [27, 38, 37, 38, 36, 47, 28, 47], yellow); line(g, [29.4, 41.6, 34.6, 41.6], black, 0.8); line(g, [30, 44, 34, 44], black, 0.8); });

hero('shoto', function (g) {
  face(g, [16, 20, 17, 11, 24, 6, 31.6, 5, 31.6, 13, 22, 14], white); face(g, [31.6, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31.6, 13], red);
  dot(g, 39.4, 23, 3, '#a8503c99'); dot(g, 41.2, 21.2, 1.6, '#a8503c99');
}, null, function (g, S) {
  face(g, [-5, 0, -6.4, -10, -3, -6, -1, -16, 1.6, -7, 4, -11, 4, 0], sky); line(g, [-1, -14, -0.6, -4], white, 0.8); line(g, [-4.6, -8, -4, -2], white, 0.6);
  if (S.pose === 'atk' || S.wa) flame(g, 8.6, -5, 0.7, orange, yellow);
}, function (g) { chest(g, navy); line(g, [26, 38, 26, 47], silver, 1.2); line(g, [38, 38, 38, 47], silver, 1.2); line(g, [22, 44.6, 42, 44.6], silver, 1.2); dot(g, 32, 41, 1, silver); });


hero('light', function (g, S) {
  hair(g, '#a8703c'); face(g, [21, 13, 24.6, 21, 28.6, 14, 32.6, 20.4, 36.6, 14, 40.4, 19.4, 43.4, 13, 31, 11], '#a8703c');
  if (S.wa) { eyes(g, red, 1.6); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink); curve(g, 33, 31.4, 37, 33.8, 41, 30.6, ink, 0.7); }
}, null, function (g, S) {
  face(g, [-5.4, -15, 5.4, -15, 5.4, -1, -5.4, -1], '#16161e'); line(g, [-3.2, -11.6, 3.2, -11.6], white, 1); line(g, [-3.2, -9, 1.4, -9], white, 0.6); line(g, [-3.2, -6.6, 2.4, -6.6], white, 0.5);
  line(g, [6.6, -1, 9.6, -12], ink, 1.6); line(g, [6.6, -1, 7.2, -3.4], white, 0.8);
  if (S.pose === 'atk' || S.wa) { dot(g, -8, -21, 2.8, red); dot(g, -9, -22, 0.8, '#ff9a8a'); line(g, [-8, -23.6, -7, -26], brown, 0.9); }
}, function (g) { chest(g, '#b89a6a'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39.4, 32, 46.6], red, 1.8); });

hero('dio', function (g, S) {
  face(g, [13.6, 27, 15, 10, 22, 5, 31, 3, 40, 5, 47, 10, 49.4, 25, 45.6, 18, 41, 13, 31, 12, 22, 14, 18, 25], '#f2d25c');
  line(g, [20, 9, 26, 6.4], '#c8a868', 0.7); line(g, [36, 6.4, 43, 9.6], '#c8a868', 0.7);
  dot(g, 33.5, 15.6, 1.4, leaf); dot(g, 35.9, 15.6, 1.4, leaf); face(g, [32.2, 16.2, 37.2, 16.2, 34.7, 19.6], leaf);
  if (S.wa) { eyes(g, red, 1.6); dot(g, 30.4, 24.4, 0.5, ink); dot(g, 39, 24.4, 0.5, ink); face(g, [34, 31.4, 35, 33.6, 36, 31.4], white); face(g, [38.6, 31.4, 39.6, 33.6, 40.6, 31.4], white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -21, 6.4, '#f5cf3f55'); dot(g, 0, -21, 5, '#22203999'); line(g, [0, -21, 0, -25], cream, 0.9); line(g, [0, -21, 2.8, -19.6], cream, 0.9); dot(g, 0, -21, 0.7, cream); }
  oval(g, 0, -4, 3.6, 3.6, skin);
  for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7, i * 5.4, -15.6], ink, 2); line(g, [i * 2, -7, i * 5.4, -15.6], silver, 1); }
}, function (g) { chest(g, '#e8c64a'); face(g, [27.6, 38, 36.4, 38, 35, 47, 29, 47], black); dot(g, 31, 45, 1.1, leaf); dot(g, 33, 45, 1.1, leaf); face(g, [30, 45.4, 34, 45.4, 32, 47.6], leaf); });

hero('madara', function (g, S) {
  face(g, [10, 40, 13, 22, 9, 12, 15, 13, 16, 4, 22, 8, 26, 1, 31, 6, 37, 1, 40, 8, 46, 5, 46.6, 13, 50, 14, 47.6, 22, 49, 37, 46.4, 36, 46, 20, 41, 14, 31, 13, 22, 15, 20, 36], black);
  face(g, [35.6, 14, 46, 14, 46, 27.6, 41, 28.6, 37.6, 20], black);
  dot(g, 30.4, 24.4, 1.7, S.wa ? '#b08ae8' : red); dot(g, 30.4, 24.4, S.wa ? 1 : 0.6, S.wa ? '#5a3a8a' : ink); if (S.wa) dot(g, 30.4, 24.4, 0.4, '#b08ae8');
}, null, function (g, S) {
  line(g, [3, 9, 3, -10], ink, 2.8); line(g, [3, 9, 3, -10], '#5a3a26', 1.4);
  oval(g, 3, -15, 5.4, 4.6, '#e8dcc0'); oval(g, 3, -23, 5.4, 4.6, '#e8dcc0'); line(g, [-1.4, -19, 7.4, -19], ink, 0.8);
  dot(g, 3, -14.4, 1.4, red); dot(g, 3, -23.6, 1.4, ink);
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -29, 1.7, ink); dot(g, 9, -30, 1.7, ink); dot(g, 2, -33, 1.7, ink); }
}, function (g) { chest(g, '#a8322c'); line(g, [22, 41, 42, 41], '#5a1c1c', 0.9); line(g, [22, 44, 42, 44], '#5a1c1c', 0.9); line(g, [27, 38, 27, 47], '#5a1c1c', 0.8); line(g, [37, 38, 37, 47], '#5a1c1c', 0.8); });
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_JJK_IDS) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function spiky(g, c) { face(g, [15, 22, 11, 10, 18, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 44, 11, 51, 9, 47, 22, 41, 15, 31, 14, 21, 15], c); }
function locks(g, c) { face(g, [16, 20, 14, 32, 18.4, 32, 21, 20], c); face(g, [44, 18, 47, 31, 44, 32, 42, 20], c); }

function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }

function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }

function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function katana(g, c, len) { blade(g, c, len, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3); }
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


hero('ichigo', function (g, S) {
  spiky(g, '#f08a2a');
  line(g, [27, 21.6, 33, 22.8], ink, 1.1); line(g, [36.6, 22.8, 42.6, 21.6], ink, 1.1);
  if (S.wa) { curve(g, 11, 12, 6, 5, 12, 1, black, 1.4); curve(g, 51, 12, 56, 5, 50, 1, red, 1.2); }
}, function (g, S) { if (S.wa) cape(g, black); }, function (g, S) {
  if (S.wa) { blade(g, '#16161e', 34, 1.8); line(g, [0.9, 0, 0.9, -33], red, 0.6); line(g, [-3.4, -1, 3.4, -1], ink, 2.6); line(g, [0, 5, 3, 9, 1, 12], grey, 0.9); return; }
  face(g, [-3.4, 3, -3.4, -29, 3, -35, 4.4, 3], '#4a4a58'); line(g, [3.4, 2, 2.6, -32], silver, 1.2);
  line(g, [0, 9, 0, 3], ink, 2.8); line(g, [0, 9, 0, 3], white, 1.5); curve(g, 0, 9, 5, 11, 4, 15, white, 1.1);
}, function (g) { chest(g, black); face(g, [28, 38, 36, 38, 32, 44], white); line(g, [24, 38, 40, 47], '#a8503c', 1.6); });

hero('giyu', function (g, S) {
  face(g, [15, 24, 9, 29, 10, 38, 14.6, 35, 17, 26], black); hair(g, black); face(g, [22, 13.6, 25, 20, 29, 14, 33, 19, 36, 13.6], black);
  eyes(g, '#3f6fd0', 0.9);
  if (S.wa) { curve(g, 9, 14, 4, 7, 11, 2, sky, 1.3); curve(g, 53, 14, 58, 7, 51, 2, sky, 1.3); }
}, null, function (g, S) {
  katana(g, '#6ab0e8', 27);
  curve(g, -6, -8, -9, -16, -2, -20, sky, 1.3); curve(g, 6, -14, 9, -22, 2, -27, sky, 1.3);
  if (S.pose === 'atk' || S.wa) { curve(g, -9, -22, -4, -32, 5, -30, '#bfe8ff', 1.5); dot(g, 6, -30, 1.1, white); }
}, function (g) {
  face(g, [22, 38, 32, 38, 32, 47, 22, 47], '#8a2a3a'); face(g, [32, 38, 42, 38, 42, 47, 32, 47], '#d8c04a');
  face(g, [34, 40, 36.4, 40, 36.4, 42.4, 34, 42.4], '#4f8a4a'); face(g, [38, 43, 40.4, 43, 40.4, 45.4, 38, 45.4], '#4f8a4a'); line(g, [32, 38, 32, 47], ink, 0.6);
});

hero('rengoku', function (g, S) {
  face(g, [15, 22, 12, 9, 19, 11, 21, 3, 26, 8, 31, 1.4, 36, 8, 42, 3, 44, 11, 50, 8, 47, 22, 41, 15, 31, 14, 21, 15], '#f2c84a');
  face(g, [12, 9, 15, 13, 17.6, 10.6], red); face(g, [21, 3, 21.6, 8, 24.4, 6.4], red); face(g, [31, 1.4, 29.4, 6, 32.6, 6], red); face(g, [42, 3, 39.6, 6.4, 42.4, 8], red); face(g, [50, 8, 45.4, 10.6, 47.6, 13], red);
  face(g, [16, 20, 14, 31, 18.4, 31, 21, 20], '#f2c84a'); face(g, [14, 31, 16.2, 27, 18.4, 31], red);
  line(g, [26.6, 20, 30, 21.6, 33.4, 20.4], black, 1.5); line(g, [36.4, 20.4, 39.8, 21.6, 43, 20], black, 1.5);
  dot(g, 30.4, 24.4, 1.6, '#f2c84a'); dot(g, 30.4, 24.4, 0.7, red); dot(g, 39, 24.4, 1.6, '#f2c84a'); dot(g, 39, 24.4, 0.7, red);
  if (S.wa) { curve(g, 10, 14, 5, 7, 11, 1.4, orange, 1.4); curve(g, 52, 14, 57, 7, 51, 1.4, orange, 1.4); }
}, function (g) { cape(g, white); face(g, [6, 47, 7.6, 40, 11, 44.6, 13, 38, 16, 44.6, 19, 40, 22, 47], red); face(g, [9, 47, 11, 43, 13.4, 47], yellow); },
function (g, S) {
  katana(g, '#e8503c', 27); line(g, [0.7, -4, 0.7, -26], yellow, 0.6);
  if (S.pose === 'atk' || S.wa) flame(g, 0, -27, 0.8, orange, yellow);
}, function (g) { chest(g, '#2a2a34'); dot(g, 32, 40, 0.9, gold); dot(g, 32, 43, 0.9, gold); dot(g, 32, 46, 0.9, gold); line(g, [22, 38.6, 42, 38.6], white, 1); });


hero('zenitsu', function (g, S) {
  hair(g, '#f2c84a'); face(g, [16, 20, 14.6, 28, 19, 28, 21, 20], '#e8862a'); face(g, [44, 18, 46.4, 27, 43, 28, 42, 20], '#e8862a');
  face(g, [22, 13.6, 25, 19, 28.6, 14, 32, 18.6, 35.6, 14, 39, 18.6, 42, 13.6], '#f2c84a');
  if (S.wa) {
    dot(g, 30.4, 24.4, 2, skin); dot(g, 39, 24.4, 2, skin); curve(g, 28.6, 24.4, 30.4, 25.8, 32.2, 24.4, ink, 0.8); curve(g, 37.2, 24.4, 39, 25.8, 40.8, 24.4, ink, 0.8);
    line(g, [9, 4, 12, 9, 9, 10, 12, 15], yellow, 1.1); line(g, [53, 3, 50, 8, 53, 9, 50, 14], yellow, 1.1);
  } else { line(g, [29, 26.4, 28.4, 32], sky, 1.3); line(g, [40.4, 26.4, 41, 32], sky, 1.3); curve(g, 33, 31, 35.6, 29.6, 38, 31, ink, 0.8); }
}, null, function (g, S) {
  katana(g, silver, 26); line(g, [1, -6, -2, -12, 2, -15, -1, -22], yellow, 1);
  if (S.pose === 'atk' || S.wa) { line(g, [6, -20, 9, -25, 6, -27, 9, -32], yellow, 1.1); dot(g, 0, -27, 1.1, white); }
}, function (g) { chest(g, '#f2c84a'); face(g, [24, 40, 27, 40, 25.5, 43], white); face(g, [30.6, 43, 33.6, 43, 32.1, 46], white); face(g, [37, 40, 40, 40, 38.5, 43], white); line(g, [22, 38.6, 42, 38.6], '#e8862a', 1.2); });

hero('yoruichi', function (g, S) {
  face(g, [15, 12, 7, 4, 4, 17, 8, 31, 12.4, 30, 14, 20], '#5a3a8a');
  oval(g, 31, 21.4, 14.4, 13.2, '#a8703c');
  face(g, [16, 21, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 21, 41, 14, 36, 17, 31, 13, 26, 17, 21, 14.6], '#5a3a8a');
  eye2(g, '#f2c84a', 1.7); curve(g, 33, 30.6, 36, 32.4, 39.6, 30.4, ink, 0.8);
  if (S.wa) { line(g, [9, 6, 12, 11, 9, 12, 12, 17], white, 1.1); line(g, [53, 5, 50, 10, 53, 11, 50, 16], white, 1.1); line(g, [30, 0, 32, 3], white, 1); }
}, null, function (g, S) {
  face(g, [-5.4, -3, -6.4, -12.4, -3, -9, 3, -9, 6.4, -12.4, 5.4, -3, 0, -0.6], black); dot(g, -2.2, -6, 0.9, yellow); dot(g, 2.2, -6, 0.9, yellow); dot(g, 0, -3.6, 0.5, pink);
  curve(g, 5, -2, 10, -3, 9, -9, black, 1.4);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, -12, -5, -16, -8, -18], white, 1); line(g, [8, -13, 5, -17, 8, -20], white, 1); }
}, function (g) { chest(g, orange); face(g, [22, 38, 26, 38, 25, 47, 22, 47], black); face(g, [42, 38, 38, 38, 39, 47, 42, 47], black); line(g, [26, 44.6, 38, 44.6], white, 1.1); });

hero('denji', function (g, S) {
  if (S.wa) {
    oval(g, 31, 21, 15, 14.2, orange);
    face(g, [36, 17, 39, 1.4, 44, 1.4, 45, 17], grey); line(g, [44.6, 3, 46.4, 5, 44.8, 7, 46.6, 9, 45, 11, 46.8, 13, 45.2, 15], ink, 0.8);
    face(g, [24, 28, 27, 31, 30, 28, 33, 31, 36, 28, 39, 31, 42, 28, 42, 33, 24, 33], white); line(g, [24, 28, 42, 28], ink, 0.7);
    face(g, [23, 21, 44, 21, 44, 24, 23, 24], '#22222c'); return;
  }
  spiky(g, '#e8c86a'); face(g, [22, 14, 24.6, 19.6, 28, 14.4, 31, 19, 34.6, 14.4], '#e8c86a');
  face(g, [32, 30.4, 33.6, 32.6, 35.2, 30.4, 36.8, 32.6, 38.4, 30.4, 40, 32.6, 41.6, 30.4], white);
}, null, function (g, S) {
  if (S.wa) {
    face(g, [-3, 2, -3, -28, 0, -32, 3, -28, 3, 2], grey); face(g, [-4.4, 4, 4.4, 4, 4.4, -2, -4.4, -2], orange);
    for (var i = 0; i < 6; i++) { dot(g, -3.6, -4 - i * 4.4, 0.8, ink); dot(g, 3.6, -6 - i * 4.4, 0.8, ink); }
    return;
  }
  face(g, [-5.4, -13, 5.4, -13, 5.4, -3, -5.4, -3], '#e8c88a'); face(g, [-4, -11.6, 4, -11.6, 4, -4.4, -4, -4.4], cream); dot(g, -0.6, -8, 2.4, red); dot(g, 1.4, -7, 1.4, red);
}, function (g) { chest(g, white); line(g, [32, 38.6, 31, 46.6], black, 1.8); dot(g, 36.6, 42, 1.6, ink); dot(g, 36.6, 42, 0.8, grey); line(g, [36.6, 43.6, 37.4, 46.6], ink, 0.7); });


hero('mikasa', function (g, S) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 26, 21, 30, 14, 34, 20, 37.6, 13.6], black);
  if (S.wa) line(g, [40, 27.4, 43, 28.6], '#a83a3a', 0.8);
}, function (g) { cape(g, '#4a6b52'); }, function (g, S) {
  line(g, [-2, 4, -6, -24], ink, 2.6); line(g, [-2, 4, -6, -24], silver, 1.3); line(g, [2, 4, 6, -24], ink, 2.6); line(g, [2, 4, 6, -24], silver, 1.3);
  for (var i = 1; i < 5; i++) { line(g, [-2.4 - i * 0.8, 4 - i * 5.6, -1.2 - i * 0.8, 4 - i * 5.6], ink, 0.5); line(g, [2.4 + i * 0.8, 4 - i * 5.6, 1.2 + i * 0.8, 4 - i * 5.6], ink, 0.5); }
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -22, -12, -26], cream, 1); line(g, [9, -22, 12, -26], cream, 1); }
}, function (g) { chest(g, '#c8a878'); face(g, [21, 36, 43, 36, 43.6, 41.4, 20.4, 41.4], red); face(g, [24, 41, 29.4, 41, 28.4, 47, 24, 47], red); line(g, [22, 38.6, 42, 38.6], '#a82a24', 0.7); });

hero('hitsugaya', function (g) {
  spiky(g, white); eyes(g, '#3fb0c0', 1);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [20, 24, 4, 12, 8, 23, 2, 24, 9, 30, 4, 33, 12, 37, 20, 35], sky); line(g, [18, 26, 7, 18], white, 0.8); line(g, [18, 30, 6, 27], white, 0.8); line(g, [18, 33, 9, 34], white, 0.8);
}, function (g, S) {
  katana(g, silver, 26); star(g, 0, -1, 2.6, gold);
  face(g, [-6, -16, -3.4, -21, -1, -16, -3.4, -12], sky); line(g, [-3.4, -20, -3.4, -13], white, 0.6);
  if (S.pose === 'atk' || S.wa) { face(g, [3, -24, 5.4, -29, 8, -24, 5.4, -20], sky); dot(g, 0, -29, 1, white); }
}, function (g) { chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white); line(g, [24, 39, 40, 46], '#3fb0c0', 1.8); star(g, 32, 42.4, 1.8, gold); });

hero('mustang', function (g) {
  hair(g, black); face(g, [22, 13.6, 24, 21, 28, 14.6, 31, 20, 35, 14, 39, 18, 42, 13.6], black);
}, null, function (g, S) {
  oval(g, 0, -5, 4, 4.4, white); dot(g, 0, -5, 2.2, red); dot(g, 0, -5, 1.4, white); line(g, [-1.2, -5.8, 1.2, -5.8, 0, -3.8, -1.2, -5.8], red, 0.5);
  line(g, [1, -9, 3.6, -14], ink, 2.2); line(g, [1, -9, 3.6, -14], white, 1.1); line(g, [-2, -9, -1, -13], ink, 2.2); line(g, [-2, -9, -1, -13], white, 1.1);
  dot(g, 2, -16, 1, yellow);
  if (S.pose === 'atk' || S.wa) flame(g, 3, -19, 0.8, orange, yellow);
}, function (g) { chest(g, '#2f4fa8'); line(g, [22, 38.6, 42, 38.6], gold, 1.2); line(g, [28, 38, 28, 47], gold, 0.9); dot(g, 24.6, 41, 0.9, gold); curve(g, 30, 42, 34, 45.6, 38, 42, silver, 0.8); dot(g, 38, 42.6, 1.3, silver); });


hero('alphonse', function (g, S) {
  curve(g, 17, 8, 7, 10, 6, 22, ink, 3.6); curve(g, 17, 8, 7, 10, 6, 22, white, 2.2);
  oval(g, 31, 20.6, 15, 14, '#9aa4b8'); face(g, [29, 7, 31, 1.4, 33, 7], '#9aa4b8');
  face(g, [24, 20.6, 45, 20.6, 44, 25.4, 25, 25.4], ink); dot(g, 30.4, 23, 1.1, S.wa ? red : white); dot(g, 39, 23, 1.1, S.wa ? red : white);
  face(g, [29, 28.6, 43, 28.6, 42, 33.6, 30, 33.6], '#5a6478'); line(g, [32.6, 29, 32.6, 33.2], ink, 0.7); line(g, [36, 29, 36, 33.2], ink, 0.7); line(g, [39.4, 29, 39.4, 33.2], ink, 0.7);
  line(g, [20, 15, 44, 15], '#5a6478', 0.9);
}, null, function (g, S) {
  fist(g, '#9aa4b8', 1.15); line(g, [-5, -1.4, 5, -1.4], '#5a6478', 1.2);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -11, -4, -15, -7, -17], sky, 1); line(g, [7, -11, 4, -15, 7, -18], sky, 1); dot(g, 0, -15, 1, white); }
}, function (g) {
  chest(g, '#9aa4b8'); line(g, [22, 41.6, 42, 41.6], '#5a6478', 0.9);
  face(g, [28.4, 44, 28, 39.6, 30.4, 41.4, 33.6, 41.4, 36, 39.6, 35.6, 44, 32, 46], white); dot(g, 30.6, 43, 0.5, ink); dot(g, 33.4, 43, 0.5, ink);
});

hero('todo', function (g, S) {
  hair(g, black); face(g, [26, 8, 23, 1.4, 29, 3.6, 31, 1, 33.4, 3.6, 38, 1.4, 36, 8], black);
  line(g, [37.6, 17, 40.4, 30], '#8a3a3a', 0.9); line(g, [27, 21.4, 33, 22.6], ink, 1.3);
  if (S.wa) { line(g, [10, 6, 13, 10, 10, 12], ink, 1.2); line(g, [10.4, 6.4, 13, 10], red, 0.5); line(g, [52, 5, 49, 9, 52, 11], ink, 1.2); }
}, null, function (g, S) {
  oval(g, -2.6, -7, 3, 4.6, '#e8b890', -0.2); oval(g, 2.6, -7, 3, 4.6, '#e8b890', 0.2);
  line(g, [0, -14, 0, -18], cream, 1); line(g, [-5, -13, -8, -16], cream, 1); line(g, [5, -13, 8, -16], cream, 1);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -8, -12, -11, -9, -13], ink, 1.2); line(g, [9, -8, 12, -11, 9, -14], ink, 1.2); dot(g, 0, -20, 1, red); }
}, function (g) { chest(g, '#e8b890'); line(g, [32, 38, 32, 44], '#b88a68', 0.8); curve(g, 24, 41, 28, 43.4, 32, 41.4, '#b88a68', 0.8); curve(g, 32, 41.4, 36, 43.4, 40, 41, '#b88a68', 0.8); face(g, [22, 44.6, 42, 44.6, 42, 47, 22, 47], '#4a3a6a'); });

hero('panda', function (g, S) {
  var fur = S.wa ? '#b8b8c4' : white;
  dot(g, 19, 9, 5, black); dot(g, 43, 9, 5, black);
  oval(g, 31, 20.6, 15, 14, fur);
  oval(g, 29.6, 24, 3.6, 4.2, black, -0.3); oval(g, 39.4, 24, 3.6, 4.2, black, 0.3); dot(g, 30.2, 24, 1, white); dot(g, 39, 24, 1, white);
  oval(g, 35, 29.4, 2, 1.4, black); curve(g, 32.6, 31.6, 35, 33.4, 37.4, 31.6, ink, 0.8);
  if (S.wa) { line(g, [26, 19, 33, 21.4], ink, 1.6); line(g, [36.6, 21.4, 43.4, 19], ink, 1.6); }
}, null, function (g, S) {
  oval(g, 0, -5, 5, 5.2, black); dot(g, 0, -4, 1.8, pink); dot(g, -2.4, -7.6, 0.9, pink); dot(g, 0, -8.6, 0.9, pink); dot(g, 2.4, -7.6, 0.9, pink);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -11, -10, -14], cream, 1.1); line(g, [7, -11, 10, -14], cream, 1.1); line(g, [0, -13, 0, -17], cream, 1.1); }
}, function (g, S) { chest(g, S.wa ? '#b8b8c4' : white); face(g, [22, 38, 42, 38, 42, 41.6, 22, 41.6], black); });


hero('byakuya', function (g) {
  longhair(g, black);
  face(g, [21.6, 7.4, 27.6, 5.6, 28.4, 9, 22.4, 10.8], white); face(g, [28.6, 5.4, 34, 5, 34.4, 8.4, 29, 9], white); face(g, [42.4, 12.6, 45.4, 12.6, 46, 23, 43, 23], white);
  line(g, [27, 21.6, 33, 22.4], ink, 1); line(g, [36.6, 22.4, 42.6, 21.6], ink, 1);
}, null, function (g, S) {
  line(g, [0, 4, 0, -12], ink, 3); line(g, [0, 4, 0, -12], silver, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3);
  dot(g, -1, -15, 1.2, pink); dot(g, 2, -18, 1.2, pink); dot(g, -2.6, -21, 1.1, pink); dot(g, 1, -24, 1, pink); dot(g, 4, -27, 0.9, '#ffd0e0');
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -17, 1.1, pink); dot(g, 8, -21, 1.1, pink); dot(g, -5, -27, 1, '#ffd0e0'); dot(g, 6, -31, 1, pink); dot(g, -9, -24, 0.8, pink); dot(g, 0, -31, 0.9, '#ffd0e0'); }
}, function (g) { chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white); face(g, [23, 36, 41, 36, 41.6, 40.6, 22.4, 40.6], '#e8f0f8'); line(g, [24, 38.4, 40, 38.4], '#b8c8d8', 0.6); });

hero('edward', function (g, S) {
  face(g, [15, 22, 10, 26, 11, 35, 15, 33, 17, 25], '#f2d25c');
  hair(g, '#f2d25c'); locks(g, '#f2d25c'); line(g, [32, 13, 32.6, 20], '#c8a868', 0.6);
  curve(g, 31, 6.4, 30, 1.6, 35, 1.4, ink, 2.6); curve(g, 31, 6.4, 30, 1.6, 35, 1.4, '#f2d25c', 1.4);
  if (S.wa) { line(g, [9, 6, 12, 10, 9, 12, 12, 16], sky, 1); line(g, [53, 5, 50, 9, 53, 11], sky, 1); }
}, function (g) { cape(g, '#c8322c'); }, function (g, S) {
  oval(g, 0, -4, 3.8, 4.2, silver); line(g, [-3, -5, 3, -5], steel, 0.8); line(g, [-3, -2.6, 3, -2.6], steel, 0.8);
  face(g, [-1.6, -7, 0.6, -23, 2.6, -7], silver); line(g, [0.6, -21, 1.6, -8], white, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -12, -3.4, -16, -6, -18, -3.4, -22], sky, 1); line(g, [6, -13, 3.6, -17, 6.4, -19], sky, 1); }
}, function (g) { chest(g, '#c8322c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], black); line(g, [28.6, 39.4, 35.4, 39.4], silver, 1.2); });

hero('erwin', function (g, S) {
  hair(g, '#e8d08a'); line(g, [26, 6.6, 28.6, 13.6], '#b89a58', 0.8);
  line(g, [27, 20.8, 33, 21.6], '#8a6a3a', 1.6); line(g, [36.6, 21.6, 42.6, 20.8], '#8a6a3a', 1.6);
  if (S.wa) { line(g, [47, 27, 52, 25], cream, 1.1); line(g, [47, 30, 53, 30], cream, 1.1); line(g, [47, 33, 52, 35], cream, 1.1); }
}, function (g) { cape(g, '#4a6b52'); }, function (g, S) {
  line(g, [0, 4, 0, -28], ink, 2.6); line(g, [0, 4, 0, -28], silver, 1.3); line(g, [-3, -1, 3, -1], ink, 2.4); line(g, [-3, -1, 3, -1], steel, 1.2);
  for (var i = 1; i < 5; i++) line(g, [-0.9, -1 - i * 5.4, 0.9, -1 - i * 5.4], ink, 0.5);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -26, -8, -30], cream, 1); line(g, [5, -26, 8, -30], cream, 1); line(g, [0, -30, 0, -34], cream, 1); }
}, function (g) { chest(g, '#c8a878'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 42], ink, 0.7); dot(g, 32, 42.4, 1.3, '#3f8a5a'); line(g, [24, 38, 24, 47], '#5a3a26', 1); line(g, [40, 38, 40, 47], '#5a3a26', 1); });


hero('nobara', function (g) {
  hair(g, '#c87a3a'); locks(g, '#c87a3a'); face(g, [22, 13.6, 30, 14, 34, 19, 37, 13.6], '#c87a3a');
}, null, function (g, S) {
  line(g, [0, 8, 0, -12], ink, 2.8); line(g, [0, 8, 0, -12], brown, 1.4); face(g, [-5.4, -17, 5.4, -17, 5.4, -11, -5.4, -11], '#3a3a48');
  line(g, [8, -6, 8, -13], ink, 1.6); line(g, [8, -6, 8, -13], silver, 0.8); line(g, [6.4, -13, 9.6, -13], silver, 1.1);
  if (S.pose === 'atk' || S.wa) {
    oval(g, -8, -22, 2.2, 2.2, '#d8c08a'); face(g, [-10, -20, -6, -20, -6.6, -13, -9.4, -13], '#d8c08a'); line(g, [-12, -18, -4, -18], '#d8c08a', 1.4);
    line(g, [-8, -19, -4.4, -24], ink, 1.4); line(g, [-8, -19, -4.4, -24], silver, 0.7);
  }
}, function (g) { chest(g, '#22222c'); dot(g, 36, 40.6, 1.4, gold); line(g, [22, 45.4, 42, 45.4], brown, 1.5); line(g, [27, 38, 32, 43, 37, 38], '#3a3a48', 0.8); });

hero('aki', function (g) {
  hair(g, black); face(g, [28, 7, 25.6, 1.4, 30, 3.4, 32, 1, 34, 3.6, 36, 1.6, 35, 7], black);
  dot(g, 46.4, 27, 0.7, silver); dot(g, 46.6, 29.4, 0.7, silver);
}, function (g) { line(g, [22, 42, 10, 12], ink, 3); line(g, [22, 42, 10, 12], '#3a3a48', 1.6); line(g, [8.6, 16, 14.4, 13.6], gold, 1.8); },
function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-8, -12, -10, -25, -4.6, -20, 4.6, -20, 10, -25, 8, -12, 0, -6], orange); face(g, [-3.4, -13, 3.4, -13, 0, -8], white);
    dot(g, -3.6, -16, 0.9, ink); dot(g, 3.6, -16, 0.9, ink); dot(g, 0, -8.4, 0.8, ink);
  }
  oval(g, 0, -3, 3.4, 3.4, skin); line(g, [-2, -5, -3, -10.6], ink, 2.2); line(g, [-2, -5, -3, -10.6], skin, 1.1); line(g, [2, -5, 3, -10.6], ink, 2.2); line(g, [2, -5, 3, -10.6], skin, 1.1);
  line(g, [0, -4, 4.6, -4.6], ink, 2.2); line(g, [0, -4, 4.6, -4.6], skin, 1.1);
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], black, 1.8); });

hero('inumaki', function (g, S) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43.6, 17, 31, 16, 18.6, 17], '#e8e0c8');
  eyes(g, '#7a5aa8', 0.9);
  if (S.wa) {
    dot(g, 31.4, 31.4, 1.4, '#7a4fa8'); dot(g, 31.4, 31.4, 0.6, skin); dot(g, 41.6, 31.4, 1.4, '#7a4fa8'); dot(g, 41.6, 31.4, 0.6, skin);
    face(g, [34, 31, 35, 33.4, 36, 31], white); face(g, [37, 31, 38, 33.4, 39, 31], white); line(g, [33.4, 31, 39.6, 31], ink, 0.6);
  } else { face(g, [25, 28.6, 46, 28.6, 46, 37, 25, 37], '#2a2a34'); line(g, [25.4, 29, 45.6, 29], '#4a4a58', 0.8); line(g, [35.6, 29, 35.6, 37], '#4a4a58', 0.7); }
}, null, function (g, S) {
  face(g, [-3, -3, -3, -9, 6, -14, 6, 2], white); face(g, [6, -14, 8, -14, 8, 2, 6, 2], red); face(g, [-5.4, -8, -3, -8, -3, -4, -5.4, -4], grey);
  if (S.pose === 'atk' || S.wa) { curve(g, 10, -12, 13, -6, 10, 0, '#7a4fa8', 1.1); curve(g, 13, -15, 17, -6, 13, 3, '#7a4fa8', 0.9); }
}, function (g) { chest(g, '#2a2a34'); dot(g, 36, 41, 1.3, gold); line(g, [32, 38, 32, 47], '#4a4a58', 0.8); });


hero('akaza', function (g) {
  face(g, [16, 20, 15, 10, 20, 11, 22, 5, 27, 9, 31, 4, 35, 9, 40, 5, 42, 11, 47, 10, 46, 20, 40, 14, 31, 13, 22, 14], '#f08ab0');
  dot(g, 30.4, 24.4, 1.8, '#5a9ad8'); dot(g, 30.4, 24.4, 0.9, yellow); dot(g, 39, 24.4, 1.8, '#5a9ad8'); dot(g, 39, 24.4, 0.9, yellow);
  line(g, [23, 27.6, 27.6, 27.6], '#2f4fa8', 1); line(g, [23.6, 30, 27, 30], '#2f4fa8', 1); line(g, [41.6, 27.6, 45.4, 27.6], '#2f4fa8', 1); line(g, [41.6, 30, 44.8, 30], '#2f4fa8', 1);
  line(g, [31, 16, 38, 16], '#2f4fa8', 0.9); line(g, [32.4, 18, 36.6, 18], '#2f4fa8', 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; line(g, [0, -14, Math.cos(a) * 9, -14 + Math.sin(a) * 9], sky, 1); dot(g, Math.cos(a) * 9, -14 + Math.sin(a) * 9, 0.9, white); } }
  fist(g, skin, 1); line(g, [-4, -3.4, 4, -3.4], '#2f4fa8', 1); line(g, [-4, -1.4, 4, -1.4], '#2f4fa8', 1);
}, function (g) { chest(g, skin); face(g, [22, 38, 27, 38, 25.6, 47, 22, 47], '#8a4a8a'); face(g, [42, 38, 37, 38, 38.4, 47, 42, 47], '#8a4a8a'); line(g, [28.6, 41, 35.4, 41], '#2f4fa8', 1); line(g, [28.6, 43.6, 35.4, 43.6], '#2f4fa8', 1); line(g, [32, 38.6, 32, 47], '#2f4fa8', 0.8); });

hero('nezuko', function (g, S) {
  longhair(g, black); face(g, [14, 41, 16.8, 35, 19.6, 41], orange); face(g, [44.4, 41, 46.2, 35, 48, 41], orange);
  face(g, [19, 9.6, 14.6, 6, 15.6, 12.6], pink); face(g, [19, 9.6, 23.4, 5.6, 23.6, 12], pink); dot(g, 19, 9.6, 1, '#d86a8a');
  eyes(g, '#e86a9a', 1);
  face(g, [29.4, 29.4, 44, 29.4, 44, 33, 29.4, 33], leaf); line(g, [34, 29.6, 34, 32.8], green, 0.7); line(g, [39.4, 29.6, 39.4, 32.8], green, 0.7); line(g, [29.4, 31.2, 22.4, 28.6], red, 0.8);
  if (S.wa) { face(g, [39, 13.6, 41.6, 5.6, 43, 13.6], white); line(g, [24.6, 19, 27.6, 21.6], '#c8322c', 0.9); line(g, [42, 19, 45, 21.6], '#c8322c', 0.9); }
}, function (g) { cape(g, '#3a2a2a'); }, function (g, S) {
  oval(g, 0, -3, 3.2, 3.2, skin);
  flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1 : 0.65, '#ff7ab8', '#ffd0e8');
}, function (g) { chest(g, '#f4a8bc'); line(g, [26, 38, 32, 44, 38, 38], '#d87a9a', 0.9); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#c8322c'); dot(g, 26, 45, 1, white); dot(g, 32, 45, 1, white); dot(g, 38, 45, 1, white); });

hero('yor', function (g, S) {
  hair(g, black); face(g, [16, 20, 13, 38, 18, 38, 21, 20], black); face(g, [44, 18, 47, 38, 43.4, 38, 42, 20], black);
  curve(g, 19, 12.6, 31, 8, 44, 12.6, gold, 1.5); dot(g, 21, 11.6, 2.2, white); dot(g, 21, 11.6, 0.9, '#f4c4d0');
  eyes(g, '#d8342c', 0.9);
  if (S.wa) { dot(g, 44, 27, 0.9, red); dot(g, 45.6, 29.4, 0.7, red); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -31], ink, 2); line(g, [0, 6, 0, -31], gold, 0.9); dot(g, 0, 7, 2, ink); dot(g, 0, 7, 1.1, skin); line(g, [-1.6, -4, 1.6, -4], ink, 1.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-8, 2, 7, -27], ink, 2); line(g, [-8, 2, 7, -27], gold, 0.9); dot(g, 7.4, -28, 0.9, red); }
}, function (g) { chest(g, '#22222c'); face(g, [27, 38, 37, 38, 32, 44.6], skin); dot(g, 32, 45.6, 1.4, red); line(g, [22, 38.6, 26, 38.6], red, 1); line(g, [38, 38.6, 42, 38.6], red, 1); });


hero('unohana', function (g, S) {
  if (S.wa) { longhair(g, black); line(g, [27, 21.6, 33, 22.6], ink, 1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1); return; }
  hair(g, black); locks(g, black);
  dot(g, 30.4, 24.4, 2, skin); dot(g, 39, 24.4, 2, skin); curve(g, 28.6, 24.6, 30.4, 23, 32.2, 24.6, ink, 0.8); curve(g, 37.2, 24.6, 39, 23, 40.8, 24.6, ink, 0.8);
  curve(g, 33, 30.6, 35.6, 32.4, 38.4, 30.6, ink, 0.7);
}, null, function (g, S) {
  if (S.wa) { katana(g, '#c8322c', 27); line(g, [-5, -22, -8, -26], red, 1); line(g, [5, -22, 8, -26], red, 1); return; }
  face(g, [0, -15, 8, -8, 0, -3, -8, -8], '#5ab8a8'); line(g, [0, -3, 0, 4], ink, 1.6); line(g, [0, -3, 0, 4], '#5ab8a8', 0.8); dot(g, 0, -10, 1.3, white); dot(g, 0.3, -10, 0.6, ink);
  curve(g, -6, -8, 0, -6, 6, -8, '#3a8a7a', 0.7);
}, function (g, S) {
  chest(g, black); face(g, [22, 38, 26, 38, 25, 47, 22, 47], white); face(g, [42, 38, 38, 38, 39, 47, 42, 47], white);
  if (S.wa) { line(g, [30, 40, 34, 43], '#a83a3a', 0.9); return; }
  line(g, [32, 36, 32, 47], ink, 3.4); line(g, [32, 36, 32, 47], black, 2.2); line(g, [30.8, 39.4, 33.2, 40.6], '#4a4a58', 0.6); line(g, [30.8, 42.4, 33.2, 43.6], '#4a4a58', 0.6); line(g, [30.8, 45.4, 33.2, 46.6], '#4a4a58', 0.6);
});

hero('anya', function (g, S) {
  hair(g, '#f4a8bc'); locks(g, '#f4a8bc');
  face(g, [18.6, 10, 15, 2.4, 23, 6.4], black); dot(g, 16, 3.6, 1, gold); face(g, [43.4, 10, 47, 2.4, 39, 6.4], black); dot(g, 46, 3.6, 1, gold);
  eyes(g, '#4fa86a', 1);
  if (S.wa) {
    face(g, [27.6, 21.6, 33.2, 21.6, 33.2, 24, 27.6, 24], skin); face(g, [36.2, 21.6, 41.8, 21.6, 41.8, 24, 36.2, 24], skin); line(g, [27.8, 24, 33, 24], ink, 0.8); line(g, [36.4, 24, 41.6, 24], ink, 0.8);
    curve(g, 32.4, 30.4, 37, 33.6, 40.6, 29.6, ink, 0.9);
  }
}, null, function (g, S) {
  oval(g, 0, -5, 3, 2.8, '#d8b070'); oval(g, 0, -9.6, 2.6, 2.6, '#d8b070'); line(g, [-1.4, -6, 1.4, -4.4], '#a8803c', 0.5); line(g, [-1.2, -10.4, 1.2, -9], '#a8803c', 0.5);
  if (S.pose === 'atk' || S.wa) { star(g, -6, -15, 2, yellow); star(g, 6, -17, 2.4, yellow); star(g, 0, -21, 1.6, cream); }
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 43], white); line(g, [24, 38.6, 32, 46, 40, 38.6], gold, 1.1); dot(g, 32, 44, 1.1, red); });

hero('leorio', function (g) {
  face(g, [17, 20, 17, 10, 21, 6, 26, 7, 29, 3.6, 33, 7, 37, 3.6, 40, 7, 44, 6, 45.6, 11, 46, 20, 40, 14, 31, 13, 22, 14], black);
  dot(g, 30.4, 24.6, 2.7, ink); dot(g, 30.4, 24.6, 1.9, '#4a5a7a'); dot(g, 39, 24.6, 2.7, ink); dot(g, 39, 24.6, 1.9, '#4a5a7a'); line(g, [33, 24.4, 36.4, 24.4], ink, 0.8); line(g, [27.8, 24, 21, 22.6], ink, 0.7);
}, null, function (g, S) {
  face(g, [-7, -11, 7, -11, 7, -1, -7, -1], '#7a4a2c'); curve(g, -3, -11, 0, -15.6, 3, -11, ink, 1.4); line(g, [0, -8.6, 0, -3.4], white, 1.6); line(g, [-2.6, -6, 2.6, -6], white, 1.6);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -22, 5.6, '#8fd0ff66'); oval(g, 0, -22, 3.4, 3.4, skin); line(g, [-1.6, -24, -1.6, -21], ink, 0.5); line(g, [0.6, -24.4, 0.6, -21], ink, 0.5); }
}, function (g) { chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8a04a', 1.6); });


hero('megumi', function (g) {
  face(g, [15, 23, 8, 21, 14, 18, 8, 13, 16, 13, 13, 6, 19, 9, 20, 2, 26, 7, 31, 1, 36, 7, 42, 2, 44, 9, 50, 6, 48, 13, 54, 14, 48, 18, 47, 23, 41, 15, 36, 17.6, 31, 14, 26, 17.6, 21, 15], black);
  eyes(g, '#3f6f8a', 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [2, -6, 1, -14, 5, -11, 9, -14, 13, -8, 15, -6, 11, -3, 5, -2], black); dot(g, 8, -8.6, 0.7, white); face(g, [7, -13, 8.6, -10.6, 9.6, -13], white); }
  face(g, [-7, -4, -8, -12, -4, -9, 0, -12, 4, -6, 6.6, -4, 3, -1, -3, 0], white); dot(g, -1, -6.6, 0.7, ink); dot(g, 5.6, -4.4, 0.7, ink); face(g, [-2, -11, -0.4, -8.6, 0.6, -11], red);
}, function (g) { chest(g, '#22222c'); face(g, [27, 38, 37, 38, 37, 35, 27, 35], '#22222c'); dot(g, 36, 41, 1.3, gold); line(g, [32, 38, 32, 47], '#3a3a48', 0.8); });

hero('jogo', function (g, S) {
  oval(g, 31, 21.4, 14.6, 13.6, '#8a8a94'); face(g, [21, 11, 24.6, 3, 37.4, 3, 41, 11], '#4a4448'); line(g, [25.6, 3.6, 36.4, 3.6], S.wa ? yellow : orange, 1.6);
  dot(g, 17.4, 25, 1.9, '#c8a878'); dot(g, 45.4, 24, 1.6, '#c8a878');
  dot(g, 35, 22.4, 4.6, ink); dot(g, 35, 22.4, 3.8, white); dot(g, 35.6, 22.4, 1.8, ink); line(g, [29.6, 17, 40.4, 17.6], ink, 1.2);
  face(g, [28.6, 30, 42, 30, 41, 34, 29.6, 34], black); line(g, [32, 30.2, 32, 33.8], white, 0.6); line(g, [35.2, 30.2, 35.2, 33.8], white, 0.6); line(g, [38.4, 30.2, 38.4, 33.8], white, 0.6);
  if (S.wa) flame(g, 31, 3, 0.75, orange, yellow);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.4, '#8a8a94');
  flame(g, 0, -8, S.pose === 'atk' || S.wa ? 0.95 : 0.6, orange, yellow);
}, function (g) { chest(g, '#22222c'); dot(g, 25.6, 41, 1, white); dot(g, 30, 44.6, 1, white); dot(g, 36, 41.6, 1, white); dot(g, 39.6, 45, 1, white); face(g, [24, 36.6, 40, 36.6, 40.6, 39.4, 23.4, 39.4], orange); });

hero('rukia', function (g, S) {
  hair(g, black); face(g, [15, 20, 11, 30, 17, 31.4, 20.6, 22], black); face(g, [45, 20, 49.6, 29, 44, 31.4, 42, 22], black);
  line(g, [34.4, 13, 35, 23], ink, 1.6);
  eyes(g, '#7a5aa8', 0.9);
  if (S.wa) { star(g, 21, 10, 3, white); dot(g, 21, 10, 0.9, sky); dot(g, 12, 6, 1, white); dot(g, 51, 6, 1.1, white); dot(g, 8, 16, 0.8, sky); dot(g, 54, 16, 0.8, sky); }
}, null, function (g, S) {
  blade(g, white, 26, 1.8); line(g, [-3.4, -1, 3.4, -1], ink, 2.6); line(g, [-3.4, -1, 3.4, -1], white, 1.4);
  curve(g, 0, 5, 6, 8, 5, 14, ink, 2); curve(g, 0, 5, 6, 8, 5, 14, white, 1);
  if (S.pose === 'atk' || S.wa) { dot(g, -5, -20, 1.1, sky); dot(g, 5, -24, 1.1, sky); dot(g, -3, -28, 0.9, white); dot(g, 4, -14, 0.8, white); }
}, function (g, S) { chest(g, S.wa ? white : black); line(g, [26, 38, 32, 45, 38, 38], S.wa ? sky : white, 1.4); line(g, [22, 45.6, 42, 45.6], S.wa ? '#c8e8ff' : white, 1.2); });


hero('makima', function (g, S) {
  face(g, [15, 20, 9, 26, 8, 40, 12.4, 44, 14, 32, 17, 24], '#d86a6a'); line(g, [9.6, 29, 13.6, 31], '#a84a4a', 0.7); line(g, [9, 34, 13.4, 36], '#a84a4a', 0.7); line(g, [9.6, 39, 13, 41], '#a84a4a', 0.7);
  hair(g, '#d86a6a'); face(g, [22, 13.6, 25, 20.6, 29, 14, 33, 19.6, 37, 13.6], '#d86a6a'); locks(g, '#d86a6a');
  dot(g, 30.4, 24.4, 1.9, yellow); dot(g, 30.4, 24.4, 1.2, '#c85a2a'); dot(g, 30.4, 24.4, 0.6, yellow); dot(g, 39, 24.4, 1.9, yellow); dot(g, 39, 24.4, 1.2, '#c85a2a'); dot(g, 39, 24.4, 0.6, yellow);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.2, skin); line(g, [0.6, -5, 4, -13], ink, 2.4); line(g, [0.6, -5, 4, -13], skin, 1.2); line(g, [-2, -5, -3, -8.6], ink, 2.2); line(g, [-2, -5, -3, -8.6], skin, 1.1);
  if (S.pose === 'atk' || S.wa) { line(g, [4.6, -15, 6, -19], cream, 1); line(g, [6.6, -13.6, 10, -15.6], cream, 1); for (var i = 0; i < 5; i++) { dot(g, -5 - i * 1.4, -1 + i * 3.4, 1.3, ink); dot(g, -5 - i * 1.4, -1 + i * 3.4, 0.6, grey); } }
}, function (g) { chest(g, white); line(g, [32, 38.6, 32, 46.6], black, 2); face(g, [22, 45, 42, 45, 42, 47, 22, 47], black); });

hero('mahito', function (g, S) {
  face(g, [15, 35, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 47, 35, 44, 35, 45, 20, 40, 14, 31, 13, 22, 15, 20.6, 35], '#8a9ab8');
  line(g, [22, 18.4, 46, 18.4], ink, 0.6); for (var i = 0; i < 6; i++) line(g, [24 + i * 4, 17.2, 24 + i * 4, 19.6], ink, 0.5);
  line(g, [35, 18.4, 35, 34], ink, 0.6); for (i = 0; i < 4; i++) line(g, [33.8, 21 + i * 3.6, 36.2, 21 + i * 3.6], ink, 0.5);
  dot(g, 30.4, 24.4, 1, '#5a6a8a'); dot(g, 39, 24.4, 1, '#3f8fd8');
  if (S.wa) curve(g, 32, 30.4, 36, 34, 41, 29.6, ink, 0.9);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { face(g, [-4, 0, -7, -16, -3, -8, 0, -22, 3, -9, 7, -17, 4.6, 0], skin); line(g, [0, -18, 0, -4], '#c8a888', 0.6); return; }
  oval(g, 0, -4, 4, 4.4, skin); line(g, [-2.6, -7, -3.6, -12], ink, 2); line(g, [-2.6, -7, -3.6, -12], skin, 1); line(g, [0, -8, 0, -13.6], ink, 2); line(g, [0, -8, 0, -13.6], skin, 1); line(g, [2.6, -7, 3.6, -12], ink, 2); line(g, [2.6, -7, 3.6, -12], skin, 1);
  line(g, [-3, -3.4, 3, -3.4], ink, 0.5); line(g, [-1.6, -4.4, -1.6, -2.4], ink, 0.4); line(g, [1.6, -4.4, 1.6, -2.4], ink, 0.4);
}, function (g) { chest(g, '#22222c'); line(g, [22, 42, 42, 42], grey, 0.6); line(g, [30, 38, 30, 47], grey, 0.6); for (var i = 0; i < 4; i++) line(g, [29, 39.4 + i * 2.2, 31, 39.4 + i * 2.2], grey, 0.5); face(g, [34, 43, 40, 43, 40, 47, 34, 47], '#3a3a48'); });

hero('hisoka', function (g, S) {
  face(g, [15, 20, 13, 8, 19, 10, 22, 2, 27, 7, 33, 1, 37, 7, 43, 3, 44, 11, 48, 9, 46, 20, 41, 14, 31, 12, 22, 14], '#e85a7a');
  star(g, 43.4, 29.4, 2, '#ff9db8'); face(g, [26.4, 27, 28, 30.4, 26.4, 32, 24.8, 30.4], '#3fb0c0');
  eyes(g, '#e8c64a', 0.9); line(g, [27, 22.4, 33, 23], ink, 0.9); line(g, [36.6, 23, 42.6, 22.4], ink, 0.9);
  if (S.wa) curve(g, 32, 30.6, 36, 33.6, 40.6, 30, ink, 0.9);
}, null, function (g, S) {
  for (var i = -1; i <= 1; i++) {
    g.save(); g.rotate(i * 0.42); face(g, [-2.8, -4, 2.8, -4, 2.8, -14, -2.8, -14], white);
    if (i === 0) { face(g, [0, -11.6, 1.8, -9, 0, -6.4, -1.8, -9], red); } else dot(g, 0, -9, 1.2, i < 0 ? ink : red);
    g.restore();
  }
  if (S.pose === 'atk' || S.wa) { curve(g, 0, -15, -8, -22, -11, -14, '#ff7ab8', 1.5); curve(g, -11, -14, -13, -8, -9, -4, '#ff7ab8', 1.2); dot(g, -9, -4, 1.2, '#ff7ab8'); }
}, function (g) { chest(g, white); face(g, [22, 43.6, 42, 43.6, 42, 47, 22, 47], '#c85a9a'); face(g, [27, 40.6, 28.6, 38.6, 30.2, 40.6, 28.6, 42.6], red); dot(g, 35.6, 40.6, 1.4, ink); line(g, [35.6, 40.6, 35.6, 42.8], ink, 0.8); });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_KR_IDS) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function spiky(g, c) { face(g, [15, 22, 11, 10, 18, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 44, 11, 51, 9, 47, 22, 41, 15, 31, 14, 21, 15], c); }
function locks(g, c) { face(g, [16, 20, 14, 32, 18.4, 32, 21, 20], c); face(g, [44, 18, 47, 31, 44, 32, 42, 20], c); }

function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }

function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }

function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function katana(g, c, len) { blade(g, c, len, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3); }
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


hero('junghyuk', function (g, S) {
  hair(g, black); face(g, [22, 13.6, 25, 20, 29, 14, 33, 19, 37, 13.6], black);
  line(g, [27, 21.4, 33, 22.8], ink, 1.2); line(g, [36.6, 22.8, 42.6, 21.4], ink, 1.2);
  if (S.wa) { curve(g, 10, 13, 5, 6, 11, 1.4, gold, 1.3); curve(g, 52, 13, 57, 6, 51, 1.4, gold, 1.3); }
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  katana(g, '#3a3a48', 28); line(g, [0.7, -3, 0.7, -27], S.wa ? gold : silver, 0.6);
  if (S.pose === 'atk' || S.wa) curve(g, -8, -24, 0, -34, 8, -24, gold, 1.2);
}, function (g) { chest(g, '#16161e'); face(g, [28.6, 38, 35.4, 38, 32, 43], white); line(g, [22, 45.4, 42, 45.4], '#3a3a48', 1.4); dot(g, 32, 45.4, 1.2, silver); });

hero('igris', function (g, S) {
  var ar = S.wa ? '#2a2a4a' : '#a8322c';
  curve(g, 30, 6, 14, 2, 7, 22, ink, 4); curve(g, 30, 6, 14, 2, 7, 22, S.wa ? '#7a5ad8' : red, 2.6);
  oval(g, 31, 20.6, 15, 14, ar); face(g, [24, 20.6, 45, 20.6, 44, 24.6, 25, 24.6], ink); dot(g, 30.4, 22.6, 1, S.wa ? '#b08aff' : cream); dot(g, 39, 22.6, 1, S.wa ? '#b08aff' : cream);
  line(g, [34.6, 8, 34.6, 20], ink, 0.8); line(g, [34.6, 25, 34.6, 34], ink, 0.8); line(g, [28, 29, 28, 33], ink, 0.6); line(g, [41, 29, 41, 33], ink, 0.6);
}, function (g, S) { cape(g, S.wa ? '#3a2a5a' : '#5a1c1c'); }, function (g, S) {
  blade(g, silver, 30, 2.4); line(g, [-5, -2, 5, -2], ink, 3); line(g, [-5, -2, 5, -2], gold, 1.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -7, -26, -9, -32, -3, -35, '#7a5ad8', 1.2); curve(g, 7, -24, 9, -31, 3, -35, '#7a5ad8', 1.2); }
}, function (g, S) { chest(g, S.wa ? '#2a2a4a' : '#a8322c'); line(g, [22, 41.6, 42, 41.6], ink, 0.8); line(g, [32, 38, 32, 47], ink, 0.8); dot(g, 32, 41.6, 1.6, gold); });

hero('hooni', function (g) {
  face(g, [16, 22, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 22, 43.6, 16, 31, 15, 18.6, 16.6], black); line(g, [20, 12.6, 43, 12.6], red, 1.6);
}, null, function (g, S) {
  face(g, [-5, -3, -5, -13, 5, -13, 5, -3], '#3f6fd0'); face(g, [-4, -13, 0, -18, 4, -13], '#3f6fd0'); face(g, [-3, -10.6, 3, -10.6, 2, -6, -2, -6], silver);
  line(g, [-2.6, -15, 0, -12.6, 2.6, -15], red, 1.3); dot(g, -1.4, -9, 0.6, yellow); dot(g, 1.4, -9, 0.6, yellow); face(g, [-6.6, -3, 6.6, -3, 6.6, 1, -6.6, 1], red);
  if (S.pose === 'atk' || S.wa) { oval(g, 9, -16, 2.6, 2.6, '#3f6fd0'); line(g, [6.6, -13.6, 4.6, -11], orange, 1.4); dot(g, 4, -10.4, 1, yellow); }
}, function (g) { chest(g, white); line(g, [27, 38, 32, 44], '#c9d2e4', 1); line(g, [37, 38, 32, 44], '#c9d2e4', 1); line(g, [22, 45.4, 42, 45.4], black, 2); });


hero('hani', function (g, S) {
  spiky(g, '#5a3a26'); line(g, [19, 13.6, 44, 13.6], red, 2);
  face(g, [29, 11.6, 31, 9.6, 33, 11.6, 31, 14.6], red); dot(g, 30, 11, 1.3, red); dot(g, 32, 11, 1.3, red);
  if (S.wa) { face(g, [33, 30.6, 41, 30.6, 40.4, 33, 33.6, 33], white); line(g, [35.6, 30.8, 35.6, 32.8], ink, 0.5); line(g, [38.2, 30.8, 38.2, 32.8], ink, 0.5); dot(g, 48, 16, 1.1, sky); dot(g, 50, 21, 0.9, sky); dot(g, 13, 14, 1, sky); }
}, null, function (g, S) {
  face(g, [-6, -3, -6, -7, -1, -8, 4, -5, 7, -4.6, 7, -3], white); line(g, [-6, -3, 7, -3], red, 1.4); line(g, [-3, -7, -1.6, -5], red, 0.7); line(g, [-0.6, -7, 0.8, -5], red, 0.7);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -5, -13, -5], cream, 1); line(g, [-9, -8, -12, -9], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [22, 41, 42, 41], white, 1.4); line(g, [22, 43.6, 42, 43.6], white, 1); });

hero('rak', function (g, S) {
  oval(g, 29, 19, 13, 12.6, '#3f8a4a'); face(g, [30, 20, 54, 22, 55, 29, 30, 33], '#3f8a4a');
  line(g, [34, 29.6, 53, 27], ink, 0.8); for (var i = 0; i < 5; i++) face(g, [36 + i * 3.6, 29.2 - i * 0.5, 37.4 + i * 3.6, 32 - i * 0.5, 38.8 + i * 3.6, 28.8 - i * 0.5], white);
  dot(g, 33, 19, 2.6, yellow); dot(g, 33.6, 19, 1, ink); dot(g, 51, 23, 0.7, ink);
  face(g, [20, 8, 23, 3, 26, 8], '#2f6a3a'); face(g, [27, 6.6, 30, 2, 33, 6.6], '#2f6a3a');
  if (S.wa) { line(g, [19, 20, 24, 23], red, 1.2); line(g, [20, 26, 26, 28], red, 1.2); line(g, [25, 12, 29, 13.6], red, 1); }
}, null, function (g, S) {
  staff(g, '#c8322c', 32); face(g, [-2.8, -32, 0, -42, 2.8, -32], silver);
  if (S.pose === 'atk' || S.wa) { line(g, [-5, -36, -8, -40], orange, 1.1); line(g, [5, -36, 8, -40], orange, 1.1); }
}, function (g) { chest(g, '#3f8a4a'); face(g, [26, 38, 38, 38, 36, 47, 28, 47], '#d8c88a'); line(g, [22, 40.6, 42, 40.6], '#c8322c', 1.6); });

hero('kiyoung', function (g, S) {
  face(g, [18, 18, 18.6, 12, 24, 7.6, 31, 6.6, 38, 7.6, 44, 12, 44.6, 18, 40, 13.6, 31, 12.6, 22, 13.6], '#4a4a52');
  dot(g, 26.6, 28.6, 1.6, '#ff9db8aa'); dot(g, 42.4, 28.6, 1.6, '#ff9db8aa');
  if (S.wa) { face(g, [48, 4, 56, 3, 57, 7, 49, 8.6], black); line(g, [49, 5.6, 55, 5], '#4a4a52', 0.7); line(g, [46, 10, 44, 12.6], cream, 0.9); }
}, null, function (g, S) {
  curve(g, -5, -4, 0, -1, 6, -12, ink, 4.4); curve(g, -5, -4, 0, -1, 6, -12, yellow, 2.8); dot(g, 6.4, -12.6, 0.9, brown);
  if (S.pose === 'atk' || S.wa) { curve(g, 5, -11, 9, -8, 10, -3, cream, 1.6); curve(g, 5, -11, 1, -15, -3, -13, cream, 1.6); }
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 32, 41.6], skin); line(g, [24, 38, 25, 43], '#c9d2e4', 0.8); line(g, [40, 38, 39, 43], '#c9d2e4', 0.8); });


hero('pororo', function (g, S) {
  oval(g, 31, 21, 14.6, 13.6, '#3f6fd0'); oval(g, 33, 24.6, 10, 8.6, white);
  face(g, [17, 16, 20, 8, 31, 5, 42, 8, 45, 16, 31, 12.6], '#d8a04a'); line(g, [18, 16, 44, 16], '#a8702c', 1.2);
  dot(g, 29.6, 21.6, 3.6, orange); dot(g, 29.6, 21.6, 2.6, white); dot(g, 30, 22, 1, ink); dot(g, 38.6, 21.6, 3.6, orange); dot(g, 38.6, 21.6, 2.6, white); dot(g, 39, 22, 1, ink);
  face(g, [31.6, 26.6, 38, 26.6, 34.8, 30.6], '#f2a03a');
  if (S.wa) { line(g, [24, 3, 38, 3], ink, 2.2); line(g, [24, 3, 38, 3], yellow, 1.1); line(g, [31, 3, 31, 6], ink, 1.2); curve(g, 22, 1.6, 31, -0.4, 40, 1.6, cream, 0.7); }
}, null, function (g, S) {
  face(g, [-7, -6, 7, -9, 7, -6, -7, -3.6], red); face(g, [-2, -11, 2.6, -11.6, 3, -1.6, -1.6, -1], white); dot(g, 7.6, -7.6, 1.2, yellow);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -5, -13, -4], cream, 1); line(g, [-9, -8, -12, -9], cream, 0.9); }
}, function (g) { chest(g, '#3f6fd0'); oval(g, 32, 43, 6, 4, white); });

hero('douner', function (g, S) {
  face(g, [24, 9, 22, 2, 27, 5.6, 31, 1, 35, 5.6, 40, 2, 38, 9], '#c8322c');
  dot(g, 36, 28, 3.4, red); dot(g, 35.2, 27, 0.9, '#ff9a8a'); dot(g, 26, 29, 0.6, '#c88a6a'); dot(g, 28, 30.4, 0.6, '#c88a6a'); dot(g, 43, 29.6, 0.6, '#c88a6a');
  if (S.wa) { star(g, 12, 7, 2.2, yellow); star(g, 51, 5, 2, cream); star(g, 8, 18, 1.6, sky); }
}, null, function (g, S) {
  oval(g, 0, -5, 3.6, 5, '#a85a2c'); line(g, [0, -10, 0, -18], ink, 2); line(g, [0, -10, 0, -18], brown, 1); line(g, [-1, -8, -1, -2], cream, 0.4); line(g, [1, -8, 1, -2], cream, 0.4);
  line(g, [-7, 0, 6, -14], ink, 1.4); line(g, [-7, 0, 6, -14], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -16, 0, -24, 8, -17, sky, 1.1); dot(g, 8, -17, 1, white); }
}, function (g) { chest(g, '#f4d6b0'); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#c8322c'); });

hero('beru', function (g, S) {
  line(g, [26, 8, 21, 1.6], ink, 1.3); line(g, [37, 8, 42, 1.6], ink, 1.3); dot(g, 21, 1.6, 1, '#3f8fd8'); dot(g, 42, 1.6, 1, '#3f8fd8');
  oval(g, 31, 20.6, 14.4, 13.6, '#2a2a40');
  oval(g, 28.6, 22.6, 4, 5, '#3f8fd8', -0.3); oval(g, 39.4, 22.6, 4, 5, '#3f8fd8', 0.3); dot(g, 28, 21.6, 1, white); dot(g, 38.8, 21.6, 1, white);
  face(g, [31, 29.6, 33.4, 34.6, 34.6, 30], silver); face(g, [38.6, 29.6, 36.2, 34.6, 35, 30], silver);
}, function (g) { face(g, [20, 24, 5, 13, 9, 24, 3, 25, 10, 31, 12, 37, 20, 35], '#8fd0ff88'); line(g, [18, 26, 8, 18], '#bfe8ff', 0.7); line(g, [18, 31, 7, 27], '#bfe8ff', 0.7); },
function (g, S) {
  oval(g, 0, -4, 3.4, 3.6, '#2a2a40'); for (var i = -1; i <= 1; i++) { line(g, [i * 2, -7, i * 3.6, -14], ink, 2); line(g, [i * 2, -7, i * 3.6, -14], silver, 0.9); }
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -18, 4.4, '#7ad85a66'); dot(g, 0, -18, 2, '#b8ff9a'); line(g, [0, -20.6, 0, -15.4], white, 1); line(g, [-2.6, -18, 2.6, -18], white, 1); }
}, function (g) { chest(g, '#2a2a40'); line(g, [22, 41, 42, 41], '#3f8fd8', 0.9); line(g, [22, 44, 42, 44], '#3f8fd8', 0.9); });


hero('gildong', function (g, S) {
  face(g, [16, 22, 17, 13, 21, 10, 22, 22], black); face(g, [42, 10, 46, 13, 46, 22, 43, 20], black);
  curve(g, 22, 10, 31, 4.6, 42, 9, ink, 0.9); curve(g, 23, 12, 31, 7.6, 41, 11, ink, 0.8); curve(g, 25, 13.6, 32, 10.6, 39, 13, ink, 0.7);
  line(g, [26.6, 20, 33, 22.6], ink, 1.5); line(g, [36.6, 22.6, 43, 20], ink, 1.5); line(g, [33, 31.6, 40, 31.6], ink, 1.1);
  dot(g, 31, 32.6, 0.4, ink); dot(g, 42, 32.6, 0.4, ink); dot(g, 36.6, 34, 0.4, ink);
  if (S.wa) { curve(g, 24, 4, 22, 1, 25, -1, grey, 1.1); curve(g, 31, 3, 29, 0, 32, -2, grey, 1.1); curve(g, 38, 4, 36, 1, 39, -1, grey, 1.1); line(g, [47, 14, 50, 12], red, 1.1); line(g, [48.6, 16, 51.6, 16], red, 1.1); }
}, null, function (g, S) {
  staff(g, brown, 24); face(g, [-5, -24, 5, -24, 7, -36, -7, -36], '#d8b070'); line(g, [-3, -25, -4, -35], '#a8803c', 0.6); line(g, [0, -25, 0, -35.6], '#a8803c', 0.6); line(g, [3, -25, 4, -35], '#a8803c', 0.6); line(g, [-5, -24.6, 5, -24.6], red, 1.2);
  if (S.pose === 'atk' || S.wa) curve(g, -10, -30, 0, -41, 10, -30, cream, 1.1);
}, function (g) { chest(g, white); face(g, [27.6, 38, 36.4, 38, 32, 42.6], skin); line(g, [23.6, 38, 24.6, 43], '#c9d2e4', 0.8); line(g, [40.4, 38, 39.4, 43], '#c9d2e4', 0.8); face(g, [22, 45, 42, 45, 42, 47, 22, 47], '#3f6fd0'); });

hero('crong', function (g, S) {
  face(g, [23, 8.6, 25, 3, 28, 8], '#3f8a4a'); face(g, [29, 7.6, 31.6, 2, 34, 7.6], '#3f8a4a'); face(g, [35, 8, 37.6, 3.6, 40, 8.6], '#3f8a4a');
  oval(g, 31, 21, 14.6, 13.4, '#7ac45a'); oval(g, 35, 27.6, 9.6, 6, '#a8e08a');
  dot(g, 29.6, 20, 2.8, white); dot(g, 30.2, 20.4, 1.2, ink); dot(g, 38.6, 20, 2.8, white); dot(g, 39.2, 20.4, 1.2, ink);
  curve(g, 28.6, 28.6, 35, 33, 42, 28, ink, 0.9); dot(g, 34, 25.4, 0.5, ink); dot(g, 37, 25.4, 0.5, ink);
  if (S.wa) { face(g, [31, 30.6, 32.4, 32.8, 33.8, 31.4], white); face(g, [36.6, 31.6, 38, 33, 39.4, 30.6], white); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { curve(g, -4, 4, 6, 2, 9, -12, ink, 5); curve(g, -4, 4, 6, 2, 9, -12, '#7ac45a', 3.4); return; }
  dot(g, 0, -7, 4.6, '#d8a04a'); dot(g, -1.6, -8.6, 0.8, brown); dot(g, 1.6, -6, 0.8, brown); dot(g, 1, -9.6, 0.7, brown);
}, function (g) { chest(g, '#7ac45a'); oval(g, 32, 43, 6, 4, '#f2e08a'); });

hero('dooly', function (g, S) {
  curve(g, 29, 8, 27, 2.6, 23.6, 3, ink, 2.4); curve(g, 29, 8, 27, 2.6, 23.6, 3, '#3f8a4a', 1.2); curve(g, 33, 8, 34, 2, 38, 2.6, ink, 2.4); curve(g, 33, 8, 34, 2, 38, 2.6, '#3f8a4a', 1.2);
  oval(g, 31, 21, 14.6, 13.4, '#7ac45a'); oval(g, 35.6, 27.6, 9, 6, white);
  dot(g, 30, 19.6, 3.2, white); dot(g, 30.8, 20, 1.3, ink); dot(g, 38.8, 19.6, 3.2, white); dot(g, 39.6, 20, 1.3, ink);
  curve(g, 30.6, 28, 35.6, 31.6, 41, 27.6, ink, 0.9); oval(g, 36.6, 31.6, 2, 1.8, '#ff7a8a');
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-6.6, -9, 6.6, -9, 4.6, -2, -4.6, -2], white); line(g, [-6.6, -9, 6.6, -9], red, 1.2); curve(g, -4, -9.6, -2, -12.6, 0, -9.6, yellow, 1.1); curve(g, 0, -9.6, 2, -12.6, 4, -9.6, yellow, 1.1);
    curve(g, -2, -13.6, -3.6, -17, -1, -19.6, grey, 0.8); curve(g, 2.6, -13.6, 1, -17, 3.6, -19.6, grey, 0.8); return;
  }
  oval(g, 0, -3, 3.4, 3.4, '#7ac45a'); line(g, [0.6, -5.6, 2, -12], ink, 2.4); line(g, [0.6, -5.6, 2, -12], '#7ac45a', 1.2); star(g, 3, -15.6, 2.4, yellow);
}, function (g) { chest(g, '#7ac45a'); oval(g, 32, 43, 6.4, 4, white); });


hero('jinwoo', function (g, S) {
  face(g, [15, 22, 13, 11, 19, 12, 21, 5, 27, 9, 31, 3.6, 36, 9, 41, 5, 43, 12, 49, 11, 47, 22, 41, 15, 36, 18, 31, 14, 26, 18, 21, 15], black);
  eyes(g, S.wa ? '#b08aff' : '#6a9aff', 1.2); dot(g, 30.4, 24.4, 0.4, white); dot(g, 39, 24.4, 0.4, white);
  if (S.wa) { curve(g, 27.6, 23, 24, 20, 23, 16, '#b08aff', 0.9); curve(g, 41.6, 23, 45, 20, 46, 16, '#b08aff', 0.9); }
}, function (g, S) {
  face(g, [22, 22, 12, 12, 13, 22, 6, 18, 9, 30, 4, 34, 10, 40, 8, 47, 22, 47], S.wa ? '#5a3aa8' : '#3a2a5a'); dot(g, 11.6, 24, 0.9, '#b08aff'); dot(g, 14.6, 23, 0.9, '#b08aff');
}, function (g, S) {
  line(g, [0, 4, 0, -15], ink, 3); line(g, [0, 4, 0, -15], '#3a3a58', 1.7); line(g, [0.6, -3, 0.6, -14], '#b08aff', 0.6); line(g, [-3, -1, 3, -1], ink, 2.4); line(g, [-3, -1, 3, -1], '#7a5ad8', 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -10, -9, -17, -3, -21, '#7a5ad8', 1.2); curve(g, 6, -10, 9, -17, 3, -21, '#7a5ad8', 1.2); }
}, function (g) { chest(g, '#16161e'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#3a3a48'); });

hero('bam', function (g, S) {
  face(g, [15, 22, 9, 26, 10, 36, 14.6, 33, 17, 25], '#7a4a2c'); hair(g, '#7a4a2c'); face(g, [22, 13.6, 26, 21, 30, 14, 34, 20, 38, 13.6], '#7a4a2c');
  eyes(g, '#f2c84a', 1);
  if (S.wa) { face(g, [12, 9, 6, 4, 13, 14], '#c8322c'); face(g, [50, 8, 57, 3, 49, 13.6], '#c8322c'); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -30], ink, 2.2); line(g, [0, 6, 0, -30], '#22222c', 1.1); line(g, [0, -2, 0, -5], gold, 1.6); dot(g, 0, 7, 1.6, gold);
  dot(g, -6, -16, 3.4, '#8fd0ff77'); dot(g, -6, -16, 1.8, '#bfe8ff'); dot(g, -6.6, -16.6, 0.6, white);
  if (S.pose === 'atk' || S.wa) { line(g, [0, -30, -3, -35], '#c8322c', 1.1); line(g, [0, -30, 3, -35], '#c8322c', 1.1); line(g, [0, -30, 0, -37], '#c8322c', 1.1); }
}, function (g) { chest(g, white); face(g, [22, 38, 27, 38, 26, 47, 22, 47], black); face(g, [42, 38, 37, 38, 38, 47, 42, 47], black); line(g, [32, 39, 32, 46], '#c8322c', 1); });

hero('hyunsu', function (g, S) {
  hair(g, black); face(g, [21, 13.6, 22, 22.6, 27, 21, 31, 23, 35, 21, 38, 22.6, 43, 13.6], black);
  if (S.wa) { dot(g, 39, 24.6, 2.2, ink); dot(g, 39, 24.6, 0.7, white); line(g, [41, 25.6, 44, 28], ink, 0.6); line(g, [40, 27, 41.6, 30.6], ink, 0.6); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) {
    face(g, [-2, 4, -9, -10, -4, -8, -8, -22, -2, -16, -3, -30, 3, -18, 5, -6, 3, 4], '#3a2a4a'); line(g, [-1, 0, -2, -26], '#7a4fa8', 0.8); line(g, [1, -4, 2, -16], '#7a4fa8', 0.6); return;
  }
  staff(g, grey, 28); face(g, [-1.8, -28, 0, -38, 1.8, -28], silver); line(g, [-2.4, -27.6, 2.4, -27.6], '#c8a04a', 1.6);
}, function (g) { chest(g, '#3a3a48'); line(g, [29, 38, 29, 44], '#22222c', 0.8); line(g, [35, 38, 35, 44], '#22222c', 0.8); face(g, [26, 36, 38, 36, 36, 39.6, 28, 39.6], '#2a2a34'); });


hero('khun', function (g) {
  hair(g, '#8fd0ff'); locks(g, '#8fd0ff'); face(g, [22, 13.6, 27, 21, 31, 14, 35, 20, 39, 13.6], '#8fd0ff'); dot(g, 46.6, 28, 0.8, gold);
  eyes(g, '#3f6fd0', 0.9);
}, null, function (g, S) {
  line(g, [0, 3, 0, -11], ink, 2.4); line(g, [0, 3, 0, -11], silver, 1.1); line(g, [-2.4, -1, 2.4, -1], ink, 2);
  face(g, [-9, -22, -3, -22, -3, -16, -9, -16], '#8fe8ff'); line(g, [-8, -21, -4, -21], white, 0.7); dot(g, -6, -19, 1, white);
  if (S.pose === 'atk' || S.wa) { face(g, [3, -28, 9, -28, 9, -22, 3, -22], '#8fe8ff'); dot(g, 6, -25, 1, white); face(g, [5, -16, 10, -16, 10, -11, 5, -11], '#8fe8ff'); dot(g, 7.6, -13.6, 0.8, white); }
}, function (g) { chest(g, white); face(g, [22, 38, 27, 38, 26, 47, 22, 47], '#3f6fd0'); face(g, [42, 38, 37, 38, 38, 47, 42, 47], '#3f6fd0'); line(g, [32, 39, 32, 44], '#22222c', 1.2); });

hero('huidong', function (g, S) {
  face(g, [18, 16, 19, 11, 24, 7.6, 31, 6.6, 38, 7.6, 43, 11, 44, 16, 31, 12.6], skin); curve(g, 31, 7, 30, 1.6, 34.6, 2.6, ink, 1.2);
  if (S.wa) {
    oval(g, 36.6, 30.6, 3.6, 3, '#a83a3a'); line(g, [29, 26, 27.6, 33], sky, 1.6); line(g, [40.6, 26, 42, 33], sky, 1.6); curve(g, 28.6, 23.6, 30.4, 22, 32.2, 23.6, ink, 0.9); curve(g, 37.2, 23.6, 39, 22, 40.8, 23.6, ink, 0.9);
  } else { dot(g, 36.6, 30.6, 2.8, yellow); dot(g, 36.6, 30.6, 1.3, '#f2a03a'); }
  dot(g, 26.6, 28.6, 1.6, '#ff9db8aa'); dot(g, 43, 28.6, 1.6, '#ff9db8aa');
}, null, function (g, S) {
  face(g, [-3, -1, -3, -11, 3, -11, 3, -1], white); line(g, [-3, -8, 3, -8], sky, 0.8); line(g, [-3, -5, 3, -5], sky, 0.8); face(g, [-2, -11, -1, -14.6, 1, -14.6, 2, -11], '#f2c84a');
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -13, -9, -16], cream, 1); line(g, [6, -13, 9, -16], cream, 1); }
}, function (g) { chest(g, '#f2c84a'); face(g, [26, 37, 38, 37, 36, 44, 32, 45.6, 28, 44], white); dot(g, 32, 41, 1.2, '#e8862a'); });

hero('goni', function (g) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], black); line(g, [24, 8, 38, 7], '#4a4a58', 0.7);
}, null, function (g, S) {
  for (var i = -1; i <= 1; i++) { g.save(); g.rotate(i * 0.42); face(g, [-2.6, -4, 2.6, -4, 2.6, -13, -2.6, -13], S.wa && i === 0 ? cream : '#c8322c'); dot(g, 0, -8.6, 1.1, i ? ink : yellow); g.restore(); }
  if (S.pose === 'atk' || S.wa) { line(g, [0, -15, 0, -19], cream, 1); line(g, [-4, -14, -6, -17], cream, 0.9); line(g, [4, -14, 6, -17], cream, 0.9); }
}, function (g) { chest(g, '#7a4a2c'); face(g, [28, 38, 36, 38, 35, 47, 29, 47], white); line(g, [27, 38, 25, 47], '#4a2a1a', 0.9); line(g, [37, 38, 39, 47], '#4a2a1a', 0.9); });


hero('mori', function (g, S) {
  spiky(g, '#5a3a26');
  if (S.wa) { line(g, [19, 13.6, 44, 13.6], gold, 2); dot(g, 31.6, 13.6, 1.4, red); }
  else { line(g, [28, 23.6, 33, 23.6], ink, 0.9); line(g, [36.6, 23.6, 41.6, 23.6], ink, 0.9); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { staff(g, '#c8322c', 34); line(g, [-1.6, -34, 1.6, -34], gold, 2.4); line(g, [-1.6, 8, 1.6, 8], gold, 2.4); return; }
  fist(g, skin, 1); line(g, [-5, -1.6, 5, -1.6], white, 1.4);
}, function (g) { chest(g, white); line(g, [26, 38, 32, 45], '#3f6fd0', 1.4); line(g, [38, 38, 32, 45], '#3f6fd0', 1.4); line(g, [22, 45.6, 42, 45.6], black, 1.8); });

hero('hyungseok', function (g) {
  hair(g, black); face(g, [22, 13.6, 30, 12, 38, 16, 42, 13.6, 31, 9], black);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -11, 4, '#c9d2e466'); dot(g, 6, -12, 4, '#c9d2e466'); fist(g, skin, 1.1); return; }
  face(g, [-5.6, -1, -4.6, -11, 4.6, -11, 5.6, -1], '#eef0f4'); curve(g, -3, -11, 0, -15.6, 3, -11, ink, 1); face(g, [-2.6, -4, 0, -8.6, 2.6, -4], '#22222c'); line(g, [-1, -5, 1, -5], white, 0.6);
}, function (g) { chest(g, '#22222c'); face(g, [28.6, 38, 35.4, 38, 32, 42], skin); });

hero('ttochi', function (g, S) {
  oval(g, 30, 20, 12.6, 12.4, '#c89060'); face(g, [33, 24, 52, 25, 52.6, 28.6, 33, 31], '#f2c84a'); line(g, [35, 27.6, 52, 26.8], ink, 0.7);
  dot(g, 31, 19, 2.8, white); dot(g, 31.8, 19.4, 1.2, ink); line(g, [28.6, 16.6, 26.6, 14.6], ink, 0.7); line(g, [30.6, 16, 30, 13.6], ink, 0.7); line(g, [32.8, 16.4, 33.6, 14], ink, 0.7);
  face(g, [26, 7.6, 20, 3.6, 21, 10.6], pink); face(g, [26, 7.6, 32, 3.6, 31, 10.6], pink); dot(g, 26, 7.6, 1.2, '#d86a8a');
  if (S.wa) { line(g, [14, 12, 9, 8], cream, 1.1); line(g, [13, 18, 7, 17], cream, 1.1); }
}, null, function (g, S) {
  var n = S.pose === 'atk' || S.wa ? 2 : 1;
  for (var i = -n; i <= n; i++) { g.save(); g.rotate(i * 0.36); face(g, [-2, -3, 0, -17, 2, -3], i % 2 ? '#8a5a3c' : white); g.restore(); }
  dot(g, 0, -2, 1.6, '#f2a03a');
}, function (g) { chest(g, '#8a5a3c'); face(g, [22, 36.6, 42, 36.6, 41, 41, 23, 41], white); line(g, [26, 37, 26, 40.6], '#c9d2e4', 0.6); line(g, [32, 37, 32, 40.6], '#c9d2e4', 0.6); line(g, [38, 37, 38, 40.6], '#c9d2e4', 0.6); });


hero('dukchun', function (g) {
  face(g, [15, 22, 9, 27, 10, 40, 14.6, 37, 17, 25], black); hair(g, black); locks(g, black); line(g, [32.6, 6, 33.4, 13.4], '#3a3a48', 0.7);
  face(g, [10, 37, 13, 36, 15, 44, 9, 45], red);
}, null, function (g, S) {
  line(g, [0, -4, 0, -20], ink, 1.6); line(g, [0, -4, 0, -20], brown, 0.8);
  if (S.pose === 'atk' || S.wa) dot(g, 0, -9, 8, '#fff1b655');
  face(g, [-4, -14, 4, -14, 5, -5, -5, -5], '#c8322c'); face(g, [-3, -12.6, 3, -12.6, 3.6, -6.4, -3.6, -6.4], cream); line(g, [-4, -14, 4, -14], ink, 1); line(g, [-5, -5, 5, -5], ink, 1);
  if (S.pose === 'atk' || S.wa) { face(g, [7, -20, 10, -23, 10, -18], sky); face(g, [7, -20, 4, -23, 4.6, -18], sky); face(g, [-9, -16, -6.4, -19, -6.4, -14], pink); face(g, [-9, -16, -11.6, -19, -11, -14], pink); }
}, function (g) { chest(g, '#22222c'); line(g, [26, 38, 32, 45], '#c8322c', 1.4); line(g, [38, 38, 32, 45], white, 1.2); });

hero('sinbi', function (g, S) {
  face(g, [18, 12, 16, 3, 22, 7, 25, 1.4, 29, 6.6, 33, 1, 36, 6.6, 40, 1.6, 42, 8, 46, 4, 44, 13], '#3f8a4a');
  oval(g, 31, 21.4, 14.4, 13, '#f2c84a'); face(g, [29.6, 10, 31.4, 4, 33.4, 10], '#f4f0e8');
  dot(g, 29.6, 21.6, 3.2, white); dot(g, 30.2, 22, 1.4, ink); dot(g, 38.8, 21.6, 3.2, white); dot(g, 39.4, 22, 1.4, ink);
  curve(g, 30, 29, 35, 33, 41, 28.6, ink, 0.9); face(g, [33, 30.6, 34.4, 33, 35.8, 31], white);
  if (S.wa) { dot(g, 12, 8, 1.3, gold); dot(g, 51, 6, 1.5, gold); dot(g, 8, 17, 1.1, cream); }
}, null, function (g, S) {
  line(g, [0, 6, 0, -8], ink, 2.8); line(g, [0, 6, 0, -8], brown, 1.4); oval(g, 0, -15, 4.6, 7.6, '#8a5a2c'); dot(g, -3.6, -17, 1, '#d8b070'); dot(g, 3.6, -14, 1, '#d8b070'); dot(g, 0, -20, 1, '#d8b070'); dot(g, -1, -11, 1, '#d8b070');
  if (S.pose === 'atk' || S.wa) { dot(g, -8, -22, 1.6, gold); dot(g, 8, -24, 1.6, gold); dot(g, 0, -27, 1.3, cream); }
}, function (g) { chest(g, '#f2c84a'); face(g, [22, 43, 42, 43, 42, 47, 22, 47], '#3f8a4a'); });

hero('dokja', function (g, S) {
  hair(g, black); face(g, [22, 13.6, 26, 20, 31, 14, 36, 18.6, 40, 13.6], black);
  if (S.wa) { dot(g, 11, 7, 1.1, white); dot(g, 16, 3, 0.9, sky); dot(g, 50, 4, 1.1, white); dot(g, 54, 11, 0.9, sky); line(g, [11, 7, 16, 3], '#8fd0ff88', 0.6); line(g, [50, 4, 54, 11], '#8fd0ff88', 0.6); }
}, function (g) { cape(g, white); }, function (g, S) {
  face(g, [-6, -13, 6, -13, 6, -2, -6, -2], '#3a3a58'); face(g, [-5, -12, -0.4, -12, -0.4, -3, -5, -3], cream); face(g, [0.4, -12, 5, -12, 5, -3, 0.4, -3], cream);
  line(g, [-4, -10, -1.4, -10], grey, 0.5); line(g, [-4, -8, -1.4, -8], grey, 0.5); line(g, [1.4, -10, 4, -10], grey, 0.5); face(g, [2.6, -13, 4.4, -13, 4.4, -16.6, 3.5, -15.4, 2.6, -16.6], '#3f8fd8');
  if (S.pose === 'atk' || S.wa) { dot(g, -7, -19, 1, white); dot(g, 0, -22, 1.2, sky); dot(g, 7, -19, 1, white); }
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#22222c'); line(g, [32, 39, 32, 46], '#3a3a48', 0.8); });


hero('jongin', function (g) {
  hair(g, '#c8322c'); face(g, [22, 13.6, 27, 19, 32, 14, 37, 18, 41, 13.6], '#c8322c');
  dot(g, 30.4, 24.4, 3, ink); dot(g, 30.4, 24.4, 2.2, '#f4f8ffcc'); dot(g, 39, 24.4, 3, ink); dot(g, 39, 24.4, 2.2, '#f4f8ffcc'); dot(g, 30.6, 24.6, 0.8, ink); dot(g, 39.2, 24.6, 0.8, ink); line(g, [33.4, 24.4, 36, 24.4], ink, 0.8);
}, null, function (g, S) {
  oval(g, 0, -3, 3.4, 3.2, skin); flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1.05 : 0.7, orange, yellow);
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8322c', 1.6); });

hero('rai', function (g) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 27, 21, 31, 14.6, 34, 20, 38, 13.6], black);
  eyes(g, red, 1); line(g, [46.6, 27, 46.6, 31], silver, 0.9); line(g, [45.4, 28.4, 47.8, 28.4], silver, 0.9);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [20, 24, 4, 10, 8, 22, 2, 23, 9, 30, 4, 34, 12, 38, 20, 36], '#c8322c'); line(g, [18, 26, 7, 17], '#ff7a6a', 0.8); line(g, [18, 31, 6, 28], '#ff7a6a', 0.8);
}, function (g, S) {
  face(g, [-6, -9, 6, -9, 4.4, -2, -4.4, -2], white); line(g, [-6, -9, 6, -9], '#c8322c', 1.2); curve(g, -3.6, -9.6, -1.6, -12.4, 0.4, -9.6, yellow, 1); curve(g, 0.4, -9.6, 2.4, -12.4, 4.4, -9.6, yellow, 1);
  line(g, [3, -8, 8, -18], ink, 1.2); line(g, [4.6, -8, 9.6, -17], ink, 1.2);
  if (S.pose === 'atk' || S.wa) { dot(g, -6, -18, 1.4, red); dot(g, -2, -22, 1.1, red); dot(g, 2, -19, 0.9, '#ff7a6a'); }
}, function (g) { chest(g, '#22222c'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 44], '#c8322c', 1.2); dot(g, 25.4, 41, 1, gold); });

hero('gangrim', function (g) {
  hair(g, black);
  line(g, [8, 12.4, 54, 12.4], ink, 3.6); line(g, [8, 12.4, 54, 12.4], '#2a2a34', 2.2); face(g, [22, 10.6, 40, 10.6, 38, 1.6, 24, 1.6], '#16161e'); line(g, [22.6, 9.4, 39.4, 9.4], '#3a3a48', 0.9);
  line(g, [21, 14, 20, 33], ink, 0.6); line(g, [45, 14, 46, 33], ink, 0.6); dot(g, 20, 34, 0.8, '#c8322c'); dot(g, 46, 34, 0.8, '#c8322c');
  line(g, [27, 21.6, 33, 22.6], ink, 1.1); line(g, [36.6, 22.6, 42.6, 21.6], ink, 1.1);
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  if (S.pose === 'atk' || S.wa) { katana(g, silver, 26); flame(g, 0, -20, 0.6, '#3f8fd8', '#bfe8ff'); flame(g, 0, -10, 0.5, '#3f8fd8', '#bfe8ff'); return; }
  dot(g, 0, -7, 5.2, '#c8322c'); dot(g, 0, -7, 3, '#7a1c20'); dot(g, 0, -7, 1.4, '#c8322c'); curve(g, 4, -4, 8, 0, 6, 7, '#c8322c', 1.6);
}, function (g) { chest(g, '#16161e'); line(g, [26, 38, 32, 45, 38, 38], '#3a3a48', 1.2); line(g, [22, 45.4, 42, 45.4], '#c8322c', 1.3); });


hero('sooyoung', function (g, S) {
  hair(g, black); locks(g, black); face(g, [22, 13.6, 31, 14.6, 35, 19, 38, 13.6], black);
  line(g, [39, 31.4, 46, 33], ink, 1.6); line(g, [39, 31.4, 46, 33], white, 0.8); dot(g, 38.6, 31.2, 1.1, yellow);
  if (S.wa) { dot(g, 52, 14, 4.6, '#3a2a5aaa'); dot(g, 52.6, 23, 3.6, '#3a2a5a88'); dot(g, 51, 13.6, 0.8, '#b08aff'); dot(g, 53.6, 13.6, 0.8, '#b08aff'); }
}, function (g) { cape(g, white); }, function (g, S) {
  oval(g, 0, -3, 3.2, 3.2, skin); flame(g, 0, -8, S.pose === 'atk' || S.wa ? 1 : 0.68, '#2a2040', '#7a5ad8');
}, function (g) { chest(g, white); face(g, [28, 38, 36, 38, 35, 47, 29, 47], '#22222c'); });

hero('frank', function (g, S) {
  face(g, [15, 35, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 47, 35, 44, 35, 45, 20, 40, 14, 31, 13, 22, 15, 20.6, 35], '#f2d25c');
  if (S.wa) { curve(g, 32, 30.4, 36.6, 34.4, 41.6, 29.6, ink, 0.9); face(g, [34, 31.6, 35, 33.6, 36, 32], white); line(g, [27, 21.4, 33, 23], ink, 1); line(g, [36.6, 23, 42.6, 21.4], ink, 1); }
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { line(g, [0, 8, 0, -32], ink, 3.2); line(g, [0, 8, 0, -32], '#5a3a8a', 1.8); face(g, [-3.6, -30, 0, -42, 3.6, -30], '#7a4fa8'); curve(g, -5, -20, -9, -27, -3, -32, '#b08aff', 1); curve(g, 5, -16, 9, -23, 3, -29, '#b08aff', 1); return; }
  oval(g, 0, -6, 5.2, 4.4, white); curve(g, 5, -7, 10, -8, 9, -12, ink, 2.2); curve(g, 5, -7, 10, -8, 9, -12, white, 1.1); curve(g, -5, -8, -9, -6, -5, -3.4, ink, 1.6); dot(g, 0, -10.6, 1.1, gold); line(g, [-3, -5, 3, -5], '#3f6fd0', 0.8);
  curve(g, 9.4, -14, 8, -17, 10.6, -19.6, grey, 0.8);
}, function (g, S) {
  chest(g, white); line(g, [32, 39, 32, 44], '#22222c', 1.2);
  if (!S.wa) { face(g, [25, 40, 39, 40, 40, 47, 24, 47], '#ff9db8'); line(g, [25, 40, 28, 38], '#ff9db8', 1.2); line(g, [39, 40, 36, 38], '#ff9db8', 1.2); dot(g, 32, 43.6, 1.3, white); }
});

hero('agwi', function (g, S) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], '#4a4a58'); line(g, [24, 8, 38, 7], '#6a6a78', 0.7);
  face(g, [26.4, 22, 34, 22, 33.4, 27, 27, 27], S.wa ? '#ffe98a' : '#c8a04a'); face(g, [35.6, 22, 43.4, 22, 42.8, 27, 36.2, 27], S.wa ? '#ffe98a' : '#c8a04a'); line(g, [34, 23, 35.6, 23], ink, 0.8); line(g, [26.4, 22.6, 20, 21.6], ink, 0.7);
  line(g, [43, 28.6, 45.6, 33], '#a85a4a', 0.8);
  if (S.wa) { line(g, [29, 23, 31.6, 25.6], white, 0.8); line(g, [38.4, 23, 41, 25.6], white, 0.8); }
}, null, function (g, S) {
  face(g, [-3, -3, 3, -3, 3, -13, -3, -13], '#c8322c'); dot(g, 0, -8, 1.4, ink); line(g, [-2, -11.6, 2, -11.6], cream, 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-6, -13, -9, -16], cream, 0.9); line(g, [6, -13, 9, -16], cream, 0.9); }
}, function (g) { chest(g, '#3a3a48'); face(g, [28, 38, 36, 38, 32, 44.6], white); line(g, [32, 39, 32, 46.6], '#c8a04a', 1.8); });
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var C = DS.WI_CON, PC = DS.WI_PARODY_CON, ck;
if (C && PC) for (ck in PC) C[ck] = PC[ck];
var A = DS.WI_ART, T = DS.artTools;
if (!A || !T || !DS.WI_SCR_IDS) return;
var gold = '#f7c75b', cream = '#fff1b6', ink = '#222039', steel = '#8794b4', silver = '#c9d2e4', white = '#fff8ea', red = '#d8342c', green = '#3f8a4a', leaf = '#7ac45a';
var blue = '#2f5fb8', sky = '#8fd0ff', brown = '#7a4a2c', black = '#22222c', pink = '#ff9db8', yellow = '#f5cf3f', purple = '#7a4fa8', grey = '#9a9aa4', skin = '#f2d6b0', orange = '#e8862a', navy = '#1c3566';
var line = T.line, curve = T.curve, dot = T.dot;
function face(g, p, c) { T.part(g, function (g) { T.poly(g, p); }, c, { sd: 1, hl: 0.6, ln: 0.65 }); }
function oval(g, x, y, a, b, c, r) { T.part(g, A.el(x, y, a, b, r), c, { sd: 0.9, hl: 0.55, ln: 0.65 }); }
function cape(g, c) { face(g, [23, 21, 10, 25, 6, 47, 22, 47], c); }
function hair(g, c) { face(g, [16, 20, 17, 11, 24, 6, 31, 5, 38, 6, 45, 11, 46, 20, 40, 14, 31, 13, 22, 14], c); }
function chest(g, c) { face(g, [22, 38, 42, 38, 42, 47, 22, 47], c); }
function staff(g, c, len) { line(g, [0, 9, 0, -len], ink, 2.8); line(g, [0, 9, 0, -len], c, 1.4); }
function blade(g, c, len, w) { line(g, [0, 4, 0, -len], ink, (w || 2) + 1.4); line(g, [0, 4, 0, -len], c, w || 2); }
function spiky(g, c) { face(g, [15, 22, 11, 10, 18, 11, 20, 3, 26, 8, 31, 1, 36, 8, 42, 3, 44, 11, 51, 9, 47, 22, 41, 15, 31, 14, 21, 15], c); }
function locks(g, c) { face(g, [16, 20, 14, 32, 18.4, 32, 21, 20], c); face(g, [44, 18, 47, 31, 44, 32, 42, 20], c); }

function nape(g, c) { face(g, [13.6, 31, 15, 10, 22, 5, 24, 14, 21.6, 31], c); }
function eyes(g, c, r) { dot(g, 30.4, 24.4, r || 1.5, c); dot(g, 39, 24.4, r || 1.5, c); }
function flame(g, x, y, k, c, c2) {
  face(g, [x - 5 * k, y, x - 6 * k, y - 8 * k, x - 2 * k, y - 5 * k, x, y - 14 * k, x + 3 * k, y - 6 * k, x + 6 * k, y - 9 * k, x + 5 * k, y, x, y + 3 * k], c);
  face(g, [x - 2 * k, y, x - 2 * k, y - 5 * k, x, y - 9 * k, x + 2 * k, y - 4 * k, x + 2 * k, y, x, y + 1.6 * k], c2);
}
function fist(g, c, k) { oval(g, 0, -6, 4.6 * k, 4.8 * k, c); line(g, [-2.4 * k, -9, -2.4 * k, -5], ink, 0.6); line(g, [0, -9.6, 0, -5], ink, 0.6); line(g, [2.4 * k, -9, 2.4 * k, -5], ink, 0.6); }
function star(g, x, y, r, c) { face(g, [x, y - r, x + r * 0.3, y - r * 0.3, x + r, y - r * 0.2, x + r * 0.45, y + r * 0.3, x + r * 0.6, y + r, x, y + r * 0.55, x - r * 0.6, y + r, x - r * 0.45, y + r * 0.3, x - r, y - r * 0.2, x - r * 0.3, y - r * 0.3], c); }

function longhair(g, c) { face(g, [14, 41, 15, 12, 23, 6, 31, 5, 39, 6, 47, 12, 48, 41, 44.4, 41, 45, 20, 41, 14, 31, 13, 22, 14.6, 19.6, 41], c); }

function eye2(g, c, r) { dot(g, 30.4, 24.4, r, white); dot(g, 30.7, 24.4, r * 0.55, c); dot(g, 39, 24.4, r, white); dot(g, 39.3, 24.4, r * 0.55, c); }
function katana(g, c, len) { blade(g, c, len, 1.6); line(g, [-3, -1, 3, -1], ink, 2.6); line(g, [-3, -1, 3, -1], gold, 1.3); }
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


hero('batman', function (g, S) {
  face(g, [16, 30, 16, 12, 19, 1.4, 24, 8, 31, 6, 38, 8, 43, 1.4, 46, 12, 46, 30, 42, 30, 42, 26, 24, 26, 24, 30], '#2a2a34');
  face(g, [26, 22.6, 32, 24, 31.4, 26, 26.6, 25.6], white); face(g, [36, 24, 42, 22.6, 41.4, 25.6, 36.6, 26], white);
  if (S.wa) { dot(g, 52, 6, 4.4, '#f2c84a'); dot(g, 53.8, 4.8, 3.5, '#3a4a5a'); }      // 각성: 초승달
}, function (g) { face(g, [23, 21, 9, 24, 3, 47, 8, 43, 12, 47, 16, 43, 22, 47], '#22222c'); }, function (g, S) {
  face(g, [0, -8, -8, -12, -6, -8, -8, -5, -3, -6, 0, -3, 3, -6, 8, -5, 6, -8, 8, -12], '#22222c'); line(g, [-5, -9, 5, -9], '#4a4a58', 0.6);
  if (S.pose === 'atk' || S.wa) { line(g, [-10, -14, -13, -17], cream, 0.9); line(g, [10, -14, 13, -17], cream, 0.9); }
}, function (g) { chest(g, '#3a3a48'); line(g, [22, 46, 42, 46], '#f2c84a', 1.4); });      // 가슴의 표식은 그리지 않는다 (남의 상표다). 두건과 망토, 허리띠로 알아본다

hero('wonder', function (g) {
  longhair(g, black); face(g, [20, 13, 43, 13, 43.6, 16.4, 31.6, 18.6, 19.6, 16.4], gold); star(g, 31.6, 15.4, 1.8, red);
}, null, function (g, S) {
  var c = S.pose === 'atk' || S.wa ? cream : gold;
  dot(g, 0, -10, 6.4, ink); dot(g, 0, -10, 5.6, c); dot(g, 0, -10, 4.2, '#5a605000'); g.globalCompositeOperation = 'source-over';
  dot(g, 0, -10, 4.2, '#4a4a40'); dot(g, 0, -10, 3.4, c); dot(g, 0, -10, 2.4, '#4a4a40'); curve(g, 4, -5, 8, 0, 5, 7, c, 1.4);
  face(g, [-4, -2, 4, -2, 4, 2, -4, 2], silver);
}, function (g) { chest(g, '#c8322c'); face(g, [24, 38, 40, 38, 36, 42, 32, 40.6, 28, 42], gold); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#2f4fa8'); star(g, 27, 45.6, 1.2, white); star(g, 37, 45.6, 1.2, white); });

hero('gimli', function (g) {
  face(g, [17, 16, 18, 9, 24, 5, 31, 4, 38, 5, 44, 9, 45, 16], steel); line(g, [17, 16, 45, 16], '#5a6478', 1.6); line(g, [31, 4.6, 31, 16], '#5a6478', 1); line(g, [35.6, 16, 35.6, 24], '#5a6478', 1.6);
  face(g, [24, 28, 46, 28, 45, 38, 40, 45, 36, 40, 32, 46, 28, 40, 25, 36], '#a8502c'); line(g, [32, 40, 32, 45], '#7a3a1c', 0.7); line(g, [40, 40, 40, 44], '#7a3a1c', 0.7); dot(g, 32, 46, 0.9, gold); dot(g, 40, 45, 0.9, gold);
  line(g, [27, 21.6, 33, 21.6], '#7a3a1c', 1.6); line(g, [37.6, 21.6, 43, 21.6], '#7a3a1c', 1.6);
}, null, function (g, S) {
  staff(g, brown, 26); face(g, [-1, -28, -9, -32, -11, -23, -9, -14, -1, -18], silver); face(g, [1, -28, 9, -32, 11, -23, 9, -14, 1, -18], silver);
  if (S.pose === 'atk' || S.wa) { line(g, [-9, -31, -11, -23, -9, -15], cream, 1); line(g, [9, -31, 11, -23, 9, -15], cream, 1); }
}, function (g) { chest(g, '#7a4a2c'); line(g, [22, 41, 42, 41], '#4a3520', 0.9); line(g, [22, 44, 42, 44], '#4a3520', 0.9); });


hero('flash', function (g, S) {
  face(g, [16, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 30, 42, 30, 42, 26, 24, 26, 24, 30], '#c8322c');
  face(g, [26, 22.6, 32, 24, 31.4, 26, 26.6, 25.6], white); face(g, [36, 24, 42, 22.6, 41.4, 25.6, 36.6, 26], white);
  face(g, [16, 18, 9, 12, 13, 18, 8, 19, 16, 23], yellow); face(g, [46, 18, 53, 12, 49, 18, 54, 19, 46, 23], yellow);
  if (S.wa) { line(g, [8, 4, 11, 8, 8, 9, 11, 13], yellow, 1.1); line(g, [54, 3, 51, 7, 54, 8, 51, 12], yellow, 1.1); }
}, null, function (g, S) {
  face(g, [1, -18, -4, -9, -0.6, -9, -3, -1, 4, -11, 0.6, -11, 3, -18], yellow);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -6, -11, -6], cream, 1); line(g, [-7, -10, -12, -11], cream, 1); line(g, [-6, -14, -10, -16], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [22, 46, 42, 46], yellow, 1.2); });      // 가슴의 표식은 그리지 않는다

hero('woody', function (g) {
  hair(g, '#7a4a2c'); face(g, [8, 13.6, 54, 13.6, 50, 10, 12, 10], '#a87a3c'); face(g, [20, 10.6, 42, 10.6, 41, 2, 31, 4, 21, 2], '#a87a3c'); line(g, [20.6, 9.6, 41.4, 9.6], '#5a3a1c', 1.4);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -18, 7, ink); dot(g, 0, -18, 6.2, '#c8a878'); dot(g, 0, -18, 4.8, '#5a6050'); line(g, [0, -11, 0, -3], '#c8a878', 1.2); }
  oval(g, 0, -3, 3.4, 3.4, skin); line(g, [-2, -5, -2, -1.6], ink, 0.5); line(g, [0.4, -5.4, 0.4, -1.6], ink, 0.5);
}, function (g) { chest(g, '#f2c84a'); line(g, [26, 38, 26, 47], '#c8322c', 0.7); line(g, [32, 38, 32, 47], '#c8322c', 0.7); line(g, [38, 38, 38, 47], '#c8322c', 0.7); face(g, [23, 36.6, 41, 36.6, 36, 41.6, 28, 41.6], '#c8322c'); star(g, 38, 43.6, 2, gold); face(g, [22, 38, 25, 38, 25, 47, 22, 47], '#22222c'); });

hero('donkey', function (g, S) {
  face(g, [20, 12, 15, 1.4, 25, 8], '#8a8a94'); face(g, [40, 10, 46, 1.4, 44, 12], '#8a8a94'); line(g, [19.6, 9, 18, 4], pink, 1.2); line(g, [42.6, 8, 44.6, 4], pink, 1.2);
  oval(g, 30, 19, 12.6, 12, '#8a8a94'); oval(g, 39, 27, 9.6, 7, '#c8c8d0'); face(g, [24, 8, 26, 4, 28, 8, 30, 4.6, 32, 8], '#3a3a48');
  dot(g, 30, 18.6, 3, white); dot(g, 30.8, 19, 1.3, ink); dot(g, 39.4, 18.6, 3, white); dot(g, 40.2, 19, 1.3, ink); dot(g, 43, 24.6, 0.8, ink); dot(g, 46, 25, 0.8, ink);
  face(g, [35, 28.6, 46, 28.6, 45.4, S.wa ? 33.6 : 31.6, 35.6, S.wa ? 33.6 : 31.6], white); line(g, [38.6, 28.8, 38.6, 31.4], ink, 0.5); line(g, [42, 28.8, 42, 31.4], ink, 0.5);
}, null, function (g, S) {
  face(g, [-5, -10, 5, -10, 5, -3, -5, -3], '#d8b070'); for (var i = 0; i < 3; i++) { line(g, [-5 + i * 3.4, -10, -5 + i * 3.4, -3], '#a8803c', 0.5); line(g, [-5, -8 + i * 2.4, 5, -8 + i * 2.4], '#a8803c', 0.5); }
  if (S.pose === 'atk' || S.wa) { curve(g, 7, -12, 10, -8, 7, -3, cream, 1); curve(g, 10, -14, 14, -8, 10, -1, cream, 0.9); }
}, function (g) { chest(g, '#8a8a94'); oval(g, 32, 43, 6, 4, '#c8c8d0'); });


hero('superman', function (g, S) {
  hair(g, black); curve(g, 33, 13, 37, 14.6, 35, 18.6, ink, 2.4); curve(g, 33, 13, 37, 14.6, 35, 18.6, black, 1.2);
  if (S.wa) { eyes(g, red, 1.5); line(g, [31, 24.6, 46, 27], '#ff7a6a', 0.9); line(g, [39.6, 24.6, 50, 26], '#ff7a6a', 0.9); }
}, function (g) { cape(g, '#c8322c'); }, function (g, S) {
  fist(g, skin, 1.1);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -12, -10, -16], cream, 1); line(g, [7, -12, 10, -16], cream, 1); line(g, [0, -13, 0, -18], cream, 1); }
}, function (g) { chest(g, '#2f4fa8'); line(g, [22, 46.6, 42, 46.6], '#f2c84a', 1); });      // 가슴의 표식은 그리지 않는다

hero('buzz', function (g) {
  face(g, [16, 30, 16, 12, 23, 6, 31, 5, 39, 6, 46, 12, 46, 30, 42, 30, 43, 16, 31, 12, 20, 16, 21, 30], '#7a4fa8');
  curve(g, 13, 26, 14, 2, 31, 1.4, '#bfe8ff', 1.1); curve(g, 31, 1.4, 48, 2, 49, 26, '#bfe8ff', 1.1); dot(g, 34.6, 32.6, 1.3, ink); curve(g, 34.6, 31, 38, 29.4, 34.6, 34, ink, 0.6);
}, function (g, S) {
  if (!S.wa) return;
  face(g, [20, 28, 2, 22, 2, 28, 20, 34], white); line(g, [3, 23.6, 3, 27], red, 1.4); line(g, [8, 25, 18, 30], '#3f8a4a', 1);
}, function (g, S) {
  oval(g, 0, -5, 4.4, 5, white); line(g, [-4, -4, 4, -4], '#3f8a4a', 1.4); dot(g, 0, -8, 1.2, S.pose === 'atk' || S.wa ? red : '#7a1c20');
  if (S.pose === 'atk' || S.wa) line(g, [0, -9.6, 4, -22], red, 1);
}, function (g) { chest(g, white); face(g, [24, 39, 40, 39, 39, 43, 25, 43], '#3f8a4a'); dot(g, 28, 41, 1, red); dot(g, 32, 41, 1, '#3f6fd0'); dot(g, 36, 41, 1, '#3f8a4a'); line(g, [22, 45, 42, 45], '#7a4fa8', 1.6); });

hero('tinker', function (g, S) {
  dot(g, 31, 5, 4.6, ink); dot(g, 31, 5, 3.8, '#f2d25c'); hair(g, '#f2d25c'); face(g, [22, 13.6, 27, 19, 32, 14, 37, 18, 41, 13.6], '#f2d25c'); line(g, [26, 8.6, 36, 8.6], '#3f6fd0', 1.2);
  if (S.wa) { dot(g, 12, 8, 1.2, cream); dot(g, 51, 6, 1.3, cream); dot(g, 8, 16, 1, yellow); dot(g, 54, 15, 1, yellow); }
}, function (g) { face(g, [21, 24, 7, 10, 5, 22, 12, 28], '#d8f6ffcc'); face(g, [21, 28, 8, 30, 10, 39, 18, 36], '#d8f6ffaa'); line(g, [19, 25, 9, 14], white, 0.6); },
function (g, S) {
  line(g, [0, 3, 0, -10], ink, 1.6); line(g, [0, 3, 0, -10], '#c8a878', 0.8); star(g, 0, -13, 3, yellow);
  var n = S.pose === 'atk' || S.wa ? 6 : 3; for (var i = 0; i < n; i++) dot(g, -6 + (i * 5) % 13, -18 - (i * 7) % 11, 0.9, i % 2 ? cream : yellow);
}, function (g) { chest(g, '#7ac45a'); face(g, [22, 44, 25, 47, 28, 44, 32, 47, 36, 44, 39, 47, 42, 44, 42, 38, 22, 38], '#7ac45a'); });


hero('shrek', function (g, S) {
  line(g, [20, 10, 15, 4], ink, 4); line(g, [20, 10, 15, 4], '#7ac45a', 2.6); dot(g, 14.6, 3.6, 2.4, '#7ac45a'); line(g, [42, 10, 47, 4], ink, 4); line(g, [42, 10, 47, 4], '#7ac45a', 2.6); dot(g, 47.4, 3.6, 2.4, '#7ac45a');
  oval(g, 31, 21, 14.6, 13.6, '#7ac45a');
  dot(g, 30, 21, 2.2, white); dot(g, 30.5, 21.2, 1, '#5a3a26'); dot(g, 39, 21, 2.2, white); dot(g, 39.5, 21.2, 1, '#5a3a26'); line(g, [27, 17.6, 33, 18.6], '#3f8a4a', 1.4); line(g, [36.6, 18.6, 42.6, 17.6], '#3f8a4a', 1.4);
  oval(g, 35, 26, 3, 2.2, '#5aa04a');
  if (S.wa) { oval(g, 35, 31.4, 5, 3, '#5a2a2a'); face(g, [31.6, 29.6, 38.4, 29.6, 38, 31, 32, 31], white); } else curve(g, 29.6, 30, 35, 33, 41, 29.6, ink, 0.9);
}, null, function (g, S) {
  fist(g, '#7ac45a', 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -10, -11, -17, -4, -20, cream, 1.1); curve(g, 8, -10, 11, -17, 4, -20, cream, 1.1); }
}, function (g) { chest(g, white); face(g, [22, 38, 27, 38, 26, 47, 22, 47], '#7a5a3c'); face(g, [42, 38, 37, 38, 38, 47, 42, 47], '#7a5a3c'); line(g, [22, 45.4, 42, 45.4], '#4a3520', 1.4); });

hero('incredible', function (g) {
  face(g, [16, 22, 16, 11, 23, 5.6, 31, 4.6, 39, 5.6, 46, 11, 46.6, 20, 41, 13, 31, 11.6, 22, 13.4], '#e8d08a');
  face(g, [24.6, 21.6, 34, 22, 33.4, 27, 26, 26.6], black); face(g, [35.6, 22, 44.6, 21.6, 43.4, 26.6, 36.2, 27], black); line(g, [34, 23.6, 35.6, 23.6], black, 1.4);
  dot(g, 30.2, 24.4, 1.4, white); dot(g, 30.5, 24.5, 0.6, ink); dot(g, 39.2, 24.4, 1.4, white); dot(g, 39.5, 24.5, 0.6, ink);
}, null, function (g, S) {
  fist(g, '#22222c', 1.25);
  if (S.pose === 'atk' || S.wa) { line(g, [-7, -11, -10, -15], cream, 1.1); line(g, [7, -11, 10, -15], cream, 1.1); line(g, [0, -13, 0, -18], cream, 1.1); }
}, function (g) { chest(g, '#c8322c'); face(g, [22, 45.6, 42, 45.6, 42, 47, 22, 47], '#22222c'); });      // 가슴의 표식은 그리지 않는다

hero('chewie', function (g, S) {
  face(g, [13, 40, 14, 12, 21, 5, 31, 3.6, 41, 5, 48, 12, 49, 40, 44, 36, 40, 40, 36, 36, 31, 40, 26, 36, 22, 40, 18, 36], '#8a5a3c');
  line(g, [20, 10, 19, 30], '#6a4028', 0.8); line(g, [26, 7, 25, 18], '#6a4028', 0.8); line(g, [37, 7, 38, 18], '#6a4028', 0.8); line(g, [43, 10, 44, 30], '#6a4028', 0.8);
  dot(g, 30.4, 22.4, 1.5, ink); dot(g, 39, 22.4, 1.5, ink); dot(g, 30.8, 22, 0.5, white); dot(g, 39.4, 22, 0.5, white); oval(g, 35, 27, 2.2, 1.6, '#3a2a1c');
  if (S.wa) { oval(g, 35, 32, 4, 3, '#3a1a1a'); face(g, [32.6, 30.4, 33.6, 32.4, 34.6, 30.4], white); face(g, [35.6, 30.4, 36.6, 32.4, 37.6, 30.4], white); } else line(g, [31.6, 31, 38.6, 31], '#3a2a1c', 1);
}, null, function (g, S) {
  fist(g, '#8a5a3c', 1.2);
  if (S.pose === 'atk' || S.wa) { curve(g, -8, -10, -11, -17, -4, -20, cream, 1.1); curve(g, 8, -10, 11, -17, 4, -20, cream, 1.1); }
}, function (g) { chest(g, '#8a5a3c'); line(g, [23, 38, 41, 47], ink, 3.4); line(g, [23, 38, 41, 47], '#4a3a2a', 2.2); for (var i = 0; i < 4; i++) dot(g, 26 + i * 4.2, 39.6 + i * 2.1, 0.8, silver); });


hero('robin', function (g) {
  spiky(g, black);
  face(g, [25, 22, 34, 22.4, 33.4, 26.6, 26, 26.4], black); face(g, [35.6, 22.4, 44.4, 22, 43.4, 26.4, 36.2, 26.6], black); dot(g, 30.2, 24.4, 1.2, white); dot(g, 39.2, 24.4, 1.2, white);
}, function (g) { cape(g, '#f2c84a'); }, function (g, S) {
  line(g, [0, 10, 0, -32], ink, 2.8); line(g, [0, 10, 0, -32], silver, 1.4); line(g, [-1.6, -10, 1.6, -10], ink, 2); line(g, [-1.6, 0, 1.6, 0], ink, 2);
  if (S.pose === 'atk' || S.wa) { line(g, [-4, -30, -7, -34], cream, 1); line(g, [4, -30, 7, -34], cream, 1); }
}, function (g) { chest(g, '#c8322c'); line(g, [32, 38, 32, 44], '#f2c84a', 1); line(g, [29.6, 40, 34.4, 40], '#f2c84a', 0.8); line(g, [29.6, 42.4, 34.4, 42.4], '#f2c84a', 0.8); face(g, [22, 44.6, 42, 44.6, 42, 47, 22, 47], '#3f8a4a'); dot(g, 37.6, 40.6, 1.6, '#f2c84a'); });

hero('mando', function (g) {
  oval(g, 31, 20, 15, 14.2, '#9aa4b8'); face(g, [24, 20, 45, 20, 45, 23.6, 37.6, 23.6, 37.6, 33, 33, 33, 33, 23.6, 24, 23.6], ink);
  line(g, [18, 14, 44, 14], '#c9d2e4', 0.8); line(g, [21, 28, 21, 33], '#5a6478', 0.8); line(g, [46, 28, 46, 32], '#5a6478', 0.8);
}, function (g) { cape(g, '#5a4a3a'); }, function (g, S) {
  line(g, [0, 10, 0, -30], ink, 3); line(g, [0, 10, 0, -30], silver, 1.6); face(g, [-2, -30, 0, -37, 2, -30], silver); line(g, [-2, -29.6, 2, -29.6], ink, 1.2);
  if (S.pose === 'atk' || S.wa) curve(g, -6, -30, 0, -40, 6, -30, cream, 1);
}, function (g, S) {
  chest(g, '#9aa4b8'); line(g, [32, 38, 32, 44], '#5a6478', 0.8); face(g, [27, 39, 37, 39, 36, 43, 28, 43], '#c9d2e4');
  if (S.wa) { face(g, [24, 44, 20, 42.6, 25, 46], '#7ac45a'); face(g, [31, 44, 35, 42.6, 30, 46], '#7ac45a'); oval(g, 27.6, 45.6, 3, 2, '#7ac45a'); dot(g, 26.6, 45.4, 0.6, ink); dot(g, 28.6, 45.4, 0.6, ink); }
});

hero('frodo', function (g) {
  hair(g, '#5a3a26'); dot(g, 18, 16, 3, '#5a3a26'); dot(g, 23, 10, 3, '#5a3a26'); dot(g, 30, 7.6, 3, '#5a3a26'); dot(g, 38, 8.6, 3, '#5a3a26'); dot(g, 44, 13, 3, '#5a3a26'); dot(g, 16.6, 23, 2.6, '#5a3a26');
}, function (g) { cape(g, '#3f6a3a'); }, function (g, S) {
  if (S.pose === 'atk' || S.wa) { line(g, [0, 3, 0, -19], '#8fd0ff88', 5); }
  blade(g, S.pose === 'atk' || S.wa ? '#bfe8ff' : silver, 18, 1.8); line(g, [-3, -1, 3, -1], ink, 2.4); line(g, [-3, -1, 3, -1], gold, 1.2);
}, function (g) { chest(g, '#7a5a3c'); face(g, [28, 38, 36, 38, 32, 43], white); face(g, [24.6, 38.4, 27.6, 40, 24.6, 42, 22.6, 40], '#7ac45a'); curve(g, 29, 39, 32, 44.6, 35, 39, grey, 0.6); dot(g, 32, 45, 1.6, gold); dot(g, 32, 45, 0.8, '#7a5a3c'); });


hero('judy', function (g) {
  face(g, [24, 12, 20, 1.4, 26, 1.4, 30, 11], '#9a9aa4'); face(g, [33, 11, 37, 1.4, 43, 1.4, 39, 12], '#9a9aa4'); face(g, [21, 4, 20, 1.4, 26, 1.4, 26.4, 4], '#3a3a48'); face(g, [36.6, 4, 37, 1.4, 43, 1.4, 42, 4], '#3a3a48'); line(g, [24.6, 5, 26.6, 10], pink, 1.2); line(g, [39, 5, 37, 10], pink, 1.2);
  oval(g, 31, 21.4, 14, 12.6, '#9a9aa4'); oval(g, 35, 28, 6.6, 4.4, white);
  dot(g, 29.6, 21.6, 3.2, white); dot(g, 30.2, 22, 1.8, '#7a5ad8'); dot(g, 30.4, 22, 0.8, ink); dot(g, 39, 21.6, 3.2, white); dot(g, 39.6, 22, 1.8, '#7a5ad8'); dot(g, 39.8, 22, 0.8, ink);
  face(g, [34, 26.6, 36.6, 26.6, 35.3, 28.2], pink); curve(g, 33, 30, 35.3, 31.6, 37.6, 30, ink, 0.7);
}, null, function (g, S) {
  face(g, [-2, -2, 2, -2, 1, -14, -1, -14], orange); face(g, [-2, -14, 0, -19, 2, -14], '#7ac45a'); line(g, [-1.6, -6, 1.6, -6], '#a85a1c', 0.5); line(g, [-1.4, -10, 1.4, -10], '#a85a1c', 0.5);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -4, 1.1, red); curve(g, 4, -12, 7, -8, 4, -4, cream, 0.9); curve(g, 7, -14, 11, -8, 7, -2, cream, 0.8); }
}, function (g) { chest(g, '#2f4fa8'); face(g, [28, 38, 36, 38, 32, 42], '#1c3566'); star(g, 26.6, 42, 1.8, gold); line(g, [22, 45.4, 42, 45.4], '#22222c', 1.4); });

hero('catwoman', function (g) {
  face(g, [16, 30, 16, 12, 18, 2, 25, 8, 31, 6, 37, 8, 44, 2, 46, 12, 46, 30, 42, 30, 43, 20, 31, 17, 20, 20, 21, 30], '#22222c');
  dot(g, 27, 12, 3, ink); dot(g, 27, 12, 2.1, '#c8a04a'); dot(g, 35.6, 12, 3, ink); dot(g, 35.6, 12, 2.1, '#c8a04a'); line(g, [30, 12, 32.6, 12], ink, 0.8);
  curve(g, 33, 31, 35.6, 32.6, 38.4, 31, '#c8322c', 1);
}, null, function (g, S) {
  curve(g, 0, 2, 12, -6, 2, -16, ink, 2.6); curve(g, 0, 2, 12, -6, 2, -16, '#4a3a2a', 1.3); curve(g, 2, -16, -6, -22, -2, -28, ink, 2); curve(g, 2, -16, -6, -22, -2, -28, '#4a3a2a', 1);
  if (S.pose === 'atk' || S.wa) { face(g, [-8, -10, -5, -14, -2, -10, -5, -5], sky); line(g, [-6.6, -11, -5, -13], white, 0.6); dot(g, -10, -15, 0.7, white); }
}, function (g) { chest(g, '#22222c'); line(g, [32, 38, 32, 46], silver, 0.9); dot(g, 32, 38.6, 1, silver); });

hero('nick', function (g, S) {
  face(g, [20, 12, 17, 1.6, 27, 8], '#e8862a'); face(g, [42, 12, 45, 1.6, 35, 8], '#e8862a'); face(g, [19.6, 7, 17.6, 2, 22, 6], '#3a2a1c'); face(g, [42.4, 7, 44.4, 2, 40, 6], '#3a2a1c');
  oval(g, 30, 20, 13, 12.4, '#e8862a'); face(g, [30, 24, 50, 27, 49, 30.6, 32, 33.6], '#f4e0c8'); dot(g, 49.6, 27.6, 1.6, ink);
  if (S.wa) { face(g, [25, 20, 34, 20.6, 33.4, 24.6, 26, 24.4], ink); face(g, [35.6, 20.6, 44, 20, 43, 24.4, 36.2, 24.6], ink); line(g, [34, 21.6, 35.6, 21.6], ink, 1); }
  else { dot(g, 30, 21.4, 2.4, white); dot(g, 30.6, 21.8, 1.2, '#3f8a4a'); dot(g, 38.6, 21.4, 2.4, white); dot(g, 39.2, 21.8, 1.2, '#3f8a4a'); line(g, [27, 19.6, 33.4, 20.6], '#a85a1c', 1.4); line(g, [36, 20.6, 42, 19.6], '#a85a1c', 1.4); }
  curve(g, 36, 31, 41, 32.6, 46, 30, ink, 0.7);
}, null, function (g, S) {
  line(g, [0, 3, 0, -6], ink, 2); line(g, [0, 3, 0, -6], '#d8b070', 1); oval(g, 0, -11, 4, 4.6, '#e0443c'); dot(g, -2.4, -16, 1.3, '#e0443c'); dot(g, 0, -17, 1.3, '#e0443c'); dot(g, 2.4, -16, 1.3, '#e0443c');
  if (S.pose === 'atk' || S.wa) { dot(g, 6, -18, 0.9, cream); dot(g, -6, -19, 0.8, cream); }
}, function (g) { chest(g, '#3f8a4a'); face(g, [28, 38, 36, 38, 32, 42], '#f4e0c8'); line(g, [32, 39.6, 32, 46.6], '#2f4fa8', 2); line(g, [31, 41.6, 33, 42.6], '#c8322c', 0.7); line(g, [31, 44, 33, 45], '#c8322c', 0.7); });


hero('po', function (g, S) {
  dot(g, 19, 9, 5, black); dot(g, 43, 9, 5, black);
  oval(g, 31, 20.6, 15, 14, white); oval(g, 29.6, 23.6, 3.6, 4.2, black, -0.3); oval(g, 39.4, 23.6, 3.6, 4.2, black, 0.3); dot(g, 30.2, 23.6, 1.4, white); dot(g, 30.4, 23.8, 0.8, '#4fa86a'); dot(g, 39, 23.6, 1.4, white); dot(g, 39.2, 23.8, 0.8, '#4fa86a');
  oval(g, 35, 29, 1.8, 1.3, black); curve(g, 31.6, 31, 35, 33.6, 38.6, 31, ink, 0.8);
  if (S.wa) { curve(g, 9, 14, 4, 7, 11, 1.6, gold, 1.3); curve(g, 53, 14, 58, 7, 51, 1.6, gold, 1.3); }
}, null, function (g, S) {
  oval(g, 0, -6, 4.6, 3.6, '#f4ead8'); curve(g, -3, -8.6, 0, -11.6, 3, -8.6, '#d8c8a8', 0.9); line(g, [-1.6, -9.6, -1, -7.6], '#d8c8a8', 0.6); line(g, [1.6, -9.6, 1, -7.6], '#d8c8a8', 0.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -3, -12, -4, -15, -2, -17, grey, 0.8); curve(g, 2, -12, 1, -15, 3, -17, grey, 0.8); }
}, function (g) { chest(g, white); face(g, [22, 38, 42, 38, 42, 41, 22, 41], black); face(g, [22, 44, 42, 44, 42, 47, 22, 47], '#c8a04a'); line(g, [22, 44.4, 42, 44.4], '#c8322c', 1); });

hero('tailung', function (g, S) {
  face(g, [19, 12, 16, 3, 25, 8], '#c9d2e4'); face(g, [43, 12, 46, 3, 37, 8], '#c9d2e4');
  oval(g, 31, 20.6, 14.6, 13.4, '#c9d2e4'); oval(g, 35, 28, 7, 4.6, white);
  dot(g, 22, 14, 1.1, '#5a6478'); dot(g, 27, 10, 1.1, '#5a6478'); dot(g, 35, 9, 1.1, '#5a6478'); dot(g, 41, 13, 1.1, '#5a6478'); dot(g, 20, 21, 1, '#5a6478'); dot(g, 45, 20, 1, '#5a6478');
  dot(g, 30, 21.6, 2.2, yellow); dot(g, 30.4, 21.6, 0.9, ink); dot(g, 39, 21.6, 2.2, yellow); dot(g, 39.4, 21.6, 0.9, ink); line(g, [26.6, 18, 33, 20], ink, 1.4); line(g, [36.6, 20, 43, 18], ink, 1.4);
  face(g, [33.6, 26.6, 36.6, 26.6, 35.1, 28.4], '#3a3a48'); face(g, [32.6, 30.6, 33.6, 33, 34.6, 30.6], white); face(g, [36, 30.6, 37, 33, 38, 30.6], white);
}, null, function (g, S) {
  oval(g, 0, -4, 3.8, 4, '#c9d2e4'); line(g, [-1.6, -7, -2.6, -14], ink, 2.2); line(g, [-1.6, -7, -2.6, -14], '#c9d2e4', 1.1); line(g, [1.6, -7, 2.6, -14], ink, 2.2); line(g, [1.6, -7, 2.6, -14], '#c9d2e4', 1.1);
  if (S.pose === 'atk' || S.wa) { dot(g, -2.6, -15, 1.6, '#8fd0ff'); dot(g, 2.6, -15, 1.6, '#8fd0ff'); dot(g, 0, -19, 0.9, white); }
}, function (g) { chest(g, '#c9d2e4'); dot(g, 26, 40, 1, '#5a6478'); dot(g, 37, 41, 1, '#5a6478'); face(g, [22, 43.6, 42, 43.6, 42, 47, 22, 47], '#7a4fa8'); line(g, [22, 43.6, 42, 43.6], gold, 1.2); });

hero('elasti', function (g) {
  hair(g, '#7a4a2c'); face(g, [16, 20, 15, 27, 19.6, 28, 21, 20], '#7a4a2c'); face(g, [44, 18, 46.6, 26, 43, 27, 42, 20], '#7a4a2c');
  face(g, [24.6, 21.6, 34, 22, 33.4, 27, 26, 26.6], black); face(g, [35.6, 22, 44.6, 21.6, 43.4, 26.6, 36.2, 27], black); line(g, [34, 23.6, 35.6, 23.6], black, 1.4);
  dot(g, 30.2, 24.4, 1.4, white); dot(g, 30.5, 24.5, 0.6, ink); dot(g, 39.2, 24.4, 1.4, white); dot(g, 39.5, 24.5, 0.6, ink);
}, null, function (g, S) {
  if (S.pose === 'atk' || S.wa) { curve(g, 0, 4, -10, -8, 4, -18, ink, 4.4); curve(g, 0, 4, -10, -8, 4, -18, '#c8322c', 3); g.save(); g.translate(5, -17); fist(g, '#22222c', 0.9); g.restore(); return; }
  fist(g, '#22222c', 1);
}, function (g) { chest(g, '#c8322c'); face(g, [22, 45.6, 42, 45.6, 42, 47, 22, 47], '#22222c'); });      // 가슴의 표식은 그리지 않는다


hero('genie', function (g) {
  line(g, [31, 8, 31, 3], ink, 3.4); line(g, [31, 8, 31, 3], '#22222c', 2); curve(g, 31, 3, 36, 0.6, 38, 5, ink, 3); curve(g, 31, 3, 36, 0.6, 38, 5, '#22222c', 1.8); line(g, [29.4, 7, 32.6, 7], red, 1.4);
  oval(g, 31, 21, 14.6, 13.6, '#6ac4ff'); dot(g, 30, 21.6, 2.4, white); dot(g, 30.5, 22, 1.1, ink); dot(g, 39, 21.6, 2.4, white); dot(g, 39.5, 22, 1.1, ink); line(g, [27, 18, 33, 19], ink, 1.4); line(g, [36.6, 19, 42.6, 18], ink, 1.4);
  curve(g, 29.6, 29, 35, 34, 41.6, 28.6, ink, 1); face(g, [33, 33, 38, 33, 37, 39, 35.5, 40.6, 34, 39], '#22222c'); dot(g, 17, 27, 1.4, gold);
}, null, function (g, S) {
  face(g, [-7, -5, -3, -8, 4, -8, 9, -11, 8, -6, 4, -3, -3, -3], gold); line(g, [-2, -8, 2, -8], '#a8803c', 0.7); dot(g, 0.6, -9.6, 1.1, gold); curve(g, -7, -5, -10, -7, -8, -9, ink, 1.6); curve(g, -7, -5, -10, -7, -8, -9, gold, 0.8);
  curve(g, 9, -12, 11, -17, 7, -20, '#bfe8ff', 1.1);
  if (S.pose === 'atk' || S.wa) { curve(g, 7, -20, 3, -24, 7, -28, '#bfe8ff', 1.3); star(g, 6, -30, 2, yellow); }
}, function (g, S) { chest(g, '#6ac4ff'); face(g, [22, 44, 42, 44, 42, 47, 22, 47], red); if (!S.wa) { line(g, [22, 40, 25, 40], gold, 2); line(g, [39, 40, 42, 40], gold, 2); } });

hero('olaf', function (g, S) {
  line(g, [29, 8, 27, 1.6], ink, 1.6); line(g, [29, 8, 27, 1.6], brown, 0.8); line(g, [32, 7.6, 32.6, 1], ink, 1.6); line(g, [32, 7.6, 32.6, 1], brown, 0.8); line(g, [35, 8, 38, 2.6], ink, 1.6); line(g, [35, 8, 38, 2.6], brown, 0.8);
  oval(g, 31, 20, 13, 14.6, '#f4f8ff'); dot(g, 29.6, 19, 2.2, white); dot(g, 30, 19.4, 1.2, ink); dot(g, 38, 19, 2.2, white); dot(g, 38.4, 19.4, 1.2, ink); line(g, [27, 15, 31.6, 15.6], brown, 1); line(g, [36, 15.6, 40.6, 15], brown, 1);
  face(g, [34, 22.6, 46, 24.6, 34, 26.6], orange); oval(g, 34, 30.6, 5.6, 3, '#3a3a48'); face(g, [31, 28.6, 37, 28.6, 37, 30.6, 31, 30.6], white);
  if (S.wa) { oval(g, 31, -0.4, 9, 3, '#c9d2e4'); dot(g, 26, 4.6, 0.8, white); dot(g, 31, 5.6, 0.8, white); dot(g, 36, 4.6, 0.8, white); }
}, null, function (g, S) {
  line(g, [0, 3, 1, -10], ink, 1.8); line(g, [0, 3, 1, -10], brown, 0.9); line(g, [1, -10, -2, -14], brown, 0.9); line(g, [1, -10, 3.6, -14.6], brown, 0.9); line(g, [0.6, -5, -2.6, -8], brown, 0.9);
  if (S.pose === 'atk' || S.wa) { face(g, [-8, -16, -5, -19, -2, -16, -5, -12], pink); dot(g, 6, -19, 1, white); dot(g, 8, -14, 0.8, white); }
}, function (g) { chest(g, '#f4f8ff'); dot(g, 32, 40.6, 1.3, '#3a3a48'); dot(g, 32, 44.6, 1.3, '#3a3a48'); });

hero('grogu', function (g) {
  face(g, [18, 20, 2, 15, 5, 21, 18, 26], '#7ac45a'); face(g, [44, 20, 60, 15, 57, 21, 44, 26], '#7ac45a'); line(g, [16, 22, 7, 18.6], pink, 1.2); line(g, [46, 22, 55, 18.6], pink, 1.2);
  oval(g, 31, 21, 14, 12.6, '#7ac45a'); line(g, [24, 13, 28, 12], '#5aa04a', 0.6); line(g, [34, 12, 38, 13], '#5aa04a', 0.6); line(g, [27, 15, 35, 15], '#5aa04a', 0.6);
  dot(g, 29.6, 22.6, 3.6, ink); dot(g, 28.6, 21.6, 1, white); dot(g, 39.4, 22.6, 3.6, ink); dot(g, 38.4, 21.6, 1, white); dot(g, 34.5, 26.4, 0.6, '#3f6a3a'); curve(g, 32, 29.6, 34.5, 30.6, 37, 29.6, '#3f6a3a', 0.8);
}, null, function (g, S) {
  oval(g, 0, -3, 2.6, 2.6, '#7ac45a'); line(g, [-1.6, -5, -2.6, -8], ink, 1.8); line(g, [-1.6, -5, -2.6, -8], '#7ac45a', 0.9); line(g, [0, -5.6, 0, -9], ink, 1.8); line(g, [0, -5.6, 0, -9], '#7ac45a', 0.9); line(g, [1.6, -5, 2.6, -8], ink, 1.8); line(g, [1.6, -5, 2.6, -8], '#7ac45a', 0.9);
  if (S.pose === 'atk' || S.wa) { dot(g, 0, -17, 3, ink); dot(g, 0, -17, 2.2, silver); dot(g, -0.8, -17.8, 0.7, white); curve(g, -4, -12, 0, -10.6, 4, -12, '#bfe8ff', 0.8); }
}, function (g) { chest(g, '#c8a878'); face(g, [24, 36.6, 40, 36.6, 38, 41, 26, 41], '#e8d8b8'); line(g, [32, 41, 32, 47], '#8a6a4a', 0.7); });


hero('harry', function (g, S) {
  face(g, [15, 21, 14, 10, 19, 12, 21, 5, 26, 9, 31, 4, 36, 9, 41, 5, 43, 12, 48, 10, 47, 21, 41, 15, 36, 17, 31, 14, 26, 17, 21, 15], black);
  line(g, [37, 14.6, 35.6, 16.6, 37.6, 17.4, 36.2, 19.6], '#c8322c', 0.9);
  dot(g, 30.4, 24.4, 3.2, ink); dot(g, 30.4, 24.4, 2.4, '#f4f8ffbb'); dot(g, 39, 24.4, 3.2, ink); dot(g, 39, 24.4, 2.4, '#f4f8ffbb'); dot(g, 30.6, 24.6, 0.9, '#3f8a4a'); dot(g, 39.2, 24.6, 0.9, '#3f8a4a'); line(g, [33.6, 24.4, 35.8, 24.4], ink, 0.8);
  if (S.wa) { face(g, [50, 12, 53, 4, 54, 9, 57, 6, 56, 13, 58, 18, 52, 19], '#d8f6ffcc'); line(g, [53, 5, 51, 1], '#d8f6ff', 0.8); line(g, [56.6, 6.6, 58.6, 2], '#d8f6ff', 0.8); }
}, null, function (g, S) {
  line(g, [0, 4, 2, -16], ink, 2.2); line(g, [0, 4, 2, -16], '#7a4a2c', 1.1);
  if (S.pose === 'atk' || S.wa) { dot(g, 2.2, -18, 3, '#ff7a6a66'); dot(g, 2.2, -18, 1.3, cream); line(g, [2.2, -18, 8, -26], '#ff7a6a', 1); }
  else dot(g, 2.2, -17.6, 1, cream);
}, function (g) { chest(g, '#22222c'); face(g, [23, 36.6, 41, 36.6, 41.6, 41, 22.4, 41], '#c8322c'); line(g, [26, 36.8, 26, 40.8], '#f2c84a', 1.6); line(g, [32, 36.8, 32, 40.8], '#f2c84a', 1.6); line(g, [38, 36.8, 38, 40.8], '#f2c84a', 1.6); face(g, [25, 41, 29.4, 41, 28.6, 47, 25, 47], '#c8322c'); });

hero('hermione', function (g) {
  face(g, [12, 40, 13, 14, 20, 6, 31, 4, 42, 6, 49, 14, 50, 40, 45, 37, 45, 20, 41, 14, 31, 13, 22, 14.6, 20, 38, 16, 36], '#8a5a34');
  dot(g, 13.6, 22, 2.4, '#8a5a34'); dot(g, 12.6, 30, 2.4, '#8a5a34'); dot(g, 49.4, 22, 2.4, '#8a5a34'); dot(g, 50, 30, 2.4, '#8a5a34'); face(g, [22, 13.6, 27, 19, 32, 14, 37, 18, 41, 13.6], '#8a5a34');
}, null, function (g, S) {
  face(g, [-7, -11, 3, -11, 3, 0, -7, 0], '#7a2a2a'); line(g, [-6, -9.6, -6, -1.4], cream, 1.2); line(g, [-4, -7, 1, -7], gold, 0.7); line(g, [-4, -4.6, 1, -4.6], gold, 0.6);
  line(g, [4, 2, 7, -17], ink, 2); line(g, [4, 2, 7, -17], '#a87a4a', 1); dot(g, 7.2, -18, 0.9, cream);
  if (S.pose === 'atk' || S.wa) { curve(g, 2, -22, 7, -28, 11, -22, ink, 1.8); curve(g, 2, -22, 7, -28, 11, -22, white, 1); line(g, [6.6, -26, 6, -21], grey, 0.5); dot(g, 3, -19, 0.6, cream); }
}, function (g) { chest(g, '#22222c'); face(g, [23, 36.6, 41, 36.6, 41.6, 41, 22.4, 41], '#c8322c'); line(g, [27, 36.8, 27, 40.8], '#f2c84a', 1.6); line(g, [33, 36.8, 33, 40.8], '#f2c84a', 1.6); line(g, [39, 36.8, 39, 40.8], '#f2c84a', 1.6); });

hero('dumbledore', function (g, S) {
  face(g, [15, 34, 16, 14, 22, 15, 20.6, 34], '#eef0f4'); face(g, [42, 15, 46, 14, 47, 34, 42, 34], '#eef0f4');
  face(g, [16, 14, 20, 9, 30, 1.6, 40, 5, 46, 14], '#7a5ad8'); star(g, 27, 9, 1.6, gold); star(g, 37, 10, 1.3, gold); line(g, [16, 14, 46, 14], '#5a3a8a', 1.4);
  face(g, [26, 29, 44, 29, 44, 38, 40, 46, 35, 41, 30, 46, 27, 38], '#eef0f4'); line(g, [35, 33, 35, 41], silver, 0.6); line(g, [31, 33, 30.6, 44], silver, 0.5); line(g, [39, 33, 39.6, 44], silver, 0.5);
  curve(g, 27.6, 25.4, 30.4, 27.6, 33.2, 25.4, gold, 0.9); curve(g, 36.2, 25.4, 39, 27.6, 41.8, 25.4, gold, 0.9);
  if (S.wa) { flame(g, 52, 12, 0.5, orange, yellow); flame(g, 10, 14, 0.5, orange, yellow); }
}, null, function (g, S) {
  line(g, [0, 5, 1, -19], ink, 2.4); line(g, [0, 5, 1, -19], '#d8c8a8', 1.2); dot(g, 0.4, -4, 1.2, '#d8c8a8'); dot(g, 0.7, -11, 1.2, '#d8c8a8');
  if (S.pose === 'atk' || S.wa) flame(g, 1, -21, 0.7, orange, yellow); else dot(g, 1, -20, 1, cream);
}, function (g) { chest(g, '#7a5ad8'); star(g, 26, 43, 1.4, gold); star(g, 38, 44, 1.2, gold); line(g, [22, 46.4, 42, 46.4], gold, 1); });


hero('joker', function (g) {
  oval(g, 32, 22, 12.6, 12, '#f4f0e8');
  face(g, [15, 21, 14, 10, 19, 11, 21, 4.6, 26, 8, 31, 3.6, 36, 8, 41, 4.6, 43, 11, 48, 10, 47, 21, 41, 15, 31, 13, 21, 15], '#3f8a4a');
  dot(g, 30.4, 23.6, 1.5, ink); dot(g, 39, 23.6, 1.5, ink); line(g, [27, 20, 33, 21.6], '#3f8a4a', 1.2); line(g, [36.6, 21.6, 42.6, 20], '#3f8a4a', 1.2);
  curve(g, 27, 28.6, 35, 36, 43.6, 28, '#c8322c', 2.2); curve(g, 29, 29.6, 35, 33.6, 41.6, 29, white, 0.9);
}, null, function (g, S) {
  face(g, [-3, -3, 3, -3, 3, -13, -3, -13], white); dot(g, 0, -10, 1.1, '#7a4fa8'); dot(g, 0, -6.6, 1.1, '#3f8a4a'); line(g, [-2, -8.4, 2, -8.4], red, 0.6);
  if (S.pose === 'atk' || S.wa) { curve(g, -6, -14, -9, -19, -5, -23, '#7ac45a', 1.3); curve(g, 5, -15, 9, -20, 5, -25, '#7ac45a', 1.3); }
}, function (g, S) { chest(g, '#7a4fa8'); face(g, [28, 38, 36, 38, 32, 44], '#3f8a4a'); line(g, [32, 39, 32, 43], '#e8862a', 1.2); dot(g, 26, 41.6, 2, pink); dot(g, 26, 41.6, 0.8, yellow); if (S.wa) { dot(g, 22, 38, 1.6, '#7ac45a99'); dot(g, 20, 34, 2, '#7ac45a66'); } });

hero('snape', function (g, S) {
  face(g, [14, 35, 15, 12, 22, 6, 31, 5, 40, 6, 47, 12, 48, 35, 44, 35, 45, 20, 40, 15, 33, 13, 31, 20, 29, 13, 22, 15, 20.6, 35], black);
  line(g, [27, 21.4, 33, 22.8], ink, 1.1); line(g, [36.6, 22.8, 42.6, 21.4], ink, 1.1); line(g, [33, 31.6, 39, 31.2], ink, 0.8);
  if (S.wa) { face(g, [51, 14, 53, 7, 55, 11, 57.6, 8, 57, 14, 58, 19, 52, 20], '#d8f6ffcc'); dot(g, 53.6, 13.6, 0.5, '#5a8ab8'); }
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  line(g, [3, 3, 5, -16], ink, 2); line(g, [3, 3, 5, -16], '#3a3a48', 1);
  face(g, [-7, -3, -7, -8, -5.6, -9, -5.6, -12, -2.4, -12, -2.4, -9, -1, -8, -1, -3], '#bfe8ff'); face(g, [-6.4, -3.6, -6.4, -6.6, -1.6, -6.6, -1.6, -3.6], S.pose === 'atk' || S.wa ? '#7ac45a' : '#7a4fa8'); line(g, [-5.6, -12.6, -2.4, -12.6], brown, 1.4);
  if (S.pose === 'atk' || S.wa) { dot(g, 5.2, -17.6, 2.6, '#d8f6ff77'); dot(g, 5.2, -17.6, 1.1, white); }
}, function (g) { chest(g, '#16161e'); for (var i = 0; i < 4; i++) dot(g, 32, 39.4 + i * 2.2, 0.6, '#4a4a58'); face(g, [29, 37, 35, 37, 34, 39, 30, 39], white); });

hero('sauron', function (g, S) {
  face(g, [16, 34, 15, 14, 18, 1.6, 22, 11, 26, 2.6, 29, 10, 31, 1, 33, 10, 36, 2.6, 40, 11, 44, 1.6, 47, 14, 46, 34, 40, 30, 37, 36, 31, 30, 25, 36, 22, 30], '#3a3a48');
  face(g, [25, 21, 33, 23.6, 32, 27, 26, 25], S.wa ? yellow : orange); face(g, [37, 23.6, 45, 21, 44, 25, 38, 27], S.wa ? yellow : orange); line(g, [35, 12, 35, 30], ink, 0.9);
  if (S.wa) { oval(g, 52, 7, 5, 3.2, orange); oval(g, 52, 7, 1.1, 2.8, ink); }
}, function (g) { cape(g, '#16161e'); }, function (g, S) {
  line(g, [0, 9, 0, -22], ink, 3.4); line(g, [0, 9, 0, -22], '#3a3a48', 2); oval(g, 0, -27, 5, 6.6, '#4a4a58');
  for (var i = -1; i <= 1; i++) { face(g, [-5, -27 + i * 4, -9, -27.6 + i * 4, -5, -29 + i * 4], '#4a4a58'); face(g, [5, -27 + i * 4, 9, -27.6 + i * 4, 5, -29 + i * 4], '#4a4a58'); }
  dot(g, 0, 1, 2, ink); dot(g, 0, 1, 1.4, gold); dot(g, 0, 1, 0.7, '#3a3a48');
  if (S.pose === 'atk' || S.wa) { dot(g, 0, 1, 3.4, '#ffb03a55'); line(g, [-6, -34, -8, -37], orange, 1); line(g, [6, -34, 8, -37], orange, 1); }
}, function (g) { chest(g, '#3a3a48'); line(g, [22, 41, 42, 41], '#22222c', 0.9); line(g, [22, 44, 42, 44], '#22222c', 0.9); face(g, [29, 38, 35, 38, 32, 43], '#22222c'); });
})();

;document.getElementById('firstLight').parts++;
