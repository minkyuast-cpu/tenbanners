// 32화 마지막 싸움의 규칙 (화면 없이). node tools/h_final.js → 마지막 줄 ALL OK
//   힘에 맞추기 · 예전보다 약해지지 않기 · 한 방에 고비를 못 넘기 · hpK · 줄 · 단추 · 금빛 칸 · 사라져라 · 받아 주기와 첫 도전 · 도전 기록과 옛 저장 · 경험치의 합 · 같은 씨앗 같은 결과 · 비켜 설 칸
'use strict';
const D = require('./load.js')(), F = D.FINAL, K = D.DS || D; let bad = 0, n = 0;
const A = (ok, msg) => { n++; if (!ok) bad++; console.log((ok ? 'ok   ' : 'FAIL ') + msg); };
D.BAL.ultAuto = true;
const CL = ['inf', 'cav', 'fly', 'mar', 'pike', 'arc', 'cle', 'mon', 'mag', 'sha'];
function save(L, asc, cls) {
  const s = D.newSave('시험', (cls || ['inf'])[0]); D.houseOpenN(s, 9); D.mercTidy(s);
  D.persons(s).forEach(p => { if (p.ch) { p.who.L = Math.min(100, L); if (L > 70) p.who.fz = 1; } }); D.pSync(s);
  D.persons(s).filter(p => p.dep && p.ch).forEach((p, i) => { if (i < asc) { const k = CL.indexOf(p.ch.cls); p.who.tz = 1; p.who.tk = D.ascKey([CL[k], CL[(k + 3) % 10], CL[(k + 7) % 10]]); p.who.L = L; } });
  D.pSync(s); D.charList(s).forEach(c => { D.stdGear(c, 10); c.hp = 1; c.mp = 1; }); s.items.herb = 5; for (let i = 1; i <= 31; i++) s.cleared[i] = 1; return s;
}
function arm(s, o) {
  o = o || {}; let z = o.seed || 5; Math.random = () => { z = (z * 16807) % 2147483647; return z / 2147483647; };
  const sc = o.gen ? D.egScn(32, o.gen, s) : D.scn(32), b = D.buildScenario(sc, 3, 'inf'), sim = new D.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: o.seed || 5, inv: s.items, mode: 'scn' });
  sim.heroId = 'c' + s.hero; const sp = D.partySpecs(s), pos = D.formation(sp, b.start); let f; sp.forEach((u, i) => { u.x = pos[i][0]; u.y = pos[i][1]; u.auto = true; const x = sim.add(u); f = f || x; }); sim.leader = f.id; sim.hunt = true; D.finPrep(sim, s); return sim;
}
const run = (sim, sec) => { const ev = [], t = sim.t; while (!sim.result && sim.t - t < sec) { sim.update(0.25); sim.drain().forEach(e => ev.push(e)); } return ev; };
const god = sim => sim.cmds().forEach(u => { u.hp = u.mhp; });
// ① 세기 맞추기
const lv = {}; [['81', 81, 0], ['100', 100, 0], ['105x1', 105, 1], ['105x3', 105, 3]].forEach(([k, L, a]) => { const sim = arm(save(L, a)); sim.update(0.1); const C = sim.fin, h = C.herald(sim); lv[k] = { lv: C.lv, dk: C.dk, h: h.mhp, hk: h.hpK, asc: C.asc }; });
A(lv['81'].lv < lv['100'].lv + 1e-9 && lv['100'].lv < lv['105x1'].lv && lv['105x1'].lv < lv['105x3'].lv, '부대가 셀수록 힘 단계가 오른다 ' + Object.keys(lv).map(k => k + ':' + lv[k].lv.toFixed(1)).join(' '));
A(Object.values(lv).every(x => x.h >= 14094 * 0.95 && x.hk >= 1), '김철수의 체력은 예전(14,094)보다 줄지 않는다 ' + Object.values(lv).map(x => x.h).join(' '));
{ const sim = arm(save(81, 0)); D.finSkip(sim, 3); const k = sim.fin.king(sim); A(k && k.mhp >= 40092 && k.hpK >= 1 && k.mhp / k.hpK < 45000, '왕의 체력도 예전(40,092)보다 줄지 않고, 늘린 만큼 hpK 에 적는다 (' + k.mhp + ' · ' + k.hpK.toFixed(2) + ')'); }
// ② 한 방에 고비를 넘지 못한다
{ const sim = arm(save(105, 3)); sim.update(0.1); const C = sim.fin, h = C.herald(sim), me = sim.cmds()[0]; sim.rouse(h); sim.update(0.1); sim.hurt(h, h.mhp * 1.2, me, {}); A(C.ph === 1 && h.hp > h.mhp * 0.5, '체력의 120% 를 한 번에 때려도 첫 고비가 넘어가지 않는다 (남은 몫 ' + (h.hp / h.mhp).toFixed(2) + ')');
  D.finSkip(sim, 3); const k = C.king(sim); for (let i = 0; i < 40; i++) sim.hurt(k, k.mhp * 0.5, me, {}); A(C.ph === 3 && k.hp >= k.mhp * (1 - F.armor.cap) - 60, '왕을 한순간에 마흔 번 몰아쳐도 체력의 ' + F.armor.cap * 100 + '% 까지다 (고비 ' + C.ph + ' · ' + (k.hp / k.mhp).toFixed(2) + ')'); }
