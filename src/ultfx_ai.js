// 명품 필살기 (ai): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   만화와 웹툰에서 온 열 사람. 얼굴 대신 물건 · 그림자 · 움직임으로:
//   오션 마스터 = 삼지창과 땅을 덮는 큰 물결, 블랙 만타 = 줄 달린 작살과 투구의 붉은 두 눈, 엔도르시 = 신수를 두른 돌진과 큰 발차기 호, 밤 = 검은 신수의 바늘과 푸른 꽃잎,
//   쿤 = 빛나는 네모 등대 넷과 계산의 그물, 라크 = 큰 창의 돌진과 꿰뚫린 바위, 베르 = 어둠 속 두 눈과 투명한 날개, 큰 발톱 자국, 최종인 = 불로 빚은 창과 불기둥,
//   라이 = 붉게 번지는 핏빛 들판과 내리누르는 힘, 프랑켄슈타인 = 하늘에서 떨어지는 보랏빛 큰 창
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', K = '#14121a';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;
// 앞(+x)을 향한 주먹 하나: 번짐 · 테 · 살, 손가락 마디 셋
function fistPath(g, s) { g.beginPath(); g.moveTo(-5 * s, -5 * s); g.lineTo(3 * s, -6 * s); g.quadraticCurveTo(7.5 * s, -6 * s, 7.5 * s, -1.5 * s); g.lineTo(7.5 * s, 2.5 * s); g.quadraticCurveTo(7.5 * s, 6 * s, 3 * s, 6 * s); g.lineTo(-5 * s, 5 * s); g.closePath(); }
function fist(g, s, core, rim, a, glow) {
  if (glow) { g.globalAlpha = a * 0.3; g.fillStyle = glow; g.save(); g.scale(1.45, 1.45); fistPath(g, s); g.fill(); g.restore(); }
  g.globalAlpha = a; g.fillStyle = rim; g.save(); g.scale(1.16, 1.16); fistPath(g, s); g.fill(); g.restore();
  g.fillStyle = core; fistPath(g, s); g.fill();
  g.fillStyle = rim; g.fillRect(4.5 * s, -3 * s, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 0, 3 * s, 0.7 * s); g.fillRect(4.5 * s, 3 * s, 3 * s, 0.7 * s);
}
// 둥근 덩이 (네 굽이 곡선)
function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }
// 쓴 이에서 맞은 이까지: 틀의 각도와 거리
function aim(V, p, x, y) { var t = follow(V, p), dx = t[0] - x, dy = t[1] - y - 2; return { a: Math.atan2(dy, dx), D: max(10, Math.sqrt(dx * dx + dy * dy)), t: t }; }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 굵은 띠: 점들을 따라 두께가 w0 → w1 로 바뀌는 매끈한 띠. 어두운 테 · 몸빛 · 밝은 심의 세 겹 (ribbon 은 한 겹)
function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }
// 공용 늦은 터짐 표(wi_fx3 의 latecore · lateburst)는 이 사람들에게 얹지 않는다: 제 그림으로 그 순간을 그린다
function face(c) { var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); return en ? (ex / en < c.ux ? -1 : 1) : c.s0; }      // 제 몸에 거는 기술: 적이 많은 쪽을 본다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }

// ───────── 오션 마스터 · 삼지창을 치켜들었다 내리긋고 (준비) 줄을 따라 물기둥이 차례로 솟고 (몰아치기) 물이 가라앉은 뒤 (숨) 끝이 말린 큰 물결이 줄 전체를 덮으며 지나간다 (마지막) ─────────
var OM = { gold: '#e8b848', gdk: '#5a3a08', ghi: '#fff0b0', deep: '#0f3d6e', sea: '#2b87c8', sky: '#8fdcf0', foam: '#f4fdff' };
function trident(g, s) {      // 위(-y)로 선 삼지창: 금빛 자루 · 가지 셋과 미늘
  g.fillStyle = OM.gdk; g.fillRect(-1.4 * s, -8 * s, 2.8 * s, 34 * s); g.fillStyle = OM.gold; g.fillRect(-0.7 * s, -8 * s, 1.4 * s, 34 * s);
  [-1, 0, 1].forEach(function (k) { g.fillStyle = OM.gdk; poly(g, [[k * 6 * s - 1.4 * s, -8 * s], [k * 6 * s + 1.4 * s, -8 * s], [k * 6 * s + 1.2 * s, -20 * s - (k ? 0 : 4 * s)], [k * 6 * s, -24 * s - (k ? 0 : 4 * s)], [k * 6 * s - 1.2 * s, -20 * s - (k ? 0 : 4 * s)]]); g.fillStyle = OM.ghi; g.fillRect(k * 6 * s - 0.4 * s, -20 * s, 0.8 * s, 10 * s); });
  g.fillStyle = OM.gdk; g.beginPath(); g.moveTo(-7.4 * s, -8 * s); g.quadraticCurveTo(0, -3 * s, 7.4 * s, -8 * s); g.lineTo(7.4 * s, -6 * s); g.quadraticCurveTo(0, -0.6 * s, -7.4 * s, -6 * s); g.fill();
}
function curl(g, H, w, a) {      // 끝이 말려 부서지는 파도 (네 겹, +x 로 말린다)
  [[OM.foam, 1.08], [OM.sky, 0.98], [OM.sea, 0.84], [OM.deep, 0.5]].forEach(function (C) { var h = H * C[1]; g.globalAlpha = a; g.fillStyle = C[0]; g.beginPath(); g.moveTo(-10, 6); g.quadraticCurveTo(10, -h * 0.3, 22, -h * 0.76); g.quadraticCurveTo(32, -h * 1.18, 50, -h * 0.9); g.quadraticCurveTo(58, -h * 0.66, 51, -h * 0.42 + 2 * sin(w)); g.quadraticCurveTo(46, -h * 0.62, 40, -h * 0.5); g.quadraticCurveTo(52, -h * 0.1, 64, 6); g.closePath(); g.fill(); });
  g.fillStyle = OM.foam; for (var i = 0; i < 5; i++) { blob(g, 30 + i * 5.4, -H * (1.02 - Math.abs(i - 2) * 0.06) + sin(w + i) * 1.2, 3.4, 2.4); g.fill(); }
}
X.kind('orm_tide', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), s = c < -0.1 ? -1 : 1, i, sw = out(u01((f - 0.14) / 0.08)), fin = u01((f - 0.56) / 0.38), w = V.calmN ? 0 : f * 16;
  if (f < 0.4) { g.globalAlpha = a * (1 - u01((f - 0.3) / 0.1)); g.save(); g.translate(x + s * 6, y - 10); g.rotate(s * sw * 1.9); trident(g, p.big ? 1.3 : 1.2); g.restore(); }
  for (i = 0; i < 5; i++) { var q = u01((f - 0.2 - i * 0.04) / 0.3); if (q <= 0 || q >= 1) continue; var u = (i + 0.6) / 5.4 * p.len, px = x + c * u, py = y + 4 + sn * u, h = 40 * sin(PI * q) * (p.big ? 1.15 : 1);      // 차례로 솟는 물기둥
    [[OM.deep, 9], [OM.sea, 7], [OM.sky, 4], [OM.foam, 1.4]].forEach(function (k) { g.globalAlpha = a; g.fillStyle = k[0]; g.beginPath(); g.moveTo(px - k[1], py); g.quadraticCurveTo(px - k[1] * 0.8, py - h * 0.6, px + sin(q * 9) * 2, py - h); g.quadraticCurveTo(px + k[1] * 0.8, py - h * 0.6, px + k[1], py); g.closePath(); g.fill(); });
    g.fillStyle = OM.foam; blob(g, px, py - h, 5, 3); g.fill(); blob(g, px, py + 1, 11, 3); g.fill(); }
  if (fin > 0) { var fr = out(fin) * (p.len + 30), fa = 1 - u01((fin - 0.8) / 0.2), H = p.big ? 50 : 42;      // 줄 전체를 덮는 큰 물결
    g.globalAlpha = a * fa * 0.6; frame(g, x, y + 2, p.a, function () { g.fillStyle = OM.sea; lens(g, 0, fr, 10); g.fill(); g.fillStyle = OM.foam; for (i = 0; i < 6; i++) { blob(g, fr * (i + 0.5) / 6, sin(i * 2 + w) * 4, 3, 2); g.fill(); } });
    g.save(); g.translate(x + c * (fr - 40) , y + 6 + sn * (fr - 40)); if (s < 0) g.scale(-1, 1); curl(g, H, w, a * fa); g.restore(); }
  g.globalAlpha = 1;
} });
function orm(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16 + 8;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'orm', own: 1,
    cast: function (c) { cast0(c, OM.sea, 'rise', 0.2, 3); c.sfx('water'); c.fx('orm_tide', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, dur: 1.8 }); },
    beat: function (c) {
      c.boom('water').shake(0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [OM.sky, OM.foam, OM.sea], 4, { spd: 50, up: 50, life: 0.5, grav: 140, size: 2 }); }, 6);
      c.at(0.2, function () { c.sfx('water'); }); c.at(1.05, function () { c.boom('water').shake(big ? 0.36 : 0.28).stop(0.06).flash(OM.sky, 0.14); });
    } });
}
orm('w_orm', false); orm('w_orm_x', true);

