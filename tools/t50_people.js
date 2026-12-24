// 2.2.0 「한 사람 한 사람」 브라우저 시험 (390×844). H=844 OUT=qa_out/t50 node tools/shot.js tools/t50_people.js   (웹 판: PAGE=/home/user/dist/web/index.html)
//   2.2.3: 칩 차례(맹주가 바뀌면 새 맹주가 맨 앞 · 자리를 이은 가문은 제자리) · 끝없는 갱도(1 · 50 · 500층 세기 · 옛 저장 옮김 · 층 고르기 창 · 결과 창 다음 층/같은 층/나가기 · 지면 다시 도전 · 다시 켜도 최고 층) · V223=폴더 면 화면을 그 폴더에
//   모두 싸운다 · 미성년은 싸우지 않는다 · 가주가 쓰러지면 막사의 같은 병과가 잇는다 / 없으면 빈 가문(레벨·단도 잃는다) · 영웅 모집(빈 가문 → 가주, 찬 가문 → 막사, 막사 가득 → 막힘)
//   · 막사 경험치(같은 병과 가주 몫의 10%) · 소수 정예 없음 · 새벽의 모집권
//   · 아이 보내기 · 맹주가 이을 사람 없이 쓰러지고 모든 가문이 비었을 때 · 합일(제자리) · v12 저장 판 올림 · 연무장·무술대회 · 스무 해 창(빈 가문) · NaN/undefined 없음
'use strict';
const fs = require('fs'), path = require('path');
module.exports = async (page, shot, L) => {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a);
  await L.newGame(page, { cls: 'inf', name: '시험' });
  await ev(() => { var a = 20261119; Math.random = function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; DS.G.save.opt.cine = 'off'; });      // 2.2.4: 난수를 씨앗에 묶는다 (영웅관 병과 · 등급이 판마다 달라 뒤의 검사가 흔들리지 않게) · 사건 연출은 그것을 보는 검사에서만 켠다: 시나리오 1~9 를 깬 것으로 (가문 여덟), 레벨을 올리고 골드
  await L.edit(page, function () {
    s.gold = 2000000;
    for (var id = 1; id <= 9; id++) DS.applyClear(s, DS.scn(id));
    DS.houseOpenN(s, 7);      // 2.2.4: 가문은 영웅관에서만 연다 — 예전 1~9번 합류와 같은 일곱 곳
    DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 30; b.exp = 0; } });
    DS.mercTidy(s); DS.pSync(s);
  });
  await ev(() => { DS.enterZone('haemil'); }); await L.sleep(700);
  // ① 2.2.8 셋이 나간다: 유닛 수 = 맹주 + 출전한 가주 둘 + 어른 가문원 · 칩은 셋 · 처음 출전은 가장 센 둘
  let c = await ev(() => { var s = DS.G.save; var rank = DS.sortieRank(s).map(ch => ch.id); return { units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).length, houses: DS.partyIds(s).length, all: DS.charList(s).length, kin: DS.mercsOf(s, s.hero).length, chips: Object.keys(DS.G.chipEls).length, sortie: (s.sortie || []).map(e => e.h), top2: rank.slice(0, 2), bench: DS.benched(s).length }; });
  A(c.units === c.houses + c.kin && c.houses === 3 && c.all === 8 && c.bench === 5, 'three go out of ' + c.all + ' houses: ' + c.units + ' units = ' + c.houses + ' + ' + c.kin + ' kin, ' + c.bench + ' rest');
  A(c.chips === 3, 'one chip per sortie house (' + c.chips + ')');
  await shot('three');
  // ② 아이: 혼인 → 미성년 아이는 싸우지 않는다 → 열다섯이 되면 가문원으로 싸운다
  c = await ev(() => {
    var s = DS.G.save, h = s.chars[s.hero];
    var cand = s.mercs.filter(function (m) { m.sx = m.sx === h.sx ? (h.sx === 'm' ? 'f' : 'm') : m.sx; return m.h; })[0];
    var w = DS.linWed(s, { c: s.hero }, { m: cand.id }, { anywhere: true });
    var hp = s.lin.P[h.pid], sp = s.lin.P[hp.sp];
    var y = DS.ageYoung(s, hp, sp, 'm_sword', 3, Math.random);
    var yp = DS.linMkP(s, { k: 'm', sn: s.lin.sur, n: y.ya.n, sx: y.ya.sx, gen: 2, pa: [hp.id, sp.id], ttl: DS.heroName(s, 2), type: 'm_sword', g: 3, m: 0, gv: 1, hb: 1 });
    yp.st = 'young'; yp.ya = y.ya; yp.by = y.by; yp.ls = 70; yp.pot = 3;
    var n0 = DS.partySpecs(s).length;
    return { wed: !!w, young: yp.id, n0: n0, kin0: DS.mercsOf(s, s.hero).length };
  });
  A(c.wed, 'hero married');
  A(c.kin0 === 0 && c.n0 === 3, 'minor does not fight (specs ' + c.n0 + ')');
  c = await ev((pid) => { var s = DS.G.save; DS.ageAdvance(s, 16 * DS.AGE.year); var e = DS.ageCheck(s, '시험'); DS.mercTidy(s); DS.rebuildParty(); return { adult: e.filter(x => x.t === 'adult').length, kin: DS.mercsOf(s, s.hero).length, specs: DS.partySpecs(s).length, units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).length, st: s.lin.P[pid].st }; }, c.young);
  A(c.adult >= 1 && c.kin === 1 && c.st === 'live', 'kid came of age as kin');
  A(c.units === 4, 'adult kin fights alongside the three (' + c.units + ' units)');
  // ③ 영웅 모집: 빈 가문으로 → 가주 / 가주가 선 가문 → 막사 · 빈 가문은 레벨·단을 잃는다 · 새 가주는 제 레벨 그대로
  c = await ev(() => {
    var s = DS.G.save, chs = DS.charList(s).filter(function (ch) { return ch.id !== s.hero; }), out = {};
    var v = chs[0], b = DS.bearer(s, v); out.L0 = v.L; DS.loseMerc(s, b.id); DS.linMercDied(s, b, '시험');      // 가주 하나를 비운다 (막사 비어 있음)
    DS.pSync(s);
    out.vac = DS.vacant(s, v) && DS.bnEmpty(s).indexOf(v.id) >= 0; out.vL = v.L; out.vT = DS.tierOfL(v.L); out.vPow = DS.cardPower(s, v);
    DS.mercTidy(s); out.fight = DS.partyIds(s).indexOf(v.id) >= 0;
    var r = DS.recruitHero(s, Math.random, { ch: v }); out.r1 = r && r.role; out.r1h = r && r.ch.id === v.id; out.bear = DS.bearer(s, v) === r.m;
    DS.pSync(s); out.mL = r.m.L; out.seatL = v.L;
    var r2 = DS.recruitHero(s, Math.random, { ch: v }); out.r2 = r2 && r2.role; out.r2bar = !!(r2 && DS.isSb(r2.m) && !r2.m.o && DS.barracks(s).indexOf(r2.m) >= 0);
    return out;
  });
  A(c.vac && !c.fight, 'house without 가주 (barracks empty) is vacant and does not fight');
  A(c.L0 === 30 && c.vL === 1 && c.vT === 1 && c.vPow === 0, 'vacant house lost its level and 단 (L ' + c.L0 + ' → ' + c.vL + ')');
  A(c.r1 === 'bear' && c.r1h && c.bear, 'recruit into vacant house becomes 가주');
  A(c.seatL === c.mL && c.mL !== 30, 'new 가주 brings exactly their own level (house L ' + c.seatL + ' = person L ' + c.mL + ')');
  A(c.r2 === 'sb' && c.r2bar, 'recruit for a seated house goes to the 막사 (no house link)');
  // ③-2 막사: 경험치는 같은 병과 가주 몫의 10% (나누지 않는다) · 그 병과 가주가 없으면 0 · 빈 가문은 같은 병과만 잇는다 · 손으로 바꾸기도 같은 병과만
  c = await ev(() => {
    var s = DS.G.save, out = {};
    var chs = DS.charList(s).filter(function (ch) { return ch.id !== s.hero && ch.cls !== 'arc' && ch.cls !== 'cle' && DS.bearer(s, ch); });
    var X = chs[0], Y = chs[1], Z = chs[2];
    DS.barracks(s).forEach(function (m) { DS.loseMerc(s, m.id); });
    var mk = function (cls, L) { var m = DS.addMerc(s, DS.heroType(cls), 3, 0); m.o = 0; m.sb = 1; m.nc = cls; m.L = L; m.exp = 0; return m; };
    var a1 = mk(X.cls, 10), a2 = mk(X.cls, 12), bz = mk(Z.cls, 11);
    var zb = DS.bearer(s, Z); DS.loseMerc(s, zb.id);      // Z 가문이 빈다 (막사의 bz 는 아직 자리에 서지 않았다 — 싸움 중처럼 DS.sbTick 을 부르지 않는다)
    DS.mercTidy(s);
    var xb = DS.bearer(s, X), xe = xb.exp, xL = xb.L;
    DS.gainExp(s, 50, 30);
    var xg = xb.L === xL ? xb.exp - xe : null;
    out.share = DS.BAL.sbShare; out.xg = xg; out.a1 = a1.exp; out.a2 = a2.exp; out.bz = bz.exp;
    // Y 가문도 비운다 — 막사에 Y 병과가 없으니 빈 채로 남는다. Z 는 막사의 bz 가 잇는다
    var yb = DS.bearer(s, Y); DS.loseMerc(s, yb.id); DS.mercTidy(s);
    var t = DS.sbTick(s); DS.pSync(s);
    out.text = t.map(function (x) { return x.text; }).join(' / ');
    out.zSeat = DS.bearer(s, Z) === bz; out.zL = Z.L; out.bzL = bz.L;
    out.yVac = DS.vacant(s, Y) && DS.bnEmpty(s).indexOf(Y.id) >= 0 && DS.barracks(s).length === 2; out.yL = Y.L;
    var h1 = DS.hand(s, Y.id, a1.id, { where: 'town' }); out.handNo = !h1.ok ? h1.why : '';
    var xb0 = DS.bearer(s, X), h2 = DS.hand(s, X.id, a2.id, { where: 'town' }); out.handOk = h2.ok && DS.bearer(s, X) === a2 && DS.isSb(xb0) && !xb0.o;
    DS.pSync(s); out.xL2 = X.L; out.a2L = a2.L; out.X = X.id; out.xnc = !!(xb0.nc || xb0.cast) && DS.sbFits(X, xb0) && DS.sbHome(s, xb0) === X;
    var r = DS.recruitHero(s, Math.random, { ch: Y }); out.yRe = r && r.role === 'bear';
    out.solo = typeof DS.soloK === 'undefined' && DS.BN.solo === undefined;
    DS.mercTidy(s); DS.rebuildParty();
    return out;
  });
  A(c.share === 0.1 && c.xg > 0 && Math.abs(c.a1 - c.xg * 0.1) < 1e-6 && Math.abs(c.a2 - c.xg * 0.1) < 1e-6, '막사: each same-class person gets 10% of the 가주 exp, not split (가주 +' + Math.round(c.xg) + ', each +' + Math.round(c.a1) + ')');
  A(c.bz === 0, '막사: person whose class has no 가주 gains nothing');
  A(c.zSeat && c.zL === c.bzL && /막사에서 나와/.test(c.text), 'vacant house filled by same-class 막사 person at own level (' + c.text + ')');
  A(c.yVac && c.yL === 1, 'no same-class person in 막사 → house stays vacant (L 1) though the 막사 is not empty');
  A(!!c.handNo && c.handOk && c.xL2 === c.a2L, 'manual swap: other class refused (' + c.handNo + '), same class swaps, old 가주 goes to 막사');
  A(c.yRe && c.solo, 'refilled; no few-houses bonus');
  A(c.xnc, 'swapped-out 가주 waits in the 막사 with that house class (nc or cast) and fits only it');
  // 가주 교체 창 (390px): 전투력 차이 글과 「비교」 단추가 겹치지 않는다
  await ev((id) => { DS.ui.closeAll(); DS.bnPickOpen(id); }, c.X); await L.sleep(500);
  const ovl = await ev(() => { var bad = 0, n = 0; document.querySelectorAll('.ov .row.pk p.pwl').forEach(function (p) { var d = p.querySelector('.pwd'), b = p.querySelector('.cmpb'); if (!d || !b) return; n++; var dr = d.getBoundingClientRect(), br = b.getBoundingClientRect(), last = d.lastElementChild ? d.lastElementChild.getBoundingClientRect() : dr; if (Math.max(dr.right, last.right) > br.left || d.scrollWidth > d.clientWidth + 1) bad++; }); return { n: n, bad: bad, sw: document.documentElement.scrollWidth }; });
  await shot('swap_pick');
  A(ovl.n > 0 && !ovl.bad && ovl.sw <= 390, 'swap-pick rows: power delta does not overlap the compare button (' + ovl.n + ' rows)');
  // 가문 창: 장비는 머리에 (스크롤 없이 보인다) → 칸을 누르면 고르기 창 → 줄 한 번에 입는다 · 고른 가문 초상을 한 번 더 누르면 같은 창
  await ev((id) => { DS.ui.closeAll(); var s = DS.G.save; s.gear['sword.B'] = (s.gear['sword.B'] || 0) + 1; DS.charSheetOpen(id); }, c.X); await L.sleep(500);
  const gs = await ev(() => { var t = Array.from(document.querySelectorAll('.ov .gsl2 .gt2')); return { n: t.length, vis: t.every(function (b) { var r = b.getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }), old: !!document.querySelector('.ov .cgear') }; });
  await shot('house_gear');
  await page.click('.ov .gt2[data-gslot="w"]'); await L.sleep(400);
  const gp = await ev(() => { var r = document.querySelector('.ov .gpk-r[data-on]'); return { rows: document.querySelectorAll('.ov .gpk-r').length, id: r && r.dataset.on, best: !!document.querySelector('.ov [data-gbest]') }; });
  if (gp.id) { await page.click('.ov .gpk-r[data-on="' + gp.id + '"]'); await L.sleep(400); }
  const gw = await ev((a) => { var s = DS.G.save; return { w: s.chars[a.X].w, sheet: !!document.querySelector('.ov .gsl2'), picker: !!document.querySelector('.ov .gpk-r') }; }, { X: c.X });
  A(gs.n >= 2 && gs.vis && !gs.old && gp.rows > 0 && gp.best && gw.w === gp.id && gw.sheet && !gw.picker, 'house sheet: gear slots in the header (visible at 390×844), picker equips in one tap (' + gp.id + ')');
  await ev((id) => { DS.ui.closeAll(); var s = DS.G.save; if (!DS.sortieOn(s, id)) { DS.sortieSet(s, [id]); DS.rebuildParty(); } }, c.X); await L.sleep(300);      // 2.2.8: 그 가문이 나가 있어야 칩이 있다
  await page.click('#chips .chip[data-u="c' + c.X + '"]').catch(() => {}); await L.sleep(300);
  if (!(await ev(() => !!document.querySelector('.ov .gsl2')))) { await page.click('#chips .chip[data-u="c' + c.X + '"]').catch(() => {}); await L.sleep(400); }
  A(await ev(() => !!document.querySelector('.ov .gsl2')), 'tapping the selected top chip again opens the same house sheet');
  await ev(() => DS.ui.closeAll());
  // 마을에서 가주가 떠났다 (천수 같은 싸움 밖의 죽음) → 다음 부대 정리(rebuildParty)에서 곧바로 막사의 같은 병과가 잇는다
  c = await ev(() => {
    DS.ui.closeAll(); var s = DS.G.save, H = DS.charList(s).filter(function (ch) { return ch.id !== s.hero && DS.bearer(s, ch, 1) && !DS.CLASSES[ch.cls].master; })[1];
    DS.sortieSet(s, [H.id]); var m = DS.addMerc(s, DS.heroType(H.cls), 3, 0); m.sb = 1; m.nc = DS.houseCls(H); m.L = 33; DS.mercTidy(s);      // 2.2.8: 나가 있는 가주 (새 가주가 더 세니 그 가문이 다시 나간다)
    var b0 = DS.bearer(s, H, 1); DS.loseMerc(s, b0.id); DS.linMercDied(s, b0, '시험', '천수를 누림');
    DS.rebuildParty();
    var seat = DS.bearer(s, H, 1) === m, bare = !H.w && !H.a;      // 2.6.0: 떠난 가주의 장비는 가방으로 — 새 가주는 빈손으로 선다 (빈손이라 저절로 출전에 들지는 않는다)
    DS.gearPlanDo(s, DS.gearPlan(s, [H])); DS.sortieSet(s, [H.id]); DS.rebuildParty();      // 가방에서 다시 입히고 내보낸다
    return { seat: seat, bare: bare, L: H.L, w: H.w, chip: !!DS.G.chipEls['c' + H.id] };
  });
  A(c.seat && c.bare && c.L === 33 && c.w && c.chip, 'out-of-combat 가주 death in town → same-class 막사 person seated at once (L ' + c.L + '), bare until re-equipped from the bag (' + c.w + ')');
  // ④ 영웅관 창 (한 번 모집) · NaN 없음
  await ev(() => { DS.ui.closeAll(); DS.rebuildParty(); DS.openShop('merc'); }); await L.sleep(500);
  await shot('hall');
  A((await L.badText(page, '.ov')).length === 0, 'recruit window has no NaN/undefined');
  await page.click('[data-pull]'); await L.sleep(2500); await shot('hall_result');
  A((await L.badText(page, '.ov')).length === 0, 'recruit result has no NaN/undefined');
  await L.closeAll(page);
  // ⑤ 막사가 가득(정원 DS.MERC_MAX)하고 빈 가문이 없으면 막힌다 — 2.2.4: 닫힌 가문이 남아 있으면 막히지 않는다 (그 병과만 온다 · 가문이 열린다)
  c = await ev(() => { var s = DS.G.save, add = []; while (DS.barracks(s).length < DS.MERC_MAX) { var m = DS.addMerc(s, 'm_sword', 1, 0); m.o = 0; m.sb = 1; add.push(m.id); } var vac = DS.charList(s).filter(function (ch) { return DS.vacant(s, ch); }).length;
    var shut = DS.closedCls(s).length, why0 = DS.recruitWhy(s);
    // 같은 위인을 뽑으면 자리가 없어도 각성한다. 두 사본 모두 같은 새 위인으로 정원을 시험한다.
    var c1 = DS.fixSave(JSON.parse(JSON.stringify(s))), fresh = DS.wiPool(c1).find(function (x) { return !x.L && x.cls; });
    var r1 = vac ? null : DS.recruitHero(c1, Math.random, { wi: fresh.w.id }), n1 = DS.barracks(c1).length;      // 사본: 닫힌 가문이 있으면 열린다 (막사는 그대로)
    var c2 = DS.fixSave(JSON.parse(JSON.stringify(s))); DS.houseOpenN(c2, 10); var why = DS.recruitWhy(c2), r2 = vac ? null : DS.recruitHero(c2, Math.random, { wi: fresh.w.id });      // 사본: 모두 열면 막힌다
    DS.ui.closeAll(); DS.openShop('merc'); var btn = document.querySelector('.ov [data-pull]');
    return { why: why, why0: why0, shut: shut, r1: r1 && r1.role, n1: n1, r2: r2, vac: vac, dis: !!(btn && btn.disabled), add: add, cap: DS.MERC_MAX }; });
  await shot('hall_full');
  A(c.vac > 0 || (c.shut > 0 && !c.why0 && !c.dis && c.r1 === 'open' && c.n1 === c.cap), '막사 full but ' + c.shut + ' closed houses → pull still allowed and opens a house (' + c.r1 + ')');
  A(c.vac > 0 || (!!c.why && !c.r2), '막사 full and every house open → recruit blocked (' + c.why + ')');
  await ev((ids) => { var s = DS.G.save; ids.forEach(function (id) { DS.loseMerc(s, id); }); DS.mercTidy(s); }, c.add); await L.closeAll(page);
  // ⑤-2 2.2.4 가문은 영웅관에서만: 시나리오를 깨도 가문이 오지 않는다(모집권) · 닫힌 가문의 병과가 나오면 그 영웅이 가주로 가문이 열린다 · 닫힌 가문 쏠림 · 천장 · 옛 저장
  c = await ev(() => {
    var s = DS.G.save, o = {}, cp = function () { return DS.fixSave(JSON.parse(JSON.stringify(s))); };
    var n0 = DS.newSave('새', 'arc'); o.start = DS.charList(n0).length; o.t0 = n0.tickets;
    [2, 3, 4, 5, 6, 7, 9, 10, 11, 13].forEach(function (id) { DS.applyClear(n0, DS.scn(id)); }); o.after = DS.charList(n0).length; o.tk = n0.tickets; o.joins = 0;
    o.tk2 = DS.applyClear(n0, DS.scn(2)).tickets;      // 다시 깨면 없다
    o.t12 = DS.applyClear(n0, DS.scn(12)).tickets;     // 가문이 오지 않던 판은 한 장도 없다 (열 번째가 아니면)
    var a = cp(), shut0 = DS.closedCls(a).slice(), r = DS.recruitHero(a, Math.random, { cls: shut0[0] }), ch = r && r.ch;
    o.role = r && r.role; o.open = !!ch && ch.cls === shut0[0] && DS.bearer(a, ch) === r.m && DS.closedCls(a).length === shut0.length - 1; o.L = r && r.m.L; o.rL = DS.recruitL(s, r ? r.g : 3); o.party = !!ch && DS.partyIds(a).indexOf(ch.id) < 0 && DS.benched(a).indexOf(ch) >= 0 && a.sortie.length === 2 && !DS.partySpecs(a).some(function (u) { return u.ch === ch.id; });      // 2.2.8: 출전이 차 있으면 새 가문은 쉰다
    var f = DS.newSave('빈', 'inf'), rf = DS.recruitHero(f, Math.random, { cls: DS.closedCls(f)[0] }); o.fresh = !!(rf && rf.ch && DS.partyIds(f).indexOf(rf.ch.id) >= 0 && /출전/.test(DS.sortieNewsText(f)));      // 자리가 비어 있으면 곧바로 나간다
    o.hp0 = a.hpity;
    // 기본 가문 추첨의 확률과 천장은 위인 중복 각성과 분리해 잰다.
    var b = cp(); b.hpity = DS.HOUSE_OPEN.pity; o.odds1 = DS.openOdds(b); var rb = DS.recruitHero(b, function () { return 0.001; }, { wi: false }); o.sure = rb && rb.role === 'open';      // 천장: 반드시 연다 (난수가 선 가문 쪽이어도)
    var cnt = 0, N = 400, rs = 7; var rnd = function () { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
    for (var i = 0; i < N; i++) { var c = cp(); c.hpity = 0; var rr = DS.recruitHero(c, rnd, { wi: false }); if (rr && rr.role === 'open') cnt++; }
    var cc = cp(); cc.hpity = 0; o.exp = DS.openOdds(cc); o.got = cnt / N;
    var d = cp(); d.hpity = 0; var miss = 0, seq = []; for (var k = 0; k < 12; k++) { var x = DS.recruitHero(d, function () { return 0.001; }, { wi: false }); seq.push(x.role); }
    o.seq = seq.slice(0, DS.HOUSE_OPEN.pity + 1).join(',');      // 늘 선 가문 쪽 난수여도 pity 번 뒤에는 연다
    var e = cp(); DS.houseOpenN(e, 10); var re = DS.recruitHero(e, Math.random, { wi: false }); o.allOpen = DS.closedCls(e).length === 0 && re && re.role !== 'open'; o.oddsAll = DS.openOdds(e);
    return o;
  });
  A(c.start === 1 && c.t0 === 0 && c.after === 1 && c.tk === c.t0 + 10 && c.tk2 === 0 && c.t12 === 0, 'scenario clears never add a house: houses ' + c.start + ' → ' + c.after + ', tickets ' + c.t0 + ' → ' + c.tk + ' (join scenarios and 10th give a ticket, replays none)');
  A(c.role === 'open' && c.open && c.party && c.hp0 === 0, 'pull of a closed class opens that house with this hero as 가주; with the sortie full it joins the bench');
  A(c.fresh, 'a new house fills an empty sortie seat at once and the player is told');
  A(Math.abs(c.L - c.rL) <= 2, 'new house 가주 comes at the usual recruit level (L ' + c.L + ' ≈ ' + c.rL + ')');
  A(c.odds1 === 1 && c.sure, 'pity: after ' + c.seq + ' the next pull always opens a house');
  A(/^(sb|bear),(sb|bear),open$/.test(c.seq), 'pity sequence with worst-case luck: ' + c.seq);
  A(Math.abs(c.got - c.exp) < 0.08, 'closed-house bias: opened ' + Math.round(c.got * 100) + '% of 400 pulls, expected ' + Math.round(c.exp * 100) + '%');
  A(c.allOpen && c.oddsAll === 0, 'with every house open pulls behave as before (no open odds)');
  // 영웅관 화면: 닫힌 가문 칸 · 열 확률 → 반드시 여는 모집 → 가문이 열리는 연출 → 부대 탭에 그 가문
  await ev(() => { var s = DS.G.save; s.tickets = 3; s.hpity = DS.HOUSE_OPEN.pity; s.opt.cine = 'full'; DS.ui.closeAll(); DS.openShop('merc'); }); await L.sleep(500);
  const gsum = await ev(() => { var gb = document.querySelector('.ov [data-pfold="ghouse"]'), t = gb ? gb.innerText.replace(/\s+/g, ' ') : ''; if (gb && gb.getAttribute('aria-expanded') !== 'true') gb.click(); return t; }); await L.sleep(300);      // 2.30.0: 가문 자리는 한 줄로 접혀 있다
  A(/닫힌 가문 \d+곳, 이번에 꼭 연다/.test(gsum), 'hall: the folded line already says the next pull opens a house 「' + gsum + '」');
  c = await ev(() => { var o = document.querySelector('.ov'), s = DS.G.save; return { chips: o.querySelectorAll('.hshut .hrm.shut').length, shut: DS.closedCls(s).length, sure: /반드시/.test((o.querySelector('.hshut') || {}).textContent || ''), n0: DS.charList(s).length }; });
  A(c.chips === c.shut && c.shut >= 1 && c.sure, 'hall lists ' + c.chips + ' closed houses and the pity line');
  if (process.env.V224) { fs.mkdirSync(process.env.V224, { recursive: true }); await page.screenshot({ path: path.join(process.env.V224, 'hall_closed.png') }); }
  await shot('hall_closed');
  // 일반 가주의 깃발 연출을 확인한다. 위인 모집은 별도 연출을 사용한다.
  const wiBefore = await ev(() => { const prev = DS.WI_OFF; DS.WI_OFF = true; return prev; });
  await page.click('[data-pull]');
  await ev(prev => { DS.WI_OFF = prev; }, wiBefore); await L.sleep(400);
  await ev(() => { var fa = document.querySelector('.pullov [data-flipall]'); if (fa) fa.click(); }); await L.sleep(900);
  await ev(() => { var b = document.querySelector('.pullov [data-close]'); if (b) b.click(); }); await L.sleep(700);
  c = await ev(() => { var el = document.querySelector('.cine.ck-open'); return { on: !!el, title: el ? el.querySelector('.crib').textContent : '', flag: !!(el && el.querySelector('.cflag svg')), face: !!(el && el.querySelector('.cfa canvas, .cfa img, .cfa .spr')), n: DS.charList(DS.G.save).length }; });
  A(c.on && / 합류$/.test(c.title) && c.flag && c.face, 'house-opening pull plays the banner cinematic: ' + c.title);
  if (process.env.V224) await page.screenshot({ path: path.join(process.env.V224, 'pull_opens_house.png') });
  await shot('pull_open');
  A(await ev(() => { var i = DS.cineInfo && DS.cineInfo(); return !!(i && i.hold); }), 'the house-opening cinematic waits for a tap (2.2.5)');
  await L.sleep(800); await page.mouse.click(195, 420); await L.sleep(400);      // 2.2.5: 뜬 뒤 0.7초는 누름을 받지 않는다
  A(await ev(() => !document.querySelector('.cine')), 'tap dismisses the cinematic');
  await ev(() => { DS.G.save.opt.cine = 'off'; });
  await L.closeAll(page);
  // 옛 저장: 시나리오로 합류한 가문은 그대로 · 남은 가문은 영웅관 · 깨진 hpity 는 0
  c = await ev(() => { var s = DS.G.save, raw = JSON.parse(JSON.stringify(s)); raw.hpity = 'x'; raw.ver = '2.2.3'; var f = DS.fixSave(raw); return { same: DS.charList(f).length === DS.charList(s).length, hp: f.hpity, shut: DS.closedCls(f).length }; });
  A(c.same && c.hp === 0, 'old save keeps every joined house (hpity sanitized to ' + c.hp + ', closed ' + c.shut + ')');
  // ⑥ 싸움에서 가주가 쓰러진다: 막사에 같은 병과가 있으면 싸움 뒤 그이가 잇는다 / 없으면 빈 가문 (레벨·단도 잃는다)
  await ev(() => { var s = DS.G.save; DS.charList(s).forEach(function (ch) { if (ch.cls === 'cle' || ch.cls === 'arc') DS.sbOf(s, ch.id).forEach(function (m) { DS.loseMerc(s, m.id); }); }); var m = DS.addMerc(s, DS.heroType('arc'), 3, 0); m.o = 0; m.sb = 1; m.nc = 'arc'; DS.sortieSet(s, DS.charList(s).filter(ch => ch.cls === 'cle' || ch.cls === 'arc').map(ch => ch.id));
    window.__hl = m.L = Math.max.apply(null, DS.sortieCands(s).filter(ch => !DS.sortieOn(s, ch.id)).map(ch => DS.pL(DS.bearer(s, ch, 1))).concat([25])); DS.mercTidy(s); DS.rebuildParty();      // 2.6.1: 이을 사람은 쉬는 가주만큼 센 사람 (한참 처지면 자리를 내준다 — 아래 ⑥-2)
    var f0 = DS.sortieNewsText; window.__sn = []; DS.sortieNewsText = function (sv) { var t = f0(sv); if (t) window.__sn.push(t); return t; }; });      // 2.2.8: 나간 두 가주가 쓰러진다 · 저절로 채운 소식을 적어 둔다
  await ev(() => { DS.G.quiet = true; DS.startScenario(DS.scn(9)); }); await L.sleep(800);
  c = await ev(() => {
    var s = DS.G.save, sim = DS.G.sim, out = {};
    var arc = DS.charList(s).filter(ch => ch.cls === 'arc')[0], cle = DS.charList(s).filter(ch => ch.cls === 'cle')[0];
    out.arcB = DS.bearer(s, arc).id; out.arcSb = DS.sbOf(s, arc.id).length; out.cleSb = DS.sbOf(s, cle.id).length;
    out.arc = arc.id; out.cle = cle.id; out.chips0 = Object.keys(DS.G.chipEls);
    sim.kill(sim.byId['c' + arc.id]); sim.kill(sim.byId['c' + cle.id]);
    return out;
  });
  const c0chips = c;
  await L.sleep(1500);
  await ev(() => { DS.G.sim.win(); }); await L.sleep(500);
  await L.settle(page, 30000); await L.sleep(2500);
  c = await ev((o) => { var s = DS.G.save, arc = s.chars[o.arc], cle = s.chars[o.cle], b = DS.bearer(s, arc); return { hl: window.__hl, arcB: b ? b.id : 0, was: o.arcB, arcL: arc.L, bL: b ? b.L : 0, cleVac: DS.vacant(s, cle), cleL: cle.L, cleFight: s.party.indexOf(cle.id) >= 0, units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead && u.ch === cle.id && u.role === 'cmd').length, fallen: (s.fallen || []).length }; }, c);
  A(c.arcB && c.arcB !== c.was && c.arcL === c.bL && c.bL === c.hl, '가주 died in battle → same-class 막사 person took the seat at own level (L ' + c.bL + ')');
  {      // 2.2.8: 나간 가주가 쓰러지면 쉬는 가주 가운데 가장 센 이로 저절로 채운다 (2.6.1: 뒤를 이은 사람이 섰으면 그 가문은 그대로) · 알린다 · 칩은 맹주가 맨 앞, 그다음 격자 차례
    const k = await ev((o) => { var s = DS.G.save, top = [o.arc, DS.sortieRank(s).filter(ch => ch.id !== o.arc)[0].id].sort(), so = s.sortie.map(e => e.h).sort();      // 2.6.1: 뒤를 이은 가문(궁병)은 출전에 남고, 빈 가문(승려)의 자리만 가장 센 이가 채운다
      return { chips: Object.keys(DS.G.chipEls), party: s.party.slice(), hero: s.hero, top: top, so: so, sn: window.__sn.join(' / '), units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead && u.role === 'cmd').map(u => u.ch).sort() }; }, c0chips);
    A(k.chips0 !== k.chips && k.chips.length === 3 && k.chips[0] === 'c' + k.hero && k.chips.join() === k.party.map(id => 'c' + id).join(), 'chip order after auto-fill: 맹주 first, then grid order (' + k.chips.join(' ') + ')');
    A(JSON.stringify(k.so) === JSON.stringify(k.top) && k.party.indexOf(c0chips.cle) < 0, 'both sortie 가주 fell → the house an heir took over stays out (2.6.1), the vacant one is replaced by the strongest resting 가주 (' + k.so.join(',') + ')');
    A(/대신/.test(k.sn) && (k.sn.match(/출전/g) || []).length >= 2, 'the player is told who stepped in: 「' + k.sn + '」');
    A(k.units.length === 3 && k.units.join() === k.party.slice().sort().join(), 'the field units are the new three (' + k.units.join(',') + ')');
    // ⑥-2 (2.6.1): 뒤를 이은 가주가 쉬는 가주보다 DS.SORTIE_GAP 레벨 넘게 처지면 자리를 내주고, 그 안쪽이면 남는다 (저장을 베껴서 본다)
    const w = await ev((o) => {
      function run(d) { var a = JSON.parse(JSON.stringify(DS.G.save)), arc = a.chars[o.arc], b = DS.bearer(a, arc, 1), top = Math.max.apply(null, DS.sortieCands(a).filter(ch => !DS.sortieOn(a, ch.id)).map(ch => DS.pL(DS.bearer(a, ch, 1))));
        a.sortie.forEach(e => { if (e.h === arc.id) { e.m = -1; e.n = '옛 가주'; } }); b.L = arc.L = Math.max(1, top - d); delete a.sortieNews;
        var so = DS.sortieFix(a); return { on: so.indexOf(arc.id) >= 0, n: so.length, news: DS.sortieNewsText(a), top: top, L: b.L }; }
      return { hold: !!(DS.sortieHold && DS.sortieHold()), gap: DS.SORTIE_GAP, weak: run(DS.SORTIE_GAP), near: run(DS.SORTIE_GAP - 1) }; }, c0chips);
    A(!w.hold && w.gap > 0 && !w.weak.on && w.weak.n === 2 && /옛 가주 대신 .+ 출전/.test(w.weak.news), 'an heir ' + w.gap + ' levels below the best resting 가주 gives up the seat and the player is told (L' + w.weak.L + ' vs L' + w.weak.top + ': 「' + w.weak.news + '」)');
    A(w.near.on && w.near.n === 2, 'an heir within ' + (w.gap - 1) + ' levels keeps the seat (L' + w.near.L + ' vs L' + w.near.top + ')');
  }
  A(c.cleVac && !c.cleFight && c.units === 0 && c.cleL === 1, '가주 died with no same-class 막사 person → vacant (L 1), not fighting');
  await ev(() => DS.openMenu('party')); await L.sleep(500); await shot('party_vacant');
  A((await L.badText(page, '.ov')).length === 0, '부대 tab has no NaN/undefined');
  // ⑦ 빈 가문에 맹주의 어른 아이를 보낸다 (가문 창)
  c = await ev(() => { var s = DS.G.save, cle = DS.charList(s).filter(ch => ch.cls === 'cle')[0]; DS.ui.closeAll(); if (!DS.G.zone.town) DS.enterZone('haemil'); DS.openMenu('party'); return cle.id; });      // 2.2.2: 들판 무리가 커서 돌아온 들판에서 곧 싸움이 붙으면 단추가 잠긴다 — 마을에서
  await page.click('.hgh[data-ch="' + c + '"]'); await L.sleep(500); await shot('house_vacant');
  A((await L.badText(page, '.ov')).length === 0, 'house sheet (vacant) has no NaN/undefined');
  const kidBtn = await page.$('.ov [data-bn="pick"]');
  A(!!kidBtn, 'vacant house shows 「아이 보내기」');
  const kidL = await ev(() => { var s = DS.G.save, k = DS.mercsOf(s, s.hero)[0]; return k ? k.L : 0; });
  await kidBtn.click(); await L.sleep(500); await shot('kid_pick');
  await page.click('.ov [data-bnto]'); await L.sleep(800);
  c = await ev((id) => { var s = DS.G.save, b = DS.bearer(s, s.chars[id]); DS.pSync(s); return { b: b ? b.n : '', nc: b && b.nc, kin: DS.mercsOf(s, s.hero).length, kid: !!(b && DS.kidOf(s, b)), fight: DS.sortieCands(s).indexOf(s.chars[id]) >= 0, bL: b ? b.L : 0, hL: s.chars[id].L }; }, c);
  A(c.b && c.kid && c.nc === 'cle' && c.kin === 0 && c.fight, 'adult kid sent to vacant house as 가주 (takes class ' + c.nc + '), the house can go out again');
  A(c.bL === kidL && c.hL === kidL, 'sent kid keeps exactly their own level, no boost (L ' + kidL + ')');
  await L.closeAll(page);
  await page.evaluate(() => { var o = document.querySelector('.ov'); if (o) DS.ui.closeAll(); });
  // ⑧ 합일 (2.2.9): 서로 다른 세 가문의 가주 셋 — 대표(맹주가 들면 맹주 가문)만 8단, 나머지 둘은 흡수 · 두 가문은 잠든다
  c = await ev(() => {
    var s = DS.G.save; s.crest = true;
    var hs = DS.charList(s).filter(ch => ch.id !== s.hero && DS.bearer(s, ch)).slice(0, 2);
    var who = [DS.heroPs(s)].concat(hs.map(ch => DS.bearer(s, ch)));
    var sbm = DS.sbOf(s, hs[0].id)[0];
    who.forEach(function (w) { w.L = 70; w.exp = 0; }); if (sbm) { sbm.L = 70; } DS.pSync(s);
    var sbOk = !sbm || DS.fuseOk(s, [DS.pKey(s, who[0]), DS.pKey(s, who[1]), DS.pKey(s, sbm)]).ok === false;
    var n0 = DS.charList(s).length, keys = who.map(function (w) { return DS.pKey(s, w); }), lockOk = DS.fuseOk(s, keys, { rep: hs[0].id }).ok === false, r = DS.fuse(s, keys);
    var hp = DS.heroPs(s); if (!r) return { ok: false, why: DS.fuseOk(s, keys).why, L: who.map(function (w) { return DS.pL(w); }).join(',') };
    return { ok: !!r && lockOk, sbOk: sbOk, heroRep: DS.lastFuse.rep === s.hero, L: DS.pL(hp), fz: !!hp.fz, gone: DS.lastFuse.gone.length, n: DS.charList(s).length, n0: n0, shut: DS.fzShutList(s).length, hx: DS.lastFuse.hx };
  });
  A(c.ok && c.sbOk && c.heroRep && c.L === 71 && c.fz && c.gone === 2 && c.n === c.n0 - 2 && c.shut === 2 && c.hx === 1000, '합일: 가주 only (막사 refused), 맹주 in → 맹주 house is the representative, rises to 8단, the other two absorbed and their houses sleep, rep house +1000 ' + (c.why ? JSON.stringify(c) : ''));
  // ⑨ 연무장 · 무술대회
  await ev(() => { DS.ui.closeAll(); DS.rebuildParty(); }); await L.sleep(300);
  c = await ev(() => {
    var s = DS.G.save, ro = DS.arenaRoster(s), out = { n: ro.length, sb: ro.filter(r => /막사/.test(r.place)).length, kin: ro.filter(r => /가문원/.test(r.place)).length };
    var D = DS.tourneyBout(DS.arenaSpec(s, ro[0].key), DS.arenaSpec(s, ro[1].key), { seed: 5 }); out.duel = !!(D && D.done && D.win);
    var T = DS.tourneyNew(ro.slice(0, 8).map(r => r.key)), M, g = 0; while (T && (M = DS.tourneyNext(T)) && g++ < 20) { var d = DS.tourneyBout(DS.arenaSpec(s, M.a), DS.arenaSpec(s, M.b), { seed: g }); DS.tourneyWin(T, M, d.win === 'A' || d.win === d.A.id || d.win === 'arA' ? M.a : M.b); }
    out.champ = !!(T && T.done && T.champ);
    var ov = DS.arenaOpen(); out.open = !!ov; return out;
  });
  await L.sleep(600); await shot('arena');
  A(c.n > 8 && c.duel && c.champ && c.open, 'arena duel + tournament run (roster ' + c.n + ', standby ' + c.sb + ', kin ' + c.kin + ')');
  await ev(() => { DS.arenaClose(); DS.ui.closeAll(); }); await L.sleep(400);
  // ⑨-2 맹주의 뒤 (2.2.0): 저절로(봇·화면 없음)는 어른 핏줄 → 막사의 같은 병과(등급 → 레벨, 제 레벨 그대로) → 대가 끊김
  c = await ev(() => {
    var s = DS.fixSave(JSON.parse(JSON.stringify(DS.G.save))), h = s.chars[s.hero], P = s.lin.P;      // 사본에서 (화면 판은 그대로)
    s.mercs.slice().forEach(function (m) { if (DS.kidOf(s, m) || (DS.isSb(m) && DS.sbFits(h, m))) DS.loseMerc(s, m.id); });      // 2.2.4: 앞서 영웅관에서 뽑힌 같은 병과(병과 · 등급 무작위 — 전설이면 「best」를 앞질렀다)도 막사에서 뺀다
    for (var k in P) if (P[k].st === 'young') P[k].st = 'gone';
    DS.linTidy(s); DS.mercTidy(s);
    function sbP(type, g, L, nc) { var m = DS.addMerc(s, type, g, 0); m.sb = 1; m.L = L; m.exp = 0; m.nc = nc; return m; }
    var lo = sbP('m_sword', 2, 40, h.cls), best = sbP('m_sword', 4, 20, h.cls); sbP('m_sister', 5, 60, 'cle'); DS.mercTidy(s);
    var gen0 = P[h.pid].gen, hid = s.hero;
    h.down = true; DS.linSettle(s, '시험');
    var pick = DS.linSbHeir(s, hid), ended = DS.linEnded(s, hid), ev = DS.linAutoAll(s), h2 = s.chars[s.hero], p2 = s.lin.P[h2.pid];
    return { pick: pick && pick.mid === best.id, ended: ended, same: s.hero === hid, L: h2.ps.L, g: h2.ps.g, gen: p2.gen === gen0 + 1, txt: ev.map(function (e) { return e.ev ? DS.linEvText(s, e.ev) : ''; }).join(' / '), gone: !s.mercs.some(function (m) { return m.id === best.id; }) };
  });
  A(c.pick && !c.ended && c.same && c.gone && c.L === 20 && c.g === 4 && c.gen && /막사에서 나와/.test(c.txt), 'auto order: no adult blood heir → best same-class 막사 person (grade first) becomes 맹주 at own level/grade, generation +1 (' + c.txt + ')' + (c.pick && !c.ended && c.same && c.gone && c.L === 20 && c.g === 4 && c.gen ? '' : ' ' + JSON.stringify(c)));
  // ⑨-3 화면: 맹주가 쓰러지면 고른다 — 자식 · 막사(같은 병과) · 다른 가문. 고르기 전에 저장·다시 불러와도 그 창이 돌아온다
  await ev(() => {
    var s = DS.G.save, h = s.chars[s.hero], P = s.lin.P, hp = P[h.pid];
    s.mercs.slice().forEach(function (m) { if (DS.kidOf(s, m) || (DS.isSb(m) && DS.sbFits(h, m))) DS.loseMerc(s, m.id); });      // 앞서 뽑힌 같은 병과 영웅도 막사에서 뺀다 (모집 병과는 무작위)
    for (var k in P) if (P[k].st === 'young') P[k].st = 'gone';
    DS.linTidy(s); DS.mercTidy(s);
    window.__mkKid = function (L, nm) { var s = DS.G.save, h = s.chars[s.hero], P = s.lin.P, hp = P[h.pid]; var m = DS.addMerc(s, 'm_sword', 3, s.hero); m.kn = 1; m.L = L; m.exp = 0; m.n = nm; var p = DS.linMkP(s, { k: 'm', sn: s.lin.sur, n: nm, sx: 'm', gen: hp.gen + 1, pa: [hp.id].concat(hp.sp ? [hp.sp] : []), type: m.type, g: 3, m: m.id, gv: 1, hb: 1 }); m.pid = p.id; return m; };
    var k1 = __mkKid(25, '김큰별'), k2 = __mkKid(15, '김은별');
    function sbP(type, g, L, nc, n) { var m = DS.addMerc(s, type, g, 0); m.sb = 1; m.L = L; m.exp = 0; m.nc = nc; m.n = n; return m; }
    var sa = sbP('m_sword', 4, 20, h.cls, '김바위'), sbb = sbP('m_sword', 2, 33, h.cls, '김자갈'); sbP('m_sister', 5, 60, 'cle', '김구름');
    DS.mercTidy(s); DS.rebuildParty();
    window.__X = { hid: s.hero, k1: k1.id, k2: k2.id, sa: sa.id, sbb: sbb.id };
    h.down = true; var evs = DS.linSettle(s, '시험'); DS.ui.persist();
    DS.openLineageRite(evs, function () { window.__riteDone = 1; });
  });
  await L.sleep(600);
  await page.click('.ov.rite [data-lgstep="pick"]'); await L.sleep(500);
  const RV = '/tmp/claude-0/-home-user-tenbanners/dc85b0d9-560a-55db-8b63-0b47e1ee10f9/scratchpad/review';
  await shot('heir_pick'); try { fs.mkdirSync(RV, { recursive: true }); await page.screenshot({ path: RV + '/heir_pick_390.png' }); } catch (e) {}
  c = await ev(() => {
    var box = document.querySelector('.ov.rite .lgrite'), hd = Array.from(box.querySelectorAll('h5.lghd')).map(function (e) { return e.textContent.replace(/\s*\d+$/, ''); });
    var rows = Array.from(box.querySelectorAll('.lgcb.lgh')), bad = rows.filter(function (r) { var rr = r.getBoundingClientRect(); return Array.from(r.children).some(function (k) { var b = k.getBoundingClientRect(); return b.right > rr.right + 1 || b.left < rr.left - 1; }); }).length;
    return { title: (box.querySelector('h2') || {}).textContent, hd: hd, n1: box.querySelectorAll('.k-o1').length, n2: box.querySelectorAll('.k-o2').length, n3: box.querySelectorAll('.k-o3').length, bad: bad, sw: document.documentElement.scrollWidth, say: (box.querySelector('.k-o3 .lgsay') || {}).textContent || '', bear: (function (s) { var dp = s.lin.P[s.chars[s.hero].vac.pid], sp = dp.sp || dp.lsp; return DS.charList(s).filter(function (ch) { var b = ch.id !== s.hero && DS.bearer(s, ch, 1); return b && !(sp && b.pid === sp); }).length; })(DS.G.save) };      // 고인의 배우자는 뒤를 잇지 않는다
  });
  A(/누가 잇는가/.test(c.title) && c.hd.join(',') === '자식,막사,다른 가문', 'heir choice modal: title and three sections (' + c.hd.join(' / ') + ')');
  A(c.n1 === 2 && c.n2 === 2 && c.n3 === c.bear && c.n3 > 0, 'one row per adult blood heir (2), per same-class 막사 person (2, other class excluded), per other house 가주 (' + [c.n1, c.n2, c.n3, c.bear].join('/') + ')');
  A(!c.bad && c.sw <= 390 && /옛 맹주 가문의 가족은 막사로 간다/.test(c.say), 'choice rows fit 390px; option 3 says the old house family goes to the 막사');
  A((await L.badText(page, '.ov')).length === 0, 'heir choice modal has no NaN/undefined');
  // 고르기 전에 다시 불러온다 → 맹주 자리는 빈 채로, 창이 다시 뜬다 (안전망이 먼저 채우지 않는다)
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 });
  await page.click('#btnCont'); await L.sleep(2600);
  c = await ev(() => { var s = DS.G.save, h = s.chars[s.hero]; return { vac: !!h.vac, rite: !!document.querySelector('.ov.rite') }; });
  A(c.vac && c.rite, 'pending choice survives a reload: 맹주 seat still empty, the choice comes back');
  await ev(() => { window.__X = window.__X || {}; });
  const X = await ev(() => { var s = DS.G.save, f = function (n, kin) { var m = s.mercs.filter(function (x) { return x.n === n && (kin ? !!DS.kidOf(s, x) : DS.isSb(x)); })[0]; return m ? m.id : 0; }; return { hid: s.hero, k1: f('김큰별', 1), k2: f('김은별', 1), sa: f('김바위'), sbb: f('김자갈') }; });
  async function choose(sel) {
    if (!(await page.$('.ov.rite [data-lgheir]'))) { await page.click('.ov.rite [data-lgstep="pick"]').catch(() => {}); await L.sleep(400); }
    await page.click(sel); await L.sleep(1100); await page.click('#yesHeir'); await L.sleep(500);
    for (let i = 0; i < 30 && (await page.$('.ov.story, .ov.rite')); i++) { await L.skipStory(page, 3); await L.sleep(250); }
    await L.closeAll(page);
  }
  // ① 자식
  await choose('.ov.rite .lgcb.k-o1[data-lgheir^="' + X.k1 + ':"]');
  c = await ev((X) => { var s = DS.G.save, h = s.chars[s.hero], p = s.lin.P[h.pid]; return { same: s.hero === X.hid, vac: !!h.vac, kid: p && p.n === '김큰별', L: h.ps.L, gone: !s.mercs.some(function (m) { return m.id === X.k1; }) }; }, X);
  A(c.same && !c.vac && c.kid && c.gone && c.L >= 25, 'option 1: the chosen adult child becomes 맹주 (L ' + c.L + ')');
  // ② 막사의 같은 병과 (자식이 있어도 고를 수 있다)
  await ev(() => { var s = DS.G.save; s.chars[s.hero].down = true; var evs = DS.linSettle(s, '시험'); DS.openLineageRite(evs, function () {}); }); await L.sleep(500);
  await choose('.ov.rite .lgcb.k-o2[data-lgheir^="' + X.sa + ':"]');
  c = await ev((X) => { var s = DS.G.save, h = s.chars[s.hero]; return { same: s.hero === X.hid, vac: !!h.vac, L: h.ps.L, g: h.ps.g, hL: h.L, gone: !s.mercs.some(function (m) { return m.id === X.sa; }) }; }, X);
  A(c.same && !c.vac && c.gone && c.L === 20 && c.g === 4 && c.hL === 20, 'option 2: the chosen same-class 막사 person becomes 맹주 at own level and grade (L ' + c.L + ')');
  // ③ 다른 가문의 가주 — 맹주 자리가 그 가문으로, 옛 맹주 가문은 어른 핏줄(작은별)이 잇는다
  await ev(() => { var s = DS.G.save; s.chars[s.hero].down = true; var evs = DS.linSettle(s, '시험'); DS.openLineageRite(evs, function () {}); }); await L.sleep(500);
  if (!(await page.$('.ov.rite [data-lgheir]'))) { await page.click('.ov.rite [data-lgstep="pick"]').catch(() => {}); await L.sleep(400); }
  const tgt = await ev(() => { var s = DS.G.save, rs = Array.from(document.querySelectorAll('.ov.rite .lgcb.k-o3')), mid = +rs[rs.length - 1].dataset.lgheir.split(':')[0], m = s.mercs.filter(function (x) { return x.id === mid; })[0], ch = s.chars[m.o]; return { id: ch.id, mid: mid, hx: ch.hx || 0, w: ch.w, L: ch.L }; });
  await page.click('.ov.rite .lgcb.k-o3[data-lgheir^="' + tgt.mid + ':"]'); await L.sleep(600);
  await shot('heir_confirm_move'); try { await page.screenshot({ path: RV + '/heir_confirm_move_390.png' }); } catch (e) {}
  const conf = await ev(() => (document.querySelector('.ov.rite .lgafter') || {}).textContent || '');
  await L.sleep(500); await page.click('#yesHeir'); await L.sleep(500);
  for (let i = 0; i < 30 && (await page.$('.ov.story, .ov.rite')); i++) { await L.skipStory(page, 3); await L.sleep(250); }
  await L.closeAll(page);
  c = await ev((a) => {
    var X = a[0], T = a[1], s = DS.G.save, old = s.chars[X.hid], nb = DS.bearer(s, old, 1), h = s.chars[s.hero];
    return { moved: s.hero === T.id, ps: !!(h.ps && !h.vac), hx: (h.hx || 0) === T.hx, w: h.w === T.w, oldBear: nb && nb.id === X.k2, oldL: old.L, nc: nb && nb.nc === DS.houseCls(old), oldHero: !old.ps && !old.vac, party: DS.sortieCands(s).indexOf(old) >= 0 && DS.partyIds(s).indexOf(s.hero) === 0 && DS.partyIds(s).length === Math.min(3, 1 + DS.sortieCands(s).length), kinOk: DS.mercsOf(s, old.id).length === 0, units: DS.G.sim.units.filter(function (u) { return u.side === 'ally' && !u.dead; }).length, specs: DS.partySpecs(s).length, sel: !!DS.G.sim.byId['c' + s.hero] };
  }, [X, tgt]);
  A(/보통 가문이 된다/.test(conf) && /김은별/.test(conf), 'option 3 confirm tells what happens to the old 맹주 house (' + conf.replace(/\s+/g, ' ').slice(0, 90) + ')');
  A(c.moved && c.ps && c.hx && c.w && c.oldHero, 'option 3: s.hero moves to that house; it keeps its gear and 공훈; the old house holds no 맹주 data');
  A(c.oldBear && c.oldL === 15 && c.nc && c.party && c.kinOk && c.units === c.specs && c.sel, 'option 3: old 맹주 house → its adult blood kin is 가주 at own level (L ' + c.oldL + '), takes the house class, can go out; the new 맹주 leads three');
  {      // 2.2.3: 맹주가 바뀌면 칩 줄의 맨 앞은 새 맹주, 나머지는 부대 탭 격자 차례 (DS.houseOrd)
    await ev(() => { DS.ui.closeAll(); }); await L.sleep(300);
    const o = await ev(() => { var s = DS.G.save, ks = Object.keys(DS.G.chipEls), want = DS.houseSort(s, DS.partyIds(s).filter(function (id) { return id !== s.hero; }).map(function (id) { return s.chars[id]; })).map(function (ch) { return 'c' + ch.id; }); return { ks: ks, hero: 'c' + s.hero, rest: ks.slice(1).join(' ') === want.join(' '), sp: DS.partySpecs(s).map(function (u) { return u.role; }).join(','), u0: DS.G.sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd'; })[0].id }; });
    A(o.ks[0] === o.hero && o.rest && o.u0 === o.hero, 'chip order after option 3: new 맹주 first, then the 부대 grid order (' + o.ks.join(' ') + ')');
    A(/^cmd(,cmd)*(,merc)*$/.test(o.sp), 'unit order: 맹주, 가주, then kin (' + o.sp + ')');
    if (process.env.V223) { try { fs.mkdirSync(process.env.V223, { recursive: true }); await page.screenshot({ path: path.join(process.env.V223, 'chips_after_lord_change.png') }); } catch (e) {} }
  }
  // 2.2.1 ③ 옛 맹주의 가족: 어른 핏줄 셋 + 막사에서 온 배우자(가문원) + 미성년 하나 → 다른 가문의 가주를 고르면 새 가주 하나 말고 모두 막사로 (옛 가문의 병과 · 제 레벨)
  const INV = fs.readFileSync(path.join(__dirname, 'inv.js'), 'utf8');
  const invIn = () => ev((src) => { var module = {}; (new Function('module', src))(module); return module.exports(DS, DS.G.save, true); }, INV);
  await L.closeAll(page);
  const F = await ev(() => {
    var s = DS.G.save, h = s.chars[s.hero], P = s.lin.P, hp = P[h.pid];
    var sp = DS.addMerc(s, DS.heroType(DS.charList(s).filter(function (c) { return c.cls !== h.cls && !DS.CLASSES[c.cls].master; })[0].cls), 3, 0); sp.sb = 1; DS.sbNc(s, sp, null); sp.L = 22; sp.n = '이슬'; sp.sx = h.sx === 'm' ? 'f' : 'm'; DS.mercTidy(s);
    if (hp.sp) { var q = P[hp.sp]; hp.sp = 0; if (q) q.sp = 0; }
    var w = DS.linWed(s, { c: s.hero }, { m: sp.id }, { anywhere: true }); hp = P[h.pid];
    function mk(L, nm, g) { var m = DS.addMerc(s, DS.heroType(h.cls), g, s.hero); m.kn = 1; m.L = L; m.exp = 0; m.n = nm; var p = DS.linMkP(s, { k: 'm', sn: s.lin.sur, n: nm, sx: 'm', gen: hp.gen + 1, pa: [hp.id, sp.pid], type: m.type, g: g, m: m.id, gv: 1, hb: 1 }); m.pid = p.id; return m; }
    var a = mk(31, '해별', 3), b = mk(24, '김달별', 4), c = mk(17, '김샛별', 2);
    var y = DS.ageYoung(s, hp, P[sp.pid], DS.heroType(h.cls), 3, Math.random);
    var yp = DS.linMkP(s, { k: 'm', sn: s.lin.sur, n: '김아기', sx: 'f', gen: hp.gen + 1, pa: [hp.id, sp.pid], type: DS.heroType(h.cls), g: 3, m: 0, gv: 1, hb: 1 }); yp.st = 'young'; y.ya.n = '김아기'; yp.ya = y.ya; yp.by = y.by; yp.ls = 70;
    DS.mercTidy(s); DS.rebuildParty();
    var kin = DS.mercsOf(s, s.hero).map(function (m) { return m.id; });
    var r = { wed: !!w, hid: s.hero, cls: DS.houseCls(h), a: a.id, b: b.id, c: c.id, sp: sp.id, yp: yp.id, kin: kin.length, L: {} };
    [a, b, c, sp].forEach(function (m) { r.L[m.id] = [DS.pL(m), m.g]; });
    h.down = true; var evs = DS.linSettle(s, '시험'); DS.ui.persist();
    DS.openLineageRite(evs, function () {});
    return r;
  });
  A(F.wed && F.kin === 4, 'old-house family set up: 3 adult blood kin + spouse from the 막사 fight as 가문원 (' + F.kin + '), one minor');
  await L.sleep(500);
  if (!(await page.$('.ov.rite [data-lgheir]'))) { await page.click('.ov.rite [data-lgstep="pick"]').catch(() => {}); await L.sleep(400); }
  const t3 = await ev(() => { var rs = Array.from(document.querySelectorAll('.ov.rite .lgcb.k-o3')); return rs.length ? rs[0].dataset.lgheir : ''; });
  A(!!t3, 'option 3 row offered');
  await page.click('.ov.rite .lgcb.k-o3[data-lgheir="' + t3 + '"]'); await L.sleep(600);
  const conf3 = await ev(() => (document.querySelector('.ov.rite .lgafter') || {}).textContent || '');
  A(/해별/.test(conf3) && /의 남은 가족 3명은 그 가문의 병과로 막사에 간다/.test(conf3) && /아이 1명은 자라면 막사로 간다/.test(conf3), 'option 3 confirm says the family goes to the 막사 (' + conf3.replace(/\s+/g, ' ').slice(0, 140) + ')');
  await L.sleep(500); await page.click('#yesHeir'); await L.sleep(500);
  for (let i = 0; i < 30 && (await page.$('.ov.story, .ov.rite')); i++) { await L.skipStory(page, 3); await L.sleep(250); }
  await L.closeAll(page);
  const famChk = () => ev((F) => {
    var s = DS.G.save, P = s.lin.P, old = s.chars[F.hid], nb = DS.bearer(s, old, 1), by = function (id) { return s.mercs.filter(function (m) { return m.id === id; })[0] || null; };
    var sbOk = [F.b, F.c, F.sp].map(function (id) { var m = by(id), p = m && P[m.pid]; return !!(m && DS.isSb(m) && m.sb && m.nc === F.cls && !m.kn && DS.pL(m) === F.L[id][0] && m.g === F.L[id][1] && p && p.hx === F.hid && !DS.lineOf(s, m)); });
    var ym = s.mercs.filter(function (m) { return m.pid === F.yp; })[0] || null, yp = P[F.yp];
    return { moved: s.hero !== F.hid, bear: nb && nb.id === F.a && nb.nc === F.cls, sbOk: sbOk, kin: DS.mercsOf(s, s.hero).length, yHx: yp && yp.hx === F.hid, ySt: yp && yp.st, ym: ym ? { o: ym.o, sb: ym.sb, nc: ym.nc, kn: !!ym.kn } : null,
      blood: DS.linHeirs(s, s.hero).filter(function (h) { return h.blood; }).length, sbFor: DS.sbOf(s, F.hid).map(function (m) { return m.id; }), units: DS.G.sim.units.filter(function (u) { return u.side === 'ally' && !u.dead; }).length, specs: DS.partySpecs(s).length };
  }, F);
  c = await famChk();
  A(c.moved && c.bear, 'option 3 with family: the best adult blood kin (해별) is the old house 가주 with its class');
  A(c.sbOk.every(Boolean) && c.kin === 0, 'option 3 with family: the other adults and the spouse are in the 막사 with the old class, own level and grade, marked P.hx (' + c.sbOk.join('/') + ', kin ' + c.kin + ')');
  A(c.sbFor.length >= 3 && c.blood === 0 && c.yHx && c.ySt === 'young' && c.units === c.specs, 'they wait for that house (same class), are not blood heirs of the new 맹주, the minor is marked (' + c.sbFor.length + ' waiting)');
  A((await invIn()).length === 0, 'inv.js passes after option 3');
  // 미성년이 자란다 → 막사로 (가문원이 아니다)
  c = await ev((F) => { var s = DS.G.save, P = s.lin.P, yp = P[F.yp]; yp.by = (s.cal.t || 0) - 15 * DS.AGE.year - 1; var e = DS.ageCheck(s, '시험').filter(function (x) { return x.t === 'adult'; }); DS.mercTidy(s); DS.rebuildParty(); DS.ui.persist(); return { n: e.length, sb: e.map(function (x) { return x.sb; }), txt: e.map(function (x) { return DS.linEvText(s, x.ev); }).join(' / ') }; }, F);
  A(c.n === 1 && c.sb[0] === 1 && /막사에 들었다/.test(c.txt), 'the old-house minor comes of age into the 막사 (' + c.txt + ')');
  c = await famChk();
  A(c.ym && c.ym.o === 0 && c.ym.sb === 1 && c.ym.nc === F.cls && !c.ym.kn && c.kin === 0 && c.ySt === 'live' && c.yHx, 'grown minor: 막사, old class, not 가문원 (' + JSON.stringify(c.ym) + ')');
  A((await invIn()).length === 0, 'inv.js passes after the minor comes of age');
  // 저장하고 다시 불러온다 → 그대로 (부팅 경로 · 클라우드도 같은 문자열을 Save.read 로 읽는다)
  const rawF = await ev(() => { DS.ui.persist(); return localStorage.getItem(DS.Save.KEY); });
  c = await ev((a) => { var r = DS.Save.read(a[0]), F = a[1], P = r.lin.P, hx = [F.b, F.c, F.sp].map(function (id) { var m = r.mercs.filter(function (x) { return x.id === id; })[0]; return !!(m && m.sb && !m.o && m.nc === F.cls && P[m.pid] && P[m.pid].hx === F.hid); }); return { hx: hx, y: P[F.yp] && P[F.yp].hx === F.hid, kin: DS.mercsOf(r, r.hero).length }; }, [rawF, F]);
  A(c.hx.every(Boolean) && c.y && c.kin === 0, 'Save.read of the stored string keeps the marker and 막사 places (cloud path)');
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 });
  await page.click('#btnCont'); await L.sleep(2600); await L.closeAll(page);
  c = await famChk();
  A(c.sbOk.every(Boolean) && c.ym && c.ym.sb === 1 && c.ym.nc === F.cls && c.kin === 0 && c.yHx && c.blood === 0, 'after reload: the old-house family is still in the 막사 with the marker');
  A((await invIn()).length === 0, 'inv.js passes after reload');
  // 막사 규칙 그대로: 손으로 바꿔 세우면 물러난 가주(해별)는 막사로 (가문원이 아니다) · 방출할 수 있다
  c = await ev((F) => { var s = DS.G.save, r = DS.hand(s, F.hid, F.b, { where: 'town' }), a = s.mercs.filter(function (m) { return m.id === F.a; })[0]; return { ok: r.ok, to: r.to, a: a && DS.isSb(a) && a.nc === F.cls, kin: DS.mercsOf(s, s.hero).length, fire: DS.isSb(s.mercs.filter(function (m) { return m.id === F.c; })[0]) }; }, F);
  A(c.ok && c.to === 'sb' && c.a && c.kin === 0 && c.fire, 'manual swap works (same class); the old 가주 goes back to the 막사, not 가문원; they are 막사 people (방출 allowed)');
  A((await invIn()).length === 0, 'inv.js passes after the swap');
  // ③ 옛 맹주 가문에 어른 핏줄이 없으면 막사의 같은 병과, 그도 없으면 빈 가문 (머리 없이)
  c = await ev(() => {
    function run(withSb) {
      var s = DS.fixSave(JSON.parse(JSON.stringify(DS.G.save))), h = s.chars[s.hero], oldId = s.hero;
      s.mercs.slice().forEach(function (m) { if (m.o === s.hero && !m.h) DS.loseMerc(s, m.id); if (!m.h && !m.o && DS.sbFits(h, m)) DS.loseMerc(s, m.id); });
      DS.linTidy(s); DS.mercTidy(s);
      var sbm = null; if (withSb) { sbm = DS.addMerc(s, DS.heroType(h.cls), 3, 0); sbm.sb = 1; sbm.nc = DS.houseCls(h); sbm.L = 27; DS.mercTidy(s); }
      h.down = true; DS.linSettle(s, '시험');
      var o3 = DS.linChoices(s, oldId).filter(function (c) { return c.opt === 3; })[0]; if (!o3) return { no: 1 };
      DS.linSucceed(s, oldId, o3, {}); DS.sbTick(s); DS.mercTidy(s); DS.pSync(s);
      var old = s.chars[oldId], b = DS.bearer(s, old, 1);
      return { moved: s.hero !== oldId, seat: withSb ? b === sbm && old.L === 27 : !b && old.L === 1 && DS.partyIds(s).indexOf(oldId) < 0 };
    }
    return { sb: run(true), vac: run(false) };
  });
  A(c.sb.moved && c.sb.seat, 'option 3 without blood kin: the same-class 막사 person takes the old 맹주 house at own level');
  A(c.vac.moved && c.vac.seat, 'option 3 with nobody: the old 맹주 house is vacant (L 1) and does not fight');
  await L.closeAll(page);
  // ⑩ 맹주가 쓰러졌는데 어른 핏줄도 막사의 같은 병과도 없다 (다른 병과만 막사에) · 다른 가문이 모두 비었다 → 대가 끊겨도 맹주 자리는 이어진다 (스무 해)
  c = await ev(() => {
    var s = DS.G.save, h = s.chars[s.hero];
    s.mercs.slice().forEach(function (m) { DS.loseMerc(s, m.id); });      // 가주·막사·가문원 모두 떠난다
    if (s.lin && s.lin.P) for (var k in s.lin.P) if (s.lin.P[k].st === 'young') s.lin.P[k].st = 'gone';
    DS.linTidy(s); DS.mercTidy(s);
    var oc = DS.charList(s).filter(function (ch) { return ch.id !== s.hero && ch.cls !== h.cls && !DS.CLASSES[ch.cls].master; })[0], om = DS.addMerc(s, DS.heroType(oc.cls), 5, 0); om.sb = 1; om.nc = oc.cls; om.L = 50; DS.mercTidy(s);      // 다른 병과 한 사람은 막사에 (맹주를 잇지 못한다)
    var allVac = DS.charList(s).every(function (ch) { return ch.id === s.hero || DS.vacant(s, ch); });
    h.down = true; var e = DS.linSettle(s, '시험'), heirs = DS.linHeirs(s, s.hero).filter(function (x) { return !x.young; });
    var ended = DS.linEnded(s, s.hero), r = DS.linAutoAll(s);
    DS.mercTidy(s); DS.rebuildParty();
    var h2 = s.chars[s.hero];
    return { allVac: allVac, heirs: heirs.map(x => x.kind), ended: ended, lapse: (r || []).some(x => x.t === 'lapse'), hero: !!(h2 && !h2.vac && h2.ps), fight: DS.partySpecs(s).length, units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).length };
  });
  A(c.allVac && c.ended && c.lapse && c.hero && c.fight >= 1 && c.units >= 1, 'no blood heir + only other-class 막사 + every house vacant → lapse fallback, 맹주 seat refilled, ' + c.fight + ' fighter(s)');
  await L.closeAll(page); await shot('after_lapse');
  // ⑪ 스무 해 창 (빈 가문이 있는 채로 한 대 넘기기)
  c = await ev(() => {
    var s = DS.G.save; for (var id = 1; id <= 32; id++) s.cleared[id] = 1;      // 2.13.0: 장은 모든 판을 다 끝낸 뒤에 열린다
    var st = DS.egStart(s); if (!st) return { st: false, why: (DS.egCanStart(s) || {}).why };
    var tk0 = s.tickets || 0, lines = [], y0 = DS.egYear;
    DS.egYear = function () { var r = y0.apply(this, arguments); if (r && r.lines) r.lines.forEach(function (l) { lines.push([].concat(l.t || l).join(' ')); }); return r; };
    var r; try { r = DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' }); } finally { DS.egYear = y0; }
    DS.mercTidy(s);
    return { st: true, years: r.years, gen: s.eg.gen, vac: DS.bnEmpty(s).length, pass: !!s.eg.pass, fight: DS.partySpecs(s).length, tk: (s.tickets || 0) - tk0, line: lines.filter(function (l) { return /모집권/.test(l); })[0] || '' };
  });
  A(c.st && c.years >= 20 && !c.pass && c.fight >= 1, '20-year generation pass with vacant houses (gen ' + c.gen + ', vacant ' + c.vac + ', fighters ' + c.fight + ')');
  A(c.tk === Math.min(3, c.vac) && c.tk > 0 && /빈 가문 \d+곳/.test(c.line), 'dawn of the next generation: ' + c.tk + ' recruit ticket(s) for vacant houses (max 3) — 「' + c.line + '」');
  // ⑬ 2.2.3 끝없는 갱도: 층의 세기는 유한하고 늘어난다 · 2.18.1 입구 창(1층부터) · 이어서 내려가기 · 한 판에 결과 창 하나 (경험치 판) · 다시 켜도 최고 층 · 옛 저장 옮김
  {
    const V = process.env.V223, vshot = async (n) => { if (V) { try { fs.mkdirSync(V, { recursive: true }); await page.screenshot({ path: path.join(V, n) }); } catch (e) {} } };
    const st = await ev(() => { var o = {}; [1, 50, 500].forEach(function (f) { var sc = DS.pit(f), b = DS.buildScenario(sc, 12, 'inf'), boss = b.units.filter(function (u) { return u.role === 'boss'; })[0], mob = b.units.filter(function (u) { return u.role !== 'boss'; })[0], r = DS.pitRec(f);
      o[f] = { L: sc.L, bhp: boss.hp, batk: boss.atk, bdef: boss.def, mhp: mob.hp, matk: mob.atk, exp: boss.exp, gold: DS.scnGold(sc), rec: r[0], txt: DS.recText(sc), n: b.units.length }; }); return o; });
    const fin = [1, 50, 500].every(f => ['bhp', 'batk', 'bdef', 'mhp', 'matk', 'exp', 'gold', 'rec'].every(k => Number.isFinite(st[f][k]) && st[f][k] > 0) && !/NaN|undefined|Infinity/.test(st[f].txt));
    const inc = ['bhp', 'batk', 'mhp', 'matk', 'exp', 'gold'].every(k => st[1][k] < st[50][k] && st[50][k] < st[500][k]);
    // 5.3.0 이후 30층 위로는 층마다 1.05배다. 같은 적 레벨인 두 밑바닥 층에서 증가율과 정수 안전 범위를 검사한다.
    const growth = (st[500].bhp / st[50].bhp) / Math.pow(1.05,450);
    A(fin && inc && Number.isSafeInteger(st[500].bhp) && growth > 0.8 && growth < 1.25, 'pit floors 1 / 50 / 500: finite and increasing (boss hp ' + st[1].bhp + ' / ' + st[50].bhp + ' / ' + st[500].bhp + ', atk ' + st[1].batk + ' / ' + st[50].batk + ' / ' + st[500].batk + ', ' + st[1].txt + ' / ' + st[500].txt + ')');
    const mg = await ev(() => { var a = { pit: 10, lootPit: 10 }, b = { pit: 4 }, c = {}; DS.pitFix(a); DS.pitFix(b); DS.pitFix(c); return [a.pitBest, a.pit, a.lootPit, b.pitBest, c.pitBest, c.pitCur, a.pitV]; });
    A(mg[0] === 20 && mg[1] === 21 && mg[2] === 27 && mg[3] === 4 && mg[4] === 0 && mg[5] === 1 && mg[6] === 2, 'old pit progress migrates by 5.3 strength and preserves loot floor (old 10 → best ' + mg[0] + ', old pit 4 → best ' + mg[3] + ', new save 0)');
    await L.newGame(page, { cls: 'inf', name: '갱도' }); await ev(() => { DS.G.save.opt.cine = 'off'; });
    await L.edit(page, function () { s.gold = 500000; for (var id = 1; id <= 15; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 9); for (var kk = 0; kk < 3; kk++) { var km = DS.addMerc(s, 'm_sword', 3, s.hero); km.kn = 1; km.L = 50; } DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 60; b.exp = 0; } }); s.visited.stone = true; DS.mercTidy(s); DS.pSync(s); });
    await ev(() => { DS.ui.closeAll(); DS.enterZone('stone'); }); await L.sleep(700); await L.closeAll(page);
    await ev(() => DS.openPit(null)); await L.sleep(500);
    let w = await ev(() => { var o = document.querySelector('.ov .pitw'), ov = o.closest('.ov'); return { pf: !!ov.querySelector('[data-pf], [data-pstep]'), go: !!ov.querySelector('#goPit'), rules: o.querySelectorAll('.pitrule li').length, rec: /권장/.test(o.textContent), one: /1층/.test(o.textContent), sw: document.documentElement.scrollWidth }; });
    A(!w.pf && w.go && w.rules === 5 && w.rec && w.one && w.sw <= 390, 'pit entry (new save): no floor picker, rules (' + w.rules + '), 권장, 「입장」');
    A((await L.badText(page, '.ov')).length === 0, 'pit entry has no NaN/undefined');
    // 2.18.1 입장 → 1층 → 이기면 결과 창 없이 다음 층이 이어진다
    const winPit = async (n) => { await ev(() => { DS.G.quiet = true; DS.G.sim.win(); }); let rs = false; for (let i = 0; i < 60; i++) { await L.sleep(200); await L.skipStory(page, 1); rs = rs || await ev(() => !!document.querySelector('.ov.res26')); if (await ev((n) => !!(DS.G.scn && DS.G.scn.pit === n + 1 && DS.G.sim && !DS.G.ending), n)) break; } await L.sleep(400); return rs; };
    await page.click('.ov #goPit'); await L.sleep(700); await L.skipStory(page, 5); await L.sleep(300);
    A(await ev(() => !!(DS.G.scn && DS.G.scn.pit === 1 && DS.G.pitRun)), '「입장」 enters floor 1');
    let rs = await winPit(1);
    w = await ev(() => { var s = DS.G.save; return { pit: DS.G.scn && DS.G.scn.pit, best: s.pitBest, cur: s.pitCur, ret: DS.G.ret && DS.G.ret.zone }; });
    A(!rs && w.pit === 2 && w.best === 1 && w.ret === 'stone', 'floor 1 won: no result window, floor 2 loads by itself (best ' + w.best + ', return spot ' + w.ret + ')');
    rs = await winPit(2);
    A(!rs && await ev(() => !!(DS.G.scn && DS.G.scn.pit === 3)), 'floor 2 won: floor 3 loads by itself');
    // 모두 쓰러진다 → 한 번만 결과 창
    await ev(() => { var sim = DS.G.sim; sim.units.filter(function (u) { return u.side === 'ally' && !u.dead; }).forEach(function (u) { sim.kill(u); }); });
    for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov.res26.pitro'))); i++) await L.sleep(200);
    w = await ev(() => { var o = document.querySelector('.ov.res26'); return { n: document.querySelectorAll('.ov .result').length, lose: !!document.querySelector('.ov .result.lose'), txt: o ? o.innerText.replace(/\s+/g, ' ') : '', xb: o ? o.querySelectorAll('.xb [data-v0]').length : 0 }; });
    A(w.n === 1 && !w.lose && /2층까지/.test(w.txt) && w.xb >= 5, 'pit wipe: one run result window (「2층까지」, ' + w.xb + ' exp bars)');
    await ev(() => DS.xbSkip()); await L.sleep(300); await vshot('pit_result.png'); await shot('pit_result');
    // 2.2.4 결과 창: 위(.rbody)만 스크롤 — 경험치 판 · 「다음」 줄 · 단추가 겹치지 않고 모두 화면 안 (스크롤하면 판 끝까지 보인다)
    const resGeo = (sel) => page.evaluate((sel) => { var o = document.querySelector(sel), b = o.querySelector('.rbody'), f = o.querySelector('.rfoot'), nl = f.querySelector('.nextl'), bt = [...f.querySelectorAll('.btn')], vh = innerHeight;
      var br = b.getBoundingClientRect(), fr = f.getBoundingClientRect(), nr = nl.getBoundingClientRect(), xs = [...b.querySelectorAll('.xb .hk, .xb .xk, .xb .xbs')];
      b.scrollTop = 1e6; var last = xs.length ? Math.max.apply(null, xs.map(function (e) { return e.getBoundingClientRect().bottom; })) : 0, bb = b.getBoundingClientRect().bottom;
      var ok = br.bottom <= fr.top + 0.5 && nr.top >= fr.top - 0.5 && bt.every(function (x) { var r = x.getBoundingClientRect(); return r.top >= nr.bottom - 0.5 && r.bottom <= vh && r.bottom <= fr.bottom + 0.5 && r.height >= 40; }) && fr.bottom <= vh && last <= bb + 0.5 && b.scrollHeight > b.clientHeight - 1;
      var cells = xs.length; b.scrollTop = 0; return { ok: ok, body: Math.round(br.bottom), foot: Math.round(fr.top), next: [Math.round(nr.top), Math.round(nr.bottom)], btn: bt.map(function (x) { var r = x.getBoundingClientRect(); return Math.round(r.top) + '-' + Math.round(r.bottom); }).join(','), last: Math.round(last), bb: Math.round(bb), vh: vh, cells: cells }; }, sel);
    let rg = await resGeo('.ov.res26');
    A(rg.ok && rg.cells >= 10, 'pit result at 390×844: board, 「다음」 line and buttons never overlap, all on screen, board scrolls to its end (' + JSON.stringify(rg) + ')');
    await page.setViewportSize({ width: 390, height: 667 }); await L.sleep(400);
    rg = await resGeo('.ov.res26');
    if (process.env.V224) { fs.mkdirSync(process.env.V224, { recursive: true }); await page.screenshot({ path: path.join(process.env.V224, 'pit_result_667.png') }); }
    A(rg.ok, 'pit result at 390×667: same (' + JSON.stringify(rg) + ')');
    await page.setViewportSize({ width: 390, height: 844 }); await L.sleep(400);
    if (process.env.V224) await page.screenshot({ path: path.join(process.env.V224, 'pit_result.png') });
    A((await L.badText(page, '.ov')).length === 0, 'pit result has no NaN/undefined');
    await page.click('.ov.res26 [data-close]'); await L.sleep(500); await L.settle(page, 20000); await L.sleep(500);
    w = await ev(() => { var s = DS.G.save; return { scn: !!DS.G.scn, run: !!DS.G.pitRun, zone: DS.G.zone && DS.G.zone.id, best: s.pitBest, alive: DS.partySpecs(s).length, h: !s.chars[s.hero].down && !s.chars[s.hero].vac }; });
    A(!w.scn && !w.run && w.zone === 'stone' && w.best === 2 && w.h && w.alive > 3, 'closing the result returns to the field where we entered, nobody lost (best ' + w.best + ', fighters ' + w.alive + ')');
    // 다시 켜도 최고 층 · 다시 들어가면 1층부터
    await ev(() => DS.ui.persist()); await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 }); await page.click('#btnCont'); await L.sleep(1500); await L.skipStory(page); await L.closeAll(page);
    w = await ev(() => ({ best: DS.G.save.pitBest, v: DS.G.save.pitV }));
    A(w.best === 2 && w.v === 2, 'best floor survives a reload (best ' + w.best + ')');
    await ev(() => DS.openPit(null)); await L.sleep(500);
    w = await ev(() => { var o = document.querySelector('.ov .pitw'); return { best: /최고\s*2층/.test(o.textContent), pf: !!o.closest('.ov').querySelector('[data-pf]') }; });
    A(w.best && !w.pf, 'pit entry after reload: 최고 2층 shown, still no floor picker');
    await vshot('pit_entry.png'); await shot('pit_entry');
    await page.click('.ov #goPit1'); await L.sleep(700); await L.skipStory(page, 5); await L.sleep(300);
    A(await ev(() => !!(DS.G.scn && DS.G.scn.pit === 1)), 'a new run starts at floor 1 again');
    await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.pitQuit(); }); await L.sleep(300); await page.click('.ov #pitQuit');
    for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.ov.res26.pitro'))); i++) await L.sleep(200);
    await page.click('.ov.res26 [data-close]'); await L.sleep(500); await L.settle(page, 20000); await L.sleep(400);
    A(await ev(() => !DS.G.scn && DS.G.save.pitBest === 2), '「그만 내려간다」 ends the run, record kept');
    await L.closeAll(page);
  }
  // ⑫ v12 저장 판 올림 (2.1.2 규칙으로 만든 저장 — tools/mkv12.js)
  const raw = fs.readFileSync(path.join(__dirname, 'fixtures', 'v12.json'), 'utf8');
  const DS_SAVE_V = await ev(() => DS.SAVE_V);      // v12 → v13 → v14 → v15
  c = await ev((raw) => {
    var old = JSON.parse(raw), fol = old.mercs.filter(function (m) { return m.o && !m.h; }).length, bar = old.mercs.filter(function (m) { return !m.o; }).length, g0 = old.gold;
    var s = DS.Save.read(raw), R = DS.lastMig13 || {};
    var noFree = s.mercs.every(function (m) { return m.h || (m.sb && !m.o) || m.o === s.hero; });
    return { v: s.v, fol: fol, bar: bar, R: R, gold: s.gold - g0, news: (s.news || []).join(' / '), noFree: noFree, n0: old.mercs.length, n1: s.mercs.length, barr: DS.barracks(s).length, kin: DS.mercsOf(s, s.hero).length, fight: DS.partySpecs(s).length,
      one: DS.barracks(s).filter(function (m) { return !(m.nc || m.cast) || Object.keys(DS.CLASSES).filter(function (k) { return !DS.CLASSES[k].master && DS.sbFits({ cls: k }, m); }).length !== 1; }).map(function (m) { return m.type + '>' + m.nc; }) };
  }, raw);
  A(c.v === DS_SAVE_V && c.R.sb > 0 && c.R.left === 0 && c.gold === 0, 'v12 → v' + DS_SAVE_V + ': 가솔 ' + c.fol + ' + 막사 ' + c.bar + ' → 막사 ' + c.R.sb + ' (지금 ' + c.barr + '), 가문원 ' + c.R.kin + ', 떠남 0, 골드 0');
  A(c.n1 >= c.n0 && c.noFree, 'nobody leaves (' + c.n0 + ' → ' + c.n1 + ' rows), every non-가주 non-kin row is in the 막사');
  A(!c.one.length, 'every 막사 person has exactly one class (nc) after migration' + (c.one.length ? ': ' + c.one.join(' ') : ''));
  A(/한 사람 한 사람/.test(c.news) && /모두 막사에서 기다린다/.test(c.news), 'migration news line');
  // 판 올림한 저장으로 실제로 이어 하기 (부팅 경로)
  await page.evaluate((raw) => { DS.G.save = null; DS.G.running = false; localStorage.clear(); localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, raw);      // 공지 창이 「이어하기」를 가리지 않게      // 지금 판이 떠나며 저장을 덮지 않게
  await page.reload(); await page.waitForSelector('#btnCont', { timeout: 30000 });
  await page.click('#btnCont'); await L.sleep(1500); await L.skipStory(page); await L.closeAll(page);
  c = await ev(() => { var s = DS.G.save; return { v: s.v, units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead).length, fight: DS.partySpecs(s).length }; });
  A(c.v === DS_SAVE_V && c.units === c.fight && c.units > 3, 'migrated save boots and everyone fights (' + c.units + ')');
  await shot('migrated_town');
  await ev(() => DS.openMenu('party')); await L.sleep(500); await shot('migrated_party');
  A((await L.badText(page, '.ov')).length === 0, 'migrated 부대 tab has no NaN/undefined');
  await ev(() => { DS.ui.closeAll(); DS.openMenu('people'); }); await L.sleep(500); await shot('migrated_people');
  A((await L.badText(page, '.ov')).length === 0, 'migrated 인물 tab has no NaN/undefined');
  // ⑬ 2.2.8 출전 셋: 부대 격자의 띠 · 가문 창의 출전/쉬기 · 바꾸기 창 · 입구 창의 셋 · 쉬는 가주 경험치 · 옛 저장 · 결과 창
  const V228 = process.env.V228 || '';
  const vshot = async (n) => { if (V228) { fs.mkdirSync(V228, { recursive: true }); await page.screenshot({ path: path.join(V228, n + '.png') }); } await shot(n); };
  await L.newGame(page, { cls: 'inf', name: '셋' });
  await ev(() => { var a = 2280; Math.random = function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; DS.G.save.opt.cine = 'off'; });
  await L.edit(page, function () {
    s.gold = 500000; for (var id = 1; id <= 13; id++) DS.applyClear(s, DS.scn(id)); DS.houseOpenN(s, 9);
    DS.charList(s).forEach(function (c, i) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 40 + (i % 5); b.exp = 0; } });
    for (var i = 0; i < 2; i++) { var m = DS.addMerc(s, 'm_sword', 3, s.hero); m.kn = 1; m.L = 38; }
    delete s.sortie; DS.mercTidy(s); DS.pSync(s);
  });
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(700);
  c = await ev(() => { var s = DS.G.save, top = DS.sortieRank(s).slice(0, 2).map(ch => ch.id).sort(); return { so: s.sortie.map(e => e.h).sort(), top: top, n: DS.charList(s).length }; });
  A(c.n === 10 && JSON.stringify(c.so) === JSON.stringify(c.top), 'no sortie yet → the two strongest go out (' + c.so.join(',') + ')');
  await ev(() => DS.openMenu('party')); await L.sleep(600);
  c = await ev(() => { var o = document.querySelector('.ov'), s = DS.G.save; return { on: o.querySelectorAll('.hk .hkso:not(.rs)').length, rs: o.querySelectorAll('.hk .hkso.rs').length, bar: o.querySelectorAll('.sobar .sof').length, line: (o.querySelector('.sobar.party') || {}).innerText || '', tg: o.querySelectorAll('.hk9 .hkso[data-sotg]').length, pick: !!o.querySelector('[data-sopick]'), lordOn: !!o.querySelector('.hk.lord .hkso:not(.rs)'), sw: document.documentElement.scrollWidth, ids: [...o.querySelectorAll('.hk9 .hk.in')].map(e => +e.dataset.ch).sort(), so: s.sortie.map(e => e.h).sort() }; });
  A(c.on === 3 && c.rs === 7 && c.lordOn && JSON.stringify(c.ids) === JSON.stringify(c.so), '부대 grid: 「출전」 band on the three (맹주 + ' + c.ids.join(',') + '), 「쉼」 on the 7 others');
  A(c.bar === 0 && !c.pick && /출전 3 \/ 3/.test(c.line) && c.tg === 9 && c.sw <= 390, '2.6.0: one summary line (' + c.line.replace(/\s+/g, ' ') + '), no 바꾸기 and no second row of faces — every 가주 card has its own 출전/쉼 button (' + c.tg + '), fits 390px (' + c.sw + ')');
  A((await L.badText(page, '.ov')).length === 0, '부대 tab with sortie has no NaN/undefined');
  await vshot('grid_badges');
  // 가문 창: 쉬는 가주 → 출전 (둘 가운데 약한 이와 바꾼다) · 출전한 가주 → 쉬기 (쉬는 이 가운데 가장 센 이가 대신)
  const rest0 = await ev(() => { var s = DS.G.save; return DS.benched(s).map(ch => ch.id)[0]; });
  await ev((id) => { var b = document.querySelector('.ov .hk[data-ch="' + id + '"]'); b.click(); }, rest0); await L.sleep(500);
  c = await ev(() => { var d = document.querySelector('.ov .duty.so'); return { has: !!d, txt: d ? d.innerText.replace(/\s+/g, ' ') : '', btn: !!(d && d.querySelector('[data-sotg]')) }; });
  A(c.has && /쉰다/.test(c.txt) && /30%/.test(c.txt) && c.btn, 'house sheet of a resting 가주: 「쉰다 · 경험치 30%」 with 출전 (' + c.txt + ')');
  await vshot('sheet_rest');
  // 2.6.3: 저절로 바꾸지 않는다 — 자리가 찼으면 쉬는 가주의 「출전」은 거절 · 나간 가주를 쉬게 하면 자리는 빈 채로 · 그 뒤에 원하는 가주가 나간다
  c = await ev((id) => { var s = DS.G.save, so0 = s.sortie.map(e => e.h); document.querySelector('.ov .duty.so [data-sotg]').click(); return { so0: so0, so: s.sortie.map(e => e.h), gap: s.sortieGap || 0 }; }, rest0);
  A(JSON.stringify(c.so) === JSON.stringify(c.so0) && c.so.indexOf(rest0) < 0 && c.gap === 0, 'toggle 출전 with the sortie full: refused, nobody is swapped out behind the player\'s back (' + c.so.join(',') + ')');
  c = await ev((id) => { var s = DS.G.save, out = s.sortie[1].h, r = DS.sortieToggle(s, out); DS.rebuildParty(); var mid = { ok: r.ok, so: s.sortie.map(e => e.h), gap: s.sortieGap || 0, units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead && u.role === 'cmd').length };
    document.querySelector('.ov .duty.so [data-sotg]').click(); return { out: out, mid: mid, so: s.sortie.map(e => e.h), gap: s.sortieGap || 0, party: s.party.slice(), units: DS.G.sim.units.filter(u => u.side === 'ally' && !u.dead && u.role === 'cmd').map(u => u.ch) }; }, rest0);
  await L.sleep(400);
  A(c.mid.ok && c.mid.so.length === 1 && c.mid.so.indexOf(c.out) < 0 && c.mid.gap === 1 && c.mid.units === 2, 'resting a 가주 leaves the seat empty: one 가주 out, one seat open, two commanders on the field (no auto-fill)');
  A(c.so.indexOf(rest0) >= 0 && c.so.length === 2 && c.gap === 0 && c.party.indexOf(rest0) >= 0 && c.units.indexOf(rest0) >= 0 && c.units.length === 3, 'toggle 출전 with a seat open: exactly that 가주 goes out, field units follow (' + c.units.join(',') + ')');
  c = await ev(() => { var d = document.querySelector('.ov .duty.so'); return d ? d.innerText.replace(/\s+/g, ' ') : ''; });
  A(/출전/.test(c) && /쉬기/.test(c), 'sheet now says 출전 with 쉬기 (' + c + ')');
  await vshot('sheet_out');
  c = await ev((id) => { var s = DS.G.save; document.querySelector('.ov .duty.so [data-sotg]').click(); return { so: s.sortie.map(e => e.h), gap: s.sortieGap || 0 }; }, rest0);
  A(c.so.indexOf(rest0) < 0 && c.so.length === 1 && c.gap === 1, 'toggle 쉬기: that 가주 rests and the seat stays empty (' + c.so.join(',') + ', open ' + c.gap + ')');
  // 2.6.0 고르기 창 없이: 가주 카드의 「쉼」을 누르면 그 자리에서 나간다 (둘 가운데 약한 이가 쉰다) · 「출전」을 누르면 쉰다 (쉬던 이 가운데 가장 센 이가 대신)
  await ev(() => { DS.ui.closeAll(); DS.openMenu('party'); }); await L.sleep(400);
  c = await ev(() => { var s = DS.G.save, id = DS.benched(s).slice(-1)[0].id, weak = DS.sortieRank(s, s.sortie.map(e => s.chars[e.h])).pop().id; document.querySelector('.ov .hk9 .hkso.rs[data-sotg="' + id + '"]').click();
    return { id: id, weak: weak, so: s.sortie.map(e => e.h), ovs: document.querySelectorAll('.ov:not(.ghost)').length, picker: !!document.querySelector('.ov .sopk'), on: document.querySelectorAll('.ov .hk .hkso:not(.rs)').length, btn: document.querySelector('.ov .hk9 .hkso[data-sotg="' + id + '"]').className, sw: document.documentElement.scrollWidth }; });
  A(c.so.indexOf(c.id) >= 0 && c.so.length === 2 && c.ovs === 1 && !c.picker && c.on === 3 && !/rs/.test(c.btn) && c.sw <= 390, 'card button 쉼 → 출전 in place: that 가주 takes the open seat, no picker sheet (out ' + c.so.join(',') + ')');
  const want2 = c.so.slice().sort();
  await vshot('picker');
  c = await ev(() => { var s = DS.G.save, id = s.sortie[0].h, best = DS.sortieRank(s, DS.benched(s))[0].id; document.querySelector('.ov .hk9 .hkso[data-sotg="' + id + '"]').click(); var so = s.sortie.map(e => e.h); document.querySelector('.ov .hk9 .hkso.rs[data-sotg="' + id + '"]').click(); document.querySelector('.ov .hk.lord .hkso').click();
    return { id: id, best: best, so: so, back: s.sortie.map(e => e.h).sort(), lord: !!document.querySelector('.ov .hk.lord .hkso:not(.rs)') }; });
  A(c.so.indexOf(c.id) < 0 && c.so.length === 1 && c.lord, 'card button 출전 → 쉼: that 가주 rests, nobody steps in by themselves; the 맹주 button does nothing (' + c.so.join(',') + ')');
  c = c.back;
  A(c.length === 2 && c.indexOf(want2[0]) >= 0 && c.indexOf(want2[1]) >= 0, 'tapping back restores the same two (' + c.join(',') + ')');
  // 입구 창 (2.6.0): 맹주 + 모든 가주가 한 줄에 · 셋이 출전 · 얼굴을 누르면 그 자리에서 바뀐다 · 우리 부대 평균 = 셋의 평균
  await ev(() => { DS.ui.closeAll(); DS.openGate(DS.scn(14), null); }); await L.sleep(500);
  c = await ev(() => { var s = DS.G.save, o = document.querySelector('.ov .gate'), dd = [...o.querySelectorAll('.facts dt')].filter(d => d.textContent === '우리 부대')[0]; var avg = Math.round(s.party.reduce((a, id) => a + s.chars[id].L, 0) / s.party.length);
    return { faces: o.querySelectorAll('.sobar .sof:not(.none)').length, on: o.querySelectorAll('.sobar .sof.in').length, pick: !!o.querySelector('.sobar [data-sopick]'), line: dd ? dd.nextElementSibling.textContent : '', avg: DS.lvText(avg), sw: document.documentElement.scrollWidth }; });
  A(c.faces === 10 && c.on === 3 && !c.pick && c.line.indexOf(c.avg) >= 0 && c.sw <= 390, 'scenario gate shows everyone (10) with the three marked 출전, no 바꾸기; 우리 부대 is the sortie average (' + c.line + ')');
  A((await L.badText(page, '.ov')).length === 0, 'gate has no NaN/undefined');
  await vshot('gate');
  c = await ev(() => { var s = DS.G.save, f = document.querySelector('.ov .gate .sof.in[data-sotg]'), fid = +f.dataset.sotg; f.click(); var in2 = document.querySelectorAll('.ov .gate .sobar .sof.in').length, gapTxt = (document.querySelector('.ov .gate .sobar .sogap') || {}).textContent || '', off = !DS.sortieOn(s, fid);
    var r = [...document.querySelectorAll('.ov .gate .sof.rest[data-sotg]')].filter(x => +x.dataset.sotg !== fid)[0], id = +r.dataset.sotg; r.click(); var o = document.querySelector('.ov .gate'), dd = [...o.querySelectorAll('.facts dt')].filter(d => d.textContent === '우리 부대')[0], avg = Math.round(s.party.reduce((a, i) => a + s.chars[i].L, 0) / s.party.length);
    return { off: off, in2: in2, gapTxt: gapTxt, on: DS.sortieOn(s, id), in3: o.querySelectorAll('.sobar .sof.in').length, cls: o.querySelector('.sof[data-sotg="' + id + '"]').className, picker: !!document.querySelector('.ov .sopk'), ovs: document.querySelectorAll('.ov:not(.ghost)').length, line: dd.nextElementSibling.textContent, avg: DS.lvText(avg) }; });
  A(c.off && c.in2 === 2 && /비었다/.test(c.gapTxt), 'gate: tapping a face that is out rests it and the seat stays open (' + c.in2 + ' out, 「' + c.gapTxt + '」)');
  A(c.on && c.in3 === 3 && /\bin\b/.test(c.cls) && !c.picker && c.ovs === 1, 'gate: tapping a resting face fills the open seat on the spot (no picker)');
  A(await ev(() => !!document.querySelector('.ov .gate .sobar')) && c.line.indexOf(c.avg) >= 0, 'the gate stays and 우리 부대 follows the new three (' + c.line + ')');
  await ev(() => { DS.ui.closeAll(); DS.openPit(null); }); await L.sleep(400);
  A(await ev(() => document.querySelectorAll('.ov .pitw .sobar .sof.in').length === 3 && !document.querySelector('.ov .pitw [data-sopick]') && document.querySelectorAll('.ov .pitw .sobar .sof canvas').length >= 3), 'pit entry shows the same strip with the three out');
  await ev(() => DS.ui.closeAll());
  // 쉬는 가주의 경험치: 같은 레벨 · 같은 성장이면 나간 이가 얻은 몫의 30% · 막사는 같은 병과 가주가 얻은 몫의 10% (그 가주가 쉬면 쉬는 몫의)
  c = await ev(() => { var s = DS.G.save, out = DS.G.save.sortie[0], rest = DS.benched(s)[0], a = DS.bearer(s, s.chars[out.h]), b = DS.bearer(s, rest); a.L = b.L = 40; a.exp = b.exp = 0; var ga = a.g, pa = a.pot; a.g = b.g; a.pot = b.pot; s.chars[s.hero].ps.L = 40;
    var e0 = DS.expNeed(40) * 0.5; DS.gainExp(s, e0, 40); var ra = a.exp, rb = b.exp; a.g = ga; a.pot = pa; return { ra: ra, rb: rb, k: DS.BAL.sortieExp }; });
  A(c.ra > 0 && Math.abs(c.rb / c.ra - c.k) < 0.005, 'resting 가주 gets ' + Math.round(c.k * 100) + '% of what a sortie 가주 at the same level gets (' + Math.round(c.rb) + ' / ' + Math.round(c.ra) + ')');
  // 결과 창: 나간 셋이 위에 크게, 쉰 가주는 따로 몫과 함께
  await ev(() => { DS.G.quiet = true; DS.G.pause = true; DS.ui.closeAll(); DS.startScenario(DS.scn(14)); }); await L.sleep(800);
  c = await ev(() => { var sim = DS.G.sim; return { cmds: sim.units.filter(u => u.side === 'ally' && u.role === 'cmd').length, kin: sim.units.filter(u => u.side === 'ally' && u.role === 'merc').length }; });
  A(c.cmds === 3 && c.kin === 2, 'battle with three 가주 + 2 가문원 (' + c.cmds + ' + ' + c.kin + ')');
  await ev(() => { DS.G.pause = false; DS.G.quiet = false; DS.G.sim.units.forEach(e => { if (e.side === 'enemy') e.aggro = true; }); }); await L.sleep(2500);
  await vshot('battle');
  await ev(() => { DS.G.pause = true; DS.gainExp(DS.G.save, DS.expNeed(41) * 1.2, 41); DS.G.sim.win(); });
  for (let i = 0; i < 40; i++) { await L.sleep(150); await L.skipStory(page, 1); if (await ev(() => !!document.querySelector('.ov.res26 .xb'))) break; }
  await ev(() => DS.xbSkip && DS.xbSkip()); await L.sleep(400);
  c = await ev(() => { var xb = document.querySelector('.ov.res26 .xb'); return { lord: !!xb.querySelector('.hk.lord'), grid: xb.querySelectorAll('.xb9 .hk').length, rest: xb.querySelectorAll('.xbr .xk').length, lab: (xb.querySelector('.xbr > small') || {}).textContent || '', g: [...xb.querySelectorAll('.xbr .xk')].map(e => +e.dataset.g) }; });
  A(c.lord && c.grid === 2 && c.rest === 7 && /쉰 가주/.test(c.lab) && c.g.every(g => g > 0), 'result exp board: the three on top, 7 rested 가주 below with their share (' + c.lab + ')');
  await ev(() => { var b = document.querySelector('.ov.res26 .rbody'); var x = b && b.querySelector('.xb'); if (x) x.scrollIntoView({ block: 'start' }); }); await L.sleep(200);
  await vshot('result');
  await L.settle(page, 30000); await L.sleep(800);
  // 옛 저장(출전 칸이 없다): 맹주 + 가장 센 둘 · 소식 없이 · 깨진 칸은 걷는다
  c = await ev(() => { var s = DS.G.save, raw = JSON.parse(JSON.stringify(s)); delete raw.sortie; delete raw.sortieNews; raw.ver = '2.2.7'; var f = DS.Save.read(JSON.stringify(raw)); var top = DS.sortieRank(f).slice(0, 2).map(ch => ch.id).sort(), rk = DS.sortieRank(f).map(ch => ch.id + ':' + DS.sortiePow(f, ch)).join(' ');
    var bad = JSON.parse(JSON.stringify(s)); bad.sortie = [{ h: 'x' }, null, { h: 99999, m: 1 }, 7]; var g = DS.Save.read(JSON.stringify(bad));
    return { rk: rk, so: f.sortie.map(e => e.h).sort(), top: top, party: f.party.length, news: !!f.sortieNews, specs: DS.partySpecs(f).filter(u => u.role === 'cmd').length, bad: g.sortie.length, badParty: g.party.length }; });
  A(JSON.stringify(c.so) === JSON.stringify(c.top) && c.party === 3 && !c.news && c.specs === 3, '2.2.7 save migrates: 맹주 + the two strongest go out, silently (' + c.so.join(',') + ' of ' + c.rk + ', party ' + c.party + ', specs ' + c.specs + ', news ' + c.news + ')');
  A(c.bad === 2 && c.badParty === 3, 'broken sortie entries are dropped and refilled (' + c.bad + ')');
  // 기습: 물결 없이 한 번에 — 수는 물결을 모두 더한 것 · 걸어서 닿는 빈 칸에 겹치지 않게
  await ev(() => { DS.ui.closeAll(); DS.FIELD.webdriver = true; DS.enterZone('dawn'); }); await L.sleep(900); await L.closeAll(page);
  c = await ev(() => { DS.G.pause = false; var sim = DS.G.sim; sim.units.filter(u => u.side === 'enemy').forEach(u => { sim.remove(u); delete DS.G.view.vu[u.id]; }); var why = DS.fieldForce('ambush'); return { why: why, sizes: sim.fld.amb && sim.fld.amb.sizes.slice() }; });
  A(c.why === '' && c.sizes && c.sizes.length === 1, 'ambush starts as one wave (' + JSON.stringify(c.sizes) + ')');
  await L.sleep(1600);
  c = await ev(() => { var sim = DS.G.sim, A0 = sim.fld.amb, en = sim.units.filter(u => u.side === 'enemy' && u.fa && !u.dead), seen = {}, dup = 0, lead = sim.byId[sim.leader]; en.forEach(u => { var k = u.x + ',' + u.y; if (seen[k]) dup++; seen[k] = 1; });
    return { n: en.length, want: A0 ? A0.sizes[0] : -1, w: A0 ? A0.w : -1, of: A0 ? A0.sizes.length : -1, dup: dup }; });
  A(c.w === 1 && c.of === 1 && c.n === c.want && c.n >= 6 && c.dup === 0, 'all ' + c.n + ' ambushers arrive at once on distinct tiles (wave ' + c.w + '/' + c.of + ')');
  await ev(() => { document.querySelectorAll('.coach').forEach(e => e.remove()); }); await L.sleep(1400);      // 「기습!」 띠가 걷힌 뒤 — 사방의 무리가 한꺼번에 다가온다
  await vshot('ambush');
  await ev(() => { DS.G.sim.units.forEach(u => { if (u.side === 'enemy' && !u.dead) DS.G.sim.kill(u); }); DS.FIELD.webdriver = false; }); await L.sleep(1500);
  console.log('t50 done');
};
