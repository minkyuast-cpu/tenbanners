// 따끄쎄이버 — 새 적의 그림 · 화가 가: 어스름 군단  (약속은 작가실 BESTIARY.md 4항 · 틀은 mon6.js · 이 파일은 이 화가만 고친다)
//   졸개 15: slime bigSlime gobArcher gobShaman gobRider wolf darkMage leech imp gargoyle demon shade hellhound spireEye nameless
//   보스 7: shewolf nuri mire belmar chime · 큰 몸 gatekeeper(2×2) swarm(2×2)
//   들판 3: fb_mire fb_spire fb_dawn
//   31화 옷: at('harpy', [31], { sprite: 'dusk_gargoyle', name: '그늘 날개' })
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, mix = T.mix, css = T.css, sh1 = T.sh1, sh2 = T.sh2, lt = T.lt, ink = T.ink, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, wear = N.wear, boss = N.boss, at = N.at, pA = K.pA, upper = K.upper, handAt = K.handAt, halo = K.halo, shine = K.shine;
var D = N.DK, LIT = D.lit, CORE = D.core, FLAT = { flat: 1, ln: 0 };

// ───────── 이 무리가 함께 쓰는 손 ─────────
// 길을 짧게 적는다: sv('M10 20 Q12 8 30 9 L40 20 Z') 는 part 에 넘길 함수. 같은 글은 한 번만 읽는다
var SV = {};
function sv(d) {
  if (SV[d]) return SV[d]; var ops = [];
  d.replace(/([MLQCZ])([^MLQCZ]*)/g, function (_, c, a) { var n = (a.match(/-?[\d.]+/g) || []).map(Number), k = { M: 2, L: 2, Q: 4, C: 6, Z: 0 }[c], i; if (!k) ops.push([c]); else for (i = 0; i < n.length; i += k) ops.push([c === 'M' && i ? 'L' : c, n.slice(i, i + k)]); });
  return (SV[d] = function (g) { ops.forEach(function (o) { var a = o[1]; if (o[0] === 'M') g.moveTo(a[0], a[1]); else if (o[0] === 'L') g.lineTo(a[0], a[1]); else if (o[0] === 'Q') g.quadraticCurveTo(a[0], a[1], a[2], a[3]); else if (o[0] === 'C') g.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]); else g.closePath(); }); });
}
function pt(g, d, col, o) { part(g, sv(d), col, o); }
function pen(g, d, col, w) { g.beginPath(); sv(d)(g); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = typeof col === 'string' ? css(m(col)) : css(col); g.stroke(); }
function wrap(g, x, y, a, sx, sy, fn) { g.save(); g.translate(x, y); if (a) g.rotate(a); g.scale(sx, sy == null ? sx : sy); fn(g); g.restore(); }
function tilt(g, x, y, a, fn) { g.save(); g.translate(x, y); g.rotate(a); g.translate(-x, -y); fn(); g.restore(); }
function squash(g, x, y, sx, sy, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); g.translate(-x, -y); fn(); g.restore(); }
// 삼킨 불씨: 불꽃 한 송이. (x, y) 는 불꽃의 배 · 크기 1 이면 높이 12 쯤
function ember(g, x, y, s, col, core) { wrap(g, x, y, 0, s, s, function (g) { pt(g, 'M0 -8 Q5 -3 5 1 Q5 5.4 0 5.6 Q-5 5.4 -5 0.8 Q-4.6 -2 -2.4 -3.6 Q-1.4 -1.6 -0.4 -2.4 Q0.8 -4.6 0 -8 Z', col || LIT, { sd: 0.8, hl: 0.6, ln: 0.5 }); pt(g, 'M0.4 -2.4 Q2.8 0 2.6 2 Q2.2 4.2 0 4.2 Q-2.4 4.2 -2.4 1.8 Q-1 2 0.4 -2.4 Z', core || CORE, FLAT); }); }
// 짙은 그늘의 표: 머리 위에 타는 보랏빛 불꽃
function vfire(g, x, y, s, lean) { wrap(g, x, y, lean || 0, s, s, function (g) { pt(g, 'M1 -13 Q7 -7 6.6 -1 Q6 5 0 5 Q-6.4 4.6 -6.4 -1.4 Q-6 -5 -4 -7 Q-3.4 -4.4 -1.8 -4.6 Q-0.4 -8 1 -13 Z', '#8b63f2', { sd: 1.4, hl: 0.8, ln: 0.9 }); pt(g, 'M0.8 -5.6 Q3.4 -2 3 0.6 Q2.4 3.2 0 3.2 Q-3 3 -2.8 0 Q-1 0.4 0.8 -5.6 Z', '#e6d9ff', FLAT); }); }
// 병사와 같은 치켜뜬 눈. (cx, cy) 가운데
function eyes(g, cx, cy, s, pose, col, sx) { wrap(g, cx, cy, 0, s * (sx || 1), s, function (g) { g.translate(-37.5, -26.4); K.duskEyes(g, col ? { eye: col } : D, pose); }); }
function eyeX(g, x, y, r) { line(g, [x - r, y - r, x + r, y + r], css(m(D.eye)), r * 0.62); line(g, [x - r, y + r, x + r, y - r], css(m(D.eye)), r * 0.62); }
function freed(g, x, y, r) { part(g, function (g) { K.star5(g, x == null ? 25 : x, y == null ? 26 : y, r || 6.6, 0.2); }, LIT, { sd: 1.2, hl: 1 }); }      // 풀려난 불빛
function glowOf(r, a, y) { return function (g, pose) { halo(g, 32, y || 38, r || 26, '#8a76ff', a || 0.32); }; }
// 삼킨 불빛이 몸 밖으로 번지는 층. 쓰러지면 떠오른 별이 빛난다
function liteOf(x, y, r, a, more) { return function (g, pose) { if (pose === 'die') return K.duskLite(g, 'die'); halo(g, x + pA(pose) * 1.6, y, r * (pose === 'cast' ? 1.5 : 1), '#ffc23e', (a || 0.5) * (pose === 'cast' ? 1.25 : 1)); if (more) more(g, pose); }; }
function mob(k, sp) { sp.g = sp.g || 'dusk'; add('dusk_' + k, sp); wear(k, { sprite: 'dusk_' + k, old: DS.ENEMIES[k] && DS.ENEMIES[k].sprite }); }