// ───────── 블랙 만타 · 등 뒤에 붉은 두 눈의 큰 투구 그림자가 떠오르고 (준비) 줄 달린 작살이 적을 꿰어 끌어당기고 (몰아치기) 줄이 팽팽히 멈췄다가 (숨) 두 눈에서 붉은 빛줄기가 쏟아진다 (마지막) ─────────
var BM = { sh: '#141820', rim: '#3a4458', hi: '#6a7890', red: '#ff2a2a', rhi: '#ffb0a0', rope: '#c8b890', steel: '#dce4f0' };
function helm(g, s, glow) {      // 둥근 투구 그림자 (얼굴 대신 붉은 두 눈알 · 볏 · 귀 장치)
  g.fillStyle = BM.rim; blob(g, 0, 0, 15 * s, 14 * s); g.fill(); g.fillStyle = BM.sh; blob(g, 0, 0, 13.6 * s, 12.6 * s); g.fill(); g.fillStyle = BM.hi; blob(g, -5 * s, -7 * s, 5 * s, 2.4 * s); g.fill();
  g.fillStyle = BM.rim; poly(g, [[-2 * s, -13 * s], [2 * s, -13 * s], [1 * s, -19 * s], [-1 * s, -19 * s]]); g.fillRect(-17 * s, -2 * s, 4 * s, 6 * s); g.fillRect(13 * s, -2 * s, 4 * s, 6 * s);
  [-1, 1].forEach(function (k) { g.globalAlpha *= 1; g.fillStyle = BM.rim; blob(g, k * 5.6 * s, 1 * s, 5.4 * s, 5.4 * s); g.fill(); g.fillStyle = BM.red; blob(g, k * 5.6 * s, 1 * s, 4.4 * s, 4.4 * s); g.fill(); g.fillStyle = BM.rhi; blob(g, k * 5.6 * s - 1.4 * s, -0.4 * s, 1.4 * s * (1 + glow), 1.2 * s * (1 + glow)); g.fill(); });
}
X.kind('manta_helm', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.06, 0.12), up = out(u01(f / 0.15)), hx = x + p.s * 4, hy = y - 22 - 6 * up, el = f * p.dur, b0 = p.b0, b1 = p.b1, i;
  g.globalAlpha = a * 0.25 * up; g.fillStyle = BM.red; blob(g, hx, hy, 26, 22); g.fill();
  g.globalAlpha = a * up; g.save(); g.translate(hx, hy); helm(g, p.big ? 1.45 : 1.3, el > b1 ? 1 : 0); g.restore();
  var hq = u01((el - b0 + 0.15) / 0.15), pull = u01((el - b0) / 0.3);      // 줄 달린 작살
  if (hq > 0 && el < b1 + 0.1) { var sx = x + p.s * 6, sy = y - 10, ex = sx + (t[0] - sx) * hq, ey = sy + (t[1] - 10 - sy) * hq, sag = (1 - pull) * 14 * hq;
    g.globalAlpha = a; g.strokeStyle = BM.sh; g.lineWidth = 2.2; g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + ex) / 2, (sy + ey) / 2 + sag, ex, ey); g.stroke(); g.strokeStyle = BM.rope; g.lineWidth = 1; g.stroke();
    g.save(); g.translate(ex, ey); g.rotate(Math.atan2(ey - sy, ex - sx)); g.fillStyle = BM.sh; poly(g, [[-6, -2.4], [8, 0], [-6, 2.4]]); g.fillStyle = BM.steel; poly(g, [[-4, -1.4], [6, 0], [-4, 1.4]]); g.fillStyle = BM.sh; poly(g, [[-2, 0], [-6, -5], [-4, 0]]); poly(g, [[-2, 0], [-6, 5], [-4, 0]]); g.restore(); }
  var bq = u01((el - b1 + 0.05) / 0.12), bf = 1 - u01((el - b1 - 0.4) / 0.3);      // 두 눈의 붉은 빛줄기
  if (bq > 0 && bf > 0) [-1, 1].forEach(function (k) { var ex2 = hx + k * 7.5, ey2 = hy + 1.4, A = Math.atan2(t[1] - 10 - ey2, t[0] - ex2), D = Math.sqrt((t[0] - ex2) * (t[0] - ex2) + (t[1] - 10 - ey2) * (t[1] - 10 - ey2)) * bq;
    frame(g, ex2, ey2, A, function () { g.globalAlpha = a * bf * 0.45; g.fillStyle = BM.red; lens(g, -2, D + 8, p.big ? 9 : 7); g.fill(); g.globalAlpha = a * bf; g.fillStyle = BM.red; lens(g, 0, D + 4, p.big ? 4.4 : 3.6); g.fill(); g.fillStyle = W; lens(g, 2, D, 1.4); g.fill(); }); });
  if (el > b1 && bf > 0) { var e = u01((el - b1) / 0.4); g.globalAlpha = a * (1 - e); g.strokeStyle = BM.red; g.lineWidth = 4; g.beginPath(); g.arc(t[0], t[1] - 10, 6 + e * 30, 0, PI * 2); g.stroke(); }
  g.globalAlpha = 1;
} });
function blackmanta(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'blackmanta', own: 1,
    cast: function (c) { var B = DS.SKILLS[sid].beats || [0.15, 0.55]; cast0(c, BM.red, 'back', B[0], 3); c.sfx('charge'); var T = tgt(c); c.fx('manta_helm', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, b0: B[0], b1: B[1], big: big, dur: B[1] + 1 }); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!last) { c.boom('arrow').shake(0.2).stop(0.05); c.burst(T.x, T.y - 0.3, [BM.steel, W], 4, { spd: 60, up: 16, life: 0.3, size: 2 }); c.at(0.1, function () { c.sfx('hook'); }); }
      else { c.boom('zap').sfx('crit').shake(big ? 0.38 : 0.28).stop(0.07).flash(BM.red, 0.16).light(T.x, T.y - 0.5, 40, BM.red, 0.8, 0.35); c.burst(T.x, T.y - 0.4, [BM.red, BM.rhi, W], 8, { spd: 80, up: 20, life: 0.45, size: 2 }); }
    } });
}
blackmanta('w_blackmanta', false); blackmanta('w_blackmanta_x', true);

