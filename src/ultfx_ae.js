// 명품 필살기 (ae): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 열 명: 앤트맨 · 아쿠아맨 · 버키 · 샘 윌슨 · 네이머 · 슈리 · 나이트크롤러 · 수 스톰 · 리드 리처즈 · 고스트.
//   얼굴을 크게 그리지 않고 물건 · 그림자 · 동작으로: 개미 떼와 큰 장화, 삼지창과 물고기 떼, 쇠팔, 날개, 물기둥, 보랏빛 대포, 연기 구름, 힘의 방울, 늘어나는 팔, 흔들리는 잔상. 문양과 로고는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }
// 세 겹 (옅은 번짐 → 밝은 테 → 심지): path(m) 은 m 배 크기의 길을 만든다
function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
function band(g, P, w) { var n = P.length - 1, L = [], R = [], i, a, b, d, q; for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); } pl(g, L.concat(R)); }
function blob(g, r, sd, k) { var i, n = 9, an, rr; g.beginPath(); for (i = 0; i <= n; i++) { an = i / n * PI * 2; rr = r * (0.8 + 0.32 * hs(i % n + k, sd)); g[i ? 'lineTo' : 'moveTo'](cos(an) * rr, sin(an) * rr); } g.closePath(); }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }
// 맞은 적들의 가운데 (없으면 기술의 가운데)
function mid(c) { var q = [0, 0, 0]; c.hits(function (x, y) { q[0] += x; q[1] += y; q[2]++; }, 8); return q[2] ? [q[0] / q[2], q[1] / q[2]] : [c.cx, c.cy]; }
// 별 모양의 터짐 (세모 n 개)
function burstT(x, y, n, r0, r1, sq, ph) { var T = [], i, an; for (i = 0; i < n; i++) { an = i / n * PI * 2 + (ph || 0); var r = r1 * (i % 2 ? 0.7 : 1); T.push(x + cos(an - 0.14) * r0, y + sin(an - 0.14) * r0 * sq, x + cos(an) * r, y + sin(an) * r * sq, x + cos(an + 0.14) * r0, y + sin(an + 0.14) * r0 * sq); } return T; }

function limb(g, P, w, c0, c1) { g.lineCap = 'round'; g.lineJoin = 'round'; [[c0, w + 2.8], [c1, w]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (q) { g.moveTo(q[0], q[1]); for (var i = 2; i < q.length; i += 2) g.lineTo(q[i], q[i + 1]); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter'; }
// 한 방은 그대로, 준비 동작의 틈만 둔다 (설명도 그대로)
function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }

// ───────── 앤트맨 · 개미 떼 / 끝에서 커진다 ─────────
//   큰 개미를 탄 작은 사람이 개미 떼를 이끌고 줄을 내달린다. 각성은 줄 끝에서 갑자기 커진 장화가 쿵 내려앉는다. 개미
var AN = { k: '#1a0e0a', r: '#8a2a1a', l: '#e8784a', s: '#c8c8d0', g: '#ffd24a' };
function ant(g, a, S, ph) {      // 옆모습 개미 (앞이 +x): 머리 · 가슴 · 배, 다리 여섯, 더듬이
  var i; g.strokeStyle = AN.k; g.lineWidth = 1.6; al(g, a); g.beginPath();
  for (i = 0; i < 3; i++) { var lx = -4 + i * 5, sw = sin(ph + i * 2) * 3; g.moveTo(lx, 0); g.lineTo(lx - 3 + sw, 4); g.lineTo(lx - 4 + sw, 8); g.moveTo(lx, 0); g.lineTo(lx + 3 - sw, 4); g.lineTo(lx + 2 - sw, 8); }
  g.moveTo(10, -3); g.quadraticCurveTo(14, -10, 18, -9); g.moveTo(9, -3); g.quadraticCurveTo(11, -11, 15, -12); g.stroke();
  three(g, a, AN.r, AN.k, function (m) { g.beginPath(); g.ellipse(-10, -1, 7 * m, 5 * m, -0.2, 0, PI * 2); g.moveTo(3 + 4 * m, -1); g.ellipse(2, -1, 4 * m, 3 * m, 0, 0, PI * 2); g.moveTo(9 + 3.6 * m, -3); g.ellipse(9, -3, 3.6 * m, 3.2 * m, 0, 0, PI * 2); });
  al(g, a); g.fillStyle = AN.l; g.fillRect(-13, -4, 5, 1.2); g.fillStyle = AN.g; g.fillRect(9, -4, 1.6, 1.6);
}
X.kind('skat_run', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 → 줄 끝으로 달리는 큰 개미(탄 사람) 하나와 작은 개미 떼
  var L = p.len, h = p.hit, k = out(u01(f / h)), a = f < h + 0.2 ? 1 : max(0, 1 - (f - h - 0.2) / 0.25), i, ph = V.calmN ? 0 : time * 30;
  frame(g, x, y + 4, p.a, function () {
    for (i = 0; i < (p.lean ? 8 : 18); i++) { var s = u01(k * 1.2 - i * 0.025), px = L * s - 6 - (i % 3) * 4, py = (hs(i, p.sd) - 0.5) * 18; if (s <= 0) continue; g.save(); g.translate(px, py); g.scale(0.45, 0.45); ant(g, a * 0.9, 1, ph + i); g.restore(); }
    g.save(); g.translate(L * k, -4); g.scale(1.5, 1.5); ant(g, a, 1, ph);
    al(g, a); g.fillStyle = AN.r; g.beginPath(); g.arc(1, -8, 2.6, 0, PI * 2); g.fill(); g.fillStyle = AN.s; g.beginPath(); g.arc(1, -8, 1.6, 0, PI * 2); g.fill();
    al(g, a * 0.5); g.fillStyle = W; g.fillRect(-26, -3, 12, 1); g.fillRect(-30, 1, 14, 1); g.restore();
  });
  al(g, 1);
} });
X.kind('skat_boot', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 갑자기 커진 장화가 하늘에서 쿵 (그림자가 먼저 커진다)
  var h = 0.3, k = u01(f / h), b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, S = 1.1, i;
  al(g, 0.4 * k * a); g.fillStyle = AN.k; g.beginPath(); g.ellipse(x, y + 4, 36 * k, 13 * k, 0, 0, PI * 2); g.fill();
  g.save(); g.translate(x, y + 2 - 110 * (1 - k * k)); g.scale(S, S);
  three(g, a, '#3a3a44', AN.s, function (m) { pl(g, [[-22, 0], [-22, -14], [-14, -16], [-12, -60], [10, -60], [10, -20], [26, -14], [30, -4], [30, 0]], m, 4, -20); });
  al(g, a); g.fillStyle = AN.r; g.fillRect(-12, -40, 22, 6); g.fillStyle = AN.k; g.fillRect(-23, -3, 54, 4);
  g.restore();
  if (b > 0) { var q = out(b / 0.4); al(g, a); g.strokeStyle = AN.s; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 52 * q, 20 * q, 0, 0, PI * 2); g.stroke(); var T = []; for (i = 0; i < 10; i++) { var an = -PI * (0.1 + 0.8 * hs(i, 3)), r = 44 * q, sg = i % 2 ? 1 : -1; T.push(x + cos(an) * r * sg - 3, y + sin(an) * r * 0.7, x + cos(an) * r * sg + 3, y + sin(an) * r * 0.7 - 2, x + cos(an) * r * sg, y + sin(an) * r * 0.7 + 5); } tri(g, T, '#8a7a64'); }
  al(g, 1);
} });
function skat(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.62 : 0.42);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'skat', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(B[0] + 0.6).castPose(AN.l).sfx('swoosh').light(c.ux, c.uy, 22, AN.l, 0.5, B[0]); c.fx('skat_run', { x: c.ux, y: c.uy, a: c.ang, len: len, lean: c.lite, hit: (big ? B[0] - 0.25 : B[0]) / (B[0] + 0.4), dur: B[0] + 0.4 }); if (big) c.at(B[0] - 0.3, function () { c.fx('skat_boot', { x: c.o[0] + Math.cos(c.o[2]) * (len / 16 - 1), y: c.o[1] + Math.sin(c.o[2]) * (len / 16 - 1), dur: 1 }); c.sfx('fallWhistle'); }); },
    beat: function (c) {
      c.boom(big ? 'quakeHit' : 'slam').shake(big ? 0.5 : 0.24).stop(big ? 0.07 : 0.03).light(c.cx, c.cy, 40, AN.l, 0.6, 0.25); if (big) { c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 30, n: 8, c: AN.k, dur: 1.8 }); c.wash('#2a1a10', 0.08, 0.5); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [AN.r, AN.l, AN.k], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45, grav: 120 }); }, 8);
    } });
}
skat('w_skat', false); skat('w_skat_x', true);

