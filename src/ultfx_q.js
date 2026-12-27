// 명품 필살기 (q): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   옛 이야기의 열 사람. 그 사람의 이야기에서 한 장면씩:
//   장보고 = 항구를 잇는 돛배, 레오니다스 = 창 사이에 맞물리는 청동 방패, 칭기즈 칸 = 지평선에서 밀려오는 말떼,
//   항우 = 솥을 깨고 뛰어올라 내리찍는 장수의 그림자, 아킬레우스 = 청동 방패와 두 말, 서산대사 = 물고기 풍경과 눈 덮인 산문,
//   사명대사 = 주먹마다 울리는 큰 종, 왕건 = 상륙 널판과 아군이 달려온 물길, 권율 = 행주치마로 나른 돌의 소나기, 양만춘 = 성루의 각궁과 봉화 아래 펼쳐지는 금빛 날개
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff';
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow, lens = U.lens;
// 둥근 덩이 (네 굽이 곡선)
function blob(g, x, y, rx, ry) { g.beginPath(); g.moveTo(x + rx, y); g.quadraticCurveTo(x + rx, y + ry, x, y + ry); g.quadraticCurveTo(x - rx, y + ry, x - rx, y); g.quadraticCurveTo(x - rx, y - ry, x, y - ry); g.quadraticCurveTo(x + rx, y - ry, x + rx, y); g.closePath(); }
function puff(g, x, y, r, col, a) { g.globalAlpha = a; g.fillStyle = col; blob(g, x, y, r, r * 0.8); g.fill(); blob(g, x - r * 0.7, y + r * 0.2, r * 0.6, r * 0.5); g.fill(); blob(g, x + r * 0.7, y + r * 0.25, r * 0.55, r * 0.45); g.fill(); }
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
// 굵은 띠: 점들을 따라 두께가 w0 → w1 로 바뀌는 매끈한 띠. 어두운 테 · 몸빛 · 밝은 심의 세 겹 (ribbon 은 한 겹)
function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }
// 공용 늦은 터짐 표(wi_fx3 의 latecore · lateburst)는 이 사람들에게 얹지 않는다: 제 그림으로 그 순간을 그린다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function poly(g, P) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); g.fill(); }
function wave3(g, x, y, Lw, a, c1, c2, ph) { var P = [], i; for (i = 0; i <= 12; i++) P.push([x - Lw / 2 + Lw * i / 12, y + sin(i * 1.3 + ph) * 2]); band(g, P, 1.6, 1.6, c2, c1, W, a); }

// 첫 바람과 보호막의 순서가 서로 다르다. 항구와 배는 searoad.js에서 그린다.
function jangbogo(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'jangbogo', own: 1,
    motion: big ? '세 항구를 잇는 붉은 돛' : '순풍을 탄 흰 돛',
    cast: function (c) { cast0(c, '#ffd24a', 'rise', 0.3, 3); c.sfx('water'); DS.searoad.start(c, big); },
    pulse: function (c) { DS.searoad.arrive(c, false); },
    beat: function (c, i, last) {
      DS.searoad.arrive(c, last);
      c.boom('buff').light(c.ux, c.uy, big ? 40 : 32, '#ffd24a', 0.65, 0.4);
    },
    cancel: function (c) { DS.searoad.cancel(c); }
  });
}
jangbogo('w_jangbogo', false); jangbogo('w_jangbogo_x', true);

// ───────── 레오니다스 · 먼저 거는 강화에 따라 청동 방패와 창의 순서를 바꾼다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('leonidas',big),{tier:big?5:4,guest:'leonidas',own:1,
    motion:big?'붉은 창을 방패로 감싸기':'',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shieldWall.start(c,big);
    },
    pulse:function(c){DS.shieldWall.ready(c,false);},
    beat:function(c,i,last){DS.shieldWall.ready(c,last);},
    cancel:function(c){DS.shieldWall.cancel(c);}
  });
});

