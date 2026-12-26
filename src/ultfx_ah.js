// 명품 필살기 (ah): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 열 명: 호크아이 · 레드 가디언 · 캐시 랭 · 존 워커 · 호아킨 토레스 · 네이모라 · 음바쿠 · 케이트 비숍 · 옐레나 · 아투마.
//   얼굴 대신 물건 · 그림자 · 동작으로, 짙은 윤곽의 큰 덩어리와 끝이 말리는 물결: 큰 활과 화살 비, 몸통 돌진, 커지는 운동화, 도는 방패, 작은 정찰기, 물의 창, 고릴라 그림자와 봉, 갖가지 화살촉, 전기 침, 큰 무기와 고래. 문양과 로고는 없다.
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

function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }
// 짙은 윤곽의 덩어리 하나: path() 로 길을 만들고 칠한 뒤 테를 두른다
function solid(g, a, fill, edge, lw, path) { path(); al(g, a); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); g.lineJoin = 'miter'; }
function foam(g, P, r) { g.beginPath(); P.forEach(function (v, i) { var rr = r * (0.7 + 0.5 * hs(i, 5)); g.moveTo(v[0] + rr, v[1]); g.arc(v[0], v[1], rr, 0, PI * 2); }); g.fill(); }
// 날아가는 화살 하나 (앞이 +x): 깃 · 대 · 촉
function arrow(g, a, head, col) { al(g, a); g.fillStyle = '#2a1a10'; g.fillRect(-16, -1.2, 22, 2.4); g.fillStyle = '#c8a878'; g.fillRect(-15, -0.6, 20, 1.2); tri(g, [-16, 0, -21, -4, -13, 0, -16, 0, -21, 4, -13, 0], col || '#7a3ab8'); fp(g, head ? [6, -4, 14, 0, 6, 4, 8, 0] : [6, -3, 12, 0, 6, 3], '#d8dce8'); }

// ───────── 호크아이 · 화살 비 ─────────
//   큰 활이 시위를 당겼다 놓으면 화살 다섯이 적마다 휘어 날아가 꽂힌다. 각성은 꽂힌 촉이 불꽃으로 터진다. 활
var HK = { k: '#1a1014', b: '#4a2a6a', p: '#9a5ad8', s: '#c8ccd8', o: '#ff8a3a', y: '#ffe08a' };
X.kind('klintu_bow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 앞의 큰 활 (옆모습): 시위를 당겼다 (p.hit) 놓는다
  var h = p.hit, dr = f < h ? out(u01(f / h)) : max(0, 1 - (f - h) / 0.06), a = f < 0.75 ? 1 : (1 - f) / 0.25, d = p.dr, S = p.sz;
  g.save(); g.translate(x + d * 8, y - 14); g.scale(d * S, S);
  solid(g, a, HK.b, HK.k, 2, function () { g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(12, -28, 8, -12); g.quadraticCurveTo(4, 0, 8, 12); g.quadraticCurveTo(12, 28, 0, 34); g.lineTo(-2, 32); g.quadraticCurveTo(8, 26, 5, 12); g.quadraticCurveTo(1, 0, 5, -12); g.quadraticCurveTo(8, -26, -2, -32); g.closePath(); });
  al(g, a); g.fillStyle = HK.k; g.fillRect(3, -5, 6, 10); g.strokeStyle = HK.s; g.lineWidth = 1; g.beginPath(); g.moveTo(-1, -33); g.lineTo(-18 * dr, 0); g.lineTo(-1, 33); g.stroke();
  if (f < h) { g.save(); g.translate(-18 * dr + 14, 0); arrow(g, a, 1, HK.p); g.restore(); }
  g.restore(); al(g, 1);
} });
X.kind('klintu_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 휘어 날아가 꽂히는 화살 · 꽂힌 뒤 (불꽃이면) 터진다
  var t = U.follow(V, p), k = out(u01(f / 0.3)), b = u01((f - 0.3) / 0.7), sx = x, sy = y - 14, dx = t[0] - sx, dy = t[1] - 10 - sy, ax = sx + dx * k, ay = sy + dy * k - sin(PI * k) * (10 + p.ph * 5), an = Math.atan2(dy - cos(PI * k) * PI * (10 + p.ph * 5), dx);
  if (k < 1) { al(g, 0.4); g.strokeStyle = HK.s; g.lineWidth = 1.2; g.beginPath(); g.moveTo(sx + dx * k * 0.5, sy + dy * k * 0.5 - sin(PI * k * 0.5) * (10 + p.ph * 5)); g.lineTo(ax, ay); g.stroke(); }
  frame(g, ax, ay, k < 1 ? an : Math.atan2(dy, dx), function () { g.scale(1.3, 1.3); arrow(g, 1 - b * 0.7, 1, HK.p); });
  if (p.fire && b > 0) { var q = out(b / 0.4); al(g, 1 - b); g.fillStyle = HK.o; g.beginPath(); g.arc(t[0], t[1] - 10, 14 * q, 0, PI * 2); g.fill(); tri(g, burstT(t[0], t[1] - 10, 10, 4, 20 * q, 1, 0.3), HK.y); }
  al(g, 1);
} });
function klintu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.klintux, desc: '큰 활로 화살 비를 쏘고 꽂힌 촉을 터뜨려 적 다섯에게 모두 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.klintu, desc: '큰 활로 두 번 쏘아 적 다섯에게 화살을 한 대씩 모두 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'klintu', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.6).castPose(HK.p).sfx('arrow'); c.fx('klintu_bow', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.3 : 1.15, hit: 0.1 / (last(B) + 0.4), dur: last(B) + 0.4 }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) { if (!fin) c.fx('klintu_arrow', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, ph: n + i * 2, dur: 0.6, d: n * 0.02 }); else c.fx('klintu_arrow', { x: tx - o[2] * 1.5, y: ty, tid: w && w.id, lx: tx, ly: ty, ph: 0, fire: 1, dur: 0.5, d: -0.15 }); c.burst(tx, ty - 0.4, fin ? [HK.o, HK.y, HK.k] : [HK.p, HK.s, HK.k], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 5);
      c.sfx(fin ? 'boom' : 'arrow').shake(L ? 0.24 : 0.1).light(c.cx, c.cy, 34, fin ? HK.o : HK.p, 0.5, 0.2); if (fin) c.stop(0.04);
    } });
}
U.km.klintu = 1.17; U.km.klintux = 1.26;
klintu('w_klintu', false); klintu('w_klintu_x', true);

