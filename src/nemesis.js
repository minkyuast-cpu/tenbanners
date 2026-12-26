// 전민 2.16.0 「숙적」 (nemesis.js): 맹주나 가주를 쓰러뜨리고 살아 나간 적은 이름을 얻고 돌아온다.
//   태어남: 적(보통 몬스터 · 정예 · 들판의 적)이 맹주 · 가주에게 마지막 일격을 넣으면 그 적은 잠깐 맞지 않는 몸으로 웃다가 싸움터를 떠난다 (엔진의 P.kill · P.tick 감싸기).
//           그 죽음이 가계에 적히는 때(DS.linMercDied · DS.linSettle)에 저장(save.nem)에 숙적으로 남는다. 한 번에 셋까지, 넘치면 가장 오래된 것이 자취를 감춘다.
//           이름 있는 보스(시나리오 · 필드 보스)는 떠돌지 않는다. 대신 「갚을 빚」으로 적히고, 그 보스를 쓰러뜨리면 갚는다.
//   돌아옴: 숙적은 태어난 곳 둘레의 들판을 떠돈다 (해마다 한 레벨씩 자라고, 가끔 옆 들판으로 옮긴다 — DS.nemSync, 해와 번호의 해시로만 정한다).
//           그 들판에 들어서면 입구 · 나가는 길에서 먼 곳에 서 있고(이름표 · 작은 지도의 붉은 표시), 얼마 뒤 스스로 덮쳐 온다. 가주를 또 쓰러뜨리면 더 자라서 떠난다.
//           세기는 그 들판 최고 레벨 + DS.NEM.over 를 넘지 않는다. 우리 평균이 반반 레벨(DS.halfOfL)에 못 미치면 덮치지 않고 기다린다 (피해 갈 수 있다).
//   복수:   쓰러뜨리면 복수 장면 · 연대기 한 줄 · 높은 굴림 유니크 하나(내력에 숙적의 이름). 쓰러진 이의 아이 · 뒤를 이은 이가 그 자리에 있으면 그이가 말하고, 보상이 더 붙는다.
//   규칙은 모두 저장과 엔진만 고친다 (화면 없이 돈다 — tools/load.js · tools/bot.js). 화면(띠 · 장면 · 목록 · 작은 지도 표시)은 맨 아래.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

