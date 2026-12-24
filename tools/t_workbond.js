// 따끄쎄이버 — 5.26.0 「작품 인연」 검사: 같은 작품의 위인 셋이 한 집에 살아 있으면 맺어진다 · 덤은 숨은 인연의 범위 안 · 처음 한 번의 장면 · 도감의 둘째 상자 · 숨은 인연 12개는 그대로
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김인연' }); await L.closeAll(page);
  // ① 표: 작품마다 셋 이상, 열쇠가 겹치지 않고, 덤은 숨은 인연이 쓰는 범위를 넘지 않는다
  let c = await ev(() => { const W = DS.WI_WORK, B = DS.WI_BOND, keys = W.map(x => x.k).concat(B.map(x => x.k)), max = { d: 0, r: 0, g: 0, h: 0 }; B.forEach(x => { for (const k in x.pas) max[k] = Math.max(max[k], x.pas[k]); });
    const txt = W.map(x => [x.n, x.fl, x.work].join(' ')).join(' '), byId = {}; W.forEach(x => x.ids.forEach(id => { (byId[id] = byId[id] || []).push(x.k); }));
    const has = (k, ids) => { const x = W.filter(y => y.k === k)[0]; return !!x && ids.every(id => x.ids.indexOf(id) >= 0); };
    return { n: W.length, hidden: B.length, min: Math.min.apply(null, W.map(x => x.ids.length)), need: W.every(x => x.need === 3), dup: keys.length !== new Set(keys).size, over: W.filter(x => Object.keys(x.pas).some(k => !(x.pas[k] > 0 && x.pas[k] <= max[k]))).map(x => x.k), sum: Math.max.apply(null, W.map(x => Object.keys(x.pas).reduce((a, k) => a + x.pas[k], 0))), sumH: Math.max.apply(null, B.map(x => Object.keys(x.pas).reduce((a, k) => a + x.pas[k], 0))),
      bad: /[—–]|위력|undefined/.test(txt) || /대장(?!간|장)/.test(txt), two: Object.keys(byId).filter(id => byId[id].length > 1), real: W.every(x => x.ids.every(id => !!DS.WI[id])),
      op: has('w_op', ['luffy', 'chopper', 'mihawk', 'soro', 'nupi']), ring: has('w_lotr', ['legolas', 'gandalf', 'gandal', 'frodo']), star: has('w_sw', ['yoda', 'darthvader', 'grogu']), kny: has('w_kny', ['tanjiro', 'tanjiru', 'nezuko']) }; });
  A(c.n >= 25 && c.hidden === 12 && c.min >= 3 && c.need && !c.dup && c.real && !c.bad, c.n + ' work bonds, each with three or more heroes; the 12 hidden bonds are untouched');
  A(!c.over.length && c.sum <= c.sumH && !c.two.length, 'no work bond gives more than a hidden bond does (largest total ' + c.sum + ' of ' + c.sumH + '), and no hero belongs to two works');
  A(c.op && c.ring && c.star && c.kny, 'heroes with other set labels are gathered into their work (루피 and 조로 with 미호크, 레골라스 with 프로도, 요다 with 그로구, 탄지로 with 네즈코)');
  // ② 둘이면 아니고 셋이면 맺어진다. 누구든 셋
  const mk = ids => ev(ids => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail;
    ids.forEach(id => { const w = DS.WI[id], m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = id; m.n = w.n; if (!s.wi || typeof s.wi !== 'object') s.wi = { p: 0, t: 0, o: {}, h: [] }; s.wi.o = s.wi.o || {}; s.wi.o[id] = { n: 1, live: 1 }; });
    DS.mercTidy(s); const B = DS.WI_WORK.filter(x => x.k === 'w_op')[0]; return { on: DS.wbOn(s, B), mine: DS.wbMine(s, B).length, list: DS.wbList(s).map(x => x.k) }; }, ids);
  c = await mk(['mihawk', 'luffy']);
  A(!c.on && c.mine === 2 && c.list.indexOf('w_op') < 0, 'two heroes of one work are not enough (' + c.mine + ' / 3)');
  c = await mk(['soro']);
  A(c.on && c.mine === 3 && c.list.indexOf('w_op') >= 0, 'three heroes of one work make the bond, whoever they are (미호크, 루피, 조로)');
  // ③ 싸움: 나선 세 사람이 덤을 받는다 (주는 피해 +8%, 받는 피해 −6%). 다른 사람은 받지 않는다
  c = await ev(() => { const s = DS.G.save, B = DS.WI_WORK.filter(x => x.k === 'w_op')[0], rows = []; for (let y = 0; y < 12; y++) rows.push(new Array(17).join('.')); const sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }), us = [];
    ['mihawk', 'luffy', 'soro'].forEach((id, i) => { const m = s.mercs.filter(x => x.wi === id)[0], ch = s.chars[m.o] || s.chars[s.hero], u = DS.cmdSpec(ch, false, m); u.id = 'c9' + i; u.ch = 900 + i; u.bear = m.id; u.x = 3 + i; u.y = 5; us.push(sim.add(u)); });
    const lone = DS.cmdSpec(s.chars[s.hero], true); lone.id = 'c99'; lone.x = 2; lone.y = 7; const lu = sim.add(lone);
    const e = DS.enemySpec('orc', 30, { x: 7, y: 5 }); e.hp = e.mhp = 99999; e.def = 0; e.res = 0; const eu = sim.add(e);
    const arm = DS.wbArm(sim, s).map(b => b.k), a = us[0]; let d1 = 0, d0 = 0; for (let i = 0; i < 300; i++) d1 += sim.calc(a, eu, 1); const wb = a._wb; delete a._wb; for (let i = 0; i < 300; i++) d0 += sim.calc(a, eu, 1); a._wb = wb;
    return { arm, n: us.filter(u => u._wb && u._wb.k.indexOf('w_op') >= 0).length, lone: !!(lu && lu._wb && lu._wb.k.indexOf('w_op') >= 0), dk: Math.round(d1 / d0 * 1000) / 1000, wb: wb && { d: wb.d, r: wb.r }, txt: DS.wbPasTxt(B), wtr: (s.wtr || []).slice() }; });
  A(c.arm.indexOf('w_op') >= 0 && c.n === 3 && !c.lone && Math.abs(c.dk - 1.08) < 0.03 && c.wb.d === 0.08 && c.wb.r === 0.06, 'in a fight the three get it and nobody else: damage ×' + c.dk + ' (' + c.txt + ')');
  A(c.wtr.indexOf('w_op') >= 0, 'the bond is written to the save the first time (' + c.wtr.join() + ')');
  // ④ 처음 한 번의 장면
  await ev(() => { DS.G.quiet = false; DS.wbForce = true; DS.G.save.opt.cine = 'full'; DS.wbShow(DS.WI_WORK.filter(x => x.k === 'w_op')[0]); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.wbcutov'), r = o && o.querySelector('.wicin').getBoundingClientRect(); return o ? { t: o.innerText.replace(/\s+/g, ' '), faces: o.querySelectorAll('.wbf').length, fit: r.left >= 0 && r.right <= innerWidth + 0.5 && o.scrollWidth <= innerWidth + 1 } : null; });
  A(c && /원피스의 인연/.test(c.t) && /한 배를 탄 사이/.test(c.t) && /미호크/.test(c.t) && /주는 피해 \+8%/.test(c.t) && c.faces === 3 && c.fit && !/[—–]|위력|undefined/.test(c.t), 'the scene names the work, the bond and three faces (' + (c && c.t.slice(0, 70)) + ')');
  await shot('work_scene');
  await ev(() => { const o = document.querySelector('.wbcutov'); if (o && o.wbEnd) o.wbEnd(); DS.wbForce = false; DS.G.quiet = true; DS.ui.closeAll(); }); await L.sleep(500);
  // ⑤ 도감: 숨은 인연 상자는 그대로, 그 아래 작품 인연 상자 (맺은 것 먼저, 모인 수)
  await ev(() => { const s = DS.G.save; const m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = 'ichigo'; m.n = DS.WI.ichigo.n; s.wi.o.ichigo = { n: 1, live: 1 }; DS.mercTidy(s); DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(800);
  c = await ev(() => { const o = document.querySelector('.widex'), bx = o.querySelectorAll('.wbbox'), wk = o.querySelector('.wkbox'); wk.open = true; const rows = [...wk.querySelectorAll('.wbr')];
    return { boxes: bx.length, first: bx[0].innerText.replace(/\s+/g, ' ').slice(0, 30), sum: wk.querySelector('summary').innerText.replace(/\s+/g, ' '), n: rows.length, top: rows[0].innerText.replace(/\s+/g, ' '), topOn: rows[0].classList.contains('on'), second: rows[1].innerText.replace(/\s+/g, ' '), hiddenNone: o.querySelectorAll('.wbr.none').length, empty: wk.querySelectorAll('.wbr.wk0').length,
      wide: rows.some(r => r.scrollWidth > r.clientWidth + 1) || o.scrollWidth > o.clientWidth + 1, small: [...wk.querySelectorAll('b, small, i')].some(x => parseFloat(getComputedStyle(x).fontSize) < 10), W: DS.WI_WORK.length }; });
  A(c.boxes === 3 && /^숨은 인연 \d+\/12/.test(c.first) && new RegExp('^작품 인연 1/' + c.W).test(c.sum) && /한 배를 탄 사이/.test(c.sum), 'the dex keeps 「' + c.first.trim() + '」 and adds 「' + c.sum.slice(0, 30) + '」');
  A(c.n === c.W && c.topOn && /한 배를 탄 사이/.test(c.top) && /원피스/.test(c.top) && /맺어져 있다/.test(c.top) && /블리치/.test(c.second) && /1 \/ 3명/.test(c.second) && c.hiddenNone <= 12 && c.empty === c.W - 2 && !c.wide, 'bonds made come first, then works by how many are gathered (' + c.second.slice(0, 40) + ')');
  await shot('work_dex');
  // ⑥ 한 사람이 쓰러지면 흩어진다 (다시 셋이 되면 다시 맺어지고 장면은 다시 뜨지 않는다)
  c = await ev(() => { const s = DS.G.save, B = DS.WI_WORK.filter(x => x.k === 'w_op')[0]; s.wi.o.soro.live = 0; const i = s.mercs.findIndex(m => m.wi === 'soro'); const gone = s.mercs.splice(i, 1)[0]; const off = DS.wbOn(s, B); s.mercs.push(gone); s.wi.o.soro.live = 1; const rows = []; for (let y = 0; y < 8; y++) rows.push(new Array(9).join('.')); const sim = new DS.Sim({ map: rows, units: [], seed: 3, inv: {}, mode: 'scn' }); let found = 0; const em = sim.emit; sim.emit = function (e) { if (e.t === 'wbFound') found++; return em.apply(this, arguments); }; DS.wbArm(sim, s); return { off, on: DS.wbOn(s, B), found }; });
  A(!c.off && c.on && c.found === 0, 'the bond breaks when one is gone and comes back without a second scene');
  // ⑦ 옛 저장과 망가진 칸: 모르는 열쇠는 걷히고 작품 인연의 열쇠는 남는다
  c = await ev(() => { const t = JSON.parse(JSON.stringify(DS.G.save)); t.wtr = ['w_op', 'peach', 'w_nope', 'w_op', 3]; const r = DS.Save.read(JSON.stringify(t)); const o = JSON.parse(JSON.stringify(DS.G.save)); delete o.wtr; const r2 = DS.Save.read(JSON.stringify(o)); return { wtr: r.wtr, old: r2.wtr === undefined }; });
  A(JSON.stringify(c.wtr) === '["w_op","peach"]' && c.old, 'the save keeps known keys only ' + JSON.stringify(c.wtr));
  // ⑧ 좁은 화면 (320)
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(400);
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.widex'), wk = o.querySelector('.wkbox'); wk.open = true; const rows = [...wk.querySelectorAll('.wbr')]; return { wide: rows.some(r => r.getBoundingClientRect().right > innerWidth + 0.5) || document.documentElement.scrollWidth > innerWidth + 1 }; });
  A(!c.wide, 'at 320 wide the work bond rows fit');
  await ev(() => { document.querySelector('.widex .wkbox').scrollIntoView(); }); await L.sleep(200); await shot('work_dex_320');
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_workbond');
};
