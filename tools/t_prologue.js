// 「서막」 (prologue.js · 주인 요청): 이 기기에서 처음 「새로 시작」을 누르면 병과를 고르기 전에 옛이야기를 먼저 본다
//   이름 한 칸 → 글 장면 → 싸움 앞의 말(맹주가 줄 앞에서 병사들에게 · 5.60.0) → 「막아라!」 → 진짜 엔진으로 도는 큰 싸움 → 어스름의 왕 → 맹주가 「내 대에서 끝낸다」 일곱 글자에 한 번씩 쳐서 문 안으로 → 열 가문이 고리를 끌어내려 한빛탑으로 잠근다
//     → 해돋이 → 이천 년 뒤의 저녁 → 「누가 깃발을 들 것인가」 → 병과 고르는 창 (이름 칸에 적은 이름이 그대로) → 맹주가 뽑힌다 → 이야기
//   문을 닫은 맹주의 이름은 플레이어가 적은 이름이고 대괄호로 띄운다 (「첫 맹주」라고 부르지 않는다). 김철수라는 글자는 서막에 나오지 않는다. 새 저장의 founder 에 남는다.
//   새 판은 언제나 서막부터다. 하던 판이 있으면 「새로 시작할까?」를 맨 앞에서 묻고, 「출발」에서는 다시 묻지 않는다. 하던 판은 「출발」까지 지워지지 않는다.
//   처음 볼 때는 건너뛰기가 없다. 그래서 지킴이(12초 · 다 합쳐 150초)와 오류 넘김이 있다. 끝까지 한 번 본 기기에서는 건너뛰기가 있다.
//   싸움은 물결로 차오른다: 줄이 버틴다 → 어스름이 쏟아진다 → 빛줄기(느린 화면 · 가운데 줄이 통째로 쓰러진다) → 주고받는다 → 왕. 열 선대는 모두 살지만 모두 크게 다친다.
//   문이 잠긴 뒤, 해가 뜨기 전에 살아남은 열 사람의 그림과 무엇을 잃었는지 말하는 글 장면이 온다.
//   고리는 줄다리기다 (5.60.0): 「당겨라!」를 잇달아 눌러야 내려오고, 쉬면 다시 올라가 처음으로 돌아간다. 누를 때마다 떨림(navigator.vibrate)을 부른다.
//   손댈 곳(「지금!」 · 「밀어라!」 · 「당겨라!」)은 손을 댈 때까지 기다린다. 저절로 넘어가지 않고, 그동안은 지킴이도 세지 않는다. Enter · Space 로도 누른다.
//   다친 선대는 다친 순간부터 다친 모습으로 그려진다 (붕대 · 밴 피 · 말에서 내린 썽기원 · 땅에 선 김썬규). 말 상자의 얼굴도 같이 바뀐다. 움직임 줄이기의 멈춘 그림에서도 같다.
//   서막의 맹주는 한창때의 싸움꾼 그림(warlord_mundong)이다. 본편 맺음의 노인(elder_mundong)은 그대로다.
//   한 번 본 기기 · 하던 판이 있는 기기 · 「사건 연출」 끔에서는 틀지 않는다. 자동 시험 브라우저에서는 DS.prologueForce 가 있어야 저절로 튼다 (옛 시험이 그대로 돌게).
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  const info = () => ev(() => DS.prologueInfo());
  const until = async (fn, arg, ms, what) => { try { await page.waitForFunction(fn, arg, { timeout: Math.max(25000, (ms || 20000) * 2), polling: 80 }); } catch (e) { throw new Error('ASSERT timed out: ' + what + ' ' + JSON.stringify(await info())); } };
  const KEY = 'tenbanners_prologue';
  let VW = 390, VH = 844;
  const fresh = async (o) => {
    o = o || {};
    for (let i = 0; i < 2; i++) {      // 하던 판이 떠 있으면 창을 닫을 때 저장이 다시 남는다: 한 번 더 비운다
      await ev((o) => { try { localStorage.clear(); if (o.seen) localStorage.setItem('tenbanners_prologue', '1'); } catch (e) {} }, o); await page.reload(); await page.waitForSelector('#btnNew', { timeout: 30000 });
      if (!(await ev(() => !!document.querySelector('#btnCont')))) break;
    }
    await ev((o) => { DS.prologueForce = o.force !== false; if (o.calm) DS.gfxOpt = { calm: true }; if (o.cine) DS.G.save = { opt: { cine: o.cine } }; if (o.fail) DS.prologueFail = o.fail; if (o.stall) DS.prologueStall = o.stall; if (o.P) Object.assign(DS.PROLOGUE, o.P); window.__vib = []; try { navigator.vibrate = function (x) { window.__vib.push(x); return true; }; } catch (e) {} }, o);      // 떨림은 기기에 보내지 않고 적어만 둔다
  };
  // 새로 시작 → 이름 칸에 적고 「시작」
  const begin = async (name) => { await page.click('#btnNew'); await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await page.fill('.prol-nin', name); await page.click('.prol-ngo'); await sleep(250); };
  const tapScreen = () => page.mouse.click(VW / 2, Math.round(VH * 0.42));
  // 싸움 앞의 말을 눌러 넘긴다 (싸움이 열릴 때까지)
  const rallyOn = async () => { for (let i = 0; i < 40; i++) { const f = await info(); if (!f || f.ph !== 'rally') return; await sleep(360); await tapScreen(); } };
  const cards3 = async (n) => { for (let i = 0; i < (n || 3); i++) { await sleep(380); await tapScreen(); } await sleep(450); await rallyOn(); };
  // 줄다리기 단추를 잇달아 누른다: 1초에 tps 번, ms 동안 (고리가 잠기면 그만둔다). 단추가 누를 때마다 움찔하므로 자리를 재서 마우스로 누른다
  const mash = async (tps, ms) => { const a = await box('.prol-act'); if (!a) return 0; const x = a.l + a.w / 2, y = a.t + a.h / 2, t0 = Date.now(); let k = 0; while (Date.now() - t0 < ms) { await page.mouse.click(x, y); k++; if (!(await ev(() => { const f = DS.prologueInfo(); return !!(f && f.prompt && f.prompt.k === 'ring'); }))) break; const w = t0 + k * 1000 / tps - Date.now(); if (w > 0) await sleep(w); } return k; };
  const hintNow = () => ev(() => ({ hint: document.querySelector('.prol-hint').innerText, slip: document.querySelector('.prol-do').classList.contains('slip'), wait: document.querySelector('.prol-do').classList.contains('wait') }));
  const box = (sel) => ev((sel) => { const e = document.querySelector(sel); if (!e || e.hidden || !e.getClientRects().length) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, in: r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 }; }, sel);
  const apart = (a, b) => !a || !b || a.r <= b.l + 0.5 || b.r <= a.l + 0.5 || a.b <= b.t + 0.5 || b.b <= a.t + 0.5;
  // 화면 위쪽에 빛의 탑이 그려져 있나: 탑의 빛깔(크림색) 화소를 센다
  const towerInk = () => ev(() => { const cv = document.querySelector('.prol-cv'), g = cv.getContext('2d'), h = Math.floor(cv.height * (cv.width > cv.height ? 0.95 : 0.36)), d = g.getImageData(0, 0, cv.width, h).data; let n = 0; for (let i = 0; i < d.length; i += 4 * 7) if (d[i] > 245 && d[i + 1] > 235 && d[i + 2] > 190 && d[i + 2] < 235) n++; return n; });
  // 선대의 몸이 그려진 칸의 화소 (화면 안에 다 들어온 사람만) · 두 장이 다른 만큼 (화소 값 차이의 평균)
  const boxes = () => ev(() => { const f = DS.prologueInfo(), cv = document.querySelector('.prol-cv'), g = cv.getContext('2d'), out = {}; for (const c in f.box) { const b = f.box[c]; if (b.x < 0 || b.y < 0 || b.x + b.w > cv.width || b.y + b.h > cv.height) continue; out[c] = Array.from(g.getImageData(b.x, b.y, b.w, b.h).data); } return out; });
  const mad = (a, b) => { if (!a || !b || a.length !== b.length) return 999; let n = 0; for (let i = 0; i < a.length; i++) n += Math.abs(a[i] - b[i]); return n / a.length; };
  // 멈춘 그림에서 다친 모습을 끄고 켠 두 장을 견준다: 병과 → 몸이 그려진 칸이 달라진 만큼 (두 번 재서 작은 쪽 · 멈춘 그림도 깃발 같은 것이 그릴 때마다 조금씩 다르다)
  const knob = async () => { const on = await boxes(), out = {}; for (let i = 0; i < 2; i++) { await ev(() => { DS.PROLOGUE.woundArt = false; DS.prologueRedraw(); }); const off = await boxes(); await ev(() => { DS.PROLOGUE.woundArt = true; DS.prologueRedraw(); }); for (const k in on) { const m = mad(on[k], off[k]); out[k] = out[k] == null ? m : Math.min(out[k], m); } } return out; };
  const T = await ev(() => DS.PROLOGUE_TEXT), MSG = await ev(() => DS.ALLY_MSG), NM = '찡규민', TAG = '[찡규민]';
  let c, f;
  // 긴 시험이라 세 묶음으로도 돌릴 수 있다 (서로 기대지 않는다): PROL_PART=a (처음부터 끝까지 한 번 · 하던 판) · b (건너뛰기 · 짧게 · 끔 · 오류 · 지킴이) · c (움직임 줄이기 · 좁은 화면). 비워 두면 모두
  const PART = process.env.PROL_PART || 'abc';

  if (PART.indexOf('a') >= 0) {
  // ⓪ 이름표와 조사: 받침이 있는 이름 · 없는 이름 · 영어 · 이름 없음
  c = await ev(() => { const h = n => DS.prologueHero(n).text('{N} {N은} {N이} {N을} {N과}'); return { a: h('찡규민'), b: h('미르'), e: h('Mir'), n: h(''), bad: h('김 철수'), html: DS.prologueHero('찡규민').html('{N은} 나오지 않았다') }; });
  A(c.a === '[찡규민] [찡규민]은 [찡규민]이 [찡규민]을 [찡규민]과' && c.b === '[미르] [미르]는 [미르]가 [미르]를 [미르]와', 'particles follow the name: ' + c.a + ' / ' + c.b);
  A(/^\[Mir\] \[Mir\]은\(는\)/.test(c.e) && c.n === '문을 닫은 맹주 문을 닫은 맹주는 문을 닫은 맹주가 문을 닫은 맹주를 문을 닫은 맹주와' && c.bad === c.n && c.html === '<em class="prol-nm">[찡규민]</em>은 나오지 않았다', 'an English name gets 은(는); no name falls back to 「문을 닫은 맹주」 without brackets; the name is marked for emphasis');

  // ① 처음 온 기기: 자동 시험 브라우저에서는 손잡이가 있어야 튼다
  await fresh({ force: false });
  c = await ev(() => ({ robot: !!navigator.webdriver, want: DS.prologueWanted(), seen: DS.prologueSeen() }));
  A(c.robot && !c.want && !c.seen, 'under an automated browser it does not play by itself (old tests that press #btnNew are untouched)');
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(350);
  A(!(await ev(() => DS.prologueOn())) && !(await ev(() => !!document.querySelector('.prol-name'))), 'so #btnNew opens the class form directly there, with no name step');
  await page.click('.ngov [data-close]'); await sleep(350);
  c = await ev((KEY) => { DS.prologueForce = true; const a = DS.prologueWanted(); localStorage.setItem(KEY, '1'); const b = DS.prologueWanted(); localStorage.removeItem(KEY); DS.prologueOff = true; const d = DS.prologueWanted(); DS.prologueOff = false; DS.G.quiet = true; const e = DS.prologueWanted(); DS.G.quiet = false; return { a, b, d, e }; }, KEY);
  A(c.a && c.b && !c.d && !c.e, 'every new game wants it, also on a device that has seen it; DS.prologueOff and a quiet test do not');

  // ② 새로 시작 → 이름 한 칸이 먼저
  await page.click('#btnNew'); await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await sleep(300);
  c = await ev(() => { const n = document.querySelector('.prol-name'); return { on: DS.prologueOn(), form: !!document.querySelector('#goNew'), ph: DS.prologueInfo().ph, head: n.querySelector('.prol-nh').innerText, rule: n.querySelector('label small').innerText, guide: n.querySelector('.prol-nt').innerText, seenBy: n.querySelector('.prol-nq').innerText, ph: n.querySelector('.prol-nin').placeholder, qs: parseFloat(getComputedStyle(n.querySelector('.prol-nq')).fontSize), stage: DS.prologueInfo().ph, go: n.querySelector('.prol-ngo').innerText, val: n.querySelector('.prol-nin').value, sug: DS.ALLY_NAMES, skip: !!document.querySelector('.prol-skip'), bgm: DS.Audio.now(), cards: DS.prologueInfo().cards.length }; });
  A(c.on && !c.form && c.stage === 'name' && c.cards === 0, 'the first 「새로 시작」 opens the name step, before any card and before the class form');
  A(!(await ev(() => !!document.querySelector('.ngask'))), 'with no game in progress there is nothing to confirm');
  A(c.head === '귀하의 이름을 입력하세요' && c.guide === '되도록 실명을 입력하세요.' && c.seenBy === '이 이름은 전당에서 다른 사람에게도 보여요.' && c.qs <= 13 && c.rule === '한글·영어 1~8자' && c.go === '시작', 'name step: 「' + c.head + '」 (' + c.rule + ') 「' + c.guide + '」 「' + c.seenBy + '」 [' + c.go + ']');
  A(c.val === '' && c.ph === '이름', 'the field starts empty with a placeholder (no random suggestion)');
  A(!c.skip && c.bgm === 'dark', 'no 「건너뛰기」 on the first viewing; the tune changes after the press (' + c.bgm + ')');
  const nb = await box('.prol-ngo'), ni = await box('.prol-nin');
  A(nb && nb.in && nb.h >= 44 && ni && ni.in && ni.h >= 44, 'the input and the button are inside the screen (' + Math.round(nb.w) + '×' + Math.round(nb.h) + ')');
  await shot('name');
  for (const bad of ['철수 1', '', '아홉글자를넘는이름']) {
    await page.fill('.prol-nin', bad); await page.click('.prol-ngo'); await sleep(200);
    c = await ev(() => { const e = document.querySelector('.prol-nerr'); return { ph: DS.prologueInfo().ph, err: e.hidden ? '' : e.innerText, bad: document.querySelector('.prol-nin').classList.contains('bad') }; });
    A(c.ph === 'name' && c.err === MSG && c.bad, 'a bad name (「' + bad + '」) is refused with the form\'s own message');
  }
  await page.fill('.prol-nin', NM); await sleep(100);
  A(await ev(() => document.querySelector('.prol-nerr').hidden), 'typing again clears the message');
  await page.click('.prol-ngo'); await sleep(450);
  f = await info();
  A(f.ph === 'card' && f.card === T.intro[0] && f.card === '이천 년 전.' && f.hero === TAG && f.name === NM && f.mode === 'full' && !f.calm, 'then the prologue: 「' + f.card + '」, the hero is ' + f.hero);
  await shot('card');
  await sleep(250); await tapScreen(); await sleep(350);
  f = await info(); A(f.card === T.intro[1], 'a tap goes to the next card: 「' + f.card.replace(/\n/g, ' / ') + '」');
  await tapScreen(); await sleep(350);
  f = await info(); A(f.card === T.intro[2], 'and the next: 「' + f.card.replace(/\n/g, ' / ') + '」');
  await tapScreen();
  // ②-2 싸움 앞의 말 (5.60.0): 맹주가 줄 앞에 서서 뒤의 병사들에게 말한다. 어스름은 아직 문 안이고 엔진은 서 있다
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'rally' && f.caps.length >= 1 && f.frames > 5; }, null, 15000, 'the rally starts');
  f = await info();
  c = await ev(() => ({ bgm: DS.Audio.now(), lineY: DS.PROLOGUE.lineY - DS.PROLOGUE.top, n: DS.PROLOGUE_TEXT.rally.length }));
  A(f.rally && f.caps[0] === T.place && f.enemy === 0 && f.spawned === 0 && f.simT === 0 && f.anc === 10 && f.kim && f.kimY === c.lineY - 3 && c.bgm === 'dark' && f.arc.join(',') === 'rally', 'before the battle the line stands and waits: no dusk on the field yet, the engine is still, ' + TAG + ' stands in front of the line (three rows ahead): 「' + f.caps[0] + '」');
  // 맹주의 그림: 서막에서는 한창때의 싸움꾼 (갑옷 · 칼 · 머리카락 · 금빛). 본편 맺음의 노인 그림은 그대로다
  c = await ev(() => { const sp = n => { const q = DS.artSpecOf(n, null, ''); return q && q.S ? { kind: q.kind, head: q.S.head, body: q.S.body, items: q.S.items.join(','), a: q.S.pal.a, c: q.S.pal.c, age: q.S.age } : null; }, px = n => { const cv = DS.spriteCanvas(n, null, { hd: 1 }); return cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; }, a = px('elder_mundong'), b = px(DS.PROLOGUE_LORD); let d = 0; for (let i = 0; i < b.length; i += 4) if (a.length !== b.length || a[i] !== b[i] || a[i + 3] !== b[i + 3]) d++; return { lord: DS.PROLOGUE_LORD, now: sp(DS.PROLOGUE_LORD), old: sp('elder_mundong'), dawn: DS.say('dawn', 'x').c, diff: d, pix: !!(DS.SPR && DS.SPR[DS.PROLOGUE_LORD] && DS.SPR.elder_mundong) }; });
  A(f.lord === 'warlord_mundong' && c.lord === f.lord && c.now && c.now.kind === 'human' && c.now.head === 'band' && c.now.body === 'armor' && /sword/.test(c.now.items) && !/staff/.test(c.now.items) && c.now.age === 'prime' && c.diff > 1500, 'the lord on the field is drawn as a fighter in his prime: ' + f.lord + ' (hair under a headband, armour, ' + c.now.items + '; ' + c.diff + ' pixels differ from the old man)');
  A(c.old && c.old.head === 'bald' && c.old.body === 'robe' && c.old.items === 'staff' && c.old.age === 'elder' && c.dawn === 'elder_mundong' && c.now.a === c.old.a && c.now.c === c.old.c && c.now.c === '#d8b450' && c.pix, 'the ending still uses elder_mundong (bald, robe, staff), untouched; the two share the green-grey cloth and the gold ' + c.now.c);
  await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, T.rally[0], 6000, 'the first line of the speech comes by itself');
  f = await info(); c = await ev(() => document.querySelector('.prol-cap b').innerHTML);
  A(f.face === 'warlord_mundong' && (await ev(() => !!document.querySelector('.prol-cap .prol-face canvas'))), 'the face in the speech box is the same new drawing (' + f.face + ')');
  A(f.caps[1] === TAG + ': ' + T.rally[0] && c === '<em class="prol-nm">' + TAG + '</em>' && T.rally.length === 6 && T.rally[0] === '모두 들어라.', TAG + ' speaks to the soldiers behind: 「' + T.rally[0] + '」 (it came by itself after the place line)');
  let rc = await box('.prol-cap'); A(rc && rc.in, 'the speech caption is inside the screen');
  await shot('rally');
  for (let i = 1; i < T.rally.length; i++) {
    await sleep(380); await tapScreen(); await sleep(220);
    f = await info(); A(f.ph === 'rally' && f.caps[i + 1] === TAG + ': ' + T.rally[i] && f.enemy === 0, 'a tap goes to the next line: 「' + T.rally[i] + '」');
  }
  await sleep(500);
  c = await ev(() => ({ roar: [].map.call(document.querySelectorAll('.prol-cut p'), e => e.textContent), vib: window.__vib.length }));
  f = await info();
  A(T.rally[5] === '깃발을 들어라!' && c.roar.length >= 2 && c.roar[0] === T.roar && f.buzz === 1 && c.vib === 1, 'on the last line the whole line answers: 「' + c.roar.join(' ') + '」 (and one buzz)');
  A(!/아이|김철수|빚|장부/.test(T.rally.join('')) && T.rally.every(t => t.length <= 34), 'the speech talks about tonight only (the children come up later, before the king), in short lines');
  await shot('rally_roar');
  // ②-3 문 안에 눈이 켜지고, 안에서 외치고(검은 말주머니), 어스름이 점점 많이 걸어 나와 앞마당을 메운다 → 「막아라!」 → 싸움
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.fx.eyes > 0.5; }, null, 8000, 'the eyes in the gate');
  f = await info(); A(f.enemy === 0 && f.arc.join(',') === 'rally,start' && f.cap === '', 'then eyes light up inside the gate (' + f.fx.eyes + '); nothing has come out yet');
  await until((t) => DS.prologueInfo().bubs.indexOf(t) >= 0, T.dusk[0], 6000, 'the first shout');
  await sleep(500); f = await info();
  A(T.dusk[0] === '더러운 닌겐들…' && f.bubNow >= 1 && f.enemy === 0 && f.caps[f.caps.length - 1] === T.duskName + ': ' + T.dusk[0], 'something shouts from inside the gate, in a dark speech bubble: 「' + T.dusk[0] + '」');
  await shot('dusk');
  await until((t) => DS.prologueInfo().bubs.indexOf(t) >= 0, T.dusk[1], 6000, 'the second shout');
  A(true, 'and louder: 「' + T.dusk[1] + '」');
  const grow = [];
  await until(() => DS.prologueInfo().horde > 0, null, 8000, 'the first of the dusk');
  for (let i = 0; i < 120; i++) { f = await info(); if (f.horde !== grow[grow.length - 1]) { grow.push(f.horde); if (grow.length === 3) await shot('pour'); } if (f.horde >= 56) break; await sleep(150); }      // 시간이 아니라 무리의 수를 본다 (바쁜 기계에서는 장면이 천천히 흐른다)
  A(grow.length >= 4 && grow[0] <= 6 && grow[grow.length - 1] >= 50 && grow.every((n, i) => !i || n > grow[i - 1]) && grow[2] < grow[grow.length - 1] * 0.7, 'the dusk walks out little by little and fills the yard: ' + grow.join(' → '));
  f = await info(); A(f.simT === 0 && f.ults === 0 && f.anc === 10, 'the line waits while it grows (the engine is still, no one strikes yet)');
  A(f.caps.indexOf(T.come) > 0, 'the gate caption: 「' + T.come + '」');
  await until(() => DS.prologueInfo().go, null, 6000, 'the battle-start band');
  await sleep(380);
  f = await info(); const gb = await box('.prol-go b'), gband = await box('.prol-go');
  c = await ev(() => ({ text: document.querySelector('.prol-go b').textContent, bgm: DS.Audio.now(), flash: document.querySelector('.prol-flash').classList.contains('on'), quake: document.querySelector('.prol-cv').classList.contains('quake'), vib: window.__vib.length }));
  A(c.text === T.go && c.text === '막아라!' && gb && gb.in && gb.h >= 60 && gband.w >= 389 && f.caps[f.caps.length - 1] === TAG + ': ' + T.go && f.cap === '', 'the battle opens with a band across the screen: 「' + c.text + '」 (' + Math.round(gb.w) + '×' + Math.round(gb.h) + ', no caption over it)');
  A(c.bgm === 'boss' && c.flash && c.quake && c.vib === 4 && f.arc.join(',') === 'rally,start,go,hold' && f.slowN === 0, 'with a flash, a shake, a buzz and the battle tune (' + c.bgm + '); no slow motion is spent on it');
  await shot('go');
  await until(() => !DS.prologueInfo().go, null, 4000, 'the band goes away');
  await until((y) => DS.prologueInfo().kimY === y, await ev(() => DS.PROLOGUE.lineY - DS.PROLOGUE.top + 1), 6000, 'the lord walks back');
  A(true, 'the band clears by itself and ' + TAG + ' walks back through the line to watch from behind it');
  // ③ 싸움: 진짜 엔진이 돈다
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.t > 0.6; }, null, 15000, 'battle starts');
  f = await info();
  A(f.ally >= 50 && f.enemy >= 18 && f.anc === 10 && f.kim && f.tag === TAG, 'the battle is on: ' + f.ally + ' on our side (ten founders, ' + f.tag + ', soldiers) against ' + f.enemy + ' of the dusk');
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), g = cv.getContext('2d'), d = g.getImageData(0, Math.floor(cv.height * 0.3), cv.width, Math.floor(cv.height * 0.4)).data, seen = {}; for (let i = 0; i < d.length; i += 4 * 97) seen[(d[i] >> 4) + ',' + (d[i + 1] >> 4) + ',' + (d[i + 2] >> 4)] = 1; return { cols: Object.keys(seen).length, cw: cv.clientWidth, ch: cv.clientHeight }; });
  A(c.cols > 40 && c.cw === 390 && c.ch === 844, 'the battlefield fills the screen and is drawn (' + c.cols + ' shades in the middle band)');
  const f0 = f;
  const g0 = f.caps.indexOf(TAG + ': ' + T.go);
  await until((n) => DS.prologueInfo().caps.length >= n, g0 + 3, 15000, 'two captions after the start');
  f = await info();
  A(g0 === 10 && f.caps[g0 - 1] === T.come && f.caps[g0 + 1] === '킹기태: ' + T.inf && f.caps[g0 + 2] === '쥬신형: ' + T.mar && f.caps.indexOf(T.place) === 0 && f.caps.lastIndexOf(T.place) === 0, 'captions come in order (the place line is said once, before the speech): ' + f.caps.slice(g0 - 1).join(' | '));
  A(f.spawned > f0.spawned && f.kills > f0.kills && f.ults >= 1 && f.simT > f0.simT + 3, 'the simulation really runs: ' + (f.spawned - f0.spawned) + ' more came out, ' + f.kills + ' fell, ' + f.ults + ' ultimates so far');
  await shot('battle');
  // ③-2 어스름이 쏟아진다: 무더기로 나오고, 줄이 밀리고, 멀리서 본다
  await until(() => { const f = DS.prologueInfo(); return f.arc.indexOf('flood') >= 0 && f.enemy >= 58 && f.back >= 1; }, null, 25000, 'the flood');
  f = await info();
  A(f.enemy >= 50 && f.camZ <= 0.72 && f.caps.indexOf('썽기원: ' + T.cav) > 0 && f.back >= 1, 'the dusk floods out in surges: ' + f.enemy + ' at once, the line is pushed back ' + f.back + ' step(s), the camera pulls back (zoom ' + f.camZ + ')');
  await shot('flood');
  // ③-3 빛줄기: 모인다 → 쏜다(느린 화면) → 가운데 줄이 통째로 빈다
  await until(() => DS.prologueInfo().fx.charge, null, 20000, 'the beam charges');
  f = await info(); A(f.caps[f.caps.length - 1] === T.glow && f.arc.indexOf('charge') > 0, 'a light gathers inside the gate: 「' + T.glow + '」');
  await sleep(1300);
  f = await info(); const sol0 = f.sol, rear0 = f.rear;
  A(f.fx.charge && f.fx.dim > 0.6 && !f.fx.beam && f.beams.length === 0 && f.slow === 1 && f.cap === '', 'the charge is readable: the screen darkens (' + f.fx.dim + '), a warning lane lies on the ground, no caption over it');
  await shot('charge');
  await until(() => DS.prologueInfo().beams.length >= 1, null, 8000, 'the beam fires');
  await sleep(160);
  f = await info();
  A(f.fx.beam && f.slow < 0.5 && f.slowN === 1 && f.cap === '', 'the beam fires in slow motion (time scale ' + f.slow + '), with no caption over the impact');
  A(f.beams[0].sol >= 8 && f.beams[0].rear >= 30 && f.sol <= sol0 - 8 && f.rear <= rear0 - 30, 'a whole block is wiped out at once: ' + f.beams[0].sol + ' soldiers and ' + f.beams[0].rear + ' waiting behind them (soldiers ' + sol0 + ' → ' + f.sol + ', rear ' + rear0 + ' → ' + f.rear + ')');
  A(f.anc === 10 && f.kim && ['inf', 'cle', 'mon', 'fly'].every(k => f.wounds.indexOf(k) >= 0) && f.wounds.length === 4, 'the four founders in its path are thrown aside, badly hurt, alive (' + f.wounds.join(', ') + ')');
  await until(() => DS.prologueInfo().woundArt.length >= 4, null, 3000, 'the wounded drawings');
  f = await info();
  A(f.woundArt.length === 4 && ['inf', 'cle', 'mon', 'fly'].every(k => f.woundArt.indexOf(k) >= 0 && f.woundSpr[k][0] === 'x' + k + '_10' && f.woundSpr[k][1] && f.woundSpr[k][1] !== f.woundSpr[k][0]), 'from that moment the four are drawn wounded on the field (' + f.woundArt.map(k => f.woundSpr[k][0] + ' → ' + f.woundSpr[k][1]).join(', ') + '); the other six are drawn as before');
  await shot('beam');
  await until(() => DS.prologueInfo().slow === 1, null, 6000, 'slow motion ends');
  A(true, 'and the time scale returns to normal');
  await until(() => DS.prologueInfo().arc.indexOf('gap') > 0, null, 6000, 'the gap');
  await sleep(1000);
  f = await info();
  A(f.lane <= 2 && f.sol <= sol0 - 8, 'the lane the beam went down stays empty of soldiers (' + f.lane + ' straggler in it; ' + f.sol + ' soldiers left on the field)');
  A(f.camZ >= 1.1 && f.cap === '', 'the camera closes in on the gap (zoom ' + f.camZ + '), with no caption');
  await shot('gap');
  await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, T.infHurt, 8000, 'the founder\'s line');
  await sleep(600); f = await info(); A(f.camZ >= 1.6 && f.lane <= 2, 'the lane stays empty (' + f.lane + ' straggler in it); then close on 킹기태 (zoom ' + f.camZ + ' at t=' + f.t + '), who lost his people and his shield arm: 「' + T.infHurt + '」');
  A(f.face === f.woundSpr.inf[1], 'the face beside his line is the wounded drawing too (' + f.face + ')');
  await shot('closeup');
  // ④ 주고받는다: 줄을 다시 세우고, 둘째 빛줄기, 「지금!」, 큰 놈들이 들이받는다
  await until(() => DS.prologueInfo().beams.length >= 2, null, 20000, 'the second beam');
  await sleep(150); f = await info();
  A(f.caps.indexOf('앗민: ' + T.pikeClose) > 0 && f.beams[1].sol >= 1 && f.slowN === 2 && f.wounds.indexOf('arc') >= 0 && f.wounds.indexOf('mag') >= 0 && f.anc === 10, 'the survivors close up; a second, smaller beam takes ' + f.beams[1].sol + ' more and ' + f.beams[1].rear + ' behind; 이앙기 and 이밍규 are hurt');
  await until(() => DS.prologueInfo().woundArt.length >= 6, null, 3000, 'two more wounded drawings');
  f = await info(); A(f.woundArt.indexOf('arc') >= 0 && f.woundArt.indexOf('mag') >= 0 && f.woundArt.length === 6, 'and both are drawn wounded from then on (' + f.woundSpr.arc[1] + ', ' + f.woundSpr.mag[1] + ')');
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'now'; }, null, 15000, 'the first prompt');
  f = await info();
  A(f.face === f.woundSpr.arc[1], '이앙기 speaks with the bandaged eye in the speech box (' + f.face + ')');
  let act = await box('.prol-act'), cap = await box('.prol-cap'), hint = await ev(() => document.querySelector('.prol-hint').innerText);
  A(f.caps.indexOf('이앙기: ' + T.arcHurt) > 0 && hint === T.nowHint && act.in && act.h >= 44 && apart(act, cap) && act.t > 844 / 2 && f.slow === 1, '「' + T.arcHurt + '」; then the 「' + T.now + '」 button (' + Math.round(act.w) + '×' + Math.round(act.h) + ') in thumb reach, clear of the caption');
  await sleep(6200);
  f = await info(); c = await ev(() => ({ hint: document.querySelector('.prol-hint').innerText, wait: document.querySelector('.prol-do').classList.contains('wait'), focus: document.activeElement === document.querySelector('.prol-act'), tag: document.querySelector('.prol-act').tagName }));
  A(f.prompt && f.prompt.k === 'now' && f.prompt.wait && c.hint === T.nowWait && c.wait && !f.king && f.dog === 0, 'untouched for 6s it is still waiting; the hint line brightens: 「' + c.hint + '」');
  A(c.focus && c.tag === 'BUTTON', 'the prompt is a real button and has the focus');
  const u0 = f.ults;
  await page.click('.prol-act');
  await until((u) => DS.prologueInfo().ults >= u + 6, u0, 8000, 'the volley');
  f = await info();
  A(f.prompts[0].k === 'now' && f.prompts[0].how === 'tap' && f.caps[f.caps.length - 1] === '김썬규: ' + T.nowTap, 'tapping it fires the ten houses\' ultimates (' + (f.ults - u0) + ' more): 「' + T.nowTap + '」');
  A(f.peak >= 90 && f.peak <= 155 && f.ally + f.spawned > 200, 'the scale: ' + f.peak + ' alive at the busiest, ' + (f.ally + f.spawned) + ' fighters so far (plus ' + (await ev(() => DS.PROLOGUE.rows.length * 20)) + ' waiting in the rear ranks at the start)');
  await until(() => DS.prologueInfo().beams.length >= 3, null, 15000, 'the dusk comes again');
  await until((t) => DS.prologueInfo().caps.indexOf(t) > 0, '썽기원: ' + T.cavHurt, 6000, 'the rider\'s line');
  f = await info();
  A(f.beams[2].maul && ['cav', 'pike', 'mar'].every(k => f.wounds.indexOf(k) >= 0) && f.anc === 10 && f.camZ >= 1.6, 'the dusk reels and comes again; the big ones run down the left flank (' + f.beams[2].sol + ' soldiers, ' + f.beams[2].rear + ' behind); 썽기원 is thrown from his horse, in close-up: 「' + T.cavHurt + '」');
  A(['cav', 'pike', 'mar'].every(k => f.woundArt.indexOf(k) >= 0) && f.face === f.woundSpr.cav[1], 'the three are drawn wounded, and 썽기원 speaks with the wounded face (' + f.face + ')');
  // ④-2 뒤에 남은 사람들까지 모두 달려온다
  await until(() => DS.prologueInfo().arc.indexOf('reserve') > 0, null, 15000, 'the reserves'); await until((ts) => { const f = DS.prologueInfo(); return f.rear >= 150 && ts.every(t => f.bubs.indexOf(t) >= 0); }, T.moreSay, 20000, 'the reserves answer');
  f = await info(); A(f.rear >= 150 && f.caps.indexOf(T.more) > 0 && T.moreSay.every(t => f.bubs.indexOf(t) >= 0) && f.bodies > 60, 'everyone left behind runs up (' + f.rear + ' in the rear ranks again): 「' + T.more + '」; the fallen stay on the field (' + f.bodies + ')');
  // ⑤ A. 어스름의 왕이 나오고, 맹주가 한 글자에 한 번씩 친다
  await until(() => { const f = DS.prologueInfo(); return f.king && f.king.y >= 7; }, null, 25000, 'the king walks out');
  f = await info();
  A(f.caps.indexOf(T.king) > 0 && !f.king.gone && f.king.y === 7, 'the king of the dusk comes out through the gate: 「' + T.king + '」');
  A(f.wounds.length === 10 && f.anc === 10 && f.sol <= 24 && f.arc.indexOf('roar') > 0 && f.fx.aura > 0.8, 'his dark flame bursts out (' + f.fx.aura + ') and throws the last of them: all ten founders are hurt and all ten stand; ' + f.sol + ' soldiers left of 40');
  const kb0 = { r: f.rear, bod: f.bodies };
  // 다친 모습: 열 사람 모두 제 다친 그림으로 그려진다. 다치기 전의 그림과 화소가 다르고, 붕대에 밴 핏빛이 더해졌다. 썽기원은 말 없이, 김썬규는 용 없이 선다
  await until(() => DS.prologueInfo().woundArt.length >= 10, null, 4000, 'ten wounded drawings');
  c = await ev(() => { const f = DS.prologueInfo(), out = {}, red = (p, i) => p[i + 3] > 200 && p[i] > 125 && p[i] < 215 && p[i + 1] < 80 && p[i + 2] < 90; for (const k in f.woundSpr) { const a = DS.spriteCanvas(f.woundSpr[k][0], null, { hd: 1 }), b = DS.spriteCanvas(f.woundSpr[k][1], null, { hd: 1 }), pa = a.getContext('2d').getImageData(0, 0, a.width, a.height).data, pb = b.getContext('2d').getImageData(0, 0, b.width, b.height).data; let d = 0, r1 = 0, r0 = 0; for (let i = 0; i < pb.length; i += 4) { if (pa.length !== pb.length || Math.abs(pa[i] - pb[i]) + Math.abs(pa[i + 1] - pb[i + 1]) + Math.abs(pa[i + 2] - pb[i + 2]) + Math.abs(pa[i + 3] - pb[i + 3]) > 40) d++; if (red(pb, i)) r1++; if (pa.length === pb.length && red(pa, i)) r0++; } out[k] = { d: d, red: r1 - r0, k0: DS.artSpecOf(f.woundSpr[k][0], null, '').kind, k1: DS.artSpecOf(f.woundSpr[k][1].split('#')[0], null, f.woundSpr[k][1].split('#')[1] || '').kind, same: f.woundSpr[k][1] === DS.prologueWoundName(k) }; } return { n: f.woundArt.length, o: out, lord: f.lord }; });
  A(c.n === 10 && Object.keys(c.o).length === 10 && Object.keys(c.o).every(k => c.o[k].d >= 300 && c.o[k].red >= 12 && c.o[k].same), 'all ten are drawn with their own wound: each wounded drawing differs from the unwounded one and carries blood-stained bandage (' + Object.keys(c.o).map(k => k + ' ' + c.o[k].d + 'px/' + c.o[k].red + ' red').join(', ') + ')');
  A(c.o.cav.k0 === 'cav' && c.o.cav.k1 === 'human' && c.o.fly.k0 === 'fly' && c.o.fly.k1 === 'human' && c.lord === 'warlord_mundong', '썽기원 is drawn on foot (no horse) and 김썬규 on the ground (no dragon); the lord is still ' + c.lord);
  // 왕의 빛줄기: 입 앞에 모인 빛이 뒤에 선 사람들을 왼쪽에서 오른쪽까지 훑는다
  await until(() => DS.prologueInfo().fx.orb, null, 15000, 'the king gathers light');
  f = await info(); A(f.bubs[f.bubs.length - 1] === T.kingSay && f.rear >= 120 && f.cap === '', 'he gathers light before his mouth: 「' + T.kingSay + '」; ' + f.rear + ' stand behind the line');
  await until(() => DS.prologueInfo().fx.sweep, null, 8000, 'the sweep'); await sleep(620); f = await info();
  A(f.fx.sweep && f.rear > 0 && f.rear < kb0.r && f.toss > 10, 'the beam goes from left to right: half way through ' + f.rear + ' still stand and ' + f.toss + ' are in the air');
  await shot('sweep');
  await until(() => DS.prologueInfo().arc.indexOf('empty') > 0, null, 8000, 'the empty rear'); await sleep(1600); f = await info();
  A(f.rear === 0 && f.beams[3].sweep && f.beams[3].rear >= 120 && f.bodies >= kb0.bod + 100 && f.toss === 0 && f.anc === 10 && f.kim, 'nobody stands behind the line any more: ' + f.beams[3].rear + ' fell and lie there (' + f.bodies + ' in all); the ten founders and ' + TAG + ' live');
  await until((t) => DS.prologueInfo().caps.indexOf(t) > 0, '황대웅: ' + T.rearGone, 5000, 'the monk\'s line');
  await shot('empty');
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 15000, 'the shove prompt');
  await sleep(150);
  f = await info();
  c = await ev(() => { const cp = document.querySelector('.prol-cap'); return { who: cp.querySelector('b').innerHTML, line: cp.querySelector('.prol-shout').innerText.replace(/\s+/g, ' '), on: cp.querySelectorAll('.prol-shout u.on').length, hint: document.querySelector('.prol-hint').innerText, label: document.querySelector('.prol-act').innerText.trim() }; });
  A(f.caps[f.caps.length - 1] === TAG + ': ' + T.kimGo && f.arc.indexOf('walk') > 0 && f.kimY === f.king.y + 4 && c.who === '<em class="prol-nm">' + TAG + '</em>', TAG + ' steps out alone and stands before it: 「' + f.caps[f.caps.length - 1] + '」');
  act = await box('.prol-act'); cap = await box('.prol-cap');
  A(f.prompt.multi && c.label === T.shove && c.hint === T.shoveHint && c.line === T.shout && c.on === 0 && act.in && act.h >= 44 && cap.in && apart(act, cap), 'one big 「' + c.label + '」 button; the line 「' + c.line + '」 waits unlit in the caption');
  A(/아이들이 아직 문 안에 있다/.test(f.caps[f.caps.length - 1]), 'he says why he goes in: the children are still inside');
  const SY = ['내', '대', '에', '서', '끝', '낸', '다'];
  let ky = f.king.y; const tw = f.t;
  await sleep(20000); await until((t) => DS.prologueInfo().t > t, tw + 17, 60000, 'seventeen seconds of battle');
  f = await info(); c = await ev(() => ({ hint: document.querySelector('.prol-hint').innerText, wait: document.querySelector('.prol-do').classList.contains('wait') }));
  A(f.prompt && f.prompt.k === 'shove' && f.syl.length === 0 && f.king.y === ky && !f.king.gone && f.kim && f.dog === 0 && !f.capped && f.ph === 'battle', 'with no input it is still waiting at the first syllable after 20s; the king has not moved and the watchdog has not fired');
  A(f.t > tw + 17 && f.enemy >= 20 && f.anc === 10 && f.prompt.wait && c.wait && c.hint === TAG + '이 기다리고 있어요. 단추를 눌러요', 'the battle goes on behind it (' + f.enemy + ' of the dusk, ten founders standing) and the hint brightens: 「' + c.hint + '」');
  for (let i = 0; i < 7; i++) {
    if (i === 3) await page.keyboard.press('Enter'); else if (i === 4) await page.keyboard.press('Space'); else await page.click('.prol-act');
    await sleep(140);
    f = await info(); c = await ev(() => ({ on: document.querySelectorAll('.prol-shout u.on').length, flash: document.querySelector('.prol-flash').classList.contains('on'), quake: document.querySelector('.prol-cv').classList.contains('quake'), wait: document.querySelector('.prol-do').classList.contains('wait') }));
    A(f.syl.length === i + 1 && f.syl[i] === SY[i] && f.glyph === SY[i] + (i === 6 ? '!' : '') && c.on === i + 1 + (i === 6 ? 1 : 0) && c.flash && c.quake && !c.wait && (i === 6 || (f.king.y === ky - 1 && f.kimY === f.king.y + 4)), (i === 3 ? 'Enter' : i === 4 ? 'Space' : 'tap') + ' ' + (i + 1) + ': 「' + SY[i] + '」 slams on' + (i < 6 ? ', the king is knocked back one step (to ' + f.king.y + ') and ' + TAG + ' follows' : ''));
    if (i === 0) { A(f.slow < 0.8 && f.slowN === 4, 'the first syllable lands in slow motion (' + f.slow + ')'); }
    ky = f.king.y;
    if (i === 2) { const g = await box('.prol-syl b'); A(g && g.in && g.h > 100, 'the glyph is huge (' + Math.round(g.h) + 'px tall) and inside the screen'); await shot('syllable'); await sleep(900); f = await info(); A(f.syl.length === 3, 'and it does not go on by itself'); }
    await sleep(330);
  }
  f = await info();
  A(f.syl.join('') === '내대에서끝낸다' && f.prompts[1].k === 'shove' && f.prompts[1].how === 'tap' && !f.prompt, 'seven presses, seven syllables in order: ' + f.syl.join(' / '));
  await until(() => { const f = DS.prologueInfo(); return f.king.gone && !f.kim; }, null, 5000, 'king thrown in, hero follows');
  f = await info();
  c = await ev(() => ({ bgm: DS.Audio.now(), glyph: (document.querySelector('.prol-syl b') || {}).textContent, cap: document.querySelector('.prol-cap').innerText.replace(/\s+/g, ' ') }));
  A(f.king.gone && !f.kim && f.caps[f.caps.length - 1] === TAG + ': ' + T.shout + '!' && c.bgm === '' && c.glyph === '다!', 'on 「다!」 the king is thrown through the gate and ' + TAG + ' is no longer on the field; the music stops');
  await shot('after_da');
  await until(() => DS.prologueInfo().seal.on, null, 20000, 'the seal starts');
  f = await info();
  const nc = f.caps.length;
  A(f.caps[nc - 3] === '황대웅: ' + T.cle && f.caps[nc - 2] === TAG + ': ' + T.kimShut && f.caps[nc - 1] === '앗민: …닫는다. ' + TAG + ', 잊지 않겠다.', 'after the silence, three short lines: ' + f.caps.slice(-3).join(' | '));
  // ⑥ B. 문 위에 빛이 서고, 열 가문이 고리를 끌어내린다
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'ring'; }, null, 10000, 'the ring prompt');
  f = await info();
  c = await ev(() => ({ hint: document.querySelector('.prol-hint').innerText, label: document.querySelector('.prol-act').innerText.trim(), focus: document.activeElement === document.querySelector('.prol-act') }));
  act = await box('.prol-act');
  A(f.seal.rise === 1 && f.seal.lines > 0 && f.seal.ring === 0 && !f.seal.lock && f.prompt.tug && c.label === T.ring && c.label === '당겨라!' && c.hint === T.ringHint && c.focus && act.in && act.h >= 44, 'a pillar of light stands over the gate, ten lines go up, and a tug-of-war button appears: 「' + c.label + '」 (「' + c.hint + '」)');
  await sleep(20000);
  f = await info(); c = await hintNow();
  A(f.prompt && f.prompt.k === 'ring' && f.seal.ring === 0 && !f.seal.lock && !f.tower && f.gate === 0 && f.dog === 0 && !f.capped && c.wait && c.hint === T.ringWait, 'with no input the ring is still hanging there after 20s (watchdog quiet); the hint: 「' + c.hint + '」');
  const ax = act.l + act.w / 2, ay = act.t + act.h / 2, b0 = f.buzz;
  await page.mouse.click(ax, ay); await sleep(50);
  f = await info(); c = await ev(() => ({ pull: document.querySelector('.prol-act').classList.contains('pull'), quake: document.querySelector('.prol-cv').classList.contains('quake'), vib: window.__vib[window.__vib.length - 1] }));
  A(f.seal.ring > 0.03 && f.seal.ring <= 0.05 && f.seal.lit === 1 && !f.prompt.wait && f.prompt.taps === 1 && f.buzz === b0 + 1 && c.vib >= 10 && c.vib <= 14 && c.pull && c.quake, 'one press pulls it down one small step (' + Math.round(f.seal.ring * 100) + '%) with a short buzz (' + c.vib + 'ms) and a jolt');
  // 느리게 누르면 내려오지 않는다
  let mn = await mash(2, 4000);
  f = await info();
  A(mn >= 7 && f.seal.ring < 0.3 && !f.seal.lock && !f.prompt.slip, 'pressing slowly (' + mn + ' presses in 4s) gets nowhere: the ring pulls back as fast as it comes (' + Math.round(f.seal.ring * 100) + '%)');
  // 빠르게 잇달아 누르면 내려오고, 문짝도 그만큼 닫힌다
  mn = await mash(7, 1600);
  f = await info(); c = await hintNow();
  A(f.seal.ring > 0.3 && f.seal.ring < 0.9 && Math.abs(f.gate - f.seal.ring) < 0.03 && f.seal.lit >= 4 && !f.seal.lock && !f.prompt.slip && !c.slip, 'mashing (' + mn + ' presses in 1.6s) pulls it down (' + Math.round(f.seal.ring * 100) + '%), ' + f.seal.lit + ' of ten lines lit, the doors close with it');
  await shot('ring_half');
  // 쉬면 놓친다: 빠르게 올라가 처음으로 돌아간다 (문짝도 다시 벌어진다)
  const r0 = f.seal.ring; await sleep(1300);
  f = await info(); c = await hintNow();
  A(f.prompt.slip && f.seal.ring < r0 - 0.1 && f.seal.ring > 0 && c.hint === T.ringSlip && c.slip && Math.abs(f.gate - f.seal.ring) < 0.03, 'resting for a second loses it: the ring slides back up (' + Math.round(r0 * 100) + '% → ' + Math.round(f.seal.ring * 100) + '%) and the hint turns red: 「' + c.hint + '」');
  await shot('ring_slip');
  await sleep(2200);      // 안내가 「기다려요」로 바뀌기(5초) 전에 본다
  f = await info(); c = await hintNow();
  A(f.seal.ring === 0 && f.gate === 0 && f.tugBack === 1 && !f.seal.lock && !f.tower && f.prompt && f.prompt.k === 'ring' && f.prompt.ease < 1 && f.dog === 0 && (c.wait ? c.hint === T.ringWait : c.hint === T.ringHint && !c.slip), 'left alone it goes all the way back to the start and waits (it never finishes untouched); the next try resists a little less (×' + f.prompt.ease + ') ' + JSON.stringify([f.seal.ring, f.gate, f.tugBack, f.dog, c]));
  // 글쇠로도 잇달아 누른다
  for (let i = 0; i < 6; i++) { await page.keyboard.press(i % 2 ? 'Enter' : 'Space'); await sleep(60); }
  f = await info(); A(f.seal.ring > 0.15 && f.prompt.taps >= 6, 'Space and Enter pull it too (' + Math.round(f.seal.ring * 100) + '%)');
  // 끝까지: 거의 다 오면 안내가 바뀌고, 다 내려오면 잠긴다
  let near = '';
  for (let i = 0; i < 300; i++) {
    await page.mouse.click(ax, ay);
    const q = await ev(() => { const f = DS.prologueInfo(); return { v: f.prompt ? f.prompt.v : 1, lock: f.seal.lock, hint: document.querySelector('.prol-hint').innerText }; });
    if (q.v >= 0.78 && q.v < 1 && !near) near = q.hint;
    if (q.lock || q.v >= 1) break;
    await sleep(70);
  }
  await until(() => DS.prologueInfo().seal.lock, null, 4000, 'the seal locks');
  f = await info(); c = await ev(() => window.__vib[window.__vib.length - 1]);
  A(near === T.ringNear, 'near the end the hint cheers: 「' + near + '」');
  A(f.seal.ring === 1 && f.seal.lit === 10 && f.tower && f.gate === 1 && f.prompts[2].k === 'ring' && f.prompts[2].how === 'tug' && !f.prompt && f.buzz > b0 + 25 && Array.isArray(c) && c.length === 3, 'pulled to the end, the ring locks: the seal is complete (' + (f.buzz - b0) + ' buzzes on the way, a long one at the lock)');
  await sleep(1300);
  f = await info(); const ink = await towerInk();
  A(f.enemy === 0 && f.anc === 10 && ink > 800, 'the tower of light (한빛탑) stands over the shut gate (' + ink + ' lit samples); the dusk outside is gone (' + f.enemy + ' left), all ten founders stand (' + f.anc + ')');
  await shot('tower');
  await until(() => /잠갔/.test(DS.prologueInfo().cap), null, 6000, 'the seal caption');
  f = await info(); A(f.caps[f.caps.length - 1] === '정규창: ' + T.mon, 'then the caption: 「' + T.mon + '」');
  await until(() => DS.prologueInfo().slow === 1, null, 5000, 'slow motion ends after the lock');
  f = await info();
  A(f.slowN === 5 && f.slow === 1, 'slow motion was used at five instants only (the two beams, the king\'s sweep, the first syllable, the ring locking) and the time scale is back to normal');
  A(f.arc.join(',') === 'rally,start,go,hold,flood,charge,beam,gap,trade1,charge2,beam2,now,reel,trade3,reserve,king,roar,orb,sweep,empty,walk,shove,seal,lock', 'the waves happened in order: ' + f.arc.join(' → '));
  // ⑦ 고요 → 해돋이 → 이천 년 뒤 → 넘겨주는 한 줄
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'shut' && f.card; }, null, 15000, 'the silent card');
  f = await info(); A(f.card === '어스름은 빛의 탑 아래 갇혔다.\n' + TAG + '은 나오지 않았다.' && f.ally == null, 'black screen: 「' + f.card.replace(/\n/g, ' / ') + '」 (the battle is let go)');
  A(await ev((t) => document.querySelector('.prol-card em.prol-nm').textContent === t, TAG), 'the name is emphasised on the card too');
  await sleep(400); await tapScreen();
  // ⑦-2 싸움이 남긴 것: 해가 뜨기 전에, 살아남은 열 사람
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'after' && f.card; }, null, 8000, 'the aftermath');
  await sleep(700);
  f = await info();
  c = await ev(() => { const p = document.querySelector('.prol-pic'), b = p.querySelector('.prol-aft'), cv = b && b.querySelector('canvas'); return { k: p.dataset.k, cv: !!cv && cv.width === 1520, at: b && b.dataset.at, bgm: DS.Audio.now(), dawn: !!p.querySelector('canvas.px') }; });
  A(f.ancEnd === 10 && f.wounds.length === 10, 'all ten founders are alive at the end of the battle, and every one of them is hurt');
  A(c.k === 'after' && c.cv && c.at === 'l' && c.bgm === '' && f.card === T.after[0] && /킹기태는 방패를 들던 팔을 잃었고/.test(f.card), 'before dawn, in silence: a picture of the ten who are left, and what they lost: 「' + f.card.replace(/\n/g, ' / ') + '」');
  let ac = await box('.prol-card p'), ap = await box('.prol-aft'); A(ac && ac.in && ap && apart(ac, ap), 'the card sits under the picture');
  await shot('after_1');
  await tapScreen(); await sleep(500); f = await info();
  A(f.card === T.after[1] && (await ev(() => document.querySelector('.prol-aft').dataset.at)) === 'r', '「' + f.card.replace(/\n/g, ' / ') + '」');
  await sleep(2800); await shot('after_2');
  await tapScreen(); await sleep(500); f = await info();
  A(f.card === T.after[2] && /^열 사람은 모두 살아서/.test(f.card) && /성한 몸으로 돌아간 사람은 없었다\.$/.test(f.card), '「' + f.card.replace(/\n/g, ' / ') + '」');
  A(!/불구|장애/.test(JSON.stringify(T)), 'the wounds are told plainly, without the words the owner ruled out');
  await sleep(400); await tapScreen();
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'dawn' && f.card; }, null, 8000, 'dawn');
  await sleep(1200);
  c = await ev(() => { const p = document.querySelector('.prol-pic'), cv = p.querySelector('canvas'); return { k: p.dataset.k, cv: !!cv && cv.width > 0, bgm: DS.Audio.now(), card: DS.prologueInfo().card }; });
  A(c.k === 'dawn' && c.cv && c.bgm === 'ending' && c.card === T.dawn[0], 'the sun comes up: 「' + c.card + '」');
  A(T.dawn.length === 1 && !/빚|밑동|장부|집세|계약|교대|갚/.test(JSON.stringify(T)), 'one sunrise card; no line about debts, ledgers or the tower\'s base anywhere in the prologue\'s text');
  await tapScreen();
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'peace' && f.card; }, null, 8000, 'peace');
  await sleep(1000);
  c = await ev(() => { const p = document.querySelector('.prol-pic'), s = p.querySelector('svg'); return { k: p.dataset.k, svg: !!s, text: s ? s.querySelectorAll('text').length : -1, card: DS.prologueInfo().card }; });
  A(c.k === 'town' && c.svg && c.text === 0 && c.card === T.peace[0] && /천막/.test(c.card) && /등잔/.test(c.card), '강가에서 시작하는 마을');
  for (let i=0;i<T.peace.length;i++) {
    if(i){await tapScreen();await sleep(400);}
    f=await info();
    const age=await ev(()=>document.querySelector('.prol-years').dataset.age);
    A(f.card===T.peace[i] && +age===i,'풍경과 대사 '+age+' '+f.card.replace(/\n/g,' / '));
    await sleep(1450);await shot('peace'+age);
  }
  A(T.peace.length===4 && /전투민족의 마을/.test(T.peace[1]) && /전민/.test(T.peace[1]) && /고리/.test(T.peace[2]) && /유리/.test(T.peace[2]) && /이천 년 뒤, 대전 전민동/.test(T.peace[3]) && /한빛탑/.test(T.peace[3]) && /전투민족/.test(T.place),'같은 고리가 남은 전민동');
  await tapScreen();
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'last'; }, null, 8000, 'the hand-over card');
  await sleep(400); f = await info();
  A(f.card === T.last, 'the last card hands over: 「' + f.card + '」');
  const all = f.caps.concat(f.cards).join('\n') + '\n' + (await ev(() => document.querySelector('.prol').innerText));
  A(!/김철수/.test(all) && !/삼백/.test(all) && all.split(TAG).length > 5, '김철수 and 삼백 년 appear nowhere; ' + TAG + ' appears ' + (all.split(TAG).length - 1) + ' times');
  A(f.dog === 0 && !f.capped && !f.err, 'the watchdog never had to step in');
  const bad = await L.badText(page, '.prol'); A(!bad.length, 'no broken text in the prologue ' + JSON.stringify(bad));
  await shot('handover');
  await tapScreen();
  await page.waitForSelector('#goNew', { timeout: 8000 }); await sleep(400);
  c = await ev((KEY) => ({ on: DS.prologueOn(), seen: localStorage.getItem(KEY), form: !!document.querySelector('.ngov #goNew'), bgm: DS.Audio.now(), save: !!DS.G.save, gh: document.querySelector('#ghName').value, ask: !!document.querySelector('.ngask, .result') }), KEY);
  A(!c.on && c.form && c.seen === '1' && c.bgm === 'title' && !c.save && !c.ask, 'the last card hands over straight to the class form; the device remembers, the title tune is back');
  A(c.gh === NM, 'the form\'s alliance name already holds the typed name (' + c.gh + ')');
  A(!(await ev(() => !!document.querySelector('#ngPro'))), 'the form no longer has a replay button (every new game starts with the prologue)');
  // ⑧ 병과 → 맹주가 뽑힌다 → 이야기. 새 저장에 founder
  await page.click('[data-c="cav"]'); await ev(() => { DS.wiStartForce = 'lubu'; });
  await page.click('#goNew'); await sleep(500);
  c = await ev(() => ({ draw: !!document.querySelector('.sdraw'), name: DS.G.save && DS.G.save.name, founder: DS.G.save.founder, ally: DS.G.save.ally, between: document.querySelectorAll('.ov:not(.ghost)').length, disk: (DS.ui.load() || {}).founder, fixed: (DS.fixSave(JSON.parse(JSON.stringify(DS.G.save))) || {}).founder, junk: (function () { const s = JSON.parse(JSON.stringify(DS.G.save)); s.founder = 42; return (DS.fixSave(s) || {}).founder; })() }));
  A(c.draw && c.name === '여포' && c.between === 1, 'class → the lord is drawn (여포) with nothing in between');
  A(c.founder === NM && c.ally === NM && c.disk === NM && c.fixed === NM && c.junk === undefined, 'the new save keeps founder = ' + c.founder + ' and the alliance is ' + c.ally + '; it survives save, load and DS.fixSave (a non-text value is dropped)');
  await ev(() => { DS.wiStartForce = null; DS.startDrawEnd(); }); await sleep(700);
  c = await ev(() => ({ story: !!document.querySelector('.ov.story'), game: !document.querySelector('#s-game').hidden }));
  A(c.story && c.game, 'and the opening story starts in town');

  // ⑨ 이 기기에 하던 판이 있다: 맨 앞에서 먼저 묻는다. 그만두면 아무 일도 없다. 받아들이면 이름 칸 → 서막 → 창, 「출발」에서는 다시 묻지 않는다
  await ev(() => { DS.G.quiet = true; }); await L.skipStory(page); await ev(() => DS.ui.persist()); await sleep(300);
  await page.reload(); await page.waitForSelector('#btnNew'); await ev(() => { DS.prologueForce = true; DS.PROLOGUE.kingAt = 2.5; });
  const disk = () => ev(() => { const s = DS.ui.load() || {}; return { founder: s.founder, name: s.name, ally: s.ally }; });
  const d0 = await disk();
  A((await ev(() => !!document.querySelector('#btnCont'))) && d0.founder === NM && d0.name === '여포' && (await ev(() => DS.prologueSeen())), 'a game in progress is on this device (' + d0.name + ' of ' + d0.founder + '), and the prologue has been seen to the end once');
  await page.click('#btnNew'); await sleep(450);
  c = await ev(() => { const q = document.querySelector('.ngask'), y = q && q.querySelector('#ngYes'); return { ask: !!q, h: q ? q.querySelector('h2').innerText : '', p: q ? q.querySelector('p').innerText : '', yes: y ? y.innerText.trim() : '', red: !!y && y.classList.contains('red'), no: q ? q.querySelector('[data-close]').innerText.trim() : '', on: DS.prologueOn(), name: !!document.querySelector('.prol-name'), form: !!document.querySelector('#goNew') }; });
  A(c.ask && c.h === '새로 시작할까?' && /지금 하던 판이 지워진다/.test(c.p) && c.yes === '지우고 새로 시작' && c.red && c.no === '그만두기' && !c.on && !c.name && !c.form, 'with a save, 「새로 시작」 asks first: 「' + c.h + '」 (' + c.yes + ' / ' + c.no + '), before the name step, the prologue and the form');
  await page.click('.ngask [data-close]'); await sleep(450);
  c = await ev(() => ({ ask: !!document.querySelector('.ngask'), on: DS.prologueOn(), form: !!document.querySelector('#goNew'), title: !document.querySelector('#s-title').hidden, cont: !!document.querySelector('#btnCont'), ovs: document.querySelectorAll('.ov:not(.ghost)').length }));
  let d1 = await disk();
  A(!c.ask && !c.on && !c.form && c.title && c.cont && c.ovs === 0 && d1.founder === NM && d1.name === '여포', 'declining does nothing: the title stays and the save is untouched');
  await page.click('#btnNew'); await page.waitForSelector('#ngYes', { timeout: 5000 }); await sleep(250); await page.click('#ngYes');
  await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await sleep(250);
  A(!(await ev(() => !!document.querySelector('#goNew'))) && !(await box('.prol-skip')), 'accepting leads to the name step (no skip button shown on it)');
  await page.fill('.prol-nin', '미르'); await page.click('.prol-ngo'); await sleep(400);
  f = await info();
  const sk = await box('.prol-skip');
  d1 = await disk();
  A(f && f.replay && f.ph === 'card' && f.card === T.intro[0] && f.hero === '[미르]' && f.skip && sk && sk.in && sk.h >= 44, 'then the prologue, and on this second viewing there is a 「건너뛰기」 button (' + Math.round(sk.w) + '×' + Math.round(sk.h) + '); hero ' + f.hero);
  A(d1.founder === NM && d1.name === '여포', 'the old save is still there while the prologue plays');
  await cards3();
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 25000, 'shove on the second viewing');
  await page.click('.prol-act'); await sleep(400); await page.click('.prol-act'); await sleep(250);
  f = await info(); A(f.syl.length === 2 && f.tag === '[미르]' && apart(await box('.prol-syl b'), sk), 'two syllables in (' + f.syl.join('') + '), the tag over the hero reads ' + f.tag);
  await page.click('.prol-skip'); await sleep(500);
  c = await ev(() => ({ on: DS.prologueOn(), name: document.querySelector('#ghName').value, forms: document.querySelectorAll('.ov.ngov:not(.ghost)').length, bgm: DS.Audio.now(), ask: !!document.querySelector('.ngask') }));
  A(!c.on && c.name === '미르' && c.forms === 1 && c.bgm === 'title' && !c.ask, 'skip in the middle of A goes to the class form with the typed name');
  await page.click('.ngov [data-close]'); await sleep(400);
  await page.click('#btnNew'); await page.waitForSelector('#ngYes', { timeout: 5000 }); await sleep(250); await page.click('#ngYes');
  await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await page.fill('.prol-nin', '미르'); await page.click('.prol-ngo'); await sleep(300); await cards3();
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 25000, 'shove again');
  for (let i = 0; i < 7; i++) { await page.click('.prol-act'); await sleep(300); }
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'ring'; }, null, 25000, 'ring on the second viewing');
  f = await info(); A(f.syl.length === 7 && f.prompts[f.prompts.length - 2].how === 'tap' && f.caps.indexOf('앗민: …닫는다. [미르], 잊지 않겠다.') > 0, 'closing the form and pressing 「새로 시작」 asks and plays again: seven taps, seven syllables; 앗민 calls the hero by the typed name');
  await mash(9, 1100);
  f = await info(); A(f.seal.ring > 0.2 && f.seal.ring < 0.7 && !f.seal.lock, 'the ring is part-way down (' + Math.round(f.seal.ring * 100) + '%)');
  await page.click('.prol-skip'); await sleep(500);
  c = await ev(() => ({ on: DS.prologueOn(), name: document.querySelector('#ghName').value, forms: document.querySelectorAll('.ov.ngov:not(.ghost)').length, cv: document.querySelectorAll('.ov.prolog:not(.ghost)').length, lock: /하던 판이 있습니다/.test(document.querySelector('.ngov').innerText) }));
  d1 = await disk();
  A(!c.on && c.name === '미르' && c.forms === 1 && c.cv === 0 && c.lock && d1.founder === NM && d1.name === '여포', 'skip in the middle of B goes to the form too; the form still says the old game will be erased, and it is still on disk');
  await page.click('[data-c="mag"]'); await ev(() => { DS.wiStartForce = 'lubu'; });
  await page.click('#goNew'); await sleep(600);
  c = await ev(() => ({ ask: !!document.querySelector('.ngask'), draw: !!document.querySelector('.sdraw'), founder: DS.G.save && DS.G.save.founder, ally: DS.G.save && DS.G.save.ally, start: DS.G.save && DS.G.save.cls }));
  d1 = await disk();
  A(!c.ask && c.draw && c.founder === '미르' && c.ally === '미르' && d1.founder === '미르' && d1.ally === '미르', '「출발」 starts without asking again and replaces the save (founder and alliance are now 미르)');
  await ev(() => { DS.wiStartForce = null; DS.startDrawEnd(); }); await sleep(600);

  }
  if (PART.indexOf('b') >= 0) {
  // ⑩ 한 번 본 기기 · 하던 판 없음: 묻지 않고 이름 칸부터. 건너뛰기가 있다 (Esc 로도)
  await fresh({ seen: true });
  await page.click('#btnNew'); await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await sleep(250);
  A(!(await ev(() => !!document.querySelector('.ngask'))) && !(await ev(() => !!document.querySelector('#goNew'))), 'a device that has seen it still starts every new game with the prologue; with no save it does not ask');
  await page.fill('.prol-nin', NM); await page.click('.prol-ngo'); await sleep(400);
  f = await info(); A(f.replay && f.skip && !!(await box('.prol-skip')), 'and it has the skip button');
  await page.keyboard.press('Escape'); await sleep(500);
  c = await ev(() => ({ on: DS.prologueOn(), form: !!document.querySelector('#goNew'), name: document.querySelector('#ghName') && document.querySelector('#ghName').value }));
  A(!c.on && c.form && c.name === NM, 'Esc skips too, straight to the class form with the name');
  await ev(() => { DS.wiStartForce = 'lubu'; }); await page.click('#goNew'); await sleep(500);
  A(await ev(() => !!DS.G.save && DS.G.save.founder === '찡규민' && !document.querySelector('.ngask')), 'and the game starts with founder ' + NM);
  await ev(() => { DS.wiStartForce = null; DS.startDrawEnd(); DS.G.quiet = true; }); await sleep(500);
  // 이름 칸을 거치지 않은 판(서막을 틀지 않는 길)에는 founder 가 없다. 하던 판이 있으면 예전처럼 「출발」에서 묻는다
  await L.skipStory(page); await ev(() => DS.ui.persist()); await sleep(300);
  await page.reload(); await page.waitForSelector('#btnNew'); await ev(() => { DS.prologueOff = true; });
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(300);
  A(!(await ev(() => !!document.querySelector('.ngask'))) && !(await ev(() => DS.prologueOn())), 'with DS.prologueOff (L.newGame, old tests) the form comes first, exactly as before');
  await page.fill('#ghName', '달마루'); await page.click('#goNew'); await sleep(400);
  A(await ev(() => !!document.querySelector('.ngask #ngYes') && !document.querySelector('.sdraw')), 'and the confirmation comes at 「출발」, with #ngYes');
  await ev(() => { DS.wiStartForce = 'lubu'; }); await page.click('#ngYes'); await sleep(600);
  A(await ev(() => !!DS.G.save && DS.G.save.founder === undefined && DS.G.save.ally === '달마루' && !!document.querySelector('.sdraw')), 'a game started without the name step has no founder (the alliance is 달마루)');
  await ev(() => { DS.wiStartForce = null; DS.startDrawEnd(); DS.prologueOff = false; }); await sleep(500);

  // ⑪ 짧게 보기: 누를 곳은 치기 세 번 하나. 그것도 누를 때까지 기다린다
  await fresh({ cine: 'short' });
  await begin(NM);
  f = await info(); A(f.mode === 'short' && f.card === T.introShort[0] && !f.skip, '「사건 연출」 짧게: 「' + f.card + '」');
  await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 45000, 'short shove prompt');
  f = await info(); A(f.caps[0] === T.place && f.caps[1] === TAG + ': ' + T.rallyShort[0] && f.caps[2] === TAG + ': ' + T.rallyShort[1] && f.caps[3] === T.duskName + ': ' + T.duskShort[0] && f.caps[4] === T.come && f.caps[5] === TAG + ': ' + T.go && f.beams.some(b => b.sweep && b.rear >= 10) && f.rear === 0 && T.rallyShort.length === 2 && f.arc.slice(0, 4).join(',') === 'rally,start,go,hold', 'the short version has a two-line speech and the same start, all by itself: ' + f.caps.slice(0, 6).join(' | ') + '; the king sweeps the rear here too');
  await sleep(6000);
  f = await info(); A(f.prompts.length === 1 && f.prompt && f.prompt.wait && f.syl.length === 0 && f.dog === 0, 'the short version has one prompt only, and it waits too (6s untouched)');
  for (let i = 0; i < 3; i++) { await page.click('.prol-act'); await sleep(330); }
  await until(() => DS.prologueInfo().seal.lock, null, 30000, 'short seal');
  f = await info();
  A(f.syl.join('|') === '내 대|에서|끝낸다' && f.prompts.length === 1 && f.prompts[0].how === 'tap' && f.king.gone && !f.kim && f.tower && f.seal.ring === 1, 'three presses, three combined blows (' + f.syl.join(' / ') + '); the seal then plays as a two-second scene with no prompt');
  await until(() => { const f = DS.prologueInfo(); return !f || f.ph !== 'battle'; }, null, 15000, 'short battle ends');
  await page.waitForSelector('#goNew', { timeout: 30000 });
  A((await ev(() => document.querySelector('#ghName').value)) === NM, 'and it reaches the form');
  await ev(() => { DS.G.save = null; });

  // ⑫ 「사건 연출」 끔: 틀지 않는다 (이름 칸도 없다)
  await fresh({ cine: 'off' });
  await page.click('#btnNew'); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(200);
  A(!(await ev(() => DS.prologueOn())) && !(await ev(() => DS.prologueSeen())), '「사건 연출」 끔 skips it entirely');
  await ev(() => { DS.G.save = null; });

  // ⑬ 안에서 오류가 나도 새 판은 시작된다 (건너뛰기가 없으니 더 중요하다)
  for (const where of ['start', 'build', 'battle0', 'battle', 'seal']) {
    await fresh(where === 'seal' ? { fail: where, cine: 'short', P: { kingAtShort: 1.5 } } : { fail: where });
    await begin(NM);
    if (where !== 'start') for (let i = 0; i < 3 && !(await ev(() => !!document.querySelector('#goNew'))); i++) { await sleep(380); if (await ev(() => DS.prologueOn())) await tapScreen(); }
    if (where === 'seal') { await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 30000, 'shove before the injected failure'); for (let i = 0; i < 3; i++) { await page.click('.prol-act'); await sleep(330); } }
    await page.waitForSelector('#goNew', { timeout: 30000 }); await sleep(250);
    c = await ev(() => ({ on: DS.prologueOn(), forms: document.querySelectorAll('.ov.ngov:not(.ghost)').length, prol: document.querySelectorAll('.ov.prolog:not(.ghost)').length, gh: document.querySelector('#ghName').value }));
    A(!c.on && c.forms === 1 && c.prol === 0 && c.gh === NM && !(await ev(() => DS.prologueSeen())), 'an exception at 「' + where + '」 still reaches the class form, with the typed name (and it does not count as seen)');
    await ev(() => { DS.G.save = null; });
  }

  // ⑭ 지킴이: 저절로 가야 할 대목이 멈춰 서면 넘긴다. 손을 기다리는 동안은 세지 않는다. 다 합친 시간을 넘으면 끝낸다
  await fresh({ cine: 'short', stall: 'card', P: { dog: 1500, dogBt: 3, kingAtShort: 1.5, cap: 22000, rally: false } });      // 싸움 앞의 말은 끈다 (시간 끝을 예전 숫자로 재려고 · 말이 멈춰 선 경우는 바로 아래에서 본다)
  await begin(NM); await sleep(600);
  f = await info(); A(f.card === T.introShort[0] && f.dog === 0, 'with the cards\' own timers switched off, the first card stays');
  await until(() => { const f = DS.prologueInfo(); return f && f.cards.length >= 2; }, null, 6000, 'watchdog advances a stalled card');
  f = await info(); A(f.dog >= 1, 'the watchdog moves the stalled card on (after ' + (await ev(() => DS.PROLOGUE.dog)) + 'ms here, 12s in the game)');
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.prompt && f.prompt.k === 'shove'; }, null, 20000, 'on to the battle and the shove prompt');
  const w0 = await info();
  await sleep(6000);
  f = await info();
  A(f.prompt && f.syl.length === 0 && f.dog === w0.dog && f.run === w0.run && !f.capped && w0.run < 22000, 'while the prompt waits (6s, four watchdog periods) the watchdog does not fire and the hard cap does not count (' + f.run + 'ms so far)');
  for (let i = 0; i < 3; i++) { await page.click('.prol-act'); await sleep(330); }
  const tc = Date.now();
  await page.waitForSelector('#goNew', { timeout: 30000 });
  A(Date.now() - tc > 2500 && Date.now() - tc < 13000 && (await ev(() => document.querySelector('#ghName').value)) === NM, 'once the non-waiting time passes the hard cap (22s here, 300s in the game) it finishes and opens the form (' + ((Date.now() - tc) / 1000).toFixed(1) + 's after the last press)');
  await ev(() => { DS.prologueStall = null; DS.G.save = null; });
  // ⑭-2 싸움 앞의 말이 멈춰 서도 지킴이가 한 줄씩 넘겨 싸움을 연다
  await fresh({ cine: 'short', stall: 'card', P: { dog: 1200, rally: true } });
  await begin(NM);
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'rally' && f.caps.length >= 2; }, null, 12000, 'watchdog walks a stalled speech');
  f = await info(); A(f.dog >= 3 && f.enemy === 0, 'with the timers off the watchdog moves the cards and the speech on, one line at a time (' + f.dog + ' so far)');
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.arc.indexOf('hold') > 0; }, null, 12000, 'and opens the battle');
  f = await info(); A(f.enemy >= 10 && !f.err && !f.capped, 'and then opens the battle (' + f.enemy + ' of the dusk)');
  await ev(() => DS.prologueSkip()); await page.waitForSelector('#goNew', { timeout: 5000 });
  await ev(() => { DS.prologueStall = null; DS.PROLOGUE.dog = 12000; DS.G.save = null; });

  }
  if (PART.indexOf('c') >= 0) {
  // ⑮ 움직임 줄이기: 글과 멈춘 그림, 누를 곳은 하나
  await fresh({ calm: true });
  A(await ev(() => DS.PROLOGUE.dog === 12000 && DS.PROLOGUE.dogBt === 14 && DS.PROLOGUE.cap === 300000 && DS.PROLOGUE.hintAt === 5000), 'the game\'s own numbers: watchdog 12s, hard cap 300s, hint after 5s');
  await begin(NM);
  f = await info(); A(f.calm && f.card === T.intro[0], 'reduce motion: cards');
  for (let i = 0; i < 3; i++) { await sleep(380); await tapScreen(); }
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'rally' && f.caps.length >= 1; }, null, 15000, 'still rally');
  await sleep(380); await tapScreen(); await sleep(300);
  f = await info();
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), a = cv.toDataURL().length; return new Promise(r => setTimeout(() => r({ same: cv.toDataURL().length === a, quake: cv.classList.contains('quake') }), 600)); });
  A(f.frames === 0 && f.enemy === 0 && f.kimY === 13 && f.caps[0] === T.place && f.cap.indexOf(T.rally[0]) >= 0 && c.same && !c.quake, 'reduce motion: the speech is told over one still picture of the line (' + TAG + ' in front, no dusk yet)');
  await shot('calm_rally');
  await rallyOn();
  await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'battle' && f.caps.length >= 1; }, null, 15000, 'still battle');
  await sleep(300); f = await info();
  c = await ev(() => ({ go: !document.querySelector('.prol-go').hidden, anim: getComputedStyle(document.querySelector('.prol-go')).animationName, flash: document.querySelector('.prol-flash').classList.contains('on'), vib: window.__vib.length }));
  A(f.go && c.go && c.anim === 'none' && !c.flash && c.vib === 0 && f.buzz === 0 && f.cap === T.come && f.caps.indexOf(TAG + ': ' + T.go) === 9 && f.caps[7] === T.duskName + ': ' + T.dusk.join(' ') && f.kimY === 17, 'the 「' + T.go + '」 band stands still over the first picture of the battle: no flash, no buzz');
  await shot('calm_go');
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), a = cv.toDataURL().length; return new Promise(r => setTimeout(() => r({ same: cv.toDataURL().length === a, anim: getComputedStyle(document.querySelector('.prol-cap')).animationName }), 600)); });
  A(f.frames === 0 && f.enemy >= 20 && f.peak >= 60 && c.same && c.anim === 'none', 'the battle is one still picture (' + f.ally + ' against ' + f.enemy + '), nothing moves');
  let kb = await knob(), kk = Object.keys(kb).filter(k => k !== 'fly');
  A(f.woundArt.length === 0 && f.lord === 'warlord_mundong' && kk.length >= 4 && kk.every(k => kb[k] < 7), 'nobody is hurt yet: switching the wound drawings off and on changes no founder in the still (' + kk.map(k => k + ' ' + kb[k].toFixed(1)).join(', ') + ')');
  await sleep(380); await tapScreen(); await sleep(300);
  f = await info(); A(!f.go && f.cap.indexOf(T.inf) >= 0, 'the band goes away with the next line');
  await sleep(380); await tapScreen(); await sleep(500);
  f = await info(); A(f.arc.indexOf('flood') > 0 && f.enemy >= 50 && f.cap.indexOf(T.cav) >= 0 && f.frames === 0, 'a still of the flood, seen from far (' + f.enemy + ' of the dusk)');
  await tapScreen(); await sleep(500);
  f = await info();
  c = await ev(() => { const cv = document.querySelector('.prol-cv'), a = cv.toDataURL().length; return new Promise(r => setTimeout(() => r({ same: cv.toDataURL().length === a, flash: document.querySelector('.prol-flash').classList.contains('on'), quake: cv.classList.contains('quake') }), 600)); });
  A(f.fx.charge && f.fx.dim === 1 && f.cap === T.glow && c.same && !c.flash && !c.quake, 'a still of the charge: dark screen, the warning lane, 「' + T.glow + '」 (nothing blinks)');
  await shot('calm_charge');
  await tapScreen(); await sleep(500);
  f = await info(); c = await ev(() => ({ flash: document.querySelector('.prol-flash').classList.contains('on'), quake: document.querySelector('.prol-cv').classList.contains('quake') }));
  A(f.beams.length === 1 && f.beams[0].sol >= 8 && f.lane === 0 && f.cap === T.beamStill && !f.fx.beam && f.slowN === 0 && !c.flash && !c.quake && f.anc === 10 && f.wounds.length === 4, 'a still of the field after the beam: ' + f.beams[0].sol + ' soldiers gone, the lane empty, 「' + T.beamStill + '」 (no flash, no shake, no slow motion)');
  await shot('calm_gap');
  kb = await knob(); kk = Object.keys(kb).filter(k => f.wounds.indexOf(k) >= 0);
  A(f.woundArt.length === 4 && f.wounds.every(k => f.woundArt.indexOf(k) >= 0) && kk.length >= 2 && kk.every(k => kb[k] >= 9) && Object.keys(kb).filter(k => f.wounds.indexOf(k) < 0 && k !== 'fly').every(k => kb[k] < 7), 'reduce motion shows the same wounds in the still: the four are drawn wounded, and their pixels differ from the old drawing (' + Object.keys(kb).map(k => k + ' ' + kb[k].toFixed(1)).join(', ') + ')');
  await tapScreen(); await sleep(450); f = await info(); A(f.cap.indexOf(T.infHurt) >= 0 && f.camZ >= 1.6, 'a close still of 킹기태: 「' + T.infHurt + '」');
  A(f.face === f.woundSpr.inf[1], 'with his wounded face in the speech box (' + f.face + ')');
  await tapScreen(); await sleep(450); f = await info(); A(f.cap.indexOf(T.king) >= 0 && f.fx.aura >= 1 && !f.king.gone, 'a still of the king in his dark flame');
  await tapScreen(); await sleep(450); f = await info(); A(f.cap === T.sweepStill && f.rear === 0 && f.beams[1].sweep && f.beams[1].rear >= 150 && f.bodies >= 200 && f.frames === 0, 'a still of the rear after his beam: ' + f.beams[1].rear + ' fell, nobody stands there: 「' + T.sweepStill + '」');
  await shot('calm_sweep');
  await tapScreen(); await sleep(450); f = await info(); A(f.cap.indexOf(T.rearGone) >= 0, '황대웅: 「' + T.rearGone + '」'); await tapScreen();
  await until(() => { const f = DS.prologueInfo(); return f && f.prompt; }, null, 8000, 'calm prompt');
  f = await info();
  A(f.prompt.k === 'shove' && !f.prompt.tug && !f.prompt.multi && f.king && !f.king.gone && f.kimY === f.king.y + 4 && f.caps[f.caps.length - 1] === TAG + ': ' + T.kimGo && f.syl.length === 0 && f.wounds.length === 10 && f.anc === 10, 'a still of the king and ' + TAG + ' face to face, and one plain tap: 「' + T.shove + '」');
  await shot('calm_king');
  kb = await knob(); kk = Object.keys(kb);
  A(f.woundArt.length === 10 && f.lord === 'warlord_mundong' && f.face === 'warlord_mundong' && kk.length >= 3 && kk.every(k => kb[k] >= 9), 'in this still all ten are drawn wounded (' + kk.length + ' of them in view: ' + kk.map(k => k + ' ' + kb[k].toFixed(1)).join(', ') + ')');
  await sleep(5600); f = await info(); A(f.prompt && f.prompt.wait && f.syl.length === 0 && !f.king.gone, 'it waits here too (5.6s untouched)');
  await page.keyboard.press('Enter'); await sleep(400);
  f = await info();
  c = await ev(() => ({ row: (document.querySelector('.prol-syl b.row') || {}).textContent, anim: document.querySelector('.prol-syl b') ? getComputedStyle(document.querySelector('.prol-syl b')).animationName : '', flash: document.querySelector('.prol-flash').classList.contains('on'), quake: document.querySelector('.prol-cv').classList.contains('quake') }));
  A(f.syl.join('') === '내대에서끝낸다' && f.king.gone && !f.kim && c.row === T.shout + '!' && c.anim === 'none' && !c.flash && !c.quake && f.prompts.length === 1, 'Enter shows the whole line 「' + c.row + '」 with no flash and no shake; the king and ' + TAG + ' are gone from the picture');
  for (let i = 0; i < 4; i++) { await sleep(380); await tapScreen(); }
  await until(() => DS.prologueInfo().tower, null, 12000, 'calm seal');
  await sleep(300); f = await info(); const ink2 = await towerInk();
  A(f.seal.lock && f.gate === 1 && f.enemy === 0 && f.anc === 10 && f.prompts.length === 1 && ink2 > 800 && f.caps[f.caps.length - 1] === '정규창: ' + T.mon && f.frames === 0, 'then a still of the finished tower (' + ink2 + ' lit samples) with the seal caption, and no second prompt');
  await shot('calm_tower');
  await ev(() => DS.prologueSkip()); await page.waitForSelector('#goNew', { timeout: 5000 });
  await ev(() => { DS.gfxOpt = {}; });

  // ⑯ 좁은 화면 · 눕힌 화면: 글과 단추가 화면 안에 있다
  for (const vp of [[320, 640], [844, 390]]) {
    VW = vp[0]; VH = vp[1];
    await page.setViewportSize({ width: VW, height: VH });
    await fresh({ P: { kingAt: 27 } });
    await page.click('#btnNew'); await page.waitForSelector('.prol-name:not([hidden])', { timeout: 5000 }); await sleep(300);
    const n1 = await box('.prol-nin'), n2 = await box('.prol-ngo'), n3 = await box('.prol-nh'), n4 = await box('.prol-nt'), n5 = await box('.prol-nq');
    A(n1.in && n2.in && n3.in && n4.in && n5.in && n1.h >= 44 && n2.h >= 44 && apart(n1, n2) && apart(n2, n4) && apart(n2, n5) && apart(n4, n5) && apart(n3, n1) && (await ev(() => document.documentElement.scrollWidth <= innerWidth)), vp.join('×') + ': the name step fits');
    await shot('name_' + vp.join('x'));
    await page.fill('.prol-nin', NM); await page.click('.prol-ngo'); await sleep(500);
    let cd = await box('.prol-card p'); A(cd && cd.in, vp.join('×') + ': the card text fits');
    await sleep(200); await tapScreen(); await sleep(400);
    cd = await box('.prol-card p'); A(cd && cd.in, vp.join('×') + ': a two-line card fits (' + Math.round(cd.w) + ' wide)');
    for (let i = 0; i < 2; i++) { await sleep(380); await tapScreen(); }
    await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'rally' && f.caps.length >= 2; }, null, 15000, 'speech at ' + vp.join('×')); await sleep(300);
    let r0c = await box('.prol-cap'); A(r0c && r0c.in && (await ev(() => document.documentElement.scrollWidth <= innerWidth)), vp.join('×') + ': the speech caption fits');
    await shot('fit_rally_' + vp.join('x'));
    await rallyOn();
    await until(() => DS.prologueInfo().go, null, 30000, 'band at ' + vp.join('×')); await sleep(380);
    const gb2 = await box('.prol-go b'), sk2 = await box('.prol-skip'); A(gb2 && gb2.in && gb2.h >= 40 && apart(gb2, sk2) && (await ev(() => document.documentElement.scrollWidth <= innerWidth)), vp.join('×') + ': the 「' + T.go + '」 band fits (' + Math.round(gb2.w) + '×' + Math.round(gb2.h) + ')');
    await shot('fit_go_' + vp.join('x'));
    await until(() => DS.prologueInfo().fx.charge, null, 30000, 'charge at ' + vp.join('×')); await sleep(1500);
    c = await ev(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, cw: document.querySelector('.prol-cv').clientWidth, ch: document.querySelector('.prol-cv').clientHeight, dim: DS.prologueInfo().fx.dim }));
    A(c.sw <= c.w && c.cw === VW && c.ch === VH && c.dim > 0.6, vp.join('×') + ': the beam charge fills the screen and nothing overflows');
    await shot('fit_charge_' + vp.join('x'));
    await until((t) => DS.prologueInfo().cap.indexOf(t) >= 0, T.infHurt, 15000, 'close-up line at ' + vp.join('×')); await sleep(300);
    let c0 = await box('.prol-cap'); A(c0 && c0.in && (await ev(() => DS.prologueInfo().beams.length)) === 1, vp.join('×') + ': after the beam, the close-up caption fits');
    await shot('fit_closeup_' + vp.join('x'));
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'shove'; }, null, 40000, 'shove at ' + vp.join('×'));
    await sleep(200);
    for (let i = 0; i < 3; i++) { await page.click('.prol-act'); await sleep(330); }
    await page.click('.prol-act'); await sleep(140);
    let a3 = await box('.prol-act'), c3 = await box('.prol-cap'), h3 = await box('.prol-hint'), g3 = await box('.prol-syl b');
    c = await ev(() => ({ sw: document.documentElement.scrollWidth, w: innerWidth, cw: document.querySelector('.prol-cv').clientWidth, ch: document.querySelector('.prol-cv').clientHeight, glyph: DS.prologueInfo().glyph }));
    A(a3.in && a3.h >= 44 && a3.w >= 44 && c3.in && h3.in && g3 && g3.in && c.glyph === '서' && apart(a3, c3) && apart(h3, c3) && apart(g3, a3) && apart(g3, c3) && c.sw <= c.w && c.cw === VW && c.ch === VH, vp.join('×') + ': the glyph (' + Math.round(g3.h) + 'px), caption, hint and the ' + Math.round(a3.w) + '×' + Math.round(a3.h) + ' button are inside the screen and do not overlap');
    await shot('fit_shove_' + vp.join('x'));
    for (let i = 0; i < 3; i++) { await sleep(330); await page.click('.prol-act'); }
    await until(() => { const p = DS.prologueInfo().prompt; return p && p.k === 'ring'; }, null, 40000, 'ring at ' + vp.join('×'));
    await sleep(200);
    a3 = await box('.prol-act'); h3 = await box('.prol-hint');
    A(a3.in && a3.h >= 44 && h3.in && apart(a3, h3), vp.join('×') + ': the tug button and its hint fit');
    await mash(7, 1200); await sleep(1150);
    h3 = await box('.prol-hint'); c = await hintNow(); A(c.slip && c.hint === T.ringSlip && h3.in && apart(a3, h3), vp.join('×') + ': the red 「' + c.hint + '」 hint fits too');
    await mash(10, 20000);
    await until(() => DS.prologueInfo().seal.lock, null, 9000, 'lock at ' + vp.join('×'));
    await sleep(1300);
    const ink3 = await towerInk(); f = await info();
    A(ink3 > 500 && f.prompts[f.prompts.length - 1].how === 'tug', vp.join('×') + ': pulled to the end, the tower stands on screen (' + ink3 + ' lit samples)');
    await shot('fit_tower_' + vp.join('x'));
    await until(() => /잠갔/.test(DS.prologueInfo().cap), null, 6000, 'seal caption at ' + vp.join('×'));
    c3 = await box('.prol-cap'); A(c3 && c3.in, vp.join('×') + ': the seal caption fits');
    await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'shut' && f.card; }, null, 15000, 'shut card at ' + vp.join('×')); await sleep(400); await tapScreen();
    await until(() => { const f = DS.prologueInfo(); return f && f.ph === 'after' && f.card; }, null, 8000, 'aftermath at ' + vp.join('×')); await sleep(900);
    const k1 = await box('.prol-card p'), k2 = await box('.prol-aft');
    A(k1 && k1.in && k2 && k2.in && apart(k1, k2) && (await ev(() => document.documentElement.scrollWidth <= innerWidth)), vp.join('×') + ': the aftermath picture and its longest card fit, one under the other');
    await shot('fit_after_' + vp.join('x'));
    await ev(() => DS.prologueSkip()); await page.waitForSelector('#goNew', { timeout: 5000 }); await sleep(300);
    const g2 = await box('#goNew');
    A(g2 && g2.in, vp.join('×') + ': 「출발」 is on the form');
  }
  await page.setViewportSize({ width: 390, height: 844 });
  }
  console.log('PASS t_prologue');
};
