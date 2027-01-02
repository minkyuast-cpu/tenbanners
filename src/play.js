// 전민 2.14.0 「들판의 놀거리」: 넓어진 들판에서 싸움 말고 할 일과, 들판에 남아 있을 까닭
//   ① 볼거리 (world.js buildField 가 DS.fieldDress 를 부른다 — 지역의 pois 목록에 새 종류로 얹는다. 무리 자리 · 종류는 건드리지 않는다)
//        'chest' 보물 상자 (먼 무리 곁 · 대마다 한 번) · 'stele' 선대의 표석 (들머리에서 가장 먼 곳 · 대마다 공훈 한 번) · 'rest' 쉼터 (들어설 때마다 한 번 쉰다 · 가끔 기습)
//        'lair' 소굴 (가장 먼 무리 둘 · 셋 — 우두머리와 정예, 대마다 첫 처치에 유니크) · 'den' 필드 보스의 터 (field.js 의 보스가 여기서 기다린다)
//   ② 원정 보너스: 마을을 나선 뒤 쓰러뜨린 무리 다섯마다 들판 골드 · 드랍 +4% (많아야 +40%). 마을에 들어서거나 가주가 쓰러지면 끝난다
//   ③ 낮은 레벨 도전 보상 (DS.applyClear 감싸기) · ④ 몬스터 도감의 셈 (화면은 dex.js) · ⑤ 들판 소탕 (대마다 25 · 50 · 100%)
//   ⑦ 금빛 무리: 들판을 걷다 보면 가끔 나타난다 (기습 · 필드 보스와는 따로 센다)
//   ⑥ 사냥 수칙 「쉬었다 간다」 (기본 끔 — 엔진의 aiCmd 가 DS.huntWait 를 묻는다)
//   규칙은 모두 저장(save)만 고치는 순수 함수라 화면 없이 돈다 (tools/load.js). 화면 쪽은 맨 아래 — 게임 루프의 DS.fieldFrame 에 얹혀 엔진 사건 { t: 'play' } 를 읽는다.
//   저장 칸 (모두 없어도 된다 · DS.playFix 가 지킨다): xp { n } 원정 · fp { k, d } 볼거리 · sw { k, z, r } 소탕 · dex { 종류: 수 } · dexz { 지역: 1 } · gk { 유닛: 게이지 } · opt.hr 사냥 수칙
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

// ───────── 손잡이 ─────────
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