// ───────── 아쿠아맨 · 삼지창과 물고기 떼 ─────────
//   금빛 삼지창이 내질러지고, 그 뒤를 따라 은빛 물고기 떼가 물결처럼 줄을 휩쓴다. 각성의 마지막은 큰 물마루가 솟아 덮친다. 물
var AQ = { g: '#ffd24a', d: '#7a5418', b: '#2a8ad8', l: '#a8e8ff', w: '#f0fbff', k: '#0a3a6a', o: '#ff9a3a' };
function trident(g, a) {      // 삼지창 (앞이 +x · 원점은 자루 끝 쪽 손잡이)
  al(g, a); g.fillStyle = AQ.d; g.fillRect(-30, -1.8, 52, 3.6); g.fillStyle = AQ.g; g.fillRect(-30, -1.2, 52, 1.4);
  three(g, a, AQ.g, AQ.d, function (m) { g.beginPath(); g.moveTo(20, -9 * m); g.lineTo(26, -9 * m); g.lineTo(26, -3); g.lineTo(32, -2); g.lineTo(42 * m + 2, 0); g.lineTo(32, 2); g.lineTo(26, 3); g.lineTo(26, 9 * m); g.lineTo(20, 9 * m); g.closePath(); });
  tri(g, [24, -9, 36, -11, 26, -6, 24, 9, 36, 11, 26, 6], AQ.g);
}
function fish(g, a, c) { fp(g, [6, 0, 0, -3, -6, 0, -10, -3, -10, 3, -6, 0, 0, 3], c); }
X.kind('akua_thrust', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, k = out(u01(f / 0.3)), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, n = p.lean ? 10 : 22, ph = V.calmN ? 0 : time * 6;
  frame(g, x, y - 8, p.a, function () {
    for (i = 0; i < n; i++) { var s = u01(f * 1.6 - i * 0.025), px = L * 1.1 * out(s) - 10, py = sin(s * 6 + i * 0.9 + ph) * 12 * (0.4 + (i % 3) * 0.3); if (s <= 0 || s >= 1) continue; g.save(); g.translate(px, py); g.scale(0.8 + (i % 3) * 0.2, 1); al(g, a * (1 - s * 0.6)); fish(g, 1, i % 4 ? AQ.l : AQ.o); g.restore(); }
    g.save(); g.translate(-6 + 30 * k, 0); g.scale(1.25, 1.25); trident(g, a); g.restore();
    al(g, a * 0.4 * k); g.strokeStyle = AQ.b; g.lineWidth = 3; g.beginPath(); g.moveTo(40, -10); g.quadraticCurveTo(L * 0.6, -20, L, -6); g.moveTo(40, 10); g.quadraticCurveTo(L * 0.6, 20, L, 6); g.stroke();
  });
  al(g, 1);
} });
X.kind('akua_wave', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 줄 위로 솟아 덮치는 물마루 (말려 내려온다)
  var L = p.len, up = sin(PI * u01(f / 0.7)), a = f < 0.7 ? 1 : (1 - f) / 0.3, n = 12, i, P = [], cr = u01((f - 0.25) / 0.4);
  frame(g, x, y + 4, p.a, function () {
    for (i = 0; i <= n; i++) { var t = i / n; P.push([L * t, -40 * up * sin(PI * (0.1 + 0.8 * t)) * (0.8 + 0.2 * sin(t * 9 + time * 6))]); }
    g.beginPath(); g.moveTo(0, 0); P.forEach(function (v) { g.lineTo(v[0], v[1]); }); g.lineTo(L, 0); g.closePath(); al(g, a * 0.75); g.fillStyle = AQ.b; g.fill(); al(g, a); g.strokeStyle = AQ.w; g.lineWidth = 3; g.beginPath(); P.forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](v[0], v[1] - 3 * cr * sin(j)); }); g.stroke();
    var T = []; for (i = 1; i < n; i += 2) { var v = P[i]; T.push(v[0] - 4, v[1], v[0] + 6 * cr, v[1] - 8 - 6 * cr, v[0] + 4, v[1]); } tri(g, T, AQ.w);
  });
  al(g, 1);
} });
function akua(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.52, 0.9], w: [0.26, 0.26, 0.48], k: U.km.akuax, desc: '삼지창을 두 번 내지르고 큰 물마루로 덮쳐 직선 5칸에 모두 320%, 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.akua, desc: '삼지창을 내지르고 물고기 떼를 불러 직선 5칸에 모두 250%, 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'akua', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(AQ.l).sfx('water').light(c.ux, c.uy, 24, AQ.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      if (!fin) { c.fx('akua_thrust', { x: o[0], y: o[1], a: o[2] + (i % 2 ? 0.05 : -0.05), len: len, lean: c.lite, dur: 0.7 }); if (!c.calm) c.lunge(c.dx, c.dy); c.sfx(L ? 'water' : 'swoosh'); }
      else { c.fx('akua_wave', { x: o[0], y: o[1], a: o[2], len: len + 8, dur: 1 }); c.boom('water').stop(0.06).wash(AQ.k, 0.1, 0.7); }
      c.shake(L ? (big ? 0.4 : 0.26) : 0.14).light(c.cx, c.cy, 40, AQ.l, 0.6, 0.25);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AQ.l, AQ.w, AQ.b], c.lite ? 3 : 6, { spd: 60, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.akua = 1.06; U.km.akuax = 1.1;
akua('w_akua', false); akua('w_akua_x', true);

// ───────── 버키 · 쇠팔 ─────────
//   마디 진 은빛 쇠팔이 판을 철컥 여닫으며 힘을 모았다가 과녁을 내리친다. 각성은 짧은 주먹 뒤에 큰 한 방. 쇠팔
var BK = { s: '#b8c0cc', d: '#2a3038', l: '#f0f4fa', m: '#6a7484', r: '#c8322c', k: '#1a1a20' };
X.kind('bucky_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 어깨가 원점 · 앞이 +x: 위팔 · 아래팔(가로 판 마디) · 주먹. 판이 벌어졌다 닫힌다 (힘을 모은다)
  var t = U.follow(V, p), h = p.hit, k = u01(f / h), e = k * k * k, b = u01((f - h) / (1 - h)), a = b < 0.4 ? 1 : (1 - b) / 0.6, dx = t[0] - x, dy = t[1] - 8 - (y - 14), D = Math.hypot(dx, dy), an = Math.atan2(dy, dx), reach = -10 + (D - 4) * e + 6 * sin(PI * min(1, b * 4)) * (1 - b), op = sin(PI * u01(f / (h * 0.8))) * 2, i;
  frame(g, x, y - 14, an, function () {
    g.scale(p.sz, p.sz * (cos(an) < 0 ? -1 : 1));
    var ex = reach * 0.45 - 6, hx = reach + 14;
    limb(g, [[-14, 0, ex, 4]], 9, BK.d, BK.s);
    for (i = 0; i < 4; i++) { var sx = ex + (hx - ex) * i / 4, w = (hx - ex) / 4 - 0.6; three(g, a, BK.s, BK.d, function (m) { pl(g, [[sx, -6 - op], [sx + w, -6.5 - op], [sx + w, 6.5 + op], [sx, 6 + op]], m, sx + w / 2, 0); }); }
    al(g, a); g.strokeStyle = BK.l; g.lineWidth = 1.2; g.beginPath(); g.moveTo(ex, -5 - op); g.lineTo(hx, -5.5 - op); g.stroke();
    g.fillStyle = BK.d; g.beginPath(); g.arc(hx + 6, 0, 8.6, 0, PI * 2); g.fill(); g.fillStyle = BK.s; g.beginPath(); g.arc(hx + 6, 0, 7, 0, PI * 2); g.fill();
    g.strokeStyle = BK.d; g.lineWidth = 1.2; g.beginPath(); for (i = 0; i < 3; i++) { g.moveTo(hx + 9, -5 + i * 4); g.lineTo(hx + 13, -5 + i * 4); } g.stroke(); g.fillStyle = BK.l; g.fillRect(hx + 4, -6, 5, 1.4);
    if (op > 0.5) { al(g, a * op / 2); g.fillStyle = '#8ad8ff'; for (i = 1; i < 4; i++) g.fillRect(ex + (hx - ex) * i / 4 - 0.5, -6 - op, 1, 12 + op * 2); }
  });
  if (b > 0) { var q = out(b / 0.3); al(g, 1 - b); tri(g, burstT(t[0], t[1] - 8, 12, 4, 26 * q * p.sz, 1, 0.3), BK.l); g.strokeStyle = BK.s; g.lineWidth = 3; g.beginPath(); g.arc(t[0], t[1] - 8, 22 * q * p.sz, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function bucky(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.72], w: [0.35, 0.65], k: U.km.buckyx, desc: '쇠팔로 짧게 한 번, 크게 한 번 쳐서 2칸 안의 적 하나에게 모두 430%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'bucky', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(BK.s).sfx('charge').light(c.ux, c.uy, 22, BK.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; c.fx('bucky_arm', { x: c.ux, y: c.uy, tid: id, lx: q ? q[0] : c.cx, ly: q ? q[1] : c.cy, sz: big ? 0.95 : 1.05, hit: B[0] / (B[0] + 0.3), dur: B[0] + 0.3 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx = q ? q[0] : c.cx, ty = q ? q[1] : c.cy;
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('bucky_arm', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, sz: 1.25, hit: gap / (gap + 0.35), dur: gap + 0.35 }); });
      c.boom(L ? (big ? 'thunderBig' : 'slam') : 'punch').shake(L ? (big ? 0.45 : 0.3) : 0.16).stop(L ? 0.06 : 0.02).light(tx, ty, 40, BK.l, 0.7, 0.25); if (!c.calm) c.lunge(c.dx, c.dy);
      if (L && big) c.wash(BK.k, 0.08, 0.4);
      c.hits(function (x2, y2) { c.burst(x2, y2 - 0.3, [BK.s, BK.l, BK.m], c.lite ? 3 : 6, { spd: 80, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.buckyx = 1.06;
bucky('w_bucky', false); bucky('w_bucky_x', true);

// ───────── 샘 윌슨 · 날개 내리꽂기 ─────────
//   쇠 날개를 활짝 편 그림자가 하늘에서 비스듬히 내리꽂히고, 닿는 순간 날개가 땅을 쓸며 아군 둘레에 푸른 막이 선다. 엔진이 떨어뜨리는 순간(0.4초)에 닿는다. 날개
var SW = { k: '#1a1e2a', s: '#8a96aa', l: '#e8eef8', r: '#c8322c', b: '#5ab0ff', w: '#f4f8ff' };
function wings(g, a, op) {      // 쇠 날개 한 쌍 (가운데가 몸 · 위에서 본 모양 · 앞이 +x)
  var s, i;
  for (s = -1; s < 2; s += 2) { var P = [[0, 0]]; for (i = 0; i <= 6; i++) { var an = (0.25 + i * 0.12) * s * op, r = 36 - i * 2; P.push([-6 - i * 3, s * (6 + i * 5) * op]); } P.push([-24, s * 4]);
    three(g, a, SW.s, SW.k, function (m) { pl(g, [[2, s * 2], [-6, s * 34 * op], [-14, s * 38 * op], [-22, s * 30 * op], [-26, s * 18 * op], [-30, s * 8], [-12, s * 3]], m, -10, s * 10); });
    al(g, a); g.strokeStyle = SW.k; g.lineWidth = 1; g.beginPath(); for (i = 1; i < 5; i++) { g.moveTo(-6 - i * 2, s * 4); g.lineTo(-8 - i * 4, s * (34 - i * 5) * op); } g.stroke(); g.fillStyle = SW.l; g.fillRect(-8, s * 30 * op - 1, 6, 1.6); }
  al(g, a); g.fillStyle = SW.k; g.beginPath(); g.ellipse(-6, 0, 9, 4.6, 0, 0, PI * 2); g.fill(); g.fillStyle = SW.r; g.beginPath(); g.ellipse(-4, 0, 6, 2.6, 0, 0, PI * 2); g.fill(); g.fillStyle = SW.k; g.beginPath(); g.arc(4, 0, 3.2, 0, PI * 2); g.fill();
}
X.kind('sam_dive', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, k = u01(f / h), e = k * k, b = u01((f - h) / (1 - h)), d = p.dr, sx = x - d * 30, sy = y - 90, px = sx + (p.tx - sx) * e, py = sy + (p.ty - 6 - sy) * e, an = Math.atan2(p.ty - sy, p.tx - sx), S = p.big ? 1.25 : 1.05, i;
  if (k < 1) { al(g, 0.5 * k); g.strokeStyle = SW.l; g.lineWidth = 2; g.beginPath(); for (i = -1; i < 2; i++) { g.moveTo(px - cos(an) * 20 + i * 6 * sin(an), py - sin(an) * 20 - i * 6 * cos(an)); g.lineTo(px - cos(an) * (60 + 30 * k) + i * 8 * sin(an), py - sin(an) * (60 + 30 * k) - i * 8 * cos(an)); } g.stroke(); frame(g, px, py, an, function () { g.scale(S, S); wings(g, 1, 0.6 + 0.4 * min(1, k * 2)); }); }
  else { var q = out(b / 0.35), a = 1 - b; frame(g, p.tx, p.ty - 2, d > 0 ? 0 : PI, function () { g.scale(S * (1 + b * 0.3), S * 0.5); wings(g, a * (1 - b), 1); });
    al(g, a * 0.7); g.strokeStyle = SW.b; g.lineWidth = 2.4; g.beginPath(); g.ellipse(p.tx, p.ty + 2, 44 * q, 17 * q, 0, 0, PI * 2); g.stroke(); tri(g, burstT(p.tx, p.ty, 12, 5, 34 * q, 0.5, 0), SW.w); }
  al(g, 1);
} });
X.kind('sam_shield', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 아군 둘레의 푸른 막 (옅게, 금방 걷힌다)
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = (f < 0.6 ? 1 : (1 - f) / 0.4) * 0.6;
  al(g, a * 0.35); g.fillStyle = SW.b; g.beginPath(); g.arc(t[0], t[1] - 6, 12 * q, PI, PI * 2); g.fill(); al(g, a); g.strokeStyle = SW.w; g.lineWidth = 1.6; g.stroke(); al(g, 1);
} });
function sam(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sam', own: 1,
    cast: function (c) { var D = T0 + 0.6; con(c); c.dim(D).castPose(SW.l).sfx('leap').light(c.cx, c.cy, 30, SW.b, 0.4, T0); if (!c.calm) c.pose('rise', 0.2, 6); c.fx('sam_dive', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, dr: dirOf(c), big: big, hit: T0 / D, dur: D }); c.at(T0 * 0.4, function () { c.sfx('fallWhistle'); }); },
    beat: function (c) {
      var n = 0; c.boom('meteorHit').shake(big ? 0.42 : 0.28).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 44, SW.w, 0.7, 0.3); if (big) c.wash('#1a2a4a', 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [SW.s, SW.w, SW.r], c.lite ? 3 : 6, { spd: 70, up: 40, life: 0.45 }); }, 8);
      var V = c.V, me = c.u ? c.u.side : 'ally', id, w; for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || w.u.side !== me || n >= 6 || Math.abs(w.u.x - c.cx) + Math.abs(w.u.y - c.cy) > (big ? 3 : 2) + 2) continue; n++; c.fx('sam_shield', { x: w.x, y: w.y, tid: w.u.id, lx: w.x, ly: w.y, dur: 0.9 }); }
    } });
}
sam('w_sam', false); sam('w_sam_x', true);

