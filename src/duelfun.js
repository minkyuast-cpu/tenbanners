// 8.1.0 도전 결투의 재미 셋 (주인의 말: 「도전이나 실시간 전투에 재미를 부여할 요소가 있으면 설계 제안 반영해봐」)
//   도전 결투(전당 · 현황의 도전 · 실시간)에만 붙는다. momentum.js 의 DS.rpsAttach 끝에서 DS.duelFun 을 부른다.
//   ① 필살 대결: 필살기가 나가기 직전 싸움이 멈춘다. 쏘는 쪽은 「힘껏!」, 맞는 쪽은 「받아쳐라!」. 오가는 바늘을 금빛 칸에 맞춰 누른다.
//      누르는 때는 저마다 제 화면에서 재고 결과(0 빗나감 · 1 좋다 · 2 완벽)만 명령 g 로 보낸다: 신호가 늦게 가도 손맛이 같다.
//      아무것도 누르지 않으면 엔진이 굴린다 (자동으로 보기만 해도 크게 손해 보지 않는다). 한 사람에 한 판 세 번까지.
//   ② 싸움터 뽑기: 판마다 다섯 가운데 하나. 두 사람에게 똑같이 걸린다. 싸움의 씨앗에서 정하니 실시간의 두 기기가 같다.
//   ③ 한마디: 정해진 말풍선 여섯 (명령 e). 싸움의 셈에는 들어가지 않는다. 글은 우리가 정한 것뿐이라 나쁜 말이 오갈 수 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.DUELFUN = {
  max: 3, gap: 7, live: 4.6, me: 3.2, foe: 0.9, show: 1.25, win: 3,
  atk: [1, 1.15, 1.3], def: [1, 0.75, 0.5], gauge: 25, uc: 20,
  idle: [0.5, 0.9], ai: [0.4, 0.8],            // 굴릴 때의 문턱: 이 밑이면 0, 이 밑이면 1, 위면 2 (idle = 안 누른 사람 · ai = 기록과 싸울 때의 상대)
  gold: 0.16, good: 0.42, sweep: 1.1, run: 2.75,    // 금빛 칸과 초록 칸의 너비(바의 몫) · 바늘이 한 번 건너가는 초 · 누를 수 있는 초
  bolt: 9, boltP: 0.05, spring: 0.03
};
var FIELD = DS.DUELFIELD = [
  { k: 'moon', n: '보름달', d: '필살기가 두 배 빨리 찬다', c: '#cfd8ff' },
  { k: 'spring', n: '맑은 샘', d: '마나가 훨씬 빨리 찬다', c: '#7fe0ff' },
  { k: 'ember', n: '달궈진 마당', d: '열기가 두 배 빨리 오른다', c: '#ff9a5a' },
  { k: 'thunder', n: '천둥 마당', d: '체력이 많은 쪽에 벼락이 친다', c: '#ffe45a' },
  { k: 'gamble', n: '승부사의 마당', d: '가위바위보의 기세가 두 배다', c: '#ff8ac0' }
];
var SAY = DS.DUELSAY = ['덤벼라!', '제법인데?', '깜짝이야!', 'ㅋㅋㅋ', '아직 안 끝났다!', '좋은 승부였다!'];
var DMG = { dmg: 1, chain: 1, wDmgN: 1 };
function hurts(K) { return !!K && !!K.ult && (K.eff || []).some(function (e) { return DMG[e.t]; }); }      // 고치거나 북돋우기만 하는 필살기에는 붙지 않는다
DS.duelFieldOf = function (seed) { return FIELD[(Math.imul((seed | 0) + 7, 2654435761 | 0) >>> 8) % FIELD.length]; };

