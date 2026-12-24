// 서막의 싸움터를 장면마다 찍는다 (prologue.js · 눈으로 보는 용도. 통과 · 실패를 가리는 시험은 t_prologue.js)
//   W=390 H=844 DSF=2 OUT=<폴더> PAGE=../dist/test.html node tools/shot.js tools/prolshots.js
//   MODE=shots (기본): 싸움 앞의 말 → 큰 빛줄기 뒤 → 바우 · 솔개 · 우레를 가까이서 → 글자 치기 · MODE=beam: 큰 빛줄기 뒤까지만 (좁은 화면 · 눕힌 화면) · MODE=calm: 움직임 줄이기의 멈춘 그림
//   MODE=perf: 어스름이 쏟아질 때(가장 붐빈다) · 큰 빛줄기가 지나갈 때 · 「지금!」 뒤 · 열 사람이 모두 다친 뒤(「밀어라!」를 기다리는 동안)의 5초씩 프레임 시간. AB=1 이면 마지막 대목에서 다친 모습을 켜고 끄며 번갈아 잰다. ADAPT=0 이면 스스로 가볍게 하기를 끄고 잰다 · WART=0 이면 다친 모습을 끄고 잰다
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, MODE = process.env.MODE || 'shots';
  const info = () => ev(() => DS.prologueInfo());
  const until = (fn, arg, ms, what) => page.waitForFunction(fn, arg, { timeout: ms || 30000, polling: 60 }).catch(() => { throw new Error('timed out: ' + what); });
  const vp = page.viewportSize(), tap = () => page.mouse.click(vp.width / 2, Math.round(vp.height * 0.42));
  await ev(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  await ev((o) => { DS.prologueForce = true; if (o.calm) DS.gfxOpt = { calm: true }; if (o.adapt === '0') DS.PROLOGUE.adapt = false; if (o.wart === '0') DS.PROLOGUE.woundArt = false; }, { calm: MODE === 'calm', adapt: process.env.ADAPT, wart: process.env.WART });
  await page.click('#btnNew'); await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await page.fill('.prol-nin', '새벽별'); await page.click('.prol-ngo'); await sleep(300);
  for (let i = 0; i < 3; i++) { await sleep(400); await tap(); }
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'rally' && f.caps.length >= 2; }, null, 20000, 'the speech');
  if (MODE === 'calm') {
    await sleep(400); await shot('calm_rally');
    for (let i = 0; i < 40; i++) { const f = await info(); if (!f || f.ph !== 'rally') break; await sleep(380); await tap(); }
    await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle'; }, null, 15000, 'still battle');
    const names = ['go', 'inf', 'flood', 'charge', 'gap', 'closeup_inf', 'king', 'kim'];
    for (let i = 0; i < names.length; i++) { await sleep(450); await shot('calm_' + names[i]); const f = await info(); if (f.prompt) break; await tap(); }
    console.log(JSON.stringify(await ev(() => { const f = DS.prologueInfo(); return { wounds: f.wounds, woundArt: f.woundArt, lord: f.lord, arc: f.arc }; })));
    console.log('PASS prolshots'); return;
  }
  await sleep(900); await shot('rally_lord');
  await sleep(380); await tap(); await sleep(1500); await shot('rally_gate');
  await sleep(380); await tap(); await sleep(1500); await shot('rally_rear');
  for (let i = 0; i < 40; i++) { const f = await info(); if (!f || f.ph !== 'rally') break; await sleep(380); await tap(); }
  if (MODE === 'perf') {
    const win = (ms) => ev((ms) => new Promise((res) => { const ts = []; let t0 = 0; const f0 = DS.prologueInfo(); (function tick(t) { if (!t0) t0 = t; ts.push(t); if (t - t0 < ms) requestAnimationFrame(tick); else { const d = []; for (let i = 1; i < ts.length; i++) d.push(ts[i] - ts[i - 1]); d.sort((a, b) => a - b); const f = DS.prologueInfo(), n = f.frames - f0.frames; res({ frames: d.length, median: +d[d.length >> 1].toFixed(1), p95: +d[Math.floor(d.length * 0.95)].toFixed(1), worst: +d[d.length - 1].toFixed(1), sim: +((f.simMs - f0.simMs) / n).toFixed(2), draw: +((f.drawMs - f0.drawMs) / n).toFixed(2), qual: f.qual, dpr: f.dpr, alive: f.ally + f.enemy, wounds: f.wounds.length }); } })(performance.now()); }), ms);
    await until(() => { const f = DS.prologueInfo(); return f.arc.indexOf('flood') >= 0 && f.enemy >= 58; }, null, 60000, 'the flood');
    console.log('flood ' + JSON.stringify(await win(5000)));
    await until(() => DS.prologueInfo().fx.charge, null, 60000, 'charge'); await sleep(1500);
    console.log('beam ' + JSON.stringify(await win(5000)));      // 큰 빛줄기가 지나가고 넷이 다치는 5초 (다친 모습을 처음 그리는 때)
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'now'; }, null, 90000, 'now'); await page.click('.prol-act');
    await sleep(300); console.log('busiest ' + JSON.stringify(await win(5000)));
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 60000, 'shove'); await sleep(400);
    console.log('allhurt ' + JSON.stringify(await win(5000)));
    if (process.env.AB) for (let i = 0; i < 8; i++) { await ev((on) => { DS.PROLOGUE.woundArt = on; }, i % 2 === 0); await sleep(200); console.log('allhurt woundArt=' + (i % 2 === 0 ? 'on ' : 'off') + ' ' + JSON.stringify(await win(4000))); }      // 같은 싸움에서 다친 모습을 켜고 끄며 번갈아 잰다
    console.log('PASS prolshots'); return;
  }
  await until(() => DS.prologueInfo().beams.length >= 1, null, 60000, 'the beam');
  await sleep(600); await shot('beam');
  await until(() => DS.prologueInfo().slow === 1 && !DS.prologueInfo().fx.beam, null, 8000, 'beam over'); await sleep(250); await shot('field_after_beam');
  await until(() => DS.prologueInfo().arc.indexOf('gap') > 0, null, 8000, 'gap'); await sleep(1300); await shot('gap');
  await until(() => DS.prologueInfo().camZ >= 1.66, null, 12000, 'close on the founder'); await sleep(120); await shot('closeup_inf');
  await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, '방금까지', 12000, 'the founder line'); await sleep(500); await shot('closeup_inf_line');
  if (MODE === 'beam') { console.log(JSON.stringify(await ev(() => { const f = DS.prologueInfo(); return { wounds: f.wounds, woundArt: f.woundArt, lord: f.lord, qual: f.qual }; }))); console.log('PASS prolshots'); return; }
  await until(() => DS.prologueInfo().beams.length >= 2, null, 30000, 'second beam');
  await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, '한쪽은', 12000, 'the archer line'); await sleep(700); await shot('closeup_arc');
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'now'; }, null, 30000, 'now'); await sleep(300); await shot('now'); await page.click('.prol-act');
  await sleep(2500); await shot('volley');
  await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, '다리가 부러졌다', 30000, 'the rider line'); await sleep(500); await shot('closeup_cav');
  await until(() => { const f = DS.prologueInfo(); return f.king && f.king.y >= 7; }, null, 40000, 'king'); await sleep(300); await shot('king');
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 30000, 'shove'); await sleep(500); await shot('shove_wait');
  for (let i = 0; i < 3; i++) { await page.click('.prol-act'); await sleep(420); }
  await shot('syllable');
  for (let i = 0; i < 4; i++) { await page.click('.prol-act'); await sleep(420); }
  await until(() => DS.prologueInfo().seal.on, null, 30000, 'seal'); await sleep(2500); await shot('seal_lines');
  console.log(JSON.stringify(await ev(() => { const f = DS.prologueInfo(); return { wounds: f.wounds, woundArt: f.woundArt, woundSpr: f.woundSpr, lord: f.lord, qual: f.qual, box: f.box }; })));
  console.log('PASS prolshots');
};
