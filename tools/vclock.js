// 시험의 시계 (6.0 서막): 벽시계 대신 시험이 손으로 돌리는 시계. 이 컴퓨터가 바빠도 장면은 언제나 같은 빠르기로 흐른다.
//   const C = require('./vclock.js')(page);  await C.on();      // 켠 뒤로는 C.run 을 부를 때만 시간이 간다 (performance.now · setTimeout · requestAnimationFrame)
//   await C.run(3)            3초를 흘린다      await C.until(fn, arg, 60, '무엇')      fn 이 참이 될 때까지 많아야 60초
//   await C.taps(sel, n, ms)  단추를 ms 마다 n 번 누른다 (pointerdown · 줄다리기)      창을 다시 열면(page.reload) 풀리니 다시 켠다
//   서막의 그림은 다섯 걸음에 한 번만 그린다 (마지막 걸음은 언제나 그린다)
//   한 걸음은 0.05초 (서막이 한 프레임에 받는 가장 큰 걸음). 걸음 사이에 가끔 진짜로 쉬어 그림을 읽을 틈을 준다
'use strict';
module.exports = function (page) {
  const C = { t: 0 };
  C.on = () => page.evaluate(() => {
    if (window.__vc) return; const rST = window.setTimeout.bind(window), rCT = window.clearTimeout.bind(window), V = window.__vc = { now: performance.now(), raf: [], tm: [], id: 1e6, n: 0, rST: rST };
    Object.defineProperty(performance, 'now', { configurable: true, value: () => V.now });
    window.requestAnimationFrame = f => { V.raf.push([++V.id, f]); return V.id; }; window.cancelAnimationFrame = i => { V.raf = V.raf.filter(r => r[0] !== i); };
    window.setTimeout = function (f, ms) { if (typeof f !== 'function') return rST.apply(null, arguments); const a = [].slice.call(arguments, 2); V.tm.push([V.now + Math.max(0, +ms || 0), ++V.id, () => f.apply(null, a)]); return V.id; };
    window.clearTimeout = i => { if (i >= 1e6) V.tm = V.tm.filter(t => t[1] !== i); else rCT(i); };
    V.step = dt => { V.now += dt; V.n++; let g = 0; for (;;) { let k = -1; V.tm.forEach((t, i) => { if (t[0] <= V.now && (k < 0 || t[0] < V.tm[k][0])) k = i; }); if (k < 0 || g++ > 400) break; const t = V.tm.splice(k, 1)[0]; try { t[2](); } catch (e) { console.error(e && e.stack || e); } } const R = V.raf; V.raf = []; R.forEach(r => { try { r[1](V.now); } catch (e) { console.error(e && e.stack || e); } }); };
    V.go = async (sec, ok, arg) => { const end = V.now + sec * 1000, P = window.DS && DS.PROLOGUE || {}; let real = Date.now(); while (V.now < end - 1) { if (ok && ok(arg)) break; P.every = end - V.now > 60 ? 5 : 1; V.step(50); if (Date.now() - real > 60) { await new Promise(r => rST(r, 0)); real = Date.now(); } } P.every = 1; if (ok) V.step(20); await new Promise(r => rST(r, 0)); return ok ? !!ok(arg) : true; };
  });
  C.run = sec => page.evaluate(s => window.__vc.go(s), sec);
  C.until = async (fn, arg, sec, what) => {
    const ok = await page.evaluate(([src, a, s]) => window.__vc.go(s, eval('(' + src + ')'), a), [fn.toString(), arg === undefined ? null : arg, sec || 30]);
    if (!ok) throw new Error('ASSERT timed out: ' + what + ' ' + JSON.stringify(await page.evaluate(() => window.DS && DS.prologueInfo ? DS.prologueInfo() : null)));
  };
  C.taps = (sel, n, ms, stop) => page.evaluate(async ([sel, n, ms, stop]) => { const st = stop ? eval('(' + stop + ')') : null; let k = 0; for (; k < n; k++) { const e = document.querySelector(sel); if (!e || !e.getClientRects().length || (st && st())) break; e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); await window.__vc.go(ms / 1000); } return k; }, [sel, n, ms, stop ? stop.toString() : null]);
  C.now = () => page.evaluate(() => window.__vc.now / 1000);
  return C;
};
