// 명품 필살기 (w): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   다스 몰 · 세일러 새턴 · 자타나 · 스네이프 · 맥고나걸 · 벨라트릭스 · 갈라드리엘 · 드라큘라. 사람마다 한 장면을 따로 그린다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function petal(g, L, w) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -L * 0.5, 0, -L); g.quadraticCurveTo(-w, -L * 0.5, 0, 0); }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 곧은 빛줄기: 옅은 번짐 · 밝은 테 · 흰 심지의 세 겹 (앞이 +x)
function beam(g, x0, L, w, rim, glow, a) {
  g.globalAlpha = a * 0.32; g.fillStyle = glow; g.beginPath(); g.moveTo(x0, -w * 1.9); g.lineTo(x0 + L, -w * 2.4); g.lineTo(x0 + L, w * 2.4); g.lineTo(x0, w * 1.9); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; g.beginPath(); g.moveTo(x0, -w); g.lineTo(x0 + L, -w * 1.2); g.quadraticCurveTo(x0 + L + w * 1.6, 0, x0 + L, w * 1.2); g.lineTo(x0, w); g.fill();
  g.fillStyle = W; g.fillRect(x0, -w * 0.38, L, w * 0.76);
}
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
function sp(c, x, y, cols, n, s) { c.spray(x, y - 0.3, cols, n, c.a0, 0.6, { spd: s || 90, up: 12, life: 0.32, size: 2 }); }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// 연출을 옮겨도 원래의 두 타와 피해 비율은 바꾸지 않는다.
[false, true].forEach(function (big) {
  U.combo('w_nightking' + (big ? '_x' : ''), { beats: big ? [0.3, 0.9] : [0.3, 0.8], w: big ? [1, 1.4] : [1, 1.2], k: big ? 1.05 : 1.07 });
});

// 새턴의 한 번 내려치는 박자는 유지한다. 낫과 보호막은 nightfold.js 에서 그린다.
['w_saturn','w_saturn_x'].forEach(function(sid){U.combo(sid,{beats:[.92],w:[1],k:1});});