// ───────── 졸개 ─────────
// 그늘 방울: 노란 불씨 하나를 삼킨 까만 물방울. 싸울 때만 입을 벌려 삼킨 것을 보인다
mob('slime', { glow: glowOf(26, 0.34, 42), lite: liteOf(33, 47, 15, 0.55), draw: function (g, pose, step) {
  if (pose === 'die') { pt(g, 'M5 58 Q6 53 14 54 Q18 49 27 51 Q36 47 44 52 Q54 51 58 57 Q58 61 48 61 L14 61 Q5 61.4 5 58 Z', D.a, { sd: 2.4, hl: 1 }); part(g, el(45, 47.6, 2.6, 2.2), D.a, { sd: 0.8 }); eyeX(g, 25, 56, 1.8); eyeX(g, 36, 56, 1.8); return freed(g); }
  var q = pose === 'atk' ? [1.06, 0.95] : pose === 'hit' ? [1.1, 0.86] : pose === 'cast' ? [0.95, 1.06] : step === 1 ? [1.06, 0.92] : step === 2 ? [0.95, 1.04] : [1, 1], big = pose === 'atk' || pose === 'cast';
  squash(g, 32, 60, q[0], q[1], function () { tilt(g, 32, 60, pA(pose) * 0.09, function () {
    pt(g, 'M22 7 Q36 9 42 21 Q56 31 56 45 Q56 60 33 60.4 Q9 60 9 44.6 Q9.4 32 20.6 24 Q29 16.6 22 7 Z', D.a, { sd: 6.4, hl: 1.6, gl: function (g) { E(g, 18.6, 35, 2.6, 5, 0.6); } });
    if (big) { pt(g, 'M20 41 Q34 36 49 41 Q52 49 46 54.6 Q34 59.6 23 54.6 Q17 49 20 41 Z', D.face, { sd: 0, hl: 0 }); ember(g, 34, 50.4, 1.05); pt(g, 'M21.4 41 L25 46 L28 39.6 L32 44.4 L35.4 39.2 L39 44.4 L42 39.8 L45 45 L47.6 41 Q34 36.6 21.4 41 Z', D.eye, { sd: 0, hl: 0, ln: 0.7 }); }
    else { part(g, el(34, 48.4, 10.4, 8.4), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 34, 49, 1.05); }
    if (pose === 'hit') { eyeX(g, 27, 33, 2.6); eyeX(g, 42, 33, 2.6); } else { eyes(g, 36.4, 32 - (big ? 1.6 : 0), 1.16, pose); }
  }); });
} });
// 그늘 왕방울: 불씨 둘. 정수리가 갈라져 두 끝이 서로 딴 데를 본다. 곧 둘이 된다
mob('bigSlime', { glow: glowOf(31, 0.36, 40), lite: function (g, pose) { if (pose === 'die') return K.duskLite(g, 'die'); var k = pose === 'cast' ? 1.4 : 1; halo(g, 19, 48, 13 * k, '#ffc23e', 0.55); halo(g, 46, 48, 13 * k, '#ffc23e', 0.55); }, draw: function (g, pose, step) {
  if (pose === 'die') { [[17, 0.62], [47, 0.62]].forEach(function (p, i) { wrap(g, p[0], 60, 0, i ? -p[1] : p[1], p[1], function (g) { pt(g, 'M-10 -30 Q4 -34 10 -22 Q22 -14 22 -4 Q22 0 0 0 Q-22 0 -22 -6 Q-21 -18 -11 -22 Q-5 -25 -10 -30 Z', D.a, { sd: 4, hl: 1.4, ln: 1.4 }); eyeX(g, -7, -11, 2.6); eyeX(g, 7, -11, 2.6); }); }); return freed(g); }
  var q = pose === 'atk' ? [1.03, 1] : pose === 'hit' ? [1.05, 0.88] : pose === 'cast' ? [0.97, 1.05] : step === 1 ? [1.03, 0.94] : step === 2 ? [0.97, 1.02] : [1, 1], sp = pose === 'cast' ? 2.4 : pose === 'atk' ? 1 : 0;
  squash(g, 32, 60, q[0], q[1], function () { tilt(g, 32, 60, pA(pose) * 0.06, function () {
    pt(g, 'M' + (9 - sp) + ' 9 Q20 7 25 17 Q30 24 32 34 Q34 23 39 16 Q45 8 ' + (57 + sp) + ' 5 Q50 13 51 20 Q60.4 30 60.4 44 Q60 60.4 32 60.4 Q4 60.4 3.6 45 Q3.6 32 11 24 Q15 17 ' + (9 - sp) + ' 9 Z', D.a, { sd: 6.4, hl: 1.7, gl: function (g) { E(g, 14.6, 22.6, 1.8, 4, 0.3); } });
    pen(g, 'M32 34 Q30.6 40 33 44 Q30.4 49 32.6 54', D.A, 2.2); pen(g, 'M29 29 Q32 31.4 35.4 28.6 M29.6 34 Q32 36 35 33.6', D.h, 1.3);      // 갈라지는 금과 아직 붙들고 있는 실
    part(g, el(18, 48.6, 8.8, 7.6), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); part(g, el(46.4, 48.6, 8.8, 7.6), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 18, 49.4, 0.92); ember(g, 46.4, 49.4, 0.92);
    if (pose === 'hit') [[13, 34], [23, 34], [41, 33], [52, 33]].forEach(function (p) { eyeX(g, p[0], p[1], 2.1); });
    else { wrap(g, 17.6, 33, 0, -0.86, 0.86, function (g) { g.translate(-37.5, -26.4); K.duskEyes(g, D, pose); }); eyes(g, 46.8, 32.4, 0.86, pose); }      // 두 얼굴이 등을 돌렸다
  }); });
} });
// 그늘 늑대: 갈기와 꼬리가 연기로 풀린다. 갈비뼈가 곧 등롱의 살이라 삼킨 불이 뼈 사이로 샌다
function wolfDie(g) { pt(g, 'M4 58 Q4 50 16 50 Q22 46 33 49 L38 48 L37 41 L43 45.6 L46 40 L49 47 Q57 49 61 55 Q62 60.6 52 60.6 L12 60.8 Q4 61 4 58 Z', D.a, { sd: 3, hl: 1.1 }); eyeX(g, 49, 52.6, 1.8); pen(g, 'M18 53 L18 58 M23 52 L23.4 58 M28 52.4 L28.6 58', D.A, 1.6); }
mob('wolf', { glow: glowOf(28, 0.3, 40), lite: liteOf(23, 43, 13, 0.55, function (g, p) { if (p === 'atk') { curve(g, 53, 14, 63, 28, 52, 43, css(rgb('#e9e0ff'), 0.85), 1.6); } }), draw: function (g, pose, step) {
  if (pose === 'die') { wolfDie(g); return freed(g); }
  if (pose === 'atk') g.translate(-3.4, -0.8);
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.34 : pa * 0.1;
  pt(g, 'M13 38 Q3 38 2.8 27 Q3 19 9.6 12 Q9 18 12 20 Q13 13 19 8 Q16.6 17 19.6 23 Q22 30 19 38 Z', D.h, { sd: 2.2, hl: 0.9 });      // 연기 꼬리
  function leg(x, up, c, k) { pt(g, 'M' + (x - 3.6) + ' 43 L' + (x - 2.4 - (k ? 2 : 0)) + ' ' + (51 - up) + ' L' + (x - 2.4) + ' ' + (57 - up) + ' L' + (x + 2.6) + ' ' + (57 - up) + ' L' + (x + 3.4) + ' 44 Z', c, { sd: 1.2, hl: 0.7 }); part(g, el(x + 1.4, 58.2 - up, 4.4, 2.2), c, { sd: 0.7, hl: 0.6 }); }
  leg(21.6, s1, sh1(m(D.A)), 1); leg(36, s2, sh1(m(D.A)));
  tilt(g, 18, 58, pa * 0.07 - (pose === 'cast' ? 0.06 : 0), function () {
    leg(12.6, s2, D.a, 1); leg(45, s1, D.a);
    pt(g, 'M7.6 40 Q7 30 19 30 Q34 26 47 32 Q51 43 43 48.6 Q36 44.6 28 49.4 Q9.6 52 7.6 40 Z', D.a, { sd: 3.4, hl: 1.1 });
    part(g, el(20.6, 39.8, 10.6, 8, 0.06), '#140c26', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 20.8, 40.8, 1.02); [13.4, 17.8, 23.6, 28].forEach(function (x, i) { pen(g, 'M' + (x + 0.6) + ' ' + (i % 3 ? 32 : 33.6) + ' Q' + (x - 2.4 + i * 1.4) + ' 40 ' + (x + 0.2) + ' ' + (i % 3 ? 47.6 : 46), D.h, 1.4); });      // 갈비뼈
    tilt(g, 40, 34, hd, function () {
      pt(g, 'M31 38 Q27 34 22.6 32.4 Q27 29.6 29 29 Q26.4 24 21.4 20.6 Q28.6 20.6 32 22.4 Q30.6 15 27 9.4 Q35 12 39 17 L50 30 Q50 42 42 45.4 Q35 45 31 38 Z', D.h, { sd: 2.6, hl: 1 });      // 연기 갈기
      pt(g, 'M36 25 L34.6 8 L42.6 15.6 Q46 14.4 48.6 15.6 L53.4 7.6 L54.6 20 Q56 23.6 60 26 Q62 28 61 31 Q57.6 33.6 52 34 Q48.6 40 41.4 37.6 Q35 34.6 36 25 Z', D.a, { sd: 2.8, hl: 1.1 });
      pt(g, 'M37.8 13.6 L38.2 21.6 L41.4 17.8 Z', D.face, FLAT);
      if (pose === 'atk' || pose === 'cast') { pt(g, 'M46 33 Q53 32.4 60.2 31 Q57.4 41 50 41.6 Q45 40 46 33 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M47.6 33 L49.6 37 L51.6 32.8 L54 36 L56 32.2 L58 35 L59.8 31.2 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
      else { pen(g, 'M46 34 Q52 34.4 58.4 32.4', D.face, 1.4); pt(g, 'M49.6 33.4 L51 37.2 L52.8 33.6 Z M55.2 32.8 L56.4 36 L57.8 32.6 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
      dot(g, 60, 27.2, 1.5, D.face); eyes(g, 47.6, 24.8, 0.76, pose);
    });
  });
} });
// 그늘 활잡이: 챙 넓은 갓과 초승달 활. 병사와는 머리 꼴로 갈린다
function gat(g, x, y, s) { wrap(g, x, y, 0, s, s, function (g) {
  part(g, el(0, 0, 27, 5.4), D.A, { sd: 1.4, hl: 1.1 }); g.beginPath(); E(g, 0, -0.4, 20, 3.4); g.lineWidth = 0.7; g.strokeStyle = css(m(D.h)); g.stroke(); pt(g, 'M-8.4 -1 L-7 -15.6 Q0 -18 7 -15.6 L8.4 -1 Q0 2.6 -8.4 -1 Z', D.a, { sd: 2.6, hl: 1.1 }); pt(g, 'M-8.4 -4 Q0 -0.4 8.4 -4 L8.4 -1 Q0 2.6 -8.4 -1 Z', D.e, { sd: 0.8, hl: 0 });
  pt(g, 'M-7 -6 Q-19 -7 -25 -16 Q-19 -15.6 -18 -17.6 Q-11 -17 -6 -9.6 Z', D.e, { sd: 1.6, hl: 0.8 }); pen(g, 'M-7 -7.4 Q-14 -10 -20 -14', D.A, 0.8); }); }
function moonBow(g, draw) {      // 손이 (0,0). 초승달이 앞으로 휜다
  pen(g, draw ? 'M-5 -20 L-13 0 L-5 20' : 'M-5 -20 L-5 20', '#efe9ff', 1);
  pt(g, 'M-6 -23 Q11 -15 11 0 Q11 15 -6 23 Q3.4 12 3.4 0 Q3.4 -12 -6 -23 Z', '#cbbfff', { sd: 2, hl: 1.1 }); part(g, function (g) { RR(g, 3, -4.6, 7, 9.2, 2); }, D.A, { sd: 0.8 });
  if (draw) { part(g, cap(-13, 0, 14, 0, 0.8), D.A, { sd: 0.3, hl: 0, ln: 0.6 }); ember(g, 17, 0, 0.62); }
}
mob('gobArcher', { glow: K.duskGlow, lite: function (g, p) { K.duskLite(g, p); if (p === 'atk' || p === 'cast') halo(g, 58, 36, 10, '#ffd257', 0.6); }, draw: function (g, pose, step) {
  if (pose === 'die') { pt(g, 'M8 60 Q14 52 26 51 Q40 50 50 55 Q57 58 57 61 L10 61 Z', D.a, { sd: 2.4 }); tilt(g, 40, 50, 0.34, function () { gat(g, 40, 50, 0.84); }); return freed(g); }
  g.translate(32, 60); g.scale(0.95, 0.95); g.translate(-32, -61.2); var aim = pose === 'atk' || pose === 'cast', h = pose === 'cast' ? [46, 34] : pose === 'atk' ? [46, 39] : pose === 'hit' ? [43, 44] : [47.4, 45.4];
  upper(g, pose, function () { if (!aim) K.duskBack(g, pose); });
  K.duskCoat(g, pose, step, { long: 1, k: { a: '#453a72', A: D.A, e: D.e, lit: LIT, core: CORE } });
  upper(g, pose, function () {
    part(g, circ(32, 28, 11.8), D.face, { sd: 0, hl: 0 }); eyes(g, 37.4, 28.4, 0.98, pose);
    pen(g, 'M21 24 Q22 36 28 40', D.e, 1); [[21.4, 28], [22.6, 32.6], [25, 36.8]].forEach(function (p) { dot(g, p[0], p[1], 1.5, css(m('#cbbfff'))); });      // 갓끈 구슬
    gat(g, 32, 19.8, 0.96);
    if (aim) { part(g, cap(24, 41, 33, h[1] + 1, 2.4), sh1(m(D.a)), { sd: 0.9 }); }
    wrap(g, h[0], h[1], pose === 'cast' ? -0.5 : pose === 'hit' ? -0.4 : pose === 'atk' ? -0.1 : 0.12, 0.8, 0.8, function (g) { moonBow(g, aim); });
    part(g, cap(41, 40.6, h[0] + 3, h[1], 2.5), D.a, { sd: 1.1, hl: 0.8 }); part(g, el(40.4, 39.6, 4.4, 3.5, 0.2), D.h, { sd: 1.4, hl: 0.9 }); part(g, circ(h[0] + 3.6, h[1], 2.5), D.A, { sd: 0.6, hl: 0.7 });
  });
} });
// 그늘 북잡이: 제 몸보다 큰 북. 삼킨 불이 북 속에서 뛴다
mob('gobShaman', { glow: glowOf(30, 0.32, 38), lite: liteOf(33, 41, 17, 0.5, function (g, p) { if (p === 'atk' || p === 'cast') [21, 25].forEach(function (r, i) { g.beginPath(); g.arc(33, 41, r, -0.7, 0.7); g.moveTo(33 - r * 0.76, 41 - r * 0.64); g.arc(33, 41, r, 3.84, 2.44, true); g.lineWidth = 1.6 - i * 0.5; g.strokeStyle = css(rgb('#fff0b8'), 0.9 - i * 0.3); g.stroke(); }); }), draw: function (g, pose, step) {
  function drum(g) { part(g, circ(0, 0, 18.6), '#6b2f57', { sd: 3.4, hl: 1.4 }); part(g, circ(-0.6, -0.4, 14), '#d9cdf2', { sd: 2.4, hl: 0.8 }); for (var i = 0; i < 14; i++) dot(g, Math.cos(i / 14 * 6.283) * 16.3, Math.sin(i / 14 * 6.283) * 16.3, 1.05, css(m(LIT)));
    pen(g, 'M-8 3 Q-9 -8 1 -8.6 Q9 -8 8 0.6 Q6.6 7 0 6 Q-4.6 4.6 -3.4 -0.6 Q-1.6 -4 2.4 -2.4', '#a898d0', 1.8); }      // 가죽에 번진 연기 무늬
  function mallet(g, a) { g.rotate(a); part(g, cap(0, 2, 0, -11, 1.1), '#8a6a50', { sd: 0.5 }); part(g, el(0, -13, 4, 3.6), LIT, { sd: 1.2, hl: 0.8 }); }
  if (pose === 'die') { pt(g, 'M4 60 Q8 53 20 53 Q32 52 40 57 L40 61 L6 61 Z', D.a, { sd: 2 }); wrap(g, 40, 46, 0.4, 0.8, 0.8, drum); eyeX(g, 14, 57, 1.8); eyeX(g, 21.6, 57, 1.8); return freed(g, 22, 22); }
  var pa = pA(pose), up = pose === 'cast', s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0;
  [[24, s1], [41, s2]].forEach(function (L, i) { part(g, el(L[0], 58.6 - L[1], 5.6, 2.6), D.A, { sd: 0.8, hl: 0.8 }); });
  tilt(g, 32, 58, pa * 0.08, function () {
    part(g, cap(18, 34, up ? 9 : 9, up ? 21 : 27, 2.6), D.a, { sd: 1 }); wrap(g, up ? 8.6 : 8.8, up ? 19 : 25, 0, 1, 1, function (g) { mallet(g, up ? 0.3 : -0.3); }); part(g, circ(up ? 8.6 : 8.8, up ? 19.6 : 25.6, 2.8), D.A, { sd: 0.7, hl: 0.7 });
    pt(g, 'M14 34 Q10 21 17.6 13 L14.4 2.8 Q22 5 26.4 9 Q32 7 38.6 9 Q43.6 4.6 50.6 3.6 L47.6 14 Q54 22 50 35 Z', D.a, { sd: 3, hl: 1.2 });      // 귀 달린 두건
    pt(g, 'M19.6 20 Q32 11.6 46.4 20 L46 32 L20 32 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 34.6, 21, 1.04, pose);
    wrap(g, 33 + pa, 42.6, 0, 0.93, 0.93, drum);
    var hx = pose === 'atk' ? 48 : up ? 55.4 : 55, hy = pose === 'atk' ? 31 : up ? 20 : 28; part(g, cap(49, 34, hx, hy, 2.7), D.a, { sd: 1.1, hl: 0.8 }); wrap(g, hx, hy, 0, 1, 1, function (g) { mallet(g, pose === 'atk' ? -2.2 : up ? -0.36 : 0.24); }); part(g, circ(hx, hy, 2.9), D.A, { sd: 0.7, hl: 0.7 });
  });
} });

// 그늘 말잡이: 발이 연기인 까만 조랑말과 작은 그림자. 낚싯대에 삼킨 등불을 매달아 말을 달리게 한다
mob('gobRider', { glow: glowOf(29, 0.3, 40), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 55, p === 'atk' ? 21 : 17, p === 'cast' ? 11 : 9, '#ffc23e', 0.6); }, draw: function (g, pose, step) {
  function lamp(g) { pen(g, 'M0 -7 L0 -4', D.A, 1); part(g, circ(0, 0.6, 4.6), D.A, { sd: 0.6 }); dot(g, 0, 0.6, 3.2, css(m(LIT))); dot(g, -0.2, 0.9, 1.8, css(m(CORE))); pen(g, 'M-1.4 -2.4 L-1.4 3.6 M1.6 -2.4 L1.6 3.6', D.A, 0.7); }
  if (pose === 'die') { pt(g, 'M5 60 Q4 52 16 52 Q24 48 36 51 Q38 44 44 42 L45 46 Q53 48 60 55 Q60 60.6 50 60.6 L10 61 Z', D.a, { sd: 2.6 }); eyeX(g, 48.6, 52, 1.7); pt(g, 'M14 53 Q13 43 23 42 Q31 44 30 52 Q22 55 14 53 Z', D.h, { sd: 1.6 }); return freed(g); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, rear = pose === 'cast' ? -0.2 : pa * 0.08;
  tilt(g, 22, 56, rear, function () {
    pt(g, 'M12 38 Q3 39 3 50 Q7 47 8 49 Q7 55 11 58 Q10 48 17 44 Z', D.h, { sd: 1.6, hl: 0.8 });
    [[17, k], [24, -k], [40, k], [47, -k]].forEach(function (L, i) { var x = L[0], q = L[1]; pt(g, 'M' + (x - 4) + ' 43 Q' + (x - 3) + ' 50 ' + (x - 6 + q) + ' 54 Q' + (x - 9 + q) + ' 57 ' + (x - 6 + q) + ' 60 Q' + (x - 4 + q) + ' 57 ' + (x - 1 + q) + ' 58.6 Q' + (x + 2 + q) + ' 60.4 ' + (x + 5 + q) + ' 57 Q' + (x + 2) + ' 56 ' + (x + 4) + ' 43 Z', i % 3 ? D.A : D.h, { sd: 1.4, hl: 0.8 }); });      // 다리는 연기로 풀린다
    pt(g, 'M10 40 Q9 32 20 32 L40 31 Q49 33 50 41 Q48 48 38 47.4 L20 48 Q10.6 48 10 40 Z', D.a, { sd: 3.2, hl: 1.1 });
    pt(g, 'M36 40 Q35 27 38 19 L37.6 11 L42.6 15.4 Q48 16 51 21 L59.6 29.6 Q61 34 57 36 Q52 36.6 48.6 32.6 Q48 40 47 44 Z', D.a, { sd: 2.6, hl: 1.1 });
    pt(g, 'M41 14 Q33 14 27 9.6 Q28.6 15 31 17 Q26 18 22.6 16.6 Q26 22 30.6 23.6 Q28 26 25 26.6 Q31 31 37.6 30 Q38 21 41 14 Z', D.h, { sd: 1.8, hl: 0.8 });      // 갈기
    pt(g, 'M45.4 23.6 L51 25.6 L46.8 27.8 Z', D.eye, FLAT); dot(g, 57.4, 32, 0.9, D.face); pen(g, 'M41.6 29.6 Q47 31 53 24.6 M43 30.6 L30 37', D.e, 1);
    // 탄 사람
    part(g, cap(27, 39, 31, 46, 2.8), D.A, { sd: 0.8 }); part(g, el(32.6, 47, 3.8, 2), D.A, { sd: 0.5 });
    pt(g, 'M17 40 Q17 28 25 27 Q33 28 34 40 Q26 43 17 40 Z', '#5a4d8e', { sd: 2, hl: 0.9 });
    pen(g, 'M25 34 Q32 6 57 ' + (pose === 'atk' ? 14 : 10), D.A, 2.6); pen(g, 'M25 34 Q32 6 57 ' + (pose === 'atk' ? 14 : 10), '#8a6a50', 1.4);
    pt(g, 'M12 27 Q10 15 19 11 Q18 5 10.6 3.4 Q23 1 29 9 Q36 14 34.6 25 Q24 31.6 12 27 Z', D.h, { sd: 2.6, hl: 1.1 });      // 뾰족 두건
    pt(g, 'M17.6 24.6 Q17.6 14.6 26.4 14 Q34 16 33.4 25 Q25 29 17.6 24.6 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 26.6, 20.6, 0.72, pose);
    part(g, cap(28, 31, 30.6, 29.6, 2), D.a, { sd: 0.7 });
  });
  wrap(g, 57, pose === 'atk' ? 20.4 : pose === 'cast' ? 13 : 16.6, pose === 'hit' ? 0.4 : 0, 1, 1, lamp);
} });
// 그늘 술사: 소매가 바닥까지 끌린다. 두 손 사이에 훔친 불을 굴린다
mob('darkMage', { glow: K.duskGlow, lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var y = p === 'cast' ? 41 : p === 'atk' ? 40 : 45, x = p === 'cast' ? 33 : p === 'atk' ? 52 : 37; halo(g, x, y, p === 'cast' ? 22 : 17, '#ffb23e', 0.62); }, draw: function (g, pose, step) {
  function hat(g) { pt(g, 'M12 24 Q13 12 24 7.6 Q30 2.6 40 3.4 Q50 4.6 54 13 Q48 10 44 12 Q50 17 50.6 26 Q31 17.6 12 24 Z', D.h, { sd: 3.2, hl: 1.2 }); pt(g, 'M10.4 25.4 Q31 14.6 52 26 Q53.4 28.6 51 30 Q31 20 12 29.4 Q9.6 28 10.4 25.4 Z', D.A, { sd: 0.9, hl: 0.9 }); [[21, 14.4], [27, 10.6], [34, 9]].forEach(function (p) { dot(g, p[0], p[1], 1.1, css(m(D.e))); }); dot(g, 54, 14, 2.2, css(m(LIT))); }
  if (pose === 'die') { pt(g, 'M4 60 Q10 52 22 52 Q34 49 46 53 Q58 55 60 61 L6 61 Z', D.a, { sd: 2.4 }); wrap(g, 40, 50, 0.3, 0.8, 0.8, function (g) { g.translate(-31, -24); hat(g); }); return freed(g); }
  if (pose === 'hit') g.translate(0, -1.6);
  var up = pose === 'cast', pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
  upper(g, pose, function () {
    pt(g, 'M22 36 Q31 33 40 36 Q45 48 48 57 L44 60.4 L39 57.4 L33 60.8 L27 57.4 L21 60.6 L15 57 Q19 46 22 36 Z', D.A, { sd: 3, hl: 1 });
    pt(g, 'M28 38 L36 38 L38 58 L33 60 L26.6 57.6 Z', '#5a2f6a', { sd: 1.6, hl: 0 }); [43, 49, 55].forEach(function (y) { dot(g, 32, y, 1, css(m(LIT))); });
    pt(g, up ? 'M24 36 Q14 34 12 22 L18.6 19 Q22 25 28 34 Q30 44 24 47 Q14 47 9 55 Q7 44 14 38 Z' : 'M25 35 Q12 38 5.6 58.6 Q9 58 11.6 60.4 Q16 57 19.6 60 Q22 52 31 48.4 L30 41 Z', D.a, { sd: 3, hl: 1.1 });      // 뒤 소매
  });
  upper(g, pose, function () {
    part(g, circ(32, 28, 12.6), D.face, { sd: 0, hl: 0 }); eyes(g, 36.4, 31, 1.02, pose); g.translate(0, -1.4); hat(g);
  });
  upper(g, pose, function () {
    if (up) { ember(g, 33, 45, 2, '#ffb23e'); pt(g, 'M39 36 Q51 36 56 27 L50 22 Q45 28 37 34 Q38 41 43 43 Q52 45 58 55 Q60 44 51 38 Z', D.a, { sd: 3, hl: 1.1 }); [[14.4, 21, -1], [51.6, 25, 1]].forEach(function (h) { [-2, 0, 2].forEach(function (q) { part(g, cap(h[0] + q, h[1], h[0] + q * 1.6 - h[2] * 1.4, h[1] + 5.6, 1), D.e, { sd: 0.3, hl: 0, ln: 0.7 }); }); }); }      // 훔친 불을 크게 키운다
    else { var fx = pa > 0 ? 7 : 0, fy = pa > 0 ? -5 : 0; pt(g, 'M39 35 Q52 38 58.4 58.6 Q55 58 52.4 60.4 Q48 57 44.4 60 Q43 53 ' + (38 + fx) + ' ' + (49 + fy) + ' L' + (40 + fx * 0.6) + ' ' + (41 + fy * 0.6) + ' Z', D.a, { sd: 3, hl: 1.1 });
      ember(g, 36 + fx * 1.6, 45 + fy, 1.24, '#ffb23e'); [[28.4 + fx * 1.2, 45.6 + fy, 1], [44 + fx * 1.7, 45.6 + fy, -1]].forEach(function (h) { [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0], h[1] + q * 0.7, h[0] + h[2] * 4, h[1] + q * 1.6, 1.05), D.e, { sd: 0.3, hl: 0, ln: 0.7 }); }); }); }
  });
} });
// 그늘 거머리: 빛줄 한 가닥을 물고 삼킨다. 삼킨 빛이 마디마다 꿀꺽꿀꺽 넘어간다
mob('leech', { glow: glowOf(27, 0.3, 42), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var k = p === 'cast' || p === 'atk' ? 1.4 : 1; [[42, 23, 9], [24, 33, 9], [14, 50, 8]].forEach(function (q, i) { halo(g, q[0], q[1], q[2] * k, '#ffc23e', 0.5 - i * 0.08); }); }, draw: function (g, pose, step) {
  function seg(x, y, r, lit, a) { part(g, el(x, y, r, r * 0.92, a || 0), D.a, { sd: r * 0.32, hl: 1.1 }); if (lit) { part(g, el(x, y, r * 0.52, r * 0.46), LIT, { sd: 0.8, hl: 0, ln: 0.7 }); dot(g, x - 0.3, y + 0.2, r * 0.26, css(m(CORE))); } }
  if (pose === 'die') { [[10, 56, 5], [18, 54.6, 6.4], [28, 54, 7.4], [39, 53.6, 8]].forEach(function (q) { seg(q[0], q[1], q[2]); }); part(g, el(50.6, 54, 7.4, 7), D.h, { sd: 2, hl: 1 }); eyeX(g, 51, 53, 2); return freed(g); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, w = pose === 'cast' ? 1.08 : 1, dx = pa * 2.4, dy = pose === 'cast' ? -2 : pa > 0 ? 3 : 0;
  pt(g, 'M4 56 Q1.6 51 5.6 48 Q9 51 11 55 Z', D.h, { sd: 0.8 });
  [[12, 54, 6, 0], [15, 49 + k * 0.4, 7.6, 1], [18, 41, 8.6 * w, 0], [24, 33 + k * 0.5, 9.6 * w, 1], [32.6, 27 + dy * 0.4, 10.2 * w, 0]].forEach(function (q) { seg(q[0] + dx * (1 - q[1] / 60), q[1], q[2], q[3]); });
  tilt(g, 40, 25, pa * 0.12 + (pose === 'cast' ? -0.2 : 0), function () { g.translate(dx, dy);
    part(g, el(43, 24, 13.4, 12.6), D.h, { sd: 3.8, hl: 1.3 });
    part(g, el(50, 27.6, 8.6, 9.2, 0.1), '#7a3560', { sd: 1.4, hl: 0.8 }); part(g, el(50.6, 27.8, 6, 6.6, 0.1), D.face, { sd: 0, hl: 0 });
    for (var i = 0; i < 9; i++) { var a = i / 9 * 6.283 + 0.3, c = Math.cos(a), s = Math.sin(a); pt(g, 'M' + (50.6 + c * 6.2 - s * 1.7).toFixed(2) + ' ' + (27.8 + s * 6.8 + c * 1.7).toFixed(2) + ' L' + (50.6 + c * 2.8).toFixed(2) + ' ' + (27.8 + s * 3).toFixed(2) + ' L' + (50.6 + c * 6.2 + s * 1.7).toFixed(2) + ' ' + (27.8 + s * 6.8 - c * 1.7).toFixed(2) + ' Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }      // 둥근 입의 이빨
    pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', '#7a4a10', 4.2); pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', LIT, 2.8); pen(g, 'M50.6 28 Q57.6 24 55.4 16 Q53.6 9 59.4 4', CORE, 1.1);
    if (pose === 'hit') { eyeX(g, 34, 20, 2.4); eyeX(g, 42.6, 17, 2); } else { eyes(g, 38.6, 20, 0.86, pose); }
  });
} });
// 그늘 박쥐: 귀가 몸만 한 동그란 털뭉치. 입에서 보랏빛 불이 샌다
mob('imp', { glow: glowOf(27, 0.32, 34), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 32, 42, 11, '#ffc23e', 0.5); if (p === 'atk' || p === 'cast') halo(g, 52, 37, p === 'cast' ? 14 : 11, '#a47bff', 0.7); }, draw: function (g, pose, step) {
  function wing(s, up) { wrap(g, 32, 33, 0, s, 1, function (g) { g.rotate(up); pt(g, 'M12 0 Q18 -13 30 -14 Q28 -9 30.6 -4 Q26 -4 25.4 1 Q21.6 0 20.4 5 Q16.6 3 13 6 Z', D.h, { sd: 2, hl: 1 }); pen(g, 'M14 0 Q20 -9 28.6 -12.6 M15 1 L25 0 M15 2.4 L20 4', D.A, 1); }); }
  if (pose === 'die') { pt(g, 'M3 60 Q6 52 16 54 Q21 45 33 46 Q45 46 48 54 Q58 52 61 60 Q50 57.6 46 61 L18 61 Q14 57.6 3 60 Z', D.a, { sd: 2.8 }); pt(g, 'M22 48 Q12 46 11 37 Q21 38 28 46 Z M42 48 Q52 46 53 37 Q43 38 36 46 Z', D.h, { sd: 1.4 }); eyeX(g, 28, 53.4, 2); eyeX(g, 39, 53.4, 2); return freed(g); }
  var pa = pA(pose), up = step === 1 ? -0.4 : step === 2 ? 0.35 : pose === 'atk' ? -0.5 : pose === 'hit' ? 0.5 : pose === 'cast' ? -0.6 : -0.05, fire = pose === 'atk' || pose === 'cast', y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0;
  g.translate(0, y0 + 2); tilt(g, 32, 34, pa * 0.14, function () {
    wing(-1, up); wing(1, up);
    pt(g, 'M27 44 L25.6 51 L29.6 48.6 L31.4 52 L33 48 Z M37 44 L38.4 51 L41 47.6 L43.4 50 L42 43 Z', D.A, { sd: 0.8 });
    pt(g, 'M22 23 Q9 19 9.6 2.6 Q23 5 30 17 Z', D.a, { sd: 2.4, hl: 1.1 }); pt(g, 'M42 23 Q55 19 54.4 2.6 Q41 5 34 17 Z', D.a, { sd: 2.4, hl: 1.1 }); pt(g, 'M22 18.6 Q14 15 13.4 7 Q21 9.6 25.6 16 Z M42 18.6 Q50 15 50.6 7 Q43 9.6 38.4 16 Z', '#7a3f8a', { sd: 1, hl: 0, ln: 0.7 });      // 큰 귀
    part(g, circ(32, 31.4, 16.6), D.a, { sd: 4.6, hl: 1.4 }); pt(g, 'M25 17 L27.6 11.6 L30.6 15.6 L33.6 10.6 L36 15.6 L39.6 12.4 L39.4 18 Z', D.a, { sd: 0.8, hl: 0.8, ln: 0.8 });
    part(g, el(31.4, 42, 6.4, 5.2), '#1b1233', { sd: 0, hl: 0, ln: 0.8 }); ember(g, 31.4, 42.6, 0.62);
    if (pose === 'hit') { eyeX(g, 27.6, 27.6, 3); eyeX(g, 42, 27.6, 3); } else eyes(g, 35.6, 26.4, 1.16, pose);
    if (fire) { pt(g, 'M34 33 Q41 30.6 46.6 33 Q46 38 40 38.4 Q35 38 34 33 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M35.6 32.6 L37 35.6 L38.6 32 Z M42 31.8 L43.4 35 L45 32.4 Z', D.eye, { sd: 0, hl: 0, ln: 0.4 }); }
    else { pen(g, 'M34 34 Q39 36.6 45 33.6', D.face, 1.3); pt(g, 'M36.4 34.8 L37.8 38.6 L39.4 35.4 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); }
  });
  if (fire) wrap(g, pose === 'cast' ? 50 : 52, 38, 1.5, 0.94, 0.94, function (g) { vfire(g, 0, 0, 1); }); vfire(g, 32, 9.6, 0.62);
} });
// 그늘 날개: 돌로 굳은 두 날개로 몸을 감싼 방패꼴. 싸울 때만 열린다
mob('gargoyle', { glow: glowOf(27, 0.32, 36), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var o = p === 'atk' || p === 'cast'; halo(g, 32 + pA(p), o ? 40 : 38, o ? 19 : 10, '#ffc23e', o ? 0.66 : 0.5); }, draw: function (g, pose, step) {
  var ST = '#6d6892', ST2 = '#8f8ab4';
  function shut(g, s, c) { wrap(g, 32, 0, 0, s, 1, function (g) {      // 접은 날개 반쪽: 위는 갈고리, 아래는 깃 끝 넷
    pt(g, 'M1 26 Q3 17 12 15 Q17 13 18.6 4.6 Q24.6 12 24.6 24 Q25 38 17 49 L15 57 L11.4 51.6 L8.6 58.6 L5.6 53 L2 60 Q0 44 1 26 Z', c, { sd: 4.4, hl: 1.5 });
    pen(g, 'M14 17 Q18 30 14.6 48 M10 18 Q13 32 9 52 M5.6 20.6 Q7.6 36 5 53', sh2(m(c)), 1.3); }); }
  function wide(g, s) { wrap(g, 32, 28, 0, s, 1, function (g) { pt(g, 'M4 6 Q12 -9 26.6 -21 Q30 -10 29 2 Q26 0 24.6 8 Q21 6 18.6 14 Q15 11.6 12 19 Q8 14 4 16 Z', ST, { sd: 3.4, hl: 1.5 }); pen(g, 'M8 4 Q18 -6 25.6 -17 M9 7 L24 5 M9 10 L18 12', sh2(m(ST)), 1.2); }); }
  if (pose === 'die') { pt(g, 'M4 60 L7 51 L16 53 L20 46 L29 52 L34 48 L38 53 L48 45 L51 53 L59 52 L61 60.6 Z', ST, { sd: 2.8, hl: 1.2 }); pen(g, 'M20 47 L22 54 L19 60 M48 46 L45 54 L49 60 M34 49 L32 56', sh2(m(ST)), 1.3); eyeX(g, 29.6, 56, 1.6); eyeX(g, 38, 56, 1.6); return freed(g); }
  var pa = pA(pose), open = pose === 'atk' || pose === 'cast', y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0;
  g.translate(0, y0 + 2.4); tilt(g, 32, 36, pa * 0.12, function () {
    if (open) { wide(g, -1); wide(g, 1);
      pt(g, 'M21 27 Q32 21 43 27 Q44 43 38 53 L35 50 L32 58.6 L29 50 L26 53 Q20 43 21 27 Z', D.a, { sd: 3, hl: 1.1 }); part(g, circ(32, 40, 6.4), D.A, { sd: 0.8 }); dot(g, 32, 40, 5, css(m(LIT))); dot(g, 31.8, 40.2, 3, css(m(CORE))); pen(g, 'M29.8 35.6 L29.8 44.4 M34.2 35.6 L34.2 44.4', D.A, 0.9);
      [[19, 38, 1], [46, 37, 1]].forEach(function (h) { part(g, cap(h[0] < 32 ? 23 : 41, 31, h[0], h[1], 2.6), D.a, { sd: 1 }); [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0] + q * 0.6, h[1], h[0] + q + (h[0] < 32 ? 0 : 2), h[1] + 5, 0.9), ST2, { sd: 0.3, hl: 0, ln: 0.7 }); }); });
    } else { g.save(); g.translate(0, -1.4); part(g, el(32, 37, 12, 18), D.face, { sd: 0, hl: 0 }); ember(g, 32, 40, 0.9); shut(g, -1, sh1(m(ST))); shut(g, 1, ST); g.restore(); }
    pt(g, 'M18.6 23 Q17 14 23 9.6 L20.6 2.6 L28 7 Q32 5.6 36 7 L43.4 2.6 L41 9.6 Q47 14 45.4 23 Q32 31 18.6 23 Z', D.a, { sd: 2.6, hl: 1.2 }); pt(g, 'M22 20 Q32 14 43 20 Q42.6 25.4 32.4 26.4 Q22.4 25.4 22 20 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 34, 20.6, 0.86, pose);
  });
  vfire(g, 32, 5.6, 0.5);
} });
// 그늘 투사: 어깨에 문짝을 진 큰 그림자와 망치. 병사의 두 배 부피
mob('demon', { glow: glowOf(31, 0.36, 36), lite: liteOf(31, 44, 14, 0.5, function (g, p) { if (p === 'atk') { curve(g, 38, 4, 60, 10, 61, 36, css(rgb('#e9e0ff'), 0.85), 2.2); } }), draw: function (g, pose, step) {
  function door(g, x, y, a, c) { wrap(g, x, y, a, 1, 1, function (g) { part(g, function (g) { RR(g, -9.6, -7.6, 19, 15, 2.6); }, c, { sd: 3, hl: 1.3 }); pen(g, 'M-3 -7 L-3 7 M3 -7 L3 7', sh2(m(c)), 1); pen(g, 'M-8.6 -3.8 L8.4 -3.8 M-8.6 4 L8.4 4', '#9a7c34', 1.8); [-6.6, 0, 6.6].forEach(function (q) { dot(g, q, -3.8, 0.9, css(m('#ffe2a0'))); dot(g, q, 4, 0.9, css(m('#ffe2a0'))); }); }); }
  function ham(g) { part(g, cap(0, 10, 0, -22, 1.7), '#5a463c', { sd: 0.8 }); pt(g, 'M-11 -33 L10 -33 L12 -30 L12 -20 L10 -17 L-11 -17 L-13 -20 L-13 -30 Z', '#7d7aa0', { sd: 3.2, hl: 1.4 }); pen(g, 'M-8 -32.6 L-8 -17.4 M7 -32.6 L7 -17.4', D.A, 1.8); pen(g, 'M-2 -31 L1 -27 L-2 -24 L1.4 -20', '#b9a4ff', 1.2); }
  function helm(g) { pt(g, 'M22 20 Q7 21 7 9 Q7 4 11 1.6 Q10.6 9.6 15 11 Q18 11.6 25 10 Z M40 20 Q55 21 55 9 Q55 4 51 1.6 Q51.4 9.6 47 11 Q44 11.6 37 10 Z', '#cbbfff', { sd: 2, hl: 1 }); pt(g, 'M18 30 Q16 10 31 9 Q46 10 44.6 30 Q31 37 18 30 Z', D.h, { sd: 3, hl: 1.2 }); pt(g, 'M20.6 20 Q31 16 44 20 L43.6 28 L34 31 L21 28 Z', D.face, { sd: 0, hl: 0 }); pt(g, 'M30.4 9 L34.4 9 L34 24 L32.4 26 L31 24 Z', D.a, { sd: 0.8, hl: 0.6 }); }
  if (pose === 'die') { pt(g, 'M3 60 Q6 52 18 52 Q32 48 46 53 Q58 54 61 61 L5 61 Z', D.a, { sd: 2.4 }); door(g, 13, 52, 0.3, D.h); wrap(g, 40, 50, 0.7, 0.74, 0.74, function (g) { g.translate(-31, -22); helm(g); eyeX(g, 27, 24, 2.4); eyeX(g, 38.6, 24, 2.4); }); return freed(g); }
  var pa = pA(pose), s1 = step === 1 ? 2 : 0, s2 = step === 2 ? 2 : 0; squash(g, 33.6, 60, 0.92, 0.92, function () { if (pose === 'atk') g.translate(-3.4, 0);
  [[23, s1, 0], [41, s2, 1]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 5, 48, 10, 11 - L[1], 3); }, L[2] ? D.A : sh1(m(D.A)), { sd: 1.6, hl: 0.9 }); part(g, el(L[0] + 1, 59 - L[1], 6.6, 2.4), D.A, { sd: 0.7, hl: 0.8 }); });
  upper(g, pose, function () {
    g.translate(-2.6, 0); if (pose !== 'atk') wrap(g, 54.6, pose === 'cast' ? 33 : 37, pose === 'hit' ? 0.3 : 0.02, 0.9, 0.9, ham);
    door(g, 13, 36.4, -0.28, sh1(m(D.h)));
    part(g, cap(11, 42, 12, 50, 3.8), D.a, { sd: 1.4 }); part(g, circ(12, 52, 4.2), D.A, { sd: 1, hl: 0.8 });
    pt(g, 'M14 38 Q18 30 31 30 Q45 30 49 38 Q50 48 44 55 Q31 59 19 55 Q13 48 14 38 Z', D.a, { sd: 4.4, hl: 1.3 }); part(g, function (g) { RR(g, 18, 51, 27, 4.6, 1.6); }, '#4a382c', { sd: 1 });
    part(g, circ(31, 43, 7.2), D.A, { sd: 1, hl: 0.7 }); dot(g, 31, 43, 5.6, css(m(LIT))); dot(g, 30.8, 43.2, 3.4, css(m(CORE))); pen(g, 'M28.4 38 L28.4 48 M33.6 38 L33.6 48', D.A, 1);
    g.save(); g.translate(-1.6, 0); helm(g); eyes(g, 32.4, 24.6, 0.94, pose); g.restore();
    if (pose === 'atk') wrap(g, 46, 36, 2.05, 0.8, 0.8, ham);
    var hx = pose === 'atk' ? 46.6 : 54.6, hy = pose === 'atk' ? 37 : pose === 'cast' ? 41 : 47; part(g, cap(50, 40, hx, hy, 3.8), D.a, { sd: 1.4 }); door(g, 50.6, 36, 0.28, D.h); part(g, circ(hx, hy, 4.2), D.A, { sd: 1, hl: 0.9 });
  });
  vfire(g, 29 + pa * 5, 9, 0.6);
  });
} });