// ───────── 네이머 · 물기둥 ─────────
//   쓴 이 둘레의 땅에서 물기둥이 차례로 솟구쳐 둘레를 휩쓸고, 무너지며 물보라가 퍼진다. 각성의 마지막은 큰 물의 고리가 높이 일었다가 덮친다. 물
var NM = { b: '#2a8ad8', d: '#0a3a6a', l: '#a8e8ff', w: '#f0fbff', g: '#3ac8a0' };
function spout(g, x, y, H, a, ph) {      // 땅에서 솟는 물기둥: 굽이치는 옆면 · 위의 물마루 · 흰 결
  var i, P = [], Q = [], n = 6;
  for (i = 0; i <= n; i++) { var t = i / n, w = 7 * (1 - t * 0.35) + 2 * sin(t * 8 + ph); P.push([x - w, y - H * t]); Q.unshift([x + w, y - H * t]); }
  three(g, a, NM.b, NM.l, function (m) { g.beginPath(); P.concat(Q).forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](x + (v[0] - x) * m, v[1]); }); g.closePath(); });
  al(g, a); tri(g, [x - 9, y - H, x - 2, y - H - 10, x + 2, y - H, x, y - H + 1, x + 8, y - H - 8, x + 9, y - H + 2], NM.w); g.strokeStyle = NM.w; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - 2, y - 2); g.quadraticCurveTo(x + 3, y - H * 0.5, x - 1, y - H + 2); g.stroke();
}
X.kind('namor_spouts', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var R = p.r, n = p.lean ? 5 : 8, i, ph = V.calmN ? 0 : time * 8, a = f < 0.75 ? 1 : (1 - f) / 0.25;
  for (i = 0; i < n; i++) { var an = (i + p.off) / n * PI * 2, s = u01((f - i * 0.04) / 0.5), H = (p.big ? 52 : 40) * sin(PI * s), cx = x + cos(an) * R, cy = y + 4 + sin(an) * R * 0.42; if (H <= 1) continue; spout(g, cx, cy, H, a, ph + i);
    if (s > 0.5) { al(g, a * (1 - s) * 2); g.fillStyle = NM.w; for (var j = 0; j < 4; j++) g.fillRect(cx + (hs(j + i, 5) - 0.5) * 24 * s, cy - H * 0.3 - j * 4 + s * 10, 2, 2); } }
  al(g, a * 0.4); g.strokeStyle = NM.l; g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y + 4, R * out(f / 0.3), R * 0.42 * out(f / 0.3), 0, 0, PI * 2); g.stroke(); al(g, 1);
} });
X.kind('namor_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 높이 일었다 덮치는 큰 물의 고리
  var R = p.r * (0.4 + 0.6 * out(f / 0.5)), H = 46 * sin(PI * u01(f / 0.6)), a = f < 0.6 ? 1 : (1 - f) / 0.4, i, n = 28;
  g.beginPath(); for (i = 0; i <= n; i++) { var an = i / n * PI * 2, h = H * (0.75 + 0.25 * sin(an * 5 + time * 6)); g[i ? 'lineTo' : 'moveTo'](x + cos(an) * R, y + 4 + sin(an) * R * 0.42 - h); } for (i = n; i >= 0; i--) { var b2 = i / n * PI * 2; g.lineTo(x + cos(b2) * R * 0.9, y + 4 + sin(b2) * R * 0.38); } g.closePath();
  al(g, a * 0.55); g.fillStyle = NM.b; g.fill(); al(g, a); g.strokeStyle = NM.w; g.lineWidth = 2.6; g.stroke(); al(g, 1);
} });
function namor(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.namorx, desc: '물기둥을 두 번 솟구치고 큰 물의 고리로 덮쳐 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.namor, desc: '물기둥을 두 번 솟구쳐 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 물가에서 세고 모래 위에서 가장 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'namor', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(NM.l).sfx('water').light(c.ux, c.uy, 30, NM.l, 0.5, B[0]); if (!c.calm) c.pose('rise', B[0], 4); },
    beat: function (c, i, L) {
      var fin = big && L;
      if (!fin) c.fx('namor_spouts', { x: c.ux, y: c.uy, r: big ? 40 : 34, off: i * 0.5, big: L, lean: c.lite, dur: 0.85 });
      else { c.fx('namor_ring', { x: c.ux, y: c.uy, r: 56, dur: 1 }); c.wash(NM.d, 0.1, 0.7); }
      c.boom(L ? 'water' : 'wind').shake(L ? (big ? 0.4 : 0.26) : 0.14).light(c.ux, c.uy, 46, NM.l, 0.6, 0.25);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [NM.l, NM.w, NM.b], c.lite ? 3 : 6, { spd: 50, up: 70, life: 0.55, grav: 170 }); }, 8);
    } });
}
U.km.namor = 1.1; U.km.namorx = 1.14;
namor('w_namor', false); namor('w_namor_x', true);

