// 전민 — 32화 마지막 싸움 (고비 여섯) 화면 시험. 규칙의 셈은 tools/h_final.js, 무대의 그림은 tools/t_finalstage.js
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_final.js
// ① 입구 창의 한 줄 → 졸개 없이 문 앞에서 시작 · 첫 고비의 이름 · 사슬 · 줄 든 사람은 만석 하나
// ② 고비마다 (DS.finSkip): 이름 · 그 고비의 유닛과 예고 · 줄 든 사람이 는다
// ③ 「사라져라.」 → 셋째 「대열 정비!」는 누를 때까지 멈춰 기다린다 → 모두 다시 선다
// ④ 쓰러진 가주를 줄 든 사람이 받는다: 저장의 사람은 그대로 · 죽음 장면도 장례도 없다
// ⑤ 모두 쓰러져도 첫 도전이면 「잠깐 바꿔 선다」 · 진 횟수 · 다시 들어가면 먼저 온 사람들
// ⑥ 왕을 쓰러뜨리면 결과 창을 거쳐 엔딩 무대로 · 움직임 줄이기 · 글에 undefined 없음 · 가로 넘침 없음
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (fn, arg) => page.evaluate(fn, arg);
  const A = (ok, msg) => { console.log((ok ? 'ok  ' : 'FAIL ') + msg); if (!ok) throw new Error(msg); };
  const sleep = L.sleep;
  const until = async (fn, ms, arg) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 6000)) { const r = await ev(fn, arg); if (r) return r; await sleep(120); } return null; };
  await L.newGame(page, { cls: 'inf', name: '새벽' });
  await L.edit(page, function () {
    DS.houseOpenN(s, 9); DS.mercTidy(s); for (var id = 1; id <= 31; id++) s.cleared[id] = 1; s.crest = true;
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 95; b.exp = 0; b.fz = 1; } }); DS.mercTidy(s); DS.pSync(s);
    s.opt.cine = 'full'; s.opt.speed = 1; s.opt.calm = false; s.items.herb = 20;
  });
  await L.closeAll(page);
  // 우리는 다치지 않고, 적은 가만히 둔다 (고비의 차례와 화면만 본다)
  const startFin = async () => {      // 도입 이야기는 입구 창이 먼저 튼다. 여기서는 바로 싸움터로
    await ev(() => {
      DS.ui.closeAll(); if (DS.G.save.cleared[32]) delete DS.G.save.cleared[32]; DS.G.quiet = false; DS.G.pause = false;
      DS.startScenario(DS.scn(32)); var sim = DS.G.sim; window.__ev = []; var e0 = sim.emit; sim.emit = function (e) { window.__ev.push(e.t + (e.k ? ':' + e.k : '')); return e0.call(this, e); };
      sim.hunt = true;
    });
  };
  const freeze = () => ev(() => { var s = DS.G.sim; s.cmds().forEach(function (u) { u._invT = 1e9; u.hp = u.mhp; }); });
  const clear = async () => { for (let i = 0; i < 40; i++) { const busy = await ev(() => { var S = DS.finStage; DS.finBandSkip(); if (S && S.filmOn && S.filmOn()) S.filmNext(); return DS.finBusy(); }); if (!busy) return true; await sleep(120); } return false; };
  // ① 입구 창과 첫 고비
  let c = await ev(() => { DS.openGate(DS.scn(32), null); var o = document.querySelector('.gate-window') || document.querySelectorAll('.ov')[document.querySelectorAll('.ov').length - 1], t = o.innerText, T = DS.FINAL_TXT.gate; var r = { first: t.includes(T.first), pow: t.includes(T.pow), easy: /여유/.test(t), w: document.documentElement.scrollWidth }; return r; });
  await sleep(300); await shot('gate'); await ev(() => DS.ui.closeAll());
  A(c.first && c.pow && !c.easy && c.w <= 390, '입구 창: 첫 도전에서는 아무도 떠나지 않는다는 한 줄 · 「여유」라고 하지 않는다');
  await startFin();
  c = await ev(() => { var sim = DS.G.sim, F = sim.fin, h = F && sim.byId[F.hid]; return { ph: F.ph, key: F.key, h: h.name, r: h.leash && h.leash.r, map: sim.w + 'x' + sim.h, posts: sim.units.filter(function (u) { return u.side === 'enemy' && !u.obj; }).length, y: Math.max.apply(null, sim.cmds().map(function (u) { return u.y; })), rope: F.rope.map(function (r) { return r.by; }).join(), first: F.adv.first, lv: F.lv, units: sim.units.some(function (u) { return u.role === 'rope'; }) }; });
  A(c.ph === 1 && c.key === 'A' && c.h === await ev(() => DS.BOSSES.herald.name) && c.r === 3 && c.map === '13x20' && c.posts === 0 && c.y <= 13, '졸개 없이 문 앞에서 시작한다 (' + c.map + ' · 가장 뒤 ' + c.y + '줄)');
  A(c.rope === 'hand' + ',hero'.repeat(9) && c.first && !c.units, '줄 든 사람은 만석 하나. 아홉은 맹주에게 있다');
  c = await until(() => { var b = document.querySelector('#finband'); return b && b.querySelector('.fbt') ? { t: b.querySelector('.fbt').textContent, e: (b.querySelector('.fbe b') || {}).textContent, pips: b.querySelectorAll('.fbpips i').length, hold: DS.G.hold } : null; }, 14000);
  await sleep(400); await shot('A_band');
  A(c && c.t === await ev(() => DS.FINAL_TXT.ph[1].t) && c.e === '고비 1' && c.pips === 6 && c.hold > 0, '첫 고비의 이름 「' + (c && c.t) + '」 · 고비 점 여섯 · 싸움은 멈춰 있다');
  await clear(); await freeze(); c = await until(() => DS.G.hold === 0, 5000); A(!!c, '띠가 걷히고 싸움이 다시 흐른다');
  await sleep(1500); await shot('A_fight');
  c = await ev(() => { var sim = DS.G.sim, h = sim.byId[sim.fin.hid]; return { chain: h.chain, d: Math.abs(h.x - 6) + Math.abs(h.y - 1), q: (document.querySelector('#quest') || {}).textContent || '', n: DS.finQuest() }; });
  A(c.chain === 3 && c.d <= 3 && /고비 1/.test(c.n), '사슬 셋에 묶여 문에서 멀리 못 나온다 (' + c.d + '칸) · 목표 「' + c.n + '」');
  // ② 문이 열린다
  const go = async (n, key) => { await ev(k => { DS.finSkip(DS.G.sim, k); }, n); const r = await until(k => { var b = document.querySelector('#finband .fbt'), T = DS.finText(), P = T.ph[{ A: 1, B: 2, D: 3, E: 4, F: 5, G: 6 }[k]]; return b && b.textContent === P.t && DS.G.sim.fin.key === k ? { t: P.t } : null; }, 16000, key); await sleep(400); await shot(key + '_band'); A(!!r, '고비 ' + n + ' 「' + (r && r.t) + '」'); await clear(); await freeze(); await until(() => DS.G.hold === 0, 6000); };
  await go(2, 'B');
  c = await ev(() => { var sim = DS.G.sim, F = sim.fin, h = sim.byId[F.hid]; sim.hurt(h, 999999, null, {}); return { veil: !!h.veil, alive: !h.dead, x: h.x, y: h.y, chain: h.chain, plan: F.plan, hands: F.hands() }; });
  A(c.veil && c.alive && c.chain === 2 && c.plan >= 12 && c.hands >= 3, '김철수는 문 앞에 무릎 꿇고 맞지 않는다 (' + c.x + ',' + c.y + ') · 어스름 ' + c.plan + ' · 줄 든 사람 ' + c.hands);
  c = await until(() => { var F = DS.G.sim.fin; return F.made >= 4 && F.n.hand >= 1 ? { made: F.made, hand: F.n.hand, cut: DS.G.sim.units.some(function (u) { return u.cut; }) } : null; }, 14000);
  await shot('B_adds'); A(c && c.made >= 4, '어스름이 쏟아지고(' + (c && c.made) + ') 땅에서 손이 올라온다');
  // ③ 어스름의 왕: 멸망의 줄 · 금빛 칸
  await go(3, 'D');
  c = await ev(() => { var sim = DS.G.sim, k = sim.fin.king(sim); return { n: k.name, fw: k.fw, fh: k.fh, enr: !!k.enr, sk: k.skills.join(), hands: sim.fin.hands(), big: sim.units.filter(function (u) { return u.big1 && !u.dead; }).length }; });
  A(c.n === '어스름의 왕' && c.fw === 2 && c.fh === 4 && !c.enr && /fin_breath/.test(c.sk) && c.hands >= 8 && !c.big, '왕이 걸어 나왔다 (2×4) · 줄 든 사람 ' + c.hands);
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); if (F.gold) F.goldEnd(sim, null); k.casting = null; F.at.gold = sim.t + 60; F.at.judge = sim.t; F.last = -99; DS.G.view.focus = k.id; });
  c = await until(() => { var T = DS.G.sim.tele.filter(function (t) { return t.sk === 'fin_judge'; })[0]; if (!T) return null; var rows = {}; T.tiles.forEach(function (t) { rows[t[1]] = (rows[t[1]] || 0) + 1; }); return { rows: rows, n: T.tiles.length, view: Object.keys(DS.G.view.tele).length }; }, 6000);
  await sleep(500); await shot('D_judge');      // 우리 편이 왕의 줄에 모이면 왕의 몸 두 칸이 빠져 한 줄 7칸일 때도 있다
  A(c && c.n >= 6 && c.view >= 1, '멸망의 줄이 붉은 칸으로 먼저 깔린다 ' + JSON.stringify(c && c.rows));
  await until(() => !DS.G.sim.tele.length, 6000);
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); k.casting = null; F.last = -99; F.at.judge = sim.t + 60; F.at.gold = sim.t; });
  c = await until(() => { var F = DS.G.sim.fin; return F.gold ? { k: F.gold.k, y: F.gold.y, by: F.rope[F.gold.i].by, nx: F.next() } : null; }, 6000); await sleep(500); await shot('D_gold');
  A(c && c.k === 'cut' && c.y === 11 && c.by === 'hand' && c.nx && c.nx.sk === 'fin_cut' && c.nx.cast, '줄 베기: 줄 든 사람 앞에 금빛 칸이 뜬다 · 다음 큰 공격 「' + (c && c.nx && c.nx.name) + '」');
  c = await until(() => window.__ev.indexOf('finGoldEnd:cut') >= 0, 7000); A(!!c, '금빛 칸이 끝난다');
  // ④ 밤: 검은 땅 · 별비 · 옮겨 설 자리
  await go(4, 'E'); await freeze();
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); F.swept = false; k._invT = 1e9; k.casting = null; F.at.gold = F.at.judge = F.at.tp = sim.t + 90; F.at.zone = F.at.rain = sim.t; F.last = -99; });
  c = await until(() => { var sim = DS.G.sim; var zn = sim.zn.filter(function (z) { return /^fin_dusk/.test(z.sk); }), rn = sim.sq.filter(function (q) { return q.sk === 'fin_rain'; }); return zn.length && rn.length ? { zones: zn.length, rain: rn[0].tiles.length } : null; }, 8000);
  await sleep(400); await shot('E_night'); A(c && c.zones >= 1 && c.rain >= 1, '검은 땅이 번지고 별비의 칸이 먼저 붉어진다 (' + (c && c.rain) + '칸)');
  c = await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim), dz = sim.dz.ally, safe = 0, all = 0; for (var y = 2; y <= 9; y++) for (var x = 1; x <= 11; x++) { if (!sim.pass('foot', x, y) || (x >= k.x && x < k.x + k.fw && y >= k.y && y < k.y + k.fh)) continue; all++; if (!dz[y * sim.w + x]) safe++; } return { safe: safe, all: all }; });
  A(c.safe >= c.all * 0.4, '비켜 설 칸이 남는다 (' + c.safe + ' / ' + c.all + ')');
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); k.casting = null; sim.tele = sim.tele.filter(function (t) { return t.u !== k; }); F.tp = null; F.at.rain = sim.t + 90; F.at.tp = sim.t; F.last = -99; });
  c = await until(() => { const sim = DS.G.sim, F = sim.fin, k = F.king(sim); return F.tp ? { x: F.tp.x, y: F.tp.y, start: [k.x, k.y], count: F.n.tp } : null; }, 6000);
  A(c && (c.x !== c.start[0] || c.y !== c.start[1]), '왕이 옮겨 설 자리에 흰 표식이 먼저 뜬다'); await sleep(300); await shot('E_mark');
  A(!!(await until(n => DS.G.sim.fin.n.tp > n, 14000, c.count)), '표식의 자리로 옮겨 선다');
  // ⑤ 사라져라 → 셋째 「대열 정비!」
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); F.asked.swap3 = 0; k._invT = 0; k.hp = Math.ceil(k.mhp * DS.FINAL.th.S) + 1; sim.hurt(k, 5, null, { fin: 1 }); });
  c = await until(() => { var sim = DS.G.sim, F = sim.fin; return F.asking === 'swap3' && DS.finStage.askOn() === 'swap3' ? { hands: F.hands(), hp: sim.cmds().map(function (u) { return u.hp / u.mhp; }), hold: DS.G.hold, btn: document.querySelector('#finask button').textContent, t: sim.t } : null; }, 12000);
  await shot('E_ask3'); A(c && c.hands === 0 && c.hold > 0 && c.hp.every(x => x <= 0.55) && c.hp.length === 3 && c.btn === '대열 정비!', '「사라져라.」에 줄 든 사람이 다 넘어지고, 셋째 단추가 멈춰 기다린다');
  await sleep(2500); A(await ev(t => DS.G.sim.t === t && DS.G.sim.fin.asking === 'swap3', c.t), '누를 때까지 저절로 넘어가지 않는다');
  await page.click('#finask button'); c = await until(() => { var S = DS.finStage; if (S.filmOn()) S.filmNext(); var F = DS.G.sim.fin; return !F.asking && F.hands() >= 8 && DS.G.hold === 0 ? { hands: F.hands() } : null; }, 25000); await shot('E_back'); A(!!c, '모두 다시 선다 (' + (c && c.hands) + ')');
  // ⑥ 받아 주기: 저장의 사람은 그대로
  c = await ev(() => { var G = DS.G, sim = G.sim, sv = G.save, u = sim.cmds().filter(function (x) { return x.ch !== sv.hero; })[0], b = DS.bearer(sv, sv.chars[u.ch]).id, n = sv.mercs.length, h = sim.fin.hands(), f = (sv.fallen || []).length; u._invT = 0; window.__v = { ch: u.ch, b: b, n: n, h: h, f: f }; sim.kill(u, sim.fin.king(sim)); return { caught: !!u.caught, h: sim.fin.hands(), was: h }; });
  await sleep(1200); await shot('caught');
  let d = await ev(() => { var sv = DS.G.save, v = window.__v, b = DS.bearer(sv, sv.chars[v.ch]); return { same: b && b.id === v.b, n: sv.mercs.length === v.n, f: (sv.fallen || []).length === v.f, ov: !!document.querySelector('.ov .fell'), lost: (DS.G.bearLost || []).length }; });
  A(c.caught && c.h === c.was - 1 && d.same && d.n && d.f && !d.ov && !d.lost, '쓰러진 가주를 줄 든 사람이 받았다: 줄 하나가 비고, 저장의 사람 · 추모 목록은 그대로다. 쓰러짐 창도 없다');
  // ⑦ 빈자리 하나 → 다음은 내가 선다
  await go(5, 'F');
  await ev(() => { var sim = DS.G.sim, F = sim.fin, k = F.king(sim); if (F.gold) F.goldEnd(sim, null); k.casting = null; F.last = -99; F.at.judge = sim.t + 60; F.at.gold = sim.t; });
  c = await until(() => { var F = DS.G.sim.fin; return F.gold && F.gold.k === 'dash' ? { x: F.gold.x, r: F.gold.r } : null; }, 6000); await sleep(400); await shot('F_dash'); A(c && c.x === 6 && c.r === 2, '왕이 가운데 빈자리로 뛴다');
  await go(6, 'G');
  c = await ev(() => { var sim = DS.G.sim, F = sim.fin, x = F.dawn(sim); return { side: x && x.side, n: x && x.name, z: sim.zn.filter(function (z) { return /^fin_dusk/.test(z.sk); }).length, hands: F.hands() }; });
  A(c.side === 'ally' && c.n === '김철수' && c.z === 0, '김철수가 우리 편으로 일어서고 검은 땅이 걷힌다 · 줄 든 사람 ' + c.hands);
  c = await until(() => { var sim = DS.G.sim, F = sim.fin, el = document.querySelector('#fincount.on'), k = F.king(sim); if (k) k._invT = sim.t + 60; return el && F.cnt ? { t: el.innerText.replace(/\n/g, ' / ') } : null; }, 15000);
  await sleep(300); await shot('G_count'); A(c && c.t.includes(await ev(() => DS.FINAL_TXT.count)), '마지막 어스름을 센다 「' + (c && c.t) + '」');
  await ev(() => { var sim = DS.G.sim, F = sim.fin; F.cnt.end = sim.t + 2.6; sim.units.forEach(function (u) { if (u.side === 'ally' && !u.dead) { u.hp = u.mhp; u._invT = 0; } }); sim.units.forEach(function (u) { if (u.side === 'enemy') u.busy = 9; }); });
  c = await until(() => { var F = DS.G.sim.fin; return F.n.ward >= 1 ? { n: DS.G.sim.cmds().filter(function (u) { return u.buffs.shd; }).length, h: F.hands() } : null; }, 5000); await shot('G_ward'); A(c && c.n >= 2, '줄 ' + (c && c.h) + '가닥만큼 방패가 선다');
  c = await until(() => { var F = DS.G.sim.fin, sim = DS.G.sim; return F.n.blast >= 1 ? { low: Math.min.apply(null, sim.cmds().map(function (u) { return u.hp / u.mhp; })), n: sim.cmds().length, cnt: !!document.querySelector('#fincount.on') } : null; }, 6000);
  await sleep(200); await shot('G_blast'); A(c && c.n === 2 && c.low > 0.3 && !c.cnt, '터져도 성한 사람은 버틴다 (가장 낮은 체력 ' + (c && Math.round(c.low * 100)) + '%)');
  // 동이 튼다 → 결과 → 엔딩 무대
  await ev(() => { var sim = DS.G.sim, k = sim.fin.king(sim); DS.G.quiet = true; k._invT = 0; sim.hurt(k, k.hp + 10, null, { fin: 1 }); });
  c = await until(() => { var sim = DS.G.sim; return sim.result === 'win' ? { ph: sim.fin.ph, log: sim.fin.log.map(function (q) { return q[0]; }).join() } : null; }, 5000);
  await sleep(900); await shot('dawn'); A(c && c.ph === 7 && c.log === '1,2,3,3.5,4,5,6,7', '왕이 쓰러지고 싸움이 끝난다 (' + (c && c.log) + ')');
  const evs = await ev(() => window.__ev.map(t => t.split(':')[0]));
  A(['finPhase', 'finKing', 'finAdd', 'finCome', 'finRope', 'finAsk', 'finAnswer', 'finGold', 'finGoldEnd', 'finSweep', 'finSwept', 'finCount', 'finWard', 'finBlast', 'finJoin', 'finDawn'].every(t => evs.indexOf(t) >= 0), '사건이 모두 한 번씩은 났다');
  A(await ev(() => !DS.G.save.fin32), '이기면 도전 기록이 없다');
  await until(() => !!document.querySelector('.ov.story'), 12000); await L.skipStory(page);
  await until(() => !!document.querySelector('.ov.res26 .rfoot .btn.gold'), 9000);
  for (let i = 0; i < 6 && (await ev(() => !!document.querySelector('.ov.chov'))); i++) { await page.click('.ov.chov [data-ch="a"]').catch(() => {}); await sleep(500); }
  await shot('result'); await ev(() => { DS.G.quiet = false; }); await page.click('.ov.res26 .rfoot .btn.gold');
  c = await until(() => { var o = document.querySelector('.ov.story.stg-end'); return o ? o.innerText.replace(/\n+/g, ' / ').slice(0, 160) : null; }, 9000);
  await sleep(700); await shot('ending'); A(c && !/undefined|NaN|\{/.test(c), '결과 창을 닫으면 엔딩 무대로 이어진다: ' + c);
  for (let i = 0; i < 90 && (await ev(() => !!document.querySelector('.ov.story'))); i++) { await page.click('.ov.story', { position: { x: 195, y: 500 } }).catch(() => {}); await sleep(200); }
  await ev(() => { DS.G.quiet = true; }); await L.settle(page, 20000); await L.closeAll(page);
  // ⑧ 다시 들어가 모두 쓰러진다: 첫 도전이면 아무도 떠나지 않는다 (맺음을 본 기록을 지우고 처음처럼)
  await startFin(); await clear(); await ev(() => { DS.G.quiet = true; var sim = DS.G.sim; DS.finPrep(sim, DS.G.save); DS.finSkip(sim, 2); });
  c = await ev(() => { var sim = DS.G.sim, sv = DS.G.save; window.__p = sv.party.map(function (id) { return id + ':' + (id === sv.hero ? 'h' : DS.bearer(sv, sv.chars[id]).id); }).join(); sim.cmds().slice().forEach(function (u) { sim.kill(u, null); }); return { r: sim.result, first: sim.fin.adv.first }; });
  c.t = await until(() => { var o = document.querySelector('.ov .finlost'); return o ? o.innerText.replace(/\n+/g, ' / ') : null; }, 8000); await sleep(500); await shot('lost');
  d = await ev(() => { var sv = DS.G.save; return { f: sv.fin32, down: sv.party.filter(function (id) { return sv.chars[id].down; }).length, same: window.__p === sv.party.map(function (id) { return id + ':' + (id === sv.hero ? 'h' : DS.bearer(sv, sv.chars[id]).id); }).join(), head: DS.FINAL_TXT.lose.head }; });
  A(c.r === 'lose' && c.first && c.t && c.t.includes(d.head) && !/전멸|undefined|\{/.test(c.t) && d.down === 0 && d.same && d.f && d.f.n === 1, '모두 쓰러져도 첫 도전이면 아무도 떠나지 않는다: ' + c.t + ' ' + JSON.stringify(d.f));
  await page.click('.ov .finlost [data-close]'); c = await until(() => DS.G.zone && !DS.G.scn && DS.G.sim && DS.G.sim.mode === 'town', 9000); A(!!c, '마을로 돌아온다'); await L.settle(page, 12000); await L.closeAll(page);
  await startFin(); c = await ev(() => { var F = DS.G.sim.fin; return { first: F.adv.first, n: F.adv.n, hands: F.hands() }; }); A(!c.first && c.n === 1 && c.hands === 3, '다시 들어가면 지난번에 온 사람들이 먼저 와 있다 (' + c.hands + ')');
  // ⑧-2 7.4.0 11단은 혼자 나온다: 쓰러지면 줄 든 사람이 그 자리에서 일으켜 세운다
  await ev(() => { DS.G.quiet = true; if (DS.G.sim && !DS.G.sim.result) DS.G.scn = null; }); await L.settle(page, 12000); await L.closeAll(page);
  await L.edit(page, function () { delete s.fin32; var h = s.chars[s.hero], k = Object.keys(DS.ASC).filter(function (q) { return q.split('+').indexOf(h.cls) >= 0; })[0]; h.ps.L = 105; h.ps.fz = 1; h.ps.tz = 1; h.ps.tk = k; DS.pSync(s); DS.partySync(s); });
  c = await ev(() => { DS.openGate(DS.scn(32), null); var l = document.querySelectorAll('.fingate'); return { n: l.length, t: [].map.call(l, function (x) { return x.textContent; }).join(' / ') }; }); await sleep(300); await shot('solo_gate'); await ev(() => DS.ui.closeAll()); A(c.n === 3 && /일으켜/.test(c.t), '입구 창: ' + c.t);
  await startFin(); await sleep(400); await clear(); await ev(() => { DS.finSkip(DS.G.sim, 3); }); await sleep(300); await clear();
  c = await ev(() => { var sim = DS.G.sim, u = sim.cmds()[0], F = sim.fin, h = F.hands(); u._invT = 0; sim.kill(u, F.king(sim)); return { n: sim.cmds().length, dead: !!u.dead, hp: u.hp / u.mhp, h: F.hands(), was: h, res: sim.result, left: F.lives, down: DS.G.save.chars[u.ch].down }; }); await sleep(900); await shot('solo_rise');
  A(c.n === 1 && !c.dead && Math.abs(c.hp - 0.5) < 0.01 && c.h === c.was - 1 && !c.res && c.left === 1 && !c.down, '혼자 온 11단이 쓰러지면 줄 하나를 놓고 일으켜 세운다. 싸움은 이어진다 ' + JSON.stringify(c));
  // ⑨ 움직임 줄이기
  await ev(() => { DS.G.quiet = true; }); await L.edit(page, function () { s.opt.calm = true; DS.applyCalm(); }); await startFin(); await sleep(400); await clear(); await freeze();
  await ev(() => { DS.finSkip(DS.G.sim, 4); });
  c = await until(() => { var b = document.querySelector('#finband'); return b ? { calm: b.classList.contains('calm'), n: b.querySelectorAll('.fbq').length } : null; }, 6000); await shot('calm_band'); await clear();
  A(c && c.calm && c.n <= 1, '움직임 줄이기: 멈춘 짧은 띠'); await sleep(1500); await shot('calm_night');
  const bad = await L.badText(page, '#s-game'); A(!bad.length, '화면에 undefined · NaN 이 없다' + (bad.length ? ' ' + bad.join(' | ') : ''));
  c = await ev(() => document.documentElement.scrollWidth); A(c <= 390, '390 너비에서 가로로 넘치지 않는다 (' + c + ')');
  await ev(() => { if (DS.G.sim && !DS.G.sim.result) DS.G.sim.win(); });
};