// 그늘 자객: 바닥에 납작한 그림자, 거기서 윗몸만 솟았다. 삼킨 빛은 그림자 물 밑에 가라앉아 비친다
mob('shade', { glow: glowOf(27, 0.3, 40), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 24, 56, 11, '#ffc23e', 0.55); if (p === 'atk') { curve(g, 34, 16, 62, 24, 56, 50, css(rgb('#e9e0ff'), 0.9), 1.8); curve(g, 58, 14, 66, 34, 40, 48, css(rgb('#e9e0ff'), 0.7), 1.4); } }, draw: function (g, pose, step) {
  function knife(g) { part(g, cap(0, 4, 0, -1, 1.3), D.A, { sd: 0.5 }); pt(g, 'M-2.4 -2 Q-4.6 -12 3.4 -20 Q3.6 -10 2.6 -2 Z', '#cbbfff', { sd: 1.4, hl: 0.9 }); part(g, function (g) { RR(g, -3.8, -2.8, 7.6, 2.2, 1); }, D.e, { sd: 0.5 }); }
  var pa = pA(pose), k = step === 1 ? 2 : step === 2 ? -2 : 0, low = pose === 'die' ? 16 : pose === 'hit' ? 4 : 0;
  pt(g, 'M' + (3 - k) + ' 56 Q8 50 18 51.6 Q32 47.6 46 51 Q57 50 ' + (61.4 + k * 0.4) + ' 55.6 Q56 60.6 44 59.6 Q32 62.4 20 59.8 Q7 61 ' + (3 - k) + ' 56 Z', D.A, { sd: 1.6, hl: 1.2 });
  part(g, el(23, 56, 5, 2.2), LIT, { sd: 0.6, hl: 0, ln: 0.6 }); dot(g, 22.6, 56, 1.6, css(m(CORE)));
  if (pose === 'die') { pt(g, 'M30 54 Q33 40 41 42 Q50 44 51 54 Q41 58 30 54 Z', D.h, { sd: 1.6 }); eyeX(g, 37.6, 50, 1.7); eyeX(g, 45, 50, 1.7); wrap(g, 9, 48, -0.5, 0.7, 0.7, knife); return freed(g); }
  tilt(g, 32, 58, pa > 0 ? 0.24 : pa < 0 ? -0.2 : 0, function () { g.translate(0, low);
    pt(g, 'M27 28 Q16 30 11 25 Q9 21 3 20.6 Q5 26 3.6 30 Q9 33 14 35 Q21 37 29 34 Z', D.e, { sd: 1.8, hl: 0.8 });      // 뒤로 흐르는 목도리
    var L = pose === 'atk' ? [20, 42, -0.9] : pose === 'cast' ? [15, 22, -0.4] : [13.6, 43, -0.5]; part(g, cap(23, 37, L[0], L[1], 2.6), sh1(m(D.a)), { sd: 0.9 }); wrap(g, L[0], L[1], L[2], 0.92, 0.92, knife); part(g, circ(L[0], L[1], 2.6), D.A, { sd: 0.6, hl: 0.7 });
    pt(g, 'M19 ' + (56 - low) + ' Q26 48 21 36 Q31 29 42 36 Q38 47 47 ' + (56 - low) + ' Q40 53 37 57 Q33 52 29 57 Q25 53 19 ' + (56 - low) + ' Z', D.a, { sd: 3.2, hl: 1.1 }); pen(g, 'M23 37 L38 49 M41 37 L27 49', D.A, 1.8);
    pt(g, 'M15.6 29 Q13.6 16 24 11.6 Q26 6 20.6 2.4 Q32 3.6 37 10.6 Q48.6 15 47.4 28 Q32 39 15.6 29 Z', D.a, { sd: 3.4, hl: 1.2 });      // 물방울꼴 두건
    pt(g, 'M20 21.6 Q33 15.6 47 21.6 Q47 28 44 29 Q32 33 21 28.4 Q19.6 25 20 21.6 Z', D.face, { sd: 0, hl: 0 }); eyes(g, 36, 23.8, 0.96, pose, null, 1.06);
    var R = pose === 'atk' ? [50, 33, 1.2] : pose === 'cast' ? [50, 20, 0.4] : pose === 'hit' ? [47, 42, 0.1] : [50, 41, 0.42]; part(g, cap(40.6, 37, R[0], R[1], 2.6), D.a, { sd: 1, hl: 0.8 }); wrap(g, R[0], R[1], R[2], 0.92, 0.92, knife); part(g, circ(R[0], R[1], 2.7), D.A, { sd: 0.6, hl: 0.7 });
  });
  vfire(g, 35 + pa * 9, 8.6 + low + (pa ? 1.6 : 0), 0.52);
} });
// 그늘 불개: 옛이야기의 빛 도둑. 해를 물어 왔다. 자랑스러워서 꼬리가 선다
function sun(g, x, y, r, a) { part(g, function (g) { for (var i = 0; i < 24; i++) { var q = i / 24 * 6.2832 + (a || 0), k = i % 2 ? r : r * 1.42; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * k, y + Math.sin(q) * k); } g.closePath(); }, '#ff9a2e', { sd: 1, hl: 0.6, ln: 0.9 }); dot(g, x, y, r * 0.92, css(m(LIT))); dot(g, x - r * 0.14, y - r * 0.12, r * 0.55, css(m(CORE))); }
function fur(g, l, s) { l.forEach(function (q, i) { wrap(g, q[0], q[1], q[2], q[3] * s, q[3] * s, function (g) { pt(g, 'M-6 5 Q-9 -4 -3 -9 Q-3.6 -5 -1 -4 Q0 -10 4.4 -14 Q3.4 -7 6 -4 Q8.6 1 6 5 Z', i % 2 ? '#a06bff' : '#7d4fe0', { sd: 1.4, hl: 0.7, ln: 0.9 }); pt(g, 'M-2.6 5 Q-3.6 0 0 -4 Q3.8 0 3 5 Z', '#ff9a4a', FLAT); }); }); }
mob('hellhound', { glow: function (g) { halo(g, 32, 38, 28, '#8a76ff', 0.3); halo(g, 20, 24, 18, '#a06bff', 0.4); }, lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); var y = p === 'atk' ? 41 : p === 'cast' ? 27 : 38; halo(g, p === 'atk' ? 50 : 52, y, p === 'cast' ? 14 : 12, '#ffb23e', 0.7); }, draw: function (g, pose, step) {
  if (pose === 'die') { fur(g, [[14, 50, -0.2, 0.6], [23, 49, 0, 0.6]], 1); pt(g, 'M4 58 Q4 50 15 51 Q26 48 35 51 Q36 43 46 43 Q57 45 60 55 Q60 60.6 50 60.6 L12 60.8 Q4 61 4 58 Z', D.A, { sd: 2.6, hl: 1.2 }); pt(g, 'M39 44 Q31 45 31 54 Q36 55 41 49 Z', D.a, { sd: 1 }); eyeX(g, 48.6, 51, 2); return freed(g); }
  if (pose === 'atk') g.translate(-3, -0.6);
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.3 : pa * 0.12, B = '#372b5c';
  function leg(x, up, c) { part(g, function (g) { RR(g, x - 3.6, 44, 7.4, 14 - up, 3); }, c, { sd: 1.2, hl: 0.9 }); part(g, el(x + 1.2, 58 - up, 4.8, 2.4), c, { sd: 0.7, hl: 0.8 }); }
  leg(20.6, s1, D.A); leg(35, s2, D.A);
  tilt(g, 18, 58, pa * 0.08 - (pose === 'cast' ? 0.05 : 0), function () {
    pt(g, 'M12 38 Q2 36 3.4 25 Q5.6 16 13 18 Q18 21 14.6 26 Q11 26 10.4 23 Q7 29 16 33 Z', B, { sd: 1.6, hl: 1 }); fur(g, [[14, 19, 0.3, 0.5]], 1);      // 말린 꼬리
    fur(g, [[15, 30, -0.3, 0.86], [23, 27.6, -0.05, 1.04], [31, 28, 0.1, 0.9]], 1);
    leg(12.4, s2, B); leg(43, s1, B);
    pt(g, 'M7 41 Q6.6 31 18 30.6 Q34 28 46 33 Q50 43 43 50 Q28 53 15 51 Q7.4 50 7 41 Z', B, { sd: 3.6, hl: 1.3 }); pen(g, 'M16 38 L20 42 L17.6 46 M25 36 L28 41 L25.6 45 L28 48', '#ff8a3e', 1.3);      // 살갗 밑의 불
    tilt(g, 38, 38, hd, function () {
      pt(g, 'M26 34 Q24 18 36 15.4 Q48 13.6 52 21.6 Q59 24 59.6 29 Q58 33 50 33.6 L49 43 Q42 47 33 43.6 Q27 40 26 34 Z', B, { sd: 3.4, hl: 1.3 });
      sun(g, 53, 37.6, 6.4, 0.1);
      pt(g, 'M46 32 Q52 33.4 59.4 30.4 L58.4 33.4 L56 32.6 L54.4 36.4 L52.4 33.4 L50 36.8 L48.4 33.2 Z', D.eye, { sd: 0, hl: 0, ln: 0.5 }); pt(g, 'M36 36 Q43 41 45.6 44 Q52 46.6 57 43.4 Q55 49 47.6 49 Q38 47.6 36 36 Z', B, { sd: 1, hl: 0.6 });      // 위아래 턱
      pt(g, 'M35 17 Q24 14 20.6 21 Q19.6 29 25 33.6 Q30 30 32 24 Z', D.a, { sd: 1.6, hl: 1 }); pt(g, 'M44 15.6 Q46 8 53 8.6 Q55.6 13 50 19.6 Z', D.a, { sd: 1.2, hl: 1 });
      dot(g, 58.6, 25.6, 1.7, D.face); if (pose === 'hit') { eyeX(g, 39, 24.6, 2.2); eyeX(g, 48.6, 24, 1.9); } else eyes(g, 43.6, 24, 0.86, pose);
    });
  });
  vfire(g, 39 + pa * 4, pose === 'cast' ? 11 : 14, 0.6);
} });
// 그늘 눈: 반쯤 열린 두 짝 문, 그 틈에 세로로 선 눈 하나. 왕의 문 투구와 한 핏줄이다
mob('spireEye', { glow: glowOf(29, 0.42, 32), lite: function (g, p) { if (p === 'die') return K.duskLite(g, 'die'); halo(g, 32, 31, p === 'cast' ? 20 : 13, '#ffd257', 0.45); if (p === 'cast' || p === 'atk') { var q = [[2, 31, 62, 31]]; if (p === 'cast') q.push([32, 2, 32, 62]); q.forEach(function (l) { line(g, l, css(rgb('#b69aff'), 0.75), 3.4); line(g, l, css(rgb('#ffffff'), 0.95), 1.2); }); } }, draw: function (g, pose, step) {
  var pa = pA(pose), op = pose === 'cast' ? 3 : pose === 'atk' ? 2 : pose === 'hit' ? -5.6 : step ? -0.8 : 0, KG = K.KG, y0 = step === 1 ? 1.4 : step === 2 ? -1 : 0, die = pose === 'die';
  function leaf(g, s, c) { wrap(g, 32, 0, 0, s, 1, function (g) { var x = 9 + op; pt(g, 'M' + x + ' 14 L' + (x + 13) + ' 8 L' + (x + 13) + ' 51 L' + x + ' 48 Z', c, { sd: 2.6, hl: 1.2 }); pen(g, 'M' + (x + 0.4) + ' 19 L' + (x + 12) + ' 14.6 M' + (x + 0.4) + ' 42.6 L' + (x + 12) + ' 44.6', KG.old, 2.2); pen(g, 'M' + (x + 6.6) + ' 21 L' + (x + 6.6) + ' 40', sh2(m(c)), 1); [[3, 18], [9.4, 15.6], [3, 43], [9.4, 44.2]].forEach(function (q) { dot(g, x + q[0], q[1], 0.8, css(m('#ffe2a0'))); }); g.beginPath(); E(g, x + 3.6, 32, 2, 2.8); g.lineWidth = 2.2; g.strokeStyle = css(ink(m(KG.gold))); g.stroke(); g.lineWidth = 1.1; g.strokeStyle = css(m(KG.gold)); g.stroke(); }); }
  if (die) { pt(g, 'M4 60 Q14 54 32 55 Q50 54 60 60.6 L6 61 Z', D.A, { sd: 1.4 }); tilt(g, 16, 55, -1.2, function () { g.translate(-20, 24); squash(g, 32, 31, 0.8, 0.8, function () { leaf(g, 1, KG.door); }); }); tilt(g, 44, 54, 1.4, function () { g.translate(24, 22); squash(g, 32, 31, 0.8, 0.8, function () { leaf(g, -1, KG.door); }); }); return freed(g); }
  g.translate(pa * 1.6, y0); tilt(g, 32, 32, pa * 0.08, function () {
    [['M14 18 Q4 14 5 5 Q8 9 11 7', 0], ['M10 34 Q3 34 2.6 42 Q6 40 8 43', 0], ['M16 48 Q9 52 11 60', 1], ['M25 52 Q21 57 25 62', 1], ['M39 52 Q43 57 38.6 62', 1], ['M48 48 Q55 52 52.6 60', 1], ['M54 34 Q61 34 61.4 42 Q58 40 56 43', 0], ['M50 18 Q60 14 59 5 Q56 9 53 7', 0]].forEach(function (q) { pen(g, q[0], D.h, 2.4); });      // 둘레의 검은 실
    pt(g, 'M32 3.6 Q45 9 45.6 31 Q45 53 32 58.6 Q19 53 18.4 31 Q19 9 32 3.6 Z', '#0b0716', { sd: 0, hl: 0 });
    var h = pose === 'hit' ? 0.4 : 1;
    squash(g, 32, 31, h, 1, function () { pt(g, 'M32 8 Q44.6 19 44.6 31 Q44.6 43 32 54 Q19.4 43 19.4 31 Q19.4 19 32 8 Z', '#efe8ff', { sd: 3, hl: 0 }); part(g, el(33, 31, 8.4, 11), '#7a4fe0', { sd: 2, hl: 0.8 }); pt(g, 'M33 21 Q37.4 31 33 41 Q28.6 31 33 21 Z', LIT, { sd: 0, hl: 0, ln: 0.9 }); dot(g, 30, 25.6, 1.9, '#ffffff'); pen(g, 'M23 40 Q25 43 28 45 M42 20 Q40 16 37 13.6', '#b98fd0', 0.7); });
    leaf(g, -1, sh1(m(KG.door))); leaf(g, 1, KG.door);
    pt(g, 'M13 12 Q8 12 5.6 6 Q14 7.6 20 4 Q32 1.6 44 4 Q50 7.6 58.4 6 Q56 12 51 12 Q32 6.6 13 12 Z', KG.roof, { sd: 1.4, hl: 1 });      // 문지붕
  });
  vfire(g, 32 + pa * 2.6, 5.4 + y0, 0.44);
} });

