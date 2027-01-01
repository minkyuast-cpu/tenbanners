



var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.NIGHT = { am: 1.15, gold: 1.3, drop: 1.3, day: 180, from: 0.315 };      // from: 해의 높이(daylight.js 의 height)가 이보다 높으면 한밤. 180초 가운데 72초쯤
DS.isNight = function (save) {
  var t = save && +save.time, N = DS.NIGHT;
  if (!(t >= 0) || !isFinite(t)) return false;
  return Math.sin((t % N.day) * Math.PI / (N.day / 2)) > N.from;
};



DS.MOON = { first: 3, every: 5, am: 1.3, gold: 2, drop: 2, steps: [8, 16, 26], gold0: [200, 40], pay: [1, 2.5, 0],


  wolf: { at: 12, L: 2, hp: [[1, 2], [21, 7], [34, 12], [45, 10], [59, 22], [77, 36], [110, 34]], atk: [[1, 2.1], [21, 2.6], [60, 3.2], [80, 5], [110, 5]], exp: 4, gold: 8, grade: 4 } };
DS.nightNo = function (save) { var t = save && +save.time; return t >= 0 && isFinite(t) ? Math.floor(t / DS.NIGHT.day) : -1; };
DS.isBlood = function (save) {
  var M = DS.MOON, n = DS.nightNo(save);
  return n >= M.first && (n - M.first) % M.every === 0 && DS.isNight(save);
};
DS.moonFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  var m = s.moon; if (m == null) return s;
  if (typeof m !== 'object' || Array.isArray(m)) { delete s.moon; return s; }
  var i = function (v, hi) { v = Math.round(+v || 0); return v >= 0 && v <= hi ? v : 0; };
  s.moon = { n: i(m.n, 1e7), k: i(m.k, 9999), r: i(m.r, 7), best: i(m.best, 9999), tk: m.tk ? 1 : 0, w: i(m.w, 2), wolves: i(m.wolves, 9999) };      // w: 이번 달의 늑대 (1 나타났다 · 2 잡았다) · wolves: 지금까지 잡은 늑대
  return s;
};
DS.moonGold = function (save, step) { var M = DS.MOON; return Math.round((M.gold0[0] + M.gold0[1] * Math.max(1, DS.partyL(save))) * (M.pay[step] || 0)); };

DS.moonKill = function (save, rnd) {
  if (!DS.isBlood(save)) return null;
  DS.moonFix(save);
  var M = DS.MOON, n = DS.nightNo(save), m = save.moon;
  if (!m || m.n !== n) m = save.moon = { n: n, k: 0, r: 0, best: m ? m.best : 0, tk: m ? m.tk : 0, w: 0, wolves: m ? m.wolves : 0 };
  m.k++; if (m.k > m.best) m.best = m.k;
  var out = { k: m.k, step: -1, gold: 0, prot: 0, tk: 0, wolf: !m.w && m.k >= M.wolf.at };      // wolf: 늑대를 부를 때다 (화면이 불러내고 m.w 를 적는다)
  for (var i = 0; i < M.steps.length; i++) if (m.k >= M.steps[i] && !(m.r & (1 << i))) {
    m.r |= 1 << i; out.step = i;
    var g = DS.moonGold(save, i); if (g) { save.gold = (+save.gold || 0) + g; out.gold += g; }
    if (i === M.steps.length - 1) {
      if (DS.giveItem && (!m.tk || (rnd || Math.random)() < DS.protFieldChance)) out.prot += DS.giveItem(save, 'prot', 1) || 0;
      if (!m.tk) { m.tk = 1; save.tickets = (+save.tickets || 0) + 1; out.tk = 1; }
    }
  }
  return out;
};
function curve(a, x) {
  if (typeof a === 'number') return a;
  if (x <= a[0][0]) return a[0][1];
  for (var i = 1; i < a.length; i++) if (x <= a[i][0]) return a[i - 1][1] + (a[i][1] - a[i - 1][1]) * (x - a[i - 1][0]) / (a[i][0] - a[i - 1][0]);
  return a[a.length - 1][1];
}

DS.moonWolfSpec = function (save, zone, x, y) {
  var W = DS.MOON.wolf, pl = Math.max(1, DS.partyL(save)), L = pl + W.L, F = DS.FIELD_EN || {};

  var X = F.zx && F.zx[zone], o = { boss: 'shewolf', x: x, y: y, grp: 'mw', zone: zone, diff: F.diff || 1, hm: (F.hm || 1) * (X ? Math.pow(X.hm, 0.25) : 1), am: F.am || 1 };
  var u = DS.enemySpec('wolf', L, o);
  if (!u) return null;
  var hk = curve(W.hp, pl), ak = curve(W.atk, pl);
  u.name = '달 먹는 늑대'; u.title = '달못의 달을 노리는 그늘'; u.moonWolf = 1; u.night = 1;
  u.hp = u.mhp = Math.round(u.mhp * hk); u.atk = Math.round(u.atk * ak); if (u.mag) u.mag = Math.round(u.mag * ak);
  u.exp = Math.round((u.exp || 0) * W.exp); u.gold = Math.round((u.gold || 0) * W.gold);
  return u;
};

DS.moonWolfKill = function (save, e, rnd) {
  DS.moonFix(save);
  var m = save.moon || (save.moon = { n: DS.nightNo(save), k: 0, r: 0, best: 0, tk: 0, w: 0, wolves: 0 });
  m.w = 2; m.wolves = (m.wolves || 0) + 1;
  var drops = [];
  if (DS.bountyReward) drops = DS.bountyReward(save, { id: 'mw' + m.n, title: '달 먹는 늑대', L: e.L, z: e.zone || save.zone, r: { grade: DS.MOON.wolf.grade } }, rnd).filter(function (d) { return d && d.kind !== 'bounty'; });
  return { drops: drops, n: m.wolves };
};


DS.MOON_TRY = { runs: 5, sec: 90, dt: 0.1 };
DS.moonTry = function (save, zone, live, seed) {
  var s = JSON.parse(JSON.stringify(save)), party = JSON.parse(JSON.stringify(DS.partySpecs(s))).slice(0, 18), T = DS.MOON_TRY, had = {}, n0 = 0, hp0 = 0;
  (live || []).forEach(function (u) { if (u.side === 'ally' && !u.summoned) had[u.role === 'cmd' ? 'c' + u.ch : 'm' + u.mid] = u; });
  var sim = new DS.Sim({ map: DS.ARENA.map, mode: 'scn', objective: 'all', inv: {}, seed: (seed >>> 0) + 101 });
  sim.hunt = true;
  party.forEach(function (u, j) {
    var h = live ? had[u.role === 'cmd' ? 'c' + u.ch : 'm' + u.mid] : null;
    if (h && h.dead) return;
    u.hp = Math.max(1, Math.round(u.mhp * (h ? Math.max(0, Math.min(1, h.hp / h.mhp)) : 1))); u.mp = h ? Math.min(u.mmp, h.mp) : u.mmp; u.auto = true;
    u.x = j < 9 ? 2 : 1; u.y = 6 + (j % 2 ? -1 : 1) * Math.ceil((j % 9) / 2);
    if (sim.add(u)) { n0++; hp0 += u.hp; } if (u.hero) sim.heroId = u.id;
  });
  var c0 = sim.cmds()[0], w = c0 && DS.moonWolfSpec(s, zone, 8, 6); if (!w) return null;
  sim.leader = c0.id; sim.add(w).aggro = true; sim.combat = true;
  while (!sim.result && sim.t < T.sec) { sim.update(T.dt); if (sim.drain) sim.drain(); }
  var al = sim.units.filter(function (u) { return u.side === 'ally' && !u.summoned && (u.role === 'cmd' || u.role === 'merc'); });
  return { win: sim.result === 'win' ? 1 : 0, dead: al.filter(function (u) { return u.dead; }).length, n: n0, hp0: hp0, sec: sim.t };
};

DS.moonRate = function (rs) {
  rs = (rs || []).filter(Boolean); if (!rs.length) return null;
  var n = rs.length, w = 0, d = 0; rs.forEach(function (r) { w += r.win; d += r.win ? r.dead : 0; });
  var avg = w ? d / w : 0, k = w === n ? (d === 0 ? 1 : avg < 1 ? 2 : 3) : w >= n * 0.5 ? 4 : 5;
  return { k: k, name: ['', '쉬움', '할 만함', '힘듦', '위험', '매우 위험'][k], win: w, n: n, dead: w ? Math.max(0, Math.round(avg)) : 0 };
};
var spec0 = DS.fieldSpec;
if (spec0) DS.fieldSpec = function (type, L, o) {
  var N = DS.NIGHT, M = DS.MOON, night = o && o.save && !o.boss && !/^(nm|fb)/.test(String(o.grp)) && DS.isNight(o.save), blood = night && DS.isBlood(o.save);
  if (night) o.am = (o.am || 1) * (blood ? M.am : N.am);
  var u = spec0.call(this, type, L, o);
  if (night && u) { u.night = 1; if (blood) u.blood = 1; if (u.gold > 0) u.gold = Math.max(1, Math.round(u.gold * (blood ? M.gold : N.gold))); }
  return u;
};

var roll0 = DS.rollDrop;
if (roll0) DS.rollDrop = function (save, e, rnd) {
  var hit = null;
  if (e && e.night && !e.boss) {
    var c = {}; for (var k in e) c[k] = e[k]; c.dk = (e.dk > 0 ? e.dk : 1) * (e.blood ? DS.MOON.drop : DS.NIGHT.drop);
    if (e.blood && save && !e.sum) hit = DS.moonKill(save, rnd);
    e = c;
  }
  var out = roll0.call(this, save, e, rnd);
  if (e && e.wolf && save) { var w = DS.moonWolfKill(save, e, rnd || Math.random); out = (out || []).concat(w.drops); if (DS.moonWolfShow) DS.moonWolfShow(w); }
  if (hit && DS.moonShow) DS.moonShow(hit);
  return out;
};

if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui;
DS.nightHello = function (z) {
  var G = DS.G, s = G && G.save;
  if (!s || !z || z.town || !DS.isNight(s) || DS.isBlood(s) || (s.seen && s.seen.night)) return;
  (s.seen = s.seen || {}).night = 1;
  setTimeout(function () { if (DS.G.zone === z && !DS.G.scn) U.toast('밤이다. 밤에 나온 무리는 더 아프지만 골드와 장비를 더 준다', 4200); }, 1600);
};

function stain(sim) {
  var N = DS.NIGHT, M = DS.MOON, n = 0;
  sim.units.forEach(function (u) {
    if (u.side !== 'enemy' || u.dead || u.blood || u.grp == null || u.role === 'boss' || u.boss || u.summoned || u.elite != null || u.eliteCrew != null || u.nmk || u.gp || /^(nm|fb)/.test(String(u.grp))) return;
    var k = M.am / (u.night ? N.am : 1), gk = M.gold / (u.night ? N.gold : 1);
    u.atk = Math.round(u.atk * k); if (u.mag) u.mag = Math.round(u.mag * k);
    if (u.gold > 0) u.gold = Math.max(1, Math.round(u.gold * gk));
    u.night = 1; u.blood = 1; n++;
  });
  return n;
}
DS.moonStain = stain;
var state = 0, lastNo = -1, chip = null, chipSig = '';
function band(kind, eye, title, sub, ms) { if (DS.nemBan) DS.nemBan(kind, eye, title, sub, ms); else U.toast(title + '. ' + sub, ms); }
function left(save) {      // 붉은 달이 질 때까지 남은 초
  var N = DS.NIGHT, t = save.time % N.day, end = (Math.PI - Math.asin(N.from)) * (N.day / 2) / Math.PI;
  return Math.max(0, Math.ceil(end - t));
}
function chipDraw(save, on) {
  var host = document.getElementById('s-game'); if (!host) return;
  if (!chip) { chip = document.createElement('div'); chip.id = 'moonchip'; chip.hidden = true; chip.setAttribute('aria-live', 'off'); host.appendChild(chip); }
  if (!on) { if (!chip.hidden) { chip.hidden = true; chipSig = ''; } return; }
  var M = DS.MOON, m = save.moon && save.moon.n === DS.nightNo(save) ? save.moon : { k: 0, r: 0 }, next = -1, i, sec = left(save);
  for (i = 0; i < M.steps.length; i++) if (!(m.r & (1 << i))) { next = i; break; }
  var sig = m.k + '/' + next + '/' + sec;
  if (sig === chipSig && !chip.hidden) return;
  chipSig = sig; chip.hidden = false; chip.classList.toggle('town', !!(DS.G.zone && DS.G.zone.town));      // 마을에는 작은 지도가 없다
  chip.innerHTML = '<i aria-hidden="true"></i><b>붉은 달</b><span>사냥 ' + m.k + (next >= 0 ? ' / ' + M.steps[next] : '') + '</span><em>' + Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2) + '</em>';
}

DS.moonShow = function (hit) {
  var G = DS.G; if (!G || !G.save) return;
  chipSig = '';
  if (hit.wolf && G.sim && G.sim.mode === 'zone' && !G.scn) wolfDue = G.sim;      // 다음 그림 때 불러낸다 (처치를 세는 도중에 싸움터를 건드리지 않는다)
  if (hit.step < 0) return;
  var bits = []; if (hit.gold) bits.push('골드 +' + U.fmtN(hit.gold)); if (hit.prot) bits.push('강화 보호 부적 +' + hit.prot); if (hit.tk) bits.push('모집권 +1');
  var last = hit.step === DS.MOON.steps.length - 1;
  band('amb', '붉은 달', last ? '붉은 달의 사냥꾼' : '사냥 ' + hit.k + '마리', bits.join(' · ') || '사냥 ' + hit.k + '마리 달성', 3000);
  U.A(last ? 'star' : 'rare');
  if (U.persist) U.persist();
};
var wolfDue = null;

function wolfAsk(sim) {
  var G = DS.G, s = G.save, done = false, rs = [], T = DS.MOON_TRY, zone = G.zone.id, W = DS.moonWolfSpec(s, zone, 0, 0);
  if (!W) return;
  var pic = ''; try { pic = U.sprTag(W.sprite, W.pal || '', 5); } catch (x) { pic = ''; }
  var o = U.overlay('<div class="result moonask" role="dialog" aria-labelledby="moonaskH"><small class="ma-eye">붉은 달</small><i class="ma-pic" aria-hidden="true">' + pic + '</i><h2 id="moonaskH">달 먹는 늑대</h2>' +
    '<p class="ma-lv">' + DS.tierOfL(W.L) + '단 Lv' + DS.lvOfL(W.L) + '</p><div class="ma-rate" aria-live="polite"><b>난이도를 재고 있어요…</b><span class="ma-bar">' + '<i></i><i></i><i></i><i></i><i></i>' + '</span><small></small></div>' +
    '<p class="ma-gain">이기면 유니크 장비를 떨어뜨려요.</p><div class="ma-btns"><button type="button" class="btn" data-ma="run">퇴각한다</button><button type="button" class="btn gold" data-ma="fight">싸운다</button></div></div>', 'modal center moonaskov');
  try { U.hydrate(o); } catch (x) {}
  U.A('bossIn');
  function rate() {
    var r = DS.moonRate(rs), box = o.querySelector('.ma-rate'); if (!r || !box) return;
    box.dataset.k = r.k; box.querySelector('b').textContent = r.name;
    box.querySelector('small').textContent = '지금 부대로 미리 ' + r.n + '번 싸워 보니 ' + (r.win === r.n ? '모두 이겼어요' : r.win ? r.win + '번 이겼어요' : '한 번도 못 이겼어요') + (r.win ? r.dead ? '. 이겨도 ' + r.dead + '명쯤 쓰러져요.' : '. 쓰러진 사람은 거의 없어요.' : '.');
  }
  (function next(i) {
    if (done || !o.isConnected) return;
    if (i >= T.runs) { rate(); return; }
    setTimeout(function () { if (done || !o.isConnected) return; try { rs.push(DS.moonTry(s, zone, sim.units, i * 7919 + (s.moon ? s.moon.n : 0))); } catch (x) { if (DS.DEBUG) throw x; } next(i + 1); }, i ? 16 : 260);
  })(0);
  function pick(fight) {
    if (done) return; done = true; o.close();
    if (G.sim !== sim || !s.moon || s.moon.w) return;
    if (fight) { wolfCome(sim); return; }
    s.moon.w = 1; U.A('close');
    band('here', '붉은 달', '늑대를 피해 물러났다', '다음 붉은 달에 다시 나타난다', 3000);
    if (U.persist) U.persist();
  }
  o.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('[data-ma]') : null; if (!b || performance.now() - o.born < 350) return; U.A('ok'); pick(b.dataset.ma === 'fight'); });      // 싸움터를 누르던 손가락이 단추에 떨어지지 않게
  o.onclose = function () { if (!done) pick(false); };
}
function wolfCome(sim) {
  var G = DS.G, s = G.save, me = sim.byId[G.sel] || sim.cmds()[0]; if (!me || !s.moon || s.moon.w) return;
  var spots = [[5, 0], [-5, 0], [0, 5], [0, -5], [4, 3], [-4, 3], [4, -3], [-4, -3]], at = null, i;
  for (i = 0; i < spots.length && !at; i++) { var x = me.x + spots[i][0], y = me.y + spots[i][1]; if (sim.inb(x, y)) at = sim.freeNear(x, y, 'foot', 2); }
  if (!at) at = sim.freeNear(me.x, me.y, 'foot', 6);
  if (!at) return;
  var u = sim.add(DS.moonWolfSpec(s, G.zone.id, at.x, at.y)); if (!u) return;
  s.moon.w = 1; u.aggro = true; u.calmT = 0; u.hx = at.x; u.hy = at.y;
  if (sim.rouse) sim.rouse(u);
  if (DS.showBoss) DS.showBoss(u);
  band('born', '붉은 달', '달 먹는 늑대가 나타났다', '쓰러뜨리면 유니크 장비를 떨어뜨린다', 3600); U.A('bossIn');
  if (U.persist) U.persist();
}
DS.moonWolfShow = function (w) {
  var gear = w.drops.filter(function (d) { return d && d.name; })[0];
  band('amb', '붉은 달', '달 먹는 늑대를 잡았다', (gear ? gear.name + ' · ' : '') + '늑대 ' + w.n + '마리째', 3600); U.A('star');
  if (U.persist) U.persist();
};
function tick(v) {
  var G = DS.G, s = G && G.save; if (!s || !G.sim || G.ending) return;
  var on = DS.isBlood(s), no = DS.nightNo(s), field = G.sim.mode === 'zone' && !G.scn && G.zone && !G.zone.town;
  if (on && (state !== 1 || lastNo !== no)) {
    state = 1; lastNo = no;
    if (!G.scn) { band('amb', '붉은 달', '붉은 달이 떴다', field ? '어스름이 달을 한입 물었다. 잡은 만큼 상을 받는다' : '어스름이 달을 물어 무리가 사나워진다. 나가면 사냥이 시작된다', 3800); U.A('bossIn'); }
  } else if (!on && state === 1) {
    state = 0;
    var m = s.moon && s.moon.n === lastNo ? s.moon : null;
    if (!G.scn) band('here', '붉은 달', '붉은 달이 졌다', m && m.k ? '사냥 ' + m.k + '마리' + (m.best > m.k ? ' · 최고 ' + m.best : ' · 새 기록') : '이번에는 사냥하지 않았다', 3200);
  }
  if (wolfDue) { var ws = wolfDue; wolfDue = null; if (ws === G.sim && field) { if (G.quiet && !DS.moonAskForce) wolfCome(ws); else if (G.hold > 0) wolfDue = ws; else wolfAsk(ws); } }
  if (on && field && v._moonSim !== G.sim) { v._moonSim = G.sim; stain(G.sim); }      // 들판이 바뀔 때마다 한 번
  else if (on && field && (v._moonT || 0) + 2 < v.time) { v._moonT = v.time; stain(G.sim); }      // 뒤늦게 나온 무리 (2초마다)
  if (!on) v._moonSim = null;
  chipDraw(s, on && !G.scn);
}
var V = DS.View && DS.View.prototype, amb0 = V && V.drawAmbient;
if (V) V.drawAmbient = function (g, dt) {
  var r = amb0.apply(this, arguments), G = DS.G;
  if (!G || this !== G.view) return r;
  try { tick(this); } catch (x) { if (DS.DEBUG) throw x; }

  if (state === 1 && !G.scn && this.sim && (this.sim.mode === 'zone' || this.sim.mode === 'town') && this.cam) {
    g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.17; g.fillStyle = '#d3122e';
    g.fillRect(this.cam.x, this.cam.y, this.W / this.k, this.H / this.k); g.restore();
  }
  return r;
};
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
var C = DS.SLIP = { show: 3200, gap: 260, queue: 3, keep: 12, recent: 60000 };
function know() { return DS.PLAY.dex.know; }
function fresh(s) { return s && Array.isArray(s.dxn) ? s.dxn : []; }
DS.dexSlipFix = function (s) {
  if (!s || s.dxn == null) return;
  if (!Array.isArray(s.dxn)) { delete s.dxn; return; }
  var seen = {};
  s.dxn = s.dxn.filter(function (k) { if (typeof k !== 'string' || seen[k] || !own(DS.ENEMIES, k)) return false; seen[k] = 1; return true; }).slice(-C.keep);
  if (!s.dxn.length) delete s.dxn;
};
DS.dexFresh = function (s) { return fresh(s).slice(); };
function mark(s, type) {
  var l = fresh(s).filter(function (k) { return k !== type; }); l.push(type);
  s.dxn = l.slice(-C.keep);
}

DS.dexSlipInfo = function (save, type, why, gold) {
  var E = DS.ENEMIES[type]; if (!E) return null;
  var n = +((save && save.dex) || {})[type] || 0, K = know(), W = DS.foeLook ? DS.foeLook(type) : { n: E.name, s: E.sprite }, o = { type: type, why: why, n: n, sprite: W.s, name: n > 0 ? W.n : '???', pct: Math.min(100, Math.round(n / K * 100)) };
  var weak = n >= K ? DS.dexWeak(type).split('. ').slice(0, 2).join('. ') : '';
  if (why === 'first') { o.tag = '새 기록'; o.line = '골드 +' + (+gold || 0).toLocaleString() + ' · 약점까지 ' + n + ' / ' + K; }
  else if (why === 'weak') { o.tag = '약점 확인'; o.line = weak; }
  else if (!n) { o.tag = '처음 보는 몬스터'; o.line = '잡으면 이름이 남고 골드를 받는다'; }
  else if (weak) { o.tag = '잡은 수 ' + n.toLocaleString(); o.line = weak; }
  else { o.tag = '잡은 수 ' + n.toLocaleString(); o.line = '약점까지 ' + n + ' / ' + K; }
  o.bar = !weak;
  return o;
};