// ───────── 슈리 · 손등의 대포 ─────────
//   매끈한 보랏빛 장갑의 손등 대포에 빛이 모였다가, 육각 무늬의 고리가 겹겹이 밀려 나가는 보랏빛 빛줄기를 쏜다. 각성의 마지막은 두 손의 빛줄기가 하나로 겹친다. 대포
var SH = { k: '#1a1028', v: '#9a5aff', p: '#d8c0ff', w: '#f8f0ff', s: '#3a3048', m: '#6a5a88' };
function hexPath(g, x, y, r, sq) { g.moveTo(x + r, y); for (var i = 1; i <= 6; i++) g.lineTo(x + cos(i * PI / 3) * r, y + sin(i * PI / 3) * r * sq); }
X.kind('shuri_gaunt', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 앞의 장갑 (앞이 +x): 손목 띠 · 손등 판 · 앞의 빛나는 구멍
  var a = f < 0.8 ? min(1, f / 0.12) : (1 - f) / 0.2, ch = u01(f / p.hit), S = p.sz;
  frame(g, x, y - 12, p.a, function () { g.translate(10, p.off || 0); g.scale(S, S * (cos(p.a) < 0 ? -1 : 1));
    three(g, a, SH.s, SH.k, function (m) { pl(g, [[-12, -6], [4, -8], [14, -6], [18, 0], [14, 6], [4, 8], [-12, 6]], m, 2, 0); });
    al(g, a); g.strokeStyle = SH.v; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-6, -6.6); g.lineTo(-6, 6.6); g.moveTo(-2, -7); g.lineTo(10, -5); g.moveTo(-2, 7); g.lineTo(10, 5); g.stroke();
    g.fillStyle = SH.v; g.beginPath(); g.arc(16, 0, 3 + 3 * ch, 0, PI * 2); g.fill(); g.fillStyle = SH.w; g.beginPath(); g.arc(16, 0, 1.4 + 2 * ch, 0, PI * 2); g.fill(); });
  al(g, 1);
} });
X.kind('shuri_beam', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var Lb = p.len + 10, k = out(u01(f / 0.12)), a = f < 0.55 ? 1 : (1 - f) / 0.45, w = (p.big ? 10 : 7) * (1 - f * 0.4), i, fl = V.calmN ? 0 : time * 12;
  frame(g, x, y - 12, p.a, function () {
    g.translate(26, p.off || 0);
    three(g, a, SH.w, SH.v, function (m) { g.beginPath(); g.moveTo(0, -3 * m); g.lineTo(Lb * k, -w * m); g.lineTo(Lb * k + w * m, 0); g.lineTo(Lb * k, w * m); g.lineTo(0, 3 * m); g.closePath(); });
    g.strokeStyle = SH.p; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i < 5; i++) { var s = ((fl * 0.06 + i / 5) % 1) * Lb * k; hexPath(g, s, 0, w * 1.7, 1); } al(g, a * 0.8); g.stroke();
    al(g, a); tri(g, burstT(Lb * k, 0, 6, 3, w * 2.2, 1, fl), SH.p);
  });
  al(g, 1);
} });
function shuri(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.shurix, desc: '손등의 대포로 세 번 쏘고 마지막엔 두 손의 빛을 겹쳐 직선 5칸에 모두 320%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +30. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.shuri, desc: '손등의 대포로 두 번 쏘아 직선 5칸에 모두 250%. 방어를 8초 동안 20% 낮춘다. 둘레 2칸 아군은 게이지 +20. 약점: 싸움이 막 시작됐을 때는 약하고 40초에 걸쳐 점점 세진다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'shuri', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(SH.v).sfx('charge'); c.fx('shuri_gaunt', { x: c.ux, y: c.uy, a: c.ang, sz: 1.2, hit: B[0] / (last(B) + 0.4), dur: last(B) + 0.4 }); if (big) c.fx('shuri_gaunt', { x: c.ux, y: c.uy, a: c.ang, sz: 1.1, off: 9, hit: B[0] / (last(B) + 0.4), dur: last(B) + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.fx('shuri_beam', { x: o[0], y: o[1], a: o[2], len: len, big: fin, dur: L ? 0.7 : 0.4 }); if (fin) c.fx('shuri_beam', { x: o[0], y: o[1], a: o[2], len: len, big: true, off: 9, dur: 0.7 });
      c.sfx(L ? 'thunder' : 'zap').shake(L ? (big ? 0.38 : 0.26) : 0.14).light(c.cx, c.cy, 40, SH.v, 0.7, 0.25); if (fin) c.stop(0.06).wash(SH.k, 0.1, 0.5);
      c.hits(function (tx, ty) { c.spray(tx, ty - 0.4, [SH.v, SH.p, SH.w], c.lite ? 3 : 6, o[2], 0.7, { spd: 100, up: 15, life: 0.4, size: 2 }); }, 8);
    } });
}
U.km.shuri = 1.09; U.km.shurix = 1.13;
shuri('w_shuri', false); shuri('w_shuri_x', true);