// ───────── 칭기즈 칸 · 지평선에서 말떼가 흙먼지를 일으키며 밀려오고, 말 위에서 쏜 화살이 적마다 꽂힌다 ─────────
var GK = { horse: '#6a4228', hdk: '#2a180c', mane: '#1a120a', rider: '#3a4a6a', dust: '#c8b48a', arrow: '#2a2018', feather: '#e8e0d0' };
function horse(g, s, ph) {      // 달리는 말의 옆모습 (앞이 +x) 과 탄 사람
  var k = sin(ph);
  [[-9, 1, 1], [-6, 1, -1], [7, 1, -1], [10, 1, 1]].forEach(function (L) { band(g, [[L[0] * s, 3 * s], [(L[0] + L[2] * k * 3) * s, 8 * s], [(L[0] + L[2] * k * 5) * s, 12 * s]], 1.4 * s, 1 * s, GK.hdk, GK.horse, 0, 1); });
  band(g, [[-13 * s, -1 * s], [-18 * s, 2 * s + k * s], [-20 * s, 6 * s]], 2 * s, 0.8 * s, GK.mane, GK.mane, 0, 1);      // 꼬리
  g.fillStyle = GK.hdk; blob(g, 0, 0, 14 * s, 5.6 * s); g.fill(); g.fillStyle = GK.horse; blob(g, 0, 0, 12.6 * s, 4.4 * s); g.fill();
  band(g, [[9 * s, -1 * s], [13 * s, -7 * s], [17 * s, -9 * s]], 3.6 * s, 2.4 * s, GK.hdk, GK.horse, 0, 1);      // 목과 머리
  g.fillStyle = GK.hdk; blob(g, 18.5 * s, -8.4 * s, 3.4 * s, 2.2 * s); g.fill(); g.fillStyle = GK.mane; poly(g, [[10 * s, -4 * s], [14 * s, -10 * s], [12 * s, -4 * s]]);
  g.fillStyle = GK.rider; blob(g, -1 * s, -7 * s, 3.4 * s, 4.4 * s); g.fill(); g.fillStyle = GK.hdk; blob(g, -0.4 * s, -13 * s, 2.4 * s, 2.4 * s); g.fill();
}
X.kind('genghis_herd', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.25), i, n = p.lean ? 4 : p.n, q, px, py, s = p.s, sc;
  for (i = 0; i < n; i++) {
    q = out(u01(f * 1.25 - hs(i, p.sd) * 0.2)); sc = 0.7 + (i % 3) * 0.22; px = x - s * 110 + s * q * 150 + s * (i % 2) * 14; py = y - 30 + (i % 3) * 16 + (hs(i + 4, p.sd) - 0.5) * 8;
    g.globalAlpha = a * 0.45; g.fillStyle = GK.dust; blob(g, px - s * 22 * sc, py + 10 * sc, 14 * sc, 5 * sc); g.fill();
    g.globalAlpha = a; g.save(); g.translate(px, py); if (s < 0) g.scale(-1, 1); horse(g, sc, V.calmN ? 0 : f * 26 + i); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('genghis_arrow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), sx = t[0] - p.s * 60, sy = t[1] - 40, q = out(u01(f / 0.4)), px = sx + (t[0] - sx) * q, py = sy + (t[1] - 8 - sy) * q - sin(PI * q) * 10, a = f < 0.8 ? 1 : (1 - f) / 0.2;
  frame(g, px, py, Math.atan2(t[1] - 8 - sy, t[0] - sx), function () { g.globalAlpha = a * 0.4; g.fillStyle = GK.feather; lens(g, -26 * q, 0, 1.4); g.fill(); g.globalAlpha = a; g.fillStyle = GK.arrow; g.fillRect(-12, -0.7, 14, 1.4); poly(g, [[2, -2.2], [6, 0], [2, 2.2]]); g.fillStyle = GK.feather; poly(g, [[-12, 0], [-15, -2.6], [-10, 0], [-15, 2.6]]); });
  g.globalAlpha = 1;
} });
function genghis(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'genghis', own: 1,
    cast: function (c) { cast0(c, GK.dust, 'back', 0.3, 3); c.sfx('charge'); c.fx('genghis_herd', { x: c.cx, y: c.cy, s: c.s0, n: big ? 9 : 7, lean: c.lite, dur: 1.3 }); },
    beat: function (c) {
      var k = 0;
      c.hits(function (x, y, j, u) { c.fx('genghis_arrow', { x: x, y: y, tid: u && u.id, lx: x, ly: y, s: c.s0, d: k * 0.05, dur: 0.55 }); k++; }, big ? 6 : 4);
      c.at(0.25, function () { c.boom('arrow').shake(big ? 0.28 : 0.2).stop(0.05); c.hits(function (x, y) { c.burst(x, y - 0.3, [GK.dust, W, GK.arrow], 3, { spd: 50, up: 14, life: 0.3, size: 2 }); }, 6); });
      c.at(0.1, function () { c.sfx('step').shake(0.14); });
    } });
}
genghis('w_genghis', false); genghis('w_genghis_x', true);

