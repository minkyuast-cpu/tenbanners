// 5.37.1 불씨를 던져라. 사람이 겨눈 적이 꼭 맞는 칸을 찾는다.
// 명령을 내기 전에는 전장을 바꾸지 않는다. 명령에는 유닛 객체 대신 그 적의 번호만 남긴다.
(function () {
'use strict';
var DS = globalThis.DS;
function areaAttack(S) {
  return !!(S && S.tg === 'tile' && S.rng && !S.item && S.side !== 'ally' && !S.leap &&
    /^(r[123]|cross|ring)$/.test(S.area) && S.eff && S.eff.some(function (e) { return e.t === 'dmg'; }) &&
    !S.give);
}
DS.windSkill = function (u, S) { return u && !u.dead && !u.arena && u.side === 'ally' && areaAttack(S); };
function enemy(v) { return v && v.side === 'enemy' && !v.dead && !v.gone && !v.veil; }
function sample(s, u, S, x, y) {
  var tiles = s.areaTiles(u, S, x, y), foes = s.victims(u, S, tiles).filter(enemy);
  return { x:x, y:y, tiles:tiles, ids:foes.map(function (v) { return v.id; }) };
}
// 빈 곳은 길목에 미리 쏠 수 있게 그대로 둔다. 사거리도 중심 칸까지로 센다.
DS.windGround = function (s, u, S, pt) {
  var a = sample(s, u, S, pt.x, pt.y), d = DS.fpTile(pt.x, pt.y, u);
  a.near = d < S.rng[0]; a.far = d > S.rng[1];
  return a;
};
DS.windPlan = function (s, u, S, v) {
  if (!enemy(v) || !DS.windSkill(u, S)) return null;
  var r = S.area === 'r1' ? 1 : S.area === 'r2' ? 2 : 3, hi = S.rng[1], best, bd, bs;
  if (DS.fpDist(u, v) > hi + r) return null;
  // 고리의 빈 속, 십자의 모서리와 큰 보스의 여러 칸은 실제 타격 판정에 맡긴다.
  s.diamond(u.x, u.y, hi).forEach(function (p) {
    var x = p[0], y = p[1], d = DS.fpTile(x, y, v);
    if (d > r || DS.fpTile(x, y, u) < S.rng[0]) return;
    var a = sample(s, u, S, x, y);
    if (a.ids.indexOf(v.id) < 0) return;
    // 싸우던 무리를 겨눌 때 옆 무리까지 깨우지 않는 자리가 우선. 다음은 머릿수, 동점이면 표적 가까이.
    var sleep = v.aggro && a.ids.some(function (id) { return !s.byId[id].aggro; }) ? 1 : 0;
    if (!best || sleep < bs || (sleep === bs && (a.ids.length > best.ids.length || (a.ids.length === best.ids.length && d < bd)))) {
      best = a; bd = d; bs = sleep;
    }
  });
  if (!best) return null;
  best.mark = v.id;
  return best;
};
// 직접 누르는 범위 필살기. 공격 지시를 이어받고, 없으면 닿는 보스와 큰 무리 순이다.
// 궁병은 기존 조준이 먼저다. 자동 기술, 예약과 대전은 이 길을 쓰지 않는다.
DS.windUlt = function (s, u, S) {
  if (!DS.windSkill(u, S) || !S.ult) return null;
  var pick = u.order && u.order.t === 'attack' && u.order.tid, foes = s.live('enemy').filter(enemy);
  var live = foes.filter(function (v) { return v.aggro || v.id === pick; });
  if (live.length || u.auto) foes = live;
  function rank(v) { return v.id === pick ? 0 : v.role === 'boss' ? 1 : 2; }
  foes.sort(function (a, b) { return rank(a) - rank(b) || DS.fpDist(a, u) - DS.fpDist(b, u); });
  var best;
  for (var i = 0; i < foes.length; i++) {
    var a = DS.windPlan(s, u, S, foes[i]);
    if (!a) continue;
    if (!best || a.ids.length > best.ids.length) best = a;
    if (rank(foes[i]) < 2) break;
  }
  return best ? { target:{ x:best.x, y:best.y, wind:best.mark }, ids:best.ids, label:best.ids.length + '명' } : null;
};
var words = {
  sejong:'“저기 빈칸이 보이느냐? 거기다 점 하나만 찍어 보자.”',
  jeongyakyong:'“밧줄 값은 제가 내지요. 돌 밑에 서 계시면 약값은 못 냅니다.”',
  davinci:'“잠깐만. 저렇게 모여 있는 꼴은 그려 둬야 해.”',
  newton:'“사과나무를 베어 버렸군. 그래도 떨어질 건 많은데.”',
  jeonwoochi:'“앞줄 양반, 뒤에 계신 분 좀 불러 주시오. 부적이 한 장뿐이라.”',
  wanggeon:'“배를 댈 자리는 저긴데, 다들 마중을 저리 나와서야.”',
  napoleon:'“해가 눈부시다고? 그럼 우리 뒤에 두면 되겠군.”',
  gwonyul:'“돌이 떨어졌다고? 그럼 저쪽에 쌓인 걸 도로 받아 오게.”',
  curie:'“표본은 하나면 됩니다. 따라오신 분들은 왜 따라오셨죠?”'
};
DS.windTip = function (S) {
  if (!areaAttack(S) || !S.ult) return '';
  return (words[S.wi] ? words[S.wi] + ' ' : '') +
    '적을 먼저 누르면 그 적과 곁의 무리를 함께 노립니다. 따로 고르지 않으면 닿는 보스, 그다음은 가장 많이 맞힐 자리를 찾습니다.';
};
})();
