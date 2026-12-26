// 6.7.0 친구의 부대: 처음 적은 이름 · 부대 글의 싣기와 읽기 · 엉터리 글 · 목록의 단추 · 저장소가 새 칸을 막을 때 (실제 서비스에는 아무것도 쓰지 않는다)
'use strict';
module.exports = async function (page, shot, L) {
  const ev = (f, a) => page.evaluate(f, a), A = (c, m) => { if (!c) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await L.newGame(page, { cls: 'cle', plain: true }); await L.closeAll(page);
  let c = await ev(() => { const f = DS.playerName; return [f({ founder: '새벽별', ally: '푸른들', name: '네테로' }), f({ ally: '푸른들', name: '네테로' }), f({ name: '네테로' }), f(null)]; });
  A(c.join() === '새벽별,푸른들,네테로,', 'the name others see is the one typed at the start');
  c = await ev(() => { const s = DS.G.save; s.opt.cine = 'off'; DS.G.quiet = true; s.tickets = 30; for (const id of ['tanjiro', 'heojun', 'zhaoyun', 'yoda']) { DS.wiForce = id; DS.recruitHero(s, Math.random, {}); } DS.wiForce = null; s.chars[s.hero].ps.wi = 'ali'; s.founder = '달래';
    DS.charList(s).forEach((c, i) => { const b = c.id === s.hero ? c.ps : DS.bearer(s, c); if (b) b.L = 31 + i * 6; }); DS.pSync(s); DS.rebuildParty(); const before = JSON.stringify(s), t = DS.squadPack(s, 1), r = DS.squadRead(t), party = s.party.length;
    return { t, same: JSON.stringify(s) === before, n: r.length, lord: r[0].lord && r[0].n, out: r.filter(x => x.out).length, party, names: r.map(x => x.n).join(), L: r.map(x => x.L).join(), gear: r[0].w && r[0].w.name, sum: DS.Online.sumOf ? DS.Online.sumOf(s).name : '' }; });
  A(c.same && c.n === 5 && c.lord === '네테로' && c.out === c.party && /카마도 탄지로/.test(c.names) && /요다/.test(c.names) && c.L.split(',')[0] === '31' && c.gear, 'the squad is packed and read back: ' + c.names + ' (' + c.t.length + ' letters)');
  A(!c.sum || c.sum === '달래', 'the public record carries the typed name');
  c = await ev(() => { const f = DS.squadRead, ok = DS.squadPack(DS.G.save, 1); return { no: ['', null, 5, 'x', 'inf,10,a,2', 'inf,10,a,1;cle,9,b,1;' + 'z'.repeat(900), 'inf,-3,a,1', 'inf,1e9,a,1', '__proto__,5,a,1', 'inf,5,a,99'].map(x => f(x) === null), html: DS.squadHtml(f('inf,20,<img src=x onerror=1>,1,<b>.A,a.b+99;mag,9,__proto__,10;mag,8,x,2')), two: f('inf,20,가,1;cle,9,나,1').length, ok: !!f(ok) }; });
  A(c.no.every(Boolean) && c.ok && c.two === 1, 'broken records are refused, and there is one lord only'); A(!/<img src=x|onerror|undefined|NaN/.test(c.html) && /보병/.test(c.html), 'no text from others becomes a tag');
  // 가장 큰 부대도 공개 칸에 들어간다
  c = await ev(() => { const L = Object.keys(DS.CLASSES).filter(k => !DS.CLASSES[k].master); const s = { hero: 0, party: L.map((_, i) => i), chars: {} }; L.forEach((k, i) => { s.chars[i] = { id: i, cls: k, L: 110, w: 'sword.S+12', a: 'heavy.S+12', ps: { wi: 'recoverygirl', wa: 1, x: 'f' } }; }); const cl = DS.charList, be = DS.bearer; DS.charList = x => Object.values(x.chars); DS.bearer = (x, ch) => ch.ps; const t0 = DS.squadPack(s, 0); DS.charList = cl; DS.bearer = be; return { n: t0.length, r: DS.squadRead(t0).length }; });
  A(c.r === 10 && c.n < 900, 'ten people pack into ' + c.n + ' letters');
  // 저장소: 받아 주는 곳 · 부대 칸만 막는 곳
  const pub = mode => ev(async mode => { const O = DS.Online, sets = []; const none = { orderBy: () => none, limit: () => none, where: () => none, get: () => Promise.resolve({ docs: [] }), onSnapshot: () => () => {} };
    O.st = 'ready'; O.uid = 'uMe0000001'; O.canW = true; O.pubErr = ''; O.pubBusy = false; O.lastPubAt = 0; O.db = { collection: () => none, doc: p => ({ set: b => { if (!/^players/.test(p)) return Promise.resolve(); sets.push(JSON.parse(JSON.stringify(b))); return mode === 'deny' && b.x && b.x.sq ? Promise.reject({ code: 'permission-denied' }) : Promise.resolve(); }, get: () => Promise.resolve({ exists: false }), update: () => Promise.resolve() }) };
    O.pubNow(); await new Promise(r => setTimeout(r, 400)); return sets.map(b => ({ name: b.name, sq: b.x && b.x.sq || '', size: b.x ? JSON.stringify(b.x).length : 0 })); }, mode);
  c = await pub('ok'); A(c.length === 1 && c[0].name === '달래' && /ali/.test(c[0].sq) && c[0].size <= 400, 'the record goes up once with the name and the squad (' + c[0].size + ' letters)');
  c = await pub('deny'); A(c.length === 2 && c[0].sq && !c[1].sq && c[1].name === '달래', 'where the squad field is refused, the rest still goes up');
  c = await pub('deny'); A(c.length === 1 && !c[0].sq, 'and it is not tried again in this version');
  // 목록과 창
  await ev(() => { const O = DS.Online, now = Date.now(), sq = DS.squadPack(DS.G.save, 1); O.plState = 'ok'; O.plUnsub = () => {}; O.roomUnsub = () => {}; O.room = {}; const mk = (id, name, at, sq, nw) => ({ id, name, cls: 'cle', tier: 5, cleared: 11, top: 5, merged: 0, time: 17000, at, seen: 0, zone: 'haemil', nw: nw || 0, sq });
    O.players = [mk('uA00000001', '봄이', now - 20000, sq), mk('uMe0000001', '달래', now - 60000, ''), mk('uB00000002', '구름', now - 7e7, sq), mk('uC00000003', '차돌', now - 4e7, '')]; O.peers = [{ kind: 'viewer', by: 'uA00000001', peer: 'a' }]; DS.openMenu('online'); O.redraw(); }); await L.sleep(600);
  c = await ev(() => [...document.querySelectorAll('.onl-list .orow')].map(r => ({ t: r.querySelector('.tx b').textContent, b: [...r.querySelectorAll('button')].map(b => b.textContent).filter(x => !/도전/.test(x)).join(), f: [...r.querySelectorAll('button')].some(b => /도전/.test(b.textContent)), wide: r.scrollWidth > r.clientWidth + 1, h: r.querySelector('button') ? r.querySelector('button').getBoundingClientRect().height : 44 })));
  const by = n => c.filter(x => x.t.indexOf(n) >= 0)[0]; A(by('봄이').b === '구경' && by('달래').b === '부대' && by('구름').b === '부대' && by('차돌').b === '' && c.filter(x => x.f).length === 3 && c.every(x => !x.wide && x.h >= 44), 'online friends have 구경, the others 부대');
  await ev(() => document.querySelector('.onl-list').scrollIntoView()); await L.sleep(200); await shot('list');
  await ev(() => document.querySelector('.onl-list [data-nm="구름"]').click()); await L.sleep(500);
  c = await ev(() => { const o = document.querySelector('.sqov'), s = o.querySelector('.sb'); return { t: o.innerText.replace(/\s+/g, ' '), n: o.querySelectorAll('.sqc').length, out: o.querySelectorAll('.sqc.out').length, wide: s.scrollWidth > s.clientWidth + 1, cut: [...o.querySelectorAll('.sqt b')].some(b => b.scrollWidth > b.clientWidth + 1) }; });
  A(/구름의 부대/.test(c.t) && /맹주 네테로/.test(c.t) && /카마도 탄지로/.test(c.t) && c.n === 10 && !c.wide && !c.cut && !/undefined|NaN/.test(c.t), 'the squad window shows the lord and nine places'); await shot('squad');
  await ev(() => DS.ui.closeAll()); await L.sleep(300);
  // 대답이 없는 친구: 창이 그냥 닫히지 않고 마지막 부대가 남는다
  await ev(() => { DS.WATCH.wait = 900; DS.liveMock({ me: 'uMe0000001', kind: 'room', send: () => {}, ids: ['uA00000001'] }); DS.peekStart('uA00000001', '봄이'); }); await L.sleep(400);
  c = await ev(() => { const p = document.querySelector('.wt-sq'), r = p.getBoundingClientRect(); return { n: p.querySelectorAll('.sqc').length, b: r.bottom <= innerHeight, all: p.scrollHeight <= p.clientHeight + 2 }; }); A(c.n === 10 && c.b && (c.all || page.viewportSize().height < 800), 'spectating shows the squad below at once'); await shot('peek');
  for (let i = 0; i < 40 && !(await ev(() => !!document.querySelector('.sqov:not(.ghost)'))); i++) await L.sleep(150);
  c = await ev(() => ({ t: (document.querySelector('.sqov:not(.ghost)') || { innerText: '' }).innerText.replace(/\s+/g, ' '), peek: !!DS.G.peek })); A(/봄이의 부대/.test(c.t) && /받지 못했어요/.test(c.t) && !c.peek, 'no answer: the last squad stays on screen and my game runs again');
};
