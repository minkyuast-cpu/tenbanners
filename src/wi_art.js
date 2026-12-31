// 전민 2.17.0 「위인」 모습: 옷차림 이름에 wi=<id>(,wa=1) 를 달고, 사람 그림(DS.artHuman)에 머리쓰개 · 수염 · 등 뒤 · 손에 든 것을 얹는다.
//   표의 look 칸: head(art2 머리 이름) · hat(HAT) · beard(BEARD) · hair · pal · back(BACK) · prop(PROP) · patch · monkey · sx
//   각성(wa=1)한 위인은 머리 뒤에 금빛 테가 돈다. 픽셀 그림(옛 그림 설정)에는 덧그리지 않는다 (옷 빛깔만 병과 그대로).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WI || {};
function okId(id) { return typeof id === 'string' && Object.prototype.hasOwnProperty.call(W, id); }
function addWi(name, id, wa) { if (typeof name !== 'string' || !okId(id) || name.indexOf('wi=') >= 0) return name; return name + (name.indexOf('#') >= 0 ? ',' : '#') + 'wi=' + id + (wa ? ',wa=1' : ''); }
DS.wiDressAdd = addWi;
// ── 옷차림 이름 ──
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

// ── 그림 ──
var T = DS.artTools; if (!T || !DS.artHuman) return;
var part = T.part, E = T.E, line = T.line, curve = T.curve, dot = T.dot, css = T.css, mute = T.mute, lt = T.lt, sh1 = T.sh1;
function mx(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
var NONW = { cape: 1, scarf: 1, beads: 1, shield: 1, mwing: 1, mwing2: 1, gaunt: 1, wraps: 1 };
var HATHEAD = { gcrest: 'helm', screst: 'helm', whelm: 'plume', slick: 'bald', bob: 'bald' };
var REPL = { fan: 1, lamp: 1, book: 1 };      // 손의 무기 대신 든다
function el(x, y, rx, ry, a) { return function (g) { E(g, x, y, rx, ry, a); }; }
var BLACK = '#26222c';
// 머리쓰개 (머리 좌표: 얼굴 가운데 31,24.5 · 정수리 9.4)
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
// 수염 (턱 31~38 · 입 37,31.7)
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
// 등 뒤 (윗몸 좌표)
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
// 손에 든 것 (윗몸 좌표 · 손 자리 S._hand)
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
// 바깥 틀 (art2 human 과 같은 자리 · 같은 기울기)
function frame(S) {
  var pose = S.pose || '', age = S.age || '', child = age === 'child';
  return { bs: child ? 0.74 : age === 'teen' ? 0.9 : 1, hs: child ? 0.92 : age === 'teen' ? 0.96 : 1, bend: S.bend != null ? S.bend : age === 'elder' ? 0.15 : 0,
    lean: pose === 'atk' ? 0.12 : pose === 'hit' ? -0.17 : pose === 'cast' ? -0.05 : 0, dx: pose === 'hit' ? -1.6 : pose === 'atk' ? 1.2 : 0, pose: pose };
}
function upperT(g, F) { g.translate(32 + F.dx, 61.5); g.scale(F.bs, F.bs); g.translate(-32, -61.5); g.translate(31, 51); g.rotate(F.lean + F.bend); g.translate(-31, -51); }
function headT(g, F) { upperT(g, F); g.translate(31, 37); if (F.bend) g.translate(1.2, 1.4); g.rotate((F.pose === 'hit' ? -0.12 : F.pose === 'atk' ? 0.06 : F.bend * 0.4) + (F.nod || 0)); g.scale(F.hs / F.bs, F.hs / F.bs); g.translate(-31, -37); }
// 머리 장식이 눈 위에 새 눈을 덧그리지 않도록 기본 얼굴에 모양을 넘긴다.
// 두 눈이 다르면 [가까운 눈, 먼 눈]. 가면에 그린 눈은 'mask'로 밑그림만 생략한다.
var eyeStyles = Object.create(null);
function eyes(id, base, awake) {
  eyeStyles[id] = [base, awake === undefined ? base : awake];
}
// 안경테는 시선이 움직여도 얼굴에 고정한다.
function glasses(g, rim, glass, square, shine) {
  g.save();
  line(g, [22, 23, 29.6, 25.4], rim, .7);
  line(g, [35.8, 25.5, 37.6, 25.5], rim, .8);
  g.strokeStyle = rim; g.fillStyle = glass; g.lineWidth = .85;
  for (var i = 0; i < 2; i++) {
    var x = i ? 40.2 : 32.8, y = i ? 25.9 : 26.1, r = i ? 2.95 : 3.45;
    g.beginPath();
    if (square) T.RR(g, x - r, y - 3.5, r * 2, 7, .65);
    else E(g, x, y, r, 3.65);
    g.fill(); g.stroke();
    if (shine) line(g, [x - r * .59, y - 1.85, x - r * .23, y - 2.44], shine, .65);
    g.strokeStyle = rim; g.lineWidth = .85;
  }
  g.restore();
}
DS.WI_ART = { eyes: eyes, glasses: glasses, HAT: HAT, BACK: BACK, PROP: PROP, FACE: FACE, FRONT: FRONT, REPL: REPL, NONW: NONW, HATHEAD: HATHEAD, band: band, el: el, BLACK: BLACK };      // 2.18: 다른 파일이 그림을 더한다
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
  var pair = eyeStyles[S.wi];
  if (pair) S2.eyeStyle = pair[S.wa ? 1 : 0];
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
  // 뒤: 각성의 금빛 테 · 등 뒤의 것
  if (S.wa) { g.save(); headT(g, F); g.lineWidth = 1.5; g.strokeStyle = 'rgba(240,200,96,.9)'; g.beginPath(); E(g, 31, 22.6, 16.4, 15.6); g.stroke(); g.lineWidth = 0.6; g.strokeStyle = 'rgba(255,246,208,.8)'; g.beginPath(); E(g, 31, 22.6, 14.8, 14); g.stroke(); g.restore(); }
  if (BACK[L.back]) { g.save(); upperT(g, F); BACK[L.back](g, S2); g.restore(); }
  H0.call(this, g, S2);
  S._hand = S2._hand; S._ang = S2._ang; S._wd = S2._wd; S.C = S2.C; S._fist = S2._fist;
  if (FRONT[L.front]) { g.save(); upperT(g, F); FRONT[L.front](g, S2); g.restore(); }      // 2.18: 윗몸 앞 (깃 · 무늬)
  // 앞: 손에 든 것 · 수염 · 머리쓰개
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
