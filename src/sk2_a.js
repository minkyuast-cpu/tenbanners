// 필살기 대개편 (sk2) 본보기 묶음. 만드는 법은 docs/sk2/BUILD.md
//   성진우: 군단 소환. 그림자가 번지고 병사가 일어난다. 그 뒤로 쓰러지는 적은 그림자 병사가 되어 일어난다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.sk2, X = DS.skfx, U = DS.ultfx; if (!K) return;

// ───────── 성진우 ─────────
K.pet('jw_spear', { name: '그림자 창병', base: 'm_pike', sprite: 'sk2_jw_spear', c: ['#8f7dff', '#15102e', '#dfe6ff'] });
K.pet('jw_bow', { name: '그림자 궁수', base: 'm_archer', sprite: 'sk2_jw_bow', hp: 0.8, c: ['#8f7dff', '#15102e', '#dfe6ff'] });
K.hero('jinwoo', { arch: 'legion',
  base: { name: '일어나라', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.55, 1.05],
    eff: [{ t: 'dmg', m: 0.8, b: 0 }, { t: 'dmg', m: 0.8, b: 1 }, { t: 'wPet', pet: 'jw_spear', n: 2, dur: 18, k: 0.7, ka: 0.72, kh: 0.9, kd: 1.1, b: 1 }, { t: 'wReap', pet: 'jw_spear', dur: 18, max: 1, r: 4, k: 0.7, ka: 0.72, kh: 0.9, kd: 1.1, b: 1 }],
    desc: '발밑에서 그림자가 번져 둘레 적을 두 번 친다. 모두 130%. 그림자 창병 둘이 일어나 18초 동안 싸운다. 그동안 4칸 안에서 처음 쓰러지는 적도 그림자 창병이 되어 일어난다.' },
  aw: { name: '임금의 땅', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.5, 0.95, 1.5],
    eff: [{ t: 'dmg', m: 0.6, b: 0 }, { t: 'dmg', m: 0.6, b: 1 }, { t: 'dmg', m: 1.0, b: 2 }, { t: 'gauge', v: -30, b: 2 },
      { t: 'wPet', pet: 'jw_spear', n: 1, dur: 22, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 }, { t: 'wPet', pet: 'jw_bow', n: 1, dur: 22, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 },
      { t: 'wReap', pet: 'jw_spear', dur: 22, max: 2, r: 5, k: 0.75, ka: 0.8, kh: 0.9, kd: 1.1, b: 2 }],
    desc: '그림자의 땅이 넓게 번져 둘레 적을 세 번 친다. 모두 170%, 게이지를 30 깎는다. 그림자 창병과 그림자 궁수가 일어나 22초 동안 싸운다. 그동안 5칸 안에서 쓰러지는 적은 그림자 창병이 되어 일어난다 (둘까지).' } });

