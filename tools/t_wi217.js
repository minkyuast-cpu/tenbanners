// 2.17.0 위인 시험 (390×844 · 가로 844×390)
//   H=844 OUT=<폴더> PAGE=<…/dist/test.html> node tools/shot.js tools/t_wi217.js
//   ① 표: 290명 · 글 (긴 줄표 · 「위력」 없음 · 마지막 말 24자 · 묘비 40자) · 필살기 설명에 약점
//   ② 모집: 영웅관의 「위인까지 n번」 · 정해 둔 굴림(DS.wiForce)으로 진짜 단추 · 조용한 시험에서는 연출이 뜨지 않는다 · 천장 100 · 전설 모집권도 같은 굴림 · 공짜 길(가문을 정해 부르기)은 굴리지 않는다
//   ③ 소환 연출: 세로 · 가로 · 짧게 · 움직임 줄이기 · 끔 ④ 겹침: 각성(표 · 새 칭호 · 윗길 필살기) → 모집권 한 장 ⑤ 위인 테와 「위인」 표 · 들판의 모습
//   ⑥ 필살기: 열 사람이 걸고 풀린다 (약점 사건 · 효과 · 남는 것 없음) · 약점 넷 (몸 · 제 피 · 첫 계책 · 물) · 각성 필살기 단계 5
//   ⑦ 도감 · 박물관 「위인의 방」 ⑧ 싸움에서 쓰러진다: 마지막 말 · 추모 · 사람 줄 · 장례 묘비 · 도감은 「떠났다」 · 다시 오면 새 사람
//   ⑨ 옛 저장(2.16.1, tools/fixtures/v2161.json)이 그대로 열린다 · 망가진 위인 칸은 고쳐진다
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async function (page, shot, L) {
  const soft = require('./sk2-soft')(L, page), A = soft.A, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;      // sk2 로 새로 설계한 위인의 옛 단정은 적어만 둔다
  const OUT = path.resolve(process.env.OUT || path.join(__dirname, '..', 'qa_out', 't_wi217'));
  const until = async (f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 5000)) { if (await ev(f, a)) return true; await sleep(120); } return false; };
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  const closeAll = async () => { await L.closeAll(page); for (let i = 0; i < 12; i++) { if (!(await ev(() => !!(DS.cineBusy && DS.cineBusy())))) break; await ev(() => DS.cineSkip()); await sleep(250); } };      // 가문이 열리는 연출(흐름 안의 것)도 걷는다
  await L.newGame(page, { cls: 'inf', name: '한울', plain: true }); /* 5.36.0: 위인이 아닌 맹주로 (옛 저장 · 2세 맹주와 같다) */
  await ev(() => { DS.WI_P.only = false; });      // 5.29.0: 이 검사는 옛 모집 규칙(등급 굴림 + 위인 5% · 천장 100)의 길을 본다. 봇의 비교(BOTWIOLD)가 쓰는 길이다. 지금 게임의 규칙(위인만 온다)은 t_wionly · t_wish 가 본다
  await closeAll();
  const helpers = () => { window.__last = function (q) { var a = document.querySelectorAll(q); return a.length ? a[a.length - 1] : null; }; window.__pull = function (k) { var b = document.querySelectorAll('.ov [data-pull="' + k + '"]'); b[b.length - 1].click(); }; };      // 닫히는 중인 앞 창이 아니라 맨 위 창
  await page.addInitScript(helpers); await ev(helpers);
  await ev(() => { DS.Audio && DS.Audio.set && DS.Audio.set({ sfx: false, bgm: false }); });

  // ① 표
  let c = await ev(() => {
    var BAD = /—|–|위력|undefined|NaN|\[object/, out = { n: DS.WI_LIST.length, ids: Object.keys(DS.WI).length, ult: 0, bad: [], long: [], nocon: [], cls: {} };
    DS.WI_LIST.forEach(function (w) {
      var S = DS.SKILLS['w_' + w.id], X = DS.SKILLS['w_' + w.id + '_x'];
      if (S && X && S.ult && X.ult && !S.cls && !S.pk && !X.cls && !X.pk) out.ult++;
      var t = [w.n, w.t, w.at, w.q, w.lw, w.ep, w.sk.name, w.sk.desc, w.sk.aw.name, w.sk.aw.desc, w.con.d].concat(w.an).join('\n');
      if (BAD.test(t) || BAD.test(S.desc) || BAD.test(X.desc)) out.bad.push(w.id);
      if (Array.from(w.lw).length > 24 || Array.from(w.ep).length > 40 || w.an.length !== 3) out.long.push(w.id);
      if (S.desc.indexOf('약점') < 0 || X.desc.indexOf('약점') < 0 || !DS.WI_CON[w.con.k]) out.nocon.push(w.id);
      out.cls[w.cls] = (out.cls[w.cls] || 0) + 1;
    });
    return out;
  });
  A(c.n === 390 && c.ids === 390 && c.ult === 390, '390 위인 in the table, each with its own 필살기 and an awakened one, outside every class or persona pool (' + c.ult + ')');
  A(!c.bad.length && !c.long.length && !c.nocon.length, 'text: no em-dash, no 「위력」, last words ≤ 24, epitaph ≤ 40, three stories each; every skill text names its 약점' + (c.bad.length + c.long.length + c.nocon.length ? ' (' + c.bad.concat(c.long, c.nocon).join(',') + ')' : ''));
  A(Object.keys(c.cls).length === 10 && Object.keys(c.cls).every(k => c.cls[k] === 39), 'twenty-three for each of the ten classes (30 + 35 + 35 + 10 + 180) ' + JSON.stringify(c.cls));

  // ② 모집 (진짜 단추)
  await L.edit(page, function () { s.gold = 900000; s.tickets = 30; s.cineQ = []; s.news = []; s.opt.cine = 'full'; delete s.pmail; s.gotMail = (s.gotMail || []).concat(['ttuk274', 'leg2170']); });      // 첫 우편은 받은 셈 (화면을 가리지 않게)
  c = await ev(() => ({ wi: 'wi' in DS.G.save, left: DS.wiPityLeft(DS.G.save) }));
  A(!c.wi && c.left === 100, 'a new game has no 위인 record until the first pull; 100 pulls to go');
  await ev(() => { DS.ui.closeAll(); DS.heroHall(); });
  await sleep(500);
  c = await ev(() => { var p = document.querySelector('.wipity'); return p ? p.innerText.replace(/\s+/g, ' ') : ''; });
  A(/위인까지 100번/.test(c) && /5%/.test(c) && /위인 도감 0\/390/.test(c), '영웅관 shows the pity line: 「' + c + '」');
  await shot('hall_pity');
  // 조용한 시험: 연출 없이 카드
  await ev(() => { DS.G.quiet = true; DS.wiForce = 'zhaoyun'; window.__pull('1'); DS.wiForce = null; });
  await sleep(500);
  c = await ev(() => { var s = DS.G.save, m = s.mercs.filter(function (x) { return x.wi === 'zhaoyun'; })[0], h = s.wi.h[s.wi.h.length - 1]; return { cut: !!window.__last('.wicutov'), card: !!document.querySelector('.pullov'), m: m ? { n: m.n, ttl: m.ttl, g: m.g, ul: m.ul, nk: m.nk, h: !!m.h } : null, h: h, p: s.wi.p, tk: s.tickets }; });
  A(!c.cut && c.card && c.m && c.m.n === '조자룡' && c.m.ttl === '조자룡' && c.m.g === 5 && c.m.ul === 'w_zhaoyun' && c.h.id === 'zhaoyun' && c.h.k === 'new' && c.p === 0, 'forced roll (quiet test): no cut-in, the normal card; 조자룡 joins as 위인 with 「' + (c.m && c.m.nk) + '」 and his own 필살기 ' + JSON.stringify(c.m));
  await shot('pull_card_quiet');
  await closeAll();
  // 연출을 켜고 (G.quiet 끔) 진짜 단추
  await ev(() => { DS.ui.closeAll(); DS.heroHall(); DS.G.quiet = false; DS.wiForce = 'yisunsin'; window.__pull('1'); DS.wiForce = null; });
  let got = await until(() => !!document.querySelector('.wicutov .wicut'), 3000);
  await sleep(1300);
  c = await ev(() => { var o = window.__last('.wicutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', fit: b ? b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1 : false, por: o ? o.querySelectorAll('.wicpor canvas, .wicpor .spr').length : 0 }; });
  A(got && /위인이 왔다/.test(c.t) && /이순신/.test(c.t) && c.fit && c.por >= 1 && !/—|위력|undefined/.test(c.t), 'cut-in on a real pull (portrait): 「' + c.t + '」, it fits the screen');
  await shot('cutin_portrait');
  await ev(() => DS.wiCutEnd()); await sleep(500);
  c = await ev(() => ({ cut: !!window.__last('.wicutov'), card: !!document.querySelector('.pullov') }));
  A(!c.cut && c.card, 'after the cut-in the usual card follows');
  await shot('cutin_then_card');
  await ev(() => { DS.G.quiet = true; }); await closeAll();
  // 천장
  await L.edit(page, function () { s.wi.p = 98; });
  await ev(() => { DS.ui.closeAll(); DS.heroHall(); });
  await sleep(300);
  c = await ev(() => document.querySelector('.wipity').innerText.replace(/\s+/g, ' '));
  A(/위인까지 2번/.test(c), 'pity line counts down: 「' + c + '」');
  const pityRun = await ev(() => {
    var s = DS.G.save, o = [], i, ok = true;
    for (i = 0; i < 2; i++) { var n0 = s.wi.h.length; window.__pull('1'); o.push({ wi: s.wi.h.length > n0, p: s.wi.p }); DS.ui.closeAll(); DS.heroHall(); }
    return o;
  });
  A(!pityRun[0].wi && pityRun[0].p === 99 && pityRun[1].wi && pityRun[1].p === 0, 'the 100th pull always brings a 위인 and the count starts again ' + JSON.stringify(pityRun));
  await closeAll();
  // 굴림 확률 (빈 판 여럿, 화면 밖) · 전설 모집권도 같은 굴림 · 가문을 정해 부르면 굴리지 않는다
  c = await ev(() => {
    var hit = 0, n = 0, leg = 0, legN = 0, free = 0;
    for (var k = 0; k < 60; k++) {
      var s = DS.newSave('굴림' + k, 'inf'); s.gold = 1e9; s.eg = s.eg || {}; s.eg.seed = 1000 + k * 7919; s.wi = { p: 0, t: 0, s: 0 };
      for (var i = 0; i < 30; i++) { var r = DS.recruitHero(s); if (!r) break; n++; if (r.wi) hit++; s.wi.p = 0; }
      for (var j = 0; j < 8; j++) { var r2 = DS.recruitHero(s, null, { minG: 5 }); if (!r2) break; legN++; if (r2.wi) leg++; s.wi.p = 0; }
      var room = DS.heroRoom(s)[0]; if (room) { var r3 = DS.recruitHero(s, null, { ch: room }); if (r3 && r3.wi) free++; }
    }
    return { hit: hit, n: n, leg: leg, legN: legN, free: free };
  });
  A(c.n >= 1000 && c.hit / c.n > 0.025 && c.hit / c.n < 0.09, '2.21.0: about 1 in 20: ' + c.hit + ' of ' + c.n + ' pulls (' + (100 * c.hit / c.n).toFixed(2) + '%)');
  A(c.legN >= 200 && c.leg / c.legN < 0.12, 'the 전설 영웅 모집권 rolls the same way: ' + c.leg + ' of ' + c.legN);
  A(c.free === 0, 'a recruit with a fixed house (free paths) never rolls a 위인');
  // 전설 모집권 단추 + 천장
  await L.edit(page, function () { s.wi.p = 99; });      // 5.32.0: 전설 영웅 모집권은 영웅 모집권으로 합쳐졌다. 모집권 한 장으로 본다
  const tkBefore = await ev(() => DS.G.save.tickets || 0);
  await ev(() => { DS.ui.closeAll(); DS.heroHall(); window.__pull('1'); });
  await sleep(300);
  c = await ev(() => { var s = DS.G.save, h = s.wi.h[s.wi.h.length - 1]; return { ltk: s.tickets || 0, h: h, n: s.wi.h.length }; });
  A(c.ltk === tkBefore - 1 && c.n === 4 && c.h && c.h.k !== 'dup', 'a ticket pull counts toward the same pity: ' + JSON.stringify(c.h));
  await closeAll();
  // 겹침 시험에 쓸 사람: 가문을 맡은 위인 가운데 아직 각성하지 않은 이 (천장 · 전설 모집권이 누구를 데려왔는지는 굴림이 정한다)
  const T = await ev(() => { var s = DS.G.save, ok = function (id) { var m = s.mercs.filter(function (x) { return x.wi === id; })[0]; return m && !m.wa && m.h ? id : ''; }; return ok('zhaoyun') || ok('yisunsin') || s.mercs.filter(function (m) { return m.wi && !m.wa && m.h; }).map(function (m) { return m.wi; })[0] || ''; });
  const TN = await ev((T) => DS.WI[T] ? DS.WI[T].n : '', T);
  A(!!T, 'awakening test uses ' + TN + ' (' + T + ')');

  // ③ 연출: 가로 · 짧게 · 움직임 줄이기 · 끔
  await ev(() => { DS.wiCutForce = true; DS.G.quiet = false; });
  const cutOn = async (k, id) => ev((a) => { DS.ui.closeAll(); var s = DS.G.save, m = s.mercs.filter(function (x) { return x.wi === a.id; })[0]; var o = DS.wiCut({ wi: { id: a.id, k: a.k }, m: m }, function () { window.__cutDone = 1; }); window.__cutDone = 0; return !!o; }, { k, id });
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(600);
  await cutOn('new', 'zhaoyun'); await sleep(1300);
  c = await ev(() => { var o = window.__last('.wicutov'), b = o && o.querySelector('.wicin').getBoundingClientRect(), n = o && o.querySelector('.wicn').getBoundingClientRect(); return { on: !!o, fit: b ? b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1 : false, side: b && n ? n.left > b.left + 40 : false }; });
  A(c.on && c.fit, 'cut-in in landscape fits the screen');
  await shot('cutin_landscape');
  await ev(() => DS.wiCutEnd()); await sleep(300);
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(600);
  c = await ev(() => {
    var s = DS.G.save, o = {};
    s.opt.cine = 'off'; window.__cutDone = 0; o.off = !!DS.wiCut({ wi: { id: 'zhaoyun', k: 'new' } }, function () { window.__cutDone = 1; }); o.offCb = window.__cutDone;
    s.opt.cine = 'full'; DS.wiCutForce = false; DS.G.quiet = true; window.__cutDone = 0; o.quiet = !!DS.wiCut({ wi: { id: 'zhaoyun', k: 'new' } }, function () { window.__cutDone = 1; }); o.quietCb = window.__cutDone;
    DS.wiCutForce = true; DS.G.quiet = false; return o;
  });
  A(!c.off && c.offCb === 1 && !c.quiet && c.quietCb === 1, '「사건 연출: 끔」 and quiet runs skip the cut-in and go straight on');
  c = await ev(() => { var s = DS.G.save; s.opt.cine = 'short'; var t0 = performance.now(); DS.wiCut({ wi: { id: 'zhaoyun', k: 'new' } }, function () { window.__cutT = performance.now() - t0; }); return window.__last('.wicut').className; });
  A(/short/.test(c), '「짧게」 uses the short cut-in (' + c + ')');
  A(await until(() => window.__cutT > 0, 6000), 'it closes by itself');
  c = await ev(() => window.__cutT);
  A(c >= 3000 && c < 4500, 'short cut-in lasts ' + Math.round(c) + 'ms');
  c = await ev(() => { var s = DS.G.save; s.opt.cine = 'full'; s.opt.calm = true; DS.applyCalm && DS.applyCalm(); DS.wiCut({ wi: { id: 'zhaoyun', k: 'up' } }); var el = window.__last('.wicut'), cr = el.querySelector('.wiccr i'); var ry = el.querySelector('.wicray i'); return { cls: el.className, an: getComputedStyle(el.querySelector('.wicin')).animationName, cr: cr ? getComputedStyle(cr).animationName : '', ray: ry ? getComputedStyle(ry).animationName : '' }; });
  await sleep(500); await shot('cutin_calm_awaken');
  A(/calm/.test(c.cls) && /aw/.test(c.cls) && c.an === 'none' && c.cr === 'none' && c.ray === 'none', '움직임 줄이기: a still cut-in, nothing moves or spins (' + JSON.stringify(c) + ')');
  await ev(() => { DS.wiCutEnd(); var s = DS.G.save; s.opt.calm = false; DS.applyCalm && DS.applyCalm(); DS.wiCutForce = false; DS.G.quiet = true; });
  await closeAll();

  // ④ 겹침: 각성 → 모집권
  await ev((T) => { DS.ui.closeAll(); DS.heroHall(); DS.wiForce = T; window.__pull('1'); DS.wiForce = null; }, T);
  await sleep(500);
  c = await ev((T) => { var s = DS.G.save, m = s.mercs.filter(function (x) { return x.wi === T; }), h = s.wi.h[s.wi.h.length - 1]; return { n: m.length, wa: m[0].wa, ul: m[0].ul, nk: m[0].nk, at: DS.WI[T].at, title: DS.wiTitle(m[0]), h: h, o: s.wi.o[T], card: !!document.querySelector('.pullov'), ult: DS.ultBorn(m[0]) }; }, T);
  A(c.n === 1 && c.wa === 1 && c.ul === 'w_' + T + '_x' && c.ult === 'w_' + T + '_x' && c.nk === c.at && c.title === c.at && c.h.k === 'up' && c.o.a === 1 && !c.card, '각성: the same ' + TN + ' gets the stronger 필살기 and the title 「' + c.at + '」, no second person');
  await sleep(300); await closeAll();
  c = await ev((T) => { var s = DS.G.save, t0 = s.tickets; s.mercs.forEach(function (x) { if (x.wi === T) x.by = s.cal.t - 16.5 * DS.AGE.year; });      /* 5.33.0: 각성한 위인이 또 오면 젊어진다. 여기서는 더 젊어질 수 없는 열여섯 살로 두고 모집권이 돌아오는 길을 본다 (젊어지는 길은 t_young) */ DS.ui.closeAll(); DS.heroHall(); DS.wiForce = T; window.__pull('1'); DS.wiForce = null; var h = s.wi.h[s.wi.h.length - 1]; return { t0: t0, t1: s.tickets, h: h, n: s.mercs.filter(function (x) { return x.wi === T; }).length }; }, T);
  A(c.h.k === 'dup' && c.t1 === c.t0 && c.n === 1, 'a third copy gives back one 영웅 모집권 (spent 1, got 1: ' + c.t0 + ' → ' + c.t1 + ')');
  await sleep(400); await closeAll();
  c = await ev((T) => { var X = DS.skfx.tierOf('w_' + T + '_x'), B = DS.skfx.tierOf('w_' + T), d = DS.SKILLS['w_' + T + '_x'].desc; return { X: X, B: B, d: d }; }, T);
  A(c.X === 5 && c.B >= 4, 'awakened 필살기 uses the top effect tier (' + c.B + ' → ' + c.X + '): 「' + c.d + '」');

  // ⑤ 더 부르고 · 위인 테 · 들판
  const more = ['napoleon', 'sunwukong', 'nightingale', 'dracula', 'davinci', 'robinhood', 'zhugeliang'];
  c = await L.edit(page, function () { var out = []; a.forEach(function (id) { if (s.mercs.some(function (m) { return m.wi === id; })) return; var r = DS.recruitHero(s, null, { wi: id }); out.push(id + ':' + (r && r.wi ? r.wi.k + ':' + r.role : 'none')); }); DS.mercTidy && DS.mercTidy(s); DS.pSync && DS.pSync(s); s.cineQ = []; s.news = []; return out; }, more);
  A(c.every(x => /:new:/.test(x)), 'more 위인 join: ' + c.join(' '));
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); });
  await sleep(1200);
  c = await ev(() => ({ fr: document.querySelectorAll('[data-gp].wi').length, aw: document.querySelectorAll('[data-gp].wia').length, bd: Array.from(document.querySelectorAll('.gbdg.wi')).map(e => e.textContent).join(','), col: (function () { var b = document.querySelector('.gbdg.wi'), g = document.querySelector('.gbdg.g5:not(.wi)'); return b ? getComputedStyle(b).backgroundImage + ' / ' + (g ? getComputedStyle(g).backgroundImage : '-') : ''; })() }));
  A(c.fr >= 2 && c.aw >= 1 && /위인/.test(c.bd), 'party screen: 위인 frames (' + c.fr + ', awakened ' + c.aw + ') and the 「위인」 badge in its own colour (' + c.col + ')');
  { const m = (c.col.split(' / ')[0].match(/rgb\((\d+), (\d+), (\d+)\)/) || []).slice(1).map(Number);      // 4.1.0: 그림 느낌에 따라 붉은빛이 조금 다르다 (붉은 쪽이면 된다)
    A(m.length === 3 && m[0] > 200 && m[0] > m[1] + 90 && m[0] > m[2] + 90 && !/^(.+) \/ \1$/.test(c.col), 'the 위인 badge has its own red, not the 전설 gold (' + m.join() + ')'); }
  await shot('party_badges');
  await closeAll();
  // 모습 한눈에 (도감과 같은 그림, 크게) · 들판
  await ev(() => {
    var U = DS.ui, h = '<div class="sheet" style="padding:8px"><b>위인 모습</b><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:2px">';
    DS.WI_LIST.forEach(function (w, i) { var nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); h += '<div style="text-align:center;font-size:10px">' + U.sprTag(DS.wiDressAdd(nm, w.id, i % 4 === 3), '', 2.4) + '<br>' + w.n + '</div>'; });
    var o = U.overlay(h + '</div></div>', 'modal'); U.hydrate(o);
  });
  await sleep(900); await shot('looks_all');
  await closeAll();
  c = await ev(() => { var G = DS.G, sim = G.sim, s = G.save, us = sim ? sim.units.filter(function (u) { var m = u.bear && s.mercs.filter(function (x) { return x.id === u.bear; })[0]; return m && m.wi; }) : []; if (us[0]) { G.view.focus = us[0].id; G.view.snap = true; } return { n: us.length, look: us.map(function (u) { var d = DS.unitDress(u); return d && d.wi; }).join(',') }; });
  A(c.n >= 1 && c.look.split(',').every(Boolean), 'field: 위인 lords stand in the town with their own look (' + c.look + ')');
  await sleep(900); await shot('field_look');

  // ⑥ 필살기: 진짜 엔진 · 진짜 화면
  await page.addScriptTag({ path: path.join(__dirname, 'skstage_page.js') });
  await ev(() => { var f = SKS.clsOf; SKS.clsOf = function (id) { var K = DS.SKILLS[id]; return K && K.wi ? { cls: DS.WI[K.wi].cls, tier: 6 } : f(id); }; DS.G.save.opt.speed = 1; });
  const fire = await ev(() => { var o = []; DS.WI_LIST.forEach(function (w) { o.push(w.id); o.push(w.id + '_x'); }); return o; });      // 290명 모두, 각성한 것까지 580개
  const bad = [], seen = [];
  for (const k of fire) {
    const id = 'w_' + k;
    const r = await ev((id) => { var r = SKS.run(id, { side: 'ally' }), L = SKS.cur.log, me = SKS.cur.u.id; r.con = L.filter(function (e) { return e.t === 'wiCon'; }).map(function (e) { return e.k + ' ' + e.txt; }).join(); r.eff = L.filter(function (e) { return (e.by === me || e.id === me || e.src === me || e.from === me || e.owner === me) && /hit|heal|buff|status|summon|spawn|shield|cleanse/.test(e.t); }).length + L.filter(function (e) { return e.t === 'heal' || e.t === 'buff' || e.t === 'spawn'; }).length; return r; }, id);
    const b = [];
    if (!r.ok || r.skill < 1) b.push('no cast');
    if (r.err) b.push('fx error ' + r.lastErr);
    if (!r.con) b.push('no wiCon');
    if (r.want.dmg && r.hits < 1) b.push('no damage');
    if (!r.want.dmg && r.eff < 1) b.push('no effect');
    if (r.pend || r.zleft) b.push('engine left ' + r.pend + '/' + r.zleft);
    if (r.view.fx || r.view.q || r.view.seq || r.view.zone || r.view.poses) b.push('view left ' + JSON.stringify(r.view));
    if (r.peak.parts > 240 || r.peak.shapes > 48) b.push('over cap ' + JSON.stringify(r.peak));
    if (b.length) bad.push(id + ': ' + b.join('; ')); else seen.push(k + '(' + r.con + ', hits ' + r.hits + ')');
  }
  A(!bad.length, fire.length + ' 필살기 fire in the real engine and clear up: ' + seen.join(' | ') + (bad.length ? ' — ' + bad.join(' | ') : ''));
  for (const k of ['yisunsin', 'sunwukong', 'zhugeliang', 'faust_x']) {
    const r = await ev((id) => { SKS.stage(id, { side: 'ally' }); return SKS.sheet({ secs: 1.8, every: 2, cols: 5, tag: '위인' }); }, 'w_' + k);
    fs.writeFileSync(path.join(OUT, 'skill_' + k + '.png'), Buffer.from(r.url.split(',')[1], 'base64'));
    A(r.ok && !r.stat.err, 'sheet saved: skill_' + k + '.png (hits ' + r.hits + ', dmg ' + r.dmg + ')');
  }
  // 약점 넷 (같은 판, 한 가지만 바꾼다)
  await ev(() => {
    window.__wiOnce = function (id, pre, again) {
      SKS.stage(id, { side: 'ally' }); var c = SKS.cur, u = c.u, sim = c.sim, out = [];
      if (pre) pre(c);
      for (var n = 0; n < (again ? 2 : 1); n++) {
        u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.uc = 100; u.ult = id; u.busy = 0; var hp0 = u.hp, ok = sim.cast(u, id, c.tgt, true); u.busy = 1e9;
        var log = []; for (var i = 0; i < 90; i++) { sim.acc = 0; sim.tick(0.05); sim.units.forEach(function (v) { if (v.busy < 1e8) v.busy = 1e9; if (v.side !== u.side && v.hp < v.mhp * 0.5) v.hp = v.mhp; }); sim.drain().forEach(function (e) { log.push(e); }); }
        var con = log.filter(function (e) { return e.t === 'wiCon'; })[0];
        out.push({ ok: ok, k: con && con.k, txt: con && con.txt, dmg: log.filter(function (e) { return e.t === 'hit' && e.by === u.id && e.type !== 'burn'; }).reduce(function (a, e) { return a + (+e.v || 0); }, 0), self: log.filter(function (e) { return e.t === 'hit' && e.id === u.id && e.type === 'burn'; }).reduce(function (a, e) { return a + (+e.v || 0); }, 0), hp0: hp0, hp: u.hp, mhp: u.mhp });
      }
      return out;
    };
  });
  c = await ev(() => ({ full: window.__wiOnce('w_kimyusin')[0], hurt: window.__wiOnce('w_kimyusin', function (c) { c.u.hp = Math.round(c.u.mhp * 0.4); })[0] }));
  A(c.full.k === 1.2 && c.hurt.k === 0.7 && c.hurt.dmg > 0 && c.hurt.dmg / c.full.dmg < 0.7 && c.hurt.dmg / c.full.dmg > 0.45, '김유신 약점 (몸이 다치면 약하다): full HP ×' + c.full.k + ' 「' + c.full.txt + '」 ' + c.full.dmg + ' dmg, at 40% ×' + c.hurt.k + ' 「' + c.hurt.txt + '」 ' + c.hurt.dmg + ' dmg');
  c = await ev(() => window.__wiOnce('w_icarus')[0]);
  A(c.self > 0 && Math.abs(c.self - Math.round(c.mhp * 0.15)) <= 1 && c.hp < c.hp0, '바쿠고 약점 (손이 다친다): the cast burns his own HP by ' + c.self + ' of ' + c.mhp + ' (' + c.hp0 + ' → ' + c.hp + '), never below 1');
  c = await ev(() => { var r = window.__wiOnce('w_icarus', function (c) { c.u.hp = 5; }); return r[0]; });
  A(c.hp >= 1, 'it never kills him: at 5 HP he ends at ' + c.hp);
  c = await ev(() => window.__wiOnce('w_zhugeliang', null, true));
  A(c[0].k === 1.3 && c[1].k === 0.85 && c[1].dmg < c[0].dmg, '제갈량 약점 (같은 싸움에서 두 번째 계책은 읽힌다): ×' + c[0].k + ' → ×' + c[1].k + ' (' + c[0].dmg + ' → ' + c[1].dmg + ' dmg)');
  c = await ev(() => ({ dry: window.__wiOnce('w_yisunsin')[0], sea: window.__wiOnce('w_yisunsin', function (c) { var sim = c.sim, u = c.u; for (var y = u.y - 2; y <= u.y + 2; y++) { var x = u.x - 2; if (x >= 0) sim.kind[y * sim.w + x] = 'water'; } })[0] }));
  A(c.dry.k === 0.9 && c.sea.k === 1.35 && c.sea.dmg > c.dry.dmg, '이순신 약점 (물이 멀면 약하다): dry land ×' + c.dry.k + ' ' + c.dry.dmg + ', water near ×' + c.sea.k + ' ' + c.sea.dmg);
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });
  await page.reload(); await sleep(1500);
  await ev(() => { DS.WI_P.only = false; });
  await page.click('#btnCont'); await sleep(900); await ev(() => { DS.G.quiet = true; }); await closeAll();
  const CNT = await ev((T) => { var s = DS.G.save, ws = s.mercs.filter(function (m) { return m.wi; }); return { n: ws.length, aw: ws.filter(function (m) { return m.wa; }).length, t: (s.mercs.filter(function (m) { return m.wi === T; })[0] || {}).wa }; }, T);
  A(CNT.n >= 9 && CNT.aw >= 1 && CNT.t === 1, 'after reload (save and load): ' + CNT.n + ' 위인 kept (' + CNT.aw + ' awakened), ' + TN + ' still awakened');

  // ⑦ 도감 · 박물관
  await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); });
  // 처음에는 맹주의 병과만 그린다. 기술 구경으로 열 병과를 모두 펼친 뒤 실제 그림을 센다.
  await page.click('.widex [data-wipeek]');
  A(await until(() => document.querySelectorAll('.widex .wicard .wipor canvas').length === 390,30000), '도감 전체 390명의 그림이 완성된다');
  c = await ev(() => { var o = document.querySelector('.widex'); return { cards: o.querySelectorAll('.wicard').length, live: o.querySelectorAll('.wicard.st-live').length, aw: o.querySelectorAll('.wicard.aw').length, unk: Array.from(o.querySelectorAll('.wicard.st-none b')).filter(function (b) { return b.textContent && b.textContent !== '???'; }).length, por: o.querySelectorAll('.wipor .spr, .wipor canvas').length, t: o.querySelector('.wixh').innerText.replace(/\s+/g, ' ') }; });
  A(c.cards === 390 && c.live === CNT.n && c.aw === CNT.aw && c.unk === 390 - CNT.n && c.por === 390, '도감: 390 cards, ' + c.live + ' met, ' + c.aw + ' awakened, ' + c.unk + ' not met yet but named (5.39.0: no 「???」) (' + c.t + ')');
  await shot('dex_grid');
  await ev((T) => document.querySelector('.widex [data-wiid="' + T + '"]').click(), T); await sleep(500);
  c = await ev(() => document.querySelector('.widet').innerText.replace(/\s+/g, ' '));
  A(c.indexOf(TN) >= 0 && /필살기/.test(c) && /약점/.test(c) && /각성/.test(c) && /이야기/.test(c) && !/\{맹주\}|undefined|—|위력/.test(c), '도감 detail: skill, 약점, awakened skill, stories (「' + c.slice(0, 170) + '…」)');
  await shot('dex_detail');
  await closeAll();
  await ev(() => { DS.ui.closeAll(); DS.musOpen('wi'); });
  await sleep(900);
  c = await ev(() => { var o = document.querySelector('.wimus'); return { n: o ? o.querySelectorAll('.wimc').length : 0, aw: o ? o.querySelectorAll('.wimc.aw').length : 0, t: (document.querySelector('.mus-wi .musplq') || {}).innerText || '', at: (function () { var o = window.__last('.ov.mus'), w = document.querySelector('.mus-wi'); return o && o.musAt && w ? o.musAt() === +w.dataset.i : false; })() }; });
  A(c.n === CNT.n && c.aw === CNT.aw && /위인의 방/.test(c.t) && c.at, 'museum 「위인의 방」: ' + c.n + ' portraits (' + c.t.replace(/\s+/g, ' ') + ')');
  await shot('museum_room');
  await closeAll();

  // ⑧ 싸움에서 쓰러진다 (각성한 그 사람: 가문의 가주)
  const zy = await L.edit(page, function () { var m = s.mercs.filter(function (x) { return x.wi === a; })[0], ch = DS.charList(s).filter(function (c) { return DS.bearer(s, c, 1) === m; })[0]; for (var id = 1; id <= 3; id++) DS.applyClear(s, DS.scn(id)); if (ch) DS.sortieSet(s, [ch.id]); DS.partySync(s); s.cineQ = []; s.news = []; return { mid: m.id, ch: ch ? ch.id : 0, party: s.party.slice(), pid: m.pid || 0 }; }, T);
  A(zy.ch && zy.party.indexOf(zy.ch) >= 0, TN + ' leads a house and goes into battle ' + JSON.stringify(zy));
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.funeralForce = false; DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(4)); });
  await sleep(1500);
  c = await ev((mid) => { var sim = DS.G.sim, u = sim.units.filter(function (x) { return x.bear === mid && !x.dead; })[0]; if (!u) return null; DS.G.pause = false; window.__zyU = u.id; sim.kill(u, null); return { id: u.id, name: u.name, look: (DS.unitDress(u) || {}).wi }; }, zy.mid);
  A(c && c.look === T, TN + ' on the battlefield in his own look, then falls (' + JSON.stringify(c) + ')');
  await sleep(2500);
  for (let i = 0; i < 40; i++) { const st = await ev(() => { var G = DS.G, sim = G.sim; if (!G.scn || !sim || sim.result) return 1; sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) sim.kill(u, null); }); return 0; }); if (st) break; await L.skipStory(page, 3); await sleep(700); }
  await sleep(2500);
  await L.settle(page, 40000);
  for (let i = 0; i < 40 && await ev(() => !!document.querySelector('.cine, .ov') || DS.funeralDue()); i++) { if (await page.$('.cine')) await page.click('.cine').catch(() => {}); else { const b = await page.$('.ov [data-close], .ov .btn.gold'); if (b) await b.click().catch(() => {}); } await sleep(500); }      // 7.10.2: 쓰러진 가주의 추모 장면과 추도 창을 사람처럼 넘긴다
  c = await ev((zy) => {
    var T = zy.T, s = DS.G.save, f = (s.fallen || []).filter(function (x) { return x.wi === T; }).pop(), P = s.lin && s.lin.P, p = P && zy.pid ? P[zy.pid] : null;
    var fn = f && (f.fn || (p && p.fn)), dx = DS.wiDex(s).filter(function (r) { return r.w.id === T; })[0];
    return { f: f ? { n: f.n, lw: f.lw, wa: f.wa } : null, p: p ? { wi: p.wi, wa: p.wa, lw: p.lw, st: p.st } : null, ep: fn ? fn.ep : '', want: { lw: DS.WI[T].lw, ep: DS.WI[T].ep }, o: s.wi.o[T], dx: dx.st, live: s.mercs.some(function (m) { return m.wi === T; }) };
  }, Object.assign({ T: T }, zy));
  A(c.f && c.f.lw === c.want.lw && c.f.wa === 1 && !c.live, 'fallen record keeps the 위인 and the last words 「' + (c.f && c.f.lw) + '」');
  A(!zy.pid || (c.p && c.p.wi === 'zhaoyun' && c.p.lw === c.want.lw), 'family-tree person keeps the 위인 mark ' + JSON.stringify(c.p));
  A(c.ep === c.want.ep, 'the funeral record carries the 위인 epitaph 「' + c.ep + '」');
  A(c.dx === 'dead' && c.o.live !== 1 && c.o.d >= 1, '도감 says he has left (' + JSON.stringify(c.o) + ')');
  const WT = await ev((T) => ({ lw: DS.WI[T].lw, ep: DS.WI[T].ep }), T);
  for (let i = 0; i < 6; i++) { await sleep(600); await ev(() => { try { DS.ui.closeAll(); } catch (x) {} if (DS.cineBusy && DS.cineBusy()) DS.cineSkip(); }); }      // 싸움 끝의 전리품 · 모집권 연출이 차례로 뜬다
  await ev(() => { DS.ui.closeAll(); DS.musOpen('wi'); }); await sleep(800); c = await ev((T) => { var e = document.querySelector('.wimus .wimc.st-dead'); if (e) e.scrollIntoView({ block: 'center' }); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }, T); await sleep(400); await shot('museum_after_death'); await closeAll();
  A(c.indexOf(WT.lw) >= 0 && c.indexOf(WT.ep) >= 0, 'museum shows the fallen 위인 with last words and epitaph: 「' + c + '」');
  c = await L.edit(page, function () { var r = DS.recruitHero(s, null, { wi: a }); return r && r.wi ? { k: r.wi.k, wa: r.m.wa || 0, ul: r.m.ul, id: r.m.id } : null; }, T);
  A(c && c.k === 'again' && !c.wa && c.ul === 'w_' + T, 'after the death, the next ' + TN + ' comes as a new person (not awakened): ' + JSON.stringify(c));

  // ⑨ 옛 저장 · 망가진 칸
  const old = fs.readFileSync(path.join(__dirname, 'fixtures', 'v2161.json'), 'utf8');
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, old);
  await page.reload(); await sleep(1500);
  await ev(() => { DS.WI_P.only = false; });
  await page.click('#btnCont'); await sleep(1200); await ev(() => { DS.G.quiet = true; }); await closeAll();
  c = await ev(() => { var s = DS.G.save; return { ok: !!s && DS.G.running !== false, wi: 'wi' in s, n: s.mercs.length, left: DS.wiPityLeft(s), any: s.mercs.some(function (m) { return m.wi; }) }; });
  A(c.ok && !c.wi && !c.any && c.n >= 10 && c.left === 100, 'a 2.16.1 save opens as before: no 위인 fields added, 100 pulls to go (' + c.n + ' mercs)');
  await ev(() => { DS.ui.closeAll(); DS.heroHall(); }); await sleep(400);
  c = await ev(() => { var p = document.querySelector('.wipity'); return p ? p.innerText.replace(/\s+/g, ' ') : ''; });
  A(/위인까지 100번/.test(c), 'its 영웅관 shows 「' + c + '」');
  await closeAll();
  c = await ev(() => {
    var t = JSON.parse(JSON.stringify(DS.G.save));
    t.wi = { p: 'x', t: -5, s: null, o: { zhaoyun: { n: 'lots', a: 7, live: 'yes', at: 42 }, bogus: { n: 3 }, __proto__x: 5, yisunsin: [1, 2] }, h: [{ id: 'bogus', k: 'new' }, { id: 'zhaoyun', k: 'boom' }, { id: 'zhaoyun', k: 'up', tm: 'q' }, 7, null] };
    t.mercs[0].wi = 'nobody'; t.mercs[0].wa = 3; t.mercs[1].wi = 'jeanne'; t.mercs[1].wa = 'yes'; t.fallen = (t.fallen || []).concat([{ id: 9999, n: '가짜', wi: '<b>' }]);
    var s = DS.Save.read(JSON.stringify(t)); if (!s) return null;
    var t2 = JSON.parse(JSON.stringify(DS.G.save)); t2.wi = 'garbage'; var s2 = DS.Save.read(JSON.stringify(t2));
    var t3 = JSON.parse(JSON.stringify(DS.G.save)); t3.wi = [1, 2, 3]; var s3 = DS.Save.read(JSON.stringify(t3));
    return { p: s.wi.p, t: s.wi.t, s: s.wi.s > 0, o: Object.keys(s.wi.o).join(), zy: s.wi.o.zhaoyun, h: s.wi.h, m0: [s.mercs[0].wi, s.mercs[0].wa], m1: [s.mercs[1].wi, s.mercs[1].wa, s.mercs[1].ul], f: s.fallen[s.fallen.length - 1].wi, s2: s2 && s2.wi, s3: s3 && s3.wi, left: DS.wiPityLeft(s) };
  });
  A(c && c.p === 0 && c.t === 0 && c.s && c.o === 'zhaoyun' && c.zy.n === 1 && c.zy.a === 1 && !c.zy.live && !c.zy.at && c.h.length === 1 && c.h[0].tm === 0, 'junk in the 위인 record is cleaned: bad counts reset, unknown ids dropped, history keeps only valid rows ' + JSON.stringify(c && { o: c.o, zy: c.zy, h: c.h }));
  A(c.m0[0] === undefined && c.m0[1] === undefined && c.m1[0] === 'jeanne' && c.m1[1] === 1 && c.m1[2] === 'w_jeanne_x' && c.f === undefined, 'merc fields: an unknown 위인 id is removed, a valid one is made consistent ' + JSON.stringify([c.m0, c.m1]));
  A(c.s2 && typeof c.s2 === 'object' && c.s2.p === 0 && c.s3 && !Array.isArray(c.s3) && c.left >= 1, 'a broken 위인 record (string, array) becomes an empty one; nothing is lost elsewhere');
  await soft.done();
  A(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.slice(0, 4).join(' | ') : ''));
  await soft.done();
};
