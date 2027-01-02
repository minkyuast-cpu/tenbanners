









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


DS.PLAY = {
  exitL: 20,                                   // 마을로 나가는 출구에서 이 칸 안의 무리는 지역 가운데 레벨을 넘지 않는다 (들머리가 아닌 마을 출구 — 돌마루의 도담 쪽 · 추동 나루의 가온 쪽)
  chest: { n: 3, big: 4, gap: 14, gold: 0.5, uq: 0.1, item: 0.3 },      // 지역마다 3 (넓은 곳 4) · 골드 = 그 지역 첫 시나리오 골드의 반 · 10% 유니크 · 30% 소모품 · 나머지 보통 장비
  stele: { merit: 10 },                        // 싸운 가문마다 공훈 (× 2)
  rest: { n: 2, heal: 0.3, amb: 0.3 },         // HP · 마나 +30% · 게이지 가득 · 30% 로 기습
  lair: { n: 2, big: 3, add: 2, gap: 16, respawn: 600, gold: 30, hiTier: 6 },      // 무리 +2 · 600초 뒤 다시 · 첫 처치: 유니크(6단부터 높은 굴림) + 처치 골드 × 30
  den: { n: 2, far: 25, gap: 20 },
  bigArea: 5100,
  xp: { per: 5, step: 0.04, cap: 0.4, minL: -8 },
  dare: { gap: 3, gold: 0.1, goldMax: 1.5, uq: 0.05, uqMax: 0.6, prot: 8 },      // 권장보다 gap 레벨 넘게 낮으면: 레벨마다 골드 +10% (많아야 +150%) · 유니크 한 번 더 5%p 씩 (많아야 60%) · 8레벨부터 강화 보호 부적 1
  dex: { gold: 10, know: 30, items: { herb: 1, mana: 1, endo: 1 } },
  sweep: { at: [0.25, 0.5, 1], merit: 20 },
  gold: { every: [180, 300], p: 0.5, n: [3, 4], dist: [8, 10], gold: 5, drop: 3, life: 40, dL: -1 },      // 금빛 무리: 들판에서 3~5분마다 절반의 확률 (기습과는 따로 센다), 골드 5배 · 드랍 3배, 40초 안에 건드리지 않으면 달아난다
  hunt: { hp: 0.5, hpGo: 0.85, g: 30, gGo: 70 }      // 쉬었다 간다: 평균 HP 50% · 게이지 30 아래면 쉬고, 85% · 70 이 되면 다시 나선다
};
var C = DS.PLAY;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function md(ax, ay, bx, by) { return Math.abs(ax - bx) + Math.abs(ay - by); }
function zname(z) { return (DS.ZONES[z] && DS.ZONES[z].name) || z; }
function firstScn(z) { var s = null; DS.SCENARIOS.forEach(function (x) { if (x.zone === z && (!s || x.id < s.id)) s = x; }); return s; }
function balGold() { return (DS.BAL && DS.BAL.gold) || 1; }
function cyc(save) { return DS.cycKey ? DS.cycKey(save) : 'g1r0'; }
function say(sim, e) { if (sim && sim.emit) sim.emit(e); }
DS.playQ = [];      // 화면에 띄울 한 줄들 (화면이 없으면 쌓이기만 한다 — 많아야 20)
function note(t) { DS.playQ.push(t); if (DS.playQ.length > 20) DS.playQ.shift(); }


DS.fieldDress = function (id, Z, o) {
  var w = o.w, h = o.h, g = o.g, land = o.land, pois = o.pois, sp = o.spawns, BL = o.block || {}, entry = pois[0];
  if (!entry || !sp || !sp.length) return;
  var big = w * h >= C.bigArea, mid = Math.round((Z.L[0] + Z.L[1]) / 2), Lx = Math.min(Math.max(100, Z.L[1]), Z.L[1] + ((DS.RESPAWN && DS.RESPAWN.over) || 0));
  var fixed = pois.slice(), made = [], x, y, i;
  function dFix(x, y) { var d = 1e9; for (var i = 0; i < fixed.length; i++) d = Math.min(d, md(x, y, fixed[i].x, fixed[i].y)); return d; }
  function dPack(x, y) { var d = 1e9; for (var i = 0; i < sp.length; i++) d = Math.min(d, md(x, y, sp[i].x, sp[i].y)); return d; }
  function dMade(x, y) { var d = 1e9; for (var i = 0; i < made.length; i++) d = Math.min(d, md(x, y, made[i].x, made[i].y)); return d; }
  function ground(x, y) { var ch = g[y] && g[y][x]; return !!ch && !!land[x + ',' + y] && !BL[ch] && ch !== 'L' && ch !== 'r' && ch !== '=' && ch !== 'H'; }
  function room(x, y) { var n = 0; for (var yy = y - 1; yy <= y + 1; yy++) for (var xx = x - 1; xx <= x + 1; xx++) if (ground(xx, yy)) n++; return n >= 7; }
  function put(p) { pois.push(p); made.push(p); return p; }

  sp.forEach(function (s) { s.Lx = Lx; });
  pois.forEach(function (p) {
    if (p.t !== 'exit' || p === entry || !DS.ZONES[p.to] || !DS.ZONES[p.to].town) return;
    sp.forEach(function (s) { if (md(s.x, s.y, p.x, p.y) < C.exitL && s.L > mid) s.L = mid; });
  });

  var lairs = [], nL = big ? C.lair.big : C.lair.n;
  sp.filter(function (s) { return dFix(s.x, s.y) >= 16; }).sort(function (a, b) { return md(b.x, b.y, entry.x, entry.y) - md(a.x, a.y, entry.x, entry.y); }).forEach(function (s) {
    if (lairs.length < nL && lairs.every(function (q) { return md(q.x, q.y, s.x, s.y) >= C.lair.gap; })) lairs.push(s);
  });
  lairs.forEach(function (s, i) {
    var n0 = s.list.length; s.lair = i + 1; s.respawn = C.lair.respawn;
    for (var k = 0; k < C.lair.add; k++) s.list.push(s.list[(n0 - 1 - k % n0 + n0) % n0]);
    put({ t: 'lair', x: s.x, y: s.y, gid: s.id, k: 'L' + s.id });
  });

  var tiles = [];
  for (y = 3; y < h - 3; y++) for (x = 3; x < w - 3; x++) if (ground(x, y) && room(x, y)) tiles.push([x, y]);
  function best(score) { var b = null, bs = -1e9; for (var i = 0; i < tiles.length; i++) { var s = score(tiles[i][0], tiles[i][1]); if (s > bs) { bs = s; b = tiles[i]; } } return bs > -1e8 ? b : null; }

  for (i = 0; i < C.den.n; i++) {
    var dn = best(function (x, y) { if (dPack(x, y) < 5 || dMade(x, y) < 8) return -1e9; var d = dFix(x, y); made.forEach(function (q) { if (q.t === 'den') d = Math.min(d, md(x, y, q.x, q.y) - (C.den.gap - C.den.far)); }); return d; });
    if (dn) put({ t: 'den', x: dn[0], y: dn[1], k: 'd' + i });
  }

  var nC = big ? C.chest.big : C.chest.n, ci = 0;
  sp.filter(function (s) { return !s.lair; }).sort(function (a, b) { return dFix(b.x, b.y) - dFix(a.x, a.y); }).forEach(function (s) {
    if (ci >= nC || made.some(function (q) { return q.t === 'chest' && md(q.x, q.y, s.x, s.y) < C.chest.gap; })) return;
    var at = null, bd = 1e9;
    for (var yy = s.y - 3; yy <= s.y + 3; yy++) for (var xx = s.x - 3; xx <= s.x + 3; xx++) {
      var d = md(xx, yy, s.x, s.y); if (d < 2 || d > 3 || !ground(xx, yy) || dMade(xx, yy) < 3) continue;
      var sc = d * 10 + ((xx * 7 + yy * 13) % 7); if (sc < bd) { bd = sc; at = [xx, yy]; }
    }
    if (at) put({ t: 'chest', x: at[0], y: at[1], gid: s.id, fp: 1, k: 'c' + ci++ });
  });

  var st = best(function (x, y) { return dPack(x, y) < 3 || dMade(x, y) < 6 || dFix(x, y) < 8 ? -1e9 : md(x, y, entry.x, entry.y); });
  if (st) put({ t: 'stele', x: st[0], y: st[1], fp: 1, k: 's' });

  var far = 1; tiles.forEach(function (t) { far = Math.max(far, md(t[0], t[1], entry.x, entry.y)); });
  function restOk(x, y) { return dPack(x, y) >= 4 && dFix(x, y) >= 10 && dMade(x, y) >= 8; }
  var r0 = best(function (x, y) { return restOk(x, y) ? -Math.abs(md(x, y, entry.x, entry.y) - far * 0.4) : -1e9; });
  if (r0) put({ t: 'rest', x: r0[0], y: r0[1], fp: 1, k: 'r0' });
  var r1 = r0 && C.rest.n > 1 ? best(function (x, y) { return restOk(x, y) && md(x, y, entry.x, entry.y) >= far * 0.45 ? md(x, y, r0[0], r0[1]) : -1e9; }) : null;
  if (r1) put({ t: 'rest', x: r1[0], y: r1[1], fp: 1, k: 'r1' });
};

function fpState(save) { var k = cyc(save); if (!save.fp || typeof save.fp !== 'object' || save.fp.k !== k || !save.fp.d || typeof save.fp.d !== 'object') save.fp = { k: k, d: {} }; return save.fp; }
DS.fpDone = function (save, zone, key) { return !!(save && save.fp && save.fp.k === cyc(save) && save.fp.d && save.fp.d[zone + ':' + key]); };
function lairMap(zone) { var z = DS.buildZone(zone); if (!z._lair) { z._lair = {}; z.spawns.forEach(function (s) { if (s.lair) z._lair[s.id] = s; }); } return z._lair; }
function lairName(zone, s, type) {
  var tl = (DS.LORE && DS.LORE.bounty && DS.LORE.bounty.titles) || ['이름난'], Z = DS.ZONES[zone] || {};
  return tl[((Z.seed || 7) * 5 + s.lair * 11 + s.x) % tl.length] + ' ' + ((DS.foeLook ? DS.foeLook(type, zone).n : (DS.ENEMIES[type] || {}).name) || '우두머리');
}
function houseMerit(save, per) {
  var n = 0; if (!DS.hAdd || !per) return 0;
  save.party.forEach(function (id) { var hc = save.chars[id]; if (!hc || hc.down || hc.vac) return; DS.hAdd(save, hc, per * 2); n += per * 2; });
  return n;
}
function cats(save) { try { return DS.rosterCats ? DS.rosterCats(save) : null; } catch (x) { return null; } }
function gearDrop(save, o, rnd, at) {
  if (!DS.rollGear || !DS.lootPut) return null;
  var id = o.plain && DS.rollPlain ? DS.rollPlain({ L: o.L, type: o.type, save: save }, rnd) : DS.rollGear({ L: o.L, type: o.type, boss: !!o.boss, cats: cats(save), grade: o.grade || 3, zone: o.zone, save: save }, rnd);
  return id ? DS.lootPut(save, id, { at: at }) : null;
}


DS.poiOpen = function (save, zone, p, sim, rnd) {
  rnd = rnd || Math.random;
  var st = fpState(save), key = zone + ':' + p.k, Z = DS.ZONES[zone] || {}, z = DS.buildZone(zone);
  if (p.t === 'chest') {
    if (st.d[key]) return { why: '이미 연 상자다' };
    st.d[key] = 1;
    var sp = z.spawns.filter(function (s) { return s.id === p.gid; })[0], L = sp ? sp.L : (Z.L || [1])[0], s0 = firstScn(zone);
    var gold = Math.round((s0 ? DS.scnGold(s0) : 100) * C.chest.gold * balGold()), drops = [], r = rnd(), d;
    save.gold = (+save.gold || 0) + gold;
    if (r < C.chest.uq) d = gearDrop(save, { L: L, type: sp && sp.list[0], grade: 3, zone: zone }, rnd, zname(zone));
    else if (r < C.chest.uq + C.chest.item) { ['herb', 'mana'].forEach(function (k) { var n = DS.giveItem ? DS.giveItem(save, k, 1) : 0; if (n) drops.push({ kind: 'item', id: k, n: n, name: DS.ITEMS[k].name }); }); }
    else d = gearDrop(save, { L: L, type: sp && sp.list[0], plain: 1 }, rnd, zname(zone));
    if (d) drops.push(d);
    return { kind: 'chest', gold: gold, drops: drops };
  }
  if (p.t === 'stele') {
    var first = !st.d[key]; st.d[key] = 1;
    return { kind: 'stele', first: first, merit: first ? houseMerit(save, C.stele.merit) : 0, lines: (DS.STELE[zone] || DS.STELE.dawn).slice() };
  }
  if (p.t === 'rest') {
    var pl = sim && sim.pl; if (!sim || !pl) return { why: '여기서는 쉴 수 없다' };
    if (sim.combat) return { why: '싸우는 중에는 쉴 수 없다' };
    if (pl.rest[p.k]) return { why: '이 쉼터는 이미 썼다. 다른 곳에 다녀오면 다시 쓸 수 있다' };
    pl.rest[p.k] = 1; DS.restHere(sim, C.rest.heal);
    var amb = false, F = sim.fld;
    if (F && !F.amb && !F.boss && DS.fieldAuto && DS.fieldAuto(F) && rnd() < C.rest.amb && DS.fieldForce) amb = DS.fieldForce('ambush', sim) === '';
    return { kind: 'rest', amb: amb };
  }
  return { why: '' };
};

DS.restHere = function (sim, k) {
  sim.units.forEach(function (u) {
    if (u.dead || u.side !== 'ally') return;
    u.hp = Math.min(u.mhp, Math.round(u.hp + u.mhp * k)); if (u.mmp) u.mp = Math.min(u.mmp, Math.round(u.mp + u.mmp * k)); u.gauge = 100;
  });
};

DS.STELE = {
  dawn:   ['여기까지 걸어온 애가 있네. 나 때는 이 돌이 길 끝이었다.', '끝은 무슨. 밥 먹으러 돌아가던 자리다.', '돌에 이름 새기지 마라. 공훈으로 새겨라.'],
  windy:  ['엑스포공원 끝이다. 모자 날아간 사람 손.', '내 모자는 아직도 저 아래 어딘가 있다.', '찾으면 갖다 놔라. 공훈 쳐 준다.'],
  stone:  ['계족산 맨 끝까지 왔구나. 다리 안 아프냐.', '아프다고 하면 업어 줄 것도 아니면서.', '업지는 못해도 적어는 준다. 다녀간 걸로.'],
  coast:  ['물 빠질 때만 보이는 돌이다. 운 좋은 줄 알아라.', '나는 세 번 왔는데 세 번 다 하늘에 떠 있었다.', '그래서 네 이름만 없는 거다.'],
  isle:   ['섬 끝에 뭐가 있나 했더니 우리 낙서네.', '낙서 아니다. 기록이다.', '기록이면 글씨 좀 똑바로 써라.'],
  desert: ['여기는 해가 안 진다. 낮잠 자기 좋다.', '이천 년을 못 자 봐라. 부럽지도 않다.', '…그래도 그늘은 여기가 제일 시원해.'],
  mire: ['여기 우리 동네랑 똑같은데 아무도 없다.', '있는데 안 움직이는 거야.', '그럼 왔다고 적어 두자. 볼 사람 있겠지.'],
  spire: ['대전역에서 가락국수 먹다 기차 놓쳤다.', '아직 두 번밖에 안 울렸어. 지금 뛰어!', '한 그릇 더 시켰다. 너 먼저 가라.'],
  ash: ['불 꺼진 데서는 발밑부터 봐라.', '난 발밑만 보다가 이마를 찧었다.', '그러게 옆 사람을 보라니까.'],
  end: ['테미고개부터 한빛탑까지 몇 걸음이냐.', '세다가 네가 자꾸 말 걸어서 까먹었다.', '다행이다. 너 혼자 걷는 줄 알았어.'],
  beyond: ['식장산 송신탑에 빨간 불이 한 번.', '나도 등불을 한 번 들었다.', '전민동 쪽에서도 누가 한 번 들더라.'],
  starfall: ['저 붉은 등불이 천마신교의 산문이야.', '열 마존이 지키는 길을 지나야 해.', '땅이 울리면 길을 비켜. 천마가 걷고 있거든.']
};

DS.playMark = function (z, save, sim) {
  if (!z || !z.pois || !save) return;
  var F = sim && sim.fld, B = F && F.boss, pl = sim && sim.pl;
  z.pois.forEach(function (p) {
    if (p.t === 'chest') { var op = DS.fpDone(save, z.id, p.k); p.done = op; p.label = op ? '' : '보물 상자'; p.sub = ''; p.state = 'open'; p.lx = p.x; p.ly = p.y - 0.9; }
    else if (p.t === 'stele') { p.done = DS.fpDone(save, z.id, p.k); p.label = '선대의 표석'; p.sub = ''; p.state = p.done ? 'lock' : 'open'; p.lx = p.x; p.ly = p.y - 1.1; }
    else if (p.t === 'rest') { p.done = !!(pl && pl.rest[p.k]); p.label = '쉼터'; p.sub = ''; p.state = p.done ? 'lock' : 'open'; p.lx = p.x; p.ly = p.y - 1.1; }
    else if (p.t === 'lair') { p.done = DS.fpDone(save, z.id, p.k); p.label = '소굴'; p.sub = p.done ? '' : '어스름이 고인 곳'; p.state = p.done ? 'lock' : 'open'; p.lx = p.x; p.ly = p.y - 1.9; }
    else if (p.t === 'den') {
      var here = !!(B && B.far && B.den === p && !B.u.dead), out = !!(B && !B.far && B.den === p && !B.u.dead);      // out = 보스가 터에서 나와 맞서는 중: 표지를 걷는다 (보스 · 말풍선 · 숫자를 덮던 것)
      p.boss = here ? B.u.name : ''; p.label = here ? B.u.name : out ? '' : '필드 보스의 터'; p.sub = here ? '필드 보스' : ''; p.state = here ? 'next' : 'lock'; p.lx = p.x; p.ly = p.y - 1.5;
    }
  });
};

DS.fieldDen = function (sim, F) {
  var z = DS.buildZone(F.zone), l = sim.byId[sim.leader] || sim.cmds()[0], dens = z.pois.filter(function (p) { return p.t === 'den'; });
  if (!dens.length || !l) return null;
  var meet = (DS.FIELD && DS.FIELD.boss.meet) || 11, farD = dens.filter(function (p) { return md(p.x, p.y, l.x, l.y) > meet; }), pool = farD.length ? farD : dens;
  var d = pool[Math.floor(F.rnd() * pool.length)], at = sim.freeNear ? sim.freeNear(d.x, d.y, 'foot', 6) : { x: d.x, y: d.y };
  return at ? { x: at.x, y: at.y, poi: d } : null;
};
var DIRW = ['동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽', '북쪽', '북동쪽'];
DS.dirWord = function (dx, dy) { if (!dx && !dy) return '바로 곁'; return DIRW[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]; };


DS.xpBonus = function (save) { var n = save && save.xp ? +save.xp.n || 0 : 0; return Math.min(C.xp.cap, Math.floor(n / C.xp.per) * C.xp.step); };
DS.xpInfo = function (save) { var n = save && save.xp ? +save.xp.n || 0 : 0, b = DS.xpBonus(save); return { n: n, pct: Math.round(b * 100), text: n ? '원정 ' + n + '무리' + (b > 0 ? ', 골드와 전리품 +' + Math.round(b * 100) + '%' : '') : '' }; };
DS.xpEnd = function (save, why) {
  if (!save || !save.xp) return 0;
  var b = DS.xpBonus(save); delete save.xp;
  if (b > 0) note(why === 'fall' ? '가주가 쓰러졌다. 원정 보너스가 끝났다' : '마을에 돌아왔다. 원정 보너스가 끝났다');
  return b;
};
function packDown(sim, pl, e) {
  var sv = pl.save;
  if (e.L >= DS.partyL(sv) + C.xp.minL) {
    var b0 = DS.xpBonus(sv); if (!sv.xp || typeof sv.xp !== 'object') sv.xp = { n: 0 }; sv.xp.n = (+sv.xp.n || 0) + 1;
    var b1 = DS.xpBonus(sv); if (b1 > b0) say(sim, { t: 'play', k: 'xp', n: sv.xp.n, pct: Math.round(b1 * 100), max: b1 >= C.xp.cap });
  }
  var r = DS.sweepHit(sv, pl.zone, e.gid, sim.fld ? sim.fld.rnd : null);
  if (r && r.got.length) say(sim, { t: 'play', k: 'sweep', zone: pl.zone, pct: r.pct, got: r.got, x: e.x, y: e.y });
}