// ───────── 레드 가디언 · 몸통 돌진 ─────────
//   몸은 그리지 않는다: 붉은 큰 방패(겹 테만)가 앞장서서 줄을 밀고 나가며 부딪칠 때마다 흙먼지와 큰 고리, 마지막에 땅에 박혀 우뚝 선다. 방패
var RG = { r: '#c8322c', d: '#5a0a0a', k: '#1a0a0a', s: '#d8d8e0', l: '#ffd0c0', u: '#b8a088' };
function rshield(g, a, sq) {      // 정면의 붉은 큰 방패 (별 없이 겹 테만 · sq: 납작한 정도)
  g.save(); g.scale(sq, 1);
  solid(g, a, RG.d, RG.k, 2.4, function () { g.beginPath(); g.arc(-5, 0, 24, 0, PI * 2); });
  solid(g, a, RG.r, RG.k, 2.6, function () { g.beginPath(); g.arc(0, 0, 24, 0, PI * 2); });
  solid(g, a, '#8a909c', RG.k, 1.8, function () { g.beginPath(); g.arc(0, 0, 17, 0, PI * 2); });
  solid(g, a, RG.r, RG.k, 1.6, function () { g.beginPath(); g.arc(0, 0, 11, 0, PI * 2); });
  solid(g, a, RG.d, RG.k, 1.4, function () { g.beginPath(); g.arc(0, 0, 5, 0, PI * 2); });
  al(g, a); g.strokeStyle = RG.l; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 21, -2.6, -1.7); g.stroke(); g.beginPath(); g.arc(0, 0, 14, -2.5, -1.9); g.stroke(); g.restore();
}
X.kind('redg_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 방패가 앞장서 줄을 밀고 나간다: 흙먼지 · 부딪는 큰 고리. plant 면 끝에서 땅에 박혀 우뚝 선다
  var L = p.len, k = out(u01(f / 0.4)), a = f < 0.75 ? 1 : (1 - f) / 0.25, ca = Math.cos(p.a), sa = Math.sin(p.a), d = ca < 0 ? -1 : 1, s0 = p.s0, s1 = p.s1, s = s0 + (s1 - s0) * k, px = x + ca * L * s, py = y + sa * L * s, i, S = p.sz, bob = V.calmN ? 0 : sin(time * 30) * 1.2;
  if (p.plant) a = f < 0.85 ? 1 : (1 - f) / 0.15;
  for (i = 0; i < 6; i++) { var s2 = s - i * 0.06; if (s2 <= s0) continue; al(g, a * (0.5 - i * 0.07)); g.fillStyle = RG.u; g.beginPath(); g.arc(x + ca * L * s2 - d * 8, y + sa * L * s2 + 6 - i, 5 + i * 2, 0, PI * 2); g.fill(); }
  var pl = p.plant ? out(u01((f - 0.45) / 0.15)) : 0;
  g.save(); g.translate(px, py - 14 * S + bob * (1 - pl) + 8 * S * pl); g.scale(S, S); rshield(g, a, 0.55 + 0.45 * pl); g.restore();
  if (pl > 0) { al(g, a); g.strokeStyle = RG.k; g.lineWidth = 2; g.beginPath(); for (i = 0; i < 5; i++) { var an = PI * 0.1 + i * PI * 0.2; g.moveTo(px, py + 8); g.lineTo(px + cos(an) * 26 * S * pl, py + 8 + sin(an) * 9 * S * pl); } g.stroke(); }
  var q = u01((f - 0.35) / 0.45); if (q > 0 && q < 1) { al(g, a * (1 - q)); g.strokeStyle = RG.l; g.lineWidth = 4 - 2 * q; g.beginPath(); g.ellipse(px + d * 10, py - 14 * S, 14 + 30 * q * S, 22 + 26 * q * S, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function redg(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.redgx, desc: '몸통으로 세 번 밀어붙여 직선 4칸에 모두 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.redg, desc: '직선 4칸을 배로 두 번 밀고 달려 모두 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' });
  var B = S.beats || [0.3], len = (S.len || 4) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'redg', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, c.ang]; c.dim(last(B) + 0.6).castPose(RG.r).sfx('shout').light(c.ux, c.uy, 24, RG.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 5); },
    beat: function (c, i, L) {
      var o = c.o, n = B.length, s0 = i / n * 0.75, s1 = (i + 1) / n * 0.75 + 0.1; c.fx('redg_charge', { x: o[0], y: o[1], a: o[2], len: len, s0: s0, s1: s1, plant: L, sz: big ? 1.25 : 1.1, dur: L ? 1.1 : 0.5 }); if (!c.calm) c.lunge(c.dx, c.dy);
      c.boom(L ? 'slam' : 'punch').shake(L ? (big ? 0.42 : 0.3) : 0.16).stop(L ? 0.05 : 0.02).light(c.cx, c.cy, 40, RG.l, 0.6, 0.25); if (L && big) c.wash(RG.d, 0.08, 0.4);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.2, [RG.u, RG.l, RG.r], c.lite ? 3 : 5, { spd: 60, up: 40, life: 0.45, grav: 140 }); }, 8);
    } });
}
U.km.redg = 1.06; U.km.redgx = 1.1;
redg('w_redg', false); redg('w_redg_x', true);