// ───────── 스네이프 · 섹튬셈프라 / 언제까지나 ─────────
// 피해 보정이 이 등록을 읽는다. 칼자국과 사슴은 silverink.js에서 타격에 맞춰 그린다.
[false, true].forEach(function(big) {
  var sid = 'w_snape' + (big ? '_x' : '');
  U.combo(sid, { beats: big ? [0.55, 0.68, 0.85] : [0.32, 0.44, 0.6], w: [1, 1, 1.4], k: big ? 1.15 : 1.2 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'snape', own: 1,
    motion: big ? '은빛 사슴이 뛰어넘고 칼날이 손목에 감기기' : '깃펜으로 그은 검은 칼자국이 발목을 붙들기',
    cast: function (c) { DS.silverInk(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});

// ───────── 벨라트릭스 레스트레인지 · 크루시오 / 미친 웃음 ─────────
//   보통: 적마다 굵은 검보랏빛 번개 한 줄기가 세 번 꺾여 꽂히고 그 자리에서 가시가 돋는다. 둘째 박자에 한 번 더. 어둠 속에서 큰 웃는 입 하나가 벌어지고(짙은 입술과 이만), 번개는 그 입에서 뻗어 나간다. 각성: 번개가 더 굵고 웃는 얼굴이 더 크다
var BL = { core: '#f0c8ff', mid: '#9a3ad8', deep: '#2a0838', glow: '#c86aff', hair: '#120814', hairL: '#3a1a44' };
X.kind('bl_bolt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 적마다 굵은 한 줄기가 세 번 꺾여 꽂히고, 꽂힌 자리에서 가시가 돋는다
  var t = follow(V, p), x0 = x + p.s * 14, y0 = y - 30, ex = t[0], ey = t[1] - 8, dx = ex - x0, dy = ey - y0, D = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / D, ny = dx / D, go = out(u01(f / 0.25)), a = f < 0.6 ? 1 : (1 - f) / 0.4, o = (hs(p.sd, 3) - 0.5) * 2;
  var P = [[x0, y0], [x0 + dx * 0.33 + nx * 16 * o, y0 + dy * 0.33 + ny * 16 * o], [x0 + dx * 0.66 - nx * 14 * o, y0 + dy * 0.66 - ny * 14 * o], [ex, ey]], L = go * 3, j, w;
  for (w = 0; w < 3; w++) { g.globalAlpha = a * [0.35, 1, 1][w]; g.strokeStyle = [BL.glow, BL.deep, BL.core][w]; g.lineWidth = [11, 6, 2][w] * p.sz; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0);
    for (j = 1; j <= 3; j++) { var u = Math.min(1, L - (j - 1)); if (u <= 0) break; g.lineTo(P[j - 1][0] + (P[j][0] - P[j - 1][0]) * u, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * u); } g.stroke(); }
  var th = u01((f - 0.22) / 0.2); if (th > 0) for (j = 0; j < 6; j++) { var an = -PI / 2 + (j - 2.5) * 0.45, l = (8 + hs(j, p.sd) * 7) * th * p.sz; frame(g, ex, ey + 6, an, function () { g.globalAlpha = a; g.fillStyle = BL.deep; pg(g, [[-2.6, 0], [0, -l], [2.6, 0]]); g.fill(); g.fillStyle = BL.core; pg(g, [[-0.8, -1], [0, -l * 0.85], [0.8, -1]]); g.fill(); }); }
  g.lineJoin = 'miter'; g.lineCap = 'butt'; g.globalAlpha = 1;
} });
X.kind('bl_laugh', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어둠 속에서 벌어지는 큰 웃는 입 하나: 짙은 입술 · 위아래 이 · 검은 속
  var op = out(u01(f / 0.2)), a = f < 0.75 ? 1 : (1 - f) / 0.25, sh = V.calmN ? 0 : sin(f * 60) * 1.4 * op, W = 30 * p.sz, H = 13 * p.sz * op, i;
  frame(g, x + p.s * 14, y - 30 + sh, 0, function () {
    g.globalAlpha = a * 0.55; g.fillStyle = '#05020a'; g.beginPath(); g.ellipse(0, 0, W * 1.5, W * 0.8, 0, 0, TAU); g.fill();
    g.globalAlpha = a; g.fillStyle = '#5a0a2a'; g.beginPath(); g.moveTo(-W, 0); g.bezierCurveTo(-W * 0.5, -H - 6, W * 0.5, -H - 6, W, 0); g.bezierCurveTo(W * 0.5, H + 8, -W * 0.5, H + 8, -W, 0); g.fill();
    g.fillStyle = '#0a0004'; g.beginPath(); g.moveTo(-W * 0.86, 0); g.bezierCurveTo(-W * 0.45, -H, W * 0.45, -H, W * 0.86, 0); g.bezierCurveTo(W * 0.45, H + 2, -W * 0.45, H + 2, -W * 0.86, 0); g.fill();
    g.fillStyle = '#f2eae0'; for (i = 0; i < 8; i++) { var u = (i + 0.5) / 8, tx = -W * 0.8 + u * W * 1.6, top = -H * 0.9 * sin(u * PI) - 0.5, tw = W * 0.09; pg(g, [[tx - tw, top], [tx + tw, top], [tx + tw * 0.7, top + 5 * p.sz * op], [tx - tw * 0.7, top + 5 * p.sz * op]]); g.fill();
      var bot = (H + 1) * 0.9 * sin(u * PI) + 0.5; if (i > 0 && i < 7) { pg(g, [[tx - tw, bot], [tx + tw, bot], [tx + tw * 0.7, bot - 4 * p.sz * op], [tx - tw * 0.7, bot - 4 * p.sz * op]]); g.fill(); } }
    g.strokeStyle = BL.glow; g.lineWidth = 1; g.globalAlpha = a * 0.6; g.beginPath(); g.moveTo(-W, 0); g.bezierCurveTo(-W * 0.5, -H - 6, W * 0.5, -H - 6, W, 0); g.stroke(); });
  g.globalAlpha = 1;
} });
function bellatrix(sid, big) {
  ult(sid, big, 'bellatrix', { col: BL.mid, pose: 'shake', snd: 'curse',
    cast: function (c) { var s = c.dx < -0.01 ? -1 : 1; c.fx('bl_laugh', { x: c.ux, y: c.uy, s: s, sz: big ? 1.3 : 1.05, dur: 1.2 }); c.wash(BL.deep, 0.1, 1.1); },
    beat: function (c, i, last) {
      var s = c.dx < -0.01 ? -1 : 1; (c.ids || []).slice(0, 3).forEach(function (id, j) { var q = c.pos(id); if (q) c.fx('bl_bolt', { x: c.ux, y: c.uy, s: s, tid: id, lx: q[0], ly: q[1], sz: big ? 1.3 : 1.05, sd: 3 + j + i * 5, dur: 0.55 }); });
      c.hits(function (x, y) { c.burst(x, y - 0.4, [BL.core, BL.mid, BL.deep], 5, { spd: 50, up: 20, life: 0.4 }); }, 6);
      c.sfx(last ? 'curse' : 'thunder').shake(last ? (big ? 0.34 : 0.24) : 0.18).flash(BL.glow, 0.05); if (last) c.light(c.ux, c.uy, 60, BL.glow, 0.6, 0.5);
    } });
}
bellatrix('w_bellatrix', false); bellatrix('w_bellatrix_x', true);