function swState(save) { var k = cyc(save); if (!save.sw || typeof save.sw !== 'object' || save.sw.k !== k || !save.sw.z || !save.sw.r) save.sw = { k: k, z: {}, r: {} }; return save.sw; }
DS.sweepInfo = function (save, zone) {
  var z = DS.ZONES[zone] && !DS.ZONES[zone].town ? DS.buildZone(zone) : null, of = z ? z.spawns.length : 0, S = save && save.sw && save.sw.k === cyc(save) ? save.sw : null;
  var n = S && S.z[zone] ? Object.keys(S.z[zone]).length : 0; n = Math.min(n, of);
  return { n: n, of: of, pct: of ? Math.floor(n / of * 100) : 0, lvl: S ? +S.r[zone] || 0 : 0, text: of ? '소탕 ' + n + ' / ' + of : '' };
};
DS.sweepHit = function (save, zone, gid, rnd) {
  if (!save || !DS.ZONES[zone] || DS.ZONES[zone].town || gid == null) return null;
  var S = swState(save), m = S.z[zone] || (S.z[zone] = {}), z = DS.buildZone(zone);
  if (m[gid] || !z.spawns.some(function (s) { return s.id === gid; })) return { got: [], pct: DS.sweepInfo(save, zone).pct };
  m[gid] = 1;
  var I = DS.sweepInfo(save, zone), got = [], lv = +S.r[zone] || 0, s0 = firstScn(zone), Z = DS.ZONES[zone];
  while (lv < C.sweep.at.length && I.n >= Math.ceil(I.of * C.sweep.at[lv])) {
    lv++; var o = { lv: lv, pct: Math.round(C.sweep.at[lv - 1] * 100) };
    if (lv === 1) { o.gold = Math.round((s0 ? DS.scnGold(s0) : 100) * balGold()); save.gold = (+save.gold || 0) + o.gold; }
    else { var d = gearDrop(save, { L: Z.L[1], boss: true, grade: lv === 2 ? 3 : 4, zone: zone }, rnd || Math.random, zname(zone)); if (d) o.drop = d; if (lv === 3) o.merit = houseMerit(save, C.sweep.merit); }
    got.push(o);
  }
  S.r[zone] = lv;
  return { got: got, pct: I.pct, n: I.n, of: I.of };
};


var es0 = DS.enemySpec;
if (es0) DS.enemySpec = function (type, L, o) {
  var u = es0.apply(this, arguments);
  if (!o || o.boss || o.grp == null || o.gi == null || !o.zone || !DS.ZONES[o.zone] || DS.ZONES[o.zone].town) return u;
  var s = lairMap(o.zone)[o.grp]; if (!s || !DS.BTY) return u;
  var E = DS.BTY.elite, M = o.gi === 0 ? E.boss : E.crew;
  u.hp = u.mhp = Math.round(u.hp * M.hp); u.atk = Math.round(u.atk * M.atk); u.mag = Math.round(u.mag * M.atk);
  if (M.def) { u.def = Math.round(u.def * M.def); u.res = Math.round(u.res * (M.res || M.def)); }
  u.gold = Math.round(u.gold * M.gold);
  if (o.gi === 0) { u.name = lairName(o.zone, s, type); u.title = '소굴의 우두머리'; u.elite = 'lair'; u.lair = s.id; }
  else { u.name = '정예 ' + u.name; u.eliteCrew = 'lair'; }
  return u;
};
function lairDown(sim, pl, v) {
  var sv = pl.save, st = fpState(sv), key = pl.zone + ':L' + v.lair;
  if (st.d[key]) return;
  st.d[key] = 1;
  var rnd = sim.fld ? sim.fld.rnd : Math.random, hi = DS.partyTier && DS.partyTier(sv) >= C.lair.hiTier;
  var gold = Math.round(DS.killGoldL(v.L) * C.lair.gold / 10) * 10, d = gearDrop(sv, { L: v.L, type: v.type, boss: true, grade: hi ? 4 : 3, zone: pl.zone }, rnd, zname(pl.zone));
  gold = Math.round(gold * balGold()); sv.gold = (+sv.gold || 0) + gold;
  say(sim, { t: 'play', k: 'lair', name: v.name, x: v.x, y: v.y, gold: gold, drops: d ? [d] : [] });
}


function keepSrc(w, orig) {      // field.js 와 같은 까닭: loot.js 가 엔진 소스에서 칸 이름을 찾는다
  var mine = Function.prototype.toString.call(w);
  try { Object.defineProperty(w, 'toString', { value: function () { return String(orig) + '\n' + mine; }, configurable: true, writable: true }); } catch (x) {}
  return w;
}
var fe0 = DS.fieldEnter;
if (fe0) DS.fieldEnter = function (sim, z, save, o) {
  var F = fe0.apply(this, arguments);
  if (sim && save && z) {
    if (sim.mode === 'town') DS.xpEnd(save, 'town');
    else if (sim.mode === 'zone' && !z.town) { sim.pl = { save: save, zone: z.id, rest: {}, resting: false }; DS.playMark(z, save, sim); }
  }
  return F;
};
var P = DS.Sim && DS.Sim.prototype;
if (P) {
  var kill0 = P.kill;
  P.kill = function (v, by) {
    var pl = this.pl; if (!pl || !v || v.dead || this.mode !== 'zone') return kill0.call(this, v, by);
    var n = this.ev.length, sv = pl.save, b = DS.xpBonus(sv), r = kill0.call(this, v, by), i, e;
    if (v.side === 'ally') { if (v.role === 'cmd') DS.xpEnd(sv, 'fall'); return r; }
    if (v.side !== 'enemy') return r;
    var evs = this.ev.slice(n);
    for (i = 0; i < evs.length; i++) {
      e = evs[i]; if (e._pl) continue; e._pl = 1;      // 한 번의 쓰러뜨림 안에서 또 쓰러진 적(터지는 화살)은 안쪽에서 이미 셌다
      if (e.t === 'reward' && v.gp) e.gp = 1;
      if (e.t === 'reward' && b > 0 && !e.sum) { e.gold = Math.round((e.gold || 0) * (1 + b)); e.xb = b; }
      else if (e.t === 'pack') packDown(this, pl, e);
    }
    if (v.lair != null) lairDown(this, pl, v);
    return r;
  };
  keepSrc(P.kill, kill0);
  var tick0 = P.tick;
  P.tick = keepSrc(function (dt) {
    tick0.call(this, dt);
    var pl = this.pl, g = pl && pl.gp, F = this.fld; if (!pl || this.result) return;
    if (!g) {      // 다음 금빛 무리를 잰다 (싸우는 중 · 기습 · 보스 싸움에는 미룬다, 봇은 부르지 않는다)
      if (!F || F.bot || this.mode !== 'zone') return;
      if (pl.gpAt == null) pl.gpAt = this.t + C.gold.every[0] + F.rnd() * (C.gold.every[1] - C.gold.every[0]);
      if (this.t < pl.gpAt || this.combat || F.amb || (F.boss && !F.boss.far)) return;
      pl.gpAt = null; if (F.rnd() < C.gold.p) DS.goldPack(this, F);
      return;
    }
    var live = g.us.filter(function (m) { return !m.dead; }), self = this;
    if (!live.length) { pl.gp = null; say(this, { t: 'play', k: 'goldEnd', win: 1 }); }
    else if (this.t >= g.until && live.every(function (m) { return !m.aggro; })) { live.forEach(function (m) { self.flee(m); }); pl.gp = null; say(this, { t: 'play', k: 'goldEnd', win: 0 }); }
  }, tick0);
}

DS.goldPack = function (sim, F) {
  var pl = sim.pl, u = sim.byId[sim.leader] || sim.cmds()[0]; if (!pl || !u || !F) return null;
  var list = sim.flood(u, 60, 1), w = sim.w, tiles = [], Z = F.def, r = F.rnd, i, K = C.gold;
  for (i = 0; i < list.length; i++) { var j = list[i], x = j % w, y = (j - x) / w, d = md(x, y, u.x, u.y); if (d >= K.dist[0] && d <= K.dist[1] && !sim.occ[j] && sim.kind[j] !== 'lava') tiles.push([x, y]); }
  if (!tiles.length) return null;
  var at = tiles[Math.floor(r() * tiles.length)], L = Math.max(Z.L[0], Math.min(Z.L[1], DS.partyL(pl.save) + K.dL)), n = K.n[0] + Math.floor(r() * (K.n[1] - K.n[0] + 1)), us = [];
  var f = Math.max(0, Math.min(1, (L - Z.L[0]) / Math.max(1, Z.L[1] - Z.L[0]))), nm = Z.mobs.length;
  pl.gpN = (pl.gpN || 0) + 1;
  for (i = 0; i < n; i++) {
    var type = Z.mobs[Math.max(0, Math.min(nm - 1, Math.round(f * (nm - 1) + (r() * 2.4 - 1.2))))], spec = sim.mk(type, { x: at[0], y: at[1], grp: 'gp' + pl.gpN, L: L });
    spec.x = at[0]; spec.y = at[1]; spec.hx = at[0]; spec.hy = at[1]; spec.gold = Math.round((spec.gold || 0) * K.gold); spec.name = '금빛 ' + spec.name; spec.gp = 1;
    var m = sim.add(spec); if (m) us.push(m);
  }
  if (!us.length) return null;
  pl.gp = { us: us, until: sim.t + K.life, x: at[0], y: at[1] };
  say(sim, { t: 'play', k: 'gold', x: at[0], y: at[1], n: us.length, lx: u.x, ly: u.y });
  return pl.gp;
};
var rd0 = DS.rollDrop;
if (rd0) DS.rollDrop = function (save, e, rnd) {
  var out, k = e && e.xb > 0 && DS.DROP ? 1 + e.xb : 1; if (e && e.gp && DS.DROP) k *= C.gold.drop;
  if (k === 1) out = rd0.apply(this, arguments);
  else { var m = DS.DROP.mul; DS.DROP.mul = m * k; try { out = rd0.apply(this, arguments); } finally { DS.DROP.mul = m; } }
  if (save && e) { try { DS.dexHit(save, e); } catch (x) {} }
  return out;
};



DS.dexHit = function (save, e) {
  if (!e || e.sum || e.boss || !own(DS.ENEMIES, e.type)) return null;
  if (!save.dex || typeof save.dex !== 'object' || Array.isArray(save.dex)) save.dex = {};
  var c = save.dex[e.type] = (+save.dex[e.type] || 0) + 1, nm = DS.foeLook ? DS.foeLook(e.type).n : DS.ENEMIES[e.type].name, out = { type: e.type, n: c };
  if (c === 1) {
    out.gold = Math.round(C.dex.gold * Math.max(1, +e.L || 1) * balGold()); save.gold = (+save.gold || 0) + out.gold;
    note('처음 잡았다: ' + nm + '. 골드 +' + out.gold.toLocaleString());
    if (!save.dexz || typeof save.dexz !== 'object' || Array.isArray(save.dexz)) save.dexz = {};
    for (var z in DS.ZONES) {
      var mobs = DS.ZONES[z].mobs; if (!mobs || save.dexz[z] || mobs.indexOf(e.type) < 0) continue;
      if (!mobs.every(function (k) { return !own(DS.ENEMIES, k) || save.dex[k] > 0; })) continue;
      save.dexz[z] = 1; for (var k in C.dex.items) if (DS.giveItem && own(DS.ITEMS, k)) DS.giveItem(save, k, C.dex.items[k]);
      note(zname(z) + '의 몬스터를 모두 만났다. 소모품을 받았다'); (out.zones = out.zones || []).push(z);
    }
  } else if (c === C.dex.know) note('몬스터 도감: ' + nm + '의 약점을 알아냈다');
  return out;
};

DS.dexWeak = function (type) {
  var E = DS.ENEMIES[type]; if (!E) return '';
  var L = 30, df = E.base.def + E.grow.def * (L - 1), rs = E.base.res + E.grow.res * (L - 1), out = [];
  out.push(rs < df * 0.75 ? '마법에 약하다' : df < rs * 0.75 ? '무기에 약하다' : '무기와 마법을 고르게 막는다');
  if (E.rng && E.rng[1] > 1) out.push('멀리서 때린다. 붙으면 약하다');
  if (E.mt === 'fly') out.push('날아다닌다. 땅을 가리지 않는다');
  else if (E.spd >= 12) out.push('손이 빠르다');
  else if (E.spd <= 7) out.push('굼뜨다');
  return out.join('. ');
};
DS.dexList = function (save) {
  var d = (save && save.dex) || {}, seen = {}, out = [];
  function row(k, zone) { var E = DS.ENEMIES[k]; if (!E || seen[k]) return; seen[k] = 1; var n = +d[k] || 0; out.push({ type: k, zone: zone, name: E.name, sprite: E.sprite, n: n, info: n > 0 ? E.info || '' : '', kin: n > 0 && DS.stemKin ? DS.stemKin(k, save) : '', other: n > 0 && DS.stemOther ? DS.stemOther(k, save) : [], weak: n >= C.dex.know ? DS.dexWeak(k) : '' }); }
  for (var z in DS.ZONES) if (DS.ZONES[z].mobs) DS.ZONES[z].mobs.forEach(function (k) { row(k, z); });
  for (var k in DS.ENEMIES) if (d[k] > 0) row(k, '');      // 시나리오 · 갱도에서만 만난 것
  return out;
};
DS.dexCount = function (save) { var l = DS.dexList(save); return { n: l.filter(function (x) { return x.n > 0; }).length, of: l.length }; };


DS.dareInfo = function (save, s, pl) {
  if (!save || !s || s.pit || s.gen || !save.cleared || save.cleared[s.id] || !DS.recL) return null;
  var D = C.dare, L = pl > 0 ? pl : DS.partyL(save), gap = Math.round(DS.recL(s) - L);
  if (!(gap >= D.gap)) return null;
  var g = Math.min(D.goldMax, D.gold * gap), uq = Math.min(D.uqMax, D.uq * gap);
  return { gap: gap, gold: g, uq: uq, prot: gap >= D.prot ? 1 : 0,
    text: '권장보다 ' + gap + '레벨 낮다. 이기면 골드 +' + Math.round(g * 100) + '%, 유니크가 더 나올 확률 ' + Math.round(uq * 100) + '%' + (gap >= D.prot ? ', 강화 보호 부적 1' : '') };
};
var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var G = DS.G, pl = G && G.save === save && G.scnPL && s && G.scnPL.id === s.id && !G.scnPL.pit ? G.scnPL.L : (DS.dareL || 0);
  var d = null; try { d = DS.dareInfo(save, s, pl); } catch (x) { d = null; }
  var out = ac0.apply(this, arguments);
  if (!d || !out || !out.first) return out;
  var add = Math.round(out.gold * d.gold), rnd = DS.dareRnd || Math.random;
  save.gold += add; out.gold += add; out.dare = { gap: d.gap, gold: add };
  if (rnd() < d.uq) {
    var g = gearDrop(save, { L: s.L, boss: true, grade: 3, zone: s.zone }, rnd, s.name);
    if (g) { g.boss = s.boss || 'scn'; out.dare.drop = g; if (G && G.save === save && G.gain) (G.gain.loot = G.gain.loot || []).push(g); }
  }
  if (d.prot && DS.giveItem && own(DS.ITEMS, 'prot')) { var pn = DS.giveItem(save, 'prot', 1); if (pn) { out.items.prot = (out.items.prot || 0) + pn; out.dare.prot = pn; } }
  note('낮은 레벨로 이겼다. 골드 +' + add.toLocaleString() + (out.dare.drop ? ', ' + out.dare.drop.name : '') + (out.dare.prot ? ', 강화 보호 부적 1' : ''));
  return out;
};


DS.huntWait = function (sim, u) {
  var pl = sim.pl, sv = pl && pl.save; if (!sv || !sv.opt || !sv.opt.hr || sim.combat) { if (pl) pl.resting = false; return false; }
  var H = C.hunt, hp = 0, n = 0, gz = 0, gn = 0;
  sim.units.forEach(function (a) { if (a.dead || a.side !== 'ally' || (a.role !== 'cmd' && a.role !== 'merc')) return; hp += a.hp / (a.mhp || 1); n++; if (a.role === 'cmd') { gz += a.gauge; gn++; } });
  hp = n ? hp / n : 1; gz = gn ? gz / gn : 100;
  if (pl.resting) { if (hp >= H.hpGo && gz >= H.gGo) { pl.resting = false; say(sim, { t: 'play', k: 'rest', on: 0 }); } }
  else if (hp < H.hp || gz < H.g) { pl.resting = true; say(sim, { t: 'play', k: 'rest', on: 1 }); }
  return !!pl.resting;
};


DS.playFix = function (s) {
  var k, n;
  function obj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  if (s.gk != null) { if (!obj(s.gk)) delete s.gk; else for (k in s.gk) { n = +s.gk[k]; if (!(n >= 0 && n <= 100)) delete s.gk[k]; else s.gk[k] = n; } }
  if (s.xp != null) { n = obj(s.xp) ? Math.round(+s.xp.n || 0) : 0; if (n > 0) s.xp = { n: Math.min(9999, n) }; else delete s.xp; }
  if (s.fp != null && !(obj(s.fp) && typeof s.fp.k === 'string' && obj(s.fp.d))) delete s.fp;
  if (s.sw != null && !(obj(s.sw) && typeof s.sw.k === 'string' && obj(s.sw.z) && obj(s.sw.r))) delete s.sw;
  if (s.sw) { for (k in s.sw.z) if (!obj(s.sw.z[k]) || !own(DS.ZONES, k)) delete s.sw.z[k]; for (k in s.sw.r) s.sw.r[k] = Math.max(0, Math.min(C.sweep.at.length, Math.round(+s.sw.r[k] || 0))); }
  if (s.dex != null) { if (!obj(s.dex)) delete s.dex; else for (k in s.dex) { n = Math.round(+s.dex[k] || 0); if (n > 0) s.dex[k] = n; else delete s.dex[k]; } }      // 모르는 종류도 남긴다 (다른 판이 더한 몬스터)
  if (s.dexz != null && !obj(s.dexz)) delete s.dexz;
  if (obj(s.opt) && s.opt.hr != null) s.opt.hr = !!s.opt.hr;
  return s;
};


function G_() { return DS.G; }
function later(t, ms) { var G = G_(); if (G) (G.laterQ = G.laterQ || []).push([t, ms || 3200]); }
function nowT(t, ms) { var G = G_(); DS.ui.toast(t, ms); if (G && typeof performance !== 'undefined') G.laterAt = Math.max(G.laterAt || 0, performance.now() + ms + 300); }      // 바로 띄우고, 밀린 알림이 덮지 않게 그만큼 미룬다
function snd(n) { if (DS.Audio && DS.Audio.sfx) DS.Audio.sfx(n); }
DS.playMarkZone = function () { var G = G_(); if (G && G.zone && G.save && !G.scn) DS.playMark(G.zone, G.save, G.sim); };

