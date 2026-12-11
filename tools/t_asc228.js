// 2.28.0 「초월」: 10단 Lv10 가주 셋(서로 다른 병과)이 하나로 → 11단. 짝 120가지 · 짝마다 이름 · 기술 · 필살기 · 모습. 11단은 한 레벨에 10단 전체만큼.
//   H=844 OUT=<폴더> node tools/shot.js tools/t_asc228.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, '시험', 'inf');
  // 120 짝 모두: 병과 표 · 기술 · 필살기 · 그림 · 글
  let c = await ev(() => {
    var bad = [], names = {}, n = 0;
    DS.ASC_ORD.forEach(function (k) {
      var A = DS.ASC[k], C = DS.CLASSES[A.cls], sk = DS.SKILLS[A.sk], ul = DS.SKILLS[A.ul]; n++;
      if (!C || C.start !== 11 || !C.master || C.tiers[0] !== A.t) bad.push(k + ':class');
      if (!sk || !ul || !sk.name || !ul.name || !ul.ult || sk.ult) bad.push(k + ':skill');
      if (!DS.SPR[A.cls + '_11'] || !DS.LOOKP[A.cls + '_11']) bad.push(k + ':sprite');
      [sk && sk.desc, ul && ul.desc, A.fl, A.say, A.ulfl, A.t, A.sn, A.un].forEach(function (t) { if (!t || /위력|[—–]/.test(t)) bad.push(k + ':text ' + t); });
      if (names[A.t]) bad.push(k + ':dup ' + A.t); names[A.t] = 1;
      if (DS.lookName('inf', 11, k) !== A.cls + '_11') bad.push(k + ':lookName');
    });
    return { n: n, bad: bad, max: DS.MAX_TIER, need: [DS.expNeed(100), DS.expNeed(101), DS.expNeed(110)], ten: (function () { var t = 0; for (var L = 91; L <= 100; L++) t += DS.expNeed(L); return t; })() };
  });
  A(c.n === 120 && !c.bad.length, '120 pairs, each with its own class, skill, ultimate, sprite and text (' + c.n + ') ' + c.bad.slice(0, 5).join(', '));
  A(c.max === 11 && c.need[1] > c.ten * 0.95 && c.need[1] < c.ten * 1.15 && c.need[2] > c.need[1], '11단: one level costs about all of 10단 (' + c.need[1] + ' vs 10단 total ' + c.ten + ', L110 ' + c.need[2] + ')');
  // 아홉 가문을 열고 가주를 모두 10단 Lv10 으로
  await L.edit(page, function () { DS.houseOpenN(s, 9); DS.mercTidy(s); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 100; b.exp = 0; b.fz = 1; } }); DS.mercTidy(s); DS.pSync(s); });
  c = await ev(() => {
    var s = DS.G.save, out = {}, cs = DS.ascCands(s); out.n = cs.length; out.prog = DS.ascProg(s).ok;
    var hero = cs.filter(function (x) { return x.role === 'hero'; })[0], others = cs.filter(function (x) { return x.role !== 'hero' && x.cls !== hero.cls; });
    var o2 = [others[0]]; for (var i = 1; i < others.length && o2.length < 2; i++) if (others[i].cls !== o2[0].cls) o2.push(others[i]);
    var keys = [hero.key, o2[0].key, o2[1].key]; out.keys = keys;
    out.dupCls = DS.ascOk3(s, [hero.key, o2[0].key, hero.key]).ok;
    out.badRep = DS.ascOk3(s, keys, { rep: o2[0].key }).ok;
    var hc = s.chars[s.hero]; out.st100 = DS.charStats(hc); out.chars0 = DS.charList(s).length;
    out.three = [hero, o2[0], o2[1]].map(function (x) { var t = DS.charStats(x.ch); return { hp: t.hp, main: Math.max(t.atk, t.mag) }; });      // 2.28.3: 하나가 되기 전 세 사람
    var gid = o2.map(function (x) { return x.ch.id; }), gcls = o2.map(function (x) { return x.cls; });
    out.ux = keys.map(function (k) { return DS.ultFor(s, DS.pByKey(s, k)); });      // 2.28.3: 하나가 되기 전 세 사람의 필살기
    var rw = DS.ascend(s, keys); out.ok = !!rw; out.tk = DS.ascKey([hero.cls].concat(gcls));
    out.rw = rw ? { L: rw.L, tz: rw.tz, tk: rw.tk, exp: rw.exp, as3: rw.as3 } : null;
    out.gone = gid.every(function (id) { return !s.chars[id]; }); out.chars1 = DS.charList(s).length;
    out.shut = gcls.every(function (c) { return DS.fzShut(s, c); });
    out.row = { L: hc.L, tk: hc.tk }; out.st101 = DS.charStats(hc);
    out.skills = DS.charSkills(hc); out.A = DS.ASC[out.tk]; out.asU = (rw && rw.asU || []).slice(); out.rowU = (hc.asU || []).slice();
    out.ux3 = DS.ASC_UX; out.sum = ['hp', 'atk', 'mag'].reduce(function (o, k) { o[k] = 0; return o; }, {}); out.ulB = (DS.SKILLS[DS.ASC[out.tk].ul].beats || []).length;
    out.xs = out.skills.slice(1).map(function (k) { var S = DS.SKILLS[k]; return S ? { k: k, ult: !!S.ult, mp: S.mp, cd: S.cd, name: S.name, from: S.asx, uname: DS.SKILLS[S.asx] && DS.SKILLS[S.asx].name } : { k: k }; });
    var old = JSON.parse(JSON.stringify(hc)); delete old.asU; out.oldN = DS.charSkills(old).length;
    var ar = DS.arenaChampSnap ? DS.arenaChampSnap(s) : null, rr = ar && DS.arenaChampRow ? DS.arenaChampRow('t1', ar) : null; out.arena = rr ? rr.skills.filter(function (k) { return /^xu_/.test(k); }).length : -1;
    var u = DS.cmdSpec(hc, true, DS.heroPs(s)); out.look = u.look; out.tier = u.tier; out.title = DS.charTitle(hc); out.name = DS.tierName(hc.cls, 11, hc.tk);
    out.spr = DS.charSprite(hc, s);
    var lg = (s.lin && s.lin.log) || []; out.fuseIn = lg.filter(function (e) { return e.t === 'fuseIn' && e.x && e.x.asc === out.tk; }).length; out.fuse = lg.filter(function (e) { return e.t === 'fuse' && e.x && e.x.asc === out.tk; }).length;
    var P = s.lin && s.lin.P, fused = 0; if (P) for (var k in P) if (P[k].st === 'fused' && P[k].fuAt && P[k].fuAt.asc === out.tk) fused++; out.fusedP = fused;
    return out;
  });
  A(c.n >= 3 && c.prog, 'candidates: every 10단 Lv10 house head (' + c.n + ')');
  A(!c.dupCls && !c.badRep, 'rules: three different people of three different classes; the lord is always the one who rises');
  A(c.ok && c.rw.L === 101 && c.rw.tz === 1 && c.rw.tk === c.tk && c.rw.exp === 0 && c.rw.as3.length === 3, 'ascend: the lord becomes 11단 Lv1 (L101) of pair ' + c.tk + ' 「' + (c.A && c.A.t) + '」');
  A(c.gone && c.chars1 === c.chars0 - 2 && c.shut, 'the other two houses close for this generation (' + c.chars0 + ' → ' + c.chars1 + ' houses)');
  A(c.row.L === 101 && c.row.tk === c.tk, 'the lord house row mirrors L101 and the pair key');
  A(['hp', 'atk', 'def', 'mag', 'res'].every(k => c.st101[k] > c.st100[k]) && c.st101.hp > c.st100.hp * 1.3 && c.st101.atk > c.st100.atk * 1.3, '11단 stats jump past 10단 Lv10 (hp ' + c.st100.hp + ' → ' + c.st101.hp + ', atk ' + c.st100.atk + ' → ' + c.st101.atk + ')');
  const DS_UX = c.ux3, sH = c.three.reduce((a, t) => a + t.hp, 0), sM = c.three.reduce((a, t) => a + t.main, 0), m101 = Math.max(c.st101.atk, c.st101.mag);
  A(c.st101.hp > sH && m101 > sM * 1.5, 'one 11단 Lv1 outweighs the three 10단 Lv10 together (hp ' + c.st101.hp + ' vs ' + sH + ', attack ' + m101 + ' vs ' + sM + ')');
  A(c.ulB === 5, 'the 11단 ultimate strikes in five beats');
  A(c.skills[0] === c.A.sk && c.skills.length === 4, '11단 skill first, then three more: ' + c.skills.join(', '));
  A(c.ux.every(Boolean) && c.asU.join() === c.ux.join() && c.rowU.join() === c.ux.join(), 'the three ultimates they had before merging are kept: ' + c.ux.join(', '));
  A(c.xs.length === 3 && c.xs.every((x, i) => x.k === 'xu_' + c.ux[i] && !x.ult && x.mp === DS_UX.mp && x.cd === DS_UX.cd && x.from === c.ux[i] && x.name === x.uname), 'those ultimates are now normal skills (mp ' + DS_UX.mp + ', cd ' + DS_UX.cd + '): ' + c.xs.map(x => x.name).join(', '));
  A(c.oldN === 4, 'an old 11단 save with no stored ultimates still gets three (one per class)');
  A(c.arena === 3, 'arena champion record keeps the three ultimate skills (' + c.arena + ')');
  A(c.look[0] === c.A.cls && c.look[1] === 11 && c.tier === 11 && /^11단 /.test(c.title) && c.name === c.A.t && c.spr.indexOf(c.A.cls + '_11') === 0, 'battle look, title and portrait use the pair: ' + c.title + ' / ' + c.spr.split('|')[0]);
  A(c.fuseIn === 2 && c.fuse === 1 && c.fusedP === 2, 'family record keeps the two who merged (st fused, chronicle lines)');
  // 필살기 · 경험치 · 저장
  c = await ev(() => {
    var s = DS.G.save, hp = DS.heroPs(s), hc = s.chars[s.hero], out = {}, A = DS.ASC[hp.tk];
    hp.ul = hp.ul || Object.keys(DS.ULTS)[0]; hp.ulr = 1; out.ult = DS.ultFor(s, hp); out.want = A.ul;
    var u = DS.cmdSpec(hc, true, hp); out.uUlt = u.ult;
    var L0 = hp.L; DS.G.save.party = DS.G.save.party || []; out.cap = DS.pCap(hp);
    DS.gainExp(s, DS.expNeed(101) * 0.5, 100); out.L1 = hp.L; out.exp1 = hp.exp;
    for (var i = 0; i < 40; i++) DS.gainExp(s, 4000000, 100); out.L2 = hp.L; out.row2 = hc.L; out.tier2 = DS.tierOfL(hp.L);
    var f = DS.fixSave(JSON.parse(JSON.stringify(s))); out.re = { L: f.chars[f.hero].ps.L, tz: f.chars[f.hero].ps.tz, tk: f.chars[f.hero].ps.tk, rowL: f.chars[f.hero].L, rowTk: f.chars[f.hero].tk, u: (f.chars[f.hero].ps.asU || []).length, ru: (f.chars[f.hero].asU || []).length };
    var g = JSON.parse(JSON.stringify(s)); g.chars[g.hero].ps.tk = 'zzz+bad+key'; g = DS.fixSave(g); out.badKey = { L: g.chars[g.hero].ps.L, tz: g.chars[g.hero].ps.tz, row: g.chars[g.hero].L };
    return out;
  });
  A(c.ult === c.want && c.uUlt === c.want, 'the 11단 ultimate replaces the innate one: ' + c.want);
  A(c.cap === 110 && c.L1 === 101 && c.exp1 > 0, 'half a level of EXP does not level up (L' + c.L1 + ', exp ' + Math.round(c.exp1) + ')');
  A(c.L2 === 110 && c.row2 === 110 && c.tier2 === 11, 'it caps at 11단 Lv10 (L110)');
  A(c.re.L === 110 && c.re.tz === 1 && c.re.tk === c.re.rowTk && c.re.rowL === 110 && c.re.u === 3 && c.re.ru === 3, 'save and load keep 11단 and its three ultimate skills');
  A(c.badKey.L === 100 && !c.badKey.tz && c.badKey.row === 100, 'an unknown pair key falls back to 10단 Lv10');
  // 120 짝의 기술 · 필살기가 진짜 판에서 오류 없이
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.rebuildParty(); DS.enterZone('windy'); }); await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  c = await ev(() => {
    var sim = DS.G.sim, u = sim && sim.units.filter(function (x) { return x.hero && !x.dead; })[0], bad = [], n = 0; if (!u) return { err: 'no sim' };
    DS.G.pause = true;
    DS.ASC_ORD.forEach(function (k) { [DS.ASC[k].sk, DS.ASC[k].ul].forEach(function (id) {
      var S = DS.SKILLS[id], f = sim.units.filter(function (x) { return x.side === 'enemy' && !x.dead; })[0]; u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.casting = null; u.uc = 100; u.dead = false; u.hp = u.mhp; if (S.ult) u.ult = id;
      if (u.skills.indexOf(id) < 0 && !S.ult) u.skills.push(id);
      var tg = S.tg === 'enemy' ? f : S.tg === 'tile' || S.tg === 'dir' ? (f ? { x: f.x, y: f.y } : null) : null;
      try { sim.cast(u, id, tg); n++; } catch (x) { bad.push(id + ':' + x.message); }
      sim.units.forEach(function (x) { if (x.role === 'summon' && x.owner === u.id) x.dead = true; });
    }); });
    var own3 = u.skills.filter(function (k) { return /^xu_/.test(k); }), ok3 = 0, xn = 0, xbad = [];
    own3.forEach(function (id) { var f = sim.units.filter(function (x) { return x.side === 'enemy' && !x.dead; })[0], S = DS.SKILLS[id]; u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.casting = null; u.dead = false; u.hp = u.mhp; var tg = S.tg === 'enemy' ? f : S.tg === 'tile' || S.tg === 'dir' ? (f ? { x: f.x, y: f.y } : null) : null; try { if (sim.cast(u, id, tg) !== false) ok3++; } catch (x) { xbad.push(id + ':' + x.message); } });
    Object.keys(DS.SKILLS).filter(DS.ascUltOk).forEach(function (b) { var id = DS.ascUltSk(b), S = DS.SKILLS[id], f = sim.units.filter(function (x) { return x.side === 'enemy' && !x.dead; })[0]; u.mp = u.mmp = 999; u.gauge = 100; u.cd = {}; u.casting = null; u.dead = false; u.hp = u.mhp; if (u.skills.indexOf(id) < 0) u.skills.push(id);
      var tg = S.tg === 'enemy' ? f : S.tg === 'tile' || S.tg === 'dir' ? (f ? { x: f.x, y: f.y } : null) : null; try { sim.cast(u, id, tg); xn++; } catch (x) { xbad.push(id + ':' + x.message); } sim.units.forEach(function (x) { if (x.role === 'summon' && x.owner === u.id) x.dead = true; }); });
    var fan = sim.areaTiles(u, { tg: 'dir', len: 6, fan: true }, u.x + 6, u.y).length, line = sim.areaTiles(u, { tg: 'dir', len: 6 }, u.x + 6, u.y).length;
    DS.G.pause = false; return { n: n, bad: bad, fan: fan, line: line, own3: own3.length, ok3: ok3, xn: xn, xbad: xbad };
  });
  A(c.n === 240 && !c.bad.length, 'all 240 skills and ultimates cast without error (' + c.n + ') ' + (c.bad || [c.err]).slice(0, 3).join(','));
  A(c.own3 === 3 && c.ok3 === 3, 'in battle the 11단 has the three ultimate skills and can cast them (' + c.ok3 + '/' + c.own3 + ')');
  A(c.xn > 100 && !c.xbad.length, 'every ultimate works as a normal skill copy (' + c.xn + ') ' + (c.xbad || []).slice(0, 3).join(','));
  A(c.fan > c.line, 'fan shape is wider than a line (' + c.fan + ' vs ' + c.line + ')');
  await shot('asc_battle');

  // ── 교회 화면: 초월 칸 · 셋 고르기 · 미리 보기 · 확인 · 연출 · 결과 창 · 도감 ──
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); DS.enterZone(DS.G.save.town); }); await sleep(800); await L.closeAll(page);
  await L.newGame(page, '초월', 'arc');
  await L.edit(page, function () { DS.houseOpenN(s, 9); DS.mercTidy(s); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 100; b.exp = 0; b.fz = 1; } }); DS.mercTidy(s); DS.pSync(s); });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.openShop('church'); }); await sleep(700);
  c = await ev(() => { var o = document.querySelector('.ov'), h4 = [...o.querySelectorAll('h4')].map(x => x.textContent), rows = o.querySelectorAll('[data-ascpick]'); return { h4: h4, rows: rows.length, dex: !!o.querySelector('[data-ascdex]'), sw: document.documentElement.scrollWidth }; });
  A(c.h4.some(t => /^초월/.test(t)) && c.rows >= 3 && c.dex && c.sw <= 390, 'church: a 「초월」 section with ' + c.rows + ' 10단 Lv10 house heads and a dex button');
  await shot('church_asc');
  // 맹주와 서로 다른 두 병과를 고른다
  c = await ev(() => { var s = DS.G.save, cs = DS.ascCands(s), h = cs.filter(x => x.role === 'hero')[0], o2 = cs.filter(x => x.role !== 'hero' && x.cls !== h.cls).slice(0, 2); window.__pk = [h.key, o2[0].key, o2[1].key]; window.__tk = DS.ascKey([h.cls, o2[0].cls, o2[1].cls]); return window.__pk; });
  for (const k of c) { await page.click('.ov [data-ascpick="' + k + '"]'); await sleep(250); }
  c = await ev(() => { var o = document.querySelector('.ov'), card = o.querySelector('.ascard'), A = DS.ASC[window.__tk]; return { card: !!card, name: card && card.querySelector('.ascn b').textContent, want: A.t, sk: card && card.querySelector('.ascs li b').textContent, wantSk: A.sn, ux: (o.querySelector('.ascux b') || {}).textContent || '', go: !!o.querySelector('[data-ascgo]'), lockRep: o.querySelectorAll('[data-ascrep][disabled]').length, sw: document.documentElement.scrollWidth }; });
  A(c.ux.split(', ').length === 3, 'preview names the three ultimates that become skills: ' + c.ux);
  A(c.card && c.name === c.want && c.sk === c.wantSk && c.go && c.lockRep === 2 && c.sw <= 390, 'preview card shows the 11단 they will become: 「' + c.name + '」, skill 「' + c.sk + '」 (lord locked as the one who rises)');
  await ev(() => { var b = document.querySelector('.ov [data-ascgo]'); b.scrollIntoView({ block: 'center' }); }); await sleep(200);
  await shot('church_asc_preview');
  await page.click('.ov [data-ascgo]'); await sleep(500);
  c = await ev(() => { var q = document.querySelector('.ascask'); return q ? { t: q.querySelector('h2').textContent, warn: !!q.querySelector('.mwarn') } : null; });
  A(c && /초월할까/.test(c.t) && c.warn, 'confirm window: 「' + (c && c.t) + '」 with the cannot-undo warning');
  await shot('asc_ask');
  await page.click('#yesAsc'); await sleep(3900);
  c = await ev(() => { var el = document.querySelector('.cine.ck-trans'); return el ? { t: el.querySelector('.crib').textContent, say: (el.querySelector('.csay') || {}).textContent || '', k: [...el.querySelectorAll('.ctzk b')].map(b => b.textContent), hold: el.classList.contains('hold') } : null; });
  A(c && /^11단 /.test(c.t) && c.say && c.k.length === 2 && c.hold, 'cinematic 「초월」: ' + (c && c.t) + ' / 「' + (c && c.say) + '」 / ' + (c && c.k.join(', ')));
  await shot('asc_cine');
  await ev(() => DS.cineSkip()); await sleep(700);
  c = await ev(() => { var o = document.querySelector('.ascres'); return o ? { h: o.querySelector('h2').textContent, up: o.querySelectorAll('.f26up').length, li: o.querySelectorAll('.loot li').length, sw: document.documentElement.scrollWidth } : null; });
  A(c && /^11단 /.test(c.h) && c.up >= 3 && c.li >= 3 && c.sw <= 390, 'result window: ' + (c && c.h) + ', stats up vs 10단 Lv10, skill + ultimate + the three ultimates as skills');
  await shot('asc_result');
  await L.closeAll(page);
  c = await ev(() => { var s = DS.G.save, hc = s.chars[s.hero]; return { L: hc.L, tk: hc.tk, seen: Object.keys(s.ascSeen || {}), want: window.__tk, saved: JSON.parse(localStorage.getItem(Object.keys(localStorage).filter(k => /save/i.test(k))[0]) || 'null') }; });
  A(c.L === 101 && c.tk === c.want && c.seen.indexOf(c.want) >= 0, 'the lord is 11단 Lv1 and the dex marks the pair as seen');
  // 사람 창의 단 사다리 · 도감
  await ev(() => { DS.ui.closeAll(); DS.openShop('church'); }); await sleep(600);
  c = await ev(() => { var o = document.querySelector('.ov'); return { done: o.querySelectorAll('.ascd').length, dexN: o.querySelector('[data-ascdex] b').textContent }; });
  A(c.done === 1 && /^1 \/ 120$/.test(c.dexN), 'church lists the 11단 person, dex counter ' + c.dexN);
  await page.click('.ov [data-ascdex]'); await sleep(600);
  c = await ev(() => { var o = [...document.querySelectorAll('.ov')].pop(); return { n: o.querySelectorAll('.ascx').length, on: o.querySelectorAll('.ascx.on').length, sw: document.documentElement.scrollWidth }; });
  A(c.n === 120 && c.on === 1 && c.sw <= 390, '11단 dex: 120 cells, 1 revealed');
  await shot('asc_dex');
  await page.click('.ov .ascx.on'); await sleep(500);
  A(await ev(() => !!document.querySelector('.ascpop .ascard')), 'tapping a revealed cell shows its card');
  await shot('asc_dex_card');
  await L.closeAll(page);
};
