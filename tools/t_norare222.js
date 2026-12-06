// 2.22.0 시험: 제목 「따끄쎄이버」 · 옛 맹주 「최초의 용사 김철수」 (먼동이라는 이름은 이야기 글에서 사라졌다) · 희귀 등급이 아예 없다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_norare222.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  // ── 첫 화면의 제목 ──
  let c = await ev(() => { var h = document.querySelector('.logo'), k = h && h.querySelector('.lg-ko'), r = k ? k.getBoundingClientRect() : null; return { t: document.title, logo: k ? k.textContent : '', han: !!document.querySelector('.logo .lg-han'), w: r ? r.width : 0, l: r ? r.left : 0, vw: innerWidth, sw: document.documentElement.scrollWidth }; });
  await shot('title');
  A(c.t === '따끄쎄이버' && c.logo === '따끄쎄이버' && !c.han, 'the title is 따끄쎄이버 (tab and logo), no old 한자 tag ' + JSON.stringify(c));
  A(c.w > 150 && c.l >= 0 && c.l + c.w <= c.vw && c.sw <= c.vw, 'the logo fits on one line inside 390px ' + JSON.stringify(c));
  // ── 이야기 글에 「먼동」이 이름으로 남지 않았다 (해 뜨는 말 「먼동이 텄다」 하나와 신관 기술 글은 낱말 그대로) ──
  c = await ev(() => {
    var bad = [], seen = new Set();
    var walk = function (v, path, d) {
      if (d > 7 || v == null) return;
      if (typeof v === 'string') { if (/먼동/.test(v) && !/먼동이 텄다|먼동이 트고|먼동의 고리|먼동 \d/.test(v)) bad.push(path + ': ' + v.slice(0, 60)); return; }
      if (typeof v !== 'object' || seen.has(v)) return; seen.add(v);
      for (var k in v) { if (!Object.prototype.hasOwnProperty.call(v, k)) continue; try { walk(v[k], path + '.' + k, d + 1); } catch (e) {} }
    };
    ['STORY', 'SAY', 'LORE', 'FINAL_TXT', 'ENDGAME', 'ZONES', 'SKILLS', 'UNIQ', 'GEN_TXT', 'STAND_TXT', 'CAMP', 'SAYS', 'TALK', 'NPC'].forEach(function (k) { if (DS[k]) walk(DS[k], k, 0); });
    Object.keys(DS).forEach(function (k) { var v = DS[k]; if (v && typeof v === 'object' && !Array.isArray(v) && k !== 'NOTES' && !/^skfx|^SKFX|^G$|^Sim$|^ui$/.test(k)) walk(v, k, 0); });
    var say = DS.say ? String(DS.say('dawn', '')) : '';
    return { bad: bad.slice(0, 8), n: bad.length, who: DS.STORY2_FINAL ? '' : '', say: say };
  });
  A(c.n === 0, 'no story text still calls him 먼동 ' + JSON.stringify(c.bad));
  // ── 희귀가 없다 ──
  c = await ev(() => ({ g3: DS.GRADES[3].name, mul3: DS.GRADES[3].mul === DS.GRADES[4].mul, gm: DS.BN.gmul[3] === DS.BN.gmul[4], cast: DS.CAST_G, gn: DS.gradeNum(3), col: DS.gradeCol(3) === DS.gradeCol(4),
    ret: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (t) { return DS.RET_RG(t); }).join(),
    names: [1, 2, 4, 5].map(function (g) { return DS.GRADES[g].name; }).join() }));
  A(c.g3 === '영웅' && c.mul3 && c.gm && c.cast === 4 && c.gn === 4 && c.col && c.names === '일반,고급,영웅,전설' && !/3/.test(c.ret), 'grade 3 is gone: any stray 3 reads and counts as 영웅, the fixed grade is 영웅, returnees skip 3 ' + JSON.stringify(c));
  // 새 판: 맹주 · 아홉 집 가주 · 막사 누구도 희귀가 아니다 · 아이의 잠재력은 3 이 없고 평균은 그대로
  c = await ev(() => {
    var s = DS.newSave('새판', 'inf'), g = [];
    s.mercs.forEach(function (m) { g.push(m.g); }); for (var k in s.chars) if (s.chars[k].ps) g.push(s.chars[k].ps.g);
    var pots = [0, 0, 0, 0, 0, 0], sp = { k: 'm', id: 1 }; var mk = function (gg) { var t = DS.newSave('아이', 'inf'); var m = DS.addMerc(t, DS.baseMercTypes('inf')[0], gg, 0); return { t: t, m: m }; };
    var sum = 0, n = 0;
    for (var gg = 1; gg <= 5; gg++) { if (gg === 3) continue; var o = mk(gg); for (var i = 0; i < 400; i++) { var p = DS.potOf(o.t, { k: 'm', id: o.m.id, m: o.m.id }, Math.random(), false); pots[p]++; sum += p; n++; } }
    var add3 = mk(3).m.g;
    return { g: g, any3: g.indexOf(3) >= 0, pots: pots, avg: +(sum / n).toFixed(2), add3: add3 };
  });
  A(!c.any3 && c.g.indexOf(4) >= 0, 'a new game has no 희귀 (lord and house heads start at 영웅) ' + JSON.stringify(c.g));
  A(c.pots[3] === 0 && c.add3 === 4, 'a child is never 3 (it becomes 고급 or 영웅), and addMerc turns a stray 3 into 영웅 ' + JSON.stringify(c));
  // 옛 저장: 희귀는 모두 영웅으로 (사람 기록 어디에 있든)
  await L.newGame(page, { cls: 'inf', name: '옛판' });
  c = await ev(() => {
    var t = JSON.parse(JSON.stringify(DS.G.save)); t.ver = '2.21.0';
    (t.mercs || []).forEach(function (m) { m.g = 3; }); for (var k in t.chars) if (t.chars[k].ps) t.chars[k].ps.g = 3;
    t.fallen = [{ n: '옛사람', g: 3, cls: 'inf', L: 5 }];
    var P = t.lin && t.lin.P || {}; for (var q in P) { P[q].g = 3; if (P[q].snap) P[q].snap.g = 3; }
    var s = DS.Save.read(JSON.stringify(t)), left = [];
    (s.mercs || []).forEach(function (m) { if (m.g === 3) left.push('m'); }); for (var k2 in s.chars) if (s.chars[k2].ps && s.chars[k2].ps.g === 3) left.push('ps');
    (s.fallen || []).forEach(function (f) { if (f.g === 3) left.push('f'); }); var P2 = s.lin && s.lin.P || {}; for (var q2 in P2) { if (P2[q2].g === 3 || (P2[q2].snap && P2[q2].snap.g === 3)) left.push('P'); }
    return { left: left, n: (s.mercs || []).length, g4: (s.mercs || []).filter(function (m) { return m.g === 4; }).length };
  });
  A(!c.left.length && c.g4 === c.n, 'an old save with 희귀 everywhere loads with every 희귀 turned into 영웅 ' + JSON.stringify(c));
  // 화면 어디에도 「희귀」가 없다: 부대 · 인물 · 영웅관 · 도움말
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; });
  const txt = [];
  for (const tab of ['party', 'people', 'help']) {
    await ev((tab) => { DS.ui.closeAll(); DS.G.quiet = true; if (DS.ui.openMenu) DS.ui.openMenu(tab); else document.querySelector('#btnMenu, [data-menu]') && document.querySelector('#btnMenu, [data-menu]').click(); }, tab);
    await sleep(500);
    txt.push(await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText : ''; }));
  }
  await ev(() => { DS.ui.closeAll(); DS.openShop('merc'); }); await sleep(400);
  await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(), b = o && o.querySelector('[data-pfold="rates"]'); if (b) b.click(); }); await sleep(300);
  txt.push(await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o ? o.innerText : ''; }));
  await shot('hall_rates');
  A(!txt.some(t => /희귀/.test(t)), 'no screen says 희귀 (party, people, help, hero hall)');
};