DS.playOpen = function (p) {
  var G = G_(), U = DS.ui; if (!G || !U || !G.zone || G.scn) return;
  var sv = G.save, v = G.view, r = DS.poiOpen(sv, G.zone.id, p, G.sim);
  if (!r || r.why != null) { if (r && r.why) U.toast(r.why, 2600); return; }
  if (r.kind === 'chest') {
    snd('rare');
    var names = r.drops.map(function (d) { return d.name + (d.n > 1 ? ' ×' + d.n : '') + (d.sold ? ' (가방이 차서 팔았다)' : ''); });
    U.toast('상자를 열었다. 골드 +' + r.gold.toLocaleString() + (names.length ? ', ' + names.join(', ') : ''), 3600);
    if (v) { v.float(p.x, p.y, '+' + r.gold.toLocaleString() + ' 골드', '#f6cf57', { dy: -10, life: 1.6 }); v.burst(p.x, p.y, ['#f6cf57', '#fff6d0'], 12, { up: 36, grav: -10, spd: 14, life: 0.8 }); }
    var uq = r.drops.filter(function (d) { return d.kind === 'gear' && d.grade >= 4; });
    if (uq.length && DS.lootCall) DS.lootCall(uq, { delay: 600 });
    if (r.drops.length) { var bm = U.$('#bMenu'); if (bm) bm.classList.add('newdot'); }
  } else if (r.kind === 'stele') {
    snd('tap');
    U.story(r.lines.map(function (t) { return DS.say ? DS.say('chat', t) : t; }), function () { if (r.merit) U.toast('선대가 다녀간 것을 적어 주었다. 싸운 가문 공훈 +' + r.merit, 3200); }, '선대의 표석');
  } else if (r.kind === 'rest') {
    snd('ok');
    U.toast('쉬었다. 모두 HP와 마나가 ' + Math.round(C.rest.heal * 100) + '% 찼다. 게이지도 가득 찼다' + (r.amb ? '. 불빛을 보고 몰려온다!' : ''), 3200);
    if (v && G.sim) G.sim.units.forEach(function (u) { if (!u.dead && u.side === 'ally' && u.role === 'cmd') v.burst(u.x, u.y, ['#9ef08a', '#d6ffb0'], 6, { up: 26, grav: -8, spd: 8, life: 0.7 }); });
  }
  DS.playMarkZone();
  if (U.persist) U.persist();
};
function onPlay(e) {
  var G = G_(), U = DS.ui, v = G && G.view; if (!G || !U) return;
  if (e.k === 'xp') later('원정 ' + e.n + '무리째. 들판의 골드와 전리품 +' + e.pct + '%' + (e.max ? ' (가장 높다)' : ''), 3000);
  else if (e.k === 'rest') { if (e.on) U.toast('숨을 고른다. HP와 게이지가 차면 다시 나선다', 2600); }
  else if (e.k === 'gold') { snd('rare'); nowT('금빛 무리다! ' + DS.dirWord(e.x - e.lx, e.y - e.ly) + '에 나타났다. 곧 달아난다', 3400); if (v) v.burst(e.x, e.y, ['#f6cf57', '#fff6d0'], 14, { up: 30, grav: -8, spd: 16, life: 0.9 }); }
  else if (e.k === 'goldEnd') { if (!e.win) nowT('금빛 무리가 달아났다', 2400); }
  else if (e.k === 'lair') {
    snd('rare');
    later('소굴을 비웠다. 고였던 어스름이 흩어진다. 골드 +' + e.gold.toLocaleString() + (e.drops.length ? ', ' + e.drops.map(function (d) { return d.name; }).join(', ') : ''), 4200);
    if (v) e.drops.forEach(function (d, i) { v.float(e.x, e.y, d.name, (DS.gearCol && DS.gearCol(d.grade)) || '#f6cf57', { dy: -12 - i * 9, life: 2.4, big: true, delay: 0.4 }); });
    if (e.drops.length && DS.lootCall) DS.lootCall(e.drops, { delay: 1200 });
    DS.playMarkZone();
  } else if (e.k === 'sweep') {
    e.got.forEach(function (o) {
      later(zname(e.zone) + ' 소탕 ' + o.pct + '%. ' + (o.gold ? '골드 +' + o.gold.toLocaleString() : o.drop ? o.drop.name + (o.merit ? ', 싸운 가문 공훈 +' + o.merit : '') : '보상을 받았다'), 4200);
      if (o.drop && DS.lootCall) DS.lootCall([o.drop], { delay: 900 });
    });
    snd('rare');
  }
}
var ff0 = DS.fieldFrame;
DS.fieldFrame = function (now, evs) {
  var r = ff0 ? ff0.apply(this, arguments) : undefined;
  try {
    var mark = false;
    for (var i = 0; evs && i < evs.length; i++) { var e = evs[i]; if (e.t === 'play') onPlay(e); else if (e.t === 'fBoss') mark = true; }
    if (mark) DS.playMarkZone();
    while (DS.playQ.length) later(DS.playQ.shift(), 3400);
  } catch (x) { if (DS.DEBUG) throw x; }
  return r;
};

var fo0 = DS.fieldOptRow;
DS.fieldOptRow = function (o) {
  var on = !!(o && o.hr), G = G_(), c = G && G.save ? DS.dexCount(G.save) : null;
  return (fo0 ? fo0.apply(this, arguments) : '') +
    '<div class="row"><div class="tx"><b>사냥 수칙: 쉬었다 간다</b><small>전체 자동일 때 HP나 게이지가 낮으면 다음 무리를 찾기 전에 쉰다</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-opt="hr">' + (on ? '켬' : '끔') + '</button></div>' +
    (DS.dexOpen ? '<div class="row"><div class="tx"><b>몬스터 도감</b><small>' + (c ? '만난 몬스터 ' + c.n + ' / ' + c.of + '종' : '만난 몬스터를 적어 둔다') + '</small></div><button class="btn small" data-mdex="1">보기</button></div>' : '');
};


