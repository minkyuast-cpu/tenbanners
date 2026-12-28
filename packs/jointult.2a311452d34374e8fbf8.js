





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var J = DS.JOINT = { win: 10, gap: 14, up: 2, k: 1.25, hot: 2.6, at: 1.15, m: 1.25, r: 3, max: 5 };
var P = DS.Sim && DS.Sim.prototype; if (!P) return;
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function ok(u) { return !!u && !u.dead && !u.gone && !u.arena && u.side === 'ally' && u.role === 'cmd' && !!u._wb && !!u.ult; }

J.FIN = { peach: '꽃비 세 칼', three: '세 번의 물결', doctors: '세 개의 침', joseon: '별시계', goguryeo: '하늘 화살', force: '빛과 그림자', ice: '불꽃과 고드름', breath: '물의 고리', camelot: '둥근 별', troy: '무너지지 않는 벽', imjin: '구르는 바위', fists: '세 주먹' };
function bond(a, b) { var i; for (i = 0; i < a._wb.k.length; i++) if (J.FIN[a._wb.k[i]] && b._wb.k.indexOf(a._wb.k[i]) >= 0) return a._wb.k[i]; for (i = 0; i < a._wb.k.length; i++) if (b._wb.k.indexOf(a._wb.k[i]) >= 0) return a._wb.k[i]; return null; }
function mates(sim, u) { return sim.units.filter(function (v) { return v !== u && ok(v) && bond(u, v); }); }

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
  if (this._jh && dmg > 0 && src && src.id === this._jh.by && v && v.side !== src.side && this.t < this._jh.t) dmg = o && o.pool ? DS.tempoRound(o.pool,'joint',dmg*J.k) : Math.max(1, Math.round(dmg * J.k));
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
  sim.emit({ t: 'jointHit', a: q.a, b: q.b, k: q.k, x: q.x, y: q.y, ids: L.map(function (o) { return o.v.id; }) });
  L.forEach(function (o) { var n = 0; [a, b].forEach(function (u) { if (u && !u.dead) n += sim.calc(u, o.v, J.m); }); if (n > 0) sim.hurt(o.v, Math.round(n), src, {}); });
}
var tick0 = P.tick;
P.tick = keep(function () { var r = tick0.apply(this, arguments), q = this._jq; if (q && this.t >= q.t) { this._jq = null; strike(this, q); } return r; }, tick0);

if (typeof document === 'undefined' || !DS.ui || !DS.View) return;

var U = DS.ui, esc = U.esc, G = DS.G, V = DS.View.prototype;
var T = DS.JOINT_TXT = { bar: '합동 기회', go: '{b}의 필살기를 이어 쓰자', wait: '{b}의 필살기가 차는 중 {p}%', rsv: '{b}의 필살기 예약', float: '합동!', tag: '합동 필살기' };
function A(k) { try { U.A(k); } catch (x) {} }
function nm(u) { return (u && u.name) || ''; }
function bondName(k) { var B = null; [DS.WI_BOND, DS.WI_WORK, DS.WI_DUO].forEach(function (L) { (L || []).forEach(function (b) { if (b.k === k) B = b; }); }); return B ? B.n : ''; }
DS.jointName = bondName;

