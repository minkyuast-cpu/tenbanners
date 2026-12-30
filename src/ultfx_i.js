// 명품 필살기 (i): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   주먹이 아닌 것이 많은 사람들. 서로 멀게:
//   상디 = 불붙은 다리가 둘레를 휘감는 돌려차기, 네즈코 = 분홍 불꽃이 피었다 터지고 걷어차기, 샹치 = 열 개의 고리가 돌다가 사방으로 날아갔다 돌아온다,
//   포 = 새끼손가락 하나에 땅을 타고 번지는 금빛 물결과 복숭아 꽃잎, 타이렁 = 적마다 세 줄 발톱 자국과 굳는 몸,
//   이소룡 = 번개 같은 발차기 넷, 멈춤, 1인치 주먹에 물결이 퍼진다 (얼굴은 그리지 않는다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs;
var u01 = U.u01, out = U.out, frame = U.frame, follow = U.follow;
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
function cast0(c, col, pose, t, amp) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); c.a0 = c.ang; c.o = [c.ux, c.uy]; c.s0 = c.dx < -0.01 ? -1 : 1; c.dim(t + 0.6).castPose(col); if (!c.calm) c.pose(pose, t, amp); }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 굵은 띠: 점들을 따라 두께가 w0 → w1 로 바뀌는 매끈한 띠. 어두운 테 · 몸빛 · 밝은 심의 세 겹 (ribbon 은 한 겹)
function ribbon(g, P, w0, w1) {
  var n = P.length, L = [], R = [], i, a, b, dx, dy, m, w;
  for (i = 0; i < n; i++) { a = P[i ? i - 1 : 0]; b = P[i < n - 1 ? i + 1 : n - 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; w = w0 + (w1 - w0) * i / (n - 1 || 1); L.push([P[i][0] - dy / m * w, P[i][1] + dx / m * w]); R.push([P[i][0] + dy / m * w, P[i][1] - dx / m * w]); }
  g.beginPath(); g.moveTo(L[0][0], L[0][1]); for (i = 1; i < n; i++) g.lineTo(L[i][0], L[i][1]); for (i = n - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]); g.closePath(); g.fill();
}
function band(g, P, w0, w1, dark, core, hi, a) { g.globalAlpha = a; g.fillStyle = dark; ribbon(g, P, w0 + 1.4, w1 + 1.4); g.fillStyle = core; ribbon(g, P, w0, w1); if (hi) { g.fillStyle = hi; ribbon(g, P, w0 * 0.3, w1 * 0.3); } }
U.mi = { sj: 1.15, sjx: 1.12, nz: 1.11, nzx: 1.09, mo: 1, mox: 1.03, sc: 1.06, scx: 1.04, po: 1, pox: 1, tl: 1.26, tlx: 1.2 };      // 박자로 나눈 기술의 배수 (tools/skdmg.js 로 잰다)

// ───────── 상디 · 다리에 불을 붙여 둘레를 두 번 휘감고, 마지막에 크게 한 바퀴 (각성은 푸른 불꽃) ─────────
function sanji(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.35, 0.6, 0.95], w: [0.28, 0.28, 0.44], k: big ? U.mi.sjx : U.mi.sj, desc: S.desc.replace('둘레 2칸 적에게 기공', '불붙은 다리로 둘레 2칸 적을 세 번 휘감아 모두 기공') });
}
sanji('w_sanji', false); sanji('w_sanji_x', true);

// 발끝에서 번지는 분홍 꽃불은 roseheel.js에서 실제 두 타와 여섯 타에 맞춰 그린다.
function nezuko(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.4, 0.8], w: [0.4, 0.6], k: big ? U.mi.nzx : U.mi.nz, desc: S.desc.replace('뿌리고 걷어차 둘레 2칸 적에게 기공', '뿌려 꽃처럼 터뜨리고 걷어차 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '분홍 불꽃이 터지고 걷어차 둘레 2칸 적에게 모두 기공 260%') });
}
nezuko('w_nezuko', false); nezuko('w_nezuko_x', true);

