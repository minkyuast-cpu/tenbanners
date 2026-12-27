// 전당 등록창의 전투력이 헌액식과 저장된 결투 사양까지 같은지, 본편 장비를 벗어도 기록은 남는지 본다.
'use strict';
module.exports = async function (page, shot, L) {
  await L.newGame(page, { cls: 'cav', hero: 'gwanggaeto' });
  await L.closeAll(page);
  const before = await page.evaluate(() => {
    const D = DS, s = D.G.save, h = s.chars[s.hero];
    D.G.quiet = true; s.opt.cine = 'off'; s.gold = 100000;
    D.houseOpenN(s, 9); D.mercTidy(s);
    for (const c of D.charList(s)) {
      const b = D.bearer(s, c);
      if (b) { b.L = c.L = 100; b.fz = 1; }
    }
    D.pSync(s);
    const cand = D.ascCands(s), keys = ['cav', 'arc', 'fly'].map(cls => cand.find(c => c.cls === cls).key);
    if (!D.ascend(s, keys)) throw Error('초월');
    h.L = h.ps.L = 110; h.ps.g = 5; h.ps.wa = 1; h.ps.t = 'brave'; h.ps.tm = [0, 0, 0, 0, 0, 0];
    h.hx = 20000; h.w = 'lance.A+20'; h.a = 'heavy.A+20'; D.pSync(s);
    const u = D.arenaSpec(s, 'h'), pow = D.flagPower(s, h);
    if (u.spd <= D.CLASSES.cav.spd * 1.6 || pow !== D.power(u)) throw Error('행동 회복과 전투력');
    window.mockHallPower = D.hallMock({ me: 'hero00001', docs: {} }); D.hallOpen();
    return pow;
  });
  const tap = async selector => { await page.locator(selector).last().tap(); await L.sleep(380); };
  const read = async s => +(await page.locator(s).first().innerText()).split('전투력').pop().replace(/\D/g, '');
  await tap('.hallov [data-hl="pick"]');
  L.assert(await read('.hlpicko [data-hp="h"] .hltx small') === before, '등록 전 현재 전투력 ' + before);
  await tap('.hlpicko [data-hp="h"]'); await tap('[data-hl2="yes"]');
  L.assert(await read('.hlcine .hlsub2') === before, '헌액 연출 전투력 ' + before);
  await shot('record');
  const checked = await page.evaluate(() => {
    const D = DS, s = D.G.save, doc = window.mockHallPower.docs.hero00001, snap = doc.c;
    const seen = [D.hallMyRow(), D.hallRow('guest0001', doc).champ, D.hallLive.row(snap, 'guest0001'), D.hallRank(s).list.find(r => r.me).champ];
    const u = D.arenaSpec(s, 'h');
    for (const r of seen) {
      const v = D.hallSpec(r, 'mine');
      if (r.pow !== D.power(v) || r.pow !== D.power(u)) throw Error('등재 수치');
      for (const k of ['mhp', 'atk', 'mag', 'res', 'def', 'spd', 'crit', 'drain', 'trait']) if (v[k] !== u[k]) throw Error('기록 ' + k);
    }
    const legacy = { ...snap }; delete legacy.pc;
    const old = D.hallChampRow('old', legacy);
    if (old.atk !== u.atk || old.def !== u.def || old.spd !== Math.round(u.spd * 100) / 100) throw Error('옛 기록');
    const fake = D.hallChampRow('other', { ...snap, pow: 9999999 }), bad = D.hallChampRow('other', {
      ...snap, pow: 9999999, atk: 1e8, hp: 1e8, spd: 1e8, w: snap.a, a: 'fake', pc: [1e6, 1e6, 1e6, 'bad', 'bad']
    });
    if (fake.pow !== D.power(u) || bad.personal || bad.spd >= 100 || bad.atk >= 1e5 || bad.hp >= 1e6 || bad.w || bad.a) throw Error('꾸민 값');
    const h = s.chars[s.hero]; h.w = 'lance.A~sharp8~twin+20'; h.a = 'heavy.A~light7~last+20';
    if (D.flagPower(s, h) === snap.pow || D.hallMyRow(s).pow !== snap.pow) throw Error('등록한 뒤 장비 교체');
    const saved = JSON.parse(JSON.stringify(s));
    if (D.hallMyRow(saved).pow !== snap.pow) throw Error('저장 후 복원');
    saved.hall.c.pc = [[1], null, 0, 'bad', {}]; D.hallBox(saved);
    if (saved.hall.c.pc) throw Error('저장에 남은 잘못된 특성');
    for (const w of ['', 'sword.A', 'sword.asura+20', '없는 무기']) {
      h.w = w; h.a = ''; h.ps.t = 'survivor';
      const rebuilt = D.hallChampRow('test', D.hallSnap(s, 'h')), v = D.hallSpec(rebuilt, 'test');
      if (rebuilt.pow !== D.power(D.arenaSpec(s, 'h')) || !v.survX || rebuilt.w !== (D.gear(w) ? w : '')) throw Error('빈칸과 장비 ' + w);
      if (D.asura && D.gear(w) && D.gear(w).core === D.asura.id && (v.ult!==D.asura.sid||v.skills.includes(D.asura.sid))) throw Error('전당 장비 기술');
    }
    h.w = 'lance.A~sharp8~twin+20'; h.a = 'heavy.A~light7~last+20';
    const list = D.hallCands(s);
    if (list.length < 2) throw Error('다른 가주');
    for (const c of list) {
      const r = D.hallChampRow('test', D.hallSnap(s, c.key));
      if (c.pow !== r.pow || D.power(D.hallSpec(r, 'test')) !== c.pow) throw Error(c.key + ' 장비와 특성');
    }
    return [seen.length, list.length];
  });
  L.assert(checked[0] === 4, '내 기록·다른 기기·실시간·순위와 장비 및 특성 ' + checked[1] + '명 검증');
};
