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
// 8.6.0 이름난 인연(숨은 인연 열둘)은 저마다의 마무리 한 방을 갖는다. 세기는 같고 모습과 이름만 다르다
J.FIN = { peach: '꽃비 세 칼', three: '세 번의 물결', doctors: '세 개의 침', joseon: '별시계', goguryeo: '하늘 화살', force: '빛과 그림자', ice: '불꽃과 고드름', breath: '물의 고리', camelot: '둥근 별', troy: '무너지지 않는 벽', imjin: '구르는 바위', fists: '세 주먹' };
function bond(a, b) { var i; for (i = 0; i < a._wb.k.length; i++) if (J.FIN[a._wb.k[i]] && b._wb.k.indexOf(a._wb.k[i]) >= 0) return a._wb.k[i]; for (i = 0; i < a._wb.k.length; i++) if (b._wb.k.indexOf(a._wb.k[i]) >= 0) return a._wb.k[i]; return null; }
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
// ───────── 화면 ─────────
var U = DS.ui, esc = U.esc, G = DS.G, V = DS.View.prototype;
var T = DS.JOINT_TXT = { bar: '합동 기회', go: '{b}의 필살기를 이어 쓰자', wait: '{b}의 필살기가 차는 중 {p}%', rsv: '{b}의 필살기 예약', float: '합동!', tag: '합동 필살기' };
function A(k) { try { U.A(k); } catch (x) {} }
function nm(u) { return (u && u.name) || ''; }
function bondName(k) { var B = null; [DS.WI_BOND, DS.WI_WORK, DS.WI_DUO].forEach(function (L) { (L || []).forEach(function (b) { if (b.k === k) B = b; }); }); return B ? B.n : ''; }
DS.jointName = bondName;
// 이름난 인연의 마무리. (g, p, el 지난 초, a 옅어짐, x, y 맞는 자리, d 0~1 떨어지는 정도)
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
// 두 빛이 엇갈려 내리꽂힌 뒤, 금빛 고리가 번진다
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