// 이름 없는 그늘: 저쪽 세계에서 문 앞을 지키다 간 열 사람. 부러진 관과 해진 날개, 제 병과의 무기. 얼굴 자리는 비었고 가슴의 등롱만 저마다 다른 고리 빛으로 켜져 있다
//   열 벌: dusk_nameless(보병) · dusk_nameless_1 … _9. 싸움터에서는 태어난 차례대로 서로 다른 이가 선다
var NML = [['#5c6a9c', 'sword', 'sword'], ['#8a5a3c', 'lance', 'spear'], ['#4f86a8', 'lance', 'halberd'], ['#2f7f86', 'lance', 'trident'], ['#8c7a34', 'lance', 'pike'], ['#4f7a48', 'bow', 'lbow'], ['#a0603a', 'staff', 'staff'], ['#a89a78', 'wand', 'cross'], ['#8a5aa8', 'staff', 'orb'], ['#7a3450', 'staff', 'sstaff']];
function nameless(i) {
  var R = K.RING_C[i], V = NML[i], coat = mix(m(V[0]), m(D.A), 0.34);
  function crown(g) { pt(g, 'M-9 3 L-10.6 -6 L-5.6 -1.6 L-3 -8.6 L0 -2 L2 -4 L4 -1.4 L6 -2.6 L10.4 -6.6 L9.4 3 Q0 5.6 -9 3 Z', '#a99a6a', { sd: 1.6, hl: 1 }); dot(g, -3, -8.6, 1.3, css(m(R))); dot(g, -10.4, -6, 1.1, css(m(R))); }
  function wing(g, s) { wrap(g, 27, 40, 0, s, 1, function (g) { pt(g, 'M0 0 Q-8 -20 -23 -25 Q-22 -19 -25.6 -16 Q-20 -14 -23 -9 Q-17 -9 -19 -3 Q-13 -4 -12.6 2 Q-7 0 -5 6 Z', '#7b749a', { sd: 2.6, hl: 1.1 }); pen(g, 'M-3 -2 Q-10 -14 -20 -21 M-5 1 L-18 -8 M-5 3 L-13 -2', D.A, 1); }); }
  return { g: 'dusk', glow: function (g) { halo(g, 32, 36, 26, '#8a76ff', 0.32); halo(g, 32, 42, 18, R, 0.3); }, lite: function (g, p) { if (p === 'die') { halo(g, 25, 26, 17, R, 0.6); shine(g, 14, 17, 3, '#fff3c0'); shine(g, 36, 13, 2.4, '#fff3c0'); return; } halo(g, 31 + pA(p) * 2, 44.6, p === 'cast' ? 17 : 11, R, 0.6); }, draw: function (g, pose, step) {
    if (pose !== 'die') { g.translate(32, 60); g.scale(0.92, 0.92); g.translate(-31, -59.6); }
    if (pose === 'die') { pt(g, 'M6 60 Q10 52 22 52 Q34 49 46 53 Q57 55 59 61 L8 61 Z', coat, { sd: 2.4 }); wrap(g, 42, 51, 0.24, 1, 1, crown); part(g, function (g) { K.star5(g, 25, 26, 6.6, 0.2); }, R, { sd: 1.2, hl: 1 }); return; }
    var h = handAt(pose), a = pose === 'atk' ? 1.05 : pose === 'cast' ? -0.12 : pose === 'hit' ? -0.5 : 0.06, wp = { cat: V[1], kind: V[2] === 'pike' ? 'spear' : V[2], t: 6, m: ['#c9c2e6', '#8d86b8', '#5a5284'], acc: '#a99a6a', gem: R, orb: R, grade: 0 };
    [[26, step === 1 ? 2 : 0], [36.6, step === 2 ? 2 : 0]].forEach(function (L, j) { part(g, function (g) { RR(g, L[0] - 3.2, 50, 6.8, 9 - L[1], 2.2); }, D.A, { sd: 1.2 }); part(g, el(L[0] + 1.2, 59 - L[1], 4.6, 2.1), D.A, { sd: 0.6, hl: 0.8 }); });
    upper(g, pose, function () {
      wing(g, 1); wrap(g, 9, 0, 0, 1, 1, function (g) { wing(g, -0.86); }); K.duskBack(g, pose);
      pt(g, 'M22 37 Q31 34 40 37 Q44 46 45.6 55 L41 57.6 L36.6 54.6 L31 58 L25.6 54.6 L21 57.6 L16.6 55 Q18 46 22 37 Z', coat, { sd: 3.6, hl: 1.2 }); pen(g, 'M25 37.6 L31 44 L37.4 37.6', '#a99a6a', 1.8); pen(g, 'M18.6 51.6 Q31 56 43.6 51.6', '#a99a6a', 1.5);
      part(g, circ(31, 44.6, 5.8), D.A, { sd: 0.8 }); dot(g, 31, 44.6, 4.4, css(m(R))); dot(g, 30.8, 44.8, 2.4, css(m('#fffbe8'))); pen(g, 'M29 40.8 L29 48.4 M33 40.8 L33 48.4', D.A, 0.8);
      pt(g, 'M16 28 Q14 11 31 10.4 Q47.4 11 46.6 27 Q45 37 38 39.6 Q31 42 24 41.6 Q15.4 38 16 28 Z', D.A, { sd: 2.6, hl: 1.2 });      // 머리칼의 그림자
      pt(g, 'M22 26 Q22.6 15 34 15 Q45.4 15 45.6 25 Q45 36 36 38 Q24.6 37 22 26 Z', '#cfc7e6', { sd: 4, hl: 1.1 }); pt(g, 'M20.6 29 Q18 13 32 12.6 Q45.6 12.6 46.4 22 Q39 16.6 30.6 18.4 Q24 20.6 23.4 30 Z', D.a, { sd: 1.2, hl: 0.8 });
      wrap(g, 31, 11.6, pose === 'hit' ? -0.24 : -0.08, 1.1, 1.1, crown);
      g.save(); g.translate(h[0], h[1]); g.rotate(V[1] === 'bow' ? 0 : a); if (V[1] === 'bow') g.translate(1, -4); g.scale(0.86, 0.86); DS.artWeapon(g, wp); g.restore();
      part(g, cap(41, 40.6, h[0], h[1], 2.5), coat, { sd: 1.1, hl: 0.8 }); part(g, el(40.6, 39.6, 4.4, 3.5, 0.2), coat, { sd: 1.4, hl: 0.9 }); part(g, circ(h[0], h[1], 2.5), D.A, { sd: 0.6, hl: 0.7 });
    });
    vfire(g, 30 + pA(pose) * 5, 5.4, 0.42);
  } };
}
mob('nameless', nameless(0)); for (var ni = 1; ni < 10; ni++) add('dusk_nameless_' + ni, nameless(ni));
var unitA = DS.unitSprite, NC = 0;
DS.unitSprite = function (u) { if (u && u.type === 'nameless' && u.side === 'enemy' && !u.nm6) { u.nm6 = 1; if (u.sprite === 'dusk_nameless') { var n = NC++ % 10; if (n) u.sprite = 'dusk_nameless_' + n; } } return unitA.apply(this, arguments); };
at('harpy', [31], { sprite: 'dusk_gargoyle', name: '그늘 날개' });