var pend = [], hit0 = DS.dexHit;
DS.dexHit = function (save, e) {
  var out = hit0.apply(this, arguments);
  if (out && (out.n === 1 || out.n === know())) {
    mark(save, out.type);
    pend.push({ type: out.type, why: out.n === 1 ? 'first' : 'weak', gold: out.gold, save: save });
    if (pend.length > 8) pend.shift();
  }
  return out;
};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, esc = U.esc, box = null, queue = [], cur = null, timer = 0;
var recent = null;      // 방금 띄운 쪽지: 곧바로 도감소를 열면 그 칸을 펼친다
var seenSim = {}, seenOnce = {};      // 종류마다: 마지막으로 쪽지를 띄운 들판 · 약점을 아는 종류는 한 번만
function el() {
  if (box && box.isConnected) return box;
  var host = document.getElementById('s-game'); if (!host) return null;

  box = document.createElement('div'); box.id = 'dexslip'; box.hidden = true; box.setAttribute('role', 'status');
  host.appendChild(box);
  return box;
}
function hide() { clearTimeout(timer); timer = 0; cur = null; if (box) { box.hidden = true; box.className = ''; } }
function next() {
  clearTimeout(timer); timer = 0; cur = null;
  var G = DS.G, b = el();
  while (queue.length && !cur) {
    var q = queue.shift(), o = G && G.save ? DS.dexSlipInfo(G.save, q.type, q.why, q.gold) : null;
    if (o) cur = o;
  }
  if (!cur || !b) { if (b) { b.hidden = true; b.className = ''; } cur = null; return; }
  var o2 = cur;
  b.dataset.type = o2.type; b.className = 'ds-' + o2.why + (o2.n ? '' : ' ds-new');
  recent = { type: o2.type, at: Date.now() };
  b.innerHTML = '<span class="dsi" aria-hidden="true">' + (o2.sprite && DS.SPR && DS.SPR[o2.sprite] ? U.sprTag(esc(o2.sprite), '', 2) : '<b>?</b>') + '</span>' +
    '<span class="dst"><em>' + esc(o2.tag) + '</em><b>' + esc(o2.name) + '</b><small>' + esc(o2.line) + '</small>' + (o2.bar ? '<u><i style="width:' + o2.pct + '%"></i></u>' : '') + '</span>';
  if (U.hydrate) U.hydrate(b);
  b.hidden = false;
  void b.offsetWidth; b.classList.add('in');
  if (o2.why === 'first') U.A('rare'); else if (o2.why === 'weak') U.A('star');
  timer = setTimeout(function () { if (box) box.classList.remove('in'); timer = setTimeout(next, C.gap); }, C.show + (o2.why === 'meet' ? 0 : 600));
}
function push(q) {

  queue = queue.filter(function (x) { return x.type !== q.type; });
  if (q.why === 'meet') { if (cur && cur.type === q.type) return; queue.push(q); }
  else { var i = 0; while (i < queue.length && queue[i].why !== 'meet') i++; queue.splice(i, 0, q); }
  while (queue.length > C.queue) { var j = queue.length - 1; while (j > 0 && queue[j].why !== 'meet') j--; queue.splice(j, 1); }
  if (!cur || (cur.type === q.type && q.why !== 'meet')) next();
}
DS.dexSlipPush = function (type, why, gold) { push({ type: type, why: why || 'meet', gold: gold }); };
DS.dexSlipNow = function () { return cur ? { type: cur.type, why: cur.why, tag: cur.tag, name: cur.name, line: cur.line, left: queue.length } : null; };
function meet(sim, u) {
  if (!u || u.dead || u.side !== 'enemy' || u.role === 'boss' || u.boss || u.sum || u.fb || u.nmk || u.moonWolf || !own(DS.ENEMIES, u.type)) return;
  var s = DS.G.save, n = +((s.dex || {})[u.type]) || 0;
  if (n >= know()) { if (seenOnce[u.type]) return; seenOnce[u.type] = 1; }
  else if (seenSim[u.type] === sim) return;
  seenSim[u.type] = sim;
  push({ type: u.type, why: 'meet' });
}
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  try {
    var G = DS.G, sim = G && G.sim;
    if (G && G.save && sim) {

      while (pend.length) {
        var p = pend.shift(); if (p.save !== G.save) continue;
        var nm = DS.foeLook ? DS.foeLook(p.type).n : DS.ENEMIES[p.type].name, head = p.why === 'first' ? '처음 잡았다: ' + nm + '.' : '몬스터 도감: ' + nm + '의 약점을 알아냈다';
        for (var i = 0; i < DS.playQ.length; i++) if (DS.playQ[i].indexOf(head) === 0) { DS.playQ.splice(i, 1); break; }
        push(p);
      }
      if (sim.mode === 'zone' && !G.scn && !G.ending && evs) for (var k = 0; k < evs.length; k++) if (evs[k].t === 'aggro') meet(sim, sim.byId[evs[k].id]);
      if (cur && (G.scn || G.ending)) { queue.length = 0; hide(); }
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return ff0 ? ff0.apply(this, arguments) : undefined;
};

DS.dexSlipOpened = function (o, pick) {
  var G = DS.G, s = G && G.save; if (!s || !o) return;
  var l = fresh(s).filter(function (k) { return own(DS.ENEMIES, k); });
  l.forEach(function (k) {
    var b = o.querySelector('[data-mdx="' + k + '"]'); if (!b) return;
    b.classList.add('dxnew'); b.insertAdjacentHTML('beforeend', '<em class="dxnewt">새로</em>');
  });
  var go = pick && own(DS.ENEMIES, pick) ? pick : l[l.length - 1];
  if (!go && recent && Date.now() - recent.at < C.recent && +((s.dex || {})[recent.type]) > 0) go = recent.type;
  recent = null;
  if (go) setTimeout(function () { if (o.isConnected && o.dxShow) o.dxShow(go); }, 0);
  if (l.length || s.dxn) { delete s.dxn; if (U.persist) U.persist(); }
};
})();



