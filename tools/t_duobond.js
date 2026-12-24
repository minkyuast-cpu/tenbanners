// 5.44.0 「단짝 인연」: 위인이 둘뿐인 작품은 둘이 한 집에 있으면 맺어진다. 덤과 메아리는 작품 인연의 절반.
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  // ① 표
  let c = await ev(() => { const D = DS.WI_DUO, W = DS.WI_WORK, B = DS.WI_BOND, keys = D.concat(W, B).map(x => x.k), max = { d: 0, r: 0, g: 0, h: 0 };
    W.forEach(x => { for (const k in x.pas) max[k] = Math.max(max[k], x.pas[k]); });
    const txt = D.map(x => [x.n, x.fl, x.work].join(' ')).join(' '), inWork = {}; W.forEach(x => x.ids.forEach(id => { inWork[id] = 1; }));
    const sum = x => Object.keys(x.pas).reduce((a, k) => a + x.pas[k], 0), ids = [].concat.apply([], D.map(x => x.ids));
    return { n: D.length, w: W.length, wNeed: W.every(x => x.need === 3 && !x.duo), two: D.every(x => x.ids.length === 2 && x.need === 2 && x.duo === 1 && x.ids.every(id => !!DS.WI[id])), dup: keys.length !== new Set(keys).size, idDup: ids.length !== new Set(ids).size, both: ids.filter(id => inWork[id]),
      over: D.filter(x => Object.keys(x.pas).some(k => !(x.pas[k] > 0 && x.pas[k] * 2 <= max[k]))).map(x => x.k), sum: Math.max.apply(null, D.map(sum)), sumW: Math.max.apply(null, W.map(sum)), echo: [DS.wbEchoN(D[0]), DS.wbEchoN(W[0]), DS.WI_BOND_P.echo],
      bad: /[—–]|위력|undefined/.test(txt) || /대장(?!간|장)/.test(txt), of: DS.wbWorkOf('woody') && DS.wbWorkOf('woody').k, ofW: DS.wbWorkOf('luffy').k, kind: [DS.wbKind(D[0]), DS.wbKind(W[0]), DS.wbKind(B[0])].join('/'), none: DS.WI_LIST.filter(w => !DS.wbWorkOf(w.id)).length }; });
  A(c.n >= 10 && c.two && !c.dup && !c.idDup && !c.both.length && !c.bad, c.n + ' duo bonds, each of exactly two heroes who belong to no work bond');
  A(c.w >= 25 && c.wNeed, 'the ' + c.w + ' work bonds still need three');
  A(!c.over.length && c.sum * 2 <= c.sumW && c.echo[0] * 2 === c.echo[1] && c.echo[1] === c.echo[2], 'a duo gives at most half of what a work bond gives (largest total ' + c.sum + ', largest work total ' + c.sumW + ', echo ' + c.echo[0] + ' of ' + c.echo[1] + ')');
  A(c.of === 'd_toy' && c.ofW === 'w_op' && c.kind === '단짝 인연/작품 인연/숨은 인연', 'a hero finds the duo the same way as a work bond (' + c.kind + '), ' + c.none + ' heroes still have neither');
  // ② 한 사람이면 아니고 둘이면 맺어진다
  const mk = ids => ev(ids => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail;
    ids.forEach(id => { const w = DS.WI[id], m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = id; m.n = w.n; if (!s.wi || typeof s.wi !== 'object') s.wi = { p: 0, t: 0, o: {}, h: [] }; s.wi.o = s.wi.o || {}; s.wi.o[id] = { n: 1, live: 1 }; });
    DS.mercTidy(s); const B = DS.wbByKey('d_toy'); return { on: DS.wbOn(s, B), mine: DS.wbMine(s, B).length, list: DS.wbList(s).map(x => x.k) }; }, ids);
  c = await mk(['woody', 'luffy']);
  A(!c.on && c.mine === 1 && c.list.indexOf('d_toy') < 0, 'one of the two is not enough (' + c.mine + ' / 2)');
  c = await mk(['buzz']);
  A(c.on && c.mine === 2 && c.list.indexOf('d_toy') >= 0 && c.list.indexOf('w_op') < 0, 'the two together make the bond (우디, 버즈)');
  // ③ 싸움: 두 사람만 덤을 받는다. 한 사람이 필살기를 쓰면 짝의 게이지가 6 오른다
  c = await ev(() => { const s = DS.G.save, B = DS.wbByKey('d_toy'), rows = []; for (let y = 0; y < 12; y++) rows.push(new Array(17).join('.')); const sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }), us = [];
    ['woody', 'buzz', 'luffy'].forEach((id, i) => { const m = s.mercs.filter(x => x.wi === id)[0], ch = s.chars[m.o] || s.chars[s.hero], u = DS.cmdSpec(ch, false, m); u.id = 'c9' + i; u.ch = 900 + i; u.bear = m.id; u.x = 3 + i; u.y = 5; us.push(sim.add(u)); });
    const e = DS.enemySpec('orc', 30, { x: 7, y: 5 }); e.hp = e.mhp = 9999999; e.def = 0; e.res = 0; e.atk = 0; const eu = sim.add(e);
    const arm = DS.wbArm(sim, s).map(b => b.k), a = us[0], b = us[1], o = us[2]; let d1 = 0, d0 = 0; for (let i = 0; i < 400; i++) d1 += sim.calc(a, eu, 1); const wb = a._wb; delete a._wb; for (let i = 0; i < 400; i++) d0 += sim.calc(a, eu, 1); a._wb = wb;
    ['woody', 'buzz', 'luffy'].forEach((id, i) => { us[i].ult = 'w_' + id; }); const isUlt = us.every(u => DS.SKILLS[u.ult] && DS.SKILLS[u.ult].ult);
    a.uc = 100; b.uc = 10; o.uc = 10; a.mp = a.mmp = 999; a.gauge = 999; a.cd = {}; let ok = false, ult = a.ult; try { ok = isUlt && !!sim.cast(a, ult, eu); } catch (x) { ok = 'err ' + x; }
    return { arm, n: us.filter(u => u._wb && u._wb.k.indexOf('d_toy') >= 0).length, third: !!(o._wb && o._wb.k.indexOf('d_toy') >= 0), dk: Math.round(d1 / d0 * 1000) / 1000, wb: wb && { d: wb.d, r: wb.r }, txt: DS.wbPasTxt(B), wtr: (s.wtr || []).slice(), ok, ult, buc: b.uc, ouc: o.uc }; });
  A(c.arm.indexOf('d_toy') >= 0 && c.n === 2 && !c.third && Math.abs(c.dk - 1.04) < 0.02 && c.wb.d === 0.04 && c.wb.r === 0.03, 'in a fight only the two get it: damage ×' + c.dk + ' (' + c.txt + ')');
  A(c.ok === true && c.buc === 16 && c.ouc === 10, 'when one uses the ultimate the partner gets 6 gauge and nobody else does (' + c.ult + ' ' + c.ok + ', ' + c.buc + ', ' + c.ouc + ')');
  A(c.wtr.indexOf('d_toy') >= 0, 'the bond is written to the save the first time');
  // ④ 처음 한 번의 장면
  await ev(() => { DS.G.quiet = false; DS.wbForce = true; DS.G.save.opt.cine = 'full'; DS.wbShow(DS.wbByKey('d_toy')); }); await L.sleep(700);
  c = await ev(() => { const o = document.querySelector('.wbcutov'), r = o && o.querySelector('.wicin').getBoundingClientRect(); return o ? { t: o.innerText.replace(/\s+/g, ' '), faces: o.querySelectorAll('.wbf').length, fit: r.left >= 0 && r.right <= innerWidth + 0.5 && o.scrollWidth <= innerWidth + 1 } : null; });
  A(c && /장난감 방의 단짝/.test(c.t) && /보안관과 우주 대원/.test(c.t) && /우디/.test(c.t) && /버즈/.test(c.t) && /주는 피해 \+4%/.test(c.t) && c.faces === 2 && c.fit && !/[—–]|위력|undefined/.test(c.t), 'the scene shows the two faces and what they get (' + (c && c.t.slice(0, 60)) + ')');
  await shot('duo_scene');
  await ev(() => { const o = document.querySelector('.wbcutov'); if (o && o.wbEnd) o.wbEnd(); DS.wbForce = false; DS.G.quiet = true; DS.ui.closeAll(); }); await L.sleep(500);
  // ⑤ 도감: 셋째 상자
  await ev(() => { const s = DS.G.save; const m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = 'elssa'; m.n = DS.WI.elssa.n; s.wi.o.elssa = { n: 1, live: 1 }; DS.mercTidy(s); DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(800);
  c = await ev(() => { const o = document.querySelector('.widex'), bx = [...o.querySelectorAll('.wbbox')], dk = o.querySelector('.wkduo'); dk.open = true; const rows = [...dk.querySelectorAll('.wbr')];
    return { boxes: bx.map(b => b.querySelector('summary').innerText.replace(/\s+/g, ' ').slice(0, 12)), sum: dk.querySelector('summary').innerText.replace(/\s+/g, ' '), intro: dk.querySelector('.wkintro').innerText, n: rows.length, top: rows[0].innerText.replace(/\s+/g, ' '), topOn: rows[0].classList.contains('on'), second: rows[1].innerText.replace(/\s+/g, ' '),
      wide: rows.some(r => r.scrollWidth > r.clientWidth + 1) || o.scrollWidth > o.clientWidth + 1, D: DS.WI_DUO.length }; });
  A(c.boxes.length === 3 && /^숨은 인연/.test(c.boxes[0]) && /^작품 인연/.test(c.boxes[1]) && new RegExp('^단짝 인연 1/' + c.D).test(c.sum), 'the dex has a third box 「' + c.sum.slice(0, 30) + '」');
  A(c.n === c.D && c.topOn && /보안관과 우주 대원/.test(c.top) && /장난감 방/.test(c.top) && /맺어져 있다/.test(c.top) && /겨울 왕국/.test(c.second) && /1 \/ 2명/.test(c.second) && /한 명 더/.test(c.second) && /절반/.test(c.intro) && !c.wide, 'the made duo comes first, then the one that needs one more (' + c.second.slice(0, 40) + ')');
  await ev(() => { const dk = document.querySelector('.widex .wkduo'); dk.scrollIntoView({ block: 'start' }); }); await L.sleep(300); await shot('duo_dex');
  // 줄을 누르면 두 사람이 보인다
  await ev(() => { [...document.querySelectorAll('.widex .wkduo .wbr')].filter(b => /겨울 왕국/.test(b.innerText))[0].click(); }); await L.sleep(600);
  c = await ev(() => { const o = document.querySelector('.wktrail'); return o ? { t: o.innerText.replace(/\s+/g, ' '), rows: o.querySelectorAll('.wkrow').length, bars: o.querySelectorAll('.wkmeter i').length, lit: o.querySelectorAll('.wkmeter i.lit').length, wide: o.scrollWidth > o.clientWidth + 1 } : null; });
  A(c && /^단짝 인연/.test(c.t.trim()) && c.rows === 2 && c.bars === 2 && c.lit === 1 && /한 명 더/.test(c.t) && /둘이 한 집에 있으면/.test(c.t) && /짝의 필살 게이지가 6 올라요/.test(c.t) && /받는 회복 \+6%/.test(c.t) && !c.wide && !/undefined/.test(c.t), 'its page lists the two, one here and one to find (' + (c && c.t.slice(0, 50)) + ')');
  await shot('duo_page');
  await ev(() => { DS.ui.closeAll(); }); await L.sleep(300);
  // ⑥ 위인의 장에서: 단짝 인연 줄
  // ⑦ 시작 장면: 단짝이면 짝의 이름을 알려 준다
  c = await ev(async () => { DS.G.quiet = false; DS.startDrawForce = true; DS.startDraw(DS.G.save, 'shrek', () => {}); await new Promise(r => setTimeout(r, 400)); const o = document.querySelector('.sdrawov') || document.querySelector('.sdraw'); if (o) o.click(); await new Promise(r => setTimeout(r, 900)); const el = document.querySelector('.sdraw .sdbond'); return { t: el ? el.innerText : '', fit: el ? el.getBoundingClientRect().right <= innerWidth && el.scrollWidth <= el.clientWidth + 1 : false }; });
  A(c.t === '늪의 단짝 동키 · 둘이 만나면 인연이 맺어진다' && c.fit, 'the start scene tells a duo hero who the partner is: 「' + c.t + '」');
  await shot('duo_start');
  await ev(() => { DS.startDrawForce = false; if (DS.startDrawEnd) DS.startDrawEnd(); DS.G.quiet = true; DS.ui.closeAll(); });
  console.log('PASS t_duobond');
};