// ───────── 손잡이 ─────────
DS.NEM = {
  max: 3, pastMax: 12, bgMax: 6,      // 살아 있는 숙적 · 지난 숙적 · 갚을 빚(보스)의 수
  bump: 2,                            // 태어날 때 오르는 레벨
  over: 3,                            // 그 들판 최고 레벨을 이만큼까지 넘는다
  mul: { hp: 20, atk: 2, def: 1.15, res: 1.15, exp: 6, gold: 8 },      // 들판 적(DS.fieldSpec) 위에 곱한다 (필드 보스는 체력 10 ~ 30배 · 공격 3배 남짓 — 그보다 조금 아래)
  hpHi: { from: 60, per: 0.02 },      // 높은 레벨의 부대는 훨씬 빨리 벤다: 이 레벨을 넘는 만큼 체력을 더 곱한다 (레벨 하나에 +2%)
  winL: 2, winCap: 6,                 // 가주를 또 쓰러뜨릴 때마다 + · 그렇게 오르는 레벨의 상한
  yearL: 1, yearCap: 4,               // 한 해 살아남을 때마다 + · 상한
  gloat: 1.6,                         // 일격 뒤 이 초 동안 맞지 않고 서 있다가 떠난다
  escort: 2, escDL: -2,               // 따르는 무리 (같은 종류) · 그 레벨 차
  amb: { grace: 45, cd: 420, ring: [6, 8], hpMin: 0.5, poi: 7, gap: 3 },      // 덮치기: 들어선 뒤 조용한 초 · 한 번 덮친 뒤 쉬는 초(달력) · 선두에서의 거리 · 부대 체력 · 입구 곁은 피한다 · 숙적이 부대 평균보다 이만큼 넘게 높으면 덮치지 않고 기다린다
  lurk: { poi: 12, lead: 16 },        // 서 있는 자리: 입구 · 나가는 길 · 쉼터에서, 들어선 자리에서 이만큼 떨어진 곳
  moveP: 0.5,                         // 해마다 옆 들판으로 옮길 확률
  grade: 4, goldK: 40, merit: 20, bloodMerit: 40, wiK: 1.5      // wiK: 2.18 wi2 위인을 쓰러뜨린 숙적의 복수 보상 배율
};
var N = DS.NEM;
DS.nemStats = { born: 0, more: 0, fade: 0, down: 0, blood: 0, quick: 0, amb: 0, met: 0, bg: 0, bdown: 0 };
var ST = DS.nemStats;

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function obj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function has(w) { w = String(w).replace(/[^\uac00-\ud7a3]+$/, ''); var c = w.charCodeAt(w.length - 1); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 > 0; }
function jo(w, pair) { return String(w) + (has(w) ? pair[0] : pair[1]); }      // 받침에 맞는 토씨 ('이가' · '은는' · '을를')
function bold(s, R) { var pl = DS.partyL ? DS.partyL(s) : 1; return pl >= DS.halfOfL(R.L) && pl >= R.L - N.amb.gap; }      // 이 부대를 덮칠 만한가 (아직 약한 부대는 기다려 준다 — 피해 갈 수 있다)
function fieldZone(z) { var Z = DS.ZONES && DS.ZONES[z]; return !!(Z && !Z.town && Z.L && Z.mobs); }
function zname(z) { return (DS.ZONES[z] && DS.ZONES[z].name) || ''; }
function capOf(z) { return fieldZone(z) ? Math.min(100, DS.ZONES[z].L[1] + N.over) : 100; }
function calNow(s) { return DS.calNow ? DS.calNow(s) : { t: +s.time || 0, yr: 1, text: '' }; }
function keepSrc(w, orig) {      // field.js 와 같은 까닭: loot.js 가 엔진 소스에서 칸 이름을 찾는다
  var mine = Function.prototype.toString.call(w);
  try { Object.defineProperty(w, 'toString', { value: function () { return String(orig) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {}
  return w;
}

// ───────── 이름 · 칭호 · 특징 ─────────
var EPI = ['웃는', '돌아온', '말 없는', '잠 없는', '기다리는', '살아남은', '굶주린', '발 빠른', '끈질긴', '늦게 온', '깃 두른', '밤길의', '뒤를 밟는', '이름 얻은', '흉터 난', '외눈'];
DS.NEM_EPI = EPI;
// 특징 하나: 엔진이 이미 아는 것만 (격노 enr · 한 번 버팀 survX · 둘레 기운 aura · 적의 기술)
var TRAIT = {
  rage:   { name: '격노',      info: '체력이 반 아래로 줄면 더 세고 빨라진다' },
  tough:  { name: '끈질김',    info: '쓰러질 일격을 한 번 버틴다' },
  venom:  { name: '독 기운',   info: '곁에 서면 독이 든다' },
  frost:  { name: '서리 기운', info: '곁에 서면 느려진다' },
  smash:  { name: '내려찍기',  info: '센 한 방을 내려찍는다', sk: 'e_smash' },
  pounce: { name: '덮치기',    info: '멀리서 뛰어들어 문다', sk: 'e_pounce' },
  drain:  { name: '기운 빨기', info: '때리며 제 체력을 채운다', sk: 'e_drain' },
  wail:   { name: '울부짖음',  info: '둘레의 게이지를 깎고 느리게 한다', sk: 'e_wail' },
  gore:   { name: '들이받기',  info: '곧게 달려들어 옆으로 밀친다', sk: 'e_gore' }
};
var TKEYS = Object.keys(TRAIT);
DS.NEM_TRAIT = TRAIT;
function kindName(type) { var E = DS.ENEMIES[type]; return E ? E.name : '몬스터'; }
// 6.0 에서 바뀐 종류의 옛 이름. 옛 저장의 숙적과 현상금에는 「꾸밈말 + 옛 이름」이 글자로 남아 있다: 뒤의 이름만 지금 이름으로 바꾼다
var OLD_KIND = {slime: '슬라임', goblin: '고블린', gobArcher: '고블린 궁수', wolf: '늑대', orc: '오크', skeleton: '스켈레톤', skelArcher: '해골 궁수', darkMage: '다크 메이지', harpy: '하피', lizard: '리자드맨', golem: '골렘', imp: '임프', ghost: '망령', darkKnight: '암흑기사', darkPriest: '암흑사제', demon: '데몬', gargoyle: '가고일', salamander: '샐러맨더', soldier: '제국 병사', archer: '제국 궁병', mummy: '머미', scorpion: '스콜피온', iceGolem: '아이스 골렘', boomer: '불똥 도깨비', bigSlime: '왕슬라임', gobShaman: '고블린 주술사', skelGuard: '해골 방패병', sandworm: '모래 벌레', shade: '그림자 자객', stormcaller: '파도 무당', toad: '독두꺼비', frostWisp: '서리 도깨비불', banshee: '곡하는 망령', cultist: '잿불 광신도', hellhound: '지옥 사냥개', boar: '들돼지', gobRider: '늑대 탄 고블린', gust: '돌개바람', rockOrc: '돌팔매 오크', boneCaller: '뼈 술사', crab: '가시 게', pirate: '작살 해적', spring: '샘 정령', sandMage: '신기루 술사', leech: '늪 거머리', mistFake: '안개 허깨비', spireEye: '시계탑의 눈', iceThorn: '서리 가시', magma: '용암 덩이', ashGiant: '재 거인', emberSeer: '불비 무당', nameless: '이름 없는 그림자', goldSlime: '금빛 슬라임', mimic: '궤짝 흉내쟁이'};
DS.newKindName = function (nm, type) {
  var o = own(OLD_KIND, type) && OLD_KIND[type], n = kindName(type); nm = String(nm || '');
  return o && nm.slice(-o.length) === o && nm.slice(-n.length) !== n ? nm.slice(0, nm.length - o.length) + n : nm;
};
function okKind(u) {      // 숙적이 될 수 있는 적: 보통 몬스터 (터지는 것 · 가짜 · 불려 나온 것은 아니다)
  if (!u || !own(DS.ENEMIES, u.type) || u.fake || u.summoned) return false;
  var E = DS.ENEMIES[u.type];
  return !(E.skills || []).some(function (id) { var S = DS.SKILLS[id]; return S && (S.eff || []).some(function (e) { return e.t === 'boom'; }); }) && u.type !== 'mistFake';
}
function mkName(type, a, b) {
  return EPI[Math.floor(DS.hash2(a | 0, b | 0, 911) * EPI.length) % EPI.length] + ' ' + kindName(type);
}
function freshName(S, nm, type) {      // 살아 있는 숙적과 이름이 겹치면 다음 꾸밈말로
  var kn = ' ' + kindName(type), i0 = -1, i;
  for (i = 0; i < EPI.length; i++) if (nm === EPI[i] + kn) i0 = i;
  if (i0 < 0) return nm;
  for (i = 0; i < EPI.length && S.live.some(function (q) { return q.nm === nm; }); i++) nm = EPI[(i0 + i + 1) % EPI.length] + kn;
  return nm;
}
function mkTrait(type, a, b) {
  var E = DS.ENEMIES[type] || {}, i0 = Math.floor(DS.hash2(a | 0, b | 0, 577) * TKEYS.length) % TKEYS.length, i, k, T;
  for (i = 0; i < TKEYS.length; i++) {
    k = TKEYS[(i0 + i) % TKEYS.length]; T = TRAIT[k];
    if (T.sk && (!DS.SKILLS[T.sk] || (E.skills || []).indexOf(T.sk) >= 0)) continue;
    if ((k === 'venom' || k === 'frost') && E.aura) continue;
    if (k === 'rage' && E.enr) continue;
    return k;
  }
  return 'tough';
}
function ttlOf(R) {
  var wt = DS.nemWiTitle ? DS.nemWiTitle(R) : ''; if (wt) return wt;      // 2.18 wi2: 위인을 쓰러뜨린 숙적 (「계백을 쓰러뜨린」 · wi_bond.js)
  var v = R.v || [], hero = v.some(function (x) { return x && x.k === 'hero'; });
  if (hero) return v.length >= 3 ? '맹주 사냥꾼' : '맹주 잡이';
  return v.length >= 3 ? '가주 사냥꾼' : v.length === 2 ? '가주 둘 잡이' : '가주 잡이';
}
function fullName(R) { return ttlOf(R) + ' ' + R.nm; }
DS.nemName = fullName; DS.nemTitle = ttlOf;

// ───────── 저장 ─────────
// save.nem = { n 번호, live [숙적], past [갚았거나 사라진 숙적], bg [갚을 빚 — 보스] }
//   숙적 R = { id, type 종류, nm 이름, L, z 지금 들판, z0 태어난 들판, y 태어난 해, tm 달력 초, yg 자람을 셈한 해, gy 해로 자란 수, gw 이겨서 자란 수, w 또 이긴 수,
//              tr 특징, fc 처음 쓰러뜨린 가문의 빛깔, at 다음에 덮칠 수 있는 때(달력 초), n 마주친 수, sz · sy 마지막으로 본 들판 · 해,
//              v [{ pid 가계의 사람, n 이름, k 'hero' | 'head', cls 가문, seat 자리(가문 줄), y 해, at 곳 }] }
function state(s) {
  if (!obj(s.nem)) s.nem = { n: 0, live: [], past: [], bg: [] };
  var S = s.nem;
  if (!Array.isArray(S.live)) S.live = []; if (!Array.isArray(S.past)) S.past = []; if (!Array.isArray(S.bg)) S.bg = [];
  return S;
}
function peek(s) { return s && obj(s.nem) && Array.isArray(s.nem.live) ? s.nem : null; }
function findR(S, id) { for (var i = 0; S && i < S.live.length; i++) if (S.live[i].id === id) return S.live[i]; return null; }
function str(x, n) { return typeof x === 'string' ? x.slice(0, n || 24) : ''; }
function num(x, a, b, d) { x = Math.round(+x); return x >= a && x <= b ? x : d; }
function fixVic(v) {
  if (!obj(v)) return null;
  var o = { pid: num(v.pid, 1, 1e9, 0), n: str(v.n, 24) || '이름 모를 이', k: v.k === 'hero' ? 'hero' : 'head', y: num(v.y, 1, 1e6, 1), at: str(v.at, 24) };
  if (typeof v.cls === 'string' && own(DS.CLASSES, v.cls)) o.cls = v.cls;
  if (num(v.seat, 1, 1e9, 0)) o.seat = num(v.seat, 1, 1e9, 0);
  return o;
}
function fixVics(a) { return (Array.isArray(a) ? a : []).map(fixVic).filter(Boolean).slice(0, 6); }
DS.nemFix = function (s) {
  if (!s || s.nem == null) return s;
  if (!obj(s.nem)) { delete s.nem; return s; }
  var S = state(s), first = null, k;
  for (k in DS.ZONES) if (fieldZone(k)) { first = k; break; }
  S.n = num(S.n, 0, 1e9, 0);
  S.live = S.live.filter(function (R) {
    if (!obj(R) || !own(DS.ENEMIES, R.type) || !(num(R.id, 1, 1e9, 0))) return false;
    R.id = num(R.id, 1, 1e9, 0); R.nm = DS.newKindName(str(R.nm, 24), R.type) || kindName(R.type); R.v = fixVics(R.v);
    if (!R.v.length) return false;
    if (!fieldZone(R.z)) R.z = fieldZone(R.z0) ? R.z0 : first;
    if (!fieldZone(R.z0)) R.z0 = R.z;
    if (!R.z) return false;
    R.L = clamp(Math.round(+R.L) || 1, 1, capOf(R.z));
    R.y = num(R.y, 1, 1e6, 1); R.tm = num(R.tm, 0, 1e12, 0); R.yg = num(R.yg, 1, 1e6, R.y);
    R.gy = num(R.gy, 0, 99, 0); R.gw = num(R.gw, 0, 99, 0); R.w = num(R.w, 0, 999, 0); R.n = num(R.n, 0, 1e6, 0); R.at = num(R.at, 0, 1e12, 0);
    if (!own(TRAIT, R.tr)) R.tr = 'tough';
    if (!/^#[0-9a-f]{6}$/i.test(R.fc || '')) delete R.fc;
    if (R.sz != null && !fieldZone(R.sz)) { delete R.sz; delete R.sy; }
    if (R.sy != null) R.sy = num(R.sy, 1, 1e6, R.y);
    if (R.wv != null && !(DS.wiOk && DS.wiOk(R.wv))) delete R.wv;      // 2.18 wi2: 쓰러뜨린 위인 id
    S.n = Math.max(S.n, R.id);
    return true;
  }).slice(-N.max);
  S.past = S.past.filter(function (Q) {
    if (!obj(Q) || !own(DS.ENEMIES, Q.type) && !Q.boss) return false;
    Q.nm = DS.newKindName(str(Q.nm, 30), Q.type) || '숙적'; Q.v = fixVics(Q.v); Q.y = num(Q.y, 1, 1e6, 1); Q.y0 = num(Q.y0, 1, 1e6, Q.y); Q.L = num(Q.L, 1, 100, 1);
    if (Q.by != null) { if (!obj(Q.by)) delete Q.by; else { Q.by.n = str(Q.by.n, 24); Q.by.rel = str(Q.by.rel, 8); Q.by.pid = num(Q.by.pid, 1, 1e9, 0); } }
    if ((Q.first!=='guard' && Q.first!=='mark') || Q.boss || Q.gone) delete Q.first;
    if (!Number.isInteger(Q.vi) || Q.vi<=0 || Q.vi>=Q.v.length) delete Q.vi;
    if (Q.z != null && !own(DS.ZONES, Q.z)) delete Q.z;
    if (Q.wv != null && !(DS.wiOk && DS.wiOk(Q.wv))) delete Q.wv;
    return Q.v.length > 0;
  }).slice(-N.pastMax);
  S.bg = S.bg.filter(function (B) {
    if (!obj(B) || !own(DS.BOSSES, B.b)) return false;
    B.v = fixVics(B.v); B.y = num(B.y, 1, 1e6, 1); B.at = str(B.at, 24); if (B.sc != null) B.sc = num(B.sc, 1, 999, 0);
    return B.v.length > 0;
  }).slice(-N.bgMax);
  if (!S.live.length && !S.past.length && !S.bg.length && !S.n) delete s.nem;
  return s;
};

// ───────── 어느 싸움인가 (저장 · 곳) ─────────
// 봇은 DS.nemArm(sim, save, { sc 시나리오 | zone 들판 }) 으로 알려 준다. 게임은 DS.G 에서 읽는다 (게임 파일을 고치지 않는다).
DS.nemArm = function (sim, save, o) { if (sim) sim.nmx = { save: save || null, sc: (o && o.sc) || null, zone: (o && o.zone) || null }; return sim; };
function homeZone(s, sc) {
  if (sc && fieldZone(sc.zone)) return sc.zone;
  if (s && fieldZone(s.zone)) return s.zone;
  var pl = s && DS.partyL ? DS.partyL(s) : 1, best = null, k;
  for (k in DS.ZONES) if (fieldZone(k) && (!best || (DS.ZONES[k].L[0] <= pl + 2 && DS.ZONES[k].L[0] > DS.ZONES[best].L[0]))) best = k;
  return best;
}
function ctx(sim) {
  var X = sim && sim.nmx, G = DS.G, s = null, sc = null, z = null;
  if (X) { s = X.save; sc = X.sc; z = X.zone; }
  if (!s && sim && sim.pl) { s = sim.pl.save; z = z || sim.pl.zone; }
  if (!s && sim && sim.fld) { s = sim.fld.save; z = z || sim.fld.zone; }
  if (G && G.sim === sim && G.save) { s = s || G.save; if (!sc && !z) { if (G.scn && !G.scn.stand) sc = G.scn; else if (G.zone && !G.zone.town) z = G.zone.id; } }
  if (!s) return null;
  var zone = fieldZone(z) ? z : homeZone(s, sc);
  return { save: s, sc: sc, zone: zone, name: sc ? String(sc.name || '') : zname(zone) };
}

// ───────── 태어남 ─────────
var PEND = {};      // 가문 줄(ch) → 방금 그 가주 · 맹주를 쓰러뜨린 적 (가계에 죽음이 적힐 때 읽는다)
function killerOf(sim, by) {
  for (var n = 0; by && n < 3; n++) { if (by.summoned && by.owner != null && sim.byId[by.owner]) by = sim.byId[by.owner]; else break; }
  return by && by.side === 'enemy' && !by.dead ? by : null;
}
function mark(sim, k, v) {
  var boss = k.role === 'boss' || !!k.obj, pd = { sim: sim, u: k, ch: v.ch, hero: !!v.hero, t: sim.t, killed: false, boss: boss, cls: v.cls };
  var C = ctx(sim); pd.save = C ? C.save : null;
  if (boss) { sim.emit({ t: 'nem', k: 'bmark', id: k.id, vid: v.id }); return pd; }
  if (k.nem == null && !okKind(k)) return null;
  (k.nmP = k.nmP || []).push(pd);
  if (k.nem == null && !k.nmN) {      // 이름을 얻는다 (저장에 적히는 것은 가계에 죽음이 적힐 때)
    var a = (sim.seed0 | 0) + (v.ch | 0) * 131, b = Math.round(sim.t * 10) + k.L * 7;
    k.nmN = k.elite != null && k.name && k.name !== kindName(k.type) ? String(k.name).slice(0, 16) : freshName(C && C.save && obj(C.save.nem) && Array.isArray(C.save.nem.live) ? C.save.nem : { live: [] }, mkName(k.type, a, b), k.type); k.nmTr = mkTrait(k.type, a, b); k.nm0 = k.name; k.nmBorn = 1;
    k.name = (v.hero ? '맹주 잡이 ' : '가주 잡이 ') + k.nmN; k.title = '숙적'; k.nmk = 1;
    k.nemC = (DS.FLAG && DS.FLAG[v.cls]) || '#ff4d6d';
  }
  pd.nm = k.nmN; pd.tr = k.nmTr;
  k.nmT = sim.t + N.gloat; k._invT = Math.max(k._invT || 0, sim.t + N.gloat + 0.3); k.busy = Math.max(k.busy || 0, N.gloat + 0.2);      // 웃으며 선다: 잠깐 맞지 않는다 (엔진의 _invT)
  if (!sim.nmU) sim.nmU = []; if (sim.nmU.indexOf(k) < 0) sim.nmU.push(k);
  sim.emit({ t: 'nem', k: 'mark', id: k.id, vid: v.id, hero: pd.hero, name: k.name, again: k.nem != null ? 1 : 0, x: k.x, y: k.y });
  return pd;
}
// 싸움터를 떠난다 (쓰러진 것이 아니다): 무리의 수 · 「모두 쓰러뜨려라」 판정을 맞춘다
function leave(sim, u) {
  u.nmT = null; if (u.dead) return;
  sim.tele = sim.tele.filter(function (t) { if (t.u === u) { sim.emit({ t: 'castEnd', tid: t.id, cancel: true }); return false; } return true; });
  sim.flee(u); sim.reDanger();
  var g = sim.groups.filter(function (q) { return q.id === u.grp; })[0];
  if (g && g.alive > 0 && !u.summoned) { g.alive--; if (!g.alive) g.deadAt = sim.t; }
  sim.emit({ t: 'nem', k: 'gone', id: u.id, name: u.name, x: u.x, y: u.y });
  if (sim.objective === 'all' && !sim.result) sim.checkAll();
}
function victimOf(s, pd, pid, m) {
  var ch = s.chars[pd.ch], n = pid && DS.linName ? DS.linName(s, pid) : '';
  if (!n || n === '누군가') n = pd.hero ? (ch && DS.charName ? DS.charName(ch, s) : s.name || '맹주') : (m && (m.ttl || m.n)) || '가주';
  var v = { pid: pid || 0, n: String(n).slice(0, 24), k: pd.hero ? 'hero' : 'head', seat: pd.ch };
  if (ch && own(DS.CLASSES, ch.cls)) v.cls = ch.cls;
  return v;
}
var uiTell = null;
function tell(sim, e) { var G = DS.G; if (uiTell && G && G.sim !== sim) uiTell(e); else sim.emit(e); }      // 싸움터가 이미 바뀌었으면(맹주의 죽음은 싸움 뒤에 적힌다) 화면에 바로 알린다
function logE(s, t, a, b, x) { try { return DS.linLogE ? DS.linLogE(s, t, a, b, x) : null; } catch (e) { return null; } }
function commit(s, pd, pid, m) {
  if (!pd || pd.done || pd.killed || (pd.save && pd.save !== s)) return null;
  pd.done = true;
  var sim = pd.sim, u = pd.u, C = ctx(sim) || { save: s, sc: null, zone: homeZone(s, null), name: '' };
  var now = calNow(s), S = state(s), v = victimOf(s, pd, pid, m);
  v.y = now.yr; v.at = String(C.name || '').slice(0, 24);
  var P = s.lin && s.lin.P, p = pid && P ? P[pid] : null;
  if (pd.boss) {      // 이름 있는 보스: 떠돌지 않는다. 갚을 빚으로 적는다
    var bk = u.type, B = S.bg.filter(function (x) { return x.b === bk; })[0];
    if (!own(DS.BOSSES, bk)) return null;
    if (B) { B.v.push(v); B.v = B.v.slice(-6); } else { B = { b: bk, y: now.yr, at: v.at, v: [v] }; if (C.sc && C.sc.id && !C.sc.pit) B.sc = C.sc.id; S.bg.push(B); if (S.bg.length > N.bgMax) S.bg.shift(); }
    if (p && p.d) p.d.nb = String(DS.BOSSES[bk].name).slice(0, 24);
    ST.bg++;
    tell(sim, { t: 'nem', k: 'bowe', b: bk, vic: v.n });
    return B;
  }
  var R = u.nem != null ? findR(S, u.nem) : null, zid = C.zone, ev;
  if (R) {      // 또 이겼다: 더 자란다
    R.v.push(v); R.v = R.v.slice(-6); R.w = (R.w || 0) + 1;
    if ((R.gw || 0) < N.winCap) { var up = Math.min(N.winL, N.winCap - (R.gw || 0), Math.max(0, capOf(R.z) - R.L)); R.gw = (R.gw || 0) + N.winL; R.L += up; }
    R.at = Math.round(now.t) + N.amb.cd;
    ST.more++; ev = 'more';
    if (p) logE(s, 'nemMore', p.id, 0, { at: fullName(R) }); else logE(s, 'nemMoreX', 0, 0, { at: fullName(R), full: v.n });
  } else {
    if (!zid) return null;
    R = { id: ++S.n, type: u.type, nm: freshName(S, pd.nm || mkName(u.type, S.n, now.yr), u.type), L: clamp((u.L | 0) + N.bump, 1, capOf(zid)), z: zid, z0: zid, y: now.yr, tm: Math.round(now.t), yg: now.yr, gy: 0, gw: 0, w: 0,
      tr: own(TRAIT, pd.tr) ? pd.tr : mkTrait(u.type, S.n, now.yr), at: Math.round(now.t) + N.amb.cd, n: 0, v: [v] };
    if (v.cls && DS.FLAG && DS.FLAG[v.cls]) R.fc = DS.FLAG[v.cls];
    S.live.push(R);
    while (S.live.length > N.max) {      // 넘치면 가장 오래된 것이 자취를 감춘다
      var old = S.live.shift();
      S.past.push({ id: old.id, type: old.type, nm: fullName(old), L: old.L, v: old.v, y0: old.y, y: now.yr, z: old.z, gone: 1 }); ST.fade++;
      tell(sim, { t: 'nem', k: 'fade', name: fullName(old) });
    }
    if (S.past.length > N.pastMax) S.past.splice(0, S.past.length - N.pastMax);
    u.nem = R.id; ST.born++; ev = 'born';
    if (p) logE(s, 'nemBorn', p.id, 0, { at: fullName(R) }); else logE(s, 'nemBornX', 0, 0, { at: fullName(R), full: v.n });
  }
  u.name = fullName(R); u.nmk = 1;
  if (p && p.d) p.d.nb = fullName(R).slice(0, 30);
  tell(sim, { t: 'nem', k: ev, id: u.id, rid: R.id, name: fullName(R), vic: v.n, hero: pd.hero, zone: R.z });
  return R;
}
DS.LIN_TXT = DS.LIN_TXT || {};
DS.LIN_TXT.nemBorn = ['{a}{이가} {at}에게 쓰러졌다. 그놈은 살아서 달아나 숙적이 되었다.'];
DS.LIN_TXT.nemBornX = ['{full}{이가} {at}에게 쓰러졌다. 그놈은 살아서 달아나 숙적이 되었다.'];
DS.LIN_TXT.nemMore = ['숙적 {at}{이가} {a}{을를} 또 쓰러뜨렸다.'];
DS.LIN_TXT.nemMoreX = ['숙적 {at}{이가} {full}{을를} 또 쓰러뜨렸다.'];
DS.LIN_TXT.nemDown = ['{a}{이가} 숙적 {at}{을를} 쓰러뜨려 {b}의 원수를 갚았다.'];
DS.LIN_TXT.nemDownX = ['{a}{이가} 숙적 {at}{을를} 쓰러뜨려 원수를 갚았다.'];
DS.LIN_TXT.nemBoss = ['{a}{이가} {at}{을를} 쓰러뜨려 {b}의 빚을 갚았다.'];
DS.LIN_TXT.nemBossX = ['{a}{이가} {at}{을를} 쓰러뜨려 묵은 빚을 갚았다.'];

// 가계에 죽음이 적히는 두 곳을 감싼다 (게임 · 봇이 모두 이 길로 간다)
var lmd0 = DS.linMercDied;
if (lmd0) DS.linMercDied = function (s, m, at, why) {
  var evs = lmd0.apply(this, arguments);
  try {
    var fb = m && m.h && m.o && s.chars && s.chars[m.o] ? m.o : 0, pd = fb ? PEND[fb] : null;
    if (pd && !pd.hero && (!why || why === '전사')) { delete PEND[fb]; var d = (evs || []).filter(function (e) { return e && e.t === 'death'; })[0]; commit(s, pd, d ? d.a : 0, m); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};
var ls0 = DS.linSettle;
if (ls0) DS.linSettle = function (s, at) {
  var pd = s && PEND[s.hero], hc = s && s.chars ? s.chars[s.hero] : null, due = !!(pd && pd.hero && hc && hc.down && !hc.vac);
  var evs = ls0.apply(this, arguments);
  try {
    if (due) { delete PEND[s.hero]; var d = (evs || []).filter(function (e) { return e && e.t === 'death' && e.k === 'c' && e.ch === s.hero; })[0]; if (d) commit(s, pd, d.a, null); }
  } catch (x) { if (DS.DEBUG) throw x; }
  return evs;
};

// ───────── 해마다: 자라고 옮긴다 (해와 번호의 해시로만) ─────────
function neigh(z) { return ((DS.ZONES[z] && DS.ZONES[z].exits) || []).map(function (e) { return e.to; }).filter(fieldZone); }
function yearStep(s, R, y) {
  if ((R.gy || 0) < N.yearCap) { R.gy = (R.gy || 0) + 1; R.L = Math.min(capOf(R.z), R.L + N.yearL); }
  if (DS.hash2(R.id, y, 77) >= N.moveP) return;
  var near = neigh(R.z0), ok = neigh(R.z).filter(function (to) { return (to === R.z0 || near.indexOf(to) >= 0) && capOf(to) >= R.L && (!s.visited || s.visited[to]); });
  if (ok.length) R.z = ok[Math.floor(DS.hash2(R.id, y, 91) * ok.length) % ok.length];
}
DS.nemSync = function (s) {
  var S = peek(s); if (!S || !S.live.length) return;
  var yr = calNow(s).yr;
  S.live.forEach(function (R) {
    var y0 = Math.max(R.yg || R.y, yr - 40);
    for (var y = y0 + 1; y <= yr; y++) yearStep(s, R, y);
    R.yg = Math.max(R.yg || 0, yr);
  });
};

// ───────── 들판에 서다 ─────────
function lead(sim) { var l = sim.byId[sim.leader]; if (l && !l.dead) return l; return sim.cmds()[0] || null; }
function allies(sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc'); }); }
function hpAvg(sim) { var a = allies(sim), t = 0; a.forEach(function (u) { t += u.hp / (u.mhp || 1); }); return a.length ? t / a.length : 0; }
function dress(spec, R) {      // 들판 적 한 마리 → 숙적의 몸
  var M = N.mul, T = TRAIT[R.tr], hk = M.hp * (1 + Math.max(0, R.L - N.hpHi.from) * N.hpHi.per);
  spec.hp = spec.mhp = Math.round(spec.hp * hk); spec.atk = Math.round(spec.atk * M.atk); spec.mag = Math.round(spec.mag * M.atk);
  spec.def = Math.round(spec.def * M.def); spec.res = Math.round(spec.res * M.res);
  spec.exp = Math.round((spec.exp || 0) * M.exp); spec.gold = Math.round((spec.gold || 0) * M.gold);
  spec.name = fullName(R); spec.title = '숙적'; spec.nem = R.id; spec.nmk = 1; spec.nemC = R.fc || '#ff4d6d';
  delete spec.split;
  if (T && T.sk) { if (spec.skills.indexOf(T.sk) < 0) spec.skills = spec.skills.concat([T.sk]); }
  else if (R.tr === 'rage') spec.enr = { th: 0.5, atk: 0.2, spd: 0.2, add: [], say: '원한' };
  else if (R.tr === 'venom') spec.aura = { s: 'poison', r: 1, p: 2, dur: 3 };
  else if (R.tr === 'frost') spec.aura = { s: 'slow', r: 1, p: 0, dur: 3 };
  else spec.survX = true;
  return spec;
}
DS.nemSpec = function (R, zone, save, o) {
  o = o || {};
  return dress(DS.fieldSpec(R.type, R.L, { x: o.x || 0, y: o.y || 0, grp: 'nm' + R.id, zone: zone, save: save }), R);
};
function spawn(sim, save, R, at, zone, hot) {
  var spec = DS.nemSpec(R, zone, save, at); spec.hx = at.x; spec.hy = at.y;
  var u = sim.add(spec); if (!u) return null;
  var esc = [], i, EL = Math.max(1, R.L + N.escDL);
  for (i = 0; i < N.escort; i++) {
    var es = DS.fieldSpec(R.type, EL, { x: at.x, y: at.y, grp: 'nm' + R.id, zone: zone, save: save });
    es.hx = at.x; es.hy = at.y; delete es.split;
    var e = sim.add(es); if (e) esc.push(e);
  }
  [u].concat(esc).forEach(function (q) { if (hot) { q.aggro = true; q.prov = sim.t + 20; sim.emit({ t: 'aggro', id: q.id }); } else q.skipT = 1e9; });      // 자동 사냥은 서 있는 숙적을 스스로 찾아가지 않는다
  if (hot) sim.combat = true;
  var now = calNow(save); R.n = (R.n || 0) + 1; R.sz = zone; R.sy = now.yr; ST.met++;
  return { R: R, u: u, esc: esc, save: save, zone: zone, t: 0, amb: hot ? 1 : 0, near: hot ? 1 : 0, chk: 0 };
}
// 서 있을 자리: 걸어서 닿는 칸 가운데 입구 · 나가는 길 · 쉼터 · 들어선 자리에서 먼 곳 (이야기 길을 막지 않는다)
function lurk(sim, z, R) {
  var l = lead(sim); if (!l) return null;
  var reach = Array.prototype.slice.call(sim.flood(l, 900, 1)), w = sim.w, keep = (z.pois || []).filter(function (p) { return p && typeof p.x === 'number' && (p.t === 'exit' || p.t === 'gate' || p.t === 'dungeon' || p.t === 'rest' || p.t === 'npc' || p.t === 'arena'); });
  var tries = [[N.lurk.poi, N.lurk.lead], [9, 12], [7, 9]], out = [], t, i;
  for (t = 0; t < tries.length && !out.length; t++) {
    for (i = 0; i < reach.length; i++) {
      var j = reach[i], x = j % w, y = (j - x) / w;
      if (sim.occ[j] || sim.kind[j] === 'lava' || x < 2 || y < 2 || x > sim.w - 3 || y > sim.h - 3) continue;
      if (Math.abs(x - l.x) + Math.abs(y - l.y) < tries[t][1]) continue;
      if (keep.some(function (p) { return Math.abs(p.x - x) + Math.abs(p.y - y) < tries[t][0] || (p.inx != null && Math.abs(p.inx - x) + Math.abs(p.iny - y) < tries[t][0]); })) continue;
      out.push(j);
    }
  }
  if (!out.length) return null;
  out.sort(function (a, b) { return a - b; });
  var pick = out[Math.floor(DS.hash2(R.id, R.n || 0, 31) * out.length) % out.length];
  return { x: pick % w, y: (pick - pick % w) / w };
}
function enter(sim, z, save) {
  sim.nmx = { save: save, sc: null, zone: z.id }; sim.nmF = null;
  var S = peek(save); if (!S || !S.live.length || (DS.egPassOn && DS.egPassOn(save))) return;
  DS.nemSync(save);
  var here = S.live.filter(function (R) { return R.z === z.id; }); if (!here.length) return;
  var R = here[0], at = lurk(sim, z, R); if (!at) return;
  var X = spawn(sim, save, R, at, z.id, false); if (!X) return;
  X.pois = z.pois || []; sim.nmF = X;
  sim.emit({ t: 'nem', k: 'here', id: X.u.id, rid: R.id, name: fullName(R), L: R.L, x: X.u.x, y: X.u.y });
}
var fe0 = DS.fieldEnter;
if (fe0) DS.fieldEnter = function (sim, z, save, o) {
  var F = fe0.apply(this, arguments);
  try { if (sim && save && z && sim.mode === 'zone' && !z.town) enter(sim, z, save); } catch (x) { if (DS.DEBUG) throw x; }
  return F;
};
// 선두 둘레의 빈 칸 (걸어서 닿는 곳)
function ring(sim, u, r0, r1) {
  var list = sim.flood(u, 40, 1), w = sim.w, out = [];
  for (var i = 0; i < list.length; i++) { var j = list[i], x = j % w, y = (j - x) / w, d = Math.abs(x - u.x) + Math.abs(y - u.y); if (d >= r0 && d <= r1 && !sim.occ[j] && sim.kind[j] !== 'lava') out.push({ x: x, y: y }); }
  return out;
}
function nearPoi(sim, l, r) {
  var X = sim.nmF, pois = X && X.pois;
  return !!(pois && pois.some(function (p) { return p && (p.t === 'exit' || p.t === 'gate' || p.t === 'dungeon') && Math.abs(p.x - l.x) + Math.abs(p.y - l.y) <= r; }));
}
function hop(sim, u, p, home) {
  sim.unplace(u); u.x = p.x; u.y = p.y; sim.place(u); u.home = { x: home.x, y: home.y }; u.order = null; u.trail = null; u.stuck = 0; u.calmT = 0; u.skipT = 0;
  sim.emit({ t: 'move', id: u.id, x: p.x, y: p.y, dur: 0.01 });
  if (!u.aggro) { u.aggro = true; sim.emit({ t: 'aggro', id: u.id }); }
  u.prov = sim.t + 20; u.busy = 0.6;
}
function ambush(sim, X, l) {
  var tiles = ring(sim, l, N.amb.ring[0], N.amb.ring[1]); if (tiles.length < 1 + X.esc.length) tiles = ring(sim, l, 4, 10);
  if (!tiles.length) return false;
  var us = [X.u].concat(X.esc.filter(function (e) { return !e.dead; })), at = tiles[Math.floor(sim.rand() * tiles.length)], i;
  tiles.sort(function (a, b) { return (Math.abs(a.x - at.x) + Math.abs(a.y - at.y)) - (Math.abs(b.x - at.x) + Math.abs(b.y - at.y)) || a.y - b.y || a.x - b.x; });
  for (i = 0; i < us.length && i < tiles.length; i++) hop(sim, us[i], tiles[i], l);
  sim.combat = true; X.amb = 1; X.near = 1;
  X.R.at = Math.round(calNow(X.save).t) + N.amb.cd; ST.amb++;
  sim.emit({ t: 'nem', k: 'amb', id: X.u.id, rid: X.R.id, name: X.u.name, L: X.R.L });
  return true;
}
function fstep(sim, dt) {
  var X = sim.nmF, u = X.u; if (u.dead) return;
  X.t += dt; X.chk -= dt; if (X.chk > 0) return; X.chk = 0.5;
  var l = lead(sim); if (!l) return;
  if (!X.near && dist(l, u) <= 9) { X.near = 1; sim.emit({ t: 'nem', k: 'near', id: u.id, name: u.name, L: X.R.L }); }
  if (X.amb) return;
  if (u.aggro) { X.amb = 2; X.R.at = Math.round(calNow(X.save).t) + N.amb.cd; sim.emit({ t: 'nem', k: 'fight', id: u.id, rid: X.R.id }); return; }      // 우리가 먼저 찾아갔다
  var F = sim.fld;
  if (X.t < N.amb.grace || sim.combat || !F || F.amb || (F.boss && !F.boss.far)) return;
  if (!X.force) {
    if (!(F.bot || (DS.fieldAuto && DS.fieldAuto(F)))) return;
    if (calNow(X.save).t < (X.R.at || 0)) return;
    if (hpAvg(sim) < N.amb.hpMin || nearPoi(sim, l, N.amb.poi)) return;
    if (!bold(X.save, X.R)) return;
  }
  ambush(sim, X, l);
}
// 봇(들판 싸움 하나짜리 판): 그 들판의 숙적이 덮칠 때가 되었으면 이 싸움에 끼어든다. 돌려주는 것: 숙적 유닛 또는 null
DS.nemBotJoin = function (sim, save, zid) {
  DS.nemArm(sim, save, { zone: zid });
  var S = peek(save); if (!S || !S.live.length || !fieldZone(zid)) return null;
  DS.nemSync(save);
  var now = calNow(save).t, R = S.live.filter(function (q) { return q.z === zid && now >= (q.at || 0) && bold(save, q); })[0];
  var l = lead(sim); if (!R || !l) return null;
  var tiles = ring(sim, l, N.amb.ring[0], N.amb.ring[1]); if (!tiles.length) tiles = ring(sim, l, 3, 10);
  if (!tiles.length) return null;
  var X = spawn(sim, save, R, tiles[Math.floor(sim.rand() * tiles.length)], zid, true); if (!X) return null;
  [X.u].concat(X.esc).forEach(function (q) { q.home = { x: l.x, y: l.y }; });
  sim.nmF = X; R.at = Math.round(now) + N.amb.cd; ST.amb++;
  return X.u;
};

// ───────── 복수 ─────────
function pidOf(s, u) {
  if (!u || u.side !== 'ally') return null;
  if (u.role === 'cmd') {
    var ch = s.chars[u.ch]; if (!ch) return null;
    if (u.ch === s.hero) return { kind: 'c', ch: ch.id, pid: ch.pid || 0, n: DS.charName ? DS.charName(ch, s) : s.name, cls: ch.cls, hero: true, u: u };
    var b = DS.bearer ? DS.bearer(s, ch, 1) : null;
    return { kind: 'm', ch: ch.id, mid: b ? b.id : 0, pid: b ? b.pid || 0 : 0, n: b ? (b.ttl || b.n) : u.name, cls: ch.cls, head: true, u: u };
  }
  if (u.role === 'merc' && u.mid) { var m = null; for (var i = 0; i < s.mercs.length; i++) if (s.mercs[i].id === u.mid) m = s.mercs[i]; if (m) { var hc = s.chars[m.o]; return { kind: 'm', mid: m.id, pid: m.pid || 0, n: m.n || u.name, cls: hc ? hc.cls : '', u: u }; } }
  return null;
}
var RANK = { kid: 1, gkid: 2, sp: 3, heir: 4, sib: 5, par: 6 };
function relOf(s, c, v) {
  var P = (s.lin && s.lin.P) || {}, vp = v.pid ? P[v.pid] : null, cp = c.pid ? P[c.pid] : null;
  if (vp && cp && vp !== cp) {
    var pa = cp.pa || [], vpa = vp.pa || [];
    if (pa.indexOf(vp.id) >= 0) return 'kid';
    if (pa.some(function (x) { return P[x] && (P[x].pa || []).indexOf(vp.id) >= 0; })) return 'gkid';
    if (vp.lsp === cp.id || cp.lsp === vp.id || vp.sp === cp.id) return 'sp';
    if (v.k === 'hero' && c.hero) return 'heir';
    if (v.k === 'head' && c.head && v.seat === c.ch) return 'heir';
    if (pa.length && pa.some(function (x) { return vpa.indexOf(x) >= 0; })) return 'sib';
    if (vpa.indexOf(cp.id) >= 0) return 'par';
    return '';
  }
  if (v.k === 'hero' && c.hero && (!vp || vp !== cp)) return 'heir';
  if (v.k === 'head' && c.head && v.seat === c.ch) return 'heir';
  return '';
}
// 그 자리에 있는 이 가운데 누가 말하는가: 쓰러진 이의 아이 → 손주 → 배우자 → 뒤를 이은 이 → 형제 → 부모 → 마지막 일격을 넣은 이 → 맹주
function avenger(s, sim, vics, by) {
  var cands = sim ? allies(sim).map(function (u) { return pidOf(s, u); }).filter(Boolean) : [], best = null, i, j;
  for (j = 0; j < vics.length; j++) for (i = 0; i < cands.length; i++) {
    var r = relOf(s, cands[i], vics[j]); if (!r) continue;
    var sc = RANK[r] * 10 + j;
    if (!best || sc < best.sc) best = { sc: sc, c: cands[i], rel: r, vic: vics[j] };
  }
  if (!best) {
    var k = by; for (i = 0; k && i < 3 && k.owner != null && k.role !== 'cmd' && k.role !== 'merc' && sim; i++) k = sim.byId[k.owner];
    var c = (k && pidOf(s, k)) || cands.filter(function (q) { return q.hero; })[0] || cands[0] || null;
    if (!c) return { rel: '', vic: vics[0], n: s.name || '맹주', pid: 0 };
    best = { c: c, rel: '', vic: vics[0] };
  }
  var o = { rel: best.rel, vic: best.vic, n: String(best.c.n || '').slice(0, 24), pid: best.c.pid || 0, kind: best.c.kind, cls: best.c.cls || '' };
  if (best.c.kind === 'c') o.ch = best.c.ch; else { o.mid = best.c.mid; if (best.c.head) o.ch = best.c.ch; }
  return o;
}
function sexOf(s, pid) { var p = s.lin && s.lin.P && s.lin.P[pid]; return p && p.sx === 'f' ? 'f' : 'm'; }
// 한마디 (해병 가문은 해병 말투)
function sayOf(s, av) {
  var v = av.vic || {}, f = sexOf(s, v.pid) === 'f';
  if (av.cls === 'mar') return av.rel === 'kid' ? (f ? '어머니' : '아버지') + '의 원수를 갚았다는 것이다. 악!' : v.n + '의 원수를 갚았다는 것이다. 악!';
  switch (av.rel) {
    case 'kid': return (f ? '어머니' : '아버지') + ', 보셨습니까. 제가 끝냈습니다.';
    case 'gkid': return (f ? '할머니' : '할아버지') + '의 빚, 제가 받아 냈습니다.';
    case 'sp': return '여보, 이제 됐어. 편히 쉬어.';
    case 'heir': return v.k === 'hero' ? '앞 맹주의 빚은 내가 갚았다.' : '앞 가주의 빚은 내가 갚았다.';
    case 'sib': return '먼저 간 형제의 몫까지 갚았다.';
    case 'par': return '내 아이를 데려간 값이다.';
  }
  return v.n + ', 이제 편히 쉬어라.';
}
var REL_W = { kid: '아이', gkid: '손주', sp: '배우자', heir: '뒤를 이은 이', sib: '형제', par: '부모' };
DS.NEM_REL = REL_W;
function houseMerit(s, per) {
  var n = 0; if (!DS.hAdd || !per) return 0;
  (s.party || []).forEach(function (id) { var hc = s.chars[id]; if (!hc || hc.down || hc.vac) return; DS.hAdd(s, hc, per * 2); n += per * 2; });
  return n;
}
function gear(s, o, rnd, at) {
  if (!DS.rollGear || !DS.lootPut) return null;
  var cats = null; try { cats = o.cats || (DS.rosterCats ? DS.rosterCats(s) : null); } catch (x) { cats = null; }
  var id = DS.rollGear({ L: o.L, type: o.type, boss: true, cats: cats, grade: N.grade, zone: o.zone, save: s }, rnd);
  return id ? DS.lootPut(s, id, { at: at, w: 1 }) : null;
}
function nemDown(sim, v, by) {
  var C = ctx(sim); if (!C) return;
  var s = C.save, S = peek(s), R = S ? findR(S, v.nem) : null; if (!R) return;
  S.live.splice(S.live.indexOf(R), 1);
  if (sim.nmF && sim.nmF.u === v) sim.nmF.done = 1;
  var now = calNow(s), name = fullName(R);
  if (v.nmBorn) {      // 태어난 그 싸움에서 쓰러졌다 (제풀에 터지는 따위): 숙적이 되지 못했다
    ST.quick++; ST.born = Math.max(0, ST.born - 1);
    sim.emit({ t: 'nem', k: 'quick', name: name }); return;
  }
  var av = avenger(s, sim, R.v, by), blood = av.rel === 'kid' || av.rel === 'gkid' || av.rel === 'heir';
  var rnd = DS.rng((R.id * 7919 + (R.tm | 0) * 31 + (R.w | 0) * 131 + 17) % 2147483646 + 1), drops = [], d;
  d = gear(s, { L: v.L, type: R.type, zone: C.zone }, rnd, name); if (d) drops.push(d);
  if (blood) {      // 핏줄 · 뒤를 이은 이의 복수: 그 가문이 쓰는 장비 하나 더
    var cg = DS.CLS_GEAR && DS.CLS_GEAR[av.cls], cats = cg ? cg.w.concat(cg.a) : null;
    d = gear(s, { L: v.L, type: R.type, zone: C.zone, cats: cats }, rnd, name); if (d) drops.push(d);
  }
  var wk = R.wv && DS.wiOk && DS.wiOk(R.wv) ? (N.wiK || 1.5) : 1;      // 2.18 wi2: 위인을 쓰러뜨린 숙적은 갚는 값이 크다 (장비 하나 더 · 골드 · 공훈 × wiK)
  if (wk > 1) { d = gear(s, { L: v.L, type: R.type, zone: C.zone }, rnd, name); if (d) drops.push(d); }
  var gold = Math.round(DS.killGoldL(v.L) * N.goldK * wk / 10) * 10 * ((DS.BAL && DS.BAL.gold) || 1); s.gold = (+s.gold || 0) + gold;
  var merit = houseMerit(s, Math.round((blood ? N.bloodMerit : N.merit) * wk));
  var first=sim.nmF && sim.nmF.u===v && sim.nmF.first;
  var Q = { id: R.id, type: R.type, nm: name, L: R.L, v: R.v, y0: R.y, y: now.yr, z: C.zone, w: R.w || 0, by: { n: av.n, rel: av.rel, pid: av.pid } }; if (wk > 1) Q.wv = R.wv;
  if (first) Q.first=first;
  // 여럿이 쓰러졌다면 말한 이와 실제로 이어진 사람을 남긴다.
  if (R.v.indexOf(av.vic)>0) Q.vi=R.v.indexOf(av.vic);
  S.past.push(Q); if (S.past.length > N.pastMax) S.past.splice(0, S.past.length - N.pastMax);
  var vp = av.vic && av.vic.pid && s.lin && s.lin.P && s.lin.P[av.vic.pid] ? av.vic.pid : 0;
  if (av.pid && vp) logE(s, 'nemDown', av.pid, vp, { at: name }); else if (av.pid) logE(s, 'nemDownX', av.pid, 0, { at: name });
  ST.down++; if (blood) ST.blood++;
  sim.emit({ t: 'nem', k: 'down', id: v.id, name: name, type: R.type, L: v.L, x: v.x, y: v.y, av: av, blood: blood, first: first || '', say: DS.vowLine(av,first) || sayOf(s, av), years: Math.max(0, now.yr - (av.vic ? av.vic.y : R.y)), vics: R.v, drops: drops, gold: gold, merit: merit, zone: C.zone, fc: R.fc || '', wv: wk > 1 ? R.wv : '' });
}
function bossChain(k) {      // 그 보스로 이어지는 앞 모습들 (2막 보스를 쓰러뜨리면 1막에 진 빚도 갚는다)
  var out = [k], b; for (b in DS.BOSSES) if (DS.BOSSES[b].phase2 === k) out.push(b);
  return out;
}
function bossDown(sim, v, by) {
  var C = ctx(sim); if (!C) return;
  var s = C.save, S = peek(s); if (!S || !S.bg.length) return;
  var keys = bossChain(v.type), hit = S.bg.filter(function (B) { return keys.indexOf(B.b) >= 0; }); if (!hit.length) return;
  var vics = []; hit.forEach(function (B) { S.bg.splice(S.bg.indexOf(B), 1); vics = vics.concat(B.v); });
  var now = calNow(s), av = avenger(s, sim, vics, by), blood = av.rel === 'kid' || av.rel === 'gkid' || av.rel === 'heir', name = v.name || (DS.BOSSES[v.type] || {}).name || '보스';
  var merit = houseMerit(s, blood ? N.bloodMerit : N.merit);
  S.past.push({ boss: v.type, type: v.type, nm: name, L: v.L, v: vics.slice(-6), y0: hit[0].y, y: now.yr, by: { n: av.n, rel: av.rel, pid: av.pid } }); if (S.past.length > N.pastMax) S.past.splice(0, S.past.length - N.pastMax);
  var vp = av.vic && av.vic.pid && s.lin && s.lin.P && s.lin.P[av.vic.pid] ? av.vic.pid : 0;
  if (av.pid && vp) logE(s, 'nemBoss', av.pid, vp, { at: name }); else if (av.pid) logE(s, 'nemBossX', av.pid, 0, { at: name });
  ST.bdown++;
  sim.emit({ t: 'nem', k: 'down', boss: v.type, id: v.id, name: name, L: v.L, x: v.x, y: v.y, av: av, blood: blood, say: sayOf(s, av), years: Math.max(0, now.yr - (av.vic ? av.vic.y : hit[0].y)), vics: vics, drops: [], gold: 0, merit: merit, fc: '' });
}

// ───────── 엔진에 얹기 ─────────
function onKill(sim, v, by) {
  if (sim.std || sim.mode === 'town') return;      // 마지막 물결의 쓰러짐은 진짜가 아니다 (그 싸움에서만 빠진다)
  if (v.side === 'ally') {
    if (sim.safe) return;      // 2.18.1: 갱도의 쓰러짐도 진짜가 아니다 (그 판에서만 빠진다. 적이 웃으며 떠나지도, 숙적이 되지도 않는다)
    if (v.role !== 'cmd' || v.id !== 'c' + v.ch) return;      // 가문 줄의 가주 · 맹주만 (연무장 · 그림자는 아니다)
    var k = killerOf(sim, by);
    if (!k) { delete PEND[v.ch]; return; }
    var pd = mark(sim, k, v);
    if (pd) PEND[v.ch] = pd; else delete PEND[v.ch];
    return;
  }
  if (v.side !== 'enemy' || v.fled) return;
  if (v.nmP) v.nmP.forEach(function (p) { p.killed = true; });
  if (v.nem != null) nemDown(sim, v, by);
  else if (v.role === 'boss' && !v.phase2) bossDown(sim, v, by);
}
var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var kill0 = P.kill;
  P.kill = keepSrc(function (v, by) {
    if (!v || v.dead || v.role === 'shade') return kill0.call(this, v, by);
    var r = kill0.call(this, v, by);
    if (v.dead) { try { onKill(this, v, by); } catch (x) { if (DS.DEBUG) throw x; } }
    return r;
  }, kill0);
  var tick0 = P.tick;
  P.tick = keepSrc(function (dt) {
    tick0.call(this, dt);
    if (this.result) return;
    var U = this.nmU, i;
    if (U && U.length) for (i = U.length - 1; i >= 0; i--) { var u = U[i]; if (u.dead) U.splice(i, 1); else if (u.nmT != null && this.t >= u.nmT) { U.splice(i, 1); leave(this, u); } }
    if (this.nmF && !this.nmF.done && this.mode === 'zone') fstep(this, dt);
  }, tick0);
}

DS.nemKit = { peek: peek, ctx: ctx, lead: lead, hpAvg: hpAvg, ring: ring, spawn: spawn, leave: leave, now: calNow, name: fullName, trait: function (R) { return TRAIT[R.tr] || TRAIT.tough; }, jo: jo };      // 8.3.0 난입 (nemraid.js) 이 같은 손을 쓴다

// ───────── 목록 (화면 · 시험이 읽는다) ─────────
DS.nemList = function (s) {
  var S = peek(s); if (!S) return { live: [], past: [], bg: [], max: N.max };
  DS.nemSync(s);
  var yr = calNow(s).yr, pl = DS.partyL ? DS.partyL(s) : 1;
  return { max: N.max,
    live: S.live.map(function (R) {
      var E = DS.ENEMIES[R.type] || {}, T = TRAIT[R.tr] || TRAIT.tough;
      return { id: R.id, type: R.type, name: fullName(R), ttl: ttlOf(R), nm: R.nm, kind: E.name || '', sprite: E.sprite || '', L: R.L, v: R.v, y: R.y, years: Math.max(0, yr - R.y), zone: R.z, seen: R.sz || R.z0, seenY: R.sy || R.y, seenAgo: Math.max(0, yr - (R.sy || R.y)),
        trait: T.name, traitInfo: T.info, w: R.w || 0, grow: (R.gy || 0) * N.yearL + Math.min(R.gw || 0, N.winCap), fc: R.fc || '', risk: !bold(s, R) ? 2 : pl < R.L ? 1 : 0 };
    }),
    bg: S.bg.map(function (B) { var D = DS.BOSSES[B.b] || {}; return { b: B.b, name: D.name || '보스', title: D.title || '', sprite: D.sprite || '', pal: D.pal || '', sc: B.sc || 0, at: B.at || '', y: B.y, v: B.v }; }),
    past: S.past.slice().reverse().map(function (Q) { var E = DS.ENEMIES[Q.type] || DS.BOSSES[Q.type] || {}; return { vi:Q.vi || 0, first:Q.first || '', name: Q.nm, type: Q.type, boss: Q.boss || '', sprite: E.sprite || '', pal: E.pal || '', L: Q.L, v: Q.v, y0: Q.y0, y: Q.y, zone: Q.z || '', gone: !!Q.gone, by: Q.by || null }; })
  };
};
DS.nemCount = function (s) { var S = peek(s); return S ? { live: S.live.length, bg: S.bg.length, past: S.past.length } : { live: 0, bg: 0, past: 0 }; };

// ───────── 시험 · 디버그 ─────────
// DS.nemForce('born' | 'hero' | 'amb' | 'down') → '' 또는 못 한 까닭. born: 가까운 적이 맹주 아닌 가주 하나를 쓰러뜨린다 · hero: 맹주를 · amb: 서 있는 숙적이 지금 덮친다 · down: 숙적을 쓰러뜨린다
DS.nemForce = function (kind, sim) {
  sim = sim || (DS.G && DS.G.sim); if (!sim) return '싸움터가 없다';
  if (kind === 'amb') { var X = sim.nmF, l = lead(sim); if (!X || X.u.dead || !l) return '이 들판에 숙적이 없다'; if (X.amb) return '이미 덮쳤다'; return ambush(sim, X, l) ? '' : '설 자리가 없다'; }
  if (kind === 'down') { var n = sim.units.filter(function (u) { return !u.dead && u.nem != null; })[0], a = lead(sim); if (!n) return '숙적이 없다'; n._invT = 0; n.survX = false; n.surv = true; sim.kill(n, a); return ''; }
  var cm = sim.cmds().filter(function (c) { return kind === 'hero' ? !!c.hero : !c.hero; })[0]; if (!cm) return '쓰러질 가주가 없다';
  var foes = sim.units.filter(function (u) { return !u.dead && u.side === 'enemy' && u.role !== 'boss' && !u.obj && okKind(u); }).sort(function (p, q) { return dist(p, cm) - dist(q, cm); });
  if (!foes.length) return '적이 없다';
  cm.survX = false; cm.surv = true; if (cm.fx) cm.fx.undying = 0; sim.kill(cm, foes[0]);
  return '';
};

// ═════════ 화면 ═════════
if (typeof document === 'undefined') return;
function $(q, r) { return (r || document).querySelector(q); }
function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function snd(n) { try { if (DS.Audio && DS.Audio.sfx) DS.Audio.sfx(DS.Audio.has && !DS.Audio.has(n) ? 'star' : n); } catch (x) {} }
function lvT(L) { return DS.lvText ? DS.lvText(L) : 'Lv' + L; }
function toast(t, ms) { if (DS.ui && DS.ui.toast) DS.ui.toast(t, ms || 3600); }
function later(t, ms) { var G = DS.G; if (G) (G.laterQ = G.laterQ || []).push([t, ms || 3600]); }
function cineMode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function spr(name, pal, px) { return DS.ui && DS.ui.sprTag && name ? DS.ui.sprTag(name, pal || '', px || 3) : ''; }
// 큰 띠 (#nmban): 숙적이 태어날 때 · 이 들판에 있을 때 · 덮칠 때 · 갚았을 때
function ban(kind, eye, title, sub, ms) {
  var h = $('#s-game'); if (!h) return;
  var e = document.getElementById('nmban'); if (!e) { e = document.createElement('div'); e.id = 'nmban'; e.setAttribute('aria-live', 'polite'); h.appendChild(e); }
  e.innerHTML = '<div class="nb"><i class="nbs" aria-hidden="true"></i><small class="nbe">' + esc(eye) + '</small><b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>';
  void e.offsetWidth; e.className = 'on ' + kind + (calm() ? ' calm' : '');
  clearTimeout(e._t); e._t = setTimeout(function () { e.className = 'out ' + kind; e._t = setTimeout(function () { e.className = ''; e.innerHTML = ''; }, 320); }, ms || 2600);
}
DS.nemBan = ban; DS.nemKit.hud = function (sim, u) { hudShow(sim, u); }; DS.nemKit.cap = lvT;
var Q = [], scene = null, seenSim = null, hudU = null, hudT = 0;
// 맞붙은 숙적은 보스처럼 위에 체력 막대가 뜬다 (게임의 #boss 를 빌린다 — 쓰러지면 게임이 스스로 감춘다. 진정해 돌아가면 여기서 감춘다)
function hudShow(sim, u) {
  var G = DS.G, b = $('#boss'); if (!b || !u || u.dead || (G.bossId && G.bossId !== u.id)) return;
  var X = sim.nmF, T = X && TRAIT[X.R.tr];
  G.bossId = u.id; G.bossTitle = '숙적' + (T ? ', ' + T.name : ''); G.bossTxt = null; G.bcast = null; G.bossHold = 0;
  b.hidden = false; b.classList.remove('casting', 'rage'); if (u.enraged) b.classList.add('rage');
  var bn = $('b', b), be = $('em', b); if (bn) bn.textContent = u.name; if (be) be.textContent = G.bossTitle;
  hudU = u; hudT = sim.t + 6;
  if (DS.layoutInsets) DS.layoutInsets();
}
function hudTick(sim) {
  var G = DS.G, u = hudU; if (!u) return;
  if (u.dead || G.bossId !== u.id || sim.byId[u.id] !== u) { hudU = null; return; }
  if (u.aggro) { hudT = sim.t + 6; return; }
  if (sim.t < hudT) return;
  hudU = null; G.bossId = null; G.bcast = null; var b = $('#boss'); if (b) { b.hidden = true; b.classList.remove('casting', 'rage'); } if (DS.layoutInsets) DS.layoutInsets();
}
function free() { var G = DS.G; return !!G && !document.querySelector('#app .ov:not(.ghost)') && !G.ending && !(DS.cineBusy && DS.cineBusy()) && !$('#fbcard') && !scene; }
function onEv(sim, e) {
  var G = DS.G, v = G.view, u = e.id ? sim.byId[e.id] : null;
  if (e.k === 'mark') {
    if (v && v.float) v.float(e.x, e.y, '「' + e.name + '」', '#ff8a9a', { dy: -26, life: 2.4, big: true, delay: 0.2 });
    if (v && !calm()) v.shake = Math.max(v.shake || 0, 0.3);
    snd('warn');
  } else if (e.k === 'born' || e.k === 'more') {
    Q.push({ k: 'ban', kind: 'born', eye: e.k === 'more' ? '숙적이 더 자랐다' : '숙적', title: e.name, sub: jo(e.vic, '을를') + (e.k === 'more' ? ' 또 쓰러뜨리고 떠났다' : ' 쓰러뜨리고 달아났다'), ms: 3200, snd: 'bossIn', note: e.k === 'more' ? '' : '숙적 목록에 적혔다. 설정의 「숙적」에서 본다' });
  } else if (e.k === 'bowe') {
    var bn = (DS.BOSSES[e.b] || {}).name || '보스';
    Q.push({ k: 'toast', t: bn + '에게 갚을 빚이 생겼다. ' + jo(e.vic, '이가') + ' 그 손에 쓰러졌다', ms: 4200 });
  } else if (e.k === 'fade') { later(jo(e.name, '은는') + ' 자취를 감췄다. 새 숙적이 그 자리를 채웠다', 3800); }
  else if (e.k === 'quick') { later(jo(e.name, '은는') + ' 그 자리에서 쓰러졌다. 숙적이 되지 못했다', 3600); }
  else if (e.k === 'here') { Q.push({ k: 'ban', kind: 'here', eye: '숙적이 이 들판에 있다', title: e.name, sub: lvT(e.L) + ', ' + (DS.dirWord && lead(sim) ? DS.dirWord(e.x - lead(sim).x, e.y - lead(sim).y) + ' 어딘가' : '어딘가') + '에 있다', ms: 3000, snd: 'warn', wait: 2400 }); }
  else if (e.k === 'near') { toast('숙적 ' + jo(e.name, '이가') + ' 가까이 있다. ' + lvT(e.L), 3400); snd('warn'); }
  else if (e.k === 'amb') {
    var zb = $('#banner'); if (zb) zb.classList.remove('on');
    Q = Q.filter(function (q) { return q.kind !== 'here'; });      // 「이 들판에 있다」는 이제 늦었다
    ban('amb', '숙적 습격', e.name, lvT(e.L) + ', 가주를 쓰러뜨리면 웃으며 떠난다', 2800);
    snd('warn'); setTimeout(function () { snd('slam'); }, 160); if (DS.ui && DS.ui.haptic) DS.ui.haptic(40);
    if (v && !calm()) { v.shake = Math.max(v.shake || 0, 0.5); }
    if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm('boss');
    hudShow(sim, u);
  } else if (e.k === 'fight') { hudShow(sim, u); snd('warn');
  } else if (e.k === 'gone') {
    if (v && v.float) v.float(e.x, e.y, '달아났다', '#ff8a9a', { dy: -18, life: 1.8 });
  } else if (e.k === 'down') {
    if (v && v.float) v.float(e.x, e.y, '원수를 갚았다', '#ffe27a', { dy: -24, life: 2.6, big: true, delay: 0.3 });
    if (v && !calm()) v.shake = Math.max(v.shake || 0, 0.35);
    (e.drops || []).forEach(function (d, i) { if (v && v.lootFx) { try { v.lootFx(e.x, e.y, d.grade, { kind: 'gear', id: d.id, i: i }); } catch (x) {} } });
    var bm = $('#bMenu'); if (bm && e.drops && e.drops.length) bm.classList.add('newdot');
    snd('rare');
    if (!e.boss && DS.Audio && DS.Audio.bgm && G.zone && !G.scn) DS.Audio.bgm(DS.Audio.zoneTrack ? DS.Audio.zoneTrack(G.zone) : 'map');
    DS.nemLastDown = e;
    Q.push({ k: 'scene', e: e, wait: 700 });
    if (DS.ui && DS.ui.persist) try { DS.ui.persist(); } catch (x) {}
  }
}
function pump() {
  if (!Q.length) return;
  var G = DS.G, it = Q[0], now = performance.now();
  if (!free()) return;
  if (it.wait) { if (!it.due) it.due = now + it.wait; if (now < it.due) return; }
  Q.shift();
  if (it.k === 'scene') { play(it.e); return; }
  if (it.k === 'toast') { toast(it.t, it.ms); return; }
  ban(it.kind, it.eye, it.title, it.sub, it.ms); if (it.snd) snd(it.snd);
  if (it.note) later(it.note, 4200);
}
uiTell = function (e) { try { if (DS.G && DS.G.sim) onEv(DS.G.sim, e); } catch (x) { if (DS.DEBUG) throw x; } };
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  var r = ff0 ? ff0.apply(this, arguments) : undefined;
  try {
    var G = DS.G, sim = G && G.sim; if (!sim) return r;
    if (seenSim !== sim) { seenSim = sim; hudU = null; Q = Q.filter(function (q) { return q.k === 'scene' || q.k === 'toast'; }); var nb = document.getElementById('nmban'); if (nb) { nb.className = ''; nb.innerHTML = ''; } }
    for (var i = 0; evs && i < evs.length; i++) if (evs[i].t === 'nem') { try { onEv(sim, evs[i]); } catch (x) { if (DS.DEBUG) throw x; } }
    if (hudU) hudTick(sim);
    pump();
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
setInterval(function () { try { var G = DS.G; if (G && G.save && Q.length) pump(); } catch (x) {} }, 600);      // 시나리오가 끝나 들판으로 돌아오는 사이에도 줄이 흐르게

// ── 복수 장면: 어두운 바탕 · 갚은 이와 쓰러진 숙적 · 리본 · 한마디 · 전리품. 누르면 닫힌다 (뜬 뒤 0.7초는 받지 않는다)
//    설정 「사건 연출」: 끔이면 알림 글만 · 짧게면 저절로 닫힌다. 움직임 줄이기면 움직이지 않는다. 자동 시험(G.quiet)에서는 저절로 닫힌다
function avSpr(s, av) {
  var U = DS.ui; if (!U || !av) return '';
  try {
    if (av.kind === 'c' && s.chars[av.ch] && !s.chars[av.ch].vac) return U.charSpr(s.chars[av.ch], 3);
    if (av.mid) { var m = s.mercs.filter(function (x) { return x.id === av.mid; })[0]; if (m) return av.ch && s.chars[av.ch] ? U.charSpr(s.chars[av.ch], 3) : U.mercSpr(m, 3); }
    if (av.ch && s.chars[av.ch]) return U.charSpr(s.chars[av.ch], 3);
  } catch (x) {}
  return '';
}
function sceneText(e) {
  var av = e.av || {}, v = av.vic || (e.vics || [])[0] || { n: '' }, title = av.rel === 'kid' || av.rel === 'gkid' ? '핏줄이 원수를 갚았다' : av.rel === 'heir' ? '뒤를 이은 이가 갚았다' : e.boss ? '묵은 빚을 갚았다' : '원수를 갚았다';
  var others = (e.vics || []).filter(function (x) { return x !== v; }).map(function (x) { return x.n; });
  return { title: title, sub: '「' + e.name + '」', who: av.n + (REL_W[av.rel] ? ', ' + v.n + '의 ' + REL_W[av.rel] : ''),
    note: jo(v.n, '이가') + ' 쓰러진 ' + (e.years > 0 ? '지 ' + e.years + '년 만이다' : '그해에 갚았다') + (others.length ? '. ' + others.slice(0, 3).join(', ') + '의 몫까지' : ''),
    gift: (e.drops || []).map(function (d) { return d.name + (d.sold ? ' (가방이 가득 차 팔았다)' : ''); }).join(', '), merit: e.merit || 0, gold: e.gold || 0 };
}
DS.nemSceneText = sceneText;
function play(e) {
  var G = DS.G, s = G.save, T = sceneText(e), md = cineMode();
  var line = T.title + '. ' + jo(T.sub, '을를') + ' 쓰러뜨렸다' + (T.gift ? '. 전리품 ' + T.gift : '') + (T.merit ? '. 싸운 가문 공훈 +' + T.merit : '');
  if (md === 'off') { toast(line, 5200); return; }
  var E = e.boss ? DS.BOSSES[e.boss] : DS.ENEMIES[e.type], cm = calm(), blood = !!e.blood, hold = md !== 'short' && !G.quiet, dur = G.quiet ? 1400 : md === 'short' ? 3800 : 0, guard = 700, i, fx = '';
  for (i = 0; i < 8; i++) fx += '<i style="--i:' + i + '"></i>';
  var el = document.createElement('div');
  var vow=e.first==='guard'||e.first==='mark', echo=vow && DS.vowEcho(s,e);
  el.className = 'nmsc' + (vow?' vow-'+e.first:'') + (blood ? ' blood' : '') + (e.boss ? ' boss' : '') + (cm ? ' calm' : '') + (hold ? ' hold' : ' auto');
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'assertive'); el.setAttribute('aria-label', T.title);
  el.style.setProperty('--fc', /^#[0-9a-f]{6}$/i.test(e.fc || '') ? e.fc : '#ff4d6d'); el.style.setProperty('--guard', guard + 'ms'); if (dur) el.style.setProperty('--dur', dur + 'ms');
  el.innerHTML = '<div class="nsb"></div><div class="nsx" aria-hidden="true">' + fx + '</div><div class="nsi">' +
    '<p class="nse">' + (vow ? e.first==='guard' ? '호위를 먼저 겨눈 날' : '숙적을 먼저 겨눈 날' : '복수') + '</p>' +
    '<div class="nst"><span class="nsf av">' + (avSpr(s, e.av) || '<i class="nsq"></i>') + '</span><i class="nsv" aria-hidden="true"></i><span class="nsf foe">' + (E ? spr(E.sprite, E.pal, e.boss ? 2 : 3) : '') + '<i class="nsc" aria-hidden="true"></i><i class="nsg" aria-hidden="true"></i></span></div>' +
    '<p class="nsr"><b>' + esc(T.title) + '</b></p>' +
    '<p class="nsn">' + esc(echo || jo(T.sub, '을를') + ' 쓰러뜨렸다') + '</p>' +
    '<q class="nsy">' + esc(e.say || '') + '</q><p class="nsw">' + esc(T.who) + '</p>' +
    '<small class="nso">' + esc(echo ? T.sub+' · '+T.note : T.note) + '</small>' +
    (T.gift ? '<p class="nsl"><span aria-hidden="true"></span>' + esc(T.gift) + '</p>' : '') +
    (T.merit || T.gold ? '<small class="nsm">' + (T.gold ? '골드 +' + T.gold.toLocaleString() : '') + (T.gold && T.merit ? ', ' : '') + (T.merit ? '싸운 가문 공훈 +' + T.merit : '') + '</small>' : '') +
    '<small class="nsp">누르면 닫힌다</small></div>' + (hold ? '' : '<i class="nsbar" aria-hidden="true"></i>');
  (document.getElementById('app') || document.body).appendChild(el);
  try { if (DS.ui && DS.ui.hydrate) DS.ui.hydrate(el); } catch (x) {}
  G.hold = (G.hold || 0) + 1;
  var nb = document.getElementById('nmban'); if (nb) { clearTimeout(nb._t); nb.className = ''; nb.innerHTML = ''; }      // 떠 있던 띠는 걷는다
  snd(blood ? 'fuse' : 'promo');
  var done = false, born = performance.now(), t = dur ? setTimeout(end, dur + 250) : 0;
  function end() {
    if (done) return; done = true; clearTimeout(t); scene = null;
    G.hold = Math.max(0, (G.hold || 1) - 1);
    el.classList.add('out'); setTimeout(function () { el.remove(); }, cm ? 0 : 180);
    if (e.drops && e.drops.length && DS.lootCall) { try { DS.lootCall(e.drops, { delay: 300 }); } catch (x) {} }
    later(line, 4600);
  }
  el.addEventListener('click', function (ev) { ev.stopPropagation(); if (performance.now() - born > guard) end(); });
  scene = { e: e, el: el, end: end, hold: hold, born: born };
}
DS.nemScene = function (e) { Q.push({ k: 'scene', e: e }); pump(); };      // 시험 · 다시 보기
DS.nemSceneOn = function () { return scene ? { hold: scene.hold, blood: !!scene.e.blood, title: sceneText(scene.e).title } : null; };
DS.nemSceneSkip = function () { if (scene) scene.end(); };
DS.nemQ = function () { return Q.map(function (q) { return q.k + (q.kind ? ':' + q.kind : ''); }); };

// ── 「숙적」 목록 (몬스터 도감 머리의 단추 · 설정 탭의 줄 · DS.nemOpen())
function vicLine(s, v) {
  var house = v.cls && DS.flagName ? DS.flagName(v.cls, s) : '', role = v.k === 'hero' ? '맹주' : '가주';
  return '<li><b' + (v.pid ? ' data-lgp="' + v.pid + '"' : '') + '>' + esc(v.n) + '</b> <i>' + esc((house ? house + ' ' : '') + role) + '</i><small>' + esc(v.y + '년' + (v.at ? ', ' + v.at : '')) + '</small></li>';
}
function relTxt(by, v) { var w = by && REL_W[by.rel]; return by && by.n ? by.n + (w ? ' (' + (v ? v.n + '의 ' : '') + w + ')' : '') : ''; }
DS.nemOpen = function () {
  var U = DS.ui, G = DS.G; if (!U || !U.sheet || !G || !G.save) return null;
  var o = U.sheet('숙적', function () {
    var s = G.save, L = DS.nemList(s), html = '<p class="nmhd"><b class="num">' + L.live.length + '</b> / ' + L.max + ' <small>맹주나 가주를 쓰러뜨리고 살아 나간 적은 숙적이 된다. 들판을 떠돌며 해마다 자란다. 쓰러뜨리면 원수를 갚고 좋은 장비를 얻는다. 쓰러진 이의 아이나 뒤를 이은 이가 갚으면 더 얻는다.</small></p>';
    if (!L.live.length && !L.bg.length && !L.past.length) return html + '<div class="dxpeace"><i aria-hidden="true">' + U.svg('sk_attack',54) + '</i><b>아직 숙적이 없다.</b><p>없는 편이 좋다.</p></div>';
    if (L.live.length) html += '<h4 class="fam">떠도는 숙적</h4>';
    L.live.forEach(function (R) {
      html += '<article class="nmc" style="--fc:' + (R.fc || '#ff4d6d') + '"><span class="nmi">' + spr(R.sprite, '', 3) + '<i class="nmx" aria-hidden="true"></i><i class="nmfl" aria-hidden="true"></i></span><div class="nmt"><small class="nme">' + esc(R.ttl) + '</small><h5>' + esc(R.nm) + '</h5>' +
        '<p class="nml"><i class="nmlv r' + R.risk + '">' + esc(lvT(R.L)) + '</i><i>' + esc(R.trait) + '</i>' + (R.grow ? '<i>자람 +' + R.grow + '</i>' : '') + (R.w ? '<i>또 이김 ' + R.w + '</i>' : '') + '</p></div>' +
        '<dl class="nmd"><dt>쓰러진 이</dt><dd><ul class="nmv">' + R.v.map(function (v) { return vicLine(s, v); }).join('') + '</ul></dd>' +
        '<dt>마지막으로 본 곳</dt><dd>' + esc(zname(R.seen)) + ' <small>' + (R.seenAgo > 0 ? R.seenAgo + '년 전' : '올해') + '</small></dd>' +
        '<dt>특징</dt><dd>' + esc(R.trait) + ' <small>' + esc(R.traitInfo) + '</small></dd>' +
        (R.risk ? '<dt>세기</dt><dd class="nmr r' + R.risk + '">' + (R.risk === 2 ? '지금 부대에게는 위험하다. 덮치지 않고 기다린다' : '권장 레벨에 조금 못 미친다') + '</dd>' : '') + '</dl></article>';
    });
    if (L.bg.length) html += '<h4 class="fam">갚을 빚 <i class="own">그 보스를 쓰러뜨리면 갚는다</i></h4>';
    L.bg.forEach(function (B) {
      var sc = B.sc && DS.scn ? DS.scn(B.sc) : null;
      html += '<article class="nmc bg"><span class="nmi">' + spr(B.sprite, B.pal, 2) + '</span><div class="nmt"><small class="nme">' + esc(B.title || '보스') + '</small><h5>' + esc(B.name) + '</h5><p class="nml"><i>' + esc(sc ? '시나리오 ' + sc.id + ' ' + sc.name : B.at || '들판') + '</i></p></div>' +
        '<dl class="nmd"><dt>쓰러진 이</dt><dd><ul class="nmv">' + B.v.map(function (v) { return vicLine(s, v); }).join('') + '</ul></dd></dl></article>';
    });
    if (L.past.length) html += '<h4 class="fam">지난 숙적</h4><ul class="nmp">';
    L.past.forEach(function (Q2) {
      var v0 = Q2.v[Q2.vi] || Q2.v[0];
      html += '<li class="' + (Q2.gone ? 'gone' : 'ok') + '"><span class="nmi s">' + spr(Q2.sprite, Q2.pal, 2) + (Q2.gone ? '' : '<i class="nmx" aria-hidden="true"></i>') + '</span><div><b>' + esc(Q2.name) + '</b>' + (Q2.first ? '<small class="vow-memory">'+(Q2.first==='mark'?'숙적을':'호위를')+' 먼저 겨눴다</small>' : '') + '<small>' +
        esc(Q2.gone ? Q2.y + '년, 자취를 감췄다. ' + Q2.v.map(function (v) { return v.n; }).join(', ') + '의 원수는 갚지 못했다' : Q2.y + '년, ' + jo(relTxt(Q2.by, v0) || '누군가', '이가') + ' 갚았다. ' + Q2.v.map(function (v) { return v.n; }).join(', ') + '의 원수') + '</small></div></li>';
    });
    if (L.past.length) html += '</ul>';
    return html;
  }, 'sub nmls');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lgp]'); if (!b || !DS.lgCard) return;
    if (U.A) U.A('tap'); try { DS.lgCard(b.dataset.lgp, o); } catch (x) {}
  });
  return o;
};
DS.nemDexRow = function (s) {
  var c = DS.nemCount(s);
  return '<button class="nmrow' + (c.live ? ' hot' : '') + '" data-nmopen="1" type="button"><i class="nmx" aria-hidden="true"></i><b>숙적</b><small>' + (c.live || c.bg ? '떠도는 숙적 ' + c.live + (c.bg ? ', 갚을 빚 ' + c.bg : '') : c.past ? '지난 숙적 ' + c.past : '아직 없다') + '</small><em>보기</em></button>';
};
var fo0 = DS.fieldOptRow;
DS.fieldOptRow = function (o) {
  var G = DS.G, c = G && G.save ? DS.nemCount(G.save) : { live: 0, bg: 0, past: 0 };
  return (fo0 ? fo0.apply(this, arguments) : '') +
    '<div class="row"><div class="tx"><b>숙적</b><small>' + (c.live || c.bg ? '떠도는 숙적 ' + c.live + ', 갚을 빚 ' + c.bg : '맹주나 가주를 쓰러뜨리고 달아난 적') + '</small></div><button class="btn small' + (c.live ? ' gold' : '') + '" data-nmopen="1">보기</button></div>';
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-nmopen]') : null; if (!b) return;
  e.stopPropagation(); if (DS.ui && DS.ui.A) DS.ui.A('tap'); DS.nemOpen();
});

// ── 전장의 표시 (view.js · minimap.js 가 한 줄씩 부른다)
// 이름표 곁의 표식: 쓰러뜨린 가문의 깃 조각(그 가문의 빛깔)에 붉은 칼자국
DS.nemMark = function (g, x, y, u, t) {
  var K = '#1b1626', c = u.nemC || '#ff4d6d';
  g.fillStyle = K; g.fillRect(x - 1, y - 3, 9, 10);
  g.fillStyle = '#8a7a5a'; g.fillRect(x, y - 2, 1, 8);                    // 깃대
  g.fillStyle = c; g.fillRect(x + 1, y - 2, 5, 2); g.fillRect(x + 1, y, 4, 1); g.fillRect(x + 1, y + 1, 5, 1); g.fillRect(x + 1, y + 2, 3, 1);      // 찢긴 깃 조각
  g.fillStyle = '#ff4d6d'; g.fillRect(x + 6, y - 2, 1, 1); g.fillRect(x + 5, y - 1, 1, 1); g.fillRect(x + 4, y, 1, 1); g.fillRect(x + 3, y + 1, 1, 1); g.fillRect(x + 2, y + 2, 1, 1); g.fillRect(x + 1, y + 3, 1, 1);      // 칼자국
  if (Math.sin(t * 5) > 0.5) { g.fillStyle = '#ffffff'; g.fillRect(x + 7, y - 3, 1, 1); }
};
// 작은 지도: 붉은 마름모에 흰 심 (한 번 걸러 한 번 커진다)
DS.nemMini = function (g, sim, S, r, big, c) {
  if (!sim || sim.mode !== 'zone') return;
  for (var i = 0; i < sim.units.length; i++) {
    var u = sim.units[i]; if (u.dead || !u.nmk || u.side !== 'enemy') continue;
    var x = Math.round((u.x + 0.5) * S), y = Math.round((u.y + 0.5) * S), q = r + 3 + ((Date.now() / 330 | 0) % 2 ? 1 : 0);
    x = Math.max(q + 2, Math.min(c.width - q - 3, x)); y = Math.max(q + 2, Math.min(c.height - q - 3, y));
    g.beginPath(); g.moveTo(x, y - q - 1.5); g.lineTo(x + q + 1.5, y); g.lineTo(x, y + q + 1.5); g.lineTo(x - q - 1.5, y); g.closePath(); g.fillStyle = '#14101e'; g.fill();
    g.beginPath(); g.moveTo(x, y - q); g.lineTo(x + q, y); g.lineTo(x, y + q); g.lineTo(x - q, y); g.closePath(); g.fillStyle = '#ff4d6d'; g.fill();
    g.fillStyle = '#fff'; g.fillRect(x - (big ? 1 : 0), y - (big ? 1 : 0), big ? 3 : 1, big ? 3 : 1);
  }
};
DS.nemLegend = function () { var G = DS.G, sim = G && G.sim; return sim && sim.nmF && !sim.nmF.u.dead ? '<span><i class="k fnem"></i>숙적</span>' : ''; };
})();