DS.duelFun = function (D, o) {
  var sim = D.sim, step0 = D.step, hurt0 = sim.hurt, cast0 = sim.cast, hash0 = D.hash, cmd0 = D.cmd, heat0 = D.heat, S = DS.SKILLS;
  var C = D.cl = { n: { arA: 0, arB: 0 }, id: 0, at: 0, pass: null, log: [] }, boost = null; D.clash = null;
  var fd = D.field = DS.duelFieldOf(D.seed), zap = F.bolt;
  D.rpsK = fd.k === 'gamble' ? 2 : 1;
  if (fd.k === 'ember') D.heat = function () { return Math.min(DS.DUEL_HP.max, 1 + Math.floor(sim.t * 2 / DS.DUEL_HP.every)); };
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  sim.cast = function (u, id, tgt, free) {
    var K = S[id];
    if (free || !K || !K.ult || (u !== D.A && u !== D.B) || D.done || D.ko || D.clash || D.rps || D.wt < D.promptAt || C.n[u.id] >= F.max || sim.t < C.at || (C.pass && C.pass.by === u.id && sim.t < C.pass.until) || !hurts(K)) return cast0.call(this, u, id, tgt, free);
    if ((u.fx && u.fx.seal) || u.ult !== id || !((u.uc || 0) >= 100) || u.gauge < this.skCost(u, K) || (u.mp || 0) < DS.skMpU(u, K) || u.cd[id] > 0) return cast0.call(this, u, id, tgt, free);
    D.clash = { id: ++C.id, by: u.id, sk: id, tgt: tgt || null, t: 0, pick: { arA: null, arB: null }, res: null, wait: o.live ? F.live : F.me };
    return true;
  };
  sim.hurt = function (v, dmg, src, ho) {
    if (boost && dmg > 0 && sim.t < boost.until && side(src) === boost.by && side(v) !== boost.by) dmg = Math.max(1, Math.round(dmg * boost.mul));
    return hurt0.call(this, v, dmg, src, ho);
  };
  function limit(s) { return D.fast ? 0 : o.live ? F.live : s === o.me ? F.me : F.foe; }
  function roll(T) { var r = sim.rand(); return r < T[0] ? 0 : r < T[1] ? 1 : 2; }
  function tick(w) {
    var q = D.clash, def = q.by === 'arA' ? 'arB' : 'arA', u, v; q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) q.pick[s] = roll(o.live || s === o.me ? F.idle : F.ai); });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = Math.round(F.atk[q.pick[q.by]] * F.def[q.pick[def]] * 1000) / 1000; q.t = 0; C.log.push([q.id, q.by, q.pick.arA, q.pick.arB, q.res]);
      return;
    }
    if (!D.fast && q.t < F.show - 1e-6) return;
    u = q.by === 'arA' ? D.A : D.B; v = u === D.A ? D.B : D.A; D.clash = null; D.restPrompt(); C.n[u.id]++; C.at = sim.t + F.gap;
    boost = { by: u.id, until: sim.t + F.win, mul: q.res }; C.pass = { by: u.id, until: sim.t + F.win };
    if (q.pick[def] === 2) { v.gauge = Math.min(100, v.gauge + F.gauge); if (v.ult) v.uc = Math.min(100, (v.uc || 0) + F.uc); }
    cast0.call(sim, u, q.sk, q.tgt);      // 못 쏘게 되었으면 (멀어짐) 게이지가 남아 곧 다시 쏜다. 결과는 win 초 동안 그대로다
  }
  function field(el) {
    if (fd.k === 'moon') [D.A, D.B].forEach(function (u) { if (u.ult && u.uc < 100) u.uc = Math.min(100, u.uc + el * 100 / DS.ULT.charge); });
    else if (fd.k === 'spring') [D.A, D.B].forEach(function (u) { if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * F.spring * el); });
    else if (fd.k === 'thunder' && sim.t >= zap) {
      zap += F.bolt; var a = D.A.hp / D.A.mhp, b = D.B.hp / D.B.mhp, v = Math.abs(a - b) < 0.02 ? null : a > b ? D.A : D.B; if (!v) return;
      var n = Math.min(Math.round(v.mhp * F.boltP), Math.floor(v.hp) - 1); if (n > 0) { v.hp -= n; sim.emit({ t: 'duelzap', id: v.id, v: n }); }
    }
  }
  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (D.clash && !D.rps && !D.done) { D.wt += wall; tick(wall); return D.drainCombat(); }
    var was = sim.t, ev = step0(dt, one, wall), el = sim.t - was;
    if (el > 0 && !D.done && !D.ko) { field(el); ev = ev.concat(sim.drain()); }
    return ev;
  };
  D.clashPick = function (s, a, id) {
    var q = D.clash; a |= 0; if (!q || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false;
    q.pick[s] = a; return true;
  };
  if (cmd0) D.cmd = function (s, op, a, b) {
    s = s === 'arB' ? 'arB' : 'arA';
    if (op === 'g') return !D.done && D.clashPick(s, a, b);
    if (op === 'e') { a |= 0; if (a < 0 || a >= SAY.length) return false; sim.emit({ t: 'duelsay', id: s, i: a }); return true; }
    return cmd0(s, op, a, b);
  };
  if (hash0) D.hash = function () {
    var h = hash0(), q = D.clash;
    [C.id, C.n.arA, C.n.arB, q ? Math.round(q.t * 20) : -1, q && q.pick.arA != null ? q.pick.arA : 7, q && q.pick.arB != null ? q.pick.arB : 7, boost ? Math.round(boost.mul * 1000) : 0].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; });
    return h;
  };
  if (DS.duelPick) DS.duelPick(D, o);      // 8.4.0 비책 싸움 (duelpick.js)
  return D;
};
// 바늘의 자리 (0~1): 왼쪽에서 오른쪽, 다시 왼쪽. t = 창이 뜬 뒤의 초
DS.duelNeedle = function (t) { var x = (t / F.sweep) % 2; return x < 1 ? x : 2 - x; };
DS.duelZone = function (id, by) { return 0.3 + 0.4 * (((Math.imul(id * 31 + (by === 'arA' ? 5 : 11), 40503) >>> 4) % 101) / 100); };      // 금빛 칸의 가운데. 판마다 다르다
DS.duelGrade = function (x, z) { var d = Math.abs(x - z); return d <= F.gold / 2 ? 2 : d <= F.good / 2 ? 1 : 0; };