// ───────── 캐시 랭 · 갑자기 커진다 ─────────
//   작은 사람이 보랏빛 빛줄을 그리며 달리다가, 줄 끝에서 커진 운동화가 옆으로 크게 걷어찬다 (커지는 고리). 운동화
var CS = { k: '#1a1028', p: '#c84aa8', l: '#ffb0e0', w: '#f4f4f8', s: '#8a8aa0', g: '#ffd24a' };
X.kind('cassie_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var L = p.len, h = p.hit, k = out(u01(f / (h * 0.7))), gr = u01((f - h * 0.55) / (h * 0.3)), sw = u01((f - h * 0.8) / (h * 0.3)), a = f < 0.75 ? 1 : (1 - f) / 0.25, d = Math.cos(p.a) < 0 ? -1 : 1, ex = x + Math.cos(p.a) * L * 0.5, ey = y + Math.sin(p.a) * L * 0.5, i, S = (0.3 + 1.0 * out(gr)) * p.sz;
  al(g, a * (1 - gr)); g.strokeStyle = CS.p; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (ex - x) * k, y + (ey - y) * k); g.stroke(); g.fillStyle = CS.l; g.beginPath(); g.arc(x + (ex - x) * k, y - 6 + (ey - y) * k, 3, 0, PI * 2); g.fill();
  for (i = 0; i < 3; i++) { var q = u01((f - h * 0.55 - i * 0.05) / 0.3); if (q <= 0 || q >= 1) continue; al(g, (1 - q) * a); g.strokeStyle = i % 2 ? CS.l : CS.p; g.lineWidth = 3; g.beginPath(); g.ellipse(ex, ey - 10, 10 + 40 * q, 6 + 26 * q, 0, 0, PI * 2); g.stroke(); }
  if (gr > 0) { g.save(); g.translate(ex - d * 30 * S * (1 - sw) + d * 30 * S * sw, ey - 10); g.scale(d * S, S); g.rotate(-0.5 + 0.9 * out(sw));
    solid(g, a, CS.w, CS.k, 2.4, function () { g.beginPath(); g.moveTo(-26, -12); g.lineTo(-6, -14); g.quadraticCurveTo(10, -12, 22, -4); g.quadraticCurveTo(30, 0, 28, 6); g.lineTo(-26, 6); g.closePath(); });
    solid(g, a, CS.p, CS.k, 2, function () { g.beginPath(); g.moveTo(-26, 6); g.lineTo(28, 6); g.lineTo(27, 11); g.lineTo(-26, 11); g.closePath(); });
    al(g, a); g.strokeStyle = CS.k; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i < 4; i++) { g.moveTo(-4 + i * 5, -12); g.lineTo(2 + i * 5, -4); } g.stroke(); g.fillStyle = CS.p; g.fillRect(-24, -10, 10, 3); g.fillStyle = CS.k; g.fillRect(-26, -30, 14, 20);
    g.restore(); }
  al(g, 1);
} });
function cassie(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.5 : 0.42);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'cassie', own: 1,
    cast: function (c) { con(c); c.dim(B[0] + 0.6).castPose(CS.p).sfx('swoosh').light(c.ux, c.uy, 22, CS.l, 0.5, B[0]); c.fx('cassie_kick', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.3 : 1.1, hit: B[0] / (B[0] + 0.45), dur: B[0] + 0.45 }); c.at(B[0] * 0.6, function () { c.sfx('swell'); }); },
    beat: function (c) {
      c.boom(big ? 'quakeHit' : 'slam').shake(big ? 0.45 : 0.3).stop(big ? 0.06 : 0.04).light(c.cx, c.cy, 44, CS.l, 0.6, 0.25); if (big) c.wash(CS.k, 0.08, 0.4);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [CS.p, CS.l, CS.w], c.lite ? 3 : 6, { spd: 80, up: 30, life: 0.4 }); }, 8);
    } });
}
cassie('w_cassie', false); cassie('w_cassie_x', true);

