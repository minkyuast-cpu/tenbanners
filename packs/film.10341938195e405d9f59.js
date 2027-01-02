










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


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


function build(s, g, D) {
  var G = genNow(s); if (!(g >= 1 && g <= G) || !s.lin) return null;
  var lg = logOf(s), GB = bounds(s, lg, G), i0 = GB.B[g], i1 = GB.B[g + 1], tm0 = GB.Tm[g], tm1 = Math.max(tm0, GB.Tm[g + 1]), P = P_(s);
  D = D || tryF(function () { return DS.sagaData ? DS.sagaData(s) : null; }, null);
  var G1 = D && D.gens ? D.gens.filter(function (x) { return x.g === g; })[0] : null;
  var y0 = G1 ? Math.max(1, Math.round(num(G1.y0, 1))) : 1, y1 = G1 ? Math.max(y0, Math.round(num(G1.y1, y0))) : y0, seed = (num(s.eg && s.eg.seed, 1) | 0) + g * 131;
  var C = [], died = {}, last = (DS.EG && DS.EG.last) || 32;
  function add(k, score, t, idx, sc) { sc.k = k; C.push({ k: k, score: score, t: num(t, tm0), i: idx, sc: sc }); }
  function looks(ids) { return ids.map(function (id) { return lookPid(s, id); }); }

  var r0 = G1 && G1.reigns && G1.reigns[0] ? G1.reigns[0] : null, rc = !r0 && G1 ? G1.carryR : null, lordPid = (r0 || rc || {}).pid || 0, lordN = (r0 || rc || {}).n || (lordPid ? nameOf(s, lordPid) : '') || str(s.name, 16);
  var house = tryF(function () { return DS.houseName(s); }, '') || '가문';
  add('rise', SCORE.rise, tm0 - 1, i0 - 1, { n: [lordN], f: [lordPid ? lookPid(s, lordPid) : null], x: { h: house, age: r0 && r0.age0 != null && r0.i0 >= 0 ? r0.age0 : null, carry: rc || (r0 && g > 1 && r0.i0 < i0) ? 1 : 0 } });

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

  var fzSeen = C.filter(function (c) { return c.k === 'fuse'; }).map(function (c) { return c.sc.n[0]; });
  (G1 && Array.isArray(G1.fuse) ? G1.fuse : []).forEach(function (ns, k) {
    if (!Array.isArray(ns) || !ns[0] || fzSeen.indexOf(ns[0]) >= 0) return;
    var rm = (Array.isArray(s.mercs) ? s.mercs : []).filter(function (m) { return m && m.h && (m.n === ns[0] || m.ttl === ns[0] || tryF(function () { return DS.fullName(m); }, '') === ns[0]); })[0];
    add('fuse', SCORE.fuse, tm0 + (tm1 - tm0) * 0.5, i0 + (i1 - i0) * 0.5 + k / 100, { n: ns.slice(0, 3).map(function (q) { return str(q, 16); }), f: [rm ? lookMerc(s, rm) : null], x: {} });
  });

  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f, k) {
    if (!f || typeof f !== 'object' || !f.n || !f.f || (f.pid && died[f.pid])) return;
    var tm = f.tm != null && isFinite(+f.tm) ? +f.tm : null; if (tm == null || tm < tm0 || tm > tm1 || (g < G && tm >= GB.Tm[g + 1])) return;
    var fx = { at: str(f.at, 16), role: 'head', h: s.chars && s.chars[f.f] ? tryF(function () { return DS.flagName(s.chars[f.f].cls, s); }, '') : '' }, nat = isNat(f.why);
    if (f.lw) fx.lw = str(f.lw, 24); if (f.age != null && isFinite(+f.age)) fx.age = Math.round(+f.age);
    if (f.fn && typeof f.fn === 'object') { fx.fn = Array.isArray(f.fn.in) ? f.fn.in.length : 0; if (f.fn.in && f.fn.in[0] && f.fn.in[0].n) fx.by = str(f.fn.in[0].n, 16); }
    add(nat ? 'nat' : 'death', nat ? SCORE.natHead : SCORE.deathHead, tm, i1 + k / 1000, { n: [str(f.ttl || f.n, 16)], f: [lookFallen(s, f)], x: fx });
  });

  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {};
  Object.keys(gh).sort().forEach(function (id) {
    var r = gh[id], gd = tryF(function () { return DS.gear(id); }, null); if (!r || typeof r !== 'object' || !gd || !(gd.grade >= 5) || !isFinite(+r.y)) return;
    var y = Math.round(+r.y); if (y < y0 || y > y1 || (g < G && y === y1 && y1 > y0)) return;
    add('legend', SCORE.legend, tm0 + (tm1 - tm0) * (y1 > y0 ? (y - y0 + 0.5) / (y1 - y0 + 1) : 0.5), i0 + (i1 - i0) * 0.5, { n: [str(gd.short || gd.name, 20)], f: [], x: { id: id, at: str(r.at, 16), y: y } });
  });

  var bk = s.film && Array.isArray(s.film.bk) ? s.film.bk.filter(function (r) { return r && r.g === g; }) : [], seenB = {};
  function tOfSid(sid) {      // 그 판을 깬 때: 1대째는 기록에 적힌 「깬 판 수」 사이를 나눠 어림한다 · 그 뒤 대는 대의 처음과 끝 사이
    if (g === 1) { var tA = tm0, sA = 0, tB = tm1, sB = last + 0.5; for (var q = i0; q < i1; q++) { var es = num(lg[q].s, 0), et = num(lg[q].tm, tm0); if (es < sid) { tA = et; sA = es; } else { tB = et; sB = Math.max(es, sid); break; } } return tA + (tB - tA) * (sB > sA ? (sid - sA) / (sB - sA) : 1) - 0.2 + sid * 0.001; }
    return tm0 + (tm1 - tm0) * sid / (last + 0.5);
  }
  bk.forEach(function (r) { var B0 = bossOf(r.sid); if (!B0 || seenB[r.sid]) return; seenB[r.sid] = 1; add('boss', r.sid === last ? SCORE.boss30 : SCORE.bossK + r.sid / 3, num(r.tm, tOfSid(r.sid)), i1, { n: [str(r.n, 24), B0.name], f: [lookFix(r.f)], x: { b: B0.key, sid: r.sid, at: B0.at } }); });
  if (genDone(s, g)) [10, 20, last].forEach(function (sid) { var B0 = bossOf(sid); if (!B0 || seenB[sid]) return; add('boss', sid === last ? SCORE.boss30 : SCORE.boss + sid / 3, tOfSid(sid), i1, { n: ['', B0.name], f: [null], x: { b: B0.key, sid: sid, at: B0.at } }); });

  var cnt = {}, out = [C[0]];
  C.slice(1).sort(function (p, q) { return q.score - p.score || p.t - q.t || p.i - q.i; }).forEach(function (c) {
    if (out.length >= DS.FILM.max) return;
    var cap = CAP[c.k]; if (cap != null && (cnt[c.k] || 0) >= cap) return;
    if (c.k === 'death' && !c.sc.x.role && (cnt.deathPlain || 0) >= 2) return;
    if (c.k === 'death' && !c.sc.x.role) cnt.deathPlain = (cnt.deathPlain || 0) + 1;
    cnt[c.k] = (cnt[c.k] || 0) + 1; out.push(c);
  });
  out.sort(function (p, q) { return p.t - q.t || p.i - q.i; });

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


function clone(s) { try { return JSON.parse(JSON.stringify(s)); } catch (x) { return null; } }
function scriptOf(s, g, D, c) {
  var kept = s && s.film && s.film.g && own(s.film.g, g) ? scriptFix(s.film.g[g], g) : null, live = null;
  if (genDone(s, g) || kept) { c = c || clone(s); live = c ? scriptFix(DS.filmBuild(c, g, D), g) : null; }
  if (live && kept && live.sc.length < kept.sc.length) return kept;
  return live || kept;
}
DS.filmScript = function (s, g) { return tryF(function () { return scriptOf(s, Math.round(+g)); }, null); };

DS.filmKeep = function (s, g) {
  if (!s || !s.lin || !(g >= 1) || !genDone(s, g)) return false;
  var F = scriptOf(s, g); if (!F) return false;
  var R = film0(s); R.g[g] = F;
  var ks = Object.keys(R.g).map(Number).filter(function (k) { return k >= 1; }).sort(function (a, b) { return a - b; });
  while (ks.length > DS.FILM.keep) delete R.g[ks.shift()];
  return true;
};

DS.chronFilmGens = function (s) {
  var out = []; if (!s || !s.lin) return out;
  try {
    var G = genNow(s), D = DS.sagaData ? DS.sagaData(s) : null, c = clone(s);
    for (var g = 1; g <= G; g++) { var F = scriptOf(s, g, D, c); if (F) out.push({ g: g, title: fill(T.title, { g: g, a: F.lord }), lord: F.lord, y0: F.y0, y1: F.y1, n: F.sc.length, kept: !!(s.film && s.film.g && own(s.film.g, g)) }); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return out;
};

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

var es0 = DS.egStart;
if (es0) DS.egStart = function (s) {
  try { if (s && s.lin && (!DS.egCanStart || DS.egCanStart(s).ok)) DS.filmKeep(s, genNow(s)); } catch (x) {}
  return es0.apply(this, arguments);
};


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function calm() { return !!(U.calm && U.calm()); }
function cineMode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function A(n) { try { var Au = DS.Audio; Au.sfx(Au.has && !Au.has(n) ? 'star' : n); } catch (x) {} }
function fmt(n) { return U.fmtN ? U.fmtN(n) : String(n); }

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

function autoOn() { return cineMode() !== 'off' && (!G.quiet || !!DS.filmForce); }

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












var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var K = DS.cnKit; if (!K) return;
var T = DS.FUN_TXT = {
  eye: '장례', h: '{a}의 장례', lord: '맹주', head: '{h}의 가주', yr: '가문력 {y}년', atAge: '{at}에서, {age}살', at: '{at}에서', age: '{age}살',
  lw: '마지막 말', came: '장례에 온 이', away: '오지 못한 이', ep: '묘비에 새긴 말', none: '곁을 지킨 이가 없었다.', send: '보낸다', tap: '누르면 모두 보인다',
  grave: '전민동 뒷산에 꽃을 놓았다', again: '장례 다시 보기',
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

function whoOf(s, who) {
  if (!s || !who) return null;
  var P = K.P(s), p = null, f = null;
  if (who.pid && P[who.pid]) { p = P[who.pid]; f = fallenOf(s, p.id, 0); }
  else if (who.f && typeof who.f === 'object') { f = who.f; p = f.pid && P[f.pid] ? P[f.pid] : null; }
  else if (who.mid) { f = fallenOf(s, 0, who.mid); p = f && f.pid && P[f.pid] ? P[f.pid] : null; }
  return p || f ? { p: p, f: f } : null;
}
DS.funeralOf = function (s, who) { var w = whoOf(s, who); return w ? ((w.f && w.f.fn) || (w.p && w.p.fn) || null) : null; };

function deadInfo(s, w) {
  var p = w.p, f = w.f, lord = !!(p && (p.k === 'c' || p.seat)), hid = f && f.f ? f.f : (p && p.d && p.d.fb) || 0, ch = hid ? chOf(s, hid) : null;
  var d = (p && p.d) || {}, why = d.why || (f && f.why) || '', age = p && p.age != null && isFinite(+p.age) ? Math.round(+p.age) : f && f.age != null && isFinite(+f.age) ? Math.round(+f.age) : null;
  return { lord: lord, head: !lord && !!ch, cls: lord ? ((p.snap || {}).cls || p.cls || '') : ch ? ch.cls : '', hid: lord ? 0 : hid,
    n: p ? K.nameOf(s, p.id) : str(f.ttl || f.n, 24), sx: p ? p.sx : '', look: p ? K.lookPid(s, p.id) : K.lookFallen(s, f),
    house: lord ? tryF(function () { return DS.houseName(s); }, '') : ch ? tryF(function () { return DS.flagName(ch.cls, s); }, '') : '',
    at: str(d.at || (f && f.at) || '', 16), why: why, nat: K.isNat(why), age: age, lw: str((p && p.lw) || (f && f.lw) || '', 24), b: f ? num(f.b, 0) : 0,
    tm: d.tm != null ? num(d.tm, 0) : f && f.tm != null ? num(f.tm, 0) : num(s.time, 0) };
}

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

  if (D.lord && hero && !hero.vac && hero.pid && P[hero.pid] && hero.pid !== (p && p.id)) {
    if (seen['p' + hero.pid]) IN.forEach(function (x) { if (x.pid === hero.pid && (x.r === 'son' || x.r === 'dau')) x.r = x.r === 'son' ? 'heirS' : 'heirD'; });
    else addP(P[hero.pid], 'heir', pick(T.say.heir, hsh(hero.pid, D.tm)));
  }
  if (D.head) { var nb = tryF(function () { return DS.bearer(s, chOf(s, D.hid), true); }, null); if (nb && !seen['m' + nb.id]) { seen['m' + nb.id] = 1; if (nb.pid) seen['p' + nb.pid] = 1; IN.push({ n: str(nb.ttl || nb.n, 16), r: 'next', f: K.lookMerc(s, nb), s: isMar(D.cls) ? pick(T.say.mar, hsh(nb.id, D.tm)) : pick(T.say.next, hsh(nb.id, D.tm)) }); } }
  if (D.lord && hero) (Array.isArray(s.mercs) ? s.mercs : []).filter(function (m) { return m && m.o === hero.id && !m.h && !seen['m' + m.id] && !(m.pid && seen['p' + m.pid]); }).slice(0, 2).forEach(function (m) { seen['m' + m.id] = 1; IN.push({ n: str(uniq(m.ttl || m.n, m.n), 16), r: 'house', f: K.lookMerc(s, m), s: pick(T.say.house, hsh(m.id, D.tm)) }); });

  if (D.head && hero && !hero.vac && !seen['c' + hero.id] && !(hero.pid && seen['p' + hero.pid])) { seen['c' + hero.id] = 1; IN.push({ n: str(tryF(function () { return DS.charName(hero, s); }, s.name), 16), r: 'lord', f: K.lookHero(s), s: pick(D.nat ? T.say.lordNat : T.say.lord, hsh(hero.id, D.tm)) }); }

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

  var E = T.epi, sdE = hsh((p && p.id) || (f && f.id) || 1, D.tm + 7), ep = D.nat ? pick(E.nat, sdE) : D.b >= 30 && sdE % 2 ? fill(E.many, { b: D.b }) : fill(pick(D.lord ? E.lord : E.head, sdE), { at: D.at || '싸움터', h: D.house || '가문' });
  if (!D.at && !D.nat && /싸움터에서/.test(ep)) ep = D.lord ? E.lord[0] : fill(E.head[0], { h: D.house || '가문' });
  var rec = { y: K.yrOf(D.tm), at: 'grave', hn: str(D.house, 16), ep: str(ep, 40),
    in: IN.map(function (x) { var r = { n: x.n, r: x.r }; if (x.h) r.h = x.h; if (x.f) r.f = x.f; if (x.s) r.s = str(x.s, 40); return r; }), out: OUT };
  var cy = tryF(function () { return DS.calNow(s).yr; }, 0); if (cy >= 1) rec.y = Math.round(cy);
  if (o.dry) return rec;

  IN.forEach(function (x) { if (!x.g) return; var m = K.mercOf(s, x.g); if (m && !m.gr && DS.LIN_MOOD && DS.LIN_MOOD.grief) { m.gr = { k: 'grief', n: DS.FUN.grief }; griefs.push(x.n); } });
  if (griefs.length) rec.gr = griefs.slice(0, 3);
  if (f) f.fn = rec; else p.fn = rec;      // 추모 기록이 있으면 거기에 (가계 기록의 줄은 오래되면 걷힌다)
  funTrim(s);
  return rec;
};

function allFn(s) {
  var out = [], P = K.P(s), k;
  for (k in P) if (P[k] && P[k].fn && typeof P[k].fn === 'object') out.push({ fn: P[k].fn, tm: num(P[k].d && P[k].d.tm, 0) });
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && f.fn && typeof f.fn === 'object') out.push({ fn: f.fn, tm: num(f.tm, 0) }); });
  return out.sort(function (a, b) { return a.tm - b.tm || num(a.fn.y, 0) - num(b.fn.y, 0); });
}
function funTrim(s) { var a = allFn(s); a.slice(0, Math.max(0, a.length - DS.FUN.full)).forEach(function (x) { (x.fn.in || []).forEach(function (r) { delete r.f; delete r.s; }); delete x.fn.gr; }); }

var REL = T.rel, WHY = T.why;
function fnFix(fn) {
  if (!fn || typeof fn !== 'object' || Array.isArray(fn)) return null;
  var IN = (Array.isArray(fn.in) ? fn.in : []).filter(function (x) { return x && typeof x === 'object' && typeof x.n === 'string' && x.n && own(REL, x.r); }).slice(0, DS.FUN.inMax).map(function (x) { var r = { n: str(x.n, 16), r: x.r }, lk = K.lookFix(x.f); if (typeof x.h === 'string' && x.h) r.h = str(x.h, 16); if (lk) r.f = lk; if (typeof x.s === 'string' && x.s) r.s = str(x.s, 40); return r; });
  var OUT = (Array.isArray(fn.out) ? fn.out : []).filter(function (x) { return x && typeof x === 'object' && typeof x.n === 'string' && x.n && own(WHY, x.w); }).slice(0, DS.FUN.outMax).map(function (x) { return { n: str(x.n, 16), w: x.w }; });
  var o = { y: Math.max(1, Math.round(num(fn.y, 1))), at: 'grave', hn: str(fn.hn, 16), ep: str(fn.ep, 40), in: IN, out: OUT };
  if (Array.isArray(fn.gr)) { var g = fn.gr.filter(function (x) { return typeof x === 'string' && x; }).slice(0, 3).map(function (x) { return str(x, 16); }); if (g.length) o.gr = g; }
  return o;
}
DS.funFix = function (s) {
  var P = K.P(s), k;
  for (k in P) if (P[k] && P[k].fn != null) { var a = fnFix(P[k].fn); if (a) P[k].fn = a; else delete P[k].fn; }
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) { if (f && f.fn != null) { var b = fnFix(f.fn); if (b) f.fn = b; else delete f.fn; } });
  funTrim(s);
};

function relText(x) { return x.r === 'head' && x.h ? x.h + ' ' + REL.head : (REL[x.r] || ''); }
DS.funeralRel = relText;


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function A(n) { try { var Au = DS.Audio; Au.sfx(Au.has && !Au.has(n) ? 'star' : n); } catch (x) {} }
function calm() { return !!(U.calm && U.calm()); }
function sceneOn() { return (DS.cineMode ? DS.cineMode() : 'full') !== 'off' && (!G.quiet || !!DS.funeralForce); }
var cur = null;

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
    '<div class="fu-dead"><span class="fu-box" aria-hidden="true"><i class="fu-cdl l"></i><i class="fu-grv"></i><i class="fu-cdl r"></i></span>' + K.por(D.look && [D.look[0], D.look[1], D.look[2], (D.look[3] | 2) | (D.lord ? 1 : 0)], 'big') + '</div>' +
    '<h2 class="fu-n">' + esc(D.n) + '</h2><p class="fu-r">' + esc(D.lord ? T.lord + (D.house ? ', ' + D.house : '') : fill(T.head, { h: D.house || '가문' })) + '</p>' + (sub ? '<p class="fu-sub">' + esc(sub) + '</p>' : '') +
    '<p class="fu-how">' + esc(T.grave) + '</p>' +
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



var passEnd = { s: null, tm: 0 };
var tried = new WeakSet();      // 기록을 남기려다 못 남긴 줄 (같은 줄을 들판에서 거듭 다시 묻지 않는다)
function dueHeads(s) {
  if (!s) return [];
  var now = num(s.time, 0), t0 = s.eg && num(s.eg.gen, 1) > 1 ? num(s.eg.t0, 0) : -1, t1 = passEnd.s === s ? passEnd.tm : -1, P = K.P(s);
  return (Array.isArray(s.fallen) ? s.fallen : []).filter(function (f) { return f && typeof f === 'object' && f.f && !f.fn && !tried.has(f) && f.tm != null && isFinite(+f.tm) && +f.tm > t0 && +f.tm > t1 && now - (+f.tm) <= DS.FUN.late && !(f.pid && P[f.pid] && P[f.pid].fn); });
}
DS.funeralDue = function () { var s = G.save; if (!s || G.stand || (DS.egPassOn && DS.egPassOn(s))) return false; return dueHeads(s).length > 0; };
function lapsed(s, pid) { var lg = s.lin && Array.isArray(s.lin.log) ? s.lin.log : []; for (var i = lg.length - 1; i >= Math.max(0, lg.length - 12); i--) if (lg[i] && lg[i].t === 'lapse' && lg[i].b === pid) return true; return false; }

