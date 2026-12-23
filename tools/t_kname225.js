// 2.25.0 시험: 사람 이름 = 한국식 성 + 이름 (두 · 세 · 네 글자) · 아이는 아버지의 성 · 성별에 맞는 이름 · 이름은 아무도 못 바꾼다 (위인도)
//   처음 맹주 이름만 손으로 쓰고, 규칙에 맞지 않으면 받지 않는다 · 옛 저장의 이름은 한 번 새로 짓는다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_kname225.js
'use strict';
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const errs = []; page.on('pageerror', e => errs.push(String(e && e.message || e)));
  // ── 규칙 ──
  let c = await ev(() => ['김한울', '이솔', '남궁서연', '제갈량', '한울', 'Kim', '김 한울', '뽑기', '박서준호', '김', '김수한무거북'].map(function (n) { return n + ':' + (DS.knValid(n).ok ? 1 : 0); }).join(' '));
  A(c === '김한울:1 이솔:1 남궁서연:1 제갈량:1 한울:1 Kim:0 김 한울:0 뽑기:0 박서준호:0 김:0 김수한무거북:0', 'the name rule: 성 + 이름, two to four letters, four only with a two-letter 성 「' + c + '」');
  // ── 새로 시작: 규칙에 맞지 않으면 받지 않는다 ──
  await ev(() => { try { localStorage.clear(); } catch (e) {} }); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
  await page.click('#btnNew'); await page.waitForSelector('#cmdName');
  c = await ev(() => ({ v: document.querySelector('#cmdName').value, hint: (document.querySelector('.ngnm') || {}).textContent || '' }));
  A(c.v && (await ev(n => DS.knValid(n).ok, c.v)) && /^시작 후 변경 불가$/.test(c.hint), 'the name field starts with a valid name and says it cannot be changed later ' + JSON.stringify(c));
  for (const bad of ['Kim', '뽑기', '박서준호']) {
    await page.fill('#cmdName', bad); await page.click('#goNew'); await sleep(450);
    c = await ev(() => ({ form: !!document.querySelector('#cmdName'), save: !!(DS.G && DS.G.save), toast: (document.querySelector('#toast') || {}).textContent || '' }));
    A(c.form && !c.save && /성|한글|두 글자/.test(c.toast), 'a name that breaks the rule is sent back 「' + bad + '」 ' + JSON.stringify(c));
  }
  await shot('reject');
  await page.fill('#cmdName', '김한울'); await page.click('[data-c="inf"]'); await page.click('#goNew'); await sleep(600);
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page);
  await L.edit(page, function () { ['tele', 'combat', 'taunt', 'mdead', 'idle', 'stance', 'shade', 'trio'].forEach(function (k) { s.seen[k] = 1; }); s.opt.cine = 'off'; s.gold = 1e7; s.cineQ = []; s.news = []; });
  c = await ev(() => ({ s: DS.G.save.name, h: DS.charName(DS.G.save.chars[DS.G.save.hero]) }));
  A(c.s === '김한울' && c.h === '김한울', 'a good name starts the game ' + JSON.stringify(c));
  // ── 새 사람: 모두 규칙에 맞고, 이름이 성별에 맞는다 ──
  c = await ev(() => {
    var s = DS.G.save, bad = [], sx = [], G = DS.KN.given, all = [];
    for (var i = 0; i < 120; i++) { var m = DS.rollPerson(s, Math.random); all.push(m); }
    all = all.concat(s.mercs);
    all.forEach(function (m) {
      if (m.wi || m.cast) return; var v = DS.knValid(m.n); if (!v.ok) { bad.push(m.n); return; }
      var pool = m.sx === 'f' ? G.f.concat(G.f1) : G.m.concat(G.m1); if (pool.indexOf(v.given) < 0) sx.push(m.n + '/' + m.sx);
    });
    var one = all.filter(function (m) { return Array.from(m.n).length === 2; }).length;
    var rolled = all.slice(0, 120); s.mercs = s.mercs.filter(function (m) { return rolled.indexOf(m) < 0; });
    return { bad: bad, sx: sx, n: all.length, one: one };
  });
  A(!c.bad.length && !c.sx.length && c.one > 0 && c.one < c.n / 3, 'every new person has a valid Korean name that fits their sex, a few with one-letter names ' + JSON.stringify(c));
  // ── 아이: 아버지의 성 (아버지가 없으면 어머니의 성) · 성별에 맞는 이름 ──
  c = await ev(() => {
    var s = DS.G.save, P = s.lin.P, h = s.chars[s.hero], hp = P[h.pid], out = {};
    var sp = { id: 9001, k: 'm', n: '박서연', sx: 'f' }, sp2 = { id: 9002, k: 'm', n: '최민준', sx: 'm' };
    hp.sx = 'm'; var a = DS.knKid(s, hp, sp, 'f'), b = DS.knKid(s, hp, sp, 'm');
    hp.sx = 'f'; var d = DS.knKid(s, hp, sp2, 'm');
    hp.sx = 'm';
    var y = DS.ageYoung(s, hp, sp, DS.baseMercTypes('inf')[0], 3, Math.random);
    return { a: a, b: b, d: d, y: y.ya.n, ysx: y.ya.sx, ok: [a, b, d, y.ya.n].every(function (n) { return DS.knValid(n).ok; }) };
  });
  A(c.ok && /^김/.test(c.a) && /^김/.test(c.b) && /^최/.test(c.d) && /^김/.test(c.y), 'a child takes the father\'s 성 (the 맹주 김 · or the father 최 when the 맹주 is the mother) ' + JSON.stringify(c));
  // ── 이름은 바꿀 수 없다 (위인도) ──
  c = await ev(() => {
    var s = DS.G.save, m = DS.addMerc(s, DS.baseMercTypes('inf')[0], 4, 0), w = DS.recruitHero(s, null, { wi: DS.WI_LIST[2].id }).m;
    var n0 = m.n, r = DS.rename ? DS.rename(s, { k: 'm', id: m.id }, '김철수') : null;
    return { btn: (DS.rnBtn ? DS.rnBtn('m', m.id) : '') + (DS.rnBtn ? DS.rnBtn('m', w.id) : '') + (DS.rnBtn ? DS.rnBtn('c', s.hero) : ''), same: m.n === n0, r: r && r.ok, why: DS.rnTarget(s, { k: 'm', id: w.id }).why, wn: w.n, wok: w.n === DS.WI[w.wi].n, mid: m.id };
  });
  A(c.btn === '' && c.same && !c.r && /바꿀 수 없다/.test(c.why) && c.wok, 'nobody can be renamed (no button, the call fails), 위인 keep their own names ' + JSON.stringify(c));
  await ev((mid) => { DS.ui.closeAll(); DS.G.quiet = true; DS.ui.mercInfo ? DS.ui.mercInfo(mid) : DS.openMenu('people'); }, c.mid); await sleep(700);
  c = await ev(() => [].slice.call(document.querySelectorAll('#app .ov')).map(function (o) { return o.innerText; }).join(' '));
  A(!/이름 바꾸기|이름 정하기|개명권/.test(c), 'no screen offers renaming');
  // ── 맹주 자리를 이으면 그 사람의 제 이름 (「김한울 2세」가 아니다) ──
  c = await ev(() => {
    var s = DS.G.save, m = DS.addMerc(s, DS.baseMercTypes('inf')[0], 4, 0), nm = m.n, h0 = s.chars[s.hero]; h0.L = 60; if (h0.ps) h0.ps.L = 60;
    var r = DS.nkDo(s, m.id, { body: 'bury' }), h = s.chars[s.hero];
    return { r: !!r, nm: nm, now: DS.charName(h, s), call: DS.heroCall(s) };
  });
  A(c.r && c.now === c.nm && !/세$/.test(c.call), 'the heir becomes 맹주 under their own name ' + JSON.stringify(c));
  // ── 옛 저장: 규칙에 맞지 않는 이름은 한 번 새로 (아이는 아버지의 새 성) · 위인 · 맹주는 그대로 ──
  c = await ev(() => {
    var s = DS.G.save, t = JSON.parse(JSON.stringify(s)); t.ver = '2.24.0'; delete t.kn225;
    var wi = t.mercs.filter(function (m) { return m.wi; })[0];
    var plain = t.mercs.filter(function (m) { return !m.wi && !m.cast; });
    plain.forEach(function (m, i) { m.n = ['가람', '하늘', '노을', '여울'][i % 4]; if (m.pid && t.lin.P[m.pid]) t.lin.P[m.pid].n = m.n; });
    var P = t.lin.P, ids = Object.keys(P).map(Number), mx = Math.max.apply(null, ids);
    var fa = { id: mx + 1, k: 'm', n: '바람', sx: 'm', st: 'dead', gen: 1, pa: [] }, ki = { id: mx + 2, k: 'm', n: '이슬', sx: 'f', st: 'young', gen: 2, pa: [mx + 1], ttl: '김한울 2세', ya: { n: '이슬', sx: 'f' } };
    P[fa.id] = fa; P[ki.id] = ki; t.fallen = (t.fallen || []).concat([{ id: 777, n: '단비', sx: 'f', g: 2, cls: 'inf', L: 3 }]);
    var u = DS.Save.read(JSON.stringify(t)), bad = [];
    u.mercs.forEach(function (m) { if (!m.wi && !m.cast && !DS.knValid(m.n).ok) bad.push(m.n); });
    var f2 = u.lin.P[fa.id], k2 = u.lin.P[ki.id], fl = u.fallen.filter(function (f) { return f.id === 777; })[0];
    var wi2 = wi && u.mercs.filter(function (m) { return m.id === wi.id; })[0];
    return { bad: bad, fa: f2.n, kid: k2.n, kidYa: k2.ya && k2.ya.n, ttl: k2.ttl || '', fl: fl && fl.n, wi: wi2 ? wi2.n === wi.n : true, lord: DS.charName(u.chars[u.hero], u) === DS.charName(s.chars[s.hero], s), news: (u.news || []).join(' ') };
  });
  A(!c.bad.length && (await ev(n => DS.knValid(n).ok, c.fa)) && (await ev(n => DS.knValid(n).ok, c.kid)) && c.kid.charAt(0) === c.fa.charAt(0) && (c.kidYa == null || c.kidYa === c.kid) && !c.ttl && (await ev(n => DS.knValid(n).ok, c.fl || '')) && c.wi && c.lord && /이름 규칙/.test(c.news),
    'an old save gets new Korean names once (the child takes the father\'s new 성, the 「2세」 title goes), 위인 and the 맹주 keep theirs ' + JSON.stringify(c));
  // 다시 불러도 그대로 (한 번만)
  c = await ev(() => { var s = DS.G.save, t = DS.Save.read(JSON.stringify(s)), u = DS.Save.read(JSON.stringify(t)); return t.mercs.map(function (m) { return m.n; }).join() === u.mercs.map(function (m) { return m.n; }).join(); });
  A(c, 'loading again changes nothing');
  A(!errs.length, 'no page errors ' + errs.slice(0, 3).join(' | '));
};
