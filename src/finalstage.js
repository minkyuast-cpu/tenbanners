// 32화 마지막 싸움의 무대 (서막과 나란한 크기로). 규칙은 하나도 없다: final.js 의 sim.fin 을 읽어 보여 주기만 한다.
//   늘 보이는 것: 싸움터 위의 하늘 · 별 열 · 서막의 그 문 · 별에서 내려온 줄 열 가닥 · 줄을 든 사람 · 뒤에 선 사람들 · 왕의 그림자. 지도 0줄보다 위에 덧그릴 뿐 칸 번호는 바뀌지 않는다.
//   큰 장면(film): open 별 열과 줄 · gate 문이 열린다 · king 왕의 등장 · line 열 세계가 한 줄 · pull 일곱 글자로 문을 당긴다 · last 마지막 일격. 싸움을 멈추고(G.hold) 화면 전체에 그린다. 누르면 다음 대목.
//   단추(ask): 「대열 정비!」 셋과 「지금!」. 셋째만은 누를 때까지 싸움이 멈춰 기다린다. 조용한 시험(G.quiet)과 봇에서는 묻지 않는다.
//   그리는 값: 하늘 · 문 · 그림자는 한 장에, 별과 사람은 한 장씩 구워 둔다 (매번 그리면 느린 휴대폰에서 한 프레임이 두 배가 넘는다 · tools/t_finalstage.js 가 잰다).
//   왕이 나올 때와 이 싸움의 모든 떨림에는 좌우가 없다. 「움직임 줄이기」에서는 멈춘 그림과 글.
//   옛 규칙(고비 다섯 · C.rope 없음)에서도 뜬다: 줄은 고비마다 정해진 만큼 옮겨 간 것으로 그린다.
//   시험: DS.finStage.info() · DS.finStageForce (G.quiet 에서도 장면과 단추를 띄운다)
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
// 줄 열 가닥: 별 하나가 세계 하나, 그 세계의 사람이 든다 (docs/story6/CONTINUITY.md 의 21~30화 차례). c = 별 속의 그림(prolart.js 의 세계)과 깃발 · x = 규칙의 칸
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
// 줄의 형편: 싸움이 알려 주면 그대로, 옛 규칙이면 고비마다 정해진 만큼
function ropes(C) { if (C && C.rope && C.rope.length === 10) return C.rope; var n = COME[keyOf(C)] || 1; return WHO.map(function (w, i) { return { i: i, who: w.who, by: i < n ? 'hand' : 'hero', hp: 1 }; }); }
DS.finRopes = ropes; DS.finWho = WHO;
function whoIdx(n) { for (var i = 0; i < 10; i++) if (WHO[i].n === n || WHO[i].who === n) return i; return ALIAS[n] != null ? ALIAS[n] : -1; }

// ───────── 자리 (지도 화소 · 한 칸 16) ─────────
function sx(i) { return 104 + (WHO[i].x - 6) * 15; }      // 규칙의 칸은 x 그대로다. 그림만 조금 모아 세운다 (오른쪽 아래의 단추를 비킨다)
function sy(i) { var q = (WHO[i].x - 6) / 5; return 12.9 * 16 - q * q * 11; }
function starX(i) { return 104 + (WHO[i].x - 6) * 17.6; }
function starY(i) { var q = (WHO[i].x - 6) / 5; return (st ? st.top : -5) * 16 + 15 + q * q * 12; }
// 카메라 (view.js 가 묻는다): 무대에 맞춘 윗자리(지도 화소) 또는 null = 맹주를 따라간다
function topRow(v) { var R = (v.H - v.inset.top - v.inset.bottom) / v.k / 16; if (R < P.rows || v.W > v.H * 1.1) return null; return Math.max(-8, Math.min(-3.4, R < 19.4 ? 14.4 - R : -5 - (R - 19.4) * 0.5)); }
DS.finCam = function (v) {
  if (!st || !v.fin) return null; var t = topRow(v), f = v.vu[v.focus]; st.fix = t != null; if (t == null) return null;
  if (Math.abs(st.top - t) > 0.01) { st.top = t; st.bake = null; } if (f && f.y > 14) return null; return t * 16 - v.inset.top / v.k;
};
DS.finSky = function (v) { return st && v.fin ? 56 : 0; };      // 맹주를 따라갈 때 위로 더 오를 수 있는 만큼

