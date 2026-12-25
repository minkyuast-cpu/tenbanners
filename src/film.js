// 전민 2.16.0 「연대기 영상」: 한 대가 끝나면 그 대의 큰일을 장면으로 이어 보여 준다.
//   무엇을: 맹주가 깃발을 든 일 · 혼인 · 출생 · 아팠던 이별 · 뒤를 이은 일 · 합일 · 큰 적을 쓰러뜨린 일 · 전설 · 마지막 물결. 저장의 진짜 기록(save.lin.log · lin.P · fallen · gh · eg.hist)에서만 고른다.
//   고르기: 사건마다 점수(SCORE)를 매기고, 종류마다 상한(CAP)을 두고, 높은 것부터 많아야 12장면. 그다음 일어난 차례로 늘어놓는다.
//   장면: 일이 벌어진 곳의 배경(view.js DS.sceneBack · 싸움터는 DS.cardArt) + 그 사람들의 초상 + 기록에서 지은 한두 줄. 앞에 제목 카드(「n대째, ○○의 시대」), 끝에 맺음 카드.
//   언제: 1대째의 엔딩(기록 포스터를 닫은 바로 뒤) · 「다음 세대의 장」을 마쳤을 때(닫는 글 뒤). 설정 「사건 연출」이 끔이면 저절로 뜨지 않는다 (다시 보기는 된다). 조용한 시험(G.quiet)도 저절로 뜨지 않는다.
//   다시 보기: 가문사(saga.js)의 대마다 「영상」 단추. 밖에서 부르는 문: DS.chronFilm(save, gen, cb) · DS.chronFilmGens(save).
//   굳히기: 가계 기록은 300칸이라 옛 대의 사건이 밀려 나간다. 대가 끝날 때(엔딩 · 다음 세대의 장을 열 때) 그 대의 영상 대본을 save.film.g[대] 에 작게 굳혀 둔다 (장면마다 이름 · 모습 이름 · 숫자뿐 · 많아야 12대).
//     기록이 아직 남아 있으면 볼 때마다 새로 짓고(마지막 물결 같은 늦은 기록이 붙는다), 더 짧아졌으면 굳힌 것을 쓴다.
//   save.film = { v: 1, g: { 대: 대본 }, bk: [큰 적을 쓰러뜨린 기록 { g, sid, b, n, f, tm }] }  (없어도 된다 · DS.cnFix 가 살핀다)
//   규칙은 바꾸지 않는다. 난수도 쓰지 않는다 (같은 저장이면 같은 영상).
//   위쪽은 순수 함수 (Node 시험도 부른다). 「── 화면」 아래는 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

