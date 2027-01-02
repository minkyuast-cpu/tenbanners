












var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var H = DS.HALL = { cost: 1000, reGap: 0, pt0: 1000, K: 32, KD: 16, liveK: 3, firstWin: 300, listN: 30, tiers: [{ n: '돌패', at: 0, c: '#9a96a6' }, { n: '쇠패', at: 1050, c: '#b8c4d6', gold: 2000 }, { n: '은패', at: 1150, c: '#e6ecf5', tk: 1 }, { n: '금패', at: 1300, c: '#f6cf57', tk: 1 }, { n: '별패', at: 1450, c: '#c9a0ff', tk: 2 }], range: 0.8, up: 50, weakWin: 3, gap: 400, defCap: 40, dayIn: 4, keepSeen: 400, daily: Infinity, friends: 20, keepR: 10, keepLog: 40, scanN: 200, readGap: 120000, wGap: 15000, stale: 6 * 3600e3, rAge: 14 * 864e5 };
var T = DS.HALL_TXT = {
  title: '전설의 전당', keeper: '전당지기', rowSub: '누구와나 챔프끼리 겨루기',
  tabs: { foe: '상대', rank: '순위', fr: '친구', news: '소식' }, noFoe: '아직 다른 챔프가 없다. 누가 전당에 챔프를 올리면 여기에 뜬다.', foeHint: '전투력이 가까운 차례다. 몇 번이든 도전할 수 있다.', rankHint: '공식 결투로 점수를 주고받는다. 점수가 높을수록 위에 선다.', me: '나',
  pt: function (n) { return n.toLocaleString() + '점'; }, next: function (nm, n) { return nm + '까지 ' + n + '점'; }, top: '가장 높은 패다', stake: function (w, l) { return '이기면 +' + w + '점, 지면 -' + l + '점'; },
  firstWin: function (g) { return '오늘의 첫 승리. 골드 +' + g.toLocaleString(); }, tierUp: function (nm) { return nm + '에 올랐다'; }, tierGift: function (g, t) { return (g ? '골드 +' + g.toLocaleString() : '') + (g && t ? ', ' : '') + (t ? '모집권 ' + t + '장' : ''); },
  none: '아직 전당에 올린 사람이 없다.', noneSub: '맹주나 가주 한 사람을 지금 모습 그대로 올린다. 다른 사람들이 그 챔프와 겨룬다.',
  induct: '전당에 올리기', reinduct: '다시 올리기', pickT: '전당에 올릴 사람', pickHint: '지금 모습 그대로 굳어서 올라간다. 칸은 하나다. 언제든 다시 올릴 수 있다.',
  cost: function (n) { return n.toLocaleString() + '골드 내고 올리기'; }, poor: '골드가 모자란다.', wait: function (d) { return d + '일 뒤에 다시 올릴 수 있다.'; },
  ask: function (nm, n) { return DS.josa(nm, '을를') + ' 전당에 올릴까? 값은 ' + n.toLocaleString() + '골드다. 올린 모습은 바뀌지 않는다.'; },
  myCode: '내 친구 코드', copy: '복사', copied: '친구 코드를 복사했다.', copyNo: '복사하지 못했다. 코드를 길게 눌러 복사한다.',
  add: '친구 찾기', addPh: '친구 코드 6글자', addGo: '찾기', addBad: '친구 코드는 영어와 숫자 6글자다.', addMe: '내 코드다.', addNo: '그 코드의 전당을 찾지 못했다. 친구가 챔프를 올리고 게임을 켜 두었는지 물어본다.',
  addFull: '친구는 20명까지다.', addHas: '이미 친구다.', added: function (n) { return n + '의 전당을 친구로 등록했다.'; },
  friends: '친구의 전당', noFriends: '아직 친구가 없다. 친구 코드를 주고받는다.', gone: '오래 접속하지 않았다', noChamp: '아직 챔프를 올리지 않았다',
  fight: '도전', practice: '연습', official: '공식', today: function (n) { return n ? '오늘 ' + n + '번 겨뤘다' : '오늘 처음이다'; }, del: '지우기', delAgain: '한 번 더 누르면 지운다',
  news: '소식', noNews: '아직 소식이 없다.', rev: '복수전',
  off: '전당은 온라인에 로그인해야 열린다. 챔프는 지금도 올릴 수 있다.', load: '전당을 불러오는 중', err: '전당을 불러오지 못했다.', stale: '새로 불러오지 못했다. 조금 전 모습이다.', retry: '다시 불러오기', quitLose: '결투 도중에 나가서 진 것으로 적혔다.', shut: '전당 문이 아직 닫혀 있다 (저장소 준비 중).',
  needChamp: '먼저 내 챔프를 전당에 올린다.', limit: '이 상대와는 오늘 공식 결투를 다 했다. 연습 결투는 할 수 있다.',
  def: '방어', rec: '도전', wl: function (w, l) { return w + '승 ' + l + '패'; },
  rangeNo: '상대가 나보다 많이 약해서 연습 결투가 된다. 기록에 남지 않는다.', rangeOk: '공식 결투다. 기록에 남고 점수를 주고받는다. 도중에 나가면 진다.',
  letter: '도전장', go: '겨룬다', back: '그만두기',
  away: '자리를 비운 사이', awayHeld: '지켰다', awayLost: '졌다', ok: '확인',
  resWin: '승리', resLose: '패배', resOff: function (w, l, d, pt) { return '공식 결투 · ' + (d >= 0 ? '+' : '') + d + '점 (' + (+pt || 0).toLocaleString() + '점) · 도전 ' + w + '승 ' + l + '패'; }, resPr: '연습 결투 · 기록에 남지 않는다', resBack: '전당으로',
  cineTag: '전설의 전당', cineDone: '이름이 돌에 새겨졌다',
  say: {
    induct: ['이름이 돌에 박혔습니다! 이제 지면 친구들이 압니다!', '전당 등록 완료입니다! 동상 닦는 건 제 몫입니다!', '전당에 올랐습니다! 지금 모습 그대로 영원히 남습니다!'],
    letter: ['도전장 접수했습니다! 상대는 자고 있어도 기록이 대신 싸웁니다!', '도전장 날아갑니다! 물러설 곳은 없습니다!', '봐주기 없습니다! 전당의 명예가 걸렸습니다!'],
    away: ['자리를 비운 사이 손님이 왔습니다! 결과 보고드립니다!', '전당에 도전장이 꽂혀 있었습니다! 보고드립니다!']
  }
};
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function G() { return DS.G; }
function sv() { return DS.G && DS.G.save; }
function U() { return DS.ui; }
function A(n) { try { U().A(n); } catch (x) {} }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"']/g, '').trim()).slice(0, n).join(''); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function int(v, lo, hi, d) { v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : d; }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..'; }
function kstDay(ms) { return Math.floor(((ms == null ? Date.now() : ms) + 32400000) / 86400000); }
function persist() { try { if (U() && U().persist) U().persist(); } catch (x) {} }
function shownOK(n) { n = String(n || ''); if (!/^[가-힣ㄱ-ㅎㅏ-ㅣA-Za-z0-9 ·.,!?~()\-]{1,16}$/.test(n.replace(/^大 /, ''))) return false; var low = n.toLowerCase(); try { return !(DS.NAME_BAN || []).some(function (w) { return low.indexOf(String(w).toLowerCase()) >= 0; }); } catch (x) { return true; } }      // 남이 적은 글(챔프 이름 · 가문 · 자리)을 보여도 되나
DS.shownOK = shownOK;      // 전설의 성소도 같은 잣대로 남의 이름을 거른다
function allyOK(n) { try { return !!(n && (DS.allyOK ? DS.allyOK(n) : DS.nameOK(n))); } catch (x) { return false; } }
function nameOK(n) { try { return !!(n && DS.nameOK && DS.nameOK(n)); } catch (x) { return false; } }
function josa(n, j) { try { return U().josa(n, j); } catch (x) { return n + j; } }


function validPowerParts(pc) {
  return Array.isArray(pc) && pc.length === 5 && pc.slice(0, 3).every(function (v) { return typeof v === 'number' && isFinite(v) && v >= 0; }) &&
    pc[0] <= 100 && pc[1] <= 2 && pc[2] <= 1 && (pc[3] === '' || pc[3] === 'survivor' || pc[3] === 'brave') &&
    (pc[4] === '' || (typeof pc[4] === 'string' && own(DS.MERCS, pc[4])));
}
function box(s, make) {
  var b = s && s.hall;
  if (!b || typeof b !== 'object' || Array.isArray(b)) { if (!make || !s) return null; b = s.hall = { v: 1 }; }
  if (b.c && typeof b.c !== 'object') b.c = null;
  if (b.c && own(b.c, 'pc') && !validPowerParts(b.c.pc)) delete b.c.pc;
  ['w', 'l', 'dw', 'dl', 'at', 'ra'].forEach(function (k) { b[k] = Math.max(0, +b[k] || 0); });
  b.pt = b.pt == null ? H.pt0 : Math.max(0, Math.min(9999, Math.round(+b.pt || 0))); b.tr = Math.max(0, Math.min(H.tiers.length - 1, b.tr | 0)); b.fw = b.fw | 0;      // 5.2.0: 전당 점수 · 선물을 받은 가장 높은 패 · 첫 승리 골드를 받은 날
  if (!Array.isArray(b.fr)) b.fr = []; if (!Array.isArray(b.lg)) b.lg = []; if (!Array.isArray(b.r)) b.r = [];
  if (!b.dy || typeof b.dy !== 'object' || Array.isArray(b.dy)) b.dy = {};
  if (!b.sn || typeof b.sn !== 'object' || Array.isArray(b.sn)) { b.sn = {}; var sf0 = 0; b.lg.forEach(function (g) { if (g && g.d && typeof g.k === 'string') { b.sn[g.k] = +g.at || 0; sf0 = Math.max(sf0, (+g.at || 0) - 1); } }); if (!sf0 && b.lg.length >= H.keepLog) sf0 = +b.lg[b.lg.length - 1].at || 0; if (b.sf == null && b.c) b.sf = sf0; }      // 5.2.0: 이미 센 방어 결과 (소식 줄이 밀려나도 두 번 세지 않는다)
  b.sf = Math.max(0, Math.min(Date.now(), +b.sf || 0)); if (!Array.isArray(b.dd) || b.dd.length !== 3) b.dd = [0, 0, 0]; if (!b.pa || typeof b.pa !== 'object' || Array.isArray(b.pa) || !b.pa.n || typeof b.pa.n !== 'object') b.pa = { d: 0, n: {} };      // pa: 오늘(읽은 날) 한 사람에게서 받아 준 결과 수      // sf: 이보다 옛 결과는 보지 않는다 · dd: [날, 오늘 방어로 오른 점수, 내린 점수]
  if (b.pd && (typeof b.pd !== 'object' || !okId(b.pd.id))) delete b.pd;      // pd: 시작하고 아직 끝나지 않은 공식 결투
  b.fr = b.fr.filter(function (f) { return f && okId(f.id); }).slice(0, H.friends);
  return b;
}
DS.hallBox = box;


function heroOf(s) { return s && s.chars ? s.chars[s.hero] || null : null; }
function mercOf(s, id) { for (var i = 0; i < (s.mercs || []).length; i++) if (s.mercs[i] && s.mercs[i].id === id) return s.mercs[i]; return null; }
function allyOf(s) { try { return clean((DS.playerName && DS.playerName(s)) || (DS.allyName ? DS.allyName(s) : ''), 16); } catch (x) { return ''; } }      // 7.0.0: 처음에 직접 적은 이름 (현황과 같은 이름)
function plOf(id) { return ((DS.Online && DS.Online.players) || []).filter(function (r) { return r.id === id; })[0] || null; }      // 현황의 그 사람 줄
function famOf(row) { if (!row) return ''; var p = row.id && plOf(row.id), n = p ? clean(p.name, 12) : ''; return n && shownOK(n) ? n : row.house || row.name || ''; }      // 7.0.0: 그 사람이 처음에 적은 이름 (현황에 있으면 그것 · 없으면 전당 문서의 것)

function whoOf(own1, nm) { own1 = String(own1 || '').replace(/ 가문$/, ''); return own1 && own1 !== nm ? own1 + '의 ' + nm : nm; }
DS.hallWho = whoOf;
DS.hallFam = famOf;
function houseOf(s) { try { return String(DS.houseName ? DS.houseName(s) : '').replace(/ 가문$/, ''); } catch (x) { return ''; } }

DS.hallCands = function (s) {
  var out = []; if (!s || !DS.arenaRoster) return out;
  DS.arenaRoster(s).forEach(function (e) {
    if (e.key !== 'h' && !(e.seat === 'bear' && e.place && !/막사/.test(e.place))) return;
    var u = DS.arenaSpec(s, e.key); if (!u) return;
    out.push({ key: e.key, name: e.name, place: e.place, g: e.g, pow: Math.round(e.pow), tier: DS.tierOfL ? DS.tierOfL(u.L || 1) : 1, cls: u.cls || e.ch.cls, tk: e.ch.tk, ch: e.ch, m: e.m, wi: !!(e.m && e.m.wi) });
  });
  return out;
};