// ───────── 굽기 ─────────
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
// 미리 굽는다: 앞 고비를 싸우는 동안 하나씩 (장면이 뜰 때 멈칫하지 않게)
function warm() {
  var L = WHO.map(function (w, i) { return function () { figCv(i); orbCv(w.c, 1); orbCv(w.c, 0); flagCv(w.c, 1); }; }).concat([function () { crowdCv(1); crowdCv(2); }, kingShade, function () { if (!lite()) crowdCv(4); }, function () { if (!mute()) kingBig(); }]), me = st;
  AR.LINE.forEach(AR.crest);
  (function go() { if (!st || st !== me || !L.length) return; var t0 = performance.now(); try { L.shift()(); } catch (x) {} setTimeout(go, Math.min(400, 40 + (performance.now() - t0) * 3)); })();
}

// ───────── 싸움터에 그리기 (final.js 의 drawFin 이 부른다) ─────────
// 맹주가 싸우러 나왔나. 다른 11단이 혼자 나온 판에서는 맹주가 뒤에서 줄을 든 채 서 있다 (가운데 빈자리의 바로 뒤)
function lordOut() { var sim = st.sim, sv = G.save; return (sv && sim.byId['c' + sv.hero]) || null; }
function lordArt() { return once('lord', function () { var sv = G.save, ch = sv && sv.chars[sv.hero], L = null, n = ''; try { L = ch && DS.charLook ? DS.charLook(ch, sv) : null; n = L ? L[0] : ch && DS.charSprite ? DS.charSprite(ch, sv) : ''; } catch (x) {} n = n || (ch && DS.lookName(ch.cls, DS.tierOfL(ch.L), ch.tk)) || DS.lookName('inf', 6); try { return DS.spriteCanvas(n, L && L[1] || null, { hd: 1 }); } catch (x2) { return cvs(2, 2); } }); }
var LX = 104, LY = 13.35 * 16;
function heroPt(v) { var sim = st.sim, h = lordOut(), u; if (!h) return { x: LX, y: LY - 12 }; if (h.dead) h = sim.cmds()[0]; u = h && v.vu[h.id]; return u ? { x: u.x * 16 + 8, y: u.y * 16 + 3 } : { x: 104, y: 9 * 16 }; }
function line(g, x0, y0, x1, y1, bow, w, c, a) { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 + bow, (y0 + y1) / 2, x1, y1); g.stroke(); }
function rowsOf(key) { return st.full || key === 'F' || key === 'G' || key === 'Z' ? 4 : key === 'A' ? 1 : 2; }
// 싸움 아래에 깔리는 것 모두. 아무것도 움직이지 않는 동안에는 한 장으로 구워 둔 것을 한 번만 찍는다 (still = 그 한 장을 굽는 중)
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
// 쓰러진 사람을 줄 든 사람이 일으켜 세운다: 줄 하나가 그 사람에게 휘어 감기고, 별에서 빛이 내려오고, 줄이 끊어진다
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
// where = 줄 번호 · 'gate' 문 안 · 그 밖은 뒷줄 어딘가. 한 번에 둘까지 (many 면 여섯)
function bubble(where, text, o) {
  if (!st || !G.view || !text) return; o = o || {}; var x, y, t = G.view.time, r = typeof where === 'number' ? ropes(st.C)[where] : null; if (r && r.by === 'hand') { x = sx(where); y = sy(where) - WHO[where].s * 0.9; } else if (where === 'gate') { x = 104; y = 4; } else if (where === 'lord') { x = LX; y = LY - 18; } else { st.bn = (st.bn + 5) % 9; x = 24 + st.bn * 20; y = 13.5 * 16 - (o.many ? (st.bn % 3) * 22 : 0); }
  if (o.up) y -= 38;
  while (st.bub.length > (o.many ? 5 : 1)) st.bub.shift(); st.bub.push({ x: x, y: y, text: String(text), n: o.n || '', face: o.face || null, dark: !!o.dark, t0: t, t1: t + (o.dur || 2.5) });
}

// ───────── 사건 ─────────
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

