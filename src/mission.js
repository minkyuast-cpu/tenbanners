// 전민 戰民, 열 가문의 시대 — 2.5.0 「선대의 훈수」: 시나리오 싸움이 시작되면 윤슬이나 고리에서 깨어난 선대가 한마디 건넨다 (글은 story2.js DS.MSN_TXT · 경전 §11)
// 규칙은 바꾸지 않는다 — 싸움의 사건(sim.emit)을 몰래 듣고, 이긴 뒤 결과 창 앞에서 판정한다. 조건은 고르지 않아도 되는 덤이다.
//   고르기: (저장 씨앗, 시나리오 번호, 그 판에 들어간 수, 이번 대의 열쇠 DS.cycKey) 로 정해진다 — 다시 들어가면 · 대가 끊기면 · 다음 세대의 장이면 바뀐다. 그 판에서 못 하는 것(보스 없는 17번의 막타 · 필살기가 아직 없는 맹주의 필살기)은 뺀다.
//   보상: 이번 대(DS.cycKey)에 그 시나리오에서 처음 해낼 때만 — 5의 배수 판은 영웅 모집권 1장, 그 밖은 그 판 처음 깬 골드의 3할. 되풀이해 벌 수 없다.
//   갱도 · 연무장 · 온라인에는 없다: 갱도는 끝없이 되풀이하는 층이라 판마다 덤을 주면 그것이 벌이가 되고, 연무장 · 온라인은 시나리오 싸움(DS.startScenario)이 아니다.
// 저장: save.msn = { k: 이번 대의 열쇠, ok: { 시나리오: 1 } 보상을 받은 판, a: { 시나리오: 들어간 수 } } (DS.msnFix — save.js 의 fixSave 가 부른다)
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
// par: 「N초 안에」의 N (봇이 처음 싸운 길이 × 1.4 쯤, 60초 아래는 60초). 다음 세대의 장은 egPar 배
DS.MSN = { gold: 0.3, tkEvery: 5, egPar: 1.2, hp: 0.5, heroHp: 0.7, early: 5,
  par: { 1: 70, 2: 80, 3: 220, 4: 250, 5: 300, 6: 150, 7: 180, 8: 190, 9: 470, 10: 160, 11: 100, 12: 80, 13: 90, 14: 100, 15: 100, 16: 100, 17: 100, 18: 170, 19: 120, 20: 110,
         21: 90, 22: 60, 23: 60, 24: 120, 25: 80, 26: 110, 27: 60, 28: 120, 29: 60, 30: 75, 31: 75, 32: 90 } };
