// 5.43.0 「방의 흔적」: 긴 던전(5.34.0)의 방 구석에 놓는 소품 넷. 누가 먼저 다녀간 흔적이다.
//   꺼진 모닥불 · 부서진 수레 · 깃대(무늬 없는 낡은 천) · 궤짝 더미. 그림뿐이다: 길을 막지 않고 싸움에 닿지 않는다.
//   자리는 world.js buildScenario 가 정해 decor 로 돌려주고 (DS.scnProps), game.js 가 화면에 넘긴다.
//   새 그림에서만 그린다 (옛 픽셀 그림 설정에는 이 그림이 없어 놓지 않는다). 글자 · 문양은 그리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var AT = DS.artTools; 
DS.ROOM_PROPS = ['rp_camp', 'rp_cart', 'rp_pole', 'rp_crates', 'rp_tent', 'rp_icetent', 'rp_bones', 'rp_armor', 'rp_boat', 'rp_urn', 'rp_lantern', 'rp_well'];
// 5.51.0: 땅마다 어울리는 흔적 (테마 → 놓일 수 있는 소품). 표에 없는 테마는 처음 넷을 쓴다. 한 판 안에서는 되도록 겹치지 않게 고른다.
DS.ROOM_THEME = {
  grass: ['camp', 'cart', 'tent', 'well'], meadow: ['camp', 'cart', 'tent', 'well'], highland: ['camp', 'tent', 'pole', 'well'], canyon: ['bones', 'tent', 'camp', 'cart'],
  coast: ['boat', 'crates', 'camp', 'pole'], lake: ['boat', 'camp', 'tent', 'crates'], desert: ['bones', 'urn', 'well', 'tent'],
  snow: ['icetent', 'cart', 'pole', 'crates'], volcano: ['armor', 'bones', 'pole', 'camp'], lava: ['armor', 'bones', 'cart', 'pole'], war: ['armor', 'tent', 'cart', 'pole'], blood: ['armor', 'bones', 'pole', 'cart'],
  ruins: ['urn', 'pole', 'camp', 'lantern'], tomb: ['urn', 'lantern', 'bones', 'crates'], palace: ['urn', 'lantern', 'crates', 'pole'],
  styx: ['lantern', 'boat', 'bones', 'camp'], nether: ['lantern', 'bones', 'armor', 'pole'], rot: ['bones', 'cart', 'well', 'lantern'], plague: ['lantern', 'cart', 'well', 'crates'], sky: ['pole', 'lantern', 'crates', 'camp']
};
DS.ROOM_GROUND = '._di';      // 소품을 놓는 맨땅: 풀밭 · 돌바닥 · 모래 · 눈 (숲 · 언덕 · 늪 · 물 · 길에는 놓지 않는다: 가리거나 어색하다)
// 방마다 하나: 초소 줄 사이, 벽 쪽 빈 칸. 돌려주는 것: [{ x, y, sprite, flip, still: 1 }]
//   g = 지도 칸(줄마다 글자 배열), posts = 초소 자리, units = 선 적들, seed = 판마다 같은 씨앗, theme = 그 판의 땅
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
// 꺼진 모닥불: 둥글게 놓은 돌, 타다 남은 장작, 재, 가는 연기 한 줄
function camp(g) {
  part(g, function (g) { E(g, 32, 57, 15, 4.6); }, m(ASH), { sd: 0.6, hl: 0 });
  [[18, 57], [23, 60], [31, 61.4], [40, 60.4], [46, 57], [43, 53.6], [34, 52.4], [24, 53.4]].forEach(function (q, i) { part(g, function (g) { E(g, q[0], q[1], 3.4 + (i % 2) * 0.6, 2.4); }, m(i % 3 ? STONE : '#a8a8b2'), { sd: 0.9, hl: 0.8 }); });
  part(g, function (g) { poly(g, [22, 55, 40, 50, 41.4, 52.4, 23.4, 57.4]); }, m('#3a2a22'), { sd: 0.8 });
  part(g, function (g) { poly(g, [26, 50, 43, 56, 42, 58.4, 25, 52.4]); }, m('#4a342a'), { sd: 0.8 });
  dot(g, 31, 54, 1.2, css(m('#ff8a3c'), 0.85)); dot(g, 35, 55.2, 0.8, css(m('#ffd27a'), 0.8));
  curve(g, 32, 49, 28, 42, 33, 36, css(m('#d8d8e0'), 0.5), 1.3); curve(g, 33, 36, 37, 30, 34, 24, css(m('#d8d8e0'), 0.32), 1.1);
}
// 부서진 수레: 한쪽으로 기운 짐칸, 빠져 누운 바퀴, 부러진 끌채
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
// 깃대: 돌무더기에 꽂힌 나무 장대, 무늬 없는 낡은 천 (끝이 해졌다)
function pole(g) {
  part(g, function (g) { E(g, 30, 60, 8, 2.8); }, m(STONE), { sd: 1, hl: 0.6 });
  part(g, function (g) { E(g, 25.6, 58.6, 3.4, 2.4); }, m('#a8a8b2'), { sd: 0.9, hl: 0.8 }); part(g, function (g) { E(g, 34.6, 59, 3.6, 2.4); }, m(STONE), { sd: 0.9, hl: 0.8 });
  line(g, [30, 59, 30, 9], css(m(DARK)), 3.2); line(g, [30, 59, 30, 9], css(m(WOOD)), 1.8);
  dot(g, 30, 8.4, 2.2, css(m('#d8b04a')));
  part(g, function (g) { g.moveTo(31, 12); g.quadraticCurveTo(42, 10, 52, 14); g.lineTo(48, 18); g.lineTo(53, 22); g.lineTo(47, 25); g.lineTo(50, 30); g.quadraticCurveTo(40, 27, 31, 30); g.closePath(); }, m(CLOTH), { sd: 2, hl: 1 });
  curve(g, 33, 17, 41, 15.4, 47, 17.6, css(sh1(m(CLOTH))), 0.8); curve(g, 33, 24, 40, 22.6, 46, 24.6, css(sh1(m(CLOTH))), 0.8);
}
// 궤짝 더미: 나무 궤짝 둘과 쇠테 두른 통 하나
function crates(g) {
  part(g, function (g) { RR(g, 10, 42, 22, 19, 1.6); }, m(WOOD), { sd: 2.4, hl: 1 });
  line(g, [10, 48, 32, 48], css(sh1(m(WOOD))), 0.9); line(g, [10, 55, 32, 55], css(sh1(m(WOOD))), 0.9); line(g, [12, 43, 30, 60], css(m(DARK)), 1.4);
  part(g, function (g) { RR(g, 15, 26, 19, 17, 1.6); }, lt(m(WOOD), 0.12), { sd: 2.2, hl: 1 });
  line(g, [15, 32, 34, 32], css(sh1(m(WOOD))), 0.9); line(g, [15, 38, 34, 38], css(sh1(m(WOOD))), 0.9); line(g, [32, 27, 17, 42], css(m(DARK)), 1.3);
  part(g, function (g) { g.moveTo(37, 40); g.quadraticCurveTo(46, 37, 55, 40); g.quadraticCurveTo(58, 50, 55, 61); g.quadraticCurveTo(46, 63.4, 37, 61); g.quadraticCurveTo(34, 50, 37, 40); g.closePath(); }, m('#7a5230'), { sd: 2.6, hl: 1.2 });
  curve(g, 35.6, 45, 46, 47.4, 56.4, 45, css(m(IRON)), 1.6); curve(g, 35.6, 56, 46, 58.4, 56.4, 56, css(m(IRON)), 1.6);
  part(g, function (g) { E(g, 46, 40, 9, 2.4); }, m(DARK), { sd: 0.4, hl: 0 });
}
// ── 5.51.0: 땅마다 다른 흔적 여덟 ──
// 낡은 천막 (ice: 눈을 인 얼어붙은 천막)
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
// 큰 짐승의 뼈: 등뼈와 갈비 넷, 뿔 달린 머리뼈
function bones(g) {
  var b = m('#e6dcc2'), s = m('#a89c7c');
  curve(g, 10, 53, 30, 45, 50, 51, css(s), 3.4); curve(g, 10, 53, 30, 45, 50, 51, css(b), 2);
  [[17, 51, 14, 29, 25, 27], [25, 49, 23.6, 25, 34, 24], [33, 48.4, 33, 26, 42.6, 26], [41, 49.4, 42.4, 31, 49.6, 32]].forEach(function (q) { curve(g, q[0], q[1], q[2], q[3], q[4], q[5], css(s), 3.2); curve(g, q[0], q[1], q[2], q[3], q[4], q[5], css(b), 1.8); });
  curve(g, 55.6, 52, 61.4, 47, 59.6, 41, css(s), 3); curve(g, 55.6, 52, 61.4, 47, 59.6, 41, css(b), 1.7);
  part(g, function (g) { E(g, 52, 56, 6.4, 5); }, b, { sd: 1.3, hl: 0.8 });
  dot(g, 50, 55.2, 1.5, css(m('#2a2228'))); dot(g, 54.6, 55, 1.2, css(m('#2a2228'))); line(g, [49.4, 59, 54.4, 59.2], css(s), 0.8);
  line(g, [8, 60.6, 16, 58.6], css(s), 2.6); line(g, [8, 60.6, 16, 58.6], css(b), 1.4);
}
// 그을린 갑옷: 나무 걸이에 걸린 가슴받이와 투구, 땅에 꽂힌 창, 기대 놓은 방패 (무늬 없음)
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
// 뭍에 올라온 쪽배: 기운 배, 구멍 하나, 기대 놓은 노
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
// 항아리 둘: 하나는 온전하고 하나는 깨졌다
function urn(g) {
  var c = m('#b0704a'), d = m('#7a4a30');
  part(g, function (g) { g.moveTo(16, 34); g.quadraticCurveTo(7.6, 46, 14, 59); g.quadraticCurveTo(22, 62, 30, 59); g.quadraticCurveTo(36.4, 46, 28, 34); g.closePath(); }, c, { sd: 3, hl: 1.4 });
  part(g, function (g) { RR(g, 15, 28.6, 14, 6, 2); }, d, { sd: 1, hl: 0.6 }); part(g, function (g) { E(g, 22, 29.4, 5.2, 1.5); }, m('#1e1a22'), { sd: 0, hl: 0 });
  curve(g, 11.2, 45, 22, 48, 32.8, 45, css(d), 1.4); curve(g, 11.6, 49, 22, 52, 32.4, 49, css(d), 0.8);
  part(g, function (g) { g.moveTo(38, 44); g.lineTo(42, 48.6); g.lineTo(45, 43); g.lineTo(49, 49.6); g.lineTo(53, 45); g.quadraticCurveTo(57, 53, 53, 60); g.quadraticCurveTo(46, 62.4, 39, 60); g.quadraticCurveTo(35, 52, 38, 44); g.closePath(); }, lt(c, 0.08), { sd: 2.4, hl: 1 });
  curve(g, 37, 53, 46, 55.6, 55.4, 53, css(d), 1.2);
  part(g, function (g) { poly(g, [56, 58, 60.6, 61, 55, 61.6]); }, c, { sd: 0.5, hl: 0 }); part(g, function (g) { poly(g, [33, 60.4, 36, 57.4, 37.4, 61.4]); }, c, { sd: 0.5, hl: 0 });
}
// 꺼진 석등: 받침, 기둥, 불 넣는 칸, 지붕돌. 이끼가 끼고 금이 갔다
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
// 마른 우물: 돌 테두리, 나무 틀, 끊어진 줄, 엎어진 두레박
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
// 싸움이 시작되는 첫 박자에 그림을 만드느라 멈칫하지 않게, 한가할 때 미리 만들어 둔다
//   열두 가지를 한꺼번에 만들면 그때 멈칫하니 하나씩 띄엄띄엄 만든다.
DS.roomPropsWarm = function (i) {
  i = i | 0;
  if (DS.ART !== 'new' || !DS.spriteCanvas || i >= DS.ROOM_PROPS.length * 2) return;
  try { DS.spriteCanvas(DS.ROOM_PROPS[i >> 1], null, { flip: !!(i & 1), hd: 1 }); } catch (e) {}
  setTimeout(function () { DS.roomPropsWarm(i + 1); }, 160);
};
if (typeof setTimeout === 'function') setTimeout(function () { DS.roomPropsWarm(0); }, 1500);
})();
