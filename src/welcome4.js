// 전민 4.0.0 「4판 맞이」 (welcome4.js): 4판을 처음 맞는 기기에서 이어하기를 누르면 한 번. 다섯 장면이 이어진다.
//   ① 큰 「4」 가 내리찍힌다 → ② 작전 카드 (석 장이 펼쳐진다) → ③ 연계 (세 가문이 빛줄로 이어진다) → ④ 어스름의 거래 (어둠 속 카드) → ⑤ 선물과 「깃발을 든다」.
//   장면은 저절로 넘어가고, 누르면 바로 다음 장면으로 간다. 연출을 줄인 설정에서는 마지막 장면만 나온다.
//   ui.js renderTitle 이 부른다 (meta.w4 로 한 번만). 3판 맞이를 아직 못 본 기기에서도 이것 하나만 나온다.
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc;
var DUR = [2600, 2500, 2500, 2500];      // 장면 ①~④ 가 머무는 시간 (ms)
function crest(k) { return DS.houseCrest ? DS.houseCrest(k, 30) : ''; }
function dealEmb(k) { var c = DS.DEAL && DS.DEAL.up[k]; return c ? '<i class="w4-dc" style="--c:' + c.c + '"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="' + c.p + '" fill="currentColor"/></svg></i>' : '<i class="w4-dc"></i>'; }
DS.welcome4 = function (s, done) {
  DS.Save.setMeta({ w4: 1, w3: 1, seenVer: DS.VERSION });
  var calm = U.calm && U.calm(), ks = Object.keys(DS.FLAG || {}).slice(0, 3), gift = (DS.GIFT_MAIL || []).filter(function (g) { return g.id === 'v4open'; })[0];
  var got = gift && s && Array.isArray(s.pmail) && s.pmail.some(function (m) { return m && m.id === 'v4open'; });
  var h = '<div class="result w4" data-at="' + (calm ? 4 : 0) + '"><i class="w4-bg" aria-hidden="true"></i>' +
    // ① 4판
    '<section class="w4-s w4-a" data-s="0"><p class="eyebrow w4-eye">따끄쎄이버</p><div class="w4-numw" aria-hidden="true"><i class="w4-ring"></i><i class="w4-ring r2"></i><div class="w4-num"><b>4</b><span>판</span></div></div>' +
    '<h2 class="w4-h">네 번째 판이 열렸다</h2><p class="w4-sub">' + esc(s && s.name || '') + ' 맹주님, 하던 판은 그대로 이어집니다.</p></section>' +
    // ② 작전 카드
    '<section class="w4-s w4-b" data-s="1"><div class="w4-art" aria-hidden="true"><i class="w4-card c1"><em>철벽</em></i><i class="w4-card c2"><em>선봉</em></i><i class="w4-card c3"><em>큰 내기</em></i></div>' +
    '<p class="w4-k">새로 1</p><h2 class="w4-h">작전 카드</h2><p class="w4-sub">싸우기 전에 석 장 가운데 한 장을 고른다.</p></section>' +
    // ③ 연계
    '<section class="w4-s w4-c" data-s="2"><div class="w4-art" aria-hidden="true"><i class="w4-link"></i>' + ks.map(function (k, i) { return '<i class="w4-node n' + (i + 1) + '" style="--c:' + (DS.FLAG[k] || '#c9a96a') + '">' + crest(k) + '</i>'; }).join('') + '<b class="w4-x">연계 3!</b></div>' +
    '<p class="w4-k">새로 2</p><h2 class="w4-h">연계</h2><p class="w4-sub">서로 다른 가주의 기술을 이어 맞히면 더 아프다.</p></section>' +
    // ④ 어스름의 거래
    '<section class="w4-s w4-d" data-s="3"><div class="w4-art" aria-hidden="true">' + dealEmb('blade') + dealEmb('blood') + dealEmb('lord') + '</div>' +
    '<p class="w4-k">새로 3</p><h2 class="w4-h">어스름의 거래</h2><p class="w4-sub">갱도 세 층마다 힘을 한 장 얻는다. 쌓일수록 세진다.</p></section>' +
    // ⑤ 맺음
    '<section class="w4-s w4-e" data-s="4"><div class="w4-mini" aria-hidden="true"><b>4</b><span>판</span></div><h2 class="w4-h">네 번째 판</h2>' +
    '<ul class="w4-new"><li><b>작전 카드</b><span>싸우기 전에 한 장을 고른다</span></li><li><b>연계</b><span>기술을 이어 맞히면 더 아프다</span></li><li><b>어스름의 거래</b><span>갱도 세 층마다 힘을 한 장</span></li><li><b>연속 처치</b><span>잇달아 쓰러뜨리면 수가 오른다</span></li></ul>' +
    (got ? '<p class="w4-gift">' + (DS.iconHtml ? DS.iconHtml('misc', 'ticket', { size: 28 }) : '') + '<span><b>맞이 선물이 우편으로 왔습니다</b><small>영웅 모집권 ' + (gift.tk || 0) + '장, 전설 영웅 모집권 ' + (gift.ltk || 0) + '장</small></span></p>' : '') +
    '<div class="w4-btns"><button class="btn gold wide" data-w4go="1">깃발을 든다</button><button class="lnk" data-w4go="2">바뀐 것 모두 보기</button></div></section>' +
    '<p class="w4-dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></p><p class="w4-hint" aria-hidden="true">누르면 넘어간다</p></div>';
  var o = U.overlay(h, 'modal center w4ov');
  o.classList.add('nodismiss'); if (U.hydrate) U.hydrate(o);
  var box = o.querySelector('.w4'), at = calm ? 4 : 0, notes = false, t0 = performance.now(), tm = 0, SND = ['slam', 'tap', 'star', 'swell', 'level'];
  function go(i) {
    at = Math.max(0, Math.min(4, i)); box.dataset.at = at; t0 = performance.now(); clearTimeout(tm);
    if (!calm) { try { U.A(SND[at]); } catch (x) {} if (at === 0) setTimeout(function () { if (o.isConnected && at === 0) U.A('level'); }, 520); }
    if (at < 4) tm = setTimeout(function () { if (o.isConnected) go(at + 1); }, DUR[at]);
  }
  if (!calm) { U.A('swell'); go(0); }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-w4go]');
    if (at < 4) { if (performance.now() - t0 > 300) go(at + 1); return; }
    if (!b || performance.now() - t0 < 350) return;
    notes = b.dataset.w4go === '2'; U.A('ok'); o.close();
  });
  o.onclose = function () { clearTimeout(tm); if (done) done(notes); };
  DS.w4At = function () { return o.isConnected ? at : -1; };
  return o;
};
})();
