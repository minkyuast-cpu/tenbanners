// 명품 필살기 (p): 틀과 붓은 ultfx.js, 만드는 법은 docs/ULTFX.md
//   제갈량 · 을지문덕 · 마리 퀴리 · 아이작 뉴턴 · 요다 · 진 그레이 · 사루만. 사람마다 한 장면을 따로 그린다
//   예고 낙하(fall) · 특별 효과(wx) · 회복만 하는 기술은 엔진 값을 그대로 두고 그림만, 한 방짜리는 U.combo 로 박자를 나눈다 (skdmg 로 전과 같게 잰다).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var X = DS.skfx, U = DS.ultfx; if (!X || !U) return;
function tgt(c) { var id = c.ids && c.ids[0], p = id != null ? c.pos(id) : null; return { id: id, x: p ? p[0] : c.cx, y: p ? p[1] : c.cy }; }
// 한 필살기를 단다: o = { col, pose, snd, combo, cast(c, B, L), mark, chain, beat(c, i, last, T, B, L) }. 준비 · 어둠 · 빛은 여기서 같이
function ult(sid, big, who, o) {
  var S = DS.SKILLS[sid]; if (!S) return;
  if (o.combo) U.combo(sid, o.combo);
  var B = S.beats || [S.fall ? S.fall.delay : 0.45], L = B.length - 1;
  X.reg(sid, { tier: big ? 5 : 4, guest: who, own: 1, mark: o.mark, chain: o.chain, motion: o.motion, cancel: o.cancel,
    cast: function (c) {
      if (DS.WI_FXH && DS.WI_FXH.con) DS.WI_FXH.con(c);
      c.s = c.dx < -0.01 ? -1 : 1; c.a0 = c.ang;
      c.dim(B[L] + 0.7).castPose(o.col).pose(o.pose || 'back', B[0], big ? 5 : 3).sfx(o.snd || 'chant').light(c.ux, c.uy - 1, big ? 38 : 28, o.col, 0.55, B[0]);
      if (o.cast) o.cast(c, B, L);
    },
    beat: function (c, i, last) { o.beat(c, i, last, tgt(c), B, L); } });
}

// ───────── 제갈량 · 동남풍 / 적벽의 불바람 ─────────
// 마법 피해 보정 전에 등록한다. 그림은 eastwind.js에서 중간 타격까지 받아 그린다.
function zhugeliang(sid, big) {
  U.combo(sid, { beats: big ? [0.45, 0.6, 0.75, 0.9, 1.25] : [0.4, 0.55, 0.7, 0.95], w: big ? [1, 1, 1, 1, 2.2] : [1, 1, 1, 1.6], k: 1.36, push: big ? [4] : [3] });
  X.reg(sid, { tier: big ? 5 : 4, guest: 'zhugeliang', own: 1,
    motion: big ? '불붙은 배 다섯 척이 바람을 타고 달린다' : '깃털 부채로 여덟 번 불바람을 보낸다',
    cast: function (c) { DS.eastwind.start(c, big); },
    pulse: function (c) { DS.eastwind.blow(c, false, false); },
    beat: function (c, i, last) { DS.eastwind.blow(c, true, last); },
    cancel: function (c) { DS.eastwind.cancel(c); }
  });
}
zhugeliang('w_zhugeliang', false); zhugeliang('w_zhugeliang_x', true);

// 을지문덕의 수문과 물살은 sluice.js에서 그린다.

// 마리 퀴리의 유리관과 빛의 자국은 cloudtrail.js에서 그린다.

// ───────── 아이작 뉴턴 · 만유인력 / 프린키피아 ─────────
// 첫 타격에 끌려온 길을 긋는다. 사과가 갈라지는 것은 두 번째 타격이 실제로 들어올 때뿐이다.
function newton(sid, big) {
  ult(sid, big, 'newton', { col: '#ffd071', pose: 'rise', snd: 'magic',
    motion: big ? '궤도를 벗어난 사과와 펼쳐지는 책' : '가지에서 떨어져 둘로 갈라지는 사과',
    cast: function (c) { DS.applefall.start(c, big); },
    beat: function (c, i, last) { DS.applefall.land(c, last); },
    cancel: function (c) { c.gravity.cut = true; DS.ultMotion.cancelPose(c, c.gravity); }
  });
}
newton('w_newton', false); newton('w_newton_x', true);
// ───────── 요다 · 포스 / 포스와 함께하길 ─────────
// 지층을 들어 올리는 박자와 반사 장비는 shale.js에서 실제 명중과 원거리 반사를 따라간다.
function yoda(sid, big) {
  ult(sid, big, 'yoda', { col: '#a8ffae', pose: 'rise', snd: 'holy',
    motion: big ? '세 번 들썩인 돌을 접어 쌍날로' : '바위를 밀어내고 손등에 돌날을 붙이기',
    cast: function (c) { DS.shale.start(c, big); },
    beat: function (c) { c.boom('slam').shake(big ? 0.36 : 0.24).stop(0.05).light(c.cx, c.cy, 47, '#b6ff94', 0.55, 0.4); },
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
}
yoda('w_yoda', false); yoda('w_yoda_x', true);

// ───────── 진 그레이 · 마음의 손 / 불새의 날개 ─────────
//   보통: 커다란 분홍빛 손이 내려와 적을 움켜쥐고 들어 올렸다가 내리친다. 각성: 화면을 덮는 두 날개의 불새가 적 위에 떠서, 가운데 사람의 그림자가 두 팔을 벌린 채 날개로 위에서 아래로 감싸며 내리꽂힌다. 불이 터져 둘레로 옮겨 붙는다
// 마법 보정 전에 등록하고 실제 낙하와 연쇄를 emberwing.js에서 읽는다.
[false, true].forEach(function (big) {
  X.reg(DS.wiUlt('jeangrey', big), { tier: big ? 5 : 4, guest: 'jeangrey', own: 1,
    motion: big ? '접은 날개를 펴고 불깃 여섯 개와 몸통으로 내리꽂기' : '손끝을 차례로 말아 쥐고 손바닥으로 누르기',
    cast: function (c) { DS.emberwing.start(c, big); },
    chain: function () {},
    cancel: function (c) { DS.ultMotion.cancelCast(c); }
  });
});
})();
