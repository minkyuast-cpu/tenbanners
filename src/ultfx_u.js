// 명품 필살기 (u): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 여덟 명: 벤 그림 · 타노스 · 닥터 둠 · 사이클롭스 · 갬빗 · 센트리 · 비스트 · 콜로서스. 가슴 문양 · 로고 · 글자는 그리지 않는다.
//   저마다의 실루엣: 바위 주먹, 금빛 저울, 쇠 가면, 붉은 눈빛, 빛나는 카드, 태양, 털 많은 곡예사, 강철 팔.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out;
function al(g, v) { g.globalAlpha = v; }
function fp(g, a, c) { g.fillStyle = c; g.beginPath(); g.moveTo(a[0], a[1]); for (var i = 2; i < a.length; i += 2) g.lineTo(a[i], a[i + 1]); g.fill(); }
function tri(g, T, c) { g.fillStyle = c; g.beginPath(); for (var i = 0; i < T.length; i += 6) { g.moveTo(T[i], T[i + 1]); g.lineTo(T[i + 2], T[i + 3]); g.lineTo(T[i + 4], T[i + 5]); } g.fill(); }
// 세 겹 (옅은 번짐 → 밝은 테 → 심지): path(m) 은 m 배 크기의 길을 만든다
function three(g, a, core, rim, path) { al(g, a * 0.26); g.fillStyle = rim; path(1.18); g.fill(); al(g, a); path(1); g.fill(); g.fillStyle = core; path(0.84); g.fill(); }
function pl(g, P, m, ox, oy) { m = m || 1; ox = ox || 0; oy = oy || 0; g.beginPath(); for (var i = 0; i < P.length; i++) g[i ? 'lineTo' : 'moveTo'](ox + (P[i][0] - ox) * m, oy + (P[i][1] - oy) * m); g.closePath(); }
// 별 모양의 터짐 (세모 n 개)
function burstT(x, y, n, r0, r1, sq, ph) { var T = [], i, an; for (i = 0; i < n; i++) { an = i / n * PI * 2 + (ph || 0); var r = r1 * (i % 2 ? 0.7 : 1); T.push(x + cos(an - 0.14) * r0, y + sin(an - 0.14) * r0 * sq, x + cos(an) * r, y + sin(an) * r * sq, x + cos(an + 0.14) * r0, y + sin(an + 0.14) * r0 * sq); } return T; }

// ───────── 벤 그림 · 두들겨 팰 시간 / 돌은 안 부서진다 ─────────
// 타격과 방어구 그림은 basalt.js에 함께 둔다.
function thing(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.96], w: [0.25, 0.25, 0.5], k: U.km.thingx, desc: '바위 주먹으로 두 번 올려 치고 두 주먹으로 땅을 내려찍어 둘레 2칸 적에게 모두 310%, 두 칸 밀어낸다. 6초 동안 나를 노리게 하고 내 방어가 10초 동안 30% 오른다. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' }
    : { beats: [0.34, 0.7], w: [0.45, 0.55], k: U.km.thing, desc: '바위 주먹으로 올려 치고 두 주먹으로 땅을 내려찍어 둘레 2칸 적에게 모두 240%, 한 칸 밀어낸다. 5초 동안 나를 노리게 한다. 약점: 길이 좁으면 세고 사방이 트이면 약하다.' });
}
U.km = U.km || {}; U.km.thing = 1.08; U.km.thingx = 1.12;
thing('w_thing', false); thing('w_thing_x', true);

// ───────── 타노스 · 핑거 스냅 / 완벽한 균형 ─────────
// 보석과 저울 그림은 snapscale.js에서 맞은 사람과 실제로 깎인 게이지를 읽는다.
function tanosu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.4, 0.86], w: [0.4, 0.6], k: U.km.tanosux, desc: '보석 장갑으로 손가락을 두 번 튕겨 둘레 3칸 적에게 마법 모두 260%, 게이지를 55 깎는다. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
}
U.km.tanosux = 1.11;
tanosu('w_tanosu', false); tanosu('w_tanosu_x', true);