var V = DS.View && DS.View.prototype;
function R(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function drawPoi(g, p, t) {
  var x = p.x * 16, y = p.y * 16, K = '#1b1626';
  if (p.t === 'chest') {
    R(g, x + 3, y + 13, 10, 2, 'rgba(0,0,0,.28)');
    if (p.done) { R(g, x + 3, y + 8, 10, 6, K); R(g, x + 4, y + 9, 8, 4, '#5a3a22'); R(g, x + 4, y + 9, 8, 2, '#2a1c14'); R(g, x + 3, y + 5, 10, 3, K); R(g, x + 4, y + 5, 8, 2, '#7a5230'); }
    else {
      R(g, x + 2, y + 5, 12, 9, K); R(g, x + 3, y + 6, 10, 7, '#8a5a30'); R(g, x + 3, y + 6, 10, 2, '#b07a44'); R(g, x + 3, y + 9, 10, 1, '#f6cf57'); R(g, x + 7, y + 8, 2, 3, '#f6cf57'); R(g, x + 7.5, y + 9.5, 1, 1, K);
      if ((Math.floor(t * 2 + p.x) & 3) === 0) { R(g, x + 12, y + 3, 1, 3, '#fff6d0'); R(g, x + 11, y + 4, 3, 1, '#fff6d0'); }
    }
  } else if (p.t === 'stele') {
    R(g, x + 3, y + 13, 10, 2, 'rgba(0,0,0,.28)'); R(g, x + 4, y + 1, 8, 13, K); R(g, x + 5, y + 2, 6, 11, '#8f8a9c'); R(g, x + 9, y + 2, 2, 11, '#6a6677'); R(g, x + 6, y + 4, 3, 1, '#3d3a48'); R(g, x + 6, y + 6, 4, 1, '#3d3a48'); R(g, x + 6, y + 8, 2, 1, '#3d3a48');
    R(g, x + 5, y + 11, 3, 2, '#5f8a3e'); if (!p.done) R(g, x + 7, y, 2, 1, 'rgba(255,243,196,' + (0.5 + 0.4 * Math.sin(t * 3)) + ')');
  } else if (p.t === 'rest') {
    R(g, x + 2, y + 13, 12, 2, 'rgba(0,0,0,.28)'); R(g, x + 3, y + 11, 10, 2, K); R(g, x + 4, y + 11, 8, 1, '#6e4a2a'); R(g, x + 5, y + 12, 6, 1, '#4a301c');
    if (p.done) { R(g, x + 6, y + 9, 4, 2, '#3d3a48'); R(g, x + 7, y + 8, 1, 1, '#8f8a9c'); }
    else { var f = Math.floor(t * 6 + p.x) & 1; R(g, x + 6, y + 6 + f, 4, 5 - f, '#ff9a3c'); R(g, x + 7, y + 5 + f, 2, 3, '#ffd75e'); R(g, x + 7 + f, y + 3, 1, 2, '#ffe9a0'); }
  } else if (p.t === 'lair') {
    R(g, x + 6, y + 2, 1, 12, K); R(g, x + 7, y + 2, 5, 4, p.done ? '#6a6677' : '#b83a3a'); R(g, x + 7, y + 6, 3, 1, p.done ? '#6a6677' : '#b83a3a'); R(g, x + 2, y + 11, 5, 3, '#e9e2d0'); R(g, x + 3, y + 12, 1, 1, K); R(g, x + 5, y + 12, 1, 1, K); R(g, x + 9, y + 13, 5, 1, '#e9e2d0');
  } else if (p.t === 'den') {
    g.fillStyle = p.boss ? 'rgba(217,68,43,' + (0.25 + 0.15 * Math.sin(t * 4)) + ')' : 'rgba(20,16,30,.22)';
    g.fillRect(x - 8, y + 2, 32, 12); g.fillRect(x - 4, y - 2, 24, 20);
    R(g, x - 9, y + 6, 3, 3, '#6a6677'); R(g, x + 22, y + 6, 3, 3, '#6a6677'); R(g, x + 6, y - 4, 3, 3, '#6a6677'); R(g, x + 6, y + 17, 3, 3, '#6a6677');
  }
}
if (V && V.drawGround) {
  var dg0 = V.drawGround;
  V.drawGround = function (g) {
    dg0.apply(this, arguments);
    var ps = this.pois, t = this.time, i, p;
    for (i = 0; i < ps.length; i++) { p = ps[i]; if (p.k == null || (p.t !== 'chest' && p.t !== 'stele' && p.t !== 'rest' && p.t !== 'lair' && p.t !== 'den')) continue; if (this.onScreen && !this.onScreen(p.x, p.y) && !this.onScreen(p.x + 2, p.y + 1) && !this.onScreen(p.x - 2, p.y - 1)) continue; drawPoi(g, p, t); }
  };
}
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';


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


var EPI = ['웃는', '돌아온', '말 없는', '잠 없는', '기다리는', '살아남은', '굶주린', '발 빠른', '끈질긴', '늦게 온', '깃 두른', '밤길의', '뒤를 밟는', '이름 얻은', '흉터 난', '외눈'];
DS.NEM_EPI = EPI;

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

function ban(kind, eye, title, sub, ms) {
  var h = $('#s-game'); if (!h) return;
  var e = document.getElementById('nmban'); if (!e) { e = document.createElement('div'); e.id = 'nmban'; e.setAttribute('aria-live', 'polite'); h.appendChild(e); }
  e.innerHTML = '<div class="nb"><i class="nbs" aria-hidden="true"></i><small class="nbe">' + esc(eye) + '</small><b>' + esc(title) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>';
  void e.offsetWidth; e.className = 'on ' + kind + (calm() ? ' calm' : '');
  clearTimeout(e._t); e._t = setTimeout(function () { e.className = 'out ' + kind; e._t = setTimeout(function () { e.className = ''; e.innerHTML = ''; }, 320); }, ms || 2600);
}
DS.nemBan = ban; DS.nemKit.hud = function (sim, u) { hudShow(sim, u); }; DS.nemKit.cap = lvT;
var Q = [], scene = null, seenSim = null, hudU = null, hudT = 0;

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



DS.nemMark = function (g, x, y, u, t) {
  var K = '#1b1626', c = u.nemC || '#ff4d6d';
  g.fillStyle = K; g.fillRect(x - 1, y - 3, 9, 10);
  g.fillStyle = '#8a7a5a'; g.fillRect(x, y - 2, 1, 8);                    // 깃대
  g.fillStyle = c; g.fillRect(x + 1, y - 2, 5, 2); g.fillRect(x + 1, y, 4, 1); g.fillRect(x + 1, y + 1, 5, 1); g.fillRect(x + 1, y + 2, 3, 1);      // 찢긴 깃 조각
  g.fillStyle = '#ff4d6d'; g.fillRect(x + 6, y - 2, 1, 1); g.fillRect(x + 5, y - 1, 1, 1); g.fillRect(x + 4, y, 1, 1); g.fillRect(x + 3, y + 1, 1, 1); g.fillRect(x + 2, y + 2, 1, 1); g.fillRect(x + 1, y + 3, 1, 1);      // 칼자국
  if (Math.sin(t * 5) > 0.5) { g.fillStyle = '#ffffff'; g.fillRect(x + 7, y - 3, 1, 1); }
};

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







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
if (!DS.View) return;
var V = DS.View.prototype, PI = Math.PI, ZOOM = 1.8, ZIN = 0.6, ZOUT = 0.55, SLOW = 0.25;



var STRETCH = 1.4, DMAX = 2.8, QDUR = 1.3, QDUR2 = 1.1, DZCAP = 4.5, SLOWBUD = 6, COOL = 5;
function nowMs() { return typeof performance !== 'undefined' ? performance.now() : Date.now(); }
var BLOOD = ['#7a0f1a', '#a3121f', '#5a0a12', '#c0182a'], K = '#1b1626';
function cl(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function eo(x) { x = cl(x); return 1 - (1 - x) * (1 - x); }
function ei(x) { x = cl(x); return x * x; }
function seg(t, a, b) { return cl((t - a) / (b - a)); }
function hash(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; } return h; }
function calm() { var GO = DS.gfxOpt || {}; if (GO.calm != null) return !!GO.calm; try { return !!(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (x) { return false; } }
DS.deathFxOn = function () { var s = DS.G && DS.G.save; return !(s && s.opt && s.opt.dfx === false); };


function sword(g, x, y, a, len) {      // x,y = 손잡이 끝, a = 칼끝 방향
  g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = K; g.fillRect(-0.5, -1.2, len + 1.5, 2.4);
  g.fillStyle = '#d9dee8'; g.fillRect(2.5, -0.7, len - 2, 1.4); g.fillStyle = '#ffffff'; g.fillRect(2.5, -0.7, len - 2, 0.5);
  g.fillStyle = '#8a5a36'; g.fillRect(0, -0.6, 2.5, 1.2); g.fillStyle = '#f6cf57'; g.fillRect(2.2, -2, 0.9, 4);
  g.restore();
}
function shield(g, x, y, crack, col) {
  g.fillStyle = K; g.fillRect(x - 3.5, y - 4.5, 7, 8); g.fillRect(x - 2.5, y + 3.5, 5, 1);
  g.fillStyle = col || '#6d7fa8'; g.fillRect(x - 3, y - 4, 6, 7); g.fillRect(x - 2, y + 3, 4, 0.8);
  g.fillStyle = '#c9d3ea'; g.fillRect(x - 3, y - 4, 6, 0.8); g.fillStyle = '#f6cf57'; g.fillRect(x - 0.5, y - 2.5, 1, 4);
  if (crack > 0) { g.fillStyle = K; var n = Math.ceil(crack * 5); for (var i = 0; i < n; i++) g.fillRect(x - 0.4 + (i % 2 ? 0.8 : -0.8), y - 4 + i * 1.5, 0.6, 1.6); }
}
function flag(g, x, y, a, col, droop, h) {      // 깃대 밑동 x,y · 기울기 a · 처짐 droop(0~1)
  h = h || 20; g.save(); g.translate(x, y); g.rotate(a);
  g.fillStyle = K; g.fillRect(-0.8, -h, 1.6, h); g.fillStyle = '#8a5a36'; g.fillRect(-0.3, -h + 0.5, 0.6, h - 1);
  var w = 8 * (1 - droop * 0.45), hh = 5 + droop * 3;
  g.fillStyle = K; g.fillRect(0.6, -h - 0.4, w + 0.8, hh + 0.8);
  g.fillStyle = col; g.fillRect(0.8, -h, w, hh); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0.8, -h + hh - 1, w, 1);
  g.fillStyle = '#f6cf57'; g.fillRect(-1, -h - 1.5, 2, 1.5);
  g.restore();
}
function arrow(g, x, y, a) { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#a8754a'; g.fillRect(0, -0.35, 5.5, 0.7); g.fillStyle = '#f1ead9'; g.fillRect(4.2, -1.1, 1.6, 0.7); g.fillRect(4.2, 0.4, 1.6, 0.7); g.restore(); }
function splat(g, cx, cy, r, a, cols) {      // 바닥의 짙은 붉은 웅덩이 (카툰 방울 몇 개)
  if (r <= 0.2) return; cols = cols || BLOOD; g.globalAlpha = a;
  g.fillStyle = cols[2]; g.beginPath(); g.ellipse(cx, cy, r * 1.2, r * 0.42, 0, 0, PI * 2); g.fill();
  g.fillStyle = cols[0]; g.beginPath(); g.ellipse(cx - r * 0.1, cy - 0.15, r, r * 0.33, 0, 0, PI * 2); g.fill();
  g.beginPath(); g.ellipse(cx + r * 1.25, cy + 0.2, r * 0.25, r * 0.12, 0, 0, PI * 2); g.fill();
  g.beginPath(); g.ellipse(cx - r * 1.3, cy - 0.1, r * 0.2, r * 0.1, 0, 0, PI * 2); g.fill();
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(cx - r * 0.5, cy - r * 0.18, r * 0.35, 0.4);
  g.globalAlpha = 1;
}
function flames(g, cx, by, w, h, t, a) {
  var cols = ['#d9442b', '#ff9a3c', '#ffd75e', '#fff6d0'];
  for (var i = 0; i < 7; i++) {
    var fx = cx - w / 2 + (i + 0.5) * w / 7, fl = h * (0.55 + 0.45 * Math.abs(Math.sin(t * 13 + i * 1.7))), fw = 1.6 + (i % 3) * 0.6;
    for (var c = 0; c < 4; c++) { var q = 1 - c * 0.24; g.globalAlpha = a * (c ? 0.95 : 0.8); g.fillStyle = cols[c]; g.beginPath(); g.moveTo(fx - fw * q, by); g.quadraticCurveTo(fx - fw * q * 0.6, by - fl * q * 0.6, fx + Math.sin(t * 9 + i) * 0.8, by - fl * q); g.quadraticCurveTo(fx + fw * q * 0.6, by - fl * q * 0.6, fx + fw * q, by); g.fill(); }
  }
  g.globalAlpha = 1;
}
function thumb(g, x, y, s, fd) {      // 엄지 척
  g.save(); g.translate(x, y); g.scale(s * fd, s);
  g.fillStyle = K; g.fillRect(-2.6, -1.2, 5.2, 4.6); g.fillRect(-1.4, -5.2, 2.6, 4.4);
  g.fillStyle = '#f2c9a0'; g.fillRect(-2, -0.7, 4, 3.6); g.fillRect(-0.9, -4.7, 1.6, 4); g.fillStyle = '#d9a37a'; g.fillRect(-2, 1.1, 4, 0.5); g.fillRect(-2, 2.2, 4, 0.5);
  g.restore();
}
function crackLines(g, W, p, seed) {      // 몸 위의 금 (몸 좌표: 발 = 0,0, 위 = -W)
  var r = seed, n = Math.ceil(p * 9); g.fillStyle = K;
  for (var i = 0; i < n; i++) { r = (r * 16807) % 2147483647; var x = ((r % 1000) / 1000 - 0.5) * W * 0.6, y = -W * (0.15 + ((r >> 10) % 1000) / 1000 * 0.75), L = 2 + (r % 3); for (var j = 0; j < L; j++) g.fillRect(x + (j % 2 ? 0.6 : -0.4) * j * 0.6, y + j * 0.9, 0.55, 1); }
}
function tomb(g, x, y, a) {
  g.globalAlpha = a * 0.35; g.fillStyle = '#000'; g.fillRect(x - 3.5, y + 0.5, 7, 1);
  g.globalAlpha = a; g.fillStyle = K; g.fillRect(x - 3, y - 6.5, 6, 7.5); g.fillRect(x - 2, y - 7.5, 4, 1);
  g.fillStyle = '#a7a1c2'; g.fillRect(x - 2.5, y - 6, 5, 6.5); g.fillRect(x - 1.5, y - 7, 3, 1); g.fillStyle = '#d8d2ea'; g.fillRect(x - 2.5, y - 6, 5, 0.6);
  g.fillStyle = '#5c5675'; g.fillRect(x - 0.4, y - 5, 0.8, 3.4); g.fillRect(x - 1.4, y - 4, 2.8, 0.8);
  g.fillStyle = '#7fcf6a'; g.fillRect(x - 3.5, y + 0.2, 1.2, 0.6); g.fillRect(x + 2.4, y + 0.2, 1, 0.6);
  g.globalAlpha = 1;
}
function bone(g, x, y, a, big) { g.save(); g.translate(x, y); g.rotate(a); var L = big ? 3.4 : 2.6; g.fillStyle = K; g.fillRect(-L / 2 - 0.4, -0.7, L + 0.8, 1.4); g.fillStyle = '#efe6d0'; g.fillRect(-L / 2, -0.35, L, 0.7); g.fillRect(-L / 2 - 0.3, -0.7, 0.8, 0.6); g.fillRect(-L / 2 - 0.3, 0.1, 0.8, 0.6); g.fillRect(L / 2 - 0.5, -0.7, 0.8, 0.6); g.fillRect(L / 2 - 0.5, 0.1, 0.8, 0.6); g.restore(); }
function skull(g, x, y) { g.fillStyle = K; g.fillRect(x - 1.8, y - 1.8, 3.6, 3.4); g.fillStyle = '#efe6d0'; g.fillRect(x - 1.4, y - 1.4, 2.8, 2.6); g.fillStyle = K; g.fillRect(x - 0.9, y - 0.6, 0.7, 0.7); g.fillRect(x + 0.3, y - 0.6, 0.7, 0.7); g.fillRect(x - 0.6, y + 0.6, 1.2, 0.4); }
function rubble(g, x, y, a, n) { g.globalAlpha = a; for (var i = 0; i < (n || 7); i++) { var rx = x - 5 + (i * 37 % 10), ry = y - (i % 3) * 0.9, s = 1.2 + (i % 3) * 0.5; g.fillStyle = K; g.fillRect(rx - 0.3, ry - s - 0.3, s + 0.6, s + 0.6); g.fillStyle = i % 2 ? '#8f8aa0' : '#b7b1c6'; g.fillRect(rx, ry - s, s, s); } g.globalAlpha = 1; }
function dots(view, v, cols, n, o) { view.burst(v.x, v.y - (o.lift || 0), cols, n, o); }




var SC = {};
SC.kneel = { name: '무릎 꿇고 무기를 떨어뜨림', dur: 2.0, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd;
  S.at(0.05, 'b', function () { S.blood(10); S.sfx('crit'); });
  var kn = eo(seg(t, 0.25, 0.65)), fall = ei(seg(t, 0.95, 1.35));
  splat(g, S.X0 + fd * 3, S.Y0 + 0.5, 4.5 * eo(seg(t, 1.3, 1.9)), 0.9);
  var sp = seg(t, 0.4, 0.8), sx = S.X0 + fd * (4 + sp * 4), sy = S.Y0 - 7 + ei(sp) * 6.5;      // 떨어지는 무기
  if (t > 0.4) sword(g, sx - fd * 3, sy, fd > 0 ? -PI / 2 + sp * PI * 0.95 : -PI / 2 - sp * PI * 0.95, 7);
  S.at(0.8, 'clk', function () { S.sfx('miss'); });
  S.body({ dx: t < 0.25 ? -fd * Math.sin(t / 0.25 * PI) * 1.5 : 0, sy: 1 - kn * 0.26, rot: fd * fall * PI / 2, ta: t < 0.2 ? 0.6 : 0, tint: '#ff3040', a: S.fade(0.75) });
  S.at(1.35, 'd', function () { S.dust(6); S.sfx('die'); S.shake(0.15); });
} };
SC.flyback = { name: '뒤로 날아가 구름', dur: 1.9, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, p = seg(t, 0, 0.55), bx = -fd * 14 * eo(p), by = -Math.sin(p * PI) * 8 - (t > 0.55 ? Math.abs(Math.sin(seg(t, 0.55, 0.8) * PI)) * 2 : 0);
  S.at(0, 'b', function () { S.blood(16, { spd: 44 }); S.shake(0.3); S.sfx('crit'); });
  splat(g, S.X0 - fd * 14, S.Y0 + 0.5, 4.5 * eo(seg(t, 0.7, 1.4)), 0.9);
  S.body({ dx: bx, dy: by, rot: -fd * (PI / 2) * eo(seg(t, 0, 0.6)), a: S.fade(0.75) });
  S.at(0.55, 'd', function () { S.dust(8, -fd * 14); S.sfx('punch'); });
  if (t > 0.55 && t < 1.0) { g.globalAlpha = 1 - seg(t, 0.55, 1); g.fillStyle = '#c8b48a'; for (var i = 0; i < 5; i++) g.fillRect(S.X0 - fd * (4 + i * 2.2), S.Y0 - 0.5 - (i % 2) * 0.6, 1.5, 0.8); g.globalAlpha = 1; }      // 끌린 자국
} };
SC.shield = { name: '방패가 깨지며 함께 무너짐', dur: 2.0, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, sp = seg(t, 0.45, 1.1);
  S.at(0.08, 'h', function () { S.sfx('hit'); }); S.at(0.45, 'brk', function () { S.sfx('punch'); S.dots(['#c9d3ea', '#6d7fa8', '#ffffff'], 10, { spd: 34, life: 0.5, size: 1 }); S.blood(6); });
  var col = S.c2 || '#6d7fa8';
  S.body({ dx: t > 0.45 ? -fd * 2 * eo(seg(t, 0.45, 0.6)) : 0, sy: 1 - eo(seg(t, 0.6, 1.2)) * 0.4, rot: fd * (0.3 * eo(seg(t, 0.6, 1.2)) + 1.27 * ei(seg(t, 1.2, 1.5))), a: S.fade(0.75) });
  if (t < 0.45) shield(g, S.X0 + fd * 5, S.Y0 - 5, seg(t, 0.08, 0.45), col);
  else { var hx = sp * 8, hy = ei(sp) * 5 - Math.sin(sp * PI) * 4; g.save(); g.beginPath(); g.rect(S.X0 + fd * 5 - 4, S.Y0 - 12, 4, 20); g.clip(); shield(g, S.X0 + fd * 5 - hx, S.Y0 - 5 + hy, 1, col); g.restore(); g.save(); g.beginPath(); g.rect(S.X0 + fd * 5, S.Y0 - 12, 4, 20); g.clip(); shield(g, S.X0 + fd * 5 + hx, S.Y0 - 5 + hy, 1, col); g.restore(); }
  S.at(1.5, 'd', function () { S.dust(6); S.sfx('die'); });
} };
SC.flag = { name: '깃발을 끝까지 붙잡고 기울어짐', dur: 2.5, grave: 'flag', run: function (g, S) {
  var t = S.t, fd = S.fd, tilt = eo(seg(t, 0.6, 1.8)) * 0.5, slide = ei(seg(t, 1.8, 2.15));
  S.at(0.05, 'b', function () { S.blood(8); S.sfx('crit'); });
  flag(g, S.X0 - fd * 3, S.Y0, fd * tilt, S.flagCol, eo(seg(t, 0.5, 1.6)), 20);
  S.body({ dx: -fd * slide * 2, sy: 1 - eo(seg(t, 0, 0.6)) * 0.22, rot: fd * (tilt * 0.7 + slide * 0.95), a: S.fade(0.7) });
  S.at(2.1, 'd', function () { S.sfx('die'); S.dust(4); });
} };
SC.reach = { name: '마지막으로 하늘을 보며 손을 뻗음', dur: 2.4, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, lie = eo(seg(t, 0.35, 0.8));
  S.at(0.05, 'b', function () { S.blood(10); S.sfx('crit'); });
  splat(g, S.X0 - fd * 6, S.Y0 + 0.5, 4 * eo(seg(t, 0.8, 1.6)), 0.85);
  S.body({ dx: t < 0.35 ? -fd * eo(seg(t, 0, 0.35)) * 2 : -fd * 2, rot: -fd * lie * PI / 2, a: S.fade(0.72) });
  S.at(0.8, 'd', function () { S.sfx('die'); S.dust(5, -fd * 4); });
  var arm = eo(seg(t, 0.95, 1.5)) * (1 - ei(seg(t, 1.7, 1.95))), ax = S.X0 - fd * (S.W * 0.5 + 2), ay = S.Y0 - 2;
  if (arm > 0.02) {
    if (t > 1.0 && t < 1.9) { g.globalAlpha = 0.25 * Math.sin(seg(t, 1.0, 1.9) * PI); g.fillStyle = '#fff6d0'; g.fillRect(ax - 3, ay - 60, 6, 58); g.globalAlpha = 1; }      // 하늘에서 내린 옅은 빛
    var ex = ax + Math.sin(t * 22) * 0.35 * arm, ey = ay - 8 * arm;
    g.fillStyle = K; g.fillRect(Math.min(ax, ex) - 0.9, ey - 0.6, 1.8 + Math.abs(ex - ax), ay - ey + 0.6);
    g.fillStyle = '#f2c9a0'; g.fillRect(Math.min(ax, ex) - 0.45, ey, 0.9 + Math.abs(ex - ax), ay - ey); g.fillRect(ex - 0.9, ey - 1.2, 1.8, 1.4);
  }
} };
SC.arrows = { name: '화살 여러 대를 맞고 버티다 쓰러짐', dur: 2.1, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, n = 0, hits = [0, 0.28, 0.55, 0.8], jolt = 0, i;
  for (i = 0; i < hits.length; i++) if (t >= hits[i]) { n++; jolt = Math.max(jolt, 1 - (t - hits[i]) / 0.15); }
  for (i = 0; i < hits.length; i++) S.at(hits[i], 'a' + i, function () { S.sfx('arrow'); S.blood(3, { spd: 20 }); });
  var AR = [[0.1, -0.6, 0.25], [-0.15, -0.45, 0.05], [0.05, -0.75, 0.45], [-0.05, -0.3, -0.1]], W = S.W, sway = t > 0.9 && t < 1.35 ? Math.sin((t - 0.9) * 14) * 0.08 : 0;
  splat(g, S.X0 + fd * 4, S.Y0 + 0.5, 4 * eo(seg(t, 1.5, 2.0)), 0.85);
  S.body({ dx: -fd * Math.max(0, jolt) * 1.2, rot: sway + fd * ei(seg(t, 1.3, 1.6)) * PI / 2, sy: 1 - eo(seg(t, 0.85, 1.2)) * 0.08, a: S.fade(0.75), extra: function (g2) { for (var j = 0; j < n; j++) arrow(g2, AR[j][0] * W * fd, AR[j][1] * W, fd > 0 ? PI - AR[j][2] : AR[j][2]); } });
  S.at(1.6, 'd', function () { S.sfx('die'); S.dust(5); });
} };
SC.fire = { name: '불길에 휩싸여 재처럼 흩어짐', dur: 2.3, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, burn = eo(seg(t, 0, 1.0)), ash = seg(t, 1.2, 2.0);
  S.at(0, 'f', function () { S.sfx('fire'); S.light('#ff9a3c', 22, 0.6, 1.4); });
  for (var k = 0; k < 6; k++) S.at(1.2 + k * 0.12, 'ash' + k, function () { S.dots(['#5c5675', '#8d8a99', '#ff9a3c', '#3a3348'], 6, { up: 26, grav: -18, spd: 10, life: 0.9, spread: 10, lift: 0.4 }); });
  S.body({ dx: t < 1.2 ? Math.sin(t * 18) * 0.9 : 0, sy: 1 - burn * 0.12, ta: Math.min(0.92, burn * 0.6 + ash * 0.4), tint: t < 0.9 ? '#ff6a1a' : '#2a1d1a', clipTop: ei(ash), a: t > 2.0 ? 1 - seg(t, 2.0, 2.3) : 1 });
  flames(g, S.X0, S.Y0, S.W * 0.9, S.W * (0.35 + burn * 0.4) * (1 - ash), t, 0.78 * Math.min(1, t / 0.15) * (1 - ash));      // 불길 사이로 몸이 보이게
  if (t > 1.2) { g.globalAlpha = 0.8 * (1 - seg(t, 1.9, 2.3)); g.fillStyle = '#3a3348'; g.beginPath(); g.ellipse(S.X0, S.Y0 + 0.3, 4.5 * ash, 1.2 * ash, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }      // 재 더미
} };
SC.ice = { name: '얼어붙어 금 가며 부서짐', dur: 2.1, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, fr = eo(seg(t, 0, 0.45)), shat = t >= 1.35, W = S.W;
  S.at(0, 'w', function () { S.sfx('water'); });
  for (var k = 0; k < 3; k++) S.at(0.6 + k * 0.22, 'c' + k, function () { S.sfx('miss'); });
  S.at(1.35, 's', function () { S.sfx('crit'); S.dots(['#bfe8ff', '#ffffff', '#7fb8e6', '#e4f6ff'], 22, { spd: 46, up: 18, grav: 90, life: 0.7, spread: 8, lift: 0.4, size: 1 }); S.shake(0.15); });
  if (!shat) {
    S.body({ ta: fr * 0.7, tint: '#bfe8ff', sy: 1, a: 1, extra: function (g2) { crackLines(g2, W, seg(t, 0.55, 1.3), 977); } });
    var bh = (W + 3) * fr; g.globalAlpha = 0.45; g.fillStyle = '#d8f2ff'; g.fillRect(S.X0 - W * 0.42, S.Y0 - bh, W * 0.84, bh); g.globalAlpha = 0.9; g.fillStyle = '#ffffff'; g.fillRect(S.X0 - W * 0.42, S.Y0 - bh, W * 0.84, 0.6); g.fillRect(S.X0 - W * 0.42, S.Y0 - bh, 0.6, bh); g.fillRect(S.X0 - W * 0.2, S.Y0 - bh + 2, 0.6, bh * 0.4);
    g.fillStyle = '#7fb8e6'; g.fillRect(S.X0 + W * 0.42 - 0.6, S.Y0 - bh, 0.6, bh); g.globalAlpha = 1;
    if (t > 0.55) { g.fillStyle = '#ffffff'; var cp = seg(t, 0.55, 1.3); for (var j = 0; j < Math.ceil(cp * 6); j++) g.fillRect(S.X0 - 3 + j * 1.3, S.Y0 - bh + 2 + (j % 3) * 3, 0.6, 2.2); }
  } else { g.globalAlpha = 0.6 * (1 - seg(t, 1.5, 2.1)); g.fillStyle = '#d8f2ff'; g.beginPath(); g.ellipse(S.X0, S.Y0 + 0.3, 5, 1.4, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }
} };
SC.thunder = { name: '번개에 맞아 검게 그을려 쓰러짐', dur: 2.0, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd;
  S.at(0, 'b', function () { S.bolt(); S.sfx('thunder'); S.flash(0.1); S.light('#cfe8ff', 26, 0.8, 0.5); });
  for (var k = 0; k < 4; k++) S.at(0.5 + k * 0.18, 'sm' + k, function () { S.dots(['#5c5675', '#8d8a99', '#3a3348'], 4, { up: 18, grav: -14, spd: 5, life: 1.0, spread: 6, lift: 0.5, size: 2 }); });
  var zap = t < 0.5, fl = zap && Math.floor(t * 30) % 2 === 0;
  S.body({ dx: zap ? (Math.random() - 0.5) * 1.6 : 0, ta: zap ? 0.85 : 0.82, tint: fl ? '#ffffff' : '#1b1418', rot: fd * ei(seg(t, 0.75, 1.2)) * PI / 2, a: S.fade(0.72) });
  S.at(1.2, 'd', function () { S.sfx('die'); S.dust(5); });
  if (t > 1.2) { g.globalAlpha = 0.6 * S.fade(0.72); g.fillStyle = '#2a2228'; g.beginPath(); g.ellipse(S.X0 + fd * 6, S.Y0 + 0.4, 6, 1.5, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }      // 그을린 자국
} };
SC.dusk = { name: '어스름에 빛깔이 빠져나가 회색으로 바래짐', dur: 2.4, grave: 'tomb', run: function (g, S) {
  var t = S.t, drain = eo(seg(t, 0, 1.5)), go = seg(t, 1.6, 2.3);
  S.at(0, 's', function () { S.sfx('dark'); });
  for (var k = 0; k < 8; k++) S.at(0.15 + k * 0.22, 'w' + k, function () { S.dots(['#6a4d8f', '#3a2d55', '#a7a1c2'], 3, { up: 16, grav: -10, spd: 4, life: 1.1, spread: 10, lift: 0.4, size: 1 }); });
  S.body({ ta: Math.min(0.95, drain * 0.95), tint: '#8d8a99', sy: 1 - drain * 0.14, dy: 0, a: 1 - go, clipTop: 0 });
  if (t > 1.6) for (var i = 0; i < 10; i++) { var q = (go + i * 0.1) % 1; g.globalAlpha = (1 - q) * (1 - seg(t, 2.1, 2.4)); g.fillStyle = '#8d8a99'; g.fillRect(S.X0 - 4 + (i * 7 % 9), S.Y0 - 4 - q * 18 - (i % 4) * 2, 1, 1); }
  g.globalAlpha = 1;
} };
SC.poison = { name: '독으로 비틀거리다 쓰러짐', dur: 2.2, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, st = t < 1.35, fall = ei(seg(t, 1.3, 1.65));
  S.at(0, 'p', function () { S.sfx('poison'); });
  for (var k = 0; k < 6; k++) S.at(0.1 + k * 0.2, 'g' + k, function () { S.dots(['#9ccc3c', '#5f8f1f', '#d6f28a'], 3, { up: 14, grav: -16, spd: 4, life: 0.8, spread: 8, lift: 0.5, size: 1 }); });
  splat(g, S.X0 + fd * 5, S.Y0 + 0.5, 3.5 * eo(seg(t, 1.6, 2.1)), 0.7, ['#5f8f1f', '#7fbf3c', '#3f6a12']);
  S.body({ dx: st ? Math.sin(t * 5.5) * 2.4 : Math.sin(1.35 * 5.5) * 2.4, rot: (st ? Math.sin(t * 5.5) * 0.22 : 0) + fd * fall * PI / 2, ta: 0.25 + 0.2 * Math.sin(t * 8), tint: '#7fbf3c', a: S.fade(0.75) });
  S.at(1.65, 'd', function () { S.sfx('die'); S.dust(4); });
} };
SC.horse = { name: '말에서 떨어짐', dur: 2.2, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, rear = eo(seg(t, 0, 0.35)) * (1 - seg(t, 0.35, 0.5)), top = ei(seg(t, 0.4, 0.9)), slide = eo(seg(t, 0.9, 1.4));
  S.at(0.02, 'h', function () { S.sfx('crit'); S.blood(8); });
  S.body({ rot: -fd * rear * 0.45 + fd * top * PI / 2, dy: -rear * 2, dx: fd * slide * 5, a: S.fade(0.75) });
  S.at(0.9, 'd', function () { S.sfx('boom'); S.dust(10); S.shake(0.25); });
  if (t > 0.9 && t < 1.5) { g.globalAlpha = 1 - seg(t, 0.9, 1.5); g.fillStyle = '#c8b48a'; for (var i = 0; i < 6; i++) g.fillRect(S.X0 + fd * (i * 1.1), S.Y0 - 0.5, 1.2, 0.7); g.globalAlpha = 1; }
  splat(g, S.X0 + fd * 9, S.Y0 + 0.5, 3.6 * eo(seg(t, 1.3, 2.0)), 0.85);
} };
SC.fall = { name: '날짐승과 함께 추락', dur: 2.1, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, up = eo(seg(t, 0, 0.3)), dn = ei(seg(t, 0.3, 1.0)), h = -3 - up * 6 + dn * 9, spin = t < 1.0 ? Math.cos(t * 16 * (1 - t * 0.5)) : 1;
  S.at(0.02, 'h', function () { S.sfx('crit'); S.blood(6); });
  for (var k = 0; k < 4; k++) S.at(0.3 + k * 0.15, 'fe' + k, function () { S.dots(['#ffffff', '#cdd5e3', '#8f9ab3'], 3, { up: -6, grav: 6, spd: 14, life: 1.0, spread: 6, lift: 0.5, size: 1 }); });
  var land = t >= 1.0, bnc = land ? Math.abs(Math.sin(seg(t, 1.0, 1.3) * PI)) * 2.5 : 0;
  S.body({ dy: Math.min(0, h) - bnc, sx: spin, rot: land ? fd * PI / 2 : fd * dn * 0.9, a: S.fade(0.75) });
  S.at(1.0, 'd', function () { S.sfx('boom'); S.dust(12); S.shake(0.3); });
  splat(g, S.X0 + fd * 6, S.Y0 + 0.5, 3.8 * eo(seg(t, 1.2, 1.9)), 0.85);
} };
SC.sink = { name: '물에 가라앉음', dur: 2.4, grave: 'none', run: function (g, S) {
  var t = S.t, fd = S.fd, down = Math.pow(seg(t, 0.3, 2.1), 1.4) * (S.W + 2), wl = S.Y0 - 3;
  S.at(0, 's', function () { S.sfx('water'); });
  for (var k = 0; k < 5; k++) S.at(0.2 + k * 0.38, 'r' + k, function () { S.ring('#dff0ff', 9); });
  for (k = 0; k < 6; k++) S.at(0.8 + k * 0.2, 'bb' + k, function () { S.dots(['#dff0ff', '#ffffff'], 2, { up: 14, grav: -10, spd: 2, life: 0.6, spread: 4, lift: 0.3, size: 1 }); });
  S.body({ dx: t < 0.6 ? Math.sin(t * 20) * 1.2 : 0, dy: down, cut: wl, a: 1 });
  var arm = t > 1.4 && t < 2.1 ? Math.sin(seg(t, 1.4, 2.1) * PI) : 0;
  if (arm > 0) { g.fillStyle = K; g.fillRect(S.X0 - 0.9, wl - 6 * arm - 0.5, 1.8, 6 * arm + 0.5); g.fillStyle = '#f2c9a0'; g.fillRect(S.X0 - 0.45, wl - 6 * arm, 0.9, 6 * arm); g.fillRect(S.X0 - 0.9, wl - 6 * arm - 1, 1.8, 1.2); }
  g.globalAlpha = 0.7; g.fillStyle = '#dff0ff'; g.fillRect(S.X0 - 6, wl, 12, 0.6); g.globalAlpha = 1;
} };
SC.arms = { name: '동료 품에 쓰러짐', dur: 2.5, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, ad = S.allyDx || fd, lean = eo(seg(t, 0.3, 1.0)), sl = eo(seg(t, 1.0, 1.9));
  S.at(0.05, 'b', function () { S.blood(6); S.sfx('hit'); });
  S.body({ dx: S.allyOff * 0.5 * lean, dy: S.allyOffY * 0.5 * lean, rot: ad * (0.45 * lean + 0.75 * sl), sy: 1 - sl * 0.2, a: S.fade(0.7) });
  if (t > 1.0) { var q = seg(t, 1.0, 2.2); g.globalAlpha = 0.28 * Math.sin(q * PI); g.fillStyle = '#fff6d0'; g.beginPath(); g.ellipse(S.X0 + S.allyOff * 0.5, S.Y0 - 5, 5, 4.5, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }
  for (var k = 0; k < 3; k++) S.at(1.2 + k * 0.3, 'tr' + k, function () { S.dots(['#9fd8ff', '#dff0ff'], 1, { up: -4, grav: 40, spd: 3, life: 0.5, spread: 2, lift: 0.7, size: 1 }); });      // 동료의 눈물
  S.at(1.9, 'd', function () { S.sfx('die'); });
} };
SC.thumb = { name: '웃으며 엄지를 들고 쓰러짐', dur: 2.3, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, pop = eo(seg(t, 0.35, 0.55)), fall = ei(seg(t, 1.25, 1.6)), W = S.W;
  S.at(0.05, 'b', function () { S.blood(8); S.sfx('crit'); });
  S.at(0.4, 'tb', function () { S.sfx('star'); });
  S.body({ dx: t < 0.3 ? -fd * Math.sin(t / 0.3 * PI) * 1.2 : 0, rot: (t < 1.25 ? Math.sin(t * 6) * 0.06 : 0) - fd * fall * PI / 2, a: S.fade(0.72), extra: function (g2) { if (t > 0.35) thumb(g2, fd * W * 0.38, -W * 0.5, 0.55 + pop * 0.35, fd); } });
  S.at(1.6, 'd', function () { S.sfx('die'); S.dust(5, -fd * 4); });
  splat(g, S.X0 - fd * 5, S.Y0 + 0.5, 3.5 * eo(seg(t, 1.6, 2.2)), 0.85);
} };
SC.elder = { name: '노년: 조용히 눈 감음', dur: 2.6, grave: 'tomb', zoom: true, run: function (g, S) {
  var t = S.t, fd = S.fd, sit = eo(seg(t, 0, 1.0));
  for (var k = 0; k < 5; k++) S.at(0.8 + k * 0.25, 'm' + k, function () { S.dots(['#fff6d0', '#ffffff'], 1, { up: 10, grav: -6, spd: 2, life: 1.4, spread: 8, lift: 0.5, size: 1 }); });
  S.at(0.6, 'l', function () { S.light('#fff2c4', 18, 0.35, 1.8); });
  S.body({ sy: 1 - sit * 0.22, rot: fd * sit * 0.14, ta: eo(seg(t, 1.0, 2.0)) * 0.45, tint: '#fff8e0', a: 1 - seg(t, 1.9, 2.6) });
} };
SC.child = { name: '아이: 짧고 조용하게', dur: 1.2, grave: 'tomb', zoom: false, run: function (g, S) {
  var t = S.t, fd = S.fd;
  S.at(0.3, 'p', function () { S.dots(['#ffd0e0', '#ffffff', '#ffb6c8'], 5, { up: 10, grav: 8, spd: 8, life: 0.9, spread: 8, lift: 0.3, size: 1 }); });
  S.body({ sy: 1 - eo(seg(t, 0, 0.4)) * 0.15, rot: fd * ei(seg(t, 0.35, 0.75)) * PI / 2, a: 1 - seg(t, 0.75, 1.2) });
} };
SC.stone = { name: '돌 정령: 금 가며 무너짐', dur: 2.2, grave: 'rubble', run: function (g, S) {
  var t = S.t, crk = seg(t, 0, 0.9), cr = seg(t, 0.9, 1.8), W = S.W;
  for (var k = 0; k < 3; k++) S.at(k * 0.3, 'c' + k, function () { S.sfx('punch'); });
  S.at(0.9, 'b', function () { S.sfx('boom'); S.shake(0.25); S.dust(10); });
  for (k = 0; k < 6; k++) S.at(0.95 + k * 0.13, 'ch' + k, function () { S.dots(['#8f8aa0', '#b7b1c6', '#5c5675'], 4, { up: 6, grav: 120, spd: 16, life: 0.6, spread: 10, lift: 0.6 - k * 0.07, size: 2 }); });
  if (t < 1.85) S.body({ dx: t < 0.9 ? (Math.random() - 0.5) * 0.8 * crk : 0, clipTop: ei(cr), ta: 0.2 * cr, tint: '#5c5675', a: 1, extra: function (g2) { crackLines(g2, W, crk, 4421); } });
  rubble(g, S.X0, S.Y0 + 0.5, eo(seg(t, 1.0, 1.6)), 9);
} };
SC.bones = { name: '해골: 뼈가 흩어짐', dur: 1.9, grave: 'bones', run: function (g, S) {
  var t = S.t, fd = S.fd, ds = S.ds;
  S.at(0.25, 'p', function () { S.sfx('punch'); S.sfx('die');
    ds.bn = []; for (var i = 0; i < 9; i++) { var a = -PI / 2 + (i / 8 - 0.5) * 2.4; ds.bn.push({ x: S.X0, y: S.Y0 - 6 - (i % 3) * 2, vx: Math.cos(a) * (14 + (i * 7) % 12), vy: Math.sin(a) * (24 + (i * 5) % 14), r: i * 0.7, vr: (i % 2 ? 1 : -1) * (6 + i), sk: i === 0 }); } });
  if (t < 0.4) S.body({ dx: t < 0.25 ? -fd * Math.sin(t / 0.25 * PI) * 1.2 : 0, a: 1 - seg(t, 0.25, 0.4), ta: 0.5, tint: '#ffffff' });
  if (ds.bn) { var dt = S.dt; ds.bn.forEach(function (b) { if (b.y < S.Y0 - 0.5 || b.vy < 0) { b.vy += 160 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; } if (b.y >= S.Y0 - 0.5 && b.vy > 0) { b.y = S.Y0 - 0.5; b.vy = Math.abs(b.vy) > 18 ? -b.vy * 0.35 : 0; b.vx *= 0.5; b.vr *= 0.4; } if (b.sk) skull(g, b.x, b.y - 1); else bone(g, b.x, b.y, b.r, false); }); }
} };
SC.spin = { name: '맞고 빙글 돌며 쓰러짐', dur: 1.9, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, p = seg(t, 0, 0.75);
  S.at(0, 'b', function () { S.blood(12, { spd: 40 }); S.sfx('crit'); S.shake(0.15); });
  S.body({ sx: t < 0.75 ? Math.cos(eo(p) * PI * 4) : 1, dx: -fd * eo(p) * 4, rot: -fd * ei(seg(t, 0.7, 1.0)) * PI / 2, a: S.fade(0.72) });
  S.at(1.0, 'd', function () { S.sfx('die'); S.dust(6, -fd * 4); });
  splat(g, S.X0 - fd * 7, S.Y0 + 0.5, 4 * eo(seg(t, 1.0, 1.7)), 0.9);
} };
SC.planted = { name: '검을 땅에 꽂고 기대어 숨을 거둠', dur: 2.6, grave: 'sword', run: function (g, S) {
  var t = S.t, fd = S.fd, pl = eo(seg(t, 0.35, 0.65)), kn = eo(seg(t, 0.4, 0.8)), br = t > 0.8 && t < 2.0 ? Math.sin((t - 0.8) * 7) * 0.03 * (1 - seg(t, 0.8, 2.0)) : 0;
  S.at(0.05, 'b', function () { S.blood(8); S.sfx('crit'); });
  S.at(0.62, 'pl', function () { S.sfx('slash'); S.dust(3, fd * 5); });
  splat(g, S.X0, S.Y0 + 0.5, 3.6 * eo(seg(t, 0.9, 1.9)), 0.85);
  S.body({ dx: fd * kn * 1, sy: 1 - kn * 0.22 + br, rot: fd * (kn * 0.22 + eo(seg(t, 1.6, 2.1)) * 0.12), a: S.fade(0.72) });
  if (t > 0.35) sword(g, S.X0 + fd * 6, S.Y0 - 12 + pl * 2, PI / 2, 11);      // 몸 앞에 꽂힌 검 (끝까지 남는다)
} };
SC.stagger = { name: '세 걸음 물러서다 엎어짐', dur: 2.2, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, st = [0, 0.3, 0.6], back = 0, i;
  for (i = 0; i < 3; i++) { back += eo(seg(t, st[i], st[i] + 0.22)) * 2.2; S.at(st[i], 's' + i, function () { S.blood(3, { spd: 18 }); S.sfx(i ? 'hit' : 'crit'); }); }
  var fall = ei(seg(t, 1.0, 1.35));
  S.body({ dx: -fd * back, dy: -Math.abs(Math.sin(t / 0.3 * PI)) * (t < 0.9 ? 0.8 : 0), rot: fd * fall * PI / 2 + (t < 1.0 ? -fd * 0.1 : 0), a: S.fade(0.75) });
  S.at(1.35, 'd', function () { S.sfx('die'); S.dust(6); });
  splat(g, S.X0 - fd * 1, S.Y0 + 0.5, 4 * eo(seg(t, 1.4, 2.0)), 0.9);
} };
SC.crush = { name: '무거운 일격에 흙먼지 속으로 쓰러짐', dur: 1.8, grave: 'tomb', run: function (g, S) {
  var t = S.t, fd = S.fd, sq = eo(seg(t, 0, 0.12)) * (1 - eo(seg(t, 0.12, 0.4)) * 0.4);
  S.at(0, 'b', function () { S.sfx('boom'); S.shake(0.35); S.blood(14, { spd: 36 }); S.dust(14); S.ring('#c8b48a', 14); });
  S.body({ sy: 1 - sq * 0.5, sx: 1 + sq * 0.25, rot: fd * ei(seg(t, 0.4, 0.75)) * PI / 2, a: S.fade(0.72) });
  if (t < 1.0) { var dq = seg(t, 0, 1.0); g.globalAlpha = 0.55 * (1 - dq); g.fillStyle = '#c8b48a'; g.beginPath(); g.ellipse(S.X0, S.Y0 - 2 - dq * 3, 6 + dq * 6, 3 + dq * 2, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }
  splat(g, S.X0 + fd * 4, S.Y0 + 0.5, 4.5 * eo(seg(t, 0.8, 1.5)), 0.9);
} };
DS.DEATH_SCENES = SC;
var GENERIC = ['kneel', 'flyback', 'reach', 'spin', 'planted', 'stagger', 'crush'];


V.deathPick = function (v, o) {
  var u = v.u, sim = this.sim, by = o.by && sim && sim.byId ? sim.byId[o.by] : null, sk = by ? this.lastSk && this.lastSk[by.id] : null, fx = sk && this.time - sk.t < 1.6 ? sk.fx : '';
  var bt = (by && by.tags) || [], ut = u.tags || [], tile = '';
  try { tile = DS.TILE_CH && this.map ? DS.TILE_CH[this.map.rows[Math.round(v.y)][Math.round(v.x)]] : ''; } catch (x) { tile = ''; }
  if (u.type === 'm_skeleton' || ut.indexOf('undead') >= 0) return 'bones';
  if (u.type === 'm_spirit') return 'stone';
  if (o.age === 'child') return 'child';
  if (o.age === 'elder') return 'elder';
  var c = [];
  if ((tile === 'water' || tile === 'ford') && u.mt !== 'fly') c.push('sink');
  if (fx === 'fire' || fx === 'meteor' || (!fx && bt.indexOf('fire') >= 0)) c.push('fire');
  if (fx === 'water' || fx === 'ice' || fx === 'blizzard') c.push('ice');
  if (fx === 'thunder') c.push('thunder');
  if (v.lastHt === 'poison' || fx === 'poison') c.push('poison');
  if (fx === 'dark' || fx === 'healDark' || bt.indexOf('demon') >= 0 || bt.indexOf('undead') >= 0) c.push('dusk');
  if (fx === 'quake') c.push('crush');
  if (u.mt === 'fly') c.push('fall');
  if (u.mt === 'horse') c.push('horse');
  if (by && by.rng && by.rng[1] >= 3 && (by.atkKind === 'arrow' || by.atk === 'arrow' || by.dtype !== 'mag')) c.push('arrows');
  if (o.flag) c.push('flag');
  if (o.ally) c.push('arms');
  if (o.light) c.push('thumb');
  if (u.taunt || /templar|pike|shield/.test(u.type || '') || u.cls === 'inf') c.push('shield');
  if (by && (by.role === 'boss' || by.big)) c.push('crush');
  var h = hash((u.mid || u.ch || u.id) + '|' + (u.name || '')), i;
  for (i = 0; i < GENERIC.length; i++) c.push(GENERIC[(h + i) % GENERIC.length]);
  var used = this.dsUsed || (this.dsUsed = {});
  for (i = 0; i < c.length; i++) if (!used[c[i]]) return c[i];
  return c[0];
};

V.deathScene = function (id, o) {
  var v = this.vu[id]; o = o || {}; if (!v || v.ds || !DS.deathFxOn()) return 0;
  if (!this.onScreen(v.x, v.y)) return 0;
  var u = v.u, near = null, best = 9, k;
  for (k in this.vu) { var w = this.vu[k], wu = w.u; if (w === v || wu.side !== 'ally' || wu.dead || w.dying >= 0) continue; var d = Math.abs(w.x - v.x) + Math.abs(w.y - v.y); if (d <= 1.01 && d < best) { best = d; near = w; } }
  o.ally = !!near;
  var key = o.force || this.deathPick(v, o), S = SC[key]; if (!S) return 0;
  (this.dsUsed || (this.dsUsed = {}))[key] = 1;
  var ds = { k: key, t: 0, dur: S.dur, rate: 1, real: S.dur, done: {}, name: o.name || u.name || '', last: o.last || '', flagCol: o.flagCol || (DS.FLAG && DS.FLAG[u.cls]) || '#f6cf57', wait: false, seed: hash(id + key),
    ally: near ? near.u.id : null, allyOff: near ? (near.x - v.x) * 16 : 0, allyOffY: near ? (near.y - v.y) * 16 : 0, fd: u.face < 0 ? -1 : 1, x: v.x, y: v.y };
  if (near && Math.abs(ds.allyOff) > 1) ds.allyDx = ds.allyOff > 0 ? 1 : -1;
  v.ds = ds; v.dying = 9; v.dieDur = 9; v.alpha = 1; v.flash = 0; v.lunge = null; v.hit = null;
  for (var i = this.shapes.length - 1; i >= 0; i--) if (this.shapes[i].k === 'soul' && Math.abs(this.shapes[i].x - v.x) < 0.6 && Math.abs(this.shapes[i].y - v.y) < 0.6) this.shapes.splice(i, 1);      // 넋은 장면 끝에

  var busy = this.dz && this.vu[this.dz.id] && this.vu[this.dz.id].ds, waiting = (this.dq || (this.dq = [])).length, cm = calm();
  var zoomOk = o.zoom !== false && !cm && S.zoom !== false && !this.slowSpent() && !(this.dzEnd && nowMs() - this.dzEnd < COOL * 1000);      // 방금 슬로우가 끝났으면(5초 안) 이번엔 늦추지 않는다
  var real = function (d) { ds.real = Math.min(ds.dur, d); ds.rate = ds.dur / ds.real; };      // 장면을 실제 시간 d 초에 맞춘다 (rate > 1 이면 빨리)
  if (busy && waiting < 1) { real(QDUR); ds.brief = true; ds.wait = true; this.dq.push(id); return Math.round((this.dzLeft() + ds.real) * 1000); }
  if (busy) { real(QDUR2); ds.brief = true; return Math.round(ds.real * 1000); }      // 셋째부터: 곧바로, 짧게
  if (zoomOk) { ds.real = Math.min(DMAX, S.dur * STRETCH); ds.rate = S.dur / ds.real; ds.big = true; this.dz = { id: id, t: 0, dur: ds.real + 0.15 }; }      // 첫 사람: 느리게 늘인 장면 + 줌·슬로우
  else if (cm) real(1.8);      // 움직임 줄이기: 줌·슬로우 없이 조금 짧게
  ds.calm = cm;
  return Math.round(ds.real * 1000);
};
V.dzLeft = function () { var s = 0, d = this.dz; if (d) s += Math.max(0, d.dur - d.t); (this.dq || []).forEach(function (id) { var w = this.vu[id]; if (w && w.ds) s += w.ds.real || w.ds.dur; }, this); return s; };
V.slowSpent = function () { return (this.slowAcc || 0) >= SLOWBUD; };

V.dzTick = function (dt) {
  var d = this.dz;
  this.dzAt = this.time;
  if (d) { d.t += dt; if (d.t >= d.dur || d.t >= DZCAP || !this.vu[d.id]) { if (!d.nz) this.dzEnd = nowMs(); this.dz = null; d = null; } }
  if (!d && this.dq && this.dq.length) {      // 다음 사람: 줌 없이 장면만
    var id = this.dq.shift(), w = this.vu[id]; if (w && w.ds) { w.ds.wait = false; this.dz = d = { id: id, t: 0, dur: w.ds.real || w.ds.dur, nz: true }; }      // 한 명씩, 줌·슬로우 없이
  }
  var z = 1, s = 1, vg = 0;
  if (d && !d.nz) {
    var zi = ss(d.t / ZIN), zo = ss((d.dur - d.t) / ZOUT), e = Math.min(zi, zo);      // 부드럽게 들어가고 부드럽게 나온다
    z = 1 + (ZOOM - 1) * e; vg = e;
    s = 1 - (1 - SLOW) * Math.min(ss(d.t / 0.3), ss((d.dur - d.t) / 0.5));
  }
  if (s < 1) this.slowAcc = (this.slowAcc || 0) + dt; else this.slowAcc = Math.max(0, (this.slowAcc || 0) - dt * 0.6);      // 슬로우 예산: 늦춘 만큼 쌓이고 풀린 시간에 줄어든다
  if (this.slowAcc >= SLOWBUD + 1) s = 1;
  this.zk = z; this.slowF = s; this.dzVig = vg;
  return z;
};
function ss(x) { x = cl(x); return x * x * (3 - 2 * x); }
V.slowMul = function () { var s = this.slowF || 1; if (s < 1 && (!this.dz || this.time - (this.dzAt || 0) > 0.5)) { this.slowF = 1; return 1; } return s < SLOW ? SLOW : s; };      // r30: 줌이 끝났거나 dzTick 이 돌지 않으면(그림 오류 등) 늦춤은 남지 않는다

V.drawDeathOver = function (g) {
  var a = this.dzVig || 0, W = this.W, H = this.H, id, v, ds;
  if (a > 0.01) {
    var d = this.dz, f = d && this.vu[d.id], c = f ? this.screenOf(f.x, f.y - 0.4) : { x: W / 2, y: H / 2 };
    var gr = g.createRadialGradient(c.x, c.y, Math.min(W, H) * 0.12, c.x, c.y, Math.max(W, H) * 0.62);
    gr.addColorStop(0, 'rgba(8,4,14,0)'); gr.addColorStop(0.4, 'rgba(8,4,14,' + (0.42 * a).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(8,4,14,' + (0.9 * a).toFixed(3) + ')');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  }
  for (id in this.vu) {
    v = this.vu[id]; ds = v.ds; if (!ds || ds.wait || ds.brief || !ds.last) continue;
    var rt = ds.t / ds.rate, R = ds.real, t0 = Math.min(0.3, R * 0.1), t1 = R * 0.66;      // 실제 시간으로: 0.3초 뒤 뜨고 장면의 2/3 에서 걷힌다
    if (rt < t0 || rt > t1 + 0.25) continue;
    var al = Math.min(1, (rt - t0) / 0.15) * (rt > t1 ? 1 - (rt - t1) / 0.25 : 1), n = Array.from(ds.last), shown = ds.calm ? n.length : Math.min(n.length, Math.ceil((rt - t0) / 0.055));      // 한 글자씩 (움직임 줄이기면 한 번에)
    bubble(g, this, ds, n.slice(0, shown).join(''), ds.last, al);
  }
};
function bubble(g, V0, ds, txt, full, al) {
  var k = V0.k, s = V0.screenOf(ds.x, ds.y), top = (V0.inset && V0.inset.top) || 0, W = V0.W;
  g.save(); g.globalAlpha = Math.max(0, Math.min(1, al));
  g.font = DS.cvFont ? DS.cvFont(12) : '700 12px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  var tw = g.measureText(full).width, bw = Math.round(tw + 18), bh = 22, hy = s.y - 13 * k;      // 머리 위
  var bx = Math.max(6, Math.min(W - bw - 6, s.x - bw / 2)), by = Math.max(top + 6, hy - bh - 9), tx = Math.max(bx + 10, Math.min(bx + bw - 10, s.x));
  var pop = !!DS.LUX;      // 4.1.0 고급: 아이보리 종이 말풍선 + 가는 검정 선 + 검정 글자 (명함처럼)
  g.fillStyle = pop ? '#f3eee4' : 'rgba(16,12,24,.9)'; g.strokeStyle = pop ? '#0b0b0d' : 'rgba(239,230,208,.75)'; g.lineWidth = pop ? 1.25 : 1; g.lineJoin = 'round';
  if (pop) { var a0 = g.globalAlpha; g.globalAlpha = a0 * 0.3; g.fillStyle = '#000'; g.beginPath(); if (g.roundRect) g.roundRect(bx + 1, by + 2.5, bw, bh, 5); else g.rect(bx + 1, by + 2.5, bw, bh); g.fill(); g.globalAlpha = a0; g.fillStyle = '#f3eee4'; }
  g.beginPath(); var r = 5;
  g.moveTo(bx + r, by); g.lineTo(bx + bw - r, by); g.quadraticCurveTo(bx + bw, by, bx + bw, by + r); g.lineTo(bx + bw, by + bh - r); g.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
  if (by + bh < hy) { g.lineTo(tx + 5, by + bh); g.lineTo(tx, Math.min(hy, by + bh + 8)); g.lineTo(tx - 5, by + bh); }      // 꼬리
  g.lineTo(bx + r, by + bh); g.quadraticCurveTo(bx, by + bh, bx, by + bh - r); g.lineTo(bx, by + r); g.quadraticCurveTo(bx, by, bx + r, by); g.closePath();
  g.fill(); g.stroke();
  g.textAlign = 'left'; g.fillStyle = pop ? '#111113' : '#efe6d0'; g.fillText(txt, Math.round(bx + 9), Math.round(by + bh / 2 + 1));
  g.restore();
}

V.bark = function (id, text, life) {
  var B = this.barks || (this.barks = []);
  for (var i = B.length - 1; i >= 0; i--) if (B[i].id === id) B.splice(i, 1);
  if (B.length >= 2) B.shift();
  B.push({ id: id, text: DS.founderText ? DS.founderText(String(text)) : String(text), t0: this.time, life: life || 2 });
};
V.drawBarks = function (g) {
  var B = this.barks; if (!B || !B.length) return;
  for (var i = B.length - 1; i >= 0; i--) {
    var b = B[i], v = this.vu[b.id], rt = this.time - b.t0;
    if (!v || v.dying >= 0 || v.gone || rt > b.life) { B.splice(i, 1); continue; }
    var al = Math.min(1, rt / 0.15) * (rt > b.life - 0.3 ? Math.max(0, (b.life - rt) / 0.3) : 1);
    bubble(g, this, { x: v.x, y: v.y }, b.text, b.text, al);
  }
};
V.dzFocus = function () { var d = this.dz; return d && !d.nz && this.vu[d.id] ? this.vu[d.id] : null; };


V.drawDeath = function (g, v) {
  var u = v.u, ds = v.ds, S = SC[ds.k], self = this, px = ds.x * 16, py = ds.y * 16;
  var sp = DS.unitSprite(u), spn = v.dn || sp[0], pal = v.dn ? null : sp[1], fd = ds.fd, big = !!u.big, merc = u.side === 'ally' && u.role !== 'cmd';
  var cv = DS.spriteCanvas(spn, pal, { flip: fd < 0, hd: 1 }), W = big ? 24 * (merc ? 0.88 : 1) : merc ? 13 : (cv.lw || cv.width / 2), X0 = px + 8, Y0 = py + 14 + (u.mt === 'fly' && ds.k !== 'fall' ? -3 : 0);
  if (ds.wait) {      // 차례를 기다린다: 무릎이 반쯤 꺾인 채 붉게 깜빡
    g.save(); g.translate(X0, Y0); g.scale(1, 0.92); g.drawImage(cv, -W / 2, -W, W, W); g.globalAlpha = 0.25 + 0.2 * Math.sin(this.time * 12); g.drawImage(DS.spriteCanvas(spn, pal, { flip: fd < 0, hd: 1, tint: '#ff3040' }), -W / 2, -W, W, W); g.restore(); g.globalAlpha = 1; return;
  }
  var t = ds.t, St = {
    t: t, f: t / ds.dur, fd: fd, X0: X0, Y0: Y0, W: W, ds: ds, dt: ds.dt || 0, flagCol: ds.flagCol, allyOff: ds.allyOff, allyOffY: ds.allyOffY, allyDx: ds.allyDx, c2: null,
    at: function (tt, key, fn) { if (t >= tt && !ds.done[key]) { ds.done[key] = 1; try { fn(); } catch (x) {} } },
    fade: function (from) { return 1 - cl((t / ds.dur - from) / (1 - from)); },
    sfx: function (n) { self.sfx(n); },
    blood: function (n, o) { o = o || {}; self.burst(ds.x, ds.y - 0.35, BLOOD, n, { spd: o.spd || 30, up: 18, grav: 120, life: 0.6, spread: 5, size: 1 }); },
    dots: function (cols, n, o) { self.burst(ds.x + (o.dx || 0), ds.y - (o.lift || 0), cols, n, o); },
    dust: function (n, dx) { self.burst(ds.x + (dx || 0) / 16, ds.y + 0.3, ['#c8b48a', '#a8956c', '#e2d4b0'], n, { spd: 22, up: 6, grav: 10, life: 0.5, spread: 10, size: 2 }); },
    ring: function (c, r) { self.rings.push({ x: ds.x, y: ds.y + 0.35, t: 0, dur: 0.6, c: c, r: r }); },
    shake: function (s) { if (!calm()) self.shake = Math.max(self.shake, s); },
    flash: function (a) { if (!calm()) self.flashA = Math.max(self.flashA, a); },
    light: function (c, r, a, life) { self.light(X0, Y0 - 6, r, c, a, life); },
    bolt: function () { self.shape({ k: 'bolt', x: ds.x, y: ds.y, dur: 0.3, pts: (function () { var pts = [], sx = X0 + (Math.random() * 10 - 5), sy = Y0 - 70; pts.push([sx, sy]); for (var i = 1; i < 6; i++) pts.push([X0 + (sx - X0) * (1 - i / 6) + (i % 2 ? 4 : -4), sy + (Y0 - 6 - sy) * i / 6]); pts.push([X0, Y0 - 6]); return pts; })() }); },
    body: function (o) {
      o = o || {}; var a = o.a == null ? 1 : o.a; if (a <= 0.01) return;
      g.save(); g.translate(X0 + (o.dx || 0), Y0 + (o.dy || 0));
      if (o.cut != null) { var lim = o.cut - (Y0 + (o.dy || 0)); g.beginPath(); g.rect(-W, -W * 2, W * 2, W * 2 + lim); g.clip(); }
      g.rotate(o.rot || 0); g.scale(o.sx == null ? 1 : (Math.abs(o.sx) < 0.08 ? 0.08 : o.sx), o.sy == null ? 1 : o.sy);
      if (o.clipTop) { g.beginPath(); g.rect(-W, -W + W * o.clipTop, W * 2, W * (1 - o.clipTop) + 2); g.clip(); }
      var c0 = o.sx != null && o.sx < 0 ? DS.spriteCanvas(spn, pal, { flip: fd > 0, hd: 1 }) : cv;
      g.globalAlpha = a; g.drawImage(c0, -W / 2, -W, W, W);
      if (o.ta > 0.01 && o.tint) { g.globalAlpha = a * Math.min(1, o.ta); g.drawImage(DS.spriteCanvas(spn, pal, { flip: c0 === cv ? fd < 0 : fd > 0, hd: 1, tint: o.tint }), -W / 2, -W, W, W); }
      g.globalAlpha = a; if (o.extra) o.extra(g);
      g.restore(); g.globalAlpha = 1;
    }
  };
  if (ds.k !== 'sink') { g.globalAlpha = 0.25 * St.fade(0.6); g.fillStyle = '#000'; g.beginPath(); g.ellipse(X0, Y0, W * 0.32, W * 0.1, 0, 0, PI * 2); g.fill(); g.globalAlpha = 1; }      // 발밑 그림자
  S.run(g, St);
  g.globalAlpha = 1;
};

V.deathEnd = function (v) {
  var ds = v.ds, S = SC[ds.k]; if (!S) return;
  this.shape({ k: 'soul', x: ds.x, y: ds.y, dur: 0.9, c: v.u.role === 'merc' && v.u.grade && DS.GRADES ? DS.GRADES[v.u.grade].col : '#cdd5e3' });
  var gv = this.graves || (this.graves = []); this.gOff = 0;
  if (S.grave !== 'none' && gv.length < 16) gv.push({ k: S.grave, x: ds.x, y: ds.y, fd: ds.fd, c: ds.flagCol, bn: ds.bn || null, t: this.time });
};
V.deathTick = function (v, dt) {
  var ds = v.ds; if (ds.wait) { v.dying = 9; return; }
  ds.dt = dt * (ds.rate || 1); ds.t += ds.dt; v.alpha = 1; this.dsSeen = this.time;      // r30: 장면 시간은 rate 로 (첫 사람은 느리게, 줄 선 사람은 빠르게)
  var bub = ds.last && !ds.brief;      // 말풍선이 한마디를 먼저 했으면 이름 밑은 「잠들다」
  if (!ds.said && ds.t >= ds.dur * (bub ? 0.62 : 0.55)) { ds.said = true; this.float(ds.x, ds.y, ds.name, '#efe6d0', { dy: -18, life: 2.6 }); this.float(ds.x, ds.y, '「' + (bub ? '잠들다' : ds.last || '잠들다') + '」', '#a7a1c2', { dy: -8, life: !bub && ds.last ? 3.4 : 2.6, small: true, delay: 0.25 }); }      // r24: 아홉은 제 한마디를
  if (ds.t >= ds.dur) { this.deathEnd(v); v.dying = 0.0001; v.ds = null; v.gone = true; v.alpha = 0; }
  else v.dying = 9;
};

V.drawGraves = function (g, dt) {
  var gv = this.graves; if (!gv || !gv.length) return;
  if (this.sim && !this.sim.combat) { this.gOff = (this.gOff || 0) + dt; if (this.gOff > 4) { gv.length = 0; this.gOff = 0; return; } } else this.gOff = 0;
  var fa = this.gOff > 3 ? 1 - (this.gOff - 3) : 1;
  for (var i = 0; i < gv.length; i++) {
    var q = gv[i], x = q.x * 16 + 8, y = q.y * 16 + 14, a = Math.min(1, (this.time - q.t) / 0.4) * fa;
    if (q.k === 'tomb') tomb(g, x, y, a);
    else if (q.k === 'flag') { g.globalAlpha = a; flag(g, x - q.fd * 3, y, q.fd * 0.5, q.c, 1, 20); g.globalAlpha = 1; }
    else if (q.k === 'sword') { g.globalAlpha = a; sword(g, x + q.fd * 5, y - 10, PI / 2, 10); g.globalAlpha = 1; }
    else if (q.k === 'rubble') rubble(g, x, y + 0.5, a, 9);
    else if (q.k === 'bones') { g.globalAlpha = a; if (q.bn) q.bn.forEach(function (b) { if (b.sk) skull(g, b.x, b.y - 1); else bone(g, b.x, b.y, b.r, false); }); g.globalAlpha = 1; }
  }
};
})();


var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var ctx = null, master = null, sfxG = null, bgmG = null, noiseBuf = null, cineG = null, cineOn = false;
var opt = { sfx: true, bgm: true };
var seq = { name: null, timer: null, step: 0, next: 0, g: null };

var VOL = 1;      // 효과음마다의 음량 보정 (LVL) — sfx() 가 부르는 동안만 1이 아니다
var T0 = 0;      // 오프라인 점검(probe)에서 여러 소리를 시간 차로 겹칠 때만 쓰는 밀림
function graph(c, noComp) {      // 소리 길: 효과음·배경음 → 마스터 → 압축기 → 출력 (실제 재생과 점검이 같은 길을 쓴다)
  master = c.createGain(); master.gain.value = 0.9;
  var out = master;
  try { var sh = c.createBiquadFilter(); sh.type = 'highshelf'; sh.frequency.value = 4500; sh.gain.value = -4; master.connect(sh); out = sh; } catch (e1) { out = master; }      // 사각파의 쨍한 윗소리를 조금 눅인다 (폰 스피커에서 찌르지 않게)
  try {
    if (noComp) throw 0;
    var comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.18;      // 3배속 난전에서 소리가 겹쳐도 찢어지지 않게
    var lim = c.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.06;      // 마지막 울타리: 0dB 를 넘지 않게
    out.connect(comp); comp.connect(lim); lim.connect(c.destination);
  } catch (e2) { out.connect(c.destination); }
  sfxG = c.createGain(); sfxG.gain.value = opt.sfx ? 1 : 0; sfxG.connect(master);
  bgmG = c.createGain(); bgmG.gain.value = opt.bgm ? 1 : 0;
  try { cineG = c.createGain(); cineG.gain.value = 1; bgmG.connect(cineG); cineG.connect(master); } catch (e3) { cineG = null; bgmG.connect(master); }      // 2.6: 사건 연출이 떠 있는 동안 배경음만 따로 낮춘다 (duck 의 잠깐 낮춤과 겹쳐도 서로 지우지 않게)
  noiseBuf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
  var d = noiseBuf.getChannelData(0), r = 12345;
  for (var i = 0; i < d.length; i++) { r = (r * 1103515245 + 12345) & 0x7fffffff; d[i] = r / 0x3fffffff - 1; }      // 늘 같은 잡음 (점검 수치가 매번 같게)
}
function init() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  try { ctx = new AC(); graph(ctx); } catch (e) { ctx = null; return false; }
  return true;
}
function tone(f0, f1, dur, type, vol, when, dest) {
  if (!ctx) return;
  var t = ctx.currentTime + T0 + (when || 0), o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || 'square';
  o.frequency.setValueAtTime(f0, t);
  if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  if (!dest) vol *= VOL;
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || sfxG);
  o.start(t); o.stop(t + dur + 0.02);
  return g;      // 들판의 소리만 창이 열릴 때 잦아들게 한다
}
function noise(dur, vol, freq, q, when, type) {
  if (!ctx) return;
  var t = ctx.currentTime + T0 + (when || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; s.loop = true;
  f.type = type || 'bandpass'; f.frequency.value = freq || 1200; f.Q.value = q || 0.8;
  g.gain.setValueAtTime(vol * VOL, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(sfxG);
  s.start(t); s.stop(t + dur + 0.02);
  return g;
}

var VAR = [1, 1.03, 0.97, 1.015, 0.985], vi = 0;
function vr() { vi = (vi + 1) % VAR.length; return VAR[vi]; }


function salute(all) {
  var hz = 16000, buf = ctx.createBuffer(1, hz*(all ? 1.68 : 1.29), hz), d = buf.getChannelData(0);
  var seed = 507;
  function rnd() { seed = (seed*16807)%2147483647; return seed/2147483647; }
  function syllable(start,f0,len,last) {
    var timbre = .94+.12*rnd(), n = Math.floor(len*hz), off = Math.floor(start*hz);
    var fric = last ? .098 : .091, raw = 0, prev = 0, air = 0, lastAir = 0, phase = 0;

    var f = last ? [535,1860,2530] : [606,1110,2470], bank = [];
    for (var k=0;k<3;k++) {
      var w = Math.PI*2*f[k]*timbre/hz, r = Math.exp(-Math.PI*[83,109,149][k]/hz);
      bank.push({a:2*r*Math.cos(w), b:r*r, x:0, y:0});
    }
    for (var i=0;i<n;i++) {
      var t = i/hz, s = t/len, breath = rnd()*2-1, env = Math.min(1,(1-s)*5);
      if (t<fric) {
        var rush = breath+.56*air-.66*lastAir;
        lastAir = air; air = rush;
        d[off+i] += (last ? breath-prev : rush)*Math.min(1,(fric-t)*43,t*185)*(last ? .30 : t<.028 ? .79 : .33);
        prev = breath; continue;
      }
      var v = (t-fric)/(len-fric), hum = last ? 0 : Math.min(1,Math.max(0,5*v-2.65));
      phase += f0*(.9+.27*Math.min(1,v*5)-.28*v*v+breath*.037)/hz;
      var pulse = phase>=1 ? 1 : 0;
      phase -= pulse;
      var sum = 0;
      for (var j=0;j<3;j++) {
        var b = bank[j], z = pulse+breath*.024+b.a*b.x-b.b*b.y;
        b.y = b.x; b.x = z;
        sum += z*(j===0 ? .42 : j===1 ? .59 : .28);
      }
      raw = raw*.84 + (sum*(1-hum)+hum*1.55*Math.sin(phase*2*Math.PI))*.16;
      d[off+i] += raw*env*Math.min(1,v*13);
    }
  }
  for (var a=0; a<(all ? 18 : 12); a++) {
    var t0 = .068+rnd()*.049, pitch = (117+66*rnd())*(a%6===1 ? 1.36 : 1);
    syllable(t0,pitch,.335,false);
    if (all) syllable(.341+t0,pitch*1.035,.337,false);
    syllable((all ? .685 : .356)+t0,pitch*1.08,(all ? .635 : .56)+rnd()*.065,true);
  }
  var peak = .001;
  for (var i=0;i<d.length;i++) {
    if (i>=1471) d[i] += .34*d[i-1471]+.21*d[i-965];
    peak = Math.max(peak, Math.abs(d[i]));
  }
  var s = ctx.createBufferSource(), level = ctx.createGain();
  level.gain.value = (all ? .58 : .45)*VOL/peak;
  s.buffer = buf; s.connect(level); level.connect(sfxG); s.start(ctx.currentTime+T0);
}
var SFX = {
  skyHail: function () { salute(false); },
  skyBow: function () { salute(true); },

  airCall: function () {
    noise(.23,.043,1700,.8); tone(392,392,.4,'sine',.057,.08); tone(587,587,.58,'sine',.051,.32);
    tone(1174,1174,.4,'sine',.012,.34);
  },
  airSplice: function () {
    tone(810,784,.2,'sine',.052); tone(671,630,.31,'sine',.05,.22);
    noise(.066,.058,1790,1,.56);
    [0,.24].forEach(function(t){ tone(482,689,.21,'triangle',.045,.62+t); tone(938,1048,.17,'sine',.016,.63+t); });
  },
  airLamp: function () { tone(493,494,1.08,'sine',.054);tone(739,740,.73,'sine',.024,.15); },
  airWhistle: function () { tone(924,1080,.24,'sine',.046); tone(1050,826,.33,'sine',.05,.34); },
  airChorus: function () { SFX.airWhistle(); tone(1220,1250,1.2,'sine',.049,.79); },
  airTap: function () { [0,.21].forEach(function (t) { noise(.04,.08,790,2,t); tone(310,159,.11,'triangle',.071,t); }); },
  airReply: function () { [392,587,784].forEach(function (f,i) { tone(f,f,1.28,'sine',.05,i*.33); }); },
  tap:    function () { tone(700, 700, 0.04, 'square', 0.035); },

  press:    function () { var k = vr(); tone(1250 * k, 950 * k, 0.03, 'triangle', 0.04); noise(0.015, 0.06, 5200, 1.2); },
  open:     function () { tone(300, 640, 0.11, 'sine', 0.035); noise(0.1, 0.05, 1600, 0.7); noise(0.06, 0.04, 2600, 0.9, 0.04); },
  close:    function () { tone(620, 300, 0.09, 'sine', 0.03); noise(0.07, 0.04, 1400, 0.7); },
  tab:      function () { tone(880, 990, 0.035, 'square', 0.028); },
  deny:     function () { tone(180, 130, 0.1, 'square', 0.06); noise(0.05, 0.12, 320, 0.8); },
  ready:    function () { tone(1319, 1319, 0.06, 'sine', 0.04); tone(1976, 1976, 0.11, 'sine', 0.035, 0.05); },
  coinTick: function () { var k = vr(); tone(1568 * k, 1568 * k, 0.025, 'square', 0.02); },
  coinLand: function () { tone(1976, 2349, 0.05, 'square', 0.03); },
  flip:     function () { noise(0.05, 0.12, 3600, 1.4); tone(600, 900, 0.04, 'triangle', 0.03); },
  swell:    function () { tone(80, 160, 0.7, 'sawtooth', 0.05); noise(0.7, 0.05, 900, 0.5, 0, 'lowpass'); },
  slam:     function () { noise(0.28, 0.28, 200, 0.6, 0, 'lowpass'); tone(110, 52, 0.28, 'square', 0.09); tone(523, 523, 0.18, 'triangle', 0.04, 0.02); },
  heart:    function () { tone(68, 48, 0.12, 'sine', 0.12); tone(62, 44, 0.1, 'sine', 0.09, 0.17); },
  swoosh:   function () { noise(0.22, 0.07, 900, 0.6); noise(0.16, 0.06, 2200, 0.9, 0.06); },
  ok:     function () { tone(520, 780, 0.09, 'square', 0.05); },
  cancel: function () { tone(420, 280, 0.08, 'square', 0.04); },
  step:   function () { tone(190, 150, 0.05, 'triangle', 0.08); },
  slash:  function () { noise(0.11, 0.2, 2600, 0.7); tone(520, 180, 0.09, 'sawtooth', 0.05); },
  punch:  function () { noise(0.07, 0.22, 500, 0.9); tone(160, 90, 0.08, 'square', 0.08); },
  kick:   function () { noise(0.12, 0.12, 2400, 1.2); noise(0.08, 0.24, 420, 0.9, 0.08); tone(190, 80, 0.1, 'square', 0.08, 0.08); },      // 2.2.5 날아차기: 바람 소리 뒤에 묵직한 한 방
  qi:     function () { tone(220, 660, 0.16, 'sine', 0.07); noise(0.18, 0.1, 900, 0.7, 0.04, 'lowpass'); tone(110, 70, 0.14, 'square', 0.06, 0.1); },      // 기공장: 기가 모였다가 터진다

  shield: function () { noise(0.08, 0.24, 700, 0.9); tone(330, 160, 0.12, 'square', 0.07); tone(1250, 900, 0.1, 'triangle', 0.035, 0.02); },      // 쇠가 맞부딪는 둔탁한 소리
  guard:  function () { tone(196, 392, 0.18, 'triangle', 0.07); tone(784, 784, 0.16, 'sine', 0.035, 0.08); noise(0.08, 0.06, 1800, 0.8, 0.02); },      // 철벽 · 창벽: 몸을 세운다
  charge: function () { [0, 0.07, 0.14, 0.21].forEach(function (d) { noise(0.05, 0.16, 380, 0.9, d); }); tone(240, 520, 0.22, 'sawtooth', 0.035, 0.05); },      // 말굽 넷 · 함성
  hook:   function () { noise(0.1, 0.1, 3200, 1.6); tone(900, 420, 0.1, 'square', 0.035, 0.05); noise(0.12, 0.08, 1200, 1.0, 0.1); },      // 사슬이 풀렸다 감긴다
  ward:   function () { [988, 1319, 1760].forEach(function (f, i) { tone(f, f * 1.01, 0.14, 'sine', 0.045, i * 0.05); }); },      // 등불 · 보호막: 맑은 종소리
  frost:  function () { noise(0.12, 0.14, 5200, 2.2); tone(1760, 1320, 0.08, 'triangle', 0.04); noise(0.06, 0.12, 2600, 1.4, 0.07); },      // 얼음이 꽂히고 갈라진다
  curse:  function () { tone(196, 147, 0.32, 'sawtooth', 0.045); tone(208, 139, 0.32, 'sawtooth', 0.04, 0.03); noise(0.3, 0.05, 600, 0.6, 0, 'lowpass'); },      // 낮은 웅얼거림
  arrow:  function () { noise(0.09, 0.12, 4200, 2); tone(1100, 700, 0.08, 'sine', 0.04); },
  magic:  function () { tone(480, 1250, 0.18, 'sine', 0.07); tone(960, 1900, 0.16, 'triangle', 0.03, 0.03); },
  skill:  function () { tone(440, 880, 0.12, 'square', 0.045); tone(660, 1320, 0.12, 'square', 0.035, 0.05); },
  hit:    function (r) { r = r || 1; noise(0.07, 0.2, 900 * r, 0.8); tone(170 * r, 80 * r, 0.09, 'square', 0.09); },      // r26: r = 연타 음높이 (고른 가문이 잇달아 때리면 조금씩 오른다)
  crit:   function () { noise(0.1, 0.26, 1500, 0.8); tone(240, 70, 0.14, 'square', 0.11); tone(900, 1400, 0.07, 'square', 0.04); },
  miss:   function () { tone(900, 1300, 0.07, 'sine', 0.04); },
  die:    function () { tone(320, 55, 0.3, 'sawtooth', 0.07); noise(0.25, 0.1, 400, 0.6); },
  heal:   function () { [660, 880, 1320].forEach(function (f, i) { tone(f, f, 0.1, 'sine', 0.06, i * 0.06); }); },
  buff:   function () { tone(392, 784, 0.2, 'triangle', 0.08); tone(588, 1176, 0.2, 'triangle', 0.05, 0.04); },
  fire:   function () { noise(0.4, 0.14, 500, 0.5, 0, 'lowpass'); tone(900, 200, 0.35, 'sawtooth', 0.03); },
  boom:   function () { noise(0.35, 0.3, 240, 0.6, 0, 'lowpass'); tone(110, 40, 0.3, 'square', 0.1); },
  thunder:function () { noise(0.3, 0.3, 1800, 0.4); tone(90, 50, 0.3, 'square', 0.1); },
  water:  function () { noise(0.3, 0.16, 1400, 1.2); tone(400, 700, 0.2, 'sine', 0.04); },
  wind:   function () { noise(0.28, 0.14, 2200, 1.5); },
  dark:   function () { tone(220, 110, 0.3, 'sawtooth', 0.05); tone(233, 116, 0.3, 'sawtooth', 0.05); },
  poison: function () { tone(300, 240, 0.12, 'square', 0.04); tone(260, 200, 0.12, 'square', 0.04, 0.09); },
  holy:   function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, f, 0.16, 'sine', 0.05, i * 0.04); }); },
  warn:   function () { tone(880, 880, 0.09, 'square', 0.06); tone(880, 880, 0.09, 'square', 0.06, 0.14); },
  blink:  function () { tone(1400, 300, 0.16, 'sine', 0.06); },
  leap:   function () { tone(300, 900, 0.14, 'triangle', 0.07); },
  spawn:  function () { tone(120, 360, 0.2, 'sawtooth', 0.05); },
  sword:  function () { tone(160, 1800, 0.5, 'sawtooth', 0.07); noise(0.5, 0.12, 3000, 0.5); tone(80, 80, 0.5, 'square', 0.05); },
  phase:  function () { tone(60, 240, 0.8, 'sawtooth', 0.1); noise(0.8, 0.2, 300, 0.4, 0, 'lowpass'); },
  level:  function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, f, 0.1, 'square', 0.05, i * 0.07); }); },
  star:   function () { tone(1047, 1568, 0.14, 'triangle', 0.08); },
  win:    function () { [523, 523, 523, 659, 784, 659, 784, 1047].forEach(function (f, i) { tone(f, f, i === 7 ? 0.5 : 0.12, 'square', 0.055, [0, 0.13, 0.26, 0.39, 0.55, 0.71, 0.84, 1.0][i]); }); },
  lose:   function () { [392, 370, 349, 262].forEach(function (f, i) { tone(f, f, i === 3 ? 0.6 : 0.22, 'triangle', 0.08, i * 0.24); }); },
  coin:   function () { tone(988, 988, 0.05, 'square', 0.05); tone(1319, 1319, 0.14, 'square', 0.05, 0.05); },


  promo:  function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, f, 0.11, 'square', 0.05, i * 0.075); }); [1047, 1319, 1568].forEach(function (f) { tone(f, f, 0.55, 'triangle', 0.05, 0.4); }); noise(0.35, 0.025, 6000, 0.8, 0.4, 'highpass'); },

  fuse:   function () {
    tone(82, 165, 0.6, 'sawtooth', 0.07); noise(0.6, 0.07, 300, 0.5, 0, 'lowpass');
    [[392, 494, 587], [440, 554, 659], [494, 622, 740]].forEach(function (ch, i) { ch.forEach(function (f) { tone(f, f, 0.2, 'square', 0.035, 0.45 + i * 0.2); }); });
    [262, 523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, f, 1.1, i < 2 ? 'triangle' : 'square', i < 2 ? 0.07 : 0.035, 1.08); });
    noise(0.7, 0.05, 5000, 0.6, 1.08, 'highpass'); tone(1568, 2093, 0.5, 'sine', 0.025, 1.3);      // 2.8: 쉬익 소리와 끝 고음을 줄임
  },

  pullHi: function () { [784, 988, 1175, 1568, 1976].forEach(function (f, i) { tone(f, f, 0.09, 'sine', 0.055, i * 0.055); }); [784, 1175, 1568].forEach(function (f, i) { tone(f, f, 0.6, 'triangle', i ? 0.04 : 0.05, 0.3); }); noise(0.4, 0.015, 7000, 1, 0.3, 'highpass'); },      // 2.8: 맨 위 2349Hz 를 빼고 끝 화음을 한 옥타브 내림 (귀를 찌르던 소리)


  legend: function () { tone(73, 73, 1.2, 'sine', 0.1); noise(0.5, 0.05, 400, 0.4, 0, 'lowpass'); [392, 523, 659, 784].forEach(function (f, i) { tone(f, f, 0.12, 'square', 0.05, 0.12 + i * 0.09); }); [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, f, 1.3, i < 2 ? 'triangle' : 'square', i < 2 ? 0.07 : 0.03, 0.5); }); tone(1568, 1568, 0.9, 'triangle', 0.05, 0.62); tone(2093, 2093, 1.1, 'sine', 0.035, 0.8); },
  rare:   function () { tone(110, 110, 0.9, 'sine', 0.08); tone(880, 880, 0.5, 'triangle', 0.07, 0.05); tone(1320, 1320, 0.5, 'triangle', 0.045, 0.05); tone(1109, 1109, 0.7, 'triangle', 0.07, 0.4); tone(1661, 1661, 0.7, 'triangle', 0.045, 0.4); },

  wed:    function () { [[784, 0], [1047, 0.24]].forEach(function (b) { tone(b[0], b[0], 0.55, 'sine', 0.07, b[1]); tone(b[0] * 2, b[0] * 2.01, 0.3, 'sine', 0.022, b[1]); tone(b[0] * 3, b[0] * 3, 0.1, 'triangle', 0.012, b[1]); }); [523, 659, 784, 1047].forEach(function (f, i) { tone(f, f, 0.95, i < 2 ? 'triangle' : 'sine', i < 2 ? 0.05 : 0.04, 0.52); }); },
  birth:  function () { [1319, 1568, 2093].forEach(function (f, i) { tone(f, f, 0.34, 'sine', 0.06, i * 0.17); tone(f * 2, f * 2, 0.09, 'triangle', 0.012, i * 0.17); }); tone(1047, 1047, 0.5, 'sine', 0.02, 0.36); },

  mourn:  function () { tone(98, 92, 1.5, 'sine', 0.09); [392, 370, 311, 262].forEach(function (f, i) { tone(f, f, i === 3 ? 0.8 : 0.3, 'triangle', 0.075, 0.1 + i * 0.3); }); tone(131, 131, 0.8, 'triangle', 0.05, 1.0); },

  ult:    function () { noise(0.18, 0.08, 1800, 0.7); tone(220, 880, 0.16, 'sawtooth', 0.05); noise(0.32, 0.26, 220, 0.6, 0.16, 'lowpass'); tone(98, 49, 0.3, 'square', 0.09, 0.16); [523, 659, 784, 1047].forEach(function (f) { tone(f, f, 0.45, 'triangle', 0.035, 0.2); }); },
  ultReady: function () { tone(1175, 1175, 0.08, 'triangle', 0.05); tone(1568, 1568, 0.08, 'triangle', 0.05, 0.07); tone(2093, 2093, 0.2, 'sine', 0.04, 0.14); },

  taunt:  function () { tone(196, 147, 0.16, 'sawtooth', 0.06); tone(294, 220, 0.12, 'square', 0.03, 0.02); noise(0.08, 0.1, 700, 0.8); },

  shieldSlam: function () { noise(0.09, 0.26, 600, 0.9); tone(260, 110, 0.14, 'square', 0.08); tone(1400, 1000, 0.09, 'triangle', 0.03, 0.015); },      // 방패가 몸을 친다
  shieldUp:   function () { tone(523, 784, 0.08, 'triangle', 0.05); noise(0.04, 0.08, 2600, 1.4, 0.03); },      // 방패를 든다 (작게)
  wallUp:     function () { tone(98, 196, 0.22, 'triangle', 0.08); noise(0.16, 0.1, 500, 0.7, 0, 'lowpass'); tone(880, 880, 0.12, 'sine', 0.03, 0.14); noise(0.04, 0.12, 2400, 1.2, 0.18); },      // 벽이 선다: 낮은 끌림 뒤에 쇠가 물린다
  quakeHit:   function () { noise(0.4, 0.3, 160, 0.6, 0, 'lowpass'); tone(90, 36, 0.36, 'square', 0.1); noise(0.2, 0.08, 900, 0.8, 0.1); },      // 땅을 내리친다 · 돌이 구른다
  whirl:      function () { noise(0.3, 0.14, 1800, 1.4); tone(300, 620, 0.26, 'sawtooth', 0.03); noise(0.14, 0.1, 3200, 1.6, 0.12); },      // 쇠가 바람을 가른다
  shout:      function () { tone(196, 262, 0.14, 'sawtooth', 0.05); tone(294, 392, 0.14, 'square', 0.03, 0.02); noise(0.1, 0.08, 900, 0.8); },      // 호령
  emberPop:   function () { noise(0.12, 0.14, 900, 0.7, 0, 'lowpass'); tone(700, 260, 0.12, 'sawtooth', 0.03); },      // 불씨가 터진다
  fireRoar:   function () { noise(0.5, 0.18, 420, 0.5, 0, 'lowpass'); tone(600, 160, 0.45, 'sawtooth', 0.035); },      // 불길이 인다
  iceShot:    function () { noise(0.07, 0.12, 6000, 2.4); tone(2000, 1400, 0.06, 'triangle', 0.035); },      // 얼음이 난다
  iceBreak:   function () { noise(0.09, 0.16, 4200, 1.8); noise(0.07, 0.1, 2400, 1.2, 0.05); tone(1568, 1175, 0.09, 'triangle', 0.04); },      // 얼음이 깨진다
  freeze:     function () { [1319, 1568, 2093].forEach(function (f, i) { tone(f, f, 0.2, 'sine', 0.04, i * 0.03); }); noise(0.25, 0.06, 5000, 2, 0, 'highpass'); },      // 얼어붙는다
  zap:        function () { noise(0.06, 0.22, 3200, 0.6); tone(1800, 300, 0.07, 'sawtooth', 0.05); noise(0.12, 0.12, 1200, 0.5, 0.04); },      // 짧은 번개
  thunderBig: function () { noise(0.45, 0.3, 1400, 0.4); tone(80, 40, 0.4, 'square', 0.1); noise(0.3, 0.14, 300, 0.5, 0.1, 'lowpass'); },      // 큰 벼락
  fallWhistle:function () { tone(1500, 300, 0.5, 'sine', 0.04); noise(0.5, 0.05, 2000, 0.8); },      // 떨어져 내리는 소리
  meteorHit:  function () { noise(0.5, 0.32, 200, 0.6, 0, 'lowpass'); tone(100, 34, 0.45, 'square', 0.11); noise(0.3, 0.12, 1200, 0.6, 0.06); },      // 운석이 꽂힌다
  starFall:   function () { tone(2093, 1047, 0.35, 'sine', 0.04); tone(3136, 1568, 0.3, 'triangle', 0.02, 0.03); },      // 별이 진다
  chant:      function () { [392, 494, 587].forEach(function (f, i) { tone(f, f * 1.02, 0.14, 'sine', 0.045, i * 0.06); }); tone(196, 392, 0.3, 'triangle', 0.04); },      // 주문을 왼다
  runeTick:   function () { var k = vr(); tone(1175 * k, 1319 * k, 0.05, 'triangle', 0.03); },      // 룬 한 글자

  skL2:       function () { tone(120, 60, 0.12, 'sine', 0.07); },
  skL3:       function () { noise(0.22, 0.07, 1200, 0.6); tone(80, 45, 0.2, 'sine', 0.08); },
  skL4:       function () { [392, 523, 659].forEach(function (f) { tone(f, f, 0.5, 'triangle', 0.03, 0.05); }); },
  skL5:       function () { noise(0.9, 0.14, 110, 0.5, 0, 'lowpass'); tone(55, 41, 0.9, 'sine', 0.08); tone(1568, 2093, 0.5, 'sine', 0.018, 0.2); },

  bossIn: function () { noise(0.5, 0.26, 180, 0.6, 0, 'lowpass'); tone(55, 110, 0.6, 'sawtooth', 0.09); tone(233, 220, 0.5, 'square', 0.04, 0.08); tone(247, 233, 0.5, 'square', 0.04, 0.08); }
};




