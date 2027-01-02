

var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var moves = Object.create(null);
function use(kind, list) {
  list.split(' ').forEach(function (id) { moves[id] = kind; });
}
use('run', 'bb_rush b_charge bu_horn e_gore fin_dash');
use('breath', 'bb_firebreath bb_frostbreath bb_venombreath bb_bonebreath fin_breath b_venom b_frost b_breath');
use('raise', 'b_meteor bb_meteor e_emberfall bb_rocks b_cavein fin_rain');
use('toss', 'b_boulder e_lob b_fire');
use('stomp', 'b_quake bb_slam bu_cataclysm e_smash');
use('dive', 'bb_burrow e_burrow b_pounce e_shadow b_blink');
use('wing', 'bb_wing');
use('turn', 'bb_tail b_scythe e_shove fin_cut fin_arc fin_sweep');
use('draw', 'b_spikes b_volley');
use('pull', 'b_sluice e_drain');
use('wave', 'b_tide b_cloud bb_pool bu_plague b_plague');
use('bell', 'b_chime');
use('flare', 'b_erupt bu_inferno bu_glacier bu_dusk fin_end');
use('call', 'b_howl bu_moon e_wail b_sumGhost b_sumImp b_sumSkel b_sumGob b_sumScorp');
use('cross', 'b_cross b_judge fin_judge bu_tomb b_curse b_charm');
use('brace', 'b_harden b_gloom b_dark');
function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t*t*(3-2*t); }


function heading(u, c) {
  var f = u.face < 0 ? -1 : 1;
  if (!c || !c.c || (DS.SKILLS[c.sk] || {}).tg !== 'dir') return f;
  return c.c[0] < u.x ? -1 : c.c[0] >= u.x + (u.fw || 1) ? 1 : 0;
}

function body(g, x, y) {
  g.translate(x, y + this.dy);
  g.rotate(this.roll);
  g.transform(this.sx, 0, -this.lean, this.sy, 0, 0);
  g.translate(-x, -y);
}

function left(view, c) {
  if (c.fin && view.sim && view.sim.fin && view.sim.fin.next) {
    var next = view.sim.fin.next(view.sim);
    if (next && next.sk === c.sk && next.cast) return next.t;
  }
  return c.t;
}
DS.bossAction = function (view, v, pose) {
  var u = v.u;
  if (DS.ART !== 'new' || view.calmN || view.lite || view.lowFx || u.dead || u.fake ||
      u.role !== 'boss' || u.side !== 'enemy' || v.dying >= 0 || u.pro) return null;
  var c = u.casting, last = view.lastSk && view.lastSk[u.id], dt = last && (view.time - last.t);
  var release = !c && last && last.sk && dt >= 0 && dt < 0.30;
  var oven = u.type === 'ignar' && u.fw === 4 && u.fh === 2 && DS.oven;
  var hot = oven && u.mhp > 0 && u.hp <= u.mhp * (u.enr && u.enr.th || 0.35);
  if (!hot && !release && !c) return null;
  var act = v.bossPose || (v.bossPose = { body: body });
  act.sx = act.sy = 1; act.dy = act.roll = act.lean = 0; act.pose = pose;
  act.sun = hot ? oven.sun : null;
  act.heat = hot ? 0.76 + 0.18 * Math.sin((view.sim ? view.sim.t : view.time) * 5) : 0;
  if ((!release && !c) || (c && !(c.dur > 0))) return hot ? act : null;

  var sk = c ? c.sk : last.sk, kind = moves[sk] || 'call';
  var face = u.face < 0 ? -1 : 1, d = heading(u, c), rem = c ? left(view, c) : 0;
  var p = c ? Math.max(0, Math.min(1, 1 - rem / c.dur)) : 1;
  var load = ease(p / 0.64), snap = ease((p - 0.78) / 0.22);

  var k = release ? 1 - ease(dt / 0.30) : 1;
  var big = u.fw > 1 || u.fh > 1, reach = big ? 1 : 1.4;
  var lean = 0, tall = 0, wide = 0, lift = 0, roll = 0, hand = 'cast';
  switch (kind) {
  case 'run': // 뿔을 낮춘 채 뒤로 앉았다가 마지막에 앞으로
    lean = -0.08*load + 0.22*snap; tall = -0.18*load + 0.10*snap; wide = 0.05*load; hand = 'atk'; break;
  case 'breath':
    lean = -0.08*load + 0.19*snap; tall = 0.055*load - 0.10*snap; wide = 0.045*(load-snap);
    if (oven && sk === 'bb_firebreath' && c) {

      hand = rem <= 0.30 ? 'ovenJaw' : p >= 0.45 ? 'ovenFull' : 'ovenDraw';
      lean *= 0.35; tall *= 0.45;
    }
    break;
  case 'raise': // 낙하 기술은 위를 보고, 한 번에 내린다.
    lean = -0.11*load + 0.15*snap; tall = 0.08*load - 0.12*snap; lift = 2.6*(load-snap);
    if (oven && sk === 'bb_meteor' && (c || k > 0.6)) {
      hand = p < 0.37 ? 'ovenWing' : 'ovenSky';
      lean *= 0.35; lift = 0; tall *= 0.5;
    }
    break;
  case 'toss':
    roll = -0.14*load + 0.24*snap; tall = -0.07*load + 0.11*snap; hand = p > 0.88 ? 'atk' : 'cast'; break;
  case 'stomp':
    tall = 0.075*load - 0.23*snap; wide = 0.08*snap; lift = 3.6*(load-snap);
    hand = p > 0.86 ? 'atk' : 'cast'; break;
  case 'dive':
    tall = -0.26*load + 0.12*snap; lean = 0.08*load; wide = 0.11*load; hand = 'atk'; break;
  case 'wing':
    lift = (load-snap)*(3.3 + 1.7*Math.cos(p*12.57)); wide = 0.11*load - 0.17*snap;
    hand = p < 0.32 || (p > 0.52 && p < 0.83) ? 'cast' : 'atk'; break;
  case 'turn':
    lean = -0.15*load + 0.28*snap; wide = -0.14*Math.sin(p*Math.PI); hand = 'atk'; break;
  case 'draw':
    lean = -0.12*(load-snap); wide = 0.09*load - 0.14*snap; hand = 'atk'; break;
  case 'pull':
    lean = 0.14*load - 0.27*snap; tall = -0.11*load + 0.19*snap; hand = p < 0.84 ? 'atk' : 'cast'; break;
  case 'wave':
    roll = -0.10*Math.sin(p*6.28); tall = 0.07*load; lift = 2.2*(load-snap); break;
  case 'bell': // 31화. 네 갈래 반향을 울리기 전 세 번 흔들린다.
    roll = 0.20*Math.sin(p*9.42)*ease(p*5); break;
  case 'flare':
    tall = -0.13*load + 0.22*snap; wide = -0.07*load + 0.16*snap; lift = 2*snap; break;
  case 'cross':
    wide = 0.12*load - 0.15*snap; tall = 0.035*load; hand = p > 0.75 ? 'atk' : 'cast'; break;
  case 'brace':
    wide = 0.13*load; tall = -0.12*load; break;
  default: // 소환과 울음
    lean = -0.09*load; tall = 0.085*load; lift = 1.5*load;
  }

  if (sk === 'bb_slam') { roll -= 0.13*(load-snap); lift *= 0.25; }
  if (sk === 'b_cavein') { lean = 0; wide = -0.10*(load-snap); lift = 0; }

  if (sk.indexOf('bu_') === 0 && c) {
    var crouch = ease(p/0.22) - ease((p-0.22)/0.30);
    tall -= 0.15*crouch; wide += 0.09*crouch; lean -= 0.07*crouch;
    if (p < 0.38) hand = 'atk';
    if (oven && sk === 'bu_inferno') {
      hand = p < 0.38 ? 'ovenFull' : p < 0.77 ? 'ovenSky' : 'ovenJaw';
    }
  }
  act.pose = (p < 0.08 && !oven) || k < 0.14 ? pose : hand;
  act.lean = lean * d * reach * k;
  act.roll = roll * face * k;
  act.dy = -lift * k;
  act.sy += tall * k;
  act.sx += wide * k;
  return act;
};
})();









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui || !DS.G || !DS.prolArt || !DS.scene6kit) return;
var G = DS.G, AR = DS.prolArt, PI2 = 6.2832;
var P = DS.FINSTAGE = {
  rows: 17,                                                       // 싸움 칸이 이만큼은 보여야 무대에 맞춘 카메라 (작은 화면은 맹주를 따라간다)
  guard: 900,                                                     // 장면이 뜨고 이만큼(ms)은 눌러도 넘어가지 않는다
  dog: 24000,                                                     // 지킴이: 장면 하나가 이보다 오래 머물지 않는다 (손을 기다리는 것은 빼고)
  film: { open: 9, gate: 5, king: 8, line: 4.6, pull: 9e9, last: 6.6 }, seen: { open: 1.7, gate: 1.7, king: 2.2, line: 3 }, calm: 1.8, cap: 2.4,      // 장면의 초 · 다시 볼 때의 초 · 움직임 줄이기 · 글 한 줄
  move: 0.6                                                       // 줄 한 가닥이 옮겨 가는 초
};

var WHO = [
  { who: 'grok', n: '만석', x: 4, c: 'inf', art: 'b6_grok_free', s: 19 }, { who: 'bargan', n: '억쇠', x: 5, c: 'arc', art: 'bargan_free', s: 32 }, { who: 'roen', n: '맏형', x: 8, c: 'cav', art: 'b6_roen_free', s: 19 },
  { who: 'king', n: '마루', x: 3, c: 'sha', art: 'king_free', s: 15 }, { who: 'pippin', n: '까치', x: 9, c: 'mon', art: 'b6_pippin_free', s: 18 }, { who: 'shara', n: '여왕전갈', x: 2, c: 'fly', art: 'shara_free', s: 21 },
  { who: 'tormak', n: '우렁', x: 10, c: 'mag', art: 'tormak_free', s: 21 }, { who: 'warden', n: '돌장승', x: 11, c: 'mar', art: 'warden_free', s: 21 }, { who: 'shewolf', n: '어미늑대', x: 1, c: 'cle', art: 'b6_shewolf_free', s: 20 },
  { who: 'bori', n: '보리', x: 7, c: 'pike', art: 'bori', s: 18 }];
