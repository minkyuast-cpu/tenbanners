// 시나리오 입구. 기술 표와 실제 칸 계산을 읽기만 한다. 미리 보느라 싸움을 만들거나 주사위를 굴리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui) return;
var esc = DS.ui.esc;
var here = null;      // 지금 보는 입구의 시나리오 (불러내는 졸개의 이름이 그 화의 겉옷을 따른다)
function moves(b) {
  var list = [];
  function group(body, phase) {
    if (!body) return;
    function add(key, rage) {
      var s = DS.SKILLS[key];
      if (s) list.push({ key:key, sk: s, body: body, tag: (phase ? '두 번째 몸 ' : '') + (rage ? '격노 ' : '') });
    }
    (body.skills || []).forEach(function (k) { add(k, false); });
    if (body.enr) (body.enr.add || []).forEach(function (k) { add(k, true); });
  }
  if (DS.finScn && DS.finScn(here)) return DS.finMoves();      // 7.3.0 마지막 싸움은 제 기술이 따로 있다
  group(b, false);
  if (b && b.phase2) group(DS.BOSSES[b.phase2], true);
  return list;
}
function shape(s) {
  if (s.area === 'all') return s.side === 'ally' ? '적 모두' : '우리 편 모두';
  if (s.tg === 'row') return '가로 한 줄';
  if (s.tg === 'dir') return '앞으로 ' + s.len + '칸' + (s.cone ? ' 부채꼴' : '');
  if (s.tg === 'self' && !s.area) return '보스 자신';
  var n = { adj: '바로 옆 여덟 방향', cross: '긴 십자', ring: '고리 모양', r1: '둘레 1칸', r2: '둘레 2칸', r3: '둘레 3칸', r4: '둘레 4칸', disc5: '둘레 지름 11칸의 원' }[s.area] || '한 칸';
  if (s.tg === 'multi') return '최대 ' + s.n + '명 · 한 명마다 ' + n;
  if (s.tg === 'self') return '보스 ' + n;
  return (s.leap ? '뛰어들어 ' : '') + (s.rng ? (s.rng[0] === s.rng[1] ? s.rng[1] : s.rng.join('~')) + '칸 거리 · ' : '') + n;
}
function effects(s) {
  var a = [];
  (s.eff || []).forEach(function (e) {
    var dur = e.dur ? ' ' + e.dur + '초' : '';
    if (e.t === 'dmg') a.push((e.type === 'magic' ? '마법' : '물리') + ' 피해' + (e.drain ? ' · 체력 흡수' : ''));
    if (e.t === 'gauge') a.push('게이지 ' + (e.v > 0 ? '+' : '') + e.v);
    if (e.t === 'buff') a.push(({ def: '방어', atk: '공격' }[e.s] || '능력') + ' ' + (e.p > 0 ? '+' : '') + e.p + '%' + dur);
    if (e.t === 'status') a.push(({ slow: '느려짐', burn: '화상', poison: '중독' }[e.s] || '상태 이상') + dur);
    if (e.t === 'hazard') a.push(({ fire: '불길', poison: '독웅덩이', frost: '얼음' }[e.k] || '위험한 땅') + dur);
    if (e.t === 'pull') a.push('최대 ' + e.n + '칸 끌기');
    if (e.t === 'knock') a.push(e.n + '칸 밀기');
    if (e.t === 'blink') a.push('순간 이동');
    if (e.t === 'emerge') a.push('땅에서 솟기');
    if (e.t === 'summon') a.push((DS.foeLook ? DS.foeLook(e.type, here).n : (DS.ENEMIES[e.type] || {}).name) + ' ' + e.n + '마리 소환');
  });
  return a.join(' · ');
}
// 큰 몸, 고리 안쪽과 부채꼴의 빈 칸까지 엔진과 맞춘다. 여럿을 겨누면 한 사람 몫만 그린다.
function diagram(m) {
  var s = m.sk, sz = m.body.sz || [1, 1], dir = s.tg === 'dir', body = dir || s.tg === 'self';
  if (s.area === 'all' || (body && !dir && !s.area)) return '';
  var g = Object.create(DS.Sim.prototype), u = { x: 7, y: 7, fw: sz[0], fh: sz[1] };
  g.w = g.h = 19;
  var tiles = g.areaTiles(u, s, dir ? u.x + u.fw : u.x, u.y), map = {}, l = 6, t = 6, r = 8, b = 8;
  function put(x, y, key) {
    l = Math.min(l, x); t = Math.min(t, y); r = Math.max(r, x); b = Math.max(b, y);
    map[x + ',' + y] = key;
  }
  tiles.forEach(function (p) { put(p[0], p[1], 'hit'); });
  var x, y;
  if (body) for (y = 0; y < u.fh; y++) for (x = 0; x < u.fw; x++) put(u.x + x, u.y + y, 'foe');
  else put(u.x, u.y, 'hit mark');
  var w = r - l + 1, h = b - t + 1;
  var html = '<svg class="gbgrid" aria-hidden="true" viewBox="0 0 ' + w * 10 + ' ' + h * 10 + '">';
  for (y = t; y <= b; y++) for (x = l; x <= r; x++) {
    html += '<rect x="' + ((x - l) * 10 + 1) + '" y="' + ((y - t) * 10 + 1) + '" width="8" height="8" rx="1" class="' + (map[x + ',' + y] || 'safe') + '"/>';
  }
  return html + '</svg>';
}
function detail(m) {
  var s = m.sk, grid = diagram(m);
  var last = DS.reelLesson && DS.reelLesson(DS.G.save, here, m.key);
  return grid + '<div><b>' + esc(m.tag + s.name) + '</b><em>' + (s.cast ? '예고 ' + s.cast + '초' : '바로 사용') + '</em><p>' + esc(shape(s)) + '</p><p>' + esc(effects(s)) + '</p>' +
    (last ? '<p class="gb-last">' + esc(last) + '</p>' : '') +
    (grid ? '<small>빨강은 맞는 칸' + (s.tg === 'dir' || s.tg === 'self' ? ' · 금빛은 보스' : ' · 흰 테는 목표') + '</small>' : '') + '</div>';
}
DS.gateBrief = function (b, s) {
  here = s || null;
  var list = moves(b);
  if (!list.length) return '';
  return '<dt class="gbtitle">보스의 기술<small>눌러 보기</small></dt><dd class="moves gbmoves">' + list.map(function (m, i) {
    return '<button type="button" aria-expanded="false" data-gbm="' + i + '">' + (m.tag ? '<small>' + esc(m.tag) + '</small>' : '') + esc(m.sk.name) + '</button>';
  }).join('') + '</dd><dd class="gbdetail" hidden aria-live="polite"></dd>';
};
DS.gateRead = function (btn, b, s) {
  here = s || null;
  var host = btn.closest('.gbmoves'), panel = host.nextElementSibling, prev = host.querySelector('[aria-expanded="true"]');
  var m = moves(b)[+btn.dataset.gbm];
  if (!m) return;
  if (prev) prev.setAttribute('aria-expanded', 'false');
  var on = prev !== btn;
  panel.hidden = !on;
  panel.innerHTML = on ? detail(m) : '';
  btn.setAttribute('aria-expanded', '' + on);
  if (on) panel.scrollIntoView({ block: 'nearest' });
};
DS.gateShade = function (s) {
  var t = s.theme;
  return /^(lava|blood|war|desert|volcano|canyon)$/.test(t) ? 'ember' :
    /^(coast|sky|lake|snow)$/.test(t) ? 'ice' : /^(grass|rot|highland|plague)$/.test(t) ? 'fern' : 'dusk';
};
})();
