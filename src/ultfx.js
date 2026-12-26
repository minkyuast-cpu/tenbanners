// 7.4.0 명품 필살기: 한 사람의 필살기를 처음부터 끝까지 따로 짠다 (주인의 말: 「길게 다단히트로 투다다닥 밀고 나가며 베는 멋진 효과로. 이런 식으로 기술들을 고품질로」)
//   한 기술 = 엔진의 박자(beats · eff[].b, 숫자와 밀림이 박자마다 실제로 들어간다) + 여기의 그림. 그림은 박자에 맞춰 부른다. 시계는 c.at 과 조각의 f 뿐이다.
//   own: 1 인 연출에는 공용 각성 마무리(awaken.js · cadence.js)를 얹지 않는다. 예산(X.BUDGET), 움직임 줄이기, 가볍게는 다른 기술과 같다.
//   아래 「붓」은 다른 기술도 함께 쓴다: 초승달(moon) · 갈라 베기(slit) · 긴 붓줄기(sweep) · 땅의 칼자국(scar)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X || !X.reg) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff';
function u01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function out(v) { v = 1 - u01(v); return 1 - v * v * v; }
var U = DS.ultfx = { own: {} };
['awakeStart', 'awakeEnd'].forEach(function (k) { var f = X[k]; if (f) X[k] = function (c) { var F = c && DS.SKFX[c.id]; if (F && F.own) return; return f.apply(this, arguments); }; });

// 위인 필살기의 설명을 새로 써도 약점 문장은 잃지 않는다
var def0 = X.def;
X.def = function (id, patch) {
  var S = DS.SKILLS[id], w = S && S.wi && S.desc && /약점: .*$/.exec(S.desc);
  if (w && patch && patch.desc && patch.desc.indexOf('약점: ') < 0) { var c = {}, k; for (k in patch) c[k] = patch[k]; c.desc = patch.desc.replace(/\s+$/, '') + ' ' + w[0]; patch = c; }
  return def0.call(this, id, patch);
};

// ── 붓 (모두 제자리 좌표: 앞이 +x 인 돌린 틀 안에서 그린다) ──
function lens(g, x0, x1, w, bend) {      // 양끝이 뾰족한 칼자국
  var m = (x0 + x1) / 2; g.beginPath(); g.moveTo(x0, 0); g.quadraticCurveTo(m, (bend || 0) - w, x1, 0); g.quadraticCurveTo(m, (bend || 0) + w, x0, 0); g.closePath();
}
U.slit = function (g, len, w, core, rim, glow, a) {
  g.globalAlpha = a * 0.35; g.fillStyle = glow; lens(g, -len * 0.56, len * 0.56, w * 2.6); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; lens(g, -len / 2, len / 2, w * 1.35); g.fill();
  g.fillStyle = core; lens(g, -len * 0.44, len * 0.44, w * 0.8); g.fill();
};
U.moon = function (g, r, th, core, rim, glow, a) {      // 앞으로 볼록한 초승달
  function arc(k, t) { g.beginPath(); g.moveTo(-r * 0.35 * k, -r * k); g.quadraticCurveTo(r * 1.15 * k, 0, -r * 0.35 * k, r * k); g.quadraticCurveTo((r * 1.15 - t * 2) * k, 0, -r * 0.35 * k, -r * k); g.closePath(); }
  g.globalAlpha = a * 0.3; g.fillStyle = glow; arc(1.12, th * 1.7); g.fill();
  g.globalAlpha = a; g.fillStyle = rim; arc(1, th); g.fill();
  g.save(); g.translate(-1.6, 0); g.fillStyle = core; arc(0.95, th * 0.86); g.fill(); g.restore();
};
U.sweep = function (g, x0, x1, w0, w1, core, rim, a, k, sd) {      // 뒤에서 앞으로 굵어지는 붓줄기. k = 떨림의 박자
  var n = 7, i, x, w, j, P = [], Q = [];
  for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; w = w0 + (w1 - w0) * i / n; j = (hs(i + k * 11, sd) - 0.5) * w * 0.9; P.push([x, -w + j]); Q.push([x, w * 0.8 + j * 0.6]); }
  function path(m) { g.beginPath(); g.moveTo(P[0][0], P[0][1] * m); for (i = 1; i <= n; i++) g.lineTo(P[i][0], P[i][1] * m); for (i = n; i >= 0; i--) g.lineTo(Q[i][0], Q[i][1] * m); g.closePath(); }
  g.globalAlpha = a * 0.75; g.fillStyle = rim; path(1.3); g.fill(); g.globalAlpha = a; g.fillStyle = core; path(1); g.fill();
};
function frame(g, x, y, a, fn) { g.save(); g.translate(x, y); g.rotate(a); try { fn(); } finally { g.restore(); } }
U.frame = frame; U.lens = lens;
// 맞은 이의 지금 화면 자리 (밀려나는 동안 따라간다). 사라졌으면 마지막 자리
function follow(V, p) { var w = p.tid != null && V.vu ? V.vu[p.tid] : null; if (w) { p.lx = w.x; p.ly = w.y; } return [p.lx * 16 + 8, p.ly * 16 + 4]; }