// ───────── ① 들판 꾸미기 (buildField 의 끝) ─────────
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
  // 다시 모이는 무리의 레벨 상한 · 마을 출구 곁의 레벨 (들머리가 아닌 마을 출구 앞에 지역 최고 레벨 무리가 서던 것)
  sp.forEach(function (s) { s.Lx = Lx; });
  pois.forEach(function (p) {
    if (p.t !== 'exit' || p === entry || !DS.ZONES[p.to] || !DS.ZONES[p.to].town) return;
    sp.forEach(function (s) { if (md(s.x, s.y, p.x, p.y) < C.exitL && s.L > mid) s.L = mid; });
  });
  // 소굴: 입구 · 출구에서 떨어진 무리 가운데 들머리에서 가장 먼 것들
  var lairs = [], nL = big ? C.lair.big : C.lair.n;
  sp.filter(function (s) { return dFix(s.x, s.y) >= 16; }).sort(function (a, b) { return md(b.x, b.y, entry.x, entry.y) - md(a.x, a.y, entry.x, entry.y); }).forEach(function (s) {
    if (lairs.length < nL && lairs.every(function (q) { return md(q.x, q.y, s.x, s.y) >= C.lair.gap; })) lairs.push(s);
  });
  lairs.forEach(function (s, i) {
    var n0 = s.list.length; s.lair = i + 1; s.respawn = C.lair.respawn;
    for (var k = 0; k < C.lair.add; k++) s.list.push(s.list[(n0 - 1 - k % n0 + n0) % n0]);
    put({ t: 'lair', x: s.x, y: s.y, gid: s.id, k: 'L' + s.id });
  });
  // 걸을 수 있는 맨땅
  var tiles = [];
  for (y = 3; y < h - 3; y++) for (x = 3; x < w - 3; x++) if (ground(x, y) && room(x, y)) tiles.push([x, y]);
  function best(score) { var b = null, bs = -1e9; for (var i = 0; i < tiles.length; i++) { var s = score(tiles[i][0], tiles[i][1]); if (s > bs) { bs = s; b = tiles[i]; } } return bs > -1e8 ? b : null; }
  // 필드 보스의 터: 입구 · 출구에서 가장 먼 빈 땅 (무리 한가운데는 피한다)
  for (i = 0; i < C.den.n; i++) {
    var dn = best(function (x, y) { if (dPack(x, y) < 5 || dMade(x, y) < 8) return -1e9; var d = dFix(x, y); made.forEach(function (q) { if (q.t === 'den') d = Math.min(d, md(x, y, q.x, q.y) - (C.den.gap - C.den.far)); }); return d; });
    if (dn) put({ t: 'den', x: dn[0], y: dn[1], k: 'd' + i });
  }
  // 보물 상자: 입구 · 출구에서 먼 무리의 바로 곁 (지키는 무리가 있다)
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
  // 선대의 표석: 들머리에서 가장 먼 맨땅
  var st = best(function (x, y) { return dPack(x, y) < 3 || dMade(x, y) < 6 || dFix(x, y) < 8 ? -1e9 : md(x, y, entry.x, entry.y); });
  if (st) put({ t: 'stele', x: st[0], y: st[1], fp: 1, k: 's' });
  // 쉼터: 길 중간쯤에 하나, 거기서 가장 먼 안쪽에 하나
  var far = 1; tiles.forEach(function (t) { far = Math.max(far, md(t[0], t[1], entry.x, entry.y)); });
  function restOk(x, y) { return dPack(x, y) >= 4 && dFix(x, y) >= 10 && dMade(x, y) >= 8; }
  var r0 = best(function (x, y) { return restOk(x, y) ? -Math.abs(md(x, y, entry.x, entry.y) - far * 0.4) : -1e9; });
  if (r0) put({ t: 'rest', x: r0[0], y: r0[1], fp: 1, k: 'r0' });
  var r1 = r0 && C.rest.n > 1 ? best(function (x, y) { return restOk(x, y) && md(x, y, entry.x, entry.y) >= far * 0.45 ? md(x, y, r0[0], r0[1]) : -1e9; }) : null;
  if (r1) put({ t: 'rest', x: r1[0], y: r1[1], fp: 1, k: 'r1' });
};
// 대마다의 볼거리 기록: save.fp = { k: 이번 대의 열쇠, d: { '지역:칸': 1 } }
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

// 볼거리를 연다 (화면 없이도). 돌려주는 것: { why } 못 연 까닭, 또는 { kind, … }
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
// 그 자리에서 쉰다: 살아 있는 우리 유닛의 HP · 마나를 k 만큼, 게이지는 가득
DS.restHere = function (sim, k) {
  sim.units.forEach(function (u) {
    if (u.dead || u.side !== 'ally') return;
    u.hp = Math.min(u.mhp, Math.round(u.hp + u.mhp * k)); if (u.mmp) u.mp = Math.min(u.mmp, Math.round(u.mp + u.mmp * k)); u.gauge = 100;
  });
};
// 선대의 표석 (지역마다 세 줄 — 선대 단톡방의 말투)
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
// 화면의 표지 글 (지역의 pois 에 적는다 — view.js 가 label · sub · state 를 읽는다)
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
// field.js 의 보스가 설 터: 선두에서 먼 쪽 터의 빈 칸
DS.fieldDen = function (sim, F) {
  var z = DS.buildZone(F.zone), l = sim.byId[sim.leader] || sim.cmds()[0], dens = z.pois.filter(function (p) { return p.t === 'den'; });
  if (!dens.length || !l) return null;
  var meet = (DS.FIELD && DS.FIELD.boss.meet) || 11, farD = dens.filter(function (p) { return md(p.x, p.y, l.x, l.y) > meet; }), pool = farD.length ? farD : dens;
  var d = pool[Math.floor(F.rnd() * pool.length)], at = sim.freeNear ? sim.freeNear(d.x, d.y, 'foot', 6) : { x: d.x, y: d.y };
  return at ? { x: at.x, y: at.y, poi: d } : null;
};
var DIRW = ['동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽', '북쪽', '북동쪽'];
DS.dirWord = function (dx, dy) { if (!dx && !dy) return '바로 곁'; return DIRW[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]; };

