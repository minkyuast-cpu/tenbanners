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
    eff: [{ t: 'dmg', m: 1.05, b: 0 }, { t: 'dmg', m: 1.06, b: 1 }, { t: 'wPet', pet: 'jw_spear', n: 2, dur: 18, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1, b: 1 }, { t: 'wReap', pet: 'jw_spear', dur: 18, max: 1, r: 4, k: 0.7, ka: 1.1, kh: 0.9, kd: 1.1, b: 1 }],
    desc: '발밑에서 그림자가 번져 둘레 적을 두 번 친다. 모두 190%. 그림자 창병 둘이 일어나 18초 동안 싸운다. 그동안 4칸 안에서 처음 쓰러지는 적도 그림자 창병이 되어 일어난다.' },
  aw: { name: '임금의 땅', tg: 'self', area: 'adj', side: 'enemy', fx: 'dark', ic: 'mark', beats: [0.5, 0.95, 1.5],
    eff: [{ t: 'dmg', m: 0.78, b: 0 }, { t: 'dmg', m: 0.78, b: 1 }, { t: 'dmg', m: 1.34, b: 2 }, { t: 'gauge', v: -30, b: 2 },
      { t: 'wPet', pet: 'jw_spear', n: 1, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1, b: 2 }, { t: 'wPet', pet: 'jw_bow', n: 1, dur: 22, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1, b: 2 },
      { t: 'wReap', pet: 'jw_spear', dur: 22, max: 2, r: 5, k: 0.75, ka: 1.2, kh: 0.9, kd: 1.1, b: 2 }],
    desc: '그림자의 땅이 넓게 번져 둘레 적을 세 번 친다. 모두 290%, 게이지를 30 깎는다. 그림자 창병과 그림자 궁수가 일어나 22초 동안 싸운다. 그동안 5칸 안에서 쓰러지는 적은 그림자 창병이 되어 일어난다 (둘까지).' } });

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
var JW = { k: '#0c0a1c', d: '#2a2070', v: '#8f7dff', e: '#dfe6ff' };
// 번지는 그림자의 땅: 가장자리가 일렁이는 검은 웅덩이. 치는 박자(p.hit)마다 가시가 솟는다
X.kind('jw_land', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var grow = out(u01(f / 0.22)), a = f < 0.8 ? 1 : (1 - f) / 0.2, R = p.r * grow, t = V.calmN ? 0 : time, i, n = 26;
  g.save();
  [[1.08, 0.3, JW.v], [1, 0.9, JW.k], [0.72, 0.5, JW.d]].forEach(function (q) {
    g.globalAlpha = a * q[1]; g.fillStyle = q[2]; g.beginPath();
    for (i = 0; i <= n; i++) { var an = i / n * PI * 2, rr = R * q[0] * (1 + 0.07 * sin(an * 5 + t * 2.2 + q[0] * 9)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * rr, y + 4 + sin(an) * rr * 0.46); }
    g.fill();
  });
  g.globalAlpha = a * 0.8; g.fillStyle = JW.e; for (i = 0; i < (p.lean ? 5 : 11); i++) { var q2 = (f * 2 + i / 11) % 1, an2 = hs(i, 5) * PI * 2, r2 = R * (0.2 + 0.7 * hs(i, 9)); g.globalAlpha = a * (1 - q2) * 0.7; g.fillRect(x + cos(an2) * r2, y + 4 + sin(an2) * r2 * 0.46 - q2 * 26, 1.6, 3 + 4 * (1 - q2)); }
  g.restore();
} });
// 땅에서 솟는 그림자 가시 (맞은 적의 발밑)
X.kind('jw_spike', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var k = f < 0.25 ? out(f / 0.25) : 1, a = f < 0.5 ? 1 : (1 - f) / 0.5, H = p.h * k, i;
  g.save(); g.globalAlpha = a;
  for (i = -1; i <= 1; i++) { var w = i ? 4 : 6.4, h = H * (i ? 0.62 : 1), bx = x + i * 7;
    g.fillStyle = JW.v; g.beginPath(); g.moveTo(bx - w - 1, y + 6); g.lineTo(bx + i * 3, y + 6 - h - 3); g.lineTo(bx + w + 1, y + 6); g.fill();
    g.fillStyle = JW.k; g.beginPath(); g.moveTo(bx - w, y + 6); g.lineTo(bx + i * 3, y + 6 - h); g.lineTo(bx + w, y + 6); g.fill(); }
  g.restore();
} });
[false, true].forEach(function (big) {
  var S = DS.SKILLS[DS.wiUlt('jinwoo', big)], B = S.beats, R = big ? 62 : 46;
  K.reg('jinwoo', big, { motion: big ? '그림자의 땅을 넓히고 군대를 일으키기' : '그림자를 번지게 하고 병사를 일으키기',
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.dim(B[B.length - 1] + 1.1).castPose(JW.v).sfx('dark');
      c.fx('jw_land', { x: c.ux, y: c.uy, r: R, lean: c.lite, dur: B[B.length - 1] + 1.3 });
      if (!c.calm) c.pose('back', B[0] - 0.06, 2);
    },
    beat: function (c, i, L) {
      var n = 0;
      c.hits(function (tx, ty) { n++; c.fx('jw_spike', { x: tx, y: ty, h: L ? (big ? 54 : 44) : 30, dur: 0.5 }); c.burst(tx, ty - 0.3, [JW.v, JW.d, JW.e], c.lite ? 3 : 6, { spd: 60, up: 40, life: 0.4 }); }, 10);
      c.sfx(L ? 'slam' : 'slash').shake(L ? (big ? 0.34 : 0.24) : 0.12);
      if (L) { c.stop(0.05).light(c.ux, c.uy, R, JW.v, 0.6, 0.5); if (big) c.wash(JW.d, 0.1, 0.7); }
    } });
});
})();
