// 전민 2.16.0 「결정적 한 방 컷인」: 싸움에서 가장 큰 순간 셋에 짧은 컷인이 지나간다.
//   ① 결정타 — 시나리오의 우두머리나 들판의 우두머리에게 마지막 한 방이 들어갔을 때 (누가 · 누구를)
//   ② 삼합기 극 — 삼합기 4단계의 끝수가 떨어지기 바로 앞 (세 사람의 초상이 빗금으로 갈라 선다 · 가운데 이름판은 이 컷인이 대신한다)
//   ③ 혼자 남았다 — 시나리오 싸움에서 우리 가주 · 맹주가 하나만 남은 순간 (한 싸움에 한 번)
//   규칙: 싸움은 멈추지 않는다. 손도 막지 않는다 (pointer-events: none). 길이는 1.05초 · 1.5배속 0.9초 · 2배속 0.78초, 「효과: 가볍게」와 「사건 연출: 짧게」는 0.8배.
//         「움직임 줄이기」는 움직임 없이 멈춘 한 장. 「사건 연출: 끔」과 조용한 시험(G.quiet)에서는 뜨지 않는다 (DS.cutinForce 는 시험이 켠다).
//         결과 · 피해 · 난수는 건드리지 않는다 (화면만). 마지막 물결(G.stand)과 연무장에서는 뜨지 않는다.
//   그림: 사람은 가슴 위 초상(새 그림) · 큰 적은 큰 그림. 한 번에 캔버스 둘셋만 만들고, 지나가면 비운다. 프레임마다 그리는 것은 없다 (CSS 움직임뿐).
//   밖에서 부르는 문: DS.cutin(kind, data) — kind = 'boss' | 'trio4' | 'joint' | 'last'
//   큰 적을 쓰러뜨린 사람은 연대기 영상이 쓰게 적어 둔다 (film.js DS.filmBossKill — 시나리오의 우두머리만).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.CUTIN_TXT = { boss: '결정타', bossBy: '{a}의 한 방', trio: '삼합기 · 극', last: '혼자 남았다', lastSub: ['깃발은 아직 서 있다', '물러설 곳이 없다', '남은 것은 하나'], lastMar: '악! 혼자서도 기합이라는 것이다!' };
DS.CUTIN = { ms: 1050, ms15: 900, ms2: 780, lite: 0.8, min: 600, lastWait: 1700 };
var U = DS.ui, K = DS.cnKit;
if (!U || !K || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, tm = 0;
function calm() { return !!(U.calm && U.calm()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function on() { return mode() !== 'off' && (!G.quiet || !!DS.cutinForce); }
function sfx(n) { try { var Au = DS.Audio; if (!Au.has || Au.has(n)) Au.sfx(n); } catch (x) {} }
function durMs() {
  var sv = G.save, spd = DS.spdOf ? DS.spdOf(sv && sv.opt && sv.opt.speed) : 1, C = DS.CUTIN, d = spd >= 2 ? C.ms2 : spd >= 1.5 ? C.ms15 : C.ms;
  if (DS.fxLite && DS.fxLite()) d *= C.lite; if (mode() === 'short') d *= C.lite;
  return Math.max(C.min, Math.round(d));
}
// 초상 한 장 (새 캔버스 — 굽혀 둔 그림은 그대로 둔다). 사람은 가슴 위 그림, 아니면 서 있는 그림
function bust(name, pal, flip) {
  var src = null;
  try { if (DS.ART === 'new' && DS.artCanvas) src = DS.artCanvas(name, pal || null, { bust: 1, flip: !!flip }); } catch (x) { src = null; }
  if (!src) { try { src = DS.spriteCanvas(name, pal || null, { hd: 1, flip: !!flip }); } catch (x2) { src = null; } }
  if (!src || !src.width) return null;
  var c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0);
  if (src.bust) c.className = 'bust';
  return c;
}
function unitPic(u, flip) {      // 싸움터의 한 사람 → 초상
  if (!u) return null;
  try {
    if (u.side !== 'ally' && (u.fw > 1 || u.fh > 1) && DS.bigPortrait) { var b = DS.bigPortrait(u.type, u.fw || 1, u.fh || 1, 1); if (b) { var c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); c.className = 'big'; return c; } }
    var nm = DS.unitSpriteName ? DS.unitSpriteName(u) : DS.unitSprite(u)[0], pal = DS.unitSprite(u)[1];
    return bust(nm, pal, flip);
  } catch (x) { return null; }
}
function unitName(u) {
  if (!u) return '';
  var sv = G.save;
  try { if (u.side === 'ally' && u.role === 'cmd' && sv && sv.chars[u.ch]) return DS.charName(sv.chars[u.ch], sv) || u.name || ''; } catch (x) {}
  return u.mn || u.name || '';
}
function clear(el) { [].forEach.call(el.querySelectorAll('canvas'), function (c) { c.width = 0; c.height = 0; }); el.innerHTML = ''; }
// 컷인을 띄운다. data: { name, sub, tag, pics: [canvas…], foe: canvas, c: 빛깔, snd } — 돌려주는 것: 띄운 길이(ms) · 띄우지 않았으면 0
function show(kind, data) {
  var sg = document.getElementById('s-game'); if (!sg || !sg.getClientRects().length) return 0;      // 싸움 화면이 보일 때만
  var el = document.getElementById('cutin'); if (!el) { el = document.createElement('div'); el.id = 'cutin'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  clearTimeout(tm); clear(el);
  var d = durMs(), pics = (data.pics || []).filter(Boolean).slice(0, 3), cm = calm();
  el.className = 'k-' + kind + (pics.length >= 3 ? ' n3' : pics.length === 2 ? ' n2' : '') + (cm ? ' calm' : '') + (DS.fxLite && DS.fxLite() ? ' lite' : '');
  el.style.setProperty('--cd', d + 'ms'); el.style.setProperty('--cc', data.c || '#f6cf57');
  el.innerHTML = '<div class="ci-pl"><i class="ci-ln"></i><span class="ci-ps">' + pics.map(function (p, i) { return '<i class="ci-f" style="--i:' + i + '"></i>'; }).join('') + '</span>' +
    '<span class="ci-t"><small>' + esc(data.tag || '') + '</small><b>' + esc(data.name || '') + '</b>' + (data.sub ? '<em>' + esc(data.sub) + '</em>' : '') + '</span>' +
    (data.foe ? '<span class="ci-foe"></span>' : '') + '</div>';
  var fs = el.querySelectorAll('.ci-f'); pics.forEach(function (p, i) { if (fs[i]) fs[i].appendChild(p); });
  if (data.foe) el.querySelector('.ci-foe').appendChild(data.foe);
  void el.offsetWidth; el.classList.add('on');
  el.dataset.k = kind; el.dataset.ms = d; el.dataset.n = (+el.dataset.n || 0) + 1;
  if (data.snd) sfx(data.snd);
  tm = setTimeout(function () { el.classList.remove('on'); clear(el); }, d + 40);
  return d;
}
// 밖에서 부르는 문. kind 'boss': { by: 유닛, foe: 유닛 } · 'trio4': { e: 삼합기 사건, sim } · 'last': { u: 유닛 }. 설정(끔 · 조용한 시험)은 여기서 본다
DS.cutin = function (kind, o) {
  o = o || {};
  if (!on() && !o.force) return 0;
  try {
    if (kind === 'boss') {
      var foe = o.foe, by = o.by; if (!foe) return 0;
      return show('boss', { tag: T.boss, name: foe.name || '', sub: by ? K.fill(T.bossBy, { a: unitName(by) }) : '', pics: [by && by.side === 'ally' ? unitPic(by, false) : null], foe: unitPic(foe, true), c: '#ff4d6d', snd: 'slam' });
    }
    if (kind === 'trio4') {
      var e = o.e, sim = o.sim || G.sim, ent = DS.trioEntry ? DS.trioEntry(e.key) : null, ord = (ent && ent.order) || [], pics = ord.map(function (c) { return unitPic(sim.trioMem ? sim.trioMem(c) : null, false); });
      var pal = DS.TRIO_PAL && ord[0] && DS.TRIO_PAL[ord[0]] ? DS.TRIO_PAL[ord[0]][0] : '#f6cf57';
      var d = show('trio4', { tag: T.trio, name: e.name || '', sub: e.shout || '', pics: pics, c: pal });
      var pl = document.getElementById('trioplate'); if (d && pl) { pl.classList.add('cn4'); setTimeout(function () { pl.classList.remove('cn4'); }, 1750); }      // 가운데 이름판의 글 상자는 컷인이 대신한다 (빛살은 그대로)
      return d;
    }
    if (kind === 'raid') {      // 8.3.0 숙적 난입 (nemraid.js): 우리 앞사람과 숙적이 마주 선다
      if (!o.foe) return 0;
      return show('boss', { tag: o.tag || '', name: o.name || '', sub: o.sub || '', pics: [o.by ? unitPic(o.by, false) : null], foe: unitPic(o.foe, true), c: '#ff4d6d', snd: 'slam' });
    }
    if (kind === 'joint') {      // 8.2.0 합동 필살기 (jointult.js): 두 사람의 초상이 갈라 선다
      if (!o.a || !o.b) return 0;
      return show('joint', { tag: o.tag || '', name: o.name || '', sub: unitName(o.a) + ' · ' + unitName(o.b), pics: [unitPic(o.a, false), unitPic(o.b, true)], c: '#ffd75e', snd: 'slam' });
    }
    if (kind === 'last') {
      var u = o.u; if (!u) return 0;
      var sv = G.save, ch = sv && sv.chars[u.ch], mar = ch && (ch.cls === 'mar' || ch.cls === 'xmar');
      return show('last', { tag: unitName(u), name: T.last, sub: mar ? T.lastMar : K.pick(T.lastSub, (u.ch | 0) + ((G.scn && G.scn.id) | 0)), pics: [unitPic(u, false)], c: ch && DS.FLAG && DS.FLAG[ch.cls] ? DS.FLAG[ch.cls] : '#cfe3ff', snd: 'warn' });
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return 0;
};
DS.cutinInfo = function () { var el = document.getElementById('cutin'); return el ? { on: el.classList.contains('on'), k: el.dataset.k || '', ms: +el.dataset.ms || 0, n: +el.dataset.n || 0, calm: el.classList.contains('calm'), lite: el.classList.contains('lite'), text: el.innerText || el.textContent || '' } : null; };
// ── 언제: 누군가 쓰러졌을 때 (game.js 의 'die' 사건 한 줄이 부른다) ──
function cmds(sim, alive) { return sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && (!alive || !u.dead); }); }
function foesLeft(sim) { return sim.units.some(function (u) { return u.side === 'enemy' && !u.dead; }); }
DS.cutinDie = function (e, sim) {
  try {
    if (!e || !sim || G.sim !== sim || G.stand || !G.view) return;
    var w = G.view.vu[e.id], u = w && w.u; if (!u || e.flee) return;
    if (u.fin === 'king' && DS.finStage && DS.finStage.on()) return;      // 32화의 왕: 마지막 일격은 finalstage.js 가 맡는다. 띠를 겹치지 않는다
    var scn = G.scn, real = scn && !scn.stand;
    // ① 우두머리에게 마지막 한 방
    var bk = scn && scn.boss ? String(scn.boss) : '', B2 = bk && DS.BOSSES && DS.BOSSES[bk] ? DS.BOSSES[bk].phase2 : '';
    if (u.side === 'enemy' && u.role === 'boss' && (scn ? (e.id === G.bossId || u.type === bk || (B2 && u.type === B2)) : true)) {
      var by = e.by ? sim.byId[e.by] : null; if (by && by.side !== 'ally') by = null;
      if (by && by.owner && by.role !== 'merc' && by.role !== 'cmd' && sim.byId[by.owner]) by = sim.byId[by.owner];      // 부른 것이 쓰러뜨렸으면 부른 사람
      if (real && !scn.pit && scn.id >= 1 && DS.filmBossKill && G.save) {
        var look = null; try { look = by ? [DS.unitSpriteName(by), DS.unitSprite(by)[1] || '', 0, by.role === 'cmd' && by.ch === G.save.hero ? 1 : 0] : null; } catch (x) { look = null; }
        DS.filmBossKill(G.save, { sid: scn.id, b: String(scn.boss || u.type || ''), n: by ? unitName(by) : '', f: look });
      }
      DS.cutin('boss', { by: by, foe: u });
      return;
    }
    // ③ 혼자 남았다: 시나리오 싸움 · 처음에 둘 이상 · 지금 하나 · 적이 남았다 · 한 싸움에 한 번
    if (u.side === 'ally' && u.role === 'cmd' && real && !sim._cnLast && on()) {
      var all = cmds(sim, false), left = cmds(sim, true).filter(function (x) { return x.id !== e.id; });
      if (all.length >= 2 && left.length === 1 && foesLeft(sim)) {
        sim._cnLast = 1;
        var one = left[0];
        setTimeout(function () { if (G.sim !== sim || G.ending || one.dead || !foesLeft(sim) || cmds(sim, true).length !== 1) return; DS.cutin('last', { u: one }); }, G.quiet ? 60 : DS.CUTIN.lastWait);      // 쓰러지는 장면이 지나간 뒤에
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
};
// ── 삼합기 4단계: 끝수 바로 앞 (trio.js 의 화면 사건을 감싼다 — 원래 연출이 먼저) ──
var TU = DS.trioUI, ev0 = TU && TU.ev;
if (ev0) TU.ev = function (e, sim) {
  var r = ev0.apply(this, arguments);
  try { if (e && e.t === 'trioFinPre' && (e.st || (sim && sim.tri && sim.tri.st) || 1) >= 4 && G.sim === sim) DS.cutin('trio4', { e: e, sim: sim }); } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();