// ───────── 존 워커 · 도는 방패 ─────────
//   둥근 방패(겹 테, 가운데 은빛 · 문양 없음)를 던지면 돌며 줄을 쓸고 되돌아와 손에 붙는다. 보호막이 반짝인다. 방패
var JW2 = { k: '#14182a', b: '#2a4a8a', r: '#c8322c', s: '#d8dce8', w: '#f4f6ff' };
function shieldDisc(g, a, sq, spin) {      // 비스듬히 본 둥근 방패 (sq: 납작한 정도)
  g.save(); g.scale(1, sq); g.rotate(spin);
  solid(g, a, JW2.r, JW2.k, 2.4, function () { g.beginPath(); g.arc(0, 0, 16, 0, PI * 2); });
  solid(g, a, JW2.s, JW2.k, 1.6, function () { g.beginPath(); g.arc(0, 0, 11.5, 0, PI * 2); });
  solid(g, a, JW2.b, JW2.k, 1.4, function () { g.beginPath(); g.arc(0, 0, 7, 0, PI * 2); });
  al(g, a); g.fillStyle = JW2.w; g.fillRect(-10, -9, 6, 2); g.restore();
}
X.kind('walker_throw', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 던져서 줄 끝까지 → 돌아온다 (h 에 끝에 닿는다)
  var L = p.len, h = p.hit, s = f < h ? out(f / h) : 1 - out(u01((f - h) / (1 - h - 0.1))), a = f < 0.9 ? 1 : (1 - f) / 0.1, i, px = x + Math.cos(p.a) * L * s, py = y - 10 + Math.sin(p.a) * L * s - sin(PI * s) * 6, sp = time * 30;
  for (i = 1; i < 5; i++) { var s2 = max(0, s - i * 0.05 * (f < h ? 1 : -1)); al(g, a * (0.3 - i * 0.05)); g.fillStyle = JW2.s; g.beginPath(); g.ellipse(x + Math.cos(p.a) * L * s2, y - 10 + Math.sin(p.a) * L * s2, 14, 6, 0, 0, PI * 2); g.fill(); }
  g.save(); g.translate(px, py); g.scale(p.sz, p.sz); shieldDisc(g, a, 0.45, sp); g.restore();
  al(g, 1);
} });
X.kind('walker_guard', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 내 둘레에 반짝이는 보호막
  var t = U.follow(V, p), q = out(u01(f / 0.3)), a = (f < 0.7 ? 1 : (1 - f) / 0.3) * 0.7;
  al(g, a * 0.25); g.fillStyle = JW2.b; g.beginPath(); g.arc(t[0], t[1] - 8, 15 * q, 0, PI * 2); g.fill(); al(g, a); g.strokeStyle = JW2.w; g.lineWidth = 1.8; g.stroke(); al(g, 1);
} });
function walker(sid, big) {
  if (!DS.SKILLS[sid]) return; wait(sid, big ? 0.46 : 0.4);
  var S = DS.SKILLS[sid], B = S.beats || [0.3], len = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'walker', own: 1,
    cast: function (c) { con(c); c.dim(B[0] + 0.7).castPose(JW2.s).sfx('whirl').light(c.ux, c.uy, 22, JW2.s, 0.5, B[0]); if (!c.calm) c.pose('back', 0.2, 4); c.fx('walker_throw', { x: c.ux, y: c.uy, a: c.ang, len: len, sz: big ? 1.4 : 1.2, hit: B[0] / (B[0] + 0.6), dur: B[0] + 0.6 }); },
    beat: function (c) {
      c.boom('shieldSlam').shake(big ? 0.38 : 0.26).stop(big ? 0.05 : 0.03).light(c.cx, c.cy, 40, JW2.s, 0.6, 0.25); c.fx('walker_guard', { x: c.ux, y: c.uy, tid: c.u && c.u.id, lx: c.ux, ly: c.uy, dur: 0.9 });
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [JW2.s, JW2.r, JW2.w], c.lite ? 3 : 5, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
walker('w_walker', false); walker('w_walker_x', true);

// ───────── 호아킨 토레스 · 작은 정찰기 ─────────
//   좌우가 똑같은 쇠 날개 새 모양 정찰기(화면 1/3)가 날개를 기울이며 원을 그리고, 박자마다 붉은 빛 네 줄을 한꺼번에. 각성은 둘. 정찰기
var JQ = { k: '#1a1e2a', s: '#9aa4b8', r: '#ff3a3a', w: '#f4f8ff', b: '#5ab0ff' };
function drone(g, a) {      // 위에서 본 쇠 날개 새 (앞이 +x · 좌우가 똑같다): 가운데 몸통 · 뒤로 젖힌 날개 둘 · 붉은 눈 하나
  solid(g, a, JQ.s, JQ.k, 1.8, function () { g.beginPath(); g.moveTo(14, 0); g.lineTo(4, -4); g.lineTo(-6, -16); g.lineTo(-14, -18); g.lineTo(-8, -6); g.lineTo(-14, -3); g.lineTo(-16, 0); g.lineTo(-14, 3); g.lineTo(-8, 6); g.lineTo(-14, 18); g.lineTo(-6, 16); g.lineTo(4, 4); g.closePath(); });
  al(g, a); g.strokeStyle = JQ.k; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -4); g.lineTo(-8, -14); g.moveTo(0, 4); g.lineTo(-8, 14); g.moveTo(10, 0); g.lineTo(-12, 0); g.stroke(); g.fillStyle = JQ.w; g.fillRect(-4, -12, 5, 1.2); g.fillRect(-4, 10.8, 5, 1.2);
  g.fillStyle = JQ.r; g.beginPath(); g.arc(7, 0, 2.4, 0, PI * 2); g.fill(); g.fillStyle = W; g.fillRect(6.6, -0.8, 1.2, 1.2);
}
X.kind('joaquin_drone', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 과녁 위로 날아와 날개를 기울이며 원을 그리고, 박자마다 붉은 빛 네 줄을 한꺼번에
  var P = p.pts || [], el = f * p.dur, a = f < 0.88 ? 1 : (1 - f) / 0.12, R = 34, arr = out(u01(el / 0.14)), i, j, S = p.sz;
  var an = p.ph + el * 7, cx = p.cx + cos(an) * R, cy = p.cy - 30 + sin(an) * R * 0.45, px = x + (cx - x) * arr, py = y - 20 + (cy - y + 20) * arr, hd = an + PI / 2;
  frame(g, px, py, hd, function () { g.scale(S, S * (0.8 + 0.2 * cos(an))); drone(g, a); });
  for (j = 0; j < p.bt.length; j++) { var q = (el - p.bt[j]) / 0.16; if (q < 0 || q > 1) continue;
    g.beginPath(); P.forEach(function (e) { g.moveTo(px, py); g.lineTo(e[0], e[1] - 8); }); al(g, a * (1 - q)); g.strokeStyle = JQ.r; g.lineWidth = 4; g.stroke(); g.strokeStyle = W; g.lineWidth = 1.4; g.stroke();
    P.forEach(function (e) { tri(g, burstT(e[0], e[1] - 8, 8, 2, 11 * (1 - q * 0.4), 1, 0), JQ.w); }); }
  al(g, 1);
} });
function joaquin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.joaquinx, desc: '정찰기 둘이 엇갈려 날며 적 넷을 세 번 쏘아 모두 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.joaquin, desc: '작은 정찰기로 적 넷을 두 번 쏘아 모두 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'joaquin', own: 1,
    cast: function (c) { con(c); c.dim(last(B) + 0.6).castPose(JQ.b).sfx('leap').light(c.ux, c.uy, 22, JQ.b, 0.4, B[0]); var P = []; c.hits(function (tx, ty) { P.push([tx * 16 + 8, ty * 16 + 4]); }, 4); if (!P.length) P.push([c.cx * 16 + 8, c.cy * 16 + 4]); c.fx('joaquin_drone', { x: c.ux, y: c.uy, cx: c.cx * 16 + 8, cy: c.cy * 16 + 4, pts: P, bt: B, ph: 0, sz: big ? 2.1 : 1.8, dur: last(B) + 0.35 }); if (big) c.fx('joaquin_drone', { x: c.ux, y: c.uy, cx: c.cx * 16 + 8, cy: c.cy * 16 + 4, pts: P, bt: B, ph: PI, sz: 1.5, dur: last(B) + 0.35 }); },
    beat: function (c, i, L) {
      c.sfx(L ? 'zap' : 'arrow').shake(L ? 0.22 : 0.1).light(c.cx, c.cy, 30, JQ.r, 0.4, 0.2);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.4, [JQ.r, JQ.w, JQ.s], c.lite ? 2 : 4, { spd: 60, up: 20, life: 0.35 }); }, 4);
    } });
}
U.km.joaquin = 1.12; U.km.joaquinx = 1.18;
joaquin('w_joaquin', false); joaquin('w_joaquin_x', true);