// ───────── 진모리 · 몸을 돌려 앞으로 크게 긋는 뒤돌려차기의 궤적 (각성은 그 궤적 앞에서 푸른 용의 머리가 물고 지나간다) ─────────
var MO = { w: '#f4f8ff', bl: '#3a7af0', deep: '#0e1e5a', sky: '#9ad0ff', red: '#ff4a3a', cloud: '#e8eef8' };
function dragonHead(g, s, a) {      // 앞(+x)을 보는 용의 머리: 벌린 입 · 눈 · 뿔 · 수염
  g.globalAlpha = a; g.fillStyle = MO.deep; g.beginPath(); g.moveTo(-8 * s, -6 * s); g.quadraticCurveTo(4 * s, -11 * s, 14 * s, -5 * s); g.lineTo(9 * s, -1 * s); g.lineTo(14 * s, 3 * s); g.quadraticCurveTo(4 * s, 9 * s, -8 * s, 6 * s); g.closePath(); g.fill();
  g.fillStyle = MO.bl; g.beginPath(); g.moveTo(-6.5 * s, -4.8 * s); g.quadraticCurveTo(4 * s, -9.4 * s, 12 * s, -4.6 * s); g.lineTo(7.6 * s, -0.8 * s); g.lineTo(12 * s, 2.6 * s); g.quadraticCurveTo(4 * s, 7.6 * s, -6.5 * s, 4.8 * s); g.closePath(); g.fill();
  g.fillStyle = MO.w; g.fillRect(5 * s, -4.4 * s, 1.4 * s, 1.6 * s); g.fillRect(8 * s, -3.6 * s, 1.4 * s, 1.4 * s); g.fillRect(6 * s, 2 * s, 1.4 * s, 1.6 * s);      // 이빨
  g.fillStyle = MO.red; blob(g, 1.5 * s, -4.6 * s, 1.5 * s, 1.2 * s); g.fill();
  g.fillStyle = MO.sky; g.beginPath(); g.moveTo(-4 * s, -6 * s); g.quadraticCurveTo(-10 * s, -14 * s, -16 * s, -13 * s); g.quadraticCurveTo(-10 * s, -10 * s, -7 * s, -5 * s); g.closePath(); g.fill();
}
U.dragonHead=dragonHead;      // 뒤꿈치에서 솟아오르는 바람은 skyheel.js에서 그린다.
function mori(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (big) U.combo(sid, { beats: [0.42, 0.95], w: [0.45, 0.55], k: U.mi.mox, desc: '2칸 안의 적 하나를 뒤돌려 차고, 솟아올라 하늘에서 한 번 더 내려찍어 모두 기공 460%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 보스나 정예 앞에서는 세고 보통 적 앞에서는 약하다.' });
  else U.combo(sid, { beats: [0.42], w: [1], desc: S.desc });
}
mori('w_mori', false); mori('w_mori_x', true);

// ───────── 샹치 · 팔에 감긴 열 개의 고리가 둘레를 돌다가 사방으로 날아가 치고 돌아온다 (각성은 고리가 물결처럼 이어진다) ─────────
function shangchi(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.55, 0.95], w: [0.45, 0.55], k: big ? U.mi.scx : U.mi.sc, desc: S.desc.replace('휘둘러 둘레 2칸 적에게 기공', '돌리다 사방으로 던졌다 되받아 둘레 2칸 적에게 두 번 모두 기공').replace('둘레 2칸 적에게 기공 260%', '고리가 두 번 지나가 둘레 2칸 적에게 모두 기공 260%') });
}
shangchi('w_shangchi', false); shangchi('w_shangchi_x', true);
// 손끝에서 퍼지는 세 겹 물결은 peachchime.js에서 그린다.
function po(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [big ? 0.8 : 0.65], w: [1], k: big ? U.mi.pox : U.mi.po, desc: S.desc });
}
po('w_po', false); po('w_po_x', true);

