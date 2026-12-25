// MOBILE=1 W=320 H=568 node tools/shot.js tools/t_story6.js
// 6.0 본편 전부: 서른두 화의 도입과 맺음, 갈림길 뒤, 여는 장면, 엔딩을 병과와 갈림을 바꿔 가며 한 줄씩 넘긴다. 한 줄도 비거나 넘치지 않는다.
// SHOTS=1,4,13 을 주면 그 화를 처음부터 끝까지 넘기며 한 줄마다 찍는다 (눈으로 볼 때).
'use strict';
module.exports = async function (p, shot, L) {
  const ev = (fn, arg) => p.evaluate(fn, arg), A = L.assert;
  await L.newGame(p, { cls: 'arc', hero: 'jumong' }); await L.closeAll(p);
  const base = await ev(() => { const s = DS.G.save; DS.G.quiet = true; s.founder = '다온'; for (let i = 1; i <= 32; i++) DS.applyClear(s, DS.scn(i)); return JSON.stringify(s); });
  if (process.env.SHOTS) {      // 눈으로 보기
    for (const id of process.env.SHOTS.split(',').map(Number)) for (const after of [false, true]) {
      if (after && (id === 0 || id === 33)) continue;
      const n = await ev(([base, id, after]) => {
        DS.ui.closeAll(); DS.stageClear(true); const s = DS.G.save = JSON.parse(base); s.chs = { k: DS.cycKey(s), 3: 'a', 13: 'a', 24: 'b' };
        const sc = DS.scn(id), ls = id === 0 ? DS.LORE.prologue : id === 33 ? DS.LORE.ending : after ? sc.outro : sc.intro;
        window.__n = DS.storyResolve(ls).length;
        if (id === 0) { DS.stagePrologue(ls, null, ''); window.__n--; }
        else if (id === 33) DS.stageEnding(ls, null);
        else DS.ui.story(ls, null, sc.name, { shot: { id, after } });
        document.querySelector('.ov.story:not(.ghost)').born = 0; return window.__n;
      }, [base, id, after]);
      for (let i = 0; i < n; i++) {
        if (i) await ev(() => document.querySelector('.ov.story:not(.ghost)').click());
        await L.sleep(90); await shot(id + (after ? 'b' : 'a') + '_' + ('0' + i).slice(-2));
      }
    }
    return;
  }
  // 그림의 열쇠와 층: 원고가 거는 것마다 그림이 있고, 층 하나를 켜면 바탕 그림과 달라진다 (이름을 잘못 적은 층은 여기서 걸린다)
  const pics = await ev(async () => {
    const SAME = { 'helmetOpen.closed': 1, 'starsTwenty.down': 1 };      // 바탕 그림과 같은 뜻으로 적은 층
    const use = new Map(), bad = [], raw = DS.storyFit; DS.storyFit = l => l;
    try { [DS.LORE.prologue, DS.LORE.ending].concat(...DS.SCENARIOS.map(x => [x.intro, x.outro])).forEach(ls => ls.forEach(l => { if (l && l.pic) use.set(l.pic + JSON.stringify(l.layer || {}), [l.pic, l.layer || {}]); })); } finally { DS.storyFit = raw; }
    if (!DS.SCENE6) return { n: use.size, bad: ['scene6.js 가 없다'] };
    const look = (k, y) => { const e = DS.scenePic(k, y, { w: 130, h: 260, fresh: 1 }); return !e ? '' : e.innerHTML.replace(/s6-\d+/g, '') + [...e.querySelectorAll('canvas')].map(c => c.toDataURL()).join(); };
    for (const [k, y] of use.values()) {
      if (!DS.storyPic(k, y)) { bad.push(k + ' 그림이 없다'); continue; }
      const full = look(k, y); if (!full) bad.push(k + ' 안 그려진다');
      for (const n of Object.keys(y)) if (!SAME[k + '.' + n] && look(k, { [n]: y[n] }) === look(k, {})) bad.push(k + ' 의 층 ' + n + ' 이 아무것도 바꾸지 않는다 ' + JSON.stringify(y));
      await new Promise(r => setTimeout(r));
    }
    ['dawn', 'windy', 'stone', 'coast', 'isle', 'desert', 'mire', 'spire', 'ash', 'end', 'home', 'last', 'noon', 'burn', 'icesea', 'sunland', 'flood'].forEach(z => { if (!DS.storyPic('land_' + z)) bad.push('바탕 land_' + z); });
    return { n: use.size, bad };
  });
  A(!pics.bad.length, '그림 ' + pics.n + '가지의 열쇠와 층 ' + pics.bad.join(' · '));
  let lines = 0;
  for (const [cls, route] of [['arc', '---'], ['mag', 'aaa'], ['inf', 'bbb'], ['cle', 'aba']]) {
    const d = await ev(([base, cls, route]) => {
      const s = DS.G.save = JSON.parse(base), errors = []; let n = 0;
      s.chars[s.hero].cls = cls; s.chs = { k: DS.cycKey(s) };
      [3, 13, 24].forEach((c, i) => { if (route[i] !== '-') s.chs[c] = route[i]; });
      const before = JSON.stringify([s.gold, s.gear, s.tickets, s.cleared, s.chs, s.fallen]);
      const walk = (id, where, open, ls) => {
        DS.ui.closeAll(); DS.stageClear(true); open();
        const o = document.querySelector('.ov.story:not(.ghost)'); if (!o) { errors.push([id, where, '창이 없다']); return; } o.born = 0;
        const q = v => o.querySelector(v), stage = !o.classList.contains('drama');
        for (let i = 0; i < 90 && o.isConnected && !o.classList.contains('ghost'); i++) {
          const el = q('.line'), b = el.getBoundingClientRect(), t = el.textContent, top = q('.skip') ? q('.skip').getBoundingClientRect().bottom : 0;
          const limit = stage ? q('.next').getBoundingClientRect().top : q('.dr-meter').getBoundingClientRect().top;
          n++;
          if (!t.trim() || /undefined|\{|NaN|김철수/.test(t)) errors.push([id, where, i, t]);
          else if (b.left < -.5 || b.right > innerWidth + 1 || b.top < top || b.bottom > limit + 1 || el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2) errors.push([id, where, i, t, Math.round(b.bottom), Math.round(limit)]);
          const m = /(\d+) \/ (\d+)/.exec(q('.next').textContent); if (m && m[1] === m[2]) break;
          o.click();
        }
      };
      walk(0, '여는 장면', () => DS.stagePrologue(DS.LORE.prologue, null, ''));
      for (let id = 1; id <= 32; id++) {
        const sc = DS.scn(id), k = DS.chPick(s, id);
        walk(id, '도입', () => DS.ui.story(sc.intro, null, sc.name, { shot: { id } }));
        walk(id, '맺음', () => DS.ui.story(k ? sc.outro.concat(DS.CHOICE_TXT[id][k].after) : sc.outro, null, sc.name, { shot: { id, after: true } }));
      }
      walk(33, '엔딩', () => DS.stageEnding(DS.LORE.ending, null));
      walk(33, '엔딩 다시', () => DS.ui.story(DS.LORE.ending, null, '엔딩'));
      DS.ui.closeAll(); DS.stageClear(true);
      return { n, errors: errors.slice(0, 8), kept: before === JSON.stringify([s.gold, s.gear, s.tickets, s.cleared, s.chs, s.fallen]) };
    }, [base, cls, route]);
    A(!d.errors.length, cls + ' ' + route + ' ' + JSON.stringify(d.errors)); A(d.kept, '읽기만 한다'); lines += d.n;
  }
  console.log('본편 ' + lines + '줄');
  // 이야기 중간의 옛 저장(5.x)을 이어 한다: 옛 칸이 남아 있어도 다음 화가 열리고, 비지 않는다
  const old = await ev((base) => {
    const bad = [];
    for (const at of [1, 4, 9, 13, 17, 20, 25, 31]) {
      const s = JSON.parse(base); for (let i = at + 1; i <= 32; i++) { delete s.cleared[i]; } delete s.ended;
      const k = DS.cycKey(s); s.chs = { k, 3: 'b', 13: 'a' };
      Object.assign(s, { gapcheon: { k, way: 'arch' }, redBoat: { k, way: 'tow' }, lakeStep: { k, cls: 'arc', sk: 'aimed' }, naruInk: { k, i: 1 }, firstMeal: { d: 'nurungji' }, ferry: { route: 'l', end: 'l' }, supperCls: 'arc' });
      const r = DS.Save.read(JSON.stringify(s)); if (!r) { bad.push([at, '못 읽는다']); continue; }
      DS.G.save = r;
      for (const id of [at, at + 1]) for (const w of ['intro', 'outro']) if (DS.storyResolve(DS.scn(id)[w]).length < 12) bad.push([at, id, w]);
      const t = DS.storyTrail(r, at + 1), n = DS.nextScn(r); if (!t.ask || !t.before || !DS.storySoFar(r) || !n || n.id !== at + 1) bad.push([at, '지도']);
      DS.openGate(DS.scn(at + 1)); if (!document.querySelector('.gate-window .trail-before')) bad.push([at, '입구']); DS.ui.closeAll();
    }
    DS.G.save = JSON.parse(base); return bad;
  }, base);
  A(!old.length, '옛 저장 ' + JSON.stringify(old));
};