// ───────── 네이모라 · 물의 창 ─────────
//   물의 창이 포물선으로 날아가 엔진의 낙하 순간(0.5초)에 꽂히고, 그 자리에서 좌우로 갈라져 말리는 파도 둘이 솟았다가 안쪽으로 덮친다 (거품). 물
var NA = { b: '#2a8ad8', d: '#0a3a6a', l: '#a8e8ff', w: '#f0fbff', k: '#08284a', g: '#3ac8a0' };
// 끝이 말리는 파도 (앞이 +x · 밑 가운데가 원점): H 높이, cr 만큼 물마루가 앞으로 말린다
function curl(g, a, H, cr, ph) {
  var lipX = 22 + 14 * cr, lipY = -H * (0.86 - 0.42 * cr), i;
  g.beginPath(); g.moveTo(-50, 0); g.quadraticCurveTo(-22, -H * 0.15, -6, -H * 0.8); g.quadraticCurveTo(0, -H * 1.02, 10, -H * 0.95); g.quadraticCurveTo(lipX + 10, -H * 0.9, lipX, lipY); g.quadraticCurveTo(lipX - 7, lipY + 9, lipX - 14, lipY + 4); g.quadraticCurveTo(lipX - 9, lipY - 5, lipX - 19, lipY - 2); g.quadraticCurveTo(0, -H * 0.5, 10, 0); g.closePath();
  al(g, a); g.fillStyle = NA.b; g.fill(); g.strokeStyle = NA.k; g.lineWidth = 2.4; g.stroke();
  g.strokeStyle = NA.l; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-36, -4); g.quadraticCurveTo(-16, -H * 0.2, -8, -H * 0.6); g.stroke();
  var P = []; for (i = 0; i < 6; i++) { var u = i / 5; P.push([-6 + (lipX + 6) * u + sin(i + ph) * 1.4, -H * (0.82 + 0.16 * sin(PI * u)) + (lipY + H * 0.9) * u * u]); } for (i = 0; i < 5; i++) P.push([-44 + i * 12, -1]);
  g.fillStyle = NA.w; foam(g, P, 3.6);
}
X.kind('namora_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물의 창이 날아가 꽂히고 (p.hit), 그 자리에서 좌우로 갈라진 파도 둘이 솟았다가 안쪽으로 덮친다
  var h = p.hit, k = u01(f / h), b = u01((f - h) / (1 - h)), S = p.big ? 1.15 : 1, i;
  if (k < 1) { var sx = x, sy = y - 18, px = sx + (p.tx - sx) * k, py = sy + (p.ty - 8 - sy) * k - sin(PI * k) * 46, an = Math.atan2((p.ty - 8 - sy) - cos(PI * k) * PI * 46, p.tx - sx);
    frame(g, px, py, an, function () { g.scale(S, S); solid(g, 1, NA.b, NA.k, 2, function () { g.beginPath(); g.moveTo(-30, -2); g.quadraticCurveTo(-10, -4, 8, -3); g.lineTo(20, 0); g.lineTo(8, 3); g.quadraticCurveTo(-10, 4, -30, 2); g.closePath(); }); al(g, 1); g.fillStyle = NA.w; g.fillRect(-20, -1, 24, 1.2); }); al(g, 1); return; }
  var up = sin(PI * min(1, b * 1.25)), H = 46 * S * max(0, up), cr = u01((b - 0.25) / 0.45), sp = 30 + 18 * (1 - cr), a = b < 0.8 ? 1 : (1 - b) / 0.2, cx = p.tx, cy = p.ty + 6;
  for (i = -1; i < 2; i += 2) { if (H < 1) continue; g.save(); g.translate(cx + i * sp * S, cy); g.scale(-i * S, 1); curl(g, a, H, cr, time * 8); g.restore(); }
  var q = out(b / 0.4); al(g, a * 0.7); g.strokeStyle = NA.l; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, 30 * q * S, 11 * q * S, 0, 0, PI * 2); g.stroke();
  if (cr > 0.6) { g.fillStyle = NA.w; al(g, a); var F = []; for (i = 0; i < 8; i++) F.push([cx + (hs(i, 3) - 0.5) * 40 * S, cy - 6 - hs(i + 4, 3) * 20 * (cr - 0.6) * 2.5]); foam(g, F, 4); }
  al(g, 1);
} });
function namora(sid, big) {      // 엔진이 0.5초 뒤에 떨어뜨린다 (fall)
  var S = DS.SKILLS[sid]; if (!S) return;
  var T0 = S.fall ? S.fall.delay : 0.3;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'namora', own: 1,
    cast: function (c) { var D = T0 + 0.8; con(c); c.dim(D).castPose(NA.l).sfx('water').light(c.cx, c.cy, 30, NA.l, 0.4, T0); if (!c.calm) c.pose('back', 0.2, 4); c.fx('namora_spear', { x: c.ux, y: c.uy, tx: c.cx * 16 + 8, ty: c.cy * 16 + 4, big: big, hit: T0 / D, dur: D }); },
    beat: function (c) {
      c.boom('water').shake(big ? 0.4 : 0.28).stop(big ? 0.05 : 0.03).light(c.cx, c.cy, 44, NA.l, 0.6, 0.3); if (big) c.wash(NA.d, 0.08, 0.6);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [NA.l, NA.w, NA.b], c.lite ? 3 : 6, { spd: 50, up: 70, life: 0.55, grav: 170 }); }, 8);
    } });
}
namora('w_namora', false); namora('w_namora_x', true);

