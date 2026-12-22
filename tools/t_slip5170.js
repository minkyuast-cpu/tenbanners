// 따끄쎄이버 — 5.17.0 「도감이 먼저 온다」 검사: 싸움이 붙으면 도감 쪽지가 먼저 온다 · 처음 잡음과 약점 확인은 금빛 쪽지 · 쪽지는 누름을 가로채지 않는다 · 쪽지를 보고 도감소를 열면 그 칸이 펼쳐져 있다 · 마을 단추의 「새 기록」
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const vp = page.viewportSize();
  await L.newGame(page, { cls: 'inf', name: '김쪽지' }); await L.closeAll(page);
  await ev(() => { DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.time = 100; s.pmail = []; s.news = []; s.cineQ = []; });
  // ① 쪽지에 적을 것: 처음 보는 몬스터 · 잡는 중 · 약점을 아는 몬스터 · 처음 잡음 · 약점 확인
  let c = await ev(() => { const K = DS.PLAY.dex.know, f = (n, why, g) => DS.dexSlipInfo({ dex: n ? { goblin: n } : {} }, 'goblin', why, g), nm = DS.ENEMIES.goblin.name;
    return { K, nm, a: f(0, 'meet'), b: f(7, 'meet'), d: f(K, 'meet'), e: f(1, 'first', 60), w: f(K, 'weak'), none: DS.dexSlipInfo({}, 'no_such', 'meet'), weak: DS.dexWeak('goblin') }; });
  A(c.a.name === '???' && c.a.tag === '처음 보는 몬스터' && c.a.bar && c.a.pct === 0 && c.b.name === c.nm && c.b.line === '약점까지 7 / ' + c.K && c.b.bar && c.none === null, 'an unmet kind hides its name, a kind in progress shows 「' + c.b.line + '」');
  A(c.d.line && c.weak.indexOf(c.d.line) === 0 && !c.d.bar && c.e.tag === '새 기록' && /^골드 \+60 · 약점까지 1 \/ /.test(c.e.line) && c.w.tag === '약점 확인' && c.w.line === c.d.line, 'a known kind shows its weak point (「' + c.d.line + '」), first kills and weak points have their own slips');
  c = await ev(() => { const mk = v => { const s = { dxn: v }; DS.dexSlipFix(s); return s.dxn; }; const many = Object.keys(DS.ENEMIES).slice(0, 20);
    return { bad: [mk('x'), mk({}), mk([]), mk([1, null, 'no_such'])], dup: mk(['goblin', 'goblin', 'slime']), many: mk(many).length, keep: DS.SLIP.keep }; });
  A(c.bad.every(x => x === undefined) && c.dup.join() === 'goblin,slime' && c.many === c.keep, 'the save field is cleaned: broken values go, repeats go, at most ' + c.keep + ' stay');
  // ② 들판에서 싸움이 붙으면 쪽지가 온다 (누르지 않아도)
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2600); await L.closeAll(page);
  A(await ev(() => !DS.dexSlipNow() && (!document.getElementById('dexslip') || document.getElementById('dexslip').hidden)), 'nothing shows before a fight');
  const type = await ev(() => { const sim = DS.G.sim, e = sim.units.filter(u => u.side === 'enemy' && u.grp != null && !u.boss && !u.fb && !u.nmk && !u.dead)[0]; sim.rouse(e); return e.type; });
  await L.sleep(700);
  const box = () => ev(() => { const b = document.getElementById('dexslip'); if (!b || b.hidden) return null; const r = b.getBoundingClientRect(), m = document.getElementById('mini'), mr = m && !m.hidden ? m.getBoundingClientRect() : null, g = document.getElementById('giftBtn'), gr = g && !g.hidden && g.offsetWidth ? g.getBoundingClientRect() : null, tp = document.getElementById('top').getBoundingClientRect();
    const hit = q => !!q && r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top;
    return { cls: b.className, txt: b.innerText.replace(/\n/g, ' | '), pic: !!b.querySelector('.dsi canvas'), w: Math.round(r.width), h: Math.round(r.height), inside: r.left >= 0 && r.right <= innerWidth && r.top >= tp.bottom - 1, mini: hit(mr), mail: hit(gr), wide: b.scrollWidth > b.clientWidth + 1, small: [...b.querySelectorAll('em,b,small')].some(x => parseFloat(getComputedStyle(x).fontSize) < 12), now: DS.dexSlipNow() }; });
  c = await box();
  A(c && /ds-meet/.test(c.cls) && /ds-new/.test(c.cls) && /in/.test(c.cls) && /처음 보는 몬스터 \| \?\?\? \| /.test(c.txt) && c.pic && c.now.type === type, 'the first fight brings a slip with a shadow and no name (' + (c && c.txt) + ')');
  A(c.inside && !c.mini && !c.mail && !c.wide && !c.small && c.h >= 44, 'the slip sits on the screen clear of the small map and the mail button (' + c.w + '×' + c.h + ')');
  await shot('slip_meet');
  // 같은 들판에서 같은 종류와 또 붙어도 다시 뜨지 않는다
  const idle = async () => { for (let i = 0; i < 60 && await ev(() => !!DS.dexSlipNow()); i++) await L.sleep(300); await L.sleep(300); };
  await idle();
  await ev(t => { const sim = DS.G.sim; sim.units.filter(u => u.side === 'enemy' && u.type === t && !u.aggro && !u.dead).slice(0, 3).forEach(u => sim.rouse(u)); }, type);
  await L.sleep(500);
  c = await box();
  A(!c || c.now.type !== type, 'the same kind does not send a second slip on the same field');
  await idle();
  // ③ 처음 잡으면 금빛 쪽지: 이름과 골드. 한 줄 알림은 뜨지 않는다. 새 기록으로 남는다
  await ev(() => { const t = document.querySelector('#toast'); if (t) t.textContent = ''; });
  c = await ev(t => { const sim = DS.G.sim, me = sim.cmds()[0], w = sim.units.filter(u => u.side === 'enemy' && u.type === t && !u.dead)[0], g0 = DS.G.save.gold; sim.hurt(w, 9e9, me, {}); return { g0 }; }, type);
  await L.sleep(700);
  const first = await box(), st = await ev(t => ({ n: DS.G.save.dex[t], dxn: DS.dexFresh(DS.G.save), nm: DS.ENEMIES[t].name, toast: (document.querySelector('#toast') || {}).textContent || '', later: (DS.G.laterQ || []).map(x => x[0]).join(' / ') }), type);
  A(first && /ds-first/.test(first.cls) && !/ds-new/.test(first.cls) && first.txt.indexOf('새 기록 | ' + st.nm + ' | 골드 +') === 0 && st.n === 1 && st.dxn.join() === type, 'the first kill brings a gold slip with the name and the gold (' + (first && first.txt) + ')');
  A(!/처음 잡았다/.test(st.toast + st.later) && first.inside && !first.mini && !first.wide, 'the old one-line notice does not show as well');
  await shot('slip_first');
  // ④ 서른 마리째: 약점 확인
  await idle();
  await ev(t => { const s = DS.G.save, sim = DS.G.sim, me = sim.cmds()[0]; s.dex[t] = DS.PLAY.dex.know - 1; s.dxn = []; const w = sim.units.filter(u => u.side === 'enemy' && u.type === t && !u.dead)[0]; sim.hurt(w, 9e9, me, {}); }, type);
  await L.sleep(700);
  c = await box(); const weak = await ev(t => DS.dexWeak(t).split('. ').slice(0, 2).join('. '), type);
  A(c && /ds-weak/.test(c.cls) && c.txt === '약점 확인 | ' + st.nm + ' | ' + weak && c.inside && !c.mini && !c.wide, 'the thirtieth kill brings the weak point (' + (c && c.txt) + ')');
  await shot('slip_weak');
  // ⑤ 쪽지는 누름을 가로채지 않는다 (그 밑의 지도가 눌린다). 쪽지를 보고 도감소를 열면 그 칸이 펼쳐져 있다
  c = await ev(() => { const b = document.getElementById('dexslip'), r = b.getBoundingClientRect(), top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { through: !!top && top !== b && !b.contains(top), under: top && (top.id || top.tagName), pe: getComputedStyle(b).pointerEvents, tag: b.tagName }; });
  A(c.through && c.pe === 'none' && c.tag === 'DIV', 'the slip lets taps through to the map under it (' + c.under + ')');
  await ev(() => { DS.dexHallOpen('mon'); }); await L.sleep(600);
  c = await ev(t => { const h = document.querySelector('.ov.dxhall:not(.ghost)'); if (!h) return null; const on = h.querySelector('.dxt.on'), sel = h.querySelector('.dexsel'), card = h.querySelector('[data-mdx="' + t + '"]'), sb = h.querySelector('.sb').getBoundingClientRect(), r = sel && sel.getBoundingClientRect();
    return { tab: on && on.dataset.dxt, sel: sel ? sel.innerText.replace(/\n/g, ' | ') : '', open: card && card.getAttribute('aria-expanded'), fresh: card && card.classList.contains('dxnew') && !!card.querySelector('.dxnewt'), seen: !!r && r.top >= sb.top - 1 && r.bottom <= sb.bottom + 1, dxn: DS.dexFresh(DS.G.save).length, slip: !document.getElementById('dexslip').hidden }; }, type);
  A(c && c.tab === 'mon' && c.open === 'true' && c.sel.indexOf(st.nm) === 0 && /약점: /.test(c.sel) && c.seen, 'opening the dex hall after the gold slip shows that entry already open (' + (c && c.sel.slice(0, 40)) + ')');
  A(c.fresh && c.dxn === 0, 'the entry wears the new mark and the list of new records is emptied once seen');
  await shot('slip_open');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑥ 마을의 도감소 단추에 「새 기록」: 열면 가장 새 칸이 먼저 펼쳐져 있다
  await ev(() => { const s = DS.G.save; s.dex.slime = 1; s.dex.goblin = 3; s.dxn = ['slime', 'goblin']; DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(1500); await L.closeAll(page);
  await page.waitForSelector('[data-twd="dxh"] .twtb');
  c = await ev(() => { const b = document.querySelector('[data-twd="dxh"]'), t = b.querySelector('.twtb'); return { t: t.textContent, fit: t.scrollWidth <= t.clientWidth + 1, hot: b.classList.contains('hot'), all: [...document.querySelectorAll('.twtb')].every(x => x.scrollWidth <= x.clientWidth + 1) }; });
  A(c.t === '새 기록 2' && c.fit && c.hot && c.all, 'the dex hall tile in town says 「' + c.t + '」');
  await shot('slip_town');
  await page.click('[data-twd="dxh"]'); await L.sleep(700);
  c = await ev(() => { const h = document.querySelector('.ov.dxhall:not(.ghost)'), marks = [...h.querySelectorAll('.dexc.dxnew')].map(b => b.dataset.mdx).sort(), cur = h.querySelector('.dexc[aria-expanded="true"]'), sel = h.querySelector('.dexsel');
    return { marks: marks.join(), cur: cur && cur.dataset.mdx, sel: sel ? sel.innerText.split('\n')[0] : '', nm: DS.ENEMIES.goblin.name, dxn: DS.dexFresh(DS.G.save).length, bad: [...h.querySelectorAll('.dxnewt')].some(x => parseFloat(getComputedStyle(x).fontSize) < 11) }; });
  A(c.marks === 'goblin,slime' && c.cur === 'goblin' && c.sel === c.nm && c.dxn === 0 && !c.bad, 'opening the hall marks both new entries and the newest one is already open');
  await shot('slip_hall');
  await ev(() => DS.ui.closeAll()); await L.sleep(700);
  A(await ev(() => !document.querySelector('[data-twd="dxh"] .twtb')), 'the tile is plain again after the entries were seen');
  // 다시 열면 표도 펼친 칸도 없다
  await page.click('[data-twd="dxh"]'); await L.sleep(600);
  A(await ev(() => { const h = document.querySelector('.ov.dxhall:not(.ghost)'); return !h.querySelector('.dxnew') && !h.querySelector('.dexsel'); }), 'a second visit shows no marks and opens nothing by itself');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // ⑦ 좁은 화면 (320): 쪽지와 마을 단추의 글이 넘치지 않는다
  await page.setViewportSize({ width: 320, height: 640 }); await L.sleep(400);
  await ev(() => { DS.G.save.dxn = ['slime', 'goblin']; }); await page.waitForSelector('[data-twd="dxh"] .twtb', { timeout: 8000 }); await L.sleep(300);
  c = await ev(() => { const t = document.querySelector('[data-twd="dxh"] .twtb'); return t ? { t: t.textContent, fit: t.scrollWidth <= t.clientWidth + 1 } : null; });
  A(c && c.fit, 'at 320 wide the tile label fits (' + (c && c.t) + ')');
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2400); await L.closeAll(page);
  await ev(() => { DS.G.save.dex.goblin = DS.PLAY.dex.know; DS.dexSlipPush('goblin', 'weak'); }); await L.sleep(500);
  c = await box();
  A(c && c.inside && !c.mini && !c.mail && !c.wide && !c.small, 'at 320 wide the slip fits beside the small map (' + (c && c.w + '×' + c.h + ' ' + c.txt) + ')');
  await shot('slip_320');
  await page.setViewportSize(vp); await L.sleep(300);
  // ⑧ 약점을 아는 종류는 한 번만 · 시나리오에서는 마주침 쪽지가 뜨지 않는다
  await L.sleep(4200);
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(900);
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2400); await L.closeAll(page);
  const kinds = await ev(() => { const sim = DS.G.sim, s = DS.G.save, K = DS.PLAY.dex.know; delete s.dxn; sim.units.filter(u => u.side === 'enemy' && u.grp != null && !u.boss && !u.fb && !u.nmk).forEach(u => { s.dex[u.type] = K; }); const es = sim.units.filter(u => u.side === 'enemy' && u.grp != null && !u.boss && !u.fb && !u.nmk && !u.dead), kinds = [...new Set(es.map(u => u.type))]; es.forEach(u => sim.rouse(u)); return kinds; });
  await L.sleep(500);
  const one = await box();
  A(one && /ds-meet/.test(one.cls) && !/약점까지/.test(one.txt) && !/ds-new/.test(one.cls), 'a kind whose weak point is known shows it at once (' + (one && one.txt) + ')');
  await ev(() => { DS.dexHallOpen('mon'); }); await L.sleep(600);
  c = await ev(() => { const h = document.querySelector('.ov.dxhall:not(.ghost)'), cur = h && h.querySelector('.dexc[aria-expanded="true"]'); return { cur: cur && cur.dataset.mdx, marks: h ? h.querySelectorAll('.dxnew').length : -1 }; });
  A(c.cur === one.now.type && c.marks === 0, 'opening the hall right after a meeting slip opens that entry, with no new mark (' + c.cur + ')');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  await ev(() => { DS.ui.closeAll(); DS.enterZone('haemil'); }); await L.sleep(900);
  await L.sleep(3600 * Math.min(3, kinds.length));
  await ev(() => { DS.ui.closeAll(); DS.enterZone('dawn'); }); await L.sleep(2400); await L.closeAll(page);
  await ev(k => { const sim = DS.G.sim; sim.units.filter(u => u.side === 'enemy' && k.indexOf(u.type) >= 0 && !u.dead).forEach(u => sim.rouse(u)); }, kinds);
  await L.sleep(500);
  A(!(await box()), 'known kinds are shown once, not on every visit');
  await ev(() => { DS.G.save.dex = {}; DS.startScenario(DS.scn(1)); }); await L.sleep(1200); await L.skipStory(page, 5); await L.sleep(1500);
  await ev(() => { const sim = DS.G.sim; sim.units.filter(u => u.side === 'enemy' && !u.dead).forEach(u => sim.rouse(u)); }); await L.sleep(600);
  A(!(await box()) && (await ev(() => !DS.dexSlipNow())), 'scenario fights send no meeting slips');
  console.log('PASS t_slip5170');
};
