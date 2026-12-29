// 명품 필살기 (k): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   쇼토 · 엔데버 · 엘사 · 매그니토 · 완다 · 닥터 스트레인지. 사람마다 한 장면을 따로 그린다 (붓은 (e) 와 같은 것을 이 파일에도 둔다).
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame, env = X.env;
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
// 마법진: 두 겹 고리와 돌아가는 눈금 (sq 는 납작한 정도)
function ring(g, r, col, a, rot, n, sq) {
  g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, 0, r, r * sq, 0, 0, TAU); g.stroke();
  g.lineWidth = 0.8; g.beginPath(); g.ellipse(0, 0, r * 0.72, r * 0.72 * sq, 0, 0, TAU); g.stroke();
  g.fillStyle = col; for (var i = 0; i < n; i++) { var t = rot + i * TAU / n; g.fillRect(cos(t) * r * 0.86 - 1, sin(t) * r * 0.86 * sq - 1, 2, 2); }
}
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 토도로키 쇼토 · 천공 빙벽 / 팽랭열파 ─────────
//   보통: 오른발로 밟자 얼음 금이 땅을 달리고, 맞은 자리에 반은 얼음 가시 반은 불길인 벽이 솟는다. 각성: 얼린 공기가 둥근 얼음 지붕이 되었다가 불로 터진다
var SH = { ice: '#a8e4ff', pale: '#effbff', deep: '#3a7ac8', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', core: '#7a1608' };
function spike(g, h, w, a) { g.globalAlpha = a; g.fillStyle = SH.deep; g.beginPath(); g.moveTo(-w, 0); g.lineTo(-w * 0.2, -h); g.lineTo(w * 0.5, -h * 0.55); g.lineTo(w, 0); g.fill(); g.fillStyle = SH.ice; g.beginPath(); g.moveTo(-w * 0.6, 0); g.lineTo(-w * 0.2, -h * 0.95); g.lineTo(w * 0.3, -h * 0.5); g.lineTo(w * 0.5, 0); g.fill(); g.fillStyle = SH.pale; g.beginPath(); g.moveTo(-w * 0.3, -h * 0.2); g.lineTo(-w * 0.2, -h * 0.9); g.lineTo(0, -h * 0.3); g.fill(); }
X.kind('shoto_dome', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 얼린 공기의 둥근 지붕 → 불이 안에서 터져 조각이 흩어진다
  var el = f * p.dur, R = p.r * out(el / 0.4), br = u01((el - p.tb) / 0.4), i;
  if (br <= 0) { g.globalAlpha = 0.35; g.fillStyle = SH.ice; g.beginPath(); g.ellipse(x, y + 2, R, R * 0.8, 0, PI, 0); g.fill(); g.globalAlpha = 0.9; g.strokeStyle = SH.pale; g.lineWidth = 1.5; g.stroke();
    for (i = 0; i < 6; i++) { var t = PI + PI * (i + 0.5) / 6; g.beginPath(); g.moveTo(x, y + 2 - R * 0.8); g.lineTo(x + cos(t) * R, y + 2 + sin(t) * R * 0.8); g.stroke(); } }
  else for (i = 0; i < (p.lean ? 8 : 14); i++) { var t = PI + PI * hs(i, 4), d = R * (0.7 + br * 1.4 * (0.6 + hs(i, 7))); frame(g, x + cos(t) * d, y + 2 + sin(t) * d * 0.8 + br * br * 20, br * 6 + i, function () { spike(g, 9, 3, 1 - br); }); }
  g.globalAlpha = 1;
} });
// ───────── 엔데버 · 제트 번 / 프로미넌스 번 ─────────
// 마법 피해 보정 전에 원래 박자와 계수를 등록하고 불길은 sunbreaker.js에 맡긴다.
function endeavor(sid, big) {
  U.combo(sid, { beats: big ? [0.6, 0.7, 0.8, 0.9, 1.35] : [0.4, 0.5, 0.6, 1], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.8], k: 1.52, push: big ? [4] : [3], desc: (DS.SKILLS[sid] || { desc: '' }).desc.replace(/(직선 \d칸)에/, big ? '$1을 다섯 번 쓸어 모두 더해' : '$1을 네 번 들이받아 모두 더해') });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'endeavor', own: 1,
    motion: big ? '두 불줄기를 꼬아 흰 해로 터뜨리기' : '등 뒤로 불을 뿜어 불주먹 날리기',
    cast: function (c) { DS.ultMotion.sunbreaker(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
endeavor('w_endeavor', false); endeavor('w_endeavor_x', true);

// ───────── 매그니토 · 쇠붙이 걷어 가기 / 쇠는 내 말을 듣는다 ─────────
// 마법 피해 보정 전에 등록한다. 쇠다리와 볼트는 drawbridge.js에서 그린다.
function magneto(sid, big) {
  U.combo(sid, { beats: big ? [0.35, 0.55, 0.75, 1.1] : [0.35, 0.6, 1], w: big ? [1, 1, 1, 1.8] : [1, 1, 1.6], k: big ? 1.35 : 1.3, push: big ? [2, 3] : [1, 2] });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'magneto', own: 1,
    motion: big ? '철교를 들어 올려 두 쪽으로 밀어내기' : '돌아가는 볼트를 차례로 뽑아 쏘기',
    cast: function (c) { DS.ironCast(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
magneto('w_magneto', false); magneto('w_magneto_x', true);

// ───────── 완다 막시모프 · 붉은 기운 / 혼돈의 마법 ─────────
// 마법 보정에 쓰이는 등록 순서는 지키고, 붉은 실과 떠오르는 바위는 rubyshale.js에서 그린다.
function wanda(sid, big) {
  U.combo(sid, { beats: big ? [0.3, 0.5, 0.7, 1.05] : [0.3, 0.55, 0.85], w: big ? [1, 1, 1, 1.8] : [1, 1, 1.5], k: big ? 1.59 : 1.54, push: big ? [2, 3] : [1, 2] });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'wanda', own: 1,
    motion: big ? '바위를 거꾸로 띄워 붉은 돌결 터뜨리기' : '두 손에서 붉은 실을 풀어 번갈아 조이기',
    cast: function (c) { DS.rubyCast(c, big); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
wanda('w_wanda', false); wanda('w_wanda_x', true);
// ───────── 닥터 스트레인지 · 포털 열기 / 천사백만 가지 수 ─────────
//   보통: 겨눈 자리에 주황 불티가 돌아가는 둥근 문이 서서 열리고, 박자에 불티를 쏟아 내며 닫힌다. 각성: 땅에 겹겹이 돌아가는 만다라 무늬가 깔리고 그 위로 문이 열린다
var TR = { org: '#ff9a2a', yel: '#ffd86a', red: '#e0541a', in: '#3a1a08' };
X.kind('toru_portal', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 서 있는 불티의 문: 열리고 → 빨리 돌며 쏟고 → 닫힌다
  var el = f * p.dur, op = out(el / p.tb) * (f < 0.75 ? 1 : (1 - f) / 0.25), R = p.r * op, cy = y - p.r - 2, k = (V.calmN ? 1 : 4) * el + (el > p.tb ? (el - p.tb) * 8 : 0), n = p.lean ? 16 : 28, i;
  if (R < 1) return; oval(g, x, cy, R * 0.55, R, TR.in, 0.35);
  for (var w = 0; w < 2; w++) { g.globalAlpha = op; g.strokeStyle = w ? TR.yel : TR.red; g.lineWidth = w ? 1.2 : 2.6; g.beginPath();
    for (i = 0; i < n; i++) { var t = i * TAU / n + k * (w ? 1 : -0.7), t2 = t + 0.16; g.moveTo(x + cos(t) * R * 0.55, cy + sin(t) * R); g.lineTo(x + cos(t2) * R * 0.62, cy + sin(t2) * R * 1.08); } g.stroke(); }
  g.globalAlpha = 1;
} });
X.kind('toru_mandala', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 겹겹이 서로 반대로 도는 땅의 만다라
  var a = env(f, 0.2, 0.3), q = out(f * 3), k = V.calmN ? 0 : time, R = p.r * q;
  frame(g, x, y, 0, function () {
    ring(g, R, TR.org, a, k, 12, 0.45); ring(g, R * 0.62, TR.yel, a, -k * 1.6, 8, 0.45); ring(g, R * 1.3, TR.red, a * 0.7, k * 0.6, 16, 0.45);
    g.globalAlpha = a; g.strokeStyle = TR.yel; g.lineWidth = 1; g.beginPath();
    for (var s = 0; s < 2; s++) for (var i = 0; i <= 4; i++) { var t = i * PI / 2 + s * PI / 4 - k * 0.8; g[i ? 'lineTo' : 'moveTo'](cos(t) * R * 0.85, sin(t) * R * 0.38); }
    g.stroke();
  });
  g.globalAlpha = 1;
} });
function toru(sid, big) {
  ult(sid, big, 'toru', { col: TR.org, pose: 'shake', snd: 'runeTick',
    mark: function (c, e) {
      c.fx('toru_portal', { x: c.cx, y: c.cy, r: big ? 22 : 18, tb: e.dur, lean: c.lite, dur: e.dur + 0.7 });
      if (big) c.fx('toru_mandala', { x: c.cx, y: c.cy + 0.2, r: 34, dur: e.dur + 1 });
      c.fx('emit', { x: c.ux, y: c.uy, rate: 14, n: 1, dur: e.dur, cols: [TR.yel, TR.org], o: { spd: 20, up: 20, life: 0.4, size: 1.4 } });
    },
    beat: function (c) {
      var x = c.cx, y = c.cy; c.boom('magic').shake(big ? 0.36 : 0.24).stop(big ? 0.07 : 0.04).light(x, y - 1, 56, TR.org, 0.8, 0.5);
      c.burst(x, y - 1.2, [TR.yel, TR.org, TR.red], big ? 22 : 14, { spd: 80, up: 20, life: 0.5 });
      c.fx('shock', { x: x, y: y, r: big ? 52 : 40, c: TR.org, c2: TR.yel, w: 2, dur: 0.45 });
      if (big) c.flash(TR.yel, 0.07);
    } });
}
toru('w_toru', false); toru('w_toru_x', true);

// 불새의 날갯짓과 불의 고리는 wickowl.js에서 두 타격과 다섯 타격을 따라간다.
// 저승 포박의 밧줄과 대문은 nethercord.js에서 두 타격 시각에 맞춘다.
})();
