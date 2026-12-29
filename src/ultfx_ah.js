// 명품 필살기 (ah): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   맡은 아홉 명: 호크아이 · 레드 가디언 · 캐시 랭 · 존 워커 · 호아킨 토레스 · 음바쿠 · 케이트 비숍 · 옐레나 · 아투마.
//   얼굴 대신 물건 · 그림자 · 동작으로, 짙은 윤곽의 큰 덩어리와 끝이 말리는 물결: 큰 활과 화살 비, 몸통 돌진, 커지는 운동화, 도는 방패, 작은 정찰기, 고릴라 그림자와 봉, 갖가지 화살촉, 전기 침, 큰 무기와 고래. 문양과 로고는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, hs = X.hs, u01 = U.u01, out = U.out;
function con(c) { if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c); }
function last(B) { return B && B.length ? B[B.length - 1] : 0.3; }
function al(g, v) { g.globalAlpha = v; }
function dirOf(c) { return c.dx < -0.01 ? -1 : 1; }
function wait(sid, T) { var S = DS.SKILLS[sid]; if (S && !S.beats && !S.fall) U.combo(sid, { beats: [T], w: [1], k: 1 }); }
// 짙은 윤곽의 덩어리 하나: path() 로 길을 만들고 칠한 뒤 테를 두른다
function solid(g, a, fill, edge, lw, path) { path(); al(g, a); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); g.lineJoin = 'miter'; }
function foam(g, P, r) { g.beginPath(); P.forEach(function (v, i) { var rr = r * (0.7 + 0.5 * hs(i, 5)); g.moveTo(v[0] + rr, v[1]); g.arc(v[0], v[1], rr, 0, PI * 2); }); g.fill(); }

// 화살 비의 판정은 같은 순서로 등록하고, 활과 화살촉은 fletching.js에서 함께 그린다.
function klintu(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.klintux, desc: '큰 활로 화살 비를 쏘고 꽂힌 촉을 터뜨려 적 다섯에게 모두 200%. 표식으로 10초 동안 피해를 25% 더 받게 하고 화상 6초. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.klintu, desc: '큰 활로 두 번 쏘아 적 다섯에게 화살을 한 대씩 모두 160%. 표식으로 8초 동안 피해를 20% 더 받게 한다. 하나도 안 빗나간다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
}
U.km.klintu = 1.17; U.km.klintux = 1.26;
klintu('w_klintu', false); klintu('w_klintu_x', true);

// ───────── 레드 가디언 · 몸통 돌진 ─────────
function redg(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.3, 0.5, 0.86], w: [0.26, 0.26, 0.48], k: U.km.redgx, desc: '몸통으로 세 번 밀어붙여 직선 4칸에 모두 320%. 7초 동안 나를 노리게 하고 두 칸 밀어낸다. 내 방어가 10초 동안 30% 오른다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
    : { beats: [0.3, 0.6], w: [0.45, 0.55], k: U.km.redg, desc: '직선 4칸을 배로 두 번 밀고 달려 모두 250%. 6초 동안 나를 노리게 하고 한 칸 밀어낸다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' });
}
U.km.redg = 1.06; U.km.redgx = 1.1;
redg('w_redg', false); redg('w_redg_x', true);

// 캐시 랭. 돌진 판정은 같은 순서에 두고 운동화와 여진은 treadshift.js에서 그린다.
wait('w_cassie', 0.42); wait('w_cassie_x', 0.5);

// 존 워커. 방패가 접히는 움직임은 cornerguard.js. 기본 시전 시간은 그대로 둔다.
wait('w_walker', 0.4); wait('w_walker_x', 0.46);

// 호아킨의 정찰기와 표식은 kitepatrol.js에서 실제 박자를 읽는다.
function joaquin(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.joaquinx, desc: '정찰기 둘이 엇갈려 날며 적 넷을 세 번 쏘아 모두 220%. 표식으로 12초 동안 피해를 30% 더 받게 한다. 둘레 3칸 아군은 게이지 +30. 나는 자리를 옮긴다. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.joaquin, desc: '작은 정찰기로 적 넷을 두 번 쏘아 모두 170%. 표식으로 10초 동안 피해를 25% 더 받게 한다. 둘레 3칸 아군은 게이지 +20. 약점: 서른 살 아래면 세고 쉰 살부터는 약하다.' });
}
U.km.joaquin = 1.12; U.km.joaquinx = 1.18;
joaquin('w_joaquin', false); joaquin('w_joaquin_x', true);

