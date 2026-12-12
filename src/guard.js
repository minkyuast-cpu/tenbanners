// 전민 4.2.0 「창 둘」 (guard.js): 같은 브라우저의 다른 창이 이 게임의 저장을 바꾸면, 이 창은 저장을 멈추고 새로 고침만 남긴다.
//   예전: 창 두 곳에서 열어 두면 15초마다 서로의 저장을 말없이 덮었다 (먼저 열어 둔 창의 옛 진행이 새 진행을 지운다).
//   storage 사건은 「다른 창」이 바꿨을 때만 온다 (이 창이 쓴 것에는 오지 않는다). 가져오기 · 되돌리기 신호(tenbanners_mv)는 migrate.js 가 따로 본다.
//   첫 화면에 서 있던 창은 멈추지 않고 저장을 다시 읽어 그린다 (옛 저장으로 「이어하기」를 누르지 않게).
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof window === 'undefined' || typeof document === 'undefined' || !DS.ui || !DS.G || !DS.Save) return;
var U = DS.ui, G = DS.G, KEY = DS.Save.KEY;
function show() {
  if (document.querySelector('.tabstale, .mvsig')) return;
  var q = null;
  try { q = U.overlay('<div class="result onl-ask mv-ask"><h2>다른 창에서 게임을 저장했습니다</h2><p>같은 게임이 두 창에 열려 있습니다. 이 창이 그 저장을 덮지 않게 멈췄습니다. 새로 고치면 가장 최근 저장으로 이어 합니다.</p><button class="btn gold wide" id="tsReload">새로 고침</button></div>', 'modal center mv tabstale'); } catch (x) {}
  if (!q) return;
  q.close = function () {};      // 닫히지 않는다: 새로 고침만 남는다
  var b = q.querySelector('#tsReload'); if (b) b.addEventListener('click', function () { try { location.reload(); } catch (e) {} });
}
DS.tabStaleShow = show;
DS.tabStale = function (e) {
  if (!e || (e.key !== null && e.key !== KEY)) return false;      // key 가 null 이면 저장소를 통째로 비운 것
  if (e.key === KEY && e.newValue === e.oldValue) return false;
  var t = document.getElementById('s-title');
  if (t && !t.hidden) {      // 첫 화면: 저장을 다시 읽는다. 창이 떠 있으면 「이어하기」를 누를 때 다시 읽는다 (ui.js)
    G.titleStale = true;
    if (!document.querySelector('.ov') && DS.titleRedraw) { G.titleStale = false; try { DS.titleRedraw(); } catch (x) {} }
    return false;
  }
  if (!G.save) return false;
  G.saveStale = true; show();
  return true;
};
window.addEventListener('storage', function (e) { try { DS.tabStale(e); } catch (x) { if (DS.DEBUG) throw x; } });
})();
