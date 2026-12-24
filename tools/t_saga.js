// 「가문사」 시험 (390×844): 새 판(1대째, 적을 것이 거의 없다) · 세 대를 걸은 판(싸우다 쓰러짐 · 천수 · 대가 끊겨 스무 해 · 합일 · 아이 · 전설) ·
//   부대 탭 단추로 열고 닫기 · 한 장으로 보기 · 「다음 세대의 장」을 누를 때 한 번 짧은 연출(닫으면 원래 확인 창) · 확인 창 안의 단추 · 저장은 바이트까지 그대로 · 깨진 저장도 넘어지지 않는다
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_saga.js
'use strict';
const path = require('path');
// 세 대를 걸은 판 (L.edit 가 본문을 저장 위에서 돌린다: s, DS)
function RICH() {
  var Y = DS.AGE.year, out = {};
  function tick(sec, yrs) { s.time = (s.time || 0) + sec; if (yrs) DS.ageAdvance(s, yrs * Y); }
  function age(n) { for (var i = 0; i < n; i++) { DS.ageAdvance(s, Y); DS.ageCheck(s, '해밀'); DS.ageSettle(s, '해밀'); DS.linAutoAll(s); DS.mercTidy(s); DS.pSync(s); } }
  function legend(c, at) { var id = c + '.' + Object.keys(DS.UNIQ[c])[1]; DS.lootPut(s, id, { at: at, w: 1 }); return id; }
  function killBearer(ch, at) { var b = ch && DS.bearer(s, ch); if (!b) return null; var m = DS.loseMerc(s, b.id); var f = DS.fallenRecord(m, at); f.tm = Math.round(s.time); s.fallen.push(f); DS.linMercDied(s, m, at); DS.mercTidy(s); DS.pSync(s); return m; }
  function wed() { var h = s.chars[s.hero], c = s.mercs.filter(function (m) { return m.h && m.sx !== h.sx; })[0] || s.mercs.filter(function (m) { return m.h; })[0]; if (!c) { var r0 = DS.recruitHero(s, Math.random); c = r0 && (r0.m || r0); DS.mercTidy(s); } if (c.sx === h.sx) c.sx = h.sx === 'm' ? 'f' : 'm'; return DS.linWed(s, { c: s.hero }, { m: c.id }, { anywhere: true }); }
  function refill() { (DS.bnEmpty(s) || []).forEach(function (cid) { var ch = s.chars[cid] || cid; DS.recruitHero(s, Math.random, { ch: ch }); }); DS.mercTidy(s); DS.pSync(s); }
  var id, h, hs, st;
  s.gold = 300000; s.opt.cine = 'off'; s.crest = 1;
  DS.houseOpenN(s, 9); DS.mercTidy(s); DS.pSync(s);
  // 1대째: 혼인 · 아이 · 가주 하나가 달못에서 · 전설 · 서른두 판 · 마지막 물결 열네 번 · 평화의 창에서 맹주가 천수
  for (id = 1; id <= 12; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  wed(); age(6); legend('sword', '달못');
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero; }); tick(300); killBearer(hs[0], '달못');
  for (id = 13; id <= 32; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  h = s.chars[s.hero]; h.ls = DS.ageOf(s, h) + 6;
  tick(200); DS.standMark(s, 7); DS.standClose(s, { w: 14, r: 14, b: 5, p: 14, last: '' });      // 2.15.1: 평화의 길이는 이 시험의 이야기에 맞춰 적어 준다 (물결과 해의 셈은 t_stand 가 본다)
  st = DS.egStart(s); out.g2 = st && st.g;
  DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' });
  // 2대째: 합일 · 가주 하나가 첨탑에서 · 맹주가 이을 사람 없이 쓰러져 스무 해 · 다시 서른두 판 · 혼인과 아이 · 마지막 물결 아홉 번
  refill(); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) { b.L = 70; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s);
  for (id = 1; id <= 9; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); }
  var cands = DS.fuseCands(s).filter(function (x) { return x.ch.id !== s.hero; }); tick(100);
  out.fused = !!(cands.length >= 3 && DS.fuse(s, cands.slice(0, 3).map(function (x) { return x.key; }), { rep: cands[0].ch.id }));
  legend('bow', '첨탑 꼭대기');
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero && DS.bearer(s, c); }); tick(300); killBearer(hs[0], '첨탑 꼭대기');
  h = s.chars[s.hero];
  s.mercs.slice().forEach(function (m) { if ((m.o === s.hero && !m.h) || (DS.isSb(m) && DS.sbFits(h, m))) DS.loseMerc(s, m.id); });
  DS.linTidy(s); DS.mercTidy(s); DS.pSync(s);
  var P = s.lin.P; for (var k in P) if (P[k].st === 'young') P[k].st = 'gone';
  tick(300); h.down = true; DS.linSettle(s, '잿빛 변경'); out.lapse = DS.linAutoAll(s).some(function (e) { return e.t === 'lapse'; }); DS.mercTidy(s); DS.pSync(s);
  for (id = 1; id <= 32; id++) { tick(300, id % 4 ? 0 : 1); DS.applyClear(s, DS.scn(id)); }
  wed(); age(3);
  tick(200); DS.standMark(s, 9); DS.standClose(s, { w: 9, r: 9, b: 3, p: 9, last: '' });
  st = DS.egStart(s); out.g3 = st && st.g;
  DS.egRunAuto(s, { heir: 'first', keep: 'light', hand: true, call: 'none' });
  // 3대째 (지금): 다섯 판 · 가주 하나가 모래 언덕에서 · 전설
  refill();
  for (id = 1; id <= 5; id++) { tick(400, id % 3 ? 0 : 1); DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); }
  hs = DS.charList(s).filter(function (c) { return c.id !== s.hero && DS.bearer(s, c); }); tick(300); killBearer(hs[0], '모래 언덕');
  legend('wand', '모래 언덕');
  // 시험이 끼어들지 않게: 한가할 때 뜨는 결산 · 가호 · 연출 · 소식은 비운다
  if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = []; s.fzWake = []; s.pmail = [];
  out.gen = s.eg.gen; out.year = DS.calNow(s).yr;
  return out;
}
module.exports = async function (page, shot, L, X) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const OUT = (X && X.OUT) || path.join(__dirname, '..', 'qa_out', 't_saga');
  const BAD = /undefined|NaN|\bnull\b|\[object|위력|—|–/;
  const AWK = /(^|[^0-9.,])0\s?(명|판|번|점|층|년|대|살)|\(\s*\)|, ,|,\s*\.|\s\.$/m;
  const textOf = () => ev(() => { const o = document.querySelector('.ov.sagaov'); return o ? o.innerText : ''; });
  const lines = t => t.split('\n').map(x => x.trim()).filter(Boolean);
  const clean = (t, what) => { const b = lines(t).filter(l => BAD.test(l) || AWK.test(l)); A(!b.length, what + ': clean text (no undefined/NaN/위력/em-dash/「0명」)' + (b.length ? ' BAD: ' + b.join(' | ') : '')); };
  const fit = async (what) => { const c = await ev(() => { const o = document.querySelector('.ov.sagaov'), p = o && o.querySelector('.sg-paper'); const over = [].slice.call(o.querySelectorAll('.sg-in *')).filter(e => e.getBoundingClientRect().right > innerWidth + 0.5).map(e => e.className || e.tagName).slice(0, 4); return { sw: document.documentElement.scrollWidth, pw: p.scrollWidth, cw: p.clientWidth, over: over }; }); A(c.sw <= 390 && c.pw <= c.cw + 1 && !c.over.length, what + ': fits 390px (page ' + c.sw + ', paper ' + c.pw + '/' + c.cw + ')' + (c.over.length ? ' over: ' + c.over : '')); };
  const fullShot = async (name) => {      // 두루마리를 끝까지 펼친 한 장 (보는 창을 그만큼 늘린다)
    const h = await ev(() => { const p = document.querySelector('.ov.sagaov .sg-paper'); return p ? p.scrollHeight - p.clientHeight : 0; });
    await page.setViewportSize({ width: 390, height: 844 + Math.max(0, Math.min(6000, h)) }); await sleep(400);
    const f = await shot(name);
    await page.setViewportSize({ width: 390, height: 844 }); await sleep(300);
    return f;
  };
  const quiet = () => ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); });      // 판을 꾸미며 뜬 알림이 그림을 가리지 않게
  const snap = () => ev(() => { const o = JSON.parse(JSON.stringify(DS.G.save)); delete o.time; return JSON.stringify(o); });

  // ── ① 새 판: 1대째, 적을 것이 거의 없다 ──
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await ev(() => { DS.G.quiet = true; DS.G.save.opt.cine = 'off'; DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(700);
  let c = await ev(() => { const b = document.querySelector('.plinks [data-saga="open"]'); return { btn: !!b, txt: b ? b.innerText.replace(/\s+/g, ' ') : '', row: [].slice.call(document.querySelectorAll('.plinks .plk')).map(x => Math.round(x.getBoundingClientRect().width)) }; });
  A(c.btn && /가문사/.test(c.txt) && /1대째/.test(c.txt), 'party tab link row has 「가문사」 (' + c.txt + ', widths ' + c.row.join('/') + ')');
  await ev(() => { DS.G.pause = true; });
  let s0 = await snap();
  await page.click('.plinks [data-saga="open"]'); await sleep(700);
  let t = await textOf();
  A(/가문사/.test(t) && /1대째/.test(t) && /가문력 1년/.test(t) && /지금도 이끈다/.test(t) && /한울/.test(t) && !/가장 오래 산 사람/.test(t), 'fresh save: header, 1대째 section, the living 맹주, no 「oldest」 line yet (' + lines(t).slice(0, 8).join(' / ') + ')');
  c = await ev(() => { const o = document.querySelector('.ov.sagaov'); return { gens: o.querySelectorAll('.sg-gen').length, rows: o.querySelectorAll('.sg-gen .sg-rows > div').length, empty: [].slice.call(o.querySelectorAll('.sg-rows dd, .sg-line q, .sg-le, .sg-ln')).filter(e => !e.textContent.trim()).length, line: (o.querySelector('.sg-line q') || {}).textContent || '', cells: [].slice.call(o.querySelectorAll('.sg-cells span')).map(e => e.innerText.replace(/\s+/g, ' ')) }; });
  A(c.gens === 1 && c.rows === 0 && c.empty === 0 && /첫 장|시작/.test(c.line), 'fresh save: one section, no empty fact rows, the one-liner says it has just begun 「' + c.line + '」, cells ' + c.cells.join(', '));
  clean(t, 'fresh save');
  await fit('fresh save');
  await quiet(); await shot('fresh');
  await page.click('.ov.sagaov [data-sgm="compact"]'); await sleep(400);
  t = await textOf(); clean(t, 'fresh compact');
  await shot('fresh_compact');
  await page.click('.ov.sagaov [data-close]'); await sleep(400);
  A(await ev(() => !document.querySelector('.ov.sagaov') && !!document.querySelector('.ov.menu')), 'closes back to the party tab');
  A((await snap()) === s0, 'fresh save: the save is byte-identical after opening, switching and closing (time aside)');
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });

  // ── ② 세 대를 걸은 판 ──
  const R = await L.edit(page, RICH);
  console.log('RICH ' + JSON.stringify(R));
  A(R.g2 === 2 && R.g3 === 3 && R.gen === 3 && R.lapse && R.fused, 'rich save: three generations, a lapse and a fusion (' + JSON.stringify(R) + ')');
  await L.closeAll(page);
  // 같은 판에서 한 번에: 열고 · 바꾸고 · 닫고 · 저장 문자열을 견준다 (사이에 화면 틱이 끼지 않는다)
  c = await ev(() => { const a = JSON.stringify(DS.G.save); const o = DS.sagaOpen(); o.querySelector('[data-sgm]').click(); o.querySelector('[data-sgm]').click(); o.querySelector('[data-close]').click(); const D = DS.sagaData(DS.G.save), b = JSON.stringify(DS.G.save); let i = 0; while (i < a.length && a[i] === b[i]) i++; return { same: a === b, at: a === b ? '' : a.slice(Math.max(0, i - 100), i + 60) + ' >>> ' + b.slice(Math.max(0, i - 100), i + 60), gone: !document.querySelector('.ov.sagaov:not(.ghost)'), D: D }; });
  A(c.same && c.gone, 'rich save: the save string is byte-identical across open, two mode switches and close (same tick)' + (c.at ? ' DIFF ' + c.at : ''));
  const D = c.D;
  const G1 = D.gens[0], G2 = D.gens[1], G3 = D.gens[2];
  console.log('GENS ' + D.gens.map(g => g.g + ':' + g.y0 + '~' + g.y1 + ' [' + g.reigns.map(r => r.n + ' ' + r.y0 + '~' + r.y1 + ' ' + r.end.k + (r.end.age != null ? r.end.age : '')).join('; ') + '] ' + g.line).join(' || '));
  A(D.gens.length === 3 && G1.y0 === 1 && G1.y1 <= G2.y0 + 1 && G2.y1 <= G3.y0 + 1 && G3.y1 === R.year && G3.cur && !G1.cur, 'three sections in order with year spans (1~' + G1.y1 + ', ' + G2.y0 + '~' + G2.y1 + ', ' + G3.y0 + '~' + G3.y1 + ')');
  A(G1.reigns.length === 1 && G1.reigns[0].end.k === 'nat' && G1.reigns[0].end.age > 30 && G1.reigns[0].age0 === 18 && G1.reigns[0].years >= 15 && G1.reigns[0].spouse.length && G1.reigns[0].kids.length, '1대째: the first 맹주 rose at 18, reigned ' + G1.reigns[0].years + ' years, died of old age at ' + G1.reigns[0].end.age + ', spouse ' + G1.reigns[0].spouse + ', kids ' + G1.reigns[0].kids);
  A(G1.scn.all && G1.wave && G1.wave.w === 14 && G1.lost.some(x => x.at === '달못') && G1.legend.length && G1.born.length >= 1, '1대째: thirty cleared, 14 waves held, a loss at 달못, legendaries ' + G1.legend.map(x => x.n) + ', births ' + G1.born);
  const fell = G2.reigns.filter(r => r.end.k === 'battle')[0];
  A(fell && fell.end.at === '잿빛 변경' && fell.lapse && G2.lapse.length && G2.reigns.length >= 2 && G2.peace && G2.peace.y === 14 && G2.fuse.length && G2.lost.length >= 2 && G2.scn.re && G2.wave.w === 9, '2대째: opened with fourteen years of peace, ' + fell.n + ' fell at 잿빛 변경 with no heir (lapse), fusion ' + JSON.stringify(G2.fuse) + ', then ' + G2.reigns[G2.reigns.length - 1].n + '; base story walked again, 9 waves');
  A(G2.lapse[0].y1 - G2.lapse[0].y0 === 20 && G2.reigns[G2.reigns.length - 1].y0 >= G2.lapse[0].y1, 'the lapse spans twenty calendar years and the next 맹주 rose after it (' + G2.lapse[0].y0 + '~' + G2.lapse[0].y1 + ', from ' + G2.reigns[G2.reigns.length - 1].y0 + ')');
  A(!G3.reigns.length && G3.carry && G3.peace && G3.peace.y === 9 && G3.scn.n === 5 && G3.lost.some(x => x.at === '모래 언덕') && G3.legend.length, '3대째 (now): the 맹주 carried on (' + G3.carry + '), nine years of peace, 5 of 30, a loss at 모래 언덕, a legendary');
  A(D.now && D.now.n && D.now.age > 18 && D.sum.oldest && D.sum.oldest.age >= 40 && D.sum.cells.length >= 5, 'closing block: the living 맹주 ' + D.now.n + ' (' + D.now.age + '), oldest ' + D.sum.oldest.n + ' ' + D.sum.oldest.age + ', cells ' + D.sum.cells.map(x => x[0] + ' ' + x[1]).join(', '));
  const lineSet = D.gens.map(g => g.line);
  A(lineSet.every(l => l && l.length >= 10 && !/\{|\}/.test(l)), 'every section has its one-liner: ' + lineSet.join(' / '));

  // 부대 탭 단추로 열기 (화면)
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(700);
  await ev(() => { DS.G.pause = true; });
  s0 = await snap();
  await page.click('.plinks [data-saga="open"]'); await sleep(900);
  t = await textOf();
  c = await ev(() => { const o = document.querySelector('.ov.sagaov'); return { gens: [].slice.call(o.querySelectorAll('.sg-gen')).map(g => g.dataset.sgg), lords: o.querySelectorAll('.sg-lord .gfr').length, cnv: o.querySelectorAll('.sg-lord .gfr canvas, .sg-lord .gfr img').length, empty: [].slice.call(o.querySelectorAll('.sg-rows dd, .sg-line q, .sg-le, .sg-ln, .sg-cells b')).filter(e => !e.textContent.trim()).length }; });
  A(c.gens.join(',') === '1,2,3' && c.lords >= 4 && c.cnv >= 4 && c.empty === 0, 'page: sections 1,2,3 with ' + c.lords + ' framed portraits (' + c.cnv + ' drawn), no empty cells');
  A(/지금의 맹주/.test(t) && /3대째/.test(t) && /가문력 78년|가문력 \d+년/.test(t) && /천수를 누렸다/.test(t) && /잿빛 변경에서 쓰러졌다/.test(t) && /대가 끊겼다/.test(t) && /합일했다/.test(t) && /마지막 물결|물결/.test(t) && /그 대의 한 줄/.test(t) && /모두 합쳐/.test(t) && /가장 오래 산 사람/.test(t), 'page text: death by old age, fell at 잿빛 변경, lapse, fusion, waves, one-liners, totals, oldest');
  clean(t, 'rich save');
  await fit('rich save');
  await quiet(); await shot('rich_top');
  await fullShot('rich_full');
  await page.click('.ov.sagaov [data-sgm="compact"]'); await sleep(500);
  c = await ev(() => { const o = document.querySelector('.ov.sagaov'), p = o.querySelector('.sg-paper'); return { sh: p.scrollHeight, ch: p.clientHeight, rows: o.querySelectorAll('.sg-tl li').length, foot: o.querySelector('.sg-foot').getBoundingClientRect().bottom }; });
  t = await textOf(); clean(t, 'rich compact');
  await fit('rich compact');
  A(c.rows === 3 && c.sh <= c.ch + 2 && c.foot <= 844, 'compact 「한 장으로 보기」 fits one 390×844 screen (' + c.sh + '/' + c.ch + ', ' + c.rows + ' rows)');
  await shot('rich_compact');
  await page.click('.ov.sagaov [data-close]'); await sleep(400);
  A(await ev(() => !document.querySelector('.ov.sagaov')), 'closes cleanly');
  A((await snap()) === s0, 'rich save: byte-identical after opening from the party tab, compact mode and closing (time aside)');
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });

  // ── ③ 대의 끝: 「다음 세대의 장」 ──
  await L.edit(page, function () { for (var id = 6; id <= 32; id++) DS.applyClear(s, DS.egScn(id, s.eg.gen, s)); s.opt.cine = 'full'; if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } s.cineQ = []; s.news = []; });
  await L.closeAll(page);
  c = await ev(() => ({ can: DS.egCanStart(DS.G.save), on: DS.egOn(DS.G.save), act: DS.egActive(DS.G.save) }));
  A(c.can.ok && c.on && !c.act, 'the third generation is finished, the next chapter can open');
  await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); DS.openMenu('party'); }); await sleep(700);
  await ev(() => { DS.G.pause = true; });
  s0 = await snap();
  await page.click('[data-eg="start"]'); await sleep(2600);
  c = await ev(() => { const o = document.querySelector('.ov.sagaov'); return { cine: !!(o && o.classList.contains('sg-cine')), conf: !!document.querySelector('.ov.egov'), txt: o ? o.innerText : '', go: o ? (o.querySelector('.sg-foot [data-close]') || {}).innerText : '' }; });
  A(c.cine && !c.conf && /3대째를 닫으며/.test(c.txt) && /그 대의 한 줄/.test(c.txt) && /다음 세대의 장으로/.test(c.go), 'pressing 「다음 세대의 장」 first shows a short page for the generation that ends (' + lines(c.txt).slice(0, 4).join(' / ') + ')');
  clean(c.txt, 'generation-end page');
  await fit('generation-end page');
  await quiet(); await shot('gen_end');
  await page.click('.ov.sagaov [data-sgm="full"]'); await sleep(500);
  A(await ev(() => document.querySelectorAll('.ov.sagaov .sg-gen').length === 3 && !document.querySelector('.ov.egov')), '「가문사 전체」 switches to the full page in place');
  await page.click('.ov.sagaov .sg-foot [data-close]'); await sleep(600);
  c = await ev(() => ({ saga: !!document.querySelector('.ov.sagaov'), conf: !!document.querySelector('.ov.egov #egYes'), btn: !!document.querySelector('.ov.egov [data-saga="open"]') }));
  A(!c.saga && c.conf && c.btn, 'closing it continues to the original confirm window, which also carries a 「가문사 보기」 button');
  await shot('confirm');
  await page.click('.ov.egov [data-saga="open"]'); await sleep(600);
  A(await ev(() => !!document.querySelector('.ov.sagaov') && !!document.querySelector('.ov.egov')), 'the button opens the page over the confirm window');
  await page.click('.ov.sagaov .sg-foot [data-close]'); await sleep(400);
  A(await ev(() => !document.querySelector('.ov.sagaov') && !!document.querySelector('.ov.egov #egYes')), 'and closes back to it');
  await page.click('.ov.egov .egconf > [data-close]'); await sleep(400);
  A(await ev(() => !document.querySelector('.ov.egov') && !DS.G.save.eg.pass && !DS.egActive(DS.G.save)), 'cancelling the confirm leaves the chapter unopened, as before');
  A((await snap()) === s0, 'generation end: the save is byte-identical after the page, the confirm and cancelling (time aside)');
  await page.click('[data-eg="start"]'); await sleep(700);
  A(await ev(() => !document.querySelector('.ov.sagaov') && !!document.querySelector('.ov.egov #egYes')), 'the short page shows once per generation: pressing again goes straight to the confirm');
  await page.click('.ov.egov .egconf > [data-close]'); await sleep(300);
  await ev(() => { DS.G.pause = false; DS.ui.closeAll(); });

  // ── ④ 깨진 저장도 넘어지지 않는다 ──
  c = await ev(() => {
    const s = JSON.parse(JSON.stringify(DS.G.save)), a = JSON.stringify(s);
    s.lin.log.push(null, 'x', { t: 'birth', a: 99999 }, { t: 'stand', x: { g: 'q' } }, { t: 'heir', a: -4, b: 'z' }, { t: 'death', a: 1, x: 7 });
    s.eg.hist.push(null, { g: 'a', t: 'b', w: 'c' }); s.eg.roll.push(7, { g: 2, y: 'x', call: 123456 }); s.fallen.push(null, { n: 5 }, { n: '누구', tm: 'later', age: -3 });
    s.gh.junk = 3; s.gh['sword.grok'] = { y: 'when', hl: { n: '', g: 'x' } }; s.fzShut = { inf: null, cav: { g: 'x', rep: 9 } }; s.runs = { hist: [null, { c: 'many' }] }; s.cal = { t: 'soon' };
    let D = null, html = '', err = '';
    try { D = DS.sagaData(s); html = DS.sagaHtml(s, 'full') + DS.sagaHtml(s, 'compact'); } catch (e) { err = String(e); }
    const D2 = DS.sagaData({ chars: {} }), D3 = DS.sagaData(null), D4 = DS.sagaData({ chars: { 1: { id: 1, cls: 'inf', L: 1 } }, hero: 1, lin: 'broken', eg: [] });
    return { err: err, ok: !!D && D.gens.length >= 1, html: html.replace(/<[^>]+>/g, ' '), d2: !!D2, d3: D3 === null, d4: !!D4 && DS.sagaHtml({ chars: { 1: { id: 1, cls: 'inf', L: 1 } }, hero: 1, lin: 'broken', eg: [] }, 'full').length > 0 };
  });
  A(!c.err && c.ok && c.d2 && c.d3 && c.d4, 'garbage in the records does not break the page' + (c.err ? ' ' + c.err : ''));
  A(!/undefined|NaN|\[object/.test(c.html), 'and still renders clean text');
};