// ───────── 음바쿠 · 호통과 봉 ─────────
//   몸은 그리지 않는다: 쓴 이 뒤로 흰 눈 덮인 산봉우리 셋이 솟고, 봉이 땅을 내리찍을 때마다 산에서 눈사태가 쏟아져 적을 덮는다. 포효는 겹겹의 큰 고리로만. 산
var MB = { k: '#140e0a', d: '#2a2420', s: '#4a403a', l: '#8a7a6a', w: '#6a4a2a', W: '#c89a5a', u: '#b8a088', y: '#fff0c0' };
X.kind('mbaku_peaks', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 쓴 이 뒤로 솟는 흰 눈 덮인 산봉우리 셋 · 포효는 겹겹의 큰 고리로만
  var up = out(u01(f / 0.3)), a = (f < 0.8 ? 1 : (1 - f) / 0.2) * 0.75, d = p.dr, bx = x - d * 6, by = y - 4, S = p.sz, i;
  [[-30, 54, 30], [26, 48, 28], [-2, 72, 34]].forEach(function (m) { var hx = bx + m[0] * S, H = m[1] * S * up, w = m[2] * S;
    solid(g, a, '#5a6a7a', '#1a2028', 2.2, function () { g.beginPath(); g.moveTo(hx - w, by); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w, by); g.closePath(); });
    solid(g, a, '#f4f8fc', '#1a2028', 1.6, function () { g.beginPath(); g.moveTo(hx - w * 0.38, by - H * 0.62); g.lineTo(hx - w * 0.2, by - H * 0.8); g.lineTo(hx, by - H); g.lineTo(hx + w * 0.25, by - H * 0.82); g.lineTo(hx + w * 0.42, by - H * 0.6); g.lineTo(hx + w * 0.16, by - H * 0.68); g.lineTo(hx - w * 0.04, by - H * 0.58); g.lineTo(hx - w * 0.2, by - H * 0.68); g.closePath(); }); });
  for (i = 0; i < p.rt.length; i++) for (var j = 0; j < 3; j++) { var q = (f * p.dur - p.rt[i] - j * 0.08) / 0.5; if (q <= 0 || q >= 1) continue; al(g, (1 - q) * a); g.strokeStyle = j % 2 ? MB.y : '#e8eef4'; g.lineWidth = 5 - j * 1.4; g.beginPath(); g.ellipse(x, y - 10, 16 + 60 * q, 9 + 30 * q, 0, 0, PI * 2); g.stroke(); }
  al(g, 1);
} });
X.kind('mbaku_avalanche', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 산에서 쏟아져 내린 눈사태가 맞은 이를 덮는다 (둥근 눈덩이 무리)
  var t = U.follow(V, p), k = out(u01(f / 0.45)), a = f < 0.6 ? 1 : (1 - f) / 0.4, sx = p.ox, sy = p.oy - 40, i, F = [];
  for (i = 0; i < (p.lean ? 5 : 8); i++) { var s = u01(k * 1.25 - i * 0.03), px = sx + (t[0] - sx) * s + (hs(i, p.sd) - 0.5) * 18 * s, py = sy + (t[1] - sy) * s - sin(PI * s) * 10 + (hs(i + 4, p.sd) - 0.5) * 10; F.push([px, py]); }
  al(g, a); g.fillStyle = '#8a9aaa'; foam(g, F.map(function (v) { return [v[0] + 1.5, v[1] + 2]; }), 4.4); g.fillStyle = '#f4f8fc'; foam(g, F, 4);
  if (k > 0.8) { al(g, a); g.fillStyle = '#f4f8fc'; var Q = []; for (i = 0; i < 7; i++) { var an = i / 7 * PI * 2; Q.push([t[0] + cos(an) * 14, t[1] - 2 + sin(an) * 6]); } foam(g, Q, 3.6); }
  al(g, 1);
} });
function mbaku(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.mbakux, desc: '두 번 포효하고 나무 봉을 크게 내리쳐 둘레 2칸 적에게 모두 290%. 두 칸 밀어내고 게이지를 45 깎는다. 둘레 3칸 아군은 게이지 +25. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.mbaku, desc: '짖듯이 호통을 치고 봉을 내리쳐 둘레 2칸 적에게 모두 220%. 두 칸 밀어내고 게이지를 30 깎는다. 약점: 둘레 2칸에 숲이 있으면 세고 없으면 약하다.' });
  var B = S.beats || [0.3];
  X.reg(sid, { tier: big ? 5 : 4, guest: 'mbaku', own: 1,
    cast: function (c) { con(c); c.o = [c.ux, c.uy, dirOf(c)]; c.dim(last(B) + 0.7).castPose(MB.l).sfx('shout'); c.fx('mbaku_peaks', { x: c.ux, y: c.uy, dr: c.o[2], sz: big ? 1.15 : 1, rt: B.map(function (v) { return v - 0.25; }), dur: last(B) + 0.6 }); B.forEach(function (v) { c.at(max(0, v - 0.25), function () { c.fx('mbaku_staff', { x: c.o[0], y: c.o[1], dr: c.o[2], sz: big ? 1.3 : 1.1, dur: 0.9 }); }); }); },
    beat: function (c, i, L) {
      var o = c.o;
      var k = 0; c.hits(function (tx, ty, n, w) { if (k++ < (c.lite ? 3 : 6)) c.fx('mbaku_avalanche', { x: tx, y: ty, tid: w && w.id, lx: tx, ly: ty, ox: (o[0] - o[2] * 2) * 16 + 8, oy: o[1] * 16 + 4, lean: c.lite, dur: 0.8 }); }, 8);
      if (!L) c.boom('slam').shake(0.2).light(o[0], o[1] - 2, 30, MB.y, 0.4, 0.2);
      else { c.boom('quakeHit').shake(big ? 0.45 : 0.32).stop(big ? 0.06 : 0.04).light(o[0], o[1], 44, MB.y, 0.6, 0.3); c.fx('crack', { x: o[0] + o[2] * 1.1, y: o[1] + 0.3, r: big ? 30 : 22, n: 7, c: MB.k, dur: 1.6 }); }
      c.hits(function (tx, ty) { c.burst(tx, ty - 0.3, [MB.u, MB.W, MB.l], c.lite ? 3 : 5, { spd: 50, up: 50, life: 0.5, grav: 150 }); }, 8);
    } });
}
U.km.mbaku = 1.1; U.km.mbakux = 1.16;
mbaku('w_mbaku', false); mbaku('w_mbaku_x', true);

