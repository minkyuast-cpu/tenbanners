// 전당에 남은 직업과 지금 고를 수 있는 직업을 구별한다. W=320 H=568 또는 W=390 H=844.
'use strict';
module.exports = async function (page, shot, L) {
  const origin = new URL(page.url()).origin;
  await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await L.newGame(page, { cls: 'cav', name: '가람' });
  await L.closeAll(page);
  const coverage = await page.evaluate(() => {
    const D = DS;
    let upper = 0, normal = 0;
    function expect(cls, L, tk, label) {
      const r = D.hallChampRow('test', {name:'연습', cls, L, tk});
      if (!r || D.hallJobName(r) !== label) throw Error([cls, L, tk, label].join(' '));
    }
    // 11단 조합의 어느 병과로 등록해도 같은 직업이다.
    for (const [tk, job] of Object.entries(D.ASC)) {
      for (const cls of tk.split('+')) {
        expect(cls, 110, tk, '11단 ' + job.t);
        upper++;
      }
    }
    for (const cls of Object.keys(D.RISE_OF)) {
      for (let t = D.CLASSES[cls].start; t <= 10; t++) {
        expect(cls, t * D.LV_PER_TIER, null, t + '단 ' + D.tierName(cls, t));
        normal++;
      }
    }
    expect('cav', 110, 'bad', '10단 ' + D.tierName('cav', 10));
    return { upper, normal };
  });
  L.assert(coverage.upper === 360 && coverage.normal === 94, '전당 직업명 ' + JSON.stringify(coverage));
  const expected = await page.evaluate(() => {
    const D = DS, s = D.G.save, h = s.chars[s.hero];
    const mock = D.hallMock({ me: 'mockHero', docs: {} });
    s.gold = 100000; s.opt.cine = 'off';
    const first = D.ascKey(['cav', 'arc', 'fly']), next = D.ascKey(['cav', 'inf', 'mon']);
    Object.assign(h.ps, { L: 110, fz: 1, tz: 1, tk: first });
    h.L = 110; h.w = 'lance.A+20'; D.pSync(s);
    if (!D.hallInduct(s, 'h').ok || s.hall.c.tk !== first) throw Error('초월 맹주 등록');
    // 같은 기병이라도 초월 조합이 다르면 직업도 다르다. 현재 장비와 조합만 바꾼다.
    h.w = ''; h.ps.tk = next; D.pSync(s);
    const job = (cls, tier, tk) => tier + '단 ' + D.tierName(cls, tier, tk);
    const rows = [
      { name: '노을', cls: 'cav', L: 101, tk: next },
      { name: '다래', cls: 'mag', L: 100 },
      { name: '여울', cls: 'arc', L: 24 }
    ];
    const friends = rows.map((c, i) => {
      const id = 'mockFriend' + i;
      mock.docs[id] = { v: 1, name: c.name, c, wl: [12, 3], pt: 1300 - i * 100, at: Date.now() };
      s.hall.fr.push({ id, n: c.name });
      return job(c.cls, D.tierOfL(c.L), c.tk);
    });
    D.hallOpen('rank');
    return { mine: job('cav', 11, first), now: job('cav', 11, next), friends };
  });
  const errors = [];
  const check = async (selector, names) => {
    const bad = await page.evaluate(({ selector, names }) => {
      const rows = document.querySelectorAll(selector), issues = [];
      if (rows.length !== names.length) issues.push('인원 ' + rows.length + '/' + names.length);
      rows.forEach((row, i) => {
        const tags = row.querySelectorAll('.hljob'), tag = tags[0];
        const text = tag && tag.innerText.trim().replace(/\s+/g, ' ');
        if (tags.length !== 1 || text !== names[i]) issues.push(names[i] + ' 대신 ' + (text || '없음'));
        if (!tag) return;
        const box = (row.querySelector('.hltx') || row).getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(tag);
        const rects = [...range.getClientRects()];
        const controls = [...row.querySelectorAll('.hlact, .hlcost, .hlsp')].map(n => n.getBoundingClientRect());
        if (!tag.offsetHeight || !rects.length || rects.some(r =>
          r.left < Math.max(0, box.left) - 1 || r.right > Math.min(innerWidth, box.right) + 1 ||
          r.top < box.top - 1 || r.bottom > box.bottom + 1 ||
          controls.some(b => r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top)
        )) issues.push(text + ' 잘림 또는 겹침');
      });
      return issues;
    }, { selector, names });
    if (bad.length) errors.push(selector + ' ' + bad.join(', '));
  };
  const show = async (selector, name) => {
    await page.locator(selector).first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await L.sleep(320); await shot(name);
  };
  const tap = async selector => { await page.locator(selector).tap({ timeout: 5000 }); await L.sleep(350); };
  await page.waitForSelector('.hlrank .hlrow.me');
  await show('.hlinfo', 'mine');
  await check('.hallov .hlinfo', [expected.mine]);
  await show('.hlrank', 'rank');
  await check('.hlrank .hlrow', [...expected.friends, expected.mine]);
  await tap('.hallov [data-t="fr"]');
  await show('.hlfr', 'friends');
  await check('.hlfr .hlrow', expected.friends);
  await tap('.hallov [data-hl="pick"]');
  await show('.hlpicko .hlpick', 'pick');
  await check('.hlpicko [data-hp="h"]', [expected.now]);
  await tap('.hlpicko [data-hp="h"]');
  L.assert(await page.locator('.hlask [data-hl2="yes"]').isVisible(), '후보를 눌러 등록 확인');
  await check('.hlask', [expected.now]);
  await tap('.hlask [data-hl2="yes"]');
  await show('.hlcine', 'record');
  await check('.hlcine', [expected.now]);
  L.assert(!errors.length, errors.join(' / ') || '내 챔프·순위·친구·후보 ' + JSON.stringify(expected));
};
