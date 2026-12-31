// 2.16.0 세월 (years.js): 평화의 창에서 해가 흐르는 동안의 머리 · 태어남과 잠듦의 장면 · 썰 · 끝의 돌아보기
//   H=844 OUT=<폴더> node tools/shot.js tools/t_yr216.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, { cls: 'inf', name: '시험' });
  await L.edit(page, function () {
    DS.houseOpenN(s, 9); DS.mercTidy(s);
    for (var id = 1; id <= DS.EG.last; id++) DS.applyClear(s, DS.scn(id));      // 5.56.1: 맺음은 마지막 판(DS.EG.last)에서 열린다. 번호를 박지 않는다
    ['m_sword', 'm_archer', 'm_sister', 'm_pike', 'm_lancer', 'm_templar'].forEach(function (t, i) { DS.addMerc(s, t, 2 + i % 3, s.hero); DS.addMerc(s, t, 1 + i % 4, 0); });
    var cw = s.mercs.filter(function (x) { return DS.linCanWed(s, { c: s.hero }, { m: x.id }).ok; })[0]; DS.linWed(s, { c: s.hero }, { m: cw.id });
    var now = s.cal.t, Y = DS.AGE.year, hero = s.chars[s.hero], old = function (m, n) { m.by = now - (m.ls - n) * Y - 1; };
    old(hero, 22);      // 맹주는 스물두 해 뒤에 잠든다 (아이가 다 자란 뒤)
    var heads = s.mercs.filter(function (m) { return m.h && m.o && +m.o !== +s.hero && m.id !== cw.id; }); old(heads[0], 1); old(heads[1], 6); old(heads[2], 10);
    var rest = s.mercs.filter(function (m) { return !m.h && m.id !== cw.id; }); old(rest[0], 10); old(rest[1], 10); old(rest[2], 10);
    window.__s0 = JSON.stringify(s);
    DS.egStart(s); s.eg.pass.years = 26;
    window.__s1 = JSON.stringify(s);
  });
  await L.closeAll(page);
  const bad = t => /undefined|NaN|\{|\}|누군가/.test(t || '');
  // ① 조용한 시험에서는 붙지 않는다 (창은 옛 모습 그대로)
  let c = await ev(() => { const s = DS.G.save, o = DS.egPassOpen(s); const r = { yr: !!o.querySelector('.egp.yr'), year: !!o.querySelector('.egclock .egyear'), st: !!s.eg.pass.yr }; DS.ui.closeAll(); return r; });
  A(!c.yr && c.year && !c.st, 'under G.quiet the window is the old one (no header, no save field)');
  // ② 같은 결과: 장면 · 썰을 적으며 흐른 창 = DS.egRunAuto 만 돌린 창
  c = await ev(() => {
    const a = JSON.parse(window.__s1), b = JSON.parse(window.__s1); let n = 0, tales = 0;
    DS.egRunAuto(a, { keep: 'none', call: 'none' });
    DS.yrOpen(b);
    while (b.eg.pass && b.eg.pass.f === 'years' && n++ < 300) { const r = DS.egYear(b); if (!r) break; const p = DS.yrNote(b, r); if (p) tales += p.tales.length; if (r.stop) { const st = r.stop, pk = st.heirs.filter(h => !h.young && !h.soon && (h.raw.opt === 1 || h.raw.opt === 2))[0] || null; if (!DS.egSeat(b, st.ch, pk)) DS.egSeat(b, st.ch, null); continue; } if (r.done) break; }
    const sum = DS.yrSummary(b), bytes = JSON.stringify(b.eg.pass.yr).length; let fixed = true; try { const f = DS.fixSave(JSON.parse(JSON.stringify(b))); fixed = !!(f && f.eg && f.eg.pass && f.eg.pass.yr && f.eg.pass.yr.T.length === b.eg.pass.yr.T.length); const g = JSON.parse(JSON.stringify(b)); g.eg.pass.yr = { T: 'x', B: [null, 'a'], ch: 7, dy: [1], fast: 'y' }; DS.fixSave(g); const g2 = JSON.parse(JSON.stringify(b)); g2.eg.pass.yr = 5; DS.fixSave(g2); fixed = fixed && g2.eg.pass.yr === undefined; } catch (x) { fixed = false; }
    delete b.eg.pass.yr; DS.egRunAuto(b, { keep: 'none', call: 'none' });
    const canon = function cn(x) { if (Array.isArray(x)) return x.map(cn); if (x && typeof x === "object") { const o = {}; Object.keys(x).sort().forEach(k => { o[k] = cn(x[k]); }); return o; } return x; };      // 4.3.3: 열쇠가 적힌 순서는 결과가 아니다 (순서만 달라 가끔 떨어지던 시험)
    return { same: JSON.stringify(canon(a)) === JSON.stringify(canon(b)), tales, bytes, fixed, sum: sum && { born: sum.born.length, dead: sum.nDead, houses: sum.houses.length, tales: sum.tales.length } };
  });
  A(c.same, 'the game result is the same with and without the year notes (presentation only)');
  A(c.tales >= 20 && c.bytes < 20000 && c.fixed, 'anecdotes are picked every year (' + c.tales + ' in 26 years), the save field stays small (' + c.bytes + ' bytes) and broken data is dropped by fixSave');
  A(c.sum && c.sum.houses === 10 && c.sum.tales >= 2 && c.sum.tales <= 3 && c.sum.dead >= 5, 'summary data: ten houses, 2 to 3 best anecdotes ' + JSON.stringify(c.sum));
  // ③ 썰의 글: 150개가 넘고, 짧고, 금지 글자가 없다. 사실에 맞는다 (쉰 번의 창)
  c = await ev(() => {
    const T = DS.YR_TALES, long = T.filter(t => t[2].length > 70).length, dash = T.filter(t => /—|위력/.test(t[2])).length, moods = {}; T.forEach(t => { moods[t[0]] = (moods[t[0]] || 0) + 1; });
    let badN = 0, deadTalk = 0, total = 0, uniq = {}, chains = 0;
    for (let k = 0; k < 6; k++) {
      const b = JSON.parse(window.__s0); b.eg.seed = (b.eg.seed || 1) + k * 7919; DS.egStart(b); b.eg.pass.years = 40; DS.yrOpen(b); let n = 0;
      while (b.eg.pass && b.eg.pass.f === 'years' && n++ < 300) {
        const r = DS.egYear(b); if (!r) break; const p = DS.yrNote(b, r);
        if (p) p.tales.forEach(t => { total++; uniq[t.i] = 1; if (/undefined|NaN|[{}]|누군가/.test(t.t)) badN++; });
        if (r.stop) { const st = r.stop, pk = st.heirs.filter(h => !h.young)[0] || null; if (!DS.egSeat(b, st.ch, pk)) DS.egSeat(b, st.ch, null); continue; } if (r.done) break;
      }
      chains += b.eg.pass.yr.ch.filter(x => x.done).length;
    }
    return { n: T.length, long, dash, moods, badN, total, uniq: Object.keys(uniq).length, chains };
  });
  A(c.n >= 150 && !c.long && !c.dash && Object.keys(c.moods).length >= 6, 'anecdote templates: ' + c.n + ' (' + JSON.stringify(c.moods) + '), all short, no banned glyphs');
  A(c.total >= 150 && !c.badN && c.uniq >= 60 && c.chains >= 3, 'six 40-year windows: ' + c.total + ' anecdotes, ' + c.uniq + ' different templates, ' + c.chains + ' chains paid off, none with an empty slot');
  // ④ 화면: 연출 끔 → 장면 없이 줄과 썰만
  await ev(() => { const st = document.createElement('style'); st.textContent = '#toast { display: none !important; }'; document.head.appendChild(st); });      // 시험 준비가 띄운 알림이 그림을 가리지 않게
  await ev(() => { const s = DS.G.save; DS.YR.demo = true; DS.YR.hold.full = DS.YR.hold.mid = DS.YR.hold.tale = DS.YR.hold.tale2 = 9e5; s.opt.cine = 'off'; window.__seen = 0; DS.egPassOpen(s); });
  await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov.egpass'), h = o.querySelector('.yrh'); return { yr: !!o.querySelector('.egp.yr'), art: !!h.querySelector('.yrh-art canvas'), year: h.querySelector('.egyear').textContent, cn: h.querySelector('.yrh-cn').innerText.replace(/\s+/g, ' '), fam: o.querySelector('.yrh-fam').innerText.replace(/\s+/g, ' '), ctl: [].map.call(o.querySelectorAll('.yrctl button'), b => b.textContent).join('|'), head: o.querySelector('.egph').innerText, sw: document.documentElement.scrollWidth }; });
  A(c.yr && c.art && /^\d+년$/.test(c.year) && /태어난 아이 0/.test(c.cn) && /잠든 이 0/.test(c.cn) && /맹주 시험 \d+살/.test(c.fam) && /짝/.test(c.fam) && c.ctl === '빠르게|끝까지' && c.sw <= 390, 'year header: season art, year, counters, the lord line with ages, two controls ' + JSON.stringify(c).slice(0, 300));
  await shot('header_open');
  for (let i = 0; i < 60; i++) { c = await ev(() => { const s = DS.G.save, o = document.querySelector('.ov.egpass'); if (o && o.querySelector('.yrst:not([hidden])')) window.__seen++; return { d: Object.keys((s.eg.pass.yr || {}).dy || {}).length, t: ((s.eg.pass.yr || {}).T || []).length, y: s.eg.pass.y }; }); if (c.d >= 1 && c.t >= 1) break; await sleep(150); }
  await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov.egpass'), s = DS.G.save; s.opt.cine = 'full'; return { seen: window.__seen, die: !!o.querySelector('.egpl .egy.yrr[class*="k-die"] .gfr canvas'), tale: o.querySelectorAll('.egpl .egy.yrt').length, dead: o.querySelector('.yrh-cn').innerText.replace(/\s+/g, ' '), y: s.eg.pass.y }; });
  A(c.seen === 0 && c.die && c.tale >= 1 && /잠든 이 1/.test(c.dead), 'cinematics off: no scene, the death is a row with a portrait, anecdotes still come, the counter ticks ' + JSON.stringify(c));
  await shot('cine_off_rows');
  // ⑤ 연출 켬: 장면마다 멈추고(시험에서는 길게), 누르면 넘어간다
  const st = () => ev(() => {
    const o = document.querySelector('.ov.egpass'), s = DS.G.save, ps = s.eg.pass; if (!o || !ps) return { gone: true };
    const stg = o.querySelector('.yrst:not([hidden])'), sc = stg && stg.querySelector('.yrsc'), pane = o.querySelector('.egpp'), box = o.querySelector('.egp').getBoundingClientRect(), y = DS.calNow(s).yr, Yr = ps.yr || {};
    const r = stg ? stg.getBoundingClientRect() : null, inn = sc ? sc.querySelector('.yrsc-in') : null;
    return { f: ps.f, y: ps.y, cy: y, stop: !!pane.querySelector('.egstop'), sum: !!pane.querySelector('.yrsum'), grp: !!o.querySelector('.egpl .yrg'), lines: (ps.L || []).filter(l => l.y === y).length, tales: (Yr.T || []).filter(t => t.y === y).length, lastTale: !!(o.querySelector('.egpl').lastElementChild && o.querySelector('.egpl').lastElementChild.classList.contains('yrt')),
      scene: sc ? { cls: sc.className, stg: stg.className, t: sc.innerText, tags: [].map.call(sc.querySelectorAll('.yrsc-tags i'), i => i.textContent), por: !!sc.querySelector('.yrsc-por canvas'), bk: !!sc.querySelector('.yrsc-bk'), chips: sc.querySelectorAll('.yrsc-left .yrch').length, fit: r.left >= box.left - 1 && r.right <= box.right + 1 && r.top >= box.top - 1 && r.bottom <= box.bottom + 1 && r.height > 150, clip: inn.scrollHeight - inn.clientHeight, anim: getComputedStyle(sc.querySelector('.yrsc-nm')).animationName, rect: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] } : null,
      cn: o.querySelector('.yrh-cn') ? o.querySelector('.yrh-cn').innerText.replace(/\s+/g, ' ') : '', sw: document.documentElement.scrollWidth };
  });
  const tap = async () => { const b = await ev(() => { const o = document.querySelector('.ov.egpass'), e = o && (o.querySelector('.yrst:not([hidden])') || o.querySelector('.egpl')), r = e && e.getBoundingClientRect(); return r ? DS.upright.toScreen(r.left + r.width / 2, r.top + Math.min(r.height - 10, 60)) : null; }); if (b) await page.mouse.click(b[0], b[1]); };
  const got = {}; let land = false, calmOn = false;
  for (let i = 0; i < 400; i++) {
    await sleep(330); c = await st(); if (c.gone || c.sum) break;
    if (c.f !== 'years' && !c.scene && !c.stop) { await sleep(300); continue; }
    if (!got.calm && !calmOn && c.cy >= 8 && !c.scene) { calmOn = true; await ev(() => { DS.gfxOpt = DS.gfxOpt || {}; DS.gfxOpt.calm = true; document.documentElement.classList.add('calm'); }); }
    if (got.calm && calmOn) { calmOn = false; await ev(() => { DS.gfxOpt.calm = null; document.documentElement.classList.remove('calm'); }); }
    if (got.calm && !got.lord && !land && c.y >= 19 && !c.scene) { land = true; await page.setViewportSize({ width: 844, height: 390 }); await sleep(500); const w = await ev(() => { const o = document.querySelector('.ov.egpass'), l = o.querySelector('.egpl').getBoundingClientRect(), h = o.querySelector('.yrh').getBoundingClientRect(); return { sw: document.documentElement.scrollWidth, lh: Math.round(l.height), hb: Math.round(h.bottom), lt: Math.round(l.top) }; }); A(w.sw <= 844 && w.lh >= 80 && w.hb <= w.lt, 'landscape: the header shrinks and the list keeps its room ' + JSON.stringify(w)); await shot('land_list'); }
    if (c.scene) {
      const s = c.scene, birth = /\bbirth\b/.test(s.cls), head = s.tags.indexOf('가주') >= 0, lord = s.tags.indexOf('맹주') >= 0;
      await sleep(got.birth && got.head && got.calm && (got.lord || !lord) ? 380 : 1700);      // 글이 차례로 뜬다 · 누름 막이(0.28초)가 지난 뒤에 누른다
      A(!bad(s.t) && s.fit && s.sw !== 0 && c.sw <= (land ? 844 : 390), 'scene fits its box and has no empty slot: ' + s.cls + ' ' + JSON.stringify(s.rect) + ' ' + s.t.replace(/\s+/g, ' ').slice(0, 80));
      A(s.clip <= 2, 'scene text is not cut off (' + s.clip + 'px over) ' + s.cls + ' / ' + s.stg);
      if (birth && !got.birth) {
        got.birth = 1; A(/태어난 아이/.test(s.t) && /(딸|아들)/.test(s.tags.join(' ')) && /가문|보병|기병|비병|해병|창병|궁병|승려|신관|법사|사교/.test(s.tags.join(' ')) && /의 아이/.test(s.t) && s.por && s.chips >= 2 && /full/.test(s.cls) && /누르면 넘어간다/.test(s.t), 'birth scene: baby art, daughter or son, house, both parents as chips, a line of feeling — ' + s.t.replace(/\s+/g, ' ').slice(0, 160));
        A(/태어난 아이 1/.test(c.cn), 'the born counter already shows the new child: ' + c.cn);
        await shot('birth_scene');
      } else if (head && !lord && !got.head) {
        got.head = 1; A(/잠든 이/.test(s.t) && /가문|보병|기병|비병|해병|창병|궁병|승려|신관|법사|사교/.test(s.tags.join(' ')) && /향년 \d+/.test(s.tags.join(' ')) && s.por && /「.+」/.test(s.t) && /깃발을 지켰다|자리에 앉은|자리를 지켰다|처음 든/.test(s.t) && /t-mid|t-full/.test(s.cls), 'death scene of a house head: portrait, house, age, years in the seat, last words — ' + s.t.replace(/\s+/g, ' ').slice(0, 200));
        await shot('death_head_scene');
      } else if (head && calmOn && !got.calm) {
        got.calm = 1; A(/calm/.test(s.stg) && s.anim === 'none', 'calm: the scene still shows, with no motion (' + s.anim + ')');
        await shot('death_calm');
      } else if (lord && !got.lord) {
        got.lord = 1; A(/t-full/.test(s.cls) && /맹주 자리를 지켰다/.test(s.t) && /혼인했다/.test(s.t) && s.chips >= 1 && /남은 이/.test(s.t) || land, 'lord death scene: full card with seat years, marriage, the people left behind — ' + s.t.replace(/\s+/g, ' ').slice(0, 220));
        await shot(land ? 'land_lord_scene' : 'lord_scene');
        if (land) { land = false; await page.setViewportSize({ width: 390, height: 844 }); await sleep(500); const c2 = await st(); A(c2.scene && c2.scene.fit, 'after turning the phone the scene follows the window ' + JSON.stringify(c2.scene && c2.scene.rect)); await shot('lord_scene'); A(/맹주 자리를 지켰다/.test(c2.scene.t) && c2.scene.chips >= 1 && c2.scene.clip <= 2, 'lord death scene (portrait): seat years and the people left behind, nothing cut off'); }
      }
      const y0 = c.cy; await tap(); await sleep(120);
      if (!got.tapped) { await sleep(250); const c3 = await st(); got.tapped = 1; A(!c3.scene || c3.scene.t !== s.t, 'a tap moves the scene on'); }
      continue;
    }
    if (c.stop) { if (!got.stop) { got.stop = 1; await sleep(700); await shot('lord_stop'); } await sleep(700); const ok = await ev(() => { const b = document.querySelector('.egpp .egstop [data-heir]:not([disabled])') || document.querySelector('.egpp .egstop [data-more]'); if (b) b.click(); return !!b; }); A(ok, 'the seat question still comes after the scene'); continue; }
    if (c.grp && !got.many) { got.many = 1; await sleep(500); const g = await ev(() => { const o = document.querySelector('.ov.egpass'), g = o.querySelector('.egpl .yrg'); return { n: g.querySelectorAll('.yrr-p .gfr').length, t: g.innerText.replace(/\s+/g, ' ') }; }); A(g.n >= 3 && /올해 잠든 이 \d/.test(g.t), 'a year with many quiet deaths is grouped into one row with portraits: ' + g.t); await shot('year_many'); }
    if (!got.tales && c.cy >= 11 && c.lines === 0 && c.tales >= 1 && c.lastTale) { got.tales = 1; const t = await ev(() => { const o = document.querySelector('.ov.egpass'), r = o.querySelectorAll('.egpl .egy.yrt'), l = r[r.length - 1]; return { t: l.innerText.replace(/\s+/g, ' '), badge: l.querySelector('b i').textContent }; }); A(t.badge === '썰' && !bad(t.t) && t.t.length > 12, 'a quiet year shows only anecdotes: ' + t.t); await shot('year_tales'); }
    await tap();
    if (got.lord && got.stop && c.y >= 23 && !got.fast) {
      got.fast = 1; await sleep(200);
      const f = await ev(() => { const b = document.querySelector('.yrctl [data-yr="fast"]'); b.click(); return { on: b.getAttribute('aria-pressed'), sv: DS.G.save.eg.pass.yr.fast }; });
      A(f.on === 'true' && f.sv === 1, '「빠르게」 toggles and is remembered in the window');
      await ev(() => { document.querySelector('.yrctl [data-yr="skip"]').click(); });
    }
  }
  A(got.birth && got.head && got.calm && got.lord && got.stop && got.many && got.tales && got.fast, 'saw every kind of year: ' + JSON.stringify(got));
  // ⑥ 끝의 돌아보기
  for (let i = 0; i < 60; i++) { c = await st(); if (c.sum || c.gone) break; await sleep(250); }
  await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov.egpass'), s = DS.G.save, m = o.querySelector('.yrsum'), n = DS.yrCount(s); return { t: m ? m.innerText.replace(/\s+/g, ' ') : '', st: m ? [].map.call(m.querySelectorAll('.yrs-st b'), b => +b.textContent) : [], n, hs: m ? m.querySelectorAll('.yrs-h').length : 0, tl: m ? m.querySelectorAll('.yrs-tale').length : 0, por: m ? m.querySelectorAll('.gfr canvas, .yrbaby canvas').length : 0, ctl: o.querySelector('.yrctl').hidden, sw: document.documentElement.scrollWidth, f: s.eg.pass.f, y: s.eg.pass.y }; });
  A(c.t && c.st[0] === c.n.born && c.st[1] === c.n.grown && c.st[2] === c.n.dead && c.n.born >= 1 && c.n.dead >= 6 && c.hs === 10 && c.tl >= 2 && c.tl <= 3 && c.por >= 6 && !bad(c.t) && c.ctl && c.sw <= 390 && c.y === 26, 'summary: born ' + c.st[0] + ', grown ' + c.st[1] + ', gone ' + c.st[2] + ', ten houses with their heads, ' + c.tl + ' best anecdotes — ' + c.t.slice(0, 200));
  A(/스물여섯 해가 흘렀다/.test(c.t) && /지금의 가문/.test(c.t) && /이 세월의 썰/.test(c.t), 'summary headings in plain words');
  await shot('summary');
  await ev(() => { const p = document.querySelector('.ov.egpass .egpp'); p.scrollTop = p.scrollHeight; }); await sleep(250);
  await shot('summary_end');
  // 다시 열어도 그대로 (줄 · 썰 · 돌아보기)
  c = await ev(() => { const s = DS.G.save, n0 = document.querySelectorAll('.ov.egpass .egpl .egy.yrt').length; DS.ui.closeAll(); const f = DS.fixSave(JSON.parse(JSON.stringify(s))); return { n0, T: s.eg.pass.yr.T.length, fT: f.eg.pass.yr.T.length }; });
  await sleep(600); await ev(() => { DS.egPassOpen(DS.G.save); }); await sleep(800);
  c.after = await ev(() => ({ n: document.querySelectorAll('.ov.egpass .egpl .egy.yrt').length, sum: !!document.querySelector('.ov.egpass .yrsum'), rows: document.querySelectorAll('.ov.egpass .egpl .egy.yrr .gfr canvas, .ov.egpass .egpl .egy.yrr .yrbaby canvas').length }));
  A(c.after.n === c.T && c.fT === c.T && c.after.sum && c.after.rows >= 6, 'reopening the window redraws every row and anecdote from the save, and the summary waits: ' + JSON.stringify(c));
  await sleep(700);
  await ev(() => { document.querySelector('.ov.egpass .yrsum [data-yr="sum"]').click(); }); await sleep(600);
  c = await ev(() => { const s = DS.G.save, o = document.querySelector('.ov.egpass'); return { closed: !s.eg.pass && !!s.eg.roll.length, sum: s.eg.pass ? s.eg.pass.yr.sum : -1, f: s.eg.pass ? s.eg.pass.f : '', gone: !o || !o.querySelector('.yrsum'), pane: o ? o.querySelector('.egpp').innerText.replace(/\s+/g, ' ').slice(0, 60) : '' }; });
  A((c.closed || (c.f === 'hand' && c.sum === 1)) && c.gone, '「다음」 closes the summary and finishes or waits for succession (' + c.f + ': ' + c.pane + ')');
  await shot('after_summary');
  // 창을 끝까지 (정책대로) — 창과 함께 세월의 칸도 지워진다
  c = await ev(() => { const s = DS.G.save; DS.ui.closeAll(); DS.YR.demo = false; const r = DS.egRunAuto(s, { keep: 'none', call: 'none' }); DS.ui.persist(); let ok = true; try { DS.fixSave(JSON.parse(JSON.stringify(s))); } catch (x) { ok = false; } return { pass: !!s.eg.pass, ok, r: !!r }; });
  A(!c.pass && c.ok, 'the window closes cleanly and the save loads');
};