// ───────── 엔도르시 자하드 · 신수가 몸 둘레를 휘감고 (준비) 분홍빛 꼬리를 끌며 줄을 꿰뚫고 달려 (몰아치기) 끝에서 몸을 틀었다가 (숨) 화면을 가르는 큰 발차기 호와 별빛이 터진다 (마지막) ─────────
var EN = { pink: '#ff7ad0', pdk: '#5a1050', phi: '#ffe0f4', vio: '#a07aff', sky: '#bfe8ff', gold: '#ffe08a' };
X.kind('endo_run', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), q = out(u01((f - 0.18) / 0.22)), Lr = p.len * 0.85, px = x + c * Lr * q, py = y - 8 + sn * Lr * q, i, fin = u01((f - 0.5) / 0.4), B = p.big ? 1.15 : 1;
  if (f < 0.24) for (i = 0; i < 3; i++) { var an = f * 26 + i * 2.1; g.globalAlpha = a * 0.8; frame(g, x, y - 10, an, function () { g.fillStyle = i % 2 ? EN.sky : EN.pink; lens(g, 6, 20, 2.4); g.fill(); }); }      // 몸을 휘감는 신수
  if (q > 0 && fin < 0.5) { g.globalAlpha = a * (1 - fin * 2); frame(g, x, y - 8, p.a, function () { var L0 = Lr * q; g.fillStyle = EN.pdk; lens(g, 0, L0 + 8, 8); g.fill(); g.fillStyle = EN.pink; lens(g, L0 * 0.1, L0 + 6, 6); g.fill(); g.fillStyle = EN.phi; lens(g, L0 * 0.4, L0 + 4, 2.4); g.fill(); }); g.fillStyle = W; blob(g, px, py, 6, 6); g.fill(); }      // 분홍빛 꼬리
  if (fin > 0) { var e = out(u01(fin / 0.3)), fa = 1 - u01((fin - 0.75) / 0.25), R = 44 * B * (0.6 + 0.4 * e), s = c < -0.1 ? -1 : 1, rot = -0.6 + e * 1.4;      // 큰 발차기 호
    g.save(); g.translate(px - s * 26, py + 10); if (s < 0) g.scale(-1, 1); g.rotate(rot); [[EN.pdk, 1.3], [EN.vio, 1.1], [EN.pink, 0.85], [EN.phi, 0.32]].forEach(function (k) { g.globalAlpha = a * fa; g.fillStyle = k[0]; g.beginPath(); g.arc(0, 0, R, -PI * 0.9, PI * 0.1); g.arc(0, -6 * k[1], R - 12 * k[1], PI * 0.1, -PI * 0.9, true); g.closePath(); g.fill(); }); g.restore();
    for (i = 0; i < (p.lean ? 4 : 12); i++) { var an2 = hs(i, p.sd) * PI * 2, d = out(fin) * (20 + hs(i + 3, p.sd) * 40); g.globalAlpha = a * (1 - fin); g.fillStyle = i % 3 ? EN.phi : EN.gold; g.save(); g.translate(px + cos(an2) * d, py + sin(an2) * d * 0.7); g.fillRect(-3, -0.6, 6, 1.2); g.fillRect(-0.6, -3, 1.2, 6); g.restore(); } }
  g.globalAlpha = 1;
} });
function endorsi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'endorsi', own: 1,
    cast: function (c) { cast0(c, EN.pink, 'back', 0.2, 3); c.sfx('magic'); c.fx('endo_run', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); if (!c.calm) c.streak(big ? 8 : 5, c.a0, EN.pink, 0.4, 0.2);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [EN.pink, EN.phi, EN.vio], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6);
      c.at(0.95, function () { c.boom('kick').sfx('star').shake(big ? 0.36 : 0.28).stop(0.07).flash(EN.pink, 0.15); });
    } });
}
endorsi('w_endorsi', false); endorsi('w_endorsi_x', true);

// ───────── 밤 · 검은 신수가 공 모양으로 모이고 (준비) 빛나는 바늘이 검은 번개를 두르고 줄을 꿰뚫고 (몰아치기) 번개가 잦아든 뒤 (숨) 끝에서 푸른 꽃이 크게 피어 꽃잎이 흩어진다 (마지막) ─────────
var BA = { dark: '#0e0a1e', ddk: '#000000', blue: '#3a7aff', bhi: '#bfe0ff', pet: '#4a8aff', pdk: '#122a6a', phi: '#dff0ff' };
function bolt(g, L, sd, w) { var P = [[0, 0]], i; for (i = 1; i <= 8; i++) P.push([L * i / 8, (hs(i, sd) - 0.5) * 14 * (i < 8 ? 1 : 0)]); g.beginPath(); g.moveTo(0, 0); P.forEach(function (q) { g.lineTo(q[0], q[1]); }); g.lineWidth = w; g.stroke(); }
X.kind('bam_needle', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), i, k, gq = out(u01(f / 0.2)), th = u01((f - 0.2) / 0.16), fin = u01((f - 0.54) / 0.4), L = p.len, B = p.big ? 1.15 : 1;
  frame(g, x, y - 8, p.a, function () {
    if (f < 0.42) { for (i = 0; i < (p.lean ? 4 : 10); i++) { var an = hs(i, p.sd) * PI * 2 + f * 8, d = (1 - gq) * 30 + 6; g.globalAlpha = a * 0.8; g.fillStyle = i % 2 ? BA.blue : BA.dark; blob(g, 4 + cos(an) * d, sin(an) * d, 2, 2); g.fill(); }      // 모여드는 검은 신수
      g.globalAlpha = a * gq; g.fillStyle = BA.blue; blob(g, 4, 0, 12 * gq, 12 * gq); g.fill(); g.fillStyle = BA.dark; blob(g, 4, 0, 10 * gq, 10 * gq); g.fill(); g.fillStyle = BA.bhi; blob(g, 1, -3, 2.4 * gq, 1.6 * gq); g.fill(); }
    if (th > 0 && fin < 0.6) { var Ln = L * out(th), fa = 1 - u01(fin / 0.6); g.globalAlpha = a * fa * 0.5; g.fillStyle = BA.blue; lens(g, 0, Ln + 10, 7); g.fill(); g.globalAlpha = a * fa; g.fillStyle = BA.pdk; lens(g, 0, Ln + 8, 3); g.fill(); g.fillStyle = W; lens(g, 2, Ln + 6, 1.2); g.fill();      // 검은 번개를 두른 바늘
      for (k = 0; k < 3; k++) { g.strokeStyle = k ? BA.dark : BA.blue; g.globalAlpha = a * fa * (V.calmN ? 0.5 : 0.5 + 0.5 * sin(f * 60 + k)); g.save(); g.translate(0, (k - 1) * 4); bolt(g, Ln, p.sd + k * 7 + ((f * 20) | 0), k ? 1.4 : 2.4); g.restore(); } }
    if (fin > 0) { var e = out(u01(fin / 0.35)), fa2 = 1 - u01((fin - 0.75) / 0.25), sc = u01((fin - 0.6) / 0.4);      // 끝에서 크게 피는 푸른 꽃
      g.save(); g.translate(L, 0); g.rotate(-p.a); for (k = 0; k < 2; k++) for (i = 0; i < 8; i++) { var an2 = i * PI / 4 + k * PI / 8 + f, R = (k ? 22 : 34) * B * e, d2 = sc * 50;
        g.save(); g.rotate(an2); g.translate(d2, 0); g.globalAlpha = a * fa2; [[BA.pdk, 1.15], [k ? BA.blue : BA.pet, 1], [BA.phi, 0.4]].forEach(function (c2) { g.fillStyle = c2[0]; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(R * 0.5, -R * 0.32 * c2[1], R * (0.6 + 0.4 * c2[1]), 0); g.quadraticCurveTo(R * 0.5, R * 0.32 * c2[1], 0, 0); g.fill(); }); g.restore(); }
      g.globalAlpha = a * fa2; g.fillStyle = BA.dark; blob(g, 0, 0, 6 * B, 6 * B); g.fill(); g.fillStyle = BA.bhi; blob(g, 0, 0, 2.6, 2.6); g.fill(); g.restore(); }
  });
  g.globalAlpha = 1;
} });
function bam(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 5) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'bam', own: 1,
    cast: function (c) { cast0(c, BA.blue, 'sink', 0.3, 2); c.sfx('dark'); c.fx('bam_needle', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.at(0.1, function () { c.boom('zap').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [BA.blue, BA.bhi, BA.dark], 4, { spd: 80, up: 20, life: 0.4, size: 2 }); }, 6); });
      c.at(0.75, function () { c.boom('thunder').sfx('star').shake(big ? 0.34 : 0.26).flash(BA.blue, 0.15); });
    } });
}
bam('w_bam', false); bam('w_bam_x', true);

