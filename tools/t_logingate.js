// 5.68.0 (주인 결정): 웹판에서는 구글로 로그인해야 새로 시작할 수 있다. 하던 판을 이어 하는 데에는 필요 없다
//   진짜 구글에는 가지 않는다: 가짜 Firebase 를 먼저 심고 gstatic 은 막는다. 웹판을 띄워 돌릴 때만 뜻이 있다 (HTML 하나짜리 판에는 로그인이 없다)
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep, A = (ok, m) => { if (!ok) throw new Error('ASSERT ' + m); console.log('  ok ' + m); };
  await page.waitForSelector('#btnNew,#btnCont', { timeout: 30000 });
  if (!await ev(() => !!(DS.OnlineBE && DS.OnlineBE.name === 'firebase'))) {
    A(await ev(() => !DS.loginGate), 'HTML 하나짜리 판에는 로그인 문이 없다'); console.log('PASS t_logingate'); return;
  }
  const gate = '.ov.lgateov:not(.ghost)', open = async () => { await page.click('#btnNew'); await sleep(500); };
  const st = () => ev(() => { const o = document.querySelector('.ov.lgateov:not(.ghost)'); return { gate: !!o, t: o ? o.innerText.replace(/\s+/g, ' ').trim() : '', form: !!document.querySelector('#goNew'), save: !!localStorage.getItem(DS.Save.KEY), ask: Array.from(document.querySelectorAll('.ov:not(.ghost)')).map(x => x.innerText).join(' ').slice(0, 200) }; });
  const fit = () => ev(() => { const s = document.querySelector('.ov.lgateov:not(.ghost) .sheet'), r = s.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && Array.from(s.querySelectorAll('button,a')).every(b => b.getBoundingClientRect().height >= 44 && b.scrollWidth <= b.clientWidth + 1); });
  // ① Firebase 를 못 부르면 막지 않는다 (막으면 아무도 시작할 수 없다)
  await page.route(/gstatic\.com/, r => r.abort()); await ev(() => localStorage.clear()); await page.reload(); await page.waitForSelector('#btnNew'); await ev(() => { DS.prologueOff = true; });
  await open(); let c = await st(); A(!c.gate && c.form, '로그인 기능을 불러오지 못하면 막지 않고 시작한다');
  // 가짜 Firebase
  await page.addInitScript(() => {
    const g = window.__fb = { cb: null, user: null, asked: 0, mode: sessionStorage.fbMode || 'ok', cloud: sessionStorage.fbCloud || '', late: +sessionStorage.fbLate || 0, wrote: 0 };
    if (sessionStorage.fbUser) g.user = { uid: 'u1', displayName: '시험', email: 'a@b.c', providerData: [{ providerId: 'google.com' }] };
    if (sessionStorage.fbUA) Object.defineProperty(navigator, 'userAgent', { value: sessionStorage.fbUA });
    const snap = d => ({ exists: !!d, data: () => d, docs: [], forEach() {} });
    const doc = p => ({ get: () => new Promise(r => setTimeout(() => r(snap(g.cloud && /^saves4\//.test(p) ? JSON.parse(g.cloud) : null)), 300)), set: () => { g.wrote++; return Promise.resolve(); }, update: () => Promise.resolve(), onSnapshot: f => { setTimeout(() => f(snap(null)), 0); return () => {}; } });
    const q = () => ({ orderBy: q, limit: q, where: q, get: () => Promise.resolve(snap(null)), onSnapshot: f => { setTimeout(() => f(snap(null)), 0); return () => {}; } });
    const auth = { get currentUser() { return g.user; }, onAuthStateChanged(f) { g.cb = f; setTimeout(() => f(g.user), g.late); }, getRedirectResult: () => Promise.resolve({ user: null }),
      signInWithPopup() { g.asked++; if (g.mode === 'cancel') return Promise.reject({ code: 'auth/popup-closed-by-user' }); g.user = { uid: 'u1', displayName: '시험', email: 'a@b.c', providerData: [{ providerId: 'google.com' }] }; return new Promise(r => setTimeout(() => { g.cb(g.user); r({ user: g.user }); }, 200)); }, signOut() { g.user = null; g.cb(null); return Promise.resolve(); } };
    const fs = () => ({ doc, collection: q }); fs.FieldValue = { serverTimestamp: () => Date.now() };
    const au = () => auth; au.GoogleAuthProvider = function () { this.setCustomParameters = () => {}; this.addScope = () => {}; }; au.OAuthProvider = au.GoogleAuthProvider;
    window.firebase = { apps: [], initializeApp() { return this.app(); }, app: () => ({ auth: () => auth, firestore: () => ({ doc, collection: q }) }), auth: au, firestore: fs };
  });
  const load = async (o) => { await ev(o => { sessionStorage.clear(); if (!o.keep) localStorage.clear(); for (const k in o) if (k !== 'keep') sessionStorage[k] = o[k]; }, o); await page.reload(); await page.waitForSelector('#btnNew'); await ev(() => { DS.prologueOff = true; }); await sleep(500); };
  // ② 로그인하지 않으면 넘어가지 못한다
  await load({ fbMode: 'cancel' }); await open(); c = await st();
  A(c.gate && !c.form && /로그인하고 시작해요/.test(c.t) && /Google로 로그인/.test(c.t) && /다른 사람에게 보이지 않아요/.test(c.t) && await fit(), '새로 시작을 누르면 로그인부터: 「' + c.t + '」');
  await shot('gate');
  await page.click(gate + ' .nav-exit'); await sleep(400); c = await st();
  A(!c.gate && !c.form && !c.save && await ev(() => __fb.asked === 0), '오른쪽 위 닫기로 첫 화면에 돌아온다');
  await open();
  await page.click(gate + ' [data-fb="in"]'); await sleep(500); c = await st();
  A(c.gate && !c.form && await ev(() => __fb.asked === 1) && /계속 안 되면 (Chrome|Safari)에서/.test(c.t), '로그인을 그만두면 그대로 기다린다');
  await page.click(gate + ' [data-lg="close"]'); await sleep(400); c = await st(); A(!c.gate && !c.form && !c.save, '닫으면 첫 화면이다. 시작되지 않는다');
  // ③ 로그인하면 바로 이어진다 (한 번만)
  await ev(() => { __fb.mode = 'ok'; }); await open(); await page.click(gate + ' [data-fb="in"]'); await page.waitForSelector('#goNew', { timeout: 9000 }); await sleep(300); c = await st();
  A(!c.gate && c.form && await ev(() => document.querySelectorAll('#goNew').length === 1), '로그인이 끝나면 저절로 새로 시작으로 이어진다');
  // ④ 이미 로그인한 사람에게는 뜨지 않는다 · 확인이 늦으면 기다렸다가 넘어간다
  await load({ fbUser: 1 }); await open(); c = await st(); A(!c.gate && c.form, '이미 로그인했으면 묻지 않는다');
  await load({ fbUser: 1, fbLate: 6500 }); await open(); c = await st(); A(c.gate && /확인하고 있어요/.test(c.t), '확인이 끝나지 않았으면 기다린다'); await page.waitForSelector('#goNew', { timeout: 9000 }); A(!(await st()).gate, '확인되면 넘어간다');
  await load({ fbLate: 60000 }); await open(); c = await st(); A(/확인하고 있어요/.test(c.t), '대답이 없는 동안'); await page.waitForSelector(gate + ' [data-fb="in"]', { timeout: 12000 }); A(true, '끝내 대답이 없으면 로그인 단추를 보인다');
  // ⑤ 계정에 저장이 있으면 새 판을 저절로 열지 않고 불러올지 묻는다
  const cloud = await ev(() => { const s = DS.newSave('맹주', 'inf'); DS.wiStart(s, 'inf'); return JSON.stringify({ data: JSON.stringify(s), at: Date.now(), v: DS.SAVE_V, ver: DS.VERSION }); });
  await load({ fbCloud: cloud }); await open(); await page.click(gate + ' [data-fb="in"]'); await sleep(1800); c = await st();
  A(!c.gate && !c.form && /불러오/.test(c.ask), '계정에 저장이 있으면 불러올지 묻는다: 「' + c.ask.replace(/\s+/g, ' ').slice(0, 60) + '」');
  // ⑥ 하던 판을 이어 하는 데에는 로그인이 필요 없다
  await ev(d => { localStorage.setItem(DS.Save.KEY, JSON.parse(d).data); }, cloud); await load({ keep: 1 }); await page.click('#btnCont'); await sleep(1200);
  A(await ev(() => !document.querySelector('.lgateov') && !document.querySelector('#s-game').hidden), '하던 판은 로그인 없이 이어 한다');
  // ⑦ 앱 안의 창: 구글 단추 대신 밖에서 여는 길
  await load({ fbUA: 'Android KAKAOTALK' }); await open(); c = await st();
  A(c.gate && /Chrome에서 열어 주세요/.test(c.t) && !/Google로/.test(c.t) && await fit() && await ev(() => document.querySelector('[data-lg="out"]').getAttribute('href') === 'kakaotalk://web/openExternal?url=' + encodeURIComponent(DS.WEB_URL)), '카카오톡 안에서는 밖에서 여는 길: 「' + c.t + '」');
  await shot('gate_app');
  await load({ fbUA: 'iPhone Instagram' }); await open(); c = await st(); A(/Safari에서 열어 주세요/.test(c.t) && /주소를 복사/.test(c.t) && await fit(), '아이폰의 다른 앱 안: 주소 복사');
  console.log('PASS t_logingate');
};