U.follow = follow; U.u01 = u01; U.out = out;
// 한 방짜리 필살기를 여러 박자로: o = { beats: [초…], w: [박자마다의 몫(합은 저절로 1로)], k: 방어에 깎이는 만큼 더할 배수(skdmg 로 잰다), push: [한 칸씩 밀 박자], row: 1 줄줄이, desc }
//   피해 말고의 효과(약화 · 상태 · 게이지 …)는 마지막 박자에. 피해가 둘 이상이거나 이미 박자가 있는 기술은 손으로 X.def 한다 (false 를 돌려준다)
U.combo = function (sid, o) {
  var S = DS.SKILLS[sid], d, rest, n, sum = 0; if (!S || S.beats || S.fall) return false;
  d = S.eff.filter(function (e) { return e.t === 'dmg'; }); if (d.length !== 1) return false;
  n = o.beats.length; rest = S.eff.filter(function (e) { return e !== d[0] && !(o.push && e.t === 'knock'); }).map(function (e) { var c = JSON.parse(JSON.stringify(e)); c.b = n - 1; return c; });
  o.w.forEach(function (v) { sum += v; });
  X.def(sid, { beats: o.beats, desc: o.desc || S.desc, eff: o.w.map(function (v, b) { var c = JSON.parse(JSON.stringify(d[0])); c.m = Math.round(d[0].m * v / sum * (o.k || 1) * 1000) / 1000; c.b = b; return c; })
    .concat((o.push || []).map(function (b) { var c = { t: 'knock', n: 1, b: b }; if (o.row) c.row = 1; return c; }), rest) });
  return true;
};

// 땅에 남는 긴 칼자국: 검게 패인 금과, 식어 가는 빛
X.kind('uf_scar', { L: 0, draw: function (g, p, f, time, V, x, y) {
  var n = 14, L = p.len * out(f * p.dur / p.grow), a = X.env(f, 0.01, 0.3), i, seg = [], q;
  for (i = 0; i <= n; i++) seg.push([L * i / n, (hs(i, p.sd) - 0.5) * (i && i < n ? 4.2 : 0), (0.7 + hs(i + 40, p.sd)) * p.w * sin(PI * (0.08 + 0.88 * i / n))]);
  frame(g, x, y, p.a, function () {
    function shape(m) { g.beginPath(); g.moveTo(seg[0][0], seg[0][1]); for (i = 1; i <= n; i++) g.lineTo(seg[i][0], seg[i][1] - seg[i][2] * m); for (i = n; i >= 0; i--) g.lineTo(seg[i][0], seg[i][1] + seg[i][2] * m); g.closePath(); g.fill(); }
    q = u01(1 - f * 1.8); if (q > 0) { g.globalAlpha = a * q * 0.55; g.fillStyle = p.c; shape(2.1); }
    g.globalAlpha = a * 0.85; g.fillStyle = '#0c0a12'; shape(1);
    if (q > 0) { g.globalAlpha = a * q; g.fillStyle = p.c2 || W; shape(0.28); }
  });
  g.globalAlpha = 1;
} });
// 가르는 한 줄: 맞은 이를 따라가며 비스듬히 번쩍
X.kind('uf_slit', { L: 1, draw: function (g, p, f, time, V) {
  var t = follow(V, p), k = out(f * 2.6), w = p.w * (f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7);
  frame(g, t[0] + p.jx, t[1] + p.jy, p.a, function () { U.slit(g, p.len * (0.35 + 0.65 * k), max(0.4, w), p.core, f < 0.18 ? W : p.c, p.c, 1); }); g.globalAlpha = 1;
} });