// ───────── 쿤 · 빛나는 네모 등대 넷이 둘레에 떠오르고 (준비) 저마다 적에게 날아가 빛을 내리꽂고 (몰아치기) 적 위에 멈춘 뒤 (숨) 빛줄이 서로 이어 계산의 그물이 번쩍인다 (마지막) ─────────
var KH = { top: '#bfe8ff', l: '#4a9ae8', r: '#2a6ab8', dk: '#0e2a5a', glow: '#8ad8ff', w: '#f4fbff' };
function cube(g, s, sp) {      // 빛나는 네모 등대: 윗면 · 두 옆면 (세 겹 명암)과 가운데 빛
  var c = cos(sp), w = 6 * s, h = 3.4 * s;
  g.fillStyle = KH.dk; poly(g, [[0, -h - 1.2 * s], [w + 1.2 * s, 0], [w + 1.2 * s, 7.6 * s], [0, 7.6 * s + h + 1 * s], [-w - 1.2 * s, 7.6 * s], [-w - 1.2 * s, 0]]);
  g.fillStyle = KH.l; poly(g, [[-w, 0], [0, h], [0, h + 7 * s], [-w, 7 * s]]); g.fillStyle = KH.r; poly(g, [[w, 0], [0, h], [0, h + 7 * s], [w, 7 * s]]); g.fillStyle = KH.top; poly(g, [[0, -h], [w, 0], [0, h], [-w, 0]]);
  g.fillStyle = KH.w; blob(g, c * 2 * s, 0, 1.6 * s, 1 * s); g.fill();
}
X.kind('khun_net', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), T = p.T, n = T.length, i, j, up = out(u01(f / 0.16)), fly = out(u01((f - 0.18) / 0.22)), fin = u01((f - 0.56) / 0.34), S = p.big ? 1.35 : 1.2, P = [];
  for (i = 0; i < n; i++) { var an = i * PI / 2 + f * 2, ox = x + cos(an) * 20, oy = y - 22 - up * 8 + sin(an) * 8, tx = T[i][0] * 16 + 8, ty = T[i][1] * 16 - 22; P.push([ox + (tx - ox) * fly, oy + (ty - oy) * fly - sin(PI * fly) * 20, tx, ty]); }
  if (fin > 0) { var fa = 1 - u01((fin - 0.7) / 0.3); g.strokeStyle = KH.glow; for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { g.globalAlpha = a * fa * 0.85; g.lineWidth = 3; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[i][0] + (P[j][0] - P[i][0]) * out(fin * 1.5), P[i][1] + (P[j][1] - P[i][1]) * out(fin * 1.5)); g.stroke(); g.strokeStyle = KH.w; g.lineWidth = 1; g.stroke(); g.strokeStyle = KH.glow; }      // 계산의 그물
    for (i = 0; i < n; i++) { g.globalAlpha = a * fa * 0.6; g.strokeStyle = KH.glow; g.lineWidth = 1.4; g.strokeRect(P[i][2] - 10 - fin * 12, P[i][3] + 12 - 10 - fin * 12, 20 + fin * 24, 20 + fin * 24); } }
  for (i = 0; i < n; i++) { var bq = u01((f - 0.36 - i * 0.03) / 0.14); if (bq > 0 && bq < 1) { g.globalAlpha = a * sin(PI * bq); g.fillStyle = KH.glow; poly(g, [[P[i][0] - 4, P[i][1] + 6], [P[i][0] + 4, P[i][1] + 6], [P[i][2] + 8, P[i][3] + 24], [P[i][2] - 8, P[i][3] + 24]]); g.fillStyle = KH.w; poly(g, [[P[i][0] - 1, P[i][1] + 6], [P[i][0] + 1, P[i][1] + 6], [P[i][2] + 2, P[i][3] + 24], [P[i][2] - 2, P[i][3] + 24]]); }      // 내리꽂는 빛
    g.globalAlpha = a * 0.35; g.fillStyle = KH.glow; blob(g, P[i][0], P[i][1] + 3, 10 * S, 9 * S); g.fill(); g.globalAlpha = a * (1 - u01((f - 0.86) / 0.14)); g.save(); g.translate(P[i][0], P[i][1]); cube(g, S, f * 6 + i); g.restore(); }
  g.globalAlpha = 1;
} });
function khun(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'khun', own: 1,
    cast: function (c) { cast0(c, KH.glow, 'sink', 0.3, 2); c.sfx('magic'); },
    beat: function (c) {
      var T = []; c.hits(function (x, y) { T.push([x, y]); }, 4); if (T.length < 2 && c.u) { var T1 = T[0]; T = T1 ? [T1] : []; c.near(c.u.x, c.u.y, 9, function (x, y) { if (T.length < 4 && !(T1 && x === T1[0] && y === T1[1])) T.push([x, y]); }, 8); } if (!T.length) T.push([c.cx, c.cy]);      // 박자의 ids 가 하나뿐이면 가까운 적 넷으로 (그림만)
      c.fx('khun_net', { x: c.ux, y: c.uy, T: T, big: big, dur: 1.7 });
      c.at(0.62, function () { c.boom('zap').shake(0.2); T.forEach(function (q) { c.burst(q[0], q[1] - 0.3, [KH.glow, KH.w], 3, { spd: 50, up: 20, life: 0.4, size: 2 }); }); });
      c.at(1.0, function () { c.sfx('star').shake(big ? 0.3 : 0.22).flash(KH.glow, 0.14); });
    } });
}
khun('w_khun', false); khun('w_khun_x', true);

