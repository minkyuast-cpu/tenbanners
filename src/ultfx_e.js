// 명품 필살기 (e): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   고죠 · 세종 · 메구미 · 프리렌 · 야마모토 · 죠고 · 해리. 사람마다 한 장면을 따로 그린다.
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, env = X.env;
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
function oval(g, x, y, rx, ry, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill(); }
function dist(ax, ay, bx, by) { return Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay)); }
// 불꽃 한 혀 (아래가 뿌리) · 둘레에 납작한 고리로 늘어놓기
function tongue(g, h, w, col, a, sw) { g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.9, -h * 0.55, sw, -h); g.quadraticCurveTo(w * 0.9, -h * 0.55, w, 0); g.closePath(); g.fill(); }
function ringOf(x, y, r, n, fn) { for (var i = 0; i < n; i++) { var t = i * TAU / n; fn(x + cos(t) * r, y + sin(t) * r * 0.45, i); } }
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain,
    pulse: o.pulse, cancel: o.cancel, motion: o.motion,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// 빛살의 피해와 밀치기 순서. 연출은 prismrack.js에서 실제 타격을 따라간다.
[false,true].forEach(function(big){
  var sid=big?'w_frieren_x':'w_frieren';
  U.combo(sid,{ beats: big ? [0.5, 0.58, 0.66, 0.74, 0.82, 0.9, 1.35] : [0.38, 0.48, 0.58, 0.68, 1.0], w: big ? [1, 1, 1, 1, 1, 1, 3.4] : [1, 1, 1, 1, 2.4], k: big ? 1.43 : 1.35, push: big ? [1, 3, 6] : [2, 4],
      desc: big ? '4칸 안의 적 하나에게 숨긴 마력을 다 풀어 빛살 여섯 줄기를 꽂고, 굵은 빛줄기와 하늘의 빛기둥으로 끝낸다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.'
        : '4칸 안의 적 하나에게 가는 빛살 네 줄기를 꽂고 굵은 빛줄기로 끝낸다. 모두 더해 마법 380%. 두 칸 밀어낸다. 옛날에는 무서운 마법이었는데 이제는 누구나 쓴다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' });
  // ultfx_end가 이 등록을 보고 기존 마법 피해를 보정한다.
  X.reg(sid,{guest:'frieren',tier:big?5:4,own:1,
    cast:function(c){DS.prismRackCast(c);},cancel:function(c){DS.ultMotion.cancelCast(c);},
    motion:big?'양쪽 수정 부채를 포개 하늘빛과 맞물리기':'수정 살 넷을 접어 한 줄기로 쏘기'});
});

// ───────── 해리 포터 · 엑스펠리아르무스 / 익스펙토 패트로눔 ─────────
[false,true].forEach(function(big){
  var sid=big?'w_harry_x':'w_harry';
  U.combo(sid,{ beats: big ? [0.62, 0.74, 0.86, 0.98, 1.1, 1.5] : [0.3, 0.46, 0.62, 0.95], w: big ? [1, 1, 1, 1, 1, 3] : [1, 1, 1, 2.2], k: big ? 1.43 : 1.37, push: big ? [1, 3, 5] : [1, 3],
      desc: big ? '4칸 안의 적 하나를 은빛 사슴이 다섯 번 들이받고 빛을 터뜨린다. 모두 더해 마법 480%. 세 칸 밀어내고 게이지를 40 깎는다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.'
        : '4칸 안의 적 하나를 붉은 빛줄기로 세 번 밀고 터뜨린다. 모두 더해 마법 380%. 두 칸 밀어낸다. 아는 주문이 이것뿐이라는 말도 있다. 약점: 체력이 절반 아래면 세고 90% 이상이면 약하다.' });
  // 다른 마법과 같은 시점에 피해 보정을 받는다. 실제 그림은 glasshart.js에 둔다.
  X.reg(sid,{guest:'harry',tier:big?5:4,own:1,
    cast:function(c){DS.glassHartCast(c);},cancel:function(c){DS.ultMotion.cancelCast(c);},
    motion:big?'은빛 사슴 등불로 다섯 차례 들이받기':'붉은 수정을 돌려 빛 여덟 번 쏘기'});
});

