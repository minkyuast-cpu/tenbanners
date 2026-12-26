// 7.8.0 현황은 명성순 · 실시간 결투는 명성이 세 배
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'inf', name: '김명성' }); await L.closeAll(page);
  const c = await ev(async () => {
    DS.G.quiet = true; const s = DS.G.save; s.opt.cine = 'off'; s.gold = 90000; DS.charList(s).forEach(c => { c.L = 60; }); DS.pSync(s);
    window.__m = { me: 'uFameA0001', docs: {} }; DS.hallMock(window.__m); DS.hallInduct(s, 'h');
    const ch = JSON.parse(JSON.stringify(s.hall.c)), now = Date.now(), doc = (n, pt, w) => ({ v: 1, name: n, al: '', house: 'x', c: Object.assign({}, ch, { name: n }), dr: [0, 0], wl: [w, 0], pt, r: [], at: now });
    window.__m.docs.uFameB0002 = doc('이높음', 1290, 40); window.__m.docs.uFameC0003 = doc('박낮음', 940, 0); window.__m.docs.uFameE0005 = doc('최뻥튀기', 9000, 1); s.hall.pt = 1100;
    const mk = (id, name, top, cleared) => ({ id, name, cls: 'inf', tier: top, top, cleared, merged: 0, time: 1000, at: now - cleared, zone: '' });
    const O = DS.Online; O.st = 'ready'; O.uid = 'uFameA0001'; O.plState = 'ok'; O.plUnsub = () => {}; O.roomUnsub = () => {}; O.room = {}; O.fameAt = 0;
    O.players = [mk('uFameC0003', '박낮음', 9, 31), mk('uFameD0004', '정없음', 10, 32), mk('uFameB0002', '이높음', 2, 3), mk('uFameA0001', '김명성', 5, 9), mk('uFameE0005', '최뻥튀기', 3, 4)];
    DS.ui.closeAll(); DS.openMenu('online'); await new Promise(r => setTimeout(r, 900));
    const read = () => [...document.querySelectorAll('.onl-list .orow')].map(r => (r.querySelector('.ork') ? r.querySelector('.ork').textContent : '-') + r.querySelector('.onm').textContent);
    const o = { sort: O.sort, fame: read(), seg: [...document.querySelectorAll('[data-onl-sort]')].map(b => b.textContent + (b.getAttribute('aria-pressed') ? '*' : '')).join(' ') };
    const box = document.querySelector('#onlBox'); o.fit = box.scrollWidth <= box.clientWidth + 1;
    // 실시간 결투의 몫
    const peer = DS.hallLive.peer('uFameB0002', ch, 1290, '', 'lvA'), can = DS.hallLive.can(peer), d = DS.hallDelta(1100, 1290);
    o.can = [can.off, can.pw, can.pl, d.win, d.lose]; const pt0 = s.hall.pt; const r = DS.hallLive.settle(peer, can, true); o.win = [r.d, s.hall.pt - pt0];
    const can2 = DS.hallLive.can(peer), p1 = s.hall.pt, d2 = DS.hallDelta(p1, 1290); DS.hallLive.start(peer, can2); DS.hallLive.done(null); s.hall.pd = s.hall.pd || null; DS.HALL_STATE.ff = 0; const f = DS.hallForfeit(); o.ff = [f && f.d, -3 * d2.lose, s.hall.pt - p1];
    const nc = DS.hallCan(s, 'uFameB0002'), d3 = DS.hallDelta(s.hall.pt, 1290); o.normal = [nc.pw, d3.win, nc.pl, d3.lose]; return o; });
  A(c.sort === 'fame' && c.seg === '명성순* 진행순 최근순' && c.fit, '명성순이 처음: ' + c.seg);
  A(c.fame.join() === '1이높음,2김명성,3최뻥튀기,4박낮음,-정없음', '명성이 높은 차례, 전당에 없는 사람은 맨 아래, 이긴 판보다 많은 점수는 믿지 않는다: ' + c.fame.join(' '));
  A(c.can[0] && c.can[1] === 3 * c.can[3] && c.can[2] === 3 * c.can[4] && c.win[0] === c.can[1] && c.win[1] === c.can[1], '실시간으로 이기면 세 배: ' + JSON.stringify([c.can, c.win]));
  A(c.ff[0] === c.ff[1] && c.ff[2] === c.ff[1], '도중에 끊겨도 세 배로 잃는다 ' + JSON.stringify(c.ff));
  A(c.normal[0] === c.normal[1] && c.normal[2] === c.normal[3], '보통 도전은 그대로 ' + JSON.stringify(c.normal)); await shot('fame');
  await page.click('[data-onl-sort="prog"]'); await L.sleep(300); A(await ev(() => document.querySelector('.onl-list .onm').textContent === '정없음'), '진행순도 고를 수 있다');
};
