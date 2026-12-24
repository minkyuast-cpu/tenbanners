// 전민 3.3.0 「작전 카드」 (tactic.js): 시나리오에 들어가기 전, 세 장 가운데 한 장을 고른다. 안 골라도 된다.
//   카드는 두 가지다. 「작전」은 얻는 것과 잃는 것이 함께 있다 (선봉: 맹주 공격 +40%, 맹주가 받는 피해 +25%).
//   「내기」는 적을 세게 만들고, 이기면 그 판의 골드를 더 받는다 (성난 적: 적 공격 +25%, 골드 +50%). 지면 아무것도 없다.
//   세 장은 (저장 씨앗 · 시나리오 번호 · 그 판에 들어간 수 · 이번 대의 열쇠)로 정해진다: 창을 다시 열어도 같은 석 장, 한 번 싸우고 오면 바뀐다. 작전 둘 + 내기 하나.
//   규칙: 엔진의 sim.tac (engine.js P.tk) — 편 전체에 걸리는 배율이라 뒤에 오는 물결에도 듣는다. 적 체력만 유닛마다 고친다 (sim.add 를 감싼다).
//   어디서: 시나리오 입장 창 (ui.js DS.openGate 가 DS.tacGate 를 그린다). 갱도 · 마지막 물결 · 주간 도전에는 없다. 시험이 DS.startScenario 를 바로 부르면 카드 없이 싸운다.
//   저장: save.tac = { n: { 시나리오 번호: 들어간 수 }, bw: 내기에서 이긴 수 } (없으면 그때 만든다).
(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};
var C = DS.TAC = {
  vanguard: { n: '선봉', k: 't', up: '맹주의 공격 +40%', dn: '맹주가 받는 피해 +25%', a: { heroAtk: 1.4, heroTake: 1.25 } },
  allout: { n: '배수진', k: 't', up: '모두의 공격 +20%', dn: '이 판에서 가방을 못 쓴다', a: { atk: 1.2 }, noitem: 1 },
  swift: { n: '속전속결', k: 't', up: '모두 20% 더 자주 움직인다', dn: '모두의 방어 -20%', a: { spd: 1.2, def: 0.8 } },
  wall: { n: '철벽', k: 't', up: '모두의 방어 +35%', dn: '모두의 공격 -15%', a: { def: 1.35, atk: 0.85 } },
  focus: { n: '한 호흡', k: 't', up: '기술을 35% 빨리 다시 쓴다', dn: '필살 게이지가 절반 빠르기로 찬다', a: { cd: 0.65, ult: 0.5 } },
  burst: { n: '필살의 날', k: 't', up: '필살 게이지가 2배 빨리 찬다', dn: '기술을 다시 쓰는 시간 +40%', a: { ult: 2, cd: 1.4 } },
  kin: { n: '식구의 힘', k: 't', up: '가문원의 공격 +35%', dn: '가주의 공격 -10%', a: { mercAtk: 1.35, cmdAtk: 0.9 } },
  b_rage: { n: '성난 적', k: 'b', up: '이기면 골드 +50%', dn: '적의 공격 +25%', e: { atk: 1.25 }, gold: 0.5 },
  b_fast: { n: '빠른 적', k: 'b', up: '이기면 골드 +40%', dn: '적이 20% 더 자주 움직인다', e: { spd: 1.2 }, gold: 0.4 },
  b_thick: { n: '질긴 적', k: 'b', up: '이기면 골드 +40%', dn: '적의 체력 +30%', e: { hp: 1.3 }, gold: 0.4 },
  b_bare: { n: '빈 가방', k: 'b', up: '이기면 골드 +35%', dn: '이 판에서 가방을 못 쓴다', noitem: 1, gold: 0.35 },
  b_all: { n: '큰 내기', k: 'b', up: '이기면 골드 2배', dn: '적의 공격 +20%, 체력 +20%', e: { atk: 1.2, hp: 1.2 }, gold: 1 }
};
var TK = DS.TAC_T = Object.keys(C).filter(function (k) { return C[k].k === 't'; }), BK = DS.TAC_B = Object.keys(C).filter(function (k) { return C[k].k === 'b'; });
function hstr(t) { t = String(t); var h = 0x811c9dc5 | 0; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) | 0; } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15; return h >>> 0; }
function seedOf(s) { return (s && s.eg && +s.eg.seed) || (DS.egSeed ? DS.egSeed(s) : 7); }
function st(s) { var t = s.tac; if (!t || typeof t !== 'object') t = s.tac = { n: {}, bw: 0 }; if (!t.n || typeof t.n !== 'object') t.n = {}; t.bw = Math.max(0, Math.round(+t.bw || 0)); return t; }
DS.tacCan = function (sc) { return !!(sc && !sc.pit && !sc.stand && sc.id >= 1); };
// 이 판에 내놓는 석 장: 작전 둘 (서로 다른 것) + 내기 하나
DS.tacOffer = function (s, sc, n) {
  if (!DS.tacCan(sc)) return [];
  if (n == null) n = (s && s.tac && s.tac.n && s.tac.n[sc.id]) || 0;
  var key = [seedOf(s), sc.id, n, DS.cycKey ? DS.cycKey(s) : ''].join(':'), a = hstr(key + ':a') % TK.length, b = hstr(key + ':b') % (TK.length - 1), c = hstr(key + ':c') % BK.length;
  if (b >= a) b++;
  // 4.2.0: 두 번째 길의 뒤틀림이 이미 거는 값을 다시 거는 카드는 내놓지 않는다 (값 없이 덤만 받던 것). 그 자리는 다음 카드로
  var tw = sc.r2 && sc.r2.tw, dup = function (k) { return (tw === 'noitem' && !!C[k].noitem) || (tw === 'noult' && !!(C[k].a && C[k].a.ult)); };
  if (tw === 'noitem' || tw === 'noult') {
    var g = 0; while (g++ < TK.length && dup(TK[a])) { a = (a + 1) % TK.length; if (a === b) a = (a + 1) % TK.length; }
    g = 0; while (g++ < TK.length && dup(TK[b])) { b = (b + 1) % TK.length; if (b === a) b = (b + 1) % TK.length; }
    g = 0; while (g++ < BK.length && dup(BK[c])) c = (c + 1) % BK.length;
  }
  return [TK[a], TK[b], BK[c]];
};
DS.tacBonus = function (sc, key, first) { var c = C[key]; if (!c || !c.gold || !DS.scnGold) return 0; return Math.max(1, Math.round(DS.scnGold(sc) * (first ? 1 : 0.35) * c.gold)); };
// 싸움에 건다 (엔진만 — 화면 없이도 쓴다: 시험 · 재기)
DS.tacApply = function (sim, key) {
  var c = C[key]; if (!sim || !c) return null;
  var T = sim.tac = { a: {}, e: {} }, k;
  for (k in c.a || {}) T.a[k] = c.a[k];
  for (k in c.e || {}) if (k !== 'hp') T.e[k] = c.e[k];
  sim.tacKey = key;
  if (sim.mode === 'scn' && aim[key]) {
    sim.tacAim = { seq:0, shots:0, turns:0, next:0, marks:key === 'kin' || key === 'wall' || key === 'vanguard' };
  } else delete sim.tacAim;
  if (c.noitem) sim.inv = {};      // 가방은 그대로다. 이 싸움에서 못 쓸 뿐
  var hk = c.e && c.e.hp;
  if (hk) {
    var up = function (u) { if (u && u.side === 'enemy' && !u._tacHp) { u._tacHp = 1; u.mhp = Math.round(u.mhp * hk); u.hp = Math.round(u.hp * hk); } };
    sim.units.forEach(up);
    var a0 = sim.add; sim.add = function (s) { var u = a0.call(this, s); up(u); return u; };
  }
  return T;
};

