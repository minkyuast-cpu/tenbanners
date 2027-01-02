// 2.27.0 「전설의 전당」 (첫 판): 내 챔프 하나를 전당에 올리고(헌액), 친구 코드로 친구를 찾아 그 챔프와 1:1 로 겨룬다.
//   · 헌액: 맹주나 가주 한 사람을 그 순간 그대로 굳혀 올린다 (병과 · 단 · 레벨 · 능력치 · 기술 · 필살기 · 장비 · 모습). 칸은 하나. 헌액금 = 단 × 1000 골드. 5.2.0: 다시 올리는 데 기다림이 없다 (예전: 7일에 한 번).
//   · 5.2.0 「열린 전당」: 친구가 아니어도 전당에 챔프를 올린 누구와나 겨룬다 (상대 목록 = 전당 문서들 · 전투력이 가까운 차례). 공식 결투는 전당 점수(pt)를 주고받는다 (DS.hallDelta — 엘로 식 · 도전 K 32 · 방어 K 16).
//     점수로 패가 정해지고(돌 · 쇠 · 은 · 금 · 별) 순위표에 선다. 하루 첫 공식 승리에 골드, 패가 오를 때 한 번씩 선물. 나보다 센 상대와는 늘 공식 결투다 (약한 쪽을 골라 점수를 모으지 못하게, 내 전투력의 80% 아래는 연습).
//     굳힌 챔프는 그 사람이 나중에 죽어도 전당에 남는다.
//   · 친구: 친구 코드(6글자)로 찾는다. 코드는 계정 번호에서 정해진다 (바뀌지 않는다). 친구는 20명까지.
//   · 결투: 내 챔프 대 친구의 챔프. 연무장 엔진(DS.arenaDuel) 그대로 · 상대가 꺼져 있어도 그 챔프를 AI 가 움직인다 (비동기).
//     전투력이 비슷하면(약한 쪽이 강한 쪽의 80% 이상) 공식 결투: 기록에 남고 상대에게도 알려진다. 아니면 연습 결투: 아무것도 남지 않는다.
//     7.3.2 (주인의 말): 도전 횟수에 끝이 없다 (전에는 한 상대에게 하루 세 번까지). 싸우다 창을 닫아도 그 판은 끝까지 돌려 기록한다 (지는 판을 닫아 피할 수 없다).
//   · 떠나 있는 동안 생긴 일: 남이 내 챔프에게 도전한 결과를 그 사람의 전당 문서에서 읽어 와 알려 준다. 뚫린 판에는 복수전 한 번 (하루 횟수를 쓰지 않는다).
//   · 저장소: hall/{uid} 한 문서 (공개 읽기 · 본인만 쓰기). 남이 쓴 것은 믿지 않는다: 이름은 거르개 · 챔프는 연무장의 거르개(DS.arenaChampRow)로 병과 · 레벨 기준치에 묶는다.
//     결과는 도전한 쪽이 제 문서에 적는다 (남의 문서에는 못 쓴다). 지금은 친구끼리의 판이라 그 정도로 믿는다.
//   · 저장에 남는 것: s.hall = { v, c 굳힌 챔프, ck 그 사람 키, cn 이름, at 처음 올린 때, ra 마지막으로 올린 때, w/l 공식 도전 승패, dw/dl 막은 · 뚫린 수, fr 친구, lg 소식, dy 하루 횟수, r 내 최근 결과 }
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

// ───────── 저장 칸 ─────────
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

