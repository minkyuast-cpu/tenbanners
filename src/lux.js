// 열 개의 깃발 — 4.1.0 「검정과 아이보리」: 고급 양장점의 디자인 철학을 화면에 옮긴 그림 느낌.
//   원칙: 덜어 낸다(색은 검정 · 아이보리 · 샴페인 금 셋, 붉은빛은 꼭 필요한 곳에만) · 가는 선(굵은 테 대신 금빛 실선 한 줄) ·
//         누빔 무늬(마름모 박음질)를 판에 옅게 · 번쩍임 대신 작은 별 하나 · 크기와 자리는 그대로.
//   상표 · 로고 · 이름은 쓰지 않는다 (철학만 옮긴다).
//   DS.LUX (기본 켬) 이 켜져 있으면 인물 그림(art.js) · 지도 색(tiles.js) · 전투 화면(view.js) · 화면 틀(style.css 의 html.lux)이 바뀐다.
//   DS.setLux(켬?) 으로 바꾼다 (그림 캐시를 비우고 지금 지도를 다시 굽는다). 고른 값은 이 기기에 남는다 (저장과 따로 — 첫 화면도 같은 그림이게).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var KEY = 'tb_lux';
function rd() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function wr(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
DS.LUX = rd() !== '0';
function cls() { try { document.documentElement.classList.toggle('lux', !!DS.LUX); } catch (e) {} }
cls();
DS.setLux = function (on) {
  on = !!on; if (on === !!DS.LUX) { cls(); return; }
  DS.LUX = on; wr(on ? '1' : '0'); cls();
  try { if (DS.artLuxFlush) DS.artLuxFlush(); if (DS.spriteFlush) DS.spriteFlush(); } catch (e) {}
  try { if (DS.luxViewFlush) DS.luxViewFlush(); } catch (e2) {}
  try { if (DS.hudRepaint) DS.hudRepaint(); } catch (e3) {}
};

// ── 별 한 장: 가늘고 긴 네 갈래 별 (아이보리 속 · 샴페인 금 빛무리). 쓰러뜨린 자리에 잠깐 반짝인다. k = 1 은 우두머리(여덟 갈래) ──
var starC = {};
DS.luxStar = function (k) {
  k = k ? 1 : 0; if (starC[k]) return starC[k];
  var S = 3, W = 64, cv = document.createElement('canvas'); cv.width = W * S; cv.height = W * S;
  var g = cv.getContext('2d'), c = W / 2, gr;
  g.scale(S, S);
  gr = g.createRadialGradient(c, c, 0, c, c, c); gr.addColorStop(0, 'rgba(244,236,214,.6)'); gr.addColorStop(0.35, 'rgba(214,196,150,.2)'); gr.addColorStop(1, 'rgba(214,196,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, W, W);
  function star(R, r, rot, fill) { g.beginPath(); for (var i = 0; i < 8; i++) { var a = i * 0.7854 + rot, q = i % 2 ? r : R; if (i) g.lineTo(c + Math.cos(a) * q, c + Math.sin(a) * q); else g.moveTo(c + Math.cos(a) * q, c + Math.sin(a) * q); } g.closePath(); g.fillStyle = fill; g.fill(); }
  if (k) star(18, 2.3, 0.7854, 'rgba(214,196,150,.9)');      // 우두머리: 빗긴 금빛 갈래를 한 겹 더
  star(29, 2.6, 0, '#d8c69a'); star(28, 1.8, 0, '#fffaf0');
  g.beginPath(); g.arc(c, c, 2.6, 0, 6.2832); g.fillStyle = '#ffffff'; g.fill();
  cv.lw = W; return (starC[k] = cv);
};
})();