DS.MSN_KEYS = ['nofall', 'fast', 'noitem', 'bosshero', 'hp50', 'herohp', 'ult', 'herotop', 'allkill', 'nomerc', 'rest', 'clean'];
// 그 판에서 할 수 있는가 (ctx = { boss: 보스 판, ult: 맹주에게 필살기가 있다, cmds: 출전 가주 수, mercs: 가문원 수, ranged: 맹주가 멀리 쏜다 })
var CAN = {
  bosshero: function (c) { return c.boss; }, ult: function (c) { return c.ult; }, allkill: function (c) { return c.cmds >= 2; },
  herotop: function (c) { return c.cmds >= 2 || c.mercs >= 1; }, nomerc: function (c) { return c.mercs >= 1; }, clean: function (c) { return c.ranged; }
};
var EARLY_NO = { noitem: 1, nofall: 1 };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function hstr(t) { t = String(t); var h = 0x811c9dc5 | 0; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) | 0; } return h >>> 0; }
// 이번 대의 열쇠: 세대(다음 세대의 장) + 대가 끊겨 다시 걸은 수. 판의 선택지(choice.js)도 같은 열쇠를 쓴다
DS.cycKey = function (s) { var g = DS.egGen ? DS.egGen(s) : 1, r = s && s.runs ? Math.max(0, Math.round(+s.runs.n || 0)) : 0; return 'g' + g + 'r' + r; };
DS.msnFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  var m = s.msn; if (m == null) return s;
  if (typeof m !== 'object' || Array.isArray(m)) { delete s.msn; return s; }
  var o = { k: typeof m.k === 'string' ? m.k.slice(0, 16) : '', ok: {}, a: {} }, n = DS.SCENARIOS ? DS.SCENARIOS.length : 30;
  [['ok', 1], ['a', 9999]].forEach(function (x) { var src = m[x[0]]; if (!src || typeof src !== 'object' || Array.isArray(src)) return; for (var k in src) if (own(src, k) && +k >= 1 && +k <= n && Math.floor(+k) === +k) { var v = Math.round(+src[k] || 0); if (v > 0) o[x[0]][k] = Math.min(x[1], v); } });
  s.msn = o; return s;
};
function state(s) {
  var m = s.msn; if (!m || typeof m !== 'object' || Array.isArray(m)) m = s.msn = { k: '', ok: {}, a: {} };
  if (!m.ok || typeof m.ok !== 'object') m.ok = {}; if (!m.a || typeof m.a !== 'object') m.a = {};
  var k = DS.cycKey(s); if (m.k !== k) { m.k = k; m.ok = {}; }      // 대가 바뀌면 보상을 다시 받을 수 있다 (들어간 수는 이어 센다)
  return m;
};
DS.msnState = state;
DS.msnDone = function (s, id) { var m = s && s.msn; return !!(m && m.k === DS.cycKey(s) && m.ok && m.ok[id]); };
function seedOf(s) { return (s && s.eg && +s.eg.seed) || (DS.egSeed ? DS.egSeed(s) : 7); }
// 조건 하나를 고른다 (순수 — 시험과 화면이 같은 것을 부른다). n = 그 판에 들어간 수 (없으면 저장의 수)
DS.msnPick = function (s, id, ctx, n) {
  ctx = ctx || {};
  var early = +id >= 1 && +id <= DS.MSN.early;      // 첫 판들(1~5)에는 「아무것도 쓰지 마라」 · 「아무도 쓰러지지 마라」를 내지 않는다 (처음에는 약초와 퇴각을 익힐 때)
  var list = DS.MSN_KEYS.filter(function (k) { return (!CAN[k] || CAN[k](ctx)) && !(early && EARLY_NO[k]); });
  if (n == null) n = (s && s.msn && s.msn.a && s.msn.a[id]) || 0;
  var h = hstr([seedOf(s), id, n, DS.cycKey(s)].join(':'));
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15;
  return list[(h >>> 0) % list.length];
};
DS.msnCan = function (k, ctx) { return !CAN[k] || CAN[k](ctx || {}); };
DS.msnPar = function (sc) { var b = sc && (sc.base || sc), p = DS.MSN.par[b && b.id] || 120; return sc && sc.gen ? Math.round(p * DS.MSN.egPar / 10) * 10 : p; };
DS.msnReward = function (s, sc) {
  if (!sc) return null;
  if (sc.id % DS.MSN.tkEvery === 0) return { tk: 1 };
  var g = DS.scnGold ? DS.scnGold(sc) : 100; return { gold: Math.max(10, Math.round(g * DS.MSN.gold * ((DS.BAL && DS.BAL.gold) || 1) / 10) * 10) };
};
DS.msnRwText = function (r) { var T = DS.MSN_TXT; if (!r) return ''; return r.tk ? T.rw.tk : String(T.rw.gold).replace('{g}', (DS.ui && DS.ui.fmtN ? DS.ui.fmtN(r.gold) : r.gold)); };
// 판정 (순수): m = 싸우는 동안 센 것, sim = 그 싸움
DS.msnJudge = function (m, sim) {
  if (!m || !sim) return false;
  var hero = sim.byId[m.heroId], cmds = m.cmds.map(function (id) { return sim.byId[id]; }).filter(Boolean), hk = m.kills[m.heroId] || 0;
  switch (m.key) {
    case 'nofall': return !m.cmdDead;
    case 'fast': return sim.t <= m.n;
    case 'noitem': return !m.items;
    case 'bosshero': return !!m.bossBy && m.bossBy === m.heroId;
    case 'hp50': return !m.cmdDead && cmds.every(function (u) { return !u.dead && u.hp >= u.mhp * DS.MSN.hp; });
    case 'herohp': return !!hero && !hero.dead && hero.hp >= hero.mhp * DS.MSN.heroHp;
    case 'ult': return m.ult > 0;
    case 'herotop': return hk > 0 && Object.keys(m.kills).every(function (k) { return k === m.heroId || m.kills[k] <= hk; });
    case 'allkill': return m.cmds.every(function (id) { return (m.kills[id] || 0) > 0; });
    case 'nomerc': return !m.mercDead;
    case 'rest': return !hk;
    case 'clean': return !m.hit;
  }
  return false;
};
// 같은 싸움의 처음과 끝에는 같은 사람이 말한다. 고리를 아직 못 찾았으면 이름을 미리 보여 주지 않는다.
// 20화 맺음에서 빈 방은 다음 판부터 조용하다. 32화는 싸움에 돌아온 열 사람이 다시 돕는다.
var call = {
  nofall:   ['inf', '가주들은 끝까지 서 있어라. 뒤는 내가 봐 줄게.', '마지막까지 다들 서 있네. 이제 좀 앉아라.', '다친 사람부터 보자. 뒤는 내가 볼게.'],
  fast:     ['cav', '{n}초 안에 끝내자. 식기 전에 한술 뜨게.', '{v}초. 말보다 빠르면 나는 뭘 타냐.', '{v}초 걸렸다. 밥은 데워 먹어라.'],
  noitem:   ['mag', '직접 쓴 약만 적을게요. 오늘은 빈칸으로 둬 볼까요?', '정말 빈칸이네요. 여긴 꽃이나 그려야겠다.', '쓴 건 적었어요. 아낀다고 참진 마세요.'],
  bosshero: ['arc', '우두머리한테 마지막 한 발은 맹주가 쏴.', '한 발 남겨 두길 잘했네.', '다른 손이 좀 더 빨랐네.'],
  hp50:     ['cle', '가주들 체력 절반은 남겨요. 약은 아끼지 말고요.', '다들 절반은 남겼어요. 저도 이제 밥 먹어도 돼요?', '먼저 붕대 좀 풀어 봐요. 어디 다쳤어요?'],
  herohp:   ['mon', '맹주님, 끝날 때 체력이 70%는 되어야 합니다.', '얼굴에 핏기가 도네요. 안심했습니다.', '괜찮다는 말은 입 모양만 봐도 압니다. 좀 앉으세요.'],
  ult:      ['fly', '위에서 보고 있을게. 맹주 필살기 한 번만 보여 줘!', '여기까지 보였어. 나 방금 날갯짓도 까먹었다!', '벌써 끝났어? 나 이제 막 올라왔는데.'],
  herotop:  ['pike', '누가 제일 많이 잡나 세어 보지. 맹주, 공동 일등도 쳐준다.', '내가 두 번 세어 봤다. 일등 맞다.', '한 번 더 세어 볼까?'],
  allkill:  ['mar', '악! 가주마다 하나씩 잡고 점호하겠다는 것이다!', '악! 한 사람도 빠짐없이 해냈다는 것이다!', '악! 동료를 돌본 손도 잊지 않는다는 것이다!'],
  nomerc:   ['inf', '가문원들 다 데리고 와라. 난 맨 뒤에 서마.', '마지막 한 사람까지 왔구나. 문 닫는다.', '같이 기다려 줄게.'],
  rest:     ['sha', '오늘 맹주는 하나도 잡지 마. 쉬는 것도 연습이 필요해.', '어때? 동료들한테 맡기니까 살 것 같지?', '손이 먼저 나갔지? 난 가끔 손만 나가.'],
  clean:    ['arc', '맹주, 한 대도 맞지 마. 쏘고 옆으로 한 걸음. 알지?', '한 대도 안 맞았네. 내 옆에서 활 배울래?', '아팠지? 다음엔 내가 먼저 알려 줄게.']
};
DS.msnCoach = function (sv, sc, key) {
  var air = DS.msnAir(sv, sc), k = call[key][0];
  if (air) return { air:true, who:DS.MSN_TXT.air.who, head:DS.MSN_TXT.air.head };
  if (sc.id !== 32 && !DS.founderHere(sv, k)) return { who:'선대', head:DS.MSN_TXT.head };
  return { cls:k, who:DS.CAST_NAME[k], head:DS.CAST_NAME[k] + '의 훈수' };
};
function advice(m, f, v) {
  var text = m.coach.cls && call[m.key][f === 't' ? 1 : f === 'ok' ? 2 : 3];
  return text ? text.replace('{n}', m.n).replace('{v}', v) : DS.msnText(m.key, f, { n:m.n, v:v }, m.air);
}
function job(u) { return u && DS.CLASSES[u.cls] && DS.CLASSES[u.cls].name || '가주'; }
function label(m, u) { return u && u.id === m.heroId ? '맹주' : job(u); }
function hpPct(u) { return Math.floor(100 * u.hp / Math.max(1, u.mhp)); }
// 마지막 한 사람과 회복이 필요한 동료. 전투 도중의 체력은 바뀔 수 있으니 실제로 쓰러지기 전에는 실패로 찍지 않는다.
function health(m, sim) {
  var hero = m.key === 'herohp', ids = hero ? [m.heroId] : m.cmds, u, worst;
  if (!hero && m.cmdDead) return null;
  for (var i = 0; i < ids.length; i++) {
    u = sim.byId[ids[i]];
    if (!u || u.dead) return null;
    if (!worst || u.hp * worst.mhp < worst.hp * u.mhp) worst = u;
  }
  return worst;
}
function waiting(m) { return m.cmds.filter(function (id) { return !m.kills[id]; }); }
// 쓰러뜨린 순서와 다시 채운 체력을 싸움 하나 동안만 기억한다. 공격이나 회복을 추측해서 누구의 공으로 돌리지는 않는다.
function reply(m, ok, v) {
  var sim = m.sim, a = m.air, u, n, extra, text = advice(m, ok ? 'ok' : 'no', v);
  if (m.key === 'allkill') {
    if (ok && m.lastIn) {
      n = label(m, sim.byId[m.lastIn]);
      return a ? '마지막은 ' + n + '! 이제 다들 한 번씩 해냈어요.' :
        m.coach.cls ? '악! ' + n + '까지 점호 끝! 전원 한몫씩 했다는 것이다!' : n + '까지 하나씩. 딱 맞게 나눠 잡았네.';
    }
    if (!ok && waiting(m).length === 1) return label(m, sim.byId[waiting(m)[0]]) + (a ? '도 같이 싸웠죠. 숫자엔 그게 안 찍히네요.' : ' 몫만 비었네. 잡은 수가 다는 아니지.');
  }
  if (m.key === 'hp50' || m.key === 'herohp') {
    u = health(m, sim);
    if (ok && m.back) {
      n = label(m, sim.byId[m.back]);
      if (a) return n + ' 체력이 다시 찼어요. 저도 이제 숨 좀 쉴게요.';
      if (m.coach.cls === 'cle') return n + ' 체력이 다시 절반은 됐어요. 아까 붕대 꺼내 둔 거 봤죠?';
      if (m.coach.cls === 'mon') return '다시 70%는 채우셨군요. 그제야 웃으시네요.';
      return n + ' 체력이 돌아왔네. 끝까지 지켜보길 잘했어.';
    }
    if (!ok && u) return label(m, u) + ' ' + hpPct(u) + '%. ' + text;
  }
  if (m.key === 'bosshero' && m.bossBy && (u = sim.byId[m.bossBy]) && u.side === 'ally') {
    n = u.role === 'cmd' ? label(m, u) : u.role === 'merc' ? '가문원' : '';
    if (n) return a ? '마지막 한 방은 ' + n + '! 잘 녹음됐어요.' :
      ok ? '딱 그 한 발이야. 내 활은 안 써도 됐네.' : '마지막 한 방은 ' + n + '. 너보다 빨랐어.';
  }
  if (m.key === 'herotop') {
    n = m.kills[m.heroId] || 0; extra = 0;
    Object.keys(m.kills).forEach(function (k) { if (k !== m.heroId) extra = Math.max(extra, m.kills[k]); });
    if (n && n === extra) return '나란히 ' + n + '명씩 잡았네. ' + (a ? '공동 일등이에요! 박수도 두 배로!' : '공동 일등이다. 손바닥이 두 개라 다행이네.');
    if (!ok && extra > n) return '맹주 ' + n + ', 일등 ' + extra + '. ' + text;
  }
  return text;
}