var LVL = {"tap":3.63,"ok":1.95,"cancel":2.26,"step":1.3,"slash":2.26,"punch":2.04,"arrow":3.67,"magic":1.88,"skill":2.95,"hit":1.74,"crit":1.68,"miss":2.88,"die":2.14,"heal":2.95,"buff":1.95,"fire":3.2,"boom":1.3,"thunder":0.96,"water":2.29,"wind":3.35,"dark":2.42,"poison":3.31,"holy":2.6,"warn":2.63,"blink":2.37,"leap":2.69,"spawn":2.4,"sword":1.45,"phase":1.66,"level":3.71,"star":2.11,"win":2.37,"lose":1.97,"coin":2.26,"promo":2.09,"fuse":1.19,"pullHi":2.48,"rare":1.8,"mourn":1.62,"bossIn":2.02,"taunt":2.85,
  "press":5.13,"open":2.45,"close":3.2,"tab":4.9,"deny":1.38,"ready":2.66,"coinTick":3.2,"coinLand":4.03,"flip":3.94,"swell":2.6,"slam":1.9,"heart":1.43,"swoosh":4.27,"ult":1.5,"ultReady":2.4,
  "wed":1.78,"birth":2.6,

  "shieldSlam":1.5,"shieldUp":2.88,"wallUp":1.81,"quakeHit":1.17,"whirl":2.82,"shout":2.57,"emberPop":3.89,"fireRoar":2.29,"iceShot":3.67,"iceBreak":3.43,"freeze":1.62,"zap":2.83,"thunderBig":0.98,
  "fallWhistle":1.46,"meteorHit":1.06,"starFall":1.62,"chant":1.66,"runeTick":3.43,"skL2":1.53,"skL3":0.99,"skL4":1.1,"skL5":0.8};      // 2.6: 같은 probe 로 혼인 −22 · 출생 −23.5 (오르골은 조금 작게)      // r26: 새 화면 소리 — 같은 probe 로 조작 −32 · 동전 똑딱 −40 · 기대 −27 · 띠 −22 · 심장 −27