(function () {
'use strict';
var DS = globalThis.DS;

function kind(S) {
  if (!S || !S.ult) return '';

  var cls = S.wi ? DS.WI[S.wi] && DS.WI[S.wi].cls : S.cls || S.up;
  if (cls !== 'arc') return '';
  if (S.tg === 'enemy' || S.tg === 'dir') return S.tg;
  return S.tg === 'tile' && /^r[123]$/.test(S.area) ? 'tile' : '';
}

var words = {
  jumong: '“뒤에 선 녀석이 웃는군. 제 차례는 한참 남은 줄 아나 봐.”',
  nol: '“가운데는 비었다고? 응. 거기 불을 놓으면 다들 잘 보일 거야.”',
  jangyeongsil: '“빈 땅을 맞혔다고요? 잠시만 기다리십시오. 아직 세 발 남았습니다.”',
  choemuseon: '“표적에 동그라미를 좀 크게 그렸소. 화약이 아까워서.”',
  yangmanchun: '“저기, 깃발 뒤에서 손짓하는 놈. 저 손이 멎으면 다들 멈출 게다.”'
};
DS.bowTip = function (S) {
  var k = kind(S);
  if (!k) return '';
  var tip = k === 'dir' ? '적이 가장 많이 서 있는 가로줄이나 세로줄을 노립니다. 빈 줄에는 쏘지 않습니다.' :
    k === 'tile' ? '적 사이의 빈칸까지 살펴 가장 많이 맞힐 자리를 노립니다.' :
    S.eff[0].vs === 'mark' ? '사거리 안에 표식이 있는 적부터 노립니다.' : '너무 가까운 적은 건너뛰고 사거리 안의 보스를 먼저 노립니다.';
  return (words[S.wi] ? words[S.wi] + ' ' : '') + tip + ' 먼저 찍은 적에게 화살이 닿으면 그 적을 우선합니다.';
};


function wins(a, b) {
  if (!b) return true;
  for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}
DS.bowPlan = function (sim, u, S) {
  var k = kind(S);
  if (!k || !u || u.arena || u.dead || u.side !== 'ally') return null;
  var pick = u.order && u.order.t === 'attack' && u.order.tid;
  var seen = sim.live('enemy').filter(function (v) { return !v.veil; });
  var foes = seen.filter(function (v) { return v.aggro || v.id === pick; });

  if (!foes.length && !u.auto) foes = seen;
  var best, score, far, farScore, lo = S.rng && S.rng[0], hi = S.rng && S.rng[1];
  function choose(rank, target, hits, label) {
    if (!wins(rank, score)) return;
    score = rank;
    best = { target:target, ids:hits.map(function (v) { return v.id; }), label:label };
  }
  function aim(x, y, hits) {
    if (!hits.length) return;
    var picked = false, boss = false, center = Infinity;
    hits.forEach(function (v) {
      if (v.id === pick) picked = true;
      if (v.role === 'boss') boss = true;
      center = Math.min(center, DS.fpTile(x, y, v));
    });
    choose([+picked, hits.length, +boss, -center], {x:x, y:y}, hits, hits.length + '명');
  }
  if (k === 'dir') {
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
      var x = u.x + d[0], y = u.y + d[1];
      var line = sim.victims(u, S, sim.areaTiles(u, S, x, y));
      aim(x, y, line.filter(function (v) { return foes.indexOf(v) >= 0; }));
    });
  } else {
    var radius = k === 'tile' ? Number(S.area.charAt(1)) : 0, near = [];
    foes.forEach(function (v) {
      var d = DS.fpDist(v, u), picked = +(v.id === pick), boss = +(v.role === 'boss');
      if (d > hi + radius) {
        var rank = [picked, +(boss && d <= 12), -d];
        if (wins(rank, farScore)) { far = v; farScore = rank; }
      } else if (radius) near.push(v);
      else if (d >= lo) {
        var mark = S.eff[0].vs === 'mark' && DS.vsHit(v, 'mark');
        choose([picked, +mark, boss, -d], {tid:v.id}, [v], mark ? '표식' : '조준');
      }
    });

    if (near.length) sim.diamond(u.x, u.y, hi).forEach(function (p) {
      var x = p[0], y = p[1];
      if (DS.fpTile(x, y, u) < lo) return;
      aim(x, y, near.filter(function (v) { return DS.fpTile(x, y, v) <= radius; }));
    });
  }

  if (best && k !== 'enemy') {
    var tiles = sim.areaTiles(u, S, best.target.x, best.target.y);
    best.ids = sim.victims(u, S, tiles).filter(function (v) { return v.side === 'enemy'; }).map(function (v) { return v.id; });
    best.label = best.ids.length + '명';
  }
  if (best) return best;

  if (far && !u.auto && (far.id === pick || !foes.some(function (v) { return DS.fpDist(v, u) < lo; }))) return { target:k === 'enemy' ? {tid:far.id} : DS.fpNear(far, u.x, u.y), ids:[], label:'접근' };
  if (!foes.length || u.auto) return { ids:[], label:'대기', hint:'지금 쏠 상대가 없습니다.' };
  if (k === 'dir') return { ids:[], label:'한 줄', hint:'적과 가로나 세로로 한 줄에 서면 쏠 수 있습니다.' };
  return { ids:[], label:'거리', hint:'너무 가깝습니다. ' + lo + '칸 이상 거리를 두세요.' };
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function thread(s, n) {
  var k = n > 24 ? 24 : n > 13 ? 13 : n > 3 ? 3 : 0, p = k && DS.chPick(s,k);
  return p ? k+p : '';
}
DS.lampStart = function (sim, sv, sc, map) {
  if (!sc || sc.pit || sc.stand || sc.boss === 'herald' || sim.mode !== 'scn' || sim.expRound || !map.posts || !map.posts.length) return;
  var waves = !sc.boss, count = waves ? 1 + (map.waves || []).filter(function (w) { return !w.r2; }).length : map.posts.length;
  var posts = [], by = Object.create(null);
  for (var i=0;i<count;i++) {
    var g = (waves ? 'w' : 'g') + i, point = waves ? null : map.posts[i];
    if (!waves && !sim.units.some(function (e) { return e.grp === g; })) continue;      // 뒤로 옮긴 습격은 초소에 없다
    var a = { key:g, pos:point, n:posts.length+1, lit:false, seen:false };
    posts.push(a); by[g] = a;
  }
  sim.lamps = { id:sc.id, posts:posts, by:by, waves:waves, theme:thread(sv,sc.id), gen:!!sc.gen, lit:0 };
  DS.lampRead(sim);
};

DS.lampRead = function (s) {
  var r = s.lamps, lit = 0;
  r.posts.forEach(function (p) { p.live = 0; p.hot = false; });
  s.units.forEach(function (e) {
    var p = e.side === 'enemy' && r.by[e.grp];
    if (!p || e.fake) return;
    p.seen = true;
    if (!e.dead) { p.live++; if (e.aggro) p.hot = true; }
  });
  r.posts.forEach(function (p) {
    p.lit = p.seen && !p.live;
    if (p.lit) lit++;
  });
  r.lit = lit;
};
function open(s,u) {
  return s && s.lamps && !s.hunt && !s.combat && !s.result && u && !u.dead && u.id === s.leader &&
    u.role === 'cmd' && u.side === 'ally' && !u.veil && !u.casting && !s.dz.ally[u.y*s.w+u.x] &&
    !(s.tri && s.tri.run) && !s.units.some(function (e) { return !e.dead && e.side === 'enemy' && e.aggro; });
}
function danger(s,u,j) {
  return s.dz.ally[j] || (s.kind[j] === 'lava' && s.burns(u)) ||
    s.hz.some(function (h) { return h.side !== u.side && h.t > 0 && h.y*s.w+h.x === j; });
}
function foes(s) {
  return s.units.filter(function (v) { return v.side === 'enemy' && !v.dead && !v.veil && !(v.calmT > s.t); });
}
function sees(s,v,x,y) { return DS.fpTile(x,y,v) <= s.noticeRange(v); }

function meeting(s,enemies) {
  var allies = s.allies();
  return enemies.some(function (e) {
    return allies.some(function (a) { return DS.fpDist(e,a) <= s.noticeRange(e); });
  });
}

function company(s,enemies,x,y) {
  var near = enemies.filter(function (e) { return sees(s,e,x,y); });
  return enemies.filter(function (v) {
    return near.some(function (e) { return e === v || (e.grp != null && e.grp === v.grp); });
  }).map(function (v) { return v.id; });
}


DS.lampPlan = function (s,u) {
  if (!open(s,u) || u.order || u.leash) return null;
  var enemies = foes(s), start = u.y*s.w+u.x, best = null;
  if (!enemies.length || meeting(s,enemies)) return null;
  var list = s.flood(u, s.w*s.h*4);
  for (var i=1;i<list.length;i++) {
    var j = list[i], x = j%s.w, y = Math.floor(j/s.w), value = s._d[j];
    if (best && value > best.cost) break;
    if (s.occ[j]) continue;
    var first = null, extra = false;
    for (var k=0;k<enemies.length;k++) {
      var v = enemies[k];
      if (!sees(s,v,x,y)) continue;
      if (!first) first = v;
      else if (v.grp !== first.grp) extra = true;
    }
    if (!first || (best && (extra || !best.extra))) continue;
    var path = [], p = j;
    while (p >= 0 && p !== start && !danger(s,u,p)) { path.unshift(p); p = s._p[p]; }
    if (p !== start || !path.length) continue;
    var post = s.lamps.by[first.grp];
    best = { s:s, u:u, start:start, x:x, y:y, cost:value, path:path, extra:extra, target:first.id,
      label:first.grp === 'boss' ? '보스에게' : !post ? '적에게' : s.lamps.waves ? '습격 맞기' : post.n+'번 초소로' };
    if (!extra) break;
  }
  if (best) best.ids = company(s,enemies,best.x,best.y);
  return best;
};

DS.lampStep = function (s,u,o) {
  var v = s.byId[o.lamp], j = o.path && o.path[0];
  if (j == null || !open(s,u) || u.leash || !v || v.dead || v.veil || v.calmT > s.t || !s.adj(u,j) || danger(s,u,j)) return false;
  return (!s.occ[j] || s.canSwap(u,s.occ[j])) && s.pass(u.mt,j%s.w,Math.floor(j/s.w)) &&
    !meeting(s,foes(s));
};

var scenes = {
  1: ['여기 집은 안 떨어졌어.', '말뚝도 있네. 묶고 가자.'],
  2: ['밤인데 발밑은 보인다.', '새끼들도 따라와. 천천히.'],
  3: ['발자국 하나가 연못이네.', '물 찼다. 돌아서 가자.'],
  4: { '': ['끝을 꼭 보고 건너자.', '여기까진 길 있어!'], '3a': ['아래 억쇠 등불 보인다.', '저 불 쪽이 진짜 집이야.'], '3b': ['억쇠가 밑에서 받친대.', '그럼 뛰어도 되겠네.'] },
  14: { '': ['켜니까 더 무서운데.', '그래도 켜 두자.'], '13a': ['마루네는 지금 누가 설까.', '국자 든 사람. 든든하지.'], '13b': ['하룻밤 약속, 잊지 마.', '나가야 지키지.'] },
  15: ['오르는데 내려가는 기분.', '난간 꼭 잡아. 위든 아래든.'],
  16: ['(작게) 불은 낮게 들어.', '(작게) …얼음.'],
  25: { '': ['(불을 들어 보인다)', '(고개를 끄덕인다)'], '24a': ['(빵을 반으로 나눈다)', '(큰 쪽을 건넨다)'], '24b': ['(보리 어깨를 툭 친다)', '(보리가 웃는다)'] }
};
DS.lampSay = function (r, who, reply) {
  var set = scenes[r.id], line = set && (Array.isArray(set) ? set : set[r.theme]);
  if (who.cls === 'mar' && line && !r.gen && r.id !== 25) return '악! ' + line[reply ? 1 : 0];
  if (who.cls === 'mar' && (r.gen || !line)) return reply ? '악! 맨 뒤까지 다 왔습니다!' : '악! 등불은 제가 듭니다!';
  if (r.gen) return reply ? '다음 애도 켤 수 있게 낮춰 달자.' : '옛날 심지가 아직 따뜻해.';
  if (line) return line[reply ? 1 : 0];
  if (reply) return r.first !== who.id ? '이제 내가 들게. 손 좀 녹여.' : '다음 불은 네 키에 맞췄어.';
  var voices = {
    inf:'방패 뒤에 숨겨. 바람 분다.', cav:'말이 불빛만 보면 집인 줄 알아.',
    fly:'위에서 보니 별이 한 줄이야.', arc:'불빛 밑에 화살표 그려 둘게.',
    pike:'창 끝에 달까? 다 보이게.', cle:'손 이리 줘. 그을렸네.',
    mon:'딱 한 집만큼 환해졌네요.', mag:'불은 작게. 알아, 안 태워.',
    sha:'뒤에서 누가 불을 세고 있어.'
  };
  return voices[who.cls] || '돌아올 길도 밝혀 두자.';
};
if (typeof document === 'undefined') return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
var btn, dock, shown, held, send;
function ready(s,u) {
  return s === G.sim && G.scn && u && u.id === G.sel && !G.hold && !G.ending && !G.pause && !G.aim &&
    !G.itemsOpen && !G.beatArm && performance.now() >= (G.beatT || 0) &&
    !(DS.Joy && (DS.Joy.live || DS.Joy.steer)) && !(DS.trioUI && DS.trioUI.aim);
}
function same(a,b) {
  return a && b && a.s === b.s && a.u === b.u && a.start === b.start && a.target === b.target && a.path.join() === b.path.join() && a.ids.join() === b.ids.join();
}
function hide() {
  shown = null;
  if (btn && !btn.hidden) { btn.hidden = true; dock.classList.remove('lamp-now'); }
}
function go(e) {
  e.stopPropagation();
  var p = shown, down = held; held = null;
  if (!p || (down && !same(down,p)) || !ready(p.s,p.u) || !same(p,DS.lampPlan(p.s,p.u))) { hide(); return; }
  G.view.mark = null;
  send(p.u,{t:'move',x:p.x,y:p.y,path:p.path.slice(),lamp:p.target});
  hide();
}
function init() {
  dock = document.getElementById('info');
  btn = document.createElement('button'); btn.id = 'lampGo'; btn.type = 'button'; btn.hidden = true;
  btn.innerHTML = '<i aria-hidden="true"></i><b></b><small></small>';
  dock.insertBefore(btn,document.getElementById('infoFx'));
  btn.addEventListener('pointerdown',function () { held = shown; });
  btn.addEventListener('pointercancel',function () { held = null; });
  btn.addEventListener('click',go);
}
DS.lampHud = function (s,u,order,busy) {
  var p = !busy && s.lamps && ready(s,u) && DS.lampPlan(s,u);
  if (!p) { hide(); return; }
  if (same(shown,p)) return;
  if (!btn) init();
  send = order; shown = p;
  var dir = p.path[0]-p.start;
  btn.querySelector('i').style.transform = 'rotate('+(dir === 1 ? 135 : dir === -1 ? -45 : dir > 0 ? 225 : 45)+'deg)';
  btn.querySelector('b').textContent = p.label;
  var sub = '적 ' + p.ids.length + ' · ' + p.path.length + '칸';
  btn.querySelector('small').textContent = sub;
  btn.setAttribute('aria-label',p.label+' · '+sub+' 이동, 적이 오면 멈춤');
  dock.classList.add('lamp-now'); btn.hidden = false;
};
DS.lampCount = function (s,el,n) {
  var r = n && s.lamps, bar = el.querySelector('.lamps');
  if (!r) { if (bar) { bar.remove(); el.classList.remove('has-lamps'); el.setAttribute('aria-label','남은 적 '+n); } return; }
  if (!bar) {
    bar = document.createElement('i'); bar.className = 'lamps'; bar.setAttribute('aria-hidden','true');
    el.appendChild(bar); el.classList.add('has-lamps');
  }
  var key = r.posts.map(function (p) { return p.lit ? 'lit' : p.hot ? 'hot' : 'wait'; }).join(' ');
  if (key !== bar._lamps) {
    bar._lamps = key;
    bar.innerHTML = key.split(' ').map(function (k) { return '<i class="'+k+'"></i>'; }).join('');
  }
  var text = '남은 적 '+n+', '+(r.waves ? '막은 습격 ' : '지난 초소 ')+r.lit+'/'+r.posts.length;
  if (el.getAttribute('aria-label') !== text) el.setAttribute('aria-label',text);
};

DS.lampFrame = function (s,evs) {
  var r = s.lamps, v = G.view, before = r.lit;
  if (s.result || G.ending) return;
  if (evs.length) DS.lampRead(s);
  if (before !== r.lit) G.bhT = 0;      // 다음 길이 뜨는 순간 적 수와 등불도 함께 고친다
  if (!G.save || G.save.opt.bark === false || r.waves) { r.word = null; return; }
  if (before < r.lit && (before === 0 || (before < Math.ceil(r.posts.length/2) && r.lit >= Math.ceil(r.posts.length/2)))) {
    var by = null;
    evs.forEach(function (e) {
      var dead = e.t === 'die' && s.byId[e.id], post = dead && r.by[dead.grp];
      if (post && post.lit) by = s.byId[e.by];
    });
    if (by && by.owner) by = s.byId[by.owner];
    if (by && by.side === 'ally' && by.role === 'cmd' && !by.dead && (!before || r.first)) {
      r.word = { id:by.id, reply:!!before, until:v.time+3 };
    }
  }
  var a = r.word, u = a && s.byId[a.id];
  if (!a) return;
  if (!u || u.dead || v.time > a.until || G.bossId || G.lost.length || G.bearLost.length) { r.word = null; return; }
  if (G.hold || G.pause || v.dz || v.casting() || !v.onScreen(u.x,u.y) || (v.barks && v.barks.length) || v.time < r.next) return;
  if (!a.reply) r.first = u.id;
  v.bark(u.id, DS.lampSay(r,u,a.reply), 2.5);
  r.next = v.time+3; r.word = null;
};

function lantern(g,p) {
  var x = p[0]*16+8, y = p[1]*16+9;
  g.save(); g.translate(x,y);
  function rect(x,y,w,h,c) { g.fillStyle=c; g.fillRect(x,y,w,h); }
  var ink='#282032', oak='#a8673a', cream='#ffe38b', gold='#ffac3b';
  rect(-6,4,12,2,'#1a162667');
  rect(-3,-9,3,14,ink);rect(-2,-8,1,12,oak);rect(-4,-9,10,2,ink);
  rect(0,-7,6,7,ink);rect(1,-6,4,5,gold);rect(2,-5,2,3,'#fff6ad');
  rect(2,0,2,2,'#d14f34');
  g.fillStyle='rgba(255,193,56,.16)';g.beginPath();g.arc(3,-4,8,0,Math.PI*2);g.fill();
  g.restore();
}
V.drawGround = function (g) {
  ground.apply(this,arguments);
  var s=this.sim, r=s && s.lamps;
  if (!r || this!==G.view || G.sim!==s || G.ending || this.aim || this.dz) return;
  for (var i=0;i<r.posts.length;i++) {
    var p=r.posts[i];
    if (p.lit && p.pos && !s.at(p.pos[0],p.pos[1]) && !s.dz.ally[p.pos[1]*s.w+p.pos[0]]) lantern(g,p.pos);
  }
  var u = s.byId[G.sel];
  if (!u || u.dead || s.combat || G.hold || G.aim || s.result) return;
  var o = u.order, from = u.y*s.w+u.x;
  var path = o && o.lamp ? o.path : !o && shown && shown.s===s && shown.u===u && shown.start===from ? shown.path : null;
  if (!path || !path.length) return;
  g.save();

  if (!o) shown.ids.forEach(function (id) {
    var e = s.byId[id];
    if (!e || e.dead || e.veil || e.aggro) return;
    var x = e.x*16+1, y = e.y*16+12, w = (e.fw || 1)*16-2;
    g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+3); g.lineTo(x+4,y+3);
    g.moveTo(x+w,y); g.lineTo(x+w,y+3); g.lineTo(x+w-4,y+3);
    g.lineWidth=2.6;g.strokeStyle='#301b29';g.stroke();g.lineWidth=1.2;g.strokeStyle='#ffda80';g.stroke();
  });
  var a = from;
  for (var j=0;j<path.length;j++) {
    var b=path[j], x=b%s.w*16+8, y=Math.floor(b/s.w)*16+8;
    if (s.dz.ally[b]) break;
    g.save();g.translate(x,y);
    g.rotate(b-a===1 ? Math.PI/2 : b-a===-1 ? -Math.PI/2 : b>a ? Math.PI : 0);
    if (j===path.length-1) {
      g.fillStyle='#142531cc';g.beginPath();g.arc(0,0,7,0,Math.PI*2);g.fill();
      g.lineWidth=1;g.strokeStyle='#ffda80';g.stroke();
    }
    g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(-3,1);g.lineTo(0,-2);g.lineTo(3,1);
    g.lineWidth=3.4;g.strokeStyle='#2e2131';g.stroke();g.lineWidth=1.6;g.strokeStyle='#ffdd86';g.stroke();
    g.restore();a=b;
  }
  g.restore();
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function key(id) {
  var g = id && DS.gear(id), f = g && g.fx && g.fx.eng;
  return (f && f.pair) || '';
}
function compare(a,b) {
  return (a.learn||0) - (b.learn||0) || a.gain - b.gain || a.fit - b.fit || b.moves.length - a.moves.length;
}


function slotPlans(s, team, slot, tech) {
  var bag = Object.create(null), by = Object.create(null), best = Object.create(null);
  var ids = Object.keys(s.gear).filter(function (id) {
    var g = s.gear[id] > 0 && DS.gear(id);
    if (!g || g.slot !== slot) return false;
    bag[id] = s.gear[id]; return true;
  }).sort();
  var worn = team.map(function (c) { return c[slot] || ''; });
  var choices = team.map(function (c,i) {
    var base = DS.gearScore(DS.gear(c[slot]), c), count = Object.create(null);
    var study=tech && lesson(s,c,slot);
    var pool = ids.slice();
    worn.forEach(function (id) { if (id && pool.indexOf(id) < 0) pool.push(id); });
    return pool.map(function (id) {
      var h = DS.hlOf(s,id);
      if (id === c[slot] || (h && h.hc !== c.id) || !DS.canEquip(c,id)) return null;
      var g = DS.gear(id), d = DS.gearScore(g,c) - base;
      var learn=study ? study(g,d) : 0;
      if (learn<0 || (!(d>0) && !learn)) return null;
      return { i:i, slot:slot, id:id, old:worn[i], learn:learn, pair:key(id), gain:Math.round(10*d), fit:DS.gearFits(c.cls,g) ? 1 : 0 };
    }).filter(Boolean).sort(function (a,b) { return b.learn - a.learn || b.gain - a.gain || b.fit - a.fit; }).filter(function (x) {
      if (!bag[x.id]) return true;
      count[x.pair] = (count[x.pair] || 0) + 1;
      return count[x.pair] <= team.length;
    });
  });
  var pairs = worn.map(key), moves = [];
  function walk(mask,gain,fit,learn) {
    var tag = pairs.join('|'), old = best[tag], cur = { learn:learn, gain:gain, fit:fit, moves:moves };
    if (!old || compare(cur,old) > 0) best[tag] = { learn:learn, gain:gain, fit:fit, moves:moves.slice(), pairs:pairs.slice() };
    choices.forEach(function (list,i) {
      if (mask & (1<<i)) return;
      list.forEach(function (x) {
        var take = x.id, give = x.old;
        if (!bag[take]) return;
        var prev = pairs[i], owner = by[give];
        bag[take]--;

        var m = { i:i, slot:slot, id:take, old:give, from:by[take] };
        if (give) { by[give] = bag[give] ? null : i; bag[give] = (bag[give] || 0)+1; }
        moves.push(m); pairs[i] = x.pair;
        walk(mask | (1<<i),gain+x.gain,fit+x.fit,learn+x.learn);
        pairs[i] = prev; moves.pop();
        if (give) { bag[give]--; by[give] = owner; }
        bag[take]++;
      });
    });
  }
  walk(0,0,0,0);
  return Object.keys(best).map(function (t) { return best[t]; });
}

function links(w,a) {
  var tags = w.map(function (k,i) { return k || a[i]; });
  return tags.map(function (t) {
    var family = t.split('.')[0];
    return t && tags.some(function (other) { return other && t !== other && other.split('.')[0] === family; }) ? family : '';
  });
}
function options(s,tech) {
  var team = s.party.map(function (id) { return s.chars[id]; }).filter(function (c,i,all) {
    return c && !c.vac && i === all.indexOf(c) && (c.id === s.hero || DS.bearer(s,c,true));
  });
  if (!team.length || team.length > DS.PARTY_MAX) return [];
  team.sort(function (a,b) { return a.id-b.id; });
  DS.gearRefSave(s);
  var w = slotPlans(s,team,'w',tech), a = slotPlans(s,team,'a',tech);
  var cur = links(team.map(function (c) { return key(c.w); }), team.map(function (c) { return key(c.a); }));
  var pair, power;
  w.forEach(function (weapon) {
    a.forEach(function (armor) {
      var on = links(weapon.pairs,armor.pairs), n = on.filter(Boolean).length;
      var lost = cur.filter(function (k,i) { return k && k !== on[i]; }).length;
      var p = { learn:weapon.learn+armor.learn, team:team, moves:weapon.moves.concat(armor.moves), gain:weapon.gain+armor.gain, fit:weapon.fit+armor.fit,
        on:on, lost:lost, linked:n };
      var withPair = function (q) { return q.lost-p.lost || n-q.linked; };
      if (!pair || (withPair(pair) || compare(p,pair)) > 0) pair = p;
      if (!power || (compare(p,power) || withPair(power)) > 0) power = p;
    });
  });
  if (!power.moves.length) return [];
  var out = pair === power ? [pair] : [pair,power];
  out.forEach(function (p) {
    p.count = team.filter(function (c,i) { return p.moves.some(function (m) { return m.i === i; }); }).length;
    p.token = JSON.stringify([team.map(function (c) { return [c.id,c.cls,c.w,c.a]; }),p.moves,p.on]);
  });
  return out;
}
DS.outfitPlans = function (s) { return DS.gbWithout(s,function () { return options(s); }); };


function fighter(s,c) {
  var hero=c.id===s.hero;
  return DS.cmdSpec(c,hero,hero ? c.ps : DS.bearer(s,c,true));
}
function sealed(u) { return !!(u.fx && u.fx.seal); }
function usable(u) {
  return u.skills.filter(function (k) { return DS.SKILLS[k] && DS.skMp(DS.SKILLS[k]) <= u.mmp; });
}
function lesson(s,c,slot) {
  var before=fighter(s,c), known=usable(before), locked=sealed(before), old=DS.gear(c[slot]);
  var protect=old && old.fx && old.fx.skills;
  return function (g,d) {
    var f=g.fx || {}, release=locked && slot==='w';
    if (f.eng && f.eng.seal) return -1;
    if (!(d>0) && !release) return -1;
    if (!release && !protect && !f.skills) return 0;
    var next=Object.assign({},c);next[slot]=g.id;
    var after=fighter(s,next), skills=usable(after);
    if (release && (sealed(after) || !DS.gearFits(c.cls,g))) return -1;
    if (!locked && known.some(function(k){return skills.indexOf(k)<0;})) return -1;
    var add=skills.filter(function(k){return known.indexOf(k)<0;});
    return (release ? 8 : 0)+(DS.gearFits(c.cls,g) ? add.length : 0);
  };
}
function inspect(s,p) {
  p.changes=[];
  p.team.forEach(function(c,i){
    var next=Object.assign({},c), changed=false;
    p.moves.forEach(function(m){ if(m.i===i){next[m.slot]=m.id;changed=true;} });
    if (!changed) return;
    var a=fighter(s,c), b=fighter(s,next), old=usable(a), now=usable(b), f=sealed(a), t=sealed(b);
    var add=now.filter(function(k){return old.indexOf(k)<0;}), lost=old.filter(function(k){return now.indexOf(k)<0;});
    if (f===t && (t || (!add.length && !lost.length))) return;
    var stat=DS.gearPowKind(null,c.cls)==='mag'?'mag':'atk';
    p.changes.push({i:i,seal:t,open:f&&!t,add:t?[]:add,lost:t||f?[]:lost,stat:stat,
      from:Math.round(a[stat]),to:Math.round(b[stat]),saving:Math.round(1000*(1-Math.max(.6,b.fx && b.fx.atkTick || 1)))/10});
  });
  return p;
}


function routes(s) {
  var all=options(s).map(function(p){return inspect(s,p);});
  if (all.length>1) return all;
  var main=all[0], warn=main && main.changes.some(function(r){return r.seal || r.lost.length;});
  function special(id) {
    var g=id && DS.gear(id), f=g && g.fx;
    return f && (f.skills || f.eng && f.eng.seal);
  }
  if (!warn && !s.party.some(function(id){var c=s.chars[id];return c && special(c.w);}) &&
      !Object.keys(s.gear).some(function(id){return s.gear[id]>0 && special(id);})) return all;
  var extra=options(s,true)[0];
  if (!extra || !extra.count || extra.lost || main && extra.linked<main.linked) return all;
  inspect(s,extra);
  if (extra.changes.some(function(r){return r.seal || r.lost.length;})) return all;
  var newSkill=extra.changes.some(function(r){
    var other=main && main.changes.find(function(q){return r.i===q.i;});
    return r.open && !(other && other.open) || r.add.some(function(k){return !other || other.add.indexOf(k)<0;});
  });
  if (!warn && !newSkill) return all;
  extra.tech=true;
  extra.token=JSON.stringify(['tech',extra.token,extra.changes]);
  all.unshift(extra);
  return all;
}
DS.outfitRoutes=function(s){return DS.gbWithout(s,function(){return routes(s);});};
DS.outfitWear = function (s,token) {

  return DS.gbWithout(s,function () {
    var p = routes(s).filter(function (x) { return x.token === token && x.count; })[0];
    if (!p) return null;
    p.moves.forEach(function (m) { DS.equip(s,p.team[m.i],m.id); });
    return p;
  });
};


DS.gearTurns = function (s,who,slot) {
  if (!s || !s.party || s.party.length<2 || s.party.length>3 || (slot!=='w' && slot!=='a')) return [];
  DS.gearRefSave(s);
  var team=s.party.map(function(id){return s.chars[id];});
  if (team.some(function(c,i){return !c || team.indexOf(c)!==i;})) return [];
  var held=team.map(function(c){return c[slot];}), gear=held.map(function(id){return id && DS.gear(id);});
  var ready=team.map(function(c,i){
    var id=held[i];
    return gear[i] && gear[i].slot===slot && !c.vac && (c.id===s.hero || DS.bearer(s,c,true)) &&
      !(s.lock && s.lock[id]) && !DS.hlOf(s,id);
  });
  var arms=team.map(function(c){return key(c.w);}), coats=team.map(function(c){return key(c.a);});
  var paired=links(arms,coats), out=[];
  function turn(path) {
    if (!path.every(function(i){return ready[i];}) || (who && !path.some(function(i){return team[i].id===who;}))) return;
    var tags=(slot==='w'?arms:coats).slice(), gain=0, better=true, rows=[], taught=false;
    for (var j=0;j<path.length;j++) {
      var i=path[j], from=path[(j+1)%path.length], c=team[i], g=gear[from], id=held[from];
      if (id===held[i] || !DS.canEquip(c,id) || !DS.gearFits(c.cls,g)) return;
      var d=DS.gearScore(g,c)-DS.gearScore(gear[i],c);
      if (d<=0) better=false;
      if (!better && (!who || path.length>2)) return;
      gain+=d; tags[i]=key(id);
      var next=Object.assign({},c); next[slot]=id;
      var a=fighter(s,c), b=fighter(s,next);
      if (sealed(a) || sealed(b)) return;
      var was=usable(a), now=usable(b);
      var add=now.filter(function(k){return was.indexOf(k)<0;}), lost=was.filter(function(k){return now.indexOf(k)<0;});
      if (add.length && g.fx && g.fx.skills && add.some(function(k){return g.fx.skills.indexOf(k)>=0;})) taught=true;
      var stat=slot==='a'?'def':DS.gearPowKind(null,c.cls)==='mag'?'mag':'atk';
      rows.push({ch:c.id, pid:c.id===s.hero?c.pid:DS.bearer(s,c,true).pid, cls:c.cls, old:held[i], id:id, from:team[from].cls, add:add, lost:lost,
        stat:stat, before:Math.round(a[stat]), after:Math.round(b[stat]), hp:Math.round(b.mhp)-Math.round(a.mhp)});
    }

    var on=slot==='w'?links(tags,coats):links(arms,tags);
    if (paired.some(function(p,i){return p!==on[i];})) return;
    if (rows.some(function(r){return r.lost.some(function(k){return !rows.some(function(o){return o.add.indexOf(k)>=0;});});})) return;
    if (!better && !taught) return;
    if (!who && rows.some(function(r){return r.lost.length || r.hp<0 || r.after<r.before;})) return;
    out.push({slot:slot,rows:rows,gain:gain,token:JSON.stringify([who,slot,s.hero,rows])});
  }
  turn([0,1]);
  if (team.length===3) { turn([0,2]);turn([1,2]);turn([0,1,2]);turn([0,2,1]); }
  return out.sort(function(a,b){return b.gain-a.gain;});
};
DS.turnGear = function(s,who,slot,token) {
  var plan=DS.gearTurns(s,who,slot).filter(function(x){return x.token===token;})[0];
  if (!plan) return null;

  var draft=Object.assign({},s,JSON.parse(JSON.stringify({chars:s.chars,mercs:s.mercs,gh:s.gh || {}})));
  DS.ghWorn(draft,plan.rows.map(function(r){return r.old;}));
  plan.rows.forEach(function(r){draft.chars[r.ch][slot]=r.id;});
  DS.ghTouch(draft);
  plan.rows.forEach(function(r){s.chars[r.ch][slot]=r.id;});
  s.gh=draft.gh;
  return plan;
};
if (typeof document === 'undefined') return;
var U = DS.ui, esc = U.esc;
function cls(c) { return DS.CLASSES[c.cls].name; }
function turnCard(p,who) {
  var verb=p.slot==='a'?'입기':'들기', action=p.rows.length===3?'셋이 돌려 ':'서로 바꿔 ';
  var row=p.rows.map(function(r) {
    var sign=r.after<r.before?' down':'';
    function skill(k) {return DS.SKILLS[k].name;}
    var delta=(r.stat==='mag'?'마공':r.stat==='atk'?'공격':'방어')+' '+r.before+(r.before===r.after?' 유지':'→'+r.after);
    var say=r.add[0] && hints[r.add[0]];
    return '<span class="gt-pass">'+DS.iconHtml('gear',r.id,{size:28})+
      '<span><b>'+esc(DS.CLASSES[r.from].name)+' → '+esc(DS.CLASSES[r.cls].name)+'</b>'+
      '<em class="gt-diff'+sign+'">'+esc(delta)+'</em></span><span>'+esc(DS.gear(r.id).name)+
      (r.hp?' · 체력 '+(r.hp>0?'+':'')+r.hp:'')+'</span>'+
      (r.lost.length?'<strong class="down">'+esc(r.lost.map(skill).join(' · '))+' 사용 불가</strong>':'')+
      (r.add.length?'<strong>'+esc(r.add.map(skill).join(' · '))+' 사용</strong>':'')+
      (say?'<span class="gt-note">'+esc(say)+'</span>':'')+'</span>';
  }).join('');
  return '<button class="oft-pick" type="button" data-gt="'+esc(p.token)+'" data-gt-slot="'+p.slot+'">'+
    '<span class="oft-head"><b>'+action+verb+'</b><em>'+(who?'출전 동료':'전원 병과에 맞게')+'</em></span>'+row+'</button>';
}
DS.gearTurnHtml=function(s,who,slot) {
  var plans=who?DS.gearTurns(s,who,slot):DS.gearTurns(s,0,'w').concat(DS.gearTurns(s,0,'a')).slice(0,1);
  return plans.length?'<div class="oft gt-list">'+plans.map(function(p){return turnCard(p,who);}).join('')+'</div>':'';
};
function turnWord(p) {
  var r=p.rows.find(function(x){return x.add.length;}) || p.rows.find(function(x){return x.cls==='mar';}) || p.rows[0];
  var line, art=r.add[0];
  if (r.cls==='mar') line=art==='harpoon'?'악! 줄은 제가 당기겠습니다!':'악! 제 이름이 여기 적혀 있습니다!';
  else if (art==='harpoon') line=r.cls==='arc'?'이번엔 쏘고 나서 화살을 주우러 안 가도 되겠네.':'줄은 네가 잡아. 내가 던질게!';
  else if (art==='whirl') line='잠깐만. 다들 내 팔 길이만큼만 물러서 봐.';
  else if (art==='thunder') line='머리카락 서면 알려 줘. 그때 내리칠게.';
  else if (art==='cure') line='넌 쉬어. 오늘은 내가 돌볼게.';
  else if (art) line='아까 네가 한 거, 나도 한번 해 볼게.';
  else if (p.slot==='a') line='어쩐지 소매가 길더라. 두 번이나 접었어.';
  else if (r.cls==='arc' && DS.gear(r.id).cat==='bow') line='이제야 활이 왔네. 화살만 잔뜩 챙겼는데.';
  else if (r.cls==='mag' && DS.gear(r.old).cat==='sword') line='어쩐지 주문을 외워도 칼만 번쩍하더라.';
  else line=p.rows.length===3?'그럼 우리 셋 다 남의 걸 들고 싸운 거야?':'손잡이에 네 이름이 있더라. 이제 봤어.';
  return DS.CLASSES[r.cls].name+' 「'+line+'」';
}
DS.gearTurnClick=function(e,s,who,done) {
  var b=e.target.closest('[data-gt]');
  if (!b) return false;
  if (!b.isConnected || b.disabled || s!==DS.G.save || DS.G.saveStale) return true;
  b.disabled=true;
  var p=DS.turnGear(s,who,b.dataset.gtSlot,b.dataset.gt);
  if (p) { DS.refreshUnits(); U.persist(); U.A('ok'); }
  done();
  U.toast(p?turnWord(p):'차림이 바뀌었어요. 다시 살펴보세요.',3000);
  return true;
};
function names(p) { return p.team.map(function (c,i) { return p.on[i] && cls(c); }).filter(Boolean).join(' · '); }
function gear(m) { return DS.gear(m.id).name; }
function rows(p) {
  return p.moves.map(function (m) {
    var to = p.team[m.i], from = m.from != null ? cls(p.team[m.from])+' → ' : '';
    return '<span class="oft-row">'+DS.iconHtml('gear',m.id,{size:24})+'<span>'+esc(gear(m))+(DS.gearFits(to.cls,DS.gear(m.id)) ? '' : ' · 수치 절반')+'</span><b>'+esc(from+cls(to))+'</b></span>';
  }).join('');
}

function trade(s,first,second) {
  function preview(p,i) {
    var c = Object.assign({},p.team[i]), hero = c.id === s.hero;
    p.moves.forEach(function (m) { if (m.i === i) c[m.slot] = m.id; });
    return DS.cmdSpec(c,hero,hero ? c.ps : DS.bearer(s,c,true));
  }
  for (var i=0;i<first.team.length;i++) {
    if (!first.on[i] || first.on[i] === second.on[i]) continue;
    var c = first.team[i], a = preview(first,i), b = preview(second,i);
    var power = DS.gearPowKind(null,c.cls) === 'mag' ? ['mag','마공'] : ['atk','공격'];
    var cols = [power,['def','방어'],['res','마방'],['mhp','HP']];
    for (var k=0;k<cols.length;k++) {
      var col = cols[k], from = Math.round(a[col[0]]), to = Math.round(b[col[0]]);
      if (to > from) return cls(c)+' '+col[1]+' '+from+'→'+to;
    }
  }
  return '';
}

var hints={
  harpoon:'두세 칸 앞의 적을 맞혀 느리게 해요.', whirl:'옆에 붙은 적들을 한 칸씩 밀어요.',
  thunder:'세 칸 안의 적에게 번개를 내려요.', slow:'적의 게이지가 늦게 차요.',
  cure:'동료의 상태 이상을 풀고 치료해요.', summon:'해골 병사를 불러 함께 싸워요.',
  curse:'적의 공격과 방어를 낮춰요.', deathCloud:'독안개로 여러 적을 중독시켜요.'
};
function delta(r) {
  return (r.stat==='mag'?'마공':'공격')+' '+r.from+(r.from===r.to ? ' 유지' : '→'+r.to);
}
function detail(p,compact) {
  return p.changes.map(function(r){
    var a=cls(p.team[r.i]), tag=[], note=[], bad=r.seal || r.lost.length;
    if (r.seal) {
      tag.push('기본 공격 게이지 '+r.saving+'% 절약');
      note.push('기술과 필살기를 쓸 수 없어요.');
    } else {
      if (r.open) tag.push('기술 봉인 해제');
      r.add.forEach(function(k){tag.push(DS.SKILLS[k].name+' 사용');});
      if (r.lost.length) note.push(r.lost.map(function(k){return DS.SKILLS[k].name;}).join(' · ')+' 사용 불가');
      else if (r.add.length && hints[r.add[0]]) note.push(hints[r.add[0]]);
      if (r.open && !r.add.length) note.push('기술과 필살기를 다시 쓸 수 있어요.');
    }
    var stat=delta(r);
    return '<span class="oft-art'+(bad?' oft-cost':'')+'">'+
      (compact?'':'<b>'+esc((p.count>1?a+' · ':'')+stat)+'</b>')+
      (tag.length?'<strong>'+esc(tag.join(' · '))+'</strong>':'')+esc(note.join(' '))+'</span>';
  }).join('');
}
function titleOf(p,i) {
  if(p.lost)return '짝 풀고 장착';
  if(p.changes.some(function(r){return r.seal;}))return '기본 공격 집중';
  if(p.changes.some(function(r){return r.open;}))return '기술 되찾기';
  if(p.tech)return p.changes.some(function(r){return r.add.length;})?'기술 장착':'기술 지키기';
  return i?'개별 장착':'자동 장착';
}
DS.outfitHtml = function (s) {
  var all = DS.outfitRoutes(s);
  if (!all.length) return '';
  return '<div class="oft">'+all.map(function (p,i) {
    var sub = p.linked ? '<span class="oft-link">'+esc(names(p))+' · 주는 피해 +15% · 받는 피해 −10%</span>' : '';
    if (!p.count) return '<div class="oft-stay">지금 장비로 짝 유지'+sub+'</div>';
    var title = titleOf(p,i);
    var tag = p.lost ? '짝 효과 해제' : p.linked ? '짝 효과' : p.moves.some(function (m) { return m.from != null; }) ? '물려주기' : '';
    if (i && !all[0].tech) tag = trade(s,all[0],p) || tag;
    if (i && all[0].tech && title==='개별 장착') title='능력치 우선';
    var compact=!tag && p.count===1 && p.changes.length===1;
    if (compact) tag=delta(p.changes[0]);
    return '<button type="button" class="upg oft-pick'+(i ? ' oft-alt' : '')+'" data-upg="'+(i+1)+'" data-kit="'+esc(p.token)+'"><span class="oft-head"><b>'+title+' · '+p.count+'명</b><em>'+esc(tag)+'</em></span>'+rows(p)+detail(p,compact)+sub+'</button>';
  }).join('')+'</div>';
};
function say(p) {
  var m = p.moves.filter(function (x) { return x.from != null; })[0], c, line;
  if (p.changes.length) {
    var r=p.changes[0];
    c=p.team[r.i];
    if (c.cls==='mar') line=r.seal?'악! 창이 입을 다물어도 저는 안 다뭅니다!':'악! 한 번 더 보여 드리겠습니다!';
    else if (r.seal) line='이놈 좀 봐. 재주를 부리려니까 딱딱 이를 가네.';
    else if (r.add.indexOf('harpoon')>=0) line='줄 끝 좀 잡아 줘. 지난번엔 내가 딸려 갔어.';
    else if (r.add.indexOf('summon')>=0) line='한 명 더 온대. 밥은 안 먹는대.';
    else if (r.add.indexOf('deathCloud')>=0) line='향이 어때? 아, 맡지는 말고!';
    else if (r.add.indexOf('whirl')>=0) line='다들 한 걸음만 뒤로. 두 걸음이면 더 좋고.';
    else if (r.add.indexOf('thunder')>=0) line='머리카락이 서면 내 옆에서 좀 떨어져.';
    else if (r.add.indexOf('cure')>=0) line='누구야? 아까부터 안 아픈 척하는 사람.';
    else if (r.add.indexOf('curse')>=0) line='처음엔 칭찬인 줄 알걸. 끝까지 들어 봐.';
    else if (r.add.indexOf('slow')>=0) line='도망가도 돼. 천천히.';
    else if (r.open) line='아, 조용해졌다. 자, 어디까지 했더라?';
  }
  if (!line && m) {
    c = p.team[m.from];
    line = c.cls === 'mar' ? (m.slot === 'a' ? '악! 지난번 구멍은 다 꿰맸습니다!' : '악! 손잡이는 제가 닦았습니다!') :
      m.slot === 'a' ? '안주머니에 비상금 있으면 내 거야.' :
      DS.gear(m.id).cat === 'bow' ? '네가 쏘니까 화살이 곧게 가네.' :
      c.cls === 'mag' ? '주문은 안 걸었어. 내 손때만 좀 탔지.' : '손잡이 끈은 네 손에 맞춰 다시 감아.';
  } else if (!line && p.linked) {
    c = p.team[p.on.indexOf(p.on.filter(Boolean)[0])];
    line = c.cls === 'mar' ? '악! 짝을 찾았습니다!' : p.on.indexOf('sun') >= 0 ? '내가 해 뜰 때 깨울게. 넌 달 뜰 때 깨워 줘.' : '맏이랑 막내가 정해진 건 아니지?';
  }
  return line ? '<small class="oft-say">'+esc(cls(c))+' 「'+line+'」</small>' : '';
}
DS.outfitClick = function (e,s,redraw) {
  var b = e.target.closest('[data-kit]');
  if (!b) return false;
  if (!b.isConnected || b.disabled || DS.G.save !== s || DS.G.saveStale) return true;
  b.disabled = true;
  var box = b.closest('.oft'), p = DS.outfitWear(s,b.dataset.kit);
  if (!p) {
    box.outerHTML = DS.outfitHtml(s); U.toast('장비가 바뀌었어요. 다시 살펴보세요.'); return true;
  }
  DS.refreshUnits(); U.persist(); U.A('ok');
  var done = '<div class="upg done oft-done"><b>장비 교체 · '+p.count+'명</b>'+rows(p)+detail(p)+say(p)+'</div>';
  if (redraw) {

    redraw();
    var dex = document.querySelector('.lootbag .kit-title');
    if (dex) {
      var next = dex.nextElementSibling;
      if (next && next.classList.contains('oft')) next.innerHTML = done;
      else dex.insertAdjacentHTML('afterend','<div class="oft">'+done+'</div>');
      box = dex.nextElementSibling;
    }
  } else box.innerHTML = done;

  if (p.changes.length && box && box.isConnected) box.scrollIntoView({block:'nearest'});
  return true;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var last = new WeakMap();
function member(s,c) { return c.id===s.hero ? c.ps : DS.bearer(s,c,true); }
function label(c) { return DS.CLASSES[c.cls].name; }
function spec(s,c) { return DS.cmdSpec(c,c.id===s.hero,member(s,c)); }
function pair(u) { return u.fx && u.fx.pair || ''; }
function match(a,b) {
  return a && b && a!==b && a.split('.')[0]===b.split('.')[0];
}

function mates(s,team,u) {
  var key=pair(u);
  return key && team.filter(function (c) { return match(key,pair(spec(s,c))); })[0];
}
function family(u) { return pair(u).split('.')[0]==='sun' ? '해와 달' : '형제'; }
function safe(s,id) {
  return id && !(s.lock && s.lock[id]) && !DS.hlOf(s,id);
}
function change(before,after,cls) {
  var fields=[DS.gearPowKind(null,cls)==='mag'?['mag','마공']:['atk','공격'],['def','방어'],['res','마방'],['mhp','체력']];
  for (var i=0;i<fields.length;i++) {
    var k=fields[i][0], a=Math.round(before[k]), b=Math.round(after[k]);
    if (a!==b && isFinite(a+b)) return fields[i][1]+' '+a+'→'+b;
  }
  return '';
}

function edge(g,t) {
  var e=g.fx && g.fx.eng;
  if (!e) return '';
  if (t) return {firstHit:'첫 공격',critTwin:'치명타 한 번 더',fightGauge:'첫 게이지 +'+t.v,
    mpRefund:'마나 회수',shieldLow:'위기 때 방패'}[t.key] || t.name;
  if (e.hurtGauge) return '맞으면 게이지 +'+e.hurtGauge;
  if (e.guardAlly) return '동료 피해 나눔';
  if (e.firstHit) return '첫 공격 +'+Math.round(e.firstHit*100)+'%';
  if (e.moonPhase) return '달에 따라 공방 교대';
  if (e.eva) return '회피 +'+Math.round(e.eva*100)+'%';
  if (e.hpRegen) return '체력 회복';
  return '';
}
function stamp(s,list) {
  return JSON.stringify(list.map(function (c) {
    var m=member(s,c);
    return [c.id,c.cls,c.L,m && m.id,m && m.pid,c.w,c.a];
  }));
}
DS.relayPlan=function (s,id,out) {
  var a=s.chars[id], b=s.chars[out], ready=DS.sortieCands(s);
  if (!a || !b || id===out || s.sortie.length!==DS.SORTIE_N() || !DS.sortieOn(s,out) ||
      DS.sortieOn(s,id) || ready.indexOf(a)<0 || ready.indexOf(b)<0 || s.party.indexOf(out)<0 ||
      s.party.indexOf(id)>=0 || s.sortie.some(function (e) { return ready.indexOf(s.chars[e.h])<0; })) return null;
  var team=s.party.filter(function (i) { return i!==out; }).map(function (i) { return s.chars[i]; });
  if (team.length!==DS.SORTIE_N() || team.some(function (c) { return !c || c.vac || c.down; })) return null;
  var before=spec(s,a), leaving=spec(s,b), old=mates(s,team,leaving), stays=mates(s,team,before);
  var plain=stays ? family(before)+(old && pair(before)===pair(leaving) ? ' 유지' : ' 완성') :
    old ? family(leaving)+' 풀림' : '';
  var best=null, recent=last.get(s);
  ['w','a'].forEach(function (sl) {
    var take=b[sl], give=a[sl];
    if (take===give || !safe(s,take) || !safe(s,give)) return;
    var g=DS.gear(take), r=DS.gear(give);
    if (!g || !r || g.slot!==sl || r.slot!==sl || !DS.canEquip(a,take) || !DS.canEquip(b,give) ||
        !DS.gearFits(a.cls,g) || !DS.gearFits(b.cls,r)) return;
    var copy=Object.assign({},a); copy[sl]=take;
    var after=spec(s,copy), ally=mates(s,team,after);
    var join=ally && pair(before)!==pair(after), undo=recent && recent.a===b && recent.b===a &&
      recent.sl===sl && recent.take===give && recent.give===take;

    if (stays && !ally && !undo) return;
    var skill=(after.skills || []).filter(function (k) { return DS.SKILLS[k] && (before.skills || []).indexOf(k)<0; })[0];
    var grain=DS.temper(g,false,a.cls), prev=DS.temper(r,false,a.cls);
    var diff=change(before,after,a.cls), gain=DS.gearScore(g,a)-DS.gearScore(r,a);
    var rank=undo ? 6 : join ? 5 : skill ? 4 : grain && (!prev || grain.key!==prev.key || grain.v>prev.v) ? 3 :
      gain>0 && diff && (g.grade>=4 || g.enh || !DS.gearFits(a.cls,r)) ? 2 : 0;
    if (!rank || (best && rank<=best.rank)) return;
    var why=skill ? DS.SKILLS[skill].name : edge(g,grain) || diff;
    if (!why && !join && !undo) return;
    if (join) why=label(ally)+' · '+family(after)+(old && pair(leaving)===pair(after) ? ' 유지' : ' 완성');
    else if (undo) why='원래 장비로'+(stays && !ally ? ' · 짝 풀림' : '');
    else if (diff && why!==diff) why+=' · '+diff;
    best={rank:rank,a:a,b:b,sl:sl,take:take,give:give,why:why,mate:join ? ally.id : null, link:join ? pair(after) : null,
      key:stamp(s,team.concat([a,b])),who:member(s,a),from:member(s,b)};
  });
  return {plain:plain,offer:best};
};

DS.relayWear=function (s,offer) {
  if (!offer) return false;
  var plan=DS.relayPlan(s,offer.a.id,offer.b.id), p=plan && plan.offer;
  if (!p || p.key!==offer.key || p.sl!==offer.sl || p.a!==offer.a || p.b!==offer.b ||
      p.from!==offer.from || p.who!==offer.who || p.why!==offer.why) return false;


  var rows=JSON.parse(JSON.stringify({chars:s.chars,mercs:s.mercs,gh:s.gh || {}}));
  var d=Object.assign({},s,rows,{gear:{}}), a=d.chars[p.a.id], b=d.chars[p.b.id];
  [p.take,p.give].forEach(function (id) { if (DS.gear(id).grade>=4 && !d.gh[id]) d.gh[id]={h:[]}; });
  DS.ghTouch(d);
  DS.unequip(d,b,p.sl);
  if (!DS.equip(d,a,p.take) || !DS.equip(d,b,p.give) || a[p.sl]!==p.take || b[p.sl]!==p.give) return false;
  p.a[p.sl]=p.take; p.b[p.sl]=p.give; s.gh=d.gh;
  last.set(s,p);
  return true;
};
DS.relayButton=function (p,index) {
  if (!p) return '';
  var esc=DS.ui.esc, g=DS.gear(p.take), give=DS.gear(p.give), name=label(p.b);
  return '<button type="button" class="kit-pass" data-pass="'+index+'" style="grid-column:'+(index+1)+'" aria-label="'+
    esc(name+' 대신 출전, '+g.name+' 받고 '+give.name+' 건네기')+'">'+
    '<b>'+DS.iconHtml('gear',p.take,{size:18})+(p.sl==='w'?'무기':'방어구')+'도 교환</b>'+
    '<span>'+esc(give.name)+' → <strong>'+esc(g.name)+'</strong></span><small>'+esc(p.why)+'</small></button>';
};

DS.relayStart=function (sim,s,sc) {
  var p=last.get(s);
  if (!p || p.spent || !sc || !sc.id || sc.pit) return;
  p.spent=true;
  var u=sim.byId['c'+p.a.id];
  if (!u || u.dead || p.a!==s.chars[p.a.id] || p.b!==s.chars[p.b.id] || p.a[p.sl]!==p.take ||
      p.b[p.sl]!==p.give || p.who!==member(s,p.a) || p.from!==member(s,p.b) || s.party.indexOf(p.b.id)>=0) return;
  var gear=DS.gear(p.take), t=DS.temper(gear,false,p.a.cls);
  sim.relayKit={id:u.id,gear:p.take,slot:p.sl,cls:p.a.cls,from:DS.charName(p.b,s),to:DS.charName(p.a,s),
    grain:t && t.key, mate:p.mate && p.link===pair(u) && 'c'+p.mate, count:0};
};
DS.relayEvent=function (sim,e) {
  var r=sim.relayKit, u=sim.byId[r.id];
  if (!u || u.dead) return;
  if (e.t==='gearfx' && e.id===u.id) {
    var m=r.mate && sim.byId[r.mate];
    if (e.k==='pair' && !r.linked && m && !m.dead && match(pair(m),pair(u))) {
      r.linked=family(u);
      sim.relayLight={a:m.id,b:u.id,armor:pair(u).split('.')[0]!=='sun'};
    }
    if (e.k===r.grain) r.grainUsed=true;
  }
  if (e.t!=='hit' || !(e.v>0)) return;
  var foe=sim.byId[r.slot==='w' ? e.id : e.by];
  if (!foe || foe.side===u.side || (r.slot==='w' ? e.by : e.id)!==u.id) return;
  r.count++;
};
function reply(r) {
  if (r.cls==='mar') return '악! 장비 이상 무! 제 손은 조금 떨립니다!';
  if (r.linked==='형제') return '안주머니에 쪽지가 있더라. ‘다치면 혼난다.’ 글씨 보니 네가 썼지?';
  if (r.linked==='해와 달') return r.cls==='arc' ? '시위에 달이 걸리길래 쏴 봤어. 저쪽 칼에서 해가 뜨더라.' :
    '집에 오는 길에 자꾸 손이 들리더라. 둘이 인사하나 봐.';
  if (r.slot==='a' && !r.count) return '옷을 갈아입는데 주머니에서 엿이 나왔어. 다음에도 한 번만 더 바꿔 입자.';
  if (r.slot==='a') return r.grainUsed && r.grain==='fightGauge' ? '옷이 가벼워서 먼저 뛰었어. 신발은 놓고 갈 뻔했네.' :
    '여기 푹 들어간 데 있지? 네가 이걸 안 줬으면 내 옆구리였어.';
  if (r.cls==='cav') return '말이 이걸 좋아해. 아까부터 줄곧 네 쪽에 고개를 숙이잖아.';
  if (r.cls==='mon') return '손잡이에 손가락 자국이 딱 맞더라. 우리 손 한번 대 볼래?';
  if (r.cls==='fly') return '하늘에서 떨어뜨릴까 봐 손에 묶었거든. 잠깐만, 이 매듭 좀 풀어 줘.';
  if (r.cls==='arc') return '네가 손잡이에 파 둔 눈금 말이야. 나도 옆에 한 줄 그었어.';
  return '손에 안 맞을 줄 알았는데. 봐, 다 끝났는데도 쥐고 있잖아.';
}
DS.relayResult=function (r) {
  if (!r || !(r.count || r.grainUsed || r.linked)) return '';
  var g=DS.gear(r.gear), esc=DS.ui.esc;
  return '<div class="fc-recap kit-reply">'+DS.iconHtml('gear',g.id,{size:32})+
    '<div><div class="fc-meta"><b>'+esc(r.from)+' → '+esc(r.to)+'</b><strong>'+esc(g.name)+(r.linked?' · '+r.linked:'')+
    '</strong></div><div class="fc-line">“'+esc(reply(r))+'”</div></div></div>';
};

DS.relayDraw=function (v,g) {
  var k=v.sim.relayLight, a=v.vu[k.a], b=v.vu[k.b];
  if (k.t==null) k.t=v.time;
  var t=(v.time-k.t)/1.3;
  if (t>=1 || !a || !b || a.u.dead || b.u.dead || v.calmN || DS.cineMode()==='off') { v.sim.relayLight=null; return; }
  var x=a.x*16+8, y=a.y*16+12, dx=(b.x-a.x)*16, dy=(b.y-a.y)*16;
  g.save();g.globalAlpha*=Math.min(1,t*6,(1-t)*3);
  g.strokeStyle='#fff0be';g.lineWidth=.75;g.beginPath();g.moveTo(x,y);
  g.quadraticCurveTo(x+dx/2,y+dy/2+14,x+dx,y+dy);g.stroke();
  for (var i=0;i<2;i++) {
    var f=(1-Math.cos(Math.PI*t))/2;
    if (k.armor) f=Math.min(.43,f);
    if (i) f=1-f;
    g.save();g.translate(x+dx*f,y+dy*f+28*f*(1-f));
    g.fillStyle=i?'#8cf4ff':'#ffda76';g.lineWidth=1;g.strokeStyle='#2a1f33';g.beginPath();
    if (k.armor) {
      g.moveTo(-3,-3);g.lineTo(3,-3);g.lineTo(3,1);g.lineTo(0,4);g.lineTo(-3,1);g.closePath();
    } else {
      g.arc(0,0,3.6,0,Math.PI*2);
      if (i) { g.moveTo(3,0);g.arc(1,0,2,0,Math.PI*2,true); }
    }
    g.fill();g.stroke();g.restore();
  }
  g.restore();
};
})();