// ③ 불붙은 땅과 화상은 늘리기 전의 체력으로
{ const sim = arm(save(105, 3)); D.finSkip(sim, 3); const k = sim.fin.king(sim), h0 = k.hp, me = sim.cmds()[0]; sim.addStatus(k, 'burn', 8, 3, me.id); sim.cmds().forEach(u => { u.busy = 99; u.auto = false; }); run(sim, 4); A((h0 - k.hp) / k.mhp < 0.02, '화상이 늘린 체력의 몇 % 로 깎지 않는다 (' + ((h0 - k.hp) / k.mhp * 100).toFixed(2) + '%)'); }
// ④ 줄과 줄 끊는 어스름
{ const sim = arm(save(100, 0)), C = sim.fin; A(C.rope.length === 10 && C.hands() === 1 && C.rope[0].who === 'grok' && C.rope[0].by === 'hand' && C.rope.slice(1).every(r => r.by === 'hero'), '처음에는 만석 하나가 줄을 든다. 아홉은 맹주에게');
  A(new Set(C.rope.map(r => r.x)).size === 10 && C.rope.every(r => r.x !== C.gap.x && r.y === 12 && sim.pass('foot', r.x, r.y)), '열 사람은 저마다 다른 칸에 서고 가운데는 비어 있다');
  D.finSkip(sim, 3); A(C.hands() >= 6, 'D 에는 여덟이 와 있다 (' + C.hands() + ')'); D.finSkip(sim, 6); A(C.hands() === 10, 'G 에는 열이 다 와 있다');
  const s2 = arm(save(100, 0)), C2 = s2.fin; D.finSkip(s2, 3); s2.cmds().forEach(u => { s2.moveTo(u, u.x, 18); u.auto = false; u.busy = 999; }); const u0 = C2.hands(); let ev = []; for (let i = 0; i < 60 && C2.n.lost < 1; i++) { ev = ev.concat(run(s2, 1)); s2.cmds().forEach(u => { u.hp = u.mhp; u.busy = 999; }); const k = C2.king(s2); if (k) k.busy = 9; }
  A(C2.n.lost >= 1 && ev.some(e => e.t === 'finRope' && e.how === 'cut') && ev.some(e => e.t === 'atk' && !e.tid && e.ty === 12), '막는 이가 없으면 줄 끊는 어스름이 줄 든 사람을 넘어뜨린다 (' + u0 + ' → ' + C2.hands() + ')'); }