// ───────── 항우 · 뒤에서 배가 가라앉고 머리 위의 솥이 깨져 흩어진다. 큰 창을 든 장수의 그림자가 화면 높이로 뛰어올라 내리찍는다 ─────────
var XY = { bronze: '#a8782a', bdk: '#4a3010', bhi: '#e8c06a', verd: '#4a8a6a', sea: '#2a6ab8', boat: '#5a3a1c', fire: '#ff6a2a', crack: '#2a1a10' };
function ding(g, s) {      // 청동 솥: 둥근 배, 고리 손잡이 둘, 짧은 다리 셋
  g.fillStyle = XY.bdk; [-7, 0, 7].forEach(function (lx) { poly(g, [[(lx - 2) * s, 6 * s], [(lx + 2) * s, 6 * s], [(lx + 1.2) * s, 13 * s], [(lx - 1.2) * s, 13 * s]]); });
  band(g, [[-12 * s, -6 * s], [-17 * s, -11 * s], [-12 * s, -14 * s], [-9 * s, -8 * s]], 1.6 * s, 1.6 * s, XY.bdk, XY.bronze, 0, 1); band(g, [[12 * s, -6 * s], [17 * s, -11 * s], [12 * s, -14 * s], [9 * s, -8 * s]], 1.6 * s, 1.6 * s, XY.bdk, XY.bronze, 0, 1);
  g.fillStyle = XY.bdk; g.beginPath(); g.moveTo(-14 * s, -7 * s); g.lineTo(14 * s, -7 * s); g.quadraticCurveTo(15 * s, 10 * s, 0, 10 * s); g.quadraticCurveTo(-15 * s, 10 * s, -14 * s, -7 * s); g.closePath(); g.fill();
  g.fillStyle = XY.bronze; g.beginPath(); g.moveTo(-12.6 * s, -6 * s); g.lineTo(12.6 * s, -6 * s); g.quadraticCurveTo(13.4 * s, 8.6 * s, 0, 8.6 * s); g.quadraticCurveTo(-13.4 * s, 8.6 * s, -12.6 * s, -6 * s); g.closePath(); g.fill();
  g.fillStyle = XY.verd; g.fillRect(-12 * s, -1.6 * s, 24 * s, 2.2 * s); g.fillStyle = XY.bhi; g.fillRect(-13 * s, -7 * s, 26 * s, 1.6 * s); blob(g, -7 * s, 3 * s, 2 * s, 1.4 * s); g.fill();
}
X.kind('xiang_vow', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.05, 0.25), brk = u01((f - 0.32) / 0.4), i, s = p.s;
  for (i = 0; i < 2; i++) { var sink = u01(f * 1.5 - i * 0.2), bx = x - s * (26 + i * 24), by = y - 16 + i * 8 + sink * 10;      // 뒤에서 가라앉는 배
    g.save(); g.beginPath(); g.rect(bx - 30, by - 40, 60, 44 - sink * 6); g.clip(); g.globalAlpha = a; g.translate(bx, by); g.rotate(s * sink * 0.5); g.fillStyle = XY.boat; poly(g, [[-14, -2], [14, -2], [10, 4], [-10, 4]]); g.fillRect(-0.6, -14, 1.2, 12); g.restore();
    wave3(g, bx, by + 4, 36, a, XY.sea, '#163a7a', f * 10 + i); }
  g.save(); g.translate(x, y - 28);
  if (brk <= 0) { g.globalAlpha = a * 0.3; g.fillStyle = XY.bhi; blob(g, 0, 0, 30, 22); g.fill(); g.globalAlpha = a; ding(g, p.big ? 2.1 : 1.8); }
  else for (i = 0; i < 7; i++) { var an = -PI / 2 + (i - 3) * 0.6, d = out(brk) * 44; g.save(); g.translate(cos(an) * d, sin(an) * d * 0.6 + brk * brk * 34); g.rotate(brk * (i - 3)); g.globalAlpha = a * (1 - brk * 0.6); g.fillStyle = i % 2 ? XY.bronze : XY.bdk; poly(g, [[-7, -5], [7, -3], [4, 7], [-5, 5]]); g.fillStyle = XY.bhi; g.fillRect(-2, -2, 3, 1); g.restore(); }      // 깨져 흩어지는 솥
  g.restore(); g.globalAlpha = 1;
} });
function warlord(g, s, down, col) {      // 큰 창을 든 장수의 그림자: 투구 깃 · 날리는 망토 · 접은 다리(공중) · 두 손의 긴 극 (down 이면 날이 아래)
  g.fillStyle = col;
  poly(g, [[-4 * s, -13 * s], [-18 * s, -10 * s - (down ? 10 * s : 0)], [-22 * s, 2 * s - (down ? 10 * s : 0)], [-12 * s, 4 * s], [-4 * s, -2 * s]]);      // 망토
  poly(g, [[-7 * s, -15 * s], [7 * s, -15 * s], [6 * s, 3 * s], [-6 * s, 3 * s]]); blob(g, 0, -20 * s, 5.4 * s, 5.4 * s); g.fill();
  poly(g, [[-2 * s, -24 * s], [-9 * s, -33 * s], [-6 * s, -35 * s], [2 * s, -25 * s]]);      // 투구 깃
  if (down) { poly(g, [[-6 * s, 2 * s], [-1 * s, 2 * s], [-3 * s, 15 * s], [-8 * s, 15 * s]]); poly(g, [[1 * s, 2 * s], [6 * s, 2 * s], [8 * s, 15 * s], [3 * s, 15 * s]]); }
  else { poly(g, [[-6 * s, 1 * s], [0, 1 * s], [-7 * s, 9 * s], [-11 * s, 6 * s]]); poly(g, [[0, 1 * s], [6 * s, 1 * s], [9 * s, 8 * s], [4 * s, 10 * s]]); }      // 공중에서는 무릎을 접는다
  g.save(); g.translate(4 * s, -11 * s); g.rotate(down ? 0.08 : PI - 0.9); g.fillRect(-1.6 * s, -26 * s, 3.2 * s, 48 * s); poly(g, [[-4.4 * s, 20 * s], [4.4 * s, 20 * s], [0, 40 * s]]); poly(g, [[1.6 * s, 14 * s], [11 * s, 8 * s], [8 * s, 20 * s], [1.6 * s, 22 * s]]); g.restore();
}
X.kind('xiang_leap', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 뛰어올라 (0 ~ 0.5) 가까이 커졌다가 잠깐 멈추고 (~ 0.6) 내리찍는다 (~ 0.8). 위가 좁으면 덜 오르고 더 커진다
  var h = f < 0.5 ? out(f / 0.5) : f < 0.6 ? 1 : 1 - Math.pow(u01((f - 0.6) / 0.2), 2), down = f >= 0.55, H = V.cam ? Math.min(60, Math.max(10, y - V.cam.y - 40)) : 50, yy = y + 6 - H * h, a = u01(f / 0.08) * (f < 0.85 ? 1 : (1 - f) / 0.15), s = (p.big ? 0.82 : 0.74) * (1 + 0.3 * h), i;
  if (f > 0.6 && f < 0.8) { g.globalAlpha = a * 0.5; g.fillStyle = W; for (i = 0; i < 4; i++) { g.save(); g.translate(x + (i - 1.5) * 8, yy - 40 * s); g.rotate(PI / 2); lens(g, -26, 10, 1.3); g.fill(); g.restore(); } }      // 떨어지는 빠르기의 줄
  g.save(); g.translate(x, yy); g.globalAlpha = a * 0.6; g.save(); g.scale(1.12, 1.08); warlord(g, s, down, XY.fire); g.restore(); g.globalAlpha = a; warlord(g, s, down, '#1a0c06'); g.restore();
  g.globalAlpha = 1;
} });
function xiangyu(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'xiangyu', own: 1,
    cast: function (c) { cast0(c, XY.bronze, 'rise', 0.3, 4); c.sfx('shout'); c.fx('xiang_vow', { x: c.ux, y: c.uy, s: c.s0, big: big, dur: 1.4 }); },
    beat: function (c) {
      c.at(0.45, function () { c.boom('shieldSlam').shake(0.18).light(c.o[0], c.o[1] - 2, 30, XY.bhi, 0.6, 0.2); });
      c.at(0.55, function () { c.sfx('leap'); c.fx('xiang_leap', { x: c.o[0], y: c.o[1], big: big, dur: 0.5 }); });
      c.at(0.7, function () { if (!c.calm) c.pose('hop', 0.3, 7); c.sfx('fallWhistle');
        c.at(0.25, function () { c.boom('quakeHit').shake(big ? 0.5 : 0.36).stop(big ? 0.09 : 0.07).flash(XY.fire, 0.25).light(c.o[0], c.o[1], big ? 48 : 38, XY.fire, 0.85, 0.35);
          c.fx('crack', { x: c.o[0], y: c.o[1] + 0.3, r: big ? 40 : 32, n: 10, c: XY.fire, dur: 2.2 }); c.fx('shock', { x: c.o[0], y: c.o[1] + 0.2, r0: 6, r: big ? 46 : 36, w: 5, c: XY.bhi, dur: 0.5 });
          c.burst(c.o[0], c.o[1], [XY.crack, XY.bronze, XY.fire], big ? 16 : 12, { spd: 80, up: 80, life: 0.6, grav: 160, size: 3 }); }); });
    } });
}
xiangyu('w_xiangyu', false); xiangyu('w_xiangyu_x', true);