function lookOK(n) {
  if (typeof n !== 'string' || n.length > 160 || !/^[A-Za-z0-9_~.-]{1,64}(#[a-z]{1,3}=[A-Za-z0-9_.+-]{1,32}(,[a-z]{1,3}=[A-Za-z0-9_.+-]{1,32}){0,9})?$/.test(n)) return false;
  var w = /[#,]wi=([A-Za-z0-9_]+)/.exec(n); return !w || !!(DS.WI && own(DS.WI, w[1]));
}
function wiLook(r, id, aw) { var w = DS.WI[id], nm = DS.lookName(r.cls, r.tier, r.tk); if (DS.dressName) nm = DS.dressName(nm, { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); return DS.wiDressAdd ? DS.wiDressAdd(nm, id, aw) : nm; }
DS.hallLookOK = function (n) { return lookOK(n) && !!((DS.LOOKP && own(DS.LOOKP, n.split(/[#~]/)[0])) || (DS.SPR && own(DS.SPR, n.split(/[#~]/)[0]))); };
function lookOf(s, key) {
  try {
    if (key === 'h') { var hero = heroOf(s), k = DS.charSprite ? DS.charSprite(hero, s) : null; return [k || DS.lookName(hero.cls, DS.tierOfL(hero.L)), '', 1]; }
    var m = mercOf(s, +key.slice(1)), e = (DS.arenaRoster(s) || []).filter(function (x) { return x.key === key; })[0];
    var cl = e && e.ch && DS.charLook ? DS.charLook(e.ch, s, 0, m) : null; if (cl) return [String(cl[0]), String(cl[1] || ''), +cl[2] || 1];
    var pl = DS.personLook ? DS.personLook(m, s) : null; if (pl) return [String(pl[0]), String(pl[1] || ''), +pl[2] || 1];
  } catch (x) {}
  return null;
}

DS.hallSnap = function (s, key) {
  var c = DS.hallCands(s).filter(function (x) { return x.key === key; })[0]; if (!c) return null;
  var u = DS.arenaSpec(s, key); if (!u) return null;
  var hero = heroOf(s), isH = key === 'h', ch = isH ? hero : c.ch, m = c.m;
  var sk = (u.skills || []).filter(function (id) { return typeof id === 'string' && /^[A-Za-z0-9_]{1,24}$/.test(id); }).filter(function (id, i, a) { return i < 12 && a.slice(0, i + 1).join(',').length <= 200; }).join(',');
  var ul = u.ult && DS.ULTS && own(DS.ULTS, DS.ultBaseOf ? DS.ultBaseOf(u.ult) : u.ult) ? (DS.ultBaseOf ? DS.ultBaseOf(u.ult) : u.ult) : '';
  var cls = u.cls && own(DS.CLASSES, u.cls) ? u.cls : ch.cls;
  var hs = isH ? (s.lin && s.lin.hs && own(DS.CLASSES, s.lin.hs) ? s.lin.hs : hero.cls) : ch.cls;
  var gearOf = function (k) { var g = (isH ? hero[k] : ch[k]) || (m && m[k]) || ''; return typeof g === 'string' ? clean(g, 40) : ''; };
  var d = { name: clean(c.name, 12) || '이름 없는 챔프', house: clean(isH ? houseOf(s) : (m && m.sn) || '', 16), cls: cls, hs: hs, L: Math.max(1, Math.min(ch && ch.tk && DS.ascCls(ch.tk) ? 110 : 100, u.L | 0)), tk: ch && ch.tk && u.L > 100 && DS.ascCls(ch.tk) ? ch.tk : undefined, g: Math.max(1, Math.min(5, c.g | 0 || 3)),
    pow: Math.max(0, Math.min(1e7, Math.round(DS.power(u)))), hp: u.mhp | 0, mp: u.mmp | 0, atk: Math.round(u.atk), def: Math.round(u.def), mag: Math.round(u.mag), res: Math.round(u.res),
    spd: Math.round((+u.spd || 10) * 100), cr: Math.round((+u.crit || 0) * 1000), dr: Math.round((+u.drain || 0) * 1000), r0: (u.rng && u.rng[0]) | 0, r1: (u.rng && u.rng[1]) | 0, bs: Math.round((+u.basic || 1) * 100),
    sk: sk, ul: ul, up: Math.round((+u.ultP || 1) * 100), ur: Math.round((+u.ultR || 1) * 100), w: gearOf('w'), a: gearOf('a'), k: isH ? 'lord' : 'cmd', pl: clean(c.place, 16) };
  var lk = lookOf(s, key); if (lk && lookOK(lk[0])) d.lk = [lk[0], /^[A-Za-z0-9_#-]{0,24}$/.test(lk[1]) ? lk[1] : '', Math.max(0.5, Math.min(1, +lk[2] || 1))];
  var wp = isH ? hero.ps : m; if (wp && wp.wi && DS.WI && own(DS.WI, wp.wi)) { d.wi = wp.wi; if (wp.wa) d.wa = 1; }

  var born = !isH && wp && wp.type && own(DS.MERCS, wp.type) && !DS.bnNative(ch.cls, wp) ? wp.type : '';
  d.pc = [u.spd || 10, u.crit == null ? 0.06 : u.crit, u.drain || 0, wp && (wp.t === 'survivor' || wp.t === 'brave') ? wp.t : '', born];
  for (var dk in d) if (d[dk] === undefined) delete d[dk];      // 5.3.0: 빈 칸(tk 등)을 undefined 로 남기면 웹 저장소가 문서를 통째로 거절한다
  return d;
};

function champRow(id, c) {
  if (!c || typeof c !== 'object' || !DS.arenaChampRow) return null;
  var d = {}; for (var k in c) if (own(c, k)) d[k] = c[k]; d.v = 1; d.at = 0;
  var r = null; try { r = DS.arenaChampRow(String(id).replace(/[^A-Za-z0-9_-]/g, '_').slice(0, 128) || 'x', d); } catch (x) { r = null; }
  if (!r) return null;
  r.k = c.k === 'lord' ? 'lord' : 'cmd'; r.pl = clean(c.pl, 16) || (r.k === 'lord' ? '맹주' : '가주');
  if (Array.isArray(c.lk) && lookOK(c.lk[0])) r.lk = [c.lk[0], typeof c.lk[1] === 'string' && /^[A-Za-z0-9_#-]{0,24}$/.test(c.lk[1]) ? c.lk[1] : '', Math.max(0.5, Math.min(1, +c.lk[2] || 1))];
  if (typeof c.wi === 'string' && DS.WI && own(DS.WI, c.wi)) { r.wi = c.wi; if (c.wa) r.wa = 1; }
  else if (DS.WI && !(r.lk && r.lk[0].indexOf('wi=') >= 0)) { for (var wk in DS.WI) if (DS.WI[wk].n === r.name && DS.WI[wk].cls === r.cls) { r.wi = wk; break; } }      // 옛 문서: 이름과 병과로 알아본다
  if (r.wi && !(r.lk && r.lk[0].indexOf('wi=') >= 0)) { try { r.lk = [wiLook(r, r.wi, r.wa), '', 1]; } catch (x) {} }
  var pc = c.pc;
  if (validPowerParts(pc)) {

    var exact = function (v, n, k) { return Math.round(v * k) / k === n ? v : n; };
    r.spd = exact(pc[0], r.spd, 100); r.crit = exact(pc[1], r.crit, 1000); r.drain = exact(pc[2], r.drain, 1000);
    if (pc[3]) r.personal = pc[3];
    if (r.k === 'cmd' && pc[4]) r.born = pc[4];
  }
  r.pow = DS.power(specOfRow(r, ''));      // 장비 기술과 특성까지 결투 때와 같은 사양으로 잰다. 문서의 pow는 쓰지 않는다.
  return r;
}
DS.hallChampRow = champRow; DS.hallSpec = function (r, key) { return specOfRow(r, key); };
function specOfRow(r, key) { var u = DS.arenaChampSpec(r); u.arKey = key; if (r.lk && DS.hallLookOK(r.lk[0]) && (r.lk[2] || 1) === 1) u.arLook = r.lk[0]; if (r.wi) { u.wiShow = r.wi; if (r.wa) u.wiShowA = 1; u.wiSt = r.wi; } if (DS.gearKit && (r.w || r.a)) DS.gearKit(u, { cls: r.cls, L: r.L, w: r.w, a: r.a, tk: r.tk });
  if (r.personal === 'survivor') u.survX = true;
  if (r.personal === 'brave' && !u.trait) u.trait = 'brave';
  if (r.born) { var M = DS.MERCS[r.born]; u.dtype = M.dtype; u.kind = M.kind; }
  return u;
}      // 7.0.0: 싸움터에서도 제 모습 · 제 평타로


var ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
DS.hallCode = function (uid) {
  if (!uid) return '';
  var h1 = 2166136261, h2 = 5381, s = String(uid), i;
  for (i = 0; i < s.length; i++) { var c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = (Math.imul(h2, 33) + c) >>> 0; }
  var out = '', x = h1, y = h2;
  for (i = 0; i < 6; i++) { var v = (i < 3 ? x : y) % 32; out += ABC.charAt(v); if (i < 3) x = Math.floor(x / 32); else y = Math.floor(y / 32); }
  return out;
};
function codeNorm(v) { return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/O/g, '0').replace(/I/g, '1').slice(0, 6); }


var MOCK = null;
var HS = DS.HALL_STATE = { rows: [], at: 0, state: 'idle', werr: '', rerr: '', wSig: '', wAt: 0, fresh: 0, busy: false, waiters: [] };
function to(p, ms) { return new Promise(function (res, rej) { var t = setTimeout(function () { rej({ code: 'timeout' }); }, ms || 10000); Promise.resolve(p).then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); }); }); }

var line = null;
function inOrder(O, work) {
  var db = O.db, uid = O.uid;
  if (!line || line.db !== db || line.uid !== uid) line = { db: db, uid: uid, last: Promise.resolve() };
  var done = line.last.then(function () {
    var until = Date.now() + 10000;
    function check() {
      if (O !== DS.Online || O.uid !== uid || O.db !== db) throw { code: 'account' };
      if (Date.now() >= until) throw { code: 'timeout' };
    }
    check(); return to(work(check));
  });
  line.last = done.catch(function () {});
  return done;
}
function readDoc(d) { return d && (typeof d.exists === 'function' ? d.exists() : d.exists !== false) && d.data && d.data(); }
function onlineBE() {
  var O = DS.Online; if (!O || O.st !== 'ready' || !O.db || !O.uid) return null;
  return {
    me: O.uid,
    order: O.db.runTransaction ? null : function (f) { return inOrder(O, f); },
    list: function () { return to(O.db.collection('hall').orderBy('at', 'desc').limit(H.scanN).get()).then(function (snap) { return ((snap && snap.docs) || []).filter(function (d) { return d.exists !== false; }).map(function (d) { return { id: d.id, d: d.data() }; }); }); },

    put: function (doc) {
      var ref = O.db.doc('hall/' + O.uid);
      if (O.db.runTransaction) return to(ref.set(doc, { mergeFields: Object.keys(doc) }));
      if (!ref.get) return to(ref.set(doc));
      return inOrder(O, function (check) {
        return Promise.resolve(ref.get()).then(function (d) {
          check(); var old = readDoc(d);
          if (!old) return ref.set(doc);
          return ref.update ? ref.update(doc) : ref.set(Object.assign({}, old, doc));
        });
      });
    }
  };
}
function mockBE() {
  return {
    me: MOCK.me,
    list: function () { if (MOCK.fail) return Promise.reject({ code: MOCK.fail }); var a = Object.keys(MOCK.docs).map(function (k) { return { id: k, d: JSON.parse(JSON.stringify(MOCK.docs[k])) }; }); a.sort(function (x, y) { return (+y.d.at || 0) - (+x.d.at || 0); }); return Promise.resolve(a); },
    put: function (doc) { if (MOCK.wfail) return Promise.reject({ code: MOCK.wfail }); MOCK.docs[MOCK.me] = Object.assign({}, MOCK.docs[MOCK.me], JSON.parse(JSON.stringify(doc))); MOCK.writes = (MOCK.writes || 0) + 1; return Promise.resolve(); }
  };
}
function be() { return MOCK ? mockBE() : onlineBE(); }
function meId() { var b = be(); return b ? b.me : null; }
DS.hallMe = meId;

DS.hallFiveStore = function () {
  var b = be();
  if (!b || !okId(b.me) || (!MOCK && DS.Online.canW === false)) return null;
  b.mock = MOCK; b.db = MOCK ? null : DS.Online.db;
  b.seed = function () { return sv() && myDoc(sv(), 'five'); };
  return b;
};

DS.hallLiveUpdate = function (O, target, msg) {
  var ref = O.db.doc('hall/' + O.uid);
  var patch = DS.sunNet && DS.sunNet.liveFields ? DS.sunNet.liveFields(O.db, target, msg) : { lvTo: target, lv: msg };
  if (O.db.runTransaction || !O.user || !ref.get) return ref.update(patch);
  return inOrder(O, function (check) {
    return Promise.resolve(ref.get()).then(function (d) {
      check(); var doc = readDoc(d), lv = doc && doc.lv;
      if (lv && (lv.sun || lv.bell || lv.five)) {
        patch.lv = Object.assign({}, msg || {});
        ['sun', 'bell', 'five'].forEach(function (k) { if (own(lv, k)) patch.lv[k] = lv[k]; });
      }
      return ref.update(patch);
    });
  });
};

DS.hallMock = function (m) { MOCK = m || null; HS.plain = 0; HS.rows = []; HS.at = 0; HS.state = 'idle'; HS.werr = ''; HS.rerr = ''; HS.wSig = ''; HS.wAt = 0; HS.fresh = 0; return MOCK; };
function denied(e) { var c = (e && e.code) || ''; return /denied|unauthenticated|not_granted|invalid/.test(c); }

DS.hallRow = function (id, d) {
  if (!okId(id) || !d || typeof d !== 'object' || d.v !== 1) return null;
  var c = champRow(id, d.c), nm = clean(d.name, 12);
  var at = +d.at; if (!(at > 1.6e12 && at < Date.now() + 864e5)) at = 0;
  var r = (Array.isArray(d.r) ? d.r : []).slice(0, H.keepR).map(function (e) {
    if (!e || typeof e !== 'object' || !okId(e.t)) return null; var t = +e.at; if (!(t > 1.6e12 && t < Date.now() + 864e5)) return null;
    return { t: e.t, at: t, w: e.w ? 1 : 0, p: int(e.p, 0, 1e7, 0), q: int(e.q, 0, 1e7, 0), m: int(e.m, 0, 9999, 0) };
  }).filter(Boolean);
  var dr = Array.isArray(d.dr) ? [int(d.dr[0], 0, 1e6, 0), int(d.dr[1], 0, 1e6, 0)] : [0, 0], wl = Array.isArray(d.wl) ? [int(d.wl[0], 0, 1e6, 0), int(d.wl[1], 0, 1e6, 0)] : [0, 0];
  var pt = typeof d.pt === 'number' ? Math.min(int(d.pt, 0, 9999, H.pt0), H.pt0 + H.K * H.liveK * wl[0] + H.KD * dr[0]) : H.pt0;      // 7.8.0: 실시간 결투의 승리는 세 배까지

  if (c) { if (!shownOK(c.name)) c.name = '이름 없는 챔프'; if (c.house && !shownOK(c.house)) c.house = ''; if (!shownOK(c.pl)) c.pl = c.k === 'lord' ? '맹주' : '가주'; }
  return { id: id, fc: typeof d.fc === 'string' && /^[A-Z2-9]{6}$/.test(d.fc) ? d.fc : DS.hallCode(id), name: nameOK(nm) ? nm : '', house: allyOK(clean(d.al, 16)) ? clean(d.al, 16) : '', champ: c, r: r, dr: dr, wl: wl, pt: pt, at: at };
};

function myDoc(s, seed) {      // 다섯 맹주의 첫 등록 때는 이 기기에만 있던 1:1 챔프나 전적을 올리지 않는다.
  var b = (seed !== 'five' && box(s, false)) || (seed ? { pt: H.pt0, r: [], w: 0, l: 0, dw: 0, dl: 0 } : null), me = meId(); if (!b || !me) return null;
  var c = null; if (b.c) { c = {}; for (var k in b.c) if (own(b.c, k) && b.c[k] !== undefined) c[k] = b.c[k]; }
  var hero = heroOf(s), nm = clean(DS.charName ? DS.charName(hero, s) : s.name, 12);
  var lvp = DS.liveDoc ? DS.liveDoc() : null, out0 = null;      // 5.3.0: 실시간 결투 중이면 그 칸을 지우지 않는다 (문서를 통째로 다시 쓴다)
  out0 = { v: 1, fc: DS.hallCode(me), name: nm, house: clean(houseOf(s), 16), al: allyOf(s), c: c, dr: [b.dw, b.dl], wl: [b.w, b.l], pt: b.pt,
    r: b.r.slice(0, H.keepR).map(function (e) { return { t: e.t, at: e.at, w: e.w ? 1 : 0, p: e.p | 0, q: e.q | 0, m: e.m | 0 }; }), t: b.r.slice(0, H.keepR).map(function (e) { return e.t; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), at: Date.now() };

  if (MOCK && lvp && lvp.to) { out0.lvTo = lvp.to; out0.lv = lvp; }
  return out0;
}

DS.hallSeed = function (to, lv) {
  var s = sv(), B = be(), d = s && B ? myDoc(s, true) : null; if (!d) return Promise.reject({ code: 'none' });

  if (MOCK) { d.lvTo = to || null; d.lv = lv || null; }
  try { return Promise.resolve(B.put(d)).then(function (r) { var O = DS.Online; return MOCK || !O || !O.db || B.me !== O.uid ? r : DS.hallLiveUpdate(O, to || null, lv || null); }); } catch (e) { return Promise.reject(e); }
};

var PEEK = {};
DS.hallPeek = function (ids, cb) {
  var B = be(), O = DS.Online, now = Date.now(), n = 0, fin = function () { if (--n <= 0 && cb) cb(); }; if (!B || now - HS.at < H.readGap) return 0;
  var want = (ids || []).filter(function (id) { return okId(id) && !rowOf(id) && !(now - PEEK[id] < 600000); }).slice(0, 12); n = want.length;
  want.forEach(function (id) {
    PEEK[id] = now;
    var p = MOCK ? Promise.resolve(MOCK.docs[id] || null) : Promise.resolve(O.db.doc('hall/' + id).get()).then(function (d) { return d && (typeof d.exists === 'function' ? d.exists() : d.exists) ? d.data() : null; });
    p.then(function (d) { var r = d ? DS.hallRow(id, d) : null; if (r && !rowOf(id)) HS.rows.push(r); }, function () {}).then(fin);
  });
  return n;
};
function plainDoc(doc) { var d = {}, k; for (k in doc) if (k !== 'pt' && k !== 'al' && k !== 'lv' && k !== 'lvTo') d[k] = doc[k]; d.r = (doc.r || []).map(function (e) { return { t: e.t, at: e.at, w: e.w, p: e.p, q: e.q }; }); return d; }
function sigOf(doc) { if (!doc) return ''; var d = {}; for (var k in doc) if (k !== 'at' && k !== 'lv' && k !== 'lvTo') d[k] = doc[k]; return JSON.stringify(d); }

DS.hallPublish = function (now) {
  var s = sv(), b = s && box(s, false), B = be(); if (!b || !B || HS.werr === 'denied') return Promise.resolve(false);
  if (!b.c && !b.fr.length) return Promise.resolve(false);
  if (DS.liveDoc && DS.liveDoc()) { clearTimeout(HS.later); HS.later = setTimeout(function () { DS.hallPublish(now); }, 3000); return Promise.resolve(false); }      // 7.4.0: 실시간 결투 중에는 문서를 통째로 쓰지 않는다 (신호가 지워진다). 끝난 뒤에 올린다
  var doc = myDoc(s); if (!doc) return Promise.resolve(false);
  var sig = sigOf(doc), t = Date.now();
  if (sig === HS.wSig && t - HS.wAt < H.stale) return Promise.resolve(false);
  if (!now && t - HS.wAt < H.wGap) return Promise.resolve(false);
  HS.wAt = t;
  var ok = function () { HS.wSig = sig; HS.werr = ''; return true; }, bad = function (e) { HS.werr = denied(e) ? 'denied' : 'later'; return false; };
  var put = function (d) { try { return Promise.resolve(B.put(d)); } catch (e) { return Promise.reject(e && e.code ? e : { code: 'invalid-argument' }); } };
  if (HS.plain) return put(plainDoc(doc)).then(ok, bad);
  return put(doc).then(ok, function (e) {      // 5.2.0: 새 칸(pt · r[].m)을 저장소가 받지 않으면 예전 모양으로 한 번 더 (그 저장소에서는 점수가 이 기기에만 남는다)
    if (!denied(e)) return bad(e);
    return put(plainDoc(doc)).then(function () { HS.plain = 1; return ok(); }, bad);
  });
};

DS.hallRefresh = function (cb, force) {
  var done = function () { if (cb) { try { cb(HS.rows); } catch (x) { if (DS.DEBUG) throw x; } } };
  var B = be(); if (!B) { HS.state = 'off'; done(); return; }
  if (!force && HS.at && Date.now() - HS.at < H.readGap) { done(); return; }
  HS.waiters.push(done); if (HS.busy) return;
  HS.busy = true; if (!HS.at) HS.state = 'load';
  B.list().then(function (docs) {
    var rows = []; (docs || []).forEach(function (x) { try { var r = DS.hallRow(x.id, x.d); if (r) rows.push(r); } catch (e) {} });
    HS.rows = rows; HS.at = Date.now(); HS.state = 'ok'; HS.rerr = '';
    try { scan(); } catch (e) { if (DS.DEBUG) throw e; }
  }, function (e) { HS.state = HS.at ? 'ok' : 'err'; HS.rerr = denied(e) ? 'denied' : 'later'; }).then(function () {
    HS.busy = false; var w = HS.waiters; HS.waiters = []; w.forEach(function (f) { f(); });
    if (DS.hallRedraw) DS.hallRedraw();
  });
};
function rowOf(id) { return HS.rows.filter(function (r) { return r.id === id; })[0] || null; }
DS.hallRowOf = rowOf;

function seenTrim(b, now) {
  var ks = Object.keys(b.sn), lo = now - H.rAge - 864e5, i;
  for (i = 0; i < ks.length; i++) if (!(b.sn[ks[i]] > lo)) delete b.sn[ks[i]];
  ks = Object.keys(b.sn); if (ks.length <= H.keepSeen) return;
  ks.sort(function (x, y) { return b.sn[x] - b.sn[y]; });
  for (i = 0; i < ks.length - H.keepSeen; i++) { b.sf = Math.min(now, Math.max(b.sf, b.sn[ks[i]])); delete b.sn[ks[i]]; }
}

function plate(s, b) {
  var t1 = tierOf(b.pt); if (t1 <= b.tr) return null;
  var tg = 0, tt = 0; for (var ti = b.tr + 1; ti <= t1; ti++) { tg += H.tiers[ti].gold || 0; tt += H.tiers[ti].tk || 0; }
  b.tr = t1; s.gold = (+s.gold || 0) + tg; s.tickets = (+s.tickets || 0) + tt;
  return { n: H.tiers[t1].n, gold: tg, tk: tt };
}
function scan() {
  var s = sv(), b = s && box(s, false), me = meId(); if (!b || !me || !b.c) return 0;
  var n = 0, now = Date.now(), day = kstDay(), per = {}, k0;
  if (b.dd[0] !== day) b.dd = [day, 0, 0];
  if (b.pa.d !== day) b.pa = { d: day, n: {} };
  per = b.pa.n;
  HS.rows.forEach(function (row) {
    if (row.id === me) return;
    row.r.forEach(function (e) {
      if (e.t !== me || e.at < now - H.rAge || e.at < (b.at || 0) - 60000 || e.at <= b.sf || e.at > now + 300000) return;      // 앞날로 적힌 줄은 받지 않는다
      var k = row.id + ':' + e.at; if (b.sn[k]) return;
      if ((per[row.id] | 0) >= H.dayIn) return;      // 한 사람에게서 하루(읽은 날)에 받아 주는 판 수: 공식 셋 + 복수전 하나. 넘는 줄은 다음 날로 미룬다
      per[row.id] = (per[row.id] | 0) + 1; b.sn[k] = e.at;
      var ea = expect(e.m || row.pt, b.pt), dp = e.w ? -Math.round(H.KD * (1 - ea)) : Math.max(1, Math.round(H.KD * ea));      // 방어: 도전의 절반만큼 점수가 움직인다
      if (dp > 0) { dp = Math.min(dp, Math.max(0, H.defCap - b.dd[1])); b.dd[1] += dp; } else { dp = -Math.min(-dp, Math.max(0, H.defCap - b.dd[2]), b.pt); b.dd[2] -= dp; }      // 방어로 하루에 오르내리는 점수는 defCap 까지
      b.pt = Math.max(0, Math.min(9999, b.pt + dp));
      b.lg.unshift({ k: k, id: row.id, n: famOf(row), cn: row.champ ? row.champ.name : '', w: e.w ? 1 : 0, at: e.at, nw: 1, rv: 0, d: 1, dp: dp });
      if (e.w) b.dl++; else b.dw++;
      n++;
    });
  });
  seenTrim(b, now);
  if (n) { b.lg.sort(function (x, y) { return y.at - x.at; }); b.lg = b.lg.slice(0, H.keepLog); HS.fresh += n; var up = plate(s, b); if (up) HS.up = up; persist(); DS.hallPublish(true); }
  return n;
}
DS.hallScan = scan;


function expect(a, b) { a = a == null ? H.pt0 : +a || 0; b = b == null ? H.pt0 : +b || 0; return 1 / (1 + Math.pow(10, Math.max(-H.gap, Math.min(H.gap, b - a)) / 400)); }      // 점수 차이는 400점까지만 친다 (이기면 +3 ~ +29, 지면 -3 ~ -29)
DS.hallDelta = function (myPt, theirPt) { var E = expect(myPt, theirPt); return { win: Math.max(1, Math.round(H.K * (1 - E))), lose: Math.round(H.K * E) }; };
function tierOf(pt) { var i = 0; H.tiers.forEach(function (t, k) { if (pt >= t.at) i = k; }); return i; }
DS.hallTier = function (pt) { var i = tierOf(pt), t = H.tiers[i], nx = H.tiers[i + 1] || null; return { i: i, n: t.n, c: t.c, next: nx ? nx.n : '', left: nx ? nx.at - pt : 0 }; };

DS.hallFoes = function (s) {
  var me = meId(), mine = myRow(s), out = [];
  HS.rows.forEach(function (r) { if (r.id !== me && r.champ) out.push(r); });
  if (!mine) return out.sort(function (a, b) { return b.pt - a.pt || b.champ.pow - a.champ.pow; }).slice(0, H.listN);
  var key = function (r) { var c = DS.hallCan(s, r.id); return (c.off ? 0 : 1e9) + Math.abs(r.champ.pow - mine.pow); };
  return out.map(function (r) { return [key(r), r]; }).sort(function (a, b) { return a[0] - b[0] || b[1].pt - a[1].pt; }).slice(0, H.listN).map(function (x) { return x[1]; });
};

DS.hallRank = function (s) {
  var me = meId(), b = box(s, false), mine = myRow(s), all = [];
  HS.rows.forEach(function (r) { if (r.champ && r.id !== me) all.push({ id: r.id, name: r.name, house: r.house, champ: r.champ, pt: r.pt, wl: r.wl, dr: r.dr, me: false }); });
  if (mine && b) all.push({ id: me || 'me', name: T.me, house: allyOf(s), champ: mine, pt: b.pt, me: true });
  all.sort(function (x, y) { return y.pt - x.pt || y.champ.pow - x.champ.pow || (x.id < y.id ? -1 : 1); });
  all.forEach(function (x, i) { x.n = i + 1; });
  var m = all.filter(function (x) { return x.me; })[0];
  return { list: all, mine: m ? m.n : 0, of: all.length };
};


function dayCount(b, id) { var e = b.dy[id]; return Array.isArray(e) && e[0] === kstDay() ? e[1] | 0 : 0; }
function revCount(b, id) { var e = b.dy[id]; return Array.isArray(e) && e[0] === kstDay() ? e[2] | 0 : 0; }
function myRow(s) { var b = box(s, false); return b && b.c ? champRow(meId() || 'me', b.c) : null; }

DS.hallPts = function (id, me) { var b, r; if (me) { b = sv() && box(sv(), false); return b && b.c ? b.pt : -1; } r = rowOf(id); return r && r.champ ? r.pt : -1; };
DS.hallMyRow = function (s) { return myRow(s || sv()); };

DS.hallCan = function (s, id, revKey) {
  var b = box(s, false), mine = myRow(s), row = rowOf(id), out = { ok: false, why: '', off: false, rev: false, left: 0, mine: mine, them: row && row.champ };
  if (!mine) { out.why = T.needChamp; return out; }
  if (!row || !row.champ) { out.why = row ? T.noChamp : T.gone; return out; }
  if (id === meId()) { out.why = T.addMe; return out; }
  var powOK = mine.pow <= 0 || row.champ.pow >= mine.pow * H.range, inRange = powOK || row.pt >= b.pt + H.up;      // 5.2.0: 나보다 센 상대, 점수가 나보다 꽤 높은 상대와는 공식 결투 (약한 챔프를 세워 두고 점수만 지킬 수 없다)
  var dl = DS.hallDelta(b.pt, row.pt); out.pw = dl.win; out.pl = dl.lose; out.tp = row.pt;
  if (!powOK) out.pw = Math.min(out.pw, H.weakWin);      // 점수만 높고 챔프는 훨씬 약하다: 이겨도 조금만 얻는다 (약한 챔프를 세워 점수를 퍼 줄 수 없다)
  var g = revKey && revCount(b, id) < 1 ? b.lg.filter(function (x) { return x.k === revKey && x.id === id && x.w && !x.rv; })[0] : null;      // 복수전은 한 상대와 하루 한 번
  out.n = dayCount(b, id); out.left = Math.max(0, H.daily - out.n);
  out.rev = !!g; out.off = inRange && (out.rev || out.left > 0); out.ok = true;
  out.why = !inRange ? T.rangeNo : !out.off ? T.limit : T.rangeOk;
  return out;
};

DS.hallJobName = function (r) {
  return r.tier + '단 ' + DS.tierName(r.cls, r.tier, r.tk);
};
function job(r) { return '<span class="hljob">' + esc(DS.hallJobName(r)) + '</span>'; }
function entryOf(r, key, mine) {
  return { key: key, champ: r, lk: r.lk, name: whoOf(r.own, r.name), house: '', place: r.pl + ' · ' + DS.hallJobName(r), g: r.g, pow: Math.round(r.pow), spec: specOfRow(r, key), mine: !!mine };
}

function settle(s, id, can, res, revKey, at) {
  var b = box(s, true), row = rowOf(id), now = at || Date.now();
  var out = { win: !!res.win, off: can.off, w: b.w, l: b.l, d: 0, pt: b.pt };
  delete b.pd;
  if (!can.off) { persist(); return out; }
  var dlt = can.pw != null && can.pl != null ? { win: can.pw, lose: can.pl } : DS.hallDelta(b.pt, can.tp == null ? (row ? row.pt : H.pt0) : can.tp), pt0 = b.pt, t0 = tierOf(b.pt);
  b.pt = Math.max(0, Math.min(9999, b.pt + (res.win ? dlt.win : -dlt.lose))); out.d = b.pt - pt0; out.pt = b.pt;
  if (res.win && b.fw !== kstDay()) { b.fw = kstDay(); out.gold = H.firstWin * Math.max(1, can.mine.tier | 0); s.gold = (+s.gold || 0) + out.gold; }      // 하루 첫 공식 승리
  var up = res.win ? plate(s, b) : null;      // 패가 처음 오를 때 한 번씩 (진 판에서는 주지 않는다)
  if (up) out.up = up; else if (tierOf(b.pt) > t0) out.up = { n: H.tiers[tierOf(b.pt)].n, gold: 0, tk: 0 };
  if (res.win) b.w++; else b.l++;
  if (can.rev) { b.lg.forEach(function (x) { if (x.k === revKey) x.rv = 1; }); b.dy[id] = [kstDay(), dayCount(b, id), revCount(b, id) + 1]; }
  else b.dy[id] = [kstDay(), dayCount(b, id) + 1, revCount(b, id)];
  for (var k in b.dy) if (!Array.isArray(b.dy[k]) || b.dy[k][0] !== kstDay()) delete b.dy[k];
  if (!can.live) { b.r.unshift({ t: id, at: now, w: res.win ? 1 : 0, p: Math.round(can.mine.pow), q: Math.round(can.them.pow), m: pt0 }); b.r = b.r.slice(0, H.keepR); }      // 실시간 결투는 두 쪽이 저마다 제 결과를 적는다 (상대가 방어 결과로 또 세지 않게 r 에는 넣지 않는다)
  b.lg.unshift({ k: 'me:' + now, id: id, n: can.n != null ? can.n : row ? famOf(row) : '', cn: can.cn != null ? can.cn : row && row.champ ? row.champ.name : '', w: res.win ? 1 : 0, at: now, nw: res.ff ? 1 : 0, rv: can.rev ? 1 : 0, d: 0, dp: out.d, ff: res.ff ? 1 : 0, lv: can.live ? 1 : 0 }); b.lg = b.lg.slice(0, H.keepLog);
  out.w = b.w; out.l = b.l;
  persist(); DS.hallPublish(true);
  return out;
}

var LIVE = 0;
function forfeit() {
  var s = sv(), b = s && box(s, false); if (!b || !b.pd || LIVE) return null;
  var pd = b.pd, mine = myRow(s);
  if (!mine) { delete b.pd; persist(); return null; }
  var can = { off: true, rev: !!pd.k, live: pd.lv ? 1 : 0, mine: { pow: +pd.p || mine.pow, tier: mine.tier }, them: { pow: +pd.q || 0 }, tp: int(pd.tp, 0, 9999, H.pt0), n: clean(pd.n, 12), cn: clean(pd.cn, 12) };
  if (can.live) { var fd = DS.hallDelta(b.pt, can.tp); can.pw = 0; can.pl = fd.lose * H.liveK; }      // 끊긴 실시간 결투도 세 배로 잃는다
  var out = settle(s, pd.id, can, { win: false, ff: 1 }, pd.k || null, +pd.at || Date.now());
  HS.ff = 1;
  return out;
}
DS.hallForfeit = forfeit;

DS.hallQuick = function (id, revKey, seed) {
  var s = sv(), can = DS.hallCan(s, id, revKey); if (!can.ok) return null;
  var D = DS.arenaDuel(specOfRow(can.mine, 'x:a'), specOfRow(can.them, 'x:b'), { hall: 1, seed: seed || 1 + Math.floor(Math.random() * 65000) }); if (!D) return null;
  D.run(); return settle(s, id, can, { win: D.win === 'arA' }, revKey);
};


function standIn(pl) {
  if (!pl || !own(DS.CLASSES, pl.cls)) return null;
  var L = pl.sq && DS.squadRead ? DS.squadRead(pl.sq) : null, l = L && L.filter(function (p) { return p.lord; })[0], r = null;
  try {
    var cls = l ? l.cls : pl.cls, s = DS.newSave(l ? l.n : '맹주', cls), h = heroOf(s), Lv = l ? l.L : (pl.tier - 1) * DS.LV_PER_TIER + 5;
    h.L = Math.max(1, Math.min(100, Lv)); if (DS.stdGear) DS.stdGear(h, DS.tierOfL(h.L)); if (l && l.w) h.w = l.w.id; if (l && l.a) h.a = l.a.id;
    if (l && l.wi && h.ps) { h.ps.wi = l.wi; h.ps.n = l.n; h.ps.ul = 'w_' + l.wi; if (l.aw) { h.ps.wa = 1; h.ps.ul += '_x'; } }
    if (l && l.sx === 'f') { h.sx = 'f'; if (h.ps) h.ps.x = 'f'; }
    if (DS.pSync) DS.pSync(s);
    var c = DS.hallSnap(s, 'h'); if (!c) return null;
    c.name = l ? l.n : DS.CLASSES[cls].name; c.house = ''; if (l && l.wi) { c.wi = l.wi; if (l.aw) c.wa = 1; delete c.lk; }
    r = champRow(pl.id, c); if (r && !shownOK(r.name)) r.name = '맹주';
  } catch (x) { if (DS.DEBUG) throw x; r = null; }
  return r;
}
DS.hallStandIn = standIn;
function lordRow(s) { var c = null; try { c = DS.hallSnap(s, 'h'); } catch (x) { c = null; } return c ? champRow(meId() || 'me', c) : null; }      // 전당에 아직 올리지 않은 나: 지금 맹주
function lvOK(id) { try { return !!(DS.liveReady && DS.liveReady() && (DS.liveOnline(id) || (DS.Online && DS.Online.onlineSet && DS.Online.onlineSet().ids[id]))); } catch (x) { return false; } }

function canAny(s, id, revKey) {
  var can = DS.hallCan(s, id, revKey); if (can.ok || id === meId()) { can.lv = can.ok && !can.rev && lvOK(id); return can; }
  var mine = can.mine || lordRow(s), row = rowOf(id), them = (row && row.champ) || standIn(plOf(id));
  if (!mine || !them) return can;
  return { ok: true, off: false, rev: false, left: 0, mine: mine, them: them, free: 1, lv: lvOK(id), why: (!can.mine ? '내 챔프를 전당에 올리면 점수를 걸고 겨룬다. ' : '상대가 아직 전당에 챔프를 올리지 않았다. 지금 맹주와 겨룬다. ') + '이번은 연습 결투라 기록에 남지 않는다.' };
}
DS.hallCanAny = function (id) { return canAny(sv(), id); };

DS.hallDuel = function (id) { var open = function () { DS.hallChallenge(id, '', 1); }; if (!okId(id)) return; if (rowOf(id) || !DS.hallPeek([id], open)) open(); };
DS.hallChallenge = function (id, revKey, any) {
  if (LIVE || (DS.liveState && DS.liveState()) || (typeof document !== 'undefined' && document.querySelector('#app .ov.hllov:not(.ghost)'))) return null;      // 도전장이나 결투가 이미 떠 있다 (두 번 누름) · 실시간 결투를 청하거나 하는 중
  forfeit();
  var judge = any ? canAny : DS.hallCan, s = sv(), can = judge(s, id, revKey), who = can.own = famOf(rowOf(id) || plOf(id)); if (!can.ok) { A('deny'); U().toast(can.why); return null; }
  var why = DS.arenaCan ? DS.arenaCan() : null; if (why) { A('deny'); U().toast(why); return null; }
  return letter(can, id, function () {
    if (LIVE) return null;
    var row = rowOf(id), last = null, b = box(sv(), true);
    can = judge(sv(), id, revKey); if (!can.ok) { A('deny'); U().toast(can.why); return null; }
    can.mine.own = allyOf(sv()); can.them.own = who;
    var a = entryOf(can.mine, 'x:a', true), bb = entryOf(can.them, 'x:b', false);
    if (can.off) { b.pd = { id: id, k: revKey || '', at: Date.now(), tp: can.tp, p: Math.round(can.mine.pow), q: Math.round(can.them.pow), n: famOf(row), cn: can.them.name }; persist(); }
    LIVE = 1;
    var ov = DS.arenaHallDuel({ a: a, b: bb, note: '기록이 대신 싸운다. 체력은 10배, 시간이 갈수록 서로 더 아프다.',
      onDone: function (res) { last = settle(sv(), id, can, res, revKey); return last; },
      line: function (o) { return o.off ? T.resOff(o.w, o.l, o.d, o.pt) : T.resPr; }, back: any ? '돌아가기' : T.resBack, after: function () { LIVE = 0; if (DS.hallRedraw) DS.hallRedraw(); gifts(last); last = null; } });
    if (!ov) { LIVE = 0; delete b.pd; persist(); }
    return ov;
  });
};


if (typeof window === 'undefined' || typeof document === 'undefined') return;
function sprOf(r, px) {
  var Ui = U(); if (!r) return '';
  if (r.lk && DS.hallLookOK(r.lk[0])) return Ui.sprTag(r.lk[0], r.lk[1] || '', px * (r.lk[2] || 1));
  return Ui.sprTag(DS.lookName(r.cls, r.tier, r.tk), '', px);
}
DS.hallSpr = sprOf;

DS.hallFame = function (id, me) {
  var s = sv(), b = me ? box(s, false) : null, r = me ? null : rowOf(id), p = me ? null : plOf(id), on = me ? !!(b && b.c) : !!(r && r.champ), pt = me ? b && b.pt : r && r.pt, h = DS.squadHouse ? (me ? DS.squadHouse(DS.squadPack(s, 0)) : p && p.sq ? DS.squadHouse(p.sq) : null) : null;
  return '<span class="hlfm">' + (on ? badge(pt) + '<b class="num">' + T.pt(pt) + '</b>' : '<i class="hlno0">전당에 아직 없음</i>') + (h ? '<i class="hlhs" style="--c:' + ['#a9a3b8', '#d8b48a', '#dfe6f2', '#f6cf57', '#d9b3ff'][Math.min(4, h.r)] + '">' + esc(h.n) + '</i><i class="hlgn num">' + h.g + '대째</i>' : '') + '</span>';
};
function crestOf(r, sz) { try { return DS.houseCrest(r.hs, sz, { lord: r.k === 'lord' ? 1 : 0 }); } catch (x) { return ''; } }
function fmt(n) { return (+n || 0).toLocaleString(); }
function ago(t) { var d = Math.max(0, Date.now() - t) / 1000; return d < 3600 ? Math.max(1, Math.floor(d / 60)) + '분 전' : d < 86400 ? Math.floor(d / 3600) + '시간 전' : Math.floor(d / 86400) + '일 전'; }
function costOf(c) { return H.cost * Math.max(1, c.tier | 0); }
var SH = null, FOLD = { del: '' }, TAB = 'foe';
function badge(pt) { var t = DS.hallTier(pt); return '<i class="hlbd" style="--c:' + t.c + '">' + esc(t.n) + '</i>'; }
function statue(r, b) {
  var t = b ? DS.hallTier(b.pt) : null;
  return '<div class="hlst"><div class="hlped"><span class="hlspr">' + sprOf(r, 4) + '</span><i class="hlbase"></i></div><div class="hlinfo"><small class="hlk">' + (b ? esc(allyOf(sv())) + ' · ' : '') + esc(r.pl) + ' · ' + esc(DS.CLASSES[r.cls].name) + '</small>' + job(r) +
    '<b class="hlnm"><span class="hlcr">' + crestOf(r, 18) + '</span>' + esc(r.name) + '</b><span class="hlpw">전투력 <b class="num">' + fmt(r.pow) + '</b></span>' +
    (b ? '<span class="hlpt">' + badge(b.pt) + '<b class="num">' + T.pt(b.pt) + '</b><small>' + (t.next ? T.next(t.next, t.left) : T.top) + '</small></span>' +
      '<span class="hlrec"><i>' + T.def + ' <b class="num">' + T.wl(b.dw, b.dl) + '</b></i><i>' + T.rec + ' <b class="num">' + T.wl(b.w, b.l) + '</b></i></span>' : '') + '</div></div>';
}

function foeRow(s, row, opt) {
  opt = opt || {};
  var c = row.champ, can = !opt.me && c ? DS.hallCan(s, row.id) : null;
  var tag = can && can.ok ? '<i class="hltag ' + (can.off ? 'off' : 'pr') + '">' + (can.off ? T.official : T.practice) + '</i>' : '';
  return '<li class="hlrow' + (opt.me ? ' me' : '') + '">' + (opt.n ? '<i class="hlno num">' + opt.n + '</i>' : '') + '<span class="hlsp">' + (c ? sprOf(c, 2) : '<i class="hlq">?</i>') + '</span><span class="hltx"><b>' + (c && famOf(row) ? '<i class="hlfam">' + esc(famOf(row)) + '의</i> ' : '') + esc(c ? c.name : row.name || opt.fn || '???') + '</b><small>' +
    (c ? DS.hallFame(row.id, opt.me) + '</small>' + job(c) + '<small class="hlstats"><span>' + (opt.me ? T.me + ' · ' : '') + '전투력 ' + fmt(c.pow) + '</span>' +
      (opt.me ? '' : ' <span>' + T.wl(row.wl[0] + row.dr[0], row.wl[1] + row.dr[1]) + '</span>') : esc(famOf(row) ? famOf(row) + ' · ' + T.noChamp : opt.fn ? opt.fn + ' · ' + (opt.blank ? T.err : T.gone) : opt.blank ? T.err : T.gone)) + '</small>' +
    (can && can.ok ? '<small class="hlsub">' + tag + (can.off ? T.stake(can.pw, can.pl) + (can.rev ? '' : ' · ' + T.today(can.n)) : '기록에 남지 않는다') + '</small>' : '') + '</span>' +
    '<span class="hlact">' + (can && can.ok ? '<button class="btn small' + (can.off ? ' gold' : '') + '" data-hl="fight" data-id="' + esc(row.id) + '">' + (can.off ? T.fight : T.practice) + '</button>' : '') +
    (can && can.ok && DS.liveReady && DS.liveReady() && (opt.fr || DS.liveOnline(row.id)) ? '<button class="btn small lvb' + (DS.liveOnline(row.id) ? ' on' : '') + '" data-hl="live" data-id="' + esc(row.id) + '">' + DS.LIVE_TXT.btn + '</button>' : '') +
    (opt.del ? '<button class="hlx" data-hl="del" data-id="' + esc(row.id) + '" aria-label="' + T.del + '">' + (FOLD.del === row.id ? T.delAgain : '✕') + '</button>' : '') + '</span></li>';
}

function peakLine(label, rows, registered) {
  var peak=null, ties=0;
  rows.forEach(function(row){
    var c=registered ? row.champ : row;
    if(!c || !isFinite(c.pow))return;
    if(!peak || c.pow>peak.pow){peak=c;ties=0;}
    else if(c.pow===peak.pow)ties++;
  });
  if(!peak)return '';
  return '<div class="hlpeak"><small>'+label+'</small><span>'+esc(peak.name)+(ties?' 외 '+ties+'명':'')+job(peak)+'</span><b class="num">'+fmt(peak.pow)+'</b></div>';
}
function bodyHtml() {
  var s = sv(), b = box(s, true), me = meId(), mine = myRow(s), on = !!be();
  var h = DS.sunRaid && DS.sunRaid.entry ? DS.sunRaid.entry() : '';
  if (DS.fiveHall) h += DS.fiveHall.entry(s);
  if (!on) h += '<p class="hlnote">' + T.off + '</p>';
  else if (HS.werr === 'denied' || HS.rerr === 'denied') h += '<p class="hlnote">' + T.shut + '</p>';

  h += '<h4 class="fam">현재 최고 전투력</h4>';
  h += peakLine('내 후보',DS.hallCands(s),false);
  if (on && HS.state==='ok' && !HS.rerr) h += peakLine('조회한 챔프',DS.hallRank(s).list,true);
  h += '<h4 class="fam">내 챔프</h4>';
  if (mine) h += statue(mine, b) + '<div class="hlbtns"><button class="btn small" data-hl="pick">' + T.reinduct + '</button></div>';
  else h += '<div class="hlempty"><b>' + T.none + '</b><small>' + T.noneSub + '</small><button class="btn gold wide" data-hl="pick">' + T.induct + '</button></div>';

  var nNew = b.lg.filter(function (g) { return g.nw; }).length, tabs = on ? ['foe', 'rank', 'fr', 'news'] : ['news'];
  if (tabs.indexOf(TAB) < 0) TAB = tabs[0];
  h += '<div class="hltabs" role="tablist">' + tabs.map(function (k) { return '<button role="tab" aria-selected="' + (TAB === k) + '" class="' + (TAB === k ? 'on' : '') + '" data-hl="tab" data-t="' + k + '">' + T.tabs[k] + (k === 'news' && nNew ? '<i class="hldot num">' + nNew + '</i>' : '') + '</button>'; }).join('') + '</div>';
  var blank = !HS.rows.length && (!!HS.rerr || HS.state !== 'ok');      // 아직 읽지 못했다: 빈 목록을 「아무도 없다」로 읽히게 두지 않는다
  var loading = HS.state === 'load' && !HS.rows.length ? '<p class="hint">' + T.load + '</p>' : HS.rerr ? '<p class="hint hlretry">' + (HS.rows.length ? T.stale : T.err) + ' <button class="btn small" data-hl="retry">' + T.retry + '</button></p>' : '';
  if (TAB === 'foe') {
    var foes = DS.hallFoes(s);
    h += loading + (foes.length ? '<p class="hint sm">' + (mine ? T.foeHint : T.needChamp) + '</p><ul class="hlfr">' + foes.map(function (r) { return foeRow(s, r); }).join('') + '</ul>' : loading || blank ? '' : '<p class="hint">' + T.noFoe + '</p>');
  } else if (TAB === 'rank') {
    var R = DS.hallRank(s), top = R.list.slice(0, H.listN), mineRow = R.list.filter(function (x) { return x.me; })[0];
    h += loading + (blank ? '' : R.list.length ? '<p class="hint sm">' + T.rankHint + (R.mine ? ' 나는 ' + R.of + '명 가운데 ' + R.mine + '위다.' : '') + '</p><ul class="hlfr hlrank">' + top.map(function (x) { return foeRow(s, x, { n: x.n, me: x.me }); }).join('') +
      (mineRow && mineRow.n > H.listN ? foeRow(s, mineRow, { n: mineRow.n, me: true }) : '') + '</ul>' : loading ? '' : '<p class="hint">' + T.noFoe + '</p>');
  } else if (TAB === 'fr') {
    var code = DS.hallCode(me);
    h += '<div class="hlcode"><small>' + T.myCode + '</small><b class="hlc num" aria-label="친구 코드 ' + esc(code.split('').join(' ')) + '">' + esc(code) + '</b><button class="btn small" data-hl="copy">' + T.copy + '</button></div>';
    h += '<div class="hladd"><input id="hlCode" class="hlin" maxlength="8" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + T.addPh + '" aria-label="' + T.addPh + '"><button class="btn small" data-hl="add">' + T.addGo + '</button></div>';
    h += '<h4 class="fam">' + T.friends + ' <i class="own">' + b.fr.length + ' / ' + H.friends + '</i></h4>' + loading;
    if (!b.fr.length) h += '<p class="hint">' + T.noFriends + '</p>';
    else h += '<ul class="hlfr">' + b.fr.map(function (f) { return foeRow(s, rowOf(f.id) || { id: f.id, name: '', champ: null, pt: H.pt0 }, { del: true, fn: f.n, blank: blank, fr: 1 }); }).join('') + '</ul>' + (DS.liveReady && DS.liveReady() ? '<p class="hint sm">' + DS.LIVE_TXT.hint + '</p>' : '');
  } else {
    if (!b.lg.length) h += '<p class="hint">' + T.noNews + '</p>';
    else h += '<ul class="hlnews">' + b.lg.slice(0, 20).map(newsRow).join('') + '</ul>';
  }
  return h;
}

function gifts(o) {
  if (!o || !o.off) return;
  var Ui = U(), up = o.up, gift = up ? T.tierGift(up.gold, up.tk) : '', msg = [];
  if (up) msg.push(T.tierUp(up.n) + (gift ? '. ' + gift : ''));
  if (o.gold) msg.push(T.firstWin(o.gold));
  if (!msg.length) return;
  Ui.toast(msg.join(' · '), 4200); A(up ? 'promo' : 'coin');
  try { if (Ui.renderSys) Ui.renderSys(); } catch (x) {}
}
function newsRow(g) {
  var who = esc(String(g.n || '누군가').replace(/ 가문$/, '')), ch = esc(g.cn || '챔프');
  var txt = g.d ? who + '의 ' + esc(g.cn ? josa(g.cn, '이가') : '챔프가') + ' 도전했다.' : who + '의 ' + ch + '에게 도전했다.', dp = g.dp ? ' · ' + (g.dp > 0 ? '+' : '') + g.dp + '점' : '';
  if (g.ff) dp += ' · 도중에 나감';
  if (g.lv) dp += ' · 실시간';
  var res = g.d ? (g.w ? '<i class="bad">' + T.awayLost + '</i>' : '<i class="good">' + T.awayHeld + '</i>') : (g.w ? '<i class="good">' + T.resWin + '</i>' : '<i class="bad">' + T.resLose + '</i>');
  var bx = box(sv(), false), rv = g.d && g.w && !g.rv && bx && revCount(bx, g.id) < 1 && rowOf(g.id) && rowOf(g.id).champ ? '<button class="btn small gold" data-hl="rev" data-id="' + esc(g.id) + '" data-k="' + esc(g.k) + '">' + T.rev + '</button>' : '';
  return '<li class="hlnw' + (g.nw ? ' nw' : '') + '"><span class="hltx"><b>' + res + ' ' + txt + '</b><small>' + ago(g.at) + dp + (g.rv ? ' · 복수전' : '') + '</small></span>' + rv + '</li>';
}
DS.hallOpen = function (tab) {
  var s = sv(); if (!s || !U() || !U().sheet) return null;
  var b0 = box(s, true); if (typeof tab === 'string' && T.tabs[tab]) TAB = tab; else if (b0.lg.some(function (g) { return g.nw; })) TAB = 'news';
  forfeit(); b0 = box(s, true); if (HS.ff && TAB !== 'news' && typeof tab !== 'string') TAB = 'news';
  var o0 = document.querySelector('#app .ov.hallov:not(.ghost)'); if (o0 && o0.draw) { o0.draw(); notes(); return o0; }
  var o = U().sheet(T.title, bodyHtml, 'hallov');
  SH = o;
  o.addEventListener('click', onClick);
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'hlCode') { e.preventDefault(); addFriend(); } });
  o.onclose = function () { SH = null; var b = box(sv(), false); if (b) { var ch = false; b.lg.forEach(function (g) { if (g.nw) { g.nw = 0; ch = true; } }); if (ch) persist(); } HS.fresh = 0; };
  DS.hallRefresh(null, true); DS.hallPublish(false); notes();
  return o;
};

function notes() {
  if (HS.ff) { HS.ff = 0; A('deny'); U().toast(T.quitLose, 4200); }
  else if (HS.up && SH && SH.isConnected) { var up = HS.up; HS.up = null; gifts({ off: 1, up: up }); }
}
DS.hallRedraw = function () {
  if (!(SH && SH.isConnected && SH.draw)) return;
  var inp = SH.querySelector('#hlCode'), v = inp ? inp.value : '', foc = !!inp && document.activeElement === inp, a = foc ? inp.selectionStart : 0, z = foc ? inp.selectionEnd : 0;
  SH.draw();
  var i2 = SH.querySelector('#hlCode'); if (i2 && v) i2.value = v;
  if (i2 && foc) { try { i2.focus({ preventScroll: true }); i2.setSelectionRange(a, z); } catch (x) {} }      // 코드를 치는 중에 다시 그려도 자판이 닫히지 않게
  if (HS.up) notes();
};
function onClick(e) {
  var t = e.target.closest && e.target.closest('[data-hl]'); if (!t || !SH || !SH.contains(t)) return;
  var k = t.dataset.hl, s = sv(), b = box(s, true);
  if (k !== 'del' && FOLD.del) { FOLD.del = ''; }
  if (k === 'tab') { if (TAB !== t.dataset.t) { TAB = t.dataset.t; A('tap'); DS.hallRedraw(); } return; }
  if (k === 'five') { DS.fiveHall.open(); return; }
  if (k === 'pick') { A('tap'); pickSheet(); return; }
  if (k === 'retry') { A('tap'); HS.rerr = ''; if (!HS.rows.length) HS.state = 'load'; DS.hallRedraw(); DS.hallRefresh(null, true); return; }
  if (k === 'copy') { copyCode(); return; }
  if (k === 'add') { addFriend(); return; }
  if (k === 'fight') { A('tap'); DS.hallChallenge(t.dataset.id); return; }
  if (k === 'live') { A('tap'); if (DS.liveAsk) DS.liveAsk(t.dataset.id); return; }
  if (k === 'rev') { A('tap'); DS.hallChallenge(t.dataset.id, t.dataset.k); return; }
  if (k === 'del') {
    var id = t.dataset.id; if (FOLD.del !== id) { FOLD.del = id; A('tap'); DS.hallRedraw(); return; }
    FOLD.del = ''; b.fr = b.fr.filter(function (f) { return f.id !== id; }); A('cancel'); persist(); DS.hallRedraw(); return;
  }
}
function copyCode() {
  var code = DS.hallCode(meId()); A('tap');
  var fail = function () { U().toast(T.copyNo); var el = SH && SH.querySelector('.hlc'); if (el && window.getSelection) { try { var r = document.createRange(); r.selectNodeContents(el); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); } catch (x) {} } };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(function () { U().toast(T.copied); }, fail); else fail(); } catch (x) { fail(); }
}
DS.hallAddCode = function (raw, cb) {
  var s = sv(), b = box(s, true), code = codeNorm(raw), me = meId();
  var fin = function (ok, msg) { if (cb) cb(ok, msg); };
  if (!/^[A-Z2-9]{6}$/.test(code)) return fin(false, T.addBad);
  if (me && code === DS.hallCode(me)) return fin(false, T.addMe);
  if (b.fr.length >= H.friends) return fin(false, T.addFull);
  var look = function () { return HS.rows.filter(function (r) { return r.fc === code && r.id !== me; })[0]; };
  var go = function () {
    var r = look(); if (!r) return fin(false, HS.rerr || !HS.at ? T.err : T.addNo);
    if (b.fr.some(function (f) { return f.id === r.id; })) return fin(false, T.addHas);
    b.fr.push({ id: r.id, n: famOf(r), at: Date.now() }); persist(); DS.hallPublish(true);
    fin(true, T.added(famOf(r) || '그 친구'));
  };
  if (look()) go(); else DS.hallRefresh(go, true);
};
function addFriend() {
  var inp = SH && SH.querySelector('#hlCode'); if (!inp) return;
  DS.hallAddCode(inp.value, function (ok, msg) { A(ok ? 'ok' : 'deny'); U().toast(msg, 3200); if (ok) { inp.value = ''; DS.hallRedraw(); } });
}

function pickSheet() {
  var s = sv(), b = box(s, true);
  var o = U().sheet(T.pickT, function () {
    var L = DS.hallCands(sv());
    return '<p class="hint sm">' + T.pickHint + '</p><ul class="hlpick">' + L.map(function (c) {
      var cost = costOf(c);
      return '<li><button class="hlrow hlpk" data-hp="' + esc(c.key) + '"><span class="hlsp">' + (c.key === 'h' ? U().charSpr(heroOf(s), 2) : c.ch ? U().charSpr(c.ch, 2, null, c.m) : '') + '</span><span class="hltx"><b>' + esc(c.name) + (c.wi ? ' <i class="hlwi">위인</i>' : '') + '</b><small>' + esc(c.place) + ' · ' + job(c) + '<br>전투력 ' + fmt(c.pow) + '</small></span><span class="hlcost' + (s.gold < cost ? ' poor' : '') + '">' + fmt(cost) + '<small>골드</small></span></button></li>';
    }).join('') + '</ul>';
  }, 'sub hlpicko');
  o.addEventListener('click', function (e) {
    var t = e.target.closest('[data-hp]'); if (!t) return;
    var c = DS.hallCands(sv()).filter(function (x) { return x.key === t.dataset.hp; })[0]; if (!c) return;
    var cost = costOf(c); if (sv().gold < cost) { A('deny'); U().toast(T.poor); return; }
    A('tap'); askInduct(c, cost, function () { o.close(); });
  });
}
function askInduct(c, cost, closePick) {
  var q = U().overlay('<div class="result hlask"><h2>' + T.induct + '</h2><p>' + esc(T.ask(c.name, cost)) + '</p>' + job(c) + '<button class="btn gold wide" data-hl2="yes">' + T.cost(cost) + '</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  q.addEventListener('click', function (e) {
    if (!e.target.closest('[data-hl2="yes"]')) return;
    q.close(); var r = DS.hallInduct(sv(), c.key); if (!r.ok) { A('deny'); U().toast(r.why); return; }
    if (closePick) closePick(); persist(); DS.hallRedraw(); cineInduct(sv());
  });
}

DS.hallInduct = function (s, key, free) {
  var b = box(s, true), c = DS.hallCands(s).filter(function (x) { return x.key === key; })[0];
  if (!c) return { ok: false, why: '그 사람은 올릴 수 없다.' };
  var cost = free ? 0 : costOf(c); if ((s.gold || 0) < cost) return { ok: false, why: T.poor };
  var snap = DS.hallSnap(s, key); if (!snap || !champRow('me', snap)) return { ok: false, why: '그 사람은 올릴 수 없다.' };
  s.gold -= cost; b.c = snap; b.ck = key; b.cn = snap.name; b.ra = Date.now(); if (!b.at) b.at = b.ra;
  DS.hallPublish(true);
  return { ok: true, why: '', cost: cost };
};

function calmOrOff() { var s = sv(); return !!(U().calm && U().calm()) || !!(s && s.opt && s.opt.cine === 'off'); }
function cineInduct(s) {
  var r = myRow(s); if (!r) return null;
  var quiet = calmOrOff();
  var o = U().overlay('<div class="hlcine' + (quiet ? ' calm' : '') + '"><i class="hlrays" aria-hidden="true"></i><p class="hltag2">' + T.cineTag + '</p>' +
    '<div class="hlped2"><span class="hlspr2">' + sprOf(r, 6) + '</span><i class="hlcloth" aria-hidden="true"></i><i class="hlbase2" aria-hidden="true"></i><i class="hldust" aria-hidden="true"></i></div>' +
    '<h2 class="hlnm2">' + Array.from(r.name).map(function (ch, i) { return '<span style="--i:' + i + '">' + esc(ch) + '</span>'; }).join('') + '</h2>' +
    '<p class="hlsub2">' + esc(r.pl) + ' · ' + job(r) + ' · 전투력 ' + fmt(r.pow) + '</p><p class="hldone">' + T.cineDone + '</p>' +
    '<p class="hlsay"><b>' + T.keeper + '</b>' + esc(pick(T.say.induct)) + '</p><button class="btn gold wide" data-close>' + T.ok + '</button></div>', 'modal hlcov');
  A('slam'); setTimeout(function () { A('win'); }, quiet ? 0 : 1100);
  return o;
}
DS.hallCineInduct = cineInduct;

function letter(can, id, go) {
  var row = rowOf(id), me = can.mine, th = can.them, quiet = calmOrOff();
  var side = function (r, who, cls) { return '<div class="hlside ' + cls + '"><span class="hlcr2">' + crestOf(r, 26) + '</span><span class="hlsp2">' + sprOf(r, 3) + '</span><b>' + esc(whoOf(who, r.name)) + '</b><small>' + esc(cls === 'L' ? '나' : '상대') + '</small>' + job(r) + '<small class="num">전투력 ' + fmt(r.pow) + '</small></div>'; };
  var o = U().overlay('<div class="hlletter' + (quiet ? ' calm' : '') + '"><div class="hlscroll"><i class="hlrod T" aria-hidden="true"></i><div class="hlpaper"><p class="hltag3">' + T.letter + '</p>' +
    '<div class="hlvs">' + side(me, allyOf(sv()), 'L') + '<i class="hlvsx">VS</i>' + side(th, can.own || famOf(row), 'R') + '</div>' +
    '<p class="hlrule ' + (can.off ? 'off' : 'pr') + '">' + esc(can.why) + (can.off && !can.rev ? ' ' + T.today(can.n) : can.rev ? ' 복수전이다.' : '') + '</p>' +
    (can.off ? '<p class="hlstake num">' + T.stake(can.pw, can.pl) + '</p>' : '') +
    '<p class="hlsay"><b>' + T.keeper + '</b>' + esc(pick(T.say.letter)) + '</p></div><i class="hlrod B" aria-hidden="true"></i></div>' +
    (can.lv ? '<button class="btn wide hllv" data-hl3="live"><i class="onl-dot"></i>지금 접속 중이다. 실시간으로 도전</button>' : '') +
    '<div class="hlbtn2"><button class="btn" data-close>' + T.back + '</button><button class="btn gold" data-hl3="go">' + T.go + '</button></div></div>', 'modal hllov');
  A('open');
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-hl3="live"]')) { A('ok'); o.close(); DS.liveAsk(id); return; }
    if (!e.target.closest('[data-hl3="go"]')) return; A('slam'); o.close(); go();
  });
  return o;
}


function gen() { var s = sv(); return s && s.eg ? s.eg.gen || 1 : 1; }
function powRank(p) { var me = meId(); return 1 + HS.rows.filter(function (r) { return r.champ && r.id !== me && r.champ.pow > p; }).length; }
DS.hallAskWant = function () { var s = sv(), b = s && box(s, false); return !!(s && be() && DS.egPassOn && DS.egPassOn(s) && !(b && b.ag === gen()) && lordRow(s)); };
DS.hallAsk = function (done) {
  var s = sv(), b = box(s, true), now = lordRow(s), old = myRow(s), quiet = calmOrOff(), fin = function () { if (done) { var d = done; done = null; d(); } };
  if (!now) { fin(); return null; }
  var up = !old || now.pow > old.pow, df = old ? Math.round(now.pow - old.pow) : 0, n = HS.rows.filter(function (r) { return r.champ && r.id !== meId(); }).length + 1;
  var col = function (r, t, cls) { return '<div class="hkcol ' + cls + '"><small>' + t + '</small><span class="hkface">' + (r ? sprOf(r, 3) : '<i class="hlq">?</i>') + '</span><b>' + esc(r ? r.name : '비어 있다') + '</b><i>' + (r ? job(r) : '') + '</i><strong class="num">' + (r ? fmt(Math.round(r.pow)) : '0') + '</strong><i class="hkbar"><u style="width:' + (r ? Math.max(6, Math.round(100 * r.pow / Math.max(now.pow, old ? old.pow : 1))) : 0) + '%"></u></i>' + (r && n > 1 ? '<em>전투력 ' + n + '명 가운데 ' + powRank(r.pow) + '위</em>' : '') + '</div>'; };
  var o = U().overlay('<div class="hlkeep' + (quiet ? ' calm' : '') + '"><p class="hltag2">' + T.cineTag + '</p><h2>지금 맹주를 전당에 올릴까?</h2><p class="hkline">마지막 물결까지 막아 낸 가장 강한 모습이다.<br>평화가 지나면 모두 1단부터 다시 시작한다.</p>' +
    '<div class="hkvs">' + col(old, '전당의 내 챔프', 'a') + '<i class="hkar">▶</i>' + col(now, '지금 맹주', 'b' + (up ? ' up' : '')) + '</div>' +
    '<p class="hkdiff ' + (up ? 'up' : 'dn') + '">' + (!old ? '첫 챔프다. 친구들이 도전할 수 있다.' : df === 0 ? '전투력이 같다.' : '전투력이 ' + fmt(Math.abs(df)) + (df > 0 ? ' 더 높다. 바꾸면 더 강한 챔프가 선다.' : ' 더 낮다. 그대로 두는 쪽이 강하다.')) + '</p>' +
    '<p class="hint sm">이번에는 값을 받지 않는다. 명성 점수는 그대로 남는다.</p><div class="hlbtn2 hkbt"><button class="btn' + (up ? '' : ' gold') + '" data-hk="no">' + (old ? '그대로 둔다' : '다음에') + '</button><button class="btn' + (up ? ' gold' : '') + '" data-hk="yes">전당에 올린다</button></div></div>', 'modal hlkov');
  o.classList.add('nodismiss'); A('win');
  o.addEventListener('click', function (e) {
    var t = e.target.closest('[data-hk]'); if (!t || o._d) return; o._d = 1; b.ag = gen();
    if (t.dataset.hk !== 'yes') { A('tap'); persist(); o.close(); return; }
    var r = DS.hallInduct(s, 'h', 1); persist(); if (!r.ok) { A('deny'); U().toast(r.why); o.close(); return; }
    var c = cineInduct(s); if (c) { o.onclose = null; o.close(); c.onclose = fin; } else o.close();
  });
  o.onclose = fin; return o;
};
if (DS.egPassOpen) {
  var pass0 = DS.egPassOpen;
  DS.egPassOpen = function (S) {
    var up = document.querySelector('#app .ov.hlkov, #app .ov.egpass'); if (up) return up;
    if ((!S || S === sv()) && DS.hallAskWant()) { var o = null; if (HS.at) o = DS.hallAsk(function () { pass0(S); }); else { var one = 0, go = function () { if (one++) return; if (!document.querySelector('#app .ov.hlkov, #app .ov.egpass')) DS.hallAsk(function () { pass0(S); }); }; DS.hallRefresh(go); setTimeout(go, 1500); } return o; }
    return pass0(S);
  };
}

DS.hallAway = function (force) {
  var s = sv(), b = box(s, false); if (!b) return null;
  var L = b.lg.filter(function (g) { return g.nw && g.d; }); if (!L.length && !force) { HS.fresh = 0; return null; }
  var o = U().overlay('<div class="result hlaway"><h2>' + T.away + '</h2><p class="hlsay"><b>' + T.keeper + '</b>' + esc(pick(T.say.away)) + '</p><ul class="hlnews">' + L.slice(0, 8).map(newsRow).join('') + '</ul>' +
    '<p class="hlsum">' + T.def + ' <b class="num">' + T.wl(b.dw, b.dl) + '</b></p><div class="hlbtn2"><button class="btn" data-hl4="hall">' + T.title + '</button><button class="btn gold" data-close>' + T.ok + '</button></div></div>', 'modal center hlawov');
  L.forEach(function (g) { g.nw = 0; }); HS.fresh = 0; persist(); A('open');
  o.addEventListener('click', function (e) {
    var r = e.target.closest('[data-hl="rev"]'); if (r) { o.close(); DS.hallOpen(); DS.hallChallenge(r.dataset.id, r.dataset.k); return; }
    if (e.target.closest('[data-hl4="hall"]')) { o.close(); DS.hallOpen(); }
  });
  return o;
};

function quietNow() {
  var g = G(); if (!g || !g.save || g.scn || g.ending || !g.sim || g.sim.combat) return false;
  return !document.querySelector('#app .ov:not(.ghost)') && !document.hidden;
}
var lastPoll = 0;
function tick() {
  var s = sv(), b = s && box(s, false); if (!b || (!b.c && !b.fr.length)) return;
  if (G() && G().peek) return;      // 남을 구경하는 동안(watch.js)에는 내 저장을 건드리지 않는다 (나온 뒤에 한다)
  if (b.pd && !LIVE) forfeit();
  if (HS.ff && quietNow()) { HS.ff = 0; A('deny'); U().toast(T.quitLose, 4200); }
  if (be()) { DS.hallPublish(false); if (Date.now() - lastPoll > 5 * 60000) { lastPoll = Date.now(); DS.hallRefresh(null, true); } }
  if (HS.fresh > 0 && quietNow()) DS.hallAway();
}
DS.hallTick = tick;

DS.hallLive = {
  me: function () { var s = sv(), b = s && box(s, false), r = b && b.c ? myRow(s) : null; if (r) return { id: meId(), c: b.c, pt: b.pt, al: allyOf(s) };
    var c = null; try { c = s && heroOf(s) ? DS.hallSnap(s, 'h') : null; } catch (x) { c = null; }      // 7.1.0: 전당에 챔프가 없어도 지금 맹주로 겨룬다 (fr 1 = 언제나 연습 결투)
    return c && champRow('me', c) ? { id: meId(), c: c, pt: H.pt0, al: allyOf(s), fr: 1 } : null; },
  has: function () { var s = sv(), b = s && box(s, false); return !!(b && b.c) || !!(s && heroOf(s) && !heroOf(s).vac); },
  row: function (c, key) { return champRow(key, c); },
  peer: function (id, c, pt, al, key) {
    var r = champRow(key, c); if (!r || !okId(id)) return null;
    if (!shownOK(r.name)) r.name = '이름 없는 챔프'; if (r.house && !shownOK(r.house)) r.house = ''; if (!shownOK(r.pl)) r.pl = r.k === 'lord' ? '맹주' : '가주';
    var a = clean(al, 16); return { id: id, row: r, pt: typeof pt === 'number' ? int(pt, 0, 9999, H.pt0) : H.pt0, fam: famOf({ id: id, house: allyOK(a) ? a : '' }) };
  },
  can: function (peer) {
    var s = sv(), b = box(s, true), own1 = myRow(s), mine = own1 || lordRow(s), dl = DS.hallDelta(b.pt, peer.pt); if (!own1) return { ok: true, off: false, rev: false, live: 1, left: 0, mine: mine, them: peer.row, tp: peer.pt, pw: 0, pl: 0, n: peer.fam, cn: peer.row.name };
    var powOK = mine.pow <= 0 || peer.row.pow >= mine.pow * H.range, inRange = powOK || peer.pt >= b.pt + H.up, left = Math.max(0, H.daily - dayCount(b, peer.id));
    return { ok: true, off: inRange && left > 0, rev: false, live: 1, left: left, mine: mine, them: peer.row, tp: peer.pt, pw: (powOK ? dl.win : Math.min(dl.win, H.weakWin)) * H.liveK, pl: dl.lose * H.liveK, n: peer.fam, cn: peer.row.name };      // 7.8.0 (주인의 말): 실시간 결투는 명성이 세 배로 움직인다
  },
  start: function (peer, can) { var b = box(sv(), true); LIVE = 1; if (can.off) { b.pd = { id: peer.id, k: '', at: Date.now(), tp: can.tp, p: Math.round(can.mine.pow), q: Math.round(can.them.pow), n: peer.fam, cn: peer.row.name, lv: 1 }; persist(); } },
  settle: function (peer, can, win) { LIVE = 0; return settle(sv(), peer.id, can, { win: !!win }, null); },
  abort: function () { LIVE = 0; var b = box(sv(), false); if (b && b.pd) { delete b.pd; persist(); } },
  done: function (last) { LIVE = 0; if (DS.hallRedraw) DS.hallRedraw(); gifts(last); },
  entry: entryOf
};
setTimeout(function () { tick(); setInterval(tick, 20000); }, 15000);

var rows0 = DS.ltTownRows, click0 = DS.ltTownClick;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('hall', 'tw_trophy', T.title, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'hall') { DS.hallOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var LV = DS.LIVE = { tick: 100, chk: 20, ask: 30000, hold: 50000, askOld: 60000, lost: 8000, wait: 12000, room: { hb: 150, ghb: 450, dly: 4, gap: 90 }, db: { hb: 500, ghb: 2000, dly: 10, gap: 400 }, maxOut: 40, maxIn: 64 };
var OPS = { k: 1, u: 1, m: 1, a: 1, s: 1, r: 1, g: 1, e: 1, c: 1 };      // c: 비책 (duelpick.js) · r: 가위바위보 (a = 무엇 · b = 몇 번째 판, momentum.js)
function isOp(op) { return typeof op === 'string' && Object.prototype.hasOwnProperty.call(OPS, op); }

function enc(e) { return e.join(','); }
function dec(s) { if (typeof s !== 'string' || s.length > 60) return null; var p = s.split(','); return p.length >= 4 && p.length <= 7 ? p : null; }


function Core(role, D, dly) {
  this.role = role; this.D = D; this.dly = dly; this.tick = 0; this.q = {};
  this.log = []; this.seq = 0;            // 방장: 차례를 매긴 명령 [seq, tick, side(0 청 · 1 홍), op, a, b, gseq]
  this.gq = []; this.gseq = 0;            // 손님: 내가 보낸 명령 [gseq, op, a, b]
  this.gSeen = 0; this.ack = 0;           // 방장: 손님 명령을 어디까지 받았나 · 손님이 내 명령을 어디까지 받았나
  this.lseq = 0; this.ga = 0;             // 손님: 방장 명령을 어디까지 넣었나 · 방장이 내 명령을 어디까지 받았나
  this.hz = dly - 1; this.lastH = 0; this.lastHAt = 0; this.t0 = null;
  this.hs = {}; this.ph = {}; this.bad = ''; this.solo = false; this.sent = {};
}
var CP = Core.prototype;
CP.side = function () { return this.role === 'host' ? 'arA' : 'arB'; };
CP.put = function (t, side, op, a, b) { (this.q[t] = this.q[t] || []).push([side, op, a | 0, b | 0]); };
CP.order = function (side, op, a, b, gseq) {
  var t = this.tick + this.dly; this.log.push([++this.seq, t, side === 'arB' ? 1 : 0, op, a | 0, b | 0, gseq | 0]); this.put(t, side, op, a, b); return t;
};

CP.input = function (op, a, b) {
  if (!isOp(op) || this.D.done) return false;
  if (this.solo) { this.put(this.tick + 1, this.side(), op, a, b); return true; }
  if (this.role === 'host') { if (this.log.length >= LV.maxOut) return false; this.order('arA', op, a, b, 0); return true; }      // 상대가 아직 못 받은 명령이 가득이면 더 받지 않는다
  if (this.gq.length >= LV.maxOut) return false;
  this.gq.push([++this.gseq, op, a | 0, b | 0]); this.sent[this.gseq] = op + ':' + (a | 0) + ':' + (b | 0); return true;
};
CP.step = function () {
  var c = this.q[this.tick], i, D = this.D;
  if (c) { for (i = 0; i < c.length; i++) D.cmd(c[i][0], c[i][1], c[i][2], c[i][3]); delete this.q[this.tick]; }
  var ev = D.step(0, true, LV.tick / 1000);      // 7.0.0: 한 틱(엔진 0.05초)이 실제로는 0.1초
   this.tick++;
  if (this.tick % LV.chk === 0) { this.hs[this.tick] = D.hash(); this.check(this.tick); var old = this.tick - LV.chk * 12; if (this.hs[old] != null) { delete this.hs[old]; delete this.ph[old]; } }
  return ev;
};
CP.check = function (tk) { if (!this.solo && this.hs[tk] != null && this.ph[tk] != null && this.hs[tk] !== this.ph[tk]) this.bad = 'desync'; };
CP.marks = function () { var out = [], t = this.tick - this.tick % LV.chk, i; for (i = 0; i < 3 && t > 0; i++, t -= LV.chk) if (this.hs[t] != null) out.push(t + ':' + this.hs[t]); return out; };
CP.takeMarks = function (x) {
  if (!Array.isArray(x)) return;
  for (var i = 0; i < x.length && i < 4; i++) { var e = typeof x[i] === 'string' && x[i].length < 40 ? x[i].split(':') : null; if (!e || e.length !== 2) continue; var tk = +e[0] | 0, h = +e[1] >>> 0; if (tk > 0 && tk % LV.chk === 0 && this.ph[tk] == null) { this.ph[tk] = h; this.check(tk); } }
};

CP.out = function () {
  if (this.role === 'host') return { h: this.tick, ga: this.gSeen, c: this.log.filter(function (e) { return e[0] > this.ack; }, this).slice(0, LV.maxOut).map(enc), x: this.marks() };
  return { g: this.tick, ha: this.lseq, c: this.gq.filter(function (e) { return e[0] > this.ga; }, this).slice(0, LV.maxOut).map(enc), x: this.marks() };
};

CP.take = function (m, now) {
  if (!m || typeof m !== 'object' || this.solo) return;
  var c = Array.isArray(m.c) ? m.c : [], i, e, self = this;
  if (this.role === 'host') {
    var ha = m.ha | 0; if (ha > this.ack && ha <= this.seq) { this.ack = ha; this.log = this.log.filter(function (x) { return x[0] > self.ack; }); }
    for (i = 0; i < c.length && i < LV.maxIn; i++) {
      e = dec(c[i]); if (!e || (+e[0] | 0) !== this.gSeen + 1) continue;      // 차례대로만 (이미 받은 것 · 건너뛴 것은 버린다: 다음 소식에 다시 온다)
      if (this.log.length >= LV.maxOut) break;      // 밀린 명령이 너무 많다: 다음에 다시 받는다
      this.gSeen++; if (isOp(e[1]) && !this.D.done) this.order('arB', e[1], +e[2], +e[3], this.gSeen);
    }
  } else {
    var h = m.h | 0, ga = m.ga | 0;
    if (ga > this.ga && ga <= this.gseq) { this.ga = ga; this.gq = this.gq.filter(function (x) { return x[0] > self.ga; }); }
    for (i = 0; i < c.length && i < LV.maxIn; i++) {
      e = dec(c[i]); if (!e || (+e[0] | 0) !== this.lseq + 1) continue;
      var t = +e[1] | 0, side = +e[2] ? 'arB' : 'arA', op = e[3];
      if (!isOp(op) || t < this.tick) { this.bad = 'late'; return; }      // 지나간 틱의 명령: 방장이 약속을 어겼다
      if (side === 'arB' && this.sent[+e[6] | 0] !== op + ':' + (+e[4] | 0) + ':' + (+e[5] | 0)) { this.bad = 'forge'; return; }      // 내가 내지 않은 내 명령
      this.lseq++; this.put(t, side, op, +e[4], +e[5]);
    }
    if (h >= this.lastH) { if (h > this.lastH || !this.lastHAt) { this.lastHAt = now; this.moved = now; } this.lastH = h; this.hz = h + this.dly - 1; }
  }
  this.takeMarks(m.x);
};

CP.goSolo = function () {
  if (this.solo) return; this.solo = true;
  var me = this.side(), other = me === 'arA' ? 'arB' : 'arA', self = this;
  if (this.role !== 'host') this.gq.forEach(function (e) { if (e[0] > self.ga) self.put(self.tick + 1, me, e[1], e[2], e[3]); });
  this.put(this.tick + 1, other, 'a', 1, 0);
};

CP.pump = function (now) {
  var D = this.D, evs = [], n = 0, want;
  if (this.t0 == null) this.t0 = now;
  if (this.role === 'host' || this.solo) {
    want = Math.floor((now - this.t0) / LV.tick);
    if (want - this.tick > 40) { this.t0 = now - (this.tick + 4) * LV.tick; want = this.tick + 4; }      // 멈춰 있었다 (창을 내려 둠): 몰아서 돌리지 않는다
    while (this.tick < want && n++ < 6 && !D.done) evs = evs.concat(this.step());
  } else {
    want = Math.floor(this.lastH + (this.lastHAt ? Math.min(now - this.lastHAt, 1500) / LV.tick : 0));      // 방장의 걸음을 따라간다
    while (this.tick < want && this.tick <= this.hz && n++ < 6 && !D.done) evs = evs.concat(this.step());
  }
  return evs;
};
DS.liveCore = function (role, D, dly) { return new Core(role, D, dly); };


if (typeof window === 'undefined' || typeof document === 'undefined') return;
var T = DS.LIVE_TXT = {
  held: '상대가 싸우는 중이다. 싸움이 끝나면 바로 물어본다.', heldMe: function (w) { return w + ' 쪽에서 실시간 도전이 왔다. 싸움이 끝나면 받을 수 있다.'; },
  btn: '실시간', title: '실시간 도전', hint: '지금 접속한 상대와 바로 겨룬다. 기술과 필살기는 직접 누른다.',
  asking: function (who) { return who + '에게 실시간 결투를 청했다.'; }, waitAns: '답을 기다리는 중', cancel: '그만두기',
  asked: function (who, ch) { var j = ch; try { j = DS.ui.josa(ch, '이가'); } catch (x) { j = ch + '이'; } return String(who).replace(/ 가문$/, '') + '의 ' + j + ' 실시간 결투를 청했다.'; }, yes: '받는다', no: '거절',
  off: '공식 결투다. 이기면 점수를 얻고 지면 잃는다. 도중에 나가면 진다. 실시간이라 명성이 세 배로 움직인다.', pr: '연습 결투다. 기록에 남지 않는다.',
  noAns: '답이 없다. 상대가 자리에 없는 듯하다.', refused: '상대가 거절했다.', busy: '상대가 지금 싸우는 중이다.', ver: '서로 게임 판이 다르다. 둘 다 새로 고친 뒤 다시 청한다.', gone: '상대가 청을 거두었다.',
  needChamp: '먼저 내 챔프를 전당에 올린다.', needNet: '실시간 결투는 온라인에 로그인해야 한다.', inUse: '이미 실시간 결투를 하는 중이다.', badChamp: '상대의 챔프 기록을 읽지 못했다.',
  dbNo: '실시간 도전은 아직 열리지 않았다. 「기록과 도전」으로는 지금 겨룰 수 있다.',
  noteHost: '체력은 10배, 시간이 갈수록 서로 더 아프다. 기술도 직접 누른다.',
  voidT: '두 기기의 싸움이 어긋나 무효가 됐다. 기록도 점수도 없다.', lostT: '상대의 소식이 끊겼다. 여기서부터는 따로 싸운다. 상대 챔프는 자동이다.', byeT: '상대가 나갔다.',
  awayT: '화면이 8초 넘게 멈춰 있었다. 나간 것으로 적혔다.', noOpen: '싸움터를 열지 못했다. 이 판은 없던 일이 된다.',
  quit: '나가기', quitAsk: '한 번 더 누르면 나간다. 나가면 진다.', meTag: '나',
  auto: '자동', man: '직접', ult: '필살기', move: '이동', rsv: '먼저 쓴다', noMp: '마나 부족', toMan: '눌러서 직접', toAuto: '눌러서 자동', isAuto: '이제 스스로 기술을 쓴다', isMan: '이제 누른 기술만 쓴다', cd: function (n) { return n + '초'; }, mp: '마나', wait: '상대를 기다리는 중',
  resOut: '상대가 나가서 이겼다', resVoid: '무효'
};
function U() { return DS.ui; }
function A(n) { try { U().A(n); } catch (x) {} }
function sv() { return DS.G && DS.G.save; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function HL() { return DS.hallLive; }
function nowMs() { return Date.now(); }


var MOCK = null, NET = null, SEEN = {}, ONLINE = {}, S = null, NN = 0, DONE_K = {}, MUTE = {}, LASTP = 0, STALE = false;
function forget(o, max) { var ks = Object.keys(o); if (ks.length > max) ks.slice(0, ks.length - (max >> 1)).forEach(function (k) { delete o[k]; }); }
function plain(o) { return o == null ? null : JSON.parse(JSON.stringify(o)); }      // undefined 칸을 턴다 (웹 저장소가 받지 않는다)

DS.liveMock = function (m) { MOCK = m || null; if (NET && NET.close) { try { NET.close(); } catch (x) {} } NET = null; SEEN = {}; MUTE = {}; LASTP = 0; S = null; return MOCK; };
DS.liveIn = function (from, json) { var o = null; try { o = typeof json === 'string' ? JSON.parse(json) : json; } catch (x) {} onState(from, o); };
function netKind() { var O = DS.Online; if (MOCK) return MOCK.kind || 'room'; if (!O || O.st !== 'ready' || !O.uid) return ''; if (O.room && O.room.presence && O.room.onPeers) return 'room'; return O.db ? 'db' : ''; }
function meId() { return MOCK ? MOCK.me : (DS.Online && DS.Online.uid) || null; }
function net() {
  if (NET && (MOCK || S || !meId() || NET.uid === meId())) return NET;
  if (NET) { NET.close(); NET = null; }      // 다른 계정으로 다시 로그인했다: 그 사람 앞으로 온 것을 듣는다
  var kind = netKind(), O = DS.Online; if (!kind) return null;
  var N = { kind: kind, uid: meId(), cur: undefined, wcur: null, noW: 0, needTo: 0, at: 0, tm: 0, busy: false, dirty: false, err: '', unsub: null, first: true, writes: 0 };
  N.pub = function (obj) {
    N.cur = obj || null; N.dirty = true;
    var gap = LV[kind === 'db' ? 'db' : 'room'].gap, wait = Math.max(0, N.at + gap - nowMs());
    if (!obj || (obj.st !== 'run')) wait = 0;      // 묻기 · 답 · 끝은 바로
    clearTimeout(N.tm); N.tm = setTimeout(N.flush, wait);
  };

  N.pubW = function (obj) { if (!obj && !N.wcur) return; N.wcur = obj && N.noW !== 1 ? obj : null; if (N.cur) return; N.dirty = true; N.flush(); };
  N.load = function () {
    if (!N.cur) return plain(N.wcur);
    var o = plain(N.cur), w = N.wcur; if (w && w.st === 'show' && w.f && o.st === 'run' && !N.noW) o.w = w.f; return o;
  };
  N.flush = function () {
    if (!N.dirty || N.busy) return; N.dirty = false; N.at = nowMs(); N.writes++;
    var o = N.load(), own = !!N.cur, sent = N.cur, show = !own && !!o && o.st === 'show', done = function () { N.busy = false; if (N.dirty) N.flush(); };
    var fail = function (e) { var c = (e && e.code) || '';
      if (c === 'not-found' && DS.hallSeed && o && !N.seeded) { N.seeded = 1; DS.hallSeed(own || !show ? o.to : null, o).then(done, function () { N.busy = false; }); return; }      // 전당 문서가 아직 없는 사람 (챔프를 올린 적이 없다): 빈 문서를 한 번 만든다
      if (/denied|unauth|not_granted|invalid/.test(c) && (!own || (o && o.w)) && !N.noW) {      // 구경의 것이 막혔다: 결투는 그대로 두고 구경만 쉰다
        N.busy = false; if (show && !N.needTo) { N.needTo = 1; N.dirty = true; N.flush(); return; }
        N.noW = 1; N.wcur = null; if (own && N.cur === sent) N.dirty = true; if (DS.watchDenied) DS.watchDenied(); N.flush(); return;
      }
      N.err = /denied|unauth|not_granted|invalid/.test(c) || !c ? 'denied' : 'later'; N.busy = false; if (N.err === 'denied') dbDenied(); else if (N.dirty) N.flush(); };
    try {
      if (MOCK) { MOCK.send(JSON.stringify(o)); return; }
      if (kind === 'room') { Promise.resolve(O.room.presence({ lv: o })).then(null, function (e) { N.err = (e && e.code) || 'err'; }); return; }
      N.busy = true;
      var target = o && !(show && !N.needTo) ? o.to : null;
      Promise.resolve(DS.hallLiveUpdate(O, target, o)).then(done, fail);
    } catch (x) { fail(x); }      // 쓰는 자리에서 바로 던지는 저장소도 있다 (모양이 맞지 않을 때)
  };
  N.close = function () { clearTimeout(N.tm); if (N.unsub) { try { N.unsub(); } catch (x) {} } };

  var hear = function (list) { STALE = N.first; N.first = false; try { list.forEach(function (p) { onState(p[0], p[1]); }); if (DS.watchHere) DS.watchHere(list.map(function (p) { return p[0]; })); } finally { STALE = false; } };

  N.see = function (id, cb) {
    if (MOCK || kind !== 'db') return function () {};
    var first = true, un = null;
    try { un = O.db.doc('hall/' + id).onSnapshot(function (d) { var f = first, x = null; first = false; try { x = d && d.exists !== false ? d.data() : null; } catch (e) {} cb(x && x.lv && typeof x.lv === 'object' ? x.lv : null, f); }, function () { cb(null, false, true); }); } catch (e) { cb(null, false, true); }
    return function () { try { if (un) un(); } catch (e) {} un = null; };
  };
  if (!MOCK) {
    try {
      if (kind === 'room') N.unsub = O.room.onPeers(function (ch) {
        var on = {}, list = [];
        (ch.peers || []).forEach(function (p) {
          if (!p || p.isMe || p.kind !== 'viewer') return;
          var id = okId(p.by) || okId(p.presence && p.presence.u); if (!id) return;
          on[id] = 1; var lv = p.presence && p.presence.lv; if (lv && (lv.to === O.uid || (DS.watchSee && DS.watchSee(id)))) list.push([id, lv]);
        });
        ONLINE = on; hear(list);
        if (S && S.st === 'run' && !on[S.id] && S.core && !S.core.solo) S.lastIn = Math.min(S.lastIn, nowMs() - LV.lost + 1500);      // 방을 나갔다: 곧 끊긴 것으로 본다
      }, function () { NET = null; });
      else N.unsub = O.db.collection('hall').where('lvTo', '==', O.uid).onSnapshot(function (snap) {
        var list = [];
        (snap.docs || []).forEach(function (d) { try { if (d.exists === false || d.id === O.uid) return; var x = d.data(); if (x && x.lv && x.lv.to === O.uid && okId(d.id)) list.push([d.id, x.lv]); } catch (e) {} });
        hear(list);
      }, function () { N.err = 'denied'; });
    } catch (x) { return null; }
  } else N.first = false;
  NET = N; return N;
}

function dbDenied() {
  if (NET) { NET.cur = null; NET.dirty = false; }
  var was = S; if (!was) return;
  closeAsk();
  if (was.st === 'run' || was.st === 'wait') { was.voided = 1; try { HL().abort(); } catch (x) {} endSession(); if (DS.arenaHallAbort) DS.arenaHallAbort(); }
  else endSession();
  U().toast(T.dbNo, 5200);
}
function pub(o) { var N = net(); if (!N || N.err === 'denied') return false; if (o) { o.n = ++NN; o.v = String(DS.BUILD || ''); } N.pub(o); return true; }

DS.liveDoc = function () { return NET && NET.kind === 'db' && !MOCK && NET.err !== 'denied' && NET.cur ? plain(NET.cur) : null; };
DS.liveOnline = function (id) { return !!ONLINE[id]; };
DS.liveReady = function () { var N = NET; return !!netKind() && !(N && N.err === 'denied') && !!(HL() && HL().has()); };

DS.liveListen = function () { if (DS.liveReady() || (DS.watchOK && DS.watchOK())) net(); };      // 구경을 허락한 사람도 같은 하나의 듣기로 듣는다 (새 구독이 아니다)

DS.liveNet = { get: net, quiet: quiet, validId: okId, now: function () { return NET; }, kind: netKind, me: meId, mock: function () { return !!MOCK; }, ids: function () { return Object.keys(ONLINE); }, busy: function () { return !!S || fiveBusy(); }, duel: function () { return !!(S && S.st === 'run'); } };


function endSession() { if (S) { clearTimeout(S.tm); clearInterval(S.iv); DONE_K[S.k] = 1; forget(DONE_K, 200); forget(SEEN, 200); } S = null; }
function fiveBusy() { return !!(DS.fiveLive && DS.fiveLive.busy()); }
function clearPub(ms) { setTimeout(function () { if (!S && !fiveBusy() && NET) NET.pub(null); }, ms || 0); }
function quiet() {
  var g = DS.G; if (!(g && g.save && g.sim && !g.scn && !g.ending && !g.sim.combat) || (DS.arenaCan && DS.arenaCan())) return false;
  return !document.querySelector('#app .ov.arena:not(.ghost), #app .ov.story:not(.ghost), #app .ov.lvov:not(.ghost), #app .ov.hllov:not(.ghost), #app .ov.fv-fight:not(.ghost)');      // 연무장 · 이야기 · 도전장이 떠 있으면 묻는 창이 가려진다
}
function sane(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  if (['ask', 'hold', 'ok', 'no', 'run', 'end', 'bye', 'void'].indexOf(o.st) < 0) return null;
  if (typeof o.k !== 'string' || !/^[a-z0-9]{6,16}$/.test(o.k)) return null;
  return o;
}
function onState(from, raw) {
  var o = sane(raw), me = meId(); from = okId(from);
  if (from && me && from !== me && DS.watchHear) { try { DS.watchHear(from, raw, STALE); } catch (x) { if (DS.DEBUG) throw x; } }      // 구경 청 · 장면 (watch.js 가 스스로 거른다)
  if (from && me && from !== me && raw && raw.to === me && raw.st === 'five' && DS.fiveLive) {
    if (!S && !HELD) DS.fiveLive.hear(from, raw, STALE);
    return;
  }
  if (fiveBusy() || !o || !from || !me || from === me || o.to !== me) return;
  var n = +o.n || 0, key = from + ':' + o.k; if (SEEN[key] != null && n <= SEEN[key]) return; SEEN[key] = n;
  if (o.st === 'ask') return onAsk(from, o);
  if (HELD && HELD.from === from && HELD.o.k === o.k && o.st === 'bye') { dropHeld(); clearPub(); return; }
  if (!S || S.id !== from || S.k !== o.k) return;
  S.lastIn = nowMs();
  if (o.st === 'no') {      // 거절은 답을 기다리는 동안에만 듣는다 (싸우는 중에 온 것은 버린다)
    if (S.st !== 'ask') return;
    var why = o.why === 'busy' ? T.busy : o.why === 'ver' ? T.ver : T.refused; closeAsk(); endSession(); clearPub(); A('deny'); U().toast(why, 3600); return;
  }
  if (o.st === 'hold') { if (S.st === 'ask' && !S.held) { S.held = 1; S.left = Math.round((LV.hold + LV.ask) / 1000); var hp = S.ov && S.ov.querySelector('.lvheld'); if (hp) hp.hidden = false; } return; }      // 상대가 싸우는 중이다: 끝나면 물어본다
  if (o.st === 'ok') { if (S.role === 'host' && S.st === 'ask') onOk(o); return; }
  if (o.st === 'void') { if (S.st === 'run' || S.st === 'wait') voidOut(false); return; }
  if (o.st === 'bye') return onBye();
  if ((o.st === 'run' || o.st === 'end') && (S.st === 'wait' || S.st === 'run')) {
    var sess = S;
    if (sess.role === 'guest' && sess.st === 'wait' && (o.sd | 0) > 0) { sess.off = !!(sess.off && o.of); startDuel(o.sd | 0); if (S !== sess) return; }
    if (sess.st !== 'run') return;
    if (o.so && sess.core && !sess.core.solo) { sess.core.goSolo(); U().toast(T.lostT, 3600); }      // 상대가 따로 가기로 했다: 나도 따로 간다 (어긋난 것으로 치지 않는다)
    if (sess.core) sess.core.take(o, performance.now()); else if (!o.so) sess.early = o; else sess.soloEarly = 1;
    if (o.st === 'end') sess.peerEnd = { w: o.w === 'arB' ? 'arB' : 'arA' };
  }
}
function famOfPeer(p) { return p.fam || '상대'; }
function rowPt(id, mine) { var r = DS.hallRowOf ? DS.hallRowOf(id) : null; return r ? r.pt : mine; }      // 상대의 점수는 전당 문서의 것만 믿는다 (없으면 나와 같다고 친다)

DS.liveAsk = function (id) {
  var H = HL(), me = H && H.me(); id = okId(id);
  if (!me) { A('deny'); U().toast(T.needChamp); return false; }
  if (S || fiveBusy()) { A('deny'); U().toast(T.inUse); return false; }
  var why = DS.arenaCan ? DS.arenaCan() : null; if (why) { A('deny'); U().toast(why); return false; }
  if (!id || id === meId() || !net() || NET.err === 'denied') { A('deny'); U().toast(NET && NET.err === 'denied' ? T.dbNo : T.needNet); return false; }
  var k = Math.random().toString(36).slice(2, 12).replace(/[^a-z0-9]/g, '0'); while (k.length < 8) k += '0';
  var row = DS.hallRowOf ? DS.hallRowOf(id) : null, who = DS.hallFam ? DS.hallFam(row || { id: id }) : '', of = 1;
  try { if (row && row.champ) { var c0 = DS.hallCan(sv(), id); of = c0.ok && !c0.off && c0.left > 0 ? 0 : 1; } } catch (x) {}      // 내 쪽에서 보아 연습이면 미리 알린다 (횟수가 다 찬 것은 받는 쪽도 안다)
  if (me.fr) of = 0;
  S = { id: id, k: k, role: 'host', st: 'ask', lastIn: nowMs(), who: who || '상대' };
  pub({ st: 'ask', to: id, k: k, c: me.c, pt: me.pt, al: me.al, of: of });
  S.left = Math.round(LV.ask / 1000);
  var ov = U().overlay('<div class="result lvask"><h2>' + T.title + '</h2><p>' + esc(T.asking(S.who)) + '</p><p class="lvheld" hidden>' + T.held + '</p><p class="lvwait"><i class="lvdot"></i>' + T.waitAns + ' <b class="num">' + S.left + '</b></p><button class="btn wide" data-close>' + T.cancel + '</button></div>', 'modal center lvov');
  S.ov = ov; ov.classList.add('nodismiss'); A('open');
  S.iv = setInterval(function () { if (!S || S.ov !== ov) return; var left = --S.left, b = ov.querySelector('.lvwait b'); if (b) b.textContent = Math.max(0, left); if (left <= 0 && S.st === 'ask') { closeAsk(); endSession(); clearPub(); A('deny'); U().toast(T.noAns, 3600); } }, 1000);
  ov.onclose = function () { if (S && S.st === 'ask' && S.ov === ov) { var bid = S.id, bk = S.k; endSession(); pub({ st: 'bye', to: bid, k: bk }); clearPub(2500); } };      // 청을 거둔다 (상대의 묻는 창도 닫힌다)
  return true;
};
function closeAsk() { if (S && S.ov) { var o = S.ov; S.ov = null; try { o.onclose = null; o.close(); } catch (x) {} } }

var HELD = null;
function dropHeld() { if (HELD) clearInterval(HELD.iv); HELD = null; }
function hold(from, o, fam) {
  var h = HELD = { from: from, o: o, till: nowMs() + LV.hold };
  pub({ st: 'hold', to: from, k: o.k }); A('open'); U().toast(T.heldMe(fam || '누군가'), 4200);
  h.iv = setInterval(function () {
    if (HELD !== h) { clearInterval(h.iv); return; }
    if (S || nowMs() > h.till) { dropHeld(); if (!S) { DONE_K[o.k] = 1; pub({ st: 'no', to: from, k: o.k, why: 'busy' }); clearPub(3000); } return; }
    if (quiet()) { dropHeld(); onAsk(from, o); }
  }, 400);
}
DS.liveHeld = function () { return HELD ? { from: HELD.from } : null; };      // 시험

function onAsk(from, o) {
  var H = HL(), me = H && H.me(), t = nowMs();
  if (DONE_K[o.k]) return;
  if (STALE) { DONE_K[o.k] = 1; return; }
  if (S && S.st === 'ask' && S.id === from) {      // 서로 같은 때에 청했다: 번호가 앞서는 쪽이 방장으로 남고, 다른 쪽은 제 청을 거두고 받는다
    if (meId() < from) return;
    closeAsk(); endSession(); onAsk.both = 1;
  } else if (S) return;      // 다른 일을 하는 중: 답하지 않는다 (청한 쪽이 기다리다 거둔다)
  else if (MUTE[from] > t || t - LASTP < 4000) { DONE_K[o.k] = 1; return; }      // 방금 거절한 사람 · 잇달아 뜨는 창
  var reply = function (why) { onAsk.both = 0; DONE_K[o.k] = 1; pub({ st: 'no', to: from, k: o.k, why: why }); clearPub(3000); };
  if (!me) { onAsk.both = 0; return; }
  if (String(o.v || '') !== String(DS.BUILD || '')) return reply('ver');
  var peer = H.peer(from, o.c, rowPt(from, me.pt), o.al, 'lvA'); if (!peer) return reply('bad');
  if (!quiet()) { if (HELD) return HELD.from === from ? undefined : reply('busy'); onAsk.both = 0; hold(from, o, peer.fam); return; }
  var can = H.can(peer), off = !!(can.off && o.of !== 0 && !me.fr);
  S = { id: from, k: o.k, role: 'guest', st: 'asked', lastIn: t, peer: peer, off: off };
  var accept = function () {
    var why = DS.arenaCan ? DS.arenaCan() : null, mine = HL().me();
    if (why || !mine) { if (why) { A('deny'); U().toast(why); } return false; }
    A('slam'); clearInterval(S.iv); closeAsk(); S.st = 'wait'; S.mine = mine; S.lastIn = nowMs();
    pub({ st: 'ok', to: from, k: o.k, c: mine.c, pt: mine.pt, al: mine.al, of: S.off ? 1 : 0 });
    S.tm = setTimeout(function () { if (S && S.st === 'wait' && S.k === o.k) { endSession(); clearPub(); U().toast(T.gone, 3200); } }, LV.wait);
    return true;
  };
  var decline = function () { if (S && S.st === 'asked' && S.k === o.k) { closeAsk(); endSession(); MUTE[from] = nowMs() + 60000; forget(MUTE, 100); reply('no'); } };
  if (onAsk.both) { onAsk.both = 0; if (!accept()) decline(); return; }      // 서로 청한 경우: 묻지 않고 받는다
  LASTP = t;
  var left = Math.round((LV.ask - 5000) / 1000);
  var ov = U().overlay('<div class="result lvask"><h2>' + T.title + '</h2><p>' + esc(T.asked(famOfPeer(peer), peer.row.name)) + '</p><p class="hint sm">' + esc(DS.hallJobName(peer.row)) + ' · 전투력 ' + (+peer.row.pow || 0).toLocaleString() + '</p><p class="lvrule ' + (off ? 'off' : 'pr') + '">' + (off ? T.off + ' ' + DS.HALL_TXT.stake(can.pw, can.pl) : T.pr) + '</p><p class="lvwait"><b class="num">' + left + '</b></p>' +
    '<div class="hlbtn2"><button class="btn" data-lv="no">' + T.no + '</button><button class="btn gold" data-lv="yes">' + T.yes + '</button></div></div>', 'modal center lvov');
  S.ov = ov; ov.classList.add('nodismiss'); A('open'); try { U().haptic(40); } catch (x) {}
  S.iv = setInterval(function () { left--; var b = ov.querySelector('.lvwait b'); if (b) b.textContent = Math.max(0, left); if (left <= 0) decline(); }, 1000);
  ov.addEventListener('click', function (e) {
    if (e.target.closest('[data-lv="no"]')) { A('cancel'); decline(); return; }
    if (!e.target.closest('[data-lv="yes"]') || !S || S.st !== 'asked') return;
    if (!accept()) decline();
  });
  ov.onclose = function () { if (S && S.st === 'asked' && S.ov === ov) decline(); };
}

function onOk(o) {
  var H = HL(), me = H.me(), peer = me && H.peer(S.id, o.c, rowPt(S.id, me.pt), o.al, 'lvB');
  clearInterval(S.iv); closeAsk();
  if (!peer || String(o.v || '') !== String(DS.BUILD || '')) { var id = S.id, k = S.k; endSession(); pub({ st: 'no', to: id, k: k, why: peer ? 'ver' : 'bad' }); clearPub(3000); A('deny'); U().toast(peer ? T.ver : T.badChamp, 3600); return; }
  S.peer = peer; S.mine = me; S.st = 'wait'; S.off = !!(H.can(peer).off && o.of);      // 공식 결투는 두 쪽이 모두 공식일 때만
  startDuel(1 + Math.floor(Math.random() * 60000));
}
function runState(extra) { var o = S.core ? S.core.out() : (S.role === 'host' ? { h: 0, ga: 0, c: [], x: [] } : { g: 0, ha: 0, c: [], x: [] }); o.st = 'run'; o.to = S.id; o.k = S.k; if (S.role === 'host') { o.sd = S.seed; o.of = S.off ? 1 : 0; } if (S.core && S.core.solo) o.so = 1; if (extra) for (var k in extra) o[k] = extra[k]; return o; }

function startDuel(seed) {
  var H = HL(), host = S.role === 'host', mine = host ? H.row(S.mine.c, 'lvA') : H.row(S.mine.c, 'lvB');
  mine.own = S.mine.al; S.peer.row.own = S.peer.fam;      // 「누구의 누구」
  var a = H.entry(host ? mine : S.peer.row, 'x:a', host), b = H.entry(host ? S.peer.row : mine, 'x:b', !host);
  var sess = S, can = H.can(S.peer); clearTimeout(S.tm); can.off = !!S.off;
  S.st = 'run'; S.seed = seed; S.can = can; S.lastIn = nowMs(); S.kindCfg = LV[net() && net().kind === 'db' ? 'db' : 'room'];
  if (DS.watchStop) DS.watchStop();      // 구경하던 중이면 먼저 닫는다
  var ok = !(DS.arenaCan && DS.arenaCan()) && quiet();
  if (ok) { H.start(S.peer, can); pub(runState()); }
  var last = null;
  var ov = !ok ? null : DS.arenaHallDuel({ a: a, b: b, seed: seed, note: T.noteHost + ' ' + (can.off ? DS.HALL_TXT.official + ' 결투.' : T.pr), live: hooks(sess),
    onDone: function (res) {
      if (sess.voided) return { win: false, off: false, 'void': 1 };
      var D = sess.D, w = D ? D.win : null, myWin = w === (host ? 'arA' : 'arB');
      if (sess.core && sess.peerEnd && !sess.core.solo && D && D.how !== 'out' && sess.peerEnd.w !== w) { sess.voided = 1; H.abort(); if (S === sess) pub({ st: 'void', to: sess.id, k: sess.k }); return { win: myWin, off: false, 'void': 1 }; }
      last = H.settle(sess.peer, can, myWin); sess.settled = 1;
      if (S === sess && D && D.how !== 'out') pub(runState({ st: 'end', w: w }));
      return last;
    },
    line: function (o) { return o && o['void'] ? T.resVoid : o && o.off ? DS.HALL_TXT.resOff(o.w, o.l, o.d, o.pt) : DS.HALL_TXT.resPr; }, back: DS.HALL_TXT.resBack,
    after: function () { if (S === sess) endSession(); if (!sess.settled) H.abort(); H.done(last); clearPub(1500); last = null; } });
  if (!ov) { sess.voided = 1; H.abort(); pub({ st: 'void', to: sess.id, k: sess.k }); if (S === sess) endSession(); clearPub(2500); U().toast(T.noOpen, 3600); return; }      // 싸움터를 열지 못했다 (그사이 다른 일이 생겼다): 무효
  sess.ov2 = ov;
}
function voidOut(tell) {
  if (!S) return; var sess = S;
  if (sess.voided || sess.settled) return;      // 이미 적은 판은 무르지 않는다
  sess.voided = 1;
  if (tell) pub({ st: 'void', to: sess.id, k: sess.k });
  HL().abort(); if (DS.arenaHallAbort) DS.arenaHallAbort();
  if (S === sess) endSession(); clearPub(1500);
  A('deny'); U().toast(T.voidT, 5200);
}
function onBye() {
  var sess = S; if (!sess) return;
  if (sess.st === 'ask' || sess.st === 'asked' || sess.st === 'wait') { closeAsk(); endSession(); clearPub(); U().toast(T.gone, 3200); return; }
  var D = sess.D; if (!D) { sess.byeEarly = 1; return; }
  if (!D.done) { D.win = sess.role === 'host' ? 'arA' : 'arB'; D.how = 'out'; D.done = true; U().toast(T.byeT, 3200); }
}


function Pad(side, solo) {
  var hudAt = 0, pend = {}, my = function (D) { return side === 'arB' ? D.B : D.A; };
  function bar(D, root) {
    var el = root.querySelector('.lvbar'); if (!el) return;
    var u = my(D), SKL = DS.SKILLS, h = '';
    (u.skills || []).forEach(function (id, i) { var K = SKL[id]; if (!K || K.ult || i > 11) return; h += '<button class="sy lvk" data-ar="lv" data-op="k" data-i="' + i + '"><b>' + esc(K.name) + '</b><small>&nbsp;</small></button>'; });
    if (u.ult && SKL[u.ult]) h += '<button class="sy lvk lvu" data-ar="lv" data-op="u"><b>' + T.ult + '</b><small>&nbsp;</small></button>';
    h += '<button class="sy lvk lva" data-ar="lv" data-op="a"><b>' + T.auto + '</b><small>&nbsp;</small></button>';
    h += solo ? '<button class="sy lvk" data-ar="pause"><b>Ⅱ</b><small>멈춤</small></button><button class="sy lvk" data-ar="tskip"><b>»</b><small>결과만</small></button>' : '<button class="sy lvk lvq" data-ar="lv" data-op="q"><b>' + T.quit + '</b><small>&nbsp;</small></button>';
    el.innerHTML = h; el.dataset.on = '1';
    var hp = root.querySelector('.ar-hp.' + (side === 'arA' ? 'L' : 'R') + ' b'); if (!solo && hp && !hp.dataset.me) { hp.dataset.me = '1'; hp.insertAdjacentHTML('beforeend', ' <i class="lvme">' + T.meTag + '</i>'); }
  }
  return {
    pend: pend,
    hud: function (D, root, now) {
      if (now - hudAt < 180) return false; hudAt = now;
      var el = root.querySelector('.lvbar'); if (!el) return false; if (!el.dataset.on) bar(D, root);
      var u = my(D), Lm = D.live[u.id], SKL = DS.SKILLS;
      el.querySelectorAll('.lvk[data-op]').forEach(function (b) {
        var op = b.dataset.op, sm = b.querySelector('small'), txt = '', on = false, dim = false;
        if (op === 'k') {
          var id = (u.skills || [])[+b.dataset.i], K = SKL[id], cd = u.cd && u.cd[id] > 0 ? Math.ceil(u.cd[id]) : 0, need = K ? DS.skMpU(u, K) : 0;
          on = u.rsv === id && D.picked[u.id] === id; dim = !!cd || (u.mp || 0) < need; txt = on ? T.rsv : cd ? T.cd(cd) : (u.mp || 0) < need ? T.noMp : need ? T.mp + ' ' + Math.round(need) : '';
        } else if (op === 'u') { var full = (u.uc || 0) >= 100; on = !!Lm.ult; dim = !full && !on; txt = on ? T.rsv : full ? '가득' : Math.floor(u.uc || 0) + '%'; b.classList.toggle('full', full); }
        else if (op === 'a') { on = !Lm.man; b.querySelector('b').textContent = Lm.man ? T.man : T.auto; txt = Lm.man ? T.toAuto : T.toMan; }
        else if (op === 'q') { b.classList.toggle('on', pend.q > now); return; }
        if (pend[op + (b.dataset.i || '')] > now) on = true;
        b.classList.toggle('on', on); b.classList.toggle('dim', dim && !on); if (sm && txt) sm.textContent = txt; else if (sm) sm.innerHTML = '&nbsp;';
      });
      return true;
    },
    press: function (t, D, send, ms) {
      if (D.done) return; var op = t.dataset.op, Lm = D.live[side], ok = false;
      if (op === 'k') { ok = send('k', +t.dataset.i, 0); pend['k' + t.dataset.i] = performance.now() + ms; }
      else if (op === 'u') { ok = send('u', 0, 0); pend.u = performance.now() + ms; }
      else if (op === 'a') { ok = send('a', Lm.man ? 1 : 0, 0); if (ok) U().toast(Lm.man === (ms ? 1 : 0) ? T.isAuto : T.isMan, 2200); }
      A(ok ? 'tap' : 'deny'); hudAt = 0;
    },
    tap: function (x, y, D, view, send) {
      if (D.done || !D.sim.inb(x, y)) return;
      if (send('m', x, y)) { A('tap'); try { view.float(x, y, T.move, '#9fd0ff', { dy: -6, life: 0.8, s: 0.9 }); } catch (e) {} }
    }
  };
}
DS.duelPad = { html: '<div class="lvbar"></div>', make: Pad };

function hooks(sess) {
  var pad = Pad(sess.role === 'host' ? 'arA' : 'arB'), pend = pad.pend;
  function ensure(D) {
    if (sess.core) return sess.core;
    sess.D = D; sess.core = new Core(sess.role, D, sess.kindCfg.dly);
    if (sess.early) { sess.core.take(sess.early, performance.now()); sess.early = null; }
    if (sess.soloEarly) sess.core.goSolo();
    if (sess.byeEarly) { D.win = sess.role === 'host' ? 'arA' : 'arB'; D.how = 'out'; D.done = true; }
    return sess.core;
  }
  function hud(D, root, now) {
    if (!pad.hud(D, root, now)) return;
    var cast = root.querySelector('.ar-tcast span');
    if (cast && sess.role === 'guest' && sess.core && !sess.core.solo && sess.core.tick > sess.core.hz && !D.done) { if (!sess.stall) sess.stall = now; if (now - sess.stall > 1200) cast.textContent = T.wait; } else sess.stall = 0;
  }
  function leave(D) {      // 내가 나간다: 진다
    if (D.done) return;
    if (S === sess) pub({ st: 'bye', to: sess.id, k: sess.k });
    D.win = sess.role === 'host' ? 'arB' : 'arA'; D.how = 'out'; D.done = true;
  }
  return {
    side: sess.role === 'host' ? 'arA' : 'arB',
    rps: function (a, id) { return !!(sess.core && sess.core.input('r', a, id)); },
    fun: function (op, a, b) { return !!(sess.core && sess.core.input(op, a, b)); },      // 8.1.0 필살 대결(g) · 한마디(e)
    ctlHtml: function () { return '<div class="lvbar"></div>'; },
    bar: function (D, root) { pad.hud(D, root, performance.now()); },
    begin: function (D) { var c = ensure(D); c.t0 = performance.now(); sess.lastPump = performance.now(); },
    pump: function (D, now, view, root) {
      var c = ensure(D), t = nowMs(), was = sess.lastPump; sess.lastPump = now;
      if (was && now - was > LV.lost && !D.done && !c.solo) { leave(D); U().toast(T.awayT, 5200); return []; }      // 내 화면이 오래 멈춰 있었다 (창을 내려 둠): 나간 것으로 친다
      var evs = c.pump(now);
      if (c.bad && !sess.voided) { voidOut(true); return evs; }
      var silent = sess.role === 'guest' && c.moved ? now - c.moved : t - sess.lastIn;      // 손님은 방장의 걸음이 나아가는지를 본다 (제자리 소식만 오는 것도 끊긴 것이다)
      if (!c.solo && !D.done && silent > LV.lost) { c.goSolo(); if (S === sess) pub(runState()); U().toast(T.lostT, 3600); }
      var gap = sess.role === 'guest' && !c.gq.length ? sess.kindCfg.ghb : sess.kindCfg.hb;      // 손님은 낼 명령이 없으면 드문드문 (살아 있다는 표시와 견줌 값만)
      if (!sess.pubAt || t - sess.pubAt >= gap) { sess.pubAt = t; if (S === sess && !c.solo) pub(runState()); }
      try { hud(D, root, now); } catch (x) { if (DS.DEBUG) throw x; }
      return evs;
    },
    click: function (t, D) {
      var c = sess.core; if (!c || D.done) return;
      if (t.dataset.op === 'q') { if (pend.q > performance.now()) { DS.arenaClose(); return; } pend.q = performance.now() + 3000; A('deny'); U().toast(T.quitAsk, 2600); return; }
      pad.press(t, D, function (op, a, b) { return c.input(op, a, b); }, c.dly * LV.tick + 300);
    },
    tap: function (x, y, D, view) { var c = sess.core; if (c) pad.tap(x, y, D, view, function (op, a, b) { return c.input(op, a, b); }); },
    leave: leave
  };
}
DS.liveState = function () { return S ? { st: S.st, role: S.role, id: S.id, k: S.k, tick: S.core ? S.core.tick : 0, hz: S.core ? S.core.hz : 0, solo: !!(S.core && S.core.solo), bad: S.core ? S.core.bad : '', seed: S.seed || 0, off: !!S.off } : null; };
DS.liveInput = function (op, a, b) { return !!(S && S.core && S.core.input(op, a, b)); };      // 시험
DS.liveDbg = function () { return S; };      // 시험
DS.liveReset = function () { MUTE = {}; LASTP = 0; };      // 시험: 방금 거절한 사람 · 잇달아 뜨는 창의 막음을 푼다

setTimeout(function () { DS.liveListen(); setInterval(DS.liveListen, 20000); }, 9000);
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.DUEL_PACE = 0.5;
var R = DS.RPS = { at: [0.7, 0.4, 0.1], step: 0.2, dmg: 0.1, gain: 30, loss: 20, mp: 0.15, wait: 6, foe: 0.9, show: 2.3, showDraw: 1.7, gap: 2.5, again: 2, names: ['가위', '바위', '보'] };

var HT = DS.DUEL_HP = { mul: 10, every: 12, max: 20, tmax: 150 };

var GR = DS.DUEL_GRIT = { pull: [0.7, 0.7, 0.35], cap: 1.6 };
DS.duelGrit = function (a, b) {
  var p = [0, 0]; try { p = [Math.max(1, Math.round(DS.power(a))), Math.max(1, Math.round(DS.power(b)))]; } catch (x) { return [1, 1]; }
  var gap = Math.abs((a.tier || DS.tierOfL(a.L)) - (b.tier || DS.tierOfL(b.L))), e = GR.pull[gap] || 0, lo = p[0] < p[1] ? 0 : 1, F = Math.round(100 * Math.min(GR.cap, Math.pow(p[1 - lo] / p[lo], e))) / 100;
  return F < 1.03 ? [1, 1] : lo ? [1, F] : [F, 1];
};



var MV = DS.DUEL_MOVE = { regen: 0.012, again: 7, foot: [2.2, 3.8], back: 0.35, refund: 14,
  turn: 5, give: 4.5 };      // turn: 이 틈마다 아직 안 쓴 기술을 하나 골라 꺼낸다 (큰 기술부터 돌아가며) · give: 이만큼 기다려도 못 쓰면 거둔다

DS.rpsWin = function (a, b) { return a === b ? 0 : (a - b + 3) % 3 === 1 ? 1 : -1; };
DS.moPct = function (n) { var p = Math.round(n * R.step * 100); return (p > 0 ? '+' : p < 0 ? '-' : '') + Math.abs(p) + '%'; };

DS.rpsAttach = function (D, o) {
  var sim = D.sim, step0 = D.step, run0 = D.run, hurt0 = sim.hurt, hash0 = D.hash, cmd0 = D.cmd;
  [D.A, D.B].forEach(function (u) { u.mhp = u.hp = Math.round(u.mhp * HT.mul); u.hpK = HT.mul; }); D.tmax = HT.tmax;
  var gr = o.ab ? DS.duelGrit(o.ab[0], o.ab[1]) : [1, 1]; D.grit = { arA: gr[0], arB: gr[1] }; [D.A, D.B].forEach(function (u) { var f = D.grit[u.id]; if (f > 1) u.mhp = u.hp = Math.round(u.mhp * f); });
  D.heat = function () { return Math.min(HT.max, 1 + Math.floor(sim.t / HT.every)); };
  D.mo = { arA: 0, arB: 0 }; D.rn = 0; D.rps = null; D.wt = 0; D.rnAt = 0;

  D.promptAt = 0;
  D.restPrompt = function () { D.promptAt = D.wt + 6; }; D.rlog = [];
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  sim.hurt = function (v, dmg, src, ho) {
    var w = side(src), n = w && w !== side(v) ? D.mo[w] : 0;
    if (w && w !== side(v) && dmg > 0) dmg = Math.max(1, Math.round(dmg * (1 + R.dmg * n) * D.heat() * D.grit[w]));
    return hurt0.call(this, v, dmg, src, ho);
  };

  function shift(u, d) {
    var n = D.mo[u.id]; u.spd = u.spd / (1 + R.step * n) * (1 + R.step * (n + d)); D.mo[u.id] = n + d;
    u.gauge = Math.max(0, Math.min(100, u.gauge + (d > 0 ? R.gain : -R.loss))); if (d > 0 && u.mmp) u.mp = Math.min(u.mmp, u.mp + Math.round(u.mmp * R.mp));
  }
  sim.vs = true;      // 고유기를 두 편이 저마다 쓴다 (second.js)
  var foot = { arA: 1.5, arB: 2.2 }, think0 = sim.think;
  function dist(x, y, f) { return Math.abs(x - f.x) + Math.abs(y - f.y); }
  function step(u) {      // 발놀림 하나. true = 이번 생각은 걸음에 썼다
    if (u.order && u.order.foot) { if (sim.runOrder(u)) return true; u.order = null; u.holdT = 0; }
    if (sim.t < foot[u.id] || u.order || (u.rsv && u.gauge > 40) || u.saving || u.gauge < 24 || (D.live && D.live[u.id].man && u.holdT > sim.t)) return false;      // 직접 고를 때도 발놀림은 스스로 한다 (찍은 자리에 막 섰으면 지킨다)
    var f = u === D.A ? D.B : D.A, far = sim.reach(u), d = dist(u.x, u.y, f), dz = sim.dz && sim.dz[u.side], list, i, x, y, k, C = [], want;
    foot[u.id] = sim.t + MV.foot[0] + sim.rand() * (MV.foot[1] - MV.foot[0]);
    if (d > far + 1) return false;      // 아직 다가가는 중이다
    var back = far > 1 || sim.rand() < MV.back; list = sim.flood(u, 4);
    for (i = 0; i < list.length; i++) {
      k = list[i]; x = k % sim.w; y = (k - x) / sim.w; if (sim.occ[k] || (dz && dz[k]) || (x === u.x && y === u.y)) continue; want = dist(x, y, f);
      if (far > 1 ? want >= Math.max(2, far - 1) && want <= far && want >= d : back ? want >= 2 && want <= 3 : want === 1) C.push([x, y]);
    }
    if (!C.length) return false;
    C = C[Math.min(C.length - 1, Math.floor(sim.rand() * C.length))]; u.order = { t: 'move', x: C[0], y: C[1], foot: 1 }; u.gauge = Math.min(100, u.gauge + MV.refund);
    if (sim.runOrder(u)) return true; u.order = null; return false;
  }
  var show = { arA: { t: 3, n: {}, k: null, at: 0 }, arB: { t: 4.5, n: {}, k: null, at: 0 } };
  function turn(u) {      // 가진 기술을 돌아가며 꺼낸다: 덜 쓴 것 먼저, 같으면 앞의 것(높은 단의 큰 기술)
    var w = show[u.id], pk = D.picked; if (pk && pk[u.id] && u.rsv !== pk[u.id]) pk[u.id] = null;      // 고른 기술을 썼다
    if (pk && pk[u.id] && w.k === pk[u.id]) w.k = null;
    if (D.live && D.live[u.id].man) return;
    if (w.k && (u.rsv !== w.k || sim.t - w.at > MV.give)) { if (u.rsv === w.k) { sim.reserve(u.id, null); w.n[w.k] = (w.n[w.k] || 0) + 1; } w.k = null; w.t = sim.t + MV.turn * 0.5; }
    if (w.k || u.rsv || sim.t < w.t) return;
    var best = null; (u.skills || []).forEach(function (id) { var K = DS.SKILLS[id]; if (!K || K.ult || u.cd[id] > 0 || (u.mp || 0) < DS.skMpU(u, K)) return; if (best == null || (w.n[id] || 0) < (w.n[best] || 0)) best = id; });
    if (best == null) { w.t = sim.t + 1; return; }
    w.k = best; w.at = sim.t; w.t = sim.t + MV.turn; sim.reserve(u.id, best);
  }
  sim.think = function (u) { if ((u === D.A || u === D.B) && !D.done) { turn(u); if (step(u)) return; } return think0.call(this, u); };
  function open(k) { D.rps = { n: D.rn, k: k, id: D.rn * 10 + k, t: 0, pick: { arA: null, arB: null }, res: null, wait: R.wait }; }
  function limit(s) { if (D.fast) return 0; if (o.live) return R.wait;      // 7.4.0: 자동으로 싸워도 손은 사람이 고른다. 신호가 오가는 시간까지 넉넉히 (전에는 자동이면 3초였다)
    return s === o.me ? R.wait : R.foe; }
  function tick(w) {
    var q = D.rps; q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) { q.pick[s] = Math.min(2, Math.floor(sim.rand() * 3)); q.self = q.self || {}; q.self[s] = 1; } });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = DS.rpsWin(q.pick.arA, q.pick.arB); q.t = 0; D.rlog.push([q.n, q.pick.arA, q.pick.arB, q.res]);
      if (q.res) { shift(D.A, q.res * (D.rpsK || 1)); shift(D.B, -q.res * (D.rpsK || 1)); }
      return;
    }
    if (!D.fast && q.t < (q.res ? R.show : R.showDraw) - 1e-6) return;
    if (!q.res && q.k < R.again) open(q.k + 1); else { D.rps = null; D.rnAt = sim.t + R.gap; D.restPrompt(); }
  }

  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (D.rps && !D.done) { tick(wall); return sim.drain(); }
    if (!D.done) D.wt += wall;
    var was = sim.t, ev = step0(dt, one), el = sim.t - was;
    if (el > 0) [D.A, D.B].forEach(function (u) { if (u.mmp && u.mp < u.mmp && !D.ko) u.mp = Math.min(u.mmp, u.mp + u.mmp * MV.regen * (1 + R.step * D.mo[u.id]) * el); });
    ev.forEach(function (e) { var u = e.t === 'skill' && !e.item && (e.id === 'arA' ? D.A : e.id === 'arB' ? D.B : null), K = u && DS.SKILLS[e.sk]; if (K && !K.ult) { show[u.id].n[e.sk] = (show[u.id].n[e.sk] || 0) + 1; u.cd[e.sk] = Math.max(u.cd[e.sk] || 0, MV.again); } });
    if (!D.done && !D.ko && !D.clash && D.wt >= D.promptAt && D.rn < R.at.length && sim.t >= D.rnAt && Math.min(D.A.hp / D.A.mhp, D.B.hp / D.B.mhp) <= R.at[D.rn]) { D.rn++; open(0); }
    return ev;
  };
  D.run = function (max) { D.fast = 1; return run0(max); };

  D.rpsPick = function (s, a, id) {
    var q = D.rps; a |= 0; if (!q || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false;
    q.pick[s] = a; return true;
  };
  if (cmd0) D.cmd = function (s, op, a, b) { return op === 'r' ? !D.done && D.rpsPick(s === 'arB' ? 'arB' : 'arA', a, b) : cmd0(s, op, a, b); };
  if (hash0) D.hash = function () {
    var h = hash0(), q = D.rps;
    [D.rn, Math.round(D.promptAt * 1000), D.mo.arA, q ? q.id : -1, q ? Math.round(q.t * 20) : 0, q && q.pick.arA != null ? q.pick.arA : 7, q && q.pick.arB != null ? q.pick.arB : 7].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; });
    return h;
  };
  if (DS.duelFun) DS.duelFun(D, o);      // 8.1.0 필살 대결 · 싸움터 뽑기 · 한마디 (duelfun.js)
  return D;
};

