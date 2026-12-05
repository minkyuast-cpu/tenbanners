// 전민 — 기술 연출: 성격 필살기 여섯 (2.14.0). 병과가 아니라 사람의 성격에서 나오는 필살기라 병과 빛깔 대신 성격마다 제 빛깔을 쓴다.
//   늘 하던 대로(무던) · 끝나고 한잔(수다) · 살고 싶다(겁) · 잘 봐 둬라(허풍) · 말없이 한 번(과묵) · 곁을 지킨다(다정) — 그리고 그 윗길 여섯 (rise.js)
// 틀은 skfx.js, 쓰는 법은 docs/SKILL_FX.md. 가볍게 · 움직임 줄이기는 틀(c.*)이 알아서 줄인다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx; if (!X) return;

// ── 2.14.0 규칙 한 줄: 땅울림(큰 몸의 예고 기술)은 둔화된 이에게 1.25배. 큰 몸 파일(bigmon.js)의 표를 여기서 덧댄다
//   돌을 던져 느리게 한 뒤 땅을 울리는 보스들(돌지기 · 돌파수 · 섬지기 · 갱도 거신)의 맞물림. 예고 2초 안에 풀거나 벗어나면 그대로다
(function (S) { var e = S && S.eff && S.eff[0]; if (e && e.t === 'dmg' && !e.vs) { e.vs = 'slow'; e.vx = 1.25; } })(DS.SKILLS.bb_slam);

// 말없이 한 번 · 잘 봐 둬라: 몸을 당겼다 치는 짧은 뜸이 생긴다 (수치는 그대로)
['u_silent', 'ux_silent'].forEach(function (id) { X.def(id, { beats: [0.28] }); });
['u_show', 'ux_show'].forEach(function (id) { X.def(id, { beats: [0.22] }); });

if (!(DS.View && DS.View.prototype)) return;
var P = X.PAL.pk = { white: '#ffffff', plain: '#e8e2d0', warm: '#ffb35a', amber: '#ffd27a', green: '#9ef08a', mint: '#d6ffb0', red: '#ff6a5a', rose: '#ffd0c0', ink: '#2b2440', pale: '#cdd5e3', leaf: '#b6f5a0', gold: '#f6cf57' };