// 몰래 듣기: 싸움의 사건 하나 (순수)
DS.msnSee = function (m, sim, e) {
  if (!m || !e) return;
  var u = e.id != null ? sim.byId[e.id] : null;
  if (e.t === 'heal' && u && e.v > 0 && !e.drain && (m.key === 'hp50' && m.cmds && m.cmds.indexOf(u.id) >= 0 || m.key === 'herohp' && u.id === m.heroId)) {
    var line = u.mhp * (m.key === 'hp50' ? DS.MSN.hp : DS.MSN.heroHp);
    if (u.hp - e.v < line && u.hp >= line) m.back = u.id;
  }
  if (e.t === 'die' && u && !e.flee) {
    if (u.side === 'ally' && u.role === 'cmd') m.cmdDead++;
    else if (u.side === 'ally' && u.role === 'merc') m.mercDead++;
    else if (u.side === 'enemy') {
      var by = e.by != null ? sim.byId[e.by] : null;
      if (by && by.side === 'ally') {
        if (!m.kills[by.id] && m.cmds && m.cmds.indexOf(by.id) >= 0) m.lastIn = by.id;
        m.kills[by.id] = (m.kills[by.id] || 0) + 1;
      }
      if (u.obj && !u.phase2) m.bossBy = e.by || '-';
    }
  } else if (e.t === 'item' && u && u.side === 'ally' && u.order && u.order.t === 'item') m.items++;      // 손으로 시킨 것만 센다 (숨넘어갈 때 저절로 먹는 약초는 봐준다)
  else if (e.t === 'ult' && e.id === m.heroId) m.ult++;
  else if (e.t === 'hit' && e.id === m.heroId && e.v > 0) m.hit++;
};
// 지금 어떤가 (전투 화면의 작은 글): { t: 글, c: 'on' | 'miss' | 'ok' | 'turn' | 'mend' }
DS.msnNow = function (m, sim) {
  var S = DS.MSN_TXT.st, f = function (t, o) { return String(t).replace(/\{(\w+)\}/g, function (a, k) { return o && o[k] != null ? o[k] : ''; }); };
  if (!m || !sim) return { t: '', c: 'on' };
  var hk = m.kills[m.heroId] || 0, top = 0;
  Object.keys(m.kills).forEach(function (k) { if (k !== m.heroId) top = Math.max(top, m.kills[k]); });
  var on = { t: S.on, c: 'on' }, miss = { t: S.miss, c: 'miss' }, ok = { t: S.ok, c: 'ok' };
  switch (m.key) {
    case 'nofall': return m.cmdDead ? miss : on;
    case 'fast': var left = Math.ceil(m.n - sim.t); return sim.t <= m.n ? { t: f(S.left, { v: left }), c: 'on' } : miss;
    case 'noitem': return m.items ? miss : on;
    case 'bosshero': return m.bossBy ? (m.bossBy === m.heroId ? ok : miss) : { t: S.wait, c: 'on' };
    case 'hp50': case 'herohp':
      var u = health(m, sim); if (!u) return miss;
      var below = u.hp < u.mhp * (m.key === 'hp50' ? DS.MSN.hp : DS.MSN.heroHp);
      return { t: (m.key === 'hp50' ? label(m, u) + ' ' : '') + (below ? '회복 필요' : Math.ceil(100 * u.hp / u.mhp) + '%'), c:below ? 'mend' : 'on', aid:below ? u.id : '' };
    case 'ult': return m.ult ? ok : { t: S.wait, c: 'on' };
    case 'herotop': return { t: f(S.kills, { a: hk, b: top }), c: hk > 0 && hk >= top ? 'ok' : 'on' };
    case 'allkill':
      var leftIds = waiting(m);
      if (!leftIds.length) return ok;
      if (leftIds.some(function (id) { var u = sim.byId[id]; return !u || u.dead; })) return miss;
      if (leftIds.length === 1) return { t:label(m, sim.byId[leftIds[0]]) + ' 차례', c:'turn', aid:leftIds[0] };
      return { t:f(S.each, { a:m.cmds.length - leftIds.length, b:m.cmds.length }), c:'on' };
    case 'nomerc': return m.mercDead ? miss : on;
    case 'rest': return hk ? miss : on;
    case 'clean': return m.hit ? miss : on;
  }
  return on;
};
DS.msnAir = function (sv, sc) { return !(sc && sc.id === 32) && !DS.roomOpen(sv); };      // 「선대」 방이 없거나 비어 있으면 윤슬의 방송이 대신한다
DS.msnText = function (k, f, o, air) { var c = (air && DS.MSN_TXT.air.c[k] && DS.MSN_TXT.air.c[k][f] ? DS.MSN_TXT.air.c : DS.MSN_TXT.c)[k]; return c ? String(c[f] || '').replace(/\{(\w+)\}/g, function (a, x) { return o && o[x] != null ? o[x] : ''; }) : ''; };
// 이번 대에 처음 해냈으면 보상을 넣는다 (순수). 돌려주는 것: 넣은 보상 (이미 받았으면 null)
DS.msnGive = function (s, sc, rw) {
  var st = state(s); if (st.ok[sc.id]) return null;
  st.ok[sc.id] = 1;
  if (rw.tk) s.tickets = (s.tickets || 0) + rw.tk; else if (rw.gold) s.gold = (s.gold || 0) + rw.gold;
  return rw;
};