if (typeof document === 'undefined' || !DS.ui) return;

var U = DS.ui, esc = U.esc, T = { head: '가위바위보!', sub: '이기면 행동력과 마나가 빨리 찬다', wait: '상대가 고르는 중', win: '이겼다!', lose: '졌다!', draw: '비겼다! 한 번 더!', drawEnd: '비겼다! 그대로 싸운다!', mo: '기세' };
function A(k) { try { U.A(k); } catch (x) {} }

function hand(i) {
  var O = 'stroke="#2a1a10" stroke-width="4" stroke-linejoin="round"', S = 'fill="#ffd9a8"', D2 = 'fill="#f0b676"', cuff = '<path d="M30 78h40v14H30z" fill="#b8324a" ' + O + '/><path d="M30 84h40" stroke="#ffd75e" stroke-width="4"/>', f = function (x, y, h, r) { return '<rect x="' + x + '" y="' + y + '" width="14" height="' + h + '" rx="7" ' + S + ' ' + O + (r ? ' transform="rotate(' + r + ' ' + (x + 7) + ' ' + (y + h) + ')"' : '') + '/>'; };
  var palm = '<rect x="24" y="42" width="52" height="40" rx="15" ' + S + ' ' + O + '/>', fing = '';
  if (i === 2) fing = f(22, 12, 42, -8) + f(36, 4, 46, -2) + f(51, 5, 46, 3) + f(65, 14, 40, 10) + palm + '<rect x="70" y="42" width="14" height="32" rx="7" ' + S + ' ' + O + ' transform="rotate(38 77 74)"/>';
  else if (i === 0) fing = f(30, 5, 48, -14) + f(54, 5, 48, 14) + palm + '<rect x="28" y="52" width="24" height="15" rx="7" ' + D2 + ' ' + O + '/><rect x="50" y="52" width="24" height="15" rx="7" ' + D2 + ' ' + O + '/>';
  else fing = palm + '<rect x="21" y="32" width="16" height="30" rx="8" ' + S + ' ' + O + '/><rect x="35" y="28" width="16" height="32" rx="8" ' + S + ' ' + O + '/><rect x="49" y="28" width="16" height="32" rx="8" ' + S + ' ' + O + '/><rect x="63" y="32" width="16" height="29" rx="8" ' + S + ' ' + O + '/><rect x="26" y="56" width="38" height="15" rx="7.5" ' + D2 + ' ' + O + '/>';
  return '<svg viewBox="0 0 100 96" aria-hidden="true">' + fing + cuff + '</svg>';
}
DS.rpsHand = hand;