// ───────── 갈라드리엘 · 별빛 병 / 거울 속의 내일 ─────────
//   보통: 작은 유리병을 높이 들면 그 안의 별이 하얗게 피어 여덟 갈래로 반짝이고, 별빛 조각이 아군마다 내려앉는다. 각성: 발밑에 은빛 물동이 거울이 둥글게 비치고, 물결 위로 별빛이 흔들린다
var GL = { w: '#ffffff', star: '#eaf4ff', blue: '#a8d0ff', silver: '#c8d0e0', water: '#6a8ac8' };
X.kind('gl_phial', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 든 유리병과 피어나는 여덟 갈래 별
  var up = out(f * 4), a = f < 0.65 ? 1 : (1 - f) / 0.35, R = 26 * up * p.sz, rot = V.calmN ? 0 : f * 1.2, cy = y - 30, i;
  g.globalAlpha = a * 0.8; g.fillStyle = GL.star; g.beginPath(); for (i = 0; i < 16; i++) { var t = rot + i * PI / 8, r = i % 2 ? R * 0.12 : R * (i % 4 ? 0.55 : 1); g.lineTo(x + cos(t) * r, cy + sin(t) * r); } g.fill();
  dot(g, x, cy, R * 0.35, GL.blue, a * 0.4); oval(g, x, cy + 3, 3.2, 4.2, GL.silver, a); g.fillStyle = GL.silver; g.fillRect(x - 1.2, cy - 4, 2.4, 4); dot(g, x, cy + 3, 2.4, GL.w, a);
  g.globalAlpha = 1;
} });
X.kind('gl_mirror', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 발밑의 은빛 물동이 거울과 흔들리는 별빛
  var q = out(f * 3), a = f < 0.6 ? 1 : (1 - f) / 0.4, k = V.calmN ? 0 : time * 3, i;
  oval(g, x, y, 36 * q, 14 * q, GL.water, a * 0.55); g.globalAlpha = a; g.strokeStyle = GL.silver; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, y, 36 * q, 14 * q, 0, 0, TAU); g.stroke();
  g.strokeStyle = GL.star; g.lineWidth = 0.8; for (i = 0; i < 3; i++) { var r = ((k * 0.2 + i / 3) % 1) * 30 * q; g.globalAlpha = a * (1 - r / 30); g.beginPath(); g.ellipse(x, y, r, r * 0.4, 0, 0, TAU); g.stroke(); }
  for (i = 0; i < 5; i++) dot(g, x + cos(i * 1.3 + k) * 22 * q, y + sin(i * 1.3 + k) * 8 * q, 1.6, GL.w, a);
  g.globalAlpha = 1;
} });
function galadriel(sid, big) {
  ult(sid, big, 'galadriel', { col: GL.star, pose: 'rise', snd: 'holy',
    beat: function (c) {
      var x = c.ux, y = c.uy; c.fx('gl_phial', { x: x, y: y, sz: big ? 1.3 : 1, dur: 1.3 }); c.sfx('heal').light(x, y - 2, big ? 80 : 64, GL.star, 0.8, 1);
      if (big) { c.fx('gl_mirror', { x: x, y: y + 0.2, dur: 1.4 }); c.flash(GL.w, 0.06); }
      c.hits(function (hx, hy) { c.burst(hx, hy - 1, [GL.w, GL.star, GL.blue], 5, { spd: 16, up: -20, grav: 30, life: 0.8, size: 1.6 }); }, 10);
    } });
}
galadriel('w_galadriel', false); galadriel('w_galadriel_x', true);

// ───────── 드라큘라 · 피의 밤 / 영원한 밤 ─────────
// ultfx_end의 마법 피해 보정 전에 등록한다. 박쥐와 붉은 달은 batwing.js에서 그린다.
function bite(c, last) {
  var a = c.flock, hits = [];
  c.hits(function (x, y, i, u) {
    if (!u.veil) hits.push({ tid: u.id, lx: x, ly: y });
  }, 13);
  a.mark = c.V.gclk; a.fin = last;
  a.waves.push({ at: a.mark, hits: hits });
  if (hits.length) a.lit++;
}
function dracula(sid, big) {
  U.combo(sid, { beats: [0.5, 0.7, 0.9], w: [1, 1, 1.3], k: big ? 1.29 : 1.38 });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'dracula', own: 1, motion: big ? '박쥐 날개로 붉은 달 감싸기' : '',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      var b = c.S.beats, end = b[b.length - 1], t = c.V.gclk;
      var a = c.flock = { big: big, waves: [], lit: 0, total: c.S.tempo.count, at: t, mark: t, fin: false, cancel: false };
      c.dim(end + 0.5).castPose('#ed1646').sfx('dark').light(c.ux, c.uy - 1, big ? 38 : 28, '#ed1646', 0.55, b[0]);
      if (!c.calm) { c.pose('rise', b[0], big ? 5 : 3); a.pose = c.v && c.v.skp; }
      c.at(0.15, function () { if (!a.cancel) c.sfx('wind'); });
      c.fx('batwing', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
      c.fx('batbite', { x: c.ux, y: c.uy, dur: end + 0.65, a: a });
    },
    pulse: function (c) { bite(c, false); },
    beat: function (c, i, last) {
      bite(c, last);
      if (!last) { c.sfx('hit').shake(0.1); return; }
      c.sfx('curse').shake(big ? 0.32 : 0.22).light(c.ux, c.uy, 54, '#ed1646', 0.7, 0.5);
    },
    cancel: function (c) {
      c.flock.cancel = true;
      if (c.v && c.v.skp === c.flock.pose) c.v.skp = null;
      if (c.V.ultDim && c.V.ultDim.id === c.u.id) c.V.ultDim = null;
    }
  });
}
dracula('w_dracula', false); dracula('w_dracula_x', true);
})();
