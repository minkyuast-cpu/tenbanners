// 명품 필살기 (am): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   원작의 얼굴과 몸은 옮기지 않는다: 물건, 그림자, 동작으로 그 사람을 읽힌다. 글자와 상표도 없다
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var PI = Math.PI, max = Math.max, min = Math.min, u01 = U.u01;
function sg(t, a, b) { return u01((t - a) / (b - a)); }
function pts(g, P) { g.beginPath(); P.forEach(function (q, i) { g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.closePath(); }
function poly(g, c, P) { g.fillStyle = c; pts(g, P); g.fill(); }
function ell(g, x, y, a, b) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), 0,0, PI * 2); }
function disc(g, c, x, y, a, b) { g.fillStyle = c; ell(g, x, y, a, b == null ? a : b); g.fill(); }
function band(g, P, w) {      // 굵기가 변하는 띠. w(i / n) = 그 자리의 반폭
  var n = P.length - 1, L = [], R = [], i, a, b, d, q, c = w; if (n < 1) return; if (typeof w === 'number') w = function () { return c; };
  for (i = 0; i <= n; i++) { a = P[max(0, i - 1)]; b = P[min(n, i + 1)]; d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; q = w(i / n); L.push([P[i][0] - (b[1] - a[1]) / d * q, P[i][1] + (b[0] - a[0]) / d * q]); R.unshift([P[i][0] + (b[1] - a[1]) / d * q, P[i][1] - (b[0] - a[0]) / d * q]); }
  pts(g, L.concat(R)); g.fill();
}
function bf(g, C, P, w) { g.fillStyle = C; band(g, P, w); }
function lim(g, K, C, P, w) { bf(g, K, P, w + 1.4); disc(g, K, P[P.length - 1][0], P[P.length - 1][1], w + 1.4); bf(g, C, P, w); disc(g, C, P[P.length - 1][0], P[P.length - 1][1], w); }      // 팔다리
// 역광 그림자: 모양들을 먼저 빛나는 테로, 다음에 어둡게 채운다. S = [['p', 점들] · ['d', x, y, a, b] · ['l', 점들, 굵기]]
function sil(g, S, C, R, w) { [0,1].forEach(function (z) { S.forEach(function (s) { if (s[0] === 'l') { lim(g, z ? C : R, z ? C : R, s[1], s[2] + (z ? -1.4 : w)); return; } if (s[0] === 'p') pts(g, s[1]); else ell(g, s[1], s[2], s[3], s[4] == null ? s[3] : s[4]); g.lineJoin = 'round'; if (!z) { g.lineWidth = w * 2; g.strokeStyle = R; g.stroke(); } g.fillStyle = z ? C : R; g.fill(); }); }); }
function put(g, x, y, sx, sy, r, fn) { g.save(); g.translate(x, y); g.scale(sx, sy); if (r) g.rotate(r); try { fn(); } finally { g.restore(); } g.globalAlpha = 1; }
// 한 발의 피해와 설명은 그대로 두고, 조준부터 총성이 잦아들 때까지는 longglass.js에서 그린다.
function akaif(sid, big) {
  var T = big ? 1.24 : 0.9;
  U.combo(sid, { beats: [T], w: [1], k: 1, desc: big ? '달 너머 먼 곳에서 숨을 멎고 쏜다. 2~9칸의 적에게 320%. 12초 동안 표식(+30%)과 공격 −40%, 게이지를 50 깎는다. 둘레 2칸 아군의 방어 +20% (12초). 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' : '숨을 멎고 겨눈 뒤, 2~9칸 밖의 적을 저격한다. 260%, 12초 동안 표식(받는 피해 +25%), 10초 동안 공격 −30%, 게이지를 40 깎는다. 약점: 둘레 3칸에 적이 하나뿐이면 세고, 셋 이상이면 약하다.' });
}

// 텐텐의 타격 배율과 설명. 두루마리와 표식은 spindle.js가 실제 타격을 읽어 그린다.
function tent(sid, big) {
  var B = big ? [0.56,0.72,0.88,1.44] : [0.56,0.74,0.92,1.12];
  U.combo(sid, { beats: B, w: big ? [1,1,1,3] : [1,1,1,1.6], k: big ? 1.35 : 1.42, desc: big ? '두루마리에서 무기를 세 번 쏟고, 적마다 붙은 꼬리표를 한꺼번에 터뜨린다. 적 다섯에게 모두 더해 200%. 마지막에 표식으로 10초 동안 피해를 25% 더 받게 하고 6초 동안 화상. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' : '두루마리 둘을 쌍룡처럼 펼쳐 무기를 네 번 쏟는다. 적 다섯에게 모두 더해 160%. 마지막에 표식으로 8초 동안 피해를 20% 더 받게 한다. 약점: 싸움이 막 시작됐을 때는 약하고, 40초에 걸쳐 점점 세진다.' });
}

// 호랑이 역광은 두고, 새 철나무와 주먹의 박자는 ironroot.js에서 맞춘다.
var TG = { ink: '#28140c', fur: '#f08428', gold: '#ffd458' };
X.kind('tg_tiger', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 등 뒤에 어리는 호랑이의 그림자. 웅크렸다가 앞발을 치켜든다
  var el = f * p.dur, a = 0.92 * min(1, f * 5) * min(1, (1 - f) * 5), u = X.ease(sg(el, 0.1, p.go - 0.05)), q = X.ease(sg(el, p.go - 0.08, p.go + 0.04)), i; put(g, x - p.s * 14, y + 4, p.s * p.sz, p.sz, u * -0.1 + q * 0.16, function () { g.globalAlpha = a; sil(g, [['p', [[-36,0],[-38,-26],[-22,-46 - u * 10],[6,-52 - u * 14],[22,-40 - u * 14],[20,-16],[6,0]]],['d', 24,-56 - u * 15,15,13.4],['p', [[12,-64 - u * 15],[11,-79 - u * 15],[21,-68 - u * 15]]],['p', [[28,-68 - u * 15],[36,-78 - u * 15],[37,-63 - u * 15]]],['p', [[32,-56 - u * 15],[44,-51 - u * 15],[42,-45 - u * 15],[30,-44 - u * 15]]],['l', [[14,-40 - u * 12],[34,-36 - u * 40 + q * 44],[52,-44 - u * 54 + q * 90]], 6],['l', [[-34,-8],[-54,-14],[-62,-32],[-54,-46]], 3.6]], TG.ink, TG.gold, 1.8); g.fillStyle = TG.fur; for (i = 0; i < 5; i++) { pts(g, [[-28 + i * 10,-36 - i * 4 - u * i * 2.4],[-23 + i * 10,-38 - i * 4 - u * i * 2.4],[-26 + i * 9,-14 - i * 2]]); g.fill(); } poly(g, TG.gold, [[27,-60 - u * 15],[36,-58 - u * 15],[28,-55.6 - u * 15]]); }); g.globalAlpha = 1;
} });
akaif('w_akai', false); akaif('w_akai_x', true);
tent('w_tenten', false); tent('w_tenten_x', true);
})();