// ───────── 큰 장면 ─────────
var FILM = {}, FKEY = ['open', 'gate', 'king', 'line', 'pull', 'last'];
function filmOK(k) { return !!FILM[k] && !mute() && mode() !== 'off'; }
function seenOf(k) { var s = G.save && G.save.seen; return !!((s && +s.fin32 || 0) & (1 << FKEY.indexOf(k))); }
function seenSet(k) { var s = G.save; if (!s) return; s.seen = s.seen || {}; s.seen.fin32 = (+s.seen.fin32 || 0) | (1 << FKEY.indexOf(k)); }
// 장면 하나를 튼다. o.caps 글 [줄 …] (한 줄에 P.cap 초) · o.onNext 다음 대목으로 갔을 때 · done 끝난 뒤 한 번. 돌려주는 것: 머무는 초 (0 = 틀지 않는다)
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
// ① 들머리: 서막의 「열 사람」과 똑같은 자리에 별 열. 빛기둥 대신 줄이 내려온다. 아직 안 온 자리에는 깃대 구멍뿐이다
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
// ② 문이 열린다: 서막의 그 문, 그 눈
FILM.gate = { beats: [3.1], still: 4.2, cues: [[0.1, function () { A('prCrack'); A('prLow'); }], [1, function () { A('prDoor'); }], [2.6, function () { A('prHorde', false); }], [3.8, function () { A('prHorde', true); buzz([40, 30, 40]); }]],
  draw: function (g, W, H, T, still) { var sc = once('skyScene', function () { return AR.scene('sky', DS.PROLOGUE_TEXT ? DS.PROLOGUE_TEXT.sky : [], false); }), t = still ? 8.6 : T < 3 ? T * 2.6 : 7.8 + (T - 3) * 1.25; sc.draw(g, W, H, sc.gate + t, still); } };
// ③ 왕의 등장: 무서운 것은 움직임이 아니라 멈춤이다. 음악이 멎고 발소리만. 흔들림도 번쩍임도 없다
FILM.king = { beats: [2.8, 4.8], still: 6.6, start: function () { bgm(null); A('prWind'); }, end: function () { bgm('boss'); },
  cues: [[1, function () { A('prStep'); buzz(30); }], [1.8, function () { A('prStep'); A('prLow'); buzz(30); }], [3, function () { A('prLow'); }], [4.8, function () { A('prStep'); }], [5.35, function () { A('prStep'); }]],
  draw: function (g, W, H, T, still) {
    g.fillStyle = '#030207'; g.fillRect(0, 0, W, H); var im = kingBig(), h = Math.min(H * 0.72, W * 1.56), w = im ? h * im.width / im.height : 0, x = W / 2, y = H * 0.77, ey = still ? 1 : sm(1.6, 2.4, T), bk = still ? 1 : sm(2.8, 5, T), z = still ? 1 : 1 + 0.02 * sm(2.8, 8, T), i;
    g.save(); g.translate(x, y - h * 0.6); g.scale(z, z); g.translate(-x, -(y - h * 0.6)); glow(g, x, y - h * 0.62, W * 0.95, '#8a78c8', 0.42 * bk); glow(g, x, y - h * 0.72, W * 0.45, '#e6defa', 0.3 * bk);
    if (bk > 0 && im) { AR.creep(g, x, y - h * 0.02, W * 0.36, T, bk, true, 0.34); g.globalAlpha = bk; g.drawImage(im, x - w / 2, y - h, w, h); g.globalAlpha = 1; }
    if (ey > 0) for (i = -1; i <= 1; i += 2) { var ex = x + i * w * 0.052 - w * 0.003, yy = y - h * 0.695; glow(g, ex, yy, h * 0.06, '#c9bdf4', 0.75 * ey * (1 - 0.6 * bk)); g.globalAlpha = ey * (1 - bk); g.fillStyle = '#f6f2ff'; g.beginPath(); g.arc(ex, yy, h * 0.0085, 0, PI2); g.fill(); g.globalAlpha = 1; } g.restore();
    var f = still ? 1 : sm(4.8, 5.8, T), R = st ? ropes(st.C) : []; if (f > 0) for (var k = 0; k < 10; k++) { i = ORD[k]; var fx = W / 2 + (k - 4.5) * W * 0.092, fy = H * 0.803 - Math.pow((k - 4.5) / 4.5, 2) * 12, here = R[i] && R[i].by !== 'hero'; glow(g, fx, fy - 6, here ? 20 : 8, AR.WCOL[WHO[i].c], (here ? 0.5 : 0.35) * f); if (here) { g.globalAlpha = f; AR.flag(g, fx, fy, 32, WHO[i].c, 1, 1, 1); g.globalAlpha = 1; } }
  } };
