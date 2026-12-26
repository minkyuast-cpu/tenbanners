// 8.2.0 합동 필살기: 인연으로 이어진 두 위인(숨은 인연 · 작품 인연 · 단짝, wi_bond.js 의 u._wb.k)이 필살기를 이어 쓰면 둘이 함께 내리친다.
//   ① 한 사람이 필살기를 쓰면 J.win 초(싸움 시계) 동안 「합동 기회」가 열린다. 그동안 짝의 필살 게이지가 J.up 배로 찬다.
//   ② 짝이 그 안에 필살기를 쓰면 합동이다: 그 필살기의 피해 × J.k, 곧이어 둘이 함께 내리치는 한 방(둘레 J.r 칸, 많아야 J.max 명).
//   ③ 한 번 하면 J.gap 초 쉰다. 자동 전투도 똑같이 한다 (차면 쓰니 저절로 이어지기도 한다).
//   연무장 · 결투 · 하루 도전에는 인연이 없으니 걸리지 않는다. 11단은 혼자 나가니 걸리지 않는다. 저장에는 아무것도 남기지 않는다.
//   화면: 위쪽의 금빛 띠(누르면 짝이 바로 쓰거나 예약한다) · 필살기 단추의 금빛 · 둘의 초상 컷인(cutin.js 'joint') · 엇갈려 내리꽂히는 두 빛
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var J = DS.JOINT = { win: 10, gap: 14, up: 2, k: 1.25, hot: 2.6, at: 1.15, m: 1.25, r: 3, max: 5 };
var P = DS.Sim && DS.Sim.prototype; if (!P) return;
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function ok(u) { return !!u && !u.dead && !u.gone && !u.arena && u.side === 'ally' && u.role === 'cmd' && !!u._wb && !!u.ult; }
function bond(a, b) { var i; for (i = 0; i < a._wb.k.length; i++) if (b._wb.k.indexOf(a._wb.k[i]) >= 0) return a._wb.k[i]; return null; }
function mates(sim, u) { return sim.units.filter(function (v) { return v !== u && ok(v) && bond(u, v); }); }
// 지금 열린 기회: { by, t, ids } 또는 null
DS.jointOpen = function (sim) { var o = sim && sim._jo; if (!o || sim.result || sim.t - o.t > J.win) return null; return ok(sim.byId[o.by]) ? o : null; };
var cast0 = P.cast;
P.cast = keep(function (u, id, tgt) {
  var S = DS.SKILLS[id], full = u && (u.uc || 0) >= 100, r;
  if (!S || !S.ult || !full || !ok(u)) return cast0.apply(this, arguments);
  var o = DS.jointOpen(this), a = o && o.by !== u.id && o.ids.indexOf(u.id) >= 0 ? this.byId[o.by] : null, hot0 = this._jh;
  if (a) this._jh = { by: u.id, t: this.t + J.hot };      // 첫 박자가 쓰는 그 순간에 들어가는 필살기도 있다
  r = cast0.apply(this, arguments);
  if (!r) { this._jh = hot0; return r; }
  if (a) {
    var f = tgt || nearest(this, u) || u;
    this._jo = null; this._jw = this.t + J.gap; this._jq = { a: a.id, b: u.id, k: o.k[u.id], t: this.t + J.at, x: f.x, y: f.y, id: f.id };
    this.jointN = (this.jointN || 0) + 1; J.n = (J.n || 0) + 1; this.emit({ t: 'joint', a: a.id, b: u.id, k: o.k[u.id], sk: id });
  } else if (!this._jq && !(this.t < (this._jw || 0))) {
    var ms = mates(this, u); if (ms.length) { var k = {}; ms.forEach(function (v) { k[v.id] = bond(u, v); }); this._jo = { by: u.id, t: this.t, ids: ms.map(function (v) { return v.id; }), k: k }; this.emit({ t: 'jointOpen', id: u.id, ids: this._jo.ids.slice() }); }
  }
  return r;
}, cast0);
function foes(sim) { return sim.units.filter(function (v) { return v.side === 'enemy' && !v.dead && v.aggro !== false && !v.veil && !(v._invT > sim.t); }); }
function nearest(sim, u) { var b = null, d0 = 99; foes(sim).forEach(function (v) { var d = Math.abs(v.x - u.x) + Math.abs(v.y - u.y); if (d < d0) { d0 = d; b = v; } }); return b; }
var hurt0 = P.hurt;
P.hurt = keep(function (v, dmg, src, o) {
  if (this._jh && dmg > 0 && src && src.id === this._jh.by && v && v.side !== src.side && this.t < this._jh.t) dmg = Math.max(1, Math.round(dmg * J.k));
  return hurt0.call(this, v, dmg, src, o);
}, hurt0);
var up0 = P.ultUp;
P.ultUp = keep(function (u) { var r = up0.apply(this, arguments), o = this._jo; return o && o.ids.indexOf(u.id) >= 0 && DS.jointOpen(this) ? r * J.up : r; }, up0);
function strike(sim, q) {
  var a = sim.byId[q.a], b = sim.byId[q.b], src = b && !b.dead ? b : a && !a.dead ? a : null; if (!src || sim.result) return;
  var c = q.id && sim.byId[q.id] && !sim.byId[q.id].dead && sim.byId[q.id].side === 'enemy' ? sim.byId[q.id] : null; if (c) { q.x = c.x; q.y = c.y; }
  var L = foes(sim).map(function (v) { return { v: v, d: Math.abs(v.x - q.x) + Math.abs(v.y - q.y) }; }).filter(function (o) { return o.d <= J.r; });
  if (!L.length) { var n = nearest(sim, src); if (n && Math.abs(n.x - src.x) + Math.abs(n.y - src.y) <= 7) { q.x = n.x; q.y = n.y; L = [{ v: n, d: 0 }]; } }      // 첫 적이 이미 쓰러졌으면 가까운 적에게
  L.sort(function (x, y) { return x.d - y.d; }); L = L.slice(0, J.max);
  sim.emit({ t: 'jointHit', a: q.a, b: q.b, x: q.x, y: q.y, ids: L.map(function (o) { return o.v.id; }) });
  L.forEach(function (o) { var n = 0; [a, b].forEach(function (u) { if (u && !u.dead) n += sim.calc(u, o.v, J.m); }); if (n > 0) sim.hurt(o.v, Math.round(n), src, {}); });
}
var tick0 = P.tick;
P.tick = keep(function () { var r = tick0.apply(this, arguments), q = this._jq; if (q && this.t >= q.t) { this._jq = null; strike(this, q); } return r; }, tick0);