var PI2 = Math.PI * 2;
function tri(g, L) { g.beginPath(); g.moveTo(L[0], L[1]); for (var i = 2; i < L.length; i += 2) g.lineTo(L[i], L[i + 1]); g.closePath(); g.fill(); }
function beam(g, x0, y0, x1, y1, w, c, a) { [[c, w, a * 0.9], ['#ffffff', w * 0.4, a]].forEach(function (q) { g.globalAlpha = q[2]; g.strokeStyle = q[0]; g.lineWidth = q[1]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }); }
function cutter(g, x0, y0, x1, y1, w, c, a) {      // 끝이 뾰족한 날: (x0, y0) 자루 쪽 → (x1, y1) 칼끝
  var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, bx = x1 - dx / L * w * 2.4, by = y1 - dy / L * w * 2.4;
  [[c, 1], ['#ffffff', 0.42]].forEach(function (q) { var k = w * q[1]; g.globalAlpha = a; g.fillStyle = q[0]; tri(g, [x0 + nx * k * 0.35, y0 + ny * k * 0.35, bx + nx * k, by + ny * k, x1, y1, bx - nx * k, by - ny * k, x0 - nx * k * 0.35, y0 - ny * k * 0.35]); });
}
function r1(n) { n = Math.sin(n * 127.1) * 43758.5453; return n - Math.floor(n); }
function out(t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return 1 - Math.pow(1 - t, 3); }
var FD = DS.jointFin = {
  peach: function (g, p, el, a, x, y) {      // 세 칼이 차례로 꽂히고 꽃비가 흩날린다
    [[-70, -112, '#7fd8a8'], [70, -112, '#ff8a7a'], [0, -140, '#ffd75e']].forEach(function (q, i) { var d = out((el - i * 0.1) / 0.16); if (d > 0) cutter(g, x + q[0] * (1.05 - d * 0.05), y + q[1], x + q[0] * (1 - d), y + q[1] * (1 - d) + 6, 9, q[2], a); });
    for (var i = 0; i < 26; i++) { var t = el * (0.7 + r1(i) * 0.6), an = r1(i + 9) * PI2 + t * 2, R = 14 + t * 70; g.save(); g.translate(x + Math.cos(an) * R, y - 26 + Math.sin(an) * R * 0.7 + t * 12); g.rotate(an * 2 + t * 5); g.globalAlpha = a; g.fillStyle = i % 3 ? '#ffb3cc' : '#ffe0ea'; g.beginPath(); g.ellipse(0, 0, 5, 3, 0, 0, PI2); g.fill(); g.restore(); }
  },
  three: function (g, p, el, a, x, y) {      // 물결 셋이 밀려와 덮친다
    for (var i = 0; i < 3; i++) { var t = (el - i * 0.13) / 0.42; if (t <= 0) continue; var k = out(t), X = x - 96 + k * (96 + i * 14), H = (30 + i * 13) * (1 - Math.max(0, t - 1) * 0.5); g.globalAlpha = a * 0.92; g.fillStyle = ['#2f7ac0', '#46a0dc', '#8ad4f4'][i]; g.beginPath(); g.moveTo(X - 62, y + 10); g.quadraticCurveTo(X - 24, y - H * 0.6, X + 8, y - H); g.quadraticCurveTo(X + 36, y - H * 0.94, X + 30, y - H * 0.5); g.quadraticCurveTo(X + 16, y - H * 0.66, X + 14, y - H * 0.3); g.quadraticCurveTo(X + 20, y - 4, X + 46, y + 10); g.closePath(); g.fill(); g.strokeStyle = '#f0fbff'; g.lineWidth = 3; g.beginPath(); g.moveTo(X - 24, y - H * 0.42); g.quadraticCurveTo(X - 6, y - H * 0.9, X + 8, y - H); g.quadraticCurveTo(X + 34, y - H * 0.94, X + 30, y - H * 0.52); g.stroke(); }
  },
  doctors: function (g, p, el, a, x, y) {      // 긴 침 셋이 곧게 꽂히고 맥이 뛴다
    for (var i = 0; i < 3; i++) { var d = out((el - i * 0.09) / 0.13), X = x + (i - 1) * 26, Y = y - 150 + 128 * d + Math.abs(i - 1) * 4; if (d <= 0) continue; beam(g, X, Y - 62, X, Y + 20, 5, '#8af0c0', a); g.fillStyle = '#ffd75e'; g.beginPath(); g.arc(X, Y - 64, 6, 0, PI2); g.fill(); }
    if (el > 0.3) { var k = Math.min(1, (el - 0.3) / 0.35), L = [[-76, 0], [-34, 0], [-22, -24], [-8, 22], [6, -34], [20, 12], [30, 0], [76, 0]], n = Math.ceil(k * 7); g.globalAlpha = a; g.strokeStyle = '#c8ffe4'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + L[0][0], y - 12); for (i = 1; i <= n; i++) g.lineTo(x + L[i][0], y - 12 + L[i][1]); g.stroke(); }
  },
  joseon: function (g, p, el, a, x, y) {      // 하늘의 톱니바퀴가 돌다 종처럼 내려친다
    var d = out(el / 0.3), Y = y - 104 + 84 * d, i; [[44, 1, '#f0c050'], [25, -1.6, '#ffe9a8']].forEach(function (q) { g.save(); g.translate(x, Y); g.scale(1, 0.62); g.rotate(el * 3.4 * q[1]); g.globalAlpha = a; g.strokeStyle = q[2]; g.fillStyle = q[2]; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, q[0], 0, PI2); g.stroke(); for (i = 0; i < 12; i++) { g.rotate(PI2 / 12); g.fillRect(q[0] + 1, -4, 9, 8); } g.restore(); });
    for (i = 0; i < 12; i++) { var an = i / 12 * PI2 - Math.PI / 2, on = el * 16 > i; g.globalAlpha = a * (on ? 1 : 0.2); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x + Math.cos(an) * 66, Y + Math.sin(an) * 41, on ? 4 : 2, 0, PI2); g.fill(); }
  },
  goguryeo: function (g, p, el, a, x, y) {      // 화살이 하늘에서 줄지어 쏟아진다
    for (var i = 0; i < 9; i++) { var d = (el - i * 0.045) / 0.17, X = x + (r1(i + 3) - 0.5) * 96, Y = y + (r1(i + 7) - 0.5) * 26; if (d <= 0) continue; d = Math.min(1, d); var X0 = X + 44 * (1 - d), Y0 = Y - 160 * (1 - d); g.globalAlpha = a; g.strokeStyle = i % 3 ? '#ffe9b0' : '#ff9a6a'; g.lineWidth = 4; g.beginPath(); g.moveTo(X0 + 12, Y0 - 44); g.lineTo(X0, Y0); g.stroke(); g.fillStyle = '#ffffff'; tri(g, [X0 - 4, Y0 - 9, X0 + 6, Y0 - 7, X0 - 2, Y0 + 5]); g.fillStyle = '#e8583a'; tri(g, [X0 + 12, Y0 - 44, X0 + 5, Y0 - 54, X0 + 12, Y0 - 51, X0 + 20, Y0 - 58]); }
  },
  force: function (g, p, el, a, x, y) {      // 초록 빛칼과 붉은 빛칼이 휘둘러져 한가운데서 엇갈린다
    [[-1, '#58f08a', 0], [1, '#ff4a4a', 0.08]].forEach(function (q) { var d = out((el - q[2]) / 0.24), s = q[0], hx = x + s * 60, hy = y + 14, i; if (d <= 0) return; for (i = 6; i >= 0; i--) { var b = 1.9 - 1.28 * Math.max(0, d - i * 0.07 * (el < 0.5 ? 1 : 0)), tx = hx - s * Math.cos(b) * 138, ty = hy - Math.sin(b) * 138; if (i && el > 0.5) continue; beam(g, hx, hy, tx, ty, i ? 7 : 10, q[1], a * (i ? 0.14 : 1)); } g.globalAlpha = a; g.strokeStyle = '#3a3e4c'; g.lineWidth = 9; g.beginPath(); g.moveTo(hx, hy); g.lineTo(hx + s * Math.cos(1.9 - 1.28 * d) * 20, hy + Math.sin(1.9 - 1.28 * d) * 20); g.stroke(); });
    if (el > 0.26 && el < 0.7) { var k = 1 - (el - 0.26) / 0.44; g.globalAlpha = a * k; g.fillStyle = '#ffffff'; for (var n = 0; n < 4; n++) { var an = n * Math.PI / 4 + 0.3; tri(g, [x + Math.cos(an + 1.57) * 5, y - 22 + Math.sin(an + 1.57) * 5, x + Math.cos(an) * 54 * k, y - 22 + Math.sin(an) * 54 * k, x - Math.cos(an + 1.57) * 5, y - 22 - Math.sin(an + 1.57) * 5, x - Math.cos(an) * 54 * k, y - 22 - Math.sin(an) * 54 * k]); } }
  },
  ice: function (g, p, el, a, x, y) {      // 왼쪽은 불길, 오른쪽은 고드름
    var i, k = out(el / 0.34); for (i = 0; i < 7; i++) { var X = x - 8 - i * 11, H = (62 - i * 5) * k * (0.8 + 0.2 * Math.sin(el * 22 + i * 2)); [['#e8502a', 1], ['#ffb040', 0.66], ['#fff3b0', 0.34]].forEach(function (q) { g.globalAlpha = a * 0.94; g.fillStyle = q[0]; g.beginPath(); g.moveTo(X - 10 * q[1], y + 8); g.quadraticCurveTo(X - 13 * q[1], y - H * 0.4 * q[1], X + 3, y - H * q[1]); g.quadraticCurveTo(X + 13 * q[1], y - H * 0.4 * q[1], X + 10 * q[1], y + 8); g.closePath(); g.fill(); }); }
    for (i = 0; i < 7; i++) { X = x + 8 + i * 11; H = (70 - i * 5) * k; g.globalAlpha = a; g.fillStyle = '#7cc8f0'; tri(g, [X - 8, y + 8, X + (i % 2 ? 4 : -3), y - H, X + 8, y + 8]); g.fillStyle = '#eafaff'; tri(g, [X - 4, y + 8, X + (i % 2 ? 4 : -3), y - H, X + 1, y + 8]); }
  },
  breath: function (g, p, el, a, x, y) {      // 물줄기가 돌며 감아올린다
    for (var j = 0; j < 3; j++) { g.globalAlpha = a * (1 - j * 0.12); g.strokeStyle = ['#2a6cc4', '#58b4f0', '#e8faff'][j]; g.lineWidth = [15, 9, 3][j]; g.beginPath(); for (var i = 0; i <= 44; i++) { var t = i / 44; if (t > el / 0.5) break; var an = t * Math.PI * 5 + el * 3, R = 60 - t * 34; g.lineTo(x + Math.cos(an) * R, y + 8 - t * 104 + Math.sin(an) * R * 0.34); } g.stroke(); }
    for (i = 0; i < 12; i++) { g.globalAlpha = a; g.fillStyle = '#d4f4ff'; g.beginPath(); g.arc(x + (r1(i) - 0.5) * 128, y - r1(i + 4) * 100 * Math.min(1, el * 2), 2 + r1(i + 8) * 3, 0, PI2); g.fill(); }
  },
  camelot: function (g, p, el, a, x, y, d) {      // 큰 칼 하나가 둥근 별자리 한가운데 꽂힌다
    var Y = y - 150 + 146 * out(el / 0.22), i, k = out((el - 0.2) / 0.4); if (k > 0) { g.globalAlpha = a; g.strokeStyle = '#ffe28a'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + 4, 70 * k, 28 * k, 0, 0, PI2); g.stroke(); for (i = 0; i < 12; i++) { var an = i / 12 * PI2 + el * 0.8, X = x + Math.cos(an) * 70 * k, Z = y + 4 + Math.sin(an) * 28 * k; g.fillStyle = '#fffbe0'; tri(g, [X - 5, Z, X, Z - 9, X + 5, Z, X, Z + 9]); } }
    g.globalAlpha = a; g.fillStyle = '#dfe8f8'; tri(g, [x - 9, Y - 84, x + 9, Y - 84, x + 8, Y - 14, x, Y, x - 8, Y - 14]); g.fillStyle = '#ffffff'; tri(g, [x - 2, Y - 84, x + 2, Y - 84, x, Y - 4]); g.fillStyle = '#f0c050'; g.fillRect(x - 24, Y - 91, 48, 8); g.fillRect(x - 4, Y - 112, 8, 22); g.beginPath(); g.arc(x, Y - 115, 6, 0, PI2); g.fill();
  },
  troy: function (g, p, el, a, x, y) {      // 벽 셋이 솟아 사방에서 조인다
    [[-1, 0], [1, 0.07], [0, 0.16]].forEach(function (q) { var k = out((el - q[1]) / 0.2), X = x + q[0] * (92 - 40 * out((el - 0.28) / 0.24)), H = 84 * k; if (k <= 0) return; g.globalAlpha = a; g.fillStyle = '#6a5a50'; g.fillRect(X - 24, y + 8 - H, 48, H); g.fillStyle = '#c8b090'; g.fillRect(X - 24, y + 8 - H, 44, Math.max(0, H - 4)); g.fillStyle = '#8a7460'; for (var r = 0; r < 5; r++) { if (r * 17 > H) break; g.fillRect(X - 24, y + 8 - H + r * 17, 44, 2.4); g.fillRect(X - 14 + (r % 2) * 17, y + 8 - H + r * 17, 2.4, 17); } g.fillStyle = '#c8b090'; for (r = 0; r < 3; r++) g.fillRect(X - 24 + r * 16, y - 2 - H, 11, 11); });
  },
  imjin: function (g, p, el, a, x, y) {      // 바위가 구르고 붉은 옷자락이 가른다
    for (var i = 0; i < 6; i++) { var d = (el - i * 0.06) / 0.24, X = x + (r1(i + 2) - 0.5) * 104, S = 11 + r1(i) * 9; if (d <= 0) continue; d = Math.min(1, d); var Y = y - 130 * (1 - d * d) + (d >= 1 ? -Math.abs(Math.sin((el - 0.3) * 9 + i)) * 7 : 0); g.save(); g.translate(X, Y); g.rotate(el * 6 * (i % 2 ? 1 : -1)); g.globalAlpha = a; g.fillStyle = '#5a4c44'; g.beginPath(); for (var j = 0; j < 8; j++) { var an = j / 8 * PI2, R = S * (0.82 + r1(i * 9 + j) * 0.3); g.lineTo(Math.cos(an) * R, Math.sin(an) * R); } g.closePath(); g.fill(); g.fillStyle = '#a8968a'; g.beginPath(); g.ellipse(-S * 0.25, -S * 0.3, S * 0.5, S * 0.36, 0, 0, PI2); g.fill(); g.restore(); }
    var k = out((el - 0.34) / 0.22); if (k > 0) { g.globalAlpha = a; [['#a81c18', 34], ['#e8402c', 24], ['#ffc0a0', 8]].forEach(function (q) { var X = x - 88 + 176 * k, Y = y - 62 + 56 * k; g.fillStyle = q[0]; g.beginPath(); g.moveTo(x - 88, y - 62); g.quadraticCurveTo(x - 30 * k, y - 34 + q[1], X, Y); g.quadraticCurveTo(x - 10 * k, y - 40, x - 88, y - 62); g.closePath(); g.fill(); }); }
  },
  fists: function (g, p, el, a, x, y) {      // 주먹 자국 셋이 연달아 터진다
    [[-34, -34, '#ffd75e', 0], [36, -28, '#7af0b0', 0.14], [0, -6, '#ff8a5a', 0.28]].forEach(function (q, n) { var t = el - q[3]; if (t <= 0) return; var k = out(t / 0.18), R = (n === 2 ? 46 : 32) * k, X = x + q[0], Y = y + q[1], i; g.save(); g.translate(X, Y); g.globalAlpha = a * Math.max(0, 1 - Math.max(0, t - 0.3) * 1.2); g.fillStyle = q[2]; g.beginPath(); for (i = 0; i < 20; i++) { var an = i / 20 * PI2, r = R * (i % 2 ? 0.55 : 1.25 + r1(i + n) * 0.35); g.lineTo(Math.cos(an) * r, Math.sin(an) * r); } g.closePath(); g.fill(); g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(0, 0, R * 0.62, 0, PI2); g.fill(); g.scale(R / 46, R / 46); g.fillStyle = '#7a3c1c'; g.fillRect(-21, -13, 42, 30); for (i = 0; i < 4; i++) { g.beginPath(); g.arc(-15.5 + i * 10.4, -13, 6.4, 0, PI2); g.fill(); } g.fillStyle = '#ffd0a0'; g.fillRect(-18.5, -12, 37, 26); for (i = 0; i < 4; i++) { g.beginPath(); g.arc(-15.5 + i * 10.4, -12, 4.6, 0, PI2); g.fill(); } g.fillStyle = '#7a3c1c'; for (i = 1; i < 4; i++) g.fillRect(-21.4 + i * 10.4, -14, 1.8, 15); g.fillRect(-20, 1, 30, 2); g.fillStyle = '#ffd0a0'; g.fillRect(-18, 4, 25, 8); g.restore(); });
  }
};