DS.rpsView = function (st) {
  var D = st.D, root = st.root, me = st.me, th = me === 'arA' ? 'arB' : 'arA', q = D.done ? null : D.rps, el = root.querySelector('.ar-rps'), stage = root.querySelector('.ar-stage'); if (!stage || !D.mo) return;
  ['arA', 'arB'].forEach(function (s) {
    var c = stage.querySelector('.ar-mo.' + (s === 'arA' ? 'L' : 'R')); if (!c) { c = document.createElement('em'); c.className = 'ar-mo ' + (s === 'arA' ? 'L' : 'R'); c.hidden = true; stage.appendChild(c); }
    var n = q && q.res && q.t < 0.8 ? c._n || 0 : D.mo[s]; if (c._n === n) return; c._n = n; c.hidden = !n; c.classList.toggle('up', n > 0); c.textContent = T.mo + ' ' + DS.moPct(n);
    c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop');
    if (n && st.view) { var u = s === 'arA' ? D.A : D.B; try { st.view.float(u.x, u.y, T.mo + ' ' + DS.moPct(n), n > 0 ? '#ffd75e' : '#8fb4e8', { dy: -22, life: 1.8, s: 1.2 }); } catch (x) {} }
  });
  heatView(st, stage);
  if (!q) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.className = 'ar-rps' + (U.calm && U.calm() ? ' calm' : ''); stage.appendChild(el); }
  var mine = q.pick[me], pend = st.pend && st.pend.id === q.id ? st.pend.a : null, sig = q.id + ':' + (q.res == null ? 'c' : 'r');
  if (el._sig !== sig) {
    el._sig = sig; el._shown = 0; el.classList.toggle('res', q.res != null);
    if (q.res == null) {
      if (st.fresh) st.fresh();
      el.innerHTML = '<div class="rp-c"><small class="rp-n">' + T.mo + ' 싸움 ' + q.n + '/' + R.at.length + '</small><h3>' + (q.k ? '다시 ' : '') + T.head + '</h3><p>' + T.sub + '</p><i class="rp-bar"><u></u></i><div class="rp-b">' +
        R.names.map(function (n, i) { return '<button data-ar="rps" data-p="' + i + '" data-id="' + q.id + '" aria-label="' + n + '">' + hand(i) + '<b>' + n + '</b></button>'; }).join('') + '</div><p class="rp-w" hidden>' + T.wait + '</p></div>';
      A(q.k ? 'tap' : 'slam'); try { U.haptic(25); } catch (x) {}
    } else {
      var r = me === 'arA' ? q.res : -q.res, L = q.pick.arA, Rr = q.pick.arB;
      el.innerHTML = '<div class="rp-c"><div class="rp-v"><span class="rp-h L"><i class="rp-f">' + hand(1) + '</i><i class="rp-o">' + hand(L) + '</i><b>' + esc(st.name('arA')) + '</b><small>' + R.names[L] + '</small></span><i class="rp-x">VS</i><span class="rp-h R"><i class="rp-f">' + hand(1) + '</i><i class="rp-o">' + hand(Rr) + '</i><b>' + esc(st.name('arB')) + '</b><small>' + R.names[Rr] + '</small></span></div>' +
        '<h3 class="rp-r ' + (r > 0 ? 'w' : r < 0 ? 'l' : 'd') + '">' + (r > 0 ? T.win : r < 0 ? T.lose : q.k < R.again ? T.draw : T.drawEnd) + '</h3>' + (r ? '<p class="rp-g ' + (r > 0 ? 'w' : 'l') + '">내 기세 ' + DS.moPct(r * (D.rpsK || 1)) + '<small>' + (r > 0 ? '행동력 +' + R.gain + ', 마나 +' + Math.round(R.mp * 100) + '%' : '행동력 -' + R.loss) + ' · 지금 기세 ' + (DS.moPct(D.mo[me]) || '0%') + '</small></p>' : '') + '</div>';
      el.dataset.r = r; A('tap');
    }
  }
  if (q.res == null) {
    var b = el.querySelector('.rp-bar u'), m = mine != null ? mine : pend; if (b) b.style.width = Math.max(0, 100 - q.t / q.wait * 100).toFixed(1) + '%';
    if (el._m !== q.id + ':' + m) { el._m = q.id + ':' + m; el.querySelectorAll('[data-p]').forEach(function (x) { x.classList.toggle('on', m != null && +x.dataset.p === m); x.classList.toggle('off', m != null && +x.dataset.p !== m); }); var w = el.querySelector('.rp-w'); if (w) w.hidden = m == null; }
  } else if (!el._shown && q.t > (el.classList.contains('calm') ? 0 : 0.72)) {
    el._shown = 1; el.classList.add('hit'); var r2 = +el.dataset.r; A(r2 > 0 ? 'win' : r2 < 0 ? 'deny' : 'tap'); try { U.haptic(r2 ? 45 : 15); } catch (x) {}
    if (st.view && r2) { st.view.shake = Math.max(st.view.shake || 0, 0.3); }
    if (st.say) st.say(r2 ? st.name(r2 > 0 ? me : th) + ' 쪽이 가위바위보를 이겼습니다. 기세가 넘어갑니다.' : '비겼습니다. 숨 막히는 눈치 싸움입니다.');
  } else if (q.res != null && q.t <= 0.05 && el._shown) { el._shown = 0; el.classList.remove('hit'); }
};

