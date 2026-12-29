// 명품 필살기 (p): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   제갈량 · 을지문덕 · 마리 퀴리 · 아이작 뉴턴 · 요다 · 진 그레이 · 사루만. 사람마다 한 장면을 따로 그린다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, env = X.env;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
function abs(v) { return v < 0 ? -v : v; }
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
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain, motion: o.motion, cancel: o.cancel,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 제갈량 · 동남풍 / 적벽의 불바람 ─────────
// 마법 피해 보정 전에 등록한다. 그림은 eastwind.js에서 중간 타격까지 받아 그린다.
function zhugeliang(sid, big) {
  U.combo(sid, { beats: big ? [0.45, 0.6, 0.75, 0.9, 1.25] : [0.4, 0.55, 0.7, 0.95], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.6], k: 1.36, push: big ? [4] : [3] });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhugeliang', own: 1,
    motion: big ? '불붙은 배 다섯 척이 바람을 타고 달린다' : '깃털 부채로 여덟 번 불바람을 보낸다',
    cast: function (c) { DS.eastwind.start(c, big); },
    pulse: function (c) { DS.eastwind.blow(c, false, false); },
    beat: function (c, i, last) { DS.eastwind.blow(c, true, last); },
    cancel: function (c) { DS.eastwind.cancel(c); }
  });
}
zhugeliang('w_zhugeliang', false); zhugeliang('w_zhugeliang_x', true);

// 을지문덕의 수문과 물살은 sluice.js에서 그린다.

// 마리 퀴리의 유리관과 빛의 자국은 cloudtrail.js에서 그린다.