// ④ 셋째 「대열 정비!」 뒤: 열 세계가 한 줄 (본편의 큰 그림 oneLine). 어두운 데서 밝아지며 멀어진다
FILM.line = { beats: [], still: 9, cues: [[0.05, function () { A('prFoot'); }], [0.35, function () { A('prFoot'); }], [0.6, function () { A('prFoot'); }], [0.8, function () { A('prFoot'); }], [0.95, function () { A('prCrowd', 0.8); }]],
  start: function (me) { me.big = Math.max(0, me.caps.length - 1) * P.cap; },
  draw: function (g, W, H, T, still, me) {
    var im = once('oneLine' + Math.round(W) + 'x' + Math.round(H), function () { var F = DS.sceneFlat('oneLine', {}, { w: Math.round(W), h: Math.round(H), dpr: Math.min(lite() ? 1 : 2, window.devicePixelRatio || 1) }); return F ? F.pic : cvs(2, 2); }), b = me.big || 0, q = still ? 1 : sm(b - 0.4, b + 1.2, T), z = still ? 1 : 1.2 - 0.2 * sm(0, b + 3, T); g.drawImage(im, W / 2 - W * z / 2, H * 0.56 - H * 0.56 * z, W * z, H * z);
    g.fillStyle = 'rgba(5,3,14,' + (0.66 * (1 - q)).toFixed(3) + ')'; g.fillRect(0, 0, W, H); if (q > 0 && !me.hit) { me.hit = 1; A('prCrowd', 1.3); A('prHorn'); buzz([30, 20, 60]); } var l = g.createLinearGradient(0, H * 0.7, 0, H); l.addColorStop(0, 'rgba(5,3,14,0)'); l.addColorStop(0.35, 'rgba(5,3,14,.72)'); l.addColorStop(1, 'rgba(5,3,14,.9)'); g.fillStyle = l; g.fillRect(0, H * 0.7, W, H * 0.3);
  } };