DS.funeralWrap = function (cb, mine) {
  var s = G.save; if (!s || !s.lin || G.stand) return cb;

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

var ec0 = DS.egClose;
if (ec0) DS.egClose = function (s) { var r = ec0.apply(this, arguments); try { if (r && s) passEnd = { s: s, tm: num(s.time, 0) }; } catch (x) {} return r; };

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











var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.CUTIN_TXT = { boss: '결정타', bossBy: '{a}의 한 방', trio: '삼합기 · 극', last: '혼자 남았다', lastSub: ['깃발은 아직 서 있다', '물러설 곳이 없다', '남은 것은 하나'], lastMar: '악! 혼자서도 기합이라는 것이다!' };
DS.CUTIN = { ms: 1050, ms15: 900, ms2: 780, lite: 0.8, min: 600, lastWait: 1700 };
var U = DS.ui, K = DS.cnKit;
if (!U || !K || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc, tm = 0;
function calm() { return !!(U.calm && U.calm()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function on() { return mode() !== 'off' && (!G.quiet || !!DS.cutinForce); }
function sfx(n) { try { var Au = DS.Audio; if (!Au.has || Au.has(n)) Au.sfx(n); } catch (x) {} }
function durMs() {
  var sv = G.save, spd = DS.spdOf ? DS.spdOf(sv && sv.opt && sv.opt.speed) : 1, C = DS.CUTIN, d = spd >= 2 ? C.ms2 : spd >= 1.5 ? C.ms15 : C.ms;
  if (DS.fxLite && DS.fxLite()) d *= C.lite; if (mode() === 'short') d *= C.lite;
  return Math.max(C.min, Math.round(d));
}

function bust(name, pal, flip) {
  var src = null;
  try { if (DS.ART === 'new' && DS.artCanvas) src = DS.artCanvas(name, pal || null, { bust: 1, flip: !!flip }); } catch (x) { src = null; }
  if (!src) { try { src = DS.spriteCanvas(name, pal || null, { hd: 1, flip: !!flip }); } catch (x2) { src = null; } }
  if (!src || !src.width) return null;
  var c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0);
  if (src.bust) c.className = 'bust';
  return c;
}
function unitPic(u, flip) {      // 싸움터의 한 사람 → 초상
  if (!u) return null;
  try {
    if (u.side !== 'ally' && (u.fw > 1 || u.fh > 1) && DS.bigPortrait) { var b = DS.bigPortrait(u.type, u.fw || 1, u.fh || 1, 1); if (b) { var c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); c.className = 'big'; return c; } }
    var nm = DS.unitSpriteName ? DS.unitSpriteName(u) : DS.unitSprite(u)[0], pal = DS.unitSprite(u)[1];
    return bust(nm, pal, flip);
  } catch (x) { return null; }
}
function unitName(u) {
  if (!u) return '';
  var sv = G.save;
  try { if (u.side === 'ally' && u.role === 'cmd' && sv && sv.chars[u.ch]) return DS.charName(sv.chars[u.ch], sv) || u.name || ''; } catch (x) {}
  return u.mn || u.name || '';
}
function clear(el) { [].forEach.call(el.querySelectorAll('canvas'), function (c) { c.width = 0; c.height = 0; }); el.innerHTML = ''; }

function show(kind, data) {
  var sg = document.getElementById('s-game'); if (!sg || !sg.getClientRects().length) return 0;      // 싸움 화면이 보일 때만
  var el = document.getElementById('cutin'); if (!el) { el = document.createElement('div'); el.id = 'cutin'; el.setAttribute('aria-hidden', 'true'); sg.appendChild(el); }
  clearTimeout(tm); clear(el);
  var d = durMs(), pics = (data.pics || []).filter(Boolean).slice(0, 3), cm = calm();
  el.className = 'k-' + kind + (pics.length >= 3 ? ' n3' : pics.length === 2 ? ' n2' : '') + (cm ? ' calm' : '') + (DS.fxLite && DS.fxLite() ? ' lite' : '');
  el.style.setProperty('--cd', d + 'ms'); el.style.setProperty('--cc', data.c || '#f6cf57');
  el.innerHTML = '<div class="ci-pl"><i class="ci-ln"></i><span class="ci-ps">' + pics.map(function (p, i) { return '<i class="ci-f" style="--i:' + i + '"></i>'; }).join('') + '</span>' +
    '<span class="ci-t"><small>' + esc(data.tag || '') + '</small><b>' + esc(data.name || '') + '</b>' + (data.sub ? '<em>' + esc(data.sub) + '</em>' : '') + '</span>' +
    (data.foe ? '<span class="ci-foe"></span>' : '') + '</div>';
  var fs = el.querySelectorAll('.ci-f'); pics.forEach(function (p, i) { if (fs[i]) fs[i].appendChild(p); });
  if (data.foe) el.querySelector('.ci-foe').appendChild(data.foe);
  void el.offsetWidth; el.classList.add('on');
  el.dataset.k = kind; el.dataset.ms = d; el.dataset.n = (+el.dataset.n || 0) + 1;
  if (data.snd) sfx(data.snd);
  tm = setTimeout(function () { el.classList.remove('on'); clear(el); }, d + 40);
  return d;
}

DS.cutin = function (kind, o) {
  o = o || {};
  if (!on() && !o.force) return 0;
  try {
    if (kind === 'boss') {
      var foe = o.foe, by = o.by; if (!foe) return 0;
      return show('boss', { tag: T.boss, name: foe.name || '', sub: by ? K.fill(T.bossBy, { a: unitName(by) }) : '', pics: [by && by.side === 'ally' ? unitPic(by, false) : null], foe: unitPic(foe, true), c: '#ff4d6d', snd: 'slam' });
    }
    if (kind === 'trio4') {
      var e = o.e, sim = o.sim || G.sim, ent = DS.trioEntry ? DS.trioEntry(e.key) : null, ord = (ent && ent.order) || [], pics = ord.map(function (c) { return unitPic(sim.trioMem ? sim.trioMem(c) : null, false); });
      var pal = DS.TRIO_PAL && ord[0] && DS.TRIO_PAL[ord[0]] ? DS.TRIO_PAL[ord[0]][0] : '#f6cf57';
      var d = show('trio4', { tag: T.trio, name: e.name || '', sub: e.shout || '', pics: pics, c: pal });
      var pl = document.getElementById('trioplate'); if (d && pl) { pl.classList.add('cn4'); setTimeout(function () { pl.classList.remove('cn4'); }, 1750); }      // 가운데 이름판의 글 상자는 컷인이 대신한다 (빛살은 그대로)
      return d;
    }
    if (kind === 'raid') {      // 8.3.0 숙적 난입 (nemraid.js): 우리 앞사람과 숙적이 마주 선다
      if (!o.foe) return 0;
      return show('boss', { tag: o.tag || '', name: o.name || '', sub: o.sub || '', pics: [o.by ? unitPic(o.by, false) : null], foe: unitPic(o.foe, true), c: '#ff4d6d', snd: 'slam' });
    }
    if (kind === 'joint') {      // 8.2.0 합동 필살기 (jointult.js): 두 사람의 초상이 갈라 선다
      if (!o.a || !o.b) return 0;
      return show('joint', { tag: o.tag || '', name: o.name || '', sub: unitName(o.a) + ' · ' + unitName(o.b), pics: [unitPic(o.a, false), unitPic(o.b, true)], c: '#ffd75e', snd: 'slam' });
    }
    if (kind === 'last') {
      var u = o.u; if (!u) return 0;
      var sv = G.save, ch = sv && sv.chars[u.ch], mar = ch && (ch.cls === 'mar' || ch.cls === 'xmar');
      return show('last', { tag: unitName(u), name: T.last, sub: mar ? T.lastMar : K.pick(T.lastSub, (u.ch | 0) + ((G.scn && G.scn.id) | 0)), pics: [unitPic(u, false)], c: ch && DS.FLAG && DS.FLAG[ch.cls] ? DS.FLAG[ch.cls] : '#cfe3ff', snd: 'warn' });
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return 0;
};
DS.cutinInfo = function () { var el = document.getElementById('cutin'); return el ? { on: el.classList.contains('on'), k: el.dataset.k || '', ms: +el.dataset.ms || 0, n: +el.dataset.n || 0, calm: el.classList.contains('calm'), lite: el.classList.contains('lite'), text: el.innerText || el.textContent || '' } : null; };

function cmds(sim, alive) { return sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && (!alive || !u.dead); }); }
function foesLeft(sim) { return sim.units.some(function (u) { return u.side === 'enemy' && !u.dead; }); }
DS.cutinDie = function (e, sim) {
  try {
    if (!e || !sim || G.sim !== sim || G.stand || !G.view) return;
    var w = G.view.vu[e.id], u = w && w.u; if (!u || e.flee) return;
    if (u.fin === 'king' && DS.finStage && DS.finStage.on()) return;      // 32화의 왕: 마지막 일격은 finalstage.js 가 맡는다. 띠를 겹치지 않는다
    var scn = G.scn, real = scn && !scn.stand;

    var bk = scn && scn.boss ? String(scn.boss) : '', B2 = bk && DS.BOSSES && DS.BOSSES[bk] ? DS.BOSSES[bk].phase2 : '';
    if (u.side === 'enemy' && u.role === 'boss' && (scn ? (e.id === G.bossId || u.type === bk || (B2 && u.type === B2)) : true)) {
      var by = e.by ? sim.byId[e.by] : null; if (by && by.side !== 'ally') by = null;
      if (by && by.owner && by.role !== 'merc' && by.role !== 'cmd' && sim.byId[by.owner]) by = sim.byId[by.owner];      // 부른 것이 쓰러뜨렸으면 부른 사람
      if (real && !scn.pit && scn.id >= 1 && DS.filmBossKill && G.save) {
        var look = null; try { look = by ? [DS.unitSpriteName(by), DS.unitSprite(by)[1] || '', 0, by.role === 'cmd' && by.ch === G.save.hero ? 1 : 0] : null; } catch (x) { look = null; }
        DS.filmBossKill(G.save, { sid: scn.id, b: String(scn.boss || u.type || ''), n: by ? unitName(by) : '', f: look });
      }
      DS.cutin('boss', { by: by, foe: u });
      return;
    }

    if (u.side === 'ally' && u.role === 'cmd' && real && !sim._cnLast && on()) {
      var all = cmds(sim, false), left = cmds(sim, true).filter(function (x) { return x.id !== e.id; });
      if (all.length >= 2 && left.length === 1 && foesLeft(sim)) {
        sim._cnLast = 1;
        var one = left[0];
        setTimeout(function () { if (G.sim !== sim || G.ending || one.dead || !foesLeft(sim) || cmds(sim, true).length !== 1) return; DS.cutin('last', { u: one }); }, G.quiet ? 60 : DS.CUTIN.lastWait);      // 쓰러지는 장면이 지나간 뒤에
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
};
})();

// 전민 2.16.0 「오래 하는 것」의 온라인 쪽 공용: 다른 플레이어의 공개 기록 문서(players/{uid})를 가끔 한 번 읽어 쥔다. 주간 도전 기록판(weekly.js)과 길손(visit.js)이 쓴다.
//   쓰는 쪽: 내 문서의 덧붙는 칸 x (online.js pubWrite 가 DS.onlineXP 의 함수들을 불러 모은다). x = { w: [주 번호, 점수, 초, 선 사람, 막은 물결], l: [성별, 살빛, 깃발 말 번호] } — 글자는 하나도 없다 (이름은 기록 줄의 것 그대로).
//   읽는 쪽: 구독하지 않는다. 필요할 때 한 번 (최근에 온 60명), 10분에 한 번까지. 받은 것은 이 기기에 6시간 쥔다 (끊겨도 그것으로 그린다).
//   남의 글은 믿지 않는다: 문서 번호 · 병과 · 단 · 숫자 범위를 거르고, 이름은 길이를 자르고 이름 거르개(DS.nameOK)를 통과한 것만 이름으로 쓴다 (못 통과하면 이름 없이). 그릴 때는 늘 esc.
//   런타임이 없거나(봇 · 머리 없는 시험 · 로그인 안 함) 실패하면 빈 목록. 게임은 아무것도 기다리지 않는다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var PC = DS.PEERS = { gap: 600000, keep: 21600000, n: 60, wait: 9000, key: 'tenbanners_lt_peers' };
var mem = null, memAt = 0, busy = false, lastTry = 0, fake = null, waiters = [];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function cleanName(v) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"'`\\]/g, '').trim()).slice(0, 8).join(''); }
function int(v, lo, hi) { return typeof v === 'number' && isFinite(v) && v === Math.floor(v) && v >= lo && v <= hi ? v : null; }
// 문서 하나 → 믿을 수 있는 줄 { id, name (거르개를 통과한 이름 또는 ''), cls, tier, at, x } 또는 null
function row(id, d) {
  if (!okId(id) || !d || typeof d !== 'object') return null;
  var cls = typeof d.cls === 'string' && own(DS.CLASSES || {}, d.cls) ? d.cls : null; if (!cls) return null;
  var C = DS.CLASSES[cls], tier = int(d.tier, C.start || 1, DS.MAX_TIER || 10); if (tier == null) return null;
  var nm = cleanName(d.name), ok = false; try { ok = !!(nm && DS.nameOK && DS.nameOK(nm)); } catch (e) { ok = false; }
  var at = +d.at; if (!(at > 1.6e12 && at < Date.now() + 864e5)) at = 0;
  var x = d.x && typeof d.x === 'object' && !Array.isArray(d.x) ? d.x : null, xs = null;
  if (x) { try { if (JSON.stringify(x).length <= 400) xs = { w: Array.isArray(x.w) ? x.w.slice(0, 6) : null, l: Array.isArray(x.l) ? x.l.slice(0, 4) : null }; } catch (e) { xs = null; } }
  return { id: id, name: ok ? nm : '', cls: cls, tier: tier, at: at, x: xs };
}
DS.peerRow = row;
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function fromCache() {
  if (mem) return mem;
  try {
    var c = JSON.parse(lsGet(PC.key) || 'null');
    if (c && Array.isArray(c.rows) && +c.at > Date.now() - PC.keep && +c.at <= Date.now() + 60000) { mem = c.rows.map(function (r) { return r && row(r.id, r.d); }).filter(Boolean); memAt = +c.at; }
  } catch (e) { mem = null; }
  return mem || [];
}
function O() { return DS.Online || null; }
function me() { var o = O(); return o && o.uid ? o.uid : null; }
DS.peersMe = me;
// 지금 쥔 것 (나는 뺀다). 시험이 끼워 넣은 것이 있으면 그것
DS.peersNow = function () { var m = me(); return (fake || fromCache()).filter(function (r) { return r && r.id !== m; }); };
DS.peersAge = function () { return fake ? 0 : memAt ? Date.now() - memAt : -1; };
DS.peersState = function () { var o = O(); return fake ? 'ok' : !o || o.st !== 'ready' || !o.db ? 'off' : busy ? 'load' : memAt ? 'ok' : 'none'; };
// 시험 · 미리 보기: 가짜 문서를 끼운다 ([{ id, d }] — 진짜 문서와 같은 거르개를 지난다). null 이면 걷는다
DS.peersFake = function (docs) { fake = docs ? docs.map(function (r) { return r && row(r.id, r.d); }).filter(Boolean) : null; return fake ? fake.length : 0; };
// 읽기: cb(줄들) 을 한 번 부른다. 쥔 것이 새것이면(10분 안) 바로, 아니면 한 번 읽고 (실패 · 꺼짐이면 쥔 것 그대로)
DS.peersGet = function (cb, force) {
  var done = function () { if (cb) { try { cb(DS.peersNow()); } catch (e) { if (DS.DEBUG) throw e; } } };
  if (fake || typeof window === 'undefined') { done(); return; }
  var o = O(), now = Date.now();
  fromCache();
  if (!o || o.st !== 'ready' || !o.db || (memAt && now - memAt < PC.gap && !force) || now - lastTry < (force ? 20000 : PC.gap / 4)) { done(); return; }
  waiters.push(done); if (busy) return;
  busy = true; lastTry = now;
  var unsub = null, fin = false, t = setTimeout(function () { end(null); }, PC.wait);
  function end(rows) {
    if (fin) return; fin = true; clearTimeout(t); busy = false;
    try { if (unsub) unsub(); } catch (e) {}
    if (rows) { mem = rows.map(function (r) { return row(r.id, r.d); }).filter(Boolean); memAt = Date.now(); lsSet(PC.key, JSON.stringify({ at: memAt, rows: rows.slice(0, PC.n).map(function (r) { return { id: r.id, d: slim(r.d) }; }) })); }
    var w = waiters; waiters = []; w.forEach(function (f) { f(); });
  }
  try {
    unsub = o.db.collection('players').orderBy('at', 'desc').limit(PC.n).onSnapshot(function (snap) {
      if (snap && snap.metadata && snap.metadata.fromCache) return;      // 기기에 남은 옛 것 말고 서버 것을 기다린다
      var rows = []; ((snap && snap.docs) || []).forEach(function (d) { try { if (d.exists !== false) rows.push({ id: d.id, d: d.data() }); } catch (e) {} });
      end(rows);
    }, function () { end(null); });
  } catch (e) { end(null); }
};
function slim(d) { d = d || {}; return { name: cleanName(d.name), cls: String(d.cls || '').slice(0, 12), tier: +d.tier || 0, at: +d.at || 0, x: d.x && typeof d.x === 'object' ? d.x : null }; }      // 기기에 쥘 때도 쓸 칸만
// 내 문서에 덧붙일 칸을 모으는 곳 (online.js 가 읽는다)
DS.onlineXP = DS.onlineXP || [];
})();














var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


var WK = DS.WK = {
  L: 100, party: 3,
  limit: 240, shortBy: 40,              // 제한 시간 (엔진 초) · 비틀기 「급한 싸움」
  first: 2.5, rest: 3, press: 60,       // 첫 물결까지 · 물결 사이 · 한 물결이 이보다 길면 다음 물결이 그냥 온다
  live: 14,                             // 한꺼번에 서 있는 적
  mobs: [5, 6, 5, 8, 5],                // 물결마다의 무리 (셋째 물결에 작은 보스, 다섯째에 보스)
  k: 1.0, mobHp: 1.0, mobAtk: 1.15, midHp: 2.0, midAtk: 1.4, bossHp: 3.8, bossAtk: 1.65, twinHp: 0.62, bossRef: 3000,      // 맞춘 셋이 자동으로 싸우면 절반쯤 끝까지 막는 세기 (손으로 다루면 더 간다)
  heroHp: 1.0, heroAtk: 0.6,            // 비틀기 「이름 잃은 영웅」 (stand.js 의 영웅 줄에 곱한다)
  sparHp: 2.0, sparAtk: 1.2, sparLimit: 150,      // 길손과 겨루기 (visit.js): 맞춘 셋과 길손 하나
  heal: 0.08,                           // 물결을 막으면 돌아오는 체력 · 마나
  kit: { herb: 3, mana: 2, endo: 1 },   // 정해진 꾸러미
  sc: { wave: 1000, sec: 12, alive: 300, ovk: 50, ovkMax: 600, cap: 12000 },
  rw: { part: { herb: 2, mana: 1 }, best: { endo: 1 }, gold: 100 },
  open: 3,                              // 시나리오 3을 깬 뒤부터
  hist: 8
};
var TW = DS.WK_TWIST = {
  noitem: { n: '빈 가방', d: '약초와 마나초를 쓸 수 없다' },
  rage: { n: '성난 적', d: '적의 공격이 25% 세다' },
  fast: { n: '빠른 적', d: '적이 20% 더 자주 움직인다' },
  hero: { n: '이름 잃은 영웅', d: '둘째와 넷째 물결에 이름 잃은 영웅이 낀다' },
  noult: { n: '잠든 필살기', d: '필살기를 쓸 수 없다' },
  short: { n: '급한 싸움', d: '제한 시간이 40초 짧다' },
  twin: { n: '두 우두머리', d: '마지막 물결에 보스가 둘 온다' },
  thick: { n: '많은 무리', d: '무리가 절반 더 온다' }
};
var TWK = ['noitem', 'rage', 'fast', 'hero', 'noult', 'short', 'twin', 'thick'];
var MAPS = [
  { th: ['nether', 'styx', 'ruins', 'palace', 'tomb'], rows: [
    '###############', '#_____________#', '#__p_______p__#', '#_____________#', '#_____p_p_____#', '#_____________#', '#_____________#', '_______________', '_______________',
    '_______________', '#_____________#', '#___p_____p___#', '#_____________#', '#_____________#', '#__p_______p__#', '#_____________#', '###############'] },
  { th: ['grass', 'meadow', 'highland', 'jungle'], rows: [
    '###############', '#.............#', '#..f.......f..#', '#.............#', '#....h...h....#', '#.............#', '#.............#', '...............', '...............',
    '...............', '#.............#', '#...f.....f...#', '#.............#', '#.............#', '#..h.......h..#', '#.............#', '###############'] },
  { th: ['desert', 'snow', 'highland', 'grass'], rows: [
    '###############', '#.............#', '#.....h.h.....#', '#.............#', '#..f.......f..#', '#.............#', '#......h......#', '...............', '...............',
    '...............', '#.............#', '#..h.......h..#', '#.............#', '#.............#', '#....f...f....#', '#.............#', '###############'] }
];
var PLACE = { nether: '어스름 마당', styx: '검은 강가', ruins: '옛 성터', palace: '빈 궁전', tomb: '옛 무덤', grass: '바람 부는 들', meadow: '꽃 핀 들', highland: '높은 언덕', jungle: '깊은 숲', desert: '모래 마당', snow: '눈 덮인 마당' };
var HOLD = [7, 9], GATE = [[7, 1], [5, 2], [9, 2]];
var TX = DS.WK_TXT = {
  title: '주간 도전', sub: '한 주에 하나, 모두 같은 싸움',
  week: '{m}월 {d}일 주', left: '새 도전까지 {t}', leftD: '{d}일 {h}시간', leftH: '{h}시간 {m}분', leftM: '{m}분',
  stageH: '이번 주의 싸움', waves: '물결 {n}번', limit: '제한 {t}', boss: '우두머리', mid: '가운데 보스',
  twistH: '이번 주의 비틀기',
  ruleH: '겨루는 법', ruleSub: '모두 같은 조건, 몇 번이든 다시',
  rules: ['맹주와 출전한 가주 둘이 나선다. 모두 제 병과의 10단 10레벨, 기본 장비로 맞춘다.', '가방은 정해진 꾸러미를 쓴다. 약초 {h}, 마나초 {m}, 기운초 {e}.', '쓰러져도 잃는 것이 없다. 몇 번이든 다시 할 수 있다.', '점수는 막은 물결, 남은 시간, 선 사람, 넘치게 친 몫으로 센다.'],
  kitNo: '이번 주는 가방을 쓸 수 없다.',
  whoH: '나서는 사람',
  bestH: '내 기록', best: '이번 주 최고 {s}점', bestNone: '이번 주는 아직 기록이 없다', tries: '{n}번 싸웠다', pb: '지금까지 최고 {s}점',
  rwH: '보상 (한 주에 한 번씩)', rwPart: '싸움을 끝내면 {r}', rwBest: '내 최고 점수를 넘으면 {r}', got: '받았다', gold: '골드 {n}',
  boardH: '이번 주 기록판', boardMe: '나', boardNone: '아직 다른 기록이 없다. 첫 줄의 주인이 될 수 있다.', boardOff: '온라인이 아니어서 내 기록만 보인다.', boardShare: '설정에서 나누기를 켜면 다른 맹주의 기록이 보인다.', boardLoad: '기록을 읽는 중이다',
  rank: '{n}위', rankOf: '{n}명 가운데 {r}위', anon: '이름 없는 맹주', pts: '{s}점', sec: '{t}',
  go: '도전한다', again: '다시 도전', back: '마을로', lockScn: '시나리오 3을 깨면 열린다', lockTown: '마을에서 도전할 수 있다', lockHero: '맹주가 서 있어야 도전할 수 있다', lockBusy: '지금은 도전할 수 없다',
  rowN: '주간 도전', rowSub: '이번 주 최고 {s}점', rowSubNone: '한 주에 하나, 점수 겨루기', rowLock: '시나리오 3을 깬 뒤',
  ban: '능력치는 모두 같다. 솜씨로 겨룬다.',
  quest: '주간 도전: 물결 {n}/{N}, 선 사람 {k}', questWait: '주간 도전: 곧 첫 물결이 온다', questEnd: '주간 도전: 끝났다', quitB: '그만두기',
  quitH: '여기서 그만둘까?', quitP: '지금까지 막은 물결 {w}번으로 점수를 센다.', quitY: '그만둔다', quitN: '더 싸운다',
  waveT: '물결 {n}', waveL: ['첫 무리가 온다', '무리가 늘었다', '가운데 보스가 나섰다', '숨 돌릴 틈이 없다', '마지막이다. 우두머리가 온다'],
  clearF: '물결을 막았다', press: '다음 물결이 밀려온다',
  endWin: '다섯 물결을 모두 막았다', endFall: '모두 쓰러졌다', endTime: '시간이 다 됐다', endQuit: '칼을 거두었다',
  resH: '주간 도전 결과', scoreL: '점수', newBest: '이번 주 최고 기록', newPb: '내 최고 점수를 넘었다',
  bk: { wave: '막은 물결 {w}번', sec: '남은 시간 {t}초', alive: '선 사람 {a}명', ovk: '넘치게 친 몫' },
  rwGot: '보상', rwNone: '이번 주 보상은 이미 받았다',
  link: '주간 도전', linkSub: '점수 겨루기',
  sparQ: '겨루기: 길손을 쓰러뜨려라', sparEnd: '겨루기: 끝났다', sparQuitP: '겨루기를 그만둔다. 잃는 것은 없다.'
};
function fillT(t, o) { return String(t || '').replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : ''; }); }
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function nat(v, hi) { v = Math.round(+v); return isFinite(v) && v > 0 ? Math.min(hi, v) : 0; }