var ALIAS = { '학날개 아씨': 8, '새끼 늑대': 8, '막내': 2, '대장장이': 9 };
var OLD = { 1: 'A', 2: 'B', 3: 'D', 4: 'E', 5: 'G', 6: 'Z' }, COME = { A: 3, B: 6, C: 8, D: 8, E: 9, F: 10, G: 10, Z: 10 };
var ORD = [8, 5, 3, 0, 1, 9, 2, 4, 6, 7];      // 왼쪽부터 (자리 차례)
var st = null, fm = null, ak = null, C2 = {};
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function sm(a, b, x) { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function lite() { return !!(DS.fxLite && DS.fxLite()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function mute() { return !!G.quiet && !DS.finStageForce; }
function A(n, a) { try { DS.Audio.sfx(n, a); } catch (x) {} }
function bgm(n) { try { DS.Audio.bgm(n); } catch (x) {} }
function buzz(p) { if (!calm()) try { if (navigator.vibrate) navigator.vibrate(p); } catch (x) {} }
function shake(k) { if (G.view && !calm()) G.view.shake = Math.max(G.view.shake || 0, k); }
function cvs(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }
function rgb(h) { var n = parseInt(h.slice(1), 16); return (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255); }
function glow(g, x, y, r, col, a) { if (a <= 0.004 || r <= 0) return; var q = g.createRadialGradient(x, y, 0, x, y, r), c = rgb(col); q.addColorStop(0, 'rgba(' + c + ',' + a.toFixed(3) + ')'); q.addColorStop(0.45, 'rgba(' + c + ',' + (a * 0.35).toFixed(3) + ')'); q.addColorStop(1, 'rgba(' + c + ',0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
function once(k, f) { return C2[k] || (C2[k] = f()); }
function keyOf(C) { return C ? C.key || OLD[C.ph] || 'A' : 'A'; }
DS.finKey = keyOf;
DS.finActs = function (C) { return C && C.key ? 6 : 5; };

function ropes(C) { if (C && C.rope && C.rope.length === 10) return C.rope; var n = COME[keyOf(C)] || 1; return WHO.map(function (w, i) { return { i: i, who: w.who, by: i < n ? 'hand' : 'hero', hp: 1 }; }); }
DS.finRopes = ropes; DS.finWho = WHO;
function whoIdx(n) { for (var i = 0; i < 10; i++) if (WHO[i].n === n || WHO[i].who === n) return i; return ALIAS[n] != null ? ALIAS[n] : -1; }


function sx(i) { return 104 + (WHO[i].x - 6) * 15; }      // 규칙의 칸은 x 그대로다. 그림만 조금 모아 세운다 (오른쪽 아래의 단추를 비킨다)
function sy(i) { var q = (WHO[i].x - 6) / 5; return 12.9 * 16 - q * q * 11; }
function starX(i) { return 104 + (WHO[i].x - 6) * 17.6; }
function starY(i) { var q = (WHO[i].x - 6) / 5; return (st ? st.top : -5) * 16 + 15 + q * q * 12; }

function topRow(v) { var R = (v.H - v.inset.top - v.inset.bottom) / v.k / 16; if (R < P.rows || v.W > v.H * 1.1) return null; return Math.max(-8, Math.min(-3.4, R < 19.4 ? 14.4 - R : -5 - (R - 19.4) * 0.5)); }
DS.finCam = function (v) {
  if (!st || !v.fin) return null; var t = topRow(v), f = v.vu[v.focus]; st.fix = t != null; if (t == null) return null;
  if (Math.abs(st.top - t) > 0.01) { st.top = t; st.bake = null; } if (f && f.y > 14) return null; return t * 16 - v.inset.top / v.k;
};
DS.finSky = function (v) { return st && v.fin ? 56 : 0; };      // 맹주를 따라갈 때 위로 더 오를 수 있는 만큼


var MOOD = {      // 하늘의 빛깔 [위, 가운데, 아래] · 문이 닫힌 만큼 · 눈 · 그림자 · 잔별 · 붉은 줄
  A: { s: ['#05040d', '#120d28', '#2a1c4a'], gate: 0.94, eyes: 0, sh: 0, dots: 1 }, B: { s: ['#05040d', '#0f0a22', '#24123c'], gate: 0, eyes: 1, sh: 0, dots: 0.8 },
  C: { s: ['#04030b', '#0c081c', '#1b0f30'], gate: 0, eyes: 0.8, sh: 0, dots: 0.6 }, D: { s: ['#04030a', '#0a0718', '#170e28'], gate: 0, eyes: 0, sh: 0.55, dots: 0.4 },
  E: { s: ['#020106', '#030208', '#06040e'], gate: 0, eyes: 0, sh: 1, dots: 0 }, F: { s: ['#030209', '#080616', '#120c22'], gate: 0, eyes: 0, sh: 0.8, dots: 0.3 },
  G: { s: ['#04030b', '#0d0a1c', '#1e1226'], gate: 0, eyes: 0, sh: 0.62, dots: 0.5, red: 0.6 }, Z: { s: ['#0a0a22', '#2a1636', '#8a3436'], gate: 0, eyes: 0, sh: 0, dots: 0.3, red: 1, light: 1 }
};
function kingShade() {      // 하늘을 덮는 왕의 그림자 (문까지 덮는다)
  return once('shade', function () {
    var a = DS.mon6 && DS.mon6.art('duskking', lite() ? 420 : 640); if (!a) return cvs(2, 2); var s = cvs(a.width, a.height), q = s.getContext('2d'), l;
    q.drawImage(a, 0, 0); q.globalCompositeOperation = 'source-atop'; q.fillStyle = 'rgba(9,5,18,.74)'; q.fillRect(0, 0, s.width, s.height);
    q.globalCompositeOperation = 'destination-in'; l = q.createLinearGradient(0, 0, 0, s.height); l.addColorStop(0, '#000'); l.addColorStop(0.5, '#000'); l.addColorStop(0.8, 'rgba(0,0,0,0)'); q.fillStyle = l; q.fillRect(0, 0, s.width, s.height); return s;
  });
}
function bakeSky(v, key) {
  var S = Math.min(2, v.dpr) * v.k0 * (v.lite ? 0.6 : 1), x0 = Math.min(-24, Math.floor((208 - v.W / v.k0) / 2) - 8), w = 208 - x0 * 2, y0 = Math.floor(st.top * 16 - (st.fix ? 2 : 40)), h = 33 - y0, c = cvs(w * S, h * S), g = c.getContext('2d'), M = MOOD[key] || MOOD.A, q, i;
  g.setTransform(S, 0, 0, S, -x0 * S, -y0 * S); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  q = g.createLinearGradient(0, st.top * 16 - 20, 0, 6); q.addColorStop(0, M.s[0]); q.addColorStop(0.55, M.s[1]); q.addColorStop(1, M.s[2]); g.fillStyle = q; g.fillRect(x0, y0, w, -y0 + 1); g.fillRect(x0, 0, -x0, 17); g.fillRect(208, 0, -x0, 17);
  if (M.red) { q = g.createLinearGradient(0, -52, 0, 3); q.addColorStop(0, 'rgba(226,84,58,0)'); q.addColorStop(1 - 0.35 * M.red, 'rgba(206,64,58,' + (0.35 * M.red).toFixed(2) + ')'); q.addColorStop(1, 'rgba(255,170,104,' + (0.8 * M.red).toFixed(2) + ')'); g.fillStyle = q; g.fillRect(x0, -52, w, 55); }
  g.fillStyle = '#e0d8ff'; for (i = 0; i < 110; i++) { g.globalAlpha = (0.14 + (i * 37 % 10) / 24) * M.dots; q = i % 7 ? 0.5 : 0.9; g.fillRect(x0 + (i * 53 + i * i * 7) % w, y0 + (i * 31 + i * i * 3) % Math.max(20, -y0 - 10), q, q); } g.globalAlpha = 1;
  if (DS.paintVistaSky) DS.paintVistaSky(g, key);
  if (DS.prologueKit) {
    DS.prologueKit.gate(g, 104, -3, M.gate, 0, true); if (M.eyes) DS.prologueKit.eyes(g, 104, -3, M.eyes, 0, true);
    if (M.light) { q = g.createLinearGradient(0, -34, 0, 32); q.addColorStop(0, 'rgba(255,150,96,.35)'); q.addColorStop(1, 'rgba(255,220,160,.95)'); g.fillStyle = q; g.fillRect(64, -34, 80, 66); } else if (M.gate > 0) { g.fillStyle = 'rgba(196,156,255,.85)'; g.fillRect(103.2, -34, 1.6, 66); }
  }
  if (M.sh) { var im = kingShade(), sw = 236, sh = sw * im.height / Math.max(1, im.width); g.globalAlpha = M.sh; g.drawImage(im, 104 - sw / 2, Math.min(-6.3 * 16, (st.top - 1.4) * 16), sw, sh); g.globalAlpha = 1; }
  return { cv: c, x: x0, y: y0, w: w, h: h, key: key };
}
function orbCv(c, on) { return once('orb' + c + on, function () { var k = cvs(144, 144), g = k.getContext('2d'); if (on) AR.orb(g, 72, 72, 26, c, 1, 1); else { g.fillStyle = '#0b0914'; g.strokeStyle = '#4a4460'; g.lineWidth = 3; g.beginPath(); g.arc(72, 72, 24, 0, PI2); g.fill(); g.stroke(); } return k; }); }
function boriArt() {      // 보리: 성심기사단 막내. 기사단의 하얀 옷 그대로, 가리개를 걷은 얼굴
  var a = DS.mon6 && DS.mon6.art('knight_soldier', 176); if (!a) return null; var c = cvs(176, 176), g = c.getContext('2d'); g.drawImage(a, 0, 0, 176, 176);
  g.save(); g.translate(76, 74); g.fillStyle = '#120e1c'; g.beginPath(); g.ellipse(0, 0, 27, 21, 0, 0, PI2); g.fill(); g.fillStyle = '#f3c9a2'; g.beginPath(); g.ellipse(0, 0, 24.5, 18.6, 0, 0, PI2); g.fill();
  g.fillStyle = '#7a4a2c'; g.beginPath(); g.ellipse(0, -13, 23, 7.4, 0, Math.PI, PI2); g.quadraticCurveTo(8, -7, 2, -8); g.quadraticCurveTo(-8, -5, -23, -10); g.fill();
  g.fillStyle = '#241a2c'; [-9, 10].forEach(function (x) { g.beginPath(); g.ellipse(x, 1.6, 3.4, 4.8, 0, 0, PI2); g.fill(); }); g.fillStyle = '#fff'; [-8, 11].forEach(function (x) { g.beginPath(); g.arc(x, -0.4, 1.4, 0, PI2); g.fill(); });
  g.fillStyle = 'rgba(232,110,110,.5)'; [-16, 17].forEach(function (x) { g.beginPath(); g.ellipse(x, 7.4, 3.8, 2.4, 0, 0, PI2); g.fill(); }); g.strokeStyle = '#241a2c'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(0.5, 7, 4.4, 0.35, 2.8); g.stroke(); g.restore(); return c;
}
function figCv(i) {      // 줄 든 사람 한 장: { cv, w, h } (지도 화소)
  var W = WHO[i]; return once('fig' + i, function () {
    var im = null, s = W.s; try { im = W.art === 'bori' ? boriArt() : DS.mon6 && DS.mon6.art(W.art, Math.round(s * 9)); } catch (x) {} if (!im) try { im = DS.spriteCanvas('npc_0', null, { hd: 1 }); } catch (x2) { im = cvs(2, 2); }
    var asp = im.height / im.width, X = 6, w = s + 8, h = s * asp + 6, c = cvs(w * X, h * X), g = c.getContext('2d'); g.scale(X, X); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(w / 2, h - 2.6, s * 0.38, 2, 0, 0, PI2); g.fill(); g.drawImage(im, w / 2 - s / 2, h - 2 - s * asp * 0.97, s, s * asp); return { cv: c, w: w, h: h };
  });
}
function flagCv(c, up) { var img = AR.crest(c); return once('flag' + c + up + (img ? 1 : 0), function () { var k = cvs(200, 200), g = k.getContext('2d'); g.scale(5, 5); AR.flag(g, 12, 38, 27, c, 1.3, up ? 1 : 0.1, 1); return k; }); }
function crowdCv(n) {      // 뒤에 선 사람들 n 줄 (그림만)
  return once('crowd' + n, function () {
    var X = 4, c = cvs(232 * X, (n * 7 + 22) * X), g = c.getContext('2d'), r, i; g.scale(X, X); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    for (r = 0; r < n; r++) for (i = 0; i < 19; i++) { var x = i * 12.4 + (r % 2) * 6 - 6, y = r * 7, cc = AR.LINE[(i * 3 + r) % 10]; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x + 3, y + 13, 7, 2); if ((i * 7 + r * 3) % 6 === 0) { g.fillStyle = '#120e1c'; g.fillRect(x + 11.4, y - 1, 1.6, 15); g.fillStyle = AR.WCOL[cc]; g.fillRect(x + 12.6, y, 7, 4.6); } try { g.drawImage(DS.spriteCanvas((r * 5 + i) % 4 === 3 ? 'npc_' + (i % 4) : DS.lookName(cc, 1 + (i + r) % 4), null, { hd: 1 }), x, y + 1, 13, 13); } catch (e) {} }
    return c;
  });
}
function kingBig() { return once('kingBig', function () { return DS.mon6 && DS.mon6.art('duskking', Math.min(1000, Math.round(Math.min(innerWidth, 700) * 1.1 * Math.min(lite() ? 1 : 2, window.devicePixelRatio || 1)))); }); }

function warm() {
  var L = WHO.map(function (w, i) { return function () { figCv(i); orbCv(w.c, 1); orbCv(w.c, 0); flagCv(w.c, 1); }; }).concat([function () { crowdCv(1); crowdCv(2); }, kingShade, function () { if (!lite()) crowdCv(4); }, function () { if (!mute()) kingBig(); }]), me = st;
  AR.LINE.forEach(AR.crest);
  (function go() { if (!st || st !== me || !L.length) return; var t0 = performance.now(); try { L.shift()(); } catch (x) {} setTimeout(go, Math.min(400, 40 + (performance.now() - t0) * 3)); })();
}



function lordOut() { var sim = st.sim, sv = G.save; return (sv && sim.byId['c' + sv.hero]) || null; }
function lordArt() { return once('lord', function () { var sv = G.save, ch = sv && sv.chars[sv.hero], L = null, n = ''; try { L = ch && DS.charLook ? DS.charLook(ch, sv) : null; n = L ? L[0] : ch && DS.charSprite ? DS.charSprite(ch, sv) : ''; } catch (x) {} n = n || (ch && DS.lookName(ch.cls, DS.tierOfL(ch.L), ch.tk)) || DS.lookName('inf', 6); try { return DS.spriteCanvas(n, L && L[1] || null, { hd: 1 }); } catch (x2) { return cvs(2, 2); } }); }
var LX = 104, LY = 13.35 * 16;
function heroPt(v) { var sim = st.sim, h = lordOut(), u; if (!h) return { x: LX, y: LY - 12 }; if (h.dead) h = sim.cmds()[0]; u = h && v.vu[h.id]; return u ? { x: u.x * 16 + 8, y: u.y * 16 + 3 } : { x: 104, y: 9 * 16 }; }
function line(g, x0, y0, x1, y1, bow, w, c, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + bow, (y0 + y1) / 2, x1, y1); g.stroke(); }
function rowsOf(key) { return st.full || key === 'F' || key === 'G' || key === 'Z' ? 4 : key === 'A' ? 1 : 2; }

var MID = 9.6 * 16;
function under(g, v, key, R, t, cm, still) {
  var i, r, x, y, a, bk = st.bake, n = rowsOf(key), hop = !still && st.cheer > t && !cm ? Math.abs(Math.sin((st.cheer - t) * 7)) : 0; g.globalAlpha = 1; g.imageSmoothingEnabled = true; g.lineCap = 'round'; g.drawImage(bk.cv, bk.x, bk.y, bk.w, bk.h);
  if (st.prev && !still) { a = 1 - (t - st.prevT) / 0.6; if (a <= 0) st.prev = null; else { g.globalAlpha = a; g.drawImage(st.prev.cv, st.prev.x, st.prev.y, st.prev.w, st.prev.h); g.globalAlpha = 1; } }
  for (i = 0; i < 10; i++) {      // 별
    a = st.litA[i]; x = starX(i); y = starY(i); if (a < 0.98) { g.globalAlpha = 1 - a; g.drawImage(orbCv(WHO[i].c, 0), x - 15, y - 15, 30, 30); } if (a > 0.02) { g.globalAlpha = a; g.drawImage(orbCv(WHO[i].c, 1), x - 15, y - 15, 30, 30); }
  }
  for (i = 0; i < 10; i++) {      // 줄: 별에서 손까지. 싸움을 가리지 않게 사람들 아래에 옅게 (맹주에게 간 줄은 맹주를 따라가니 따로 그린다)
    r = R[i]; if (r.by === 'hero' || (st.warn[i] > t && r.by === 'hand') || (st.mv[i] != null && t - st.mv[i] < P.move && r.by === 'hand')) continue; x = starX(i); y = starY(i) + 6; var col = AR.WCOL[WHO[i].c], dim = 0.4 + 0.6 * st.litA[i];
    if (r.by === 'hand') { line(g, x, y, sx(i), sy(i) - 13, 0, 1.6, col, 0.4 * dim); line(g, x, y, sx(i), sy(i) - 13, 0, 0.5, '#ffffff', 0.16 * dim); }
    else if (!still) line(g, x, y, r.by === 'gone' ? x + 5 : sx(i) + 6, r.by === 'gone' ? 30 : sy(i) - 2, 10, 1.1, col, 0.2 * dim);
  }
  if (v.lite) n = Math.min(2, n); g.globalAlpha = 1; g.drawImage(crowdCv(n), -12, 13.35 * 16 - hop * 3 + (!still && st.runIn > t && !cm ? (st.runIn - t) * 60 : 0), 232, n * 7 + 22);      // 뒤에 선 사람들
  lordHere(g, R); for (var o = 0; o < 10; o++) seat(g, o === 0 ? 1 : o === 1 ? 0 : o, R, t, cm || still, hop);
  if (key === 'F' && !st.train) { g.globalAlpha = 0.65; g.strokeStyle = '#fff6d8'; g.lineWidth = 1; g.beginPath(); g.ellipse(104, 12.9 * 16 - 1, 9, 3.4, 0, 0, PI2); g.stroke(); g.fillStyle = 'rgba(255,240,200,.28)'; g.fill(); g.globalAlpha = 1; }      // 가운데의 빈자리
  else if (st.train || key === 'G' || key === 'Z') g.drawImage(once('pike', function () { try { return DS.spriteCanvas(DS.lookName('pike', 10), null, { hd: 1 }); } catch (e) { return cvs(2, 2); } }), 95, 12.9 * 16 - 17, 18, 18);
}
function back(g, v, dt) {
  if (!st || !v.fin) return; var C = st.C, key = st.look || keyOf(C), t = v.time, cm = v.calmN, R = ropes(C), i, a, sm0 = g.imageSmoothingEnabled, bk = st.bake, sg = v.W + 'x' + v.H + '|' + v.k0.toFixed(3) + '|' + v.dpr + (v.lite ? 1 : 0), live = st.cheer > t || st.runIn > t; if (cm) live = false;
  if (!bk || bk.key !== key || bk.sg !== sg) { st.bake = bakeSky(v, key); st.bake.sg = sg; st.bake.n = ++st.bakes; if (bk && bk.sg === sg && !cm) { st.prev = bk; st.prevT = t; } bk = st.bake; }
  var sig = bk.n + '|' + (st.full ? 1 : 0) + (st.train ? 1 : 0); if (st.prev) live = true;
  for (i = 0; i < 10; i++) {
    a = st.lit[i] - st.litA[i]; if (cm || Math.abs(a) < 0.02) st.litA[i] = st.lit[i]; else { st.litA[i] += a * Math.min(1, dt * 7); live = true; }
    if (!cm && st.mv[i] != null && t - st.mv[i] < P.move + 0.05) live = true; sig += '|' + R[i].by.charAt(1) + R[i].by.charAt(0) + st.lit[i] + (st.warn[i] > t ? 'w' : '') + (R[i].by === 'hand' && R[i].hp < 0.98 ? Math.round(R[i].hp * 13) + (R[i].hp < 0.4 ? 'r' : '') : '') + (AR.crest(WHO[i].c) ? '' : 'x');
  }
  st.live = live; if (live) under(g, v, key, R, t, cm, false);
  else {
    var s = st.one; if (!s || s.sig !== sig) {
      var S = Math.min(2, v.dpr) * v.k0, y1 = st.fix ? Math.min(15.6 * 16, st.top * 16 + (v.H - v.inset.top - v.inset.bottom) / v.k0 + 6) : 15.6 * 16; if (!s || s.S !== S || s.y !== bk.y || s.x !== bk.x || Math.abs(s.h - (y1 - bk.y)) > 0.5) s = st.one = { cv: cvs(bk.w * S, (y1 - bk.y) * S), S: S, x: bk.x, y: bk.y, w: bk.w, h: y1 - bk.y }; s.sig = sig; st.ones = (st.ones || 0) + 1;
      var q = s.cv.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; q.clearRect(0, 0, s.cv.width, s.cv.height); q.setTransform(S, 0, 0, S, -s.x * S, -s.y * S); q.imageSmoothingQuality = 'high'; under(q, v, key, R, t, cm, true);
    } var ql = g.imageSmoothingQuality; g.globalAlpha = 1; g.imageSmoothingEnabled = Math.abs(s.S - v.dpr * v.k) > 0.001; g.imageSmoothingQuality = 'low'; var ya = Math.round((34 - s.y) * s.S), yb = Math.round((MID - s.y) * s.S), cw = s.cv.width, chh = s.cv.height;
    g.drawImage(s.cv, 0, 0, cw, ya, s.x, s.y, cw / s.S, ya / s.S); g.drawImage(s.cv, 0, yb, cw, chh - yb, s.x, s.y + yb / s.S, cw / s.S, (chh - yb) / s.S); g.imageSmoothingQuality = ql;      // 가운데(싸움터)는 비어 있으니 위와 아래만 찍고, 줄만 긋는다
    g.lineCap = 'butt'; for (i = 0; i < 10; i++) { if (R[i].by === 'hero' || (R[i].by === 'hand' && st.warn[i] > t)) continue; var x0 = starX(i), y0 = starY(i) + 6, x1 = sx(i), y2 = sy(i) - 13, wc = AR.WCOL[WHO[i].c], dm = 0.4 + 0.6 * st.litA[i]; if (R[i].by !== 'hand') { line(g, x0, y0, R[i].by === 'gone' ? x0 + 5 : x1 + 6, R[i].by === 'gone' ? 30 : sy(i) - 2, 10, 1.1, wc, 0.2 * dm); continue; } var qa = (34 - y0) / (y2 - y0), qb = (MID - y0) / (y2 - y0); line(g, x0 + (x1 - x0) * qa, 34, x0 + (x1 - x0) * qb, MID, 0, 1.6, wc, 0.44 * dm); }      // 같은 배율이면 고운 줄이기를 거치지 않는다 (느린 휴대폰에서 값이 크다)
  }
  var hp = null; g.lineCap = 'round'; for (i = 0; i < 10; i++) if (R[i].by === 'hero') { hp = hp || heroPt(v); line(g, starX(i), starY(i) + 6, hp.x + (i - 4.5) * 0.7, hp.y, 0, 1.1, AR.WCOL[WHO[i].c], 0.42 * (0.4 + 0.6 * st.litA[i])); }
  if (!cm && !v.lite) { g.fillStyle = '#ffffff'; for (i = 0; i < 10; i++) if (st.lit[i]) { a = Math.sin(t * 1.7 + i * 2.3); if (a > 0.55) { g.globalAlpha = (a - 0.55) * 1.6; g.fillRect(starX(i) + 3, starY(i) - 4, 1, 1); } } }      // 별이 이따금 반짝인다
  for (i = 0; i < st.gold.length; i++) goldTiles(g, st.gold[i], t, cm);      // 금빛 칸: 들어가 막는다
  g.globalAlpha = 1; g.imageSmoothingEnabled = sm0;
}
function lordHere(g, R) { if (lordOut()) return; g.fillStyle = 'rgba(0,0,0,.32)'; g.beginPath(); g.ellipse(LX, LY + 1, 7, 2, 0, 0, PI2); g.fill(); g.drawImage(lordArt(), LX - 9, LY - 17, 18, 18); }
function seat(g, i, R, t, cm, hop) {      // 줄을 든 사람과 깃발. 아직 안 온 자리에는 깃대 구멍만 옅게 빛난다
  var r = R[i], x = sx(i), y = sy(i), W = WHO[i], c = AR.WCOL[W.c], f, mv = st.mv[i], fresh = mv != null && !cm ? t - mv : 9;
  if (r.by === 'hero' || fresh < 0.12) { g.globalAlpha = 0.5; g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 3, 1.2, 0, 0, PI2); g.fill(); g.globalAlpha = 1; return; }
  if (r.by === 'gone') { g.globalAlpha = 0.6; g.drawImage(flagCv(W.c, 0), x - 6, y - 37, 40, 40); g.globalAlpha = 1; return; }
  f = figCv(i); if (r.by === 'out') { g.save(); g.translate(x, y); g.rotate(1.25); g.globalAlpha = 0.72; g.drawImage(f.cv, -f.w / 2, -f.h * 0.62, f.w, f.h); g.restore(); g.globalAlpha = 1; return; }
  g.drawImage(flagCv(W.c, 1), x - 2, y - 38, 40, 40); g.drawImage(f.cv, x - f.w / 2, y - f.h + 3 + (fresh < 0.5 ? (1 - fresh / 0.5) * 14 : 0) - hop * 2 * (i % 2 ? 1 : 0.6), f.w, f.h);
  if (r.hp < 0.98 && r.hp > 0) { g.fillStyle = '#120e1c'; g.fillRect(x - 7, y + 2, 14, 3); g.fillStyle = r.hp < 0.4 ? '#ff5a5a' : '#8fd87a'; g.fillRect(x - 6.5, y + 2.5, 13 * r.hp, 2); }
}
function goldTiles(g, e, t, cm) {
  var q = cl((t - e.t0) / Math.max(0.1, e.dur)), a = cm ? 0.6 : 0.45 + 0.25 * Math.sin(t * (6 + 8 * q)), dx, dy; g.lineWidth = 1;
  for (dy = -e.r; dy <= e.r; dy++) for (dx = -e.r; dx <= e.r; dx++) { if (Math.abs(dx) + Math.abs(dy) > e.r) continue; var tx = e.x + dx, ty = e.y + dy; if (!st.sim.pass('foot', tx, ty)) continue; g.globalAlpha = a; g.fillStyle = 'rgba(255,206,84,.6)'; g.fillRect(tx * 16 + 1, ty * 16 + 1, 14, 14); g.globalAlpha = 0.95; g.strokeStyle = '#ffe9a0'; g.strokeRect(tx * 16 + 1.5, ty * 16 + 1.5, 13, 13); }
  g.globalAlpha = 1; g.strokeStyle = '#fffbe6'; g.lineWidth = 1.6; g.beginPath(); g.arc(e.x * 16 + 8, e.y * 16 + 8, 6, -1.5708, -1.5708 + PI2 * (1 - q)); g.stroke();
}
function front(g, v) {      // 싸우는 사람들 위: 위험한 줄 · 옮겨 가는 줄 · 기차 · 훑는 빛
  if (!st || !v.fin) return; var t = v.time, cm = v.calmN, i, R = ropes(st.C), hp = null, x, y; g.lineCap = 'round';
  for (i = 0; i < 10; i++) {
    if (R[i].by !== 'hand') continue; x = starX(i); y = starY(i) + 6; var mv = st.mv[i];
    if (mv != null && t - mv < P.move) { hp = hp || heroPt(v); var q = cm ? 1 : sm(0, P.move, t - mv), ex = hp.x + (sx(i) - hp.x) * q, ey = hp.y + (sy(i) - 13 - hp.y) * q - Math.sin(q * 3.1416) * 26; line(g, x, y, ex, ey, 0, 2.6, AR.WCOL[WHO[i].c], 1); line(g, x, y, ex, ey, 0, 0.9, '#ffffff', 0.9); }
    else if (st.warn[i] > t) { var j = cm ? 0 : Math.sin(t * 38 + i) * 2.4; line(g, x, y, sx(i), sy(i) - 13, j, 3, '#ff4d4d', 0.95); line(g, x, y, sx(i), sy(i) - 13, j, 1, '#ffffff', 0.95); }
  }
  g.globalAlpha = 1;
  if (st.train && !cm && t - st.train < 1.5) train(g, (t - st.train) / 1.5);
  if (st.rise) riseDraw(g, v, t, cm);
  if (st.sweep && DS.prologueKit) {      // 왼쪽 끝에서 오른쪽 끝까지 훑는다. 끝나는 때가 쓸린 순간이다
    var s = st.sweep, k = st.C.kid && v.vu[st.C.kid], kx = k ? k.x * 16 + 8 : 104, ky = k ? k.y * 16 - 14 : 60, p = (t - s.t0) / s.dur;
    if (p < 0.5) DS.prologueKit.orb(g, kx, ky, cl(p / 0.5), t, cm); else if (p < 1.2) DS.prologueKit.sweep(g, kx, ky, cm ? 104 : 208 * cl((p - 0.5) / 0.5), 12.6 * 16, p > 1.05 ? cl((1.2 - p) / 0.15) : 1, t, cm); else st.sweep = null;
  }
}

function riseDraw(g, v, t, cm) {
  var e = st.rise, q = (t - e.t0) / 1.7, u = v.vu[e.id], i = e.i; if (q >= 1 || !u) { st.rise = null; return; } var ux = u.x * 16 + 8, uy = u.y * 16 + 12, x0 = i >= 0 ? starX(i) : ux, y0 = i >= 0 ? starY(i) : st.top * 16, c = i >= 0 ? AR.WCOL[WHO[i].c] : '#ffe9a8', a = cm ? 0.8 : sm(0, 0.18, q) * (1 - sm(0.62, 1, q)), w = 9 + 5 * (1 - q), L;
  L = g.createLinearGradient(x0, y0, ux, uy); L.addColorStop(0, 'rgba(255,250,226,0)'); L.addColorStop(0.35, 'rgba(' + rgb(c) + ',' + (0.4 * a).toFixed(3) + ')'); L.addColorStop(1, 'rgba(255,250,226,' + (0.75 * a).toFixed(3) + ')'); g.fillStyle = L; g.beginPath(); g.moveTo(x0 - 2, y0); g.lineTo(x0 + 2, y0); g.lineTo(ux + w, uy); g.lineTo(ux - w, uy); g.fill();
  if (i >= 0) { var cut = e.free ? 0 : cm ? 0.5 : sm(0.42, 0.6, q), hx = sx(i), hy = sy(i) - 12, mx = (hx + ux) / 2, my = Math.max(hy, uy) + 10; g.lineCap = 'round'; g.strokeStyle = c; [[4, 0.3], [1.8, 1]].forEach(function (z) { g.globalAlpha = z[1] * (1 - sm(0.6, 0.95, q)); g.lineWidth = z[0]; [[hx, hy, 0, 0.5 * (1 - cut * 0.7)], [ux, uy - 8, 1, 0.5 + 0.5 * cut * 0.7]].forEach(function (s, n) { g.beginPath(); for (var k = 0; k <= 10; k++) { var p = n ? 1 - (1 - s[3]) * k / 10 : s[3] * k / 10, r = 1 - p, X = r * r * hx + 2 * r * p * mx + p * p * ux, Y = r * r * hy + 2 * r * p * my + p * p * (uy - 8); if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } g.stroke(); }); }); }
  g.globalAlpha = a; g.strokeStyle = '#fff6d8'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(ux, uy + 1, 6 + 16 * (cm ? 0.6 : q), 2.4 + 5 * (cm ? 0.6 : q), 0, 0, PI2); g.stroke(); g.globalAlpha = 1;
}
function train(g, q) {      // 허공을 찢고 나온 기차: 왼쪽 위에서 오른쪽으로 싸움터를 가로지른다
  var x = -150 + 520 * q, y = 5.6 * 16, i; g.save(); g.globalAlpha = 0.9; g.fillStyle = 'rgba(255,226,170,.5)'; g.fillRect(-40, y + 15, Math.max(0, x + 40), 3); for (i = 0; i < 6; i++) { g.fillStyle = 'rgba(240,236,250,' + (0.6 - i * 0.09).toFixed(2) + ')'; g.beginPath(); g.arc(x + 40 - i * 17, y - 20 - i * 4 - (i % 2) * 3, 6 + i * 2.6, 0, PI2); g.fill(); }
  g.globalAlpha = 1; for (i = 2; i >= 0; i--) { var cx = x - i * 50; g.fillStyle = '#120e1c'; g.fillRect(cx - 25, y - 15, 49, 31); g.fillStyle = i ? '#8a3f3a' : '#3a3450'; g.fillRect(cx - 23, y - 13, 45, 25); g.fillStyle = '#ffe2a0'; if (i) for (var w = 0; w < 4; w++) g.fillRect(cx - 19 + w * 10.5, y - 9, 7, 7); else { g.fillStyle = '#120e1c'; g.fillRect(cx + 12, y - 25, 8, 13); g.fillStyle = '#d8a24a'; g.fillRect(cx - 23, y + 5, 45, 3); glow(g, cx + 26, y - 2, 34, '#fff0c0', 0.9); } g.fillStyle = '#120e1c'; for (w = 0; w < 3; w++) { g.beginPath(); g.arc(cx - 15 + w * 15, y + 14, 5, 0, PI2); g.fill(); } } g.restore();
}
function over(g, v) {      // 화면 겹: 뒷줄의 말풍선
  if (!st || !v.fin || !st.bub.length) return; var t = v.time, i, fam = st.fam || (st.fam = getComputedStyle(document.body).fontFamily);
  for (i = st.bub.length - 1; i >= 0; i--) if (t > st.bub[i].t1) st.bub.splice(i, 1);
  st.bub.forEach(function (b) {
    var x = (b.x - v.cam.x) * v.k, y = (b.y - v.cam.y) * v.k, a = cl((b.t1 - t) / 0.25) * (v.calmN ? 1 : cl((t - b.t0) / 0.12)), bot = v.H - v.inset.bottom - 8; y = Math.max(v.inset.top + 92, Math.min(bot, y)); g.save(); g.globalAlpha = a; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.font = '600 13px ' + fam; var w = Math.max(g.measureText(b.text).width, 10); g.font = '700 12px ' + fam; var nw = b.n ? g.measureText(b.n).width : 0, fw = b.face ? 32 : 0, W = Math.max(w, nw) + 18 + fw, H = b.n ? 38 : 25, X = Math.max(6, Math.min(v.W - W - 6, x - W / 2)), Y = y - H - 7, tx = Math.max(X + 14, Math.min(X + W - 14, x));
    g.beginPath(); g.roundRect(X, Y, W, H, 9); g.moveTo(tx - 5, Y + H - 1); g.lineTo(tx, Y + H + 7); g.lineTo(tx + 5, Y + H - 1); g.lineWidth = 2.6; g.strokeStyle = b.dark ? '#d6284f' : '#120e1c'; g.stroke(); g.fillStyle = b.dark ? '#0b0410' : '#fffaf0'; g.fill();
    if (fw) { g.imageSmoothingEnabled = true; g.drawImage(b.face, X + 5, Y + 4, 30, 30); X += fw; }
    if (b.n) { g.fillStyle = b.dark ? '#ff9ab0' : '#7a4a1c'; g.fillText(b.n, X + 9, Y + 12.5); } g.font = '600 13px ' + fam; g.fillStyle = b.dark ? '#ffffff' : '#1a1424'; g.fillText(b.text, X + 9, Y + H - 12); g.restore();
  });
}

function bubble(where, text, o) {
  if (!st || !G.view || !text) return; o = o || {}; var x, y, t = G.view.time, r = typeof where === 'number' ? ropes(st.C)[where] : null; if (r && r.by === 'hand') { x = sx(where); y = sy(where) - WHO[where].s * 0.9; } else if (where === 'gate') { x = 104; y = 4; } else if (where === 'lord') { x = LX; y = LY - 18; } else { st.bn = (st.bn + 5) % 9; x = 24 + st.bn * 20; y = 13.5 * 16 - (o.many ? (st.bn % 3) * 22 : 0); }
  if (o.up) y -= 38;
  while (st.bub.length > (o.many ? 5 : 1)) st.bub.shift(); st.bub.push({ x: x, y: y, text: String(text), n: o.n || '', face: o.face || null, dark: !!o.dark, t0: t, t1: t + (o.dur || 2.5) });
}


function ev(e) {      // 다 받았으면 true
  if (!st) return false; var t = G.view ? G.view.time : 0, i = e.i;
  switch (e.t) {
    case 'finRope':
      if (e.how === 'take') { st.mv[i] = t; st.warn[i] = 0; A('prRope', 0.4); A('prStar', ORD.indexOf(i)); }
      else if (e.how === 'warn') { if (!(st.warn[i] > t)) { [0, 130, 260].forEach(function (ms) { setTimeout(function () { A('prRope', 1); }, ms); }); } st.warn[i] = t + (e.dur || 2.5); }
      else if (e.how === 'safe') st.warn[i] = 0;
      else if (e.how === 'back') { st.warn[i] = 0; st.mv[i] = t - 0.13; if (!st.night) st.lit[i] = 1; }
      else { st.warn[i] = 0; A('prOut', ORD.indexOf(i)); shake(0.2); }
      return false;
    case 'finGold': st.gold.push({ gid: e.gid, k: e.k, x: e.x, y: e.y, r: e.r || 1, dur: e.dur || 3, t0: t }); A('warn'); return false;
    case 'finGoldEnd':
      st.gold = st.gold.filter(function (q) { return q.gid !== e.gid; }); A(e.ok ? 'shieldSlam' : 'boom'); shake(e.ok ? 0.2 : 0.4);
      if (e.ok && G.view) (e.by || []).forEach(function (id) { var v = G.view.vu[id]; if (v) G.view.rings.push({ x: v.x, y: v.y, t: 0, dur: 0.5, c: '#ffe08a', r: 18 }); }); return false;
    case 'finRise': st.rise = { id: e.id, i: e.i == null ? -1 : e.i, free: !!e.free, t0: t }; A('prRope', 1); A('prStar', 4); setTimeout(function () { A('holy'); A('prOut', 6); }, 700); if (G.view) { var ru = G.view.vu[e.id]; if (ru) { G.view.burst(ru.x, ru.y, ['#fff6d0', '#f6cf57', '#ffffff'], 16, { spd: 30, up: 24, life: 0.9 }); G.view.rings.push({ x: ru.x, y: ru.y, t: 0, dur: 0.7, c: '#ffe9a8', r: 22 }); } } buzz([40, 30, 40]); return false;
    case 'finSweep': st.sweep = { t0: t, dur: e.dur || 1.6 }; bgm(null); A('prLow'); return false;
    case 'finSwept': A('boom'); if (G.view) G.view.flashA = Math.max(G.view.flashA || 0, calm() ? 0.04 : 0.12); shake(0.7); buzz([60, 30, 120]); st.night = 1; st.lit = st.lit.map(function () { return 0; }); return false;
  }
  return false;
}
function starsOut() { if (!st) return; st.night = 1; var me = st; [4, 6, 2, 8, 0, 9, 3, 5, 1, 7].forEach(function (i, n) { setTimeout(function () { if (st === me && st.night) { st.lit[i] = 0; if (n < 8) A('prOut', n); } }, calm() ? 0 : 220 * n); }); }
function starOn(n) { if (!st) return; if (n == null) { st.night = 0; st.lit = st.lit.map(function () { return 1; }); return; } for (var k = 0, q = 0; q < 10; q++) { var i = ORD[q]; if (!st.lit[i]) { st.lit[i] = 1; A('prStar', q); if (++k >= n) return; } } }


var FILM = {}, FKEY = ['open', 'gate', 'king', 'line', 'pull', 'last'];
function filmOK(k) { return !!FILM[k] && !mute() && mode() !== 'off'; }
function seenOf(k) { var s = G.save && G.save.seen; return !!((s && +s.fin32 || 0) & (1 << FKEY.indexOf(k))); }
function seenSet(k) { var s = G.save; if (!s) return; s.seen = s.seen || {}; s.seen.fin32 = (+s.seen.fin32 || 0) | (1 << FKEY.indexOf(k)); }

function film(k, o, done) {
  o = o || {}; if (!filmOK(k)) return 0; if (fm) filmEnd(true); var sg = document.getElementById('s-game'); if (!sg) return 0;
  var F = FILM[k], cm = calm(), caps = (o.caps || []).filter(Boolean), full = caps.length ? Math.max(P.film[k], caps.length * P.cap + 1.6) : P.film[k], sh = (seenOf(k) || mode() === 'short') && P.seen[k] && caps.length < 2 ? P.seen[k] : 0; seenSet(k);
  var el = document.createElement('div'); el.id = 'finfilm'; el.className = 'f-' + k + (cm ? ' calm' : ''); el.innerHTML = '<canvas aria-hidden="true"></canvas><p class="ff-cap" role="status"></p>'; sg.appendChild(el);
  var me = fm = { k: k, el: el, cv: el.firstChild, cap: el.lastChild, g: el.firstChild.getContext('2d'), t: sh && !cm ? Math.max(0, full - sh) : 0, full: full, caps: caps, cp: -1, born: performance.now(), last: performance.now(), cm: cm, ci: 0, done: done, o: o, dur: cm ? P.calm * Math.max(1, caps.length) : sh || full, again: !!sh };
  G.hold = (G.hold || 0) + 1; if (F.start) F.start(me); skip(me); el.addEventListener('click', function (e) { e.stopPropagation(); if (fm === me && !me.o.stay) filmNext(); });
  capAt(me, 0); if (cm) { drawFilm(me, F.still || full - 0.6); if (F.calmSnd) F.calmSnd(); if (!o.stay) calmGo(me); } else { drawFilm(me, me.t); me.raf = requestAnimationFrame(tick); }
  if (!o.stay) me.dog = setTimeout(function () { if (fm === me) filmEnd(); }, P.dog); return me.dur;
}
function skip(me) { var F = FILM[me.k]; while (F.cues && me.ci < F.cues.length && F.cues[me.ci][0] < me.t - 0.3) me.ci++; }
function calmGo(me) { clearTimeout(me.tm); me.tm = setTimeout(function () { if (fm !== me) return; if (me.cp + 1 < me.caps.length) { capAt(me, me.cp + 1); calmGo(me); } else filmEnd(); }, P.calm * 1000); }
function capAt(me, n) { if (n === me.cp || !me.caps[n]) return; me.cp = n; caption(me, me.caps[n]); if (me.o.onCap) me.o.onCap(n); }
function caption(me, t) { if (!me) me = fm; if (!me) return; me.cap.classList.remove('on'); me.cap.textContent = t || ''; if (t) { void me.cap.offsetWidth; me.cap.classList.add('on'); } }
function fit(me) { var w = me.el.clientWidth || innerWidth, h = me.el.clientHeight || innerHeight, d = Math.min(lite() ? 1 : 2, window.devicePixelRatio || 1); if (me.W === w && me.H === h) return; me.W = w; me.H = h; me.cv.width = Math.round(w * d); me.cv.height = Math.round(h * d); me.d = d; }
function drawFilm(me, t) {
  fit(me); var g = me.g; g.setTransform(me.d, 0, 0, me.d, 0, 0); g.globalAlpha = 1; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  try { FILM[me.k].draw(g, me.W, me.H, t, me.cm, me); me.n = (me.n || 0) + 1; } catch (x) { me.err = String(x && x.message || x); DS.finFilmErr = me.k + ': ' + me.err; if (DS.DEBUG) console.warn('finfilm', x); if (!me.o.stay) setTimeout(function () { if (fm === me) filmEnd(); }, 0); }
}
function tick(now) {
  var me = fm; if (!me || me.cm) return; if (!me.el.isConnected) { filmEnd(true); return; } var dt = Math.max(0, Math.min(0.06, (now - me.last) / 1000)), F = FILM[me.k]; me.last = now; if (!document.hidden) me.t += dt;
  while (F.cues && me.ci < F.cues.length && F.cues[me.ci][0] <= me.t) { try { F.cues[me.ci][1](me); } catch (x) {} me.ci++; }
  if (me.caps.length > 1) capAt(me, Math.min(me.caps.length - 1, Math.floor(me.t / P.cap)));
  drawFilm(me, me.t); if (fm !== me) return; if (me.t >= me.full && !me.o.stay) { filmEnd(); return; } me.raf = requestAnimationFrame(tick);
}
function filmNext() {      // 눌렀다: 다음 대목으로. 마지막 대목이면 끝낸다. 장면이 남아 있으면 true
  var me = fm, i, B; if (!me) return false; if (performance.now() - me.born < P.guard) return true;
  if (me.cm) { if (me.cp + 1 < me.caps.length) { capAt(me, me.cp + 1); calmGo(me); return true; } filmEnd(); return false; }
  B = me.caps.length > 1 ? me.caps.map(function (c, n) { return n * P.cap; }) : FILM[me.k].beats || [];
  for (i = 0; i < B.length; i++) if (B[i] > me.t + 0.15) { me.t = B[i]; me.last = performance.now(); me.born = me.last - P.guard + 350; skip(me); if (me.o.onNext) me.o.onNext(me); return true; }
  filmEnd(); return false;
}
function filmEnd(quick) {
  var me = fm; if (!me) return; fm = null; cancelAnimationFrame(me.raf); clearTimeout(me.tm); clearTimeout(me.dog); G.hold = Math.max(0, (G.hold || 1) - 1); if (FILM[me.k].end) try { FILM[me.k].end(me); } catch (x) {}
  var el = me.el; if (quick || me.cm) el.remove(); else { el.classList.add('out'); setTimeout(function () { if (el.parentNode) el.remove(); }, 340); } if (me.done) { var d = me.done; me.done = null; try { d(!!quick); } catch (x2) { if (DS.DEBUG) throw x2; } }
}
function sky(g, W, H, S) { var q = g.createLinearGradient(0, 0, 0, H); S.forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, 0, W, H); }
function specks(g, W, H, a) { g.fillStyle = '#e8e4ff'; for (var i = 0; i < 170; i++) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5, y = Math.sin(i * 47.3 + 9) * 24634.6; x -= Math.floor(x); y -= Math.floor(y); g.globalAlpha = a * (0.15 + (i * 37 % 10) / 18); g.fillRect(x * W, y * H * 0.62, i % 9 ? 1 : 1.7, i % 9 ? 1 : 1.7); } g.globalAlpha = 1; }
function beam(g, x0, y0, x1, y1, c, L) { g.lineCap = 'round'; L.forEach(function (z) { g.globalAlpha = z[1]; g.strokeStyle = z[2] || c; g.lineWidth = z[0]; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }); }
function stand(g, i, x, y, h) { var f = figCv(i), fh = h * (i === 1 ? 1.75 : 1), fw = fh * f.w / f.h; g.drawImage(f.cv, x - fw / 2, y - fh * 0.92, fw, fh); }
function heroArt() { if (st && !lordOut()) return lordArt(); return fightArt(); }
function fightArt() { var sim = st && st.sim, u = sim && ((sim.byId[sim.heroId] || null) || sim.cmds()[0]); try { return DS.spriteCanvas(u && DS.unitSpriteName ? DS.unitSpriteName(u) : DS.lookName('inf', 10), u && DS.unitSprite ? DS.unitSprite(u)[1] || null : null, { hd: 1 }); } catch (x) { return null; } }

FILM.open = { beats: [5.2], still: 8, start: function () { bgm(null); }, end: function () { bgm('boss'); },
  cues: [[0.5, function () { A('prDrum', 9); }]].concat(ORD.map(function (n, k) { return [1.5 + k * 0.32, function () { A('prDrum', k); A('prStar', k); }]; })).concat([[5.2, function () { A('prHorn'); }], [6.4, function () { A('prLow'); }]]),
  draw: function (g, W, H, T, still, me) {
    var land = W > H, sp = Math.min(W / 10.6, 96), h = Math.min(sp * 2.4, H * 0.24), y = Math.min(H * 0.68, H - 300), i, k, o = still ? 1 : sm(0.7, 2.4, T), R = st ? ropes(st.C) : []; g.fillStyle = '#04030a'; g.fillRect(0, 0, W, H); if (o <= 0) return;
    g.globalAlpha = o; sky(g, W, H, [[0, '#04040d'], [0.45, '#0b0b24'], [0.8, '#231b46'], [1, '#141026']]); g.globalAlpha = 1; specks(g, W, H, o); glow(g, W / 2, y, W * 0.7, '#8a6ad0', 0.22 * o);
    g.fillStyle = '#100b20'; g.beginPath(); g.moveTo(0, y - h * 0.12); g.quadraticCurveTo(W / 2, y - h * 0.24, W, y - h * 0.12); g.lineTo(W, H); g.lineTo(0, H); g.fill(); var hx = W / 2 + sp * 0.5, hy = y + h * 0.62;
    for (k = 0; k < 10; k++) {
      i = ORD[k]; var c = k - 4.5, x = W / 2 + c * sp, oy = H * (land ? 0.17 : 0.27) + Math.pow(Math.abs(c) / 4.5, 2) * H * 0.045, q = still ? 1 : sm(1.4 + k * 0.32, 1.9 + k * 0.32, T), dn = still ? 1 : sm(1.6 + k * 0.32, 3 + k * 0.32, T), mine = i !== 0 && !(R[i] && R[i].by === 'hand' && st.C.key), col = AR.WCOL[WHO[i].c], py = y - Math.abs(c) * sp * 0.045; if (q <= 0) continue;
      var ex = mine ? hx + c * 2.4 : x, ey = mine ? hy - h * 0.5 : py - h * 0.5, tx = x + (ex - x) * dn, ty = oy + (ey - oy) * dn; beam(g, x, oy, tx, ty, col, [[7, 0.14 * q], [2.2, 0.95 * q]]); g.globalAlpha = q; AR.orb(g, x, oy, Math.min(sp * 0.43, 34), WHO[i].c, 1, 1); g.globalAlpha = 1;
      if (mine) { glow(g, x, py + 4, sp * 0.5, col, 0.5 * q); g.fillStyle = '#05040c'; g.beginPath(); g.ellipse(x, py + 4, sp * 0.16, sp * 0.06, 0, 0, PI2); g.fill(); } else { g.globalAlpha = q; AR.flag(g, x - h * 0.16, py, h * 1.05, WHO[i].c, still ? 1 : T, 1, -1); stand(g, i, x, py + 4, h * 0.72); g.globalAlpha = 1; }
    }
    if (still || T > 1.2) { var im = me.hero || (me.hero = heroArt()); g.globalAlpha = still ? 1 : sm(1.2, 2.2, T); glow(g, hx, hy - h * 0.45, h * 0.5, '#ffffff', 0.45); if (im) g.drawImage(im, hx - h * 0.42, hy - h * 0.78, h * 0.84, h * 0.84); if (st && !lordOut()) { var fa = me.fa || (me.fa = fightArt()), fx = W / 2 + sp * 3, fy = hy + h * 0.1; glow(g, fx, fy - h * 0.4, h * 0.45, '#ffe9b0', 0.35); if (fa) g.drawImage(fa, fx - h * 0.46, fy - h * 0.86, h * 0.92, h * 0.92); } g.globalAlpha = 1; }
  } };

FILM.gate = { beats: [3.1], still: 4.2, cues: [[0.1, function () { A('prCrack'); A('prLow'); }], [1, function () { A('prDoor'); }], [2.6, function () { A('prHorde', false); }], [3.8, function () { A('prHorde', true); buzz([40, 30, 40]); }]],
  draw: function (g, W, H, T, still) { var sc = once('skyScene', function () { return AR.scene('sky', DS.PROLOGUE_TEXT ? DS.PROLOGUE_TEXT.sky : [], false); }), t = still ? 8.6 : T < 3 ? T * 2.6 : 7.8 + (T - 3) * 1.25; sc.draw(g, W, H, sc.gate + t, still); } };

