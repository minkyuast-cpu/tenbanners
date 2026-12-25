// 첫 용사의 이름 (src/founder.js): 새로 시작할 때 적은 이름(save.founder)이 있으면 화면의 「김철수」가 [그 이름]으로 보인다
//   W=390 H=844 PAGE=../dist/test.html OUT=<폴더> node tools/shot.js tools/t_founder.js
// ① DS.founderText: 조사마다, 받침 있는 이름(찡규민) · 받침 없는 이름(미르) · ㄹ 받침(한별) · 로마자(Mina). 두 번 바꿔도 같다. 이름이 없으면 그대로
// ② 훑기: 서른 화의 도입과 맺음(저장 여러 가지), 엔딩, 막간, 다음 세대의 장, 마지막 싸움의 글, 줄거리, 마을 사람, 장비 이름과 내력. 이름이 없으면 예전과 한 글자도 다르지 않다
// ③ 화면: 32화의 이야기 창(화자, 관계 표시, 초상, 타자), 도움말, 장비 창, 마지막 싸움의 띠와 싸움터 글자
// ④ 지켜보기: #app 에 끼운 글이 바뀐다. 이름이 없으면 그대로 둔다. 공지사항의 옛 기록은 건드리지 않는다. 상관없는 글 2,000번 고치기에 드는 시간
const L = require('./lib.js');
module.exports = async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a), sleep = L.sleep;
  const A = (ok, msg) => { if (!ok) throw new Error('ASSERT ' + msg); console.log('  ok ' + msg); };
  const K = '김철수', NAMES = ['찡규민', '미르', '한별', 'Mina'];
  await L.newGame(page, { cls: 'inf' });

  // ── ① 조사 ──
  // 소스에 나오는 꼴(가 · 의 · 는 · 를 · 다 · 보다 · 까지 · 닫는 부호 뒤의 라고)과 표에 넣어 둔 나머지 꼴
  const FORMS = [
    //  원문                          찡규민(받침)                    미르(받침 없음)              한별(ㄹ)                      Mina
    ['김철수가 왔다',                 '[찡규민]이 왔다',              '[미르]가 왔다',             '[한별]이 왔다',              '[Mina]가 왔다'],
    ['김철수는 남았다',               '[찡규민]은 남았다',            '[미르]는 남았다',           '[한별]은 남았다',            '[Mina]는 남았다'],
    ['김철수를 불렀다',               '[찡규민]을 불렀다',            '[미르]를 불렀다',           '[한별]을 불렀다',            '[Mina]를 불렀다'],
    ['김철수와 왕',                   '[찡규민]과 왕',                '[미르]와 왕',               '[한별]과 왕',                '[Mina]와 왕'],
    ['김철수로 정했다',               '[찡규민]으로 정했다',          '[미르]로 정했다',           '[한별]로 정했다',            '[Mina]로 정했다'],
    ['김철수다! 야, 치던 거',         '[찡규민]이다! 야, 치던 거',    '[미르]다! 야, 치던 거',     '[한별]이다! 야, 치던 거',    '[Mina]다! 야, 치던 거'],
    ['김철수라고 했다',               '[찡규민]이라고 했다',          '[미르]라고 했다',           '[한별]이라고 했다',          '[Mina]라고 했다'],
    ['김철수야, 나와라',              '[찡규민]아, 나와라',           '[미르]야, 나와라',          '[한별]아, 나와라',           '[Mina]야, 나와라'],
    ['김철수야말로',                  '[찡규민]이야말로',             '[미르]야말로',              '[한별]이야말로',             '[Mina]야말로'],
    ['김철수여.',                     '[찡규민]이여.',                '[미르]여.',                 '[한별]이여.',                '[Mina]여.'],
    ['김철수랑 같이',                 '[찡규민]이랑 같이',            '[미르]랑 같이',             '[한별]이랑 같이',            '[Mina]랑 같이'],
    ['김철수였다',                    '[찡규민]이었다',               '[미르]였다',                '[한별]이었다',               '[Mina]였다'],
    ['김철수의 깃발',                 '[찡규민]의 깃발',              '[미르]의 깃발',             '[한별]의 깃발',              '[Mina]의 깃발'],
    ['김철수도, 김철수에게, 김철수한테', '[찡규민]도, [찡규민]에게, [찡규민]한테', '[미르]도, [미르]에게, [미르]한테', '[한별]도, [한별]에게, [한별]한테', '[Mina]도, [Mina]에게, [Mina]한테'],
    ['김철수까지 김철수보다 김철수만', '[찡규민]까지 [찡규민]보다 [찡규민]만', '[미르]까지 [미르]보다 [미르]만', '[한별]까지 [한별]보다 [한별]만', '[Mina]까지 [Mina]보다 [Mina]만'],
    ['「집주인 김철수」라고 적혀',    '「집주인 [찡규민]」이라고 적혀', '「집주인 [미르]」라고 적혀', '「집주인 [한별]」이라고 적혀', '「집주인 [Mina]」라고 적혀'],
    ['(김철수)가, 김철수. 김철수 앞', '([찡규민])이, [찡규민]. [찡규민] 앞', '([미르])가, [미르]. [미르] 앞', '([한별])이, [한별]. [한별] 앞', '([Mina])가, [Mina]. [Mina] 앞'],
    ['최초의 용사 김철수',            '최초의 용사 [찡규민]',         '최초의 용사 [미르]',        '최초의 용사 [한별]',         '최초의 용사 [Mina]'],
    ['김철수다운 말, 김철수라인',     '[찡규민]다운 말, [찡규민]라인', '[미르]다운 말, [미르]라인', '[한별]다운 말, [한별]라인',  '[Mina]다운 말, [Mina]라인']      // 낱말이 이어지는 「다」와 「라」는 조사가 아니다
  ];
  let c = await ev(([forms, names, K]) => {
    const bad = [], s = { founder: '' };
    forms.forEach(row => names.forEach((n, i) => {
      s.founder = n; const got = DS.founderText(row[0], s);
      if (got !== row[i + 1]) bad.push(n + ': 「' + row[0] + '」 → 「' + got + '」 (바라는 것 「' + row[i + 1] + '」)');
      if (DS.founderText(got, s) !== got) bad.push('두 번 바꾸면 달라진다: ' + got);
    }));
    const plain = '문 안의 목소리가 울렸다.', none = {}, o = {};
    o.same = DS.founderText(plain, { founder: '찡규민' }) === plain && DS.founderText(forms[0][0], none) === forms[0][0] && DS.founderText(forms[0][0], { founder: '   ' }) === forms[0][0] && DS.founderText(forms[0][0], null) === forms[0][0];
    o.cur0 = DS.founderText(forms[0][0]);      // 지금 판의 저장에는 아직 이름이 없다
    o.of = [DS.founderOf({ founder: '  찡규민 ' }), DS.founderOf({ founder: '[미르]' }), DS.founderOf({}), DS.founderOf(null), DS.founderOf({ founder: 7 })];
    o.self = [DS.founderText('김철수가 김철수를', { founder: K }), DS.founderText('[김철수]가 [김철수]를', { founder: K }), DS.founderText('김철수는', { founder: '김철수짱' }), DS.founderText('[김철수짱]은', { founder: '김철수짱' })];
    o.digit = ['용사1', '용사2', '용사3', '용사7'].map(n => DS.founderText('김철수가 김철수로', { founder: n }));
    o.deep = JSON.stringify(DS.founderDeep({ a: ['김철수가', { t: '김철수는', n: 3 }], b: null }, { founder: '미르' }));
    const src = { a: [K] }; o.deepSame = DS.founderDeep(src, {}) === src;
    o.bad = bad; o.n = forms.length * names.length;
    return o;
  }, [FORMS, NAMES, K]);
  if (c.bad.length) console.log(c.bad.join('\n'));
  A(c.bad.length === 0, c.n + ' particle cases come out right for 찡규민 · 미르 · 한별 · Mina, and a second pass changes nothing');
  A(c.same && c.cur0 === FORMS[0][0], 'text without the name, a save without a founder, a blank founder and no save at all are returned unchanged');
  A(c.of.join('|') === '찡규민|미르|||', 'founderOf trims the name and drops square brackets: ' + JSON.stringify(c.of));
  A(c.self.join('|') === '[김철수]가 [김철수]를|[김철수]가 [김철수]를|[김철수짱]은|[김철수짱]은', 'a typed name that contains 「김철수」 is bracketed once and never again: ' + c.self.join(' / '));
  A(c.digit.join('|') === '[용사1]이 [용사1]로|[용사2]가 [용사2]로|[용사3]이 [용사3]으로|[용사7]이 [용사7]로', 'a name ending in a digit follows how the digit is read: ' + c.digit.join(' / '));
  A(c.deep === '{"a":["[미르]가",{"t":"[미르]는","n":3}],"b":null}' && c.deepSame, 'founderDeep maps every string of a table and hands back the same object when there is no founder');

  // ── ② 훑기 ──
  // mode: 'off' = 모듈을 잠깐 떼어 낸 예전 길 · '' = 이름 없는 저장 · 그 밖 = 그 이름. 돌려주는 것: [어디, 화자, 글] 을 차례대로
  const sweep = (mode) => ev((mode) => {
    const keepFn = { t: DS.founderText, d: DS.founderDeep, o: DS.founderOf }, keepSave = DS.G.save, rnd = Math.random;
    let seed = 7; Math.random = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    if (mode === 'off') { DS.founderText = DS.founderDeep = DS.founderOf = undefined; }
    const out = [], LORE = DS.LORE, KS = Object.keys(DS.CAST_NAME);
    const mark = (s) => { if (mode && mode !== 'off') s.founder = mode; else delete s.founder; return s; };
    const put = (src, w, t) => { out.push([src, w || '', t == null ? '' : String(t)]); };
    const res = (src, lines) => { let r; try { r = DS.storyResolve(lines); } catch (e) { r = []; } r.forEach(l => put(src, l.w, l.t)); };
    const nameRe = new RegExp('(김철수|\\[' + String(mode).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\])[^\\s.,!?]{0,3}', 'g');
    const shown = (t) => (DS.founderText ? DS.founderText(t, DS.G.save) : t);      // 지켜보는 눈과 싸움터 글자가 쓰는 바로 그 함수
    const walk = (tag, sv) => {
      DS.G.save = mark(sv);
      DS.SCENARIOS.forEach(sc => ['intro', 'outro', 'outroAlt'].forEach(k => { let raw; try { raw = sc[k]; } catch (e) { raw = null; } if (raw) res(tag + ' ' + sc.id + '.' + k, raw); }));
      [['prologue', LORE.prologue], ['prologueR', LORE.prologueR], ['ending', LORE.ending]].forEach(x => { let f; try { f = DS.storyFit(x[1], sv); } catch (e) { f = []; } res(tag + ' ' + x[0], f); });
      (LORE.campAll || LORE.camp || []).forEach(cp => { let ls; try { ls = cp.lines; } catch (e) { ls = null; } if (ls) res(tag + ' camp.' + cp.id, ls); });
      for (let id = 1; id <= 32; id++) { const t = DS.storyTrail(sv, id); if (t) { put(tag + ' trail.' + id + '.before', '', t.before); put(tag + ' trail.' + id + '.ask', '', t.ask); put(tag + ' trail.' + id + '.found', '', t.found); } }
      put(tag + ' sofar', '', shown(DS.storySoFar(sv)));
      // 마을 사람은 누를 때마다 다음 줄로 넘어간다(어디서 시작할지는 앞서 누른 횟수에 달렸다). 한 바퀴를 모아 글 순서로 늘어놓는다
      ['haemil', 'dodam', 'gaon'].forEach(z => [0, 1, 2, 3, 4, 'house'].forEach(i => {
        const got = {}; let first = null;
        for (let r = 0; r < 40; r++) { let l; try { l = LORE.npc(z, i, sv); } catch (e) { l = null; } if (!l) break; const rl = DS.storyResolve([].concat(l))[0]; if (!rl) break; const id = rl.w + '|' + rl.t; if (id === first) break; if (first == null) first = id; got[id] = rl; }
        Object.keys(got).map(id => [id.replace(nameRe, '§'), got[id]]).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).forEach(x => put(tag + ' npc.' + z + '.' + i, x[1].w, x[1].t));
      }));
      try { res(tag + ' stand', DS.standIntroLines(sv)); } catch (e) {}
    };
    const mk = (cls) => DS.newSave('시험', cls), all = (s, n) => { for (let i = 1; i <= (n || 32); i++) s.cleared[i] = 1; return s; }, open = (s) => { DS.houseOpenN(s, 9); DS.mercTidy(s); return s; };
    const pick = (s, a, b, c2) => { s.chs = { k: DS.cycKey ? DS.cycKey(s) : 'g1r0', 3: a, 13: b, 24: c2 }; return s; };
    try {
      walk('새 판', keepSave);
      KS.forEach(k => walk('맹주 ' + k, mk(k)));
      walk('다 열린 판', all(open(mk('inf'))));
      walk('고른 답 aaa', pick(all(open(mk('mag'))), 'a', 'a', 'a'));
      walk('고른 답 bbb', pick(all(open(mk('cle'))), 'b', 'b', 'b'));
      walk('고른 답 aba', pick(all(mk('arc'), 29), 'a', 'b', 'a'));
      (function () {      // 32화만 남은 센 부대: 마을의 소문이 문 이야기를 한다
        const s = all(mk('pike'), 31); DS.charList(s).forEach(ch => { const b = ch.id === s.hero ? ch.ps : DS.bearer(s, ch); if (b) { b.L = 95; b.exp = 0; } ch.L = 95; }); DS.mercTidy(s); if (DS.pSync) DS.pSync(s);
        walk('문 앞까지 온 판', s);
      })();
      (function () {      // 모두 대를 이었다 (t_story 의 (c) 와 같은 저장)
        const s = open(mk('inf')), ids = DS.charList(s).map(ch => ch.id);
        ids.forEach(id => { const m = DS.addMerc(s, DS.heroType(s.chars[id].cls), 4, 0); m.sb = 1; m.nc = s.chars[id].cls; m.L = 30; m.exp = 0; });
        DS.mercTidy(s); ids.forEach(id => { if (s.chars[id]) s.chars[id].down = true; });
        DS.linSettle(s, '시험'); DS.linAutoAll(s); if (DS.sbTick) DS.sbTick(s); DS.mercTidy(s);
        walk('대를 이은 판', s);
        for (let g = 2; g <= 6; g++) res('대를 이은 판 ' + g + '대째', [].concat(DS.egKingLines(s, g), DS.egCloseLines(g, s)));      // 떠난 이가 있는 대: 이름을 쥔 왕, 장을 닫는 낭독
      })();
      (function () {      // 다음 세대의 장: 도입, 2~6대째의 돌아온 왕, 장을 닫는 글
        const s = mark(all(open(mk('inf')))); DS.G.save = s;
        let ls = [].concat(DS.egIntroLines());
        for (let g = 2; g <= 6; g++) { [1, 11, 21, 32].forEach(n => { const sc = DS.egScn(n, g, s); ls = ls.concat(sc.intro || []); }); ls = ls.concat(DS.egKingLines(s, g), DS.egCloseLines(g, s)); }
        res('다음 세대', ls);
        // 마지막 싸움: 막의 글과 말하는 이(final.js TX), 생방송 장면(airwaves.js. final.js 가 띠에 올리기 전에 이름을 바꾼다)
        const T = DS.finText();
        (function go(x, p) { if (typeof x === 'string') put('마지막 싸움 ' + p, '', x); else if (x && typeof x === 'object') Object.keys(x).forEach(k => go(x[k], p + '.' + k)); })(T, 'T');
        const sim = { fin: { gen: 1 } };
        [['a', 'a', 'a'], ['b', 'b', 'b']].forEach(pk => { pick(s, pk[0], pk[1], pk[2]); for (let n = 1; n <= 5; n++) { let P = DS.airAct(s, sim, n, T.ph[n] || {}); if (DS.founderDeep) P = DS.founderDeep(P, s); put('생방송 ' + pk[0] + n + '.sub', '', P.sub); (P.l || []).forEach(l => put('생방송 ' + pk[0] + n, l[2] || '', l[1])); } });
        // 글 그대로 화면에 붙는 것: 보스 이름과 한마디, 장비 이름과 내력, 용어 풀이
        Object.keys(DS.BOSSES).forEach(k => put('보스 ' + k, '', shown(DS.BOSSES[k].name)));
        Object.keys(DS.STORY_BOSSGEN || {}).forEach(k => ['say', 'last'].forEach(f => (DS.STORY_BOSSGEN[k][f] || []).forEach((t, i) => put('보스 말 ' + k + '.' + f + i, '', shown(t)))));
        Object.keys(DS.UNIQ).forEach(c2 => Object.keys(DS.UNIQ[c2]).forEach(l => { const u = DS.UNIQ[c2][l]; put('장비 ' + c2 + '.' + l, shown(u.n), shown(u.lore || '')); }));
        (LORE.glossary || []).forEach((t, i) => put('용어 ' + i, '', shown(t)));
        ['김철수', '김철수의 메아리', '김철수의 그림자', '어스름에 묶인 김철수', '회관 주인 김철수'].forEach(t => put('이름표', '', shown(t)));
      })();
    } finally { DS.G.save = keepSave; delete keepSave.founder; Math.random = rnd; DS.founderText = keepFn.t; DS.founderDeep = keepFn.d; DS.founderOf = keepFn.o; }
    return out;
  }, mode);
  const old = await sweep('off'), base = await sweep('');
  const withName = old.filter(r => (r[1] + r[2]).indexOf(K) >= 0), uniq = new Set(withName.map(r => r[1] + '|' + r[2]));
  A(old.length > 12000 && withName.length >= 200 && uniq.size >= 45, 'the sweep reads ' + old.length + ' displayed strings (32 episodes × 17 saves, ending, camp scenes, next generations, final battle, story trail, townsfolk, gear); ' + withName.length + ' name him (' + uniq.size + ' different)');
  if (JSON.stringify(old) !== JSON.stringify(base)) { let k = 0; console.log('     길이 ' + old.length + ' / ' + base.length); old.forEach((r, i) => { if (k < 12 && JSON.stringify(r) !== JSON.stringify(base[i])) { k++; console.log('     다르다 ' + JSON.stringify(r) + ' ≠ ' + JSON.stringify(base[i])); } }); }
  A(JSON.stringify(old) === JSON.stringify(base), 'without a founder every one of the ' + base.length + ' strings is byte for byte what the game showed before');
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), cnt = (s, sub) => s.split(sub).length - 1;
  const CL = '[」』”’"\'\\)\\]]*';
  // 받침 있는 이름 뒤에 남으면 안 되는 꼴 · 받침 없는 이름 뒤에 생기면 안 되는 꼴 · ㄹ 받침은 「으로」가 아니라 「로」
  const WRONG = { 찡규민: '(?:가|는|를|와|랑|로|다(?![가-힣])|라고|야(?![가-힣]))', 미르: '(?:이(?![가-힣])|은|을|과|으로|이다|이라|이랑|이여|아(?![가-힣]))', 한별: '(?:가|는|를|와|랑|으로|다(?![가-힣])|라고)', Mina: '(?:이(?![가-힣])|은|을|과|으로|이다|이라)' };
  for (const n of NAMES) {
    const got = await sweep(n), tag = '[' + n + ']', bad = [], wrong = new RegExp(esc(tag) + CL + WRONG[n]);
    let hit = 0;
    A(got.length === old.length, n + ': the sweep has the same ' + got.length + ' strings');
    got.forEach((r, i) => {
      const o = old[i];
      for (const j of [1, 2]) {
        const k = cnt(o[j], K);
        if (!k) { if (r[j] !== o[j]) bad.push('이름이 없는 글이 바뀌었다 ' + r[0] + ' | ' + o[j] + ' → ' + r[j]); continue; }
        hit++;
        if (r[j].indexOf(K) >= 0) bad.push('김철수가 남았다 ' + r[0] + ' | ' + r[j]);
        if (cnt(r[j], tag) !== k) bad.push('이름 수가 다르다 ' + r[0] + ' | ' + r[j]);
        if (/\[\[|\]\]/.test(r[j])) bad.push('대괄호가 겹쳤다 ' + r[0] + ' | ' + r[j]);
        if (wrong.test(r[j])) bad.push('조사가 틀렸다 ' + r[0] + ' | ' + r[j]);
      }
    });
    if (bad.length) console.log(bad.slice(0, 30).join('\n'));
    A(bad.length === 0 && hit === withName.reduce((a, r) => a + (r[1].indexOf(K) >= 0 ? 1 : 0) + (r[2].indexOf(K) >= 0 ? 1 : 0), 0), n + ': ' + hit + ' speaker names and lines show ' + tag + ' with the right particle, none still says 김철수, nothing else changed');
    if (n === '찡규민') {
      const find = (t) => got.some(r => r[2] === t || r[1] === t);
      const want = ['열쇠에 달린 나무패에 「전민동 회관」이라고 쓰여 있었다. 그 아래에 [찡규민]의 이름이 보였다.', '문 앞에서 [찡규민]이 무릎을 꿇고 아이를 감싸고 있었다. 검은 사슬이 두 팔을 조였다.', '교대 왔다, [찡규민]. 이천 년이나 늦어서 미안하다.', '야, [찡규민]. 대답 한번 해 봐. 어디 아픈 거 아니지?', '식당 앞에서 [찡규민]이 솥을 들고 나가려다가 아이와 눈이 마주쳤다.',
        '두 사람이 현관을 나서는데 [' + n + ']이 불렀다. 한 손에는 부엌 등잔이 들려 있었다.', '문 안에 남은 옛 맹주 [' + n + ']의 집이 전민동 회관이다. 두 열쇠로 물 안팎의 문을 열어야 아이들이 건너온다.', '최초의 용사 [' + n + ']', '[' + n + ']의 메아리', '묶인 [' + n + ']', '맹주 명부의 첫 줄. [' + n + ']보다 앞이다.', '[' + n + ']의 깃발', '어스름에 묶인 [' + n + ']',
        '사슬이 풀린다. [' + n + ']이 나팔을 두 손으로 쥔다', '한빛탑 아래가 어스름의 문일세. [' + n + ']이 이천 년째 혼자 붙들고 있다지. 가서 좀 쉬게 해 주게.'];
      const miss = want.filter(t => !find(t));
      A(miss.length === 0, 'known lines read as expected, for example 「' + want[0] + '」' + (miss.length ? ' (missing: ' + miss.join(' / ') + ')' : ''));
    }
  }
  // 이름을 넣고 읽어 볼 수 있게: 그를 부르는 서로 다른 글을 한 번씩 찍어 둔다
  const sample = await sweep('미르'), seenT = new Set();
  sample.forEach((r, i) => { const o = old[i]; if ((o[1] + o[2]).indexOf(K) < 0) return; const t = (r[1] ? r[1] + ': ' : '') + r[2]; if (!seenT.has(t)) { seenT.add(t); } });
  console.log('     ' + Array.from(seenT).join('\n     '));

  // ── ③ 화면 ──
  await ev(() => { DS.G.save.founder = '찡규민'; DS.ui.persist(); });
  const line = () => ev(() => { const o = document.querySelector('.ov.story'); if (!o) return null; const w = o.querySelector('.who'), l = o.querySelector('.line'), tw = l.querySelector('.tw'), bx = o.querySelector('.story-box'); return { who: w.textContent, role: w.dataset.role || '', after: getComputedStyle(w, '::after').content, t: l.textContent, typed: tw ? tw.textContent : '', typing: bx.classList.contains('typing'), n: o.querySelector('.next').textContent, pic: o.querySelector('.sp').innerHTML.length, drama: o.classList.contains('drama') }; });
  const next = () => page.click('.ov.story .story-box .line', { force: true }).catch(() => {});
  const read = async (k, title, stopAt, name) => {      // 32화의 이야기 창을 넘기며 읽는다. 타자 도중의 글도 본다. stopAt 이 고른 줄에서 화면을 찍는다
    await ev(([k, t]) => { DS.G.quiet = false; DS.ui.closeAll(); const sc = DS.scn(32); DS.ui.story(sc[k], null, t ? sc.name : ''); }, [k, title]);
    await sleep(450);
    const seen = [], mid = []; let file = '';
    for (let i = 0; i < 60; i++) {
      let a = await line(); if (!a) break;
      for (let w = 0; w < 60 && a && a.typing; w++) { mid.push(a.typed + '|' + a.t); await sleep(70); a = await line(); }
      if (!a) break;
      seen.push(a);
      if (stopAt && !file && stopAt(a)) { await sleep(500); file = await shot(name); }
      await sleep(240);
      for (let w = 0; w < 24; w++) { if (w % 6 === 0) await next(); await sleep(70); const b = await line(); if (!b || b.n !== a.n) break; }
    }
    await ev(() => { DS.G.quiet = true; DS.ui.closeAll(); });
    return { seen, mid, file };
  };
  // 32화 도입: 문 안의 목소리(24화부터 「회관 주인 김철수」), 그를 가리키는 지문
  let st = await read('intro', true, (l) => l.who === '문 안의 목소리', 'story_role');
  let far = st.seen.filter(l => l.who === '문 안의 목소리'), nar = st.seen.filter(l => l.t.indexOf('[찡규민]') >= 0);
  A(st.seen.length >= 8 && st.seen[0].drama && !st.seen.some(l => (l.who + l.role + l.t).indexOf(K) >= 0), 'episode 32 intro on the drama stage: ' + st.seen.length + ' lines, no 김철수 in any speaker, label or line');
  A(far.length >= 1 && far.every(l => l.role === '회관 주인 [찡규민]' && l.after.indexOf('회관 주인 [찡규민]') >= 0), 'the voice behind the door is labelled 「' + (far[0] && far[0].role) + '」 (the label is still found by the original speaker name)');
  A(nar.some(l => l.t === '문 앞에서 [찡규민]이 무릎을 꿇고 아이를 감싸고 있었다. 검은 사슬이 두 팔을 조였다.') && nar.some(l => /교대 왔다, \[찡규민\]\./.test(l.t)), 'the typed lines carry the name: 「' + (nar[0] && nar[0].t) + '」');
  // 32화 맺음: 그가 직접 말한다 (화자 이름, 초상)
  st = await read('outro', false, (l) => l.who === '최초의 용사 [찡규민]', 'story_speaker');      // 무대 없이 연다: 글이 한 자씩 찍힌다
  const him = st.seen.filter(l => l.who === '최초의 용사 [찡규민]');
  A(him.length >= 1 && him.every(l => l.pic > 40) && !st.seen.some(l => (l.who + l.role + l.t).indexOf(K) >= 0) && st.mid.length >= 20 && !st.mid.some(t => t.indexOf(K) >= 0), 'episode 32 outro: he speaks as 「' + (him[0] && him[0].who) + '」 with his portrait (' + him.length + ' lines), 「' + (him[0] && him[0].t) + '」; ' + st.mid.length + ' samples taken while lines were being typed never show 김철수');
  const lowerSword = '어스름의 왕이 문 안으로 밀려났다. 검은 사슬이 바닥에 떨어졌다. [' + NAMES[0] + ']이 제 손으로 칼을 내려놓았다.';
  A(st.seen.some(l => l.t === lowerSword), 'the narration before it reads 「' + lowerSword + '」');
  console.log('     shots: ' + st.file);
  // 이름이 없는 판에서는 같은 장면이 예전 그대로다
  await ev(() => { delete DS.G.save.founder; });
  st = await read('outro', false, null, '');
  A(st.seen.some(l => l.who === '최초의 용사 김철수' && l.pic > 40) && st.seen.some(l => l.t === '어스름의 왕이 문 안으로 밀려났다. 검은 사슬이 바닥에 떨어졌다. 김철수가 제 손으로 칼을 내려놓았다.') && !st.seen.some(l => /\[|\]/.test(l.who + l.t)), 'without a founder the same scene still says 최초의 용사 김철수');
  st = await read('intro', true, null, '');
  A(st.seen.filter(l => l.who === '문 안의 목소리').every(l => l.role === '회관 주인 김철수') && st.seen.some(l => l.who === '문 안의 목소리'), 'and the label is 「회관 주인 김철수」');
  await ev(() => { DS.G.save.founder = '찡규민'; });
  // 도움말: 굵은 이름과 그 뒤 조사가 다른 글 조각이다
  await ev(() => { DS.ui.closeAll(); DS.openMenu('help'); }); await sleep(600);
  // 5.64.0: 본편의 [이름]은 서막처럼 금빛 굵은 글씨다. 글자는 그대로, 단추 안과 공지사항의 옛 기록은 감싸지 않는다
  c = await ev(() => { const e = [...document.querySelectorAll('#app .ov.menu .fd-nm')], g = e[0] && getComputedStyle(e[0]); return { n: e.length, t: e.every(x => x.textContent === '[찡규민]'), col: g && g.color, w: g && +g.fontWeight, btn: document.querySelectorAll('button .fd-nm').length, nest: document.querySelectorAll('.fd-nm .fd-nm').length }; });
  A(c.n >= 1 && c.t && c.col === 'rgb(255, 216, 74)' && c.w >= 700 && !c.btn && !c.nest, 'the name is gold and bold in the main game too (' + JSON.stringify(c) + ')');
  c = await ev((K) => { const o = document.querySelector('#app .ov.menu'), t = o.innerText, b = [].filter.call(o.querySelectorAll('b'), x => x.textContent === '[찡규민]')[0]; if (b) b.scrollIntoView({ block: 'center' }); return { has: t.indexOf(K) >= 0, line: (t.split('\n').filter(x => x.indexOf('최초의 용사') >= 0)[0] || ''), b: !!b, font: b ? getComputedStyle(b).fontFamily : '' }; }, K);
  A(!c.has && c.b && c.line === '이천 년 전 열 가문의 연맹이 어스름을 문 너머로 밀어냈다. 최초의 용사 [찡규민]은 아이들을 찾아 혼자 문 안에 남았다.', 'help text: 「' + c.line + '」 (font ' + c.font + ')');
  await sleep(300); console.log('     shots: ' + await shot('help'));
  // 장비: 이름과 내력
  await ev(() => { DS.ui.closeAll(); });
  await L.edit(page, function () { s.gear['lance.dawn'] = 1; s.gear['sword.oath'] = 1; });
  await ev(() => { DS.G.save.founder = '찡규민'; DS.openMenu('bag'); }); await sleep(600);
  c = await ev((K) => { const o = document.querySelector('#app .ov.menu'), t = o.innerText, b = o.querySelector('[data-loot-open="lance.dawn"]'); if (b) b.click(); return { has: t.indexOf(K) >= 0, name: t.indexOf('[찡규민]의 깃발') >= 0, b: !!b }; }, K);
  await sleep(600);
  const tip = await ev(() => { const o = [].slice.call(document.querySelectorAll('#app .ov')).pop(); return o.innerText.replace(/\s+/g, ' '); });
  A(c.b && c.name && !c.has && tip.indexOf('[찡규민]의 깃발') === 0 && tip.indexOf('[찡규민]이 문 안에서 이천 년을 들고 섰던 깃발.') > 0 && tip.indexOf(K) < 0, 'bag and item window: 「[찡규민]의 깃발」, 「[찡규민]이 문 안에서 이천 년을 들고 섰던 깃발.」');
  await shot('item');
  // 공지사항의 옛 기록은 그대로
  await ev(() => { DS.ui.closeAll(); DS.openNotes(); }); await sleep(500);
  c = await ev((K) => { const ns = [].map.call(document.querySelectorAll('#app .ov .note'), n => n.textContent); return { n: ns.length, kim: ns.filter(t => t.indexOf(K) >= 0).length, br: ns.filter(t => t.indexOf('[찡규민]') >= 0).length }; }, K);
  A(c.n >= 50 && c.kim >= 2 && c.br === 0, 'the patch notes keep their history: ' + c.kim + ' old notes still say 김철수, none is rewritten');
  await ev(() => { DS.ui.closeAll(); });
  // ── ④ 지켜보기 ──
  c = await ev(async (K) => {
    const app = document.querySelector('#app'), tick = () => new Promise(r => setTimeout(r, 0)), o = {};
    const box = document.createElement('div'); box.style.display = 'none'; app.appendChild(box);
    DS.G.save.founder = '찡규민'; await tick(); const h0 = DS.founderStat().hit;
    box.innerHTML = '<p id="f1">김철수가 문 안에 있다.</p><p id="f2">최초의 용사 <b>김철수</b>는 남았다. <i title="김철수의 깃발" aria-label="김철수를 부른다" data-role="회관 주인 김철수">깃발</i></p><p id="f3">아무 상관 없는 글</p><details class="note"><summary>옛 기록</summary><p id="f4">김철수가 나오는 옛 공지</p></details>';
    await tick();
    const i = box.querySelector('i');
    o.f1 = box.querySelector('#f1').textContent; o.f2 = box.querySelector('#f2').textContent; o.f3 = box.querySelector('#f3').textContent; o.f4 = box.querySelector('#f4').textContent;
    o.attr = [i.getAttribute('title'), i.getAttribute('aria-label'), i.dataset.role];
    box.querySelector('#f3').firstChild.data = '뒤늦게 김철수로 바뀐 글'; i.setAttribute('title', '김철수와 왕'); await tick();
    o.f3b = box.querySelector('#f3').textContent; o.attr2 = i.getAttribute('title');
    o.hits = DS.founderStat().hit - h0; await tick(); await tick(); o.hits2 = DS.founderStat().hit - h0;      // 제가 고친 것을 다시 고치지 않는다
    // 이름이 없는 판: 그대로 둔다
    delete DS.G.save.founder; await tick();
    const p = document.createElement('p'); p.textContent = '김철수가 문 안에 있다.'; box.appendChild(p); await tick(); o.none = p.textContent;
    // 이름이 생기면 이미 떠 있던 글도 다음 변화 때 훑는다
    DS.G.save.founder = '미르'; box.appendChild(document.createElement('span')); await tick(); o.late = p.textContent;
    // 상관없는 글 2,000번: 이름이 있을 때와 없을 때
    const nodes = []; for (let k = 0; k < 200; k++) { const s = document.createElement('span'); s.textContent = 'x'; box.appendChild(s); nodes.push(s.firstChild); }
    await tick();
    const run = async () => { const t0 = performance.now(); for (let k = 0; k < 2000; k++) nodes[k % 200].data = '상관없는 글 ' + k; await Promise.resolve(); await Promise.resolve(); const t1 = performance.now(); await tick(); return t1 - t0; };
    const best = async () => { let m = 1e9; for (let r = 0; r < 5; r++) m = Math.min(m, await run()); return m; };
    const r0 = DS.founderStat().run; o.on = await best(); o.ran = DS.founderStat().run - r0;
    delete DS.G.save.founder; await tick(); o.off = await best();
    box.remove();
    return o;
  }, K);
  A(c.f1 === '[찡규민]이 문 안에 있다.' && c.f2 === '최초의 용사 [찡규민]은 남았다. 깃발' && c.attr.join('|') === '[찡규민]의 깃발|[찡규민]을 부른다|회관 주인 [찡규민]', 'text and attributes added under #app are rewritten: 「' + c.f1 + '」 「' + c.f2 + '」 ' + JSON.stringify(c.attr));
  A(c.f3 === '아무 상관 없는 글' && c.f3b === '뒤늦게 [찡규민]으로 바뀐 글' && c.attr2 === '[찡규민]과 왕' && c.f4 === '김철수가 나오는 옛 공지', 'unrelated text is left alone, later edits are caught, and anything inside a patch note is not touched');
  A(c.hits === 7 && c.hits2 === c.hits, 'it made exactly ' + c.hits + ' edits and did not react to its own writes');
  A(c.none === '김철수가 문 안에 있다.' && c.late === '[미르]가 문 안에 있다.', 'with no founder the node stays 「' + c.none + '」; once a name is set the text already on screen is swept too');
  A(c.ran >= 5 && c.on < 8 && c.off < 8, '2,000 unrelated text edits cost ' + c.on.toFixed(2) + ' ms with a founder and ' + c.off.toFixed(2) + ' ms without (best of five, the edits themselves included)');
  // ── ③ 이어서: 마지막 싸움의 띠, 보스 막대, 싸움터 글자 ──
  await ev(() => { DS.G.save.founder = '찡규민'; });
  await ev(() => {
    DS.G.quiet = true; DS.ui.closeAll(); if (DS.G.save.cleared[32]) delete DS.G.save.cleared[32];
    DS.startScenario(DS.scn(32)); DS.G.sim.hunt = true; DS.G.pause = true;
  });
  await sleep(900); await L.skipStory(page, 30); await ev(() => DS.ui.closeAll());
  await ev(() => { window.__tx = {}; DS.txLog = function (t) { window.__tx[t] = 1; }; DS.G.pause = false; DS.G.quiet = false; var sim = DS.G.sim, h = sim.byId[sim.fin.hid]; sim.units.forEach(function (u) { if (u.side === 'enemy' && /^g\d/.test(u.grp) && !u.dead) sim.kill(u, null); }); DS.G.view.focus = h.id; sim.rouse(h); });
  let band = null;
  for (let i = 0; i < 50 && !band; i++) { band = await ev(() => { const b = document.querySelector('#finband'); return b ? { t: b.querySelector('.fbt').textContent, q: [].map.call(b.querySelectorAll('.fbq b'), p => p.textContent), boss: (document.querySelector('#boss') || {}).textContent || '', unit: DS.G.sim.byId[DS.G.sim.fin.hid].name } : null; }); if (!band) await sleep(100); }
  await sleep(900); await shot('final_band');
  A(band && band.t === '묶인 [찡규민]' && band.q[0] === '[찡규민]' && band.boss.indexOf('어스름에 묶인 [찡규민]') >= 0 && band.boss.indexOf(K) < 0 && band.unit === '어스름에 묶인 김철수', 'final battle: the act band reads 「' + (band && band.t) + '」, he speaks as 「' + (band && band.q[0]) + '」, the boss bar says 「어스름에 묶인 [찡규민]」 (the unit itself keeps its own name)');
  await ev(() => { if (DS.finBandSkip) DS.finBandSkip(); }); await sleep(400);
  // 싸움터 글자: 떠오르는 글, 말풍선, 이름 판은 모두 그리기 전에 바뀐다
  c = await ev(() => { const V = DS.G.view, sim = DS.G.sim, h = sim.byId[sim.fin.hid]; V.float(h.x, h.y, '김철수의 그림자', '#fff3c4', { dy: -20, life: 3 }); V.bark(h.id, '김철수가 왔다', 3); return { f: V.floats[V.floats.length - 1].text, b: V.barks[V.barks.length - 1].text }; });
  await sleep(700);
  const drawn = await ev(() => Object.keys(window.__tx));
  await shot('final_field');
  A(c.f === '[찡규민]의 그림자' && c.b === '[찡규민]이 왔다' && drawn.indexOf('[찡규민]의 그림자') >= 0 && !drawn.some(t => t.indexOf(K) >= 0), 'battlefield canvas: a floating label 「' + c.f + '」 and a speech bubble 「' + c.b + '」 are drawn with the name (' + drawn.length + ' canvas labels seen, none says 김철수)');
  await ev(() => { DS.txLog = null; DS.G.quiet = true; });
  console.log('PASS t_founder');
};