if (typeof document === 'undefined' || !DS.ui) return;
// ───────── 화면 ─────────
var U = DS.ui, esc = U.esc;
function A(k) { try { U.A(k); } catch (x) {} }
function H(n) { try { U.haptic(n); } catch (x) {} }
var W = { atk: '힘껏!', def: '받아쳐라!', atkS: '금빛에 맞춰 누르면 필살기가 세진다', defS: '금빛에 맞춰 누르면 절반만 맞는다', tap: '지금 누르기', wait: '상대를 기다리는 중', g: ['빗나갔다', '좋다!', '완벽!'], say: '한마디' };
function pct(q, s) { var a = s === q.by, m = a ? F.atk[q.pick[s]] : F.def[q.pick[s]], n = Math.round((m - 1) * 100); return a ? (n ? '피해 +' + n + '%' : '그대로 쏜다') : n ? '피해 ' + n + '%' : '그대로 맞는다'; }
// 매 프레임 (arena.js hud). st = { D, me, root, view, say, name, send(op,a,b), phase, live }
DS.duelFunView = function (st) {
  var D = st.D, root = st.root, stage = root.querySelector('.ar-stage'); if (!stage || !D.field) return;
  if (DS.duelPickView) DS.duelPickView(st);
  fieldView(st, stage); sayView(st, root);
  var q = D.done || D.rps ? null : D.clash, el = stage.querySelector('.df-cl');
  if (!q || st.phase !== 'fight') { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.className = 'df-cl'; stage.appendChild(el); }
  var me = st.me, atk = q.by === me, sig = q.id + (q.res == null ? 'c' : 'r'), now = performance.now();
  if (el._sig !== sig) {
    el._sig = sig;
    if (q.res == null) {
      el._t0 = now; el._hit = null; el._z = DS.duelZone(q.id, me); el.className = 'df-cl ' + (atk ? 'atk' : 'def'); el.dataset.ar = 'dfhit'; el.setAttribute('role', 'button');
      var K = DS.SKILLS[q.sk], z = el._z, sp = function (w, c) { return '<i class="' + c + '" style="left:' + ((z - w / 2) * 100).toFixed(1) + '%;width:' + (w * 100).toFixed(1) + '%"></i>'; };
      el.innerHTML = '<div class="df-c"><small>' + esc(st.name(q.by)) + ' · ' + esc(K ? K.name : '') + '</small><h3>' + (atk ? W.atk : W.def) + '</h3><p>' + (atk ? W.atkS : W.defS) + '</p><div class="df-bar">' + sp(F.good, 'z1') + sp(F.gold, 'z2') + '<u></u></div><b class="df-btn">' + W.tap + '</b></div>';
      if (st.fresh) st.fresh(); A('ultReady'); H(30);
    } else {
      delete el.dataset.ar; el.className = 'df-cl res'; var L = q.pick.arA, R = q.pick.arB, col = function (s, p) { return '<span class="df-r g' + p + '"><small>' + esc(st.name(s)) + '</small><b>' + W.g[p] + '</b><em>' + pct(q, s) + '</em></span>'; };
      el.innerHTML = '<div class="df-c"><div class="df-v">' + col('arA', L) + '<i>' + (q.by === 'arA' ? '▶' : '◀') + '</i>' + col('arB', R) + '</div></div>';
      var mine = q.pick[me]; A(mine === 2 ? 'crit' : mine ? 'ok' : 'tap'); H(mine === 2 ? 60 : 20); if (st.view && Math.max(L, R) === 2) st.view.shake = Math.max(st.view.shake || 0, 0.35);
      if (st.say) { var dn = q.by === 'arA' ? 'arB' : 'arA', dp = q.pick[dn], ap = q.pick[q.by]; st.say(dp === 2 && ap < 2 ? st.name(dn) + ', 완벽하게 받아칩니다!' : ap === 2 && dp < 2 ? st.name(q.by) + '의 필살기에 힘이 실립니다!' : ap === 2 ? '둘 다 완벽합니다! 관중석이 일어났습니다!' : '필살기가 날아갑니다!'); }
    }
    return;
  }
  if (q.res != null) return;
  var t = (now - el._t0) / 1000, u = el.querySelector('.df-bar u'), b = el.querySelector('.df-btn');
  if (el._hit == null && t < F.run) u.style.left = (DS.duelNeedle(t) * 100).toFixed(2) + '%';
  else if (!el._off) { el._off = sig; el.classList.add('off'); if (el._hit == null) b.textContent = W.wait; }
  if (el._off && el._off !== sig) el._off = null;
};
// 누른 순간 (arena.js onClick). 바늘의 자리는 제 화면에서 잰다
DS.duelFunHit = function (st) {
  var q = st.D.clash, el = st.root.querySelector('.df-cl'); if (!q || q.res != null || !el || el._hit != null) return;
  var t = (performance.now() - el._t0) / 1000; if (t < 0.12 || t >= F.run) return;
  var x = DS.duelNeedle(t), g = DS.duelGrade(x, el._z); if (!st.send('g', g, q.id)) return;
  el._hit = g; el.querySelector('.df-bar u').style.left = (x * 100).toFixed(2) + '%'; el.classList.add('hit', 'g' + g); el.querySelector('.df-btn').textContent = W.g[g]; A(g === 2 ? 'win' : g ? 'ok' : 'deny'); H(g === 2 ? 50 : 15);
};
// 싸움터 뽑기: 소개 카드 아래에서 이름이 돌아가다 멈춘다. 싸우는 동안에는 작은 이름표와 옅은 빛깔
function fieldView(st, stage) {
  var D = st.D, fd = D.field, c = stage.querySelector('.df-tag'), intro = stage.parentNode.querySelector('.ar-intro'), r = intro && intro.querySelector('.df-reel');
  if (intro && !r && st.phase === 'intro') { r = document.createElement('p'); r.className = 'df-reel'; r._t0 = performance.now(); r.innerHTML = '<small>이번 싸움터</small><b></b><em>&nbsp;</em>'; intro.appendChild(r); }
  if (r && !r._end) {
    var t = (performance.now() - r._t0) / 1000, calm = U.calm && U.calm(), stop = calm ? 0 : 1.05;
    if (t >= stop) { r._end = 1; r.classList.add('on'); r.style.setProperty('--c', fd.c); r.querySelector('b').textContent = fd.n; r.querySelector('em').textContent = fd.d; A('ok'); H(20); }
    else { var i = Math.floor(FIELD.length * 3.2 * Math.sqrt(t / stop)); if (r._i !== i) { r._i = i; r.querySelector('b').textContent = FIELD[i % FIELD.length].n; A('tap'); } }
  }
  if (!c) { c = document.createElement('div'); c.className = 'df-tag ' + fd.k; c.style.setProperty('--c', fd.c); c.innerHTML = '<i></i><b>' + esc(fd.n) + '</b>'; stage.appendChild(c); }
  if (st.phase === 'fight' && !c._said) { c._said = 1; setTimeout(function () { if (st.say && !D.done) st.say('이번 싸움터는 ' + fd.n + '. ' + fd.d + '.'); }, 5200); }
}
// 한마디: 싸움터 오른쪽 아래의 작은 단추. 누르면 여섯 줄이 펼쳐진다
var sayAt = 0;
function sayView(st, root) {
  var box = root.querySelector('.df-say'); if (box || st.phase !== 'fight') { if (box && st.D.done && !box._x) { box._x = 1; box.remove(); } return; } if (st.D.done) return;
  box = document.createElement('div'); box.className = 'df-say'; box.innerHTML = '<div class="df-sl" hidden>' + SAY.map(function (s, i) { return '<button data-ar="dfsay" data-i="' + i + '">' + esc(s) + '</button>'; }).join('') + '</div><button class="df-sb" data-ar="dfsay" aria-label="' + W.say + '">' + W.say + '</button>';
  root.querySelector('.ar-stage').appendChild(box);
}
DS.duelFunSay = function (st, t) {
  var box = t.closest('.df-say'), L = box.querySelector('.df-sl'); if (t.dataset.i == null) { L.hidden = !L.hidden; A('tap'); return; }
  var now = performance.now(); if (now - sayAt < 2500) { A('deny'); return; }
  if (!st.send('e', +t.dataset.i, 0)) return; sayAt = now; L.hidden = true; A('tap');
  if (!st.live) setTimeout(function () { if (!st.D.done && box.isConnected && Math.random() < 0.7) st.D.cmd(st.me === 'arA' ? 'arB' : 'arA', 'e', [0, 1, 3, 4][Math.floor(Math.random() * 4)], 0); }, 1100);
};
DS.duelFunEv = function (st, e) {
  var V = st.view, u = st.D.sim.byId[e.id]; if (!V || !u) return false;
  if (e.t === 'duelsay') { V.bark(u.id, SAY[e.i] || '', 2.2); return true; }
  if (e.t === 'duelzap') {
    try { V.shape({ k: 'bolt', x: u.x, y: u.y, dur: 0.3, pts: DS.VX.boltPts(u.x, u.y) }); V.light(u.x * 16 + 8, u.y * 16 + 6, 34, '#ffe45a', 0.7, 0.4); } catch (x) {}
    V.float(u.x, u.y, '벼락 ' + U.fmtN(e.v), '#ffe45a', { dy: -20, life: 1.2, s: 1.2 }); V.flashA = Math.max(V.flashA || 0, U.calm() ? 0 : 0.1); V.shake = Math.max(V.shake || 0, 0.25); A('zap'); return true;
  }
  return false;
};
var css = document.createElement('style'); css.id = 'dfCss';
css.textContent = '.df-cl{position:absolute;inset:0;z-index:6;display:grid;place-items:center;padding:12px;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;font-family:var(--f-ui);animation:dfIn .14s ease-out}.df-cl.atk{background:radial-gradient(circle at 50% 45%,rgba(120,40,16,.7),rgba(12,6,4,.9))}.df-cl.def{background:radial-gradient(circle at 50% 45%,rgba(16,60,120,.7),rgba(4,8,16,.9))}.df-cl.res{background:radial-gradient(circle at 50% 45%,rgba(50,40,20,.6),rgba(6,6,10,.85))}@keyframes dfIn{from{opacity:0}to{opacity:1}}' +
  '.df-c{width:100%;max-width:420px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.df-c>small{font-size:14px;line-height:20px;overflow-wrap:anywhere}.df-c h3{margin:0;padding:0;border:0;background:none;font-size:36px;line-height:44px;animation:dfPop .28s cubic-bezier(.3,1.6,.5,1)}.df-cl.atk h3{color:#ffb347;text-shadow:0 3px 0 #3a1204,0 0 18px rgba(255,140,40,.6)}.df-cl.def h3{color:#8fd0ff;text-shadow:0 3px 0 #04203a,0 0 18px rgba(80,170,255,.6)}.df-c p{margin:0;font-size:15px;line-height:21px;color:#f2ead8}@keyframes dfPop{from{transform:scale(1.8);opacity:0}to{transform:none;opacity:1}}' +
  '.df-bar{position:relative;width:min(100%,340px);height:38px;margin:6px 0;border-radius:12px;background:rgba(0,0,0,.6);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);overflow:hidden}.df-bar i{position:absolute;top:0;bottom:0}.df-bar .z1{background:linear-gradient(#5fbf6a,#2f7a3a)}.df-bar .z2{background:linear-gradient(#fff0a0,#f0b020);box-shadow:0 0 14px #ffd75e}.df-bar u{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 0 2px #14100a,0 0 12px #fff}' +
  '.df-btn{display:block;min-width:200px;padding:14px 20px;border-radius:16px;font-size:20px;line-height:26px;color:#1c1206;background:linear-gradient(#ffe9a8,#f0b83a);box-shadow:0 4px 0 #8a5a10}.df-cl:active .df-btn{transform:translateY(3px);box-shadow:0 1px 0 #8a5a10}.df-cl.off .df-btn{background:#39404e;color:#dfe6f2;box-shadow:none}.df-cl.hit.g2 .df-btn{background:linear-gradient(#fff6c8,#ffc93a);color:#1c1206;animation:dfPop .25s}.df-cl.hit.g1 .df-btn{background:linear-gradient(#b8ffc0,#4fbf62);color:#08240e}' +
  '.df-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}.df-v>i{font-style:normal;font-size:22px;color:#ffd75e}.df-r{display:grid;gap:4px;min-width:0;padding:14px 6px;border-radius:14px;background:rgba(10,12,20,.75);box-shadow:inset 0 0 0 2px rgba(255,255,255,.18);animation:dfPop .26s cubic-bezier(.3,1.5,.5,1)}.df-r small{font-size:14px;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.df-r b{font-size:25px;line-height:32px;color:#aab3c4}.df-r em{font-style:normal;font-size:15px;line-height:20px;color:#f2ead8}.df-r.g1 b{color:#8ff09c}.df-r.g2{box-shadow:inset 0 0 0 2px #ffd75e,0 0 22px rgba(255,215,94,.45)}.df-r.g2 b{color:#ffd75e}' +
  '.df-reel{grid-column:1/-1;justify-self:center;margin:10px 0 0;padding:8px 18px;min-width:220px;border-radius:14px;display:grid;justify-items:center;gap:0;text-align:center;color:var(--bone);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 2px rgba(255,255,255,.2)}.df-reel small{font-size:13px;line-height:18px;color:#c9c2b2}.df-reel b{font-size:22px;line-height:30px}.df-reel em{font-style:normal;font-size:14px;line-height:20px}.df-reel.on{box-shadow:inset 0 0 0 2px var(--c),0 0 20px -4px var(--c)}.df-reel.on b{color:var(--c);animation:dfPop .28s cubic-bezier(.3,1.5,.5,1)}' +
  '.df-tag{position:absolute;inset:0;z-index:2;pointer-events:none}.df-tag i{position:absolute;inset:0;opacity:.13;background:radial-gradient(circle at 50% 12%,var(--c),transparent 72%)}.df-tag b{position:absolute;left:8px;bottom:8px;padding:3px 10px;border-radius:12px;font:700 13px/19px var(--f-ui);color:var(--c);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 1px var(--c)}' +
  '#app .df-say{position:absolute;right:8px;bottom:8px;z-index:4;display:grid;justify-items:end;gap:6px}#app .df-say button{min-height:44px;padding:6px 14px;border:0;border-radius:14px;font:700 14px/20px var(--f-ui);color:#1d2230;background:#f6f2e6;box-shadow:0 2px 0 #7f8798}#app .df-say .df-sb{color:#f6f2e6;background:rgba(20,26,40,.88);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}#app .df-sl{display:grid;grid-template-columns:repeat(2,minmax(0,auto));gap:6px}' +
  '@media (max-height:640px){.df-c h3{font-size:28px;line-height:34px}.df-reel{margin-top:4px;padding:5px 14px}}@media (prefers-reduced-motion:reduce){.df-cl,.df-c h3,.df-r,.df-reel.on b{animation:none!important}}';
(document.head || document.documentElement).appendChild(css);
})();