FILM.king = { beats: [2.8, 4.8], still: 6.6, start: function () { bgm(null); A('prWind'); }, end: function () { bgm('boss'); },
  cues: [[1, function () { A('prStep'); buzz(30); }], [1.8, function () { A('prStep'); A('prLow'); buzz(30); }], [3, function () { A('prLow'); }], [4.8, function () { A('prStep'); }], [5.35, function () { A('prStep'); }]],
  draw: function (g, W, H, T, still) {
    g.fillStyle = '#030207'; g.fillRect(0, 0, W, H); var im = kingBig(), h = Math.min(H * 0.72, W * 1.56), w = im ? h * im.width / im.height : 0, x = W / 2, y = H * 0.77, ey = still ? 1 : sm(1.6, 2.4, T), bk = still ? 1 : sm(2.8, 5, T), z = still ? 1 : 1 + 0.02 * sm(2.8, 8, T), i;
    g.save(); g.translate(x, y - h * 0.6); g.scale(z, z); g.translate(-x, -(y - h * 0.6)); glow(g, x, y - h * 0.62, W * 0.95, '#8a78c8', 0.42 * bk); glow(g, x, y - h * 0.72, W * 0.45, '#e6defa', 0.3 * bk);
    if (bk > 0 && im) { AR.creep(g, x, y - h * 0.02, W * 0.36, T, bk, true, 0.34); g.globalAlpha = bk; g.drawImage(im, x - w / 2, y - h, w, h); g.globalAlpha = 1; }
    if (ey > 0) for (i = -1; i <= 1; i += 2) { var ex = x + i * w * 0.052 - w * 0.003, yy = y - h * 0.695; glow(g, ex, yy, h * 0.06, '#c9bdf4', 0.75 * ey * (1 - 0.6 * bk)); g.globalAlpha = ey * (1 - bk); g.fillStyle = '#f6f2ff'; g.beginPath(); g.arc(ex, yy, h * 0.0085, 0, PI2); g.fill(); g.globalAlpha = 1; } g.restore();
    var f = still ? 1 : sm(4.8, 5.8, T), R = st ? ropes(st.C) : []; if (f > 0) for (var k = 0; k < 10; k++) { i = ORD[k]; var fx = W / 2 + (k - 4.5) * W * 0.092, fy = H * 0.803 - Math.pow((k - 4.5) / 4.5, 2) * 12, here = R[i] && R[i].by !== 'hero'; glow(g, fx, fy - 6, here ? 20 : 8, AR.WCOL[WHO[i].c], (here ? 0.5 : 0.35) * f); if (here) { g.globalAlpha = f; AR.flag(g, fx, fy, 32, WHO[i].c, 1, 1, 1); g.globalAlpha = 1; } }
  } };

FILM.line = { beats: [], still: 9, cues: [[0.05, function () { A('prFoot'); }], [0.35, function () { A('prFoot'); }], [0.6, function () { A('prFoot'); }], [0.8, function () { A('prFoot'); }], [0.95, function () { A('prCrowd', 0.8); }]],
  start: function (me) { me.big = Math.max(0, me.caps.length - 1) * P.cap; },
  draw: function (g, W, H, T, still, me) {
    var im = once('oneLine' + Math.round(W) + 'x' + Math.round(H), function () { var F = DS.sceneFlat('oneLine', {}, { w: Math.round(W), h: Math.round(H), dpr: Math.min(lite() ? 1 : 2, window.devicePixelRatio || 1) }); return F ? F.pic : cvs(2, 2); }), b = me.big || 0, q = still ? 1 : sm(b - 0.4, b + 1.2, T), z = still ? 1 : 1.2 - 0.2 * sm(0, b + 3, T); g.drawImage(im, W / 2 - W * z / 2, H * 0.56 - H * 0.56 * z, W * z, H * z);
    g.fillStyle = 'rgba(5,3,14,' + (0.66 * (1 - q)).toFixed(3) + ')'; g.fillRect(0, 0, W, H); if (q > 0 && !me.hit) { me.hit = 1; A('prCrowd', 1.3); A('prHorn'); buzz([30, 20, 60]); } var l = g.createLinearGradient(0, H * 0.7, 0, H); l.addColorStop(0, 'rgba(5,3,14,0)'); l.addColorStop(0.35, 'rgba(5,3,14,.72)'); l.addColorStop(1, 'rgba(5,3,14,.9)'); g.fillStyle = l; g.fillRect(0, H * 0.7, W, H * 0.3);
  } };

FILM.pull = { beats: [], still: 2, start: function (me) { bgm(null); A('prDoor'); A('prLow'); me.p = 0; me.pv = 0; me.jolt = 0; }, cues: [[1.3, function () { A('prShut'); }]],
  draw: function (g, W, H, T, still, me) {
    var cl0 = still ? 1 : 0.25 + 0.75 * sm(0.2, 1.4, T), k, q, d = me.pdt == null ? 0 : Math.min(0.06, T - me.pdt); me.pdt = T; me.pv += (me.p - me.pv) * (still ? 1 : Math.min(1, d * 9)); me.jolt = Math.max(0, me.jolt - d * 3); var c = me.p > 0 || me.done7 ? 1 - me.pv : cl0, li = Math.max(0, me.pv);
    sky(g, W, H, [[0, '#04030b'], [0.5, '#0d0a1c'], [0.66, '#241430'], [1, '#07050d']]); specks(g, W, H, 0.5); var S = Math.min(W / 190, H / 330), gx = W / 2, gy = H * 0.2 + me.jolt * 5;
    g.save(); g.translate(gx, gy); g.scale(S, S); glow(g, 0, 60, 70 + 60 * li, '#ffb878', 0.55 * li); if (DS.prologueKit) DS.prologueKit.gate(g, 0, 0, Math.min(0.995, c), 0, true); if (li > 0.01) { var gw = 40 * (1 - c); q = g.createLinearGradient(0, 14, 0, 80); q.addColorStop(0, 'rgba(255,140,96,.75)'); q.addColorStop(1, 'rgba(255,232,176,1)'); g.fillStyle = q; g.fillRect(-gw, 14, gw * 2, 66); }
    g.restore(); if (li > 0.01) { g.save(); g.globalCompositeOperation = 'lighter'; q = g.createLinearGradient(0, gy + 80 * S, 0, H * 0.8); q.addColorStop(0, 'rgba(255,190,120,' + (0.34 * li).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(gx - 40 * (1 - c) * S, gy + 80 * S); g.lineTo(gx + 40 * (1 - c) * S, gy + 80 * S); g.lineTo(gx + W * 0.62 * li, H * 0.8); g.lineTo(gx - W * 0.62 * li, H * 0.8); g.fill(); g.restore(); }
    var im = kingBig(), kh = 88 * S, kw = im ? kh * im.width / im.height : 0; if (im) g.drawImage(im, gx - kw / 2, gy + 108 * S - kh, kw, kh);
    var L = [3, 4, 5, 6, 7, 8, 9]; for (k = 0; k < 7; k++) { var i = L[k], x = W / 2 + (k - 3) * W * 0.133, y = H * 0.665 - Math.abs(k - 3) * 5 + (me.on === k ? -me.jolt * 10 : 0), side = k < 3 ? -1 : k > 3 ? 1 : 0, lx = gx + (side || 1) * (Math.min(38, 40 * (1 - c) + 16 + (k % 3) * 7)) * S, ly = gy + (34 + (k % 3) * 12) * S; beam(g, x, y - W * 0.1, lx, ly, AR.WCOL[WHO[i].c], [[5, me.on === k ? 0.4 : 0.14], [1.8, 0.95]]); stand(g, i, x, y, W * 0.15); }
  } };

FILM.last = { beats: [3.4], still: 5.4, start: function () { bgm(null); }, calmSnd: function () { A('mon_bell'); if (fm && fm.o.at) fm.o.at(1); },
  cues: ORD.map(function (n, k) { return [0.4 + k * 0.13, function () { A('prStar', k); A('prDrum', k); buzz(12); }]; }).concat([[1.9, function () { A('mon_bell'); A('boom'); buzz([70, 40, 160]); }], [2.6, function (me) { if (me.o.at) me.o.at(0); }], [2.9, function () { A('prStep'); }], [3.9, function (me) { if (me.o.at) me.o.at(1); }], [4.6, function () { A('prWind'); }]]),
  draw: function (g, W, H, T, still) {
    var red = still ? 1 : sm(3.2, 5.2, T), dk = still ? 1 : sm(0, 0.4, T), i, k, hz = H * 0.58, q; g.fillStyle = '#05030b'; g.fillRect(0, 0, W, H); specks(g, W, H, 0.5 * dk);
    if (red > 0) { q = g.createLinearGradient(0, hz - H * 0.36, 0, hz); q.addColorStop(0, 'rgba(120,40,80,0)'); q.addColorStop(0.7, 'rgba(206,70,62,' + (0.5 * red).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,170,96,' + (0.85 * red).toFixed(3) + ')'); g.fillStyle = q; g.fillRect(0, hz - H * 0.36, W, H * 0.36); } g.fillStyle = '#0b0714'; g.fillRect(0, hz, W, H - hz);
    var im = kingBig(), kn = still ? 1 : sm(2.2, 3.2, T), h = Math.min(H * 0.44, W * 0.95), w = im ? h * im.width / im.height : 0, x = W / 2, y = H * 0.67, cy = y - h * 0.56 * (1 - 0.2 * kn); if (im) { glow(g, x, y - h * 0.56, W * 0.7, '#fff0c0', 0.35 * dk * (1 - 0.6 * red)); g.globalAlpha = dk; g.save(); g.translate(x, y); g.transform(1, 0, 0.05 * kn, 1 - 0.2 * kn, 0, 0); g.drawImage(im, -w / 2, -h * 0.97, w, h); if (kn > 0) { g.fillStyle = 'rgba(12,9,20,' + (0.82 * kn).toFixed(3) + ')'; g.beginPath(); g.ellipse(0, -h * 0.665, w * 0.1, h * 0.04, 0, 0, PI2); g.fill(); } g.restore(); g.globalAlpha = 1; }
    var off = still ? 1 : sm(2.6, 3.6, T); for (k = 0; k < 10; k++) { i = ORD[k]; var on = still ? 1 : sm(0.4 + k * 0.13, 0.55 + k * 0.13, T), fx = W / 2 + (k - 4.5) * W * 0.1, fy = H * 0.8 - Math.pow((k - 4.5) / 4.5, 2) * H * 0.045; if (on > 0 && off < 1) { g.save(); g.globalCompositeOperation = 'lighter'; beam(g, fx, fy - 14, fx + (x + (k - 4.5) * 4 - fx) * on, fy - 14 + (cy - fy + 14) * on, AR.WCOL[WHO[i].c], [[13, 0.14 * (1 - off)], [4.6, 0.75 * (1 - off)], [1.5, 1 - off, '#ffffff']]); g.restore(); } g.globalAlpha = dk; AR.flag(g, fx, fy + 16, Math.min(60, W * 0.15), WHO[i].c, still ? 1 : T, 1, k < 5 ? -1 : 1); g.globalAlpha = 1; }
    if (!still && T > 1.9 && T < 2.7) { g.fillStyle = 'rgba(255,253,242,' + (0.5 * (1 - (T - 1.9) / 0.8)).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
  } };



function askOff() { var a = ak; if (!a) return; ak = null; clearTimeout(a.tm); clearTimeout(a.wt); document.removeEventListener('keydown', a.key, true); if (a.hold) G.hold = Math.max(0, (G.hold || 1) - 1); if (a.el.parentNode) a.el.remove(); }
function ask(k, opt, done) {
  askOff(); var sg = document.getElementById('s-game'); if (!sg) return false; var el = document.createElement('div'); el.id = 'finask'; el.className = 'a-' + k + (calm() ? ' calm' : '') + (opt.hold ? ' hold' : ''); el.innerHTML = '<p></p><button type="button"></button>'; var b = el.lastChild, p = el.firstChild; b.textContent = opt.label; p.textContent = opt.hint || ''; p.hidden = !opt.hint; sg.appendChild(el);
  var a = ak = { k: k, el: el, hold: !!opt.hold }; if (a.hold) G.hold = (G.hold || 0) + 1; function go(by) { if (ak !== a) return; askOff(); done(by); } a.go = go;
  b.addEventListener('click', function (e) { e.stopPropagation(); go('hand'); }); a.key = function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) go('hand'); }; if (opt.hold) { document.addEventListener('keydown', a.key, true); try { b.focus({ preventScroll: true }); } catch (x) {} }
  if (opt.auto) a.tm = setTimeout(function () { go('auto'); }, opt.auto); if (opt.wait) a.wt = setTimeout(function () { p.hidden = false; p.textContent = opt.wait; el.classList.add('wait'); }, 5000); return true;
}
DS.finStage = {
  arm: function (sim, C) { DS.finStage.off(); st = { sim: sim, C: C, top: -5, fix: false, lit: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], litA: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], mv: [], warn: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], gold: [], bub: [], bn: 0, cheer: 0, runIn: 0, bakes: 0 }; warm(); },
  off: function () { filmEnd(true); askOff(); if (st) { C2 = {}; if (AR.free) try { AR.free(); } catch (x) {} } st = null; },
  on: function () { return !!st; }, back: back, front: front, over: over, ev: ev, bubble: bubble, lord: function () { return { out: lordOut(), art: lordArt() }; }, whoIdx: whoIdx, film: film, filmOK: filmOK, filmNext: filmNext, filmEnd: filmEnd, caption: function (t) { caption(null, t); }, filmNow: function () { return fm; }, filmOn: function () { return fm ? fm.k : ''; }, redraw: function () { if (fm && fm.cm) { fm.pv = fm.p || 0; drawFilm(fm, 2); } }, seen: seenOf,
  ask: ask, askOff: askOff, askOn: function () { return ak ? ak.k : ''; }, askGo: function () { if (ak) ak.go('hand'); }, starsOut: starsOut, starOn: starOn, mute: mute, buzz: buzz, beats: function (k) { return FILM[k] && FILM[k].beats || []; },
  cheer: function (s) { if (st && G.view) st.cheer = G.view.time + (s || 1.6); }, runIn: function () { if (st && G.view) st.runIn = G.view.time + 0.8; }, look: function (k) { if (st) st.look = k; }, full: function () { if (st) st.full = 1; }, train: function () { if (st && G.view) { st.train = G.view.time; A('prHorn'); A('boom'); } }, warnOf: function (i) { return !!(st && G.view && st.warn[i] > G.view.time); },
  info: function () { return { on: !!st, key: st ? st.look || keyOf(st.C) : '', film: fm ? { k: fm.k, t: fm.t, n: fm.n, again: fm.again, err: fm.err || '', cap: fm.cap.textContent } : null, ask: ak ? ak.k : '', lit: st ? st.lit.slice() : [], fix: st ? st.fix : null, top: st ? st.top : 0, bakes: st ? st.bakes : 0, ones: st ? st.ones || 0 : 0, live: !!(st && st.live), gold: st ? st.gold.length : 0, rise: !!(st && st.rise), bub: st ? st.bub.map(function (b) { return b.text; }) : [], train: !!(st && st.train), full: !!(st && st.full) }; }
};

if (DS.SCENE6) DS.SCENE6.tenSun = function (p) {
  var g = p.g, i, r, k, y = 540, W = p.x1 - p.x0; p.fill([[0, '#2a4a8e'], [0.3, '#a86a94'], [0.5, '#ff9a5e'], [0.6, '#ffe3a0'], [0.63, '#5a3a4c'], [1, '#150d1c']]);
  g.save(); glow(g, 0, y - 20, 560, '#fff2c0', 0.85); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(0, y - 24, 72, 0, PI2); g.fill(); g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,220,150,.1)'; for (i = 0; i < 14; i++) { var a = -Math.PI * (i + 0.5) / 14; g.beginPath(); g.moveTo(0, y - 24); g.lineTo(Math.cos(a - 0.05) * 1100, y - 24 + Math.sin(a - 0.05) * 1100); g.lineTo(Math.cos(a + 0.05) * 1100, y - 24 + Math.sin(a + 0.05) * 1100); g.fill(); } g.restore();
  g.fillStyle = '#4a2c48'; g.beginPath(); g.moveTo(p.x0, y + 60); g.lineTo(p.x0, y + 4); g.quadraticCurveTo(-240, y - 40, -90, y + 2); g.quadraticCurveTo(60, y - 24, 150, y - 14); g.lineTo(206, y - 74); g.lineTo(222, y - 88); g.lineTo(232, y - 74); g.lineTo(330, y - 6); g.quadraticCurveTo(420, y - 30, p.x1, y); g.lineTo(p.x1, y + 60); g.fill(); AR.tower(g, -210, y + 22, 250, 0.9, 1, 0.9);
  g.fillStyle = '#1d1226'; g.fillRect(p.x0, y + 20, W, p.y1 - y);
  for (r = 0; r < 6; r++) for (i = -1; i < W / (13 + r * 7); i++) { var z = 10 + r * 6, x = p.x0 + (i + (r % 2) * 0.5) * (13 + r * 7.4), yy = y + 30 + r * r * 7 + r * 8; g.fillStyle = ['#5a3450', '#4a2a46', '#3c213c', '#301a32', '#26142a', '#1d1024'][r]; g.beginPath(); g.arc(x, yy - z, z * 0.52, 0, PI2); g.fill(); g.fillRect(x - z * 0.55, yy - z * 0.7, z * 1.1, z * 2.4); g.strokeStyle = 'rgba(255,226,160,.7)'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, yy - z, z * 0.52, 3.6, 5.8); g.stroke(); }
  for (k = 0; k < 10; k++) AR.flag(g, (k - 4.5) * 72 + (k < 5 ? 10 : -10), y + 286 - Math.pow((k - 4.5) / 4.5, 2) * 40, 210, WHO[ORD[k]].c, 1 + k * 0.2, 1, k < 5 ? -1 : 1);
  if (p.end) p.end(0.35);
};
if (DS.PIC && DS.PIC.oneLine) DS.PIC.tenSun = function (L) { return DS.PIC.oneLine(L).replace(/oneLine/g, 'tenSun'); };
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (typeof document === 'undefined' || !DS.ui || !DS.G) return;
var G = DS.G, R = 'html body #app#app#app #s-game.fin32 ', last = '', lines = null, next = null;
function esc(t) { return DS.ui.esc(String(t == null ? '' : t)); }
var CSS = [

  '#finband{position:absolute;left:0;right:0;bottom:calc(var(--bot-h,171px) + 104px);z-index:40;display:flex;justify-content:center;pointer-events:auto;cursor:pointer;animation:finIn .28s ease both}',
  '#finband.out{animation:finOut .22s ease both}',
  '#finband .fbbar{position:relative;width:100%;max-width:560px;box-sizing:border-box;padding:12px 16px 14px;background:linear-gradient(180deg,rgba(14,8,26,.94),rgba(24,12,40,.94));border-top:1px solid #7446ad;border-bottom:1px solid #7446ad;box-shadow:0 0 0 100vmax rgba(6,3,14,.3);text-align:center;overflow:hidden}',
  '#finband .fbl{position:absolute;left:-30%;top:0;bottom:0;width:30%;background:linear-gradient(90deg,transparent,rgba(224,200,255,.14),transparent);animation:finSweep 1.1s ease-out .1s both}',
  '#finband .fbend{margin:0 0 8px;font-family:var(--f-11);font-size:14px;line-height:1.5;color:#efe6d0;word-break:keep-all;text-wrap:balance}',
  '#finband .fbe{margin:0;display:flex;align-items:center;justify-content:center;gap:8px;font-family:var(--f-11);font-size:13px;color:#c7b6e6;letter-spacing:.12em}',
  '#finband .fbpips{display:inline-flex;gap:4px}#finband .fbpips i{display:inline-block;width:7px;height:7px;border-radius:1px;background:#2a1840;box-shadow:inset 0 0 0 1px #5a3a85}#finband .fbpips i.done{background:#7446ad}#finband .fbpips i.on{background:#e0c8ff;box-shadow:0 0 6px #b48cff}',
  '#finband .fbt{margin:4px 0 2px;font-family:var(--f-11);font-size:24px;line-height:1.3;color:#f3ecff;letter-spacing:.06em;animation:finTitle .5s ease both}',
  '#finband .fbs{margin:0 0 6px;font-family:var(--f-11);font-size:14px;line-height:1.45;color:#cfc3e4;word-break:keep-all}',
  '#finband .fbln{display:grid;gap:4px;margin-top:6px;text-align:left}',
  '#finband .fbq{margin:0;display:flex;align-items:center;gap:8px;font-family:var(--f-11);font-size:14px;line-height:1.4;color:#efe6d0;opacity:0;animation:finLine .3s ease both;animation-delay:calc(.35s + var(--i) * .55s);word-break:keep-all}',
  '#finband .fbq b{color:#e0c8ff;white-space:nowrap}#finband .fbq.nar span{color:#cfc3e4}',
  '#finband .fbf{flex:none;width:28px;height:28px;display:grid;place-items:center;overflow:hidden}',
  '#finband .fbtime{position:absolute;left:0;bottom:0;height:2px;width:100%;background:#7446ad;transform-origin:left;animation:finTime var(--fd) linear both}',
  '#finband.kG .fbbar{border-color:#f6cf57}#finband.kG .fbt{color:#fff3d6}#finband.kG .fbtime{background:#f6cf57}',
  '#finband.onfilm{bottom:0;animation:none}#finband.onfilm .fbbar{max-width:none;padding:44px 18px calc(22px + var(--up-b,env(safe-area-inset-bottom,0px)));border:0;box-shadow:none;background:linear-gradient(180deg,rgba(5,3,12,0),rgba(5,3,12,.82) 38%);text-shadow:0 1px 6px #000}#finband.onfilm .fbl,#finband.onfilm .fbtime{display:none}',
  '#finband.onfilm .fbhead{animation:finTitle .7s ease both;animation-delay:var(--t0,0s)}#finband.onfilm .fbt{animation:none;font-size:28px}#finband.onfilm .fbln{width:fit-content;max-width:100%;margin-inline:auto}#finband.onfilm .fbq{animation-delay:calc(var(--q0,0s) + var(--i) * .7s)}#finband.onfilm .fbend{animation:finPass var(--t0,2s) linear both}#finband.onfilm.all .fbend{animation:none;opacity:0}',
  '#finband.onfilm.all .fbhead,#finband.onfilm.all .fbq{animation-delay:calc(var(--i,0) * .25s)}',
  '#finband.calm,#finband.calm *{animation:none!important}#finband.calm .fbq{opacity:1}',

  '#finfilm{position:absolute;inset:0;z-index:39;background:#04030a;overflow:hidden;cursor:pointer;animation:ffIn .35s ease both}#finfilm.out{opacity:0;transition:opacity .32s;pointer-events:none}#finfilm.calm{animation:none}#finfilm>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
  '#finfilm .ff-cap{position:absolute;left:20px;right:20px;bottom:calc(34px + var(--up-b,env(safe-area-inset-bottom,0px)));margin:0;text-align:center;color:#fff3d8;font:600 19px/1.6 var(--f-ui);text-shadow:0 2px 12px #000,0 0 2px #000;word-break:keep-all;text-wrap:balance;opacity:0}#finfilm .ff-cap.on{animation:finLine .5s ease both}#finfilm.calm .ff-cap.on{animation:none;opacity:1}',
  '#finfilm.f-pull .ff-cap{bottom:21%;font-size:17px}#finfilm .sv7-big{top:15%}#finown{position:absolute;inset:0;z-index:39;background:rgba(5,3,12,.72)}',

  '#finask{position:absolute;left:0;right:0;bottom:calc(var(--bot-h,171px) + 12px);z-index:41;display:grid;justify-items:center;gap:8px;pointer-events:none;animation:finLine .25s ease both}',
  '#finask p{margin:0;padding:6px 12px;border-radius:999px;background:#0c0a18e6;font:700 13px/1.4 var(--f-11);color:#ffe9b0}#finask p[hidden]{display:none}#finask.wait p{box-shadow:0 0 0 2px #f6cf57}',
  '#finask button{pointer-events:auto;min-width:172px;min-height:58px;padding:0 26px;border:2px solid #fff0bc;border-radius:16px;background:linear-gradient(180deg,#ffe9a8,#eebf6a 60%,#d79d50);color:#2c180d;font:700 22px/1 var(--f-14);letter-spacing:.02em;box-shadow:0 5px 0 #7a4a20,0 0 24px #f6cf5766;cursor:pointer}#finask button:active{transform:translateY(3px)}#finask button:focus-visible{outline:3px solid #fff;outline-offset:3px}',
  '#finask.hold{inset:0;bottom:0;align-content:end;padding-bottom:calc(var(--bot-h,171px) + 12px);pointer-events:auto;background:linear-gradient(180deg,rgba(4,2,10,.1),rgba(4,2,10,.5));z-index:41}#finask.calm{animation:none}',

  '#fincount{position:absolute;left:50%;top:calc(var(--top-h,151px) + 4px);z-index:30;transform:translateX(-50%);display:none}#fincount.on{display:grid}',
  '#fincount small,#fincount .airWard{display:block;font-family:var(--f-11)}#fincount b{display:block;font-family:var(--f-11);line-height:1.1;color:#f3ecff}',
  '#fincount.tick b{animation:finTick .35s ease both}',
  '@keyframes ffIn{from{opacity:0}}@keyframes finIn{from{opacity:0;transform:scaleY(.6)}to{opacity:1;transform:none}}@keyframes finOut{to{opacity:0;transform:scaleY(.7)}}@keyframes finSweep{to{left:100%}}@keyframes finTitle{from{opacity:0;letter-spacing:.3em}to{opacity:1}}@keyframes finPass{0%,6%{opacity:0}14%,86%{opacity:1}100%{opacity:0}}@keyframes finLine{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}@keyframes finTime{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes finTick{from{transform:scale(1.35)}to{transform:none}}',
  '@media (prefers-reduced-motion: reduce){#finband,#finband *,#fincount b,#finfilm,#finfilm .ff-cap,#finask{animation:none!important}#finband .fbq,#finfilm .ff-cap.on{opacity:1}}',
  '#boss .bbar{position:relative}#boss .finmk{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff3d6;opacity:.95;z-index:2}',

  R + ':is(#msn,#streak,#foes,#cmbin,#cmbtag,#trioBtn .trn){display:none!important}',
  R + '#toast:not(.over){top:calc(var(--top-h,151px) + 6px)!important;bottom:auto!important;font-size:12.5px;padding:6px 24px;text-wrap:balance;word-break:keep-all}' + R + ':is(#s-game,#top):has(#fincount.on) #toast:not(.over){top:calc(var(--top-h,151px) + 66px)!important}html body #app#app#app #s-game.fin32:has(#fincount.on) #toast:not(.over){top:calc(var(--top-h,151px) + 66px)!important}',
  R.replace(/ $/, '') + ':has(#finfilm) #toast{visibility:hidden}',
  R.replace(/ $/, '') + ':has(#finband,#finfilm,#finask.hold) :is(#triocut,#trioplate,#cutin,#ultcut,#tacin,#shadecut,.tr-sight){visibility:hidden!important}',      // 고비의 띠와 큰 장면 위에 필살기 판이 겹치지 않게
  R + '#top #boss :is(em,.bct,.bmFace+.x){display:none}' + R + '#bsay{display:none}',
  R + '#top #boss{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:16px 12px 22px;gap:2px 8px;align-content:center;align-items:center;box-sizing:border-box;min-height:64px;padding:4px 62px 4px 50px;border:1px solid #6a2a3a;border-radius:10px;background:linear-gradient(180deg,rgba(52,16,28,.97),rgba(20,10,24,.97))}',
  R + '#top #boss>b{grid-area:1/1;font-size:13px;line-height:16px;letter-spacing:0;color:#ffe9e0}' + R + '#top #boss .finph{grid-area:1/2;display:block;order:0}' + R + '#top #boss .finph i{display:none}' + R + '#top #boss .finph small{margin:0;font:600 12px/16px var(--f-11);color:#e8c9ff;white-space:nowrap}',
  R + '#top #boss .bbar{grid-area:2/1/3/-1;height:11px;border-radius:3px;background:#0b0510;box-shadow:inset 0 0 0 1px #000}' + R + '#top #boss .bmHp{grid-area:2/1/3/-1;justify-self:end;z-index:3;padding-right:4px;font:700 12px/12px var(--f-11);text-shadow:0 0 3px #000,0 1px 2px #000}' + R + '#top #boss .cbar{position:absolute;left:0;right:0;bottom:0;height:3px;grid-area:auto}',
  R + '#top #boss .bmFace:not(:empty){position:absolute;left:5px;top:50%;width:40px;height:44px;transform:translateY(-50%);display:grid;place-items:center;border:1px solid #a55d50;border-radius:7px;background:radial-gradient(#4a2440,#120812);overflow:hidden}' + R + '#top #boss .bmFace canvas{width:36px!important;height:36px!important}',
  R + '#top #boss .finrow{grid-area:3/1/4/-1;display:flex;align-items:center;gap:7px;min-width:0;height:22px}' + R + '#top #boss .finln{flex:none;display:flex;gap:3px}' + R + '#top #boss .finln i{width:7px;height:14px;border-radius:2px;background:var(--c)}' + R + '#top #boss .finln i.hero{background:#1a1020;box-shadow:inset 0 0 0 1px var(--c)}' + R + '#top #boss .finln i.out{background:#1a1020;box-shadow:inset 0 0 0 1px #6a5a78}' + R + '#top #boss .finln i.gone{height:3px;background:#5a4a66}' + R + '#top #boss .finln i.warn{background:#ff4d4d;box-shadow:0 0 0 2px #fff}',
  R + '#top #boss .finnx{flex:1;min-width:0;display:flex;justify-content:space-between;gap:4px;padding-left:7px;border-left:1px solid #5a3a4a;font:700 12px/15px var(--f-11);color:#d9c6d2;white-space:nowrap}' + R + '#top #boss .finnx span{overflow:hidden;text-overflow:ellipsis}' + R + '#top #boss .finnx b{font-size:12px;color:#fff3ce;font-variant-numeric:tabular-nums}' + R + '#top #boss .finnx.on{color:#ffda89}' + R + '#top #boss .finnx.hot{color:#ff9a8a}',
  '@media (orientation:portrait),(orientation:landscape) and (min-height:561px){' + R + '#top:has(#boss:not([hidden])) :is(.zn,.cur){display:none}' + R + '#top:has(#boss:not([hidden])) #boss{grid-area:2/1/3/-1}' + R + '#top:has(#boss:not([hidden])) #quest.retreat{grid-area:2/1/3/-1;justify-self:end;align-self:center;width:50px;min-width:50px;height:46px;min-height:46px;margin:0 6px 0 0;padding:0;display:block;clip-path:none;background:none;border:0;box-shadow:none;z-index:4}' + R + '#top:has(#boss:not([hidden])) #quest.retreat :is(.qm,span){display:none}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b{display:grid;place-items:center;width:50px;height:46px;margin:0;padding:0;border:1px solid #c04a50;border-radius:8px;background:#7a1f2a;color:#fff;font:700 13px/1 var(--f-11)}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b::after{display:none}' + R + '#top:has(#boss:not([hidden])) #quest.retreat b svg{display:none}}',
  '@media (orientation:landscape) and (max-height:560px){' + R + '#top #boss{grid-template-rows:14px 9px 16px;gap:1px 6px;min-height:44px;padding:2px 74px 2px 8px}' + R + '#top #boss .bmFace:not(:empty){display:none}' + R + '#top #boss .finrow{height:16px}' + R + '#top #boss .finln i{width:5px;height:11px;}#finband .fbbar{padding-block:8px}#finband{bottom:calc(var(--bot-h,56px) + 8px)}}'
].join('\n');
function css() { if (document.getElementById('fincss')) return; var st = document.createElement('style'); st.id = 'fincss'; st.textContent = CSS; document.head.appendChild(st); }
function row() {
  var bx = document.getElementById('boss'), el = bx && bx.querySelector('.finrow'); if (!bx) return null; if (el) return el;
  el = document.createElement('div'); el.className = 'finrow'; el.innerHTML = '<span class="finln" role="img"></span><span class="finnx"><span></span><b></b></span>'; bx.appendChild(el); last = ''; return el;
}