// ───────── 야마모토 겐류사이 · 유인약화 / 잔화의 태도 ─────────
//   보통: 불의 고리와 불기둥. 각성: 불길이 칼로 빨려 든 고요, 하얗게 사라지는 한 획
var YM = { core: '#7a1608', red: '#e8401c', org: '#ff9a2a', yel: '#ffe27a', ash: '#d8d0c4', white: '#fff6e0', dark: '#2a2420' };
X.kind('yama_ring', { L: 1, draw: function (g, p, f, time, V, x, y) {      // m 0 퍼지는 불의 고리 · 1 불기둥의 성 · 2 화면을 채웠다가 칼끝으로 빨려 드는 불길
  if (!DS.ultMotion.visibleCaster(V, p.a)) return;
  if (V.calmN) f = 0.38;
  var el = f * p.dur, a = p.m > 1 ? 1 : env(f, 0.03, 0.38), k = V.calmN ? 0 : time * 14, gr = out(el / 0.25), q = p.m > 1 ? u01((el - p.t1) / (p.t2 - p.t1)) : 0, e = q * q, bx = x + (p.s || 1) * 7, by = y - 50;
  if (q >= 1) return;
  ringOf(x, y + 4, p.m ? p.r * (1 - e * 0.85) : 10 + p.r * out(f * 1.4), p.n, function (px, py, i) {
    var h = p.m > 1 ? (34 + hs(i, 5) * 30) * gr * (1 - e) : p.m ? p.h * out(f * 3) * (0.85 + hs(i, 9) * 0.3) : (12 + hs(i, p.sd) * 10) * (1 - f * 0.6), m = p.m > 1 ? 2.2 : p.m ? 1.8 : 1, sw = sin(k + i * 1.7) * (1 + m);
    if (p.m && py > y && abs(px - x) < 15) h *= 0.47;
    frame(g, px + (bx - px) * e, py + (by - py) * e, (px - x) * (p.m > 1 ? -0.013 * q : 0.004), function () { tongue(g, h * 1.2, 5 * m, YM.core, a * 0.5, sw); tongue(g, h, 3.8 * m, YM.red, a, sw); tongue(g, h * 0.65, 2.4 * m, p.m ? YM.org : YM.yel, a, sw * 0.6); if (p.m) tongue(g, h * 0.4, 2.6, YM.white, a, 0); });
  });
  if (p.m > 1) frame(g, x + (bx - x) * e, y + 4 - 54 * e, 0, function () { var h = 76 * gr * (1 - e); tongue(g, h * 1.15, 24, YM.core, 0.55, sin(k) * 5); tongue(g, h, 18, YM.red, 1, sin(k) * 5); tongue(g, h * 0.6, 9, YM.yel, 1, 0); });
  g.globalAlpha = 1;
} });
X.kind('yama_stroke', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 하얗게 사라지는 한 획
  if (!DS.ultMotion.visibleCaster(V, p.a)) return;
  if (V.calmN) f = 0.2;
  var L = p.len, d = out(f / 0.14), w = f < 0.14 ? 1 : p.w * out((f - 0.14) / 0.14) * (f < 0.45 ? 1 : 1 - (f - 0.45) / 0.55), i;
  frame(g, x, y - 6, 0, function () {
    var x0 = -L * p.s, x1 = x0 + 2 * L * p.s * d, m = (x0 + x1) / 2, h = (x1 - x0) / 2;
    g.globalAlpha = 0.3 * (f < 0.6 ? 1 : (1 - f) / 0.4); g.fillStyle = YM.ash; U.lens(g, m - h * 1.04, m + h * 1.04, w * 2.6); g.fill();
    g.globalAlpha = f < 0.7 ? 1 : (1 - f) / 0.3; g.fillStyle = W; U.lens(g, m - h, m + h, max(0.6, w)); g.fill();
    if (!p.lean && f > 0.45) for (i = 0; i < 16; i++) dot(g, (hs(i, 4) * 2 - 1) * L, -(f - 0.45) * 30 * hs(i, 2), 1, W, (1 - f) * 1.6);
  });
  g.globalAlpha = 1;
} });
function yama(sid, big) {
  ult(sid, big, 'yamamoto', { motion: big ? '불을 칼에 담아 하얗게 가르기' : '지팡이에서 칼을 뽑아 불기둥 세우기',
    cancel: function (c) { DS.ultMotion.ashSteel.cancel(c); },
    col: big ? YM.yel : YM.red, pose: 'sink', snd: 'fireRoar',
    combo: big ? { beats: [1.2], w: [1], k: 1,
      desc: '불길이 칼로 빨려 들고, 칼이 지나간 자리가 하얗게 사라진다. 둘레 3칸 적에게 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' }
      : { beats: [0.42, 0.6, 0.78, 1.15], w: [1, 1, 1, 2], k: 1.53, push: [1, 3],
      desc: '칼을 뽑자 불의 고리가 세 번 퍼지고 불기둥이 선다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 쉰 살부터 세고 서른 살 아래면 약하다.' },
    cast: function (c) { DS.ultMotion.ashSteel.cast(c, big); },
    beat: function (c, i, last) { DS.ultMotion.ashSteel.beat(c, i, last); } });
}
yama('w_yamamoto', false); yama('w_yamamoto_x', true);

