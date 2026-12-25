// 전민 2.14.0 몬스터 도감 (화면): 만난 몬스터를 지역마다 모아 본다. 셈과 보상은 play.js (DS.dexHit · DS.dexList · DS.dexWeak).
//   종류는 DS.ZONES 의 무리 목록과 DS.ENEMIES 만 읽는다 — 몬스터가 늘어도 여기는 고칠 것이 없다.
//   여는 곳: 메뉴 설정 탭의 「몬스터 도감」 줄 (play.js 가 DS.fieldOptRow 뒤에 붙인다 · data-mdex), 또는 DS.dexOpen()
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
DS.dexOpen = function (pick) {      // pick: 열자마자 펼칠 몬스터 종류 (도감 쪽지를 눌러 왔을 때)
  var U = DS.ui, G = DS.G; if (!U || !U.sheet || !G || !G.save || !DS.dexList) return null;
  var rows, detail;
  var o = U.sheet('몬스터 도감', function () {
    var s = G.save, list = rows = DS.dexList(s), c = DS.dexCount(s), K = DS.PLAY.dex.know;
    var html = '<p class="dexhd"><b class="num">' + c.n + '</b> / ' + c.of + ' <small>처음 잡으면 골드를 받는다. ' + K + '마리를 잡으면 약점이 적힌다. 한 지역의 몬스터를 모두 만나면 소모품을 받는다.</small></p>' + (DS.nemDexRow ? DS.nemDexRow(s) : '');      // 2.16.0: 숙적 목록으로 가는 줄
    list.forEach(function (x) {
      x.places = Object.keys(DS.ZONES).filter(function (k) { return (DS.ZONES[k].mobs || []).indexOf(x.type) >= 0; });
    });
    detail = function (sel) {
      return '<div class="dexsel' + (sel.n ? ' on' : ' no') + '" role="status">' + '<b>' + esc(sel.n ? sel.name : '???') + '</b><small>' + (sel.n ? '잡은 수 ' + sel.n.toLocaleString() + '마리' : '아직 만나지 못했다') + '</small>' +
        (sel.places.length ? '<p>나오는 곳 · ' + esc(sel.places.map(function (k) { return DS.ZONES[k].name; }).join(', ')) + '</p>' : '') +
        (sel.kin ? '<p>' + esc(sel.kin) + (sel.other.length ? ' 다른 모습: ' + esc(sel.other.join(', ')) + '.' : '') + '</p>' : '') +
        '<p>' + esc(sel.n ? sel.info : '처음 잡으면 이름이 남고 골드를 받는다.') + (sel.n ? (sel.weak ? ' 약점: ' + esc(sel.weak) + '.' : ' ' + (K - sel.n) + '마리를 더 잡으면 약점이 적힌다.') : '') + '</p></div>';
    };
    var zones = [], by = {};
    list.forEach(function (x) { var z = x.zone || '_'; if (!by[z]) { by[z] = []; zones.push(z); } by[z].push(x); });
    zones.forEach(function (z) {
      var l = by[z], all = z === '_' ? l.map(function (x) { return x.type; }) : DS.ZONES[z].mobs.filter(function (k) { return DS.ENEMIES[k]; }), n = all.filter(function (k) { return s.dex && s.dex[k] > 0; }).length;      // 지역의 수는 그 지역에 나오는 모든 종류로 센다 (칸은 처음 나오는 지역에 한 번만)
      var here = l.filter(function (x) { return x.n > 0; }).length, more = all.length - l.length;      // 2.14.0: 제목의 수는 아래 칸의 수와 같게 (앞 지역 칸에 이미 있는 종류는 따로 한 줄로)
      html += '<h4 class="fam">' + esc(z === '_' ? '그 밖의 곳' : DS.ZONES[z].name) + ' <i class="own">' + (n >= all.length ? '다 만났다' : here + ' / ' + l.length) + '</i></h4>' +
        (more > 0 && n < all.length ? '<p class="dexmore">이 지역에는 앞 지역 칸에 있는 종류도 ' + more + '가지 나온다. 모두 합쳐 ' + n + ' / ' + all.length + '</p>' : '') + '<div class="dexg">';
      l.forEach(function (x) {
        html += '<button class="dexc' + (x.n ? ' on' : ' no') + '" data-mdx="' + esc(x.type) + '" aria-label="' + esc(x.n ? x.name + ', ' + x.n + '마리' : '아직 만나지 못한 몬스터') + '">' +
          '<span class="dexi">' + (x.sprite && DS.SPR && DS.SPR[x.sprite] ? U.sprTag(x.sprite, '', 2) : '<b aria-hidden="true">?</b>') + '</span><b>' + esc(x.n ? x.name : '???') + '</b><small>' + (x.n ? x.n.toLocaleString() + '마리' + (x.weak ? ' · 약점' : '') : '') + '</small></button>';
      });
      html += '</div>';
    });
    return html;
  }, 'sub dex mdex');
  DS.dexBrowse(o, 'mon', rows, detail);
  if (DS.dexSlipOpened) DS.dexSlipOpened(o, typeof pick === 'string' ? pick : '');      // 5.17.0: 새로 적힌 칸의 표와 먼저 펼치기 (dexslip.js)
  return o;
};
// 낮은 레벨 도전 보상 (play.js DS.dareInfo): 입구 창의 몸판 끝에 한 줄 — 출전을 바꿔 몸판이 다시 그려지면 다시 붙인다
var og0 = DS.openGate;
if (og0) DS.openGate = function (s, lock) {
  var r = og0.apply(this, arguments);
  try {
    var all = document.querySelectorAll('.ov'), o = all[all.length - 1], G = DS.G;
    var put = function () {
      var sb = o && o.isConnected ? o.querySelector('.sb') || o.querySelector('.sheet') : null, d = sb && !lock && DS.dareInfo && G && G.save ? DS.dareInfo(G.save, s) : null, old = sb && sb.querySelector('.dareln');
      if (old && (!d || old.textContent !== d.text)) { old.remove(); old = null; }
      if (d && !old) { var f = sb.querySelector('.facts'); (f || sb).insertAdjacentHTML(f ? 'afterend' : 'beforeend', '<p class="soft dareln">' + esc(d.text) + '</p>'); }
    };
    put(); if (o) o.addEventListener('click', function () { setTimeout(put, 60); });
  } catch (x) {}
  return r;
};
if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-mdex]') : null; if (!b) return;
  e.stopPropagation(); if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.dexOpen();
});
})();
