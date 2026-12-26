// 세로 그대로(upright.js) 시험의 무대: 같은 씨앗과 손으로 돌리는 시계로 게임을 열어 화면을 차례로 돈다. 두 창(누운 것과 세운 것, 고치기 전과 뒤)을 그림과 상자로 견준다.
//   const S = require('./portrait_scenes.js');  const g = await S.open(browser, url, { w, h, angle });  await S.tour(g, async (name) => { … });
'use strict';
const S = module.exports = {};
const quiet = /Failed to load resource|net::ERR_|favicon/;
S.open = async (browser, url, o) => {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: o.w, height: o.h }, deviceScaleFactor: o.dsf || 2, isMobile: o.mobile !== false, hasTouch: o.mobile !== false }, o.ctx || {}));
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(String(e && e.stack || e).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !quiet.test(m.text())) errs.push(m.text().slice(0, 400)); });
  await page.route(/^https?:/, r => /127\.0\.0\.1|localhost/.test(r.request().url()) ? r.continue() : r.abort());
  if (o.clock !== false) { await ctx.clock.install({ time: new Date('2026-12-20T05:00:00Z') }); await ctx.clock.pauseAt(new Date('2026-12-20T05:00:01Z')); }
  await page.addInitScript(([a, clock]) => {
    let s = 20261225; window.__seed = n => { s = n; };
    Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    if (clock) { const now = performance.now.bind(performance), raf = window.requestAnimationFrame, t0 = now(); performance.now = () => now() - t0; window.requestAnimationFrame = f => raf(t => f(t - t0)); }      // 멈춘 시계도 창마다 몇 밀리초 어긋나 있다: 0 부터 맞춘다
    if (a != null) (globalThis.DS = globalThis.DS || {}).uprightFake = a;
  }, [o.angle == null ? null : o.angle, o.clock !== false]);
  const g = { ctx, page, errs, o, ev: (f, a) => page.evaluate(f, a) };
  g.run = o.clock === false ? ms => page.waitForTimeout(ms) : ms => ctx.clock.runFor(ms);
  if (o.shut !== true) { await page.goto(url, { waitUntil: 'load' }); await S.boot(g); }
  return g;
};
S.boot = async (g) => {
  await g.page.waitForFunction(() => window.DS && DS.boot && document.querySelector('#s-title'), null, { timeout: 60000 });
  await g.ev(() => document.fonts.ready.then(() => 1)); await g.run(3000);
  await g.ev(() => { DS.prologueOff = true; DS.loginGate = null; });
};
// 게임 쪽 좌표를 진짜 화면 좌표로 (예전 판에는 DS.upright 가 없다)
S.at = (g, x, y) => g.ev(([x, y]) => DS.upright ? DS.upright.toScreen(x, y) : [x, y], [x, y]);
S.box = (g, sel) => g.ev((sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
// 손가락 하나 (CDP). 점은 게임 좌표로 준다. each 는 걸음마다 부른다
S.finger = async (g, pts, o) => {
  o = o || {}; const c = g.cdp || (g.cdp = await g.ctx.newCDPSession(g.page));
  for (let i = 0; i < pts.length; i++) { const [x, y] = await S.at(g, pts[i][0], pts[i][1]); await c.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x, y, id: 1 }] }); if (o.each) await o.each(i); }
  if (o.hold !== true) await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};
S.lift = (g) => g.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
S.line = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);