// ───────── 챔프 굳히기 ─────────
function heroOf(s) { return s && s.chars ? s.chars[s.hero] || null : null; }
function mercOf(s, id) { for (var i = 0; i < (s.mercs || []).length; i++) if (s.mercs[i] && s.mercs[i].id === id) return s.mercs[i]; return null; }
function allyOf(s) { try { return clean((DS.playerName && DS.playerName(s)) || (DS.allyName ? DS.allyName(s) : ''), 16); } catch (x) { return ''; } }      // 7.0.0: 처음에 직접 적은 이름 (현황과 같은 이름)
function plOf(id) { return ((DS.Online && DS.Online.players) || []).filter(function (r) { return r.id === id; })[0] || null; }      // 현황의 그 사람 줄
function famOf(row) { if (!row) return ''; var p = row.id && plOf(row.id), n = p ? clean(p.name, 12) : ''; return n && shownOK(n) ? n : row.house || row.name || ''; }      // 7.0.0: 그 사람이 처음에 적은 이름 (현황에 있으면 그것 · 없으면 전당 문서의 것)
// 「귀똑뚜리의 네테로」: 누구의 누구인지 한눈에 (주인의 말)
function whoOf(own1, nm) { own1 = String(own1 || '').replace(/ 가문$/, ''); return own1 && own1 !== nm ? own1 + '의 ' + nm : nm; }
DS.hallWho = whoOf;
DS.hallFam = famOf;
function houseOf(s) { try { return String(DS.houseName ? DS.houseName(s) : '').replace(/ 가문$/, ''); } catch (x) { return ''; } }
// 올릴 수 있는 사람: 맹주와 가주 (막사의 사람 · 가문원은 아니다). → [{ key, name, place, g, pow, tier, cls, tk, ch, m }]
DS.hallCands = function (s) {
  var out = []; if (!s || !DS.arenaRoster) return out;
  DS.arenaRoster(s).forEach(function (e) {
    if (e.key !== 'h' && !(e.seat === 'bear' && e.place && !/막사/.test(e.place))) return;
    var u = DS.arenaSpec(s, e.key); if (!u) return;
    out.push({ key: e.key, name: e.name, place: e.place, g: e.g, pow: Math.round(e.pow), tier: DS.tierOfL ? DS.tierOfL(u.L || 1) : 1, cls: u.cls || e.ch.cls, tk: e.ch.tk, ch: e.ch, m: e.m, wi: !!(e.m && e.m.wi) });
  });
  return out;
};
// 모습 이름: 그림 이름 뒤에 옷차림(#w=…,wi=…)이 붙는다. 남의 것은 아는 그림 · 아는 위인만 (7.0.0: 전에는 옷차림이 붙은 이름이 걸러져 위인이 병과의 기본 모습으로 섰다)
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
// 굳힌 모양 (연무장의 맹주 기록과 같은 칸 + 모습 lk · 자리 k · 위인 wi)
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
  // 옛 정수 칸을 그대로 두고, 전투력에 들어가는 소수와 사람의 특성만 새 기록에 넣는다.
  var born = !isH && wp && wp.type && own(DS.MERCS, wp.type) && !DS.bnNative(ch.cls, wp) ? wp.type : '';
  d.pc = [u.spd || 10, u.crit == null ? 0.06 : u.crit, u.drain || 0, wp && (wp.t === 'survivor' || wp.t === 'brave') ? wp.t : '', born];
  for (var dk in d) if (d[dk] === undefined) delete d[dk];      // 5.3.0: 빈 칸(tk 등)을 undefined 로 남기면 웹 저장소가 문서를 통째로 거절한다
  return d;
};
// 굳힌 모양 → 믿을 수 있는 줄 (내 것이든 남의 것이든 같은 거르개)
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
    // 정수로 올린 값과 반올림이 일치하는 소수만 복원한다. 잘린 능력치를 되살리지 않는다.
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

// ───────── 친구 코드 (계정 번호에서) ─────────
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

