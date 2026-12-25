// 일곱 글자 (6.0): 누를 때마다 한 글자씩 외친다. 서막의 「내 대에서 끝낸다」와 32화 맺음의 「다음은 내가 선다」가 같은 손 장치다.
//   DS.seven(host, 글자들, 줄마다의 목소리, 끝나면, opt) → { el, press(), info(), close() }
//     host      = 얹을 곳 (화면을 덮는 창. position 이 있는 요소)
//     글자들    = ['다','음','은','내','가','선','다'] 또는 '다음은내가선다'. 한 칸에 두세 글자를 넣어도 된다 (짧게 보기)
//     목소리    = 글자마다 한 사람 [{ n:'만석', c:그림 이름 또는 병과, col:'#ffd257', p:음높이 }, …] · 한 사람이면 객체 하나 · 함수(i) 도 된다. 빈 칸은 앞사람을 잇는다
//     끝나면(n) = 마지막 글자가 다 울린 뒤에 한 번 부른다 (n = 누른 수)
//     opt       = { line 띄어 쓴 한 줄('다음은 내가 선다' · 글자가 하나씩 켜진다), button 단추의 말, hint 안내, wait 한동안 손이 없을 때의 안내, end 마지막 글자 뒤에 붙는 것('!' · 기본 없음),
//                   echo 글자마다의 메아리 ['late','late','late','late','first','first','first'] (late = 검은 글자가 반 박자 늦게 · first = 검은 글자가 먼저 와 있다),
//                   gap 글자 사이 최소 초(0.22), hold 마지막 글자 뒤에 머무는 초(1.1), keep 끝난 뒤에도 마지막 글자를 남긴다(close 는 부른 쪽이), calm 움직임 없이 · 한 번에 한 줄,
//                   snd(i, n) 소리, onHit(i, 글자, 마지막인가), onEcho(i, 먼저인가), html(이름) → 이름 칸의 HTML, face(c) → 얼굴 칸의 HTML }
//   누르지 않으면 언제까지나 기다린다 (저절로 넘어가지 않는다). Enter · Space 로도 누른다. 시험: tools/t_seven.js
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined') return;
var WAIT = 5000;
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function A(n, a) { try { DS.Audio.sfx(n, a); } catch (x) {} }
if (DS.Audio && DS.Audio.def) {
  // 글자가 꽂히는 소리: 북 한 번 위에 그 사람의 목소리 높이
  DS.Audio.def('svHit', function (tone, noise, a) { a = a || {}; var k = a.k || 0, p = a.p || 196; noise(0.2 + 0.2 * k, 0.16 + 0.14 * k, 190, 0.6, 0, 'lowpass'); tone(96, 44, 0.24 + 0.2 * k, 'square', 0.07 + 0.04 * k); tone(p, p * 1.02, 0.22, 'sawtooth', 0.035); tone(p * 1.5, p * 1.5, 0.2, 'triangle', 0.03, 0.01); });
  // 메아리: 낮고 멀다
  DS.Audio.def('svEcho', function (tone, noise, a) { var p = (a && a.p || 196) / 2; tone(p, p * 0.94, 0.5, 'sawtooth', 0.03); tone(p * 1.01, p * 0.95, 0.6, 'sine', 0.06, 0.03); tone(p, p * 0.92, 0.5, 'sine', 0.025, 0.3); noise(0.5, 0.035, 240, 0.6, 0.02, 'lowpass'); });
  DS.Audio.def('svEnd', function (tone, noise) { noise(0.7, 0.3, 160, 0.5, 0, 'lowpass'); tone(82, 36, 0.7, 'square', 0.1); [392, 523, 659, 784].forEach(function (f, i) { tone(f, f, 0.9, 'triangle', 0.035, 0.04 + i * 0.03); }); });
}
DS.seven = function (host, chars, voices, done, opt) {
  opt = opt || {}; if (typeof opt === 'string') opt = { line: opt };
  var L = typeof chars === 'string' ? Array.from(chars.replace(/\s/g, '')) : chars.slice(), n = L.length, echo = opt.echo || [], calm = !!opt.calm, gap = (opt.gap == null ? 0.22 : opt.gap) * 1000;
  var line = opt.line || L.join(''), i = 0, lit = 0, last = -1e9, closed = false, over = false, timers = [], inputAt = performance.now(), nudged = false, dark = -1, log = [], pend = false;
  var el = document.createElement('div'); el.className = 'sv7' + (calm ? ' calm' : '') + (opt.cls ? ' ' + opt.cls : '');
  el.innerHTML = '<div class="sv7-big" aria-hidden="true"><i class="sv7-echo"></i><b class="sv7-ch"></b></div><div class="sv7-dock"><div class="sv7-box" aria-live="polite"><span class="sv7-face"></span><span class="sv7-say"><b></b><i></i></span></div><p class="sv7-hint"></p><button type="button" class="sv7-act"><span></span></button></div>';
  var big = el.querySelector('.sv7-ch'), ech = el.querySelector('.sv7-echo'), box = el.querySelector('.sv7-box'), hint = el.querySelector('.sv7-hint'), act = el.querySelector('.sv7-act'), who = '';
  function later(fn, ms) { var t = setTimeout(function () { if (!closed) fn(); }, ms); timers.push(t); }
  function voice(k) { var v = typeof voices === 'function' ? voices(k) : Array.isArray(voices) ? voices[k] : voices; if (v || k <= 0) return v || {}; return voice(k - 1); }
  function face(v) { if (!v.c) return ''; if (opt.face) return opt.face(v.c); try { return DS.ui.sprTag(DS.CLASSES && DS.CLASSES[v.c] ? DS.lookName(v.c, 10) : v.c, '', 2); } catch (x) { return ''; } }
  function showWho(k) {
    var v = voice(k), key = (v.n || '') + '|' + (v.c || ''); if (key === who) return; who = key;
    box.style.setProperty('--fc', v.col || '#f6cf57'); box.querySelector('.sv7-say b').innerHTML = opt.html ? opt.html(v.n || '') : esc(v.n || '');
    box.querySelector('.sv7-face').innerHTML = face(v); if (v.c) try { DS.ui.hydrate(box); } catch (x) {}
    if (!calm && k > 0) { box.classList.remove('on'); void box.offsetWidth; box.classList.add('on'); }
  }
  function drawLine() {
    var c = 0; box.querySelector('.sv7-say i').innerHTML = Array.from(line).map(function (ch) { if (ch === ' ') return ' '; return '<u' + (c++ < lit ? ' class="on"' : '') + '>' + esc(ch) + '</u>'; }).join('') + (i >= n && opt.end ? '<u class="on">' + esc(opt.end) + '</u>' : '');
  }
  function glyph(node, text, cls) { node.textContent = text; node.dataset.n = String(Array.from(text).length); node.className = node === big ? 'sv7-ch' : 'sv7-echo'; void node.offsetWidth; node.classList.add('on'); if (cls) cls.split(' ').forEach(function (c) { node.classList.add(c); }); }
  function echoAt(k, first) {      // 검은 글자
    if (closed || dark >= k || k >= n) return; dark = k; log.push({ e: k, first: !!first }); glyph(ech, L[k], first ? 'first' : 'late'); A('svEcho', voice(k)); if (opt.onEcho) opt.onEcho(k, !!first);
  }
  function presage() { if (!closed && i < n && echo[i] === 'first') echoAt(i, true); }      // 다음 글자의 메아리가 먼저 와 있다
  function hit() {
    pend = false; if (closed || over) return;
    var k = i, end = k === n - 1, txt = L[k]; i++; lit += Array.from(txt.replace(/\s/g, '')).length; last = performance.now();
    showWho(k); drawLine(); log.push({ g: k });
    big.style.setProperty('--h', String(Math.round(46 - 40 * (k / Math.max(1, n - 1))))); glyph(big, txt + (end && opt.end ? opt.end : ''), end ? 'end' : ''); if (echo[k] !== 'first' && !echo[k]) ech.className = 'sv7-echo';
    if (opt.snd) opt.snd(k, n); else A(end ? 'svEnd' : 'svHit', { k: k / Math.max(1, n - 1), p: voice(k).p });
    if (echo[k] === 'late') later(function () { echoAt(k, false); }, 330);
    if (!end && echo[k + 1] === 'first') later(presage, 640);
    if (opt.onHit) opt.onHit(k, txt, end);
    if (end) { over = true; act.disabled = true; el.classList.add('done'); later(finish, calm ? 1400 : (opt.hold == null ? 1.1 : opt.hold) * 1000); }
  }
  function finish() { if (!opt.keep) close(); if (done) { var d = done; done = null; d(n); } }
  function press() {
    if (closed || over || pend) return false;
    var now = performance.now(); inputAt = now; if (nudged) { nudged = false; hint.innerHTML = opt.hint || hint.dataset.d; el.classList.remove('wait'); }
    if (i > 0 && now - last < gap) return false;
    if (opt.ready && !opt.ready()) return false;
    act.classList.remove('hit'); void act.offsetWidth; act.classList.add('hit');
    if (echo[i] === 'first' && dark < i) { echoAt(i, true); pend = true; later(hit, 260); return true; }      // 빨리 눌러도 메아리가 먼저다
    hit(); return true;
  }
  function key(e) { if (closed || (e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) press(); }
  function close() { if (closed) return; closed = true; timers.forEach(clearTimeout); document.removeEventListener('keydown', key, true); if (el.parentNode) el.parentNode.removeChild(el); }
  hint.dataset.d = '단추를 누를 때마다 한 글자씩 말해요'; hint.innerHTML = opt.hint || hint.dataset.d; act.querySelector('span').textContent = opt.button || '말하기';
  el.addEventListener('click', function (e) { e.stopPropagation(); if (e.target.closest('.sv7-act')) press(); });      // 바탕을 눌러 다음 줄로 넘어가지 않게
  ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(function (t) { el.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
  document.addEventListener('keydown', key, true);
  showWho(0); drawLine(); host.appendChild(el); try { act.focus({ preventScroll: true }); } catch (x) {}
  (function watch() { if (closed || over) return; if (!nudged && performance.now() - inputAt > WAIT) { nudged = true; hint.innerHTML = opt.wait || opt.hint || hint.dataset.d; el.classList.add('wait'); } timers.push(setTimeout(watch, 400)); })();
  later(presage, 900);
  return { el: el, press: press, close: close, echo: echoAt, info: function () { return { i: i, n: n, over: over, closed: closed, wait: nudged, dark: dark, log: log.slice(), glyph: big.textContent, shadow: ech.textContent, who: voice(Math.max(0, i - 1)).n || '', lit: lit }; } };
};
})();
