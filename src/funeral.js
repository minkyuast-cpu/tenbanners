// 전민 2.16.0 「장례와 추모」: 맹주나 가주가 아주 떠나면, 원래 있던 창(추도 · 뒤를 잇는 의식 · 새 맹주)이 모두 끝난 다음 장례 장면이 하나 더 이어진다.
//   누가 오나: 가족(짝 · 아이 · 부모 · 형제)이 먼저 · 뒤를 이은 사람 · 같은 가문 · 그다음 맹주와 가까웠던 다른 가문의 가주.
//   누가 못 오나: 다쳐서 누운 가주 · 함께 싸운 적이 없는 가주(먼 싸움터를 지킨다) · 가주 자리가 빈 가문.
//   가까움은 이미 있는 것으로만 센다 (새 관계 수치는 없다): 같은 출전 +2 · 같은 계열 병과 +1 · 싸움 열 번을 넘긴 사이 +1 · 떠난 이가 맹주 +2.
//   한 줄씩: 가족은 추도 창의 말(DS.lgGriefSay 와 같은 글) · 다른 가주는 성격의 말(DS.mercPersona) · 버릇과 특성 · 이미 비탄에 잠긴 이 · 해병 가문은 해병 말투.
//   적어 두는 것(작다 · 없어도 된다): 가계 기록의 그 사람 줄에 p.fn, 가계 기록이 없는 가주는 추모 기록에 f.fn
//     fn = { y: 가문력 해, at: 'coffin' | 'grave', hn: 그때의 가문 이름, ep: 묘비에 새긴 한 줄, in: [{ n, r, f?, s? }], out: [{ n, w }] }   (in 여덟 · out 넷까지. 모습 f 와 말 s 는 가장 가까운 장례 열둘만 남긴다)
//   규칙에 닿는 것 하나: 같은 출전에서 함께 싸우던 다른 가문의 가주가 장례에 오면 다음 한 판 동안 비탄(공격, 마공 −10% — 이미 있는 비탄과 같은 것)에 잠긴다. 쉬워지는 것은 없다.
//   마지막 물결(잠시 쓰러짐)과 평화의 창에서는 열리지 않는다. 대가 끊긴 뒤(스무 해 뒤)에도 열리지 않는다.
//   밖에서 부르는 문: DS.funeral(who, cb) (who = { pid } 또는 { f: 추모 기록 }) · DS.funeralHold(save, who) · DS.funeralOf(save, who)
//   위쪽은 순수 함수 (Node 시험도 부른다). 「── 화면」 아래는 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.cnKit; if (!K) return;
var T = DS.FUN_TXT = {
  eye: '장례', h: '{a}의 장례', lord: '맹주', head: '{h}의 가주', yr: '가문력 {y}년', atAge: '{at}에서, {age}살', at: '{at}에서', age: '{age}살',
  lw: '마지막 말', came: '장례에 온 이', away: '오지 못한 이', ep: '묘비에 새긴 말', none: '곁을 지킨 이가 없었다.', send: '보낸다', tap: '누르면 모두 보인다',
  coffin: '관에 모셨다', grave: '언덕에 묻었다', again: '장례 다시 보기',
  grief: '{a}{은는} 다음 한 판 동안 비탄에 잠긴다.',
  rel: { spouse: '배우자', son: '아들', dau: '딸', heirS: '아들, 새 맹주', heirD: '딸, 새 맹주', father: '아버지', mother: '어머니', bro: '형제', sis: '자매', heir: '새 맹주', next: '뒤를 이은 가주', house: '같은 가문', lord: '맹주', head: '가주' },
  say: {
    father: ['…아버지', '보고 계세요, 아버지', '제가 잇겠습니다', '아버지의 검은 제가 듭니다'],
    mother: ['…어머니', '보고 계세요, 어머니', '제가 잇겠습니다', '어머니의 집은 제가 맡습니다'],
    parent: ['…안 돼', '내 아이야', '왜 네가 먼저', '대신 갔어야 했다'],
    spouse: ['…가지 마', '약속했잖아', '혼자 두지 마', '같이 가자 했잖아'],
    kid: ['…언제 와요?', '꽃을 하나 놓았다', '손을 꼭 쥐고 서 있다'],
    sib: ['…먼저 가기냐', '어릴 적처럼 불러 본다', '네 몫까지 산다', '싸운 날만 생각난다'],
    heir: ['깃발은 제가 듭니다', '보고 계십시오', '내려놓지 않겠습니다'],
    next: ['문패는 제가 지킵니다', '자리는 비우지 않겠습니다', '배운 대로 하겠습니다'],
    house: ['가문이 기억합니다', '같은 밥을 먹던 사이였다', '빈 그릇을 하나 더 놓았다'],
    lord: ['내가 데려간 싸움이었다', '이름은 깃대에 새긴다', '빚은 내가 진다', '끝까지 깃발 곁에 있었다'],
    lordNat: ['오래 고생했다', '이제 편히 쉬어라', '긴 길을 같이 걸었다'],
    again: ['…또 한 사람', '눈물이 마를 날이 없다', '아직 앞의 일도 못 삭였다'],
    mar: ['악! 먼저 간 전우를 잊지 않겠다는 것이다!', '악! 빈자리는 기합으로 메운다는 것이다!', '악… 오늘만은 조용히 한다는 것이다.'],
    quirk: { glutton: '밥은 이제 누구와 먹나', loud: '오늘은 큰 소리를 못 내겠다', gambler: '내기는 네가 이긴 걸로 하자', careful: '조심하라고 그렇게 말했는데', reckless: '내가 먼저일 줄 알았다', nurse: '간호할 틈도 주지 않았다', fleet: '걸음은 내가 더 빨랐는데' },
    trait: { medic: '손을 쓸 틈이 없었다', survivor: '살아남는 법을 알려 줄 걸', brave: '끝까지 물러서지 않았다지', guard: '막아 주지 못했다', tough: '너만큼 버틴 사람이 없다' }
  },
  why: { hurt: '다쳐서 누워 있다', far: '먼 싸움터를 지키고 있다', empty: '가주 자리가 비어 있다' },
  epi: { nat: ['긴 하루를 다 살고 여기 쉰다', '웃으며 눈을 감았다'], lord: ['깃발을 끝까지 놓지 않았다', '{at}에서 물러서지 않았다'], head: ['{h}의 문패를 지켰다', '{at}에서 물러서지 않았다'], many: '{b}번 싸우고 여기 쉰다', lw: '「{lw}」' }
};
DS.FUN = { inMax: 8, outMax: 4, full: 12, late: 900, grief: 1, scenes: 2 };      // full: 모습과 말까지 남기는 장례 수 · late: 떠난 지 이보다 오래된 가주는 장례 대상이 아니다 (놀이 시간, 초) · grief: 가까운 가주의 비탄 판 수 · scenes: 한 번에 보여 주는 장례 장면 수
var own = K.own, num = K.num, str = K.str, tryF = K.tryF, fill = K.fill, pick = K.pick;
function hsh(a, b) { return Math.floor(tryF(function () { return DS.hash2(a | 0, b | 0, 216); }, 0) * 1e6); }
function chOf(s, id) { return s.chars && own(s.chars, id) && s.chars[id] && typeof s.chars[id] === 'object' ? s.chars[id] : null; }
function isMar(cls) { return cls === 'mar' || cls === 'xmar'; }
function fallenOf(s, pid, mid) { var a = Array.isArray(s.fallen) ? s.fallen : []; for (var i = a.length - 1; i >= 0; i--) { var f = a[i]; if (f && ((pid && f.pid === pid) || (mid && f.id === mid && f.f))) return f; } return null; }
// who → { p: 가계 기록 줄, f: 추모 기록 }
function whoOf(s, who) {
  if (!s || !who) return null;
  var P = K.P(s), p = null, f = null;
  if (who.pid && P[who.pid]) { p = P[who.pid]; f = fallenOf(s, p.id, 0); }
  else if (who.f && typeof who.f === 'object') { f = who.f; p = f.pid && P[f.pid] ? P[f.pid] : null; }
  else if (who.mid) { f = fallenOf(s, 0, who.mid); p = f && f.pid && P[f.pid] ? P[f.pid] : null; }
  return p || f ? { p: p, f: f } : null;
}
DS.funeralOf = function (s, who) { var w = whoOf(s, who); return w ? ((w.f && w.f.fn) || (w.p && w.p.fn) || null) : null; };
// 떠난 이의 겉: 이름 · 자리 · 가문 · 모습 · 나이 · 곳
function deadInfo(s, w) {
  var p = w.p, f = w.f, lord = !!(p && (p.k === 'c' || p.seat)), hid = f && f.f ? f.f : (p && p.d && p.d.fb) || 0, ch = hid ? chOf(s, hid) : null;
  var d = (p && p.d) || {}, why = d.why || (f && f.why) || '', age = p && p.age != null && isFinite(+p.age) ? Math.round(+p.age) : f && f.age != null && isFinite(+f.age) ? Math.round(+f.age) : null;
  return { lord: lord, head: !lord && !!ch, cls: lord ? ((p.snap || {}).cls || p.cls || '') : ch ? ch.cls : '', hid: lord ? 0 : hid,
    n: p ? K.nameOf(s, p.id) : str(f.ttl || f.n, 24), sx: p ? p.sx : '', look: p ? K.lookPid(s, p.id) : K.lookFallen(s, f),
    house: lord ? tryF(function () { return DS.houseName(s); }, '') : ch ? tryF(function () { return DS.flagName(ch.cls, s); }, '') : '',
    at: str(d.at || (f && f.at) || '', 16), why: why, nat: K.isNat(why), age: age, lw: str((p && p.lw) || (f && f.lw) || '', 24), b: f ? num(f.b, 0) : 0,
    tm: d.tm != null ? num(d.tm, 0) : f && f.tm != null ? num(f.tm, 0) : num(s.time, 0) };
}
// 가까움 (새 수치는 없다 — 이미 있는 것만 센다)
function closeOf(s, D, ch, b, party) {
  var sc = 0, Ca = DS.CLASSES[ch.cls], Cd = DS.CLASSES[D.cls];
  if (party.indexOf(ch.id) >= 0) sc += 2;
  if (Ca && Cd && Ca.fam && Ca.fam === Cd.fam) sc += 1;
  if (num(b.b, 0) >= 10) sc += 1;
  if (D.lord) sc += 2;
  return sc;
}
function sayHead(s, D, ch, b) {      // 다른 가문의 가주가 하는 한마디
  var sd = hsh(b.id || ch.id, D.tm), S = T.say;
  if (isMar(ch.cls)) return pick(S.mar, sd);
  if (b.gr && b.gr.k === 'grief') return pick(S.again, sd);
  if (b.q && S.quirk[b.q] && sd % 3 !== 0) return S.quirk[b.q];
  if (b.t && S.trait[b.t] && sd % 2 === 0) return S.trait[b.t];
  var ps = tryF(function () { return DS.mercPersona(b).say.mourn; }, null);
  return pick(ps && ps.length ? ps : S.house, sd);
}
// 장례를 치른다 (기록을 짓고 적는다). 이미 치렀으면 그 기록을 그대로 돌려준다. 돌려주는 것: fn 또는 null (대상이 아니다)
//   o.party: 그때 함께 싸우던 가문 번호들 (없으면 지금 출전) · o.dry: 적지 않고 짓기만
DS.funeralHold = function (s, who, o) {
  o = o || {};
  var w = whoOf(s, who); if (!w) return null;
  var p = w.p, f = w.f, had = (f && f.fn) || (p && p.fn); if (had && !o.dry) return had;
  var D = deadInfo(s, w); if (!D.lord && !D.head) return null;
  if (typeof o.house === 'string' && o.house) D.house = str(o.house, 16);      // 떠난 맹주의 가문 (뒤를 다른 가문이 이으면 맹주 가문의 이름이 바뀐다 — 그 전에 읽어 둔 것)
  var P = K.P(s), IN = [], OUT = [], seen = {}, hero = K.heroCh(s), party = Array.isArray(o.party) ? o.party : tryF(function () { return DS.partyIds(s); }, []), griefs = [];
  function uniq(n, alt) { return alt && alt !== n && IN.some(function (x) { return x.n === n; }) ? alt : n; }      // 같은 호를 쓰는 형제는 제 이름으로
  function addP(q, r, line) { if (!q || seen['p' + q.id] || q.id === (p && p.id)) return; seen['p' + q.id] = 1; if (q.m) seen['m' + q.m] = 1; if (q.c) seen['c' + q.c] = 1; IN.push({ pid: q.id, n: str(q.st === 'young' ? K.given(s, q.id) : uniq(K.nameOf(s, q.id), K.given(s, q.id)), 16), r: r, f: K.lookPid(s, q.id), s: line }); }
  var alive = function (q) { return q && (q.st === 'live' || q.st === 'young'); };
  if (p) {
    var sd0 = hsh(p.id, D.tm);
    var sp = P[p.sp] || P[p.lsp]; if (alive(sp) && (sp.sp === p.id || sp.lsp === p.id || p.sp === sp.id)) addP(sp, 'spouse', pick(T.say.spouse, sd0));
    tryF(function () { return DS.linKids(s, p.id); }, []).filter(alive).forEach(function (q, i) { addP(q, q.sx === 'f' ? 'dau' : 'son', q.st === 'young' ? pick(T.say.kid, sd0 + i) : pick(T.say[p.sx === 'f' ? 'mother' : 'father'], sd0 + i)); });
    (p.pa || []).map(function (x) { return P[x]; }).filter(alive).forEach(function (q, i) { addP(q, q.sx === 'f' ? 'mother' : 'father', pick(T.say.parent, sd0 + i)); });
    if (p.pa && p.pa.length) Object.keys(P).map(function (k) { return P[k]; }).filter(function (q) { return alive(q) && q.id !== p.id && (q.pa || []).some(function (x) { return p.pa.indexOf(x) >= 0; }); }).sort(function (a, b) { return a.id - b.id; }).forEach(function (q, i) { addP(q, q.sx === 'f' ? 'sis' : 'bro', q.st === 'young' ? pick(T.say.kid, sd0 + i + 1) : pick(T.say.sib, sd0 + i)); });
  }
  // 뒤를 이은 사람 · 같은 가문
  if (D.lord && hero && !hero.vac && hero.pid && P[hero.pid] && hero.pid !== (p && p.id)) {
    if (seen['p' + hero.pid]) IN.forEach(function (x) { if (x.pid === hero.pid && (x.r === 'son' || x.r === 'dau')) x.r = x.r === 'son' ? 'heirS' : 'heirD'; });
    else addP(P[hero.pid], 'heir', pick(T.say.heir, hsh(hero.pid, D.tm)));
  }
  if (D.head) { var nb = tryF(function () { return DS.bearer(s, chOf(s, D.hid), true); }, null); if (nb && !seen['m' + nb.id]) { seen['m' + nb.id] = 1; if (nb.pid) seen['p' + nb.pid] = 1; IN.push({ n: str(nb.ttl || nb.n, 16), r: 'next', f: K.lookMerc(s, nb), s: isMar(D.cls) ? pick(T.say.mar, hsh(nb.id, D.tm)) : pick(T.say.next, hsh(nb.id, D.tm)) }); } }
  if (D.lord && hero) (Array.isArray(s.mercs) ? s.mercs : []).filter(function (m) { return m && m.o === hero.id && !m.h && !seen['m' + m.id] && !(m.pid && seen['p' + m.pid]); }).slice(0, 2).forEach(function (m) { seen['m' + m.id] = 1; IN.push({ n: str(uniq(m.ttl || m.n, m.n), 16), r: 'house', f: K.lookMerc(s, m), s: pick(T.say.house, hsh(m.id, D.tm)) }); });
  // 맹주 (가주의 장례)
  if (D.head && hero && !hero.vac && !seen['c' + hero.id] && !(hero.pid && seen['p' + hero.pid])) { seen['c' + hero.id] = 1; IN.push({ n: str(tryF(function () { return DS.charName(hero, s); }, s.name), 16), r: 'lord', f: K.lookHero(s), s: pick(D.nat ? T.say.lordNat : T.say.lord, hsh(hero.id, D.tm)) }); }
  // 다른 가문의 가주: 가까운 차례로. 다친 이 · 먼 이 · 빈자리는 오지 못한다
  var heads = [];
  tryF(function () { return DS.charList(s); }, []).forEach(function (ch) {
    if (!ch || ch.id === s.hero || ch.id === D.hid) return;
    var b = tryF(function () { return DS.bearer(s, ch, true); }, null), hn = tryF(function () { return DS.flagName(ch.cls, s); }, '');
    if (!b) { heads.push({ ch: ch, hn: hn, sc: -1, w: 'empty' }); return; }
    if (seen['m' + b.id] || (b.pid && seen['p' + b.pid])) return;
    var sc = closeOf(s, D, ch, b, party);
    heads.push({ ch: ch, b: b, hn: hn, sc: sc, w: num(b.hp, 1) < 0.3 ? 'hurt' : sc <= 0 ? 'far' : '' });
  });
  heads.sort(function (a, b) { return b.sc - a.sc || a.ch.id - b.ch.id; });
  heads.forEach(function (h) {
    if (h.w) { var on = h.b ? str(h.b.ttl || h.b.n, 16) : str(h.hn, 16); if (h.b && IN.some(function (x) { return x.n === on; })) return;      // 온 이와 이름이 같은 이는 「오지 못한 이」에 적지 않는다 (같은 이름이 두 줄에 나와 헷갈리지 않게)
      OUT.push({ n: on, w: h.w, sc: h.w === 'hurt' ? 9 : h.w === 'far' ? 5 : 1 }); return; }
    var near = party.indexOf(h.ch.id) >= 0;      // 같은 출전에서 함께 싸우던 가주
    IN.push({ n: str(h.b.ttl || h.b.n, 16), r: 'head', h: str(h.hn, 16), f: K.lookMerc(s, h.b), s: sayHead(s, D, h.ch, h.b), g: near && !D.nat && !h.b.gr ? h.b.id : 0 });
  });
  OUT.sort(function (a, b) { return b.sc - a.sc; });
  var cut = IN.slice(DS.FUN.inMax); IN = IN.slice(0, DS.FUN.inMax); OUT = OUT.slice(0, DS.FUN.outMax).map(function (x) { return { n: x.n, w: x.w }; });
  // 묘비에 새긴 한 줄
  var E = T.epi, sdE = hsh((p && p.id) || (f && f.id) || 1, D.tm + 7), ep = D.nat ? pick(E.nat, sdE) : D.b >= 30 && sdE % 2 ? fill(E.many, { b: D.b }) : fill(pick(D.lord ? E.lord : E.head, sdE), { at: D.at || '싸움터', h: D.house || '가문' });
  if (!D.at && !D.nat && /싸움터에서/.test(ep)) ep = D.lord ? E.lord[0] : fill(E.head[0], { h: D.house || '가문' });
  var rec = { y: K.yrOf(D.tm), at: p && p.st === 'coffin' ? 'coffin' : 'grave', hn: str(D.house, 16), ep: str(ep, 40),
    in: IN.map(function (x) { var r = { n: x.n, r: x.r }; if (x.h) r.h = x.h; if (x.f) r.f = x.f; if (x.s) r.s = str(x.s, 40); return r; }), out: OUT };
  var cy = tryF(function () { return DS.calNow(s).yr; }, 0); if (cy >= 1) rec.y = Math.round(cy);
  if (o.dry) return rec;
  // 가까웠던 가주의 비탄 (이미 있는 비탄 · 한 판) — 장면을 보든 말든 같다
  IN.forEach(function (x) { if (!x.g) return; var m = K.mercOf(s, x.g); if (m && !m.gr && DS.LIN_MOOD && DS.LIN_MOOD.grief) { m.gr = { k: 'grief', n: DS.FUN.grief }; griefs.push(x.n); } });
  if (griefs.length) rec.gr = griefs.slice(0, 3);
  if (f) f.fn = rec; else p.fn = rec;      // 추모 기록이 있으면 거기에 (가계 기록의 줄은 오래되면 걷힌다)
  funTrim(s);
  return rec;
};
// 모습과 말은 가장 가까운 장례 몇 개만 (저장이 불지 않게). 이름과 사이는 남는다
function allFn(s) {
  var out = [], P = K.P(s), k;
  for (k in P) if (P[k] && P[k].fn && typeof P[k].fn === 'object') out.push({ fn: P[k].fn, tm: num(P[k].d && P[k].d.tm, 0) });
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && f.fn && typeof f.fn === 'object') out.push({ fn: f.fn, tm: num(f.tm, 0) }); });
  return out.sort(function (a, b) { return a.tm - b.tm || num(a.fn.y, 0) - num(b.fn.y, 0); });
}
function funTrim(s) { var a = allFn(s); a.slice(0, Math.max(0, a.length - DS.FUN.full)).forEach(function (x) { (x.fn.in || []).forEach(function (r) { delete r.f; delete r.s; }); delete x.fn.gr; }); }
// 저장 손보기 (film.js 의 DS.cnFix 가 부른다): 깨진 장례 칸은 걷는다
var REL = T.rel, WHY = T.why;
function fnFix(fn) {
  if (!fn || typeof fn !== 'object' || Array.isArray(fn)) return null;
  var IN = (Array.isArray(fn.in) ? fn.in : []).filter(function (x) { return x && typeof x === 'object' && typeof x.n === 'string' && x.n && own(REL, x.r); }).slice(0, DS.FUN.inMax).map(function (x) { var r = { n: str(x.n, 16), r: x.r }, lk = K.lookFix(x.f); if (typeof x.h === 'string' && x.h) r.h = str(x.h, 16); if (lk) r.f = lk; if (typeof x.s === 'string' && x.s) r.s = str(x.s, 40); return r; });
  var OUT = (Array.isArray(fn.out) ? fn.out : []).filter(function (x) { return x && typeof x === 'object' && typeof x.n === 'string' && x.n && own(WHY, x.w); }).slice(0, DS.FUN.outMax).map(function (x) { return { n: str(x.n, 16), w: x.w }; });
  var o = { y: Math.max(1, Math.round(num(fn.y, 1))), at: fn.at === 'coffin' ? 'coffin' : 'grave', hn: str(fn.hn, 16), ep: str(fn.ep, 40), in: IN, out: OUT };
  if (Array.isArray(fn.gr)) { var g = fn.gr.filter(function (x) { return typeof x === 'string' && x; }).slice(0, 3).map(function (x) { return str(x, 16); }); if (g.length) o.gr = g; }
  return o;
}
DS.funFix = function (s) {
  var P = K.P(s), k;
  for (k in P) if (P[k] && P[k].fn != null) { var a = fnFix(P[k].fn); if (a) P[k].fn = a; else delete P[k].fn; }
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && f.fn != null) { var b = fnFix(f.fn); if (b) f.fn = b; else delete f.fn; } });
  funTrim(s);
};
// 사이를 적는 말 (가주는 가문 이름과 함께)
function relText(x) { return x.r === 'head' && x.h ? x.h + ' ' + REL.head : (REL[x.r] || ''); }
DS.funeralRel = relText;