// 타이렁의 눈표범 그림과 네 동작의 배율. 움직임은 scrollclaw.js에 둔다.
var TL = { fur: '#e8dcc8', sh: '#b8a890', spot: '#2a2420', deep: '#1a1410' };
U.snowLeap = function (g, s, run) {      // 옆모습 (앞이 +x): 앞다리는 앞으로, 뒷다리는 뒤로 뻗은 도약
  var k = sin(run) * 0.25;
  band(g, [[-16 * s, -1 * s], [-26 * s, -5 * s], [-34 * s, -2 * s], [-38 * s, -8 * s]], 2.6 * s, 1.6 * s, TL.deep, TL.fur, 0, 1);      // 긴 꼬리
  band(g, [[-12 * s, 2 * s], [-20 * s, 7 * s + k * 10], [-28 * s, 10 * s]], 2.8 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 뒷다리
  band(g, [[8 * s, 2 * s], [16 * s, 6 * s - k * 10], [24 * s, 6 * s]], 2.6 * s, 1.4 * s, TL.deep, TL.sh, 0, 1);      // 앞다리
  g.fillStyle = TL.deep; blob(g, -3 * s, 0, 17 * s, 6.6 * s); g.fill(); g.fillStyle = TL.fur; blob(g, -3 * s, 0, 15.6 * s, 5.4 * s); g.fill(); g.fillStyle = TL.sh; blob(g, -3 * s, 2.6 * s, 13 * s, 2.4 * s); g.fill();
  g.fillStyle = TL.deep; blob(g, 15 * s, -4 * s, 6.4 * s, 5.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, 15 * s, -4 * s, 5.2 * s, 4.2 * s); g.fill();
  g.fillStyle = TL.deep; g.beginPath(); g.moveTo(11 * s, -7 * s); g.lineTo(12.4 * s, -11 * s); g.lineTo(14.4 * s, -7.6 * s); g.fill(); g.fillRect(17.6 * s, -5.4 * s, 1.6 * s, 1.4 * s); g.fillRect(19.6 * s, -2.6 * s, 1.6 * s, 1.2 * s);
  [[-12, -2], [-7, 1.5], [-2, -2.4], [3, 1], [-15, 2], [7, -2]].forEach(function (q) { g.fillStyle = TL.spot; blob(g, q[0] * s, q[1] * s, 1.6 * s, 1.2 * s); g.fill(); g.fillStyle = TL.fur; blob(g, q[0] * s, q[1] * s, 0.7 * s, 0.5 * s); g.fill(); });      // 고리 얼룩
};
function tailung(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  U.combo(sid, { beats: [0.3, 0.44, 0.58, 0.85], w: [0.2, 0.2, 0.2, 0.4], k: big ? U.mi.tlx : U.mi.tl, desc: S.desc.replace('손끝으로 둘레 3칸 적에게 기공', '손끝으로 둘레 3칸 적을 네 번 할퀴어 모두 기공').replace('둘레 3칸 적에게 기공 230%', '둘레 3칸 적을 네 번 할퀴어 모두 기공 230%') });
}
tailung('w_tailung', false); tailung('w_tailung_x', true);

// ───────── 이소룡 · 얼굴 없이 빠르기와 멈춤으로: 번개 같은 발차기 넷, 숨을 멈춘 틈, 1인치 주먹에 물결이 퍼진다 ─────────
var BL = { y: '#ffd23a', blk: '#16141a', w: '#fffbe8', water: '#8ad8ff', deep: '#2a6ab8' };
X.kind('bl_kick', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), k = out(f / 0.12), a = f < 0.3 ? 1 : (1 - f) / 0.7;
  frame(g, t[0], t[1] - 6 + p.h, p.a, function () { g.save(); g.translate(-10, 0); g.scale(1, 0.55); U.moon(g, 28 * k, 5.4, BL.blk, BL.y, BL.y, a); g.restore(); g.globalAlpha = a; g.fillStyle = BL.w; g.fillRect(4, -0.5, 10 * k, 1); });
  g.globalAlpha = 1;
} });
X.kind('bl_inch', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var t = follow(V, p), push = out(f / 0.08), a = f < 0.5 ? 1 : (1 - f) / 0.5, i, e;
  frame(g, t[0] - p.s * (12 - 4 * push), t[1] - 8, p.s < 0 ? PI : 0, function () { fist(g, 1.1, '#f2d6b0', BL.blk, f < 0.3 ? 1 : 1 - (f - 0.3) / 0.7); });      // 겨우 한 뼘 움직이는 주먹
  for (i = 0; i < 4; i++) {      // 맞은 자리 뒤로 퍼지는 물결
    e = u01((f - 0.04 - i * 0.08) / 0.6); if (e <= 0 || e >= 1) continue;
    var R = (p.big ? 70 : 54) * out(e), P = [], k;
    for (k = 0; k <= 16; k++) P.push([t[0] + p.s * R * 0.25 + cos(k * PI / 8) * R * 0.6, t[1] + 2 + sin(k * PI / 8) * R * 0.28]);
    band(g, P, 2.2 * (1 - e) + 0.6, 2.2 * (1 - e) + 0.6, BL.deep, BL.water, BL.w, a * (1 - e));
  }
  e = u01((f - 0.05) / 0.5); if (e > 0 && e < 1) for (i = 0; i < (p.lean ? 4 : 7); i++) {      // 뒤로 솟는 물보라 왕관
    var sx = t[0] + p.s * (10 + i * 2.4), h = (p.big ? 30 : 22) * sin(PI * e) * (0.6 + hs(i, p.sd) * 0.6);
    frame(g, sx, t[1] - 2, -PI / 2 + p.s * (i - 3) * 0.22, function () { band(g, [[0, 0], [h * 0.5, 0], [h, 0]], 2.4, 0.6, BL.deep, BL.water, BL.w, a * (1 - e * 0.5)); });
  }
  g.globalAlpha = 1;
} });
function brucelee(sid, big) {
  var S = DS.SKILLS[sid]; if (!S || !S.beats) return; var B = S.beats, n = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: 'brucelee', own: 1,
    cast: function (c) { cast0(c, BL.y, 'sink', B[0], 2); c.sfx('swoosh'); },
    beat: function (c, i, last) {
      var T = tgt(c);
      if (!last) {
        c.fx('bl_kick', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, a: c.a0 + (i % 2 ? 0.5 : -0.5), h: i % 2 ? -8 : 2, dur: 0.25 });
        c.sfx('kick').light(T.x, T.y, 18, BL.y, 0.4, 0.08); if (!c.calm) c.lunge(c.dx, c.dy);
        if (i === n - 1) c.at(0.05, function () { c.dim(B[n] - B[n - 1] + 0.3); });      // 멈춘다
        return;
      }
      c.fx('bl_inch', { x: T.x, y: T.y, tid: T.id, lx: T.x, ly: T.y, s: c.s0, big: big, dur: big ? 1 : 0.85 });
      c.boom('punch').shake(big ? 0.4 : 0.28).stop(big ? 0.09 : 0.07).light(T.x, T.y, big ? 40 : 32, BL.water, 0.75, 0.3);
      c.spray(T.x, T.y - 0.2, [BL.water, BL.w, BL.deep], big ? 12 : 8, c.ang, 0.4, { spd: 130, up: 20, life: 0.45, size: 2 });
    } });
}
brucelee('w_brucelee', false); brucelee('w_brucelee_x', true);
})();
