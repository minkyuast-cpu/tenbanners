// 전민 「가문사」: 가문의 이야기를 한 장에. 대마다 맹주(초상 · 다스린 해 · 어떻게 끝났나 · 짝과 아이), 깬 장과 가장 센 우두머리, 마지막 물결, 잃은 사람, 태어난 아이, 합일, 전설, 그 대의 한 줄.
//   끝에 합계(이긴 판 · 잃은 사람 · 태어난 아이 · 전설 · 가장 오래 산 사람)와 지금의 맹주.
//   읽기만 한다: 저장을 JSON 사본으로 떠서 그 사본만 읽는다 (DS.linName 같은 함수가 사람 줄을 맞춰 고쳐도 진짜 저장은 그대로). 저장 칸은 더하지 않는다.
//     「이 대의 짧은 연출을 보았다」는 이 판(페이지) 동안만 기억한다.
//   읽는 곳: 가계 기록 save.lin.log · 사람 save.lin.P · 추모 save.fallen · 장 save.eg (gen · t0 · hist 마지막 물결 · roll 평화의 창) · 걸음 save.runs ·
//     위업 save.lg (legacy.js) · 합일 save.fzShut · fuN2 · 장비 내력과 유품 save.gh (loot.js · heirloom.js) · 가방과 입은 장비 · 관 save.coffins · 갱도 save.pitBest · 공훈 ch.hx
//   대의 경계: 마지막 물결 기록(사건 'stand', x.g = 끝난 대) 바로 뒤가 다음 대다. 그 기록이 없으면 장을 연 때(eg.t0)와 대마다 걸린 시간(hist.t)으로 거꾸로 센다.
//   가문력: 사건은 플레이 초(tm)로 적힌다. 태어남 · 성년 · 숨진 나이 · 대가 끊긴 해처럼 달력으로 셀 수 있는 사건을 닻으로 삼아 그 사이를 고르게 메운다 (한두 해는 어긋날 수 있다).
//   여는 곳: 부대 탭 아래 단추 줄(ui.js tabParty 의 plinks, DS.sagaLink) · 「다음 세대의 장」을 누를 때 한 번 짧은 연출로 (DS.egOpenStart 를 감싼다. 연출을 닫으면 원래 확인 창이 그대로 뜬다 ·
//     설정의 사건 연출이 「끔」이면 건너뛴다) · 그 확인 창 안의 「가문사」 단추.
//   위쪽은 순수 함수 (Node 시험도 부른다). 「── 화면」 아래는 브라우저에서만. build.js 에서 읽는 파일들(lineage · age · endgame · stand · legacy · heirloom · handover) 뒤.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

// ── 글: 화면에 뜨는 말은 모두 여기 ──
DS.SAGA_TXT = {
  title: '가문사', eyebrow: '가문의 기록', cineEye: '{g}대째를 닫으며',
  gen: '{g}대째', now: '지금', yr: '가문력 {y}년', yrs: '가문력 {a}~{b}년', yrFrom: '가문력 {a}년부터',
  sub: '{g}대째, 가문력 {y}년',
  lord: '맹주', lordNow: '지금의 맹주', reignY: '{n}년 다스림', reignNew: '올해 자리에 올랐다', ageAt: '{a}살에 올라',
  end: { battle: '{at}에서 쓰러졌다, {age}살', battleNoAge: '{at}에서 쓰러졌다', nat: '천수를 누렸다, {age}살', natNoAge: '천수를 누렸다', hand: '깃대를 {b}에게 넘겼다', handAge: '{age}살에 깃대를 {b}에게 넘겼다',
    fused: '합일로 다른 이와 하나가 되었다', gone: '자리를 내려놓았다', live: '지금도 이끈다, {age}살', liveNoAge: '지금도 이끈다', wait: '뒤를 정하는 중이다', back: '한 번 떠났다가 다시 불려 왔다', lapse: '이을 사람이 없어 대가 끊겼다' },
  spouse: '짝', kids: '아이', carry: '{a}{이가} 앞 대에 이어 이끌었다.', carryNow: '{a}{이가} 앞 대에 이어 이끈다.',
  peace: '평화 {yw}로 시작했다.', peaceStand: '마지막 물결 {ww}을 막아 평화 {yw}로 시작했다.',
  peaceLeft: '그 사이 {n}명이 천수를 누리고 떠났다.', callOk: '새벽에 {a}{을를} 다시 불렀다.', callNo: '새벽에 {a}{을를} 불렀지만 답이 없었다.',
  k: { scn: '깬 장', boss: '가장 센 적', wave: '마지막 물결', lost: '잃은 사람', nat: '천수', born: '태어난 아이', wed: '혼인', fuse: '합일', legend: '전설', heir: '유품', lapse: '끊김', move: '문패', back: '돌아온 이' },
  scnAll: '서른두 판을 모두 마쳤다', scnN: '서른두 판 가운데 {n}판', scnNone: '아직 깬 판이 없다', scnRe: '처음부터 다시 걸어 서른두 판을 마쳤다',
  king: '어스름의 왕', kingBack: '돌아온 어스름의 왕', kingTw: '돌아온 어스름의 왕, 비틀기 {n}',
  wave: '{ww}을 막았다, 평화 {yw}', waveNot: '아직 치르지 않았다',
  lostMore: '그 밖에 {n}명', natN: '{n}명이 천수를 누렸다', natOld: '{n}명이 천수를 누렸다. 가장 오래 산 이는 {a}, {age}살',
  lapse: '이을 사람이 없어 스무 해가 흘렀다 (가문력 {a}~{b}년)', lapseNoY: '이을 사람이 없어 스무 해가 흘렀다',
  fuse: '{a}{이가} {b}{과와} 합일했다', fuseOne: '{a}{이가} 합일했다',
  move: '맹주가 {h}{으로} 옮겨 갔다', legendAt: '{at}에서', heirOf: '{a}의 {g}', back: '{a}{이가} 다시 불려 돌아왔다',
  wedL: '{a}{과와} {b}', moreN: '외 {n}',
  lineH: '그 대의 한 줄',
  line: {
    fresh: ['첫 장을 막 열었다. 적을 것이 없어 종이가 아직 깨끗하다.', '이야기는 이제 시작이다. 먹도 아직 마르지 않았다.'],
    cur: ['아직 쓰는 중이다. 끝은 지금의 맹주에게 달렸다.', '이 대는 아직 붓을 놓지 않았다.'],
    lapse: ['이을 사람이 없어 스무 해가 비었다. 그래도 깃발은 다시 올랐다.', '대가 한 번 끊겼다. 길은 처음부터 다시 걸었다.'],
    headFell: ['맹주가 {at}에서 쓰러졌다. 뒤는 {b}{이가} 이었다.', '{a}{이가} {at}에서 돌아오지 못했다. 깃발은 {b}에게 갔다.'],
    manyLost: ['{n}명을 잃었다. 깃대에 새길 자리가 모자랐다.', '이름 {n}개를 깃대에 새겼다. 새기는 사람의 손이 바빴다.'],
    hand: ['{a}{이가} 깃대를 {b}에게 넘겼다. 잔소리는 넘기지 않았다.', '{a}{은는} 살아서 자리를 물려주었다. 드문 복이다.'],
    long: ['{a}{은는} {age}살까지 살았다. 잔소리도 그만큼 길었다.', '{a}{은는} {age}살에 눈을 감았다. 오래 보고 오래 걱정했다.'],
    fuse: ['세 가문이 하나가 되었다. 문패 값은 아꼈다.', '합일이 있었다. 단톡방 인원이 줄었다.'],
    kids: ['아이가 {n}명 태어났다. 집이 좁아졌다.', '아이 울음이 끊이지 않았다. {n}명이다.'],
    wave: ['문 앞에서 물결 {ww}을 막았다. 다음 대가 그 덕에 {yw} 쉬었다.'],
    legend: ['전설 장비 {n}점을 찾았다. 곳간이 번쩍인다.'],
    noLoss: ['한 사람도 잃지 않았다. 드문 일이라 적어 둔다.'],
    plain: ['큰일 없이 지나갔다. 적는 사람은 조금 심심했다.']
  },
  sumH: '모두 합쳐', sumWin: '이긴 판', sumKill: '쓰러뜨린 적', sumLost: '잃은 사람', sumBorn: '태어난 아이', sumLeg: '전설 장비', sumFuse: '합일', sumPit: '갱도', sumWave: '물결 최고', sumCof: '관에서 기다림',
  unitP: '명', unitN: '점', unitF: '층', unitW: '번', unitT: '판', unitY: '년', unitG: '대',
  oldest: '가장 오래 산 사람', oldestV: '{a}, {age}살', oldestLive: '{a}, {age}살 (살아 있다)',
  legendsH: '지금 지닌 전설', legendWho: '{w}{이가} 들었다', legendBag: '가방에 있다',
  nowH: '지금의 맹주', nowAge: '{age}살', nowSince: '가문력 {y}년부터', nowSp: '짝 {a}', nowKids: '아이 {n}명', nowNone: '아직 뒤를 정하지 못했다',
  start: '이야기는 이제 시작이다.', rank: '{r}',
  compact: '한 장으로 보기', full: '펼쳐 보기', close: '닫기', go: '다음 세대의 장으로', all: '가문사 전체', more: '앞의 {n}대는 펼쳐 보기에',
  link: '가문사', linkSub: '{g}대째', confirm: '가문사 보기', genS: '{g}대',
  tag: { scn: '{n}판', wave: '물결 {n}', lost: '잃은 이 {n}', born: '아이 {n}', leg: '전설 {n}' }
};
var T = DS.SAGA_TXT;

