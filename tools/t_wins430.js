// 4.3.0 「연승」과 「별의 길」: 별 셋으로 잇달아 이기면 연승이 오르고 골드를 더 받는다 · 별 둘 이하 · 패배면 끊긴다 · 물러나기는 그대로
//   · 지도 탭의 선물 일곱 칸 · 결과 창의 별 셋 금빛 가루
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const bad = (t) => /위력|—|–|대장(?!간|장이)|undefined|NaN|\[object/.test(t);
  await sleep(600);
  await L.newGame(page, '시험', 'inf');
  await L.edit(page, function () {
    for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 3);
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } });
    DS.pSync(s); s.gold = 1000; delete s.ws;
  });
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.enterZone('haemil'); }); await sleep(1200);
  for (let i = 0; i < 6; i++) { await L.closeAll(page); await sleep(200); }

  // ── ① 셈 ──
  let c = await ev(() => {
    var K = DS.WINS, o = { pct: [0, 1, 2, 3, 6, 7, 40].map(DS.winsPct).join() }, s = { gold: 0 };
    var r1 = DS.winsPut(s, 3, 1000), r2 = DS.winsPut(s, 3, 1000), r3 = DS.winsPut(s, 3, 1000);
    o.r = [r1.n + ':' + r1.gold, r2.n + ':' + r2.gold, r3.n + ':' + r3.gold].join(' '); o.gold = s.gold; o.rec = [r1.rec, r2.rec, r3.rec].join();
    var b = DS.winsPut(s, 2, 1000); o.broke = b.broke + ':' + b.n + ':' + b.gold + ':' + s.ws.n + ':' + s.ws.best; o.gold2 = s.gold;
    var b2 = DS.winsPut(s, 1, 1000); o.broke2 = b2.broke;
    var x = { ws: { n: -5, best: 'x' } }; DS.winsFix(x); o.fix = JSON.stringify(x.ws);
    var y = { ws: [1, 2] }; DS.winsFix(y); o.fix2 = JSON.stringify(y.ws);
    var z = {}; DS.winsFix(z); o.fix3 = z.ws === undefined; o.of = DS.winsOf({}) + ':' + DS.winsOf({ ws: { n: 4 } }) + ':' + DS.winsBest({ ws: { n: 4, best: 2 } });
    return o;
  });
  A(c.pct === '0,0,5,10,25,25,25', 'the bonus starts at the second win in a row and stops at 25% (' + c.pct + ')');
  A(c.r === '1:0 2:50 3:100' && c.gold === 150 && c.rec === 'false,true,true', 'three perfect wins: 0, +5%, +10% of that battle\'s gold (' + c.r + ')');
  A(c.broke === '3:0:0:0:3' && c.gold2 === 150 && c.broke2 === 0, 'a win with fewer stars ends the run, pays nothing extra and keeps the best (' + c.broke + ')');
  A(c.fix === '{"n":0,"best":0}' && c.fix2 === '{"n":0,"best":0}' && c.fix3 && c.of === '0:4:4', 'a broken field is repaired, a missing one is left alone (' + c.fix + ' ' + c.fix2 + ')');

  // ── ② 진짜 싸움: 별 셋으로 두 번 이긴다 → 두 번째에 연승 2 와 골드 ──
  const win = async (id) => {
    await ev((id) => { DS.ui.closeAll(); DS.G.save.opt.speed = 1; DS.startScenario(DS.scn(id)); }, id); await sleep(1500); await L.skipStory(page); await sleep(1200);
    const g0 = await ev(() => DS.G.save.gold);
    for (let i = 0; i < 120 && !(await ev(() => DS.G.sim && DS.G.sim.result)); i++) { await ev(() => { var sim = DS.G.sim, me = sim.byId[DS.G.sel] || sim.cmds()[0]; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) u.hp = u.mhp; }); sim.units.filter(function (u) { return u.side === 'enemy' && !u.dead; }).forEach(function (u) { sim.hurt(u, u.mhp * 9, me, {}); }); }); await sleep(120); }
    await sleep(300);
    const at = await ev(() => ({ res: !!document.querySelector('.ov .result.res2'), ws: JSON.stringify(DS.G.save.ws || null), gold: DS.G.save.gold, disk: (localStorage.getItem(DS.Save.KEY) || '').match(/"ws":\{[^}]*\}/) }));
    for (let i = 0; i < 60 && !(await ev(() => !!document.querySelector('.ov .result.res2 .strl'))); i++) { await L.skipStory(page, 2).catch(() => {}); await sleep(250); }
    await sleep(1900);
    const r = await ev(() => { var b = document.querySelector('.ov .result.res2'), w = b.querySelector('.wsl'), cs = w ? getComputedStyle(w) : null; return { st: b.querySelectorAll('.rstars .st:not(.off)').length, r3s: b.classList.contains('r3s'), wsl: w ? w.innerText.replace(/\s+/g, ' ') : '', op: cs ? +cs.opacity : -1, fit: !w || w.scrollWidth <= b.clientWidth, outGold: +(b.querySelector('[data-cu]') || { dataset: {} }).dataset.cu || 0, n: DS.winsOf(DS.G.save), gold: DS.G.save.gold, sw: b.scrollWidth <= b.clientWidth + 1 }; });
    return { g0, at, r };
  };
  const leave = async () => { for (let i = 0; i < 12 && (await ev(() => !!document.querySelector('.ov') || !!DS.G.scn)); i++) { await L.closeAll(page).catch(() => {}); await L.skipStory(page, 2).catch(() => {}); await ev(() => { if (document.querySelector('.cine') && DS.cineSkip) DS.cineSkip(); }); await sleep(300); } };
  let w1 = await win(10);
  A(w1.r.st === 3 && w1.r.r3s && w1.r.n === 1 && !w1.r.wsl, 'first perfect win: three stars, run of 1, no line yet (' + JSON.stringify(w1.r) + ')');
  A(!w1.at.res && /"n":1/.test(w1.at.ws) && w1.at.disk && /"n":1/.test(w1.at.disk[0]), 'the run is written at the moment of victory, before the result window (' + w1.at.ws + ')');
  await shot('result_3stars');
  await leave();
  const gate = await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(11)); var d = document.querySelector('.ov .facts dd.gwins'); return { t: d ? d.innerText.replace(/\s+/g, ' ') : '', fit: !d || d.scrollWidth <= d.clientWidth + 1 }; }); await sleep(400);
  A(/1/.test(gate.t) && /별 셋으로 이기면 골드 \+5%/.test(gate.t) && gate.fit && !bad(gate.t), 'the entry window shows the run and what the next perfect win pays (' + gate.t + ')');
  await shot('gate');
  let w2 = await win(11);
  const want = Math.round(w2.r.outGold * 0.05);
  A(w2.r.st === 3 && w2.r.n === 2 && /연승 2/.test(w2.r.wsl) && w2.r.op === 1 && w2.r.fit && w2.r.sw && !bad(w2.r.wsl), 'second perfect win in a row: the line shows a run of 2 (' + w2.r.wsl + ')');
  A(want > 0 && new RegExp('골드 \\+' + want.toLocaleString('en-US')).test(w2.r.wsl), 'and the extra gold is 5% of that battle\'s gold (' + want + ' of ' + w2.r.outGold + ')');
  await shot('result_streak');
  await leave();

  // ── ③ 지도 탭: 별의 길과 연승 표시 ──
  await ev(() => { DS.ui.closeAll(); DS.openMenu('map'); }); await sleep(800);
  c = await ev(() => { var ms = document.querySelector('.ov.menu .mstars'), tr = ms && ms.querySelector('.mst-track'), ns = tr ? tr.querySelectorAll('.mst-n') : [], tg = ms && ms.querySelector('.wstag'), r = tr && tr.getBoundingClientRect(), last = ns.length ? ns[ns.length - 1].getBoundingClientRect() : null, first = ns.length ? ns[0].getBoundingClientRect() : null, u = tr && tr.querySelector('.mst-bar u');
    return { n: ns.length, got: tr ? tr.querySelectorAll('.mst-n.got').length : 0, due: tr ? tr.querySelectorAll('.mst-n.due').length : 0, tag: tg ? tg.innerText.replace(/\s+/g, ' ') : '', in: !!last && last.right <= innerWidth - 4 && first.left >= 4, lab: tr ? tr.getAttribute('aria-label') : '', bar: u ? u.style.width : '', paid: DS.G.save.starPaid, total: DS.starsTotal(DS.G.save), sb: (function () { var sb = document.querySelector('.ov.menu .sb'); return !sb || sb.scrollWidth <= sb.clientWidth + 1; })() }; });
  A(c.n === 7 && c.got === c.paid && c.in && c.sb && /7칸 가운데/.test(c.lab) && parseFloat(c.bar) > 0, 'the map tab shows the seven gift steps on one line, inside the screen (' + JSON.stringify(c) + ')');
  A(/연승 2/.test(c.tag), 'and the current run (' + c.tag + ')');
  await ev(() => { var h = document.querySelector('#hjscn'); if (h) h.scrollIntoView(); }); await sleep(300); await shot('map_track');
  await ev(() => { DS.ui.closeAll(); });

  // ── ④ 물러나기는 그대로, 패배는 끊는다 ──
  await ev(() => { DS.startScenario(DS.scn(12)); }); await sleep(1500); await L.skipStory(page); await sleep(900);
  c = await ev(() => { var n0 = DS.winsOf(DS.G.save); var keep = DS.winsAtLose({ id: 12, pit: 3 }), keep2 = DS.winsOf(DS.G.save); return { n0: n0, pit: keep, n1: keep2 }; });
  A(c.n0 === 2 && c.pit === 0 && c.n1 === 2, 'a pit floor never touches the run');
  // 아무도 쓰러지지 않았으면 저장도 퇴각도 연승을 건드리지 않는다. 누가 쓰러지면 그 자리(다음 저장)에서 끊긴다
  c = await ev(() => { var g = DS.G, sv = g.save, o = {}; o.clean = DS.winsMid(false); DS.ui.persist(); o.n1 = DS.winsOf(sv); o.stars0 = DS.resultStars();
    var keep = g.lost; g.lost = [{ n: '시험' }]; o.stars1 = DS.resultStars(); DS.ui.persist(); o.n2 = DS.winsOf(sv); o.best = DS.winsBest(sv); o.disk = JSON.parse(localStorage.getItem(DS.Save.KEY)).ws.n;
    o.again = DS.winsMid(true); o.toast = ((document.querySelector('#toast') || {}).textContent || '') + ' | ' + JSON.stringify(g.laterQ || []); o.said = (JSON.stringify(g.laterQ || []).match(/끊겼다/g) || []).length;
    var out = { gold: 100, star: { won: 2 } }; DS.winsAtWin(g.scn, out); o.broke = out.ws ? out.ws.broke : -1;
    g.lost = keep; g.wsMid = null; sv.ws.n = 2; return o; });
  A(c.clean === 0 && c.n1 === 2 && c.stars0 === 3, 'saving or retreating with nobody down keeps the run (' + JSON.stringify(c) + ')');
  A(c.stars1 === 2 && c.n2 === 0 && c.best === 2 && c.disk === 0, 'once someone is down the run ends at the next save, so retreating or reopening cannot keep it (' + JSON.stringify(c) + ')');
  A(/연승이 2에서 끊겼다/.test(c.toast) && c.said <= 1 && c.again === 0 && c.broke === 2, 'the player is told once, right away, and a later win of that battle still shows where the run ended (' + c.toast + ')');
  c = await ev(() => { var sv = { ws: { n: 1e9, best: 5 } }; DS.winsFix && DS.winsFix(sv); var r = DS.winsPut(sv, 3, 100); return { n: r.n, g: r.gold }; });
  A(c.n <= 9999 && c.g === 25, 'the run never counts past its cap (' + JSON.stringify(c) + ')');
  c = await ev(() => { var was = DS.winsAtLose(DS.G.scn); return { was: was, n: DS.winsOf(DS.G.save), best: DS.winsBest(DS.G.save) }; });
  A(c.was === 2 && c.n === 0 && c.best === 2, 'a defeat ends the run and keeps the best (' + JSON.stringify(c) + ')');

  // ── ⑤ 공지 ──
  c = await ev(() => { var n = DS.NOTES.filter(function (x) { return x.ver === '4.3.0'; })[0]; return { ver: DS.VERSION, n: n ? JSON.stringify(n) : '', tags: n ? n.items.map(function (i) { return i[0]; }).join() : '' }; });
  A(/^([5-9]\.\d+|4\.([3-9]|\d\d))\.\d+$/.test(c.ver) && c.n && !bad(c.n) && c.tags.split(',').every(function (t) { return ['새로', '변경', '고침', '선물', '안내', '확인'].indexOf(t) >= 0; }), 'the 4.3.0 note is there and clean');
  console.log('PASS');
};