// 기본은 한순간에 다섯 번, 각성은 따로 여섯 번. 창과 방패는 bronze.js에서 그린다.
function achilles(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'achilles', own: 1,
    motion: big ? '두 말이 달려와 여섯 번 찌르기' : '창 다섯 자루를 한꺼번에 찌르기',
    cast: function (c) { cast0(c, '#ffc54b', 'back', big ? .11 : .07, 3); c.sfx('swoosh'); DS.bronze.start(c, big); },
    pulse: function (c) { DS.bronze.tap(c, false); },
    beat: function (c, i, last) { DS.bronze.tap(c, last); },
    cancel: function (c) { DS.bronze.cancel(c); }
  });
}
achilles('w_achilles', false); achilles('w_achilles_x', true);

// 서산대사의 풍경과 산문은 templebell.js에서 첫 가호부터 따로 그린다.

// ───────── 사명대사 · 등 뒤의 큰 종이 주먹마다 울리고, 울림이 둘레로 번진다. 마지막 주먹에 종이 크게 운다 (각성은 종에 금빛이 서린다) ─────────
var SM = { bronze: '#7a8a5a', bdk: '#2a3220', bhi: '#c8d8a0', gold: '#ffd24a', skin: '#f2d6b0', robe: '#8a5a3a', ring: '#e8f0c8' };
function bell(g, s, swing, gold) {      // 범종: 둥근 머리, 아래로 벌어진 몸, 띠 셋 (글자 없음)
  g.save(); g.rotate(swing);
  g.fillStyle = SM.bdk; g.fillRect(-2 * s, -20 * s, 4 * s, 4 * s); g.beginPath(); g.moveTo(-9 * s, -16 * s); g.quadraticCurveTo(0, -22 * s, 9 * s, -16 * s); g.lineTo(12 * s, 6 * s); g.lineTo(-12 * s, 6 * s); g.closePath(); g.fill();
  g.fillStyle = gold ? '#c8a84a' : SM.bronze; g.beginPath(); g.moveTo(-8 * s, -15 * s); g.quadraticCurveTo(0, -20.6 * s, 8 * s, -15 * s); g.lineTo(10.8 * s, 5 * s); g.lineTo(-10.8 * s, 5 * s); g.closePath(); g.fill();
  g.fillStyle = SM.bdk; [-11, -4, 3].forEach(function (yy) { g.fillRect(-10 * s, yy * s, 20 * s, 1.2 * s); }); g.fillStyle = gold ? SM.gold : SM.bhi; g.fillRect(-7 * s, -14 * s, 2 * s, 16 * s); blob(g, 0, -7.6 * s, 2.4 * s, 2.4 * s); g.fill();
  g.restore();
}
X.kind('sam_bell', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var a = X.env(f, 0.06, 0.2), i, e, sw = V.calmN ? 0 : sin(f * 30) * 0.08 * (1 - f);
  g.globalAlpha = a; g.save(); g.translate(x - p.s * 6, y - 20); bell(g, p.big ? 1.6 : 1.35, sw, p.big); g.restore();
  for (i = 0; i < p.rings.length; i++) { e = u01((f * p.dur - p.rings[i]) / 0.5); if (e <= 0 || e >= 1) continue; var R = (i === p.rings.length - 1 ? 56 : 32) * out(e), P = [], k;
    for (k = 0; k <= 16; k++) P.push([x + cos(k * PI / 8) * R, y + 2 + sin(k * PI / 8) * R * 0.45]); band(g, P, 2.4 * (1 - e) + 0.6, 2.4 * (1 - e) + 0.6, SM.bdk, p.big ? SM.gold : SM.ring, 0, 1 - e); }      // 종소리의 울림
  g.globalAlpha = 1;
} });
function samyeong(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'samyeong', own: 1,
    cast: function (c) { cast0(c, SM.bronze, 'sink', B[0], 3); c.fx('sam_bell', { x: c.ux, y: c.uy, s: c.s0, big: big, rings: B.map(function (b) { return b; }), dur: B[B.length - 1] + 0.6 }); },
    beat: function (c, i, last) {
      if (!c.calm) c.lunge(c.dx, c.dy);
      c.hits(function (x, y) { c.burst(x, y - 0.3, [SM.skin, W, SM.bronze], last ? 5 : 3, { spd: 70, up: 14, life: 0.3, size: 2 }); }, 6);
      c.sfx(last ? 'holy' : 'punch').light(c.o[0], c.o[1] - 1, last ? 40 : 24, big ? SM.gold : SM.ring, last ? 0.75 : 0.45, 0.2);
      if (last) c.shake(big ? 0.34 : 0.24).stop(big ? 0.07 : 0.05);
    } });
}
samyeong('w_samyeong', false); samyeong('w_samyeong_x', true);