var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var U = DS.ui; if (!U || typeof document === 'undefined') return;
var W = DS.WI || {}, G = DS.G, esc = U.esc, A = U.A;
function calm() { return !!(U.calm && U.calm()); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function lookOf(w, px) { var nm = DS.dressName(DS.lookName(w.cls, 6), { x: w.look && w.look.sx === 'f' ? 'f' : 'm' }); return U.sprTag(DS.wiDressAdd ? DS.wiDressAdd(nm, w.id, false) : nm, '', px || 3); }

DS.START_DRAW = { cards: 20, first: 55, last: 430, hold: 520, guard: 500 };
function reelOf(w, n) {
  var pool = (DS.wiStartPool ? DS.wiStartPool(w.cls) : []).filter(function (x) { return x.id !== w.id; }), out = [], i, j, t;
  for (i = pool.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  for (i = 0; i < n - 1 && pool.length; i++) out.push(pool[i % pool.length]);
  out.push(w);
  return out;
}

function gapOf(i, n) { var P = DS.START_DRAW, k = n > 1 ? i / (n - 1) : 1; return Math.round(P.first + (P.last - P.first) * k * k * k); }
DS.startDrawGap = gapOf;
DS.START_REDRAW = 10;      // 5.67.0 (주인 요청): 첫 영웅을 다시 뽑을 수 있는 횟수

DS.startDraw = function (s, id, cb, opt) {
  opt = opt || {};
  var done = function () { if (cb) { var f = cb; cb = null; f(); } };
  var w = W[id]; if (!s || !w) return done();
  if (((G.quiet || DS.startDrawOff) && !DS.startDrawForce) || mode() === 'off') return done();      // startDrawOff: 예전 시험이 도입으로 바로 넘어가게 하는 손잡이
  var cm = calm(), P = DS.START_DRAW, cls = DS.CLASSES[w.cls] || {}, reel = cm ? [w] : reelOf(w, mode() === 'short' || opt.again ? 9 : P.cards), n = reel.length;
  var pool = DS.wiStartPool ? DS.wiStartPool(w.cls).length : n, work = DS.wbWorkOf ? DS.wbWorkOf(w.id) : null;
  var from = work && work.work ? work.work : w.era ? w.era.rg + ' · ' + w.era.age : '';
  var ult = DS.SKILLS && DS.SKILLS['w_' + w.id] ? DS.SKILLS['w_' + w.id].name : '', trait = DS.wiTrait ? DS.wiTrait(w.id) : '';

  var mate = work && work.duo ? work.ids.filter(function (x) { return x !== w.id; })[0] : null;      // 5.44.0: 단짝이면 짝의 이름을 알려 준다
  var bond = mate && DS.WI[mate] ? '<p class="sds sdbond">' + esc(work.work) + '의 단짝 ' + esc(DS.WI[mate].n) + ' · 둘이 만나면 인연이 맺어진다</p>' :
    work && work.ids && work.ids.length ? '<p class="sds sdbond">' + esc(work.work) + '의 위인 ' + work.ids.length + '명 · ' + (work.need || 3) + '명이 모이면 인연이 맺어진다</p>' : '';
  var lines = '', rays = '', sparks = '', k;
  for (k = 0; k < 18; k++) lines += '<i style="--i:' + k + '"></i>';
  for (k = 0; k < 12; k++) rays += '<i style="--i:' + k + '"></i>';
  for (k = 0; k < 16; k++) sparks += '<i style="--i:' + k + ';--x:' + ((k * 37) % 100) + ';--d:' + (2.2 + (k % 5) * 0.5) + 's"></i>';
  var cards = reel.map(function (x, i) { return '<div class="sdcard' + (i === n - 1 ? ' last' : '') + '" data-i="' + i + '"><i class="sdpor">' + lookOf(x, 5) + '</i><b>' + esc(x.n) + '</b></div>'; }).join('');
  var html = '<div class="sdraw' + (cm ? ' calm' : '') + '" role="dialog" aria-label="' + esc('맹주가 정해진다. ' + w.n) + '" style="--fc:' + (DS.FLAG[w.cls] || '#ffb84a') + '">' +
    '<div class="sdsky"></div><div class="sdlines" aria-hidden="true">' + lines + '</div><div class="sdsparks" aria-hidden="true">' + sparks + '</div>' +
    '<p class="sdhd"><b>' + esc(cls.name || '') + '</b>의 위인 ' + pool + '명 가운데 한 사람</p>' +
    '<div class="sdreel" aria-hidden="true">' + cards + '</div>' +
    '<div class="sdflash" aria-hidden="true"></div><div class="sdring" aria-hidden="true"></div>' +
    '<div class="sdwin" hidden><p class="sdwh">맹주가 정해졌다</p><div class="sdbig"><span class="sdrays" aria-hidden="true">' + rays + '</span>' + lookOf(w, 8) + '</div>' +
    '<small class="sdt">' + esc(w.t) + '</small><b class="sdn">' + esc(w.n) + '</b><q class="sdq">' + esc(w.q) + '</q>' +
    '<p class="sds">' + esc((cls.name || '') + (from ? ' · ' + from : '')) + '</p>' +
    (ult ? (DS.skillHall ? '<button type="button" class="sds sdu sdpeek" data-sdpeek><span>필살기 「' + esc(ult) + '」</span><b>미리 보기</b></button>' : '<p class="sds sdu">필살기 「' + esc(ult) + '」</p>') : '') +      // 5.47.0: 누르면 그 필살기를 바로 본다 (기술 구경 · skillhall.js)
    (DS.SECOND[w.id] ? '<p class="sds sdp">2단 고유기 · ' + esc(DS.SECOND[w.id].name) + '</p>' : '') +
    (trait ? '<p class="sds sdtr">특색 · ' + esc(trait) + '</p>' : '') + bond +
    '<div class="sdbtn">' + (opt.redo ? '<button type="button" class="btn sdre" data-sdre' + (opt.left > 0 ? '' : ' disabled') + '><b>다시 뽑기</b><small>' + (opt.left > 0 ? opt.left + '번 남음' : '다 썼다') + '</small></button>' : '') +
    '<button type="button" class="btn gold wide sdgo" data-sdgo>함께 간다</button></div></div>' +
    '<small class="sdtap">누르면 바로 본다</small></div>';
  var o = U.overlay(html, 'modal sdrawov'), root = o.querySelector('.sdraw'), t0 = performance.now(), tm = 0, at = -1, shown = false, prev = '';
  U.hydrate(o);
  try { if (DS.Audio && DS.Audio.bgm) DS.Audio.bgm('firstday'); } catch (x) {}
  var cardEls = Array.prototype.slice.call(o.querySelectorAll('.sdcard'));
  function show(i) {
    if (at >= 0 && cardEls[at]) cardEls[at].classList.remove('on');
    at = i; var el = cardEls[i]; if (!el) return;
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  }
  function reveal() {
    if (shown || !o.isConnected) return; shown = true; clearTimeout(tm);
    show(n - 1); root.classList.add('hit');
    A('slam'); setTimeout(function () { if (o.isConnected) A('rare'); }, cm ? 0 : 160);
    setTimeout(function () {
      if (!o.isConnected) return;
      root.classList.add('won'); var win = o.querySelector('.sdwin'); win.hidden = false; A('swell');
      var tap = o.querySelector('.sdtap'); if (tap) tap.hidden = true;
      try { var b = o.querySelector('[data-sdgo]'); if (b) b.focus({ preventScroll: true }); } catch (x) {}
    }, cm ? 0 : P.hold);
  }
  function step(i) {
    if (shown || !o.isConnected) return;
    if (i >= n - 1) return reveal();
    show(i); A(i % 2 ? 'coinTick' : 'flip');
    tm = setTimeout(function () { step(i + 1); }, gapOf(i, n));
  }
  function end() { if (!o.isConnected) return; clearTimeout(tm); o.close(); }
  o.onclose = function () { clearTimeout(tm); done(); };
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-sdgo]')) { A('ok'); end(); return; }
    var re = e.target.closest('[data-sdre]');
    if (re) {      // 이 장면을 닫고 (도입으로 넘기지 않고) 새로 뽑은 장면을 연다
      if (re.disabled || !(opt.left > 0) || !cb) return;
      A('flip'); var keep = cb; cb = null; re.disabled = true; end();
      if (!opt.redo()) keep();
      return;
    }
    var pk = e.target.closest('[data-sdpeek]');
    if (pk) { A('tap'); pk.classList.add('seen'); try { o.sdPeek = DS.skillHall(w.id); } catch (x) { if (DS.DEBUG) throw x; } return; }      // 장면은 그대로 두고 그 위에 연다. 닫으면 이 장면으로 돌아온다
    if (!shown && (performance.now() - t0 >= P.guard || DS.startDrawForce)) reveal();
  });
  o.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { if (!shown) { e.preventDefault(); reveal(); } } });
  o.sdReveal = reveal; o.sdEnd = end; o.sdId = w.id;
  if (cm) reveal(); else tm = setTimeout(function () { step(0); }, opt.again ? 260 : 650);
  return o;
};

