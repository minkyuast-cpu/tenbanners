// 명품 필살기 (k): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   쇼토 · 엔데버 · 엘사 · 매그니토 · 완다 · 닥터 스트레인지. 사람마다 한 장면을 따로 그린다 (붓은 (e) 와 같은 것을 이 파일에도 둔다).
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, hs = X.hs, u01 = U.u01, out = U.out, frame = U.frame;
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

// 불새의 날갯짓과 불의 고리는 wickowl.js에서 두 타격과 다섯 타격을 따라간다.
// 저승 포박의 밧줄과 대문은 nethercord.js에서 두 타격 시각에 맞춘다.
})();
