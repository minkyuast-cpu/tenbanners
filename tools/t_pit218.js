// 2.18.1 바닥 없는 갱도는 이어서 내려간다: 입장 창(층 고르기 없음 · 1층부터) · 층을 깨면 결과 창 없이 다음 층 · 쓰러져도 죽지 않는다
//   (저장의 사람 · 추모 · 가계 · 숙적 · 장례 · 후계 그대로) · 전멸하면 한 판의 결과 창 하나 → 들어간 자리 · 그만두기 · 최고 층 · 옛 저장 · 390 폭
//   H=844 OUT=<폴더> node tools/shot.js tools/t_pit218.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const sw = () => ev(() => document.documentElement.scrollWidth);
  await L.newGame(page, { cls: 'inf', name: '시험' });
  // 가문 셋 · 가문원 · 높은 레벨 (싸움은 시험이 직접 끝낸다)
  await L.edit(page, function () {
    s.opt.cine = 'off'; s.gold = 5000; DS.houseOpenN(s, 3); DS.mercTidy(s); DS.pSync(s);
    DS.charList(s).forEach(function (c) { c.L = 40; var w = DS.bearer(s, c); if (w) w.L = 40; if (c.ps) c.ps.L = 40; }); DS.pSync(s);
    s.cineQ = []; s.news = []; s.pmail = [];
  });
  // 들판에서 들어간다 (돌아올 자리)
  let c = await ev(() => {
    const G = DS.G, s = G.save, f = DS.ZONES[s.town].exits[0].to; DS.enterZone(f, null, null);
    G.sim.units.forEach(u => { if (u.side === 'enemy') { u.aggro = false; } });
    const me = G.sim.byId[G.sel]; return { z: G.zone.id, x: me.x, y: me.y, party: DS.partySpecs(s).filter(u => u.role === 'cmd').length };
  });
  const z0 = c.z, p0 = { x: c.x, y: c.y };
  A(c.party >= 3, 'three houses fight (' + c.party + ' 가주) in the field ' + z0);
  await sleep(400);
  // 저장의 「죽음」 흔적을 세는 손 (모두 그대로여야 한다)
  await ev(() => {
    const W = window.__pitw = { lose: 0, settle: 0, md: 0, ds: 0 };
    const lm = DS.loseMerc; DS.loseMerc = function () { W.lose++; return lm.apply(this, arguments); };
    const ls = DS.linSettle; DS.linSettle = function () { W.settle++; return ls.apply(this, arguments); };
    const md = DS.linMercDied; DS.linMercDied = function () { W.md++; return md.apply(this, arguments); };
    const v = DS.G.view, dsc = v.deathScene; v.deathScene = function () { W.ds++; return dsc ? dsc.apply(this, arguments) : 0; };
  });
  const before = await ev(() => { const s = DS.G.save; return { fallen: (s.fallen || []).length, deaths: ((s.lin && s.lin.log) || []).filter(e => e && e.t === 'death').length, nem: DS.nemCount ? DS.nemCount(s).live + DS.nemCount(s).bg : 0, hero: s.hero, heroPid: s.chars[s.hero].pid, runs: s.runs ? s.runs.n : 0, mercs: s.mercs.length, best: s.pitBest || 0, lapse: !!s.lapse }; });

  // ── 1. 입장 창: 층 고르기 없음 · 규칙 · 입장 ──
  await ev(() => DS.openPit(null)); await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov .pitw'), ov = o && o.closest('.ov'); return { has: !!o, pf: !!ov.querySelector('[data-pf]'), step: !!ov.querySelector('.pitst, [data-pstep]'), rules: o.querySelectorAll('.pitrule li').length, go: (ov.querySelector('#goPit') || {}).textContent, so: o.querySelectorAll('.sobar.gate .sof').length, txt: o.innerText.replace(/\s+/g, ' ') }; });
  A(c.has && !c.pf && !c.step && c.rules === 5 && c.go === '입장' && c.so >= 3, 'entry window: no floor picker, five rule lines (5.1.0: two about the caves), sortie strip, 「입장」 (' + c.txt.slice(0, 120) + ')');
  A(/1층/.test(c.txt) && !/—/.test(c.txt) && !/위력/.test(c.txt), 'entry window starts at floor 1, plain text');
  A((await L.badText(page, '.ov')).length === 0 && (await sw()) <= 390, 'entry window: no NaN/undefined, no sideways scroll at 390');
  await shot('pit_entry');
  await ev(() => { const s = DS.G.save; DS.charList(s).forEach(c => { c.hp = 0.7; c.mp = 0.5; }); s.mercs.forEach(m => { m.hp = 0.8; }); });      // 들어갈 때의 체력 · 마나 (판이 끝나면 그대로)
  await page.click('.ov #goPit'); await sleep(700); await L.skipStory(page, 6); await sleep(500);
  c = await ev(() => ({ pit: DS.G.scn && DS.G.scn.pit, run: !!DS.G.pitRun, safe: !!DS.G.sim.safe, ret: DS.G.ret && DS.G.ret.zone, n: DS.G.save.pitN }));
  A(c.pit === 1 && c.run && c.safe && c.ret === z0 && c.n === 1, '「입장」 starts a run at floor 1 (return spot ' + c.ret + ')');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.sim.hunt = false; });

  // ── 2. 가주 · 가문원이 쓰러진다: 이 판에서만 빠진다 ──
  c = await ev(() => {
    const G = DS.G, s = G.save, sim = G.sim;
    const foe = sim.units.filter(u => u.side === 'enemy' && !u.dead && u.role !== 'boss')[0] || sim.units.filter(u => u.side === 'enemy' && !u.dead)[0];
    const head = sim.cmds().filter(u => u.ch !== s.hero)[0], ch = s.chars[head.ch], who = DS.bearer(s, ch);
    const kin = sim.units.filter(u => u.role === 'merc' && !u.dead && u.owner !== head.id)[0];
    head.surv = false; head.survX = true; if (head.fx) head.fx.undying = 0; sim.kill(head, foe);
    if (kin) { kin.surv = false; kin.survX = true; if (kin.fx) kin.fx.undying = 0; sim.kill(kin, foe); }
    return { hid: head.id, ch: head.ch, bid: who && who.id, kid: kin ? kin.mid : 0, foeName: foe.name, foeNem: foe.nmN || null };
  });
  const fell = c;
  await sleep(900);
  c = await ev((f) => {
    const G = DS.G, s = G.save, W = window.__pitw, ch = s.chars[f.ch];
    return { bearer: !!(DS.bearer(s, ch) && DS.bearer(s, ch).id === f.bid), kin: !f.kid || s.mercs.some(m => m.id === f.kid), down: !!ch.down, vac: !!ch.vac, W: Object.assign({}, W), q: (G.lineageQ || []).filter(e => e && e.t === 'death').length, out: !!G.pitRun.out[f.hid], fellOv: !!document.querySelector('.ov .result.fell'), nmk: G.sim.units.some(u => u.nmN) };
  }, fell);
  A(c.bearer && c.kin && !c.down && !c.vac && c.out, 'a fallen house head and a kin are still in the save, only out for this run');
  A(c.W.lose === 0 && c.W.md === 0 && c.W.ds === 0 && c.q === 0 && !c.fellOv && !c.nmk, 'no merc loss, no death record, no death scene, no 「쓰러짐」 window, no nemesis mark (' + JSON.stringify(c.W) + ')');

  // ── 3. 1층을 깬다: 결과 창 없이 2층 ──
  await ev(() => DS.G.sim.win());
  let seenRes = false, f2 = false;
  for (let i = 0; i < 40 && !f2; i++) { await sleep(150); const r = await ev(() => ({ res: !!document.querySelector('.ov.res26'), pit: DS.G.scn && DS.G.scn.pit })); if (r.res) seenRes = true; if (r.pit === 2) f2 = true; }
  c = await ev((f) => ({ pit: DS.G.scn && DS.G.scn.pit, best: DS.G.save.pitBest, cur: DS.G.save.pitCur, gone: !DS.G.sim.byId[f.hid], cleared: DS.G.pitRun.cleared, cmds: DS.G.sim.cmds().length }), fell);
  A(f2 && !seenRes && c.pit === 2 && c.cleared === 1, 'winning floor 1 rolls into floor 2 with no result window');
  A(c.best >= 1 && c.cur === 2 && c.gone && c.cmds >= 2, 'best floor ' + c.best + ', the fallen head stays out on floor 2 (' + c.cmds + ' 가주 left)');

  // ── 4. 숨 돌리기 화면 (연출을 켜고): 「2층 돌파」 띠 → 3층 띠 ──
  await ev(() => { DS.G.quiet = false; DS.ui.closeAll(); });
  await sleep(1500);
  await ev(() => DS.G.sim.win());
  await sleep(700);
  c = await ev(() => ({ rest: !!(DS.G.pitRun && DS.G.pitRun.rest), info: (document.querySelector('#infoText') || {}).textContent || '', q: (document.querySelector('#quest') || {}).textContent || '' }));
  A(c.rest && /숨을 고른다/.test(c.info) && /그만두기/.test(c.q), 'breather: info line 「' + c.info + '」, goal line offers 「그만두기」 (' + c.q.replace(/\s+/g, ' ') + ')');
  await shot('pit_breather');
  let f3 = false; for (let i = 0; i < 40 && !f3; i++) { await sleep(200); f3 = await ev(() => !!(DS.G.scn && DS.G.scn.pit === 3)); }
  await sleep(500);
  c = await ev(() => { const b = document.querySelector('#banner, .banner'); return { f3: DS.G.scn.pit === 3, ban: b ? b.innerText.replace(/\s+/g, ' ') : '' }; });
  A(c.f3, 'after a few seconds floor 3 loads by itself (banner 「' + c.ban + '」)');
  await shot('pit_floor3_banner');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); });

  // ── 5. 맹주가 쓰러져도 싸움은 이어진다 (죽지 않는다) ──
  c = await ev(() => {
    const G = DS.G, s = G.save, sim = G.sim, hu = sim.byId['c' + s.hero], foe = sim.units.filter(u => u.side === 'enemy' && !u.dead)[0];
    hu.surv = false; hu.survX = true; if (hu.fx) hu.fx.undying = 0; sim.kill(hu, foe);
    return { left: sim.cmds().length };
  });
  await sleep(900);
  c = await ev(() => { const G = DS.G, s = G.save, h = s.chars[s.hero], W = window.__pitw; return { down: !!h.down, vac: !!h.vac, scn: G.scn && G.scn.pit, ending: !!G.ending, W: Object.assign({}, W), left: G.sim.cmds().length }; });
  A(!c.down && !c.vac && c.scn === 3 && !c.ending && c.left >= 1 && c.W.ds === 0, 'the lord falls on floor 3: not down in the save, the fight goes on with ' + c.left + ' 가주');

  // 맹주 없이 다음 층 (4층): 남은 가주만 선다
  await ev(() => DS.G.sim.win());
  let f4 = false; for (let i = 0; i < 40 && !f4; i++) { await sleep(150); f4 = await ev(() => !!(DS.G.scn && DS.G.scn.pit === 4 && !DS.G.ending)); }
  await sleep(1500);
  c = await ev(() => { const G = DS.G, s = G.save; return { hero: !!G.sim.byId['c' + s.hero], cmds: G.sim.cmds().length, sel: !!G.sim.byId[G.sel] }; });
  A(f4 && !c.hero && c.cmds >= 1 && c.sel, 'floor 4 starts without the fallen lord (' + c.cmds + ' 가주, selection on a standing one)');
  // ── 6. 전멸: 한 판의 결과 창 하나 ──
  await ev(() => { const sim = DS.G.sim; sim.units.filter(u => u.side === 'ally' && !u.dead && (u.role === 'cmd' || u.role === 'merc')).forEach(u => { u.surv = false; u.survX = true; if (u.fx) u.fx.undying = 0; sim.kill(u); }); });
  let res = false; for (let i = 0; i < 40 && !res; i++) { await sleep(200); res = await ev(() => !!document.querySelector('.ov .pitres')); }
  c = await ev(() => { const o = document.querySelector('.ov .pitres'), all = document.querySelectorAll('.ov .result'); return { n: all.length, lose: !!document.querySelector('.ov .result.lose'), txt: o ? o.innerText.replace(/\s+/g, ' ') : '', rec: !!(o && o.querySelector('.pitrec .tg')), xb: o ? o.querySelectorAll('.xb [data-v0]').length : 0 }; });
  A(res && c.n === 1 && !c.lose, 'a full wipe ends the run with one result window (no 「전멸」 / church window)');
  A(/3층까지/.test(c.txt) && /깬 층/.test(c.txt) && /최고 기록/.test(c.txt) && /모두 살아서 돌아왔다/.test(c.txt) && c.rec && c.xb >= 3, 'run result: floors cleared, best floor, new record, exp board (' + c.txt.slice(0, 160) + ')');
  A((await L.badText(page, '.ov')).length === 0 && (await sw()) <= 390, 'run result: no NaN/undefined, no sideways scroll at 390');
  await ev(() => DS.xbSkip()); await sleep(300);
  await shot('pit_result');
  await page.click('.ov .pitres [data-close]'); await sleep(600); await L.settle(page, 20000); await sleep(600);
  c = await ev((f) => {
    const G = DS.G, s = G.save, W = window.__pitw, ch = s.chars[f.ch], me = G.sim.byId[G.sel];
    return { scn: !!G.scn, run: !!G.pitRun, z: G.zone.id, x: me && me.x, y: me && me.y, best: s.pitBest, hp: DS.charList(s).every(c => c.hp >= 0.7 && c.hp < 0.73 && c.mp >= 0.5 && c.mp < 0.53) && s.mercs.every(m => m.hp >= 0.8 && m.hp < 0.83), hpv: JSON.stringify([DS.charList(s).map(c => [c.hp, c.mp]), s.mercs.map(m => m.hp)]), bearer: !!DS.bearer(s, ch), kin: !f.kid || s.mercs.some(m => m.id === f.kid),
      fallen: (s.fallen || []).length, deaths: ((s.lin && s.lin.log) || []).filter(e => e && e.t === 'death').length, nem: DS.nemCount ? DS.nemCount(s).live + DS.nemCount(s).bg : 0, hero: s.hero, heroPid: s.chars[s.hero].pid, down: DS.charList(s).some(c => c.down || c.vac), runs: s.runs ? s.runs.n : 0, mercs: s.mercs.length, W: Object.assign({}, W), fun: !!(DS.funeralDue && DS.funeralDue()), lapse: !!s.lapse };
  }, fell);
  A(!c.scn && !c.run && c.z === z0 && Math.abs(c.x - p0.x) + Math.abs(c.y - p0.y) <= 3, 'back where we entered (' + c.z + ' ' + c.x + ',' + c.y + ')');
  A(c.best === 3 && c.hp, 'best floor 3 kept, everyone back with the HP and mana they went in with (no free heal, no loss) ' + c.hpv);
  A(c.bearer && c.kin && c.fallen === before.fallen && c.deaths === before.deaths && c.nem === before.nem && c.hero === before.hero && c.heroPid === before.heroPid && !c.down && c.runs === before.runs && c.mercs === before.mercs && !c.fun && c.lapse === before.lapse,
    'nobody died in the save: same people, no fallen, no death log, no nemesis, same lord, no funeral, no lapse');
  A(c.W.lose === 0 && c.W.settle === 0 && c.W.md === 0 && c.W.ds === 0, 'no death path ran (' + JSON.stringify(c.W) + ')');

  // ── 7. 그만두기: 1층을 깨고 2층에서 「그만두기」 ──
  await ev(() => DS.openPit(null)); await sleep(400);
  await page.click('.ov #goPit1'); await sleep(700); await L.skipStory(page, 4); await sleep(400);      // 5.2.0: 깬 층이 있으면 「1층부터」와 「N층부터」 둘이다
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.sim.win(); });
  f2 = false; for (let i = 0; i < 40 && !f2; i++) { await sleep(150); f2 = await ev(() => !!(DS.G.scn && DS.G.scn.pit === 2 && !DS.G.ending)); }
  A(f2, 'second run: floor 1 again, then floor 2');
  await ev(() => document.querySelector('#quest').click()); await sleep(400);
  c = await ev(() => { const o = document.querySelector('.ov #pitQuit'); return { has: !!o, txt: o ? o.closest('.result').innerText.replace(/\s+/g, ' ') : '' }; });
  A(c.has && /그만 내려갈까/.test(c.txt) && /그만 내려간다/.test(c.txt), 'the goal line asks 「그만 내려갈까?」 with 「그만 내려간다」');
  await shot('pit_quit_ask');
  await page.click('.ov #pitQuit');
  res = false; for (let i = 0; i < 40 && !res; i++) { await sleep(200); res = await ev(() => !!document.querySelector('.ov .pitres')); }
  c = await ev(() => { const o = document.querySelector('.ov .pitres'); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  A(res && /1층까지/.test(c) && /그만 내려왔다/.test(c) && !/새 기록/.test(c), 'quitting shows the run result (1 floor, no new record)');
  await page.click('.ov .pitres [data-close]'); await sleep(600); await L.settle(page, 20000); await sleep(400);
  c = await ev(() => ({ scn: !!DS.G.scn, z: DS.G.zone.id, best: DS.G.save.pitBest, n: DS.G.save.pitN }));
  A(!c.scn && c.z === z0 && c.best === 3 && c.n === 2, 'quit returns to the field, best stays 3, two runs counted');

  // ── 8. 마을에서 · 지도 탭에서 들어가도 그 자리로 ──
  await ev(() => { const s = DS.G.save; DS.enterZone(s.town, null, null); });
  await sleep(500);
  c = await ev(() => ({ z: DS.G.zone.id }));
  const town = c.z;
  await ev(() => DS.openMenu('map')); await sleep(500);
  await ev(() => document.querySelector('.ov .msl.pit').click()); await sleep(500);
  A(await ev(() => !!document.querySelector('.ov .pitw')), 'the map tab pit row opens the entry window in town');
  await page.click('.ov #goPit1'); await sleep(700); await L.skipStory(page, 4); await sleep(300);
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.pitQuit(); }); await sleep(300);
  await page.click('.ov #pitQuit');
  res = false; for (let i = 0; i < 40 && !res; i++) { await sleep(200); res = await ev(() => !!document.querySelector('.ov .pitres')); }
  c = await ev(() => document.querySelector('.ov .pitres').innerText.replace(/\s+/g, ' '));
  A(/1층에서 멈췄다/.test(c), 'quitting before any floor: 「1층에서 멈췄다」');
  await page.click('.ov .pitres [data-close]'); await sleep(600); await L.settle(page, 20000); await sleep(400);
  c = await ev(() => ({ z: DS.G.zone.id, scn: !!DS.G.scn }));
  A(c.z === town && !c.scn, 'entered from town, back in town');

  // ── 9. 갱도 입구 표시 · 옛 저장 ──
  c = await ev(() => {
    const pz = Object.keys(DS.ZONES).filter(id => (DS.ZONES[id].gates || []).some(g => g.dungeon))[0]; DS.enterZone(pz, null, null);
    const p = DS.G.zone.pois.filter(q => q.t === 'dungeon')[0];
    // 5.56.1: 새 게임은 pitG 2 를 달고 나온다 (새 규칙으로 깬 층을 처음 불러올 때 깎지 않게). 그래서 옛 저장은 새 판을 베끼지 않고 그때 모습대로 짓는다:
    //   5.3.0 앞의 판이 마지막으로 쓴 저장 = v14 · ver 가 5.3.0 보다 옛 것 · pitG 없음. 진짜 불러오기 길(판 올림 + fixSave, DS.Save.peek)로 읽는다
    const mk = (ver, o) => { const r = JSON.parse(JSON.stringify(DS.G.save)); r.v = 14; r.ver = ver; delete r.pitG; delete r.pitOld; r.pitBest = 4; r.pitCur = 9; r.pitN = 3; r.pit = 5; r.pitV = 2; Object.assign(r, o || {}); return JSON.stringify(r); };
    const f = DS.Save.peek(mk('5.2.0')), f2 = DS.Save.peek(JSON.stringify(f));      // 옛 규칙의 기록 → 한 번 옮기고, 다시 읽어도 또 깎지 않는다
    const n1 = DS.Save.peek(mk('5.3.0')), n2 = DS.Save.peek(mk('5.56.0')), n3 = DS.Save.peek(mk('5.2.0', { pitG: 2 }));      // 새 규칙으로 깬 기록(5.3.0 뒤의 새 게임 · 이미 옮긴 저장)은 그대로
    const old = JSON.parse(JSON.stringify(DS.G.save)); delete old.pitV; delete old.pitG; old.pit = 4; delete old.pitBest; delete old.pitCur;
    const g = DS.fixSave(old);
    return { sub: p && p.sub, fresh: DS.newSave('x', 'inf').pitG, sv: DS.SAVE_V, v: f.v, best: f.pitBest, cur: f.pitCur, n: f.pitN, pit: f.pit, was: f.pitOld, fg: f.pitG, again: [f2.pitBest, f2.pitCur, f2.pit, f2.pitOld], keep: [n1, n2, n3].map(x => [x.pitBest, x.pitCur, x.pit, x.pitOld == null ? null : x.pitOld, x.pitG]), gb: g.pitBest, gc: g.pitCur, gv: g.pitV };
  });
  A(/최고 3층/.test(c.sub || ''), 'pit gate label 「' + c.sub + '」');
  A(c.v === c.sv && c.best === 3 && c.cur === 4 && c.n === 3 && c.pit === 4 && c.was === 4 && c.fg === 2 && c.gv === 2 && c.gb >= 0 && c.gc >= 1, 'old saves with pitCur / pitN / pit still load; a record of 4 under the old rule is floor 3 now (' + JSON.stringify(c) + ')');      // 5.3.0: 옛 기록은 같은 세기의 새 층으로
  A(c.again.join() === '3,4,4,4', 'reading the converted save again does not shave it a second time: ' + c.again.join());
  A(c.fresh === 2 && c.keep.every(k => k.join() === '4,5,5,,2'), 'a record made under the new rule (new game on 5.3.0 or later, or already converted) keeps its floor: ' + JSON.stringify(c.keep));      // 5.56.1
  A((await sw()) <= 390, 'no sideways scroll');
};
