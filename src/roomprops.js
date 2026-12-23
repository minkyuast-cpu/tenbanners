// 5.43.0 「방의 흔적」: 긴 던전(5.34.0)의 방 구석에 놓는 소품 넷. 누가 먼저 다녀간 흔적이다.
//   꺼진 모닥불 · 부서진 수레 · 깃대(무늬 없는 낡은 천) · 궤짝 더미. 그림뿐이다: 길을 막지 않고 싸움에 닿지 않는다.
//   자리는 world.js buildScenario 가 정해 decor 로 돌려주고 (DS.scnProps), game.js 가 화면에 넘긴다.
//   새 그림에서만 그린다 (옛 픽셀 그림 설정에는 이 그림이 없어 놓지 않는다). 글자 · 문양은 그리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var AT = DS.artTools; 
DS.ROOM_PROPS = ['rp_camp', 'rp_cart', 'rp_pole', 'rp_crates'];
DS.ROOM_GROUND = '._di';      // 소품을 놓는 맨땅: 풀밭 · 돌바닥 · 모래 · 눈 (숲 · 언덕 · 늪 · 물 · 길에는 놓지 않는다: 가리거나 어색하다)
// 방마다 하나: 초소 줄 사이, 벽 쪽 빈 칸. 돌려주는 것: [{ x, y, sprite, flip, still: 1 }]
//   g = 지도 칸(줄마다 글자 배열), posts = 초소 자리, units = 선 적들, seed = 판마다 같은 씨앗
DS.scnProps = function (g, posts, units, seed) {
  var out = [], H = g.length, W = g[0].length, r = DS.rng ? DS.rng(seed * 77 + 5) : Math.random, used = {};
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
    out.push({ x: spot[0], y: spot[1], sprite: DS.ROOM_PROPS[Math.floor(r() * DS.ROOM_PROPS.length)], flip: side < 0, still: 1 });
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
var P = { rp_camp: camp, rp_cart: cart, rp_pole: pole, rp_crates: crates };
var sp0 = DS.artSpec2;
DS.artSpec2 = function (name, palKey, base) {
  if (P[name]) return { lw: 16, draw: function (g, pose, step, mask) { if (mask) return; P[name](g); } };
  return sp0 ? sp0.apply(this, arguments) : null;
};
// 싸움이 시작되는 첫 박자에 그림을 만드느라 멈칫하지 않게, 한가할 때 미리 만들어 둔다
DS.roomPropsWarm = function () {
  if (DS.ART !== 'new' || !DS.spriteCanvas) return;
  DS.ROOM_PROPS.forEach(function (n) { try { DS.spriteCanvas(n, null, { hd: 1 }); DS.spriteCanvas(n, null, { flip: true, hd: 1 }); } catch (e) {} });
};
if (typeof setTimeout === 'function') setTimeout(DS.roomPropsWarm, 1500);
})();