// ───────── 나이트크롤러 · 연기 사이로 ─────────
//   적마다 남보랏빛 연기 구름이 펑 터지고, 그 속에서 끝이 뾰족한 꼬리가 휘두르고 칼이 두 번 긋는다. 순간이동의 흔적. 연기
var NC = { k: '#1a1438', s: '#4a3a7a', l: '#9a8acc', t: '#2a2050', y: '#ffe08a', w: '#f0ecff' };
X.kind('kurt_puff', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = out(f / 0.25), a = f < 0.35 ? 1 : max(0, (0.8 - f) / 0.45), i, S = p.sz;
  for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2 + p.ph, r = 6 * q * S; g.save(); g.translate(t[0] + cos(an) * r, t[1] - 10 + sin(an) * r * 0.7 - f * 8); three(g, a * 0.6, NC.s, NC.k, function (m) { blob(g, (4.5 + 2 * hs(i, p.sd)) * q * S * m, p.sd + i, i); }); g.restore(); }
  if (f < 0.55) { var k2 = out(f / 0.35); frame(g, t[0], t[1] - 6, p.ph, function () { g.scale(S, S); g.lineCap = 'round'; al(g, a); g.strokeStyle = NC.t; g.lineWidth = 2.6; g.beginPath(); g.moveTo(-14, 6); g.quadraticCurveTo(-2, -16 * k2, 16 * k2, -6); g.stroke(); g.lineCap = 'butt'; var ex = 16 * k2, ey = -6; fp(g, [ex, ey - 4, ex + 7, ey, ex, ey + 4, ex + 2, ey], NC.t); }); }
  if (f > 0.15 && f < 0.6) for (i = 0; i < 2; i++) frame(g, t[0], t[1] - 10, (i ? 0.8 : -0.7) + p.ph * 0.2, function () { three(g, a, W, NC.l, function (m) { U.lens(g, -16 * S, 16 * S * out((f - 0.15) / 0.2), 2 * m); }); });
  al(g, a); g.fillStyle = NC.y; g.fillRect(t[0] - 4, t[1] - 13, 2, 1.4); g.fillRect(t[0] + 2, t[1] - 13, 2, 1.4);
  al(g, 1);
} });
function kurt(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.kurtx, desc: '연기 구름을 남기며 적 다섯 사이를 세 번 옮겨 다녀 기공 모두 210%. 7초 동안 느리게 하고 게이지를 25 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kurt, desc: '연기를 남기며 적 다섯 사이를 두 번 옮겨 다녀 기공 모두 160%. 5초 동안 느리게 한다. 유황 냄새가 난다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kurt', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(NC.l).sfx('blink').light(c.ux, c.uy, 22, NC.l, 0.4, B[0]); c.fx('kurt_puff', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, ph: 0, sz: 1, dur: 0.5 }); },
    beat: function (c, i, L) {
      var fin = big && L;
      c.hits(function (tx, ty, n, w) { c.fx('kurt_puff', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ph: n * 1.3 + i, sz: fin ? 1.4 : 1, dur: 0.6, d: n * 0.03 }); c.burst(tx, ty - 0.4, [NC.l, NC.w, NC.s], c.lite ? 2 : 3, { spd: 50, up: 30, life: 0.4 }); }, 5);
      c.sfx(L ? 'slash' : 'blink').shake(L ? 0.3 : 0.12).light(c.cx, c.cy, 34, NC.l, 0.5, 0.2); if (fin) c.boom('dark').stop(0.05).wash(NC.k, 0.1, 0.5);
    } });
}
U.km.kurt = 1.12; U.km.kurtx = 1.18;
kurt('w_kurt', false); kurt('w_kurt_x', true);

