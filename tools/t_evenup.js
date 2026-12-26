// 8.1.0 무술대회의 보정: 10단 이하는 모두 11단 레벨 1의 능력치로. 저장 불변, 1:1 대결은 그대로, 막사의 영웅도 제 필살기로
'use strict';
module.exports = async (page, shot, L) => {
  const A = L.assert;
  await L.newGame(page, { cls: 'inf', hero: 'jumong' }); await L.closeAll(page);
  const r = await page.evaluate(() => {
    const D = DS, s = D.G.save; ['musashi', 'gojo', 'nightingale', 'yelena', 'link', 'tanjiro', 'merlin'].filter(x => D.WI[x]).forEach(wi => D.recruitHero(s, null, { wi })); D.wiSync(s);
    D.persons(s).forEach((p, i) => { p.who.L = [3, 12, 40, 70, 100, 25, 55, 90][i % 8]; }); D.pSync(s); s.gold = 5000;
    const a = JSON.stringify(s), T = D.arenaRoster(s).map(e => { const u = D.arenaSpec(s, e.key), v = D.tourneySpec(s, e.key); return { n: e.name, L: u.L, p0: D.power(u), p: v.pw, vL: v.L, ult: v.ult, wi: e.m && e.m.wi, look: JSON.stringify(u.look) === JSON.stringify(v.look), sk: v.skills.length }; });
    return { T, same: a === JSON.stringify(s) };
  });
  console.log(JSON.stringify(r));
  A(r.same, '저장은 바뀌지 않는다');
  A(r.T.every(t => t.vL === 101 && t.look && t.sk >= 4), '모두 11단 레벨 1로, 모습은 그대로, 기술은 10단까지');
  const ps = r.T.map(t => t.p); A(Math.max(...ps) / Math.min(...ps) < 1.45 && Math.max(...r.T.map(t => t.p0)) / Math.min(...r.T.map(t => t.p0)) > 5, '다섯 배 넘던 전투력 차이가 1.45배 안으로 ' + Math.min(...ps) + '~' + Math.max(...ps));
  A(r.T.filter(t => t.wi).every(t => t.ult && t.ult.indexOf('w_' + t.wi) === 0), '막사의 영웅도 제 필살기를 쓴다');
  await page.evaluate(() => DS.arenaOpen()); await L.sleep(500);
  const duel = await page.evaluate(() => [...document.querySelectorAll('.ar-list .ar-pw b')].map(b => +b.textContent.replace(/\D/g, '')));
  A(Math.max(...duel) / Math.min(...duel) > 5, '1:1 대결은 본래 전투력 그대로');
  await page.tap('.ar-mode [data-m="tour"]'); await L.sleep(500); await shot('set');
  const set = await page.evaluate(() => ({ rule: document.querySelector('.ar-rule').textContent, tags: [...document.querySelectorAll('.ar-tset .ar-pw small')].map(x => x.textContent), over: document.documentElement.scrollWidth - innerWidth, clip: [...document.querySelectorAll('.ar-tset .ar-row *')].filter(x => x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflow === 'hidden' && getComputedStyle(x).textOverflow !== 'ellipsis').length }));
  A(/11단 레벨 1/.test(set.rule) && set.tags.length > 3 && set.tags.every(t => /11단 보정/.test(t)) && set.over <= 0, '안내와 꼬리표 ' + JSON.stringify(set));
  await page.tap('[data-ar="tgo"]'); await L.sleep(500); await shot('bracket');
  const w = await page.$('[data-ar="twatch"]') || await page.$('.ar-tpanel .btn.gold'); await w.tap(); await L.sleep(3800); await shot('fight');
  const f = await page.evaluate(() => { const T = DS.arenaState && DS.arenaState(); return { fight: !!document.querySelector('.ar-fight'), speed: T.view.spd }; });
  A(f.fight && f.speed === 1, '대회 경기가 1배속으로 열린다');
  const meters = await page.evaluate(() => {
    const d = DS.arenaState().D;
    return ['L','R'].map((side,i) => {
      const u = i ? d.B : d.A, box = document.querySelector('.ar-hp.' + side);
      return [u.gauge, u.mmp ? 100*u.mp/u.mmp : null, u.ult ? u.uc||0 : null].map((v,j) => {
        const b = box.querySelectorAll('.ar-vb')[j], track = b.querySelector('q').getBoundingClientRect(), fill = b.querySelector('u').getBoundingClientRect();
        const n = Math.max(0, Math.min(100, Math.round(v||0)));
        return b.contains(document.elementFromPoint(track.x+track.width/2,track.y+track.height/2)) &&
          track.width >= 38 && track.height >= 5 && Math.abs(fill.width-track.width*n/100)<1.2 &&
          b.querySelector('em').innerText === (v == null ? '없음' : n+'%') &&
          Math.abs(i ? track.right-fill.right : track.left-fill.left)<1;
      });
    });
  });
  A(meters.flat().every(Boolean), '청팀과 홍팀 행동·마나·필살 수치, 너비와 채움 방향 '+JSON.stringify(meters));
  const bout = await page.evaluate(() => { const D = DS, s = D.G.save, k = D.arenaRoster(s).map(e => D.tourneySpec(s, e.key)), out = []; for (let i = 0; i < 12; i++) { const a = k[i % k.length], b = k[(i * 3 + 1) % k.length]; if (a === b) continue; const x = D.tourneyBout(a, b, { seed: i + 5 }); out.push(x.t); } out.sort((x, y) => x - y); return { mid: out[out.length >> 1], n: out.length }; });
  A(bout.mid >= 12 && bout.mid <= 60, '한 판이 볼 만한 길이다 ' + JSON.stringify(bout));
};