// ───────── 죠고 · 개관철위산 / 극노의 별똥 ─────────
//   보통: 발밑의 용암 기둥과 왕관처럼 터지는 둘레. 각성: 비스듬히 내려와 꽂히는 큰 별똥
function jogo(sid, big) {
  ult(sid, big, 'jogo', { col: '#ff6a1a', pose: big ? 'rise' : 'sink', snd: 'fireRoar',
    motion: big ? '껍질을 벗으며 떨어지는 별똥' : '땅을 밀어 올려 터뜨리는 용암',
    cancel: function (c) { DS.ultMotion.cancelCast(c); },
    combo: { beats: big ? [0.75, 0.88, 1.01, 1.6] : [0.42, 0.58, 0.74, 1.1], w: big ? [1, 1, 1, 2.6] : [1, 1, 1, 2], k: big ? 1.34 : 1.42, push: [1, 3],
      desc: big ? '큰 별똥의 부스러기가 세 번 떨어지고 별똥이 내리꽂힌다. 둘레 3칸 적에게 모두 더해 마법 270%. 두 칸 밀어내고 방어를 10초 동안 30% 낮추며 게이지를 30 깎는다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.'
        : '발밑에서 용암이 세 번 솟고 둘레가 터진다. 둘레 3칸 적에게 모두 더해 마법 200%, 두 칸 밀어내고 방어를 8초 동안 25% 낮춘다. 약점: 둘레 3칸에 적이 넷 이상이면 세고 하나뿐이면 약하다.' },
    cast: function (c) { DS.ultMotion.caldera(c, big); },
    beat: function (c, i, last) { DS.ultMotion.erupt(c, big, last); } });
}
jogo('w_jogo', false); jogo('w_jogo_x', true);