// ───────── 닥터 둠 · 둠의 선고 / 둠이 곧 세계다 ─────────
//   과녁 위에 커다란 쇠 가면이 떠오르고, 초록 진이 돌다가 엔진이 떨어뜨리는 순간 가면의 눈에서 초록 번개가 내리꽂힌다. 쇠 가면
var DM = { k: '#2a2e34', m: '#6a7280', l: '#c8d0dc', g: '#3aff7a', G: '#0a5a2a', h: '#1a3a24' };
var MASK = [[-18, -26], [18, -26], [22, -8], [20, 12], [12, 26], [-12, 26], [-20, 12], [-22, -8]];
X.kind('doom_mask', { L: 1, draw: function (g, p, f, time, V, x, y) {
  var h = p.hit, up = out(u01(f / 0.3)), b = u01((f - h) / (1 - h)), a = (f < h ? up : 1 - b) * 0.9, S = p.big ? 1.1 : 0.9, i, fl = V.calmN ? 0 : Math.floor(time * 16), cy = y - 40;
  g.save(); g.translate(x, y + 4); g.scale(1, 0.42); g.rotate(f * 3);
  al(g, a * 0.8); g.strokeStyle = DM.g; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 40 * up, 0, PI * 2); g.moveTo(30 * up, 0); g.arc(0, 0, 30 * up, 0, PI * 2);
  for (i = 0; i <= 6; i++) { var an = i / 6 * PI * 2; g[i ? 'lineTo' : 'moveTo'](cos(an) * 22 * up, sin(an) * 22 * up); } for (i = 0; i < 12; i++) { var b2 = i / 12 * PI * 2; g.moveTo(cos(b2) * 31 * up, sin(b2) * 31 * up); g.lineTo(cos(b2) * 39 * up, sin(b2) * 39 * up); } g.stroke(); g.restore();
  g.save(); g.translate(x, cy + (1 - up) * 20); g.scale(S, S);
  al(g, a * 0.9); g.fillStyle = DM.h; g.beginPath(); g.moveTo(-30, 30); g.quadraticCurveTo(-34, -30, 0, -36); g.quadraticCurveTo(34, -30, 30, 30); g.closePath(); g.fill();
  three(g, a, DM.m, DM.l, function (m) { pl(g, MASK, m, 0, 0); });
  al(g, a); g.fillStyle = DM.k; g.fillRect(-14, -9, 11, 4); g.fillRect(3, -9, 11, 4); g.fillRect(-2, -6, 4, 14); g.fillRect(-9, 14, 18, 2); g.fillRect(-9, 18, 18, 2);
  g.strokeStyle = DM.k; g.lineWidth = 1.4; g.beginPath(); g.moveTo(-16, -16); g.lineTo(16, -16); g.moveTo(-18, 4); g.lineTo(-8, 10); g.moveTo(18, 4); g.lineTo(8, 10); g.stroke();
  var eg = f > h * 0.5 ? 1 : f / (h * 0.5); al(g, a * eg); g.fillStyle = DM.g; g.fillRect(-13, -8, 9, 2); g.fillRect(4, -8, 9, 2);
  g.restore();
  if (f > h && b < 0.5) {      // 가면의 두 눈에서 내리꽂히는 초록 번개
    al(g, 1 - b * 2); g.strokeStyle = DM.g; g.lineWidth = 3;
    for (var s = -1; s < 2; s += 2) { g.beginPath(); var ex = x + s * 8.5 * S, ey = cy - 7 * S; g.moveTo(ex, ey); for (i = 1; i <= 5; i++) g.lineTo(ex + (x - ex) * i / 5 + (hs(i + fl + s, p.sd) - 0.5) * 14, ey + (y - ey) * i / 5); g.stroke(); g.lineWidth = 1.4; g.strokeStyle = W; g.stroke(); g.lineWidth = 3; g.strokeStyle = DM.g; }
    tri(g, burstT(x, y, 12, 6, 40 * out(b * 3), 0.5, 0), DM.g);
  }
  al(g, 1);
} });
// 눈빛과 안경, 갑옷이 갈라진 자리는 garnetrail에서 그린다.
function cyclops(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.25, 0.25, 0.5], k: U.km.cyclopsx, desc: '안경을 벗고 굵은 눈빛을 세 번 쏘아 직선 6칸에 모두 340%. 두 칸 밀어내고 방어를 10초 동안 25% 낮춘다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.cyclops, desc: '안경을 올려 눈빛을 두 번 쏘아 직선 6칸에 모두 270%. 두 칸 밀어낸다. 눈을 깜빡일 수가 없다. 약점: 체력이 90% 이상이면 세고 절반 아래면 약하다.' });
}
U.km.cyclops = 1.05; U.km.cyclopsx = 1.06;
cyclops('w_cyclops', false); cyclops('w_cyclops_x', true);

// 갬빗의 타격 비율은 여기서 정하고 카드 그림은 deepdeal에서 그린다.
function gambit(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.gambitx, desc: '카드 회오리를 부채로 쏟아붓고 마지막 한 장을 떨어뜨려 터뜨려 적 셋에게 모두 260%와 화상 8초. 표식으로 10초 동안 피해를 25% 더 받게 하고 한 칸 밀어낸다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.gambit, desc: '카드 회오리를 부채로 쏟아붓고 터뜨려 적 셋에게 모두 200%와 화상 6초. 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 세 번에 한 번은 절반만 나가고, 나머지는 조금 더 세다.' });
}
U.km.gambit = 1.1; U.km.gambitx = 1.14;
gambit('w_gambit', false); gambit('w_gambit_x', true);

// ───────── 센트리 · 금빛 주먹 / 태양 백만 개 ─────────
// 빛과 장갑은 sunclasp.js에서 실제 명중과 밀림에 맞춰 그린다.
function sentry(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.72], w: [0.4, 0.6], k: U.km.sentryx, desc: '금빛 주먹을 날리고 작은 해 여럿을 모아 터뜨려 4칸 안의 적 하나에게 마법 모두 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 열 번에 네 번은 훨씬 세고, 나머지는 조금 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
}
U.km.sentryx = 1.09;
sentry('w_sentry', false); sentry('w_sentry_x', true);