DS.wkDay = function (ms) { return Math.floor(((ms == null ? Date.now() : ms) + 32400000) / 86400000); };      // 한국 시간의 날 번호
DS.wkKey = function (ms) { return Math.floor((DS.wkDay(ms) + 3) / 7); };      // 월요일에 바뀐다
DS.wkStartMs = function (key) { return (key * 7 - 3) * 86400000 - 32400000; };      // 그 주 월요일 0시 (한국 시간)
DS.wkLabel = function (key) { var d = new Date(DS.wkStartMs(key) + 32400000); return fillT(TX.week, { m: d.getUTCMonth() + 1, d: d.getUTCDate() }); };
DS.wkLeft = function (ms) {
  ms = ms == null ? Date.now() : ms; var left = Math.max(0, DS.wkStartMs(DS.wkKey(ms) + 1) - ms), m = Math.floor(left / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  return fillT(TX.left, { t: d ? fillT(TX.leftD, { d: d, h: h % 24 }) : h ? fillT(TX.leftH, { h: h, m: m % 60 }) : fillT(TX.leftM, { m: Math.max(1, m) }) });
};
DS.wkClock = function (t) { t = Math.max(0, Math.round(+t || 0)); var s = t % 60; return Math.floor(t / 60) + ':' + (s < 10 ? '0' : '') + s; };


var POOL = null, EVEN = {}, PLAN = {};
function pool() { if (!POOL) POOL = DS.standPool ? DS.standPool().filter(function (b) { return DS.BOSSES[b] && !DS.BOSSES[b].phase2; }) : []; return POOL; }
function mobsOf(boss) { var sc = (DS.SCENARIOS || []).filter(function (s) { return s.boss === boss; })[0]; return sc && sc.mobs && sc.mobs.length ? sc.mobs.filter(function (m) { return DS.ENEMIES ? !!DS.ENEMIES[m] : true; }) : []; }
function bossEven(id) { if (EVEN[id] == null) { var u = DS.enemySpec(null, WK.L, { boss: id, diff: 1, small: true }); EVEN[id] = Math.max(0.7, Math.min(1.6, WK.bossRef / Math.max(1, u.mhp))); } return EVEN[id]; }
DS.wkPlan = function (key) {
  key = Math.round(+key) || DS.wkKey();
  if (PLAN[key]) return PLAN[key];
  var r = DS.rng((key * 7919 + 4099) >>> 0), P = pool(), i;
  for (i = 0; i < 3; i++) r();
  var pick = function (a) { return a[Math.floor(r() * a.length) % a.length]; };
  var M = MAPS[Math.floor(r() * MAPS.length) % MAPS.length], th = pick(M.th);
  var boss = P.length ? pick(P) : null, mid = boss, g = 0;
  while (P.length > 1 && mid === boss && g++ < 12) mid = pick(P);
  var mobs = []; [boss, mid].forEach(function (b) { mobsOf(b).forEach(function (m) { if (mobs.indexOf(m) < 0) mobs.push(m); }); });
  if (!mobs.length) mobs = ['demon', 'gargoyle', 'ghost', 'darkMage'];
  var t1 = pick(TWK), tw = [t1], t2 = pick(TWK);
  if (r() < 0.6 && t2 !== t1 && !(t1 === 'noitem' && t2 === 'noult') && !(t1 === 'noult' && t2 === 'noitem')) tw.push(t2);
  var has = function (k) { return tw.indexOf(k) >= 0; };
  var waves = WK.mobs.map(function (m, wi) {
    var n = Math.round(m * (has('thick') ? 1.5 : 1)), list = [];
    for (var j = 0; j < n; j++) list.push(pick(mobs));
    return { m: list, mid: wi === 2 ? mid : null, boss: wi === WK.mobs.length - 1 ? (has('twin') ? [boss, mid] : [boss]) : null, hero: has('hero') && (wi === 1 || wi === 3) ? pick(DS.STAND.hero.cls) : null };
  });
  var p = { key: key, seed: ((key * 2654435761) >>> 0) % 2147483000 + 7, rows: M.rows, theme: th, place: PLACE[th] || TX.title, boss: boss, mid: mid, mobs: mobs, tw: tw, waves: waves, N: waves.length,
    limit: WK.limit - (has('short') ? WK.shortBy : 0), kit: has('noitem') ? {} : { herb: WK.kit.herb, mana: WK.kit.mana, endo: WK.kit.endo } };
  PLAN[key] = p; return p;
};
DS.wkHas = function (plan, k) { return !!plan && plan.tw.indexOf(k) >= 0; };


function starts(rows) {
  var a = []; for (var y = 7; y <= 13; y++) for (var x = 2; x <= 12; x++) { var c = rows[y].charAt(x); if (c === '_' || c === '.') a.push([x, y]); }
  var d = function (p) { return Math.abs(p[0] - HOLD[0]) + Math.abs(p[1] - HOLD[1]) * 1.3; };
  return a.sort(function (p, q) { return d(p) - d(q) || p[1] - q[1] || p[0] - q[0]; });
}
DS.wkIds = function (s) {
  if (!s || !s.chars || !DS.partyIds) return [];
  var ids = DS.partyIds(s), h = s.chars[s.hero];
  if (!DS.ascSolo(s) || !h || h.vac || h.down || !h.ps) return ids.slice(0, WK.party);
  return [+s.hero].concat(ids, DS.sortieRank(s).map(function (c) { return c.id; })).filter(function (id, i, a) { return a.indexOf(id) === i; }).slice(0, WK.party);      // 7.4.0: 주간 도전은 모두 10단으로 맞추니 11단이 혼자 나가는 규칙이 없다
};
DS.wkSpec = function (s, ch, plan) {
  var hid = +s.hero, hero = ch.id === hid, who = DS.bearer ? DS.bearer(s, ch, 1) : null;
  var real = DS.cmdSpec(ch, hero, who);
  var ref = { id: -1, cls: ch.cls, L: WK.L, st: ch.st }; DS.stdGear(ref, DS.tierOfL(WK.L));
  var u = DS.cmdSpec(ref, false, null);
  var a = DS.lgVal ? DS.lgVal(null, 'hp') : 0, b = DS.lgVal ? DS.lgVal(null, 'spd') : 0;      // 가호가 얹은 몫을 도로 뺀다 (누구나 같은 줄)
  if (a) { u.mhp = Math.round(u.mhp / (1 + a / 100)); }
  if (b && u.spd) u.spd = u.spd / (1 + b / 100);
  u.hp = u.mhp; u.mp = u.mmp;
  if (who && DS.wiStatApply && DS.wiOk && DS.wiOk(who.wi)) DS.wiStatApply(u, who.wi);      // 위인의 특색 (wi_stats.js): 맞춘 몸에도 그 위인의 결은 남는다 (곱이 1 이라 누구에게도 덤이 아니다)
  u.id = real.id; u.ch = real.ch; u.name = real.name; u.hero = !!hero; u.st = real.st; u.wkN = hero ? (s.name || real.name) : ((who && (who.ttl || who.n)) || real.name);
  ['bear', 'sx', 'plook', 'mn'].forEach(function (k) { if (real[k] != null) u[k] = real[k]; });
  u.trait = null; u.twin = false; u.survX = false; u.fx = null;
  var std = { L: WK.L, g: 3 }, id = null;
  if (!DS.wkHas(plan, 'noult') && DS.BAL && DS.BAL.ult !== false) {
    try { id = hero ? (DS.ultInnate ? DS.ultInnate(s) : null) || (DS.ultRoll && who ? DS.ultRoll(s, who) : null) : who && DS.ultBorn ? DS.ultBorn(who) : null; } catch (x) { id = null; }
    if (id && DS.SK_ALIAS && DS.SK_ALIAS[id] && DS.skAlias) id = DS.skAlias(id);
    if (id && !(DS.ULTS && DS.ULTS[id])) id = null;
    if (id && DS.ultUp) id = DS.ultUp(id, WK.L);
  }
  u.ult = id || null; u.ultP = id ? DS.ultPow(std) : 1; u.ultR = id ? DS.ultRate(std) : 1;
  return u;
};
DS.wkSpecs = function (s, plan) {
  return DS.wkIds(s).map(function (id) { var ch = s.chars[id]; return ch && DS.CLASSES[ch.cls] ? DS.wkSpec(s, ch, plan) : null; }).filter(Boolean);
};


function Wk(sim, specs, plan) {
  this.wk = 1; this.plan = plan; this.N = plan.N; this.n = 0; this.w = 0; this.k = 0; this.ovk = 0; this.q = []; this.qT = 0;
  this.t0 = sim.t; this.next = sim.t + WK.first; this.done = false; this.over = 0; this.win = false; this.why = ''; this.fall = []; this.names = {}; this.rest = false; this.wT = 0; this.hid = 0; this.n0 = specs.length; this.alive = specs.length;
  var self = this; specs.forEach(function (u) { self.names[u.id] = u.wkN || u.name || ''; });
}
DS.WkCtl = Wk;
var WP = Wk.prototype;
WP.allies = function (sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && u.role === 'cmd'; }); };
WP.foes = function (sim, not) { var c = 0, us = sim.units; for (var i = 0; i < us.length; i++) if (!us[i].dead && us[i].side === 'enemy' && us[i] !== not) c++; return c; };
WP.spot = function (sim) {
  var r = sim.rand(), W = sim.w;
  if (r < 0.5) return { x: 2 + Math.floor(sim.rand() * (W - 4)), y: 1 + Math.floor(sim.rand() * 2) };
  return { x: r < 0.75 ? 0 : W - 1, y: 7 + Math.floor(sim.rand() * 3) };
};
WP.tune = function (u) {
  var p = this.plan; u.exp = 0; u.gold = 0; u.wkU = 1;
  if (DS.wkHas(p, 'rage')) { u.atk = Math.round(u.atk * 1.25); u.mag = Math.round(u.mag * 1.25); }
  if (DS.wkHas(p, 'fast') && u.spd) u.spd = u.spd * 1.2;
  return u;
};
WP.mk = function (sim, type, o) {
  o = o || {};
  var u = DS.enemySpec(type, WK.L, { boss: o.boss, diff: WK.k, x: o.x, y: o.y, grp: o.grp || 'w' + Math.max(1, this.n), small: o.small, hm: o.hm != null ? o.hm : WK.mobHp, am: o.am != null ? o.am : WK.mobAtk });
  return this.tune(u);
};
WP.wave = function (sim) {
  var n = ++this.n, W = this.plan.waves[n - 1], self = this, bosses = (W.boss || []).concat(W.mid ? [W.mid] : []);
  this.wT = sim.t; this.rest = false;
  bosses.forEach(function (id, i) {
    var last = !!W.boss, g = GATE[i % GATE.length];
    var u = self.mk(sim, null, { boss: id, x: g[0], y: g[1], small: true, hm: (last ? WK.bossHp * (bosses.length > 1 ? WK.twinHp : 1) : WK.midHp) * bossEven(id), am: last ? WK.bossAtk : WK.midAtk });
    var nu = sim.add(u); if (nu) { nu.aggro = true; nu.busy = 1.0 + i * 0.35; nu.gauge = 30; sim.emit({ t: 'stdBoss', id: nu.id, n: n, k: i, big: false }); }
  });
  W.m.forEach(function (type) { self.q.push(type); });
  if (W.hero && DS.standHeroSpec) {
    var hp = this.spot(sim), hu = DS.standHeroSpec(W.hero, WK.k);
    var sp = this.plan.spar, kh = sp ? WK.sparHp : WK.heroHp, ka = sp ? WK.sparAtk : WK.heroAtk;
    hu.mhp = hu.hp = Math.round(hu.mhp * kh); hu.atk = Math.round(hu.atk * ka); hu.mag = Math.round(hu.mag * ka); this.tune(hu);
    if (sp) { hu.name = hu.mn = sp.name; hu.arSide = 1; if (sp.sx) hu.sx = sp.sx; if (sp.v) hu.vzV = sp.v; }      // 길손의 이름과 모습 (화면만)
    hu.id = 'wh' + (++this.hid); hu.x = hp.x; hu.y = hp.y; hu.grp = 'w' + n;
    var hn = sim.add(hu); if (hn) { hn.aggro = true; hn.busy = 1.2; hn.gauge = 50; sim.emit({ t: sp ? 'stdBoss' : 'stdHero', id: hn.id, n: n, k: 0, first: false, big: false }); }
  }
  sim.emit({ t: 'wkWave', n: n, N: this.N });
  if (!bosses.length && !this.q.length && !this.foes(sim)) this.cleared(sim);
};
WP.cleared = function (sim) {
  if (this.done || this.w >= this.n) return;
  this.w = this.n; sim.emit({ t: 'wkClear', n: this.n, w: this.w });
  if (this.w >= this.N) { this.end(sim, 'win'); return; }
  this.next = sim.t + WK.rest; this.rest = true;
  this.allies(sim).forEach(function (u) { sim.heal(u, u.mhp * WK.heal, true); if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * WK.heal); });
};
WP.tick = function (sim) {
  sim.combat = true; if (this.done) return;
  var t = sim.t;
  if (this.q.length && t >= this.qT) {
    this.qT = t + 0.4;
    var room = Math.min(3, WK.live - this.foes(sim));
    while (room-- > 0 && this.q.length) { var p = this.spot(sim), nu = sim.add(this.mk(sim, this.q.shift(), { x: p.x, y: p.y })); if (nu) { nu.aggro = true; nu.busy = 0.25 + sim.rand() * 0.3; nu.gauge = 40; } }
  }
  if (this.next != null && t >= this.next && this.n < this.N) { this.next = null; this.wave(sim); }
  else if (this.next == null && this.n < this.N && this.n > 0 && t - this.wT >= WK.press) { this.next = t; sim.emit({ t: 'wkPress', n: this.n + 1 }); }
  if (t - this.t0 >= this.plan.limit) this.end(sim, 'time');
};
WP.died = function (sim, v) {
  if (this.done) return;
  if (v.side === 'enemy') {
    this.k++;
    if (!this.q.length && !this.foes(sim, v) && this.next == null && this.n > this.w) this.cleared(sim);      // 지금까지 온 것을 모두 쓰러뜨렸다
    return;
  }
  if (v.side !== 'ally' || v.role !== 'cmd') return;
  this.fall.push({ id: v.id, n: this.n, t: Math.round(sim.t - this.t0) });
  var live = this.allies(sim);
  if (sim.leader === v.id && live[0]) { sim.leader = live[0].id; sim.emit({ t: 'leader', id: live[0].id }); }
  if (!live.length) this.end(sim, 'fall');
};
WP.end = function (sim, why) {
  if (this.done) return;
  this.done = true; this.over = sim.t; this.why = why || 'quit'; this.win = why === 'win'; this.alive = this.allies(sim).length; this.q.length = 0;
  sim.emit({ t: 'wkEnd', w: this.w, why: this.why });
};
WP.time = function (sim) { return Math.max(0, Math.round(((this.done ? this.over : sim.t) || 0) - this.t0)); };
WP.left = function (sim) { return Math.max(0, this.plan.limit - (((this.done ? this.over : sim.t) || 0) - this.t0)); };
WP.rec = function () {
  var t = Math.max(0, Math.round((this.over || 0) - this.t0)), r = { w: this.w, t: t, a: this.win ? this.alive : 0, win: this.win, why: this.why, k: this.k, ovk: this.ovk, limit: this.plan.limit };
  r.bk = DS.wkScoreParts(r); r.s = r.bk.wave + r.bk.sec + r.bk.alive + r.bk.ovk;
  return r;
};
DS.wkScoreParts = function (r) {
  var C = WK.sc;
  return { wave: C.wave * Math.max(0, r.w || 0), sec: r.win ? Math.round(C.sec * Math.max(0, (r.limit || 0) - (r.t || 0))) : 0, alive: r.win ? C.alive * Math.max(0, r.a || 0) : 0, ovk: Math.min(C.ovkMax, Math.round(C.ovk * Math.max(0, r.ovk || 0))) };
};
DS.wkScoreNow = function (std, sim) {      // 싸우는 동안의 점수 (시간 · 선 사람 몫은 끝나야 붙는다)
  return WK.sc.wave * std.w + Math.min(WK.sc.ovkMax, Math.round(WK.sc.ovk * std.ovk));
};


DS.wkBuild = function (s, plan) {
  plan = plan || DS.wkPlan();
  var specs = DS.wkSpecs(s, plan), std0 = null, inv = {}, k;
  for (k in plan.kit) inv[k] = plan.kit[k];
  var sim = new DS.Sim({ map: plan.rows.slice(), units: [], seed: plan.seed, inv: inv, mode: 'scn', mk: function (type, q) { return std0 ? std0.mk(sim, type, q) : DS.enemySpec(type, WK.L, q); } });
  sim.heroId = 'c' + s.hero;
  var ST = starts(plan.rows), pos = DS.formation ? DS.formation(specs, ST) : specs.map(function (u, i) { return ST[i % ST.length]; }), first = null;
  specs.forEach(function (u, i) {
    u.x = pos[i][0]; u.y = pos[i][1]; u.auto = true; u.hx = HOLD[0]; u.hy = HOLD[1];
    var nu = sim.add(u); if (nu && !first) first = nu;
  });
  sim.leader = first ? first.id : null; sim.hunt = true;
  var std = std0 = new Wk(sim, specs, plan); sim.std = std;
  var hurt0 = sim.hurt;      // 넘치게 친 몫: 적을 쓰러뜨린 한 방이 남은 체력을 넘긴 만큼 (최대 체력의 한 배까지)
  sim.hurt = function (v, dmg) {
    var hp0 = v && !v.dead && v.side === 'enemy' ? v.hp : 0, r = hurt0.apply(this, arguments);
    if (hp0 > 0 && v.dead && dmg > hp0 && v.mhp > 0) std.ovk += Math.min(1, (dmg - hp0) / v.mhp);
    return r;
  };
  return { sim: sim, std: std, specs: specs, plan: plan };
};

DS.wkRun = function (s, plan, o) {
  o = o || {}; var B = DS.wkBuild(s, plan), sim = B.sim, std = B.std, step = o.step || 0.5, guard = 0;
  while (!std.done && guard++ < (B.plan.limit + 60) / step) { sim.update(step); var ev = sim.drain(); if (o.onEv) o.onEv(ev, sim); }
  if (!std.done) std.end(sim, 'time');
  var r = std.rec(); r.n0 = B.specs.length; r.sim = sim; return r;
};


DS.wkFix = function (s) {
  if (!s) return s;
  var w = s.wk; if (w == null) return s;
  if (typeof w !== 'object' || Array.isArray(w)) { delete s.wk; return s; }
  var o = { k: nat(w.k, 1e6), n: nat(w.n, 99999), pb: nat(w.pb, WK.sc.cap), got: { p: nat(w.got && w.got.p, 1e6), b: nat(w.got && w.got.b, 1e6) }, best: null, hist: [] };
  if (w.best && typeof w.best === 'object' && nat(w.best.s, WK.sc.cap)) o.best = { s: nat(w.best.s, WK.sc.cap), t: nat(w.best.t, 999), a: nat(w.best.a, WK.party), w: nat(w.best.w, 9) };
  if (Array.isArray(w.hist)) w.hist.slice(-WK.hist).forEach(function (h) { if (Array.isArray(h) && nat(h[0], 1e6) && nat(h[1], WK.sc.cap)) o.hist.push([nat(h[0], 1e6), nat(h[1], WK.sc.cap)]); });
  if (o.best && o.best.s > o.pb) o.pb = o.best.s;
  s.wk = o; return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.wkFix(r); } catch (x) { delete r.wk; if (DS.DEBUG) throw x; } } return r; };

DS.wkOf = function (s, key, make) {
  key = key || DS.wkKey();
  var w = s && s.wk; if (!w && !make) return null;
  if (!w) w = s.wk = { k: key, n: 0, pb: 0, got: { p: 0, b: 0 }, best: null, hist: [] };
  if (w.k !== key) {
    if (!make) return { k: key, n: 0, pb: w.pb || 0, got: w.got || { p: 0, b: 0 }, best: null, hist: w.hist || [] };
    if (w.best && w.k) { w.hist.push([w.k, w.best.s]); while (w.hist.length > WK.hist) w.hist.shift(); }
    w.k = key; w.n = 0; w.best = null;
  }
  return w;
};
DS.wkCan = function (s) {
  if (!s || !s.chars) return 'lockBusy';
  var open = (s.cleared && (s.cleared[WK.open] || s.crest)) || (DS.egGen && DS.egGen(s) > 1) || (s.wk && s.wk.pb > 0);
  if (!open) return 'lockScn';
  var h = s.chars[s.hero]; if (!h || h.vac || h.down || !h.ps) return 'lockHero';
  if (!DS.wkIds(s).length) return 'lockHero';
  return '';
};

DS.wkSubmit = function (s, rec, key) {
  key = key || DS.wkKey();
  var w = DS.wkOf(s, key, true), sc = Math.max(0, Math.min(WK.sc.cap, Math.round(+rec.s || 0))), out = { s: sc, first: !w.n, best: false, pb: false, rw: { items: {}, gold: 0 }, prev: w.best ? w.best.s : 0, pb0: w.pb || 0 };
  w.n = (w.n || 0) + 1;
  var give = function (items) { for (var k in items) { s.items = s.items || {}; s.items[k] = (s.items[k] || 0) + items[k]; out.rw.items[k] = (out.rw.items[k] || 0) + items[k]; } };
  if (w.got.p !== key) { w.got.p = key; give(WK.rw.part); }
  if (!w.best || sc > w.best.s) { w.best = { s: sc, t: nat(rec.t, 999), a: nat(rec.a, WK.party), w: nat(rec.w, 9) }; out.best = sc > 0; }
  if (sc > (w.pb || 0)) {
    out.pb = true; w.pb = sc;
    if (w.got.b !== key) { w.got.b = key; give(WK.rw.best); var h = s.chars && s.chars[s.hero], g = WK.rw.gold * Math.max(1, Math.min(10, DS.tierOfL((h && h.L) || 1))); s.gold = (s.gold || 0) + g; out.rw.gold = g; }
  }
  return out;
};
DS.wkGoldOf = function (s) { var h = s && s.chars && s.chars[s.hero]; return WK.rw.gold * Math.max(1, Math.min(10, DS.tierOfL((h && h.L) || 1))); };