// ───────── 아이작 뉴턴 · 만유인력 / 프린키피아 ─────────
// 첫 타격에 끌려온 길을 긋는다. 사과가 갈라지는 것은 두 번째 타격이 실제로 들어올 때뿐이다.
function newton(sid, big) {
  ult(sid, big, 'newton', { col: '#ffd071', pose: 'rise', snd: 'magic',
    motion: big ? '궤도를 벗어난 사과와 펼쳐지는 책' : '가지에서 떨어져 둘로 갈라지는 사과',
    cast: function (c) { DS.applefall.start(c, big); },
    beat: function (c, i, last) { DS.applefall.land(c, last); },
    cancel: function (c) { c.gravity.cut = true; DS.ultMotion.cancelPose(c, c.gravity); }
  });
}
newton('w_newton', false); newton('w_newton_x', true);
// ───────── 요다 · 포스 / 포스와 함께하길 ─────────
// 지층을 들어 올리는 박자와 반사 장비는 shale.js에서 실제 명중과 원거리 반사를 따라간다.
function yoda(sid, big) {
  ult(sid, big, 'yoda', { col: '#a8ffae', pose: 'rise', snd: 'holy',
    motion: big ? '세 번 들썩인 돌을 접어 쌍날로' : '바위를 밀어내고 손등에 돌날을 붙이기',
    cast: function (c) { DS.shale.start(c, big); },
    beat: function (c) { c.boom('slam').shake(big ? 0.36 : 0.24).stop(0.05).light(c.cx, c.cy, 47, '#b6ff94', 0.55, 0.4); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
yoda('w_yoda', false); yoda('w_yoda_x', true);

// ───────── 진 그레이 · 마음의 손 / 불새의 날개 ─────────
//   보통: 커다란 분홍빛 손이 내려와 적을 움켜쥐고 들어 올렸다가 내리친다. 각성: 화면을 덮는 두 날개의 불새가 적 위에 떠서, 가운데 사람의 그림자가 두 팔을 벌린 채 날개로 위에서 아래로 감싸며 내리꽂힌다. 불이 터져 둘레로 옮겨 붙는다
var JG = { pink: '#ff7ac8', pinkL: '#ffd0ec', deep: '#a8287a', fire: '#ff6a1a', gold: '#ffc23a', yel: '#fff0a0' };
X.kind('jg_hand', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내려와 → 쥐고 → 들어 올렸다가 → 내리치는 손
  var el = f * p.dur, dn = out(u01(el / 0.25)), gr = u01((el - 0.25) / 0.15), lift = out(u01((el - 0.4) / 0.35)) * (1 - u01((el - p.tb + 0.06) / 0.06)), a = 1 - u01((el - p.tb - 0.1) / 0.25), hy = y - 50 + dn * 34 - lift * 18, i;
  frame(g, x, hy, 0, function () { g.scale(1.3, 1.3); g.lineWidth = 1.2; g.strokeStyle = JG.pinkL;
    function sh(P) { g.globalAlpha = a * 0.8; g.fillStyle = JG.pink; pg(g, P); g.fill(); g.globalAlpha = a; g.stroke(); }
    sh([[-8, -40], [8, -40], [10, -22], [-10, -22]]); sh([[-13, -24], [13, -24], [14, -4], [9, 1], [-9, 1], [-14, -4]]);
    for (i = 0; i < 4; i++) { var fx = -9 + i * 6, L = [14, 18, 17, 13][i], c = gr * (fx < 0 ? 1 : -1) * 3; sh([[fx - 2.6, -1], [fx + 2.6, -1], [fx + 2.4 + c, L * (1 - gr * 0.3)], [fx - 2.4 + c * 1.6, L * (1 - gr * 0.3)]]); }
    sh([[12, -18], [20, -8 + gr * 2], [17 - gr * 6, 4], [11, -6]]); });
  if (gr) { g.globalAlpha = a * 0.6; g.strokeStyle = JG.pink; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y - 6 - lift * 18, 10, 13, 0, 0, TAU); g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('jg_bird', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 화면을 덮는 두 날개의 불새: 위에서 날개를 들고 → 아래로 감싸며 내리꽂힌다 · 가운데에 두 팔을 벌린 사람의 그림자
  var el = f * p.dur, up = out(u01(el / 0.25)), dv = u01((el - p.tb + 0.3) / 0.3), e = dv * dv, a = 1 - u01((el - p.tb) / 0.15), sw = V.calmN ? 0 : sin(time * 24), k = 1.7 * up * (1 - e * 0.25), wr = -0.45 + e * 1.3 + (V.calmN ? 0 : sin(el * 8) * 0.06);
  frame(g, x, y - 34 + e * 26, 0, function () { g.scale(k, k); g.globalAlpha = a;
    for (var s = -1; s <= 1; s += 2) { g.save(); g.scale(s, 1); g.rotate(wr); g.fillStyle = JG.fire; pg(g, [[3, -6], [18, -24], [40, -36], [62, -34], [52, -24], [64, -16], [48, -12], [56, -2], [36, -2], [40, 8], [20, 4], [6, 6]]); g.fill();
      g.fillStyle = JG.gold; pg(g, [[5, -5], [20, -20], [40, -28], [32, -18], [44, -12], [28, -6], [14, 0]]); g.fill(); g.fillStyle = JG.yel; pg(g, [[7, -4], [20, -14], [30, -18], [22, -8]]); g.fill(); g.restore(); }
    for (var i = -1; i <= 1; i++) frame(g, i * 4, 8, PI + i * 0.3, function () { tongue(g, 30, 5, JG.fire, a, sw * 3); tongue(g, 16, 3, JG.yel, a, 0); });
    g.fillStyle = '#3a0a0a'; g.beginPath(); g.arc(0, -16, 3.6, 0, TAU); g.fill(); pg(g, [[-3, -12], [3, -12], [4, 2], [2, 10], [-2, 10], [-4, 2]]); g.fill();
    pg(g, [[-3, -11], [-16, -16 + e * 8], [-17, -14 + e * 8], [-3, -8]]); g.fill(); pg(g, [[3, -11], [16, -16 + e * 8], [17, -14 + e * 8], [3, -8]]); g.fill(); });
  g.globalAlpha = 1;
} });
function jeangrey(sid, big) {
  ult(sid, big, 'jeangrey', { col: big ? JG.fire : JG.pink, pose: 'rise', snd: big ? 'fireRoar' : 'magic',
    mark: function (c, e) { if (big) { c.fx('jg_bird', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.2 }); c.wash(JG.fire, 0.08, e.dur + 0.4); } else c.fx('jg_hand', { x: c.cx, y: c.cy, tb: e.dur, dur: e.dur + 0.4 }); },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom(big ? 'fireRoar' : 'slam').shake(big ? 0.45 : 0.32).stop(big ? 0.09 : 0.06).light(x, y, 64, big ? JG.gold : JG.pink, 0.85, 0.5);
      c.fx('shock', { x: x, y: y, r: big ? 52 : 38, c: big ? JG.fire : JG.pink, c2: big ? JG.yel : JG.pinkL, w: 3, dur: 0.5 }); c.fx('crack', { x: x, y: y + 0.3, r: 26, c: '#4a2a3a', dur: 1.2 });
      c.burst(x, y - 0.4, big ? [JG.yel, JG.gold, JG.fire] : [JG.pinkL, JG.pink, JG.deep], big ? 22 : 14, { spd: 80, up: 40, life: 0.6 }); if (big) c.flash(JG.gold, 0.1);
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: JG.fire, c2: JG.yel, dur: 0.3 }); c.burst(b[0], b[1] - 0.3, [JG.yel, JG.fire], 6, { spd: 40, up: 20, life: 0.4 }); } });
}
jeangrey('w_jeangrey', false); jeangrey('w_jeangrey_x', true);

})();
