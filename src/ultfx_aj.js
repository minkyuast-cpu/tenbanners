// 명품 필살기 (aj): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   페기 카터 · 미스틱 · 이이다 텐야 · 아스이 츠유 · 무면 라이더 · 페른 · 덴켄. 유명한 얼굴은 그리지 않고 물건 · 그림자 · 동작으로
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, u01 = U.u01, out = U.out, frame = U.frame;
function pg(g, P) { g.beginPath(); for (var i = 0; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); }
// 세 단계 명암: 어두운 바탕 · 가운데 · 밝은 속을 크기를 줄여 겹친다
function tone3(g, a, C, fn) { g.globalAlpha = a; g.fillStyle = C[0]; fn(1.12); g.fill(); g.fillStyle = C[1]; fn(1); g.fill(); g.fillStyle = C[2]; fn(0.6); g.fill(); }

// ───────── 페기 카터 · 내 값은 내가 안다 / 춤 약속 ─────────
//   보통: 쓰는 이 위로 붉은 챙 모자가 크게 떠서 기울고, 그 아래에서 금빛 작전 지도가 펼쳐지며 아군마다 금빛 화살표가 위로 솟는다. 각성: 작은 회중 나침반이 열려 바늘이 돌다 멈추고, 금빛이 더 밝다
var PG = { hat: ['#5a0a10', '#c81a24', '#ff6a6a'], band: '#1a1a20', map: ['#8a6a2a', '#e8d090', '#fff6d8'], case: ['#5a4a2a', '#c8a050', '#fff0b0'] };
X.kind('pg_hat', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 크게 떠서 기우는 붉은 챙 모자와 그 아래 펼쳐지는 작전 지도
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.85, mp = out(u01((f - 0.15) / 0.3)), tilt = -0.25 + sin(u01(f / 0.6) * PI) * 0.12;
  frame(g, x, y - 12, 0, function () { g.globalAlpha = a * mp; g.fillStyle = PG.map[0]; pg(g, [[-40 * mp, 0], [40 * mp, 0], [44 * mp, 12], [-44 * mp, 12]]); g.fill(); g.fillStyle = PG.map[1]; pg(g, [[-38 * mp, 1], [38 * mp, 1], [41 * mp, 11], [-41 * mp, 11]]); g.fill();
    g.strokeStyle = PG.map[0]; g.lineWidth = 0.8; g.beginPath(); g.moveTo(-28 * mp, 4); g.quadraticCurveTo(-6, 10, 18 * mp, 3); g.moveTo(-10, 2); g.lineTo(-6, 10); g.stroke(); g.fillStyle = PG.hat[1]; pg(g, [[16 * mp, 1], [20 * mp, 4], [16 * mp, 7], [12 * mp, 4]]); g.fill(); });
  frame(g, x - 4, y - 28, tilt, function () { g.scale(1.5 * up, 1.5 * up); tone3(g, a, PG.hat, function (k) { g.beginPath(); g.ellipse(0, 0, 20 * k, 5 * k, 0, 0, TAU); g.moveTo(-10 * k, 0); g.bezierCurveTo(-11 * k, -12 * k, 11 * k, -12 * k, 10 * k, 0); }); g.globalAlpha = a; g.fillStyle = PG.band; g.beginPath(); g.moveTo(-10, -1); g.quadraticCurveTo(0, 0.6, 10, -1); g.lineTo(10.4, -3.4); g.quadraticCurveTo(0, -2, -10.4, -3.4); g.fill(); });
  if (p.m) frame(g, x + 28, y - 18, 0, function () { var o = out(u01((f - 0.2) / 0.25)), nd = V.calmN ? 0.4 : (f < 0.6 ? f * 20 : 12 + sin(f * 8) * 0.1); tone3(g, a, PG.case, function (k) { g.beginPath(); g.arc(0, 0, 8 * k, 0, TAU); }); g.globalAlpha = a; g.fillStyle = PG.case[1]; g.beginPath(); g.ellipse(0, -8 - 6 * o, 8, 8 * (1 - o * 0.7), 0, PI, 0); g.fill(); g.strokeStyle = PG.hat[1]; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(cos(nd) * 6, sin(nd) * 6); g.stroke(); });
  g.globalAlpha = 1;
} });

// 거울을 가르는 두 박자는 먼저 정하고, 맞은 사람의 무기는 mirrorscale에서 그린다.
[false,true].forEach(function(big){
  U.combo('w_mystique'+(big?'_x':''), { beats: big ? [0.6, 0.8] : [0.5, 0.7], w: [1, 1.2], k: 1 });
});

[false,true].forEach(function(big){
  U.combo('w_iida'+(big?'_x':''), { beats: big ? [0.3, 0.42, 0.7] : [0.28, 0.4, 0.62], w: [1, 1, 1.4], k: 1.16, push: [1, 2] });
});

// 여섯 타와 아홉 타에 걸쳐 미는 순서는 그대로 두고 연잎과 혀 채찍은 rainwhip에서 그린다.
[false,true].forEach(function(big){
  U.combo('w_tsuyu'+(big?'_x':''), { beats: big ? [0.3, 0.42, 0.6] : [0.25, 0.36, 0.52], w: [1, 1, 1.4], k: big ? 1.18 : 1.21, push: big ? [0, 1, 2] : [1, 2] });
});

// 자전거의 두 박자와 밀기 순서. 그림만 freewheel.js에서 실제 전투 시계에 맞춘다.
U.combo('w_mumen', { beats: [0.5, 0.66], w: [1, 1.3], k: 1.06 });
U.combo('w_mumen_x', { beats: [0.6, 0.78], w: [1, 1.3], k: 1.06, push: [1] });

// 셋씩 세 차례 또는 여섯씩 네 차례 쏜다. 불꽃과 표식은 prismloom에서 실제로 맞은 칸에 잇는다.
[false,true].forEach(function(big){
  U.combo('w_fern'+(big?'_x':''), { beats: big ? [0.25, 0.45, 0.65, 0.95] : [0.25, 0.45, 0.75], w: big ? [1, 1, 1, 1.4] : [1, 1, 1.3], k: big ? 1.25 : 1.2 });
});

// 바람과 쇠주먹은 gustpress.js에서 그린다. 밀어내는 박자와 타격 비중은 유지한다.
[false,true].forEach(function(big){
  U.combo('w_denken'+(big?'_x':''), { beats: big ? [0.35, 0.6, 1.05] : [0.35, 0.6, 0.85], w: big ? [1, 1, 1.6] : [1, 1, 1.4], k: 1.06, push: big ? [0, 1, 2] : [1, 2] });
});

// 아우라의 한 박자와 소환은 그대로 둔다. 저울 그림은 soulbalance.js.
['w_aura', 'w_aura_x'].forEach(function (sid) {
  U.combo(sid, { beats: [0.6], w: [1], k: 1 });
});
})();