function heatView(st, stage) {
  var D = st.D, h = D.heat ? D.heat() : 1, c = stage.querySelector('.ar-heat'); if (c && c._h === h) return;
  if (!c) { c = document.createElement('div'); c.className = 'ar-heat'; c.innerHTML = '<i></i><em hidden></em><b></b>'; stage.appendChild(c); }
  var was = c._h || 1; c._h = h; var e = c.querySelector('em'), b = c.querySelector('b'); e.hidden = h < 2; e.textContent = '열기 ' + h + '배';
  c.style.setProperty('--h', Math.min(1, (h - 1) / 7).toFixed(2)); if (h <= was || D.done) return;
  b.textContent = '열기 ' + h + '배!'; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); e.classList.remove('on'); void e.offsetWidth; e.classList.add('on');
  A(h > 4 ? 'crit' : 'slam'); try { U.haptic(20); } catch (x) {} if (st.view && !(U.calm && U.calm())) st.view.shake = Math.max(st.view.shake || 0, 0.18 + Math.min(0.25, h * 0.03));
  if (st.say) st.say(h === 2 ? '싸움이 달아오릅니다! 이제부터 서로 두 배로 아픕니다!' : h < 5 ? '열기 ' + h + '배! 한 대 한 대가 무거워집니다!' : '열기 ' + h + '배! 이제 한 방이면 뒤집힙니다!');
}
var css = document.createElement('style'); css.id = 'rpCss';
css.textContent = '.ar-mo{position:absolute;top:8px;z-index:3;padding:3px 10px;border-radius:13px;font:700 14px/20px var(--f-ui);font-style:normal;color:#cfe0ff;background:rgba(24,36,66,.88);box-shadow:inset 0 0 0 2px #5f7fb8}.ar-mo.L{left:8px}.ar-mo.R{right:8px}#app .ar-stage .ar-mo.up{color:#2a1a05;background:linear-gradient(#ffe48a,#f2a93b);box-shadow:0 0 14px rgba(255,190,70,.75),inset 0 0 0 2px #fff3c4}.ar-mo.pop{animation:rpPop .45s cubic-bezier(.3,1.7,.5,1)}@keyframes rpPop{from{transform:scale(1.9)}to{transform:none}}' +
  '.ar-rps{position:absolute;inset:0;z-index:6;display:grid;place-items:center;padding:12px;background:radial-gradient(circle at 50% 45%,rgba(60,24,70,.72),rgba(8,6,16,.9));animation:rpIn .18s ease-out;font-family:var(--f-ui)}@keyframes rpIn{from{opacity:0}to{opacity:1}}' +
  '.rp-c{width:100%;max-width:420px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.rp-c h3{margin:0;border:0;padding:0;font-size:32px;line-height:40px;color:#ffd75e;text-shadow:0 3px 0 #2a1c05,0 0 18px rgba(255,215,94,.5);animation:rpPop .35s cubic-bezier(.3,1.6,.5,1)}.rp-c h3::before,.rp-c h3::after{display:none}.rp-n{padding:2px 12px;border-radius:12px;background:#7a2438;color:#ffe9c0;font-size:14px;line-height:22px;font-weight:700}.rp-c p{margin:0;font-size:15px;line-height:21px;color:#e8e0f2}' +
  '.rp-bar{display:block;width:min(100%,300px);height:10px;border-radius:5px;overflow:hidden;background:rgba(0,0,0,.5);box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}.rp-bar u{display:block;height:100%;background:linear-gradient(90deg,#ff7a4a,#ffd75e)}' +
  '.rp-b{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.rp-b button{min-height:128px;display:grid;justify-items:center;align-content:center;gap:4px;padding:8px 4px;border-radius:14px;border:2px solid #d9a94a;background:linear-gradient(180deg,#4a2f63,#291a3e);color:var(--bone);transition:transform .12s,opacity .15s}.rp-b button:active{transform:scale(.95)}.rp-b svg{width:min(78px,100%);height:auto}.rp-b b{font-size:18px;line-height:24px}.rp-b .on{transform:translateY(-6px) scale(1.04);border-color:#fff3c4;box-shadow:0 0 20px rgba(255,215,94,.7)}.rp-b .off{opacity:.35}' +
  '.rp-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:6px}.rp-h{position:relative;min-width:0;display:grid;justify-items:center;gap:2px}.rp-h i{display:block;width:min(120px,calc(var(--vw,1vw)*34))}.rp-h svg{width:100%;height:auto;display:block}.rp-h b{max-width:100%;font-size:15px;line-height:20px;word-break:keep-all;overflow-wrap:anywhere}.rp-h small{font-size:15px;line-height:20px;font-weight:700;color:#ffd75e;visibility:hidden}.rp-o{display:none!important}.rp-x{font-style:normal;font-weight:700;font-size:20px;color:#ff8f7a}.rp-h.R svg{transform:scaleX(-1)}' +
  '.ar-rps.res .rp-f{animation:rpShake .24s ease-in-out 3 alternate}@keyframes rpShake{from{transform:translateY(6px)}to{transform:translateY(-22px)}}.ar-rps.hit .rp-f{display:none}.ar-rps.hit .rp-o{display:block!important;animation:rpPop .3s cubic-bezier(.3,1.7,.5,1)}.ar-rps.hit .rp-h small{visibility:visible}.rp-r,.rp-g{visibility:hidden}.ar-rps.hit .rp-r,.ar-rps.hit .rp-g{visibility:visible;animation:rpPop .35s cubic-bezier(.3,1.7,.5,1)}.rp-c .rp-r.l{color:#9fc0f2;text-shadow:0 3px 0 #0a1430}.rp-c .rp-r.d{color:#fff}.rp-c .rp-g{font-size:20px;line-height:26px;font-weight:700;color:#ffe48a}.rp-c .rp-g.l{color:#b9d0f5}.rp-g small{display:block;font-size:14px;line-height:20px;color:#d8d0e6;font-weight:400}' +
  '#app .ar-ic .ar-grit{margin:2px 0 0;padding:1px 10px;border-radius:11px;font:700 14px/20px var(--f-ui);color:#0c3a26;background:linear-gradient(#b8ffdc,#5fd6a0)}.ar-heat{position:absolute;inset:0;z-index:2;pointer-events:none;--h:0}.ar-heat i{position:absolute;inset:0;box-shadow:inset 0 0 90px 24px rgba(255,64,24,.75);opacity:var(--h);transition:opacity .6s}.ar-heat em{position:absolute;left:50%;top:8px;transform:translateX(-50%);padding:3px 10px;border-radius:13px;font:700 14px/20px var(--f-ui);font-style:normal;white-space:nowrap;color:#fff2d8;background:linear-gradient(#ff7a3c,#c22a1c);box-shadow:0 0 14px rgba(255,90,40,.7)}.ar-heat em.on{animation:htPop .5s cubic-bezier(.3,1.7,.5,1)}@keyframes htPop{from{transform:translateX(-50%) scale(1.8)}to{transform:translateX(-50%)}}.ar-heat b{position:absolute;left:0;right:0;top:24%;text-align:center;font:700 38px/46px var(--f-ui);color:#ffcf5a;text-shadow:0 3px 0 #5a0f08,0 0 22px rgba(255,90,30,.9);opacity:0}.ar-heat b.on{animation:htBig 1.3s ease-out}@keyframes htBig{0%{opacity:0;transform:scale(2.2)}18%{opacity:1;transform:none}70%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}' +
  '.ar-rps.calm,.ar-rps.calm *{animation:none!important}@media (prefers-reduced-motion:reduce){.ar-heat em.on{animation:none!important}.ar-rps,.ar-rps *,.ar-mo.pop{animation:none!important}}@media (max-height:640px){.rp-b button{min-height:96px}.rp-b svg{width:54px}.rp-h i{width:84px}}';