// ───────── 왕건 · 함께 내린 사람과 방어가 오른 사람은 각각 전투에서 읽는다.
[false,true].forEach(function(big){
  X.reg(DS.wiUlt('wanggeon',big),{tier:big?5:4,guest:'wanggeon',own:1,
    motion:big?'세 깃발을 한 줄로 잇기':'뱃머리에서 널판 내리기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.shoreParty.start(c,big);
    },
    beat:function(c,i,last){DS.shoreParty.land(c,last);},
    cancel:function(c){DS.shoreParty.cancel(c);}
  });
});

// ───────── 권율 · 화면 너비의 산성 성벽 위로 행주치마에 돌을 담아 나르는 사람들이 오가고, 크고 작은 돌이 소나기처럼 세 번 쏟아진다 (각성은 돌에 불이 붙는다) ─────────
var GW = { wall: '#8a8070', wdk: '#3a342c', whi: '#c8bca8', rock: '#7a6a58', rdk: '#2a241c', rhi: '#b8a890', flag: '#2f4f8a', fire: '#ff7a2a', man: '#2a2018', apron: '#e8dcc0' };
X.kind('gwon_wall', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 땅 쪽에 그려 사람들이 그 앞에 선다
  var a = X.env(f, 0.08, 0.2), up = out(u01(f / 0.2)), i, s = p.s, top = y - 6 - 16 * up, L = x - 170, R = x + 170;
  g.globalAlpha = a; g.fillStyle = GW.wdk; g.fillRect(L, top - 1, R - L, y + 8 - top); g.fillStyle = GW.wall; g.fillRect(L, top, R - L, y + 6 - top);
  g.fillStyle = GW.wdk; for (i = 0; i < 4; i++) { var yy = top + 5 + i * 6; if (yy > y + 4) break; g.fillRect(L, yy, R - L, 1); for (var j = 0; j < 22; j++) g.fillRect(L + j * 16 + (i % 2) * 8, yy - 6, 1, 6); }      // 엇갈린 돌 결
  for (i = 0; i < 22; i++) { g.fillStyle = GW.wdk; g.fillRect(L + i * 16, top - 7, 10, 7); g.fillStyle = GW.whi; g.fillRect(L + i * 16 + 1, top - 6, 8, 1.4); }      // 성가퀴
  g.fillStyle = GW.wdk; g.fillRect(x - s * 30, top - 40, 1.6, 34); g.fillStyle = GW.flag; poly(g, [[x - s * 30, top - 40], [x - s * 46, top - 35 + sin(f * 9) * 2], [x - s * 30, top - 29]]);
  for (i = 0; i < (p.lean ? 3 : 6); i++) {      // 행주치마에 돌을 담아 나르는 사람들의 그림자
    var ph = (f * 0.5 + i / 6 + hs(i, 3) * 0.1) % 1, mx = x - s * 70 + s * ph * 170 + (i % 2 ? 0 : s * 8), my = top + 3, bob = V.calmN ? 0 : Math.abs(sin(f * 22 + i)) * 1.6;
    g.globalAlpha = a * u01((1 - Math.abs(ph - 0.5) * 2) * 4); g.save(); g.translate(mx, my); g.scale(1.6, 1.6); g.translate(-mx, -my); g.fillStyle = GW.man;
    poly(g, [[mx - 3, my - 8 - bob], [mx + 3, my - 8 - bob], [mx + 5.5, my], [mx - 5.5, my]]); blob(g, mx, my - 11 - bob, 2.4, 2.4); g.fill(); blob(g, mx - s * 1.6, my - 13.4 - bob, 1.4, 1.2); g.fill();
    g.fillStyle = GW.apron; blob(g, mx + s * 3.4, my - 5 - bob, 3.4, 2.6); g.fill(); g.fillStyle = GW.rock; blob(g, mx + s * 3.2, my - 6.4 - bob, 1.4, 1.1); g.fill(); blob(g, mx + s * 4.6, my - 6 - bob, 1.1, 0.9); g.fill(); g.restore();
  }
  g.globalAlpha = 1;
} });
X.kind('gwon_stone', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 성에서 솟아 떨어지는 돌 소나기 (닿는 때가 박자와 같다)
  var q = u01(f), sx = (p.x0 - p.x) * 16, sy = (p.y0 - p.y) * 16 - 18, i, n = p.lean ? 5 : p.big ? 16 : 13;
  for (i = 0; i < n; i++) { var lag = hs(i + 30, p.sd) * 0.18, qq = u01((q - lag) / (1 - lag)); if (qq <= 0) continue;
    var ox = (hs(i, p.sd) - 0.5) * 70, oy = (hs(i + 4, p.sd) - 0.5) * 34, bx = sx + (hs(i + 12, p.sd) - 0.5) * 80, px = x + bx * (1 - qq) + ox * qq, py = y - 6 + sy * (1 - qq) + oy * qq - sin(PI * qq) * 44, r = 2 + Math.pow(hs(i + 8, p.sd), 2) * 7;
    if (p.big) { g.globalAlpha = 0.85; g.fillStyle = GW.fire; frame(g, px, py, Math.atan2(oy - sy - PI * 44 * cos(PI * qq), ox - bx) + PI, function () { lens(g, 0, r * 3.4, r * 0.9); g.fill(); }); }
    g.globalAlpha = 1; g.fillStyle = GW.rdk; blob(g, px, py, r + 1.1, r * 0.85 + 1.1); g.fill(); g.fillStyle = GW.rock; blob(g, px, py, r, r * 0.85); g.fill(); g.fillStyle = GW.rhi; blob(g, px - r * 0.3, py - r * 0.3, r * 0.34, r * 0.24); g.fill(); }
  g.globalAlpha = 1;
} });
function gwonyul(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'gwonyul', own: 1,
    cast: function (c) { cast0(c, GW.whi, 'rise', 0.3, 3); c.sfx('shout'); c.fx('gwon_wall', { x: c.ux, y: c.uy, s: c.s0, lean: c.lite, dur: 2.2 }); },
    mark: function (c, e) { var T = 0.55; B.forEach(function (b) { c.fx('gwon_stone', { x: c.cx, y: c.cy, x0: c.ux, y0: c.uy, big: big, lean: c.lite, d: max(0, e.dur + b - T), dur: T }); }); },
    beat: function (c, i, last) {
      c.boom('quakeHit').shake(last ? (big ? 0.4 : 0.3) : 0.18).light(c.cx, c.cy, 34, big ? GW.fire : GW.whi, 0.6, 0.2);
      c.burst(c.cx, c.cy, [GW.rock, GW.rdk, big ? GW.fire : GW.rhi], last ? 12 : 8, { spd: 70, up: 60, life: 0.5, grav: 160, size: 3 });
      if (last) c.fx('crack', { x: c.cx, y: c.cy + 0.3, r: 32, n: 8, c: big ? GW.fire : GW.whi, dur: 2 });
    } });
}
gwonyul('w_gwonyul', false); gwonyul('w_gwonyul_x', true);

// ───────── 양만춘 · 화살은 모으는 동안 떠나서 실제 판정과 동시에 닿는다.
[false,true].forEach(function(big){
  var sid=DS.wiUlt('yangmanchun',big),S=DS.SKILLS[sid];if(!S)return;
  U.combo(sid,{beats:[big?.75:.6],w:[1],desc:S.desc});
  X.reg(sid,{tier:big?5:4,guest:'yangmanchun',own:1,
    motion:big?'봉화 아래 금빛 활 펴기':'성벽에서 각궁 당기기',
    cast:function(c){
      if(DS.WI_FXH&&DS.WI_FXH.con)DS.WI_FXH.con(c);
      DS.fortressBow.start(c,big);
    },
    beat:function(c,i,last){DS.fortressBow.hit(c,last);},
    cancel:function(c){DS.fortressBow.cancel(c);}
  });
});
})();
