



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var AT = DS.artTools;
DS.ROOM_PROPS = ['rp_camp', 'rp_cart', 'rp_pole', 'rp_crates', 'rp_tent', 'rp_icetent', 'rp_bones', 'rp_armor', 'rp_boat', 'rp_urn', 'rp_lantern', 'rp_well'];

DS.ROOM_THEME = {
  grass: ['camp', 'cart', 'tent', 'well'], meadow: ['camp', 'cart', 'tent', 'well'], highland: ['camp', 'tent', 'pole', 'well'], canyon: ['bones', 'tent', 'camp', 'cart'],
  coast: ['boat', 'crates', 'camp', 'pole'], lake: ['boat', 'camp', 'tent', 'crates'], desert: ['bones', 'urn', 'well', 'tent'],
  snow: ['icetent', 'cart', 'pole', 'crates'], volcano: ['armor', 'bones', 'pole', 'camp'], lava: ['armor', 'bones', 'cart', 'pole'], war: ['armor', 'tent', 'cart', 'pole'], blood: ['armor', 'bones', 'pole', 'cart'],
  ruins: ['urn', 'pole', 'camp', 'lantern'], tomb: ['urn', 'lantern', 'bones', 'crates'], palace: ['urn', 'lantern', 'crates', 'pole'],
  styx: ['lantern', 'boat', 'bones', 'camp'], nether: ['lantern', 'bones', 'armor', 'pole'], rot: ['bones', 'cart', 'well', 'lantern'], plague: ['lantern', 'cart', 'well', 'crates'], sky: ['pole', 'lantern', 'crates', 'camp']
};
DS.ROOM_GROUND = '._di';      // 소품을 놓는 맨땅: 풀밭 · 돌바닥 · 모래 · 눈 (숲 · 언덕 · 늪 · 물 · 길에는 놓지 않는다: 가리거나 어색하다)


DS.scnProps = function (g, posts, units, seed, theme) {
  var out = [], H = g.length, W = g[0].length, r = DS.rng ? DS.rng(seed * 77 + 5) : Math.random, used = {};
  var kinds = (DS.ROOM_THEME[theme] || ['camp', 'cart', 'pole', 'crates']).slice(), bag = [];
  if (!posts || posts.length < 2) return out;
  var rows = posts.map(function (p) { return p[1]; }).sort(function (a, b) { return b - a; });      // 아래(큰 줄)부터
  for (var i = 0; i < rows.length - 1; i++) {
    var y0 = rows[i + 1] + 2, y1 = rows[i] - 2, side = (i + (seed % 2)) % 2 ? 1 : -1, spot = null, tries = 0;
    if (y1 < y0) continue;
    while (!spot && tries++ < 60) {
      if (tries === 31) side = -side;      // 이쪽 벽에 맨땅이 없으면 맞은편 벽에서 찾는다
      var y = y0 + Math.floor(r() * (y1 - y0 + 1)), x = side > 0 ? W - 2 - Math.floor(r() * 3) : 1 + Math.floor(r() * 3);
      if (y < 3 || y > H - 4 || Math.abs(x - 6) < 3 || DS.ROOM_GROUND.indexOf(g[y][x]) < 0 || used[x + ',' + y]) continue;
      if (units.some(function (u) { return Math.abs(u.x - x) <= 1 && Math.abs(u.y - y) <= 1; })) continue;
      spot = [x, y];
    }
    if (!spot) continue;
    used[spot[0] + ',' + spot[1]] = 1;
    if (!bag.length) bag = kinds.slice();      // 다 쓰면 다시 채운다
    var pick = bag.splice(Math.floor(r() * bag.length), 1)[0];
    out.push({ x: spot[0], y: spot[1], sprite: 'rp_' + pick, flip: side < 0, still: 1 });
  }
  return out;
};
if (!AT || !AT.part) return;
var part = AT.part, m = AT.mute, E = AT.E, RR = AT.RR, poly = AT.poly, line = AT.line, curve = AT.curve, dot = AT.dot, css = AT.css, sh1 = AT.sh1, lt = AT.lt;
var WOOD = '#8a5a30', DARK = '#5a3a1e', STONE = '#8f8f9a', IRON = '#6a6a78', CLOTH = '#c8b89a', ASH = '#3a3238';

function camp(g) {
  part(g, function (g) { E(g, 32, 57, 15, 4.6); }, m(ASH), { sd: 0.6, hl: 0 });
  [[18, 57], [23, 60], [31, 61.4], [40, 60.4], [46, 57], [43, 53.6], [34, 52.4], [24, 53.4]].forEach(function (q, i) { part(g, function (g) { E(g, q[0], q[1], 3.4 + (i % 2) * 0.6, 2.4); }, m(i % 3 ? STONE : '#a8a8b2'), { sd: 0.9, hl: 0.8 }); });
  part(g, function (g) { poly(g, [22, 55, 40, 50, 41.4, 52.4, 23.4, 57.4]); }, m('#3a2a22'), { sd: 0.8 });
  part(g, function (g) { poly(g, [26, 50, 43, 56, 42, 58.4, 25, 52.4]); }, m('#4a342a'), { sd: 0.8 });
  dot(g, 31, 54, 1.2, css(m('#ff8a3c'), 0.85)); dot(g, 35, 55.2, 0.8, css(m('#ffd27a'), 0.8));
  curve(g, 32, 49, 28, 42, 33, 36, css(m('#d8d8e0'), 0.5), 1.3); curve(g, 33, 36, 37, 30, 34, 24, css(m('#d8d8e0'), 0.32), 1.1);
}

function cart(g) {
  g.save(); g.translate(32, 50); g.rotate(-0.16); g.translate(-32, -50);
  part(g, function (g) { poly(g, [13, 38, 49, 38, 46, 52, 16, 52]); }, m(WOOD), { sd: 2.4, hl: 1 });
  [[22, 38, 22.6, 52], [31, 38, 31, 52], [40, 38, 39.4, 52]].forEach(function (q) { line(g, q, css(sh1(m(WOOD))), 0.9); });
  part(g, function (g) { RR(g, 12, 36, 38, 3, 1); }, m(DARK), { sd: 0.6 });
  line(g, [49, 44, 60, 40], css(m(DARK)), 2.2); line(g, [56, 41.6, 59, 36], css(m(DARK)), 1.6);
  g.restore();
  part(g, function (g) { E(g, 22, 55, 7.4, 7.4); }, m(DARK), { sd: 1.4, hl: 0.6 }); part(g, function (g) { E(g, 22, 55, 4.6, 4.6); }, m('#3a2a1c'), { sd: 0, hl: 0 });
  [[22, 48.4, 22, 61.6], [15.4, 55, 28.6, 55], [17.4, 50.4, 26.6, 59.6], [26.6, 50.4, 17.4, 59.6]].forEach(function (q) { line(g, q, css(m(WOOD)), 1); });
  dot(g, 22, 55, 1.5, css(m(IRON)));
  part(g, function (g) { E(g, 46, 60, 8, 2.6); }, m(DARK), { sd: 1, hl: 0.5 }); part(g, function (g) { E(g, 46, 60, 5, 1.5); }, m('#3a2a1c'), { sd: 0, hl: 0 });      // 빠져 누운 바퀴
}

function pole(g) {
  part(g, function (g) { E(g, 30, 60, 8, 2.8); }, m(STONE), { sd: 1, hl: 0.6 });
  part(g, function (g) { E(g, 25.6, 58.6, 3.4, 2.4); }, m('#a8a8b2'), { sd: 0.9, hl: 0.8 }); part(g, function (g) { E(g, 34.6, 59, 3.6, 2.4); }, m(STONE), { sd: 0.9, hl: 0.8 });
  line(g, [30, 59, 30, 9], css(m(DARK)), 3.2); line(g, [30, 59, 30, 9], css(m(WOOD)), 1.8);
  dot(g, 30, 8.4, 2.2, css(m('#d8b04a')));
  part(g, function (g) { g.moveTo(31, 12); g.quadraticCurveTo(42, 10, 52, 14); g.lineTo(48, 18); g.lineTo(53, 22); g.lineTo(47, 25); g.lineTo(50, 30); g.quadraticCurveTo(40, 27, 31, 30); g.closePath(); }, m(CLOTH), { sd: 2, hl: 1 });
  curve(g, 33, 17, 41, 15.4, 47, 17.6, css(sh1(m(CLOTH))), 0.8); curve(g, 33, 24, 40, 22.6, 46, 24.6, css(sh1(m(CLOTH))), 0.8);
}

