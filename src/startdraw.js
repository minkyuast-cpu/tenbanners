// 전민 5.37.0 「첫걸음」: 새 판의 시작 장면 (주인 결정)
//   맹주의 이름을 쓰지 않는다. 병과를 고르면 그 병과의 위인 가운데 한 사람이 뽑혀 맹주가 된다 (정하는 곳은 wi.js DS.wiStart).
//   이 파일은 뽑히는 장면만 그린다: 얼굴이 빠르게 넘어가다 느려지고, 한 사람에서 멈추고, 빛이 터지고, 이름이 찍힌다.
//   곡은 audio.js 의 「firstday」(우리가 지은 가락). 장면이 닫히면 부른 쪽이 도입 이야기로 넘긴다.
//   설정 「사건 연출」 끔 · 조용한 시험(DS.G.quiet)에서는 뜨지 않는다 (시험은 DS.startDrawForce). 「움직임 줄이기」에서는 넘김 없이 바로 보여 준다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var W = DS.WI || {}, G = DS.G, esc = U.esc, A = U.A;
function calm() { return !!(U.calm && U.calm()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function lookOf(w, px) { var nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); return U.sprTag(DS.wiDressAdd ? DS.wiDressAdd(nm, w.id, false) : nm, '', px || 3); }
// 넘어가는 얼굴의 차례: 같은 병과의 위인을 섞어 n 장, 마지막 장이 뽑힌 사람
DS.START_DRAW = { cards: 20, first: 55, last: 430, hold: 520, guard: 500 };
function reelOf(w, n) {
  var pool = (DS.wiStartPool ? DS.wiStartPool(w.cls) : []).filter(function (x) { return x.id !== w.id; }), out = [], i, j, t;
  for (i = pool.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  for (i = 0; i < n - 1 && pool.length; i++) out.push(pool[i % pool.length]);
  out.push(w);
  return out;
}
// 넘김 사이의 시간: 처음에는 빠르게, 끝으로 갈수록 느리게 (세제곱으로 늦춘다)
function gapOf(i, n) { var P = DS.START_DRAW, k = n > 1 ? i / (n - 1) : 1; return Math.round(P.first + (P.last - P.first) * k * k * k); }
DS.startDrawGap = gapOf;
DS.START_REDRAW = 10;      // 5.67.0 (주인 요청): 첫 영웅을 다시 뽑을 수 있는 횟수
// opt: { left: 남은 다시 뽑기, redo: 다시 뽑는 일 (ui.js newForm), again: 다시 뽑은 장면인가 (넘김이 짧다) }
DS.startDraw = function (s, id, cb, opt) {
  opt = opt || {};
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  var w = W[id]; if (!s || !w) return done();
  if (((G.quiet || DS.startDrawOff) && !DS.startDrawForce) || mode() === 'off') return done();      // startDrawOff: 예전 시험이 도입으로 바로 넘어가게 하는 손잡이
  var cm = calm(), P = DS.START_DRAW, cls = DS.CLASSES[w.cls] || {}, reel = cm ? [w] : reelOf(w, mode() === 'short' || opt.again ? 9 : P.cards), n = reel.length;
  var pool = DS.wiStartPool ? DS.wiStartPool(w.cls).length : n, work = DS.wbWorkOf ? DS.wbWorkOf(w.id) : null;
  var from = work && work.work ? work.work : w.era ? w.era.rg + ' · ' + w.era.age : '';
  var ult = DS.SKILLS && DS.SKILLS['w_' + w.id] ? DS.SKILLS['w_' + w.id].name : '', trait = DS.wiTrait ? DS.wiTrait(w.id) : '';
  // 5.42.0: 같은 작품의 위인이 몇인지, 몇이 모이면 인연이 맺어지는지 한 줄 (인연의 이름은 맺을 때까지 아껴 둔다)
  var mate = work && work.duo ? work.ids.filter(function (x) { return x !== w.id; })[0] : null;      // 5.44.0: 단짝이면 짝의 이름을 알려 준다
  var bond = mate && DS.WI[mate] ? '<p class="sds sdbond">' + esc(work.work) + '의 단짝 ' + esc(DS.WI[mate].n) + ' · 둘이 만나면 인연이 맺어진다</p>' :
    work && work.ids && work.ids.length ? '<p class="sds sdbond">' + esc(work.work) + '의 위인 ' + work.ids.length + '명 · ' + (work.need || 3) + '명이 모이면 인연이 맺어진다</p>' : '';
  var lines = '', rays = '', sparks = '', k;
  for (k = 0; k < 18; k++) lines += '<i style="--i:' + k + '"></i>';
  for (k = 0; k < 12; k++) rays += '<i style="--i:' + k + '"></i>';
  for (k = 0; k < 16; k++) sparks += '<i style="--i:' + k + ';--x:' + ((k * 37) % 100) + ';--d:' + (2.2 + (k % 5) * 0.5) + 's"></i>';
  var cards = reel.map(function (x, i) { return '<div class="sdcard' + (i === n - 1 ? ' last' : '') + '" data-i="' + i + '"><i class="sdpor">' + lookOf(x, 5) + '</i><b>' + esc(x.n) + '</b></div>'; }).join('');
  var html = '<div class="sdraw' + (cm ? ' calm' : '') + '" role="dialog" aria-label="' + esc('맹주가 정해진다. ' + w.n) + '" style="--fc:' + (DS.FLAG[w.cls] || '#ffb84a') + '">' +
    '<div class="sdsky"></div><div class="sdlines" aria-hidden="true">' + lines + '</div><div class="sdsparks" aria-hidden="true">' + sparks + '</div>' +
    '<p class="sdhd"><b>' + esc(cls.name || '') + '</b>의 위인 ' + pool + '명 가운데 한 사람</p>' +
    '<div class="sdreel" aria-hidden="true">' + cards + '</div>' +
    '<div class="sdflash" aria-hidden="true"></div><div class="sdring" aria-hidden="true"></div>' +
    '<div class="sdwin" hidden><p class="sdwh">맹주가 정해졌다</p><div class="sdbig"><span class="sdrays" aria-hidden="true">' + rays + '</span>' + lookOf(w, 8) + '</div>' +
    '<small class="sdt">' + esc(w.t) + '</small><b class="sdn">' + esc(w.n) + '</b><q class="sdq">' + esc(w.q) + '</q>' +
    '<p class="sds">' + esc((cls.name || '') + (from ? ' · ' + from : '')) + '</p>' +
    (ult ? (DS.skillHall ? '<button type="button" class="sds sdu sdpeek" data-sdpeek><span>필살기 「' + esc(ult) + '」</span><b>미리 보기</b></button>' : '<p class="sds sdu">필살기 「' + esc(ult) + '」</p>') : '') +      // 5.47.0: 누르면 그 필살기를 바로 본다 (기술 구경 · skillhall.js)
    (DS.SECOND[w.id] ? '<p class="sds sdp">2단 고유기 · ' + esc(DS.SECOND[w.id].name) + '</p>' : '') +
    (trait ? '<p class="sds sdtr">특색 · ' + esc(trait) + '</p>' : '') + bond +
    '<div class="sdbtn">' + (opt.redo ? '<button type="button" class="btn sdre" data-sdre' + (opt.left > 0 ? '' : ' disabled') + '><b>다시 뽑기</b><small>' + (opt.left > 0 ? opt.left + '번 남음' : '다 썼다') + '</small></button>' : '') +
    '<button type="button" class="btn gold wide sdgo" data-sdgo>함께 간다</button></div></div>' +
    '<small class="sdtap">누르면 바로 본다</small></div>';
  var o = U.overlay(html, 'modal sdrawov'), root = o.querySelector('.sdraw'), t0 = performance.now(), tm = 0, at = -1, shown = false, prev = '';
  U.hydrate(o);
  try { if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm('firstday'); } catch (x) {}
  var cardEls = Array.prototype.slice.call(o.querySelectorAll('.sdcard'));
  function show(i) {
    if (at >= 0 && cardEls[at]) cardEls[at].classList.remove('on');
    at = i; var el = cardEls[i]; if (!el) return;
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  }
  function reveal() {
    if (shown || !o.isConnected) return; shown = true; clearTimeout(tm);
    show(n - 1); root.classList.add('hit');
    A('slam'); setTimeout(function () { if (o.isConnected) A('rare'); }, cm ? 0 : 160);
    setTimeout(function () {
      if (!o.isConnected) return;
      root.classList.add('won'); var win = o.querySelector('.sdwin'); win.hidden = false; A('swell');
      var tap = o.querySelector('.sdtap'); if (tap) tap.hidden = true;
      try { var b = o.querySelector('[data-sdgo]'); if (b) b.focus({ preventScroll: true }); } catch (x) {}
    }, cm ? 0 : P.hold);
  }
  function step(i) {
    if (shown || !o.isConnected) return;
    if (i >= n - 1) return reveal();
    show(i); A(i % 2 ? 'coinTick' : 'flip');
    tm = setTimeout(function () { step(i + 1); }, gapOf(i, n));
  }
  function end() { if (!o.isConnected) return; clearTimeout(tm); o.close(); }
  o.onclose = function () { clearTimeout(tm); done(); };
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-sdgo]')) { A('ok'); end(); return; }
    var re = e.target.closest('[data-sdre]');
    if (re) {      // 이 장면을 닫고 (도입으로 넘기지 않고) 새로 뽑은 장면을 연다
      if (re.disabled || !(opt.left > 0) || !cb) return;
      A('flip'); var keep = cb; cb = null; re.disabled = true; end();
      if (!opt.redo()) keep();
      return;
    }
    var pk = e.target.closest('[data-sdpeek]');
    if (pk) { A('tap'); pk.classList.add('seen'); try { o.sdPeek = DS.skillHall(w.id); } catch (x) { if (DS.DEBUG) throw x; } return; }      // 장면은 그대로 두고 그 위에 연다. 닫으면 이 장면으로 돌아온다
    if (!shown && (performance.now() - t0 >= P.guard || DS.startDrawForce)) reveal();
  });
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { if (!shown) { e.preventDefault(); reveal(); } } });
  o.sdReveal = reveal; o.sdEnd = end; o.sdId = w.id;
  if (cm) reveal(); else tm = setTimeout(function () { step(0); }, opt.again ? 260 : 650);
  return o;
};
// 시험과 이어 가기용: 떠 있는 장면을 바로 끝낸다 (뽑힌 사람은 이미 정해져 있다)
DS.startDrawEnd = function () { var o = document.querySelector('.sdrawov:not(.ghost)'); if (o && o.sdEnd) { o.sdEnd(); return true; } return false; };
DS.startDrawReveal = function () { var o = document.querySelector('.sdrawov:not(.ghost)'); if (o && o.sdReveal) o.sdReveal(); };
})();