function kate(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.14, 0.3, 0.52], w: [0.25, 0.25, 0.5], k: U.km.katex, desc: '갖가지 촉의 화살을 쏘고 마지막에 다 함께 터뜨려 적 넷에게 모두 220%. 8초 동안 느리게 하고 한 칸 밀어내며 표식을 건다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' }
    : { beats: [0.14, 0.34], w: [0.45, 0.55], k: U.km.kate, desc: '이름표 붙은 화살 넷을 두 번 쏘아 적 넷에게 모두 170%. 6초 동안 느리게 하고 한 칸 밀어낸다. 뭐가 터질지는 쏴 봐야 안다. 약점: 멀리서 쏘면 세고 적이 붙으면 약하다.' });
}
U.km.kate = 1.16; U.km.katex = 1.24;
kate('w_kate', false); kate('w_kate_x', true);

// 옐레나의 단발과 두 발은 이대로 두고, 전기 침을 거두는 동작은 coilpin.js에서 그린다.
function yelena(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.36, 0.8], w: [0.4, 0.6], k: U.km.yelenax, desc: '찌릿한 침을 두 번 쏘아 5칸 안의 적 하나에게 모두 400%. 게이지를 70 깎고 10초 동안 느리게 한다. 나는 자리를 옮긴다. 약점: 둘레 3칸에 적이 한 명이면 세고 셋 이상이면 약하다.' }
    : { beats: [0.42], w: [1], k: 1 });
}
U.km.yelenax = 1.03;
yelena('w_yelena', false); yelena('w_yelena_x', true);

// ───────── 아투마 · 큰 무기와 고래 ─────────
// 피해와 순서만 여기서 정하고 두 물결과 고래의 움직임은 surfcleaver.js에서 그린다.
function attuma(sid, big) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (!S.beats) U.combo(sid, big ? { beats: [0.32, 0.56, 0.94], w: [0.26, 0.26, 0.48], k: U.km.attumax, desc: '큰 무기를 두 번 휘돌리고 고래를 솟구쳐 내려앉혀 둘레 3칸 적에게 모두 280%. 14초 동안 젖게 하고 7초 동안 느리게 하며 두 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' }
    : { beats: [0.34, 0.68], w: [0.45, 0.55], k: U.km.attuma, desc: '큰 무기를 두 번 휘돌리며 물살과 함께 둘레 3칸 적에게 모두 210%. 10초 동안 젖게 하고 한 칸 밀어낸다. 약점: 둘레에 적이 많을수록 세고, 적이 하나뿐이면 약하다.' });
}
U.km.attuma = 1.06; U.km.attumax = 1.1;
attuma('w_attuma', false); attuma('w_attuma_x', true);

})();