function crates(g) {
  part(g, function (g) { RR(g, 10, 42, 22, 19, 1.6); }, m(WOOD), { sd: 2.4, hl: 1 });
  line(g, [10, 48, 32, 48], css(sh1(m(WOOD))), 0.9); line(g, [10, 55, 32, 55], css(sh1(m(WOOD))), 0.9); line(g, [12, 43, 30, 60], css(m(DARK)), 1.4);
  part(g, function (g) { RR(g, 15, 26, 19, 17, 1.6); }, lt(m(WOOD), 0.12), { sd: 2.2, hl: 1 });
  line(g, [15, 32, 34, 32], css(sh1(m(WOOD))), 0.9); line(g, [15, 38, 34, 38], css(sh1(m(WOOD))), 0.9); line(g, [32, 27, 17, 42], css(m(DARK)), 1.3);
  part(g, function (g) { g.moveTo(37, 40); g.quadraticCurveTo(46, 37, 55, 40); g.quadraticCurveTo(58, 50, 55, 61); g.quadraticCurveTo(46, 63.4, 37, 61); g.quadraticCurveTo(34, 50, 37, 40); g.closePath(); }, m('#7a5230'), { sd: 2.6, hl: 1.2 });
  curve(g, 35.6, 45, 46, 47.4, 56.4, 45, css(m(IRON)), 1.6); curve(g, 35.6, 56, 46, 58.4, 56.4, 56, css(m(IRON)), 1.6);
  part(g, function (g) { E(g, 46, 40, 9, 2.4); }, m(DARK), { sd: 0.4, hl: 0 });
}


function tent(g, ice) {
  var c = m(ice ? '#bcd3e2' : '#b79f7a'), d = m(ice ? '#8fb0c6' : '#8a7452'), wh = m('#f4fbff');
  line(g, [27.6, 13, 36, 27], css(m(DARK)), 1.8); line(g, [36.4, 13, 28, 27], css(m(DARK)), 1.8);
  line(g, [19, 44, 7, 60], css(m(DARK)), 0.9); line(g, [45, 44, 57, 60], css(m(DARK)), 0.9);
  part(g, function (g) { poly(g, [32, 20, 54, 60, 10, 60]); }, c, { sd: 3, hl: 1.2 });
  part(g, function (g) { poly(g, [32, 31, 39, 60, 25, 60]); }, m('#2a2228'), { sd: 0, hl: 0 });
  part(g, function (g) { poly(g, [32, 31, 25, 60, 20.6, 60, 30, 35]); }, d, { sd: 0.8, hl: 0.4 });
  if (!ice) { part(g, function (g) { RR(g, 41, 46, 6, 6, 1); }, lt(c, 0.16), { sd: 0.5, hl: 0 }); line(g, [41, 46, 47, 52], css(sh1(c)), 0.7); }
  dot(g, 7, 60.4, 1.3, css(m(DARK))); dot(g, 57, 60.4, 1.3, css(m(DARK)));
  if (ice) {
    part(g, function (g) { poly(g, [32, 19, 40, 33, 36.4, 30.6, 33.6, 34.6, 30, 30.6, 27, 34, 24, 33]); }, wh, { sd: 0.8, hl: 0 });
    [[14, 60], [20, 60], [44, 60], [50, 60]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 1.6, 56, q[0] + 1.6, 56, q[0], 61]); }, m('#dff1fb'), { sd: 0.3, hl: 0, ln: 0.4 }); });
    part(g, function (g) { E(g, 32, 61, 23, 2.2); }, wh, { sd: 0.6, hl: 0 });
  }
}

function bones(g) {
  var b = m('#e6dcc2'), s = m('#a89c7c');
  curve(g, 10, 53, 30, 45, 50, 51, css(s), 3.4); curve(g, 10, 53, 30, 45, 50, 51, css(b), 2);
  [[17, 51, 14, 29, 25, 27], [25, 49, 23.6, 25, 34, 24], [33, 48.4, 33, 26, 42.6, 26], [41, 49.4, 42.4, 31, 49.6, 32]].forEach(function (q) { curve(g, q[0], q[1], q[2], q[3], q[4], q[5], css(s), 3.2); curve(g, q[0], q[1], q[2], q[3], q[4], q[5], css(b), 1.8); });
  curve(g, 55.6, 52, 61.4, 47, 59.6, 41, css(s), 3); curve(g, 55.6, 52, 61.4, 47, 59.6, 41, css(b), 1.7);
  part(g, function (g) { E(g, 52, 56, 6.4, 5); }, b, { sd: 1.3, hl: 0.8 });
  dot(g, 50, 55.2, 1.5, css(m('#2a2228'))); dot(g, 54.6, 55, 1.2, css(m('#2a2228'))); line(g, [49.4, 59, 54.4, 59.2], css(s), 0.8);
  line(g, [8, 60.6, 16, 58.6], css(s), 2.6); line(g, [8, 60.6, 16, 58.6], css(b), 1.4);
}

function armor(g) {
  var st = m('#4c4852'), sc = m('#2a262c'), hot = m('#d0602e'), steel = m('#9a9aa8');
  line(g, [45, 60, 49, 16], css(m(DARK)), 1.8); part(g, function (g) { poly(g, [49.4, 9, 46, 19, 52, 19.6]); }, steel, { sd: 0.8, hl: 0.8 });
  line(g, [24, 60, 24, 30], css(m(DARK)), 2.6); line(g, [13, 36, 35, 36], css(m(DARK)), 2.4);
  part(g, function (g) { g.moveTo(14.6, 34); g.quadraticCurveTo(24, 30.6, 33.4, 34); g.lineTo(31.4, 50); g.quadraticCurveTo(24, 53.4, 16.6, 50); g.closePath(); }, st, { sd: 2.6, hl: 0.8 });
  part(g, function (g) { E(g, 21, 44, 3.6, 4.6, 0.3); }, sc, { sd: 0, hl: 0 }); line(g, [26, 37, 28.4, 43, 26.6, 48], css(sc), 0.8);
  dot(g, 27.6, 40, 0.9, css(hot, 0.9)); dot(g, 19, 47.4, 0.7, css(hot, 0.8));
  part(g, function (g) { g.moveTo(17, 30); g.quadraticCurveTo(17.6, 18.6, 24.6, 18.6); g.quadraticCurveTo(31.6, 19.4, 31, 30); g.closePath(); }, st, { sd: 1.8, hl: 1 });
  line(g, [20, 26, 29, 26], css(sc), 1.5); line(g, [24.6, 18.6, 24.6, 26], css(sc), 0.8);
  part(g, function (g) { E(g, 40, 56, 7.4, 4.8, -0.2); }, m('#5c4a38'), { sd: 1.4, hl: 0.6 }); part(g, function (g) { E(g, 40, 56, 2, 1.4, -0.2); }, steel, { sd: 0.4, hl: 0.6 });
}

