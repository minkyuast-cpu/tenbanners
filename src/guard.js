// 전민 4.2.0 「창 둘」 (guard.js): 같은 브라우저의 다른 창이 이 게임의 저장을 바꾸면, 이 창은 저장을 멈추고 새로 고침만 남긴다.
//   예전: 창 두 곳에서 열어 두면 15초마다 서로의 저장을 말없이 덮었다 (먼저 열어 둔 창의 옛 진행이 새 진행을 지운다).
//   storage 사건은 「다른 창」이 바꿨을 때만 온다 (이 창이 쓴 것에는 오지 않는다). 가져오기 · 되돌리기 신호(tenbanners_mv)는 migrate.js 가 따로 본다.
//   첫 화면에 서 있던 창은 멈추지 않고 저장을 다시 읽어 그린다 (옛 저장으로 「이어하기」를 누르지 않게).
//   멈춘 창은 싸움도 멈춘다 (game.js loop). 알림은 다른 창보다 위에 뜬다 (style.css .tabstale).
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
if (typeof window === 'undefined' || typeof document === 'undefined' || !DS.ui || !DS.G || !DS.Save) return;
var U = DS.ui, G = DS.G, KEY = DS.Save.KEY;
var OWN = 'tenbanners_own', ME = Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ownIv = 0, titleIv = 0;
function show() {
  var old = document.querySelector('.tabstale');
  if (old) { var all = document.querySelectorAll('.ov'); if (all[all.length - 1] === old || !old.parentNode) return; try { old.parentNode.appendChild(old); } catch (x) {} return; }      // 4.3.0: 뒤에 뜬 창이 덮었으면 맨 위로 다시
  if (document.querySelector('.mvsig')) return;
  var q = null;
  try { q = U.overlay('<div class="result onl-ask mv-ask"><h2>다른 창에서 게임을 하고 있습니다</h2><p>같은 게임이 두 창에 열려 있습니다. 서로 저장을 덮지 않게 이 창을 멈췄습니다. 여기서 이어 하려면 새로 고침을 누르세요. 그러면 다른 창이 멈춥니다.</p><button class="btn gold wide" id="tsReload">새로 고침</button></div>', 'modal center mv tabstale'); } catch (x) {}
  if (!q) return;
  q.close = function () {};      // 닫히지 않는다: 새로 고침만 남는다
  var b = q.querySelector('#tsReload'); if (b) b.addEventListener('click', function () { try { location.reload(); } catch (e) {} });
}
function stale() {
  G.saveStale = true; show();
  if (!ownIv) ownIv = setInterval(function () { try { if (G.saveStale) show(); } catch (x) {} }, 1000);      // 다른 창이 걷어 냈으면 다시 띄운다
}
DS.tabStaleShow = show;
// 4.3.0: 「이 게임은 지금 이 창이 한다」 표시. 이어하기 · 새로 시작을 누른 창이 적고, 다른 창은 그것을 보고 멈춘다 (가장 늦게 시작한 창이 이긴다).
//   예전: 멈춘 창을 새로 고쳐 이어 하면 첫 저장이 글자 하나 다르지 않아 다른 창이 모르고, 15초 안에 이 창을 다시 멈췄다 (서로 번갈아 멈추는 고리)
DS.tabClaim = function () { try { localStorage.setItem(OWN, ME + ':' + Date.now()); } catch (x) {} };
DS.tabStale = function (e) {
  if (!e) return false;
  var t = document.getElementById('s-title'), atTitle = !!(t && !t.hidden);
  if (e.key === OWN) {      // 다른 창이 게임을 시작했다
    if (!e.newValue || String(e.newValue).split(':')[0] === ME || atTitle || !G.save || !G.running) return false;
    stale(); return true;
  }
  if (e.key !== KEY) return false;      // 저장소를 통째로 비운 것(key 가 null)은 다른 창의 저장이 아니다
  if (e.newValue === e.oldValue) return false;
  if (atTitle) {      // 첫 화면: 저장을 다시 읽는다. 창이 떠 있으면 「이어하기」를 누를 때 다시 읽는다 (ui.js)
    G.titleStale = true;
    if (!document.querySelector('.ov') && DS.titleRedraw) { G.titleStale = false; try { DS.titleRedraw(); } catch (x) {} }
    else if (!titleIv) titleIv = setInterval(function () {      // 4.3.0: 떠 있던 창이 닫히면 그때 다시 그린다 (예전: 이어하기를 누를 때만 다시 읽어, 「새로 시작」은 옛 화면 그대로였다)
      try {
        var t2 = document.getElementById('s-title');
        if (!G.titleStale || !t2 || t2.hidden) { clearInterval(titleIv); titleIv = 0; return; }
        if (!document.querySelector('.ov') && DS.titleRedraw) { G.titleStale = false; clearInterval(titleIv); titleIv = 0; DS.titleRedraw(); }
      } catch (x) {}
    }, 500);
    return false;
  }
  if (!G.save) return false;
  stale();
  return true;
};
var sg0 = DS.startGame;
if (sg0) DS.startGame = function () { var r = sg0.apply(this, arguments); DS.tabClaim(); return r; };
window.addEventListener('storage', function (e) { try { DS.tabStale(e); } catch (x) { if (DS.DEBUG) throw x; } });
})();
