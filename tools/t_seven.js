// 일곱 글자 (seven.js · DS.seven): 32화 맺음의 「다음은 내가 선다」를 이야기 창 위에서 눌러 본다. 글자마다 다른 사람의 목소리.
//   누르지 않으면 언제까지나 기다린다 · 한 번에 한 글자 · 목소리마다 이름과 얼굴이 바뀐다 · 메아리(서막의 뒤 세 글자)는 언제나 글자보다 먼저 온다 · 움직임 줄이기 · 좁은 화면과 눕힌 화면
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const C = require('./vclock.js')(page), ev = (f, a) => page.evaluate(f, a), A = (ok, m) => { if (!ok) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf' });
  const box = sel => ev(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, in: r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 }; }, sel);
  const apart = (a, b) => a.r <= b.l + 0.5 || b.r <= a.l + 0.5 || a.b <= b.t + 0.5 || b.b <= a.t + 0.5;
  // 이야기 창 하나를 띄우고 그 위에 얹는다
  const open = o => ev(o => { DS.G.quiet = false; window.__done = null; window.__next = 0; const ov = document.querySelector('.ov.story') || DS.ui.overlay('<div id="hostbox"><p>탑이 똑바로 섰다.</p></div>', 'story'); window.__ov = ov; if (!ov.__cnt) { ov.__cnt = 1; ov.addEventListener('click', () => window.__next++); }
    const V = [['만석', 'elder', '#ffd257', 131], ['억쇠', 'elder', '#ff9a5a', 98], ['보리', 'inf', '#fff1cf', 330], ['킹기태', 'inf', '#5b8fd6', 147], ['윤슬', 'arc', '#54eadf', 392], null, ['여포', 'cav', '#f6cf57', 196]].map(v => v && { n: v[0], c: v[1], col: v[2], p: v[3] });
    window.__sv = DS.seven(ov, o.chars || ['다', '음', '은', '내', '가', '선', '다'], V, n => { window.__done = n; }, Object.assign({ line: '다음은 내가 선다', button: '선다!' }, o.opt || {})); }, o || {});
  const info = () => ev(() => window.__sv.info());
  await C.on();
  await open({}); await C.run(0.5);
  let f = await info(), c = await ev(() => ({ line: document.querySelector('.sv7-say i').innerText.replace(/\s+/g, ' '), on: document.querySelectorAll('.sv7-say u.on').length, who: document.querySelector('.sv7-say b').innerText, tag: document.querySelector('.sv7-act').tagName, focus: document.activeElement === document.querySelector('.sv7-act'), face: !!document.querySelector('.sv7-face canvas, .sv7-face img') }));
  A(f.n === 7 && f.i === 0 && c.line === '다음은 내가 선다' && c.on === 0 && c.who === '만석' && c.tag === 'BUTTON' && c.focus && c.face, 'seven letters wait unlit over the story window: 「' + c.line + '」, the first voice is ' + c.who + ', the button is real and focused');
  await C.run(30); f = await info(); A(f.i === 0 && !f.over && f.wait && !(await ev(() => window.__done)), 'untouched for 30 seconds it still waits (and the hint brightens)');
  const say = ['다', '음', '은', '내', '가', '선', '다'], who = ['만석', '억쇠', '보리', '킹기태', '윤슬', '윤슬', '여포'];
  for (let i = 0; i < 7; i++) {
    if (i === 2) await page.keyboard.press('Enter'); else if (i === 3) await page.keyboard.press('Space'); else await page.click('.sv7-act', { noWaitAfter: true });
    if (i === 0) { await page.click('.sv7-act'); A((await info()).i === 1, 'two presses in the same instant count once'); }
    await C.run(0.2); f = await info(); c = await ev(() => ({ on: document.querySelectorAll('.sv7-say u.on').length, who: document.querySelector('.sv7-say b').innerText }));
    A(f.i === i + 1 && f.glyph === say[i] && c.on === i + 1 && c.who === who[i], (i === 2 ? 'Enter' : i === 3 ? 'Space' : 'tap') + ' ' + (i + 1) + ': 「' + say[i] + '」 in the voice of ' + c.who + (i === 5 ? ' (an empty cell keeps the speaker)' : ''));
    if (i === 1 || i === 4) await shot('story_' + i);
    await C.run(0.4);
  }
  A((await ev(() => window.__next)) === 0, 'none of the presses leaks to the story window behind it');
  await C.run(1.4); c = await ev(() => ({ done: window.__done, left: document.querySelectorAll('.sv7').length }));
  A(c.done === 7 && c.left === 0, 'after the last letter it calls back once and clears itself away');
  // 메아리: 앞의 넷은 늦고 뒤의 셋은 먼저. 아무리 빨리 눌러도 차례는 바뀌지 않는다
  for (const fast of [false, true]) {
    await open({ chars: ['내', '대', '에', '서', '끝', '낸', '다'], opt: { line: '내 대에서 끝낸다', end: '!', echo: ['late', 'late', 'late', 'late', 'first', 'first', 'first'], keep: true } }); await C.run(0.5);
    for (let g = 0; g < 60 && !(await info()).over; g++) { await page.click('.sv7-act', { noWaitAfter: true }).catch(() => {}); await C.run(fast ? 0.1 : 1.3); if (g === 3 && !fast) { c = await info(); A(c.i === 4 && c.shadow === '끝' && c.dark === 4, 'after 「서」, before any press, the dark 「끝」 is already there'); await shot('echo_first'); } }
    await C.run(1.5); f = await info(); const pos = (k, i) => f.log.findIndex(x => x[k] === i);
    A([4, 5, 6].every(i => pos('e', i) >= 0 && pos('e', i) < pos('g', i)) && (fast || [0, 1, 2, 3].every(i => pos('e', i) > pos('g', i))) && f.glyph === '다!' && !f.closed, (fast ? 'mashing' : 'pressing calmly') + ': the dark letter comes before the gold one for 끝 · 낸 · 다' + (fast ? '' : ', and after it for 내 · 대 · 에 · 서') + '; with keep the last glyph stays');
    await ev(() => window.__sv.close());
  }
  // 움직임 줄이기: 한 줄을 한 번에
  await open({ chars: ['다음은 내가 선다'], opt: { calm: true, line: '다음은 내가 선다' } }); await C.run(0.3); await page.click('.sv7-act'); await C.run(0.2);
  f = await info(); c = await ev(() => ({ a: getComputedStyle(document.querySelector('.sv7-ch')).animationName, o: getComputedStyle(document.querySelector('.sv7-ch')).opacity, on: document.querySelectorAll('.sv7-say u.on').length }));
  A(f.over && c.a === 'none' && c.o === '1' && c.on === 7, 'reduce motion: one press, the whole line, nothing moves'); await C.run(2); A((await ev(() => window.__done)) === 1, 'and it goes on');
  // 좁은 화면 · 눕힌 화면
  for (const vp of [[320, 568], [844, 390], [1280, 800], [390, 844]]) {
    await page.setViewportSize({ width: vp[0], height: vp[1] }); await open({}); await C.run(0.3); for (let i = 0; i < 4; i++) { await page.click('.sv7-act'); await C.run(0.5); } await page.waitForTimeout(350);
    const g = await box('.sv7-big'), b = await box('.sv7-box'), h = await box('.sv7-hint'), a = await box('.sv7-act');
    A(g.in && b.in && h.in && a.in && a.h >= 44 && apart(g, a) && apart(g, b) && apart(h, a) && apart(b, a) && apart(b, h), vp.join('×') + ': the letter, the line, the hint and the button fit and do not overlap'); await shot('fit_' + vp.join('x')); await ev(() => window.__sv.close());
  }
  console.log('PASS t_seven');
};
