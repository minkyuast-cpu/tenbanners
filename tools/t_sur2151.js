// 2.15.1 성은 가문을 따른다: 산 사람의 성 = 그 사람이 지금 든 가문의 이름 (가주 = 제 가문 · 맹주와 배우자 · 아이 · 가문원 = 맹주의 가문 · 막사 = 제 성)
//   H=844 OUT=<폴더> node tools/shot.js tools/t_sur2151.js
//   ① 새 판 ② 모집한 사람이 가주가 된다 (성 = 가문 이름 · 본디 성은 osn) · 한 화면의 「이름 성」과 「병과 가주」 ③ 가문을 나온다 (본디 성으로)
//   ④ 배우자 · 아이 · 아이가 다른 가문의 가주로 갔다 돌아온다 ⑤ 손으로 성을 바꾸는 길은 없다 (개명권은 이름만 · 가계도 머리는 연맹 이름만)
//   ⑥ 다른 가문의 가주가 맹주가 된다 (lin.sur · 새 아이) ⑦ 대가 끊긴다 (가문 이름 고르기 없음) ⑧ 성이 어긋난 옛 저장 · 깨진 저장 · 두 번 읽어도 같다 ⑨ 그 저장으로 이어하기
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const top = () => ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText.replace(/\s+/g, ' ') : ''; });
  await L.newGame(page, { cls: 'inf', name: '시험' });
  // ① 새 판: 맹주의 성 = 맹주 가문의 이름
  let c = await ev(() => { var s = DS.G.save, h = s.chars[s.hero], p = s.lin.P[h.pid]; return { sur: s.lin.sur, osur: s.lin.osur || '', sn: p.sn, osn: p.osn || '', house: DS.houseName(s), hs: DS.houseSur(s, h), of: DS.surOf(s, h.ps) }; });
  A(c.sur === '로저스' && c.sn === '로저스' && !c.osn && !c.osur && c.house === '보병' && c.hs === '로저스' && c.of === '로저스', 'new game: 맹주 surname = house name (' + c.sn + ' / ' + c.house + '), nothing remembered');
  // ② 모집한 사람: 막사에서는 제 성, 가주가 되면 그 가문의 이름
  c = await L.edit(page, function () {
    var m = DS.addMerc(s, DS.heroType('cav'), 3, 0); m.sb = 1; DS.mercTidy(s);
    var sn0 = m.sn, pool = DS.SURNAMES.indexOf(sn0) >= 0, bar = DS.surOf(s, m);
    var ch = DS.houseOpen(s, 'cav', m), p = DS.linCanWed(s, { c: s.hero }, { m: m.id }, { anywhere: true }) && s.lin.P[m.pid];      // 가계도 줄도 만든다
    return { id: m.id, ch: ch.id, sn0: sn0, pool: pool, bar: bar, sn: m.sn, osn: m.osn, psn: p && p.sn, posn: p && p.osn, house: DS.flagHouse(s, 'cav'), full: DS.fullName(m), of: DS.surOf(s, m) };
  });
  A(c.pool && c.bar === '' && c.sn0 !== '라니스터', 'a hired person waits in 막사 with a pool surname (' + c.sn0 + '), no house');
  A(c.sn === '라니스터' && c.osn === c.sn0 && c.psn === '라니스터' && c.posn === c.sn0 && c.house === '기병' && c.of === '라니스터' && !/ /.test(c.full), 'as 가주 the house name is 라니스터 (2.25.0: the person shows a Korean full name without the house name): ' + c.full + ' of ' + c.house + ', original 「' + c.osn + '」 remembered (person row and family-tree row)');
  const cav = c;
  await L.closeAll(page);
  await ev((id) => { DS.ui.closeAll(); DS.ui.mercInfo(id); }, cav.id); await sleep(800);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), h = o.querySelector('.ph2 h2'), pl = o.querySelector('.row.place b'); return { name: h ? h.innerText.replace(/\s+/g, ' ').trim() : '', place: pl ? pl.innerText.replace(/\s+/g, ' ').trim() : '', sw: document.documentElement.scrollWidth }; });
  A(c.name && !/라니스터/.test(c.name) && c.place === '기병 가주' && c.sw <= 390, 'person window shows 「' + c.name + '」 and 「' + c.place + '」 with only the name and class');
  A((await L.badText(page, '#app .ov:last-of-type')).length === 0, 'no NaN/undefined in the person window');
  await shot('bearer_sheet');
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o.querySelector('[data-pfold="pmore"]'); if (b && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(400);
  c = await ev(() => { var el = [].filter.call(document.querySelectorAll('#app .ov dt'), function (x) { return /옛 성/.test(x.innerText); })[0]; return el && el.nextElementSibling ? el.nextElementSibling.innerText.trim() : ''; });
  A(c === cav.sn0, '「자세히」 lists the old surname: 옛 성 「' + c + '」');
  await ev(() => { var el = [].filter.call(document.querySelectorAll('#app .ov dt'), function (x) { return /옛 성/.test(x.innerText); })[0]; if (el) el.scrollIntoView({ block: 'center' }); }); await sleep(250);
  await shot('bearer_old_surname');
  // ③ 가문을 나온다: 막사의 같은 병과와 자리를 바꾸면 물러난 이는 본디 성으로
  c = await L.edit(page, function (a) {
    var b = DS.addMerc(s, DS.heroType('cav'), 4, 0); b.sb = 1; b.nc = 'cav'; DS.mercTidy(s);
    var b0 = b.sn, r = DS.hand(s, a.ch, b.id), old = s.mercs.filter(function (m) { return m.id === a.id; })[0], p = s.lin.P[old.pid];
    return { ok: r.ok, to: r.to, osn: old.osn, sn: old.sn, psn: p.sn, posn: p.osn, nsn: b.sn, nosn: b.osn, b0: b0, bid: b.id };
  }, cav);
  A(c.ok && c.to === 'sb' && c.sn === cav.sn0 && c.osn === undefined && c.psn === cav.sn0 && !c.posn, 'the former 가주 is back in 막사 with the original surname 「' + c.sn + '」 (nothing left to remember)');
  A(c.nsn === '라니스터' && c.nosn === c.b0 && c.b0 !== '라니스터', 'the new 가주 took the house name (was 「' + c.b0 + '」)');
  const cav2 = c;
  // ④ 배우자 · 아이
  c = await L.edit(page, function (a) {
    var h = s.chars[s.hero], sp = s.mercs.filter(function (m) { return m.id === a.id; })[0], Y = DS.AGE.year, out = { sp0: sp.sn };
    sp.sx = h.sx === 'm' ? 'f' : 'm'; if (s.lin.P[sp.pid]) s.lin.P[sp.pid].sx = sp.sx;
    out.wed = !!DS.linWed(s, { c: s.hero }, { m: sp.id }, { anywhere: true });
    out.sp = sp.sn; out.sposn = sp.osn; out.kn = sp.kn; out.spP = s.lin.P[sp.pid].sn + '/' + (s.lin.P[sp.pid].osn || '');
    var kid = null; for (var i = 0; i < 40 && !kid; i++) { s.cal.t += Y; var e = DS.linBirthYear(s); if (e.length) kid = s.lin.P[e[0].a]; }
    if (!kid) return out;
    out.young = kid.sn; out.yosn = kid.osn || '';
    kid.by = s.cal.t - 16 * Y; var evs = DS.ageCheck(s, ''), km = s.mercs.filter(function (m) { return m.pid === kid.id; })[0];
    out.adult = evs.some(function (x) { return x.t === 'adult'; }); if (!km) return out;
    out.kid = km.sn; out.kosn = km.osn || ''; out.kidId = km.id; out.kin = DS.isKin(km);
    // 아이가 빈 가문의 가주로 갔다가, 막사의 같은 병과에게 자리를 내주고 돌아온다
    var f0 = DS.addMerc(s, DS.heroType('arc'), 3, 0), ac = DS.houseOpen(s, 'arc', f0); DS.loseMerc(s, f0.id); DS.linTidy(s); DS.mercTidy(s);
    var r1 = DS.hand(s, ac.id, km.id); out.go = r1.ok; out.goSn = km.sn; out.goOsn = km.osn || ''; out.goHouse = DS.flagHouse(s, 'arc');
    var b = DS.addMerc(s, DS.heroType('arc'), 4, 0); b.sb = 1; b.nc = 'arc'; DS.mercTidy(s);
    var r2 = DS.hand(s, ac.id, b.id); out.back = r2.ok && r2.to; out.backSn = km.sn; out.backOsn = km.osn || ''; out.arcSn = b.sn;
    return out;
  }, cav);
  A(c.wed && c.sp === '로저스' && c.sposn === c.sp0 && c.kn === 1 && c.spP === '로저스/' + c.sp0, 'the 맹주\'s spouse joins the 맹주 house: 「' + c.sp0 + '」 → 「' + c.sp + '」 (original remembered)');
  A(c.young === '로저스' && !c.yosn && c.adult && c.kid === '로저스' && !c.kosn && c.kin, 'a child is born and grows up with the house surname 「' + c.kid + '」');
  A(c.go && c.goSn === '퀸' && c.goOsn === '로저스' && c.goHouse === '궁병' && c.back === 'kin' && c.backSn === '로저스' && !c.backOsn && c.arcSn === '퀸', 'the child heads 궁병 as 「퀸」 (was 로저스), and is 「로저스」 again after coming home');
  const fam = c;
  // ⑤ 손으로 바꾸는 길은 없다
  c = await L.edit(page, function (a) {
    var m = s.mercs.filter(function (x) { return x.id === a.bid; })[0], before = JSON.stringify([s.lin.sur, s.mercs.map(function (x) { return x.sn; })]);
    var set = DS.linSetSurname(s, '스타크'), same = before === JSON.stringify([s.lin.sur, s.mercs.map(function (x) { return x.sn; })]);
    s.rnt = 3; delete m.nf; var r = DS.rename(s, { k: 'm', id: m.id }, '새이름');
    return { set: set, same: same, rn: !!r, n: m.n, sn: m.sn, full: DS.fullName(m), tk: s.rnt };
  }, cav2);
  A(c.set === false && c.same, 'DS.linSetSurname is locked: nothing changes');
  A(!c.rn && c.n !== '새이름' && c.sn === '라니스터', '2.25.0: nobody can be renamed, the house name stays: ' + c.full);
  await L.closeAll(page);
  await ev((id) => { DS.ui.closeAll(); DS.rnAsk({ k: 'm', id: id }); }, cav2.bid); await sleep(600);
  c = await ev(() => { var o = document.querySelector('.result.rnq'); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', inputs: o ? o.querySelectorAll('input').length : 0 }; });
  A(c.inputs === 0 && !c.t, '2.25.0: the rename window never opens');
  await ev(() => { DS.ui.closeAll(); DS.openLineage('tree'); }); await sleep(900);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), hd = o.querySelector('.lghead'); return { btns: hd ? [].map.call(hd.querySelectorAll('button'), function (b) { return b.innerText.trim(); }).join('|') : '', inputs: o.querySelectorAll('input').length, title: (o.querySelector('.sh h3') || {}).innerText || '', t: o.innerText.replace(/\s+/g, ' '), sw: document.documentElement.scrollWidth }; });
  A(/연맹 이름/.test(c.btns) && !/성\b|가문 이름|가문의 성/.test(c.btns.replace(/연맹 이름/, '').replace(/남|여|\|/g, '')) && c.inputs === 0 && /가문 기록/.test(c.title) && c.sw <= 390, 'family-tree header: only 「연맹 이름」 and the sex switch (' + c.btns + '), title 「' + c.title.trim() + '」');
  A(/보병/.test(c.t) && !/로저스|라니스터|undefined|NaN/.test(c.t), 'family tree lists the 보병 tree');
  await shot('tree_header');
  await page.click('.lghead [data-lgsur]'); await sleep(500);
  c = await top();
  A(/직접 적거나 아래에서 고른다/.test(c) && /가문 이름과 사람의 성은 바뀌지 않는다/.test(c), 'the button opens the alliance-name picker, which says surnames do not change');
  await ev(() => { var b = [].filter.call(document.querySelectorAll('[data-lgsn]'), function (x) { return x.dataset.lgsn === '스타크'; })[0]; if (b) b.click(); }); await sleep(600);
  c = await ev(() => { var s = DS.G.save; return { ally: DS.allyName(s), sur: s.lin.sur, house: DS.houseName(s) }; });
  A(c.ally === '스타크' && c.sur === '로저스' && c.house === '보병', 'picking 「스타크」 renames the alliance only (' + c.ally + ' 연맹, ' + c.house + ', surname ' + c.sur + ')');
  await L.closeAll(page);
  // 가계도의 사람 칸: 배우자의 「옛 성」
  await ev(() => { DS.ui.closeAll(); DS.openMenu('people'); }); await sleep(800);
  c = await ev(() => [...document.querySelectorAll('.menu .phs [data-ph] span')].map(e=>e.textContent));
  A(['보병','기병','궁병'].every(k=>c.includes(k)) && !/로저스|라니스터|퀸/.test(c.join()), 'people tab lists classes only '+c.join());
  await shot('people_tab');
  // ⑥ 다른 가문의 가주가 맹주가 된다 (저장 사본에서 규칙만)
  c = await ev((a) => {
    var s = DS.Save.read(JSON.stringify(DS.G.save)), h0 = s.chars[s.hero], Y = DS.AGE.year, out = {};
    var cavB = s.mercs.filter(function (m) { return m.id === a.bid; })[0]; out.b0 = cavB.osn; out.bsx = cavB.sx;
    for (var i = 0; i < 6; i++) { s.cal.t += Y; DS.linBirthYear(s); }      // 어린 아이도 있게
    out.young0 = Object.keys(s.lin.P).filter(function (k) { return s.lin.P[k].st === 'young'; }).length;
    h0.down = true; DS.linSettle(s, '시험');
    var pick = DS.linHeirs(s, s.hero).filter(function (x) { return x.opt === 3 && x.mid === a.bid; })[0]; if (!pick) return { err: 'no move heir' };
    var r = DS.linSucceed(s, s.hero, pick, {}); if (!r) return { err: 'succeed failed' };
    var h = s.chars[s.hero], p = s.lin.P[h.pid];
    out.cls = h.cls; out.sur = s.lin.sur; out.osur = s.lin.osur; out.house = DS.houseName(s); out.psn = p.sn; out.posn = p.osn || ''; out.full = DS.snName(p.sn, p.n);
    var sp = s.mercs.filter(function (m) { return m.id === a.id; })[0]; out.sp = sp ? sp.sn + '/' + (sp.osn || '') + '/' + (DS.isSb(sp) ? 'sb' : sp.h ? 'h' : 'kin') : 'gone';
    var kid = s.mercs.filter(function (m) { return m.id === a.kidId; })[0]; out.kid = kid ? kid.sn + '/' + (kid.osn || '') + '/' + (kid.h ? 'h:' + DS.flagHouse(s, s.chars[kid.o].cls) : DS.isSb(kid) ? 'sb' : 'kin') : 'gone';
    out.youngOld = Object.keys(s.lin.P).map(function (k) { return s.lin.P[k]; }).filter(function (q) { return q.st === 'young'; }).map(function (q) { return q.sn + (q.hx ? '' : '?'); }).join(',');
    out.dead = s.lin.P[pick.pid] ? '' : ''; var d = Object.keys(s.lin.P).map(function (k) { return s.lin.P[k]; }).filter(function (q) { return q.st === 'dead'; })[0]; out.dead = d ? d.sn : '';
    // 새 맹주가 혼인해 아이를 낳으면 새 가문의 성
    var w = DS.addMerc(s, DS.heroType('cav'), 3, 0); w.sb = 1; w.sx = h.sx === 'm' ? 'f' : 'm'; DS.mercTidy(s);
    out.wed = !!DS.linWed(s, { c: s.hero }, { m: w.id }, { anywhere: true }); out.wsn = w.sn;
    var nk = null; for (i = 0; i < 40 && !nk; i++) { s.cal.t += Y; var e = DS.linBirthYear(s); if (e.length) nk = s.lin.P[e[0].a]; }
    out.nk = nk ? nk.sn : '';
    var j = JSON.stringify(DS.Save.read(JSON.stringify(s))), j2 = JSON.stringify(DS.Save.read(j)); out.idem = j === j2; if (!out.idem) { var A1 = JSON.parse(j), B1 = JSON.parse(j2), df = []; (function w(a, b, p) { if (df.length > 12) return; if (a && b && typeof a === 'object' && typeof b === 'object') { var ks = {}; Object.keys(a).forEach(function (k) { ks[k] = 1; }); Object.keys(b).forEach(function (k) { ks[k] = 1; }); Object.keys(ks).forEach(function (k) { w(a[k], b[k], p + '.' + k); }); } else if (JSON.stringify(a) !== JSON.stringify(b)) df.push(p + ': ' + JSON.stringify(a) + ' -> ' + JSON.stringify(b)); })(A1, B1, ''); out.df = df.join(' | '); }
    var s3 = JSON.parse(j); out.sur3 = s3.lin.sur; out.p3 = s3.lin.P[s3.chars[s3.hero].pid].sn;
    return out;
  }, { id: cav.id, bid: cav2.bid, kidId: fam.kidId });
  A(!c.err, c.err || 'move succession ran');
  A(c.cls === 'cav' && c.sur === '라니스터' && c.osur === '로저스' && c.house === '기병' && c.psn === '라니스터' && c.posn === c.b0, 'another house\'s 가주 became 맹주: lin.sur and the 맹주 follow the new house (「' + c.full + '」 of ' + c.house + ', original 「' + c.posn + '」)');
  A(new RegExp('^' + cav.sn0 + '//sb$').test(c.sp), 'the old 맹주\'s widow left the house and has the original surname again: ' + c.sp);
  A(/^로저스\/\/(h:(大 )?보병|sb)$/.test(c.kid) && c.dead === '로저스', 'the old house keeps its people as 「로저스」 (child: ' + c.kid + '), the dead 맹주 stays 「' + c.dead + '」');
  A(!c.young0 || /^로저스(,로저스)*$/.test(c.youngOld), 'young children of the old house keep 「로저스」: ' + c.youngOld);
  A(c.wed && c.wsn === '라니스터' && c.nk === '라니스터', 'the new 맹주\'s spouse and new child are 「라니스터」');
  A(c.idem && c.sur3 === '라니스터' && c.p3 === '라니스터', 'saving and loading twice changes nothing' + (c.df ? ' · differs: ' + c.df : ''));
  // ⑦ 대가 끊긴다: 새 맹주의 성도 가문 이름 (가문 이름 고르기는 없다)
  c = await ev(() => {
    var s = DS.Save.read(JSON.stringify(DS.G.save)), h = s.chars[s.hero];
    DS.charList(s).forEach(function (ch) { if (ch.id === s.hero) return; var b = DS.bearer(s, ch); if (b) DS.loseMerc(s, b.id); });
    s.mercs.slice().forEach(function (m) { DS.loseMerc(s, m.id); });
    for (var k in s.lin.P) if (s.lin.P[k].st === 'young') s.lin.P[k].st = 'gone';
    DS.linTidy(s); DS.mercTidy(s); h.down = true; DS.linSettle(s, '시험');
    var r = DS.linLapse(s, s.hero, { name: '김새별', house: '스타크' }); if (!r) return { err: 'no lapse' };
    var p = s.lin.P[s.chars[s.hero].pid];
    return { sur: s.lin.sur, house: DS.houseName(s), psn: p.sn, n: p.n, rh: r.house, old: r.old };
  });
  A(!c.err && c.sur === '로저스' && c.house === '보병' && c.psn === '로저스' && c.n === '김새별' && c.rh === c.old, 'lapse: the stranger who lifts the banner is 「' + c.n + ' ' + c.psn + '」 of ' + c.house + ' (a house pick is ignored)');
  // ⑧ 성이 어긋난 옛 저장: 읽을 때 고친다 · 본디 성은 남는다 · 떠난 이는 그대로 · 두 번 읽어도 같다
  const raw = await ev((a) => {
    var t = JSON.parse(JSON.stringify(DS.G.save)), hp = t.lin.P[t.chars[t.hero].pid];
    t.ver = '2.15.0'; t.lin.sur = '펜드래곤'; delete t.lin.osur; hp.sn = '펜드래곤'; delete hp.osn;
    t.mercs.forEach(function (m) {
      var p = m.pid && t.lin.P[m.pid];
      if (m.h) { m.sn = m.id === a.bid ? '스타크' : '웨인'; delete m.osn; if (p) { p.sn = m.sn; delete p.osn; } }      // 가주: 제멋대로인 성
      else if (m.o === t.hero) { m.sn = '펜드래곤'; delete m.osn; if (p) { p.sn = '펜드래곤'; delete p.osn; } }      // 가문원: 옛 맹주 성
    });
    t.lin.P[9001] = { id: 9001, k: 'm', sn: '켄트', n: '옛사람', sx: 'm', gen: 1, pa: [], sp: 0, st: 'dead', c: 0, m: 0, born: 0, gv: 1, hb: 1, d: { at: '', why: '전사', s: 0, tm: 0 } };
    return JSON.stringify(t);
  }, cav2);
  c = await ev((raw) => {
    var s = DS.Save.read(raw); if (!s) return { err: 'unreadable' };
    var h = s.chars[s.hero], hp = s.lin.P[h.pid], bad = [], out = { sur: s.lin.sur, osur: s.lin.osur, hsn: hp.sn, hosn: hp.osn, dead: s.lin.P[9001] ? s.lin.P[9001].sn : 'pruned' };
    s.mercs.forEach(function (m) { var want = DS.surOf(s, m), p = m.pid && s.lin.P[m.pid]; if (want ? m.sn !== want : false) bad.push(m.n + ' ' + m.sn + ' ≠ ' + want); if (p && (p.sn !== m.sn || (p.osn || '') !== (m.osn || ''))) bad.push('tree row ' + m.n); });
    out.labels = Object.keys(DS.LIN_HOUSE).filter(k => DS.CLASSES[k] && !DS.CLASSES[k].master).map(k => [DS.CLASSES[k].name, DS.flagName(k, s), DS.snName(DS.LIN_HOUSE[k], '새별')]);
    out.bad = bad.join('; '); out.bear = s.mercs.filter(function (m) { return m.h; }).map(function (m) { return m.sn + '<' + (m.osn || '') + '@' + DS.flagHouseRaw(s, s.chars[m.o].cls); }).join(' ');
    out.kin = s.mercs.filter(function (m) { return DS.isKin(m); }).map(function (m) { return m.sn + '<' + (m.osn || ''); }).join(' ');
    out.bar = s.mercs.filter(function (m) { return DS.isSb(m); }).map(function (m) { return m.sn + '<' + (m.osn || ''); }).join(' ');
    var j1 = JSON.stringify(s), s2 = DS.Save.read(j1), j2 = JSON.stringify(s2); out.idem = j1 === j2; out.again = DS.surSync(s2) + DS.surSync(s2);
    var s3 = JSON.parse(j2); DS.linFix(s3); out.fixIdem = JSON.stringify(s3.lin.P) === JSON.stringify(s2.lin.P) && JSON.stringify(s3.mercs) === JSON.stringify(s2.mercs);
    // 깨진 칸: 넘어지지 않는다
    var thrown = '';
    try {
      DS.surSync(null); DS.surSync({}); DS.surSync({ chars: {}, hero: 1 }); DS.surSync({ chars: { 1: { id: 1, cls: 'zzz' } }, hero: 1, lin: { P: { 1: null, 2: 5, x: 'y' } }, mercs: [null, 5, { sn: 3, osn: {}, o: 9, h: 1 }, { o: 1 }] });
      DS.surOf(null, null); DS.surOf(s, 7); DS.houseSur(s, null); DS.houseSur(null, { cls: 'nope' });
      var t = JSON.parse(raw); t.lin.sur = 7; t.lin.P[9002] = null; t.lin.P.abc = 'x'; t.mercs[0].sn = 12; t.mercs[0].osn = { a: 1 }; t.mercs[1].osn = ''; t.lin.P[t.chars[t.hero].pid].osn = 4;
      var s4 = DS.Save.read(JSON.stringify(t)); out.broken = !!s4 && typeof s4.lin.sur === 'string' && s4.mercs.every(function (m) { return typeof m.sn === 'string' && m.sn && (m.osn === undefined || (typeof m.osn === 'string' && m.osn)); }) && s4.lin.sur === DS.houseSur(s4, s4.chars[s4.hero]);
    } catch (e) { thrown = String(e && e.stack || e).slice(0, 300); }
    out.thrown = thrown;
    return out;
  }, raw);
  A(!c.err && c.sur === '로저스' && c.osur === '펜드래곤' && c.hsn === '로저스' && c.hosn === '펜드래곤', 'old save: 맹주 「펜드래곤」 → 「' + c.hsn + '」, the old surname is kept (lin.osur ' + c.osur + ', 옛 성 ' + c.hosn + ')');
  A(c.labels.length >= 10 && c.labels.every(([cls, flag, n]) => cls === flag && n === '새별'), 'old save: classes and given names only ' + c.labels.map(r => r[1]).join(' '));
  A(!c.bad && /라니스터<스타크@라니스터 가문/.test(c.bear) && /퀸<웨인@퀸 가문/.test(c.bear), 'old save: every 가주 follows the house, originals kept — ' + c.bear);
  A(c.kin && c.kin.split(' ').every(function (x) { return /^로저스</.test(x); }), 'old save: 가문원 follow the 맹주 house — ' + c.kin);
  A(c.dead === '켄트', 'old save: the dead keep their surname (' + c.dead + ')');
  A(c.idem && c.again === 0 && c.fixIdem, 'old save: the fix is idempotent (second load identical, surSync reports 0 changes, linFix again changes nothing)');
  A(!c.thrown && c.broken, 'broken surname fields never throw and come out clean' + (c.thrown ? ' — ' + c.thrown : ''));
  // ⑨ 그 저장으로 이어하기: 화면의 「이름 성」과 「병과 가주」
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, raw);
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(1200);
  await ev(() => { DS.G.quiet = true; }); await L.closeAll(page);
  c = await ev((a) => { var s = DS.G.save, m = s.mercs.filter(function (x) { return x.id === a.bid; })[0]; return { sn: m.sn, osn: m.osn, sur: s.lin.sur, stored: JSON.parse(localStorage.getItem(DS.Save.KEY)).lin.sur }; }, cav2);
  A(c.sn === '라니스터' && c.osn === '스타크' && c.sur === '로저스', 'continued from the old save: the game runs with fixed surnames (' + c.sn + ', 옛 성 ' + c.osn + ')');
  await ev((id) => { DS.ui.closeAll(); DS.ui.mercInfo(id); }, cav2.bid); await sleep(800);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), h = o.querySelector('.ph2 h2'), pl = o.querySelector('.row.place b'); return { name: h ? h.innerText.replace(/\s+/g, ' ').trim() : '', place: pl ? pl.innerText.replace(/\s+/g, ' ').trim() : '' }; });
  A(c.name && !/라니스터/.test(c.name) && c.place === '기병 가주', 'old save on screen: 「' + c.name + '」, 「' + c.place + '」');
  await shot('old_save_bearer');
  await ev(() => { DS.ui.closeAll(); DS.openLineage('tree'); }); await sleep(900);
  c = await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return { t: o.innerText.replace(/\s+/g, ' '), heads: [].map.call(o.querySelectorAll('h5.lghd'), function (x) { return x.innerText.replace(/\s+/g, ' ').trim(); }).join('|'), sw: document.documentElement.scrollWidth }; });
  A(/보병/.test(c.heads) && !/로저스|라니스터|펜드래곤 가문/.test(c.t) && c.sw <= 390 && !/undefined|NaN/.test(c.t), 'old save family tree: headed 「보병」, no stale house name — ' + c.heads);
  await shot('old_save_tree');
  await ev(() => { var n = document.querySelector('#app .ov .lgn, #app .ov [data-lgp]'); if (n) n.click(); }); await sleep(600);
  await shot('old_save_tree_person');
  await L.closeAll(page);
};