DS.startDrawEnd = function () { var o = document.querySelector('.sdrawov:not(.ghost)'); if (o && o.sdEnd) { o.sdEnd(); return true; } return false; };
DS.startDrawReveal = function () { var o = document.querySelector('.sdrawov:not(.ghost)'); if (o && o.sdReveal) o.sdReveal(); };
})();



(function () {
'use strict';
var DS = globalThis.DS;
function areaAttack(S) {
  return !!(S && S.tg === 'tile' && S.rng && !S.item && S.side !== 'ally' && !S.leap &&
    /^(r[123]|cross|ring)$/.test(S.area) && S.eff && S.eff.some(function (e) { return e.t === 'dmg'; }) &&
    !S.give);
}
DS.windSkill = function (u, S) { return u && !u.dead && !u.arena && u.side === 'ally' && areaAttack(S); };
function enemy(v) { return v && v.side === 'enemy' && !v.dead && !v.gone && !v.veil; }
function sample(s, u, S, x, y) {
  var tiles = s.areaTiles(u, S, x, y), foes = s.victims(u, S, tiles).filter(enemy);
  return { x:x, y:y, tiles:tiles, ids:foes.map(function (v) { return v.id; }) };
}

DS.windGround = function (s, u, S, pt) {
  var a = sample(s, u, S, pt.x, pt.y), d = DS.fpTile(pt.x, pt.y, u);
  a.near = d < S.rng[0]; a.far = d > S.rng[1];
  return a;
};
DS.windPlan = function (s, u, S, v) {
  if (!enemy(v) || !DS.windSkill(u, S)) return null;
  var r = S.area === 'r1' ? 1 : S.area === 'r2' ? 2 : 3, hi = S.rng[1], best, bd, bs;
  if (DS.fpDist(u, v) > hi + r) return null;

  s.diamond(u.x, u.y, hi).forEach(function (p) {
    var x = p[0], y = p[1], d = DS.fpTile(x, y, v);
    if (d > r || DS.fpTile(x, y, u) < S.rng[0]) return;
    var a = sample(s, u, S, x, y);
    if (a.ids.indexOf(v.id) < 0) return;

    var sleep = v.aggro && a.ids.some(function (id) { return !s.byId[id].aggro; }) ? 1 : 0;
    if (!best || sleep < bs || (sleep === bs && (a.ids.length > best.ids.length || (a.ids.length === best.ids.length && d < bd)))) {
      best = a; bd = d; bs = sleep;
    }
  });
  if (!best) return null;
  best.mark = v.id;
  return best;
};


DS.windUlt = function (s, u, S) {
  if (!DS.windSkill(u, S) || !S.ult) return null;
  var pick = u.order && u.order.t === 'attack' && u.order.tid, foes = s.live('enemy').filter(enemy);
  var live = foes.filter(function (v) { return v.aggro || v.id === pick; });
  if (live.length || u.auto) foes = live;
  function rank(v) { return v.id === pick ? 0 : v.role === 'boss' ? 1 : 2; }
  foes.sort(function (a, b) { return rank(a) - rank(b) || DS.fpDist(a, u) - DS.fpDist(b, u); });
  var best;
  for (var i = 0; i < foes.length; i++) {
    var a = DS.windPlan(s, u, S, foes[i]);
    if (!a) continue;
    if (!best || a.ids.length > best.ids.length) best = a;
    if (rank(foes[i]) < 2) break;
  }
  return best ? { target:{ x:best.x, y:best.y, wind:best.mark }, ids:best.ids, label:best.ids.length + '명' } : null;
};
var words = {
  sejong:'“저기 빈칸이 보이느냐? 거기다 점 하나만 찍어 보자.”',
  jeongyakyong:'“밧줄 값은 제가 내지요. 돌 밑에 서 계시면 약값은 못 냅니다.”',
  davinci:'“잠깐만. 저렇게 모여 있는 꼴은 그려 둬야 해.”',
  newton:'“사과나무를 베어 버렸군. 그래도 떨어질 건 많은데.”',
  jeonwoochi:'“앞줄 양반, 뒤에 계신 분 좀 불러 주시오. 부적이 한 장뿐이라.”',
  wanggeon:'“배를 댈 자리는 저긴데, 다들 마중을 저리 나와서야.”',
  napoleon:'“해가 눈부시다고? 그럼 우리 뒤에 두면 되겠군.”',
  gwonyul:'“돌이 떨어졌다고? 그럼 저쪽에 쌓인 걸 도로 받아 오게.”',
  curie:'“표본은 하나면 됩니다. 따라오신 분들은 왜 따라오셨죠?”'
};
DS.windTip = function (S) {
  if (!areaAttack(S) || !S.ult) return '';
  return (words[S.wi] ? words[S.wi] + ' ' : '') +
    '적을 먼저 누르면 그 적과 곁의 무리를 함께 노립니다. 따로 고르지 않으면 닿는 보스, 그다음은 가장 많이 맞힐 자리를 찾습니다.';
};
})();



(function () {
'use strict';
var DS = globalThis.DS;
function actor(u) { return !!(u && !u.dead && u.role === 'cmd' && u.side === 'ally' && !u.arena); }
function foe(v) { return !!(v && v.side === 'enemy' && !v.veil && !v.gone && !v.dead); }
function windowOfHit() { return (DS.BAL.combo && DS.BAL.combo.win) || 3; }
DS.duetStart = function (s, sc) {
  if (!sc || sc.pit || sc.stand || s.mode !== 'scn' || s.expRound) return;
  s.duet = { sc:sc.id, last:{}, next:0 };
};

DS.duetCall = function (s, u, o) {
  var d = s.duet;
  if (!d || !actor(u)) return;
  var id = o && (o.t === 'attack' ? o.tid : o.t === 'skill' && DS.SKILLS[o.id] && !DS.SKILLS[o.id].ult ? o.tid || o.wind : null);
  d.call = d.open = d.link = null;
  if (id && foe(s.byId[id])) d.call = { a:u.id, id:id, order:o };
};
function partner(s,u) {
  var d = s.duet, p = d && d.open;
  if (!p || p.sent || p.end < s.t || p.a === u.id || !actor(u) || !u.auto || u.order || u.rsv || u.rsvU ||
      u.evadeAim || u.holdT > s.t || u.casting || s.result || !actor(s.byId[p.a])) return null;
  var v = s.byId[p.id];
  return foe(v) && v.aggro && !s.dz.ally[u.y*s.w+u.x] ? v : null;
}
DS.duetTarget = function (s,u,old,S) {
  var v = partner(s,u);
  if (!v || !old || old === v) return old;
  var dist = DS.fpDist(u,v);
  if (!S) return dist >= u.rng[0] && dist <= s.reach(u) ? v : old;

  if (S.ult || S.item || S.ride || S.dash || S.leap || S.back || !S.rng || S.side === 'ally' || !S.eff || !S.eff[0] || S.eff[0].t !== 'dmg' ||
      S.eff.some(function (e) { return e.t === 'push' || e.t === 'pull' || e.t === 'blink'; })) return old;
  if (S.tg === 'enemy' && !S.area && foe(old)) return dist >= S.rng[0] && dist <= S.rng[1] ? v : old;
  if (!DS.windSkill(u,S)) return old;

  var plan = DS.windPlan(s,u,S,v);
  if (!plan || plan.ids.some(function (id) { return !s.byId[id].aggro; })) return old;
  var near = DS.fpNear(old,u.x,u.y);
  return plan.ids.length >= s.victims(u,S,s.areaTiles(u,S,near.x,near.y)).length ? {x:plan.x,y:plan.y} : old;
};
function record(s,a,b,v,e,kind,rank,start,first) {
  var d = s.duet, best = d.best;
  var m = { a:a.id, b:b.id, id:v.id, k:kind, rank:rank, t:s.t, start:start, first:first, event:e, ax:a.x, ay:a.y, bx:b.x, by:b.y, x:v.x, y:v.y };
  if (!best || s.t - best.start > 54 || rank > best.rank || (rank === best.rank && (kind === 'call' || e.v > best.event.v))) d.best = m;
  if (s.t >= d.next || (kind === 'call' || rank===7) && s.t >= d.next - 4) {
    d.flash = m; d.next = s.t + 7;
  }
}

DS.duetCover=function (s,u,p,v,e,k) {
  record(s,u,p,v,e,k,7,s.t);
  if (s.duet.best.event===e) s.duet.best.help=true;
};
DS.duetHit = function (s,u,v,e,skill) {
  if (actor(v) && foe(u) && e.v>0 && !/^(poison|burn|reflect)$/.test(e.type)) {
    var hurt=s.duet.hurt || (s.duet.hurt={});
    hurt[v.id]={id:u.id,until:u.prov};
  }
  if (!actor(u) || !foe(v) || e.v <= 0 || /^(poison|burn|reflect)$/.test(e.type)) return;
  var d = s.duet, call = d.call, p = d.open, prev = d.last[v.id], span = windowOfHit();
  var reply = p && p.id === v.id && p.a !== u.id && p.end >= s.t && actor(s.byId[p.a]);
  if (reply) {
    record(s,s.byId[p.a],u,v,e,'call',6,p.t,p.v); d.open = null;
  } else if (prev && prev.a !== u.id && s.t - prev.t <= span && actor(s.byId[prev.a])) {
    var caught = u.hp <= u.mhp * 0.3 || s.byId[prev.a].hp <= s.byId[prev.a].mhp * 0.3;
    record(s,s.byId[prev.a],u,v,e,caught ? 'tight' : v.role === 'boss' ? 'boss' : 'pair',
      caught ? 4 : v.role === 'boss' ? 3 : v.hp <= 0 ? 2 : 1,prev.t,prev.v);
  }
  d.last[v.id] = {a:u.id,t:s.t,v:e.v};
  if (call && call.a === u.id && call.id === v.id && (u.order === call.order || call.until >= s.t)) {

    var c=v.cmb;
    if (skill && call.order.t==='skill' && call.order.id===skill && c && c.by===u.id && c.t===s.t) {
      d.link={id:v.id,c:c};
      if (call.order.link && c.n>call.order.link.n) d.reply={from:c.from,by:c.by,sk:skill,mark:!!v.st.mark};
    }
    d.call = null;
    if (v.hp > 0) d.open = {a:u.id,id:v.id,t:s.t,v:e.v,end:s.t+span};
  }
};

DS.duetHeal = function (s,u,v,e) {
  if (actor(u) && actor(v) && u !== v && e.v > 0 && v.hp - e.v <= v.mhp * 0.4) record(s,u,v,v,e,'aid',5,s.t);
};



var lines = {
  prayer:[
    ['허 의원, 등에도 눈이 달렸소?', '난 분명 속으로만 자넬 불렀는데.', '스님, 관세음 다음이 저였어요.'],
    ['오늘은 허 의원 이름 안 불렀소.', '그런데 어찌 알고 왔소?', '염주 소리가 딱 멎더군요.']
  ],
  clinic:[
    ['허 의원, 이 등불은 얼마요?', '돈도 안 받고 내 일까지 한다고?', '스님도 한 번쯤은 늦잠을 주무셔야죠.'],
    ['새벽 종 치는 법은 아시오?', '온 마을이 한밤에 깼다던데.', '세 번이었군요. 전 세 시인 줄…']
  ],
  answer:[
    ['내가 맞은 건 어떻게 봤어?', '등 돌리고도 어떻게 알았어?', '네가 아프면 꼭 내 이름부터 부르잖아.'],
    ['이번엔 안 불렀는데도 오네.', '어떻게 알았어? 입도 안 열었어.', '네가 조용하면 큰일 난 거지.']
  ],
  lamp:[
    ['불빛 안에선 칼 소리가 빗소리 같아.', '어젯밤엔 비가 오길 기다렸어.', '잠이 안 오면 등불을 빌려줄게.'],
    ['불 끄지 마. 아직 여기 있어.', '나 때문에 밤새 켜 뒀어?', '덕분에 밀린 편지 다 썼다.']
  ],
  pulse:[
    ['세 번째엔 나도 숨이 돌아오더라.', '하나, 둘… 어제 그 호흡 맞아?', '셋에 내쉬거라. 얼굴이 벌겋다.'],
    ['내 맥은 왜 네 주먹에서 뛰어?', '오늘은 내가 박자 짚어 줄까?', '좋지. 어제부터 손이 떨려서 말이다.']
  ],
  thread:[
    ['남의 기운이라 그런가. 입맛이 돌아.', '아침에 두 그릇 먹었어. 혹시 그거…', '그건 그냥 네 식탐이야.'],
    ['그 실, 끊어지는 줄 알았어.', '어제 손에 이 자국은 뭐야?', '네가 안 놓는 통에 매듭을 지었지.']
  ],
  bowking:[
    ['흰 깃은 전하 뒤로만 쏘겠습니다.', '전하, 어젠 왜 자꾸 뒤를 보셨습니까?', '흰 깃이 보여서. 내가 너무 앞에 나갔지?'],
    ['전하. 흰 깃을 다 썼습니다.', '오늘은 검은 깃밖에 없습니다.', '…오늘은 네 뒤에서 가마.'],
    ['오늘은 한 발도 안 쐈습니다.', '오늘도 제 뒤에 숨으시렵니까?', '숨다니. 네 등을 지킨 게 누구더라?']
  ],
  sejong:[
    ['내가 손을 들면 한 발. 알겠느냐?', '어젠 왜 안 쏘았느냐?', '전하, 재채기하시는 줄 알았습니다.'],
    ['신호를 한 글자로 정했다. 쏴.', '깃발 글씨가 좀 작으냐?', '쏘라는 건지 쑤시라는 건지…']
  ],
  jumong:[
    ['화살 하나 빌려줘. 마지막 거였어.', '어제 빌린 한 발, 여기 있어.', '내가 쏴 볼래. 활도 좀 빌려줘.'],
    ['내 활, 품에 안고 잤어?', '오늘은 네가 쏴 볼래?', '응. 내 뒤에 좀 서 줘. 많이 떨려.']
  ],
  arc:[
    ['네 소매도 같이 꿰맸어. 미안.', '어제 꿰맨 데 괜찮아?', '오늘은 걷어 왔어. 양쪽 다.'],
    ['화살 깃에 네 이름을 써 놨어.', '이렇게 작게 써도 보여?', '응. 네 이름도 써. 같이 돌아오자.']
  ],
  cav:[
    ['얘가 네 휘파람에만 달려가.', '대체 무슨 수를 쓴 거야?', '당근. 네 주머니에도 넣어 뒀어.'],
    ['당근 먹고 나더니 날 자꾸 물어.', '내 장갑에 이빨 자국 좀 봐.', '내 몫도 줄게. 손은 꼭 펴고 줘.']
  ],
  mag:[
    ['네 눈썹은 원래 그랬나?', '내가 눈썹 한쪽 그려 줄까?', '차라리 이쪽도 태워 줘. 똑같이.'],
    ['눈썹 그릴 먹 구해 왔어.', '어때, 거울 좀 볼래?', '비뚤어졌어. 오른쪽만 부탁해.']
  ],
  mar:[['악! 신호보다 발이 빨랐습니다!', '악! 이번엔 발을 보십시오!', '알았어. 장화에 끈부터 묶자.']],
  leadmar:[['뒤에서 부르니까 좀 듣지?', '나 목이 다 쉬었어.', '악! 오늘은 작은 소리도 듣겠습니다!']],
  medicine:[
    ['허 의원. 이 탕약은 무슨 맛인가?', '꿀을 한 술만 타 주면 안 되겠나?', '전하. 어제 세 술 타 드렸습니다.'],
    ['오늘 약은 달구나. 솜씨가 늘었어.', '그 약 한 그릇 더 주게.', '그건 식혜입니다. 약은 여기 있고요.'],
    ['의원도 가끔은 앓겠지.', '오늘은 내가 맥을 짚어 주마.', '…그럼 잠시 손을 빌리겠습니다.']
  ],
  aid:[
    ['이거… 네 혼례 때 쓰던 비단 아냐?', '나 이거 빨아 왔어.', '붕대로 쓴 걸 또 쓰게? 그냥 가져.'],
    ['이번엔 왜 멀쩡한 손도 감아?', '이 손까지 감으면 칼은 누가 쥐어?', '내가 쥘게. 넌 내 소매나 잡고 걸어.']
  ],
  tight:[
    ['아까 네 숨소리가 뚝 끊겨서.', '한 번만 이름 불러 봐.', '여기 있어. 오늘도 대답할게.'],
    ['오늘은 네가 날 불렀네.', '내 이름, 한 번 더.', '돌아오면 질리도록 불러 줄게.']
  ],
  boss:[
    ['방금 네 뒤에 숨은 거 들켰어?', '이번엔 네가 앞장설 거지?', '응. 대신 어제처럼 내 허리띠는 놓고.'],
    ['내가 끝내면 한턱낸다며.', '내가 먹고 싶은 건 좀 비싼데.', '살아만 와. 가게를 통째로 사 줄게.']
  ],
  pair:[
    ['너도 왼손잡이였어?', '우리 또 팔꿈치 부딪히겠는데.', '이쪽에 서. 빈 쪽은 내가 볼게.'],
    ['몰래 나랑 보폭 맞추지?', '나 걸음 느린 거 어떻게 알았어?', '네 발에 물집 잡힌 것도 알아. 업혀.'],
    ['방금 내 이름 불렀어?', '아무도 그렇게 불러 준 적 없어서.', '내가 처음이야? 한 번 더 불러 줄까?']
  ]
};
var titles = {answer:'내 이름을 부르면',lamp:'우산이 된 등불',pulse:'셋에 내쉬어',thread:'손에 감은 실',call:'내 등은 네가', aid:'놓지 않은 손', tight:'한 발 늦었더라면', boss:'거인의 그늘', pair:'같은 곳을 보다'};
function cast(s,n) {
  var ch = s.chars && s.chars[n];
  if (!ch || ch.down || ch.vac || !s.party || s.party.indexOf(ch.id) < 0) return null;
  var who = DS.bearer(s,ch,1);
  if (!who) return null;
  var wi = DS.wiOf(who), id = n === s.hero ? ch.pid : who.id;
  if (id == null) return null;
  return {key:(n === s.hero ? 'h' : 'm') + id + '/' + wi, name:DS.charName(ch,s), wi:wi, cls:ch.cls};
}
function script(a,b,k) {
  if (b.cls === 'mar') return 'mar';
  if (a.cls === 'mar') return 'leadmar';
  if (a.wi==='heojun' && b.wi==='seosan') {
    if (k==='answer') return 'prayer';
    if (k==='lamp') return 'clinic';
  }
  if (k==='answer' || k==='lamp' || k==='pulse' || k==='thread') return k;
  if (k === 'aid' && a.wi === 'heojun' && b.wi === 'sejong') return 'medicine';
  if (k === 'aid' || k === 'tight') return k;
  if (a.wi === 'sejong' && b.wi === 'jumong') return 'bowking';
  if (b.wi === 'sejong' || b.wi === 'jumong') return b.wi;
  if (k === 'boss') return k;
  return /^(mag|arc|cav)$/.test(b.cls) ? b.cls : 'pair';
}
function valid(m) {
  return m && Number.isSafeInteger(m.a) && Number.isSafeInteger(m.b) && m.a !== m.b &&
    typeof m.ap === 'string' && m.ap.length < 96 && typeof m.bp === 'string' && m.bp.length < 96 &&
    Number.isSafeInteger(m.g) && typeof m.key === 'string' && Object.prototype.hasOwnProperty.call(lines,m.key) &&
    Number.isInteger(m.i) && m.i >= 0 && m.i < lines[m.key].length;
}
DS.duetClean = function (s) {
  var m = s.duetStory;
  if (!valid(m)) delete s.duetStory;
  else s.duetStory = {a:m.a,b:m.b,ap:m.ap,bp:m.bp,g:m.g,key:m.key,i:m.i};
};
DS.duetWin = function (g) {
  var s = g.save, sim = g.sim, d = sim && sim.duet, old = s.duetStory;
  if (!d) return;
  delete s.duetStory;
  if (!d.best || d.best.start < sim.t - 60 || DS.battleLoss(g) || (g.lineageQ || []).some(function (e) { return e && e.t === 'death'; })) return;
  var m = d.best, u = sim.byId[m.a], v = sim.byId[m.b];
  if (!actor(u) || !actor(v)) return;
  var a = cast(s,u.ch), b = cast(s,v.ch);
  if (!a || !b) return;
  var key = script(a,b,m.k), gen = DS.egGen(s);
  var i = valid(old) && old.ap === a.key && old.bp === b.key && old.key === key && old.g === gen ? (old.i + 1) % lines[key].length : 0;
  s.duetStory = {a:u.ch,b:v.ch,ap:a.key,bp:b.key,g:gen,key:key,i:i};
  d.feature = {title:titles[m.k], a:a.name, b:b.name, first:m.first, say:lines[key][i][0]};
  if (m.help) d.feature.help=true;
};
DS.duetGate = function (s, sc) {
  var m = s.duetStory;
  if (!valid(m) || !sc || sc.pit || sc.stand || m.g !== DS.egGen(s) || s.opt && s.opt.bark === false) return '';
  var a = cast(s,m.a), b = cast(s,m.b);
  if (!a || !b || a.key !== m.ap || b.key !== m.bp) return '';
  var q = lines[m.key][m.i], esc = DS.ui.esc;
  return '<div class="duet-walk"><div><b>' + esc(b.name) + '</b>' + q[1] + '</div><div><b>' + esc(a.name) + '</b>' + q[2] + '</div></div>';
};


DS.duetTrail = function (g,p,a,b,v,heal,size,lite) {
  if (p < 0 || p >= 1) return;
  var gold = '#ffce68', blue = heal ? '#74ffb6' : '#5ef4ff';
  g.save();
  g.translate(v.x,v.y);
  g.scale(size,size);
  g.lineCap = 'round';
  function trace(u,side,col) {
    var x = (u.x-v.x)/size, y = (u.y-v.y)/size, length = Math.hypot(x,y);
    if (length < 1) return;
    var bend = side * Math.min(13,length*0.28);
    g.save(); g.rotate(Math.atan2(y,x));
    var tip = Math.min(1,0.35+p*4), tail = Math.max(0,p*1.45-0.25);
    for (var j=lite ? 1 : 0; j<2; j++) {
      g.globalAlpha = (1-p)*(j ? 0.98 : 0.27);
      g.strokeStyle = col; g.lineWidth = j ? 1.05 : 3.8; g.beginPath();
      for (var k=0; k<=12; k++) {
        var t = tail + (tip-tail)*k/12;
        g.lineTo(length*(1-t),4*bend*t*(1-t));
      }
      g.stroke();
    }
    g.restore();
  }
  trace(a,1,gold); trace(b,-1,blue);
  g.rotate(-0.18);
  for (var i=0; i<8; i++) {
    g.rotate(Math.PI/4);
    var r = 1 + 11*p, l = (i%2 ? 8 : 14)*(1-p);
    g.globalAlpha = (1-p)*0.95;
    g.fillStyle = i%2 ? blue : gold;
    g.beginPath(); g.moveTo(r*0.5,0); g.lineTo(r+2,1.2); g.lineTo(r+l,0); g.lineTo(r+2,-1.2); g.fill();
  }
  g.restore();
};
DS.duetDraw = function (view,g) {
  var d = view.sim.duet, m = d.flash;
  if (DS.cineMode() === 'off') return;
  var s = view.sim, p0 = d.open, target = p0 && view.vu[p0.id];

  if (target && p0.end >= s.t && !s.result && foe(target.u) && actor(s.byId[p0.a])) {
    var gap = view.calmN ? 10 : 8 + 4 * (p0.end-s.t) / windowOfHit();
    g.save(); g.translate(target.x*16+8,target.y*16+6);
    g.lineWidth=1.25; g.lineJoin='round';
    for (var j=0;j<2;j++) {
      g.strokeStyle=j ? '#74f4ff' : '#ffcf68';
      g.beginPath(); g.moveTo(-gap-3,-3); g.lineTo(-gap,0); g.lineTo(-gap-3,3); g.stroke();
      g.rotate(Math.PI);
    }
    g.restore();
  }
  if (!m || view.calmN) return;
  if (view.duetMoment !== m) {
    view.duetMoment = m; view.duetAt = view.time;
    if ((m.help || m.k === 'call' || m.k === 'aid') && !DS.G.quiet && !s.result) {
      DS.Audio.sfx('star');
      var sv=DS.G.save, mate=s.byId[m.k==='aid' ? m.a : m.b], ch=mate && sv.chars[mate.ch];
      if (ch && !mate.dead && (!sv.opt || sv.opt.bark !== false) && view.bark && !(view.barks && view.barks.length) &&
          !(view.duetSpoke > view.time)) {
        var voice = {mar:'악! 뒤를 맡겠습니다!',arc:'깃을 봐!',mag:'숙여!',cav:'길 좀 터 줘!',pike:'한 걸음만 더!',fly:'머리 위다!'};
        var reply={answer:'어떻게 봤어?',lamp:'불빛이 따뜻해.',pulse:'셋, 후우!',thread:'그 실 놓지 마!'};
        view.bark(mate.id,m.help ? (ch.cls==='mar'?'악! 살았습니다!':reply[m.k]) : m.k==='aid' ? '내 목소리 들려?' : voice[ch.cls] || '뒤는 내게 맡겨!',1.25);
        view.duetSpoke = view.time + 9;
      }
    }
  }
  var p = (view.time-view.duetAt)/0.62;
  if (p >= 1) return;
  function pos(id,x,y) {
    var u = view.vu[id];
    return {x:(u ? u.x : x)*16+8, y:(u ? u.y : y)*16+5};
  }
  DS.duetTrail(g,p,pos(m.a,m.ax,m.ay),pos(m.b,m.bx,m.by),pos(m.id,m.x,m.y),m.k==='aid',1,view.lite);
};
function portrait(btn,u,side) {
  var spr = DS.unitSprite(u), flip = side === 'right', opt = { bust:1, flip:flip };
  var name = DS.unitSpriteName ? DS.unitSpriteName(u) : spr[0];
  var src = DS.ART === 'new' && DS.artCanvas && DS.artCanvas(name,spr[1],opt);
  if (!src) src = DS.spriteCanvas(name,spr[1],{ hd:1, flip:flip });
  if (!src || !src.width) return;
  var cv = document.createElement('canvas');
  cv.width = src.width; cv.height = src.height;
  cv.getContext('2d').drawImage(src,0,0);
  cv.className = 'duet-' + side;
  btn.appendChild(cv);
  return cv;
}
DS.duetPortrait=portrait;
DS.duetCard = function (btn,sim,at,icon) {
  var d = sim.duet, m = d.best, f = d.feature, esc = DS.ui.esc;
  var talk = !(DS.G.save.opt && DS.G.save.opt.bark === false);
  btn.parentNode.classList.add('duet-result');
  btn.classList.add('duet-cut');
  if (!DS.calmFx() && !DS.fxLite() && DS.cineMode() !== 'off') btn.classList.add('duet-rise');
  btn.innerHTML = '<em>' + icon + '전장의 필름　' + at + '</em><strong>' + f.title + '</strong>' +
    '<div class="duet-cast"><div>' + esc(f.a) + '</div> × <div>' + esc(f.b) + '</div></div>' +
    (talk ? '<div class="duet-say">“' + f.say + '”</div>' : '');
  portrait(btn,sim.byId[m.a],'left'); portrait(btn,sim.byId[m.b],'right');
};
})();


