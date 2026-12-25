// 따끄쎄이버 「지금 접속한 사람 · 구경하기」: 누가 들어와 있는지 보이고, 그 사람이 지금 노는 모습을 가까운 실시간으로 본다.
//   · 화면을 보내지 않는다. 노는 쪽이 1초마다 작은 요약(곳 · 가까운 유닛의 그림 이름 · 자리 · 체력 비율 · 큰 사건)을 떠서 보내고, 보는 쪽은 게임의 화면 그리기(DS.View)로 그 사이를 이어 그린다.
//   · 보내는 일은 누가 보고 있을 때만 한다. 보는 이가 여럿이어도 쓰기는 한 벌이다 (모두 같은 칸을 읽는다).
//   · 통로는 실시간 결투의 것 그대로다 (live.js 의 lv 칸 · 새 컬렉션도 새 최상위 칸도 없다). 결투가 말하는 동안은 결투가 앞서고, 결투 중의 장면은 결투 소식에 얹힌다 (lv.w).
//       보는 쪽이 내는 것   { st: 'watch', to 상대, k 표, nm 내 맹주 이름, ch 응원 수, cw 응원 말 번호, at }   (들어갈 때 · 드문드문 「아직 본다」 · 응원)
//       노는 쪽이 내는 것   { st: 'show', to 첫 구경꾼, k 표, f 장면 글(JSON 한 줄), d 하는 일, no [못 보는 사람], off, at }
//     웹: 노는 쪽은 lvTo == 나 인 문서를 듣는다 (결투의 듣기 하나를 같이 쓴다). 보는 쪽은 구경하는 동안만 상대의 전당 문서 한 장을 듣는다.
//     아티팩트: 방의 presence. 읽기 쓰기 셈이 없다.
//   · 내 게임은 멈춰 있다 (G.peek · game.js loop 이 통째로 쉰다). 받은 값은 저장에 닿지 않는다.
//   · 남이 보낸 값은 믿지 않는다: 길이 · 개수의 위를 정하고, 모르는 지역 · 그림 · 기술은 버리고, 숫자는 범위로 자른다. 글은 이름 하나뿐이고 이름 거르개를 지난다. 응원은 정해진 말의 번호만 오간다.
//   · 저장에 더하는 칸은 설정 하나: save.opt.wt === false 면 「구경 허락」을 끈 것 (공개 기록의 x.nw 로 알린다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var W = DS.WATCH = { samp: 1000, gap: { room: 1000, db: 2000 }, delay: { room: 1500, db: 2700 }, idle: { room: 5000, db: 10000 }, ping: { room: 8000, db: 25000 }, drop: { room: 25000, db: 60000 }, lost: { room: 16000, db: 27000 },
  wait: 15000, away: 60000, maxLen: 5200, maxIn: 9000, maxU: 34, inU: 48, maxSee: 8, ask: 600000, askWait: 30000, cheerGap: 6000, chipGap: 180000, rx: 12, ry: 17 };
var T = DS.WATCH_TXT = {
  now: '지금 접속한 사람', n: function (n) { return n + '명'; }, alone: '지금은 나 혼자예요.', me: '나', more: function (n) { return '그 밖에 ' + n + '명'; }, noName: '이름 없는 맹주', some: '누군가', at: '둘러보는 중', load: '불러오는 중이에요.',
  see: '구경', fight: '도전', chip: function (n) { return '접속 ' + n + '명'; },
  optH: '구경 허락', optD: '다른 사람이 내가 노는 모습과 내 부대를 볼 수 있어요. 끄면 아무도 못 봐요.', on: '켬', off: '끔',
  title: '구경', sqHide: '부대 접기', sqShow: '부대 보기', sqWait: '부대를 불러오는 중이에요', sqLast: '지금 노는 화면은 받지 못했어요. 마지막으로 올라온 부대예요.', link: '연결하는 중이에요', out: '나가기', cheer: '응원', cheered: '응원을 보냈어요',
  seen: function (n, k) { return n + ' 님' + (k > 1 ? ' 외 ' + (k - 1) + '명이' : '이') + ' 구경 중'; },
  offWhy: '구경을 꺼 둔 사람이에요.', full: '보는 사람이 너무 많아요. 조금 뒤에 다시 해 봐요.', busy: '그 사람도 지금 다른 사람을 구경하고 있어요.', noAns: '대답이 없어요. 조금 뒤에 다시 해 봐요.', title0: '아직 게임을 시작하지 않았어요.',
  lost: '연결이 끊겼어요. 구경을 마쳤어요.', gone: '상대가 나갔어요. 구경을 마쳤어요.', closed: '상대가 구경을 껐어요.', denied: '지금은 구경할 수 없어요.', need: '로그인하면 구경할 수 있어요.', inDuel: '결투를 하는 동안에는 구경할 수 없어요.', netOff: '인터넷이 끊겨서 구경을 마쳤어요.',
  away: '잠깐 자리를 비웠어요', menu: '창을 보는 중', story: '이야기를 보는 중',
  askH: '계속 볼까요?', askD: '10분이 지났어요.', stay: '계속 보기', stop: '그만 보기',
  scn: function (n, nm) { return '시나리오 ' + n + ' · ' + nm; }, pit: function (n) { return '갱도 ' + n + '층'; }, stand: '마지막 물결', duel: '결투', win: '이겼어요!', lose: '졌어요'
};
var CHEER = DS.WATCH_CHEER = ['힘내요!', '잘한다!', '멋져요!', '조심해요!', '최고예요!', '할 수 있어요!'];
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function okId(id) { return typeof id === 'string' && /^[A-Za-z0-9_.~:@+-]{1,200}$/.test(id) && id !== '.' && id !== '..' ? id : null; }
function int(v, lo, hi) { return typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null; }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"'`\\]/g, '').trim()).slice(0, n).join(''); }
function nameOK(n) { try { return !!(n && DS.nameOK && DS.nameOK(n)); } catch (x) { return false; } }
function safeName(v, d) { var n = typeof v === 'string' ? clean(v, 12) : ''; return nameOK(n) ? n : d; }

// ───────── 저장 칸 (설정 하나) ─────────
DS.watchAllow = function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.wt === false); };
var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function () { var r = fx0.apply(this, arguments); if (r && r.opt && typeof r.opt === 'object' && r.opt.wt != null && r.opt.wt !== false) delete r.opt.wt; return r; };
(DS.onlineXP = DS.onlineXP || []).push(function (s) { return DS.watchAllow(s) ? null : { nw: 1 }; });      // 끈 사람만 표시를 싣는다 (켠 사람의 공개 기록은 예전과 같다)

