// 전민 2.16.0 「주간 도전」: 한 주에 하나, 누구에게나 같은 싸움. 점수를 겨룬다.
//   주: 한국 시간 월요일 0시에 바뀐다 (주 번호 = floor((한국 날 번호 + 3) / 7)). 싸움터 · 적 · 비틀기는 주 번호에서만 정해진다 (DS.wkPlan · 제 난수). 그래서 모두 같은 판을 받는다.
//   누가 싸우는가: 맹주와 출전한 가주 둘. 능력치는 모두 똑같이 맞춘다: 제 병과의 10단 10레벨, 그 단의 기본 장비 (마지막 물결의 「이름 잃은 영웅」과 같은 줄).
//     공훈 · 등급 · 특성 · 가호 · 유품 · 강화 · 삼합은 쉰다. 가문원은 나오지 않는다. 필살기는 저마다 타고난 것 (세기는 같은 줄). 가방은 정해진 꾸러미 (제 가방은 쓰지 않는다).
//     병과와 다루는 솜씨만 다르다. 그래서 막 시작한 사람과 오래 한 사람이 같은 줄에서 겨룬다.
//   점수: 막은 물결 × 1000 + (끝까지 막았으면) 남은 초 × 12 + 선 사람 × 300 + 넘치게 친 몫 (적 하나에 최대 체력의 한 배까지 · 합쳐서 600점까지).
//   몇 번이든 다시 한다: 잃는 것이 없고 (쓰러져도 그 싸움뿐), 보상은 한 주에 한 번씩뿐이라 되풀이해 벌 것이 없다. 기록은 그 주의 가장 높은 점수.
//   보상 (한 주에 한 번씩): 처음 끝낸 싸움에 약초 2 · 마나초 1. 지금까지의 제 최고 점수를 넘으면 기운초 1 · 골드 조금 (맹주의 단 × 100).
//   본편과 섞이지 않는다: 싸우는 동안 G.save 는 저장의 사본이다 (진짜 저장은 옆에 둔다). 저장하기는 진짜 저장으로 돌린다. 끝나면 진짜 저장에 save.wk 와 보상만 적는다.
//     싸움의 틀은 마지막 물결의 것을 빌린다 (game.js startStand 의 X). sim.std 자리에 제 물결 지기(Wk)를 단다: 쓰러짐 · 보상 · 죽음 처리를 모두 건너뛴다.
//   기록판: 온라인이고 나누기가 켜져 있으면 내 공개 기록 문서의 덧붙는 칸(x.w)에 그 주 최고 점수를 싣고, 다른 사람들의 것을 읽어 줄을 세운다 (peers.js). 아니면 혼자 하는 기록.
//   저장: save.wk = { k 주 번호, best { s 점수, t 초, a 선 사람, w 막은 물결 } 그 주 최고, n 그 주에 끝낸 싸움, got { p, b } 보상을 받은 주, pb 지금까지 최고 점수, hist [[주, 점수] … 8] }. 없어도 된다.
//   위쪽은 순수 함수 (머리 없는 시험이 부른다). 「── 화면」 아래는 브라우저에서만.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

// ── 표: 숫자는 모두 여기 ──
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

// ── 주 ──
DS.wkDay = function (ms) { return Math.floor(((ms == null ? Date.now() : ms) + 32400000) / 86400000); };      // 한국 시간의 날 번호
DS.wkKey = function (ms) { return Math.floor((DS.wkDay(ms) + 3) / 7); };      // 월요일에 바뀐다
DS.wkStartMs = function (key) { return (key * 7 - 3) * 86400000 - 32400000; };      // 그 주 월요일 0시 (한국 시간)
DS.wkLabel = function (key) { var d = new Date(DS.wkStartMs(key) + 32400000); return fillT(TX.week, { m: d.getUTCMonth() + 1, d: d.getUTCDate() }); };
DS.wkLeft = function (ms) {
  ms = ms == null ? Date.now() : ms; var left = Math.max(0, DS.wkStartMs(DS.wkKey(ms) + 1) - ms), m = Math.floor(left / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  return fillT(TX.left, { t: d ? fillT(TX.leftD, { d: d, h: h % 24 }) : h ? fillT(TX.leftH, { h: h, m: m % 60 }) : fillT(TX.leftM, { m: Math.max(1, m) }) });
};
DS.wkClock = function (t) { t = Math.max(0, Math.round(+t || 0)); var s = t % 60; return Math.floor(t / 60) + ':' + (s < 10 ? '0' : '') + s; };

// ── 그 주의 판 (주 번호에서만) ──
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

// ── 누가 싸우는가: 맞춘 능력치 ──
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

// ── 물결 지기 (sim.std 자리: 엔진이 틱마다 · 쓰러질 때마다 부른다) ──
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

// 장면을 세운다 (화면 · 머리 없는 시험이 같은 것)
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
// 머리 없이 끝까지 (시험 · 맞추기). 모두 자동으로 싸운다
DS.wkRun = function (s, plan, o) {
  o = o || {}; var B = DS.wkBuild(s, plan), sim = B.sim, std = B.std, step = o.step || 0.5, guard = 0;
  while (!std.done && guard++ < (B.plan.limit + 60) / step) { sim.update(step); var ev = sim.drain(); if (o.onEv) o.onEv(ev, sim); }
  if (!std.done) std.end(sim, 'time');
  var r = std.rec(); r.n0 = B.specs.length; r.sim = sim; return r;
};

// ── 저장 ──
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
// 이번 주의 칸 (주가 바뀌었으면 지난 주 최고를 내력으로 옮긴다)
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
// 끝난 싸움을 진짜 저장에 적는다. 돌려주는 것: { s 점수, first 이번 주 첫 기록, best 이번 주 최고를 넘었다, pb 지금까지 최고를 넘었다, rw { items, gold } 받은 것 }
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

// ── 기록판 ──
DS.ltShare = DS.ltShare || function (s) { s = s || (DS.G && DS.G.save); return !(s && s.opt && s.opt.vz === false); };
// 남의 줄에서 이번 주 기록을 읽는다 (숫자만 · 범위를 벗어나면 버린다)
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
// 내 문서에 싣는 몫 (peers.js 가 모은다)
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

// ── 화면 ──
if (typeof document === 'undefined') return;
var G = DS.G, U = DS.ui;
function esc(t) { return U.esc(t); }
var LIVE = null;      // 싸우는 동안: { real 진짜 저장, clone 사본, plan, key, back 돌아갈 자리, t0 }
// 저장하기는 진짜 저장으로 (사본이 디스크에 적히는 일이 없게). online.js 의 겹은 이 바깥에 놓인다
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

// ── 싸움: 마지막 물결의 틀을 빌린다 ──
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
// 길손과 겨루기 (visit.js 가 부른다): 같은 틀, 물결 하나에 길손 하나. 점수 · 보상 · 기록이 없다. v = { name, cls, sx, v, title, place, ban, win, lose, winL, loseL }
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

// ── 여는 곳: 마을 일 목록 · 부대 탭 아래 단추 줄 ──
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