// ── 화면 (브라우저에서만) ──
var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function A(n) { try { var Au = DS.Audio; Au.sfx(Au.has && !Au.has(n) ? 'star' : n); } catch (x) {} }
function calm() { return !!(U.calm && U.calm()); }
function sceneOn() { return (DS.cineMode ? DS.cineMode() : 'full') !== 'off' && (!G.quiet || !!DS.funeralForce); }
var cur = null;
// 장례 장면. who = { pid } | { f } | { mid }. 치른 적이 없으면 먼저 치른다(기록 · 비탄). 돌려주는 것: 창 (대상이 아니면 null — cb 는 바로 불린다)
DS.funeral = function (who, cb, opt) {
  opt = opt || {};
  var s = G.save, w = whoOf(s, who), rec = w ? DS.funeralHold(s, who, opt) : null;
  if (!rec) { if (cb) cb(); return null; }
  var D = deadInfo(s, w), cm = calm(), fast = (DS.cineMode ? DS.cineMode() : 'full') === 'short', step = cm ? 0 : fast ? 260 : 620;
  if (rec.hn) D.house = rec.hn;
  var sub = [fill(T.yr, { y: U.fmtN ? U.fmtN(rec.y) : rec.y }), D.at && D.age != null ? fill(T.atAge, D) : D.at ? fill(T.at, D) : D.age != null ? fill(T.age, D) : ''].filter(Boolean).join(' · ');
  var rows = rec.in.map(function (x, i) { return '<li class="fu-p" style="--i:' + i + '">' + K.por(x.f, 'sm') + '<div class="fu-pt"><b>' + esc(x.n) + '</b><small>' + esc(relText(x)) + '</small>' + (x.s ? '<q>' + esc(x.s) + '</q>' : '') + '</div></li>'; }).join('');
  var outs = rec.out.map(function (x) { return '<li><b>' + esc(x.n) + '</b><small>' + esc(WHY[x.w] || '') + '</small></li>'; }).join('');
  if (cur) { try { cur.close(); } catch (x) {} }
  var o = U.overlay('<div class="fun at-' + rec.at + (cm ? ' calm' : '') + (D.nat ? ' nat' : '') + '"><div class="fu-bg" aria-hidden="true"></div><i class="fu-veil" aria-hidden="true"></i>' +
    '<div class="fu-in"><header class="fu-h"><p class="fu-eye">' + esc(T.eye) + '</p>' +
    '<div class="fu-dead"><span class="fu-box" aria-hidden="true"><i class="fu-cdl l"></i><i class="fu-' + (rec.at === 'coffin' ? 'cof' : 'grv') + '"></i><i class="fu-cdl r"></i></span>' + K.por(D.look && [D.look[0], D.look[1], D.look[2], (D.look[3] | 2) | (D.lord ? 1 : 0)], 'big') + '</div>' +
    '<h2 class="fu-n">' + esc(D.n) + '</h2><p class="fu-r">' + esc(D.lord ? T.lord + (D.house ? ', ' + D.house : '') : fill(T.head, { h: D.house || '가문' })) + '</p>' + (sub ? '<p class="fu-sub">' + esc(sub) + '</p>' : '') +
    '<p class="fu-how">' + esc(rec.at === 'coffin' ? T.coffin : T.grave) + '</p>' +
    (D.lw ? '<p class="fu-lw"><small>' + esc(T.lw) + '</small><q>「' + esc(D.lw) + '」</q></p>' : '') + '</header>' +
    '<div class="fu-list"><section class="fu-s in"><h4>' + esc(T.came) + (rec.in.length ? ' <b class="num">' + rec.in.length + '</b>' : '') + '</h4>' + (rows ? '<ul class="fu-ps">' + rows + '</ul>' : '<p class="fu-none">' + esc(T.none) + '</p>') + '</section>' +
    (outs ? '<section class="fu-s out" style="--i:' + rec.in.length + '"><h4>' + esc(T.away) + '</h4><ul class="fu-os">' + outs + '</ul></section>' : '') +
    '<section class="fu-s ep" style="--i:' + (rec.in.length + 1) + '"><h4>' + esc(T.ep) + '</h4><q class="fu-ep">' + esc(rec.ep) + '</q>' +
    (rec.gr && rec.gr.length && !opt.replay ? '<p class="fu-gr">' + esc(fill(T.grief, { a: rec.gr.join(', ') })) + '</p>' : '') + '</section></div>' +
    '<footer class="fu-f"><small class="fu-tap" aria-hidden="true">' + esc(T.tap) + '</small><button class="btn gold wide" data-close>' + esc(T.send) + '</button></footer></div></div>', 'modal funov');
  o.classList.add('nodismiss');
  var el = o.querySelector('.fun'), bg = el.querySelector('.fu-bg'), t0 = performance.now(), timers = [], shown = cm ? 99 : 0, total = rec.in.length + 2;
  el.style.setProperty('--step', step + 'ms');
  K.hydrate(el);
  try { var r = bg.getBoundingClientRect(), cv = DS.sceneBack ? DS.sceneBack(D.nat ? 'elder' : 'death', Math.max(240, Math.min(560, Math.round(r.width || 390))), Math.max(160, Math.min(420, Math.round(r.height || 300)))) : null; if (cv) bg.appendChild(cv); } catch (x) {}
  var bgm = false;
  try { if (!G.mournOn && !opt.replay) { DS.Audio.bgm('mourn'); bgm = true; } } catch (x) {}
  A('mourn');
  function reveal(all) { if (all) { timers.forEach(clearTimeout); timers = []; shown = 99; el.classList.add('all'); } }
  if (cm) el.classList.add('all');
  else { for (var i = 0; i < Math.min(total, 10); i++) timers.push(setTimeout((function (n) { return function () { shown = Math.max(shown, n + 1); if (n < rec.in.length && n % 2 === 0) A('tick'); if (n + 1 >= total) el.classList.add('all'); }; })(i), 700 + step * (i + 1))); el.classList.add('run'); }
  o.addEventListener('click', function (e) { if (e.target.closest('button')) return; if (performance.now() - t0 < 500) return; reveal(true); });
  o.onclose = function () {
    timers.forEach(clearTimeout); if (cur === o) cur = null;
    if (bgm) { try { if (!G.scn && !G.ending && G.zone && !G.mournOn) DS.Audio.bgm(DS.Audio.zoneTrack(G.zone)); } catch (x) {} }
    if (cb) { var f = cb; cb = null; f(); }
  };
  o.fun = { rec: rec, info: function () { return { n: D.n, lord: D.lord, at: rec.at, in: rec.in.length, out: rec.out.length, all: el.classList.contains('all'), calm: cm }; }, all: function () { reveal(true); } };
  cur = o;
  return o;
};
DS.funeralInfo = function () { return cur && cur.isConnected ? cur.fun.info() : null; };      // 시험용
// ── 언제 열리나: 가계도 사건을 넘기는 자리(game.js lineageFlush)의 끝에 붙는다 ──
// 막 떠난 가주: 추모 기록에 가주로 남았고(f.f) 아직 장례를 치르지 않았으며, 떠난 지 오래지 않은 이 (놀이 시간 DS.FUN.late 초 안).
//   평화의 창에서 떠난 이는 여기 들지 않는다 (그 창이 다룬다): 이 대의 장을 연 때(eg.t0)보다 뒤 · 이 세션에서 그 창을 닫은 때보다 뒤에 떠난 이만.
var passEnd = { s: null, tm: 0 };
var tried = new WeakSet();      // 기록을 남기려다 못 남긴 줄 (같은 줄을 들판에서 거듭 다시 묻지 않는다)
function dueHeads(s) {
  if (!s) return [];
  var now = num(s.time, 0), t0 = s.eg && num(s.eg.gen, 1) > 1 ? num(s.eg.t0, 0) : -1, t1 = passEnd.s === s ? passEnd.tm : -1, P = K.P(s);
  return (Array.isArray(s.fallen) ? s.fallen : []).filter(function (f) { return f && typeof f === 'object' && f.f && !f.fn && !tried.has(f) && f.tm != null && isFinite(+f.tm) && +f.tm > t0 && +f.tm > t1 && now - (+f.tm) <= DS.FUN.late && !(f.pid && P[f.pid] && P[f.pid].fn); });
}
DS.funeralDue = function () { var s = G.save; if (!s || G.stand || (DS.egPassOn && DS.egPassOn(s))) return false; return dueHeads(s).length > 0; };
function lapsed(s, pid) { var lg = s.lin && Array.isArray(s.lin.log) ? s.lin.log : []; for (var i = lg.length - 1; i >= Math.max(0, lg.length - 12); i--) if (lg[i] && lg[i].t === 'lapse' && lg[i].b === pid) return true; return false; }
// lineageFlush(cb) 의 cb 를 감싼다: 원래 창이 모두 끝난 뒤 장례 → 원래 cb. 장면은 한 번에 둘까지 (맹주 먼저 · 그다음 등급이 높은 가주) — 나머지는 기록만
DS.funeralWrap = function (cb, mine) {
  var s = G.save; if (!s || !s.lin || G.stand) return cb;
  //   party: 그 싸움터에 함께 있던 가문들 (싸움터가 없으면 지금 출전) · house0: 떠난 맹주의 가문 이름 (뒤를 다른 가문이 이으면 바뀐다)
  var lords = [], hero = K.heroCh(s), party = tryF(function () { var us = G.sim && G.sim.units ? G.sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && u.ch; }).map(function (u) { return +u.ch; }) : []; return us.length ? us : DS.partyIds(s).slice(); }, []), house0 = tryF(function () { return DS.houseName(s); }, '');
  if (hero && hero.vac && hero.vac.pid) lords.push(hero.vac.pid);
  (G.lineageQ || []).forEach(function (e) { if (e && e.t === 'death' && e.k === 'c' && e.a && lords.indexOf(e.a) < 0) lords.push(e.a); });
  return function () {
    var list = [], P = K.P(s), show = [];
    lords.forEach(function (pid) { var p = P[pid]; if (!p || p.fn || p.st === 'live' || p.st === 'young') return; if (lapsed(s, pid)) return; list.push({ pid: pid }); });
    dueHeads(s).sort(function (a, b) { return num(b.g, 0) - num(a.g, 0); }).forEach(function (f) { list.push({ f: f }); });
    list.forEach(function (who) { var rec = tryF(function () { return DS.funeralHold(s, who, { party: party, house: who.pid ? house0 : '' }); }, null); if (who.f) tried.add(who.f); if (rec && show.length < DS.FUN.scenes) show.push(who); });
    if (list.length) { try { if (U.persist) U.persist(); } catch (x) {} }
    if (!show.length || !sceneOn()) { if (cb) cb(); return; }
    var i = 0; (function next() { if (i >= show.length) { if (cb) cb(); return; } DS.funeral(show[i++], next); })();
  };
};
// 평화의 창을 닫은 때를 적어 둔다 (그 창에서 떠난 이는 위의 「막 떠난 가주」에 들지 않는다)
var ec0 = DS.egClose;
if (ec0) DS.egClose = function (s) { var r = ec0.apply(this, arguments); try { if (r && s) passEnd = { s: s, tm: num(s.time, 0) }; } catch (x) {} return r; };
// 인물 창(가계도)의 한 줄: 「장례에 온 이」 (ui.js lgCard 가 부른다)
function namesHtml(rec) { return rec.in.map(function (x) { var r = relText(x); return esc(x.n) + (r ? ' <i class="own">(' + esc(r) + ')</i>' : ''); }).join(', '); }
function dlHtml(rec, key) {
  var h = '';
  if (rec.in.length) h += '<dt>' + esc(T.came) + '</dt><dd class="fu-dd">' + namesHtml(rec) + '</dd>';
  if (rec.out.length) h += '<dt>' + esc(T.away) + '</dt><dd class="fu-dd">' + rec.out.map(function (x) { return esc(x.n); }).join(', ') + '</dd>';
  if (rec.ep) h += '<dt>' + esc(T.ep) + '</dt><dd class="fu-dd">' + esc(rec.ep) + (key && rec.in.some(function (x) { return x.f; }) ? ' <button class="fu-re" data-funeral="' + esc(key) + '">' + esc(T.again) + '</button>' : '') + '</dd>';
  return h;
}
DS.funeralDl = function (s, pid) { var rec = tryF(function () { return fnFix(DS.funeralOf(s, { pid: pid })); }, null); return rec ? dlHtml(rec, 'p' + pid) : ''; };
DS.funeralPole = function (s, e) { if (!e) return ''; var who = e.pid ? { pid: e.pid } : e.mid ? { mid: e.mid } : null, rec = who ? tryF(function () { return fnFix(DS.funeralOf(s, who)); }, null) : null; return rec ? dlHtml(rec, e.pid ? 'p' + e.pid : 'm' + e.mid) : ''; };
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-funeral]'); if (!b || !G.save) return;
  e.stopPropagation(); A('press');
  var k = b.dataset.funeral, id = +k.slice(1); DS.funeral(k[0] === 'p' ? { pid: id } : { mid: id }, null, { replay: 1 });
});
})();
