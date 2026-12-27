// 따끄쎄이버 — 4.4.0 「블렌더 렌더」: 3D 로 렌더한 그림(재질 · 아이콘 · 첫 화면의 달과 성)을 쓰는 틀.
//   그림은 빌드가 CSS 변수(--bl-이름)로 한 번만 넣는다 (build.js · assets/bl/*.webp · 만든 곳: tools/blender/*.py).
//   · CSS 는 var(--bl-이름) 을 바로 쓴다 (style.css 의 html.lux 규칙들). 고급 차림(DS.LUX)일 때만 쓴다 — 예전 그림 느낌에서는 한 점도 바뀌지 않는다.
//   · 캔버스는 DS.blImg(이름) 으로 <img> 를 받는다. 아직 안 읽혔으면 null → 부르는 쪽은 옛 그림을 그리고, DS.blWhen(이름들, cb) 으로 읽힌 뒤 다시 그린다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var HAS = {}, IMG = {}, URL_ = {};
(DS.BLN || []).forEach(function (n) { HAS[String(n).replace(/_/g, '-')] = 1; });
DS.blHas = function (name) { return !!HAS[name]; };
DS.blOn = function () { return !!DS.LUX && DS.ART !== 'pixel'; };
DS.blUrl = function (name) {
  if (!HAS[name] || typeof document === 'undefined') return '';
  if (URL_[name] != null) return URL_[name];
  var v = '';
  try { v = String(getComputedStyle(document.documentElement).getPropertyValue('--bl-' + name) || '').trim(); } catch (e) { v = ''; }
  var m = /^url\(\s*["']?([^"')]+)["']?\s*\)$/.exec(v);
  return (URL_[name] = m ? m[1] : '');
};
function load(name) {
  if (IMG[name]) return IMG[name];
  var u = DS.blUrl(name), o = { img: null, ok: false, bad: !u, cbs: [] };
  IMG[name] = o; if (!u || typeof Image === 'undefined') { o.bad = true; return o; }
  var im = new Image();
  im.onload = function () { o.ok = im.naturalWidth > 0; o.bad = !o.ok; var c = o.cbs; o.cbs = []; c.forEach(function (f) { try { f(); } catch (e) {} }); };
  im.onerror = function () { o.bad = true; var c = o.cbs; o.cbs = []; c.forEach(function (f) { try { f(); } catch (e) {} }); };
  o.img = im; try { im.src = u; } catch (e) { o.bad = true; }
  return o;
}
// 읽힌 그림 (없거나 아직이면 null)
DS.blImg = function (name) { var o = load(name); return o.ok ? o.img : null; };
// 이름들이 모두 읽히면(또는 못 읽는다고 판명되면) cb 를 한 번 부른다. 이미 다 읽혔으면 부르지 않고 true 를 돌려준다.
DS.blWhen = function (names, cb) {
  var wait = names.map(load).filter(function (o) { return !o.ok && !o.bad; }), left = wait.length;
  if (!left) return true;
  wait.forEach(function (o) { o.cbs.push(function () { if (--left === 0 && cb) cb(); }); });
  return false;
};
if (typeof document !== 'undefined') setTimeout(function () { try { ['sc-moon', 'sc-castle', 'sc-cloud', 'fx-palmwind'].forEach(load); } catch (e) {} }, 0);      // 첫 화면 것은 미리 읽어 둔다
})();
