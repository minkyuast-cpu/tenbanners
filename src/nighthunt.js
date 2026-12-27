// 밤 사냥: 낮과 밤(daylight.js)을 본편과 잇는다. 밤에 들판에 나온 무리는 더 아프게 때리고, 골드와 전리품을 더 준다.
//   밤인지는 놀이 시간(save.time)으로만 정한다. 해가 지는 그림과 같은 식이라 화면의 밤과 어긋나지 않는다 (그림을 꺼 둔 기기에서도 같다).
//   표시는 무리에 붙는다: 밤에 나온 무리는 날이 밝아도 그대로 세고 그대로 더 준다. 낮에 나온 무리는 밤이 와도 그대로다.
//   들판의 무리만이다. 시나리오, 갱도, 필드 보스, 숙적, 다섯 고개에는 없다.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
DS.NIGHT = { am: 1.15, gold: 1.3, drop: 1.3, day: 180, from: 0.315 };      // from: 해의 높이(daylight.js 의 height)가 이보다 높으면 한밤. 180초 가운데 72초쯤
DS.isNight = function (save) {
  var t = save && +save.time, N = DS.NIGHT;
  if (!(t >= 0) || !isFinite(t)) return false;
  return Math.sin((t % N.day) * Math.PI / (N.day / 2)) > N.from;
};
// ── 5.8.0 붉은 달: 몇 밤에 한 번 붉은 달이 뜬다. 그 밤의 무리는 훨씬 사납고 훨씬 많이 준다. 뜬 동안 잡은 수만큼 상을 받는다 ──
//   저장: save.moon = { n: 그 달이 뜬 밤의 번호, k: 그 달에 잡은 수, r: 받은 상(비트), best: 한 달에 가장 많이 잡은 수, tk: 처음 끝까지 해낸 모집권을 받았다 }
//   밤의 번호 = 놀이 시간을 하루(180초)로 나눈 몫. first 번째 밤부터 every 밤마다 뜬다 (9분쯤 뒤 처음, 그 뒤로 15분마다)
DS.MOON = { first: 3, every: 5, am: 1.3, gold: 2, drop: 2, steps: [8, 16, 26], gold0: [200, 40], pay: [1, 2.5, 0],
  // 5.11.0 달 먹는 늑대: at 마리를 잡으면 나타난다 (부대보다 L 레벨 위의 어미늑대 보스). 사냥 상(8 · 16마리)의 알림과 겹치지 않게 그 사이에 둔다.
  //   hp · atk: [부대 레벨, 배율] 사이를 곧게 잇는다. 부대가 자랄수록 적 체력에 견준 화력이 훨씬 커져서, 싸움이 30초쯤 가도록 진행 단계별 봇 부대로 재서 맞췄다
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
// 붉은 달 무리 하나를 잡았다 (순수). 돌려주는 것: null 또는 { k, step: 새로 넘은 단계(0부터) 또는 -1, gold, prot, tk }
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
// 달 먹는 늑대: 부대보다 조금 높은 레벨의 어미늑대 보스 (순수)
DS.moonWolfSpec = function (save, zone, x, y) {
  var W = DS.MOON.wolf, pl = Math.max(1, DS.partyL(save)), L = pl + W.L, F = DS.FIELD_EN || {};
  // 들판의 기본 세기를 받되, 지도 밖의 큰 배율(zx)은 체력에 네제곱근만 받는다 (부대 레벨에 이미 맞춘 보스라 그대로 곱하면 잡을 수 없다)
  var X = F.zx && F.zx[zone], o = { boss: 'shewolf', x: x, y: y, grp: 'mw', zone: zone, diff: F.diff || 1, hm: (F.hm || 1) * (X ? Math.pow(X.hm, 0.25) : 1), am: F.am || 1 };
  var u = DS.enemySpec('wolf', L, o);
  if (!u) return null;
  var hk = curve(W.hp, pl), ak = curve(W.atk, pl);
  u.name = '달 먹는 늑대'; u.title = '달못의 달을 노리는 그늘'; u.moonWolf = 1; u.night = 1;
  u.hp = u.mhp = Math.round(u.mhp * hk); u.atk = Math.round(u.atk * ak); if (u.mag) u.mag = Math.round(u.mag * ak);
  u.exp = Math.round((u.exp || 0) * W.exp); u.gold = Math.round((u.gold || 0) * W.gold);
  return u;
};
// 늑대를 잡았다 (순수): 유니크 장비 하나와 잡은 수. 돌려주는 것: { drops, n }
DS.moonWolfKill = function (save, e, rnd) {
  DS.moonFix(save);
  var m = save.moon || (save.moon = { n: DS.nightNo(save), k: 0, r: 0, best: 0, tk: 0, w: 0, wolves: 0 });
  m.w = 2; m.wolves = (m.wolves || 0) + 1;
  var drops = [];
  if (DS.bountyReward) drops = DS.bountyReward(save, { id: 'mw' + m.n, title: '달 먹는 늑대', L: e.L, z: e.zone || save.zone, r: { grade: DS.MOON.wolf.grade } }, rnd).filter(function (d) { return d && d.kind !== 'bounty'; });
  return { drops: drops, n: m.wolves };
};
// ── 5.70.0 미리 싸워 보기 (주인 요청: 「대충 난이도를 표시해줘야할듯」): 지금 부대의 사본이 늑대와 몰래 몇 번 싸워 보고, 그 결과로 어려움을 말한다. 저장과 싸움터는 건드리지 않는다 ──
//   live: 지금 싸움터의 우리 편 (있으면 지금 남은 체력과 마나로 싸운다) · 한 번에 0.1초쯤이라 화면에서는 한 판씩 끊어 돌린다 (moonTry 를 runs 번)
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
// 결과 몇 판 → 다섯 단계. 이겨도 쓰러지는 사람이 있으면 「할 만함」이 아니다 (쓰러진 사람은 돌아오지 못한다)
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
// 전리품: 밤 무리의 처치에는 떨어질 확률을 곱한다 (싸움 엔진이 처치 소식에 night 를 실어 준다)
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
// ── 화면 (브라우저에서만): 밤에 들판에 처음 들어서면 한 번 알려 준다 ──
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui;
DS.nightHello = function (z) {
  var G = DS.G, s = G && G.save;
  if (!s || !z || z.town || !DS.isNight(s) || DS.isBlood(s) || (s.seen && s.seen.night)) return;
  (s.seen = s.seen || {}).night = 1;
  setTimeout(function () { if (DS.G.zone === z && !DS.G.scn) U.toast('밤이다. 밤에 나온 무리는 더 아프지만 골드와 장비를 더 준다', 4200); }, 1600);
};
// 들판에 이미 나와 있던 무리도 붉은 달에 물든다 (보스, 정예, 숙적, 금빛 무리는 그대로)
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
// 단계를 넘을 때마다 크게 알린다. 그 사이의 처치는 위쪽 딱지의 숫자만 오른다.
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
// 늑대가 나타나기 앞에 묻는다: 싸운다 · 퇴각한다 (주인 요청). 창이 떠 있는 동안 싸움터는 멈춘다. 퇴각하면 이번 달에는 더 오지 않고, 다음 붉은 달에 다시 온다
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
  // 붉은 달빛: 마을과 들판의 밤을 붉게 물들인다 (한 겹. 그림을 줄인 기기에서도 같다)
  if (state === 1 && !G.scn && this.sim && (this.sim.mode === 'zone' || this.sim.mode === 'town') && this.cam) {
    g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.17; g.fillStyle = '#d3122e';
    g.fillRect(this.cam.x, this.cam.y, this.W / this.k, this.H / this.k); g.restore();
  }
  return r;
};
})();