function nextOf(C, sim) {
  if (C.next) { var q = C.next(); return q && q.t != null ? q : null; } var at = C.at || {}, L = [['judge', 'fin_judge'], ['rain', 'fin_rain'], ['hand', 'fin_hand'], ['cnt', 'fin_end']], r = null; if (C.cnt) return { name: DS.SKILLS.fin_end.name, t: C.cnt.end - sim.t, cast: 1 };
  L.forEach(function (l) { var t = at[l[0]] - sim.t; if (!(t >= 0) || (l[0] === 'hand') !== (C.ph === 2) || (l[0] === 'cnt') !== (C.ph === 5)) return; if (!r || t < r.t) r = { name: DS.SKILLS[l[1]].name, t: t }; }); return r;
}
function tick() {
  var sim = G.sim, C = sim && sim.fin; if (!C || !DS.finStage || !DS.finStage.on() || !G.bossId) return; var el = row(); if (!el) return; var R0 = DS.finRopes(C), W = DS.finWho, k, T = DS.finText ? DS.finText() : {}, nx = null, bc = G.bcast;
  k = R0.map(function (r, i) { return DS.finStage.warnOf(i) && r.by === 'hand' ? 'w' : r.by === 'hand' ? 'h' : r.by === 'hero' ? 'n' : r.by === 'out' ? 'o' : 'g'; });
  var ks = k.join(''); if (ks !== last) {
    last = ks; lines = el.firstChild; var hands = T.hands || {}, on = 0, wn = []; R0.forEach(function (r, i) { if (k[i] === 'h' || k[i] === 'w') on++; if (k[i] === 'w') wn.push((hands[r.who] || W[i]).n); });
    lines.innerHTML = [8, 5, 3, 0, 1, 9, 2, 4, 6, 7].map(function (i) { return '<i class="' + ({ w: 'warn', h: '', n: 'hero', o: 'out', g: 'gone' }[k[i]]) + '" style="--c:' + DS.prolArt.WCOL[W[i].c] + '"></i>'; }).join('');
    lines.setAttribute('aria-label', '줄 열 가닥 가운데 ' + on + '가닥' + (wn.length ? ', 위험한 줄 ' + wn.join(' ') : ''));
  }
  if (bc && bc.tid) nx = { name: bc.name, t: Math.max(0, bc.dur - (sim.t - bc.t0)), cast: 1 }; else nx = nextOf(C, sim); var cast = nx && nx.cast, show = nx && (cast || nx.t <= 6), nm = show ? (cast ? '▶ ' : '') + nx.name : T.idle || '', s = show ? (cast ? nx.t.toFixed(1) : Math.max(1, Math.ceil(nx.t))) + '초' : '', key = nm + s; if (key === next) return; next = key;
  var x = el.lastChild; x.className = 'finnx' + (show ? cast || nx.t <= 3 ? ' on hot' : ' on' : ''); x.firstChild.textContent = nm; x.lastChild.textContent = s;
}
var bm0 = DS.bossMeter; DS.bossMeter = function () { if (bm0) bm0.apply(this, arguments); if (G.view && G.view.fin) try { tick(); } catch (x) { if (DS.DEBUG) throw x; } };
DS.finHud = { css: css, on: function () { css(); last = next = ''; var g = document.getElementById('s-game'); if (g) g.classList.add('fin32'); if (DS.layoutInsets) DS.layoutInsets(); },
  off: function () { var g = document.getElementById('s-game'), r = document.querySelector('#boss .finrow'); if (r) r.remove(); if (g && g.classList.contains('fin32')) { g.classList.remove('fin32'); if (DS.layoutInsets) DS.layoutInsets(); } } };
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var N = DS.mon6, T = DS.artTools, HT = DS.artHumanTools; if (!N || !T || !HT || !N.echoRaw) return;
var part = T.part, blob = T.blob, E = T.E, RR = T.RR, poly = T.poly, line = T.line, curve = T.curve, dot = T.dot, css = T.css, sh1 = T.sh1, sh2 = T.sh2, m = T.mute, rgb = T.rgb;
var circ = HT.circ, el = HT.el, cap = HT.cap, K = N.kit, add = N.add, upper = K.upper, halo = K.halo, shine = K.shine, PI = Math.PI, EK = N.echoKit, EC = EK.EC;
N.G6.neigh = { name: '저쪽 이웃', rim: '#b9c4d6' }; N.G6.dream = { name: '꿈', rim: '#cfe9ff' }; N.G6.coal = { name: '석탄', rim: '#ffb067' }; N.G6.wet = { name: '젖은 것', rim: '#a8dcff' };
function P(g, f, c, sd, hl, ln, gl) { part(g, f, c, { sd: sd, hl: hl, ln: ln, gl: gl }); }
function R(x, y, w, h, r) { return function (g) { RR(g, x, y, w, h, r); }; }
function V(p) { return function (g) { poly(g, p); }; }
function B(p) { return function (g) { blob(g, p); }; }
function lean(g, pose, a, fn) { g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? a : pose === 'hit' ? -a * 0.8 : 0); g.translate(-32, -60 - (pose === 'cast' ? 2 : 0)); fn(); g.restore(); }
function lie(g, a, s, fn) { g.save(); g.translate(32, 45); g.rotate(a); g.scale(s, s); g.translate(-32, -40); fn(); g.restore(); }
function sparks(g) { shine(g, 14, 20, 3, '#fff3c0', 0.95); shine(g, 47, 16, 2.4, '#fff3c0', 0.95); shine(g, 32, 9, 2, '#fff3c0', 0.8); }



function mkc(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function dye(name, src, o) {
  var S = N.MON6[src]; if (!S) return;
  add(name, { g: o.g || S.g, lw: S.lw, olw: S.olw, glow: o.glow || S.glow, lite: function (g, p) { if (S.lite && !o.dark) S.lite(g, p); if (o.lite) o.lite(g, p); }, draw: function (g, pose, step) {
    var cv = g.canvas, a = mkc(cv.width, cv.height), ag = a.getContext('2d'), b, bg; ag.setTransform(g.getTransform()); ag.lineJoin = 'round'; S.draw(ag, pose, step);
    b = mkc(cv.width, cv.height); bg = b.getContext('2d'); bg.drawImage(a, 0, 0);
    if (o.c) { bg.globalAlpha = o.a == null ? 0.9 : o.a; bg.globalCompositeOperation = 'color'; bg.fillStyle = o.c; bg.fillRect(0, 0, b.width, b.height); }
    if (o.m) { bg.globalAlpha = 1; bg.globalCompositeOperation = 'multiply'; bg.fillStyle = o.m; bg.fillRect(0, 0, b.width, b.height); }
    if (o.s) { bg.globalAlpha = o.sa || 0.4; bg.globalCompositeOperation = 'screen'; bg.fillStyle = o.s; bg.fillRect(0, 0, b.width, b.height); }
    bg.globalAlpha = 1; bg.globalCompositeOperation = 'destination-in'; bg.drawImage(a, 0, 0);
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(b, 0, 0); g.restore(); if (o.top && pose !== 'die') o.top(g, pose, step);
  } });
}

function duskTop(e, f) { return function (g) { if (e) [[e[0], e[1], 1], [e[2], e[3], -1]].forEach(function (q) { part(g, function (g) { poly(g, [q[0] - 3.4 * q[2], q[1] - 2.6, q[0] + 2.6 * q[2], q[1] + 0.4, q[0] - 1.8 * q[2], q[1] + 2.6]); }, '#f3efff', { flat: 1, ln: 0.6 }); }); if (f) part(g, circ(f[0], f[1], 3.2), '#ffcf52', { sd: 0.8, hl: 0.8, ln: 0.7 }); }; }
function dusk(name, src, e, f) { dye(name, src, { g: 'dusk', c: '#4f4296', a: 0.86, m: '#7a70ae', dark: 1, glow: function (g) { halo(g, 32, 38, 27, '#8a76ff', 0.32); }, top: duskTop(e, f), lite: function (g, p) { if (p === 'die') return halo(g, 25, 26, 17, '#ffd257', 0.55); if (f) halo(g, f[0], f[1], 12, '#ffc23e', 0.55); } }); }
function wet(name, src) { dye(name, src, { g: 'wet', c: '#4f9fe0', a: 0.82, s: '#9fd8ff', sa: 0.22, dark: 1, glow: function (g) { halo(g, 32, 38, 27, '#8fd0ff', 0.34); }, lite: function (g, p) { [[9, 30], [55, 24], [52, 47], [12, 50]].forEach(function (q) { shine(g, q[0], q[1], 2.2, '#eafaff', 0.9); }); } }); }
function ice(name, src) { dye(name, src, { g: 'dusk', c: '#6fb7ee', a: 0.72, s: '#bfe6ff', sa: 0.34, glow: function (g) { halo(g, 32, 38, 27, '#a8dcff', 0.36); }, lite: function (g) { [[10, 22], [54, 18], [55, 46]].forEach(function (q) { shine(g, q[0], q[1], 2.6, '#ffffff', 0.95); }); } }); }
function ash(name, src) { dye(name, src, { g: 'knight', c: '#6f6862', a: 0.7, m: '#a39a94' }); }
function mud(name, src) { dye(name, src, { g: 'dusk', c: '#8a5a34', a: 0.86, m: '#b59a86' }); }



function whole(name, src, face, g6) {
  var O = N.echoRaw[src], S = N.MON6[src]; if (!O) return;
  add(name, { g: g6, glow: function (g) { halo(g, 32, 38, 26, g6 === 'neigh' ? '#7f8fb0' : '#ffe0a0', 0.24); }, lite: O.lite, draw: function (g, pose, step) {
    N.echoFace.k = pose === 'die' ? 'sleep' : face;
    try {
      g.translate(32, 60); g.scale(O.s || 0.95, O.s || 0.95); g.translate(-32, -61);
      if (O.pre) O.pre(g, pose === 'die' ? 'hit' : pose, step);
      if (pose === 'die') lie(g, -1.3, 0.86, function () { O.draw(g, 'hit', 0, true); }); else { O.draw(g, pose, step, false); if (O.post) O.post(g, pose, step); }
    } finally { N.echoFace.k = ''; }
  } });
}



var JS = { a: '#9aa39b', A: '#66716c', h: '#c3cbbf', moss: '#6e9b4e', d: '#2c302f' };
function totem(g, pose) {
  var up = pose === 'cast' ? -9 : pose === 'atk' ? -3 : 0;
  P(g, R(15.6, 14, 32.8, 46, 5), JS.a, 5, 1.6); P(g, B([12, 60, 13, 55, 24, 54, 40, 54.6, 51, 55, 52, 60, 32, 61.6]), JS.A, 2, 1);
  P(g, function (g) { g.moveTo(11, 17); g.quadraticCurveTo(13, 12.6, 20, 12.4); g.quadraticCurveTo(20, 3.4, 32, 3); g.quadraticCurveTo(44, 3.4, 44, 12.4); g.quadraticCurveTo(51, 12.6, 53, 17); g.quadraticCurveTo(32, 21, 11, 17); g.closePath(); }, JS.A, 3, 1.3);
  P(g, B([12, 15, 20, 12.4, 27, 14, 24, 18, 17, 18.4]), JS.moss, 1, 0.8); P(g, B([40, 53, 46, 49, 49, 54, 46, 58, 41, 57]), JS.moss, 1, 0.8);
  [[24, 1], [40, 0.94]].forEach(function (q) { P(g, circ(q[0], 27, 6.4 * q[1]), '#f4f1e2', 1.6, 1); g.fillStyle = JS.d; g.beginPath(); E(g, q[0] + (pose === 'atk' ? 1.6 : 0.4), 27.4, 2.6, 2.9); g.fill(); });
  line(g, [16.6, 20.6, 29, 22.6], css(m(JS.d)), 2.4); line(g, [47.4, 20.6, 35, 22.6], css(m(JS.d)), 2.4);
  P(g, B([28, 37, 29.6, 29.6, 32, 28, 34.6, 29.6, 36.4, 37, 32, 39]), JS.h, 1.8, 1);
  P(g, R(20.4, 40.6, 23.6, 7.6, 3), '#4a2f2c', 0, 0); for (var i = 0; i < 5; i++) P(g, R(21.6 + i * 4.3, 41.4, 3.7, i % 2 ? 4 : 5.4, 0.9), '#f1ecd6', 0.4, 0.3, 0.7);
  [[12.4, 1], [51.6, -1]].forEach(function (q) { P(g, cap(q[0] + q[1] * 3, 44, q[0], 37 + up, 3.7), JS.a, 1.4, 1); P(g, circ(q[0], 34 + up, 4.6), JS.h, 1.5, 1); });
}
add('stem_jangseung', { g: 'lost', olw: 1.35, glow: function (g) { halo(g, 32, 38, 27, '#a8c8a0', 0.26); }, lite: function (g, p) { if (p === 'die') sparks(g); }, draw: function (g, pose, step) { g.translate(32, 60); g.scale(0.9, 0.9); g.translate(-32, -61.4); if (pose === 'atk') g.translate(0, -3.4); if (pose === 'die') { g.translate(0, -7); return lie(g, 1.4, 0.8, function () { totem(g, 'hit'); }); } lean(g, pose, 0.24, function () { if (step) { g.translate(32, 60); g.rotate(step === 1 ? 0.05 : -0.05); g.translate(-32, -60); } totem(g, pose); }); } });
dye('stem_jangseung_ice', 'stem_jangseung', { g: 'dusk', c: '#74b8ea', a: 0.8, s: '#bfe6ff', sa: 0.3, glow: function (g) { halo(g, 32, 38, 27, '#a8dcff', 0.36); }, lite: function (g) { shine(g, 12, 20, 2.8, '#fff', 0.95); shine(g, 53, 44, 2.6, '#fff', 0.95); } });

function sotdae(g, pose, step, c) {
  var w = pose === 'atk' ? -14 : pose === 'cast' ? -20 : step === 1 ? 8 : step === 2 ? -12 : -6;
  if (!c.np) P(g, cap(31, 36, pose === 'atk' ? 20 : 29, 60, 1.8), c.p, 0.8, 0.6);
  P(g, V([9, 30, 20, 24, 22, 34, 11, 39]), c.A, 1.6, 0.8);
  P(g, B([14, 33, 20, 25, 32, 23, 43, 26, 46, 32, 40, 39, 26, 41, 17, 38]), c.a, 4, 1.4);
  P(g, B([39, 31, 42, 20, 45, 11, 51, 8, 57, 12, 57, 18, 52, 21, 50, 28, 46, 34]), c.a, 3, 1.2);
  P(g, V([55.6, 11.4, 63, 15.4, 55.8, 18]), c.b, 1, 0.7);
  g.save(); g.translate(29, 29); g.rotate(w / 26); P(g, B([4, 0, -4, -12, -18, -20, -25, -17, -22, -8, -11, 0, -2, 4]), c.h, 3, 1.2); line(g, [-6, -7, -17, -14], css(sh2(m(c.a))), 1.1); line(g, [-6, -3, -18, -9], css(sh2(m(c.a))), 1.1); g.restore();
  if (c.eye) { part(g, V([48.4, 11.4, 54, 13.6, 49.6, 15.6]), c.eye, { flat: 1, ln: 0.6 }); part(g, circ(31, 34, 3), '#ffcf52', { sd: 0.8, hl: 0.7, ln: 0.7 }); } else dot(g, 51.6, 13.6, 1.5, '#241a14');
  line(g, [18, 32, 42, 30.6], css(sh2(m(c.a))), 0.9);
}
var WOOD = { a: '#b98a56', A: '#7d5a36', h: '#d6aa74', p: '#8a6844', b: '#e0a63c' }, CROW = { a: '#4b3f8c', A: '#2d2557', h: '#6a5cba', p: '#2d2557', b: '#8a7fd0', eye: '#f3efff', np: 1 };
function bird(n, c, g6, gl) { add(n, { g: g6, glow: function (g) { halo(g, 32, 32, 27, gl, 0.3); }, lite: function (g, p) { if (p === 'die') return sparks(g); if (c.eye) halo(g, 31, 34, 11, '#ffc23e', 0.5); }, draw: function (g, pose, step) { g.translate(30, 60); g.scale(0.9, 0.9); g.translate(-32, -62); if (pose === 'die') return lie(g, 2.4, 0.86, function () { sotdae(g, 'hit', 0, c); }); if (pose === 'hit') { g.translate(32, 32); g.rotate(-0.24); g.translate(-32, -32); } sotdae(g, pose, step, c); } }); }
bird('stem_sotdae', WOOD, 'lost', '#c8e0b0');

(function () { var c = CROW; add('stem_crow', { g: 'dusk', glow: function (g) { halo(g, 32, 32, 27, '#8a76ff', 0.34); }, lite: function (g, p) { if (p === 'die') return halo(g, 25, 30, 16, '#ffd257', 0.55); halo(g, 31, 38, 11, '#ffc23e', 0.55); }, draw: function (g, pose, step) { g.translate(30, 60); g.scale(0.92, 0.92); g.translate(-32, -58); if (pose === 'die') return lie(g, 2.4, 0.86, function () { sotdae(g, 'hit', 0, c); }); sotdae(g, pose, step, c); [[26, 40], [33, 40]].forEach(function (q) { line(g, [q[0], q[1], q[0] - 2, q[1] + 6], css(m('#8a7fd0')), 1.8); }); } }); })();



add('stem_neighbor', { g: 'neigh', glow: function (g) { halo(g, 32, 38, 26, '#7f8fb0', 0.3); }, draw: function (g, pose, step) {
  function body(p) {
    EK.legs(g, step, '#6a7488', '#3d4354'); var y = p === 'cast' ? 30 : p === 'atk' ? 38 : p === 'hit' ? 47 : 41, x = p === 'atk' ? 57 : p === 'hit' ? 50 : 54;
    upper(g, p, function () {
      P(g, cap(24, 41, x - 7, y + 3, 2.8), '#8a7a86', 1.2, 0.8); P(g, circ(x - 6, y + 2.6, 3), EC.f, 0.9, 0.6);
      P(g, function (g) { g.moveTo(21, 37); g.quadraticCurveTo(31, 33.6, 42, 37); g.quadraticCurveTo(46, 47, 46.4, 56.4); g.quadraticCurveTo(32, 59.4, 16.4, 56.4); g.quadraticCurveTo(17.6, 46, 21, 37); g.closePath(); }, '#a3909c', 3.8, 1.2);
      P(g, V([27.4, 36.6, 37, 36.6, 35.4, 56.8, 28.6, 56.8]), '#e6dfd2', 1.6, 0.7); [42, 47, 52].forEach(function (Y) { dot(g, 38, Y, 1, css(m('#5a4c58'))); });
      P(g, V([19.4, 47.4, 25.4, 46.4, 26, 53.6, 20, 54.4]), '#8a7a86', 0.8, 0.6); P(g, V([20.6, 42.4, 25.6, 41.6, 26, 48.4, 21, 49]), '#fdf6dc', 0.8, 0.5); line(g, [22, 44.6, 24.8, 44.2], '#6a5a4a', 0.8); line(g, [22.2, 46.6, 24.4, 46.3], '#6a5a4a', 0.8);      // 쪽지
      EK.noFace(g, { c: '#e9dfd6' });
      P(g, function (g) { g.moveTo(16.4, 32); g.quadraticCurveTo(13.4, 6, 32, 5.6); g.quadraticCurveTo(48.6, 6, 47.4, 23); g.quadraticCurveTo(43.4, 14.6, 34, 17.4); g.quadraticCurveTo(24, 18.4, 21.4, 33); g.closePath(); }, '#5b5668', 3, 1.3); P(g, circ(24, 6.6, 5), '#5b5668', 1.6, 1);
      P(g, cap(41, 41, x, y, 3), '#a3909c', 1.3, 0.9); P(g, circ(x + 0.6, y, 3.1), '#e9dfd6', 0.9, 0.7);
    });
  }
  N.echoFace.k = pose === 'die' ? 'sleep' : 'black'; g.translate(31, 60); g.scale(0.94, 0.94); g.translate(-32, -61);
  try { if (pose === 'die') lie(g, -1.35, 0.86, function () { body('hit'); }); else body(pose); } finally { N.echoFace.k = ''; }
} });



add('stem_crane', { g: 'dream', glow: function (g) { halo(g, 32, 34, 27, '#d6ecff', 0.4); }, lite: function (g, p) { shine(g, 12, 16, 2.6, '#fff', 0.95); shine(g, 55, 44, 2.2, '#fff', 0.9); if (p === 'cast' || p === 'atk') halo(g, 54, 24, 13, '#bfe2ff', 0.7); }, draw: function (g, pose, step) {
  function go() {
    var w = pose === 'atk' ? -8 : pose === 'cast' ? -5 : step === 1 ? 6 : step === 2 ? -6 : 0;
    P(g, V([29, 38, 7, 34, 2, 22, 24, 34]), '#c3d6ea', 1.6, 0.9);      // 꼬리
    P(g, V([34, 38, 46, 34, 55, 13, 50, 12.6, 40, 31]), '#eef6ff', 1.8, 1); P(g, V([55, 13, 63, 21, 54, 18.6]), '#f08a94', 0.8, 0.6);      // 목과 부리
    P(g, V([30, 40, 20, 8 + w, 13, 3 + w, 12, 14 + w, 22, 38]), '#a9c3df', 2, 1);
    P(g, V([20, 38, 43, 36, 36, 52, 29, 52]), '#e3eefa', 2.6, 1);
    P(g, V([31, 40, 39, 10 + w, 30, 1 + w, 24, 8 + w, 25, 37]), '#ffffff', 3, 1.2); line(g, [30.4, 38, 31, 5 + w], css(rgb('#9fb8d4')), 1); line(g, [28, 42, 34, 51], css(rgb('#9fb8d4')), 0.9);
    if (pose === 'die') curve(g, 50, 15, 51.6, 16.6, 53, 15.6, '#5a6a80', 1.1); else dot(g, 51.6, 16.2, 1.2, '#3a4658');
  }
  g.translate(32, 60); g.scale(0.84, 0.84); g.translate(-32, -58); if (pose === 'die') lie(g, 0.9, 0.86, go); else { g.translate(32, 34); g.rotate(pose === 'atk' ? 0.26 : pose === 'hit' ? -0.3 : 0); g.translate(-32, -34); go(); }
} });

add('stem_snowman', { g: 'dream', glow: function (g) { halo(g, 32, 38, 28, '#d6ecff', 0.4); }, lite: function (g, p) { if (p === 'die') return sparks(g); shine(g, 9, 18, 2.6, '#fff', 0.95); }, draw: function (g, pose, step) {
  function go() {
    var y = pose === 'atk' ? 48 : pose === 'cast' ? 26 : 40, x = pose === 'atk' ? 58 : 56;
    P(g, cap(18, 43, 8, pose === 'cast' ? 28 : 45, 1.7), '#7a5a40', 0.6, 0.4); P(g, circ(7.6, pose === 'cast' ? 26 : 47, 4.4), '#8fd06a', 1.2, 1);
    P(g, circ(32, 46.6, 14.6), '#f3f9ff', 5, 1.8); P(g, circ(32, 23.6, 11.6), '#fbfdff', 4, 1.6);
    P(g, R(21, 32, 22.4, 5, 2.4), '#e0606a', 1.2, 0.9); P(g, V([37, 35, 42, 35, 43.4, 45, 37.4, 45]), '#e0606a', 1, 0.8);
    [43, 49, 55].forEach(function (Y) { dot(g, 32, Y, 1.7, '#3a4456'); });
    P(g, V([22, 15.6, 24.6, 3, 40.4, 3, 43, 15.6]), '#4a8ec8', 2.6, 1.3); line(g, [23.6, 8.4, 41.6, 8.4], css(rgb('#d9ecfa')), 1.4); P(g, R(20.6, 13.6, 24, 3.6, 1.6), '#3a6fa0', 0.9, 0.8);
    [[28.4, 1], [37, 1]].forEach(function (q) { curve(g, q[0] - 2.6, 22.6, q[0], 25.4, q[0] + 2.6, 22.6, '#2a3040', 1.6); });
    P(g, V([33, 25.4, 43.6, 28, 33, 29.2]), '#f29a3c', 0.9, 0.7); curve(g, 28.4, 31, 31, 32.6, 34, 31, '#2a3040', 1);
    P(g, cap(45, 42, x, y, 1.7), '#7a5a40', 0.6, 0.4); P(g, circ(x + 0.6, y + 0.4, 4.6), '#8fd06a', 1.3, 1);
  }
  g.translate(32, 60); g.scale(0.94, 0.94); g.translate(-32, -61); if (pose === 'die') { P(g, B([8, 60, 14, 53, 26, 50, 40, 51, 52, 54, 57, 60, 32, 62]), '#eaf4ff', 3, 1.4); g.save(); g.translate(40, 48); g.rotate(1.1); g.scale(0.8, 0.8); g.translate(-32, -9); P(g, V([22, 15.6, 24.6, 3, 40.4, 3, 43, 15.6]), '#4a8ec8', 2.6, 1.3); g.restore(); P(g, V([20, 52, 31, 54.6, 20, 56]), '#f29a3c', 0.9, 0.7); return; }
  lean(g, pose, 0.2, function () { if (step) { g.translate(32, 60); g.rotate(step === 1 ? 0.05 : -0.05); g.translate(-32, -60); } go(); });
} });

add('stem_bather', { g: 'dream', glow: function (g) { halo(g, 32, 38, 27, '#ffe6d0', 0.36); }, lite: function (g, p) { if (p === 'cast') halo(g, 53, 30, 16, '#bfe8ff', 0.75); halo(g, 54, 22, 7, '#ffffff', 0.4); }, draw: function (g, pose, step) {
  function body(p) {
    var h = p === 'cast' ? [52, 33] : p === 'atk' ? [54, 41] : p === 'hit' ? [47, 47] : [50, 43]; EK.legs(g, step, '#f1cdb4', '#d59a7a');
    upper(g, p, function () {
      EK.arm(g, 23, 41, [16, 48], '#f6b26a', 2.8, '#f1cdb4');
      P(g, function (g) { g.moveTo(21.6, 37); g.quadraticCurveTo(31, 33.8, 41, 37); g.quadraticCurveTo(45, 46, 46, 55.6); g.quadraticCurveTo(32, 58.8, 17, 55.6); g.quadraticCurveTo(18, 46, 21.6, 37); g.closePath(); }, '#f6b26a', 3.6, 1.2); P(g, V([26, 36, 37.6, 36, 32, 44.6]), '#f1cdb4', 1, 0.5); line(g, [17.6, 52.4, 45.8, 52.4], css(rgb('#fff1d6')), 1.6);
      EK.noFace(g, { c: '#f4d2ba' });
      P(g, function (g) { g.moveTo(17, 22); g.quadraticCurveTo(17, 7, 32, 6.8); g.quadraticCurveTo(47, 7, 47, 21.4); g.quadraticCurveTo(32, 15.4, 17, 22); g.closePath(); }, '#fdf7ea', 3, 1.4);
      [[15, 17, 1], [49, 16.6, -1]].forEach(function (q) { P(g, circ(q[0], q[1], 6), '#fdf7ea', 2, 1.2); g.beginPath(); g.arc(q[0], q[1], 3, 0.6, 5.4); g.lineWidth = 1.3; g.strokeStyle = '#d8c9ae'; g.stroke(); });      // 양머리
      g.save(); g.translate(h[0], h[1]); P(g, V([-6, -5, 9, -5, 6.6, 3, -3.6, 3]), '#e8b04c', 1.6, 1); P(g, function (g) { E(g, 1.4, -5, 7.6, 1.9); }, '#9fdcf6', 0.8, 0.8); g.restore();
      EK.arm(g, 41, 41, h, '#f6b26a', 2.8, '#f1cdb4');
    });
  }
  N.echoFace.k = 'sleep'; g.translate(32, 60); g.scale(0.94, 0.94); g.translate(-32, -61); try { if (pose === 'die') lie(g, -1.35, 0.86, function () { body('hit'); }); else body(pose); } finally { N.echoFace.k = ''; }
} });



function coal(n, k, c) {
  add(n, { g: 'coal', glow: function (g, p) { halo(g, 32, 40, 30, c.f, p === 'cast' ? 0.62 : 0.4); }, lite: function (g, p) { if (p === 'die') return halo(g, 32, 50, 18, c.f, 0.5); halo(g, 32, 48, 12, c.l, 0.5); if (k === 'spit' && (p === 'cast' || p === 'atk')) halo(g, 55, 38, 13, c.l, 0.8); }, draw: function (g, pose, step) {
    function flame(x, y, s, a) { g.save(); g.translate(x, y); g.rotate(a || 0); g.scale(s, s); P(g, function (g) { g.moveTo(-8, 4); g.quadraticCurveTo(-11, -7, -3, -12); g.quadraticCurveTo(-2, -7, 0, -7); g.quadraticCurveTo(-2, -16, 5, -21); g.quadraticCurveTo(5, -13, 9, -8); g.quadraticCurveTo(12, 0, 7, 5); g.closePath(); }, c.f, 2, 1.2); P(g, function (g) { g.moveTo(-3, 4); g.quadraticCurveTo(-5, -3, 1, -9); g.quadraticCurveTo(6, -2, 4, 4); g.closePath(); }, c.l, 0.8, 0.6, 0.7); g.restore(); }
    if (pose === 'die') { P(g, B([10, 60, 14, 53, 24, 50, 32, 54, 38, 61]), c.A, 2, 1); P(g, B([34, 61, 38, 54, 48, 52, 55, 60]), c.a, 2, 1); line(g, [18, 55, 24, 58], css(rgb(c.l)), 1.4); flame(33, 46, 0.6, 0.2); return; }
    var j = step === 1 ? -3 : step === 2 ? 1 : pose === 'atk' ? -2 : 0, big = k === 'big'; g.translate(32, 60 + j); g.scale(0.86, 0.86); g.translate(-32, -60); g.save(); g.translate(32, 60); g.rotate(pose === 'atk' ? 0.16 : pose === 'hit' ? -0.2 : 0); g.translate(-32, -60);
    flame(24, big ? 20 : 26, big ? 0.9 : 0.8, -0.2); flame(38, big ? 19 : 24, big ? 1.1 : 1.05, 0.12);
    [[25, 58], [39, 58]].forEach(function (q) { P(g, el(q[0], q[1], 5, 2.6), c.A, 0.8, 0.7); });
    if (big) P(g, circ(8.6, pose === 'cast' ? 24 : 46, 7), c.A, 2.4, 1.2);
    P(g, big ? V([12, 48, 10, 32, 19, 19, 34, 15, 49, 22, 54, 36, 50, 52, 36, 58, 20, 57]) : V([14, 50, 12, 38, 20, 27, 33, 23.6, 46, 29, 51, 41, 47, 53, 34, 58, 21, 57]), c.a, 5, 1.8);
    line(g, [16, 40, 23, 44, 20, 51], css(rgb(c.f)), 1.8); line(g, [47, 34, 42, 40, 46, 47], css(rgb(c.f)), 1.8); line(g, [16, 40, 23, 44], css(rgb(c.l)), 0.8);
    [[27, 1], [40, 1]].forEach(function (q) { var Y = big ? 34 : 39; P(g, circ(q[0], Y, 4), '#fff6d8', 0.8, 0.8); dot(g, q[0] + 0.9, Y + 0.4, 1.9, '#2a120c'); }); line(g, [21.6, big ? 29 : 34, 30, big ? 31.6 : 36.4], css(rgb('#2a120c')), 1.8); line(g, [45.4, big ? 29 : 34, 37, big ? 31.6 : 36.4], css(rgb('#2a120c')), 1.8);
    var my = big ? 45 : 48.6; P(g, k === 'spit' ? circ(34, my, pose === 'cast' || pose === 'atk' ? 5 : 3.4) : B([26, my - 1, 33, my + 0.6, 41, my - 1, 38, my + 5, 29, my + 5]), c.l, 0, 0, 1); if (k === 'spit' && (pose === 'cast' || pose === 'atk')) flame(55, 41, 0.62, 1.3);
    if (big) P(g, circ(pose === 'atk' ? 57 : 55, pose === 'cast' ? 24 : pose === 'atk' ? 50 : 47, 7.6), c.a, 2.6, 1.4);
    g.restore();
  } });
}
var CO = { a: '#4a4148', A: '#2d272d', f: '#ff7a2c', l: '#ffd257' }, SUN = { a: '#ffc648', A: '#e08a24', f: '#ff9a3a', l: '#fff3b0' };
coal('stem_coal', 'small', CO); coal('stem_coal_big', 'big', CO); coal('stem_coal_spit', 'spit', CO); coal('stem_sunbit', 'small', SUN);


function fly(n, s, c, walk) {
  add(n, { g: 'lost', glow: function (g) { halo(g, 32, 38, 26, c.r, 0.26); }, lite: function (g, p) { if (p === 'cast') halo(g, 32, 30, 20, '#d8c0ff', 0.5); }, draw: function (g, pose, step) {
    g.translate(32, walk ? 60 : 56); g.scale(s, s); g.translate(-32, -60); var die = pose === 'die', w = pose === 'atk' ? 0.5 : pose === 'cast' ? 0.9 : step === 1 ? 0.35 : step === 2 ? -0.1 : 0.15;
    function go() {
      [[14, 57], [21, 60], [43, 60], [50, 57]].forEach(function (q, i) { line(g, [32 + (q[0] - 32) * 0.4, 44, 32 + (q[0] - 32) * 0.95, 48, q[0], q[1] - (step === (i % 2) + 1 ? 3 : 0)], css(rgb(c.A)), 2.4); });
      [-1, 1].forEach(function (k) { g.save(); g.translate(32 + k * 5, 33); g.rotate(k * (0.9 + w)); g.globalAlpha = 0.86; P(g, function (g) { E(g, 0, -15, 7.6, 16); }, '#dcecf6', 2, 1.2, 1); line(g, [0, -2, 0, -28], css(rgb('#9ab4c8')), 0.9); line(g, [0, -10, 5, -20], css(rgb('#9ab4c8')), 0.8); g.restore(); });
      P(g, function (g) { E(g, 32, 44, 14, 13.4); }, c.a, 4.6, 1.8); [40, 46, 52].forEach(function (Y) { curve(g, 20 + Math.abs(Y - 45) * 0.4, Y, 32, Y + 3.4, 44 - Math.abs(Y - 45) * 0.4, Y, css(rgb(c.A)), 1.6); });
      if (walk) { P(g, circ(13, pose === 'atk' ? 38 : 44, 5), c.A, 1.6, 1); P(g, circ(pose === 'atk' ? 57 : 51, pose === 'atk' ? 42 : 44, 5.4), c.A, 1.6, 1); } else [[26, 57], [38, 57]].forEach(function (q) { line(g, [32, 50, q[0], q[1]], css(rgb(c.A)), 2); });
      P(g, circ(32, 27, 10.6), c.a, 3, 1.3); [[23.6, 24.6], [40.4, 24.6]].forEach(function (q) { P(g, circ(q[0], q[1], 7.4), c.r, 2.6, 1.6, 1.1, function (g) { E(g, q[0] - 2.4, q[1] - 2.8, 2, 1.4, -0.5); }); });
      line(g, [28, 17, 24, 9], css(rgb(c.A)), 1.5); line(g, [36, 17, 40, 9], css(rgb(c.A)), 1.5); P(g, cap(32, 33, 32, pose === 'atk' ? 41 : 37.4, 1.7), c.A, 0.6, 0.4); P(g, el(32, pose === 'atk' ? 42 : 38.6, 3.4, 1.9), c.A, 0.6, 0.6);
    }
    if (die) { g.translate(32, walk ? 48 : 42); g.rotate(PI); g.scale(0.86, 0.86); g.translate(-32, -42); }
    go();
  } });
}
fly('stem_fly', 0.8, { a: '#56707a', A: '#26333c', r: '#d2484c' }); fly('stem_fly_s', 0.66, { a: '#6c8a5a', A: '#2c3a28', r: '#e07a3c' }); fly('stem_fly_big', 0.84, { a: '#5a5878', A: '#262440', r: '#b8364a' }, 1);



if (N.clayP) {
  var CL = N.clayCL, LL = function (g, p) { if (p !== 'die') shine(g, 24, 17, 2, '#eafff6', 0.8); }, sw = function (g) { P(g, cap(0, 6, 0, -1, 1.5), '#6e4a34', 0.6, 0.4); P(g, function (g) { g.moveTo(-2.6, -3); g.lineTo(-3, -24); g.quadraticCurveTo(0, -31, 3, -26); g.lineTo(2.6, -3); g.closePath(); }, CL.br, 1.6, 1); P(g, R(-5.4, -3.4, 10.8, 3, 1.2), '#c8433c', 0.7, 0.6); };
  add('stem_clay_sword', { g: 'lost', glow: N.MON6.lost_lizard.glow, lite: LL, draw: function (g, p, s) { N.clayP(g, p, s, sw); } });
  add('stem_clay_shield', { g: 'lost', glow: N.MON6.lost_lizard.glow, lite: LL, draw: function (g, p, s) { N.clayP(g, p, s, sw, function (g, pose) { var x = pose === 'atk' ? 32 : pose === 'cast' ? 26 : 25, y = pose === 'cast' ? 38 : 42; P(g, R(x - 11, y - 11, 22, 27, 4), CL.G, 3.4, 1.5); P(g, R(x - 8, y - 8, 16, 21, 3), CL.g, 1.6, 0.9); P(g, circ(x, y + 2, 5), '#c8433c', 1.2, 0.9); line(g, [x - 8, y + 10, x + 8, y + 10], css(rgb(CL.cr)), 1.1); }); } });
}

whole('stem_gate', 'echo_soldier', 'black', 'neigh'); whole('stem_bow', 'echo_skelArcher', 'black', 'neigh'); whole('stem_ride', 'echo_darkKnight', 'black', 'neigh'); whole('stem_walk', 'echo_skeleton', 'black', 'neigh');
whole('stem_nap', 'echo_skeleton', 'sleep', 'lost'); whole('stem_napgate', 'echo_soldier', 'sleep', 'lost');

dusk('stem_d_boar', 'lost_boar', [41, 34, 50, 34], [27, 45]); dusk('stem_d_rock', 'knight_rockOrc', [28.6, 38, 37, 38], [32, 50]); dusk('stem_d_scorp', 'lost_scorpion', [41, 37, 50, 37], [26, 46]); dusk('stem_d_worm', 'lost_sandworm', null, [31, 26]);
dusk('stem_d_smile', 'echo_mistFake', null, null); dusk('stem_d_pike', 'lost_lizard', [27, 29, 37, 29], [31.6, 47]); dusk('stem_d_giant', 'lost_ashGiant', null, null); dusk('stem_d_song', 'echo_banshee', null, null); dusk('stem_d_spark', 'knight_emberSeer', null, null);

mud('stem_m_man', 'duskSoldier'); mud('stem_m_mage', 'dusk_darkMage'); mud('stem_m_toad', 'dusk_bigSlime');
wet('stem_w_pike', 'lost_lizard'); wet('stem_w_bow', 'echo_skelArcher'); wet('stem_w_bird', 'stem_sotdae'); wet('stem_w_cloud', 'star_stormcaller'); wet('stem_w_jar', 'star_spring'); wet('stem_w_man', 'echo_skeleton'); wet('stem_w_shield', 'echo_skelGuard');
ice('stem_i_demon', 'dusk_demon'); ice('stem_i_drop', 'dusk_bigSlime'); ice('stem_i_bat', 'dusk_imp'); ice('stem_i_shade', 'dusk_shade');
ash('stem_a_knight', 'knight_soldier'); ash('stem_a_priest', 'knight_darkPriest'); ash('stem_a_seer', 'knight_emberSeer');

dye('stem_scorp_sand', 'lost_scorpion', { c: '#e6c070', a: 0.7, s: '#ffe9b8', sa: 0.2 }); dye('stem_scorp_red', 'lost_scorpion', { c: '#d8443a', a: 0.7 }); dye('stem_tteok', 'knight_boomer', { g: 'lost', c: '#e8b850', a: 0.75, m: '#fff0c8' });
})();