// ───────── 저장소 (hall/{uid}) ─────────
var MOCK = null;
var HS = DS.HALL_STATE = { rows: [], at: 0, state: 'idle', werr: '', rerr: '', wSig: '', wAt: 0, fresh: 0, busy: false, waiters: [] };
function to(p, ms) { return new Promise(function (res, rej) { var t = setTimeout(function () { rej({ code: 'timeout' }); }, ms || 10000); Promise.resolve(p).then(function (v) { clearTimeout(t); res(v); }, function (e) { clearTimeout(t); rej(e); }); }); }
// 단독판에는 트랜잭션이 없다. 같은 기기에서 겹친 읽기와 쓰기가 서로의 결과를 지우지 않도록 차례로 보낸다.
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
    // 챔프와 기록만 교체한다. 실시간 칸에 남은 레이드 정산과 따로 등록한 다섯 맹주는 그대로 둔다.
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
// 다섯 맹주 등록도 전당과 같은 계정, 같은 문서를 쓴다. 챔프가 없을 때도 빈 문서를 만들 수 있다.
DS.hallFiveStore = function () {
  var b = be();
  if (!b || !okId(b.me) || (!MOCK && DS.Online.canW === false)) return null;
  b.mock = MOCK; b.db = MOCK ? null : DS.Online.db;
  b.seed = function () { return sv() && myDoc(sv(), 'five'); };
  return b;
};
// 단독판에서 방 없이 DB로 결투·구경하는 경우에만 lv를 통째로 쓴다. 보관 중인 진형은 따로 남긴다.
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
// 시험: 가짜 저장소 { me, docs: { uid: 문서 } } (null 이면 걷는다)
DS.hallMock = function (m) { MOCK = m || null; HS.plain = 0; HS.rows = []; HS.at = 0; HS.state = 'idle'; HS.werr = ''; HS.rerr = ''; HS.wSig = ''; HS.wAt = 0; HS.fresh = 0; return MOCK; };
function denied(e) { var c = (e && e.code) || ''; return /denied|unauthenticated|not_granted|invalid/.test(c); }
// 남의 문서 → 믿을 수 있는 줄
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
       // 점수는 제 입으로 적는 것이라, 이긴 판 수로 얻을 수 있는 만큼까지만 믿는다
  if (c) { if (!shownOK(c.name)) c.name = '이름 없는 챔프'; if (c.house && !shownOK(c.house)) c.house = ''; if (!shownOK(c.pl)) c.pl = c.k === 'lord' ? '맹주' : '가주'; }
  return { id: id, fc: typeof d.fc === 'string' && /^[A-Z2-9]{6}$/.test(d.fc) ? d.fc : DS.hallCode(id), name: nameOK(nm) ? nm : '', house: allyOK(clean(d.al, 16)) ? clean(d.al, 16) : '', champ: c, r: r, dr: dr, wl: wl, pt: pt, at: at };
};
// 내 문서
function myDoc(s, seed) {      // 다섯 맹주의 첫 등록 때는 이 기기에만 있던 1:1 챔프나 전적을 올리지 않는다.
  var b = (seed !== 'five' && box(s, false)) || (seed ? { pt: H.pt0, r: [], w: 0, l: 0, dw: 0, dl: 0 } : null), me = meId(); if (!b || !me) return null;
  var c = null; if (b.c) { c = {}; for (var k in b.c) if (own(b.c, k) && b.c[k] !== undefined) c[k] = b.c[k]; }
  var hero = heroOf(s), nm = clean(DS.charName ? DS.charName(hero, s) : s.name, 12);
  var lvp = DS.liveDoc ? DS.liveDoc() : null, out0 = null;      // 5.3.0: 실시간 결투 중이면 그 칸을 지우지 않는다 (문서를 통째로 다시 쓴다)
  out0 = { v: 1, fc: DS.hallCode(me), name: nm, house: clean(houseOf(s), 16), al: allyOf(s), c: c, dr: [b.dw, b.dl], wl: [b.w, b.l], pt: b.pt,
    r: b.r.slice(0, H.keepR).map(function (e) { return { t: e.t, at: e.at, w: e.w ? 1 : 0, p: e.p | 0, q: e.q | 0, m: e.m | 0 }; }), t: b.r.slice(0, H.keepR).map(function (e) { return e.t; }).filter(function (x, i, a) { return a.indexOf(x) === i; }), at: Date.now() };
  // 실시간 신호는 live.js가 별도 갱신한다. 전당 재등록이 lv.sun까지 덮지 않게 한다.
  if (MOCK && lvp && lvp.to) { out0.lvTo = lvp.to; out0.lv = lvp; }
  return out0;
}
// 구경(live.js · watch.js): 전당 문서가 없는 사람은 칸을 고칠(update) 수 없다. 빈 문서를 한 번 만들면서 그 칸을 함께 싣는다
DS.hallSeed = function (to, lv) {
  var s = sv(), B = be(), d = s && B ? myDoc(s, true) : null; if (!d) return Promise.reject({ code: 'none' });
  // 7.4.0: 저장소 규칙은 lv · lvTo 만 바꾸는 쓰기를 따로 허락한다. 문서를 먼저 만들고, 그다음에 두 칸을 싣는다
  if (MOCK) { d.lvTo = to || null; d.lv = lv || null; }
  try { return Promise.resolve(B.put(d)).then(function (r) { var O = DS.Online; return MOCK || !O || !O.db || B.me !== O.uid ? r : DS.hallLiveUpdate(O, to || null, lv || null); }); } catch (e) { return Promise.reject(e); }
};
// 접속 목록(watch.js): 이 사람들의 전당 문서만 한 장씩 읽어 챔프가 있는지 안다 (전당 전체 200장을 읽지 않는다). 한 사람에 10분에 한 번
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
// 올리기 (바뀌었거나 오래됐을 때만). now: 기다리지 않고 (결투 · 헌액 뒤)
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
// 읽기: 전당 문서들을 한 번에 (최근 것부터). cb(줄들)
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
// 떠나 있는 동안 생긴 일: 남의 문서에서 나를 겨눈 결과를 찾아 소식에 더한다
function seenTrim(b, now) {
  var ks = Object.keys(b.sn), lo = now - H.rAge - 864e5, i;
  for (i = 0; i < ks.length; i++) if (!(b.sn[ks[i]] > lo)) delete b.sn[ks[i]];
  ks = Object.keys(b.sn); if (ks.length <= H.keepSeen) return;
  ks.sort(function (x, y) { return b.sn[x] - b.sn[y]; });
  for (i = 0; i < ks.length - H.keepSeen; i++) { b.sf = Math.min(now, Math.max(b.sf, b.sn[ks[i]])); delete b.sn[ks[i]]; }
}
// 패가 처음 오를 때 한 번씩 받는 선물 → { n, gold, tk } 또는 null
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

