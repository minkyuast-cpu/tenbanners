// 5.37.0 「첫걸음」 (주인 결정): 맹주의 이름을 쓰지 않는다. 병과를 고르면 그 병과의 위인 가운데 한 사람이 뽑혀 맹주가 된다
//   장면: 얼굴이 넘어가다 멈추고, 빛이 터지고, 이름이 찍힌다. 곡은 「firstday」, 도입이 끝나면 마을의 곡으로 돌아간다.
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  let c;
  await ev(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  // ① 병과마다 뽑힐 위인이 넉넉하고, 뽑힌 사람은 늘 그 병과다
  c = await ev(() => {
    const out = { n: {}, bad: [], distinct: 0, force: '', wrong: '' };
    Object.keys(DS.CLASSES).filter(k => !DS.CLASSES[k].master).forEach(k => { out.n[k] = DS.wiStartPool(k).length; });
    const seen = {};
    for (let i = 0; i < 300; i++) { const s = DS.newSave('맹주', 'mag'), id = DS.wiStart(s, 'mag'); if (!id || DS.WI[id].cls !== 'mag' || s.name !== DS.WI[id].n || s.chars[s.hero].ps.wi !== id) out.bad.push(id); seen[id] = 1; }
    out.distinct = Object.keys(seen).length;
    let s = DS.newSave('맹주', 'inf'); out.force = DS.wiStart(s, 'inf', null, 'kimyusin');
    s = DS.newSave('맹주', 'inf'); out.wrong = DS.WI[DS.wiStart(s, 'inf', null, 'yisunsin')].cls;      // 다른 병과의 위인을 넘기면 받지 않고 그 병과에서 뽑는다
    return out;
  });
  A(Object.keys(c.n).length === 10 && Object.values(c.n).every(n => n >= 20), 'every class has at least twenty heroes to draw from ' + JSON.stringify(c.n));
  A(!c.bad.length && c.distinct >= 15 && c.force === 'kimyusin' && c.wrong === 'inf', '300 draws for 법사 all give a 법사 hero (' + c.distinct + ' different ones); a hero of another class is not taken');
  // ② 새로 시작 창: 이름 칸이 없다
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await sleep(300);
  await page.click('[data-c="cav"]'); await sleep(200);
  c = await ev(() => ({ name: !!document.querySelector('#cmdName'), t: document.querySelector('.ndlord').innerText, n: DS.wiStartPool('cav').length, all: document.querySelector('.ngov').innerText }));
  A(!c.name && c.t === '기병의 위인 ' + c.n + '명 가운데 한 사람이 맹주가 돼요. 마음에 안 들면 10번까지 다시 뽑을 수 있어요.' && !/맹주의 이름/.test(c.all), 'the form has no name field and says 「' + c.t + '」');
  await shot('start_form');
  // ③ 출발: 장면이 뜨고, 얼굴이 넘어가고, 곡이 바뀐다
  await ev(() => { DS.wiStartForce = 'lubu'; window.__seen = []; });
  await page.click('#goNew'); await sleep(350);
  c = await ev(() => { const o = document.querySelector('.sdraw'); return { on: !!o, hd: o ? o.querySelector('.sdhd').innerText : '', cards: o ? o.querySelectorAll('.sdcard').length : 0, bgm: DS.Audio.now(), save: DS.G.save && DS.G.save.name, story: !!document.querySelector('.ov.story') }; });
  A(c.on && c.hd === '기병의 위인 ' + (await ev(() => DS.wiStartPool('cav').length)) + '명 가운데 한 사람' && c.cards === DS_CARDS(await ev(() => DS.START_DRAW.cards)) && c.bgm === 'firstday' && c.save === '여포' && !c.story, 'the scene opens before the story: 「' + c.hd + '」, ' + c.cards + ' cards, the tune is 「firstday」');
  for (let i = 0; i < 7; i++) { await sleep(260); const n = await ev(() => { const e = document.querySelector('.sdcard.on b'); return e ? e.innerText : ''; }); if (n) await ev(x => window.__seen.push(x), n); if (i === 2) await shot('start_reel'); }
  c = await ev(() => Array.from(new Set(window.__seen)));
  A(c.length >= 3, 'faces flip past while it runs (' + c.join(', ') + ')');
  await page.waitForSelector('.sdraw.won', { timeout: 9000 }); await sleep(1300);
  c = await ev(() => { const o = document.querySelector('.sdraw'), w = o.querySelector('.sdwin'); return { t: w.innerText.replace(/\s+/g, ' '), ult: DS.SKILLS.w_lubu.name, reel: getComputedStyle(o.querySelector('.sdreel')).display, tap: o.querySelector('.sdtap').hidden,
    fit: Array.from(w.children).every(e => { const r = e.getBoundingClientRect(); return r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= 0 && r.bottom <= innerHeight + 0.5; }), btn: w.querySelector('[data-sdgo]').getBoundingClientRect().height }; });
  A(/^맹주가 정해졌다 /.test(c.t) && / 여포 /.test(c.t) && c.t.indexOf('필살기 「' + c.ult + '」') > 0 && / 다시 뽑기 10번 남음 함께 간다$/.test(c.t) && c.reel === 'none' && c.tap && c.fit && c.btn >= 44, 'it stops on the drawn hero: 「' + c.t + '」');
  // 5.42.0: 같은 작품의 위인 수와 인연이 맺어지는 수를 한 줄로 (인연의 이름은 보이지 않는다)
  const bd = await ev(() => { const B = DS.wbWorkOf('lubu'), el = document.querySelector('.sdraw .sdbond'); return { work: B ? B.work : '', n: B ? B.ids.length : 0, need: B ? B.need : 0, name: B ? B.n : '', mate: B && B.duo ? DS.WI[B.ids.filter(x => x !== 'lubu')[0]].n : '', t: el ? el.innerText : '' }; });
  A(bd.work ? bd.t === (bd.mate ? bd.work + '의 단짝 ' + bd.mate + ' · 둘이 만나면 인연이 맺어진다' : bd.work + '의 위인 ' + bd.n + '명 · ' + bd.need + '명이 모이면 인연이 맺어진다') && bd.t.indexOf(bd.name) < 0 : bd.t === '', 'the result names the work and how many must gather: 「' + bd.t + '」');
  await shot('start_won');
  // 5.47.0: 필살기 줄은 단추다. 누르면 기술 구경이 장면 위에 열리고, 닫으면 장면으로 돌아온다
  const pk0 = await ev(() => { const b = document.querySelector('.sdraw [data-sdpeek]'), r = b.getBoundingClientRect(); return { t: b.innerText.replace(/\s+/g, ' '), h: r.height, fit: r.left >= 0 && r.right <= innerWidth, bgm: DS.Audio && DS.Audio.now ? DS.Audio.now() : '' }; });
  A(pk0.t === '필살기 「' + c.ult + '」 미리 보기' && pk0.h >= 36 && pk0.fit, 'the ultimate line is a button: 「' + pk0.t + '」 (' + Math.round(pk0.h) + 'px tall)');
  await page.click('.sdraw [data-sdpeek]'); await sleep(1200);
  const pk1 = await ev(() => { const h = document.querySelector('.ov.skill-hall'), s = document.querySelector('.ov.sdrawov'), box = h && h.querySelector('.skill-room'); return h ? { skill: box.dataset.skill, name: box.innerText.replace(/\s+/g, ' ').slice(0, 400), cv: !!box.querySelector('canvas.sr-cv'), zh: +getComputedStyle(h).zIndex, zs: +getComputedStyle(s).zIndex, scene: !!s && s.isConnected, bgm: DS.Audio && DS.Audio.now ? DS.Audio.now() : '', won: !!document.querySelector('.sdraw.won') } : null; });
  A(pk1 && pk1.skill === 'w_lubu' && pk1.name.indexOf('여포') >= 0 && pk1.name.indexOf(c.ult) >= 0 && pk1.cv && pk1.zh > pk1.zs && pk1.scene && pk1.won, 'a tap opens that hero and that ultimate on top of the scene (' + (pk1 && pk1.skill) + ')');
  A(pk1.bgm === pk0.bgm, 'the music keeps playing (' + pk1.bgm + ')');
  await shot('start_peek');
  await page.click('.ov.skill-hall [data-sr="close"]'); await sleep(500);
  const pk2 = await ev(() => ({ hall: !!document.querySelector('.ov.skill-hall'), scene: !!document.querySelector('.sdraw.won'), go: !!document.querySelector('.sdraw [data-sdgo]'), seen: document.querySelector('.sdraw [data-sdpeek]').classList.contains('seen'), lord: DS.G.save.chars[DS.G.save.hero].ps.wi }));
  A(!pk2.hall && pk2.scene && pk2.go && pk2.seen && pk2.lord === 'lubu', 'closing it comes back to the scene, and the lord is the same');
  // ④ 맹주는 그 위인이다 (이름 · 성별 · 필살기 · 도감 · 능력 배율)
  c = await ev(() => { const s = DS.G.save, h = s.chars[s.hero], ps = h.ps, w = DS.WI.lubu, L = DS.wiLive(s, 'lubu'); return { name: s.name, cn: DS.charName(h, s), wi: ps.wi, g: ps.g, ul: ps.ul, nk: ps.nk === w.t, sx: h.sx === (w.look && w.look.sx === 'f' ? 'f' : 'm'), lord: !!(L && L.lord), dex: DS.wiDex(s).filter(r => r.st === 'live').map(r => r.w.id).join(), k: DS.wiRawK(ps), hist: s.wi.h.map(e => e.id + ':' + e.k).join(), tk: s.tickets, mercs: s.mercs.length }; });
  A(c.name === '여포' && c.cn === '여포' && c.wi === 'lubu' && c.g === 5 && c.ul === 'w_lubu' && c.nk && c.sx && c.lord && c.dex === 'lubu' && c.hist === 'lubu:new' && c.mercs === 0, 'the lord is 여포: name, look, ultimate and the dex all follow ' + JSON.stringify(c));
  const base = await ev(() => ({ raw: DS.WI_P.raw, tk: DS.START_TICKETS }));
  A(c.k === base.raw && c.tk === base.tk, 'like any hero the lord fights at ×' + c.k + ' until awakened; the starting tickets are unchanged (' + c.tk + ')');
  // ⑤ 「함께 간다」 → 도입 이야기. 곡은 도입이 끝날 때까지 이어지고, 끝나면 마을의 곡
  await page.click('[data-sdgo]'); await sleep(900);
  c = await ev(() => ({ sd: !!document.querySelector('.sdrawov'), story: !!document.querySelector('.ov.story'), bgm: DS.Audio.now() }));
  A(!c.sd && c.story && c.bgm === 'firstday', 'the button closes the scene and the opening story follows with the same tune');
  await ev(() => { DS.G.quiet = true; DS.wiStartForce = null; }); await L.skipStory(page); await sleep(500);
  c = await ev(() => { const s = DS.G.save, h = s.chars[s.hero], p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null; return { bgm: DS.Audio.now(), pn: p && p.n, pwi: p && p.wi, game: !document.querySelector('#s-game').hidden }; });
  A(c.bgm === 'town' && c.game && c.pn === '여포' && c.pwi === 'lubu', 'after the story the town tune returns; the family tree row is 여포 too');
  // ⑥ 저장을 다시 읽어도 그대로이고, 같은 위인이 영웅관에 오면 맹주가 각성한다
  c = await ev(() => { const t = DS.Save.read(JSON.stringify(DS.G.save)), h = t.chars[t.hero]; const r = DS.recruitHero(t, Math.random, { wi: 'lubu' }); return { name: t.name, wi: h.ps.wi, wo: h.ps.wo || 0, k: r && r.wi && r.wi.k, lord: r && r.wi && r.wi.lord, wa: h.ps.wa, ul: h.ps.ul, k2: DS.wiRawK(h.ps) }; });
  A(c.name === '여포' && c.wi === 'lubu' && !c.wo && c.k === 'up' && c.lord === 1 && c.wa === 1 && c.ul === 'w_lubu_x' && c.k2 === 1, 'it survives a save; pulling 여포 again awakens the lord (×' + c.k2 + ')');
  // ⑦ 하던 판이 있을 때: 한 번 더 묻고, 넘어가는 동안 누르면 바로 본다
  await ev(() => { DS.ui.persist(); DS.G.quiet = false; }); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  await page.click('#btnNew'); await page.waitForSelector('#goNew'); await page.click('[data-c="sha"]');
  await ev(() => { DS.wiStartForce = 'darthvader'; });      // 작품 인연이 있는 위인으로 (스타워즈)
  await page.click('#goNew'); await sleep(300); await page.click('#ngYes'); await sleep(900); await ev(() => { DS.wiStartForce = null; });
  c = await ev(() => ({ on: !!document.querySelector('.sdraw'), won: !!document.querySelector('.sdraw.won'), cls: DS.G.save.chars[DS.G.save.hero].cls, wcls: DS.WI[DS.G.save.chars[DS.G.save.hero].ps.wi].cls }));
  A(c.on && !c.won && c.cls === 'sha' && c.wcls === 'sha', 'a new run over an old one draws again (a 사교 hero this time)');
  await page.mouse.click(195, 300); await page.waitForSelector('.sdraw.won', { timeout: 2500 }); await sleep(900);
  c = await ev(() => { const s = DS.G.save, o = document.querySelector('.sdraw'); return { n: o.querySelector('.sdn').innerText, name: s.name }; });
  A(c.n === c.name, 'a tap during the flipping shows the drawn hero at once (' + c.n + ')');
  const bw = await ev(() => { const B = DS.wbWorkOf('darthvader'), el = document.querySelector('.sdraw .sdbond'); return { want: B.work + '의 위인 ' + B.ids.length + '명 · ' + B.need + '명이 모이면 인연이 맺어진다', t: el ? el.innerText : '', name: B.n }; });
  A(bw.t === bw.want && bw.t.indexOf(bw.name) < 0, 'a hero from a known work gets the line: 「' + bw.t + '」');
  // 5.67.0 (주인 요청): 첫 영웅은 열 번까지 다시 뽑는다. 같은 병과에서, 이미 만난 사람은 빼고. 앞사람의 흔적은 남지 않는다
  await ev(() => { DS.G.save.founder = ''; });
  const met = [await ev(() => DS.G.save.chars[DS.G.save.hero].ps.wi)];
  for (let i = 9; i >= 0; i--) {
    await page.click('.sdrawov:not(.ghost) [data-sdre]'); await page.waitForFunction(() => { const o = document.querySelectorAll('.sdrawov:not(.ghost)'); return o.length === 1 && !o[0].querySelector('.sdraw.won'); }, null, { timeout: 5000 });
    if (i === 9) { await page.waitForSelector('.sdrawov:not(.ghost) .sdraw.won', { timeout: 9000 }); await sleep(1000); await shot('start_again'); }
    else { await ev(() => DS.startDrawReveal()); await page.waitForSelector('.sdrawov:not(.ghost) .sdraw.won', { timeout: 9000 }); }
    c = await ev(() => { const s = DS.G.save, h = s.chars[s.hero], o = document.querySelector('.sdrawov:not(.ghost)'), b = o.querySelector('[data-sdre]'), p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null, u = DS.G.sim.byId[DS.G.sel];
      return { id: h.ps.wi, cls: h.cls, name: s.name, shown: o.querySelector('.sdn').innerText, small: b.querySelector('small').innerText, off: b.disabled, dex: DS.wiDex(s).filter(r => r.st === 'live' || r.n > 0).map(r => r.id || r.w && r.w.id).join(), pn: p ? p.n : s.name, unit: u && u.name, story: !!document.querySelector('.ov.story'), saved: JSON.parse(JSON.stringify(DS.ui.load() || {})).name, bgm: DS.Audio.now() }; });
    A(met.indexOf(c.id) < 0 && c.cls === 'sha' && c.shown === c.name && c.unit === c.name && c.pn === c.name && c.saved === c.name && !c.story && c.bgm === 'firstday' && c.small === (i ? i + '번 남음' : '다 썼다') && c.off === !i, 'redraw ' + (10 - i) + ': ' + c.name + ', 「' + c.small + '」 ' + JSON.stringify(c));
    met.push(c.id);
  }
  // ⑧ 좁은 화면 (320) 과 눕힌 화면 (844×390)
  for (const [w, h, tag] of [[320, 640, 'narrow'], [844, 390, 'wide']]) {
    await page.setViewportSize({ width: w, height: h }); await sleep(400);
    c = await ev(() => { const win = document.querySelector('.sdwin'); return Array.from(win.children).filter(e => !(e.getBoundingClientRect().left >= -0.5 && e.getBoundingClientRect().right <= innerWidth + 0.5 && e.getBoundingClientRect().top >= -0.5 && e.getBoundingClientRect().bottom <= innerHeight + 0.5)).map(e => e.className); });
    A(!c.length, 'at ' + w + '×' + h + ' the whole card fits ' + JSON.stringify(c));
    await shot('start_' + tag);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  // ⑨ 조용한 시험과 「사건 연출 끔」에서는 장면 없이 도입으로 간다 (맹주는 그대로 뽑힌다)
  await page.click('[data-sdgo]'); await sleep(500); await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  c = await ev(() => { DS.G.quiet = true; let ran = 0; const o = DS.startDraw(DS.G.save, DS.G.save.chars[DS.G.save.hero].ps.wi, () => { ran = 1; }); return { o: !!o, ran, sd: !!document.querySelector('.sdrawov') }; });
  A(!c.o && c.ran === 1 && !c.sd, 'in a quiet run the scene is skipped and the next step runs');
  console.log('PASS t_startdraw');
};
function DS_CARDS(n) { return n; }