// ───────── 음바쿠 · 호통과 봉 ─────────
//   몸은 그리지 않는다: 쓴 이 뒤로 흰 눈 덮인 산봉우리 셋이 솟고, 봉이 땅을 내리찍을 때마다 산에서 눈사태가 쏟아져 적을 덮는다. 포효는 겹겹의 큰 고리로만. 산
var MB = { k: '#140e0a', d: '#2a2420', s: '#4a403a', l: '#8a7a6a', w: '#6a4a2a', W: '#c89a5a', u: '#b8a088', y: '#fff0c0' };
X.kind('mbaku_peaks', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 뒤로 솟는 흰 눈 덮인 산봉우리 셋 · 포효는 겹겹의 큰 고리로만
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.75, d = p.dr, bx = x - d * 6, by = y - 4, S = p.sz, i;
  [[-30, 54, 30], [26, 48, 28], [-2, 72, 34]].forEach(function (m) { var hx = bx + m[0] * S, H = m[1] * S * up, w = m[2] * S;
    solid(g, a, '#5a6a7a', '#1a2028', 2.2, function () { g.beginPath(); g.moveTo(hx - w, by); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w, by); g.closePath(); });
    solid(g, a, '#f4f8fc', '#1a2028', 1.6, function () { g.beginPath(); g.moveTo(hx - w * 0.38, by - H * 0.62); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w * 0.42, by - H * 0.6); g.lineTo(hx + w * 0.16, by - H * 0.68); g.lineTo(hx - w * 0.04, by - H * 0.58); g.lineTo(hx - w * 0.2, by - H * 0.68); g.closePath(); }); });
  for (i = 0; i < p.rt.length; i++) for (var j = 0; j < 3; j++) { var q = (f * p.dur - p.rt[i] - j * 0.08) / 0.5; if (q <= 0 || q >= 1) continue; al(g, (1 - q) * a); g.strokeStyle = j % 2 ? MB.y : '#e8eef4'; g.lineWidth = 5 - j * 1.4; g.beginPath(); g.ellipse(x, y - 10, 16 + 60 * q, 9 + 30 * q, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('mbaku_avalanche', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 산에서 쏟아져 내린 눈사태가 맞은 이를 덮는다 (둥근 눈덩이 무리)
  var t = U.follow(V, p), k = out(u01(f / 0.45)), a = f < 0.6 ? 1 : (1 - f) / 0.4, sx = p.ox, sy = p.oy - 40, i, F = [];
  for (i = 0; i < (p.lean ? 5 : 8); i++) { var s = u01(k * 1.25 - i * 0.03), px = sx + (t[0] - sx) * s + (hs(i, p.sd) - 0.5) * 18 * s, py = sy + (t[1] - sy) * s - sin(PI * s) * 10 + (hs(i + 4, p.sd) - 0.5) * 10; F.push([px, py]); }
  al(g, a); g.fillStyle = '#8a9aaa'; foam(g, F.map(function (v) { return [v[0] + 1.5, v[1] + 2]; }), 4.4); g.fillStyle = '#f4f8fc'; foam(g, F, 4);
  if (k > 0.8) { al(g, a); g.fillStyle = '#f4f8fc'; var Q = []; for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2; Q.push([t[0] + cos(an) * 14, t[1] - 2 + sin(an) * 6]); } foam(g, Q, 3.6); }
  al(g, 1);
} });
function mbaku(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.mbakux, desc: '두 번 포효하고 나무 봉을 크게 내리쳐 둘레 2칸 적에게 모두 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.mbaku, desc: '짖듯이 호통을 치고 봉을 내리쳐 둘레 2칸 적에게 모두 220%. 두 칸 밀어내고 게이지를 30 깎는다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mbaku', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.7).castPose(MB.l).sfx('shout'); c.fx('mbaku_peaks', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.15 : 1, rt: B.map(function (v) { return v - 0.25; }), dur: last(B) + 0.6 }); B.forEach(function (v) { c.at(max(0, v - 0.25), function () { c.fx('mbaku_staff', { x: c.o[0], y: c.o[1], dr: c.o[2], sz: big ? 1.3 : 1.1, dur: 0.9 }); }); }); },
    beat: function (c, i, L) {
      var o = c.o;
      var k = 0; c.hits(function (tx, ty, n, w) { if (k++ < (c.lite ? 3 : 6)) c.fx('mbaku_avalanche', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: (o[0] - o[2] * 2) * 16 + 8, oy: o[1] * 16 + 4, lean: c.lite, dur: 0.8 }); }, 8);
      if (!L) c.boom('slam').shake(0.2).light(o[0], o[1] - 2, 30, MB.y, 0.4, 0.2);
      else { c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.06 : 0.04).light(o[0], o[1], 44, MB.y, 0.6, 0.3); c.fx('crack', { x: o[0] + o[2] * 1.1, y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: MB.k, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [MB.u, MB.W, MB.l], c.lite ? 3 : 5, { spd: 50, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.mbaku = 1.1; U.km.mbakux = 1.16;
mbaku('w_mbaku', false); mbaku('w_mbaku_x', true);

// ───────── 케이트 비숍 · 갖가지 화살촉 ─────────
//   보랏빛 화살 넷이 적마다 꽂히면 촉마다 다른 것이 터진다: 그물 · 연기 · 불꽃별 · 흰 거품. 각성의 마지막은 다 함께 크게 터진다. 화살촉
var KB = { k: '#1a1028', p: '#8a4ad8', l: '#d8c0ff', w: '#f4f0ff', o: '#ff9a3a', g: '#8a8a9a', y: '#ffe08a' };
X.kind('kate_trick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), k = out(u01(f / 0.25)), b = u01((f - 0.25) / 0.75), sx = x, sy = y - 12, dx = t[0] - sx, dy = t[1] - 10 - sy, ax = sx + dx * k, ay = sy + dy * k - sin(PI * k) * 14, i, ty = p.ty2 % 4, S = p.sz, q = out(b / 0.4), a = b < 0.5 ? 1 : (1 - b) * 2;
  frame(g, ax, ay, Math.atan2(dy, dx), function () { g.scale(1.25, 1.25); arrow(g, 1 - b * 0.8, 1, KB.p); });
  if (b <= 0) return;
  var cx = t[0], cy = t[1] - 10; al(g, a);
  if (ty === 0) { g.strokeStyle = KB.w; g.lineWidth = 1.4; g.beginPath(); for (i = -2; i <= 2; i++) { g.moveTo(cx + i * 6 * q * S, cy - 16 * q * S); g.lineTo(cx + i * 6 * q * S, cy + 16 * q * S); g.moveTo(cx - 16 * q * S, cy + i * 6 * q * S); g.lineTo(cx + 16 * q * S, cy + i * 6 * q * S); } g.stroke(); g.strokeStyle = KB.p; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, 17 * q * S, 0, PI * 2); g.stroke(); }
  else if (ty === 1) { for (i = 0; i < 5; i++) { var an = i / 5 * PI * 2; g.save(); g.translate(cx + cos(an) * 8 * q * S, cy + sin(an) * 5 * q * S - b * 6); solid(g, a * 0.8, KB.g, KB.k, 1.2, function () { blob(g, 7 * q * S, 3 + i, i); }); g.restore(); } }
  else if (ty === 2) { tri(g, burstT(cx, cy, 10, 3, 20 * q * S, 1, 0.2), KB.o); tri(g, burstT(cx, cy, 10, 2, 11 * q * S, 1, 0.5), KB.y); }
  else { g.fillStyle = KB.w; var P = []; for (i = 0; i < 7; i++) { var a2 = i / 7 * PI * 2; P.push([cx + cos(a2) * 12 * q * S, cy + sin(a2) * 9 * q * S]); } foam(g, P, 5 * S); g.strokeStyle = KB.l; g.lineWidth = 1.4; g.beginPath(); g.arc(cx, cy, 15 * q * S, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
function kate(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.katex, desc: '갖가지 촉의 화살을 쏘고 마지막에 다 함께 터뜨려 적 넷에게 모두 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kate, desc: '이름표 붙은 화살 넷을 두 번 쏘아 적 넷에게 모두 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 뭐가 터질지는 쏴 봐야 안다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'kate', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(KB.p).sfx('arrow').light(c.ux, c.uy, 22, KB.l, 0.4, B[0]); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      c.hits(function (tx, ty, n, w) { c.fx('kate_trick', { x: o[0], y: o[1], tid: w && w.id, lx: tx, ly: ty, ty2: n + i, sz: fin ? 1.5 : 1, dur: 0.7, d: n * 0.03 }); c.burst(tx, ty - 0.4, [KB.p, KB.l, KB.w], c.lite ? 2 : 3, { spd: 50, up: 20, life: 0.35 }); }, 4);
      c.sfx(fin ? 'boom' : 'arrow').shake(L ? 0.24 : 0.1).light(c.cx, c.cy, 30, KB.l, 0.4, 0.2); if (fin) c.stop(0.04);
    } });
}
U.km.kate = 1.16; U.km.katex = 1.24;
kate('w_kate', false); kate('w_kate_x', true);

// ───────── 옐레나 · 전기 침 ─────────
//   손목에서 쏜 작은 침이 과녁에 꽂히면 푸른 전기가 지지직 감기고 굳힌다. 각성은 두 번째 침과 함께 크게 터지고 나는 자리를 옮긴다. 전기
var YL = { k: '#0a1428', b: '#5ab0ff', w: '#f0faff', y: '#ffe08a', s: '#c8ccd8' };
X.kind('yelena_sting', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = U.follow(V, p), h = p.hit, k = u01(f / h), b = u01((f - h) / (1 - h)), sx = x, sy = y - 12, cx = t[0], cy = t[1] - 10, i, j, fl = V.calmN ? 0 : Math.floor(time * 24), S = p.sz;
  if (k < 1) { var px = sx + (cx - sx) * k, py = sy + (cy - sy) * k; al(g, 0.6); g.strokeStyle = YL.b; g.lineWidth = 1.4; g.beginPath(); g.moveTo(px - (cx - sx) * 0.15, py - (cy - sy) * 0.15); g.lineTo(px, py); g.stroke(); frame(g, px, py, Math.atan2(cy - sy, cx - sx), function () { fp(g, [-8, -1.6, 4, -1, 8, 0, 4, 1, -8, 1.6], YL.s); g.fillStyle = YL.b; g.fillRect(-8, -1.6, 3, 3.2); }); al(g, 1); return; }
  var a = b < 0.6 ? 1 : (1 - b) / 0.4, R = 22 * S;
  al(g, a * 0.25); g.fillStyle = YL.b; g.beginPath(); g.arc(cx, cy, R * 0.8, 0, PI * 2); g.fill();
  g.beginPath(); for (i = 0; i < 6; i++) { var an = hs(i + fl, 3) * PI * 2; g.moveTo(cx, cy); for (j = 1; j <= 4; j++) g.lineTo(cx + cos(an + (hs(j + i + fl, 5) - 0.5) * 1.2) * R * j / 4, cy + sin(an + (hs(j * 2 + i, fl) - 0.5) * 1.2) * R * j / 4 * 0.8); }
  al(g, a); g.strokeStyle = YL.b; g.lineWidth = 3; g.stroke(); g.strokeStyle = YL.w; g.lineWidth = 1.2; g.stroke();
  if (b < 0.3) { tri(g, burstT(cx, cy, 8, 3, 14 * S * out(b / 0.3), 1, 0.2), YL.w); }
  al(g, 1);
} });
function yelena(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.8], w: [0.4, 0.6], k: U.km.yelenax, desc: '찌릿한 침을 두 번 쏘아 5칸 안의 적 하나에게 모두 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'yelena', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy]; c.dim(last(B) + 0.6).castPose(YL.b).sfx('charge').light(c.ux, c.uy, 22, YL.b, 0.4, B[0]); var id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null; c.fx('yelena_sting', { x: c.ux, y: c.uy, tid: id, lx: q ? q[0] : c.cx, ly: q ? q[1] : c.cy, sz: 1, hit: (B[0] - 0.02) / (B[0] + 0.45), dur: B[0] + 0.45, d: -0.0 }); },
    beat: function (c, i, L) {
      var o = c.o, id = c.ids && c.ids[0], q = id != null ? c.pos(id) : null, tx = q ? q[0] : c.cx, ty = q ? q[1] : c.cy;
      if (!L) c.at(0.04, function () { var gap = B[i + 1] - B[i] - 0.04; c.fx('yelena_sting', { x: o[0], y: o[1], tid: id, lx: tx, ly: ty, sz: 1.6, hit: gap / (gap + 0.5), dur: gap + 0.5 }); });
      c.boom(L ? 'thunder' : 'zap').shake(L ? (big ? 0.36 : 0.24) : 0.14).stop(L ? 0.05 : 0.02).light(tx, ty, 36, YL.b, 0.7, 0.25); if (L && big) c.wash(YL.k, 0.08, 0.4);
      c.hits(function (x2, y2) { c.burst(x2, y2 - 0.4, [YL.b, YL.w, YL.y], c.lite ? 3 : 6, { spd: 70, up: 30, life: 0.4 }); }, 8);
    } });
}
U.km.yelenax = 1.03;
yelena('w_yelena', false); yelena('w_yelena_x', true);