DS.ltShare = DS.ltShare || function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.vz === false); };

DS.wkPeer = function (r, key) {
  var w = r && r.x && r.x.w; if (!Array.isArray(w)) return null;
  var ok = function (v, lo, hi) { return typeof v === 'number' && isFinite(v) && v === Math.floor(v) && v >= lo && v <= hi; };
  if (w[0] !== key || !ok(w[1], 1, WK.sc.cap) || !ok(w[2], 0, 999) || !ok(w[3], 0, WK.party) || !ok(w[4], 0, 9)) return null;
  if (w[1] > WK.sc.wave * w[4] + WK.sc.sec * WK.limit + WK.sc.alive * WK.party + WK.sc.ovkMax) return null;      // 셈이 맞지 않는 점수
  return { id: r.id, name: r.name, cls: r.cls, tier: r.tier, s: w[1], t: w[2], a: w[3], w: w[4] };
};
DS.wkBoard = function (s, key, peers) {
  key = key || DS.wkKey();
  var rows = [], w = DS.wkOf(s, key, false);
  (peers || []).forEach(function (r) { var p = DS.wkPeer(r, key); if (p) rows.push(p); });
  if (w && w.best && s && s.chars && s.chars[s.hero]) rows.push({ me: 1, name: s.name || '', cls: s.chars[s.hero].cls, tier: DS.tierOfL(s.chars[s.hero].L || 1), s: w.best.s, t: w.best.t, a: w.best.a, w: w.best.w });
  rows.sort(function (a, b) { return b.s - a.s || a.t - b.t || (b.me || 0) - (a.me || 0) || String(a.id).localeCompare(String(b.id)); });
  var rank = 0; rows.forEach(function (r, i) { r.rank = i + 1; if (r.me) rank = i + 1; });
  return { rows: rows, rank: rank, n: rows.length };
};

(DS.ltXP = DS.ltXP || {}).w = function (s) { var key = DS.wkKey(), w = s && s.wk; return w && w.k === key && w.best && w.best.s > 0 ? [key, w.best.s, w.best.t || 0, w.best.a || 0, w.best.w || 0] : null; };

DS.wkQuest = function (std) {
  if (std.plan.spar) return std.done ? TX.sparEnd : TX.sparQ;
  if (std.done) return TX.questEnd;
  if (!std.n) return TX.questWait;
  var sim = DS.G && DS.G.sim;
  return fillT(TX.quest, { n: std.n, N: std.N, k: sim && sim.std === std ? std.allies(sim).length : std.alive });
};
var sq0 = DS.standQuest;
DS.standQuest = function (std) { return std && std.wk ? DS.wkQuest(std) : sq0 ? sq0.apply(this, arguments) : ''; };


if (typeof document === 'undefined') return;
var G = DS.G, U = DS.ui;
function esc(t) { return U.esc(t); }
var LIVE = null;      // 싸우는 동안: { real 진짜 저장, clone 사본, plan, key, back 돌아갈 자리, t0 }

if (DS.Save && DS.Save.store) { var st0 = DS.Save.store; DS.Save.store = function (s) { if (LIVE && s === LIVE.clone) arguments[0] = LIVE.real; return st0.apply(this, arguments); }; }
DS.wkLive = function () { return LIVE; };
function realSave() { return LIVE ? LIVE.real : G.save; }

function itemsTxt(items, gold) {
  var a = []; for (var k in items) if (items[k] && DS.ITEMS[k]) a.push(DS.ITEMS[k].name + ' ' + items[k]);
  if (gold) a.push(fillT(TX.gold, { n: U.fmtN ? U.fmtN(gold) : gold }));
  return a.join(', ');
}
function face(s, ch) { try { return U.charSpr(ch, 3, null, DS.bearer ? DS.bearer(s, ch, 1) : null); } catch (x) { return ''; } }
function bossTag(id, px) { var B = DS.BOSSES[id]; return B && B.sprite ? U.sprTag(B.sprite, B.pal || '', px || 2) : ''; }
function boardHtml(s, key, max) {
  var st = DS.peersState ? DS.peersState() : 'off', share = DS.ltShare(s), B = DS.wkBoard(s, key, share && DS.peersNow ? DS.peersNow() : []);
  var html = '<div class="wkbd" data-n="' + B.n + '">', top = B.rows.slice(0, max || 8);
  if (B.rank && B.rank > top.length) top.push(B.rows[B.rank - 1]);
  top.forEach(function (r, i) {
    var gap = r.me && r.rank > (max || 8) && i === top.length - 1;
    html += (gap ? '<div class="wkgap" aria-hidden="true">···</div>' : '') + '<div class="wkr' + (r.me ? ' me' : '') + (r.rank <= 3 ? ' top' : '') + '"><i class="rk">' + r.rank + '</i><span class="nm"><b>' + esc(r.me ? (r.name || TX.boardMe) : (r.name || TX.anon)) + '</b><small>' + esc(DS.tierName(r.cls, r.tier)) + (r.me ? ' · ' + TX.boardMe : '') + '</small></span><span class="sc"><b class="num">' + (U.fmtN ? U.fmtN(r.s) : r.s) + '</b><small>' + esc(DS.wkClock(r.t)) + '</small></span></div>';
  });
  if (!B.rows.length) html += '<p class="wknone">' + esc(TX.bestNone) + '</p>';
  html += '</div>';
  var note = !share ? TX.boardShare : st === 'off' ? TX.boardOff : st === 'load' ? TX.boardLoad : B.n <= (B.rank ? 1 : 0) ? TX.boardNone : B.rank ? fillT(TX.rankOf, { n: B.n, r: B.rank }) : '';
  if (note) html += '<p class="wknote">' + esc(note) + '</p>';
  return html;
}
DS.wkBoardHtml = boardHtml;
function entryHtml() {
  var s = realSave(), key = DS.wkKey(), plan = DS.wkPlan(key), w = DS.wkOf(s, key, false), B = DS.BOSSES[plan.boss] || {}, html = '';
  html += '<div class="wkhead"><span class="wkbs" aria-hidden="true">' + bossTag(plan.boss, 3) + '</span><div><small>' + esc(DS.wkLabel(key)) + '</small><h4>' + esc(plan.place) + '</h4><p>' + esc(TX.boss) + ' <b>' + esc(B.name || '') + '</b></p><p class="dim">' + esc(fillT(TX.waves, { n: plan.N })) + ' · ' + esc(fillT(TX.limit, { t: DS.wkClock(plan.limit) })) + '</p></div></div>';
  html += '<p class="wkleft">' + esc(DS.wkLeft()) + '</p>';
  html += '<h5 class="wkh">' + esc(TX.twistH) + '</h5><div class="wktw">' + plan.tw.map(function (k) { return '<div class="wkt"><b>' + esc(TW[k].n) + '</b><small>' + esc(TW[k].d) + '</small></div>'; }).join('') + '</div>';
  html += '<h5 class="wkh">' + esc(TX.whoH) + '</h5><div class="wkwho">' + DS.wkIds(s).map(function (id) { var ch = s.chars[id], who = DS.bearer ? DS.bearer(s, ch, 1) : null, nm = id === +s.hero ? (s.name || DS.charName(ch)) : ((who && (who.ttl || who.n)) || DS.charName(ch)); return '<div class="wkp"><span aria-hidden="true">' + face(s, ch) + '</span><b>' + esc(nm) + '</b><small>' + esc(DS.tierName(ch.cls, DS.tierOfL(WK.L))) + '</small></div>'; }).join('') + '</div>';
  html += '<h5 class="wkh">' + esc(TX.bestH) + '</h5><p class="wkbest">' + (w && w.best ? '<b>' + esc(fillT(TX.best, { s: U.fmtN ? U.fmtN(w.best.s) : w.best.s })) + '</b> · ' + esc(fillT(TX.tries, { n: w.n })) : esc(TX.bestNone)) + (w && w.pb ? '<br><small>' + esc(fillT(TX.pb, { s: U.fmtN ? U.fmtN(w.pb) : w.pb })) + '</small>' : '') + '</p>';
  var gp = !!(w && w.got && w.got.p === key), gb = !!(w && w.got && w.got.b === key);
  html += '<h5 class="wkh">' + esc(TX.rwH) + '</h5><ul class="wkrw"><li class="' + (gp ? 'got' : '') + '">' + esc(fillT(TX.rwPart, { r: itemsTxt(WK.rw.part) })) + (gp ? '<i>' + esc(TX.got) + '</i>' : '') + '</li><li class="' + (gb ? 'got' : '') + '">' + esc(fillT(TX.rwBest, { r: itemsTxt(WK.rw.best, DS.wkGoldOf(s)) })) + (gb ? '<i>' + esc(TX.got) + '</i>' : '') + '</li></ul>';
  var fon = !!(U.FOLD && U.FOLD.wkrule);      // 3.0.0: 겨루는 법은 접어 둔다
  html += '<button class="pfold' + (fon ? ' on' : '') + '" data-pfold="wkrule" aria-expanded="' + fon + '"><b>' + esc(TX.ruleH) + '</b><small>' + esc(TX.ruleSub) + '</small><i aria-hidden="true">' + (fon ? '▾' : '▸') + '</i></button>';
  if (fon) html += '<ul class="wkrule">' + TX.rules.map(function (t, i) { return '<li>' + esc(i === 1 && DS.wkHas(plan, 'noitem') ? TX.kitNo : fillT(t, { h: WK.kit.herb, m: WK.kit.mana, e: WK.kit.endo })) + '</li>'; }).join('') + '</ul>';
  html += '<h5 class="wkh">' + esc(TX.boardH) + '</h5>' + boardHtml(s, key, 8);
  return html;
}
function whyNot() {
  var s = G.save, c = DS.wkCan(s); if (c) return c;
  if (LIVE || G.scn || G.stand || !G.zone || !G.zone.town) return G.zone && !G.zone.town && !G.scn && !G.stand ? 'lockTown' : 'lockBusy';
  if (DS.standOn && DS.standOn(s)) return 'lockBusy';
  return '';
}
DS.wkWhyNot = whyNot;
DS.wkOpen = function () {
  var s = G.save; if (!s) return null;
  var lock = DS.wkCan(s); if (lock === 'lockScn') { U.toast(TX.lockScn, 2600); return null; }
  var o = U.sheet(TX.title, entryHtml, 'sub wks');
  o.foot = function () { var why = whyNot(); return '<button class="btn gold" id="wkGo"' + (why ? ' disabled' : '') + '>' + esc(why ? TX[why] : TX.go) + '</button>'; };
  o.draw();
  o.addEventListener('click', function (e) { var b = e.target.closest('#wkGo'); if (!b || b.disabled) return; U.A('ok'); o.close(); DS.wkStart(); });
  if (DS.peersGet && DS.ltShare(s)) DS.peersGet(function () { if (o.isConnected) o.draw(); });
  return o;
};


function hudOn() {
  var el = document.getElementById('wkHud');
  if (!el) { el = U.h('<div id="wkHud" class="wkhud" aria-live="off"><span class="t"></span><span class="s"></span></div>'); var host = document.getElementById('game') || document.getElementById('app'); host.appendChild(el); }
  el.hidden = false; return el;
}
function hudOff() { var el = document.getElementById('wkHud'); if (el) el.remove(); if (LIVE && LIVE.iv) { clearInterval(LIVE.iv); LIVE.iv = 0; } }
function hudDraw() {
  if (!LIVE || !G.stand || !G.sim || !G.stand.std.wk) return;
  var el = document.getElementById('wkHud'), std = G.stand.std; if (!el) return;
  var left = std.left(G.sim), t = DS.wkClock(Math.ceil(left)), sc = DS.wkScoreNow(std, G.sim);
  var a = el.firstChild, b = el.lastChild;
  if (a.textContent !== t) a.textContent = t;
  var st = std.plan.spar ? '' : (U.fmtN ? U.fmtN(sc) : sc) + '점'; if (b.textContent !== st) b.textContent = st;
  el.classList.toggle('low', left <= 30 && !std.done);
  var q = document.getElementById('quest');      // 목표 줄 바로 아래에 붙는다 (보스 막대가 뜨면 함께 내려간다)
  if (q) { var r = q.getBoundingClientRect(), hr = el.offsetParent ? el.offsetParent.getBoundingClientRect() : { top: 0, left: 0 }; var top = Math.round(r.bottom - hr.top + 4), lf = Math.round(r.left - hr.left); if (el._t !== top || el._l !== lf) { el._t = top; el._l = lf; el.style.top = top + 'px'; el.style.left = lf + 'px'; } }
}
var XH = {
  fixed: 1, scn: { id: 0, stand: 1, wk: 1, name: TX.title, boss: null, mobs: [], L: 1, theme: 'nether', tier: 0, reward: {} }, quitB: TX.quitB,
  build: function () { return DS.wkBuild(LIVE.clone, LIVE.plan); },
  ev: function (e) {
    var S = G.stand, sim = G.sim, std = S && S.std;
    switch (e.t) {
      case 'wkWave':
        if (std.plan.spar) { U.A('warn'); DS.updateQuest(); return true; }
        U.vban('wave', fillT(TX.waveT, { n: e.n }), TX.waveL[Math.min(TX.waveL.length - 1, e.n - 1)], U.calm() ? 1300 : 1700); U.A('warn');
        if (e.n === std.N && DS.Audio && DS.Audio.bgm) DS.Audio.bgm('boss');
        DS.updateQuest(); return true;
      case 'wkClear':
        if (std.plan.spar) return true;
        if (G.view) { var me = sim.byId[G.sel]; if (me) G.view.float(me.x, me.y, TX.clearF + ' ' + e.w, '#f6cf57', { dy: -30, life: 1.8 }); }
        U.A('ok'); DS.updateQuest(); hudDraw(); return true;
      case 'wkPress': U.toast(TX.press, 2200); return true;
      case 'wkEnd':
        if (!S.fin) { S.fin = performance.now(); DS.updateQuest(); hudDraw(); finish(); }
        return true;
    }
    return null;
  },
  quit: function () {
    var S = G.stand; if (!S || S.fin) return;
    var o = U.overlay('<div class="result"><h2>' + esc(TX.quitH) + '</h2><p>' + esc(S.std.plan.spar ? TX.sparQuitP : fillT(TX.quitP, { w: S.std.w })) + '</p><button class="btn red wide" id="wkQuit">' + esc(TX.quitY) + '</button><button class="btn wide" data-close>' + esc(TX.quitN) + '</button></div>', 'modal center');
    U.$('#wkQuit', o).addEventListener('click', function () { o.close(); if (!G.stand || G.stand.fin || !G.sim) return; G.stand.std.end(G.sim, 'quit'); if (DS.onEvents) DS.onEvents(G.sim.drain()); });
  },
  leave: function () { swapBack(); }
};
function swapBack() {
  hudOff();
  if (!LIVE) return;
  var L = LIVE; LIVE = null;
  if (G.save === L.clone) G.save = L.real;
  try { if (L.clone.opt) L.real.opt = L.clone.opt; } catch (x) {}
}
DS.wkStart = function () {
  var s = G.save; if (!s || whyNot()) { var why = whyNot(); if (why) U.toast(TX[why] || TX.lockBusy, 2400); return false; }
  var key = DS.wkKey(), plan = DS.wkPlan(key), me = G.sim && G.sim.byId[G.sel], back = me ? { x: me.x, y: me.y } : null;
  return begin(s, key, plan, back);
};
function begin(real, key, plan, back) {
  U.persist();      // 들어가기 전의 진짜 저장을 적어 둔다
  var clone = JSON.parse(JSON.stringify(real)); clone.opt = real.opt;      // 설정은 함께 쓴다 (싸움 중에 바꾼 속도 · 자동이 남게)
  clone.items = {}; for (var k in plan.kit) clone.items[k] = plan.kit[k];
  DS.wkIds(clone).forEach(function (id) { var ch = clone.chars[id], who = DS.bearer ? DS.bearer(clone, ch, 1) : null; ch.L = WK.L; if (ch.ps) ch.ps.L = WK.L; if (who) who.L = WK.L; });      // 사본의 사람도 맞춘 레벨로 (위쪽 칩 · 초상이 싸우는 모습과 같게 · 진짜 저장은 그대로)
  LIVE = { real: real, clone: clone, plan: plan, key: key, back: back, iv: 0 };
  XH.name = plan.spar ? plan.spar.title : TX.title; XH.sub = plan.place; XH.ban = plan.spar ? plan.spar.ban : TX.ban; XH.back = back; XH.scene = { rows: plan.rows, theme: plan.theme, seed: (plan.key % 97) + 3 }; XH.scn.theme = plan.theme;
  G.save = clone;
  try { DS.standScene(plan.seed, null, XH); }
  catch (x) { G.save = real; LIVE = null; hudOff(); if (DS.DEBUG) throw x; return false; }
  G.sim.inv = clone.items;      // 눌러 쓰는 약초와 화면의 수가 같은 것을 본다
  var wt = document.getElementById('wedtip'); if (wt) wt.remove();      // 마을의 안내 띠는 싸움터에 따라오지 않는다 (들판에 나갈 때와 같다)
  hudOn(); hudDraw(); LIVE.iv = setInterval(hudDraw, 250);
  return true;
}
function finish() {
  var L = LIVE, S = G.stand; if (!L || !S) return;
  if (L.plan.spar) { var w0 = S.std.win; setTimeout(function () { if (LIVE === L && G.stand === S) sparEnd(w0); }, G.quiet ? 0 : U.calm() ? 400 : 1100); return; }
  var rec = S.std.rec(), out = DS.wkSubmit(L.real, rec, L.key);
  try { if (!G.saveStale) DS.Save.store(L.real); } catch (x) {}      // 4.3.0: 멈춘 창은 여기서도 쓰지 않는다 (guard.js)
  var wait = G.quiet ? 0 : U.calm() ? 500 : 1300;
  setTimeout(function () { if (LIVE === L && G.stand === S) resultOpen(rec, out); }, wait);
}
function resultOpen(rec, out) {
  var L = LIVE, s = L.real, bk = rec.bk, head = rec.why === 'win' ? TX.endWin : rec.why === 'fall' ? TX.endFall : rec.why === 'time' ? TX.endTime : TX.endQuit;
  var line = function (t, v) { return v ? '<li><span>' + esc(t) + '</span><b class="num">+' + (U.fmtN ? U.fmtN(v) : v) + '</b></li>' : ''; };
  var rw = itemsTxt(out.rw.items, out.rw.gold);
  var html = '<div class="result wkres"><small class="eyebrow">' + esc(DS.wkLabel(L.key)) + ' · ' + esc(TX.resH) + '</small><h2>' + esc(head) + '</h2>' +
    '<div class="wkscore"><small>' + esc(TX.scoreL) + '</small><b class="num" id="wkScore">' + (U.fmtN ? U.fmtN(rec.s) : rec.s) + '</b>' + (out.pb && out.pb0 ? '<i class="tag gold">' + esc(TX.newPb) + '</i>' : out.best && out.prev ? '<i class="tag">' + esc(TX.newBest) + '</i>' : '') + '</div>' +
    '<ul class="wkbk">' + line(fillT(TX.bk.wave, { w: rec.w }), bk.wave) + line(fillT(TX.bk.sec, { t: Math.max(0, rec.limit - rec.t) }), bk.sec) + line(fillT(TX.bk.alive, { a: rec.a }), bk.alive) + line(TX.bk.ovk, bk.ovk) + '</ul>' +
    '<p class="wkrwl"><b>' + esc(TX.rwGot) + '</b> ' + esc(rw || TX.rwNone) + '</p>' +
    '<h5 class="wkh">' + esc(TX.boardH) + '</h5><div id="wkBoard">' + boardHtml(s, L.key, 6) + '</div>' +
    '<div class="wkbtn"><button class="btn wide" id="wkBack">' + esc(TX.back) + '</button><button class="btn gold wide" id="wkAgain">' + esc(TX.again) + '</button></div></div>';
  var o = U.overlay(html, 'modal center wkro'); U.hydrate(o);
  if (U.countUp && !G.quiet && !U.calm()) { try { U.countUp(U.$('#wkScore', o), rec.s, 700); } catch (x) {} }
  U.A(rec.win ? 'win' : 'ok');
  U.$('#wkBack', o).addEventListener('click', function () { o.close(); DS.standLeave(); });
  U.$('#wkAgain', o).addEventListener('click', function () {
    o.close(); var real = L.real, back = L.back;
    if (DS.keepLocks) DS.keepLocks(); swapBack(); G.stand = null; G.scn = null; G.sim = null; G.ending = false; G.bossId = null;
    begin(real, DS.wkKey(), DS.wkPlan(DS.wkKey()), back);
  });
  if (DS.peersGet && DS.ltShare(s)) DS.peersGet(function () { var b = U.$('#wkBoard', o); if (b && o.isConnected && LIVE === L) { b.innerHTML = boardHtml(s, L.key, 6); } }, true);
  return o;
}
DS.wkResultOpen = resultOpen;

function sparWhy() {
  var s = G.save, h = s && s.chars && s.chars[s.hero];
  if (!s || LIVE || G.scn || G.stand || !G.zone || !G.zone.town || (DS.standOn && DS.standOn(s))) return 'lockBusy';
  if (!h || h.vac || h.down || !h.ps || !DS.wkIds(s).length) return 'lockHero';
  return '';
}
DS.wkSparWhy = sparWhy;
DS.wkSpar = function (v) {
  if (!v || !own(DS.CLASSES, v.cls) || sparWhy()) return false;
  var VT = DS.VISIT_TXT || {}, HC = DS.STAND.hero.cls, cls = HC.indexOf(v.cls) >= 0 ? v.cls : (DS.FAMILY && DS.CLASSES[v.cls].fam && DS.FAMILY[DS.CLASSES[v.cls].fam] ? DS.FAMILY[DS.CLASSES[v.cls].fam].members[0] : HC[0]);
  var th = (G.zone && G.zone.theme) || 'grass', M = MAPS[1];
  var plan = { key: 0, seed: (Date.now() % 2147480000) + 11, rows: M.rows, theme: DS.THEMES && DS.THEMES[th] ? th : 'grass', place: VT.sparPlace || '', boss: null, mid: null, mobs: [], tw: [], waves: [{ m: [], mid: null, boss: null, hero: cls }], N: 1, limit: WK.sparLimit, kit: {},
    spar: { name: String(v.name || ''), sx: v.sx || '', v: v.v || 0, title: VT.sparName || TX.title, ban: VT.sparBan || '' } };
  var me = G.sim && G.sim.byId[G.sel];
  return begin(G.save, 0, plan, me ? { x: me.x, y: me.y } : null);
};
function sparEnd(win) {
  var L = LIVE, VT = DS.VISIT_TXT || {}, nm = L.plan.spar.name;
  var o = U.overlay('<div class="result wkres"><small class="eyebrow">' + esc(L.plan.spar.title) + '</small><h2>' + esc(win ? VT.sparWin : VT.sparLose) + '</h2><p><b>' + esc(nm) + '</b></p><p class="wkrwl">' + esc(win ? VT.sparWinL : VT.sparLoseL) + '</p><button class="btn gold wide" id="wkBack">' + esc(TX.back) + '</button></div>', 'modal center wkro');
  U.A(win ? 'win' : 'ok');
  U.$('#wkBack', o).addEventListener('click', function () { o.close(); DS.standLeave(); if (VT.left) U.toast(String(VT.left).replace('{a}{이가}', U.josa ? U.josa(nm, '이가') : nm + '이'), 2400); });
}