// ───────── 5.2.0 전당 점수 · 패 · 상대 목록 · 순위 ─────────
function expect(a, b) { a = a == null ? H.pt0 : +a || 0; b = b == null ? H.pt0 : +b || 0; return 1 / (1 + Math.pow(10, Math.max(-H.gap, Math.min(H.gap, b - a)) / 400)); }      // 점수 차이는 400점까지만 친다 (이기면 +3 ~ +29, 지면 -3 ~ -29)
DS.hallDelta = function (myPt, theirPt) { var E = expect(myPt, theirPt); return { win: Math.max(1, Math.round(H.K * (1 - E))), lose: Math.round(H.K * E) }; };
function tierOf(pt) { var i = 0; H.tiers.forEach(function (t, k) { if (pt >= t.at) i = k; }); return i; }
DS.hallTier = function (pt) { var i = tierOf(pt), t = H.tiers[i], nx = H.tiers[i + 1] || null; return { i: i, n: t.n, c: t.c, next: nx ? nx.n : '', left: nx ? nx.at - pt : 0 }; };
// 겨룰 수 있는 남의 챔프들: 공식 결투가 되는 상대 먼저, 그 안에서는 전투력이 가까운 차례
DS.hallFoes = function (s) {
  var me = meId(), mine = myRow(s), out = [];
  HS.rows.forEach(function (r) { if (r.id !== me && r.champ) out.push(r); });
  if (!mine) return out.sort(function (a, b) { return b.pt - a.pt || b.champ.pow - a.champ.pow; }).slice(0, H.listN);
  var key = function (r) { var c = DS.hallCan(s, r.id); return (c.off ? 0 : 1e9) + Math.abs(r.champ.pow - mine.pow); };
  return out.map(function (r) { return [key(r), r]; }).sort(function (a, b) { return a[0] - b[0] || b[1].pt - a[1].pt; }).slice(0, H.listN).map(function (x) { return x[1]; });
};
// 순위표: 챔프를 올린 모두를 점수 차례로 (나도 낀다). → { list: [{ id, name, champ, pt, me, n 순위 }], mine: 내 순위(없으면 0), of }
DS.hallRank = function (s) {
  var me = meId(), b = box(s, false), mine = myRow(s), all = [];
  HS.rows.forEach(function (r) { if (r.champ && r.id !== me) all.push({ id: r.id, name: r.name, house: r.house, champ: r.champ, pt: r.pt, wl: r.wl, dr: r.dr, me: false }); });
  if (mine && b) all.push({ id: me || 'me', name: T.me, house: allyOf(s), champ: mine, pt: b.pt, me: true });
  all.sort(function (x, y) { return y.pt - x.pt || y.champ.pow - x.champ.pow || (x.id < y.id ? -1 : 1); });
  all.forEach(function (x, i) { x.n = i + 1; });
  var m = all.filter(function (x) { return x.me; })[0];
  return { list: all, mine: m ? m.n : 0, of: all.length };
};