function boat(g) {
  var w = m('#7a5634');
  g.save(); g.translate(32, 54); g.rotate(-0.12); g.translate(-32, -54);
  part(g, function (g) { g.moveTo(7, 45); g.quadraticCurveTo(32, 50, 58, 42); g.quadraticCurveTo(53, 60, 32, 60.6); g.quadraticCurveTo(13, 60, 7, 45); g.closePath(); }, w, { sd: 3, hl: 1 });
  curve(g, 10, 50, 32, 54.6, 55, 47.4, css(sh1(w)), 0.9); curve(g, 13.6, 55, 32, 58.4, 51.6, 53, css(sh1(w)), 0.9);
  curve(g, 7, 45, 32, 50, 58, 42, css(m(DARK)), 2.2);
  part(g, function (g) { E(g, 41, 54.4, 3, 2); }, m('#1e1a22'), { sd: 0, hl: 0 });
  g.restore();
  line(g, [15, 61, 39, 31], css(m(DARK)), 2.6); line(g, [15, 61, 39, 31], css(m(WOOD)), 1.5);
  part(g, function (g) { E(g, 41.6, 27.6, 3, 6.4, 0.66); }, m(WOOD), { sd: 1, hl: 0.8 });
}

function urn(g) {
  var c = m('#b0704a'), d = m('#7a4a30');
  part(g, function (g) { g.moveTo(16, 34); g.quadraticCurveTo(7.6, 46, 14, 59); g.quadraticCurveTo(22, 62, 30, 59); g.quadraticCurveTo(36.4, 46, 28, 34); g.closePath(); }, c, { sd: 3, hl: 1.4 });
  part(g, function (g) { RR(g, 15, 28.6, 14, 6, 2); }, d, { sd: 1, hl: 0.6 }); part(g, function (g) { E(g, 22, 29.4, 5.2, 1.5); }, m('#1e1a22'), { sd: 0, hl: 0 });
  curve(g, 11.2, 45, 22, 48, 32.8, 45, css(d), 1.4); curve(g, 11.6, 49, 22, 52, 32.4, 49, css(d), 0.8);
  part(g, function (g) { g.moveTo(38, 44); g.lineTo(42, 48.6); g.lineTo(45, 43); g.lineTo(49, 49.6); g.lineTo(53, 45); g.quadraticCurveTo(57, 53, 53, 60); g.quadraticCurveTo(46, 62.4, 39, 60); g.quadraticCurveTo(35, 52, 38, 44); g.closePath(); }, lt(c, 0.08), { sd: 2.4, hl: 1 });
  curve(g, 37, 53, 46, 55.6, 55.4, 53, css(d), 1.2);
  part(g, function (g) { poly(g, [56, 58, 60.6, 61, 55, 61.6]); }, c, { sd: 0.5, hl: 0 }); part(g, function (g) { poly(g, [33, 60.4, 36, 57.4, 37.4, 61.4]); }, c, { sd: 0.5, hl: 0 });
}

function lantern(g) {
  var s = m('#8c8c96'), s2 = m('#a6a6b0'), moss = m('#5f7a46');
  part(g, function (g) { RR(g, 21, 55, 22, 6.4, 1.4); }, s, { sd: 1.6, hl: 0.8 });
  part(g, function (g) { RR(g, 27.6, 38, 8.8, 18, 1.4); }, s2, { sd: 2, hl: 1 });
  part(g, function (g) { RR(g, 22, 26, 20, 13, 1.6); }, s, { sd: 2.2, hl: 0.8 });
  part(g, function (g) { RR(g, 27.4, 29, 9.2, 7.6, 1); }, m('#1e1a22'), { sd: 0, hl: 0 });
  part(g, function (g) { poly(g, [15, 27, 32, 14.6, 49, 27]); }, s2, { sd: 2, hl: 1 });
  dot(g, 32, 13, 2.6, css(s));
  line(g, [36, 40, 33.6, 47, 35.4, 54], css(sh1(s2)), 0.8);
  dot(g, 24, 55, 2, css(moss, 0.9)); dot(g, 41, 26.6, 1.6, css(moss, 0.9)); dot(g, 19.6, 26.4, 1.3, css(moss, 0.8));
}

function well(g) {
  var s = m(STONE);
  line(g, [18, 50, 18, 20], css(m(DARK)), 2.6); line(g, [46, 50, 46, 20], css(m(DARK)), 2.6);
  line(g, [14, 21, 50, 21], css(m(DARK)), 4); line(g, [14, 21, 50, 21], css(m(WOOD)), 2.4);
  line(g, [32, 22, 32.6, 33], css(m(CLOTH)), 1.1);
  part(g, function (g) { RR(g, 13, 44, 38, 16.6, 5); }, s, { sd: 3, hl: 1.2 });
  [[22, 51, 22, 60], [32, 52, 32, 60.4], [42, 51, 42, 60]].forEach(function (q) { line(g, q, css(sh1(s)), 0.8); }); curve(g, 13.6, 53, 32, 56, 50.4, 53, css(sh1(s)), 0.8);
  part(g, function (g) { E(g, 32, 45, 17.4, 4.6); }, m('#a8a8b2'), { sd: 0.8, hl: 0.8 }); part(g, function (g) { E(g, 32, 45.4, 12.8, 2.8); }, m('#1e1a22'), { sd: 0, hl: 0 });
  part(g, function (g) { poly(g, [52.6, 54, 60.6, 54, 59.2, 61.4, 54, 61.4]); }, m(WOOD), { sd: 1.2, hl: 0.6 }); curve(g, 53, 57.6, 56.6, 58.6, 60.2, 57.6, css(m(IRON)), 1);
}
var P = { rp_camp: camp, rp_cart: cart, rp_pole: pole, rp_crates: crates, rp_tent: function (g) { tent(g, false); }, rp_icetent: function (g) { tent(g, true); }, rp_bones: bones, rp_armor: armor, rp_boat: boat, rp_urn: urn, rp_lantern: lantern, rp_well: well };
var sp0 = DS.artSpec2;
DS.artSpec2 = function (name, palKey, base) {
  if (P[name]) return { lw: 16, draw: function (g, pose, step, mask) { if (mask) return; P[name](g); } };
  return sp0 ? sp0.apply(this, arguments) : null;
};


DS.roomPropsWarm = function (i) {
  i = i | 0;
  if (DS.ART !== 'new' || !DS.spriteCanvas || i >= DS.ROOM_PROPS.length * 2) return;
  try { DS.spriteCanvas(DS.ROOM_PROPS[i >> 1], null, { flip: !!(i & 1), hd: 1 }); } catch (e) {}
  setTimeout(function () { DS.roomPropsWarm(i + 1); }, 160);
};
if (typeof setTimeout === 'function') setTimeout(function () { DS.roomPropsWarm(0); }, 1500);
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var dir=[[1,0],[-1,0],[0,1],[0,-1]];
var words={
  pierce:['관통 · 뒤 한 명','한 발에 둘','화살은 한 발 썼는데 장부엔 둘이네.'],
  hill:['고지 · 사거리 +1','한 칸 더 멀리','발끝은 여기. 화살 끝은 저기.'],
  water:['물 위 · 공격 +25%','물살을 타다','물 만났다는 게 이 맛이지.'],
  cover:['곁에서 엄호','어깨를 맞대고','비 맞을 땐 나도 좀 씌워 줘.'],
  lone:['홀로 · 두 칸 밖','혼자 선 자리','무서워서 그래. 거기서 응원 좀 해 줘.'],
  banner:['깃발 곁으로','같은 깃발 아래','한 뼘만 더 이쪽으로. 그래, 거기야.']
};
function clear(s,u,j) {
  return !s.dz.ally[j] && !(s.kind[j]==='lava' && s.burns(u)) &&
    !s.hz.some(function(h){return h.t>0 && h.side!==u.side && h.y*s.w+h.x===j;});
}
function benefit(s,u,v,x,y) {
  var edge=DS.fpNear(v,x,y), fx=u.fx || {}, land=s.kindAt(x,y), k, other;
  var back=fx.pierce && s.pierceAt(u,x,y,edge,v);
  if(back && !back.unit.veil) { k='pierce'; other=back.unit; }
  else if(u.atkKind==='arrow' && land==='hill' && DS.fpTile(x,y,v)>s.reachAt(u,x,y)-1) k='hill';
  else if(u.passive==='marine' && (land==='ford'||land==='water')) k='water';
  else {
    var close=false, friend, flag;
    for(var i=0;i<s.units.length;i++) {
      var a=s.units[i];
      if(a===u||a.dead||a.side!=='ally'||a.role!=='cmd')continue;
      var dist=DS.fpTile(x,y,a);
      if(dist<=2)close=true;
      if(a.veil)continue;
      if(dist===1 && (fx.cover || a.fx && a.fx.cover) && (!friend || a.hp/a.mhp<friend.hp/friend.mhp)) friend=a;
      if(dist<=2 && (fx.banner || a.fx && a.fx.banner))flag=a;
    }
    if(fx.lone && !close)k='lone';
    else if(friend){ k='cover';other=friend; }
    else if(flag){ k='banner';other=flag; }
  }
  if(!k)return null;
  return {k:k,x:x,y:y,tx:edge.x,ty:edge.y,other:other && other.id,
    bx:other && (back && k==='pierce'?back.x:other.x),by:other && (back && k==='pierce'?back.y:other.y)};
}