var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) {
  var html = rows0 ? rows0.apply(this, arguments) : '', lock = DS.wkCan(s), w = DS.wkOf(s, DS.wkKey(), false);
  return html + row('wk', 'tw_medal', TX.rowN, lock === 'lockScn' ? TX.rowLock : w && w.best ? fillT(TX.rowSub, { s: U.fmtN ? U.fmtN(w.best.s) : w.best.s }) : TX.rowSubNone);
};
DS.ltTownClick = function (k, o) {
  if (k === 'wk') { if (DS.wkCan(G.save) === 'lockScn') { U.toast(TX.lockScn, 2600); return true; } U.A('tap'); DS.wkOpen(); return true; }
  return click0 ? click0.apply(this, arguments) : false;
};
DS.ltLinks = function (s) {
  var html = links0 ? links0.apply(this, arguments) : '';
  return html + (DS.wkCan(s) === 'lockScn' ? '' : '<button class="plk" data-wk="1"><b>' + esc(TX.link) + '</b><small>' + esc(TX.linkSub) + '</small></button>');
};
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-wk]'); if (!b) return; U.A('tap'); DS.wkOpen(); });
})();











var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var T = DS.MUS_TXT = {
  title: '가문 박물관', door: '들머리', gen: '{g}대째의 방', genNow: '{g}대째의 방 (지금)', rec: '기록의 방', nem: '숙적의 방',
  hello: '{h} 박물관', helloSub: '가문력 {y}년, {g}대째', guide: '옆으로 넘기면 다음 방이다', doorsH: '방으로 가는 문', doorNow: '지금',
  fresh: '아직 첫 방을 짓는 중이다. 벽은 비었지만 못은 넉넉히 박아 두었다.', walk: '문을 하나씩 지나며 지나온 대를 본다. 뛰지 않는다.',
  yrs: '가문력 {a}~{b}년', yr1: '가문력 {a}년', yrNow: '가문력 {a}년부터 지금까지',
  lord: '맹주', lords: '이 대를 이끈 사람들', carry: '앞 대의 맹주가 이어 이끌었다',
  nowTag: '지금 쓰는 방', nowLine: '이 방은 아직 닫히지 않았다. 남은 벽은 지금의 맹주가 채운다.',
  waveH: '마지막 물결', wave: '물결 {ww}을 막았다', waveP: '다음 대가 {yw} 쉬었다', waveNot: '아직 치르지 않았다',
  boonH: '이 대가 남긴 가호', boonNone: '가호 깃발을 걸 자리가 비어 있다',
  evH: '큰 사건', evNone: '큰일 없이 조용했다',
  heirH: '남긴 유품', heirNone: '받침대가 비어 있다. 유품은 떠난 이가 남긴다.', heirOf: '{n}의 유품', heirWhen: '{y}년', lw: '「{lw}」',
  film: '연대기 보기',
  recH: '가문이 세운 기록', recWave: '마지막 물결 최고', recWaveV: '{ww}', recWaveS: '{g}대째', recRank: '가문의 등급', recKids: '아이가 가장 많은 사람', recKidsV: '{a}, {n}명', recOld: '가장 오래 산 사람', recOldV: '{a}, {age}살', recOldL: '{a}, {age}살 (살아 있다)',
  recWk: '주간 도전 최고', recWkV: '{s}점', recGen: '이어 온 대', recGenV: '{g}대',
  recNone: '아직 세운 기록이 없다. 첫 줄은 지금 대가 쓴다.', sumH: '모두 합쳐', boonAllH: '가문의 가호', boonN: '{n} ×{c}',
  nemH: '우리 사람을 쓰러뜨린 적', nemLive: '아직 들판을 떠돈다', nemGone: '자취를 감췄다', nemPaid: '{y}년에 갚았다', nemPaidBy: '{y}년에 {a}{이가} 갚았다', nemVic: '쓰러진 이: {a}', nemLv: '레벨 {l}',
  link: '박물관', linkSub: '대마다 한 방', rowN: '가문 박물관', rowSub: '지나온 대 둘러보기',
  prev: '앞 방', next: '다음 방', close: '나가기', of: '{i} / {n}'
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function str(v, n) { return typeof v === 'string' ? Array.from(v).slice(0, n || 40).join('') : ''; }
function tryF(f, d) { try { var v = f(); return v == null ? d : v; } catch (x) { return d; } }
function bat(w) { w = String(w == null ? '' : w).replace(/[」』"'\)\]\s.]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? (bat(w) > 0 ? pair[0] : pair[1]) : ''); }); }
function YW(n) { return DS.standYW ? DS.standYW(n) : n + '년'; }
function WW(n) { return DS.standWW ? DS.standWW(n) : n + '번'; }


DS.musFix = function (s) {
  if (!s || s.mu == null) return s;
  var m = s.mu; if (typeof m !== 'object' || Array.isArray(m)) { delete s.mu; return s; }
  var n = s.lg && Array.isArray(s.lg.picks) ? s.lg.picks.length : 0, bp = [];
  (Array.isArray(m.bp) ? m.bp : []).slice(0, n).forEach(function (g) { g = Math.round(+g); bp.push(g >= 1 && g <= 9999 ? g : 0); });
  s.mu = { bp: bp }; return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.musFix(r); } catch (x) { delete r.mu; if (DS.DEBUG) throw x; } } return r; };
function settledGen(s) {      // 방금 닫은 대 (가호는 그 대의 몫이다): 결산 기록의 마지막 줄. 없으면 지금 대
  var H = s.lg && Array.isArray(s.lg.hist) ? s.lg.hist : [], h = H[H.length - 1], g = h && Math.round(+h.g);
  return g >= 1 ? g : Math.max(1, Math.round(num(s.eg && s.eg.gen, 1)));
}
var lp0 = DS.lgPick;
if (lp0) DS.lgPick = function (s, k) {
  var n0 = s && s.lg && Array.isArray(s.lg.picks) ? s.lg.picks.length : -1, r = lp0.apply(this, arguments);
  try {
    if (r && s && s.lg && Array.isArray(s.lg.picks) && s.lg.picks.length === n0 + 1) {
      var m = s.mu && typeof s.mu === 'object' && Array.isArray(s.mu.bp) ? s.mu : (s.mu = { bp: [] });
      while (m.bp.length < n0) m.bp.push(0);
      m.bp[n0] = settledGen(s);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};

DS.musBoonGens = function (s) {
  var picks = s && s.lg && Array.isArray(s.lg.picks) ? s.lg.picks : [], H = s && s.lg && Array.isArray(s.lg.hist) ? s.lg.hist : [], bp = s && s.mu && Array.isArray(s.mu.bp) ? s.mu.bp : [];
  var guess = picks.length <= H.length && !bp.some(function (g) { return g > 0; });      // 표가 하나도 없는 옛 저장: 결산 한 번에 가호 하나였다면 그 차례
  return picks.map(function (k, i) { var g = Math.round(+bp[i]) || 0; if (!g && guess && H[i]) g = Math.round(+H[i].g) || 0; return { k: k, g: g > 0 ? g : 0 }; });
};


var EV_ORD = ['fuse', 'lapse', 'lost', 'legend', 'move', 'back', 'born', 'wed', 'nat'];
function evRows(G1, K) {
  var by = {}; (G1.rows || []).forEach(function (r) { for (var k in K) if (K[k] === r[0] && !by[k]) by[k] = r; });
  var out = []; EV_ORD.forEach(function (k) { if (by[k] && out.length < 4) out.push({ k: k, h: by[k][0], t: by[k][1] }); });
  return out;
}
function endText(r) {
  var E = (DS.SAGA_TXT && DS.SAGA_TXT.end) || {}, e = (r && r.end) || {}, a = e.age;
  switch (e.k) {
    case 'battle': return fill(a != null ? E.battle : E.battleNoAge, { at: e.at || '싸움터', age: a });
    case 'nat': return fill(a != null ? E.nat : E.natNoAge, { age: a });
    case 'hand': return fill(a != null ? E.handAge : E.hand, { b: e.b || '', age: a });
    case 'fused': return E.fused || '';
    case 'live': return fill(a != null ? E.live : E.liveNoAge, { age: a });
    case 'wait': return E.wait || '';
    default: return E.gone || '';
  }
}
function heirs(s, gens) {
  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {}, out = {}, G = gens.length;
  var genOfYear = function (y) { var r = 1; gens.forEach(function (g) { if (g.y0 <= y) r = g.g; }); return r; };
  for (var id in gh) {
    var r = gh[id], hl = r && r.hl; if (!hl || typeof hl !== 'object' || !hl.n) continue;
    var gd = tryF(function () { return DS.gear(id); }, null); if (!gd) continue;
    var g = Math.round(+hl.g) || genOfYear(num(hl.y, 1)); g = Math.max(1, Math.min(G, g));
    (out[g] = out[g] || []).push({ id: id, n: str(hl.n, 12), g: gd.short || gd.name || '', lw: str(hl.lw, 60), y: Math.round(num(hl.y, 0)), at: str(hl.at, 16), lord: hl.k === 'h' });
  }
  for (var k in out) out[k].sort(function (a, b) { return (b.lord ? 1 : 0) - (a.lord ? 1 : 0) || a.y - b.y; });
  return out;
}
function mostKids(s) {
  var P = s.lin && s.lin.P && typeof s.lin.P === 'object' ? s.lin.P : {}, cnt = {}, best = null;
  for (var k in P) { var c = P[k]; if (!c || !(c.pa instanceof Array) || c.ad) continue; c.pa.forEach(function (pid) { if (P[pid] && pid !== c.id) cnt[pid] = (cnt[pid] || 0) + 1; }); }
  for (k in cnt) if (!best || cnt[k] > best.n || (cnt[k] === best.n && +k < best.pid)) best = { pid: +k, n: cnt[k] };
  if (!best || best.n < 1) return null;
  var p = P[best.pid], nm = tryF(function () { return DS.linName ? DS.linName(s, best.pid) : ''; }, '') || str(p.ttl || p.n, 16);
  return nm ? { a: str(String(nm), 20), n: best.n } : null;
}

DS.musNem = function (s) {
  var N = s && s.nem; if (!N || typeof N !== 'object') return [];
  var live = [], past = [];
  var L = DS.nemList ? tryF(function () { return DS.nemList(s); }, null) : null;
  var E = function (type) { return (DS.ENEMIES && own(DS.ENEMIES, type) && DS.ENEMIES[type]) || (DS.BOSSES && own(DS.BOSSES, type) && DS.BOSSES[type]) || {}; };
  var vic = function (v) { return (Array.isArray(v) ? v : []).map(function (x) { return x && typeof x === 'object' ? str(x.n, 12) : ''; }).filter(Boolean).slice(0, 4).join(', '); };
  var one = function (R, isLive) {
    if (!R || typeof R !== 'object') return null;
    var nm = str(R.name || (isLive && DS.nemName && R.nm && R.v ? tryF(function () { return DS.nemName(R); }, '') : '') || R.nm, 24); if (!nm) return null;
    var e = E(R.type || R.boss), by = R.by && typeof R.by === 'object' ? str(R.by.n, 12) : '', y = Math.round(num(R.y, 0));
    var sub = isLive ? T.nemLive : R.gone ? T.nemGone : by ? fill(T.nemPaidBy, { y: y || '?', a: by }) : fill(T.nemPaid, { y: y || '?' });
    return { n: nm, sub: sub, vic: vic(R.v), spr: str(R.sprite || e.sprite, 24), pal: str(R.pal || e.pal || '', 16), live: !!isLive, L: Math.round(num(R.L, 0)) };
  };
  ((L && L.live) || (Array.isArray(N.live) ? N.live : [])).forEach(function (R) { var o = one(R, true); if (o) live.push(o); });
  ((L && L.past) || (Array.isArray(N.past) ? N.past.slice().reverse() : [])).forEach(function (R) { var o = one(R, false); if (o) past.push(o); });
  return live.concat(past).slice(0, 12);
};
DS.musFilmGens = function (s) {      // 연대기 영상이 있는 대 { g: 1 }
  var out = {}; if (!DS.chronFilmGens || !DS.chronFilm) return out;
  var r = tryF(function () { return DS.chronFilmGens(s); }, null);
  (Array.isArray(r) ? r : []).forEach(function (x) { var g = Math.round(+(x && typeof x === 'object' ? x.g : x)); if (g >= 1) out[g] = 1; });
  return out;
};
DS.musData = function (s) {
  var D = DS.sagaData ? DS.sagaData(s) : null; if (!D) return null;
  var c = tryF(function () { return JSON.parse(JSON.stringify(s)); }, s), K = (DS.SAGA_TXT && DS.SAGA_TXT.k) || {}, H = D.head, gens = D.gens || [];
  var HL = tryF(function () { return heirs(c, gens); }, {}), BG = tryF(function () { return DS.musBoonGens(c); }, []), film = DS.musFilmGens(s), rooms = [];
  var doors = [];
  gens.forEach(function (G1) {
    var rs = G1.reigns || [], main = rs[rs.length - 1] || G1.carryR || null, done = !G1.cur;
    var boons = BG.filter(function (b) { return b.g === G1.g && DS.LG_BOON && DS.LG_BOON[b.k]; }).map(function (b) { var B = DS.LG_BOON[b.k]; return { k: b.k, n: B.n, d: String(B.d || '').replace('{v}', B.v) }; });
    var room = { k: 'gen', g: G1.g, cur: !!G1.cur, name: fill(G1.cur ? T.genNow : T.gen, { g: G1.g }),
      lord: main ? { n: main.n || '', sub: main.sub || '', face: main.face || null, carry: !rs.length } : null,
      lords: rs.length > 1 ? rs.slice(0, -1).map(function (r) { return { n: r.n || '', face: r.face || null }; }) : [],
      years: G1.cur ? fill(T.yrNow, { a: G1.y0 }) : G1.y1 > G1.y0 ? fill(T.yrs, { a: G1.y0, b: G1.y1 }) : fill(T.yr1, { a: G1.y0 }),
      end: main ? endText(main) : '', wave: G1.wave || null, boons: boons, ev: evRows(G1, K), line: G1.line || '', heir: (HL[G1.g] || []).slice(0, 4), heirMore: Math.max(0, (HL[G1.g] || []).length - 4), film: !!film[G1.g],
      empty: !done && !(G1.rows || []).length && !(HL[G1.g] || []).length };
    rooms.push(room); doors.push({ g: G1.g, n: main ? main.n || '' : '', cur: !!G1.cur });
  });

  var rec = [], sb = DS.standBest ? tryF(function () { return DS.standBest(c); }, null) : null, mk = tryF(function () { return mostKids(c); }, null), old = D.sum && D.sum.oldest;
  if (sb && sb.w > 0) rec.push({ k: 'wave', h: T.recWave, v: fill(T.recWaveV, { ww: WW(sb.w) }), s: sb.g ? fill(T.recWaveS, { g: sb.g }) : '' });
  if (H.rank) rec.push({ k: 'rank', h: T.recRank, v: H.rank, s: H.ttl || '' });
  if (mk) rec.push({ k: 'kids', h: T.recKids, v: fill(T.recKidsV, mk), s: '' });
  if (old && old.n) rec.push({ k: 'old', h: T.recOld, v: fill(old.live ? T.recOldL : T.recOldV, { a: old.n, age: old.age }), s: '' });
  if (H.gen > 1) rec.push({ k: 'gen', h: T.recGen, v: fill(T.recGenV, { g: H.gen }), s: '' });
  if (s.wk && s.wk.pb > 0) rec.push({ k: 'wk', h: T.recWk, v: fill(T.recWkV, { s: s.wk.pb }), s: '' });
  var all = {}, allL = []; BG.forEach(function (b) { if (DS.LG_BOON && DS.LG_BOON[b.k]) all[b.k] = (all[b.k] || 0) + 1; });
  for (var k in all) allL.push({ k: k, n: DS.LG_BOON[k].n, c: all[k] });
  rooms.push({ k: 'rec', name: T.rec, rec: rec, cells: (D.sum && D.sum.cells) || [], boons: allL });
  var nem = tryF(function () { return DS.musNem(c); }, []);
  if (nem.length) rooms.push({ k: 'nem', name: T.nem, rows: nem });
  rooms.unshift({ k: 'door', name: T.door, head: H, doors: doors, fresh: gens.length <= 1 && !(gens[0] && (gens[0].rows || []).length) });
  return { head: H, rooms: rooms };
};


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return (DS.wkLive && DS.wkLive() ? DS.wkLive().real : null) || G.save; }
function mercOf(s, id) { var a = Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function portrait(f, px, cls) {
  if (!f) return '';
  var s = sv(), spr = '';
  try {
    if (f.live === 'c' && s.chars[f.ref]) spr = U.charSpr(s.chars[f.ref], px);
    else if (f.live === 'm') { var m = mercOf(s, f.ref); if (m && U.mercSpr) spr = U.mercSpr(m, px); }
    if (!spr && f.cls && DS.lookName && DS.dressName) spr = U.sprTag(DS.dressName(DS.lookName(f.cls, DS.tierOfL(f.L || 1)), { x: f.sx || '', v: f.v || 0 }), '', px);
    if (!spr && U.goneSpr) spr = U.goneSpr({ type: f.type, g: f.g || 1, v: f.v || 0, L: f.L || 1, cls: f.fb || '' }, px);
  } catch (x) { spr = ''; }
  return '<span class="musface ' + (cls || '') + (f.dead ? ' dead' : '') + '">' + spr + '</span>';
}
function crest(s, size) { return tryF(function () { return DS.lgCrest ? DS.lgCrest(s, size) : ''; }, '') || ''; }
function doorHtml(R, s) {
  var H = R.head, html = '<div class="muswall"><div class="muscrest" aria-hidden="true">' + crest(s, 84) + '</div><h3>' + esc(fill(T.hello, { h: H.house || H.ally || '' })) + '</h3><p class="mussub">' + esc(fill(T.helloSub, { y: H.year, g: H.gen })) + (H.rank ? ' · ' + esc(H.rank) : '') + '</p>' +
    '<p class="musq">' + esc(R.fresh ? T.fresh : T.walk) + '</p></div>';
  html += '<div class="musfloor"><h5>' + esc(T.doorsH) + '</h5><div class="musdoors">';
  R.doors.forEach(function (d) { html += '<button class="musdoor' + (d.cur ? ' cur' : '') + '" data-musgo="g' + d.g + '"><i aria-hidden="true"></i><b>' + esc(fill(T.gen, { g: d.g }).replace(/의 방$/, '')) + '</b><small>' + esc(d.cur ? T.doorNow : d.n) + '</small></button>'; });
  html += '<button class="musdoor rec" data-musgo="rec"><i aria-hidden="true"></i><b>' + esc(T.rec) + '</b><small>' + esc(T.recH) + '</small></button></div><p class="musguide">' + esc(T.guide) + '</p></div>';
  return html;
}
function genHtml(R) {
  var L = R.lord, html = '<div class="muswall">';
  html += '<div class="musplq"><b>' + esc(fill(T.gen, { g: R.g })) + '</b><small>' + esc(R.years) + '</small>' + (R.cur ? '<i class="musnow">' + esc(T.nowTag) + '</i>' : '') + '</div>';
  html += '<div class="musmain"><div class="musframe"><i class="muslamp" aria-hidden="true"></i>' + (L ? portrait(L.face, 5, 'big') : '<span class="musface big"></span>') + '</div><div class="musname"><small>' + esc(T.lord) + '</small><b>' + esc(L ? L.n : '') + '</b>' + (L && L.sub ? '<small>' + esc(L.sub) + '</small>' : '') + '<p>' + esc(L && L.carry ? T.carry : R.end) + '</p>' +
    (R.film ? '<button class="btn small musfilm" data-musfilm="' + R.g + '">' + esc(T.film) + '</button>' : '') + '</div></div>';
  if (R.lords.length) html += '<div class="muslords"><small>' + esc(T.lords) + '</small><div>' + R.lords.map(function (l) { return '<span>' + portrait(l.face, 2, 'sm') + '<b>' + esc(l.n) + '</b></span>'; }).join('') + '</div></div>';
  html += '<div class="muswave' + (R.wave ? '' : ' none') + '"><small>' + esc(T.waveH) + '</small><b>' + esc(R.wave ? fill(T.wave, { ww: WW(R.wave.w) }) : T.waveNot) + '</b>' + (R.wave && R.wave.p ? '<i>' + esc(fill(T.waveP, { yw: YW(R.wave.p) })) + '</i>' : '') + '</div>';
  if (DS.r2Plaque) html += DS.r2Plaque(DS.G && DS.G.save, R.g);      // 2.17.0 r2: 두 번째 길을 걸은 대의 패
  html += '<h5>' + esc(T.boonH) + '</h5><div class="musboons">' + (R.boons.length ? R.boons.map(function (b) { return '<span class="musboon" title="' + esc(b.d) + '"><b>' + esc(b.n) + '</b><small>' + esc(b.d) + '</small></span>'; }).join('') : '<p class="musnone">' + esc(T.boonNone) + '</p>') + '</div>';
  html += '<h5>' + esc(T.evH) + '</h5><div class="musevs">' + (R.ev.length ? R.ev.map(function (e) { return '<div class="musev mk-' + e.k + '"><small>' + esc(e.h) + '</small><p>' + esc(e.t) + '</p></div>'; }).join('') : '<p class="musnone">' + esc(R.cur ? T.nowLine : T.evNone) + '</p>') + '</div>';
  if (R.line) html += '<p class="musq">' + esc(R.line) + '</p>';
  html += '</div><div class="musfloor"><h5>' + esc(T.heirH) + '</h5><div class="musheirs">';
  if (R.heir.length) R.heir.forEach(function (h) { html += '<div class="musped"><span class="musitem" aria-hidden="true">' + (DS.iconHtml ? tryF(function () { return DS.iconHtml('gear', h.id, { size: 36 }); }, '') : '') + '</span><i class="musbase" aria-hidden="true"></i><b>' + esc(fill(T.heirOf, { n: h.n })) + '</b><small>' + esc(h.g) + (h.y ? ' · ' + esc(fill(T.heirWhen, { y: h.y })) : '') + '</small>' + (h.lw ? '<q>' + esc(h.lw) + '</q>' : '') + '</div>'; });
  else html += '<div class="musped empty"><span class="musitem" aria-hidden="true"></span><i class="musbase" aria-hidden="true"></i><small>' + esc(T.heirNone) + '</small></div>';
  html += '</div></div>';
  return html;
}
function recHtml(R) {
  var html = '<div class="muswall"><div class="musplq"><b>' + esc(T.rec) + '</b><small>' + esc(T.recH) + '</small></div>';
  if (R.rec.length) html += '<div class="musrecs">' + R.rec.map(function (r) { return '<div class="musrec ' + r.k + '"><i class="mustro" aria-hidden="true"></i><small>' + esc(r.h) + '</small><b>' + esc(r.v) + '</b>' + (r.s ? '<em>' + esc(r.s) + '</em>' : '') + '</div>'; }).join('') + '</div>';
  else html += '<p class="musq">' + esc(T.recNone) + '</p>';
  html += '</div><div class="musfloor">';
  if (R.cells.length) html += '<h5>' + esc(T.sumH) + '</h5><div class="muscells">' + R.cells.map(function (c) { return '<span><b class="num">' + (U.fmtN ? U.fmtN(c[1]) : c[1]) + (c[2] ? '<em>' + esc(c[2]) + '</em>' : '') + '</b><small>' + esc(c[0]) + '</small></span>'; }).join('') + '</div>';
  if (R.boons.length) html += '<h5>' + esc(T.boonAllH) + '</h5><div class="musboons all">' + R.boons.map(function (b) { return '<span class="musboon"><b>' + esc(b.n) + '</b>' + (b.c > 1 ? '<small>×' + b.c + '</small>' : '') + '</span>'; }).join('') + '</div>';
  html += '</div>';
  return html;
}
function nemHtml(R) {
  var html = '<div class="muswall"><div class="musplq"><b>' + esc(T.nem) + '</b><small>' + esc(T.nemH) + '</small></div><div class="musnems">';
  R.rows.forEach(function (r) {
    html += '<div class="musnem' + (r.live ? ' live' : '') + '"><span class="musface sm" aria-hidden="true">' + (r.spr && DS.SPR && DS.SPR[r.spr] ? U.sprTag(r.spr, r.pal, 2) : '') + '</span><div><b>' + esc(r.n) + '</b><small>' + esc(r.sub) + (r.L ? ' · ' + esc(fill(T.nemLv, { l: r.L })) : '') + '</small>' + (r.vic ? '<p>' + esc(fill(T.nemVic, { a: r.vic })) + '</p>' : '') + '</div></div>';
  });
  return html + '</div></div><div class="musfloor"></div>';
}
function roomHtml(R, s) { return R.k === 'door' ? doorHtml(R, s) : R.k === 'gen' ? genHtml(R) : R.k === 'rec' ? recHtml(R) : R.k === 'wi' && DS.wiRoomHtml ? DS.wiRoomHtml(R, s) : nemHtml(R); }

DS.musOpen = function (at) {
  var s = sv(); if (!s) return null;
  var D = tryF(function () { return DS.musData(s); }, null); if (!D) return null;
  var rooms = D.rooms, html = '<header class="mush"><span><small>' + esc(T.title) + '</small><b id="musT"></b></span><em id="musN"></em></header><div class="musrooms" id="musRooms" tabindex="0">';
  rooms.forEach(function (R, i) { html += '<section class="musroom mus-' + R.k + (R.cur ? ' cur' : '') + '" data-i="' + i + '" data-key="' + (R.k === 'gen' ? 'g' + R.g : R.k) + '" aria-label="' + esc(R.name) + '"><div class="musin">' + roomHtml(R, s) + '</div></section>'; });
  html += '</div><nav class="musnav"><button class="btn" id="musPrev" aria-label="' + esc(T.prev) + '">◀</button><button class="btn" data-close>' + esc(T.close) + '</button><button class="btn" id="musNext" aria-label="' + esc(T.next) + '">▶</button></nav>';
  var o = U.overlay(html, 'mus'), box = U.$('#musRooms', o), cur = -1, raf = 0;
  U.hydrate(o);
  function idxOf(key) { for (var i = 0; i < rooms.length; i++) { var R = rooms[i]; if ((R.k === 'gen' ? 'g' + R.g : R.k) === key || (key === 'now' && R.cur)) return i; } return 0; }
  function mark() {
    var w = box.clientWidth || 1, i = Math.max(0, Math.min(rooms.length - 1, Math.round(box.scrollLeft / w)));
    if (i === cur) return; cur = i;
    U.$('#musT', o).textContent = rooms[i].name; U.$('#musN', o).textContent = fill(T.of, { i: i + 1, n: rooms.length });
    U.$('#musPrev', o).disabled = i <= 0; U.$('#musNext', o).disabled = i >= rooms.length - 1;
  }
  function go(i, quick) { i = Math.max(0, Math.min(rooms.length - 1, i)); var x = i * (box.clientWidth || 1); if (quick || U.calm() || !box.scrollTo) box.scrollLeft = x; else box.scrollTo({ left: x, behavior: 'smooth' }); if (quick) mark(); }
  o.musGo = function (key, quick) { go(idxOf(key), quick); };
  o.musAt = function () { return cur; };
  box.addEventListener('scroll', function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; mark(); }); }, { passive: true });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-musgo]'); if (b) { U.A('tap'); go(idxOf(b.dataset.musgo)); return; }
    if (e.target.closest('#musPrev')) { U.A('tap'); go(cur - 1); return; }
    if (e.target.closest('#musNext')) { U.A('tap'); go(cur + 1); return; }
    var f = e.target.closest('[data-musfilm]');
    if (f && DS.chronFilm) { U.A('ok'); var g = +f.dataset.musfilm; try { DS.chronFilm(sv(), g, function () {}); } catch (x) { if (DS.DEBUG) throw x; } }
  });
  o.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(cur - 1); else if (e.key === 'ArrowRight') go(cur + 1); });
  var onRs = function () { if (o.isConnected && cur >= 0) box.scrollLeft = cur * (box.clientWidth || 1); };
  window.addEventListener('resize', onRs);
  o.onclose = function () { window.removeEventListener('resize', onRs); if (raf) cancelAnimationFrame(raf); };
  go(at ? idxOf(at) : 0, true); mark();
  return o;
};