var DS = globalThis.DS = globalThis.DS || {};
(function (D) {
'use strict';
var X = D.tenPeaks = {};

X.road = [[70,28],[70,11],[55,11],[55,20],[30,20],[30,10],[12,10],[12,30],[21,30],[21,43],[9,43],[9,58],[34,58],[34,66],[57,66],[57,50],[69,50],[69,37],[49,37],[49,44],[37,44],[37,28]];

X.sites = [[72,21,8,6,1],[70,31,10,6,2],[37,11,12,6,2],[3,12,7,8,1],
  [39,32,10,6,3],[23,36,8,6,2],[0,34,8,7,2],[12,48,9,7,3],
  [23,60,10,3,0],[36,59,12,6,2],[61,60,7,6,1],[72,40,8,6,0],
  [57,30,8,3,0],[32,22,6,5,0],[22,1,7,5,0],[60,12,7,4,0]];
var lane = {};
X.carve = function (g, spawns, pois) {
  var h = g.length, w = g[0].length, x, y;

  for (y=0;y<h;y++) for (x=0;x<w;x++) {
    var row = g[y], d = Math.min(Math.abs(x-24-3*Math.sin(y*.19)),Math.abs(x-60+4*Math.sin(y*.16)));
    if (row[x] === 'r' || row[x] === 'w' || row[x] === 'M') row[x] = '.';
    if (d < 1.42) row[x] = 'w';
    else if (x < 2 || y < 2 || x >= w-2 || y >= h-2) row[x] = 'M';
  }
  function clear(x,y) {
    if (g[y] && (g[y][x] === 'M' || g[y][x] === 'w')) g[y][x] = '.';
  }
  spawns.concat(pois).forEach(function (p) {
    for (var j=-1;j<=1;j++) for (var i=-1;i<=1;i++) clear(p.x+i,p.y+j);
  });
  function pave(x,y) {
    var row=g[y];
    row[x] = row[x]==='w' || row[x]==='=' ? '=' : 'r';
    lane[y*w+x] = true;
  }
  X.road.forEach(function (p,i) {
    var q=X.road[(i+1)%X.road.length], x1=Math.min(p[0],q[0]), x2=Math.max(p[0],q[0])+1,
      y1=Math.min(p[1],q[1]), y2=Math.max(p[1],q[1])+1;
    for (y=y1-1;y<=y2+1;y++) for (x=x1-1;x<=x2+1;x++) {
      if (x>=x1 && x<=x2 && y>=y1 && y<=y2) pave(x,y);
      else clear(x,y);
    }
  });
  for (x=72;x<w;x++) for (y=27;y<=30;y++) g[y][x]= y===28 || y===29 ? 'r' : '.';
  X.sites.forEach(function (s) {
    for (y=s[1];y<s[1]+s[3];y++) for (x=s[0];x<s[0]+s[2];x++) g[y][x]='H';
  });
};
X.ranks = {
  shade:['외당 신도','ma_blade'], mistFake:['환영 신도','ma_veil'], banshee:['혼을 부르는 악사','ma_song'],
  cultist:['홍염 무사','ma_red'], darkMage:['내당 술사','ma_orb'], emberSeer:['화룡 장로','ma_flame'],
  spireEye:['순찰 사자','ma_eye'], magma:['철갑 호위','ma_iron'], hellhound:['비호 무관','ma_fang'],
  darkKnight:['흑기 무관','ma_pike'], golem:['금강 호법','ma_rock'], ashGiant:['흑산 장로','ma_axe'], demon:['좌호법','ma_gold']
};

X.lords = [
  { group:'g27', type:'shade', name:'월영마존', tip:'그림자를 타고 곁으로 온다.', taunt:'그림자도 베어 보아라!' },
  { group:'g18', type:'cultist', name:'적련마존', tip:'불길이 길을 가르기 전에 빠져나가자.', taunt:'불길을 넘어 보아라.' },
  { group:'g2', type:'spireEye', name:'천안마존', tip:'십자로 갈라지는 빛을 피하자.', taunt:'하늘의 눈을 피할 테냐?' },
  { group:'g4', type:'hellhound', name:'비호마존', tip:'뛰어드는 자리를 비우자.', taunt:'한 걸음이면 닿는다!' },
  { group:'g61', type:'golem', name:'진악마존', tip:'내려찍기 전에 한 발 물러나자.', taunt:'산을 흔들어 주마.' },
  { group:'g15', type:'ashGiant', name:'파군마존', tip:'밀려날 곳을 살피자.', taunt:'여기서 더는 못 간다!' },
  { group:'g44', type:'emberSeer', name:'화룡마존', tip:'불비가 쏟아지면 자리를 옮기자.', taunt:'머리 위를 보아라.' },
  { group:'g40', type:'darkMage', name:'염라마존', tip:'멀리서 불덩이를 날린다.', taunt:'재만 남겨 주마!' },
  { group:'g39', type:'banshee', name:'탈혼마존', tip:'울음소리가 퍼지면 거리를 벌리자.', taunt:'내 노래를 들어라.' },
  { group:'g30', type:'mistFake', name:'환영마존', tip:'세 칸 안에서 마음을 홀린다.', taunt:'나만 바라보아라.' }
];

X.station = function (u,o) {
  if (!u || u.role==='boss' || o.gi == null || !/^g[0-9]+$/.test(o.grp) || !X.ranks[u.type] || u.treasure) return u;
  u.maGuard = 1 + o.gi + Number(o.grp.slice(1)); u.alt6 = 1; u.sprite = X.ranks[u.type][1];
  if (!o.gi) for (var i=0;i<X.lords.length;i++) if (o.grp===X.lords[i].group) {
    u.maLord=i+1;


    u.hp=u.mhp=u.hp*20;
    u.name=X.lords[i].name+(u.elite!=null ? ' · '+u.name : '');
    u.sprite='ma_lord'+i; u.big=true; break;
  }
  return u;
};
var dirs=[[1,0],[0,1],[-1,0],[0,-1]];

X.guard = function (sim,u,md) {
  var dx=u.x-u.home.x, dy=u.y-u.home.y;
  var sky=sim.sky && sim.sky.u, yieldRoad=sky && !sky.dead && D.fpDist(u,sky)<9;
  var radius=yieldRoad || u.maLord ? 5 : 3;

  var retreat=u.maLord && md<=12 && u.calmT>sim.t;
  if (Math.abs(dx)+Math.abs(dy)>radius) {
    if (!retreat) return false;
    sim.goNear(u,u.home.x,u.home.y,2,40);
    return true;
  }
  if (!retreat && u.hp<u.mhp) u.hp=Math.min(u.mhp,u.hp+u.mhp*(md > 22 ? .30 : .08));
  var start=u.maDir==null ? u.maGuard%4 : u.maDir, step=u.maGuard%2?1:3, j=-1, best=99;
  for (var i=0;i<4;i++) {
    var k=(start+i*step)%4, d=dirs[k], x=u.x+d[0], y=u.y+d[1], dest=y*sim.w+x;
    var dist=Math.abs(dx+d[0])+Math.abs(dy+d[1]);
    if (dist>radius || sim.occ[dest] || !sim.pass(u.mt,x,y) || (u.mt==='fly' && !sim.pass('foot',x,y))) continue;
    if (yieldRoad && lane[dest] && !lane[u.y*sim.w+u.x]) continue;
    var cost=i+(yieldRoad && lane[dest] ? 20 : 0);
    if (cost<best) { best=cost; j=dest; u.maDir=k; }
    if (best<4) break;
  }
  if (j<0) sim.wait(u,.6);
  else { u.gauge=100; sim.step(u,j); u.busy=(u.maLord ? .72 : 1.18)+(u.maGuard%7)*.11; }
  return true;
};
X.down = function (sim,u) {
  var f=sim.fld;
  if (!f || f.zone!=='starfall') return;

  sim.units.forEach(function (v) {
    if (v.maGuard && v.grp===u.grp && !v.dead && v.side==='enemy') sim.addStatus(v,'slow',4,0);
  });
  var seen=f.lords || (f.lords={});
  if (seen[u.maLord]) return;
  seen[u.maLord]=1;
  var n=Object.keys(seen).length;
  if (D.G && D.G.sim===sim && D.ui) {
    if (n===10 && D.ui.A) D.ui.A('rare');
    D.ui.toast(n===10?'열 마존을 모두 꺾었다! 십만대산에 종이 울린다.':X.lords[u.maLord-1].name+' 격파 · 이번 입산 '+n+'/10',3100);
  }
};
})(DS);


var DS = globalThis.DS = globalThis.DS || {};
(function (X) {
'use strict';
function canvas(w,h) {
  var c=document.createElement('canvas'); c.width=w; c.height=h; return c;
}
function brush(g) {
  return {
    box:function (c,x,y,w,h) { g.fillStyle=c; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); },
    poly:function (c,a) {
      g.fillStyle=c; g.beginPath(); g.moveTo(a[0],a[1]);
      for (var i=2;i<a.length;i+=2) g.lineTo(a[i],a[i+1]);
      g.closePath(); g.fill();
    },
    dot:function (c,x,y,r) { g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,Math.PI*2); g.fill(); },
    glow:function (x,y,r,c) {
      var a=g.createRadialGradient(x,y,0,x,y,r); a.addColorStop(0,c); a.addColorStop(1,'rgba(244,85,32,0)');
      g.fillStyle=a; g.fillRect(x-r,y-r,r*2,r*2);
    }
  };
}
X.paint = function (m) {
  var rows=m.rows, w=rows[0].length, h=rows.length, c=canvas(w*32,h*32), g=c.getContext('2d'),
    b=brush(g), box=b.box, poly=b.poly, dot=b.dot, glow=b.glow, lamps=c._peaks=[], seed=1721;
  function n(max) { seed=(Math.imul(1664525,seed)+1013904223)>>>0; return Math.floor(seed/4294967296*max); }
  function band(y,h,c1,c2) { var a=g.createLinearGradient(0,y,0,y+h); a.addColorStop(0,c1); a.addColorStop(1,c2); return a; }
  function lamp(x,y) {
    box('#281d29',x-1,y-10,2,24); box('#f5a246',x-1,y+9,2,6);
    box('#792135',x-6,y-6,12,11); box('#ef3c2c',x-4,y-7,8,14);
    box('#ff9141',x-3,y-5,6,10); box('#fff2b1',x-2,y-4,3,7);
    box('#ffbf56',x-4,y-8,8,1); box('#ffc64b',x-4,y+6,8,1);
    glow(x,y,29,'rgba(255,104,28,.63)'); lamps.push([x/2,y/2]);
  }
  function tree(x,y,r,red) {

    var pal=red?['#351c2d','#722036','#ac2734','#e24632','#ff8d49']:['#10222f','#142f36','#1d4848','#35706a','#86a580'];
    poly('#171624',[x-6,y,x-3,y-r*.4,x-12,y-r*.78,x,y-r*.5,x+6,y-r*.83,x+6,y-r*.64,x+16,y-r*.69,x+4,y-r*.43,x+2,y-4,x+9,y]);
    box('#855042',x-3,y-r*.39,2,r*.35);
    for (var k=0;k<5;k++) {
      var a=x+[-.32,.33,-.15,.21,-.07][k]*r, t=y-r*(.44+.128*k), z=r*(.35-.025*k);
      poly('#1d1b29',[x,y-r*.29,a,t+2,a,t-1,x,y-r*.41]);
      for (var j=0;j<4;j++) {
        var l=z*(1-j*.12), v=t-j*z*.16;
        poly(pal[j],[a-l,v+1,a-l*.28,v-z*.44,a+l*.35,v-z*.32,a+l,v,a+l*.55,v+z*.22,a-l*.52,v+z*.22]);
        for (var i=0;i<7;i++) box(pal[j],a+n(l*2)-l,v+n(1+z*.25)-z*.2,1+n(1+z*.31),1+n(1+z*.19));
      }
      for (i=0;i<6;i++) box(pal[4],a+n(z)-z*.69,t-z*.65-n(z*.26),1+n(z*.19),1+n(2));
    }
  }

  function roof(x,y,r,H) {
    for (var i=0;i<2;i++) {
      g.save();g.translate(x,y);g.scale(i?-1:1,1);
      poly('#110f23',[-1,-H, r*.28,-H,r*.54,-H*.32,r*.84,-7,r,-17,r-6,1,r*.62,9,-1,10]);
      poly('#283349',[-1,-H,r*.25,-H,r*.57,-H*.4,r*.86,-10,r,-17,r-7,-4,r*.56,1,-1,1]);
      for (var k=0;k<17;k++) {
        var f=k/17, u=f*r*.25, v=f*r*.88, t=-Math.pow(f,3)*10;
        poly(i?'#3b4457':'#556477',[u,-H,u+1.4,-H,v+2,t,v,t]);
      }
      poly('#8a4a37',[-1,1,r*.55,0,r*.89,-5,r,-17,r-6,-1,r*.6,5,-1,6]);
      poly('#ffc372',[-1,1,r*.55,-1,r*.9,-7,r,-17,r-9,-5,r*.6,1,-1,3]);
      for (k=1;k<r*.69;k+=7) box('#ee8d46',k,5-3*Math.pow(k/r,2),3,3);
      box('#19192a',-1,-H-4,r*.29+1,6); box('#fdad62',-1,-H-5,r*.29,2);
      poly('#faac50',[r-7,-9,r-5,-21,r-3,-17,r+3,-25,r,-14]);
      g.restore();
    }
  }
  function hall(x,y,r,count) {
    for (var i=0;i<count;i++) {
      var R=r*(1-i*.16), z=y-i*43, H=i===count-1?24:18;
      box('#1d1523',x-R*.69,z-38,R*1.38,40);
      for (var k=-3;k<=3;k++) {
        var p=x+k*R*.18;
        if (i || k) {
          box(band(z-24,18,'#a32b26','#ffbc58'),p-R*.066,z-24,R*.13,18);
          for (var a=-1;a<=1;a++) box('#562027',p+a*R*.034,z-24,1,18);
          box('#572024',p-R*.07,z-14,R*.14,2);
        }
        box('#ad2927',p-R*.092,z-30,5,30); box('#f68441',p-R*.092,z-26,1,20);
        box('#b58854',p-R*.092-1,z-4,7,3);
      }
      box('#0e1526',x-R*.74,z,R*1.48,5); box('#bb6550',x-R*.74,z,R*1.48,1);
      roof(x,z-34,R,H);
      lamp(x-R*.78,z-20); lamp(x+R*.78,z-20);
      if (i===count-1) {
        var top=z-H-40;
        box('#552e36',x-2,top-14,4,15); dot('#f1a64f',x,top-5,4); box('#ffdd87',x,top-18,1,17);
      }
    }
    for (i=0;i<5;i++) {
      box('#141b2c',x-r*.22-i*4,y+i*3,r*.44+i*8,3); box('#93807a',x-r*.22-i*4,y+i*3,r*.44+i*8,1);
    }
    box('#efab56',x-14,y-27,28,11); box('#241722',x-13,y-26,26,9);
    for (i=-1;i<2;i++) poly('#ffda83',[x+i*7,y-25,x+i*7+2,y-21,x+i*7,y-18,x+i*7-2,y-21]);
  }
  function crag(x,y,r,H,lit,shade) {
    poly(shade,[x-r,y,x-r*.66,y-H*.41,x-r*.63,y-H*.72,x-r*.2,y-H,x+r*.21,y-H*.97,x+r*.39,y-H*.61,x+r*.53,y-H*.56,x+r*.6,y-H*.29,x+r,y]);
    poly(lit,[x-r,y,x-r*.66,y-H*.41,x-r*.63,y-H*.72,x-r*.2,y-H,x+r*.21,y-H*.97,x-r*.11,y-H*.9,x-r*.36,y-H*.36,x-r*.23,y-H*.41,x-r*.43,y]);
    for (var i=0;i<9;i++) box(lit,x+n(r*.67)-r*.43,y-H*.78+n(H*.56),1+n(3),n(H*.2));
  }
  function scene(s,idx) {
    var x=s[0]*32, y=s[1]*32, W=s[2]*32, H=s[3]*32, kind=s[4], mx=x+W/2, foot=y+H, i,j;
    box('#243643',x,y,W,H);

    g.save(); g.beginPath(); g.moveTo(x,foot);
    g.lineTo(x,y+H*.37); g.lineTo(x+W*.07,y+H*.22); g.lineTo(x+W*.13,y+H*.15);
    for (i=0;i<=12;i++) g.lineTo(x+W*(.16+i*.056),y+H*(.045+Math.pow(i-6,2)*.0017)+n(7));
    g.lineTo(x+W*.93,y+H*.19);g.lineTo(x+W,y+H*.35);g.lineTo(x+W,foot);g.closePath();g.clip();
    var warm=kind===1||kind===3||idx===6, sun=mx+(idx%2?-1:1)*W*.19;
    box(band(y,H*.74,warm?'#3f3257':'#172944',warm?'#ff9959':'#75c3bb'),x,y,W,H);
    if (kind) dot(warm?'#ffcf6f':'#bbf2e3',sun,y+H*.32,H*.185); glow(sun,y+H*.32,H*.46,'rgba(255,208,121,.46)');
    for (i=0;i<30;i++) box('#fbe1b544',x+n(W),y+n(H*.5),n(47)+3,1+n(2));
    for (i=0;i<3;i++) {
      var fg=['#77607c','#435272','#20374d'][i], bg=['#595271','#313b5a','#12253a'][i];
      for (j=0;j<W+50;j+=27+n(32)) crag(x+j,foot-8,20+n(28),H*(.33+.48*n(100)/100-i*.1),warm?fg:['#61989f','#3c7684','#274d62'][i],bg);
      var sy=y+H*(.55+i*.19);
      box(band(sy,foot-sy,'#b9ded900',warm?'#ffb698':'#aed8ce'),x,sy,W,foot-sy);
      for (j=0;j<18;j++) box('#f2ecdc48',x+n(W),sy+n(18),12+n(43),1+n(2));
    }
    for (i=0;i<6;i++) {
      var ax=x+W*.19+n(W*.24), ay=y+H*.18+n(H*.24);
      poly('#272339',[ax-5,ay-2,ax,ay,ax+6,ay-3,ax,ay+2]);
    }
    if (kind===2) {
      crag(x+28,foot,60,H*.74,'#253d50','#112335');
      for (i=0;i<18;i++) box(['#73bfc9','#4d9cba','#cbf7ea'][n(3)],x+33+n(17),y+H*.48+n(7),1+n(3),H*.5);
      tree(x+25,y+H*.46,33,false);
      var cx=x+W*.71;
      crag(cx,foot,70,H*.44,'#233645','#101d2e'); hall(cx,y+H*.58,43,1);
      for (i=0;i<32;i++) box('#c0ebde60',x+n(W),foot-14-n(H*.25),8+n(64),1+n(4));
    } else if (kind) {
      if (kind===3) {
        hall(x+W*.12,foot-15,W*.145,1);
        hall(x+W*.88,foot-15,W*.145,1);
      }
      hall(mx,foot-21,W*(kind===3 ? .36 : .43),H>=184?3:2);
    }
    else crag(mx,foot,W*.42,H*.87,'#33515e','#1a3042');
    for (i=0;i<2;i++) {
      var side=x+i*W;
      crag(side,foot,W*.23,H*.94,'#233e4f','#142738');
      tree(side+(i?-1:1)*23,foot-9,Math.min(67,H*.6),i!==idx%2);
    }
    g.restore();
    for (i=0;i<2;i++) {
      var sx=x+(i ? .91 : .09)*W;
      crag(sx,y+H*.34,W*.11,H*.32,'#394c59','#192b39');
      tree(sx,y+H*.29,H*.21,i===idx%2);
      tree(sx,foot-3,H*.38,i!==idx%2);
    }
    for (i=1;i<W;i+=3) {
      var bandH=Math.min(H*.16,4+Math.pow((i-W/2)/W,2)*H*.53);
      box('#253a46',x+i-1,y,3,bandH);
      box('#132434',x+i-1,y+bandH,3,n(7)+1);
    }
    for (i=0;i<W;i+=16) {
      box('#111f2c',x+i,foot-6,16,7); box('#717775',x+i,foot-7,15,2);
      if (i%48===0) { box('#132032',x+i,foot-13,5,11); box('#d0a36d',x+i-1,foot-14,7,2); }
    }
  }
  function tile(x,y) { return rows[y] && rows[y][x]; }
  function road(x,y) { var t=tile(x,y); return t==='r'||t==='='; }
  var x,y,i,j,t,a,q,pine=[],stone=['#445563','#404e5c','#394858','#475864'];
  for (y=0;y<h;y++) for (x=0;x<w;x++) {
    a=x*32; q=y*32; t=tile(x,y);
    if (t==='H') continue;
    if (road(x,y)) {
      box('#1b2636',a,q,32,32);
      for (i=0;i<4;i++) {
        var Y=q+i*8, mid=i%2?8+n(14):32;
        for (j=0;j<2;j++) {
          var X0=a+(j?mid:0), width=j?32-mid:mid;
          if (width<2) break;
          box(t==='='?'#754237':stone[n(4)],X0,Y,width-1,7);
          box(t==='='?'#d9865a':'#687381',X0,Y,width-1,1);
          box('#17233256',X0+n(width*.5),Y+3+n(4),width*.47,1);
        }
      }
      for (i=0;i<4;i++) {
        if (road(x+[0,1,0,-1][i],y+[-1,0,1,0][i])) continue;
        g.save(); g.translate(a+16,q+16); g.rotate(i*Math.PI/2);
        box('#192436',-16,-16,32,5); box('#938679',-16,-15,31,2); box('#ad6955',-16,-11,32,1);
        if ((x+y)%3===0) { box('#a07958',-3,-16,6,5); box('#ffd287',-1,-15,2,2); }
        g.restore();
      }
    } else if (t==='w') {
      box('#16465c',a,q,32,32);
      for (i=0;i<17;i++) box(['#18556b','#20657b','#387f89','#8fcac1'][n(i<15?3:4)],a+n(19),q+n(32),4+n(10),1+n(3));
      for (i=0;i<2;i++) if (tile(x+(i?1:-1),y)!=='w') {
        box('#89b9ad',a+i*30,q,2,32); box('#192437',a+i*29,q,3,28);
      }
    } else {
      var woods=t==='f', field=woods?'#1d383e':t==='h'?'#3b3c4c':'#2c414a';
      box(field,a,q,32,32);
      for (i=0;i<10;i++) box(['#627c8219','#162a3c3b','#a8c6b418'][n(3)],a+n(23),q+n(29),3+n(8),1+n(4));
      if (woods || !n(5)) {
        var px=a+6+n(19), py=q+8+n(19);
        for (i=0;i<6;i++) {
          var vx=px-7+n(13), vy=py+n(5);
          box('#192836',vx,vy,5,2); box(woods?'#487369':'#496267',vx,vy-1-n(4),2,3+n(3));
        }
        if (woods || !n(4)) pine.push([px,py,woods?21+n(15):14+n(10),!n(4)]);
      }
      if (t==='M') crag(a+16,q+32,18,31,'#364c60','#162436');
      if (!n(4)) for (j=0;j<6;j++) box(['#af4735','#e77c42','#a1494b'][n(3)],a+n(30),q+n(30),2+n(3),2);
    }
  }
  pine.forEach(function (p) { tree.apply(null,p); });
  X.sites.forEach(scene);

  X.sites.forEach(function(s) {
    if (s[4]!==1 && s[4]!==3) return;
    var x=(s[0]+s[2]*.5)*32,y=(s[1]+s[3])*32;
    for (var j=0;j<6;j++) {
      box('#23243a',x-28-2*j,y-7+j*4,56+j*4,4);
      box('#968479',x-27-2*j,y-7+j*4,54+j*4,2);
      box('#833337',x-15,y-7+j*4,30,3);
      box('#e79c58',x-14,y-7+j*4,2,3);
      box('#e79c58',x+12,y-7+j*4,2,3);
    }
  });

  function post(x,y,banner) {
    box('#101a28',x-7,y-5,14,7); box('#67707a',x-6,y-6,12,2);
    box('#201923',x-3,y-(banner?56:25),6,banner?50:20);
    box('#a24b31',x-2,y-(banner?56:25),2,banner?50:20);
    if (banner) {
      box('#db924c',x-9,y-52,20,2);
      poly('#7d162c',[x-7,y-50,x+9,y-50,x+9,y-20,x+1,y-26,x-7,y-20]);
      box('#f26134',x-6,y-50,2,27);
      poly('#ffb24b',[x+2,y-46,x+5,y-38,x+1,y-31,x-3,y-37,x,y-35]);
    }
    lamp(x,y-15);
  }
  for (y=3;y<h-2;y++) for (x=3;x<w-2;x++) if (road(x,y) && (x+2*y)%9===1) {
    var dx=road(x,y-1)&&road(x,y+1)?(road(x-1,y)?1:-1):0, dy=dx?0:road(x,y-1)?1:-1;
    if (tile(x+dx,y+dy)==='.') post(x*32+16+dx*24,y*32+18+dy*24,false);
  }
  post(72*32+13,28*32-3,true); post(79*32-14,28*32-3,true);
  post(72*32+13,31*32-5,false); post(79*32-14,31*32-5,false);
  tree(69*32+6,27*32+12,65,true); tree(68*32-4,33*32,54,false);
  return c;
};
X.air = function (v,g,lamps) {
  if (v.calmN || v.lowFx) return;
  var x=v.cam.x,y=v.cam.y,w=v.W/v.k,h=v.H/v.k,t=v.time;
  g.save();
  for (var i=0;i<lamps.length;i++) {
    var p=lamps[i];
    if (p[0]<x-12||p[0]>x+w+12||p[1]<y-12||p[1]>y+h+12) continue;
    g.globalAlpha=.13+.09*Math.sin(t*4+i);g.fillStyle='#ffb343';g.beginPath();g.arc(p[0],p[1],5,0,Math.PI*2);g.fill();
  }
  for (i=0;i<27;i++) {
    var f=t*(.4+i%4*.13)+i;
    g.fillStyle=i%3?'#fb6b47':'#ffc469'; g.globalAlpha=.46+Math.sin(f)*.28;
    g.fillRect(x+((i*73+f*17+x*.12)%(w+14))-7,y+((i*47+f*10+y*.13)%(h+14))-7+Math.sin(f*3)*3,1.8+Math.cos(f*5),1);
  }
  g.restore();
};