// ── 작은 도구 ──
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function str(v, n) { return typeof v === 'string' ? Array.from(v).slice(0, n || 40).join('') : ''; }
function YR() { return (DS.AGE && +DS.AGE.year) || 600; }
function yrOf(t) { return Math.max(1, Math.floor(num(t, 0) / YR()) + 1); }
function bat(w) { w = String(w == null ? '' : w).replace(/[」』"'\)\]\s.]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : (/[013678]$/.test(w) ? 1 : 0); }
function jo(w, pair) { if (pair === '으로') { var b = bat(w); return b && b !== 8 ? '으로' : '로'; } return bat(w) > 0 ? pair[0] : pair[1]; }
function fill(t, v) {
  return String(t == null ? '' : t).replace(/\{(\w+)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var w = v && v[k] != null ? String(v[k]) : ''; return w + (pair ? jo(w, pair) : ''); });
}
function pick(a, seed) { if (!(a instanceof Array)) return a || ''; return a.length ? a[Math.abs(Math.floor(num(seed, 0))) % a.length] : ''; }
function h2(a, b, c) { return DS.hash2 ? DS.hash2(a | 0, b | 0, c | 0) : 0; }
function YW(n) { return DS.standYW ? DS.standYW(n) : n + '년'; }
function WW(n) { return DS.standWW ? DS.standWW(n) : n + '번'; }
function tryF(f, d) { try { var v = f(); return v == null ? d : v; } catch (x) { return d; } }
function isNat(why) { return /천수|돌아감/.test(String(why || '')); }
function clone(s) { try { return JSON.parse(JSON.stringify(s)); } catch (x) { return null; } }

// ── 사람 ──
function P_(s) { return (s.lin && s.lin.P && typeof s.lin.P === 'object') ? s.lin.P : {}; }
function mercOf(s, id) { var a = Array.isArray(s.mercs) ? s.mercs : []; for (var i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i]; return null; }
function heroCh(s) { var h = s.chars && s.chars[s.hero]; return h && typeof h === 'object' ? h : null; }
function liveHeroPid(s) { var h = heroCh(s); return h && !h.vac && h.pid ? h.pid : 0; }
// 사람 줄의 이름: 큰 이름(호 「한울 2세」 또는 성이름)과 작은 이름(제 이름)
function who(s, pid) {
  var P = P_(s), p = P[pid]; if (!p) return { n: '', sub: '' };
  if (pid === liveHeroPid(s)) { var h = heroCh(s), call = tryF(function () { return DS.charName(h, s); }, '') || s.name || ''; var me = p.gv && p.n ? String(p.n) : ''; return { n: call, sub: me && call.indexOf(me) < 0 ? me : '' }; }
  var ttl = str(p.ttl || p.htl || '', 24), nm = p.gv ? (DS.snName ? DS.snName(p.sn, p.n) : String(p.n || '')) : String(p.n || '');
  if (!ttl) return { n: nm, sub: '' };
  return { n: ttl, sub: nm && ttl.indexOf(String(p.n || '')) < 0 ? nm : '' };
}
function nm(s, pid) { return who(s, pid).n || ''; }
function given(s, pid) { var p = P_(s)[pid]; if (!p) return ''; return String((p.gv || p.hb) && p.n ? p.n : nm(s, pid)); }      // 아이 · 짝 목록: 제 이름 (형제가 같은 호를 받는다)
// 초상에 쓰는 것 (화면이 그린다): 살아 있는 맹주 · 살아 있는 부대원 · 그 밖의 기록
function face(s, pid) {
  var P = P_(s), p = P[pid] || {}, sn = p.snap || p.ya || {}, h = heroCh(s), out = { pid: pid, lord: p.k === 'c' || !!p.seat, dead: !(p.st === 'live' || p.st === 'young') };
  if (h && pid && pid === liveHeroPid(s)) { out.live = 'c'; out.ref = h.id; out.g = tryF(function () { return DS.gradeOfCh(s, h); }, 3); out.lord = true; return out; }
  var m = p.st === 'live' && p.m ? mercOf(s, p.m) : null;
  if (m && m.pid === p.id) { out.live = 'm'; out.ref = m.id; out.g = DS.gradeNum ? DS.gradeNum(m.g) : m.g; return out; }
  out.cls = sn.cls || (p.k === 'c' ? p.cls : '') || ''; out.L = num(sn.L || p.L, 1); out.sx = p.sx || ''; out.v = num(sn.v || p.v, 0) | 0; out.type = sn.type || p.type || ''; out.g = DS.gradeNum ? DS.gradeNum(p.g || sn.g || (p.k === 'c' ? DS.CAST_G || 3 : 0)) : 0;
  if (!out.cls && p.d && p.d.fb && s.chars && s.chars[p.d.fb]) out.fb = s.chars[p.d.fb].cls;
  return out;
}
function ageNow(s, e) { return tryF(function () { return DS.ageOf(s, e); }, null); }

// ── 가문력: 사건 번호 → 달력(초) ──
function calMap(s, lg) {
  var P = P_(s), Y = YR(), A = (DS.AGE && DS.AGE.adult) || 15, pts = [];
  var nowT = num(s.cal && s.cal.t, num(s.time, 0));
  lg.forEach(function (e, i) {
    var p = P[e.a], by = p && isFinite(+p.by) ? +p.by : null, lo = null, hi = null;
    if (e.t === 'birth' && by != null) lo = hi = by;
    else if (e.t === 'adult' && by != null) { lo = by + A * Y; hi = lo + Y; }
    else if (e.t === 'death' && by != null && p.age != null && isFinite(+p.age)) { lo = by + +p.age * Y; hi = lo + Y; }
    else if (e.t === 'lapse' && e.x && +e.x.y1 >= 1) { lo = (+e.x.y1 - 1) * Y; hi = lo + Y; }
    if (lo != null && isFinite(lo)) pts.push({ i: i, lo: Math.max(0, lo), hi: Math.max(0, hi) });
    if (e.t === 'lapse' && lo != null) for (var j = i - 1; j >= 0 && j >= i - 6 && num(lg[j].tm, 0) === num(e.tm, 0) && /^(heir|adopt|lead|succ|castHeir)$/.test(lg[j].t); j--) pts.push({ i: j, lo: Math.max(0, lo), hi: Math.max(0, hi) });      // 스무 해가 흐른 뒤에 이었다
  });
  pts.sort(function (x, y) { return x.i - y.i; });
  var a = [{ i: -1, lo: 0, hi: 0 }].concat(pts).concat([{ i: lg.length, lo: nowT, hi: nowT }]), k;
  for (k = 1; k < a.length; k++) a[k].lo = Math.max(a[k].lo, a[k - 1].lo);      // 앞에서 뒤로: 달력은 거꾸로 가지 않는다
  for (k = a.length - 2; k >= 0; k--) a[k].hi = Math.min(a[k].hi, a[k + 1].hi);
  a.forEach(function (x) { x.t = x.hi >= x.lo ? (x.lo + x.hi) / 2 : x.lo; });
  for (k = 1; k < a.length; k++) a[k].t = Math.max(a[k].t, a[k - 1].t);
  function tmOf(i) { var e = lg[Math.max(0, Math.min(lg.length - 1, i))]; return e ? num(e.tm, 0) : 0; }
  return function (i) {
    if (!(i >= -1)) i = -1; if (i > lg.length) i = lg.length;
    var L = a[0], R = a[a.length - 1];
    for (var j = 0; j < a.length; j++) { if (a[j].i <= i) L = a[j]; if (a[j].i >= i) { R = a[j]; break; } }
    if (L.i === R.i) return L.t;
    var ta = L.i < 0 ? 0 : tmOf(L.i), tb = R.i >= lg.length ? num(s.time, ta) : tmOf(R.i), ti = tmOf(i), f = tb > ta ? (ti - ta) / (tb - ta) : (i - L.i) / (R.i - L.i);
    return L.t + (R.t - L.t) * Math.max(0, Math.min(1, f));
  };
}

// ── 대의 경계 (사건 번호와 플레이 초) ──
function genBounds(s, lg, G) {
  var e = s.eg || {}, hist = Array.isArray(e.hist) ? e.hist : [], B = [0, 0], Tm = [0, 0], st = {}, startTm = [];
  lg.forEach(function (ev, i) { if (ev.t === 'stand' && ev.x && +ev.x.g >= 1) st[Math.round(+ev.x.g)] = i; });
  startTm[G] = G > 1 ? num(e.t0, 0) : 0;
  for (var g = G - 1; g >= 2; g--) { var h = hist.filter(function (x) { return x && +x.g === g; })[0]; startTm[g] = Math.max(0, startTm[g + 1] - (h ? num(h.t, 0) : 0)); }
  for (g = 2; g <= G; g++) {
    var b;
    if (st[g - 1] != null) { b = st[g - 1] + 1; Tm[g] = num(lg[st[g - 1]].tm, startTm[g]); }
    else { b = lg.length; for (var i = B[g - 1]; i < lg.length; i++) if (num(lg[i].tm, 0) >= startTm[g]) { b = i; break; } Tm[g] = startTm[g]; }
    B[g] = Math.max(b, B[g - 1]); Tm[g] = Math.max(num(Tm[g], 0), Tm[g - 1]);
  }
  B[G + 1] = lg.length; Tm[G + 1] = Infinity;
  return { B: B, Tm: Tm, stand: st, genOfIdx: function (i) { var r = 1; for (var q = 2; q <= G; q++) if (B[q] <= i) r = q; return r; }, genOfTm: function (t) { var r = 1; t = num(t, 0); for (var q = 2; q <= G; q++) if (Tm[q] <= t) r = q; return r; } };
}

// ── 맹주가 이어진 차례 ──
function reigns(s, lg, cal) {
  var P = P_(s), out = [], h = heroCh(s), first = 0, i;
  for (i = 0; i < lg.length; i++) if (lg[i].t === 'heir' && lg[i].b) { first = lg[i].b; break; }
  if (!first) first = h ? (h.pid || (h.vac && h.vac.pid) || 0) : 0;
  if (first && P[first]) out.push({ pid: first, i0: -1 });
  lg.forEach(function (e, i) {
    if (e.t !== 'heir' || !e.a || !P[e.a]) return;
    var last = out[out.length - 1]; if (last && last.pid === e.a) return;
    if (last) last.i1 = i;
    out.push({ pid: e.a, i0: i, from: e.b || 0, kind: (e.x && e.x.kind) || '' });
  });
  out.forEach(function (r, k) {
    var p = P[r.pid], nx = out[k + 1];
    r.t0 = cal(r.i0); r.y0 = yrOf(r.t0);
    if (r.i1 != null) for (var j = r.i1; j < Math.min(lg.length, r.i1 + 4); j++) if (lg[j].t === 'lapse' && lg[j].b === r.pid) r.lapse = lg[j].x || {};
    var d = p.d || p.d0 || null, endT = r.i1 != null ? cal(r.i1) : null, by = isFinite(+p.by) ? +p.by : null;
    if (r.i1 == null) {
      r.cur = 1; var hv = h && h.vac && h.vac.pid === r.pid;
      r.end = hv ? { k: 'wait' } : { k: 'live', age: h && !h.vac ? ageNow(s, h) : null };
      if (hv && d && !isNat(d.why)) r.end = { k: 'battle', at: d.at || '', age: p.age != null ? +p.age : null, wait: 1 };
      endT = num(s.cal && s.cal.t, 0);
    } else if (p.hand) r.end = { k: 'hand', b: nx ? nm(s, nx.pid) : '', age: by != null && endT != null ? Math.floor((endT - by) / YR()) : null };
    else if (d && isNat(d.why)) r.end = { k: 'nat', age: (p.d ? p.age : d.age) != null ? +(p.d ? p.age : d.age) : null };
    else if (d) r.end = { k: 'battle', at: d.at || '', age: (p.d ? p.age : d.age) != null ? +(p.d ? p.age : d.age) : null };
    else if (p.st === 'fused') r.end = { k: 'fused' };
    else r.end = { k: 'gone' };
    if (r.end.age != null && !(r.end.age >= 0 && r.end.age < 1000)) r.end.age = null;
    if (p.rv && p.d0 && r.i1 == null) r.back = 1;
    if (r.end.k === 'battle' || r.end.k === 'nat') { if (by != null && r.end.age != null) endT = by + (r.end.age + 0.5) * YR(); }
    r.t1 = endT != null ? Math.max(r.t0, endT) : r.t0; r.y1 = yrOf(r.t1);
    r.age0 = by != null ? Math.max(0, Math.floor((r.t0 - by) / YR())) : null;
    r.years = r.age0 != null && r.end.age != null && r.end.age >= r.age0 ? r.end.age - r.age0 : Math.max(0, Math.floor((r.t1 - r.t0) / YR()));
    var nmw = who(s, r.pid); r.n = nmw.n; r.sub = nmw.sub; r.face = face(s, r.pid);
    // 짝: 지금 · 앞서 떠난 짝 · 혼인 기록
    var sps = []; function addSp(id) { if (id && P[id] && sps.indexOf(id) < 0) sps.push(id); }
    lg.forEach(function (e) { if (e.t === 'wed' && (e.a === r.pid || e.b === r.pid)) addSp(e.a === r.pid ? e.b : e.a); });
    addSp(p.sp); addSp(p.lsp);
    r.spouse = sps.map(function (id) { return given(s, id); }).filter(Boolean);
    var kids = []; for (var q in P) { var c = P[q]; if (c && c.pa instanceof Array && c.pa.indexOf(r.pid) >= 0 && !c.ad && c.id !== r.pid) kids.push(c); }
    kids.sort(function (a, b) { return a.id - b.id; });
    r.kids = kids.map(function (c) { return given(s, c.id); }).filter(Boolean);
  });
  return out;
}

// ── 장 · 우두머리 ──
function bossName(id) {
  var sc = tryF(function () { return DS.scn(id); }, null), B = DS.BOSSES || {}, b = sc && B[sc.boss];
  if (id === ((DS.EG && DS.EG.last) || 32)) return T.king;
  return b && b.name ? b.name : '';
}
function topCleared(s) { var t = 0; for (var k in (s.cleared || {})) if (+k > t && s.cleared[k]) t = +k; return t; }

// ── 한 덩이: 화면과 시험이 읽는다 ──
DS.sagaData = function (s0) {
  var s = clone(s0); if (!s || typeof s !== 'object' || !s.chars) return null;
  try { return build(s); } catch (x) { if (DS.DEBUG) throw x; return fallback(s); }
};
function head(s) {
  var e = s.eg || {}, G = Math.max(1, Math.round(num(e.gen, 1))), y = tryF(function () { return DS.calNow(s).yr; }, 1);
  return { ally: tryF(function () { return DS.allyFull(s); }, ''), house: tryF(function () { return DS.houseName(s); }, ''), gen: G, year: Math.max(1, Math.round(num(y, 1))),
    rank: s.lg && typeof s.lg === 'object' && DS.lgRankName ? tryF(function () { return DS.lgRankName(num(s.lg.pts, 0)); }, '') : '', ttl: DS.lgTitle ? tryF(function () { return DS.lgTitle(s); }, '') : '' };
}
function fallback(s) { var H = head(s); return { head: H, gens: [{ g: H.gen, cur: 1, y0: 1, y1: H.year, reigns: [], rows: [], line: pick(T.line.fresh, 0) }], sum: { cells: [], legends: [] }, now: null }; }
function build(s) {
  var H = head(s), G = H.gen, P = P_(s), e = s.eg || {}, seed = num(e.seed, 1) | 0;
  var lg = (s.lin && Array.isArray(s.lin.log) ? s.lin.log : []).filter(function (x) { return x && typeof x === 'object' && typeof x.t === 'string'; });
  var cal = calMap(s, lg), GB = genBounds(s, lg, G), RS = reigns(s, lg, cal), Y = YR();
  var gy = []; for (var g = 1; g <= G + 1; g++) gy[g] = g === 1 ? 1 : g > G ? H.year : yrOf(cal(GB.stand[g - 1] != null ? GB.stand[g - 1] : GB.B[g]));
  for (g = 2; g <= G; g++) gy[g] = Math.max(gy[g], gy[g - 1]);
  var genOfYear = function (y) { var r = 1; for (var q = 2; q <= G; q++) if (gy[q] <= y) r = q; return r; };
  var hist = Array.isArray(e.hist) ? e.hist : [], roll = Array.isArray(e.roll) ? e.roll : [], runs = s.runs && Array.isArray(s.runs.hist) ? s.runs.hist : [];
  var gens = [];
  for (g = 1; g <= G; g++) gens.push({ g: g, cur: g === G, y0: gy[g], y1: g === G ? H.year : gy[g + 1], reigns: [], lost: [], nat: [], born: [], wed: [], fuse: [], legend: [], heir: [], lapse: [], move: [], back: [] });
  var GN = function (g) { return gens[Math.max(1, Math.min(G, g)) - 1]; };
  RS.forEach(function (r) { GN(GB.genOfIdx(r.i0 < 0 ? 0 : r.i0)).reigns.push(r); });
  // 사건
  var died = {};
  lg.forEach(function (ev, i) {
    var x = ev.x || {}, gg = GN(GB.genOfIdx(i));
    if (ev.t === 'birth' && P[ev.a]) gg.born.push(given(s, ev.a));
    else if (ev.t === 'wed' && P[ev.a] && P[ev.b] && !x.re) gg.wed.push([given(s, ev.a), given(s, ev.b)]);
    else if (ev.t === 'death' && P[ev.a]) {
      died[ev.a] = 1;
      if (isNat(x.why)) gg.nat.push({ n: given(s, ev.a), age: P[ev.a].age != null ? +P[ev.a].age : null });
      else gg.lost.push({ n: nm(s, ev.a), at: str(x.at, 16), lord: x.k === 'c' });
    } else if (ev.t === 'lapse') gg.lapse.push({ y0: +x.y0 || 0, y1: +x.y1 || 0 });
    else if (ev.t === 'fuse') { var ns = (x.names instanceof Array ? x.names : []).map(function (t) { return str(t, 16); }).filter(Boolean); if (ns.length) gg.fuse.push(ns); }
    else if (ev.t === 'lead' && (x.name || x.to)) gg.move.push(str(x.name, 16) || tryF(function () { return DS.castHouse(x.to); }, ''));
    else if (ev.t === 'recall' && P[ev.a]) gg.back.push(given(s, ev.a));
  });
  // 추모 기록 (가계 기록에 죽음이 남지 않은 이도)
  (Array.isArray(s.fallen) ? s.fallen : []).forEach(function (f) {
    if (!f || typeof f !== 'object' || !f.n) return;
    if (f.pid && died[f.pid]) return;
    var p = f.pid && P[f.pid], tm = f.tm != null && isFinite(+f.tm) ? +f.tm : p && p.d && p.d.tm != null ? +p.d.tm : null, gg = GN(tm != null ? GB.genOfTm(tm) : 1);
    if (isNat(f.why)) gg.nat.push({ n: str(f.n, 16), age: f.age != null && isFinite(+f.age) ? +f.age : null });
    else gg.lost.push({ n: str(f.n, 16), at: str(f.at, 16), lord: !!f.f });
  });
  // 합일 (기록이 걷힌 것은 잠든 가문 표에서)
  var fz = s.fzShut && typeof s.fzShut === 'object' ? s.fzShut : {}, fzg = {};
  for (var k in fz) { var z = fz[k]; if (!z || typeof z !== 'object' || !z.rep) continue; var key = (Math.round(+z.g) || 1) + '|' + z.rep; (fzg[key] = fzg[key] || { g: Math.round(+z.g) || 1, rep: str(z.rep, 16), ns: [] }).ns.push(str(z.n, 16)); }
  for (k in fzg) { var fg = GN(fzg[k].g); if (!fg.fuse.some(function (ns) { return ns[0] === fzg[k].rep; })) fg.fuse.push([fzg[k].rep].concat(fzg[k].ns.filter(Boolean))); }
  // 전설과 유품
  var gh = s.gh && typeof s.gh === 'object' ? s.gh : {};
  for (k in gh) {
    var r = gh[k], gd = tryF(function () { return DS.gear(k); }, null); if (!r || typeof r !== 'object' || !gd) continue;
    if (gd.grade >= 5 && r.y != null && isFinite(+r.y)) GN(genOfYear(+r.y)).legend.push({ n: gd.short || gd.name, at: str(r.at, 16) });
    var hl = r.hl; if (hl && typeof hl === 'object' && hl.n) GN(Math.round(+hl.g) || genOfYear(+hl.y || 1)).heir.push({ a: str(hl.n, 12), g: gd.short || gd.name });
  }
  // 장 · 물결 · 평화
  gens.forEach(function (G1) {
    var g = G1.g, hs = hist.filter(function (x) { return x && +x.g === g; })[0], rl = roll.filter(function (x) { return x && +x.g === g; })[0];
    var relapse = G1.lapse.length || runs.some(function (x) { return x && +x.g === g; });
    if (g >= 2 && hs && hs.n > 0 && hs.n < DS.SCENARIOS.length) G1.scn = { n: hs.n, king: 1 };
    else if (!G1.cur || (DS.egOn && DS.egOn(s) && !(DS.egActive && DS.egActive(s)))) G1.scn = { n: DS.SCENARIOS.length, all: 1, re: !!relapse };
    else if (g > 1 && DS.egActive && DS.egActive(s)) G1.scn = { n: tryF(function () { return DS.egDone(s); }, 0) };
    else G1.scn = { n: topCleared(s) };
    var top = G1.scn.all || G1.scn.king ? ((DS.EG && DS.EG.last) || 32) : G1.scn.n;
    G1.boss = top ? (top === ((DS.EG && DS.EG.last) || 32) ? (g >= 2 ? (DS.lgTwists && DS.lgTwists(g).length ? fill(T.kingTw, { n: DS.lgTwists(g).length }) : T.kingBack) : T.king) : bossName(top)) : '';
    if (hs && hs.w != null) G1.wave = { w: Math.max(0, Math.round(num(hs.w, 0))), p: Math.round(num(hs.p, 0)) };
    if (rl) G1.peace = { y: Math.round(num(rl.y, 0)), sw: rl.sw != null ? Math.round(num(rl.sw, 0)) : null, left: Math.round(num(rl.left, 0)), call: rl.call && P[rl.call] ? given(s, rl.call) : '', ok: !!rl.ok };
  });
  // 줄
  gens.forEach(function (G1) { G1.rows = rowsOf(s, G1); G1.carryR = !G1.reigns.length ? carryOf(gens, G1) : null; G1.carry = G1.carryR ? G1.carryR.n : ''; G1.line = lineOf(G1, seed); });
  return { head: H, gens: gens, sum: sumOf(s, gens, lg, P), now: nowOf(s, RS) };
}
function carryOf(gens, G1) { for (var i = G1.g - 2; i >= 0; i--) { var rs = gens[i].reigns; if (rs.length) return rs[rs.length - 1]; } return null; }
function done(G1) { return !G1.cur || !!(G1.scn && (G1.scn.all || G1.scn.king)); }
function listN(arr, n) { var a = arr.filter(Boolean), more = a.length - n; return a.slice(0, n).join(', ') + (more > 0 ? ' ' + fill(T.moreN, { n: more }) : ''); }
// 한 대의 줄: [이름표, 글] (0 인 것은 넣지 않는다)
function rowsOf(s, G1) {
  var R = [], K = T.k;
  if (G1.scn) R.push([K.scn, G1.scn.all ? (G1.scn.re ? T.scnRe : T.scnAll) : G1.scn.king ? G1.scn.n + '판을 이기고 32화에서 장을 마쳤다' : G1.scn.n ? fill(T.scnN, { n: G1.scn.n }) : '']);
  if (G1.boss) R.push([K.boss, G1.boss]);
  if (G1.wave) R.push([K.wave, fill(T.wave, { ww: WW(G1.wave.w), yw: YW(G1.wave.p) })]);
  G1.lapse.forEach(function (l) { R.push([K.lapse, l.y0 && l.y1 ? fill(T.lapse, { a: l.y0, b: l.y1 }) : T.lapseNoY]); });
  if (G1.lost.length) R.push([K.lost, listN(G1.lost.map(function (x) { return x.n + (x.at ? ' (' + x.at + ')' : ''); }), 6), 'lost']);
  if (G1.nat.length) { var old = G1.nat.filter(function (x) { return x.age != null; }).sort(function (a, b) { return b.age - a.age; })[0]; R.push([K.nat, old ? fill(T.natOld, { n: G1.nat.length, a: old.n, age: old.age }) : fill(T.natN, { n: G1.nat.length })]); }
  if (G1.wed.length) R.push([K.wed, listN(G1.wed.map(function (w) { return fill(T.wedL, { a: w[0], b: w[1] }); }), 3)]);
  if (G1.born.length) R.push([K.born, listN(G1.born, 6), 'born']);
  G1.fuse.forEach(function (ns) { R.push([K.fuse, ns.length > 1 ? fill(T.fuse, { a: ns[0], b: ns.slice(1).join(', ') }) : fill(T.fuseOne, { a: ns[0] })]); });
  G1.move.forEach(function (h) { if (h) R.push([K.move, fill(T.move, { h: h })]); });
  if (G1.back.length) R.push([K.back, fill(T.back, { a: G1.back.join(', ') })]);
  if (G1.legend.length) R.push([K.legend, listN(G1.legend.map(function (l) { return l.n + (l.at ? ' (' + l.at + ')' : ''); }), 4), 'leg']);
  if (G1.heir.length) R.push([K.heir, listN(G1.heir.map(function (h) { return fill(T.heirOf, { a: h.a, g: h.g }); }), 3)]);
  return R.filter(function (r) { return r[1]; });
}
function lineOf(G1, seed) {
  var L = T.line, sd = h2(seed, G1.g, 77) * 1000, rs = G1.reigns, fell = rs.filter(function (r) { return r.end && r.end.k === 'battle'; })[0], nx = fell ? rs[rs.indexOf(fell) + 1] : null;
  var hand = rs.filter(function (r) { return r.end && r.end.k === 'hand'; })[0], old = rs.filter(function (r) { return r.end && r.end.k === 'nat' && r.end.age >= 68; })[0];
  var lost = G1.lost.length, born = G1.born.length, quiet = !lost && !born && !G1.wed.length && !G1.fuse.length && !G1.legend.length && !(G1.scn && G1.scn.n);
  if (!done(G1) && quiet && !G1.peace) return pick(L.fresh, sd);
  if (G1.lapse.length) return pick(L.lapse, sd);
  if (fell && nx) return fill(pick(L.headFell, sd), { a: fell.n, at: fell.end.at || '싸움터', b: nx.n });
  if (lost >= 4) return fill(pick(L.manyLost, sd), { n: lost });
  if (hand) return fill(pick(L.hand, sd), { a: hand.n, b: hand.end.b || '' });
  if (old) return fill(pick(L.long, sd), { a: old.n, age: old.end.age });
  if (G1.fuse.length) return pick(L.fuse, sd);
  if (born >= 2) return fill(pick(L.kids, sd), { n: born });
  if (G1.wave && G1.wave.w >= 10) return fill(pick(L.wave, sd), { ww: WW(G1.wave.w), yw: YW(G1.wave.p) });
  if (G1.legend.length) return fill(pick(L.legend, sd), { n: G1.legend.length });
  if (!done(G1)) return pick(L.cur, sd);
  if (!lost && G1.scn && G1.scn.all) return pick(L.noLoss, sd);
  return pick(L.plain, sd);
}
function sumOf(s, gens, lg, P) {
  var lost = 0, born = 0, win = 0, hb = 0, k;
  gens.forEach(function (g) { lost += g.lost.length; born += g.born.length; win += g.scn ? g.scn.n : 0; });
  for (k in P) if (P[k] && P[k].hb) hb++;
  born = Math.max(born, hb);
  (s.runs && Array.isArray(s.runs.hist) ? s.runs.hist : []).forEach(function (h) { if (h && +h.c > 0) win += Math.round(+h.c); });
  // 전설: 가방 + 입은 것
  var legs = {}, see = function (id, w) { var g = tryF(function () { return DS.gear(id); }, null); if (!g || !(g.grade >= 5)) return; var key = g.core || g.base || id; if (!legs[key]) legs[key] = { n: g.short || g.name, w: '' }; if (w) legs[key].w = w; };
  for (k in (s.gear || {})) if (s.gear[k] > 0) see(k, '');
  tryF(function () { DS.charList(s).forEach(function (c) { var w = tryF(function () { return DS.flagName(c.cls, s); }, ''); if (c.w) see(c.w, w); if (c.a) see(c.a, w); }); return 1; }, 0);
  var legList = Object.keys(legs).map(function (q) { return legs[q]; });
  // 가장 오래 산 사람
  var best = null, cand = function (n, a, live) { a = +a; if (!n || !(a >= 0 && a < 2000)) return; if (!best || a > best.age) best = { n: n, age: Math.floor(a), live: !!live }; };
  for (k in P) { var p = P[k]; if (!p) continue; if (p.st === 'live' || p.st === 'young') cand(given(s, p.id), ageNow(s, p), true); else cand(given(s, p.id), p.age != null ? p.age : p.d0 && p.d0.age, false); }
  (s.fallen || []).forEach(function (f) { if (f && f.age != null) cand(str(f.n, 16), f.age, false); });
  (s.mercs || []).forEach(function (m) { if (m && !(m.pid && P[m.pid])) cand(str(m.ttl || m.n, 16), ageNow(s, m), true); });
  var sb = DS.standBest ? tryF(function () { return DS.standBest(s); }, null) : null;
  var cells = [[T.sumWin, win, T.unitT], [T.sumKill, Math.round(num(s.kills, 0)), ''],
    [T.sumLost, lost, T.unitP], [T.sumBorn, born, T.unitP], [T.sumLeg, legList.length, T.unitN], [T.sumFuse, Math.round(num(s.fuN2, 0)), T.unitW],
    [T.sumPit, Math.round(num(s.pitBest, 0)), T.unitF], [T.sumWave, sb ? Math.round(num(sb.w, 0)) : 0, T.unitW]].filter(function (c) { return c[1] > 0; });
  var anyDead = gens.some(function (g) { return g.lost.length || g.nat.length; });
  return { cells: cells, oldest: best && (anyDead || best.age >= 40) ? best : null, legends: legList };
}
function nowOf(s, RS) {
  var h = heroCh(s); if (!h) return null;
  var r = RS[RS.length - 1];
  if (h.vac || !h.pid) return { wait: 1, n: r ? r.n : '' };
  var p = P_(s)[h.pid] || {}, sp = p.sp && P_(s)[p.sp] ? given(s, p.sp) : '';
  var kids = 0, Pp = P_(s); for (var k in Pp) { var c = Pp[k]; if (c && c.pa instanceof Array && c.pa.indexOf(h.pid) >= 0 && (c.st === 'live' || c.st === 'young')) kids++; }
  return { n: tryF(function () { return DS.heroCall(s); }, '') || (r && r.n) || '', age: ageNow(s, h), since: r && r.pid === h.pid ? r.y0 : null, sp: sp, kids: kids, house: tryF(function () { return DS.houseName(s); }, ''), face: face(s, h.pid) };
}

// ── 화면 (브라우저에서만) ──
var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
var SEEN = {};      // 이 대의 짧은 연출을 보았다 (이 판 동안만)
setTimeout(function () { try { css(); } catch (x) {} }, 0);      // 부대 탭 단추의 폭도 이 모양을 쓴다      // 이 판 동안만 (저장하지 않는다)
function sv() { return G.save; }
function calm() { return !!(U.calm && U.calm()); }
function cineOff() { return !!(DS.cineMode && DS.cineMode() === 'off'); }
function fmt(n) { return U.fmtN ? U.fmtN(n) : String(n); }
function portrait(f, sz) {
  if (!f) return '';
  var s = sv(), spr = '', px = sz === 'l' ? 3 : 2;
  try {
    if (f.live === 'c' && s.chars[f.ref]) spr = U.charSpr(s.chars[f.ref], px);
    else if (f.live === 'm') { var m = mercOf(s, f.ref); if (m && U.mercSpr) spr = U.mercSpr(m, px); }
    if (!spr && f.cls && DS.lookName && DS.dressName) spr = U.sprTag(DS.dressName(DS.lookName(f.cls, DS.tierOfL(f.L || 1)), { x: f.sx || '', v: f.v || 0 }), '', px);
    if (!spr && U.goneSpr) spr = U.goneSpr({ type: f.type, g: f.g || 1, v: f.v || 0, L: f.L || 1, cls: f.fb || '' }, px);
  } catch (x) { spr = ''; }
  return DS.gfr ? DS.gfr(f.g || 0, spr, { lord: !!f.lord, dead: !!f.dead, cls: sz || 'm', who: f.live === 'c' ? 'c' + f.ref : f.live === 'm' ? 'm' + f.ref : f.pid ? 'p' + f.pid : f.mid ? 'm' + f.mid : '', wi: f.wi ? (f.wa ? 2 : 1) : 0 }) : spr;
}
function crest(s, size) { return tryF(function () { return DS.lgCrest ? DS.lgCrest(s, size) : ''; }, '') || tryF(function () { var h = heroCh(s); return h && DS.houseCrestOf ? DS.houseCrestOf(s, h, size) : ''; }, ''); }
function endText(r) {
  var E = T.end, e = r.end || {}, a = e.age;
  switch (e.k) {
    case 'battle': return fill(a != null ? E.battle : E.battleNoAge, { at: e.at || '싸움터', age: a }) + (r.lapse ? '. ' + E.lapse : '');
    case 'nat': return fill(a != null ? E.nat : E.natNoAge, { age: a });
    case 'hand': return fill(a != null ? E.handAge : E.hand, { b: e.b || '', age: a });
    case 'fused': return E.fused;
    case 'live': return fill(a != null ? E.live : E.liveNoAge, { age: a }) + (r.back ? '. ' + E.back : '');
    case 'wait': return E.wait;
  }
  return E.gone;
}
function spanText(r) { return r.cur && r.y0 === r.y1 ? fill(T.yrFrom, { a: r.y0 }) : r.y0 === r.y1 ? fill(T.yr, { y: r.y0 }) : fill(T.yrs, { a: r.y0, b: r.y1 }); }
function reignHtml(r, big) {
  var bits = [spanText(r)];
  if (r.years >= 1) bits.push(fill(T.reignY, { n: r.years })); else if (r.cur) bits.push(T.reignNew);
  if (r.age0 != null && r.i0 >= 0) bits.unshift(fill(T.ageAt, { a: r.age0 }));
  var fam = [];
  if (r.spouse.length) fam.push('<span><i>' + esc(T.spouse) + '</i>' + esc(r.spouse.join(', ')) + '</span>');
  if (r.kids.length) fam.push('<span><i>' + esc(T.kids) + '</i>' + esc(listN(r.kids, 5)) + '</span>');
  return '<div class="sg-lord' + (big ? ' big' : '') + (r.cur ? ' cur' : '') + '"><span class="sg-pf">' + portrait(r.face, big ? 'l' : 'm') + '</span><div class="sg-lt">' +
    '<b class="sg-ln">' + esc(r.n || '') + (r.sub ? ' <small>' + esc(r.sub) + '</small>' : '') + '</b>' +
    '<span class="sg-ly">' + esc(bits.join(', ')) + '</span><span class="sg-le e-' + esc((r.end || {}).k || '') + '">' + esc(endText(r)) + '</span>' +
    (fam.length ? '<span class="sg-lf">' + fam.join('') + '</span>' : '') + '</div></div>';
}
function genHead(G1) { return '<header class="sg-gh"><b>' + esc(fill(T.gen, { g: G1.g })) + '</b>' + (G1.cur ? '<i class="sg-now">' + esc(T.now) + '</i>' : '') + '<span>' + esc(G1.y0 === G1.y1 ? fill(T.yr, { y: G1.y0 }) : fill(T.yrs, { a: G1.y0, b: G1.y1 })) + '</span>' + (DS.filmBtn ? DS.filmBtn(G1.g) : '') + '</header>'; }      // 2.16.0: 끝난 대의 연대기 영상 단추 (film.js)
function peaceText(G1) {
  var p = G1.peace; if (!p || !(p.y > 0)) return '';
  var t = p.sw != null && p.sw > 0 ? fill(T.peaceStand, { ww: WW(p.sw), yw: YW(p.y) }) : fill(T.peace, { yw: YW(p.y) });
  if (p.left > 0) t += ' ' + fill(T.peaceLeft, { n: p.left });
  if (p.call) t += ' ' + fill(p.ok ? T.callOk : T.callNo, { a: p.call });
  return t;
}
function genHtml(G1, i) {
  var h = '<section class="sg-gen' + (G1.cur ? ' cur' : '') + '" data-sgg="' + G1.g + '" style="--i:' + (i || 0) + '">' + genHead(G1);
  var pt = peaceText(G1); if (pt) h += '<p class="sg-peace">' + esc(pt) + '</p>';
  if (G1.reigns.length) h += G1.reigns.map(function (r, k) { return reignHtml(r, k === 0); }).join('');
  else if (G1.carryR) h += '<div class="sg-carry"><span class="sg-pf">' + portrait(G1.carryR.face, 's') + '</span><p>' + esc(fill(G1.cur && !done(G1) ? T.carryNow : T.carry, { a: G1.carry })) + '</p></div>';
  if (G1.rows.length) h += '<dl class="sg-rows">' + G1.rows.map(function (r) { return '<div class="' + (r[2] ? 'r-' + r[2] : '') + '"><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  h += '<p class="sg-line"><i>' + esc(T.lineH) + '</i><q>' + esc(G1.line) + '</q></p>';
  return h + '</section>';
}
function headHtml(D, s, eye) {
  var H = D.head;
  return '<header class="sg-head"><p class="sg-eye">' + esc(eye || T.eyebrow) + '</p><div class="sg-seal">' + crest(s, 56) + '</div><h2>' + esc(T.title) + '</h2>' +
    '<p class="sg-house">' + esc(H.house) + '</p>' + (H.ally ? '<p class="sg-ally">' + esc(H.ally) + (H.rank ? ', ' + esc(H.rank) : '') + '</p>' : '') +
    '<p class="sg-when"><b class="num">' + H.gen + '</b>' + esc(fill(T.gen, { g: '' }).trim()) + '<i></i>' + esc(fill(T.yr, { y: fmt(H.year) })) + '</p></header>';
}
function nowHtml(D, tight) {
  var n = D.now; if (!n) return '';
  if (n.wait) return '<div class="sg-nowc"><h5>' + esc(T.nowH) + '</h5><p class="sg-dim">' + esc(T.nowNone) + '</p></div>';
  var bits = [n.age != null ? fill(T.nowAge, { age: n.age }) : '', n.since ? fill(T.nowSince, { y: n.since }) : '', n.sp ? fill(T.nowSp, { a: n.sp }) : '', n.kids ? fill(T.nowKids, { n: n.kids }) : ''].filter(Boolean);
  return '<div class="sg-nowc' + (tight ? ' tight' : '') + '"><h5>' + esc(T.nowH) + '</h5><div class="sg-lord' + (tight ? '' : ' big') + ' cur"><span class="sg-pf">' + portrait(n.face, tight ? 'm' : 'l') + '</span><div class="sg-lt"><b class="sg-ln">' + esc(n.n) + '</b>' +
    (n.house ? '<span class="sg-ly">' + esc(n.house) + '</span>' : '') + (bits.length ? '<span class="sg-le e-live">' + esc(bits.join(', ')) + '</span>' : '') + '</div></div></div>';
}
function sumHtml(D, tight) {
  var S = D.sum, h = '';
  if (S.cells.length) h += '<div class="sg-cells">' + S.cells.map(function (c) { return '<span><b class="num">' + fmt(c[1]) + '<small>' + esc(c[2]) + '</small></b><i>' + esc(c[0]) + '</i></span>'; }).join('') + '</div>';
  if (S.oldest) h += '<p class="sg-old"><i>' + esc(T.oldest) + '</i>' + esc(fill(S.oldest.live ? T.oldestLive : T.oldestV, { a: S.oldest.n, age: S.oldest.age })) + '</p>';
  if (S.legends.length && !tight) h += '<p class="sg-old"><i>' + esc(T.legendsH) + '</i>' + esc(listN(S.legends.map(function (l) { return l.n + (l.w ? ' (' + fill(T.legendWho, { w: l.w }) + ')' : ''); }), 4)) + '</p>';
  if (!h) h = '<p class="sg-dim">' + esc(T.start) + '</p>';
  return '<div class="sg-sum"><h4>' + esc(T.sumH) + '</h4>' + h + '</div>';
}
function compactHtml(D, s) {
  var H = D.head, list = D.gens.slice(-6), cut = D.gens.length - list.length;
  var h = '<header class="sg-head tight"><div class="sg-seal">' + crest(s, 40) + '</div><div><h2>' + esc(T.title) + '</h2><p class="sg-house">' + esc(H.house) + '</p><p class="sg-ally">' + esc(H.ally) + '</p><p class="sg-when"><b class="num">' + H.gen + '</b>' + esc(fill(T.gen, { g: '' }).trim()) + '<i></i>' + esc(fill(T.yr, { y: fmt(H.year) })) + '</p></div></header>';
  if (cut > 0) h += '<p class="sg-dim sg-cut">' + esc(fill(T.more, { n: cut })) + '</p>';
  h += '<ol class="sg-tl">' + list.map(function (G1) {
    var r = G1.reigns[0] || G1.carryR, nmx = r ? r.n : '', tags = [];
    var TG = T.tag;
    if (G1.scn && G1.scn.n) tags.push(fill(TG.scn, { n: G1.scn.n }));
    if (G1.wave) tags.push(fill(TG.wave, { n: G1.wave.w }));
    if (G1.lost.length) tags.push(fill(TG.lost, { n: G1.lost.length }));
    if (G1.born.length) tags.push(fill(TG.born, { n: G1.born.length }));
    if (G1.legend.length) tags.push(fill(TG.leg, { n: G1.legend.length }));
    return '<li class="' + (G1.cur ? 'cur' : '') + '"><span class="sg-pf">' + (r ? portrait(r.face, 's') : '') + '</span><div><b><i class="num">' + esc(fill(T.genS, { g: G1.g })) + '</i> ' + esc(nmx || '') + (G1.reigns.length > 1 ? ' <small>' + esc(fill(T.moreN, { n: G1.reigns.length - 1 })) + '</small>' : '') + '</b>' +
      '<small>' + esc(G1.y0 === G1.y1 ? fill(T.yr, { y: G1.y0 }) : fill(T.yrs, { a: G1.y0, b: G1.y1 })) + (r ? ', ' + esc(endText(r)) : '') + '</small>' +
      (tags.length ? '<em>' + tags.map(esc).join('<s></s>') + '</em>' : '') + '<q>' + esc(G1.line) + '</q></div></li>';
  }).join('') + '</ol>';
  return h + sumHtml(D, true) + (D.gens.length <= 4 && D.gens.length > 1 ? nowHtml(D, true) : '');
}
function pageHtml(D, s, mode, g) {
  if (mode === 'compact') return compactHtml(D, s);
  if (mode === 'cine') { var G1 = D.gens.filter(function (x) { return x.g === g; })[0] || D.gens[D.gens.length - 1]; return headHtml(D, s, fill(T.cineEye, { g: G1.g })) + genHtml(G1, 0) + nowHtml(D); }
  return headHtml(D, s) + D.gens.map(function (G1, i) { return genHtml(G1, i); }).join('') + sumHtml(D) + (D.gens.length > 1 ? nowHtml(D) : '');
}
DS.sagaHtml = function (s, mode, g) { var D = DS.sagaData(s); return D ? pageHtml(D, s, mode || 'full', g) : ''; };      // 시험용: 그 판의 글 (모드 'full' · 'compact' · 'cine')
// opt: { cine: 끝나는 대 번호, done: 닫힌 뒤 (연출이면 원래 흐름을 잇는다) }
DS.sagaOpen = function (opt) {
  opt = opt || {}; var s = sv(); if (!s) { if (opt.done) opt.done(); return null; }
  css();
  var D = DS.sagaData(s); if (!D) { if (opt.done) opt.done(); return null; }
  var mode = opt.cine ? 'cine' : opt.mode === 'compact' ? 'compact' : 'full';
  var o = U.overlay('<div class="saga' + (calm() ? ' calm' : '') + '"><i class="sg-rod t" aria-hidden="true"></i><div class="sg-paper"></div><i class="sg-rod b" aria-hidden="true"></i><div class="sg-foot"></div></div>', 'modal sagaov');
  o.classList.add('nodismiss');
  var paper = o.querySelector('.sg-paper'), foot = o.querySelector('.sg-foot');
  function draw() {
    o.classList.toggle('sg-compact', mode === 'compact'); o.classList.toggle('sg-cine', mode === 'cine');
    paper.innerHTML = '<div class="sg-in">' + pageHtml(D, s, mode, opt.cine) + '</div>'; U.hydrate(paper); paper.scrollTop = 0;
    foot.innerHTML = mode === 'cine' ? '<button class="btn" data-sgm="full">' + esc(T.all) + '</button><button class="btn gold" data-close>' + esc(T.go) + '</button>'
      : '<button class="btn" data-sgm="' + (mode === 'compact' ? 'full' : 'compact') + '">' + esc(mode === 'compact' ? T.full : T.compact) + '</button><button class="btn gold" data-close>' + esc(opt.done && opt.cine ? T.go : T.close) + '</button>';
  }
  draw();
  o.addEventListener('click', function (e) { var b = e.target.closest('[data-sgm]'); if (!b) return; U.A('tap'); mode = b.dataset.sgm; draw(); });
  o.onclose = function () { if (opt.done) { var f = opt.done; opt.done = null; f(); } };
  return o;
};
// 부대 탭 단추 줄 (ui.js tabParty 의 plinks)
DS.sagaLink = function (s) { s = s || sv(); if (!s || !s.lin) return ''; return '<button class="plk sagalk" data-saga="open"><b>' + esc(T.link) + '</b><small>' + esc(fill(T.linkSub, { g: (s.eg && s.eg.gen) || 1 })) + '</small></button>'; };
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-saga]'); if (!b) return;
  if (b.dataset.saga === 'open') { U.A('tap'); DS.sagaOpen(); }
});
// 「다음 세대의 장」: 원래 확인 창 앞에 이 대의 가문사를 짧게 한 번 (닫으면 원래 흐름 그대로) · 확인 창 안에 「가문사」 단추
var os0 = DS.egOpenStart;
if (os0) DS.egOpenStart = function (parent) {
  var S = sv(), args = arguments, self = this;
  function go() { var o = os0.apply(self, args); try { addBtn(o); } catch (x) {} return o; }
  var can = S && DS.egCanStart ? DS.egCanStart(S) : { ok: false }, g = S && S.eg ? S.eg.gen || 1 : 1, key = (S && S.eg ? S.eg.seed : 0) + ':' + g;
  if (!can.ok || cineOff() || SEEN[key]) return go();
  SEEN[key] = 1;
  return DS.sagaOpen({ cine: g, done: function () { go(); } }) || go();
};
function addBtn(o) {
  if (!o || !o.querySelector) return;
  var no = o.querySelector('.egconf [data-close]'); if (!no || o.querySelector('[data-saga]')) return;
  no.insertAdjacentHTML('beforebegin', '<button class="btn wide sgconf" data-saga="open">' + esc(T.confirm) + '</button>');
}
// ── 모양 (한 번만 붙인다) ──
function css() {
  if (document.getElementById('sagaCss')) return;
  var st = document.createElement('style'); st.id = 'sagaCss'; st.textContent = CSS; document.head.appendChild(st);
}
var X = 'html body #app#app .ov.sagaov';
var CSS = [
  X + ' { align-items: center; justify-content: center; padding: 10px var(--gut-r) 10px var(--gut-l); background: rgba(6, 4, 12, .82); }',
  X + ' > .sheet { background: none; border: 0; box-shadow: none; border-radius: 0; max-width: 440px; width: 100%; max-height: 100%; height: 100%; overflow: visible; }',
  X + ' .saga { --pp: #efe3c2; --pp2: #e2d0a4; --ink-s: #2b2116; --ink-m: #5a4630; --ink-d: #85704f; --seal: #a8322b; --gild: #9a7428; height: 100%; display: flex; flex-direction: column; min-height: 0; }',
  X + ' .sg-rod { display: block; height: 14px; margin: 0 -6px; flex: none; border-radius: 7px; background: linear-gradient(180deg, #7a4b25 0%, #b5773d 35%, #6a3d1c 70%, #3d220f 100%); box-shadow: 0 3px 6px rgba(0, 0, 0, .5); position: relative; z-index: 2; }',
  X + ' .sg-rod::before, ' + X + ' .sg-rod::after { content: ""; position: absolute; top: -3px; width: 12px; height: 20px; border-radius: 4px; background: linear-gradient(180deg, #e0b552, #8a6420); }',
  X + ' .sg-rod::before { left: -4px; } ' + X + ' .sg-rod::after { right: -4px; }',
  X + ' .sg-paper { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; background: radial-gradient(120% 70% at 50% 0%, #f6ecd2 0%, var(--pp) 55%, var(--pp2) 100%); color: var(--ink-s); box-shadow: inset 0 0 0 1px #c9b483, inset 0 0 24px rgba(120, 84, 30, .25); -webkit-user-select: text; user-select: text; }',
  X + ' .sg-in { padding: 14px 16px 18px; display: grid; gap: 12px; }',
  X + ' .sg-foot { flex: none; display: grid; grid-template-columns: 1fr 1.4fr; gap: 8px; padding-top: 10px; }',
  X + ' .sg-head { text-align: center; display: grid; justify-items: center; gap: 2px; padding-bottom: 10px; border-bottom: 2px double var(--ink-d); }',
  X + ' .sg-eye { font-size: var(--fs-s); color: var(--seal); letter-spacing: 2px; }',
  X + ' .sg-seal { margin: 4px 0 2px; padding: 6px; border-radius: 50%; background: radial-gradient(circle, rgba(168, 50, 43, .14) 0 60%, transparent 62%); filter: drop-shadow(0 1px 0 rgba(255, 255, 255, .4)); }',
  X + ' .sg-head h2 { font-family: var(--f-14); font-size: var(--fs-x); line-height: 28px; color: var(--ink-s); letter-spacing: 6px; text-indent: 6px; }',
  X + ' .sg-house { font-size: var(--fs-l); color: var(--seal); } ' + X + ' .sg-ally { font-size: var(--fs-m); color: var(--ink-m); }',
  X + ' .sg-when { display: flex; align-items: center; gap: 6px; font-size: var(--fs-m); color: var(--ink-m); margin-top: 2px; } ' + X + ' .sg-when b { font-size: var(--fs-l); color: var(--ink-s); margin-right: -4px; } ' + X + ' .sg-when i { width: 4px; height: 4px; background: var(--ink-d); transform: rotate(45deg); }',
  X + ' .sg-gen { display: grid; gap: 8px; padding-bottom: 12px; border-bottom: 1px dashed var(--ink-d); animation: sgIn .5s ease-out both; animation-delay: calc(var(--i) * 70ms); }',
  X + ' .sg-gh { display: flex; align-items: baseline; gap: 8px; } ' + X + ' .sg-gh b { font-family: var(--f-14); font-size: var(--fs-l); color: #fff6dd; background: var(--seal); padding: 2px 8px 1px; border-radius: 2px; box-shadow: 1px 1px 0 #5e1612; }',
  X + ' .sg-gh span { margin-left: auto; font-size: var(--fs-s); color: var(--ink-m); } ' + X + ' .sg-now { font-style: normal; font-size: var(--fs-s); color: var(--seal); border: 1px solid var(--seal); padding: 0 4px; border-radius: 2px; }',
  X + ' .sg-peace, ' + X + ' .sg-carry p { font-size: var(--fs-m); color: var(--ink-m); line-height: 18px; } ' + X + ' .sg-carry { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 10px; align-items: center; }',
  X + ' .sg-lord { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 10px; align-items: center; } ' + X + ' .sg-lord.big { grid-template-columns: 76px minmax(0, 1fr); }',
  X + ' .sg-pf { display: grid; place-items: center; } ' + X + ' .sg-lt { display: grid; gap: 2px; min-width: 0; }',
  X + ' .sg-ln { font-size: var(--fs-l); line-height: 19px; color: var(--ink-s); } ' + X + ' .sg-ln small { font-size: var(--fs-m); color: var(--ink-m); }',
  X + ' .sg-ly { font-size: var(--fs-s); color: var(--ink-m); line-height: 14px; } ' + X + ' .sg-le { font-size: var(--fs-m); line-height: 17px; color: var(--ink-s); } ' + X + ' .sg-le.e-battle { color: var(--seal); } ' + X + ' .sg-le.e-live { color: #3f6b2a; }',
  X + ' .sg-lf { display: flex; flex-wrap: wrap; gap: 2px 10px; font-size: var(--fs-s); color: var(--ink-m); line-height: 14px; } ' + X + ' .sg-lf i { font-style: normal; color: var(--gild); margin-right: 4px; }',
  X + ' .sg-rows { display: grid; gap: 3px; margin: 0; } ' + X + ' .sg-rows > div { display: grid; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; align-items: baseline; }',
  X + ' .sg-rows dt { font-size: var(--fs-s); color: var(--gild); text-align: right; } ' + X + ' .sg-rows dd { margin: 0; font-size: var(--fs-m); line-height: 17px; color: var(--ink-s); overflow-wrap: anywhere; }',
  X + ' .sg-rows .r-lost dd { color: #7c2a22; } ' + X + ' .sg-rows .r-leg dd { color: #8a5a00; }',
  X + ' .sg-line { margin-top: 2px; padding: 8px 10px; background: rgba(154, 116, 40, .12); border-left: 3px solid var(--seal); display: grid; gap: 2px; } ' + X + ' .sg-line i { font-style: normal; font-size: var(--fs-s); color: var(--seal); } ' + X + ' .sg-line q { font-size: var(--fs-m); line-height: 18px; color: var(--ink-s); quotes: none; }',
  X + ' .sg-sum { display: grid; gap: 8px; } ' + X + ' .sg-sum h4, ' + X + ' .sg-nowc h5 { font-size: var(--fs-m); color: var(--seal); text-align: center; letter-spacing: 2px; }',
  X + ' .sg-cells { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; } ' + X + ' .sg-cells span { display: grid; justify-items: center; gap: 1px; padding: 6px 2px; border: 1px solid rgba(133, 112, 79, .55); border-radius: 3px; background: rgba(255, 255, 255, .25); }',
  X + ' .sg-cells b { font-size: var(--fs-l); color: var(--ink-s); } ' + X + ' .sg-cells b small { font-size: var(--fs-s); color: var(--ink-m); margin-left: 1px; } ' + X + ' .sg-cells i { font-style: normal; font-size: var(--fs-s); color: var(--ink-m); }',
  X + ' .sg-old { font-size: var(--fs-m); color: var(--ink-s); line-height: 17px; } ' + X + ' .sg-old i { font-style: normal; font-size: var(--fs-s); color: var(--gild); margin-right: 6px; }',
  X + ' .sg-nowc.tight { gap: 4px; padding-top: 6px; } ' + X + ' .sg-nowc.tight .sg-ln { font-size: var(--fs-m); } ' + X + ' .sg-nowc { display: grid; gap: 6px; padding-top: 10px; border-top: 2px double var(--ink-d); } ' + X + ' .sg-dim { font-size: var(--fs-m); color: var(--ink-m); text-align: center; }',
  X + '.sg-cine .sg-gen { border-bottom: 0; } ' + X + '.sg-cine .sg-head { animation: sgIn .6s ease-out both; } ' + X + '.sg-cine .sg-gen > * { animation: sgIn .55s ease-out both; } ',
  [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return X + '.sg-cine .sg-gen > *:nth-child(' + n + ') { animation-delay: ' + (300 + n * 260) + 'ms; }'; }).join(' '),
  X + '.sg-compact .sg-in { padding: 10px 12px 12px; gap: 8px; } ' + X + ' .sg-head.tight { display: grid; grid-template-columns: auto minmax(0, 1fr); text-align: left; justify-items: start; gap: 10px; align-items: center; padding-bottom: 6px; }',
  X + ' .sg-head.tight h2 { font-size: var(--fs-l); line-height: 18px; letter-spacing: 3px; text-indent: 0; } ' + X + ' .sg-head.tight .sg-house { font-size: var(--fs-m); } ' + X + ' .sg-head.tight .sg-seal { margin: 0; padding: 2px; }',
  X + ' .sg-tl { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; } ' + X + ' .sg-tl li { display: grid; grid-template-columns: 34px minmax(0, 1fr); gap: 8px; padding: 6px 0; border-bottom: 1px dashed rgba(133, 112, 79, .7); }',
  X + ' .sg-tl li > div { display: grid; gap: 1px; min-width: 0; } ' + X + ' .sg-tl b { font-size: var(--fs-m); color: var(--ink-s); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } ' + X + ' .sg-tl b i { font-style: normal; color: var(--seal); } ' + X + ' .sg-tl b small { color: var(--ink-m); font-size: var(--fs-s); }',
  X + ' .sg-tl small { font-size: var(--fs-s); color: var(--ink-m); line-height: 13px; } ' + X + ' .sg-tl em { font-style: normal; font-size: var(--fs-s); color: var(--gild); line-height: 13px; } ' + X + ' .sg-tl em s { display: inline-block; width: 3px; height: 3px; margin: 0 5px 2px; background: var(--ink-d); text-decoration: none; }',
  X + ' .sg-tl q { quotes: none; font-size: var(--fs-s); color: var(--ink-s); line-height: 13px; } ' + X + ' .sg-tl li.cur b i { background: var(--seal); color: #fff6dd; padding: 0 3px; }',
  X + '.sg-compact .sg-cells { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; } ' + X + '.sg-compact .sg-cells span { padding: 3px 1px; } ' + X + '.sg-compact .sg-cells b { font-size: var(--fs-m); } ' + X + '.sg-compact .sg-sum { gap: 5px; } ' + X + ' .sg-cut { text-align: left; font-size: var(--fs-s); }',
  X + ' .saga.calm *, ' + X + ' .saga.calm { animation: none !important; }',
  '@keyframes sgIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }',
  'html body #app#app .plinks:has(> .sagalk) { display: flex; } html body #app#app .plinks:has(> .sagalk) > .plk { flex: 1 1 0; min-width: 0; } html body #app#app .plinks > .plk.sagalk { flex: 0 0 56px; } html body #app#app .plk.sagalk b { color: #f3d58a; }',
  'html body #app#app .egconf .sgconf { margin-top: 6px; }'
].join('\n');
})();
