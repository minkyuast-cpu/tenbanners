// 밤 사냥: 낮과 밤(daylight.js)을 본편과 잇는다. 밤에 들판에 나온 무리는 더 아프게 때리고, 골드와 전리품을 더 준다.
//   밤인지는 놀이 시간(save.time)으로만 정한다. 해가 지는 그림과 같은 식이라 화면의 밤과 어긋나지 않는다 (그림을 꺼 둔 기기에서도 같다).
//   표시는 무리에 붙는다: 밤에 나온 무리는 날이 밝아도 그대로 세고 그대로 더 준다. 낮에 나온 무리는 밤이 와도 그대로다.
//   들판의 무리만이다. 시나리오, 갱도, 필드 보스, 숙적, 다섯 고개에는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.NIGHT = { am: 1.15, gold: 1.3, drop: 1.3, day: 180, from: 0.315 };      // from: 해의 높이(daylight.js 의 height)가 이보다 높으면 한밤. 180초 가운데 72초쯤
DS.isNight = function (save) {
  var t = save && +save.time, N = DS.NIGHT;
  if (!(t >= 0) || !isFinite(t)) return false;
  return Math.sin((t % N.day) * Math.PI / (N.day / 2)) > N.from;
};
var spec0 = DS.fieldSpec;
if (spec0) DS.fieldSpec = function (type, L, o) {
  var N = DS.NIGHT, night = o && o.save && !o.boss && !/^(nm|fb)/.test(String(o.grp)) && DS.isNight(o.save);
  if (night) o.am = (o.am || 1) * N.am;
  var u = spec0.call(this, type, L, o);
  if (night && u) { u.night = 1; if (u.gold > 0) u.gold = Math.max(1, Math.round(u.gold * N.gold)); }
  return u;
};
// 전리품: 밤 무리의 처치에는 떨어질 확률을 곱한다 (싸움 엔진이 처치 소식에 night 를 실어 준다)
var roll0 = DS.rollDrop;
if (roll0) DS.rollDrop = function (save, e, rnd) {
  if (e && e.night && !e.boss) { var c = {}; for (var k in e) c[k] = e[k]; c.dk = (e.dk > 0 ? e.dk : 1) * DS.NIGHT.drop; e = c; }
  return roll0.call(this, save, e, rnd);
};
// ── 화면 (브라우저에서만): 밤에 들판에 처음 들어서면 한 번 알려 준다 ──
if (typeof document === 'undefined' || !DS.ui) return;
DS.nightHello = function (z) {
  var G = DS.G, s = G && G.save;
  if (!s || !z || z.town || !DS.isNight(s) || (s.seen && s.seen.night)) return;
  (s.seen = s.seen || {}).night = 1;
  setTimeout(function () { if (DS.G.zone === z && !DS.G.scn) DS.ui.toast('밤이다. 밤에 나온 무리는 더 아프지만 골드와 장비를 더 준다', 4200); }, 1600);
};
})();