var look={
  ma_blade:['#708ca2','#c52d42',0,0], ma_veil:['#97a1da','#873da1',1,1], ma_song:['#49aaac','#df5476',3,2],
  ma_red:['#dd4932','#ff914f',0,3], ma_orb:['#ad495b','#fa7951',1,4], ma_flame:['#ee813a','#a31b35',2,3],
  ma_eye:['#91dedb','#28779e',1,5], ma_iron:['#a5a5ab','#bf3c43',2,6], ma_fang:['#e4b47a','#ce3630',3,0],
  ma_pike:['#7599b7','#bd3446',2,5], ma_rock:['#cca358','#5c7985',2,6], ma_axe:['#b89592','#cf3849',3,7],
  ma_gold:['#e7b963','#ae2e42',2,7]
};
X.lords.forEach(function (l,i) {
  var r=look[X.ranks[l.type][1]];
  look['ma_lord'+i]=[r[0],r[1],4+i%3,r[3]];
});
function warrior(g,r,pose,step) {
  var ink='#0b1020', light='#ffe6a5', cloth=r[0], silk=r[1], hat=r[2], w=r[3], high=hat>3,
    d=step?1:0, b=brush(g), box=b.box, poly=b.poly;
  g.scale(2,2);
  g.translate(16,30);
  if (pose==='die') { g.rotate(-.95); g.scale(.8,.48); }
  else if (pose==='hit') g.rotate(-.12);
  else if (pose==='atk') g.rotate(.1);
  g.translate(-16,-30);

  if (high) {
    poly(ink,[14,14,4,10,5,17,0,25,5,24,3,29,14,26,21,20]);
    poly(silk,[14,14,4,11,7,17,2,24-d*3,10,21,5,27,15,22]);
    box(light,5,13,2,4);
  }
  box(ink,9-d*2,24,6,7); box(ink,18+d*2,24,6,7-d);
  box('#657185',10-d*2,27,4,1); box('#657185',19+d*2,27-d,4,1);
  poly(ink,[8,13,20,13,25,19,22,21,25,28,15,26,6,28,9,21,5,20]);
  poly(cloth,[10,14,19,15,23,19,19,19,22,26,16,24,9,26,12,20,7,19]);
  poly('#262238',[12,15,17,18,20,15,17,21,20,26,10,26,15,20]);
  box(silk,10,19,11,3); box(light,16,19,3,2);
  poly(silk,[11,20,4,21,0,17+d*4,4,18,12,18]);
  box(ink,9,5,14,11); box(ink,8,8,16,5); box('#46324a',11,9,11,5);
  box('#f7bd80',14,10,8,3);box(ink,15,11,2,2);box(ink,20,11,2,2);
  box(high?'#ffdb64':'#ff6b41',15,11,1,1); box(high?'#ffdb64':'#ff6b41',20,11,1,1);
  box('#13162a',12,13,11,3); box(silk,10,14,11,2);
  if (hat===0 || hat===4) {
    poly(ink,[3,11,14,3,19,3,28,11]); poly(cloth,[5,10,14,4,19,4,25,10]);
    poly('#242238',[11,9,17,4,23,9]); box(light,6,9,19,1);
  } else if (hat===2 || hat===5) {
    box(cloth,10,5,12,4); box(light,12,4,8,1);
    poly(cloth,[8,5,10,9,10,15,7,16]); poly(light,[12,8,6,2,9,7,5,6,12,10,18,9,23,6,25,1,18,7]);
    box(silk,15,5,3,4);
  } else {
    box(ink,10,4,11,3);box(ink,12,1,6,4);box(cloth,11,4,8,2);
    poly(hat===3?'#c8c6ba':cloth,[12,5,6,9,3,19,10,13,10,9,19,6,21,10,23,9,20,5]);
    box(silk,14,7,8,2);
  }
  if (high) {
    box(light,12,2,9,2); box('#fc8a2c',15,0,3,5);
    for (var i=0;i<2;i++) {
      var x=i?20:4;
      box(ink,x,14,8,5); box('#d7954e',x,14,8,3); box(light,x+2,14,6,1); box(silk,x+2,17,5,2);
    }
  }
  if (pose==='atk' || pose==='cast') g.translate(1,-2);
  if (w===0 || w===2) {
    poly(ink,[18,23,31,6,31,14,20,24]);
    poly('#b9dfed',[20,22,30,9,29,14]); box(light,20,18,6,2);
    if (w===2) { box(ink,9,15,16,4); box(light,10,16,15,1); box('#c42e41',10,17,2,6); }
  } else if (w===1 || w===3) {
    poly(ink,[22,21,16,10,26,7,31,12]); poly(cloth,[22,19,17,10,26,8,30,12]);
    poly(light,[22,19,21,10,24,9,22,15,28,11]);
  } else {
    box(ink,24,7,3,23); box('#b77146',25,8,1,21);
    if (w===4) { b.dot('#85203c',26,9,5); b.dot('#ff9338',26,9,3); b.dot(light,25,8,2); }
    if (w===5) { poly('#c3dade',[22,10,26,0,28,9,25,12]); box(silk,23,10,5,3); }
    if (w===6) { box(ink,21,4,11,9); box(cloth,22,5,9,6); box(light,23,5,2,6); }
    if (w===7) { poly('#cfd6da',[22,9,31,2,29,9,31,14]); box(silk,23,8,5,3); }
  }
  box(ink,20,19,6,5); box('#ebb27a',21,20,4,2);
}

Object.keys(look).forEach(function (id) {
  var r=look[id], big=r[2]>3;
  if (DS.mon6) DS.mon6.MON6[id]={ g:'dusk', rim:big?'#ffc35b':'#fda37c', ra:big?1:.55, draw:function(g,p,d) { warrior(g,r,p,d); } };
  var rows=[
    big?'......oYoY......':'.......oo.......',
    big?'.....oYYYYo.....':'......oRRo......',
    '.....oooooo.....','....oCCCCCCo....','...oCCCCCCCCo...',
    '..oYYYYYYYYYYo..','....ooYoYoYo....','....ooRRRRoo....',
    '...oCCooooCCo...','...oCoCooCoCo...','...ooRRYRRRoo...',
    '...oRoCCCCoo....','..oRoCooooCo....','..ooCoo..ooCo...',
    '....oo....oo....','....ooo...ooo...'];
  for (var i=0;i<8;i++) {
    var y=4+i,x=r[3]<4?15-(i>>1):13;
    rows[y]=rows[y].slice(0,x)+(i===0?'Y':i>5?'R':'W')+rows[y].slice(x+1);
  }
  DS.SPR[id]={rows:rows,pal:{o:'#141122',C:r[0],R:r[1],Y:'#ffd47a',W:'#cae8f4'}};
});
})(DS.tenPeaks);







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var EN = DS.ENEMIES; if (!EN) return;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }



var K = 'knight_', D = 'dusk_', C = 'echo_', L = 'lost_', S = 'star_', X = 'stem_';
var SCN = {

  2: { boar: ['그늘 멧돼지', X + 'd_boar'] },

  3: { salamander: ['용암 도마뱀', L + 'salamander'], goblin: ['하얀 막내 기사', K + 'soldier'] },

  4: { orc: ['별 구름지기', S + 'stormcaller'] },

  5: { orc: ['그늘 투사', D + 'demon'], rockOrc: ['그늘 돌팔매', X + 'd_rock'] },

  6: { goblin: ['하얀 막내 기사', K + 'soldier'], gobArcher: ['하얀 쇠뇌병', K + 'archer'], gobShaman: ['꿀물 사제', K + 'darkPriest'], gobRider: ['하얀 말기사', K + 'darkKnight'] },

  7: { skeleton: ['흙인형 칼잡이', X + 'clay_sword'], skelGuard: ['흙인형 방패', X + 'clay_shield'] },

  8: { lizard: ['노 젓는 기사', K + 'orc'], stormcaller: ['그늘 물술사', D + 'darkMage'] },

  9: { golem: ['꼬마 장승', X + 'jangseung'], lizard: ['섬지기 흙인형', L + 'lizard'], harpy: ['섬지기 솟대', X + 'sotdae'], crab: ['섬지기 꽃게', L + 'crab'] },

  10: { lizard: ['젖은 창병', X + 'w_pike'], harpy: ['젖은 솟대', X + 'w_bird'], skelArcher: ['젖은 활잡이', X + 'w_bow'], stormcaller: ['젖은 구름', X + 'w_cloud'], spring: ['젖은 샘지기', X + 'w_jar'] },

  11: { scorpion: ['새끼 전갈', L + 'scorpion'], mummy: ['모래 전갈', X + 'scorp_sand'], skelArcher: ['독침 전갈', X + 'scorp_red'] },

  12: { scorpion: ['그늘 전갈', X + 'd_scorp'], mummy: ['그늘 거머리', D + 'leech'], skelArcher: ['그늘 활잡이', D + 'gobArcher'], sandworm: ['그늘 지렁이', X + 'd_worm'] },

  13: { mummy: ['잠든 문지기', X + 'napgate'], skeleton: ['잠든 병사', X + 'nap'], mistFake: ['잠꼬대', C + 'mistFake'] },

  14: { ghost: ['꺼진 가로등', S + 'frostWisp_dim'], skeleton: ['진흙 그늘', X + 'm_man'], darkPriest: ['진흙 술사', X + 'm_mage'], toad: ['진흙 덩이', X + 'm_toad'] },

  15: { darkPriest: ['그늘 북잡이', D + 'gobShaman'], banshee: ['그늘 울음', X + 'd_song'], mistFake: ['그늘 웃음', X + 'd_smile'] },

  16: { darkKnight: ['다리지기 말잡이', X + 'ride'], archer: ['다리지기 활잡이', X + 'bow'], soldier: ['다리지기 문지기', X + 'gate'] },

  17: { shade: ['묻는 이웃', X + 'neighbor'], harpy: ['그늘 까마귀', X + 'crow'], frostWisp: ['꺼진 등불', S + 'frostWisp_dim'] },

  19: { demon: ['하얀 말기사', K + 'darkKnight'], lizard: ['하얀 기사', K + 'soldier'] },

  21: { iceGolem: ['때밀이 눈사람', X + 'snowman'], imp: ['종이학', X + 'crane'], darkPriest: ['꿈꾸는 손님', X + 'bather'] },

  22: { magma: ['불붙은 석탄', X + 'coal'], demon: ['석탄 덩치', X + 'coal_big'], cultist: ['불티 석탄', X + 'coal_spit'] },

  23: { boomer: ['콩고물 떡', X + 'tteok'], demon: ['덩치 파리', X + 'fly_big'], gargoyle: ['시장 파리', X + 'fly'], imp: ['새끼 파리', X + 'fly_s'] },

  24: { darkKnight: ['그늘 말잡이', D + 'gobRider'], archer: ['그늘 활잡이', D + 'gobArcher'] },

  25: { boneCaller: ['끊긴 지휘자', C + 'boneCaller'], darkPriest: ['끊긴 간호사', C + 'darkPriest'], demon: ['끊긴 환자', C + 'mummy'], skeleton: ['끊긴 보호자', C + 'skeleton'] },

  26: { sandworm: ['그늘 지렁이', X + 'd_worm'], mummy: ['끊긴 장꾼', C + 'mummy'] },

  27: { demon: ['재투성이 기사', X + 'a_knight'], darkPriest: ['재투성이 사제', X + 'a_priest'], emberSeer: ['재투성이 불티꾼', X + 'a_seer'] },

  28: { iceGolem: ['언 그늘 투사', X + 'i_demon'], ghost: ['언 그늘 자객', X + 'i_shade'], iceThorn: ['언 그늘 왕방울', X + 'i_drop'], frostWisp: ['언 그늘 박쥐', X + 'i_bat'] },

  29: { magma: ['해 부스러기', X + 'sunbit'], ashGiant: ['그늘 거인', X + 'd_giant'] },

  30: { iceGolem: ['그늘 왕방울', D + 'bigSlime'], lizard: ['그늘 창병', X + 'd_pike'], darkKnight: ['그늘 말잡이', D + 'gobRider'], ghost: ['그늘 방울', D + 'slime'] },

  31: { harpy: ['그늘 까마귀', X + 'crow'], ghost: ['그늘 박쥐', D + 'imp'] },

  32: { ghost: ['그늘 자객', D + 'shade'], emberSeer: ['그늘 불티꾼', X + 'd_spark'] }
};
var ZONE = {
  windy:  { skelArcher: ['하얀 쇠뇌병', K + 'archer'] },
  stone:  { skeleton: ['흙인형 칼잡이', X + 'clay_sword'], skelGuard: ['흙인형 방패', X + 'clay_shield'], skelArcher: ['하얀 쇠뇌병', K + 'archer'], boneCaller: ['그늘 북잡이', D + 'gobShaman'], iceGolem: ['산길 장승', X + 'jangseung'] },
  coast:  { skeleton: ['젖은 병사', X + 'w_man'], skelArcher: ['젖은 활잡이', X + 'w_bow'], skelGuard: ['젖은 방패', X + 'w_shield'] },
  isle:   { golem: ['꼬마 장승', X + 'jangseung'], lizard: ['섬지기 흙인형', L + 'lizard'], harpy: ['섬지기 솟대', X + 'sotdae'], crab: ['섬지기 꽃게', L + 'crab'], skelArcher: ['젖은 활잡이', X + 'w_bow'] },
  desert: { skeleton: ['잠든 병사', X + 'nap'], skelArcher: ['독침 전갈', X + 'scorp_red'], skelGuard: ['끊긴 방패', C + 'skelGuard'] },
  mire:   { skeleton: ['묻는 이웃', X + 'neighbor'], skelArcher: ['다리지기 활잡이', X + 'bow'], darkKnight: ['다리지기 말잡이', X + 'ride'], darkPriest: ['진흙 술사', X + 'm_mage'], toad: ['진흙 덩이', X + 'm_toad'] },
  spire:  { cultist: ['화덕 사제', K + 'cultist'] },
  ash:    { darkKnight: ['그늘 말잡이', D + 'gobRider'], darkPriest: ['끊긴 간호사', C + 'darkPriest'], iceGolem: ['때밀이 눈사람', X + 'snowman'], boomer: ['콩고물 떡', X + 'tteok'], magma: ['불붙은 석탄', X + 'coal'], cultist: ['불티 석탄', X + 'coal_spit'] },
  end:    { darkKnight: ['재투성이 기사', X + 'a_knight'], cultist: ['재투성이 사제', X + 'a_priest'], emberSeer: ['재투성이 불티꾼', X + 'a_seer'], iceGolem: ['언 그늘 투사', X + 'i_demon'], iceThorn: ['언 그늘 왕방울', X + 'i_drop'], frostWisp: ['언 그늘 박쥐', X + 'i_bat'], golem: ['언 장승', X + 'jangseung_ice'], magma: ['해 부스러기', X + 'sunbit'], ashGiant: ['그늘 거인', X + 'd_giant'] },
  beyond: { darkKnight: ['그늘 말잡이', D + 'gobRider'], golem: ['언 장승', X + 'jangseung_ice'], ashGiant: ['그늘 거인', X + 'd_giant'] },
  starfall: DS.tenPeaks.ranks
};
function has6(s) { return !!(DS.mon6 && DS.mon6.MON6[s]); }
function pick(type, tab) {
  var E = EN[type], w = tab && own(tab, type) ? tab[type] : null; if (!E) return { n: '', s: '', i: '', alt: false };
  return { n: w ? w[0] : E.name, s: w && has6(w[1]) ? w[1] : E.sprite, i: E.info || '', alt: !!w };
}

function tabOf(at) {
  if (at == null) { var G = DS.G; if (!G || !G.sim) return null; if (G.scn) at = G.scn; else if (G.stand || !G.zone) return null; else at = G.zone.id; }
  if (typeof at === 'string') return ZONE[at] || null;
  return at && !at.pit && !at.stand && own(SCN, at.id) ? SCN[at.id] : null;
}
DS.foeLook = function (type, at) { return pick(type, tabOf(at)); };
DS.STEM = { scn: SCN, zone: ZONE };

DS.foeName = function (nm, type, at) { var E = EN[type], w = pick(type, tabOf(at)); nm = String(nm || ''); return E && w.alt && nm.indexOf(E.name) >= 0 ? nm.replace(E.name, w.n) : nm; };
function dress(u, at) {
  if (!u || u.side !== 'enemy' || u.role === 'boss' || !own(EN, u.type) || u.st6) return u;
  var t = tabOf(at); if (!t || !own(t, u.type)) return u;
  var w = pick(u.type, t); u.name = DS.foeName(u.name, u.type, at); if (u.sprite === EN[u.type].sprite) u.sprite = w.s;
  return u;
}
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s) {
  var r = bs0.apply(this, arguments); if (!r || !s || !tabOf(s)) return r;
  (r.units || []).forEach(function (u) { dress(u, s); });
  var mk0 = r.mk; if (mk0) r.mk = function () { return dress(mk0.apply(this, arguments), s); };
  return r;
};
var fs0 = DS.fieldSpec;
if (fs0) DS.fieldSpec = function (type, L0, o) { var u = fs0.apply(this, arguments); if (o && typeof o.zone === 'string') dress(u,o.zone); return o && o.zone === 'starfall' ? DS.tenPeaks.station(u,o) : u; };

if (DS.SPR) [SCN, ZONE].forEach(function (T) { for (var k in T) for (var t in T[k]) if (EN[t] && /^stem_/.test(T[k][t][1]) && DS.SPR[EN[t].sprite]) DS.SPR[T[k][t][1]] = DS.SPR[EN[t].sprite]; });



var GO = {
  1:  { go: '만석의 어깨에서 어스름을 떼자', who: '강물에서 떨어진 까만 방울들이다. 병사처럼 일어나 길을 막는다.' },
  2:  { go: '늑대가 문 등불을 지키자', who: '늑대 어깨에서 흘러내린 어스름이다. 등불을 핥아 끄려 한다.' },
  3:  { go: '못 멈추는 거인의 발을 세우자', who: '성심기사단이 고리를 노려 거인의 발목을 쏜다. 용암 발자국에서는 도마뱀이 기어 나온다.' },
  4:  { go: '끊긴 다리로 가는 말을 세우자', who: '별지기의 빨간 눈들이 다리를 지킨다. 삿갓의 어깨에는 어스름이 앉았다.' },
  5:  { go: '거인의 귀에서 어스름을 털자', who: '귀에서 흘러나온 어스름이 우리 목소리를 덮는다. 별 연은 지켜보는 꿈돌이의 눈이다.' },
  6:  { go: '까치에게서 고리 다섯을 되찾자', who: '성심기사단도 고리를 쫓아 문마다 뛰어든다. 까치의 등짐에는 어스름이 앉았다.' },
  7:  { go: '두 머리의 싸움을 말리자', who: '사당을 지키는 흙인형들이다. 재판이 안 끝났다고 아무도 안 내보낸다.' },
  8:  { go: '선장의 손을 배 키에서 풀자', who: '고리를 싣고 달아나던 하얀 기사 몇이 돌아왔다. 그새 어스름은 배 키를 홱홱 꺾는다.' },
  9:  { go: '장승을 말려 섬을 살리자', who: '섬을 지키던 것들이다. 맏이 장승처럼 우리를 파도로 안다.' },
  10: { go: '달못 아씨의 어스름을 걷자', who: '못에서 일어선 젖은 것들이다. 아씨처럼 아무도 밀어 올려 주지 않았다.' },
  11: { go: '전갈의 눈에서 어스름을 떼자', who: '여왕의 새끼 전갈들이다. 우리가 등의 아이를 뺏으려는 줄 안다.' },
  12: { go: '사자가 댐을 도로 물게 하자', who: '갈라진 댐에서 새어 나온 어스름이다. 둑 밑에서 기어 올라와 사자를 가린다.' },
  13: { go: '임금님을 하룻밤 재우자', who: '모래에서 눈 감고 일어난 병사들이다. 재우려는 자는 다 내쫓으라고 들었다.' },
  14: { go: '진흙이에게서 어스름을 떼자', who: '진흙 속에서 따라 일어선 어스름이다. 보리가 하필 맡아 둔 빈자리를 짚었다.' },
  15: { go: '꿈돌이가 막은 문까지 가자', who: '탑 벽에서 쏟아진 어스름이다. 꿈돌이는 그 문을 보면 슬퍼진다고 한다.' },
  16: { go: '보라매를 지나 다리로 가자', who: '저쪽 전민동의 다리지기들이다. 어스름 묻은 사람은 아무도 못 건너게 한다.' },
  17: { go: '집에 가는 문이 열릴 때까지 막자', who: '까만 눈의 이웃들은 묻기만 한다. 어스름이 새 떼처럼 날아와 그 등을 떠민다.' },
  18: { go: '씨름을 이기고 뒷문을 지나자', who: '씨름판이 섰다는 소리에 골목의 어스름들이 몰려나왔다.' },
  19: { go: '막차를 시계탑으로 출발시키자', who: '금실이 보낸 기사들이다. 고리만 두고 가면 표값은 돌려준단다.' },
  20: { go: '열두 번째 종을 막자', who: '종지기의 어깨에 앉은 어스름과, 금실의 마지막 말기사들이다.' },
  21: { go: '잠 못 잔 아씨를 재우자', who: '아씨가 붙든 천 명의 꿈이다. 깨우러 온 사람을 웃으며 막는다.' },
  22: { go: '기관차에서 대장장이의 손을 떼자', who: '불씨를 보고 기관차 화덕에서 뛰어내린 석탄들이다. 다시 달리고 싶어 한다.' },
  23: { go: '등잔을 덮은 왕파리를 쫓자', who: '왕파리네 식구들이다. 시장에 하나 남은 따뜻한 데라 안 비킨다.' },
  24: { go: '맏형을 세우고 등불을 나눠 들자', who: '왕의 어스름이다. 백 층 하늘길을 뒤에서부터 삼키며 쫓아온다.' },
  25: { go: '소리 가방이 터지기 전에 받자', say: '소리를 빼앗긴 사람들이 가방으로 몰려든다', who: '소리를 빼앗긴 사람들이다. 노래도 박수도 가방에 있어서 찾으러 왔다.' },
  26: { go: '뼈용의 눈에서 어스름을 걷자', who: '모래에 묻혔던 이웃들이다. 어스름을 얹고 일어나 용과 함께 마을을 지킨다.' },
  27: { go: '길을 태우는 화덕을 끄자', who: '제 이름을 태우고 못 돌아온 기사들과, 길을 먹는 불개들이다.' },
  28: { go: '용이 얼음을 놓게 하자', who: '얼음 속에 얼어 있던 어스름이다. 해병의 고함에 얼음이 갈라져 용과 함께 깼다.' },
  29: { go: '용의 입을 벌려 해를 꺼내자', who: '해를 핥으러 모인 불개들이 도둑을 쫓는다. 해에서는 부스러기가 떨어진다.' },
  30: { go: '수문지기의 문짝을 맞추자', who: '강물에 떠내려온 어스름들이다. 첫날의 까만 방울이 이만큼 자랐다.' },
  31: { go: '종을 칠 수 있게 길을 열자', who: '왕이 보낸 까만 날개들이다. 종을 치면 다 올까 봐 창으로 들이친다.' },
  32: { go: '묶인 김철수를 풀어 주자', who: '왕이 남겨 둔 마지막 어스름이다. 이번에는 우리도 다 왔다.' }
};
function named(t, sv) { return t && DS.founderText ? DS.founderText(t, sv) : t || ''; }
function goOf(s) { return s && !s.pit && !s.stand && !(s.gen && s.boss === 'herald') && own(GO, s.id) && DS.SCENARIOS && s.id <= DS.SCENARIOS.length ? GO[s.id] : null; }
DS.stemGo = function (s, sv) { var g = goOf(s); return g ? named(g.go, sv) : ''; };
DS.stemSay = function (s, sv) { var g = goOf(s); return g ? named(g.say || g.go, sv) : ''; };
DS.stemWho = function (s, sv) { var g = goOf(s); return g ? named(g.who, sv) : ''; };
DS.STEM.go = GO;


function at(list, sv) {      // [[이 화까지 깼으면, 글], …] 가운데 맨 뒤의 것
  var c = (sv && sv.cleared) || {}, t = ''; if (!list) return '';
  list.forEach(function (q) { if (!q[0] || c[q[0]]) t = q[1]; }); return named(t, sv);
}
var KIN = {
  dusk:   [[0, '혼자 오래 버티는 어깨에 앉았다가 떨어져 나온 어스름 조각이다.'], [20, '왕을 따라다니는 어스름이다. 꺼진 별을 다시 켜지 못하게 막는다.'], [32, '한 뼘 열린 문으로 밤마다 조금씩 나온다. 당번이 돌려보낸다.']],
  echo:   [[0, '별이 꺼져 멈춘 사람의 떨어져 나온 모습이다. 하던 일을 자꾸 되풀이한다.'], [26, '별을 켜자 주인은 깨어났다. 아직 저를 못 찾은 모습만 남아 떠돈다.']],
  knight: [[0, '고리를 모으는 성심기사단이다. 누가 시켰는지는 저희도 모른다.'], [12, '금실이 보낸 성심기사단이다. 고리로 열 세계를 하나로 뭉치려 한다.'], [20, '시계탑이 무너진 날 흩어진 성심기사단이다. 돌아갈 길을 잃었다.'], [27, '금실이 이름을 부르며 찾아다닌다. 하나씩 집에 돌아오는 중이다.']],
  lost:   [[0, '다른 대전에서 조각나 떨어졌다. 제 동네를 지키던 버릇으로 낯선 이를 막는다.'], [30, '제 별은 켜졌는데 아직 못 돌아간 것들이다. 길을 물어도 덤비기부터 한다.']],
  star:   [[0, '꿈돌이네가 떨어진 사람을 세라고 띄웠다. 세는 것을 막으면 덤빈다.'], [31, '꿈돌이가 셋을 센 줄 아직 모르는 별들이다. 여전히 둘까지만 센다.']]
};
DS.stemKin = function (type, sv) { var E = EN[type], m = E && /^(dusk|echo|knight|lost|star)_/.exec(E.sprite || ''); if (!E) return ''; return at(KIN[m ? m[1] : /^그늘|^이름 없는/.test(E.name) ? 'dusk' : /^끊긴/.test(E.name) ? 'echo' : /^별|별똥/.test(E.name) ? 'star' : /기사$|사제$|쇠뇌병|반죽|화덕|빵/.test(E.name) ? 'knight' : 'lost'], sv); };

