// 계승식 (6.9.0 · 주인의 말: 「부대 탭에 출전 옆에 물려주기 버튼, 예전에 있던 넘기기를 더 웅장하게」)
//   맹주를 물려줄 때의 큰 장면. 규칙은 handover.js 그대로다(DS.nkDo). 여기는 다 정해진 뒤에 보여 주기만 한다: 저장을 읽지도 쓰지도 않는다.
//   ① 열 깃발이 북소리에 맞춰 선다 → ② 옛 맹주가 깃발을 들고 나온다 → ③ 마지막 말 → ④ 새 맹주가 무릎을 꿇고 받는다 (빛이 터지고 깃발이 커진다)
//   → ⑤ 옛 맹주가 별이 된다 → ⑥ 부대가 일어선다 「대열 정비!」 → ⑦ 새 맹주의 이름.
//   누르면 다음 대목으로 넘어간다. 움직임 줄이기 · 짧은 연출 · 연출 끄기에서는 예전 장면(cine.js 'handover')이나 끝 창으로 간다.
//   화면을 좌우로 흔들지 않는다 (북이 울릴 때 위아래로 조금만).
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.PASS = { at: [0, 3.0, 5.2, 7.6, 10.6, 13.2, 15.4], end: 20, guard: 1.6, flags: 10 };
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc, cur = null;
function sfx(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function out(x) { x = clamp(x) - 1; return x * x * x + 1; }
function mix(a, b, t) { return a + (b - a) * t; }
DS.passOK = function () { return !!(DS.CINE && !(U.calm && U.calm()) && !G.quiet && !(DS.cineMode && DS.cineMode() !== 'full') && !DS.PASS.off); };
var busy0 = DS.cineBusy; DS.cineBusy = function () { return !!cur || !!(busy0 && busy0()); };
DS.passState = function () { return cur ? { t: cur.t, beat: cur.beat, end: !!cur.done } : null; };
DS.passSeek = function (t) { if (cur) { cur.t = t; cur.last = performance.now(); } };      // 시험용
// ev: handover.js 가 만든 것 (old · por[0] · names · say · chat · by · fc · fc0) · folk: 함께 선 사람들의 그림 [html]
DS.passScene = function (ev, folk, done) {
  if (cur) return null;
  var el = U.h('<div class="passcine" role="dialog" aria-label="' + esc(ev.title || '계승') + '"><canvas></canvas><div class="pc-src" aria-hidden="true"><span>' + ev.old + '</span><span>' + ev.por[0] + '</span>' + (folk || []).map(function (h) { return '<span>' + h + '</span>'; }).join('') + '</div>' +
    '<p class="pc-line" aria-live="polite"></p><p class="pc-cry" aria-hidden="true"></p><div class="pc-name" hidden><small>새 맹주</small><b>' + esc(ev.names[1]) + '</b><i></i><span>' + esc(ev.sub || '') + '</span>' + (ev.chat ? '<q>' + esc(ev.chat) + '</q><em>' + esc(ev.by || '') + '</em>' : '') + '</div><small class="pc-tap">누르면 넘어간다</small></div>');
  (document.getElementById('app') || document.body).appendChild(el); U.hydrate(el);
  var cv = el.querySelector('canvas'), g = cv.getContext('2d'), line = el.querySelector('.pc-line'), cry = el.querySelector('.pc-cry'), name = el.querySelector('.pc-name');
  var src = [].map.call(el.querySelectorAll('.pc-src > span'), function (s) { return s.querySelector('canvas,img') || null; });
  var cols = Object.keys(DS.FLAG || {}).slice(0, P.flags).map(function (k) { return DS.FLAG[k]; }), fc = ev.fc || '#d8b45a';
  var S = cur = { t: 0, beat: -1, last: performance.now(), done: false, raf: 0, W: 0, H: 0, parts: [], hit: 0, fl: 0 }, stars = [], i;
  for (i = 0; i < 90; i++) stars.push([Math.random(), Math.random() * 0.62, 0.4 + Math.random() * 1.3, Math.random() * 6]);
  function size() { var r = el.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); S.W = r.width || innerWidth; S.H = r.height || innerHeight; cv.width = Math.round(S.W * d); cv.height = Math.round(S.H * d); g.setTransform(d, 0, 0, d, 0, 0); g.imageSmoothingEnabled = true; }
  size(); window.addEventListener('resize', size);
  function say(t) { if (line.textContent === t) return; line.classList.remove('on'); line.textContent = t; if (t) { void line.offsetWidth; line.classList.add('on'); } }
  function shout(t) { cry.textContent = t; cry.classList.remove('on'); void cry.offsetWidth; cry.classList.add('on'); }
  function puff(n, x, y, c, o) { for (var j = 0; j < n && S.parts.length < 240; j++) { var a = (o && o.a != null ? o.a : Math.random() * 6.283) + (Math.random() - 0.5) * (o && o.sp != null ? o.sp : 6.283), v = (o && o.v || 60) * (0.4 + Math.random()); S.parts.push({ x: x + (Math.random() - 0.5) * (o && o.w || 4), y: y + (Math.random() - 0.5) * (o && o.h || 4), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o && o.g || 0, l: o && o.l || 1, m: o && o.l || 1, r: (o && o.r || 2) * (0.6 + Math.random() * 0.8), c: Array.isArray(c) ? c[j % c.length] : c, k: o && o.k || 0 }); } }
  // ── 대목 ──
  function enter(b) {
    S.beat = b;
    if (b === 0) { say('깃발 열이 선다.'); if (DS.Audio && DS.Audio.duck) try { DS.Audio.duck(16, 2200); } catch (x) {} }
    else if (b === 1) { say(ev.names[0] + DS.josa(ev.names[0], '이가').slice(ev.names[0].length) + ' 깃발을 들고 나온다.'); sfx('level'); }
    else if (b === 2) say(ev.say || '「뒤를 부탁한다.」');
    else if (b === 3) { say(''); sfx('swell'); }
    else if (b === 4) { sfx('holy'); say(ev.names[0] + DS.josa(ev.names[0], '은는').slice(ev.names[0].length) + ' 별이 되었다.'); }
    else if (b === 5) { say(''); shout('대열 정비!'); sfx('slam'); setTimeout(function () { if (cur === S) sfx('promo'); }, 260); }
    else if (b === 6) { cry.classList.remove('on'); name.hidden = false; el.classList.add('pc-won'); sfx('fuse'); setTimeout(function () { if (cur === S) sfx('rare'); }, 420); }
  }
  // ── 그리기 ──
  function cloth(x, y, h, c, up, big, t0) {      // 깃대와 천. up 0→1 선다
    var s = big || 1, ph = h * s, top = y - ph * up, w = 26 * s, fh = 34 * s, n = 9, j, wv;
    if (up <= 0) return;
    g.fillStyle = '#1a1220'; g.fillRect(x - 2 * s, top - 3, 4 * s, ph * up + 3); g.fillStyle = '#b98a4a'; g.fillRect(x - 1 * s, top - 2, 2 * s, ph * up + 2);
    g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x, top - 4 * s, 3 * s, 0, 6.3); g.fill();
    var gr = g.createLinearGradient(x, top, x + w, top); gr.addColorStop(0, shade(c, -0.25)); gr.addColorStop(0.45, c); gr.addColorStop(1, shade(c, -0.35));
    g.beginPath(); g.moveTo(x, top + 2);
    for (j = 0; j <= n; j++) { wv = Math.sin(S.t * 3.2 + j * 0.75 + t0) * 2.4 * s * (j / n); g.lineTo(x + w * j / n, top + 2 + wv); }
    for (j = n; j >= 0; j--) { wv = Math.sin(S.t * 3.2 + j * 0.75 + t0 + 0.4) * 2.8 * s * (j / n); g.lineTo(x + w * j / n - (j === n ? 5 * s : 0), top + 2 + fh + wv); }
    g.closePath(); g.fillStyle = gr; g.fill(); g.lineWidth = 1.2 * s; g.strokeStyle = '#ffe2a0'; g.stroke();
  }
  function shade(c, k) { var m = /^#?([0-9a-f]{6})$/i.exec(c || ''); if (!m) return c; var n = parseInt(m[1], 16), f = function (v) { return Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); }; return 'rgb(' + f(n >> 16) + ',' + f(n >> 8 & 255) + ',' + f(n & 255) + ')'; }
  function man(im, x, y, s, a, o) {      // 발이 (x, y)
    if (!im || a <= 0) return; var w = im.width || im.naturalWidth || 32, h = im.height || im.naturalHeight || 32, k = s / Math.max(w, h); if (!w) return;
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale((o && o.flip ? -1 : 1) * k, k * (o && o.sq || 1)); if (o && o.dark) g.filter = 'brightness(' + o.dark + ')'; g.drawImage(im, -w / 2, -h * 0.97); g.restore();
  }
  function glow(x, y, r, c, a) { if (a <= 0) return; var gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
  function paint(dt) {
    var t = S.t, W = S.W, H = S.H, A = P.at, cx = W / 2, gy = H * 0.7, u = Math.min(1.5, Math.max(0.78, Math.min(W / 350, H / 700))), j, k;
    var won = ease((t - A[5]) / 1.4), lift = S.hit > 0 ? Math.sin(S.hit * 28) * S.hit * 9 : 0; S.hit = Math.max(0, S.hit - dt * 2.4); S.fl = Math.max(0, S.fl - dt * 0.9);
    g.save(); g.clearRect(0, 0, W, H);
    // 하늘: 까만 밤에서 새벽으로
    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, won > 0 ? mixC('#070612', '#1c2a58', won) : '#070612'); sky.addColorStop(0.5, mixC('#171029', '#7a4668', won)); sky.addColorStop(0.68, mixC('#2a1a33', '#f0a35c', won)); sky.addColorStop(1, '#0a0711'); g.fillStyle = sky; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff'; for (j = 0; j < stars.length; j++) { k = stars[j]; g.globalAlpha = ease(t / 1.2) * (0.35 + 0.35 * Math.sin(t * 2 + k[3])) * (1 - won * 0.6); g.fillRect(k[0] * W, k[1] * H, k[2], k[2]); } g.globalAlpha = 1;
    glow(cx, gy - 20 * u, W * 0.75, 'rgba(255,190,110,.55)', 0.18 + won * 0.6);
    // 옛 맹주의 별
    if (t > A[4]) { var su = ease((t - A[4]) / 2.0), sx = cx - 34 * u * (1 - su), sy = mix(gy - 50 * u, H * 0.13, su), tw = 0.8 + 0.2 * Math.sin(t * 5); glow(sx, sy, (26 + 30 * su) * u, 'rgba(255,240,200,.95)', clamp((t - A[4]) / 0.4) * tw); g.fillStyle = '#fffbe6'; star(sx, sy, (4 + 5 * su) * u * tw); if (su < 1 && Math.random() < 0.8) puff(2, sx, sy, ['#ffe9b0', '#ffffff'], { v: 18, l: 0.9, r: 1.6, g: 26 }); }
    g.translate(0, lift);
    // 한빛탑과 언덕
    var tx = cx, tb = gy - 6 * u; glow(tx, tb - 172 * u, 120 * u, 'rgba(150,130,255,.8)', 0.28 * ease(t / 2)); g.save(); g.translate(tx, tb); g.scale(1.45, 1.45); g.translate(-tx, -tb); g.fillStyle = mixC('#1c1630', '#33234a', won); g.beginPath(); g.moveTo(tx - 9 * u, tb); g.lineTo(tx - 3.4 * u, tb - 190 * u); g.lineTo(tx + 3.4 * u, tb - 190 * u); g.lineTo(tx + 9 * u, tb); g.fill(); g.beginPath(); g.ellipse(tx, tb - 150 * u, 26 * u, 7 * u, 0, 0, 6.3); g.fill(); g.beginPath(); g.ellipse(tx, tb - 162 * u, 17 * u, 5 * u, 0, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(255,217,138,' + (0.35 + 0.25 * Math.sin(t * 2)) + ')'; g.lineWidth = 1; for (j = 0; j < 3; j++) { g.beginPath(); g.ellipse(tx, tb - (60 + j * 34) * u, (9.5 - j * 1.6) * u, 2.6 * u, 0, 0, 6.3); g.stroke(); } g.restore();
    g.beginPath(); g.moveTo(0, gy + 14 * u); g.quadraticCurveTo(cx, gy - 34 * u, W, gy + 14 * u); g.lineTo(W, H + 40); g.lineTo(0, H + 40); g.fillStyle = mixC('#120d1c', '#3b2536', won); g.fill();
    // 열 깃발: 바깥에서 안으로 두 개씩
    for (j = 0; j < 5; j++) { var at = 0.35 + j * 0.5, up = out((t - at) / 0.32), off = (W * 0.46 - j * W * 0.076), yy = gy + (10 - j * 3) * u, z = (1.28 - j * 0.09) * u; if (t >= at && !S['f' + j]) { S['f' + j] = 1; S.hit = 1; sfx(j === 4 ? 'slam' : 'step'); if (j < 4) sfx('slam'); puff(10, cx - off, yy, '#8a7a90', { v: 40, l: 0.7, g: 60, a: -1.57, sp: 2.4 }); puff(10, cx + off, yy, '#8a7a90', { v: 40, l: 0.7, g: 60, a: -1.57, sp: 2.4 }); }
      var hi = won * 10 * u; cloth(cx - off - 10 * u, yy - hi, 118, cols[j * 2 % cols.length], up, z, j); cloth(cx + off - 10 * u, yy - hi, 118, cols[(j * 2 + 1) % cols.length], up, z, j + 3); }
    // 단
    g.fillStyle = '#1d1626'; for (j = 0; j < 3; j++) { g.fillStyle = ['#2a2034', '#352940', '#43344e'][j]; rr(cx - (96 - j * 20) * u, gy - (4 + j * 8) * u, (192 - j * 40) * u, 10 * u, 3); g.fillStyle = 'rgba(255,217,138,' + (0.18 + 0.4 * won) + ')'; g.fillRect(cx - (92 - j * 20) * u, gy - (4 + j * 8) * u, (184 - j * 40) * u, 1); }
    var fy = gy - 20 * u, sz = 96 * u, pass = ease((t - A[3] - 0.7) / 1.2), given = t >= A[3] + 1.5;
    // 옛 맹주
    var ox = mix(-50, cx - 34 * u, out((t - A[1]) / 1.7)), step = t > A[1] && t < A[1] + 1.6 ? -Math.abs(Math.sin(t * 9)) * 4 * u : 0, oa = 1 - ease((t - A[4] + 0.2) / 1.1);
    if (t > A[1] && oa > 0) { glow(ox, fy - 40 * u, 70 * u, fc, 0.25 + 0.5 * ease((t - A[3]) / 0.8) * (1 - pass)); man(src[0], ox, fy + step - (1 - oa) * 26 * u, sz, oa); if (t > A[4] - 0.2 && Math.random() < 0.9) puff(4, ox, fy - 40 * u, ['#fff3c4', '#ffd98a', '#ffffff'], { v: 34, l: 1.5, r: 2.2, g: -46, w: 36 * u, h: 62 * u }); }
    // 새 맹주: 오른쪽에서 올라와 무릎을 꿇고, 받은 뒤 가운데로 나와 선다
    var nIn = out((t - A[3] + 1.0) / 1.2), nx = mix(W + 50, cx + 36 * u, nIn), kneel = ease((t - A[3] + 0.1) / 0.35) * (1 - ease((t - A[3] - 1.9) / 0.5)), rise = ease((t - A[4]) / 1.6); nx = mix(nx, cx, rise);
    if (t > A[3] - 1.0) { var ns = sz * (1 + 0.3 * rise); glow(nx, fy - 40 * u, 90 * u, fc, given ? 0.7 : 0.1); man(src[1], nx, fy + (t < A[3] ? -Math.abs(Math.sin(t * 9)) * 4 * u : 0), ns, clamp((t - A[3] + 1.0) / 0.3), { flip: rise < 0.6, sq: 1 - kneel * 0.24 }); }
    // 큰 깃발: 옛 맹주의 손에서 새 맹주의 손으로
    if (t > A[1]) { var hx = ox + 17 * u, bx = mix(hx, nx - (rise < 0.6 ? 17 : -22) * u, pass), bs = (1.05 + 0.75 * ease((t - A[3] - 1.5) / 0.5)) * u, by = fy + 2 * u - Math.sin(pass * 3.1416) * 26 * u; cloth(bx, by, 112, given ? fc : '#8f8894', 1, bs, 1.5); if (t > A[3] && t < A[3] + 1.6) { for (j = 0; j < 2; j++) { k = Math.random(); S.parts.push({ x: mix(ox, nx, k * 0.3), y: fy - 44 * u, vx: (nx - ox) * 1.3, vy: -30 + Math.random() * 60, g: 0, l: 0.7, m: 0.7, r: 2.4, c: j ? '#fff0b8' : fc, k: 1 }); } } }
    if (given && !S.gave) { S.gave = 1; S.hit = 1; S.fl = 1; sfx('slam'); sfx('promo'); puff(90, nx, fy - 60 * u, ['#fff6d0', '#ffd98a', fc, '#ffffff'], { v: 190, l: 1.4, r: 3, g: 90 }); }
    if (S.gave) { var rq = (t - A[3] - 1.5) / 1.1; if (rq < 1) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = (1 - rq) * 0.8; g.lineWidth = 6 * (1 - rq) + 1; g.strokeStyle = '#ffe9b0'; g.beginPath(); g.ellipse(cx, fy, W * 0.75 * out(rq), W * 0.22 * out(rq), 0, 0, 6.3); g.stroke(); g.restore(); } }
    // 부대: 아래에서 일어선다
    if (t > A[5] - 0.1 && src.length > 2) { var n = src.length - 2, cu = out((t - A[5]) / 0.7); for (j = 0; j < n; j++) { var row = j % 2, px = W * ((j + 0.5) / n), jump = Math.max(0, Math.sin((t - A[5]) * 6 - j * 0.5)) * 8 * u * (t < A[5] + 2.4 ? 1 : 0.35); man(src[2 + j], px, mix(H + 90 * u, gy + (92 + row * 34) * u, cu) - jump, 88 * u, 1, { flip: px > cx }); } }
    if (t > A[5] && Math.random() < 0.55) puff(1, Math.random() * W, -6, ['#ffd98a', '#ff9d7a', '#fff3c4', fc], { v: 26, l: 4.5, r: 2.6, g: 22, a: 1.57, sp: 1, k: 2 });
    if (t > A[6] && t < A[6] + 2.6 && Math.random() < 0.09) { var qx = W * (0.14 + Math.random() * 0.72), qy = H * (0.1 + Math.random() * 0.22); puff(34, qx, qy, [cols[Math.floor(Math.random() * cols.length)], '#fff3c4'], { v: 96, l: 1.3, r: 2.2, g: 46 }); sfx('star'); }
    // 알갱이
    for (j = S.parts.length - 1; j >= 0; j--) { var p = S.parts[j]; p.l -= dt; if (p.l <= 0) { S.parts.splice(j, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt + (p.k === 2 ? Math.sin(t * 3 + j) * 0.5 : 0); p.y += p.vy * dt; if (p.k !== 1) { p.vx *= 1 - dt * 1.4; } g.globalAlpha = Math.min(1, p.l / p.m * 1.6); g.fillStyle = p.c; if (p.k === 2) g.fillRect(p.x, p.y, p.r * 1.8, p.r); else { g.beginPath(); g.arc(p.x, p.y, p.r * (0.4 + 0.6 * p.l / p.m), 0, 6.3); g.fill(); } } g.globalAlpha = 1;
    g.restore();
    if (S.fl > 0) { g.globalAlpha = Math.min(1, S.fl * S.fl * 1.1); g.fillStyle = '#fffdf2'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    if (t < 0.5) { g.globalAlpha = 1 - t / 0.5; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.fill(); }
  function star(x, y, r) { g.beginPath(); for (var a = 0; a < 8; a++) { var q = a % 2 ? r * 0.36 : r; g.lineTo(x + Math.cos(a * 0.7854 - 1.5708) * q, y + Math.sin(a * 0.7854 - 1.5708) * q); } g.closePath(); g.fill(); }
  function mixC(a, b, k) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), f = function (s) { return Math.round(mix(x >> s & 255, y >> s & 255, k)); }; return 'rgb(' + f(16) + ',' + f(8) + ',' + f(0) + ')'; }
  // ── 흐름 ──
  function tick(now) {
    if (cur !== S) return; if (!el.isConnected) { finish(); return; }
    var dt = Math.max(0, Math.min(0.05, (now - S.last) / 1000)); S.last = now;
    if (!document.hidden) { S.t += dt; while (S.beat + 1 < P.at.length && S.t >= P.at[S.beat + 1]) enter(S.beat + 1); try { paint(dt); } catch (x) { if (DS.DEBUG) throw x; finish(); return; } if (S.t >= P.end) { finish(); return; } }
    S.raf = requestAnimationFrame(tick);
  }
  function finish() { if (S.done) return; S.done = true; cancelAnimationFrame(S.raf); window.removeEventListener('resize', size); el.classList.add('out'); setTimeout(function () { el.remove(); if (cur === S) cur = null; if (done) done(); }, 320); }
  function next() {      // 누르면 다음 대목. 마지막 이름이 뜬 뒤에는 끝낸다
    if (S.t < P.guard || S.done) return; var b = S.beat + 1;
    if (b >= P.at.length) { if (S.t > P.at[P.at.length - 1] + 1) finish(); return; }
    for (var j = 0; j < 5; j++) S['f' + j] = 1; if (b > 3 && !S.gave) { S.gave = 1; S.fl = 0.6; sfx('promo'); } S.t = P.at[b]; S.last = performance.now();
  }
  el.addEventListener('click', next); el.tabIndex = -1; el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); next(); } }); try { el.focus({ preventScroll: true }); } catch (x) {}
  S.el = el; S.finish = finish; S.next = next; S.raf = requestAnimationFrame(tick); return S;
};
DS.passEnd = function () { if (cur) cur.finish(); };
var css = document.createElement('style'); css.id = 'passCss';
css.textContent = '.passcine{position:fixed;inset:0;z-index:70;background:#05040a;overflow:hidden;cursor:pointer;outline:none;animation:pcIn .3s ease-out;touch-action:manipulation}.passcine.out{opacity:0;transition:opacity .3s}@keyframes pcIn{from{opacity:0}}.passcine canvas{position:absolute;inset:0;width:100%;height:100%}.passcine .pc-src{position:absolute;left:-9999px;top:0;visibility:hidden}.passcine .pc-src canvas{position:static;width:auto;height:auto}' +
  '.pc-line{position:absolute;left:20px;right:20px;top:max(17%,96px);margin:0;text-align:center;color:#fff3d8;font:600 19px/1.6 var(--f-head,var(--f-ui));text-shadow:0 2px 12px #000,0 0 2px #000;word-break:keep-all;text-wrap:balance;opacity:0}.pc-line.on{animation:pcLine .7s ease-out both}@keyframes pcLine{from{opacity:0;transform:translateY(8px);filter:blur(4px)}to{opacity:1}}' +
  '.pc-cry{position:absolute;left:0;right:0;top:22%;margin:0;text-align:center;color:#fff7e0;font:900 clamp(38px,12vw,60px)/1.2 var(--f-head,var(--f-ui));letter-spacing:.02em;text-shadow:0 4px 0 #7a2a1a,0 0 30px #ff9d4a;opacity:0;pointer-events:none}.pc-cry.on{animation:pcCry 2.1s cubic-bezier(.2,1.4,.3,1) both}@keyframes pcCry{0%{opacity:0;transform:scale(2.4)}16%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1.06)}}' +
  '.pc-name{position:absolute;left:18px;right:18px;top:max(9%,54px);display:grid;justify-items:center;text-align:center;gap:3px}.pc-name[hidden]{display:none}.pc-name small{color:#ffe0a0;font:700 16px/1.3 var(--f-ui);letter-spacing:.42em;text-indent:.42em;text-shadow:0 1px 6px #000}.pc-name b{font:900 clamp(40px,12.5vw,62px)/1.16 var(--f-head,var(--f-ui));color:#ffe9b8;background:linear-gradient(180deg,#fffbe8 20%,#ffd36a 55%,#c98524);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #4a1c0a) drop-shadow(0 0 18px rgba(255,190,90,.7));word-break:keep-all;animation:pcStamp .55s cubic-bezier(.2,1.5,.35,1) both}@keyframes pcStamp{from{opacity:0;transform:scale(2.2)}}' +
  '.pc-name i{width:min(260px,70%);height:2px;margin:6px 0 4px;background:linear-gradient(90deg,transparent,#ffd98a,transparent);animation:pcRule .8s ease-out .35s both}@keyframes pcRule{from{transform:scaleX(0)}}.pc-name span{color:#ffeccb;font:500 15px/1.5 var(--f-ui);text-shadow:0 1px 6px #000;word-break:keep-all;text-wrap:balance}.pc-name q{margin-top:12px;padding:8px 14px;border-radius:14px;background:rgba(20,14,30,.72);color:#fff;font:500 15px/1.5 var(--f-ui);quotes:none;animation:pcLine .6s ease-out 1.1s both}.pc-name em{color:#d8cbb4;font:normal 500 12px/1.5 var(--f-ui);animation:pcLine .6s ease-out 1.2s both}' +
  '.pc-tap{position:absolute;left:0;right:0;bottom:max(18px,env(safe-area-inset-bottom,0px));text-align:center;color:#d9cfe6;font-size:12px;opacity:.75;text-shadow:0 1px 4px #000}@media (max-height:560px){.pc-line{top:12%}.pc-name{top:4%}.pc-name q{margin-top:4px}}';
(document.head || document.documentElement).appendChild(css);
})();