// ── 화면 (브라우저에서만) ──
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc, T = function () { return DS.MSN_TXT; };
var M = null;      // 지금 싸움의 훈수 { key, scn, n, sim, heroId, cmds, kills, … }
function heroOf(sim) { var h = sim.heroId && sim.byId[sim.heroId]; if (h) return h; return sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd' && u.hero; })[0] || null; }
function ctxOf(sim, sc) {
  var h = heroOf(sim), al = sim.units.filter(function (u) { return u.side === 'ally' && !u.dead; });
  return { boss: !!sc.boss, ult: !!(h && h.ult), cmds: al.filter(function (u) { return u.role === 'cmd'; }).length, mercs: al.filter(function (u) { return u.role === 'merc'; }).length, ranged: !!(h && h.rng && h.rng[1] >= 3) };
}
function start(sim, sc) {
  var sv = G.save, st = state(sv), id = sc.id, h = heroOf(sim);
  st.a[id] = Math.min(9999, (st.a[id] || 0) + 1);
  var ctx = ctxOf(sim, sc), key = DS.msnPick(sv, id, ctx, st.a[id]);
  var coach = DS.msnCoach(sv, sc, key);
  M = { key: key, coach: coach, scn: sc, id: id, n: DS.msnPar(sc), sim: sim, heroId: h ? h.id : sim.heroId, cmds: sim.units.filter(function (u) { return u.side === 'ally' && u.role === 'cmd'; }).map(function (u) { return u.id; }),
        kills: {}, items: 0, ult: 0, hit: 0, cmdDead: 0, mercDead: 0, bossBy: '', rw: DS.msnReward(sv, sc), done: DS.msnDone(sv, id), air: !!coach.air, shown: performance.now() };
  var e0 = sim.emit, m = M;
  sim.emit = function (e) { try { if (M === m) DS.msnSee(m, sim, e); } catch (x) {} return e0.call(this, e); };      // 이 싸움의 사건만 몰래 듣는다 (엔진은 그대로)
  if (DS.msnTrace) DS.msnTrace.push({ id: id, key: key, a: st.a[id] });
  m.popDue = 1;      // 2.6 첫 박자: 말풍선은 시나리오 띠가 뜨고 0.8초 뒤에 들어온다 (띠 · 말풍선 · 싸움이 한꺼번에 쏟아지지 않게)
  (function wait() { if (M !== m || !m.popDue) return; if (!G.beatArm && performance.now() >= (G.beatAt || 0) + 800) { m.popDue = 0; pill(true); return; } setTimeout(wait, 40); })();
}
DS.msnTrace = [];
DS.msnCur = function () { return M; };
DS.msnForce = function (k, n) { if (M) { M.key = k; M.coach = DS.msnCoach(G.save, M.scn, k); M.back = ''; if (n > 0) M.n = n; M.popDue = 0; pill(true); } };      // 시험용: 지금 싸움의 조건을 바꾼다
function el() {
  var e = document.getElementById('msn'); if (e) return e;
  var sg = document.getElementById('s-game'); if (!sg) return null;
  e = document.createElement('div'); e.id = 'msn'; e.hidden = true; e.setAttribute('aria-live', 'polite'); sg.appendChild(e); return e;
}
function pill(pop) {
  var e = el(); if (!e) return;
  if (!M || G.scn !== M.scn) { e.hidden = true; return; }
  var now = DS.msnNow(M, M.sim), n = M.n, txt = DS.msnText(M.key, 's', { n: n }), rw = M.done ? T().rw.done : DS.msnRwText(M.rw);
  // 원래 누르던 초상과 체력 막대에만 표시한다. 다른 싸움의 초상으로 넘어가지 않는다.
  M.cmds.forEach(function (id) {
    var chip = G.chipEls && G.chipEls[id], el = chip && chip.el; if (!el) return;
    var pct = M.key === 'hp50' && !M.cmdDead ? '50%' : M.key === 'herohp' && id === M.heroId ? '70%' : '';
    var mark = now.aid === id ? now.c : '';
    if (el.dataset.msn !== mark) el.dataset.msn = mark;
    if (el.dataset.goal !== pct) el.dataset.goal = pct;
  });
  if (pop) {
    e.className = 'pop';
    e.innerHTML = '<b class="mh">' + esc(M.coach.head) + '</b><span class="mt">' + esc(advice(M, 't')) + '</span><small class="mr">' + esc(rw) + '</small>';
    e.hidden = false; M.popAt = performance.now(); M.sig = '';
    return;
  }
  var sig = txt + '|' + now.t + '|' + now.c; if (sig === M.sig) return; M.sig = sig;
  e.className = 'pill ' + now.c;
  e.innerHTML = '<b class="mh">' + esc(T().hud) + '</b><span class="mt">' + esc(txt) + '</span><i class="ms">' + esc(now.t) + '</i>';
  e.hidden = false;
}
setInterval(function () {
  try {
    var sim = G.sim, sc = G.scn;
    if (sc && sim && !sc.pit && !sc.stand && sim.mode === 'scn' && (!M || M.sim !== sim) && !G.ending) start(sim, sc);      // 2.8: 마지막 물결에는 훈수가 없다
    if (!sc || !M || M.scn !== sc) { var e = document.getElementById('msn'); if (e && !e.hidden) e.hidden = true; if (!sc) M = null; return; }
    if (M.popAt && performance.now() - M.popAt > 4600) { M.popAt = 0; }
    if (!M.popAt && !M.popDue) pill(false);
  } catch (x) { if (DS.DEBUG) throw x; }
}, 250);
// 20화처럼 이기는 순간 곁에 있는 사람이 달라져도 입장 때 말을 건 이가 끝맺는다.
DS.msnLast = null;
// 4.2.0: 판정과 보상은 이긴 그 자리에서 (applyClear · onWin 의 저장보다 앞). 결과 창은 그리기만 한다
//   (예전: 결과 창이 뜰 때 주어서, 그 앞에서 게임을 닫으면 그 판의 훈수 보상이 사라졌다)
function settle(m, sv, s, out) {
  var ok = false; try { ok = DS.msnJudge(m, m.sim); } catch (x) { ok = false; }
  var v = Math.ceil(m.sim.t || 0), line = reply(m, ok, v);
  var got = ok ? DS.msnGive(sv, s, m.rw) : null;
  var loss = DS.battleLoss(G);
  if (loss && m.air) line = ok ? T().air.kept : T().air.sad;
  else if (loss && m.coach.cls === 'mar') line = '악! 돌아오지 못한 전우의 이름도 부르겠다는 것이다.';
  else if (loss && /^(cle|mon|mag)$/.test(m.coach.cls)) line = '저도 여기 있을게요. 지금은 곁에 있는 분 손을 잡아 주세요.';
  else if (loss) line = ok ? '약속은 지켰어. 이제 곁에 있는 사람 손 좀 잡아 줘.' : '오늘 훈수는 여기까지. 너는 어디 다친 데 없니?';
  var res = out.msn = { key: m.key, ok: ok, line: line, who: m.coach.who, got: got, done: ok && !got };
  DS.msnLast = res; M = null; var e = document.getElementById('msn'); if (e) e.hidden = true;
  return res;
}
var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var out = ac0.apply(this, arguments);
  try { var m = M; if (m && out && !out.msn && save && save === G.save && s && !s.pit && m.scn === s && G.scn === s && m.sim === G.sim && G.sim.result === 'win') settle(m, save, s, out); } catch (x) { if (DS.DEBUG) throw x; }
  return out;
};
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var m = M, sv = G.save, res = null;
  if (out && out.msn && out.msn.line != null) res = out.msn;      // 이긴 자리에서 이미 끝냈다
  else if (m && s && !s.pit && m.scn === s && out && !out.msn) { res = settle(m, sv, s, out); if (res.got) U.persist(); }      // 물림: 그 길을 거치지 않은 결과 창
  var r = sr0.apply(this, arguments);
  if (res) {
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], ft = box && box.querySelector('.rfoot');
    if (ft) {
      var tag = res.ok ? T().res.ok + (res.got ? ', ' + (res.got.tk ? '영웅 모집권 1장' : '+' + U.fmtN(res.got.gold) + '골드') : '') : T().res.no;
      ft.insertAdjacentHTML('afterbegin', '<p class="msnres ' + (res.ok ? 'ok' : 'no') + '"><b>' + esc(res.who) + '</b><span>' + esc(res.line) + '</span><em>' + esc(tag) + (res.done ? '<small>' + esc(T().res.done) + '</small>' : '') + '</em></p>');
    }
    if (res.got && res.got.gold) { var gb = document.getElementById('gold'); if (gb) gb.textContent = U.fmtN(sv.gold); }
  }
  return r;
};
})();