// ───────── 보스 (어스름이 앉은 모습과 걷힌 모습이 함께 만들어진다) ─────────
// 2화 늑대골 어미늑대: 밤의 하나뿐인 불을 입에 물었다. 배 밑에 새끼가 숨어 있다
var WF = { a: '#34508c', A: '#1f2f5c', h: '#6d8fcf', b: '#b9cdf0', s: '#eaf2ff' };
function lampH(g, r) { pt(g, 'M-5.6 -3 L5.6 -3 L7 10 L-7 10 Z', '#5a3a22', { sd: 0.8 }); pt(g, 'M-4.2 -1.4 L4.2 -1.4 L5.2 8.4 L-5.2 8.4 Z', LIT, { sd: 0, hl: 0, ln: 0.6 }); ember(g, 0, 4.4, 0.66, '#ff9a2e'); pen(g, 'M0 -1 L0 -0.4', '#5a3a22', 1); pt(g, 'M-7 -3 Q0 -7.4 7 -3 L6 -1.6 L-6 -1.6 Z', '#7a5232', { sd: 0.6, hl: 0.7 }); part(g, function (g) { RR(g, -7.6, 9, 15.2, 2.6, 1); }, '#7a5232', { sd: 0.5 }); }
function pup(g, x, y, s, hide) { wrap(g, x, y, 0, s, s, function (g) { pt(g, 'M-9 9 Q-11 -2 -7 -5 L-8 -12 L-2 -7.4 Q1 -8.4 4 -7.4 L9.6 -12 L8.4 -4 Q12 2 10 9 Z', WF.h, { sd: 2, hl: 0.9 }); dot(g, -2.4, -0.6, 1.7, '#14182c'); dot(g, 5, -0.6, 1.7, '#14182c'); dot(g, -2.9, -1.2, 0.6, '#fff'); dot(g, 4.5, -1.2, 0.6, '#fff'); dot(g, 1.6, 2.6, 1.1, '#14182c'); if (!hide) pen(g, 'M0 4.6 Q1.6 5.8 3.2 4.6', '#14182c', 0.8); }); }
boss('shewolf', { glow: function (g, p, st, on) { halo(g, 32, 36, 30, '#5a7ae0', 0.34); }, lite: function (g, p, st, on) { var L = p === 'die' ? [52, 50] : p === 'cast' ? [57, 32] : p === 'atk' ? [57, 46] : [54.4, 45]; halo(g, L[0], L[1], 13, '#ffb84a', p === 'cast' ? 0.8 : 0.62); if (p === 'cast') [[8, 6], [24, 1], [44, 2]].forEach(function (q) { shine(g, q[0], q[1], 3, '#eaf2ff'); }); if (p === 'atk') curve(g, 50, 6, 67, 18, 62, 34, css(rgb('#dfe9ff'), 0.85), 1.8); }, draw: function (g, pose, step, on) {
  function stars(g, l, ln) { pen(g, ln, '#a9c0ef', 0.6); l.forEach(function (q) { shine(g, q[0], q[1], q[2], '#ffffff'); }); }
  if (pose === 'die') {
    pt(g, 'M2 57 Q3 48 15 49 Q24 42 34 47 L36 38 L41 44 Q50 44 55 52 L58 57 Q56 60.8 48 60.6 L10 61 Q2 61 2 57 Z', WF.a, { sd: 3.2, hl: 1.2 }); pen(g, 'M40 51.4 Q42.4 53.4 45 51.8', '#0e1530', 1.3); stars(g, [[11, 54, 2], [18, 51, 1.8], [24, 54.6, 2], [30, 51, 1.7]], 'M11 54 L18 51 L24 54.6 L30 51');
    pup(g, 24, 41, 0.74); wrap(g, 56, 47, 0, 0.96, 0.96, function (g) { lampH(g); pen(g, 'M-6 -3 Q0 -13 6 -3', '#5a3a22', 1.2); }); return; }
  var pa = pA(pose), s1 = step === 1 ? 2.4 : 0, s2 = step === 2 ? 2.4 : 0, hd = pose === 'cast' ? -0.3 : pa * 0.12;
  function leg(x, up, c, k) { pt(g, 'M' + (x - 4) + ' 42 L' + (x - 2.4 - (k ? 2.4 : 0)) + ' ' + (51 - up) + ' L' + (x - 2.6) + ' ' + (57 - up) + ' L' + (x + 3) + ' ' + (57 - up) + ' L' + (x + 4) + ' 43 Z', c, { sd: 1.4, hl: 0.8 }); part(g, el(x + 1.4, 58.6 - up, 4.8, 2.4), c, { sd: 0.7, hl: 0.8 }); }
  pt(g, 'M12 38 Q0 37 0 25 Q0 14 9 6 Q7.4 15 12 19 Q18 26 17 38 Z', WF.a, { sd: 2.6, hl: 1.1 }); pt(g, 'M9 6 Q7.4 15 12 19 Q8 21 3.6 17 Q3.6 11 9 6 Z', WF.b, { sd: 0.8, hl: 0.6 });      // 꼬리 끝은 은하수
  leg(19.6, s1, sh1(m(WF.A)), 1); leg(36.6, s2, sh1(m(WF.A)));
  pup(g, 27.6, 51.6, 0.7, 1);
  tilt(g, 18, 58, pa * 0.07 - (pose === 'cast' ? 0.05 : 0), function () {
    leg(11, s2, WF.a, 1); leg(45, s1, WF.a);
    pt(g, 'M5.4 39 Q5 27 18 27 Q34 24 48 30 Q53 42 44 47.6 Q34 42 24 46.6 Q7 50 5.4 39 Z', WF.a, { sd: 3.4, hl: 1.3 });
    stars(g, [[9.6, 36, 2.2], [16, 31.4, 2.6], [20.6, 38, 2.2], [27.6, 33, 2.8], [31, 40, 2]], 'M9.6 36 L16 31.4 L20.6 38 L27.6 33 L31 40');
    on(17, 24, 0.72);
    tilt(g, 40, 32, hd, function () {
      pt(g, 'M31 44 Q31.6 40 28 38 Q30.6 35.6 30 31 Q27 28 27.6 24 L46 22 Q53 34 48 41 L46.6 47.6 L43 43.6 L40.6 50 L37.6 44.4 L33.6 49 Q33 45 31 44 Z', WF.b, { sd: 3, hl: 1 });      // 가슴털
      pt(g, 'M30.4 24 L28 3.4 L38 12.6 Q42 11.4 45.4 12.6 L51 3 L52.6 17 Q55 20.6 60.4 23.4 Q63 26 61.6 30 Q57 33 51 33.4 Q46 40 38 37 Q29.6 33.6 30.4 24 Z', WF.a, { sd: 3, hl: 1.3 });
      pt(g, 'M31.8 10.6 L32.6 19.6 L36.6 15 Z', '#7a4a7a', FLAT); pt(g, 'M47 24 Q54 22.6 60.6 24.6 Q61.8 28 60.6 29.6 Q55 32.4 49 32.6 Q45 29 47 24 Z', WF.b, { sd: 1, hl: 0.6 });
      shine(g, 41, 17, 3.2, '#ffffff'); dot(g, 60.8, 24.6, 1.8, '#10142a');
      pen(g, 'M48 29.4 L60 27.8', '#10142a', 1.2); pt(g, 'M49 29.6 L50.4 32.8 L52 29.3 Z M53 29 L54.4 32.2 L56 28.7 Z M57 28.4 L58.2 31.2 L59.6 28.1 Z', '#ffffff', { sd: 0, hl: 0, ln: 0.5 }); pen(g, 'M51.6 25.6 L53 27 M55.4 24.6 L56.6 26.2', '#8a4a3a', 1);      // 덴 자국
      if (pose === 'hit') { pen(g, 'M36.6 23 L41 25 L36.8 27', '#ffffff', 1.5); pen(g, 'M50 21 L46.6 23 L50 25', '#ffffff', 1.4); }
      else if (on.is) { pt(g, 'M34.8 19.6 Q40 20.6 42 25.4 Q36.6 27.4 34.8 19.6 Z M51 18.6 Q46.6 20 46 24.6 Q50.8 25.4 51 18.6 Z', '#fff3c4', { sd: 0, hl: 0, ln: 0.6 }); dot(g, 39.4, 23.4, 1.3, '#10142a'); dot(g, 48.6, 22.6, 1.2, '#10142a'); }
      else { [[38.6, 23, 2.6], [48.6, 22, 2.2]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.16), '#fff3c4', { sd: 0, hl: 0, ln: 0.6 }); dot(g, q[0] + 0.4, q[1] + 0.2, q[2] * 0.62, '#10142a'); dot(g, q[0] - 0.2, q[1] - 0.6, 0.7, '#fff'); }); }
      pen(g, 'M49.6 35 Q49 30 54.4 29.6 Q59.6 30 59.2 35', '#5a3a22', 1.5); wrap(g, 54.4, 38, pose === 'hit' ? 0.3 : -hd * 0.8, 1, 1, lampH);
    });
  });
} });
// 10화 달못 아씨: 아무도 밀어 주지 않은 윤슬. 못에 빠진 달을 혼자 안고 자랐다. 목에 건 녹음기가 윤슬의 것과 같다
function recorder(g) { part(g, function (g) { RR(g, -6, -4.6, 12, 9.4, 1.8); }, '#c8503e', { sd: 1.2, hl: 0.9 }); part(g, function (g) { RR(g, -4.6, -3.2, 9.2, 4.8, 1); }, '#f2ead6', { sd: 0.4, hl: 0, ln: 0.6 }); [-2.2, 2.2].forEach(function (x) { dot(g, x, -0.8, 1.5, '#2a2430'); dot(g, x, -0.8, 0.55, '#f2ead6'); }); [-3.4, -1, 1.4].forEach(function (x) { dot(g, x, 3.2, 0.7, '#f2ead6'); }); dot(g, 4, 3.2, 0.8, css(m(LIT))); }
function moonB(g, r) { part(g, circ(0, 0, r), '#ffeeb0', { sd: r * 0.26, hl: 1 }); [[-0.34, -0.3, 0.2], [0.3, 0.1, 0.26], [-0.2, 0.42, 0.15], [0.34, -0.5, 0.11]].forEach(function (q) { dot(g, q[0] * r, q[1] * r, q[2] * r, css(m('#e6c878'))); }); }
boss('nuri', { glow: function (g, p) { halo(g, 32, 38, 30, '#9fc4ff', 0.42); }, lite: function (g, p) { var M = p === 'cast' ? [32, 8] : p === 'atk' ? [54, 41] : p === 'die' ? [45, 52] : [36, 47]; halo(g, M[0], M[1], p === 'cast' ? 14 : 13, '#fff0b8', 0.5); if (p === 'atk') { curve(g, 60, 26, 68, 42, 58, 57, css(rgb('#cfe6ff'), 0.9), 2); curve(g, 55, 22, 66, 42, 53, 60, css(rgb('#8fb8f0'), 0.6), 3); } }, draw: function (g, pose, step, on) {
  var HR = '#d5dcea', HR2 = '#aab6cf', JK = '#eef3fb', SK = '#4c74b8', pa = pA(pose), k = step === 1 ? 1.4 : step === 2 ? -1.4 : 0, die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk';
  pt(g, 'M' + (6 - k) + ' 58 Q14 53.6 32 54 Q52 53.4 ' + (59 + k) + ' 58 Q50 62.4 32 62 Q14 62.4 ' + (6 - k) + ' 58 Z', '#3d6aa6', { sd: 1.2, hl: 1.2 }); pen(g, 'M13 58 Q22 60 30 59.4 M40 59.8 Q48 59.8 53 57.6', '#a9d0f4', 0.9);      // 발밑의 못
  if (die) { pt(g, 'M8 60 Q8 40 20 31 Q30 25 38 33 Q44 40 45 47 Q58 52 58 59 Q34 62 8 60 Z', HR, { sd: 4, hl: 1.4 }); pt(g, 'M24 58 Q26 48 36 46 Q48 48 54 58 Q38 61 24 58 Z', SK, { sd: 2.4 }); pt(g, 'M27 37 Q36 33 41 41 Q42 48 35 49 Q27 47 27 37 Z', '#f3d6bc', { sd: 1.4, hl: 0.4 }); pen(g, 'M31.6 42 Q33.2 43.4 34.8 42.2 M37 42.2 Q38.4 43.2 39.6 42', '#3a4260', 1); pen(g, 'M34.6 45.4 Q36 46.4 37.4 45.4', '#a05a4a', 0.8); pt(g, 'M25 40 Q26 32 35 33 Q42 36 42 41 Q36 36 31 38.6 Q28 41 27 48 Q23 46 25 40 Z', HR, { sd: 1.2, hl: 0.8 }); wrap(g, 46, 52, 0, 1, 1, function (g) { moonB(g, 7.6); }); part(g, cap(35, 52, 42, 57, 2.2), JK, { sd: 0.8 }); wrap(g, 21, 53, -0.3, 0.86, 0.86, recorder); return; }
  upper(g, pose, function () {
    pt(g, 'M18 22 Q9 34 ' + (7 + k) + ' 54 Q9 58 12 55 Q13 60 18 57 Q22 61 27 57 L40 57 Q44 61 48 57 Q53 59 ' + (55.6 + k) + ' 53 Q54 34 45 22 Z', HR2, { sd: 4, hl: 1.4 });      // 바닥까지 흐르는 은빛 머리
    pen(g, 'M15 34 Q12 44 13 53 M50 36 Q51.6 46 50.4 54', HR, 1.6);
  });
  pt(g, 'M23 44 Q32 41 41 44 Q46 51 48 58 Q32 61.6 16.6 58 Q18.6 50 23 44 Z', SK, { sd: 3.6, hl: 1.2 }); pen(g, 'M26 47 Q23.6 53 22.6 58.4 M38.4 47 Q40.6 53 41.4 58.4 M32 47 L32 59.6', '#36568f', 1);
  upper(g, pose, function () {
    if (cast) { part(g, cap(22, 40, 12, 29, 3), JK, { sd: 1 }); part(g, cap(12, 28.6, 19, 18, 2.8), JK, { sd: 1 }); }
    pt(g, 'M22.6 36.4 Q32 34 41 36.4 Q43.4 41 42 46.6 Q32 49.4 22 46.6 Q20.6 41 22.6 36.4 Z', JK, { sd: 2.6, hl: 1 }); pen(g, 'M27 36.4 L33 43 L38 36.4', '#7fa6dc', 1.8);
    on(13.4, 33, 0.66);
    pen(g, 'M26 37 Q18 42 18.6 47', '#7a4a3a', 1.6); wrap(g, 18.4, 50, 0.1, 0.92, 0.92, recorder);
    // 얼굴
    var F = '#f3d6bc'; pt(g, 'M18.6 25 Q18.6 11.6 32 11.6 Q45.6 11.6 45.4 24.6 Q45.4 33.6 39.6 37 Q33.6 39.4 27 37.2 Q18.6 34 18.6 25 Z', F, { sd: 2.6, hl: 0.5 });
    if (on.is) { pt(g, 'M20 22 Q33 17.6 46 21.6 Q47.6 32 45 42 L41.6 40 L38 43.4 L34 40.6 L29.6 43.6 L26 40.4 L21.6 42 Q18.4 31 20 22 Z', '#e4edfb', { sd: 3, hl: 1 }); pen(g, 'M26.6 24 Q25.4 32 26.4 39 M41.6 23.6 Q43 31 41.4 38.4', '#b3c4e2', 0.9);      // 얼굴을 가린 천. 그 뒤에서 눈빛만 젖어 비친다
      if (pose === 'hit') pen(g, 'M30 29 L34.6 29.6 M39 29.4 L43 28.8', '#5f86d8', 1.6); else { [[32.6, 29.4, 2.4], [41, 29.2, 2]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.3), '#5f86d8', FLAT); dot(g, q[0], q[1] + 0.4, q[2] * 0.5, '#ffffff'); }); pen(g, 'M32.6 33 L32.4 36.4', '#5f86d8', 1); } pen(g, 'M19.4 22.6 Q33 17.4 46.4 22', '#7fa6dc', 1.8); }
    else { [[33, 27.4, 2.3], [40.6, 27.2, 1.9]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.4), '#2d3350', FLAT); dot(g, q[0], q[1] + 1.2, q[2] * 0.56, css(m('#7fb0f0'))); dot(g, q[0] - 0.6, q[1] - 1.1, 0.8, '#fff'); }); pen(g, 'M30.6 22.8 L35 22 M39 22 L42.4 22.8', '#98a3bd', 1); pen(g, 'M35 33.4 Q37 35 39.2 33.2', '#a8584a', 1); g.fillStyle = 'rgba(236,140,120,.4)'; g.beginPath(); E(g, 29.4, 31.6, 2.2, 1.2); g.fill(); g.beginPath(); E(g, 43, 31.2, 1.6, 1.1); g.fill(); }
    pt(g, 'M17 38 Q12 9 32 8.6 Q51 9 47.4 33 Q47 24 42 18.4 Q38 21.4 34.6 17.6 Q29 24 24.4 24.4 Q22 30 21.6 39 Z', HR, { sd: 2.8, hl: 1.2, gl: function (g) { E(g, 25, 13.4, 4.4, 1.2, -0.4); } });
    wrap(g, 43.4, 13.4, 0.5, 1, 1, function (g) { pt(g, 'M-1 -6 Q6 -5 6 1 Q5 7 -2 6.4 Q2.4 4 2.2 0 Q2 -3.6 -1 -6 Z', '#ffe08a', { sd: 0.8, hl: 0.8 }); dot(g, -1, 9, 1.3, css(m('#7fb0f0'))); });      // 초승달 머리꽂이
    var M = cast ? [31, 8.6] : atk ? [51, 40] : [35, 47]; wrap(g, M[0], M[1], 0, 1, 1, function (g) { moonB(g, cast ? 10.4 : 9.4); });
    if (cast) { part(g, cap(42, 40, 51, 29, 3), JK, { sd: 1 }); part(g, cap(51, 28.6, 43.6, 17, 2.8), JK, { sd: 1 }); [[20.6, 15], [42, 14.6]].forEach(function (q) { part(g, circ(q[0], q[1], 2.3), F, { sd: 0.6 }); }); }
    else if (atk) { part(g, cap(40, 40, 44, 45, 3.2), JK, { sd: 1.1 }); part(g, circ(46, 46.6, 2.3), F, { sd: 0.6 }); }
    else { part(g, cap(41.4, 39.6, 46, 46, 3.2), JK, { sd: 1.1 }); part(g, cap(46, 47, 41, 53, 2.9), JK, { sd: 1 }); part(g, circ(37.6, 54.4, 2.3), F, { sd: 0.6 }); part(g, cap(24, 41, 24.6, 47, 3), JK, { sd: 1 }); part(g, circ(26.4, 49.4, 2.3), F, { sd: 0.6 }); }
  });
} });
// 14화 자리 맡은 진흙이: 벤치에 눌어붙은 진흙. 두 팔로 빈자리를 감쌌다. 빈자리에는 아무것도 없고 밝기만 하다
boss('mire', { glow: function (g, p) { halo(g, 42, 42, 26, '#ffe0a0', p === 'die' ? 0.2 : 0.5); halo(g, 20, 34, 24, '#8a76ff', 0.24); }, lite: function (g, p, st, on) { if (p === 'die') return; halo(g, 43, 40, p === 'cast' ? 18 : 13, '#ffeec0', on.is ? 0.42 : 0.3); }, draw: function (g, pose, step, on) {
  var MD = '#75684e', MA = '#a8946a', MB = '#bfa97a', ML = '#9d8f6a', pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, die = pose === 'die';
  function paw(g) { pt(g, 'M-4 -4.6 Q2 -6.4 5.6 -3 Q3 -1.6 5.8 0.6 Q2.6 1.4 4 4 Q0 5.6 -4 4 Z', ML, { sd: 1.2, hl: 0.9 }); }
  function plank(x, y, w, h, c) { part(g, function (g) { RR(g, x, y, w, h, 1.6); }, c || MA, { sd: 1.4, hl: 1 }); }
  if (!die) { var AR = pose === 'cast' ? 'M22 34 Q38 8 57 22' : 'M22 34 Q40 27 60 27'; pen(g, AR, ink(m(MD)), 8.6); pen(g, AR, MD, 6.4); }      // 등받이 뒤로 두른 팔
  [[9, 48], [51, 48]].forEach(function (q) { plank(q[0], q[1], 5, 12.4); }); plank(28, 24, 3.6, 24); plank(55, 24, 3.6, 24); plank(24, 25.6, 38, 5, MB); plank(24, 34, 38, 4.4, MB); plank(4, 45.4, 58, 5.6, MB); pt(g, 'M20 50 Q21 56 23 50 Z M34 50 Q35.6 58 38 50 Z M45 50 Q46 54 47.4 50 Z', MD, { sd: 0.6, hl: 0 });
  if (!on.is && !die || die) { pt(g, 'M37 45.4 L50 45.4 L52 48.6 L47 47.6 L44 50.4 L41 47.6 L36 48.6 Z', '#f4f0e4', { sd: 0.8, hl: 0.4 }); dot(g, 44, 47, 1, css(m('#7fa6dc'))); }      // 윤슬이 놓아 준 손수건
  if (die) { pt(g, 'M2 60 Q2 48 11 46 Q12 38 20 37 Q29 38 30 46 Q35 52 33 60.6 Q16 62 2 60 Z', MD, { sd: 3.6, hl: 1.3 }); pen(g, 'M13.6 45.6 Q15.6 47.6 17.8 45.8 M22 45.8 Q23.6 47.4 25.4 45.6', '#1c130f', 1.4); pen(g, 'M17 51 Q19.4 53 22 51', '#1c130f', 1.2); return; }
  if (pose === 'cast') wrap(g, 58, 21, -0.9, 1, 1, paw); else wrap(g, 60, 28, 1.2, 1, 1, paw);      // 빈자리 저쪽 끝을 붙든 손
  tilt(g, 18, 56, pa * 0.09, function () {
    pt(g, 'M3 58 Q3 44 7 36 Q12 27 21 28 Q30 30 31 40 Q33 50 ' + (31 + k) + ' 57 Q29 61 25 57 Q22 61 18 58 Q13 62 9 58 Q5 61 3 58 Z', MD, { sd: 5, hl: 1.5 }); [[9, 47, 1.6], [24, 51, 2], [13, 54, 1.4]].forEach(function (q) { part(g, circ(q[0], q[1], q[2]), ML, { sd: 0.5, ln: 0.5 }); });
    on(10.6, 10.4, 0.7);
    pt(g, 'M5.6 24 Q4.6 9.4 19 7.6 Q34.6 8 35 22 Q36.6 31 31 35 Q29 41 27 35.6 Q22 38.4 17 36 Q14.6 42 12 35.4 Q6 32 5.6 24 Z', MD, { sd: 4.6, hl: 1.6, gl: function (g) { E(g, 12, 13.6, 3.2, 1.4, -0.6); } });
    pt(g, 'M20 8.6 Q19.6 4 23 1.6 Q24 -2 30 -1.6 Q29.4 3 23.8 3.8 Q21.8 5.6 22 8.4 Z', '#6fa04a', { sd: 0.8, hl: 0.8 });      // 이천 년 앉아 있으니 싹이 텄다
    if (pose === 'hit') { eyeX(g, 18, 21.6, 2.4); eyeX(g, 29.4, 21.6, 2.2); } else { [[17.8, 21.8, 4.2], [29, 21.6, 3.7]].forEach(function (q, i) { part(g, el(q[0], q[1], q[2], q[2] * 1.1), '#1c130f', { sd: 0, hl: 0, ln: 0.6 }); dot(g, q[0] + 0.8, q[1] + 0.2, q[2] * 0.6, on.is ? css(m('#ffe9b0')) : '#ffffff'); if (!on.is) dot(g, q[0] + 1, q[1] + 0.4, q[2] * 0.34, '#1c130f'); }); if (on.is) pen(g, 'M12.6 16.6 L20 18.6 M33 16.4 L27 18.4', '#1c130f', 1.8); else pen(g, 'M13 18 L18.6 15.6 M33 17.6 L28.4 15.6', '#1c130f', 1.4); }
    if (pose === 'atk' || pose === 'cast') { pt(g, 'M17 29.6 Q24 26.6 30.4 29.4 Q30 35 24 35 Q18 35 17 29.6 Z', '#1c130f', { sd: 0, hl: 0 }); } else pen(g, on.is ? 'M19 31 Q21.4 28.8 23.6 30.4 Q26 32 28 29.6' : 'M20 29.6 Q23.6 32.4 27.6 29.4', '#1c130f', 1.4);
  });
  // 앞으로 두른 팔: 빈자리 앞을 막는다
  var ay = pose === 'atk' ? 42 : pose === 'cast' ? 53 : 52, ax = pose === 'atk' ? 60 : 55; pen(g, 'M16 42 Q28 ' + (ay + 6) + ' ' + ax + ' ' + ay, ink(m(MD)), 9.4); pen(g, 'M16 42 Q28 ' + (ay + 6) + ' ' + ax + ' ' + ay, ML, 7.2); wrap(g, ax + 1, ay, pose === 'atk' ? 0 : -0.5, 1, 1, paw);
} });
// 20화 시계탑 종지기 저물: 시계의 두 바늘을 뽑아 칼로 들었다. 등의 시계판에는 열두 시 조금 앞의 바늘 자국만 남았다
function dial(g, r) { part(g, circ(0, 0, r), '#8a6a3c', { sd: r * 0.12, hl: 1.4 }); part(g, circ(0, 0, r * 0.86), '#ece2c4', { sd: r * 0.14, hl: 0.8 }); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.2832, w = i % 3 ? 0.76 : 0.68; line(g, [Math.sin(q) * r * w, -Math.cos(q) * r * w, Math.sin(q) * r * 0.8, -Math.cos(q) * r * 0.8], css(m('#4a3a2c')), i % 3 ? 1.1 : 2); } }
function longHand(g) { part(g, cap(0, 7, 0, 0, 1.6), '#5a4030', { sd: 0.5 }); pt(g, 'M-2 -4 L-3 -30 L-4.6 -30 L0 -43 L4.6 -30 L3 -30 L2 -4 Z', '#f0c04e', { sd: 1.8, hl: 1 }); pen(g, 'M0 -8 L0 -16', '#a87820', 0.9); part(g, circ(0, -22, 4.6), '#f0c04e', { sd: 1.2, hl: 0.9 }); part(g, circ(0, -22, 2.1), '#33405e', { sd: 0, hl: 0, ln: 0.7 }); part(g, circ(0, -2.4, 3.8), '#f0c04e', { sd: 1, hl: 0.8 }); dot(g, 0, -2.4, 1.6, css(m('#5a4030'))); }      // 분침
function shortHand(g) { part(g, cap(0, 7, 0, 0, 1.6), '#5a4030', { sd: 0.5 }); pt(g, 'M-2.4 -4 L-3 -13 L-8 -12.6 L0 -27 L8 -12.6 L3 -13 L2.4 -4 Z', '#f0c04e', { sd: 2, hl: 1 }); part(g, circ(0, -16.4, 2), '#33405e', { sd: 0, hl: 0, ln: 0.7 }); part(g, circ(0, -2.4, 3.8), '#f0c04e', { sd: 1, hl: 0.8 }); dot(g, 0, -2.4, 1.6, css(m('#5a4030'))); }      // 시침
boss('belmar', { glow: function (g, p) { halo(g, 31, 28, 32, '#ffd9a0', 0.26); halo(g, 32, 40, 28, '#8a76ff', 0.26); }, lite: function (g, p) { if (p === 'die') return; if (p === 'atk') { g.beginPath(); g.arc(34, 40, 31, -1.3, 0.5); g.lineWidth = 2.4; g.strokeStyle = css(rgb('#ffeec4'), 0.9); g.stroke(); } if (p === 'cast') { halo(g, 31, 26, 30, '#ffe6a8', 0.5); for (var i = 0; i < 12; i++) { var q = i / 12 * 6.2832; shine(g, 31 + Math.sin(q) * 27, 26 - Math.cos(q) * 27, i % 3 ? 1.6 : 2.8, '#fff3cf'); } } }, draw: function (g, pose, step, on) {
  var CT = '#34545a', CTA = '#203438', SK = '#dcc4a8', HR = '#a9a69c', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk', k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0;
  function marks(g, r) { line(g, [0, 0, -r * 0.3, -r * 0.62], css(m('#b9a988')), 1.4); line(g, [0, 0, -r * 0.16, -r * 0.38], css(m('#b9a988')), 2.2); dot(g, 0, 0, 1.6, css(m('#4a3a2c'))); }
  function head(g, shut) {
    pt(g, 'M20 36 Q17 14 30 10 Q44 9 45.6 22 L45 30 Q46 42 42 47 Q40 42 36 41 L25 42 Q20 45 18 50 Q17.6 42 20 36 Z', HR, { sd: 2.4, hl: 1 });
    pt(g, 'M21.6 23 Q22 12.6 33 12.6 Q44.6 13 44.6 23 Q44.6 31 41 36 Q37.6 40.4 33 39 Q25 36 21.6 23 Z', SK, { sd: 2.6, hl: 0.5 }); pt(g, 'M26 31.6 Q27.6 36 31 37.6 L29 32 Z', mix(m(SK), [90, 60, 60], 0.3), FLAT);      // 꺼진 볼
    [[31.6, 25.4, 1], [40.4, 25.2, 0.86]].forEach(function (e) { g.fillStyle = 'rgba(96,84,120,.6)'; g.beginPath(); E(g, e[0], e[1] + 2.6, 3.4 * e[2], 1.7); g.fill();
      if (shut) curve(g, e[0] - 2.6 * e[2], e[1], e[0], e[1] + 2.4, e[0] + 2.6 * e[2], e[1], '#2a2030', 1.2); else { part(g, el(e[0], e[1] + 0.4, 2.5 * e[2], 1.8), '#f6f0e0', { sd: 0, hl: 0, ln: 0.5 }); dot(g, e[0] + 0.5, e[1] + 0.7, 1.15, on.is ? '#6a4fd0' : '#4a3a2c'); line(g, [e[0] - 3 * e[2], e[1] - 1, e[0] + 2.8 * e[2], e[1] - 1.2], '#2a2030', 1.4); } });
    pen(g, 'M28 20.6 Q31 18.6 34 21 M38.6 21 Q41 18.8 43.6 20', HR, 1.8); pt(g, 'M36 27 L39.4 31 L36 31.4 Z', sh1(m(SK)), FLAT); pt(g, 'M30.6 33.4 Q35 30.6 37 32.4 Q39.4 30.6 43 33 Q42 36 37 34.6 Q33 37 30.6 33.4 Z', HR, { sd: 0.6, hl: 0.5, ln: 0.8 });      // 처진 콧수염
    pt(g, 'M19 19 Q18 4 32 2.6 Q46.6 3 46.6 17 Q34 12 19 19 Z', CT, { sd: 2.6, hl: 1.2 }); pt(g, 'M17 20.6 Q32 11 48.6 17 Q50 19.6 47 20.6 Q33 15.6 19 23 Q16 22.6 17 20.6 Z', CTA, { sd: 0.6, hl: 0.8 }); part(g, circ(32, 2.4, 2.4), '#c89a48', { sd: 0.7, hl: 0.6 }); pt(g, 'M29 8 Q32 4 35 8 L36 12 L28 12.4 Z', '#c89a48', { sd: 0.8, hl: 0.6 }); dot(g, 32, 13, 1.1, css(m('#c89a48')));      // 종 모양 모자표
  }
  if (pose === 'die') { wrap(g, 17, 40, -0.2, 1, 1, function (g) { dial(g, 19); marks(g, 19); }); pt(g, 'M9 61 Q12 47 26 46 Q42 47 52 56 L55 61 Z', CT, { sd: 3, hl: 1.1 }); wrap(g, 33, 44, 0.16, 0.86, 0.86, function (g) { g.translate(-32, -26); head(g, true); }); wrap(g, 47, 58.6, 1.5, 0.5, 0.5, longHand); part(g, cap(26, 54, 42, 57, 2.8), CT, { sd: 0.8 }); part(g, circ(44, 57.4, 2.3), SK, { sd: 0.5 }); return; }
  upper(g, pose, function () { g.translate(31, 25.4); if (cast) g.rotate(0.1); dial(g, 27); marks(g, 27); });
  [[26.6, step === 1 ? 2 : 0], [36, step === 2 ? 2 : 0]].forEach(function (L) { part(g, el(L[0] + 1, 60 - L[1], 4.2, 2), '#2a2024', { sd: 0.5, hl: 0.7 }); });
  upper(g, pose, function () {
    var L = cast ? [12, 27, -0.5] : atk ? [18, 46, -1] : pose === 'hit' ? [16, 48, -0.6] : [13.4, 47, -0.5];
    wrap(g, L[0], L[1], L[2], 0.96, 0.96, shortHand); part(g, cap(24, 41, L[0], L[1], 2.6), sh1(m(CT)), { sd: 0.9 }); part(g, circ(L[0], L[1], 2.5), SK, { sd: 0.6 });
    pt(g, 'M25 37 Q31 35 37.6 37 Q40 46 ' + (44 + k) + ' 57 L39 60 L35 57.6 L31.6 60 L27.6 57.6 L23 60 L' + (18 + k) + ' 57 Q22.6 46 25 37 Z', CT, { sd: 3, hl: 1.2 }); pen(g, 'M31.6 41 L31.6 57', CTA, 1.2); [44, 48.6, 53].forEach(function (y) { dot(g, 29, y, 1, css(m('#e0b050'))); dot(g, 34.4, y, 1, css(m('#e0b050'))); }); pt(g, 'M24 36 L31.6 42 L39 36 L41 40 L32 46.6 L22.6 40 Z', CTA, { sd: 0.8, hl: 0.8 });
    on(16.4, 34, 0.62);
    wrap(g, 0, 0, 0, 1, 1, function (g) { g.translate(0, -1); head(g, pose === 'hit'); });
    var R = atk ? [46, 41, 1.12] : cast ? [49, 30, 0.26] : pose === 'hit' ? [43, 45, -0.3] : [49, 47, 0.16];
    wrap(g, R[0], R[1], R[2], 0.98, 0.98, longHand); part(g, cap(39, 41, R[0], R[1], 2.6), CT, { sd: 1, hl: 0.8 }); part(g, circ(R[0], R[1], 2.6), SK, { sd: 0.6, hl: 0.5 });
  });
} });
// 31화 한빛탑의 큰 종: 몸이 종인 키 큰 그림자. 제 몸을 칠 당목을 두 팔로 끌어안았다. 치면 어긋난 메아리 넷이 함께 선다
var BL = { a: '#4f8c80', A: '#2f5c56', g: '#d0a850' };
function bell(g) { pt(g, 'M12.6 43 Q10 22 16.6 13 Q22.6 7 32 7 Q41.4 7 47.4 13 Q54 22 51.4 43 Q32 48.6 12.6 43 Z', BL.a, { sd: 6, hl: 1.8, gl: function (g) { E(g, 20.4, 18, 2.4, 6, 0.3); } }); }
boss('chime', { glow: function (g, p) { halo(g, 32, 30, 32, '#7fe0d0', 0.26); halo(g, 32, 46, 24, '#8a76ff', 0.3); if (p === 'atk' || p === 'cast') [[-13, -4], [13, -4], [-7, 6], [7, 6]].forEach(function (q, i) { g.save(); g.translate(q[0], q[1]); g.beginPath(); sv('M12.6 43 Q10 22 16.6 13 Q22.6 7 32 7 Q41.4 7 47.4 13 Q54 22 51.4 43 Q32 48.6 12.6 43 Z')(g); g.fillStyle = css(rgb(i % 2 ? '#8fe8da' : '#b7a4ff'), 0.26); g.fill(); g.lineWidth = 1.2; g.strokeStyle = css(rgb(i % 2 ? '#c8fff4' : '#dccfff'), 0.8); g.stroke(); g.restore(); }); },
  lite: function (g, p, st, on) { if (p === 'die') return; halo(g, 37, 26, 15, on.is ? '#c9b4ff' : '#ffd98a', 0.45); if (p === 'atk' || p === 'cast') [9, 14, 19].forEach(function (r, i) { g.beginPath(); g.arc(32, 37, r, 0, 6.2832); g.lineWidth = 1.4; g.strokeStyle = css(rgb('#fff3cf'), 0.75 - i * 0.2); g.stroke(); }); }, draw: function (g, pose, step, on) {
  g.translate(32, 61); g.scale(0.9, 0.965); g.translate(-32, -61);
  var pa = pA(pose), k = step === 1 ? 1.6 : step === 2 ? -1.6 : 0, SH = on.is ? D.a : '#4a5a86', die = pose === 'die', hug = pose !== 'atk' && pose !== 'cast', lit = on.is ? D.eye : '#ffe39a';
  function log(g) { part(g, function (g) { RR(g, -21, -4.4, 42, 8.8, 3.4); }, '#8a5f3c', { sd: 2, hl: 1.1 }); part(g, el(20, 0, 3, 4.4), '#caa070', { sd: 0.6, hl: 0 }); pen(g, 'M19.6 -1.6 Q21.4 0 19.8 1.8', '#8a5f3c', 0.7); [-11, 8].forEach(function (x) { pen(g, 'M' + x + ' -4.6 L' + (x + 0.6) + ' 4.6 M' + (x + 2) + ' -4.6 L' + (x + 2.6) + ' 4.6', '#e6d8b8', 1.2); }); }
  function top(g) {
    pen(g, 'M25 9 Q23 -1 31 -1.6 Q41 -1.4 38.6 9', ink(m(BL.g)), 5.4); pen(g, 'M25 9 Q23 -1 31 -1.6 Q41 -1.4 38.6 9', BL.g, 3.2); pt(g, 'M35 7 L35.6 -3.4 L40.4 -3.4 L41 7 Z', BL.g, { sd: 0.9, hl: 0.7 });      // 종을 거는 고리와 소리 대롱
    bell(g); pen(g, 'M17.4 14.6 Q32 9.4 46.6 14.6', BL.g, 2.4); pen(g, 'M12.8 39 Q32 44.4 51.2 39', BL.g, 3); [18, 25, 32, 39, 46].forEach(function (x) { dot(g, x, 41.2 - Math.abs(x - 32) * 0.1, 0.9, css(m('#fff0c0'))); });
    [[16.6, 0.9], [38, 1]].forEach(function (q) { [0, 1, 2].forEach(function (i) { [0, 1].forEach(function (j) { part(g, circ(q[0] + i * 4.6 + (q[0] < 32 ? 1 : 0), 18 + j * 4 - (q[0] < 32 ? i * 0.3 : -i * 0.3) + 0.6, 1.3), BL.g, { sd: 0.4, hl: 0.3, ln: 0.6 }); }); }); });      // 젖꼭지 모양 돌기 두 판
    if (pose === 'hit') { eyeX(g, 30, 29, 2.6); eyeX(g, 43, 29, 2.4); } else if (die) { pen(g, 'M26 29.4 Q29 32 32 29.6 M39.4 29.6 Q42 31.8 44.6 29.2', '#ffe39a', 1.6); } else if (!on.is) { [[29.4, 29, 3], [42.6, 28.8, 2.6]].forEach(function (q) { part(g, el(q[0], q[1], q[2], q[2] * 1.2), '#0f1a1c', { sd: 0, hl: 0 }); dot(g, q[0] + 0.3, q[1] + 0.5, q[2] * 0.62, css(m('#ffe39a'))); }); pen(g, 'M34 35 Q36.4 36.8 38.8 34.8', '#0f1a1c', 1.4); } else { pt(g, 'M23.6 26.6 Q30 25.4 34 30 Q28 34 23.6 26.6 Z M47.6 26 Q42 25.4 39 29.6 Q44 33 47.6 26 Z', '#0f1a1c', { sd: 0, hl: 0 }); pt(g, on.is ? 'M25 27.4 Q30 27 32.4 30 Q28.6 32 25 27.4 Z M46.6 26.8 Q42.6 26.8 40.4 29.4 Q44 31.4 46.6 26.8 Z' : 'M25 27.6 Q29 26.4 32.4 30 Q28.6 32.6 25 27.6 Z M46.6 27 Q43 26 40.4 29.4 Q43.6 32 46.6 27 Z', lit, FLAT); }
    pen(g, 'M16 21 Q14.6 30 16.4 37', lt(m(BL.a), 0.3), 1); pen(g, 'M45 34 L48.6 36.6 L46.6 39', BL.A, 1.2);
  }
  if (die) { pt(g, 'M2 60.6 Q8 54 32 54.6 Q56 54 62 60.6 Q32 63 2 60.6 Z', SH, { sd: 1.4, hl: 0.8 }); g.save(); g.translate(0, 13); top(g); g.restore(); wrap(g, 33, 58, -0.03, 0.8, 0.8, log); return; }
  tilt(g, 32, 58, pa * 0.09, function () {
    pt(g, 'M20 40 Q19 50 ' + (12 + k) + ' 58 Q18 57 20 61 Q24 57 28 61.6 Q32 57.6 36 61.6 Q40 57 44 61 Q47 57 ' + (53 + k) + ' 58 Q45 50 44 40 Z', SH, { sd: 3.4, hl: 1.2 }); part(g, el(32, 43.4, 18, 4), '#0b1214', { sd: 0, hl: 0 });
    on(12.6, 20, 0.7); top(g);
    if (hug) { wrap(g, 33, 49.6, -0.08, 1, 1, log); pen(g, 'M14 40 Q8 50 20 52.4', ink(m(SH)), 7); pen(g, 'M14 40 Q8 50 20 52.4', SH, 4.8); pen(g, 'M50 40 Q57 49 46 51.6', ink(m(SH)), 7); pen(g, 'M50 40 Q57 49 46 51.6', SH, 4.8); [[22, 52, 1], [43.6, 51, -1]].forEach(function (h) { [-1.9, 0, 1.9].forEach(function (q) { part(g, cap(h[0], h[1] + q * 0.9, h[0] + h[2] * 4, h[1] + q * 1.3 - 1, 1.2), SH, { sd: 0.3, hl: 0.4, ln: 0.7 }); }); }); }
    else { var hit = pose === 'atk'; pen(g, 'M14 40 Q4 38 ' + (hit ? '9 28' : '4 20'), ink(m(SH)), 7); pen(g, 'M14 40 Q4 38 ' + (hit ? '9 28' : '4 20'), SH, 4.8); wrap(g, hit ? 53 : 32, hit ? 38 : 53, hit ? 0.05 : 0, hit ? -0.62 : 0.9, hit ? 0.9 : 0.9, log); pen(g, 'M50 40 Q60 44 ' + (hit ? '58 38' : '61 22'), ink(m(SH)), 7); pen(g, 'M50 40 Q60 44 ' + (hit ? '58 38' : '61 22'), SH, 4.8); (hit ? [[9, 27]] : [[4, 19], [61, 21]]).forEach(function (h) { [-2.4, 0, 2.4].forEach(function (q) { part(g, cap(h[0] + q * 0.5, h[1], h[0] + q * 1.5, h[1] - 5.4, 1.2), SH, { sd: 0.3, hl: 0.4, ln: 0.7 }); }); }); }
  });
} });
// 18화 소제동 도깨비 (2×2): 「내일 또 해요」를 기다리는 씨름꾼. 역 뒷문을 샅바처럼 둘렀고, 손목에는 그 아이가 매어 준 작은 붉은 샅바가 있다
var GK = { a: '#4f8fa6', A: '#2f5c74', h: '#86c4cc', hair: '#c25a2c', horn: '#f0dcae', wood: '#8a6444', iron: '#5c6474' };
boss('gatekeeper', { side: 13, up: 24, bust: [60, 20, 0.84], glow: function (g, W, H, p) { g.translate(16, 0); halo(g, 100, 120, 100, '#8a76ff', 0.28); if (p !== 'die') { var T0 = p === 'atk' ? [178, 150] : p === 'cast' ? [166, 44] : [170, 62]; halo(g, T0[0], T0[1], p === 'cast' ? 48 : 40, '#ff9a3e', 0.5); } }, lite: function (g, W, H, p) { g.translate(16, 0); if (p === 'die') return halo(g, 172, 196, 26, '#ffb24a', 0.5); var T0 = p === 'atk' ? [178, 150] : p === 'cast' ? [166, 44] : [170, 62]; halo(g, T0[0], T0[1], p === 'cast' ? 46 : 32, '#ffd257', 0.55); if (p === 'atk') curve(g, 130, 20, 206, 50, 194, 140, css(rgb('#ffe2a0'), 0.85), 6); }, draw: function (g, W, H, pose, on) {
  g.translate(16, 0);
  var gy = H - 8, die = pose === 'die', cast = pose === 'cast', atk = pose === 'atk', pa = pA(pose), B = { ln: 1.8 };
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function flame(g, s) { wrap(g, 0, 0, 0, s, s, function (g) { pt(g, 'M2 -46 Q24 -26 22 -4 Q20 14 0 15 Q-20 14 -21 -5 Q-20 -18 -11 -25 Q-10 -15 -4 -17 Q4 -28 2 -46 Z', '#ff7a2e', { sd: 5, hl: 2, ln: 1.6 }); pt(g, 'M1 -24 Q13 -10 12 0 Q10 11 0 11 Q-11 10 -11 0 Q-10 -6 -5 -8 Q1 -12 1 -24 Z', LIT, FLAT); pt(g, 'M1 -9 Q6 -2 5 3 Q3 8 0 8 Q-5 7 -5 2 Q-2 1 1 -9 Z', CORE, FLAT); }); }
  function club(g, s) { pt(g, 'M-6 26 L-10 -28 Q-13 -46 0 -48 Q13 -46 10 -28 L6 26 Q0 30 -6 26 Z', '#7a5236', O(4)); [[-5, -30], [5, -22], [-4, -12], [5, -38]].forEach(function (q) { part(g, circ(q[0], q[1], 3), '#c9b48a', { sd: 0.8, hl: 0.8, ln: 1.1 }); }); pen(g, 'M-9 -42 L9 -40 M-9.4 -36 L9.6 -34', GK.iron, 3); g.save(); g.translate(0, -50); flame(g, s); g.restore(); }
  function door(g) {      // 역 뒷문: 위는 유리창, 아래는 널. 문고리가 배꼽 자리에 있다
    part(g, function (g) { RR(g, -44, -14, 88, 62, 5); }, GK.wood, O(5)); [-22, 0, 22].forEach(function (x) { pen(g, 'M' + x + ' 18 L' + x + ' 45', sh2(m(GK.wood)), 2); }); [[-36, -7], [5, -7]].forEach(function (q) { part(g, function (g) { RR(g, q[0], q[1], 31, 18, 2); }, '#f3cf7e', { sd: 2.4, hl: 1.4, ln: 1.6 }); pen(g, 'M' + (q[0] + 15.5) + ' ' + q[1] + ' L' + (q[0] + 15.5) + ' ' + (q[1] + 18), GK.wood, 2.6); }); pen(g, 'M-40 15 L40 15 M-40 40 L40 40', GK.iron, 3.4); [-36, -12, 12, 36].forEach(function (x) { dot(g, x, 15, 1.6, css(m('#d8dce6'))); dot(g, x, 40, 1.6, css(m('#d8dce6'))); }); g.beginPath(); E(g, 30, 28, 5, 6); g.lineWidth = 4.4; g.strokeStyle = css(ink(m(LIT))); g.stroke(); g.lineWidth = 2.2; g.strokeStyle = css(m('#e0b050')); g.stroke(); }
  function band(g) { pt(g, 'M-12 -5 Q0 -9 12 -5 L12 5 Q0 9 -12 5 Z', '#e2443c', { sd: 1.6, hl: 1.2, ln: 1.4 }); pt(g, 'M-3 3 Q-14 8 -15 20 Q-9 18 -7 22 Q-3 14 1 6 Z M2 4 Q12 8 10 19 Q7 16 3 19 Z', '#e2443c', { sd: 1.4, hl: 1, ln: 1.3 }); }
  function head(g) {      // 가운데 (100, 74)
    pt(g, 'M56 98 L34 94 L46 82 L28 72 L45 66 L30 48 L50 48 L42 28 L62 35 L62 14 L80 28 L88 12 L104 24 L120 12 L126 29 L146 17 L144 37 L164 34 L154 53 L172 58 L156 69 L168 82 L150 86 L156 100 L138 98 L122 60 L78 60 Z', GK.hair, O(6, 2.2));      // 불길처럼 뻗친 갈기
    pt(g, 'M92 30 Q88 8 104 -5 Q112 9 118 30 Q104 38 92 30 Z', GK.horn, O(4)); pen(g, 'M93 20 Q104 26 114 18 M95 9 Q104 14 111 7', '#b8985c', 2);      // 외뿔
    pt(g, 'M54 80 Q40 74 42 88 Q46 100 60 96 Z M146 76 Q158 70 157 84 Q153 95 142 92 Z', GK.a, O(2, 1.4));
    pt(g, 'M56 76 Q58 44 98 42 Q142 42 145 74 Q146 104 120 114 Q100 120 80 113 Q56 102 56 76 Z', GK.a, { sd: 8, hl: 2.4, ln: 1.9 });
    pt(g, 'M56 66 Q62 34 100 33 Q138 34 145 64 L132 50 L126 58 L114 46 L105 56 L93 46 L85 58 L73 49 Z', GK.hair, O(3, 1.8));
    [[91, 72, 11, 1], [125, 71, 9.6, -1]].forEach(function (e) {
      if (pose === 'hit') { pen(g, e[3] > 0 ? 'M82 66 L98 73 L82 80' : 'M134 65 L118 72 L134 79', '#14202c', 4); return; }
      if (die) { curve(g, e[0] - 10, e[1], e[0], e[1] + 8, e[0] + 10, e[1], '#14202c', 3.6); return; }
      part(g, el(e[0], e[1], e[2], e[2] * 1.04), '#fff2d0', { sd: 1.6, hl: 0, ln: 1.6 }); dot(g, e[0] + 3, e[1] + 1, on.is ? 4 : 6, '#2a1614'); dot(g, e[0] + 1.4, e[1] - 1.4, 1.8, '#fff'); });
    if (!die) pen(g, on.is ? 'M76 56 Q90 56 101 66 M139 55 Q126 56 116 65' : 'M77 60 Q88 52 100 58 M138 58 Q128 51 117 57', '#7a3216', 7);
    pt(g, 'M103 78 Q112 74 118 80 Q122 90 110 91 Q100 90 103 78 Z', GK.h, O(2, 1.2));
    if (die) pen(g, 'M92 101 Q108 110 124 99', '#14202c', 3); else { pt(g, 'M78 93 Q106 101 136 90 Q134 111 108 112 Q84 112 78 93 Z', '#3a1218', { sd: 0, hl: 0, ln: 1.8 }); pt(g, 'M82 95 L132 92 L131 98 Q106 104 84 100 Z', '#fff4dc', { sd: 0, hl: 0, ln: 1 }); pt(g, 'M84 107 L88 90 L95 110 Z M120 110 L127 88 L131 104 Z', '#fff4dc', { sd: 1.4, hl: 0, ln: 1.4 }); }      // 씩 웃는 입과 위로 솟은 엄니
    g.fillStyle = 'rgba(240,130,120,.42)'; g.beginPath(); E(g, 74, 90, 8, 5); g.fill(); if (die) { pt(g, 'M82 80 Q88 90 82 94 Q76 91 82 80 Z', '#9fd8ff', { sd: 1, hl: 0.8, ln: 1.1 }); }
  }
  if (die) {      // 털썩 앉았다. 문은 아직 두르고 있다
    pt(g, 'M34 ' + gy + ' Q26 ' + (gy - 26) + ' 60 ' + (gy - 34) + ' L142 ' + (gy - 34) + ' Q176 ' + (gy - 28) + ' 168 ' + gy + ' Z', GK.A, O(6)); pt(g, 'M58 ' + (gy - 20) + ' Q54 ' + (gy - 74) + ' 100 ' + (gy - 80) + ' Q146 ' + (gy - 74) + ' 144 ' + (gy - 20) + ' Z', GK.a, O(8));
    wrap(g, 101, gy - 34, 0, 0.94, 0.62, door); g.save(); g.translate(0, 58); head(g); g.restore(); part(g, cap(60, gy - 62, 40, gy - 22, 11), GK.a, O(4)); part(g, circ(38, gy - 14, 13), GK.a, O(3)); wrap(g, 41, gy - 30, 0.4, 1, 1, band); wrap(g, 172, gy - 14, 1.62, 0.7, 0.7, function (g) { club(g, 0.42); }); part(g, cap(142, gy - 60, 154, gy - 22, 11), GK.a, O(4)); return; }
  [[72, 0], [128, 1]].forEach(function (L) { part(g, function (g) { RR(g, L[0] - 17, gy - 50, 34, 44, 12); }, L[1] ? GK.a : sh1(m(GK.a)), O(5)); pt(g, 'M' + (L[0] - 22) + ' ' + gy + ' Q' + (L[0] - 22) + ' ' + (gy - 17) + ' ' + L[0] + ' ' + (gy - 17) + ' Q' + (L[0] + 26) + ' ' + (gy - 16) + ' ' + (L[0] + 27) + ' ' + gy + ' Z', L[1] ? GK.a : sh1(m(GK.a)), O(3)); [-10, 3, 15].forEach(function (x) { part(g, circ(L[0] + x + 4, gy - 4, 4.4), GK.h, { sd: 1, hl: 1, ln: 1.2 }); }); });
  g.save(); g.translate(100, gy - 40); g.rotate(pa * 0.08); g.translate(-100, -(gy - 40));
  var Lh = cast ? [22, 84] : atk ? [40, 150] : pose === 'hit' ? [24, 130] : [30, 158];
  part(g, cap(52, 118, (52 + Lh[0]) / 2 - 7, (118 + Lh[1]) / 2, 15), sh1(m(GK.a)), O(4)); part(g, cap((52 + Lh[0]) / 2 - 7, (118 + Lh[1]) / 2, Lh[0], Lh[1], 12.6), sh1(m(GK.a)), O(4)); pt(g, 'M' + (Lh[0] - 15) + ' ' + (Lh[1] + 2) + ' Q' + (Lh[0] - 15) + ' ' + (Lh[1] - 14) + ' ' + Lh[0] + ' ' + (Lh[1] - 13) + ' Q' + (Lh[0] + 16) + ' ' + (Lh[1] - 12) + ' ' + (Lh[0] + 14) + ' ' + (Lh[1] + 4) + ' Q' + (Lh[0] + 4) + ' ' + (Lh[1] + 17) + ' ' + (Lh[0] - 15) + ' ' + (Lh[1] + 2) + ' Z', sh1(m(GK.a)), O(3)); pen(g, 'M' + (Lh[0] - 6) + ' ' + (Lh[1] + 6) + ' L' + (Lh[0] - 6) + ' ' + Lh[1] + ' M' + (Lh[0] + 3) + ' ' + (Lh[1] + 7) + ' L' + (Lh[0] + 3) + ' ' + Lh[1], ink(m(GK.a)), 1.8);
  pt(g, 'M44 128 Q46 98 100 96 Q154 98 156 128 Q160 156 146 178 Q100 190 54 178 Q40 156 44 128 Z', GK.a, { sd: 9, hl: 2.6, ln: 2 }); pen(g, 'M70 128 Q82 138 96 130 M106 130 Q118 138 132 127', GK.A, 2.6); pen(g, 'M96 140 Q90 148 100 150 Q110 148 104 140 M92 118 L88 124 M110 118 L114 124 M101 119 L101 126', GK.A, 2.4);
  pt(g, 'M42 158 Q100 176 158 158 L158 170 Q100 188 42 170 Z', '#efe4cc', O(3)); wrap(g, 101, 178, 0, 0.98, 0.72, door); [[60, 162], [142, 162]].forEach(function (q) { pt(g, 'M' + (q[0] - 8) + ' ' + (q[1] - 4) + ' L' + (q[0] + 8) + ' ' + (q[1] - 4) + ' L' + (q[0] + 6) + ' ' + (q[1] + 18) + ' L' + (q[0] - 6) + ' ' + (q[1] + 18) + ' Z', '#efe4cc', O(2, 1.4)); });      // 문을 묶은 무명 띠
  on(22, 112, 1.9);
  g.save(); g.translate(0, 11); head(g); g.restore();
  var R0 = atk ? [162, 142, 1.3] : cast ? [160, 104, 0.1] : pose === 'hit' ? [160, 128, 0.42] : [162, 122, 0.14];
  g.save(); g.translate(R0[0], R0[1]); g.rotate(R0[2]); club(g, cast ? 0.98 : 0.82); g.restore();
  part(g, cap(148, 120, (148 + R0[0]) / 2 + 9, (124 + R0[1]) / 2 + 12, 15), GK.a, O(5)); part(g, cap((148 + R0[0]) / 2 + 9, (124 + R0[1]) / 2 + 12, R0[0], R0[1], 12.6), GK.a, O(4)); part(g, circ(R0[0], R0[1], 14), GK.a, O(4)); pen(g, 'M' + (R0[0] - 8) + ' ' + (R0[1] - 6) + ' L' + (R0[0] + 5) + ' ' + (R0[1] - 8) + ' M' + (R0[0] - 9) + ' ' + R0[1] + ' L' + (R0[0] + 6) + ' ' + (R0[1] - 1) + ' M' + (R0[0] - 8) + ' ' + (R0[1] + 6) + ' L' + (R0[0] + 5) + ' ' + (R0[1] + 6), ink(m(GK.a)), 1.8);
  wrap(g, (R0[0] * 0.62 + (148 + R0[0]) / 2 * 0.38 + 4), (R0[1] * 0.62 + ((124 + R0[1]) / 2 + 12) * 0.38 + 6), 0.3, 0.96, 0.96, band);
  g.restore();
} });
// 23화 시장통 왕파리 (2×2): 우리에게만 용만 한 보통 파리. 꺼져 가는 등불을 앞발로 감싸 쥐었다. 검은 실이 날개와 등불을 옭았다
boss('swarm', { side: 10, up: 16, bust: [92, 24, 0.86], glow: function (g, W, H, p) { halo(g, 104, 96, 96, '#8a76ff', 0.28); }, lite: function (g, W, H, p) { var L = p === 'die' ? [158, 168] : p === 'atk' ? [168, 146] : [158, 150]; halo(g, L[0], L[1], p === 'cast' ? 48 : 36, '#ffd257', 0.62); if (p === 'cast' || p === 'atk') [0, 1, 2].forEach(function (i) { curve(g, 16 + i * 14, 34 - i * 8, 4 + i * 12, 70, 20 + i * 12, 104 + i * 8, css(rgb('#dfe9ff'), 0.7 - i * 0.15), 3); }); }, draw: function (g, W, H, pose, on) {
  var FA = '#6f7a86', FD = '#3a4350', FB = '#4f8f86', EY = '#b8443c', WG = '#cfdcea', pa = pA(pose), die = pose === 'die', gy = H - 8, up = pose === 'cast' ? -0.34 : pose === 'atk' ? 0.22 : pose === 'hit' ? 0.4 : 0;
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function lantern(g) { pen(g, 'M-11 -14 Q0 -34 11 -14', '#5a4030', 3); pt(g, 'M-15 -15 L15 -15 L19 18 L-19 18 Z', '#6a4a30', O(2)); pt(g, 'M-11 -11 L11 -11 L14.6 14 L-14.6 14 Z', LIT, { sd: 0, hl: 0, ln: 1.2 }); ember(g, 0, 4, 1.7, '#ff9a2e'); pt(g, 'M-19 -14 Q0 -27 19 -14 L16 -10 L-16 -10 Z', '#8a6444', O(1.6)); part(g, function (g) { RR(g, -21, 16, 42, 7, 3); }, '#8a6444', O(1.4)); if (on.is) pen(g, 'M-22 -4 Q0 6 21 -6 M-20 12 Q2 2 23 10 M-6 -22 Q4 0 -4 24', '#1a1228', 2.4); }
  function wing(g, a, s, c) { wrap(g, 82, 76, a, s * 0.86, s * 0.86, function (g) { pt(g, 'M4 2 Q-18 -26 -58 -52 Q-80 -62 -84 -44 Q-84 -20 -52 -6 Q-22 6 4 8 Z', c, { sd: 5, hl: 2.4, ln: 1.6 }); pen(g, 'M0 2 Q-30 -20 -70 -46 M-4 4 Q-34 -8 -78 -34 M-36 -20 L-44 -8 M-54 -32 L-64 -20', '#7d90a8', 1.8); if (on.is) pen(g, 'M-20 -22 Q-26 -8 -20 3 M-26 -26 Q-34 -10 -28 2 M-60 -50 Q-60 -26 -50 -6', '#1a1228', 2.6); }); }
  function leg(l, w) { pen(g, l, ink(m(FD)), w + 3.4); pen(g, l, FD, w); }
  function eyeP(x, y, rx, ry, a) { part(g, el(x, y, rx, ry, a), EY, { sd: 7, hl: 2.6, ln: 2 }); g.save(); g.beginPath(); E(g, x, y, rx - 1.6, ry - 1.6, a); g.clip(); for (var i = -4; i <= 4; i++) for (var j = -4; j <= 4; j++) dot(g, x + i * 8 + (j % 2 ? 4 : 0), y + j * 7, 1.5, css(m('#e88a6a'), 0.8)); g.restore(); part(g, el(x - rx * 0.34, y - ry * 0.42, rx * 0.26, ry * 0.18, -0.5), '#ffe9dc', FLAT); }
  function head() {
    pt(g, 'M118 56 Q124 34 146 32 Q172 32 180 54 Q184 82 164 94 Q142 102 126 90 Q114 76 118 56 Z', FA, O(6)); eyeP(136, 60, 20, 26, 0.14); eyeP(171, 60, 15, 23, -0.12);
    if (pose === 'hit') { pen(g, 'M126 52 L146 60 L126 68 M180 52 L164 60 L180 68', '#ffe9dc', 4); }
    pen(g, 'M150 38 Q148 22 138 16 M160 38 Q164 22 174 18', FD, 3.4); pt(g, 'M150 86 L162 86 L165 100 Q170 104 166 108 Q156 112 150 107 Q147 103 151 100 Z', FD, O(2, 1.4)); }
  if (die) {      // 내려앉아 등불을 품고 앞발을 비빈다
    g.save(); g.translate(0, 62); wing(g, 0.6, 0.96, sh1(m(WG))); pt(g, 'M10 104 Q12 72 48 68 Q84 68 92 98 Q92 121 74 121 L24 121 Q10 120 10 104 Z', FB, O(7)); pen(g, 'M32 74 Q26 94 34 118 M52 70 Q46 94 54 119', sh2(m(FB)), 3); pt(g, 'M56 100 Q60 66 98 64 Q128 68 130 98 Q130 121 112 121 L74 121 Q56 121 56 100 Z', FA, O(7)); wing(g, 0.36, 0.96, WG); g.restore(); g.save(); g.translate(-10, 66); head(); g.restore(); g.save(); g.translate(164, gy - 24); lantern(g); g.restore(); leg('M112 ' + (gy - 22) + ' Q130 ' + (gy - 30) + ' 148 ' + (gy - 10), 5); leg('M120 ' + (gy - 8) + ' Q136 ' + (gy - 20) + ' 146 ' + (gy - 18), 5); return; }
  g.save(); g.translate(100, 96); g.rotate(pa * 0.1); g.translate(-100, -96);
  wing(g, up + 0.34, 1, sh1(m(WG)));
  leg('M66 112 Q48 130 56 146 L46 166', 5); leg('M84 118 Q74 140 84 154 L78 174', 5); leg('M100 118 Q98 140 110 150 L108 170', 5);
  pt(g, 'M12 104 Q10 80 34 68 Q64 58 86 78 Q94 100 78 116 Q50 134 26 126 Q12 118 12 104 Z', FB, { sd: 8, hl: 2.6, ln: 2, gl: function (g) { E(g, 34, 82, 9, 4, -0.5); } }); pen(g, 'M34 70 Q26 96 36 127 M52 64 Q44 94 54 127 M70 66 Q64 94 72 120', sh2(m(FB)), 3); [[20, 96], [16, 110], [30, 124], [46, 129], [62, 126]].forEach(function (q) { pen(g, 'M' + q[0] + ' ' + q[1] + ' L' + (q[0] - 6) + ' ' + (q[1] + 7), FD, 2); });      // 배
  pt(g, 'M60 92 Q58 62 92 54 Q124 52 130 78 Q132 106 108 120 Q80 126 66 112 Q60 104 60 92 Z', FA, { sd: 8, hl: 2.6, ln: 2 }); pen(g, 'M78 62 Q70 84 76 108 M94 57 Q88 82 92 112 M110 58 Q106 80 110 104', FD, 4); [[72, 66], [84, 58], [98, 54], [112, 54]].forEach(function (q) { pen(g, 'M' + q[0] + ' ' + q[1] + ' L' + (q[0] - 5) + ' ' + (q[1] - 9), FD, 2.4); });
  wing(g, up, 1.08, WG); on(100, 42, 1.9); head();
  var L = pose === 'atk' ? [168, 142] : [158, 146]; pen(g, 'M112 104 Q120 134 ' + (L[0] - 22) + ' ' + (L[1] + 2), ink(m(FD)), 9); g.save(); g.translate(L[0], L[1]); g.rotate(pa * 0.12); g.scale(1.08, 1.08); lantern(g); g.restore(); leg('M112 104 Q118 136 ' + (L[0] - 12) + ' ' + (L[1] + 8), 5.6); leg('M126 100 Q190 104 ' + (L[0] + 26) + ' ' + (L[1] - 12) + ' L' + (L[0] + 12) + ' ' + (L[1] + 6), 5.6); [[L[0] - 11, L[1] + 8], [L[0] + 12, L[1] + 6]].forEach(function (q) { part(g, circ(q[0], q[1], 5), FD, O(1.4, 1.2)); });
  if (on.is) pen(g, 'M' + (L[0] - 18) + ' ' + (L[1] + 24) + ' Q' + (L[0] - 30) + ' ' + (L[1] + 34) + ' ' + (L[0] - 24) + ' ' + (L[1] + 40) + ' M' + (L[0] + 14) + ' ' + (L[1] + 24) + ' Q' + (L[0] + 22) + ' ' + (L[1] + 34) + ' ' + (L[0] + 12) + ' ' + (L[1] + 42), '#1a1228', 2.6);
  g.restore();
} });

