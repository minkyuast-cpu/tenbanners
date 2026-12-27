// 11단 필살기. 들판에서 실제로 쏘고, 전당에서 양쪽이 연달아 쓸 때에도 직업과 기술이 한 번씩만 보여야 한다.
'use strict';
module.exports = async (page, shot, L) => {
  const origin = new URL(page.url()).origin;
  await page.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
  await L.newGame(page, {cls:'arc', name:'연습'});
  await L.closeAll(page);
  await page.evaluate(() => {
    const D = DS, s = D.G.save, h = s.chars[s.hero];
    D.G.quiet = true; s.opt.cine = 'full'; s.opt.speed = 1;
    for (const c of [h,h.ps]) Object.assign(c, {L:110, tk:'arc+cav+fly', tz:1, fz:1, g:5});
    D.pSync(s); D.ultRevealed(s); D.stdGear(h,11); D.rebuildParty(); D.enterZone('windy');
  });
  await L.sleep(3200); await L.skipStory(page,3); await L.closeAll(page);
  await page.evaluate(() => {
    const sim = DS.G.sim, u = sim.units.find(x => x.hero), v = sim.units.find(x => x.side === 'enemy' && !x.dead);
    sim.hunt = false; u.busy = 0; u.gauge = u.uc = 100; u.mp = u.mmp = 999; u.cd = {}; v.mhp = v.hp = 999999;
    if (u.ult !== DS.ASC['arc+cav+fly'].ul) throw Error('11단 필살기 준비');
    const view = DS.G.view, float = view.float;
    window.extraLabels = [];
    view.float = function (x,y,text) {
      if (String(text).includes(DS.SKILLS[u.ult].name)) extraLabels.push(text);
      return float.apply(this, arguments);
    };
    window.releaseFloat = () => { view.float = float; };
    for (let i = 1; i <= 6; i++) {
      sim.moveTo(v,u.x+i,u.y);
      if (DS.arenaUltTry(sim,u,v)) return;
    }
    throw Error('필살기 시전');
  });
  await page.waitForSelector('#ultcut.on');
  await L.sleep(490);
  const field = await page.evaluate(() => {
    const el = document.querySelector('#ultcut.on'), box = el.getBoundingClientRect();
    return !document.querySelector('#trioplate.on') && box.bottom < document.querySelector('#s-game').getBoundingClientRect().bottom / 2 &&
      el.querySelector('small').textContent === '11단 창공의매왕' && el.querySelector('b').textContent === '매눈 화살폭풍';
  });
  L.assert(field, '위쪽 컷인 한 번, 중앙 이름판 없음');
  await shot('field');
  await L.sleep(2100);
  const extra = await page.evaluate(() => { releaseFloat(); return extraLabels; });
  L.assert(!extra.length, '시전과 타격 모두 머리 위에 겹친 이름 없음 ' + JSON.stringify(extra));
  // 조용한 시험을 풀고 혼자 삼합의 끝수까지 본다. 보통 세 사람의 끝수는 t_cn216에서 검증한다.
  const solo = await page.evaluate(() => {
    const g = DS.G, sim = g.sim, u = sim.units.find(x => x.hero), t = sim.tri;
    const foe = sim.units.find(x => x.side === 'enemy' && !x.dead && !x.obj);
    if (t.solo !== u.id || !foe) throw Error('혼자 삼합 준비');
    g.save.seen.joy = g.save.seen.trio = 1; g.quiet = false;
    const p = sim.freeNear(u.x+2,u.y,foe.mt,4);
    if (p) sim.moveTo(foe,p.x,p.y);
    sim.rouse(foe); foe.aggro = true; foe.hp = foe.mhp = 9e6; sim.combat = true;
    t.g = 100; t.rdy = true;
    const ui = DS.trioUI, ev = ui.ev;
    ui.ev = function (e) {
      const ret = ev.apply(this,arguments);
      if (e.t === 'trioFinPre') {
        window.soloEnd = {plate:!!document.querySelector('#trioplate.on'), cut:DS.cutinInfo()?.k};
        ui.ev = ev;
      }
      return ret;
    };
    if (!ui.fire(sim.trioPick() ? {x:foe.x,y:foe.y} : null)) throw Error('혼자 삼합 시전');
    return t.e.names[t.st-1];
  });
  await page.waitForSelector('#triocut.solo.on');
  const band = await page.evaluate(() => {
    const el = document.querySelector('#triocut'), job = el.querySelector('small'), name = el.querySelector('b');
    return {job:job.textContent, name:name.textContent, fit:[job,name].every(e => e.clientWidth && e.scrollWidth <= e.clientWidth + 1)};
  });
  L.assert(band.job.includes('11단 창공의매왕') && band.name === solo && band.fit, '혼자 삼합 컷인 ' + JSON.stringify(band));
  await L.sleep(350); await shot('solo');
  await page.waitForFunction(() => window.soloEnd, null, {timeout:15000});
  const end = await page.evaluate(() => window.soloEnd);
  L.assert(!end.plate && end.cut !== 'trio4', '혼자 삼합 끝수 중앙 이름판 없음');
  await L.sleep(240); await shot('solo_fin');
  await page.waitForFunction(() => !DS.G.sim.tri.run);
  const n = await page.evaluate(() => {
    DS.G.quiet = true;
    const u = DS.G.sim.units.find(x => x.hero), all = Object.values(DS.ASC);
    const band = document.querySelector('#triocut'), orig = band.className;
    const label = band.querySelector('small'), fin = band.querySelector('b');
    band.className = 'solo on st4';
    for (const a of all) {
      const team = DS.trioEntry(DS.trioKey(a.cs));
      label.textContent = '11단 ' + a.t + ' · 혼자 삼합';
      fin.textContent = team.names[3];
      if ([label,fin].some(e => !e.clientWidth || e.scrollWidth > e.clientWidth + 1))
        throw Error('삼합 이름 잘림 ' + a.t + ' ' + fin.textContent + ' ' + [fin.scrollWidth,fin.clientWidth]);
      const sk = DS.SKILLS[a.ul];
      DS.ultCut(u,sk);
      const el = document.querySelector('#ultcut.on'), job = el.querySelector('small'), name = el.querySelector('.ucn b');
      if (job.textContent !== '11단 ' + a.t || name.textContent !== sk.name ||
          [job,name].some(e => e.scrollWidth > e.clientWidth+1 || !e.clientWidth)) throw Error('이름 잘림 ' + a.t + ' ' + sk.name);
    }
    band.className = orig;
    DS.ultCut(u,DS.SKILLS.w_guanyu);
    if (document.querySelector('#ultcut.asc') || !document.querySelector('#ultcut .ucn i')) throw Error('다음 필살기');
    DS.ui.closeAll(); DS.enterZone(DS.G.save.town);
    return all.length;
  });
  L.assert(n === 120, '120개 직업과 필살기·혼자 삼합 전체 표시, 다음 컷인 복구');
  await L.sleep(1200); await L.closeAll(page);
  await page.evaluate(() => {
    const D = DS, s = D.G.save;
    D.DUELPICK.on = false;
    function entry(tk, key, name) {
      const slot = D.hallChampRow(key, {name, cls:'arc', tk, L:110}), spec = D.hallSpec(slot,key);
      return {...D.arenaRoster(s)[0], key, name, spec};
    }
    const a = entry('arc+cav+fly','x:a','하늘'), b = entry('arc+inf+mag','x:b','바다');
    if (!D.arenaHallDuel({a,b,seed:401,onDone:()=>({off:false}),line:()=>'연습'})) throw Error('전당 입장');
  });
  await page.waitForFunction(() => DS.arenaState()?.phase === 'fight');
  await L.sleep(400);
  await page.evaluate(() => {
    const d = DS.arenaState().D;
    for (const c of [d.A,d.B]) {
      c.busy = 10;
      d.sim.emit({t:'ult', id:c.id, sk:c.ult});
    }
  });
  await page.waitForSelector('.ar-cut.R.on');
  await L.sleep(310);
  const side = await page.evaluate(() => {
    const els = [...document.querySelectorAll('.ar-cut.on')], d = DS.arenaState().D;
    const boxes = els.map(el => el.getBoundingClientRect()), stage = document.querySelector('.ar-stage').getBoundingClientRect();
    return {text:els.map(e => e.innerText), clear:els.length === 2 && boxes[0].right <= boxes[1].left &&
      boxes.every(b => b.bottom < stage.top + stage.height/2) && els.every((el,i) => {
        const k = DS.SKILLS[(i ? d.B : d.A).ult], label = el.querySelector('small'), name = el.querySelector('b');
        return label.offsetHeight && label.innerText.includes((i ? '홍팀' : '청팀') + ' · 11단 ' + DS.ASC[k.zk].t) &&
          name.innerText === k.name && el.scrollWidth <= el.clientWidth+1;
      })};
  });
  await shot('hall');
  L.assert(side.clear, '전당 양쪽의 직업명과 필살기 ' + JSON.stringify(side));
  await page.waitForFunction(() => !document.querySelector('.ar-cut.on'));
};