// ───────── 받은 장면 글 → 믿을 수 있는 장면 (순수 · 시험이 바로 부른다) ─────────
//   글 = JSON [1, 곳, 사람들, 장면들, 하는 일]
//   곳 = { m: 't' 마을 | 'f' 들판 | 's' 본편 | 'p' 갱도 | 'x' 마지막 물결 | 'd' 결투, z 지역 이름이나 번호, k 곳의 차례, w 폭 · r 칸 글자 · th 땅 · sd 씨앗 · dc 소품 (지역이 아닐 때만) }
//   사람 = [번호, 편 0 우리 · 1 적, 몫 0 가주 · 1 가문원 · 2 몬스터 · 3 보스 · 4 그림자, 그림 이름, 빛깔, 종류, 병과, 단, 표시, 폭, 높이, 강화]
//   장면 = [때 ms, 눈길 번호, 싸움 중, [번호, x, y, 체력 0~100, 표시 …], [사건 …]]
var ROLE = ['cmd', 'merc', 'mob', 'boss', 'shade'], KIND = ['slash', 'arrow', 'bolt', 'thrust'], RB = { big: 1, fly: 2, elite: 4, crew: 8, gold: 16, ar: 32, hero: 64 };
var SPOK = {};
function spriteOK(n) {
  if (typeof n !== 'string' || !/^[A-Za-z0-9_][A-Za-z0-9_~.+#=,-]{0,139}$/.test(n)) return false;
  var b = n.split(/[#~]/)[0]; if (own(SPOK, b)) return SPOK[b];
  var ok = own(DS.SPR, b) || own(DS.LOOKP, b) || !!(DS.mon6 && own(DS.mon6.MON6, b)); if (!ok && DS.artSpec2) { try { ok = !!DS.artSpec2(b); } catch (x) { ok = false; } }
  if (Object.keys(SPOK).length > 600) SPOK = {}; return (SPOK[b] = ok);
}
function typeOK(t) { return typeof t === 'string' && (own(DS.ENEMIES, t) || own(DS.BOSSES, t)); }
function tilesOf(s, w, h) {
  if (typeof s !== 'string' || s.length > 240) return []; var p = s.split('.'), out = [];
  for (var i = 0; i + 1 < p.length && out.length < 30; i += 2) { var x = +p[i], y = +p[i + 1]; if (x === Math.floor(x) && y === Math.floor(y) && x >= 0 && y >= 0 && x < w && y < h) out.push([x, y]); }
  return out;
}
function sceneOf(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
  var m = o.m, k = int(o.k, 0, 1e6), S = { m: m, k: k == null ? 0 : k, name: '' };
  if (m === 't' || m === 'f') {
    if (typeof o.z !== 'string' || !own(DS.ZONES, o.z) || !DS.zoneBase) return null;
    var z; try { z = DS.zoneBase(o.z); } catch (x) { return null; }
    if (!!z.town !== (m === 't')) return null;
    S.z = o.z; S.name = DS.ZONES[o.z].name; S.rows = z.rows; S.theme = z.theme; S.seed = z.seed; S.w = z.w; S.h = z.h; S.zone = z; return S;
  }
  if (['s', 'p', 'x', 'd'].indexOf(m) < 0) return null;
  var w = int(o.w, 0, 99), r = o.r; if (!(w >= 8 && w <= 40) || typeof r !== 'string' || r.length % w || r.length / w < 8 || r.length / w > 48) return null;
  for (var i = 0; i < r.length; i++) if (!own(DS.TILE_CH, r[i])) return null;
  S.w = w; S.h = r.length / w; S.rows = []; for (i = 0; i < S.h; i++) S.rows.push(r.substr(i * w, w));
  S.theme = typeof o.th === 'string' && DS.WATCH_THEME(o.th) ? o.th : 'grass'; S.seed = int(o.sd, 0, 1e6) || 1;
  var sc = null, n = int(o.z, 0, 9999) || 0;
  if (m === 's') { try { sc = n && DS.scn ? DS.scn(n) : null; } catch (x) { sc = null; } if (!sc) return null; S.name = T.scn(n, sc.name); } else S.name = m === 'p' ? T.pit(n) : m === 'x' ? T.stand : T.duel;
  S.dc = (Array.isArray(o.dc) ? o.dc : []).slice(0, 10).map(function (d) { return Array.isArray(d) && spriteOK(d[2]) && int(d[0], 0, w - 1) === d[0] && int(d[1], 0, S.h - 1) === d[1] ? { x: d[0], y: d[1], sprite: d[2] } : null; }).filter(Boolean);
  return S;
}
var THEMES = null;
DS.WATCH_THEME = function (t) {      // 아는 땅인가 (지역 · 시나리오가 쓰는 것)
  if (!THEMES) { THEMES = { grass: 1, highland: 1, nether: 1, moon: 1, coast: 1, palace: 1, ruins: 1 }; for (var z in DS.ZONES) THEMES[DS.ZONES[z].theme] = 1; (DS.SCENARIOS || []).forEach(function (s) { if (s.theme) THEMES[s.theme] = 1; }); ((DS.PIT && DS.PIT.themes) || []).forEach(function (t0) { if (typeof t0 === 'string') THEMES[t0] = 1; }); (DS.CAVES || []).forEach(function (c) { if (c && c.theme) THEMES[c.theme] = 1; }); }
  return own(THEMES, t);
};
function unitOf(a, S) {
  if (!Array.isArray(a)) return null;
  var i = int(a[0], 0, 99999), side = a[1] === 1 ? 'enemy' : a[1] === 0 ? 'ally' : null, role = ROLE[a[2]], fw = int(a[9], 1, 6) || 1, fh = int(a[10], 1, 6) || 1, bits = int(a[8], 0, 255) || 0;
  if (i !== a[0] || !side || !role || !spriteOK(a[3])) return null;
  var type = typeOK(a[5]) ? a[5] : ''; if ((fw > 1 || fh > 1 || role === 'boss') && !type) return null;      // 큰 몸 · 보스는 아는 종류만
  var cls = typeof a[6] === 'string' && own(DS.CLASSES, a[6]) ? a[6] : '', tier = int(a[7], 1, DS.MAX_TIER || 11) || 1;
  var u = { id: 'w' + i, side: side, role: role === 'mob' || role === 'shade' ? (side === 'ally' ? 'merc' : 'mob') : role, sprite: a[3], pal: typeof a[4] === 'string' && /^[A-Za-z0-9_:#-]{1,24}$/.test(a[4]) ? a[4] : null, type: type, cls: cls, tier: tier, big: !!(bits & RB.big), tags: bits & RB.fly ? ['fly'] : [], enh: int(a[11], 0, 40) || 0,
    fw: fw, fh: fh, x: 0, y: 0, hp: 100, mhp: 100, mp: 0, mmp: 0, gauge: 100, uc: 0, face: 1, skills: [], cd: {}, buffs: {}, st: {}, fx: null, auto: true, aggro: false, dead: false, name: '', alt6: 1, nm6: 1, L: 1, sx: '' };
  if (bits & RB.elite) u.elite = 1; if (bits & RB.crew) u.eliteCrew = 1; if (bits & RB.gold) u.gp = 1; if (bits & RB.ar) u.arSide = 1; if (bits & RB.hero) u.hero = 1;
  if (u.role === 'cmd' && cls) u.name = DS.CLASSES[cls].name;      // 이름은 받지 않는다: 가문은 병과 이름, 맹주는 목록에서 고른 그 이름 (addU)
  return u;
}
function evOf(e, S, seen) {
  if (!Array.isArray(e) || e.length > 9) return null;
  var o = int(e[1], 0, 9); if (o == null) o = 0; var w = S.w, h = S.h, id = own(seen, e[2]) ? 'w' + e[2] : null, x, y;
  switch (e[0]) {
    case 'a': x = int(e[5], 0, w - 1); y = int(e[6], 0, h - 1); return id && x != null && y != null ? { o: o, t: 'atk', id: id, tid: own(seen, e[3]) ? 'w' + e[3] : null, kind: KIND[e[4]] || 'slash', tx: x, ty: y } : null;
    case 'h': x = int(e[3], 0, 9999999); return id && x != null ? { o: o, t: 'hit', id: id, v: x, crit: e[4] === 1, by: own(seen, e[5]) ? 'w' + e[5] : null } : null;
    case '+': x = int(e[3], 1, 9999999); return id && x != null ? { o: o, t: 'heal', id: id, v: x } : null;
    case 's': x = int(e[4], 0, w - 1); y = int(e[5], 0, h - 1); return id && typeof e[3] === 'string' && own(DS.SKILLS, e[3]) && x != null && y != null ? { o: o, t: 'skill', id: id, sk: e[3], fx: DS.SKILLS[e[3]].fx, tiles: tilesOf(e[6], w, h), from: [x, y] } : null;
    case 'c': x = int(e[3], 1, 80); y = tilesOf(e[4], w, h); return id && x != null && y.length ? { o: o, t: 'cast', id: id, tid: 'c' + e[2], tiles: y, dur: x / 10, side: seen[e[2]].side } : null;
    case 'd': return id ? { o: o, t: 'die', id: id, flee: e[3] === 1 } : null;
    case 'w': case 'l': return { o: 9, t: e[0] === 'w' ? 'win' : 'lose' };
  }
  return null;
}
DS.watchParse = function (str) {
  if (typeof str !== 'string' || str.length > W.maxIn) return null;
  var a; try { a = JSON.parse(str); } catch (x) { return null; }
  if (!Array.isArray(a) || a[0] !== 1) return null;
  var S = sceneOf(a[1]); if (!S || !Array.isArray(a[2]) || !Array.isArray(a[3])) return null;
  var R = {}, n = 0; a[2].slice(0, W.inU).forEach(function (r) { var u = unitOf(r, S); if (u) { R[r[0]] = u; n++; } }); if (!n) return null;
  var F = a[3].slice(-4).map(function (f) {
    if (!Array.isArray(f) || !Array.isArray(f[3])) return null;
    var t = int(f[0], 0, 1e9); if (t == null) return null;
    var out = { t: t, foc: own(R, f[1]) ? 'w' + f[1] : null, combat: f[2] === 1, u: [], ev: [] }, seen = {}, l = f[3], i;
    for (i = 0; i + 4 < l.length && out.u.length < W.inU; i += 5) {
      var u = own(R, l[i]) ? R[l[i]] : null, x = int(l[i + 1], 0, S.w - 1), y = int(l[i + 2], 0, S.h - 1), hp = int(l[i + 3], 0, 100), b = int(l[i + 4], 0, 7);
      if (!u || own(seen, l[i]) || x == null || y == null || hp == null) continue;
      seen[l[i]] = u; out.u.push({ d: u, id: u.id, x: x, y: y, hp: Math.max(1, hp), face: b & 1 ? -1 : 1, aggro: !!(b & 2) });
    }
    for (i in R) if (!own(seen, i)) seen[i] = R[i];      // 이번 장면에 없어도 사람들에 있으면 (방금 쓰러진 이) 사건은 받는다
    (Array.isArray(f[4]) ? f[4] : []).slice(0, 40).forEach(function (e) { var v = evOf(e, S, seen); if (v) out.ev.push(v); });
    return out.u.length ? out : null;
  }).filter(Boolean);
  return F.length ? { S: S, F: F, d: int(a[4], 0, 3) || 0, sq: typeof a[5] === 'string' ? a[5] : '' } : null;
};

if (typeof window === 'undefined' || typeof document === 'undefined' || !DS.ui || !DS.View) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function A(n) { try { U.A(n); } catch (x) {} }
function N() { return DS.liveNet ? DS.liveNet.get() : null; }
function kd() { return (DS.liveNet && DS.liveNet.kind()) === 'db' ? 'db' : 'room'; }
function perf() { return performance.now(); }
function myName() { var s = G.save, h = s && s.chars && s.chars[s.hero]; try { return clean(DS.playerName ? DS.playerName(s) : DS.charName ? DS.charName(h, s) : s.name, 12); } catch (x) { return ''; } }
function tag8() { var k = Math.random().toString(36).slice(2, 10).replace(/[^a-z0-9]/g, '0'); while (k.length < 8) k += '0'; return k; }
var DENIED = false, NOSEE = {}, SEQ = 0;
DS.watchDenied = function () { DENIED = true; if (C.on) castOff(); if (SEE) end(T.denied); };
DS.watchOK = function () { return !!(DS.liveNet && DS.liveNet.kind() && G && G.save && DS.watchAllow(G.save) && !DENIED); };
function stamp(o) { o.n = ++SEQ; o.v = String(DS.BUILD || ''); o.at = Date.now(); return o; }

// ───────── 노는 쪽: 보고 있는 사람이 있을 때만 뜨고 보낸다 ─────────
var CUR = null;      // 마지막으로 그린 내 화면 (본 화면 또는 결투 화면)
var C = { on: false, who: {}, no: {}, tm: 0, ev: [] };
function duelView(v) { var a = v && v.cv; return !!(a && a.classList && a.classList.contains('ar-cv') && a.isConnected); }
var VP = DS.View.prototype, fr0 = VP.frame;
VP.frame = function (dt, evs) {
  if (this === G.view || this === CUR || duelView(this)) { CUR = this; if (C.on && evs && evs.length) { try { tap(this.sim, evs); } catch (x) { if (DS.DEBUG) throw x; } } }
  return fr0.apply(this, arguments);
};
function idx(u) { var i = C.ids[u.id]; if (i == null || C.refs[i] !== u) { i = C.ids[u.id] = ++C.nid; C.refs[i] = u; } return i; }
function flat(t, max) { var out = []; for (var i = 0; t && i < t.length && i < max; i++) out.push(t[i][0] | 0, t[i][1] | 0); return out.join('.'); }
function tap(sim, evs) {
  if (sim !== C.sim || C.ev.length > 160) return;
  var o = Math.max(0, Math.min(9, Math.floor((perf() - C.sampAt) / W.samp * 10))), i, e, u, v;
  for (i = 0; i < evs.length; i++) {
    e = evs[i]; u = e.id && sim.byId[e.id]; if (e.t === 'win' || e.t === 'lose') { C.ev.push([e.t.charAt(0)]); continue; } if (!u) continue;
    if (e.t === 'atk') { v = e.tid && sim.byId[e.tid]; C.ev.push(['a', o, idx(u), v ? idx(v) : 0, Math.max(0, KIND.indexOf(e.kind)), e.tx | 0, e.ty | 0]); }
    else if (e.t === 'hit') { v = e.by && sim.byId[e.by]; C.ev.push(['h', o, idx(u), Math.round(+e.v) || 0, e.crit ? 1 : 0, v ? idx(v) : 0]); }
    else if (e.t === 'heal') C.ev.push(['+', o, idx(u), Math.round(+e.v) || 0]);
    else if (e.t === 'skill') { v = e.from || [u.x, u.y]; C.ev.push(['s', o, idx(u), String(e.sk || ''), v[0] | 0, v[1] | 0, flat(e.tiles, 25)]); }
    else if (e.t === 'cast' && e.side === 'enemy') C.ev.push(['c', o, idx(u), Math.max(1, Math.min(80, Math.round((+e.dur || 1) * 10))), flat(e.tiles, 25)]);
    else if (e.t === 'die') C.ev.push(['d', o, idx(u), e.flee ? 1 : 0]);
  }
}
// 많은 사건을 추린다: 맞은 숫자는 한 사람에 하나로 더하고, 같은 이의 평타는 하나만
function pack(evs, keep) {
  var hit = {}, hl = {}, at = {}, n = { s: 0, c: 0 }, out = [];
  evs.forEach(function (e) {
    if (e[0] === 'w' || e[0] === 'l') { out.push(e); return; }
    if (e[0] !== 'd' && !keep[e[2]]) return;
    if (e[0] === 'h') { if (hit[e[2]]) { hit[e[2]][3] += e[3]; hit[e[2]][4] |= e[4]; } else out.push(hit[e[2]] = e.slice()); }
    else if (e[0] === '+') { if (e[3] > 0) { if (hl[e[2]]) hl[e[2]][3] += e[3]; else out.push(hl[e[2]] = e.slice()); } }
    else if (e[0] === 'a') { if (!at[e[2]]) { at[e[2]] = 1; out.push(e); } }
    else if (e[0] === 's') { if (n.s++ < 7) out.push(e); } else if (e[0] === 'c') { if (n.c++ < 5) out.push(e); } else out.push(e);
  });
  return out.slice(0, 36);
}
function sceneNow() {
  var v = CUR && CUR !== G.view && !duelView(CUR) ? (CUR = G.view) : CUR || G.view; if (!v || !v.sim || !v.map || !G.save) return null;
  var o = { m: 'f' }, z = G.zone;
  if (v !== G.view) { o.m = 'd'; o.z = 0; } else if (G.stand) { o.m = 'x'; o.z = 0; } else if (G.scn) { o.m = G.scn.pit ? 'p' : 's'; o.z = (G.scn.pit || G.scn.id) | 0; } else if (z) { o.m = z.town ? 't' : 'f'; o.z = z.id; } else return null;
  if (o.m !== 't' && o.m !== 'f') {
    var rows = v.map.rows; o.w = rows[0].length; o.r = rows.join(''); o.th = String(v.map.theme || 'grass'); o.sd = Math.abs(+v.map.seed | 0) || 1;
    o.dc = (v.map.decor || []).slice(0, 10).map(function (d) { return d && d.sprite ? [d.x | 0, d.y | 0, String(d.sprite)] : null; }).filter(Boolean);
  }
  return { o: o, v: v, sim: v.sim };
}
function spriteNow(u) {
  var a = DS.unitSprite(u), nm = a[0]; if ((u.side === 'ally' || u.arSide) && !a[1]) { try { nm = DS.unitSpriteName(u.arSide ? Object.assign(Object.create(u), { side: 'ally' }) : u); } catch (x) { nm = a[0]; } }
  return [String(nm).replace(/~die$/, '').slice(0, 139), a[1] || 0];
}
function rosterRow(i, u) {
  var sp = spriteNow(u), big = (u.fw || 1) > 1 || (u.fh || 1) > 1, role = u.role === 'cmd' ? 0 : u.role === 'boss' && !u.fake ? 3 : u.role === 'shade' ? 4 : u.side === 'ally' ? 1 : 2;
  var b = (u.big ? RB.big : 0) | (u.tags && u.tags.indexOf('fly') >= 0 ? RB.fly : 0) | (u.elite != null || u.nmk || u.pitElite ? RB.elite : 0) | (u.eliteCrew != null ? RB.crew : 0) | (u.gp ? RB.gold : 0) | (u.arSide ? RB.ar : 0) | (u.hero ? RB.hero : 0);
  return [i, u.side === 'enemy' ? 1 : 0, role, sp[0], sp[1], big || role === 3 || typeOK(u.type) ? String(u.type || '') : '', own(DS.CLASSES, u.cls) ? u.cls : '', u.tier | 0 || 1, b, u.fw | 0 || 1, u.fh | 0 || 1, Math.min(40, u.enh | 0)];
}
function doing() {
  if (document.querySelector('#app .ov.story:not(.ghost)')) return 2;
  return CUR === G.view && G.hold > 0 ? 1 : 0;
}
function sample() {
  var sc = sceneNow(), now = perf(); if (!sc) return null;
  if (sc.sim !== C.sim) { C.sim = sc.sim; C.ids = {}; C.refs = {}; C.nid = 0; C.key++; C.ev = []; C.fr = []; }
  sc.o.k = C.key; C.scene = sc.o;
  var f = sc.sim.byId[sc.v.focus] || sc.sim.byId[sc.sim.leader] || sc.sim.units[0]; if (!f) return null;
  var L = [], full = sc.o.m === 'd';
  sc.sim.units.forEach(function (u) { if (u.dead) return; var dx = Math.abs(u.x - f.x), dy = Math.abs(u.y - f.y); if (!full && (dx > W.rx || dy > W.ry)) return; L.push([u === f ? -99 : (u.side === 'ally' ? -40 : 0) + (u.role === 'boss' ? -30 : 0) + dx + dy, u]); });
  L.sort(function (a, b) { return a[0] - b[0]; });
  var fl = [], keep = {}; L.slice(0, W.maxU).forEach(function (p) { var u = p[1], i = idx(u); keep[i] = 1; fl.push(i, u.x | 0, u.y | 0, Math.max(1, Math.min(100, Math.ceil(100 * u.hp / Math.max(1, u.mhp)))), (u.face < 0 ? 1 : 0) | (u.aggro ? 2 : 0)); });
  var F = [Math.round(now - C.t0), idx(f), sc.sim.combat ? 1 : 0, fl, pack(C.ev, keep)]; C.ev = []; C.sampAt = now;
  return F;
}
// 장면 글 만들기. 길면 먼 유닛부터, 그다음 사건의 칸부터 던다 (한 통의 크기에 위가 있다)
function build(frames) {
  var i, str = '', cuts = [W.maxU, 24, 17, 11, 7], sq = DS.squadPack ? DS.squadPack(G.save, 1) : '';      // 여섯째 칸: 지금 부대 (squadview.js). 예전 판의 보는 쪽은 읽지 않고 넘어간다
  for (i = 0; i < cuts.length; i++) {
    var R = {}, fs = frames.map(function (f) { var u = f[3].slice(0, cuts[i] * 5), j; for (j = 0; j < u.length; j += 5) R[u[j]] = 1; f[4].forEach(function (e) { if (e[0] === 'd' && C.refs[e[2]]) R[e[2]] = 1; }); return [f[0], f[1], f[2], u, i > 2 ? f[4].filter(function (e) { return e[0] !== 's' && e[0] !== 'c'; }) : f[4]]; });
    str = JSON.stringify([1, C.scene, Object.keys(R).slice(0, W.inU).map(function (k) { return rosterRow(+k, C.refs[k]); }), fs, doing(), sq]);
    if (str.length <= W.maxLen) break;
  }
  return str;
}
function watchers() { return Object.keys(C.who); }
function tick() {
  if (!C.on) return;
  var k = kd(), now = Date.now(), ch = false; watchers().forEach(function (id) { if (now - C.who[id].at > W.drop[k]) { delete C.who[id]; ch = true; } }); for (var x in C.no) if (now - C.no[x] > 8000) delete C.no[x];
  if (ch) pill(); if (!watchers().length) { castOff(); return; }
  if (document.hidden) return;
  var F = sample(); if (!F) { if (now - C.sentAt > W.idle[k]) send({ off: 2 }); return; }
  var sig = JSON.stringify([C.key, F[1], F[2], F[3], doing()]), moved = sig !== C.sig || F[4].length > 0; C.sig = sig;
  C.fr.push(F); if (C.fr.length > 3) C.fr.shift();
  if (!moved && !C.due && now - C.sentAt < W.idle[k]) { C.fr = [F]; return; }      // 가만히 있으면 쓰지 않는다
  if (moved) C.due = 1;
  if (now - C.sentAt >= W.gap[k] - 120) { send({ f: build(C.fr) }); C.fr = []; C.due = 0; }
}
function send(x) {
  var n = N(), l = watchers(); if (!n || !l.length && !x.end) return;
  var o = stamp({ st: 'show', to: l[0] || x.to, k: C.k }), no = Object.keys(C.no); if (no.length) o.no = no.slice(0, 8); for (var i in x) if (i !== 'end') o[i] = x[i];
  C.sentAt = Date.now(); C.sends++; n.pubW(o);
}
function castOn() {
  if (C.on) return; var p = perf();
  C = { on: true, who: C.who, no: C.no, k: tag8(), t0: p - 5000, sampAt: p, sentAt: 0, sends: 0, sim: null, ids: {}, refs: {}, nid: 0, key: 0, ev: [], fr: [], sig: '', due: 1, tm: setInterval(function () { try { tick(); } catch (x) { if (DS.loopErr) DS.loopErr(x, 'watch'); } }, W.samp) };
}
function castOff(why) {
  if (!C.on) return; clearInterval(C.tm); var last = watchers()[0]; C.on = false; C.who = {}; C.sim = null; C.refs = {}; C.ev = []; pill();
  var n = N(); if (!n) return;
  if (why && last) { send({ end: 1, to: last, off: why }); setTimeout(function () { if (!C.on && !SEE) n.pubW(null); }, 4000); } else if (!SEE) n.pubW(null);
}
// 구경 청이 왔다 (live.js 가 모든 소식을 여기로도 보낸다)
function hearWatch(from, o, stale) {
  if (o === null || o.to !== DS.liveNet.me() || typeof o.k !== 'string' || !/^[a-z0-9]{6,16}$/.test(o.k)) return;
  if (stale && !(Math.abs(Date.now() - (+o.at || 0)) < 45000)) return;      // 켜자마자 딸려 온 옛 청
  var w = C.who[from], n = +o.n || 0; if (w && w.k === o.k && n <= w.n) return;
  if (!G.save || SEE) return;      // 나도 누군가를 구경하는 중: 내 문서의 'watch' 를 보고 상대가 안다
  if (!DS.watchAllow(G.save) || DENIED) { if (C.no[from] && Date.now() - C.no[from] < 3000) return; C.no[from] = Date.now(); if (!C.on) { var nn = N(); if (nn) { nn.pubW(stamp({ st: 'show', to: from, k: tag8(), no: [from], off: 1 })); setTimeout(function () { if (!C.on && !SEE) nn.pubW(null); }, 4000); } } return; }
  if (!w && watchers().length >= W.maxSee) { C.no[from] = Date.now(); C.due = 1; return; }
  var ch = int(o.ch, 0, 1e6) || 0, cw = int(o.cw, 0, CHEER.length - 1);
  if (!w || w.k !== o.k) { w = C.who[from] = { k: o.k, n: n, at: Date.now(), nm: safeName(o.nm, T.some), ch: ch, cat: 0 }; delete C.no[from]; if (!C.on) castOn(); C.due = 1; C.sentAt = Math.min(C.sentAt, Date.now() - W.gap[kd()] + 400); try { tick(); } catch (x) { if (DS.DEBUG) throw x; } pill(); A('tap'); return; }
  w.n = n; w.at = Date.now();
  if (ch > w.ch) { w.ch = ch; if (cw != null && Date.now() - w.cat > W.cheerGap / 2) { w.cat = Date.now(); cheerIn(w.nm, CHEER[cw]); } }
}
DS.watchHere = function (ids) { if (!C.on) return; var ch = false; watchers().forEach(function (id) { if (ids.indexOf(id) < 0) { delete C.who[id]; ch = true; } }); if (ch) { pill(); if (!watchers().length) castOff(); } };      // 목록에서 빠졌다: 구경을 마쳤거나 방을 나갔다
DS.watchSee = function (id) { return !!SEE && SEE.id === id; };
DS.watchHear = function (from, raw, stale) {
  if (raw === null) { if (C.who[from]) { delete C.who[from]; pill(); if (!watchers().length) castOff(); } return; }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return;
  if (raw.st === 'watch') hearWatch(from, raw, stale);
  if (SEE && SEE.id === from) hearShow(raw, stale);
};
// 화면이 가려지면 보내기를 멈춘다 (한 번 알리고). 창을 닫을 때도 알려 본다
document.addEventListener('visibilitychange', function () {
  if (C.on) { if (document.hidden) send({ z: 1 }); else { C.due = 1; C.fr = []; C.ev = []; } }
  if (SEE) seeHide(document.hidden);
});
window.addEventListener('pagehide', function () { try { if (C.on) castOff(); if (SEE) end('', true); } catch (x) {} });

// ── 작은 알림과 「접속 n명」 칩: 아래 띠 바로 위 왼쪽. 화면을 가리지 않게 한 곳에만 쌓는다 ──
var BOX = null, CHEERT = 0;
function box() {
  if (BOX && BOX.isConnected) return BOX;
  BOX = document.createElement('div'); BOX.id = 'onlDock'; BOX.innerHTML = '<div id="wtSeen" role="status" hidden><i class="onl-dot"></i><span></span></div><button id="onlChip" type="button" hidden><i class="onl-dot"></i><span></span></button>';
  (document.getElementById('app') || document.body).appendChild(BOX);
  BOX.querySelector('#onlChip').addEventListener('click', function () { A('tap'); DS.openMenu('online'); });
  return BOX;
}
function seat() {      // 아래 띠 위에 앉힌다 (결투 화면이면 그 단추 줄 위)
  var b = box(), app = document.getElementById('app').getBoundingClientRect(), du = document.querySelector('#app .ov.arena:not(.ghost) .ar-ctl'), up = du ? du.parentNode.querySelector('.ar-tcast') : document.getElementById('info'), el = du || document.getElementById('bot'), r = el && el.getBoundingClientRect(), r2 = up && up.getBoundingClientRect(), top = r ? r.top : 0;
  if (r && r2 && r2.height && r2.bottom <= r.bottom && r2.top < top && r2.top > app.top + app.height * 0.4) top = r2.top;      // 눕힌 화면의 안내 줄 · 결투의 해설 줄 위로
  var side = r && r.width && r.width < app.width * 0.7 && r.height > app.height * 0.5;      // 눕힌 화면: 띠가 옆에 선다
  b.style.bottom = Math.round(r && r.height && !side ? Math.max(8, app.bottom - top + 8) : 12) + 'px'; b.style.left = Math.round(side && r.left - app.left < app.width * 0.3 ? r.right - app.left + 8 : du ? Math.max(8, r.left - app.left + 8) : 8) + 'px'; b.classList.toggle('duel', !!du);
}
function put(el, txt, on) { if (el.hidden !== !on) el.hidden = !on; if (on) { var s = el.querySelector('span'); if (s.textContent !== txt) s.textContent = txt; } }
function pill() {
  var l = watchers(), el = box().querySelector('#wtSeen'); if (Date.now() < CHEERT) return;
  el.classList.remove('ch'); put(el, l.length ? T.seen(C.who[l[0]].nm, l.length) : '', C.on && l.length > 0); seat();
}
function cheerIn(nm, say) {
  var el = box().querySelector('#wtSeen'); CHEERT = Date.now() + 3600; put(el, nm + ' 님: ' + say, true); el.classList.remove('ch'); void el.offsetWidth; el.classList.add('ch'); seat(); A('ok');
  try { var v = CUR || G.view, u = v && v.sim && v.sim.byId[v.focus]; if (u && v.vu[u.id]) v.float(u.x, u.y, say, '#ffd3e0', { dy: -34, life: 2.4, slow: true }); } catch (x) {}
  setTimeout(pill, 3700);
}
// 접속한 사람 수: 마을에 있을 때만, 3분에 한 번까지. 방(아티팩트)이면 이미 들리는 것을 센다 (읽기 없음). 웹이면 「최근 5분에 기록을 올린 사람」만 한 번 읽는다 (사람 수만큼만 읽는다 · 구독하지 않는다)
var CH = { n: 0, at: 0, busy: false, reads: 0 };
function chipShow() {
  var b = box().querySelector('#onlChip'), z = G.zone, ok = !!(G.running && G.save && z && z.town && !G.scn && !G.ending && !SEE && CH.n > 0) && !document.getElementById('s-game').hidden;
  put(b, ok ? T.chip(CH.n + 1) : '', ok); if (ok || C.on) seat();
}
function chipTick() {
  try {
    var O = DS.Online, z = G.zone; if (C.on) pill();
    if (!O || O.st !== 'ready' || !O.uid || !DS.liveNet || !G.save) { CH.n = 0; chipShow(); return; }
    var town = !!(z && z.town && !G.scn) && !document.hidden;
    if (town) {
      if (DS.liveNet.kind() === 'room' && !DS.liveNet.mock()) CH.n = DS.liveNet.ids().filter(function (id) { return id !== O.uid; }).length;
      else if (O.plUnsub) CH.n = O.onlineSet().others;      // 현황 탭을 연 적이 있으면 그 구독이 이미 알고 있다
      else if (O.db && !CH.busy && Date.now() - CH.at > W.chipGap) {
        CH.busy = true; CH.at = Date.now();
        var q = null; try { q = O.db.collection('players').where('at', '>', Date.now() - 300000).orderBy('at', 'desc').limit(30).get(); } catch (x) { q = null; }
        Promise.resolve(q).then(function (sn) { var d = (sn && sn.docs) || []; CH.reads += Math.max(1, d.length); CH.n = d.filter(function (x) { return x && x.exists !== false && x.id !== O.uid; }).length; CH.busy = false; chipShow(); }, function () { CH.busy = false; CH.at = Date.now() + 600000; });
      }
    }
    chipShow();
  } catch (x) { if (DS.DEBUG) throw x; }
}
setInterval(chipTick, 2500);
DS.watchChip = function (force) { if (force) { CH.at = 0; CH.busy = false; } chipTick(); return CH; };

// ───────── 현황 탭 맨 위: 지금 접속한 사람 (online.js tabBody 가 부른다) ─────────
function rowHtml(r, me, champ) {
  var spr = '', nm = safeName(r.name, T.noName), hr = DS.hallRowOf ? DS.hallRowOf(r.id) : null, fam = me ? (DS.allyName ? safeName(DS.allyName(G.save), '') : '') : hr && hr.house ? hr.house : '';
  try { spr = (DS.squadFace && (me ? DS.squadFace(DS.squadPack(G.save, 0)) : r.sq && DS.squadFace(r.sq))) || U.sprTag(DS.lookName(r.cls, r.tier, r.tk), '', 2); } catch (x) { spr = ''; }
  var no = r.nw || NOSEE[r.id];
  return '<div class="row orow wtrow' + (me ? ' me' : '') + '"><span class="ofig">' + spr + '</span><div class="tx"><b>' + esc(nm) + (me ? ' <i class="own">' + T.me + '</i>' : '') + '</b><small>' + (fam && fam !== nm ? esc(fam) + ' 가문 · ' : '') + esc(r.zone && DS.ZONES[r.zone] ? DS.ZONES[r.zone].name : T.at) + '</small></div>' +
    (me ? '' : '<div class="wtbtn"><button class="btn small' + (no ? ' wtno' : ' gold') + '" data-wt="see" data-id="' + esc(r.id) + '" data-nm="' + esc(nm) + '"' + (no ? ' aria-disabled="true"' : '') + '>' + T.see + '</button>' + (champ ? '<button class="btn small" data-wt="fight" data-id="' + esc(r.id) + '">' + T.fight + '</button>' : '') + '</div>') + '</div>';
}
DS.watchNow = function (O, on) {
  var l = (O.players || []).filter(function (r) { return r.id !== O.uid && on.ids[r.id]; }).sort(function (a, b) { return b.at - a.at; }), s = G.save, me = null, more = Math.max(0, on.others - l.length), h;
  l = l.slice(0, 30);
  if (l.length && DS.hallPeek) DS.hallPeek(l.map(function (r) { return r.id; }), function () { O.redraw(); });
  if (s && O.sumOf) { var m = O.sumOf(s); if (m) me = { id: O.uid, name: m.name, cls: m.cls, tier: m.tier, zone: m.zone }; }
  h = '<div class="wtnow" id="wtNow"><h4><i class="onl-dot"></i>' + T.now + ' <b class="num">' + T.n(on.others + (me ? 1 : 0)) + '</b></h4>' + (me ? rowHtml(me, true) : '');
  h += l.map(function (r) { var c = DS.hallRowOf ? DS.hallRowOf(r.id) : null; return rowHtml(r, false, !!(c && c.champ)); }).join('');
  if (!l.length) h += '<p class="hint wtalone">' + (O.plState === 'ok' || O.plState === 'slow' ? (more ? T.more(more) : T.alone) : O.plState === 'err' ? '' : T.load) + '</p>'; else if (more) h += '<p class="hint wtalone">' + T.more(more) + '</p>';
  return h + '</div>';
};
DS.watchOpt = function () { var s = G.save, on = DS.watchAllow(s); return '<div class="row"><div class="tx"><b>' + T.optH + '</b><small>' + T.optD + '</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-wt="sw"' + (s ? '' : ' disabled') + '>' + (on ? T.on : T.off) + '</button></div>'; };
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-wt]'); if (!b || b.disabled) return;
  var k = b.dataset.wt, s = G.save;
  if (k === 'sw') {
    if (!s || !s.opt) return; if (DS.watchAllow(s)) { s.opt.wt = false; castOff(1); } else { delete s.opt.wt; if (DS.liveListen) DS.liveListen(); }
    A('tap'); U.persist(); if (DS.Online && DS.Online.redraw) DS.Online.redraw();
  } else if (k === 'see') { if (b.getAttribute('aria-disabled') === 'true') { A('deny'); U.toast(T.offWhy); return; } DS.peekStart(b.dataset.id, b.dataset.nm); }
  else if (k === 'squad' && DS.squadOpen) {      // 접속하지 않은 사람의 마지막 부대 · 내 부대
    A('tap'); var O = DS.Online, mine = O && b.dataset.id === O.uid, r = mine ? null : ((O && O.players) || []).filter(function (x) { return x.id === b.dataset.id; })[0];
    DS.squadOpen(safeName(b.dataset.nm, T.noName), mine ? DS.squadPack(s, 1) : r && r.sq, '', '');
  } else if (k === 'fight' && DS.hallChallenge) { A('tap'); DS.hallChallenge(b.dataset.id); }
});

// ───────── 보는 쪽 ─────────
var SEE = null;
DS.peekStart = function (id, name) {
  id = okId(id); var pub = pubSq(id); if (SEE || !id || !G.save) return null;
  var n = N(), why = !DS.liveNet || !DS.liveNet.kind() || !n ? T.need : DENIED ? T.denied : DS.liveNet.busy() ? T.inDuel : id === DS.liveNet.me() ? T.denied : ''; if (why) { A('deny'); if (pub && !SEE && id !== (DS.liveNet && DS.liveNet.me && DS.liveNet.me())) DS.squadOpen(safeName(name, T.noName), pub, '', why); else U.toast(why); return null; }
  if (C.on) castOff(3);      // 나를 보던 사람들에게 알리고 접는다
  var ov = U.overlay('<div class="wt-root"><canvas class="px wt-cv" aria-label="구경하는 화면"></canvas><div class="wt-top"><i class="onl-dot"></i><span><b></b><small></small></span></div><div class="wt-msg"><p></p></div><div class="wt-tip" role="status"></div><div class="wt-bot sq3"><div class="wt-sq"></div><button class="btn" data-wv="cheer" disabled>' + T.cheer + '</button><button class="btn" data-wv="squad" aria-pressed="true">' + T.sqHide + '</button><button class="btn gold" data-wv="out">' + T.out + '</button></div></div>', 'wtov modal');
  ov.classList.add('nodismiss');
  var q = function (s) { return ov.querySelector(s); }, now = Date.now();
  SEE = { id: id, k: tag8(), nm: safeName(name, T.noName), ov: ov, q: q, view: null, sim: null, key: null, buf: [], evq: [], t0: null, play: 0, lastT: -1, lastAt: 0, at: now, born: now, ask: now + W.ask, hid: 0, ch: 0, cw: 0, chAt: 0, raf: 0, us: {}, stat: { in: 0, fr: 0, bad: 0, wr: 0 }, un: null };
  SEE.pub = pub; squadPut(pub);
  q('.wt-top b').textContent = SEE.nm; note(T.link); A('open');
  G.peek = 1; ov.onclose = stopAll;
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wv]'); if (!b || b.disabled || !SEE) return; var k = b.dataset.wv;
    if (k === 'out') { A('close'); ov.close(); } else if (k === 'cheer') cheer(b);
    else if (k === 'squad') { var p = q('.wt-sq'); p.hidden = !p.hidden; b.textContent = p.hidden ? T.sqShow : T.sqHide; b.setAttribute('aria-pressed', !p.hidden); A('tap'); if (SEE.view) inset(); }
    else if (k === 'stay') { A('ok'); SEE.ask = Date.now() + W.ask; SEE.askEnd = 0; note(''); }
  });
  listen(); SEE.tm = setInterval(watchTick, 500); SEE.last = perf(); SEE.raf = requestAnimationFrame(draw);
  return SEE;
};
// 부대: 공개 기록에 실린 마지막 부대를 먼저 보이고, 장면이 오면 지금 부대로 바꾼다 (squadview.js)
function pubSq(id) { var r = ((DS.Online && DS.Online.players) || []).filter(function (x) { return x.id === id; })[0]; return r && r.sq && DS.squadRead && DS.squadRead(r.sq) ? r.sq : ''; }
function squadPut(t) {
  var S = SEE, el = S.q('.wt-sq'); if (!el || (t && t === S.sq)) return; var L = t && DS.squadRead ? DS.squadRead(t) : null; if (!L && S.sq) return;
  S.sq = L ? t : ''; var y = el.scrollTop; el.innerHTML = L ? DS.squadHtml(L) : '<p class="hint">' + T.sqWait + '</p>'; if (L) U.hydrate(el); el.scrollTop = y; if (S.view) inset();
}
function say() { var S = SEE, n = N(); if (!S || !n) return; S.sayAt = Date.now(); S.stat.wr++; n.pubW(stamp({ st: 'watch', to: S.id, k: S.k, nm: myName(), ch: S.ch, cw: S.cw })); }
function listen() { var S = SEE, n = N(); if (S.un) S.un(); say(); S.un = n.see(S.id, function (lv, first, err) { if (SEE !== S) return; if (err) { end(T.denied); return; } if (lv) hearShow(lv, first); }); }
function stopAll() {      // 창이 닫혔다 (어떤 길로든): 내 게임을 있던 그대로 되돌린다
  var S = SEE; if (!S) return; SEE = null; clearInterval(S.tm); cancelAnimationFrame(S.raf); if (S.un) S.un(); if (S.view) { S.view.map = null; S.view.sim = null; }
  G.peek = 0; G.last = perf(); var n = N(); if (n) n.pubW(null); chipShow();
}
function end(msg, quiet) { var S = SEE; if (!S) return; if (S.ov.isConnected) S.ov.close(); stopAll(); if (msg && !quiet) { A('cancel'); setTimeout(function () { U.toast(msg, 4200); }, 420); } }      // 닫히는 창의 그림이 걷힌 뒤에 (그 전에 띄우면 창 위 자리에 앉는다)
function tip(t) { var e = SEE && SEE.q('.wt-tip'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(function () { e.classList.remove('on'); }, 2200); }      // 구경하는 화면 안의 짧은 한 줄
DS.watchStop = function () { if (SEE) end('', true); };      // 실시간 결투가 시작된다 (나를 보던 사람은 그대로 그 결투를 본다)
function note(msg, ask) {
  var m = SEE.q('.wt-msg'); SEE.note = msg; m.hidden = !msg; m.classList.toggle('ask', !!ask);
  if (msg) { m.innerHTML = '<p></p>' + (ask ? '<small></small><div><button class="btn" data-wv="out">' + T.stop + '</button><button class="btn gold" data-wv="stay">' + T.stay + '</button></div>' : ''); m.querySelector('p').textContent = msg; if (ask) m.querySelector('small').textContent = ask; }
}
function cheer(b) {
  var S = SEE, now = Date.now(); if (now - S.chAt < W.cheerGap) return; S.chAt = now; S.ch++; S.cw = Math.floor(Math.random() * CHEER.length); say(); A('ok'); b.disabled = true; tip(T.cheered + '. ' + CHEER[S.cw]);
}
function seeHide(h) {
  var S = SEE; if (h) { S.hid = Date.now(); if (S.un) { S.un(); S.un = null; } var n = N(); if (n) n.pubW(null); return; }
  if (Date.now() - S.hid > 5 * 60000) { S.hid = 0; end(T.lost); return; }
  S.hid = 0; S.at = Date.now(); S.lastAt = 0; S.buf = []; S.evq = []; S.t0 = null; S.lastT = -1; S.last = perf(); listen();
}
function hearShow(o, first) {
  var S = SEE, fresh = Math.abs(Date.now() - (+o.at || 0)) < 20000; if (first && !fresh) return;      // 문서에 남아 있던 옛 장면은 쓰지 않는다
  if (S.hid) return;
  var f = o.st === 'show' ? o.f : typeof o.w === 'string' ? o.w : null, me = DS.liveNet.me();
  if (o.st === 'watch') { if (!S.lastAt || fresh) end(T.busy); return; }
  if (o.st !== 'show' && f == null) return;
  if (o.st === 'show') {
    if (Array.isArray(o.no) && o.no.indexOf(me) >= 0) { if (o.off) NOSEE[S.id] = 1; end(o.off ? T.offWhy : T.full); if (DS.Online && DS.Online.redraw) DS.Online.redraw(); return; }
    if (o.off === 1) { NOSEE[S.id] = 1; end(T.closed); return; } if (o.off === 3) { end(T.busy); return; } if (o.off === 2) { S.at = Date.now(); if (!S.view) note(T.title0); return; }
    if (o.z === 1) { S.at = Date.now(); S.awayAt = S.awayAt || S.at; note(T.away); return; }
  }
  if (f == null || f === S.lastF) return;
  var P = DS.watchParse(f); S.stat.in++; if (!P) { S.stat.bad++; return; }
  if (P.sq) squadPut(P.sq);
  S.lastF = f; S.at = Date.now(); S.awayAt = 0; if (S.note && !S.askEnd) note('');
  var again = P.S.k !== S.inKey || P.F[P.F.length - 1].t < S.lastT - 3000; S.inKey = P.S.k; if (again) { S.lastT = -1; S.buf = S.buf.slice(-1); }
  P.F.forEach(function (x) { if (x.t <= S.lastT) return; S.lastT = x.t; x.S = P.S; x.fresh = again; again = false; S.buf.push(x); S.stat.fr++; }); if (S.buf.length > 12) S.buf = S.buf.slice(-6);
  if (!S.lastAt) S.play = S.lastT; S.lastAt = perf(); S.doing = P.d; label(P);
}
function label(P) { var S = SEE, t = P.S.name + (P.d === 1 ? ' · ' + T.menu : P.d === 2 ? ' · ' + T.story : ''), el = S.q('.wt-top small'); if (el.textContent !== t) el.textContent = t; }
function watchTick() {
  var S = SEE, k = kd(), now = Date.now(); if (!S || S.hid) return;
  if (!S.ov.isConnected) { stopAll(); return; }
  if (typeof navigator !== 'undefined' && navigator.onLine === false && now - S.at > 8000) { end(T.netOff); return; }
  if (!S.lastAt && now - S.born > W.wait && now - S.at > W.wait) { var sq0 = S.sq || S.pub, nm0 = S.nm; if (sq0) { end('', true); DS.squadOpen(nm0, sq0, '', T.sqLast); } else end(T.noAns); return; }
  if (S.awayAt) { if (now - S.awayAt > W.away) { end(T.gone); return; } }
  else if (S.lastAt && now - S.at > W.lost[k]) { end(T.lost); return; }
  if (k === 'room' && !DS.liveNet.mock() && S.lastAt && !DS.liveOnline(S.id)) { S.goneAt = S.goneAt || now; if (now - S.goneAt > 3500) { end(T.gone); return; } } else S.goneAt = 0;
  if (now - (S.sayAt || 0) > W.ping[k]) say();
  var c = S.q('[data-wv="cheer"]'); if (c) c.disabled = !S.lastAt || now - S.chAt < W.cheerGap;
  if (now > S.ask) { if (!S.askEnd) { S.askEnd = now + W.askWait; note(T.askH, T.askD); A('open'); } else if (now > S.askEnd) end('', true); }
}
// ── 이어 그리기: 장면과 장면 사이를 걸음으로 잇는다 ──
function open(F) {
  var S = SEE, Z = F.S, sim = new DS.Sim({ map: Z.rows, mode: Z.m === 't' ? 'town' : Z.m === 'f' ? 'zone' : 'scn' }), pois = [], decor = Z.dc || [];
  if (Z.zone) {
    Z.zone.pois.forEach(function (p) { if (p.kind === 'visit' || p.kind === 'wivisit') return; var c = {}; for (var k in p) if (k !== 'state' && k !== 'sub') c[k] = p[k]; pois.push(c); if (p.t === 'npc') decor.push({ x: p.x, y: p.y, sprite: p.sprite || 'npc_' + (p.look % 4), flip: p.look % 2 === 1 }); });
  }
  S.us = {}; S.sim = sim; S.key = Z.k; S.evq = [];
  if (!S.view) { S.view = new DS.View(S.q('.wt-cv')); S.view.liveDuel = true; S.view.mtag = 'off'; S.view.drawFieldMarks = function () {}; }      // 내 진행으로 뜨는 길 표지는 그리지 않는다
  F.u.forEach(function (r) { addU(r); });
  S.view.setScene(sim, { rows: Z.rows, theme: Z.theme, seed: Z.seed, pois: pois, decor: decor }); inset(); S.view.snap = true;
}
function inset() { var S = SEE, b = S.q('.wt-bot').getBoundingClientRect(), t = S.q('.wt-top').getBoundingClientRect(), c = S.q('.wt-cv').getBoundingClientRect(), side = b.width < c.width * 0.6; S.view.inset = { top: Math.max(0, t.bottom - c.top), bottom: side ? 0 : Math.max(0, c.bottom - b.top) }; S.view.resize(); S.size = innerWidth + 'x' + innerHeight; }
function addU(r) { var u = {}, k; for (k in r.d) u[k] = r.d[k]; u.x = r.x; u.y = r.y; u.hp = r.hp; u.hpT = r.hp; u.face = r.face; u.aggro = r.aggro; if (u.hero) u.name = SEE.nm; SEE.sim.units.push(u); SEE.sim.byId[u.id] = u; SEE.us[u.id] = u; return u; }
function delU(id) { var S = SEE, u = S.us[id]; if (!u) return; delete S.us[id]; delete S.sim.byId[id]; S.sim.units = S.sim.units.filter(function (x) { return x !== u; }); }
function pathTo(u, x, y) {      // 사이 칸들 (막힌 칸은 돌아갈 수 있으면 돌아간다). 아주 멀면 null: 건너뛴 것으로 본다
  var out = [], cx = u.x, cy = u.y, sim = SEE.sim; if (Math.abs(x - cx) + Math.abs(y - cy) > 11) return null;
  while ((cx !== x || cy !== y) && out.length < 12) { var dx = x - cx, dy = y - cy, a = [cx + Math.sign(dx), cy], b = [cx, cy + Math.sign(dy)], f = !dx ? b : !dy ? a : Math.abs(dx) >= Math.abs(dy) ? a : b, g = f === a ? b : a; if (dx && dy && !sim.pass('foot', f[0], f[1]) && sim.pass('foot', g[0], g[1])) f = g; cx = f[0]; cy = f[1]; out.push(f); }
  return out;
}
function segment(F, from, to) {      // from → to (화면의 때 ms) 동안 F 의 모습이 되어 간다
  var S = SEE, V = S.view, here = {}, D = Math.max(80, to - from), dead = {};
  F.ev.forEach(function (e) { var at = from + D * (e.o / 10); if (e.t === 'die') dead[e.id] = 1; S.evq.push([at, e]); });
  F.u.forEach(function (r) {
    here[r.id] = 1; var u = S.us[r.id];
    if (!u) { u = addU(r); V.vu[u.id] = V.mkVu(u, false); return; }
    if (u.sprite !== r.d.sprite) u.sprite = r.d.sprite; u.hpT = r.hp; u.aggro = r.aggro; u.enh = r.d.enh; u.tier = r.d.tier;
    var last = u.path && u.path.length ? u.path[u.path.length - 1] : [u.x, u.y]; if (last[0] === r.x && last[1] === r.y) { if (!u.path || !u.path.length) u.face = r.face; }
    else { var p = pathTo(u, r.x, r.y), v = V.vu[u.id]; if (!p) { u.path = null; u.x = r.x; u.y = r.y; if (v) { v.x = v.tx = v.fx = r.x + (u.fw - 1) / 2; v.y = v.ty = v.fy = r.y + (u.fh - 1) / 2; v.t = 1; v.alpha = 0.2; } } else { u.path = p; u.stepAt = from; u.stepD = D / p.length; u.faceT = r.face; } }
  });
  Object.keys(S.us).forEach(function (id) { if (!here[id] && !dead[id]) S.evq.push([from, { t: 'die', id: id, flee: true }]); });
  S.sim.combat = F.combat; if (F.foc) { V.focus = F.foc; V.sel = F.foc; }
  S.evq.sort(function (a, b) { return a[0] - b[0]; }); S.segEnd = to;
}
function draw(now) {
  var S = SEE; if (!S) return; S.raf = requestAnimationFrame(draw);
  var dt = Math.min(0.1, Math.max(0, (now - S.last) / 1000)), out = [], k = kd(); S.last = now;
  if (S.hid || !S.lastAt) return;
  try {
    var aim = Math.min(S.lastT, S.lastT - W.delay[k] + (now - S.lastAt)), diff = aim - S.play;
    if (Math.abs(diff) > 5000) S.play = aim; else S.play = Math.min(S.lastT, S.play + dt * 1000 * (1 + Math.max(-0.2, Math.min(0.3, diff / 3000))));
    var F;
    while ((F = S.buf[0]) && (S.t0 == null || S.key !== F.S.k || F.fresh || S.play >= S.t0)) {
      S.buf.shift();
      if (S.t0 == null || S.key !== F.S.k || F.fresh || !S.sim) { open(F); S.t0 = F.t; S.play = Math.min(S.play, F.t); if (F.foc) { S.view.focus = F.foc; S.view.sel = F.foc; } S.sim.combat = F.combat; continue; }
      var a = Math.max(S.t0, F.t - 1500); if (S.play < a) S.play = a; segment(F, a, F.t); S.t0 = F.t;
    }
    if (!S.view) return;
    if (S.size !== innerWidth + 'x' + innerHeight) inset();
    var ids = Object.keys(S.us), i, u;
    for (i = 0; i < ids.length; i++) {
      u = S.us[ids[i]];
      while (u.path && u.path.length && S.play >= u.stepAt) { var p = u.path.shift(); if (p[0] !== u.x) u.face = p[0] < u.x ? -1 : 1; u.x = p[0]; u.y = p[1]; out.push({ t: 'move', id: u.id, x: p[0], y: p[1], dur: u.stepD / 1000 }); u.stepAt += u.stepD; }
      if (S.play >= (S.segEnd || 0) && u.hp !== u.hpT) u.hp = u.hpT;
    }
    var gone = [];
    while (S.evq.length && S.evq[0][0] <= S.play) { var e = S.evq.shift()[1]; u = e.id && S.us[e.id]; if (e.id && !u) continue; if (e.t === 'hit') { u.hp = Math.min(u.hp, u.hpT); } if (e.t === 'die') gone.push(e.id); if (e.t === 'win' || e.t === 'lose') { tip(e.t === 'win' ? T.win : T.lose); continue; } if (e.t === 'cast') (function (q) { setTimeout(function () { if (SEE === S && S.view && S.view.tele) delete S.view.tele[q.tid]; }, q.dur * 1000 + 150); })(e); if (e.t === 'skill' && S.view.tele) delete S.view.tele['c' + e.id.slice(1)]; out.push(e); }
    S.sim.t += dt; S.view.frame(dt, out); gone.forEach(delU);
  } catch (x) { if (DS.loopErr) DS.loopErr(x, 'watch'); }
}
// 시험
DS.watchState = function () { var S = SEE; return S ? { id: S.id, live: !!S.lastAt, key: S.key, zone: S.buf.length, note: S.note || '', place: S.q('.wt-top small').textContent, lag: Math.round(S.lastT - S.play), stat: S.stat, sim: S.sim, view: S.view, us: S.us } : null; };
DS.watchCast = function () { return { on: C.on, who: watchers(), sends: C.sends || 0, refs: C.refs, last: C.fr, key: C.key }; };
DS.watchReset = function () { if (SEE) end('', true); castOff(); NOSEE = {}; DENIED = false; CHEERT = 0; };

// 모양 (쓰는 곳이 이 파일뿐이라 여기에 둔다)
var css = document.createElement('style'); css.id = 'wtCss';
css.textContent = '#onlDock{position:absolute;left:8px;bottom:160px;z-index:20;display:flex;flex-direction:column;align-items:flex-start;gap:6px;max-width:min(260px,70%);pointer-events:none}#onlDock.duel{z-index:46}#onlDock>[hidden]{display:none}' +
  '#wtSeen,#onlChip{display:flex;align-items:center;gap:2px;max-width:100%;color:var(--bone);font:600 13px/18px var(--f-11);text-shadow:0 1px 2px #000}#wtSeen span,#onlChip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
  '#wtSeen{padding:4px 10px 4px 8px;border-radius:13px;background:rgba(15,13,24,.78);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#wtSeen.ch{color:#ffe0ea;box-shadow:inset 0 0 0 1px rgba(255,160,190,.55);animation:wtPop .3s ease-out}@keyframes wtPop{from{transform:scale(.86)}to{transform:none}}' +
  '#onlChip{pointer-events:auto;min-width:44px;min-height:44px;margin:-6px 0;padding:0;border:0;background:none}#onlChip::before{content:"";position:absolute}#onlChip>span{padding:0}#onlChip{position:relative}#onlChip::before{inset:8px 0;border-radius:14px;background:rgba(15,13,24,.78);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#onlChip>*{position:relative}#onlChip .onl-dot{margin-left:10px}#onlChip>span{padding-right:11px}#onlChip:active::before{filter:brightness(1.5)}' +
  '.wtnow{margin:0 0 10px;padding:10px 0 6px;border-bottom:1px solid var(--line)}.wtnow h4{margin:0 0 2px;padding:0;border:0;font-size:var(--fs-l);color:var(--bone)}.wtnow h4 b{color:var(--ember)}.wtnow h4::before,.wtnow h4::after{display:none}.wtnow .row.orow{min-height:56px}.wtnow .wtbtn{display:flex;gap:6px}.wtnow .wtbtn .btn{min-width:52px;min-height:44px;padding:0 10px}.wtnow .btn.wtno{opacity:.45;filter:grayscale(.7)}.wtnow .tx{min-width:0}.wtnow .tx b,.wtnow .tx small{overflow:hidden;text-overflow:ellipsis}.wtnow .wtalone{padding:8px 0 4px}' +
  '#app .ov.wtov{align-items:stretch;padding:0;background:#0d0b16;z-index:40}#app .ov.wtov>.sheet{width:100%;max-width:none;height:100%;max-height:100%;margin:0;padding:0;border:0;border-radius:0;background:#0d0b16;box-shadow:none;overflow:hidden;display:block}#app .ov.wtov>.sheet::before,#app .ov.wtov>.sheet::after{display:none}' +
  '.wt-root{position:relative;width:100%;height:100%}.wt-cv{position:absolute;inset:0;width:100%;height:100%}.wt-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:4px;padding:max(9px,env(safe-area-inset-top,0px)) 14px 14px;background:linear-gradient(rgba(10,8,18,.9),rgba(10,8,18,.6) 70%,transparent);pointer-events:none}.wt-top span{min-width:0;display:grid}.wt-top b,.wt-top small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wt-top b{font-size:var(--fs-l);line-height:21px;color:var(--bone)}.wt-top small{font-size:var(--fs-m);line-height:17px;color:#cfc8dc;min-height:17px}' +
  '.wt-bot{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:8px;padding:14px 12px max(12px,env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,rgba(10,8,18,.75) 40%)}.wt-bot .btn{min-height:48px}.wt-bot .btn[disabled]{opacity:.5}' +
  '.wt-tip{position:absolute;left:50%;bottom:calc(84px + env(safe-area-inset-bottom,0px));transform:translate(-50%,6px);max-width:calc(100% - 32px);padding:6px 14px;border-radius:15px;background:rgba(15,13,24,.86);color:var(--bone);font-size:var(--fs-m);line-height:18px;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}.wt-tip.on{opacity:1;transform:translate(-50%,0)}' +
  '.wt-msg{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:max-content;max-width:calc(100% - 40px);padding:14px 18px;border-radius:12px;background:rgba(15,13,24,.88);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14);color:var(--bone);text-align:center}.wt-msg[hidden]{display:none}.wt-msg p{margin:0;font-size:var(--fs-l);line-height:1.5}.wt-msg small{display:block;margin-top:2px;color:var(--mute);font-size:var(--fs-m)}.wt-msg div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.wt-msg .btn{min-height:44px;padding:0 14px}' +
  '@media (orientation:landscape) and (max-height:560px){.wt-bot{left:auto;width:210px;background:none;padding-left:0}.wt-top{right:auto;max-width:60%;background:none;margin:6px;padding:6px 12px 6px 10px;border-radius:12px;background:rgba(10,8,18,.72)}}' +
  '@media (prefers-reduced-motion:reduce){#wtSeen.ch{animation:none}}';
(document.head || document.documentElement).appendChild(css);
})();