// ───────── 결투 ─────────
function dayCount(b, id) { var e = b.dy[id]; return Array.isArray(e) && e[0] === kstDay() ? e[1] | 0 : 0; }
function revCount(b, id) { var e = b.dy[id]; return Array.isArray(e) && e[0] === kstDay() ? e[2] | 0 : 0; }
function myRow(s) { var b = box(s, false); return b && b.c ? champRow(meId() || 'me', b.c) : null; }
// 현황의 명성 차례: 전당에 챔프가 있으면 점수, 없으면 -1
DS.hallPts = function (id, me) { var b, r; if (me) { b = sv() && box(sv(), false); return b && b.c ? b.pt : -1; } r = rowOf(id); return r && r.champ ? r.pt : -1; };
DS.hallMyRow = function (s) { return myRow(s || sv()); };
// 이 상대와 겨룰 수 있나: { ok, why, off (공식), rev, left, mine, them }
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
// 후보는 현재 깃발, 등록한 챔프는 등록할 때의 병과와 11단 짝으로 직업을 찾는다.
DS.hallJobName = function (r) {
  return r.tier + '단 ' + DS.tierName(r.cls, r.tier, r.tk);
};
function job(r) { return '<span class="hljob">' + esc(DS.hallJobName(r)) + '</span>'; }
function entryOf(r, key, mine) {
  return { key: key, champ: r, lk: r.lk, name: whoOf(r.own, r.name), house: '', place: r.pl + ' · ' + DS.hallJobName(r), g: r.g, pow: Math.round(r.pow), spec: specOfRow(r, key), mine: !!mine };
}
// 결과 적기. res = { win: 내가 이겼나 }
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
// 시작만 하고 끝을 못 본 공식 결투 (새로 고침 · 앱이 꺼짐): 진 것으로 적는다. 이길 때까지 다시 하는 길을 막는다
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
// 화면 없이 한 판 (시험 · 결과만). → { win, off, w, l } 또는 null
DS.hallQuick = function (id, revKey, seed) {
  var s = sv(), can = DS.hallCan(s, id, revKey); if (!can.ok) return null;
  var D = DS.arenaDuel(specOfRow(can.mine, 'x:a'), specOfRow(can.them, 'x:b'), { hall: 1, seed: seed || 1 + Math.floor(Math.random() * 65000) }); if (!D) return null;
  D.run(); return settle(s, id, can, { win: D.win === 'arA' }, revKey);
};
// 화면으로 한 판: 도전장 → 연무장 결투 → 결과
// 전당에 챔프가 없는 사람의 대신: 현황에 실린 지금 맹주 (부대 글이 없으면 병과와 단만으로)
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
// 겨룰 수 있나 (누구나): 둘 다 전당에 챔프가 있으면 hallCan 그대로, 아니면 지금 맹주끼리의 연습 결투
function canAny(s, id, revKey) {
  var can = DS.hallCan(s, id, revKey); if (can.ok || id === meId()) { can.lv = can.ok && !can.rev && lvOK(id); return can; }
  var mine = can.mine || lordRow(s), row = rowOf(id), them = (row && row.champ) || standIn(plOf(id));
  if (!mine || !them) return can;
  return { ok: true, off: false, rev: false, left: 0, mine: mine, them: them, free: 1, lv: lvOK(id), why: (!can.mine ? '내 챔프를 전당에 올리면 점수를 걸고 겨룬다. ' : '상대가 아직 전당에 챔프를 올리지 않았다. 지금 맹주와 겨룬다. ') + '이번은 연습 결투라 기록에 남지 않는다.' };
}
DS.hallCanAny = function (id) { return canAny(sv(), id); };
// 현황의 「도전」: 그 사람의 전당 문서를 먼저 한 장 읽고 도전장을 연다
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

