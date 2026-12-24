// 「인연 기록」 (bondrecord.js): 맺은 인연을 세고 칭호를 준다. 보여 주기만 한다 (싸움의 숫자와 저장 칸은 그대로).
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  const BAD = /[—–]|위력|undefined|NaN/, BAD2 = /대장(?!간|장)/;
  await L.newGame(page, { cls: 'inf', plain: true }); await L.closeAll(page);
  // ① 표: 전체 수는 게임의 표에서 읽는다. 칭호는 올라가는 차례다
  let c = await ev(() => { const s = DS.G.save, st = DS.brState(s), T = DS.BR_TITLES;
    return { h: DS.WI_BOND.length, w: DS.WI_WORK.length, d: DS.WI_DUO.length, all: st.all, kinds: st.kinds.map(k => k.k + ':' + k.got + '/' + k.of).join(' '), n: st.n, at: st.at, title: st.title, next: st.next, left: st.left, pct: st.pct,
      T: T.map(t => t.n + ' ' + t.t), up: T.every((t, i) => t.n >= 1 && (!i || t.n > T[i - 1].n)), names: T.map(t => t.t).join(' '), uniq: new Set(T.map(t => t.t)).size === T.length, wtr: 'wtr' in s, v: s.v }; });
  A(c.h > 0 && c.w > 0 && c.d > 0 && c.all === c.h + c.w + c.d && c.kinds === 'hid:0/' + c.h + ' work:0/' + c.w + ' duo:0/' + c.d, 'totals come from the tables: hidden ' + c.h + ' + work ' + c.w + ' + duo ' + c.d + ' = ' + c.all);
  A(c.T.length >= 5 && c.T.length <= 6 && c.up && c.uniq && !BAD.test(c.names) && !BAD2.test(c.names), 'title steps: ' + c.T.join(' / '));
  const top = +c.T[c.T.length - 1].split(' ')[0], all = c.all, steps = c.T.map(t => ({ n: +t.split(' ')[0], t: t.replace(/^\d+ /, '') }));
  A(steps[0].n === 1 && top <= all && top * 3 >= all, 'the first title comes with the first bond and the top one (' + top + ') can be reached but is far (of ' + all + ')');
  A(!c.wtr && c.n === 0 && c.at === -1 && c.title === '' && c.next === steps[0].t && c.left === 1 && c.pct === 0, 'an empty save has no bond and no title yet (next 「' + c.next + '」)');
  // ② 한 가지씩 하나 · 칭호마다 그 수에서 · 이상한 값은 세지 않는다
  c = await ev(() => { const s = DS.G.save, keep = s.wtr, out = {}, K = DS.WI_BOND.concat(DS.WI_WORK, DS.WI_DUO).map(b => b.k), T = DS.BR_TITLES;
    s.wtr = [DS.WI_BOND[0].k, DS.WI_WORK[0].k, DS.WI_DUO[0].k]; let st = DS.brState(s); out.one = st.kinds.map(k => k.got).join('/') + ' ' + st.n;
    out.at = T.map(t => { s.wtr = K.slice(0, t.n); const a = DS.brState(s); s.wtr = K.slice(0, t.n - 1); const b = DS.brState(s); return { n: a.n, t: a.title, want: t.t, before: b.title, left: b.left, nextB: b.next, sum: a.kinds.reduce((x, k) => x + k.got, 0) }; });
    s.wtr = K.slice(); st = DS.brState(s); out.full = { n: st.n, title: st.title, next: st.next, left: st.left, pct: st.pct, kinds: st.kinds.every(k => k.got === k.of) };
    s.wtr = [K[0], K[0], 'nope', 7, null, K[1]]; st = DS.brState(s); out.junk = st.n;
    s.wtr = 'x'; out.str = DS.brState(s).n; out.nul = DS.brState(null).n;
    if (keep === undefined) delete s.wtr; else s.wtr = keep; return out; });
  A(c.one === '1/1/1 3', 'one bond of each kind counts one each, three in all (' + c.one + ')');
  A(c.at.every((r, i) => r.n === steps[i].n && r.sum === r.n && r.t === r.want && r.before === (i ? steps[i - 1].t : '') && r.left === 1 && r.nextB === r.want), 'each title starts exactly at its number: ' + c.at.map(r => r.n + ' ' + r.t).join(', '));
  A(c.full.n === all && c.full.title === steps[steps.length - 1].t && c.full.next === '' && c.full.left === 0 && c.full.pct === 100 && c.full.kinds, 'with every bond formed the count is ' + c.full.n + ' / ' + all + ' and the bar is full');
  A(c.junk === 2 && c.str === 0 && c.nul === 0, 'doubled or broken keys in the save are not counted (' + c.junk + ', ' + c.str + ', ' + c.nul + ')');
  // ③ 옛 저장: 그 칸이 없어도 그대로 읽히고 0 으로 보인다. 기록을 본다고 저장이 바뀌지 않는다
  c = await ev(() => { const raw = JSON.parse(JSON.stringify(DS.G.save)); delete raw.wtr; const v0 = raw.v, s2 = DS.fixSave(raw), before = JSON.stringify(s2), st = DS.brState(s2), html = DS.brStripHtml(s2), after = JSON.stringify(s2);
    return { ok: !!s2, v: s2 && s2.v === v0, n: st.n, same: before === after, has: 'wtr' in s2, strip: html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), keys: Object.keys(s2).filter(k => /^br/i.test(k)) }; });
  A(c.ok && c.v && c.n === 0 && c.same && !c.has && !c.keys.length && /인연 0 \/ 전체/.test(c.strip), 'an old save without the field loads unchanged and shows zero (「' + c.strip + '」)');
  // ④ 도감 맨 위의 띠
  const give = ids => ev(ids => { const s = DS.G.save; s.gotMail = (s.gotMail || []).concat((DS.GIFT_MAIL || []).map(g => g.id)); delete s.pmail;
    ids.forEach(id => { const w = DS.WI[id], m = DS.addMerc(s, 'm_sword', 5, 0); m.o = 0; m.sb = 1; m.wi = id; m.n = w.n; if (!s.wi || typeof s.wi !== 'object') s.wi = { p: 0, t: 0, o: {}, h: [] }; s.wi.o = s.wi.o || {}; s.wi.o[id] = { n: 1, live: 1 }; });
    DS.mercTidy(s); }, ids);
  const openDex = async () => { await ev(() => { DS.ui.closeAll(); DS.wiDexOpen(); }); await L.sleep(800); };
  const strip = () => ev(() => { const o = document.querySelector('.widex'), list = o && o.querySelector('.wilist'), b = list && list.querySelector('.brstrip'); if (!b) return null; const r = b.getBoundingClientRect(), bar = b.querySelector('.brbar > i'), sb = o.closest('.sb') || o;
    return { first: list.firstElementChild === b, n: list.querySelectorAll('.brstrip').length, boxes: list.querySelectorAll('.wbbox').length, t: b.innerText.replace(/\s+/g, ' ').trim(), h: Math.round(r.height), w: Math.round(r.width), in: r.left >= 0 && r.right <= innerWidth + 0.5, wide: b.scrollWidth > b.clientWidth + 1 || sb.scrollWidth > sb.clientWidth + 1,
      clip: [...b.querySelectorAll('b, .brn')].some(e => e.scrollWidth > e.clientWidth + 1), bar: bar ? bar.style.width : '', barH: Math.round(b.querySelector('.brbar').getBoundingClientRect().height), btns: list.querySelectorAll('[data-brec]').length, hidden: b.hidden, tag: b.tagName }; });
  await openDex(); c = await strip();
  A(c && c.first && c.n === 1 && c.btns === 1 && c.boxes === 3 && c.tag === 'BUTTON', 'the dex list starts with one strip and keeps its three bond boxes');
  A(/칭호/.test(c.t) && /아직 없어요/.test(c.t) && new RegExp('인연 0 / 전체 ' + all).test(c.t) && c.bar === '0%' && c.h >= 44 && c.in && !c.wide && !c.clip && !BAD.test(c.t), 'with no bond it reads 「' + c.t + '」 (' + c.w + '×' + c.h + ')');
  await ev(() => { const s = DS.G.save; s.wtr = [DS.WI_BOND[0].k, DS.WI_WORK[0].k, DS.WI_DUO[0].k, DS.WI_WORK[1].k]; });
  await openDex(); c = await strip();
  A(c && new RegExp(steps[1].t).test(c.t) && new RegExp('인연 4 / 전체 ' + all).test(c.t) && c.bar === Math.round((4 - steps[1].n) / (steps[2].n - steps[1].n) * 100) + '%' && c.h >= 44 && c.barH <= 6 && !c.wide && !c.clip, 'with four bonds it reads 「' + c.t + '」 and the thin bar is at ' + c.bar);
  await shot('strip');
  // 찾는 동안에는 띠를 접는다
  c = await ev(async () => { const list = document.querySelector('.widex .wilist'), inp = list.querySelector('input'), b = list.querySelector('.brstrip'); inp.value = '이순신'; inp.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 400)); const hid = b.hidden && b.getBoundingClientRect().height === 0;
    inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 400)); return { hid, back: !b.hidden && b.getBoundingClientRect().height >= 44 }; });
  A(c.hid && c.back, 'while searching the strip folds away with the bond boxes and comes back after');
  // ⑤ 누르면 작은 창: 세 가지와 칭호의 걸음. 숨은 인연은 맺기 전에는 이름이 없다
  const sheet = () => ev(() => { const o = document.querySelector('.ov.brov:not(.ghost)'); if (!o) return null; const sh = o.querySelector('.sheet'), r = sh.getBoundingClientRect(), sb = o.querySelector('.sb'), btn = o.querySelector('[data-close]').getBoundingClientRect(), t = o.innerText.replace(/\s+/g, ' ');
    const seen = DS.G.save.wtr || [], hid = DS.WI_BOND.filter(b => seen.indexOf(b.k) < 0), names = n => t.indexOf(n) >= 0;
    return { t, head: o.querySelector('.sh').innerText.replace(/\s+/g, ' '), kinds: [...o.querySelectorAll('.brkind')].map(k => k.querySelector('b').innerText + ' ' + k.querySelector('strong').innerText), q: o.querySelectorAll('[data-brkind=hid] p span:not(.on)').length, qt: [...o.querySelectorAll('[data-brkind=hid] p span:not(.on)')].every(e => e.innerText === '???'),
      chips: [...o.querySelectorAll('.brkind p span.on')].map(e => e.innerText), leakN: hid.filter(b => names(b.n)).map(b => b.k), leakF: hid.filter(b => names(b.fl)).map(b => b.k), leakW: hid.filter(b => b.ids.some(id => names(DS.WI[id].n)) || (b.lord && names(b.lord))).map(b => b.k), hidLeft: hid.length,
      steps: [...o.querySelectorAll('.brsteps li')].map(li => (li.classList.contains('on') ? 'on ' : li.classList.contains('next') ? 'next ' : '- ') + li.innerText.replace(/\s+/g, ' ').trim()), panel: o.querySelector('.brpanel').innerText.replace(/\s+/g, ' '),
      fit: r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= 0 && r.bottom <= innerHeight + 0.5, wide: sb.scrollWidth > sb.clientWidth + 1 || sh.scrollWidth > sh.clientWidth + 1 || [...o.querySelectorAll('.brkind, .brsteps li, .brpanel, .sh')].some(e => e.scrollWidth > e.clientWidth + 1),
      btnH: Math.round(btn.height), btnIn: btn.bottom <= innerHeight + 0.5 && btn.top >= 0, scroll: sb.scrollHeight > sb.clientHeight + 1, dex: !!document.querySelector('.widex .wilist') }; });
  await page.tap('.widex .brstrip'); await L.sleep(600); c = await sheet();
  A(c && c.dex && /인연 기록/.test(c.head) && new RegExp('인연 4 / 전체 ' + all).test(c.head), 'tapping the strip opens a sheet over the dex: 「' + (c && c.head) + '」');
  const tb = await ev(() => [DS.WI_BOND.length, DS.WI_WORK.length, DS.WI_DUO.length]);
  A(c.kinds.join(', ') === '숨은 인연 1 / ' + tb[0] + ', 작품 인연 2 / ' + tb[1] + ', 단짝 인연 1 / ' + tb[2] && c.chips.length === 4, 'it lists the three kinds with their counts (' + c.kinds.join(', ') + ') and the four formed names');
  A(c.q === c.hidLeft && c.q === tb[0] - 1 && c.qt && !c.leakN.length && !c.leakF.length && !c.leakW.length, 'the ' + c.q + ' hidden bonds not formed yet are 「???」: no name, no line, no member');
  A(c.steps.length === steps.length && c.steps.filter(x => /^on /.test(x)).length === 2 && c.steps.filter(x => /^next /.test(x)).length === 1 && new RegExp('^next ' + steps[2].t + ' 인연 ' + steps[2].n + '개 ' + (steps[2].n - 4) + '개 더$').test(c.steps[2]) && steps.every((s, i) => c.steps[i].indexOf(s.t) >= 0 && c.steps[i].indexOf('인연 ' + s.n + '개') >= 0),
    'every title step is there, two lit, the next one says how many more (' + c.steps[2] + ')');
  A(new RegExp('다음 칭호 「' + steps[2].t + '」까지 ' + (steps[2].n - 4) + '개 더').test(c.panel) && c.fit && !c.wide && c.btnH >= 44 && c.btnIn && !BAD.test(c.t) && !BAD2.test(c.t), 'the sheet fits the screen and its close button is ' + c.btnH + 'px tall');
  await shot('sheet');
  await page.tap('.ov.brov [data-close]'); await L.sleep(500);
  c = await ev(() => ({ gone: !document.querySelector('.ov.brov:not(.ghost)'), dex: !!document.querySelector('.widex .brstrip') }));
  A(c.gone && c.dex, 'the button closes it and the dex is still there');
  await page.tap('.widex .brstrip'); await L.sleep(600);
  A(await ev(() => !!document.querySelector('.ov.brov:not(.ghost)')), 'it opens again');
  await page.keyboard.press('Escape'); await L.sleep(500);
  c = await ev(() => ({ gone: !document.querySelector('.ov.brov:not(.ghost)'), dex: !!document.querySelector('.widex .brstrip'), hall: document.querySelectorAll('.ov:not(.ghost)').length }));
  A(c.gone && c.dex && c.hall === 1, 'Escape closes the sheet and only the sheet');
  // 맨 위 칭호 · 아무것도 없을 때의 창
  await ev(() => { const s = DS.G.save, K = DS.WI_BOND.concat(DS.WI_WORK, DS.WI_DUO).map(b => b.k); s.wtr = K.slice(0, DS.BR_TITLES[DS.BR_TITLES.length - 1].n); });
  await openDex(); await page.tap('.widex .brstrip'); await L.sleep(600); c = await sheet();
  A(c && /가장 높은 칭호/.test(c.panel) && c.steps.every(x => /^on /.test(x)) && !/개 더/.test(c.t) && c.q === 0 && c.fit && !c.wide, 'at the top title every step is lit and nothing more is asked');
  await shot('sheet_top');
  await ev(() => { DS.ui.closeAll(); delete DS.G.save.wtr; });
  await openDex(); await page.tap('.widex .brstrip'); await L.sleep(600); c = await sheet();
  A(c && /첫 칭호/.test(c.panel) && c.q === tb[0] && !c.chips.length && c.steps.filter(x => /^next /.test(x)).length === 1 && /1개 더/.test(c.steps[0]) && !c.leakN.length && c.fit && !c.wide, 'with nothing formed all ' + c.q + ' hidden bonds are 「???」 and the first title asks for one');
  await shot('sheet_empty');
  await ev(() => { DS.ui.closeAll(); });
  // ⑥ 새 칭호 한 줄: 인연이 칭호의 수를 넘길 때 장면 끝에 한 번
  await ev(() => { const U = DS.ui, t0 = U.toast; window.__toasts = []; U.toast = function (m) { window.__toasts.push(String(m)); return t0.apply(this, arguments); }; });
  const fight = () => ev(() => { const s = DS.G.save, rows = []; for (let y = 0; y < 12; y++) rows.push(new Array(17).join('.')); const sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }); const n0 = (s.wtr || []).length; DS.wbArm(sim, s); return (s.wtr || []).slice(n0); });
  const endScene = async () => { for (let i = 0; i < 30; i++) { if (await ev(() => !!document.querySelector('.wbcutov'))) break; await L.sleep(200); }
    const had = await ev(() => { const o = document.querySelector('.wbcutov'); if (!o) return false; o.wbEnd(); return true; }); await L.sleep(500); return had; };
  // 둘이 적힌 저장에서 셋째 인연(단짝)이 맺어진다 → 둘째 칭호
  await ev(() => { const s = DS.G.save; DS.G.quiet = false; DS.wbForce = true; s.opt.cine = 'full'; s.wtr = [DS.WI_BOND[0].k, DS.WI_WORK[0].k]; window.__toasts.length = 0; });
  await give(['woody', 'buzz']);
  let got = await fight();
  A(got.join() === 'd_toy', 'a duo formed in a fight is written third in the save (' + got.join() + ')');
  c = await ev(() => window.__toasts.filter(t => /새 칭호/.test(t)).length);
  A(c === 0, 'nothing is said before the scene ends');
  A(await endScene(), 'the usual bond scene plays');
  c = await ev(() => window.__toasts.slice());
  A(c.filter(t => /새 칭호/.test(t)).length === 1 && c.some(t => /위인 도감에 남았다/.test(t) && new RegExp('새 칭호: ' + steps[1].t + '$').test(t)) && !c.some(t => BAD.test(t)), 'when the scene ends the notice adds one line: 「' + c.filter(t => /새 칭호/.test(t))[0] + '」');
  await shot('title_up');
  // 넷째 인연은 칭호를 올리지 않는다 → 알림은 그대로
  await ev(() => { window.__toasts.length = 0; });
  const snow = await ev(() => DS.wbByKey('d_snow').ids);
  await give(snow); got = await fight();
  A(got.join() === 'd_snow', 'the next duo is the fourth bond (' + got.join() + ')');
  A(await endScene(), 'its scene plays too');
  c = await ev(() => window.__toasts.slice());
  A(c.some(t => /위인 도감에 남았다$/.test(t)) && !c.some(t => /새 칭호/.test(t)), 'a bond that does not reach a new title leaves the notice as it was (「' + c.filter(t => /도감/.test(t))[0] + '」)');
  // 같은 장면을 다시 틀어도, 싸움을 다시 해도 또 나오지 않는다
  await ev(() => { window.__toasts.length = 0; DS.wbShow(DS.wbByKey('d_toy')); }); A(await endScene(), 'the same scene can be shown again');
  got = await fight(); await L.sleep(1500);
  c = await ev(() => ({ t: window.__toasts.slice(), cut: !!document.querySelector('.wbcutov') }));
  A(got.length === 0 && !c.cut && c.t.length === 1 && !c.t.some(t => /새 칭호/.test(t)), 'the title line is said only once, not on a replay and not in the next fight');
  // 장면을 끈 사람에게는 알림 한 줄에 함께 나온다 (여섯째 인연 → 셋째 칭호)
  await ev(() => { const s = DS.G.save, K = DS.WI_WORK.map(b => b.k).filter(k => s.wtr.indexOf(k) < 0); s.wtr = s.wtr.concat(K.slice(0, DS.BR_TITLES[2].n - 1 - s.wtr.length)); s.opt.cine = 'off'; window.__toasts.length = 0; });
  const toy = await ev(() => { const B = DS.WI_DUO.filter(b => (DS.G.save.wtr || []).indexOf(b.k) < 0 && !DS.wbOn(DS.G.save, b))[0]; return { k: B.k, ids: B.ids }; });
  await give(toy.ids); got = await fight(); await L.sleep(1800);
  c = await ev(() => ({ t: window.__toasts.slice(), n: (DS.G.save.wtr || []).length, cut: !!document.querySelector('.wbcutov') }));
  A(got.join() === toy.k && c.n === steps[2].n && !c.cut && c.t.filter(t => /새 칭호/.test(t)).length === 1 && c.t.some(t => /맺어졌다/.test(t) && new RegExp('새 칭호: ' + steps[2].t + '$').test(t)), 'with scenes turned off the same notice carries it: 「' + c.t.filter(t => /새 칭호/.test(t))[0] + '」');
  // 조용한 때(장면도 알림도 없다)에는 아무 말도 하지 않고, 나중에도 튀어나오지 않는다
  await ev(() => { const s = DS.G.save; DS.G.quiet = true; DS.wbForce = false; s.opt.cine = 'full'; s.wtr = s.wtr.slice(0, DS.BR_TITLES[1].n - 1).filter(k => k !== 'd_toy'); window.__toasts.length = 0; });
  got = await fight(); await L.sleep(1300);
  const third = await ev(() => { const s = DS.G.save, k = s.wtr[DS.BR_TITLES[1].n - 1]; DS.G.quiet = false; DS.wbForce = true; DS.wbShow(DS.wbByKey(k)); return { k, up: DS.brRaised(s, DS.wbByKey(k)) }; }); await endScene();
  c = await ev(() => window.__toasts.slice());
  A(got[0] === third.k && third.up === steps[1].t && c.length === 1 && !c.some(t => /새 칭호/.test(t)), 'a bond written in a quiet moment (' + third.k + ', which did reach 「' + third.up + '」) says nothing then and nothing later');
  await ev(() => { DS.wbForce = false; DS.G.quiet = true; DS.ui.closeAll(); });
  // ⑦ 싸움의 숫자는 그대로: 기록이 비었을 때와 맨 위 칭호일 때, 같은 사람의 능력치와 같은 씨앗의 피해가 같다
  c = await ev(() => { const s = DS.G.save, K = DS.WI_BOND.concat(DS.WI_WORK, DS.WI_DUO).map(b => b.k), keep = (s.wtr || []).slice();
    const run = wtr => { if (wtr) s.wtr = wtr.slice(); else delete s.wtr; const rows = []; for (let y = 0; y < 12; y++) rows.push(new Array(17).join('.')); const sim = new DS.Sim({ map: rows, units: [], seed: 9, inv: {}, mode: 'scn' }), us = [], spec = [];
      ['woody', 'buzz'].forEach((id, i) => { const m = s.mercs.filter(x => x.wi === id)[0], ch = s.chars[m.o] || s.chars[s.hero], u = DS.cmdSpec(ch, false, m); u.id = 'c9' + i; u.ch = 900 + i; u.bear = m.id; u.x = 3 + i; u.y = 5; spec.push(JSON.stringify(u)); us.push(sim.add(u)); });
      const hs = JSON.stringify(DS.cmdSpec(s.chars[s.hero], true));
      const e = DS.enemySpec('orc', 30, { x: 7, y: 5 }); e.hp = e.mhp = 9999999; const eu = sim.add(e), title = DS.brState(s).title; const on = DS.wbArm(sim, s).map(b => b.k).sort().join();
      let d = 0, r = 0; for (let i = 0; i < 300; i++) { d += sim.calc(us[0], eu, 1); r += sim.calc(eu, us[1], 1); }
      return { spec: spec.join('|'), hs, on, d, r, wb: JSON.stringify(us.map(u => u._wb || null)), title, stat: us.map(u => [u.mhp, u.atk, u.def, u.res, u.spd].join()).join(' ') }; };
    const a = run(null), b = run(K.slice(0, DS.BR_TITLES[DS.BR_TITLES.length - 1].n)), full = run(K); s.wtr = keep;
    return { same: a.spec === b.spec && a.hs === b.hs && a.on === b.on && a.d === b.d && a.r === b.r && a.wb === b.wb && a.stat === b.stat, same2: a.spec === full.spec && a.d === full.d && a.r === full.r && a.wb === full.wb, d: a.d, r: a.r, ta: a.title, tb: b.title, stat: a.stat, gold: s.gold }; });
  A(c.same && c.same2 && c.d > 0 && c.tb === steps[steps.length - 1].t && c.ta === '', 'the record changes no fight number: same stats (' + c.stat + ') and the same damage (' + c.d + ' dealt, ' + c.r + ' taken) at 「' + (c.ta || '없음') + '」 and 「' + c.tb + '」');
  // ⑧ 좁은 화면과 가로 화면
  const vp = page.viewportSize();
  for (const [w, h, name] of [[320, 640, '320'], [844, 390, 'land']]) {
    await page.setViewportSize({ width: w, height: h }); await L.sleep(400);
    await ev(() => { const s = DS.G.save, K = DS.WI_BOND.concat(DS.WI_WORK, DS.WI_DUO).map(b => b.k); s.wtr = K.slice(0, DS.BR_TITLES[DS.BR_TITLES.length - 1].n - 1); });
    await openDex(); c = await strip();
    A(c && c.h >= 44 && c.in && !c.wide && !c.clip && new RegExp(steps[steps.length - 2].t).test(c.t), w + '×' + h + ': the strip fits (「' + c.t + '」 ' + c.w + '×' + c.h + ')');
    await shot('strip_' + name);
    await page.tap('.widex .brstrip'); await L.sleep(600); c = await sheet();
    A(c && c.fit && !c.wide && c.btnH >= 44 && c.btnIn && c.steps.length === steps.length && /1개 더/.test(c.steps[steps.length - 1]), w + '×' + h + ': the sheet fits and its button stays on screen (' + c.btnH + 'px)');
    await shot('sheet_' + name);
    await page.keyboard.press('Escape'); await L.sleep(400);
    A(await ev(() => !document.querySelector('.ov.brov:not(.ghost)')), w + '×' + h + ': Escape closes it');
    await ev(() => { DS.ui.closeAll(); });
  }
  await page.setViewportSize(vp); await L.sleep(300);
  console.log('PASS t_bondrecord');
};