var rows0 = DS.ltTownRows, click0 = DS.ltTownClick, links0 = DS.ltLinks;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('mus', 'tw_museum', T.rowN, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'mus') { U.A('tap'); DS.musOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
DS.ltLinks = function (s) { return (links0 ? links0.apply(this, arguments) : '') + (s && s.lin ? '<button class="plk" data-mus="1"><b>' + esc(T.link) + '</b><small>' + esc(T.linkSub) + '</small></button>' : ''); };
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-mus]'); if (!b) return; U.A('tap'); DS.musOpen(); });
})();














var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var VZ = DS.VISIT = { gap: 1800000, stay: 1200000, chance: 0.6, rest: 0.35, giftMax: 40, gift: { herb: 1 }, spots: [[12, 8], [11, 7], [5, 8], [14, 13], [6, 13], [12, 13]] };
var BAN = DS.VISIT_BAN = ['깃발은 높이, 고개는 낮게.', '오늘도 한 걸음.', '약초는 넉넉히 챙기자.', '지나는 길이오. 차 한 잔 합시다.', '우리 가문은 밥심으로 싸운다.', '물결은 막으라고 있는 것.', '늦어도 간다.', '칼보다 발이 빨라야 산다.'];
var TIP = DS.VISIT_TIP = ['약초는 쓰는 사람의 체력을 40% 채운다오.', '기운초를 쓰면 15초 동안 부대 모두가 다시 못 쓴다오.', '숲에 서면 받는 피해가 20% 준다오.', '고지에 선 궁병은 사거리가 1 늘어난다오.', '늪에 서면 받는 피해가 10% 는다오.', '물에는 해병과 비병만 들어간다오.', '주간 도전은 월요일마다 새로 바뀐다오.', '마지막 물결에서 쓰러진 이는 그 싸움에서만 빠진다오.', '유품은 같은 가문이 들어야 덤이 붙는다오.'];
var T = DS.VISIT_TXT = {
  tag: '길손', who: '{h} · {t}', hi: ['지나던 길에 깃발이 보여 들렀소.', '먼 길을 왔소. 잠깐 쉬어 가도 되겠소?', '이 마을 국밥이 맛있다 들었소.'], hiRest: '쉼터에 먼저 와 앉은 길손이 있다.',
  gift: '선물을 받는다', giftS: '{r}', giftGot: '지난번에 이미 받았다', giftDone: '{a}{이가} 꾸러미를 주고 갔다. {r}.',
  spar: '겨루어 본다', sparS: '잃는 것 없는 한 판. 능력치를 맞춘다', sparNo: '지금은 겨룰 수 없다',
  tip: '한마디를 듣는다', tipS: '먼 길에서 들은 이야기',
  later: '다음에', bye: '또 봅시다. 깃발 잘 지키시오.', ok: '잘 가시오', left: '{a}{이가} 길을 떠났다',
  optH: '길손과 기록 나누기', optD: '내 맹주의 모습과 주간 도전 점수를 다른 사람에게 보이고, 다른 맹주가 길손으로 들릅니다. 이름 말고는 글을 싣지 않습니다.', on: '켬', off: '끔',
  banH: '내 깃발 말', banD: '길손으로 갔을 때 보이는 한 줄: 「{b}」', banB: '바꾸기',
  heroLike: '「{a}」 맹주를 닮았다',
  sparName: '길손과 겨루기', sparPlace: '마을 빈터', sparBan: '잃는 것은 없다. 솜씨만 본다.', sparWin: '겨루기에서 이겼다', sparLose: '겨루기에서 졌다', sparWinL: '「졌소. 좋은 솜씨요.」', sparLoseL: '「아직 멀었소. 다음에 또 합시다.」'
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function bat(w) { w = String(w == null ? '' : w); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0; }
function fill(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? (bat(w) > 0 ? pair[0] : pair[1]) : ''); }); }
function hsh(t) { t = String(t); var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
DS.ltShare = function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.vz === false); };


DS.visitFix = function (s) {
  if (!s) return s;
  if (s.opt && typeof s.opt === 'object' && s.opt.vz != null && s.opt.vz !== false) delete s.opt.vz;
  var v = s.vz; if (v == null) return s;
  if (typeof v !== 'object' || Array.isArray(v)) { delete s.vz; return s; }
  var b = Math.round(+v.b), t = +v.t, g = [];
  (Array.isArray(v.g) ? v.g : []).slice(-VZ.giftMax).forEach(function (x) { x = Math.round(+x); if (x > 0 && x <= 4294967295 && g.indexOf(x) < 0) g.push(x); });
  s.vz = { b: b >= 0 && b < BAN.length ? b : 0, t: t > 0 && t <= Date.now() + 86400000 ? t : 0, g: g };
  return s;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) { try { DS.visitFix(r); } catch (x) { delete r.vz; if (DS.DEBUG) throw x; } } return r; };
function st(s, make) { if (s && !s.vz && make) s.vz = { b: DS.visitBanOf(s), t: 0, g: [] }; return s ? s.vz || null : null; }
DS.visitBanOf = function (s) { var v = s && s.vz; if (v && v.b >= 0 && v.b < BAN.length) return v.b; var h = s && s.chars && s.chars[s.hero]; return hsh((s && s.name) + ':' + ((h && h.pid) || 0)) % BAN.length; };

DS.visitLook = function (s) {
  var h = s && s.chars && s.chars[s.hero]; if (!h || h.vac || !h.ps) return null;
  var p = s.lin && s.lin.P && h.pid ? s.lin.P[h.pid] : null, sx = (p && p.sx) || h.sx || '', v = Math.round(+h.ps.v) || 0;
  return [sx === 'm' ? 1 : sx === 'f' ? 2 : 0, v >= 1 && v <= 3 ? v : 0, DS.visitBanOf(s)];
};
(DS.ltXP = DS.ltXP || {}).l = function (s) { return DS.visitLook(s); };

var lastX = null;
DS.ltX = function (s) {
  if (!s || !DS.ltShare(s)) return null;
  if (DS.onlineCanUpload && !DS.onlineCanUpload(s)) return lastX;
  var out = null, P = DS.ltXP || {};
  for (var k in P) { var v = null; try { v = P[k](s); } catch (x) { v = null; } if (v != null) { out = out || {}; out[k] = v; } }
  lastX = out; return out;
};
if (DS.onlineXP && !DS.onlineXP._lt) { DS.onlineXP.push(function (s) { return DS.ltX(s); }); DS.onlineXP._lt = 1; }

DS.visitPeer = function (r) {
  if (!r || !r.name || !r.x || !Array.isArray(r.x.l)) return null;
  var l = r.x.l, ok = function (v, hi) { return typeof v === 'number' && v === Math.floor(v) && v >= 0 && v <= hi; };
  if (!ok(l[0], 2) || !ok(l[1], 3) || !ok(l[2], BAN.length - 1)) return null;
  return { id: r.id, h: hsh(r.id) || 1, name: r.name, cls: r.cls, tier: r.tier, sx: l[0] === 1 ? 'm' : l[0] === 2 ? 'f' : '', v: l[1], ban: BAN[l[2]] };
};
DS.visitPool = function (s) {
  if (!DS.ltShare(s) || !DS.peersNow) return [];
  return DS.peersNow().map(DS.visitPeer).filter(Boolean);
};
DS.visitSprite = function (v) { return DS.lookName && DS.dressName ? DS.dressName(DS.lookName(v.cls, v.tier), { x: v.sx, v: v.v }) : 'npc_0'; };

DS.visitHeroPick = function (pool, cls, n, k) {
  var a = (pool || []).filter(function (v) { return v.cls === cls; }); if (!a.length) return null;
  a.sort(function (x, y) { return x.h - y.h; });
  return a[(Math.max(0, n | 0) * 7 + Math.max(0, k | 0) * 3) % a.length];
};


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
var cur = null;      // 지금 둘레에 있는 길손 { v, until, done, rest }
function sv() { return (DS.wkLive && DS.wkLive() ? DS.wkLive().real : null) || G.save; }
function around() { return cur && !cur.done && Date.now() < cur.until ? cur : null; }
DS.visitCur = function () { return around(); };
function roll(s) {
  if (around() || !s || !DS.ltShare(s)) return;
  var h = s.chars && s.chars[s.hero]; if (!h || h.vac) return;
  var S = st(s, false), now = Date.now(); if (S && S.t && now - S.t < VZ.gap && now >= S.t) return;
  var pool = DS.visitPool(s);
  if (!pool.length) { if (DS.peersGet) DS.peersGet(null); return; }      // 다음에 들어설 때를 위해 읽어 둔다
  if (Math.random() >= VZ.chance) return;
  var v = pool[Math.floor(Math.random() * pool.length) % pool.length];
  st(s, true).t = now; cur = { v: v, until: now + VZ.stay, done: 0 };
}

DS.visitForce = function (v) { v = v || DS.visitPool(sv())[0]; if (!v) return null; cur = { v: v, until: Date.now() + VZ.stay, done: 0 }; return cur; };
function spotOf(z) {
  for (var i = 0; i < VZ.spots.length; i++) {
    var x = VZ.spots[i][0], y = VZ.spots[i][1]; if (!z.rows[y] || x < 1 || x >= z.w - 1) continue;
    var k = DS.TILE_CH[z.rows[y][x]]; if (k !== 'plain' && k !== 'sand') continue;
    if (z.pois.some(function (q) { return (Math.abs(q.x - x) <= 1 && q.y === y) || (q.ax === x && q.y === y) || (q.t === 'shop' && x >= q.bx - 1 && x <= q.bx + 3 && y >= q.by && y <= q.by + 3) || (q.t === 'exit' && Math.abs((q.inx == null ? q.x : q.inx) - x) + Math.abs((q.iny == null ? q.y : q.iny) - y) <= 2); })) continue;
    return [x, y];
  }
  return null;
}
function dropLive(z, p) {      // 서 있는 장면에서 바로 걷는다 (그림 · 막힌 칸)
  try {
    if (G.zone !== z || !G.sim || !G.view || G.scn || G.stand) return;
    var D = G.view.decor || [], i;
    for (i = D.length - 1; i >= 0; i--) if (D[i].poi === p || (D[i].x === p.x && D[i].y === p.y && D[i].sprite === p.sprite)) D.splice(i, 1);
    var B = G.sim.block; if (B) { B[p.y * z.w + p.x] = 0; if (p.ax != null) B[p.y * z.w + p.ax] = 0; }
    if (!U.calm() && G.view.burst) G.view.burst(p.x, p.y, ['#efe6d0', '#c6c0da'], 8, { up: 18, grav: -6, spd: 10, life: 0.6 });
  } catch (x) { if (DS.DEBUG) throw x; }
}
function sync(z, entering) {
  var a = around(), has = false, i;
  for (i = z.pois.length - 1; i >= 0; i--) {
    var p = z.pois[i]; if (p.kind !== 'visit') continue;
    if (a && p.vh === a.v.h && !entering) { has = true; continue; }
    z.pois.splice(i, 1); if (!entering) dropLive(z, p);
  }
  if (!has && entering && a) {
    var sp = spotOf(z); if (!sp) return;
    z.pois.push({ t: 'npc', kind: 'visit', x: sp[0], y: sp[1], look: a.v.h % 4, sprite: DS.visitSprite(a.v), text: '', label: a.v.name, sub: T.tag, lx: sp[0], ly: sp[1] - 1.25, vh: a.v.h });
  }
}
var bz0 = DS.buildZone;
if (bz0) DS.buildZone = function (id) {
  var z = bz0.apply(this, arguments);
  try {
    if (z && z.town && z.pois) {
      var entering = G.zone !== z || !G.sim, s = sv();
      if (entering && !G.scn && !G.stand && s) roll(s);
      if (entering || z.pois.some(function (p) { return p.kind === 'visit'; })) sync(z, entering);
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return z;
};
function leave(a, quiet) {
  if (!a) return; a.done = 1;
  if (G.zone && G.zone.town) sync(G.zone, false);
  if (!quiet) U.toast(fill(T.left, { a: a.v.name }), 2200);
}
function itemsTxt(items) { var out = []; for (var k in items) if (items[k] && DS.ITEMS[k]) out.push(DS.ITEMS[k].name + ' ' + items[k]); return out.join(', '); }
function houseOf(v) { return (DS.castHouse && DS.castHouse(v.cls)) || (DS.flagName ? DS.flagName(v.cls) : ''); }
DS.visitOpen = function (p, o) {
  var a = around(), s = sv(); if (!a || !s) { if (p && G.zone) sync(G.zone, false); return null; }
  o = o || {};
  var v = a.v, S = st(s, true), gifted = S.g.indexOf(v.h) >= 0, town = !!(G.zone && G.zone.town) && !o.rest, canSpar = town && DS.wkSpar && !(DS.wkSparWhy && DS.wkSparWhy());
  var hi = o.rest ? T.hiRest : T.hi[v.h % T.hi.length];
  var html = '<div class="result vzs"><small class="eyebrow">' + esc(T.tag) + '</small><div class="vzface" aria-hidden="true">' + U.sprTag(DS.visitSprite(v), '', 4) + '</div><h2>' + esc(v.name) + '</h2><p class="vzwho">' + esc(fill(T.who, { h: houseOf(v), t: DS.tierName(v.cls, v.tier) })) + '</p><q class="vzban">' + esc(v.ban) + '</q><p class="vzsay" id="vzSay">' + esc(hi) + '</p>' +
    '<div class="vzopts" id="vzOpts"><button class="vzo" data-vzdo="gift"' + (gifted ? ' disabled' : '') + '><b>' + esc(T.gift) + '</b><small>' + esc(gifted ? T.giftGot : fill(T.giftS, { r: itemsTxt(VZ.gift) })) + '</small></button>' +
    (town ? '<button class="vzo" data-vzdo="spar"' + (canSpar ? '' : ' disabled') + '><b>' + esc(T.spar) + '</b><small>' + esc(canSpar ? T.sparS : T.sparNo) + '</small></button>' : '') +
    '<button class="vzo" data-vzdo="tip"><b>' + esc(T.tip) + '</b><small>' + esc(T.tipS) + '</small></button></div>' +
    '<button class="btn wide" data-close id="vzClose">' + esc(T.later) + '</button></div>';
  var ov = U.overlay(html, 'modal center vzov'), picked = false; U.hydrate(ov);
  function after(text) {
    picked = true; U.$('#vzSay', ov).textContent = text; U.$('#vzOpts', ov).innerHTML = '<p class="vzbye">「' + esc(T.bye) + '」</p>'; U.$('#vzClose', ov).textContent = T.ok;
  }
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vzdo]'); if (!b || b.disabled || picked) return;
    var k = b.dataset.vzdo;
    if (k === 'gift') {
      if (S.g.indexOf(v.h) >= 0) return;
      S.g.push(v.h); while (S.g.length > VZ.giftMax) S.g.shift();
      s.items = s.items || {}; for (var it in VZ.gift) s.items[it] = (s.items[it] || 0) + VZ.gift[it];
      U.A('ok'); after(fill(T.giftDone, { a: v.name, r: itemsTxt(VZ.gift) })); U.persist();
    } else if (k === 'tip') {
      U.A('tap'); after('「' + TIP[(v.h + Math.floor(Date.now() / 86400000)) % TIP.length] + '」');
    } else if (k === 'spar' && canSpar) {
      U.A('ok'); picked = true; a.done = 1; ov.onclose = null; ov.close();
      if (!DS.wkSpar({ name: v.name, cls: v.cls, sx: v.sx, v: v.v })) { a.done = 0; }
    }
  });
  ov.onclose = function () { if (picked) leave(a); };
  return ov;
};