if (typeof document === 'undefined' || !DS.ui || !DS.View) return;
// ───────── 화면 ─────────
var U = DS.ui, esc = U.esc, G = DS.G, V = DS.View.prototype;
var T = DS.JOINT_TXT = { bar: '합동 기회', go: '{b}의 필살기를 이어 쓰자', wait: '{b}의 필살기가 차는 중 {p}%', rsv: '{b}의 필살기 예약', float: '합동!', tag: '합동 필살기' };
function A(k) { try { U.A(k); } catch (x) {} }
function nm(u) { return (u && u.name) || ''; }
function bondName(k) { var B = null; [DS.WI_BOND, DS.WI_WORK, DS.WI_DUO].forEach(function (L) { (L || []).forEach(function (b) { if (b.k === k) B = b; }); }); return B ? B.n : ''; }
DS.jointName = bondName;
// 두 빛이 엇갈려 내리꽂힌 뒤, 금빛 고리가 번진다
var X = DS.skfx;
if (X && X.kind) X.kind('joint_fall', { L: 1, draw: function (g, p, f, time, W, x, y) {
  var el = f * p.dur, d = Math.min(1, el / 0.22), a = Math.min(1, (1 - f) * 2.4), i, s, h = 118, w;
  g.save();
  for (i = 0; i < 2; i++) {
    s = i ? 1 : -1; var x0 = x + s * 74, y0 = y - h, x1 = x0 + (x - x0) * d, y1 = y0 + (y - y0) * d; w = 9 * (1 - f * 0.8);
    var nx = (y1 - y0), ny = -(x1 - x0), L = Math.sqrt(nx * nx + ny * ny) || 1; nx /= L; ny /= L;
    [[p.c2, 1.5, 0.45], [i ? p.cb : p.ca, 1, 0.95], ['#ffffff', 0.36, 1]].forEach(function (q) { g.globalAlpha = a * q[2]; g.fillStyle = q[0]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + nx * w * q[1], y1 + ny * w * q[1]); g.lineTo(x1 + (x1 - x0) / L * 16, y1 + (y1 - y0) / L * 16); g.lineTo(x1 - nx * w * q[1], y1 - ny * w * q[1]); g.closePath(); g.fill(); });
  }
  if (el > 0.2) {
    var u = Math.min(1, (el - 0.2) / 0.55), R = 12 + 62 * (1 - Math.pow(1 - u, 3)); g.globalAlpha = a * (1 - u * 0.5); g.lineWidth = 5 * (1 - u) + 1.2; g.strokeStyle = '#ffd75e'; g.beginPath(); g.ellipse(x, y + 4, R, R * 0.42, 0, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 2; g.strokeStyle = '#fff6d0'; g.beginPath(); g.ellipse(x, y + 4, R * 0.66, R * 0.28, 0, 0, Math.PI * 2); g.stroke();
    if (!W.calmN) for (i = 0; i < 10; i++) { s = i * 0.628 + 0.3; var r2 = 10 + 46 * u; g.globalAlpha = a * (1 - u); g.fillStyle = i % 2 ? p.ca : p.cb; g.beginPath(); g.arc(x + Math.cos(s) * r2, y - 4 + Math.sin(s) * r2 * 0.6 - 16 * u, 3 * (1 - u) + 0.8, 0, Math.PI * 2); g.fill(); }
  }
  g.restore();
} });
function colOf(u) { var ch = G.save && u && G.save.chars[u.ch]; return (ch && DS.FLAG && DS.FLAG[ch.cls]) || '#8fd0ff'; }
var h0 = V.handle1;
V.handle1 = function (e, sim) {
  try {
    if (e.t === 'jointOpen') { if (sim === G.sim) { (e.ids || []).forEach(function (id) { var v = sim.byId[id]; if (v && !v.dead) this.float(v.x, v.y, T.bar, '#ffd75e', { dy: -22, life: 1.5, s: 1 }); }, this); A('ultReady'); bar(true); } }
    else if (e.t === 'joint') {
      var a = sim.byId[e.a], b = sim.byId[e.b];
      if (sim === G.sim) { bar(false); if (DS.cutin) DS.cutin('joint', { a: a, b: b, name: bondName(e.k) || T.tag, tag: T.tag }); try { U.haptic(40); } catch (x) {} }
      if (b) this.float(b.x, b.y, T.float, '#ffd75e', { dy: -26, life: 1.6, s: 1.4 });
    } else if (e.t === 'jointHit') {
      var ua = sim.byId[e.a], ub = sim.byId[e.b], cm = this.calmN;
      if (this.onScreen(e.x, e.y) && this.skfx && X && X.KINDS && X.KINDS.joint_fall) { this.skfx.push({ k: 'joint_fall', L: 1, sd: 1, x: e.x, y: e.y, t: 0, dur: cm ? 0.6 : 1.05, ca: colOf(ua), cb: colOf(ub), c2: '#ffb93a' }); }
      if (!cm) { this.shake = Math.max(this.shake || 0, 0.4); this.flashA = Math.max(this.flashA || 0, 0.1); } if (this.hitStop) this.hitStop(0.08); A('meteorHit');
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return h0.apply(this, arguments);
};
// 위쪽 띠: 기회가 열린 동안만. 누르면 짝이 이어 쓴다
var barAt = 0;
function mate(sim) { var o = DS.jointOpen(sim), best = null; if (!o) return null; o.ids.forEach(function (id) { var v = sim.byId[id]; if (ok(v) && !(v.fx && v.fx.seal) && (!best || (v.uc || 0) > (best.uc || 0))) best = v; }); return best; }
function bar(on) {
  var el = document.getElementById('jointbar'), sim = G.sim, v = on ? mate(sim) : null, sg = document.getElementById('s-game');
  if (!v || !sg || (G.quiet && !DS.jointForce)) { if (el) el.remove(); btn(null); return; }
  if (!el) { el = document.createElement('button'); el.id = 'jointbar'; el.type = 'button'; el.innerHTML = '<b></b><span></span><i><u></u></i>'; el.addEventListener('click', tap); sg.appendChild(el); }
  var full = (v.uc || 0) >= 100, tx = (v.rsvU ? T.rsv : full ? T.go : T.wait).replace('{b}', nm(v)).replace('{p}', Math.floor(v.uc || 0)), o = DS.jointOpen(sim);
  if (el._id !== v.id) { el._id = v.id; el.querySelector('b').textContent = T.bar; }
  var sp = el.querySelector('span'); if (sp.textContent !== tx) sp.textContent = tx; el.classList.toggle('full', full); el.querySelector('u').style.width = Math.max(0, 100 - (sim.t - o.t) / J.win * 100).toFixed(1) + '%'; btn(v);
}
function btn(v) { [].forEach.call(document.querySelectorAll('#acts .act.ult'), function (b) { var hit = !!v && (G.sel === v.id); if (b.classList.contains('joint') !== hit) b.classList.toggle('joint', hit); }); }
function tap() {
  var sim = G.sim, v = mate(sim); if (!v) { bar(false); return; }
  if (v.rsvU) return;
  if (v.auto || (v.uc || 0) < 100) { sim.reserveUlt(v.id, true); A('ok'); } else { DS.select(v.id); if (!DS.fireUlt()) sim.reserveUlt(v.id, true); }
  bar(true);
}
DS.jointTap = tap;
var fr0 = V.frame;
V.frame = function () { var r = fr0.apply(this, arguments), n; if (this === G.view && (n = performance.now()) - barAt > 160) { barAt = n; try { if (G.sim && G.sim._jo) bar(!!DS.jointOpen(G.sim)); else if (document.getElementById('jointbar')) bar(false); } catch (x) { if (DS.DEBUG) throw x; } } return r; };
var css = document.createElement('style'); css.id = 'jointCss';
css.textContent = '#jointbar{position:absolute;left:50%;top:29%;z-index:7;transform:translateX(-50%);min-width:236px;max-width:calc(100% - 24px);min-height:48px;padding:6px 16px 10px;border:0;border-radius:16px;display:grid;justify-items:center;gap:0;font-family:var(--f-ui);color:#ffe9b0;background:linear-gradient(#4a3308f2,#241803f2);box-shadow:inset 0 0 0 2px #d9a336,0 6px 18px #0009;animation:jbIn .22s cubic-bezier(.3,1.5,.5,1)}#jointbar b{font-size:15px;line-height:20px;color:#ffd75e}#jointbar span{font-size:15px;line-height:21px;text-align:center;overflow-wrap:anywhere}#jointbar i{position:absolute;left:14px;right:14px;bottom:4px;height:4px;border-radius:2px;background:#0008;overflow:hidden}#jointbar u{display:block;height:100%;background:#ffd75e}#jointbar.full{color:#241803;background:linear-gradient(#ffeaa6,#f0b62f);box-shadow:inset 0 0 0 2px #fff3c4,0 0 24px #ffc94a88}#jointbar.full b{color:#6b3a00}#jointbar.full u{background:#8a4a00}@keyframes jbIn{from{transform:translateX(-50%) scale(.7);opacity:0}to{transform:translateX(-50%);opacity:1}}' +
  '#acts .act.ult.joint{box-shadow:0 0 0 2px #ffd75e,0 0 18px #ffc94aaa}#acts .act.ult.joint::after{content:"합동!";position:absolute;left:50%;top:-10px;transform:translateX(-50%);padding:0 8px;border-radius:9px;font:700 13px/18px var(--f-ui);color:#241803;background:#ffd75e;white-space:nowrap;pointer-events:none}@media (prefers-reduced-motion:reduce){#jointbar{animation:none}}html.calm #jointbar{animation:none}';
(document.head || document.documentElement).appendChild(css);
})();