// ⑤ 단추: 화면이 없으면 스스로 답하고, 있으면 기다리다가 10초 뒤 답한다
{ const sim = arm(save(100, 0)), C = sim.fin; D.finSkip(sim, 2); C.rope[1].by = C.rope[0].by = 'out'; const e = run(sim, 4).filter(x => /^fin(Ask|Answer)$/.test(x.t)).map(x => x.t + x.k + (x.by || '')); A(e.join() === 'finAskswap1,finAnswerswap1auto' && C.outs().length === 0, '둘이 넘어지면 「대열 정비!」를 묻고, 화면이 없으면 바로 답한다');
  const s2 = arm(save(100, 0)), C2 = s2.fin; D.G = D.G || {}; const g0 = D.G.sim; D.G.sim = s2; D.finAskUi = () => true; D.finSkip(s2, 2); C2.rope[1].by = C2.rope[2].by = 'out'; run(s2, 4); A(C2.asking === 'swap1' && !D.finAnswer('swap2') && D.finAnswer('swap1') && C2.outs().length === 0 && !C2.asking, '화면이 있으면 기다린다. 묻지 않은 단추는 듣지 않고, 누르면 줄이 다시 선다');
  C2.asked.swap1 = 0; C2.rope[1].by = C2.rope[2].by = 'out'; s2.units.forEach(u => { if (u.side === 'enemy') u.busy = 99; }); run(s2, 9); const w = C2.asking; run(s2, 4); A(w === 'swap1' && !C2.asking, '답이 없으면 ' + F.ask + '초 뒤 스스로 답한다'); delete D.finAskUi; D.G.sim = g0; }
// ⑥ 금빛 칸
{ const sim = arm(save(105, 3)), C = sim.fin; D.finSkip(sim, 3); const k = C.king(sim), me = sim.cmds()[0]; k.casting = null; C.last = -99; C.goldStart(sim, k); const g = C.gold; A(g.k === 'cut' && g.y === 11 && !C.free(sim, k) && !sim.tele.some(T => T.tiles.some(t => t[0] === g.x && t[1] === g.y)), '줄 베기의 금빛 칸은 11줄에 뜨고, 그동안 붉은 공격을 걸지 않는다');
  sim.cmds().forEach(u => { u.order = null; sim.moveTo(u, 6, 18); u.busy = 99; }); sim.moveTo(me, g.x, 11); me.hp = me.mhp; const r = C.rope[g.i]; C.goldEnd(sim, k); A(r.by === 'hand' && r.hp === 1 && me.hp < me.mhp && C.n.cutOk === 1, '서서 막으면 줄은 성하고 막은 이가 다친다 (' + (1 - me.hp / me.mhp).toFixed(2) + ')');
  k.casting = null; C.goldStart(sim, k); const r2 = C.rope[C.gold.i]; sim.moveTo(me, 6, 17); C.goldEnd(sim, k); A(r2.hp <= 0.4 + 1e-9 && C.n.cutOk === 1, '아무도 없으면 줄 든 사람이 크게 다친다');
  D.finSkip(sim, 5); const n0 = C.hands(); k.casting = null; C.goldStart(sim, k); A(C.gold.k === 'dash' && C.gold.x === C.gap.x, 'F 에서는 왕이 빈자리로 뛴다'); C.goldEnd(sim, k); A(C.hands() === n0 - F.dash.out + 1 && C.rope[0].by === 'hand', '빈자리가 뚫리면 가까운 줄 셋이 넘어진다. 첫 도전의 만석만 버틴다 (' + n0 + ' → ' + C.hands() + ')'); }