(document.head || document.documentElement).appendChild(css);
})();





var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var P = DS.DUELPICK = { on: true, me: 8, live: 9.5, foe: 1.4, show: 2.1 };
var CARD = DS.DUELCARD = [
  { k: 'blade', n: '날 선 칼', d: '주는 피해 +10%', c: '#ff8a5a', v: 0.10 },
  { k: 'wall', n: '두꺼운 방패', d: '받는 피해 10% 줄어듦', c: '#8fb8ff', v: 0.10 },
  { k: 'boots', n: '빠른 발', d: '행동력이 15% 빨리 참', c: '#7fe8c0', v: 0.15 },
  { k: 'spark', n: '불씨', d: '필살 게이지가 50% 빨리 참', c: '#ffb347', v: 0.5 },
  { k: 'grit', n: '뒷심', d: '체력이 절반 아래면 받는 피해 17% 줄어듦', c: '#c8a0ff', v: 0.17 },
  { k: 'leech', n: '피의 맹세', d: '준 피해의 9%만큼 체력 회복', c: '#ff6a8a', v: 0.09 },
  { k: 'rush', n: '선제공격', d: '처음 20초 동안 주는 피해 +30%', c: '#ffe45a', v: 0.30, t: 20 },
  { k: 'thorn', n: '가시 갑옷', d: '받은 피해의 10%를 돌려줌', c: '#9fd86a', v: 0.10 }
];