var X = DS.skfx;
if (X && X.kind) X.kind('joint_fall', { L: 1, draw: function (g, p, f, time, W, x, y) {
  var el = f * p.dur, d = Math.min(1, el / 0.22), a = Math.min(1, (1 - f) * 2.4), i, s, h = 118, w;
  g.save(); g.lineCap = g.lineJoin = 'round';
  if (p.fin && FD[p.fin]) FD[p.fin](g, p, el, a, x, y, d); else for (i = 0; i < 2; i++) {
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
      if (this.onScreen(e.x, e.y) && this.skfx && X && X.KINDS && X.KINDS.joint_fall) { this.skfx.push({ k: 'joint_fall', L: 1, sd: 1, fin: e.k, x: e.x, y: e.y, t: 0, dur: cm ? 0.7 : J.FIN[e.k] ? 1.35 : 1.05, ca: colOf(ua), cb: colOf(ub), c2: '#ffb93a' }); }
      if (J.FIN[e.k]) this.float(e.x, e.y, J.FIN[e.k], '#fff3c4', { dy: -46, life: 1.7, s: 1.35 });
      if (!cm) { this.shake = Math.max(this.shake || 0, 0.4); this.flashA = Math.max(this.flashA || 0, 0.1); } if (this.hitStop) this.hitStop(0.08); A('meteorHit');
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return h0.apply(this, arguments);
};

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







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var Z = DS.NEMRAID = { from: 3, p: 0.5, kill: [0.3, 0.65], t: 18, hp: 0.5, stay: 60, stare: 2.5, warn: 15, over: 3, back: 2, cd: 420 };
var K = DS.nemKit, P = DS.Sim && DS.Sim.prototype; if (!K || !P) return;
DS.nemRaidStat = { in: 0, out: 0, down: 0 };
var ST = DS.nemRaidStat;
function keep(f, f0) { for (var k in f0) if (Object.prototype.hasOwnProperty.call(f0, k) && f[k] === undefined) f[k] = f0[k]; return f; }
function pick(sim) {      // 이 판에 올 숙적: { R, L } 또는 null
  var C = K.ctx(sim), s = C && C.save, sc = C && C.sc; if (!s || !sc || sc.pit || sc.stand || !(sc.id >= Z.from)) return null;
  if (sim.fin || sim.std || sim.safe || sim.units.some(function (u) { return u.arena; }) || (DS.egPassOn && DS.egPassOn(s))) return null;
  var S = K.peek(s); if (!S || !S.live.length) return null;
  DS.nemSync(s);
  var now = K.now(s).t, pl = DS.partyL ? DS.partyL(s) : 1, best = null;
  S.live.forEach(function (R) {
    if (!sim.raidForce && (now < (R.at || 0) || DS.hash2(R.id * 17 + (R.n || 0), sc.id, 53) >= Z.p)) return;
    var L = Math.max(1, Math.min(100, Math.max(R.L, (DS.recL ? DS.recL(sc) : 1) - Z.back), Math.max(R.L, pl + Z.over)));
    if (!sim.raidForce && (pl < DS.halfOfL(L) || pl < L - Z.over)) return;
    if (!best || R.w > best.R.w || (R.w === best.R.w && L > best.L)) best = { R: R, L: L, save: s, zone: C.zone };
  });
  return best;
}
function mobs(sim) { return sim.units.filter(function (u) { return u.side === 'enemy' && u.role !== 'boss' && !u.summoned && !u.dead; }).length; }
function ripe(sim) {      // 싸움이 어느 만큼 풀렸는가. 쓰러진 적은 명부에서 곧 지워지니 처음 수(raidN)에서 남은 수를 뺀다
  if (sim.raidForce) return true;
  if (!sim.combat || sim.t < Z.t || K.hpAvg(sim) < Z.hp) return false;
  if (sim.units.some(function (u) { return u.side === 'enemy' && u.role === 'boss' && !u.dead && u.aggro; })) return false;
  var n = mobs(sim); return sim.raidN >= 5 && n > 0 && 1 - n / sim.raidN >= Z.kill[0] + (Z.kill[1] - Z.kill[0]) * DS.hash2(sim.raidB.R.id, sim.seed0 | 0, 61);      // 오는 때는 판마다 다르다
}
function come(sim, B) {
  var l = K.lead(sim); if (!l) return false;
  var tiles = K.ring(sim, l, 4, 6); if (tiles.length < 3) tiles = K.ring(sim, l, 3, 9); if (!tiles.length) return false;
  var at = tiles[Math.floor(sim.rand() * tiles.length)], R = B.R, L0 = R.L, X;
  R.L = B.L; try { X = K.spawn(sim, B.save, R, at, B.zone, true); } finally { R.L = L0; }
  if (!X) return false;
  X.L = B.L; X.raid = 1; X.t0 = sim.t; sim.nmF = X; sim.raid = X;
  [X.u].concat(X.esc).forEach(function (q) { q.home = { x: l.x, y: l.y }; q.busy = Math.max(q.busy || 0, Z.stare); });      // 컷인이 뜨는 동안에는 덤비지 않는다
  R.at = Math.round(K.now(B.save).t) + Z.cd; ST.in++;
  sim.emit({ t: 'nem', k: 'raid', id: X.u.id, rid: R.id, name: X.u.name, nm: R.nm, L: B.L, x: X.u.x, y: X.u.y, vic: (R.v[R.v.length - 1] || {}).n || '' });
  return true;
}
function go(sim, X) {      // 시간이 다 되면 무리를 데리고 떠난다
  X.off = 1; ST.out++;
  sim.emit({ t: 'nem', k: 'raidOut', id: X.u.id, name: X.u.name, x: X.u.x, y: X.u.y });
  X.esc.concat([X.u]).forEach(function (q) { if (!q.dead && !sim.result) K.leave(sim, q); });
}
var tick0 = P.tick;
P.tick = keep(function () {
  var r = tick0.apply(this, arguments), X = this.raid;
  if (this.result || this.mode !== 'scn' || !this.nmx && !(DS.G && DS.G.sim === this)) return r;
  if (X) {
    if (X.off) return r;
    if (X.u.dead) {
      X.off = 1;
      if (X.u.fled) { X.esc.forEach(function (q) { if (!q.dead && !this.result) K.leave(this, q); }, this); return r; }      // 가주를 쓰러뜨리고 떠났다: 무리도 떠난다
      ST.down++;
      this.units.forEach(function (u) { if (u.side === 'ally' && u.role === 'cmd' && !u.dead && u.ult) { u.uc = 100; } });
      this.emit({ t: 'nem', k: 'raidDown', id: X.u.id, name: X.u.name });
      return r;
    }
    var left = Z.stay - (this.t - X.t0);
    if (!X.warned && left <= Z.warn) { X.warned = 1; this.emit({ t: 'nem', k: 'raidWarn', id: X.u.id, name: X.u.name, left: Math.round(left) }); }
    if (left <= 0 && X.u.nmT == null) go(this, X);
    return r;
  }
  if (this.raidNo || this.t < (this.raidAt || 0)) return r;
  this.raidAt = this.t + 0.5; if (this.raidN == null) this.raidN = mobs(this);
  if (this.raidB === undefined || this.raidForce) { this.raidB = pick(this); if (!this.raidB) { this.raidNo = 1; return r; } }
  if (ripe(this) && !come(this, this.raidB)) this.raidAt = this.t + 3;
  return r;
}, tick0);

var win0 = P.win;
P.win = keep(function () { var X = this.raid; if (X && !X.off && !X.u.dead && !this.result) { X.off = 1; ST.out++; this.emit({ t: 'nem', k: 'raidOut', id: X.u.id, name: X.u.name, x: X.u.x, y: X.u.y, end: 1 }); } return win0.apply(this, arguments); }, win0);

DS.nemRaidForce = function (sim) { sim = sim || (DS.G && DS.G.sim); if (!sim || sim.raid) return false; sim.raidForce = 1; sim.raidNo = 0; sim.raidAt = 0; sim.raidB = undefined; return true; };

if (typeof document === 'undefined' || !DS.ui) return;

var G = DS.G, T = DS.NEMRAID_TXT = {
  tag: '숙적 난입', sub: '{v}의 원수가 제 발로 왔다', ban: '{L}, {n}초 안에 쓰러뜨려라',
  us: ['저놈이다. {v}의 원수다!', '잘 왔다. 찾던 참이다!', '한 발도 물러서지 마라!'], foe: ['또 만났군.', '아직 덜 끝났다.', '네 차례다.'],
  warn: '{a} 곧 달아난다. {n}초 남았다', bye: '오늘은 여기까지다.', out: '{a} 달아났다. 다음에 또 온다', down: '원수를 갚은 기세! 모두의 필살기가 가득 찼다', hud: '{a} {n}초'
};
function fill(t, o) { return t.replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? '' : o[k]; }); }
function snd(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function say(id, t, d) { try { if (G.view && G.view.bark) G.view.bark(id, t, d || 2.2); } catch (x) {} }
function bgm(boss) { try { DS.Audio.bgm(boss ? 'boss' : 'battle'); } catch (x) {} }
function bossUp(sim) { return sim.units.some(function (u) { return u.side === 'enemy' && u.role === 'boss' && !u.dead && u.aggro; }); }
function on(sim, e) {
  var v = G.view, X = sim.raid, l = K.lead(sim), n = (sim.seed0 | 0) + (e.rid | 0);
  if (e.k === 'raid') {
    var foe = sim.byId[e.id], cut = DS.cutin ? DS.cutin('raid', { by: l, foe: foe, tag: T.tag, name: e.nm || e.name, sub: e.vic ? fill(T.sub, { v: e.vic }) : '' }) : 0;
    if (!cut) snd('slam');
    snd('warn');
    if (DS.nemBan) setTimeout(function () { if (G.sim === sim && !sim.result && !X.off) DS.nemBan('amb', T.tag, e.name, fill(T.ban, { L: K.cap(e.L), n: Z.stay }), 1900); }, cut ? cut + 60 : 0);
    if (DS.ui.haptic) DS.ui.haptic(40);
    if (v && !v.calmN) v.shake = Math.max(v.shake || 0, 0.5);
    say(e.id, T.foe[n % T.foe.length], 2.4);
    if (l) setTimeout(function () { if (G.sim === sim && !l.dead) say(l.id, fill(T.us[e.vic ? n % 3 : 1 + n % 2], { v: e.vic }), 2.4); }, 1500);
    bgm(true); K.hud(sim, foe);
  } else if (e.k === 'raidWarn') { DS.ui.toast(fill(T.warn, { a: K.jo(e.name, '이가'), n: e.left }), 2800); snd('warn'); }
  else if (e.k === 'raidOut') { say(e.id, T.bye, 1.6); DS.ui.toast(fill(T.out, { a: K.jo(e.name, '이가') }), 3600); if (!bossUp(sim)) bgm(false); }
  else if (e.k === 'raidDown') { DS.ui.toast(T.down, 3600); snd('ultReady'); if (!bossUp(sim)) bgm(false); }
}
var hudN = -1;
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  var r = ff0 ? ff0.apply(this, arguments) : undefined;
  try {
    var sim = G && G.sim, X = sim && sim.raid, i;
    for (i = 0; sim && evs && i < evs.length; i++) if (evs[i].t === 'nem' && /^raid/.test(evs[i].k)) on(sim, evs[i]);
    if (X && !X.off && G.bossId === X.u.id && !G.bcast) {
      i = Math.max(0, Math.ceil(Z.stay - (sim.t - X.t0)));
      if (i !== hudN) { hudN = i; var nb = document.querySelector('#boss b'); if (nb) nb.textContent = fill(T.hud, { a: X.R.nm, n: i }); }      // 세로 화면의 막대에는 부제가 숨는다. 이름 옆에 남은 시간을 적는다
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function okN(n) { return !!(DS.knOK && DS.knOK(n)); }

var ls0 = DS.linSucceed;
if (ls0) DS.linSucceed = function (s) {
  var r = ls0.apply(this, arguments);
  try {
    var h = r && s.chars[s.hero], p = h && h.pid && s.lin && s.lin.P ? s.lin.P[h.pid] : null;
    if (p && p.n && (okN(p.n) || DS.knFixed(p) || (h.ps && DS.knFixed(h.ps)))) { h.name = p.n; delete p.ttl; }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};



DS.knMigrate = function (s, all) {
  if (!s || typeof s !== 'object' || !DS.knMake) return 0;
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {}, used = DS.knUsed(s), byP = {}, byM = {}, n = 0, sd = ((+s.mnid || 1) * 2654435761) % 4294967296 || 1;
  var rnd = function () { sd = (sd * 1664525 + 1013904223) % 4294967296; return sd / 4294967296; };      // 제 난수 (공용 Math.random 을 건드리지 않는다 — 불러오기가 싸움 · 해마다의 결과를 흔들지 않게)
  var hero = s.chars && s.chars[s.hero], heroPid = hero && hero.pid;
  var fixedP = function (p) { return !p || p.k === 'c' || +p.id === +heroPid || DS.knFixed(p) || (p.cast); };
  var ids = Object.keys(P).map(Number).filter(function (k) { return P[k] && typeof P[k] === 'object'; }).sort(function (a, b) { return ((P[a].gen || 0) - (P[b].gen || 0)) || a - b; });
  ids.forEach(function (k) {
    var p = P[k];
    if (p.m) { var mm = (s.mercs || []).filter(function (x) { return x && x.id === p.m; })[0]; if (mm && DS.knFixed(mm)) return; }
    if (fixedP(p)) return;
    var cur = p.ya && p.ya.n ? p.ya.n : p.n;
    if (!all && okN(cur) && !(p.ttl && !okN(p.ttl))) return;
    var nm = !all && okN(cur) ? cur : '';
    if (!nm) {
      var pa = (p.pa || []).map(function (q) { return P[q]; }).filter(Boolean), fa = pa.filter(function (q) { return q.sx === 'm'; })[0], mo = pa.filter(function (q) { return q !== fa; })[0];
      var sur = (fa && DS.knSurOfP(s, fa)) || (mo && DS.knSurOfP(s, mo)) || '';
      nm = DS.knMake(sur, p.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1;
    }
    p.n = nm; if (p.ya) p.ya.n = nm; delete p.ttl; delete p.nf; byP[p.id] = nm; if (p.m) byM[p.m] = nm; n++;
  });
  (Array.isArray(s.mercs) ? s.mercs : []).forEach(function (m) {
    if (!m || typeof m !== 'object' || DS.knFixed(m)) return;
    var nm = m.pid && byP[m.pid] ? byP[m.pid] : '';
    if (!nm && !all && okN(m.n) && !(m.ttl && !okN(m.ttl))) return;
    if (!nm) { nm = !all && okN(m.n) ? m.n : DS.knMake('', m.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1; }
    if (m.n !== nm || m.ttl) n++;
    m.n = nm; delete m.ttl; delete m.nf; byM[m.id] = nm;
    var q = m.pid && P[m.pid]; if (q && q.m === m.id && q.k !== 'c') { q.n = nm; delete q.ttl; }
  });
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) {
    if (!f || typeof f !== 'object' || f.wi || f.lord || f.cast) return;
    var nm = (f.pid && byP[f.pid]) || (f.id != null && byM[f.id]) || '';
    if (!nm && f.pid && P[f.pid] && okN(P[f.pid].n) && (!all || byP[f.pid])) nm = P[f.pid].n;
    if (!nm && !all && okN(f.n)) return;
    if (!nm) { nm = DS.knMake('', f.sx === 'f' ? 'f' : 'm', rnd, used); used[nm] = 1; }
    if (f.n !== nm) { f.n = nm; n++; }
  });
  return n;
};

var ns0 = DS.newSave;
if (ns0) DS.newSave = function () { var s = ns0.apply(this, arguments); if (s && typeof s === 'object') s.kn225 = 1; return s; };
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) {
  var had = !!(s && typeof s === 'object' && s.kn225 === 1);      // 고치기가 새 판의 칸으로 빈칸을 채우기 전에 본다 (save.js 의 기본값 채움)
  var r = fx0.apply(this, arguments);
  if (r) { try { var first = !had, n = DS.knMigrate(r, first); if (n && first) r.news = (Array.isArray(r.news) ? r.news : []).concat(['이름 규칙이 바뀌었다. 사람들은 이제 한국식 성과 이름을 쓴다 (' + n + '명). 이름은 더 바꿀 수 없다.']); r.kn225 = 1; } catch (x) { if (DS.DEBUG) throw x; } }
  return r;
};
})();



var DS = globalThis.DS = globalThis.DS || {};
DS.expArt = function (stage, seed, scene) {
  'use strict';
  var n = Math.max(1, Math.min(5, stage | 0)), s = (seed | 0) + n * 7937;
  function rand(m) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return Math.floor(s / 4294967296 * m); }
  var p = [
    '6b4069 fb8864 ffdf91 ae5360 632f4b 291e36 140f22 fff6bd',
    '1d2357 9d6795 fda580 735284 3e3365 211e45 100e28 ffebbd',
    '080f32 233e78 8bbfe2 34518a 1d3162 101c3e 080e21 e2faff',
    '101a36 24536a 83dccd 2a6473 153d54 102338 081221 dcffea',
    '527fa3 fbb89e fff1af b07579 605175 303250 181a33 fffed4'
  ][n - 1].split(' ').map(function (c) { return '#' + c; });
  var camp = scene === 'camp', win = scene === 'win' && n === 5;
  var id = 'exp' + n + '_' + (s >>> 0) + (camp ? 'c' : win ? 'w' : 'r'), x = [122, 192, 135, 221, 175][n-1], y = [53, 37, 30, 42, 57][n-1];
  var h = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="100%" viewBox="0 0 360 150" style="display:block;pointer-events:none">';
  function path(d, c, a) { h += '<path fill="' + c + '"' + (a ? ' opacity="' + a + '"' : '') + ' d="' + d + '"/>'; }
  function dot(cx, cy, r, c) { h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>'; }
  function group(tx, ty, k) { h += '<g transform="translate(' + tx + ' ' + ty + ') scale(' + k + ')">'; }
  function paint(key) { return 'url(#' + id + key + ')'; }
  function gradient(key, a, b, c) {
    h += '<linearGradient id="' + id + key + '" x2="0" y2="1"><stop stop-color="' + a + '"/><stop offset=".63" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient>';
  }
  h += '<defs>';

  h += '<style>@keyframes xeWater{to{transform:translateX(5px);opacity:.35}}' +
    '@keyframes xeFlame{to{transform:scale(.94,1.16) skewX(-5deg)}}' +
    '@keyframes xeSparks{to{transform:translate(5px,-16px);opacity:0}}' +
    '@keyframes xeBloom{0%,60%{transform:scale(.12);opacity:0}68%{opacity:1}92%,100%{transform:scale(1.12);opacity:0}}' +
    '@media(prefers-reduced-motion:no-preference){' +
    'html:not(.calm) .xe-art .xe-water{animation:xeWater 2.8s ease-in-out infinite alternate}' +
    'html:not(.calm) .xe-art .xe-flame{animation:xeFlame .45s ease-in-out infinite alternate}' +
    'html:not(.calm) .xe-art .xe-sparks{animation:xeSparks 1.6s ease-out infinite}' +
    'html:not(.calm) .xe-art .xe-bloom{animation:xeBloom 4.8s ease-out infinite}}' +
    '</style>';
  gradient('sky', p[0], p[1], p[2]);
  gradient('lake', p[2], p[3], p[4]);
  h += '<radialGradient id="' + id + 'halo"><stop stop-color="' + p[7] + '"/><stop offset=".4" stop-opacity=".32" stop-color="' + p[2] + '"/><stop offset="1" stop-opacity="0" stop-color="' + p[2] + '"/></radialGradient>';
  if (camp) h += '<radialGradient id="' + id + 'fire"><stop stop-color="#ffd275"/><stop offset=".36" stop-color="#ff8e42" stop-opacity=".63"/><stop offset="1" stop-color="#ff5020" stop-opacity="0"/></radialGradient>';
  h += '</defs>';
  path('M0 0H360V97H0Z', paint('sky'));
  var i, a, d;
  if (n >= 2 && n <= 4) {
    d = '';
    for (i = 0; i < n * 16; i++) d += 'M' + rand(360) + ' ' + rand(50) + 'h.8v.8h-.8Z';
    path(d, p[7], .75);
    for (i = 0; i < 4; i++) path('M' + rand(360) + ' ' + rand(38) + 'l.4 2 1.6.4-1.6.4-.4 2-.4-2-1.6-.4 1.6-.4Z', p[7]);
  }
  dot(x, y, 79, paint('halo'));
  dot(x, y, 17, p[7]);
  if (win) {

    function bloom(bx, by, size, colour, delay) {
      group(bx, by, size);
      h += '<g class="xe-bloom" style="animation-delay:' + delay + 's">';
      for (var j = 0; j < 12; j++) {
        h += '<g transform="rotate(' + j*30 + ')">';
        path('M0-6L-1-14 0-18 1-14Z', j%2 ? colour : '#fff6c7');
        dot(0, j%2 ? -21 : -24, 1, colour);
        h += '</g>';
      }
      h += '</g></g>';
    }
    bloom(91, 30, 1, '#ffe48a', -3.6);
    bloom(265, 23, .77, '#fff3ed', -1.2);
  }
  for (i = 0; i < 9; i++) {
    group(rand(360), 13 + rand(47), .5 + rand(11) / 10);
    path('M-56 0L-11-2 3-4 28-4 14-3 55-2 8 0Z', p[7], .21);
    h += '</g>';
  }

  function ridge(heights, c, light) {
    var w = 360 / (heights.length - 1), line = '', shade = '';
    for (var k = 0; k < heights.length - 1; k++) {
      var u = Math.round(k * w), v = heights[k], r = heights[k+1];
      line += 'L' + u + ' ' + v;
      for (var t = 1; t < 6; t++) line += ' ' + Math.round(u + w*t/6) + ' ' + Math.round(v + (r-v)*t/6 + rand(7) - 3);
      if (v < r) shade += 'M' + u + ' ' + v + 'l4 11 -1 -5 10 19 -2 -7 9 10Z';
    }
    path('M0 150' + line + 'L360 ' + heights[heights.length-1] + 'V150Z', c);
    if (light) path(shade, p[2], .14);
  }
  ridge([41, 53, 33+rand(18), 69, 51+rand(16), 76, 52+rand(13), 66, 35+rand(16), 55, 28], p[3], true);
  path('M0 58L149 79 360 54V101H0Z', p[2], .26);
  ridge([57, 48, 80, 63, 82, 89, 75, 86, 63, 37, 71], p[4], true);
  path('M0 78L124 87 278 75 212 83 360 78V99H0Z', p[2], .31);
  path('M0 96H360V150H0Z', paint('lake'));
  d = '';
  for (i = 0; i < 65; i++) {
    a = 97 + rand(51);
    d += 'M' + (x + rand(a-80) - Math.round((a-80)/2) - 8) + ' ' + a + 'l' + (3+rand(22)) + ' .3 -12 .6Z';
  }
  path(d, p[7], .62);
  group(x, 0, 1);
  h += '<g class="xe-water">';
  path('M-19 98h27l-8 1h-11ZM-11 103h30l-12 1h-23ZM-25 108h26l-7 1h-10ZM3 111h21l-16 1Z', p[7], .93);
  h += '</g></g>';
  path('M0 69L44 80 53 79 92 94 128 98 64 99 94 104 127 106H0ZM360 62L282 84 247 85 207 96 287 98 243 101H360Z', p[5]);

  function tower(tx, ty, k, floors) {
    group(tx, ty, k);
    path('M-22 0L-18-10H18L22 0H4V-4A4 4 0 0 0-4-4V0Z', p[5]);
    for (var t = 0; t < floors; t++) {
      group(0, -10 - t * 10, 1 - t * .1);
      path('M-14 0V-9H14V0ZM-23-12Q-15-8-7-15H7Q15-8 23-12L18-8Q0-5-18-8Z', p[5]);
      path('M-20-9Q0-6 20-9Q0-4-20-9ZM-11-6h3v4h-3ZM-6-6h3v4h-3ZM3-6h3v4h-3ZM8-6h3v4h-3Z', '#ffcc79');
      h += '</g>';
    }
    h += '</g>';
  }
  group(n === 4 || n === 2 ? 108 : 229, 96, [.61,.74,.87,1,1.12][n-1]);
  path('M-72 2L-34-5 -20-12 16-13 38-6 63 1Z', p[5]);
  tower(0, -9, 1, n < 3 ? 2 : 3);
  tower(-32, -3, .52, 1);
  tower(32, -3, .52, 1);
  h += '</g>';
  for (i = 0; i < 5; i++) {
    group((x > 164 ? x-65 : x+36) + i*8, y-6+rand(12), .45 + rand(6)/10);
    path('M-6-3Q-2-3 0 0Q1-4 6-4Q2-3 0 2Q-3-2-6-3', p[5]);
    h += '</g>';
  }
  path('M0 92L43 100 56 114 85 116 102 126 146 131 122 134 143 140 165 150H0ZM360 83L311 97 293 113 255 116 237 127 215 130 231 135 187 150H360Z', p[6]);
  path('M0 92L43 100 56 114 39 103 25 102ZM85 116L102 126 146 131 91 128 98 126ZM255 116L293 113 257 119 237 127ZM215 130L231 135 187 150 223 135Z', p[2], .28);
  function pine(tx, ty, k) {
    group(tx, ty, k);
    path('M-8 1L-3-11 3-25 0-39 9-51 10-60 11-49 4-38 7-27 21-34 28-43 23-33 6-22 1-6 7 1ZM3-27L-14-33 -19-42 -12-35 4-30Z',p[6]);
    for (var t = 0; t < 4; t++) {
      group([10,-15,27,1][t], [-58,-40,-40,-30][t], [1,.84,.82,.69][t]);
      path('M-24 1L-17-3 -20-3 -10-7 -12-8 -3-9 4-14 4-12 12-10 10-9 20-6 17-5 25-1 13-2 15 0 7-1 9 1 1 0 -7 2 -6 0Z', p[6]);
      h += '</g>';
    }
    h += '</g>';
  }
  pine(65, 119, .47);
  pine(16, 111, 1.39);
  pine(349, 104, .78);
  function flag(tx, ty, k) {
    group(tx, ty, k);
    path('M-2 2V-78L0-86 2-78V2Z',p[6]);
    path('M-2-73C-19-76-26-60-46-69L-35-60-45-53Q-37-50-24-55L-32-51Q-25-50-16-55L-2-56Z','#ae3041');
    path('M-2-72Q-12-73-23-68L-13-70-7-70-2-69ZM-2-56L-14-55-2-58ZM-12-68L-8-64-12-59-16-63ZM-2-78H2V-75H-2Z','#ffcb75');
    h += '</g>';
  }
  flag(328, 108, .61);
  if (!camp) flag(307, 120, 1.1);
  else {

    path('M188 150L204 130 222 119 246 114 304 109 349 121 360 150Z', p[6]);
    path('M198 137L215 123 254 115 317 113 300 122 244 125Z', '#ae5340', .5);
    group(235, 120, 1);
    h += '<ellipse rx="52" ry="13" fill="' + paint('fire') + '"/></g>';
    path('M242 117L263 84 290 82 319 114 286 119Z', '#713448');
    path('M263 84L290 82 319 114 286 119Z', '#ae5042');
    path('M263 84L290 82 294 86 272 88 286 119Z', '#e28a56');
    path('M242 117L263 84 286 119Z', '#ffc26e');
    path('M251 117L263 91 276 118Z', p[6]);
    path('M251 117L263 91 259 111 265 113 271 108 276 118Z', '#f78939');
    path('M237 119L265 80 240 117ZM261 80L286 118 288 119Z', '#fff0b3');
    path('M268 90L278 91 302 115 299 116ZM282 90L288 89 313 114 311 114Z', '#713448', .56);
    path('M241 117L258 114 282 118 316 113 312 116 284 121Z', '#4c2032', .67);
    dot(234, 113, 28, paint('fire'));
    group(234, 120, 1);
    path('M-10 1L-9-2 9 2 8 5ZM-9 3L8-3 10 0 -8 6Z', '#662634');
    path('M-10 1L-9-2 0 1ZM-9 3L8-3 8-1Z', '#ffbd6f');
    h += '<g class="xe-flame">';
    path('M-8-4Q-9-8-6-13L-4-9Q0-12-1-20Q7-13 4-7L8-11Q10-5 6-1Q0 3-8-4Z', '#ff682e');
    path('M-6-3L-4-8 -2-6 1-14 3-6 5-8Q8 2-6-3Z', '#ffda4f');
    path('M-3-2L0-8 3-3Q2 1-3-2Z', '#fffbdc');
    h += '</g><g class="xe-sparks">';
    dot(-5,-16,1,'#ffca60'); dot(4,-19,.9,'#fff3c3'); dot(0,-24,.7,'#fff3c3');
    h += '</g></g>';
  }
  return h + '</svg>';
};


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.expFight = {};
var waves = [
  ['goblin', 'gobArcher', 'goblin'],
  ['wolf', 'harpy', 'wolf'],
  ['skeleton', 'skelArcher', 'skeleton'],
  ['darkKnight', 'darkMage', 'gargoyle'],
  ['grok', 'orc', 'gobArcher']
];
function copy(a) { return JSON.parse(JSON.stringify(a)); }
F.create = function (save, seed) {
  if (!save || !save.chars || !save.chars[save.hero]) return null;
  var s = copy(save), party = copy(DS.partySpecs(s));
  if (!party.some(function (u) { return u.role === 'cmd'; })) return null;

  var reserve = Math.max(0, party.length - 17);
  if (reserve) party.length = 17;
  party.forEach(function (u) { u.hp = u.mhp; u.mp = u.mmp; u.auto = true; });
  return { seed: seed >>> 0, round: 1, flags: 0, boons: [], party: party, reserve: reserve, L: DS.partyL(s), state: 'ready' };
};
F.preview = function (run, hard) {

  var row = waves[run.round - 1], lineup = [], count = run.party.length + (hard ? 1 : 0);
  for (var j = 0; j < count; j++) {
    var key = row[j ? 1 + (j - 1) % 2 : 0], boss = run.round === waves.length && j === 0;
    var e = (boss ? DS.BOSSES : DS.ENEMIES)[key];
    lineup.push({ key: key, boss: boss, name: e.name, sprite: e.sprite, pal: e.pal });
  }
  var enemy = lineup[0];
  return { name: enemy.name, sprite: enemy.sprite, pal: enemy.pal, L: run.L,
    count: count, lineup: lineup, attack: hard ? 1.1 : 1, flags: hard ? 2 : 1 };
};
F.start = function (run, hard) {
  if (!run || run.state !== 'ready') return null;
  var p = F.preview(run, hard);


  var scale = 1 + (p.L - 1) * 0.056;
  var sim = new DS.Sim({ map: DS.ARENA.map, mode: 'scn', objective: 'all', inv: {}, seed: (run.seed + 7919 * run.round) >>> 0 });
  sim.hunt = true;
  function y(j) { return 6 + (j % 2 ? -1 : 1) * Math.ceil((j % 9) / 2); }
  copy(run.party).forEach(function (u, j) {
    if (u.hp <= 0) return;
    u.x = j < 9 ? 2 : 1; u.y = y(j); sim.add(u);
    if (u.hero) sim.heroId = u.id;
  });
  sim.leader = sim.cmds()[0].id;
  for (var j = 0; j < p.count; j++) {
    var unit = p.lineup[j], main = unit.boss;
    var e = DS.enemySpec(unit.key, p.L, {
      x: j < 9 ? 7 : 8, y: y(j), grp: 'exp', boss: main ? unit.key : null, small: true, expMul: 0,
      hm: (main ? 0.83 : 1.42) * scale, am: (main ? 1.5 : 1.85) * p.attack * Math.pow(scale, 0.28)
    });
    sim.add(e).aggro = true;
  }
  sim.combat = true;
  sim.expFlags = p.flags; sim.expRound = run.round;
  run.state = 'fight';
  return sim;
};
F.step = function (run, sim, dt) {

  if (!sim.result) sim.update(Math.max(0, Math.min(dt, 90.000001 - sim.t - sim.acc)));
  if (!sim.result && sim.t >= 89.999999) { sim.result = 'lose'; sim.emit({ t: 'lose' }); }
  return sim.result;
};
F.finish = function (run, sim) {
  if (!sim.result || run.state !== 'fight' || sim.expRound !== run.round) return null;
  run.party.forEach(function (u) {
    var v = sim.byId[u.id];
    u.hp = v && !v.dead ? Math.min(u.mhp, v.hp) : 0;
  });
  if (sim.result === 'win') run.flags += sim.expFlags;
  run.state = sim.result === 'win' && run.round < waves.length ? 'camp' : 'done';
  return sim.result;
};

F.restPlan = function (run) {
  var plan = { hp: [], gain: 0, revive: -1 };
  run.party.forEach(function (u,i) {
    var hp = u.hp;
    if (hp || plan.revive < 0) {
      if (!hp) plan.revive = i;
      hp = Math.min(u.mhp, hp + Math.ceil(u.mhp / 2));
    }
    plan.hp.push(hp);
    plan.gain += hp - u.hp;
  });
  return plan;
};
F.boon = function (run, id) {
  if (run.state !== 'camp' || ['atk', 'def', 'heal'].indexOf(id) < 0) return false;
  var rest = id === 'heal' && F.restPlan(run);
  run.party.forEach(function (u,i) {
    if (rest) {
      u.hp = rest.hp[i];
    } else {
      (id === 'atk' ? ['atk', 'mag'] : ['def', 'res']).forEach(function (k) { u[k] = Math.round(u[k] * 1.2); });
    }
  });
  run.boons.push(id); run.round++; run.state = 'ready';
  return true;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var themes = ['coast', 'highland', 'moon', 'palace', 'ruins'];
var css = '.ev-fight{width:100%;max-width:370px;margin:auto;color:#edf3f8;font:600 13px/1.4 "TB Body B",sans-serif;font-variant-numeric:tabular-nums}' +
  '.ev-top{display:grid;grid-template-columns:1fr 72px 1fr;align-items:center;padding:8px 10px;background:linear-gradient(105deg,#143639,#101d2a 42%,#101d2a 58%,#3e282c);border-radius:12px 12px 0 0}' +
  '.ev-team{color:#7bdcc3}.ev-team:last-child{color:#ffa18b}.ev-team>div{display:flex;justify-content:space-between;gap:3px;align-items:center}' +
  '.ev-team:last-child>div{flex-direction:row-reverse}.ev-team span{font-size:12px;color:#eef2f6}' +
  '.ev-team i{display:block;height:6px;margin-top:5px;background:#33414c;border-radius:3px;overflow:hidden}' +
  '.ev-team i b{display:block;height:100%;background:currentColor;transform-origin:left;transition:transform .16s}.ev-team:last-child i b{transform-origin:right}' +
  '.ev-time{text-align:center;color:#ffda89;font-size:11px;line-height:1.2}.ev-clock{font-size:18px;font-weight:700}.ev-time.warn{color:#ff9c85}' +
  '.ev-track{height:3px;background:#445466}.ev-track i{display:block;height:100%;background:#ffda89;transform-origin:left}' +
  '.ev-map{position:relative;width:100%;aspect-ratio:1;overflow:hidden;border-radius:0 0 12px 12px}' +
  '.ev-map canvas{width:100%;height:100%;position:absolute;inset:0}.ev-map:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 24px #07142099;pointer-events:none}' +
  '.ev-stop{position:absolute;inset:0;display:grid;place-items:center;color:#ffda89;background:#081724a8;font-size:18px;letter-spacing:2px}' +
  '.ev-stop b{padding:8px 22px;border-block:1px solid currentColor;background:linear-gradient(90deg,transparent,#0a192ce6 25% 75%,transparent);text-shadow:0 1px 3px #000}' +
  '.ev-stop.win{color:#ffe396;font-size:23px}.ev-stop.lose{color:#ffae99;font-size:23px}' +
  '.ev-keys{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-top:10px}' +
  '.ev-keys button{min-height:44px;border:1px solid #435969;border-radius:10px;background:#1a3041;color:#eef6ff;font:inherit}' +
  '.ev-keys button[data-ev=skip],.ev-keys button[data-ev=back]{background:#302b24;border-color:#846942;color:#ffda89}.ev-keys button:active{filter:brightness(1.4)}' +
  '.ev-keys button[data-ev=pause]:before{content:"";display:inline-block;width:3px;height:10px;border-inline:3px solid;box-sizing:content-box;margin-right:6px}' +
  '.ev-keys button[data-ev=pause][aria-pressed=true]:before{border:5px solid transparent;border-left:8px solid;width:0;height:0;margin-right:1px}' +
  '@media (max-height:490px) and (min-width:420px){.ev-fight{display:grid;grid-template-columns:minmax(0,1fr) 103px;max-width:min(100%,max(256px,calc(var(--vh,var(--dvh))*100) - 28px))}.ev-top,.ev-track{grid-column:1/-1}.ev-top{padding:4px 8px}.ev-keys{grid-template-columns:1fr;gap:4px;padding:6px 0 0 6px}.ev-map{align-self:center}}';
function team(label) {
  return '<div class="ev-team"><div><strong>' + label + '</strong><span></span></div><i><b></b></i></div>';
}
function historyBox() {
  return '<div class="ev-history"><div><b>남은 체력</b><span>아군</span><span>적</span></div>' +
    '<svg viewBox="0 0 300 58" preserveAspectRatio="none" role="img" aria-label="싸움이 시작된 뒤 양쪽의 체력 변화">' +
    '<path d="M0 4H300M0 29H300M0 54H300M75 4V54M150 4V54M225 4V54" stroke="#ffffff24" stroke-dasharray="2 3"/>' +
    '<g fill="none" stroke-width="2.4" stroke-linejoin="round"><polyline stroke="#7bdcc3"/><polyline stroke="#ffa18b" stroke-dasharray="5 3"/></g></svg>' +
    '<div><small>시작</small><small></small></div></div>';
}
DS.expView = function (container, run, hard, done, options) {
  var fight = DS.expFight, root = document.createElement('div'), replay = !!(options && options.replay);
  var duration = replay && options.duration > 0 ? Math.min(90, options.duration) : 90;
  root.className = 'ev-fight';
  root.innerHTML = '<style>' + css + '</style><div class="ev-top">' + team('아군') + '<div class="ev-time"><div class="ev-clock"></div>' + (replay ? '총 ' + (+duration.toFixed(2)) + '초' : '90초 제한') + '</div>' + team('적') + '</div>' +
    '<div class="ev-track"><i></i></div><div class="ev-map"><canvas class="px" aria-label="원정 싸움터"></canvas><div class="ev-stop" role="status" hidden><b>잠시 멈춤</b></div></div>' +
    '<div class="ev-keys"><button data-ev="pause" aria-pressed="false">멈추기</button>' +
    (replay ? '<button data-ev="back">돌아가기</button>' : '<button data-ev="skip">결과 보기</button>') + '</div>' + historyBox();
  container.appendChild(root);
  var canvas = root.querySelector('canvas'), track = root.querySelector('.ev-track i'), view, current, sim, teams;
  var clock = root.querySelector('.ev-clock'), bars = root.querySelectorAll('.ev-team i b'), counts = root.querySelectorAll('.ev-team span');
  var stop = root.querySelector('.ev-stop'), pause = root.querySelector('[data-ev=pause]');
  var paused = false, closed = false, raf = 0, last, observer;
  var curves = root.querySelectorAll('.ev-history polyline'), timeEnd = root.querySelector('.ev-history small:last-child');
  var hpNow = [0,0], samples;
  function start() {

    current = replay ? JSON.parse(JSON.stringify(run)) : run;
    sim = fight.start(current, hard);
    if (view) view.map = null;
    view = new DS.View(canvas);
    view.mtag = 'all';
    view.setScene(sim, { rows: DS.ARENA.map, theme: themes[current.round - 1], seed: current.seed, pois: [], decor: [] });

    teams = [sim.live('ally'), sim.live('enemy')];
    samples = [];
    stop.hidden = true;
    stop.className = 'ev-stop';
    stop.firstChild.textContent = '잠시 멈춤';
    pause.dataset.ev = 'pause';
    pause.textContent = '멈추기';
    paint(0, sim.drain());
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function trace() {
    var prev = samples[samples.length-1];
    if (prev && (sim.t === prev[0] || !sim.result && sim.t - prev[0] < .24)) return;
    samples.push([sim.t, hpNow[0], hpNow[1]]);
    var span = replay ? duration : Math.max(10, Math.ceil((sim.t - .000001) / 10) * 10);
    for (var i = 0; i < 2; i++) {
      var points = '';
      for (var j = 0; j < samples.length; j++) {
        var p = samples[j];
        points += (300 * p[0] / span).toFixed(1) + ',' + (54 - p[i+1] * 50).toFixed(1) + ' ';
      }
      curves[i].setAttribute('points', points);
    }
    var label = +span.toFixed(2) + '초';
    if (timeEnd.textContent !== label) timeEnd.textContent = label;
  }
  function hud() {
    teams.forEach(function (units, i) {
      var hp = 0, max = 0, n = 0;
      units.forEach(function (u) { max += u.mhp; if (!u.dead && u.hp > 0) { hp += u.hp; n++; } });
      var p = Math.min(1, hp / Math.max(1, max)), label = n + '명 · ' + Math.ceil(p * 100) + '%';
      hpNow[i] = p;
      if (counts[i].textContent !== label) counts[i].textContent = label;
      bars[i].style.transform = 'scaleX(' + p.toFixed(3) + ')';
    });
    var t = Math.floor(sim.t + 0.000001);
    var label = sim.result ? +sim.t.toFixed(2) + '초' : Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60);
    if (clock.textContent !== label) clock.textContent = label;
    clock.parentNode.classList.toggle('warn', !replay && t >= 80);
    track.style.transform = 'scaleX(' + (sim.result && replay ? 1 : Math.min(1, sim.t / duration)).toFixed(4) + ')';
    trace();
  }
  function paint(dt, events) {

    if (view.W !== canvas.clientWidth || view.H !== canvas.clientHeight) view.resize();
    if (view.snap) { view.k = view.k0 = view.W / (16 * view.mw); view.cam.y = (view.mh * 16 - view.H / view.k) / 2; }
    view.frame(dt, events);
    hud();
  }
  function close() {
    if (closed) return;
    closed = true;
    cancelAnimationFrame(raf);
    if (observer) observer.disconnect();
    root.removeEventListener('click', click);
    view.map = null;      // 아직 기다리는 둘째 지도 그리기도 멈춘다.
    root.remove();
  }
  function settle(result) {
    if (closed) return;
    if (replay) {
      stop.className = 'ev-stop ' + result;
      stop.firstChild.textContent = result === 'win' ? '승리' : '패배';
      stop.hidden = false;
      pause.dataset.ev = 'again';
      pause.textContent = '다시 보기';
      return;
    }
    close();
    fight.finish(run, sim);
    done(result, sim);
  }
  function frame(now) {
    if (closed || !root.isConnected) { close(); return; }
    var dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    var result = fight.step(current, sim, dt * DS.spdOf());
    paint(dt, sim.drain());
    if (result) settle(result);
    else raf = requestAnimationFrame(frame);
  }
  function click(e) {
    if (closed || !root.isConnected) return;
    var action = e.target.dataset.ev;
    if (action === 'back' && replay) { close(); done(null,sim); }
    else if (action === 'again' && replay && sim.result) start();
    else if (action === 'pause') {
      paused = !paused;
      stop.hidden = !paused;
      pause.textContent = paused ? '계속하기' : '멈추기';
      pause.setAttribute('aria-pressed', String(paused));
      if (paused) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(frame); }
    } else if (action === 'skip' && !replay) {
      var result;
      do { result = fight.step(run, sim, 0.5); sim.drain(); } while (!result);
      settle(result);
    }
  }
  root.addEventListener('click', click);
  start();

  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(function () {
      if (!closed && root.isConnected && (paused || sim.result)) paint(0, []);
    });
    observer.observe(canvas);
  }
  return close;
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.expFight, U = DS.ui, names = ['노을 나루', '솔바람 길', '달빛 고개', '별의 성문', '새벽 산성'];
var story = ['해가 지기 전에 강을 건너자. 저 불빛이 우리 배다.', '솔잎이 흔들린다. 바람이 아니다.', '달이 밝다. 발밑에 그림자가 하나 더 있다.', '문 너머에서 북이 세 번 울렸다. 우리도 세 번 답했다.', '저 성에 첫 햇살이 닿을 때, 우리 깃발도 거기 있을 거다.'];
var gifts = {heal:['야영'], atk:['칼 갈기','공격과 마법 공격이 20% 오른다'], def:['갑옷 손질','방어와 마법 방어가 20% 오른다']};
var active;
DS.EXP5 = { gold: [30, 6], tk: 1 };      // 깃발 하나의 골드 = 30 + 6 × 부대 레벨 · 문양 하나에 모집권 한 장
DS.expFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  var e = s.exp5; if (e == null) return s;
  if (typeof e !== 'object' || Array.isArray(e)) { delete s.exp5; return s; }
  var d = Math.round(+e.d || 0), f = Math.round(+e.f || 0), b = Math.round(+e.b || 0);
  s.exp5 = { d: d >= 20000101 && d <= 99991231 ? d : 0, f: Math.max(0, Math.min(10, f)), b: b >= 0 && b <= 31 ? b : 0 };
  return s;
};
function state5(s) { DS.expFix(s); return s.exp5 || (s.exp5 = { d: 0, f: 0, b: 0 }); }
DS.expFlagGold = function (s) { var K = DS.EXP5.gold; return Math.round(K[0] + K[1] * Math.max(1, DS.partyL(s))); };

function extraFlags(e, seed, flags) {
  if (e && e.d > seed) return 0;
  return Math.max(0, flags - (e && e.d === seed ? e.f : 0));
}

DS.expSettle = function (s, seed, flags, medal) {
  var e = state5(s), out = { gold: 0, tk: 0, fresh: 0, rec: false };
  out.fresh = medal & ~e.b & 31;
  if (out.fresh) {
    e.b |= out.fresh;
    for (var i = 0; i < 5; i++) if (out.fresh & (1 << i)) out.tk += DS.EXP5.tk;
    s.tickets = (+s.tickets || 0) + out.tk;
  }
  flags = Math.max(0, Math.min(10, Math.round(+flags || 0)));
  var extra = extraFlags(e, seed, flags);
  if (extra) {
    out.gold = extra * DS.expFlagGold(s); out.rec = true;
    s.gold = (+s.gold || 0) + out.gold;
    e.d = seed; e.f = flags;
  }
  return out;
};
function day() {
  var d = new Date(Date.now() + 32400000);
  return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate();
}
function best(seed) { var e = DS.G && DS.G.save && DS.G.save.exp5; return e && e.d === seed ? e.f : 0; }
function flag() { return '<svg width="18" height="19" viewBox="0 0 18 19" aria-hidden="true"><path d="M3 18V1" stroke="currentColor" stroke-width="1.6"/><path fill="currentColor" d="M4 2Q8 0 11 2T17 2L14 6L17 10Q14 12 11 10T4 10Z"/></svg>'; }

var cloth = [
  ['첫 빛','다섯 고개를 넘는다','#bf5542','M7 22L11 14L14 16L18 10L25 22ZM10 8H14V12H10Z'],
  ['한마음','한 명도 쓰러지지 않고 끝까지 간다','#197b73','M16 23L7 14L7 10L11 7L16 11L21 7L25 10L25 14Z'],
  ['먼 길','야영 없이 끝까지 간다','#5657a3','M20 6A9 9 0 1 0 25 18A9 9 0 0 1 20 6M21 7L22 10L25 11L22 12L21 15L20 12L17 11L20 10Z'],
  ['세 가지 수','야영과 칼 갈기, 갑옷 손질을 모두 쓰고 이긴다','#316896','M16 5L21 13L16 20L11 13ZM6 14L13 21L11 24L6 20ZM26 14L19 21L21 24L26 20Z'],
  ['열 깃발','험한 길로만 다섯 번 이긴다','#90354a','M6 9L12 14L16 5L20 14L26 9L23 20H9ZM10 22H22V24H10Z']
];
function owned() { var e = DS.G && DS.G.save && DS.G.save.exp5; return e ? e.b & 31 : 0; }
function badgeRow(mask, fresh, tk, aim) {
  var h = '<div class="xe-badges">';
  cloth.forEach(function (c,i) {
    var on = mask & (1 << i);
    h += '<button data-xe="badge" data-index="' + i + '" aria-pressed="' + (aim === i) + '" aria-label="' + c[0] + (on ? ' 획득' : ' 잠김') + '" class="' + (on ? 'on' : '') + (fresh & (1 << i) ? ' fresh' : '') + '">' +
      '<svg viewBox="0 0 32 36" width="32" height="36" aria-hidden="true"><path fill="' + c[2] + '" stroke="#eaba78" d="M4 3H28V25L16 34L4 25Z"/><path fill="#ffe8ab" d="' + c[3] + '"/><path stroke="#f1c273" stroke-width="2" d="M1 3H31"/></svg>' + c[0] + '</button>';
  });
  return h + '</div>' + (fresh ? '<p class="xe-prize">새 문양! ' + cloth.filter(function (c,i) { return fresh & (1 << i); }).map(function (c) { return c[0]; }).join(' · ') + ' · 모집권 +' + tk + '</p>' : '') + '<p class="xe-aim" aria-live="polite"></p>';
}
function medals(run, safe) {
  if (run.round !== 5 || run.state !== 'done' || run.flags < 5) return 0;
  return 1 | (safe ? 2 : 0) | (run.boons.indexOf('heal') < 0 ? 4 : 0) |
    (Object.keys(gifts).every(function (id) { return run.boons.indexOf(id) >= 0; }) ? 8 : 0) | (run.flags === 10 ? 16 : 0);
}
var rows = DS.ltTownRows, click = DS.ltTownClick;
DS.ltTownRows = function (row) {
  var s = DS.G && DS.G.save, n = s ? best(day()) : 0;
  return rows.apply(this, arguments) + row('exp', 'it_flag', '다섯 고개', '하루 도전 · 골드와 모집권', n >= 10 ? '' : n ? '오늘 ' + n + '/10' : '오늘 도전');
};
DS.ltTownClick = function (k) {
  if (k !== 'exp') return click.apply(this, arguments);
  DS.expOpen(); return true;
};
DS.expOpen = function () {
  if (active && active.isConnected) return active;
  var why = DS.arenaCan(), g = DS.G;
  if (why) { U.toast('지금은 도전할 수 없다'); return null; }
  var run = F.create(g.save, day()), log = [], cleanup, record = false, paid = 0, paidTk = 0;
  if (!run) { U.toast('출전할 사람이 없다'); return null; }
  var mask = owned(), fresh = 0, safe = true, aim = -1, review, midnight;
  var ov = active = U.overlay('<div class="xe"></div>', 'xe-ov'), root = ov.querySelector('.xe');
  ov.onclose = function () { clearTimeout(midnight); if (review) review.close(); if (cleanup) cleanup(); active = null; };
  function header() {
    var s = String(run.seed);
    return '<header><b>다섯 고개</b><span>' + s.slice(4,6) + '.' + s.slice(6) + ' · 하루 도전</span><button class="nav-exit" data-xe="exit" aria-label="닫기"></button></header>';
  }
  function trail() {
    var scene = run.state === 'done' && log[log.length-1].win ? 'win' : run.state;
    var h = '<div class="xe-art">' + DS.expArt(run.round, run.seed, scene) + '<div><span>' + run.round + ' / 5</span><strong>' + names[run.round-1] + '</strong></div></div><div class="xe-path">';
    names.forEach(function (name,i) {
      var r = log[i];
      h += '<span class="' + (r ? (r.win ? 'won' : 'lost') : i+1 === run.round ? 'here' : '') + '">' + (r ? (r.win ? flag() + r.flags : '×') : i+1) + '</span>';
    });
    return h + '</div><div class="xe-score"><b>' + flag() + '깃발 ' + run.flags + ' / 10</b><span>오늘 최고 ' + best(day()) + '개</span></div>';
  }
  function party(rest) {
    var alive = 0, h = '';
    run.party.forEach(function (u,i) {
      var hp = Math.ceil(u.hp / u.mhp * 100);
      if (hp) alive++;
      var face = DS.unitSprite(u);
      var gain = rest ? rest.hp[i] - u.hp : 0;
      h += '<div><span class="xe-face">' + U.sprTag(U.esc(face[0]),U.esc(face[1] || ''),1.25) + '<em>' + U.esc(String(u.name)) + '</em></span>' +
        '<b>' + (hp ? hp + '%' : '쓰러짐') + (gain ? '<small> → ' + Math.ceil(rest.hp[i] / u.mhp * 100) + '%</small>' : '') + '</b>' +
        '<i><i style="width:' + (rest ? rest.hp[i] : u.hp) / u.mhp * 100 + '%"></i><i style="width:' + u.hp / u.mhp * 100 + '%;background:' + (hp <= 30 ? '#ff9178' : '#7bdcc3') + '"></i></i></div>';
    });
    var note = rest ? (rest.gain ? '현재 → 야영 후' : '') : Object.keys(gifts).map(function (id) {
      var n = run.boons.filter(function (k) { return k === id; }).length;
      return n ? gifts[id][0] + (n > 1 ? ' ×' + n : '') : '';
    }).filter(Boolean).join(' · ');
    return '<section><div class="xe-row"><b>우리 부대 · ' + alive + '/' + run.party.length + (run.reserve ? ' · 대기 ' + run.reserve + '명' : '') + '</b><span>' + note + '</span></div><div class="xe-party' + (rest ? ' resting' : '') + '">' + h + '</div></section>';
  }
  function road(hard) {
    var p = F.preview(run,hard), seen = {}, list = '';
    p.lineup.forEach(function (e) { seen[e.key] = (seen[e.key] || 0) + 1; });
    p.lineup.forEach(function (e) {
      if (!seen[e.key]) return;
      list += '<span class="xe-enemy">' + U.sprTag(e.sprite,e.pal,1.6,true) + '<span>' + U.esc(e.name) + '</span><b>×' + seen[e.key] + '</b></span>';
      delete seen[e.key];
    });
    return '<button class="xe-road ' + (hard ? 'red' : '') + '" data-xe="' + (hard ? 'hard' : 'easy') + '">' +
      '<span class="xe-sign"><b>' + (hard ? '험한 길' : '큰길') + '</b><strong>' + flag() + '+' + p.flags + '</strong></span>' +
      '<span class="xe-power">적 ' + p.count + '명 · ' + (hard ? '공격 +' + Math.round((p.attack-1)*100) + '%' : '보통 세기') + '</span>' +
      '<span class="xe-foes">' + list + '</span><span class="xe-pay" data-flags="' + p.flags + '"></span></button>';
  }
  function giftIcon(k) {
    var d = k === 'heal' ? '<path fill="#e58144" d="M5 20L7 9L10 13L16 1L17 12L21 8L23 18Q23 27 14 27Q6 27 5 20"/><path fill="#ffdf85" d="M10 22L15 13L18 20L16 26H12Z"/>' : k === 'atk' ? '<path fill="#d4ebfc" d="M7 18L22 3L27 2L26 8L11 22Z"/><path fill="#70a0bf" d="M9 20L27 2L26 8L11 22Z"/><path stroke="#f5bf5a" stroke-width="3" d="M4 14L15 25M3 26L10 19"/>' : '<path fill="#6a96bc" stroke="#ffdc8b" stroke-width="2" d="M3 6L14 2L25 6L24 18L14 27L4 18Z"/><path fill="#29405d" d="M14 4L23 7L22 17L14 24Z"/><path fill="#ffe7a4" d="M14 7L18 13L14 19L10 13Z"/>';
    return '<svg viewBox="0 0 29 29" aria-hidden="true">' + d + '</svg>';
  }
  function rewardLabels() {
    clearTimeout(midnight);
    if (!ov.isConnected) return;
    var today = day(), valid = today === run.seed, score = root.querySelector('.xe-score span');
    if (score) score.textContent = '오늘 최고 ' + best(today) + '개';
    var coins = root.querySelectorAll('.xe-pay');
    for (var i = 0; i < coins.length; i++) {
      var n = valid ? extraFlags(g.save.exp5, run.seed, run.flags + Number(coins[i].dataset.flags)) : 0;
      coins[i].textContent = n ? '승리 시 +' + n * DS.expFlagGold(g.save) + '골드' : '추가 골드 없음';
      coins[i].classList.toggle('empty', !n);
    }
    var note = root.querySelector('.xe-rule');
    if (note) note.textContent = valid ? '오늘 최고를 넘긴 깃발마다 ' + DS.expFlagGold(g.save) + '골드. 한국 시간 밤 12시에 새 도전이 열린다.' : '날이 바뀌었다. 이번 도전에서는 문양만 얻을 수 있다.';
    if (valid) midnight = setTimeout(rewardLabels, 86400000 - (Date.now() + 32400000) % 86400000 + 50);
  }
  function showAim() {
    var el = root.querySelector('.xe-aim'), buttons = root.querySelectorAll('.xe-badges button');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', i === aim ? 'true' : 'false');
    var marks = root.querySelectorAll('.xe-aim-mark');
    for (var j = 0; j < marks.length; j++) marks[j].remove();
    if (aim < 0) {
      el.textContent = fresh ? '' : '문양을 눌러 목표를 고르자. 처음 얻으면 모집권 한 장.';
      return;
    }
    var wins = log.filter(function (r) { return r.win; }).length;
    var left = Object.keys(gifts).filter(function (id) { return run.boons.indexOf(id) < 0; });
    var possible = [true, safe, run.boons.indexOf('heal') < 0, left.length <= 4 - run.boons.length, run.flags === 2 * wins];
    var progress = wins + '/5';
    if (aim === 3 && left.length) progress = '남은 선택 · ' + left.map(function (k) { return gifts[k][0]; }).join(', ');
    if (!possible[aim] || run.state === 'done' && wins < 5) progress = '다음 도전에';

    if (possible[aim] && !(mask & (1 << aim))) {
      var picks = aim === 4 ? ['hard'] : aim === 2 ? ['atk','def'] : aim === 3 ? left : [];
      picks.forEach(function (k) {
        var btn = root.querySelector('[data-xe="' + k + '"]');
        if (!btn) return;
        var mark = document.createElement('span');
        mark.className = 'xe-aim-mark'; mark.textContent = cloth[aim][0];
        btn.appendChild(mark);
      });
    }
    if (mask & (1 << aim)) progress = '획득';
    el.textContent = cloth[aim][1] + ' · ' + progress;
  }
  function playIcon() {
    return '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M10 7.5L17 12L10 16.5Z" fill="currentColor"/></svg>';
  }
  function camp(last) {
    var rest = F.restPlan(run);
    var h = '<div class="xe-clear"><b>깃발 +' + last.flags + (last.gold ? ' · ' + last.gold + '골드' : '') + ' · ' + last.time + '초</b>' +
      '<button data-xe="replay" data-round="' + run.round + '">' + playIcon() + '다시 보기</button></div>' +
      party(rest) + '<h3>쉬어 가며 하나를 고르자</h3>';
    Object.keys(gifts).forEach(function (id) {
      var info = gifts[id][1];
      if (id === 'heal') {
        info = rest.gain ? '체력 합계 +' + rest.gain : '모두 체력이 가득 찼다';
        if (rest.revive >= 0) info += ' · ' + U.esc(run.party[rest.revive].name) + ' 일어남';
      }
      h += '<button class="xe-gift" data-xe="' + id + '">' + giftIcon(id) + '<b>' + gifts[id][0] + '</b><span>' + info + '</span></button>';
    });
    return h;
  }
  function render() {
    var h = header() + trail(), last = log[log.length-1];
    if (run.state === 'ready') {
      h += '<p class="xe-story">' + story[run.round-1] + '</p>' + party() +
        '<div class="xe-row"><h3>어느 길로 갈까?</h3><span>자동 전투 · 90초</span></div><div class="xe-roads">' + road(false) + road(true) + '</div>';
    } else if (run.state === 'camp') {
      h += camp(last);
    } else {
      h += '<h3 class="xe-end">' + (last.win ? (run.flags === 10 ? '열 깃발의 주인' : '다섯 고개를 넘었다!') : '여기서 발을 돌렸다') + '</h3><p>' + (record ? '오늘 최고 기록을 세웠다! ' : '') + (paid ? '받은 골드 ' + paid + '. ' : '') + (last.win ? '해가 뜬다. 성 위에 우리 깃발이 올랐다.' : '다음에는 다른 길을 골라 보자.') + '</p>';
      h += '<div class="xe-row"><b>지나온 길</b><span>고개를 누르면 다시 보기</span></div>';
      log.forEach(function (r,i) {
        h += '<button class="xe-log" data-xe="replay" data-round="' + (i+1) + '"><b>' + names[i] + '</b><span>' + (r.hard ? '험한 길' : '큰길') + ' · ' + r.time + '초' + (run.boons[i] ? ' · ' + gifts[run.boons[i]][0] : '') + '</span><b>' + (r.win ? '+' + r.flags : '패배') + playIcon() + '</b></button>';
      });
      h += '<button class="xe-again" data-xe="again">다시 도전</button><button class="xe-back" data-xe="exit">돌아가기</button>';
    }
    h += badgeRow(mask, fresh, paidTk, aim);
    if (run.state === 'ready') h += '<p class="xe-help">남은 체력으로 다음 고개에 오른다. 본편에서 죽거나 물건을 잃지 않는다. <span class="xe-rule"></span></p>';
    if (run.state === 'ready' || run.state === 'camp') h += '<button class="xe-back" data-xe="exit">돌아가기</button>';
    root.innerHTML = h; U.hydrate(root); root.scrollTop = 0;
    showAim(); rewardLabels();
  }
  function fightHeader(round, hard, replaying) {
    return '<header class="xe-fighting">' +
      '<h3>' + names[round-1] + ' · ' + (hard ? '험한 길' : '큰길') + '</h3><span>' +
      (replaying ? '다시 보기' : round + ' / 5') + '</span><button ' +
      (replaying ? 'class="nav-exit nav-back" data-close aria-label="돌아가기"' : 'class="nav-exit" data-xe="exit" aria-label="닫기"') + '></button></header><div class="xe-view"></div>';
  }

  function replay(row) {
    if (!row || review) return;
    var box = review = U.overlay('<div class="xe">' + fightHeader(row.before.round, row.hard, true) + '</div>', 'xe-ov xe-review');
    var stop = DS.expView(box.querySelector('.xe-view'), row.before, row.hard, function () { box.close(); }, { replay: true, duration: row.time });
    box.onclose = function () { stop(); review = null; };
  }
  function start(hard) {
    clearTimeout(midnight);
    var before = JSON.parse(JSON.stringify(run));
    root.innerHTML = fightHeader(run.round, hard);
    root.scrollTop = 0;
    cleanup = DS.expView(root.querySelector('.xe-view'), run, hard, function (result,sim) {
      cleanup = null;
      if (!ov.isConnected) return;
      var row = {before:before, hard:hard, flags:sim.expFlags, win:result === 'win', time:+sim.t.toFixed(2)};
      log.push(row);
      if (run.party.some(function (u) { return !u.hp; })) safe = false;

      var medal = result === 'win' && run.state === 'done' ? medals(run, safe) : 0, today = run.seed === day();
      var got = DS.expSettle(g.save, today ? run.seed : 0, today && result === 'win' ? run.flags : 0, medal);
      mask = owned(); fresh = got.fresh; paidTk = got.tk;
      if (got.rec) record = true;
      if (got.gold) { row.gold = got.gold; paid += got.gold; }
      if (got.gold || got.tk) { if (U.persist) U.persist(); }
      U.A(result === 'win' ? 'win' : 'cancel'); render();
    });
  }
  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-xe]'); if (!b || !root.contains(b)) return;
    var k = b.dataset.xe;
    U.A('tap');
    if (root.querySelector('.xe-check') && k !== 'stay' && k !== 'exit') return;
    if (k === 'replay') { replay(log[+b.dataset.round-1]); return; }
    if (k === 'badge') {
      var i = +b.dataset.index;
      if (!cloth[i]) return;
      aim = aim === i ? -1 : i; showAim();
      return;
    }
    if (k === 'exit') {
      if (run.state === 'done' || run.state === 'ready' && !log.length || root.querySelector('.xe-check')) { ov.close(); return; }
      var pause = root.querySelector('[data-ev="pause"]'), resume = pause && root.querySelector('.ev-stop').hidden;
      if (resume) pause.click();
      var box = document.createElement('div'); box.className = 'xe-check';
      box.innerHTML = '<b>도전을 끝낼까?</b><button data-xe="stay">계속</button><button data-xe="exit">끝내기</button>';
      box.resume = resume; root.prepend(box); root.scrollTop = 0; return;
    }
    if (k === 'stay') { var again = b.parentNode.resume; b.parentNode.remove();
      if (again) root.querySelector('[data-ev="pause"]').click();
      return; }
    if (run.state === 'ready' && (k === 'easy' || k === 'hard')) { start(k === 'hard'); return; }
    if (run.state === 'camp' && F.boon(run,k)) render();
    if (run.state === 'done' && k === 'again') { run = F.create(g.save,day()); log = []; safe = true; fresh = 0; record = false; paid = 0; paidTk = 0; render(); }
  });
  render(); return ov;
};
})();

;document.getElementById('firstLight').parts++;
