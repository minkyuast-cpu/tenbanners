// 2.16.0 연출 (cn): 가문 연대기 영상 · 장례와 추모 · 결정적 한 방 컷인
//   ① 1대째의 엔딩: 조용한 시험 · 「사건 연출: 끔」에서는 영상이 저절로 뜨지 않고, 켜면 기록 포스터 앞에 뜬다 (건너뛰면 포스터로 이어진다)
//   ② 세 대를 걸은 판: 끝난 대마다 6~12장면 · 차례와 해 · 글 · 보는 것만으로 저장이 바뀌지 않는다 · 가문사의 「영상」 단추 · 누르면 다음 · 빠르게 · 맺음 카드 · 건너뛰기 · 움직임 줄이기 · 가로
//      기록이 밀려 나가도 굳혀 둔 대본으로 다시 본다 · 깨진 칸도 넘어지지 않는다
//   ③ 장례: 가주(게임의 길 그대로 — 가계도 사건을 넘긴 뒤) · 온 이와 오지 못한 이 · 한 줄 · 묘비 · 기록 · 가까운 가주의 비탄 한 판 · 조용한 시험에서는 기록만 · 맹주(추도 → 후계 → 장례) · 다시 보기
//   ④ 컷인: 결정타 · 혼자 남았다 · 삼합기 극 — 길이 1.2초 밑 · 손을 막지 않는다 · 배속 · 가볍게 · 움직임 줄이기 · 끔 · 조용한 시험 · 진짜 싸움의 길 (세로와 가로)
//   H=844 OUT=<폴더> PAGE=<dist/test.html> node tools/shot.js tools/t_cn216.js
'use strict';
const fs = require('fs'), path = require('path');
// 세 대를 걸은 판은 가문사 시험의 것을 그대로 빌린다 (L.edit 가 본문을 저장 위에서 돌린다: s, DS)
const SAGA = fs.readFileSync(path.join(__dirname, 't_saga.js'), 'utf8'), RM = /function RICH\(\) \{([\s\S]*?)\n\}\nmodule\.exports/.exec(SAGA);
module.exports = async function (page, shot, L, X) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const BAD = /undefined|NaN|\bnull\b|\[object|위력|—|–|\{[a-z]+\}/;
  const until = async (f, ms, a) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 8000)) { if (await ev(f, a)) return true; await sleep(120); } return false; };
  const quietToast = () => ev(() => { const t = document.querySelector('#toast'); if (t) t.classList.remove('on'); });
  A(!!RM, 'the three-generation fixture of t_saga.js is readable');
  const RICH = new Function('s', 'DS', RM[1]);

  // ── ① 1대째의 엔딩 ──
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await L.edit(page, function () { for (var id = 1; id <= 32; id++) { s.time = (s.time || 0) + 400; DS.applyClear(s, DS.scn(id)); } s.cineQ = []; s.news = []; if (s.lg) { s.lg.pend = []; s.lg.owe = 0; } });
  await L.closeAll(page);
  let c = await ev(() => { var s = DS.G.save; return { gens: DS.chronFilmGens(s), kept: !!(s.film && s.film.g && s.film.g[1]) }; });
  A(c.gens.length === 1 && c.gens[0].g === 1 && c.gens[0].n >= 4 && /1대째, 한울의 시대/.test(c.gens[0].title), 'gen-1 finished: one film, 「' + (c.gens[0] || {}).title + '」 with ' + (c.gens[0] || {}).n + ' scenes');
  await ev(() => { DS.G.pause = true; DS.G.quiet = true; DS.filmForce = false; DS.G.save.opt.cine = 'full'; window.__rec = 0; DS.showRecord(function () { window.__rec++; }, true); }); await sleep(700);
  c = await ev(() => ({ film: !!document.querySelector('.ov.filmov'), ov: document.querySelectorAll('.ov').length }));
  A(!c.film && c.ov >= 1, 'quiet test run: the ending goes straight to the record poster (no film)');
  await L.closeAll(page);
  await ev(() => { DS.filmForce = true; DS.G.save.opt.cine = 'off'; DS.showRecord(function () { window.__rec++; }, true); }); await sleep(600);
  A(!(await ev(() => !!document.querySelector('.ov.filmov'))), '「사건 연출: 끔」: no automatic film at the ending');
  await L.closeAll(page);
  await ev(() => { DS.G.save.opt.cine = 'full'; window.__rec = 0; DS.showRecord(function () { window.__rec++; }, true); }); await sleep(1400);
  c = await ev(() => ({ film: !!document.querySelector('.ov.filmov'), rec: !!document.querySelector('.ov .result.record'), kept: !!(DS.G.save.film && DS.G.save.film.g[1]) }));
  A(!c.film && c.rec && c.kept, 'ending with cinematics on: the record poster comes first as before, the script is already frozen in the save');
  await ev(() => { document.querySelector('.ov .result.record [data-close]').click(); }); await sleep(1300);
  c = await ev(() => { var o = document.querySelector('.ov.filmov'), i = DS.filmInfo(); return { film: !!o, info: i, txt: o ? o.querySelector('.fm-cap').innerText.replace(/\s+/g, ' ') : '', others: document.querySelectorAll('#app .ov:not(.filmov):not(.ghost)').length, rec: window.__rec }; });
  A(c.film && c.info && c.info.k === 'title' && /1대째, 한울의 시대/.test(c.txt) && /가문력/.test(c.txt) && c.others === 0 && c.rec === 0, 'closing the poster opens the film before anything else, title card 「' + c.txt + '」');
  await quietToast(); await shot('film_title_gen1');
  await page.click('.ov.filmov [data-close]'); await sleep(900);
  c = await ev(() => ({ film: !!document.querySelector('.ov.filmov'), ov: document.querySelectorAll('#app .ov:not(.ghost)').length, rec: window.__rec, txt: (document.querySelector('#app .ov:not(.ghost)') || {}).innerText || '' }));
  A(!c.film && (c.ov >= 1 || c.rec === 1), '「건너뛰기」 closes the film and the old flow goes on (' + (c.ov ? c.txt.replace(/\s+/g, ' ').slice(0, 30) : 'callback') + ')');
  for (let i = 0; i < 6 && (await ev(() => window.__rec)) < 1; i++) { await ev(() => { var o = [].slice.call(document.querySelectorAll('#app .ov:not(.ghost)')).pop(), b = o && (o.querySelector('.btn.gold:not([disabled])') || o.querySelector('[data-close]')); if (b) b.click(); }); await sleep(500); }
  c = await ev(() => ({ rec: window.__rec, film: !!document.querySelector('.ov.filmov') }));
  A(c.rec === 1 && !c.film, 'the ending callback runs exactly once and the film does not come back');
  await L.closeAll(page);
  await ev(() => { DS.filmForce = false; });

  // ── ② 세 대를 걸은 판 ──
  await L.newGame(page, { cls: 'inf', name: '한울' });
  const R = await L.edit(page, RICH);
  A(R.g2 === 2 && R.g3 === 3 && R.gen === 3, 'rich save: three generations (' + JSON.stringify(R) + ')');
  await L.closeAll(page);
  await ev(() => { DS.G.pause = true; DS.G.quiet = true; DS.G.save.opt.cine = 'full'; });
  c = await ev(() => { var s = DS.G.save, a = JSON.stringify(s), gens = DS.chronFilmGens(s), F = [1, 2, 3].map(function (g) { var f = DS.filmScript(s, g); return f ? { g: g, lord: f.lord, y0: f.y0, y1: f.y1, cnt: f.cnt, sc: f.sc.map(function (x, i) { return { k: x.k, y: x.y, n: x.n, nf: x.f.filter(Boolean).length, x: x.x, l: DS.filmLines(f, i) }; }) } : null; }); return { gens: gens, F: F, same: JSON.stringify(s) === a, kept: Object.keys(s.film.g), size: JSON.stringify(s.film).length }; });
  A(c.gens.length === 2 && c.gens[0].g === 1 && c.gens[1].g === 2 && !c.F[2] && c.same, 'films for the two finished generations, none for the running one, and reading them leaves the save untouched (kept ' + c.kept + ', ' + c.size + ' bytes)');
  for (const F of c.F.slice(0, 2)) {
    const ks = F.sc.map(x => x.k), ys = F.sc.map(x => x.y), lines = [].concat(...F.sc.map(x => x.l));
    console.log('GEN ' + F.g + ' ' + F.sc.map(x => x.y + ':' + x.k).join(' ') + ' | ' + F.sc.map(x => x.l[0]).join(' / '));
    A(F.sc.length >= 6 && F.sc.length <= 12, F.g + '대째: ' + F.sc.length + ' scenes (6 to 12)');
    A(ys.every((y, i) => y >= F.y0 && y <= F.y1 && (!i || y >= ys[i - 1])), F.g + '대째: scene years run in order inside ' + F.y0 + '~' + F.y1 + ' (' + ys.join(' ') + ')');
    A(lines.length >= F.sc.length && lines.every(l => l && !BAD.test(l)) && F.sc.every(x => x.l.length >= 1 && x.l.length <= 2), F.g + '대째: one or two clean lines per scene');
    A(ks.indexOf('rise') >= 0 && ks.indexOf('stand') === ks.length - 1 && ks.filter(k => k === 'birth').length <= 3 && ks.filter(k => k === 'boss').length <= 3, F.g + '대째: has the rise, ends on the last wave, caps hold (' + ks.join(' ') + ')');
  }
  const F1 = c.F[0], F2 = c.F[1];
  A(F1.sc[0].k === 'rise' && /깃발을 들었다/.test(F1.sc[0].l[0]) && F1.sc.some(x => x.k === 'wed') && F1.sc.some(x => x.k === 'birth') && F1.sc.some(x => x.k === 'death' && x.x.role === 'head' && x.x.at === '달못') && F1.sc.some(x => x.k === 'boss' && x.x.sid === 32) && F1.sc.some(x => x.k === 'legend'), '1대째: rise, marriage, birth, a 가주 lost at 달못, the last boss, a legend');
  const st1 = F1.sc.filter(x => x.k === 'stand')[0];
  A(st1 && st1.x.w === 14 && /14번/.test(st1.l[0]), '1대째: the last wave record (14) is a scene: ' + st1.l.join(' / '));
  const rise2 = F2.sc.filter(x => x.k === 'rise')[0], lordDeath = F2.sc.filter(x => x.k === 'death' && x.x.role === 'lord')[0];
  A(rise2 && rise2.n[1] && /뒤를 이어/.test(rise2.l[0]) && F2.sc.some(x => x.k === 'nat' && x.x.role === 'lord') && lordDeath && /맹주/.test(lordDeath.l[0]) && F2.sc.some(x => x.k === 'lapse') && F2.sc.some(x => x.k === 'fuse') && !F2.sc.some(x => x.k === 'heir' && x.n[0] === rise2.n[0]), '2대째: the old 맹주 passes, the heir rises (one scene, not two), the 맹주 falls, the line lapses, a fusion');
  A(F2.sc.filter(x => ['rise', 'wed', 'heir', 'death', 'nat', 'stand'].indexOf(x.k) >= 0).every(x => x.nf >= 1), 'people scenes carry real portraits');

  // 가문사의 「영상」 단추 → 제목 카드
  await ev(() => { DS.ui.closeAll(); DS.sagaOpen(); }); await sleep(700);
  c = await ev(() => { var bs = [].slice.call(document.querySelectorAll('.ov.sagaov [data-film]')); return { gs: bs.map(function (b) { return b.dataset.film; }), txt: bs.map(function (b) { return b.innerText.trim(); }), h: bs.map(function (b) { return Math.round(b.getBoundingClientRect().height); }), sw: document.documentElement.scrollWidth, over: bs.filter(function (b) { return b.getBoundingClientRect().right > innerWidth; }).length }; });
  A(c.gs.join() === '1,2' && c.txt.every(t => t === '영상') && c.sw <= 390 && !c.over, '가문사: a 「영상」 button on each finished generation only (' + c.gs + '), inside 390px');
  await quietToast(); await shot('saga_film_buttons');
  await page.click('.ov.sagaov [data-film="2"]'); await sleep(1500);
  const fit = async (what, W) => { const r = await ev(() => { var o = document.querySelector('.ov.filmov'), el = o.querySelector('.film'), over = [].slice.call(o.querySelectorAll('.fm-stage *, .fm-cap *, .fm-ui *')).filter(function (e) { var b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 0.5 || b.left < -0.5 || b.bottom > innerHeight + 0.5); }).map(function (e) { return e.className || e.tagName; }).slice(0, 4), cap = o.querySelector('.fm-cap'), last = cap.lastElementChild, ui = o.querySelector('.fm-ui').getBoundingClientRect(), st = o.querySelector('.fm-stage').firstElementChild; return { sw: document.documentElement.scrollWidth, over: over, clip: last ? last.getBoundingClientRect().bottom > cap.getBoundingClientRect().bottom + 0.5 && cap.scrollHeight > cap.clientHeight + 1 && !el.classList.contains('end') : false, hit: st ? st.getBoundingClientRect().top < ui.bottom - 0.5 && st.getBoundingClientRect().left < ui.right && innerWidth < 600 : false }; }); A(r.sw <= W && !r.over.length && !r.clip && !r.hit, what + ': fits ' + W + 'px, nothing cut off or under the buttons' + (r.over.length ? ' OVER ' + r.over : '') + (r.clip ? ' CLIP' : '') + (r.hit ? ' HIT' : '')); };
  c = await ev(() => { var o = document.querySelector('.ov.filmov'), i = DS.filmInfo(); return { info: i, txt: o.querySelector('.fm-cap').innerText.replace(/\s+/g, ' '), pips: o.querySelectorAll('.fm-pips i').length, bg: o.querySelectorAll('.fm-bg canvas').length, btn: [].map.call(o.querySelectorAll('.fm-ui button'), function (b) { return b.innerText.trim() + ':' + Math.round(b.getBoundingClientRect().height); }) }; });
  A(c.info.k === 'title' && c.info.n === F2.sc.length + 2 && c.pips === c.info.n && /2대째, .+의 시대/.test(c.txt) && c.bg >= 1 && c.btn.join() === '빠르게:40,건너뛰기:40', 'replay from 가문사: title card 「' + c.txt + '」, ' + c.info.n + ' cards, 「빠르게」「건너뛰기」 (40px)');
  await fit('title card', 390); await shot('film_title');
  // 누르면 다음 장면
  await page.mouse.click(195, 600); await sleep(500);
  c = await ev(() => DS.filmInfo());
  A(c.i === 1 && c.k !== 'title', 'a tap moves to the next scene (' + c.k + ')');
  // 모든 장면: 넘치지 않는다 · 글이 깨끗하다
  const seen = [];
  for (let i = 1; i <= F2.sc.length; i++) {
    await ev(i => DS.filmGoto(i), i); await sleep(160);
    const r = await ev(() => { var o = document.querySelector('.ov.filmov'); return { k: DS.filmInfo().k, txt: o.querySelector('.fm-cap').innerText, dead: o.querySelectorAll('.fm-stage .gfr.dead').length, cv: o.querySelectorAll('.fm-stage canvas').length }; });
    seen.push(r.k); A(!BAD.test(r.txt) && r.txt.trim().length > 8, 'scene ' + i + ' (' + r.k + '): ' + r.txt.replace(/\s+/g, ' ').slice(0, 60));
    A((r.k === 'death' || r.k === 'nat') ? r.dead === 1 : r.dead === 0, 'scene ' + i + ' (' + r.k + '): only a farewell scene greys the portrait');
    await fit('scene ' + i + ' (' + r.k + ')', 390);
  }
  const idxOf = k => seen.indexOf(k) + 1;
  await ev(i => DS.filmGoto(i), idxOf('rise')); await sleep(1900); await shot('film_scene_rise');
  await ev(i => DS.filmGoto(i), seen.lastIndexOf('death') + 1); await sleep(1900); await shot('film_scene_farewell');
  await ev(i => DS.filmGoto(i), idxOf('wed')); await sleep(1900); await shot('film_scene_wedding');
  await ev(i => DS.filmGoto(i), idxOf('boss')); await sleep(1900);
  c = await ev(() => { var b = document.querySelector('.ov.filmov .fm-boss canvas'); return b ? Math.round(b.getBoundingClientRect().height) : 0; });
  A(c >= 60, 'boss scene shows the boss picture (' + c + 'px tall)'); await shot('film_scene_boss');
  // 빠르게: 저절로 넘어간다
  await ev(i => DS.filmGoto(i), 1); await sleep(200);
  await page.click('.ov.filmov [data-fm="fast"]'); await sleep(200);
  c = await ev(() => { var b = document.querySelector('.ov.filmov [data-fm="fast"]'); return { p: b.getAttribute('aria-pressed'), t: b.innerText.trim(), fast: document.querySelector('.film').classList.contains('fast'), i: DS.filmInfo().i }; });
  A(c.p === 'true' && c.t === '보통으로' && c.fast && c.i === 1, '「빠르게」 toggles on (button reads 「' + c.t + '」)');
  A(await until(() => DS.filmInfo().i >= 2, 4500), 'fast mode moves on by itself within a few seconds');
  await page.click('.ov.filmov [data-fm="fast"]'); await sleep(150);
  // 맺음 카드
  await ev(n => DS.filmGoto(n), F2.sc.length + 1); await sleep(1700);
  c = await ev(() => { var o = document.querySelector('.ov.filmov'), i = DS.filmInfo(); return { info: i, txt: o.querySelector('.fm-cap').innerText.replace(/\s+/g, ' '), cells: o.querySelectorAll('.fm-cells span').length, b: [].map.call(o.querySelectorAll('.fm-endb button'), function (b) { var r = b.getBoundingClientRect(); return b.innerText.trim() + ':' + (r.bottom <= innerHeight && r.height >= 40); }), skip: getComputedStyle(o.querySelector('.fm-ui [data-close]')).display }; });
  A(c.info.end && /2대째의 끝/.test(c.txt) && c.cells >= 3 && c.b.join() === '다시 본다:true,닫는다:true' && c.skip === 'none' && !BAD.test(c.txt), 'end card: 「' + c.txt.slice(0, 70) + '」 with ' + c.cells + ' counts and both buttons on screen');
  await fit('end card', 390); await shot('film_end');
  await sleep(1300); A((await ev(() => DS.filmInfo().end)), 'the end card waits (no auto close)');
  await page.click('.ov.filmov [data-fm="again"]'); await sleep(400);
  A((await ev(() => DS.filmInfo().i)) === 0, '「다시 본다」 starts over from the title card');
  await page.click('.ov.filmov [data-close]'); await sleep(500);
  c = await ev(() => ({ film: !!document.querySelector('.ov.filmov'), saga: !!document.querySelector('.ov.sagaov'), hold: DS.G.hold }));
  A(!c.film && c.saga, '「건너뛰기」 closes back to 가문사');
  await ev(() => DS.ui.closeAll());
  // 움직임 줄이기: 멈춘 그림
  await ev(() => { DS.G.save.opt.calm = true; DS.applyCalm(); DS.chronFilm(DS.G.save, 1, null); }); await sleep(600);
  c = await ev(() => { var el = document.querySelector('.film'), cv = el.querySelector('.fm-bk canvas'), p = el.querySelector('.fm-stage > *'); return { calm: el.classList.contains('calm'), a: cv ? getComputedStyle(cv).animationName : '', b: p ? getComputedStyle(p).animationName : '', op: p ? getComputedStyle(p).opacity : '' }; });
  A(c.calm && c.a === 'none' && c.b === 'none' && c.op === '1', '움직임 줄이기: still frames (no pan, no pop-in)');
  await ev(() => { DS.ui.closeAll(); DS.G.save.opt.calm = false; DS.applyCalm(); });
  // 가로
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(500);
  await ev(() => { DS.chronFilm(DS.G.save, 2, null); }); await sleep(500);
  for (const i of [0, idxOf('wed'), idxOf('boss'), F2.sc.length + 1]) { await ev(i => DS.filmGoto(i), i); await sleep(300); await fit('landscape card ' + i, 844); }
  await ev(i => DS.filmGoto(i), idxOf('rise')); await sleep(1800); await shot('film_scene_landscape');
  await ev(() => DS.ui.closeAll());
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  // 굳혀 둔 대본 · 깨진 칸
  c = await ev(() => {
    var s = DS.G.save, c1 = JSON.parse(JSON.stringify(s)); c1.lin.log = c1.lin.log.slice(-4);
    var a = DS.chronFilmGens(c1), c2 = JSON.parse(JSON.stringify(c1)); delete c2.film; var b = DS.chronFilmGens(c2);
    var c3 = JSON.parse(JSON.stringify(s)); c3.film = { g: { 1: 'x', 2: { sc: [1, { k: 'zz' }, { k: 'wed', y: 'q', n: [7, '<b>'], f: [['bad name!', 9], null], x: { at: {} } }, { k: 'rise' }, { k: 'stand', x: { w: 'NaN' } }] }, 99999: {}, abc: 1 }, bk: 'q' };
    var ok3 = true, f3 = null; try { c3 = DS.fixSave(c3); f3 = c3.film; DS.chronFilmGens(c3); } catch (e) { ok3 = String(e); }
    var c4 = JSON.parse(JSON.stringify(s)); c4.film = 7; var ok4 = true; try { c4 = DS.fixSave(c4); } catch (e) { ok4 = String(e); }
    var c5 = JSON.parse(JSON.stringify(s)); delete c5.film; c5 = DS.fixSave(c5);
    var c6 = JSON.parse(JSON.stringify(s)), n0 = 0; for (var i = 1; i <= 40; i++) DS.filmBossKill(c6, { sid: i, b: 'nuri', n: '한울', f: ['inf_1', '', 3, 1] }); n0 = c6.film.bk.filter(function (r) { return r.g === 3; }).length;
    var rt = DS.fixSave(JSON.parse(JSON.stringify(s)));
    return { kept: [1, 2].map(function (g) { return g + ':' + s.film.g[g].sc.length; }).join(), a: a.map(function (x) { return x.g + ':' + x.n; }).join(), b: b.map(function (x) { return x.g + ':' + x.n; }).join(), ok3: ok3, g3: f3 ? Object.keys(f3.g).join() : '', sc3: f3 && f3.g[2] ? f3.g[2].sc.map(function (x) { return x.k + ':' + x.y + ':' + JSON.stringify(x.f); }).join(' ') : '', bk3: f3 ? f3.bk.length : -1, ok4: ok4, f4: c4.film === undefined, f5: c5.film === undefined, n0: n0, rt: JSON.stringify(rt.film) === JSON.stringify(s.film) };
  });
  A(c.a === c.kept && c.a !== c.b, 'when the lineage log has rolled off, the frozen scripts still play (' + c.a + ' vs without them ' + (c.b || 'nothing') + ')');
  A(c.ok3 === true && c.g3 === '2' && /^wed:1:\[null,null\] rise:1:\[\] stand:1:\[\]$/.test(c.sc3) && c.bk3 === 0 && c.ok4 === true && c.f4 && c.f5 && c.rt, 'save guard: garbage film data is cleaned without throwing (' + c.sc3 + '), a missing field stays missing, a good one round-trips');
  A(c.n0 === 4, 'boss-kill notes keep the four highest stages per generation (' + c.n0 + ')');

  // ── ③ 장례: 가주 ──
  const fellHead = () => ev(() => {
    var G = DS.G, s = G.save;
    var ids = DS.partyIds(s), ch = ids.map(function (id) { return s.chars[id]; }).filter(function (x) { return x && x.id !== s.hero && DS.bearer(s, x); })[0] || DS.charList(s).filter(function (x) { return x.id !== s.hero && DS.bearer(s, x); })[0], b = DS.bearer(s, ch), others = ids.filter(function (id) { return id !== s.hero && id !== ch.id; });
    b.lw = '먼저 간다'; b.b = 34;
    var m = DS.loseMerc(s, b.id), f = DS.fallenRecord(m, '모래 언덕'); s.fallen = DS.fallenTrim(s.fallen.concat([f])); var le = DS.linMercDied(s, m, '모래 언덕'); G.lineageQ = (G.lineageQ || []).concat(le); DS.mercTidy(s); DS.pSync(s);
    window.__fl = 0; var due = DS.funeralDue();
    DS.lineageFlush(function () { window.__fl++; });
    return { due: due, n: m.ttl || m.n, n0: m.n, mid: m.id, house: DS.flagName(ch.cls, s), others: others.map(function (id) { var o = DS.bearer(s, s.chars[id]); return o ? o.id : 0; }) };
  });
  // 가주에게 가계 기록이 있으면(배우자 · 아이) 원래의 이별 장면과 추도 창이 먼저 뜬다: 그 창들을 눌러 넘긴다 (장례가 뜨거나 흐름이 끝날 때까지)
  const walk = async () => {
    for (let i = 0; i < 60; i++) {
      const st = await ev(() => ({ fun: !!document.querySelector('.ov.funov'), fl: window.__fl, cine: !!document.querySelector('.cine'), story: !!document.querySelector('.ov.story'), rite: !!document.querySelector('.ov.rite') }));
      if (st.fun || st.fl) return st;
      if (st.cine) await page.click('.cine').catch(() => {});
      else if (st.story) await L.skipStory(page, 5);
      else if (await page.$('.ov.rite #yesHeir')) await page.click('.ov.rite #yesHeir').catch(() => {});
      else if (await page.$('.ov.rite [data-lgheir]')) await page.click('.ov.rite [data-lgheir]').catch(() => {});
      else if (await page.$('.ov.rite [data-lgstep="pick"]')) await page.click('.ov.rite [data-lgstep="pick"]').catch(() => {});
      else { const b = await page.$('.ov .btn.gold, .ov [data-close]'); if (b) await b.click().catch(() => {}); }
      await sleep(450);
    }
    return null;
  };
  c = await ev(() => { var s = DS.G.save, a = DS.funeralDue(); s.time += 2000; DS.funeralForce = true; s.mercs.forEach(function (m) { delete m.gr; }); return { a: a, b: DS.funeralDue() }; });
  A(c.a && !c.b, 'a 가주 who fell a moment ago is due a funeral; one who fell long ago (or before this version) is not');
  let fh = await fellHead();
  A(fh.due, 'a 가주 fell for good: a funeral is due (' + fh.n + ', ' + fh.house + ')');
  await walk();
  A(await until(() => !!document.querySelector('.ov.funov'), 5000), 'after the lineage windows the funeral scene opens');
  await sleep(500);
  c = await ev(() => { var o = document.querySelector('.ov.funov'), i = DS.funeralInfo(), ps = [].slice.call(o.querySelectorAll('.fu-p')); return { info: i, fl: window.__fl, vis: ps.filter(function (p) { return +getComputedStyle(p).opacity > 0.5; }).length, n: ps.length }; });
  A(c.info && !c.info.lord && c.info.in >= 2 && c.info.out >= 1 && c.fl === 0 && c.vis < c.n && !c.info.all, 'funeral: ' + c.info.in + ' came, ' + c.info.out + ' could not, people arrive one by one (' + c.vis + '/' + c.n + ' so far), the flow waits');
  await page.mouse.click(195, 300); await sleep(600);      // 열자마자의 누름은 삼킨다 (0.5초) → 그 뒤 누르면 모두 보인다
  await page.mouse.click(195, 300); await sleep(700);
  c = await ev(() => {
    var o = document.querySelector('.ov.funov'), el = o.querySelector('.fun'), ps = [].slice.call(o.querySelectorAll('.fu-p')), btn = o.querySelector('[data-close]').getBoundingClientRect(), list = o.querySelector('.fu-list');
    var over = [].slice.call(o.querySelectorAll('.fu-in *')).filter(function (e) { var b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 0.5 || b.left < -0.5); }).length;
    return { all: el.classList.contains('all'), vis: ps.filter(function (p) { return +getComputedStyle(p).opacity > 0.9; }).length, n: ps.length, txt: o.innerText, rows: ps.map(function (p) { return p.querySelector('b').innerText + '(' + p.querySelector('small').innerText + ')「' + (p.querySelector('q') || {}).innerText + '」'; }), outs: [].map.call(o.querySelectorAll('.fu-os li'), function (l) { return l.innerText.replace(/\s+/g, ' '); }), pics: o.querySelectorAll('.fu-p canvas').length, dead: o.querySelectorAll('.fu-dead .gfr.dead canvas').length, ep: o.querySelector('.fu-ep').innerText, sw: document.documentElement.scrollWidth, over: over, btnOk: btn.bottom <= innerHeight && btn.height >= 44, scroll: list.scrollHeight - list.clientHeight };
  });
  console.log('FUNERAL ' + c.rows.join(' ') + ' | 못 온 이: ' + c.outs.join(', ') + ' | ' + c.ep);
  A(c.all && c.vis === c.n && c.pics === c.n && c.dead === 1 && c.sw <= 390 && !c.over && c.btnOk, 'a tap shows everyone at once: ' + c.n + ' portraits, the greyed dead, 「보낸다」 on screen, fits 390px (list scroll ' + c.scroll + 'px)');
  A(/장례/.test(c.txt) && c.txt.indexOf(fh.n) >= 0 && c.txt.indexOf(fh.house + '의 가주') >= 0 && /마지막 말/.test(c.txt) && /먼저 간다/.test(c.txt) && /장례에 온 이/.test(c.txt) && /오지 못한 이/.test(c.txt) && /묘비에 새긴 말/.test(c.txt) && !BAD.test(c.txt), 'funeral text: name, house, last words, attendees, absentees, epitaph 「' + c.ep + '」');
  const iL = c.rows.findIndex(r => /\((맹주|뒤를 이은 가주)\)/.test(r)), iH = c.rows.findIndex(r => /가문 가주\)/.test(r));      // 가족(배우자 · 아이)이 있으면 가족이 맨 앞에 온다: 맹주는 다른 가문 가주보다 앞
  const fam = c.rows.some(r => !/\((맹주|뒤를 이은 가주|.+ 가문 가주)\)/.test(r));      // 맹주가 가족(배우자 · 부모)으로 왔으면 그 사이로 적힌다
  if (!(fam || (iL >= 0 && (iH < 0 || iL < iH)))) console.log('ROWS ' + JSON.stringify(c.rows));
  A((fam || (iL >= 0 && (iH < 0 || iL < iH))) && c.rows.every(r => /\(.+\)/.test(r)) && c.rows.every(r => /「.{2,}」/.test(r)) && c.outs.every(o => /먼 싸움터|다쳐서|비어 있다/.test(o)), 'the 맹주 comes first, then close heads of houses, each with a line; absentees have a reason');
  await quietToast(); await shot('funeral_head');
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(500);
  c = await ev(() => { var o = document.querySelector('.ov.funov'), btn = o.querySelector('[data-close]').getBoundingClientRect(), over = [].slice.call(o.querySelectorAll('.fu-in *')).filter(function (e) { var b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 0.5 || b.left < -0.5); }).length, h = o.querySelector('.fu-n').getBoundingClientRect(); return { sw: document.documentElement.scrollWidth, over: over, btnOk: btn.bottom <= innerHeight && btn.top >= 0, nameOk: h.top >= 0 && h.bottom <= btn.top }; });
  A(c.sw <= 844 && !c.over && c.btnOk && c.nameOk, 'funeral in landscape: fits, name and button on screen'); await shot('funeral_head_landscape');
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  await page.click('.ov.funov [data-close]'); await sleep(500);
  c = await ev(a => { var s = DS.G.save, f = s.fallen.filter(function (x) { return x.id === a.mid && x.f; })[0], fn = f && f.fn, gr = a.others.map(function (id) { var m = s.mercs.filter(function (x) { return x.id === id; })[0]; return m && m.gr ? m.gr.k + m.gr.n : ''; }), pole = DS.funeralPole(s, { mid: a.mid, n: f.n }); return { fl: window.__fl, ov: document.querySelectorAll('.ov').length, fn: fn, gr: gr, pole: pole, due: DS.funeralDue(), bytes: fn ? JSON.stringify(fn).length : 0 }; }, fh);
  A(c.fl === 1 && c.ov === 0 && !c.due, '「보낸다」 closes the scene and the game goes on (callback once, nothing left due)');
  A(c.fn && c.fn.in.length >= 2 && c.fn.out.length >= 1 && c.fn.ep && c.fn.y >= 1 && c.fn.at === 'grave' && (fam || c.fn.in[0].r === 'lord') && c.bytes < 1400, 'record on the memorial row: who came, who could not, epitaph (' + c.bytes + ' bytes)');
  A(c.gr.length >= 1 && c.gr.every(g => g === 'grief1') && c.fn.gr && c.fn.gr.length === c.gr.length, 'heads of houses in the same sortie grieve for one fight (' + c.gr.join() + ')');
  A(/장례에 온 이/.test(c.pole) && /오지 못한 이/.test(c.pole) && /data-funeral="m\d+"/.test(c.pole), 'the memorial pole card gets 「장례에 온 이」 and a replay button');
  // 깃대 창에서 그 이름을 눌러 본다
  await ev(() => DS.poleOpen()); await sleep(500);
  c = await ev(n => { var bs = [].slice.call(document.querySelectorAll('.ov.poleov .pl-n')), b = bs.filter(function (x) { return x.innerText.trim() === n; }).pop(); if (b) b.click(); return !!b; }, fh.n0); await sleep(500);
  c = await ev(() => { var k = document.querySelector('.ov.poleov .pl-card'); return k ? { txt: k.innerText.replace(/\s+/g, ' '), sw: document.documentElement.scrollWidth, re: !!k.querySelector('[data-funeral]') } : null; });
  A(c && /장례에 온 이/.test(c.txt) && /묘비에 새긴 말/.test(c.txt) && c.re && c.sw <= 390, 'pole card shows the funeral lines (' + (c ? c.txt.slice(0, 80) : '') + ')');
  await shot('pole_card_funeral');
  await page.click('.ov.poleov [data-funeral]'); await sleep(900);
  c = await ev(() => { var o = document.querySelector('.ov.funov'); return { on: !!o, grief: o ? !!o.querySelector('.fu-gr') : null, info: DS.funeralInfo() }; });
  A(c.on && c.grief === false && c.info.in >= 2, '「장례 다시 보기」 replays the scene from the record (no grief note the second time)');
  await ev(() => DS.ui.closeAll());
  // 조용한 시험 · 연출 끔: 장면 없이 기록만
  await ev(() => { DS.funeralForce = false; });
  fh = await fellHead(); await sleep(900); await walk(); await sleep(300);
  c = await ev(a => { var s = DS.G.save, f = s.fallen.filter(function (x) { return x.id === a.mid && x.f; })[0]; return { ov: !!document.querySelector('.ov.funov'), fl: window.__fl, fn: !!(f && f.fn && f.fn.in.length) }; }, fh);
  A(!c.ov && c.fl === 1 && c.fn, 'quiet test run: no scene, the flow continues at once, the record is still kept');
  await ev(() => { DS.funeralForce = true; DS.G.save.opt.cine = 'off'; });
  fh = await fellHead(); await sleep(900); await walk(); await sleep(300);
  c = await ev(a => { var s = DS.G.save, f = s.fallen.filter(function (x) { return x.id === a.mid && x.f; })[0]; return { ov: !!document.querySelector('.ov.funov'), fl: window.__fl, fn: !!(f && f.fn) }; }, fh);
  A(!c.ov && c.fl === 1 && c.fn, '「사건 연출: 끔」: no scene, record kept');
  c = await ev(() => { var G = DS.G; G.stand = { on: 1 }; var a = DS.funeralDue(), w = DS.funeralWrap(null, false); G.stand = null; return { a: a, w: w === null }; });
  A(!c.a && c.w, 'the last wave (temporary downs) never opens a funeral');

  // ── ③ 장례: 맹주 (추도 → 후계 → 장례) ──
  await ev(() => { var G = DS.G, s = G.save, h = s.chars[s.hero]; s.opt.cine = 'full'; DS.funeralForce = true; window.__old = { pid: h.pid, house: DS.houseName(s), name: DS.charName(h, s) }; h.down = true; var q = DS.linSettle(s, '잿빛 변경'); G.lineageQ = (G.lineageQ || []).concat(q); window.__fl2 = 0; DS.lineageFlush(function () { window.__fl2++; }); });
  let steps = [];
  for (let i = 0; i < 60; i++) {
    const st = await ev(() => ({ fun: !!document.querySelector('.ov.funov'), fl2: window.__fl2, cine: !!document.querySelector('.cine'), story: !!document.querySelector('.ov.story'), rite: (document.querySelector('.ov.rite .eyebrow') || {}).textContent || (document.querySelector('.ov.rite') ? 'rite' : '') }));
    if (st.fun || st.fl2) break;
    if (st.rite && steps[steps.length - 1] !== st.rite) steps.push(st.rite);
    if (st.cine) await page.click('.cine').catch(() => {});
    else if (st.story) await L.skipStory(page, 5);
    else if (await page.$('.ov.rite #yesHeir')) await page.click('.ov.rite #yesHeir').catch(() => {});
    else if (await page.$('.ov.rite [data-lgheir]')) await page.click('.ov.rite [data-lgheir]').catch(() => {});
    else if (await page.$('.ov.rite [data-lgstep="pick"]')) await page.click('.ov.rite [data-lgstep="pick"]').catch(() => {});
    else { const b = await page.$('.ov .btn.gold, .ov [data-close]'); if (b) await b.click().catch(() => {}); }
    await sleep(600);
  }
  await sleep(600);
  c = await ev(() => { var o = document.querySelector('.ov.funov'), s = DS.G.save, h = s.chars[s.hero]; return { on: !!o, info: DS.funeralInfo(), fl2: window.__fl2, vac: !!h.vac, old: window.__old, txt: o ? o.querySelector('.fu-h').innerText.replace(/\s+/g, ' ') : '', first: o ? (o.querySelector('.fu-p small') || {}).innerText : '', others: document.querySelectorAll('.ov:not(.funov)').length }; });
  A(steps.length >= 2 && c.on && c.info.lord && c.fl2 === 0 && !c.vac && c.others === 0, 'the 맹주 fell: the old windows all come first (' + steps.join(' → ') + '), then the funeral, with the heir already seated');
  A(c.txt.indexOf(c.old.name) >= 0 && c.txt.indexOf('맹주, ' + c.old.house) >= 0 && /새 맹주|아들|딸|배우자|형제|자매|같은 가문/.test(c.first), 'the 맹주\'s funeral names the house as it was (' + c.old.house + '); family or the heir stands first (' + c.first + ')');
  await ev(() => document.querySelector('.ov.funov').fun.all()); await sleep(500); await quietToast(); await shot('funeral_lord');
  await page.click('.ov.funov [data-close]'); await sleep(600);
  c = await ev(() => { var s = DS.G.save, p = s.lin.P[window.__old.pid], dl = DS.funeralDl(s, window.__old.pid), rt = DS.fixSave(JSON.parse(JSON.stringify(s))), bad = JSON.parse(JSON.stringify(s)); bad.lin.P[window.__old.pid].fn = { in: [{ n: 5 }, { n: '가', r: 'zz' }, { n: '나', r: 'son', f: ['x y'], s: 9 }], out: 'q', ep: 7 }; bad.fallen[bad.fallen.length - 1].fn = 'x'; var ok = true; try { bad = DS.fixSave(bad); } catch (e) { ok = String(e); }
    return { fl2: window.__fl2, fn: p.fn, dl: dl, rt: JSON.stringify(rt.lin.P[window.__old.pid].fn) === JSON.stringify(p.fn), ok: ok, badFn: JSON.stringify(bad.lin.P[window.__old.pid].fn), badF: bad.fallen[bad.fallen.length - 1].fn === undefined }; });
  A(c.fl2 === 1 && c.fn && c.fn.hn === (await ev(() => window.__old.house)) && c.fn.in.length >= 1 && c.rt, 'record on the lineage row (house then: ' + (c.fn || {}).hn + '), round-trips through fixSave');
  A(/장례에 온 이/.test(c.dl) && /묘비에 새긴 말/.test(c.dl) && /data-funeral="p\d+"/.test(c.dl), 'person window lines: 「장례에 온 이」, epitaph, replay');
  A(c.ok === true && c.badFn === '{"y":1,"at":"grave","hn":"","ep":"","in":[{"n":"나","r":"son"}],"out":[]}' && c.badF, 'save guard: broken funeral records are cleaned (' + c.badFn + ')');
  await L.closeAll(page);

  // ── ④ 컷인 ──
  await L.newGame(page, { cls: 'inf', name: '한울' });
  await L.edit(page, function () { s.gold = 300000; DS.houseOpenN(s, 9); DS.mercTidy(s); DS.pSync(s); for (var id = 1; id <= 9; id++) DS.applyClear(s, DS.scn(id)); DS.charList(s).forEach(function (c) { var b = c.id === s.hero ? c.ps : DS.bearer(s, c); c.L = 100; if (b) { b.L = 100; b.exp = 0; } }); DS.mercTidy(s); DS.pSync(s); s.cineQ = []; s.news = []; });
  await L.closeAll(page);
  await ev(() => { DS.ui.closeAll(); DS.G.quiet = true; DS.G.save.opt.cine = 'full'; DS.G.save.opt.speed = 1; DS.funeralForce = false; DS.cutinForce = false; DS.startScenario(DS.scn(10)); });
  await sleep(700); await L.skipStory(page, 5); await sleep(5600);      // 훈수 알림이 지나갈 때까지
  await ev(() => { var G = DS.G, sim = G.sim; G.pause = true; window.__boss = function () { return sim.units.filter(function (u) { return u.side === 'enemy' && u.role === 'boss' && !u.dead; })[0]; }; });
  c = await ev(() => { var sim = DS.G.sim; return { d: DS.cutin('boss', { by: sim.cmds()[0], foe: window.__boss() }), el: !!document.querySelector('#cutin.on') }; });
  A(c.d === 0 && !c.el, 'quiet test run: no cut-in');
  c = await ev(() => { var sim = DS.G.sim; DS.cutinForce = true; DS.G.save.opt.cine = 'off'; var d = DS.cutin('boss', { by: sim.cmds()[0], foe: window.__boss() }); DS.G.save.opt.cine = 'full'; return d; });
  A(c === 0, '「사건 연출: 끔」: no cut-in');
  const cutFit = async (what, W) => { const r = await ev(() => { var el = document.querySelector('#cutin'), b = el.getBoundingClientRect(), bot = document.querySelector('#bot').getBoundingClientRect(), top = document.querySelector('#top').getBoundingClientRect(), t = el.querySelector('.ci-t').getBoundingClientRect(), nm = el.querySelector('.ci-t b').getBoundingClientRect(); return { pe: getComputedStyle(el).pointerEvents, l: b.left, r: b.right, clearBot: b.bottom <= bot.top + 1, clearTop: b.top >= top.bottom - 1 || innerWidth > 600, sw: document.documentElement.scrollWidth, tw: t.width, nmIn: nm.right <= innerWidth + 0.5 && nm.left >= 0, hit: document.elementFromPoint(Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)) }; }); A(r.pe === 'none' && r.sw <= W && r.clearBot && r.clearTop && r.tw >= 110 && r.nmIn, what + ': never takes a tap (pointer-events none), stays clear of the top bar and the buttons, text column ' + Math.round(r.tw) + 'px, fits ' + W + 'px'); };
  // ① 결정타
  c = await ev(() => { var sim = DS.G.sim, d = DS.cutin('boss', { by: sim.cmds()[0], foe: window.__boss() }); return { d: d, info: DS.cutinInfo(), cv: document.querySelectorAll('#cutin canvas').length, name: window.__boss().name }; });
  A(c.d > 0 && c.d <= 1200 && c.info.on && c.info.k === 'boss' && c.info.text.indexOf('결정타') >= 0 && c.info.text.indexOf(c.name) >= 0 && /한울의 한 방/.test(c.info.text) && c.cv === 2, 'boss kill cut-in: 「' + c.info.text.replace(/\n/g, ' / ') + '」 ' + c.d + 'ms, two portraits');
  await sleep(480); await cutFit('boss cut-in', 390); await quietToast(); await shot('cutin_boss');
  await sleep(c.d - 480 + 260);
  c = await ev(() => ({ info: DS.cutinInfo(), cv: document.querySelectorAll('#cutin canvas').length }));
  A(!c.info.on && c.cv === 0, 'the cut-in is gone after its time and its canvases are freed');
  // 배속 · 가볍게 · 움직임 줄이기
  c = await ev(() => { var sim = DS.G.sim, s = DS.G.save, o = {}, go = function () { return DS.cutin('boss', { by: sim.cmds()[0], foe: window.__boss() }); };
    s.opt.speed = 1.5; o.s15 = go(); s.opt.speed = 2; o.s2 = go(); s.opt.fxq = 'lite'; o.lite = go(); o.liteCls = DS.cutinInfo().lite; o.ln = getComputedStyle(document.querySelector('#cutin .ci-ln')).display; delete s.opt.fxq; s.opt.speed = 1; s.opt.cine = 'short'; o.short = go(); s.opt.cine = 'full';
    s.opt.calm = true; DS.applyCalm(); o.calm = go(); o.calmCls = DS.cutinInfo().calm; o.an = getComputedStyle(document.querySelector('#cutin .ci-f')).animationName; o.pl = getComputedStyle(document.querySelector('#cutin .ci-pl')).animationName; s.opt.calm = false; DS.applyCalm(); return o; });
  A(c.s15 === 900 && c.s2 === 780 && c.lite === 624 && c.liteCls && c.ln === 'none' && c.short === 840 && c.calm === 1050 && c.calmCls && c.an === 'none' && c.pl === 'ciStill', 'shorter at 1.5x and 2x (' + c.s15 + ', ' + c.s2 + 'ms), lighter with 「효과: 가볍게」 (' + c.lite + 'ms, no speed lines), 「짧게」 ' + c.short + 'ms, calm mode is a still frame');
  await sleep(1300);
  // ③ 혼자 남았다 (곧바로 부른 것)
  c = await ev(() => { var sim = DS.G.sim, d = DS.cutin('last', { u: sim.cmds()[1] }); return { d: d, info: DS.cutinInfo(), n: sim.cmds()[1].name }; });
  A(c.d > 0 && c.d <= 1200 && c.info.k === 'last' && /혼자 남았다/.test(c.info.text) && c.info.text.indexOf(c.n) >= 0 && !BAD.test(c.info.text), 'last-standing cut-in: 「' + c.info.text.replace(/\n/g, ' / ') + '」');
  await sleep(480); await cutFit('last-standing cut-in', 390); await shot('cutin_last_standing'); await sleep(900);
  // 가로
  await page.setViewportSize({ width: 844, height: 390 }); await sleep(700);
  await ev(() => { var sim = DS.G.sim; DS.cutin('boss', { by: sim.cmds()[0], foe: window.__boss() }); });
  await sleep(480); await cutFit('boss cut-in in landscape', 844); await quietToast(); await shot('cutin_boss_landscape'); await sleep(900);
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(700);
  // ② 삼합기 4단계: 진짜 길 (조용한 시험에서는 원래 이름판 그대로 · 켜면 컷인이 이름판의 글 상자를 대신한다)
  const fireTrio = async () => {
    await ev(() => { var G = DS.G, sim = G.sim; G.pause = false; sim.units.forEach(function (u) { if (u.side === 'enemy' && !u.dead) { sim.rouse(u); u.hp = u.mhp = Math.max(u.mhp, 5e7); } }); sim.tri.g = 100; });
    let w = 'x'; for (let i = 0; i < 80; i++) { w = await ev(() => DS.G.sim.trioWhy()); if (!w) break; await ev(() => { DS.G.sim.tri.g = 100; }); await sleep(150); }
    if (w) return 'why:' + w;
    return ev(() => { var sim = DS.G.sim, p = sim.trioPick() ? sim.trioCluster(sim.trioUnits()[0]) : null; return String(sim.trioFire(p ? { x: p.x, y: p.y } : null)); });
  };
  c = await ev(() => DS.G.sim.tri && DS.G.sim.tri.st);
  A(c === 4, 'the party is at 삼합기 stage 4');
  await ev(() => { DS.cutinForce = false; });
  let fr = await fireTrio();
  let got = await until(() => !!document.querySelector('#trioplate.on'), 9000);
  c = await ev(() => ({ plate: !!document.querySelector('#trioplate.on'), cn4: !!document.querySelector('#trioplate.cn4'), cut: !!document.querySelector('#cutin.on'), box: document.querySelector('#trioplate .tpb') ? getComputedStyle(document.querySelector('#trioplate .tpb')).visibility : '' }));
  A(got && c.plate && !c.cn4 && !c.cut && c.box === 'visible', 'quiet test run (fire ' + fr + '): the stage-4 name plate shows as before, no cut-in');
  A(await until(() => !(DS.G.sim.tri && DS.G.sim.tri.run), 15000), 'the first 삼합기 finishes');
  await ev(() => { DS.cutinForce = true; }); await sleep(300);
  fr = await fireTrio();
  got = await until(() => { var i = DS.cutinInfo(); return !!(i && i.on && i.k === 'trio4'); }, 9000);
  c = await ev(() => { var i = DS.cutinInfo(), pl = document.querySelector('#trioplate'), box = pl && pl.querySelector('.tpb'), run = DS.G.sim.tri.run; return { info: i, plate: !!(pl && pl.classList.contains('on')), cn4: !!(pl && pl.classList.contains('cn4')), box: box ? getComputedStyle(box).visibility : '', cv: document.querySelectorAll('#cutin .ci-f canvas').length, name: box ? box.querySelector('b').textContent.trim() : '', spd: DS.G.save.opt.speed }; });
  A(got && c.info.ms <= 1200 && c.plate && c.cn4 && c.box === 'hidden' && c.cv === 3 && c.name && c.info.text.replace(/\s+/g, '').indexOf(c.name.replace(/\s+/g, '')) >= 0 && /삼합기/.test(c.info.text), 'stage-4 cut-in (fire ' + fr + '): three portraits and 「' + c.name + '」, it replaces the name box while the plate itself stays on');
  await ev(() => { DS.G.pause = true; }); await sleep(380); await cutFit('삼합기 cut-in', 390); await quietToast(); await shot('cutin_trio4');
  await ev(() => { DS.G.pause = false; });
  A(await until(() => !(DS.G.sim.tri && DS.G.sim.tri.run), 15000), 'the 삼합기 runs to its end with the cut-in on (the fight never stops)');
  await sleep(600);
  // ③ 혼자 남았다: 진짜 길 — 가주 둘이 쓰러진다 (한 싸움에 한 번)
  await ev(() => { var G = DS.G, sim = G.sim, s = G.save; window.__n0 = DS.cutinInfo().n; var us = sim.cmds().filter(function (u) { return u.ch !== s.hero; }); us.forEach(function (u) { sim.kill(u); }); });
  got = await until(() => { var i = DS.cutinInfo(); return i.on && i.k === 'last'; }, 6000);
  c = await ev(() => ({ info: DS.cutinInfo(), flag: DS.G.sim._cnLast, left: DS.G.sim.cmds().filter(function (u) { return !u.dead; }).length }));
  A(got && c.flag === 1 && c.left === 1 && /혼자 남았다/.test(c.info.text) && /한울/.test(c.info.text), 'both 가주 fell: 「혼자 남았다」 fires for the 맹주 (' + c.info.text.replace(/\n/g, ' / ') + ')');
  await sleep(1500);
  c = await ev(() => { var i = DS.cutinInfo(); return { n: i.n - window.__n0, on: i.on }; });
  A(c.n === 1 && !c.on, 'once per fight');
  // ① 결정타: 진짜 길 — 맹주가 우두머리를 쓰러뜨린다 → 컷인 · 영상이 쓸 기록
  await ev(() => { var G = DS.G, sim = G.sim, s = G.save, b = window.__boss(), me = sim.byId['c' + s.hero]; window.__bn = b.name; window.__n0 = DS.cutinInfo().n; b.hp = b.mhp = 10; sim.hurt(b, 1e9, me, {}); });
  got = await until(() => { var i = DS.cutinInfo(); return i.n > window.__n0 && i.k === 'boss'; }, 6000);
  c = await ev(() => { var s = DS.G.save, i = DS.cutinInfo(), bk = s.film && s.film.bk ? s.film.bk : []; return { info: i, bk: bk, bn: window.__bn }; });
  A(got && c.bk.length === 1 && c.bk[0].sid === 10 && c.bk[0].g === 1 && c.bk[0].n === '한울' && c.bk[0].f && c.bk[0].f[3] === 1, 'killing blow on the scenario boss: cut-in fired and the kill is noted for the film (' + JSON.stringify(c.bk[0]) + ')');
  // 싸움이 끝난다: 조용한 시험이라 장례 장면은 없고 기록만 (쓰러진 가주 둘)
  await sleep(3500);
  let ok = await L.settle(page, 40000), mourned = 0; for (let i = 0; i < 40 && await ev(() => !!document.querySelector('.cine') || DS.funeralDue()); i++) { if (await page.$('.cine')) { mourned = 1; await page.click('.cine').catch(() => {}); } else { const b = await page.$('.ov [data-close], .ov .btn.gold'); if (b) await b.click().catch(() => {}); } await sleep(500); }      // 7.10.2: 쓰러진 가주의 추모 장면과 추도 창이 먼저 온다. 넘기면 장례 기록이 남는다
  ok = await L.settle(page, 20000);
  A(mourned === 1, 'the memorial scene comes first and lets go when tapped');
  c = await ev(() => { var s = DS.G.save, F = DS.filmBuild(s, 1), b = F ? F.sc.filter(function (x) { return x.k === 'boss' && x.x.sid === 10; })[0] : null, fs = s.fallen.filter(function (f) { return f.f; }); return { cleared: !!s.cleared[10], fun: fs.map(function (f) { return f.fn ? f.fn.in.length + '/' + f.fn.out.length : 'none'; }), b: b ? { n: b.n, l: null } : null, funov: !!document.querySelector('.ov.funov'), deaths: F ? F.sc.filter(function (x) { return x.k === 'death'; }).map(function (x) { return x.x.fn; }) : [] }; });
  A(ok && c.cleared && !c.funov && c.fun.length === 2 && c.fun.every(f => f !== 'none'), 'the fight is won and settles; both fallen 가주 got their funeral records without a scene in the quiet run (' + c.fun.join(', ') + ')');
  A(c.deaths.length >= 1 && c.deaths.every(n => n >= 1), 'a later film can say how many came to each funeral (' + c.deaths.join(', ') + ')');
};