DS.stemOther = function (type, sv) {
  var out = [], seen = {}, base = (EN[type] || {}).name; seen[base] = 1;
  function add(w) { if (w && !seen[w[0]]) { seen[w[0]] = 1; out.push(w[0]); } }
  for (var k in SCN) if (sv && sv.cleared && sv.cleared[k] && own(SCN[k], type)) add(SCN[k][type]);
  for (var z in ZONE) if (sv && sv.visited && sv.visited[z] && own(ZONE[z], type)) add(ZONE[z][type]);
  return out;
};
var FIELD = {
  dawn: [[0, '강이 하늘로 솟는다. 까만 방울이 떨어져 일어선다.'], [1, '강은 내려왔다. 떨어진 방울들이 아직 돌아다닌다.'], [2, '늑대골에 등불이 켜졌다. 까만 늑대는 그 불을 피한다.'], [20, '별이 다 꺼졌다. 강가의 그늘이 짙어졌다.'], [30, '만석네 별이 켜졌다. 강 건너에서 쿵덕 소리가 난다.'], [32, '문에서 나온 어스름이 밤마다 여기까지 걸어온다.']],
  windy: [[0, '쿵. 산을 진 거인이 걸어온다. 기사들이 그 뒤를 쫓는다.'], [3, '발자국마다 물이 고였다. 빨간 눈이 하늘에서 센다.'], [4, '다리 끝에서 삿갓이 손님을 부른다.'], [20, '별이 다 꺼졌다. 삿갓도 억쇠도 쓸려 갔다.'], [24, '하늘길이 켜졌다. 삿갓이 이름을 하나씩 찾는다.'], [32, '의자 두 개에 사람이 앉아 있다. 하나는 발이 안 닿는다.']],
  stone: [[0, '산이 한쪽 발을 들었다. 흙인형들이 놀라 뛰어나왔다.'], [5, '산은 도로 앉았다. 고리를 쫓는 흰 갑옷이 보인다.'], [7, '까만 문 안에 누가 서 있다. 갱도에서도 찬바람이 온다.'], [27, '삐뚠 볏의 산이 도로 잠들었다. 아직이란다.'], [32, '산이 한 번 울었다. 그 뒤로 해가 제때 뜬다.']],
  coast: [[0, '호수가 하늘에 떴다. 하얀 돛이 고리를 싣고 달아난다.'], [8, '통통배가 떠난 자리에 물길이 났다. 기사들이 아직 찾는다.'], [10, '달이 도로 떴다. 젖은 것들이 달빛 밑에 모인다.'], [28, '언 바다가 풀렸다. 물길이 섬까지 이어진다.'], [32, '밥그릇 열 개가 다 찼다. 대답 소리가 호수를 건넌다.']],
  isle: [[0, '섬이 가라앉는다. 지키던 것들이 다 파도로 안다.'], [9, '장승 천 개가 허리를 폈다. 맏이가 옆을 보며 웃는다.'], [28, '화분에 꽃이 피었다. 장승들이 번호를 센다.']],
  desert: [[0, '터지다 만 불이 꽃잎처럼 서 있다. 소리도 멈췄다.'], [11, '할아버지가 남아서 이웃을 업는다. 전갈이 길을 튼다.'], [13, '밤이 왔다. 온 나라가 박자를 맞춰 코를 곤다.'], [26, '할아버지네 별이 켜졌다. 모래에 꽃잎 같은 불티가 있다.'], [32, '국자를 든 불침번이 지나간다.']],
  mire: [[0, '시계가 모두 열두 시 십 분이다. 다들 하늘을 본다.'], [15, '까만 눈들이 돌아다니며 묻는다. 온다고 한 사람?'], [17, '보라매가 이름을 하나씩 부른다. 까만 눈이 깜빡인다.'], [28, '맹주의 동네다. 불은 아직 꺼져 있다.'], [32, '벽시계가 다시 간다. 그래도 어스름은 밤마다 온다.']],
  spire: [[0, '역 위에 역이 열 층이다. 하얀 빵 냄새가 난다.'], [19, '막차가 떠났다. 시계탑이 하나씩 세고 있다.'], [20, '시계는 열두 시다. 부서진 고리가 밟힌다.'], [24, '꼭대기에 닦아 놓은 자리가 하나 있다.'], [32, '수저 세 벌이 딱 맞는 상이 길가에 있다.']],
  ash: [[0, '꺼진 별마다 사람들이 멈춰 있다. 왕의 어스름이 지킨다.'], [21, '별 하나가 켜졌다. 어디선가 김이 오른다.'], [23, '켠 별이 셋이다. 시래기 냄새가 여기까지 온다.'], [26, '켠 별이 여섯이다. 어스름이 길가로 밀려났다.'], [32, '열 별이 다 켜졌다. 못 돌아간 것들만 남았다.']],
  end: [[0, '산들이 도망쳐 온다. 길이 타고 있다.'], [27, '길가에 화덕 불이 하나 켜졌다. 온이가 지킨다.'], [29, '해가 도로 떴다. 한빛탑이 조금 기울었다.'], [30, '켠 별이 열이다. 종만 치면 된다.'], [32, '문은 한 뼘 열려 있다. 오늘 당번이 손을 흔든다.']],
  beyond: [[0, '한빛탑에서 밀려난 어스름이 눈 속에 모였다.'], [32, '문에서 돌려보낸 어스름이 이 고개를 넘어간다.']],
  starfall: [[0, '천마신교의 땅. 열 마존이 산길을 지킨다.'], [32, '산문을 넘어 구름 위를 걷는다. 천마의 발소리가 가깝다.']]
};
DS.stemZone = function (id, sv) { return at(own(FIELD, id) ? FIELD[id] : null, sv); };
DS.STEM.field = FIELD; DS.STEM.kin = KIN;
if (DS.spriteFlush) DS.spriteFlush();



var TURN = [/위아래가 뒤집혔다/, /^맨 위 문 앞에/], ds0 = DS.dramaStage;
if (ds0) DS.dramaStage = function (lines) {
  var st = ds0.apply(this, arguments), txt, a, b; if (!st || !st.onLine || !st.bg || !lines) return st;
  txt = lines.map(function (l) { return String(l && typeof l === 'object' ? l.t || '' : l || ''); });
  a = txt.findIndex(function (t) { return TURN[0].test(t); }); if (a < 0) return st;
  b = txt.findIndex(function (t, i) { return i > a && TURN[1].test(t); }); if (b < 0) b = a + 6;
  var line0 = st.onLine, v = st.bg.querySelector('.dr-view'), was = 0;
  st.onLine = function (i, l, k, o, back) {
    var r = line0.apply(this, arguments), now = i < a ? 0 : i < b ? 180 : 360, still = back || (DS.G && DS.G.quiet) || (DS.ui && DS.ui.calm && DS.ui.calm());
    if (v && now !== was) { v.style.transition = still || now < was ? 'none' : ''; v.classList.add('dr-turn'); v.style.setProperty('--turn', now + 'deg'); was = now; }
    return r;
  };
  return st;
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.artTools, H = DS.artHumanTools, W = DS.WI;
if (!T || !H || !W) return;
var part = T.part, dot = T.dot, curve = T.curve, line = T.line, ink = '#241c2d', gold = '#f2c563';
var profiles = Object.create(null);
function profile(id) {
  if (profiles[id]) return profiles[id];
  if (!Object.prototype.hasOwnProperty.call(W,id)) return null;

  var w=W[id], L=w.look || {}, hash=31, i;
  for (i=0;i<id.length;i++) hash=(hash*33+id.charCodeAt(i))>>>0;
  var size=DS.wiBodyOf ? DS.wiBodyOf('x#wi='+id) : 1;
  return (profiles[id]={ id:id, cls:w.cls, bit:hash%3, reach:(hash%13-6)*.22,
    lift:(hash%19-9)*.16, tilt:(hash%23-11)*.008, span:3.1*size+(hash%17)*.089,
    offset:(hash%41)*.071, locks:L.sx==='f' && L.hair && !L.beard,
    style: w.cls==='inf'||w.cls==='pike'||w.cls==='cav' ? 'scale' :
      w.cls==='arc'||w.cls==='fly' ? 'feather' : w.cls==='mag'||w.cls==='mon'||w.cls==='sha' ? 'silk' : 'sash' });
}

function ready(v,t,view) {
  var sim=view.sim, u=v.u;
  if (!u || !sim || !sim.units || !u.rng || u.dead || u.busy>0 || sim.result) return false;
  var cost=sim.atkCost ? sim.atkCost(u) : 40;
  if (u.gauge<cost-5) return false;
  if (v.actCheck<=t && t-v.actCheck<.16) return v.actNear;
  v.actCheck=t;
  for (var i=0;i<sim.units.length;i++) {
    var f=sim.units[i];
    if (!f || f.dead || f.side===u.side || f.side==='neutral') continue;
    var d=Math.abs(f.x-u.x)+Math.abs(f.y-u.y);
    if (d>=u.rng[0] && d<=u.rng[1]+1) return (v.actNear=true);
  }
  return (v.actNear=false);
}
DS.heroActName = function(name,v,t,pose,step,view) {
  if (DS.ART!=='new' || typeof name!=='string' || name.indexOf('wi=')<0 || !v || !view) return name;
  if (v.actBase!==name) {
    var m=/(?:#|,)wi=([^,]+)/.exec(name);
    v.actBase=name; v.actHero=m && profile(m[1]);
  }
  var p=v.actHero, a='still', r=v.react;
  if (!p) return name;
  if (view.calmN || view.lite || view.lowFx) return name.indexOf('wa=1')>=0 ? name+',act=still' : name;
  if (r && r.at<=t && t-r.at<.23 && (r.kind==='block'||r.kind==='break'||r.kind==='crit')) a=r.kind;
  else if (pose==='hit') a='hurt';
  else if (DS.ultMotion && view.scenes && view.scenes.length && (a=DS.ultMotion.hand(view,v))) return name+',act='+a;
  else if (v.lunge) a=v.lunge.t<.24?'draw':v.lunge.t<.7?'strike':'trail';
  else if (pose==='cast' && v.cast) a=v.cast.t<.33?'chant':'spell';
  else if (step) a=step===1?'stride':'pass';
  else if (ready(v,t,view)) a='aim';
  else {

    var q=((t+p.offset)%p.span)/p.span;
    a=q<.045?'blink':q<.12?'lift':q<.23?'hold':q<.31?'lower':q<.56?'rest':q<.8?'wind':'rest';
  }
  return name+',act='+a;
};

var grips={
  inf:[[47,38,-.24],[46,44,.29],[43,39,-.15]],
  pike:[[46,44,.23],[48,46,-.02],[43,45,.29]],
  cav:[[46,45,.21],[49,44,.11],[45,42,-.08]],
  fly:[[46,40,.22],[48,43,-.05],[44,46,.3]],
  mar:[[47,46,.26],[47,43,.12],[44,45,-.03]],
  arc:[[48,41,-.2],[45,44,.28],[47,44,.18]],
  cle:[[40,37,-.28],[45,40,.28],[42,36,.14]],
  mon:[[46,39,.21],[44,41,-.07],[45,37,.07]],
  mag:[[46,39,-.1],[48,44,.19],[45,42,.24]],
  sha:[[43,42,.29],[46,40,-.12],[48,41,.18]]
};
var draw={inf:[46,34,-.91],pike:[41,43,-.66],cav:[45,39,-.86],fly:[46,37,-.79],
  mar:[45,38,-.81],arc:[48,38,-.10],cle:[39,41,-.4],mon:[44,37,-.79],mag:[44,37,-.88],sha:[43,40,-.77]};
DS.heroActSpec=function(S,a) {
  var p=profile(S.wi);
  if (!p || S.age==='child') return null;
  var A={code:a, p:p, turn:0, lean:0, nod:0, eye:1, look:0, wind:0, hair:0};
  if (a==='still') return A;
  var g=(grips[p.cls] || grips.inf)[p.bit], q=a==='hold'?1:a==='lift'? .52:a==='lower'? .42:0;
  var guard=p.cls==='pike'||p.cls==='cav'||p.cls==='fly', caster=p.style==='silk';
  var pose, move=a==='stride'||a==='pass';
  if (q) {
    pose=[44.5+(g[0]-44.5+p.reach)*q,47.5+(g[1]-47.5+p.lift)*q,(g[2]+p.tilt)*q];
    A.lean=(caster?-.053:.046)*q; A.nod=(p.bit===0?-.15:.105)*q+p.tilt*q;
    A.look=(p.bit===2?-.9:.45)*q; A.eye=1-q*(caster? .29:.16);
    A.wind=a==='lower'?1:a==='hold'? .48:-.38; A.hair=a==='lift'? .8:-.55;
  } else if (a==='wind'||a==='rest'||a==='blink') {
    var up=a==='wind';
    pose=[44.5+p.reach,46.5+p.lift+(up?-.85:.6),p.tilt+(up? .048:-.028)];
    A.nod=(up?-.042:.032)+p.tilt*.5;
    A.wind=up? .69:.04; A.hair=up? .37:-.07;
    if (a==='blink') A.mood='cast';
  } else if (move) {
    var front=a==='stride';
    pose=[front?47:42,front?44:47,front? .16:-.07]; A.lean=.068; A.nod=front?-.083:-.036;
    A.wind=front?1.24:.7; A.hair=front? .65:1.2;
  } else if (a==='draw'||a==='aim') {
    pose=(draw[p.cls]||draw.inf).slice();
    if (a==='aim') pose[2]=guard? .24:p.cls==='inf'?-.19:.08;
    A.lean=a==='draw'?-.18:-.042; A.nod=.085; A.wind=-.45; A.hair=-.48; A.eye=.69; A.look=.6;
    A.mood='focus';
  } else if (a==='strike'||a==='trail') {
    var peak=a==='strike';
    pose=peak?[p.cls==='cle'?53:49,guard?41:40,guard?-.13:.06]:[47,46,guard? .49:.72];
    A.lean=peak? .036:.054; A.nod=peak?-.075:.02; A.eye=peak? .77:.87;
    A.wind=peak? .65:1.48; A.hair=peak?1.35:.42;
  } else if (a==='chant'||a==='spell') {
    var release=a==='spell';
    pose=release?[46,34,.23]:[42,42,-.06];
    A.lean=release? .05:-.054; A.nod=release?-.086:.14;
    A.wind=release?1.12:-.26; A.hair=release? .8:-.35;
    if (release) { A.mood='focus'; A.look=.45; A.eye=.81; }
  } else if (a==='block') {
    pose=[46,35,.7]; A.lean=.085; A.nod=.12; A.mood='focus'; A.eye=.66; A.wind=.9; A.hair=-.7;
  } else if (a==='break') {
    pose=[42,51,1.34]; A.nod=.19; A.wind=-.68; A.hair=-.85;
  } else if (a==='crit'||a==='hurt') {
    pose=a==='crit'?[38,36,-.22]:[43,45,.08]; A.nod=-.08; A.wind=-.76; A.hair=-1;
  } else return null;
  A.hand=[pose[0],pose[1]]; A.turn=pose[2];
  if (q) {

    if (p.id==='sejong') {
      A.hand=[44-q*2,47-6*q]; A.turn=-.27*q; A.nod=.18*q; A.look=-.55*q;
      A.page=S.wa ? a : '';
    } else if (p.id==='zhugeliang') {
      A.hand=[46,44-q*4]; A.turn=a==='lift'?-.24:a==='hold'? .32:-.14;
      A.nod=-q*.1; A.wind=1.1*q;
    } else if (p.id==='kimyusin') {
      A.hand=[45+q*1.6,47-6*q]; A.turn=-.23*q; A.look=.7*q; A.nod=-.11*q;
    } else if (p.id==='jeanne') {
      A.hand=[46,47-9*q]; A.turn=-.3*q; A.nod=.12*q; if(a==='hold') A.mood='cast';
    } else if (p.id==='musashi') {
      A.hand=[45,46-5*q]; A.turn=.57*q; A.eye=.72; A.lean=.06*q;
    } else if (p.id==='gwanggaeto') {
      A.hand=[46,46-q*2]; A.turn=.13*q; A.lean=-.055*q; A.nod=.15*q; A.wind=.97*q;
    } else if (p.id==='yisunsin') {
      A.hand=[45+q*4,46-q*4]; A.turn=.19*q; A.lean=.055*q; A.nod=-.18*q;
    } else if (p.id==='davinci') {
      A.hand=[46,47-4*q]; A.turn=.23*q; A.nod=-.19*q; A.look=-.72*q;
    }
  }
  if (p.id==='guanyu') {

    A.own=true; A.beard=true;
    if (q || a==='blink' || a==='wind' || a==='rest') {
      A.hand=[46.5,45.7]; A.turn=-.06; A.lean=0; A.nod=q*.095;
      if (q) A.free=a==='lift'?[32,37]:a==='hold'?[35,44]:[32,50];
    }

    if (a==='aim') { A.turn=.22; A.hand=[43,44]; A.pole=[.07,.85]; }
    if (a==='strike') { A.turn=-.65; A.hand=[41,45]; A.pole=[1.25,.46]; }
    if (a==='trail') { A.turn=.23; A.hand=[43,46]; A.pole=[.07,.71]; }
    if (a==='draw') { A.turn=-1.07; A.hand=[46,44]; }
  }
  if (p.id==='jumong') {
    A.own=true; A.bow=true;
    var pull=a==='draw'||a==='aim'||a==='chant', loose=a==='strike'||a==='spell';
    A.hand=pull?[50,34]:loose?[51,35]:[43+q*3,44-q*5];
    A.angle=pull||loose?0:a==='trail'? .24:.96-.68*q;
    A.tension=pull?16:loose?2.2:4+q*3;
    A.release=loose||a==='trail';
    if (pull || loose) {
      A.free=pull?[A.hand[0]-A.tension,34]:[24.6,34.2];
      A.lean=pull?(a==='draw'?-.12:0):a==='strike'?-.12:.05;
      A.mood='focus'; A.eye=.72; A.look=.5;
    }
  }
  return A;
};
function plate(g,p,c) {
  part(g,function(ctx){ T.poly(ctx,p); },c,{sd:.94,hl:.52,ln:.67});
}
function pivot(g,x,y,a) { g.translate(x,y); g.rotate(a); g.translate(-x,-y); }


DS.heroDrape=function(g,S) {
  var A=S.act, f=A.wind, p=A.p, c=S.C('a'), trim=S.wa?gold:T.lt(S.C('b'),.23);
  var tail=S.ride?0:p.style==='silk'?8:4;
  var x=11-f*5.2, y=48+tail-f*6, hue=S.C('q');
  if (S.wa || p.style==='sash' || p.style==='silk') {
    part(g,function(ctx){
      ctx.moveTo(30,38); ctx.quadraticCurveTo(21,39,x-3,y+3);
      ctx.lineTo(x+4,y+2); ctx.quadraticCurveTo(20,47,31,44); ctx.closePath();
    },T.sh1(hue),{sd:1.3,hl:.4,ln:.7});
    curve(g,26,40,19,42,x+.4,y+1,trim,1);
  }
  if (S.wa) {
    var h=39-f*4+A.hair*2;

    if (p.style==='scale') {
      plate(g,[31,36,18,33,9-f*3,35,14,40,12,42,23,44,30,41],T.sh1(c));
      line(g,[11-f*3,35.5,19,35,25,38],trim,1.6);
    } else if (p.style==='feather') {
      for(var i=0;i<3;i++) {
        var tipX=6+i*2.2-f*2, tipY=h-8+i*5;
        plate(g,[25,39,tipX+4,tipY,tipX,tipY-.5,tipX+4,tipY+4.4,23,43],i===1?trim:T.lt(hue,.42));
        line(g,[20,39,tipX+4,tipY+2],T.sh1(hue),.72);
      }
    } else {
      plate(g,[27,37,14,h-4,x-2,h+4,x-2,y,21,49,28,44],p.style==='sash'?hue:c);
      line(g,[15,h-2,x,h+4,x,y-2,19,48],trim,1.35);
    }
  }
  pivot(g,25,38,f*.19);
};
DS.heroLocks=function(g,S) {
  var A=S.act, f=A.hair;
  if (A.p.locks && S.head!=='helm' && S.head!=='plume' && S.head!=='mask') {
    var c=S.age==='elder'?T.mute('#e6e2da'):S.C('h');
    var tx=14-f*5, ty=41-f*4;
    part(g,function(ctx) {
      ctx.moveTo(23,14); ctx.bezierCurveTo(12,20,19-f*4,34,tx-1,ty);
      ctx.quadraticCurveTo(tx+6,ty-1,23,31); ctx.lineTo(27,19); ctx.closePath();
    },T.sh1(c),{sd:1.5,hl:.63,ln:.7});
    curve(g,19,22,18-f*2,34,tx+1,ty-2,T.lt(c,.23),.67);
  }

  pivot(g,22,19,f*.14);
};
DS.heroCollar=function(g,S) {
  var A=S.act, c=S.C('a'), hi=T.lt(c,.4), f=A.wind;
  if (!S.wa) {
    curve(g,19,37.7-f,23,38,27,40,hi,1.1);
    return;
  }
  var silk=A.p.style==='silk', scale=A.p.style==='scale';
  var y=33-f*1.8, x=scale?12:14;
  plate(g,[30,38,19,35,x,y,16,41,14.5,43,23,45,28,42],silk?T.lt(c,.49):T.sh1(c));
  line(g,[x+.8,y+1,19,39,26,41.5],gold,1.4);
  line(g,[16.6,42,22,43.3,25,42.6],silk?T.sh2(c):hi,.91);
  if (scale) plate(g,[17,44,24,45,23,48,16,46],S.C('b'));
  dot(g,22.7,40.3,1.8,ink);dot(g,22.7,40.3,1.34,gold);dot(g,22.5,39.9,.6,'#fffbe2');
};

DS.heroBeard=function(g,S,face,hc) {
  var A=S.act, c=A.code, sweep=c==='strike'?-.57:c==='trail'?-.39:c==='aim'?-.2:
    c==='lower'?-.24:c==='hold'?-.09:c==='draw'? .19:-.13*A.hair;
  g.save(); g.translate(35,30); g.transform(1,0,sweep,1-Math.abs(sweep)*.35,0,0); g.translate(-35,-30);
  if (face) face(g,S,hc);
  curve(g,31.5,36,32,44,36,S.wa?54:52,T.lt(T.mute(hc),.23),.85);
  g.restore();
};


function hornBow(g,S,A) {
  var d=A.tension, x=-3.4-Math.max(0,d-4)*.38, y=19-(d-4)*.16;
  var c=S.wa?gold:'#a76537';
  line(g,[x,-y,-d,0,x,y],ink,1.38);
  line(g,[x,-y,-d,0,x,y],'#fff5d0',.66);
  for (var i=-1;i<=1;i+=2) {
    curve(g,0,i,7,i*8,x-2,i*(y-3),ink,3.4);
    curve(g,0,i,7,i*8,x-2,i*(y-3),c,1.86);
    line(g,[x-2,i*(y-3),x,i*y],ink,2.95);
    line(g,[x-2,i*(y-3),x,i*y],'#f4daad',1.56);
    line(g,[1,i*4,2.3,i*6],gold,1.5);
  }
  line(g,[0,-2.6,0,2.6],'#432d23',2.8);
  if (!A.release) {
    var end=16-d*.53;
    for (var n=S.wa?-1:0;n<=(S.wa?1:0);n++) {
      g.save(); g.translate(-d,0); g.rotate(n*.18);
      line(g,[0,0,end+d-2,0],ink,1.8); line(g,[0,0,end+d-2,0],S.wa?'#ffda63':'#ebbb79',1);
      plate(g,[end+d-3.8,-1.5,end+d,.1,end+d-3.8,1.6],S.wa?'#fff4b9':'#dae8ee');
      line(g,[.7,0,-1,-1.7,.7,0,-1,1.6],S.wa?gold:'#ab3b35',1.2);
      g.restore();
    }
  }
  if (!S.maskOnly) part(g,H.circ(0,0,2.2),S.C('s'),{sd:.7,ln:.78});
}
DS.heroProp=function(g,S,prop,hand) {
  var A=S.act;
  if (A.bow) { g.translate(hand[0],hand[1]); g.rotate(A.angle); hornBow(g,S,A); return; }
  pivot(g,hand[0],hand[1],A.turn);
  if (A.pole) {
    g.translate(hand[0],hand[1]); g.rotate(A.pole[0]);
    g.scale(1,A.pole[1]); g.rotate(-A.pole[0]); g.translate(-hand[0],-hand[1]);
  }
  if (prop) prop(g,S,hand);
  if (A.pole && !S.maskOnly) part(g,H.circ(hand[0],hand[1],2.45),'#705140',{sd:.72,ln:.7});
  if (A.page) {

    g.translate(hand[0],hand[1]);
    var x=A.page==='lift'?5:A.page==='hold'?1:-5;
    plate(g,[0,2.7,x,0,x,-6.7,0,-3.8],x>2?'#fffae0':'#edd9ae');
    line(g,[.3,2.2,.3,-3.6],'#825c3a',.54);
  }
};
DS.heroFreeArm=function(g,S) {
  var A=S.act, to=A.free, x=to[0], y=to[1], c=S.C('a'), skin=S.C('s');
  var elbow=A.beard?[23,45.5]:[19.8,39.4];
  part(g,H.cap(24,39,elbow[0],elbow[1],2.6),c,{sd:.9});
  part(g,H.cap(elbow[0],elbow[1],x,y,2.25),T.sh1(c),{sd:.86});
  line(g,[elbow[0],elbow[1]-.8,x,y-.8],T.lt(c,.26),.7);
  part(g,H.circ(x,y,2.5),skin,{sd:.9,ln:.8});
  if (A.beard) {
    curve(g,x-1,y-.3,x+1.4,y-1.3,x+3.1,y-1.2,skin,1.4);
    curve(g,x-.2,y+.3,x+1.1,y-.2,x+2.1,y+.25,T.sh1(skin),.7);
  } else dot(g,x+.28,y,.92,S.wa?gold:'#8a5230');
};
})();



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View || typeof document === 'undefined') return;
var sin = Math.sin, round = Math.round, min = Math.min, max = Math.max;
function tile(w, h, paint) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  var g = c.getContext('2d'); g.imageSmoothingEnabled = false; paint(g); return c;
}
function box(g,x,y,w,h,c) { g.fillStyle=c; g.fillRect(round(x),round(y),w,h); }
function fall(g,w,h,colors) {
  var p=g.createLinearGradient(0,0,0,h);
  for (var i=0;i<colors.length;i++) p.addColorStop(i/(colors.length-1),colors[i]);
  box(g,0,0,w,h,p);
}
function glow(g,x,y,r,c) {
  var p=g.createRadialGradient(x,y,0,x,y,r);
  p.addColorStop(0,c); p.addColorStop(1,c.slice(0,7)+'00'); box(g,x-r,y-r,2*r,2*r,p);
}
function shine(g,x,y,c) { box(g,x-1,y,3,1,c); box(g,x,y-2,1,5,c); box(g,x,y,1,1,'#ffffea'); }
function clamp(n) { return max(0,min(1,n)); }
function mod(v,m) { return (v%m + m)%m; }
function repeat(g,c,x,y0,y1,offset) {
  for (var y=y0-mod(y0+round(offset),c.height);y<y1;y+=c.height) g.drawImage(c,x,y);
}

function side(g,q,i) { g.save(); if (i) { g.translate(q.w,0); g.scale(-1,1); } }
function strip(g,q,c,edge,offset) {
  box(g,-q.pad,q.y, q.pad, q.end-q.y,c);
  repeat(g,offset,-offset.width+edge,q.y,q.end,0);
}
function pixel(g,x,y,rows,ink) {
  for (var i=0;i<rows.length;i++) for (var j=0;j<rows[i].length;j++) {
    var c=ink[rows[i][j]]; if(c) box(g,x+j,y+i,1,1,c);
  }
}

function stream() {
  return tile(62,112,function(g){
    var i,x,y;
    for(x=0;x<62;x++) box(g,x,0,1,112,['#112545','#13385b','#145679','#11698a','#1e899f','#36a7b4','#236c8e'][min(6,x/10|0)]);
    for(i=0;i<140;i++){
      x=(i*43+i*i*3)%58; y=i*19%112;
      box(g,x,y,1+i%3,2+i%11,i%4?'#83f6f326':'#02296636');
    }
    for(i=0;i<3;i++) for(y=0;y<112;y++){
      x=round(25+13*i+sin(y*Math.PI/28+i*7)*2+sin(y*Math.PI/56+i)*4);
      box(g,x-4,y,8,1,'#91f6ff30'); box(g,x-1,y,2,1,'#76e6e6');
      if ((y+9*i)%15<9) box(g,x,y,1,1,'#e1fffa');
    }
    for(i=0;i<17;i++) shine(g,22+i*29%36,i*17%111,'#b9f5f6');
    for(y=0;y<112;y++){
      x=57+round(sin(y*Math.PI/14)*2);
      box(g,x,y,5,1,'#84e4da'); box(g,x+1,y,2,1,'#d2ffed'); g.clearRect(x+4,y,6,1);
    }
  });
}
function flotsam() {
  var ink={x:'#17213b',b:'#793f34',a:'#c47943',o:'#ffcc70',w:'#fff3cb',k:'#383145',p:'#f09b85',r:'#f27a36'};
  return [
    ['..xx..xx..xx..','..xb..xb..xb..','.xxxxxxxxxxxx.','.xwwkkwwwkkkx.','.xwwwkkwwkkwxx','xxkkwwwwwkkkxx','xppwxwwwwwwxx.','xppxxxxxkxx...','.xx.....x.....'],
    ['.......x.......','......xox......','.....xox.......','....xox........','xxx.xox.....xxx','xowxoxxxxxxxoox','.xababababaaax.','..xoooooaaaax..','...xxxxxxxxx...'],
    ['.xxxxx...','xooooox..','xabbbax..','xakkkax..','xoaabax..','xoaabax..','xakkkax..','xabbbax..','.xxxxx...'],
    ['...xx.....','x.xrrxxx..','xxoorrrxx.','xrroowkoxx','xxowwwwxx.','x.xxxxx...']
  ].map(function(a){return tile(17,12,function(g){pixel(g,1,1,a,ink);});});
}
function river(g,q,t) {
  var c=q.stream||(q.stream=stream()), things=q.things||(q.things=flotsam());
  for (var i=0;i<2;i++) {
    side(g,q,i);
    var speed=i?17:24, edge=round(max(3,min(9,13-q.pad/5))), x=min(1,round((edge-min(30,q.pad))/2));
    box(g,-q.pad,q.y,q.pad,q.end-q.y,'#112545');
    repeat(g,c,edge-62,q.y,q.end,speed*t+41*i);
    for (var j=0;j<4;j++) {
      var y=round(mod(43+94*j+71*i-32*t-q.y,376)+q.y-20);
      if (y>q.end+4) continue;
      var h=x+round(2*sin(t*1.8+j)), k=(j+i*2)%4;
      box(g,h-5,y+7,11,3,'#07557999'); box(g,h-3,y+11,1,6,'#d5fffa'); box(g,h+2,y+10,2,4,'#86f7fc');
      g.drawImage(things[k],h-8,y-2);
    }
    if(!q.low) for(j=0;j<16;j++) {
      var yy=q.y+mod(j*39-q.y-t*(29+j%5),624);
      if (yy<q.end) box(g,edge+sin(j*4+t)*3,yy,1,1+j%3,'#dffff4cc');
    }
    g.restore();
  }
}

