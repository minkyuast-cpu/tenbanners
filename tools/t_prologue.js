// 「서막」 (prologue.js · 주인 요청): 이 기기에서 처음 「새로 시작」을 누르면 병과를 고르기 전에 옛이야기를 먼저 본다
//   글 장면 → 진짜 엔진으로 도는 큰 싸움(열 선대 · 병사 · 문에서 쏟아지는 어스름 · 손댈 곳 두 번) → 문이 닫힌다 → 해돋이 → 이천 년 뒤의 저녁 → 「누가 깃발을 들 것인가」 → 병과 고르는 창
//   한 번 본 기기 · 하던 판이 있는 기기 · 「사건 연출」 끔에서는 틀지 않는다. 「서막 다시 보기」로 다시 본다. 안에서 오류가 나도 창은 뜬다.
//   자동 시험 브라우저에서는 DS.prologueForce 가 있어야 저절로 튼다 (옛 시험이 그대로 돌게).
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  const info = () => ev(() => DS.prologueInfo());
  const until = async (fn, arg, ms, what) => { try { await page.waitForFunction(fn, arg, { timeout: ms || 20000, polling: 100 }); } catch (e) { throw new Error('ASSERT timed out: ' + what + ' ' + JSON.stringify(await info())); } };
  const fresh = async (o) => {
    await ev(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
    await ev((o) => { DS.prologueForce = !o || o.force !== false; if (o && o.calm) DS.gfxOpt = { calm: true }; if (o && o.cine) DS.G.save = { opt: { cine: o.cine } }; if (o && o.fail) DS.prologueFail = o.fail; }, o || null);
  };
  const box = (sel) => ev((sel) => { const e = document.querySelector(sel); if (!e || e.hidden || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, in: r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 }; }, sel);
  const apart = (a, b) => !a || !b || a.r <= b.l + 0.5 || b.r <= a.l + 0.5 || a.b <= b.t + 0.5 || b.b <= a.t + 0.5;
  const T = await ev(() => DS.PROLOGUE_TEXT), KEY = 'tenbanners_prologue';
  let c, f;

  // ① 처음 온 기기: 자동 시험 브라우저에서는 손잡이가 있어야 튼다
  await fresh({ force: false });
  c = await ev(() => ({ robot: !!navigator.webdriver, want: DS.prologueWanted(false), seen: DS.prologueSeen() }));
  A(c.robot && !c.want && !c.seen, 'under an automated browser it does not play by itself (old tests that press #btnNew are untouched)');
  c = await ev(() => { DS.prologueForce = true; const a = DS.prologueWanted(false), b = DS.prologueWanted(true); DS.prologueOff = true; const d = DS.prologueWanted(false); DS.prologueOff = false; DS.G.quiet = true; const e = DS.prologueWanted(false); DS.G.quiet = false; return { a, b, d, e }; });
  A(c.a && !c.b && !c.d && !c.e, 'a new device wants it; a device with a save, DS.prologueOff and a quiet test do not');

  // ② 새로 시작 → 병과 창이 아니라 서막이 먼저
  await page.click('#btnNew'); await sleep(500);
  c = await ev(() => ({ on: DS.prologueOn(), form: !!document.querySelector('#goNew'), z: +getComputedStyle(document.querySelector('.ov.prolog')).zIndex, bgm: DS.Audio.now() }));
  f = await info();
  A(c.on && !c.form && f.ph === 'card' && f.card === T.intro[0] && f.mode === 'full' && !f.calm, 'the first 「새로 시작」 opens the prologue, not the class form: 「' + f.card + '」');
  A(c.bgm === 'dark', 'the tune changes after the press (' + c.bgm + ')');
  const sk = await box('.prol-skip');
  A(sk && sk.in && sk.h >= 44 && sk.w >= 44 && (await ev(() => document.querySelector('.prol-skip').innerText)) === '건너뛰기', 'one 「건너뛰기」 button, ' + Math.round(sk.w) + '×' + Math.round(sk.h) + ' inside the screen');
  await shot('card');
  // 누르면 다음 장
  await sleep(250); await page.mouse.click(190, 420); await sleep(350);
  f = await info(); A(f.card === T.intro[1], 'a tap goes to the next card: 「' + f.card.replace(/\n/g, ' / ') + '」');
  await page.mouse.click(190, 420); await sleep(350);
  f = await info(); A(f.card === T.intro[2], 'and the next: 「' + f.card.replace(/\n/g, ' / ') + '」');
  await page.mouse.click(190, 420);
  // ③ 싸움: 진짜 엔진이 돈다
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.t > 0.6; }, null, 15000, 'battle starts');
  f = await info();
  A(f.ally >= 50 && f.enemy >= 18 && f.anc === 10 && f.kim, 'the battle is on: ' + f.ally + ' on our side (ten founders, 김철수, soldiers) against ' + f.enemy + ' of the dusk');
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), g = cv.getContext('2d'), d = g.getImageData(0, Math.floor(cv.height * 0.2), cv.width, Math.floor(cv.height * 0.4)).data, seen = {}; for (let i = 0; i < d.length; i += 4 * 97) seen[(d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4)] = 1; return { cols: Object.keys(seen).length, w: cv.width, h: cv.height, cw: cv.clientWidth, ch: cv.clientHeight }; });
  A(c.cols > 40 && c.cw === 390 && c.ch === 844, 'the battlefield fills the screen and is drawn (' + c.cols + ' shades in the middle band)');
  const f0 = f;
  await until(() => DS.prologueInfo().caps.length >= 3, null, 15000, 'three captions');
  f = await info();
  A(f.caps[0] === T.place && f.caps[1] === '바우: ' + T.inf && f.caps[2] === '너울: ' + T.mar, 'captions come in order: ' + f.caps.join(' | '));
  A(f.spawned > f0.spawned && f.kills > f0.kills && f.ults >= 1 && f.simT > f0.simT + 3, 'the simulation really runs: ' + (f.spawned - f0.spawned) + ' more came out, ' + f.kills + ' fell, ' + f.ults + ' ultimates so far');
  const cap = await box('.prol-cap');
  A(cap && cap.in && apart(cap, sk), 'the caption box is inside the screen and clear of the skip button');
  await shot('battle');
  // ④ 손댈 곳 하나: 「지금!」
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'now'; }, null, 15000, 'the first prompt');
  f = await info();
  const act = await box('.prol-act'), hint = await ev(() => document.querySelector('.prol-hint').innerText), cap2 = await box('.prol-cap');
  A(f.caps[3] === '우레: ' + T.cav && hint === T.nowHint && !/\n/.test(hint), 'big ones come out, and a prompt says what to do in one line: 「' + hint + '」');
  A(act && act.in && act.h >= 44 && act.w >= 44 && apart(act, sk) && apart(act, cap2) && act.t > 844 / 2, 'the 「' + T.now + '」 button is ' + Math.round(act.w) + '×' + Math.round(act.h) + ', in thumb reach, not under the skip button or the caption');
  await shot('prompt_now');
  const u0 = f.ults;
  await page.click('.prol-act');
  await until((u) => { const f = DS.prologueInfo(); return f.ults >= u + 6; }, u0, 8000, 'the volley');
  f = await info();
  A(f.prompts[0].k === 'now' && f.prompts[0].how === 'tap' && !f.prompt && f.caps[4] === '제비: ' + T.nowTap, 'tapping it fires the ten houses\' ultimates (' + (f.ults - u0) + ' more) and a cheer: 「' + f.caps[4] + '」');
  await sleep(500); await shot('volley');
  A(f.peak >= 60 && f.peak <= 115 && f.ally + f.spawned > 100, 'the scale: ' + f.peak + ' alive at the busiest, ' + (f.ally + f.spawned) + ' fighters so far (plus ' + (await ev(() => DS.PROLOGUE.rows.length * 20)) + ' waiting in the rear ranks)');
  // ⑤ 김철수가 들어가고, 문을 닫는다 (길게 누른다)
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'push'; }, null, 25000, 'the gate prompt');
  f = await info();
  A(f.caps.indexOf('김철수: ' + T.kimGo) === 5 && f.caps.indexOf('달래: ' + T.cle) === 6 && f.caps.indexOf('김철수: ' + T.kimShut) === 7 && !f.kim, '김철수 walks in and calls from inside: ' + f.caps.slice(5, 8).join(' | '));
  const act2 = await box('.prol-act'), cap3 = await box('.prol-cap');
  A(f.prompt.hold && f.gate === 0 && act2.in && act2.h >= 44 && apart(act2, sk) && apart(act2, cap3) && (await ev(() => document.querySelector('.prol-hint').innerText)) === T.pushHint, 'the second prompt is a hold: 「' + T.pushHint + '」');
  await page.mouse.move(act2.l + act2.w / 2, act2.t + act2.h / 2); await page.mouse.down(); await sleep(900);
  f = await info(); A(f.gate > 0.15 && f.gate < 1 && f.prompt, 'holding it closes the gate little by little (' + Math.round(f.gate * 100) + '%)');
  await shot('gate_closing');
  await until(() => DS.prologueInfo().gate >= 1, null, 8000, 'gate shut'); await page.mouse.up();
  f = await info();
  A(f.prompts.length === 2 && f.prompts[1].how === 'hold' && f.caps[f.caps.length - 1] === '등불: ' + T.mon && (await ev(() => DS.Audio.now())) === '', 'the gate shuts, the music stops, and 등불 speaks: 「' + T.mon + '」');
  await until(() => { const f = DS.prologueInfo(); return f.ph !== 'battle' || f.enemy === 0; }, null, 15000, 'the last push');
  f = await info();
  A(f.anc === 10 && f.enemy === 0, 'the last push clears the field, and all ten founders are still standing');
  await sleep(600); await shot('gate_shut');
  // ⑥ 고요 → 해돋이 → 이천 년 뒤 → 넘겨주는 한 줄
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'shut' && f.card; }, null, 15000, 'the silent card');
  f = await info(); A(f.card === T.shut[0] && f.ally == null, 'black screen: 「' + f.card.replace(/\n/g, ' / ') + '」 (the battle is let go)');
  await sleep(400); await page.mouse.click(190, 420);
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'dawn' && f.card; }, null, 8000, 'dawn');
  await sleep(1500);
  c = await ev(() => { const p = document.querySelector('.prol-pic'), cv = p.querySelector('canvas'); return { k: p.dataset.k, cv: !!cv && cv.width > 0, on: p.classList.contains('on'), bgm: DS.Audio.now(), card: DS.prologueInfo().card }; });
  A(c.k === 'dawn' && c.cv && c.on && c.bgm === 'ending' && c.card === T.dawn[0], 'the sun comes up (the ending\'s sunrise picture): 「' + c.card + '」');
  await shot('dawn');
  await page.mouse.click(190, 420); await sleep(400); f = await info(); A(f.card === T.dawn[1], '「' + f.card + '」');
  await page.mouse.click(190, 420);
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'peace' && f.card; }, null, 8000, 'peace');
  await sleep(1300);
  c = await ev(() => { const p = document.querySelector('.prol-pic'), s = p.querySelector('svg'); return { k: p.dataset.k, svg: !!s, text: s ? s.querySelectorAll('text').length : -1, card: DS.prologueInfo().card, bgm: DS.Audio.now() }; });
  A(c.k === 'town' && c.svg && c.text === 0 && c.card === T.peace[0], 'three hundred years on: the town by the river, no letters in the picture: 「' + c.card + '」');
  await shot('peace');
  for (let i = 1; i < T.peace.length; i++) { await page.mouse.click(190, 420); await sleep(400); f = await info(); A(f.card === T.peace[i], '「' + f.card + '」'); }
  await page.mouse.click(190, 420);
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'last'; }, null, 8000, 'the hand-over card');
  await sleep(500); f = await info();
  A(f.card === T.last && /누가 깃발을 들 것인가/.test(f.card), 'the last card hands over: 「' + f.card + '」');
  A(f.cards.join('|') === T.intro.concat(T.shut, T.dawn, T.peace, [T.last]).join('|'), 'all the cards came in order (' + f.cards.length + ')');
  await shot('handover');
  const bad = await L.badText(page, '.prol'); A(!bad.length, 'no broken text in the prologue ' + JSON.stringify(bad));
  await page.mouse.click(190, 420);
  await page.waitForSelector('#goNew', { timeout: 8000 }); await sleep(400);
  c = await ev((KEY) => ({ on: DS.prologueOn(), info: DS.prologueInfo(), seen: localStorage.getItem(KEY), form: !!document.querySelector('.ngov #goNew'), bgm: DS.Audio.now(), save: !!DS.G.save, prol: !!document.querySelector('.ov.prolog:not(.ghost)') }), KEY);
  A(!c.on && !c.info && !c.prol && c.form && c.seen === '1' && c.bgm === 'title' && !c.save, 'then the class form opens as before; the device remembers it was seen, the title tune is back, nothing is saved');
  // ⑦ 창에 「서막 다시 보기」
  const rp = await box('#ngPro');
  A(rp && rp.in && rp.h >= 44 && (await ev(() => document.querySelector('#ngPro').innerText)) === '서막 다시 보기', 'the form has a small 「서막 다시 보기」 button (' + Math.round(rp.w) + '×' + Math.round(rp.h) + ')');
  await shot('form');
  // ⑧ 그 뒤의 시작은 예전 그대로: 병과 → 맹주가 뽑힌다 → 이야기
  await page.click('[data-c="cav"]'); await ev(() => { DS.wiStartForce = 'lubu'; });
  await page.click('#goNew'); await sleep(500);
  c = await ev(() => ({ draw: !!document.querySelector('.sdraw'), name: DS.G.save && DS.G.save.name, raw: JSON.stringify(DS.G.save) }));
  A(c.draw && c.name === '여포' && !/prolog/i.test(c.raw), 'class → the lord is drawn (여포) as before; the save has nothing about the prologue');
  await ev(() => { DS.wiStartForce = null; DS.startDrawEnd(); }); await sleep(700);
  c = await ev(() => ({ story: !!document.querySelector('.ov.story'), game: !document.querySelector('#s-game').hidden }));
  A(c.story && c.game, 'and the opening story starts in town');

  // ⑨ 이 기기에 하던 판이 있다: 본 적이 없어도 틀지 않는다
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page); await ev(() => DS.ui.persist()); await sleep(300);
  await ev((KEY) => { localStorage.removeItem(KEY); }, KEY); await page.reload(); await page.waitForSelector('#btnNew'); await ev(() => { DS.prologueForce = true; });
  c = await ev(() => ({ cont: !!document.querySelector('#btnCont'), seen: DS.prologueSeen() }));
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(300);
  A(c.cont && !c.seen && !(await ev(() => DS.prologueOn())) && (await ev(() => /하던 판이 있습니다/.test(document.querySelector('.ngov').innerText))), 'a device with a game in progress goes straight to the form (the player is not new)');

  // ⑩ 한 번 본 기기는 다시 틀지 않는다 · 건너뛰기는 곧바로 듣는다
  await fresh();
  await page.click('#btnNew'); await sleep(120);
  await page.click('.prol-skip'); await page.waitForSelector('#goNew', { timeout: 5000 });
  c = await ev((KEY) => ({ on: DS.prologueOn(), seen: localStorage.getItem(KEY) }), KEY);
  A(!c.on && c.seen === '1', 'skip works at once (0.1s after it opens) and lands on the class form; skipping counts as seen');
  await page.click('.ngov [data-close]'); await sleep(400);
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(200);
  A(!(await ev(() => DS.prologueOn())), 'the second 「새로 시작」 does not play it');
  // ⑪ 「서막 다시 보기」: 틀고, 같은 창으로 돌아온다
  await page.click('[data-c="mag"]'); await page.fill('#ghName', '새벽');
  await page.click('#ngPro'); await sleep(500);
  f = await info();
  A(f && f.replay && f.ph === 'card' && f.card === T.intro[0], '「서막 다시 보기」 plays it again over the form');
  for (let i = 0; i < 3; i++) { await sleep(350); await page.mouse.click(190, 420); }
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.t > 1.2; }, null, 15000, 'battle on replay');
  await page.click('.prol-skip'); await sleep(500);
  c = await ev(() => ({ on: DS.prologueOn(), pick: document.querySelector('.ncard.on').dataset.c, name: document.querySelector('#ghName').value, forms: document.querySelectorAll('.ov.ngov:not(.ghost)').length, bgm: DS.Audio.now(), cv: document.querySelectorAll('.prol-cv').length }));
  A(!c.on && c.pick === 'mag' && c.name === '새벽' && c.forms === 1 && c.bgm === 'title', 'skipping in the middle of the battle returns to the same form (법사 and the name are still chosen), one form only');

  // ⑫ 가만히 두어도 넘어간다 (짧게 보기: 손댈 곳은 하나)
  await fresh({ cine: 'short' });
  const t0 = Date.now();
  await page.click('#btnNew'); await sleep(400);
  f = await info(); A(f.mode === 'short' && f.card === T.introShort[0], '「사건 연출」 짧게: 「' + f.card + '」');
  await until(() => { const f = DS.prologueInfo(); return f && f.prompt; }, null, 20000, 'short prompt');
  const tp = Date.now();
  await until(() => { const f = DS.prologueInfo(); return f && !f.prompt && f.prompts[0].how; }, null, 8000, 'prompt resolves by itself');
  f = await info();
  A(f.prompts[0].how === 'auto' && Date.now() - tp >= 3500 && Date.now() - tp < 6000 && f.caps.indexOf('솔개: ' + T.nowAuto) > 0, 'left alone, the prompt resolves by itself after ' + ((Date.now() - tp) / 1000).toFixed(1) + 's with a smaller volley: 「' + T.nowAuto + '」');
  await until(() => { const f = DS.prologueInfo(); return !f || f.ph !== 'battle'; }, null, 30000, 'short battle ends');
  f = await info();
  A(f.prompts.length === 1 && f.t >= 11 && f.t <= 21 && f.gate === 1, 'the short battle is ' + f.t + 's of battle clock with one prompt; the gate shuts by itself');
  await page.waitForSelector('#goNew', { timeout: 30000 });
  const dur = (Date.now() - t0) / 1000;
  A(dur < 50, 'untouched, the short version reaches the form in ' + dur.toFixed(1) + 's');
  await ev(() => { DS.G.save = null; });

  // ⑬ 「사건 연출」 끔: 틀지 않는다
  await fresh({ cine: 'off' });
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(200);
  A(!(await ev(() => DS.prologueOn())) && !(await ev(() => DS.prologueSeen())), '「사건 연출」 끔 skips it entirely');
  await ev(() => { DS.G.save = null; });

  // ⑭ 안에서 오류가 나도 새 판은 시작된다
  for (const where of ['start', 'build', 'battle0', 'battle']) {
    await fresh({ fail: where });
    await page.click('#btnNew');
    if (where !== 'start') for (let i = 0; i < 3 && !(await ev(() => !!document.querySelector('#goNew'))); i++) { await sleep(380); if (await ev(() => DS.prologueOn())) await page.mouse.click(190, 420); }
    await page.waitForSelector('#goNew', { timeout: 10000 }); await sleep(250);
    c = await ev(() => ({ on: DS.prologueOn(), forms: document.querySelectorAll('.ov.ngov:not(.ghost)').length, prol: document.querySelectorAll('.ov.prolog:not(.ghost)').length, pick: !!document.querySelector('.ncard.on') }));
    A(!c.on && c.forms === 1 && c.prol === 0 && c.pick, 'an exception at 「' + where + '」 still reaches the class form');
  }

  // ⑮ 움직임 줄이기: 글과 멈춘 그림, 손댈 곳은 하나
  await fresh({ calm: true });
  await page.click('#btnNew'); await sleep(400);
  f = await info(); A(f.calm && f.card === T.intro[0], 'reduce motion: cards');
  for (let i = 0; i < 3; i++) { await sleep(380); await page.mouse.click(190, 420); }
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.caps.length >= 1; }, null, 15000, 'still battle');
  await sleep(300); f = await info();
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), a = cv.toDataURL().length; return new Promise(r => setTimeout(() => r({ same: cv.toDataURL().length === a, anim: getComputedStyle(document.querySelector('.prol-cap')).animationName }), 600)); });
  A(f.frames === 0 && f.enemy >= 20 && f.peak >= 60 && c.same && c.anim === 'none', 'the battle is one still picture (' + f.ally + ' against ' + f.enemy + '), nothing moves, no animation on the caption');
  await shot('calm_battle');
  for (let i = 0; i < 4; i++) { await sleep(380); await page.mouse.click(190, 420); }
  await until(() => { const f = DS.prologueInfo(); return f && f.prompt; }, null, 8000, 'calm prompt');
  f = await info(); A(!f.prompt.hold && f.caps[f.caps.length - 1] === '김철수: ' + T.kimShut, 'one prompt only, a plain tap: 「' + T.pushCalm + '」');
  await page.click('.prol-act'); await sleep(400);
  f = await info(); A(f.gate === 1 && f.enemy === 0 && f.anc === 10 && f.prompts.length === 1, 'the tap shuts the gate');
  await shot('calm_shut');
  await page.click('.prol-skip'); await page.waitForSelector('#goNew', { timeout: 5000 });
  await ev(() => { DS.gfxOpt = {}; });

  // ⑯ 좁은 화면 · 눕힌 화면: 글과 단추가 화면 안에 있다
  for (const vp of [[320, 640], [844, 390]]) {
    await page.setViewportSize({ width: vp[0], height: vp[1] });
    await fresh();
    await page.click('#btnNew'); await sleep(500);
    let s2 = await box('.prol-skip'), cd = await box('.prol-card p');
    A(s2 && s2.in && s2.h >= 44 && cd && cd.in && apart(s2, cd), vp.join('×') + ': the card text and the skip button fit');
    await sleep(350); await page.mouse.click(vp[0] / 2, vp[1] / 2); await sleep(400);
    cd = await box('.prol-card p'); A(cd && cd.in, vp.join('×') + ': a two-line card fits (' + Math.round(cd.w) + ' wide)');
    for (let i = 0; i < 2; i++) { await page.mouse.click(vp[0] / 2, vp[1] / 2); await sleep(380); }
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'now'; }, null, 40000, 'prompt at ' + vp.join('×'));
    await sleep(200);
    const a3 = await box('.prol-act'), c3 = await box('.prol-cap'), h3 = await box('.prol-hint'); s2 = await box('.prol-skip');
    c = await ev(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, cw: document.querySelector('.prol-cv').clientWidth, ch: document.querySelector('.prol-cv').clientHeight }));
    A(a3.in && a3.h >= 44 && a3.w >= 44 && c3.in && h3.in && apart(a3, s2) && apart(a3, c3) && apart(c3, s2) && apart(h3, c3) && c.sw <= c.w && c.cw === vp[0] && c.ch === vp[1], vp.join('×') + ': caption, hint and the ' + Math.round(a3.w) + '×' + Math.round(a3.h) + ' button are inside the screen and do not overlap; nothing overflows');
    await shot('fit_' + vp.join('x'));
    await page.click('.prol-act');
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'push'; }, null, 40000, 'gate prompt at ' + vp.join('×'));
    await sleep(200);
    const a4 = await box('.prol-act'), c4 = await box('.prol-cap');
    A(a4.in && a4.h >= 44 && c4.in && apart(a4, s2) && apart(a4, c4), vp.join('×') + ': the hold button fits too');
    await page.click('.prol-skip'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(300);
    const r2 = await box('#ngPro'), g2 = await box('#goNew');
    A(r2 && r2.in && g2 && g2.in, vp.join('×') + ': 「서막 다시 보기」 and 「출발」 are on the form');
  }
  await page.setViewportSize({ width: 390, height: 844 });
  console.log('PASS t_prologue');
};