// 일곱 작전은 자동 기본 공격의 표적만 고른다. 닿지 않는 적에게 걸어가거나 행동을 하나 더 주지 않는다.
// 표식은 이 싸움의 적에게만 남긴다. 맹주와 동료가 같은 초에 때려도 마지막 손을 구분한다.
var aim = DS.TAC_AIM = {
  vanguard: ['맹주 호응','맹주가 친 적에게 집중','호응', '#ffcf74'],
  allout: ['강적 우선','공격이나 마공이 가장 높은 적부터','강적 우선', '#ffac91'],
  swift: ['마무리','남은 체력이 가장 적은 적부터','마무리', '#a2edbc'],
  wall: ['엄호','동료를 때린 적부터 받아친다','엄호', '#8ce8ff'],
  focus: ['기술 견제','기술을 준비하는 적, 다음은 치유병','견제', '#c8bcff'],
  burst: ['보스 집중','보스, 다음은 최대 체력이 큰 적','집중', '#ffce8e'],
  kin: ['이어치기','가문원이 친 적, 다음은 다른 동료가 친 적','이어치기', '#9cf1d2']
};
function soldier(u) { return u && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc'); }
DS.tacContact = function (s, v, src) {
  var k = s.tacKey, a = k === 'wall' ? v : src, f = k === 'wall' ? src : v;
  if (!soldier(a) || !f || f.side !== 'enemy' || f.dead || f.hp <= 0 || a.hp <= 0) return;
  if (k === 'vanguard' && a.id !== s.heroId) return;
  // 같은 상대를 내가 방금 쳐도 직전 동료의 신호는 사라지지 않는다.
  var marks = f.tacMarks || (f.tacMarks = Object.create(null));
  marks[a.id] = { at:s.t, n:++s.tacAim.seq };
};
function priority(s, u, f) {
  var k = s.tacKey, best = 0, who;
  switch (k) {
  case 'swift': return { score:1/f.hp };
  case 'burst': return { score:f.role === 'boss' ? Infinity : f.mhp };
  case 'allout': return { score:Math.max(f.atk || 0, f.mag || 0) };
  case 'focus': return { score:f.casting ? 2 : f.skills.indexOf('e_heal') >= 0 ? 1 : 0 };
  }
  for (var id in f.tacMarks) {
    var mark = f.tacMarks[id], a = s.byId[id];
    if (!a || a.dead || s.t-mark.at > 4 || (a === u && k !== 'vanguard')) continue;
    var score = mark.n + (k === 'kin' && a.role === 'merc' ? s.tacAim.seq : 0);
    if (score > best) { best = score; who = a; }
  }
  return { score:best, mate:who };
}
// attack에서 틱을 낼 수 있을 때만 온다. 수동, 도발, 예약, 비켜 쏘기, 동료의 지목과 후발대 수비가 우선이다.
DS.tacTarget = function (s, u, old, foes) {
  if (!soldier(u) || !u.auto || u.order || u.rsv || u.rsvU || u.evadeAim || u.holdT > s.t ||
      (u.hate && u.hateT > s.t) || (s.duet && s.duet.open && s.duet.open.end >= s.t) ||
      (s.rear && s.rear.until > s.t) || foes.length < 2 || foes.indexOf(old) < 0) return old;
  var reach = s.reach(u), best = 0, v = old, mate, n = 0;
  for (var i = 0; i < foes.length; i++) {
    var f = foes[i];
    if (f.dead || f.veil || f.gone || f.hp <= 0 || f.side !== 'enemy' || !f.aggro) continue;
    var d = DS.fpDist(u,f);
    if (d < u.rng[0] || d > reach) continue;
    n++;
    var a = priority(s,u,f);
    if (a.score > best || (a.score === best && f === old)) { v = f; best = a.score; mate = a.mate; }
  }
  if (!best || (n < 2 && v === old)) return old;
  var m = s.tacAim, key = s.tacKey;
  if (key === 'wall') delete v.tacMarks[mate.id];      // 한 번 받은 공격에 여럿이 줄줄이 표적을 버리지 않는다
  m.shots++;
  if (v !== old) m.turns++;
  if (!m.first || (v !== old && !m.first.turn)) {
    m.first = { id:u.id, actor:u.name, foe:v.name, mate:mate && mate !== u ? mate.id : null, turn:v !== old };
  }
  if (m.next <= s.t) {
    m.next = s.t + 6;
    s.emit({ t:'tacShot', key:key, id:u.id, tid:v.id, mate:mate && mate.id, x:v.x, y:v.y });
  }
  return v;
};

// ── 화면 (브라우저에서만) ──
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
var pick = null;      // 입장 창에서 고른 것 { id: 시나리오 번호, key }
var cur = null;       // 지금 싸움에 건 것 { sim, key, scn }
var shown = '';       // 입장 창의 석 장이 한 번 뒤집혀 들어온 판 (다시 그릴 때는 가만히)
DS.tacPicked = function (sc) { return pick && sc && pick.id === sc.id ? pick.key : ''; };
DS.tacCur = function () { return cur && cur.sim === G.sim ? cur.key : ''; };
DS.tacTap = function (sc, key) { if (!DS.tacCan(sc) || DS.tacOffer(G.save, sc).indexOf(key) < 0) return false; pick = pick && pick.id === sc.id && pick.key === key ? null : { id: sc.id, key: key }; return true; };
DS.tacGate = function (s, sc) {
  if (!DS.tacCan(sc)) return '';
  var of = DS.tacOffer(s, sc), sel = DS.tacPicked(sc), sig = sc.id + ':' + ((s.tac && s.tac.n && s.tac.n[sc.id]) || 0), fresh = shown !== sig; shown = sig;
  if (sel && of.indexOf(sel) < 0) { pick = null; sel = ''; }
  var h = '<section class="tacg' + (fresh ? ' in' : '') + '"><h4>작전 카드 <small>하나만 고른다. 안 골라도 된다</small></h4><div class="tacrow">';
  of.forEach(function (k, i) {
    var c = C[k], bet = c.k === 'b', plus = bet ? DS.tacBonus(sc, k, !s.cleared[sc.id]) : 0;
    h += '<button class="tacc ' + (bet ? 'b' : 't') + (sel === k ? ' on' : '') + '" data-tac="' + k + '" style="--i:' + i + '" aria-pressed="' + (sel === k ? 'true' : 'false') + '" aria-label="' + esc((bet ? '내기 ' : '작전 ') + c.n + '. ' + c.up + '. ' + c.dn + (bet ? '' : '. 자동 기본 공격은 ' + aim[k][1])) + '">' +
      '<i class="tkd">' + (bet ? '내기' : '작전 · ' + aim[k][0]) + '</i><b>' + esc(c.n) + '</b><span class="up">' + esc(c.up) + (plus ? '<strong class="gbgold">+' + U.fmtN(plus) + '골드</strong>' : '') + '</span><span class="dn">' + esc(c.dn) + '</span></button>';
  });
  var tip = sel && aim[sel] ? '<span class="aimtip"><strong>자동 기본 공격</strong> ' + esc(aim[sel][1]) + '</span>' : '';
  return h + '</div><p class="tacsel" aria-live="polite">' +
    (sel ? (tip ? tip + '<br>' : '') + esc('「' + C[sel].n + '」' + DS.josa1(C[sel].n,'을를') + ' 들고 들어간다 · 다시 눌러 취소') : '고르지 않으면 평소대로 싸운다') +
    '</p>' + DS.mealGate(s, sc, sel) + '</section>';
};
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function cutin(key) {
  if ((G.quiet && !DS.tacForce) || mode() === 'off') return;
  var host = document.getElementById('s-game'), c = C[key]; if (!host || !c) return;
  var old = document.getElementById('tacin'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'tacin'; el.className = (c.k === 'b' ? 'b' : 't') + (U.calm && U.calm() ? ' calm' : ''); el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="tacbig"><i class="tkd">' + (c.k === 'b' ? '내기' : '작전 · ' + aim[key][0]) + '</i><b>' + esc(c.n) + '</b><span class="up">' + esc(c.up) + '</span><span class="dn">' + esc(c.dn) + '</span></div>';
  host.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.remove(); }, mode() === 'short' ? 1500 : 2300);
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx('ready'); } catch (x) {}
}
var armed = null, markSim = null;
function count(sv, sim) { if (!armed || armed.sim !== sim || !sv) return; var t = st(sv); t.n[armed.id] = Math.min(9999, (t.n[armed.id] || 0) + 1); armed = null; }
function unmark(sc) { var host = document.getElementById('s-game'); if (host && host.classList.contains('tac-noitem')) { host.classList.remove('tac-noitem'); if (!(sc && sc.r2 && sc.r2.tw === 'noitem')) host.classList.remove('r2-noitem'); } markSim = null; }
function arm(sc) {
  var sv = G.save, sim = G.sim; cur = null; armed = null;
  var host = document.getElementById('s-game');
  unmark(sc);      // 4.0.0 고침: 두 번째 길의 「빈 가방」 표시(r2.js 가 건 것)는 건드리지 않는다
  if (!sv || !sim || !DS.tacCan(sc)) { pick = null; return; }
  // 싸움이 끝날 때 가주가 바뀌어도 출발할 때 쪽지를 쓴 이를 기억한다.
  G.stats.supper = DS.mealOrder(sv, sc, DS.tacPicked(sc));
  var pk = pick; pick = null;
  st(sv); armed = { sim: sim, id: sc.id };      // 4.2.0: 석 장은 판이 가려졌을 때(이기거나 졌을 때) 바뀐다. 들어갔다 바로 물러나면 그대로 (예전: 들어가기만 해도 바뀌어 공짜로 다시 뽑았다)
  if (!pk || pk.id !== sc.id || !C[pk.key]) return;
  DS.tacApply(sim, pk.key); cur = { sim: sim, key: pk.key, scn: sc };
  if (C[pk.key].noitem && host) { host.classList.add('r2-noitem', 'tac-noitem'); markSim = sim; }
  var zs = document.getElementById('zSub'); if (zs) zs.textContent = zs.textContent + ' · ' + (C[pk.key].k === 'b' ? '내기 ' : '작전 ') + C[pk.key].n;
  if (DS.renderActs) try { DS.renderActs(); } catch (x) {}
  setTimeout(function () { if (cur && cur.sim === G.sim) cutin(pk.key); }, G.quiet ? 0 : 500);
}
var st0 = DS.startScenario;
if (st0) DS.startScenario = function (sc) { var r = st0.apply(this, arguments); try { arm(sc); } catch (x) { if (DS.DEBUG) throw x; } return r; };
setInterval(function () {      // 싸움이 끝나 다른 곳으로 가면 「가방 못 씀」 표시를 걷는다 · 진 판은 여기서 센다 (이긴 판은 applyClear 에서)
  try {
    if (armed && armed.sim && armed.sim.result === 'lose') { count(G.save, armed.sim); if (U.persist) U.persist(); }
    if (armed && armed.sim !== G.sim) armed = null;
    if (cur && cur.sim !== G.sim) cur = null;
    var host = document.getElementById('s-game'); if (host && host.classList.contains('tac-noitem') && markSim !== G.sim) unmark(G.scn);      // 4.2.0 고침: 이긴 뒤에도 걷는다 (예전: 이기면 표시가 들판 · 갱도까지 남았다)
  } catch (x) {}
}, 500);
// 4.2.0: 내기의 골드는 이긴 그 자리에서 받는다 (결과 창을 보기 전에 창을 닫아도 남는다). 결과 창은 한 줄만 그린다
var ac0 = DS.applyClear;
function report(m) {
  var a = m.sim.tacAim, f = a && a.first;
  // 사람 둘은 대표 장면이다. 부대 합계는 처치가 아니라 평소와 다른 적을 겨눈 횟수다.
  return f ? f.actor + ' → ' + f.foe + (a.turns ? ' · 부대 표적 변경 ' + a.turns + '회' : '') : '';
}
if (ac0) DS.applyClear = function (save, s) {
  var out = ac0.apply(this, arguments);
  try {
    if (save && save === G.save && G.sim && armed && armed.sim === G.sim && s && armed.id === s.id) count(save, G.sim);
    var m = cur;
    if (m && out && s && m.scn === s && m.sim === G.sim && save === G.save && C[m.key] && !out.tac) {
      var c = C[m.key], g = DS.tacBonus(s, m.key, !!out.first);
      if (g) { save.gold = (save.gold || 0) + g; st(save).bw++; }
      out.tac = { key: m.key, gold: g, bet: c.k === 'b', note:report(m) }; DS.tacLast = out.tac;
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return out;
};
// 결과 창: 내기에서 이겼으면 골드를 얹고 한 줄
DS.tacLast = null;
var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var m = cur, sv = G.save, res = null;
  if (out && out.tac && C[out.tac.key]) res = out.tac;      // 이긴 자리에서 이미 받았다 (위 applyClear)
  else if (m && s && m.scn === s && out && C[m.key]) {
    var c = C[m.key], g = DS.tacBonus(s, m.key, !!out.first);
    if (g) { sv.gold = (sv.gold || 0) + g; st(sv).bw++; }
    res = out.tac = { key: m.key, gold: g, bet: c.k === 'b', note:report(m) }; DS.tacLast = res;
    if (g && U.persist) U.persist();
  }
  if (m && s && m.scn === s) { cur = null; try { unmark(s); } catch (x) {} }
  var r = sr0.apply(this, arguments);
  if (res) {
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], ft = box && box.querySelector('.rfoot'), c2 = C[res.key];
    if (ft) ft.insertAdjacentHTML('afterbegin', '<p class="msnres tacres ok"><b>' + esc((res.bet ? '내기 ' : '작전 ') + '「' + c2.n + '」') + '</b><span>' + esc(res.bet ? '내기에서 이겼다' : res.note || c2.up + ', ' + c2.dn) + '</span>' + (res.gold ? '<em>+' + U.fmtN(res.gold) + '골드</em>' : '') + '</p>');
    if (res.gold) { var gb = document.getElementById('gold'); if (gb) gb.textContent = U.fmtN(sv.gold); }
  }
  return r;
};
})();