(function () {
'use strict';
var DS=globalThis.DS;
var paths={
  mon_smite:['lamp','보호막','#ffda81'],
  cle_combo:['pulse','기 전하기','#83f2ca'],
  sha_drain:['thread','생기 나눔','#e5baff']
};
function on(s,u,id) {
  return !!(s && s.duet && s.mode==='scn' && u && !u.dead && u.role==='cmd' && u.side==='ally' &&
    !u.arena && u.skills && Object.prototype.hasOwnProperty.call(paths,id) && u.skills.indexOf(id)>=0);
}
DS.triageSkill=on;
function reach(s,u,id,v) {
  if (!v || v.dead || v.gone || v.veil || v.side!=='enemy' || !v.aggro || v._invT>s.t) return false;
  var r=DS.SKILLS[id].rng, d=DS.fpDist(u,v);
  return d>=r[0] && d<=r[1];
}

function patient(s,u) {
  var v=s._mendScan(u,4);
  return v && v.role!=='shade' && !v.gone ? v : null;
}
function motive(s,id,p,v) {
  var hit=p && s.duet.hurt && s.duet.hurt[p.id];
  if (hit && hit.id===v.id && hit.until>=s.t) return '되갚기';
  if (id==='mon_smite' && (v.tags.indexOf('undead')>=0 || v.tags.indexOf('demon')>=0)) return '신성 ×1.5';
  if (id==='sha_drain' && v.st.poison) return '중독 ×1.25';
  return '';
}

DS.triagePlan=function (s,u,id,lock) {
  if (!on(s,u,id) || s.result || s.leader!==u.id) return null;
  var p=patient(s,u), best=null, low=Infinity, why='', i,v;
  if (!p && !lock) return null;
  var us=lock ? [s.byId[lock]] : s.units;
  for (i=0;i<us.length;i++) {
    v=us[i];
    if (!reach(s,u,id,v)) continue;
    var r=motive(s,id,p,v), score=DS.fpDist(p || u,v)-(r==='되갚기'?100:r?50:0);
    if (score<low) { low=score; best=v; why=r; }
  }
  if (!best) return null;
  return {id:id, who:u.id, tid:best.id, aid:p && p.id, why:why || (id==='cle_combo'?'세 번':'공격')};
};
DS.triageValid=function (s,u,o) {
  if (!on(s,u,o.id) || s.result || s.leader!==u.id || !reach(s,u,o.id,s.byId[o.tid])) return false;
  return !o.aid || patient(s,u)===s.byId[o.aid];
};

function shield(v) { return v.buffs.shd ? v.buffs.shd.p : 0; }
DS.triageBeat=function (s,Q) {
  var u=Q.u, p=patient(s,u);
  if (!p || p===u || p.role!=='cmd') return null;
  return {p:p, hp:p.hp, sh:shield(p), start:s.ev.length, back:motive(s,Q.sk,p,Q.tgt)==='되갚기'};
};
DS.triageStory=function (s,Q,b) {
  var p=b.p, u=Q.u, hit, gave=false, lamp=Q.sk==='mon_smite';
  if (p.dead || u.dead || (lamp ? shield(p)<=b.sh : p.hp<=b.hp)) return;
  for (var i=b.start;i<s.ev.length;i++) {
    var e=s.ev[i];
    if (e.t==='hit' && e.by===u.id && e.id===Q.tgt.id && e.v>0) hit=e;
    if (e.t==='mend' && e.id===u.id && e.tid===p.id) gave=true;
  }
  if (gave && hit) DS.duetCover(s,u,p,Q.tgt,hit,b.back?'answer':paths[Q.sk][0]);
};

if (typeof document==='undefined') return;
var lit, bar;
DS.triageClear=function () {
  if (lit) { lit.classList.remove('giving'); lit.removeAttribute('data-give'); lit.removeAttribute('aria-description'); lit=null; }
  if (bar) { bar.remove(); bar=null; }
};
DS.triageShow=function (g,a,q) {
  var s=g.sim, f=q && s.byId[q.tid], p=q && s.byId[q.aid], path=paths[a.id];
  var chip=p && g.chipEls[p.id], key=q && [q.who,q.tid,q.aid,q.why,!!a.drag].join('/');
  a.help=q;
  if (g.view.aim) g.view.aim.help=q;
  if (a.hint===key && (!bar || bar.isConnected && (!lit || lit.isConnected))) return;
  DS.triageClear(); a.hint=key;
  if (!q) return;
  var esc=DS.ui.esc;
  if (chip) {
    lit=chip.el; lit.classList.add('giving'); lit.setAttribute('data-give',path[1]);
    lit.setAttribute('aria-description',f.name+' 공격, '+p.name+' '+path[1]);
  }
  bar=document.createElement('div'); bar.className='triage'; bar.setAttribute('role','status');
  bar.style.setProperty('--gift',path[2]);
  function face(v) {
    if (!v) return '';
    var spr=DS.unitSprite(v);
    return DS.ui.sprTag(esc(spr[0]),esc(spr[1] || ''),1.6,true);
  }
  bar.innerHTML=face(f)+'<div><small>'+q.why+'</small><b>'+esc(f.name)+'</b></div><i aria-hidden="true"></i>'+
    '<div><small>'+(p ? path[1]+' 예상' : '지원 없음')+'</small><b>'+esc(p ? p.name : '공격만')+'</b></div>';
  document.getElementById('bot').appendChild(bar); DS.ui.hydrate(bar);
  if (p) {
    var icon=DS.duetPortrait(bar,p,'right');
    if (icon) icon.className='px';
  }
};

DS.triageDraw=function (view,g,q) {
  var a=view.vu[q.who], b=view.vu[q.tid], c=view.vu[q.aid], col=paths[q.id][2];
  if (!a || !b) return;
  var near=DS.fpNear(b.u,a.u.x,a.u.y);
  function mark(v,color,help) {
    var x=(v.x+(help?0:near.x-v.u.x))*16+8,y=(v.y+(help?0:near.y-v.u.y))*16+7;
    var ax=a.x*16+8,ay=a.y*16+8;
    g.save();g.lineCap='round';
    for (var i=0;i<2;i++) {
      g.strokeStyle=i?color:'#101624'; g.lineWidth=i?1.1:2.6;
      if (a!==v) {
        g.beginPath();g.moveTo(ax,ay+4);
        g.quadraticCurveTo((x+ax)/2,(y+ay)/2+13,x,y+8);g.stroke();
      }
      g.beginPath();
      for (var j=0;j<4;j++) {
        var dx=j%2?-1:1,dy=j<2?-1:1;
        g.moveTo(x+dx*5,y+dy*9);g.lineTo(x+dx*9,y+dy*9);g.lineTo(x+dx*9,y+dy*5);
      }
      if (help) { g.moveTo(x-3,y+9);g.lineTo(x+3,y+9);g.moveTo(x,y+6);g.lineTo(x,y+12); }
      g.stroke();
    }
    g.restore();
  }
  mark(b,'#ff967d',false);if(c)mark(c,col,true);
};
})();


(function () {
'use strict';
var DS = globalThis.DS, slots = ['w','a'];
function first(s,sc) {
  return sc && !sc.pit && !sc.stand && sc.gen >= 2 && DS.egActive(s) && !DS.egPassOn(s) &&
    s.eg.gen === sc.gen && !DS.egDone(s);
}
function own(s,h,id) {
  var old = DS.hlOf(s,id);
  return old && old.hc === h.id ? old : null;
}
function fits(h,id) {
  var g = DS.gear(id);
  return g && DS.gearFits(h.cls,g) && DS.canEquip(h,id);
}

function reserved(s,h) {
  var held = DS.gbHeld(s);
  DS.gbHeldFor(s,h.id).forEach(function (id) { if (held[id]) held[id]--; });
  return held;
}
function spec(h,kit) { return DS.cmdSpec(Object.assign({},h,kit),true,h.ps); }
DS.homeKits = function (s,sc) {
  if (!first(s,sc)) return null;
  var h = s.chars[s.hero];
  if (!h || h.vac || h.down || (h.w && h.a)) return null;
  var held = reserved(s,h), base = spec(h,{}), old = {}, best = {}, trick = {};
  function take(group,g) {
    var k = g.slot;
    if (!group[k] || DS.gearScore(g,h) > DS.gearScore(DS.gear(group[k]),h)) group[k] = g.id;
  }
  Object.keys(s.gear).forEach(function (id) {
    if (!(s.gear[id] > (held[id] || 0)) || !fits(h,id)) return;
    var g = DS.gear(id);
    if (h[g.slot]) return;
    if (DS.hlOf(s,id)) {
      if (own(s,h,id)) take(old,g);
      return;
    }
    take(best,g);
    if (g.fx && g.fx.skills && g.fx.skills.some(function (k) {
      return DS.SKILLS[k] && base.skills.indexOf(k) < 0;
    })) take(trick,g);
  });
  var inherited = !!(old.w || old.a), a = Object.assign({},best,inherited ? old : trick);
  if (!a.w && !a.a) return null;

  var kits = [a];
  if ((a.w !== best.w || a.a !== best.a) && (!a.w || best.w) && (!a.a || best.a)) kits.push(best);
  return { h:h, pid:h.pid, cls:h.cls, kits:kits, on:-1, base:base };
};
DS.homeWear = function (s,sc,p,i) {
  var h = s.chars[s.hero], kit = p && p.kits[i];
  if (!kit || !first(s,sc) || h !== p.h || h.pid !== p.pid || h.cls !== p.cls || h.vac || h.down || p.on === i) return false;
  var worn = p.kits[p.on] || {}, held = reserved(s,h);
  if (!slots.every(function (sl) {
    var id = kit[sl];
    if (!id) return true;
    if ((h[sl] || null) !== (worn[sl] || null) || !fits(h,id) || DS.gear(id).slot !== sl) return false;
    if (DS.hlOf(s,id) && !own(s,h,id)) return false;
    return h[sl] === id || s.gear[id] > (held[id] || 0);
  })) return false;
  slots.forEach(function (sl) { if (kit[sl] && kit[sl] !== h[sl]) DS.equip(s,h,kit[sl]); });
  DS.gbRelease(s,h.id);
  p.on = i;
  return true;
};
function gear(id,size) {
  return DS.iconHtml('gear',id,{size:size})+'<span>'+DS.ui.esc(DS.gear(id).name)+'</span>';
}
function effect(g,u,base,cls) {
  var sk = g.fx && g.fx.skills && g.fx.skills.filter(function (k) { return u.skills.indexOf(k) >= 0 && base.skills.indexOf(k) < 0; });
  if (sk && sk.length === 1 && sk[0] === 'slow') return '둔화 · 15초 동안 적의 게이지 회복을 늦춘다';
  if (sk && sk.length) return '기술 · '+sk.map(function (k) { return DS.SKILLS[k].name; }).join(', ');
  var t = DS.temper(g,false,cls);
  return t ? t.text : g.affix && g.affix.length ? g.affix[0].desc : '';
}
DS.homeHtml = function (s,p) {
  if (!p) return '';
  var h = p.h, esc = DS.ui.esc, a = p.kits[0], b = p.kits[1], common = '', name = '';
  slots.forEach(function (sl) {
    var hl = own(s,h,a[sl]);
    if (hl && !name) name = hl.n;
    if (b && a[sl] && a[sl] === b[sl]) common = '<div class="hw-same">두 차림 모두 '+gear(a[sl],22)+'</div>';
  });
  var cards = p.kits.map(function (k,i) {
    var active = p.on === i, u = spec(h,k), fx = '', pieces = '', bonus = [];
    slots.forEach(function (sl) {
      var id = k[sl], hl = own(s,h,id);
      if (!id || (b && a[sl] === b[sl])) return;
      pieces += '<span class="hw-gear">'+gear(id,30)+'</span>';
      if (hl) bonus.push(DS.hlStat(h.cls,sl)[1]+' +'+Math.round(100*DS.HL.step*DS.hlStep(hl))+'%');
      fx = fx || effect(DS.gear(id),u,p.base,h.cls);
    });
    var power = DS.hlStat(h.cls,'w'), guard = DS.hlStat(h.cls,'a');
    var edge = DS.temper(DS.gear(k.w && (!b || b.w !== a.w) ? k.w : k.a),false,h.cls);
    var title = bonus.length ? '유품 · '+bonus.join(' / ') : !i && b ? '기술 중심' : edge ? edge.name : b ? '내 차림' : '추천 차림';
    return '<button data-homekit="'+i+'" aria-pressed="'+active+'"><span class="hw-label">'+title+'</span>'+pieces+
      '<strong>'+power[1]+' '+u[power[0]]+' · '+guard[1]+' '+u[guard[0]]+'</strong>'+
      (fx ? '<span class="hw-fx">'+esc(fx)+'</span>' : '')+
      '<span class="hw-act">'+(active ? '✓ 착용 중' : '착용')+'</span></button>';
  }).join('');
  var line = '';
  if (p.on >= 0 && name) {
    var mar = h.cls === 'mar';
    line = p.on === 0 ? (mar ? '악! 매듭은 풀지 않겠습니다!' : '끈을 새로 갈까 했는데… 이 매듭은 못 풀겠다.') :
      (mar ? '악! 가방 맨 위에 모셨습니다!' : '오늘은 제 걸로 갈게요. 가방에서 슬쩍 보세요.');
  }
  return '<section class="home-kit"><div class="hw-title">'+(name ? esc(name)+'의 유품' : '첫 출전 준비')+
    '<small>맹주의 빈칸만 착용</small></div><div class="hw-pair">'+cards+'</div>'+common+
    (line ? '<div class="hw-line"><b>'+esc(DS.heroCall(s))+'</b> '+line+'</div>' : '')+'</section>';
};
})();


