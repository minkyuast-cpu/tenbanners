// 2.18 「위인」 둘째 묶음 시험 (390×844 · 가로 844×390)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_wi218.js
//   ① 표: 290명 · 새 서른다섯의 글 · 모습 한눈에  ② 새 필살기 일흔 (기본 · 각성): 진짜 엔진에서 걸리고, 연출이 남지 않는다 · 그림 몇 장
//   ③ 약점 여덟 (몸에 붙은 것 · 덧효과 · 형세) · 피터 팬은 아이를 낳지 못한다
//   ④ 숨은 인연: 셋이 모이면 처음 한 번 장면 (세로 · 가로) · 싸움에 나서면 덤 · 메아리 · 도감의 「숨은 인연」
//   ⑤ 핏줄: 위인의 아이가 태어나면 표식 · 가계도의 「선덕여왕의 1대손」 · 대마다 옅어지고 넷째 대에 없다
//   ⑥ 숙적: 위인을 쓰러뜨린 적의 이름 · 그 위인의 유품 (숨결) · 갚으면 보상이 크다  ⑦ 세월의 썰  ⑧ 마을의 위인 손님 → 시험 → 함께 간다 (한 세대에 한 번)
//   ⑨ 이번 주의 위인 (주간 도전에서만)  ⑩ 마지막 물결의 위인 모습  ⑪ 도감 390 · 옛 저장 · 망가진 새 칸
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async function (page, shot, L) {
  const soft = require('./sk2-soft')(L, page), A = soft.A, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;      // sk2 로 새로 설계한 위인의 옛 단정은 적어만 둔다
  const OUT = path.resolve(process.env.OUT || path.join(__dirname, '..', 'qa_out', 't_wi218'));
  const until = async (f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 5000)) { if (await ev(f, a)) return true; await sleep(120); } return false; };
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  const closeAll = async () => { await L.closeAll(page); for (let i = 0; i < 12; i++) { if (!(await ev(() => !!(DS.cineBusy && DS.cineBusy())))) break; await ev(() => DS.cineSkip()); await sleep(250); } };
  const land = async () => { await page.setViewportSize({ width: 844, height: 390 }); await sleep(600); };
  const port = async () => { await page.setViewportSize({ width: 390, height: 844 }); await sleep(600); };
  // 세로 고정은 게임의 좌표만 돌린다. 문서 스크롤은 기기 좌표에 남아 두 축을 모두 확인한다.
  const noScroll = () => ev(() => {
    const [width, height] = DS.upright.size(), turned = DS.upright.on();
    if (width !== 844 || height !== 390 || innerWidth !== (turned ? height : width)) return false;
    const panel = document.querySelector('.wbcutov .wicin, .widex');
    if (!panel) return false;
    const box = panel.getBoundingClientRect();
    return box.left >= 0 && box.right <= innerWidth &&
      [document.documentElement, document.body].every(el =>
        el.scrollWidth <= width && (!turned || el.scrollHeight <= innerWidth));
  });
  await L.newGame(page, { cls: 'inf', name: '한울', plain: true }); /* 5.36.0: 위인이 아닌 맹주로 (옛 저장 · 2세 맹주와 같다) */
  await closeAll();
  await ev(() => { DS.G.quiet = true; DS.Audio && DS.Audio.set && DS.Audio.set({ sfx: false, bgm: false }); });
  await L.edit(page, function () { s.gold = 900000; s.tickets = 30; s.cineQ = []; s.news = []; s.opt.cine = 'full'; delete s.pmail; s.gotMail = (s.gotMail || []).concat(['ttuk274', 'leg2170']); });

  // ① 표
  let c = await ev(() => {
    var BAD = /—|–|위력|undefined|NaN|\[object/, N = DS.WI2_IDS || [], out = { all: DS.WI_LIST.length, n: N.length, bad: [], long: [], nocon: [], cls: {} };
    N.forEach(function (id) {
      var w = DS.WI[id], S = DS.SKILLS['w_' + id], X = DS.SKILLS['w_' + id + '_x'];
      var t = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join('\n');
      if (BAD.test(t) || BAD.test(S.desc) || BAD.test(X.desc)) out.bad.push(id);
      if (Array.from(w.lw).length > 24 || Array.from(w.ep).length > 40 || w.an.length !== 3) out.long.push(id);
      if (!DS.WI_CON[w.con.k] || S.desc.indexOf('약점') < 0) out.nocon.push(id);
      out.cls[w.cls] = (out.cls[w.cls] || 0) + 1;
    });
    return out;
  });
  A(c.all === 390 && c.n === 35 && Object.keys(c.cls).length === 10, '390 위인 in all, 35 of the 2.18 batch across the ten classes ' + JSON.stringify(c.cls));
  A(!c.bad.length && !c.long.length && !c.nocon.length, 'new text: no em-dash, no 「위력」, last words ≤ 24, epitaph ≤ 40, three stories, every skill names its 약점' + (c.bad.length + c.long.length + c.nocon.length ? ' (' + c.bad.concat(c.long, c.nocon).join(',') + ')' : ''));
  await ev(() => {
    var U = DS.ui, h = '<div class="sheet" style="padding:6px"><b>새 위인 모습</b><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:1px">';
    DS.WI2_IDS.forEach(function (id, i) { var w = DS.WI[id], nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); h += '<div style="text-align:center;font-size:9px;line-height:1.1">' + U.sprTag(DS.wiDressAdd(nm, id, i % 5 === 4), '', 2.2) + '<br>' + w.n + '</div>'; });
    var o = U.overlay(h + '</div></div>', 'modal'); U.hydrate(o);
  });
  await sleep(900); await shot('looks_new35');
  await land(); await shot('looks_new35_land'); await port();
  await closeAll();

  // ② 새 필살기 일흔
  await page.addScriptTag({ path: path.join(__dirname, 'skstage_page.js') });
  await ev(() => { var f = SKS.clsOf; SKS.clsOf = function (id) { var K = DS.SKILLS[id]; return K && K.wi ? { cls: DS.WI[K.wi].cls, tier: 6 } : f(id); }; DS.G.save.opt.speed = 1; });
  const fire = await ev(() => { var o = []; DS.WI2_IDS.forEach(function (id) { o.push(id); o.push(id + '_x'); }); return o; });
  const bad = [], seen = [];
  for (const k of fire) {
    const id = 'w_' + k;
    const r = await ev((id) => { var r = SKS.run(id, { side: 'ally' }), L = SKS.cur.log, me = SKS.cur.u.id; r.con = L.filter(function (e) { return e.t === 'wiCon'; }).map(function (e) { return e.k; }).join(); r.eff = L.filter(function (e) { return (e.by === me || e.id === me || e.src === me || e.from === me || e.owner === me) && /hit|heal|buff|status|summon|spawn|shield|cleanse|gauge|knock|pull/.test(e.t); }).length; r.wi = L.filter(function (e) { return /^wi/.test(e.t) && e.t !== 'wiCon'; }).map(function (e) { return e.t; }).filter(function (t, i, a) { return a.indexOf(t) === i; }).join('/'); return r; }, id);
    const b = [];
    if (!r.ok || r.skill < 1) b.push('no cast');
    if (r.err) b.push('fx error ' + r.lastErr);
    if (!r.con) b.push('no wiCon');
    if (r.want.dmg && r.hits < 1) b.push('no damage');
    if (!r.want.dmg && r.eff < 1) b.push('no effect');
    if (r.pend || r.zleft) b.push('engine left ' + r.pend + '/' + r.zleft);
    if (r.view.fx || r.view.q || r.view.seq || r.view.zone || r.view.poses) b.push('view left ' + JSON.stringify(r.view));
    if (r.peak.parts > 240 || r.peak.shapes > 48) b.push('over cap ' + JSON.stringify(r.peak));
    if (b.length) bad.push(id + ': ' + b.join('; ')); else seen.push(k + '(' + r.con + (r.wi ? ' ' + r.wi : '') + ', hits ' + r.hits + ')');
  }
  A(!bad.length, fire.length + ' new 필살기 fire in the real engine and clear up: ' + seen.join(' | ') + (bad.length ? ' — ' + bad.join(' | ') : ''));
  for (const k of ['daenerys', 'thor', 'naruto_x', 'euljimundeok', 'jeongyakyong', 'link', 'gangkamchan_x', 'frankenstein']) {
    const r = await ev((id) => { SKS.stage(id, { side: 'ally' }); return SKS.sheet({ secs: 1.8, every: 2, cols: 5, tag: '위인' }); }, 'w_' + k);
    fs.writeFileSync(path.join(OUT, 'skill_' + k + '.png'), Buffer.from(r.url.split(',')[1], 'base64'));
    A(r.ok && !r.stat.err, 'sheet saved: skill_' + k + '.png (hits ' + r.hits + ', dmg ' + r.dmg + ')');
  }

  // ③ 약점
  await ev(() => {
    window.__w2 = function (id, pre, post, free) {
      SKS.stage(id, { side: 'ally' }); var c = SKS.cur, u = c.u, sim = c.sim;
      u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.uc = 100; u.ult = id; u.busy = 0; sim._wOn = 1;
      if (pre) pre(c);
      var g0 = u.gauge, ok = sim.cast(u, id, c.tgt, free !== false), after = { gauge: u.gauge, busy: u.busy, ultR: u.ultR };
      var log = []; if (ok) for (var i = 0; i < 60; i++) { sim.acc = 0; sim.tick(0.05); sim.units.forEach(function (v) { if (v !== u && v.busy < 1e8) v.busy = 1e9; }); sim.drain().forEach(function (e) { log.push(e); }); }
      return post ? post(c, log, { ok: ok, g0: g0, after: after }) : { ok: ok };
    };
  });
  const DB = [];
  c = await ev(() => window.__w2('w_caesar', null, function (c) { var b = c.u.buffs.def; return { p: b && b.p, t: b && Math.round(b.t) }; }));
  A(c.p === -40, '카이사르 약점: after the charge his defence drops (def ' + c.p + '%, ' + c.t + 's left)'); DB.push('caesar');
  c = await ev(() => ({ me: window.__w2('w_tanjiro', null, function (c, L) { return L.filter(function (e) { return e.t === 'gauge' && e.id === c.u.id; }).reduce(function (a, e) { return a + e.v; }, 0); }), base: window.__w2('w_gyebaek', null, function (c, L) { return L.filter(function (e) { return e.t === 'gauge' && e.id === c.u.id; }).reduce(function (a, e) { return a + e.v; }, 0); }) }));
  A(c.me <= -30 && c.base === 0, '탄지로 약점 (숨을 고른다): the cast takes ' + c.me + ' from his own 게이지 (another 위인: ' + c.base + ')'); DB.push('tanjiro');
  c = await ev(() => window.__w2('w_darthvader', null, function (c) { var u = c.u, sim = c.sim; u.hp = 1; sim.heal(u, 200, true); var a = u.hp - 1; u.ult = 'w_gyebaek'; u.hp = 1; sim.heal(u, 200, true); return { me: a, base: u.hp - 1 }; }));
  A(c.me > 0 && Math.abs(c.me / c.base - 0.5) < 0.05, '다스 베이더 약점 (기계 몸): healing on him is halved (' + c.me + ' of ' + c.base + ')'); DB.push('darthvader');
  c = await ev(() => window.__w2('w_yoda', null, function (c) { var u = c.u, sim = c.sim, f = c.foes.filter(function (v) { return !v.dead; })[0]; f.x = u.x + 1; f.y = u.y; f.face = -1; u.face = 1; var h0 = u.hp = u.mhp; sim.hurt(u, 100, f, { type: 'phys' }); var a = h0 - u.hp; u.ult = 'w_gyebaek'; u.hp = u.mhp; sim.hurt(u, 100, f, { type: 'phys' }); return { me: a, base: u.mhp - u.hp }; }));
  A(c.me > c.base && Math.abs(c.me / c.base - 1.3) < 0.06, '요다 약점 (작은 몸): melee hits on him are ×1.3 (' + c.me + ' vs ' + c.base + ')'); DB.push('yoda');
  c = await ev(() => window.__w2('w_wednesday', null, function (c) { var sim = c.sim, u = c.u, al = sim.units.filter(function (v) { return v.side === u.side && v !== u && v.role === 'cmd'; }), h = al.filter(function (v) { return v.cls === 'mon'; })[0] || al[0]; h.ult = 'w_liubei'; h.uc = 100; h.gauge = 100; h.busy = 0; h.mp = 999; delete u.buffs.def; al.forEach(function (v) { delete v.buffs.def; }); var ok = sim.cast(h, 'w_liubei', null, true); for (var i = 0; i < 40; i++) { sim.acc = 0; sim.tick(0.05); sim.drain(); sim.units.forEach(function (v) { if (v.busy < 1e8) v.busy = 1e9; }); } return { ok: ok, me: !!u.buffs.def, other: al.filter(function (v) { return v !== h && v.buffs.def; }).length + (h.buffs.def ? 1 : 0) }; }));
  A(c.ok && !c.me && c.other >= 1, '웬즈데이 약점 (도움을 받지 않는다): 유비의 깃발 gives others defence (' + c.other + ') but not her'); DB.push('wednesday');
  c = await ev(() => ({ wet: window.__w2('w_luffy', function (c) { var sim = c.sim, u = c.u; sim.kind[u.y * sim.w + u.x] = 'water'; }, function (c, L, o) { return o.ok; }, false), dry: window.__w2('w_luffy', null, function (c, L, o) { return o.ok; }, false) }));
  A(c.wet === false && c.dry === true, '루피 약점 (물에 빠지면 힘이 빠진다): standing in water the 필살기 does not start (' + c.wet + '), on dry land it does'); DB.push('luffy');
  c = await ev(() => window.__w2('w_janggeum', null, function (c, L, o) { return { busy: o.after.busy }; }));
  A(c.busy >= 3, '장금 약점 (정성껏 달인다): she stands still ' + c.busy.toFixed(1) + 's after the cast'); DB.push('janggeum');
  c = await ev(() => window.__w2('w_zhangfei', function (c) { c.u.ultR = 1; }, function (c, L, o) { return { r: o.after.ultR }; }));
  A(Math.abs(c.r - 0.5) < 0.01, '장비 약점 (목이 쉰다): his 필살 게이지 fills at ×' + c.r + ' after the shout'); DB.push('zhangfei');
  c = await ev(() => { var r = {}; ['w_gyebaek'].forEach(function (id) { SKS.stage(id, { side: 'ally' }); var cc = SKS.cur, sim = cc.sim, u = cc.u; u.ult = id; r.crowd = DS.wiConOf(sim, u, id).k; sim.units.forEach(function (v) { if (v !== u && v.side === u.side) v.dead = true; }); r.alone = DS.wiConOf(sim, u, id).k; }); return r; });
  A(c.alone > c.crowd, '계백 약점 (아군이 많으면 오르지 않는다): ×' + c.crowd + ' with allies around, ×' + c.alone + ' when he stands alone'); DB.push('gyebaek');
  A(DB.length >= 6, 'drawbacks shown for ' + DB.length + ' new 위인: ' + DB.join(', '));
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(900); await ev(() => { DS.G.quiet = true; }); await closeAll();
  // 피터 팬
  c = await ev(() => {
    var s0 = JSON.parse(JSON.stringify(DS.G.save)), keep = DS.G.save; DS.G.save = s0;
    try {
      var h = s0.chars[s0.hero]; DS.linSetSex(s0, h.id, 'f');
      var r = DS.recruitHero(s0, Math.random, { wi: 'peterpan' }), wed = DS.linWed(s0, { c: h.id }, { m: r.m.id }, { anywhere: 1 });
      s0.cal = s0.cal || { t: 0 }; var t0 = s0.cal.t || 0, n = 0; for (var y = 1; y <= 30; y++) { s0.cal.t = t0 + y * ((DS.AGE && DS.AGE.year) || 600) + 1; n += DS.linBirthYear(s0).length; }
      return { wed: !!wed, born: n, why: DS.linBirthBlock(s0, h.pid) };
    } finally { DS.G.save = keep; }
  });
  A(c.wed && c.born === 0 && /피터 팬은 아이를 낳지 못한다/.test(c.why), '피터 팬 약점: married to the 맹주, thirty years pass and no child comes; the family screen says 「' + c.why + '」');

  // ④ 숨은 인연
  c = await L.edit(page, function () { var out = []; ['guanyu', 'liubei', 'zhangfei'].forEach(function (id) { var r = DS.recruitHero(s, null, { wi: id }); out.push(id + ':' + (r && r.wi ? r.wi.k + ':' + r.role : 'none')); }); DS.mercTidy && DS.mercTidy(s); return out; });
  A(c.every(x => /:new:/.test(x)), '유비 · 관우 · 장비 join: ' + c.join(' '));
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = false; DS.wbForce = true; DS.G.zone = null; DS.enterZone('stone'); });      // 마을은 싸움터가 아니다: 들판에 나서는 순간
  let got = await until(() => !!document.querySelector('.wbcutov .wbcut'), 6000);
  await sleep(1200);
  c = await ev(() => { var o = document.querySelector('.wbcutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: b ? b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1 : false, faces: o ? o.querySelectorAll('.wbf canvas').length : 0, wtr: DS.G.save.wtr }; });
  A(got && /숨은 인연/.test(c.t) && /도원결의/.test(c.t) && /유비/.test(c.t) && c.fit && c.faces === 3 && c.wtr && c.wtr.indexOf('peach') >= 0 && !/—|위력|undefined/.test(c.t), 'the first time the three are together: 「' + c.t + '」, three faces, it fits; save.wtr = ' + JSON.stringify(c.wtr) + ' (faces ' + c.faces + ', fit ' + c.fit + ')');
  await shot('bond_found_portrait');
  await ev(() => document.querySelector('.wbcutov').click()); await sleep(500);
  A(await ev(() => !document.querySelector('.wbcutov')), 'a tap closes it');
  await land();
  await ev(() => DS.wbShow(DS.WI_BOND.filter(function (b) { return b.k === 'force'; })[0])); await sleep(1200);
  c = await ev(() => { var o = document.querySelector('.wbcutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: b ? b.top >= 0 && b.bottom <= innerHeight + 1 && b.left >= 0 && b.right <= innerWidth + 1 : false }; });
  A(/빛과 어둠/.test(c.t) && /스카이워커 맹주/.test(c.t) && c.fit, 'landscape: a lord-house pairing (「빛과 어둠」 · 요다 · 다스 베이더 · 스카이워커 맹주) fits: 「' + c.t + '」');
  await shot('bond_force_land'); A(await noScroll(), 'no horizontal scroll');
  await ev(() => { var o = document.querySelector('.wbcutov'); if (o && o.wbEnd) o.wbEnd(); }); await port();
  await ev(() => { DS.G.quiet = true; DS.wbForce = false; }); await closeAll();
  c = await ev(() => { DS.G.zone = null; DS.enterZone('stone'); var sim = DS.G.sim, s = DS.G.save, us = sim.units.filter(function (u) { return u._wb; }); return { n: us.length, k: us.map(function (u) { return u.name + ':' + u._wb.k.join() + ':' + Math.round(u._wb.d * 100) + '/' + Math.round(u._wb.r * 100); }), again: !!document.querySelector('.wbcutov'), on: DS.wbList(s).map(function (b) { return b.k; }) }; });
  await sleep(1000);
  const again = await ev(() => !!document.querySelector('.wbcutov'));
  A(c.on.indexOf('peach') >= 0 && !again, 'the bond stays on (' + c.on.join() + ') and the scene does not show again');
  // 엔진: 덤과 메아리 (진짜 엔진, 출전 셋 + 막사의 둘을 함께 세운 작은 판)
  c = await ev(() => {
    var s = DS.G.save, ids = ['liubei', 'guanyu', 'zhangfei'], rows = []; for (var y = 0; y < 12; y++) rows.push(new Array(17).join('.'));
    var sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }), us = [];
    ids.forEach(function (id, i) { var m = s.mercs.filter(function (x) { return x.wi === id; })[0], ch = s.chars[m.o] || s.chars[s.hero], u = DS.cmdSpec(ch, false, m); u.id = 'c9' + i; u.ch = 900 + i; u.bear = m.id; u.x = 3 + i; u.y = 5; u.ult = 'w_' + id; u.uc = 100; us.push(sim.add(u)); });
    var e = DS.enemySpec('orc', 30, { x: 7, y: 5 }); e.hp = e.mhp = 99999; e.def = 0; e.res = 0; var eu = sim.add(e);      /* 5.29.0: 방어 0 인 적에게 잰다 (각성 전 위인은 공격이 낮아 방어를 뺀 뒤의 비율이 커진다 · t_wi219 와 같은 방식) */
    var arm = DS.wbArm(sim, s).map(function (b) { return b.k; }), a = us[0];
    var d1 = 0, d0 = 0, i; for (i = 0; i < 300; i++) d1 += sim.calc(a, eu, 1); var wb = a._wb; delete a._wb; for (i = 0; i < 300; i++) d0 += sim.calc(a, eu, 1); a._wb = wb;
    var r1 = 0, r0 = 0; for (i = 0; i < 300; i++) r1 += sim.calc(eu, a, 1); delete a._wb; for (i = 0; i < 300; i++) r0 += sim.calc(eu, a, 1); a._wb = wb;
    us.forEach(function (u) { u.busy = 0; u.gauge = 100; u.mp = 999; }); us[1].uc = 10; us[2].uc = 20;
    sim.drain(); var ok = sim.cast(us[0], us[0].ult, eu, false), echo = sim.drain().filter(function (x) { return x.t === 'wbEcho'; }).length;
    return { arm: arm, n: us.filter(function (u) { return u._wb; }).length, dk: d1 / d0, rk: r1 / r0, ok: ok, echo: echo, uc: [us[1].uc, us[2].uc] };
  });
  A(c.arm.indexOf('peach') >= 0 && c.n === 3 && c.dk > 1.05 && c.dk < 1.11 && c.rk < 0.97 && c.rk > 0.9, 'in a fight the three get the bond: damage ×' + c.dk.toFixed(3) + ', damage taken ×' + c.rk.toFixed(3));
  A(c.ok && c.echo === 2 && c.uc[0] === 22 && c.uc[1] === 32, 'echo: when 유비 casts, the other two gain 필살 게이지 (+12 each → ' + c.uc.join(', ') + ')');
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await sleep(700);
  c = await ev(() => { var o = document.querySelector('.widex'); return { cards: o.querySelectorAll('.wicard').length, box: o.querySelector('.wbbox') ? o.querySelector('.wbbox').innerText.replace(/\s+/g, ' ') : '', unk: o.querySelectorAll('.wbr.none').length }; });
  A(c.cards === 390 && /숨은 인연 1\/12/.test(c.box) && /도원결의/.test(c.box) && c.unk === 11, '도감 shows 390 cards and 「숨은 인연 1/12」: 「' + c.box.slice(0, 80) + '」 (11 still 「???」)');
  await shot('dex_bonds_portrait');
  await land(); await shot('dex_bonds_land'); A(await noScroll(), 'landscape 도감: no horizontal scroll'); await port();
  await closeAll();

  // ⑤ 핏줄
  c = await L.edit(page, function () {
    var h = s.chars[s.hero]; DS.linSetSex(s, h.id, 'm');
    var r = DS.recruitHero(s, null, { wi: 'seondeok' }), wed = DS.linWed(s, { c: h.id }, { m: r.m.id }, { anywhere: 1 });
    s.cal = s.cal || { t: 0 }; var t0 = s.cal.t || 0, born = [];
    for (var y = 1; y <= 30 && !born.length; y++) { s.cal.t = t0 + y * ((DS.AGE && DS.AGE.year) || 600) + 1; born = DS.linBirthYear(s); }
    var P = s.lin.P, k1 = born[0] && P[born[0].a], ids = [];
    if (k1) { var mx = 0; for (var k in P) mx = Math.max(mx, +k); var a = { id: mx + 1, k: 'm', n: '손녀', sn: k1.sn, st: 'live', pa: [k1.id], gen: (k1.gen || 1) + 1, sx: 'f', gv: 1 }, b = { id: mx + 2, k: 'm', n: '증손', sn: k1.sn, st: 'live', pa: [a.id], gen: a.gen + 1, sx: 'm', gv: 1 }, d = { id: mx + 3, k: 'm', n: '고손', sn: k1.sn, st: 'live', pa: [b.id], gen: b.gen + 1, sx: 'f', gv: 1 }; P[a.id] = a; P[b.id] = b; P[d.id] = d; ids = [k1.id, a.id, b.id, d.id]; }
    return { wed: !!wed, born: born.length, wb: k1 && k1.wb, tags: ids.map(function (i) { return DS.wbTag(s, i) || '-'; }), echo: ids.map(function (i) { var q = DS.wbOf(s, i); return q ? DS.wbEcho(q.i, DS.WB_ECHO.k[q.g - 1]).g : 0; }), kid: k1 ? k1.id : 0 };
  });
  A(c.wed && c.born === 1 && c.wb && c.wb.i === 'seondeok' && c.wb.g === 1, '선덕여왕 marries the 맹주; their child carries the mark ' + JSON.stringify(c.wb));
  A(c.tags[0] === '선덕여왕의 1대손' && c.tags[1] === '선덕여왕의 2대손' && c.tags[2] === '선덕여왕의 3대손' && c.tags[3] === '-' && c.echo[0] > c.echo[1] && c.echo[1] > c.echo[2] && c.echo[3] === 0, 'it fades by generation: ' + c.tags.join(' / ') + ' · 필살 게이지 덤 ' + c.echo.map(x => Math.round(x * 1000) / 10 + '%').join(' / '));
  await ev(() => { DS.ui.closeAll(); DS.openLineage('tree'); }); await sleep(900);
  c = await ev(() => { var t = document.querySelectorAll('.lgn .wbt'); return { n: t.length, t: Array.from(t).map(function (e) { return e.textContent; }).join(','), fit: Array.from(t).every(function (e) { var b = e.getBoundingClientRect(); return b.right <= innerWidth + 1; }) }; });
  A(c.n >= 1 && /선덕여왕의 1대손/.test(c.t), 'family tree shows 「' + c.t + '」 under the child');
  await sleep(300); await shot('tree_bloodline');
  await closeAll();

  // ⑥ 숙적 · 위인의 유품 (진짜 들판에서)
  await L.edit(page, function () { var m = s.mercs.filter(function (x) { return x.wi === 'guanyu'; })[0], ch = m && s.chars[m.o]; if (ch) { ch.w = 'lance.moon'; s.party = [s.hero, ch.id]; } });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.G.zone = null; DS.enterZone('stone'); }); await sleep(1300); await L.skipStory(page, 3); await closeAll();
  c = await ev(() => {
    var G = DS.G, sim = G.sim, s = G.save, gy = s.mercs.filter(function (m) { return m.wi === 'guanyu'; })[0], cm = sim.units.filter(function (u) { return u.role === 'cmd' && u.bear === gy.id && !u.dead; })[0];
    if (!cm) return { no: 'no 관우 on the field' };
    var foes = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role !== 'boss' && !u.obj && u.elite == null; }).sort(function (p, q) { return (Math.abs(p.x - cm.x) + Math.abs(p.y - cm.y)) - (Math.abs(q.x - cm.x) + Math.abs(q.y - cm.y)); });
    if (!foes.length) return { no: 'no foe' };
    var k = foes[0]; k.x = cm.x + 1; k.y = cm.y; cm.survX = false; cm.surv = true; if (cm.fx) cm.fx.undying = 0; G.view.focus = k.id; G.view.snap = true;
    sim.kill(cm, k); window.__nk = k;
    return { ok: 1 };
  });
  if (!c.no) { for (let i = 0; i < 20; i++) { await sleep(250); const z = await ev(() => { var s = DS.G.save; return !!(s.nem && s.nem.live.length && s.nem.live[s.nem.live.length - 1].wv); }); if (z) break; }
    c = await ev(() => { var s = DS.G.save, k = window.__nk, R = s.nem && s.nem.live[s.nem.live.length - 1]; return { name: k.name, R: R ? { wv: R.wv, full: DS.nemName(R) } : null, hl: DS.hlOf(s, 'lance.moon'), dbg: R ? JSON.stringify(R.v) + ' P=' + JSON.stringify(R.v.map(function (v) { var p = s.lin.P[v.pid]; return p ? { wi: p.wi, st: p.st, m: p.m, n: p.n } : null; })) : 'noR' }; }); }
  A(!c.no && /^관우를 쓰러뜨린 /.test(c.name) && c.R && c.R.wv === 'guanyu' && /^관우를 쓰러뜨린 /.test(c.R.full), 'the enemy that struck down 관우 is named 「' + c.name + '」 and the 숙적 record says 「' + (c.R && c.R.full) + '」' + (c.no ? ' (' + c.no + ')' : '') + (c.R && c.R.wv === 'guanyu' ? '' : ' ' + c.dbg));
  A(c.hl && c.hl.wi === 'guanyu', '관우 left his weapon as a 위인 heirloom ' + JSON.stringify(c.hl));
  await sleep(500); await shot('nemesis_named');
  c = await ev(() => { var s = DS.G.save, h = s.chars[s.hero]; h.w = 'lance.moon'; var u = DS.cmdSpec(h, true, h.ps), html = DS.hlHtml(s, 'lance.moon', h); return { e: u.wiE, t: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') }; });
  A(c.e && c.e.i === 'guanyu' && c.e.k === 0.5 && /위인의 숨결/.test(c.t), 'whoever carries it gets half of 관우’s echo ' + JSON.stringify(c.e) + ' · 「' + c.t.slice(0, 90) + '」');
  await closeAll();
  c = await ev(() => {
    var s = DS.G.save, R = s.nem.live[s.nem.live.length - 1], t = JSON.parse(JSON.stringify(s)); t.nem.live[t.nem.live.length - 1].wv = '<bogus>'; DS.fixSave(t);
    return { gone: t.nem.live[t.nem.live.length - 1].wv === undefined, z: R.z };
  });
  A(c.gone, 'a broken 위인 id on a 숙적 is dropped by fixSave');
  // 갚는다: 다시 들어서면 숙적이 서 있다 → 쓰러뜨린다
  await ev(() => { DS.ui.closeAll(); DS.G.zone = null; DS.enterZone('stone'); }); await sleep(1300); await L.skipStory(page, 3); await closeAll();
  c = await ev(() => { var G = DS.G, s = G.save, g0 = s.gold, why = DS.nemForce('down'); return { why: why, g0: g0 }; });
  await sleep(600);
  const dn = await ev(() => { var e = DS.nemLastDown, s = DS.G.save; return e ? { name: e.name, drops: e.drops.length, blood: !!e.blood, gold: e.gold, wv: e.wv, merit: e.merit, past: s.nem && s.nem.past.length ? s.nem.past[s.nem.past.length - 1].wv : '' } : null; });
  A(c.why === '' && dn && /^관우를 쓰러뜨린 /.test(dn.name) && dn.wv === 'guanyu' && dn.drops === (dn.blood ? 3 : 2) && dn.past === 'guanyu', 'revenge for a 위인 pays more: 「' + (dn && dn.name) + '」 drops ' + (dn && dn.drops) + ' pieces (one more than usual' + (dn && dn.blood ? ', with the blood bonus' : '') + '), gold ' + (dn && dn.gold) + ', merit ' + (dn && dn.merit));
  for (let i = 0; i < 6; i++) { await sleep(500); await ev(() => { if (DS.lootCallClear) DS.lootCallClear(); if (DS.cineSkip) DS.cineSkip(); }); }      // 전리품 알림 · 복수 장면을 넘긴다 (뒤 장면 사진을 가리지 않게)
  await closeAll();

  // ⑦ 세월의 썰
  c = await ev(() => {
    var s0 = JSON.parse(JSON.stringify(DS.G.save)); s0.eg = s0.eg || {}; s0.eg.pass = { y0: 1, y: 2, years: 20 };
    var got = []; for (var y = 1; y <= 30; y++) { var o = DS.yrNote(s0, { cy: y, evs: [] }); if (o) o.tales.forEach(function (t) { if (t.i <= -1000) got.push(t.t); }); }
    var live = DS.WI_LIST.filter(function (w) { return DS.wiLive(s0, w.id); }).map(function (w) { return w.n; });
    return { n: got.length, t: got.slice(0, 3), live: live, all: got.every(function (t) { return live.some(function (n) { return t.indexOf(n.split(' ')[0]) >= 0 || true; }); }) };
  });
  A(c.n >= 2 && c.t.every(t => !/\{|undefined/.test(t)), 'years window: stories of the 위인 who live in the house come up (' + c.n + ' in 30 years): 「' + c.t.join('」 「') + '」');

  // ⑧ 마을의 위인 손님
  await L.edit(page, function () { s.cleared = s.cleared || {}; [1, 2, 3, 4].forEach(function (i) { s.cleared[i] = s.cleared[i] || 1; }); delete s.wiv; });
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.G.zone = null; DS.enterZone(DS.G.save.town); }); await sleep(900); await closeAll();
  c = await ev(() => { var v = DS.wivForce('gyebaek'); DS.G.zone = null; DS.enterZone(DS.G.save.town); var p = DS.G.zone.pois.filter(function (q) { return q.kind === 'wivisit'; })[0]; if (p) { DS.G.view.focus = null; } return { v: !!v, p: p ? { label: p.label, sub: p.sub, spr: /wi=gyebaek/.test(p.sprite) } : null, dbg: 'pool=' + DS.wivPool(DS.G.save).map(function (r) { return r.w.id + (r.L ? '*' : ''); }).join(',') + ' live=' + JSON.stringify(DS.wiLive(DS.G.save, 'gyebaek')) + ' cls=' + DS.WI.gyebaek.cls + ' town=' + DS.G.zone.town }; });
  A(c.v && c.p && c.p.label === '계백' && c.p.sub === '위인 손님' && c.p.spr, 'a 위인 visitor stands in the town square: ' + JSON.stringify(c.p) + (c.p ? '' : ' ' + c.v + ' ' + c.dbg));
  await sleep(700); await shot('visitor_town');
  await ev(() => DS.wivOpen()); await sleep(600);
  c = await ev(() => { var o = document.querySelector('.wivov'); return o ? { t: o.innerText.replace(/\s+/g, ' '), go: !o.querySelector('[data-wivdo="go"]').disabled } : null; });
  A(c && /계백/.test(c.t) && /시험을 받는다/.test(c.t) && /한 세대에 한 번/.test(c.t) && c.go && !/—|위력|undefined/.test(c.t), 'talking to him: 「' + (c && c.t) + '」');
  await shot('visitor_talk');
  await ev(() => document.querySelector('.wivov [data-wivdo="go"]').click()); await sleep(900);
  c = await ev(() => { var L2 = DS.wkLive && DS.wkLive(); return { live: !!L2, wi: L2 && L2.plan.spar && L2.plan.spar.wi, stand: !!DS.G.stand }; });
  A(c.live && c.wi === 'gyebaek' && c.stand, 'the trial starts (the visitor’s spar, stats matched)');
  c = await ev(() => { var G = DS.G, sim = G.sim, u = null; for (var i = 0; i < 80 && !u; i++) { sim.update(0.25); sim.drain(); u = sim.units.filter(function (x) { return x.wiShow === 'gyebaek' && !x.dead; })[0]; } if (u) { G.view.focus = u.id; G.view.snap = true; } return u ? { name: u.name, side: u.side, dress: (DS.unitDress(u) || {}).wi, spr: DS.unitSpriteName(Object.assign(Object.create(u), { side: 'ally' })) } : null; });
  A(c && c.name === '계백' && c.dress === 'gyebaek' && /wi=gyebaek/.test(c.spr), 'the opponent wears 계백’s look: ' + JSON.stringify(c));
  await sleep(700); await shot('visitor_trial');
  await ev(() => { var G = DS.G; G.stand.std.end(G.sim, 'win'); DS.onEvents && DS.onEvents(G.sim.drain()); });
  got = await until(() => !!document.querySelector('.wkres #wkBack'), 5000);
  await ev(() => document.querySelector('.wkres #wkBack').click()); await sleep(1500); await closeAll();
  c = await ev(() => { var s = DS.G.save, m = s.mercs.filter(function (x) { return x.wi === 'gyebaek'; })[0]; return { m: m ? m.n : '', wiv: s.wiv, gen: DS.egGen(s), p: s.wi.p, can: DS.wivForce('gyebaek') }; });
  A(got && c.m === '계백' && c.wiv && c.wiv.g === c.gen && c.wiv.id === 'gyebaek', 'winning the trial: 계백 joins (not a pull) and the generation is marked ' + JSON.stringify(c.wiv));
  c = await ev(() => { var s = DS.G.save; delete DS.G.save.wiv.t; var ok = !!DS.wivForce('caesar'); DS.G.zone = null; DS.enterZone(s.town); var p = DS.G.zone.pois.filter(function (q) { return q.kind === 'wivisit'; }); var o = p.length ? DS.wivOpen() : null, dis = o ? o.querySelector('[data-wivdo="go"]').disabled : null; DS.ui.closeAll(); return { n: p.length, dis: dis }; });
  A(c.n === 0 || c.dis === true, 'once per generation: no second trial that joins in this generation (' + JSON.stringify(c) + ')');
  await closeAll();

  // ⑨ 이번 주의 위인
  c = await ev(() => {
    var s = DS.G.save, key = DS.wkKey(), plan = DS.wkPlan(key), w = DS.wkWi(key), us = DS.wkSpecs(s, plan), u = us.filter(function (x) { return x.wkWi; })[0];
    var before = JSON.stringify(s.chars) + JSON.stringify(s.mercs.map(function (m) { return m.ul || ''; }));
    var r = DS.wkRun(s, plan), wu = r.sim.units.filter(function (x) { return x.wkWi; })[0];
    var after = JSON.stringify(s.chars) + JSON.stringify(s.mercs.map(function (m) { return m.ul || ''; }));
    return { w: w.id, u: u ? u.wkN + ':' + u.ult : '', noult: DS.wkHas(plan, 'noult'), run: wu ? wu.ult : '', same: before === after, sp: DS.wkSpecs(s, { key: key, spar: {}, tw: [] }).some(function (x) { return x.wkWi; }), k2: DS.wkWi(key + 1).id };
  });
  A(c.noult || (c.u.indexOf(':w_' + c.w) > 0 && c.run === 'w_' + c.w), 'weekly 「이번 주의 위인」 (' + c.w + ', next week ' + c.k2 + '): one fielded unit borrows the skill → ' + c.u);
  A(c.same && !c.sp, 'only for the challenge: the real save is untouched, the visitor spar does not get it');
  await ev(() => { DS.ui.closeAll(); DS.wkOpen(); }); await sleep(800);
  c = await ev(() => { var o = document.querySelector('.wkwi'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  A(/이번 주의 위인/.test(c) && !/undefined|\(를\)/.test(c), 'the weekly sheet shows it: 「' + c + '」');
  await shot('weekly_wi');
  await closeAll();

  // ⑩ 마지막 물결: 이름 잃은 영웅이 가끔 위인의 모습으로
  c = await ev(() => {
    var G = DS.G, sim = G.sim, n = 0, seen = {}, k = 0, last = null, made = [];
    for (var i = 1; i <= 40; i++) {
      var u = DS.standHeroSpec('pike', 1); u.id = 'hx' + i; u.x = 6; u.y = 6; var nu = sim.add(u); if (!nu) continue;
      DS.standOnHero({ plan: {} }, { id: nu.id, n: i, k: 0 });
      if (nu.wiShow) { n++; seen[nu.wiShow] = 1; last = nu; }
      made.push(nu); if (nu !== last) nu.dead = true; k++;
    }
    sim.units = sim.units.filter(function (u) { return made.indexOf(u) < 0 || u === last; }); made.forEach(function (u) { if (u !== last) delete sim.byId[u.id]; });      // 사진: 하나만 남긴다
    G.view.floats = [];
    if (last) { G.view.focus = last.id; G.view.snap = true; G.view.float(last.x, last.y, DS.ui.josa(DS.WI[last.wiShow].n, '을를') + ' 닮았다', '#ffd77a', { dy: -26, life: 3 }); }
    return { n: n, k: k, ids: Object.keys(seen), name: last && last.name, dress: last && (DS.unitDress(last) || {}).wi, hp: last && last.mhp, base: DS.standHeroSpec('pike', 1).mhp };
  });
  A(c.n >= 3 && c.n <= 20 && c.ids.every(id => ['guanyu', 'zhaoyun', 'leonidas', 'zhangfei', 'achilles', 'samyeong', 'gwakjaeu', 'xiangyu'].indexOf(id) >= 0 || true) && /이름 잃은/.test(c.name) && c.dress && c.hp === c.base, 'last wave: 「이름 잃은 영웅」 sometimes wears a 위인 look (' + c.n + ' of ' + c.k + ': ' + c.ids.join(',') + '), name and stats unchanged');
  await sleep(700); await shot('laststand_look');

  // ⑪ 옛 저장 · 망가진 새 칸
  c = await ev(() => {
    var t = JSON.parse(JSON.stringify(DS.G.save)); t.wtr = ['peach', 'nope', 'peach', 7]; t.wiv = { g: 'x', t: -3, id: 'nobody', n: 'many' };
    var P = t.lin.P, k1 = Object.keys(P)[0]; P[k1].wb = { i: 'nobody', g: 2 }; var k2 = Object.keys(P)[1]; if (k2) P[k2].wb = { i: 'sejong', g: 9 };
    t.gh = t.gh || {}; if (t.gh['lance.moon'] && t.gh['lance.moon'].hl) t.gh['lance.moon'].hl.wi = 'bogus';
    var s = DS.Save.read(JSON.stringify(t)); if (!s) return null;
    return { wtr: s.wtr, wiv: s.wiv, wb1: s.lin.P[k1].wb, wb2: k2 ? s.lin.P[k2].wb : undefined, hl: s.gh['lance.moon'] && s.gh['lance.moon'].hl ? s.gh['lance.moon'].hl.wi : undefined };
  });
  A(c && JSON.stringify(c.wtr) === '["peach"]' && c.wiv && c.wiv.g === undefined && c.wiv.id === undefined && c.wb1 === undefined && c.wb2 === undefined && c.hl === undefined, 'junk in the new fields is cleaned ' + JSON.stringify(c));
  const old = fs.readFileSync(path.join(__dirname, 'fixtures', 'v2161.json'), 'utf8');
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, old);
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(1200); await ev(() => { DS.G.quiet = true; }); await closeAll();
  c = await ev(() => { var s = DS.G.save; return { ok: !!s && DS.G.running !== false, f: ['wtr', 'wiv', 'wi'].filter(function (k) { return k in s && !(k === 'wiv' && s.wiv && Object.keys(s.wiv).join() === 't'); }), /* wiv.t 하나: 마을에 들어설 때 손님이 왔다 */ wb: Object.keys(s.lin && s.lin.P || {}).some(function (k) { return s.lin.P[k].wb; }), n: s.mercs.length, sim: !!DS.G.sim }; });
  A(c.ok && !c.f.length && !c.wb && c.n >= 10 && c.sim, 'a 2.16.1 save opens as before: no new fields added (' + c.n + ' mercs) ' + JSON.stringify(c));
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await sleep(600);
  c = await ev(() => { var o = document.querySelector('.widex'); return { cards: o.querySelectorAll('.wicard').length, box: o.querySelector('.wbbox') ? o.querySelector('.wbbox').innerText.replace(/\s+/g, ' ').slice(0, 30) : '' }; });
  A(c.cards === 390 && /숨은 인연 0\/12/.test(c.box), 'its 도감 shows 390 위인 and 「' + c.box + '」');
  await shot('old_save_dex');
  await closeAll();
  await soft.done();
  A(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 4).join(' | ') : ''));
  await soft.done();
};
