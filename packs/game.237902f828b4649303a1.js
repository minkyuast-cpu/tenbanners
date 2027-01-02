
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var app, SK = DS.SKILLS;
var G = DS.G = { lost: [], vetUps: [], save: null, sim: null, view: null, zone: null, scn: null, sel: null, aim: null, hold: 0, pause: false, promos: [], gain: { exp: 0, gold: 0, loot: [] },
                 bossId: null, wasCombat: false, pendPoi: null, ret: null, running: false, last: 0, hudT: 0, ending: false, chipEls: {},
                 actEls: [], stats: { kills: {}, dmg: {} }, goal: null, laterQ: [], pendBan: null, pendCamp: null, bcast: null, mercSeen: false, lineageQ: [] };      // lineageQ: 가계도 사건 (혼인·출생·사망·후계 의식…) — DS.lineageFlush 가 화면(lineage_ui)으로 넘긴다
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function A(n) { DS.Audio.sfx(n === 'tap' ? 'press' : n); }      // r26: 보통 누름은 부드러운 두 겹 「press」

function josa(w, pair) {
  w = String(w == null ? '' : w); var c = w.charCodeAt(w.length - 1);
  var P = { '이가': ['이', '가'], '을를': ['을', '를'], '은는': ['은', '는'], '와과': ['과', '와'], '으로': ['으로', '로'] }[pair]; if (!P) return w;
  if (!(c >= 0xAC00 && c <= 0xD7A3)) return w + P[0] + '(' + P[1] + ')';
  var jong = (c - 0xAC00) % 28;
  if (pair === '으로') return w + (jong && jong !== 8 ? '으로' : '로');
  return w + (jong ? P[0] : P[1]);
}
DS.josa = josa;
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function sprTag(name, pal, px, flip) { return '<i class="spr" data-spr="' + name + '" data-pal="' + (pal || '') + '" data-px="' + (px || 2) + '"' + (flip ? ' data-flip="1"' : '') + '></i>'; }
function hydrate(root) {
  $$('i[data-spr]', root).forEach(function (i) {

    var asc = i.closest('.ascaskf,.third-now');
    if (DS.heroPlate && !i.dataset.flip && (asc || (i.dataset.spr.indexOf('wi=') >= 0 && i.closest('.sdbig,.wicpor,.ink-face')))) {
      var plate = DS.heroPlate(i.dataset.spr,asc && asc.classList.contains('third-now') ? 128 : 384);
      if (plate) {
        plate.className = 'px toon art exhibit'; plate.__tf = 1;
        i.replaceWith(plate); return;
      }
    }
    var src = DS.spriteCanvas(i.dataset.spr, i.dataset.pal || null, { flip: !!i.dataset.flip, hd: 1 }), px = +i.dataset.px || 2, f = src.width >= 32 ? 2 : 1;
    var c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.className = 'px';
    c.getContext('2d').drawImage(src, 0, 0); c.artSrc = src;      // 7.8.1: 원본을 이어 두어 누구의 그림이고 얼마나 촘촘한지 바로 안다 (view.js 초상 손보기)
    c.style.width = src.width / f * px + 'px'; c.style.height = src.height / f * px + 'px';
    i.replaceWith(c);
  });
}
function h(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); var e = t.content.firstElementChild; hydrate(e); return e; }
function charSpr(ch, px, tier, who) {      // r27: 부대원이 가주인 가문은 그 사람의 모습 (DS.charLook) — 칩·가문 카드·가문 창·결과 창이 모두 이 길
  var pl = null; if (DS.charLook) { try { pl = DS.charLook(ch, G.save, tier, who); } catch (e) { pl = null; } }
  if (pl) return sprTag(pl[0], pl[1], (px || 2) * pl[2]);
  if (tier) return sprTag(DS.lookName(ch.cls, tier, ch.tk), '', px || 2);
  var k = null; if (DS.charSprite) { try { k = DS.charSprite(ch, G.save); } catch (e) { k = null; } } return sprTag(k || DS.lookName(ch.cls, DS.tierOfL(ch.L), ch.tk), '', px || 2); }      // r12: 그래픽 2차 — 초상에도 장비·나이 (DS.charSprite)
var toastT = null;
function toast(msg, ms) {
  var t = $('#toast'); if (!t) return;
  var sg = $('#s-game'), host = sg && sg.hidden ? root() : sg;      // 타이틀에서도 보이게: 게임 화면이 숨어 있으면 #app 에 잠깐 옮겨 단다 (새 판 저장 안내·클라우드 받기)
  if (host && t.parentNode !== host) host.appendChild(t);
  t.textContent = msg; t.classList.toggle('over', !!$('.ov', root()) || host !== sg); toastTop(t); toastLift(t); t.classList.add('on');      // 창이 열려 있으면(또는 타이틀이면) 화면 맨 위에
  clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, ms || 2200);
}
function toastOff() { var t = $('#toast'); if (t) { t.classList.remove('on'); clearTimeout(toastT); } }      // r8 hud: 무거운 창(쓰러짐·전멸)이 뜰 때 떠 있던 토스트는 걷는다
function toastPlace() { var t = $('#toast'); if (t && t.classList.contains('on')) { t.classList.toggle('over', !!$('.ov', root()) || t.parentNode !== $('#s-game')); toastTop(t); toastLift(t); } }      // 떠 있는 토스트를 창 위/아래 자리로 옮긴다

function toastLift(t) {
  var sg = $('#s-game'), b = '';
  t.style.bottom = '';
  if (!t.classList.contains('over') && sg && t.parentNode === sg && !sg.hidden) {
    var hr = sg.getBoundingClientRect(), tr = $('#acts .arow.it.tray', sg), ring = $('#trioBtn', sg), top = 1e9, r, me;
    if (tr && tr.offsetParent !== null) top = tr.getBoundingClientRect().top;
    var sp = $('#selPop', sg); if (sp && sp.offsetParent === sg) top = Math.min(top, hr.top + sp.offsetTop);      // 지휘 판이 올라오는 동안에도 가주 이름을 덮지 않는다
    var fc = $('#fbcard', sg); if (fc && fc.offsetParent !== null) top = Math.min(top, fc.getBoundingClientRect().top);      // 필드 보스 카드의 단추를 덮지 않는다
    if (ring && !ring.hidden && ring.offsetParent !== null) { r = ring.getBoundingClientRect(); me = t.getBoundingClientRect();
      if (me.width && me.right > r.left - 4 && me.left < r.right + 4 && r.top < top) { top = r.top; var nm = $('.trn', ring), nr = nm && nm.textContent ? nm.getBoundingClientRect() : null; if (nr && nr.height && nr.top < top) top = nr.top; } }      // 2.15.1: 고리 위 이름표도 덮지 않는다
    if (top < 1e9) b = Math.round(hr.bottom - top + 8) + 'px';
  }

  if (t.classList.contains('over')) {
    b = 'auto';      // 6.5.0: 낮고 넓은 창의 아래 자리 규칙이 남아 위아래에 함께 붙으면 길게 늘어난다
    var ovs = $$('.ov:not(.ghost)', root()), front = ovs[ovs.length - 1];
    if (front && front.matches('.menu,.dxhall,.findmenu,.twork,.mercs,.gate-window,.ngov,.journey')) {
      t.style.top = 'auto'; b = 'calc(76px + var(--up-b,env(safe-area-inset-bottom, 0px)))';
    }
  }
  t.style.bottom = b;
}

function toastTop(t) {
  var sg = $('#s-game'), top = null;
  if (t.classList.contains('over') && sg && t.parentNode === sg && !sg.hidden) {
    var hr = sg.getBoundingClientRect(), b = 0;
    ['#chips', '#top .tbar'].forEach(function (q) { var e = $(q, sg), r = e && e.offsetParent !== null ? e.getBoundingClientRect() : null; if (r && r.height) b = Math.max(b, r.bottom); });
    if (b > hr.top) top = Math.round(b - hr.top + 6) + 'px';
  }
  t.style.top = top || '';
}
function banner(title, sub, ms) {
  var b = $('#banner'); if (!b) return;
  var card = G.pendBan && G.pendBan[3] && G.pendBan[0] === title ? G.pendBan[3] : null, art = card && card.art;      // 2.15: 시나리오 카드 (scnCard). 그림이 없으면(픽셀 그림 모드) 예전 띠 그대로, 길이만 첫 박자 안으로
  b.innerHTML = (art ? '<i class="sc-bar t"></i><div class="sc-strip"></div><i class="sc-bar b"></i>' : '') + '<b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '');
  var reply = G.pendBan && G.pendBan[0] === title && G.pendBan.reply;
  if (reply) b.insertAdjacentHTML('beforeend', '<small class="btReply">' + esc(reply) + '</small>');

  var mark = !card && G.zone && !G.scn && G.zone.name === title && DS.ART !== 'pixel' && DS.landmark && DS.landmark(G.zone.id);
  b.classList.toggle('arrival',!!mark);
  if (mark) b.insertAdjacentHTML('afterbegin',mark);
  b.classList.toggle('scard', !!art); b.classList.toggle('boss', !!(art && card.boss)); b.style.animationDuration = card && !art ? card.ms + 'ms' : reply ? ms + 'ms' : '';
  if (art) { b.style.setProperty('--cd', card.ms + 'ms'); try { $('.sc-strip', b).appendChild(art); } catch (x) {} }
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
  clearTimeout(b._t); b._t = setTimeout(function () { b.classList.remove('on'); if (art) { b.classList.remove('scard', 'boss'); b.innerHTML = ''; } }, card ? card.ms : ms || 2200);
}


function scnCard(s, beat) {
  var art = null; try { art = DS.cardArt ? DS.cardArt(s) : null; } catch (x) { art = null; }
  return { ms: (beat || BEAT_MS) - 160, art: art, boss: !!(s && s.boss) };
}


function calm() { return !!(DS.calmFx && DS.calmFx()); }
function applyCalm() { var s = G.save, o = s && s.opt; DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = !o || o.calm == null ? null : !!o.calm; document.documentElement.classList.toggle('calm', calm()); }
DS.applyCalm = applyCalm;
function haptic(ms) { var s = G.save; if (s && s.opt && s.opt.hap === false) return; try { if (navigator.vibrate) navigator.vibrate(ms); } catch (x) {} }
function icon(n, sz, cls) { return DS.icon ? DS.icon(n, sz, cls ? { cls: cls } : null) : ''; }

function deny(el, tag, msg) {
  A('deny'); haptic(18);
  if (el && el.classList) {
    el.classList.remove('deny', 'jr'); void el.offsetWidth; el.classList.add('deny');
    if (tag) { var old = el.querySelector(':scope > .deny-tag'); if (old) old.remove(); var t = document.createElement('i'); t.className = 'deny-tag'; t.textContent = tag; el.appendChild(t); setTimeout(function () { if (t.parentNode) t.remove(); }, 900); }
    if (msg && el._denyAt && performance.now() - el._denyAt < 2000) toast(msg, 2400);
    el._denyAt = performance.now();
  } else if (msg) toast(msg, 2400);
}
function goldPop() { var g = $('#gold'); if (!g) return; g.classList.remove('bump'); void g.offsetWidth; g.classList.add('bump'); }

function coinFly(tx, ty, amount) {
  var cv = $('#cv'), gd = $('#gold'), host = $('#s-game');
  if (!cv || !gd || !host || !G.view || calm() || host.hidden || (G.view.onScreen && !G.view.onScreen(tx, ty))) { goldPop(); return; }
  if ((G.coinsInAir || 0) > 5) { goldPop(); return; }
  var s = G.view.screenOf(tx, ty), cr = cv.getBoundingClientRect(), gr = gd.getBoundingClientRect(), hr = host.getBoundingClientRect();
  var n = amount >= 200 ? 3 : 2;
  for (var i = 0; i < n; i++) (function (i) {
    var el = document.createElement('i'); el.className = 'coinfly'; el.innerHTML = '<i class="cf">' + icon('coin', 16) + '</i>';
    var x0 = cr.left - hr.left + s.x + (i - (n - 1) / 2) * 7, y0 = cr.top - hr.top + s.y - 10, x1 = gr.left - hr.left - 14, y1 = gr.top - hr.top + gr.height / 2 - 8;
    el.style.cssText = '--x0:' + Math.round(x0) + 'px;--y0:' + Math.round(y0) + 'px;--x1:' + Math.round(x1) + 'px;--y1:' + Math.round(y1) + 'px;--d:' + (0.52 + i * 0.07).toFixed(2) + 's;animation-delay:' + (i * 0.05) + 's';
    el.firstChild.style.animationDelay = (i * 0.05) + 's';
    G.coinsInAir = (G.coinsInAir || 0) + 1; host.appendChild(el);
    var done = false, fin = function () { if (done) return; done = true; el.remove(); G.coinsInAir = Math.max(0, G.coinsInAir - 1); goldPop(); if (i === 0) A('coinLand'); };
    el.addEventListener('animationend', function (ev) { if (ev.target === el) fin(); });
    setTimeout(fin, 1300);      // 화면이 가려져 애니메이션이 멈춰도 남지 않게
  })(i);
}

function fmtN(n) { n = Math.round(n || 0); return (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function countUp(el, to, ms, pre) {
  pre = pre || ''; if (!el) return;
  if (calm() || !(to > 0)) { el.textContent = pre + fmtN(to); return; }
  var t0 = performance.now(), k = -1; el.textContent = pre + '0';
  (function f(now) {
    if (!el.isConnected) return;
    var p = Math.max(0, Math.min(1, (now - t0) / (ms || 600))), e = 1 - Math.pow(1 - p, 3);
    el.textContent = pre + fmtN(Math.round(to * e));
    if (p < 1) { var kk = (now / 50) | 0; if (kk !== k) { k = kk; A('coinTick'); } requestAnimationFrame(f); } else A('coinLand');
  })(t0);
}

function vban(kind, title, sub, ms) {
  var sg = $('#s-game'); if (!sg) return;
  var el = $('#vban'); if (!el) { el = document.createElement('div'); el.id = 'vban'; el.setAttribute('aria-live', 'polite'); sg.appendChild(el); }
  clearTimeout(el._t); clearTimeout(el._t2);
  el.className = kind; el.innerHTML = (kind === 'win' ? '<i class="rays"></i>' : '') + '<div class="rib"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div>';
  el.hidden = false;
  el._t = setTimeout(function () { el.classList.add('out'); el._t2 = setTimeout(function () { el.hidden = true; el.className = ''; el.innerHTML = ''; }, 320); }, ms || 1500);
}
DS.vban = vban;


function coach(target, text, o) {
  o = o || {}; var r = null, now = performance.now();
  if (G.quiet) return;
  if (!G.save || G.ending || (now - (G.coachAt || -1e9) < 20000) || $('.ov:not(.ghost)', root())) { toast(o.long || text, o.ms || 3600); return; }
  if (target && target.getBoundingClientRect) { r = target.getBoundingClientRect(); if (!r.width) r = null; }
  else if (target && G.view && target.x != null) { var s = G.view.screenOf(target.x, target.y), cr = $('#cv').getBoundingClientRect(), k = G.view.k * 18; r = { left: cr.left + s.x - k / 2, top: cr.top + s.y - k / 2, right: cr.left + s.x + k / 2, bottom: cr.top + s.y + k / 2, width: k, height: k }; }
  if (!r) { toast(o.long || text, o.ms || 3600); return; }
  G.coachAt = now;
  var old = $('.coach'); if (old) old.remove();
  var host = root(), hr = host.getBoundingClientRect(), pad = 5;
  var el = h('<div class="coach" role="status"><i class="hole"></i><p>' + esc(text) + '</p></div>');
  var hs = el.querySelector('.hole').style; hs.left = (r.left - hr.left - pad) + 'px'; hs.top = (r.top - hr.top - pad) + 'px'; hs.width = (r.width + pad * 2) + 'px'; hs.height = (r.height + pad * 2) + 'px';
  var p = el.querySelector('p'); if (r.top - hr.top > hr.height / 2) p.style.bottom = (hr.bottom - r.top + 16) + 'px'; else p.style.top = (r.top - hr.top + r.height + 16) + 'px';
  host.appendChild(el); A('open');
  var off = function () { if (!el.isConnected) return; el.classList.add('out'); setTimeout(function () { el.remove(); }, 220); document.removeEventListener('pointerdown', off, true); };
  setTimeout(function () { if (el.isConnected) document.addEventListener('pointerdown', off, true); }, 400);
  setTimeout(off, o.ms || 5000);
}
DS.coach = coach;
function load() { return DS.Save.load(); }


function carryLocks(sim) {
  var p = G.sim; if (!sim || p === sim) return;
  if (!p) { var kp = G.lockKeep; G.lockKeep = null; if (kp) ['manaT', 'endoT'].forEach(function (k) { if (kp[k] > 0) sim[k] = (+sim.t || 0) + kp[k]; }); return; }      // 갱도 · 마지막 물결에서 나올 때는 싸움터를 먼저 비운다 (keepLocks)
  G.lockKeep = null;
  ['manaT', 'endoT'].forEach(function (k) { var left = (+p[k] || 0) - (+p.t || 0); if (left > 0) sim[k] = (+sim.t || 0) + left; });
}
function keepLocks() { var p = G.sim, o = {}, any = false; if (!p) return; ['manaT', 'endoT'].forEach(function (k) { var left = (+p[k] || 0) - (+p.t || 0); if (left > 0) { o[k] = left; any = true; } }); G.lockKeep = any ? o : null; }
DS.keepLocks = keepLocks;
function syncVitals() {
  var s = G.save, sim = G.sim; if (!s) return;
  if (!sim) { if (G.gk == null && s.gk && typeof s.gk === 'object') G.gk = s.gk; return; }      // 2.14.0: 들판에서 끄고 다시 켜도 게이지는 그대로 (저장의 gk — 예전엔 다시 켜면 가득 찼다)
  var gkOn = sim.mode === 'zone';
  if (gkOn) G.gk = s.gk = {};      // 2.13.0: 들판의 행동 게이지는 지역을 넘어가도 이어진다 (마을에서 오면 가득) · 2.14.0: 저장에도 적는다
  else if (sim.mode === 'town') { G.gk = null; delete s.gk; }      // 2.14.0: 시나리오 · 갱도에 들어갔다 나와도 들판의 값 그대로 (들어갔다 물러나 가득 채우던 것)
  sim.units.forEach(function (u) {
    if (u.side !== 'ally') return;
    if (gkOn && !u.dead) G.gk[u.id] = u.gauge;
    if (u.role === 'cmd') { var ch = s.chars[u.ch]; if (ch && !u.dead) { var who = vitOf(s, ch); if (who) who.hp = Math.max(0.01, Math.min(1, u.hp / u.mhp)); ch.mp = u.mmp ? Math.max(0, Math.min(1, u.mp / u.mmp)) : 1; } }      // 4.0: 체력은 사람 것(대장 줄 · 든 부대원), 마나는 깃발 것
    else if (u.role === 'merc' && u.mid) { var m = s.mercs.filter(function (x) { return x.id === u.mid; })[0]; if (m && !(u.dead && !u.fled)) m.hp = Math.max(0.01, Math.min(1, u.hp / u.mhp)); }
  });
}
DS.syncVitals = syncVitals;
function vitOf(s, ch) { return !ch ? null : ch.id === s.hero ? ch : (DS.bearer ? DS.bearer(s, ch) : ch); }      // 깃발 유닛의 체력을 지닌 이
function persist() {
  var s = G.save; if (!s) return;
  if (G.saveStale) { if (DS.tabStaleShow) DS.tabStaleShow(); return; }      // 4.2.0: 다른 창이 저장을 바꿨다. 이 창은 더 쓰지 않는다 (guard.js)
  syncVitals();
  var me = G.sim && G.sim.byId[G.sel];
  if (me && !G.scn) s.pos = { x: me.x, y: me.y };
  if (DS.winsMid) try { DS.winsMid(false); } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0: 누가 쓰러졌으면 연승은 그 자리에서 끊긴다 (wins.js)
  var ok = DS.Save.store(s);
  if (ok === false) { var t = Date.now(); if (!G.saveFailAt || t - G.saveFailAt > 60000) { G.saveFailAt = t; toast(DS.Save.why === 'newer' ? DS.NEWER_MSG : '저장하지 못했다. 브라우저 저장 공간이 가득 찼거나 막혀 있다.', 4200); } }      // 2.8.0: 말없이 실패하던 것
  else { G.saveFailAt = 0; if (G.tickDue) { var due = G.tickDue; G.tickDue = 0; if (performance.now() < due) savedTick(); } }
  return ok;
}

function savedTick() {
  var host = root(), sg = $('#s-game'); if (!host || !sg || sg.hidden) return;
  var el = $('#savedTick'); if (!el) { el = h('<div id="savedTick" role="status"><i aria-hidden="true">✓</i>저장됨</div>'); host.appendChild(el); }
  var m = $('#bMenu'), r = m && m.getBoundingClientRect(), hr = host.getBoundingClientRect();
  if (r && r.width) { el.style.left = Math.round(r.left - hr.left) + 'px'; el.style.top = Math.round(r.bottom - hr.top + 3) + 'px'; }
  el.classList.toggle('on', false); void el.offsetWidth; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function () { el.classList.toggle('on', false); }, 1100);
}
DS.saveTick = function () { G.tickDue = performance.now() + 3000; };
function wipeSave() { DS.Save.wipe(); }
function root() { return app || (app = $('#app')); }
function show(id) { $$('.screen', root()).forEach(function (s) { s.hidden = s.id !== id; }); }


var panels = new Set();
function fieldFree() {
  return !G.hold || (G.hold === panels.size && !G.riteBusy && !G.mournOn);
}
function closePanels() {
  Array.from(panels).reverse().forEach(function (o) { if (o.isConnected) o.close(); });
}
function panelClock(o) {
  var sim = G.sim, b = o.clockBtn;
  if (!sim || !G.save || !b) return;
  if (o.panelGold !== G.save.gold) {
    o.panelGold = G.save.gold;
    var coin = $('.sh .gold .cur b', o);
    if (coin) coin.textContent = fmtN(o.panelGold);
  }
  var show = !!(G.scn || sim.combat || (G.zone && !G.zone.town));
  if (b.hidden === show) { b.hidden = !show; o.classList.toggle('with-clock', show); }
  if (!show) return;
  var me = sim.byId[G.sel], hp = me && !me.dead ? Math.ceil(100 * me.hp / me.mhp) : null;
  var state = G.pause ? '일시정지' : G.pitRun && G.pitRun.rest ? '다음 층 준비' :
    sim.combat ? '전투 중' : sim.hunt ? '자동 사냥' : me && me.order ? '이동 중' : '진행 중';
  var label = state + (hp == null ? '' : ' · 체력 ' + hp + '%') + (G.pause ? '   ▶ 재개' : '   Ⅱ 멈춤');
  if (b.textContent !== label) {
    b.textContent = label;
    b.classList.toggle('urgent', hp != null && hp <= 35);
  }
}
function trackPanel(o) {
  if (!G.running || o.matches('.story, .arena, .xe-ov, .modal:not(.gear-detail)')) return;
  panels.add(o);
  if (!o.classList.contains('menu')) return;
  var b = o.clockBtn = h('<button type="button" class="field-clock" hidden></button>');
  b.addEventListener('click', function () {
    if (!fieldFree() || G.ending && !(G.pitRun && G.pitRun.rest)) return;
    $('#bPause').click();
    panelClock(o);
  });
  o.appendChild(b);
  panelClock(o);
}

function navTitle(content) {
  return '<div class="nav-title">' + content + '<button type="button" class="nav-exit" data-close aria-label="닫기"></button></div>';
}

function headerExit(o) {
  var head = o.querySelector('.sheet > .sh, .sheet > .mush');
  if (!head) return;
  var foot = o.querySelector('.sheet > .sfoot, .sheet > .musnav');
  if (!foot) return;
  var exit = h('<button type="button" class="nav-exit" aria-label="닫기"></button>');
  head.appendChild(exit);
  exit.addEventListener('click', function (e) {
    e.stopPropagation();
    if (e.isTrusted && performance.now() - o.born < 250) return;
    var close = foot.querySelector('button[data-close]:not([hidden]):enabled');
    if (close) close.click();
  });
}
function overlay(html, cls) {
  var o = h('<div class="ov ' + (cls || '') + '"><div class="sheet">' + html + '</div></div>');
  o.born = performance.now();      // 창을 연 탭의 click 이 곧바로 새 창(바탕·이야기)에 떨어지는 것을 막는다 (마을 사람을 다시 누르면 창이 열리자마자 닫히던 결함)
  headerExit(o);
  root().appendChild(o); G.hold++; trackPanel(o); toastPlace();
  var story0 = o.classList.contains('story');
  if (!story0 && !o.classList.contains('modal')) A('open');      // r26: 창 여는 소리 (안드로이드 「뒤로」는 histInit 이 맨 위 창을 닫는다)
  o.close = function () {
    if (!o.isConnected) return;
    if (!story0 && !calm()) ghostOut(o);      // r26: 닫히는 모습은 복제본이 보여 준다 (진짜 창은 바로 빠진다 — 창을 찾는 코드·시험이 그대로)
    panels.delete(o); o.remove(); G.hold = Math.max(0, G.hold - 1); G.shutAt = performance.now(); toastPlace();
    if (o.onclose) o.onclose();
  };
  o.addEventListener('click', function (e) { if (e.target === o && !o.classList.contains('modal') && performance.now() - o.born > 250) { A('close'); o.close(); } var c = e.target.closest('[data-close]'); if (c && !(e.isTrusted && performance.now() - o.born < 250)) { A(story0 ? 'cancel' : 'close'); o.close(); } });      // 3차 ui: 「확인」 연타의 둘째 탭이 바로 뒤에 뜬 다음 창(승급 대기열 등)의 같은 자리 단추를 눌러 보지도 못하고 닫던 것
  return o;
}
function closeAll() { $$('.ov', root()).forEach(function (o) { if (o.close) o.close(); else o.remove(); }); panels.clear(); G.hold = 0; }

function ghostOut(o) {
  try {
    var g = o.cloneNode(true), oc = o.querySelectorAll('canvas'), gc = g.querySelectorAll('canvas'), i;
    for (i = 0; i < gc.length && i < 40; i++) { try { gc[i].getContext('2d').drawImage(oc[i], 0, 0); } catch (x) {} }
    $$('[id]', g).forEach(function (x) { x.removeAttribute('id'); });
    g.classList.add('ghost'); g.setAttribute('inert', ''); g.setAttribute('aria-hidden', 'true');
    var first = $('.ov', root()); root().insertBefore(g, first && first !== o ? first : o);
    setTimeout(function () { g.remove(); }, 170);
  } catch (x) {}
}


var histOn = false;
function histInit() {
  if (histOn) return;
  try { history.pushState({ guard: 1 }, ''); histOn = true; } catch (x) { histOn = false; return; }
  window.addEventListener('popstate', function () {
    var guard = function () { try { history.pushState({ guard: 1 }, ''); } catch (x) {} };
    if (!G.save || $('#s-game').hidden) return;      // 타이틀: 다음 뒤로는 앱을 떠난다
    guard();
    var all = $$('.ov:not(.ghost)', root()), top = all[all.length - 1];
    if (top) { if (!top.classList.contains('modal') && !top.classList.contains('story') && top.close) { A('close'); top.close(); } return; }
    if (!G.ending && DS.openMenu) { A('open'); DS.openMenu('party'); }
  });
}

function fillHero(t) { return String(t == null ? '' : t).replace(/\{hero\}/g, (G.save && G.save.name) || '맹주'); }
function fill(t) { t = fillHero(t); return DS.founderText ? DS.founderText(t, G.save) : t; }      // 첫 용사의 이름을 적은 판이면 그 이름으로 (founder.js). 화자를 가르는 셈은 줄의 원래 글(l.w)로 한다
function lineText(l) { return fill(l && typeof l === 'object' ? l.t : l); }
function speakerSpr(c) {
  var C = DS.CLASSES[c], B = DS.BOSSES[c], E = DS.ENEMIES[c], s = G.save;
  if (C) {      // 지금 그 병과 지휘관의 모습으로 (합일해 떠났으면 7단, 아직 없으면 첫 모습)
    var t = C.start, F = DS.FAMILY[C.fam];
    var own = null; if (s) { if (F && DS.hasClass(s, F.master) && !C.master) t = 7; DS.charList(s).forEach(function (x) { if (x.cls === c) { t = DS.tierOfL(x.L); own = x; } }); }
    if (own && own.id !== s.hero) return charSpr(own, 2);      // r27: 그 가문의 가주(아홉·부대원)는 제 모습으로 말한다
    return sprTag(DS.lookName(c, t), '', 2);
  }
  if (/^kkum/.test(c)) return DS.SPR[c] ? sprTag(DS.SPR[c + '_clear'] && s && s.cleared[31] ? c + '_clear' : c, '', 2) : '';
  if (B) { var fr = B.sprite + '_free', ep = s && DS.bossEp(c); return DS.SPR[fr] && ep && s.cleared[ep] ? sprTag(fr, '', 1.5) : sprTag(B.sprite, B.pal, 1.5); }      // 이긴 뒤에는 어깨의 어스름이 걷힌 얼굴
  if (E) return sprTag(E.sprite, '', 2);
  if (c === 'elder_mundong') return sprTag(DS.lordSpr(), '', DS.SPR.b_lord_free ? 1.5 : 2);      // 김철수: 서막과 같은 얼굴 (왕의 투구 속 얼굴과도 같다)
  if (DS.SPR && DS.SPR[c]) return sprTag(c, '', 2);
  return '';
}

function storyLines(lines) {





  var one = {};      // 마스터 후계의 자리 id → 이 이야기에서 처음 입을 연 배역 키
  function castNow(k) { var r = DS.castNow ? DS.castNow(G.save, k) : 0; castNow.r = r || {}; return r ? r.st : 0; }      // 0 본인(또는 아직 합류 전) · 1 후계 · 2 빈자리 (셈은 story.js 의 DS.castNow)
  function castLine(l) {
    if (!l || typeof l !== 'object' || typeof l.t !== 'string') return l;
    if (l.anc) return l;      // 2.4.0: 선대의 훈수 (story.js storyFit 이 이미 맞췄다)
    if (l.c && DS.castAnc && DS.CAST_NAME[l.c] && l.gone === undefined && l.no === undefined && DS.castAnc(G.save, l.c)) { if (l.a === '') return null; return { w: DS.ancName(l.c), c: l.c, t: l.a != null ? l.a : l.t, anc: 1 }; }      // 가문이 닫혀 있거나 가주 자리가 비었다 — 그 집 선대가 대신 말한다
    var self = l.c ? castNow(l.c) : 0, r = castNow.r, st = self, t = l.t, w = l.w, c = l.c;
    [].concat(l.of || []).forEach(function (k) { st = Math.max(st, castNow(k)); });
    if (st === 2 && l.gone !== undefined) { if (!l.gone) return null; if (self === 2) return String(l.gone); t = l.gone; }
    else if (self === 2) return null;
    else if (st && l.heir !== undefined) { if (!l.heir) return null; t = l.heir; }
    else if (self === 1 && r.one != null && (r.head || (one[r.one] && one[r.one] !== l.c))) return null;
    if (self === 1) { if (r.nm) w = r.nm; if (r.c) c = r.c; if (r.one != null && !one[r.one]) one[r.one] = l.c; }
    if (c === 'hero') { var hc = G.save && G.save.chars[G.save.hero]; c = hc ? hc.cls : ''; }
    if (w === l.w && c === l.c && t === l.t) return l;
    var nl = { w: w, c: c, t: t }; if (l.roll) nl.roll = l.roll; if (l.chat) nl.chat = l.chat; DS.LINE_ART.forEach(function (k) { if (l[k] != null) nl[k] = l[k]; });      // 2.6.0: 이름 낭독 · 말풍선 표시는 화자 칸이 바뀌어도 남는다
    return nl;
  }
  return lines.map(castLine).filter(function (l) { return l != null; });
}
DS.storyResolve = function (lines) {      // 화면에 뜨는 그대로: [{ w, c, t }] ({hero} 까지 채운 글)
  if (lines && !(lines instanceof Array)) lines = [lines];
  return storyLines(lines || []).map(function (l) { var o = !!l && typeof l === 'object'; return { w: o && l.w ? fill(l.w) : '', c: (o && l.c) || '', t: lineText(l), anc: !!(o && l.anc) }; });
};




var TW_MS = 18, ROLL_MS = 520;
var SEVEN = [['윤슬', '', '#8fd4ff', 247], ['선장', 'volko', '#6fd0c8', 123], ['까치', 'pippin', '#cfd6ff', 330], ['우렁', 'tormak', '#ff9a5a', 98], ['마루', 'king', '#ffd257', 147], ['달못 아씨', 'nuri', '#d9c8ff', 294], ['보리', '', '#ffcf8a', 262]];      // 만석 · 억쇠 · 맏형 다음의 일곱 손. 마지막 가닥은 보리가 받는다 [이름, 그림, 빛깔, 목소리 높이]
function rollOf(l, text) {
  if (!l || typeof l !== 'object' || !l.roll || typeof text !== 'string') return null;
  var parts = [], cur = 0, end = text.length, m, x;
  if (l.roll instanceof Array) {
    var names = l.roll.map(function (n) { return String(n == null ? '' : n); }).filter(Boolean); if (!names.length) return null;
    cur = text.indexOf(names[0]); if (cur < 0) return null;
    var lead = text.slice(0, cur);
    for (var i = 0; i < names.length; i++) { var at = text.indexOf(names[i], cur); if (at < 0) return null; var e = at + names[i].length; e += /^\.?\s*/.exec(text.slice(e))[0].length; parts.push({ n: names[i], t: text.slice(cur, e) }); cur = e; }
    return { lead: lead, parts: parts, tail: text.slice(cur) };
  }
  m = /「([^」]*)」/.exec(text); if (m) { cur = m.index + 1; end = cur + m[1].length; }
  x = /^(그리고|또)\s+/.exec(text.slice(cur, end)); if (x) cur += x[0].length;
  var body = text.slice(cur, end), re = /([^.]+)(\.\s*|$)/g;
  while ((x = re.exec(body))) { if (x[1].trim()) parts.push({ n: x[1].trim(), t: x[0] }); else if (parts.length) parts[parts.length - 1].t += x[0]; }
  if (!parts.length || parts.map(function (q) { return q.t; }).join('') !== body) return null;
  return { lead: text.slice(0, cur), parts: parts, tail: text.slice(end) };
}
DS.storyRoll = rollOf;
DS.storyText = function (l) { var o = !!l && typeof l === 'object'; return { w: o && l.w ? fill(l.w) : '', t: lineText(l), w0: o && l.w ? fillHero(l.w) : '' }; };      // 이미 맞춘 줄(story() 안의 줄)의 화면 글 — 다시 풀지 않는다 (DS.storyResolve 는 날 줄에만)
function story(lines, cb, who, opt) {
  if (lines && !(lines instanceof Array)) lines = [lines];
  if (lines) { try { lines = storyLines(lines); } catch (x) {} }
  if (!lines || !lines.length) { if (cb) cb(); return; }
  var ST = (opt && opt.stage) || (DS.dramaStage && DS.dramaStage(lines, who, opt)) || null, i = 0, done = false, n = lines.length, rv = null, lockT = 0, lastKey = null, holdT = 0;
  function inst() { return !!G.quiet || calm(); }
  var o = overlay('<div class="story-box"><span class="sp"></span><p class="who"></p><p class="line"></p>' + (n > 2 ? '<button class="skip">건너뛰기 ▸▸</button>' : '') + '<button class="back" aria-label="앞 줄 다시 보기" hidden>◀</button><span class="next"></span></div>', 'story modal' + (ST ? ' stg ' + (ST.cls || '') : ''));
  var box = $('.story-box', o), lineEl = $('.line', o), whoEl = $('.who', o), sp = $('.sp', o), nextEl = $('.next', o), backEl = $('.back', o);
  if (ST && ST.bg) o.insertBefore(ST.bg, o.firstChild);
  if (ST) { var shS = $('.sheet', o); [$('.skip', o), backEl, nextEl].forEach(function (x) { if (x) shS.appendChild(x); }); }      // 무대: 건너뛰기 · ◀ · 넘김 표시는 글 상자 밖(화면 가장자리)에 — 말풍선이 움직여도 따라가지 않는다
  if (ST && ST.init) { try { ST.init(lines, o); } catch (x) {} }

  var reading = !!(opt && opt.chain && opt.chain.auto), timer = 0, auto = null, tick = false;
  if (ST && DS.watchControls) auto = DS.watchControls(o, reading);
  function schedule() {
    clearTimeout(timer);
    if (!reading || done || !o.isConnected) return;
    var gap = Math.max(2150, Math.min(6700, 1150 + 103 * Array.from(lineEl.textContent).length));
    timer = setTimeout(function () {
      if (!o.isConnected || done || !reading) return;
      if (document.hidden || $$('.ov:not(.ghost)', root()).pop() !== o || performance.now() < lockT) { schedule(); return; }
      tick = true; o.click(); tick = false;
    }, gap);
  }
  function setReading(on) {
    reading = on;
    if (opt && opt.chain) opt.chain.auto = on;
    if (auto) auto(on);
    clearTimeout(timer);
    if (!rv) schedule();
  }
  o.onclose = function () { clearTimeout(timer); stop(); };
  var tt = $('#toast'); if (tt) { tt.classList.remove('on'); clearTimeout(toastT); }      // 이야기 창이 열리면 떠 있던 토스트(튜토리얼 등)는 걷는다 — 글 상자가 둘 겹치지 않게 (QA K8)
  function end() {
    if (done) return; done = true; clearTimeout(timer); stop();
    var fin = function () { o.close(); if (cb) cb(); };
    if (ST && ST.out && !inst()) { try { ST.out(fin, o); } catch (x) { fin(); } } else fin();
  }
  function stop() { if (rv && rv.stop) rv.stop(); rv = null; clearTimeout(holdT); var rc = $('.roll-c', o); if (rc) rc.remove(); }
  function shown(byTap) {      // 줄이 다 떴다
    rv = null; box.classList.remove('typing');
    var hold = ST && ST.hold && !inst() ? +ST.hold(i, lines[i]) || 0 : 0;
    lockT = inst() ? 0 : Math.max(lockT, performance.now() + Math.max(hold, byTap ? 140 : 0));
    box.classList.toggle('wait', hold > 0); clearTimeout(holdT);
    schedule();
    if (hold > 0) holdT = setTimeout(function () { box.classList.remove('wait'); }, hold);
  }
  function typeLine(text) {      // 타자: 보이는 몫(.tw)과 아직 안 보이는 몫(.tw-r, 자리는 차지한다 — 줄바꿈이 흔들리지 않는다)
    var chars = Array.from(text), k = 0, t0 = performance.now(), me = {};
    lineEl.innerHTML = '<span class="tw"></span><span class="tw-r"></span>';
    var a = lineEl.firstChild, b = lineEl.lastChild; b.textContent = text;
    me.stop = function () { me.off = 1; };
    me.fin = function () { me.off = 1; lineEl.textContent = text; };
    rv = me; box.classList.add('typing');
    (function f(now) {
      if (me.off || !o.isConnected) return;
      var kk = Math.min(chars.length, Math.floor((now - t0) / TW_MS) + 1);
      if (kk !== k) { k = kk; a.textContent = chars.slice(0, k).join(''); b.textContent = chars.slice(k).join(''); }
      if (k >= chars.length) { me.fin(); shown(); return; }
      requestAnimationFrame(f);
    })(t0);
  }
  function fadeLine(text, ms) {      // 무대의 줄: 천천히 떠오른다
    var me = {}, t = 0;
    lineEl.textContent = text; box.style.setProperty('--rv', ms + 'ms'); box.classList.remove('rvin'); void box.offsetWidth; box.classList.add('rvin', 'typing');
    me.stop = function () { clearTimeout(t); box.classList.remove('rvin'); };
    me.fin = me.stop; rv = me;
    t = setTimeout(function () { if (rv === me) { me.stop(); shown(); } }, ms);
  }
  function rollLine(R, now) {      // 이름 낭독
    lineEl.innerHTML = esc(R.lead) + R.parts.map(function (p) { return '<span class="rn">' + esc(p.t) + '</span>'; }).join('') + '<span class="rn rt">' + esc(R.tail) + '</span>';
    var sps = $$('.rn', lineEl), k = 0, me = {}, t = 0, c = null;
    var all = function () { sps.forEach(function (x) { x.classList.add('on'); }); if (c) c.remove(); c = null; };
    if (now) { all(); return; }
    c = h('<div class="roll-c" aria-hidden="true"><i></i><b></b></div>'); o.appendChild(c);
    me.stop = function () { clearTimeout(t); if (c) c.remove(); c = null; };
    me.fin = function () { clearTimeout(t); all(); };
    rv = me; box.classList.add('typing', 'rolling');
    (function step() {
      if (!o.isConnected || rv !== me) return;
      if (k > 0) sps[k - 1].classList.add('on');      // 앞 이름은 상자에 모인다
      if (k >= R.parts.length) { all(); box.classList.remove('rolling'); shown(); return; }
      $('b', c).textContent = R.parts[k].n; c.classList.remove('on'); void c.offsetWidth; c.classList.add('on'); A('ready'); k++;
      t = setTimeout(step, ROLL_MS);
    })();
  }

  function sevenLine(text) {
    var me = {}, sv = null; o.classList.add('sevening'); box.classList.add('typing');
    me.stop = function () { if (sv && sv.close) sv.close(); sv = null; o.classList.remove('sevening'); };
    me.fin = me.stop; rv = me;
    try {
      sv = DS.seven(o, text.replace(/[.\s]/g, '').split(''), SEVEN.map(function (v) { return { n: fill(v[0]), c: v[1], col: v[2], p: v[3] }; }), function () {
        if (rv !== me || !o.isConnected) return;
        me.stop(); shown(); lockT = 0; if (++i >= n) { i = n - 1; end(); } else put();
      }, { line: '다음은 내가 선다', button: '선다!', calm: calm(), face: function (c) { return speakerSpr(c === 'hero' ? G.save.chars[G.save.hero].cls : c); } });
    } catch (x) { me.stop(); shown(); if (DS.DEBUG) throw x; }
  }
  function put(noAnim) {
    clearTimeout(timer);
    var l = lines[i], obj = !!l && typeof l === 'object', pic = '', text = lineText(l), kind = '', quick = !!noAnim || inst();
    stop();
    if (obj && l.c) { try { pic = speakerSpr(l.c); } catch (x) { pic = ''; } }
    whoEl.textContent = obj && l.w ? fill(l.w) : (who || '');
    sp.innerHTML = pic; hydrate(sp);
    var key = obj ? (l.c || '') + '|' + (l.w || '') : '';
    if (pic && key !== lastKey && lastKey !== null && !quick) { sp.classList.remove('pop'); void sp.offsetWidth; sp.classList.add('pop'); } else sp.classList.remove('pop');      // 화자가 바뀌면 초상이 튄다
    lastKey = key;
    box.classList.toggle('talk', obj && !!(l.w || l.c)); box.classList.toggle('pic', !!pic);
    box.classList.toggle('memo', obj && l.w === '전장 메모');      // 이야기 속 목소리가 아니라 조작 안내
    box.classList.toggle('anc', obj && (!!l.anc || l.w === '선대 단톡방' || /^(선대|단톡방 ·) /.test(l.w || '')));      // 2.4.0: 선대의 훈수 (초상이 바랜다)
    box.classList.remove('typing', 'rolling', 'rvin', 'wait');
    if (ST) { try { kind = ST.kind ? ST.kind(l, i) || '' : ''; } catch (x) { kind = ''; } box.dataset.k = kind; }
    nextEl.textContent = (n > 2 ? (i + 1) + ' / ' + n + '  ' : '') + (i >= n - 1 ? '▼ 닫기' : '▼ 눌러서 계속');
    backEl.hidden = i === 0;
    lockT = performance.now() + (inst() ? 0 : 220);      // 갓 뜬 줄: 같은 두 번 누름의 둘째 탭이 이 줄을 넘기지 않는다
    var R = null; try { R = rollOf(l, text); } catch (x) { R = null; }
    var fd = ST && ST.fade && !quick ? +ST.fade(i, l, kind) || 0 : 0;
    if (obj && l.tap7 && DS.seven && !noAnim && !G.quiet && !reading) { lineEl.textContent = text; sevenLine(text); }      // 6.0: 일곱 글자를 손으로 누른다 (seven.js 가 없거나 되돌려 볼 때 · 이어 보기에서는 글로 지나간다)
    else if (R) { rollLine(R, quick); if (quick) shown(); }
    else if (quick || (ST && !fd)) { lineEl.textContent = text; shown(); }
    else if (fd) fadeLine(text, fd);
    else typeLine(text);
    if (ST && ST.onLine) { try { ST.onLine(i, l, kind, o, !!noAnim); } catch (x) { if (DS.DEBUG) throw x; } }
  }
  o.addEventListener('click', function (e) {
    var now = performance.now();
    if (done || now - o.born < 250) return;      // 연 탭의 click 이 넘김으로 읽히지 않게
    if (o.classList.contains('sevening') && !(e.target.closest && e.target.closest('.skip, .back'))) return;      // 일곱 글자를 누르는 동안에는 그 손이 넘긴다
    if (e.target.closest && e.target.closest('.dr-read')) { A('tap'); setReading(!reading); return; }
    if (e.target.closest && e.target.closest('.skip')) {
      if (opt && opt.chain) opt.chain.stopped = true;
      A('tap'); end(); return;
    }
    if (!tick && reading) setReading(false);
    if (e.target.closest && e.target.closest('.back')) { if (i > 0) { A('tap'); i--; put(true); } return; }      // ◀ 앞 줄을 다시 본다
    if (now < lockT) return;
    if (!tick) A('tap');
    if (rv) { var r0 = rv; rv = null; r0.fin(); box.classList.remove('rolling'); shown(true); return; }      // 첫 탭: 줄을 마저 띄운다
    if (++i >= n) { i = n - 1; end(); } else put();
  });
  put();
  return o;
}
DS.ui = { josa: josa, $: $, $$: $$, h: h, esc: esc, sprTag: sprTag, charSpr: charSpr, toast: toast, banner: banner, overlay: overlay, navTitle: navTitle, closeAll: closeAll, story: story, A: A, persist: persist, load: load, wipeSave: wipeSave, show: show, hydrate: hydrate,
  deny: deny, haptic: haptic, calm: calm, countUp: countUp, coach: coach, vban: vban, svg: icon, fmtN: fmtN };


DS.sortieHold = function () { return !!(G.scn || (G.sim && G.sim.combat)); };      // 2.2.8: 싸우는 동안은 출전 셋을 고치지 않는다 (meta.js DS.sortieFix)
function sortieFree(f) { var h = DS.sortieHold; DS.sortieHold = null; try { f(); } finally { DS.sortieHold = h; } }      // 2.2.8: 싸움 직전 · 직후처럼 지금 고쳐야 할 때
function sortieNote() { var t = DS.sortieNewsText ? DS.sortieNewsText(G.save) : ''; if (t) later(t, 4200); return !!t; }      // 2.2.8: 출전 자리를 저절로 채운 소식
function reviveAll() { DS.charList(G.save).forEach(function (c) { if (c.down) { c.down = false; c.hp = 0.5; c.mp = 0.5; } }); }
function placeParty(sim, x, y, starts) {
  var s = G.save;
  var egp = !!(DS.egPassOn && DS.egPassOn(s));      // 3.3.0: 스무 해 창이 열려 있으면 빈자리는 그 창의 멈춤이 정한다 (안전망이 먼저 채우지 않는다)
  if (!G.riteBusy && !egp && DS.linVacant && DS.linVacant(s).length) { (DS.linAutoAll(s) || []).forEach(function (e) { if (e.ev) later(DS.linEvText(s, e.ev), 4200); }); }      // 안전망: 의식을 거치지 않은 빈자리는 출전 전에 채운다
  if (!egp && !G.scn && !sim.combat && DS.sbTick && !G.church) bnNote(DS.sbTick(s));      // 2.2.0: 싸움 밖이면 빈 가문은 막사의 같은 병과가 곧바로 잇는다 (마을에서 천수로 떠난 가주 · 방출 · 판 올림 뒤)
  if (DS.mercTidy) DS.mercTidy(s);      // 2.2.0: 자리 불변식 · 2.2.8: 출전 목록(s.party) = 맹주 + 출전한 가주 둘
  sortieNote();
  if (!egp && !s.party.some(function (id) { return s.chars[id] && !s.chars[id].down; })) reviveAll();
  var specs = DS.partySpecs(s), first = null, keep = G.sel, pos;
  if (G.pitRun && G.scn && G.scn.pit) specs = specs.filter(pitIn);      // 2.18.1: 이번 갱도에서 쓰러진 이는 남은 층에 나오지 않는다
  pos = starts && DS.formation ? DS.formation(specs, starts) : null;      // r44 대열: 튼튼한 이가 앞줄
  specs.forEach(function (u, i) {
    var p = pos ? pos[i] : starts ? starts[i % starts.length] : [x, y];
    u.x = p[0]; u.y = p[1];
    if (u.role === 'cmd') u.auto = !s.chars[u.ch].manual;
    var nu = sim.add(u);
    if (nu) {      // 남아 있던 체력·마나 그대로
      var src = nu.role === 'cmd' ? s.chars[nu.ch] : s.mercs.filter(function (x) { return x.id === nu.mid; })[0], vt = nu.role === 'cmd' ? vitOf(s, src) : src;
      if (src) { nu.hp = Math.max(1, Math.round(nu.mhp * (!vt || vt.hp == null ? 1 : vt.hp))); if (nu.role === 'cmd') { nu.mp = Math.round(nu.mmp * (src.mp == null ? 1 : src.mp)); if (nu.ch !== s.hero) nu.mn = nu.name || ''; } else nu.mn = src.n || ''; }      // mn: 필드 이름표(그래픽팀) — 4.0: 깃발 유닛은 든 사람 이름
    }
    if (nu && nu.role === 'cmd') { setStance(nu, s.chars[nu.ch].st); if (!first) first = nu; }
    if (nu && G.gk && sim.mode === 'zone' && G.gk[nu.id] != null) nu.gauge = Math.max(0, Math.min(100, G.gk[nu.id]));
  });
  G.sel = (keep && sim.byId[keep]) ? keep : (first && first.id);
  sim.leader = G.sel;
  if (DS.trioArm) DS.trioArm(sim, s, { carry: G.trioCarry });      // 삼합 (trio.js): 출전 셋의 짝 · 게이지는 앞 판에서 이어 받는다
}


function setStance(u, v) { u.stance = v || null; if (typeof u.st !== 'object' || u.st === null) u.st = v || undefined; }

DS.applyStance = function (id) { var ch = G.save && G.save.chars[id], u = G.sim && G.sim.byId['c' + id]; if (u) setStance(u, ch && ch.st); if (G.sim) renderSys(); };      // 지휘관 창에서 태세를 바꾸면 필드의 유닛에도 바로
var UNIT_KEYS = ['L', 'tier', 'look', 'mhp', 'mmp', 'atk', 'def', 'mag', 'res', 'rng', 'skills', 'name', 'drain', 'grade', 'crit', 'spd', 'enh', 'vet', 'trait'];
var UNIT_LIVE = { id: 1, side: 1, role: 1, x: 1, y: 1, hp: 1, mp: 1, st: 1, buffs: 1, cd: 1, gauge: 1, order: 1, dead: 1, owner: 1, ch: 1, mid: 1, auto: 1, home: 1 };      // 전투 중의 상태는 사양으로 덮지 않는다
function refreshUnits(full) {
  var sim = G.sim, s = G.save; if (!sim) return;
  if (G.stand && G.stand.x && G.stand.x.fixed) return;      // 2.16.0 lt: 주간 도전의 맞춘 능력치는 싸움 내내 그대로
  sim.units.forEach(function (u) {
    if (u.side !== 'ally' || u.dead) return;
    var spec = null;
    if (u.role === 'cmd') { var ch = s.chars[u.ch], who = ch && DS.bearer ? DS.bearer(s, ch) : null; if (ch && (who || !DS.bearer)) spec = DS.partyCmdSpec(s, ch, who); }      // 4.0: 든 사람의 공훈·특성이 얹힌다
    else if (u.role === 'merc') { var own = sim.byId[u.owner], oc = own && s.chars[own.ch], mm = s.mercs.filter(function (x) { return x.id === u.mid; })[0]; if (oc && mm) spec = DS.partyMercSpec(s, oc, mm); }
    if (!spec) return;
    if ((u.kinArt && u.kinArt.id) !== (spec.kinArt && spec.kinArt.id)) { u.kinArt = spec.kinArt; delete u._second; }
    if (u.wiSt !== spec.wiSt) { u.wiSt = spec.wiSt; delete u._second; }      // 2단 고유기는 깃발이 아니라 사람을 따라간다
    var up = spec.L > u.L || full, r = u.hp / u.mhp, rm = u.mmp ? u.mp / u.mmp : 0;
    UNIT_KEYS.concat(DS.UNIT_KEYS || []).forEach(function (k) { if (spec[k] !== undefined && !UNIT_LIVE[k]) u[k] = spec[k]; });
    u.hp = up ? u.mhp : Math.max(1, Math.round(u.mhp * r)); u.mp = up ? u.mmp : Math.round(u.mmp * rm);
  });
}

function rebuildParty() {
  var sim = G.sim; if (!sim) return;
  syncVitals();
  var me = sim.byId[G.sel] || sim.cmds()[0], at0 = !me && G.zone && G.zone.town && !G.scn ? churchPos(G.zone.id) : null, x = me ? me.x : at0 ? at0.x : 1, y = me ? me.y : at0 ? at0.y : 1;      // 2.6.0: 설 사람이 아무도 없던 마을(맹주를 잃은 의식 중)에서는 성당 문 앞에 선다 (예전: 지도 구석)
  sim.units.filter(function (u) { return u.side === 'ally'; }).forEach(function (u) { sim.remove(u); delete G.view.vu[u.id]; });
  placeParty(sim, x, y);
  sim.units.forEach(function (u) { if (u.side === 'ally' && !G.view.vu[u.id]) G.view.vu[u.id] = G.view.mkVu(u, true); });
  sim.ev = sim.ev.filter(function (e) { return e.t !== 'spawn'; });
  select(G.sel); renderChips(); renderActs();
}
DS.rebuildParty = rebuildParty; DS.refreshUnits = refreshUnits;


function gateScn(p, want) {
  if (p.t === 'dungeon') return DS.pit(DS.pitNext ? DS.pitNext(G.save) : 1);      // 2.2.3: 문 앞의 표시는 다음 층 (들어가면 층 고르기 창)
  if (want != null && p.ids && p.ids.indexOf(+want) >= 0) return DS.egActive && DS.egActive(G.save) && DS.egScn ? DS.egScn(+want, G.save.eg.gen, G.save) : DS.scn(+want);      // 2.13.0: 한 입구에 여럿이면 고른 것 (입구 창의 번호 · 지도의 줄)
  var eg = DS.egGate ? DS.egGate(p, G.save) : null; if (eg) return eg;      // endgame: 다음 세대의 장 — 그 장의 시나리오
  for (var i = 0; i < p.ids.length; i++) if (!G.save.cleared[p.ids[i]]) return DS.scn(p.ids[i]);
  return DS.scn(p.ids[p.ids.length - 1]);
}
function scnLock(s) {
  var sv = G.save, tier = DS.partyTier(sv);
  if (s.pit) return null;      // 2.13.0: 입장 자격이 없다 — 갱도 · 시나리오 모두 아무 때나 (앞 번호 · 단 제한을 걷었다. 어려우면 어려운 대로)
  if (s.gen && DS.egLock) { var gl = DS.egLock(s, sv); if (gl) return gl; }      // endgame: 평화의 창 · 지난 장
  return null;
}

function pinKey(sv) { return ((sv.runs && sv.runs.n) || 0) + ':' + (DS.egActive && DS.egActive(sv) && sv.eg ? sv.eg.gen || 0 : 0); }
function pinScn(sv) {
  var pn = sv && sv.pin; if (!pn) return null;
  var eg = !!(DS.egActive && DS.egActive(sv)), sc = pn.k === pinKey(sv) ? DS.scn(pn.id) : null, nx = sc ? DS.nextScn(sv) : null;
  if (!sc || !nx || nx.id === sc.id || (eg ? sv.eg.c[sc.id] : sv.cleared[sc.id])) { delete sv.pin; return null; }
  return eg && DS.egScn ? DS.egScn(sc.id, sv.eg.gen, sv) : sc;
}
DS.pinScn = pinScn;
DS.pinSet = function (sv, id) {      // id 가 없거나 「다음」이면 푼다
  if (!sv) return; var nx = DS.nextScn(sv);
  if (id && DS.scn(id) && !(nx && nx.id === id)) sv.pin = { id: +id, k: pinKey(sv) }; else delete sv.pin;
  pinScn(sv); DS.markPois();
};
function markPois() {
  var z = G.zone, sv = G.save, next = DS.nextScn(sv), pin = pinScn(sv), goalId = pin ? pin.id : next ? next.id : 0;      // 2.14.0: 지도에서 고른 목표가 있으면 그 입구가 금빛
  z.pois.forEach(function (p) {
    if (p.t === 'gate' || p.t === 'dungeon') {
      var s = gateScn(p, pin && p.ids && p.ids.indexOf(pin.id) >= 0 ? pin.id : null), lock = scnLock(s), done = !s.pit && (s.gen ? sv.eg.c[s.id] : sv.cleared[s.id]);      // endgame: 장 시나리오는 그 장에서 깼는가
      p.state = lock ? 'lock' : (!s.pit && s.id === goalId) ? 'next' : 'open';
      p.label = s.pit ? '바닥 없는 갱도' : s.id + '. ' + s.name; p.lx = p.x; p.ly = p.y - 2.9; p.lyw = DS.w3LmLy ? DS.w3LmLy(p) : null;
      p.sub = lock ? '잠김' : s.pit ? (sv.pitBest ? '최고 ' + sv.pitBest + '층' : '1층부터') : done ? '완료 (다시 도전)' : '권장 ' + lvText(recL(s));
      if (!s.pit && p.ids && p.ids.length > 1) p.sub += ', ' + p.ids.filter(function (id) { return id !== s.id; }).join(' · ') + '번도 여기';      // 2.14.0: 한 입구에 여럿이면 나머지 번호도 적는다
    } else if (p.t === 'shop' && p.kind !== 'house') { p.label = DS.SHOP_NAME[p.kind]; p.sub = DS.SHOP_USE[p.kind] || ''; p.lx = p.bx + 1; p.ly = p.by - (p.kind === 'shrine' ? 2.5 : p.sub ? 1.42 : 0.55); }
    else if (p.t === 'exit') {
      p.label = (p.side === 'W' ? '← ' : p.side === 'N' ? '↑ ' : '') + DS.ZONES[p.to].name + (p.side === 'E' ? ' →' : p.side === 'S' ? ' ↓' : '');
      p.lx = p.x + (p.side === 'E' ? -1.6 : p.side === 'W' ? 1.6 : 0); p.ly = p.y + (p.side === 'S' ? -1.2 : p.side === 'N' ? 1.2 : -1.1);
      p.state = zoneDanger(p.to) ? 'lock' : 'open'; if (p.state === 'lock') p.label = '⚠ ' + p.label;      // 4.0.6: 잠김 대신 위험 표시
    }
  });
}
DS.markPois = function () { if (G.zone && G.zone.pois && G.save && !G.scn) { markPois(); updateQuest(); } };      // 2.3.2: 대가 끊겨 깬 시나리오가 사라지면 이 지역 입구 표시를 곧바로 다시
function lvText(L) { return DS.tierOfL(L) + '단 Lv' + DS.lvOfL(L); }

function recL(s) { if (!s) return 1; var v = null; if (DS.recL) { try { v = DS.recL(s); } catch (e) { v = null; } } return v > 0 ? Math.round(v) : s.L; }
DS.recLOf = recL;
function recOfL(L) { var v = null; if (DS.recOfL) { try { v = DS.recOfL(L); } catch (e) { v = null; } } return v > 0 ? Math.round(v) : L; }      // 필드 머리글: 적 레벨 → 권장 표시 (기획팀 보간)
function zoneRec(z) { var r = DS.zoneRec ? DS.zoneRec(z.id) : [recOfL(z.def.L[0]), recOfL(z.def.L[1])]; return '권장 ' + lvText(r[0]) + ' ~ ' + lvText(r[1]); }      // 2.2.3: 잰 표 (DS.REC.zone)
function lvShort(L) { return DS.tierOfL(L) + '단 Lv' + DS.lvOfL(L); }      // 칩용 짧은 표기 (QA: 「1단1」이 읽히지 않는다 → 「1단·1」)
DS.lvText = lvText;


var SEA_LINE = ['꽃잎이 날린다.', '풀빛이 짙어졌다.', '낙엽이 진다.', '눈이 내린다.'];
function heatNow(s) { try { var r = s.rh; if (!r || !(r.h > 0)) return 0; var c = DS.calNow(s), q = ((DS.AGE && DS.AGE.year) || 600) / 4; return Math.max(0, r.h - Math.max(0, c.t - r.t) / q * DS.RECRUIT.ease); } catch (x) { return 0; } }
function zoneSub(z, s) {
  var c = null, hn = '', gen = 0, sea = '';
  try { c = DS.calNow ? DS.calNow(s) : null; } catch (x) { c = null; }
  if (c) {
    var key = c.yr * 4 + c.season, ht = heatNow(s), was = G.seaSeen && G.seaSeen.save === s ? G.seaSeen : null;
    if (was && key > was.key && key - was.key <= 4) sea = josa(c.sname, '이가') + ' 왔다. ' + (ht < was.heat - 0.01 ? '영웅관 값이 내렸다.' : DS.seasonLand && DS.seasonLand(z.theme) ? SEA_LINE[c.season] : '');
    G.seaSeen = { save: s, key: key, heat: ht };
  }
  if (sea) return sea.trim();
  if (!z.town) return DS.stemZone && DS.stemZone(z.id, s) || '들판, ' + zoneRec(z);      // 본편을 깬 만큼 달라지는 들판의 말 (stem.js). 권장 레벨은 왼쪽 위에 늘 있다
  G.townN = (G.townSave === s ? G.townN || 0 : 0) + 1; G.townSave = s;
  if (!c || (!Object.keys(s.cleared || {}).length && G.townN <= 3)) return '간판을 누르면 가게까지 걸어가요';
  try { hn = DS.houseName ? DS.houseName(s) : ''; var h = s.chars[s.hero], P = s.lin && s.lin.P, p = h && P && P[h.pid]; gen = (p && p.gen) || 1; } catch (x) { hn = ''; }
  return '가문력 ' + c.text + (hn ? ' · ' + hn + ' ' + gen + '대' : '');
}
DS.zoneSub = zoneSub;

function npcAlt(z, p) {
  var c = p.look % 2 ? [p.x + 1, p.x - 1] : [p.x - 1, p.x + 1], i, x;
  for (i = 0; i < 2; i++) { x = c[i]; if (x < 1 || x >= z.w - 1) continue;
    var k = DS.TILE_CH[z.rows[p.y][x]]; if (k !== 'plain' && k !== 'sand') continue;
    if (z.pois.some(function (q) { return q !== p && ((q.x === x && q.y === p.y) || (q.ax === x && q.y === p.y) || (q.t === 'shop' && x >= q.bx && x <= q.bx + 2 && p.y >= q.by && p.y <= q.by + 2)); })) continue;
    return x; }
  return null;
}
function enterZone(id, from, pos) {
  var z = DS.buildZone(id), s = G.save;
  if (!z.town) { var wt0 = document.getElementById('wedtip'); if (wt0) wt0.remove(); }      // 혼인 안내 띠는 마을에서만
  syncVitals();
  if (DS.stageClear) DS.stageClear();      // 2.6.0: 엔딩 · 성당의 장막은 새 장면에 들어설 때 걷힌다 (stage.js)
  G.zone = z; G.scn = null; G.pitRun = null; G.aim = null; G.bossId = null; G.pendPoi = null; G.ending = false; G.wasCombat = false; G.gain = { exp: 0, gold: 0, loot: [] };
  G.goal = null; G.bcast = null; G.mercSeen = false; G.stats = { kills: {}, dmg: {} }; G.dangerOn = false; G.bearLost = [];
  s.zone = id; s.visited[id] = true; if (z.town) s.town = id;
  if (!z.town && DS.bountyState) { try { DS.bountyState(s); } catch (eB) {} }      // 2.14.0: 옛 수배는 들판을 짓기 전에 지금 있는 무리로 고쳐 둔다
  if (pos && !(pos.x >= 0 && pos.y >= 0 && pos.x < z.w && pos.y < z.h && DS.COST[DS.TILE_CH[z.rows[pos.y][pos.x]] || 'plain'][0] > 0)) pos = null;
  var start = pos || DS.zoneEntry(z, from);
  var nU = DS.partySpecs ? DS.partySpecs(s).length : 3;      // 2.2.2: 무리는 싸우는 유닛 수만큼 불어난다 (DS.packOf)
  var spawns = z.spawns.map(function (g) { return DS.packOf ? DS.packOf(g, nU) : { id: g.id, x: g.x, y: g.y, L: g.L, list: g.list.slice() }; });
  var block = new Uint8Array(z.w * z.h), decor = [];
  z.pois.forEach(function (p) { if (p.t === 'npc') { block[p.y * z.w + p.x] = 1; var dc = { x: p.x, y: p.y, sprite: p.sprite || 'npc_' + (p.look % 4), flip: p.look % 2 === 1 }; decor.push(dc);
    if (p.t === 'npc' && z.town) { var ax = npcAlt(z, p); p.ax = ax; p.dx = 0; if (ax != null) { dc.ax = ax; dc.poi = p; block[p.y * z.w + ax] = 1; } } } });      // 2.6: 마을 사람은 옆 칸과 제자리를 오간다 (두 칸 모두 막아 겹치지 않게 — view.js drawDecor)      // r39: 연무장 교관(arena.js)도 마을 사람처럼 선다
  var sim = new DS.Sim({ map: z.rows, mode: z.town ? 'town' : 'zone', spawns: spawns, seed: (Date.now() & 0xffff) + 1, inv: s.items, block: block,
    mk: function (type, o) { return DS.fieldSpec(type, o.L, { x: o.x, y: o.y, grp: o.grp, gi: o.gi, zone: id, save: s }); } });      // 2.2.7: DS.fieldSpec (tune.js — 세기 0.72 · 체력 · 공격 손잡이) · zone: 기획팀 정예 무리가 어느 지역인지 안다
  carryLocks(sim); G.sim = sim; G.lost = []; if (DS.shadeUI) DS.shadeUI.off();
  var sbS = [];
  if (!(DS.egPassOn && DS.egPassOn(s)) && !G.church) { if (DS.sbTick) sbS = DS.sbTick(s); if (DS.mercTidy) DS.mercTidy(s); }      // 2.2.0: 가주가 떠난 가문은 막사의 같은 병과가 잇는다 · 3.3.0: 스무 해 창 동안은 편성을 건드리지 않는다 · 2.6.0: 성당의 의식 앞에서는 미룬다 (의식이 먼저 — 예전 차례 그대로)
  placeParty(sim, start.x, start.y);
  sim.hunt = false;
  if (DS.fieldEnter) DS.fieldEnter(sim, z, s);      // r47: 들판의 기습·필드 보스 (field.js)
  markPois();
  G.view.setScene(sim, { rows: z.rows, theme: z.theme, seed: z.seed, pois: z.pois, decor: decor });
  select(G.sel); renderChips(); renderActs(); updateQuest(); renderSys();
  $('#zName').textContent = z.name; $('#zSub').textContent = z.town ? '마을' : zoneRec(z); if (DS.hudCal) try { DS.hudCal(); } catch (x) {}      // r35 달력
  $('#boss').hidden = true; layoutInsets();
  zoneBgm(z);
  sbS.forEach(function (e) { if (e.text) later(e.text, 4200); });
  bannerSoon(z.name, zoneSub(z, s), 2400);      // 이야기 창이 떠 있으면 닫힌 뒤에 · 2.6: 마을의 아랫줄은 처음 몇 번만 안내, 그 뒤로는 달력과 가문 (계절이 바뀌었으면 그 한 줄)
  G.pendCamp = z.town ? campPick(s) : null; G.campAt = performance.now() + 1600;
  if (z.town && DS.egPassOn && DS.egPassOn(s)) { if (DS.egPassOpen) setTimeout(function () { if (G.zone === z && DS.egPassOn(s) && !document.querySelector('.ov.egpass')) DS.egPassOpen(s); }, 400); }      // 3.3.0: 스무 해 창이 열려 있다 — 마을 판정을 건너뛰고 그 창을 그 면에서 다시 연다
  if (z.town && DS.egPassOn && DS.egPassOn(s)) {}
  else if (z.town && DS.ageCheck && DS.linSettle) {      // 나이: 마을에 들어서면 쉬는 때 — 성년·노년·천수
    var aq = []; try { aq = DS.ageCheck(s, z.name).concat(DS.ageSettle ? DS.ageSettle(s, z.name) : []); } catch (x) { if (DS.DEBUG) throw x; }      // 자연사만 확정 (싸움 밖에서 down 인 지휘관은 정상 플레이에선 생기지 않는다 — 시험의 유령을 건드리지 않게)
    if (aq.length) { G.lineageQ = (G.lineageQ || []).concat(aq); setTimeout(function () { if (G.zone === z && !G.scn && G.sim && !G.sim.combat) lineageFlush(function () { rebuildParty(); persist(); }); }, 900); }
    if (DS.standLateGo && DS.standLate && DS.standLate(s)) setTimeout(function go() { if (G.zone !== z || G.scn) return; if (G.hold > 0 || document.querySelector('.ov')) { setTimeout(go, 800); return; } DS.standLateGo(s); }, 1400);      // 2.8: 마지막 물결을 치르다 꺼진 판, 그때까지 막은 물결로 끝났다. 결과를 보이고 창을 연다
  }
  if (DS.nightHello) DS.nightHello(z);      // 5.7.0 밤 사냥: 밤의 들판에 처음 들어서면 한 번 알려 준다 (nighthunt.js)
  persist();
}
DS.enterZone = enterZone;

function startScenario(s) {
  var enteredAt = performance.now();
  var sv = G.save, me = G.sim.byId[G.sel];
  var wt1 = document.getElementById('wedtip'); if (wt1) wt1.remove();
  syncVitals();
  if (DS.stageClear) DS.stageClear(true);
  var run = s.pit ? pitRunFor(s, me) : null;      // 2.18.1: 갱도는 고른 층부터 이어서 내려가는 한 판 (G.pitRun). 돌아갈 자리는 처음 들어온 자리
  G.ret = run ? run.ret : G.keepRet || { zone: G.zone.id, pos: me ? { x: me.x, y: me.y } : null }; G.keepRet = null;
  sortieFree(function () { if (DS.mercTidy) DS.mercTidy(sv); });      // 2.2.8: 출전 목록 = 맹주 + 출전한 가주 둘 (+ 가문원) — 들판 싸움이 막 끝나지 않았어도 들어가기 전에 자리를 채운다
  sortieNote();
  if (DS.ui && DS.ui.takeSnap && !(run && run.n > 1)) DS.ui.takeSnap(s);      // 2.2.2: 결과 창의 경험치 막대는 이 순간(싸움 직전)부터 — 관문 창을 거치지 않고 들어와도 · 2.18.1: 갱도는 첫 층에서만 (한 판의 결과 창이 처음부터 잰다)
  G.scnPL = null; try { G.scnPL = { id: s.id, pit: s.pit || 0, L: DS.partyL(sv) }; } catch (x) {}      // 2.6: 전멸 화면의 「우리 평균」은 들어설 때의 평균 (싸우다 가주가 쓰러지면 그 가문이 1레벨로 내려가, 뒤에 재면 엉뚱하게 「레벨이 모자랐다」고 했다)
  var b = DS.buildScenario(s, DS.partySpecs ? DS.partySpecs(sv).length : sv.party.length, sv.chars[sv.hero] ? sv.chars[sv.hero].cls : 'inf');
  var sim = new DS.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: (Date.now() & 0xffff) + s.id, inv: sv.items, mode: 'scn' });
  if (run) sim.safe = 1;      // 2.18.1: 이 싸움의 쓰러짐은 진짜가 아니다 (숙적 · 가계가 읽지 않는다)
  carryLocks(sim); G.sim = sim; G.scn = s; G.aim = null; G.bossId = null; G.pendPoi = null; G.ending = false; G.gain = { exp: 0, gold: 0, loot: [] }; G.wasCombat = false; G.lost = [];
  if (run && run.deals && run.deals.length && DS.dealApply) DS.dealApply(sim, run.deals);      // 4.0.0 어스름의 거래 (pitdeal.js): 든 카드를 이 층에 건다
  if (s.pit && DS.caveApply) DS.caveApply(sim, s);      // 5.1.0 층의 성질 (pitcave.js): 적 편 배율 · 바닥의 위험
  G.goal = null; G.bcast = null; G.pendCamp = null; G.scnSaid = false; G.stats = { kills: {}, dmg: {} }; G.dangerOn = false; G.bearLost = [];
  var cvS = $('#cv'); if (cvS) cvS.classList.remove('defeat');
  sim.heroId = 'c' + sv.hero;
  if (DS.linBattleStart) DS.linBattleStart(sv);      // 추모 기록 정리
  placeParty(sim, 6, (b.h || 20) - 3, b.start);
  if (!sim.byId[sim.heroId] && sim.leader) sim.heroId = sim.leader;      // 7.4.0: 11단 가주가 혼자 나온 싸움은 그가 앞장선다

  DS.lampStart(sim, sv, s, b);
  if (DS.r2Arm) DS.r2Arm(sim, sv, s);      // 2.17.0 r2: 두 번째 길의 비틀기 (r2.js — 그 길의 판이 아니면 아무것도 하지 않는다)
  if (DS.shadeArm) { if (DS.shadeUI) DS.shadeUI.off(); DS.shadeArm(sim, sv, { scn: s }); }      // 2.5.0 추모등: 출전마다 부를 이름 (shade.js — 갱도 · 다음 세대의 장도)
  sim.hunt = !!sv.opt.hunt;
  if (run && run.n > 1 && s.caveK === 0) { try { if (DS.w3Flush) DS.w3Flush(); if (DS.bigFlush) DS.bigFlush(); } catch (x) {} }      // 5.1.0: 굴이 바뀌면 앞 굴의 땅 무늬 · 큰 보스 그림을 내려놓는다 (깊이 내려갈수록 그림이 쌓이지 않게)
  if(s.id===23 && s.boss==='swarm' && !s.gen && !s.pit && !s.stand && b.decor && b.posts)DS.marketFronts(b,sv);
  G.view.setScene(sim, { rows: b.map, theme: b.theme, seed: s.id, decor: DS.ART === 'new' || DS.ART == null ? b.decor || [] : [] });      // 5.43.0: 방의 소품 (새 그림에서만)
  DS.duetStart(sim, s);
  DS.forgeStart(sim,sv,s);
  DS.relayStart(sim,sv,s);
  DS.watchStart(sim,s);
  DS.gapStart(sim,s);
  if (!s.pit && DS.reelStart) DS.reelStart(sim, s);
  if (sim.fin && DS.finPrep) DS.finPrep(sim, sv);      // 7.3.0: 몇 번째 도전인가 (첫 도전은 아무도 안 떠난다 · 진 뒤의 도움)
  if (DS.finArm) DS.finArm(sim, s);      // 2.9 마지막 싸움 (final.js): 30번의 다섯 막 — 막 넘김 띠 · 막 표시 · 그림
  select(G.sel); renderChips(); renderActs(); updateQuest(); renderSys();
  $('#zName').textContent = s.name; $('#zSub').textContent = s.pit ? (s.caveN || '던전') : '시나리오 ' + s.id; if (DS.caveChip) DS.caveChip(); if (DS.hudCal) try { DS.hudCal(); } catch (x) {}
  $('#boss').hidden = true; layoutInsets();
  G.mournOn = false; DS.Audio.bgm('battle');
  var cvT = s.pit && s.trait && DS.CAVE_TR ? DS.CAVE_TR[s.trait] : null, cvC = s.pit && DS.caveAt ? DS.caveAt(s.pit).C : null, bossNm = DS.BOSSES[s.boss] ? DS.BOSSES[s.boss].name : '갱도지기';      // 5.1.0: 띠에 굴 이름 · 층의 성질 · 굴의 주인
  var wallL = s.pit && s.caveN ? pitWall(s) : '';      // 처음 내려온 층(1~10)의 벽 글: 띠에 다른 말이 실리면 조금 뒤에 따로 띄운다
  if (wallL && (cvT || s.caveK === 0 || s.caveK === 4)) setTimeout(function () { if (G.scn === s && !G.ending) toast(wallL, 4200); }, G.quiet ? 50 : 3600);
  if (s.pit && s.wi && s.wi.length && DS.WI) { var wiN = s.wi.map(function (id) { return DS.WI[id] ? DS.WI[id].n : ''; }).filter(Boolean); if (wiN.length) setTimeout(function () { if (G.scn === s && !G.ending) toast('위인이 길을 막는다: ' + wiN.join(', '), 4600); }, G.quiet ? 80 : wallL ? 8200 : 3400); }      // 5.3.0 갱도의 위인 (pitcave.js)
  if (s.pit && s.caveN) bannerSoon(s.pit + '층, ' + s.caveN, cvT ? cvT.n + ': ' + cvT.d : s.caveK === 4 ? '굴의 주인 ' + josa(bossNm, '을를') + ' 쓰러뜨려라' : s.caveK === 0 && cvC ? cvC.d : wallL || josa(bossNm, '을를') + ' 쓰러뜨려라', cvT || s.caveK === 0 || s.caveK === 4 ? 2800 : 2200); else
  if (run && run.n > 1) bannerSoon(s.pit + '층', pitWall(s) || josa(DS.BOSSES[s.boss] ? DS.BOSSES[s.boss].name : '갱도지기', '을를') + ' 쓰러뜨려라', 2200); else
  bannerSoon(s.pit ? s.name : '시나리오 ' + s.id, s.pit ? josa(DS.BOSSES[s.boss] ? DS.BOSSES[s.boss].name : '갱도지기', '을를') + ' 쓰러뜨려라' : DS.stemSay(s, sv) || s.name + (s.boss ? ', ' + DS.BOSSES[s.boss].name + ' 격파' : ', 습격을 모두 막아라'), 2600);      // 무엇을 하려는 싸움인가 (stem.js). 판 이름은 왼쪽 위에 있다
  var beat = !s.pit && !s.gen && !sv.cleared[s.id] && DS.stemSay(s, sv) ? BEAT_MS + 200 : BEAT_MS;      // 처음 하는 화는 한 줄을 읽을 틈을 조금 더 준다
  G.pendBan[3] = scnCard(s, beat);


  G.banAt = enteredAt + 120;
  G.beatArm = true; G.beatAt = performance.now(); G.beatMs = beat; G.beatT = G.beatAt + beat;      // 2.6 첫 박자: 띠가 내리꽂히고 한 박자(1.2초) 뒤에 싸움이 움직인다 (loop1 이 띠가 뜬 때부터 다시 잰다 · 훈수 말풍선은 0.8초에 — mission.js)
  if (s.id === 1 && !s.pit && !s.gen && !sv.seen.autoTip && !sv.opt.hunt) setTimeout(function () { autoTipScn(sim, 0); }, 600);      // 1번 싸움: 첫 적을 잡고 멍하니 서 있지 않게 「전체 자동」을 먼저 밝힌다
}
var BEAT_MS = 1200;
DS.startScenario = startScenario;

function autoTip() {
  var sv = G.save; if (!sv || sv.seen.autoTip || sv.opt.hunt) return;
  sv.seen.autoTip = 1; var hb = $('#bHunt'); if (hb) { hb.classList.add('hint'); setTimeout(function () { hb.classList.remove('hint'); }, 5600); }
  coach(hb, '켜면 모두 알아서 싸운다', { long: '전체 자동을 켜면 모든 가문이 알아서 싸운다. 아래 문장을 누르면 고른 가문만 따로 정한다', ms: 5200 });
}
function autoTipScn(sim, n, gap) {
  var sv = G.save; n = n || 0;
  if (!sv || sv.seen.autoTip || sv.opt.hunt || G.sim !== sim || !G.scn || G.ending || G.quiet || n > 40) return;
  if (G.beatArm || G.hold > 0 || $('.ov:not(.ghost)', root()) || $('.coach') || (G.save.seen && !G.save.seen.joy && DS.Joy && DS.Joy.on && DS.Joy.on() && n < 8)) { setTimeout(function () { autoTipScn(sim, n + 1, gap); }, 500); return; }
  if (!gap) { setTimeout(function () { autoTipScn(sim, n + 1, 1); }, 1800); return; }      // 첫 박자가 끝나고 훈수 말풍선이 지나갈 틈
  if (sim.hunt) return;
  G.coachAt = -1e9; autoTip();
}



var STD_SCN = { id: 0, stand: 1, name: '마지막 물결', boss: null, mobs: [], L: 1, theme: 'nether', tier: 0, reward: {} };
function startStand(seed, cb, X) {      // 2.16.0 lt: X = 같은 틀을 빌리는 다른 싸움 (주간 도전 weekly.js — build · ev · quit · leave · scene · name · sub · ban). 없으면 마지막 물결 그대로
  var sv = G.save;
  syncVitals(); closeAll();
  if (DS.stageClear) DS.stageClear(true);
  G.ret = { zone: sv.town, pos: null }; G.keepRet = null;
  var B = X && X.build ? X.build(sv, seed) : DS.standBuild(sv, { seed: seed, trioCarry: G.trioCarry }), sim = B.sim;
  carryLocks(sim); G.sim = sim; G.scn = X && X.scn ? X.scn : STD_SCN; G.aim = null; G.bossId = null; G.pendPoi = null; G.ending = false; G.gain = { exp: 0, gold: 0, loot: [] }; G.wasCombat = false; G.lost = [];
  G.goal = null; G.bcast = null; G.pendCamp = null; G.scnSaid = false; G.stats = { kills: {}, dmg: {} }; G.dangerOn = false; G.bearLost = [];
  G.stand = { std: B.std, ids: [], t0: performance.now(), fin: 0, cb: cb || null, n0: B.specs.length, falls: 0, x: X || null };
  var cvS = $('#cv'); if (cvS) cvS.classList.remove('defeat');
  sim.units.forEach(function (u) {
    if (u.side !== 'ally') return;
    if (u.role === 'cmd') { var ch = sv.chars[u.ch]; u.auto = !(ch && ch.manual); if (ch) setStance(u, ch.st); if (u.ch !== sv.hero) u.mn = B.std.names[u.id] || u.name || ''; G.stand.ids.push(u.ch); }
    else if (u.role === 'merc') u.mn = B.std.names[u.id] || u.name || '';
  });
  sim.hunt = !!sv.opt.hunt; if (sim.hunt) sim.cmds().forEach(function (c) { c.auto = true; });
  G.sel = 'c' + sv.hero; if (!sim.byId[G.sel]) G.sel = sim.leader; sim.leader = G.sel;
  G.view.setScene(sim, X && X.scene ? X.scene : { rows: DS.STAND_MAP, theme: 'nether', seed: 30 });
  if (DS.standView) DS.standView(G.view, X ? null : B.std);
  select(G.sel); renderChips(); renderActs(); updateQuest(); renderSys();
  $('#zName').textContent = X && X.name ? X.name : '어스름의 문'; $('#zSub').textContent = X && X.sub ? X.sub : DS.STAND_TXT ? DS.STAND_TXT.sub : '마지막 물결'; if (DS.hudCal) try { DS.hudCal(); } catch (x) {}
  $('#boss').hidden = true; layoutInsets();
  G.mournOn = false; DS.Audio.bgm('battle');
  if (X) bannerSoon(X.name || '', X.ban || '', 2600); else
  bannerSoon(DS.STAND_TXT ? DS.STAND_TXT.title : '마지막 물결', DS.STAND_TXT ? DS.STAND_TXT.ban : '', 2600);
  persist();
}
DS.standScene = startStand;
function standEv(e) {      // 돌려주는 것: 이 사건을 여기서 다 다뤘는가 (그러면 원래 손은 건너뛴다)
  var S = G.stand, sim = G.sim, sv = G.save, T = DS.STAND_TXT || {}, u;
  if (S.x && S.x.ev) { var xr = S.x.ev(e); if (xr != null) return xr; }      // 2.16.0 lt: 틀을 빌린 싸움이 먼저 받는다
  switch (e.t) {
    case 'die':
      u = G.view.vu[e.id] && G.view.vu[e.id].u; if (!u) u = sim.byId[e.id];
      if (!u) return true;
      if (u.side === 'enemy') {
        if (u.role === 'boss' && e.id === G.bossId && !e.flee) { var lw = bossQuote(u, 'last'); if (lw) { bossSay(lw); G.bossHold = performance.now() + 2200; } }
        if (u.role === 'boss') setTimeout(function () { if (!G.stand || G.sim !== sim || G.stand.fin) return; var b0 = G.bossId && sim.byId[G.bossId]; if (b0 && !b0.dead) return; var nb = sim.units.filter(function (x) { return !x.dead && x.side === 'enemy' && x.role === 'boss'; })[0]; if (nb) showBoss(nb); }, 2400);      // 다음 보스의 막대
        if (e.by && !e.flee && Math.random() < 0.25) bark(sim.byId[e.by], 'kill');
        return true;
      }
      if (u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc') && !e.flee) {
        S.falls++;
        var nm = S.std.names[u.id] || u.mn || u.name || '', word = DS.standFallWord ? DS.standFallWord(sv, u, nm, S.falls) : '';
        if (word && G.view) G.view.float(u.x, u.y, '「' + word + '」', '#e8e0d0', { dy: -22, life: 2.6, delay: 0.2 });
        if (G.view && G.view.standFall) G.view.standFall(u);
        A('mourn'); barkDown(u);
        var left = S.std.allies(sim).length;
        if (left > 0) toast(josa(nm, '이가') + ' 쓰러졌다. ' + (T.fallT || '이 싸움에서만 빠진다') + (left <= 3 ? '. 남은 이 ' + left + '명' : ''), 2600);
        if (u.id === G.sel) { var nx = sim.cmds()[0]; if (nx) select(nx.id); }
        updateQuest(); return true;
      }
      return true;
    case 'reward': return true;
    case 'lose': case 'win': return true;
    case 'stdWave':
      if (DS.standOnWave) DS.standOnWave(sv, S.std, e); if (DS.standRageWatch) DS.standRageWatch();
      vban('wave', DS.standWaveTitle ? DS.standWaveTitle(e.n) : '물결 ' + e.n, DS.standWaveLine ? DS.standWaveLine(e.n, e) : '', calm() ? 1300 : 1700); A('warn');
      if (e.n >= 6 && !calm()) setTimeout(function () { A('heart'); }, 500);
      if (e.n === 4) DS.Audio.bgm('boss');
      updateQuest(); return true;
    case 'stdBoss':
      u = sim.byId[e.id]; if (!u) return true;
      if (e.k === 0 || !G.bossId) { showBoss(u); if (e.big) bigCine(u, sim); }
      if (G.view) G.view.float(u.x + ((u.fw || 1) - 1) / 2, u.y, u.name, '#ff8a9a', { dy: -26, life: 2.2, delay: 0.3 + e.k * 0.35 });
      return true;
    case 'stdClear':
      DS.standNote(sv, S.std); if (DS.standMetaSet) DS.standMetaSet(sv, S.std, 1); persist();
      if (G.view) { var me = sim.byId[G.sel]; if (me) G.view.float(me.x, me.y, (T.clearF || '물결을 막았다') + ' ' + e.w, '#f6cf57', { dy: -30, life: 1.8 }); }
      A('ok'); updateQuest(); return true;
    case 'stdRest':
      setInfo(T.rest || '숨을 고른다', Math.round(e.dur * 1000)); if (DS.Audio.duck) DS.Audio.duck(6, Math.round(e.dur * 900));
      return true;
    case 'stdPress': toast(T.press || '다음 물결이 밀려온다', 2400); return true;
    case 'stdEnrage': if (DS.standOnRage) DS.standOnRage(S.std, e); return true;      // 2.9.1 광폭
    case 'stdHero': if (DS.standOnHero) DS.standOnHero(S.std, e); return true;      // 2.9.1 이름 잃은 영웅
    case 'stdFall': return true;
    case 'stdEnd':
      closePanels();
      DS.standNote(sv, S.std); if (!S.fin) { S.fin = performance.now(); dangerOff(); if (DS.standFinale) DS.standFinale(sv, S.std, standLeave); updateQuest(); }
      return true;
  }
  return false;
}

function standLeave() {
  var X = G.stand && G.stand.x; if (X && X.leave) X.leave();      // 2.16.0 lt: 틀을 빌린 싸움은 제 뒷정리를 먼저 (진짜 저장으로 돌아온다 · 체력은 들어갈 때 그대로)
  var sv = G.save; if (!sv) return;
  if (!X) { DS.charList(sv).forEach(function (c) { if (c.hp != null) c.hp = 1; c.mp = 1; }); (sv.mercs || []).forEach(function (m) { m.hp = 1; }); if (sv.chars[sv.hero] && sv.chars[sv.hero].ps) sv.chars[sv.hero].ps.hp = 1; }
  keepLocks(); G.stand = null; G.scn = null; G.ending = false; G.sim = null; G.bossId = null;
  if (G.view && DS.standView) DS.standView(G.view, null);
  var cvD = $('#cv'); if (cvD) cvD.classList.remove('defeat');
  enterZone(sv.town, null, (X && X.back) || churchPos(sv.town));
}
DS.standLeave = standLeave;
function standQuit() {      // 목표 줄을 누르면: 칼을 내려놓을까 (지금까지 막은 물결로 끝난다)
  var S = G.stand, T = DS.STAND_TXT || {}; if (!S || S.fin) return;
  if (S.x && S.x.quit) { S.x.quit(); return; }      // 2.16.0 lt
  var o = overlay('<div class="result"><h2>' + esc(T.quitH || '칼을 내려놓을까?') + '</h2><p>' + esc((T.quitP || '지금까지 막은 물결 {w}번이 이 대의 기록이 된다. 다시 싸울 수 없다.').replace('{w}', S.std.w)) + '</p><button class="btn red wide" id="stdQuit">' + esc(T.quitY || '내려놓는다') + '</button><button class="btn wide" data-close>' + esc(T.quitN || '더 싸운다') + '</button></div>', 'modal center');
  $('#stdQuit', o).addEventListener('click', function () { o.close(); if (!G.stand || G.stand.fin) return; G.stand.std.end(G.sim, null); onEvents(G.sim.drain()); });
}





var PIT_RUN = DS.PIT_RUN = { rest: 3600, heal: 0.10, mana: 0.10 };      // 층 사이 숨 돌리기 (실제 ms) · 돌아오는 몫 (마지막 물결의 물결 사이와 같다: DS.STAND.heal · mana)
function pitRunNew(f, ret) {
  var sv = G.save, v0 = pitVit();
  try { var pv = { c: {}, m: {}, ps: v0.ps == null ? null : v0.ps }, k; for (k in v0.c) pv.c[k] = [v0.c[k][0] == null ? null : v0.c[k][0], v0.c[k][1] == null ? null : v0.c[k][1]]; for (k in v0.m) pv.m[k] = v0.m[k] == null ? null : v0.m[k]; sv.pitVit = pv; } catch (x) {}      // 4.2.0: 저장에도 적어 둔다 (갱도 안에서 새로 고치면 save.js 가 이것으로 되돌린다)
  return { seed: G.quiet ? 0 : 1 + Math.floor(Math.random() * 1e9), caves: [], vit: v0, f: f, f0: f, n: 0, ret: ret, out: {}, cleared: 0, top: 0,      // 5.1.0: seed = 이 판의 「층의 성질」 씨앗 (시험에서는 0 = 층 번호로 정해진 것) · caves = 지나온 굴
    best0: +sv.pitBest || 0, g0: +sv.gold || 0, tk0: +sv.tickets || 0, exp: 0, kills: 0, t: 0, falls: 0, drops: [], first: [], ups: [], fin: '', rest: false, timer: 0 };
}

function pitVit() {
  var sv = G.save, o = { c: {}, m: {}, ps: null }, h = sv.chars[sv.hero];
  DS.charList(sv).forEach(function (c) { o.c[c.id] = [c.hp, c.mp]; });
  (sv.mercs || []).forEach(function (m) { o.m[m.id] = m.hp; });
  if (h && h.ps) o.ps = h.ps.hp;
  return o;
}
function pitVitBack(o) {
  var sv = G.save, h = sv.chars[sv.hero];
  function put(x, k, v) { if (v == null) delete x[k]; else x[k] = v; }
  DS.charList(sv).forEach(function (c) { var v = o.c[c.id]; if (v) { put(c, 'hp', v[0]); put(c, 'mp', v[1]); } });
  (sv.mercs || []).forEach(function (m) { if (Object.prototype.hasOwnProperty.call(o.m, m.id)) put(m, 'hp', o.m[m.id]); });
  if (h && h.ps && o.ps != null) h.ps.hp = o.ps;
}
function pitRunFor(s, me) {      // startScenario 가 갱도 층에 들 때: 판이 없으면 여기서 연다 (시험 · 옛 부름도 같은 길)
  var sv = G.save, run = G.pitRun;
  if (!run || run.fin) run = G.pitRun = pitRunNew(s.pit, { zone: G.zone ? G.zone.id : sv.town, pos: me ? { x: me.x, y: me.y } : null });
  run.f = s.pit; run.n++; run.rest = false;
  if (s.caveN && run.caves && run.caves.indexOf(s.caveN) < 0) run.caves.push(s.caveN);
  sv.pitCur = s.pit;
  return run;
}
DS.pitRunStart = function (f) {      // 입구 창에서 확인한 시작 층 (ui.js DS.pitGo)
  var me = G.sim && G.sim.byId[G.sel], sv = G.save;
  if (G.scn || !sv) return false;
  G.pitRun = pitRunNew(f || 1, { zone: G.zone ? G.zone.id : sv.town, pos: me ? { x: me.x, y: me.y } : null });
  startScenario(DS.pit(f || 1));
  return true;
};
function pitIn(u) { var run = G.pitRun; return !run || !(run.out[u.id] || (u.role === 'merc' && run.out[u.owner])); }
function pitWall(s) {      // 처음 내려온 층(1~10)의 벽 글 한 줄을 띠의 아랫줄로 (이야기 창 없이 · 층마다 한 번)
  var sv = G.save, k = 'pit' + s.pit, L = s.pit <= 10 && DS.LORE && DS.LORE.pit && DS.LORE.pit[s.pit];
  if (!L || sv.seen[k]) return '';
  sv.seen[k] = 1;
  var q = L.filter(function (t) { return /^「/.test(t); })[0] || L[0];
  return String(q || '');
}
function pitKills() { var n = 0, k = G.stats && G.stats.kills; if (k) for (var id in k) n += k[id] || 0; return n; }
function pitBank(run) {      // 이 층에서 얻은 것을 판에 쌓는다 (층이 끝나거나 판이 끝날 때 한 번)
  if (run.banked === G.sim) return; run.banked = G.sim;
  run.exp += (G.gain && G.gain.exp) || 0; run.kills += pitKills(); run.t += (G.sim && G.sim.t) || 0;
  ((G.gain && G.gain.loot) || []).forEach(function (d) { if (d && run.drops.indexOf(d) < 0) run.drops.push(d); });
}
function pitLin(win) {      // 가계: 함께 싸운 부부의 정 · 슬픔 판 수만 (죽음 확정 · 나이 · 후계는 건너뛴다)
  var sv = G.save; if (!DS.linAfterScn || !G.scn) return;
  try { var pr = DS.linPresent(G.sim); G.lineageQ = (G.lineageQ || []).concat(DS.linAfterScn(sv, { win: !!win, cmds: pr.cmds, mercs: pr.mercs, scn: DS.linScnKey ? DS.linScnKey(G.scn) : G.scn.id }) || []); } catch (x) { if (DS.DEBUG) throw x; }
}

function pitFall(u, e) {
  var run = G.pitRun, sv = G.save, sim = G.sim; if (!run || !sim) return;
  run.out[u.id] = 1;
  if (u.role === 'cmd') sim.units.forEach(function (m) { if (m.role === 'merc' && m.owner === u.id) run.out[m.id] = 1; });
  if (e.flee) return;
  run.falls++;
  var nm = u.role === 'cmd' && u.ch === sv.hero && sv.chars[u.ch] ? DS.charName(sv.chars[u.ch]) : (u.mn || u.name || ''), word = DS.standFallWord ? DS.standFallWord(sv, u, nm, run.falls) : '';
  if (word && G.view) G.view.float(u.x, u.y, '「' + word + '」', '#e8e0d0', { dy: -22, life: 2.6, delay: 0.2 });
  if (G.view && !calm()) G.view.burst(u.x, u.y, ['#8f9ab3', '#cdd5e3', '#4a4458'], 10, { spd: 22, up: 16, life: 0.8 });
  barkDown(u);
  if (u.role === 'cmd') {
    A('mourn');
    var left = sim.cmds().length;
    if (left > 0) toast(josa(nm, '이가') + ' 쓰러졌다. 이번 갱도에서만 빠진다' + (left <= 2 ? '. 남은 가주 ' + left + '명' : ''), 2600);
    if (u.id === G.sel) { var nx = sim.cmds()[0]; if (nx) select(nx.id); }
  }
  updateQuest();
}

function pitWin(s) {
  var sv = G.save, run = G.pitRun, sim = G.sim;
  if (G.lostScn && G.lostScn.id === s.id) G.lostScn = null;
  dangerOff(); syncVitals();
  run.ups = run.ups.concat(meritAll(10) || []);
  var ulw0 = DS.ultOpen && DS.ultOpen(sv), out = DS.applyClear(sv, s), bl = null;
  try { bl = DS.pitLoot ? DS.pitLoot(sv, s.pit) : null; } catch (x) { bl = null; }
  pitBank(run);
  (bl || []).forEach(function (d) { if (d && run.drops.indexOf(d) < 0) run.drops.push(d); });
  run.cleared++; run.top = Math.max(run.top, s.pit);
  if (out.pitFirst) run.first.push(s.pit);
  if (!ulw0 && DS.ultOpen && DS.ultOpen(sv)) G.ulwArm = true;
  pitLin(true);
  barkAny('win', true);
  if (DS.pitDealWin) try { DS.pitDealWin(run, s); } catch (x) { if (DS.DEBUG) throw x; }      // 4.0.0 어스름의 거래 (pitdeal.js): 든 카드만큼 층 골드 덤 · 세 층째면 카드 석 장
  persist();

  var ST = DS.STAND || {}, hk = ST.heal != null ? ST.heal : PIT_RUN.heal, mk = ST.mana != null ? ST.mana : PIT_RUN.mana, rest = G.quiet ? 300 : PIT_RUN.rest;
  sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead && (u.role === 'cmd' || u.role === 'merc')) { sim.heal(u, u.mhp * hk, true); if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * mk); } });
  run.rest = true;
  A('ok'); if (DS.Audio.duck) DS.Audio.duck(6, Math.round(rest * 0.9));
  var nxA = DS.caveAt ? DS.caveAt(s.pit + 1) : null;      // 5.1.0: 굴의 주인을 쓰러뜨리면 「○○ 돌파」, 다음 굴의 이름을 미리 알린다
  vban('wave', s.caveK === 4 && s.caveN ? s.caveN + ' 돌파' : s.pit + '층 돌파', '숨을 고른다. 다음은 ' + (s.pit + 1) + '층' + (nxA && nxA.k === 0 ? ', ' + nxA.name : nxA && nxA.k === 4 ? ', 굴의 주인' : ''), calm() ? 1300 : 1700);
  setInfo('숨을 고른다. 곧 ' + (s.pit + 1) + '층으로 내려간다', rest + 400);
  updateQuest();
  clearTimeout(run.timer); run.timer = setTimeout(function () { pitNext(run); }, rest);
}
function pitNext(run) {
  if (G.pitRun !== run || run.fin) return;
  if (G.pause || !fieldFree()) { run.timer = setTimeout(function () { pitNext(run); }, 300); return; }      // 거래를 고르는 중이거나 직접 멈췄으면 기다린다
  var go = function () { if (G.pitRun !== run || run.fin) return; setInfo(''); startScenario(DS.pit(run.f + 1)); };
  if (DS.stageFade && !G.quiet) DS.stageFade(go, 360); else go();
}

function pitEnd(why) {
  var run = G.pitRun, sv = G.save; if (!run || run.fin) return;
  closePanels();
  run.fin = why; clearTimeout(run.timer);
  G.ending = true; dangerOff(); toastOff(); setInfo('');
  if (!run.rest) { pitBank(run); pitLin(false); }      // 싸우던 층: 거기까지 얻은 경험치 · 골드 · 전리품은 남는다 (층은 깬 것으로 세지 않는다)
  run.gold = Math.max(0, (+sv.gold || 0) - run.g0); run.tickets = Math.max(0, (+sv.tickets || 0) - run.tk0);
  run.best = +sv.pitBest || 0; run.rec = run.best > run.best0;
  DS.Audio.bgm(null);
  if (why === 'wipe') { A('lose'); setTimeout(function () { if (G.pitRun === run) { vban('lose', '모두 쓰러졌다', '이번 갱도는 여기까지', 1100); A('slam'); } }, 380); }
  else A('cancel');
  persist();
  setTimeout(function () {
    if (G.pitRun !== run) return;
    DS.Audio.bgm('victory');
    var done = function () { pitLeave(run); };
    if (DS.pitRunResult) DS.pitRunResult(run, done); else done();
  }, G.quiet ? 50 : why === 'wipe' ? 1700 : 600);
}
DS.pitEnd = pitEnd;
function pitLeave(run) {
  lineageFlush(function () {
    var sv = G.save; if (!sv) return;
    if (run.vit) pitVitBack(run.vit);      // 쓰러진 이도 살아남은 이도 들어갈 때의 체력 · 마나로 (드나들기만 해서 낫는 일이 없게)
    delete sv.pitVit;
    if (G.pitRun === run) G.pitRun = null;
    keepLocks(); G.ret = run.ret; G.scn = null; G.sim = null; G.ending = false; G.bossId = null;
    backToField(false); flushPromos(); if (DS.caveChip) DS.caveChip();
    pitCines(run);
  });
}
function pitCines(run) {      // 판 동안 미뤄 둔 연출: 가문 공훈 계급 · 모집권 · 10층마다 첫 돌파 (창이 모두 닫힌 뒤 cine.js 가 차례로)
  var sv = G.save; if (!DS.cine || !sv) return;
  try {
    (run.ups || []).filter(function (x) { return x && x.ch; }).forEach(function (x) { DS.cine({ k: 'rank', por: [charSpr(x.ch, 4)], pg: [DS.gradeOfCh(sv, x.ch)], pl: x.ch.id === sv.hero ? 0 : -1, fc: DS.FLAG[x.ch.cls] || '', title: DS.CLASSES[x.ch.cls].name + ', ' + DS.hName(x.to), sub: '가문 공훈 계급이 올랐다. 가주가 더 강해진다' }); });
    if (run.tickets) DS.cine({ k: 'ticket', title: '영웅 모집권 ' + run.tickets + '장', sub: '영웅관에서 한 사람을 부른다' });
    var ten = run.first.filter(function (f) { return f % 10 === 0; }).pop();
    if (ten) DS.cine({ k: 'pit', title: '갱도 ' + ten + '층 돌파', sub: '바닥 없는 갱도의 최고 기록. 바닥은 여전히 없다' });
  } catch (x) { if (DS.DEBUG) throw x; }
}

function pitQuit() {
  var run = G.pitRun; if (!run || run.fin) return;
  var n = run.cleared, o = overlay('<div class="result"><h2>그만 내려갈까?</h2><p>' + (n ? '지금까지 깬 층 ' + n + '개로 끝난다.' : '아직 깬 층이 없다. 여기서 끝난다.') + (run.rest ? '' : ' 지금 층은 깬 것으로 세지 않는다.') + '</p><p class="dim">쓰러진 이도 모두 함께 돌아간다.</p><button class="btn red wide" id="pitQuit">그만 내려간다</button><button class="btn wide" data-close>더 내려간다</button></div>', 'modal center');
  $('#pitQuit', o).addEventListener('click', function () { o.close(); if (G.pitRun === run && !run.fin) pitEnd('quit'); });
}
DS.pitQuit = pitQuit;
function backToField(lost) {
  var r = G.ret || { zone: G.save.town }, cvD = $('#cv'); if (cvD) cvD.classList.remove('defeat');
  if (lost) { enterZone(G.save.town, null, churchPos(G.save.town)); return; }
  enterZone(r.zone, null, r.pos);
}
function churchPos(town) { var z = DS.buildZone(town), p = z.pois.filter(function (p) { return p.t === 'shop' && p.kind === 'church'; })[0]; return p ? { x: p.x, y: p.y + 1 } : null; }

DS.battleLoss = function (g) {
  return !!((g.lost && g.lost.length) || (g.sim && g.sim.units && g.sim.units.some(function (u) {
    return u.side === 'ally' && u.role === 'cmd' && u.dead;
  })));
};
function onWin() {
  if (G.ending) return; G.ending = true;
  if (G.scn && G.scn.pit && G.pitRun && !G.pitRun.fin) { pitWin(G.scn); return; }      // 2.18.1: 갱도는 결과 창 없이 다음 층으로
  closePanels();
  var s = G.scn, sv = G.save, before = DS.charList(sv).map(function (c) { return c.id; });
  if (G.lostScn && s && G.lostScn.id === s.id) G.lostScn = null;
  if (!(DS.finLast && DS.finLast())) { DS.Audio.bgm('victory'); if (!G.save.opt.bgm) A('win'); }      // 32화: 마지막 장면(final.js)의 고요를 깨지 않는다
  dangerOff();
  syncVitals();
  G.vetUps = meritAll(10);
  var ulw0 = DS.ultOpen && DS.ultOpen(sv);
  var out = DS.applyClear(sv, s), drops = (G.gain.loot || []).slice(), bl = null;      // r38: 필살기가 깨어나면(시나리오 3) 들판에 돌아와 「타고난 필살기가 깨어났다」 창 (loop1 이 본다)

  try { bl = s.pit ? (DS.pitLoot ? DS.pitLoot(sv, s.pit) : null) : (DS.bossLoot ? DS.bossLoot(sv, s, out.first) : null); } catch (x) { bl = null; }
  if (bl && bl.length) drops = drops.concat(bl);
  if (out.gear && DS.gear(out.gear)) drops.unshift({ kind: 'gear', id: out.gear, n: 1, grade: DS.gear(out.gear).grade, name: DS.gear(out.gear).name, boss: s.boss || 'scn' });      // 2.1.0: 정해진 보상 전설 (맹세의 검 · 용뼈 창)
  out.drops = drops; if (!ulw0 && DS.ultOpen && DS.ultOpen(sv)) G.ulwArm = true;
  if (!DS.battleLoss(G)) barkAny('win', true);
  if (G.sim && G.sim.fin && DS.finNote) DS.finNote(sv, G.sim, 'win');
  linEnd(true);      // 2.9 가계도: 쓰러진 지휘관은 숨을 거둔다 (예전: 간신히 일어났다) · 함께 이긴 부부의 정·출산 · 슬픔 판 수
  if (G.sim && G.sim.thirdLast && !DS.battleLoss(G)) out.thirdLast=G.sim.thirdLast;
  if (G.sim && G.sim.rear && G.sim.rear.first && !DS.battleLoss(G)) out.rear=G.sim.rear;
  if (G.sim && G.sim.relayKit && !DS.battleLoss(G)) out.relayKit=G.sim.relayKit;
  if (G.sim && G.sim.forgeBest && !DS.battleLoss(G)) out.forgeBest = G.sim.forgeBest;
  DS.duetWin(G);
  try { if (DS.journeyWin) DS.journeyWin(sv, s, G.sim, out); if (DS.starsAtWin) DS.starsAtWin(s, out); if (DS.winsAtWin) DS.winsAtWin(s, out); } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0 연승 (wins.js)      // 4.2.0 별 모으기: 결과 창을 보기 전에 창을 닫아도 별과 선물이 남는다
  persist();
  function after() {
    var lines = out.first && !s.pit ? s.outro : null;
    if (lines && !s.gen && DS.resultStars() < 3) lines = DS.lossLines(s.id).concat(lines);
    story(lines, function () {
      DS.saveTick(); persist();
      DS.showResult(s, out, function () {
        lineageFlush(function () {
          backToField(false); flushPromos();
          if (out.travel) DS.journeyAfter(sv, out.travel);
        });
      });
    }, s.name);
  }
  if (DS.finLast && DS.finLast(function () { if (G.scn === s) { DS.Audio.bgm('victory'); after(); } })) return;      // 32화: 일곱 글자와 마지막 일격이 끝난 뒤에 맺음으로. 「승리」 띠는 없다

  var bh = G.bossHold > performance.now();
  if (G.view && !calm()) { G.view.flashA = Math.max(G.view.flashA || 0, 0.08); }
  var fin = 0; try { fin = DS.finisher ? DS.finisher(s) || 0 : 0; } catch (x) { fin = 0; } if (bh) fin = 0;      // 4.2.0 마지막 일격 (finish.js): 느려지고 다가가는 동안 띠와 결과 창이 기다린다. 보스는 제 연출이 이미 기다린다
  setTimeout(function () { if (G.scn !== s) return; vban('win', '승리', s.pit ? s.name : '시나리오 ' + s.id + ' · ' + s.name, 1250); A('slam'); if (DS.Audio.duck) DS.Audio.duck(6, 1400); if (G.view && !calm()) G.view.shake = Math.max(G.view.shake || 0, 0.25); }, (bh ? 1500 : 380) + fin);
  setTimeout(after, (bh ? 3100 : 1900) + fin);
}


function linEnd(win) {
  var sv = G.save, at = G.scn ? G.scn.name : (G.zone ? G.zone.name : ''), q = [];
  if (!DS.linSettle) return;
  try {
    if (G.scn && DS.linAfterScn) q = q.concat(DS.linAfterScn(sv, { win: !!win, cmds: DS.linPresent(G.sim).cmds, mercs: DS.linPresent(G.sim).mercs, scn: DS.linScnKey ? DS.linScnKey(G.scn) : G.scn.id }));
    if (DS.ageCheck) q = q.concat(DS.ageCheck(sv, at));      // 나이: 싸움이 끝난 때만 — 성년·노년·천수 (지휘관은 아래 linSettle 이 사인 「천수를 누림」으로 확정)
    q = q.concat(DS.linSettle(sv, at));
  } catch (x) { if (DS.DEBUG) throw x; }
  G.lineageQ = (G.lineageQ || []).concat(q);
}

function lineageFlush(cb, mine) {
  if (!mine && $('#stgkeep.rite')) return;      // 2.6.0: 성당의 의식이 열려 있다 — 그 의식이 대기열을 모두 다룬다 (마을에 들어설 때의 나이 소식도 거기에 실린다)
  if (DS.egPassOn && DS.egPassOn(G.save)) { if (cb) cb(); return; }      // 3.3.0: 스무 해 창 동안은 그 창이 다룬다
  if (DS.funeralWrap) cb = DS.funeralWrap(cb, mine);      // 2.16.0: 맹주 · 가주가 떠났으면 원래 창이 모두 끝난 뒤 장례 장면이 이어진다 (funeral.js)
  var sv = G.save, q = G.lineageQ || [], fin = function () { G.riteBusy = false; if (DS.linVacant && DS.linVacant(sv).length) (DS.linAutoAll(sv) || []).forEach(function (e) { if (e.ev) later(DS.linEvText(sv, e.ev), 4200); }); if (sv.runs && sv.runs.n !== G.runsN) { G.runsN = sv.runs.n; DS.markPois(); } persist(); if (cb) cb(); };      // 2.3.2: 대가 끊겨 깬 시나리오가 사라졌으면 입구 표시 · 목표 줄을 곧바로
  G.lineageQ = [];
  q.filter(function (e) { return e && e.t === 'streak'; }).forEach(function (e) { later(e.text, 5200); }); q = q.filter(function (e) { return !(e && e.t === 'streak'); });      // 나선 방지: 토스트 한 줄
  var AGEV = { adult: 1, elder: 1, mnat: 1, adultWait: 1 }, ag = q.filter(function (e) { return e && AGEV[e.t]; });      // 나이 소식: age_ui 의 DS.openAgeNews(목록) 가 있으면 그 창, 없으면 토스트
  if (ag.length) { q = q.filter(function (e) { return !(e && AGEV[e.t]); }); if (DS.openAgeNews) { try { DS.openAgeNews(ag); } catch (x) { if (DS.DEBUG) throw x; } } else ag.forEach(function (e) { var tx = e.text || (e.ev ? DS.linEvText(sv, e.ev) : ''); if (tx) later(tx, 4200); }); }
  if (!DS.linSettle || (!q.length && !(DS.linVacant && DS.linVacant(sv).length))) { if (cb) cb(); return; }
  if (DS.openLineageRite) { try { G.riteBusy = true; DS.openLineageRite(q, fin); return; } catch (x) { G.riteBusy = false; if (DS.DEBUG) throw x; } }      // 3.2.2: 후계 의식이 여럿 대기할 때(전멸) 첫 의식 뒤 rebuildParty 의 안전망이 남은 자리를 먼저 채워, 다음 의식이 「정할 수 없습니다」로 닫히지 않던 것
  q.forEach(function (e) { if (e.ev && e.t !== 'heir') later(DS.linEvText(sv, e.ev), 4200); });
  fin();
}
DS.lineageFlush = lineageFlush;

function loseWhy() {
  var sv = G.save, s = G.scn, out = [], st = G.stats || {}, it = sv.items || {}, top = null, k;
  try {
    if (s) { var rec = recL(s), pl = G.scnPL && G.scnPL.id === s.id && G.scnPL.pit === (s.pit || 0) && G.scnPL.L > 0 ? G.scnPL.L : DS.partyL(sv); out.push((DS.recText ? DS.recText(s) : '권장 ' + lvText(rec)) + ', 우리 평균 ' + lvText(pl) + (pl < rec ? ', ' + (rec - pl) + '레벨 모자랐다' : '')); }
    var fl = G.sim && G.sim.fin && DS.finLose ? DS.finLose(G.sim) : null, fT = DS.finText ? DS.finText() : DS.FINAL_TXT || {};      // 7.3.0 마지막 싸움: 가장 많이 잃은 공격과 고칠 길 · 남은 이들의 말
    if (fl && fl.top) out.push('가장 많이 잃은 공격 ' + fl.name + ' ' + fl.topN + '번. ' + fl.tip); if (fl && fT.lose && fT.lose.fallen) out.push(fT.lose.fallen);
    for (k in st.hurt || {}) if (!top || st.hurt[k] > st.hurt[top]) top = k;
    if (top && st.hurtAll > 0) out.push('가장 아팠던 상대 ' + top + ', 받은 피해의 ' + Math.round(st.hurt[top] / st.hurtAll * 100) + '%');
    out.push(it.endo > 0 ? '남은 기운초 ' + it.endo + ' (자동 전투는 급할 때만 씀)' : '기운초 없음 (엑스포코아)');
  } catch (x) { if (DS.DEBUG) throw x; }
  return out;
}
function lostMark() { var s = G.scn; if (s && !s.pit && !s.stand && s.id) G.lostScn = { sv: G.save, id: s.id, L: G.scnPL && G.scnPL.id === s.id ? G.scnPL.L : DS.partyL(G.save) }; }      // 진 판(전멸 · 퇴각): 목표 줄이 사냥을 먼저 권한다 (평균이 오르면 놓는다)
function onLose() {
  closePanels();
  if (G.scn && G.scn.pit && G.pitRun) { pitEnd('wipe'); return; }      // 2.18.1: 갱도의 전멸은 판의 끝일 뿐 (아무도 죽지 않는다 · 성당으로 가지 않는다)
  if (G.ending) return; G.ending = true; lostMark();
  var fin = G.sim && G.sim.fin && DS.finLose ? DS.finLose(G.sim) : null; if (fin) DS.finNote(G.save, G.sim, 'lose');
  var sv = G.save, n = sv.party.filter(function (id) { return sv.chars[id] && sv.chars[id].down; }).length + (G.bearLost || []).length, why = loseWhy(), hd = !!(sv.chars[sv.hero] && sv.chars[sv.hero].down);      // 4.0: 쓰러진 대장 + 그 자리에서 잠든 든 사람
  dangerOff(); DS.Audio.bgm(null); A('lose'); G.mournOn = true; setTimeout(function () { if (G.mournOn && G.ending) DS.Audio.bgm('mourn'); }, 1300);      // 2.6 애도 곡: 「전멸」 소리가 가라앉으면 시작해 의식 · 성당 앞까지 잇는다
  var cvL = $('#cv'); if (cvL) cvL.classList.add('defeat');      // r26: 화면이 잿빛으로 가라앉고 「전멸」이 떨어진다
  setTimeout(function () { if (G.ending && !(fin && !fin.gone)) { vban('lose', '전멸', '', 1000); A('slam'); } }, 420);
  try { if (DS.winsAtLose) DS.winsAtLose(G.scn); } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0 연승이 끊긴다 (wins.js)
  if (G.sim.duet) delete sv.duetStory;
  if (fin && !fin.gone) { linEnd(false); persist(); finLost(fin); return; }      // 7.3.0: 마지막 싸움에서 모두 받아 냈다. 전멸이 아니라 잠깐 바꿔 서는 것
  linEnd(false); persist();      // 2.9 가계도: 쓰러진 지휘관은 모두 숨을 거두었다 (부활 골드 없음) — 성당에서 후계를 정한다
  setTimeout(function () {
    toastOff();
    var o = overlay('<div class="result lose r26">' + (DS.sceneArt ? DS.sceneArt('lose') || '' : '') + '<div class="rhead"><span class="rskull">' + icon('skull', 34) + '</span><h2><span class="gtext">전멸</span></h2></div><p class="gfx-in" style="--i:0">가주 ' + n + '명이 쓰러져 돌아오지 못한다. 가문과 남은 이들이 ' + esc(DS.ZONES[sv.town].name) + ' 성당으로 돌아왔다.</p>' +
      (why.length ? '<ul class="why">' + why.map(function (t, i) { return '<li class="gfx-in" style="--i:' + (i + 1) + '">' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="dim">' + (hd ? '성당에서 맹주의 뒤를 이을 사람을 정한다. ' : '') + '가주를 잃은 가문은 막사의 같은 병과가 잇는다. 없으면 빈 가문으로 남는다.</p>' +
      '<button class="btn gold wide" data-close>성당으로</button></div>', 'modal center');
    o.onclose = function () { if (!toChurch()) lineageFlush(function () { backToField(true); }); };
    if (DS.fieldReport) DS.fieldReport(o, G.scn, true);
  }, 1400);
}

function finLost(f) {
  var sv = G.save, T = (DS.finText ? DS.finText() : DS.FINAL_TXT) || {}, L = T.lose || {}, w = L[f.key] || ['', ''], P = (T.ph || {})[f.key === 'C' ? 'C' : f.ph] || {}, spk = DS.founderText ? DS.founderText(w[0], sv) : w[0];
  setTimeout(function () {
    toastOff();
    var o = overlay('<div class="result lose r26 finlost"><div class="rhead"><h2><span class="gtext">' + esc(L.head || '잠깐 바꿔 선다') + '</span></h2></div>' +
      (w[1] ? '<p class="gfx-in" style="--i:0">' + (spk ? '<b>' + esc(spk) + '</b> ' : '') + '「' + esc(w[1]) + '」</p>' : '') +
      '<ul class="why"><li class="gfx-in" style="--i:1">' + esc((T.eye || '고비 {n}').replace('{n}', f.ph) + (P.t ? ' 「' + P.t + '」' : '') + '까지 갔다') + '</li>' +
      (f.top ? '<li class="gfx-in" style="--i:2">' + esc('가장 많이 잃은 공격 ' + f.name + ' ' + f.topN + '번') + '</li><li class="gfx-in" style="--i:3">' + esc(f.tip) + '</li>' : '') + '</ul>' +
      '<p class="dim">아무도 떠나지 않았다.' + (T.help ? ' ' + esc(T.help) + '.' : '') + '</p><button class="btn gold wide" data-close>돌아간다</button></div>', 'modal center');
    o.onclose = function () { lineageFlush(function () { backToField(true); }); };
  }, 1400);
}


function toChurch() {
  var sv = G.save; if (!DS.riteVeil || !sv || !(DS.linVacant && DS.linVacant(sv).length) || (DS.egPassOn && DS.egPassOn(sv))) return false;
  var enter = function () {
    var ok = false;
    G.church = true; G.riteBusy = true;      // 마을에 들어설 때 빈 맹주 자리를 저절로 채우지 않게 (placeParty 의 안전망 · sbTick)
    try { backToField(true); ok = true; } catch (x) { loopErr(x, 'church'); } finally { G.church = false; }
    if (!ok) { G.riteBusy = false; lineageFlush(function () { backToField(true); }); return; }
    G.pendBan = null; G.pendCamp = null;
    DS.riteVeil(true, { label: DS.ZONES[sv.town] ? DS.ZONES[sv.town].name + ' 성당' : '성당' });
    G.hold++;
    lineageFlush(function () {
      G.riteBusy = false; G.hold = Math.max(0, G.hold - 1);
      try { backToField(true); } catch (x) { loopErr(x, 'church2'); }      // 예전과 같은 끝: 의식 뒤에 마을에 들어선다 (장막은 여기서 걷힌다)
    }, true);
  };
  if (DS.stageFade) DS.stageFade(enter, 420); else enter();
  return true;
}


DS.select = function (id) { return select(id); }; DS.renderActs = function () { return renderActs(); };      // 2.1.0: 시험(t47)이 조작할 사람을 고른다
function select(id) {
  var sim = G.sim, u = sim && sim.byId[id]; if (!u || u.dead) { u = sim && sim.cmds()[0]; if (!u) return; }
  var prev = sim.byId[G.sel];
  if (prev && prev !== u && prev.order && prev.order.vow) sim.setOrder(prev.id,null);
  if (G.goal && G.goal.trip && G.goal.trip !== u.id) endTrip();
  G.sel = u.id; sim.leader = u.id; G.view.sel = u.id; G.view.focus = u.id; G.view.pan = { x: 0, y: 0 }; G.view.tgt = u.order && u.order.tid || null;
  cancelAim(); renderActs(); renderSys();
  for (var k in G.chipEls) G.chipEls[k].el.classList.toggle('sel', k === u.id);
  chipFollow(u.id);      // 2.2.2: 밀어 보는 칩 줄에서 고른 가문이 보이게 (부드럽게)
}
function signalField(u) {
  var s = G.sim;
  return !u.arena && !G.stand && s.expRound == null &&
    (s.mode === 'zone' || (s.mode === 'scn' && G.scn && !G.scn.pit));
}
function order(u, o) {
  if (o && o.t === 'attack' && signalField(u)) o.signal = true;

  if (o && o.t === 'attack' && G.scn && !G.scn.pit && !G.stand && G.sim.mode === 'scn') o.footing = true;
  softResume(); G.itemsOpen = null; G.sim.setOrder(u.id, o); DS.duetCall(G.sim, u, o); G.view.pan = { x: 0, y: 0 }; G.view.tgt = o && o.tid && G.sim.byId[o.tid] && G.sim.byId[o.tid].side === 'enemy' ? o.tid : null; }
DS.skyMarch = function (u, target) {
  G.goal = G.guideExit = G.pendPoi = null;
  G.sim.hunt = false; G.pause = false;
  order(u, { t: 'attack', tid: target.id }); renderSys();
};
function poiAt(t) {
  var ps = G.zone && !G.scn ? G.zone.pois : [];
  for (var i = 0; i < ps.length; i++) {
    var p = ps[i];
    if (p.t === 'npc' && (p.x === t.x || (p.ax != null && p.ax === t.x)) && p.y === t.y) return p;
    if ((p.t === 'gate' || p.t === 'dungeon') && Math.abs(t.x - p.x) <= 1 && t.y <= p.y && t.y >= p.y - 2) return p;
    if (p.t === 'shop' && t.x >= p.bx && t.x <= p.bx + 2 && t.y >= p.by && t.y <= p.by + 2) return p;
    if (p.fp && p.x === t.x && p.y === t.y) return p;      // 2.14.0: 들판 볼거리 (보물 상자 · 선대의 표석 · 쉼터 — play.js)
  }
  return null;
}
function rangeTiles(u, S) {
  var out = [], sim = G.sim, r0 = S.rng ? S.rng[0] : 1, r1 = S.rng ? S.rng[1] : S.len || 1;
  for (var dy = -r1; dy <= r1; dy++) for (var dx = -r1; dx <= r1; dx++) {
    var d = Math.abs(dx) + Math.abs(dy);
    if (d > r1 || d < r0 || !sim.inb(u.x + dx, u.y + dy)) continue;
    if (S.tg === 'dir' && dx && dy) continue;
    out.push([u.x + dx, u.y + dy]);
  }
  return out;
}
function cancelAim() { DS.triageClear(); G.aim = null; if (G.view) G.view.aim = null; $$('#acts .act.on').forEach(function (b) { b.classList.remove('on'); }); var cb = $('#chips'); if (cb) cb.classList.remove('pick'); setInfo(); }

var ITEM_AIM = { herb: { name: '약초', tg: 'ally', rng: [0, 2], give: 'herb' }, mana: { name: '마나초', tg: 'ally', rng: [0, 2], give: 'mana', cmdOnly: true } };
function aimDef(id) { return SK[id] || ITEM_AIM[id]; }
function startAim(id, who) {      // r36: who = 쓰는 이 (맹주의 필살기는 다른 가문을 고른 채로도 맹주가 쓴다)
  var me = G.sim.byId[who || G.sel], S = aimDef(id); if (!me || !S) return;
  if (G.aim && G.aim.id === id) { cancelAim(); return; }
  cancelAim();
  if (S.tg === 'self' || S.tg === 'multi') { order(me, { t: 'skill', id: id }); A('ok'); return; }
  G.aim = { id: id, pt: null, miss: 0, who: who || null };
  if (S.tg === 'ally') $('#chips').classList.add('pick');      // 초상을 눌러도 된다는 표시
  G.view.aim = { range: rangeTiles(me, S), area: [] };
  var b = $(S.give ? '#acts .act[data-it="' + id + '"]' : S.item ? '#acts .act[data-it="' + id.slice(2) + '"]' : '#acts .act[data-sk="' + id + '"]'); if (b) b.classList.add('on');
  if (DS.triageSkill(G.sim,me,id)) { G.aim.triage=true; aidPreview(); }
  else if (DS.thirdDir(me,S)) setInfo('방향을 누르거나 끌어 쏘기');
  else if (DS.windSkill(me, S)) setInfo('두 번 터치 · 끌어 쏘기');
  else setInfo(S.name + ': ' + (S.give ? (S.cmdOnly ? '사용할 가문을 누른다' : '사용할 아군을 누른다') + ', 한 번 더 누르면 자신' :
    ({ enemy: '적을 누른다', ally: '아군이나 위쪽 초상을 누른다', tile: '칸을 누르고, 한 번 더 눌러 사용', dir: '방향을 누른다' }[S.tg] || '')));
  A('tap');
}

function nearUnit(t, side, cmdOnly) {
  var best = null, bd = 9;
  G.sim.units.forEach(function (v) {
    if (v.dead || v.side !== side || (cmdOnly && v.role !== 'cmd')) return;
    var vn = DS.fpNear ? DS.fpNear(v, t.x, t.y) : v, dx = Math.abs(vn.x - t.x), dy = Math.abs(vn.y - t.y); if (dx > 1 || dy > 1) return;      // 2.3.0: 큰 몸은 가장 가까운 칸으로
    if (dx + dy < bd) { bd = dx + dy; best = v; }
  });
  return best;
}

function giveItem(me, key, v, air) {
  var nm = DS.ITEMS[key].name;
  var ib = $('#acts .act[data-it="' + key + '"]'), ce = G.chipEls[v.id];
  if (key === 'mana' && !v.mmp) { deny(ce ? ce.el : ib, '마나 없음', v.name + ': 마나를 쓰지 않는다'); if (!ce) toast(v.name + ': 마나를 쓰지 않는다'); return false; }
  if (key === 'herb' ? v.hp >= v.mhp : v.mp >= v.mmp) { deny(ce ? ce.el : ib, '가득', v.name + ': ' + (key === 'herb' ? '체력이' : '마나가') + ' 가득하다'); return false; }      // r26: 글 상자 대신 그 칩(없으면 단추)이 흔들린다
  var o = { t: 'item', key: key, tid: v.id };
  if (air != null) { o.air = air; softResume(); G.sim.setOrder(me.id, o); }      // 다른 동료의 약초를 건네도 지금 보던 적과 시점은 그대로
  else order(me, o);
  A('ok');
  if (v !== me) setInfo(nm + ' → ' + v.name, 1800);
  return true;
}
function aimAt(me, id, S, v) {
  cancelAim();
  if (S.give) { giveItem(me, S.give, v); return; }
  order(me, { t: 'skill', id: id, tid: v.id }); A('ok');
}


function windPoint(t) {
  var a = G.aim, s = G.sim, v = s.at(t.x, t.y);
  a.pt = t; a.lock = v && v.side === 'enemy' && !v.dead && !v.veil && !v.gone ? v.id : null;

  a.walk = !!(a.lock && !a.drag && !DS.windPlan(s, s.byId[G.sel], SK[a.id], v) && DS.fpTile(t.x, t.y, s.byId[G.sel]) > SK[a.id].rng[1]);
}
function windPreview() {
  var a = G.aim, s = G.sim, q = G.view.aim, u = s.byId[G.sel], S = SK[a.id];
  if (!q) return null;
  if (DS.thirdDir(u,S)) {
    var path=DS.thirdAim(s,u,S,a.pt);
    q.range=rangeTiles(u,S); q.wind=path; q.area=path ? path.tiles : [];
    setInfo(path && path.ids.length ? path.ids.length+'명 · 놓기' : '적이 있는 방향으로');
    return path;
  }
  if (!DS.windSkill(u, S)) return null;
  q.range = rangeTiles(u, S);
  var shot = a.pt && (a.lock ? DS.windPlan(s, u, S, s.byId[a.lock]) : DS.windGround(s, u, S, a.pt));


  if (a.drag && !a.lock && shot && (shot.far || shot.near)) {
    for (var i = 0; i < shot.ids.length; i++) {
      var foe = s.byId[shot.ids[i]];
      if (DS.fpTile(a.pt.x, a.pt.y, foe) > 1) continue;
      var edge = DS.windPlan(s, u, S, foe);
      if (edge) { a.lock = edge.mark; shot = edge; break; }
    }
  }
  if (!shot && a.walk) {
    var v = s.byId[a.lock];
    if (v && !v.dead && !v.gone && !v.veil) {
      var walk = DS.windGround(s, u, S, a.pt);
      if (walk.far) { shot = walk; shot.mark = a.lock; }
    }
  }
  q.wind = shot; q.area = shot ? shot.tiles : [];
  var n = shot && shot.ids.length, label = shot ? (a.lock ? '추적 ' : '고정 ') + n + '명' : '';
  if (!shot) label = a.lock && a.pt ? '표적이 닿지 않아요' : '전장에 끌어 놓기';
  else if (shot.near) label = '너무 가까워요';
  else if (shot.far) label = a.drag ? '사거리 밖' : '이동 후 사용';
  else if (a.drag && !n) label = '적이 있는 곳으로';
  else label += a.drag ? ' · 놓기' : ' · 한 번 더';
  setInfo(label);
  return shot;
}
function windFire(drag) {
  var a = G.aim, u = G.sim.byId[G.sel], shot = windPreview();
  cancelAim();
  if (!shot || shot.near || (drag && (shot.far || !shot.ids.length))) {
    setInfo(shot && shot.near ? '너무 가까워요' : drag ? '조준 취소' : '표적을 놓쳤어요', 1400); A('cancel'); return;
  }
  var o = { t:'skill', id:a.id, x:shot.x, y:shot.y };
  if (shot.mark) { o.wind = shot.mark; if (shot.far) o.approach = true; }
  order(u, o); A('ok');
}

function aidPreview() {
  var g=G,a=g.aim,s=g.sim,me=s.byId[g.sel],q=DS.triagePlan(s,me,a.id,a.lock);
  DS.triageShow(g,a,q);
  var hint=a.drag ? (q && (a.lock || a.chip===q.aid && a.chip) ? '놓아서 공격' : '적이나 초상으로') :
    q && q.aid && g.chipEls[q.aid] ? '적 또는 빛나는 얼굴' : '적을 누르기';
  if (hint!==a.tip) { a.tip=hint; setInfo(hint); }
}
function aidFire(q,portrait) {
  var s=G.sim,u=s.byId[G.sel],a=G.aim;
  cancelAim();
  if (q && a && a.id===q.id && u && q.who===u.id && !G.hold && !G.ending && !u.casting &&
      !(u.cd[q.id]>0) && u.mp>=DS.skMpU(u,SK[q.id])) {
    var o={t:'skill',id:q.id,tid:q.tid,triage:true};
    if (portrait) o.aid=q.aid;
    if (DS.triageValid(s,u,o)) { order(u,o); A('ok'); return; }
  }
  A('cancel'); setInfo('지원 취소',1400);
}
function bindWind(b, id, S, me, stopRead) {
  var dir=DS.thirdDir(me,S), aid=DS.triageSkill(G.sim,me,id);
  if (!aid && !dir && !DS.windSkill(me, S)) return;
  var start, skip = false;
  b.style.touchAction = 'var(--pan-x,pan-x)';      // 휴대폰을 눕히면 upright.js 가 축을 맞바꾼다
  b.setAttribute('aria-label', b.getAttribute('aria-label') + (aid ? '. 적이나 빛나는 초상으로 끌어 놓으세요.' : dir ? '. 방향을 누르거나 끌어 놓으세요.' : '. 적이나 땅을 두 번 누르거나 적까지 끌어 놓으세요.'));
  b.addEventListener('click', function (e) {
    if (skip && e.detail) { e.stopImmediatePropagation(); e.preventDefault(); skip = false; }
  }, true);
  b.addEventListener('pointerdown', function (e) {
    if (!e.isPrimary || e.button !== 0) return;
    skip = false;
    if (G.aim || G.hold || G.ending || me.dead || me.mp < DS.skMp(S) || me.cd[id] > 0 || me.casting || me.rsv === id) return;
    start = { pointer:e.pointerId, x:e.clientX, y:e.clientY, time:e.timeStamp };
    b.setPointerCapture(e.pointerId);
  });
  function ready() { return !G.hold && !G.ending && G.sim.byId[G.sel] === me && !me.dead && me.mp >= DS.skMp(S) && !(me.cd[id] > 0) && !me.casting; }
  function over(e) { return document.elementFromPoint(e.clientX, e.clientY) === G.view.cv; }

  function point(e) {
    var a = start.aim, t = G.view.tileAt(e.clientX, e.clientY);
    if (a.pt && Math.abs(a.drag.x-e.clientX) < 4 && Math.abs(a.drag.y-e.clientY) < 4) return;
    a.drag = { x:e.clientX, y:e.clientY };
    if (aid) {
      var el=document.elementFromPoint(e.clientX,e.clientY), chip=el && el.closest('#chips .chip');
      var v=over(e) && G.sim.inb(t.x,t.y) && G.sim.at(t.x,t.y);
      a.lock=v && v.side==='enemy' ? v.id : null;
      a.chip=chip && chip.dataset.u;
      return;
    }
    if (over(e) && G.sim.inb(t.x, t.y)) { if (dir) a.pt=t; else windPoint(t); }
    else { a.pt = null; a.lock = null; }
  }
  b.addEventListener('pointermove', function (e) {
    if (!start || e.pointerId !== start.pointer) return;
    if (!start.aim) {
      var dy = start.y - e.clientY;
      if (e.timeStamp - start.time >= 480 || Math.abs(e.clientX - start.x) > Math.max(16, dy * 2)) { start = null; return; }
      if (dy < 14) return;
      if (!ready() || G.aim) { start = null; return; }
      skip = true; stopRead(); DS.Audio.unlock(); startAim(id); start.aim = G.aim;
    }
    if (!start.aim || G.aim !== start.aim) return;
    point(e); if (aid) aidPreview(); else windPreview();
  });
  function end(e) {
    if (!start || e.pointerId !== start.pointer) return;
    var a = start.aim;
    if (a && a === G.aim && e.type === 'pointerup') point(e);
    start = null;
    if (!a || a !== G.aim) return;
    if (aid) {
      if (e.type!=='pointerup' || !ready()) { cancelAim(); return; }
      var plan=a.help, portrait=plan && a.chip && plan.aid===a.chip;
      aidFire(plan && (portrait || a.lock===plan.tid) ? plan : null,portrait); return;
    }
    if (e.type !== 'pointerup' || !ready() || !over(e)) { cancelAim(); return; }
    windFire(true);
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(function (k) { b.addEventListener(k, end); });
}
function aimTap(t, u) {
  var me = G.sim.byId[(G.aim && G.aim.who) || G.sel], id = G.aim.id, S = aimDef(id);
  if (S.tg === 'enemy' || S.tg === 'ally') {

    var side = S.tg === 'enemy' ? 'enemy' : 'ally', v = u && !u.dead && u.side === side && !(S.cmdOnly && u.role !== 'cmd') ? u : nearUnit(t, side, S.cmdOnly);
    if (v) { aimAt(me, id, S, v); return; }
    A('cancel');
    if (++G.aim.miss >= 2) { cancelAim(); return; }
    setInfo(S.name + ': 사거리 안에 대상이 없다. 빈 곳을 누르면 취소.');
    return;
  }
  if (S.tg === 'dir') { if (t.x !== me.x || t.y !== me.y) { order(me, { t: 'skill', id: id, x: t.x, y: t.y }); A('ok'); } cancelAim(); return; }
  if (DS.windSkill(me, S)) {
    var a = G.aim, here = G.sim.at(t.x, t.y);
    if (a.drag) return;
    if (!G.sim.inb(t.x, t.y)) { cancelAim(); return; }
    if (a.pt && ((a.pt.x === t.x && a.pt.y === t.y) || (a.lock && here && a.lock === here.id))) { windFire(false); return; }
    windPoint(t); windPreview(); A('tap'); return;
  }

  if (G.aim.pt && G.aim.pt.x === t.x && G.aim.pt.y === t.y) { order(me, { t: 'skill', id: id, x: t.x, y: t.y }); A('ok'); cancelAim(); return; }
  if (!G.sim.inb(t.x, t.y)) { cancelAim(); return; }
  G.aim.pt = t; G.view.aim.area = G.sim.areaTiles(me, S, t.x, t.y) || []; A('tap');
}

function fxList(u) {
  var out = [], k, b;
  for (k in u.buffs) { b = u.buffs[k]; out.push([b.p < 0 ? 'bad' : k, k === 'quick' ? '신속' : (k === 'atk' ? '공격' : k === 'def' ? '방어' : k === 'ctr' ? '되치기' : k === 'shd' ? '보호막' : k) + (k === 'shd' ? '' : b.p < 0 ? '↓' : '↑'), Math.ceil(b.t), k === 'quick' ? '속' : (k === 'atk' ? '공' : k === 'def' ? '방' : k === 'ctr' ? '되' : k === 'shd' ? '막' : k) + (k === 'shd' ? '' : b.p < 0 ? '↓' : '↑')]); }
  if (u.st && typeof u.st === 'object') for (k in u.st) out.push([k, DS.STATUS[k] ? DS.STATUS[k].name : k, Math.ceil(u.st[k].t), k === 'poison' ? '독' : k === 'slow' ? '둔' : (DS.STATUS[k] ? DS.STATUS[k].name : k).charAt(0)]);
  return out;
}
function unitLine(u) {
  var fx = fxList(u).map(function (f) { return f[1] + ' ' + f[2] + '초'; }).join(', ');
  if (u.side === 'enemy') return (u.role === 'boss' ? '보스 ' : '') + u.name + ', ' + lvText(u.L) + ', HP ' + Math.ceil(u.hp) + '/' + u.mhp + (fx ? ', ' + fx : u.info ? ', ' + u.info : '');
  return u.name + ', HP ' + Math.ceil(u.hp) + '/' + u.mhp + (fx ? ', ' + fx : '');
}

function tapUnit(t) {
  if (t.fx == null || !G.view) return null;
  var r = Math.max(0.6, 18 / (16 * (G.view.k || 2))), best = null, bd = r * r;
  G.sim.units.forEach(function (u) {
    if (u.dead || u.gone) return; var v = G.view.vu[u.id], ux = (v ? v.x : u.x) + 0.5, uy = (v ? v.y : u.y) + 0.45, dx = t.fx - ux, dy = t.fy - uy, d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = u; }
  });
  return best;
}
function onTap(t) {
  var sim = G.sim, me = sim.byId[G.sel], sign = null;
  if (sim.mode === 'town' && !G.scn && !G.aim && t.fx != null && G.view.shopSigns) {
    var s = G.view.screenOf(t.fx - .5, t.fy - .5);
    for (var i=G.view.shopSigns.length-1; i>=0; i--) {
      var b = G.view.shopSigns[i];
      if (Math.abs(s.x-b.x) <= b.w && Math.abs(s.y-b.y) <= b.h) { sign=b.poi; break; }
    }
  }
  var u = sim.at(t.x, t.y) || (sign || poiAt(t) ? null : tapUnit(t));
  DS.Audio.unlock();
  if (!me || me.dead || G.ending) return;
  if (DS.trioUI && DS.trioUI.tap(t)) return;      // 삼합기를 겨누는 중 (trio.js)
  if (G.aim) return aimTap(t, u);
  if (u && u.sky && sim.sky && !sim.sky.engaged) return DS.skyField.open(sim);
  if (u && u.id === me.id && !G.scn) { var ps = poiAt(t); if (ps && ps.t !== 'npc' && Math.abs(me.x - ps.x) + Math.abs(me.y - ps.y) <= 0) { A('tap'); openPoi(ps); return; } }      // 가게 문 칸에 선 채 자기 칸을 눌렀다: 선택이 아니라 문을 연다 (QA)
  if (u && u.side === 'ally') { A('tap'); select(u.role === 'cmd' ? u.id : u.owner); if (u.role !== 'cmd') setInfo(unitLine(u), 2600); return; }
  var g0 = G.goal, ge0 = G.guideExit; G.goal = null; G.guideExit = null;      // 직접 찍은 명령이 길 안내보다 먼저다
  if (u && u.side === 'enemy') { order(me, { t: 'attack', tid: u.id }); setInfo(unitLine(u), 3500); A('ok'); return; }
  if (sim.gap) {
    var crossing=DS.gapTap(sim,me,t);
    if (crossing) {
      G.pendPoi=null; order(me,crossing); G.view.mark={x:crossing.x,y:crossing.y,t:0}; A('tap'); return;
    }
  }
  var p = sign || poiAt(t);
  if (p) {
    G.pendPoi = p; A('tap');
    if (Math.abs(me.x - p.x) + Math.abs(me.y - p.y) <= (p.t === 'npc' ? 1 : 0)) { if (me.order && me.order.trip) sim.setOrder(me.id,null); openPoi(p); return; }
    order(me, { t: 'move', x: p.x, y: p.y }); G.view.mark = { x: p.x, y: p.y, t: 0 }; return;      // 마을 사람이 선 칸은 막혀 있어, 엔진이 닿을 수 있는 가장 가까운 이웃 칸으로 데려다준다 (아래쪽 칸이 막힌 사람도 말을 건다)
  }
  if (!sim.inb(t.x, t.y)) { G.goal = g0; G.guideExit = ge0; return; }
  if (DS.Joy && DS.Joy.on() && !G.scn) { var ex = exitAt(t); if (ex) { G.pendPoi = null; order(me, { t: 'move', x: ex[0], y: ex[1] }); G.view.mark = { x: ex[0], y: ex[1], t: 0 }; A('tap'); return; } }      // r40: 조이스틱 모드에서도 지역 출구는 눌러서 간다
  if (DS.Joy && DS.Joy.on()) { var ne = nearUnit(t, 'enemy'); if (ne) { G.pendPoi = null; order(me, { t: 'attack', tid: ne.id }); setInfo(unitLine(ne), 3500); A('ok'); return; } }      // r40: 조이스틱 모드의 맨땅 누름은 걷지 않으니, 움직이는 적을 한 칸 빗맞혀도 그 적을 친다
  if (DS.Joy && DS.Joy.on()) { G.goal = g0; G.guideExit = ge0; DS.Joy.groundTap(); return; }      // r40: 맨땅 누름은 움직이지 않는다 (조이스틱으로 걷는다 — 설정에서 터치 이동으로 되돌린다)
  G.pendPoi = null; order(me, { t: 'move', x: t.x, y: t.y }); G.view.mark = { x: t.x, y: t.y, t: 0 };
}

function exitAt(t) {
  var ps = G.zone ? G.zone.pois : [];
  for (var i = 0; i < ps.length; i++) { var p = ps[i]; if (p.t !== 'exit') continue; for (var k = 0; k < p.tiles.length; k++) if (Math.abs(p.tiles[k][0] - t.x) + Math.abs(p.tiles[k][1] - t.y) <= 1) return p.tiles[k]; }
  return null;
}

function skyDuelWhy() { return G.sim && G.sim.sky && G.sim.sky.engaged ? '천마와 결투 중에는 떠날 수 없습니다.' : ''; }
DS.skyDuelWhy = skyDuelWhy;

function pressed() {
  if (skyDuelWhy()) return true;
  var sim = G.sim, me = sim && sim.byId[G.sel]; if (!me || !sim.combat) return false;
  return sim.units.some(function (u) { return u.side === 'enemy' && u.aggro && !u.dead && Math.abs(u.x - me.x) + Math.abs(u.y - me.y) <= 6; });
}
function openPoi(p) {
  G.pendPoi = null;
  if (p.fp && DS.playOpen) { if (pressed()) toast('적이 가까이 있다. 물리치고 연다'); else DS.playOpen(p); return; }      // 2.14.0: 들판 볼거리 (play.js)
  if (pressed()) { toast('적이 가까이 있어 들어갈 수 없다'); return; }
  if (p.kind === 'pole' && DS.poleOpen) { A('ok'); DS.poleOpen(); return; }      // 2.6.0: 마을 한가운데의 깃대 (stage.js)
  if (p.kind === 'visit' && DS.visitOpen) { A('ok'); DS.visitOpen(p); return; }      // 2.16.0 lt: 마을에 들른 길손 (visit.js)
  if (p.t === 'npc') { A('tap'); var nsp = p.sprite || 'npc_' + (p.look % 4); story((npcLine(p.kind === 'house' ? 'house' : p.look) || [p.text]).map(function (l) { return l && typeof l === 'object' ? (l.c ? l : { w: l.w, c: nsp, t: l.t }) : { w: '', c: nsp, t: l }; }), null, p.kind === 'house' ? '집주인' : '마을 사람'); return; }      // 2.6: 마을 사람은 제 얼굴로 말한다 (초상 = 지도에 선 그 모습)
  if (p.t === 'shop') {
    var hl = p.kind === 'house' ? npcLine('house') : null;
    if (hl) { A('tap'); story(hl, null, '집주인'); return; }
    A('ok'); DS.openShop(p.kind);
    if (p.kind === 'merc' && !G.mercSeen) { G.mercSeen = true; updateQuest(); }
    return;
  }
  if (p.t === 'dungeon' && DS.openPit) { A('ok'); DS.openPit(scnLock(gateScn(p))); return; }      // 2.2.3: 층 고르기 창 (같은 층 다시 · 다음 층 도전)
  if (p.t === 'gate' || p.t === 'dungeon') { A('ok'); var gw = G.gateWant; G.gateWant = null; openGateAt(p, gw); return; }
}

function openGateAt(p, want) {
  if (want == null && p.ids) { var pn = pinScn(G.save); if (pn && p.ids.indexOf(pn.id) >= 0) want = pn.id; }      // 2.14.0: 고른 목표가 이 입구에 있으면 그 번호로 연다
  var sc = gateScn(p, want); DS.openGate(sc, scnLock(sc));
  if (!p.ids || p.ids.length < 2 || typeof document === 'undefined') return;
  var ov = document.querySelectorAll('.ov .sheet'), sh = ov[ov.length - 1], hd = sh && sh.querySelector('header'); if (!hd || sh.querySelector('.gpick')) return;
  var sv = G.save, eg = !!(DS.egActive && DS.egActive(sv));
  hd.insertAdjacentHTML('afterend', '<div class="gpick" role="tablist" aria-label="이 입구의 시나리오">' + p.ids.map(function (id) {
    var c = DS.scn(id), dn = eg ? sv.eg.c[id] : sv.cleared[id];
    return '<button class="btn small' + (id === sc.id ? ' on' : '') + '" role="tab" aria-selected="' + (id === sc.id) + '" data-gp="' + id + '"><b class="num">' + id + '</b> ' + esc(c.name) + (dn ? ' ✓' : '') + '</button>';
  }).join('') + '</div>');
  sh.querySelector('.gpick').addEventListener('click', function (e) {
    var b = e.target.closest('[data-gp]'); if (!b || +b.dataset.gp === sc.id) return;
    A('tap'); var o = sh.closest('.ov'); openGateAt(p, +b.dataset.gp);      // 2.14.0: 새 창을 먼저 올리고 옛 창은 그대로 뺀다 (닫혔다 다시 열리는 깜빡임이 없다)
    var all = document.querySelectorAll('.ov:not(.ghost)'), nw = all[all.length - 1]; if (nw && nw !== o) nw.classList.add('gswap');
    if (o && o.isConnected) { panels.delete(o); o.remove(); G.hold = Math.max(0, G.hold - 1); if (o.onclose) o.onclose(); }
  });
}
DS.openGateAt = openGateAt; DS.scnLock = scnLock;

function npcLine(i) {
  var L = DS.LORE, t = null;
  if (L && typeof L.npc === 'function') { try { t = L.npc(G.zone.id, i, G.save); } catch (x) { t = null; } }
  return t ? (t instanceof Array ? t : [t]) : null;
}

function campPick(sv) {
  var L = DS.LORE, list = L && L.camp; if (!(list instanceof Array)) return null;
  var masters = DS.fuseUnions ? DS.fuseUnions(sv).length : 0;      // 1.0.1: 함께 오른 묶음 수 (자유 합일)
  var top = 0, seq = true; for (var k in sv.cleared) if (sv.cleared[k] && +k > top) top = +k;
  for (var q = 1; q <= top && seq; q++) if (!sv.cleared[q]) seq = false;      // 2.14.0: 번호를 건너뛰며 걷는 저장은 지난 막간을 넘기지 않는다 (순서가 풀려, 늦게 깬 판의 이야기가 사라지던 것)
  for (var i = 0; i < list.length; i++) {
    var c = list[i], w = c && c.when || {}; if (!c || !c.lines || !c.lines.length || sv.seen['camp_' + c.id]) continue;
    if (seq && w.cleared != null && sv.cleared[w.cleared] && w.cleared < top - 3 && w.fused == null && !w.ended) { sv.seen['camp_' + c.id] = 1; continue; }      // 한참 지난 막간은 본 것으로 (옛 저장에서 지난 이야기가 마을마다 하나씩 밀려 나오던 것 — QA)
    if (w.cleared != null && !sv.cleared[w.cleared]) continue;
    if (w.at != null && sv.cleared[w.at + 1]) { sv.seen['camp_' + c.id] = 1; continue; }      // 그 화와 다음 화 사이에만 맞는 장면
    if (seq && w.at == null && L.campHush && L.campHush[top]) continue;      // 다음 화로 곧장 이어지는 자리에서는 쉬는 이야기를 꺼내지 않는다
    if (w.L != null && DS.partyL(sv) < w.L) continue;
    if (w.fused != null && w.fused !== false && !(typeof w.fused === 'string' ? masters >= 1 : masters >= (w.fused === true ? 1 : +w.fused))) continue;
    if (w.eg) { if (!(DS.egActive && DS.egActive(sv) && !DS.egPassOn(sv) && DS.egGen(sv) >= (w.eg.g || 2) && DS.egDone(sv) >= (w.eg.after || 0))) continue; }      // 3.3.0: 맺음 뒤 막간을 장 안에 나눈다 — 그 세대 이상이고 그 장에서 after 판 이상 깼을 때
    else if (w.ended && DS.nextScn(sv)) continue;
    if (w.pit != null && (sv.pit || 1) < w.pit) continue;      // 시나리오팀(2.8): 갱도 층 조건 — 그 층이 열렸으면
    return c;
  }
  return null;
}
function bindInput(cv) {
  var down = null;
  if (DS.Joy) DS.Joy.bind(cv, { tap: function (x, y) { if (G.hold === 0 && performance.now() - (G.shutAt || 0) > 300) onTap(G.view.tileAt(x, y)); }, order: order });      // r40 조이스틱 (src/joystick.js)
  cv.addEventListener('pointerdown', function (e) { if (DS.Joy && DS.Joy.claim(e, cv)) return; down = { x: e.clientX, y: e.clientY, px: G.view.pan.x, py: G.view.pan.y, moved: false, id: e.pointerId }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', function (e) {
    if (!down || e.pointerId !== down.id) return;
    var dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (!down.moved && Math.abs(dx) + Math.abs(dy) < 12) return;
    down.moved = true; G.view.pan.x = down.px - dx / G.view.k; G.view.pan.y = down.py - dy / G.view.k;
  });
  cv.addEventListener('pointerup', function (e) {
    if (!down || e.pointerId !== down.id) return;
    var d = down; down = null;
    if (!d.moved && G.hold === 0 && performance.now() - (G.shutAt || 0) > 300) onTap(G.view.tileAt(e.clientX, e.clientY));      // 3차 ui: 창 단추(닫기·길 안내) 연타의 둘째 탭이 맵에 떨어져 지휘관을 엉뚱한 칸으로 보내거나 길 안내를 지우던 것
  });
  cv.addEventListener('pointercancel', function () { down = null; });
}


function vetDots() {      // 1.0.5: 공훈 계급이 바뀌면 표식만 바꿔 끼운다 (0.4초마다 살핀다)
  var sv = G.save; if (!sv || !G.chipEls) return;
  for (var id in G.chipEls) { var c = G.chipEls[id], ch = sv.chars[+id.slice(1)]; if (!ch) continue; var r = vetOfCh(sv, ch); if (c.vr === r) continue; c.vr = r; var o = c.el.querySelector('.vet'); if (o) o.outerHTML = vetBadge(r); }
}

function vetOfCh(sv, ch) { return ch ? DS.hRank(ch) : -1; }      // r42: 가문 공훈 계급 (위 초상의 표식은 가문의 것)      // r32: 10의 자리 = 불멸 뒤의 별
function vetBadge(r) {
  if (!(r >= 1)) return '<i class="vet" hidden></i>';
  var st = Math.floor(r / 10); r = r % 10;
  var nm = (DS.VET[r] ? DS.VET[r].name : '') + (st && DS.STAR_NAME ? ', ' + DS.STAR_NAME[st] : ''), g = '';
  if (r <= 3) { for (var i = 0; i < r; i++) g += '<path d="M2 ' + (9 - i * 3.2) + 'l4-3 4 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'; }
  else g = '<path d="M6 1.2l1.4 3 3.3.4-2.4 2.3.6 3.3L6 8.6 3.1 10.2l.6-3.3L1.3 4.6l3.3-.4z" fill="currentColor"/>';
  return '<i class="vet v' + r + (st ? ' st st' + st : '') + '" title="가문 공훈 ' + nm + '" aria-label="가문 공훈 ' + nm + '"><svg viewBox="0 0 12 12" width="12" height="12">' + g + '</svg>' + (st ? '<b class="vst">' + '★★★'.slice(0, st) + '</b>' : '') + '</i>';
}
DS.vetBadge = vetBadge;

function chipTtl(ch) { var c = DS.CLASSES[ch.cls]; return c && c.tiers ? DS.tierName(ch.cls, DS.tierOfL(ch.L), ch.tk) : ''; }
function chipNameW(t) { var w = 0; Array.from(String(t || '')).forEach(function (c) { w += /[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7a3\uff00-\uffef]/.test(c) ? 1 : c === ' ' ? 0.3 : /[A-Z0-9mwMW]/.test(c) ? 0.66 : 0.55; }); return w; }      // 이름의 너비 (한글 한 자 = 1)

function chipLines(t) {
  if (chipNameW(t) <= 4.4) return [t];
  var w = t.split(' '), best = null, i, a, b, m;
  for (i = 1; i < w.length; i++) { a = w.slice(0, i).join(' '); b = w.slice(i).join(' '); m = Math.max(chipNameW(a), chipNameW(b)); if (!best || m < best[2]) best = [a, b, m]; }
  if (best) return [best[0], best[1]];
  i = Math.ceil(t.length / 2); return [t.slice(0, i), t.slice(i)];
}
DS.chipLines = chipLines;

function chipFit(box) {
  var L = [], els = box.querySelectorAll('.cn b > span, .cn .ctt'), i;
  for (i = 0; i < els.length; i++) els[i].style.transform = '';
  for (i = 0; i < els.length; i++) L.push([els[i], els[i].parentNode.closest('.cn').clientWidth, els[i].scrollWidth]);
  L.forEach(function (x) { if (x[1] > 0 && x[2] > x[1]) x[0].style.transform = 'scaleX(' + (Math.floor(x[1] / x[2] * 1000) / 1000) + ')'; });
}
DS.chipFit = chipFit;
window.addEventListener('resize', function () { var b = $('#chips'); if (b && b.firstChild) requestAnimationFrame(function () { chipFit(b); }); });
DS.hudRepaint = function () { try { if (G.sim && G.save) { renderChips(); renderActs(); } } catch (x) { if (DS.DEBUG) throw x; } };      // 4.1.0 고급: 그림 느낌을 바꾸면 위 띠의 얼굴 · 기술 칸도 새 그림으로
function renderChips() {
  var box = $('#chips'), sv = G.save, sim = G.sim; box.innerHTML = ''; G.chipEls = {};
  if (DS.partyOrder) sv.party = DS.partyOrder(sv, sv.party);      // 2.2.3: 맹주 → 다른 가문(부대 탭 격자 차례). 덧붙여진 낡은 차례를 바로잡는다
  var n = (G.stand ? G.stand.ids : sv.party).filter(function (id) { return sv.chars[id]; }).length;
  box.classList.toggle('swipe', n > 3); chipSwipe(box);      // 2.2.2: 넷부터는 2.1.2 의 큰 칩 그대로 한 줄 — 390 폭에 셋, 옆으로 밀어 본다 (작은 칩은 뺐다)
  (G.stand ? G.stand.ids : sv.party).forEach(function (id) {      // 2.8 마지막 물결: 싸우는 모든 가문
    var ch = sv.chars[id]; if (!ch) return;
    var uid = 'c' + id, u = sim && sim.byId[uid];
    var nm = DS.charName(ch);      // 클래스명은 길다 — 이름은 한 줄을 통째로 쓰고, 단·레벨은 얼굴 아래에 둔다

    var gm = /^(.*\S)\s+(\d+)세$/.exec(nm), base = gm ? gm[1] : nm, nw = chipNameW(base), lines = chipLines(base), ncl = lines.length > 1 ? ' two' : nw > 2.6 ? ' n3' : '';

    var el = h('<button class="chip' + (u ? '' : ' down') + '" data-u="' + uid + '" title="' + esc(nm) + '" aria-label="' + esc(nm) + '" style="--hc:' + (DS.FLAG[ch.cls] || '#c9a96a') + '"><span class="por ' + DS.gfrCls(DS.gradeOfCh(sv, ch), { lord: id === sv.hero }) + '" data-gp="' + (id === sv.hero ? 'c' + id : (DS.bearer && DS.bearer(sv, ch) ? 'm' + DS.bearer(sv, ch).id : '')) + '">' + charSpr(ch, 1.5) + '</span>' + (gm ? '<i class="cgen num" aria-hidden="true">' + gm[2] + '세</i>' : '') + (DS.houseCrestOf ? '<i class="ccr">' + DS.houseCrestOf(sv, ch, 16) + '</i>' : '') + (id === sv.hero && DS.lgBadge ? DS.lgBadge(sv).replace('lgxgen', 'lgxgen chipg') : '') + '<em class="lv num">' + DS.tierOfL(ch.L) + '단 <i>Lv' + DS.lvOfL(ch.L) + '</i></em>' +
      vetBadge(vetOfCh(sv, ch)) + '<span class="cn' + ncl + '"><b>' + lines.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(base.indexOf(' ') > 0 ? ' ' : '') + '</b><i class="ctt">' + esc(chipTtl(ch)) + '</i></span><small class="tr clv num">Lv' + DS.lvOfL(ch.L) + '</small>' +
      '<span class="bars"><i class="hp"><u class="lag"></u><u class="v"></u></i><i class="mp"><u></u></i><i class="tk"><u></u></i></span><span class="md"></span><i class="urd" aria-hidden="true">필</i><i class="crs" aria-hidden="true">예</i><span class="ghost">' + icon('skull', 16) + '<b>쓰러짐</b><small>' + esc(nm) + '</small></span></button>');

    var aidDown;
    el.addEventListener('pointerdown',function () {
      var a=G.aim;
      aidDown=a && a.triage ? {aim:a, plan:a.help && a.help.aid===uid ? a.help : null} : null;
    });
    el.addEventListener('click', function (event) {
      DS.Audio.unlock();
      var cu = G.sim.byId[uid], S = G.aim && aimDef(G.aim.id), me = G.sim.byId[G.sel];
      if (!cu) { toast(id === sv.hero ? '숨을 거둔 맹주다. 싸움이 끝나면 누가 이을지 고른다.' : '쓰러진 가주다. 싸움이 끝나면 막사의 같은 병과가 잇는다.'); return; }
      if (G.aim && G.aim.triage && !G.aim.drag) {
        var help=event.detail && aidDown && aidDown.aim===G.aim ? aidDown.plan : G.aim.help;
        if (help && help.aid===uid) { aidFire(help,true); return; }
      }
      if (S && S.tg === 'ally' && me && !cu.dead) { aimAt(me, G.aim.id, S, cu); return; }      // 아군 대상 기술·아이템은 초상을 눌러 건넨다
      if (G.sel === uid && !G.sim.combat && DS.charSheetOpen) { A('tap'); DS.charSheetOpen(id); return; }      // 2.2.0: 고른 가문을 한 번 더 누르면 가문 창 (장비는 머리에)
      A('tap'); select(uid);
    });
    box.appendChild(el);
    G.chipEls[uid] = { el: el, hp: $('.hp u.v', el), lag: $('.hp u.lag', el), mp: $('.mp u', el), tk: $('.tk u', el), lv: $('em', el), tr: $('.tr', el), tt: $('.ctt', el), L: ch.L, md: $('.md', el), ch: id, sig: '', hpW: -1 };
  });
  DS.xpHud.mount(G);
  if (G.chipEls[G.sel]) G.chipEls[G.sel].el.classList.add('sel');
  G.mdT = 0;
  chipFit(box); chipFollow(G.sel, true); chipEdges(box);
}




var CHIP_TH = 8;
function chipEdges(box) {
  box = box || $('#chips'); if (!box) return;
  var sl = box.scrollLeft, mx = box.scrollWidth - box.clientWidth, on = box.classList.contains('swipe');
  box.classList.toggle('fl', on && sl > 2); box.classList.toggle('fr', on && sl < mx - 2);
}
function chipStep(box) { var c = box.querySelector('.chip'), c2 = c && c.nextElementSibling; return c2 ? c2.offsetLeft - c.offsetLeft : c ? c.offsetWidth : 80; }
function chipSnapTo(box, left, smooth, rd) {      // 가장 가까운 칩 가장자리 (칩 너비가 모두 같다) · rd: Math.ceil / Math.floor (따라가기 — 칩이 잘리지 않게)
  var st = chipStep(box), mx = box.scrollWidth - box.clientWidth, t = Math.max(0, Math.min(mx, (rd || Math.round)(left / st - (rd ? (rd === Math.ceil ? 0.02 : -0.02) : 0)) * st));
  if (mx - t < st / 2) t = mx;
  var sm = smooth && !calm(); box._tgt = t; box._tgtT = sm ? performance.now() : 0;      // 가는 중인 자리 (부드럽게 미는 동안 따라가기가 그 자리를 기준으로 본다)
  try { box.scrollTo({ left: t, behavior: sm ? 'smooth' : 'auto' }); } catch (x) { box.scrollLeft = t; }
  return t;
}
function chipGlideStop(box) { if (box._gl) { cancelAnimationFrame(box._gl); box._gl = 0; } }
function chipSwipe(box) {
  if (!box || box._sw) return; box._sw = 1;
  var d = null, raf = 0;
  box.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || !box.classList.contains('swipe')) { d = null; return; }
    chipGlideStop(box); box._tgtT = 0;
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, sl: box.scrollLeft, m: e.pointerType !== 'touch', moved: false, drag: false, lx: e.clientX, lt: performance.now(), v: 0 };
  });
  box.addEventListener('pointermove', function (e) {
    if (!d || e.pointerId !== d.id) return;
    var dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.abs(dx) > CHIP_TH && Math.abs(dx) >= Math.abs(dy)) d.moved = true;
    if (!d.moved && Math.abs(dy) > CHIP_TH) { d = null; return; }      // 세로 몸짓은 놓아준다
    if (!d.m || !d.moved) return;
    if (!d.drag) { d.drag = true; box.classList.add('drag'); try { box.setPointerCapture(e.pointerId); } catch (x) {} }
    var now = performance.now(), dt = Math.max(1, now - d.lt);
    d.v = 0.7 * ((e.clientX - d.lx) / dt) + 0.3 * d.v; d.lx = e.clientX; d.lt = now;
    box.scrollLeft = d.sl - dx; e.preventDefault();
  });
  function end(e, cancel) {
    if (!d || (e && e.pointerId !== d.id)) return;
    var q = d; d = null;
    if (cancel && !q.m) q.moved = true;      // 손가락: 브라우저가 가로 스크롤을 넘겨받았다
    if (q.moved) G.chipDragT = performance.now();
    if (!q.drag) return;
    try { box.releasePointerCapture(q.id); } catch (x) {}
    var v = performance.now() - q.lt > 90 ? 0 : -q.v, last = performance.now();      // px/ms (멈췄다 놓으면 관성 없음)
    if (calm()) v = 0;
    (function glide() {
      var now = performance.now(), dt = Math.min(40, now - last); last = now;
      if (Math.abs(v) > 0.05) { var before = box.scrollLeft; box.scrollLeft += v * dt; v *= Math.pow(0.94, dt / 16); if (box.scrollLeft !== before) { box._gl = requestAnimationFrame(glide); return; } }
      box._gl = 0; box.classList.remove('drag'); chipSnapTo(box, box.scrollLeft, true);
    })();
  }
  box.addEventListener('pointerup', function (e) { end(e, false); });
  box.addEventListener('pointercancel', function (e) { end(e, true); });
  box.addEventListener('click', function (e) {      // 끌기 끝의 click 은 고르기가 아니다
    if (performance.now() - (G.chipDragT || 0) < 400) { e.stopPropagation(); e.preventDefault(); G.chipDragT = 0; }
  }, true);
  box.addEventListener('scroll', function () {
    if (d && !d.moved && Math.abs(box.scrollLeft - d.sl) > CHIP_TH) d.moved = true;
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; chipEdges(box); });
  }, { passive: true });
  box.addEventListener('scrollend', function () { box._tgtT = 0; chipEdges(box); }, { passive: true });
  window.addEventListener('resize', function () { chipEdges(box); });
}

function chipFollow(uid, now) {
  var ce = G.chipEls[uid], box = $('#chips'); if (!ce || !box || !box.classList.contains('swipe') || box.classList.contains('drag')) return;
  var cs = getComputedStyle(box), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0;
  var br = box.getBoundingClientRect(), cr = ce.el.getBoundingClientRect(), t = null, rd = null, sl = box.scrollLeft;
  var base = box._tgtT && performance.now() - box._tgtT < 2500 && Math.abs(sl - box._tgt) > 1 ? box._tgt : sl, l = cr.left + sl - base, r = cr.right + sl - base;      // 부드럽게 미는 중이면 닿을 자리에서 본다 (2.2.4: 0.7초로 끊지 않고 닿을 때까지 — 느린 폰에서는 밀기가 더 걸린다. scrollend · 손가락이 닿으면 지운다)
  if (l < br.left + pl - 1) { t = base + l - (br.left + pl); rd = Math.floor; }
  else if (r > br.right - pr + 1) { t = base + r - (br.right - pr); rd = Math.ceil; }
  if (t == null) return;
  chipGlideStop(box); chipSnapTo(box, t, !now, rd);
}
DS.chipFollow = chipFollow;

var ITEM_BASE = ['herb', 'mana', 'endo'];      // r15: 소모품은 회복 셋뿐
function itemKeys() {
  var ks = null, inv = G.save.items;
  if (DS.itemKeys) { try { ks = DS.itemKeys(G.save); } catch (x) { ks = null; } }
  if (!ks || !ks.filter) return ITEM_BASE;
  ks = ks.filter(function (k) { return DS.ITEMS[k] && (inv[k] > 0 || ITEM_BASE.indexOf(k) >= 0); });
  return ks.length ? ks : ITEM_BASE;
}



function itemPlan() {
  var inv = G.save.items, fight = !!(G.scn || (G.sim && G.sim.combat));
  var base = ITEM_BASE.filter(function (k) { return DS.ITEMS[k]; });      // r15: 늘 세 칸 (0개여도 남긴다 — 떨어진 줄 알아야 한다)
  var ext = Object.keys(DS.FIELD_ITEMS || {}).filter(function (k) { return DS.ITEMS[k] && inv[k] > 0; }), open = !!G.itemsOpen && ext.length > 1;      // 2.14.0 들판의 소모품
  if (G.itemsOpen && ext.length <= 1) G.itemsOpen = null;      // 판을 펼 것이 없어졌으면 「펴 둠」도 잊는다 (나중에 물건이 다시 늘 때 판이 저절로 펴지던 것)
  var sh = !!(DS.shadeOn && DS.shadeOn(G.sim));      // 2.5.0: 출전이면 넷째 칸에 「추모등」 (판이 시작될 때 정해져 싸우는 동안 칸 수가 바뀌지 않는다)
  return { base: base, ext: ext, one: ext.length === 1, open: open, aim: null, n: base.length + (ext.length ? 1 : 0) + (sh ? 1 : 0), sh: sh, sig: base.join() + '|' + ext.join() + (open ? '|o' : '') + (fight ? '|f' : '') + (sh ? '|s' : '') };
}

function fieldWhy(key) {
  var it = DS.ITEMS[key], fight = !!(G.sim && G.sim.combat);
  if (!it || !it.field || !(it.self || it.ctl)) return '';
  if (G.scn || !G.zone || G.zone.town) return '들판에서만 쓴다';
  if (key === 'smoke') return fight ? '' : '싸울 때만 쓴다';
  if (key === 'recall') { var hw = hitWait(); return hw > 0 ? '방금 맞았다. ' + Math.ceil(hw) + '초 뒤에' : ''; }      // 2.18.0: 귀환은 맞고 3초 뒤
  return fight ? '싸움이 없을 때만 쓴다' : '';
}

function useCtl(key) {
  var it = DS.ITEMS[key], why = DS.useFieldItem ? DS.useFieldItem(key) : '지금은 쓸 수 없다';
  if (why) { var ub = $('#acts .act[data-it="' + key + '"]'); if (ub) deny(ub, '안 됨', it.name + ': ' + why); else { A('deny'); toast(it.name + ': ' + why); } return false; }
  A('ok'); if (it.ctl === 'camp') { toast(it.name + '. 부대의 체력과 마나가 30% 찼다'); if (G.sim) G.sim.cmds().forEach(function (c) { G.view.burst(c.x, c.y, ['#f6cf57', '#ffb36b'], 8, { up: 30, grav: -8, spd: 10, life: 0.8 }); }); syncVitals(); }
  else if (it.ctl === 'recall') toast(it.name + '. ' + josa(DS.ZONES[G.save.town].name, '으로') + ' 돌아왔다');
  else if (it.ctl === 'flag') { toast('깃발을 꽂았다. 지도에서 이 들판을 누르면 여기로 온다', 3200); renderActs(); }
  else if (key === 'camp') { toast('모닥불을 피웠다. 모두 기운을 차렸다'); syncVitals(); }      // 가방에서 누른 모닥불 꾸러미 (엔진이 처리)
  return true;
}
DS.useCtl = useCtl;

var ITEM_IC = { herb: 'herb', mana: 'mana', endo: 'stamina', camp: 'it_camp', smoke: 'it_smoke', flag: 'it_flag', salve: 'it_salve', horn: 'it_horn' };
var ITEM_COL = { camp: '#ffb36b', smoke: '#b9c2d6', flag: '#86d46a', salve: '#6fd4c0', horn: '#e8d6a8' };      // 2.14.0: 들판의 소모품 그림의 강조색 (--ic-a)
function skIcon(S, ty) { var k = S && S.ic && DS.ICONS.indexOf('sk_' + S.ic) >= 0 ? 'sk_' + S.ic : 'sk_' + (ty || skType(S)); return k; }      // 2.2.6: 기술마다 그림 (없으면 종류 그림)
DS.skIcon = skIcon;
DS.skType = skType;
function skType(S) {
  var ef = S.eff || [], t = function (k) { return ef.some(function (e) { return e.t === k; }); }, dmg = ef.filter(function (e) { return e.t === 'dmg'; })[0];
  if (S.fist) return 'fist';      // 2.2.5 승려(무투가)의 맨손 기술
  if (!dmg && ef.some(function (e) { return e.t === 'buff' && e.s === 'shd'; })) return 'guard';      // 2.2.6 보호막
  if (t('heal') || t('cleanse')) return 'heal';
  if (!dmg && ef.some(function (e) { return e.t === 'buff' && e.p > 0 && e.s === 'def'; })) return 'guard';
  if (!dmg && ef.some(function (e) { return (e.t === 'buff' && e.p > 0) || e.t === 'gauge'; })) return 'buff';
  if ((dmg && (dmg.type === 'magic' || dmg.type === 'holy')) || (!dmg && (t('status') || t('buff') || t('summon')))) return 'magic';
  if (/arrow/.test(S.fx || '') || (S.rng && S.rng[1] > 1 && !S.leap)) return 'ranged';
  return 'attack';
}


function nextSkill(me) {
  if (!me || me.role !== 'cmd' || me.shade) return null;
  var ch = G.save && G.save.chars[me.ch], C = DS.CLASSES[me.cls], L = (ch && ch.L) || me.L || 1, t = DS.tierOfL(L), best = null;
  if (!C || !C.skills || (ch && DS.risen && DS.risen(ch))) return null;
  C.skills.forEach(function (q) { if (q[1] > t && SK[q[0]] && (!best || q[1] < best[1])) best = q; });
  if (!best) return null;
  var N = DS.LV_PER_TIER, L0 = (t - 1) * N + 1, L1 = (best[1] - 1) * N + 1;
  return { S: SK[best[0]], id: best[0], t: best[1], p: Math.max(0.04, Math.min(1, (L - L0) / Math.max(1, L1 - L0))), lv: 'Lv ' + DS.lvOfL(L) + '/' + N };
}

function skFresh(me) {
  if (!me || me.role !== 'cmd' || me.shade) return {};
  if (G.skSave !== G.save) { G.skSave = G.save; G.skSeen = {}; G.skNew = {}; }
  var ch = G.save.chars[me.ch], key = me.ch + ':' + ((ch && ch.pid) || 0), was = G.skSeen[key], now = performance.now(), nw = G.skNew[key] || (G.skNew[key] = {}), got = false, k;
  if (was) me.skills.forEach(function (id) { if (was.indexOf(id) < 0 && SK[id] && !SK[id].ult) { nw[id] = now; got = true; } });
  G.skSeen[key] = me.skills.slice();
  for (k in nw) if (now - nw[k] > 45000 || me.skills.indexOf(k) < 0) delete nw[k];
  if (got) { A('ready'); var sv = G.save; setTimeout(function () { var b = $('#acts .act.isnew'); if (!b || b.offsetParent === null) return; if (!sv.seen.skNew && !G.quiet) { sv.seen.skNew = 1; coach(b, '새 기술. 눌러서 쓴다', { ms: 5000 }); } }, 350); }
  return nw;
}
DS.nextSkill = nextSkill;

function skAria(S, u) { var cd = G.sim && u && G.sim.skCd ? G.sim.skCd(u, S) : S.cd || 0; return S.name + ', 마나 ' + DS.skMp(S) + (cd ? ', 재사용 ' + (Math.round(cd * 10) / 10) + '초' : ''); }      // 3.2.0: 기술 값은 마나와 재사용 시간
function townDock() { return !!(G.zone && G.zone.town && !G.scn && !G.stand && !G.ending); }
DS.townDock = townDock;
function dockMode(on) { var bt = $('#bot'); if (bt && bt.classList.contains('town') !== !!on) bt.classList.toggle('town', !!on); }

DS.ticketLabel = function (s) {
  return s.tickets > 0 ? '모집권 ' + s.tickets : '';      // 5.32.0: 모집권은 한 가지
};
function townBadges(s) {
  var FP = null, AP = null, bl = 0;
  try { FP = DS.fuseProg ? DS.fuseProg(s) : null; AP = DS.ascProg ? DS.ascProg(s) : null; bl = DS.bladesLeft ? DS.bladesLeft(s) : 0; } catch (x) {}
  var hp = 0, mhp = 0; if (G.sim) G.sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) { hp += u.hp; mhp += u.mhp; } });
  var hurt = mhp > 0 && hp / mhp < 0.7;      // 부대 체력이 일곱 할 아래면 성당에 「치료」 딱지
  var dn = Array.isArray(s.dxn) ? s.dxn.length : 0;      // 5.17.0: 새로 적힌 몬스터 (dexslip.js)
  return { merc: DS.ticketLabel(s), church: AP && (AP.ok || AP.heir && AP.heir.ok) ? '초월 가능' : FP && FP.ok ? '합일 가능' : hurt ? '치료' : '', item: !((s.items && s.items.herb) > 0) ? '약초 없음' : '', dxh: dn ? '새 기록 ' + (dn > 9 ? '9+' : dn) : '', more: bl === 1 ? '근린공원' : '' };
}
DS.townBadges = townBadges;
var TOWN_TILES = [['forge', 'shop_weapon', '대장간'], ['merc', 'shop_merc', '영웅관'], ['item', 'shop_item', '잡화점'], ['church', 'church', '성당'], ['dxh', 'tw_book', '도감소'], ['more', 'house', '마을 일']];
function townRow() {
  var bd = townBadges(G.save), row = h('<div class="arow tw" role="group" aria-label="마을 바로 가기"></div>');
  TOWN_TILES.forEach(function (t) {
    var b = h('<button class="twt' + (bd[t[0]] ? ' hot' : '') + '" data-twd="' + t[0] + '" aria-label="' + esc((DS.SHOP_USE[t[0]] ? DS.SHOP_NAME[t[0]] + ' ' : '') + t[2] + (bd[t[0]] ? ', ' + bd[t[0]] : '')) + '"><span class="sock">' + icon(t[1], 22) + '</span><b>' + esc(t[2]) + '</b>' + (bd[t[0]] ? '<em class="twtb">' + esc(bd[t[0]]) + '</em>' : '') + '</button>');
    b.addEventListener('click', function () {
      DS.Audio.unlock();
      if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return; }
      A('tap'); cancelAim();
      if (t[0] === 'dxh') DS.dexHallOpen(); else if (t[0] === 'more') DS.openTownWork(); else { DS.openShop(t[0]); if (t[0] === 'merc' && !G.mercSeen) { G.mercSeen = true; updateQuest(); } }
    });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    row.appendChild(b);
  });
  G.twSig = JSON.stringify(bd);
  return row;
}



var SEC_IC = { heal: /^(heal|cure|tonic|feast|warm|drink|share)$/, guard: /^(wall|brace|riposte|taunt|tauntGuard|rebound|escape)$/, buff: /^(order|banner|rewind|aim|firehand|rush|spring|wind|adaptAid|copy|relay)$/ };
function secondIcon(me) { var g = me.kinArt || DS.SECOND[me.wiSt], a = g && g.act, k; for (k in SEC_IC) if (SEC_IC[k].test(a)) return 'sk_' + k; return 'sk_attack'; }
function secondSlot(row, me, town) {
  var sim = G.sim, info = !town && me && !me.arena && !me.veil && sim.expRound == null && (sim.mode === 'scn' || sim.mode === 'zone') && (me.kinArt && !sim.vs ? DS.kinInfo(me.kinArt,me.L) : DS.secondInfo(me.wiSt));
  if (!info) return;
  var b = h('<button type="button" class="act second-slot" style="--k:#58d6b8"><span class="sock"><i class="cring"></i>' + icon(secondIcon(me), 22) + '<i class="skcd num" aria-hidden="true"></i></span><b>' + esc(info.name) + '</b><i class="slab"></i></button>');
  var type=me.kinArt?'핏줄 고유기':'2단 고유기';
  b.setAttribute('aria-label', type + ' ' + info.name + '. 저절로 나간다. ' + info.when + '. 누르면 설명');
  b.addEventListener('click', function () {
    if (G.sim !== sim || G.sel !== me.id) return;
    DS.ui.sheet(type, function () {
      return '<h4>' + esc(me.name) + '</h4>' + (me.kinArt ? DS.kinCard(me.kinArt,me.L) : DS.secondCard(me.wiSt, {L:me.L})) +
        '<p class="hint">들판과 본편 전투에서 조건을 맞추면 자동으로 발동합니다. 마나와 행동 게이지를 쓰지 않습니다.</p>';
    });
  });
  var u = row.querySelector('.act.ult'); row.insertBefore(b, u ? u.nextSibling : row.firstChild);
  row.classList.add('hassec');
  if (row.children.length > (u ? 6 : 5)) { var g0 = row.querySelector('.skg:last-child:not(.f26nx)') || row.querySelector('.skg:last-child'); if (g0) g0.remove(); }      // 기술이 넷보다 적으면 빈 칸 자리를 쓴다 (칸 크기가 그대로다)
  if (me.skills.length >= 4) row.classList.add('sec5');
  G.actEls.push({second:true, b:b, state:b.querySelector('.skcd'), lab:b.querySelector('.slab')});
}
function secondTick(e, me) {
  var kin=me.kinArt, learned = !!kin || DS.tierOfL(me.L) >= 2, a = me._second;
  var rd = a && a.id === (kin ? kin.id : me.wiSt) ? a.ready : 0;
  var left = learned && !me.dead ? Math.max(0, Math.ceil(rd - G.sim.t)) : 0;
  var count=kin && !left ? Math.min(a?a.n:0,DS.kinHits(me.L))+'/'+DS.kinHits(me.L) : '';
  var sig = learned + '|' + left + '|' + count;
  if (e.rd != null && rd > e.rd) { e.b.classList.remove('go'); void e.b.offsetWidth; e.b.classList.add('go'); }
  e.rd = rd;
  if (sig === e.last) return;
  e.last = sig;
  e.state.textContent = left || '';
  e.lab.textContent = kin ? count || '핏줄' : learned ? '고유기' : '2단 고유';
  e.b.classList.toggle('learned', learned);
  e.b.classList.toggle('off', !learned);
  e.b.classList.toggle('cool', left > 0);
}

function gearSeal(u) { return !!(u && u.fx && u.fx.seal); }
function explainSeal(b) {
  deny(b); toast('붉은 집게 창을 들면 기술과 필살기를 쓸 수 없어요. 무기를 바꾸면 다시 쓸 수 있어요.',2600);
}
function stampSeal(b) {
  b.classList.add('gear-sealed');
  b.setAttribute('aria-disabled','true');
  b.setAttribute('aria-label',b.getAttribute('aria-label')+', 붉은 집게 창으로 봉인');
  b.appendChild(h('<i class="gear-stop" aria-hidden="true">봉인</i>'));
}
function renderActs() {
  var box = $('#acts'), me = G.sim && G.sim.byId[G.sel]; if (!box) return; box.innerHTML = ''; G.actEls = [];

  var n = me ? me.skills.length : 0;
  G.ultSig = ultSig();
  var nx = me ? nextSkill(me) : null;      // 2.6: 빈 기술 줄에는 다음에 배울 기술을 흐리게 보여 준다 (「기술 없음」 빈 상자 대신)
  if (!n) box.appendChild(h('<div class="arow sk none" style="--n:4"><span class="sknone' + (nx ? ' f26nx' : '') + '">' + (nx ? '<i class="nxi" aria-hidden="true">' + icon(skIcon(nx.S, skType(nx.S)), 22) + '</i><span class="nxt"><b><span class="nxw">다음 기술 </span>「' + esc(nx.S.name) + '」 · ' + nx.t + '단에 배운다</b><i class="nxbar" aria-hidden="true"><u style="width:' + Math.round(nx.p * 100) + '%"></u></i></span><small class="num">' + esc(nx.lv) + '</small>' : '<b>' + (me ? '기술 없음' : '가문을 고르면 기술') + '</b>') + '</span></div>'));
  var twn = townDock(); dockMode(twn);      // 3.1.0: 마을에서는 기술 줄 자리에 가게 줄 (기술 줄은 감춘다 — style.css #bot.town)
  if (twn) box.appendChild(townRow());
  if (!me) return;
  if (!n) secondSlot(box.querySelector('.arow.sk.none'), me, twn);      // 1단: 다음 기술 안내 옆에 배울 고유기 한 칸
  var fresh = skFresh(me);
  if (n) {
    var row = h('<div class="arow sk' + (n > 5 ? ' two' : '') + (n > 4 ? ' scroll' : '') + '" style="--n:' + (n > 5 ? Math.ceil(n / 2) : Math.max(4, n)) + '"></div>');
    me.skills.forEach(function (id) {
      var S = SK[id];

      var ty = skType(S);
      var b = h('<button class="act" data-sk="' + id + '" style="--k:var(--sk-' + ty + ')" aria-label="' + esc(skAria(S, me)) + '"><span class="sock"><i class="cring"></i>' + icon(skIcon(S, ty), 22) + '<i class="skcd num" aria-hidden="true"></i></span><b>' + esc(S.name) + '</b>' +
        '<i class="mpb">' + icon('drop', 9) + '<span class="m">' + DS.skMp(S) + '</span></i><i class="rsvb" aria-hidden="true">예약</i></button>');      // 3.2.0: 기술은 게이지를 쓰지 않는다. 값은 마나 하나, 재사용 중이면 그림 위에 남은 초
      var owner=S.asx && DS.thirdFriend(G.save,me,id);
      if (owner) { b.dataset.mentor=owner.name; b.setAttribute('aria-label',owner.name+' · '+b.getAttribute('aria-label')); }
      if (gearSeal(me)) stampSeal(b);
      else if (fresh[id]) { b.classList.add('isnew'); if (performance.now() - fresh[id] < 3000) b.classList.add('newp'); b.appendChild(h('<i class="newb" aria-hidden="true">NEW</i>')); }      // 2.6: 갓 배운 기술 — 「NEW」 표와 3초 맥박 (누르면 걷힌다)
      b.addEventListener('click', function () {
        DS.Audio.unlock();
        var me2 = G.sim.byId[G.sel]; if (!me2) return;
        if (gearSeal(me2)) { explainSeal(b); return; }
        if (fresh[id]) { delete fresh[id]; b.classList.remove('isnew', 'newp'); var nb0 = $('.newb', b); if (nb0) nb0.remove(); }
        if (me2.auto && rsvTap(me2, id, b)) return;      // 2.2.3: 자동 전투 중 지금 못 쓰는 기술은 예약 (다시 누르면 취소)
        if (me2.mp < DS.skMp(S)) { deny(b, '마나', '마나가 모자라다. ' + Math.floor(me2.mp) + ' / ' + DS.skMp(S)); return; }      // r26: 글 상자 대신 흔들림 + 꼬리표 (다시 누르면 글로)
        if (b.classList.contains('off') && !(G.aim && G.aim.id === id)) setInfo(S.name + ' 예약. ' + Math.max(1, Math.ceil(me2.cd[id] || 0)) + '초 뒤에 쓴다', 2600);      // r8 hud: 「모자랍니다」가 오류처럼 읽혔다 → r26: 예약은 정보 줄에 (예약 꼬리표가 단추에 뜬다)
        else if (!(G.aim && G.aim.id === id)) { b.classList.remove('fire'); void b.offsetWidth; b.classList.add('fire'); haptic(8); }
        startAim(id);
      });
      b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      var lp = null; b.addEventListener('pointerdown', function () { lp = setTimeout(function () { toast((owner ? owner.name+' · ' : '') + S.name + ': ' + S.desc + (DS.triageSkill(G.sim,me,id) ? ' 적이나 빛나는 초상으로 끌어 놓으세요.' : DS.thirdDir(me,S) ? ' 끌어 보면 맞는 적이 보여요.' : DS.windSkill(me, S) ? ' 적까지 끌어 놓으면 바로 씁니다.' : ''), 3500); }, 480); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(lp); }); });
      if (!gearSeal(me)) bindWind(b, id, S, me, function () { clearTimeout(lp); });
      row.appendChild(b);
      G.actEls.push({ b: b, S: S, id: id, p: -1 });
    });
    for (var g = n; g < 4; g++) row.appendChild(g === n && nx ? h('<i class="skg f26nx" title="' + esc('다음 기술 「' + nx.S.name + '」 · ' + nx.t + '단에 배운다') + '">' + icon(skIcon(nx.S, skType(nx.S)), 18) + '<small>' + nx.t + '단</small></i>') : h('<i class="skg" aria-hidden="true"></i>'));      // r25 dock: 넷보다 적으면 빈 칸으로 채워 칸 너비를 같게
    var uu = ultU();      // 2.1.0: 누구나 필살기를 타고난다 — 금테 칸은 지금 조작하는 사람의 것 (쓰러지면 맹주, 그다음 살아 있는 가주). 5단 아래면 잠긴 칸
    if (uu) ultBtn(row, uu, me);
    secondSlot(row, me, twn);
    box.appendChild(row);
  }
  var plan = itemPlan(), irow = h('<div class="arow it r8' + (plan.n > 4 ? ' more' : '') + '" style="--n:' + plan.n + '"></div>'), tray = plan.open ? h('<div class="arow it more tray"></div>') : null;
  G.itemSig = plan.sig;
  function itemBtn(key, into) {
    var nm = DS.ITEMS[key].name, ik = ITEM_IC[key] || 'potion', dim = !!fieldWhy(key), b = h('<button class="act item ' + ik + (nm.length > 4 ? ' long' : '') + (dim ? ' off' : '') + '" data-it="' + key + '"' + (ITEM_COL[key] ? ' style="--ic-a:' + ITEM_COL[key] + '"' : '') + ' aria-label="' + esc(nm) + '">' + icon(ik, 24) + '<b class="nm">' + esc(nm) + '</b><span class="cnt num"><i class="n">0</i></span></button>');      // r26 art: 둥근 슬롯 · 그림 + 개수 배지 (이름은 길게 누르면)
    b.addEventListener('click', function () {
      DS.Audio.unlock();
      var me2 = G.sim.byId[G.sel]; if (!me2) return;
      if (!(G.save.items[key] > 0)) { deny(b, '없음', josa(nm, '이가') + ' 없다. 엑스포코아 잡화점에서 판다'); return; }
      var fw = fieldWhy(key); if (fw) { deny(b, '안 됨', nm + ': ' + fw); return; }      // 2.14.0: 들판의 소모품 — 지금 못 쓰면 까닭을 말한다

      if (into === tray && tray) { G.itemsOpen = null; cancelAim(); if (!DS.ITEMS[key].ctl) { if (SK['i_' + key]) startAim('i_' + key); else if (ITEM_AIM[key]) giveItem(me2, key, me2); else { order(me2, { t: 'item', key: key }); A('ok'); } } else useCtl(key); renderActs(); return; }
      if (DS.ITEMS[key].ctl) { useCtl(key); return; }      // 귀환 두루마리·모닥불 꾸러미: 전투 밖에서 컨트롤러가 처리 (전엔 엔진에 넘어가 개수만 깎였다)
      if (SK['i_' + key]) { startAim('i_' + key); return; }      // 폭탄처럼 기술로 풀리는 소모품 (엔진이 일반 처리)
      if (key === 'endo' && G.sim.t < (G.sim.endoT || 0)) { deny(b, Math.ceil(G.sim.endoT - G.sim.t) + '초', '기운초는 ' + Math.ceil(G.sim.endoT - G.sim.t) + '초 뒤에 다시 쓴다'); return; }      // 2.3.4: 부대가 함께 쉰다
      if (key === 'mana' && G.sim.t < (G.sim.manaT || 0)) { deny(b, Math.ceil(G.sim.manaT - G.sim.t) + '초', '마나초는 ' + Math.ceil(G.sim.manaT - G.sim.t) + '초 뒤에 다시 쓴다'); return; }      // 3.2.0
      if (!ITEM_AIM[key]) { cancelAim(); order(me2, { t: 'item', key: key }); A('ok'); return; }      // 기운초처럼 바로 쓰는 것

      cancelAim(); giveItem(me2, key, me2);
    });
    var lp2 = null; b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    b.addEventListener('pointerdown', function () { lp2 = setTimeout(function () { toast(nm + ': ' + (DS.ITEMS[key].desc || ''), 3500); }, 480); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(lp2); }); });
    into.appendChild(b);
    G.actEls.push({ b: b, key: key, n: $('.n', b), cnt: -1, dim: dim });
  }
  plan.base.forEach(function (key) { itemBtn(key, irow); });
  if (plan.one) { itemBtn(plan.ext[0], irow); irow.lastChild.classList.add('x4'); }      // 2.14.0: 들판의 소모품이 한 가지면 그대로, 둘 이상이면 「물건」 단추 뒤의 판에
  else if (plan.ext.length) {
    var mb = h('<button class="act item mbtn x4' + (plan.open ? ' open' : '') + '" data-more="1" aria-expanded="' + (plan.open ? 'true' : 'false') + '" aria-label="들판 물건 ' + plan.ext.length + '가지">' + icon('bag', 24) + '<b class="nm">물건</b><span class="cnt num"><i class="n">' + plan.ext.length + '</i></span></button>');
    mb.addEventListener('click', function () { DS.Audio.unlock(); cancelAim(); G.itemsOpen = G.itemsOpen ? null : 1; A('tap'); renderActs(); });
    irow.appendChild(mb);
    if (tray) plan.ext.forEach(function (key) { itemBtn(key, tray); });
  }
  if (plan.sh && DS.shadeUI) DS.shadeUI.btn(irow);      // 2.5.0 추모등 (shade.js)
  box.appendChild(irow); if (tray) box.appendChild(tray);
  updateActs(); layoutInsets();
  var sgT = $('#s-game'), trH = tray && tray.offsetParent !== null ? tray.offsetHeight + 8 : 0;      // 2.14.0: 펼친 판의 높이: 삼합기 고리가 세로 화면에서 그만큼 비켜 올라간다 (style.css #trioBtn)
  if (sgT && sgT._trH !== trH) { sgT._trH = trH; sgT.style.setProperty('--tray-h', trH + 'px'); toastPlace(); }
}


function ultU() {
  var sim = G.sim, sv = G.save; if (!sim || !sv) return null;
  var me = sim.byId[G.sel]; if (me && me.role !== 'cmd' && me.owner) me = sim.byId[me.owner];
  if (me && !me.dead && me.side === 'ally' && me.role === 'cmd') return me;
  var hu = heroU(); if (hu && !hu.dead) return hu;
  return sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && !u.dead; })[0] || null;
}
DS.ultU = ultU;
function ultWho(u) { var sv = G.save, ch = u && sv.chars[u.ch]; if (!ch) return null; return ch.id === sv.hero ? (ch.vac ? null : ch.ps) : DS.bearer(sv, ch); }
function ultInfo(u) {      // { id: 쓸 수 있는 필살기, born: 타고난 것, lock: 잠긴 까닭 }
  var who = ultWho(u), born = who && DS.ultFor ? DS.ultFor(G.save, who) : null;
  if (u && u.ult && SK[u.ult]) return { id: u.ult, born: u.ult, lock: '' };
  return { id: null, born: born && SK[born] ? born : null, lock: !born ? '필살기가 없다' : !(DS.ultAwake && DS.ultAwake(who)) ? '5단에 깨어난다. 지금 ' + DS.tierOfL(DS.pL(who)) + '단' : '아직 깨어나지 않았다' };
}
function ultSig() { var u = ultU(); if (!u) return ''; var i = ultInfo(u), me = G.sim.byId[G.sel]; return (me && me.wiSt || '') + ':' + (me && me.skills || []).join(',') + ':' + gearSeal(me) + ':' + gearSeal(u) + ':' + u.id + ':' + (u.dead ? 'x' : (i.id || '') + '/' + (i.born || '') + (i.lock ? 'l' : '')); }
function ultTarget(u, S) {      // 겨누지 않는다: 보스 → 가장 가까운 적 (치유·가호는 저 스스로나 가장 다친 가주)
  var foes = G.sim.units.filter(function (v) { return !v.dead && v.side !== u.side && v.side !== 'neutral'; }), d = function (v) { return DS.fpDist ? DS.fpDist(v, u) : Math.abs(v.x - u.x) + Math.abs(v.y - u.y); };      // 2.3.0: 큰 몸은 가장 가까운 칸까지
  if (S.tg === 'self' || S.tg === 'multi') return {};
  if (S.tg === 'ally') { var al = G.sim.units.filter(function (v) { return !v.dead && v.side === u.side && v.role === 'cmd'; }).sort(function (a, b) { return a.hp / a.mhp - b.hp / b.mhp; })[0]; return { tid: (al || u).id }; }
  if (!foes.length) return null;
  if (S.ride && !u.arena) {
    var ride = DS.rideTarget(G.sim, u, S);
    return ride ? {x:ride.x, y:ride.y} : null;
  }
  var boss = foes.filter(function (v) { return v.role === 'boss'; }).sort(function (a, b) { return d(a) - d(b); })[0], f = boss && d(boss) <= 12 ? boss : foes.sort(function (a, b) { return d(a) - d(b); })[0];
  if (S.tg === 'enemy') return { tid: f.id };
  var fn = DS.fpNear ? DS.fpNear(f, u.x, u.y) : f;
  if (S.tg === 'dir') { var dx = fn.x - u.x, dy = fn.y - u.y; return Math.abs(dx) >= Math.abs(dy) ? { x: u.x + (dx > 0 ? 1 : -1), y: u.y } : { x: u.x, y: u.y + (dy > 0 ? 1 : -1) }; }
  return { x: fn.x, y: fn.y };
}



function manualUlt(sim, u, S) { return DS.ascSweep(sim, u, S) || DS.bowPlan(sim, u, S) || DS.windUlt(sim, u, S); }
function rsvNow(u, id) {      // 지금 바로 쓸 수 있는가 (예전 흐름으로 넘긴다)
  var sim = G.sim, S = SK[id]; if (!sim || !S || !u || u.dead) return false;
  if (u.casting || (u.mp || 0) < DS.skMp(S) || u.cd[id] > 0 || u.gauge < sim.skCost(u, S)) return false;
  if (S.ult && !((u.uc || 0) >= 100)) return false;
  var bow = S.ult && manualUlt(sim, u, S);
  return bow ? !!bow.target : !!sim.rsvTarget(u, S, sim.foes(u));
}
function rsvTap(u, id, b) {
  var sim = G.sim, S = SK[id]; if (!sim || !S) return false;
  if (S.ult ? u.rsvU : u.rsv === id) { if (S.ult) sim.reserveUlt(u.id, false); else sim.reserve(u.id, null); A('cancel'); setInfo(S.name + ' 예약 취소', 1800); updateActs(); chipRsv(); return true; }
  if (rsvNow(u, id)) return false;
  var why = sim.rsvNever(u, id); if (why) { deny(b, '못 씀', S.name + ': ' + why); return true; }
  cancelAim(); if (u.order && u.order.t === 'skill') u.order = null;
  if (S.ult) sim.reserveUlt(u.id, true); else sim.reserve(u.id, id);
  var hint = S.name + ' 예약';
  if (!S.ult && DS.signalAttack(S) && signalField(u))
    hint = u.order && u.order.signal ? '다른 적을 눌러 변경' : '적을 눌러 지정';
  A('ok'); haptic(8); setInfo(hint, 2600); updateActs(); chipRsv();
  return true;
}
DS.rsvTap = function (sk) { var me = G.sim && G.sim.byId[G.sel], b = document.querySelector('#acts .act[data-sk="' + sk + '"]'); return me ? rsvTap(SK[sk] && SK[sk].ult ? ultU() || me : me, sk, b) : false; };      // 시험용
function chipRsv() { if (!G.sim || !G.chipEls) return; for (var k in G.chipEls) { var c = G.chipEls[k], cu = G.sim.byId[k], r = !!(cu && !cu.dead && (cu.rsv || cu.rsvU)); if (r !== !!c.rsv) { c.rsv = r; c.el.classList.toggle('rsv', r); } } }
function fireUlt(u, b) {      // 돌려주는 것: 명령을 냈는가
  var i = ultInfo(u), S = i.id && SK[i.id];
  if (!u || u.dead) { deny(b, '없음', '쓸 사람이 쓰러졌다'); return false; }
  if (!S) { deny(b, '5단부터', (i.born ? SK[i.born].name + ': ' : '') + i.lock); return false; }
  if (gearSeal(u)) { explainSeal(b); return false; }
  if (u.auto && rsvTap(u, i.id, b)) return false;      // 2.2.3: 덜 찼거나 대상이 없으면 예약 (자동 전투 중)
  if (!((u.uc || 0) >= 100)) { deny(b, '충전 ' + Math.floor(u.uc || 0) + '%', S.name + ': 필살 게이지가 아직 덜 찼다. 싸우는 동안 찬다'); return false; }
  var bow = manualUlt(G.sim, u, S);
  if (bow && !bow.target) { deny(b, bow.label, bow.hint); return false; }
  var t = bow ? bow.target : ultTarget(u, S); if (!t) { deny(b, '대상 없음', S.name + ': 쓸 상대가 없다'); return false; }
  cancelAim(); var o = { t: 'skill', id: i.id }; for (var k in t) o[k] = t[k]; order(u, o); A('ok');
  setTimeout(function () { if (G.sim && G.sim.byId[u.id] === u && u.order === o) { u.order = null; setInfo(S.name + ': 쓸 자리를 못 찾아 거두었다', 2200); } }, 5000);      // 누른 그때 쓰는 것 — 못 쓴 명령이 남아 나중에(전체 자동 중에) 저절로 나가지 않게
  return true;
}
DS.fireUlt = function () { var u = ultU(); return u ? fireUlt(u, $('#acts .act.ult')) : false; };
function ultBtn(row, u, me) {
  var i = ultInfo(u), id = i.id || i.born, S = id && SK[id], mine = me === u || (me && me.owner === u.id), lock = !i.id; if (!S && !lock) return;
  var ty = S ? skType(S) : 'attack', nm = S ? S.name : '필살기', who = DS.charName && G.save.chars[u.ch] ? DS.charName(G.save.chars[u.ch]) : u.name || '';      // 판이 바뀌는 사이의 한 장면에는 그 사람의 줄이 없을 수 있다
  row.classList.add('hasult');
  var b = h('<button class="act ult' + (mine ? '' : ' lord') + (lock ? ' lockd' : '') + '" data-sk="' + esc(id || '') + '"' + (lock ? ' aria-disabled="true"' : '') + ' style="--k:var(--sk-' + ty + ')" aria-label="' + esc(who + '의 필살기 ' + nm + (lock ? '. ' + i.lock : S ? '. ' + S.desc : '')) + '"><span class="usock"><i class="uring"></i>' + icon(S ? skIcon(S, ty) : 'sk_' + ty, 22) + '</span><b>' + esc(nm) + '</b><i class="ulab">' + (lock ? '5단부터' : mine ? '✦ 필살' : '✦ ' + esc(String(who).slice(0, 4))) + '</i><i class="upct num"></i><i class="rsvb" aria-hidden="true">예약</i></button>');
  b.addEventListener('click', function () {
    DS.Audio.unlock();
    var u2 = ultU(); if (!u2) { deny(b, '없음', '쓸 사람이 없다'); return; }
    if (fireUlt(u2, b)) { b.classList.remove('fire'); void b.offsetWidth; b.classList.add('fire'); haptic(14); }
  });
  b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  var lp = null; b.addEventListener('pointerdown', function () { lp = setTimeout(function () { toast('필살기 ' + nm + ': ' + (S ? S.desc : '') + (lock ? ' (' + i.lock + ')' : ''), 3800); }, 480); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, function () { clearTimeout(lp); }); });
  if (!lock && gearSeal(u)) stampSeal(b);
  row.insertBefore(b, row.firstChild);      // 왼쪽 끝에 붙여 둔다 (기술이 넷을 넘어 줄을 밀어도 늘 보인다)
  G.actEls.push({ b: b, ult: id, hid: u.id, S: S, id: id, p: -1, pc: $('.upct', b), lock: lock });
}

function ultReady(sim, cu) { return !!(cu && !cu.dead && !gearSeal(cu) && cu.ult && (cu.uc || 0) >= 100); }
function heroU() { var sim = G.sim, sv = G.save; return sim && sv ? sim.byId['c' + sv.hero] : null; }
function updateUlt(e, me) {
  var uc = Math.floor(me.uc || 0), full = uc >= 100;
  if (uc !== e.p) { e.p = uc; e.b.style.setProperty('--p', uc + '%'); if (e.pc) e.pc.textContent = full ? '' : uc + '%'; }

  if (e.S && e.S.ride && (full || e.rideLabel)) {
    var target = full && DS.rideTarget(G.sim, me, e.S), kind = target && target.kind;
    var label = e.b.querySelector('.ulab');
    if (e.baseLabel == null) e.baseLabel = label.textContent;
    var name = kind ? DS.rideBook[kind].name : '';
    if (e.rideLabel !== name) { e.rideLabel = name; label.textContent = name || e.baseLabel; }
  }
  var bow = full && !me.rsvU && !(me.order && me.order.t === 'skill') && manualUlt(G.sim, me, e.S);
  if (bow || e.bowLabel) {
    var tag = e.b.querySelector('.ulab'), next = bow ? bow.label : '';
    if (e.baseLabel == null) { e.baseLabel = tag.textContent; e.baseAria = e.b.getAttribute('aria-label'); }
    if (e.bowLabel !== next) {
      e.bowLabel = next;
      tag.textContent = next || e.baseLabel;
      e.b.setAttribute('aria-label', e.baseAria + (next ? '. ' + (bow.hint || next) : ''));
    }
    if (G.view && bow && bow.ids.length) G.view.bow = bow.ids;
  }
  var was = e.b.classList.contains('full'); e.b.classList.toggle('full', full);
  if (!was && full && e.rdy && G.sim.combat) { e.b.classList.remove('ping'); void e.b.offsetWidth; e.b.classList.add('ping'); A('ultReady'); }
  e.rdy = true;
  var o = me.order; e.b.classList.toggle('queued', !!(o && o.t === 'skill' && o.id === e.id));
  e.b.classList.toggle('rsv', !!me.rsvU);      // 2.2.3: 필살기 예약
}
function updateActs() {
  if (G.view) G.view.bow = null;
  if (DS.trioUI) DS.trioUI.upd();      // 삼합기 단추 (trio.js)
  var me = G.sim && G.sim.byId[G.sel], els = G.actEls; if (!me || !els) return;
  var q = G.sim.q(me), o = me.order;
  for (var i = 0; i < els.length; i++) {
    var e = els[i];
    if (e.second) { secondTick(e, me); continue; }
    if (e.shade) { if (DS.shadeUI) DS.shadeUI.upd(e); continue; }      // 2.5.0 추모등
    if (e.ult || e.lock) { var hu = G.sim.byId[e.hid]; if (hu && !hu.dead && !e.lock && !gearSeal(hu)) updateUlt(e, hu); continue; }      // 2.1.0: 조작하는 사람의 필살기 칸 (잠긴 칸은 그대로)
    if (e.S) {
      if (gearSeal(me)) continue;

      var cdL = me.cd[e.id] > 0 ? me.cd[e.id] : 0, cdA = cdL > 0 ? Math.max(cdL, (me.cdT && me.cdT[e.id]) || G.sim.skCd(me, e.S) || cdL) : 0, need = G.sim.skCost(me, e.S), nomp = me.mp < DS.skMp(e.S);
      var p = cdL > 0 ? Math.round((1 - cdL / cdA) * 20) * 5 : need > 0 ? Math.round(Math.min(1, me.gauge / need) * 20) * 5 : 100;
      if (p !== e.p) { e.p = p; e.b.style.setProperty('--p', p + '%'); }
      var cdS = cdL > 0 ? Math.ceil(cdL) : 0; if (cdS !== e.cdS) { e.cdS = cdS; if (!e.cdE) e.cdE = e.b.querySelector('.skcd'); if (e.cdE) e.cdE.textContent = cdS || ''; e.b.classList.toggle('cool', cdS > 0); }
      var wasOff = e.b.classList.contains('off'), off = nomp || cdL > 0 || me.gauge < need;
      e.b.classList.toggle('nomp', nomp); e.b.classList.toggle('off', off);
      if (wasOff && !off && e.rdy && G.sim.combat && !calm()) { var tn = performance.now(); e.b.classList.remove('ping'); void e.b.offsetWidth; e.b.classList.add('ping'); if (tn - (G.readyAt || 0) > 900) { G.readyAt = tn; A('ready'); } }      // r26: 다 찬 순간 한 번 튀고 「띵」
      e.rdy = true;
      e.b.classList.toggle('queued', !!(o && o.t === 'skill' && o.id === e.id));
      var rv = me.rsv === e.id; if (rv !== !!e.rv) { e.rv = rv; e.b.classList.toggle('rsv', rv); e.b.setAttribute('aria-label', skAria(e.S, me) + (rv ? ', 예약됨' : '')); }      // 2.2.3: 예약
    } else {
      var n = G.save.items[e.key] || 0;
      if (n !== e.cnt) { e.cnt = n; e.n.textContent = n; e.b.classList.toggle('off', n <= 0 || !!e.dim); e.b.setAttribute('aria-label', DS.ITEMS[e.key].name + ' ' + n + '개'); }
      if (e.key === 'endo' || e.key === 'mana') { var cl = Math.max(0, Math.ceil(((e.key === 'mana' ? G.sim.manaT : G.sim.endoT) || 0) - G.sim.t)); if (cl !== e.cl) { e.cl = cl; e.b.classList.toggle('cool', cl > 0); var ce = e.b.querySelector('.cdn'); if (!ce && cl) { ce = document.createElement('i'); ce.className = 'cdn num'; ce.setAttribute('aria-hidden', 'true'); e.b.appendChild(ce); } if (ce) ce.textContent = cl ? cl : ''; e.b.style.setProperty('--cdp', (cl / (e.key === 'mana' ? (DS.MANA_POT || {}).cd || 30 : (DS.ENDO || {}).cd || 15) * 100) + '%'); } }      // 3.2.0: 마나초도 부대가 함께 쉰다      // 2.3.4: 기운초 쉬는 시간
      if (e.key === 'herb') e.b.classList.toggle('hint', (G.herbHint || 0) > performance.now());      // r8 hud: 지휘관이 위태로울 때 약초 단추가 깜빡인다
      e.b.classList.toggle('queued', !!(o && (o.t === 'item' ? o.key === e.key : o.t === 'skill' && o.id === 'i_' + e.key)));
    }
  }
  if (itemPlan().sig !== G.itemSig || ultSig() !== G.ultSig) renderActs();      // r36: 맹주가 필살기를 고르거나 쓰러지면 금테 칸도 다시      // 새 소모품을 줍거나 다 쓰거나, 싸움이 붙고 끝나면 버튼 줄을 다시 짠다
}


var wideBattle = false;
function syncWide() {
  var b = $('#bWide'), bot = $('#bot'), sim = G.sim;
  if (!b || !bot || !sim) return;
  var u = sim.byId[G.sel], can = sim.hunt && window.matchMedia('(orientation: portrait)').matches && !townDock() && !G.ending && u && !u.dead && u.auto;
  var fold = !!(can && wideBattle && !G.pause && !G.aim && !G.itemsOpen);
  var off = !can || !!G.pause || !!G.aim || !!G.itemsOpen;
  if (b.hidden !== off) b.hidden = off;
  if (b.getAttribute('aria-expanded') !== String(!fold)) {
    b.setAttribute('aria-expanded',String(!fold));
    b.setAttribute('aria-label',fold ? '기술 보기' : '기술 줄 접고 넓게 보기');
    b.textContent = fold ? '기술 보기' : '넓게 보기';
    bot.classList.toggle('wide-fight',fold);
  }
}
function battleHud() {
  var sg = $('#s-game'), sim = G.sim; if (!sg || !sim) return;
  var fe = $('#foes'); if (!fe) { fe = h('<div id="foes" hidden><i class="fi" aria-hidden="true">' + icon('skull', 12) + '</i><span>적</span><b class="num">0</b></div>'); sg.appendChild(fe); }
  var n = 0; if (G.scn && !G.ending && !G.hold) sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) n++; });
  if (fe.hidden === (n > 0)) fe.hidden = !(n > 0);
  if (n > 0 && fe._n !== n) { var was = fe._n; fe._n = n; $('b', fe).textContent = n; fe.classList.toggle('few', n <= 3); fe.setAttribute('aria-label', '남은 적 ' + n); if (was > n && !calm()) { fe.classList.remove('tick'); void fe.offsetWidth; fe.classList.add('tick'); } }
  if (!(n > 0)) fe._n = 0;
  DS.lampCount(sim,fe,n);
  var pr = false; if (sim.combat && !townDock() && !G.ending) [heroU(), sim.byId[G.sel]].forEach(function (u) { if (u && !u.dead && u.side === 'ally' && u.mhp > 0 && u.hp / u.mhp <= 0.3) pr = true; });
  syncWide();
  if (sg.classList.contains('peril') !== pr) sg.classList.toggle('peril', pr);
}
DS.battleHud = battleHud;
function townSync() {      // 3.1.0: 마을 ↔ 들판 · 싸움이 바뀌었거나 알림 딱지가 달라졌으면 아래 판을 다시 그린다
  var twOn = townDock(), btEl = $('#bot'); if (!btEl || !G.save) return;
  if (btEl.classList.contains('town') !== twOn || (twOn && G.twSig !== JSON.stringify(townBadges(G.save)))) { renderActs(); updateQuest(); }
}
function renderSys() {
  var me = G.sim && G.sim.byId[G.sel], sv = G.save; if (!sv) return;

  var sch = me && sv.chars[me.ch], hn = sch ? DS.CLASSES[sch.cls].name : '', seg = $('#selSeg');
  var au = !!(me && me.auto), ba = $('#bAutoU');
  ba.classList.toggle('on', au); $('b', ba).textContent = au ? '자동' : '수동'; $('small', ba).textContent = au ? '알아서 싸운다. 필살기도 쓴다' : '누른 곳으로 가고, 닿는 적만 친다';
  ba.setAttribute('aria-label', hn + ' 조작: ' + (au ? '자동' : '수동'));
  var bs = $('#bStance'), side = !!(sch && sch.st === 'side');
  var hasF = !!(sch && DS.mercsOf(sv, sch.id).length);      // 2.2.0: 태세는 따르는 이(맹주 가문의 가문원)가 있을 때만
  if (bs) { bs.hidden = !hasF; bs.classList.toggle('side', side); $('b', bs).textContent = side ? '호위' : '돌격'; $('small', bs).textContent = side ? '맹주 곁만 지킨다. 덜 쓰러진다' : '가문원이 먼저 달려든다'; bs.setAttribute('aria-label', hn + ' 가문원: ' + (side ? '호위' : '돌격')); }
  if (seg) {
    var ck = sch ? sch.cls + (sch.id === sv.hero ? 'L' : '') : '';
    if (seg.dataset.ck !== ck) { seg.dataset.ck = ck; $('#selCrest').innerHTML = sch && DS.houseCrestOf ? DS.houseCrestOf(sv, sch, 20) : ''; var fc = sch ? (DS.FLAG[sch.cls] || '#c9a96a') : '#5a4a36'; seg.style.setProperty('--fc', fc); $('#info').style.setProperty('--fc', fc); }
    seg.classList.toggle('none', !me); $('#selCrest').title = hn;
    var sn = $('#selName'), sh = me ? '<i class="' + (au ? 'au' : 'mn') + '">' + (au ? '자동' : '수동') + '</i>' + (hasF ? '<i class="' + (side ? 'sd' : 'ch') + '">' + (side ? '호위' : '돌격') + '</i>' : '') : '';      // r27 ux: 이름은 위 칩에 있다 — 여기에는 지금 지휘 상태만 (누르면 판)
    if (sn && sn.innerHTML !== sh) sn.innerHTML = sh;
    var spn = $('#spName'); if (spn) { spn.textContent = hn; $('#spCrest').innerHTML = $('#selCrest').innerHTML; var who = sch ? (sch.id === sv.hero ? DS.charName(sch) : DS.bearerName ? DS.bearerName(sv, sch) : '') : ''; $('#spWho').textContent = who ? '가주 ' + who : ''; $('#selPop').style.setProperty('--fc', sch ? (DS.FLAG[sch.cls] || '#c9a96a') : '#5a4a36'); }
    if (!me && selPopOn()) selPop(false);
  }
  $('#bHunt').setAttribute('aria-pressed',String(!!G.sim.hunt));
  $('#bHunt').classList.toggle('on', !!G.sim.hunt); $('#bHunt').hidden = !!(G.zone && G.zone.town && !G.scn);
  townSync();
  $('#bHunt small').textContent = G.sim.hunt ? '켜짐' : '꺼짐'; huntLabel();
  $('#bPause').classList.toggle('on', G.pause); $('#bPause b').textContent = G.pause ? '▶' : 'Ⅱ'; $('#bPause small').textContent = G.pause ? '재개' : '멈춤'; $('#bPause').setAttribute('aria-label', G.pause ? '재개' : '멈춤');
  syncWide();
  var sg0 = $('#s-game'); if (sg0) sg0.classList.toggle('paused', !!G.pause);
}
var infoT = 0, infoMsg = '', infoShown = null;

function selPopOn() { var p = $('#selPop'); return !!(p && !p.hidden); }
function selPop(on) { var p = $('#selPop'), c = $('#selCtx'); if (!p) return; p.hidden = !on; if (c) { c.classList.toggle('open', !!on); c.setAttribute('aria-expanded', on ? 'true' : 'false'); } if (on) renderSys(); toastPlace(); }
DS.selPop = selPop;
function putInfo(text) { if (text === infoShown) return; var el = $('#infoText'); if (!el) return; el.textContent = text; infoShown = text; }
function setInfo(text, ms) { if (text) { infoMsg = text; infoT = performance.now() + (ms || 60000); putInfo(text); } else infoT = 0; }

function mercDots() {
  var sv = G.save, sim = G.sim;
  for (var id in G.chipEls) {
    var c = G.chipEls[id]; if (!c.md) continue;
    var ms = DS.mercsOf(sv, c.ch), html = '', sig = '', pop = 0;
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i], u = sim.byId['m' + m.id], live = u && !u.dead, r = live ? u.hp / u.mhp : (m.hp == null ? 1 : m.hp);
      var cls = 'd' + (live ? '' : ' away') + (r < 0.3 ? ' low' : r < 0.6 ? ' mid' : '') + (DS.mercPop(m) > 1 ? ' big' : '');
      sig += cls + ';'; html += '<i class="' + cls + '"></i>'; pop += DS.mercPop(m);
    }
    if (sig !== c.sig) { c.sig = sig; c.md.innerHTML = html; }
  }
}
function updateHud(now) {
  var sim = G.sim, sv = G.save, id, c, u, i, dz = sim.dz && sim.dz.ally;
  if (sim.fin && sim.fin.cnt) DS.airHud(G, giveItem);
  if (G.aim && G.aim.triage) aidPreview();
  else DS.triageClear();
  if (G.aim && G.aim.pt && (DS.windSkill(sim.byId[G.sel], SK[G.aim.id]) || DS.thirdDir(sim.byId[G.sel], SK[G.aim.id]))) windPreview();
  if (now - (G.twT || 0) > 700) { G.twT = now; townSync(); }
  if (now - (G.bhT || 0) > 250) { G.bhT = now; battleHud(); }      // 3.1.0: 남은 적 수 · 위험할 때 화면 가장자리      // 3.1.0: 마을 아래 판의 알림 딱지 (모집권을 쓰고 나오면 숫자가 준다)
  for (id in G.chipEls) {
    c = G.chipEls[id]; u = sim.byId[id];
    if (!u || u.dead) { c.el.classList.add('down'); c.el.classList.remove('danger'); continue; }
    c.el.classList.remove('down');
    var hw = Math.max(0, Math.round(u.hp / u.mhp * 1000) / 10);
    if (hw !== c.hpW) { c.hp.style.width = hw + '%'; if (c.lag) { if (hw > c.hpW) { c.lag.style.transition = 'none'; c.lag.style.width = hw + '%'; } else { c.lag.style.transition = ''; c.lag.style.width = hw + '%'; } } c.hpW = hw; }      // r26: 깎인 만큼 흰 잔상이 0.3초 뒤 따라 줄어든다
    c.mp.style.width = (u.mmp ? u.mp / u.mmp * 100 : 0) + '%'; c.tk.style.width = u.gauge + '%';
    c.el.classList.toggle('low', u.hp < u.mhp * 0.35);
    c.el.classList.toggle('danger', !!(dz && dz[u.y * sim.w + u.x]));      // 예고 칸 안에 서 있다
  }
  if (now - (G.mdT || 0) > 400) { G.mdT = now; var qe = $('#quest'); if (qe && !G.scn && ((qe._gate && nearPoi(qe._gate) !== !!qe._near) || (qe._grow && !!qe._hunt === !!sim.hunt))) updateQuest(); mercDots(); vetDots(); chipRsv(); for (id in G.chipEls) { c = G.chipEls[id]; var ur = ultReady(sim, sim.byId[id]); if (ur !== !!c.ur) { c.ur = ur; c.el.classList.toggle('ultrdy', ur); c.el.setAttribute('aria-description', ur ? '필살기 준비됨' : ''); } } }      // r36: 필살기가 가득한 집      // 목표 줄: 입구 앞에 닿았다 · 떠났다, 자동 사냥을 켰다 · 껐다

  var gs = G.goldShown == null ? sv.gold : G.goldShown;
  if (gs !== sv.gold) { var gd = sv.gold - gs, gel = $('#gold'); gs = Math.abs(gd) < 3 || calm() ? sv.gold : gs + Math.ceil(Math.abs(gd) * 0.35) * (gd > 0 ? 1 : -1); G.goldShown = gs; gel.textContent = fmtN(gs);
    if (gd > 0 && now - (G.tickAt || 0) > 70) { G.tickAt = now; A('coinTick'); }
    if (gd < 0 && !gel.classList.contains('spend')) { gel.classList.add('spend'); setTimeout(function () { gel.classList.remove('spend'); }, 600); } }
  else if (G.goldShown == null) { G.goldShown = sv.gold; $('#gold').textContent = fmtN(sv.gold); }
  var me = sim.byId[G.sel];

  if (G.view) G.view.lowHp = me && !me.dead && (sim.combat || G.scn) && !G.ending ? Math.max(0, Math.min(1, (0.35 - me.hp / me.mhp) / 0.25)) : 0;
  if (me) {
    $('#tick u').style.width = me.gauge + '%'; $('#tickN').textContent = Math.floor(me.gauge);
    var danger = !!(dz && !me.dead && !G.ending && dz[me.y * sim.w + me.x]), fx = fxList(me), sig = '';
    if (danger !== G.dangerOn) { G.dangerOn = danger; $('#info').classList.toggle('danger', danger); }
    for (i = 0; i < fx.length; i++) sig += fx[i][0] + fx[i][2] + '|';
    if (sig !== G.fxSig) { G.fxSig = sig; var fe = $('#infoFx'); if (fe) { var bad = fx.filter(function (f) { return f[0] === 'bad' || f[0] === 'poison' || f[0] === 'slow' || (DS.STATUS && DS.STATUS[f[0]]); }), f0 = bad[0] || fx[0]; fe.innerHTML = f0 ? '<i class="fx-' + f0[0] + '" title="' + esc(fx.map(function (f) { return f[1] + ' ' + f[2]; }).join(', ')) + '">' + f0[3] + (fx.length > 1 ? '<sup>+' + (fx.length - 1) + '</sup>' : '') + '</i>' : ''; fe.setAttribute('aria-label', fx.length ? '효과 ' + fx.length + '개, 누르면 목록' : ''); } }      // r27 ux: 효과는 표 하나(나쁜 것이 먼저) + 개수 — 누르면 전부
    var idle = !!(G.scn && !sim.combat && !sim.hunt && !G.ending && !G.pause && !G.hold && !me.order && !me.dead && sim.units.some(function (x) { return x.side === 'enemy' && !x.dead; }));
    if (!idle) G.idleT = 0; else if (!G.idleT) G.idleT = now;
    if (danger && me.order && me.order.evade) {
      var route = me.order.path;
      putInfo(route && route.length && me.gauge < sim.stepCost(me,route[0]) ? '게이지 대기' : '비키는 중');
    } else if (danger) putInfo('붉은 칸 안이다. 비켜라.');
    else if (now <= infoT) putInfo(infoMsg);
    else if (G.idleT && now - G.idleT > 4000) {      // r8 hud: 앞 무리를 잡고 서 있을 때 — 다음에 무엇을 하면 되는지
      putInfo('남은 적을 누르거나 전체 자동');
      if (!sv.seen.idle) { sv.seen.idle = 1; var bh = $('#bHunt'); bh.classList.add('hint'); setTimeout(function () { bh.classList.remove('hint'); }, 6000); }      // r27 ux: 코치 표시 대신 단추만 반짝인다
    }
    else {
      var ch = sv.chars[me.ch], o = me.order, busy = sim.combat || G.gain.exp;
      var doing = me.casting ? '시전 중' : me.saving && sim.combat ? '기술 준비' : o ? ({ move: '이동 중', attack: '공격 명령', skill: (SK[o.id] ? SK[o.id].name : '') + ' 예약', item: (DS.ITEMS[o.key] ? DS.ITEMS[o.key].name : '아이템') + ' 사용', hold: '자리 지킴', call: '이름을 부르는 중' }[o.t] || '명령') : sim.combat ? (me.auto ? '자동 전투' : '수동 (명령 대기)') : sim.mode === 'zone' && me.gauge < 99 ? '쉬는 중, 게이지가 찬다' : '쉬는 중';
      if (!sv.seen.rest && sim.mode === 'zone' && !sim.combat && !o && !G.hold && me.gauge < 60 && !me.dead) { sv.seen.rest = 1; coach($('#info .tick'), '행동 게이지는 싸울 때나 걸을 때나 같은 빠르기로 찬다. 마을에 들어가면 바로 가득 찬다.', { ms: 6500 }); }      // 2.14.0: 처음 한 번

      if (sim.hunt && me.auto && !me.dead && !me.casting && !o && me.mhp > 0) {
        doing = '체력 ' + Math.ceil(100*me.hp/me.mhp) + '%';
        if (me.rsv && SK[me.rsv]) doing = SK[me.rsv].name + ' 예약';
      }
      putInfo(doing);      // r27 ux: 단·레벨은 위 칩에 있다 — 여기는 지금 하는 일만      // r26: 싸우는 동안 얻는 골드·경험치는 글 대신 날아가는 동전과 위 골드 칸으로 (싸움이 끝나면 한 줄로 모아 보인다)
    }
  }
  if (G.bossId) {
    var b = sim.byId[G.bossId], bel = $('#boss'), alive = b && !b.dead;
    if (!alive && !(G.bossHold > now)) { G.bossId = null; G.bcast = null; bel.hidden = true; bel.classList.remove('casting'); layoutInsets(); }
    else {
      $('.bbar u', bel).style.width = (alive ? Math.max(0, b.hp / b.mhp * 100) : 0) + '%';

      var bc = alive ? G.bcast : null, txt = '', cw = 0;      // 칭호(em)는 그대로 두고, 시전 중인 기술은 오른쪽 칸(.bct)에
      if (bc && bc.tid) { var rem = Math.max(0, bc.dur - (sim.t - bc.t0)); txt = '▶ ' + bc.name + ' ' + rem.toFixed(1) + '초'; cw = rem / bc.dur * 100; }
      else if (bc && now < bc.until) txt = '▶ ' + bc.name;
      else bc = G.bcast = null;
      if (txt !== G.bossTxt) { G.bossTxt = txt; var bct = $('.bct', bel); if (bct) bct.textContent = txt; else $('em', bel).textContent = txt || G.bossTitle || ''; bel.classList.toggle('casting', !!bc); }
      var cb = $('.cbar u', bel); if (cb) cb.style.width = cw + '%';
    }
  }
  if (DS.bossMeter) DS.bossMeter();
  if (DS.sideHud) DS.sideHud(me, !!danger, order);
  DS.lampHud(sim,me,order,now <= infoT || danger);
  updateActs();
}

function bossSay(text, ms) {
  var el = $('#bsay'); if (!el || !text) return;
  el.textContent = text; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, ms || 3000);
}
function bossLore(u, k) { var L = DS.LORE, b = L && L.boss && u && L.boss[u.type]; return b && b[k] ? lineText(b[k]) : ''; }
function bossQuote(u, k) { var t = bossLore(u, k); return !t ? '' : /^[—–-]/.test(t) ? t : '“' + t.replace(/^["“]|["”]$/g, '') + '”'; }
function showBoss(u) {
  var L = DS.LORE, lb = L && L.boss && L.boss[u.type], fl = lb && lb.floors && G.scn && G.scn.pit ? lb.floors[(G.scn.pit - 1) % lb.floors.length] : null;      // 갱도지기는 층마다 이름이 다르다
  G.bossId = u.id; G.bossTitle = bossLore(u, 'title') || u.title || ''; G.bossTxt = null; G.bcast = null; G.bossHold = 0;
  var el = $('#boss'); el.hidden = false; el.classList.remove('casting', 'rage'); if (u.enraged) el.classList.add('rage');
  $('b', el).textContent = fl ? fill(fl) : u.name; $('em', el).textContent = G.bossTitle;
  layoutInsets(); DS.Audio.bgm('boss');
  bossSay(bossQuote(u, 'say'));
}
function huntLabel() {
  var b = $('#bHunt'), track = G.sim && G.sim.warrant && !G.scn;
  if (!b || !G.sim) return;
  var label = track ? '추적 사냥' : '전체 자동';
  if ($('b', b).textContent !== label) $('b', b).textContent = label;
  b.setAttribute('aria-label', (track ? '추적 사냥: ' : G.scn ? '전체 자동 진행: ' : '전체 자동 사냥: ') + (G.sim.hunt ? '켜짐' : '꺼짐'));
}
var shownTrip = null;
function updateQuest() {
  var sv = G.save, el = $('#quest'), z = G.zone, n = DS.nextScn(sv), text = '', guide = null, hero = sv.chars[sv.hero];
  var huntN = 0, retreat = false, menu = null, slots = 0, dest = null, mc = DS.charList(sv).filter(function (c) { return DS.CLASSES[c.cls].master; }).length;
  var hb = huntCur(sv), untrack = false; huntN = hb ? 0 : bountyOpen(sv);
  DS.warrantSync(G.sim, sv, G.scn ? null : hb); huntLabel();
  var quit = false, hall = false, huntGo = false, gz = null, near = false, pin = G.scn || G.stand ? null : pinScn(sv);
  var goScn = null;      // 3.1.0: 안내가 가리키는 시나리오 (마을 아래 판의 「출전」 단추)
  if (G.stand) { text = DS.standQuest ? DS.standQuest(G.stand.std) : '마지막 물결'; quit = !G.stand.fin; }      // 2.8: 물러날 수 없다 (누르면 칼을 내려놓을지 묻는다)
  else if (G.scn && G.scn.pit && G.pitRun) { var pr = G.pitRun, pl = G.sim ? G.sim.cmds().length : 0; text = (pr.rest ? '숨 돌리기, 깬 층 ' + pr.cleared : '갱도 ' + G.scn.pit + '층, 깬 층 ' + pr.cleared) + ', 남은 가주 ' + pl + '명'; quit = !pr.fin; }      // 2.18.1: 물러나기 대신 「그만두기」
  else if (G.scn) { text = (DS.finQuest && DS.finQuest()) || (DS.stemGo(G.scn, sv) ? '목표: ' + DS.stemGo(G.scn, sv) : G.scn.boss ? '목표: ' + DS.BOSSES[G.scn.boss].name + ' 격파' : '목표: 습격을 모두 막아라'); retreat = true; }
  else if (G.goal && G.goal.trip) { guide = G.goal.poi; text = guide.label; }
  else if (hb) {      // 부대 탭 「현상 수배」에서 고른 것: 그 지역까지 길 안내, 닿으면 진행도
    if (z.id !== hb.zone) { text = '수배: ' + hb.title + ', ' + (hb.zoneName || DS.ZONES[hb.zone].name) + ' 쪽'; guide = wayTo(z, hb.zone, function () { return false; }); dest = { zone: hb.zone }; }
    else {

      var prey = DS.ENEMIES[hb.type];
      text = (hb.kind === 'sweep' ? '출몰 · 모든 적' : prey ? (hb.kind === 'elite' ? '정예 ' : '수배 ') + DS.foeLook(hb.type, hb.zone).n : hb.title) +
        (hb.need ? ' ' + (hb.have || 0) + '/' + hb.need : '');
      if (G.sim && G.sim.hunt) untrack = true;
      else if (hb.x != null && hb.y != null) guide = { t: 'spot', x: hb.x, y: hb.y };      // 정예 무리: 그 자리까지 화살표·길 안내
      else if (G.sim) huntGo = true;
    }
  }
  else if (tkStep(sv)) { text = '출전 ' + sv.party.filter(function (id) { return sv.chars[id]; }).length + '/' + (DS.PARTY_MAX || 3) + ' · 동료 모집'; hall = true; }      // 첫 판들: 모집권이 있고 출전이 셋보다 적으면 영웅관부터 (바로 가기 = 영웅관)
  else if (z.town && !G.mercSeen && (slots = emptyHouses(sv)) > 0 && (sv.tickets > 0 || sv.gold >= (DS.recruitPrice ? DS.recruitPrice(sv, 0) : DS.mercCost(DS.heroTier(sv))))) {

    text = '빈 가문 ' + slots + '곳, 영웅관'; guide = z.pois.filter(function (p) { return p.kind === 'merc'; })[0];
  }
  else if (pin) {      // 2.14.0: 지도에서 고른 목표 — 「다음」 대신 그 판으로 안내한다
    text = '목표: ' + pin.id + '. ' + pin.name; goScn = pin;
    if (z.id === pin.zone) { guide = z.pois.filter(function (p) { return p.t === 'gate' && p.ids.indexOf(pin.id) >= 0; })[0]; if (DS.partyL(sv) < recL(pin)) text += ', 권장 ' + lvText(recL(pin)); near = nearPoi(guide); }
    else { var pto = DS.routeExit(z.id, pin.zone); guide = z.pois.filter(function (p) { return p.t === 'exit' && p.to === pto; })[0]; if (guide) text += ', ' + DS.ZONES[pto].name + ' 쪽'; dest = { zone: pin.zone, pick: function (p) { return p.t === 'gate' && p.ids.indexOf(pin.id) >= 0; } }; }
  }
  else if (!n) {      // 엔딩 뒤: 갱도가 남아 있다
    var L = DS.LORE, pz = pitZone();
    text = (L && L.after ? fill(L.after) : '모든 시나리오를 마쳤다') + ', 갱도 ' + (sv.pitBest ? '최고 ' + sv.pitBest + '층' : '1층부터');
    if (pz) { guide = wayTo(z, pz, function (p) { return p.t === 'dungeon'; }); dest = { zone: pz, pick: function (p) { return p.t === 'dungeon'; } }; }
    var eq = DS.egQuest ? DS.egQuest(sv) : null; if (eq) { text = eq; menu = 'party'; guide = null; dest = null; }      // endgame: 다음 세대의 장을 열 수 있다 (누르면 부대 탭)
  }
  else if (n.tier > DS.partyTier(sv)) {

    var ms = DS.charList(sv).filter(function (c) { return DS.CLASSES[c.cls].master || c.L > 70; }).sort(function (a, b) { return b.L - a.L; }), plan = fusePlan(sv);
    if (ms.length && DS.tierOfL(ms[0].L) >= n.tier) { text = DS.charName(ms[0]) + ' ' + lvText(ms[0].L) + ', ' + n.id + '. ' + n.name; menu = 'party'; }
    else if (n.tier >= 9 && ms.length) { text = DS.charName(ms[0]) + ' ' + lvText(ms[0].L) + ' → 9단, ' + n.id + '. ' + n.name; menu = 'party'; }
    else if (plan && plan.st.ok) { text = '합일 준비 끝, 성당으로'; guide = wayTo(z, z.town ? z.id : sv.town, function (p) { return p.t === 'shop' && p.kind === 'church'; }); dest = { zone: z.town ? z.id : sv.town, pick: function (p) { return p.t === 'shop' && p.kind === 'church'; } }; }
    else if (plan) {
      text = '합일: 7단 Lv10 가문 ' + plan.done + '/' + plan.total + ', ' + (plan.low.length ? DS.CLASSES[plan.low[0].ch.cls].name + ' ' + lvText(plan.low[0].L) : '맹세의 깃대가 필요하다');
      menu = 'party'; var ptx = text;

      var pzq = pitZone(), pfl = DS.pitFarm ? DS.pitFarm(sv) : 0, psc = pzq && pfl && !plan.st.miss.length && DS.partyTier(sv) >= 5 ? DS.pit(pfl) : null;      // 2.2.3: 부대 평균에 맞는 가장 깊은 층
      if (psc) { var pk = function (p) { return p.t === 'dungeon'; }; text = '갱도 ' + pfl + '층, 합일 ' + plan.done + '/' + plan.total; menu = null; guide = wayTo(z, pzq, pk); dest = { zone: pzq, pick: pk }; if (!guide) { menu = 'party'; dest = null; text = ptx; } }      // 목적지를 앞에 (390 폭에서 줄 끝의 목적지가 잘려 「어디로」가 안 보였다) — 병과·단 사정은 부대 창에서
    }
    else text = '다음: ' + n.id + '. ' + n.name;      // 2.13.0: 단 제한이 없다 — 권장으로만
  }
  else if ((gz = growPlan(sv, n))) {      // 방금 졌거나 부대 평균이 권장에 못 미친다: 시나리오보다 사냥을 먼저 권한다 (시나리오는 들판의 입구 · 지도에서 그대로 들어간다)
    text = '힘을 기를 때: ' + (z.id === gz.zone ? '여기서 사냥' : DS.ZONES[gz.zone].name) + ', ' + (gz.low ? lvText(gz.rec) + '까지' : '한 레벨 더');      // 390 폭의 두 줄에 들어가게 짧게 (권장 레벨까지 · 졌으면 한 레벨 더)
    if (z.id !== gz.zone) { guide = wayTo(z, gz.zone, function () { return false; }); dest = { zone: gz.zone }; }
    else huntGo = !!(G.sim && !G.sim.hunt);      // 이미 그 들판이면 「자동 사냥」 단추 (켜져 있으면 단추 없음)
  }
  else {
    text = (n.gen ? n.gen + '대째, ' : '') + '다음: ' + n.id + '. ' + n.name;      // endgame: 장 시나리오면 세대를 붙인다
    goScn = n;
    if (z.id === n.zone) { guide = z.pois.filter(function (p) { return p.t === 'gate' && p.ids.indexOf(n.id) >= 0; })[0]; if (DS.partyL(sv) < recL(n)) text += ', 권장 ' + lvText(recL(n)); near = nearPoi(guide); }      // 그 들판에서 권장에 못 미치면 함께 보여 준다 · 입구 바로 앞이면 「길 안내」 대신 「입장」
    else { var to = DS.routeExit(z.id, n.zone); guide = z.pois.filter(function (p) { return p.t === 'exit' && p.to === to; })[0]; if (guide) text += ', ' + DS.ZONES[to].name + ' 쪽'; dest = { zone: n.zone, pick: function (p) { return p.t === 'gate' && p.ids.indexOf(n.id) >= 0; } }; }
  }
  if (menu === 'party' && huntN) text += ', 수배 ' + huntN;      // 합일 준비 구간: 걸려 있는 현상 수배가 있으면 덧붙인다 (누르면 부대 탭 맨 위가 게시판)
  var wp = guide && dest ? warpPlan(dest) : null;      // r4 map: 목적지 쪽에 가 본 지역이 있으면 걷지 않고 바로 (단추 글도 「바로 가기」)
  var qh = '<i class="qm" aria-hidden="true">' + (retreat ? icon('skull', 13) : '<i>!</i>') + '</i><span>' + qSeg(text) + '</span>' + (retreat ? '<b>퇴각' + icon('chev', 12) + '</b>' : quit ? '<b>' + esc(!G.stand ? '그만두기' : (G.stand.x && G.stand.x.quitB) || (DS.STAND_TXT && DS.STAND_TXT.quitB) || '내려놓기') + icon('chev', 12) + '</b>' : hall || wp ? '<b>바로 가기' + icon('chev', 12) + '</b>' : near ? '<b>입장' + icon('chev', 12) + '</b>' : guide ? '<b>길 안내' + icon('chev', 12) + '</b>' : untrack ? '<b>안내 끄기</b>' : huntGo ? '<b>' + (G.sim.warrant ? '추적 사냥' : '자동 사냥') + icon('chev', 12) + '</b>' : menu ? '<b>부대' + icon('chev', 12) + '</b>' : '');      // r26 art: 금빛 마름모 표식 + 리본 + 오른쪽 알약 단추
  shownTrip = guide && G.goal && G.goal.trip && guide === G.goal.poi ? G.goal : null;
  if (shownTrip) qh = '<i class="qm" aria-hidden="true">' + icon('chev', 12) + '</i><span>' + esc(text) + ' <small></small></span><b>안내 끄기</b>';
  if (el._qt !== text) { el._qt = text; el.innerHTML = qh; if (!calm()) { el.classList.remove('qnew'); void el.offsetWidth; el.classList.add('qnew'); } } else if (el.innerHTML !== qh) el.innerHTML = qh;
  el.classList.toggle('tracking', !!(hb && z.id === hb.zone && !G.scn && !shownTrip));
  el._qsText = text; questFit(el);
  if (!el._qsRO && window.ResizeObserver) { el._qsRO = new ResizeObserver(function () { questFit(el); }); el._qsRO.observe(el); }      // 보스 막대가 뜨면 목표 줄이 아래로 내려가 너비가 바뀐다: 그때도 다시 잰다
  el._guide = guide || null; el._retreat = retreat; el._quit = quit; el._menu = menu; el._dest = guide ? dest : null; el._hall = hall; el._hunt = huntGo; el._untrack = untrack; el._near = near; el._grow = !!(gz && z.id === gz.zone); el._gate = !G.scn && guide && guide.t === 'gate' ? guide : null;
  el.classList.toggle('retreat', !!retreat);      // r4 polish: 퇴각 단추는 붉게 구분 (style.css)

  var go = $('#bGo');
  if (go) {
    var act = retreat || quit ? '' : hall ? '영웅관' : near ? '입장' : (wp || guide) && goScn ? '출전' : (wp || guide) && gz ? '사냥터' : wp ? '바로 가기' : guide ? '길 안내' : huntGo ? '자동 사냥' : menu ? '부대' : '';
    var on = townDock() && !!act, sub = goScn && (near || wp || guide) ? goScn.id + '. ' + goScn.name : hall ? (DS.ticketLabel(sv) || '영웅 모집') + (DS.ticketLabel(sv) ? '장' : '') : gz ? DS.ZONES[gz.zone].name + (gz.low ? ', ' + lvText(gz.rec) + '까지' : '') : text.replace(/^(다음|목표|수배): /, '');
    if (go.hidden === on) go.hidden = !on;
    if (on) { var gb = $('b', go), gs = $('small', go); if (gb.textContent !== act) gb.textContent = act; if (gs.textContent !== sub) gs.textContent = sub; go.setAttribute('aria-label', act + ': ' + sub); go.classList.toggle('scn', act === '출전' || act === '입장'); }
    dockMode(townDock());
  }
  DS.watchHud(G.sim);
  el.classList.toggle('stdq', !!(G.stand || (G.scn && G.scn.pit && G.pitRun)));
  G.view.guide = guide ? { x: guide.x, y: guide.t === 'gate' || guide.t === 'dungeon' ? guide.y - 1 : guide.y } : null;
}
DS.updateQuest = updateQuest;

function questFit(el) {
  var qsp = el.firstChild && el.firstChild.nextSibling, qcw = qsp && qsp.clientWidth || 0, text = el._qsText;
  if (!qsp || !qcw || (el._qsT === text && el._qsW === qcw)) return;
  el._qsT = text; el._qsW = qcw; el.classList.remove('qfree');
  var qss = qsp.querySelectorAll ? qsp.querySelectorAll('.qs') : [], qwide = false;
  for (var qi = 0; qi < qss.length; qi++) if (qss[qi].offsetWidth > qcw + 0.5) qwide = true;
  if (qwide) el.classList.add('qfree');
}

function qSeg(t) {
  var a = String(t).split(', '); if (a.length < 2) return esc(t);
  return a.map(function (s, i) { var x = esc(s) + (i < a.length - 1 ? ',' : ''); return s.length <= 16 ? '<i class="qs">' + x + '</i>' : x; }).join(' ');
}

function tkStep(sv) {
  if (DS.ascSolo(sv) || !(sv.tickets > 0) || sv.cleared[2] || sv.lapse || (DS.genNow && DS.genNow(sv) > 1) || (DS.recruitWhy && DS.recruitWhy(sv))) return false;      // 처음 하는 이만 (대가 끊긴 뒤 · 다음 세대는 늘 하던 대로)
  var N = DS.PARTY_MAX || 3, n = sv.party.filter(function (id) { return sv.chars[id]; }).length; if (n >= N) return false;
  var rest = DS.sortieRank ? DS.sortieRank(sv).length - Math.max(0, n - 1) : 0;
  return rest <= 0;
}


function growPlan(sv, n) {
  if (!n || n.gen || n.pit || !DS.ZONES[n.zone] || !DS.ZONES[n.zone].L) return null;
  var pl = DS.partyL(sv), rec = recL(n), lo = G.lostScn, lost = !!(lo && lo.sv === sv && lo.id === n.id && pl <= lo.L);
  if (!(pl < rec || lost)) return null;
  var top = DS.ZONES[n.zone].L[0], best = null, low = null;
  Object.keys(DS.ZONES).forEach(function (id) {
    var Z = DS.ZONES[id]; if (Z.town || !Z.L || Z.L[0] > top || !(sv.visited[id] || id === n.zone)) return;
    if (Z.L[0] <= pl && (!best || Z.L[0] > DS.ZONES[best].L[0])) best = id;
    if (!low || Z.L[0] < DS.ZONES[low].L[0]) low = id;
  });
  var zid = best || low; return zid ? { zone: zid, rec: rec, low: pl < rec } : null;
}
function nearPoi(p) { var me = p && G.sim && G.sim.byId[G.sel]; return !!(me && !G.scn && Math.abs(me.x - p.x) + Math.abs(me.y - p.y) <= 3); }

function bountyAll(sv) { var l = null; if (DS.bountyList) { try { l = DS.bountyList(sv); } catch (x) { l = null; } } return l instanceof Array ? l : []; }
function bountyOpen(sv) { return bountyAll(sv).filter(function (b) { return !b.done; }).length; }
function huntCur(sv) {
  if (!G.hunt) return null;
  var b = bountyAll(sv).filter(function (x) { return x.id === G.hunt.id; })[0];
  if (!b || b.done || !DS.ZONES[b.zone]) { G.hunt = null; return null; }
  return b;
}
DS.huntGo = function (b) {
  if (!b || !DS.ZONES[b.zone]) return;
  if (G.goal && G.goal.trip) endTrip();
  G.hunt = { id: b.id }; G.goal = null; updateQuest();
  var q = $('#quest');
  if (G.zone.id === b.zone) setInfo(G.sim && G.sim.warrant ? DS.warrantSay(G.sim, G.save) : '이곳의 적을 잡으면 된다.', 3000);
  else if (q && q._guide && !G.scn) questGo();
};

function fusePlan(sv) {
  var P = DS.fuseProg(sv); if (!P.can) return null;
  return { name: '합일', st: { ok: P.ok, miss: [] }, total: P.of, done: P.n, low: P.low.slice(0, Math.max(0, P.of - P.ready.length)), crest: P.crest };
}
function emptyHouses(sv) { return DS.bnEmpty ? DS.bnEmpty(sv).length : 0; }      // 2.2.0: 가주가 없고 막사에 같은 병과도 없는 가문
var pitZ;
function pitZone() { if (pitZ === undefined) { pitZ = null; for (var id in DS.ZONES) if ((DS.ZONES[id].gates || []).some(function (g) { return g.dungeon; })) pitZ = id; } return pitZ; }

function wayTo(z, zoneId, pick) {
  if (z.id === zoneId) return z.pois.filter(pick)[0] || null;
  var to = DS.routeExit(z.id, zoneId);
  return z.pois.filter(function (p) { return p.t === 'exit' && p.to === to; })[0] || null;
}

function later(msg, ms) { (G.laterQ = G.laterQ || []).push([msg, ms]); }
function bannerSoon(title, sub, ms) { G.pendBan = [title, sub, ms]; G.banAt = performance.now() + 120; }
function questGo(e) {
  if (shownTrip) { if (G.goal === shownTrip) { A('tap'); endTrip(); } updateQuest(); return; }
  if (e !== 'warp' && e !== 'cont' && performance.now() - (G.warpAt || 0) < 700) return;      // r4 map: 바로 이동 직후의 두 번째 탭은 먹는다 (입구 창이 두 번 뜨지 않게)
  var q = $('#quest');
  if (G.stand) { if (q._quit && !G.ending) { A('tap'); standQuit(); } return; }      // 2.8 마지막 물결
  if (G.scn && G.scn.pit && G.pitRun) { if (q._quit && !G.pitRun.fin && (!G.ending || G.pitRun.rest)) { A('tap'); pitQuit(); } return; }      // 2.18.1 갱도: 숨 돌리는 동안에도 그만둘 수 있다
  if (q._retreat && G.scn && !G.ending) {

    var qb = $('b', q), qr = qb && e && e.detail !== 0 && e.clientX != null ? qb.getBoundingClientRect() : null;
    if (qr && (e.clientX < qr.left - 16 || e.clientX > qr.right + 16 || e.clientY < qr.top - 8 || e.clientY > qr.bottom + 8)) {

      return;
    }
    retreatAsk(null);
    return;
  }
  if (q._menu) { A('tap'); DS.openMenu(q._menu); return; }
  if (q._hall) { if (DS.townBusy && DS.townBusy()) { A('cancel'); toast(DS.townWorkWhy(), 2600); return; } A('tap'); DS.openShop('merc'); if (!G.mercSeen) { G.mercSeen = true; updateQuest(); } return; }      // 모집권 안내: 영웅관 단추와 같은 문지기
  if (q._untrack && G.hunt) {
    A('tap'); G.hunt = null; updateQuest(); setInfo('일반 사냥으로 복귀', 2300); return;
  }
  if (q._hunt) { var bh = $('#bHunt'); if (bh && G.sim && !G.sim.hunt) bh.click(); return; }
  var g = q._guide, me = G.sim.byId[G.sel]; if (!g || !me) return;
  if (q._gate === g && nearPoi(g)) { if (pressed()) { toast('적이 가까이 있다'); return; } openPoi(g); return; }      // 입구 바로 앞: 걷지 않고 연다
  if (pressed()) { toast('적이 가까이 있다'); return; }
  var wp = warpPlan(q._dest), wfight = wp && G.sim && G.sim.combat;      // r4 map: 가 본 지역까지는 바로 옮기고, 그다음은 걸어서 (싸움이 남아 있으면 지금처럼 걷는다)
  if (wfight) wp = null;
  if (wp) { var wr = warpTo(wp.zone, wp.pick, wp.open, !wp.last); if (wr) { A('cancel'); toast(wr, 2800); return; } if (!wp.last) { toast(DS.ZONES[wp.zone].name + '에 도착했다. 여기서부터 걸어간다', 2600); setTimeout(function () { if (!G.hold && !G.scn && G.zone.id === wp.zone) questGo('warp'); }, 500); } return; }

  G.guideExit = g.t === 'exit' ? { zone: G.zone.id, to: g.to } : null;      // r8 hud: 출구로 가는 길 안내는 다음 지역에서도 이어 준다 (구역 입구마다 다시 누르던 것)
  A('ok'); G.goal = { x: g.x, y: g.y, poi: g.t === 'exit' || g.t === 'spot' ? null : g, zone: G.zone.id, tries: 0 };
  G.pendPoi = G.goal.poi; order(me, { t: 'move', x: g.x, y: g.y }); if (e !== 'cont') toast(wfight ? '싸우는 중이라 걸어서 안내한다' : '목표로 간다');      // 저절로 이어 가는 길 안내는 말없이 (한 번짜리 안내를 덮던 것)
}

function downNames() { var sv = G.save; return sv.party.filter(function (id) { return sv.chars[id] && sv.chars[id].down && !sv.chars[id].vac; }).map(function (id) { return DS.charName(sv.chars[id]); }); }
function fellFr(ch, gone) { var sv = G.save, hero = ch.id === sv.hero; return DS.gfr(gone ? gone.g : DS.gradeOfCh(sv, ch), charSpr(ch, 3, 0, gone), { dead: 1, lord: hero, who: gone && gone.id != null ? 'm' + gone.id : hero ? 'c' + ch.id : '', cls: 'l' }); }      // 2.6.0: 쓰러진 이의 초상 — 등급 테는 그대로, 초상만 잿빛
function retreatAsk(fell, goneNm, goneM) {
  var sv = G.save, dn = downNames(), live = G.sim ? G.sim.cmds().length : 0, html;
  if (fell) {
    var nm = goneNm || DS.charName(fell);

    var lwF = fellLW(fell, goneM);
    html = '<div class="result fell fell2"><span class="fellpic">' + fellFr(fell, goneM) + '</span><h2>' + esc(nm) + ' 쓰러짐</h2>' +
      (lwF ? '<q class="felllw">「' + esc(lwF) + '」</q>' : '') +
      '<p><b>' + esc(josa(nm, '이가')) + ' 쓰러졌다.</b> 돌아오지 못한다.</p>' +
      '<p>지금 물러나면 남은 사람은 산다.</p>' + fellHp() +
      '<button class="lnk fellmore" data-fellmore="1" aria-expanded="false">자세히 ▸</button>' +
      '<p class="dim felldet" hidden>' + (goneNm ? '' : '맹주의 죽음은 이 싸움이 끝날 때 정해진다. 이기든 물러나든 돌아오지 못한다. ') + '물러나면 남은 가문 ' + live + '개와 가문원은 살아 돌아가고 얻은 경험치와 골드도 남는다. ' + esc(goneNm ? DS.flagName(fell.cls) + '은 막사에 같은 병과가 있으면 그이가 잇고, 없으면 빈 가문이 된다.' : nm + '의 자리는 후계가 잇는다.') + '</p>' +
      '<button class="btn red wide" id="yesRet">퇴각</button><button class="btn wide" data-close>계속 싸우기</button></div>';
  } else {
    html = '<div class="result"><h2>퇴각할까?</h2><p>얻은 경험치와 골드는 남는다.</p>' +
      (dn.length ? '<p class="dim">쓰러진 ' + esc(dn.join(', ')) + josa(dn[dn.length - 1], '은는').slice(dn[dn.length - 1].length) + ' 돌아오지 못한다. 남은 이들만 물러난다.</p>' : '') +
      '<button class="btn red wide" id="yesRet">퇴각</button><button class="btn wide" data-close>계속 싸우기</button></div>';
  }
  toastOff();
  var o = overlay(html, 'modal center'), yes = $('#yesRet', o);

  if (fell) { yes.disabled = true; setTimeout(function () { if (yes.isConnected) yes.disabled = false; }, 800); }
  yes.addEventListener('click', function () { if (fell && performance.now() - o.born < 800) return; o.close(); doRetreat(); });
  fellMore(o);
  return o;
}

function doRetreat() {
  if (G.ending) return; G.ending = true; DS.Audio.bgm(null); lostMark(); if (G.sim && G.sim.fin && DS.finNote) DS.finNote(G.save, G.sim, 'retreat');
  if (DS.winsMid) try { DS.winsMid(true); } catch (x) { if (DS.DEBUG) throw x; }      // 4.3.0: 누가 쓰러진 뒤의 퇴각은 연승을 끊는다. 아무도 잃지 않은 퇴각은 그대로
  var back = function () { backToField(false); flushPromos(); };
  if (downNames().length && DS.linSettle) { linEnd(false); persist(); var veil = !!(DS.riteVeil && DS.linVacant && DS.linVacant(G.save).length && !(DS.egPassOn && DS.egPassOn(G.save))); if (veil) DS.riteVeil(true, { solid: 1 }); lineageFlush(back, veil); }      // 2.6.0: 맹주를 잃고 물러났으면 의식은 싸움터를 가린 어둑한 장막 위에서 (들판으로 돌아가면 걷힌다)
  else back();
}

function finFall(u, e) {
  var sv = G.save, sim = G.sim, C = sim.fin, T = DS.finText ? DS.finText() : DS.FINAL_TXT || {}; if (e.flee || !C) return;
  var ch = u.role === 'cmd' ? sv.chars[u.ch] : null, nm = ch && u.ch === sv.hero ? DS.charName(ch) : (u.mn || u.name || ''), K = C.catches && C.catches[u.id] || {}, who = T.hands && T.hands[K.who] ? T.hands[K.who].n : '', W = T.caught || {}, fl = function (t) { return String(t || '').replace('{a}', nm).replace('{who}', who); };
  barkDown(u);
  if (u.role !== 'cmd') return;
  A('mourn'); if (G.view && !calm()) G.view.burst(u.x, u.y, ['#fff6d0', '#f6cf57', '#ffffff'], 12, { spd: 26, up: 18, life: 0.8 });
  var left = C.hands(), L = T.left || {}, tail = !sim.cmds().length ? '' : C.adv.first ? '' : left === 1 ? L.one : left === 0 ? L.none : '';
  if (!DS.finStage) toast(fl(K.free ? W.free : W.toast) + (tail ? '. ' + tail : ''), 3400);      // 무대(finalstage.js)가 있으면 그쪽이 말풍선과 함께 알린다
  if (u.id === G.sel) { var nx = sim.cmds()[0]; if (nx) select(nx.id); }
  updateQuest(); if (left === 0 && !C.adv.first) pulseRetreat();
}

function finRose(e) {
  var sim = G.sim, u = sim && sim.byId[e.id], C = sim && sim.fin, T = DS.finText ? DS.finText() : DS.FINAL_TXT || {}; if (!u || !C) return;
  var ch = G.save.chars[u.ch], nm = ch && u.ch === G.save.hero ? DS.charName(ch) : (u.mn || u.name || ''), H = T.hands && T.hands[(C.rope[e.i] || {}).who] || {}, W = T.caught || {}, t = e.left > 0 ? W.rise : W.rise0 || W.rise;
  A('ward'); if (G.view) { G.view.float(u.x, u.y, H.catch ? '「' + H.catch + '」' : '', '#ffe9a8', { dy: -26, life: 2.4 }); if (!calm()) G.view.burst(u.x, u.y, ['#fff6d0', '#f6cf57', '#ffffff'], 16, { spd: 30, up: 20, life: 0.8 }); }
  toast(String(t || (e.left > 0 ? '{a} · 줄 든 이가 일으켜 세웠다. 한 번 더 남았다' : '{a} · 줄 든 이가 일으켜 세웠다. 이번이 마지막이다')).replace('{a}', nm).replace('{who}', H.n || ''), 3400);
}



function cmdFell(u, gone) {
  var sv = G.save, sim = G.sim, ch = sv.chars[u.ch], nm = gone ? (gone.ttl || gone.n || u.name) : ch ? DS.charName(ch) : u.name, key = G.scn ? sim : (G.fightN || 0), first = G.fellKey !== key || G.fellSim !== sim;
  G.fellKey = key; G.fellSim = sim;
  if (!sim.cmds().length || sim.result || G.ending) return;      // 마지막 깃발 유닛이면 곧 전멸 화면이 말한다
  var tail = gone ? '돌아오지 못한다. ' + DS.flagName(ch ? ch.cls : u.cls) + '은 남는다' : '싸움이 끝나면 돌아오지 못한다';
  if (!first || G.quiet || !ch) { toast(nm + ' 쓰러짐. ' + tail + (G.scn ? '. 위의 퇴각으로 물러난다' : ''), 4200); pulseRetreat(); return; }
  closePanels(); A('mourn');
  if (G.scn) { retreatAsk(ch, gone ? nm : null, gone || null).onclose = pulseRetreat; return; }
  var hunt = !!sim.hunt;
  if (hunt) { sim.hunt = false; sv.opt.hunt = false; renderSys(); }
  toastOff();
  var lwF = fellLW(ch, gone);
  var of = overlay('<div class="result fell fell2"><span class="fellpic">' + fellFr(ch, gone || null) + '</span><h2>' + esc(nm) + ' 쓰러짐</h2>' +
    (lwF ? '<q class="felllw">「' + esc(lwF) + '」</q>' : '') +
    '<p><b>' + esc(josa(nm, '이가')) + ' 쓰러졌다.</b> 돌아오지 못한다.</p>' +
    '<p>남은 이들은 적에게서 멀어지면 싸움에서 벗어난다.</p>' +
    '<button class="lnk fellmore" data-fellmore="1" aria-expanded="false">자세히 ▸</button>' +
    '<p class="dim felldet" hidden>' + (hunt ? '자동 사냥을 멈췄다. ' : '') + esc(gone ? DS.flagName(ch.cls) + '은 막사에 같은 병과가 있으면 그이가 잇고, 없으면 빈 가문이 된다.' : '맹주의 죽음은 이 싸움이 끝날 때 정해진다. 그 자리는 후계가 잇는다.') + '</p>' +
    '<button class="btn wide" data-close>확인</button></div>', 'modal center');
  fellMore(of);
}

function fellHp() {
  var sv = G.save, sim = G.sim; if (!sim || !sim.cmds) return '';
  var us = sim.cmds().filter(function (u) { return u.hp > 0 && u.mhp > 0; }); if (!us.length) return '';
  us.sort(function (a, b) { return (b.ch === sv.hero) - (a.ch === sv.hero); });
  var lordLow = false;
  var rows = us.map(function (u) {
    var r = Math.max(0, Math.min(1, u.hp / u.mhp)), lord = u.ch === sv.hero, low = r < 0.3, ch = sv.chars[u.ch], nm = lord && ch ? DS.charName(ch) : (u.name || (ch ? DS.charName(ch) : ''));
    if (lord && low) lordLow = true;
    return '<li class="' + (lord ? 'lord' : '') + (low ? ' low' : '') + '"><b>' + esc(nm) + (lord ? '<small>맹주</small>' : '') + '</b><i class="fhb" aria-hidden="true"><u style="width:' + Math.round(r * 100) + '%"></u></i><span class="num">' + Math.ceil(u.hp) + ' / ' + Math.round(u.mhp) + '</span></li>';
  }).join('');
  return '<ul class="fellhp" aria-label="남은 가주의 체력">' + rows + '</ul>' + (lordLow ? '<div class="felllord" role="alert">맹주가 위태롭다</div>' : '');
}
DS.fellHp = fellHp;

function fellLW(ch, gone) { try { var sv = G.save, P = sv.lin && sv.lin.P, p = !gone && P && ch && ch.pid ? P[ch.pid] : null; return String((gone && gone.lw) || (p && p.lw) || ''); } catch (x) { return ''; } }
function fellMore(o) { var more = $('[data-fellmore]', o); if (more) more.addEventListener('click', function () { var d = $('.felldet', o), on = d.hidden; d.hidden = !on; more.setAttribute('aria-expanded', on ? 'true' : 'false'); more.textContent = on ? '자세히 ▾' : '자세히 ▸'; A('tap'); }); }
function pulseRetreat() { var q = $('#quest'); if (!q || !q._retreat) return; q.classList.remove('pulse'); void q.offsetWidth; q.classList.add('pulse'); clearTimeout(q._pt); q._pt = setTimeout(function () { q.classList.remove('pulse'); }, 5200); }

function cmdLow(u) {
  var sv = G.save, r = u.hp / u.mhp, herb = sv.items.herb || 0, sel = u.id === G.sel, now = performance.now();
  if (r > 0.5) { u.lowInfo = false; return; }
  if (!sv.seen.herb && herb > 0 && sel && r > 0.35) { sv.seen.herb = 1; G.herbHint = now + 7000; setInfo('체력 절반 아래. 약초를 누르면 회복', 4200); coach($('#acts [data-it="herb"]'), '눌러서 회복', { long: '체력 절반 아래. 약초를 누르면 회복' }); return; }
  if (r >= 0.35 || u.lowInfo) return;
  u.lowInfo = true;
  if (herb > 0) G.herbHint = now + 6000;
  var nm = u.name, how = herb > 0 ? (sel ? '약초를 누른다' : '초상화를 눌러 고른 뒤 약초를 누른다') : '약초 없음. 퇴각한다';
  setInfo(nm + ' 위험. ' + how, 3600);
  if (!sv.seen.cdanger && !G.quiet && !G.pitRun) {      // 2.18.1: 갱도의 쓰러짐은 영영이 아니다. 이 안내는 밖에서
    sv.seen.cdanger = 1; softPause(9000);
    var hr = u.ch === sv.hero, cdl = (hr ? '맹주가 쓰러지면 후계가 잇는다.' : '가주는 쓰러지면 돌아오지 못한다.') + ' 잠깐 멈췄다. ' + how + (G.scn ? '. 어려우면 위의 퇴각' : '');      // 2.6: 「대장」 → 맹주 · 가주
    if (herb > 0 && sel) coach($('#acts [data-it="herb"]'), (hr ? '맹주가' : '가주가') + ' 위험하다. 약초!', { long: cdl, ms: 7000 }); else toast(cdl, 9000);
  }
}

function dangerOff() {
  var c = $('.coach'); if (c && c.parentNode) c.parentNode.removeChild(c);
  G.herbHint = 0; setInfo(''); softResume();
  $$('#acts .act.hint').forEach(function (b) { b.classList.toggle('hint', false); });
  if (G.dangerOn) { G.dangerOn = false; var inf = $('#info'); if (inf) inf.classList.toggle('danger', false); }
  if (G.view) G.view.lowHp = 0;
}

function softPause(ms) {
  if (G.quiet || G.pause) return;
  var me = G.sim && G.sim.byId[G.sel];
  if ((G.sim && G.sim.hunt) || (me && me.auto)) return;      // r30: 전체 자동(또는 고른 가문 자동)이면 멈추지 않는다 — 명령을 내릴 일이 없어 6~9초 동안 화면이 굳은 것처럼 보였다 (안내 글은 그대로)
  G.pause = true; G.softUntil = performance.now() + Math.min(ms, 4000); renderSys();      // 길어야 4초
}
function softResume() { if (!G.softUntil) return; var late = performance.now() >= G.softUntil; G.softUntil = 0; if (G.pause) { G.pause = false; renderSys(); } if (!late) toastOff(); }      // 명령을 내려 풀었으면 안내 글도 걷는다

function hurtBy(e, u) {
  var src = e.by ? G.sim.byId[e.by] : null, vu = !src && e.by && G.view.vu[e.by] ? G.view.vu[e.by].u : null, who = src || vu, st = G.stats;
  var k = who ? (who.role === 'boss' ? '보스 ' : '') + who.name : '독, 지형';
  st.hurt = st.hurt || {}; st.hurt[k] = (st.hurt[k] || 0) + e.v; st.hurtAll = (st.hurtAll || 0) + e.v;

  if (G.scn && !G.scn.pit && !G.stand && (u.role === 'cmd' || u.role === 'merc')) {
    var taken = st.taken || (st.taken = {}), threats = st.threats || (st.threats = {});
    taken[e.id] = (taken[e.id] || 0) + e.v;
    threats[k] = (threats[k] || 0) + e.v;
  }
}

DS.vowGo = function (sim, pack, key) {
  if (sim !== G.sim || !sim || !G.zone || G.scn || G.ending || sim.safe) return '들판이 바뀌었다';
  var why=warpWhy(G.zone.id), me=sim.byId[G.sel], now=DS.vowPack(sim);
  if (why || sim.combat) return why || '싸움이 끝나면 갈 수 있다';
  if (!me || me.dead || me.id!==sim.leader || !now.length || now[0]!==pack[0]) return '숙적이 떠났다';
  var v=now[0];
  if (key==='guard') {
    v=now.slice(1).filter(function (a) {return pack.indexOf(a)>0;}).sort(function (a,b) {
      return Math.abs(a.x-me.x)+Math.abs(a.y-me.y)-Math.abs(b.x-me.x)-Math.abs(b.y-me.y);
    })[0];
    if (!v) return '남은 호위가 없다';
  } else if (key!=='mark') return '목표를 다시 고른다';
  var plan=DS.vowPath(sim,me,v);
  if (!plan) return '가는 길이 막혔다';
  if (G.aim) cancelAim();
  G.guideExit=G.pendPoi=G.goal=null;
  order(me,plan);
  G.view.mark={x:v.x,y:v.y,t:0};
  return '';
};

DS.scoutWalk = function (sim, spot, members) {
  if (!sim || sim !== G.sim || sim.mode !== 'zone' || G.scn || G.ending) return '지금은 갈 수 없다';
  var me = sim.byId[G.sel], why = warpWhy(G.zone.id);
  if (why) return why;
  if (sim.combat) return '싸움이 끝나면 갈 수 있다';
  if (!me || me.dead || !sim.inb(spot.x,spot.y)) return '지금은 갈 수 없다';
  var target = members.filter(function (u) { return !u.dead && !u.gone && sim.byId[u.id] === u; })[0];
  if (!target || (target.gp ? !sim.pl || !sim.pl.gp || sim.pl.gp.us.indexOf(target) < 0 :
      !spot.alive || target.grp !== spot.id || sim.groups.indexOf(spot) < 0)) return '이미 사라진 무리다';
  if (target.gp || target.maLord) spot = target;
  if (G.aim) cancelAim();
  G.guideExit = G.pendPoi = null;
  G.goal = { x:spot.x, y:spot.y, zone:G.zone.id, poi:null, tries:0, scout:target.grp };
  order(me,{ t:'move', x:spot.x, y:spot.y });
  G.view.mark = { x:spot.x, y:spot.y, t:0 };
  return '';
};

function endTrip() {
  var g = G.goal, u = g && G.sim && G.sim.byId[g.trip];
  if (u && u.order && u.order.trip) G.sim.setOrder(u.id, null);
  G.goal = null;
}
function tripStep(g, me) {
  order(me, { t:'move', x:g.x, y:g.y, trip:true });
}
DS.placeWalk = function (sim, p) {
  if (!sim || sim !== G.sim || sim.mode !== 'zone' || G.scn || G.ending || G.zone.pois.indexOf(p) < 0 || !p.fp) return '지금은 갈 수 없다';
  var me = sim.byId[G.sel], why = warpWhy(G.zone.id);
  if (why) return why;
  if (sim.combat) return '싸움이 끝나면 갈 수 있다';
  if (!me || me.dead || !DS.wayOpen(sim, G.zone, p)) return '지금은 갈 수 없다';
  if (G.aim) cancelAim();
  G.guideExit = G.pendPoi = null;
  G.goal = { x:p.x, y:p.y, zone:G.zone.id, poi:p, trip:me.id, tries:0 };
  tripStep(G.goal, me);
  updateQuest();
  return '';
};
function tripTick(sim) {
  var g = G.goal, me = sim.byId[G.sel];
  if (g && g.trip) {
    if (!me || me.dead || g.trip !== G.sel || G.ending || G.scn || G.zone.id !== g.zone || !DS.wayOpen(sim, G.zone, g.poi)) endTrip();
    else if (sim.combat || bossAsk()) {
      if (me.order && me.order.trip) sim.setOrder(me.id, null);
    } else if (me.order && !me.order.trip) endTrip();
    else if (!me.order && !G.hold && !G.pause && !G.aim) {
      if (Math.abs(me.x - g.x) + Math.abs(me.y - g.y) <= 1) { endTrip(); openPoi(g.poi); }
      else if (g.tries > 2) { endTrip(); toast('길이 막혔다. 길 안내를 멈춘다'); }
      else tripStep(g, me);
    }
  }
  if (shownTrip !== (G.goal && G.goal.trip ? G.goal : null)) updateQuest();
  if (shownTrip && me) {
    var steps = $('#quest small'), path = me.order && me.order.path;
    var msg = sim.combat ? '전투 중' : G.pause ? '멈춤' : path && path.length ? path.length + '칸' : '';
    if (steps && steps.textContent !== msg) steps.textContent = msg;
  }
}
function resumeGoal() {
  var g = G.goal, me = G.sim && G.sim.byId[G.sel];
  if (!g || g.trip) return;
  if (G.hold && g.poi) { g.waitPanel = true; return; }
  if (!me || me.dead || G.scn || G.ending || g.zone !== G.zone.id) { G.goal = null; return; }
  if (g.scout != null && !G.sim.units.some(function (u) { return u.grp === g.scout && !u.dead && !u.gone && !u.summoned; })) { G.goal = null; return; }
  if (Math.abs(me.x - g.x) + Math.abs(me.y - g.y) <= 1) { G.goal = null; if (g.poi && !G.hold && !(G.sim.combat && pressed())) openPoi(g.poi); return; }      // 싸우다 보니 이미 닿아 있었다: 문을 열어 준다 (전엔 그냥 멈춰 섰다)
  if (me.order && me.order.t === 'move' && me.order.x === g.x && me.order.y === g.y) return;      // 아직 가는 중
  if (++g.tries > 6) { G.goal = null; G.pendPoi = null; toast('길이 막혔다. 길 안내를 멈춘다'); return; }
  G.pendPoi = g.poi; order(me, { t: 'move', x: g.x, y: g.y }); if (performance.now() < (G.laterAt || 0) || (G.laterQ && G.laterQ.length)) setInfo('길 안내를 이어 갑니다', 2400); else toast('길 안내를 잇는다');      // 한 번짜리 안내가 떠 있으면 덮지 않는다
}





function zoneTier(id) { var t = 0; for (var k in DS.ZONES) (DS.ZONES[k].exits || []).forEach(function (e) { if (e.to === id && e.tier) t = Math.max(t, e.tier); }); return t; }
function warpPlaceWhy(id) {      // 4.0.6: 입장 조건 없음 — 어디든 간다 (위험하면 zoneDanger 가 경고)
  var s = G.save, Z = DS.ZONES[id];
  if (!Z || !s) return '갈 수 없는 곳입니다';
  return '';
}

function zoneDanger(id) {
  var s = G.save, Z = DS.ZONES[id]; if (!Z || !s || Z.town) return '';
  var t = zoneTier(id), pt = DS.partyTier(s), pl = DS.partyL ? DS.partyL(s) : 0, rec = Z.L ? (DS.zoneRec ? DS.zoneRec(id)[0] : recOfL(Z.L[0])) : 0, half = Z.L && DS.zoneHalf ? DS.zoneHalf(id) : rec - 3;
  if (t > pt) return '위험: ' + josa(Z.name, '은는') + ' ' + t + '단 지역입니다. 지금 ' + pt + '단';
  if (rec && pl && pl < Math.min(rec, half)) return '위험: ' + Z.name + ' 권장 ' + lvText(rec) + ', 우리 평균 ' + lvText(pl);      // 2.2.3: 센 무리와 반반도 안 되면
  return '';
}
var dangerOk = {};      // 경고를 한 번 본 지역 (이 판 동안). 다시 누르거나 다시 들어가면 간다
function dangerGate(id) {      // true = 이번에는 멈추고 경고만
  var w = zoneDanger(id); if (!w) return false;
  if (dangerOk[id] && performance.now() - dangerOk[id] < 15000) return false;
  dangerOk[id] = performance.now(); A('cancel'); toast(w + '. 한 번 더 하면 들어갑니다' + (DS.sortieNames ? '. 출전: ' + DS.sortieNames(G.save) : ''), 4200); return true;      // 2.2.8: 나가는 셋
}
function warpWhy(id) {      // '' = 지금 바로 갈 수 있다, 글 = 못 가는 까닭
  if (G.ending) return '결과를 다 본 뒤에 간다';
  if (G.scn) return '시나리오 안에서는 갈 수 없다. 끝내거나 물러난 뒤에';
  var duel = skyDuelWhy(); if (duel) return duel;
  if (bossAsk()) return '필드 보스가 앞을 막았다. 맞설지 물러날지 먼저 고른다';      // 2.14.0: 맞설지 묻는 동안에는 지도로 빠져나가지 못한다 (물러나는 값을 건너뛰던 길). 둘레의 무리와 싸우는 중이어도 이 까닭이 먼저다
  var hw = hitWait(); if (hw > 0) return '방금 맞았다. ' + Math.ceil(hw) + '초 뒤에 갈 수 있다';      // 2.18.0: 싸움 중이어도 마지막으로 맞고 3초가 지나면 옮긴다
  return warpPlaceWhy(id);
}

DS.HIT_WAIT = 3;
function hitSeen(sim) { if (sim && sim.hitT != null && sim.hitT !== sim._hitSeen) { sim._hitSeen = sim.hitT; sim._hitAt = performance.now(); } }
function hitWait() {
  var sim = G.sim; if (!sim || sim.mode === 'town' || sim.hitT == null) return 0;
  hitSeen(sim);
  return Math.max(0, DS.HIT_WAIT - (performance.now() - sim._hitAt) / 1000);
}
DS.hitWait = hitWait;
function bossAsk() { var b = G.sim && G.sim.fld && G.sim.fld.boss; return !!(b && b.ask && !b.far && !G.scn); }
DS.bossAsk = bossAsk;
DS.travelHeld = function () { return !!(G.sim && (hitWait() > 0 || bossAsk() || skyDuelWhy())); };      // 지도의 단추를 흐리게 할 때 (작은 지도 · 지도 탭)
function frontOf(z, p) {
  if (!p) return null;
  if (p.t === 'exit') return { x: p.inx, y: p.iny };
  var c = [[p.x, p.y + 1], [p.x - 1, p.y + 1], [p.x + 1, p.y + 1], [p.x, p.y]];
  for (var i = 0; i < c.length; i++) { var x = c[i][0], y = c[i][1]; if (x >= 0 && y >= 0 && x < z.w && y < z.h && DS.COST[DS.TILE_CH[z.rows[y][x]] || 'plain'][0] > 0) return { x: x, y: y }; }
  return null;
}
function movePartyTo(x, y) {      // 같은 지역 안에서 옮기기 (지역을 다시 세우지 않는다 — 몬스터·배너·막간 이야기는 그대로)
  var sim = G.sim; syncVitals();
  sim.units.filter(function (u) { return u.side === 'ally'; }).forEach(function (u) { sim.remove(u); delete G.view.vu[u.id]; });
  placeParty(sim, x, y);
  sim.units.forEach(function (u) { if (u.side === 'ally' && !G.view.vu[u.id]) G.view.vu[u.id] = G.view.mkVu(u, true); });
  sim.ev = sim.ev.filter(function (e) { return e.t !== 'spawn'; });
  G.view.snap = true; G.view.pan = { x: 0, y: 0 }; G.view.aim = null; G.view.mark = null; G.aim = null;
  select(G.sel); renderChips(); renderActs(); updateQuest(); persist();
}


function warpTo(id, pick, open, quiet) {
  var why = warpWhy(id); if (why) return why;
  var z = DS.buildZone(id), p = pick ? z.pois.filter(pick)[0] || null : null, pos = frontOf(z, p), same = G.zone && G.zone.id === id;
  var fl = !pick && quiet == null && !same && G.save.flag && G.save.flag.z === id ? G.save.flag : null;      // 2.14.0 길잡이 깃발: 지도에서 그 들판을 누르면 꽂아 둔 자리로 (한 번 쓰면 사라진다)
  if (fl && !(fl.x >= 0 && fl.y >= 0 && fl.x < z.w && fl.y < z.h)) { fl = null; delete G.save.flag; }      // 들판의 크기가 바뀌어 밖에 놓인 깃발은 버린다
  if (fl) { pos = { x: fl.x, y: fl.y }; delete G.save.flag; }
  if (same && !pos) return '지금 있는 곳입니다';
  G.goal = null; G.pendPoi = null; G.warpAt = performance.now();
  var oc = $('.coach'); if (oc) oc.remove();      // 떠나온 곳의 코치 표시(「마을 위쪽 출구로…」)는 걷는다
  if (same) movePartyTo(pos.x, pos.y); else enterZone(id, null, pos);
  A('ok');
  if (fl) toast(z.name + ', 깃발 자리에 도착했다', 2400);
  else if (!quiet) toast(p && (p.t === 'gate' || p.t === 'dungeon') ? (same ? '' : z.name + ', ') + (p.label || '입구') + ' 앞에 도착했다' : z.name + '에 도착했다', 2400);
  if (p && open) {

    var arrival = G.warpAt, field = G.sim;
    setTimeout(function () {
      if (G.warpAt !== arrival || G.sim !== field || !G.zone || G.zone.id !== id || G.scn || G.ending || G.hold) return;
      if (p.t === 'gate' || !(field && field.combat)) openPoi(p);
    }, 420);
  }
  return '';
}

function zonePath(from, to) {
  if (!DS.ZONES[from] || !DS.ZONES[to]) return null;
  var prev = {}, q = [from]; prev[from] = from;
  while (q.length) {
    var c = q.shift(); if (c === to) break;
    (DS.ZONES[c].exits || []).forEach(function (e) { if (prev[e.to] == null && DS.ZONES[e.to]) { prev[e.to] = c; q.push(e.to); } });
  }
  if (prev[to] == null) return null;
  var path = [to]; while (path[0] !== from) path.unshift(prev[path[0]]);
  return path;
}
function warpPlan(dest) {
  if (!dest || !G.zone || G.scn || G.ending || dest.zone === G.zone.id) return null;
  var path = zonePath(G.zone.id, dest.zone); if (!path) return null;
  for (var k = path.length - 1; k >= 1; k--) if (!warpPlaceWhy(path[k])) {
    if (k === path.length - 1) return { zone: path[k], pick: dest.pick || null, open: !!dest.pick, last: true };
    var nx = path[k + 1]; return { zone: path[k], pick: function (p) { return p.t === 'exit' && p.to === nx; }, open: false, last: false };
  }
  return null;
}
DS.warpTo = warpTo; DS.warpWhy = warpWhy; DS.zoneDanger = zoneDanger; DS.dangerGate = dangerGate; DS.warpPlaceWhy = warpPlaceWhy; DS.zoneTier = zoneTier;


function flushPromos() {
  if (G.promos.length) G.promos = G.promos.filter(promoOk);
  if (!G.promos.length || G.hold > 0) return;
  var cw = G.view && G.view.cerHold ? G.view.cerHold() : 0;      // r16 fx: 전장의 승급 연출이 먼저 — 끝나면 창(·띠)
  if (cw > 0) { if (!G.promoWait) G.promoWait = setTimeout(function () { G.promoWait = 0; flushPromos(); }, cw + 120); return; }
  if (G.sim && G.sim.hunt && !G.scn && !G.ending && G.zone && !G.zone.town) {      // 2.8.0: 자동 사냥 중에는 창으로 멈추지 않는다 — 띠로만 알리고, 자세한 창은 자동 사냥을 끄거나 마을에 들어갈 때
    var fresh = G.promos.filter(function (q) { return !q.told; });
    if (fresh.length) { fresh.forEach(function (q) { q.told = true; });
      var q0 = fresh[fresh.length - 1], c0 = G.save.chars[q0.id];
      var bt = q0.to + '단 승급', bs = (c0 ? DS.charName(c0) : DS.tierName(q0.cls, q0.to)) + (fresh.length > 1 ? ' 외 ' + (fresh.length - 1) + '명' : '') + ', 자동 사냥을 끄면 자세히';      // 3차 ui: banner() 가 이미 esc 한다 (이름의 &·< 가 &amp; 로 두 번 바뀌어 보이던 것)
      if (G.pendBan) later(bt + ', ' + bs, 3200); else banner(bt, bs, 2400); A('promo'); }      // 3차 ui: 같은 싸움 끝의 현상 수배 달성 띠(대기 중)가 120ms 만에 승급 띠를 덮던 것 → 그때는 토스트로
    return;
  }
  var p = G.promos.shift(); DS.showPromo(p, flushPromos);
}

function promoOk(q) {
  var c = q && G.save && G.save.chars[q.id]; if (!c || c.down || c.vac) return false;
  if (q.pid != null && (c.pid || 0) !== q.pid) return false;
  if (q.cls && c.cls !== q.cls) return false;
  return true;
}
DS.flushPromos = flushPromos;
function onEvents(evs) {
  var sim = G.sim, sv = G.save, i, e, u, expDrop, lvl = false;
  for (i = 0; i < evs.length; i++) {
    e = evs[i];
    try {      // r30: 사건 하나의 오류가 같은 프레임의 나머지 사건(승리·패배·죽음)을 삼키지 않게
    if (G.stand && standEv(e)) continue;      // 2.8 마지막 물결: 쓰러짐 · 보상 · 끝은 그 싸움의 손이 먼저
    if (sim && sim.relayKit && (e.t === 'gearfx' || e.t === 'hit')) DS.relayEvent(sim,e);
    if (sim && e.t === 'gearfx' && sim.forgeBook) DS.forgeEvent(sim,e);
    if (sim && sim.fin && DS.finEv && DS.finEv(e)) continue;      // 2.9 마지막 싸움: 막 넘김 · 초 세기 · 새벽 (final.js)
    switch (e.t) {
      case 'reward':
        sv.gold += Math.round(e.gold * DS.BAL.gold); sv.kills++; G.gain.exp += Math.round(e.exp * DS.BAL.exp); G.gain.gold += e.gold;
        if (e.gold > 0 && e.x != null) coinFly(e.x, e.y, e.gold);      // r26: 동전이 골드 칸으로 날아간다
        onDrops(e);
        if (G.hunt && !G.scn) G.huntDirty = true;
        var ups = DS.gainExp(sv, e.exp, e.L), ripe = null;
        if (e.exp > 0) expDrop = e;
        if (ups.length) {
          lvl = true;
          ups.forEach(function (up) {      // r42: 사람마다 — 가주·맹주는 깃발 유닛('c'), 가솔은 제 유닛('m')
            var ch = sv.chars[up.id], cu = up.bear ? sim.byId['c' + up.id] : sim.byId['m' + up.mid];
            if (cu && up.dep) {      // r16 fx: 그 유닛 위에서 — 레벨업은 빛기둥·한 바퀴·「Lv n」, 승급은 금빛 고리·빙글·새 모습·「n단 → m단」 (view.cere: 실제 시간, 겹치면 합치거나 줄 선다)
              var shown = G.view.cere && up.bear ? G.view.cere(cu.id, up.promo ? 'promo' : 'lv', { lv: up.to, from: DS.tierOfL(up.from), to: DS.tierOfL(up.to), sub: up.promo && ch ? DS.tierName(ch.cls, DS.tierOfL(up.to)) : '' }) : false;
              if (!shown) { G.view.float(cu.x, cu.y, up.promo ? DS.tierOfL(up.to) + '단!' : 'LEVEL UP', '#f6cf57', { dy: -10, life: 1.4 }); G.view.burst(cu.x, cu.y, ['#f6cf57', '#fff6d0'], up.bear ? 14 : 8, { up: 40, grav: -10, spd: 14, life: 0.9 }); }
            }
            if (up.promo && up.bear && ch && !up.dep && !up.hero) later((up.who.ttl || up.who.n || DS.charName(ch)) + ', 쉬는 동안 ' + DS.tierOfL(up.to) + '단이 되었다', 3600);      // 2.2.8: 쉬는 가주의 승급 (결과 창에도)
            if (up.promo && up.bear && ch && up.dep) G.promos.push({ id: up.id, from: DS.tierOfL(up.from), to: DS.tierOfL(up.to), cls: ch.cls, pid: ch.pid || 0 });
            if (up.promo && up.dep && DS.tmRankMsg && (up.pg || []).length) later(DS.tmRankMsg({ who: up.who, name: up.who.ttl || up.who.n || (ch ? DS.charName(ch) : ''), t1: DS.tierOfL(up.to), gains: up.pg, flag: up.bear }), 4200);      // r41 temper → r42: 개인 단이 오를 때 성장
            if (up.hero && up.promo && DS.heroUlt && DS.heroUlt(sv) && DS.ULT.vetP) DS.ULT.vetP.forEach(function (q) { if (up.to >= q[0] && up.from < q[0]) { later('맹주의 필살기 「' + SK[DS.heroUlt(sv)].name + '」가 세졌다 (+' + Math.round(q[1] * 100) + '%)', 4200); A('star'); } });      // r42: 맹주의 개인 5단 · 8단
            if (up.hero && DS.vetStars(up.to) > DS.vetStars(up.from) && DS.heroUlt && DS.heroUlt(sv)) later('맹주, ' + DS.STAR_NAME[DS.vetStars(up.to)] + '. 필살기 세기 +' + Math.round(DS.ULT.starP * 100) + '%', 3600);
            if (up.from < DS.FUSE_MIN && up.to >= DS.FUSE_MIN && !up.who.fz && !up.who.dx) ripe = up;      // 2.6.4: 大 가문의 가주는 합일 없이 넘는다
          });
          A('level');
          if (ripe) fuseNews(ripe);
        }
        break;
      case 'heal':

        u = sim.byId[e.id];
        if (G.scn && !G.scn.pit && !G.stand && u && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc')) {
          var healed = G.stats.healed || (G.stats.healed = {});
          healed[e.id] = (healed[e.id] || 0) + e.v;
        }
        break;
      case 'hit':      // 누가 얼마나 때렸나 (엔진이 by 를 실어 줄 때만) · 용병이 위태로우면 한마디
        u = sim.byId[e.id]; if (!u) break;
        if (e.by && u.side === 'enemy') { var hb = statId(e.by); G.stats.dmg[hb] = (G.stats.dmg[hb] || 0) + e.v; }
        else if (u.side === 'ally' && u.role !== 'shade') hurtBy(e, u);      // r8 hud: 누구에게 가장 많이 맞았나 (전멸 화면이 읽는다) · 2.5.0: 그림자가 받은 것은 빼고
        if (u.side === 'ally' && u.role === 'cmd' && G.chipEls[u.id] && !calm()) { var cel = G.chipEls[u.id].el; cel.classList.remove('hit'); void cel.offsetWidth; cel.classList.add('hit'); if (e.crit && u.id === G.sel) haptic(30); }      // r26: 맞은 가문의 칩이 붉게 떨린다
        if (u.side === 'ally' && !u.dead && (u.role === 'cmd' || u.role === 'merc') && u.hp < u.mhp * 0.3 && !u.barkLow) { if (bark(u, 'low')) u.barkLow = true; } else if (u.side === 'ally' && u.hp > u.mhp * 0.6) u.barkLow = false;      // r32 전투 대사
        if (u.side === 'ally' && u.role === 'cmd' && !u.dead) cmdLow(u);
        else if (u.role === 'merc' && !u.dead && u.side === 'ally') {
          if (u.hp > u.mhp * 0.5) { u.lowSaid = false; u.lowInfo = false; }
          else if (u.hp < u.mhp * 0.3) {
            if (!u.lowSaid && mercTalk(u, 'low')) u.lowSaid = true;

            if (!u.lowInfo && u.owner === G.sel) { u.lowInfo = true; var lm = mercOf(u.mid); setInfo((lm && lm.n ? lm.n : u.name) + ' 위험. 치유 기술로 돌본다', 3200); }
          }
        }
        break;
      case 'die':
        u = G.view.vu[e.id] && G.view.vu[e.id].u;
        if (DS.cutinDie) DS.cutinDie(e, sim);      // 2.16.0: 결정타 · 혼자 남았다 컷인 (화면만 — cutin.js)
        if (G.pitRun && G.scn && G.scn.pit) { var pu = u || sim.byId[e.id]; if (pu && pu.side === 'ally' && (pu.role === 'cmd' || pu.role === 'merc')) { pitFall(pu, e); break; } }      // 2.18.1 갱도: 이 판에서만 빠진다 (쓰러짐 · 죽음 장면 · 가계 · 추모 · 가문원 잃기를 모두 건너뛴다)
        if (sim.fin && (u || sim.byId[e.id]) && (u || sim.byId[e.id]).caught) { finFall(u || sim.byId[e.id], e); break; }      // 7.3.0 마지막 싸움: 줄 든 사람이 받아 냈다. 이 싸움에서만 빠진다 (죽음 · 장례 · 가계를 모두 건너뛴다)
        if (u && u.role === 'boss' && e.id === G.bossId && !e.flee) { var lw = bossQuote(u, 'last'); if (lw) { bossSay(lw); G.bossHold = performance.now() + 3000; } }      // 보스의 마지막 한마디
        if (u && u.side === 'ally' && u.role === 'cmd') {      // 4.0: 대장은 미뤄진 죽음(싸움이 끝나면 DS.linSettle → 후계 의식), 든 사람은 그 자리에서 확정 — 따르는 이와 같은 길 (깃발은 아무것도 잃지 않는다)
          var dch = sv.chars[u.ch], gone = null, dsMs = 0, bm0 = null;
          if (dch && u.ch === sv.hero) dch.down = true;
          else if (dch && DS.bearer) { bm0 = DS.bearer(sv, dch); if (bm0) { if (!e.flee) keepLW(u, bm0); gone = bearerFell(u, bm0, true); } }      // r32: 한마디를 먼저 남겨야 추모·가계 기록에 들어간다
          if (dch && (u.ch === sv.hero || gone) && !e.flee) dsMs = deathFx(u, e, gone || bm0, u.flag != null ? !!u.flag : true, gone ? (gone.ttl || gone.n) : DS.charName(dch));
          if (!gone && u.ch !== sv.hero) cmdFell(u, gone);
          else if (dsMs > 0) (function (u0, g0) { setTimeout(function () { if (G.sim === sim) cmdFell(u0, g0); }, G.quiet ? dsMs + 150 : Math.max(1600, dsMs + 700)); })(u, gone);      // 장면이 먼저, 창(쓰러짐 안내)은 그 뒤 · 2.6.0: 줌이 다 풀린 뒤에 (적어도 1.6초)
          else cmdFell(u, gone);
        }
        if (u && u.side === 'enemy' && e.by && !e.flee) bark(sim.byId[e.by], 'kill');      // r32 전투 대사
        if (u && u.side === 'ally' && (u.role === 'merc' || u.role === 'cmd') && !e.flee) barkDown(u);
        if (u && u.side === 'enemy' && e.by) {      // 용병이 쓰러뜨린 적은 그 용병의 공훈
          var ku = sim.byId[e.by], km = ku && ku.role === 'merc' && ku.mid ? mercOf(ku.mid) : ku && ku.role === 'cmd' && ku.side === 'ally' && DS.bearer ? DS.bearer(sv, sv.chars[ku.ch]) : null, kb = statId(e.by);      // 4.0: 든 사람도 처치 공훈 +1 (보스 +6)
          G.stats.kills[kb] = (G.stats.kills[kb] || 0) + 1;
          if (km) {
            var kt0 = DS.mercTitle ? DS.mercTitle(km) || '' : '';
            km.k = (km.k || 0) + 1; DS.meritAdd(km, u.role === 'boss' ? 6 : 1);      // ⑭-4: 잠재력만큼 빨리
            if (u.role === 'boss') km.bk = (km.bk || 0) + 1;      // 보스를 잡은 전공
            if (u.role === 'boss') mercTalk(ku, 'boss', true); else if (Math.random() < 0.3) mercTalk(ku, 'kill');      // 보스를 잡았으면 꼭 한마디
            var kt1 = DS.mercTitle ? DS.mercTitle(km) || '' : '';
            if (kt1 && kt1 !== kt0) { G.view.float(ku.x, ku.y, '「' + kt1 + '」', '#f6cf57', { dy: -24, life: 2.2, delay: 0.4 }); later((km.n || ku.name || '') + '에게 별명이 붙었다. 「' + kt1 + '」', 3600); A('star'); }      // 전공 별명 (QA: 생겨도 알림이 없었다)
          }
        }
        else if (u && u.role === 'merc' && u.mid && !e.flee) {      // 용병은 쓰러지면 영영 잃는다
          var lm0 = mercOf(u.mid), lnk = ''; if (lm0) keepLW(u, lm0);      // r32: 마지막 한마디를 남긴다 if (lm0 && DS.mercTitle) { try { lnk = DS.mercTitle(lm0) || ''; } catch (x) { lnk = ''; } }      // 별명은 잃기 전에 (추모 목록에도 남긴다)
          var mrec = lm0, lost = DS.loseMerc(sv, u.mid);
          if (lost) {
            var dsM = deathFx(u, e, mrec || lost, false, lost.n || u.name);      // r16 fx: 따르는 이의 죽음 장면
            G.lost.push(lost); G.mdT = 0;
            var fat = G.scn ? G.scn.name : G.zone.name, frec = DS.fallenRecord ? DS.fallenRecord(lost, fat) : { n: lost.n, type: lost.type, g: lost.g, x: lost.x || 0, k: lost.k || 0, b: lost.b || 0, at: fat };      // 기획팀의 추모 기록(별명·버릇까지)
            if (lnk && !frec.nk) frec.nk = lnk;
            sv.fallen = DS.fallenTrim((sv.fallen || []).concat([frec]));
            if (!dsM) G.view.float(u.x, u.y, (lost.n || '') + ' 전사', '#ff8a9a', { dy: -20, life: 2, delay: 0.15 });      // 피해 숫자·말버릇과 겹치지 않게 조금 위·한 박자 뒤 G.view.shake = Math.max(G.view.shake, 0.5);
            mourn(lost); mournTalk(u);
            if (DS.linMercDied) { try { G.lineageQ = (G.lineageQ || []).concat(DS.linMercDied(sv, lost, fat)); } catch (x) {} }      // 가계도의 사람(배우자·아이)이면 가족이 슬퍼한다
            if (!sv.seen.mdead) { sv.seen.mdead = 1; setTimeout(function () { coach($('.chip.sel .md') || $('.chip .md'), '가문원은 돌아오지 않는다', { long: '가문원은 쓰러지면 돌아오지 않는다. 많이 다치면 스스로 물러난다.', ms: 5600 }); }, 3200); }
          }
        }
        break;
      case 'leader': select(e.id); break;
      case 'item': case 'fBoss':

        if (G.goal && G.goal.trip && (e.t === 'item' ? e.key === 'smoke' : e.k === 'flee')) endTrip();
        break;
      case 'ult': u = sim.byId[e.id]; if (u) ultFx(u, e.sk); break;      // r32 필살기: 컷인 · 번쩍 · 흔들림 · 소리
      case 'taunt':      // 엔진(2.8): 방패 용병의 도발 — 「도발!」 말풍선은 엔진이 say 로 함께 보낸다. 처음 한 번만 무엇인지 알려 준다
        if (!sv.seen.taunt) { sv.seen.taunt = 1; }      // r27 ux: 도발 코치 표시는 뺐다 (전장 글자 「도발」로 충분)
        break;
      case 'arrive':
        if (e.id === G.sel) {
          var me = sim.byId[G.sel], p = G.pendPoi, g = G.goal, at = function (q) { return me && Math.abs(me.x - q.x) + Math.abs(me.y - q.y) <= 1; };
          if (g && g.trip) { g.tries++; break; }      // 싸움과 창이 모두 끝난 뒤에 한 번만 연다
          if (p && at(p) && G.hold) {
            G.goal = { x: p.x, y: p.y, poi: p, zone: G.zone.id, tries: 0, waitPanel: true }; break;
          }
          if (p && at(p) && pressed()) { G.goal = { x: p.x, y: p.y, poi: p, zone: G.zone.id, tries: 0 }; toast('적이 가까이 있다. 물리치면 들어간다', 2400); break; }      // 문 앞에서 싸움이 붙었다: 끝나면 연다(전엔 잊고 멈춰 섰다)
          if (p) { if (at(p)) { G.goal = g = null; openPoi(p); } else if (!g) G.pendPoi = null; }
          if (g) { if (at(g)) G.goal = null; else if (!sim.combat) setTimeout(function () { if (G.goal === g) resumeGoal(); }, 500); }      // 싸움 중이면 끝난 뒤에 다시 간다
        }
        break;
      case 'blocked':      // 엔진: 이동 명령이 끝내 막혀 포기했다
        if (e.id === G.sel) { G.goal = null; G.pendPoi = null; toast('길이 막혔다. 다른 곳을 눌러 돌아간다', 2800); }
        break;
      case 'aggro': u = sim.byId[e.id]; if (u && u.role === 'boss' && u.obj && !u.fake && G.bossId !== u.id) { showBoss(u); bigCine(u, sim); } break;
      case 'phase': u = sim.byId[e.id]; if (u) { showBoss(u); if (!bigCine(u, sim, '쓰러뜨려도 끝이 아니었다')) banner(u.name, '쓰러뜨려도 끝이 아니었다', 2600); if (G.view && !calm()) G.view.hitStop(0.12); } break;
      case 'bossUlt': u = sim.byId[e.id]; if (u && SK[e.sk]) { bossCut(u, SK[e.sk]); spotBig(u, 1, 1.7); } break;      // 2.3.0 큰 보스의 비기: 보스 컷인
      case 'enrage': u = sim.byId[e.id]; if (u) { vban('rage', u.name + ' 격노', (u.enr && u.enr.say) || '', calm() ? 1100 : 1500); A('phase'); if (u.id === G.bossId) { var bel0 = $('#boss'); if (bel0) bel0.classList.add('rage'); } } break;
      case 'wave':
        if (sim.watch) DS.watchChime(sim,e);
        else if (!(sim.rear && sim.rear.sign>sim.t && $('#r2Hud'))) vban('wave', e.text || '증원!', '', 1400);
        A('warn'); break;
      case 'finRise': finRose(e); break;      // 7.4.0 마지막 싸움: 줄 든 사람이 혼자 온 이를 일으켜 세웠다
      case 'shade': case 'shadeEnd': if (DS.shadeUI) DS.shadeUI.ev(e); break;      // 2.5.0 추모등 (shade.js)
      case 'trio': case 'trioSet': case 'trioReady': case 'trioPhase': case 'trioFinPre': case 'trioFin': case 'trioBeat': case 'trioMark': case 'trioEnd': case 'trioGuard': case 'trioExec': case 'trioSteal': case 'trioSwap': if (DS.trioUI) DS.trioUI.ev(e, sim); break;      // 삼합기 (trio.js)
      case 'say': if (e.id === G.bossId && !(G.bcast && G.bcast.tid)) G.bcast = { name: e.text, until: performance.now() + 1500 }; break;
      case 'cast':
        if (e.id === G.bossId && SK[e.sk]) G.bcast = { tid: e.tid, name: SK[e.sk].name, dur: e.dur, t0: sim.t };
        if (e.side === 'enemy' && !sv.seen.tele) { sv.seen.tele = 1; softPause(6000); var tt0 = e.tiles && e.tiles[0]; coach(tt0 ? { x: tt0[0], y: tt0[1] } : null, '붉은 칸을 피해라', { long: '붉은 칸에 곧 공격이 떨어진다. 비키기를 누르거나 붉지 않은 칸으로 움직인다.', ms: 6000 }); }      // r8 hud: 첫 회만 잠깐 멈춘다 (명령을 내리거나 6초 뒤 다시 흐른다)
        break;
      case 'castEnd': if (G.bcast && G.bcast.tid === e.tid) G.bcast = { name: G.bcast.name, until: performance.now() + 600 }; break;
      case 'win': if (G.scn) onWin(); break;
      case 'lose': onLose(); break;
    }
    } catch (x) { loopErr(x, 'ev:' + e.t); }
  }
  if (expDrop && G.sim === sim) { try { DS.xpHud.reward(G, expDrop); } catch (x) { loopErr(x, 'xp'); } }
  if (G.huntDirty) { G.huntDirty = false; updateQuest(); }
  if (lvl) { refreshUnits(); for (var id in G.chipEls) { var c = G.chipEls[id], ch2 = sv.chars[+id.slice(1)]; if (ch2 && c.L !== ch2.L) { var pro0 = DS.tierOfL(ch2.L) > DS.tierOfL(c.L); c.L = ch2.L; c.lv.innerHTML = DS.tierOfL(ch2.L) + '단 <i>Lv' + DS.lvOfL(ch2.L) + '</i>'; if (c.tr) c.tr.textContent = 'Lv' + DS.lvOfL(ch2.L); if (c.tt) { var tt2 = chipTtl(ch2); if (c.tt.textContent !== tt2) { c.tt.textContent = tt2; chipFit(c.el); }; } if (!calm()) { c.el.classList.remove('lvup', 'promo'); void c.el.offsetWidth; c.el.classList.add('lvup'); if (pro0) c.el.classList.add('promo'); } var nb = $('.cn b', c.el), nn = DS.charName(ch2); if (nb && nb.textContent !== nn) { nb.textContent = nn; nb.parentNode.classList.toggle('long', nn.length >= 7); }; } } if (!G.scn) updateQuest(); renderActs(); }

  if (sim.combat !== G.wasCombat) {
    G.wasCombat = sim.combat;
    if (sim.combat) {
      if (!G.scn && DS.linBattleStart) DS.linBattleStart(sv);
      if (!G.scn) { G.gain = { exp: 0, gold: 0, loot: [] }; DS.Audio.bgm('battle'); G.fightN = (G.fightN || 0) + 1; G.stats.hurt = {}; G.stats.hurtAll = 0; G.bearLost = []; }      // r8 hud: 들판은 싸움마다 「첫 지휘관」·받은 피해를 새로 센다
      setTimeout(function () { if (G.sim === sim && sim.combat) barkAny('start'); }, 1200);      // r32 전투 대사: 싸움이 붙은 직후
      if (!sv.seen.combat) { sv.seen.combat = 1; }      // r27 ux: 첫 싸움의 코치 표시는 둘만 (전체 자동 · 붉은 칸). 틱 설명은 도움말에      // r26: 글 상자 대신 코치 표시      // r8 hud: 세 줄짜리 상자가 첫 싸움의 전장을 덮었다 → 짧게
      else if (G.scn ? !G.scnSaid : Math.random() < 0.35) {      // 싸움이 붙으면 용병 하나가 한마디 (시나리오는 첫 싸움에, 들판은 가끔)
        var ms = sim.units.filter(function (x) { return x.role === 'merc' && !x.dead && x.mid; });
        if (ms.length && mercTalk(ms[Math.floor(Math.random() * ms.length)], 'start')) G.scnSaid = true;
      }
    }
    else if (!G.scn && !G.ending) {
      zoneBgm(G.zone); G.view.tgt = null;
      if (G.gain.exp) setInfo('전투 종료, 경험치 +' + fmtN(G.gain.exp) + ' · +' + fmtN(G.gain.gold) + '골드' + (G.gain.loot && G.gain.loot.length ? ' · 전리품 ' + G.gain.loot.length : ''), 2400);      // r8 hud: 토스트 → 아래 정보 줄 (자동 사냥에서 6초마다 글 상자가 뜨던 것)
      if (G.itemsOpen) { G.itemsOpen = null; }

      if (!sv.seen.autoTip && !sv.cleared[1] && !sv.opt.hunt) autoTip();
      setTimeout(function () { if (!G.scn && !(G.sim && G.sim.combat)) G.gain = { exp: 0, gold: 0, loot: [] }; }, 2500);
      if (G.gain.exp) meritAll(2);
      linEnd(false);      // 필드에서 쓰러진 지휘관도 싸움이 끝나면 숨을 거둔다
      refillMercs(); renderChips(); persist(); flushPromos();
      if ((G.lineageQ && G.lineageQ.length) || (DS.linVacant && DS.linVacant(sv).length) || (DS.funeralDue && DS.funeralDue())) lineageFlush(function () { if (!G.scn && !(G.sim && G.sim.combat)) rebuildParty(); persist(); });
      if (G.goal && !G.goal.trip) setTimeout(resumeGoal, 700);      // 길 안내를 받던 중이었으면 싸움이 끝난 뒤 다시 간다
    }
  }
}


var dropT = 0;
function showDrop(d, x, y, i) {
  if (d && d.kind === 'bounty') {
    var b = G.sim && G.sim.warrant, reply = b && d.id === 'bty' + b.id && DS.warrantNote(b.k, b.t, b.n)[1];
    var line = String(d.line || d.title || d.name || '');

    if (G.pendBan && G.pendBan[0] === '현상 수배 달성') {
      line = G.pendBan[1] + ' · ' + line; reply = reply || G.pendBan.reply;
    }
    bannerSoon('현상 수배 달성', line, reply ? 4200 : 2800);
    if (reply) G.pendBan.reply = reply;
    A('rare'); return;
  }      // 글자는 띄우지 않고 배너로 (같은 자리의 보상 장비 글자와 겹치지 않게)
  var g = Math.max(1, Math.min(5, d.grade || 1)), col = (DS.GRADES[g] || {}).col || '#efe6d0', nm = String(d.name || '') + (d.n > 1 ? ' ×' + d.n : ''), now = performance.now();
  if (G.view.lootFx) { try { G.view.lootFx(x, y, g, { kind: d.kind, id: d.id, i: i }); } catch (e) {} }      // 그래픽팀의 아이콘 튀어오름·빛기둥 (없으면 글자만)
  if (g <= 2) { if (now - dropT < 500) return; dropT = now; G.view.float(x, y, nm, col, { dy: -4, life: 0.9, delay: 0.15, small: true }); return; }      // small: 그래픽팀이 작은 글씨를 지원하면 그때 작아진다
  G.view.float(x, y, nm, col, { dy: -6 - i * 8, life: g >= 4 ? 2.2 : 1.5, big: g >= 4, delay: 0.15 + i * 0.12 });
  G.view.burst(x, y, [col, '#fff6d0'], g >= 4 ? 14 : 6, { up: 30, grav: -12, spd: 12, life: 0.8 });
  lootFly(x, y, d);      // r26: 귀한 것은 그림이 부대(가방) 단추로 날아가고 붉은 점이 남는다
  if (d.kind === 'gear' && g >= 4) { DS.lootCall([d], { delay: 350 }); return; }      // 2.1.1: 귀한 장비는 가운데에 크게 (소리도 거기서)
  A(g >= 4 ? 'rare' : 'star');
}


var lcQ = [], lcCur = null;
function lcInfo(d) { var g = null; try { g = DS.gear(d.id); } catch (x) { g = null; } return g; }
DS.lootCall = function (list, o) {
  (list || []).forEach(function (d) { if (d && d.kind === 'gear' && (d.grade || 0) >= 4 && !d._lc) { d._lc = 1; lcQ.push(d); } });      // _lc: 한 번 보인 것은 다시 띄우지 않는다 (들판에서 주워 결과 창에도 실린 것)
  lcQ.sort(function (a, b) { return (b.grade || 0) - (a.grade || 0); });
  if (!lcCur) setTimeout(lcNext, (o && o.delay) || 0);
};

function lcRays(cv, col) {
  if (!cv || !cv.getContext) return;
  var g = cv.getContext('2d'), R = 256, i, gr;
  g.fillStyle = col; g.globalAlpha = 0.55;
  for (i = 0; i < 20; i++) { g.beginPath(); g.moveTo(R, R); g.arc(R, R, R, i * 0.31416, i * 0.31416 + 0.10472); g.closePath(); g.fill(); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'destination-in';
  gr = g.createRadialGradient(R, R, 0, R, R, R); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.35, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512); g.globalCompositeOperation = 'source-over';
}
function lcNext() {
  if (lcCur) return;

  var film = lcQ.length && $('.ov.reel:not(.ghost)');
  if (film) { film.afterFilm = lcNext; return; }
  var d = lcQ.shift(), host = $('#app'); if (!d || !host) return;
  var g = lcInfo(d), leg = (d.grade || 0) >= 5, col = (DS.gearCol && DS.gearCol(d.grade)) || (leg ? '#f0b64a' : '#b181e6');
  var ic = ''; try { ic = DS.iconHtml ? DS.iconHtml('gear', d.id, { size: 56 }) : ''; } catch (x) { ic = ''; }
  var lore = g && (g.lore || (g.def && g.def.lore)) || '', st = g ? String(g.stat || '') : '';
  var el = document.createElement('div'); el.className = 'lootcall ' + (leg ? 'lg' : 'uq') + (d._letter ? ' letter' : ''); el.setAttribute('role', 'status'); el.style.setProperty('--lc', col);
  el.innerHTML = '<canvas class="lcrays" width="512" height="512" aria-hidden="true"></canvas><div class="lccard"><small class="lctag">' + (leg ? '전설 장비' : '유니크 장비') + (d.sold ? ' · 가방이 가득 차 팔았다' : '') + '</small>' +
    '<span class="lcic">' + ic + '</span><b class="lcnm">' + esc(String((g && g.short) || d.name || '')) + '</b>' +
    (g && g.name && g.short && g.name !== g.short ? '<em class="lcsuf">' + esc(g.name.slice(g.short.length).trim()) + '</em>' : '') +
    (st ? '<span class="lcst">' + esc(st) + '</span>' : '') + (lore ? '<q class="lclore">' + esc(lore) + '</q>' : '') + '<small class="lcok">눌러서 닫기</small></div>';
  if (d._letter) {
    el.querySelector('.lcok').insertAdjacentHTML('beforebegin', '<div class="btReply"><small>' + esc(d._letter.line) + '</small>' + esc(d._letter.reply) + '</div>');
  }
  try { lcRays(el.querySelector('.lcrays'), col); } catch (x2) {}
  host.appendChild(el);
  var cm = calm(), done = false;
  var close = function () { if (done) return; done = true; clearTimeout(t); el.classList.add('out'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); lcCur = null; lcNext(); }, 260); };
  el.addEventListener('click', function (ev) { ev.stopPropagation(); close(); });
  var t = setTimeout(close, leg ? 4600 : 3400);
  lcCur = { d: d, el: el, close: close };
  A(leg ? 'legend' : 'rare'); if (DS.Audio && DS.Audio.duck) DS.Audio.duck(leg ? 8 : 5, leg ? 2200 : 1400);
  if (G.view && !cm) { G.view.flashA = Math.max(G.view.flashA || 0, leg ? 0.22 : 0.1); if (leg) G.view.shake = Math.max(G.view.shake || 0, 0.35); }
  try { if (leg && navigator.vibrate && !cm) navigator.vibrate([40, 60, 90]); } catch (x) {}
}
DS.lootCallClear = function () { lcQ.length = 0; if (lcCur) lcCur.close(); };
function lootFly(x, y, d) {
  var bm = $('#bMenu'), cv = $('#cv'), host = $('#s-game'); if (!bm || !cv || !host || !G.view) return;
  bm.classList.add('newdot'); G.bagNew = true;
  if (calm() || host.hidden || (G.view.onScreen && !G.view.onScreen(x, y))) return;
  var ic = ''; try { ic = DS.iconHtml ? DS.iconHtml(d && d.kind === 'item' ? 'item' : 'gear', d && d.id, { size: 24 }) : ''; } catch (e) { ic = ''; }
  if (!ic) return;
  var s = G.view.screenOf(x, y), cr = cv.getBoundingClientRect(), br = bm.getBoundingClientRect(), hr = host.getBoundingClientRect();
  var el = document.createElement('i'); el.className = 'coinfly loot'; el.innerHTML = '<i class="cf">' + ic + '</i>';
  el.style.cssText = '--x0:' + Math.round(cr.left - hr.left + s.x - 12) + 'px;--y0:' + Math.round(cr.top - hr.top + s.y - 20) + 'px;--x1:' + Math.round(br.left - hr.left + br.width / 2 - 12) + 'px;--y1:' + Math.round(br.top - hr.top + br.height / 2 - 12) + 'px;--d:.7s;animation-delay:.35s';
  el.firstChild.style.animationDelay = '.35s'; host.appendChild(el);
  var fin = function () { if (!el.parentNode) return; el.parentNode.removeChild(el); bm.classList.remove('jr'); void bm.offsetWidth; bm.classList.add('jr'); };
  el.addEventListener('animationend', function (ev) { if (ev.target === el) fin(); }); setTimeout(fin, 1400);
}
function onDrops(e) {
  var sv = G.save, drops = null;
  if (G.scn && e && !e.scn) e.scn = 1;      // 2.1.1: 시나리오 싸움에서는 장비가 떨어지지 않는다 (승리 보상에서 한 번)
  if (DS.rollDrop) { try { drops = DS.rollDrop(sv, e); } catch (x) { drops = null; } }
  if (drops && drops.length) {
    G.gain.loot = G.gain.loot || [];
    var k = 0, card = null, before = G.pendBan;
    drops.forEach(function (d) {
      if (!d) return;
      G.gain.loot.push(d); showDrop(d, e.x, e.y, d.kind === 'bounty' ? 0 : k++);
      if (d._lc && (!card || d.grade > card.grade)) card = d;
    });

    if (card && G.pendBan && G.pendBan !== before && G.pendBan.reply) {
      card._letter = { line: G.pendBan[1], reply: G.pendBan.reply };
      G.pendBan = null;
    }
  }
}

function zoneBgm(z) {
  var a = DS.Audio, t = null;
  if (G.mournOn && z && z.town && !G.scn) { a.bgm('mourn'); return; }      // 2.6 애도: 전멸 뒤 성당 앞을 떠날 때까지는 애도 곡 (mournTick 이 푼다)
  G.mournOn = false;
  if (a.zoneTrack) { try { t = a.zoneTrack(z); } catch (x) { t = null; } }
  a.bgm(typeof t === 'string' && t ? t : z.town ? 'town' : 'map');
}

function mournTick(now) {
  if (!G.mournOn || now - (G.mournT || 0) < 400) return; G.mournT = now;
  if (G.ending || $('.ov', root()) || (DS.cineBusy && DS.cineBusy())) return;
  var z = G.zone, me = G.sim && G.sim.byId[G.sel], cp = z && z.town ? churchPos(z.id) : null;
  if (G.scn || !z || !z.town || !cp || !me || Math.abs(me.x - cp.x) + Math.abs(me.y - cp.y) > 4) { G.mournOn = false; if (z && !G.scn) zoneBgm(z); }
}
DS.mournBgm = function (on) { G.mournOn = !!on; if (on) DS.Audio.bgm('mourn'); else if (G.zone && !G.scn) zoneBgm(G.zone); };
function mercOf(mid) { var ms = G.save.mercs; for (var i = 0; i < ms.length; i++) if (ms[i].id === mid) return ms[i]; return null; }

function statId(id) { var u = G.sim.byId[id]; return u && u.role === 'summon' && u.owner ? u.owner : id; }

var sayT = 0;
function mercTalk(u, when, force, delay) {
  if (!DS.mercSay || !u || u.dead || !u.mid || !G.view) return false;
  if (!force && G.view.casting && G.view.casting()) return false;      // r8 gfx: 화면 안에 적 예고가 떠 있는 동안은 잡담을 미룬다 — 그 순간엔 예고만 보이게
  var now = performance.now(); if (!force && now - sayT < 4000) return false;
  var m = mercOf(u.mid), t = null; if (!m) return false;
  try { t = DS.mercSay(m, when); } catch (x) { t = null; }
  if (!t) return false;
  sayT = now; G.view.float(u.x, u.y, String(t), (DS.GRADES[m.g] || {}).col || '#fff3c4', { dy: -16, life: 2.2, delay: delay || 0 });
  return true;
}
DS.mercTalk = function (u, when) { return mercTalk(u, when, true); };      // 시험용: 그 사람의 성격 한마디를 지금 띄운다 (tools/t_text.js)

function mournTalk(dead) {
  setTimeout(function () {
    var sim = G.sim, ms = sim ? sim.units.filter(function (x) { return x.role === 'merc' && !x.dead && x.mid; }) : [];
    ms.sort(function (a, b) { return (a.owner === dead.owner ? 0 : 1) - (b.owner === dead.owner ? 0 : 1); });
    if (ms.length) mercTalk(ms[0], 'mourn', true);
  }, 900);
}


var barkT = 0, barkGap = 7000;
function barkHouse(u) {
  var sv = G.save, B = DS.BARKS || {}, ch = u.role === 'merc' || u.role === 'summon' ? (G.sim.byId[u.owner] ? sv.chars[G.sim.byId[u.owner].ch] : null) : sv.chars[u.ch];
  if (!ch) return null;
  var nm = ch.id === sv.hero ? (sv.lin && sv.lin.sur) || '' : (DS.LIN_HOUSE && DS.LIN_HOUSE[ch.cls]) || '';
  return B[nm] || (ch.id === sv.hero ? B._lord : null) || B._lord;
}
function barkOk(u) {
  if (!u || u.dead || u.side !== 'ally' || !(u.role === 'cmd' || u.role === 'merc') || !G.view || !G.view.bark) return false;
  var sel = G.sim.byId[G.sel];
  if (sel && sel !== u && Math.abs(u.x - sel.x) <= 2 && u.y >= sel.y && u.y - sel.y <= 2) return false;
  return G.view.onScreen(u.x, u.y);
}
function bark(u, when, force, line) {
  var sv = G.save; if (!sv || (sv.opt && sv.opt.bark === false) || !G.sim) return false;
  if (!u || (u.id === G.sel && when !== 'win' && when !== 'skill')) return false;
  if (!barkOk(u)) return false;      // force 는 확률만 건너뛴다 (자리 규칙은 그대로)
  var now = performance.now(); if (now - barkT < barkGap || now - sayT < 2000) return false;
  if (G.view.dz || (G.view.casting && G.view.casting())) return false;      // 죽음 장면·적 예고가 먼저
  if (!force && !(Math.random() < ((DS.BARK_P || {})[when] == null ? 0.3 : DS.BARK_P[when]))) return false;
  var H = barkHouse(u), L = line ? [line] : H && H[when]; if (!L || !L.length) return false;
  barkT = now; barkGap = 6000 + Math.random() * 4000;
  G.view.bark(u.id, L[Math.floor(Math.random() * L.length)], 2.1);
  return true;
}
function barkAny(when, force) {
  if (!G.sim) return false;
  var us = G.sim.units.filter(function (x) { return x.side === 'ally' && !x.dead && (x.role === 'cmd' || x.role === 'merc') && x.id !== G.sel && barkOk(x); });
  if (!us.length) return false;
  return bark(us[Math.floor(Math.random() * us.length)], when, force);
}
function barkDown(dead) {
  setTimeout(function () {
    var sim = G.sim; if (!sim) return;
    var own = dead.role === 'merc' ? dead.owner : dead.id;
    var us = sim.units.filter(function (x) { return x.side === 'ally' && !x.dead && x.id !== dead.id && (x.owner === own || x.id === own) && barkOk(x) && x.id !== G.sel; });
    if (us.length) bark(us[Math.floor(Math.random() * us.length)], 'down');
  }, 2600);
}
DS.bark = bark;



function spotBig(u, want, dur) {
  var V = G.view, now = performance.now(); if (!V || !V.spotSet || (G.save && G.save.opt && G.save.opt.cine === 'off')) return;
  if (now - (G.spotT || 0) < 4000) return;
  if (V.spotSet({ id: u.id, dur: dur || 1.5, want: want || 1 })) G.spotT = now;
}
function ultFx(u, sk) {
  var S = SK[sk]; if (!S || !G.view) return;
  var now = performance.now(), own = u.role === 'cmd' ? u.id : u.owner, mine = own === G.sel, big = !u.shade && u.side === 'ally' && (u.role === 'cmd' || mine || now - (G.ultCutT || 0) > 7000);
  if (!G.view.onScreen(u.x, u.y) && !mine && u.role !== 'cmd') return;
  A('ult');
  var asc = !u.shade && !!(S.asc && S.ult && DS.ascUltShow);
  if (asc) { G.ultCutT = now; ultCut(u, S); DS.ascUltShow(u, sk); }
  else if (big && now - (G.ultCutT || 0) > 1400) { G.ultCutT = now; ultCut(u, S); spotBig(u, S.grand ? 1.15 : 1.08, 1.5); }
  else G.view.float(u.x, u.y, S.name, '#f6cf57', { dy: -20, life: 1.3, call: true });
  if (!calm() && !asc) { var gx = S.grand ? 1.5 : 1; G.view.flashA = Math.max(G.view.flashA || 0, (big ? 0.06 : 0.04) * gx); G.view.shake = Math.max(G.view.shake || 0, (big ? 0.16 : 0.1) * gx); if (big && G.view.hitStop) G.view.hitStop(0.05); }      // 2.2.9: 윗길 필살기는 조금 더 세게      // r38: 번쩍임·흔들림은 가볍게, 멈춤은 50ms — 기술 그림이 그대로 보이게
  if (u.side === 'ally') setTimeout(function () { if (G.sim && G.sim.byId[u.id] && !u.dead) bark(u, 'skill'); }, 950);
}


function bigCine(u, sim, sub) {
  if (!u || !(u.fw > 1 || u.fh > 1) || (G.quiet && !DS.bigCineForce) || (DS.cineMode && DS.cineMode() === 'off')) return false;
  var seen = sim.bigSeen || (sim.bigSeen = {}); if (seen[u.type]) return false; seen[u.type] = 1;
  var pic = u.sky && DS.skyArt ? DS.skyArt.portrait(u) : DS.bigPortrait ? DS.bigPortrait(u.type, u.fw, u.fh, 3) : null, por = [];
  if (pic) { try { por.push('<img class="cbimg" alt="" src="' + pic.toDataURL() + '" style="--bw:' + u.fw + ';--bh:' + u.fh + '">'); } catch (x) {} }
  var sz = u.fw + '×' + u.fh + ' 칸';
  DS.cine({ k: 'boss', title: u.name, sub: sub || bossLore(u, 'title') || u.title || '', say: bossQuote(u, 'say'), note: '큰 몸 · ' + sz + (u.enr ? ' · 체력이 ' + Math.round(u.enr.th * 100) + '% 아래면 격노' : ''), por: por, fc: '#ff4d6d' }, function () {});
  return true;
}
DS.bigCine = bigCine;
DS.showBoss = function (u) { if (u) showBoss(u); };      // 2.9 마지막 싸움 (final.js): 막이 바뀌면 보스 막대도

function bossCut(u, S) {
  var sg = $('#s-game'); if (!sg || !G.view) return;
  A('ult'); if (!calm() && G.view.hitStop) G.view.hitStop(0.06);
  var el = $('#ultcut'); if (!el) { el = document.createElement('div'); el.id = 'ultcut'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  var sv = G.save, spd = DS.spdOf ? DS.spdOf(sv.opt && sv.opt.speed) : 1, lite = DS.fxLite && DS.fxLite(), ud = Math.round((spd >= 2 ? 700 : spd >= 1.5 ? 820 : 980) * (lite ? 0.75 : 1));
  el.style.setProperty('--fc', '#ff4d6d'); el.style.setProperty('--ud', ud + 'ms'); el.dataset.k = 'boss';
  el.innerHTML = '<div class="ucb"><i class="ucl"></i><span class="ucp"></span><span class="uct"><small>' + esc(u.name || '') + '</small><span class="ucn"><i>비기</i><b>' + esc(S.name) + '</b></span></span></div>';
  try { var pic = u.sky && DS.skyArt ? DS.skyArt.portrait(u) : DS.bigPortrait ? DS.bigPortrait(u.type, u.fw || 1, u.fh || 1, 1) : null; if (pic) { var c2 = document.createElement('canvas'), Wc = 96; c2.width = Wc; c2.height = Wc; var g = c2.getContext('2d'), k = Math.min(Wc / pic.width, Wc / pic.height) * 1.25; g.imageSmoothingEnabled = true; g.drawImage(pic, (Wc - pic.width * k) / 2, Wc - pic.height * k * 0.92, pic.width * k, pic.height * k); $('.ucp', el).appendChild(c2); } } catch (x) {}
  var tp = $('#top'), sgr = sg.getBoundingClientRect(); if (tp) { var tr = tp.getBoundingClientRect(); el.style.top = Math.max(4, Math.round(tr.bottom - sgr.top + 4)) + 'px'; }
  el.classList.remove('on', 'calm', 'grand', 'boss', 'lite', 'asc'); void el.offsetWidth; if (calm()) el.classList.add('calm'); if (lite) el.classList.add('lite'); el.classList.add('boss', 'on');
  clearTimeout(G.ultCutTm); G.ultCutTm = setTimeout(function () { el.classList.remove('on'); }, ud + 30); G.ultCutT = performance.now();
  if (u.id === G.bossId) G.bcast = { name: S.name, until: performance.now() + 2600 };
}
DS.bossCut = bossCut;
function ultCut(u, S) {
  var sg = $('#s-game'); if (!sg) return;
  var el = $('#ultcut'); if (!el) { el = document.createElement('div'); el.id = 'ultcut'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  var sv = G.save, ch = u.role === 'cmd' ? sv.chars[u.ch] : (G.sim.byId[u.owner] ? sv.chars[G.sim.byId[u.owner].ch] : null);
  var troop = ch && DS.CLASSES[ch.cls];
  var fc = ch ? (DS.FLAG[ch.cls] || '#c9a96a') : '#c9a96a', who = u.mn || u.name || '';
  var grand = !!(S.grand || (u.tier >= 8 && u.role === 'cmd'));      // 2.2.9: 8단 위 — 금 테 · 긴 이름 띠 · 더 큰 빛 (빠른 배속이면 그만큼 짧게)
  var spd = DS.spdOf ? DS.spdOf(sv.opt && sv.opt.speed) : 1, ud = Math.round((spd >= 2 ? 620 : spd >= 1.5 ? 720 : 850) * (grand ? 1.18 : 1));      // 2.2.5: 빠른 배속이면 더 짧게 (싸움은 멈추지 않는다)
  var job = DS.ascUltJob(S), tn = grand && ch && !job ? u.tier + '단 ' + DS.tierName(ch.cls, u.tier, ch.tk) : '';
  var title = job ? '11단 ' + job : [tn, troop && troop.name, who].filter(Boolean).join(' · ');
  if (job) ud = Math.max(1100, Math.round(ud * 1.45));
  el.style.setProperty('--fc', fc); el.style.setProperty('--ud', ud + 'ms'); el.dataset.k = DS.ultCls ? DS.ultCls(S, u) : '';
  el.innerHTML = '<div class="ucb"><i class="ucl"></i>' + (grand ? '<i class="ucg"></i>' : '') + '<span class="ucp"></span><span class="uct"><small>' + esc(title) + '</small><span class="ucn' + (S.weaponUlt ? ' weapon' : '') + '">' + (job || S.weaponUlt ? '' : '<i>' + (grand ? '오의' : '필살') + '</i>') + '<b>' + esc(S.name) + '</b></span></span>' + (S.ic && DS.ICONS.indexOf('sk_' + S.ic) >= 0 ? '<span class="uci">' + DS.icon('sk_' + S.ic, 30) + '</span>' : '') + '</div>';      // 2.2.6: 오른쪽 끝에 그 필살기의 그림      // 2.2.5: 위 막대 아래의 넓은 띠 — 큰 초상 · 병과와 이름 · 기술 이름 · 속도선
  try {
    var sp = DS.unitSprite(u), cv = DS.spriteCanvas(sp[0], sp[1], { hd: 1 }), c2 = document.createElement('canvas'), W = 72;
    c2.width = W; c2.height = W; var g = c2.getContext('2d'); g.imageSmoothingEnabled = false; var hh = W * cv.height / cv.width; g.drawImage(cv, 0, 0, cv.width, cv.height, 0, W - hh, W, hh);
    $('.ucp', el).appendChild(c2);
  } catch (x) {}
  var tp = $('#top'), sgr = sg.getBoundingClientRect(); if (tp) { var tr = tp.getBoundingClientRect(); el.style.top = Math.max(4, Math.round(tr.bottom - sgr.top + 4)) + 'px'; }      // r38: 위 막대 바로 아래에 붙는다 (전장 가운데를 가리지 않는다) · 2.2.5: 좌우 끝까지
  el.classList.remove('on', 'calm', 'grand', 'boss', 'lite'); el.classList.toggle('asc', !!job); void el.offsetWidth; if (calm()) el.classList.add('calm'); if (grand) el.classList.add('grand'); el.classList.add('on');
  clearTimeout(G.ultCutTm); G.ultCutTm = setTimeout(function () { el.classList.remove('on'); }, ud + 30);
}
DS.ultCut = ultCut;

function fuseNews(up) {
  var sv = G.save, P = DS.fuseProg(sv); if (!P.can) return;
  var nm = up && up.who ? (up.hero ? DS.charName(sv.chars[sv.hero]) : (up.who.ttl || up.who.n || '')) : '';
  if (P.ok) banner('합일 준비 끝', '성당에서 서로 다른 가문의 가주 셋을 고른다', 3400);
  else banner((nm ? nm + ', ' : '') + '7단 Lv10', '합일: 7단 Lv10 가주 ' + P.n + '/' + P.of + (sv.crest ? '' : ', 맹세의 깃대는 아직'), 2800);
  if (!G.scn) updateQuest();
}


function dieAge(u, rec) { var age = ''; try { var dr = DS.unitDress ? DS.unitDress(u) : null; age = dr && dr.g || ''; } catch (x) { age = ''; } if (!age && rec && rec.eld) age = 'elder'; return age; }
function keepLW(u, rec) {
  if (rec && rec.lw) return rec.lw;
  var lw = ''; try { var ck = rec && rec.cast; lw = ck && DS.CAST_LAST && DS.CAST_LAST[ck] || ''; } catch (x) { lw = ''; }      // r24: 아홉(그 집을 이은 이도)의 마지막 한마디
  if (!lw && DS.wiLW) { try { lw = DS.wiLW(u, rec) || ''; } catch (x) { lw = ''; } }      // 2.17.0 위인의 마지막 말
  if (!lw) { try { lw = lastWords(u, rec, dieAge(u, rec)); } catch (x) { lw = ''; } }      // r30: 그 밖의 모두 — 성격·가족·가문에 맞춘 한마디
  lw = Array.from(String(lw || '')).slice(0, 24).join('');
  try {
    var sv = G.save, ch = u.role === 'cmd' ? sv.chars[u.ch] : null;
    if (ch && ch.id === sv.hero) { var P = sv.lin && sv.lin.P, p = P && ch.pid ? P[ch.pid] : null; if (p && lw) p.lw = lw; }
    else if (rec && rec.type && lw) rec.lw = lw;
  } catch (x) {}
  return lw;
}
function deathFx(u, e, rec, flag, name) {
  var lw = keepLW(u, rec);
  if (!G.view || !G.view.deathScene) return 0;
  var age = dieAge(u, rec), light = false;
  try { var pk = rec && DS.mercPersona ? DS.mercPersona(rec).key : ''; light = pk === 'chatty' || pk === 'brag'; } catch (x) { light = false; }
  return G.view.deathScene(u.id, { by: e.by, name: name || u.name, flag: !!flag && u.role === 'cmd', flagCol: u.flagCol, age: age, light: light, last: lw });
}


function lastWords(u, rec, age) {
  var sv = G.save, W = DS.LAST_WORDS || {}, ch = u.role === 'cmd' ? sv.chars[u.ch] : null, hero = !!(ch && ch.id === sv.hero), P = sv.lin && sv.lin.P, p = null, seed = 0, i;
  if (hero) p = P && ch.pid ? P[ch.pid] : null; else if (rec && rec.pid && P) p = P[rec.pid];
  var nm = String((rec && (rec.n || rec.id)) || (ch && ch.id) || u.id); for (i = 0; i < nm.length; i++) seed = (seed * 31 + nm.charCodeAt(i)) >>> 0;
  seed = (seed + ((G.sim && G.sim.seed) || 0) + (G.fightN || 0) * 7) >>> 0;
  var pick = function (a) { return a && a.length ? a[seed % a.length] : ''; };
  var short = function (n) { n = String(n || ''); return n && Array.from(n).length <= 4 ? n : ''; };
  var fill = function (t, o) { return t.replace(/\{(\w+)\}\{(을를|이가|은는)\}/g, function (m0, k) { return josa(o[k] || '', m0.slice(k.length + 3, -1)); }).replace(/\{(\w+)\}/g, function (m0, k) { return o[k] || ''; }); };
  var ok = function (t) { return t && Array.from(t).length <= 18 ? t : ''; };
  var cand = [];
  if (age === 'child') return pick(W.young);
  if (p) {
    var live = function (q) { return q && (q.st === 'live' || q.st === 'young'); };
    var kids = DS.linKids ? DS.linKids(sv, p.id).filter(live) : [], sp = p.sp && P[p.sp] && live(P[p.sp]) ? P[p.sp] : null;
    if (kids.length) { var kn = short(kids[seed % kids.length].n); cand.push(kn && seed % 3 ? ok(fill(pick(W.kidN), { k: kn })) : '', pick(W.kid)); }
    else if (sp) { var sn = short(sp.n); cand.push(sn && seed % 3 ? ok(fill(pick(W.spN), { sp: sn })) : '', pick(W.sp)); }
  }
  var house = hero ? sv.lin && sv.lin.sur : (u.role === 'cmd' && rec && rec.sn) || '';
  if (house && !cand.length && seed % 2 === 0) cand.push(ok(fill(pick(W.house), { h: house })));
  if (age === 'elder') cand.push(pick(W.elder));
  if (hero) cand.push(pick(W.lead));
  else { try { var per = rec && DS.mercPersona ? DS.mercPersona(rec) : null; if (per && per.say && per.say.last) cand.push(pick(per.say.last)); } catch (x) {} }
  cand.push(pick(W.lead));
  for (i = 0; i < cand.length; i++) if (cand[i]) return cand[i];
  return '';
}
DS.lastWords = lastWords;

function bearerFell(u, bm, quiet) {
  var sv = G.save, lnk = ''; if (DS.mercTitle) { try { lnk = DS.mercTitle(bm) || ''; } catch (x) { lnk = ''; } }
  var lost = DS.loseMerc(sv, bm.id); if (!lost) return null;
  G.lost.push(lost); G.mdT = 0; G.bearLost = (G.bearLost || []).concat([lost]);
  var fat = G.scn ? G.scn.name : G.zone.name, frec = DS.fallenRecord ? DS.fallenRecord(lost, fat) : { n: lost.n, type: lost.type, g: lost.g, x: lost.x || 0, at: fat, f: lost.o };
  if (lnk && !frec.nk) frec.nk = lnk;
  sv.fallen = DS.fallenTrim((sv.fallen || []).concat([frec]));
  if (!(quiet && DS.deathFxOn && DS.deathFxOn() && G.view.onScreen(u.x, u.y))) G.view.float(u.x, u.y, (lost.ttl || lost.n || '') + ' 전사', '#ff8a9a', { dy: -20, life: 2, delay: 0.15 });
  mourn(lost);
  if (DS.linMercDied) { try { var le = DS.linMercDied(sv, lost, fat); G.lineageQ = (G.lineageQ || []).concat(le);  } catch (x) { if (DS.DEBUG) throw x; } }
  return lost;
}

function mourn(m) {
  var el = $('#mourn'); if (!el) return;
  var title = ''; if (DS.mercTitle) { try { title = DS.mercTitle(m) || ''; } catch (x) { title = ''; } }
  el.innerHTML = '<i>전사</i><b style="color:' + DS.GRADES[m.g].col + '">' + (title ? '<em>' + esc(title) + '</em> ' : '') + esc(m.n || '') + '</b><span>' + esc(DS.mercKind(m)) + ', ' + DS.VET[DS.vetRank(m.x)].name + ', 전투 ' + (m.b || 0) + '회, 처치 ' + (m.k || 0) + '</span>';
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  A('mourn');
  if (!(DS.Audio.has && DS.Audio.has('mourn'))) { A('dark'); setTimeout(function () { A('lose'); }, 200); }      // 전용 소리가 아직 없으면 예전 소리로
}

function tmPow(sv, u, m) { var ch = u.role === 'cmd' ? sv.chars[u.ch] : m.o && sv.chars[m.o], flag = u.role === 'cmd'; var p = 0; try { p = !ch ? 0 : flag ? DS.flagPower(sv, ch, ch.id === sv.hero ? ch.ps : m) : DS.power(DS.mercSpec(ch, m)); } catch (x) { p = 0; } return { p: p, flag: flag, b: DS.bnMerit ? DS.bnMerit(m) : 0 }; }

function meritAll(pts) {
  var sim = G.sim, sv = G.save, ups = [];
  sim.units.forEach(function (u) {
    if (u.dead || u.side !== 'ally') return;
    var m = u.role === 'merc' && u.mid ? mercOf(u.mid) : u.role === 'cmd' && DS.bearer ? DS.bearer(sv, sv.chars[u.ch]) : null; if (!m) return;      // 4.0: 깃발을 든 사람도 같은 길로 공훈을 받는다
    if (u.surv && !u.svDone) { u.svDone = true; m.sv = (m.sv || 0) + 1; }      // 구사일생으로 버티고 살아 돌아왔다
    var hh = DS.whoHouse(sv, m), r0 = DS.hRank(hh); DS.meritAdd(m, pts * (u.role === 'cmd' ? (DS.BN.meritK || 1) : 1), sv); m.b = (m.b || 0) + 1;      // r42: 공은 가문의 공훈으로 · 2.2.0: 가주는 가솔 몫까지 (BN.meritK)
    if (hh && DS.hRank(hh) > r0 && ups.every(function (x) { return x.ch !== hh; })) {
      var cu = sim.byId['c' + hh.id], r1 = DS.hRank(hh); ups.push({ ch: hh, from: r0, to: r1 });
      if (cu && !(G.view.cere && G.view.cere(cu.id, 'rank', { txt: DS.hName(r1) }))) G.view.float(cu.x, cu.y, DS.hName(r1) + '!', '#f6cf57', { dy: -10, life: 1.6 });
      mercTalk(u, 'rank', false, 0.9);
    }
  });
  if (pts >= 10 && G.scn && DS.BN) DS.charList(sv).forEach(function (c) {      // 싸우지 않은 가문(빈 가문)은 승리 때 +2 (가문 공훈)
    if (sv.party.indexOf(c.id) >= 0) return;
    var r0 = DS.hRank(c); DS.hAdd(sv, c, DS.BN.bench); if (DS.hRank(c) > r0) ups.push({ ch: c, from: r0, to: DS.hRank(c) });
  });
  if (ups.length) { refreshUnits(); try { renderActs(); } catch (x) {} A('level'); later(ups.map(function (x) { return DS.CLASSES[x.ch.cls].name + ' 공훈 ' + DS.hName(x.to) + ' (가주 +' + DS.HVET[x.to].pct + '%)'; }).join(' · '), 4200); }
  DS.hUps = [];
  return ups;
}

function refillMercs() {
  var sim = G.sim, s = G.save, seat = DS.sbTick && !G.scn ? DS.sbTick(s) : [];
  if (DS.mercTidy) DS.mercTidy(s);
  bnNote(seat);
  var swap = sortieNote();
  sim.cmds().forEach(function (c) { if (!c.dead && (c.ch !== s.hero || DS.ascSolo(s)) && s.party.indexOf(c.ch) < 0) { sim.remove(c); delete G.view.vu[c.id]; swap = true; } });      // 2.2.8: 출전에서 빠진 가문은 물러난다
  if (swap && !sim.byId[G.sel] && sim.cmds()[0]) { G.sel = sim.cmds()[0].id; sim.leader = G.sel; }
  var lead = sim.byId[G.sel] || sim.cmds()[0];
  if (lead) s.party.forEach(function (id) {
    var ch = s.chars[id], u = sim.byId['c' + id]; if (!ch || (u && !u.dead) || ch.down || ch.vac) return;
    var who = DS.bearer ? DS.bearer(s, ch) : null; if (!who) return;
    if (u) { sim.remove(u); delete G.view.vu[u.id]; }
    var sp = DS.partyCmdSpec(s, ch, who); sp.x = lead.x; sp.y = lead.y; sp.auto = !ch.manual;
    var nu = sim.add(sp); if (nu) { var vt = vitOf(s, ch); nu.hp = Math.max(1, Math.round(nu.mhp * (vt && vt.hp != null ? vt.hp : 1))); nu.mp = Math.round(nu.mmp * (ch.mp == null ? 1 : ch.mp)); nu.mn = nu.name || ''; setStance(nu, ch.st); G.view.vu[nu.id] = G.view.mkVu(nu, false); }
  });
  sim.cmds().forEach(function (c) {
    var ch = s.chars[c.ch]; if (!ch) return;
    DS.kinFight(s, ch.id).forEach(function (m) {
      var id = 'm' + m.id, u = sim.byId[id];
      if (u && !u.dead) return;
      if (u) { sim.remove(u); delete G.view.vu[id]; }
      var sp = DS.partyMercSpec(s, ch, m); sp.x = c.x; sp.y = c.y;
      var nu = sim.add(sp); if (nu) { nu.hp = Math.max(1, Math.round(nu.mhp * (m.hp == null ? 1 : m.hp))); nu.mn = m.n || ''; G.view.vu[nu.id] = G.view.mkVu(nu, false); }
    });
  });
  sim.ev = sim.ev.filter(function (e) { return e.t !== 'spawn'; });
  if (seat.length || swap) renderChips();
}

function bnNote(list) {
  (list || []).forEach(function (e) {
    if (e && e.text) later(e.text, 4200);      // 기록 · 알림 글은 그대로
    var ch = e && e.t === 'sbSeat' && G.save && G.save.chars[e.ch], m = ch && DS.bearer ? DS.bearer(G.save, ch) : null;
    if (m && DS.cine) DS.cine({ k: 'succ', por: [charSpr(ch, 4)], pg: [m.g], fc: DS.FLAG[ch.cls] || '', title: (m.n || '') + ', ' + DS.flagName(ch.cls) + ' 가주', sub: '막사에서 나와 가문을 이었다. 먼저 깃발을 두 손으로 받았다' });      // 2.2.4: 가주를 잇는 순간 (한가할 때)
  });
}
DS.bnNote = bnNote;
function checkExit() {
  if (G.scn || G.ending || G.hold) return;
  var sim = G.sim, me = sim.byId[G.sel]; if (!me || pressed()) return;      // 적을 따돌렸으면 싸움이 남아 있어도 빠져나간다
  var ps = G.zone.pois;
  for (var i = 0; i < ps.length; i++) {
    var p = ps[i]; if (p.t !== 'exit') continue;
    for (var k = 0; k < p.tiles.length; k++) if (p.tiles[k][0] === me.x && p.tiles[k][1] === me.y) {
      if (dangerGate(p.to)) { order(me, { t: 'move', x: p.inx, y: p.iny }); return; }      // 4.0.6: 막지 않고 한 번 경고
      var cont = G.guideExit && G.guideExit.zone === G.zone.id && G.guideExit.to === p.to; G.guideExit = null;
      A('swoosh'); enterZone(p.to, G.zone.id);      // r26: 지역을 넘는 바람 소리
      if (cont) setTimeout(function () { var q = $('#quest'); if (q && q._guide && !q._retreat && !G.hold && !G.scn && !G.ending && !G.goal && G.zone.id === p.to) questGo('cont'); }, 900);
      return;
    }
  }
}

function loopErr(x, where) {
  var n = (G.errN = (G.errN || 0) + 1), m = (x && x.message) || String(x);
  (G.errs = G.errs || []).push({ at: Math.round(performance.now()), w: where, m: m }); if (G.errs.length > 20) G.errs.shift();
  if (n <= 5 || n % 200 === 0) { try { console.error('[loop:' + where + '] ' + m + (x && x.stack ? '\n' + String(x.stack).split('\n').slice(1, 4).join('\n') : '')); } catch (y) {} }
  if (DS.DEBUG) throw x;
}
DS.loopErr = loopErr;
function loop(now) {
  if ((!G.running || !G.save) && DS.skyField && DS.skyField.active) DS.skyField.frame(null);
  if (!G.running) return;
  if (!G.save) { G.running = false; return; }      // 저장을 지운 뒤에는 멈춘다
  if (G.saveStale || G.peek) { G.last = now; requestAnimationFrame(loop); return; }      // G.peek: 남을 구경하는 동안(watch.js) 내 세상은 통째로 멈춘다 (시간 · 싸움 · 나이 · 그리기)      // 4.3.0: 다른 창이 이 게임을 잡았다. 알림 뒤에서 싸움이 흐르지 않게 통째로 멈춘다 (guard.js)
  try { loop1(now); } catch (x) { loopErr(x, 'loop'); }
  if (G.running) requestAnimationFrame(loop);
}
function loop1(now) {
  var raw = Math.max(0, (now - G.last) / 1000 || 0), dt = Math.min(0.1, raw); G.last = now;      // r38: 0.05 → 0.1 — 프레임이 20 아래로 떨어지면(중저가 폰의 시나리오·갱도 난전) 게임 시간이 실제보다 느리게 흘러 배속이 덜 먹었다. 0.1 을 넘는 끊김(창 전환 등)만 버린다
  var sim = G.sim, evs = [];
  if (DS.skyField) {
    if (sim && sim.sky || DS.skyField.active) DS.skyField.frame(sim, now);
    DS.skyField.celebrate(G);
  }
  if (!G.pause && !document.hidden) G.save.time = (G.save.time || 0) + Math.min(1, raw);      // 플레이 시간(초): 멈춤과 가려진 화면은 세지 않는다 (가게·부대 창을 보는 시간은 센다)
  if (G.softUntil && (now >= G.softUntil || !G.pause)) softResume();      // r8 hud: 첫 회 안내의 잠깐 멈춤은 저절로 풀린다
  if (G.hold > 0) {
    G.campAt = G.laterAt = now + 350;
    if (!(G.scn && G.beatArm && fieldFree())) G.banAt = now + 350;
  }
  if (!G.hold || (G.scn && G.beatArm && fieldFree())) {      // 창이 닫히고 한 박자 뒤에
    if (G.pendBan && now >= G.banAt) { banner(G.pendBan[0], G.pendBan[1], G.pendBan[2]); G.banEnd = now + (G.pendBan[2] || 2400) - 300; G.pendBan = null; if (G.beatArm && G.scn) { G.beatArm = false; G.beatAt = now; G.beatT = now + (G.beatMs || BEAT_MS) - 120; A('slam'); } }      // 2.6: 시나리오 띠가 뜬 순간이 첫 박자의 0초
    if (G.beatArm && !G.pendBan) G.beatArm = false;
  }
  if (!G.hold) {
    if (G.laterQ.length && now >= (G.laterAt || 0)) { var lq = G.laterQ.shift(); toast(lq[0], lq[1]); G.laterAt = now + (lq[1] || 2200) + 300; }
    if (G.pendCamp && !G.quiet && now >= G.campAt && sim && !sim.combat && !G.scn && !G.ending && G.zone.town) {      // 막간 이야기 (자동 테스트는 DS.G.quiet = true 로 끌 수 있다)
      var camp = G.pendCamp; G.pendCamp = null; G.save.seen['camp_' + camp.id] = 1; persist();
      story(camp.lines, null, camp.title || '모닥불 곁에서');
    }
    if (DS.ultNeedReveal) {      // r38: 깨어남 창은 그 순간에만 — 불러온 저장이 기다리던 것 · 시나리오 3을 깬 뒤(onWin) · 새 맹주가 섰을 때 (G.ulwArm)
      var uhc = G.save.chars[G.save.hero], ukey = G.save.hero + ':' + (uhc && uhc.pid || 0) + ':' + (uhc && uhc.vac ? 'v' : '');
      if (G.ulwSave !== G.save) { G.ulwSave = G.save; G.ulwKey = ukey; }      // 저장이 바뀌면 열쇠만 다시 (불러온 저장의 기다리던 깨어남은 DS.startGame 이 건다)
      else if (ukey !== G.ulwKey) { G.ulwKey = ukey; G.ulwArm = true; }
      else if (!G.ulwArm && now - (G.ulwChk || 0) > 2000) { G.ulwChk = now; try { var uh = G.save.chars[G.save.hero]; if (uh && !uh.down && !uh.vac && DS.ultNeedReveal(G.save)) G.ulwArm = true; } catch (x) {} }      // 2.1.0: 맹주가 개인 5단에 오르면 깨어남 창
    }
    if (G.ulwArm && DS.ultNeedReveal && now >= (G.ulwAt || 0) && now >= G.campAt + 600 && !G.pendBan && now >= (G.banEnd || 0) && !G.promos.length && sim && !sim.combat && !(sim.fld && (sim.fld.boss || sim.fld.amb)) && !G.scn && !G.ending && !$('.ov', root())) { G.ulwAt = now + 1500; var uhd = G.save.chars[G.save.hero]; if (uhd && (uhd.down || uhd.vac)) G.ulwArm = false; else if (DS.ultNeedReveal(G.save) && DS.ultRevealOpen) DS.ultRevealOpen();      // 2.1.0: 쓰러진 맹주에게는 띄우지 않는다
    else if (DS.ultOpen(G.save)) G.ulwArm = false; }      // r38: 타고난 필살기가 깨어났다 (한 번 — 시나리오 3 뒤, 대를 이은 맹주마다)
    if (DS.sbTick && G.save && now - (G.succT || 0) > 900 && sim && !sim.combat && !G.scn && !G.ending && !(DS.egPassOn && DS.egPassOn(G.save)) && !(G.riteBusy && $('.ov', root())) && !(DS.linVacant && DS.linVacant(G.save).length)) { G.succT = now; var sq = []; try { sq = DS.sbTick(G.save); } catch (x) { loopErr(x, 'succ'); } if (sq.length) { sq.forEach(function (e) { if (e.text) later(e.text, 4600); }); try { rebuildParty(); } catch (x) { loopErr(x, 'succ2'); } persist(); } }      // 2.2.0: 가주가 떠난 가문은 싸움·시나리오 밖이면 언제든 막사의 같은 병과가 잇는다 (없으면 빈 채로)
    if (G.promos.length && G.hold === 0 && !G.pendBan && now >= (G.banEnd || 0) && now >= G.campAt + 400 && !G.pendCamp && sim && !sim.combat && !G.scn && !G.ending && G.zone && (G.zone.town || !sim.hunt) && !$('.ov', root())) flushPromos();      // 자동 사냥 중 미뤄 둔 승급 창은 마을에서 · 3차 ui: 필드에서도 자동 사냥이 꺼져 있으면 (결과 창 닫을 때 다른 창이 떠 있어 못 띄운 승급 창이 다음 싸움까지 밀리던 것)
  }
  if (sim) {
    var slw = G.view && G.view.slowMul ? G.view.slowMul() : 1;      // r16 fx: 죽음 연출 동안 잠깐 느리게 (실제 시간으로 짧게)
    var spdM = DS.spdOf(G.save.opt.speed);
    if ((G.view && G.view.spotOn && G.view.spotOn()) || (sim.tri && sim.tri.run)) spdM = Math.min(spdM, 1);      // 2.12.1: 삼합기 · 필살기 · 비기를 쓰는 동안은 1배속 (연출이 제 빠르기로 보이게)
    if (G.stand && G.stand.fin) spdM = Math.min(spdM, calm() ? 0.5 : 0.25);      // 2.8: 마지막 사람이 쓰러진 뒤 잠깐, 세상이 느려진다      // r36: 1 · 1.5 · 2
    if (DS.Joy) { try { DS.Joy.tick(); } catch (x) { loopErr(x, 'joy'); } }      // r40: 조이스틱이 쥔 걸음을 한 칸 앞씩 고친다
    if (!G.pause && fieldFree() && !G.ending && !(G.scn && (G.beatArm || now < (G.beatT || 0)))) { try { sim.update(dt * slw * spdM); } catch (x) { loopErr(x, 'sim'); } hitSeen(sim); if (DS.ageAdvance) DS.ageAdvance(G.save, dt * slw * DS.spdOf(G.save.opt.speed)); }      // 나이: 세계 달력은 게임 속 시간(배속 포함)으로 흐른다
    else if (G.ending && sim.result) sim.acc = 0;
    evs = sim.drain();
    if (G.scn && !G.scn.pit && !G.stand && DS.reelFrame) DS.reelFrame(sim, evs);
    try { G.view.frame(dt, evs); } catch (x) { loopErr(x, 'view'); }      // 그림의 오류가 사건(승리·죽음)을 잃게 하지 않는다
    if (sim.lamps) { try { DS.lampFrame(sim, evs); } catch (x) { loopErr(x, 'lamps'); } }
    if (evs.length) onEvents(evs);
    if (sim.watch && sim===G.sim) DS.watchHud(sim);
    if (sim === G.sim && ((G.goal && G.goal.trip) || shownTrip)) tripTick(sim);
    if (DS.fieldFrame) { try { DS.fieldFrame(now, evs); } catch (x) { loopErr(x, 'field'); } }      // r47: 기습·필드 보스 연출 (field.js)
    try { if (now - G.hudT > 90) { G.hudT = now; updateHud(now); if (panels.size) panels.forEach(panelClock); } if (now - (G.barT || 0) > 1500 && DS.barBadge) { G.barT = now; DS.barBadge(); } } catch (x) { loopErr(x, 'hud'); }      // r38: 메뉴 단추의 막사 배지
    if (G.goal && G.goal.waitPanel && !G.hold && !G.pause && !sim.combat && !pressed()) {
      delete G.goal.waitPanel; resumeGoal();
    }
    checkExit();
    if (G.mournOn) mournTick(now);
    if (!!G.riteBusy !== !!G.riteWas) { if (G.riteWas && !G.saveFailAt) savedTick(); G.riteWas = !!G.riteBusy; }      // 2.6: 의식이 끝나면 (그 끝에 저장한다 — lineageFlush) 「저장됨」
  }
}

DS.startGame = function () {
  if (DS.sunRaid && DS.sunRaid.recover) DS.sunRaid.recover(G.save);
  G.hunt = null;      // 다른 저장의 같은 번호를 따라가지 않는다
  setTimeout(function () { if (DS.wakeSync) DS.wakeSync(); }, 0);      // 2.1.2: 화면 켜 두기
  G.ulwArm = !!(DS.ultNeedReveal && G.save && DS.ultNeedReveal(G.save));      // r38: 불러온 저장이 깨어남을 기다린다 (1.3.0 에서 고르지 않은 채 시나리오 3을 넘긴 저장 등)
  var sv = G.save;
  if (sv && sv._goneGold > 0) { var gg = sv._goneGold; delete sv._goneGold; setTimeout(function () { if (G.save === sv) toast('쓰지 않게 된 물건을 ' + fmtN(gg) + '골드로 바꿨다', 4200); }, 1800); }
  show('s-game');
  if (!G.view) {
    G.view = new DS.View($('#cv'));
    bindInput($('#cv'));
    window.addEventListener('resize', function () { if (G.view) { syncWide(); G.view.resize(); layoutInsets(); } try { if (G.sim && G.zone && G.running) updateQuest(); } catch (e) {} });      // 2.14.0: 화면을 돌리면 목표 줄의 줄바꿈을 다시 잰다
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { layoutInsets(); }); ro.observe($('#top')); ro.observe($('#bot')); }      // r18 hud: 목표 줄이 두 줄이 되거나 안내 칩이 붙어 띠 높이가 바뀌면 카메라 여백도 바로 맞춘다
    $('#quest').addEventListener('click', questGo);
    (function () { var q = $('#quest'), lp = null; q.addEventListener('pointerdown', function () { clearTimeout(lp); lp = setTimeout(function () { if (q._qt) toast(q._qt, 3600); }, 520); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { q.addEventListener(ev, function () { clearTimeout(lp); }); }); })();      // r26: 길게 누르면 목표 전문
    $('#bMenu').addEventListener('click', function () { A('tap'); DS.openMenu('party'); });
    $('#bMap').addEventListener('click', function () { A('tap'); DS.openMenu('map'); });
    $('#bPause').addEventListener('click', function () { G.softUntil = 0; G.pause = !G.pause; A('tap'); renderSys(); if (G.pause) toast('멈춤. 멈춘 채로 명령을 내린다'); });
    $('#bAutoU').addEventListener('click', function () {
      var me = G.sim.byId[G.sel]; if (!me) return;
      me.auto = !me.auto; G.save.chars[me.ch].manual = !me.auto; A('tap'); renderSys();      // r27 ux: 뜻은 판의 단추 아래 한 줄에 (토스트 없음)
    });
    $('#bGo').addEventListener('click', function () { DS.Audio.unlock(); if (!townDock()) return; questGo(); });      // 3.1.0: 마을 아래 판의 「출전」 = 목표 줄을 누른 것과 같다
    var wide = h('<button id="bWide" hidden aria-controls="acts"></button>');
    $('#info').appendChild(wide);
    wide.addEventListener('click', function () {
      wideBattle = !wideBattle; A('tap'); syncWide(); layoutInsets(); toastPlace();
    });
    $('#bHunt').addEventListener('click', function () {
      G.sim.hunt = !G.sim.hunt; G.save.opt.hunt = G.sim.hunt; A('tap'); renderSys(); if (!G.sim.hunt && !G.sim.combat) setTimeout(flushPromos, 300);      // 미뤄 둔 승급 창
      if (G.sim.hunt) G.sim.cmds().forEach(function (c) { c.auto = true; G.save.chars[c.ch].manual = false; });
      if (!G.sim.hunt) wideBattle = false;
      if (G.hunt) updateQuest();
      syncWide();
      setInfo(G.sim.hunt ? (G.sim.warrant ? DS.warrantSay(G.sim, G.save) : '자동 켜짐') : '자동 꺼짐', G.sim.warrant ? 2700 : 1200);
    });

    $('#info').insertBefore(h('<span id="infoFx"></span>'), $('#info .tick'));
    $('#boss').insertBefore(h('<i class="bct"></i>'), $('#boss .bbar')); $('#boss').appendChild(h('<i class="cbar"><u></u></i>')); $('#boss').appendChild(h('<p id="bsay"></p>'));
    var bs = h('<button id="bStance" class="sy"><span class="lb">가문원</span><b>돌격</b><small>먼저 달려든다</small></button>');
    $('#selSeg').appendChild(bs);
    hudIcons(); pressFx(); histInit();      // r26

    $('#selCtx').setAttribute('role', 'button'); $('#selCtx').setAttribute('aria-haspopup', 'dialog'); $('#selCtx').setAttribute('aria-label', '고른 가문 지휘: 조작, 태세');
    $('#selCtx').insertAdjacentHTML('beforeend', '<i class="car" aria-hidden="true"></i>');
    $('#selCtx').addEventListener('click', function () { var me = G.sim && G.sim.byId[G.sel]; if (!me) return; A('tap'); selPop(!selPopOn()); });
    $('#spX').addEventListener('click', function () { A('close'); selPop(false); });
    document.addEventListener('pointerdown', function (e) { if (!selPopOn()) return; var t = e.target; if (t.closest && (t.closest('#selPop') || t.closest('#selCtx') || t.closest('#chips'))) return; selPop(false); }, true);
    $('#info .tick').addEventListener('click', function () { A('tap'); toast('행동 게이지. 차야 움직이고 공격한다. 기술은 게이지를 쓰지 않고 마나만 쓴다. 마을에서는 가득 찬다.', 3800); });      // 2.14.0: 게이지를 누르면 한 줄 설명
    $('#infoFx').addEventListener('click', function () { var me = G.sim && G.sim.byId[G.sel]; if (!me) return; var fx = fxList(me); if (fx.length) toast(fx.map(function (f) { return f[1] + ' ' + f[2] + '초'; }).join(', '), 3000); });
    bs.addEventListener('click', function () {
      var me = G.sim.byId[G.sel], ch = me && G.save.chars[me.ch]; if (!ch) return;
      if (ch.st === 'side') delete ch.st; else ch.st = 'side';
      setStance(me, ch.st); A('tap'); renderSys(); persist();
      G.save.seen.stance = 1;      // r27 ux: 대가는 판의 단추 아래 한 줄이 늘 말한다 (코치 표시는 뺐다)
    });
    setInterval(persist, 15000);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { persist(); DS.Audio.pause(); } else { DS.Audio.resume(); G.last = performance.now(); } });
  }
  applyCalm(); G.goldShown = null;
  layoutInsets();
  G.view.mtag = (sv.opt && sv.opt.mtag) || 'sel';      // 용병 이름표 (그래픽팀이 읽는다): 'sel' 고른 지휘관의 용병만 · 'all' · 'off'
  var vac = DS.linVacant && DS.openLineageRite && !(DS.egPassOn && DS.egPassOn(sv)) ? DS.linVacant(sv).length : 0;      // 3.3.0: 스무 해 창의 빈자리는 그 창이 (enterZone 이 창을 다시 연다)      // 3.3 (tech 2): 싸움 중에 꺼진 판 — 읽을 때 죽음만 확정되고(DS.linFix) 자리는 비어 있다. 말없이 후계를 정하지 않고 성당에서 의식을 띄운다
  if (vac) { G.riteBusy = true; sv.zone = sv.town || sv.zone; sv.pos = churchPos(sv.zone); }      // riteBusy: placeParty 의 안전망이 먼저 채우지 않게 (의식이 끝나면 내린다)
  enterZone(sv.zone || 'caosia', null, sv.pos);
  if (vac) resumeRite(); else if (DS.funeralDue && DS.funeralDue()) setTimeout(function () { resumeFuneral(0); }, 1500);      // 4.3.2: 이어 할 때 이미 밀려 있던 장례만 (그 뒤에 생긴 것은 싸움 끝의 원래 길이 다룬다)
  if (!G.running) { G.running = true; G.last = performance.now(); requestAnimationFrame(loop); }
};

function hudIcons() {
  if (!DS.icon) return;
  var put = function (sel, html) { var b = $(sel); if (b && !$(':scope > .ic2', b)) b.insertAdjacentHTML('afterbegin', '<i class="ic2" aria-hidden="true">' + html + '</i>'); };
  var bm = $('#bMenu'); if (bm && bm.firstChild && bm.firstChild.nodeType === 3) bm.firstChild.textContent = '';      // 「☰」 글자 → 아이콘
  put('#bMenu', icon('menu', 22)); put('#bMap', icon('map', 22));
  var bmp = $('#bMap'); if (bmp && !$(':scope > span', bmp)) { var tx = ''; [].slice.call(bmp.childNodes).forEach(function (n) { if (n.nodeType === 3) { tx += n.textContent; n.textContent = ''; } }); bmp.insertAdjacentHTML('beforeend', '<span>' + esc(tx.trim() || '지도') + '</span>'); }
  put('#bAutoU', icon('manual', 20, 'i-off') + icon('auto', 20, 'i-on'));
  put('#bStance', icon('atk', 20, 'i-off') + icon('def', 20, 'i-on'));
  put('#bHunt', icon('hunt', 20));
  put('#bPause', icon('pause', 20, 'i-off') + icon('play', 20, 'i-on'));
  var cn = $('.tbar .cur .coin'); if (cn) cn.outerHTML = icon('coin', 18, 'coin');
  var tk = $('#info .tick > i'); if (tk) { tk.innerHTML = icon('tick', 13) + '<span class="tkl">게이지</span>'; tk.setAttribute('aria-label', '행동 게이지'); }
}

function pressFx() {
  var JP = '.btn,.act,.sy,.tb,.chip,.mtabs button,.fcard,.pcard,.slot,.hgc,#quest,.mz,.row.grow,.hch,.pfold';
  document.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest(JP); if (!b) return; G.lastBtn = b; G.lastBtnAt = performance.now(); if (b.disabled) return; b.classList.remove('jr'); b.classList.add('jp'); }, { passive: true, capture: true });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
    document.addEventListener(t, function (e) { var b = e.target.closest && e.target.closest('.jp'); if (!b) { if (t !== 'pointerleave') $$('.jp').forEach(function (x) { x.classList.remove('jp'); }); return; } b.classList.remove('jp'); if (t === 'pointerup' && !calm()) { void b.offsetWidth; b.classList.add('jr'); } }, { passive: true, capture: true });
  });
  document.addEventListener('animationend', function (e) { var n = e.animationName, el = e.target; if (!el.classList) return; if (n === 'jRel') el.classList.remove('jr'); else if (n === 'jDeny') el.classList.remove('deny'); else if (n === 'jPing') el.classList.remove('ping'); else if (n === 'jFire') el.classList.remove('fire'); else if (n === 'jChipHit') el.classList.remove('hit'); else if (n === 'jLvTag') el.classList.remove('lvup', 'promo'); }, true);
}

function resumeFuneral(n) {
  if (n > 60 || !G.save || G.saveStale || !DS.funeralDue || !DS.funeralDue()) return;
  var sg = $('#s-game');
  if (!sg || sg.hidden || G.hold > 0 || G.scn || G.ending || G.riteBusy || (G.sim && G.sim.combat) || document.querySelector('#app .ov:not(.ghost)')) { setTimeout(function () { resumeFuneral(n + 1); }, 700); return; }
  try { lineageFlush(function () { if (!G.scn && !(G.sim && G.sim.combat)) rebuildParty(); persist(); }); } catch (x) { if (DS.DEBUG) throw x; }
}

function resumeRite() {
  if (DS.linVacant(G.save).length) toast('맹주가 쓰러진 채 멈춘 게임이다. 누가 이을지 고른다', 5200);
  setTimeout(function go() {
    if (!G.save || !DS.linVacant(G.save).length) { G.riteBusy = false; return; }
    if (G.hold > 0 || G.scn || (G.sim && G.sim.combat)) { setTimeout(go, 500); return; }
    lineageFlush(function () { G.riteBusy = false; rebuildParty(); persist(); });
  }, 900);
}
function layoutInsets() {
  var top = $('#top'), bot = $('#bot'); if (!G.view) return;
  var t0 = G.view.inset.top, b0 = G.view.inset.bottom;
  G.view.inset.top = top ? top.offsetHeight : 0; G.view.inset.bottom = bot ? bot.offsetHeight : 0;
  if ((t0 !== G.view.inset.top || b0 !== G.view.inset.bottom) && G.view.sim && G.view.resize) G.view.resize();      // 2.2.2: 지도 보기의 배율은 위아래 판 사이 높이를 본다
  var sg = $('#s-game'); if (sg) { sg.style.setProperty('--top-h', G.view.inset.top + 'px'); sg.style.setProperty('--bot-h', G.view.inset.bottom + 'px'); }
}
DS.layoutInsets = layoutInsets;
})();



(function () {
var wakeL = null, wakeBusy = false;
DS.wakeOk = function () { return !!(typeof navigator !== 'undefined' && navigator.wakeLock && navigator.wakeLock.request); };
function wakeWant() { var s = DS.G && DS.G.save; return !!(s && s.opt && s.opt.wake !== false) && document.visibilityState === 'visible'; }
DS.wakeSync = function () {
  if (!DS.wakeOk()) return;
  if (!wakeWant()) { if (wakeL) { try { wakeL.release(); } catch (x) {} wakeL = null; } return; }
  if (wakeL || wakeBusy) return;
  wakeBusy = true;
  try {
    navigator.wakeLock.request('screen').then(function (l) { wakeBusy = false; wakeL = l; l.addEventListener('release', function () { if (wakeL === l) wakeL = null; }); if (!wakeWant()) DS.wakeSync(); }, function () { wakeBusy = false; });
  } catch (x) { wakeBusy = false; }
};
DS.wakeHeld = function () { return !!wakeL; };
document.addEventListener('visibilitychange', function () { DS.wakeSync(); });
['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { if (!wakeL) DS.wakeSync(); }, { passive: true }); });
})();







(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var R = 55, KR = 24, DEAD = 14, START = 12;      // 바탕 지름 110px · 손잡이 48px · 가운데 빈 곳 · 끌기 시작
var J = { ptr: null, live: false, ox: 0, oy: 0, kx: 0, ky: 0, dir: null, kb: {}, u: null, ax: 0, ay: 0, lx: 0, ly: 0, steer: false, fns: null, el: null, zn: null, hintAt: -1e9, hints: 0 };
DS.Joy = J;
function G() { return DS.G || {}; }
function opt() { var g = G(); return (g.save && g.save.opt) || {}; }
J.on = function () { return opt().mv !== 'touch'; };      // 기본은 조이스틱
J.fixed = function () { return !!opt().joyFix; };
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function cvRect() { var v = G().view; return v && v.cv ? v.cv.getBoundingClientRect() : null; }
function insets() { var v = G().view; return v ? v.inset : { top: 0, bottom: 0 }; }

function fixedC(r) { var ins = insets(), land = r.width > r.height; return { x: R + (land ? 28 : 22), y: r.height - ins.bottom - R - (land ? 10 : 18) }; }

J.inZone = function (cx, cy) {
  var r = cvRect(); if (!r) return false;
  var ins = insets(), x = cx - r.left, y = cy - r.top, top = ins.top, bot = r.height - ins.bottom, land = r.width > r.height;
  if (y < top || y > bot + 8) return false;
  if (J.fixed()) { var c = fixedC(r); return Math.hypot(x - c.x, y - c.y) <= R * 1.6; }
  return x <= r.width * (land ? 0.45 : 0.62) && y >= top + (bot - top) * (land ? 0.2 : 0.4);
};

function mk() {
  if (J.el && J.el.isConnected) return;
  var host = document.getElementById('s-game'); if (!host) return;
  var d = document.createElement('div'); d.id = 'joy'; d.className = 'joy'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = '<i class="jb"></i><i class="jk"></i>'; host.appendChild(d); J.el = d; J.knob = d.lastChild;
  var z = document.createElement('div'); z.id = 'joyZone'; z.setAttribute('aria-hidden', 'true'); host.appendChild(z); J.zn = z;      // 코치 표시가 밝힐 자리 (보이지 않는다)
}
function place(x, y) {      // 캔버스 기준 좌표 → #s-game 기준
  var r = cvRect(), host = J.el && J.el.parentNode; if (!r || !host) return;
  var hr = host.getBoundingClientRect();
  J.el.style.transform = 'translate(' + Math.round(r.left - hr.left + x) + 'px,' + Math.round(r.top - hr.top + y) + 'px)';
}
function knob(dx, dy) { if (J.knob) J.knob.style.transform = 'translate(' + Math.round(dx) + 'px,' + Math.round(dy) + 'px)'; }
function showJ(on) {
  if (!J.el) return;
  J.el.classList.toggle('on', !!on);
  J.el.classList.toggle('calm', calm());
  if (!on) knob(0, 0);
}

J.bind = function (cv, fns) {
  J.fns = fns; mk();
  cv.addEventListener('pointermove', function (e) { if (e.pointerId === J.ptr) J.move(e); });
  cv.addEventListener('pointerup', function (e) { if (e.pointerId === J.ptr) J.up(e, false); });
  cv.addEventListener('pointercancel', function (e) { if (e.pointerId === J.ptr) J.up(e, true); });
  document.addEventListener('keydown', key, false); document.addEventListener('keyup', key, false);
  window.addEventListener('blur', function () { J.kb = {}; });
};

J.claim = function (e, cv) {
  var g = G();
  if (!J.on() || J.ptr != null || !g.sim || g.aim || g.hold > 0 || g.ending) return false;
  if (e.pointerType === 'mouse' && e.button) return false;
  if (!J.inZone(e.clientX, e.clientY)) return false;
  mk();
  var r = cvRect();
  J.ptr = e.pointerId; J.live = false; J.sx = e.clientX; J.sy = e.clientY;
  if (J.fixed()) { var c = fixedC(r); J.ox = c.x; J.oy = c.y; } else { J.ox = e.clientX - r.left; J.oy = e.clientY - r.top; }
  try { cv.setPointerCapture(e.pointerId); } catch (x) {}
  if (J.fixed()) { J.live = true; place(J.ox, J.oy); showJ(true); J.move(e); }
  return true;
};
J.move = function (e) {
  var r = cvRect(); if (!r) return;
  var x = e.clientX - r.left, y = e.clientY - r.top;
  if (!J.live) {
    if (Math.hypot(e.clientX - J.sx, e.clientY - J.sy) < START) return;
    J.live = true;
    var ins = insets(); J.oy = Math.max(ins.top + R, Math.min(r.height - ins.bottom - R - 4, J.oy)); J.ox = Math.max(R, J.ox);      // 바탕이 위 띠·아래 단추 줄을 덮지 않게
    place(J.ox, J.oy); showJ(true);
  }
  var dx = x - J.ox, dy = y - J.oy, d = Math.hypot(dx, dy);
  if (!J.fixed() && d > R * 1.5) { var f = (d - R * 1.5) / d; J.ox += dx * f; J.oy += dy * f; dx = x - J.ox; dy = y - J.oy; d = Math.hypot(dx, dy); place(J.ox, J.oy); }      // 멀리 끌면 바탕이 엄지를 따라온다
  var k = d > R ? R / d : 1; knob(dx * k, dy * k);
  J.dir = d < DEAD ? null : snap(dx, dy);
};
J.up = function (e, cancel) {
  var was = J.live; J.ptr = null; J.live = false; J.dir = null; showJ(false);
  if (!was && !cancel && J.fns && J.fns.tap) J.fns.tap(e.clientX, e.clientY);      // 끌지 않았다: 보통 누름
};

function snap(dx, dy) {
  var a = Math.atan2(dy, dx), s = ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8;
  var V = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][s];
  return { x: V[0], y: V[1], tx: V[0] ? Math.sign(dy) * (Math.abs(dy) > Math.abs(dx) * 0.12 ? 1 : 0) : 0, ty: V[1] ? Math.sign(dx) * (Math.abs(dx) > Math.abs(dy) * 0.12 ? 1 : 0) : 0 };
}
var KEYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
function key(e) {
  var v = KEYS[e.code]; if (!v) return;
  var t = e.target, g = G();
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (e.type === 'keydown') { if (!J.on() || !g.sim || g.hold > 0 || !isGame()) return; J.kb[e.code] = v; e.preventDefault(); }
  else delete J.kb[e.code];
}
function isGame() { var s = document.getElementById('s-game'); return !!s && !s.hidden; }
function kbDir() {
  var x = 0, y = 0; for (var k in J.kb) { x += J.kb[k][0]; y += J.kb[k][1]; }
  x = Math.sign(x); y = Math.sign(y); return x || y ? { x: x, y: y, tx: 0, ty: 0 } : null;
}


function open(sim, me, x, y) { if (!sim.pass(me.mt || 'foot', x, y)) return false; var o = sim.at(x, y); return !(o && o !== me && !o.dead && o.side !== me.side); }

function next(sim, me, x, y, d, ax, ay) {
  var c = [];
  if (d.x && d.y) { c = ax <= ay ? [[d.x, 0], [0, d.y]] : [[0, d.y], [d.x, 0]]; }
  else c = [[d.x, d.y]];
  for (var i = 0; i < c.length; i++) if (open(sim, me, x + c[i][0], y + c[i][1])) return [c[i][0], c[i][1]];
  if (d.x && d.y) return null;

  var px = d.y ? 1 : 0, py = d.x ? 1 : 0, t = d.x ? d.ty : d.tx, sides = t ? [t, -t] : [1, -1], best = null;
  for (var k = 1; k <= 3 && !best; k++) for (var si = 0; si < sides.length && !best; si++) {
    var s = sides[si], ok = true;
    for (var m = 1; m <= k; m++) if (!open(sim, me, x + px * s * m, y + py * s * m)) { ok = false; break; }
    if (ok && open(sim, me, x + px * s * k + d.x, y + py * s * k + d.y)) best = [px * s, py * s];
    if (!t && best) break;
  }
  return best;
}
function plan(sim, me, d) {
  var w = sim.w, a = next(sim, me, me.x, me.y, d, J.ax, J.ay); if (!a) return [];
  var x1 = me.x + a[0], y1 = me.y + a[1], out = [y1 * w + x1];
  var b = next(sim, me, x1, y1, d, J.ax + (a[0] ? 1 : 0), J.ay + (a[1] ? 1 : 0));
  if (b && !(x1 + b[0] === me.x && y1 + b[1] === me.y)) out.push((y1 + b[1]) * w + x1 + b[0]);      // 한 칸 더 앞까지 길을 깔아 둔다 (걸음 사이에 멈칫하지 않게)
  return out;
}
function stop(me) {
  var o = me && me.order;
  if (o && o.joy) { o.path = []; o.x = me.x; o.y = me.y; }      // 다음 차례에 엔진이 「도착」으로 끝낸다 (전투 중이면 잠시 그 자리를 지킨다)
  J.steer = false; J.u = null;
}
function same(a, b) { return a && b && a.x === b.x && a.y === b.y; }

J.tick = function () {
  var g = G(), sim = g.sim; if (!sim) return;
  if (J.el) { var fx = J.fixed() && J.on() && isGame() && !g.hold && !g.ending; J.el.classList.toggle('fix', fx); if (fx && !J.live) place.apply(null, (function () { var r = cvRect(), c = r ? fixedC(r) : { x: 0, y: 0 }; return [c.x, c.y]; })()); }
  if ((g.hold > 0 || g.ending || !J.on()) && (J.live || J.ptr != null)) { J.ptr = null; J.live = false; J.dir = null; showJ(false); }
  if (g.hold > 0) J.kb = {};
  var nw = performance.now(); if (g.hold > 0 || !isGame()) J.quietAt = nw; else if (nw - (J.quietAt || 0) > 1500 && g.save && g.save.seen && !g.save.seen.joy) J.coachOnce();      // 창이 닫히고 한 박자 뒤 처음 한 번
  var d = J.live ? J.dir : kbDir(), me = sim.byId[g.sel];
  if (J.steer && (!d || !me || me !== J.u)) stop(J.u && !J.u.dead ? J.u : null);
  if (!d || !me || me.dead || me.side !== 'ally' || g.ending) { J.pd = null; return; }
  if (!same(d, J.pd)) { J.ax = J.ay = 0; J.pd = d; }
  if (J.u === me) { if (me.x !== J.lx) J.ax++; if (me.y !== J.ly) J.ay++; }
  J.lx = me.x; J.ly = me.y;
  var p = plan(sim, me, d), o = me.order;
  if (!p.length) { if (o && o.joy && o.path && o.path.length) stop(me); J.u = me; J.steer = true; return; }      // 앞이 막혔다: 그 자리에 선다
  var last = p[p.length - 1], tx = last % sim.w, ty = (last - tx) / sim.w;
  if (!o || !o.joy || J.u !== me || !o.path || !o.path.length && !J.steer) {
    g.goal = null; g.guideExit = null; g.pendPoi = null;      // 손으로 모는 걸음이 길 안내보다 먼저다
    var no = { t: 'move', x: tx, y: ty, joy: 1, path: p };
    if (J.fns && J.fns.order) J.fns.order(me, no); else sim.setOrder(me.id, no);
    if (me.order === no) no.path = p;      // setOrder 는 명령을 그대로 쥔다 — 길은 우리가 깐 것
    J.u = me; J.steer = true;
    if (g.view) g.view.mark = null;
    return;
  }
  if (o.path[0] !== p[0] || o.path.length < p.length) { o.path = p; o.x = tx; o.y = ty; o.fail = 0; o.b0 = null; }      // 방향을 바꿨거나 한 칸을 밟았다: 길만 고친다 (setOrder 의 바쁨 줄이기를 다시 걸지 않는다 — 걸음 빠르기는 그대로)
};

J.groundTap = function () {
  var now = performance.now(); if (now - J.hintAt < 9000 || J.hints >= 4) return;
  J.hintAt = now; J.hints++;
  if (DS.ui && DS.ui.toast) DS.ui.toast(J.fixed() ? '왼쪽 아래 조이스틱을 끌어 이동한다. 설정에서 터치 이동으로 바꿀 수 있다' : '화면 왼쪽 아래를 누른 채 끌면 이동한다. 설정에서 터치 이동으로 바꿀 수 있다', 3200);
};

J.coachOnce = function () {
  var g = G(), sv = g.save; if (!sv || !sv.seen || sv.seen.joy || !J.on() || g.quiet || g.hold || g.scn || g.ending || !DS.coach) return;
  var r = cvRect(); if (!r || !J.zn) return;
  var ins = insets(), land = r.width > r.height, top = ins.top + (r.height - ins.bottom - ins.top) * (land ? 0.2 : 0.4), w = J.fixed() ? R * 2 : r.width * (land ? 0.45 : 0.62), h = J.fixed() ? R * 2 : r.height - ins.bottom - top;
  var c = J.fixed() ? fixedC(r) : null, s = J.zn.style;
  var bot = r.height - ins.bottom - 14, hh = Math.max(64, Math.min(h - 24, 160, bot - r.height / 2 - 6));      // 엄지가 닿는 아래쪽만 밝힌다 (글은 그 위에 뜬다)
  s.left = (c ? c.x - R : 8) + 'px'; s.top = (c ? c.y - R : bot - hh) + 'px'; s.width = (c ? w : w - 16) + 'px'; s.height = (c ? h : hh) + 'px';
  sv.seen.joy = 1;
  DS.coach(J.zn, '여기를 누른 채 끌면 이동', { long: '화면 왼쪽 아래를 누른 채 끌면 조이스틱으로 이동한다. 적은 눌러서 공격한다', ms: 5200 });
};

J.opt = function () {
  var o = opt(), mv = o.mv === 'touch' ? 'touch' : 'joy';
  return '<div class="row"><div class="tx"><b>이동 방식</b><small>조이스틱: 화면 왼쪽 아래를 누른 채 끌어 걷는다. 터치: 땅을 눌러 그 칸으로 간다</small></div><div class="seg" role="group" aria-label="이동 방식">' +
    [['joy', '조이스틱'], ['touch', '터치']].map(function (x) { return '<button data-joymv="' + x[0] + '"' + (mv === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' +
    (mv === 'joy' ? '<div class="row"><div class="tx"><b>조이스틱 자리</b><small>떠다님: 누른 곳에 나타난다. 고정: 늘 왼쪽 아래 같은 자리</small></div><div class="seg" role="group" aria-label="조이스틱 자리">' +
      [['0', '떠다님'], ['1', '고정']].map(function (x) { return '<button data-joyfix="' + x[0] + '"' + ((o.joyFix ? '1' : '0') === x[0] ? ' aria-pressed="true"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>' : '');
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-joymv],[data-joyfix]'); if (!b) return;
  var g = G(), s = g.save; if (!s) return;
  if (b.dataset.joymv) s.opt.mv = b.dataset.joymv === 'touch' ? 'touch' : undefined;
  else s.opt.joyFix = b.dataset.joyfix === '1' || undefined;
  if (s.opt.mv === undefined) delete s.opt.mv; if (s.opt.joyFix === undefined) delete s.opt.joyFix;
  if (DS.ui && DS.ui.A) DS.ui.A('tap');
  if (DS.ui && DS.ui.persist) DS.ui.persist();
  var ov = b.closest('.ov'); if (ov && ov.draw) ov.draw();
}, false);
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var blows = [390, 1010, 2130], last = blows[2];
DS.forgeFire = function (box, res, reveal) {
  var anvil = box.querySelector('.anvil'), icon = DS.iconCanvas('gear', res.from.id);
  var cv = document.createElement('canvas'), c = cv.getContext('2d');
  var calm = DS.calmFx(), start = performance.now(), frame, count = 0;
  cv.width = 640; cv.height = 300; cv.setAttribute('aria-hidden','true');
  anvil.insertBefore(cv, anvil.firstChild);
  box.classList.add('hot');
  if (calm) box.classList.add('quiet');
  var line = box.querySelector('.fr');
  line.setAttribute('role','status');
  line.textContent = '+' + res.from.enh + ' → +' + (res.from.enh + 1);
  c.scale(2,2); c.imageSmoothingEnabled = false;
  function clamp(t) { return Math.max(0, Math.min(1, t)); }
  function fill(a, color) {
    c.fillStyle = color; c.beginPath();
    for (var i = 0; i < a.length; i += 2) c.lineTo(a[i],a[i+1]);
    c.closePath(); c.fill();
  }
  function light(x, y, w, h, col) {
    c.save(); c.translate(x,y); c.scale(w,h);
    var p = c.createRadialGradient(0,0,0,0,0,1); p.addColorStop(0,col); p.addColorStop(1,'transparent');
    c.fillStyle = p; c.fillRect(-1,-1,2,2); c.restore();
  }
  function strip(y,h,colors) {
    var p = c.createLinearGradient(0,y,0,y+h);
    colors.forEach(function (v,i) { p.addColorStop(i/(colors.length-1),v); }); return p;
  }
  var steel = strip(101,39,['#ffcd84','#9f6870','#464058','#211c31','#71617b']);
  var head = strip(-19,39,['#fff1bf','#af8e75','#59475b','#222039','#624334','#e79740']);
  function strike(d, power) {

    if (d < -490 || d > 260) return;
    var lift = d < 0 ? 1 - Math.pow(clamp(1+d/490),3) : Math.sin(clamp(d/260)*1.5);
    c.save(); c.globalAlpha = clamp((490+d)/135)*clamp((260-d)/140);
    c.translate(287,67); c.rotate(.135 + lift * .55); c.translate(-127,0);
    fill([0,-7,144,-6,144,6,0,7], '#492330');
    fill([0,-5,145,-5,145,-1,0,1], '#c26c39');
    for (var j=0;j<5;j++) fill([55+j*13,-6,59+j*13,-6,55+j*13,6,51+j*13,6], '#ffbb52');
    fill([-23,-19,19,-19,25,-13,25,13,19,20,-22,20,-26,14,-26,-14], head);
    fill([-16,-16,12,-16,18,-10,18,9,11,15,-16,15,-20,9,-20,-10], '#282234');
    fill([-13,0,-1,-12,11,0,-1,12], '#f8c875');
    fill([-8,0,-1,-8,6,0,-1,8], '#803d28');
    c.fillStyle = '#fff1bb'; c.fillRect(-21,17,40,2);
    light(0,19,41,12,'rgba(255,155,35,'+power+')'); c.restore();
  }
  function burst(dt, final, blue) {
    if (dt < 0 || dt > 720) return;
    var t = dt / 720, k = final ? 1.4 : .82;
    c.save(); c.globalAlpha = 1 - t;
    for (var i = 0; i < (final ? 52 : 26); i++) {
      var vx = ((i*73)%113 - 56) * 4.9 * k, vy = (42+(i*47)%175) * k;
      var x = 160 + t*vx, y = 70 - t*vy + 147*t*t;
      c.lineWidth = i%3 ? 1.3 : 2.1;
      c.strokeStyle = i%4 === 0 ? '#fffbd2' : blue ? '#68f9ff' : i%2 ? '#ff8844' : '#ffda79';
      c.beginPath(); c.moveTo(x,y); c.lineTo(x+vx*.041,y+(.041*(294*t-vy))); c.stroke();
    }
    c.restore();
  }
  function gear(y, size) {
    if (icon) c.drawImage(icon,-size/2,y-size/2,size,size);
    else fill([0,y-size/2,size*.4,y,0,y+size/2,-size*.4,y],'#ffcc78');
  }
  function draw(time) {
    var d = time-last, fin = d >= 0, win = fin && res.ok, snap = fin && !win && !res.kept;
    var t = clamp(d/620), wave = 1-Math.pow(1-t,3), impact = 0, i;
    for (i=0;i<blows.length;i++) if (time>=blows[i]) impact=clamp(1-(time-blows[i])/220);
    c.fillStyle='#0f101e'; c.fillRect(0,0,320,150);
    var heat = fin ? win ? '#23839d' : snap || res.big ? '#7c2230' : '#324466' : '#b34b26';
    light(160,95,220,121,heat);

    for (var side=-1;side<=1;side+=2) {
      c.save(); c.translate(160,0); c.scale(side,1);
      fill([89,0,119,0,88,102,73,102],'#211829');
      fill([110,0,113,0,87,95,85,95],'#83503b');
      for(i=0;i<6;i++) {
        c.fillStyle=fin&&!win?'#352432':'#a94221'; c.fillRect(100+10*i,98-i*2,5,34);
        c.fillStyle=fin&&!win?'#68444c':'#ffbe54'; c.fillRect(100+10*i,102-i*2,5,3);
      }
      c.restore();
    }
    fill([0,118,320,118,320,150,0,150], '#191425');
    light(160,135,138,20,heat);
    fill([79,100,234,100,223,113,181,120,186,131,210,136,210,141,110,141,110,136,134,131,139,120,102,114],steel);
    c.fillStyle='#ffc88e'; c.fillRect(97,99,125,2);
    light(160,98,104,6,win?'#8effff':'#ffc44b');
    if (!fin) {
      for(i=0;i<22;i++) {
        var age=((time+i*151)%1150)/1150;
        c.fillStyle=i%3?'#fb913b':'#ffe2a5'; c.globalAlpha=1-age;
        c.fillRect(49+(i*53)%218+Math.sin(i+age*5)*8,98-age*95,1.7,3);
      }
      c.globalAlpha=1;
    }
    c.save(); c.translate(160,0);
    var y = 68 + impact*6 - wave*9;
    if (snap) {

      for (side=-1;side<=1;side+=2) {
        c.save(); c.translate(side*26*wave,61-16*Math.sin(t*Math.PI)+t*36); c.rotate(side*.69*wave);
        c.beginPath(); c.moveTo(-4,-34);c.lineTo(6,-4);c.lineTo(-5,4);c.lineTo(5,36);
        c.lineTo(side*48,36); c.lineTo(side*48,-34); c.closePath(); c.clip();
        c.globalAlpha=1-.62*t; gear(0,65); c.restore();
      }
    } else {
      if (win) {
        c.save(); c.translate(0,y); c.rotate(t*.38);
        for(i=0;i<16;i++) {
          c.rotate(Math.PI/8);
          fill([0,0,-7,-67,0,-(i%2?99:76),7,-67],'rgba(142,255,250,.19)');
        }
        c.restore();
        light(0,y,90,84,'#6dfaff');
      } else if (!fin) light(0,y,76,57,'#ffb143');
      if (fin && res.big) { y += wave*9; c.translate(Math.sin(t*40)*5*(1-t),0); }      // 8.9.86 대실패: 떨며 한 단계 가라앉는다
      gear(y,win ? 65+wave*13 : fin && res.big ? 65-wave*9 : 65);
      if (fin && res.big) {
        for (i=0;i<3;i++) { c.globalAlpha=wave*(1-i*.28); fill([-54,y-26+i*17,-44,y-26+i*17,-49,y-15+i*17],'#ff8a78'); fill([44,y-26+i*17,54,y-26+i*17,49,y-15+i*17],'#ff8a78'); }
        c.globalAlpha=1;
      } else if (fin && res.kept) {
        c.strokeStyle='#abcfff'; c.lineWidth=2; c.beginPath(); c.arc(0,y,40,0,Math.PI*2); c.stroke();
      }
    }
    c.restore();
    for(i=0;i<blows.length;i++) {
      strike(time-blows[i],(i+1)/3);
      burst(time-blows[i],i===2,win);
    }
    c.globalAlpha=impact; light(160,71,134,36,'#ffefab'); light(160,68,63,60,'#fffde1'); c.globalAlpha=1;
    if (!fin) for (i=0;i<3;i++) {
      var a=128+32*i;
      fill([a,124,a+6,130,a,136,a-6,130],time>=blows[i]?'#ffdf91':'#100e18');
    }
  }
  function run() {
    if (!box.isConnected) return;
    var time = calm ? last+900 : performance.now()-start;
    if (!calm && count < blows.length && time >= blows[count]) {
      while (count < blows.length && time >= blows[count]) count++;
      DS.ui.A('punch');
    }
    draw(time);

    if (time < last+720) frame=requestAnimationFrame(run);
    else reveal();
  }
  run();
  return function () { cancelAnimationFrame(frame); };
};
})();

;document.getElementById('firstLight').parts++;