// 그림자 병사: 검푸른 갑옷의 실루엣, 눈만 푸르게 빛난다. 발밑은 안개
if (K.art) (function () {
  var A = K.art, P = A.P, V = A.V, B = A.B, cap = A.cap, dot = A.dot, line = A.line, C = '#161b40', C2 = '#2a3272', C3 = '#3d4a9c', E = '#a8e0ff';
  function body(g, pose, step, bow) {
    var s = step === 1 ? -1.4 : step === 2 ? 1.4 : 0, atk = pose === 'atk', cast = pose === 'cast';
    P(g, B([13, 60, 19, 56.4, 32, 55.4, 45, 56.4, 51, 60, 32, 62.6]), C2, 1, 0.3, 0);      // 발밑의 안개
    P(g, cap(27.4, 43, 25.6 - s, 57.6, 3.5), C, 1.2, 0.5); P(g, cap(36.6, 43, 38.4 + s, 57.6, 3.5), C, 1.2, 0.5);
    P(g, V([27, 44, 37, 44, 39, 52, 32, 49, 25, 52]), C2, 1, 0.5);      // 허리 갑옷
    P(g, V([21.6, 27, 42.4, 27, 39.6, 45.4, 24.4, 45.4]), C, 3, 1);
    line(g, [32, 29, 32, 44], C3, 1.1);
    P(g, V([16.6, 25, 26.4, 22.4, 27.6, 30.6, 18.6, 33]), C2, 1.6, 0.9); P(g, V([37.6, 22.4, 47.4, 25, 45.4, 33, 36.4, 30.6]), C2, 1.6, 0.9);      // 어깨
    P(g, V([24.4, 23.6, 25, 12.4, 32, 8.4, 39, 12.4, 39.6, 23.6, 32, 26]), C, 2.6, 1);      // 투구
    P(g, V([30.6, 9.4, 33.4, 9.4, 37.4, 0.6, 31.4, 4]), C3, 0.8, 0.5);
    P(g, V([26, 15.4, 38, 15.4, 37.4, 19.6, 26.6, 19.6]), '#0a0c1e', 0, 0, 0); dot(g, 29, 17.5, 1.5, E); dot(g, 35.4, 17.5, 1.5, E);
    if (bow) {
      var px = atk ? 50 : 47, py = atk ? 30 : 34; P(g, cap(42, 30, px - 2, py, 2.6), C, 1, 0.4);
      A.curve(g, px, py - 15, px + 9, py, px, py + 15, C3, 2.2); line(g, [px, py - 15, atk ? px - 9 : px, py, px, py + 15], E, 0.7);
      if (atk || cast) { line(g, [px - 9, py, px + 10, py], E, 1.4); P(g, V([px + 9, py - 2.4, px + 15, py, px + 9, py + 2.4]), E, 0, 0, 0); }
      P(g, cap(22, 30, atk ? 40 : 26, atk ? 30 : 40, 2.6), C, 1, 0.4);
    } else {
      var tx = atk ? 60 : cast ? 44 : 50, ty = atk ? 34 : cast ? 4 : 9, bx = atk ? 20 : cast ? 40 : 44, by = atk ? 38 : 58;
      P(g, cap(22, 30, 24, 41, 2.6), C, 1, 0.4);
      line(g, [bx, by, tx, ty], C3, 2.2); P(g, V(atk ? [56, 30.6, 64, 33.4, 56.6, 37.6] : cast ? [41, 6, 44, -4, 47, 6] : [47, 11.6, 51.4, 1, 53.6, 11.6]), E, 0.8, 0.6);
      P(g, cap(42, 30, atk ? 44 : 45.6, atk ? 36 : 34, 2.6), C, 1, 0.4);
    }
  }
  [['sk2_jw_spear', 0], ['sk2_jw_bow', 1]].forEach(function (q) {
    A.add(q[0], { g: 'pet', rim: '#8f7dff', glow: function (g) { A.halo(g, 32, 40, 26, '#6a58e0', 0.3); }, draw: function (g, pose, step) {
      if (pose === 'die') { P(g, B([9, 60, 17, 54.6, 32, 52.6, 47, 54.6, 55, 60, 32, 63]), C, 2, 0.6); dot(g, 27.6, 57, 1.3, E); dot(g, 35, 57, 1.3, E); return; }
      A.lean(g, pose, 0.16, function () { body(g, pose, step, q[1]); });
    } });
  });
})();