// ───────── 라크 · 큰 창을 치켜들고 붉은 꼬리를 휘두른 뒤 (준비) 흙먼지를 일으키며 줄을 달리고 (몰아치기) 큰 바위 앞에서 멈췄다가 (숨) 창이 바위를 꿰뚫어 쪼갠다 (마지막) ─────────
var RK = { red: '#d84a2a', rdk: '#4a1008', rhi: '#ff9a6a', wood: '#7a5028', wdk: '#2a1a0a', steel: '#dce4f0', sdk: '#2a2e3a', rock: '#8a7e70', rok: '#3a342c', rhi2: '#bcb0a0', dust: '#c8a878' };
function bigspear(g, s) { g.fillStyle = RK.wdk; g.fillRect(-20 * s, -1.8 * s, 34 * s, 3.6 * s); g.fillStyle = RK.wood; g.fillRect(-19 * s, -1 * s, 32 * s, 2 * s); g.fillStyle = RK.sdk; poly(g, [[13 * s, -5 * s], [30 * s, 0], [13 * s, 5 * s], [16 * s, 0]]); g.fillStyle = RK.steel; poly(g, [[14 * s, -3.6 * s], [27 * s, 0], [14 * s, 3.6 * s], [16.6 * s, 0]]); g.fillStyle = W; g.fillRect(16 * s, -0.4 * s, 9 * s, 0.8 * s); }
X.kind('rak_charge', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), c = cos(p.a), sn = sin(p.a), Lr = p.len * 0.8, q = out(u01((f - 0.16) / 0.24)), i, fin = u01((f - 0.5) / 0.4), S = p.big ? 1.35 : 1.2, ex = x + c * Lr, ey = y + sn * Lr;
  if (f < 0.22) { var sw = sin(f * 30) * 0.6; g.globalAlpha = a; g.save(); g.translate(x - c * 8, y + 2); g.rotate(p.a + PI + sw); band(g, [[0, 0], [10, -2], [20, 2], [28, -1]], 5, 1, RK.rdk, RK.red, RK.rhi, a); g.fillStyle = RK.rdk; for (i = 0; i < 4; i++) poly(g, [[4 + i * 6, -3], [6 + i * 6, -7], [8 + i * 6, -2.4]]); g.restore(); }      // 휘두르는 붉은 꼬리
  for (i = 0; i < (p.lean ? 3 : 7); i++) { var u = u01(q - i * 0.06); if (u <= 0 || fin > 0.5) continue; var dx2 = x + c * Lr * u, dy2 = y + 6 + sn * Lr * u, h = u01((f - 0.16 - i * 0.03) * 2.5); g.globalAlpha = a * 0.5 * (1 - h); g.fillStyle = RK.dust; blob(g, dx2, dy2 - h * 6, 5 + h * 8, 3 + h * 4); g.fill(); }      // 흙먼지
  if (fin > 0) { var br = u01((fin - 0.3) / 0.5), fa = 1 - u01((fin - 0.8) / 0.2), R = p.big ? 24 : 20, bx = ex + c * 18, by = ey - 8;      // 꿰뚫려 쪼개지는 바위
    if (br <= 0) { var P = [], T2 = []; for (i = 0; i < 11; i++) { var an = i * PI * 2 / 11, rr = R * (0.8 + hs(i, 31) * 0.35) * (an > 0 && an < PI ? 0.9 : 1.05); P.push([bx + cos(an) * rr * 1.15, by + sin(an) * rr * 0.85]); }      // 울퉁불퉁한 바위 윤곽
      g.globalAlpha = a; g.fillStyle = RK.rok; g.save(); g.translate(bx, by); g.scale(1.08, 1.08); g.translate(-bx, -by); poly(g, P); g.restore(); g.fillStyle = RK.rock; poly(g, P);
      g.fillStyle = RK.rhi2; poly(g, P.filter(function (q) { return q[1] <= by + 2; }).concat([[bx + R * 0.6, by - 2], [bx - R * 0.8, by + 1]]));      // 위쪽 밝은 면
      g.fillStyle = '#5e554a'; poly(g, P.filter(function (q) { return q[1] >= by + R * 0.3; }).concat([[bx - R * 0.6, by + R * 0.45]]));      // 아래쪽 그늘
      g.strokeStyle = RK.rok; g.lineWidth = 1.6; [[-0.3, 0.6, 3], [0.5, -0.2, 4], [0.1, 0.9, 2]].forEach(function (k2, j) { var e2 = u01(fin / 0.3); g.beginPath(); g.moveTo(bx - c * 4, by); for (var m = 1; m <= k2[2]; m++) g.lineTo(bx + (k2[0] * m * 6 + (hs(m + j * 5, 7) - 0.5) * 6) * e2, by + (k2[1] * m * 5 + (hs(m + j * 9, 7) - 0.5) * 5) * e2); g.stroke(); }); }      // 불규칙한 금 셋
    else for (i = 0; i < 7; i++) { var an2 = i * PI * 2 / 7 + 0.3, d = out(br) * (20 + hs(i, p.sd) * 24), r2 = R * (0.35 + hs(i + 5, p.sd) * 0.25); g.globalAlpha = a * fa; g.save(); g.translate(bx + cos(an2) * d, by + sin(an2) * d * 0.7 + br * br * 18); g.rotate(br * (i % 2 ? 2.4 : -2.4));      // 모난 돌 조각
      var Q = [[-r2, -r2 * 0.6], [r2 * 0.4, -r2], [r2, -r2 * 0.1], [r2 * 0.6, r2 * 0.8], [-r2 * 0.7, r2 * 0.6]]; g.fillStyle = RK.rok; g.save(); g.scale(1.15, 1.15); poly(g, Q); g.restore(); g.fillStyle = RK.rock; poly(g, Q); g.fillStyle = RK.rhi2; poly(g, [Q[0], Q[1], Q[2], [0, -r2 * 0.1]]); g.restore(); } }
  var sp = fin > 0 ? Lr + 6 + 30 * out(u01(fin / 0.3)) : Lr * q, fa2 = 1 - u01((f - 0.84) / 0.16);
  g.globalAlpha = a * fa2; frame(g, x, y - 8, f < 0.16 ? p.a - 0.8 + out(f / 0.16) * 0.8 : p.a, function () { g.translate(sp, 0); bigspear(g, S); if (q > 0 && q < 1) { g.globalAlpha *= 0.5; g.fillStyle = RK.red; for (i = 0; i < 3; i++) { g.save(); g.translate(-20 - i * 8, (i - 1) * 7); lens(g, -24, 0, 1.4); g.fill(); g.restore(); } } });
  g.globalAlpha = 1;
} });
function rak(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return; var Lt = (S.len || 6) * 16;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rak', own: 1,
    cast: function (c) { cast0(c, RK.red, 'back', 0.2, 4); c.sfx('shout'); c.fx('rak_charge', { x: c.ux, y: c.uy, a: c.a0, len: Lt, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      c.boom('charge').shake(big ? 0.3 : 0.22).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [RK.dust, RK.red, W], 4, { spd: 70, up: 30, life: 0.4, size: 2 }); }, 6);
      c.at(1.05, function () { c.boom('quakeHit').sfx('iceBreak').shake(big ? 0.4 : 0.3).stop(0.07).flash(RK.rhi2, 0.12); });
    } });
}
rak('w_rak', false); rak('w_rak_x', true);

