// 세로 그대로 (upright.js · 주인의 말 「세로고정이 기본이라고」): 휴대폰을 눕혀 844×390 이 되어도 게임은 세운 390×844 와 같다.
//   ① 모양: 누운 창의 그림을 반대로 돌려 세운 창의 그림과 맞댄다. 모든 칸의 자리(getBoundingClientRect)도 같아야 한다   ② 손: 누르고, 밀고, 끌고, 조이스틱을 움직이면 세운 것과 같은 일이 일어난다
//   ③ 하던 도중에 눕혔다 세워도 싸움, 창, 스크롤 자리가 그대로다   ④ 자판 · 태블릿 · 컴퓨터 · 뒤집은 180도는 건드리지 않는다 · 세우면 덧댄 것을 모두 떼어 낸다
//   PORT=a (모양 90도) · b (모양 270도, 몇 화면) · c (손) · d (도중에 돌리기와 그대로 둘 것). 비우면 모두. OUT 에 견준 그림(왼쪽 세운 것, 가운데 누운 것을 돌린 것, 오른쪽 차이)을 남긴다
//   PORT_ENGINE=webkit 이면 아이폰 사파리와 같은 엔진으로 돈다 (그 브라우저가 깔려 있을 때)
'use strict';
const path = require('path'), S = require('./portrait_scenes.js');
module.exports = async (page, shot, L, env) => {
  const A = L.assert, PART = process.env.PORT || 'abcd', url = page.url(), OUT = env.OUT;
  const kit = process.env.PORT_ENGINE === 'webkit', own = kit ? await require('playwright').webkit.launch() : null, B = own || page.context().browser();
  const UP = { w: 390, h: 844 }, SIDE = { w: 844, h: 390 };
  // 돌아간 글자는 가장자리 번짐이 다르다. 3×3 을 고른 값이 다른 점(soft)만 센다
  const LIMIT = +process.env.PORT_LIMIT || (kit ? 0.02 : 0.012);
  const compare = async (angle, only, prol) => {
    const shots = {}, take = (g, k) => async n => { (shots[n] = shots[n] || {})[k] = [await S.shot(g), await S.boxes(g)]; };
    for (const [k, o] of [['up', UP], ['side', Object.assign({ angle: angle }, SIDE)]]) {
      const g = await S.open(B, url, o); const on = await g.ev(() => [DS.upright.on(), innerWidth, innerHeight, document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
      A(k === 'up' ? on[0] === 0 && on[1] === 390 : on[0] === angle && on[1] === 390 && on[2] === 844, (k === 'up' ? 'upright: nothing is turned ' : 'lying: turned, the game sees ') + on);
      await S.tour(g, take(g, k), only); if (prol) await S.prologue(g, take(g, k));
      if (g.errs.length) throw new Error(k + ' ' + g.errs.join(' | ')); await g.ctx.close();
    }
    const bad = [];
    for (const n in shots) {
      const s = shots[n], r = await S.imgDiff(page, s.up[0], s.side[0], angle, path.join(OUT, n + '_' + angle + '.png')), d = S.boxDiff(s.up[1], s.side[1]);
      // 서막은 깃발과 카메라가 늘 움직인다: 몇 밀리초만 어긋나도 점이 달라진다
      const ok = r.soft <= (n === 'prol_battle' ? LIMIT * 4 : LIMIT) && !d.length;
      if (!ok) bad.push(n); console.log((ok ? 'ok  ' : 'BAD ') + angle + '° ' + n + ': 다른 점 ' + (r.soft * 100).toFixed(3) + '% · 칸 ' + s.up[1].length + (d.length ? ' · ' + d.slice(0, 4).join(' | ') : ''));
    }
    A(!bad.length && Object.keys(shots).length >= (only ? only.length : S.SCENES.length), angle + '°: every screen matches the upright one' + (bad.length ? ' — ' + bad.join() : ' (' + Object.keys(shots).length + ')'));
  };
  if (PART.includes('a')) await compare(90, null, true);
  if (PART.includes('b')) await compare(270, ['title', 'town', 'tab_party', 'tab_map', 'battle'], false);

  if (PART.includes('c') && !kit) {
    const did = {};
    for (const [k, o] of [['up', UP], ['90', Object.assign({ angle: 90 }, SIDE)], ['270', Object.assign({ angle: 270 }, SIDE)]]) {
      const g = await S.open(B, url, Object.assign({ clock: false }, o)), r = did[k] = {}; await S.start(g);
      const tap = async (sel) => { const b = await S.box(g, sel); await S.finger(g, [[b.cx, b.cy]]); await g.run(500); };
      const swipe = async (a, b) => { await S.finger(g, S.line(a, b, 12), { each: () => L.sleep(16) }); await g.run(900); };
      const wait = (f) => g.page.waitForFunction(f, null, { timeout: 15000, polling: 100 }).then(() => true, () => false);      // 컴퓨터가 바빠도 같은 결과가 나오게 상태를 기다린다
      await tap('#bMenu'); r.menu = await wait(() => !!document.querySelector('.ov .mtabs')); await g.run(900);
      await tap('.ov .mtabs [data-tab="help"]'); r.tab = await wait(() => document.querySelector('.mtabs [aria-current]').dataset.tab === 'help'); await g.run(500);
      let b = await S.box(g, '.ov .sb'); await swipe([b.cx, b.y + b.h * 0.75], [b.cx, b.y + b.h * 0.25]); r.scroll = await g.ev(() => document.querySelector('.ov .sb').scrollTop > 60);
      const st = await g.ev(() => document.querySelector('.ov .sb').scrollTop); await swipe([b.cx - 90, b.cy], [b.cx + 90, b.cy]); r.sideways = await g.ev((t) => Math.abs(document.querySelector('.ov .sb').scrollTop - t) < 12, st);      // 옆으로 밀면 위아래로 밀리지 않는다
      // 옆으로 미는 줄 · 위아래로만 미는 목록(touch-action:pan-y) · 당기는 막대: 축까지 함께 돌아야 한다
      await g.ev(() => { const p = document.querySelector('.ov .sb'); p.innerHTML = '<div class="lgwrap" id="tH"><div style="width:1500px;height:90px"></div></div><div class="sg-list" id="tV" style="height:200px"><div style="height:1500px"></div></div><input id="tR" type="range" min="0" max="100" value="0" style="width:300px;height:36px;touch-action:var(--pan-y,pan-y)">'; p.scrollTop = 0; }); await g.run(100);
      b = await S.box(g, '#tH'); await swipe([b.x + b.w * 0.8, b.cy], [b.x + b.w * 0.2, b.cy]); r.across = await g.ev(() => document.querySelector('#tH').scrollLeft > 100);      // 한쪽 축을 숨긴 칸: 크로미움은 돌려 놓으면 스스로 못 민다 (upright.js 의 tMove)
      b = await S.box(g, '#tV'); await swipe([b.cx, b.y + b.h * 0.85], [b.cx, b.y + b.h * 0.15]); r.list = await g.ev(() => document.querySelector('#tV').scrollTop > 80);
      b = await S.box(g, '#tR'); await swipe([b.x + 10, b.cy], [b.x + b.w * 0.75, b.cy]); r.range = await g.ev(() => Math.round(document.querySelector('#tR').value / 5));
      await g.ev(() => DS.ui.closeAll()); await g.run(400);
      // 칩 줄: 옆으로 민다
      await g.ev(() => { DS.houseOpenN(DS.G.save, 9); DS.rebuildParty(); DS.enterZone('haemil'); }); await g.run(900); await S.clear(g);
      const chips = await g.ev(() => { const c = document.querySelector('#chips'); return { over: c.scrollWidth - c.clientWidth, ta: getComputedStyle(c).touchAction }; });
      if (chips.over > 20) { b = await S.box(g, '#chips'); await swipe([b.x + b.w * 0.85, b.cy], [b.x + b.w * 0.2, b.cy]); r.chips = await g.ev(() => document.querySelector('#chips').scrollLeft > 20); }
      // 조이스틱: 왼쪽 아래를 누른 채 네 쪽으로
      await g.ev(() => { DS.G.sim.hunt = false; }); b = await S.box(g, '#cv'); const o0 = [b.x + 110, await g.ev(() => { const v = DS.G.view, r = v.cv.getBoundingClientRect(); return r.top + r.height - v.inset.bottom - 90; })]; r.joy = [];
      for (const [dx, dy] of [[0, -46], [46, 0], [0, 46], [-46, 0]]) { await S.finger(g, S.line(o0, [o0[0] + dx, o0[1] + dy], 6), { hold: true, each: () => L.sleep(16) }); await L.sleep(80); r.joy.push(await g.ev((o) => { const J = DS.Joy, e = J.el.getBoundingClientRect(); return [J.live, J.dir && J.dir.x, J.dir && J.dir.y, Math.abs(e.left - o[0]) < 60 && Math.abs(e.top - o[1]) < 60]; }, o0)); await S.lift(g); await L.sleep(120); }
      // 땅을 누르면 그 칸 (적이 없는 마을): 누른 점의 칸과 게임이 받은 칸
      r.tile = await g.ev(() => { const v = DS.G.view, t0 = v.tileAt; window.__t = []; v.tileAt = function (x, y) { const t = t0.call(v, x, y); window.__t.push([Math.round(x), Math.round(y), t.x, t.y]); return t; }; const r = v.cv.getBoundingClientRect(); return [r.width, r.height]; });
      await S.finger(g, [[290, 330]]); await g.run(300); r.tap = await g.ev(() => window.__t.map(t => t.slice(0, 2)).pop()); await S.clear(g);
      // 길게 누르기: 기술 단추 → 설명 한 줄
      await g.ev(() => { DS.G.quiet = true; DS.startScenario(DS.scn(7)); DS.G.pause = true; }); await g.run(1000); await S.clear(g);
      const sk = await g.ev(() => { const e = [...document.querySelectorAll('#acts .act[data-sk]')].find(e => e.getClientRects().length); return e ? '#acts .act[data-sk="' + e.dataset.sk + '"]' : null; });
      if (sk) { await g.ev(() => { document.querySelector('#toast').className = ''; document.querySelector('#toast').textContent = ''; }); b = await S.box(g, sk); await S.finger(g, [[b.cx, b.cy]], { hold: true }); await g.run(800); r.hold = await g.ev(() => document.querySelector('#toast').textContent.length > 4); await S.lift(g); }
      r.hit = await g.ev(() => { const b = document.querySelector('#bMenu').getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !!e && !!e.closest('#bMenu'); });
      r.mq = await g.ev(() => [matchMedia('(orientation: portrait)').matches, matchMedia('(max-width: 400px) and (min-height: 700px)').matches, matchMedia('(max-aspect-ratio: 1/1)').matches, visualViewport.width < visualViewport.height]);
      if (g.errs.length) throw new Error(k + ' ' + g.errs.join(' | '));
      await g.ctx.close(); console.log(k + ' ' + JSON.stringify(r));
    }
    for (const k of ['90', '270']) A(JSON.stringify(did[k]) === JSON.stringify(did.up), k + '°: the same fingers do the same things');
    A(did.up.menu && did.up.tab && did.up.scroll && did.up.sideways && did.up.across && did.up.list && did.up.range > 10 && did.up.hit && did.up.joy.map(j => j.join()).join('|') === 'true,0,-1,true|true,1,0,true|true,0,1,true|true,-1,0,true', 'tap, tab, scroll and joystick really worked');
    // 이름 칸
    const g = await S.open(B, url, Object.assign({ clock: false, angle: 90 }, SIDE));
    await g.ev(() => { DS.prologueOff = false; DS.prologueForce = true; document.querySelector('#btnNew').click(); }); await g.page.waitForSelector('.prol-nin'); await g.run(700);
    let b = await S.box(g, '.prol-nin'); await S.finger(g, [[b.cx, b.cy]]); await g.run(300); await g.page.keyboard.type('Minho'); 
    A(await g.ev(() => document.activeElement.className.includes('prol-nin') && document.activeElement.value === 'Minho'), 'lying: a tap opens the name field and it takes letters');
    await g.page.setViewportSize({ width: 844, height: 170 }); await g.run(400);
    A((await g.ev(() => [DS.upright.on(), innerWidth, innerHeight])).join() === '90,390,844', 'the keyboard coming up while lying does not squeeze the game');
    await g.page.setViewportSize({ width: 844, height: 390 }); b = await S.box(g, '.prol-ngo'); await S.finger(g, [[b.cx, b.cy]]); await g.run(900); A(await g.ev(() => DS.prologueInfo().ph !== 'name'), 'and the button starts the old tale'); await g.ctx.close();
  }

  if (PART.includes('d')) {
    const g = await S.open(B, url, Object.assign({}, UP)), size = (w, h) => g.page.setViewportSize({ width: w, height: h });
    const natives = () => g.ev(() => [Object.getOwnPropertyDescriptor(MouseEvent.prototype, 'clientX').get, Object.getOwnPropertyDescriptor(window, 'innerWidth').get, Element.prototype.getBoundingClientRect, Document.prototype.elementFromPoint, window.matchMedia].every(f => /\[native code\]/.test(Function.prototype.toString.call(f))) && !document.documentElement.hasAttribute('data-turn'));
    A(await natives(), 'upright: nothing is wrapped');
    await S.start(g);
    await g.ev(() => { window.__seed(9); DS.G.quiet = true; DS.startScenario(DS.scn(7)); DS.G.sim.hunt = true; }); await g.run(1000); await S.clear(g); await g.run(1200);
    await g.ev(() => { DS.G.pause = true; DS.openMenu('help'); }); await g.run(5000);
    await g.ev(() => { window.__sim = DS.G.sim; window.__ov = document.querySelector('.ov'); document.querySelector('.ov .sb').scrollTop = 333; }); await g.run(200);
    const st = () => g.ev(() => JSON.stringify([DS.G.sim === window.__sim, DS.G.sim.units.map(u => [u.x, u.y, Math.round(u.hp)]).join(';'), document.querySelector('.ov') === window.__ov, Math.round(document.querySelector('.ov .sb').scrollTop), innerWidth, innerHeight, DS.G.view.cv.clientWidth]));
    const s0 = await st(), p0 = await S.shot(g);
    for (const a of [90, 270]) {
      await size(844, 390); await g.ev((a) => DS.upright.fake(a), a); await g.run(1200); const s1 = await st(), p1 = await S.shot(g);
      A((await g.ev(() => DS.upright.on())) === a && s1 === s0, 'lying down (' + a + '°) in the middle of a fight with a window open: the same fight, window and scroll');
      const r = await S.imgDiff(page, p0, p1, a, path.join(OUT, 'mid_' + a + '.png')); A(r.soft <= LIMIT, 'and the same picture (' + (r.soft * 100).toFixed(3) + '%)');
      await g.ev(() => { const h = document.createElement('style'); h.id = 'lateCss'; h.textContent = '@media (orientation:landscape){#app{outline:9px solid red}}'; document.head.appendChild(h); }); await g.run(50);
      A(await g.ev(() => getComputedStyle(document.querySelector('#app')).outlineStyle === 'none'), 'a style added while lying follows too');
      await size(390, 844); await g.ev(() => DS.upright.fake(0)); await g.run(1200); const p2 = await S.shot(g), r2 = await S.imgDiff(page, p0, p2, 0, path.join(OUT, 'back_' + a + '.png'));
      A((await st()) === s0 && await natives(), 'standing up again gives everything back, unwrapped'); A(r2.soft < 0.0005, 'to the dot (' + (r2.soft * 100).toFixed(3) + '%)');
      await g.ev(() => { document.querySelector('#lateCss').remove(); });
    }
    await size(844, 390); await g.ev(() => DS.upright.fake(90)); A(await g.ev(() => DS.upright.on()) === 90, 'turned once more');
    await g.ev(() => DS.upright.fake(270)); A(await g.ev(() => [DS.upright.on(), innerWidth].join()) === '270,390', 'straight from one side to the other');
    await g.ev(() => DS.upright.fake(180)); A(await g.ev(() => DS.upright.on()) === 0, '180° is left alone');
    await size(390, 844); await g.ev(() => DS.upright.fake(0)); await size(390, 310); A(await g.ev(() => [DS.upright.on(), innerWidth, innerHeight].join()) === '0,390,310' && await natives(), 'a keyboard over an upright phone is not a turn');
    if (g.errs.length) throw new Error(g.errs.join(' | ')); await g.ctx.close();
    for (const [n, o] of [['a computer window 844×390', { w: 844, h: 390, mobile: false }], ['a computer window 1280×800', { w: 1280, h: 800, mobile: false }], ['a tablet 1024×768', { w: 1024, h: 768, angle: 90 }]]) {
      const c = await S.open(B, url, o); A(await c.ev(() => DS.upright.on() === 0 && innerWidth > innerHeight && !document.documentElement.hasAttribute('data-turn')), n + ' keeps its landscape shape'); await c.ctx.close();
    }
  }
  if (own) await own.close();
};