// ───────── 고죠 사토루 · 허식 자 / 무량공처 ─────────
//   보통: 맞닿은 파랑과 빨강이 지운다. 각성: 별의 영역 위로 앞을 통째로 지우는 보랏빛
var GJ = { blue: '#4aa0ff', red: '#ff3a4a', pur: '#b04aff', deep: '#3a0a6a', pale: '#f0e0ff', sky: '#bfe8ff', void: '#05030c' };
function hole(g, x, y, R, a) { dot(g, x, y, R * 1.5, GJ.pur, a * 0.3); dot(g, x, y, R * 1.08, GJ.pale, a); dot(g, x, y, R, GJ.pur, a); dot(g, x, y, R * 0.78, GJ.void, a); }
function orb(g, x, y, r, col, a) { dot(g, x, y, r * 1.9, col, a * 0.3); dot(g, x, y, r, col, a); dot(g, x, y, r * 0.45, W, a); }
X.kind('gojo_purple', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 두 구슬이 맞닿아 날아간다 (예고 동안)
  var el = f * p.dur, sep = u01(1 - (el - 0.15) / 0.3), m = u01((el - 0.3) / 0.15), go = u01((el - p.t0) / (p.t1 - p.t0)), e = go * go * (3 - 2 * go), tx = p.lx * 16 + 8, ty = p.ly * 16 + 4, s = p.s, ox = x + s * 6, oy = y - 12, R = 3 + 5 * m, j;
  if (el > p.t1) return;
  if (m < 1) { orb(g, ox - s * 10 * sep, oy - 6 * sep, 3.6, GJ.blue, u01(el / 0.15)); orb(g, ox + s * 10 * sep, oy + 6 * sep, 3.6, GJ.red, u01(el / 0.15)); }
  if (m > 0) {
    if (go > 0) for (j = 3; j > 0; j--) orb(g, ox + (tx - ox) * max(0, e - j * 0.08), oy + (ty - oy) * max(0, e - j * 0.08), R * (1 - j * 0.2), GJ.deep, m * 0.35);
    orb(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * (1 + go * 0.6), GJ.pur, m); dot(g, ox + (tx - ox) * e, oy + (ty - oy) * e, R * 2.2, GJ.pale, m * 0.15);
  }
  g.globalAlpha = 1;
} });
X.kind('gojo_erase', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 지우는 구: 보라 테 안이 검게 비고, 줄며 사라진다
  var R = p.r * (0.45 + 0.55 * out(f * 4)) * (f < 0.55 ? 1 : 1 - (f - 0.55) / 0.45), a = f < 0.7 ? 1 : (1 - f) / 0.3;
  hole(g, x, y - 6, R, a); g.globalAlpha = 1;
} });
X.kind('gojo_wipe', { L: 1, draw: function (g, p, f, time, V, x, y) {      // 보랏빛 구가 맞은 자리를 지나 앞을 통째로 지우며 나간다 (뒤에 검게 빈 띠)
  var d = p.len * out(f * 1.3), R = p.r * (f < 0.7 ? 1 : 1 - (f - 0.7) / 0.3), a = f < 0.75 ? 1 : (1 - f) / 0.25;
  frame(g, x, y - 6, p.a, function () {
    g.globalAlpha = a * 0.55; g.fillStyle = GJ.void; g.fillRect(-p.back, -R * 0.8, d + p.back, R * 1.6); g.globalAlpha = a * 0.5; g.fillStyle = GJ.pur; g.fillRect(-p.back, -R * 0.86, d + p.back, 1.4); g.fillRect(-p.back, R * 0.8, d + p.back, 1.4);
    hole(g, d, 0, R, a);
  });
  g.globalAlpha = 1;
} });
X.kind('gojo_void', { L: 0, draw: function (g, p, f, time, V, x, y) {      // 사람들 아래에 깔리는 영역: 검은 바닥에 별, 보랏빛 테
  var R = p.r * out(f * p.dur / 0.35), a = f < 0.82 ? 1 : (1 - f) / 0.18, i, sx, sy, k = V.calmN ? 0 : time;
  oval(g, x, y + 4, R, R * 0.5, GJ.void, a * 0.78); g.globalAlpha = a * 0.7; g.strokeStyle = GJ.pur; g.lineWidth = 2; g.stroke(); g.strokeStyle = GJ.sky; g.lineWidth = 0.7; g.beginPath(); g.ellipse(x, y + 4, R * 0.94, R * 0.47, 0, 0, TAU); g.stroke();
  for (i = 0; i < (p.lean ? 16 : 34); i++) { sx = hs(i, 3) * TAU; sy = hs(i, 7) * 0.85 * R; g.globalAlpha = a * (0.4 + 0.6 * abs(sin(k * 3 + i))); g.fillStyle = i % 4 ? W : GJ.sky; g.fillRect(x + cos(sx) * sy, y + 4 + sin(sx) * sy * 0.5, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
  g.globalAlpha = 1;
} });
function gojo(sid, big) {
  ult(sid, big, 'merlin', { col: big ? GJ.sky : GJ.pur, pose: big ? 'rise' : 'back',
    cast: function (c, B) { if (big) { c.fx('gojo_void', { x: c.ux + c.s * 1.5, y: c.uy, r: 84, lean: c.lite, dur: B[0] + 1.2 }); c.wash(GJ.deep, 0.1, B[0] + 0.8); } },
    mark: function (c, e) { c.fx('gojo_purple', { x: c.ux, y: c.uy, s: c.s, lx: c.cx, ly: c.cy, t0: e.dur - 0.32, t1: e.dur, dur: e.dur + 0.02 }); },
    beat: function (c, i, last, T) {
      var x = T.x, y = T.y, a = Math.atan2(y - c.uy, x - c.ux);
      c.boom(big ? 'holy' : 'thunderBig').shake(big ? 0.42 : 0.3).stop(big ? 0.09 : 0.06).light(x, y, 50, big ? GJ.pale : GJ.pur, 0.9, 0.45);
      if (big) { var D = dist(c.ux, c.uy, x, y) * 16; c.flash(GJ.pale, 0.08).wash(GJ.deep, 0.1, 0.8).fx('gojo_wipe', { x: x, y: y, a: a, r: 26, len: 150, back: D, dur: 0.9 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: D + 160, w: 6, c: GJ.pur, c2: GJ.pale, grow: 0.4, dur: 2.4 }); c.spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.void], 16, a, 0.4, { spd: 150, up: 20, life: 0.6, size: 2 }); }
      else { c.fx('gojo_erase', { x: x, y: y, r: 22, dur: 0.6 }); c.fx('uf_scar', { x: c.ux, y: c.uy + 0.3, a: a, len: dist(c.ux, c.uy, x, y) * 16 + 20, w: 3, c: GJ.pur, c2: GJ.pale, grow: 0.1, dur: 2 }); c.wash(GJ.deep, 0.08, 0.6).spray(x, y - 0.3, [GJ.pur, GJ.pale, GJ.deep], 12, a, 0.6, { spd: 130, up: 20, life: 0.5, size: 2 }); }
    },
    chain: function (c, a, b) { c.fx('beam', { x0: a[0], y0: a[1], x1: b[0], y1: b[1], w: 3, c: GJ.sky, c2: W, dur: 0.3 }); c.ring(b[0], b[1], 14, GJ.sky, { dur: 0.3 }); } });
}
gojo('w_merlin', false); gojo('w_merlin_x', true);

// ───────── 세종대왕 · 훈민정음 / 집현전의 밤 ─────────
// 글자가 찍히는 시각은 다음 타격이 실제로 들어오는 때다. 이동으로 집중이 깨지면 종이도 거둔다.
function sejong(sid, big) {
  ult(sid, big, 'sejong', { col: '#ffce61', pose: 'rise',
    motion: big ? '스물여덟 활자를 맞춰 동료에게 나누기' : '네 번 찍어 완성하는 훈민정음',
    cast: function (c) { DS.printshop.open(c, big); },
    pulse: function (c) { DS.printshop.press(c, false); },
    beat: function (c, i, last) { DS.printshop.press(c, last); },
    cancel: function (c) { DS.printshop.stop(c); }
  });
}
sejong('w_sejong', false); sejong('w_sejong_x', true);

// 그림자 연못은 nightford.js에서 판정을 따라 그린다.

})();