// ───────── 화면 ─────────
if (typeof window === 'undefined' || typeof document === 'undefined') return;
function sprOf(r, px) {
  var Ui = U(); if (!r) return '';
  if (r.lk && DS.hallLookOK(r.lk[0])) return Ui.sprTag(r.lk[0], r.lk[1] || '', px * (r.lk[2] || 1));
  return Ui.sprTag(DS.lookName(r.cls, r.tier, r.tk), '', px);
}
DS.hallSpr = sprOf;
// 명성: 전당 패와 점수, 가문의 위업과 몇 대째 (현황 · 전당이 같이 쓴다)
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
// 한 줄: 남의 챔프 (상대 · 순위 · 친구 탭이 같이 쓴다). opt: n 순위 · del 지우기 단추 · me 내 줄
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
// 전당 순위는 결투 점수순이다. 전투력 최고치는 순위표를 자르기 전에 따로 찾는다.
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
  // ① 내 챔프
  h += '<h4 class="fam">현재 최고 전투력</h4>';
  h += peakLine('내 후보',DS.hallCands(s),false);
  if (on && HS.state==='ok' && !HS.rerr) h += peakLine('조회한 챔프',DS.hallRank(s).list,true);
  h += '<h4 class="fam">내 챔프</h4>';
  if (mine) h += statue(mine, b) + '<div class="hlbtns"><button class="btn small" data-hl="pick">' + T.reinduct + '</button></div>';
  else h += '<div class="hlempty"><b>' + T.none + '</b><small>' + T.noneSub + '</small><button class="btn gold wide" data-hl="pick">' + T.induct + '</button></div>';
  // ② 탭: 상대 · 순위 · 친구 · 소식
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
// 결투 뒤의 선물: 하루 첫 승리 골드 · 패가 올랐을 때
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
// 밀린 알림: 도중에 나가 진 결투 · 방어로 오른 패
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
// 헌액할 사람 고르기 → 확인 → 헌액식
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
// 헌액 (화면 없이도) → { ok, why }
DS.hallInduct = function (s, key, free) {
  var b = box(s, true), c = DS.hallCands(s).filter(function (x) { return x.key === key; })[0];
  if (!c) return { ok: false, why: '그 사람은 올릴 수 없다.' };
  var cost = free ? 0 : costOf(c); if ((s.gold || 0) < cost) return { ok: false, why: T.poor };
  var snap = DS.hallSnap(s, key); if (!snap || !champRow('me', snap)) return { ok: false, why: '그 사람은 올릴 수 없다.' };
  s.gold -= cost; b.c = snap; b.ck = key; b.cn = snap.name; b.ra = Date.now(); if (!b.at) b.at = b.ra;
  DS.hallPublish(true);
  return { ok: true, why: '', cost: cost };
};
// ── 연출: 헌액식 ──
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
// ── 연출: 도전장 ──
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
// ── 7.0.0 마지막 물결을 막은 뒤 (주인의 말: 「새로 시작할 때 맹주를 전당에 올릴지 전투력을 견주어 한 번 묻게」) ──
//   평화가 지나면 모두 1단으로 돌아간다. 그 바로 앞, 가장 셀 때의 맹주를 한 번 (대마다) 값 없이 올릴 수 있다.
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
// ── 떠나 있는 동안 생긴 일 ──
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
// 가끔: 읽기 · 올리기 · 소식 띄우기 (싸움 · 다른 창 · 이야기 중이면 기다린다)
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
// ───────── 5.3.0 실시간 결투(live.js)가 쓰는 문 ─────────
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
// 마을 일의 줄 · 연무장의 셋째 탭 (arena.js 의 data-m="hall")
var rows0 = DS.ltTownRows, click0 = DS.ltTownClick;
DS.ltTownRows = function (row, s) { return (rows0 ? rows0.apply(this, arguments) : '') + row('hall', 'tw_trophy', T.title, T.rowSub); };
DS.ltTownClick = function (k, o) { if (k === 'hall') { DS.hallOpen(); return true; } return click0 ? click0.apply(this, arguments) : false; };
})();