// ⑤ 일곱 글자: 왕이 등 뒤의 문을 닫으려 한다. 일곱 사람이 줄을 걸고 한 글자씩 외치며 당겨 연다 (me.p 0..1 = 열린 만큼 · final.js 가 DS.seven 을 이 위에 얹는다)
FILM.pull = { beats: [], still: 2, start: function (me) { bgm(null); A('prDoor'); A('prLow'); me.p = 0; me.pv = 0; me.jolt = 0; }, cues: [[1.3, function () { A('prShut'); }]],
  draw: function (g, W, H, T, still, me) {
    var cl0 = still ? 1 : 0.25 + 0.75 * sm(0.2, 1.4, T), k, q, d = me.pdt == null ? 0 : Math.min(0.06, T - me.pdt); me.pdt = T; me.pv += (me.p - me.pv) * (still ? 1 : Math.min(1, d * 9)); me.jolt = Math.max(0, me.jolt - d * 3); var c = me.p > 0 || me.done7 ? 1 - me.pv : cl0, li = Math.max(0, me.pv);
    sky(g, W, H, [[0, '#04030b'], [0.5, '#0d0a1c'], [0.66, '#241430'], [1, '#07050d']]); specks(g, W, H, 0.5); var S = Math.min(W / 190, H / 330), gx = W / 2, gy = H * 0.2 + me.jolt * 5;
    g.save(); g.translate(gx, gy); g.scale(S, S); glow(g, 0, 60, 70 + 60 * li, '#ffb878', 0.55 * li); if (DS.prologueKit) DS.prologueKit.gate(g, 0, 0, Math.min(0.995, c), 0, true); if (li > 0.01) { var gw = 40 * (1 - c); q = g.createLinearGradient(0, 14, 0, 80); q.addColorStop(0, 'rgba(255,140,96,.75)'); q.addColorStop(1, 'rgba(255,232,176,1)'); g.fillStyle = q; g.fillRect(-gw, 14, gw * 2, 66); }
    g.restore(); if (li > 0.01) { g.save(); g.globalCompositeOperation = 'lighter'; q = g.createLinearGradient(0, gy + 80 * S, 0, H * 0.8); q.addColorStop(0, 'rgba(255,190,120,' + (0.34 * li).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,190,120,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(gx - 40 * (1 - c) * S, gy + 80 * S); g.lineTo(gx + 40 * (1 - c) * S, gy + 80 * S); g.lineTo(gx + W * 0.62 * li, H * 0.8); g.lineTo(gx - W * 0.62 * li, H * 0.8); g.fill(); g.restore(); }
    var im = kingBig(), kh = 88 * S, kw = im ? kh * im.width / im.height : 0; if (im) g.drawImage(im, gx - kw / 2, gy + 108 * S - kh, kw, kh);
    var L = [3, 4, 5, 6, 7, 8, 9]; for (k = 0; k < 7; k++) { var i = L[k], x = W / 2 + (k - 3) * W * 0.133, y = H * 0.665 - Math.abs(k - 3) * 5 + (me.on === k ? -me.jolt * 10 : 0), side = k < 3 ? -1 : k > 3 ? 1 : 0, lx = gx + (side || 1) * (Math.min(38, 40 * (1 - c) + 16 + (k % 3) * 7)) * S, ly = gy + (34 + (k % 3) * 12) * S; beam(g, x, y - W * 0.1, lx, ly, AR.WCOL[WHO[i].c], [[5, me.on === k ? 0.4 : 0.14], [1.8, 0.95]]); stand(g, i, x, y, W * 0.15); }
  } };
// ⑥ 마지막 일격: 소리가 다 멎고, 줄 열 가닥이 한꺼번에 팽팽해진다. 왕은 터지지 않는다. 무릎을 꿇는다
FILM.last = { beats: [3.4], still: 5.4, start: function () { bgm(null); }, calmSnd: function () { A('mon_bell'); if (fm && fm.o.at) fm.o.at(1); },
  cues: ORD.map(function (n, k) { return [0.4 + k * 0.13, function () { A('prStar', k); A('prDrum', k); buzz(12); }]; }).concat([[1.9, function () { A('mon_bell'); A('boom'); buzz([70, 40, 160]); }], [2.6, function (me) { if (me.o.at) me.o.at(0); }], [2.9, function () { A('prStep'); }], [3.9, function (me) { if (me.o.at) me.o.at(1); }], [4.6, function () { A('prWind'); }]]),
  draw: function (g, W, H, T, still) {
    var red = still ? 1 : sm(3.2, 5.2, T), dk = still ? 1 : sm(0, 0.4, T), i, k, hz = H * 0.58, q; g.fillStyle = '#05030b'; g.fillRect(0, 0, W, H); specks(g, W, H, 0.5 * dk);
    if (red > 0) { q = g.createLinearGradient(0, hz - H * 0.36, 0, hz); q.addColorStop(0, 'rgba(120,40,80,0)'); q.addColorStop(0.7, 'rgba(206,70,62,' + (0.5 * red).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,170,96,' + (0.85 * red).toFixed(3) + ')'); g.fillStyle = q; g.fillRect(0, hz - H * 0.36, W, H * 0.36); } g.fillStyle = '#0b0714'; g.fillRect(0, hz, W, H - hz);
    var im = kingBig(), kn = still ? 1 : sm(2.2, 3.2, T), h = Math.min(H * 0.44, W * 0.95), w = im ? h * im.width / im.height : 0, x = W / 2, y = H * 0.67, cy = y - h * 0.56 * (1 - 0.2 * kn); if (im) { glow(g, x, y - h * 0.56, W * 0.7, '#fff0c0', 0.35 * dk * (1 - 0.6 * red)); g.globalAlpha = dk; g.save(); g.translate(x, y); g.transform(1, 0, 0.05 * kn, 1 - 0.2 * kn, 0, 0); g.drawImage(im, -w / 2, -h * 0.97, w, h); if (kn > 0) { g.fillStyle = 'rgba(12,9,20,' + (0.82 * kn).toFixed(3) + ')'; g.beginPath(); g.ellipse(0, -h * 0.665, w * 0.1, h * 0.04, 0, 0, PI2); g.fill(); } g.restore(); g.globalAlpha = 1; }
    var off = still ? 1 : sm(2.6, 3.6, T); for (k = 0; k < 10; k++) { i = ORD[k]; var on = still ? 1 : sm(0.4 + k * 0.13, 0.55 + k * 0.13, T), fx = W / 2 + (k - 4.5) * W * 0.1, fy = H * 0.8 - Math.pow((k - 4.5) / 4.5, 2) * H * 0.045; if (on > 0 && off < 1) { g.save(); g.globalCompositeOperation = 'lighter'; beam(g, fx, fy - 14, fx + (x + (k - 4.5) * 4 - fx) * on, fy - 14 + (cy - fy + 14) * on, AR.WCOL[WHO[i].c], [[13, 0.14 * (1 - off)], [4.6, 0.75 * (1 - off)], [1.5, 1 - off, '#ffffff']]); g.restore(); } g.globalAlpha = dk; AR.flag(g, fx, fy + 16, Math.min(60, W * 0.15), WHO[i].c, still ? 1 : T, 1, k < 5 ? -1 : 1); g.globalAlpha = 1; }
    if (!still && T > 1.9 && T < 2.7) { g.fillStyle = 'rgba(255,253,242,' + (0.5 * (1 - (T - 1.9) / 0.8)).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
  } };

// ───────── 단추 ─────────
//   opt: { label, hint, wait 5초 손이 없을 때의 안내, hold 누를 때까지 싸움을 멈춘다, auto 저절로 답하는 ms (0 = 기다린다) }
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
// 맺음의 「꼬끼오!」: 해가 뜬다. 뒤에서 본 열 깃발과 한빛탑 (storypic.js 의 pic: 'tenSun')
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
