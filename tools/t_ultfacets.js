// 실제 시연으로 기본과 각성을 모두 걸어 본다. 적중과 빗나감, 다단 타격, 가볍게와 움직임 줄이기.
'use strict';
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls: 'arc', hero: 'jumong' }); await L.closeAll(page);
  await page.evaluate(() => { DS.gfxOpt = Object.assign({}, DS.gfxOpt, { force: 1 }); }); await L.sleep(400);      // 기계가 바쁘면 스스로 가벼워지는 것(view.js fxLow)을 묶어 둔다
  const r = await page.evaluate(() => {
    const D = DS, X = D.skfx, cv = document.createElement('canvas'), g = cv.getContext('2d'), v = new D.View(cv);
    const before = JSON.stringify(D.G.save), seen = {}, types = new Set(), skipped = [], bad = [];
    let n = 0, hits = 0, local = 0, limit = 0;
    v.onScreen = () => true; v.sfx = () => {};
    function test(w, aw, mode) {
      const id = D.wiUlt(w.id, aw);
      if (!D.SKFX[id]?.own) return;
      const sample = D.skillSample(w.cls, w, id, true), sim = sample.sim;
      if (!v.map) v.setScene(sim, { rows: sample.rows, theme: 'grass', seed: 61, pois: [], decor: [] });
      v.sim = sim; v.vu = {}; v.skReset(); v.ultHit = null; v.time = 0; v.spd = mode === 'fast' ? 3 : 1;
      v.lite = mode === 'lite'; v.calmN = mode === 'calm'; v.fxK = v.lite ? 0.55 : 1;
      for (const k of ['parts','rings','shapes','floats','lights','lines','projs']) v[k] = [];
      sim.units.forEach(u => { v.vu[u.id] = v.mkVu(u, true); });
      sim.drain(); v.skClock();
      if (!sample.cast()) throw Error(id);
      const marks = new Set(), figs = new Set(), durations = [];
      let impact = false, count = 0, last = 0, source = null;
      for (let step = 0; step < 85; step++) {
        if (step) { sim.t += 0.04; v.time += 0.04; sim.seqTick(0.04); }
        const events = sim.drain();
        for (const e of events) {
          if (e.t === 'skill' && e.sk === id) source = e.id;
          if (e.t === 'hit' && e.by === source) { marks.add(e.id); count++; }
        }
        v.skClock(); v.handle(events); v.skFrame(0.04);
        if (v.parts.length > 240 || v.skfx.length > X.CAP.fx) throw Error('상한 ' + id);
        limit = Math.max(limit, v.parts.length);
        for (; last < v.parts.length; last++) {
          const p = v.parts[last];
          if (p.k?.facet == null) continue;
          if (mode === 'lite' || mode === 'calm') throw Error('간소화 ' + id);
          types.add(p.k.facet); impact = true;
          if (![p.x,p.y,p.vx,p.vy,p.g,p.life].every(Number.isFinite)) throw Error('위치 ' + id);
          D.ultfx.drawContact(g, p);
        }
        if (!['jumong','gwanggaeto','yisunsin'].includes(w.id)) continue;
        for (const fx of v.skfx) {
          if (!/^(jumong_|gwang_|yisunsin_)/.test(fx.k) || fx.t < 0) continue;
          figs.add(fx.k);
          if (fx.k === 'jumong_arrow' && !v.lite && fx.marks.length !== marks.size) throw Error('깃 ' + id);
          const draw = X.KINDS[fx.k].draw;
          g.save(); g.translate(100, 68);
          draw(g, fx, fx.t / fx.dur, v.time, v, 0, 0);
          if (g.globalAlpha !== 1 || !g.getTransform().is2D) throw Error('그림 상태 ' + id);
          g.restore();
        }
        const frozen = v.skfx.map(p => p.t).join();
        v.skFrame(0);
        if (frozen !== v.skfx.map(p => p.t).join()) throw Error('멈춤 ' + id);
      }
      if (mode) return;
      n++; hits += count;
      if (impact) local++; else skipped.push(id);
      for (const num of v.floats) if (num.ult) durations.push(num.delay);
      const sk2 = D.sk2 && D.sk2.HERO[w.id];      // 새로 설계한 위인은 옛 전용 조각(화살 깃, 국경)을 쓰지 않는다
      if (!sk2 && w.id === 'jumong' && (marks.size !== 5 || durations.length !== 5 || new Set(durations).size < 4 || Math.max(...durations) > 0.161)) bad.push(id + ' 화살');
      // sk2: 이순신은 거북선 소환으로 바뀌어 옛 물결 조각을 쓰지 않는다 (src/sk2_5a.js)
      if (!sk2 && w.id === 'gwanggaeto' && (!figs.has(aw ? 'gwang_sun' : 'gwang_rear') || count !== marks.size * (aw ? 15 : 6))) bad.push(id + ' 국경');
      if (figs.size) seen[id] = [count, marks.size, ...figs];
      if (w.id === 'jumong' && aw) {
        const u = sim.units.find(u => u.side === 'enemy');
        v.floats = []; v.parts = [];
        v.handle([{ t: 'miss', id: u.id }, { t: 'atk', id: source, tx: u.x, ty: u.y, kind: 'arrow' }, { t: 'hit', id: u.id, by: source, v: 1 }]);
        if (v.floats.some(p => p.ult) || v.parts.some(p => p.k?.facet != null)) bad.push('평타에 남은 연출');
      }
    }
    for (const w of D.WI_LIST) for (const aw of [false,true]) test(w, aw, '');
    for (const name of ['jumong','gwanggaeto','yisunsin','liubei']) for (const mode of ['lite','calm','fast']) test(D.WI[name], true, mode);
    return { n, hits, local, skipped, types:[...types], seen, want: ['jumong','gwanggaeto'].filter(i => !(D.sk2 && D.sk2.HERO[i])).length * 2, limit, bad, err:X.stat.err, same:before===JSON.stringify(D.G.save) };
  });
  console.log(JSON.stringify(r));
  L.assert(r.n >= 202 && r.local >= 202 && r.types.length === 4 && Object.keys(r.seen).length === r.want && !r.bad.length && !r.err && r.same, '전용 필살기와 표시 설정');
  // 도감에서 본 동작 이름으로 실제 비교 창을 찾고, 다시 보기에도 같은 동작이 남는지 본다.
  if (await page.evaluate(() => !!(DS.sk2 && DS.sk2.HERO.gwanggaeto))) return;      // 아래는 광개토대왕의 옛 동작 이름(삼족오)으로 찾는 길이다. 새로 설계한 뒤에는 t_skillguide 가 찾기를 본다
  const shelf = '.sg-layer:not(.ghost) .sg-book ', pair = '.sg-layer:not(.ghost) .sg-pair ';
  const tap = async sel => { await page.locator(sel).first().tap({ timeout: 9000 }); await L.sleep(320); };
  await page.evaluate(() => DS.skillHall());
  await tap('[data-sr=find]'); await tap(shelf + '[data-set="4"]');
  await page.locator(shelf + 'input').fill('삼족오');
  const item = shelf + '[data-person=gwanggaeto]';
  L.assert(await page.locator(item).isVisible() && (await page.locator(item + ' em').innerText()).includes('삼족오'), '삼족오로 찾은 광개토대왕');
  await tap(item); await tap(pair + '[data-again]');
  await page.waitForFunction(() => document.querySelector('.sg-pair .sg-fields section+section small')?.textContent.includes('5타'));
  await tap(pair + '[data-hold]');
  L.assert((await page.locator(pair + '.aw-action').innerText()).includes('삼족오'), '다시 보기의 동작');
  await shot('landing'); await tap(pair + '[data-close]');
  L.assert(await page.locator(shelf + 'input').inputValue() === '삼족오', '검색어 유지');
};