(function () {
'use strict';
var DS = globalThis.DS;
DS.warrantRank = function (b, v) {
  if (!b || !v || v.side !== 'enemy' || v.dead || v.gone || v.veil || v.summoned || v.role === 'boss') return 0;
  if (b.k === 'hunt') return v.type === b.t ? 2 : 0;
  if (b.k !== 'elite') return 0;
  if (v.elite === b.id) return 2;

  return b.g != null && v.grp === b.g ? 1 : 0;
};


DS.warrantDanger = function (s,b) {
  var prey = s.units.some(function (v) { return DS.warrantRank(b,v) && !(v.calmT > s.t || v.skipT > s.t); });
  if (!prey) return null;
  var w = s.w, danger = s._warrantCost || (s._warrantCost = new Uint8Array(w*s.h));
  danger.fill(0);
  s.units.forEach(function (v) {
    if (v.dead || v.gone || v.veil || v.side !== 'enemy' || v.calmT > s.t || DS.warrantRank(b,v)) return;
    var r = s.noticeRange(v), right = Math.min(w, v.x+(v.fw || 1)+r), bottom = Math.min(s.h, v.y+(v.fh || 1)+r);
    for (var y=Math.max(0,v.y-r); y<bottom; y++) {
      for (var x=Math.max(0,v.x-r); x<right; x++) {
        if (DS.fpTile(x,y,v) <= r) danger[y*w+x] = 3;
      }
    }
  });
  return danger;
};
DS.warrantSync = function (s, sv, hb) {
  if (!s) return;
  var b = null;
  if (hb && s.mode === 'zone' && sv.zone === hb.zone && sv.bty) {
    b = sv.bty.list.filter(function (x) { return x.id === hb.id && x.z === sv.zone && (x.k === 'hunt' || x.k === 'elite'); })[0] || null;
  }
  if ((s.warrant || null) === b) return;
  s.warrant = b;
  s.cmds().forEach(function (u) { u.trail = null; });      // 직접 내린 이동 명령과 예약 기술은 건드리지 않는다
};
if (typeof document === 'undefined' || !DS.View) return;
var G = DS.G, V = DS.View.prototype, ground = V.drawGround;
function trail(s) {
  if (!s.hunt || s.combat || G.aim || G.ending || G.goal) return null;
  var u = s.byId[s.leader], a = u && !u.dead && !u.order && u.trail;
  return a && a.warrant === s.warrant.id && DS.warrantRank(s.warrant,s.byId[a.tid]) ? a : null;
}

DS.warrantMini = function (g,s,S,big) {
  var a = trail(s), w = s.w, u = s.byId[s.leader];
  g.save(); g.lineJoin = 'round';
  if (a) {
    g.beginPath(); g.moveTo((u.x+.5)*S,(u.y+.5)*S);
    a.path.forEach(function (p) { g.lineTo((p%w+.5)*S,(Math.floor(p/w)+.5)*S); });
    g.strokeStyle = '#47251b'; g.lineWidth = big ? 5 : 3; g.stroke();
    g.strokeStyle = '#ffdf72'; g.lineWidth = big ? 2.6 : 1.4; g.stroke();
  }
  s.units.forEach(function (v) {
    if (DS.warrantRank(s.warrant,v) !== 2) return;
    var x = (v.x+.5)*S, y = (v.y+.5)*S, r = a && a.tid === v.id ? 4 : 2;
    g.beginPath(); g.arc(x,y,r*(big ? 1.6 : 1),0,Math.PI*2);
    g.lineWidth = 3; g.strokeStyle = '#462014'; g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = '#ffec88'; g.stroke();
  });
  g.restore();
};

V.drawGround = function (g) {
  ground.call(this,g);
  var s = this.sim;
  if (!s || !s.warrant || s !== G.sim || G.scn) return;
  var a = trail(s), p = a && a.path, w = s.w, lead = s.byId[s.leader], x, y, i;
  var t = this.calmN || this.lowFx || DS.fxFreeze || DS.fxLite() ? 0 : this.time;
  g.save();
  for (i=0; p && i<p.length && i<12; i++) {
    var j = p[i], k = i ? p[i-1] : lead.y*w+lead.x;
    g.save(); g.translate(j%w*16+8, Math.floor(j/w)*16+8);
    g.rotate(Math.atan2(j%w-k%w,Math.floor(k/w)-Math.floor(j/w)));
    g.translate(i%2 ? 1.65 : -1.65,0);
    g.globalAlpha = (.95-i*.04)*(t ? .9+.1*Math.cos(t*5-i) : 1);
    g.beginPath();
    for (var n=-1; n<=1; n++) { g.moveTo(n*2.55+1,-3+Math.abs(n)); g.arc(n*2.55,-3+Math.abs(n),1,0,Math.PI*2); }
    g.moveTo(2.5,1.6); g.ellipse(0,1.6,2.5,2,0,0,Math.PI*2);
    g.strokeStyle = '#482518'; g.lineWidth = 1.5; g.stroke(); g.fillStyle = '#ffe08a'; g.fill();
    g.restore();
  }
  for (i=0; i<s.units.length; i++) {
    var v = s.units[i];
    if (DS.warrantRank(s.warrant,v) !== 2) continue;
    var pos = this.vu[v.id] || v;
    x = pos.x*16+8; y = pos.y*16+11;
    g.beginPath(); g.ellipse(x,y,9,5,0,0,Math.PI*2);
    g.lineWidth = 2.7; g.strokeStyle = '#54280f'; g.stroke();
    g.lineWidth = 1.4; g.strokeStyle = '#ffdd69'; g.stroke();
  }
  g.restore();
};
})();


