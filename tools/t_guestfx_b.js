// 따끄쎄이버 「둠스데이」 서른 명의 필살기 연출 검사: 저마다 제 그림이 걸려 있고, 기술 구경에서 기본과 각성 모두 그 그림이 실제로 그려지며, 가볍게와 움직임 줄이기에서도 오류가 없다
// 제목에서 기술 구경만 열어 본다. 본편의 저장은 건드리지 않는다.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await page.waitForSelector('#btnNew');
  const before = await ev(() => JSON.stringify(DS.G.save));
  // ① 걸려 있는 것: 서른 명 모두 기본과 각성에 제 연출, 그림 조각도 서른 가지
  let c = await ev(() => { const F = DS.WI_DOOM_FX, bad = [], kinds = {}; let sk2 = 0;
    DS.WI_DOOM_IDS.forEach(id => { ['', '_x'].forEach(s => { const sid = 'w_' + id + s, f = DS.SKFX[sid];
      if (f && f.own) return;      // 7.5.0 명품 필살기는 h_ultfx 와 t_skfx 가 본다
      if (!DS.SKILLS[sid] || !f || f.doom !== id || f.tier !== (s ? 5 : 4) || typeof f.cast !== 'function' || typeof f.beat !== 'function') bad.push(sid);
      if (DS.SKILLS[sid] && DS.SKILLS[sid].fall && (!f || typeof f.mark !== 'function')) bad.push(sid + ':mark'); });
      if (DS.sk2 && DS.sk2.HERO[id]) { sk2++; return; }      // 새로 설계한 위인의 옛 조각은 거뒀다 (tools/h_sk2.js 가 본다)
      const k = F && F.kinds[id]; if (!k || !DS.skfx.KINDS[k] || !DS.WI_VFX['doom_' + id]) bad.push(id + ':kind'); else kinds[k] = 1; });
    return { n: DS.WI_DOOM_IDS.length, sk2, bad, kinds: Object.keys(kinds).length }; });
  A(c.n === 30 && !c.bad.length && c.kinds === 30 - c.sk2, 'thirty guest heroes each have their own effect for both ultimates' + (c.bad.length ? ' BAD ' + c.bad : ''));
  // ② 기술 구경에서 한 명씩: 기본과 각성 모두 제 그림이 그려지고 오류가 없다
  const ids0 = await ev(() => DS.WI_DOOM_IDS.slice()), fall = await ev(() => { const o = {}; DS.WI_DOOM_IDS.forEach(id => { if (DS.SKILLS['w_' + id].fall) o[id] = 1; }); return o; });
  // 사진: [각성인지, 그 그림이 처음 그려진 뒤 몇 ms 에 멈출지]. 멈춤 단추로 미리보기를 세운 뒤 찍는다
  const shots = { wolvie: [0, 250], dpool: [0, 430], johnny: [1, 420], thing: [0, 270], gambit: [0, 300], cyclops: [0, 250], shangchi: [1, 380], kurt: [0, 250], sue: [0, 450], magneto: [1, 400], doom: [0, 950] };
  if (process.env.GFX_ALL) ids0.forEach(id => { if (!shots[id]) shots[id] = [process.env.GFX_ALL === 'x' ? 1 : 0, fall[id] ? 900 : 330]; else if (process.env.GFX_ALL === 'x') shots[id][0] = 1; });
  const runs = {};
  async function watch(id, sid, snap) {
    await page.waitForFunction(s => { const r = document.querySelector('.skill-room'); return r && r.dataset.skill === s; }, sid, { timeout: 5000 });
    const s0 = await ev(i => DS.WI_DOOM_FX.seen[i] || 0, id);
    await ev(() => { window.__gfx = { est: 0, last: 0 }; });
    // 미리보기의 시계는 한 프레임에 65ms 까지만 가므로, 기기가 느려도 같은 장면에서 멈추도록 같은 식으로 센다
    await page.waitForFunction(a => { const w = window.__gfx, now = performance.now();
      if (!((DS.skfx.stat.runs[a[1]] || 0) > a[3] && (DS.WI_DOOM_FX.seen[a[0]] || 0) > a[2])) return false;
      if (w.last) w.est += Math.min(65, now - w.last); w.last = now;
      if (w.est < a[4]) return false; if (a[5]) document.querySelector('.sr-hold').click(); return true; },
      [id, sid, s0, runs[sid] || 0, snap || 100, !!snap], { timeout: 8000, polling: 'raf' });
    runs[sid] = await ev(s => DS.skfx.stat.runs[s] || 0, sid);
    if (snap) await shot(sid);
  }
  const own = await ev(() => DS.WI_DOOM_IDS.filter(id => (DS.SKFX['w_' + id] || {}).own)), ids = ids0.filter(id => own.indexOf(id) < 0);
  for (const id of ids) {
    await ev(i => { DS.skillHall(i); }, id);
    await watch(id, 'w_' + id, shots[id] && !shots[id][0] && shots[id][1]);
    await page.click('[data-sr="awake"]', { timeout: 5000 });
    await watch(id, 'w_' + id + '_x', shots[id] && shots[id][0] && shots[id][1]);
    await page.click('[data-sr="close"]', { timeout: 5000 });
    await page.waitForFunction(() => !document.querySelector('.skill-room'), null, { timeout: 5000 });
  }
  c = await ev(() => ({ err: DS.skfx.stat.err, last: DS.skfx.lastErr || '', seen: DS.WI_DOOM_IDS.filter(id => !(DS.SKFX['w_' + id] || {}).own && !(DS.WI_DOOM_FX.seen[id] > 10)), runs: DS.WI_DOOM_IDS.filter(id => !(DS.SKFX['w_' + id] || {}).own && !(DS.skfx.stat.runs['w_' + id] > 0 && DS.skfx.stat.runs['w_' + id + '_x'] > 0)) }));
  A(c.err === 0 && !c.seen.length && !c.runs.length, 'every hero drew the dedicated effect in the skill hall, base and awakened, with no effect error' + (c.err ? ' ERR ' + c.last : '') + (c.seen.length ? ' NOT DRAWN ' + c.seen : ''));
  // ③ 전용 연출로 옮겨도 같은 조각을 쓰는 향로는 보통과 간소화 양쪽에서 직접 잰다.
  c = await ev(async () => {
    const lite0 = DS.fxLite, g0 = DS.gfxOpt, P = CanvasRenderingContext2D.prototype, fill = P.fillRect, stroke = P.stroke, fillPath = P.fill, image = P.drawImage; let rects = 0, peak = {}, cur = null;
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:352px;height:288px;opacity:0;pointer-events:none'; document.body.appendChild(cv);
    const K = DS.skfx.KINDS, wrapped = {};
    const measured = DS.WI_DOOM_IDS.filter(id => !(DS.sk2 && DS.sk2.HERO[id]) && (id === 'kurt' || !(DS.SKFX['w_' + id] || {}).own));
    measured.forEach(id => { const k = K[DS.WI_DOOM_FX.kinds[id]], d = k.draw; wrapped[id] = d; k.draw = function () { cur = id; const n0 = rects; d.apply(this, arguments); cur = null; frameN[id] = (frameN[id] || 0) + rects - n0; }; });
    P.drawImage = function () { if (cur) rects++; return image.apply(this, arguments); };
    P.fillRect = function () { if (cur) rects++; return fill.apply(this, arguments); };
    P.stroke = function () { if (cur) rects++; return stroke.apply(this, arguments); }; P.fill = function () { if (cur) rects++; return fillPath.apply(this, arguments); };
    let frameN = {}; const out = { drawn: [], peakFull: {}, peakLite: {} };
    function run(id, aw, lite) {
      const w = DS.WI[id], sid = DS.wiUlt(id, aw), r = DS.skillSample(w.cls, w, sid), v = new DS.View(cv); let fired = false, n = 0;
      v.setScene(r.sim, { rows: r.rows, theme: 'meadow', seed: 61, pois: [], decor: [] }); v.trans = null; v.focus = null;
      for (let i = 0; i < 70; i++) {
        r.sim.update(0.033); if (!fired && r.sim.t >= 0.1) { r.cast(); fired = true; }
        if (v.W !== cv.clientWidth || v.H !== cv.clientHeight) v.resize();
        v.k0 = v.kb = v.k = v.W / 176; v.cam.x = 0; v.cam.y = (144 - v.H / v.k) / 2;
        frameN = {}; v.frame(0.033, r.sim.drain());
        if (frameN[id]) { n++; const t = lite ? out.peakLite : out.peakFull; t[id] = Math.max(t[id] || 0, frameN[id]); }
      }
      v.map = null; return n;
    }
    try {
      measured.forEach(id => { [false, true].forEach(aw => { if (run(id, aw, false) < 5) out.drawn.push(id + (aw ? '_x' : '') + ':full'); }); });
      DS.fxLite = () => true; DS.gfxOpt = Object.assign({}, g0 || {}, { calm: true });
      measured.forEach(id => { [false, true].forEach(aw => { if (run(id, aw, true) < 5) out.drawn.push(id + (aw ? '_x' : '') + ':lite'); }); });
    } finally {
      DS.fxLite = lite0; DS.gfxOpt = g0; P.fillRect = fill; P.stroke = stroke; P.fill = fillPath; P.drawImage = image;
      measured.forEach(id => { K[DS.WI_DOOM_FX.kinds[id]].draw = wrapped[id]; }); cv.remove();
    }
    out.err = DS.skfx.stat.err; out.last = DS.skfx.lastErr || '';
    out.max = Math.max.apply(null, Object.keys(out.peakFull).map(k => out.peakFull[k])); out.maxLite = Math.max.apply(null, Object.keys(out.peakLite).map(k => out.peakLite[k]));
    out.topLite = Object.keys(out.peakLite).sort((a, b) => out.peakLite[b] - out.peakLite[a]).slice(0, 4).map(k => k + ' ' + out.peakLite[k]).join(', ');
    out.top = Object.keys(out.peakFull).sort((a, b) => out.peakFull[b] - out.peakFull[a]).slice(0, 5).map(k => k + ' ' + out.peakFull[k]).join(', ');
    return out;
  });
  console.log('  draw calls per frame (rects, strokes, fills and images of all pieces of one cast), busiest: ' + c.top + ' / reduced: ' + c.topLite);
  A(c.err === 0 && !c.drawn.length && ((await ev(() => !!(DS.sk2 && DS.sk2.HERO.kurt))) || c.peakFull.kurt > 0 && c.peakLite.kurt > 0), 'dedicated pieces draw in both modes, including the censer' + (c.err ? ' ERR ' + c.last : '') + (c.drawn.length ? ' NOT DRAWN ' + c.drawn : ''));
  A(c.max <= 130 && c.maxLite <= 130, 'the busiest effect stays within ' + Math.max(c.max, c.maxLite) + ' draw calls a frame, all its pieces together');
  A(await ev(() => JSON.stringify(DS.G.save)) === before, 'no save changes');
  console.log('PASS t_guestfx_b');
};