// ───────── 비스트 · 재주넘기 강의 / 오, 별과 화환이여 ─────────
//   털 많은 푸른 짐승의 앞모습이 크게 뛰어올라 덮친다: 쳐든 큰 앞발, 송곳니, 노란 눈, 뻗친 갈기. 닿은 뒤에 세 줄 발톱 자국. 각성은 별 화환이 돈다. 짐승
var BS = { b: '#3a5ac8', d: '#0e1440', l: '#8aa8ff', w: '#f4f6ff', y: '#ffe04a', m: '#8a1a2a' };
var BBODY = [[-22, -6], [-15, -17], [0, -21], [15, -17], [22, -6], [17, 13], [8, 21], [-8, 21], [-17, 13]];
function beastFront(g, a, up) {      // 가슴이 원점 · 앞모습. up: 앞발을 쳐든 정도
  var py = -26 - 10 * up, px = 30 + 6 * up, s, i;
  g.lineCap = 'round'; g.lineJoin = 'round';
  [[BS.d, 12.5], [BS.b, 9.5]].forEach(function (C) { g.strokeStyle = C[0]; g.lineWidth = C[1]; al(g, a); g.beginPath(); for (s = -1; s < 2; s += 2) { g.moveTo(s * 16, -10); g.quadraticCurveTo(s * (px + 4), -14, s * px, py); g.moveTo(s * 8, 18); g.lineTo(s * 14, 32); } g.stroke(); });
  g.lineCap = 'butt'; g.lineJoin = 'miter';
  three(g, a, BS.b, BS.d, function (m) { pl(g, BBODY, m, 0, 0); });
  var T = []; for (i = 0; i < 9; i++) { var an = -PI + i / 8 * PI, r = 14; T.push(cos(an - 0.2) * 9, -24 + sin(an - 0.2) * 9, cos(an) * (r + 6 + (i % 2) * 4), -24 + sin(an) * (r + 4 + (i % 2) * 4), cos(an + 0.2) * 9, -24 + sin(an + 0.2) * 9); }
  T.push(-8, -30, -13, -42, -3, -32, 8, -30, 13, -42, 3, -32); al(g, a); tri(g, T, BS.d);
  g.fillStyle = BS.b; g.beginPath(); g.ellipse(0, -23, 10.5, 9.5, 0, 0, PI * 2); g.fill(); g.strokeStyle = BS.d; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = BS.l; g.beginPath(); g.ellipse(0, -18, 6, 3.6, 0, 0, PI * 2); g.fill();
  fp(g, [-8, -27, -2, -25, -3, -23, -8, -24], BS.y); fp(g, [8, -27, 2, -25, 3, -23, 8, -24], BS.y); fp(g, [-9, -29, -1, -27, -9, -27.5], BS.d); fp(g, [9, -29, 1, -27, 9, -27.5], BS.d);
  g.fillStyle = BS.m; g.beginPath(); g.ellipse(0, -16, 5.4, 3.6 + 1.4 * up, 0, 0, PI * 2); g.fill(); tri(g, [-4, -18.5, -2.6, -13, -1.4, -18.5, 1.4, -18.5, 2.6, -13, 4, -18.5], BS.w);
  g.fillStyle = BS.l; g.fillRect(-12, -10, 8, 2); g.fillRect(4, -12, 7, 2); g.fillRect(-4, 4, 8, 2);
  for (s = -1; s < 2; s += 2) { g.fillStyle = BS.d; g.beginPath(); g.arc(s * px, py, 8, 0, PI * 2); g.fill(); g.fillStyle = BS.b; g.beginPath(); g.arc(s * px, py, 6.4, 0, PI * 2); g.fill(); var C = []; for (i = -1; i < 2; i++) C.push(s * px + i * 4.5 - 1.6, py - 6, s * px + i * 5.5, py - 15, s * px + i * 4.5 + 1.6, py - 6); tri(g, C, BS.w); }
}
// 돌진 그림은 그대로 두고, 박자와 책장은 starfolio.js에서 함께 그린다.
U.beastFront = beastFront;
function beast(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.beastx, desc: '크게 뛰어올라 덮치며 적 셋을 할퀴어 기공 모두 260%. 방어를 10초 동안 25% 낮춘다. 둘레 3칸 아군은 게이지 +20. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.beast, desc: '뛰어올라 덮치며 적 셋을 할퀴어 기공 모두 200%. 방어를 8초 동안 20% 낮춘다. 그 사이에 책 한 줄을 읊는다. 약점: 둘레 3칸에 아군이 셋 이상이면 세고 아무도 없으면 약하다.' });
}
U.km.beast = 1.09; U.km.beastx = 1.14;
beast('w_beast', false); beast('w_beast_x', true);


})();