// ───────── 수 스톰 · 보이지 않는 막 ─────────
//   아군마다 투명한 힘의 방울이 반짝이는 테와 굴절선을 그리며 덮인다. 각성은 모두를 감싸는 큰 둥근 지붕이 먼저 선다. 피해가 없는 기술이라 그 순간에 맞춘다. 힘의 막
var SU = { b: '#7ac8ff', w: '#f0faff', p: '#c8e8ff', d: '#2a6aa8' };
X.kind('sue_bubble', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = f < 0.7 ? 1 : (1 - f) / 0.3, R = p.r * q, cx = t[0], cy = t[1] - 4, i;
  al(g, a * 0.18); g.fillStyle = SU.b; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.fill();
  al(g, a * 0.85); g.strokeStyle = SU.w; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, PI * 2); g.stroke();
  g.lineWidth = 1; g.strokeStyle = SU.p; g.beginPath(); for (i = 0; i < 3; i++) { var an = time * 1.5 + i * 2.1; g.moveTo(cx + cos(an) * R * 0.9, cy + sin(an) * R * 0.3); g.quadraticCurveTo(cx, cy - R * 0.2 * (i - 1), cx - cos(an) * R * 0.9, cy - sin(an) * R * 0.3); } g.stroke();
  al(g, a); g.fillStyle = W; g.beginPath(); g.ellipse(cx - R * 0.45, cy - R * 0.5, R * 0.18, R * 0.08, -0.6, 0, PI * 2); g.fill();
  var sw = u01((f - 0.05) / 0.35); if (sw > 0 && sw < 1) { al(g, a * (1 - sw)); g.strokeStyle = W; g.lineWidth = 2.4; g.beginPath(); g.arc(cx, cy, R, -PI / 2 - 0.4 + sw * PI * 2, -PI / 2 + 0.4 + sw * PI * 2); g.stroke(); }
  al(g, 1);
} });
function sue(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'sue', own: 1,
    cast: function (c) { con(c); c.dim(big ? 1.3 : 1.1).castPose(SU.b).sfx('buff'); if (!c.calm) c.pose('rise', 0.3, 3); if (big) c.fx('sue_bubble', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, r: 40, dur: 1 }); },
    beat: function (c) {
      var V = c.V, me = c.u ? c.u.side : 'ally', id, w, n = 0;
      for (id in V.vu) { w = V.vu[id]; if (!w.u || w.u.dead || w.dying >= 0 || w.u.side !== me || n >= (c.lite ? 4 : 8) || !V.onScreen(w.x, w.y)) continue; n++; c.fx('sue_bubble', { x: w.x, y: w.y, tid: w.u.id, lx: w.x, ly: w.y, r: 13, dur: 1.1, d: n * 0.05 }); }
      c.boom('holy').light(c.ux, c.uy, 50, SU.p, 0.5, 0.5); if (big) c.wash(SU.d, 0.06, 0.6);
    } });
}
sue('w_sue', false); sue('w_sue_x', true);

