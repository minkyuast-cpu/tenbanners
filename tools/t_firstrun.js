// 「첫걸음 안내」 (firstrun.js · 주인 요청): 처음 하는 사람이 「새로 시작」을 누르면 이름 칸보다 먼저 전체화면과 홈 화면 아이콘을 한 번 권한다
//   뜨는 때: 이 기기에서 본 적이 없다 · 하던 판이 없다 · 설치한 앱이 아니다 · 둘 가운데 하나는 여기서 된다 (phone.js 의 DS.phone.can)
//   되는 단추만 보인다. 어느 것을 고르든 이름 칸으로 넘어간다. 「지금은 그냥 할게요」와 Esc 는 설정에도 있다는 한 줄을 한 번 띄운다.
//   안에서 오류가 나도 이름 칸까지 간다. 자동 시험 브라우저에서는 DS.firstRunForce 가 있어야 뜨고, DS.prologueOff 면 언제나 뜨지 않는다.
//   HTML 하나짜리 판에는 phone.js 가 없다: 여기서는 DS.phone 을 흉내 내어 본다. 웹 판 파일로 돌리면(PAGE=../dist/web/index.html) 끝에서 진짜 phone.js 의 길도 본다.
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  const KEY = 'tenbanners_firstrun', NAME = '.prol-name:not([hidden])', CARD = '.ov.frunov:not(.ghost) .frun';
  const T = await ev(() => DS.FIRSTRUN);
  const real = await ev(() => !!(DS.phone && DS.phone.can));      // 웹 판: 진짜 phone.js 가 있다
  // 깨끗한 기기로 다시 연다. o.keep = 기기 표시는 그대로 · o.stub = DS.phone 흉내 (false 면 그대로 둔다) · o.force = false 면 시험 표시를 켜지 않는다
  const fresh = async (o) => {
    o = o || {};
    for (let i = 0; i < 2; i++) {
      if (!o.keep) await ev(() => { try { localStorage.clear(); } catch (e) {} });
      await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
      if (o.keep || !(await ev(() => !!document.querySelector('#btnCont')))) break;
    }
    await ev((o) => {
      DS.loginGate = null;      // 첫걸음 안내만 따로 본다. 로그인 순서와 취소는 t_logingate에서 검사한다.
      DS.prologueForce = true; if (o.force !== false) DS.firstRunForce = true;
      if (o.off) DS.prologueOff = true; if (o.fail) DS.firstRunFail = o.fail;
      window.__fr = { full: 0, home: 0, ev: [] };
      if (o.stub === false) return;
      if (o.stub === null) { delete DS.phone; return; }
      const s = o.stub || {};
      DS.phone = {
        can: () => Object.assign({ full: true, home: true, isFull: false, isApp: false }, s.can || {}),
        // 누른 그 순간에 불렸는가: 지금 돌고 있는 사건이 click 이어야 한다
        full: (then) => { __fr.full++; __fr.ev.push(window.event ? window.event.type : ''); if (s.fullFail) then(false); else if (!s.fullHang) setTimeout(() => then(true), 40); },
        home: (then) => { __fr.home++; __fr.ev.push(window.event ? window.event.type : ''); if (s.guide) { const g = DS.ui.sheet('홈 화면에 추가', () => '<p>기기별 안내</p>', 'phone-help'); g.onclose = then; } else setTimeout(then, 40); },
        icon: (k) => '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/></svg>'
      };
    }, o);
  };
  const press = async () => { await page.click('#btnNew'); await sleep(450); };
  const state = () => ev(([CARD, NAME, KEY]) => {
    const c = document.querySelector(CARD), t = document.querySelector('#toast');
    const out = { card: !!c, name: !!document.querySelector(NAME), form: !!document.querySelector('#goNew'), ask: !!document.querySelector('.ngask'), help: !!document.querySelector('.ov.phone-help:not(.ghost)'),
      key: (() => { try { return localStorage.getItem(KEY); } catch (e) { return 'x'; } })(), toast: t && t.classList.contains('on') ? t.textContent : '', fr: window.__fr };
    if (c) {
      const bs = Array.from(c.querySelectorAll('button')), kids = Array.from(c.children), sh = c.closest('.sheet'), sr = sh.getBoundingClientRect();
      out.h = c.querySelector('h2').innerText; out.p = c.querySelector('p').innerText;
      out.btn = bs.map(b => b.getAttribute('data-fr') + ':' + b.innerText.trim()); out.gold = bs.filter(b => b.classList.contains('gold')).map(b => b.getAttribute('data-fr')).join();
      out.minH = Math.min.apply(null, bs.map(b => b.getBoundingClientRect().height)); out.minW = Math.min.apply(null, bs.map(b => b.getBoundingClientRect().width));
      out.focus = document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-fr') : '';
      out.fit = kids.every(e => { const r = e.getBoundingClientRect(); return r.left >= sr.left - 0.5 && r.right <= sr.right + 0.5 && r.top >= sr.top - 0.5 && r.bottom <= sr.bottom + 0.5; }) &&
        sr.left >= 0 && sr.right <= innerWidth + 0.5 && sr.top >= 0 && sr.bottom <= innerHeight + 0.5 && c.scrollHeight <= c.clientHeight + 1 && c.scrollWidth <= c.clientWidth + 1 &&
        bs.every(b => b.scrollWidth <= b.clientWidth + 1) && (DS.upright.on() ? document.body : document.documentElement).scrollWidth <= innerWidth + 1;
      out.turn = DS.upright.on(); out.rows = Array.from(new Set(bs.map(b => Math.round(b.getBoundingClientRect().top)))).length;
      out.top = (() => { const b = bs[0].getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !!e && bs[0].contains(e); })();
      out.rule = /[\u2014\u2013]|\uC704\uB825|\uB300\uC7A5/.test(c.innerText);      // 긴 줄표와 쓰지 않기로 한 두 낱말
    }
    return out;
  }, [CARD, NAME, KEY]);
  const toName = async (what) => { try { await page.waitForSelector(NAME, { timeout: 5000 }); } catch (e) { throw new Error('ASSERT the name step did not come: ' + what + ' ' + JSON.stringify(await state())); } await sleep(250); return state(); };
  let c;

  // ① 깨끗한 기기, 둘 다 되는 곳: 이름 칸보다 먼저 뜬다
  await fresh();
  c = await ev(() => ({ w: DS.firstRunWanted(false), seen: DS.firstRunSeen() }));
  A(c.w && !c.seen, 'a clean device with both actions possible wants the card');
  await press(); c = await state();
  A(c.card && !c.name && !c.form, 'the card comes before the name step');
  A(c.h === T.head && c.p === T.why && c.btn.join('|') === 'full:' + T.full + '|home:' + T.home + '|skip:' + T.skip, 'it reads 「' + c.h + '」 「' + c.p + '」 ' + c.btn.join(' | '));
  A(c.h === '더 크게, 더 편하게' && T.full === '전체화면으로 하기' && T.home === '앱으로 설치하기' && T.skip === '지금은 그냥 할게요' && !c.rule, 'the wording is the plain one the owner asked for (no dashes, no banned words)');
  A(c.minH >= 44 && c.fit && c.top && c.gold === 'full', 'every button is at least 44px tall (' + Math.round(c.minH) + ') and nothing overflows at 390');
  A(c.focus === 'full', 'keyboard focus lands on the first button');
  A(c.key === '1', 'the device remembers the card as soon as it is shown');
  await shot('card_390');
  await page.click('[data-fr="full"]'); c = await toName('after fullscreen');
  A(!c.card && c.name && c.fr.full === 1 && c.fr.home === 0 && c.fr.ev.join() === 'click', 'the fullscreen button asks phone.js for fullscreen inside the tap, then the name step comes');
  A(!c.toast, 'no reminder after a real choice');

  // ② 한 기기에 한 번
  await fresh({ keep: true });
  c = await ev(() => DS.firstRunWanted(false));
  await press(); const c2 = await toName('second visit');
  A(!c && !c2.card && c2.name, 'the same device never sees it again: straight to the name step');

  // ③ 아이콘 단추: 설치 창이 닫히면 넘어간다
  await fresh(); await press();
  await page.click('[data-fr="home"]'); c = await toName('after install');
  A(!c.card && c.fr.home === 1 && c.fr.full === 0 && c.fr.ev.join() === 'click' && !c.toast, 'the icon button asks phone.js to install inside the tap, then the name step comes');

  // ④ 아이콘 단추: 손으로 해야 하는 기기는 기기별 안내가 뜨고, 닫으면 넘어간다
  await fresh({ stub: { guide: true } }); await press();
  await page.click('[data-fr="home"]'); await sleep(500); c = await state();
  A(c.help && c.card && !c.name && c.fr.home === 1, 'when install needs manual steps the instructions open on top of the card');
  await page.keyboard.press('Escape'); await sleep(400); c = await state();
  A(!c.help && !c.card && c.name && !c.toast, 'Escape closes the instructions first, and then the name step comes');
  await fresh({ stub: { guide: true } }); await press();
  await page.click('[data-fr="home"]'); await sleep(500);
  await page.click('.ov.phone-help:not(.ghost) [data-close]'); c = await toName('after the instructions');
  A(!c.help && !c.card && c.name, 'closing the instructions with the button goes on to the name step too');

  // ⑤ 「지금은 그냥 할게요」: 넘어가고, 설정에도 있다는 한 줄이 한 번
  await fresh(); await press();
  await page.click('[data-fr="skip"]'); c = await toName('after the quiet choice');
  // 누를 수 없는 줄이라 elementFromPoint 로는 잡히지 않는다: 같은 부모 아래에서 서막보다 위인지를 본다
  const tv = await ev(() => { const t = document.querySelector('#toast'), r = t.getBoundingClientRect(), ov = document.querySelector('.ov.prolog'), n = document.querySelector('.prol-name').getBoundingClientRect(); return { seen: t.parentNode === ov.parentNode && +getComputedStyle(t).zIndex > +getComputedStyle(ov).zIndex && +getComputedStyle(t).opacity > 0.9 && r.width > 100, in: r.left >= 0 && r.right <= innerWidth && r.top >= 0, clear: r.bottom <= n.top || r.top >= n.bottom }; });
  A(!c.card && c.name && c.fr.full === 0 && c.fr.home === 0 && c.toast === T.later && /설정/.test(c.toast), 'the quiet choice goes on and says once: 「' + c.toast + '」');
  A(tv.seen && tv.in && tv.clear, 'the line shows above the opening and does not cover the name step');
  await shot('skip_toast');
  await fresh({ keep: true }); await press(); c = await toName('after the quiet choice, next visit');
  A(!c.card && !c.toast, 'the reminder is not repeated');

  // ⑥ Esc 도 같은 뜻
  await fresh(); await press();
  await page.keyboard.press('Escape'); c = await toName('after Escape');
  A(!c.card && c.name && c.toast === T.later, 'Escape continues like the quiet choice');

  // ⑦ 되는 것만 보인다
  await fresh({ stub: { can: { home: false } } }); await press(); c = await state();
  A(c.card && c.btn.join('|') === 'full:' + T.full + '|skip:' + T.skip && c.gold === 'full' && c.fit && c.focus === 'full', 'where install is impossible only the fullscreen button shows');
  await fresh({ stub: { can: { full: false } } }); await press(); c = await state();
  A(c.card && c.btn.join('|') === 'home:' + T.home + '|skip:' + T.skip && c.gold === 'home' && c.fit && c.focus === 'home', 'where fullscreen is impossible only the icon button shows');
  await shot('card_one');
  await page.click('[data-fr="home"]'); c = await toName('one button');
  A(c.fr.home === 1, 'and it works');

  // ⑧ 뜨지 않는 때
  const none = async (o, what, want) => {
    await fresh(o); const w = await ev(() => DS.firstRunWanted(!!document.querySelector('#btnCont')));
    await press(); const s = await state();
    A(!w && !s.card && s.key !== '1' && (want === 'form' ? s.form && !s.name : s.name), 'not shown ' + what + ' (goes straight to the ' + (want === 'form' ? 'class form' : 'name step') + ')');
  };
  // 이미 전체화면이거나 첫 터치에 저절로 전체화면이 되는 기기: 설치만 권한다 (주인 결정: 기본 전체화면)
  await fresh({ stub: { can: { isFull: true } } }); await press(); c = await state();
  A(c.card && c.btn.join('|') === 'home:' + T.home + '|skip:' + T.skip, 'already fullscreen: only the install button and the quiet choice');
  await page.click('[data-fr="skip"]'); await toName('already fullscreen');
  await none({ stub: { can: { isApp: true } } }, 'when already running as an installed app');
  await none({ stub: { can: { isFull: true, isApp: true, full: false, home: false } } }, 'when both are already true');
  await none({ stub: { can: { full: false, home: false } } }, 'when neither action is possible');
  await none({ stub: null }, 'when phone.js is not there at all (the single file build in its frame)');
  await none({ off: true }, 'under DS.prologueOff even when forced', 'form');
  await none({ force: false }, 'under automation unless a test forces it');
  await fresh(); await ev(() => { DS.G.quiet = true; }); c = await ev(() => DS.firstRunWanted(false));
  A(!c, 'not wanted in a quiet window');

  // ⑨ 안에서 오류가 나도 이름 칸까지 간다
  await fresh({ fail: 'open' }); await press(); c = await toName('error while opening');
  A(!c.card && c.name && !(await ev(() => document.querySelector('.ov.frunov'))), 'an error while opening leaves no card and still reaches the name step');
  await fresh({ fail: 'tap' }); await press(); c = await state();
  A(c.card, 'the card is up');
  await page.click('[data-fr="full"]'); c = await toName('error inside the button');
  A(!c.card && c.name && c.fr.full === 0, 'an error inside the button still reaches the name step');
  await fresh({ stub: { fullFail: true } }); await press();
  await page.click('[data-fr="full"]'); c = await toName('fullscreen refused');
  A(!c.card && c.toast === T.nofull, 'when the browser refuses fullscreen it says so once and goes on: 「' + c.toast + '」');
  await fresh({ stub: { fullHang: true } }); await press();
  const t0 = Date.now(); await page.click('[data-fr="full"]'); c = await toName('fullscreen never answers');
  A(!c.card && Date.now() - t0 < T.wait + 1500, 'when fullscreen never answers it goes on by itself (' + (Date.now() - t0) + 'ms)');
  // 기기별 안내가 떠 있는 동안 다른 일이 창을 모두 걷어 가면(다른 창에서 판이 열렸다 등) 서막을 틀지 않는다
  await fresh({ stub: { guide: true } }); await press();
  await page.click('[data-fr="home"]'); await sleep(400);
  await ev(() => DS.ui.closeAll()); await sleep(400); c = await state();
  A(!c.card && !c.help && !c.name && !c.form, 'if something else sweeps the windows away it does not start the opening on its own');
  await press(); c = await toName('pressing again after a sweep');
  A(!c.card && c.name, 'pressing again starts as usual');

  // ⑩ 저장소가 막힌 창: 이 창에서 한 번만
  await fresh();
  await ev((KEY) => { const g0 = Storage.prototype.getItem, s0 = Storage.prototype.setItem; Storage.prototype.getItem = function (k) { if (k === KEY) throw new Error('blocked'); return g0.apply(this, arguments); }; Storage.prototype.setItem = function (k) { if (k === KEY) throw new Error('blocked'); return s0.apply(this, arguments); }; }, KEY);
  await press(); c = await state();
  A(c.card && c.key === 'x', 'with storage blocked the card still shows');
  await page.click('[data-fr="skip"]'); c = await toName('blocked storage');
  await ev(() => DS.ui.closeAll()); await sleep(300);
  await ev(() => document.querySelector('#btnNew').click()); await sleep(450); c = await state();
  A(!c.card, 'and only once in this page load');

  // ⑪ 하던 판이 있으면 뜨지 않는다 (지우고 새로 시작할지 묻는 창이 바로 뜬다)
  await L.newGame(page, { cls: 'inf' }); await L.closeAll(page);
  A(await ev(([KEY]) => !!DS.G.save && localStorage.getItem(KEY) !== '1', [KEY]), 'L.newGame starts a game as before and never meets the card');
  await ev(() => { try { DS.ui.persist(); } catch (e) {} }); await fresh({ keep: true });
  c = await ev(() => ({ cont: !!document.querySelector('#btnCont'), w: DS.firstRunWanted(true) }));
  await press(); const c3 = await state();
  A(c.cont && !c.w && !c3.card && c3.ask && c3.key !== '1', 'not shown when a save exists on the device');

  // ⑫ 좁은 화면과 누운 화면
  for (const [w, h, tag] of [[320, 640, '320'], [844, 390, 'land']]) {
    await page.setViewportSize({ width: w, height: h }); await sleep(300);
    await fresh(); await press(); await sleep(250); c = await state();
    A(c.card && c.fit && c.top && c.minH >= 44 && c.btn.length === 3 && c.focus === 'full', 'at ' + w + 'x' + h + ' the card fits, three buttons, each at least 44px (' + Math.round(c.minH) + ')');
    if (tag === 'land') A(c.turn ? c.rows === 3 : c.rows === 2, 'rotated phones keep the three portrait rows, wide windows have two');
    await shot('card_' + tag);
    await page.click('[data-fr="skip"]'); c = await toName('at ' + w + 'x' + h);
    A(!c.card && c.name, 'and the name step comes');
  }
  await page.setViewportSize({ width: 390, height: 844 }); await sleep(300);

  // ⑬ 웹 판: 진짜 phone.js 의 길 (HTML 하나짜리 판에서는 건너뛴다)
  if (real) {
    await fresh({ stub: false });
    c = await ev(() => DS.phone.can());
    A(c.full && c.home && !c.isFull && !c.isApp, 'web build: this browser can go fullscreen and can show how to install ' + JSON.stringify(c));
    await press(); c = await state();
    A(c.card && c.btn.length === 3 && c.fit && /<svg/.test(await ev(() => document.querySelector('[data-fr="full"]').innerHTML)), 'web build: the card shows both buttons with the icons from phone.js');
    await shot('web_card');
    await page.click('[data-fr="full"]'); c = await toName('web fullscreen');
    A(await ev(() => document.fullscreenElement === document.documentElement) && !c.card && !c.toast, 'web build: the button really goes fullscreen, then the name step comes');
    await ev(() => DS.ui.closeAll()); await sleep(300);
    c = await ev(() => ({ can: DS.phone.can(), w: (DS.firstRunReset(), localStorage.removeItem('tenbanners_firstrun'), DS.firstRunWanted(false)) }));
    A(c.can.isFull && !c.can.full && c.can.home && c.w, 'web build: a fullscreen browser can still offer installation');
    await ev(() => document.exitFullscreen()); await sleep(400);
    await fresh({ stub: false }); await press();
    await page.click('[data-fr="home"]');
    // 처음 누른 직후에는 설치 요청이 늦게 올 수 있어 phone.js가 최대 3.5초를 기다린다.
    await page.waitForSelector('.ov.phone-help:not(.ghost)', { timeout: 5000 }); c = await state();
    A(c.help && c.card && !c.name && /앱으로 설치/.test(await ev(() => document.querySelector('.ov.phone-help:not(.ghost)').innerText)), 'web build: with no install prompt the icon button opens the instructions from phone.js');
    await shot('web_help');
    await page.click('.ov.phone-help:not(.ghost) [data-close]'); c = await toName('web instructions closed');
    A(!c.card && !c.help && c.name, 'web build: closing them goes on to the name step');
    // 브라우저가 설치 창을 줄 수 있는 곳: 창이 닫히면 넘어간다
    await fresh({ stub: false });
    await ev(() => { window.asked = 0; const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.asked++; return new Promise(r => setTimeout(() => r({ outcome: 'dismissed' }), 300)); }; dispatchEvent(e); });
    await press(); await page.click('[data-fr="home"]'); await sleep(120); c = await state();
    A(c.card && !c.name && !c.help && (await ev(() => window.asked)) === 1, 'web build: with an install prompt the browser dialog opens and the card waits');
    c = await toName('web install prompt');
    A(!c.card && !c.help && c.name, 'web build: when the dialog closes the name step comes');
    // 첫 화면의 두 단추는 예전 그대로다
    await fresh({ stub: false });
    await page.click('#s-title [data-phone="size"]'); await sleep(400);
    A(await ev(() => !!document.fullscreenElement && document.querySelector('#s-title [data-phone="size"]').textContent === '전체화면 해제'), 'web build: the title button still toggles fullscreen');
    await press(); c = await state();
    A(c.card && c.btn.join('|') === 'home:' + T.home + '|skip:' + T.skip, 'web build: only install and skip while fullscreen');
    await page.click('[data-fr="skip"]'); c = await toName('web already fullscreen');
    A(!c.card && c.name && await ev(()=>!!document.fullscreenElement), 'web build: skip keeps fullscreen and reaches the name step');
    await ev(() => document.exitFullscreen()); await sleep(300);
  } else console.log('  (single file build: no phone.js here, the web-only part ran against a stand-in)');
  console.log('PASS t_firstrun');
};