// ───────── 미호크 · 흑도 요루 ─────────
var YO = { core: '#07060b', rim: '#7dffa8', pale: '#eafff0', deep: '#1c5a38', steel: '#c9d2e4', gold: '#ffd24a' };
// 세워 든 흑도: 칼이 솟고, 기운이 칼로 빨려 든다
X.kind('yoru_raise', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var up = out(f * 2.4), a = X.env(f, 0.06, 0.12), h = (p.big ? 46 : 34) * up, sw = f > 0.86 ? (f - 0.86) / 0.14 : 0, i, q, r, an;
  if (!V.calmN) for (i = 0; i < 9; i++) { q = (f * 2.2 + i / 9) % 1; an = hs(i, p.sd) * PI * 2; r = (1 - q) * 34; g.globalAlpha = a * q * 0.9; g.fillStyle = i % 3 ? YO.rim : YO.pale; g.fillRect(x + cos(an) * r - 0.7, y - 20 + sin(an) * r * 0.8, 1.6, 1.6 + q * 3); }
  frame(g, x - p.s * 3, y - 6, p.s * sw * 1.5, function () {
    g.globalAlpha = a * 0.28; g.fillStyle = YO.rim; g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(-7, -h * 0.6, 3, -h - 8); g.quadraticCurveTo(9, -h * 0.5, 6, 0); g.fill();
    g.globalAlpha = a; g.fillStyle = YO.rim; g.beginPath(); g.moveTo(-3.1, 0); g.quadraticCurveTo(-4.3, -h * 0.6, 1.6, -h - 3); g.quadraticCurveTo(4.9, -h * 0.5, 3.1, 0); g.fill();
    g.fillStyle = YO.core; g.beginPath(); g.moveTo(-2.3, 0); g.quadraticCurveTo(-3.3, -h * 0.6, 1.4, -h - 0.5); g.quadraticCurveTo(3.8, -h * 0.5, 2.3, 0); g.fill();
    g.fillStyle = YO.gold; g.fillRect(-7, -1, 14, 2.4); g.fillStyle = '#8a6420'; g.fillRect(-7, 0.6, 14, 0.8); g.fillStyle = YO.core; g.fillRect(-1.3, 1.4, 2.6, 7); g.fillStyle = YO.gold; g.fillRect(-1.6, 8, 3.2, 1.6);
    q = u01((f - 0.45) / 0.35); if (q > 0 && q < 1) { g.globalAlpha = a * sin(PI * q); g.fillStyle = W; g.fillRect(-0.9, -h * q - 2, 1.8, 7); }
  });
  // 매의 눈
  q = u01((f - 0.6) / 0.25); if (q > 0 && q < 1) { g.globalAlpha = sin(PI * q); g.fillStyle = YO.gold; r = 9 * sin(PI * q); g.fillRect(x + p.s * 2 - r, y - 9.5, r * 2, 1); g.fillRect(x + p.s * 2 - 0.5, y - 9 - r * 0.5, 1, r); }
  g.globalAlpha = 1;
} });
// 밀고 나가는 검기: 쓴 이의 자리에서 맞은 이까지 검은 붓줄기, 그 앞머리에 겹겹의 초승달
X.kind('yoru_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), el = f * p.dur, dx = t[0] - x, dy = t[1] - y, D = max(8, dx * cos(p.a) + dy * sin(p.a)), sd = -dx * sin(p.a) + dy * cos(p.a);
  var go = out(el / 0.12), L = D * go, a = f > 0.86 ? (1 - f) / 0.14 : 1, k = V.calmN ? 0 : Math.floor(el * 24), r = p.r, i, q, z;
  frame(g, x, y, p.a, function () {
    g.translate(0, sd * go);
    U.sweep(g, 6, L, 1.6, p.big ? 10 : 6.4, YO.core, YO.rim, a, k, p.sd);
    for (i = 0; i < (p.lean ? 3 : 6); i++) {      // 길게 끌리는 가는 칼바람
      z = (hs(i + k * 3, p.sd + 5) - 0.5) * r * 1.7; q = hs(i + k * 7, p.sd + 9); g.globalAlpha = a * (0.35 + q * 0.5); g.fillStyle = i % 3 === 0 ? YO.pale : i % 3 === 1 ? YO.rim : YO.core;
      g.fillRect(L * (0.1 + q * 0.5), z, L * (0.25 + hs(i + k, p.sd) * 0.35), i % 3 === 2 ? 1.8 : 0.8);
    }
    for (i = p.lean ? 1 : 3; i >= 0; i--) {      // 뒤따르는 초승달 (멀수록 흐리다)
      z = L - i * 8 + (V.calmN ? 0 : sin(el * 60 + i * 2) * 1.2) + 5; if (z < 6) continue;
      g.save(); g.translate(z, 0); g.scale(1, 1 - i * 0.07); U.moon(g, r * (1 - i * 0.08), p.big ? 8 : 6, YO.core, i ? YO.deep : YO.rim, i ? YO.core : YO.rim, a * (1 - i * 0.13)); g.restore();
    }
    g.globalAlpha = a * 0.9; g.fillStyle = W; for (i = -2; i <= 2; i++) g.fillRect(L + r * (0.36 - i * i * 0.09) + 3, i * r * 0.32 - 0.6, 2.4, 1.2);
  });
  g.globalAlpha = 1;
} });
// 마지막 한 칼: 흰 실금 → 검은 틈이 벌어진다 → 둘로 어긋나며 사라진다
X.kind('yoru_final', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, q;
  frame(g, x, y - 2, p.a, function () {
    if (f < 0.16) { g.globalAlpha = 1; g.fillStyle = W; lens(g, -L * 0.2, L * (0.15 + 0.85 * f / 0.16), 1.6); g.fill(); return; }
    q = u01((f - 0.16) / 0.2); var w = p.w * out(q) * (f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45), off = f < 0.5 ? 0 : (f - 0.5) * 9, a = f < 0.7 ? 1 : (1 - f) / 0.3;
    g.globalAlpha = a * 0.22; g.fillStyle = YO.rim; lens(g, -L * 0.24, L * 1.05, w * 4.2); g.fill();
    [-1, 1].forEach(function (s) {
      g.save(); g.beginPath(); g.rect(-L, s < 0 ? -80 : 0, L * 3, 80); g.clip(); g.translate(s * off, s * off * 0.5);
      g.globalAlpha = a; g.fillStyle = f < 0.26 ? W : YO.rim; lens(g, -L * 0.2, L, w * 1.5); g.fill(); g.fillStyle = YO.core; lens(g, -L * 0.17, L * 0.97, w); g.fill(); g.restore();
    });
    if (f < 0.5) { g.globalAlpha = 1 - f * 2; g.fillStyle = W; lens(g, -L * 0.1, L * 0.9, w * 0.16); g.fill(); }
  });
  g.globalAlpha = 1;
} });
X.sound && X.sound('yoruTick', function (tone, noise) { noise(0.07, 0.2, 2600, 0.9, 0, 'bandpass'); tone(520, 170, 0.06, 'sawtooth', 0.05); }, 1.4);
X.sound && X.sound('yoruCut', function (tone, noise) { noise(0.05, 0.26, 5200, 0.8, 0, 'highpass'); noise(0.42, 0.24, 420, 0.7, 0.03, 'lowpass'); tone(150, 42, 0.42, 'sawtooth', 0.12, 0.03); }, 1.6);
function yoru(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) X.def(sid, { beats: [0.5, 0.59, 0.68, 0.77, 0.86, 0.95, 1.04, 1.13, 1.6], eff: [0, 1, 2, 3, 4, 5, 6, 7].map(function (b) { return { t: 'dmg', m: U.m.xs, b: b }; }).concat([1, 3, 5, 7].map(function (b) { return { t: 'knock', n: 1, row: 1, b: b }; }), [{ t: 'dmg', m: U.m.xl, b: 8 }, { t: 'knock', n: 1, row: 1, b: 8 }, { t: 'buff', s: 'def', p: -30, dur: 10, b: 8 }, { t: 'gauge', v: -30, b: 8 }]),
    desc: '2칸 안의 적 하나를 검은 검기로 여덟 번 베며 밀고 나가고, 마지막 한 칼로 가른다. 모두 더해 430%. 뒤에 선 적까지 줄줄이 다섯 칸을 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 뒤의 빙산도 같이 갈라진다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  else X.def(sid, { beats: [0.32, 0.42, 0.52, 0.62, 0.9], eff: [0, 1, 2, 3].map(function (b) { return { t: 'dmg', m: U.m.s, b: b }; }).concat([{ t: 'knock', n: 1, row: 1, b: 1 }, { t: 'knock', n: 1, row: 1, b: 3 }, { t: 'dmg', m: U.m.l, b: 4 }, { t: 'buff', s: 'def', p: -25, dur: 8, b: 4 }]),
    desc: '2칸 안의 적 하나를 검은 검기로 네 번 베며 밀고 나가고, 큰 칼로 한 번 더 벤다. 모두 더해 340%. 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  var B = S.beats, last0 = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mihawk', own: 1,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      var s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang; c.o = [c.ux, c.uy]; c.t = null;
      c.dim(B[last0] + 0.5).castPose(YO.rim).pose('back', B[0] + 0.06, big ? 6 : 4).sfx('swoosh');
      c.fx('yoru_raise', { x: c.ux, y: c.uy, s: s, big: big, dur: B[0] + 0.04 });
      c.light(c.ux, c.uy - 1, 30, YO.rim, 0.5, B[0]);
      if (big) c.ring(c.ux, c.uy, 22, YO.rim, { inv: 1, dur: B[0] });
      if (big) c.at(B[7] + 0.13, function () { c.pose('back', B[8] - B[7] - 0.1, 7).sfx('swoosh').fx('yoru_raise', { x: c.v ? c.v.x : c.ux, y: c.v ? c.v.y : c.uy, s: s, big: 1, dur: B[8] - B[7] - 0.12 }); });      // 숨을 고르고 한 번 더 치켜든다
    },
    beat: function (c, i, last) {
      var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null, x = p ? p[0] : c.cx, y = p ? p[1] : c.cy, a = c.a0, f = i % 2 ? 1 : -1;
      if (i === 0) {
        if (!c.calm) c.lunge(cos(a), sin(a)).ghost(-cos(a) * 0.4, -sin(a) * 0.4, YO.rim, 0.35, 0.5);
        c.sfx('slash').shake(big ? 0.2 : 0.1).stop(0.03);
        c.fx('yoru_wave', { x: c.o[0], y: c.o[1], ox: 0, a: a, tid: id, lx: x, ly: y, r: big ? 24 : 17, big: big, lean: c.lite, dur: B[last0 - 1] - B[0] + 0.3 });
        c.fx('uf_scar', { x: c.o[0] + cos(a) * 0.6, y: c.o[1] + 0.3 + sin(a) * 0.6, a: a, len: (big ? 8 : 5) * 16, w: big ? 2.6 : 1.8, c: YO.rim, c2: YO.pale, grow: B[last0] - B[0], dur: big ? 3.2 : 2.2 });
        if (big) c.streak(10, a, YO.rim, B[last0 - 1] - B[0] + 0.2, 0.24);
      }
      if (!last) {      // 투다다다닥
        c.sfx('yoruTick').light(x, y, 24, YO.rim, 0.5, 0.12); if (big && i) c.shake(0.12);
        c.fx('uf_slit', { x: x, y: y, tid: id, lx: x, ly: y, jx: c.rnd(3), jy: c.rnd(4) - 3, a: a + f * (0.75 + hs(i, 3) * 0.55), len: big ? 44 : 32, w: big ? 2.6 : 2, core: YO.core, c: YO.rim, dur: 0.2 });
        c.spray(x, y - 0.2, [YO.core, YO.rim, YO.pale, YO.deep], big ? 7 : 5, a, 0.7, { spd: 95, up: 14, life: 0.32, size: 2 });
        return;
      }
      if (!c.calm) c.pose('back', 0.2, 5).lunge(cos(a), sin(a));
      c.fx('yoru_final', { x: c.o[0], y: c.o[1], a: a, len: big ? 200 : 110, w: big ? 7.5 : 5, dur: big ? 0.75 : 0.5 });
      if (big) c.fx('uf_slit', { x: x, y: y, tid: id, lx: x, ly: y, jx: 0, jy: -3, a: a + PI / 2, len: 58, w: 3.2, core: YO.core, c: YO.rim, dur: 0.3 });
      c.boom('yoruCut').shake(big ? 0.45 : 0.24).stop(big ? 0.09 : 0.05).light(x, y, 44, YO.pale, 0.8, 0.35);
      if (big) c.flash(YO.pale, 0.1).wash(YO.deep, 0.1, 0.9);
      c.fx('crack', { x: x, y: y + 0.3, r: big ? 26 : 16, n: 6, c: YO.rim, dur: 2 });
      c.spray(x, y - 0.2, [YO.core, YO.rim, YO.pale], big ? 16 : 8, a, 0.45, { spd: 150, up: 22, life: 0.5, size: 2 });
      if (big) [1.6, 3.2, 4.8, 6.4].forEach(function (d, k) { c.at(0.14 + k * 0.05, function () {      // 한 박자 늦게, 칼자국을 따라 땅이 솟는다
        var X1 = c.o[0] + cos(a) * d, Y1 = c.o[1] + sin(a) * d; c.burst(X1, Y1 + 0.2, ['#3b3448', '#6a6178', YO.rim], 5, { spd: 34, up: 62, life: 0.6, grav: 150, size: 2 }); if (k === 0) c.sfx('quakeHit').shake(0.2); }); });
    } });
}
U.m = { s: 0.66, l: 1.42, xs: 0.415, xl: 2.35 };      // 나눠 때리면 방어에 여러 번 깎인다: 한 번에 때리던 값과 같게 잰 몫 (tools/skdmg.js)
yoru('w_mihawk', false); yoru('w_mihawk_x', true);
// 보류 명단: 아직 다듬는 사람은 ultfx_*.js 에 그림이 있어도 옛 필살기를 그대로 쓴다. 통과하면 여기서 이름을 뺀다 (ultfx_end.js 가 거르개를 거둔다)
U.HOLD = 'zhaoyun zhangfei blackbeard napoleon ondal leejema hermione leonidas xiangyu achilles wanggeon gwonyul yangmanchun nightking saturn zatanna bellatrix dracula tanjiru huatuo douma kisame tsunade chrollo josuke polnareff rokki dpool joker flash mando boba puss tanosu gambit carol beast colossus'.split(' ');
if (DS.ULT_ALL) U.HOLD = [];      // 영상 찍기 (tools/ultfilm.js): 보류한 것도 본다
var held = function (sid) { var m = /^w_(.+?)(_x)?$/.exec(String(sid)); return !!m && U.HOLD.indexOf(m[1]) >= 0; }, reg1 = X.reg, def1 = X.def;
X.reg = function (sid) { return held(sid) ? undefined : reg1.apply(this, arguments); };
X.def = function (sid) { return held(sid) ? undefined : def1.apply(this, arguments); };
U.unhold = function () { X.reg = reg1; X.def = def1; delete U.unhold; };
})();