var po0 = DS.playOpen;
if (po0) DS.playOpen = function (p) {
  var was = p && p.t === 'rest' ? !!p.done : true, r = po0.apply(this, arguments);
  try {
    if (p && p.t === 'rest' && !was && !G.scn && !G.stand && G.zone && !G.zone.town && !G.quiet) {
      var s = sv(); if (!around() && s) { var S = st(s, false); if (!(S && S.t && Date.now() - S.t < VZ.gap)) { var pool = DS.visitPool(s); if (pool.length && Math.random() < VZ.rest) { st(s, true).t = Date.now(); cur = { v: pool[Math.floor(Math.random() * pool.length) % pool.length], until: Date.now() + VZ.stay, done: 0 }; } } }
      var a = around(); if (a && !a.rest) { a.rest = 1; setTimeout(function () { if (around() === a && !G.scn && !G.stand && !U.$('.ov:not(.ghost)')) DS.visitOpen(null, { rest: 1 }); }, 1400); }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};

var ud0 = DS.unitDress;
if (ud0) DS.unitDress = function (u) { var o = ud0.apply(this, arguments); if (o && u && u.vzV) o.v = u.vzV; return o; };
var oh0 = DS.standOnHero;
DS.standOnHero = function (std, e) {
  try {
    var sim = G.sim, u = sim && sim.byId[e.id];
    if (u && u.std === 'h' && u.stdCls && !u.arSide && !(std && std.plan && std.plan.spar)) {
      var v = DS.visitHeroPick(DS.visitPool(sv()), u.stdCls, e.n, e.k);
      if (v) {
        u.arSide = 1; if (v.sx) u.sx = v.sx; if (v.v) u.vzV = v.v; u.vzN = v.name;
        if (G.view && G.view.float) G.view.float(u.x, u.y, fill(T.heroLike, { a: v.name }), '#c79bff', { dy: -36, life: 2.6, delay: 1.0 + (e.k || 0) * 0.3 });
      }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return oh0 ? oh0.apply(this, arguments) : undefined;
};


DS.visitOpt = function () {
  var s = G.save, on = DS.ltShare(s), b = s ? BAN[DS.visitBanOf(s)] : BAN[0];
  return '<div class="row vzopt"><div class="tx"><b>' + esc(T.optH) + '</b><small>' + esc(T.optD) + '</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-vz="sw"' + (s ? '' : ' disabled') + '>' + esc(on ? T.on : T.off) + '</button></div>' +
    (on && s ? '<div class="row vzopt"><div class="tx"><b>' + esc(T.banH) + '</b><small>' + esc(fill(T.banD, { b: b })) + '</small></div><button class="btn small" data-vz="ban">' + esc(T.banB) + '</button></div>' : '');
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-vz]'); if (!b || b.disabled) return;
  var s = G.save; if (!s || !s.opt) return;
  if (b.dataset.vz === 'sw') {
    if (DS.ltShare(s)) { s.opt.vz = false; if (cur) leave(cur, true); cur = null; } else { delete s.opt.vz; if (DS.peersGet) DS.peersGet(null); }
  } else if (b.dataset.vz === 'ban') { var S = st(s, true); S.b = (DS.visitBanOf(s) + 1) % BAN.length; }
  U.A('tap'); U.persist();
  if (DS.Online && DS.Online.redraw) DS.Online.redraw();
});

setTimeout(function () { try { if (G.save && DS.ltShare(G.save) && DS.peersGet) DS.peersGet(null); } catch (x) {} }, 8000);
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function pursuer(u) {
  return u && u.side==='enemy' && (u.grp==='r2r' || u.grp==='r2h') && !u.dead && !u.veil && u.aggro;
}
function loose(s,u) {
  return u && u.role==='cmd' && u.side==='ally' && !u.dead && u.auto && !u.order && !u.rsv && !u.rsvU &&
    !u.casting && !u.evadeAim && !u.leash && !(u.holdT>s.t);
}
function safe(s,u,x,y) {
  var i=y*s.w+x;
  return !s.dz.ally[i] && !(s.kind[i]==='lava' && s.burns(u)) &&
    !s.hz.some(function (h) { return h.t>0 && h.side!==u.side && h.y===y && h.x===x; });
}
function active(s) {
  return s.rear && !s.result && s.rear.until>s.t && s.units.some(pursuer);
}
DS.rearStart=function (s) {
  if (s.r2 && s.mode==='scn' && !s.expRound && s.waves.some(function (w) { return w.r2==='rear'; }))
    s.rear={until:0,line:{},leg:s.r2.p};
};
DS.rearRead=function (s) {
  if (!s.rear || s.result) return null;
  var foes=s.units.filter(pursuer), team=s.cmds(), range=Infinity, r=s.rear;
  var wave=s.waves[0], soon=!foes.length && wave && wave.r2==='rear' && wave.t-s.t<=6;
  if ((!foes.length && !soon) || !team.length) return null;
  foes.forEach(function (v) {
    team.forEach(function (u) { range=Math.min(range,DS.fpDist(u,v)); });
  });
  return {n:soon ? wave.units.length : foes.length,range:range,soon:soon ? Math.max(1,Math.ceil(wave.t-s.t)) : 0,hero:foes.some(function (u) { return u.grp==='r2h'; }),
    left:team.some(function (u) { return r.line[u.id]; }) ? (soon && r.queued ? 1 : active(s) ? Math.ceil(r.until-s.t) : 0) : 0,
    free:team.some(function (u) { return loose(s,u); })};
};
DS.rearCall=function (s,stop) {
  var p=DS.rearRead(s);
  if (!p || !!stop!==!!p.left || (!stop && !p.free)) return false;
  var r=s.rear;
  r.line={}; r.until=0; r.queued=false;
  if (!stop) {
    s.cmds().forEach(function (u) {
      if (loose(s,u)) r.line[u.id]={x:u.x,y:u.y,steps:0,bow:u.rng[1]>1};
    });
    if (p.soon) r.queued=true; else r.until=s.t+20;
  }
  return true;
};

DS.rearArrive=function (s,wave) {
  var r=s.rear;
  if (wave.r2!=='rear' && wave.r2!=='hero') return;
  r.sign=s.t+3; r.warning=wave.text;
  if (!r.queued || wave.r2!=='rear') return;
  r.queued=false; r.until=s.t+20;
  Object.keys(r.line).forEach(function (id) {
    var u=s.byId[id];
    if (!loose(s,u)) delete r.line[id];
    else { r.line[id].x=u.x; r.line[id].y=u.y; }
  });
};


DS.rearStep=function (s,u,v,foes) {
  var p=s.rear.line[u.id];
  if (!p || !loose(s,u) || !active(s) || (s.tri && s.tri.run) || !safe(s,u,u.x,u.y) ||
      DS.fpDist(u,v)<=s.reach(u)) return false;
  var near=null, d=Infinity;
  for (var i=0;i<foes.length;i++) {
    var f=foes[i], k=DS.fpDist(u,f);
    if (k<=s.reach(u)) return f;
    if (pursuer(f) && k<d) { near=f; d=k; }
  }
  if (!near) return false;

  var best=-1, score=0, current=u.y*s.w+u.x;
  if (Math.abs(p.x-u.x)+Math.abs(p.y-u.y)<2 && p.steps<(p.bow?1:2) && (p.bow ? u.atkKind==='arrow' && s.kind[current]!=='hill' : u.hp*3>u.mhp)) {
    var friends=s.cmds().filter(function (a) { return a!==u; });
    [[0,1],[-1,0],[1,0],[0,-1]].forEach(function (xy) {
      var x=u.x+xy[0], y=u.y+xy[1], j=y*s.w+x, dist=DS.fpTile(x,y,near);
      if (!s.fits(u,x,y) || !safe(s,u,x,y) || s.stepCost(u,j)>u.gauge) return;
      if (p.bow ? s.kind[j]!=='hill' || dist>s.reachAt(u,x,y) : dist>=d) return;

      if (s.units.some(function (e) { return e.side==='enemy' && !e.dead && !e.aggro && DS.fpTile(x,y,e)<=s.noticeRange(e); })) return;
      var rank=1;
      friends.forEach(function (a) {
        var gap=Math.abs(a.x-x)+Math.abs(a.y-y);
        if (gap+dist===DS.fpDist(a,near)) rank+=a.rng[1]>1?4:2;
        if (gap===1) rank++;
      });
      if (rank>score) { score=rank; best=j; }
    });
  }
  if (best>=0 && s.step(u,best)) p.steps++;
  else s.wait(u,0.15);
  return true;
};
DS.rearHit=function (s,u,v,e) {
  var r=s.rear, p=u && r.line[u.id];
  if (!p || !pursuer(v) || !active(s) || !loose(s,u) || !(e.v>0) || e.type==='reflect') return;
  if (!r.first) r.first={id:u.id,cls:u.cls,bow:p.bow,name:u.mn || u.name,hero:v.grp==='r2h',hill:u.atkKind==='arrow' && s.kind[u.y*s.w+u.x]==='hill'};
  else if (u.id!==r.first.id && !r.second) r.second={id:u.id,cls:u.cls,name:u.mn || u.name};
};
DS.rearResult=function (r) {
  if (!r || !r.first) return '';
  var a=r.first, b=r.second, esc=DS.ui.esc;
  var words=a.cls==='mar'?'악! 뒤로 달리면 지각입니다!':a.cls==='cav'?'내가 멈춘 줄 알았지? 말이 고삐를 물었어.':
    a.cls==='arc'?'셋까지 세고 쏜댔잖아. 왜 하나에 숙여?':a.bow?'주문을 외우는데 누가 자꾸 내 등 뒤에 붙더라.':
    '이제 다 왔어. 내 옷자락 놔도 돼.';
  var reply=!b ? '' : b.cls==='mar'?'악! 들켰습니다!':a.cls==='mar'?'그럼 제시간에 온 건 저쪽이네.':
    a.cls==='cav'?'말한테도 작전 회의 자리 하나 내줘.':a.cls==='arc'?'네가 하나, 둘, 셋을 화살로 세니까!':
    a.bow?'미안. 네 등 뒤가 제일 안 무서웠어.':'알아. 조금만 더 이러고 있자.';
  if (a.cls!=='mar' && b && b.cls!=='mar') {
    if (a.hero) { words='그 영웅, 마지막에 우리한테 경례한 거 봤어?'; reply='나도 했어. 이름을 모르니까, 그렇게라도.'; }
    else if (a.hill) { words='한 뼘만 더 높았으면 했는데, 거기 언덕이 딱 있더라.'; reply='난 네가 까치발로 쏜 줄 알았지.'; }
    else if (r.leg>20) { words='집에 가면 뭘 제일 먼저 할 거야?'; reply='너부터 내려 줘야지. 다리 다 풀렸잖아.'; }
    else if (r.leg<=10) { words='숨 한번 고르고 오라고 할걸 그랬나.'; reply='쟤들 말이야, 우리 말이야?'; }
    else if (a.cls==='cle') { words='내가 등 뒤를 맡긴 건 맞는데.'; reply='알아. 네 등에 땀으로 내 손자국 났어.'; }
  }
  if (!b && a.cls!=='mar' && a.cls!=='cav') words=a.cls==='arc'?'어디서 오는지 보였어. 나무 위 참새가 차례로 날아갔거든.':'기다리는 게 더 힘들더라. 발이 자꾸 먼저 나가서.';
  return '<div class="rear-talk"><b>여기서 받자</b><p><strong>'+esc(a.name)+'</strong> '+esc(words)+'</p>'+
    (b?'<p><strong>'+esc(b.name)+'</strong> '+esc(reply)+'</p>':'')+'</div>';
};

DS.rearHud=function (el,s) {
  if (!s || !s.rear) return;
  var p=DS.rearRead(s), b=el.querySelector('.rear-call'), tag=el.querySelector('span');
  var alert=p && s.rear.sign>s.t && s.rear.warning, title=DS.r2Twist(s.r2.tw).n;
  if (tag.textContent!==(alert || title)) tag.textContent=alert || title;
  el.classList.toggle('rear-alert',!!alert);
  if (!p) { if (b) b.remove(); el.classList.remove('with-rear'); return; }
  if (!b) {
    b=document.createElement('button'); b.className='rear-call'; b.type='button';
    b.innerHTML='<strong></strong><i></i>'; el.appendChild(b); el.classList.add('with-rear');
    b.addEventListener('click',function () {
      var g=DS.G;
      if (g.sim!==s || g.ending || g.aim || g.hold || (s.tri && s.tri.run)) return;
      if (DS.rearCall(s,b.classList.contains('on'))) DS.rearHud(el,s);
    });
  }
  b.classList.toggle('on',!!p.left);
  b.disabled=!p.free && !p.left;
  b.title=title;
  b.setAttribute('aria-pressed',p.left?'true':'false');
  b.firstChild.textContent=(p.hero?'영웅':'후방 '+p.n)+' · '+(p.soon?p.soon+'초 뒤':p.range+'칸');
  b.lastChild.textContent=p.left?(p.soon?'예약 취소':'풀기 '+p.left+'초'):p.free?'여기서 받기':'자동 동료 없음';
};
DS.rearDraw=function (v,g) {
  var s=v.sim,r=s.rear;
  if (r.sign>s.t) {
    g.save();g.lineWidth=1;g.strokeStyle='#461925';g.fillStyle='#ffad79';
    s.units.forEach(function (u) {
      var a=v.vu[u.id];
      if (!a || !pursuer(u)) return;
      var x=a.x*16+8,y=a.y*16-7;
      g.beginPath();g.moveTo(x-4,y-4);g.lineTo(x,y-2);g.lineTo(x+4,y-4);
      g.lineTo(x,y+1);g.closePath();g.fill();g.stroke();
    });
    g.restore();
  }
  if (!active(s)) return;
  g.save();g.lineJoin='round';g.lineCap='round';
  s.cmds().forEach(function (u) {
    var p=r.line[u.id], a=v.vu[u.id];
    if (!a || !p || !loose(s,u)) return;
    var x=a.x*16+8,y=a.y*16+15;
    g.beginPath();g.moveTo(x-6,y-2);g.lineTo(x,y+1);g.lineTo(x+6,y-2);
    g.strokeStyle='#142136';g.lineWidth=2.8;g.stroke();
    g.strokeStyle=p.bow?'#8ffaf2':'#ffce6c';g.lineWidth=1.5;g.stroke();
  });
  g.restore();
};
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

var R2 = DS.R2 = {
  k: 1.12,                // 적 세기: 아는 길의 그 대 배율 위에 (체력 · 공격 × k, 방어 · 마방 × √k — DS.enemySpec 의 diff)
  kx: {},                 // 자리(걸음)마다 덧곱 (봇으로 맞춘 것)
  up: 2,                  // 권장 · 반반 레벨에 더하는 몫 (화면의 권장 = 봇이 들어가는 레벨)
  upx: { 3: 4, 16: 2, 18: 8, 19: 4, 21: 6, 22: 8, 28: 4, 29: 2 },                // 자리마다 권장에 더 얹는 몫
  order: [2, 1, 4, 3, 7, 6, 5, 10, 9, 8, 13, 12, 11, 17, 16, 15, 14, 20, 19, 18, 26, 25, 24, 23, 22, 21, 29, 28, 27, 31, 30, 32],      // 걸음 → 판 번호 (지역 안에서 거꾸로)
  tw: { 1: 'thick', 2: 'fast', 3: 'rage', 4: 'noitem', 5: 'noult', 6: 'thick', 7: 'rage', 8: 'fast', 9: 'thick', 10: 'noult',
        11: 'fast', 12: 'twin', 13: 'noitem', 14: 'thick', 15: 'noult', 16: 'rage', 17: 'thick', 18: 'twin', 19: 'fast', 20: 'rage',
        21: 'noitem', 22: 'rage', 23: 'thick', 24: 'hero', 25: 'noitem', 26: 'fast', 27: 'twin', 28: 'noult', 29: 'hero', 30: 'rage', 31: 'fast', 32: 'thick' },
  twin: { 12: 'shara', 18: 'basil', 27: 'glacia' },      // 곁에 서는 둘째 보스 (같은 지역의 이웃 판 주인)
  twinHp: 0.6, twinAtk: 0.85,
  rage: 1.25, fast: 1.2, thick: 0.5, thickGuard: 3,      // 성난 적 · 빠른 적 · 많은 무리 (곁 무리는 많아야 thickGuard 마리 더)
  rearT: 20, rearNo: { 17: 1, 32: 1 },      // 숨은 무리: 길목의 첫 무리가 이만큼 뒤(초)에 우리 뒤에서 온다 (방어전 17번 · 마지막 싸움 30번은 빼고)
  heroT: 26, heroK: 0.7, heroCls: ['inf', 'pike', 'arc', 'mag', 'cav'],      // 이름 잃은 영웅: 그 판에 하나, 이만큼 뒤에
  rw: { merit: 300 }      // 끝까지 걸으면: 선 가문마다 가문 공훈
};

var TWD = { twin: '보스 곁에 다른 보스가 하나 더 선다', hero: '싸우는 가운데 이름 잃은 영웅이 뒤에서 온다', thick: '무리가 절반 더 많다' };
var TW0 = { noitem: { n: '빈 가방', d: '약초와 마나초를 쓸 수 없다' }, rage: { n: '성난 적', d: '적의 공격이 25% 세다' }, fast: { n: '빠른 적', d: '적이 20% 더 자주 움직인다' }, noult: { n: '잠든 필살기', d: '필살기를 쓸 수 없다' }, twin: { n: '두 우두머리' }, hero: { n: '이름 잃은 영웅' }, thick: { n: '많은 무리' } };
DS.r2Twist = function (k) { var W = (DS.WK_TWIST && DS.WK_TWIST[k]) || TW0[k]; return W ? { k: k, n: W.n, d: TWD[k] || W.d } : null; };

var R2_SCN = {
      1: '저쪽 방앗간에는 까만 물방울이 절반은 더 떨어진다. 불빛을 두 개씩 삼켰다.',
      2: '저쪽 밤은 발이 빠르다. 잠깐 한눈판 사이에 들판 절반이 밤이 되었다.',
      3: '산을 진 거인이 화가 났다. 누가 산꼭대기에 쓰레기를 버리고 갔다.',
      4: '배달부가 짐 검사를 한다. 약초는 못 들고 건넌다. 돌아올 때 돌려준단다.',
      5: '산이 한 발로 서서 숨을 참는다. 필살기를 외치면 산이 놀란다.',
      6: '문이 이만 개로 늘었다. 문을 열 때마다 두 배로 튀어나온다.',
      7: '사당 재판이 길어졌다. 두 머리 모두 점심을 못 먹어 화가 났다.',
      8: '저쪽 호수는 바람이 세다. 하얀 배들이 우리보다 먼저 와서 기다린다.',
      9: '섬이 어깨까지 가라앉았다. 물 밖으로 밀려 나온 것들이 절반은 더 많다.',
      10: '달이 못 위에서 잠들었다. 필살기는 쉿. 달이 깨면 물이 넘친다.',
      11: '폭발이 조금씩 움직인다. 멈춘 줄 알았던 것들이 빠르게 달려든다.',
      12: '둑의 금이 두 군데다. 하나는 사자가, 하나는 여왕전갈이 막고 섰다.',
      13: '저쪽 마루는 약 냄새만 맡아도 깬다. 가방은 문밖에 두고 들어간다.',
      14: '빈 벤치가 하나 더 늘었다. 자리를 맡아 둔 것들도 그만큼 늘었다.',
      15: '별 등불이 필살기를 지켜본다. 쓰려고 하면 눈을 더 크게 뜬다.',
      16: '갈대밭의 화살이 새것이다. 쏜 사람이 단단히 화가 났다.',
      17: '다리로 걸어오는 도시가 더 커졌다. 한 번에 절반씩 더 온다.',
      18: '도깨비가 심판을 데려왔다. 역무원 구렁이다. 심판도 샅바를 맸다.',
      19: '막차가 급행이 되었다. 타는 놈도 내리는 놈도 뛴다.',
      20: '시계탑 바늘이 뾰족해졌다. 종지기가 백 년을 갈았단다.',
      21: '온천의 김이 가방까지 얼렸다. 약초를 꺼내려면 봄까지 기다려야 한다.',
      22: '풀무쟁이가 화가 났다. 기관차가 이번에는 두 대다.',
      23: '거인들이 장날을 맞았다. 파리도 장날을 맞았다. 절반은 더 왔다.',
      24: '하늘길에 이름 잃은 영웅이 돌아다닌다. 부르면 길부터 막는다.',
      25: '약손이 가방 검사를 한다. 남의 약은 안 된단다. 약초는 못 쓴다.',
      26: '저쪽 불덩이는 더 빨리 떨어진다. 용도 우리도 숨 돌릴 틈이 없다.',
      27: '불을 피해 얼음 용까지 고개를 넘어왔다. 불도 화나고 얼음도 화났다.',
      28: '바다가 필살기까지 얼렸다. 녹을 때까지는 손으로 싸운다.',
      29: '해를 노리는 도둑이 하나 더 있다. 이름을 잃은 영웅이다.',
      30: '강이 이번에는 옆으로 흐른다. 수문지기가 헷갈려서 화가 났다.',
      31: '종이 한 박자 빨라졌다. 소리보다 먼저 뛰어야 한다.',
      32: '문 앞에 다시 섰다. 마중 나온 어스름이 지난 대보다 많다.'
    };


var R2_FIN = ['{g}대째는 아무도 걷지 않은 길을 끝까지 걸었다.', '박물관에 패가 하나 걸렸다. 뒷면에 누가 적었다. 「이쪽도 길이에요.」'];

var TX = DS.R2_TXT = {
  name: '두 번째 길', known: '아는 길',
  askEye: '{g}대째의 길', askH: '어느 길로 걷는가',
  askP: '선대가 걸은 길이 있다. 그리고 아무도 걷지 않은 길이 있다.',
  diff: ['같은 땅, 같은 싸움터를 지역마다 거꾸로 걷는다', '판마다 비틀기가 하나 붙는다', '길목의 첫 무리가 숨어 있다가 뒤에서 온다', '적이 아는 길보다 {k}% 더 세다. 권장 레벨은 2에서 10까지 높다'],
  hard: '아는 길보다 훨씬 어렵다. 전멸도 잦고, 쓰러지는 사람이 몇 배로 는다. 쓰러진 사람은 여기서도 돌아오지 않는다.',
  once: '이번 대에만 정한다. 고르면 바꿀 수 없다. 대가 끊기면 길도 거기서 끝난다.',
  rw: '32화에서 이기면 장이 끝난다. 32판을 모두 깨면 가문 공훈 +{m}과 박물관 기념패를 받는다.',
  goKnown: '아는 길로', goR2: '두 번째 길로', sure: '두 번째 길로 간다. 한 번 더 누르면 정한다',
  picked: '두 번째 길로 나선다', pickedKnown: '아는 길로 걷는다',
  gateEye: '두 번째 길, {p}번째 걸음', rear: '첫 무리가 뒤에서 온다. 「여기서 받기」를 누르면 자동 동료들이 멀리 쫓지 않고 맞선다.', lvl: '적 레벨은 이 걸음의 것이다',
  hud: '두 번째 길', noitem: '빈 가방: 이 판에서는 약초와 마나초를 쓸 수 없다', rearBan: '뒤에서 온다!', heroBan: '이름 잃은 영웅이 왔다!',
  res: '두 번째 길, {n} / {of}', fin: '두 번째 길을 끝까지 걸었다. 선 가문 {h}곳에 가문 공훈 +{m}',
  finStory: R2_FIN,
  plaqueH: '두 번째 길', plaque: '아무도 걷지 않은 길을 끝까지 걸은 대', plaqueCut: '두 번째 길에서 대가 끊겼다. {n}판을 걸었다', plaqueNow: '두 번째 길을 걷는 중이다. {n}판을 걸었다',
  direct: '두 번째 길에서 {n}판을 이기고 왕을 쓰러뜨렸다.',
  saga: '두 번째 길', sagaFin: '아무도 걷지 않은 길을 끝까지 걸었다', sagaCut: '두 번째 길을 {n}판 걷다가 대가 끊겼다', sagaNow: '두 번째 길을 걷는다. {n}판째',
  film: '두 번째 길을 걸은 대', mapTag: '두 번째 길',

  scn: R2_SCN
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function fillT(t, v) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (a, k) { return v && v[k] != null ? String(v[k]) : ''; }); }
function N() { return (DS.SCENARIOS && DS.SCENARIOS.length) || 32; }
var SLOT = null;
function slots() { if (!SLOT) { SLOT = {}; R2.order.forEach(function (id, i) { SLOT[id] = i + 1; }); } return SLOT; }
DS.r2IdAt = function (p) { return R2.order[p - 1] || p; };      // 걸음 → 판 번호
DS.r2SlotOf = function (id) { return slots()[id] || id; };      // 판 번호 → 걸음



function roadRecord(g, n, fin, y, king) {
  var h = { g: g, n: n, fin: fin ? 1 : 0, y: y };
  if (!fin && king && n > 0 && n < N()) h.king = 1;
  return h;
}
DS.r2Fix = function (s) {
  if (!s || typeof s !== 'object' || s.r2 == null) return s;
  var r = s.r2; if (typeof r !== 'object' || Array.isArray(r)) { delete s.r2; return s; }
  var gen = s.eg && typeof s.eg === 'object' ? Math.max(1, Math.round(+s.eg.gen || 1)) : 1, on = !!(s.eg && s.eg.on);
  var o = { ask: Math.max(0, Math.round(+r.ask || 0)), g: Math.max(0, Math.round(+r.g || 0)), c: {}, hist: [] };
  if (o.ask !== gen || !on) o.ask = 0;
  if (o.g !== gen || !on || gen < 2) o.g = 0;
  if (o.g && r.c && typeof r.c === 'object' && !Array.isArray(r.c)) for (var k in r.c) if (own(r.c, k) && +k >= 1 && +k <= N() && r.c[k]) o.c[+k] = 1;
  (Array.isArray(r.hist) ? r.hist : []).forEach(function (h) {
    if (!h || typeof h !== 'object' || !(+h.g >= 2)) return;
    o.hist.push(roadRecord(Math.round(+h.g), Math.max(0, Math.min(N(), Math.round(+h.n || 0))), h.fin, Math.max(0, Math.round(+h.y || 0)), h.king === 1));
  });
  o.hist = o.hist.slice(-40);
  s.r2 = o; return s;
};
function RR(s, make) { if (!s) return null; if (!s.r2 || typeof s.r2 !== 'object') { if (!make) return null; s.r2 = { ask: 0, g: 0, c: {}, hist: [] }; } if (!s.r2.c) s.r2.c = {}; if (!s.r2.hist) s.r2.hist = []; return s.r2; }
function egOnG(s) { return s && s.eg && s.eg.on ? s.eg.gen || 0 : 0; }
DS.r2On = function (s) { var g = egOnG(s); return g >= 2 && !!s.r2 && s.r2.g === g; };      // 이 대는 두 번째 길을 걷는가
DS.r2Offer = function (s) {      // 지금 물을 것인가: 막 열린 대 (아직 한 판도 깨지 않았다 · 평화의 창이 닫혔다)
  var g = egOnG(s); if (!(g >= 2) || !s.r2 || s.r2.ask !== g || s.r2.g === g) return false;
  if (s.eg.pass) return false;
  for (var k in s.eg.c) if (s.eg.c[k]) return false;
  return true;
};
DS.r2Pick = function (s, yes) {
  if (!DS.r2Offer(s)) return false;
  var R = RR(s, true); R.ask = 0;
  if (yes) { R.g = s.eg.gen; R.c = {}; if (s.pin) delete s.pin; }
  return true;
};
DS.r2Count = function (s) { var n = 0, R = s && s.r2; if (R && R.c) for (var k in R.c) if (R.c[k]) n++; return n; };

DS.r2Walk = function (s, g) {
  var R = s && s.r2; if (!R) return null;
  if (DS.r2On(s) && s.eg.gen === g) return { g: g, n: DS.r2Count(s), fin: 0, cur: 1 };
  for (var i = (R.hist || []).length - 1; i >= 0; i--) if (R.hist[i] && R.hist[i].g === g) return { g: g, n: R.hist[i].n, king: R.hist[i].king, fin: R.hist[i].fin ? 1 : 0, cur: 0 };
  return null;
};
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) DS.r2Fix(r); return r; };