// ───────── 들판의 우두머리: 세계가 조각날 때 떨어진 가장 큰 것 ─────────
// 새벽 들판 · 외눈 불개 (2×1): 은퇴를 못 한 늙은 불개. 남은 한쪽 눈이 곧 그가 물어 온 해다
boss('fb_dawn', { side: 7, up: 24, bust: [84, 20, 0.9], glow: function (g, W, H, p) { halo(g, 92, 100, 84, '#8a76ff', 0.3); halo(g, 60, 60, 50, '#a06bff', 0.34); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 118, 132, 22, '#ffb23e', 0.6); halo(g, 137, 70, p === 'cast' ? 46 : 32, '#ffb23e', 0.62); halo(g, 152, 98, 22, '#ff8a3e', 0.4); }, draw: function (g, W, H, pose) {
  var gy = H - 8, B = '#3a2d60', B2 = '#241b42', GR = '#8d86a8', pa = pA(pose), cast = pose === 'cast', open = cast || pose === 'atk';
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function tuft(x, y, a, s, i) { wrap(g, x, y, a, s, s, function (g) { pt(g, 'M-12 10 Q-18 -8 -6 -18 Q-7 -10 -2 -8 Q0 -20 9 -28 Q7 -14 12 -8 Q17 2 12 10 Z', i % 2 ? '#a06bff' : '#7d4fe0', { sd: 3, hl: 1.4, ln: 1.6 }); pt(g, 'M-6 10 Q-8 0 0 -8 Q8 0 6 10 Z', '#ff9a4a', FLAT); }); }
  function headP() {
    [[84, 74, -0.9, 1.1], [82, 54, -0.62, 1.2], [94, 38, -0.3, 1.2], [110, 35, 0, 1]].forEach(function (t, i) { tuft(t[0], t[1], t[2], t[3], i); });
    pt(g, 'M94 50 L84 20 L112 36 Z', B, O(3)); pt(g, 'M126 36 L142 12 L146 26 L140 28 L150 34 L146 50 Z', B, O(3));      // 한쪽 귀는 이가 나갔다
    pt(g, 'M88 74 Q86 38 118 32 Q146 30 152 54 Q172 60 176 74 Q176 88 160 92 L150 94 Q142 116 116 112 Q92 104 88 74 Z', B, O(8, 2.4));
    if (open) { pt(g, 'M120 92 Q146 96 172 86 Q170 118 142 122 Q122 118 120 92 Z', '#1c0f1e', { sd: 0, hl: 0, ln: 1.8 }); ember(g, 144, 110, 1.9, '#ff9a2e'); pt(g, 'M122 92 L128 106 L135 94 L142 107 L149 93 L156 105 L162 90 L167 100 L172 86 Z', '#f6efe0', { sd: 0, hl: 0, ln: 1.2 }); pt(g, 'M118 98 Q124 126 146 128 Q166 124 172 100 Q166 116 146 118 Q126 116 118 98 Z', B, O(2.4)); }
    else { pt(g, 'M116 96 Q144 106 174 86 Q172 106 146 111 Q124 111 116 96 Z', B, O(3)); pt(g, 'M118 96 Q146 104 173 87 L168 95 L164 91 L158 100 L152 95 L146 103 L139 97 L132 103 L127 97 Z', '#f6efe0', { sd: 0, hl: 0, ln: 1.2 }); }
    pt(g, 'M146 66 Q166 60 175 72 Q177 84 162 88 Q146 90 142 80 Z', GR, O(3)); [[152, 80], [158, 84], [163, 79]].forEach(function (q) { dot(g, q[0], q[1], 1.2, css(m(B2))); }); part(g, el(172, 69, 6, 5), '#120c1e', { sd: 1, hl: 1.2, ln: 1.2 }); pt(g, 'M112 104 L108 120 L118 113 L122 126 L128 114 Z', GR, O(2, 1.2));      // 센 주둥이
    if (pose === 'die') { pen(g, 'M126 66 Q134 72 142 66', '#f6efe0', 3); } else { part(g, function (g) { for (var i = 0; i < 24; i++) { var q = i / 24 * 6.2832, k = i % 2 ? 11 : 15.6; g[i ? 'lineTo' : 'moveTo'](135 + Math.cos(q) * k, 66 + Math.sin(q) * k); } g.closePath(); }, '#ff9a2e', { sd: 2, hl: 1, ln: 1.5 }); dot(g, 135, 66, pose === 'hit' ? 6 : 9.6, css(m(LIT))); dot(g, 134, 65, 5, css(m(CORE))); pt(g, 'M136 58 Q140 66 136 74 Q132.6 66 136 58 Z', '#3a1408', FLAT); pen(g, 'M116 50 Q130 46 150 58', B2, 6); }      // 해가 된 눈
    pen(g, 'M98 72 Q105 77 112 72', B2, 3.4); pen(g, 'M96 54 L114 88 M101 62 L95 65 M107 73 L101 77 M112 82 L106 86', '#c9a7d8', 2.2);      // 감긴 눈과 흉터
  }
  if (pose === 'die') { tuft(28, gy - 30, -0.3, 0.8, 0); tuft(48, gy - 34, 0, 0.8, 1); pt(g, 'M8 ' + gy + ' Q8 ' + (gy - 32) + ' 44 ' + (gy - 34) + ' Q90 ' + (gy - 40) + ' 110 ' + (gy - 20) + ' L112 ' + gy + ' Z', B, O(6)); g.save(); g.translate(-14, 30); headP(); g.restore(); return; }
  function leg(x, c, k) { pt(g, 'M' + (x - 11) + ' 96 Q' + (x - 13) + ' 118 ' + (x - 8 - k) + ' ' + (gy - 10) + ' L' + (x + 10) + ' ' + (gy - 10) + ' Q' + (x + 12) + ' 116 ' + (x + 12) + ' 98 Z', c, O(4)); pt(g, 'M' + (x - 12 - k) + ' ' + gy + ' Q' + (x - 12 - k) + ' ' + (gy - 14) + ' ' + x + ' ' + (gy - 14) + ' Q' + (x + 18) + ' ' + (gy - 14) + ' ' + (x + 19) + ' ' + gy + ' Z', c, O(2.4)); [3, 10].forEach(function (q) { pen(g, 'M' + (x + q) + ' ' + (gy - 8) + ' L' + (x + q) + ' ' + (gy - 1), ink(m(c)), 1.6); }); }
  leg(46, sh1(m(B2)), 3); leg(98, sh1(m(B2)), 0);
  g.save(); g.translate(50, gy - 10); g.rotate(pa * 0.06 - (cast ? 0.06 : 0)); g.translate(-50, -(gy - 10));
  pt(g, 'M26 88 Q6 84 8 58 Q12 36 30 40 Q42 48 34 60 Q26 62 24 54 Q16 70 36 80 Z', B, O(4)); tuft(33, 44, 0.3, 0.8, 1);
  [[30, 72, -0.4, 1], [46, 64, -0.2, 1.24], [62, 62, 0, 1.36], [78, 62, 0.1, 1.2]].forEach(function (t, i) { tuft(t[0], t[1], t[2], t[3], i); });
  leg(26, B, 4); leg(116, B, 0);
  pt(g, 'M14 96 Q12 70 44 70 Q90 60 122 76 Q134 100 114 116 Q74 124 36 120 Q16 116 14 96 Z', B, { sd: 8, hl: 2.6, ln: 2 }); pen(g, 'M36 86 L46 96 L40 106 M58 80 L66 92 L60 102 L66 112 M80 80 L88 92 L82 102', '#ff8a3e', 3);
  pt(g, 'M100 66 Q92 92 104 116 L116 114 Q106 92 112 66 Z', '#8a6a4a', O(2.4)); [[101, 80], [102, 94], [106, 107]].forEach(function (q) { dot(g, q[0], q[1], 2, css(m('#d8dce6'))); }); [[108, 122], [112, 131]].forEach(function (q, i) { g.beginPath(); E(g, q[0], q[1], 4, 5.4, 0.3); g.lineWidth = 4.6; g.strokeStyle = css(ink(m('#8b8fa8'))); g.stroke(); g.lineWidth = 2.4; g.strokeStyle = css(m('#a9adc4')); g.stroke(); });      // 끊어진 목줄
  g.save(); g.translate(104, 92); g.rotate(cast ? -0.22 : pa * 0.08); g.translate(-104, -92); headP(); g.restore(); g.restore();
} });
// 물속 동네 · 검은물 (2×2): 꺼진 가로등을 낚싯대처럼 등에 심은 그늘. 불빛에 홀려 빠진 것들을 하나도 돌려주지 않는다
boss('fb_mire', { side: 9, up: 20, bust: [44, 74, 0.72], glow: function (g, W, H, p) { halo(g, 100, 130, 98, '#8a76ff', 0.3); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 100, 176, 34, '#ffd257', 0.5); var y = p === 'atk' ? 84 : 60; halo(g, 146, y, p === 'cast' ? 52 : 46, '#ffd257', 0.66); var q = g.createLinearGradient(0, y, 0, y + 90); q.addColorStop(0, css(rgb('#ffe39a'), 0.42)); q.addColorStop(1, css(rgb('#ffe39a'), 0)); g.beginPath(); poly(g, [134, y + 4, 158, y + 4, 186, y + 90, 108, y + 90]); g.fillStyle = q; g.fill(); }, draw: function (g, W, H, pose) {
  var gy = H - 8, WA = '#33305e', WB = '#221d44', WL = '#5a63a0', PO = '#5c6a74', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk', die = pose === 'die', ly = atk ? 76 : 52;
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function lampPost(x) { var d = 'M' + x + ' 132 L' + x + ' 46 Q' + x + ' 16 104 14 Q142 12 146 ' + (ly - 14); pen(g, d, ink(m(PO)), 13); pen(g, d, PO, 8.6); pen(g, 'M' + (x - 2) + ' 128 L' + (x - 2) + ' 48', lt(m(PO), 0.4), 1.8); part(g, function (g) { RR(g, x - 8, 92, 16, 9, 3); }, PO, O(2)); part(g, function (g) { RR(g, x - 7, 50, 14, 7, 3); }, PO, O(2)); pt(g, 'M' + (x - 4) + ' 74 L' + (x - 26) + ' 70 L' + (x - 26) + ' 86 L' + (x - 4) + ' 84 Z', '#8a94a8', O(2)); pen(g, 'M' + (x - 21) + ' 76 L' + (x - 10) + ' 77 M' + (x - 21) + ' 80 L' + (x - 13) + ' 80.6', '#5c6a74', 1.6); wrap(g, 146, ly, pa * 0.12, 1, 1, function (g) { part(g, el(0, 8, 15, 9), LIT, { sd: 2, hl: 0, ln: 1.6 }); dot(g, 0, 9, 6, css(m(CORE))); pt(g, 'M-20 8 Q-18 -12 0 -14 Q18 -12 20 8 Q0 2 -20 8 Z', PO, O(3)); }); }      // 가로등
  function umbrella(g) { pen(g, 'M0 0 L4 30 Q4 38 -3 36', '#3a2a24', 4); pt(g, 'M-26 6 Q-24 -20 0 -22 Q24 -20 26 6 Q19 0 13 6 Q7 0 0 6 Q-7 0 -13 6 Q-19 0 -26 6 Z', '#c8443e', O(4)); pen(g, 'M0 -21 L0 4 M0 -21 Q-13 -12 -13 4 M0 -21 Q13 -12 13 4', '#8a2a2a', 1.6); }
  function shoe(g) { pt(g, 'M-14 -6 Q-10 -10 -4 -7 Q2 0 14 1 Q18 8 10 9 L-13 9 Q-17 2 -14 -6 Z', '#f0ead8', O(2, 1.4)); pt(g, 'M-12 -4 Q-9 -7 -5 -5 Q-4 -1 0 1 L-12 1 Z', '#4a5a86', { flat: 1, ln: 0.8 }); }
  function ball(g) { part(g, circ(0, 0, 11), '#e6b84a', O(3)); pen(g, 'M-10 -3 Q0 4 10 -3 M-2 -10.6 Q-6 0 -1 10.6', '#8a5a24', 1.8); }
  if (die) { pt(g, 'M6 ' + gy + ' Q12 ' + (gy - 18) + ' 50 ' + (gy - 20) + ' Q100 ' + (gy - 28) + ' 150 ' + (gy - 18) + ' Q188 ' + (gy - 14) + ' 192 ' + gy + ' Z', WA, O(5)); pen(g, 'M70 ' + (gy - 12) + ' Q78 ' + (gy - 6) + ' 86 ' + (gy - 12) + ' M112 ' + (gy - 12) + ' Q120 ' + (gy - 6) + ' 128 ' + (gy - 12), D.eye, 3); wrap(g, 44, gy - 38, -0.3, 1, 1, umbrella); wrap(g, 100, gy - 30, 0.1, 1, 1, shoe); wrap(g, 150, gy - 28, 0, 1, 1, ball); return; }
  g.save(); g.translate(100, gy); g.rotate(pa * 0.05); if (cast) g.scale(0.97, 1.05); g.translate(-100, -gy);
  lampPost(52);
  pt(g, 'M8 ' + gy + ' Q2 ' + (gy - 40) + ' 22 ' + (gy - 62) + ' Q34 98 74 88 Q96 74 128 88 Q164 98 176 ' + (gy - 58) + ' Q196 ' + (gy - 34) + ' 190 ' + gy + ' Q170 ' + (gy - 10) + ' 154 ' + gy + ' Q134 ' + (gy - 10) + ' 116 ' + gy + ' Q98 ' + (gy - 10) + ' 78 ' + gy + ' Q58 ' + (gy - 10) + ' 40 ' + gy + ' Q24 ' + (gy - 10) + ' 8 ' + gy + ' Z', WA, { sd: 12, hl: 3, ln: 2 });
  pen(g, 'M30 ' + (gy - 44) + ' Q36 112 62 102 M24 ' + (gy - 22) + ' Q38 ' + (gy - 30) + ' 52 ' + (gy - 22) + ' M148 ' + (gy - 20) + ' Q160 ' + (gy - 28) + ' 174 ' + (gy - 20), WL, 3);
  // 얼굴: 물낯에 뜬 큰 웃음
  if (pose === 'hit') { eyeX(g, 88, 118, 7); eyeX(g, 134, 117, 6.4); } else eyes(g, 112, 118, 3.1, pose);
  var o = atk || cast ? 12 : 0; pt(g, 'M52 142 Q108 160 172 138 Q172 ' + (172 + o * 0.6) + ' 112 ' + (177 + o * 0.6) + ' Q58 ' + (174 + o * 0.6) + ' 52 142 Z', '#0c0918', { sd: 0, hl: 0, ln: 2 }); pt(g, 'M55 143.6 L64 160 L74 148.4 L86 165 L98 151 L111 167 L123 150 L136 163 L147 146.6 L158 157 L169 139.6 Q112 160 55 143.6 Z', D.eye, { sd: 0, hl: 0, ln: 1.4 }); if (o) pt(g, 'M70 178 L80 165 L90 180 L102 168 L114 183 L126 168 L138 178 L148 164 L154 172 Q112 192 70 178 Z', D.eye, { sd: 0, hl: 0, ln: 1.4 });
  // 돌려주지 않는 것들
  wrap(g, 30, 118, -0.36, 0.96, 0.96, umbrella); wrap(g, 172, 122 - (cast ? 8 : 0), 0.3, 1, 1, ball); wrap(g, 38, gy - 16, -0.12, 1.05, 1.05, shoe);
  g.restore();
} });
// 시계탑 · 막차 그늘 (1×2): 일어선 기차. 앞창이 눈이고 옆창마다 못 내린 손님의 눈빛이 비친다
boss('fb_spire', { side: 14, up: 21, bust: [32, 24, 0.86], glow: function (g, W, H, p) { halo(g, 88, 90, 86, '#8a76ff', 0.34); }, lite: function (g, W, H, p) { if (p === 'die') return halo(g, 104, 172, 34, '#ffd257', 0.6); halo(g, 92, 38, p === 'cast' ? 58 : 36, '#ffe08a', 0.66); if (p === 'atk' || p === 'cast') { var q = g.createLinearGradient(100, 0, 176, 0); q.addColorStop(0, css(rgb('#ffeeb0'), 0.6)); q.addColorStop(1, css(rgb('#ffeeb0'), 0)); g.beginPath(); poly(g, [98, 34, 98, 44, 176, 84, 176, 10]); g.fillStyle = q; g.fill(); } halo(g, p === 'atk' ? 160 : 150, p === 'atk' ? 116 : p === 'cast' ? 58 : 158, 20, '#ff6a5a', 0.6); }, draw: function (g, W, H, pose) {
  g.translate(0, 4);
  var gy = H - 12, CA = '#3f4c8a', CB = '#272c58', ST = '#e8dcc0', IR = '#8b8fa8', pa = pA(pose), cast = pose === 'cast', atk = pose === 'atk';
  function O(sd, hl) { return { sd: sd, hl: hl == null ? 2 : hl, ln: 1.8 }; }
  function win(x, y, w, h, i) { part(g, function (g) { RR(g, x, y, w, h, 3); }, '#ffd77a', { sd: 2, hl: 0, ln: 1.5 }); pt(g, 'M' + (x + 2) + ' ' + (y + h) + ' Q' + (x + 2) + ' ' + (y + 5) + ' ' + (x + w / 2) + ' ' + (y + 5) + ' Q' + (x + w - 2) + ' ' + (y + 5) + ' ' + (x + w - 2) + ' ' + (y + h) + ' Z', '#1a1430', FLAT); dot(g, x + w / 2 - 2.6, y + h * 0.62, 1.4, '#fff'); dot(g, x + w / 2 + 2.6, y + h * 0.62, 1.4, '#fff'); }      // 손님
  function car(x, y, w, h, n) { part(g, function (g) { RR(g, x, y, w, h, 9); }, CA, O(6, 2.4)); part(g, function (g) { RR(g, x, y + h - 12, w, 6, 1); }, ST, { sd: 1, hl: 0, ln: 1 }); for (var i = 0; i < n; i++) win(x + 7 + i * ((w - 12) / n), y + 8, (w - 12) / n - 5, h - 25, i); }
  function front(g) {      // 가운데 (92, 62): 기차 앞머리
    pt(g, 'M44 100 L42 44 Q44 18 68 14 L116 14 Q140 18 142 44 L140 100 Q132 112 92 113 Q52 112 44 100 Z', CA, { sd: 8, hl: 2.6, ln: 2 }); pt(g, 'M43 76 Q92 88 141 76 L141 86 Q92 98 43 86 Z', ST, { sd: 1.6, hl: 0, ln: 1.2 }); pt(g, 'M60 14 Q62 4 74 3 L110 3 Q122 4 124 14 Z', CB, O(2));
    pt(g, 'M50 46 Q52 34 66 32 L87 32 L87 72 Q66 71 51 66 Z M97 32 L119 32 Q132 34 134 46 L133 66 Q118 71 97 72 Z', '#120d22', { sd: 0, hl: 0, ln: 2 });
    if (pose === 'hit' || pose === 'die') { pen(g, 'M58 48 L80 54 L58 62 M126 48 L104 54 L126 62', '#ffd77a', 4); } else { pt(g, 'M54 40 Q74 42 84 58 Q72 70 55 62 Z M130 40 Q111 42 100 58 Q112 70 129 62 Z', '#ffe08a', FLAT); pt(g, 'M71 47 Q76 56 71 65 Q66 57 71 47 Z M113 47 Q118 56 113 65 Q108 57 113 47 Z', '#3a1430', FLAT); }      // 앞창이 곧 눈
    pen(g, 'M56 70 L82 58 M128 70 L102 58', IR, 2);      // 빗물닦개
    part(g, circ(92, 23, 11), IR, O(2)); dot(g, 92, 23, 8, css(m('#ffe9a0'))); dot(g, 91, 22, 4, css(m('#fffdf0')));
    pt(g, 'M54 92 Q92 104 130 92 L124 116 Q92 126 60 116 Z', '#120d22', { sd: 0, hl: 0, ln: 2 }); pt(g, 'M56 93 L64 107 L72 97 L81 111 L92 99 L103 111 L112 97 L120 107 L128 93 Q92 104 56 93 Z M66 118 L73 108 L82 121 L92 111 L102 121 L111 108 L118 118 Q92 125 66 118 Z', IR, { sd: 1, hl: 1, ln: 1.3 }); [[50, 82], [134, 82]].forEach(function (q) { part(g, circ(q[0], q[1], 4.4), '#e0483e', { sd: 1.2, hl: 1, ln: 1.3 }); });      // 배장기 이빨과 붉은 등
  }
  function lamp(g) { pen(g, 'M-7 -14 Q0 -26 7 -14', IR, 2.6); part(g, function (g) { RR(g, -10, -14, 20, 26, 5); }, CB, O(2)); part(g, circ(0, -1, 7), '#ff5a48', { sd: 1.6, hl: 1, ln: 1.4 }); dot(g, -1.6, -2.6, 2.4, css(m('#ffd9c8'))); }
  function strap(x, y, l) { pen(g, 'M' + x + ' ' + y + ' L' + (x + 1) + ' ' + (y + l), '#6a5a48', 3); g.beginPath(); E(g, x + 1, y + l + 6.4, 6.4, 6.4); g.lineWidth = 5; g.strokeStyle = css(ink(m(ST))); g.stroke(); g.lineWidth = 2.8; g.strokeStyle = css(m(ST)); g.stroke(); }
  if (pose === 'die') { pt(g, 'M10 ' + gy + ' Q20 ' + (gy - 18) + ' 60 ' + (gy - 14) + ' L130 ' + (gy - 14) + ' Q164 ' + (gy - 16) + ' 168 ' + gy + ' Z', D.a, O(3)); g.save(); g.translate(18, gy - 38); g.rotate(-0.12); car(0, 0, 62, 36, 3); g.restore(); g.save(); g.translate(102, gy - 48); g.rotate(0.16); g.scale(0.8, 0.8); g.translate(-92, -62); front(g); g.restore(); return; }
  g.save(); g.translate(88, gy); g.rotate(pa * 0.07); if (cast) g.scale(0.98, 1.02); g.translate(-88, -gy);
  pt(g, 'M54 176 Q32 180 18 ' + gy + ' Q34 ' + (gy - 8) + ' 44 ' + gy + ' Q58 ' + (gy - 10) + ' 72 ' + gy + ' Q88 ' + (gy - 10) + ' 104 ' + gy + ' Q118 ' + (gy - 10) + ' 132 ' + gy + ' Q146 ' + (gy - 10) + ' 160 ' + gy + ' Q148 178 122 172 Z', D.a, O(5)); pen(g, 'M34 ' + (gy - 6) + ' Q40 186 56 184 M140 ' + (gy - 8) + ' Q134 184 122 184', D.h, 3);
  g.save(); g.translate(86, 172); g.rotate(-0.08); car(-34, -16, 68, 34, 3); g.restore();
  // 팔: 뒷손에는 손잡이가 주렁주렁, 앞손에는 신호등
  var A1 = cast ? [18, 74] : atk ? [22, 128] : [20, 138]; pen(g, 'M58 122 Q26 112 ' + A1[0] + ' ' + A1[1], ink(m(D.a)), 17); pen(g, 'M58 122 Q26 112 ' + A1[0] + ' ' + A1[1], D.a, 13); [-9, 1, 11].forEach(function (x, i) { strap(A1[0] + x, A1[1] + 4, 14 + (i % 2) * 7); }); part(g, circ(A1[0], A1[1], 10), D.A, O(2.4, 1.6));
  g.save(); g.translate(90, 136); g.rotate(0.07); car(-40, -20, 80, 40, 3); g.restore();
  g.save(); g.translate(92, 110); g.rotate(pose === 'hit' ? -0.12 : atk ? 0.12 : 0); g.translate(-92, -110); front(g); g.restore();
  var A2 = cast ? [150, 80] : atk ? [160, 98] : [150, 136]; pen(g, 'M126 124 Q148 112 ' + A2[0] + ' ' + A2[1], ink(m(D.a)), 17); pen(g, 'M126 124 Q148 112 ' + A2[0] + ' ' + A2[1], D.h, 13); g.save(); g.translate(A2[0], A2[1] + (cast ? -20 : 20)); lamp(g); g.restore(); part(g, circ(A2[0], A2[1], 10), D.A, O(2.4, 1.6));
  g.restore();
} });
})();