var skT = {};
var BGV = {"map":1.86,"town":1.6,"battle":1.17,"boss":1.06,"title":1.92,"dark":2.04,"victory":1.35,"ending":1.89,"night":2.0,"mourn":1.93,"firstday":1.05,"lastline":0.82};



var N = {};
(function () {
  var names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  for (var o = 1; o <= 6; o++) for (var i = 0; i < 12; i++) N[names[i] + o] = 440 * Math.pow(2, (i - 9) / 12 + (o - 4));
})();
function pat(str) { return str.trim().split(/\s+/); }
var DARK = { styx: 1, nether: 1, blood: 1, lava: 1 };
var TRACKS = {

  map: { bpm: 84, lead: pat('D5 - F5 - A5 - G5 F5 E5 - C5 - E5 - D5 - A#4 - D5 - F5 - E5 D5 C#5 - A4 - C#5 - E5 - F5 - A5 - C6 - A5 G5 F5 - D5 - F5 - E5 - D5 - C5 - A4 - C5 - D5 - - - A4 - - -'),
    bass: pat('D3 - - - A3 - - - C3 - - - G3 - - - A#2 - - - F3 - - - A2 - - - E3 - - - D3 - - - A3 - - - A#2 - - - F3 - - - G2 - - - D3 - - - A2 - - - A2 - E3 -'), lv: 0.028, bv: 0.05, type: 'triangle', echo: true },

  town: { bpm: 96, lead: pat('G4 - B4 D5 - B4 G4 - A4 - C5 E5 - C5 A4 - F#4 - A4 D5 - A4 F#4 - G4 - B4 D5 G5 - D5 - D5 - B4 G4 - B4 D5 - E5 - C5 A4 - C5 E5 - D5 - A4 F#4 - A4 D5 - B4 - G4 D5 G5 - - -'),
    bass: pat('G2 - - D3 - - G2 - A2 - - E3 - - A2 - D3 - - A2 - - D3 - G2 - - D3 - - G2 -'), lv: 0.03, bv: 0.05, type: 'triangle', echo: true },

  battle: { bpm: 132, lead: pat('A4 C5 E5 C5 A4 C5 E5 A5 F4 A4 C5 A4 F4 A4 C5 F5 G4 B4 D5 B4 G4 B4 D5 G5 E5 D5 C5 B4 E4 G#4 B4 E5 E5 - E5 D5 C5 - A4 - F5 - F5 E5 D5 - A4 - G5 - G5 F5 E5 - B4 - E5 G#5 B5 G#5 E5 D5 C5 B4'),
    bass: pat('A2 - A2 - A2 - A2 A3 F2 - F2 - F2 - F2 F3 G2 - G2 - G2 - G2 G3 E2 - E2 - E2 - E3 E2'), lv: 0.022, bv: 0.05, type: 'square', drum: true },

  boss: { bpm: 150, lead: pat('E5 - G5 F#5 E5 - B4 - C5 - E5 D5 C5 - G4 - A4 C5 E5 A5 G5 E5 C5 A4 B4 D#5 F#5 B5 A5 F#5 D#5 B4 B5 - A5 G5 F#5 - E5 - G5 - F#5 E5 D5 - C5 - A5 - G5 F#5 E5 - C5 - B4 D#5 F#5 A5 B5 - - -'),
    bass: pat('E2 E2 E3 E2 E2 E2 E3 E2 C2 C2 C3 C2 C2 C2 C3 C2 A2 A2 A3 A2 A2 A2 A3 A2 B2 B2 B3 B2 B2 B2 D#3 B2'), lv: 0.022, bv: 0.05, type: 'square', drum: true },

  title: { bpm: 76, lead: pat('D4 - - A4 - - D5 - - - C#5 - B4 - A4 - B4 - - G4 - - B4 - A4 - - - - - - - D4 - - A4 - - D5 - - - E5 - F#5 - E5 - D5 - - B4 - - C#5 - D5 - - - - - - -'),
    bass: pat('D2 - - - A2 - - - D3 - - - A2 - - - G2 - - - D3 - - - A2 - - - E2 - - - D2 - - - A2 - - - D3 - - - A2 - - - G2 - - - D3 - - - A2 - - - D2 - - -'), lv: 0.034, bv: 0.05, type: 'triangle', echo: true },

  dark: { bpm: 72, lead: pat('E4 - - - G4 - - F#4 - - E4 - - - B3 - - - - - C4 - - - B3 - - - - - - - E4 - - - G4 - - A4 - - B4 - - - G4 - - - - - F4 - - - E4 - - - - - - -'),
    bass: pat('E2 - - - - - - - E2 - - - B2 - - - C2 - - - - - - - B1 - - - - - - - E2 - - - - - - - E2 - - - G2 - - - F2 - - - - - - - E2 - - - - - - -'), lv: 0.036, bv: 0.055, type: 'sine', echo: true },

  victory: { bpm: 120, lead: pat('C5 - C5 C5 E5 - G5 - C6 - - - G5 - E5 - F5 - A5 - C6 - A5 - G5 - - - C6 - - -'),
    bass: pat('C3 - - - G2 - - - C3 - - - E3 - - - F2 - - - A2 - - - G2 - - - C3 - - -'), lv: 0.04, bv: 0.05, type: 'square', once: true },

  night: { bpm: 56, lead: pat('E4 - F4 - E4 - - - D#4 - E4 - - - - - B3 - C4 - B3 - - - A#3 - B3 - - - - -'),
    bass: pat('E1 - - - - - - - E1 - - - - - - - F1 - - - - - - - E1 - - - - - - -'), lv: 0.04, bv: 0.07, type: 'sine', echo: true },

  mourn: { bpm: 60, lead: pat('A4 - - - C5 - - - B4 - - - A4 - - - G4 - - - A4 - - - E4 - - - - - - - F4 - - - A4 - - - G4 - - - E4 - - - F4 - - - E4 - D4 - E4 - - - - - - -'),
    bass: pat('A2 - - - E3 - - - E2 - - - B2 - - - C3 - - - G2 - - - A2 - - - E2 - - - F2 - - - C3 - - - C2 - - - G2 - - - D2 - - - A2 - - - E2 - - - B2 - - -'), lv: 0.036, bv: 0.05, type: 'sine', echo: true },


  firstday: { bpm: 164, lead: pat('B4 - E5 - E5 F#5 G#5 - F#5 - E5 - B4 - - - C#5 - E5 - E5 F#5 G#5 - B5 - G#5 - E5 - - - A4 - C#5 - E5 F#5 E5 - C#5 - E5 - A5 - G#5 - F#5 - F#5 G#5 A5 - B5 - B5 - A5 B5 C#6 - D#6 - E6 - - B5 - G#5 B5 - D#6 - - B5 - F#5 B5 - C#6 - - G#5 - E5 G#5 B5 A5 - G#5 A5 C#6 - B5 - E6 - - B5 - G#5 B5 E6 F#6 - D#6 - B5 - D#6 - C#6 - C#6 E6 D#6 - D#6 F#6 E6 - - - B5 - E5 -'),
    bass: pat('E2 - E2 E2 E3 - E2 E2 E2 - E2 E2 E3 - E2 E2 C#2 - C#2 C#2 C#3 - C#2 C#2 C#2 - C#2 C#2 C#3 - C#2 C#2 A2 - A2 A2 A3 - A2 A2 A2 - A2 A2 A3 - A2 A2 B2 - B2 B2 B3 - B2 B2 B2 - B2 B2 B3 - B2 B2 E2 - E2 E2 E3 - E2 E2 B2 - B2 B2 B3 - B2 B2 C#2 - C#2 C#2 C#3 - C#2 C#2 A2 - A2 A2 A3 - A2 A2 E2 - E2 E2 E3 - E2 E2 B2 - B2 B2 B3 - B2 B2 A2 - A2 A2 B2 - B2 B2 E2 - E2 E2 E3 - B2 E2'),
    harm: pat('G#4 - - - B4 - - - G#4 - - - B4 - - - E4 - - - G#4 - - - E4 - - - G#4 - - - E4 - - - A4 - - - E4 - - - A4 - - - F#4 - - - B4 - - - F#4 - - - B4 - - - G#4 - - - B4 - - - F#4 - - - B4 - - - E4 - - - G#4 - - - E4 - - - A4 - - - G#4 - - - B4 - - - F#4 - - - B4 - - - E4 - - - F#4 - - - G#4 - - - B4 - - -'), lv: 0.024, bv: 0.05, hv: 0.014, type: 'square', rock: true },

  lastline: { bpm: 96, lead: pat('D4 - - - - - F4 - E4 - - - - - C4 - D4 - - - - - A4 - G4 - - - F4 - E4 - F4 - - - - - A4 - C5 - - - - - A4 - A#4 - A4 - G4 - F4 - E4 - - - - - - -'),
    bass: pat('D2 - - D2 - - D2 - C2 - - C2 - - C2 - A#1 - - A#1 - - A#1 - A1 - - A1 - - A1 - F2 - - F2 - - F2 - C2 - - C2 - - C2 - G2 - - G2 - - G2 - A2 - - A2 - - A2 -'),
    harm: pat('A3 - - - D4 - - - G3 - - - C4 - - - F3 - - - A#3 - - - E3 - - - C#4 - - - A3 - - - C4 - - - G3 - - - E4 - - - A#3 - - - D4 - - - A3 - - - C#4 - - -'), lv: 0.026, bv: 0.055, hv: 0.018, type: 'triangle', echo: true, soft: true, taiko: true },

  ending: { bpm: 80, lead: pat('G4 - B4 - D5 - - - E5 - D5 - B4 - - - C5 - E5 - G5 - - - F#5 - E5 - D5 - - - G4 - B4 - D5 - - - G5 - F#5 - E5 - - - D5 - C5 - B4 - A4 - G4 - - - - - - -'),
    bass: pat('G2 - - - D3 - - - E2 - - - B2 - - - C3 - - - G2 - - - D3 - - - D2 - - - G2 - - - D3 - - - E2 - - - B2 - - - C3 - - - D3 - - - G2 - - - - - - -'), lv: 0.034, bv: 0.05, type: 'triangle', echo: true }
};