// ───────── 베르 · 등 뒤 어둠 속에 보랏빛 두 눈과 투명한 날개 넷이 솟고 (준비) 날카로운 울부짖음이 적 넷에게 꽂히고 (몰아치기) 그림자가 날개를 접었다가 (숨) 적마다 큰 발톱 자국 셋이 그어진다 (마지막). 각성은 아군에게 푸른 빛이 내린다 ─────────
var BE = { sh: '#120a1e', rim: '#5a2a8a', vio: '#a06aff', vhi: '#e8d8ff', wing: '#3a2a5a', eye: '#c88aff', heal: '#7aeea0' };
function antsh(g, s, open) {      // 어둠 속의 보랏빛 두 눈과 크게 펼친 투명한 날개 넷 (몸은 그리지 않는다)
  [-1, 1].forEach(function (k) { [[1.0, 34, 9], [0.45, 26, 7]].forEach(function (w) { g.save(); g.rotate(k * (w[0] + 0.45 * open)); g.globalAlpha *= 0.32; g.fillStyle = BE.vhi; g.beginPath(); g.ellipse(0, -w[1] * s * 0.55, w[2] * s, w[1] * s * 0.62, 0, 0, PI * 2); g.fill(); g.globalAlpha /= 0.32;
    g.strokeStyle = BE.vio; g.lineWidth = 1.2 * s; g.beginPath(); g.ellipse(0, -w[1] * s * 0.55, w[2] * s, w[1] * s * 0.62, 0, 0, PI * 2); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -w[1] * s * 1.1); g.stroke(); g.restore(); }); });
  g.globalAlpha *= 0.6; g.fillStyle = BE.sh; blob(g, 0, -4 * s, 14 * s, 10 * s); g.fill(); g.globalAlpha /= 0.6;
  [-1, 1].forEach(function (k) { g.globalAlpha *= 0.5; g.fillStyle = BE.vio; blob(g, k * 5 * s, -5 * s, 5 * s, 3 * s); g.fill(); g.globalAlpha /= 0.5; g.fillStyle = BE.eye; frame(g, k * 5 * s, -5 * s, k * -0.3, function () { lens(g, -3.6 * s, 3.6 * s, 1.6 * s); g.fill(); }); g.fillStyle = W; blob(g, k * 5 * s, -5.2 * s, 1 * s, 0.6 * s); g.fill(); });
}
X.kind('beru_roar', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.04, 0.12), T = p.T, i, k, up = out(u01(f / 0.18)), open = f < 0.5 ? 1 : 0.3 + 0.7 * u01((f - 0.56) / 0.1), fin = u01((f - 0.56) / 0.36), S = p.big ? 1.5 : 1.35;
  g.globalAlpha = a * up * (1 - u01((f - 0.8) / 0.15)) * 0.9; g.save(); g.translate(x - p.s * 6, y - 26 - 6 * up); antsh(g, S, open); g.restore();
  for (k = 0; k < 4; k++) { var q = u01((f - 0.18 - k * 0.06) / 0.3); if (q <= 0 || q >= 1) continue; var R = 10 + q * 60, P = [];      // 날카로운 울부짖음
    for (i = 0; i <= 16; i++) { var an = i * PI / 8, rr = R + (i % 2 ? 5 : -3); P.push([x + cos(an) * rr, y - 24 + sin(an) * rr * 0.6]); } g.globalAlpha = a * (1 - q); g.strokeStyle = BE.vio; g.lineWidth = 2.6; g.beginPath(); P.forEach(function (pt, j) { g[j ? 'lineTo' : 'moveTo'](pt[0], pt[1]); }); g.stroke(); }
  if (f > 0.24 && f < 0.5) T.forEach(function (t, j) { var tx = t[0] * 16 + 8, ty = t[1] * 16 - 8; g.globalAlpha = a * 0.7 * sin(PI * u01((f - 0.24) / 0.26)); g.strokeStyle = BE.vio; g.lineWidth = 1.6; g.beginPath(); for (i = 0; i <= 8; i++) { var u = i / 8; g[i ? 'lineTo' : 'moveTo'](x + (tx - x) * u + (i % 2 ? 3 : -3), y - 24 + (ty - y + 24) * u); } g.stroke(); });
  if (fin > 0) T.forEach(function (t, j) { var e = u01(fin * 1.6 - j * 0.12), fa = 1 - u01((fin - 0.75) / 0.25), tx = t[0] * 16 + 8, ty = t[1] * 16 - 10; if (e <= 0) return;      // 큰 발톱 자국 셋
    for (k = -1; k <= 1; k++) { g.save(); g.translate(tx + k * 11, ty); g.rotate(-0.7); g.globalAlpha = a * fa; g.fillStyle = BE.sh; lens(g, -36, -36 + 72 * out(e), 6.8); g.fill(); g.fillStyle = BE.vio; lens(g, -34, -34 + 68 * out(e), 4.4); g.fill(); g.fillStyle = BE.vhi; lens(g, -28, -28 + 56 * out(e), 1.6); g.fill(); g.restore(); } });
  if (p.big && fin > 0) { for (i = 0; i < 8; i++) { var h = (fin * 1.4 + hs(i, p.sd)) % 1; g.globalAlpha = a * sin(PI * h) * 0.8; g.fillStyle = BE.heal; g.fillRect(x + (hs(i + 3, p.sd) - 0.5) * 70 - 2, y + 4 - h * 30, 4, 1.2); g.fillRect(x + (hs(i + 3, p.sd) - 0.5) * 70 - 0.6, y + 2.6 - h * 30, 1.2, 4); } }
  g.globalAlpha = 1;
} });
function beru(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'beru', own: 1,
    cast: function (c) { cast0(c, BE.vio, 'rise', 0.3, 3); c.sfx('dark'); },
    beat: function (c) {
      var T = []; c.hits(function (x, y) { T.push([x, y]); }, 4); if (T.length < 2 && c.u) { var T1 = T[0]; T = T1 ? [T1] : []; c.near(c.u.x, c.u.y, 9, function (x, y) { if (T.length < 4 && !(T1 && x === T1[0] && y === T1[1])) T.push([x, y]); }, 8); } if (!T.length) T.push([c.cx, c.cy]);      // 박자의 ids 가 하나뿐이면 가까운 적 넷으로 (그림만)
      c.fx('beru_roar', { x: c.ux, y: c.uy, s: c.s0, T: T, big: big, dur: 1.7 });
      c.at(0.3, function () { c.boom('shout').shake(0.24); });
      c.at(1.0, function () { c.boom('slash').shake(big ? 0.34 : 0.26).stop(0.06).flash(BE.vio, 0.14); T.forEach(function (q) { c.burst(q[0], q[1] - 0.4, [BE.vio, BE.vhi, BE.sh], 3, { spd: 60, up: 20, life: 0.4, size: 2 }); }); if (big) c.sfx('heal'); });
    } });
}
beru('w_beru', false); beru('w_beru_x', true);