DS.duelCards = function (seed) {
  var L = CARD.map(function (c, i) { return { i: i, h: Math.imul(((seed | 0) + 13) ^ Math.imul(i + 1, 1540483477), 2654435761 | 0) >>> 0 }; });
  L.sort(function (a, b) { return a.h - b.h || a.i - b.i; }); return L.slice(0, 3).map(function (o) { return CARD[o.i]; });
};
DS.duelPick = function (D, o) {
  if (!P.on || D.pk) return D;
  var sim = D.sim, step0 = D.step, hurt0 = sim.hurt, hash0 = D.hash, cmd0 = D.cmd, on = { arA: null, arB: null }, back = false;
  var q = D.pk = { id: 1, t: 0, cards: DS.duelCards(D.seed), pick: { arA: null, arB: null }, res: null, over: false, on: on };
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  function limit(s) { return D.fast ? 0 : o.live ? P.live : s === o.me ? P.me : P.foe; }
  function tick(w) {
    q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) q.pick[s] = Math.floor(sim.rand() * 3) % 3; });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = q.pick.arA === q.pick.arB ? 'same' : 'ok'; q.t = 0;
      if (q.res === 'ok') { on.arA = q.cards[q.pick.arA]; on.arB = q.cards[q.pick.arB]; }
      return;
    }
    if (!D.fast && q.t < P.show - 1e-6) return;
    q.over = true; D.restPrompt();
  }
  sim.hurt = function (v, dmg, src, ho) {
    var a = side(src), b = side(v), foe = a && b && a !== b, ca = foe ? on[a] : null, cb = foe ? on[b] : null;
    if (!foe || !(dmg > 0) || back) return hurt0.call(this, v, dmg, src, ho);
    var m = 1; if (ca) { if (ca.k === 'blade') m *= 1 + ca.v; else if (ca.k === 'rush' && sim.t < ca.t) m *= 1 + ca.v; }
    if (cb) { if (cb.k === 'wall') m *= 1 - cb.v; else if (cb.k === 'grit' && v.hp < v.mhp * 0.5) m *= 1 - cb.v; }
    if (m !== 1) dmg = Math.max(1, Math.round(dmg * m));
    var h0 = v.hp, r = hurt0.call(this, v, dmg, src, ho), n = Math.max(0, h0 - v.hp), me = a === 'arA' ? D.A : D.B;
    if (n > 0 && !D.ko) {
      if (ca && ca.k === 'leech' && !me.dead) me.hp = Math.min(me.mhp, me.hp + n * ca.v);
      if (cb && cb.k === 'thorn' && !me.dead) { back = true; try { me.hp = Math.max(1, me.hp - n * cb.v); } finally { back = false; } }      // 가시로는 쓰러뜨리지 못한다
    }
    return r;
  };
  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (!q.over && !D.done) { D.wt += wall; tick(wall); return sim.drain(); }
    var was = [D.A, D.B].map(function (u) { return [u, u.gauge, u.uc || 0]; }), ev = step0(dt, one, wall);
    if (!D.done) was.forEach(function (p) {
      var u = p[0], c = on[u.id], n = u.gauge - p[1], m = (u.uc || 0) - p[2]; if (!c) return;
      if (c.k === 'boots' && n > 0) u.gauge = Math.min(100, u.gauge + n * c.v); else if (c.k === 'spark' && m > 0) u.uc = Math.min(100, u.uc + m * c.v);
    });
    return ev;
  };
  D.cardPick = function (s, a, id) { a |= 0; if (q.over || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false; q.pick[s] = a; return true; };
  if (cmd0) D.cmd = function (s, op, a, b) { return op === 'c' ? !D.done && D.cardPick(s === 'arB' ? 'arB' : 'arA', a, b) : cmd0(s, op, a, b); };
  if (hash0) D.hash = function () { var h = hash0(); [q.over ? 1 : 0, Math.round(q.t * 20), q.pick.arA == null ? 7 : q.pick.arA, q.pick.arB == null ? 7 : q.pick.arB].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; }); return h; };
  return D;
};

if (typeof document === 'undefined' || !DS.ui) return;

var U = DS.ui, esc = U.esc;
function A(k) { try { U.A(k); } catch (x) {} }
function H(n) { try { U.haptic(n); } catch (x) {} }
var W = DS.DUELPICK_TXT = { h: '비책을 골라라', s: '같은 것을 고르면 둘 다 사라진다', w: '상대를 기다리는 중', same: '통했다! 둘 다 사라졌다', ok: '비책 공개!', none: '사라짐' };
function face(c) { return '<span class="dp-g" aria-hidden="true">' + GL[c.k] + '</span>'; }

function sv(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; }
var GL = {
  blade: sv('<path d="M19 3 9 13l2 2L21 5V3zM8 12l4 4M9.5 14.5 4 20"/>'), wall: sv('<path d="M12 3l8 3v6c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6zM12 7v10"/>'),
  boots: sv('<path d="M8 3v9l-3 4v3h15v-2c0-2-3-2.5-5-4l-1-10zM2 8h3M2 12h2"/>'), spark: sv('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 2 3 4 1-2 1-5 1-9z"/>'),
  grit: sv('<path d="M5 20V10M10 20V6M15 20V12M20 20V3M3 20h18"/>'), leech: sv('<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM12 11v6M9 14h6"/>'),
  rush: sv('<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>'), thorn: sv('<path d="M12 2l2.5 6L21 6l-3 6 3 6-6.5-2L12 22l-2.5-6L3 18l3-6-3-6 6.5 2z"/>')
};

DS.duelPickView = function (st) {
  var D = st.D, q = D.pk, stage = st.root.querySelector('.ar-stage'); if (!q || !stage) return;
  var el = stage.querySelector('.dp-ov'); if (q.over || D.done || st.phase !== 'fight') { if (el) el.remove(); if (q.over && !D.done) tags(st, stage); return; }
  if (!el) { el = document.createElement('div'); el.className = 'dp-ov'; stage.appendChild(el); }
  var me = st.me, sig = q.res == null ? 'p' : 'r';
  if (el._sig !== sig) {
    el._sig = sig;
    if (sig === 'p') {
      el.innerHTML = '<div class="dp-c"><h3>' + W.h + '</h3><p>' + W.s + '</p><div class="dp-l">' + q.cards.map(function (c, i) { return '<button data-ar="dpick" data-i="' + i + '" style="--c:' + c.c + '">' + face(c) + '<b>' + esc(c.n) + '</b><em>' + esc(c.d) + '</em></button>'; }).join('') + '</div><div class="dp-t"><u></u></div><small></small></div>';
      A('ultReady'); H(25);
    } else {
      var same = q.res === 'same', col = function (s) { var c = q.cards[q.pick[s]]; return '<span class="dp-r' + (same ? ' x' : '') + (s === me ? ' me' : '') + '" style="--c:' + c.c + '"><small>' + esc(st.name(s)) + '</small>' + face(c) + '<b>' + esc(c.n) + '</b><em>' + esc(same ? W.none : c.d) + '</em></span>'; };
      el.innerHTML = '<div class="dp-c res"><h3 class="' + (same ? 'same' : '') + '">' + (same ? W.same : W.ok) + '</h3><div class="dp-v">' + col('arA') + '<i>VS</i>' + col('arB') + '</div></div>';
      A(same ? 'deny' : 'win'); H(same ? 20 : 45); if (st.view && !same) st.view.shake = Math.max(st.view.shake || 0, 0.25);
      if (st.say) st.say(same ? '같은 비책을 골랐습니다! 둘 다 사라집니다!' : st.name('arA') + ', ' + q.cards[q.pick.arA].n + '! ' + st.name('arB') + ', ' + q.cards[q.pick.arB].n + '!');
    }
  }
  if (sig === 'p') {
    var lim = st.live ? P.live : P.me, mine = q.pick[me] != null || el._hit != null, sm = el.querySelector('small');
    el.querySelector('.dp-t u').style.width = Math.max(0, 100 - q.t / lim * 100).toFixed(1) + '%';
    if (!mine) { var left = Math.max(0, Math.ceil(lim - q.t)); if (el._n !== left) { el._n = left; sm.textContent = left + '초 남았다'; } }
    if (mine && !el._w) { el._w = 1; el.classList.add('off'); sm.textContent = W.w; }
  }
};
DS.duelPickHit = function (st, t) {
  var q = st.D.pk, el = st.root.querySelector('.dp-ov'), i = +t.dataset.i; if (!q || q.over || q.res != null || !el || el._hit != null) return;
  if (!st.send('c', i, q.id)) return; el._hit = i; t.classList.add('on'); A('ok'); H(20);
};

function tags(st, stage) {
  if (stage.querySelector('.dp-tags')) return; var q = st.D.pk, b = document.createElement('div'); b.className = 'dp-tags';
  b.innerHTML = ['arA', 'arB'].map(function (s) { var c = q.on[s]; return c ? '<span style="--c:' + c.c + '" aria-label="' + esc(c.n + '. ' + c.d) + '">' + face(c) + esc(c.n) + '</span>' : '<span class="no"></span>'; }).join(''); stage.appendChild(b);
}
var css = document.createElement('style'); css.id = 'dpCss';
css.textContent = '.dp-ov{position:absolute;inset:0;z-index:7;display:grid;place-items:center;padding:10px;background:radial-gradient(circle at 50% 45%,rgba(60,40,96,.72),rgba(6,6,14,.92));font-family:var(--f-ui);animation:dfIn .16s ease-out}.dp-c{width:100%;max-width:430px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.dp-c h3{margin:0;padding:0;border:0;background:none;font-size:28px;line-height:36px;color:#ffe08a;text-shadow:0 2px 0 #2a1404}.dp-c h3.same{color:#ff9aa9}.dp-c p{margin:0;font-size:15px;line-height:21px;color:#e6def4}.dp-c>small{min-height:20px;font-size:14px;line-height:20px;color:#c9c2d8}' +
  '#app .dp-l{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:4px}#app .dp-l button{min-width:0;min-height:148px;padding:12px 6px;border:0;border-radius:16px;display:grid;grid-template-rows:44px auto 1fr;justify-items:center;align-items:start;gap:6px;font-family:var(--f-ui);color:#f4efe2;background:linear-gradient(#2c2840,#15131f);box-shadow:inset 0 0 0 2px var(--c),0 5px 0 rgba(0,0,0,.45);touch-action:manipulation;animation:dfPop .3s cubic-bezier(.3,1.5,.5,1) backwards}#app .dp-l button:nth-child(2){animation-delay:.07s}#app .dp-l button:nth-child(3){animation-delay:.14s}#app .dp-l button:active{transform:translateY(3px)}#app .dp-l b{font-size:16px;line-height:21px;color:var(--c);word-break:keep-all}#app .dp-l em{font-style:normal;font-size:14px;line-height:19px;word-break:keep-all;overflow-wrap:anywhere}' +
  '.dp-g{display:grid;place-items:center;color:var(--c)}.dp-g svg{width:40px;height:40px;filter:drop-shadow(0 0 6px var(--c))}#app .dp-ov.off .dp-l button{opacity:.38}#app .dp-ov.off .dp-l button.on{opacity:1;background:linear-gradient(#4a4170,#231f38);box-shadow:inset 0 0 0 3px #fff3c4,0 0 22px var(--c)}.dp-t{width:100%;height:8px;border-radius:4px;overflow:hidden;background:rgba(0,0,0,.5)}.dp-t u{display:block;height:100%;background:linear-gradient(90deg,#f0b83a,#ffe9a8)}' +
  '.dp-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}.dp-v>i{font-style:normal;font-size:18px;color:#ffd75e}.dp-r{position:relative;display:grid;justify-items:center;gap:5px;min-width:0;padding:14px 8px;border-radius:16px;background:linear-gradient(#2c2840,#15131f);box-shadow:inset 0 0 0 2px var(--c);animation:dfPop .3s cubic-bezier(.3,1.6,.5,1)}.dp-r small{font-size:14px;line-height:19px;overflow-wrap:anywhere}.dp-r b{font-size:18px;line-height:24px;color:var(--c)}.dp-r em{font-style:normal;font-size:14px;line-height:19px;word-break:keep-all}.dp-r.x{filter:grayscale(.8);opacity:.75}.dp-r.x::after{content:"";position:absolute;left:12%;right:12%;top:50%;height:4px;border-radius:2px;background:#ff5a6a;transform:rotate(-14deg)}' +
  '.dp-tags{position:absolute;left:8px;right:8px;top:8px;z-index:3;display:flex;justify-content:space-between;pointer-events:none}.dp-tags>span{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:12px;font:700 13px/19px var(--f-ui);color:var(--c);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 1px var(--c)}.dp-tags .no{visibility:hidden}.dp-tags .dp-g svg{width:15px;height:15px;filter:none}' +
  '@media (max-width:350px){#app .dp-l{gap:6px}#app .dp-l b{font-size:15px}}@media (max-height:640px){.dp-c h3{font-size:22px;line-height:28px}#app .dp-l button{min-height:112px;grid-template-rows:32px auto 1fr;padding:8px 5px;gap:3px}.dp-g svg{width:30px;height:30px}}@media (prefers-reduced-motion:reduce){.dp-ov,#app .dp-l button,.dp-r{animation:none!important}}html.calm .dp-ov,html.calm #app .dp-l button,html.calm .dp-r{animation:none!important}.dp-tags{z-index:3}';
