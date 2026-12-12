// 3.2.0 「기술은 마나만」: 기술이 행동 게이지를 쓰지 않는다 · 재사용 시간 · 마나 값 · 마나초의 부대 쿨타임 · 괴물은 그대로
//   H=844 OUT=<폴더> node tools/shot.js tools/t_sk320.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /undefined|NaN|위력|[—–]|대장(?!간|장이)/.test(t);
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } });
    DS.pSync(s); s.opt.cine = 'off'; s.items = s.items || {}; s.items.mana = 3; s.items.herb = 3;
  });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(14)); }); await sleep(1500); await L.skipStory(page); await sleep(1500);

  // ── ① 규칙: 값은 마나와 재사용 시간뿐 ──
  let c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel], SK = DS.SKILLS, o = { rows: [], free: [], mon: null };
    (me.skills || []).forEach(function (id) { var S = SK[id]; if (!S || S.item) return; o.rows.push({ id: id, ult: !!S.ult, mp: S.mp || 0, mp2: DS.skMp(S), tick: S.tick || 0, cost: sim.skCost(me, S), cd: sim.skCd(me, S), cd0: S.cd || 0 }); });
    var en = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead && u.role !== 'cmd' && u.role !== 'merc'; })[0], anyS = SK[(me.skills || []).filter(function (id) { return SK[id] && SK[id].tick && !SK[id].item; })[0]];
    if (en && anyS) o.mon = { free: sim.skFree(en, anyS), cost: sim.skCost(en, anyS), tick: anyS.tick, mp: DS.skMpU(en, anyS), mp0: anyS.mp || 0, mine: DS.skMpU(me, anyS) };
    o.item = Object.keys(SK).filter(function (k) { return SK[k].item && SK[k].tick; }).map(function (k) { return { k: k, free: sim.skFree(me, SK[k]), mp: DS.skMp(SK[k]), mp0: SK[k].mp || 0 }; });
    o.k = DS.BAL.skMp || 1.5; return o; });
  const norm = c.rows.filter(r => !r.ult && r.tick);
  A(norm.length >= 2 && norm.every(r => r.cost === 0), 'ally skills cost no action gauge: ' + JSON.stringify(norm.map(r => r.id + ':' + r.cost)));
  A(norm.every(r => r.cd > 0 && r.cd >= r.cd0 && Math.abs(r.cd - Math.max(r.cd0, Math.round(r.tick / 11 * 10) / 10)) < 0.11), 'each skill has a reuse time (the time its old gauge cost took to refill): ' + JSON.stringify(norm.map(r => r.id + ':' + r.cd + 's')));
  A(norm.every(r => !r.mp || r.mp2 === Math.round(r.mp * c.k)) && norm.some(r => r.mp2 > r.mp), 'skills cost more mana instead (×' + c.k + '): ' + JSON.stringify(norm.map(r => r.id + ':' + r.mp + '→' + r.mp2)));
  A(c.mon && c.mon.free === false && c.mon.cost > 0 && c.mon.mp === c.mon.mp0 && c.mon.mine > c.mon.mp0, 'monsters keep the old rule (their skills still use the gauge and the old mana price): ' + JSON.stringify(c.mon));
  A(c.item.length >= 1 && c.item.every(r => !r.free && r.mp === r.mp0), 'item skills are untouched: ' + JSON.stringify(c.item));

  // ── ② 실제로 쓴다: 게이지 0에서도 나가고, 게이지는 줄지 않고, 마나만 준다 ──
  c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel], SK = DS.SKILLS; g.pause = true; me.auto = false;
    var foe = sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).sort(function (a, b) { return (Math.abs(a.x - me.x) + Math.abs(a.y - me.y)) - (Math.abs(b.x - me.x) + Math.abs(b.y - me.y)); })[0];
    var id = (me.skills || []).filter(function (k) { var S = SK[k]; return S && !S.ult && !S.item && S.tick && S.mp; })[0], S = SK[id];
    me.cd = {}; me.busy = 0; me.gauge = 0; me.mp = me.mmp; var mp0 = me.mp, tgt = S.tg === 'self' ? null : S.tg === 'dir' ? { x: foe.x, y: foe.y } : foe;
    var ok = sim.cast(me, id, tgt);
    var r = { id: id, ok: !!ok, g: me.gauge, mp0: mp0, mp: me.mp, need: DS.skMp(S), cd: me.cd[id] || 0, cdT: (me.cdT || {})[id] || 0, want: sim.skCd(me, S) };
    me.gauge = 37; me.busy = 0; var again = sim.cast(me, id, tgt); r.again = !!again; r.g2 = me.gauge; r.mp2 = me.mp; return r; });
  A(c.ok && c.g === 0 && c.mp0 - c.mp === c.need, 'a skill fires with an empty gauge and takes only mana (' + c.id + ': gauge ' + c.g + ', mana -' + (c.mp0 - c.mp) + ')');
  A(c.cd > 0 && Math.abs(c.cd - c.want) < 0.01 && c.cdT === c.cd, 'the reuse time starts (' + c.cd + 's)');
  A(!c.again && c.g2 === 37 && c.mp2 === c.mp, 'while it cools down the skill cannot be used again, and nothing is taken (gauge ' + c.g2 + ')');

  // ── ③ 단추: 게이지 값 표시는 없고, 마나와 남은 초가 보인다 ──
  await ev(() => { DS.G.pause = false; }); await sleep(500);
  c = await ev(() => { var g = DS.G, me = g.sim.byId[g.sel], row = document.querySelector('#acts .arow.sk'), bs = [].slice.call(row.querySelectorAll('.act[data-sk]')), o = { n: bs.length, tkc: row.querySelectorAll('.act[data-sk] .tkc').length, rows: [], txt: row.innerText };
    bs.forEach(function (b) { var S = DS.SKILLS[b.dataset.sk], e = b.querySelector('.skcd'), r = e && e.getBoundingClientRect(), sq = b.querySelector('.sock'), s = sq ? sq.getBoundingClientRect() : b.getBoundingClientRect(), cd = me.cd[b.dataset.sk] || 0;
      o.rows.push({ id: b.dataset.sk, ult: !!S.ult, aria: b.getAttribute('aria-label'), cool: b.classList.contains('cool'), off: b.classList.contains('off'), sec: e ? e.textContent : null, cd: cd, inSock: !!(r && r.width && r.left >= s.left - 1 && r.right <= s.right + 1 && r.top >= s.top - 1 && r.bottom <= s.bottom + 1), mpTxt: (b.querySelector('.mpc') || {}).textContent || '', need: DS.skMp(S) }); });
    return o; });
  await shot('skill_cool');
  const cool = c.rows.filter(r => r.cd > 0 && !r.ult);
  A(c.n >= 2 && c.tkc === 0 && !bad(c.txt), 'skill buttons carry no gauge cost chip any more');
  A(cool.length >= 1 && cool.every(r => r.cool && r.off && +r.sec === Math.ceil(r.cd) && r.inSock), 'a cooling skill shows the seconds left on its icon: ' + JSON.stringify(cool.map(r => r.id + ':' + r.sec)));
  A(c.rows.filter(r => !r.ult).every(r => new RegExp('마나 ' + r.need + '(,|$)').test(r.aria) && !/게이지/.test(r.aria)), 'the spoken label gives mana and reuse time, not gauge: ' + JSON.stringify(c.rows.filter(r => !r.ult).map(r => r.aria)));
  c = await ev(async () => { var g = DS.G, me = g.sim.byId[g.sel]; me.cd = {}; me.gauge = 0; me.mp = me.mmp; await new Promise(function (r) { setTimeout(r, 400); });
    return [].map.call(document.querySelectorAll('#acts .arow.sk .act[data-sk]:not(.ult)'), function (b) { return { id: b.dataset.sk, off: b.classList.contains('off'), cool: b.classList.contains('cool') }; }); });
  A(c.length >= 2 && c.some(r => !r.off && !r.cool), 'with mana and no cooldown the buttons are ready even at an empty gauge: ' + JSON.stringify(c));

  // ── ④ 마나초: 한 번 쓰면 부대 모두 한동안 못 쓴다 ──
  await ev(() => { var g = DS.G, me = g.sim.byId[g.sel]; me.mp = 0; me.gauge = 100; me.busy = 0; me.auto = false; g.sim.manaT = 0; });
  const n0 = await ev(() => DS.G.sim.inv ? DS.G.sim.inv.mana : DS.G.save.items.mana);
  await page.click('#acts .act[data-it="mana"]'); await sleep(1300);
  c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel], b = document.querySelector('#acts .act[data-it="mana"]'); return { mp: me.mp, mmp: me.mmp, left: (sim.manaT || 0) - sim.t, cdn: (b.querySelector('.cdn') || {}).textContent || '', n: sim.inv ? sim.inv.mana : g.save.items.mana, want: DS.MANA_POT.cd, desc: (DS.ITEMS.mana || {}).desc || '' }; });
  await shot('mana_cool');
  A(c.mp >= c.mmp * 0.45 && c.n === n0 - 1, '마나초 gives back half the mana (' + c.mp + '/' + c.mmp + ') and one is used');
  A(c.want >= 30 && c.left > c.want - 4 && c.left <= c.want && +c.cdn >= c.want - 4, 'then the whole party waits ' + c.want + 's, shown on the button (「' + c.cdn + '」)');
  A(new RegExp(c.want + '초').test(c.desc) && !bad(c.desc), 'the item text says so: 「' + c.desc + '」');
  await ev(() => { var g = DS.G, me = g.sim.byId[g.sel]; me.mp = 0; me.gauge = 100; me.busy = 0; });
  await page.click('#acts .act[data-it="mana"]'); await sleep(600);
  c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel], o = { mp: me.mp, n: sim.inv ? sim.inv.mana : g.save.items.mana };
    var pal = sim.units.filter(function (u) { return u.side === 'ally' && !u.dead && u !== me && u.role === 'cmd'; })[0]; if (pal) { pal.mp = 0; pal.gauge = 100; pal.busy = 0; o.pal = sim.useItem(pal, 'mana', pal); o.palMp = pal.mp; } return o; });
  A(c.mp === 0 && c.n === n0 - 1, 'a second press during the wait does nothing and uses nothing');
  A(c.pal === undefined || (c.pal === false && c.palMp === 0), 'another 가주 cannot use one either (shared by the party)');
  c = await ev(() => { var g = DS.G, sim = g.sim, me = sim.byId[g.sel]; sim.manaT = sim.t - 0.1; me.mp = 0; me.gauge = 100; me.busy = 0; var ok = sim.useItem(me, 'mana', me); return { ok: !!ok, mp: me.mp }; });
  A(c.ok && c.mp > 0, 'after the wait it works again');

  // ── ⑤ 도움말 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('help'); }); await sleep(500);
  c = await ev(() => { var ov = document.querySelector('.ov'), t = ov ? ov.innerText.replace(/\s+/g, ' ') : ''; return { has: /기술은 게이지를 쓰지 않는다/.test(t), cd: /마나초는 한 번 쓰면 부대 모두 \d+초 동안 못 쓴다/.test(t), old: /기술 \d+~\d+/.test(t), want: DS.MANA_POT.cd, m: (t.match(/부대 모두 (\d+)초/) || [])[1] }; });
  A(c.has && c.cd && !c.old && +c.m === c.want, 'the help page explains the new rule and the 마나초 wait (' + c.m + 's)');
  await ev(() => { DS.ui.closeAll(); DS.G.pause = false; });
  console.log('PASS');
};
