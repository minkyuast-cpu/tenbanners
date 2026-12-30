// 명품 필살기 (e): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   세종 · 메구미 · 프리렌 · 야마모토 · 죠고 · 해리. 사람마다 한 장면을 따로 그린다.
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
var sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = PI * 2, max = Math.max, hs = X.hs, W = '#ffffff', u01 = U.u01, out = U.out, frame = U.frame, env = X.env;
function abs(v) { return v < 0 ? -v : v; }
function dot(g, x, y, r, c, a) { g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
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