// 늘 하던 대로: 몸을 낮췄다 편다. 발밑에 수수한 둥근 무늬, 고리 둘이 천천히 오른다 (특별한 건 없다)
function steady(c, g) {
  var x = c.ux, y = c.uy, col = g ? P.gold : P.plain;
  c.pose('sink', 0.35, 2).castPose(col).boom('shieldUp');
  c.fx('sigil', { x: x, y: y, r: g ? 15 : 12, c: col, c2: P.white, sides: 0, spin: 0.6, dur: 1.0 });
  c.ring(x, y, 10, col, { rise: true, dur: 0.5 }).ring(x, y, 14, P.white, { rise: true, dur: 0.55, d: 0.18 });
  c.at(0.3, function () {
    c.pose('rise', 0.3, 2).burst(x, y, [col, P.white], g ? 12 : 8, { up: 26, grav: -18, spd: 8, life: 0.7, spread: 10 }).light(x, y, 26, col, 0.6, 0.5);
    if (g) c.ring(x, y, 20, P.gold, { w: 2, dur: 0.5 }).flash(P.gold, 0.04);
  });
}
// 끝나고 한잔: 뛰어오르며 외친다. 따뜻한 물결이 번지고 곁의 아군마다 불빛이 하나씩 켜진다
function rally(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('hop', 0.3, 4).boom('shout');
  c.fx('shock', { x: x, y: y, r: g ? 40 : 32, c: P.warm, c2: P.amber, w: 2, dur: 0.5 });
  c.ring(x, y, 12, P.amber, { dur: 0.35 }).light(x, y, 28, P.warm, 0.55, 0.45);
  c.at(0.14, function () {
    c.who(true, function (ax, ay, k) {
      if (!c.lite && (ax !== x || ay !== y)) c.line(x, y - 0.2, ax, ay - 0.2, P.amber, { dur: 0.18 });
      c.ring(ax, ay, 8, P.warm, { rise: true, dur: 0.4, d: k * 0.03 }).burst(ax, ay - 0.3, [P.amber, P.white], 3, { up: 22, grav: -12, spd: 5, life: 0.55 });
    }, g ? 10 : 8);
    if (g) c.ring(x, y, 24, P.gold, { w: 2, dur: 0.5, d: 0.1 });
  });
}
// 살고 싶다: 떨다가 웅크린다. 초록 지붕이 몸을 덮고 숨이 돌아온다
function live(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('shake', 0.22, 2).sfx('ward');
  c.at(0.2, function () {
    c.pose('sink', 0.4, 3).boom('heal');
    c.fx('dome', { x: x, y: y, r: g ? 15 : 12, c: P.green, c2: P.mint, dur: 1.0 });
    c.ring(x, y, 9, P.green, { rise: true, dur: 0.5 }).ring(x, y, 12, P.mint, { rise: true, dur: 0.55, d: 0.15 });
    c.burst(x, y, [P.green, P.mint, P.white], g ? 14 : 9, { up: 30, grav: -22, spd: 7, life: 0.8, spread: 9 }).light(x, y, 24, P.green, 0.55, 0.6);
    if (g) c.fx('shield', { x: x, y: y - 0.85, s: 0.7, rise: 1, c: P.green, c2: P.gold, dur: 0.7 });
  });
}
// 잘 봐 둬라: 크게 한 바퀴 돈다. 칼 빛이 네 갈래로 퍼지고, 맞은 적마다 불꽃. 그러고는 붉은 고리 (모두 나를 본다)
function showUp(c) { c.pose('spin', 0.3, 2).sfx('swoosh'); }
function showHit(c, g) {
  var x = c.ux, y = c.uy, i;
  for (i = 0; i < 4; i++) c.shape({ k: 'slash', x: x + Math.cos(i * 1.5708) * 0.8, y: y + Math.sin(i * 1.5708) * 0.8, a: i * 1.5708 + 1.2, s: i % 2 ? 1 : -1, dur: 0.22, c: g ? P.gold : P.amber, big: true });
  c.fx('shock', { x: x, y: y, r: g ? 30 : 24, c: P.amber, c2: P.white, w: 2, dur: 0.35 });
  c.hits(function (hx, hy) { c.shape({ k: 'impact', x: hx, y: hy, dur: 0.22, c: P.white, r: 7 }).burst(hx, hy, [P.amber, P.white], 4, { spd: 34, life: 0.3 }); }, 8);
  c.shake(g ? 0.3 : 0.22).stop(0.05).flash(P.amber, 0.05).light(x, y, 30, P.amber, 0.6, 0.3).boom('whirl');
  c.at(0.22, function () { c.ring(x, y, g ? 44 : 30, P.red, { w: 2, dur: 0.45 }).ring(x, y, g ? 30 : 20, P.rose, { dur: 0.4, d: 0.08 }); });
}
// 말없이 한 번: 소리 없이 둘레가 어두워지고, 가는 흰 줄 하나. 닿는 순간 아주 짧게 멈춘다
function silentUp(c) { c.dim(0.6).pose('back', 0.28, 3); }
function silentHit(c, g) {
  var x = c.cx, y = c.cy;
  c.lunge().line(c.ux, c.uy - 0.1, x, y - 0.1, P.white, { dur: 0.16, w: g ? 2 : 1 });
  c.shape({ k: 'thrust', x: x, y: y, a: c.ang, dur: 0.2, c: P.white }).shape({ k: 'impact', x: x, y: y, dur: 0.24, c: g ? P.gold : P.pale, r: g ? 10 : 8 });
  c.burst(x, y, [P.white, P.pale], g ? 9 : 6, { spd: 44, life: 0.3 }).ring(x, y, 9, P.pale, { dur: 0.25 });
  c.stop(0.07).shake(0.16).light(x, y, 18, P.white, 0.6, 0.2).sfx('slash');
  if (g) c.at(0.12, function () { c.ring(x, y, 14, P.gold, { inv: true, dur: 0.3 }); });
}
// 곁을 지킨다: 팔을 벌린다. 곁의 아군마다 작은 방패가 솟고 부드러운 초록 고리가 번진다
function cover(c, g) {
  var x = c.ux, y = c.uy;
  c.pose('rise', 0.35, 2).castPose(P.leaf).boom('heal');
  c.fx('shock', { x: x, y: y, r: g ? 38 : 32, c: P.leaf, c2: P.white, dur: 0.6 });
  c.who(true, function (ax, ay, k) {
    c.fx('shield', { x: ax, y: ay - 0.85, s: 0.55, rise: 1, c: P.leaf, c2: g ? P.gold : P.white, d: k * 0.04, dur: 0.7 });
    c.burst(ax, ay - 0.2, [P.leaf, P.white], 3, { up: 24, grav: -16, spd: 4, life: 0.6 });
  }, g ? 10 : 8);
  c.light(x, y, 28, P.leaf, 0.5, 0.5).sfx('ward');
}
X.reg('u_steady', { cast: function (c) { steady(c, false); } });
X.reg('ux_steady', { cast: function (c) { steady(c, true); } });
X.reg('u_rally', { cast: function (c) { rally(c, false); } });
X.reg('ux_rally', { cast: function (c) { rally(c, true); } });
X.reg('u_live', { cast: function (c) { live(c, false); } });
X.reg('ux_live', { cast: function (c) { live(c, true); } });
X.reg('u_show', { cast: showUp, beat: function (c) { showHit(c, false); } });
X.reg('ux_show', { cast: showUp, beat: function (c) { showHit(c, true); } });
X.reg('u_silent', { cast: silentUp, beat: function (c) { silentHit(c, false); } });
X.reg('ux_silent', { cast: silentUp, beat: function (c) { silentHit(c, true); } });
X.reg('u_cover', { cast: function (c) { cover(c, false); } });
X.reg('ux_cover', { cast: function (c) { cover(c, true); } });
})();