// ───────── 리드 리처즈 · 늘어나는 팔 ─────────
//   푸른 소매의 팔이 고무처럼 굽이치며 늘어나 과녁 둘레를 둘둘 감고, 엔진이 떨어뜨리는 순간(0.4초) 꽉 조인다. 각성은 두 팔이 감는다. 팔
var RD = { b: '#2a5ac8', d: '#0e1e4a', l: '#8ab0ff', k: '#1a1a24', w: '#f0f4ff', s: '#e8b890' };
X.kind('reed_arm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, go = out(u01(f / (h * 0.6))), wr = u01((f - h * 0.6) / (h * 0.4)), sq = f > h ? 1 - 0.25 * sin(PI * u01((f - h) / 0.2)) : 1, a = f < h + 0.3 ? 1 : max(0, 1 - (f - h - 0.3) / 0.25), i, P = [], n = 24, dx = p.tx - x, dy = p.ty - 10 - (y - 14), D = Math.hypot(dx, dy) || 1, nx = -dy / D, ny = dx / D, R = 26 * sq;
  for (i = 0; i <= 14; i++) { var s = i / 14 * go; P.push([x + dx * s + nx * sin(s * 9 + p.ph) * 10 * (1 - s * 0.5), y - 14 + dy * s + ny * sin(s * 9 + p.ph) * 10 * (1 - s * 0.5)]); }
  if (wr > 0) for (i = 1; i <= n * wr; i++) { var an = p.ph + i / n * PI * 4.4, rr = R * (1 - i / n * 0.25); P.push([p.tx + cos(an) * rr, p.ty - 8 + sin(an) * rr * 0.42 - i * 0.6]); }
  if (P.length < 2) return;
  g.lineCap = 'round'; g.lineJoin = 'round'; [[RD.d, 8.6], [RD.b, 6], [RD.l, 1.4]].forEach(function (C, j) { al(g, a); g.strokeStyle = C[0]; g.lineWidth = C[1]; g.beginPath(); P.forEach(function (v, k) { g[k ? 'lineTo' : 'moveTo'](v[0] - (j === 2 ? 1.5 : 0), v[1] - (j === 2 ? 1.5 : 0)); }); g.stroke(); }); g.lineCap = 'butt'; g.lineJoin = 'miter';
  var e = P[P.length - 1]; al(g, a); g.fillStyle = RD.k; g.beginPath(); g.arc(e[0], e[1], 4.6, 0, PI * 2); g.fill(); g.fillStyle = '#3a3a44'; g.beginPath(); g.arc(e[0], e[1], 3.4, 0, PI * 2); g.fill();
  if (f > h && f < h + 0.3) { var q = u01((f - h) / 0.3); al(g, 1 - q); g.strokeStyle = RD.w; g.lineWidth = 2; g.beginPath(); g.ellipse(p.tx, p.ty - 6, (R + 10) * (1 - q * 0.4), (R + 10) * 0.42 * (1 - q * 0.4), 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function reed(sid, big) {      // 엔진이 0.4초 뒤에 떨어뜨린다 (fall): 그 순간에 팔이 조인다
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'reed', own: 1,
    cast: function (c) { var D = T0 + 0.6; con(c); c.dim(D).castPose(RD.l).sfx('whirl').light(c.cx, c.cy, 30, RD.l, 0.4, T0); [0, 1].forEach(function (j) { if (j && !big) return; c.fx('reed_arm', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, ph: j * PI, hit: T0 / D, dur: D }); }); },
    beat: function (c) {
      c.boom('slam').shake(big ? 0.36 : 0.24).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 40, RD.l, 0.6, 0.3); if (big) c.wash(RD.d, 0.08, 0.5);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [RD.l, RD.w, RD.b], c.lite ? 3 : 5, { spd: 50, up: 30, life: 0.45 }); }, 8);
    } });
}
reed('w_reed', false); reed('w_reed_x', true);