(function () {
'use strict';
var DS = globalThis.DS;


DS.airPick = function (sv, sim, base) {
  var P = base && base.pick; if (!P || !sim || !sim.fin || sim.fin.gen >= 2 || !DS.chPick) return null;
  for (var id in P) { var k = DS.chPick(sv, +id), a = k && P[id][k]; if (a) return a; }
  return null;
};
DS.airAct = function (sv, sim, n, base) {
  var a = DS.airPick(sv, sim, base), o, q; if (!a) return base;
  o = {}; for (q in base) o[q] = base[q];
  o.l = (base.l || []).concat([['radio', a[1], a[0]]]); return o;
};


DS.airThanks = function (sv,v,donor) {
  var ch=sv.chars[v.ch], cls=ch && ch.cls, nm=donor.name;
  if (cls==='mar') return '악! '+nm+'! 약초 잘 먹었습니다!';
  var words={
    inf:'다음엔 내 방패 뒤로 와!', cav:'돌아갈 땐 내 말 타!', fly:'위에서 네 손만 보였어.',
    pike:'한 손으로도 받았다!', arc:'내가 쏜 것보다 빨랐어!', cle:'오늘은 내가 신세 졌네.',
    mon:'이 쓴맛, 아직 살아 있군.', mag:'잠깐, 이거 뿌리째야?', sha:'쉿. 나 죽은 줄 알아.'
  };
  return nm+'! '+(words[cls] || '약초 고마워. 진짜 쓰다!');
};


function risk(s,v) {
  var c=s.fin.cnt, f=DS.FINAL.p5, sh=v.buffs && v.buffs.shd;
  if (v.dead || v.veil || v._invT>c.end || v.hp>=v.mhp) return -1;
  var p=sh && sh.t>c.end-s.t ? sh.p : 0;
  if (!c.ward) p=Math.max(p,Math.round(v.mhp*s.fin.wardP()));      // 7.3.0: 방패는 서 있는 줄의 수만큼
  var hit=Math.max(1,Math.round(v.mhp*f.blast));
  if (s.heroId===v.id && s.tac && s.tac.a && s.tac.a.heroTake) hit=Math.round(hit*s.tac.a.heroTake);
  return (hit-v.hp-p)/v.mhp;
}
function ready(s,u,v) {
  return !u.dead && !u.veil && !u.casting && !u.rsv && !u.rsvU && !u.evadeAim &&
    u.gauge>=s.itemCost(u) && u.busy<s.fin.cnt.end-s.t && DS.fpDist(u,v)<=2;
}
DS.airValid = function (s,u,v,tid) {
  var c=s.fin && s.fin.cnt;
  return !!(c && c.tid===tid && c.end>s.t && !s.result && v && risk(s,v)>=0 && ready(s,u,v));
};
DS.airAid = function (s) {
  var c=s.fin && s.fin.cnt;
  if (!c || s.result || c.end<=s.t || !(s.inv.herb>0)) return null;
  var team=s.cmds(), best=null, danger=-1;
  if (team.some(function (u) { return u.order && u.order.t==='item' && u.order.key==='herb'; })) return null;
  team.forEach(function (v) {
    var d=risk(s,v), score=-1;
    if (d<0 || d<=danger) return;
    team.forEach(function (u) {
      if (u.order || !ready(s,u,v)) return;
      var rank=(u.fx && u.fx.itemUp || 0)*100+(u===v?1:0);
      if (rank<=score) return;
      score=rank; danger=d; best={from:u,to:v,tid:c.tid};
    });
  });
  return best;
};

function option(g) {
  if (g.hold || g.ending || g.aim || g.itemsOpen || !g.sim) return null;
  return DS.airAid(g.sim);
}
function sign(a) { return a && [a.tid,a.from.id,a.to.id].join('/'); }
function wire(g,el,give) {
  var b=el.querySelector('button'), pressed=null;
  b.addEventListener('pointerdown',function () { pressed=b.dataset.aid; });
  b.addEventListener('pointercancel',function () { pressed=null; });
  b.addEventListener('click',function (ev) {
    ev.stopPropagation();
    var mark=pressed || b.dataset.aid, a=option(g);
    pressed=null;
    if (!a || !el.isConnected || b.hidden || sign(a)!==mark || el._airSim!==g.sim) return;
    give(a.from,'herb',a.to,a.tid);
    b.hidden=true; el._airKey=null;
  });
  el._airSim=g.sim;
}

DS.airHud = function (g,give) {
  var s=g.sim, el=document.getElementById('fincount');
  if (!el || !el.classList.contains('on')) return;
  if (!el._airSim) wire(g,el,give);
  var c=s.fin.cnt, b=el.querySelector('button'), a=option(g), key=sign(a);
  var msg=c.ward ? (el._airWard ? '전원 방패 발동' : '방패 없음') : s.fin.hands() ? '줄 '+s.fin.hands()+'가닥만큼 방패' : '방패 없음';
  if (el._airLine!==msg) { el.querySelector('.airWard').textContent=msg; el._airLine=msg; }
  if (key===el._airKey) return;
  el._airKey=key;
  b.hidden=!a;
  if (!a) return;
  b.dataset.aid=key;
  var label=(a.from===a.to?'':a.from.name+' → ')+a.to.name;
  b.querySelector('strong').textContent=label;
  b.setAttribute('aria-label',label+' 약초 1개 사용');
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var last = null;
function plan(c, k) {
  if (c.cls === 'mar') return {firstHit:'악! 새 적부터!',critTwin:'악! 한 발 더!',mpRefund:'악! 마나 회수!',shieldLow:'악! 앞은 제게!',fightGauge:'악! 선두로!'}[k];
  if (k === 'firstHit') return {arc:'멀리서 한 명씩',cav:'말 타고 다음 적까지',fly:'날아서 뒷줄부터',pike:'앞에서 길목 지키기',inf:'선두에서 첫 칼'}[c.cls] || '새 적부터 한 번씩';
  if (k === 'critTwin') return c.cls === 'cle' ? '치명타에 주먹 한 번 더' : '치명타에 한 발 더';
  if (k === 'shieldLow') return c.cls === 'cle' ? '붙어서 끝까지 버티기' : '위기에 방패로 버티기';
  if (k === 'mpRefund') return c.cls === 'mon' ? '회복할 마나 아끼기' : '기술 쓸 마나 아끼기';
  return c.cls === 'arc' ? '첫 화살을 더 빨리' : '첫 행동을 더 빨리';
}
DS.forgeHands = function (s,g) {
  var grain = DS.temper(g,false);
  if (!grain || !s || !s.party) return [];
  return DS.gbWithout(s,function () {
    if (!(s.gear[g.id] > 0)) return [];
    var h = DS.hlOf(s,g.id), hands = [];
    s.party.forEach(function (id,i) {
      var c = s.chars[id];
      if (!c || c.vac || c.down || s.party.indexOf(id) !== i || !DS.gearFits(c.cls,g) || !DS.canEquip(c,g.id) || (h && h.hc !== id)) return;
      var old = c[g.slot], prev = DS.gear(old), who = DS.bearer(s,c,true);
      if (!who && id !== s.hero) return;

      if (old && (!prev || (s.lock && s.lock[old]) || DS.hlOf(s,old) || prev.grade >= 4 || prev.uniq ||
          (prev.fx && prev.fx.eng && prev.fx.eng.pair) || (prev.enh >= 3 && prev.cat !== g.cat))) return;
      var gain = DS.gearScore(g,c) - DS.gearScore(prev,c);
      if (gain > 0) hands.push({c:c,who:who,cls:c.cls,old:old,id:g.id,gain:gain,plan:plan(c,grain.key)});
    });
    return hands.sort(function (a,b) { return b.gain - a.gain || a.c.id - b.c.id; }).slice(0,2);
  });
};
DS.forgeGive = function (s,offer) {
  if (!offer) return false;
  var live = DS.forgeHands(s,DS.gear(offer.id)).some(function (x) {
    return x.c === offer.c && x.cls === offer.cls && x.who === offer.who && x.old === offer.old;
  });
  if (!live || !DS.equip(s,offer.c,offer.id)) return false;
  last = {c:offer.c,id:offer.id};
  return true;
};
DS.forgeCards = function (hands,compare) {
  var U = DS.ui, esc = U.esc;
  return '<div class="fc-hands">' + hands.map(function (x,i) {
    var c = x.c, old = DS.gear(x.old);
    return '<button type="button" data-fc="' + i + '" disabled>' + U.charSpr(c,2) +
      '<span><strong>' + esc(DS.charName(c)) + '</strong><small>' + esc(DS.CLASSES[c.cls].name) + '</small></span>' +
      '<span class="fc-plan">' + x.plan + '</span><span class="fc-stat">' + compare(c) + '</span>' +
      '<span class="fc-give">' + (old ? '<small>' + esc(old.name) + ' 대신</small> ' : '') + '바로 장착</span></button>';
  }).join('') + '</div>';
};

DS.forgeStart = function (sim,s,sc) {
  if (!sc || sc.pit || !sc.id) return;
  var book = Object.create(null);
  sim.cmds().forEach(function (u) {
    var c = s.chars[u.ch]; if (!c || !u.fx) return;
    ['w','a'].forEach(function (sl) {
      var g = DS.gear(c[sl]), t = DS.temper(g,false,c.cls);
      if (!t || !u.fx[t.key]) return;
      var page = book[u.id] || (book[u.id] = Object.create(null));
      page[t.key] = {name:DS.charName(c),cls:c.cls,g:g,grain:t,n:0,fresh:!!(last && last.c === c && last.id === g.id)};
    });
  });
  if (Object.keys(book).length) sim.forgeBook = book;
  last = null;
};
DS.forgeEvent = function (sim,e) {
  var page = sim.forgeBook && sim.forgeBook[e.id], x = page && page[e.k];
  if (!x || e.t !== 'gearfx' || !x.grain) return;
  x.n++;
  if (e.k === 'firstHit' && e.tid != null) {
    var hit = sim.forgeHits || (sim.forgeHits = Object.create(null)), first = hit[e.tid];
    if (!first) hit[e.tid] = x;
    else if (first !== x) { first.after = x.name; x.before = first.name; }
    if (sim.byId[e.tid] && sim.byId[e.tid].role === 'boss') x.boss = true;
  }
  if (e.k === 'mpRefund' && e.sk && DS.SKILLS[e.sk]) x.skill = DS.SKILLS[e.sk].name;
  var best = sim.forgeBest;
  if (!best || (x.fresh && !best.fresh) || (x.fresh === best.fresh && x.n > best.n)) sim.forgeBest = x;
};

DS.forgeTip = function (sim,id,v) {
  var page = sim && sim.forgeBook && sim.forgeBook[id];
  if (!page || !page.firstHit || !v || v.side !== 'enemy' || v.dead || (v.treasure && !v.aggro) || sim.result) return false;
  var u = sim.byId[id];
  return !!(u && !u.dead && u.fx && u.fx.firstHit && !(u._fh && u._fh[v.id]) && DS.fpDist(u,v) <= sim.reach(u));
};
DS.forgeDraw = function (ctx,x,y) {
  ctx.fillStyle = '#081f26'; ctx.fillRect(x-2,y-2,5,5);
  ctx.fillStyle = '#75ffe3'; ctx.fillRect(x-1,y-1,3,3); ctx.fillRect(x,y-3,1,7); ctx.fillRect(x-3,y,7,1);
  ctx.fillStyle = '#edfff5'; ctx.fillRect(x,y-1,1,3); ctx.fillRect(x-1,y,3,1);
};
function line(x) {
  var k = x.grain.key, many = x.n > 1;
  if (x.cls === 'mar') return k === 'shieldLow' ? '악! 방패 뒤에서 잠깐만 울겠습니다!' : '악! 제 몫은 했습니다. 이 녀석도요!';
  if (k === 'firstHit') {
    if (x.before) return x.before + ', 우리 다음엔 왼쪽 오른쪽 좀 나눌까? 또 같은 녀석이야.';
    if (x.after) return x.after + ', 나랑 같은 녀석 찍었지? 다음엔 네가 먼저 골라.';
    if (!x.fresh && x.boss) return x.cls === 'cav' ? '우두머리한테 달려드는데 말이 잠깐 멈칫했어. 사실 나도.' :
      x.cls === 'arc' ? '우두머리도 첫발엔 움찔해. 멀리서 보면 더 잘 보이거든.' : '우두머리랑 눈이 딱 마주쳤어. 손이 먼저 나가서 다행이지.';
    if (x.cls === 'cav') return many ? '다음은 누구냐고? 말한테 물어. 난 고삐도 못 잡았어.' : '이거 내가 들게. 말도 좋대.';
    if (x.cls === 'arc') return many ? '한 놈씩 찍어 줬더니 다들 내 쪽을 보더라. 좀 무섭던데.' : '여기서도 닿네. 저쪽도 그게 뜻밖이었나 봐.';
    if (x.cls === 'fly') return '위에서 보니까 다들 앞만 보고 있던데?';
    return many ? '첫 녀석이 길을 비키니까 뒤에 줄이 쫙 섰더라고.' : '저쪽도 나도 먼저 칠 생각이었어. 내가 빨랐지.';
  }
  if (k === 'critTwin' && many) return x.g.cat === 'fist' ? '하나, 둘. 하나, 둘. 아까부터 나도 모르게 박자를 타고 있어.' : '한 발에 두 발씩이니까… 다음엔 네가 좀 세 줄래?';
  if (k === 'critTwin') return x.g.cat === 'fist' ? '한 대만 치려고 했어. 왼손이 못 들었나 봐.' : '화살값은 한 발만 쳐 줘. 뒤에 건 얘가 쐈어.';
  if (k === 'mpRefund' && x.skill) return '방금 쓴 ' + x.skill + ', 마나를 돌려주던데? 우리한테도 외상이 되나 봐.';
  if (k === 'mpRefund') return x.cls === 'mon' ? '마나가 남았네. 자, 아픈 데 숨긴 사람 손.' : '다 쓴 줄 알고 멋지게 돌아섰는데, 마나가 도로 찼어.';
  if (k === 'shieldLow' && many) return '오늘만 벌써 ' + x.n + '번이야. 갑옷한테 밥이라도 사 줘야겠어.';
  if (k === 'shieldLow') return '안쪽에 손자국 났지? 무서워서 꽉 쥐고 있었거든.';
  if (many) return '다음엔 좀 천천히 입어 볼까 봐. 싸움만 붙으면 몸이 먼저 나가.';
  return x.cls === 'arc' ? '첫 화살이 구령보다 빨랐어. 못 들은 걸로 해 줘.' : '뒤에서 다들 출발하라길래 돌아봤지. 나 벌써 와 있는데.';
}
DS.forgeResult = function (x) {
  if (!x || !x.n) return '';
  var esc = DS.ui.esc;
  return '<div class="fc-recap">' + DS.iconHtml('gear',x.g.id,{size:32}) +
    '<div><div class="fc-meta"><b>' + esc(x.name) + ' · ' + esc(x.g.name) + '</b><strong>' + esc(x.grain.name) + ' ' + x.n + '회</strong></div>' +
    '<div class="fc-line">“' + esc(line(x)) + '”</div></div></div>';
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var sides = ['왼쪽','가운데','오른쪽'];
function doors(w) {
  var a = [];
  w.units.slice().sort(function (l,r) { return l.x-r.x || l.y-r.y; }).forEach(function (u) {
    var p = a[a.length-1];

    if (!p || u.x-p.x > 1) { p={x:u.x,y:u.y,list:[]}; a.push(p); }
    p.list.push(u);
  });
  return a;
}
DS.watchStart = function (sim,sc) {
  if (sc.id !== 17 || sc.pit || sc.stand || sc.boss || sim.mode !== 'scn' || sim.objective !== 'all' || sim.waves.length !== 2) return;
  var sets=sim.waves.map(doors);
  if (sets.some(function (a) { return a.length !== 3; })) return;

  sets.forEach(function (a,i) {
    a.forEach(function (p,j) { p.list.forEach(function (u) { u.watchDoor = (i+2)*10+j; }); });
  });
  sim.watch = {sets:sets,now:1,pick:null,ink:null,gen:!!sc.gen};
};
function free(u) {
  return u && !u.dead && u.side === 'ally' && u.role === 'cmd' && !u.rsv && (!u.order || u.order.t === 'attack');
}
DS.watchPick = function (s,u,i) {
  var r=s.watch;
  if (!r || s.result || !r.sets[r.now-1] || !r.sets[r.now-1][i] || !u || s.byId[u.id] !== u || u.dead) return false;
  if (r.pick && r.pick.id === u.id && r.pick.i === i) { r.pick=null; return true; }
  if (!free(u)) return false;
  r.pick={id:u.id,i:i};
  return true;
};

DS.watchWave = function (s,n) {
  var r=s.watch;
  if (!r || n !== r.now+1 || n>3 || s.waves.length !== 3-n) return null;
  var pick=r.pick;
  r.now=n; r.pick=null;
  if (!pick || s.result) return null;
  var u=s.byId[pick.id];
  if (!free(u) || (u.order && s.byId[u.order.tid] && !s.byId[u.order.tid].dead)) return null;
  var target=null, near=Infinity;
  s.units.forEach(function (v) {
    if (v.side !== 'enemy' || v.dead || v.watchDoor !== n*10+pick.i) return;
    var d=DS.fpDist(u,v);
    if (d < near) { target=v; near=d; }
  });
  if (!target) return null;
  var o={t:'attack',tid:target.id};
  s.setOrder(u.id,o);
  if (u.order !== o) return null;
  r.ink=pick.i;
  return {u:u,target:target,i:pick.i};
};
function valid(x) {
  return x && typeof x==='object' && !Array.isArray(x) && typeof x.k==='string' && /^g\d{1,8}r\d{1,8}$/.test(x.k) && [0,1,2].indexOf(x.i)>=0;
}
DS.watchFix = function (s) {
  var x=s.naruInk;
  if (!valid(x)) delete s.naruInk;
  else s.naruInk={k:x.k,i:x.i};
};
if (typeof document==='undefined') return;
var G=DS.G, V=DS.View.prototype, ground=V.drawGround, strip=null, observer=null;
function place() {
  if (!strip) return;
  var el=document.getElementById('quest'), b=el.querySelector('b');
  if (!b) return;
  strip.style.left=(el.offsetLeft+3)+'px'; strip.style.top=el.offsetTop+'px';
  strip.style.width=Math.max(0,el.offsetWidth-b.offsetWidth-13)+'px'; strip.style.height=el.offsetHeight+'px';
}
function clear() {
  if (!strip) return;
  if (observer) observer.disconnect();
  window.removeEventListener('resize',place);
  strip.remove(); strip=null;
  document.getElementById('quest').classList.remove('has-watch');
}
DS.watchHud = function (s) {
  var r=s && s.watch, a=r && r.sets[r.now-1];
  if (!a || G.ending || s.result || G.sim!==s) { clear(); return; }
  if (strip && strip.sim!==s) clear();
  if (!strip) {
    var q=document.getElementById('quest');
    strip=document.createElement('div'); strip.id='watchFace'; strip.sim=s;
    q.classList.add('has-watch'); q.parentNode.appendChild(strip);
    strip.innerHTML='<strong></strong>'+sides.map(function (t,i) {
      return '<button type="button" data-door="'+i+'"><span>'+t+'</span><small></small></button>';
    }).join('');
    strip.addEventListener('pointerdown',function () { this.press={n:r.now,id:G.sel}; });
    strip.addEventListener('click',function (e) {
      var b=e.target.closest('[data-door]'), h=this.press, u=s.byId[G.sel]; this.press=null;
      if (!b || G.sim!==s || G.hold || G.ending || G.aim || G.itemsOpen || (e.detail && h && (h.n!==r.now || h.id!==G.sel))) return;
      if (!DS.watchPick(s,u,+b.dataset.door)) { DS.ui.toast('지금 명령이 끝나면 골라 주세요.'); return; }
      DS.ui.A('tap'); DS.watchHud(s);
    });
    window.addEventListener('resize',place);
    if (window.ResizeObserver) { observer=new ResizeObserver(place); observer.observe(q); observer.observe(q.parentNode); }
    place();
  }
  if (r.pick && (!s.byId[r.pick.id] || s.byId[r.pick.id].dead)) r.pick=null;
  var p=r.pick, key=[r.now,p && p.id,p && p.i].join('/');
  if (strip.key===key) return;
  strip.key=key;
  strip.firstChild.innerHTML='<span>'+(r.now+1)+'차</span>예약';
  a.forEach(function (d,i) {
    var b=strip.children[i+1], on=p && p.i===i, nm=on && s.byId[p.id].name;
    b.setAttribute('aria-pressed',on?'true':'false');
    b.setAttribute('aria-label','다음 습격 '+sides[i]+' '+d.list.length+'명'+(on?' · '+nm+' 취소':' 먼저 공격'));
    b.querySelector('small').textContent=on?'예약':d.list.length+'명';
  });
};
DS.watchChime = function (s,e) {
  var pick=DS.watchWave(s,e.n);
  if (pick && pick.u.id===G.sel) G.view.tgt=pick.target.id;
  DS.watchHud(s);
  var spoken=pick ? ['왼쪽이다. 발소리가 먼저 온다.','가운데다. 지금!','오른쪽. 한 대면 된다.'][pick.i] :
    (e.n===2 ? '아까보다 많다. 뒤는 내가 본다.' : '마지막이다. 등 뒤에 불이 켜져 있다.');
  var line=G.save.opt.bark===false ? '' : '보라매  “'+spoken+'”';
  DS.vban('watch-chime',e.n+'번째 습격',line,1900);
  var el=document.getElementById('vban');
  if (el) {
    var m=document.getElementById('msn'), y=document.getElementById('top').offsetHeight;
    if (m && !m.hidden && innerHeight>480) y=Math.max(y,m.offsetTop+m.offsetHeight+5);
    el.style.setProperty('--watch-y',y+'px');
  }
};

V.drawGround=function (g) {
  ground.apply(this,arguments);
  var s=this.sim,r=s && s.watch,a=r && r.sets[r.now-1];
  if (!a || G.sim!==s || this!==G.view || this.aim || G.ending || s.result) return;
  var turn=this.calmN?0:-this.time*1.6;
  a.forEach(function (p,i) {
    var on=r.pick && r.pick.i===i, col=on?'#ffe396':'#a9fcfa';
    g.save(); g.translate(p.x*16+8,p.y*16+8);
    function ring(rad,fill) { g.beginPath();g.arc(0,0,rad,0,Math.PI*2);if(fill)g.fill();else g.stroke(); }
    g.fillStyle=on?'#4d2a12':'#163048'; g.globalAlpha*=on?1:0.85; ring(8,true);
    g.strokeStyle=col; g.lineWidth=1; ring(7);
    g.fillStyle=col; g.fillRect(-2,-10,4,2);
    for(var j=0;j<4;j++){g.fillRect(-0.5,-6,1,1.5);g.rotate(Math.PI/2);}
    g.fillRect(-4,-0.5,4,1);g.rotate(turn);g.fillRect(-0.5,-5,1,6);
    if(on){g.rotate(-turn);ring(10); g.beginPath();g.moveTo(-3,-16);g.lineTo(3,-16);g.lineTo(0,-12);g.fill();}
    g.restore();
  });
};
})();




var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.TREASURE_HINT = '보물 궤짝이 자고 있다. 누르면 싸운다.';
var VP = DS.View && DS.View.prototype; if (!VP || !VP.frame || typeof document === 'undefined') return;
var fr0 = VP.frame, acc = 0;
VP.frame = function (dt) {
  var r = fr0.apply(this, arguments);
  acc += dt || 0; if (acc < 0.4) return r; acc = 0;
  try {
    var G = DS.G, s = G && G.save, sim = G && G.sim;
    if (!s || !sim || !G.scn || G.quiet || G.ending || !s.seen || s.seen.treasure || !DS.ui || !DS.ui.toast) return r;
    var us = sim.units, i, u, w;
    for (i = 0; i < us.length; i++) {
      u = us[i]; if (!u.treasure || u.dead || u.aggro) continue;
      w = this.vu && this.vu[u.id]; if (!w || !this.onScreen(w.x, w.y)) continue;
      if (document.querySelector('#app .ov:not(.ghost)') || document.querySelector('.coach')) return r;      // 다른 창이나 안내가 떠 있으면 다음에
      var tq = document.getElementById('toast'); if (tq && !tq.hidden && (tq.textContent || '').trim() && tq.classList.contains('on')) return r;      // 다른 알림이 떠 있으면 다음에
      s.seen.treasure = 1; DS.ui.toast(DS.TREASURE_HINT, 4600);      // 짚는 네모는 쓰지 않는다: 화면이 따라 움직이는 동안 제자리에 남아 어긋난다. 궤짝에는 숨 쉬는 윤곽이 이미 있다
      break;
    }
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.thirdPath = function (pair, cls) {
  var a = DS.ASC[DS.ascKey(pair.slice(0,2).concat([cls]))];
  return a && pair.length >= 2 ? a : null;
};
DS.thirdShape = function (s) {
  if (s.tg === 'dir') return (s.fan ? '부채꼴 ' : s.dash ? '돌파 ' : '직선 ') + s.len + '칸';
  if (s.area === 'all') return '적 전체';
  if (s.area === 'ring') return '고리 2~3칸';
  if (s.area === 'cross') return '십자 3칸';
  if (s.area === 'disc5') return '내 둘레 원 11칸';
  if (s.fist) return '접근 연타';
  if (s.leap) return '도약 ' + s.rng[1] + '칸';
  return (s.tg === 'self' ? '내 둘레 ' : '반경 ') + s.area.slice(1) + '칸';
};

DS.thirdDir = function (u,S) {
  return !!(u && u.tk && u.side==='ally' && u.role==='cmd' && !u.arena && !u.dead &&
    S && (S.asc || S.asx) && S.tg==='dir' && !S.ride && !S.ult && !S.item && S.side!=='ally');
};
DS.thirdAim = function (s,u,S,p) {
  if (!DS.thirdDir(u,S) || !p || !s.inb(p.x,p.y) || p.x===u.x && p.y===u.y) return null;
  var tiles=s.areaTiles(u,S,p.x,p.y);
  if (!tiles || !tiles.length) return null;
  var ids=s.victims(u,S,tiles).filter(function(v){return !v.gone;}).map(function(v){return v.id;});
  return {x:p.x,y:p.y,tiles:tiles,ids:ids};
};

DS.thirdFriend = function (s,u,id) {
  if (!s || !u || !u.tk || !/^c[0-9]+$/.test(u.id) || !DS.ASC[u.tk] || !s.lin || !s.lin.P) return null;
  var h=s.chars[+u.id.slice(1)], sk=DS.SKILLS[id];
  if (!h || h.tk!==u.tk || !sk || !sk.asx || !Array.isArray(h.asU) || h.asU.length!==3) return null;
  var i=h.asU.indexOf(sk.asx);
  if (i<1 || h.asU.lastIndexOf(sk.asx)!==i) return null;
  var who=h.id===s.hero ? h : DS.bearer(s,h), p=who && s.lin.P[who.pid];
  if (!p || !Array.isArray(p.asIn) || p.asIn.length!==2 || !Array.isArray(p.as3)) return null;
  var old=s.lin.P[p.asIn[i-1]], name=p.as3[i];
  if (!old || old.st!=='fused' || old.into!==p.id || !old.fuAt || old.fuAt.asc!==h.tk ||
      DS.ASC[h.tk].cs.indexOf(old.fuAt.cls)<0 || typeof name!=='string' || !name) return null;
  return {slot:i,cls:old.fuAt.cls,name:name.slice(0,16),skill:sk.name,id:u.id};
};
var lines={
  inf:'방패에 손잡이를 하나 더 달았어. 그쪽 잡아.',
  cav:'말이 자꾸 옆으로 붙지? 내 안장 찾는 거야.',
  fly:'내려다보니까 정수리가 훤해. 투구 좀 써.',
  mar:'악! 물 튀긴 건 접니다! 실례했습니다!',
  pike:'네가 창끝을 봐. 난 뒤에서 자루를 잡을게.',
  arc:'한 발 남겨 뒀어. 너 활시위 놓는 소리 듣게.',
  cle:'발 좀 벌려. 그래야 내가 기대지.',
  mon:'기도가 자꾸 길어져요. 이제 세 사람 몫이라.',
  mag:'내가 주문을 잊다니. 네가 뒷줄 좀 읽어 봐.',
  sha:'겁먹지 마. 네 그림자가 셋인 건 원래 그래.'
};
if (typeof document==='undefined') return;
DS.thirdResult = function (f) {
  if (!f || !lines[f.cls]) return '';
  var esc=DS.ui.esc;
  return '<div class="third-line">'+DS.ui.sprTag(DS.lookName(f.cls,10),'',2)+'<div><b>'+esc(f.name)+' · '+esc(f.skill)+'</b><q>'+esc(lines[f.cls])+'</q></div></div>';
};
DS.thirdEcho = function (v,u,e) {
  var s=v.sim;
  if (!u || !u.tk || u.side!=='ally' || s!==DS.G.sim || s.mode!=='scn' || v!==DS.G.view || !DS.SKILLS[e.sk] || !DS.SKILLS[e.sk].asx) return;
  var f=DS.thirdFriend(DS.G.save,u,e.sk);
  if (!f) return;

  var key=u.id+'/'+f.slot, seen=s.thirdSeen || (s.thirdSeen={});
  if (seen[key]) return;
  seen[key]=true; s.thirdLast=f;
  if (!v.calmN) v.thirdLight={sim:s,f:f,start:v.time};
  return f.name;
};
DS.thirdDraw = function (v,g) {
  var a=v.thirdLight;
  if (!a) return;
  var f=a.f,t=(v.time-a.start)/1.65, b=v.vu[f.id];
  if (v.sim!==a.sim || !b || b.u.dead || t>=1 || t<0 || v.calmN) { v.thirdLight=null; return; }
  var sign=f.slot===1?-1:1, bloom=Math.min(1,t*5,(1-t)*3), col=sign<0?'#a7f9ea':'#ffdd98';
  var x=b.x*16+8,y=b.y*16+5, dx=sign*(6+10*bloom), dy=-9-Math.sin(t*Math.PI)*5;
  var spr=DS.spriteCanvas(DS.lookName(f.cls,10),null,{hd:1,flip:sign<0});
  if (!spr) return;
  g.save();g.translate(x,y);g.globalAlpha*=bloom*.9;g.strokeStyle=col;g.lineWidth=.8;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(dx,6,dx,dy);g.stroke();
  g.translate(dx,dy);g.fillStyle='#142235';g.beginPath();g.arc(0,0,10,0,Math.PI*2);g.fill();g.stroke();
  var scale=18/Math.max(spr.width,spr.height);
  g.drawImage(spr,-spr.width*scale/2,-spr.height*scale/2,spr.width*scale,spr.height*scale);
  g.fillStyle=col;
  for(var j=0;j<3;j++){var ang=j*2.094+sign*t*2;g.fillRect(Math.cos(ang)*11-1,Math.sin(ang)*11-1,2,2);}
  g.restore();
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
function alive(s,v) { return v && !v.dead && !v.gone && !v.veil && !v.nmBorn && s.byId[v.id]===v; }
DS.vowPack = function (s) {
  var x=s && s.nmF;
  if (!x || s.mode!=='zone' || x.done || !alive(s,x.u) || x.u.nem!==x.R.id || x.u.nmT>s.t) return [];
  return [x.u].concat(x.esc.filter(function (v) { return alive(s,v) && v.grp===x.u.grp; }));
};
function dist(u,v) { return Math.abs(u.x-v.x)+Math.abs(u.y-v.y); }

DS.vowPath = function (s,u,v) {
  if (!u || u.dead || DS.vowPack(s).indexOf(v)<0) return null;
  var w=s.w, cost=new Uint8Array(w*s.h), reach=s.reach(u);
  s.units.forEach(function (a) {
    if (a.side!=='enemy' || a.grp===v.grp || !alive(s,a) || a.calmT>s.t) return;
    var r=s.noticeRange(a);
    for (var y=Math.max(0,a.y-r);y<=Math.min(s.h-1,a.y+r);y++) {
      var h=r-Math.abs(y-a.y);
      for (var x=Math.max(0,a.x-h);x<=Math.min(w-1,a.x+h);x++) cost[y*w+x]=6;
    }
  });
  var list=s.flood(u,900,1,cost), best=-1, low=Infinity, path=[], i,j;
  for (i=0;i<list.length;i++) {
    j=list[i];
    var d=Math.abs(j%w-v.x)+Math.abs(Math.floor(j/w)-v.y);
    if (d<1 || d>reach) continue;
    var score=s._d[j]+(s.kind[j]==='lava'?6:0);
    if (score<low) { low=score; best=j; }
  }
  if (best<0) return null;
  for (j=best;j!==u.y*w+u.x;j=s._p[j]) path.push(j);
  return { t:'move', vow:s.nmF.R.id, tid:v.id, x:best%w, y:Math.floor(best/w), path:path.reverse() };
};

DS.vowStep = function (s,u,o) {
  var v=s.byId[o.tid], pack=DS.vowPack(s);
  if (!pack.length || s.nmF.R.id!==o.vow || s.leader!==u.id || pack.indexOf(v)<0 || s.safe) {
    u.order=null; return false;
  }
  if (!v.aggro && s.combat) { o.path=null; return false; }
  if (v.aggro || dist(u,v)<=7) {
    o.t='attack'; o.path=null;
    if (DS.BAL.ordSafe && s.ordGuard(u)) return true;
    return s.runOrder(u);
  }
  var j=o.path && o.path[0];
  if (j==null || !s.adj(u,j) || !s.pass(u.mt,j%s.w,Math.floor(j/s.w)) || s.occ[j] && !s.canSwap(u,s.occ[j])) {
    var next=DS.vowPath(s,u,v);
    if (!next || !next.path.length || (o.stuck||0)>=8) {
      u.order=null; s.emit({t:'blocked',id:u.id,x:o.x,y:o.y}); return false;
    }
    o.path=next.path; o.x=next.x; o.y=next.y; j=o.path[0];
    o.stuck=(o.stuck||0)+1;
  }
  if (s.step(u,j)) { o.path.shift(); o.stuck=0; }
  return true;
};

DS.vowSwing = function (s,u,v) {
  var o=u.order, x=s.nmF;
  if (!x || !o || o.t!=='attack' || o.tid!==v.id || o.vow!==x.R.id) return;
  u.order=null;
  if (!x.first && DS.vowPack(s).indexOf(v)>=0) x.first=v===x.u?'mark':'guard';
};
DS.vowLine = function (av,kind) {
  if (kind!=='guard' && kind!=='mark') return '';
  var g=kind==='guard';
  if (av.cls==='mar') return g?'악! 돌아갈 인원부터 세겠습니다! 한 번 더 세겠습니다!':'악! 보고할 말이 많아서, 오늘은 좀 오래 앉아 있겠습니다!';
  switch (av.rel) {
    case 'kid': return g?'뒤도 좀 보라더니. 오늘은 제가 뒤를 봤어요.':'얼굴을 잊을까 봐 겁났는데, 활짝 웃던 날이 생각났어요.';
    case 'gkid': return g?'우리 집 무용담엔 옆에서 지켜 준 사람도 넣을래요.':'이제 집에 가면 옛날 얘기 뒷부분은 제가 할게요.';
    case 'sp': return g?'여보, 나 이제 옆자리 좀 내줘도 되지? 다들 걸음이 느려서.':'집에 가면 당신한테 제일 먼저 말해야지 했어. 또 그랬어.';
    case 'par': return g?'다들 제 발로 돌아가라. 집에서 발소리부터 듣는다.':'이제 네 얘기 할 때, 네가 웃긴 얘기부터 할란다.';
    case 'sib': return g?'등은 내가 봐 줬다. 집에 가서 일러라, 이번엔 진짜야.':'이번엔 내가 빨랐지? 한 번쯤은 져 줄 만도 하잖아.';
    case 'heir': return g?'깃발 뒤에 이렇게 사람이 많았구나. 이제 자꾸 돌아보게 돼요.':'녀석을 보고도 당신 이름이 먼저 나왔어요. 잘했냐고 묻고 싶어서.';
  }
  return g?'옆에서 내 소매 잡아 준 사람, 이따 밥 먹을 때 내 옆에 앉아.':'끝나면 할 말 다 적어 왔는데. 종이가 땀에 젖어 버렸네.';
};
if (typeof document==='undefined') return;
DS.vowCard = function (s,pack,held) {
  var U=DS.ui,x=s.nmF, v=x.u, R=x.R, pl=DS.partyL(DS.G.save);
  var victims=R.v.slice(0,2).map(function (v) {return v.n;}).join(', ')+(R.v.length>2?' 외 '+(R.v.length-2)+'명':'');
  var n=pack.length-1, guard=pack[1];
  var info=DS.NEM_TRAIT[R.tr]||DS.NEM_TRAIT.tough, face=DS.unitSprite(v);
  function choice(target,k,txt) {
    var reason=!target?'호위 없음':s.combat?'싸우는 중':held?'이동 불가':'';
    return '<button data-vow="'+k+'"'+(reason?' disabled':'')+'>'+ (reason || txt) +'</button>';
  }
  return '<div class="vow-card"><div class="vow-who">'+U.sprTag(U.esc(face[0]),U.esc(face[1]||''),2,true)+
    '<div><strong>'+U.esc(v.name)+'</strong><small>'+U.esc(victims)+'의 숙적 · 호위 '+n+'명</small></div></div>'+
    '<p><b>'+(pl<DS.halfOfL(v.L)?'위험 · ':'')+DS.lvText(v.L)+'</b> · 우리 평균 '+DS.lvText(pl)+'<br>'+U.esc(info.name)+' · '+U.esc(info.info)+'</p>'+
    '<div class="vow-choices">'+choice(v,'mark','숙적 먼저')+choice(guard,'guard','호위 먼저')+'</div>'+
    '<small>'+(s.combat?'전투가 끝나면 추적할 수 있어요.':held?'지금은 움직일 수 없어요.':'걸어서 접근 · 첫 공격 뒤 원래 조작으로')+'</small></div>';
};

DS.vowEcho = function (s,e) {
  var v=e.av && e.av.vic, p=v && v.pid && s.lin && s.lin.P && s.lin.P[v.pid];
  if (!v || !e.first || !p || p.st!=='dead' || typeof p.lw!=='string' || !p.lw) return '';
  return v.n+'  “'+p.lw.slice(0,24)+'”';
};
DS.vowPaint = function (c,s,u,target,S) {
  var plan=DS.vowPath(s,u,target);
  if (!plan) return;
  var g=c.getContext('2d');g.save();g.lineCap='round';g.lineJoin='round';g.beginPath();
  g.moveTo((u.x+.5)*S,(u.y+.5)*S);
  plan.path.forEach(function (j){g.lineTo((j%s.w+.5)*S,(Math.floor(j/s.w)+.5)*S);});
  g.strokeStyle='#130e1e';g.lineWidth=7;g.stroke();
  g.strokeStyle='#ffdaa1';g.lineWidth=3;g.setLineDash([6,6]);g.stroke();g.restore();
};
})();

;document.getElementById('firstLight').parts++;