// ───────── 아투마 · 큰 무기와 고래 ─────────
//   양날 큰 무기가 물살을 끌며 한 바퀴 크게 휘돌고, 둘레에 끝이 말리는 물결이 인다. 각성의 마지막은 고래가 물 위로 솟구쳤다가 내려앉는다. 고래
var AT = { k: '#081a2a', b: '#2a8ad8', l: '#a8e8ff', w: '#f0fbff', s: '#8a96aa', m: '#3a4a5a', d: '#1a3a5a', g: '#ffd24a' };
X.kind('attuma_spin', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 한 바퀴 휘도는 양날 무기와 물살 띠, 둘레의 말리는 물결
  var k = out(u01(f / 0.45)), a = f < 0.65 ? 1 : (1 - f) / 0.35, R = p.r, an = -PI / 2 + k * PI * 2 * p.dr, i, P = [];
  for (i = 0; i <= 16; i++) { var b2 = an - p.dr * i / 16 * PI * 1.4; P.push([x + cos(b2) * R * (0.9 - i * 0.02), y - 8 + sin(b2) * R * 0.45]); }
  al(g, a); g.lineCap = 'round'; g.strokeStyle = AT.k; g.lineWidth = 9; g.beginPath(); P.forEach(function (v, j) { g[j ? 'lineTo' : 'moveTo'](v[0], v[1]); }); g.stroke(); g.strokeStyle = AT.b; g.lineWidth = 6; g.stroke(); g.strokeStyle = AT.l; g.lineWidth = 1.6; g.stroke(); g.lineCap = 'butt';
  g.fillStyle = AT.w; foam(g, P.filter(function (v, j) { return j % 3 === 0; }), 3.6);
  frame(g, x, y - 8, an, function () { g.scale(0.7, 0.55);
    al(g, a); g.fillStyle = AT.k; g.fillRect(-R * 0.95, -2.4, R * 1.9, 4.8); g.fillStyle = AT.m; g.fillRect(-R * 0.95, -1.4, R * 1.9, 2.8);
    for (var s = -1; s < 2; s += 2) solid(g, a, AT.s, AT.k, 2, function () { g.beginPath(); g.moveTo(s * R * 0.7, -3); g.quadraticCurveTo(s * R * 0.85, -18, s * R * 1.1, -14); g.quadraticCurveTo(s * R * 1.02, 0, s * R * 1.1, 14); g.quadraticCurveTo(s * R * 0.85, 18, s * R * 0.7, 3); g.closePath(); }); });
  al(g, 1);
} });
X.kind('attuma_whale', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 물 위로 솟구쳤다 내려앉는 고래 (옆모습 · 짙은 윤곽) · 내려앉으면 말리는 물결과 거품
  var d = p.dr, k = f / 0.6, a = f < 0.85 ? 1 : (1 - f) / 0.15, S = p.sz, i;
  if (k < 1) { var px = x - d * 50 + d * 100 * k, py = y + 6 - sin(PI * k) * 60, an = -d * (PI / 2) * (1 - 2 * k) * 0.55;
    g.save(); g.translate(px, py); g.rotate(an); g.scale(d * S, S);
    solid(g, a, AT.d, AT.k, 2.4, function () { g.beginPath(); g.moveTo(30, -2); g.quadraticCurveTo(28, -14, 10, -15); g.quadraticCurveTo(-14, -14, -26, -4); g.lineTo(-38, -12); g.lineTo(-36, 0); g.lineTo(-38, 12); g.lineTo(-26, 4); g.quadraticCurveTo(-10, 12, 10, 11); g.quadraticCurveTo(28, 10, 30, -2); g.closePath(); });
    solid(g, a, AT.l, AT.k, 1.6, function () { g.beginPath(); g.moveTo(28, 3); g.quadraticCurveTo(10, 11, -14, 6); g.quadraticCurveTo(6, 6, 28, 3); g.closePath(); });
    solid(g, a, AT.d, AT.k, 1.6, function () { g.beginPath(); g.moveTo(6, 6); g.lineTo(-4, 16); g.lineTo(2, 6); g.closePath(); });
    al(g, a); g.fillStyle = AT.w; g.beginPath(); g.arc(18, -5, 2, 0, PI * 2); g.fill(); g.fillStyle = AT.k; g.beginPath(); g.arc(18.4, -5, 1, 0, PI * 2); g.fill();
    g.restore(); al(g, a * 0.7); g.fillStyle = AT.w; foam(g, [[px - d * 20, py + 14], [px - d * 30, py + 20], [px - d * 26, py + 8]], 3.4); }
  var b = u01((f - 0.55) / 0.45); if (b > 0) { var q = out(b / 0.5), P = []; for (i = 0; i < 12; i++) { var a2 = i / 12 * PI * 2; P.push([x + d * 50 + cos(a2) * 40 * q * S, y + 4 + sin(a2) * 16 * q * S - 16 * sin(PI * q) * (i % 2)]); } al(g, (1 - b) * a); g.strokeStyle = AT.b; g.lineWidth = 6; g.beginPath(); g.ellipse(x + d * 50, y + 4, 40 * q * S, 16 * q * S, 0, 0, PI * 2); g.stroke(); g.fillStyle = AT.w; foam(g, P, 4.2); }
  al(g, 1);
} });
function attuma(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.attumax, desc: '큰 무기를 두 번 휘돌리고 고래를 솟구쳐 내려앉혀 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.attuma, desc: '큰 무기를 두 번 휘돌리며 물살과 함께 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'attuma', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.7).castPose(AT.l).sfx('whirl').light(c.ux, c.uy, 30, AT.l, 0.5, B[0]); if (!c.calm) c.pose('back', B[0] - 0.04, 4); if (big) c.at(B[1] + 0.02, function () { c.fx('attuma_whale', { x: c.o[0], y: c.o[1], dr: c.o[2], sz: 1.25, dur: (B[2] - B[1]) / 0.55 + 0.1 }); }); },
    beat: function (c, i, L) {
      var o = c.o, fin = big && L;
      if (!fin) { c.fx('attuma_spin', { x: o[0], y: o[1], r: big ? 44 : 40, dr: i % 2 ? -o[2] : o[2], dur: 0.7 }); c.sfx('whirl'); }
      c.boom(L ? 'water' : 'wind').shake(L ? (big ? 0.45 : 0.3) : 0.16).stop(L ? 0.05 : 0.02).light(o[0], o[1], 46, AT.l, 0.6, 0.25); if (fin) c.wash(AT.d, 0.1, 0.6);
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [AT.l, AT.w, AT.b], c.lite ? 3 : 6, { spd: 50, up: 70, life: 0.55, grav: 170 }); }, 8);
    } });
}
U.km.attuma = 1.06; U.km.attumax = 1.1;
attuma('w_attuma', false); attuma('w_attuma_x', true);

})();