DS.footPlan=function(s,u,v) {
  if(!s||s.mode!=='scn'||s.result||s.expRound||!u||u.dead||u.veil||u.role!=='cmd'||u.side!=='ally'||
      !v||v.dead||v.veil||v.side!=='enemy'||u.leash||u.casting||DS.fpBig(u)||!clear(s,u,u.y*s.w+u.x))return null;
  var d=DS.fpDist(u,v);
  if(d<=s.reach(u))return benefit(s,u,v,u.x,u.y);
  var base=u.rng[1]+(u.trP?u.trP.g:0), arrow=u.atkKind==='arrow';
  if(d>base+(arrow?2:1))return null;
  var cost=s.cst[DS.MT[u.mt]], best=null, price=Infinity;
  for(var i=0;i<4;i++) {
    var x=u.x+dir[i][0],y=u.y+dir[i][1],j=y*s.w+x;
    if(!s.pass(u.mt,x,y)||s.occ[j]||!clear(s,u,j)||DS.fpTile(x,y,v)>s.reachAt(u,x,y))continue;

    if(cost[j]>price)continue;
    if(cost[j]<price){best=null;price=cost[j];}
    var p=benefit(s,u,v,x,y);
    if(!p)continue;
    if(!best || (p.k==='pierce' && best.k!=='pierce') || (p.k==='lone' && best.k==='banner') ||
        (p.k==='cover' && best.k==='banner'))best=p;
  }
  return best;
};

function voice(s,u,p){
  if(u.cls==='mar')return p.k==='water'?'악! 물은 제 허리까지만 옵니다!':'악! 장화는 제가 말리겠습니다!';
  if(p.k==='cover'){
    if(!(u.fx && u.fx.cover))return '잠깐만. 네 갑옷 안쪽이 훨씬 조용해.';
    var peer=s.byId[p.other];
    if(peer && peer.hp*2<peer.mhp)return '내 쪽으로 기대. 무거우면 내가 말할게.';
    if(u.cls==='cav')return '붙어. 얘 뒷발만 조심하고.';
  }
  if(p.k==='lone' && u.cls==='cav')return '혼자 가랬더니 말이 뒤를 보네.';
  if(p.k==='banner' && u.fx && u.fx.banner)return '깃대 좀 잡아 줘. 나도 한 대 치게.';
  return words[p.k][2];
}

function record(s,u,v,p,start) {
  var first, back, second;
  for(var i=start;i<s.ev.length;i++) {
    var e=s.ev[i];
    if(e.t==='gearfx' && e.id===u.id && e.k==='pierce' && e.tid===p.other)back=true;
    if(e.t!=='hit'||e.by!==u.id||!(e.v>0))continue;
    if(!first && e.id===v.id)first=e;
    if(back && e.id===p.other){second=e;break;}
  }
  if(!first || (p.k==='pierce' && !second))return;
  if(second)second.through={x:p.tx,y:p.ty};
  var w=words[p.k];
  first.foot={k:p.k,title:w[1],line:voice(s,u,p),extra:second?second.v:0,x:p.tx,y:p.ty,bx:p.bx,by:p.by};
}
DS.footOrder=function(s,u,v,o) {
  var p=DS.footPlan(s,u,v);
  if(DS.fpDist(u,v)<=s.reach(u)){
    if(u.gauge>=s.atkCost(u)){
      delete o.footing;
      if(p){
        var start=s.ev.length;
        s.attack(u,v);
        record(s,u,v,p,start);
        return true;
      }
    }
    return false;
  }
  if(!p)return false;
  var j=p.y*s.w+p.x;
  if(u.gauge<s.stepCost(u,j))return false;
  return s.step(u,j);
};
if(typeof document==='undefined'||!DS.View||!DS.ui)return;
var V=DS.View.prototype, G=DS.G, text=V.drawText, handle=V.handle1;
var gold='#ffda84', blue='#82ecff';
function ink(g,x,y,w,h,c) {
  g.beginPath();g.moveTo(x+5,y);g.lineTo(x+w-5,y);g.lineTo(x+w,y+5);g.lineTo(x+w,y+h-5);
  g.lineTo(x+w-5,y+h);g.lineTo(x+5,y+h);g.lineTo(x,y+h-5);g.lineTo(x,y+5);g.closePath();
  g.fillStyle='rgba(12,19,32,.96)';g.fill();g.strokeStyle=c;g.lineWidth=1;g.stroke();
}

function stroke(g,a,b,c,dash) {
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.setLineDash(dash?[4,5]:[]);
  g.lineWidth=4;g.strokeStyle='#142334';g.stroke();
  g.lineWidth=1.9;g.strokeStyle=c;g.stroke();g.setLineDash([]);
}
function ring(g,b,c,size) {
  g.beginPath();
  for(var i=0;i<4;i++){
    var a=i*Math.PI/2+.25;
    g.moveTo(b.x+size*Math.cos(a),b.y+size*Math.sin(a));
    g.arc(b.x,b.y,size,a,(i+1)*Math.PI/2-.25);
  }
  g.lineWidth=4;g.strokeStyle='#142334';g.stroke();g.lineWidth=2;g.strokeStyle=c;g.stroke();
}
function tag(view,g,a,b,c,label,done) {
  g.font=DS.cvFont(12);
  var w=Math.ceil(g.measureText(label).width)+33, h=24, x=Math.round(Math.max(4,Math.min(view.W-w-4,a.x-w/2)));
  var y=Math.round(a.y+(b.y>a.y+12?-60:42)), top=view.inset.top, bottom=view.H-view.inset.bottom;
  if(y+h>bottom)y=a.y-58;
  if(y<top)y=a.y+38;
  if(y<top||y+h>bottom)return;
  ink(g,x+.5,y+.5,w,h,c);
  g.fillStyle='#fffae9';g.textAlign='left';g.textBaseline='middle';g.fillText(label,x+23,y+12);
  g.translate(x+13,y+12);
  if(!done)g.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  g.beginPath();
  if(done){g.moveTo(-5,0);g.lineTo(-2,3);g.lineTo(4,-4);}
  else{g.moveTo(-4,0);g.lineTo(5,0);g.moveTo(1,-4);g.lineTo(5,0);g.lineTo(1,4);}
  g.strokeStyle=c;g.lineWidth=2;g.stroke();
}