// ───────── ② 원정 보너스 ─────────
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

// ───────── ⑤ 들판 소탕 (대마다) ─────────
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

// ───────── 소굴 ─────────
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

// ───────── 엔진에 얹기: 들판에 들어설 때 · 처치 · 드랍 ─────────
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
// ───────── ⑦ 금빛 무리 ─────────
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

// ───────── ④ 몬스터 도감의 셈 (화면은 dex.js) ─────────
// save.dex = { 종류: 쓰러뜨린 수 }. 처음 잡으면 골드 (10 × 레벨), 30마리면 약점이 적힌다, 한 지역의 종류를 모두 만나면 소모품 (save.dexz[지역])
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
// 도감 한 줄 (dex.js 가 그린다). 모르는 종류가 늘어도 DS.ENEMIES · DS.ZONES 만 읽는다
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

// ───────── ③ 낮은 레벨 도전 보상 ─────────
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

// ───────── ⑥ 사냥 수칙 「쉬었다 간다」 ─────────
DS.huntWait = function (sim, u) {
  var pl = sim.pl, sv = pl && pl.save; if (!sv || !sv.opt || !sv.opt.hr || sim.combat) { if (pl) pl.resting = false; return false; }
  var H = C.hunt, hp = 0, n = 0, gz = 0, gn = 0;
  sim.units.forEach(function (a) { if (a.dead || a.side !== 'ally' || (a.role !== 'cmd' && a.role !== 'merc')) return; hp += a.hp / (a.mhp || 1); n++; if (a.role === 'cmd') { gz += a.gauge; gn++; } });
  hp = n ? hp / n : 1; gz = gn ? gz / gn : 100;
  if (pl.resting) { if (hp >= H.hpGo && gz >= H.gGo) { pl.resting = false; say(sim, { t: 'play', k: 'rest', on: 0 }); } }
  else if (hp < H.hp || gz < H.g) { pl.resting = true; say(sim, { t: 'play', k: 'rest', on: 1 }); }
  return !!pl.resting;
};

// ───────── 저장 지키기 (save.js DS.fixSave 가 부른다) ─────────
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

// ═════════ 화면 ═════════
function G_() { return DS.G; }
function later(t, ms) { var G = G_(); if (G) (G.laterQ = G.laterQ || []).push([t, ms || 3200]); }
function nowT(t, ms) { var G = G_(); DS.ui.toast(t, ms); if (G && typeof performance !== 'undefined') G.laterAt = Math.max(G.laterAt || 0, performance.now() + ms + 300); }      // 바로 띄우고, 밀린 알림이 덮지 않게 그만큼 미룬다
function snd(n) { if (DS.Audio && DS.Audio.sfx) DS.Audio.sfx(n); }
DS.playMarkZone = function () { var G = G_(); if (G && G.zone && G.save && !G.scn) DS.playMark(G.zone, G.save, G.sim); };
// 볼거리를 눌렀다 (game.js openPoi)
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
// 설정 줄: 「들판 습격」 밑에 사냥 수칙과 몬스터 도감 (ui.js 의 설정 탭은 DS.fieldOptRow 만 안다)
var fo0 = DS.fieldOptRow;
DS.fieldOptRow = function (o) {
  var on = !!(o && o.hr), G = G_(), c = G && G.save ? DS.dexCount(G.save) : null;
  return (fo0 ? fo0.apply(this, arguments) : '') +
    '<div class="row"><div class="tx"><b>사냥 수칙: 쉬었다 간다</b><small>전체 자동일 때 HP나 게이지가 낮으면 다음 무리를 찾기 전에 쉰다</small></div><button class="btn small' + (on ? ' gold' : '') + '" data-opt="hr">' + (on ? '켬' : '끔') + '</button></div>' +
    (DS.dexOpen ? '<div class="row"><div class="tx"><b>몬스터 도감</b><small>' + (c ? '만난 몬스터 ' + c.n + ' / ' + c.of + '종' : '만난 몬스터를 적어 둔다') + '</small></div><button class="btn small" data-mdex="1">보기</button></div>' : '');
};

// 볼거리 그림: 땅 위에 바로 그린다 (칸 하나에 네모 스무 개 남짓 · 화면 밖은 건너뛴다)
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