// ── 글: 화면에 뜨는 말은 모두 여기 ──
var T = DS.FILM_TXT = {
  eye: '가문 연대기', title: '{g}대째, {a}의 시대', span: '가문력 {a}~{b}년', span1: '가문력 {a}년', yr: '가문력 {y}년',
  endH: '{g}대째의 끝', endSay: ['이야기는 다음 대로 넘어간다.', '깃발은 다음 손으로 건너간다.', '다음 대가 이 뒤를 잇는다.'],
  fast: '빠르게', slow: '보통으로', skip: '건너뛰기', close: '닫는다', again: '다시 본다', tap: '누르면 다음 장면',
  btn: '영상', btnA: '{g}대째 연대기 영상 보기', none: '이 대의 기록이 남아 있지 않다',
  k: { rise: '맹주', wed: '혼인', birth: '출생', death: '이별', nat: '천수', heir: '잇다', lapse: '끊긴 대', fuse: '합일', boss: '큰 싸움', stand: '마지막 물결', hand: '넘겨줌', recall: '돌아온 이', adult: '성년', head: '새 가주', legend: '전설' },
  rise: '{a}{이가} {h}의 깃발을 들었다.', riseHeir: '{a}{이가} {b}의 뒤를 이어 깃발을 들었다.', riseAge: '그때 {age}살이었다.', rise2: ['열 가문이 그 깃발 아래 모였다.', '갈 길은 멀었고 고리는 하나도 없었다.', '깃대는 생각보다 무거웠다.'],
  carry: '{a}{이가} 앞 대에 이어 깃발을 지켰다.', carry2: ['같은 길을 한 번 더 걸었다.', '길은 같아도 적은 더 거셌다.'],
  wed: '{a}{과와} {b}{이가} 성당에서 손을 잡았다.', wedRe: '{a}{이가} {b}{과와} 다시 짝을 이루었다.', wed2: ['종이 세 번 울렸다.', '두 집이 한 상에 앉았다.', '그날은 아무도 싸우지 않았다.'],
  birth: '{b}의 집에 {a}{이가} 태어났다.', birthNo: '{a}{이가} 태어났다.', birth2: ['울음소리가 마을 끝까지 갔다.', '집에 웃음이 하나 늘었다.', '이름은 사흘을 고민해 지었다.'],
  death: '{a}{이가} {at}에서 쓰러졌다.', deathLord: '맹주 {a}{이가} {at}에서 쓰러졌다.', deathHead: '{h}의 가주 {a}{이가} {at}에서 쓰러졌다.',
  lw: '마지막 말은 「{lw}」였다.', fn: '장례에 {n}명이 왔다.', fnBy: '{b}{이가} 끝까지 곁을 지켰다.', death2: ['이름은 깃대에 새겼다.', '빈자리는 오래 비어 있었다.'],
  nat: '{a}{이가} {age}살에 천수를 누리고 눈을 감았다.', natNoAge: '{a}{이가} 천수를 누리고 눈을 감았다.', nat2: ['긴 하루를 다 살고 잠들었다.', '웃는 얼굴이었다고 한다.'],
  heir: '{a}{이가} {b}의 뒤를 이어 맹주가 되었다.', heirNo: '{a}{이가} 새 맹주가 되었다.', heir2: ['깃발은 내려가지 않았다.', '할 일도 함께 넘겨받았다.', '첫날부터 할 일이 많았다.'],
  lapse: '이을 사람이 없어 스무 해가 흘렀다.', lapse2: '그래도 {a}{이가} 깃발을 다시 올렸다.',
  fuse3: '{a}, {b}, {c}{이가} 한 몸이 되었다.', fuse1: '{a}{이가} 합일했다.', fuse2: ['세 이름이 한 깃발 아래 섰다.', '셋의 힘이 하나로 묶였다.'],
  boss: '{a}{이가} {b}{을를} 쓰러뜨렸다.', bossNo: '{b}{이가} 쓰러졌다.', bossAt: '{at}의 일이다.', king: ['문은 한 뼘 열려 있고 북쪽 하늘이 걷혔다.', '서른두 판의 끝이었다.'],
  stand: '어스름의 문 앞에서 물결을 {w}번 막았다.', stand0: '어스름의 문 앞에서 끝까지 버텼다.', stand2: '그 덕에 평화가 {yw} 이어졌다.',
  hand: '{a}{이가} {b}에게 집안을 넘겨주었다.', hand2: ['살아서 넘긴 깃대였다.', '넘긴 손은 떨리지 않았다.'],
  recall: '{a}{이가} 이름을 듣고 돌아왔다.', recall2: ['새벽에 부른 이름이었다.'],
  adult: '{a}{이가} 어른이 되어 가문에 섰다.', adult2: ['키가 깃대의 절반을 넘었다.'],
  head: '{h}의 가주를 {a}{이가} 이었다.', head2: ['문패는 그대로 걸려 있다.'],
  legend: '전설 {a}{을를} 손에 넣었다.', legendAt: '{at}에서 찾았다.',
  end: { born: '태어난 아이', lost: '잃은 사람', wed: '혼인', wave: '막은 물결', sc: '장면' }, unitP: '명', unitN: '번', unitS: '개'
};
var SCORE = { rise: 100, deathLord: 92, lapse: 86, heir: 82, boss30: 78, stand: 76, natLord: 74, hand: 70, fuse: 66, deathHead: 62, deathKin: 56, recall: 46, wed: 42, legend: 40, natHead: 40, birth: 36, natKin: 36, bossK: 38, boss: 28, death: 26, adultKin: 24, wedRe: 20, head: 20, adult: 16, nat: 14 };
var CAP = { birth: 3, wed: 2, death: 4, nat: 2, heir: 3, head: 1, adult: 1, boss: 3, legend: 1, fuse: 2, recall: 1, hand: 2, lapse: 2, stand: 1 };
DS.FILM = { max: 12, min: 3, keep: 12, bk: 24, score: SCORE, cap: CAP };      // max: 한 영상의 장면 · min: 이보다 적으면 영상이 없다 · keep: 굳혀 두는 대 · bk: 큰 적 기록

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function str(v, n) { return typeof v === 'string' ? Array.from(v).slice(0, n || 40).join('') : ''; }
function tryF(f, d) { try { var v = f(); return v == null ? d : v; } catch (x) { return d; } }
function YR() { return (DS.AGE && +DS.AGE.year) || 600; }
function yrOf(t) { return Math.max(1, Math.floor(num(t, 0) / YR()) + 1); }
function bat(w) { w = String(w == null ? '' : w).replace(/[」』"'\)\]\s.]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); }); }
function pick(a, seed) { if (!(a instanceof Array)) return a || ''; return a.length ? a[Math.abs(Math.floor(num(seed, 0))) % a.length] : ''; }
function isNat(why) { return /천수|돌아감/.test(String(why || '')); }
function P_(s) { return (s && s.lin && s.lin.P && typeof s.lin.P === 'object') ? s.lin.P : {}; }
function mercOf(s, id) { var a = Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function heroCh(s) { var h = s && s.chars && own(s.chars, s.hero) ? s.chars[s.hero] : null; return h && typeof h === 'object' ? h : null; }
function film0(s) { if (!s.film || typeof s.film !== 'object' || Array.isArray(s.film)) s.film = { v: 1, g: {}, bk: [] }; if (!s.film.g || typeof s.film.g !== 'object' || Array.isArray(s.film.g)) s.film.g = {}; if (!Array.isArray(s.film.bk)) s.film.bk = []; return s.film; }

// ── 사람: 이름과 모습 (영상 · 장례 · 컷인이 같이 쓴다 — DS.cnKit) ──
//   모습 = [그림 이름, 빛깔, 등급(테), 깃(1 맹주 · 2 떠난 이)] — 그대로 저장에 굳힐 수 있는 작은 꼴
function nameOf(s, pid) {
  var P = P_(s), p = P[pid], h = heroCh(s); if (!p) return '';
  if (h && !h.vac && h.pid === pid) return tryF(function () { return DS.charName(h, s); }, '') || str(s.name, 16);
  return str(tryF(function () { return DS.linName(s, pid); }, '') || p.ttl || p.n || '', 24);
}
function given(s, pid) { var p = P_(s)[pid]; if (!p) return ''; return (p.gv || p.hb) && typeof p.n === 'string' && p.n ? str(p.n, 16) : nameOf(s, pid); }      // 아이 · 짝: 제 이름
function goneLook(o) {
  var M = o.type && DS.MERCS ? DS.MERCS[o.type] : null;
  if (o.cls && DS.CLASSES[o.cls] && !(M && DS.keepsBody && DS.keepsBody(o))) return [DS.dressName(DS.lookName(o.cls, DS.tierOfL(o.L || 1)), { x: o.x || '', v: o.v || 0 }), ''];
  if (!M) return null;
  return M.big ? [M.sprite, M.pal || ''] : [o.type + '_' + (o.g || 1) + '_' + (o.v || 0), ''];
}
function lookMerc(s, m, dead) {
  if (!m) return null;
  var pl = tryF(function () { return DS.personLook(m, s); }, null); if (!pl) return null;
  return [pl[0], pl[1] || '', DS.gradeNum ? DS.gradeNum(m.g) : 0, dead ? 2 : 0];
}
function lookHero(s) { var h = heroCh(s); if (!h) return null; return [tryF(function () { return DS.charSprite(h, s); }, '') || DS.lookName(h.cls, DS.tierOfL(h.L || 1)), '', tryF(function () { return DS.gradeOfCh(s, h); }, 3), 1]; }
function lookPid(s, pid) {
  var P = P_(s), p = P[pid], h = heroCh(s); if (!p) return null;
  var lord = p.k === 'c' || !!p.seat, dead = !(p.st === 'live' || p.st === 'young');
  if (h && !h.vac && h.pid === pid) return lookHero(s);
  var m = p.st === 'live' && p.m ? mercOf(s, p.m) : null;
  if (m && m.pid === p.id) { var lm = lookMerc(s, m); if (lm) { if (lord) lm[3] |= 1; return lm; } }
  var sn = p.snap || p.ya || {}, cls = sn.cls || (p.k === 'c' ? p.cls : '') || '', L = num(sn.L || p.L, 1), v = num(sn.v || p.v, 0) | 0, type = sn.type || p.type || '', g = p.g || sn.g || 0;
  var fb = p.d && p.d.fb && s.chars && s.chars[p.d.fb] ? s.chars[p.d.fb].cls : '', lk = null;
  if (cls && DS.CLASSES[cls]) lk = [DS.dressName(DS.lookName(cls, DS.tierOfL(L)), { x: p.sx || '', v: v }), ''];
  else lk = tryF(function () { return goneLook({ type: type, g: g, v: v, L: L, cls: fb, x: p.sx || '' }); }, null);
  if (!lk) return null;
  if (p.st === 'young') lk[0] = tryF(function () { return DS.dressName(String(lk[0]).split('#')[0], { g: 'child', x: p.sx || '', v: v }); }, lk[0]);
  return [lk[0], lk[1], DS.gradeNum ? DS.gradeNum(g || (p.k === 'c' ? DS.CAST_G || 3 : 0)) : 0, (lord ? 1 : 0) | (dead ? 2 : 0)];
}
function lookFallen(s, f) {      // 추모 기록(가계 기록이 없는 가주 등)의 모습
  if (!f) return null;
  var cls = f.f && s.chars && s.chars[f.f] ? s.chars[f.f].cls : (f.cast && DS.CLASSES[f.cast] ? f.cast : '');
  var lk = tryF(function () { return goneLook({ type: f.type, g: f.g, v: f.v || 0, L: f.L || 1, cls: cls }); }, null);
  return lk ? [lk[0], lk[1], DS.gradeNum ? DS.gradeNum(f.g) : 0, 2] : null;
}
var LOOK_OK = /^[\w#=.,+~:-]{1,90}$/;
function lookFix(f) {      // 저장에서 읽은 모습 (깨졌으면 null)
  if (!Array.isArray(f) || typeof f[0] !== 'string' || !LOOK_OK.test(f[0])) return null;
  var pal = typeof f[1] === 'string' && /^[\w:.-]{0,24}$/.test(f[1]) ? f[1] : '';
  return [f[0], pal, Math.max(0, Math.min(5, Math.round(num(f[2], 0)))), Math.max(0, Math.min(3, Math.round(num(f[3], 0))))];
}
DS.cnKit = { nameOf: nameOf, given: given, lookPid: lookPid, lookMerc: lookMerc, lookHero: lookHero, lookFallen: lookFallen, lookFix: lookFix, fill: fill, pick: pick, yrOf: yrOf, isNat: isNat, str: str, num: num, tryF: tryF, own: own, mercOf: mercOf, heroCh: heroCh, P: P_ };

// ── 대의 경계 (가문사 saga.js 와 같은 셈): 마지막 물결 기록(사건 'stand', x.g) 바로 뒤가 다음 대. 없으면 장을 연 때(eg.t0)와 대마다 걸린 시간(hist.t)으로 거꾸로 ──
function logOf(s) { return (s && s.lin && Array.isArray(s.lin.log) ? s.lin.log : []).filter(function (x) { return x && typeof x === 'object' && typeof x.t === 'string'; }); }
function bounds(s, lg, G) {
  var e = s.eg || {}, hist = Array.isArray(e.hist) ? e.hist : [], B = [0, 0], Tm = [0, 0], st = {}, startTm = [], g, i;
  lg.forEach(function (ev, k) { if (ev.t === 'stand' && ev.x && +ev.x.g >= 1) st[Math.round(+ev.x.g)] = k; });
  startTm[G] = G > 1 ? num(e.t0, 0) : 0;
  for (g = G - 1; g >= 2; g--) { var h = hist.filter(function (x) { return x && +x.g === g; })[0]; startTm[g] = Math.max(0, startTm[g + 1] - (h ? num(h.t, 0) : 0)); }
  for (g = 2; g <= G; g++) {
    var b;
    if (st[g - 1] != null) { b = st[g - 1] + 1; Tm[g] = num(lg[st[g - 1]].tm, startTm[g]); }
    else { b = lg.length; for (i = B[g - 1]; i < lg.length; i++) if (num(lg[i].tm, 0) >= startTm[g]) { b = i; break; } Tm[g] = startTm[g]; }
    B[g] = Math.max(b, B[g - 1]); Tm[g] = Math.max(num(Tm[g], 0), Tm[g - 1]);
  }
  B[G + 1] = lg.length; Tm[G + 1] = Math.max(num(s.time, 0), Tm[G]);
  return { B: B, Tm: Tm };
}
function genNow(s) { return Math.max(1, Math.round(num(s && s.eg && s.eg.gen, 1))); }
// 끝난 대인가: 앞선 대는 모두 · 지금 대는 서른두 판을 마치고 다음 장을 아직 열지 않았을 때
function genDone(s, g) {
  var G = genNow(s); if (g < G) return true; if (g > G) return false;
  var last = (DS.EG && DS.EG.last) || 32;
  if (!(s.cleared && s.cleared[last])) return false;
  return !(s.eg && s.eg.on);
}
function bossOf(sid) {
  var sc = tryF(function () { return DS.scn(sid); }, null), B = DS.BOSSES || {}, k = sc && sc.boss, b = k && B[k];
  if (!b) return null;
  if (sid === ((DS.EG && DS.EG.last) || 32) && b.phase2 && B[b.phase2]) { k = b.phase2; b = B[k]; }
  return { key: k, name: b.name || '', at: sc.name || '' };
}
// 큰 적을 쓰러뜨린 기록 (cutin.js 가 싸움터에서 적는다): 대마다 판 번호가 높은 것 넷까지
DS.filmBossKill = function (s, o) {
  if (!s || !o || !(+o.sid >= 1) || typeof o.b !== 'string') return false;
  var F = film0(s), g = genNow(s), sid = Math.round(+o.sid), rec = { g: g, sid: sid, b: str(o.b, 24), n: str(o.n, 24), tm: Math.round(num(s.time, 0)) }, lk = lookFix(o.f);
  if (lk) rec.f = lk;
  F.bk = F.bk.filter(function (r) { return !(r && r.g === g && r.sid === sid); });
  F.bk.push(rec);
  var mine = F.bk.filter(function (r) { return r.g === g; }).sort(function (a, b) { return b.sid - a.sid; }).slice(0, 4);
  F.bk = F.bk.filter(function (r) { return r.g !== g; }).concat(mine).sort(function (a, b) { return a.g - b.g || a.sid - b.sid; });
  if (F.bk.length > DS.FILM.bk) F.bk.splice(0, F.bk.length - DS.FILM.bk);
  return true;
};

// ── 대본 짓기: 그 대의 사건 → 점수 → 고르기 → 차례 → 해 ──
function build(s, g, D) {
  var G = genNow(s); if (!(g >= 1 && g <= G) || !s.lin) return null;
  var lg = logOf(s), GB = bounds(s, lg, G), i0 = GB.B[g], i1 = GB.B[g + 1], tm0 = GB.Tm[g], tm1 = Math.max(tm0, GB.Tm[g + 1]), P = P_(s);
  D = D || tryF(function () { return DS.sagaData ? DS.sagaData(s) : null; }, null);
  var G1 = D && D.gens ? D.gens.filter(function (x) { return x.g === g; })[0] : null;
  var y0 = G1 ? Math.max(1, Math.round(num(G1.y0, 1))) : 1, y1 = G1 ? Math.max(y0, Math.round(num(G1.y1, y0))) : y0, seed = (num(s.eg && s.eg.seed, 1) | 0) + g * 131;
  var C = [], died = {}, last = (DS.EG && DS.EG.last) || 32;
  function add(k, score, t, idx, sc) { sc.k = k; C.push({ k: k, score: score, t: num(t, tm0), i: idx, sc: sc }); }
  function looks(ids) { return ids.map(function (id) { return lookPid(s, id); }); }
  // 맹주가 깃발을 들다 (그 대의 첫 맹주 · 없으면 앞 대에서 이어 온 맹주)
  var r0 = G1 && G1.reigns && G1.reigns[0] ? G1.reigns[0] : null, rc = !r0 && G1 ? G1.carryR : null, lordPid = (r0 || rc || {}).pid || 0, lordN = (r0 || rc || {}).n || (lordPid ? nameOf(s, lordPid) : '') || str(s.name, 16);
  var house = tryF(function () { return DS.houseName(s); }, '') || '가문';
  add('rise', SCORE.rise, tm0 - 1, i0 - 1, { n: [lordN], f: [lordPid ? lookPid(s, lordPid) : null], x: { h: house, age: r0 && r0.age0 != null && r0.i0 >= 0 ? r0.age0 : null, carry: rc || (r0 && g > 1 && r0.i0 < i0) ? 1 : 0 } });
  // 가계 기록
  var nb = 0, lapseAt = {};
  for (var i = i0; i < i1; i++) if (lg[i].t === 'lapse') lapseAt[num(lg[i].tm, 0) + ':' + lg[i].a] = 1;
  for (i = i0; i < i1; i++) {
    var ev = lg[i], x = ev.x || {}, a = P[ev.a], b = P[ev.b], t = num(ev.tm, tm0);
    if (ev.t === 'wed' && a && b) add('wed', x.re ? SCORE.wedRe : SCORE.wed, t, i, { n: [given(s, ev.a), given(s, ev.b)], f: looks([ev.a, ev.b]), x: x.re ? { re: 1 } : {} });
    else if (ev.t === 'birth' && a) {
      var pa = (x.pa instanceof Array ? x.pa : a.pa || []).filter(function (q) { return P[q]; }).slice(0, 2);
      add('birth', Math.max(14, SCORE.birth - nb * 8), t, i, { n: [given(s, ev.a)].concat(pa.map(function (q) { return nameOf(s, q); })), f: [null].concat(looks(pa)), x: { by: isFinite(+a.by) ? yrOf(+a.by) : null } }); nb++;
    } else if (ev.t === 'death' && a) {
      died[ev.a] = 1;
      var nat = isNat(x.why), lord = x.k === 'c' || !!a.seat, head = !lord && !!(a.d && a.d.fb), kin = !lord && !head && !!(a.hb || (a.pa && a.pa.length) || a.sp || a.lsp || a.ad);
      var sco = lord ? (nat ? SCORE.natLord : SCORE.deathLord) : head ? (nat ? SCORE.natHead : SCORE.deathHead) : kin ? (nat ? SCORE.natKin : SCORE.deathKin) : (nat ? SCORE.nat : SCORE.death + Math.min(10, num((a.snap || {}).L, 1) / 10));
      var dx = { at: str(x.at || (a.d && a.d.at), 16), role: lord ? 'lord' : head ? 'head' : kin ? 'kin' : '' };
      if (a.lw) dx.lw = str(a.lw, 24); if (a.age != null && isFinite(+a.age)) dx.age = Math.round(+a.age);
      if (head && s.chars && s.chars[a.d.fb]) dx.h = tryF(function () { return DS.flagName(s.chars[a.d.fb].cls, s); }, '');
      var fnr = tryF(function () { return DS.funeralOf ? DS.funeralOf(s, { pid: ev.a }) : a.fn; }, null);      // 장례 기록 (funeral.js)
      if (fnr && typeof fnr === 'object') { dx.fn = Array.isArray(fnr.in) ? fnr.in.length : 0; if (fnr.in && fnr.in[0] && fnr.in[0].n) dx.by = str(fnr.in[0].n, 16); }
      if (isFinite(+a.by) && dx.age != null) dx.y = yrOf(+a.by + (dx.age + 0.5) * YR());
      add(nat ? 'nat' : 'death', sco, t, i, { n: [nameOf(s, ev.a)], f: looks([ev.a]), x: dx });
    } else if (ev.t === 'heir' && a) {
      if (g > 1 && r0 && ev.a === lordPid && !C[0].sc.n[1] && !lapseAt[num(ev.tm, 0) + ':' + ev.a]) { C[0].t = t; C[0].i = i; if (b) C[0].sc.n[1] = nameOf(s, ev.b); continue; }      // 그 대의 첫 맹주가 뒤를 이은 일은 첫 장면이 말한다
      if (lapseAt[num(ev.tm, 0) + ':' + ev.a]) continue;      // 대가 끊긴 뒤에 이은 것은 「끊긴 대」 장면이 말한다
      add('heir', SCORE.heir, t, i, { n: [nameOf(s, ev.a), b ? nameOf(s, ev.b) : ''], f: looks([ev.a, ev.b]), x: {} });
    } else if (ev.t === 'lapse' && a) add('lapse', SCORE.lapse, t, i, { n: [nameOf(s, ev.a), b ? nameOf(s, ev.b) : ''], f: looks([ev.a]), x: { y: +x.y1 >= 1 ? Math.round(+x.y1) : null } });
    else if (ev.t === 'fuse' && a) { var ns = (x.names instanceof Array ? x.names : []).map(function (q) { return str(q, 16); }).filter(Boolean).slice(0, 3); add('fuse', SCORE.fuse, t, i, { n: ns.length ? ns : [nameOf(s, ev.a)], f: looks([ev.a]), x: {} }); }
    else if ((ev.t === 'succ' || ev.t === 'castHeir') && a) add('head', SCORE.head, t, i, { n: [nameOf(s, ev.a)], f: looks([ev.a]), x: { h: str(x.house && ev.t === 'succ' ? x.house : tryF(function () { return DS.castHouse(x.house); }, ''), 16) } });
    else if (ev.t === 'hand' && a && b) add('hand', SCORE.hand, t, i, { n: [nameOf(s, ev.a), nameOf(s, ev.b)], f: looks([ev.a, ev.b]), x: {} });
    else if (ev.t === 'recall' && a) add('recall', SCORE.recall, t, i, { n: [nameOf(s, ev.a)], f: looks([ev.a]), x: {} });
    else if (ev.t === 'adult' && a) add('adult', a.hb ? SCORE.adultKin : SCORE.adult, t, i, { n: [given(s, ev.a)], f: looks([ev.a]), x: {} });
    else if (ev.t === 'stand') add('stand', SCORE.stand, t + 0.5, i, { n: [ev.a && P[ev.a] ? nameOf(s, ev.a) : lordN], f: [ev.a && P[ev.a] ? lookPid(s, ev.a) : null], x: { w: Math.max(0, Math.round(num(x.w, 0))), p: Math.max(0, Math.round(num(x.p, 0))) } });
  }
  // 합일: 가계 기록에 남지 않은 것은 가문사가 아는 것(잠든 가문 표)에서. 때는 알 수 없어 대의 가운데에 둔다
  var fzSeen = C.filter(function (c) { return c.k === 'fuse'; }).map(function (c) { return c.sc.n[0]; });
  (G1 && Array.isArray(G1.fuse) ? G1.fuse : []).forEach(function (ns, k) {
    if (!Array.isArray(ns) || !ns[0] || fzSeen.indexOf(ns[0]) >= 0) return;
    var rm = (Array.isArray(s.mercs) ? s.mercs : []).filter(function (m) { return m && m.h && (m.n === ns[0] || m.ttl === ns[0] || tryF(function () { return DS.fullName(m); }, '') === ns[0]); })[0];
    add('fuse', SCORE.fuse, tm0 + (tm1 - tm0) * 0.5, i0 + (i1 - i0) * 0.5 + k / 100, { n: ns.slice(0, 3).map(function (q) { return str(q, 16); }), f: [rm ? lookMerc(s, rm) : null], x: {} });
  });
  // 추모 기록: 가계 기록에 죽음이 남지 않은 가주
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f, k) {
    if (!f || typeof f !== 'object' || !f.n || !f.f || (f.pid && died[f.pid])) return;
    var tm = f.tm != null && isFinite(+f.tm) ? +f.tm : null; if (tm == null || tm < tm0 || tm > tm1 || (g < G && tm >= GB.Tm[g + 1])) return;
    var fx = { at: str(f.at, 16), role: 'head', h: s.chars && s.chars[f.f] ? tryF(function () { return DS.flagName(s.chars[f.f].cls, s); }, '') : '' }, nat = isNat(f.why);
    if (f.lw) fx.lw = str(f.lw, 24); if (f.age != null && isFinite(+f.age)) fx.age = Math.round(+f.age);
    if (f.fn && typeof f.fn === 'object') { fx.fn = Array.isArray(f.fn.in) ? f.fn.in.length : 0; if (f.fn.in && f.fn.in[0] && f.fn.in[0].n) fx.by = str(f.fn.in[0].n, 16); }
    add(nat ? 'nat' : 'death', nat ? SCORE.natHead : SCORE.deathHead, tm, i1 + k / 1000, { n: [str(f.ttl || f.n, 16)], f: [lookFallen(s, f)], x: fx });
  });
  // 전설: 그 대의 해에 손에 넣은 것 (장비 내력 save.gh)
  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {};
  Object.keys(gh).sort().forEach(function (id) {
    var r = gh[id], gd = tryF(function () { return DS.gear(id); }, null); if (!r || typeof r !== 'object' || !gd || !(gd.grade >= 5) || !isFinite(+r.y)) return;
    var y = Math.round(+r.y); if (y < y0 || y > y1 || (g < G && y === y1 && y1 > y0)) return;
    add('legend', SCORE.legend, tm0 + (tm1 - tm0) * (y1 > y0 ? (y - y0 + 0.5) / (y1 - y0 + 1) : 0.5), i0 + (i1 - i0) * 0.5, { n: [str(gd.short || gd.name, 20)], f: [], x: { id: id, at: str(r.at, 16), y: y } });
  });
  // 큰 적: 적어 둔 기록(누가 숨을 끊었나) + 끝난 대라면 10 · 20 · 30번의 우두머리
  var bk = s.film && Array.isArray(s.film.bk) ? s.film.bk.filter(function (r) { return r && r.g === g; }) : [], seenB = {};
  function tOfSid(sid) {      // 그 판을 깬 때: 1대째는 기록에 적힌 「깬 판 수」 사이를 나눠 어림한다 · 그 뒤 대는 대의 처음과 끝 사이
    if (g === 1) { var tA = tm0, sA = 0, tB = tm1, sB = last + 0.5; for (var q = i0; q < i1; q++) { var es = num(lg[q].s, 0), et = num(lg[q].tm, tm0); if (es < sid) { tA = et; sA = es; } else { tB = et; sB = Math.max(es, sid); break; } } return tA + (tB - tA) * (sB > sA ? (sid - sA) / (sB - sA) : 1) - 0.2 + sid * 0.001; }
    return tm0 + (tm1 - tm0) * sid / (last + 0.5);
  }
  bk.forEach(function (r) { var B0 = bossOf(r.sid); if (!B0 || seenB[r.sid]) return; seenB[r.sid] = 1; add('boss', r.sid === last ? SCORE.boss30 : SCORE.bossK + r.sid / 3, num(r.tm, tOfSid(r.sid)), i1, { n: [str(r.n, 24), B0.name], f: [lookFix(r.f)], x: { b: B0.key, sid: r.sid, at: B0.at } }); });
  if (genDone(s, g)) [10, 20, last].forEach(function (sid) { var B0 = bossOf(sid); if (!B0 || seenB[sid]) return; add('boss', sid === last ? SCORE.boss30 : SCORE.boss + sid / 3, tOfSid(sid), i1, { n: ['', B0.name], f: [null], x: { b: B0.key, sid: sid, at: B0.at } }); });
  // 고르기: 높은 점수부터, 종류마다 상한
  var cnt = {}, out = [C[0]];
  C.slice(1).sort(function (p, q) { return q.score - p.score || p.t - q.t || p.i - q.i; }).forEach(function (c) {
    if (out.length >= DS.FILM.max) return;
    var cap = CAP[c.k]; if (cap != null && (cnt[c.k] || 0) >= cap) return;
    if (c.k === 'death' && !c.sc.x.role && (cnt.deathPlain || 0) >= 2) return;
    if (c.k === 'death' && !c.sc.x.role) cnt.deathPlain = (cnt.deathPlain || 0) + 1;
    cnt[c.k] = (cnt[c.k] || 0) + 1; out.push(c);
  });
  out.sort(function (p, q) { return p.t - q.t || p.i - q.i; });
  // 해: 대의 첫 해와 끝 해 사이를 시간으로 나누고, 달력으로 알 수 있는 것(태어난 해 · 숨진 나이)은 그 해로. 거꾸로 가지 않게
  var py = y0;
  out.forEach(function (c) {
    var x = c.sc.x, y = x.y != null ? x.y : x.by != null ? x.by : Math.round(y0 + (y1 - y0) * (tm1 > tm0 ? Math.max(0, Math.min(1, (c.t - tm0) / (tm1 - tm0))) : 0));
    y = Math.max(py, Math.min(y1, Math.max(y0, y))); py = y; c.sc.y = y; delete x.y; delete x.by;
  });
  var wave = G1 && G1.wave ? G1.wave : null;
  return { v: 1, g: g, y0: y0, y1: y1, lord: str(lordN, 24), lf: lordPid ? lookPid(s, lordPid) : null, house: str(house, 24), ally: str(tryF(function () { return DS.allyFull(s); }, ''), 24), line: str(G1 && G1.line, 80), sd: seed,
    cnt: { born: G1 ? G1.born.length : 0, lost: G1 ? G1.lost.length : 0, wed: G1 ? G1.wed.length : 0, w: wave ? wave.w : 0, p: wave ? wave.p : 0 }, sc: out.map(function (c) { return c.sc; }) };
}
DS.filmBuild = function (s, g, D) { try { return build(s, g, D); } catch (x) { if (DS.DEBUG) throw x; return null; } };
// 대본 손보기 (저장에서 읽은 것 · 깨진 칸은 걷는다). 살릴 수 없으면 null
var KINDS = T.k;
function scriptFix(F, g) {
  if (!F || typeof F !== 'object' || Array.isArray(F) || !Array.isArray(F.sc)) return null;
  var sc = F.sc.filter(function (c) { return c && typeof c === 'object' && own(KINDS, c.k); }).slice(0, DS.FILM.max).map(function (c) {
    var x = c.x && typeof c.x === 'object' && !Array.isArray(c.x) ? c.x : {}, o = { k: c.k, y: Math.max(1, Math.round(num(c.y, 1))), n: (Array.isArray(c.n) ? c.n : []).slice(0, 3).map(function (q) { return str(q, 24); }), f: (Array.isArray(c.f) ? c.f : []).slice(0, 3).map(lookFix), x: {} };
    ['at', 'lw', 'role', 'h', 'by', 'b', 'id'].forEach(function (k) { if (typeof x[k] === 'string' && x[k]) o.x[k] = str(x[k], k === 'id' ? 40 : 24); });
    ['age', 'fn', 'w', 'p', 'sid', 'carry', 're'].forEach(function (k) { if (x[k] != null && isFinite(+x[k])) o.x[k] = Math.max(0, Math.round(+x[k])); });
    return o;
  });
  if (sc.length < DS.FILM.min) return null;
  var cn = F.cnt && typeof F.cnt === 'object' ? F.cnt : {}, y0 = Math.max(1, Math.round(num(F.y0, 1)));
  return { v: 1, g: g, y0: y0, y1: Math.max(y0, Math.round(num(F.y1, y0))), lord: str(F.lord, 24), lf: lookFix(F.lf), house: str(F.house, 24), ally: str(F.ally, 24), line: str(F.line, 80), sd: num(F.sd, 0) | 0,
    cnt: { born: Math.max(0, Math.round(num(cn.born, 0))), lost: Math.max(0, Math.round(num(cn.lost, 0))), wed: Math.max(0, Math.round(num(cn.wed, 0))), w: Math.max(0, Math.round(num(cn.w, 0))), p: Math.max(0, Math.round(num(cn.p, 0))) }, sc: sc };
}
// 그 대의 대본: 살아 있는 기록으로 지은 것과 굳혀 둔 것 가운데 장면이 많은 쪽 (같으면 새로 지은 것)
//   짓는 일은 저장의 베낀 것 위에서 한다 (이름을 읽는 함수가 가계 기록을 손보기도 한다 — 보는 것만으로 저장이 바뀌지 않게)
function clone(s) { try { return JSON.parse(JSON.stringify(s)); } catch (x) { return null; } }
function scriptOf(s, g, D, c) {
  var kept = s && s.film && s.film.g && own(s.film.g, g) ? scriptFix(s.film.g[g], g) : null, live = null;
  if (genDone(s, g) || kept) { c = c || clone(s); live = c ? scriptFix(DS.filmBuild(c, g, D), g) : null; }
  if (live && kept && live.sc.length < kept.sc.length) return kept;
  return live || kept;
}
DS.filmScript = function (s, g) { return tryF(function () { return scriptOf(s, Math.round(+g)); }, null); };
// 굳히기: 끝난 대의 대본을 저장에 (이미 굳힌 것보다 장면이 적으면 그대로 둔다)
DS.filmKeep = function (s, g) {
  if (!s || !s.lin || !(g >= 1) || !genDone(s, g)) return false;
  var F = scriptOf(s, g); if (!F) return false;
  var R = film0(s); R.g[g] = F;
  var ks = Object.keys(R.g).map(Number).filter(function (k) { return k >= 1; }).sort(function (a, b) { return a - b; });
  while (ks.length > DS.FILM.keep) delete R.g[ks.shift()];
  return true;
};
// 볼 수 있는 대: [{ g, title, lord, y0, y1, n(장면 수), kept(굳혀 둔 것인가) }]
DS.chronFilmGens = function (s) {
  var out = []; if (!s || !s.lin) return out;
  try {
    var G = genNow(s), D = DS.sagaData ? DS.sagaData(s) : null, c = clone(s);
    for (var g = 1; g <= G; g++) { var F = scriptOf(s, g, D, c); if (F) out.push({ g: g, title: fill(T.title, { g: g, a: F.lord }), lord: F.lord, y0: F.y0, y1: F.y1, n: F.sc.length, kept: !!(s.film && s.film.g && own(s.film.g, g)) }); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return out;
};
// 장면의 글 한두 줄 (대본만 읽는다 — 굳힌 대본도 같은 글이 된다)
function linesOf(F, c, idx) {
  var n = c.n || [], x = c.x || {}, sd = (F.sd | 0) + idx * 7 + c.y, v = { a: n[0] || '', b: n[1] || '', c: n[2] || '', h: x.h || F.house || '가문', at: x.at || '싸움터', age: x.age, lw: x.lw || '', w: x.w, n: x.fn };
  switch (c.k) {
    case 'rise': return x.carry ? [fill(T.carry, v), pick(T.carry2, sd)] : [fill(n[1] ? T.riseHeir : T.rise, v), x.age != null && x.age > 0 ? fill(T.riseAge, v) : pick(T.rise2, sd)];
    case 'wed': return [fill(x.re ? T.wedRe : T.wed, v), pick(T.wed2, sd)];
    case 'birth': return [fill(n[1] ? T.birth : T.birthNo, v), pick(T.birth2, sd)];
    case 'death': return [fill(x.role === 'lord' ? T.deathLord : x.role === 'head' && x.h ? T.deathHead : T.death, v), x.lw ? fill(T.lw, v) : x.fn > 0 ? (x.by ? fill(T.fnBy, { b: x.by }) : fill(T.fn, v)) : pick(T.death2, sd)];
    case 'nat': return [fill(x.age != null ? T.nat : T.natNoAge, v), x.fn > 0 ? fill(T.fn, v) : pick(T.nat2, sd)];
    case 'heir': return [fill(n[1] ? T.heir : T.heirNo, v), pick(T.heir2, sd)];
    case 'lapse': return [T.lapse, fill(T.lapse2, v)];
    case 'fuse': return [fill(n.length >= 3 ? T.fuse3 : T.fuse1, v), pick(T.fuse2, sd)];
    case 'boss': return [fill(n[0] ? T.boss : T.bossNo, v), x.sid === ((DS.EG && DS.EG.last) || 32) ? pick(T.king, F.g) : fill(T.bossAt, v)];
    case 'stand': return [x.w > 0 ? fill(T.stand, v) : T.stand0, x.p > 0 ? fill(T.stand2, { yw: DS.standYW ? DS.standYW(x.p) : x.p + '년' }) : ''];
    case 'hand': return [fill(T.hand, v), pick(T.hand2, sd)];
    case 'recall': return [fill(T.recall, v), pick(T.recall2, sd)];
    case 'adult': return [fill(T.adult, v), pick(T.adult2, sd)];
    case 'head': return [fill(T.head, v), pick(T.head2, sd)];
    case 'legend': v.a = '「' + (n[0] || '') + '」'; return [fill(T.legend, v), x.at ? fill(T.legendAt, v) : ''];
  }
  return ['', ''];
}
DS.filmLines = function (F, i) { return F && F.sc && F.sc[i] ? linesOf(F, F.sc[i], i).filter(Boolean) : []; };
// 저장 손보기 (DS.fixSave 가 부른다 — save.js 의 DS.cnFix 한 줄): 영상 칸과 장례 칸. 깨진 것은 걷고, 없으면 그대로 없다
function filmFix(s) {
  if (s.film == null) return;
  var F = s.film; if (typeof F !== 'object' || Array.isArray(F)) { delete s.film; return; }
  var g = {}, src = F.g && typeof F.g === 'object' && !Array.isArray(F.g) ? F.g : {}, ks = Object.keys(src).filter(function (k) { return /^\d{1,3}$/.test(k) && +k >= 1; }).map(Number).sort(function (a, b) { return a - b; }).slice(-DS.FILM.keep);
  ks.forEach(function (k) { var f = scriptFix(src[k], k); if (f) g[k] = f; });
  var bk = (Array.isArray(F.bk) ? F.bk : []).filter(function (r) { return r && typeof r === 'object' && +r.g >= 1 && +r.sid >= 1 && typeof r.b === 'string'; }).slice(-DS.FILM.bk).map(function (r) { var o = { g: Math.round(+r.g), sid: Math.round(+r.sid), b: str(r.b, 24), n: str(r.n, 24), tm: Math.max(0, Math.round(num(r.tm, 0))) }, lk = lookFix(r.f); if (lk) o.f = lk; return o; });
  s.film = { v: 1, g: g, bk: bk };
}
DS.filmFix = filmFix;
DS.cnFix = function (s) {
  if (!s || typeof s !== 'object') return;
  try { filmFix(s); } catch (x) { delete s.film; }
  try { if (DS.funFix) DS.funFix(s); } catch (x) {}
};
// 「다음 세대의 장」을 열기 바로 앞: 끝나는 대의 영상을 굳힌다 (마지막 물결 기록까지 든다). endgame.js 는 고치지 않는다
var es0 = DS.egStart;
if (es0) DS.egStart = function (s) {
  try { if (s && s.lin && (!DS.egCanStart || DS.egCanStart(s).ok)) DS.filmKeep(s, genNow(s)); } catch (x) {}
  return es0.apply(this, arguments);
};

// ── 화면 (브라우저에서만) ──
var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function calm() { return !!(U.calm && U.calm()); }
function cineMode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function A(n) { try { var Au = DS.Audio; Au.sfx(Au.has && !Au.has(n) ? 'star' : n); } catch (x) {} }
function fmt(n) { return U.fmtN ? U.fmtN(n) : String(n); }
// 초상 한 칸: 모습 → 테 두른 큰 초상 (사람이면 가슴 위 그림으로 저절로 바뀐다 — view.js 의 초상 손보기)
function por(f, cls) {
  var lk = lookFix(f);
  return '<span class="cn-por ' + (DS.gfrCls ? DS.gfrCls(lk ? lk[2] : 0, { lord: !!(lk && lk[3] & 1), dead: !!(lk && lk[3] & 2) }) : '') + (cls ? ' ' + cls : '') + (lk ? '' : ' none') + '">' + (lk ? U.sprTag(lk[0], lk[1], 4) : '<i class="cn-nof" aria-hidden="true"></i>') + '</span>';
}
function hydrate(root) {      // 그림 이름이 깨졌어도 한 칸만 비고 나머지는 그린다
  [].forEach.call(root.querySelectorAll('i[data-spr]'), function (i) { var p = i.parentNode; try { U.hydrate(p); } catch (x) { try { i.remove(); if (p && p.classList) p.classList.add('none'); } catch (y) {} } });
}
function bossEl(key) {      // 큰 적의 큰 그림 (없으면 창 속 그림)
  var B = DS.BOSSES && DS.BOSSES[key]; if (!B) return null;
  try { if (B.sz && DS.bigPortrait) { var c = DS.bigPortrait(key, B.sz[0], B.sz[1], 3); if (c) { c.className = 'cn-bosscv'; return c; } } } catch (x) {}
  try { var src = DS.spriteCanvas(B.sprite, B.pal || null, { hd: 1, flip: true }), c2 = document.createElement('canvas'); c2.width = src.width; c2.height = src.height; c2.getContext('2d').drawImage(src, 0, 0); c2.className = 'cn-bosscv'; return c2; } catch (x2) { return null; }
}
DS.cnKit.por = por; DS.cnKit.hydrate = hydrate; DS.cnKit.bossEl = bossEl;
// 배경: 종류마다 일이 벌어지는 곳. 싸움터에서 진 사람 · 큰 적은 그 싸움터의 풍경
var BACK = { title: 'open', end: 'handover', rise: 'open', wed: 'wed', birth: 'birth', death: 'death', nat: 'elder', heir: 'succ', lapse: 'lapse', fuse: 'fuse', boss: 'boss', stand: 'ticket', hand: 'handover', recall: 'wake', adult: 'adult', head: 'rank', legend: 'pit' };
function placeOf(name) {
  if (!name) return null;
  var S = DS.SCENARIOS || [], i, z, old = DS.OLD_PLACE && DS.OLD_PLACE[name];
  if (typeof old === 'number') return DS.scn(old);
  if (old) name = DS.ZONES[old].name;      // 6.0 앞의 기록에 적힌 옛 땅 이름
  for (i = 0; i < S.length; i++) if (S[i] && S[i].name === name) return S[i];
  for (z in (DS.ZONES || {})) if (DS.ZONES[z] && DS.ZONES[z].name === name && !DS.ZONES[z].town) return { theme: DS.ZONES[z].theme, id: 0 };
  return null;
}
function backFor(c, W, H) {
  var k = c.c || c.k, cv = null, place = null, foe = null;
  try {
    if (k === 'boss' && c.x && c.x.sid) place = DS.scn(c.x.sid);
    else if (k === 'death' && c.x) place = placeOf(c.x.at);
    else if (k === 'stand') place = DS.scn((DS.EG && DS.EG.last) || 32);
    if (place && DS.cardArt) { var art = DS.cardArt(k === 'boss' ? place : { theme: place.theme, id: place.id || 0 }, W, H); cv = art && art.querySelector('canvas.sc-land'); if (cv) { cv.className = 'cn-land'; cv.style.width = ''; cv.style.height = ''; } }
  } catch (x) { cv = null; }
  if (!cv) { try { cv = DS.sceneBack ? DS.sceneBack(BACK[k] || 'open', W, H) : null; } catch (x2) { cv = null; } }
  return cv;
}
function porS(lk, cls) { lk = lookFix(lk); return por(lk && [lk[0], lk[1], lk[2], cls === 'gone' ? lk[3] | 2 : lk[3] & 1], cls); }      // 떠난 이의 잿빛은 이별 장면에서만 (다른 장면은 그때 살아 있었다)
function cardHtml(F, c, idx) {      // 한 장면의 무대와 글
  var k = c.c || c.k, n = c.n || [], x = c.x || {}, f = c.f || [], st = '', cap = '', por = porS;
  if (k === 'title') {
    st = '<div class="fm-seal" aria-hidden="true">' + (tryF(function () { return DS.lgCrest ? DS.lgCrest(G.save, 84) : ''; }, '') || tryF(function () { var h = heroCh(G.save); return h && DS.houseCrestOf ? DS.houseCrestOf(G.save, h, 84) : ''; }, '')) + '</div>';
    cap = '<p class="fm-eye">' + esc(T.eye) + '</p><h2 class="fm-ttl">' + esc(fill(T.title, { g: F.g, a: F.lord })) + '</h2><p class="fm-span">' + esc(F.y1 > F.y0 ? fill(T.span, { a: fmt(F.y0), b: fmt(F.y1) }) : fill(T.span1, { a: fmt(F.y0) })) + '</p>' + (F.ally ? '<p class="fm-ally">' + esc(F.ally) + (F.house ? ', ' + esc(F.house) : '') + '</p>' : '') + (DS.r2FilmLine ? tryF(function () { return DS.r2FilmLine(G.save, F.g); }, '') : '');      // 2.17.0 r2: 두 번째 길을 걸은 대
    return { st: st, cap: cap };
  }
  if (k === 'end') {
    var cn = F.cnt || {}, cells = [[T.end.sc, F.sc.length, T.unitS], [T.end.born, cn.born, T.unitP], [T.end.wed, cn.wed, T.unitN], [T.end.lost, cn.lost, T.unitP], [T.end.wave, cn.w, T.unitN]].filter(function (q) { return q[1] > 0; });
    st = por(F.lf, 'big') + '<b class="fm-nm">' + esc(F.lord) + '</b>';
    cap = '<p class="fm-eye">' + esc(T.eye) + '</p><h2 class="fm-ttl">' + esc(fill(T.endH, { g: F.g })) + '</h2>' +
      (cells.length ? '<div class="fm-cells">' + cells.map(function (q) { return '<span><b class="num">' + fmt(q[1]) + '<small>' + esc(q[2]) + '</small></b><i>' + esc(q[0]) + '</i></span>'; }).join('') + '</div>' : '') +
      '<q class="fm-line">' + esc(F.line || pick(T.endSay, F.sd)) + '</q>' +
      '<div class="fm-endb"><button class="btn" data-fm="again">' + esc(T.again) + '</button><button class="btn gold" data-close>' + esc(T.close) + '</button></div>';
    return { st: st, cap: cap };
  }
  var L = linesOf(F, c, idx);
  if (k === 'wed') st = por(f[0], 'pl') + '<span class="fm-ring" aria-hidden="true"><i></i><i></i></span>' + por(f[1], 'pr');
  else if (k === 'birth') st = (f[1] ? por(f[1], 'side') : '') + '<span class="fm-baby" aria-hidden="true"><i></i></span>' + (f[2] ? por(f[2], 'side') : '');
  else if (k === 'heir' || k === 'hand') st = (f[k === 'heir' ? 1 : 0] ? por(f[k === 'heir' ? 1 : 0], 'side old') : '') + '<span class="fm-arrow" aria-hidden="true"></span>' + por(f[k === 'heir' ? 0 : 1], 'new');
  else if (k === 'death' || k === 'nat') st = '<span class="fm-cdl" aria-hidden="true"><i></i><i></i><i></i></span>' + por(f[0], 'gone') + (x.fn > 0 ? '<small class="fm-fn">' + esc(fill(T.fn, { n: x.fn })) + '</small>' : '');
  else if (k === 'boss') st = (f[0] ? por(f[0], 'side') : '') + '<span class="fm-boss" data-boss="' + esc(x.b || '') + '" aria-hidden="true"></span>';
  else if (k === 'stand') st = por(f[0], 'side') + '<span class="fm-wave" aria-hidden="true"><b class="num">' + fmt(x.w || 0) + '</b><small>' + esc(T.end.wave) + '</small></span>';
  else if (k === 'fuse') st = '<span class="fm-fz" aria-hidden="true"><i></i><i></i><i></i></span>' + (f[0] ? por(f[0], 'new') : '');
  else if (k === 'legend') st = '<span class="fm-leg" aria-hidden="true">' + tryF(function () { return DS.iconHtml ? DS.iconHtml('gear', x.id, { size: 72 }) : ''; }, '') + '</span>';
  else if (k === 'lapse') st = '<span class="fm-void" aria-hidden="true"></span>' + por(f[0], 'new');
  else st = por(f[0], k === 'rise' ? 'big new' : 'new');
  var nm = k === 'boss' ? n[1] : k === 'legend' ? n[0] : k === 'wed' ? '' : k === 'birth' ? n[0] : n[0];
  cap = '<p class="fm-yr"><b>' + esc(KINDS[k] || '') + '</b>' + esc(fill(T.yr, { y: fmt(c.y) })) + '</p>' + (nm ? '<h3 class="fm-nm">' + esc(nm) + '</h3>' : '') + '<p class="fm-l1">' + esc(L[0] || '') + '</p>' + (L[1] ? '<p class="fm-l2">' + esc(L[1]) + '</p>' : '');
  return { st: st, cap: cap };
}
var SND = { title: 'swell', rise: 'promo', wed: 'wed', birth: 'birth', death: 'mourn', nat: 'mourn', heir: 'promo', lapse: 'mourn', fuse: 'fuse', boss: 'bossIn', stand: 'swell', hand: 'qi', recall: 'holy', adult: 'level', head: 'level', legend: 'legend', end: 'holy' };
var cur = null;
// 영상을 튼다. opt: { auto: 저절로 뜬 것(대가 끝날 때 — 배경음은 그대로 둔다), fast: 빠르게로 시작 }. 돌려주는 것: 창 (볼 것이 없으면 null — cb 는 바로 불린다)
DS.chronFilm = function (s, g, cb, opt) {
  opt = opt || {}; s = s || G.save; g = Math.round(+g) || genNow(s);
  var F = s ? DS.filmScript(s, g) : null;
  if (!F) { if (cb) cb(); return null; }
  if (cur) { try { cur.close(); } catch (x) {} }
  var cards = [{ c: 'title' }].concat(F.sc).concat([{ c: 'end' }]), i = -1, timer = 0, fast = !!opt.fast || cineMode() === 'short', cm = calm(), shownAt = 0, done = false;
  var o = U.overlay('<div class="film' + (cm ? ' calm' : '') + '" data-gen="' + F.g + '"><div class="fm-bg" aria-hidden="true"></div><i class="fm-vig" aria-hidden="true"></i><i class="fm-bar t" aria-hidden="true"></i><i class="fm-bar b" aria-hidden="true"></i>' +
    '<div class="fm-card" aria-live="polite"><div class="fm-stage"></div><div class="fm-cap"></div></div>' +
    '<div class="fm-ui"><span class="fm-pips" aria-hidden="true">' + cards.map(function () { return '<i></i>'; }).join('') + '</span><button class="fm-b" data-fm="fast" aria-pressed="' + fast + '">' + esc(T.fast) + '</button><button class="fm-b" data-close>' + esc(T.skip) + '</button></div>' +
    '<small class="fm-tap" aria-hidden="true">' + esc(T.tap) + '</small></div>', 'modal filmov');
  o.classList.add('nodismiss');
  var el = o.querySelector('.film'), bg = el.querySelector('.fm-bg'), card = el.querySelector('.fm-card'), stage = el.querySelector('.fm-stage'), cap = el.querySelector('.fm-cap'), pips = el.querySelectorAll('.fm-pips i');
  var bgm0 = !opt.auto;
  if (bgm0) { try { DS.Audio.bgm('ending'); } catch (x) {} }
  function durOf(c) { var k = c.c || c.k; if (k === 'end') return 0; var base = k === 'title' ? 3400 : 4400 + Math.min(1600, (cap.textContent || '').length * 26); return Math.round(base * (fast ? 0.4 : 1)); }
  function show(n) {
    clearTimeout(timer); if (done) return;
    i = Math.max(0, Math.min(cards.length - 1, n)); shownAt = performance.now();
    var c = cards[i], k = c.c || c.k, H = cardHtml(F, c, i - 1);
    el.dataset.k = k; el.dataset.i = i; el.classList.toggle('fast', fast); el.classList.toggle('end', k === 'end');
    stage.innerHTML = H.st; cap.innerHTML = H.cap; hydrate(stage);
    var bs = stage.querySelector('.fm-boss'); if (bs) { var bc = bossEl(bs.dataset.boss); if (bc) bs.appendChild(bc); }
    var r = bg.getBoundingClientRect(), cv = backFor(c, Math.max(240, Math.min(560, Math.round(r.width || 390))), Math.max(160, Math.min(420, Math.round(r.height || 300))));
    var old = bg.querySelectorAll('.fm-bk'); [].forEach.call(old, function (q) { q.classList.add('out'); setTimeout(function () { q.remove(); }, cm ? 0 : 620); });
    if (cv) { var wrap = document.createElement('div'); wrap.className = 'fm-bk'; wrap.appendChild(cv); bg.appendChild(wrap); }
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
    [].forEach.call(pips, function (p, q) { p.className = q < i ? 'done' : q === i ? 'on' : ''; });
    A(SND[k] || 'star');
    var d = durOf(c); if (d > 0) timer = setTimeout(function () { show(i + 1); }, d);
  }
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fm]');
    if (b && b.dataset.fm === 'fast') { fast = !fast; b.setAttribute('aria-pressed', String(fast)); b.textContent = fast ? T.slow : T.fast; A('press'); clearTimeout(timer); var d = durOf(cards[i]); if (d > 0) timer = setTimeout(function () { show(i + 1); }, Math.max(300, d - (performance.now() - shownAt))); el.classList.toggle('fast', fast); return; }
    if (b && b.dataset.fm === 'again') { A('press'); show(0); return; }
    if (e.target.closest('button')) return;
    if (performance.now() - shownAt < 260 || i >= cards.length - 1) return;
    A('press'); show(i + 1);
  });
  o.onclose = function () {
    done = true; clearTimeout(timer); if (cur === o) cur = null;
    if (bgm0) { try { if (!G.scn && !G.ending && G.zone) DS.Audio.bgm(DS.Audio.zoneTrack(G.zone)); } catch (x) {} }
    if (cb) { var f = cb; cb = null; f(); }
  };
  o.film = { script: F, next: function () { show(i + 1); }, goto: function (n) { show(n); }, info: function () { var c = cards[i] || {}; return { g: F.g, i: i, n: cards.length, k: c.c || c.k, fast: fast, calm: cm, end: i === cards.length - 1, timed: !!timer && durOf(c) > 0 }; } };
  cur = o;
  if (fast) o.querySelector('[data-fm="fast"]').textContent = T.slow;
  show(0);
  return o;
};
DS.filmInfo = function () { return cur && cur.isConnected ? cur.film.info() : null; };      // 시험용
DS.filmNext = function () { if (cur && cur.isConnected) cur.film.next(); };
DS.filmGoto = function (n) { if (cur && cur.isConnected) cur.film.goto(n); };
// 저절로 트는가: 설정 「사건 연출」이 끔이 아니고, 조용한 시험이 아닐 때 (DS.filmForce 는 시험이 켠다)
function autoOn() { return cineMode() !== 'off' && (!G.quiet || !!DS.filmForce); }
// 가문사의 대마다 「영상」 단추 (saga.js 의 대 머리줄이 부른다)
var btnMemo = { s: null, key: '', has: {} };
DS.filmBtn = function (g) {
  var s = G.save; if (!s || !s.lin) return '';
  var key = [num(s.time, 0), s.lin.log ? s.lin.log.length : 0, genNow(s), s.film ? Object.keys(s.film.g || {}).length : 0, s.cleared ? Object.keys(s.cleared).length : 0, s.eg && s.eg.on ? 1 : 0].join(':');
  if (btnMemo.s !== s || btnMemo.key !== key) { btnMemo = { s: s, key: key, has: {} }; DS.chronFilmGens(s).forEach(function (x) { btnMemo.has[x.g] = 1; }); }
  if (!btnMemo.has[g]) return '';
  return '<button class="fm-open" data-film="' + g + '" aria-label="' + esc(fill(T.btnA, { g: g })) + '"><i aria-hidden="true"></i>' + esc(T.btn) + '</button>';
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-film]'); if (!b || !G.save) return;
  e.stopPropagation(); A('press');
  if (!DS.chronFilm(G.save, +b.dataset.film, null)) { if (U.toast) U.toast(T.none); }
});
// ① 1대째의 엔딩: 해돋이 무대 → 기록 포스터 → 영상 → (다음 세대 안내) → 원래 흐름 (ui.js · endgame.js 는 고치지 않는다)
//    기록 포스터는 해돋이 위에서 숫자가 오르도록 맞춰져 있어 그대로 두고, 그 창을 닫은 바로 뒤에 영상을 넣는다.
var rc0 = DS.showRecord, pend = null;
function pendPlay(next) {
  var p = pend; pend = null;
  if (!p || G.save !== p.S || !autoOn()) return next();
  if (!DS.chronFilm(p.S, p.g, next, { auto: 1 })) return;      // 영상을 못 만들면 chronFilm 이 next 를 바로 부른다
}
if (rc0) DS.showRecord = function (cb, ending) {
  var S = G.save, self = this, g = S ? genNow(S) : 1;
  pend = null;
  if (!ending || !S || !autoOn() || !genDone(S, g)) return rc0.call(self, cb, ending);
  try { DS.filmKeep(S, g); if (U.persist) U.persist(); } catch (x) {}
  pend = { S: S, g: g };
  return rc0.call(self, function () { pendPlay(function () { if (cb) cb(); }); }, ending);
};
var gi0 = DS.egIntro;      // 처음 맺음에서는 기록 창 뒤에 「다음 세대」 안내가 온다. 영상은 그 앞에 선다.
if (gi0) DS.egIntro = function (cb) { var self = this; if (!pend) return gi0.call(self, cb); pendPlay(function () { gi0.call(self, cb); }); };
// ② 「다음 세대의 장」을 마쳤을 때: 결과 창 → 닫는 글 → 영상 → 원래 흐름
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var eg = out && out.eg, S = G.save;
  if (eg && eg.done && S) {
    try { DS.filmKeep(S, eg.g); } catch (x) {}
    if (autoOn()) { var cb0 = cb; cb = function () { DS.chronFilm(S, eg.g, function () { if (cb0) cb0(); }, { auto: 1 }); }; }
  } else if (out && out.first && s && s.id === ((DS.EG && DS.EG.last) || 32) && S) { try { DS.filmKeep(S, genNow(S)); } catch (x2) {} }
  return sr0.call(this, s, out, cb);
};
})();