S.start = async (g) => {      // 새 판을 만들어 전민동으로 (여러 가문, 넉넉한 살림)
  await g.ev(() => { window.__seed(7); DS.startDrawOff = true; document.querySelector('#btnNew').click(); }); await g.run(500);
  await g.ev(() => { DS.wiStartForce = DS.wiStartPool(document.querySelector('.ncard.on').dataset.c)[0].id; document.querySelector('#goNew').click(); }); await g.run(900);
  await g.ev(() => { DS.G.quiet = true; DS.wiStartForce = null; if (DS.startDrawEnd) DS.startDrawEnd(); }); await g.run(400);
  await S.clear(g);
  await g.ev(() => {
    const s = DS.G.save; window.__seed(11); s.gold = 500000; s.opt.cine = 'off'; s.news = []; s.cineQ = [];
    for (let id = 1; id <= 6; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 5);
    DS.charList(s).forEach((c) => { const b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 30; b.exp = 0; } });
    DS.rebuildParty(); DS.ui.persist(); DS.ui.closeAll(); DS.enterZone('haemil');
  });
  await g.run(1500); await S.clear(g);
};
S.clear = async (g) => { for (let i = 0; i < 30 && await g.ev(() => { const o = document.querySelector('.ov.story'); if (!o) return 0; const k = o.querySelector('.skip'); (k || o).click(); return 1; }); i++) await g.run(400); await g.ev(() => DS.ui.closeAll()); await g.run(400); };
const open = (f) => async (g) => { await g.ev(() => { DS.ui.closeAll(); window.__seed(5); }); await g.run(300); await g.ev(f); await g.run(900); };
S.SCENES = [
  ['title', async () => {}],
  ['town', S.start],
  ['tab_party', open(() => { DS.openMenu('party'); })], ['tab_people', open(() => { DS.openMenu('people'); })], ['tab_bag', open(() => { DS.openMenu('bag'); })],
  ['tab_map', open(() => { DS.openMenu('map'); })], ['tab_online', open(() => { DS.openMenu('online'); })], ['tab_help', open(() => { DS.openMenu('help'); })], ['tab_opt', open(() => { DS.openMenu('opt'); })],
  ['forge', open(() => { DS.openShop('forge'); })], ['hall', open(() => { DS.openShop('merc'); })], ['item', open(() => { DS.openShop('item'); })], ['work', open(() => { DS.openTownWork(); })],
  ['lineage', open(() => { DS.openLineage('tree'); })], ['gate', open(() => { DS.openGate(DS.scn(7), null); })],
  ['story', open(() => { DS.G.quiet = false; DS.G.save.opt.cine = 'full'; DS.ui.story(DS.scn(3).intro, null, DS.scn(3).name, { shot: { id: 3, after: false } }); })],
  ['battle', async (g) => { await g.ev(() => { DS.G.quiet = true; DS.G.save.opt.cine = 'off'; }); await S.clear(g); await g.ev(() => { window.__seed(9); DS.ui.closeAll(); DS.startScenario(DS.scn(7)); DS.G.sim.hunt = true; }); await g.run(1200); await S.clear(g); await g.run(5000); await g.ev(() => { DS.G.pause = true; }); await g.run(400); }]
];
S.tour = async (g, each, only) => { for (const [n, f] of S.SCENES) { await f(g); if (!only || only.includes(n)) await each(n); } };
// 서막: 이름 칸 → 하늘 → 열 사람 (첫 누름을 기다리는 곳). 예전 창의 판을 비우고 다시 연다
S.prologue = async (g, each) => {
  const step = async ms => { if (g.o.clock === false) return g.run(ms); for (; ms > 0; ms -= 50) await g.ctx.clock.fastForward(50); };      // 한 걸음 0.05초 (서막이 한 번에 받는 가장 큰 걸음)
  for (let i = 0; i < 2; i++) { await g.ev(() => { try { localStorage.clear(); } catch (e) {} }); await g.page.reload({ waitUntil: 'load' }); await g.page.waitForFunction(() => window.DS && DS.boot && document.querySelector('#btnNew'), null, { timeout: 60000 }); await g.ev(() => document.fonts.ready.then(() => 1)); await g.run(2500); }
  await g.ev(() => { window.__seed(3); DS.loginGate = null; DS.prologueOff = false; DS.prologueForce = true; DS.PROLOGUE.adapt = false; document.querySelector('#btnNew').click(); }); await g.run(800);
  await each('name');
  await g.ev(() => { document.querySelector('.prol-nin').value = '찡규민'; document.querySelector('.prol-ngo').click(); }); await g.run(4000);
  await each('prol_sky');
  // 서막 길이는 고정이 아니다. 두 화면 모두 첫 깃발을 직접 올리기 직전까지 대사를 넘겨 같은 장면을 비교한다.
  await g.ev(() => { DS.PROLOGUE.every = 8; });
  const atFlag = () => g.ev(() => {
    const f = DS.prologueInfo();
    return !!(f && f.prompt && f.prompt.k === 'flag');
  });
  for (let i = 0; i < 240 && !await atFlag(); i++) {
    await g.ev(() => document.querySelector('.prol-card').click());
    await step(500);
  }
  if (!await atFlag()) throw Error('서막의 깃발 차례에 도달하지 못했다');
  await g.ev(() => { DS.PROLOGUE.every = 1; }); await g.run(300); await each('prol_battle');
};
S.shot = async (g, file) => {
  await g.page.waitForTimeout(120); await g.run(40);      // ResizeObserver 는 진짜 시간으로 온다: 늦게 온 크기 바꿈이 지운 캔버스를 한 번 더 그리게
  await g.ev(() => { document.getAnimations().forEach(a => { try { a.finish(); } catch (e) { try { a.cancel(); } catch (x) {} } }); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); });
  return g.page.screenshot({ path: file, animations: 'disabled', caret: 'hide' });
};
// 화면에 보이는 모든 칸의 자리와 크기 (게임 좌표)
S.boxes = (g) => g.ev(() => { const out = []; document.querySelectorAll('#app, #app *').forEach(e => { const r = e.getBoundingClientRect(); if (!r.width && !r.height) return; out.push([e.nodeName + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : ''), r.left, r.top, r.width, r.height]); }); return out; });
S.boxDiff = (a, b) => { const bad = []; if (a.length !== b.length) bad.push('칸 수 ' + a.length + ' ' + b.length); for (let i = 0; i < Math.min(a.length, b.length) && bad.length < 12; i++) { const p = a[i], q = b[i]; if (p[0] !== q[0]) { bad.push(i + ' ' + p[0] + ' ≠ ' + q[0]); break; } if ([1, 2, 3, 4].some(k => Math.abs(p[k] - q[k]) > 0.6)) bad.push(p[0] + ' ' + p.slice(1).map(n => n.toFixed(1)) + ' ≠ ' + q.slice(1).map(n => n.toFixed(1))); } return bad; };
// 그림 둘을 견준다. b 를 turn 도 돌린 뒤 a 와 맞댄다. 돌아간 글자는 가장자리의 번짐이 달라 3×3 을 고른 값으로 본다 (soft). 돌려주는 것: 다른 점의 비율과 가장 큰 차이
S.imgDiff = (page, a, b, turn, out) => page.evaluate(async ([a, b, turn, want]) => {
  const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/png;base64,' + s; });
  const A = await load(a), B = await load(b), w = A.width, h = A.height, mk = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const ca = mk(), cb = mk(), ga = ca.getContext('2d', { willReadFrequently: true }), gb = cb.getContext('2d', { willReadFrequently: true });
  ga.drawImage(A, 0, 0); gb.save(); if (turn === 90) { gb.translate(w, 0); gb.rotate(Math.PI / 2); } else if (turn === 270) { gb.translate(0, h); gb.rotate(-Math.PI / 2); } gb.drawImage(B, 0, 0); gb.restore();
  const p = ga.getImageData(0, 0, w, h).data, q = gb.getImageData(0, 0, w, h).data; let hard = 0, soft = 0, max = 0;
  const co = mk(), go = co.getContext('2d'), im = go.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4; let m = 0; for (let k = 0; k < 3; k++) m = Math.max(m, Math.abs(p[i + k] - q[i + k])); if (m) hard++; if (m > max) max = m;
    let s = 0; if (x && y && x < w - 1 && y < h - 1 && m) for (let k = 0; k < 3; k++) { let d = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const j = i + (v * w + u) * 4 + k; d += p[j] - q[j]; } s = Math.max(s, Math.abs(d) / 9); }
    if (s > 24) soft++; im.data[i] = Math.min(255, m * 4); im.data[i + 3] = 255;
  }
  let sheet = null; if (want) { const c = document.createElement('canvas'), W = Math.round(w / 2), HH = Math.round(h / 2); c.width = W * 3 + 20; c.height = HH; const g = c.getContext('2d'); go.putImageData(im, 0, 0); g.fillStyle = '#888'; g.fillRect(0, 0, c.width, c.height); g.drawImage(ca, 0, 0, W, HH); g.drawImage(cb, W + 10, 0, W, HH); g.drawImage(co, W * 2 + 20, 0, W, HH); sheet = c.toDataURL('image/png').split(',')[1]; }
  return { size: A.width + 'x' + A.height, hard: hard / (w * h), soft: soft / (w * h), max, sheet };
}, [a.toString('base64'), b.toString('base64'), turn || 0, !!out]).then(r => { if (r.sheet) require('fs').writeFileSync(out, Buffer.from(r.sheet, 'base64')); delete r.sheet; return r; });