// ───────── 최종인 · 손 위로 불길이 모여 긴 창이 되고 (준비) 불꼬리를 끌며 날아가 꽂히고 (몰아치기) 창이 달아올랐다가 (숨) 큰 불기둥으로 터진다 (마지막) ─────────
var JG = { red: '#e8341a', org: '#ff8a2a', yel: '#ffd24a', core: '#fff6c8', dk: '#5a1008', smoke: '#3a2a2a' };
function flame(g, L, w, ph) { [[JG.dk, 1.2], [JG.red, 1], [JG.org, 0.72], [JG.yel, 0.45], [JG.core, 0.2]].forEach(function (k) { var m = k[1]; g.fillStyle = k[0]; g.beginPath(); g.moveTo(L, 0); g.quadraticCurveTo(L * 0.4, -w * m, -L * 0.3 * m, -w * m * 0.4 + sin(ph) * 2); g.quadraticCurveTo(-L * 0.1, 0, -L * 0.3 * m, w * m * 0.4 + sin(ph + 1) * 2); g.quadraticCurveTo(L * 0.4, w * m, L, 0); g.fill(); }); }
X.kind('jong_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), a = X.env(f, 0.04, 0.12), i, gq = out(u01(f / 0.2)), fl = out(u01((f - 0.2) / 0.14)), fin = u01((f - 0.44) / 0.46), sx = x + p.s * 6, sy = y - 26, A = Math.atan2(t[1] - 10 - sy, t[0] - sx), D = Math.sqrt((t[0] - sx) * (t[0] - sx) + (t[1] - 10 - sy) * (t[1] - 10 - sy)), B = p.big ? 1.2 : 1;
  if (f < 0.24) for (i = 0; i < (p.lean ? 4 : 9); i++) { var an = hs(i, p.sd) * PI * 2 + f * 10, d = (1 - gq) * 36 + 4; g.globalAlpha = a; g.save(); g.translate(sx + cos(an) * d, sy + sin(an) * d * 0.6); g.rotate(an + PI); flame(g, 8, 3, f * 30 + i); g.restore(); }      // 모여드는 불길
  if (fin < 0.3) { var px = sx + (t[0] - sx) * fl, py = sy + (t[1] - 10 - sy) * fl - sin(PI * fl) * 14, glow = u01((f - 0.34) / 0.1);
    if (fl > 0 && fl < 1) { g.globalAlpha = a * 0.7; frame(g, sx, sy, A, function () { g.fillStyle = JG.org; lens(g, 0, D * fl, 4); g.fill(); g.fillStyle = JG.yel; lens(g, D * fl * 0.4, D * fl, 1.6); g.fill(); }); }      // 불꼬리
    g.globalAlpha = a * gq * (1 - fin / 0.3); g.save(); g.translate(px, py); g.rotate(f < 0.2 ? -PI / 2 * (1 - gq) + A * gq : A); flame(g, 26 * B * (1 + glow * 0.3), 5 * B, f * 40); g.restore(); }      // 불로 빚은 긴 창
  if (fin > 0) { var fa = 1 - u01((fin - 0.7) / 0.3), H = 70 * B * out(u01(fin / 0.3));      // 큰 불기둥
    g.globalAlpha = a * fa * 0.4; g.fillStyle = JG.org; blob(g, t[0], t[1] - 10, 30 * B, 18 * B); g.fill();
    for (i = 0; i < (p.lean ? 4 : 9); i++) { var off = (i - 4) * 5 * B, hh = H * (0.6 + 0.4 * hs(i, p.sd)) * (1 - Math.abs(i - 4) * 0.08); g.globalAlpha = a * fa; g.save(); g.translate(t[0] + off, t[1] + 2); g.rotate(-PI / 2 + off * 0.012 + sin(f * 20 + i) * 0.05); flame(g, hh, 6 * B, f * 30 + i); g.restore(); }
    for (i = 0; i < 6; i++) { var e = u01(fin * 1.4 - 0.2), an2 = -PI * (0.1 + 0.8 * hs(i + 9, p.sd)); g.globalAlpha = a * (1 - e); g.fillStyle = JG.smoke; blob(g, t[0] + cos(an2) * e * 40, t[1] - 30 + sin(an2) * e * 30, 6 + e * 6, 5 + e * 5); g.fill(); } }
  g.globalAlpha = 1;
} });
function jongin(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jongin', own: 1,
    cast: function (c) { cast0(c, JG.org, 'rise', 0.3, 3); c.sfx('fire'); var T = tgt(c); c.fx('jong_spear', { x: c.ux, y: c.uy, s: c.s0, tid: T.id, lx: T.x, ly: T.y, big: big, lean: c.lite, dur: 1.8 }); },
    beat: function (c) {
      var T = tgt(c);
      c.at(0.3, function () { c.boom('fireRoar').shake(0.2); });
      c.at(0.5, function () { c.boom('boom').sfx('fireRoar').shake(big ? 0.4 : 0.3).stop(0.07).flash(JG.org, 0.18).light(T.x, T.y - 0.5, 48, JG.org, 0.85, 0.4); c.burst(T.x, T.y - 0.4, [JG.yel, JG.org, JG.red], big ? 12 : 9, { spd: 80, up: 60, life: 0.55, grav: 100, size: 3 }); });
    } });
}
jongin('w_jongin', false); jongin('w_jongin_x', true);