function paintSignal(view,g,s,u,o,v,a,r) {
  var S=DS.SKILLS[u.rsv];
  if(!o.signal||!u.auto||!DS.signalAttack(S)||!v||v.dead||v.veil||!view.onScreen(v.x,v.y))return false;
  var last=view.signalLast;
  if(!last||last.sim!==s||last.order!==o||last.sk!==S||last.until<=view.time||
      last.x!==u.x||last.y!==u.y||last.vx!==v.x||last.vy!==v.y) {
    last=view.signalLast={sim:s,order:o,sk:S,until:view.time+.10,x:u.x,y:u.y,vx:v.x,vy:v.y,plan:s.signalPlan(u,S,v)};
  }
  var b=view.screenOf(v.x,v.y), p=last.plan;
  if(p){
    stroke(g,a,b,blue,true);
    p.ids.forEach(function(id){
      var m=s.byId[id];
      if(m&&!m.dead&&!m.veil)ring(g,view.screenOf(m.x,m.y),m===v?gold:blue,r);
    });
  }
  tag(view,g,a,b,p?blue:gold,S.name+(p?' · '+p.ids.length+'명':' · 조준 대기'),false);
  return true;
}
function paint(view,g) {
  var s=view.sim;
  if(!s||s!==G.sim||G.aim||G.hold||G.ending||G.itemsOpen||s.result)return;
  var u=s.byId[view.sel],o=u&&u.order;
  if(!o||o.t!=='attack'||u.dead||u.veil||u.casting||view.tgt!==o.tid)return;
  var a=view.screenOf(u.x,u.y), v=s.byId[o.tid], r=Math.max(9,view.k*7);
  if(!view.onScreen(u.x,u.y))return;
  if(u.rsv && paintSignal(view,g,s,u,o,v,a,r))return;
  if(!G.scn)return;
  var last=view.footLast;
  if(last&&last.sim===s&&last.order===o&&last.until>view.time){
    var f=last.hit.foot;
    tag(view,g,a,view.screenOf(f.x,f.y),f.k==='cover'||f.k==='banner'?blue:gold,
      f.extra?'관통 '+last.hit.v+' + '+f.extra:f.title,true);
    return;
  }
  if(!o.footing)return;
  var p=DS.footPlan(s,u,v);
  if(!p)return;
  var start=view.screenOf(p.x,p.y), b=view.screenOf(p.tx,p.ty), help=p.k==='cover'||p.k==='banner', c=help?blue:gold;
  if(!view.onScreen(p.tx,p.ty))return;
  if(p.x!==u.x||p.y!==u.y) {
    g.fillStyle='rgba(12,27,42,.65)';g.fillRect(start.x-r*.82,start.y-r*.82,r*1.64,r*1.64);
    ring(g,start,c,r*.8);
  }
  stroke(g,start,b,gold,true);
  if(p.other){
    var end=view.screenOf(p.bx,p.by);
    stroke(g,help?start:b,end,c,false);ring(g,end,c,r);
  }
  tag(view,g,a,p.x===u.x&&p.y===u.y?b:start,c,words[p.k][0],false);
}
V.handle1=function(e,s){
  if(e.foot && e.by===this.sel){
    var u=s.byId[e.by];
    if(u && u.order && u.order.tid===e.id)this.footLast={sim:s,order:u.order,until:this.time+1.05,hit:e};
  }
  return handle.apply(this,arguments);
};
V.drawText=function(g,dt){
  if(this.signalLast && (this.signalLast.sim!==this.sim||this.signalLast.until<=this.time))this.signalLast=null;
  if(this.footLast && (this.footLast.sim!==this.sim||this.footLast.until<=this.time))this.footLast=null;
  if(this.tgt){
    g.save();
    try{g.lineCap='round';g.lineJoin='round';paint(this,g);}finally{g.restore();}
  }
  return text.apply(this,arguments);
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.gapStart=function(s,sc){
  if(!sc || (sc.id!==4 && sc.id!==8 && sc.boss!=='sluice') || sc.pit || sc.stand || sc.gen || s.expRound || s.mode!=='scn')return;
  var bands=[], y, x, band=null;

  for(y=s.h-1;y>=0;y--){
    var water=0;

    var edge=sc.boss==='sluice'?1:0;
    for(x=edge;x<s.w-edge;x++)if(/^(water|ford)$/.test(s.kindAt(x,y)))water++;
    if(!water){band=null;continue;}
    if(!band){band={bottom:y,ways:[]};bands.push(band);}
    band.top=y;
  }
  bands.forEach(function(b){
    for(var x=0;x<s.w;x++){
      var k=s.kindAt(x,b.bottom);
      if(k!=='bridge' && k!=='ford')continue;
      for(var y=b.bottom-1;y>=b.top && s.kindAt(x,y)===k;y--){}
      if(y<b.top)b.ways.push({x:x,y:b.bottom,end:b.top,bridge:k==='bridge'});
    }
  });
  bands=bands.filter(function(b){return b.ways.length && b.top<b.bottom;});
  if(bands.length)s.gap={id:sc.id,bands:bands,walk:{},found:''};
};

DS.gapFoot=function(s,u,from){
  var r=s.gap;
  if(!r || r.found || (r.id!==4 && r.id!==8) || u.side!=='ally' || u.role!=='cmd' || u.dead)return;
  var b=r.bands[0], p=r.walk[u.id];
  if(from===b.bottom+1 && u.y===b.bottom)p=r.walk[u.id]={deck:true};
  if(!p)return;

  if(from<b.top || from>b.bottom+1 || u.y>b.bottom || u.y<b.top-1){delete r.walk[u.id];return;}
  if(u.y===b.top-1){
    r.found=p.deck?'arch':'river';      // 다리로 건넜는가, 여울로 건넜는가
    r.who=u.id;return;
  }
  if(s.kindAt(u.x,u.y)!=='bridge')p.deck=false;
};
function open(s,u,j,fight){
  return !s.dz.ally[j] && s.pass(u.mt,j%s.w,Math.floor(j/s.w)) && (!s.occ[j] || s.canSwap(u,s.occ[j]) || (fight && s.occ[j].side==='enemy' && s.occ[j].aggro)) &&
    !s.hz.some(function(h){return h.side!=='ally' && h.t>0 && h.y*s.w+h.x===j;});
}
function ready(s,u){
  return s.gap && !s.result && u && u.side==='ally' && u.role==='cmd' && s.leader===u.id && !u.dead &&
    !u.veil && !u.casting && !u.leash && !(s.tri && s.tri.run);
}

DS.gapPlan=function(s,u,w){
  if(!ready(s,u) || u.order || u.rsv || u.y<=w.y || u.y>w.y+7 || s.dz.ally[u.y*s.w+u.x] || s.at(w.x,w.y))return null;
  var path=[], h=u.y-w.y, dx=w.x-u.x, col=u.x, row=u.y, sign=dx<0?-1:1;

  for(var turn=0;turn<h;turn++){
    path=[];col=u.x;row=u.y;
    while(row>u.y-turn)path.push(--row*s.w+col);
    while(col!==w.x){col+=sign;path.push(row*s.w+col);}
    while(row>w.end-1)path.push(--row*s.w+col);
    if(path.every(function(j){return open(s,u,j);}))return {t:'move',gap:true,path:path,x:w.x,y:w.end-1};
  }
  return null;
};
DS.gapStep=function(s,u,o){
  var j=o.path && o.path[0];
  if(j==null || !ready(s,u) || s.dz.ally[u.y*s.w+u.x])return false;


  if(!s.adj(u,j)){
    var x=u.x,y=u.y,tx=j%s.w,ty=Math.floor(j/s.w),back=[];
    if(y<=o.y || Math.abs(y-ty)+Math.abs(x-tx)>4)return false;

    while(ty>y && o.path.length>1){
      o.path.shift();j=o.path[0];tx=j%s.w;ty=Math.floor(j/s.w);
    }
    if(ty>y)return false;
    while(x!==tx){x+=x<tx?1:-1;back.push(y*s.w+x);}
    while(y>ty)back.push(--y*s.w+x);
    o.path=back.concat(o.path.slice(1));
    j=o.path[0];
  }
  return j!=null && s.adj(u,j) && open(s,u,j,true);
};

function valid(x,ways){
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) && ways.indexOf(x.way)>=0;
}
DS.gapFix=function(s){
  [['gapcheon',['arch','river']],['redBoat',['tow','cut']]].forEach(function(p){
    var x=s[p[0]];
    if(valid(x,p[1]))s[p[0]]={k:x.k,way:x.way};else delete s[p[0]];
  });
};
})();