function rail() {
  return tile(60,96,function(g){
    box(g,0,0,60,96,'#17142f'); box(g,33,0,24,96,'#252142');
    var i;
    for(i=0;i<96;i+=6){box(g,34,i,22,3,'#443049');box(g,34,i,22,1,'#73505b');}
    [37,51].forEach(function(x){box(g,x,0,2,96,'#574c72');box(g,x,0,1,96,'#a4919c');});
    box(g,57,0,3,96,'#564860'); box(g,58,0,1,96,'#b89685');
    for(i=0;i<96;i+=24) { box(g,58,i,1,5,'#ffe09c'); box(g,18,i+5,11,2,'#44344e'); }
  });
}
function train(future) {
  return tile(24,146,function(g){
    var brass=future?'#71ffff':'#ffbb66', rim=future?'#5083b6':'#995444', d='#111428',i,j;
    for(i=0;i<3;i++){
      var y=43+34*i;
      box(g,9,y-5,6,8,d); box(g,4,y,16,32,d); box(g,3,y+2,18,28,rim); box(g,4,y+1,16,29,future?'#d1e6ef':'#713947');
      box(g,6,y+3,12,25,future?'#87b6d3':'#3b2940'); box(g,7,y+3,2,24,future?'#e9ffff':'#904649');
      box(g,10,y+4,5,20,future?'#28517b':'#252039');
      for(j=0;j<5;j++) {
        box(g,3,y+4+j*5,2,3,brass); box(g,19,y+4+j*5,2,3,brass);
        box(g,10,y+4+j*5,5,2,future?'#5abedf':'#604554');
      }
      if(i===2) {box(g,5,y+30,3,2,'#fc5f5c'); box(g,16,y+30,3,2,'#fc5f5c');}
    }
    if(future) {
      for(i=0;i<40;i++){
        var a=min(10,2+Math.floor(Math.sqrt(i*4)));
        box(g,12-a,i,a*2,1,'#173759'); box(g,13-a,i,a*2-2,1,i<22?'#d4f7ff':'#72b3d6');
        if(i>6 && i<32){var z=min(6,i-6,32-i);box(g,12-z,i,z*2,1,i<12?'#449fbe':'#254877');box(g,12-z,i,1,1,brass);}
      }
      box(g,10,3,4,2,'#ffffff'); box(g,4,20,1,18,brass);box(g,19,20,1,18,brass);
    } else {
      box(g,3,5,18,34,d); box(g,2,4,20,3,rim); box(g,4,3,16,1,brass); box(g,9,1,6,3,'#fffbdb');
      for(i=0;i<5;i++) {box(g,2,9+5*i,20,3,'#41263a');box(g,3,9+5*i,18,1,rim);}
      box(g,6,7,12,23,'#34324a');box(g,8,7,2,23,'#746577');
      for(i=0;i<4;i++) box(g,6,8+i*6,12,1,brass);
      box(g,8,10,8,8,rim);box(g,9,10,6,8,brass);box(g,9,11,6,6,d);box(g,8,11,8,5,d);
      box(g,3,29,18,9,'#ab4442');box(g,4,29,16,1,'#f78e52'); box(g,5,31,14,5,'#582639');
      box(g,5,31,5,2,brass); box(g,14,31,5,2,brass);
    }
    glow(g,12,5,11,brass+'ac');
  });
}
function station(g,q,t) {
  if (!q.rail) {
    q.rail=rail(); q.cars=[train(false),train(true)];
    q.shadow=tile(43,146,function(b){
      for(var i=0;i<4;i++){
        var y=i*35;
        box(b,0,y,39,33,'#0d0923'); for(var j=0;j<5;j++) b.clearRect(3,y+4+5*j,31,2);
      }
    });
  }
  for(var i=0;i<2;i++) {
    side(g,q,i);
    var x=max(-14,round(6-q.pad/3)), y0=q.y-160;
    strip(g,q,'#17142f',x+15,q.rail);
    for(var y=y0+mod((i?32:-21)*t+(i?107:15)-y0,216);y<q.end+10;y+=216) {
      var yy=round(y);
      g.save(); g.translate(x,yy+(i?146:0)); if(i) g.scale(1,-1);
      g.globalAlpha=0.29;g.drawImage(q.shadow,11,6);g.globalAlpha=1;
      g.drawImage(q.cars[i],-12,0);
      if(!q.low) {
        for(var j=0;j<5;j++) {
          var z=mod(t*10+j*4,20);
          g.globalAlpha=0.55-z/40;
          if (i) box(g,-7+j*3,142+z,1,12,'#66f5ff');
          else { box(g,-3+sin(t+j)*4,12+z,4+round(z/4),5,'#eee1cf'); box(g,-2+sin(t+j)*4,10+z,3,4,'#fff4da'); }
        }
      }
      g.restore();
    }
    g.restore();
  }
}

function magma(q) {
  var rows=q.map.rows;
  q.rim=tile(56,128,function(g){
    box(g,0,0,56,128,'#270e20');
    for(var y=0;y<128;y++){
      var z=round(33+6*sin(y*Math.PI/32)+3*sin(y*Math.PI/8));
      box(g,z-12,y,21,1,'#6e1f22'); box(g,z-6,y,10,1,'#c14123'); box(g,z-3,y,4,1,'#ff9e3b');
      box(g,z+7,y,2,1,'#f85123'); box(g,z-14,y,2,1,'#a62326');
    }
    for(var i=0;i<41;i++) {
      var x=i*13%42; y=i*37%128;
      box(g,x,y,4+i%7,2,'#160c22'); box(g,x+1,y+2,3+i%4,1,'#fc5935'); box(g,x+3,y+1,2,1,'#ffb33d');
    }
  });
  q.lava=tile(q.w+64,q.h,function(g){
    for(var x=0;x<q.w/16;x++) for(var y=0;y<rows.length;y++) if(rows[y][x]==='L'){
      var px=x*16+32, py=y*16;
      glow(g,px+8,py+8,24,'#ff66159c');
      for(var j=0;j<16;j++) {
        var a=round(7+3*sin((py+j)*0.39+x)+sin((py+j)*1.42));
        box(g,px+a-2,py+j,5,1,'#ff8a20'); box(g,px+a,py+j,2,1,'#ffeb81');
        if((x+y+j)%4===0) box(g,px+a+2,py+j,3,1,'#ffb23a');
      }
    }
    for(y=0;y<q.h;y+=30) {glow(g,17,y,27,'#ff781ddd');glow(g,q.w+46,y+9,27,'#ff8124dd');}
  });
}
function furnace(g,q,t,v) {
  if (!q.lava) magma(q);
  var b=q.boss, body=b && v.vu[b.id], flame=b && v.lastSk && v.lastSk[b.id];
  var fire=flame && (flame.sk==='bb_firebreath'||flame.fx==='fire')?clamp(1-(v.time-flame.t)/1.45):0;
  var cast=b && b.casting;
  if(cast && cast.sk==='bb_firebreath' && cast.dur>0) fire=max(fire,clamp(1-cast.t/cast.dur));
  var breath=q.still?0.5:max(fire,0.5+0.5*sin(v.time*1.3+(body?body.bob*2:0)));
  if(b && b.dead) breath=0;
  for(var i=0;i<2;i++) {
    side(g,q,i);
    strip(g,q,'#270e20',0,q.rim);
    g.restore();
  }
  g.save(); g.globalAlpha=0.18+0.74*breath;
  g.drawImage(q.lava,-32,0);
  if (!q.low) {
    for(i=0;i<26;i++) {
      var y=q.y+mod(i*29-t*(13+i%6)-q.y,754), x=(i%2?q.w+2:-2)+4*sin(i+t);
      if(y<q.end) box(g,x,y,1,2+i%3,'#ffce63');
    }
  }
  g.restore();
}

function crystal() {
  return tile(26,29,function(g){
    glow(g,13,14,13,'#8464f9ac');
    for(var y=0;y<=24;y++){
      var a=round(min(10,1+y*0.7,1+(24-y)*0.88)), x=13-a;
      box(g,x,y+1,2*a,1,'#241741'); box(g,x+1,y,2*a-1,1,'#7758c6');
      box(g,x+1,y,a,1,y>14?'#422887':'#a890e5'); box(g,x+1,y,1,1,'#c8caff');
      box(g,13+a-1,y,1,1,y<11?'#9473fc':'#6b40a9');
      box(g,12-round((y<13?y:25-y)/3),y,2,1,y<14?'#d9faff':'#9774ff');
    }
    shine(g,11,5,'#ecfcff');
  });
}
function wall(g,q,t,v) {
  if(!q.rock) q.rock=crystal();
  var stage=q.sc.caveK, win=v.sim.result==='win' || (q.boss && q.boss.dead);
  if(win && q.closed==null) q.closed=v.time;
  var h=v.vu[v.sim.heroId], mx=h?h.x*16+8:q.w/2, my=h?h.y*16+8:q.h/2;
  for(var i=0;i<2;i++) {
    side(g,q,i);
    box(g,-q.pad,q.y,q.pad,q.end-q.y,'#100e29');
    for(var j=0;j<q.h/32;j++){
      var y=round(j*32+14+5*i), x=5+(j%2)*2;
      if(y<q.y-17 || y>q.end+17)continue;
      g.drawImage(q.rock,x-13,y-14);
      if(q.pad>10 && !q.low) g.drawImage(q.rock,-21,y-19,13,16);
      var open=stage===4 || (j*7+i*3)%5<stage;
      var cycle=mod(t*1.12+j*2.73+i,7.2);
      var eye=q.still?(win?0:1):win?clamp(1-(v.time-q.closed-j*0.05)*3):clamp((t-0.03*j)*2)*min(1,Math.abs(cycle-3.75)*4);
      if(!open)continue;
      var height=round(eye*4);
      box(g,x-7,y,15,1,'#311441');
      if(height<1)continue;
      for(var k=-height;k<=height;k++){
        var w=round(7-4*Math.pow(k/height,2));
        box(g,x-w,y+k,2*w+1,1,'#271246'); if(Math.abs(k)<height) box(g,x-w+1,y+k,2*w-1,1,'#ffd5eb');
      }
      var dx=q.still?0:min(3,round((i?q.w-mx:mx)/48)), dy=q.still?0:round(max(-1,min(1,(my-y)/46)));
      box(g,x+dx-2,y-height+1,5,2*height-1,'#da468d'); box(g,x+dx-1,y-height+1,3,2*height-1,'#321535');
      if(height>=3) box(g,x+dx-1,y-1+dy,2,1,'#fff2b1');
    }
    g.restore();
  }
}

function skyline(g,w,h,lit) {
  var i,x,y,j;
  for(i=0;i<2;i++){
    for(x=0,j=0;x<w;x+=7+(j*13)%6,j++){
      var n=16+(j*7+3*j*j+11*i)%31, top=h-6-i*5-round(n*(i?0.54:0.97)), bw=7+(j*13)%6;
      if (!lit) {
        box(g,x,top,bw,h-top,i?'#15122c':'#332652'); box(g,x,top,bw,1,i?'#4c355b':'#774974');
        box(g,x+2,top-3,bw-4,3,i?'#161331':'#332652');
        if(!i && j%3===1) box(g,x+4,top-8,1,7,'#765576');
      } else {
        if(!i && j%3===1) box(g,x+4,top-8,1,1,'#ff5172');
        for(y=top+2;y<h-6;y+=3) for(var z=1;z<bw-1;z+=3)
          if((x+z+y*7)%5>1) box(g,x+z,y,2,1,(z+y)%4?'#f3af70':'#87d5ff');
      }
    }
  }

  if(!lit) { box(g,0,h-10,w,10,'#211c44');box(g,0,h-11,w,2,'#171127'); }
  for(x=0;x<w;x++){
    var f=x/w;
    if (!lit && x%5===0) box(g,x,h-12-round(sin(f*Math.PI)*9),1,11,'#614364');
    if(lit && x%4===0) box(g,x,h-7,1,2+x%3,x%3?'#7dd4ed':'#ffc87b');
    if(f<0.77)box(g,x,h-12-sin(f*4.08)*11,1,2,lit?'#f26e7e':'#3e2446');
    if(f>0.23)box(g,x,h-12-sin((f-0.23)*4.08)*10,1,2,lit?'#72c3f3':'#292a4e');
  }
}

function rift(g,x,y,k) {
  var i,p=x;
  for(i=0;i<57;i++){
    var a=round(x+sin(i*0.4)*2+sin(i*0.18)*4+i*k*0.36);
    var l=min(a,p), w=Math.abs(a-p)+1;
    box(g,l-3,y+i,w+6,1,'#b950ff33');box(g,l-1,y+i,w+2,1,'#cc65ff');
    box(g,l,y+i,w,1,i%9<6?'#fff4f1':'#ffb9ed');
    if(i===13||i===30||i===41) for(var b=0;b<14;b++) box(g,a+(i===30?1:-1)*k*b,y+i+b*0.65+sin(b*0.6),1,1,'#dc90fc');
    p=a;
  }
}

function panorama(w,h) {
  var bank=round(h*.72), zero=bank-1;
  function shore(g,lit) {
    g.save(); g.translate(0,bank-h); skyline(g,w,h,lit); g.restore();

    if (lit) for(var i=0;i<w;i+=3) {
      var len=5+(i*11)%23;
      for(var r=0;r<len;r+=2) {
        g.globalAlpha=0.67*(1-r/len);
        box(g,i+sin(r*2+i)*1.8,bank+1+r,1+(i+r)%4,1,i%2?'#89c1ff':'#ff9975');
      }
    }
  }
  var night=tile(w,h,function(g){
    fall(g,w,bank,['#090d26','#18123a','#402052','#9e4776','#512954']);
    g.save(); g.translate(0,bank); fall(g,w,h-bank,['#372552','#1d173d','#110f2d']); g.restore();
    glow(g,round(w*.23),bank-49,62,'#ff884e77');
    glow(g,round(w*.83),bank-64,74,'#8c67ff59');
    for (var i=0;i<w;i++) {
      var x=(i*113+i*i*7)%w, y=(i*i*23+11*i)%(bank-34);
      if(i%37===0)shine(g,x,y,'#ffc4b7');
      else box(g,x,y,1,1,['#ffdadf','#e7daff99','#9481bd'][i%3]);
      box(g,(i*17)%w,bank+1+(i*i*11+i)%(h-bank),3+i%7,1,i%4?'#655fa331':'#b592d133');
    }
    shore(g,false);
    box(g,0,zero,w,1,'#0e0c27');
  });
  return {night:night,light:tile(w,h,function(g){shore(g,true);}),
    crack:tile(w,h,function(g) {
      for(var d=0;d<2;d++) {
        if(d){g.translate(w,0);g.scale(-1,1);}
        g.save();
        g.translate(round((w-208)/2)-9,d?bank*.27:bank*.09);
        g.scale(1,max(.85,bank*(d ? .0085 : .011)));
        rift(g,0,0,1);
        g.restore();
      }
    })};
}
function city(g,q,t,v) {
  var hero=v.vu[v.sim.heroId];
  var rise=clamp(1-(hero?hero.y*16:q.h)/q.h);
  var phase=q.still?0.55:max(q.rise||0,rise,min(0.35,t/23));
  if(!q.still) q.rise=phase;

  if (!q.holes) {
    q.holes=[];
    var rows=q.map.rows;
    for(var y=0;y<rows.length;y++) for(var x=1;x<rows[y].length-1;x++)
      if(rows[y][x]==='v')q.holes.push([x*16,y*16]);
  }
  g.save(); g.beginPath(); g.rect(-q.pad-1,q.y,q.pad+17,q.end-q.y); g.rect(q.w-16,q.y,q.pad+17,q.end-q.y);
  for(var n=0;n<q.holes.length;n++) g.rect(q.holes[n][0],q.holes[n][1],16,16);
  g.clip();
  var width=q.w+2*q.pad+4, h=max(160,Math.ceil(q.end-q.y)+30);
  var p=q.city;

  if (!p || p.night.width<width || p.night.height<h)
    p=q.city=panorama(max(240,Math.ceil(width/32)*32),Math.ceil(h/32)*32);
  var w=p.night.width, left=round((q.w-w)/2), top=q.y-6-round(phase*17);
  g.globalAlpha=1; g.drawImage(p.night,left,top,w,h);
  g.globalAlpha=0.55+0.36*phase+(q.still?0:0.08*sin(t*1.6)); g.drawImage(p.crack,left,top,w,h);
  for(var i=0;i<w;i+=16){
    var lit=clamp(1-((phase*1.36-0.08)-mod(i/16*7+3,13)/13)*6);
    if(lit>0){g.globalAlpha=lit;g.drawImage(p.light,i,0,16,p.light.height,left+i,top,16,h);}
  }
  g.restore();
}
DS.paintVistaSky=function(g,key) {
  if(key==='Z')return;
  g.save(); g.globalAlpha=0.68;
  for(var i=0;i<2;i++){
    if(i){g.translate(208,0);g.scale(-1,1);}
    g.save();g.translate(-10,-32);g.scale(0.85,0.55);
    skyline(g,96,58,false);
    g.globalAlpha=key==='A'?0.4:0.8;
    rift(g,21,-23,1);g.restore();
  }
  g.restore();
};
var painters={1:river,19:station,29:furnace,31:city,gem:wall};
DS.View.prototype.drawStageVista=function(g) {
  var G=DS.G, sc=G && G.scn;
  if(!sc || sc.stand || !this.sim || this.sim.mode!=='scn' || G.sim!==this.sim) {this.vista=null;return;}
  var key=sc.pit?(sc.cave==='gem'?'gem':0):sc.id, paint=painters[key];
  if(!paint) {this.vista=null;return;}
  var q=this.vista;
  if(!q || q.map!==this.map || q.sc!==sc) {
    q=this.vista={map:this.map,sc:sc,w:this.mw*16,h:this.mh*16,start:this.time};
    for(var i=0;i<this.sim.units.length;i++) if(this.sim.units[i].obj && this.sim.units[i].role==='boss'){q.boss=this.sim.units[i];break;}
  }
  q.low=this.lite || this.lowFx;
  q.still=!!this.calmN || q.low;
  q.pad=max(0,Math.ceil((this.W/this.k-q.w)/2));
  q.y=Math.floor(this.cam.y)-1; q.end=Math.ceil(this.cam.y+this.H/this.k)+1;
  g.save(); paint(g,q,q.still?1.75:max(0,this.time-q.start),this); g.restore();
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, MAX = 6, halos = new Map(), masks = new WeakMap(), ink;
function sheet(w,h) {
  var c = document.createElement('canvas'); c.width = w; c.height = h;
  return c.getContext('2d');
}
function halo(color) {
  if (halos.has(color)) return halos.get(color);
  var a = sheet(96,96), l = a.createRadialGradient(48,48,0,48,48,48);
  l.addColorStop(0,'white'); l.addColorStop(0.22,'rgba(255,255,255,.73)');
  l.addColorStop(0.6,'rgba(255,255,255,.24)'); l.addColorStop(1,'transparent');
  a.fillStyle = l; a.fillRect(0,0,96,96); a.globalCompositeOperation = 'source-in';
  a.fillStyle = color; a.fillRect(0,0,96,96);
  if (halos.size >= 20) halos.delete(halos.keys().next().value);
  halos.set(color,a.canvas); return a.canvas;
}

function mask(cv) {
  var m = masks.get(cv);
  if (!m) {
    var k = Math.min(1,56/Math.max(cv.width,cv.height));
    m = sheet(Math.max(1,Math.round(k*cv.width)),Math.max(1,Math.round(k*cv.height)));
    m.drawImage(cv,0,0,m.canvas.width,m.canvas.height);
    m.globalCompositeOperation='source-in'; m.fillStyle='#110f29'; m.fillRect(0,0,56,56);
    masks.set(cv,m.canvas);
    return m.canvas;
  }
  return m;
}
function put(v,x,y,r,c,a,sky) {
  if (a < 0.06 || !Number.isFinite(x+y+r+a) || x < v.cam.x-r || x > v.cam.x+v.W/v.k+r ||
      y < v.cam.y-r || y > v.cam.y+v.H/v.k+r) return;
  var beams = v._beams, j = v._nLight, i;
  for (i=0; i<v._nLight; i++) {
    var b = beams[i];
    if (Math.abs(b.x-x)+Math.abs(b.y-y)<9) {
      if (b.a >= a) return;
      j=i; break;
    }
  }
  if (j===MAX) {
    for (i=0; i<MAX; i++) if (beams[i].a<a && (j===MAX || beams[i].a<beams[j].a)) j=i;
    if (j===MAX) return;
  }
  if (j===v._nLight) v._nLight++;
  b = beams[j] || (beams[j]={});
  b.x=x; b.y=y; b.r=r; b.c=c || '#ffd694'; b.a=a; b.sky=!!sky;
}

function beam(v,x,y) {
  var best = 0, out = null;
  for (var i=0;i<v._nLight;i++) {
    var b=v._beams[i], dx=x-b.x, dy=y-b.y;
    var q = 1 - (dx*dx+dy*dy)/(b.r*b.r);
    if (q<=0) continue;
    var k = q*q*b.a;
    if (k>best) { best=k; out=b; }
  }
  v._shine=best;
  return out;
}
function cast(v,g,o) {
  if (!o.shadeFrame || o.alpha<=0 || o.dying>=0 || o.u.dead || o.u.veil || o.u.role==='rope') return;
  var x=o.x*16+8,y=o.y*16+14, l=beam(v,x,y-6), power=v._shine;
  if (!l || power<0.09) return;
  var dx=x-l.x, dy=y-6-l.y, d=Math.sqrt(dx*dx+dy*dy+40);
  var w=o.shadeW, h=o.shadeH, length=(l.sky?1.25:0.82)*Math.min(1,0.35+power);
  g.save(); g.globalAlpha=power*o.alpha*(l.sky ? 0.58 : 0.47);
  g.translate(x,y+(o.u.fh>1 ? (o.u.fh-1)*8 : 0));

  g.transform(1,0,-dx/d*length,-dy/d*length-0.09,0,0);
  g.drawImage(mask(o.shadeFrame),-w/2,-h,w,h);
  g.restore();
}
function scenery(v,g) {
  var rows=v.map && v.map.rows;
  if (!rows || !DS.TILE_CH) return;
  var n=0;
  for (var i=0; i<v._nLight && n<24; i++) {
    var b=v._beams[i];
    if (b.a<0.46) continue;
    var tx=Math.floor(b.x/16), ty=Math.floor(b.y/16);
    for (var y=Math.max(0,ty-4); y<=ty+4 && y<rows.length && n<24; y++)
      for (var x=Math.max(0,tx-4); x<=tx+4 && x<rows[y].length && n<24; x++) {
        var kind=DS.TILE_CH[rows[y][x]];
        if (kind!=='forest' && kind!=='mount' && kind!=='wall') continue;
        var cx=x*16+8, cy=y*16+13;
        if (beam(v,cx,cy)!==b || v._shine<0.18) continue;
        var dx=cx-b.x, dy=cy-b.y, len=(b.sky?19:11)/Math.sqrt(dx*dx+dy*dy+60);
        g.globalAlpha=v._shine*0.28; g.fillStyle='#15102b';
        g.beginPath(); g.moveTo(cx-5,cy); g.lineTo(cx+5,cy);
        g.lineTo(cx+dx*len+3,cy+dy*len); g.lineTo(cx+dx*len-3,cy+dy*len); g.fill(); n++;
      }
  }
}
V.stageLights = function (g,enabled,dt) {
  this.localBeams=false; this._nLight=0;
  if (!enabled || this.lite || this.calmN || this.lowFx) return;
  var i,p,f,x,y,q;
  if (!this._beams) this._beams=[];
  var fx=this.skfx, shots=this.projs, L=this.lights;

  if (fx) for (i=fx.length-1;i>=0;i--) {
    p=fx[i]; f=p.t/p.dur;
    if (f<0 || f>=1) continue;
    if (p.k==='orb' && p.head!=='shield' && p.head!=='rock') {
      x=(p.x+(p.x1-p.x)*f)*16+8+(p.ox||0); y=(p.y+(p.y1-p.y)*f)*16+6+(p.oy||0)-(p.h||0)*4*f*(1-f);
      put(this,x,y,52,p.head==='ember'?'#ff6929':p.c,0.8,false);
    } else if (p.k==='zap') {
      put(this,p.x1*16+8,p.y1*16+6-(p.h1||0),75,p.c||'#adcfff',0.95*(1-f*f),true);
    } else if (p.k==='drop' && (p.head==='meteor' || p.head==='star' || p.head==='ice')) {
      q=1-f*f; put(this,p.x*16+8+(p.ox||0)+(p.sx||0)*q,p.y*16+12+(p.oy||0)-(p.h||80)*q,61,p.c,0.82*f,false);
    }
  }
  if (shots) for (i=shots.length-1;i>=0;i--) {
    p=shots[i]; if (p.arrow || !p.c) continue;
    f=(p.t+dt*(this.spdV||1))/p.dur;
    if (f>=0 && f<1) put(this,p.x0+(p.x1-p.x0)*f,p.y0+(p.y1-p.y0)*f,38,p.c,0.55,false);
  }
  if (L) for (i=L.length-1;i>=0;i--) {
    p=L[i]; f=(p.t+dt)/p.life;
    if (f>=0 && f<1 && p.r>=14) put(this,p.x,p.y,Math.min(79,p.r+28),p.c,Math.min(0.8,p.a)*Math.min(f*7,(1-f)*1.18),false);
  }
  if (!this._nLight) return;
  this.localBeams=true;
  g.save(); g.imageSmoothingEnabled=true;
  for (i=0;i<this._nLight;i++) {
    p=this._beams[i]; var rad=p.r*0.86;
    g.globalAlpha=p.a*0.37;
    g.drawImage(halo(p.c),p.x-rad,p.y-rad*0.68,2*rad,rad*1.36);
  }
  scenery(this,g);
  for (var id in this.vu) cast(this,g,this.vu[id]);
  g.restore();
};

V.lightOnBody = function (g,v,cv,x,y,w,h,breath,lean) {
  if (!cv || !cv.width || !cv.height || !w || !h) return;
  v.shadeFrame=cv; v.shadeW=w; v.shadeH=h;
  if (!this.localBeams || v.alpha<=0) return;
  if (cv.art) {
    if (breath) { x-=0.15; y+=0.6; w+=0.3; h-=0.6; }
    else x+=(lean||0)*0.5;
  }
  var cx=x+w/2,cy=y+h/2,l=beam(this,cx,cy),a=this._shine;
  if (!l || a<0.07) return;
  var dx=l.x-cx, dy=l.y-cy, d=Math.max(1,Math.sqrt(dx*dx+dy*dy));
  dx/=d; dy/=d;
  if (!ink) ink=sheet(96,96);
  var s=Math.min(3,96/Math.max(w,h)), W=Math.round(w*s), H=Math.round(h*s);
  ink.globalCompositeOperation='source-over'; ink.globalAlpha=1; ink.clearRect(0,0,W,H);
  ink.drawImage(cv,0,0,W,H);
  ink.globalCompositeOperation='destination-out';
  ink.globalAlpha=0.67;
  ink.drawImage(cv,-dx*2.8,-dy*2.8,W,H);
  ink.globalCompositeOperation='source-in'; ink.globalAlpha=1;
  var grad=ink.createLinearGradient(W*(0.5-dx*0.5),H*(0.5-dy*0.5),W*(0.5+dx*0.5),H*(0.5+dy*0.5));
  grad.addColorStop(0,'transparent'); grad.addColorStop(0.52,l.c); grad.addColorStop(0.86,l.c); grad.addColorStop(1,'#fff5ce');
  ink.fillStyle=grad; ink.fillRect(0,0,W,H);
  g.save(); g.globalAlpha=Math.min(0.81,a*0.96)*v.alpha;
  g.globalCompositeOperation='lighter'; g.drawImage(ink.canvas,0,0,W,H,x,y,w,h); g.restore();
};



V.takeBlow = function (v,kind,dx,dy) {
  if (this.calmN || this.lite || v.u.role!=='cmd' || v.u.shade) return;
  var u=v.u, r=v.react, src=this.lastAtk && this.lastAtk[u.id];
  if (r && this.time-r.at<0.07 && (r.kind==='break' || kind==='block')) return;
  if (dx==null) {
    if (!src || this.time-src.t>0.45) src=this.lastSkill;
    if (src && this.time-src.t<0.45) { dx=v.x-src.x; dy=v.y-src.y; }
  }
  if (!dx && !dy) { dx=u.face<0?1:-1; dy=0; }
  var d=Math.sqrt(dx*dx+dy*dy);
  v.react={kind:kind,at:this.time,x:dx/d,y:dy/d};
};
V.bodyResponse = function (g,v,x,y,skip) {
  var r=v.react, block=r.kind==='block', broken=r.kind==='break';
  var f=(this.time-r.at)/(block?0.28:broken?0.34:0.29);
  if (f>=1 || f<0 || skip || this.calmN || this.lite) { v.react=null; return false; }
  var hit=f<0.28 ? Math.sin(f*5.61) : Math.pow((1-f)/0.72,2);
  var push=block?-0.5:broken?2.8:1.6;
  var lean=block?0.11:broken?-0.16:-0.23;
  var squat=block ? 0.13*hit : broken ? -0.045*hit+0.09*Math.sin(Math.PI*f) : 0.15*hit;
  var step=broken ? -1.4*Math.sin(f*Math.PI) : 0;
  g.save();
  if (!(v.u.tags && v.u.tags.indexOf('fly')>=0)) {

    g.fillStyle=block?'#cdefff':broken?'#91d6ef':'#f3cea1';
    g.globalAlpha=hit*v.alpha*0.85;
    for (var i=-1;i<=1;i+=2) {
      g.fillRect(x+i*(3+f*3)-1,y+0.6,1.6,0.65);
      g.fillRect(x+i*(4+f*4),y-1.7*Math.sin(f*Math.PI),0.85,0.85);
    }
    g.globalAlpha=v.alpha;
  }
  g.translate(x+r.x*push*hit,y+r.y*push*hit+step);
  g.transform(1+squat*0.46,0,r.x*lean*hit,1-squat,0,0);
  g.translate(-x,-y);
  return true;
};
})();

;document.getElementById('firstLight').parts++;
