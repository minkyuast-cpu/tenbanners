// 2.13.0 시험: 열린 들판 — 행동 게이지가 HP 처럼 이어진다 · 입장 자격 없음(아무 시나리오나 · 한 입구의 번호 고르기) · 넓어진 들판 · 더 많은 무리와 종류
//   H=844 OUT=<폴더> node tools/shot.js tools/t_open.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  // ── 들판: 두 배 · 붐빈다 · 여러 가지 ──
  const fz = await ev(() => { var o = {}; ['dawn', 'windy', 'ash', 'end'].forEach(function (id) { var z = DS.buildZone(id), k = {}; z.spawns.forEach(function (g) { g.list.forEach(function (m) { k[m] = 1; }); }); o[id] = { w: z.w, h: z.h, n: z.spawns.length, kinds: Object.keys(k).length, all: DS.ZONES[id].mobs.length }; }); return o; });
  A(fz.dawn.w === 64 && fz.dawn.h === 68 && fz.ash.w === 80 && fz.ash.h === 72, 'fields are twice as wide and tall ' + JSON.stringify(fz.dawn) + ' ' + JSON.stringify(fz.ash));
  A(Object.keys(fz).every(k => fz[k].n >= 45), 'each field holds far more packs (was about 10) ' + Object.keys(fz).map(k => k + ' ' + fz[k].n).join(', '));
  A(fz.dawn.all >= 7 && fz.end.all >= 15 && Object.keys(fz).every(k => fz[k].kinds >= fz[k].all - 1), 'more kinds per field and the packs use them ' + Object.keys(fz).map(k => k + ' ' + fz[k].kinds + '/' + fz[k].all).join(', '));
  await L.newGame(page, { cls: 'inf', name: '열림' });
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  // ── 게이지: 싸움이 끝나도 가득 차지 않는다 (2.18.0: 차는 빠르기는 싸울 때와 같다) ──
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.enterZone('dawn'); });
  await sleep(1500); await L.skipStory(page, 3); await ev(() => DS.ui.closeAll());
  let g = await ev(async () => { var sim = DS.G.sim, c = sim.cmds()[0]; sim.units.forEach(function (u) { if (u.side === 'enemy') u.aggro = false; }); c.gauge = 10; var t0 = sim.t; await new Promise(r => setTimeout(r, 1500)); return { g: c.gauge, dt: sim.t - t0, peace: !sim.combat, id: c.id }; });
  A(g.peace && g.g > 10 + 11 * 0.6 * g.dt * 0.7 && g.g < 100, 'in the field the gauge refills at the fighting pace after a fight, not jumping to full (10 → ' + g.g.toFixed(1) + ' over ' + g.dt.toFixed(1) + 's)');      // 2.18.0: 싸움 · 걸음을 가르지 않는다
  const keep = await ev(() => { var c = DS.G.sim.byId[DS.G.sel]; c.gauge = 22; return c.id; });
  await ev(() => DS.enterZone('windy', 'dawn')); await sleep(800); await ev(() => DS.ui.closeAll());
  g = await ev((id) => { var c = DS.G.sim.byId[id]; return c ? c.gauge : -1; }, keep);
  A(g >= 22 && g < 60, 'the gauge carries over into the next field like HP, not reset to full (' + g.toFixed(1) + ')');
  await ev(() => DS.enterZone('haemil')); await sleep(800); await ev(() => DS.ui.closeAll());
  g = await ev(async () => { var c = DS.G.sim.cmds()[0]; c.gauge = 5; await new Promise(r => setTimeout(r, 400)); return c.gauge; });
  A(g === 100, 'in town the gauge fills right away (' + g + ')');
  // ── 입장 자격 없음 ──
  const lk = await ev(() => { var o = {}; [2, 13, 21, 30].forEach(function (id) { o[id] = DS.scnLock(DS.scn(id)); }); return o; });
  A(Object.keys(lk).every(k => lk[k] === null), 'a fresh save may enter scenario 2, 13, 21 and 30 ' + JSON.stringify(lk));
  // 한 입구에 둘: 사막 피라미드 (12 · 13) — 번호 줄에서 13 을 고른다
  await ev(() => DS.enterZone('desert')); await sleep(900); await ev(() => DS.ui.closeAll());
  const gp = await ev(() => { var p = DS.G.zone.pois.filter(function (q) { return q.t === 'gate' && q.ids.length > 1; })[0]; DS.openGateAt(p); var b = document.querySelectorAll('.ov .gpick [data-gp]'); return { n: b.length, h: document.querySelector('.ov .sheet header h3').textContent, dis: document.getElementById('goScn').disabled }; });
  A(gp.n === 2 && /12/.test(gp.h) && !gp.dis, 'the pyramid gate offers 12 and 13 and may enter ' + JSON.stringify(gp));
  await shot('gate_pick');
  await ev(() => document.querySelector('.ov .gpick [data-gp="13"]').click()); await sleep(400);
  const h13 = await ev(() => { var o = document.querySelectorAll('.ov:not(.ghost) .sheet header h3'); return { h: o[o.length - 1].textContent, on: (document.querySelector('.ov:not(.ghost) .gpick .on') || {}).textContent, dis: document.getElementById('goScn').disabled }; });
  A(/13/.test(h13.h) && /13/.test(h13.on || '') && !h13.dis, 'choosing 13 reopens the gate on scenario 13 ' + JSON.stringify(h13));
  await ev(() => DS.ui.closeAll());
  // 지도 탭: 남은 시나리오가 모두 「바로 가기」 (잠김 없음)
  const mp = await ev(async () => { DS.openMenu('map'); await new Promise(r => setTimeout(r, 400)); var rows = Array.prototype.slice.call(document.querySelectorAll('.msl[data-scn]')); return { n: rows.length, off: rows.filter(function (b) { return b.classList.contains('off'); }).length, lockTxt: !!document.querySelector('.mslock'), hd: Array.prototype.map.call(document.querySelectorAll('.mshd'), function (x) { return x.textContent; }) }; });
  A(mp.n === 30 && mp.off === 0 && !mp.lockTxt, 'the map lists all 30 scenarios ready to go ' + JSON.stringify(mp));
  await shot('map_open');
  await ev(() => DS.ui.closeAll());
  // 지도의 13 줄 → 피라미드 입구가 13 으로 열린다
  await ev(() => { DS.openMenu('map'); }); await sleep(300);
  await ev(() => document.querySelector('.msl[data-scn="13"]').click());
  let h = '';
  for (let i = 0; i < 60; i++) { h = await ev(() => { var o = document.querySelectorAll('.ov:not(.ghost) .sheet header h3'); return o.length ? o[o.length - 1].textContent : ''; }); if (/시나리오/.test(h)) break; await sleep(200); }
  A(/13/.test(h), 'tapping 13 on the map walks to the pyramid and opens 13 (' + h + ')');
  await ev(() => DS.ui.closeAll());
  // 다음 세대의 장: 장 안의 순서 잠금이 없고, 장은 서른 판을 다 깬 뒤에야 열린다
  const eg = await ev(() => { var s = DS.G.save, o = {}; o.can0 = DS.egCanStart ? DS.egCanStart(s).why : 'x'; return o; });
  A(/모든 시나리오/.test(eg.can0) || /30번/.test(eg.can0), 'the next chapter waits for the campaign (' + eg.can0 + ')');
  const eg2 = await ev(() => { var s = DS.G.save; DS.applyClear(s, DS.scn(30)); var w = DS.egCanStart(s).why; return w; });
  A(/모든 시나리오/.test(eg2), 'clearing 30 first does not open the next chapter (' + eg2 + ')');
};