(document.head || document.documentElement).appendChild(css);
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var F = DS.DUELFUN = {
  max: 3, gap: 7, live: 4.6, me: 3.2, foe: 0.9, show: 1.25, win: 3,
  atk: [1, 1.15, 1.3], def: [1, 0.75, 0.5], gauge: 25, uc: 20,
  idle: [0.5, 0.9], ai: [0.4, 0.8],            // 굴릴 때의 문턱: 이 밑이면 0, 이 밑이면 1, 위면 2 (idle = 안 누른 사람 · ai = 기록과 싸울 때의 상대)
  gold: 0.16, good: 0.42, sweep: 1.1, run: 2.75,    // 금빛 칸과 초록 칸의 너비(바의 몫) · 바늘이 한 번 건너가는 초 · 누를 수 있는 초
  bolt: 9, boltP: 0.05, spring: 0.03
};
var FIELD = DS.DUELFIELD = [
  { k: 'moon', n: '보름달', d: '필살기가 두 배 빨리 찬다', c: '#cfd8ff' },
  { k: 'spring', n: '맑은 샘', d: '마나가 훨씬 빨리 찬다', c: '#7fe0ff' },
  { k: 'ember', n: '달궈진 마당', d: '열기가 두 배 빨리 오른다', c: '#ff9a5a' },
  { k: 'thunder', n: '천둥 마당', d: '체력이 많은 쪽에 벼락이 친다', c: '#ffe45a' },
  { k: 'gamble', n: '승부사의 마당', d: '가위바위보의 기세가 두 배다', c: '#ff8ac0' }
];
var SAY = DS.DUELSAY = ['덤벼라!', '제법인데?', '깜짝이야!', 'ㅋㅋㅋ', '아직 안 끝났다!', '좋은 승부였다!'];
var DMG = { dmg: 1, chain: 1, wDmgN: 1 };
function hurts(K) { return !!K && !!K.ult && (K.eff || []).some(function (e) { return DMG[e.t]; }); }      // 고치거나 북돋우기만 하는 필살기에는 붙지 않는다
DS.duelFieldOf = function (seed) { return FIELD[(Math.imul((seed | 0) + 7, 2654435761 | 0) >>> 8) % FIELD.length]; };

DS.duelFun = function (D, o) {
  var sim = D.sim, step0 = D.step, hurt0 = sim.hurt, cast0 = sim.cast, hash0 = D.hash, cmd0 = D.cmd, heat0 = D.heat, S = DS.SKILLS;
  var C = D.cl = { n: { arA: 0, arB: 0 }, id: 0, at: 0, pass: null, log: [] }, boost = null; D.clash = null;
  var fd = D.field = DS.duelFieldOf(D.seed), zap = F.bolt;
  D.rpsK = fd.k === 'gamble' ? 2 : 1;
  if (fd.k === 'ember') D.heat = function () { return Math.min(DS.DUEL_HP.max, 1 + Math.floor(sim.t * 2 / DS.DUEL_HP.every)); };
  function side(u) { return !u ? null : u === D.A || u === D.B ? u.id : u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  sim.cast = function (u, id, tgt, free) {
    var K = S[id];
    if (free || !K || !K.ult || (u !== D.A && u !== D.B) || D.done || D.ko || D.clash || D.rps || D.wt < D.promptAt || C.n[u.id] >= F.max || sim.t < C.at || (C.pass && C.pass.by === u.id && sim.t < C.pass.until) || !hurts(K)) return cast0.call(this, u, id, tgt, free);
    if ((u.fx && u.fx.seal) || u.ult !== id || !((u.uc || 0) >= 100) || u.gauge < this.skCost(u, K) || (u.mp || 0) < DS.skMpU(u, K) || u.cd[id] > 0) return cast0.call(this, u, id, tgt, free);
    D.clash = { id: ++C.id, by: u.id, sk: id, tgt: tgt || null, t: 0, pick: { arA: null, arB: null }, res: null, wait: o.live ? F.live : F.me };
    return true;
  };
  sim.hurt = function (v, dmg, src, ho) {
    if (boost && dmg > 0 && sim.t < boost.until && side(src) === boost.by && side(v) !== boost.by) dmg = Math.max(1, Math.round(dmg * boost.mul));
    return hurt0.call(this, v, dmg, src, ho);
  };
  function limit(s) { return D.fast ? 0 : o.live ? F.live : s === o.me ? F.me : F.foe; }
  function roll(T) { var r = sim.rand(); return r < T[0] ? 0 : r < T[1] ? 1 : 2; }
  function tick(w) {
    var q = D.clash, def = q.by === 'arA' ? 'arB' : 'arA', u, v; q.t += w;
    if (q.res == null) {
      ['arA', 'arB'].forEach(function (s) { if (q.pick[s] == null && q.t >= limit(s) - 1e-6) q.pick[s] = roll(o.live || s === o.me ? F.idle : F.ai); });
      if (q.pick.arA == null || q.pick.arB == null) return;
      q.res = Math.round(F.atk[q.pick[q.by]] * F.def[q.pick[def]] * 1000) / 1000; q.t = 0; C.log.push([q.id, q.by, q.pick.arA, q.pick.arB, q.res]);
      return;
    }
    if (!D.fast && q.t < F.show - 1e-6) return;
    u = q.by === 'arA' ? D.A : D.B; v = u === D.A ? D.B : D.A; D.clash = null; D.restPrompt(); C.n[u.id]++; C.at = sim.t + F.gap;
    boost = { by: u.id, until: sim.t + F.win, mul: q.res }; C.pass = { by: u.id, until: sim.t + F.win };
    if (q.pick[def] === 2) { v.gauge = Math.min(100, v.gauge + F.gauge); if (v.ult) v.uc = Math.min(100, (v.uc || 0) + F.uc); }
    cast0.call(sim, u, q.sk, q.tgt);      // 못 쏘게 되었으면 (멀어짐) 게이지가 남아 곧 다시 쏜다. 결과는 win 초 동안 그대로다
  }
  function field(el) {
    if (fd.k === 'moon') [D.A, D.B].forEach(function (u) { if (u.ult && u.uc < 100) u.uc = Math.min(100, u.uc + el * 100 / DS.ULT.charge); });
    else if (fd.k === 'spring') [D.A, D.B].forEach(function (u) { if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * F.spring * el); });
    else if (fd.k === 'thunder' && sim.t >= zap) {
      zap += F.bolt; var a = D.A.hp / D.A.mhp, b = D.B.hp / D.B.mhp, v = Math.abs(a - b) < 0.02 ? null : a > b ? D.A : D.B; if (!v) return;
      var n = Math.min(Math.round(v.mhp * F.boltP), Math.floor(v.hp) - 1); if (n > 0) { v.hp -= n; sim.emit({ t: 'duelzap', id: v.id, v: n }); }
    }
  }
  D.step = function (dt, one, wall) {
    if (wall == null) wall = (one ? 0.05 : dt) / DS.DUEL_PACE;
    if (D.clash && !D.rps && !D.done) { D.wt += wall; tick(wall); return D.drainCombat(); }
    var was = sim.t, ev = step0(dt, one, wall), el = sim.t - was;
    if (el > 0 && !D.done && !D.ko) { field(el); ev = ev.concat(sim.drain()); }
    return ev;
  };
  D.clashPick = function (s, a, id) {
    var q = D.clash; a |= 0; if (!q || q.res != null || q.pick[s] != null || a < 0 || a > 2 || (id | 0) !== q.id) return false;
    q.pick[s] = a; return true;
  };
  if (cmd0) D.cmd = function (s, op, a, b) {
    s = s === 'arB' ? 'arB' : 'arA';
    if (op === 'g') return !D.done && D.clashPick(s, a, b);
    if (op === 'e') { a |= 0; if (a < 0 || a >= SAY.length) return false; sim.emit({ t: 'duelsay', id: s, i: a }); return true; }
    return cmd0(s, op, a, b);
  };
  if (hash0) D.hash = function () {
    var h = hash0(), q = D.clash;
    [C.id, C.n.arA, C.n.arB, q ? Math.round(q.t * 20) : -1, q && q.pick.arA != null ? q.pick.arA : 7, q && q.pick.arB != null ? q.pick.arB : 7, boost ? Math.round(boost.mul * 1000) : 0].forEach(function (n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; });
    return h;
  };
  if (DS.duelPick) DS.duelPick(D, o);      // 8.4.0 비책 싸움 (duelpick.js)
  return D;
};

DS.duelNeedle = function (t) { var x = (t / F.sweep) % 2; return x < 1 ? x : 2 - x; };
DS.duelZone = function (id, by) { return 0.3 + 0.4 * (((Math.imul(id * 31 + (by === 'arA' ? 5 : 11), 40503) >>> 4) % 101) / 100); };      // 금빛 칸의 가운데. 판마다 다르다
DS.duelGrade = function (x, z) { var d = Math.abs(x - z); return d <= F.gold / 2 ? 2 : d <= F.good / 2 ? 1 : 0; };

if (typeof document === 'undefined' || !DS.ui) return;

var U = DS.ui, esc = U.esc;
function A(k) { try { U.A(k); } catch (x) {} }
function H(n) { try { U.haptic(n); } catch (x) {} }
var W = { atk: '힘껏!', def: '받아쳐라!', atkS: '금빛에 맞춰 누르면 필살기가 세진다', defS: '금빛에 맞춰 누르면 절반만 맞는다', tap: '지금 누르기', wait: '상대를 기다리는 중', g: ['빗나갔다', '좋다!', '완벽!'], say: '한마디' };
function pct(q, s) { var a = s === q.by, m = a ? F.atk[q.pick[s]] : F.def[q.pick[s]], n = Math.round((m - 1) * 100); return a ? (n ? '피해 +' + n + '%' : '그대로 쏜다') : n ? '피해 ' + n + '%' : '그대로 맞는다'; }

DS.duelFunView = function (st) {
  var D = st.D, root = st.root, stage = root.querySelector('.ar-stage'); if (!stage || !D.field) return;
  if (DS.duelPickView) DS.duelPickView(st);
  fieldView(st, stage); sayView(st, root);
  var q = D.done || D.rps ? null : D.clash, el = stage.querySelector('.df-cl');
  if (!q || st.phase !== 'fight') { if (el) el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.className = 'df-cl'; stage.appendChild(el); }
  var me = st.me, atk = q.by === me, sig = q.id + (q.res == null ? 'c' : 'r'), now = performance.now();
  if (el._sig !== sig) {
    el._sig = sig;
    if (q.res == null) {
      el._t0 = now; el._hit = null; el._z = DS.duelZone(q.id, me); el.className = 'df-cl ' + (atk ? 'atk' : 'def'); el.dataset.ar = 'dfhit'; el.setAttribute('role', 'button');
      var K = DS.SKILLS[q.sk], z = el._z, sp = function (w, c) { return '<i class="' + c + '" style="left:' + ((z - w / 2) * 100).toFixed(1) + '%;width:' + (w * 100).toFixed(1) + '%"></i>'; };
      el.innerHTML = '<div class="df-c"><small>' + esc(st.name(q.by)) + ' · ' + esc(K ? K.name : '') + '</small><h3>' + (atk ? W.atk : W.def) + '</h3><p>' + (atk ? W.atkS : W.defS) + '</p><div class="df-bar">' + sp(F.good, 'z1') + sp(F.gold, 'z2') + '<u></u></div><b class="df-btn">' + W.tap + '</b></div>';
      if (st.fresh) st.fresh(); A('ultReady'); H(30);
    } else {
      delete el.dataset.ar; el.className = 'df-cl res'; var L = q.pick.arA, R = q.pick.arB, col = function (s, p) { return '<span class="df-r g' + p + '"><small>' + esc(st.name(s)) + '</small><b>' + W.g[p] + '</b><em>' + pct(q, s) + '</em></span>'; };
      el.innerHTML = '<div class="df-c"><div class="df-v">' + col('arA', L) + '<i>' + (q.by === 'arA' ? '▶' : '◀') + '</i>' + col('arB', R) + '</div></div>';
      var mine = q.pick[me]; A(mine === 2 ? 'crit' : mine ? 'ok' : 'tap'); H(mine === 2 ? 60 : 20); if (st.view && Math.max(L, R) === 2) st.view.shake = Math.max(st.view.shake || 0, 0.35);
      if (st.say) { var dn = q.by === 'arA' ? 'arB' : 'arA', dp = q.pick[dn], ap = q.pick[q.by]; st.say(dp === 2 && ap < 2 ? st.name(dn) + ', 완벽하게 받아칩니다!' : ap === 2 && dp < 2 ? st.name(q.by) + '의 필살기에 힘이 실립니다!' : ap === 2 ? '둘 다 완벽합니다! 관중석이 일어났습니다!' : '필살기가 날아갑니다!'); }
    }
    return;
  }
  if (q.res != null) return;
  var t = (now - el._t0) / 1000, u = el.querySelector('.df-bar u'), b = el.querySelector('.df-btn');
  if (el._hit == null && t < F.run) u.style.left = (DS.duelNeedle(t) * 100).toFixed(2) + '%';
  else if (!el._off) { el._off = sig; el.classList.add('off'); if (el._hit == null) b.textContent = W.wait; }
  if (el._off && el._off !== sig) el._off = null;
};

DS.duelFunHit = function (st) {
  var q = st.D.clash, el = st.root.querySelector('.df-cl'); if (!q || q.res != null || !el || el._hit != null) return;
  var t = (performance.now() - el._t0) / 1000; if (t < 0.12 || t >= F.run) return;
  var x = DS.duelNeedle(t), g = DS.duelGrade(x, el._z); if (!st.send('g', g, q.id)) return;
  el._hit = g; el.querySelector('.df-bar u').style.left = (x * 100).toFixed(2) + '%'; el.classList.add('hit', 'g' + g); el.querySelector('.df-btn').textContent = W.g[g]; A(g === 2 ? 'win' : g ? 'ok' : 'deny'); H(g === 2 ? 50 : 15);
};

function fieldView(st, stage) {
  var D = st.D, fd = D.field, c = stage.querySelector('.df-tag'), intro = stage.parentNode.querySelector('.ar-intro'), r = intro && intro.querySelector('.df-reel');
  if (intro && !r && st.phase === 'intro') { r = document.createElement('p'); r.className = 'df-reel'; r._t0 = performance.now(); r.innerHTML = '<small>이번 싸움터</small><b></b><em>&nbsp;</em>'; intro.appendChild(r); }
  if (r && !r._end) {
    var t = (performance.now() - r._t0) / 1000, calm = U.calm && U.calm(), stop = calm ? 0 : 1.05;
    if (t >= stop) { r._end = 1; r.classList.add('on'); r.style.setProperty('--c', fd.c); r.querySelector('b').textContent = fd.n; r.querySelector('em').textContent = fd.d; A('ok'); H(20); }
    else { var i = Math.floor(FIELD.length * 3.2 * Math.sqrt(t / stop)); if (r._i !== i) { r._i = i; r.querySelector('b').textContent = FIELD[i % FIELD.length].n; A('tap'); } }
  }
  if (!c) { c = document.createElement('div'); c.className = 'df-tag ' + fd.k; c.style.setProperty('--c', fd.c); c.innerHTML = '<i></i><b>' + esc(fd.n) + '</b>'; stage.appendChild(c); }
  if (st.phase === 'fight' && !c._said) { c._said = 1; setTimeout(function () { if (st.say && !D.done) st.say('이번 싸움터는 ' + fd.n + '. ' + fd.d + '.'); }, 5200); }
}

var sayAt = 0;
function sayView(st, root) {
  var box = root.querySelector('.df-say'); if (box || st.phase !== 'fight') { if (box && st.D.done && !box._x) { box._x = 1; box.remove(); } return; } if (st.D.done) return;
  box = document.createElement('div'); box.className = 'df-say'; box.innerHTML = '<div class="df-sl" hidden>' + SAY.map(function (s, i) { return '<button data-ar="dfsay" data-i="' + i + '">' + esc(s) + '</button>'; }).join('') + '</div><button class="df-sb" data-ar="dfsay" aria-label="' + W.say + '">' + W.say + '</button>';
  root.querySelector('.ar-stage').appendChild(box);
}
DS.duelFunSay = function (st, t) {
  var box = t.closest('.df-say'), L = box.querySelector('.df-sl'); if (t.dataset.i == null) { L.hidden = !L.hidden; A('tap'); return; }
  var now = performance.now(); if (now - sayAt < 2500) { A('deny'); return; }
  if (!st.send('e', +t.dataset.i, 0)) return; sayAt = now; L.hidden = true; A('tap');
  if (!st.live) setTimeout(function () { if (!st.D.done && box.isConnected && Math.random() < 0.7) st.D.cmd(st.me === 'arA' ? 'arB' : 'arA', 'e', [0, 1, 3, 4][Math.floor(Math.random() * 4)], 0); }, 1100);
};
DS.duelFunEv = function (st, e) {
  var V = st.view, u = st.D.sim.byId[e.id]; if (!V || !u) return false;
  if (e.t === 'duelsay') { V.bark(u.id, SAY[e.i] || '', 2.2); return true; }
  if (e.t === 'duelzap') {
    try { V.shape({ k: 'bolt', x: u.x, y: u.y, dur: 0.3, pts: DS.VX.boltPts(u.x, u.y) }); V.light(u.x * 16 + 8, u.y * 16 + 6, 34, '#ffe45a', 0.7, 0.4); } catch (x) {}
    V.float(u.x, u.y, '벼락 ' + U.fmtN(e.v), '#ffe45a', { dy: -20, life: 1.2, s: 1.2 }); V.flashA = Math.max(V.flashA || 0, U.calm() ? 0 : 0.1); V.shake = Math.max(V.shake || 0, 0.25); A('zap'); return true;
  }
  return false;
};
var css = document.createElement('style'); css.id = 'dfCss';
css.textContent = '.df-cl{position:absolute;inset:0;z-index:6;display:grid;place-items:center;padding:12px;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none;font-family:var(--f-ui);animation:dfIn .14s ease-out}.df-cl.atk{background:radial-gradient(circle at 50% 45%,rgba(120,40,16,.7),rgba(12,6,4,.9))}.df-cl.def{background:radial-gradient(circle at 50% 45%,rgba(16,60,120,.7),rgba(4,8,16,.9))}.df-cl.res{background:radial-gradient(circle at 50% 45%,rgba(50,40,20,.6),rgba(6,6,10,.85))}@keyframes dfIn{from{opacity:0}to{opacity:1}}' +
  '.df-c{width:100%;max-width:420px;display:grid;justify-items:center;gap:8px;text-align:center;color:var(--bone)}.df-c>small{font-size:14px;line-height:20px;overflow-wrap:anywhere}.df-c h3{margin:0;padding:0;border:0;background:none;font-size:36px;line-height:44px;animation:dfPop .28s cubic-bezier(.3,1.6,.5,1)}.df-cl.atk h3{color:#ffb347;text-shadow:0 3px 0 #3a1204,0 0 18px rgba(255,140,40,.6)}.df-cl.def h3{color:#8fd0ff;text-shadow:0 3px 0 #04203a,0 0 18px rgba(80,170,255,.6)}.df-c p{margin:0;font-size:15px;line-height:21px;color:#f2ead8}@keyframes dfPop{from{transform:scale(1.8);opacity:0}to{transform:none;opacity:1}}' +
  '.df-bar{position:relative;width:min(100%,340px);height:38px;margin:6px 0;border-radius:12px;background:rgba(0,0,0,.6);box-shadow:inset 0 0 0 2px rgba(255,255,255,.25);overflow:hidden}.df-bar i{position:absolute;top:0;bottom:0}.df-bar .z1{background:linear-gradient(#5fbf6a,#2f7a3a)}.df-bar .z2{background:linear-gradient(#fff0a0,#f0b020);box-shadow:0 0 14px #ffd75e}.df-bar u{position:absolute;top:-2px;bottom:-2px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 0 2px #14100a,0 0 12px #fff}' +
  '.df-btn{display:block;min-width:200px;padding:14px 20px;border-radius:16px;font-size:20px;line-height:26px;color:#1c1206;background:linear-gradient(#ffe9a8,#f0b83a);box-shadow:0 4px 0 #8a5a10}.df-cl:active .df-btn{transform:translateY(3px);box-shadow:0 1px 0 #8a5a10}.df-cl.off .df-btn{background:#39404e;color:#dfe6f2;box-shadow:none}.df-cl.hit.g2 .df-btn{background:linear-gradient(#fff6c8,#ffc93a);color:#1c1206;animation:dfPop .25s}.df-cl.hit.g1 .df-btn{background:linear-gradient(#b8ffc0,#4fbf62);color:#08240e}' +
  '.df-v{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}.df-v>i{font-style:normal;font-size:22px;color:#ffd75e}.df-r{display:grid;gap:4px;min-width:0;padding:14px 6px;border-radius:14px;background:rgba(10,12,20,.75);box-shadow:inset 0 0 0 2px rgba(255,255,255,.18);animation:dfPop .26s cubic-bezier(.3,1.5,.5,1)}.df-r small{font-size:14px;line-height:19px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.df-r b{font-size:25px;line-height:32px;color:#aab3c4}.df-r em{font-style:normal;font-size:15px;line-height:20px;color:#f2ead8}.df-r.g1 b{color:#8ff09c}.df-r.g2{box-shadow:inset 0 0 0 2px #ffd75e,0 0 22px rgba(255,215,94,.45)}.df-r.g2 b{color:#ffd75e}' +
  '.df-reel{grid-column:1/-1;justify-self:center;margin:10px 0 0;padding:8px 18px;min-width:220px;border-radius:14px;display:grid;justify-items:center;gap:0;text-align:center;color:var(--bone);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 2px rgba(255,255,255,.2)}.df-reel small{font-size:13px;line-height:18px;color:#c9c2b2}.df-reel b{font-size:22px;line-height:30px}.df-reel em{font-style:normal;font-size:14px;line-height:20px}.df-reel.on{box-shadow:inset 0 0 0 2px var(--c),0 0 20px -4px var(--c)}.df-reel.on b{color:var(--c);animation:dfPop .28s cubic-bezier(.3,1.5,.5,1)}' +
  '.df-tag{position:absolute;inset:0;z-index:2;pointer-events:none}.df-tag i{position:absolute;inset:0;opacity:.13;background:radial-gradient(circle at 50% 12%,var(--c),transparent 72%)}.df-tag b{position:absolute;left:8px;bottom:8px;padding:3px 10px;border-radius:12px;font:700 13px/19px var(--f-ui);color:var(--c);background:rgba(10,12,20,.8);box-shadow:inset 0 0 0 1px var(--c)}' +
  '#app .df-say{position:absolute;right:8px;bottom:8px;z-index:4;display:grid;justify-items:end;gap:6px}#app .df-say button{min-height:44px;padding:6px 14px;border:0;border-radius:14px;font:700 14px/20px var(--f-ui);color:#1d2230;background:#f6f2e6;box-shadow:0 2px 0 #7f8798}#app .df-say .df-sb{color:#f6f2e6;background:rgba(20,26,40,.88);box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}#app .df-sl{display:grid;grid-template-columns:repeat(2,minmax(0,auto));gap:6px}' +
  '@media (max-height:640px){.df-c h3{font-size:28px;line-height:34px}.df-reel{margin-top:4px;padding:5px 14px}}@media (prefers-reduced-motion:reduce){.df-cl,.df-c h3,.df-r,.df-reel.on b{animation:none!important}}';
(document.head || document.documentElement).appendChild(css);
})();

;document.getElementById('firstLight').parts++;