// ⑦ 사라져라
{ const sim = arm(save(105, 3)), C = sim.fin; D.finSkip(sim, 4); const k = C.king(sim); god(sim); C.come(sim, C.rope[8]); k.hp = Math.ceil(k.mhp * F.th.S) + 1; sim.hurt(k, 5, null, { fin: 1 }); const h0 = k.hp; sim.hurt(k, k.mhp, sim.cmds()[0], {}); A(C.swp && k.hp === h0, '체력 40% 에서 「사라져라.」를 건다. 그동안 왕은 맞지 않는다'); D.finAskUi = () => true; const ev = run(sim, F.sweep.warn + 0.5); A(ev.some(e => e.t === 'finSwept') && C.hands() === 0 && C.asking === 'swap3' && sim.cmds().length === 3 && sim.cmds().every(u => u.hp <= Math.ceil(u.mhp * 0.55)), '줄이 다 넘어지고 우리는 절반이 된다. 아무도 쓰러지지 않는다'); const hp = sim.cmds().map(u => u.hp); run(sim, 5); A(sim.cmds().every((u, i) => u.hp >= hp[i]), '셋째 단추를 기다리는 동안 우리는 맞지 않는다'); C.answer(sim, 'swap3', 'hand'); delete D.finAskUi; A(C.hands() === 9 && C.ph === 4, '셋째 「대열 정비!」에 모두 다시 선다'); }
// ⑧ 받아 주기
{ const s = save(105, 3), sim = arm(s), C = sim.fin; D.finSkip(sim, 3); sim.drain(); const u = sim.cmds()[0], b = C.hands(); sim.kill(u, C.king(sim)); const e = sim.drain().map(x => x.t), i = e.indexOf('finCatch'); A(u.dead && u.caught && i >= 0 && i < e.indexOf('die') && C.hands() === b - 1, '쓰러지면 줄 하나를 놓고 받는다. 「받았다」가 「쓰러졌다」보다 먼저 온다');
  C.rope.forEach(r => { if (r.i) r.by = 'out'; }); const v = sim.cmds()[0]; sim.kill(v, null); const w = sim.cmds()[0]; sim.kill(w, null); const q = sim.drain(); A(v.caught && w.caught && C.rope[0].by === 'hand' && q.filter(x => x.t === 'finCatch').every(x => x.free) && sim.result === 'lose', '첫 도전에서는 만석이 줄을 놓지 않고 셋을 다 받는다'); A(D.finLose(sim).gone === 0, '정말로 떠난 사람이 없다'); D.finNote(s, sim, 'lose'); A(s.fin32 && s.fin32.n === 1 && s.fin32.best === 3 && s.fin32.g === 1, '진 횟수와 닿은 고비를 적는다 ' + JSON.stringify(s.fin32));
  const s2 = arm(s), C2 = s2.fin; A(!C2.adv.first && C2.adv.n === 1 && C2.hands() === 6, '다시 도전하면 지난번에 온 사람들이 먼저 와 있다 (' + C2.hands() + ')'); s2.update(0.1); C2.rope.forEach(r => { r.by = r.i ? 'out' : 'hand'; }); const a = s2.cmds(); s2.kill(a[0], null); s2.kill(a[1], null); A(a[0].caught && C2.rope[0].by === 'gone' && !a[1].caught, '둘째 도전부터 만석은 한 번만 받는다. 받아 줄 사람이 없으면 정말로 떠난다'); A(D.finLose(s2).gone === 1, '떠난 사람을 센다');
  D.finNote(s, s2, 'win'); A(!s.fin32, '이기면 도전 기록을 지운다'); s.cleared[32] = 1; A(!D.finTry(s, 1).first && D.finTry(s, 2).first, '한 번 이긴 뒤의 본편은 첫 도전이 아니고, 다음 세대의 장은 다시 첫 도전이다'); }