// ───────── 라이 · 붉은 기운이 몸 둘레로 감겨 모이고 (준비) 핏빛 들판이 둘레로 번져 물결치고 (몰아치기) 들판이 숨을 죽였다가 (숨) 위에서 붉은 힘이 내리눌러 땅이 갈라진다 (마지막) ─────────
var RA = { red: '#c8142a', rdk: '#3a020a', rhi: '#ff6a7a', mist: '#ff2a4a', crack: '#1a0204' };
X.kind('rai_field', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 위에 선다
  var a = X.env(f, 0.04, 0.12), sp = out(u01((f - 0.18) / 0.3)), fin = u01((f - 0.6) / 0.32), R = (p.big ? 66 : 58) * sp, i, k;
  if (R > 2) { g.globalAlpha = a * 0.45; g.fillStyle = RA.rdk; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.46, 0, 0, PI * 2); g.fill(); g.globalAlpha = a * 0.35; g.fillStyle = RA.red; g.beginPath(); g.ellipse(x, y + 4, R * 0.8, R * 0.37, 0, 0, PI * 2); g.fill();
    for (k = 0; k < 3; k++) { var q = (f * 1.6 + k / 3) % 1; g.globalAlpha = a * (1 - q) * 0.8; g.strokeStyle = RA.rhi; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y + 4, R * q, R * q * 0.46, 0, 0, PI * 2); g.stroke(); }      // 물결치는 핏빛 들판
    g.globalAlpha = a * 0.6; g.strokeStyle = RA.rdk; g.lineWidth = 1.4; for (i = 0; i < 10; i++) { var an = i * PI / 5 + 0.2; g.beginPath(); g.moveTo(x + cos(an) * R * 0.2, y + 4 + sin(an) * R * 0.09); g.quadraticCurveTo(x + cos(an + 0.3) * R * 0.6, y + 4 + sin(an + 0.3) * R * 0.28, x + cos(an) * R * 0.95, y + 4 + sin(an) * R * 0.44); g.stroke(); } }
  if (fin > 0) { var e = out(u01(fin / 0.3)); g.globalAlpha = a * (1 - u01((fin - 0.6) / 0.4)); g.strokeStyle = RA.crack; g.lineWidth = 2.4; for (i = 0; i < 9; i++) { var an2 = i * PI * 2 / 9 + 0.3; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + cos(an2) * R * e * 0.6, y + 4 + sin(an2) * R * e * 0.28 + 2); g.lineTo(x + cos(an2 + 0.15) * R * e, y + 4 + sin(an2 + 0.15) * R * e * 0.46); g.stroke(); } }
  g.globalAlpha = 1;
} });
X.kind('rai_press', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 모이는 붉은 기운과 위에서 내리누르는 붉은 힘
  var a = X.env(f, 0.04, 0.12), i, gq = out(u01(f / 0.2)), fin = u01((f - 0.6) / 0.32), R = p.big ? 66 : 58;
  if (f < 0.3) for (i = 0; i < (p.lean ? 4 : 10); i++) { var an = hs(i, p.sd) * PI * 2 + f * 9, d = (1 - gq) * 40 + 6; g.globalAlpha = a * 0.7; frame(g, x + cos(an) * d, y - 12 + sin(an) * d * 0.6, an + PI / 2, function () { g.fillStyle = RA.mist; lens(g, -6, 6, 1.6); g.fill(); }); }
  if (fin > 0 && fin < 1) for (i = 0; i < (p.lean ? 8 : 22); i++) { var u = (hs(i, p.sd) - 0.5) * 2, q = u01(fin * 2 - hs(i + 4, p.sd) * 0.8), px = x + u * R, py = y + 4 + (hs(i + 7, p.sd) - 0.5) * R * 0.8 * (1 - Math.abs(u)); if (q <= 0 || q >= 1) continue;
    g.globalAlpha = a * (1 - q); g.fillStyle = RA.red; g.save(); g.translate(px, py - 70 * (1 - q)); g.rotate(PI / 2); lens(g, -26, 0, 2); g.fill(); g.fillStyle = RA.rhi; lens(g, -14, 0, 0.8); g.fill(); g.restore(); }
  if (fin > 0.1 && fin < 0.6) { g.globalAlpha = a * (1 - fin / 0.6) * 0.4; g.fillStyle = RA.red; g.fillRect(x - 200, y - 150, 400, 300); }
  g.globalAlpha = 1;
} });
function rai(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'rai', own: 1,
    cast: function (c) { cast0(c, RA.red, 'sink', 0.3, 2); c.sfx('dark'); },
    beat: function (c) {
      c.fx('rai_field', { x: c.ux, y: c.uy, big: big, dur: 1.8 }); c.fx('rai_press', { x: c.ux, y: c.uy, big: big, lean: c.lite, dur: 1.8 });
      c.boom('dark').shake(0.2); c.hits(function (x, y) { c.burst(x, y - 0.3, [RA.red, RA.rhi], 3, { spd: 40, up: 20, life: 0.4, size: 2 }); }, 8);
      c.at(1.1, function () { c.boom('quakeHit').shake(big ? 0.42 : 0.32).stop(0.08).flash(RA.red, 0.18); });
    } });
}
rai('w_rai', false); rai('w_rai_x', true);

// ───────── 프랑켄슈타인 · 적 위로 보랏빛 어둠이 소용돌이치며 큰 창이 빚어지고 (준비 · 숨) 그 창이 떨어져 땅에 꽂히는 순간 (몰아치기) 보랏빛 울림과 검은 번개가 번진다 (마지막) ─────────
var FK = { vio: '#8a3aff', vdk: '#1e0838', vhi: '#e0c8ff', dark: '#0a0412', mid: '#4a1a8a' };
function dspear(g, L, w) { [[FK.dark, 1.3], [FK.mid, 1.1], [FK.vio, 0.85], [FK.vhi, 0.3]].forEach(function (k) { var m = k[1]; g.fillStyle = k[0]; poly(g, [[-L * 0.5, -w * 0.4 * m], [L * 0.3, -w * 0.5 * m], [L * 0.32, -w * m * 1.2], [L * 0.5 + 6 * m, 0], [L * 0.32, w * m * 1.2], [L * 0.3, w * 0.5 * m], [-L * 0.5, w * 0.4 * m]]); }); }
X.kind('frank_spear', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.03, 0.12), H = p.hit, el = f * p.dur, i, k, L = p.big ? 66 : 58, cy0 = y - 64, form = out(u01(el / (H * 0.7))), drop = u01((el - H + 0.12) / 0.12), aft = u01((el - H) / (p.dur - H));
  if (el < H) { for (i = 0; i < (p.lean ? 4 : 10); i++) { var an = hs(i, p.sd) * PI * 2 + el * 6, d = (1 - form) * 40 + 10; g.globalAlpha = a * 0.7; g.fillStyle = i % 2 ? FK.vio : FK.dark; blob(g, x + cos(an) * d, cy0 + sin(an) * d * 0.5, 3, 3); g.fill(); }      // 소용돌이치는 어둠
    g.globalAlpha = a * 0.4 * form; g.fillStyle = FK.vio; blob(g, x, cy0, 22, 14); g.fill(); }
  if (aft < 0.75) { var sy = el < H ? cy0 + 64 * drop * drop : y - L * 0.3, shake = el < H && !V.calmN ? sin(el * 80) * form : 0; g.globalAlpha = a * form * (1 - u01((aft - 0.5) / 0.25)); g.save(); g.translate(x + shake, sy); g.rotate(PI / 2); dspear(g, L * (0.4 + 0.6 * form), p.big ? 8 : 7); g.restore(); }      // 빚어져 떨어지는 큰 창
  if (aft > 0) { for (k = 0; k < 3; k++) { var q = u01(aft * 1.6 - k * 0.18); if (q <= 0 || q >= 1) continue; var R = 8 + q * 70; g.globalAlpha = a * (1 - q); g.strokeStyle = FK.vio; g.lineWidth = 4 * (1 - q) + 1; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.42, 0, 0, PI * 2); g.stroke(); }      // 보랏빛 울림과 검은 번개
    for (i = 0; i < (p.lean ? 3 : 6); i++) { var an2 = i * PI / 3 + 0.4, e = u01(aft * 2); g.globalAlpha = a * (1 - aft) * (V.calmN ? 0.6 : 0.5 + 0.5 * sin(el * 50 + i)); g.strokeStyle = i % 2 ? FK.dark : FK.vio; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + 2); for (k = 1; k <= 4; k++) g.lineTo(x + cos(an2) * 12 * k * e + (hs(k + i * 5, p.sd) - 0.5) * 8, y + 2 + sin(an2) * 5 * k * e + (hs(k + i * 7, p.sd) - 0.5) * 6); g.stroke(); } }
  g.globalAlpha = 1;
} });
function frank(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frank', own: 1,
    cast: function (c) { cast0(c, FK.vio, 'rise', 0.3, 3); c.sfx('dark'); },
    mark: function (c, e) { var T = e.dur || 0.6; c.fx('frank_spear', { x: c.cx, y: c.cy, hit: T, big: big, lean: c.lite, dur: T + 1.2 }); c.at(max(0, T - 0.15), function () { c.sfx('fallWhistle'); }); },
    beat: function (c) {
      c.boom('dark').sfx('quakeHit').shake(big ? 0.4 : 0.3).stop(0.07).flash(FK.vio, 0.16).light(c.cx, c.cy, 44, FK.vio, 0.8, 0.35);
      c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: big ? 32 : 26, n: 8, c: FK.vio, dur: 2 }); c.burst(c.cx, c.cy - 0.3, [FK.vio, FK.vhi, FK.dark], big ? 12 : 9, { spd: 80, up: 50, life: 0.5, grav: 140, size: 2 });
      c.at(0.4, function () { c.sfx('zap'); });
    } });
}
frank('w_frank', false); frank('w_frank_x', true);
})();