(function(){
'use strict';
if(typeof document==='undefined')return;
var G=DS.G, V=DS.View.prototype, ground=V.drawGround;
function rails(g,w){
  var x=w.x*16,y=w.end*16,h=(w.y-w.end+1)*16;
  function bow(xx,d,c,lit){
    g.beginPath(); g.moveTo(xx,y);g.quadraticCurveTo(xx+d,y+h*.42,xx,y+h);
    g.strokeStyle='#29304a';g.lineWidth=3.6;g.stroke();
    g.strokeStyle=c;g.lineWidth=2.3;g.stroke();
    g.lineWidth=.65;g.strokeStyle=lit;
    for(var i=1;i<=7;i++){
      var t=i/8;
      g.beginPath();g.moveTo(xx,y+t*h);g.lineTo(xx+d*t*(1-t)*2,y+t*h);g.stroke();
    }
    g.fillStyle=lit;g.fillRect(xx-1,y,2,2);g.fillRect(xx-1,y+h-2,2,2);
  }
  bow(x, -13,'#f25763','#ffe4b8');bow(x+16,13,'#4087ed','#b8f2ff');
}


function visibleSign(view,u,w,order){
  var row=w.y;
  if(view.W>view.H)row=Math.max(row,Math.ceil((view.cam.y+view.inset.top/view.k)/16));
  if(row===w.y)return w;
  var s=view.sim;
  while(row<u.y){
    if(order.path.indexOf(row*s.w+w.x)>=0 && !s.at(w.x,row))
      return {x:w.x,y:w.y,end:w.end,bridge:w.bridge,signY:row};
    row++;
  }
  return w;
}
function sign(g,w){
  var x=w.x*16,y=(w.signY || w.y)*16,c=w.bridge?'#ffcc82':'#79f8ff';
  g.fillStyle='#0b1b32';g.fillRect(x,y,16,16);g.strokeStyle=c;g.lineWidth=1;g.strokeRect(x+.5,y+.5,15,15);
  g.beginPath();g.moveTo(x+4,y+8);g.lineTo(x+8,y+4);g.lineTo(x+12,y+8);
  g.moveTo(x+8,y+4);g.lineTo(x+8,y+12);g.lineWidth=2;g.stroke();
}
function available(s,u){
  return s===G.sim && u && u.id===G.sel && !G.hold && !G.ending && !G.pause && !G.aim && !G.itemsOpen &&
    !G.beatArm && performance.now()>=(G.beatT||0) && !(DS.Joy && (DS.Joy.live || DS.Joy.steer)) &&
    !(DS.trioUI && DS.trioUI.aim);
}
DS.gapTap=function(s,u,t){
  var marks=s.gap.marks;
  if(!marks || (!u || marks.unit!==u.id) || !available(s,u))return null;
  for(var i=0;i<marks.list.length;i++){
    var w=marks.list[i];
    if(w.x===t.x && (w.signY || w.y)===t.y)return DS.gapPlan(s,u,w);
  }
  return null;
};
V.drawGround=function(g){
  ground.apply(this,arguments);
  var s=this.sim,r=s && s.gap;
  if(!r || this!==G.view)return;
  r.marks=null;
  if(this.aim || this.dz || G.ending || G.sim!==s)return;
  var u=s.byId[G.sel], way=u && u.order, show=available(s,u);
  var view=this, marks=r.marks={unit:u && u.id,list:[]};
  g.save();
  r.bands.forEach(function(b){
    b.ways.forEach(function(w){
      if(w.bridge && r.id===4)rails(g,w);
      var order=show && DS.gapPlan(s,u,w);
      if(order){
        var pin=visibleSign(view,u,w,order);
        marks.list.push(pin);sign(g,pin);
      }
    });
  });
  if(way && way.gap && way.path){
    g.fillStyle='#fff7bc';
    way.path.forEach(function(j){g.fillRect(j%s.w*16+7,Math.floor(j/s.w)*16+7,2,2);});
  }
  g.restore();
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function(){
'use strict';
if(typeof document==='undefined')return;
function times(n,draw){var s='';for(var i=0;i<n;i++)s+=draw(i);return s;}
function r(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';}
function p(d,c){return '<path d="'+d+'" fill="'+c+'"/>';}
function l(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>';}
function dot(x,y,t,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+t+'" fill="'+c+'"/>';}
function group(a,s){return '<g '+a+'>'+s+'</g>';}
function arch(x,y,col,lit){
  var wires=times(19,function(i){
    var t=(i+1)/20,dx=x+360*t,h=Math.round(y*4*t*(1-t));
    return l('M'+dx+' '+(493-h)+'v'+h,lit,1.6);
  });
  var d='M'+x+' 494q180-'+(2*y)+' 360 0';
  return group('opacity=".72"',wires)+l(d,'#281b39',15)+l(d,col,11)+l('M'+x+' 490q180-'+(2*y)+' 360 0',lit,3);
}

function tower(){
  return p('M-51 0L-18-103L-7-151H7L18-103L51 0H34L5-103L14 0H-14L-5-103L-34 0Z','#152340')+
    l('M-47 0L-16-100L-6-158M-10 0L0-115M37 0L12-100','#c6dbef',4)+
    p('M-12-123L-8-200L-3-241H3L8-200L12-123Z','#f6ceaa')+r(-1,-270,2,45,'#fef3d7')+dot(0,-269,4,'#ff896a')+
    times(7,function(i){return r(-10+i,-161-i*8,20-i*2,3,'#5e5568');})+
    p('M-58-136L-36-145L-12-150H12L36-145L58-136L45-119L23-114L13-105H-13L-23-114L-45-119Z','#202742')+
    p('M-58-136L-36-145L-12-150H12L36-145L58-136Z','#fce3b9')+r(-53,-133,106,4,'#ff9875')+
    times(16,function(i){return r(-47+i*6,-127,4,5,i%5?'#f3d88e':'#d47d5b');})+
    r(-32,-117,64,3,'#93e1eb')+r(-16,-108,32,2,'#ffc282');
}
function bank(morning,street){
  var gold=morning?'#fff2ce':'#ffd895';
  var blocks=times(34,function(i){
    var h=20+(i*23+i*i*5)%72,x=27*i;
    return r(x,460-h,24,h,i%3?'#374364':'#484d6a')+times(6,function(j){return r(x+4+(j%3)*6,466-h+Math.floor(j/3)*8,3,4,(j+i)%4?'#ffc489':'#273755');});
  });
  return p('M0 392L78 344L143 384L265 330L338 382L411 358L535 403L656 344L729 378L855 311L900 363V490H0Z',morning?'#b7868a':'#5a5682')+
    blocks+(street?group('transform="translate(457 361)"',
      r(0,0,126,97,'#2d3551')+r(0,0,126,6,'#1c273f')+r(112,0,14,96,'#18273c')+
      times(32,function(i){return r(5+13*(i%8),12+18*Math.floor(i/8),10,8,i%3?'#78889c':'#ffcf93');})): '')+
    group('transform="translate(396 459)"',tower())+
    p('M0 451Q54 420 154 449T325 446T526 455T689 446T900 421V488H0Z','#1a2846')+
    times(50,function(i){return dot(i*18,458+i%3,1+i%2,gold);})+
    arch(194,107,'#578bdf','#87ecff')+arch(350,112,'#ee5058','#ffbf97')+
    r(0,490,900,18,'#16182e')+r(0,488,900,4,'#ffe9bf')+r(0,497,900,3,'#ee856a')+
    times(7,function(i){var x=i*149;return p('M'+x+' 507h30l-7 10v17h-16v-17Z','#151c31');})+
    times(24,function(i){return r(i*40,472,2,16,'#273048')+dot(i*40,472,3,'#ffdd97');});
}

function sign(scene) {
  var deep=scene==='below', sky=deep?'#163449':'#252443';
  return group('transform="translate(457 '+(deep?458:333)+') scale(.89)" data-expo="'+scene+'"',
    r(0,0,141,34,'#13172d')+r(1,1,139,32,sky)+
    times(5,function(i){
      var on=!deep, x=3+i*27;
      return r(x,3,26,28,on?'#286261':'#202338')+
        '<text x="'+(x+13)+'" y="25" font-size="22" font-weight="700" text-anchor="middle" fill="'+
        (on?'#fff6c5':'#5b5771')+'">'+'엑스포코아'[i]+'</text>';
    })+r(0,34,141,2,deep?'#4d7990':'#ef8053'));
}


DS.daejeonYears=function(){
  var ink='#142039', cream='#fff2be', orange='#ef8849';
  function grad(id,a,b,c){
    return '<linearGradient id="yr-'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".69" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>';
  }
  function band(cls,s){return group('class="yr-'+cls+'"',s);}
  function roof(x,y,i){
    return group('transform="translate('+x+' '+y+')"',
      r(-28,-32,56,32,'#bd7656')+r(-28,-31,25,31,'#533d49')+
      r(2,-21,17,12,'#ffd286')+r(9,-21,2,12,ink)+r(-20,-22,12,22,ink)+
      (i%2?p('M-39-29Q-33-56-8-52Q19-58 36-29Z','#dfa75a'):p('M-40-35Q-21-34-10-54L25-53Q26-39 41-35L25-28H-27Z','#243555'))+
      l('M-35-31H34','#392842',5)+r(24,-29,4,29,ink));
  }
  function crane(x,y,d){
    return group('transform="translate('+x+' '+y+') scale('+d+' 1)"',
      l('M0 0V-150H10V0M-45-150H131V-160H-45ZM-42-160L4-191L120-160M4-191V-155M91-150V-80',ink,4)+
      times(6,function(i){return l('M0-'+25*i+'l10-25',ink,3);})+
      r(-14,-174,17,14,orange)+r(-42,-151,24,20,ink)+r(74,-80,34,11,'#da9768')+dot(4,-192,4,'#ff7453'));
  }
  var first=times(10,function(i){
    var x=95+59*i+(i>4?64:0), y=446+i%3*6;
    return p('M'+(x-29)+' '+y+'l27-40 33 40Z',i%2?'#944d42':'#e6ad74')+
      p('M'+(x-13)+' '+y+'l11-36 9 36Z',ink)+r(x-4,y-72,3,42,ink)+p('M'+(x-1)+' '+(y-71)+'l27 8-27 10Z','#e15340');
  });
  var village=times(12,function(i){return roof(38+i*64,436+i%3*8,i);})+
    times(6,function(i){return roof(97+i*96+(i>=3?75:0),466-i%2*4,i+1);});
  var ford=times(15,function(i){return r(i*55,489+i%3*4,32,8,'#3e3950');});
  var wood=r(0,482,840,11,'#462c32')+l('M0 482H840','#efaf6a',3)+times(13,function(i){return r(i*66,470,7,61,ink);})+
    l('M0 472H840','#41293a',4);
  var ferry=p('M528 537h130l-27 15h-86Z',ink)+p('M580 465v68h-45Z','#ffde9e')+l('M580 459v82',ink,4);
  var city=times(19,function(i){
    var x=41*i,y=428-(i*27)%80;
    return r(x,y,36,461-y,'#394361')+r(x,y,8,461-y,'#263456')+r(x+14,y-5,14,5,ink)+
      times(12,function(j){return r(x+11+j%3*8,y+7+Math.floor(j/3)*8,4,4,(i+j)%3?'#ffd997':'#5c6886');});
  });
  var beam=group('transform="translate(396 459)"',
    p('M-75 0L-12-252H12L75 0Z','#ffde7e44')+p('M-34 0L-4-269H4L34 0Z','#fff3c1')+
    l('M-37 0L-7-121L0-269L7-121L37 0','#ffe689',6));
  var halo='<ellipse cx="396" cy="329" rx="57" ry="14" fill="none" stroke="#ffaf52" stroke-width="12"/>'+
    '<ellipse cx="396" cy="329" rx="57" ry="14" fill="none" stroke="#fffacb" stroke-width="5"/>';
  var glass=group('transform="translate(396 459)"',tower());
  var bridge=arch(135,107,'#578bdf','#87ecff')+arch(292,112,'#ee5058','#ffbf97')+
    r(0,490,810,14,ink)+r(0,488,810,4,cream)+r(0,497,810,3,'#ff826a')+
    times(6,function(i){return p('M'+i*149+' 504h30l-7 10v15h-16v-15Z',ink);});
  var lamp=group('transform="translate(146 345)"',
    l('M0-86V-12',ink,5)+r(-22,-14,44,57,'#aa583a')+r(-17,-10,34,45,'#ffbc51')+
    band('wick',dot(0,11,57,'#ffb53326')+dot(0,11,33,'#ffda6366')+p('M0 30Q-16 28 2-5Q15 27 0 30Z','#ffffd6'))+
    r(-24,40,48,7,ink)+p('M-28-12L-6-28H6L28-12Z',ink)+l('M-17-12L-13 41M17-12L13 41',ink,4));
  return '<svg data-city="years" viewBox="16 134 760 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>'+
    grad('dawn','#387dae','#ffda9c','#b86747')+grad('noon','#3684bf','#ffe69c','#e26b3e')+
    grad('dusk','#433a76','#ff9562','#a05250')+grad('night','#101631','#76669b','#ff9d88')+
    grad('water','#4787a1','#233b64','#091934')+'</defs>'+
    r(0,130,820,372,'url(#yr-dawn)')+band('village',r(0,130,820,372,'url(#yr-noon)'))+
    band('works',r(0,130,820,372,'url(#yr-dusk)'))+band('now',r(0,130,820,372,'url(#yr-night)')+
      times(44,function(i){return dot(31*i%813,140+137*i%213,1+i%2,cream);}))+
    band('sun',dot(569,270,79,'#fff6aa25')+dot(569,270,59,'#fff7c639')+dot(569,270,42,'#fff7d1'))+
    p('M42 283l68-12 43 6h90l71 6ZM418 247l67-9 51 4h102l62 5Z','#ffebd17f')+
    p('M0 392L78 312L143 384L265 308L338 382L411 358L535 403L656 314L729 378L855 311V490H0Z','#50517b')+
    p('M0 421Q155 339 267 399T530 410T813 365V490H0Z','#24505b')+
    band('camp',first)+band('village',village)+band('city',city)+
    band('works',crane(277,455,1)+crane(661,465,-1))+
    band('light',beam)+band('glass',glass)+band('ring',halo)+
    p('M0 452Q114 433 187 451T351 451T535 451T810 425V486H0Z',ink)+
    r(0,471,820,144,'url(#yr-water)')+times(87,function(i){
      var x=i*131%806,y=473+i*43%143;return r(x,y,5+i*13%48,2,i%3?'#67cfdf66':'#ffc78e99');
    })+band('reflection',times(17,function(i){return r(380-i*1.2+i%3*6,475+i*7,25+i*2,4,'#ffda87ae');}))+
    band('camp',ford)+band('village',wood+ferry)+band('works',wood)+band('now',bridge)+
    p('M0 129H85L200 245L257 259L200 275L80 258V615H0Z','#10192e')+
    p('M0 595Q88 518 198 574L284 596L454 608L551 590L650 604L810 539V620H0Z',ink)+lamp+'</svg>';
};

DS.daejeonArt=function(scene){
  var day=scene==='dawn', deep=scene==='below', strip=scene==='strip', top=day?'#6883aa':deep?'#05132b':'#121633',
    rim=day?'#ffe6b0':deep?'#397791':'#ff9f84', lights=bank(day,!strip), moon=day?'#fff9dd':'#fff1c6';
  var sky=times(50,function(i){return dot(31*i%900,(137*i)%370,1+i%2,'#f1ddba');})+
    dot(578,278,80,'#ffddab19')+dot(578,278,63,'#ffddab29')+dot(578,278,49,moon)+
    p('M451 267l90-6 37 2 19 5h80l73 4H458Zm-343 40 147-9 84 9Z','#ffdcba77');
  var rid='dj-'+scene;
  var svg='<svg xmlns="http://www.w3.org/2000/svg" data-city="'+scene+'" aria-hidden="true" viewBox="'+(strip?'0 156 900 378':'0 0 900 800')+'" preserveAspectRatio="'+(strip?'xMaxYMid meet':'xMidYMid slice')+'">'+
    '<defs><linearGradient id="'+rid+'" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".33" stop-color="'+(day?'#f4ac96':deep?'#125172':'#765881')+'"/><stop offset=".54" stop-color="'+rim+'"/><stop offset="1" stop-color="#081936"/></linearGradient></defs>'+
    r(strip?-3200:0,0,strip?4100:900,800,'url(#'+rid+')');
  if(strip){

    return svg+p('M-3200 322H-510L-400 424L-270 283L-138 375L-68 348L0 392V539H-3200Z','#5a5682')+
      sky+lights+group('transform="translate(0 1064) scale(1 -1)"',lights)+'</svg>';
  }
  if(deep){

    return svg+group('opacity=".58"',sky)+
      group('transform="translate(0 823) scale(1 -1)"',lights)+
      group('transform="translate(0 -245)" opacity=".3"',lights)+
      r(0,284,900,11,'#8df2f0')+r(0,299,900,480,'#04255150')+sign(scene)+
      times(80,function(i){return r((i*87)%899,268+i*29%51,4+i*11%53,i%3+1,i%2?'#fff2cd':'#5482b3');})+
      times(31,function(i){var x=18+i*173%864,y=306+(i*i*3)%359;
        return dot(x,y,4+i%6,'#a7efff39')+dot(x-2,y-2,1.5,'#d8fdff');})+'</svg>';
  }
  svg+=sky+lights+sign(scene)+
    group('transform="translate(0 1064) scale(1 -1)" opacity=".56"',lights)+
    r(0,530,900,5,'#fac989')+times(74,function(i){
      var col=['#ffc987','#68dcec','#293762','#fa9881'][i%4];
      return r((i*189+i*i*17)%880,537+(i*71)%202,7+i*17%57,1+i%3,col);
    });
  var dark='#0e142a', reeds=times(29,function(i){
    var x=67*i%900,y=656+(i*37)%70,sign=x>450?-1:1;
    return l('M'+x+' 770q0-77 '+(sign*18)+' '+(y-770),dark,4)+p('M'+(x+sign*18)+' '+y+'q0-28 '+(sign*24)+'-41q1 27 '+(-sign*24)+' 41',dark);
  });

  function bike(x){
    var d='M-44 0L-19-39L9-39L-10 0H-44M-10 0L-26-53H-38M-32-53H-18M8-39L34 0M9-39L4-62H-8';
    return group('transform="translate('+x+' 660)"',l(d,dark,5)+
      '<g fill="none" stroke="'+dark+'" stroke-width="5"><circle cx="-44" r="23"/><circle cx="34" r="23"/></g>'+
      p('M13-49H45L40-28H19Z',dark)+dot(30,-55,16,'#f998624d')+dot(30,-55,7,'#ffcb74')+dot(30,-55,4,'#fff6d8'));
  }
  return svg+p('M0 638Q275 695 531 678L900 654V800H0Z',dark)+bike(385)+(day?bike(503):'')+reeds+'</svg>';
};
DS.cityCut=function(id,kind,part){
  return id===0 || id===1 || id===33 ? 'dawn' : id===4 ? 'river' : '';
};
DS.cityHeader=function(){
  return '<div class="dj-town">'+DS.daejeonArt('strip')+'<div><small>대전 · 유성구</small><b>전민동</b></div></div>';
};
})();




var DS = globalThis.DS = globalThis.DS || {};
DS.PIC = DS.PIC || {};
DS.storyPic = function (k, layer) {
  var f = k && DS.PIC[k], L = layer || {}, base = 'st-' + String(k || '').replace(/_/g, '-');
  if (f) return typeof f === 'function' ? f(L) : f;
  if (!k || !DS.blHas(base)) return '';
  return [base].concat(Object.keys(L).filter(function (n) { return L[n]; }).map(function (n) { return base + '-' + n; })).filter(DS.blHas)
    .map(function (u) { return '<div class="dr-pic" style="background-image:var(--bl-' + u + ')"></div>'; }).join('');
};

DS.LAND_CUE = {
  1: { a: [['', 'noon', { hole: 1 }]], b: [['', 'noon', { hole: 1 }]] },
  21: { a: [['', 'noon'], ['늑대네 밤의 나라였다', 'icewood']], b: [['', 'icewood'], ['얼음 숲은 따뜻한 비가 되었다', 'icewood', { rain: 1 }]] },
  22: { a: [['', 'hatrail']], b: [['', 'hatrail'], ['하늘에 걸렸던 모자들이', 'hatrail', { gone: 1 }]] },
  23: { a: [['', 'bigmarket']], b: [['', 'bigmarket'], ['온 시장이 한꺼번에 왁자해졌다', 'bigmarket', { lit: 1 }]] },
  24: { a: [['', 'end', { dark: 1 }], ['구름을 뚫고, 하늘을 뚫고', 'skyroad']], b: [['', 'skyroad'], ['백 층의 길이 한꺼번에 흘렀다', 'skyroad', { lit: 1 }]] },
  25: { a: [['', 'doorwood']], b: [['', 'doorwood'], ['마지막 소리까지 제 방을 찾았다', 'doorwood', { lit: 1 }]] },
  26: { a: [['', 'ribtown']], b: [['', 'ribtown'], ['불티 만 개가 온 사막에', 'ribtown', { bloom: 1 }]] },
  27: { a: [['', 'burn']], b: [['', 'burn'], ['재 밑에서 풀이 올라왔다', 'burn', { green: 1 }]] },
  28: { a: [['', 'icesea']], b: [['', 'icesea'], ['그리고 정말로 갈라져서', 'icesea', { melt: 1 }], ['온 하늘이 다른 밤으로 바뀌었다', 'end', { dark: 1 }], ['밤이 걷혔다', 'icesea', { melt: 1 }]] },
  29: { a: [['', 'sunland']], b: [['', 'sunland'], ['처음으로 밤이 왔다', 'sunland', { night: 1 }], ['해가 둥실 떠올랐다', 'noon']] },
  30: { a: [['', 'flood']], b: [['', 'flood'], ['마을의 창이 하나씩 켜졌다', 'flood', { lit: 1 }]] },
  31: { a: [['', 'end', { bare: 1 }]], b: [['', 'end', { bare: 1 }], ['아래층의 불이 꺼졌다', 'end', { dark: 1 }]] },
  32: { a: [['', 'end', { dark: 1 }], ['별 열 개가 한꺼번에 켜졌다', 'end', { bare: 1 }]], b: [['', 'end', { dark: 1 }], ['온 하늘이 붉어지고', 'end', { sun: 1 }]] }
};

DS.landPic = function (id, after, upto) {
  var sc = DS.scn(id), q = DS.LAND_CUE[id], at = null;
  if (q) q[after ? 'b' : 'a'].forEach(function (c) { if (!c[0] || (upto || []).some(function (l) { return String(l && l.t || l || '').indexOf(c[0]) >= 0; })) at = c; });
  return at ? DS.storyPic('land_' + at[1], at[2]) : DS.storyPic('land_' + (id === 0 ? 'home' : id === 33 ? 'last' : sc ? sc.zone : ''));
};
DS.PIC_SND = { shake: 'quakeHit', flash: 'holy' };      // fx 마다 딸려 나는 소리. 줄에 snd:'이름' 이 있으면 그것이 먼저

DS.lineFx = function (el, l, still, mute) {
  var k = l && typeof l === 'object' && l.fx, n = k && (l.snd || DS.PIC_SND[k]);
  el.className = el.className.replace(/ ?dr-fx-\w+/g, '');
  if (k && (k === 'dark' || !still)) { void el.offsetWidth; el.classList.add('dr-fx-' + k); }
  if (still) return;
  if (k === 'hush' && DS.Audio.duck) DS.Audio.duck(36, 3200);
  if (n && !mute) DS.ui.A(n);
};

;document.getElementById('firstLight').parts++;