// ⑨ 옛 저장 · 망가진 기록
{ const s = save(100, 0); const o = D.fixSave(JSON.parse(JSON.stringify(s))) || s; A(!('fin32' in o), '옛 저장에는 새 칸이 생기지 않는다'); ['x', [], { n: 'a' }, { n: -3 }, { n: 2, best: 99, g: 0 }, null].forEach((v, i) => { const q = JSON.parse(JSON.stringify(s)); q.fin32 = v; const r = D.fixSave(q) || q; A(i === 4 ? r.fin32.best === 6 && r.fin32.g === 1 && r.fin32.n === 2 : !r.fin32, '망가진 기록 ' + JSON.stringify(v) + ' → ' + JSON.stringify(r.fin32)); }); }
// ⑩ 같은 씨앗 · 경험치의 합 · 비켜 설 칸
{ const S0 = JSON.stringify(save(105, 3)), full = (seed, g) => { const sim = arm(JSON.parse(S0), { seed, gen: g }); let h = 0, exp = 0, sum = 0, safe = 1; while (!sim.result && sim.t < 700) { sim.update(0.25); if (sim.fin.ph < 7) sim.cmds().forEach(u => { u.hp = u.mhp; }); for (const e of sim.drain()) { const j = JSON.stringify(e); for (let i = 0; i < j.length; i++) h = (h * 31 + j.charCodeAt(i)) | 0; if (e.t === 'reward') { if (e.sum) sum += e.exp; else exp += e.exp; } }
    const dz = sim.dz.ally, k = sim.fin.boss(sim); let all = 0, ok = 0; for (let y = 2; y <= 9; y++) for (let x = 1; x <= 11; x++) { if (!sim.pass('foot', x, y) || (k && x >= k.x && x < k.x + (k.fw || 1) && y >= k.y && y < k.y + (k.fh || 1))) continue; all++; if (!dz[y * sim.w + x]) ok++; } safe = Math.min(safe, ok / all); } return { r: sim.result, h, exp, sum, safe, t: Math.round(sim.t), key: sim.fin.key, log: sim.fin.log.map(q => q[0]).join() }; };
  const a = full(11), b = full(11), c = full(12); A(a.r === 'win' && a.h === b.h && a.h !== c.h, '같은 씨앗이면 사건 하나까지 같다 (' + a.t + '초 · ' + a.r + ')'); A(a.log === '1,2,3,3.5,4,5,6,7', '고비를 차례로 다 지난다 ' + a.log); A(a.exp === 4944 && c.exp === 4944 && a.sum <= 164 && c.sum <= 164, '한 판의 경험치 합이 예전과 같다 (4,944 + 부른 그늘 164까지): ' + a.exp + '+' + a.sum + ' · ' + c.exp + '+' + c.sum); A(Math.min(a.safe, c.safe) >= 0.4, '비켜 설 칸이 늘 남는다 (가장 좁을 때 ' + Math.round(Math.min(a.safe, c.safe) * 100) + '%)');
  const g = full(11, 2); A(g.r === 'win' && g.exp === 5190, '다음 세대의 장도 끝까지 돌고 경험치의 합이 같다 (' + g.exp + ')'); }
// ⑪ 이 싸움 밖에는 닿지 않는다 · 글
{ const b = D.buildScenario(D.scn(31), 3, 'inf'), sim = new D.Sim({ map: b.map, units: b.units, mk: b.mk, objective: b.objective, waves: b.waves, seed: 3, inv: {}, mode: 'scn' }); A(!sim.fin && ['hurt', 'kill', 'resolve', 'aiEnemy'].every(k => !Object.prototype.hasOwnProperty.call(sim, k)), '31화의 엔진에는 아무것도 걸리지 않는다');
  const T = D.FINAL_TXT, s = save(105, 3); A(D.finGate(D.scn(32), s)[0] === T.gate.first && D.finGate(D.scn(31), s).length === 0 && D.recTag(s, D.scn(32)).k !== 'easy', '입구 창: 첫 도전의 한 줄 · 「여유」라고 하지 않는다'); s.fin32 = { g: 1, n: 2, best: 4 }; A(D.finGate(D.scn(32), s)[0] === T.gate.next && D.finGate(D.scn(32), s)[2] === T.help, '진 뒤의 입구 창'); }
console.log(bad ? bad + ' FAIL / ' + n : 'ALL OK ' + n); process.exit(bad ? 1 : 0);