// ───────── 고스트 · 몸째로 지나간다 ─────────
//   두건 쓴 그림자가 깜빡이며 줄을 몸째로 꿰뚫고, 지나간 자리에 어긋난 잔상(푸른 · 붉은)과 끊긴 네모 조각이 남는다. 빼앗은 기운은 흰 빛으로 돌아온다. 깜빡임
var GH = { k: '#141418', s: '#3a3a44', l: '#c8ccd8', c: '#3af0ff', m: '#ff3aa8', w: '#f4f6ff', g: '#8affc8' };
var HOOD = [[0, -40], [7, -36], [9, -26], [7, -16], [10, -4], [6, 0], [-6, 0], [-10, -4], [-7, -16], [-9, -26], [-7, -36]];
function hood(g, a, c0, c1) { three(g, a, c0, c1, function (m) { pl(g, HOOD, m, 0, -20); }); al(g, a); g.fillStyle = '#000'; g.beginPath(); g.ellipse(1.5, -30, 4.2, 4.6, 0, 0, PI * 2); g.fill(); }
X.kind('ghost_phase', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, k = out(u01(f / 0.4)), a = f < 0.7 ? 1 : (1 - f) / 0.3, i, fl = V.calmN ? 0 : Math.floor(time * 18), S = p.sz;
  frame(g, x, y + 4, p.a, function () {
    for (i = 0; i < 5; i++) { var s = k - i * 0.12; if (s <= 0) continue; var px = L * s, gl = (hs(i + fl, 3) - 0.5) * 6; al(g, a * (0.35 - i * 0.05)); g.fillStyle = GH.c; g.fillRect(px - 8 + gl, -40 * S, 4, 40 * S); g.fillStyle = GH.m; g.fillRect(px + 4 - gl, -34 * S, 4, 34 * S); }
    var T = []; for (i = 0; i < (p.lean ? 5 : 10); i++) { var s2 = hs(i, p.sd) * k, bx = L * s2, by = -6 - hs(i + 3, p.sd) * 30; T.push(bx, by, bx + 5, by, bx + 5, by + 4); }
    al(g, a * 0.8); tri(g, T, i % 2 ? GH.c : GH.l);
    g.save(); g.translate(L * k + (hs(fl, 7) - 0.5) * 3, 0); g.scale(S * (cos(p.a) < 0 ? -1 : 1) * (1 - (fl % 5 === 0 ? 0.15 : 0)), S);
    al(g, a * 0.5); g.translate(-2, 0); hood(g, a * 0.5, GH.c, GH.c); g.translate(4, 0); hood(g, a * 0.5, GH.m, GH.m); g.translate(-2, 0); hood(g, a, GH.s, GH.l); g.restore();
  });
  al(g, 1);
} });
X.kind('ghost_drain', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 맞은 이에게서 쓴 이에게로 돌아오는 흰 기운
  var t = U.follow(V, p), i;
  for (i = 0; i < 4; i++) { var s = u01(f * 1.3 - i * 0.08); if (s <= 0 || s >= 1) continue; var e = s * s, px = t[0] + (p.ox - t[0]) * e, py = t[1] - 10 + (p.oy - 10 - t[1] + 10) * e - sin(PI * s) * 14; al(g, 1 - s * 0.5); g.fillStyle = i % 2 ? GH.g : GH.w; g.beginPath(); g.arc(px, py, 2.2, 0, PI * 2); g.fill(); }
  al(g, 1);
} });
function ghost(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.ghostx, desc: '깜빡이며 직선 5칸의 적을 세 번 몸째로 지나가 마법 모두 320%. 준 피해의 40%를 회복하고 8초 동안 느리게 하며 게이지를 30 깎는다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.ghost, desc: '깜빡이며 직선 5칸의 적을 두 번 몸째로 지나가 마법 모두 250%. 준 피해의 30%를 회복하고 6초 동안 느리게 한다. 약점: 둘레 2칸에 아군이 없으면 세고 둘 이상이면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'ghost', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(GH.c).sfx('phase').light(c.ux, c.uy, 22, GH.c, 0.4, B[0]); if (!c.calm) c.ghost(0, 0, GH.c, 0.3, 0.5); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.fx('ghost_phase', { x: o[0], y: o[1], a: o[2] + (i % 2 ? 0.05 : -0.05), len: len, sz: fin ? 1.4 : 1.1, lean: c.lite, dur: 0.6 });
      c.sfx(L ? 'dark' : 'phase').shake(L ? (big ? 0.34 : 0.22) : 0.12).light(c.cx, c.cy, 36, GH.c, 0.5, 0.2); if (fin) c.stop(0.05).wash(GH.k, 0.1, 0.5);
      c.hits(function (tx, ty, n, w) { if (L && n < 4) c.fx('ghost_drain', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: o[0] * 16 + 8, oy: o[1] * 16 + 4, dur: 0.7, d: 0.1 + n * 0.05 }); c.burst(tx, ty - 0.4, [GH.c, GH.m, GH.l], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 8);
    } });
}
U.km.ghost = 1.06; U.km.ghostx = 1.1;
ghost('w_ghost', false); ghost('w_ghost_x', true);

})();
