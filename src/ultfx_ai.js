// 명품 필살기 (ai): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   만화와 웹툰에서 온 아홉 사람. 얼굴 대신 물건 · 그림자 · 움직임으로:
//   오션 마스터 = 삼지창과 땅을 덮는 큰 물결, 엔도르시 = wingheel.js, 밤 = glasslily.js,
//   쿤 = glassshutter.js, 라크 = 큰 창의 돌진과 꿰뚫린 바위, 베르 = glasshorn.js, 최종인 = 불로 빚은 창과 불기둥,
//   라이 = 갑옷을 찌그러뜨리는 힘(redpress.js), 프랑켄슈타인 = 하늘에서 떨어지는 보랏빛 큰 창
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, K = '#14121a';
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
// 공용 늦은 터짐 표(wi_fx3 의 latecore · lateburst)는 이 사람들에게 얹지 않는다: 제 그림으로 그 순간을 그린다
function face(c) { var ex = 0, en = 0; if (c.u) c.near(c.u.x, c.u.y, 40, function (x) { ex += x; en++; }, 12); return en ? (ex / en < c.ux ? -1 : 1) : c.s0; }      // 제 몸에 거는 기술: 적이 많은 쪽을 본다
function ownLate(c) { var fx0 = c.fx; c.fx = function (k) { return /^wi3_late/.test(k) ? null : fx0.apply(c, arguments); }; }
function ring(cx, cy, r, ry, n) { var P = [], k; for (k = 0; k <= n; k++) P.push([cx + cos(k * PI * 2 / n) * r, cy + sin(k * PI * 2 / n) * ry]); return P; }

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

// 보랏빛 창은 예고 칸 위에서만 움직이고 박자가 온 뒤에 꽂힌다.
function frank(sid, big) {
  if (!DS.SKILLS[sid]) return;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'frank', own: 1,
    motion: big ? '시계의 빗장을 깨뜨리는 창' : '갈고리를 펴고 떨어지는 창',
    cast: function (c) {
      cast0(c, '#9853ee', 'rise', big ? .5 : .3, 3);
      DS.starSpike.start(c, big);
    },
    beat: function (c) { DS.starSpike.land(c); },
    cancel: function (c) { c.spike.cut = true; DS.ultMotion.cancelPose(c, c.spike); }
  });
}
frank('w_frank', false); frank('w_frank_x', true);
})();
