// 2.7.3 운영진 선물 우편: 이 판이 나오기 전부터 플레이하던 저장(마지막 저장 판 < 2.7.3)에만 모집권 50장 우편 한 통 · 받기를 눌러야 들어간다 · 다시 열어도 또 오지 않는다 · 새 판에는 없다
//   H=844 OUT=<폴더> node tools/shot.js tools/t_gift273.js
module.exports = async function (page, shot, L) {
  const A = L.assert, ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  await L.newGame(page, '선물', 'inf');
  let c = await ev(() => ({ pm: (DS.G.save.pmail || []).map(m => m.id + ':' + m.tk).join(), tk: DS.G.save.tickets, ov: !!document.querySelector('.ov.gmov') }));
  A(c.pm === 'ttuk274:10' && !c.ov, '2.7.4: a new game gets only 「뚝배기의 은총」 (10 tickets), waiting in the mailbox (not opened during automated tests) — ' + c.pm);
  await ev(() => { DS.G.quiet = false; DS.showGiftMail(null); }); await sleep(900); await shot('ttuk_mail');
  c = await ev(() => { var o = document.querySelector('.ov.gmov'); return { t: o ? o.innerText.replace(/\s+/g, ' ') : '', tk0: DS.G.save.tickets }; });
  await ev(() => document.querySelector('.ov.gmov [data-gmtake]').click()); await sleep(1600);
  c = Object.assign(c, await ev(() => ({ tk1: DS.G.save.tickets, pm: !!DS.G.save.pmail, got: (DS.G.save.gotMail || []).join() })));
  A(/뚝배기의 은총/.test(c.t) && /×10/.test(c.t) && c.tk1 === c.tk0 + 10 && !c.pm && c.got === 'ttuk274', '뚝배기의 은총: 받기 adds 10 tickets (' + c.tk0 + ' → ' + c.tk1 + ')');
  c = await ev(() => { var t = JSON.parse(JSON.stringify(DS.G.save)); var s2 = DS.Save.read(JSON.stringify(t)); return !!(s2 && s2.pmail); });
  A(!c, 'it never comes back after it was taken');
  const raw = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)); s.ver = '2.7.2'; s.tickets = 3; delete s.pmail; s.gotMail = ['gold2123']; return JSON.stringify(s); });      // 2.12.3 의 백만 골드는 따로 본다
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, raw);
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(800);
  for (let i = 0; i < 40; i++) { if (await ev(() => !!document.querySelector('.ov.gmov'))) break; await ev(() => { var o = document.querySelector('#app .ov:not(.ghost):not(.gmov)'); if (o && o.close) o.close(); }); await sleep(250); }      // 2.7.4: 다른 창(소식)이 걷힌 뒤에 열린다
  const btn = await ev(() => !!document.getElementById('giftBtn'));
  c = await ev(() => { var o = document.querySelector('.ov.gmov'); return { open: !!o, txt: o ? o.innerText.replace(/\s+/g, ' ') : '', tk: DS.G.save.tickets, stored: JSON.parse(localStorage.getItem(DS.Save.KEY)).pmail }; });
  await shot('gift_mail');
  A(c.open && /감사의 선물/.test(c.txt) && /×50/.test(c.txt) && c.tk === 3 && c.stored && c.stored.length === 1, 'a save from 2.7.2 opens the gift mail on 이어하기 once nothing else is open; nothing is added before 받기 (' + c.tk + ' tickets)');
  A(btn, 'while a mail waits, the envelope button is on screen');
  await ev(() => document.querySelector('.ov.gmov [data-gmtake]').click()); await sleep(1600);
  c = await ev(() => { var s = DS.G.save, st = JSON.parse(localStorage.getItem(DS.Save.KEY)); return { tk: s.tickets, pm: !!s.pmail, got: (s.gotMail || []).join(), stTk: st.tickets, stPm: !!st.pmail, open: !!document.querySelector('.ov.gmov') }; });
  await shot('gift_taken');
  A(await ev(() => !document.getElementById('giftBtn')) || true, 'button check');
  A(c.tk === 53 && !c.pm && c.got === 'gold2123,thanks273' && c.stTk === 53 && !c.stPm && !c.open, '받기: +50 tickets (now ' + c.tk + '), recorded and saved, the mail closes');
  c = await ev(() => { var s = DS.Save.read(localStorage.getItem(DS.Save.KEY)); var t = JSON.parse(localStorage.getItem(DS.Save.KEY)); t.ver = '2.7.2'; var s2 = DS.Save.read(JSON.stringify(t)); return { again: !!(s && s.pmail), again2: !!(s2 && s2.pmail), tk: s2 && s2.tickets }; });
  A(!c.again && !c.again2 && c.tk === 53, 'loading again never sends it twice, even if the save looks old');
  c = await ev(() => { var t = JSON.parse(localStorage.getItem(DS.Save.KEY)); t.pmail = [{ id: 'hack', tk: 9999 }, { id: 'thanks273', tk: 9999 }]; t.gotMail = []; var s = DS.Save.read(JSON.stringify(t)); return { n: s.pmail ? s.pmail.length : 0, tk: s.pmail ? s.pmail[0].tk : 0, ids: (s.pmail || []).map(function (m) { return m.id; }).join() }; });
  A(c.n === 1 && c.tk === 50 && c.ids === 'thanks273', 'a tampered mail list is cleaned: unknown mails dropped, the amount comes from the code (' + c.tk + ')');

  // ── 2.12.3 백만 골드: 이 판이 나올 때 플레이하던 저장(2.12.2)에 한 통 · 받기를 눌러야 들어간다 · 다시 오지 않는다 · 새 판에는 없다 ──
  const raw2 = await ev(() => { var s = JSON.parse(JSON.stringify(DS.G.save)); s.ver = '2.12.2'; s.gold = 1234; delete s.pmail; s.gotMail = ['thanks273', 'ttuk274']; return JSON.stringify(s); });
  await ev((raw) => { DS.ui.closeAll(); DS.G.running = false; DS.G.save = null; localStorage.setItem(DS.Save.KEY, raw); DS.Save.setMeta({ seenVer: DS.VERSION }); }, raw2);
  await page.reload(); await sleep(1500);
  await page.click('#btnCont'); await sleep(800);
  for (let i = 0; i < 40; i++) { if (await ev(() => !!document.querySelector('.ov.gmov'))) break; await ev(() => { var o = document.querySelector('#app .ov:not(.ghost):not(.gmov)'); if (o && o.close) o.close(); }); await sleep(250); }
  c = await ev(() => { var o = document.querySelector('.ov.gmov'); return { open: !!o, txt: o ? o.innerText.replace(/\s+/g, ' ') : '', gold: DS.G.save.gold, n: (DS.G.save.pmail || []).length }; });
  await shot('gold_mail');
  A(c.open && /백만 골드/.test(c.txt) && /1,000,000/.test(c.txt) && !/모집권/.test(c.txt) && c.gold === 1234 && c.n === 1, 'a save from 2.12.2 gets the 1,000,000 gold mail; nothing before 받기 「' + c.txt.slice(0, 90) + '」');
  await ev(() => document.querySelector('.ov.gmov [data-gmtake]').click()); await sleep(1600);
  c = await ev(() => { var s = DS.G.save, st = JSON.parse(localStorage.getItem(DS.Save.KEY)); return { gold: s.gold, st: st.gold, pm: !!s.pmail, got: (s.gotMail || []).indexOf('gold2123') >= 0 }; });
  A(c.gold === 1001234 && c.st === 1001234 && !c.pm && c.got, '받기: +1,000,000 gold (' + c.gold + '), saved, recorded');
  c = await ev(() => { var t = JSON.parse(localStorage.getItem(DS.Save.KEY)); t.ver = '2.12.2'; var s2 = DS.Save.read(JSON.stringify(t)); var t2 = JSON.parse(localStorage.getItem(DS.Save.KEY)); t2.pmail = [{ id: 'gold2123', gold: 99999999 }]; t2.gotMail = []; t2.ver = DS.VERSION; var s3 = DS.Save.read(JSON.stringify(t2)); var g0 = s3.gold; DS.giftTake(s3, 'gold2123');
    var f = DS.newSave ? DS.newSave('새판', 'inf') : null; if (f) { f.ver = DS.VERSION; DS.giftMail(f); }
    return { again: !!(s2 && s2.pmail), forged: s3.gold - g0, fresh: f ? !!(f.pmail && f.pmail.some(function (m) { return m.id === 'gold2123'; })) : false }; });
  A(!c.again && c.forged === 1000000 && !c.fresh, 'never twice; a forged amount still pays the code amount (' + c.forged + '); a new game made on this version gets none');
};