if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, out = U.out, u01 = U.u01;
var JW = { k: '#07061a', d: '#2a2070', v: '#8f7dff', e: '#dfe6ff', m: '#15103c' };
// 8.9.30 다시 그렸다 (붓은 sk2_gfx.js 의 K.G): 가장자리가 풀린 그림자의 땅과 푸른 불꽃, 박자마다 퍼지는 물결, 세 겹 가시, 끝내기에 땅에서 일어서는 그림자들과 빛기둥, 한마디
function jwPool(g, x, y, R, k, t, ph) { var i, n = 30, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = R * k * (1 + 0.07 * sin(an * 5 + t * 2.2 + ph)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + sin(an) * rr * 0.46); } }
// 번지는 그림자의 땅: 발밑에서 번져 나와 일렁이고, 가장자리에 푸른 불꽃이 인다. 치는 박자(p.at)마다 물결이 퍼진다. 끝난 뒤에도 남아 천천히 잦아든다
X.kind('jw_land', { L: 0, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, wane = u01((el - p.dur + 1.3) / 1.3), a = u01(el / 0.1) * (1 - wane), R = p.r * G.out(el / 0.45) * (1 - 0.22 * wane), t = G.t(V, time), i, lite = V.lite, A, an, age, nf = lite ? 5 : 10;
  y += 4; g.save(); g.globalAlpha *= a; A = g.globalAlpha;
  G.soft(g, x, y, R * 2.2, JW.k, 0.95, 0.5);
  [[1.1, 0.35, JW.d, 1], [1, 0.95, JW.k, 2], [0.7, 0.6, JW.m, 3], [0.36, 0.5, JW.d, 4]].forEach(function (q) { g.globalAlpha = A * q[1]; g.fillStyle = q[2]; jwPool(g, x, y, R, q[0], t, q[3]); g.fill(); });
  g.save(); g.globalCompositeOperation = 'lighter'; jwPool(g, x, y, R, 1.02, t, 2); g.strokeStyle = JW.v; g.lineWidth = 1.8; g.globalAlpha = A * (0.5 + 0.2 * sin(t * 6)); g.stroke(); g.strokeStyle = JW.e; g.lineWidth = 0.6; g.globalAlpha = A * 0.6; g.stroke(); g.restore();
  g.globalAlpha = A;
  for (i = 0; i < nf; i++) { an = i / nf * PI * 2 + 0.3; G.fire(g, x + cos(an) * R * 0.97, y + sin(an) * R * 0.45, 8, 10 + 9 * hs(i, 3), t + i, i, 0.5, ['#2a2070', '#6a58e0', '#cfd6ff']); }
  G.embers(g, x, y, R * 1.7, 46, t * 1.1, 5, JW.v, lite ? 6 : 14, 0.9);
  for (i = 0; i < p.at.length; i++) { age = el - p.at[i]; if (age > 0 && age < 0.45) G.ring(g, x, y, R * (0.2 + 0.95 * G.out(age / 0.45)), i === p.at.length - 1 ? JW.e : JW.v, 1 - age / 0.45, { w: 2.2 }); }
  g.restore();
} });
// 땅에서 솟는 그림자 가시 (맞은 적의 발밑. 한 조각이 모두 그린다): 어두운 몸 · 밝은 면 · 빛나는 날, 밑동의 터짐과 튀는 조각
X.kind('jw_spike', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var k = f < 0.22 ? G.back(f / 0.22) : 1 - 0.35 * u01((f - 0.6) / 0.4), a = f < 0.6 ? 1 : (1 - f) / 0.4, H = p.h * k, i, j, lean = p.i % 2 ? 1 : -1;
  for (j = 0; j < p.pts.length; j++) {
    var px = x + p.pts[j][0] * 16, py = y + p.pts[j][1] * 16 + 6;
    G.pool(g, px, py - 4, 16, JW.v, 0.7 * a);
    g.save(); g.globalAlpha *= a;
    for (i = -1; i <= 1; i++) { var w = i ? 4 : 6.4, h = H * (i ? 0.6 + 0.12 * hs(j, i + 3) : 1), bx = px + i * 7, tx = bx + i * 3 + lean * (2 + h * 0.08), ty = py - h;
      g.fillStyle = JW.k; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx + w, py); g.fill();
      g.fillStyle = JW.d; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx - w * 0.2, py); g.fill();
      g.save(); g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.strokeStyle = JW.v; g.lineWidth = 1.4; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.lineTo(bx + w, py); g.stroke(); g.strokeStyle = JW.e; g.lineWidth = 0.5; g.beginPath(); g.moveTo(bx - w, py); g.lineTo(tx, ty); g.stroke(); g.restore();
      if (!i && f < 0.35) G.flare(g, tx, ty, 7, JW.e, 1 - f / 0.35, 0.3); }
    g.restore();
    if (f < 0.6) { G.glow(g, px, py - 6, (p.fin ? 22 : 16) * (1 - f / 0.6) + 6, JW.v, 0.8 * (1 - f / 0.6)); G.ring(g, px, py, 5 + (p.fin ? 24 : 17) * G.out(f / 0.6), JW.e, 1 - f / 0.6, { w: 1.6 }); if (!V.lite) G.sparks(g, px, py - 6, f / 0.6, j + 9, JW.e, { n: 5, r: 18, up: 0.8, len: 5 }); if (!V.lite) G.debris(g, px, py, f / 0.6, j + 4, '#3b3490', { n: 5, r: 16, h: 16, s: 2.2, dark: JW.k }); }
  }
} });
// 이름 없는 그림자 병사 하나 (발밑이 0, 0): 투구와 어깨, 세운 창, 푸른 눈
function jwShade(g, G, s) {
  g.fillStyle = JW.k; g.beginPath(); g.moveTo(-7, 0); g.lineTo(-8, -13); g.lineTo(-5, -16); g.lineTo(-4.6, -22); g.lineTo(0, -25.5); g.lineTo(4.6, -22); g.lineTo(5, -16); g.lineTo(8, -13); g.lineTo(7, 0); g.fill(); g.save(); g.globalCompositeOperation = 'lighter'; g.strokeStyle = JW.v; g.lineWidth = 1.1; g.lineJoin = 'round'; g.stroke(); g.restore();
  g.fillStyle = JW.d; g.beginPath(); g.moveTo(-8, -13); g.lineTo(-5, -16); g.lineTo(-2, -13); g.lineTo(-4, -4); g.fill(); g.fillRect(-0.6, -29, 1.2, 5);
  g.fillStyle = '#4a40b0'; g.fillRect(s * 9, -31, 1.4, 31); g.fillStyle = JW.v; g.beginPath(); g.moveTo(s * 9 - 1.4, -30); g.lineTo(s * 9 + 0.7, -37); g.lineTo(s * 9 + 2.8, -30); g.fill();
  G.glow(g, -2, -19.5, 2.6, '#a8e0ff', 1); G.glow(g, 2, -19.5, 2.6, '#a8e0ff', 1);
}
// 끝내기: 그림자의 땅 둘레에서 병사들의 그림자가 일어섰다가 안개로 흩어지고, 가운데에 화면 위 끝을 넘는 보랏빛 기둥이 선다
X.kind('jw_rise', { L: 1, ink: true, draw: function (g, p, f, time, V, x, y) {
  var G = K.G; if (!G) return;
  var el = f * p.dur, n = p.big ? 8 : 5, i, t = G.t(V, time), fade = 1 - u01((el - 0.25) / (p.dur - 0.25)), top = V.cam.y - 12;
  y += 6;
  G.pillar(g, x, y, (p.big ? 44 : 30) * (0.5 + 0.5 * G.out(el * 5)) * (0.5 + 0.5 * fade), y - top, JW.d, fade); G.pillar(g, x, y, (p.big ? 22 : 15) * (0.5 + 0.5 * fade), y - top, JW.v, fade * (0.85 + 0.15 * sin(t * 26)));
  G.embers(g, x, y, 50, y - top, t * 2.2, 7, JW.e, V.lite ? 6 : 14, fade);
  for (i = 0; i < n; i++) {
    var an = i / n * PI * 2 + 0.4, d = el - 0.06 * i, k = G.back(d / 0.3), go = u01((d - 0.75) / 0.5), px = x + cos(an) * p.r * 0.78, py = y + sin(an) * p.r * 0.36; if (d <= 0 || go >= 1) continue;
    G.pool(g, px, py - 4, 15, JW.v, 0.8 * (1 - go));
    g.save(); g.beginPath(); g.rect(px - 16, py - 44, 32, 45); g.clip(); g.globalAlpha *= 1 - go; g.translate(px, py + 30 * (1 - k) - 6 * go); jwShade(g, G, cos(an) > 0 ? 1 : -1); g.restore();
    if (d < 0.35) G.ring(g, px, py, 4 + 14 * G.out(d / 0.35), JW.v, 1 - d / 0.35, { w: 1.4 });
    if (go > 0) G.puff(g, px, py - 12, go, i + 3, '#2c2668', 0.7, { n: 4, r: 9, s: 6, rise: 14 });
  }
} });
// 머리 위의 한마디
X.kind('jw_say', { L: 1, ink: true, draw: function (g, p, f, time, V) {
  var G = K.G, w0 = V.vu && V.vu[p.tid], T = '일어나라.', w; if (!G) return; if (w0) { p.lx = w0.x; p.ly = w0.y; }
  var el = f * p.dur, a = u01(el / 0.06) * u01((p.dur - el) / 0.25), k = V.calmN ? 1 : G.back(el / 0.18);
  g.save(); g.globalAlpha *= a; g.translate(p.lx * 16 + 8, p.ly * 16 - 28); g.scale(k, k);
  G.glow(g, 0, 0, 30, JW.v, 0.5, 0.5);
  g.font = '700 9px "TB Body B", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; w = g.measureText(T).width + 12;
  g.fillStyle = JW.v; g.beginPath(); g.moveTo(-w / 2 - 1.2, -9.2); g.lineTo(w / 2 + 1.2, -9.2); g.lineTo(w / 2 + 1.2, 7.2); g.lineTo(4, 7.2); g.lineTo(0, 13.4); g.lineTo(-4, 7.2); g.lineTo(-w / 2 - 1.2, 7.2); g.closePath(); g.fill();
  g.fillStyle = JW.k; g.beginPath(); g.moveTo(-w / 2, -8); g.lineTo(w / 2, -8); g.lineTo(w / 2, 6); g.lineTo(2.8, 6); g.lineTo(0, 11); g.lineTo(-2.8, 6); g.lineTo(-w / 2, 6); g.closePath(); g.fill();
  g.fillStyle = JW.e; g.fillText(T, 0, -0.6);
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('jinwoo', big)], B = S.beats, Z = B[B.length - 1], R = big ? 62 : 46;
  K.reg('jinwoo', big, { motion: big ? '그림자의 땅을 넓히고 군대를 일으키기' : '그림자를 번지게 하고 병사를 일으키기',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.dim(Z + 1.4).castPose(JW.v).sfx('dark').light(c.ux, c.uy, 40, JW.v, 0.5, 0.5);
      c.jw = c.fx('jw_land', { x: c.ux, y: c.uy, r: R, at: B, dur: Z + 2.6 });
      if (!c.calm) c.pose('back', B[0] - 0.06, 2);
      K.G.buzz(c, [20, 40, 20]);
    },
    cancel: function (c) { c.jwCut = true; if (c.jw) c.jw.t = c.jw.dur; },
    beat: function (c, i, L) {
      var pts = [], G = K.G;
      if (L) { c.fx('jw_rise', { x: c.ux, y: c.uy, r: R, big: big, dur: 1.5 }); }
      c.hits(function (tx, ty) { pts.push([tx - c.ux, ty - c.uy]); c.burst(tx, ty - 0.3, [JW.v, JW.d, JW.e], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.4 }); }, 10);
      if (pts.length) c.fx('jw_spike', { x: c.ux, y: c.uy, pts: pts, i: i, fin: L, h: L ? (big ? 56 : 46) : 30 + 4 * i, dur: L ? 0.8 : 0.55 });
      if (L) c.fx('jw_say', { x: c.ux, y: c.uy, tid: c.u.id, lx: c.ux, ly: c.uy, dur: 1.4 });      // 가시 위에 보이게 뒤에 만든다
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.38 : 0.28) : 0.15).stop(L ? 0.07 : 0.03).light(c.ux, c.uy, R, JW.v, L ? 0.7 : 0.45, L ? 0.5 : 0.25);
      if (!L) { G.buzz(c, 24); if (i === B.length - 2) c.at(0.1, function (c2) { if (!c.jwCut) { c2.sfx('charge'); G.buzz(c2, [12, 70, 12, 70, 12]); } }); return; }
      c.boom('quakeHit').flash(JW.e, 0.08).wash(JW.d, 0.1, 0.9); G.buzz(c, [80, 40, 150]);
      [0.2, 0.45, 0.75].forEach(function (t, j) { c.at(t, function (c2) { if (!c.jwCut) c2.shake(0.22 - 0.05 * j); }); });
    } });
});
})();