var st0 = DS.egStart;
if (st0) DS.egStart = function (s) {
  var r = st0.apply(this, arguments);
  if (r && s && s.eg && s.eg.on && s.eg.gen >= 2) { var R = RR(s, true); R.ask = s.eg.gen; R.g = 0; R.c = {}; }
  return r;
};


function dress(sc, save) {
  var id = sc.id, p = DS.r2SlotOf(id), at = DS.scn(p) || sc.base || sc, tw = R2.tw[id] || 'rage';
  sc.L = at.L; sc.tier = at.tier;
  sc.r2 = { p: p, tw: tw, k: R2.k * (R2.kx[p] || 1), up: R2.up + (R2.upx[p] || 0), twin: tw === 'twin' ? R2.twin[id] || null : null, rear: !R2.rearNo[id] && !!sc.boss };
  var line = TX.scn[id]; if (line) sc.intro = (sc.intro || []).concat([line]);
  return sc;
}
var es0 = DS.egScn;
if (es0) DS.egScn = function (n, g, save) {
  var sc = es0(n, g, save);
  if (!sc || !save || !save.r2 || save.r2.g !== g || egOnG(save) !== g || g < 2) return sc;
  return dress(sc, save);
};
var en0 = DS.egNext;
if (en0) DS.egNext = function (s) {
  if (!DS.r2On(s)) return en0(s);
  if (s.eg.pass) return null;
  for (var p = 1; p <= R2.order.length; p++) { var id = R2.order[p - 1]; if (!s.eg.c[id]) return DS.egScn(id, s.eg.gen, s); }
  return null;
};
var eg0 = DS.egGate;
if (eg0) DS.egGate = function (p, s) {
  if (!DS.r2On(s) || !p || p.t !== 'gate' || !p.ids || !p.ids.length) return eg0(p, s);
  var ids = p.ids.slice().sort(function (a, b) { return DS.r2SlotOf(a) - DS.r2SlotOf(b); });
  for (var i = 0; i < ids.length; i++) if (!s.eg.c[ids[i]]) return DS.egScn(ids[i], s.eg.gen, s);
  return DS.egScn(ids[ids.length - 1], s.eg.gen, s);
};

DS.r2Row = function (s, sc) { if (!sc || sc.r2 || sc.pit || !DS.r2On(s) || !DS.scn(sc.id)) return sc; var e = es0(sc.id, s.eg.gen, null); return e ? dress(e, s) : sc; };
DS.r2Sort = function (s, list) { return DS.r2On(s) ? list.slice().sort(function (a, b) { return DS.r2SlotOf(a.id) - DS.r2SlotOf(b.id); }) : list; };


var rl0 = DS.recL, rh0 = DS.recHalf, rs0 = DS.recSafe, rt0 = DS.recText;
if (rl0) DS.recL = function (s) { return s && s.r2 && DS.recOfL ? Math.min(100, DS.recOfL(s.L) + s.r2.up) : rl0(s); };
if (rh0) DS.recHalf = function (s) { return s && s.r2 && DS.halfOfL ? Math.min(100, DS.halfOfL(s.L) + s.r2.up) : rh0(s); };
if (rs0) DS.recSafe = function (s) { return s && s.r2 ? DS.recL(s) : rs0(s); };
if (rt0) DS.recText = function (s) { return s && s.r2 && DS.lvText ? '권장 ' + DS.lvText(DS.recL(s)) : rt0(s); };


function tune(u, tw) {
  if (!u || u.side !== 'enemy') return u;
  if (tw === 'rage') { u.atk = Math.round(u.atk * R2.rage); u.mag = Math.round(u.mag * R2.rage); }
  else if (tw === 'fast' && u.spd) u.spd = u.spd * R2.fast;
  return u;
}
function clampX(x) { return Math.max(1, Math.min(11, x)); }
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s, partyN, heroCls, forceDiff) {
  if (!s || !s.r2 || forceDiff) return bs0(s, partyN, heroCls, forceDiff);
  var X = s.r2, base = (DS.tuneFor && DS.tuneFor(heroCls, s.id)) || s.diff || 1;
  var r = bs0(s, partyN, heroCls, base * X.k); if (!r) return r;
  var mk = r.mk, tw = X.tw, i;

  if (tw === 'thick') {
    var by = {}; r.units.forEach(function (u) { if (u.side === 'enemy' && u.role !== 'boss' && u.grp != null) (by[u.grp] = by[u.grp] || []).push(u); });
    Object.keys(by).forEach(function (g) {
      var L = by[g], add = Math.ceil(L.length * R2.thick); if (g === 'boss') add = Math.min(R2.thickGuard, add);
      for (var j = 0; j < add; j++) { var m = L[j % L.length], nu = mk(m.type, { x: clampX(m.x + (j % 2 ? 2 : -2)), y: Math.max(1, m.y + 1), grp: g, L: m.L }); r.units.push(nu); }
    });
    (r.waves || []).forEach(function (w) { var L = w.units.slice(), add = Math.ceil(L.length * R2.thick); for (var j = 0; j < add; j++) { var m = L[j % L.length]; w.units.push(mk(m.type, { x: clampX(m.x + 1), y: m.y + 1, grp: m.grp, L: m.L })); } });
  }

  if (tw === 'twin' && X.twin && DS.BOSSES[X.twin] && s.boss) {
    var b2 = mk(null, { boss: X.twin, L: s.L + 1, x: 8, y: 3, grp: 'boss', small: true, hm: R2.twinHp, am: R2.twinAtk });
    b2.phase2 = null; b2.obj = false; b2.r2tw = 1; r.units.push(b2);
  }

  var waves = (r.waves || []).slice(), added = 0;
  if (X.rear) {
    var rear = r.units.filter(function (u) { return u.grp === 'g0'; });
    if (rear.length) {
      r.units = r.units.filter(function (u) { return u.grp !== 'g0'; });
      rear.forEach(function (u, j) { u.x = clampX(4 + (j % 5)); u.y = (r.h || 20) - 1 - (j > 4 ? 1 : 0); u.grp = 'r2r'; });
      waves.push({ n: 2, t: R2.rearT, units: rear, text: TX.rearBan, r2: 'rear' }); added++;
    }
  }

  if (tw === 'hero' && DS.standHeroSpec) {
    var C = R2.heroCls, hu = DS.standHeroSpec(C[(s.id * 7 + (s.gen || 0)) % C.length], R2.heroK * Math.pow(Math.max(1, s.L) / 100, 2) * (s.diff || 1) * X.k);
    hu.id = 'r2h' + s.id; hu.x = 6; hu.y = (r.h || 20) - 1; hu.grp = 'r2h'; hu.r2tw = 1;
    waves.push({ n: 3, t: R2.heroT, units: [hu], text: TX.heroBan, r2: 'hero' }); added++;
  }
  if (added) { waves.sort(function (a, b) { return (a.t == null ? 1e9 : a.t) - (b.t == null ? 1e9 : b.t); }); r.waves = waves; }

  if (tw === 'rage' || tw === 'fast') {
    r.units.forEach(function (u) { tune(u, tw); });
    (r.waves || []).forEach(function (w) { (w.units || []).forEach(function (u) { tune(u, tw); }); });
    r.mk = function (t, o) { return tune(mk(t, o), tw); };
  }
  r.r2 = X;
  return r;
};

DS.r2Arm = function (sim, save, sc) {
  if (!sim || !sc || !sc.r2) return null;
  var tw = sc.r2.tw; sim.r2 = { tw: tw, p: sc.r2.p };
  if (tw === 'noitem') sim.inv = {};      // 가방은 그대로 (쓰지 못할 뿐 — 싸움이 끝나면 그대로 있다)
  if (tw === 'noult') {      // 필살기: 싣지 않고, 싸움 가운데 다시 실려도 (레벨이 올라 사양을 다시 읽을 때) 쓰지 못한다
    sim.units.forEach(function (u) { if (u.side === 'ally' && u.ult) { u.ult = null; u.uc = 0; } });
    var c0 = sim.cast; sim.cast = function (u, id, tgt, free) { var S = DS.SKILLS && DS.SKILLS[id]; if (S && S.ult && u && u.side === 'ally') { u.ult = null; u.uc = 0; return false; } return c0.call(this, u, id, tgt, free); };
  }
  DS.rearStart(sim);
  if (DS.r2Hud) try { DS.r2Hud(sim, sc); } catch (x) { if (DS.DEBUG) throw x; }
  return sim.r2;
};


function yrNow(s) { try { return DS.calNow ? DS.calNow(s).yr : 0; } catch (x) { return 0; } }
DS.r2Finish = function (save, g) {
  var R = RR(save, true), m = R2.rw.merit, hs = 0;
  if (R.g !== g || save.eg.on || !save.eg.c[DS.EG.last]) return null;
  var n = DS.SCENARIOS.filter(function (sc) { return save.eg.c[sc.id]; }).length, full = n === N();
  if (full && DS.hAdd && DS.charList) DS.charList(save).forEach(function (ch) { if (ch.vac) return; DS.hAdd(save, ch, m); hs++; });
  R.hist = (R.hist || []).filter(function (h) { return h.g !== g; }).concat([roadRecord(g, n, full, yrNow(save), !full)]).slice(-40);
  R.g = 0; R.c = {};
  return full ? { g: g, merit: m, houses: hs } : null;
};
var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var g = egOnG(save), on = !!(s && s.r2 && s.gen && !s.pit && DS.r2On(save) && s.gen === g);
  var out = ac0(save, s), R = save && save.r2;
  if (R && R.ask && s && s.gen && !s.pit && s.gen === g) R.ask = 0;      // 고르지 않고 이 대의 판을 깼다: 아는 길
  if (on && out) {
    R.c[s.id] = 1;
    out.r2 = { p: s.r2.p, tw: s.r2.tw, n: DS.r2Count(save), of: N(), done: !!(out.eg && out.eg.done) };
    if (out.r2.done) out.r2.fin = DS.r2Finish(save, g);
  }
  return out;
};

var lr0 = DS.lapseRestart;
if (lr0) DS.lapseRestart = function (save) {
  var on = DS.r2On(save), g = on ? save.eg.gen : 0, n = on ? DS.r2Count(save) : 0;
  var r = lr0(save), R = save && save.r2;
  if (R) { if (on) R.hist = (R.hist || []).filter(function (h) { return h.g !== g; }).concat([roadRecord(g, n, false, yrNow(save), false)]).slice(-40); R.g = 0; R.ask = 0; R.c = {}; }
  return r;
};

function walkLine(w) { return w.cur ? fillT(TX.sagaNow, w) : w.fin ? TX.sagaFin : fillT(w.king ? TX.direct : TX.sagaCut, w); }
DS.r2WalkLine = walkLine;
var sd0 = DS.sagaData;
if (sd0) DS.sagaData = function (s) {
  var D = sd0(s);
  try { if (D && D.gens && s && s.r2) D.gens.forEach(function (G1) { var w = DS.r2Walk(s, G1.g); if (w) { G1.r2 = w; (G1.rows = G1.rows || []).push([TX.saga, walkLine(w)]); } }); } catch (x) { if (DS.DEBUG) throw x; }
  return D;
};


if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function sv() { return G.save; }
function busy() { return !!(G.scn || G.ending || (G.sim && G.sim.combat) || G.hold > 0); }

DS.r2Ask = function (cb) {
  var S = sv(); if (!S || !DS.r2Offer(S) || document.querySelector('.ov.r2ov')) return null;
  var g = S.eg.gen, pct = Math.round((R2.k - 1) * 100);
  var ex = [3, 4, 5, 12].map(function (id) { var t = DS.r2Twist(R2.tw[id]); return t ? '<i class="r2chip">' + esc(t.n) + '</i>' : ''; }).join('');
  var h = '<div class="r2ask"><p class="eyebrow">' + esc(fillT(TX.askEye, { g: g })) + '</p><h2>' + esc(TX.askH) + '</h2><p class="r2lead">' + esc(TX.askP) + '</p>' +
    '<div class="r2box"><h4>' + esc(TX.name) + '</h4><ul>' + TX.diff.map(function (t) { return '<li>' + esc(fillT(t, { k: pct })) + '</li>'; }).join('') + '</ul><p class="r2ex">' + ex + '</p>' +
    '<p class="r2hard">' + esc(TX.hard) + '</p><p class="r2rw">' + esc(fillT(TX.rw, { m: R2.rw.merit })) + '</p></div>' +
    '<p class="r2once">' + esc(TX.once) + '</p>' +
    '<div class="r2btns"><button class="btn" data-r2="known">' + esc(TX.goKnown) + '</button><button class="btn gold" data-r2="go">' + esc(TX.goR2) + '</button></div></div>';
  var o = U.overlay(h, 'modal center r2ov'), armed = 0;
  o.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-r2]'); if (!b) return;
    if (b.dataset.r2 === 'go' && !armed) { armed = 1; b.textContent = TX.goR2 + ' (확인)'; if (U.A) U.A('tap'); U.toast(TX.sure, 2600); return; }
    var yes = b.dataset.r2 === 'go';
    DS.r2Pick(S, yes); if (U.A) U.A(yes ? 'ok' : 'tap');
    o.r2done = 1; o.close();
    if (U.persist) U.persist();
    U.toast(yes ? TX.picked : TX.pickedKnown, 2400);
    if (DS.markPois) DS.markPois();
    if (cb) cb(yes);
  });
  return o;
};
function askSoon(n) {
  n = n || 0; var S = sv();
  if (!S || !DS.r2Offer(S) || G.quiet || n > 40) return;
  if (busy() || document.querySelector('.ov:not(.ghost)') || !G.zone) { setTimeout(function () { askSoon(n + 1); }, 900); return; }
  DS.r2Ask();
}
DS.r2AskSoon = function () { setTimeout(function () { askSoon(0); }, 700); };
var ez0 = DS.enterZone;
if (ez0) DS.enterZone = function () { var r = ez0.apply(this, arguments); try { if (DS.r2Offer(sv()) && !G.quiet) DS.r2AskSoon(); } catch (x) { if (DS.DEBUG) throw x; } return r; };


function twBox(sc) {
  var t = DS.r2Twist(sc.r2.tw), B2 = sc.r2.twin && DS.BOSSES[sc.r2.twin];
  return '<div class="r2gate"><p class="r2eye">' + esc(fillT(TX.gateEye, { p: sc.r2.p })) + '</p>' +
    (t ? '<p class="r2tw"><b>' + esc(t.n) + '</b><span>' + esc(t.d) + (B2 ? ' (' + esc(B2.name) + ')' : '') + '</span></p>' : '') +
    (sc.r2.rear ? '<p class="r2sub">' + esc(TX.rear) + '</p>' : '') + '</div>';
}
var og0 = DS.openGate;
if (og0) DS.openGate = function (s, lock) {
  var r = og0(s, lock);
  try {
    if (s && s.r2) { var ov = document.querySelectorAll('.ov .sheet'), sh = ov[ov.length - 1], gb = sh && sh.querySelector('.sb.gate'); if (gb && !sh.querySelector('.r2gate')) gb.insertAdjacentHTML('beforebegin', twBox(s)); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};

var hudIv = 0;
function hudOff() { var el = document.getElementById('r2Hud'); if (el) el.remove(); if (hudIv) { clearInterval(hudIv); hudIv = 0; } var ro = document.getElementById('s-game'); if (ro) ro.classList.remove('r2-noitem'); }
function hudPlace() {
  var el = document.getElementById('r2Hud'), q = document.getElementById('quest'); if (!el) return;
  if (!(G.scn && G.scn.r2) || G.ending) { hudOff(); return; }
  DS.rearHud(el,G.sim);
  var host = el.parentNode.getBoundingClientRect(), qr = q && !q.hidden ? q.getBoundingClientRect() : null;
  var top = qr && qr.height ? qr.bottom - host.top : 96, er = el.getBoundingClientRect();
  var obs = [];      // 4.2.0: 「적 N」 칸(과 훈수 풍선)에 가려지던 것. 4.3.0: 연속 처치 칸도 본다. 가로로 겹치는 칸 가운데 세로로 닿는 것이 있을 때만 그 아래로 내린다
  ['foes', 'msn', 'streak', 'bsay'].forEach(function (id) {      // bsay: 우두머리의 말 (가로 화면에서 그 위에 얹혔다)
    var x = document.getElementById(id), r = x && !x.hidden && (id !== 'bsay' || x.classList.contains('on')) ? x.getBoundingClientRect() : null;
    if (r && r.height && r.width && r.right > er.left - 4 && r.left < er.right + 4) obs.push({ t: r.top - host.top, b: r.bottom - host.top });
  });
  obs.sort(function (a, b2) { return a.t - b2.t; });
  for (var gi = 0; gi < 4; gi++) { var moved = false; obs.forEach(function (o) { if (top + 4 < o.b && top + 4 + er.height > o.t - 2) { top = o.b; moved = true; } }); if (!moved) break; }
  el.style.top = Math.round(top + 4) + 'px';
}
DS.r2Hud = function (sim, sc) {
  if (G.sim !== sim) return;
  hudOff();
  var t = DS.r2Twist(sc.r2.tw), host = document.getElementById('s-game') || document.getElementById('app'); if (!host || !t) return;
  var el = U.h('<div id="r2Hud" class="r2hud"><b>' + esc(TX.hud) + '</b><span>' + esc(t.n) + '</span></div>');
  if (sim.rear) el.querySelector('span').setAttribute('aria-live','polite');
  host.appendChild(el); if (sc.r2.tw === 'noitem') host.classList.add('r2-noitem');
  if (!host._r2it) {      // 빈 가방: 소모품 단추를 누르면 까닭을 말한다 (이름 부르기 칸은 그대로)
    host._r2it = 1;
    host.addEventListener('click', function (e) {
      if (!host.classList.contains('r2-noitem')) return;
      var b = e.target && e.target.closest ? e.target.closest('.act.item') : null; if (!b || b.classList.contains('shade')) return;
      e.stopPropagation(); e.preventDefault(); U.toast(TX.noitem, 2200);
    }, true);
  }
  hudPlace(); hudIv = setInterval(hudPlace, 400);
};

var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var x = out && out.r2, next = cb;
  if (x && x.fin) next = function () { U.story(TX.finStory.map(function (t) { return fillT(t, { g: x.fin.g }); }), function () { if (cb) cb(); }, TX.name); };
  var r = sr0(s, out, next);
  try {
    if (x) { var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], ft = box && box.querySelector('.rfoot');
      if (ft && x.fin) ft.insertAdjacentHTML('afterbegin', '<p class="r2res"><b>' + esc(fillT(TX.fin, { h: x.fin.houses, m: x.fin.merit })) + '</b></p>'); }
  } catch (e) { if (DS.DEBUG) throw e; }
  return r;
};

DS.r2Plaque = function (s, g) {
  var w = DS.r2Walk(s, g); if (!w) return '';
  return '<div class="r2plq' + (w.fin ? ' fin' : '') + '"><i aria-hidden="true"></i><div><b>' + esc(TX.plaqueH) + '</b><span>' + esc(w.cur ? fillT(TX.plaqueNow, w) : w.fin ? TX.plaque : fillT(w.king ? TX.direct : TX.plaqueCut, w)) + '</span></div></div>';
};
DS.r2FilmLine = function (s, g) { var w = DS.r2Walk(s, g); return w && !w.cur ? '<p class="fm-r2">' + esc(w.fin ? TX.film : walkLine(w)) + '</p>' : ''; };

DS.r2MapTag = function (sc) { var t = sc && sc.r2 ? DS.r2Twist(sc.r2.tw) : null; return t ? '<i class="mt r2t">' + esc(t.n) + '</i>' : ''; };
})();

;document.getElementById('firstLight').parts++;