function voice(f, dur, vol, when, dest) {
  if (!ctx) return; var t = ctx.currentTime + T0 + (when || 0);
  [0.9965, 1.0035].forEach(function (d) { var o = ctx.createOscillator(), g = ctx.createGain(), q = ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f * d; q.type = 'lowpass'; q.frequency.value = Math.min(1400, f * 3); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.4, dur * 0.35)); g.gain.setValueAtTime(vol, t + dur * 0.6); g.gain.linearRampToValueAtTime(0.0001, t + dur); o.connect(q); q.connect(g); g.connect(dest || bgmG); o.start(t); o.stop(t + dur + 0.02); });
}
function schedule(horizon) {
  if (!ctx || !seq.name) return;
  var tr = TRACKS[seq.name], dur = 60 / tr.bpm / 2;
  if (!opt.bgm) { seq.next = ctx.currentTime + 0.1; return; }
  while (seq.next < (horizon || ctx.currentTime + 0.25)) {
    if (tr.once && seq.step >= tr.lead.length) { clearInterval(seq.timer); seq.timer = null; seq.name = null; return; }      // 한 번만 울리는 곡 (승리)
    var i = seq.step % tr.lead.length, when = Math.max(0, seq.next - ctx.currentTime), out = seq.g || bgmG;
    var l = tr.lead[i], b = tr.bass[i % tr.bass.length];
    if (l !== '-' && N[l]) { tone(N[l], N[l], dur * 1.6, tr.type, tr.lv, when, out); if (tr.echo) tone(N[l], N[l], dur * 1.6, tr.type, tr.lv * 0.35, when + dur * 1.5, out); }
    if (b !== '-' && N[b]) tone(N[b], N[b], dur * 1.8, 'triangle', tr.bv, when, out);
    if (tr.soft && tr.harm) { var hs = tr.harm[i % tr.harm.length]; if (hs !== '-' && N[hs]) { voice(N[hs], dur * 4.4, tr.hv, when, out); voice(N[hs] * 1.5, dur * 4.2, tr.hv * 0.5, when + 0.03, out); } }
    if (tr.taiko && (i % 8 === 0 || i % 8 === 3 || i % 8 === 6)) tone(i % 8 ? 86 : 96, 36, 0.24, 'sine', i % 8 ? 0.075 : 0.12, when, out);
    if (tr.harm && !tr.soft) { var hm = tr.harm[i % tr.harm.length]; if (hm !== '-' && N[hm]) tone(N[hm], N[hm], dur * 3.8, 'triangle', tr.hv || 0.012, when, out); }      // 5.37.0: 받쳐 주는 화음 줄
    if (tr.rock) {      // 5.37.0: 달리는 북 (킥 1 · 3박, 스네어 2 · 4박, 여덟 분 심벌)
      if (i % 8 === 0 || i % 8 === 4 || i % 16 === 11) tone(125, 45, 0.09, 'sine', 0.09, when, out);
      var rt = ctx.currentTime + when, sn = i % 4 === 2, rs = ctx.createBufferSource(), rg = ctx.createGain(), rf = ctx.createBiquadFilter();
      rs.buffer = noiseBuf; rf.type = 'highpass'; rf.frequency.value = sn ? 2200 : 7000;
      rg.gain.setValueAtTime(sn ? 0.04 : 0.009, rt); rg.gain.exponentialRampToValueAtTime(0.0001, rt + (sn ? 0.09 : 0.03));
      rs.connect(rf); rf.connect(rg); rg.connect(out); rs.start(rt); rs.stop(rt + (sn ? 0.11 : 0.05));
    }
    if (tr.drum && i % 8 === 0) tone(120, 45, 0.09, 'sine', 0.09, when, out);      // 킥
    if (tr.drum && i % 4 === 2) { // 가벼운 스네어 대용
      var t = ctx.currentTime + when, s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
      s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = 3000;
      g.gain.setValueAtTime(0.03, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + 0.08);
    }
    seq.next += dur; seq.step++;
  }
}
DS.Audio = {
  unlock: function () { if (init() && seq.name && !seq.timer) this.bgm(seq.name, true); },
  set: function (o) {
    if (o.sfx !== undefined) opt.sfx = o.sfx;
    if (o.bgm !== undefined) opt.bgm = o.bgm;
    if (ctx) { sfxG.gain.value = opt.sfx ? 1 : 0; try { bgmG.gain.cancelScheduledValues(ctx.currentTime); } catch (e) {} bgmG.gain.value = opt.bgm ? 1 : 0; }
  },
  sfx: function (name, arg) { if (ctx && opt.sfx && SFX[name]) { VOL = LVL[name] || 1; try { SFX[name](arg); } catch (e) {} VOL = 1; } },

  def: function (name, fn, lvl) { if (!name || typeof fn !== 'function' || SFX[name]) return false; SFX[name] = function (a) { fn(tone, noise, a, ctx.currentTime + T0); }; if (lvl) LVL[name] = lvl; return true; },

  sk: function (name, tier) {
    if (!ctx || !opt.sfx) return;
    this.sfx(name);
    for (var t = 2; t <= Math.min(5, tier || 1); t++) { var k = 'skL' + t, now = ctx.currentTime; if (skT[k] != null && now - skT[k] < 0.25) continue; skT[k] = now; this.sfx(k); }
  },

  duck: function (db, ms) { if (!ctx || !bgmG) return; try { var t = ctx.currentTime, to = Math.pow(10, -(db || 6) / 20) * (opt.bgm ? 1 : 0); bgmG.gain.cancelScheduledValues(t); bgmG.gain.setValueAtTime(bgmG.gain.value, t); bgmG.gain.setTargetAtTime(to, t, 0.04); bgmG.gain.setTargetAtTime(opt.bgm ? 1 : 0, t + (ms || 1200) / 1000, 0.25); } catch (e) {} },
  bgm: function (name, force) {
    if (seq.name === name && seq.timer && !force) return;
    seq.name = name;
    if (seq.timer) { clearInterval(seq.timer); seq.timer = null; }
    if (!ctx) return;

    var old = seq.g, now = ctx.currentTime;
    if (old) { try { old.gain.cancelScheduledValues(now); old.gain.setValueAtTime(old.gain.value, now); old.gain.linearRampToValueAtTime(0.0001, now + 0.4); } catch (e) {} setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 900); seq.g = null; }
    if (!name || !TRACKS[name]) return;
    seq.g = ctx.createGain(); seq.g.gain.setValueAtTime(0.0001, now); seq.g.gain.linearRampToValueAtTime(BGV[name] || 1, now + (old ? 0.4 : 0.15)); seq.g.connect(bgmG);
    seq.step = 0; seq.next = now + (old ? 0.22 : 0.08);
    seq.timer = setInterval(function () { schedule(); }, 90);
  },

  cineDuck: function (on, db) { if (!ctx || !cineG || on === cineOn) return; cineOn = !!on; try { var t = ctx.currentTime; cineG.gain.cancelScheduledValues(t); cineG.gain.setValueAtTime(cineG.gain.value, t); cineG.gain.setTargetAtTime(on ? Math.pow(10, -(db || 8) / 20) : 1, t, on ? 0.08 : 0.2); } catch (e) {} },
  now: function () { return seq.name || ''; },      // 5.37.0: 지금 울리는(울릴) 곡의 이름
  has: function (name) { return !!(SFX[name] || TRACKS[name]); },
  names: function () { return { sfx: Object.keys(SFX), bgm: Object.keys(TRACKS) }; },


  probe: function (what, o) {
    o = o || {};
    var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return null;
    var sr = o.sr || 44100, secs = o.secs || 2, keep = [ctx, master, sfxG, bgmG, noiseBuf, seq, opt, T0, cineG];
    var oc = new OAC(1, Math.ceil(secs * sr), sr);
    try {
      ctx = oc; opt = { sfx: true, bgm: true }; graph(oc, o.noComp);
      if (typeof what === 'string' && o.bgm && TRACKS[what]) { seq = { name: what, timer: null, step: 0, next: 0.02, g: null }; if (!o.raw) { seq.g = oc.createGain(); seq.g.gain.value = BGV[what] || 1; seq.g.connect(bgmG); } schedule(secs); }
      else (typeof what === 'string' ? [[what, 0]] : what).forEach(function (e) { T0 = e[1]; VOL = o.raw ? 1 : LVL[e[0]] || 1; if (SFX[e[0]]) SFX[e[0]](); VOL = 1; });
    } finally { ctx = keep[0]; master = keep[1]; sfxG = keep[2]; bgmG = keep[3]; noiseBuf = keep[4]; seq = keep[5]; opt = keep[6]; T0 = keep[7]; cineG = keep[8]; }
    return oc.startRendering();
  },
  stop: function () { if (seq.timer) clearInterval(seq.timer); seq.timer = null; seq.name = null; },

  zoneTrack: function (z) { return !z ? 'map' : z.town ? 'town' : DARK[z.theme] ? 'dark' : 'map'; },

  pause: function () { if (seq.timer) clearInterval(seq.timer); seq.timer = null; if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) {} } },
  resume: function () { if (ctx && ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} } if (seq.name && !seq.timer) this.bgm(seq.name, true); }
};
if (typeof setInterval === 'function' && typeof document !== 'undefined') setInterval(function () { try { DS.Audio.cineDuck(!!(DS.cineBusy && DS.cineBusy()), 8); } catch (e) {} }, 120);      // 2.6: 연출이 뜨면 배경음 −8dB
})();

;document.getElementById('firstLight').parts++;
