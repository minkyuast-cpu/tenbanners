// 전민 2.9 「마지막 싸움」: 30번 어스름의 문을 다섯 막으로. 막마다 읽히는 생각 하나, 눈에 보이는 막 넘김(짧은 띠 + 한두 마디), 붉은 예고가 먼저 오는 공격.
//   ① 묶인 김철수: 사슬에 매인 옛 맹주(문에서 사슬 길이 안쪽으로만 나선다) · 칼 휘두르기 · 지옥의 십자. 체력이 절반이면 사슬 하나가 끊어진다.
//   ② 문이 열린다: 김철수가 문 앞에 무릎 꿇는다(맞지 않는다 · 쉬어 가는 틈). 양옆과 문틈에서 어스름이 쏟아지고, 땅에서 「어스름의 손」이 올라온다(붉은 칸 뒤 낙하). 다 막거나 시간이 다하면 끝.
//   ③ 어스름의 왕: 큰 몸(2×4)이 걸어 나온다. 줄을 따라 긋는 「멸망의 줄」(붉은 줄 예고) · 어스름 숨(부채꼴) · 「이름 없는 그림자」 부르기.
//   ④ 밤이 내린다 (왕 체력 절반): 싸움터가 어두워지고 바닥에 검은 땅(남는 자리)이 번진다. 왕이 네 귀퉁이를 오가며(자리에 표식이 먼저) 검은 별비를 떨군다. 비켜 설 칸은 늘 남는다.
//   ⑤ 마지막 새벽 (왕 체력 2할): 풀려난 김철수가 우리 편으로 일어선다. 왕은 「마지막 어스름」을 센다(초를 센다 — 그 사이 쓰러뜨리거나 버틴다). 끝나기 직전 김철수가 모두에게 새벽 방패. 왕이 쓰러지면 동이 튼다 → 원래 맺음과 엔딩.
//   규칙은 엔진 안(sim.fin — 엔진 시간과 엔진 난수만)이라 봇(tools/bot.js) · 재기(tools/calib.js) · 화면이 같다. 숫자는 모두 DS.FINAL 에.
//   위쪽은 순수 (Node 에서도 읽힌다). 「── 화면」 아래는 브라우저에서만: 막 넘김 띠 · 막 표시 · 사슬 · 무릎 꿇은 김철수 · 어둠 · 초 세기 · 새벽빛 · 기술 그림.
var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var SK = DS.SKILLS, EN = DS.ENEMIES, BO = DS.BOSSES; if (!SK || !EN || !BO || !DS.Sim) return;

// ── 표: 숫자는 모두 여기 ──
var F = DS.FINAL = {
  on: true,
  gate: { x: 6, y: 1 },               // 문 한가운데 — 사슬이 매인 곳
  anchors: [[4, 1], [8, 1], [6, 1]],  // 사슬 세 가닥이 매인 자리 (그림 · 하나씩 끊어진다)
  kneel: { x: 6, y: 2 },              // 김철수가 무릎 꿇는 칸
  king: { x: 5, y: 3 },               // 왕이 서는 칸 (2×4 의 왼쪽 위)
  lull: 1.6,                          // 막이 바뀔 때 적이 숨을 고르는 엔진 초 (화면은 따로 잠깐 멈춘다)
  rest: 0.12, restMp: 0.1,            // 막이 바뀔 때 우리 편이 돌리는 숨 (최대 체력 · 마나의 몫)
  gap: 2.2,                           // 막의 공격(줄 · 별비 · 손 · 옮겨 감)끼리 적어도 이만큼 띄운다 (엔진 초)
  genHp: 0.85,                        // 다음 세대의 장(2대째부터): 김철수 · 왕의 체력 배율에 이만큼 더 (대마다 세기가 오르니 싸움 길이는 비슷하게)
  p1: { hp: 2.3, atk: 0.85, to: 0.5, leash: 3, skills: ['fin_arc', 'b_cross', 'b_curse'] },
  p2: { waves: 2, per: 6, more: 1.25, gap: 9, dur: 30, live: 10, hands: 3, hand0: 2.5, hand: 5.5, mobHp: 0.55, mobAtk: 0.45, dL: 2 },
  p3: { hp: 3.9, atk: 0.7, mag: 0.95, skills: ['fin_breath', 'fin_sum', 'b_dark', 'e_smash'], judge0: 5, judge: 13, rows: 2 },
  p4: { to: 0.5, judge: 18, tp0: 3, tp: 12, tpWarn: 1.2, rain0: 2, rain: 9, rainN: 7, zone0: 1, zone: 6.5, zoneMax: 3, cover: 0.3 },
  p5: { to: 0.2, cd0: 1.5, cd: 12, again: 16, wardAt: 2.5, ward: 0.25, wardDur: 6, blast: 0.66, dawnHp: 1.6, dawnK: 1.0, heal: 0.6 }
};
// 싸움터 (13 × 20 · 출발 칸 y16~19 · x3~9 는 비워 둔다). 맨 위가 문(세 짝 · 기둥 p), 가운데 줄에 무너진 벽, 아래는 다가가는 길
var MAP = DS.FINAL_MAP = [
  '#############',
  '####_ppp_####',
  '#___________#',
  '#___________#',
  '#__p_____p__#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#__p_____p__#',
  '#___________#',
  '##__##_##__##',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#',
  '#___________#'];
var ARENA = { x0: 1, x1: 11, y0: 2, y1: 9 };      // 막 ④의 별비 · 검은 땅이 깔리는 곳
var CORN = [[1, 2], [10, 2], [1, 6], [10, 6], [5, 3]];      // 왕이 옮겨 서는 자리 (왼쪽 위 칸) — 네 귀퉁이 + 가운데
var SIDE = [[1, 3], [11, 3], [1, 6], [11, 6], [4, 1], [8, 1], [1, 8], [11, 8]];      // 막 ②에 어스름이 쏟아지는 곳 (양옆 · 문 곁)

// ── 기술 (막의 공격은 이 표의 효과로 풀린다 — 화면의 그림은 아래 「기술 그림」) ──
var NEW_SK = {
  fin_arc:    { name: '사슬 칼', tick: 45, tg: 'self', area: 'r2', side: 'enemy', cast: 1.5, fx: 'slash', ai: 'near', near: 2, cd: 8, eff: [{ t: 'dmg', m: 1.05, type: 'magic' }, { t: 'knock', n: 1 }] },
  fin_hand:   { name: '어스름의 손', tick: 0, tg: 'tile', area: 'single', fx: 'dark', fall: { delay: 1.4, hold: 0 }, eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, { t: 'status', s: 'slow', dur: 3 }] },
  fin_judge:  { name: '멸망의 줄', tick: 0, tg: 'row', fx: 'dark', bult: true, cast: 2.6, eff: [{ t: 'dmg', m: 2.1, type: 'magic' }] },
  fin_breath: { name: '어스름 숨', tick: 50, tg: 'dir', len: 5, cone: true, cast: 1.8, fx: 'dark', cd: 10, minN: 1, eff: [{ t: 'dmg', m: 1.5, type: 'magic' }, { t: 'gauge', v: -25 }] },
  fin_sum:    { name: '이름 없는 그늘 부름', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 4, cd: 17, eff: [{ t: 'summon', type: 'nameless', n: 2 }] },
  fin_rain:   { name: '검은 별비', tick: 0, tg: 'tile', area: 'single', fx: 'meteor', fall: { delay: 1.7, hold: 0 }, eff: [{ t: 'dmg', m: 1.75, type: 'magic' }] },
  fin_end:    { name: '마지막 어스름', tick: 0, tg: 'self', area: 'all', side: 'enemy', fx: 'dark', bult: true, eff: [] },
  fin_ward:   { name: '새벽 방패', tick: 0, tg: 'self', area: 'all', side: 'ally', fx: 'holy', eff: [] }
};
for (var zi = 0; zi < 4; zi++) NEW_SK['fin_dusk' + zi] = { name: '번지는 어스름', tick: 0, tg: 'tile', fx: 'dark', eff: [], zone: { dur: 14, every: 1, k: 'dark', to: 'foe', dz: 1, eff: [{ t: 'dmg', m: 0.4, type: 'magic' }, { t: 'gauge', v: -6 }] } };
for (var k in NEW_SK) SK[k] = NEW_SK[k];
DS.FIN_SK = Object.keys(NEW_SK);
// 이름 없는 그림자: 이름이 지워진 자리에 남은 것 (왕이 부른다 · 약하지만 끈질기다)
if (!EN.nameless) EN.nameless = { name: '이름 없는 그늘', kind: 'spirit', mt: 'foot', sprite: EN.shade ? EN.shade.sprite : 'ghost', tags: ['demon'], skills: [],
  base: { hp: 24, atk: 10, def: 3, mag: 0, res: 6 }, grow: { hp: 2.6, atk: 0.8, def: 0.5, mag: 0, res: 0.75 }, spd: 12, mv: 0.85, rng: [1, 1], atk: 'melee', info: '이름이 지워진 자리에 남은 그림자. 약하지만 끈질기다.' };

// ── 판 만들기: 30번(본편 · 다음 세대의 장)만 이 싸움터 · 이 김철수 ──
function finScn(s) { return !!(F.on && s && s.boss === 'herald' && !s.pit && !s.stand); }
DS.finScn = finScn;
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s, a, b, c) {
  var r = bs0(s, a, b, c);
  if (!r || !finScn(s)) return r;
  r.map = MAP.slice();
  r.units = r.units.filter(function (u) { return u.grp !== 'g2'; });      // 셋째 초소는 싸움터 안이라 뺀다 (어스름은 막 ②에 쏟아진다)
  r.units.forEach(function (u) {
    if (u.grp === 'g1') u.y -= 2;      // 둘째 초소는 무너진 벽 너머 싸움터 들머리로 (첫 초소와 떨어져 하나씩 붙는다)
    if (u.obj && u.type === 'herald') { u.fin = 'herald'; u.finMobs = (s.mobs || []).slice(); if (s.gen >= 2) u.finGen = s.gen; u.phase2 = null; u.x = F.kneel.x; u.y = F.kneel.y; }
  });
  r.fin = 1;
  return r;
};

// ── 엔진 안의 손 (sim.fin): 막을 넘기고, 막마다의 공격을 건다 ──
function dist(a, b) { return DS.fpDist ? DS.fpDist(a, b) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function Ctl(sim, h) {
  this.ph = 1; this.hid = h.id; this.kid = null; this.did = null; this.pt = sim.t;
  this.at = {}; this.q = []; this.qT = 0; this.adds = {}; this.made = 0; this.killed = 0; this.plan = 0;
  this.cnt = null; this.tp = null; this.zi = 0; this.last = -99; this.done = false; this.log = [[1, 0]]; this.n = { hand: 0, judge: 0, rain: 0, zone: 0, tp: 0, blast: 0, ward: 0 };
  this.mobs = (h.finMobs && h.finMobs.length ? h.finMobs : ['demon', 'gargoyle', 'ghost', 'darkMage']).filter(function (m) { return EN[m]; });
  if (!this.mobs.length) this.mobs = ['demon'];
  this.L = h.L; this.gen = h.finGen || 1;
  var ks = null; try { ks = sim.mk(null, { boss: 'duskking', x: 0, y: 0, grp: 'boss', L: h.L }); } catch (x) { ks = null; }
  this.more = !!(ks && ks.finMore);      // 다음 세대의 비틀기 「어스름이 더 쏟아진다」 (legacy.js)
  h.leash = { x: F.gate.x, y: F.gate.y, r: F.p1.leash }; h.phase2 = null; h.chain = 3;
  h.skills = F.p1.skills.filter(function (k) { return SK[k]; });
  var gk = (h.finGen || 1) >= 2 ? F.genHp : 1;
  if (F.p1.hp !== 1 || gk !== 1) h.hp = h.mhp = Math.max(1, Math.round(h.mhp * F.p1.hp * gk));
  if (F.p1.atk !== 1) { h.atk = Math.round(h.atk * F.p1.atk); h.mag = Math.round(h.mag * F.p1.atk); }
}
DS.FinalCtl = Ctl;
var CP = Ctl.prototype;
CP.herald = function (sim) { return sim.byId[this.hid] || null; };
CP.king = function (sim) { var k = this.kid && sim.byId[this.kid]; return k && !k.dead ? k : null; };
CP.dawn = function (sim) { var d = this.did && sim.byId[this.did]; return d && !d.dead ? d : null; };
CP.boss = function (sim) { return this.ph >= 3 ? this.king(sim) : this.herald(sim); };
function allies(sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && !u.veil; }); }
function shuffle(sim, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(sim.rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function walk(sim, x, y) { return sim.pass('foot', x, y); }
function inArena(x, y) { return x >= ARENA.x0 && x <= ARENA.x1 && y >= ARENA.y0 && y <= ARENA.y1; }
function onBody(k, x, y) { return !!k && x >= k.x && x < k.x + (k.fw || 1) && y >= k.y && y < k.y + (k.fh || 1); }
// 예고(붉은 칸)를 건 기술: 화면은 cast 를 받아 칸을 붉게 깜빡이고 보스 막대에 이름을 띄운다. 끝나면 엔진(tick 의 예고 풀기)이 그 칸을 친다
CP.tele = function (sim, u, sk, tiles, dur) {
  if (!u || u.dead || !tiles.length) return null;
  var cx = 0, cy = 0; tiles.forEach(function (t) { cx += t[0]; cy += t[1]; }); cx = Math.round(cx / tiles.length); cy = Math.round(cy / tiles.length);
  var T = { id: sim.nid++, u: u, sk: sk, tiles: tiles, t: dur, dur: dur, c: [cx, cy] };
  sim.tele.push(T); u.casting = T; u.busy = dur + 0.35;
  sim.say(u, SK[sk].name);
  if (SK[sk].bult && !this['bu_' + sk + this.ph]) { this['bu_' + sk + this.ph] = 1; sim.emit({ t: 'bossUlt', id: u.id, sk: sk }); }      // 막마다 처음 한 번은 보스 컷인
  sim.emit({ t: 'cast', id: u.id, sk: sk, tid: T.id, tiles: tiles, dur: dur, side: u.side });
  sim.reDanger();
  this.last = sim.t;
  return T;
};
CP.fall = function (sim, u, sk, tiles) {      // 예고 낙하 (부른 이는 묶이지 않는다)
  if (!u || u.dead || !tiles.length) return false;
  var b = u.busy, cs = u.casting;
  sim.seqStart(u, sk, tiles, null, tiles[0].slice());
  u.busy = Math.max(b, 0.2); u.casting = cs;
  this.last = sim.t;
  return true;
};
CP.cancel = function (sim, u) {      // 걸어 둔 예고를 거둔다 (막이 바뀔 때)
  if (!u) return;
  sim.tele = sim.tele.filter(function (T) { if (T.u === u) { sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); return false; } return true; });
  if (u.casting && u.casting.fin) sim.emit({ t: 'castEnd', tid: u.casting.id, cancel: true });
  u.casting = null; sim.reDanger();
};
// 막 넘기기
CP.go = function (sim, n) {
  if (this.done || n <= this.ph || sim.result) return;
  var t = sim.t, h = this.herald(sim), k = this.king(sim), self = this;
  this.ph = n; this.pt = t; this.log.push([n, Math.round(t - (this.log[0][1] || 0))]); this.last = t;
  this.cancel(sim, h); this.cancel(sim, k);
  sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy') u.busy = Math.max(u.busy || 0, F.lull); });      // 짧은 틈: 적이 숨을 고른다
  allies(sim).forEach(function (u) { if (u.role === 'cmd' || u.role === 'merc') { sim.heal(u, u.mhp * F.rest, true); if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * F.restMp); } });      // 우리 편도 한숨 돌린다
  var focus = h ? h.id : null;
  if (n === 2 && h) {      // 사슬 하나가 끊어지고 김철수가 문 앞에 무릎 꿇는다
    h.veil = true; h.obj = false; h.chain = 2; h.leash = null; h.order = null;
    if (!(h.x === F.kneel.x && h.y === F.kneel.y)) {
      var p = sim.fits(h, F.kneel.x, F.kneel.y) ? { x: F.kneel.x, y: F.kneel.y } : sim.freeNear(F.kneel.x, F.kneel.y, 'foot', 3);
      if (p) { sim.moveTo(h, p.x, p.y); sim.emit({ t: 'blink', id: h.id, x: h.x, y: h.y }); }
    }
    var N = Math.round(F.p2.waves * F.p2.per * (this.more ? F.p2.more : 1)), per = Math.ceil(N / F.p2.waves);
    for (var i = 0; i < N; i++) this.q.push({ type: this.mobs[Math.floor(sim.rand() * this.mobs.length)], at: t + F.lull + Math.floor(i / per) * F.p2.gap, w: Math.floor(i / per) + 1 });
    this.plan = N; this.at.hand = t + F.lull + F.p2.hand0;
  } else if (n === 3) {      // 어스름의 왕이 걸어 나온다
    var s = sim.mk(null, { boss: 'duskking', x: F.king.x, y: F.king.y, grp: 'boss', L: this.L });
    var extra = (s.skills || []).filter(function (x) { return BO.duskking.skills.indexOf(x) < 0 && F.p3.skills.indexOf(x) < 0; });      // 다음 세대의 비틀기로 더한 것 (그림자 부름 · 저주)
    s.skills = F.p3.skills.filter(function (x) { return SK[x]; }).concat(extra);
    s.obj = true; s.fin = 'king'; s.phase2 = null; delete s.enr;
    s.hp = s.mhp = Math.max(1, Math.round(s.mhp * F.p3.hp * (this.gen >= 2 ? F.genHp : 1)));
    s.atk = Math.round(s.atk * F.p3.atk); s.mag = Math.round(s.mag * F.p3.mag);      // 평타(물리)는 무디게, 예고하는 마법은 그대로 — 큰 피해는 보이는 공격에서 오게
    var nu = sim.add(s);
    if (nu) { nu.aggro = true; nu.gauge = 30; nu.busy = F.lull; this.kid = nu.id; focus = nu.id; }
    else { this.done = true; sim.win(); return; }      // 설 자리가 없다 (일어나지 않는다 — 그래도 판이 멈추지 않게)
    this.at.judge = t + F.lull + F.p3.judge0;
    if (h) h.chain = 1;
  } else if (n === 4 && k) {      // 밤이 내린다
    focus = k.id;
    this.at.judge = t + F.lull + F.p4.judge * 0.6; this.at.tp = t + F.lull + F.p4.tp0; this.at.rain = t + F.lull + F.p4.rain0; this.at.zone = t + F.lull + F.p4.zone0;
  } else if (n === 5 && k) {      // 마지막 새벽: 김철수가 일어서고 왕은 마지막 어스름을 센다
    focus = k.id; this.tp = null;
    sim.zn = sim.zn.filter(function (Z) { if (/^fin_dusk/.test(Z.sk)) { sim.emit({ t: 'zoneEnd', zid: Z.id }); return false; } return true; });      // 새벽빛이 검은 땅을 걷는다
    sim.reDanger();
    if (h) this.turn(sim, h);
    this.at.cnt = t + F.lull + F.p5.cd0;
  }
  sim.emit({ t: 'finPhase', n: n, id: focus, k: this.kid, h: this.hid, d: this.did });
};
// 김철수가 우리 편으로 (같은 유닛이 편을 바꾼다 — 화면은 spawn 을 받아 새 모습으로 다시 그린다)
CP.turn = function (sim, h) {
  if (h.exp || h.gold) { var re = { t: 'reward', exp: h.exp || 0, gold: h.gold || 0, L: h.L, x: h.x, y: h.y, boss: true, type: h.type }; if (sim.mode === 'scn') re.mode = 'scn'; sim.emit(re); }      // 김철수를 풀어 준 몫 (예전에 쓰러뜨리던 몫과 같다)
  var cm = sim.cmds(), hero = (sim.heroId && sim.byId[sim.heroId] && !sim.byId[sim.heroId].dead) ? sim.byId[sim.heroId] : cm[0], base = hero || h, P = F.p5;
  h.side = 'ally'; h.role = 'summon'; h.type = 'dawn'; h.name = this.gen >= 2 ? '김철수의 메아리' : '김철수'; h.title = ''; h.sprite = 'warlord_bare'; h.pal = null; h.big = false; h.boss = false;
  h.owner = base.id; h.veil = false; h.obj = false; h.leash = null; h.fin = 'dawn'; h.chain = 0; h.exp = 0; h.gold = 0;
  h.mhp = h.hp = Math.max(1, Math.round((base.mhp || 100) * P.dawnHp)); h.atk = Math.round((base.atk || 10) * P.dawnK); h.mag = Math.round(Math.max(base.mag || 0, base.atk || 0) * P.dawnK);
  h.def = base.def || 0; h.res = base.res || 0; h.spd = 11; h.mv = 1; h.mt = 'foot'; h.rng = [1, 3]; h.atkKind = 'bolt'; h.dtype = 'magic'; h.kind = 'mage'; h.tags = [];
  h.heal = P.heal; h.skills = []; h.buffs = {}; h.st = {}; h.cd = {}; h.gauge = 60; h.busy = F.lull; h.aggro = false; h.order = null; h.casting = null; h.auto = true; h.mn = h.name;
  this.did = h.id; sim._ver++; sim.reDanger();
  sim.emit({ t: 'spawn', id: h.id }); sim.emit({ t: 'finJoin', id: h.id });
};
CP.hurt = function (sim, v) {
  if (this.done) return;
  if (v.id === this.hid && this.ph === 1 && v.hp <= v.mhp * F.p1.to) { v.hp = Math.max(1, Math.ceil(v.mhp * F.p1.to)); this.go(sim, 2); return; }
  if (v.id === this.kid) {
    if (this.ph === 3 && v.hp <= v.mhp * F.p4.to) { v.hp = Math.max(1, Math.ceil(v.mhp * F.p4.to)); this.go(sim, 4); return; }
    if (this.ph === 4 && v.hp <= v.mhp * F.p5.to) { v.hp = Math.max(1, Math.ceil(v.mhp * F.p5.to)); this.go(sim, 5); return; }
  }
};
CP.died = function (sim, v) {
  if (v.finAdd) this.killed++;
  if (v.id === this.kid && !this.done) {      // 왕이 쓰러졌다: 동이 튼다 (승리는 엔진의 목표 보스 처리가 그대로)
    if (this.cnt) { sim.emit({ t: 'castEnd', tid: this.cnt.tid, cancel: true }); this.cnt = null; }
    this.done = true; this.ph = 6; this.log.push([6, Math.round(sim.t - (this.log[0][1] || 0))]);
    sim.emit({ t: 'finDawn', id: v.id, d: this.did });
  }
  if (v.id === this.did) sim.emit({ t: 'finDawnDown', id: v.id });
};
CP.liveAdds = function (sim) { var n = 0; for (var id in this.adds) { var u = sim.byId[id]; if (u && !u.dead) n++; } return n; };
CP.spawn = function (sim, it) {
  var sp = SIDE[(this.made + (it.w - 1)) % SIDE.length], p = sim.freeNear(sp[0], sp[1], 'foot', 3); if (!p) return null;
  var u = sim.mk(it.type, { x: p.x, y: p.y, grp: 'fin' + it.w, L: Math.max(1, this.L - F.p2.dL), hm: F.p2.mobHp, am: F.p2.mobAtk });
  u.finAdd = it.w; u.exp = Math.round((u.exp || 0) * 0.5); u.gold = Math.round((u.gold || 0) * 0.5);
  var nu = sim.add(u); if (!nu) return null;
  nu.aggro = true; nu.busy = 0.3 + sim.rand() * 0.4; nu.gauge = 40; this.adds[nu.id] = 1; this.made++;
  sim.emit({ t: 'finAdd', id: nu.id, w: it.w });
  return nu;
};
// 막 ④의 칸 고르기: 우리 편이 선 칸 + 그 둘레 몇 칸. 왕의 몸 · 벽은 빼고, 비켜 설 칸은 늘 남는다
CP.rainTiles = function (sim, k) {
  var al = shuffle(sim, allies(sim).slice()), out = [], seen = {}, N = F.p4.rainN;
  function add(x, y) { var key = x + ',' + y; if (seen[key] || !inArena(x, y) || !walk(sim, x, y) || onBody(k, x, y) || out.length >= N) return; seen[key] = 1; out.push([x, y]); }
  al.forEach(function (u) { if (inArena(u.x, u.y)) add(u.x, u.y); });
  for (var g = 0; g < 40 && out.length < N; g++) { var b = al.length ? al[g % al.length] : { x: 6, y: 6 }; add(b.x + Math.floor(sim.rand() * 5) - 2, b.y + Math.floor(sim.rand() * 5) - 2); }
  return out;
};
CP.zoneTiles = function (sim, k) {
  var al = allies(sim).filter(function (u) { return inArena(u.x, u.y); }); if (!al.length) al = allies(sim);
  var used = {}, nUsed = 0, tot = 0, x, y;
  sim.zn.forEach(function (Z) { Z.tiles.forEach(function (t) { used[t[0] + ',' + t[1]] = 1; nUsed++; }); });
  for (y = ARENA.y0; y <= ARENA.y1; y++) for (x = ARENA.x0; x <= ARENA.x1; x++) if (walk(sim, x, y)) tot++;
  for (var g = 0; g < 24; g++) {
    var b = al.length ? al[Math.floor(sim.rand() * al.length)] : { x: 6, y: 6 }, cx = Math.max(ARENA.x0 + 1, Math.min(ARENA.x1 - 1, b.x + Math.floor(sim.rand() * 5) - 2)), cy = Math.max(ARENA.y0 + 1, Math.min(ARENA.y1 - 1, b.y + Math.floor(sim.rand() * 3) - 1));
    var tl = sim.diamond(cx, cy, 1).filter(function (t) { return inArena(t[0], t[1]) && walk(sim, t[0], t[1]) && !onBody(k, t[0], t[1]); }), ov = tl.filter(function (t) { return used[t[0] + ',' + t[1]]; }).length;
    if (tl.length >= 3 && ov <= 1 && (nUsed + tl.length) <= tot * F.p4.cover) return tl;
  }
  return null;
};
CP.judgeRows = function (sim, k) {      // 우리 편이 가장 많이 선 줄 (둘까지 · 왕이 선 줄도 된다 — 몸 둘레는 그대로 친다)
  var cnt = {}, rows = [];
  allies(sim).forEach(function (u) { if (u.y >= ARENA.y0 && u.y <= 15) cnt[u.y] = (cnt[u.y] || 0) + 1; });
  Object.keys(cnt).map(Number).sort(function (a, b) { return cnt[b] - cnt[a] || a - b; }).forEach(function (y) { if (rows.length < F.p3.rows && rows.every(function (r) { return Math.abs(r - y) > 1; })) rows.push(y); });
  var out = []; rows.forEach(function (y) { for (var x = 1; x < sim.w - 1; x++) if (walk(sim, x, y) && !onBody(k, x, y)) out.push([x, y]); });
  return out;
};
CP.free = function (sim, u) { return u && !u.dead && !u.casting && sim.t - this.last >= F.gap && !this.tp; };
CP.tick = function (sim, dt) {
  if (this.done || sim.result) return;
  var t = sim.t, h = this.herald(sim), k = this.king(sim), d = this.dawn(sim), self = this;
  if (this.q.length && t >= this.qT) {      // 쏟아지는 어스름 (한꺼번에 서 있는 수는 live 까지)
    this.qT = t + 0.45;
    for (var m = 0; m < 2 && this.q.length && this.q[0].at <= t && this.liveAdds(sim) < F.p2.live; m++) this.spawn(sim, this.q.shift());
  }
  if (d) { var own = sim.byId[d.owner]; if (!own || own.dead) { var c0 = sim.cmds()[0]; if (c0) d.owner = c0.id; } }      // 김철수는 산 가주 곁에
  if (this.ph === 2) {
    if (h && t >= this.at.hand && sim.t - this.last >= F.gap * 0.5) {      // 땅에서 손이 올라온다 (우리 편 발밑 · 셋까지)
      var hs = shuffle(sim, allies(sim).slice()).slice(0, F.p2.hands).map(function (u) { return [u.x, u.y]; });
      if (hs.length && this.fall(sim, h, 'fin_hand', hs)) this.n.hand++;
      this.at.hand = t + F.p2.hand;
    }
    if ((!this.q.length && this.made >= this.plan && this.liveAdds(sim) === 0 && t - this.pt > F.lull + 1) || t - this.pt >= F.p2.dur) { this.q.length = 0; this.go(sim, 3); }
    return;
  }
  if (!k) return;
  if ((this.ph === 3 || this.ph === 4) && t >= this.at.judge && this.free(sim, k)) {      // 멸망의 줄
    var tl = this.judgeRows(sim, k);
    if (tl.length && this.tele(sim, k, 'fin_judge', tl, SK.fin_judge.cast)) this.n.judge++;
    this.at.judge = t + (this.ph === 3 ? F.p3.judge : F.p4.judge);
  }
  if (this.ph === 4) {
    if (this.tp && t >= this.tp.at) {      // 표식 자리로 옮겨 선다
      var P = this.tp; this.tp = null;
      var to = sim.fits(k, P.x, P.y) ? P : sim.freeFit(k, P.x, P.y, 2);
      if (to) { sim.moveTo(k, to.x, to.y); sim.emit({ t: 'blink', id: k.id, x: k.x, y: k.y }); sim.emit({ t: 'finTp', id: k.id, x: k.x, y: k.y, land: 1 }); this.n.tp++; }
      k.busy = Math.max(k.busy, 0.5); this.last = t;
    } else if (!this.tp && t >= this.at.tp && this.free(sim, k)) {
      var cs = CORN.filter(function (c) { return !(c[0] === k.x && c[1] === k.y) && sim.fits(k, c[0], c[1]); });
      if (cs.length) { var c1 = cs[Math.floor(sim.rand() * cs.length)]; this.tp = { x: c1[0], y: c1[1], at: t + F.p4.tpWarn }; k.busy = F.p4.tpWarn + 0.6; sim.emit({ t: 'finTp', id: k.id, x: c1[0], y: c1[1], w: k.fw || 1, h: k.fh || 1, dur: F.p4.tpWarn }); this.last = t; }
      this.at.tp = t + F.p4.tp;
    }
    if (t >= this.at.rain && this.free(sim, k)) {      // 검은 별비
      var rt = this.rainTiles(sim, k);
      if (rt.length && this.fall(sim, k, 'fin_rain', rt)) this.n.rain++;
      this.at.rain = t + F.p4.rain;
    }
    if (t >= this.at.zone) {      // 번지는 검은 땅 (셋까지 · 싸움터의 cover 만큼까지)
      var live = sim.zn.filter(function (Z) { return /^fin_dusk/.test(Z.sk); }).length;
      if (live < F.p4.zoneMax) { var zt = this.zoneTiles(sim, k); if (zt) { sim.zoneStart(k, 'fin_dusk' + (this.zi++ % (F.p4.zoneMax + 1)), zt); this.n.zone++; } }
      this.at.zone = t + F.p4.zone;
    }
    return;
  }
  if (this.ph === 5) {
    if (!this.cnt && t >= this.at.cnt && !k.casting) {      // 마지막 어스름을 센다 (그동안 왕은 움직이지 않는다)
      var tid = sim.nid++;
      this.cnt = { t0: t, end: t + F.p5.cd, n: Math.ceil(F.p5.cd), ward: false, tid: tid };
      k.casting = { id: tid, fin: 1, u: k, sk: 'fin_end', tiles: [], t: F.p5.cd, dur: F.p5.cd }; k.busy = F.p5.cd + 0.5; k.order = null;
      sim.say(k, SK.fin_end.name);
      if (!this.bu5) { this.bu5 = 1; sim.emit({ t: 'bossUlt', id: k.id, sk: 'fin_end' }); }
      sim.emit({ t: 'cast', id: k.id, sk: 'fin_end', tid: tid, tiles: [], dur: F.p5.cd, side: 'enemy' });
      sim.emit({ t: 'finCount', id: k.id, n: this.cnt.n, start: 1, dur: F.p5.cd });
    }
    var C = this.cnt; if (!C) return;
    var left = C.end - t, nn = Math.max(0, Math.ceil(left - 1e-6));
    if (nn < C.n) { C.n = nn; if (nn > 0) sim.emit({ t: 'finCount', id: k.id, n: nn }); }
    if (!C.ward && left <= F.p5.wardAt) {      // 김철수의 새벽 방패 (모두에게 · 김철수가 서 있으면)
      C.ward = true;
      if (d) {
        allies(sim).forEach(function (u) { var amt = Math.round(u.mhp * F.p5.ward), ob = u.buffs.shd; u.buffs.shd = { p: Math.max(amt, ob ? ob.p : 0), t: F.p5.wardDur, mx: amt }; sim.emit({ t: 'buff', id: u.id, s: 'shd', p: amt }); });
        sim.emit({ t: 'skill', id: d.id, sk: 'fin_ward', fx: 'holy', tiles: allies(sim).map(function (u) { return [u.x, u.y]; }), from: [d.x, d.y] });
        sim.emit({ t: 'finWard', id: d.id }); this.n.ward++;
      }
    }
    if (left <= 0) {      // 터진다: 모두가 최대 체력의 blast 만큼 (방패가 먼저 받는다)
      this.cnt = null; k.casting = null; k.busy = 0.8;
      sim.emit({ t: 'castEnd', tid: C.tid }); sim.emit({ t: 'finBlast', id: k.id });
      sim.emit({ t: 'skill', id: k.id, sk: 'fin_end', fx: 'dark', tiles: allies(sim).map(function (u) { return [u.x, u.y]; }), from: [k.x, k.y] });
      allies(sim).forEach(function (u) { if (!sim.result && !u.dead) sim.hurt(u, Math.max(1, Math.round(u.mhp * F.p5.blast)), k, { type: 'dark' }); });
      this.n.blast++; this.at.cnt = t + F.p5.again;
    }
  }
};
CP.rec = function () { return { ph: this.ph, log: this.log.slice(), n: JSON.parse(JSON.stringify(this.n)), adds: this.made, plan: this.plan, killed: this.killed }; };
// 시험 · 도구: 막을 건너뛴다 (그 막의 문턱까지 체력을 내려 엔진이 넘기게 한다)
DS.finSkip = function (sim, n) {
  var C = sim && sim.fin; if (!C) return false;
  for (var g = 0; g < 6 && C.ph < n && !C.done && !sim.result; g++) {
    var to = C.ph + 1;
    if (to === 2) { var h = C.herald(sim); if (!h) break; h.hp = Math.ceil(h.mhp * F.p1.to) + 1; sim.hurt(h, 2, null, { type: 'phys' }); }
    else if (to === 3) { for (var id in C.adds) { var a = sim.byId[id]; if (a && !a.dead) sim.kill(a, null); } C.q.length = 0; C.made = Math.max(C.made, C.plan); C.go(sim, 3); }
    else { var k = C.king(sim); if (!k) break; k.hp = Math.ceil(k.mhp * (to === 4 ? F.p4.to : F.p5.to)) + 1; sim.hurt(k, 2, null, { type: 'phys' }); }
  }
  return C.ph >= n;
};
DS.finOf = function (sim) { return sim && sim.fin ? sim.fin : null; };

// ════════ ── 화면 (브라우저에서만) ── ════════
if (typeof document === 'undefined') return;
var G = DS.G;
var TXN = { k: null, src: null, v: null };
function TX() {      // 첫 용사의 이름을 적은 판이면 막의 글과 말하는 이의 이름을 그 이름으로 (founder.js)
  var T = TX0(), n = DS.founderOf ? DS.founderOf(G.save) : '';
  if (!n) return T;
  var sim = S && S.sim, k = n + '|' + (sim && sim.fin ? sim.fin.gen : 1);
  if (TXN.k !== k || TXN.src !== DS.FINAL_TXT) { TXN.k = k; TXN.src = DS.FINAL_TXT; TXN.v = DS.founderDeep(T, G.save); }
  return TXN.v;
}
function TX0() {      // 다음 세대의 장이면 그 대의 글을 얹는다 (그림자 · 메아리)
  var T = DS.FINAL_TXT || { ph: {}, who: {}, hint: {} }, sim = S && S.sim, gen = sim && sim.fin ? sim.fin.gen : 1;
  if (!(gen >= 2) || !T.gen) return T;
  var o = {}, k; for (k in T) o[k] = T[k];
  o.who = {}; for (k in T.who) o.who[k] = T.who[k]; for (k in T.gen.who || {}) o.who[k] = T.gen.who[k];
  o.ph = {}; for (k in T.ph) { var P = {}, q; for (q in T.ph[k]) P[q] = T.ph[k][q]; var Gp = T.gen.ph && T.gen.ph[k]; if (Gp) for (q in Gp) P[q] = Gp[q]; o.ph[k] = P; }
  return o;
}
function U() { return DS.ui || {}; }
function calm() { return !!(DS.calmFx && DS.calmFx()); }
function lite() { return !!(DS.fxLite && DS.fxLite()); }
function A(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function esc(t) { return U().esc ? U().esc(t) : String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fillT(t, o) { return String(t == null ? '' : t).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : ''; }); }
function cineMode() { return DS.cineMode ? DS.cineMode() : 'full'; }
var S = null;      // 지금 싸움의 화면 상태 { sim, C, band, seen, cnt, dawnT, q(말풍선 줄) }
function heroU(sim) { var h = sim.heroId && sim.byId[sim.heroId]; if (h && !h.dead) return h; return sim.cmds()[0] || null; }
function spk(sim, w) {      // 말하는 이: 유닛 · 이름 · 얼굴
  var C = sim.fin, T = TX(), u = null, nm = '', face = '', ui = U();
  if (w === 'herald') { u = C && C.herald(sim); nm = T.who.herald || '김철수'; face = ui.sprTag ? ui.sprTag(DS.lordSpr(true), '', DS.SPR.b_lord_free ? 1.1 : 1.6) : ''; }
  else if (w === 'dawn') { u = C && C.dawn(sim); nm = T.who.dawn || '김철수'; face = ui.sprTag ? ui.sprTag(DS.lordSpr(), '', DS.SPR.b_lord_free ? 1.1 : 1.6) : ''; }
  else if (w === 'king') { u = C && C.king(sim); nm = T.who.king || '어스름의 왕'; face = ui.sprTag ? ui.sprTag('b_dusk', 'jade2', 0.9) : ''; }
  else if (w === 'hero') { u = heroU(sim); nm = u ? (u.mn || u.name || '') : ''; var sv = G.save, ch = u && u.ch && sv && sv.chars[u.ch]; face = ch && ui.charSpr ? ui.charSpr(ch, 1.6) : ''; }
  return { u: u, nm: nm, face: face };
}
DS.finBusy = function () { return !!(S && (S.band || S.seq || S.last)) || !!(ST() && (ST().filmOn() || ST().askOn())); };
DS.finText = function () { return TX(); };      // 시험용: 지금 화면에 쓰는 글 표
DS.finState = function () { return S ? { band: S.band ? S.band.n : 0, seen: Object.keys(S.seen).map(Number).filter(function (n) { return n > 0; }), cnt: S.cnt, dawn: S.dawnT != null, seq: S.seq || '', last: !!S.last, q: S.talk ? S.talk.q.length : 0 } : null; };      // 시험용
function ST() { return DS.finStage && DS.finStage.on() ? DS.finStage : null; }      // 무대 (finalstage.js). 없으면 띠만으로 돈다
var ACT = { A: 1, B: 2, C: 'C', D: 3, E: 4, F: 5, G: 6 };
function key() { return S ? (DS.finKey ? DS.finKey(S.C) : { 1: 'A', 2: 'B', 3: 'D', 4: 'E', 5: 'G' }[S.C.ph] || 'A') : 'A'; }
function act(k) { var T = TX(), P = (T.ph && T.ph[ACT[k]]) || {}; return P; }      // 고비의 글. 옛 규칙(고비 다섯)의 다섯째는 G 의 글을 읽는다
function acts() { return DS.finActs ? DS.finActs(S && S.C) : 5; }
function live(sim) { return !!S && S.sim === sim; }
// 싸움을 걸 때 (game.js startScenario · 다시 붙기)
DS.finArm = function (sim, sc) {
  finOff();
  if (!sim || !sim.fin) { if (G.view) G.view.fin = null; return; }
  S = { sim: sim, C: sim.fin, band: null, seen: {}, cnt: null, dawnT: null, q: [], tpN: 0, talk: { q: [], next: 0 }, once: {} };
  if (G.view) { G.view.fin = sim.fin; G.view.finS = S; }
  css(); if (DS.finStage) DS.finStage.arm(sim, sim.fin); if (DS.finHud) DS.finHud.on();
  S.tm = setInterval(function () { if (!live(sim)) return; if (G.sim !== sim) finOff(); else talk(); }, 250);      // 들판으로 돌아가면 무대를 걷는다
  if (sim.fin.key && sim.fin.ph === 1) setTimeout(function () { if (live(sim) && !S.seen[1] && S.C.ph === 1) phase(1, S.C.hid); }, 120);      // 문 앞에서 바로 시작한다
};
function finOff() {
  if (S && S.band) closeBand(true);
  if (S) { clearInterval(S.tm); if (S.sv) S.sv.close(); if (S.held) letGo(); }
  S = null; var c = document.getElementById('fincount'); if (c) c.remove();
  if (DS.finStage) DS.finStage.off(); if (DS.finHud) DS.finHud.off();
  var p = document.querySelector('#boss .finph'); if (p) p.remove();
  Array.prototype.forEach.call(document.querySelectorAll('#boss .finmk'), function (m) { m.remove(); });
  if (G.view) { G.view.fin = null; G.view.finS = null; }
}
DS.finOff = finOff;
function hold() { if (S && !S.held) { S.held = 1; G.hold = (G.hold || 0) + 1; } }
function letGo() { if (S && S.held) { S.held = 0; G.hold = Math.max(0, (G.hold || 1) - 1); } }
// 사건 (game.js onEvents 가 먼저 건넨다). 돌려주는 것: 다 받았으면 true (game.js 는 그 사건을 건너뛴다)
DS.finEv = function (e) {
  var sim = G.sim; if (!S || !sim || S.sim !== sim) return false;
  var C = S.C, V = G.view, u, P;
  if (ST()) ST().ev(e);
  switch (e.t) {
    case 'aggro': if (e.id === C.hid && !S.seen[1] && C.ph === 1) setTimeout(function () { if (live(sim) && !S.seen[1] && S.C.ph === 1) phase(1, e.id); }, 60); return false;      // 첫 막: 김철수가 깨어날 때 (보스 막대는 game.js 가 먼저)
    case 'finPhase': phase(e.n, e.id); return true;
    case 'finKing': scene('D', C.ph, e.id); return true;      // 셋째 고비의 뒤쪽: 왕이 걸어 나왔다
    case 'bossUlt': return !!ST();      // 비기 띠는 하늘과 별을 덮는다. 이름과 남은 초는 왕의 판에 있다
    case 'finAdd': return true;
    case 'finCome': come(e.who); return true;
    case 'finRope': ropeSay(e); return true;
    case 'finAsk': return true;      // 단추는 DS.finAskUi 가 띄운다
    case 'finAnswer': answered(e.k, e.by); return true;
    case 'finGold': if (once('gold')) toast(TX().gold); if (e.k === 'dash' && once('rush')) toast(act(key()).rush); return true;
    case 'finGoldEnd': if (e.k === 'dash') { P = act('F'); if (e.ok ? once('hold') : once('miss')) push(e.ok ? P.hold : P.miss, true); } return true;
    case 'finSweep': P = act(key()).sweep; if (P) { u = C.king(sim); if (u && V && V.bark) V.bark(u.id, P.king, 2.4); } return true;
    case 'finSwept': P = act(key()).sweep; if (P) toast(P.nar); return true;
    case 'finDeep': P = TX().asc; if (P && P.deep) push(P.deep, true); A('prHorde'); return true;
    case 'finArmor': u = V && V.vu[C.kid]; if (u) V.float(u.x, u.y, TX().armor || '', '#d6ccff', { dy: -30, life: 1.2 }); return true;
    case 'finCatch': caught(e); return true;
    case 'finTp':
      if (e.land) { if (V && !calm()) V.shake = Math.max(V.shake || 0, 0.25); A('dark'); }
      else { S.tp = { x: e.x, y: e.y, w: e.w || 2, h: e.h || 4, t0: V ? V.time : 0, dur: e.dur || 1 }; A('warn'); if (!S.tpN++ && V && V.bark) V.bark(e.id, TX().tp || '', 2.2); }
      return true;
    case 'item':
      if (S.cnt && e.key === 'herb' && e.tid !== e.id) S.herb = { from: e.id, to: e.tid };
      return false;
    case 'heal':
      if (S.cnt && S.herb && e.id === S.herb.to && e.v > 0) { S.saved = S.herb; S.herb = null; }
      return false;
    case 'finCount': count(e); return true;
    case 'finWard': if (S.timer) S.timer._airWard = true; u = sim.byId[e.id]; if (u && V && V.bark) V.bark(u.id, TX().ward || '', 2.4); A('holy'); if (V) { V.flashA = Math.max(V.flashA || 0, calm() ? 0.04 : 0.08); V.flashC = '#fff0c0'; } return true;
    case 'finBlast':
      if (V) { V.flashA = Math.max(V.flashA || 0, calm() ? 0.06 : 0.12); V.flashC = '#3a1050'; if (!calm()) { V.shake = Math.max(V.shake || 0, 0.6); if (V.hitStop) V.hitStop(0.09); } }
      A('boom'); setTimeout(function () { A('dark'); }, 120); countOff();
      setTimeout(function () { if (!S || S.sim !== sim || sim.result || S.cnt) return;
        var v = S.saved && sim.byId[S.saved.to], donor = S.saved && sim.byId[S.saved.from];
        var helped = donor && v && !v.dead && !(G.save.opt && G.save.opt.bark === false), h = helped ? v : heroU(sim);
        if (h && G.view && G.view.bark) G.view.bark(h.id, helped ? DS.airThanks(G.save, v, donor) : TX().blast || '', 2.2); }, 900);
      return true;
    case 'finJoin': u = sim.byId[e.id]; if (u && V) { V.burst(u.x, u.y, ['#fff6d0', '#f6cf57', '#ffffff'], 18, { spd: 40, up: 20, life: 0.8 }); V.rings.push({ x: u.x, y: u.y, t: 0, dur: 0.7, c: '#f6cf57', r: 20 }); } A('promo'); return true;
    case 'finDawn': S.dawnT = V ? V.time : 0; countOff(); if (lastScene()) return true; A('holy'); if (DS.vban) DS.vban('win', TX().dawnBreak || '', TX().dawnSub || '', calm() ? 1400 : 2200); return true;
    case 'finDawnDown': u = V && V.vu[e.id]; if (u && V) V.float(u.x, u.y, TX().dawnDown || '', '#fff3c4', { dy: -22, life: 2.6 }); return true;
  }
  return false;
};
function once(k) { if (!S || S.once[k]) return false; S.once[k] = 1; return true; }
function toast(t, ms) { if (t && U().toast) U().toast(t, ms || 2600); }
// 고비가 바뀐다 (n 엔진의 번호). 기차가 오는 다섯째 고비의 끝은 띠 하나를 먼저 보여 준다
function phase(n, focus) {
  if (!S || S.seen[n]) return; S.seen[n] = 1;
  var k = key(), F = S.prev === 'F' && k === 'G' && S.C.key ? act('F') : null, sim = S.sim;
  if (F && F.last && F.last.length && cineMode() !== 'off' && !(G.quiet && !DS.finStageForce)) {
    if (ST()) ST().train(); var L = F.last.slice(0, 1).map(function (q) { return { w: 'radio', nm: q[0], t: q[2], nar: q[1], face: '' }; });
    band(n, { t: '', sub: '' }, L, calm() || cineMode() === 'short', { pre: 1, end: L[0] && L[0].nar, then: function () { if (live(sim)) { if (F.last[1]) push([[F.last[1][0], F.last[1][2]]], true); scene(k, n, focus); } } }); return;
  }
  scene(k, n, focus);
}
// 고비 하나의 첫머리: 큰 장면(있으면)과 띠(이름 · 한 줄 · 말 둘) + 잠깐 멈춤. 나머지 말은 다시 흐를 때 말풍선으로. 「사건 연출: 끔」이면 멈추지 않고 띠만
var FILMS = { A: ['open', 5.2, 6.3], B: ['gate', 3.1, 3.7], D: ['king', 4.8, 6] };      // [장면, 이름이 뜨는 초, 말이 뜨는 초]
function scene(k, n, focus) {
  if (!S || S.seen[k]) return; S.seen[k] = 1;
  var sim = S.sim, T = TX(), P = act(k), V = G.view, md = cineMode(), cm = calm(), short = md === 'short' || cm, prev = S.prev ? act(S.prev) : null, C = S.C;
  S.prev = k; if (!P.pick && DS.airAct) P = DS.airAct(G.save, sim, n, P); if (DS.founderDeep) P = DS.founderDeep(P, G.save);      // 생방송 장면의 글도 같은 이름으로
  var bu = focus && sim.byId[focus];
  if (bu && DS.showBoss && !bu.dead && bu.side === 'enemy') { DS.showBoss(bu); }
  pips(n);
  var fl = FILMS[k], filmed = fl && ST() && ST().filmOK(fl[0]) && !(k === 'A' && !(S.C.key || md !== 'off'));
  if (!filmed) { try { DS.Audio.bgm(k === 'E' ? 'night' : k === 'F' || k === 'G' ? (DS.Audio.has('lastline') ? 'lastline' : 'boss') : 'boss'); } catch (x) {} }
  if (V && k !== 'D') { if (!cm) { V.shake = Math.max(V.shake || 0, 0.3); if (V.hitStop) V.hitStop(0.1); } V.flashA = Math.max(V.flashA || 0, cm ? 0.04 : 0.09); V.flashC = '#2a1040'; }
  if (!filmed) { A(k === 'G' ? 'swell' : 'phase'); setTimeout(function () { A('dark'); }, 160); }
  if (k === 'B' || k === 'G') chainBreak(sim);
  if (ST() && k === 'E') ST().starsOut(); if (ST() && (k === 'F' || k === 'G')) ST().starOn();
  if (n > 1 && k !== 'D' && V && V.float) sim.units.forEach(function (u) { if (!u.dead && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc') && V.onScreen(u.x, u.y)) V.float(u.x, u.y, T.rest || '', '#9fe8a8', { dy: -14, life: 1.1 }); });
  var lines = (P.l || []).map(function (l) { var s = spk(sim, l[0]); return { w: l[0], nm: l[2] || (l[0] ? s.nm : ''), face: l[0] ? s.face : '', t: fillT(l[1], {}), u: s.u }; });
  var inBand = md === 'off' ? 0 : short ? 1 : 2, now = lines.slice(0, inBand), later = lines.slice(inBand).map(function (l) { return [l.w, l.t, l.nm]; }), end = '';
  if (prev && prev.end && prev.end.length) { var pe = prev.end.slice(); if (!pe[0][0]) end = pe.shift()[1]; later = pe.concat(later); }
  if (md === 'off') { if (DS.vban) DS.vban('wave', fillT(T.eye, { n: n }) + ' · ' + (P.t || ''), P.sub || '', 1600); }
  else band(n, P, now, short, { end: end, film: filmed ? fl : null });
  // 싸우는 동안 흩어서 할 말: 남은 띠의 말 → 안내 → 온 사람과 저마다의 한마디
  var q = S.talk; q.q = []; push(later); if (T.hint && (T.hint[ACT[k]])) q.q.push({ hint: 1, t: T.hint[ACT[k]] });
  asc(k, q.q); var pk = P.pick, id = pk && Object.keys(pk)[0], pv = id && DS.chPick && !(C.gen >= 2) ? DS.chPick(G.save, +id) : ''; if (pv && pk[id][pv]) q.q.push({ w: pk[id][pv][0], t: pk[id][pv][1], slow: 1 });
  var comes = (P.come || []).filter(function (c) { return !(C.rope && isRope(c[3])); }), barks = (P.bark || []).slice(); while (comes.length || barks.length) { var c = comes.shift(), b = barks.shift(); if (c) q.q.push({ w: '', t: c[1], slow: 1 }, { w: c[0], t: c[2] }); if (b) q.q.push({ w: b[0], t: b[1], slow: 1 }); }
  if (DS.updateQuest) try { DS.updateQuest(); } catch (x) {}
}
function isRope(w) { return !!w && (DS.finWho || []).some(function (r) { return r.who === w; }); }
function asc(k, q) {      // 11단이 나가 있을 때만
  var X = TX().asc, n = S.C.asc || 0, L; if (!X || !S.C.key) return; if (k === 'A' && S.C.allAsc && X.allA) L = [X.allA]; else if (n && X[k]) L = X[k]; else if (!n && k === 'G' && X.noAsc) L = X.noAsc;
  if (!L) return; if (typeof L[0] === 'string') L = [L]; L.forEach(function (l) { q.push({ w: l[0], t: l[1], nm: l[2] || '' }); });
}
function push(L, first) { if (!S || !L) return; var o = L.map(function (l) { return { w: l[0], t: l[1], nm: l[2] || '' }; }), q = S.talk; if (first) q.q = o.concat(q.q); else q.q = q.q.concat(o); }
// 한 사람이 말하고 2.6초, 저마다의 한마디는 5.5초쯤 띄운다. 띠 · 장면 · 단추가 떠 있거나 싸움이 멈춰 있으면 기다린다
function talk() {
  var q = S.talk, now = performance.now(), l; if (DS.finBusy() || G.hold > 0 || G.pause || G.quiet && !DS.finStageForce || S.sim.result) { q.next = Math.max(q.next, now + 500); return; }
  if (now < q.next || !q.q.length) return; l = q.q[0]; if (l.slow && now < (q.last || 0) + 5500) return; q.q.shift(); q.last = now; q.next = now + 2600; say(l);
}
function say(l) {
  if (!S || !G.view || !l || !l.t) return; var sim = S.sim, w = l.w, s, V = G.view;
  if (l.hint) { toast(l.t, 3200); return; } if (!w) { toast(l.t, 2600); return; }
  if (w === 'herald' || w === 'king' || w === 'dawn' || w === 'hero' || w === 'asc') { s = w === 'asc' ? { u: ascU(sim) } : spk(sim, w); if (s.u && !s.u.dead && V.bark) V.bark(s.u.id, l.t, 2.6); return; }
  var nm = w === 'radio' ? l.nm : w, st = ST(); if (!st) { toast(nm + '  「' + l.t + '」', 2400); return; } if (nm === '어스름') { st.bubble('gate', l.t, { dark: 1, n: nm }); A('prHorde', false); } else st.bubble(st.whoIdx(nm), l.t, { n: nm });
}
function ascU(sim) { var sv = G.save, r = null; try { sim.cmds().forEach(function (u) { var ch = sv.chars[u.ch], b = ch && (u.ch === sv.hero ? ch.ps : DS.bearer && DS.bearer(sv, ch)); if (!r && b && DS.ascOf && DS.ascOf(b)) r = u; }); } catch (x) {} return r || heroU(sim); }
// 누가 왔다: 무엇이 일어났는지 한 줄, 그 사람의 말, 줄을 받으며 한마디
function come(who) {
  var P = act(key()), c = (P.come || []).filter(function (q) { return q[3] === who; })[0], r = (P.rope || []).filter(function (q) { return q[2] === who; })[0], L = []; if (who === 'bori' && P.before) L = L.concat(P.before); if (c) L.push(['', c[1]], [c[0], c[2]]); if (r) L.push([r[0], r[1]]); if (who === 'bori' && P.free) L.push(['', P.free]); push(L, true); if (ST()) ST().cheer(1.2);
}
function hand(who) { var H = TX().hands || {}; return H[who] || null; }
function ropeSay(e) {
  var t = performance.now(), H = hand(e.who || ((S.C.rope || [])[e.i] || {}).who); if (!ST() || DS.finBusy()) return; if (e.how === 'warn' && H && t > (S.callT || 0)) { S.callT = t + 6000; ST().bubble(e.i, H.call, { n: H.n, dur: 2 }); }
}
function caught(e) {
  var T = TX(), r = (S.C.rope || [])[e.i], H = hand(r && r.who), u = S.sim.byId[e.id], nm = u ? (u.mn || u.name || '') : '', X = T.caught || {}, f = H && H.free; if (u && u.ch != null && G.save.chars[u.ch] && DS.charName) try { nm = DS.charName(G.save.chars[u.ch]) || nm; } catch (x) {}
  if (ST() && H) ST().bubble(e.i, e.free && f ? f[(S.freeN = (S.freeN || 0) + 1) % f.length] : H.catch, { n: H.n, dur: 2.8 }); toast(fillT(e.free ? X.free : X.toast, { a: nm, who: H ? H.n : '' }), 3000); A('ward');
  var n = (S.C.rope || []).filter(function (q) { return q.by !== 'gone' && q.by !== 'hero'; }).length, L = T.left || {}; if (!e.free && !(S.C.adv && S.C.adv.first) && (n === 1 || n === 0)) push([['', n ? L.one : L.none]], true);
}

// ── 단추: 「대열 정비!」 셋과 「지금!」 (엔진이 묻고, 화면이 답한다) ──
DS.finAskUi = function (sim, k) {
  var s = ST(), T = TX(), P; if (!s || !live(sim) || s.mute() || sim.result) return false; P = act(key());
  if (k === 'swap3') { P = P.third || {}; S.seq = 'third'; s.look('E'); setTimeout(function () { if (!live(sim)) return; s.ask(k, { label: P.btn || '', hint: T.swapHint, wait: T.swapWait, hold: true }, function () { third(sim, P); }); }, calm() ? 200 : 700); hold(); return true; }
  var now = k === 'now' ? P.now || {} : null; if (now && now.w) s.bubble(s.whoIdx(now.w), now.t, { n: now.w, dur: 3.6, up: 1 });
  s.ask(k, { label: now ? now.btn : (act('E').third || {}).btn, auto: G.sim.hunt ? 800 : 4000 }, function (by) { S.by = by; DS.finAnswer(k); }); return true;
};
function answered(k, by) {
  var s = ST(), P = act(key()), h = heroU(S.sim); if (!s) return; s.askOff(); if (k === 'swap3') return;
  if (k === 'now') { A('prHorn'); A('prCrowd', 1.2); s.cheer(1.4); if (G.view && !calm()) G.view.shake = Math.max(G.view.shake || 0, 0.3); return; }
  if (h && G.view && G.view.bark) G.view.bark(h.id, (act('E').third || {}).btn || '', 1.8); A('prSwap', 1); s.runIn(); s.cheer(1.8); (P.swap || []).forEach(function (t, i) { setTimeout(function () { if (ST() === s && S) s.bubble('back', t, { many: 1, dur: 1.6 }); }, 160 + i * 240); });
}
// 셋째: 서막에서 아무도 안 나온 그 단추. 잠깐 아무 소리도 없다가, 한 사람씩 대답하고, 다 나온다
function third(sim, P) {
  var s = ST(), cm = calm(), h = heroU(sim), t = 0, W = DS.FINSTAGE || {}; if (!live(sim) || !s) { letGo(); if (S) S.seq = ''; DS.finAnswer('swap3'); return; }
  function at(ms, f) { t += ms; setTimeout(function () { if (live(sim) && S.seq === 'third') f(); }, t); }
  try { DS.Audio.bgm(null); } catch (x) {} if (h && G.view && G.view.bark) G.view.bark(h.id, P.btn || '', 1.6); A('shout');
  at(cm ? 200 : 500, function () { A('prWind'); toast(P.hush, cm ? 900 : 1500); });
  at(cm ? 600 : 1900, function () { s.bubble('back', P.first ? P.first[1] : '', { n: P.first ? P.first[0] : '', dur: 2 }); s.starOn(1); A('prFoot'); });
  (P.more || []).forEach(function (m, i) { at(cm ? 120 : i ? 430 : 1000, function () { s.bubble('back', m, { many: 1, dur: 2 }); s.starOn(i < 2 ? 1 : 3); A('prFoot'); A('prFoot'); A('prCrowd', 0.3 + i * 0.16); s.buzz(12 + i * 6); }); });
  at(cm ? 300 : 800, function () {
    s.starOn(); s.full(); var caps = []; try { caps = DS.storyFit(P.film || [], G.save).map(function (l) { return typeof l === 'string' ? l : l && l.t; }).filter(function (x) { return x && !/\{\w+\}/.test(x); }); } catch (x) { caps = []; } if (DS.founderDeep) caps = DS.founderDeep(caps, G.save);
    function out() { if (!live(sim)) return; S.seq = ''; s.look(''); letGo(); DS.finAnswer('swap3'); s.cheer(3); s.runIn(); A('prSwap', 1.2); try { DS.Audio.bgm(DS.Audio.has('lastline') ? 'lastline' : 'boss'); } catch (x) {} push([['황대웅', P.cle], ['king', P.king], ['hero', P.hero]], true); S.talk.next = 0; }
    if (!s.film('line', { caps: caps.slice(-3) }, out)) out();
  });
}

// ── 마지막: 일곱 글자로 문을 당겨 열고 → 줄 열 가닥이 한꺼번에 팽팽해진다 → 왕이 무릎을 꿇고 하늘 끝이 붉다. 싸움은 이미 이겼다 (맺음은 game.js onWin 이 기다린다) ──
DS.finLast = function (cb) { if (!S || !S.last) return false; if (cb) S.last.cb.push(cb); return true; };
var FACE = { king: 'b6_king_free', pippin: 'b6_pippin_free', shara: 'b6_shara_free', tormak: 'b6_tormak_free', warden: 'b6_warden_free', ilva: 'b6_ilva_free', bori: 'knight_soldier' }, VO = { king: ['#ffd257', 147], pippin: ['#cfd6ff', 330], shara: ['#ffb35a', 165], tormak: ['#ff9a5a', 98], warden: ['#b8c8b0', 82], ilva: ['#d9c8ff', 294], bori: ['#ffcf8a', 262] };
function lastScene() {
  var s = ST(), sim = S.sim, T = TX(), P = act('G'), L = P.seven, host, own = null, cm = calm(); if (!s || s.mute() || !DS.seven || !L || !L.length) return false;
  S.last = { cb: [] }; if (S.band) closeBand(true); s.askOff(); s.starOn(); s.look('Z'); hold(); try { DS.Audio.bgm(null); } catch (x) {}
  var b = document.querySelector('#toast'); if (b) b.classList.remove('on');
  function fin() { if (!S || !S.last) return; var c = S.last.cb; S.last = null; letGo(); if (own) own.remove(); c.forEach(function (f) { try { f(); } catch (x) { if (DS.DEBUG) throw x; } }); }
  function blow() { if (!live(sim)) return; if (own) { own.remove(); own = null; } if (!s.film('last', { at: function (n) { s.caption(n ? T.dawnBreak : T.dawnSub); } }, fin)) { if (DS.vban) DS.vban('win', T.dawnBreak || '', T.dawnSub || '', 1800); A('mon_bell'); setTimeout(function () { if (live(sim)) fin(); }, 2100); } }
  function go() {
    if (!live(sim)) return; var fm = s.filmNow(), line = P.t && P.t.replace(/\s/g, '').length === L.length ? P.t : L.map(function (l) { return l[0]; }).join(''); s.caption('');
    S.sv = DS.seven(host, L.map(function (l) { return l[0]; }), L.map(function (l) { var v = VO[l[2]] || []; return { n: l[1], c: FACE[l[2]] || '', col: v[0], p: v[1] }; }), function () { S.sv = null; if (!live(sim)) return; s.caption(P.sevenAfter); if (own) toast(P.sevenAfter); setTimeout(function () { if (live(sim)) { s.filmEnd(true); blow(); } }, cm ? 1500 : 2300); },
      { line: line, button: (DS.PROLOGUE_TEXT || {}).ring, hint: P.sevenHint, wait: P.sevenWait, calm: cm, hold: 0.9, onHit: function (i, ch, end) { if (fm) { fm.p = (i + 1) / L.length; fm.on = i; fm.jolt = 1; fm.done7 = end; if (fm.cm && s.redraw) s.redraw(); } A('prDoor'); A('prDrum', 2 + i); s.buzz(20 + i * 8); } });
  }
  setTimeout(function () {
    if (!live(sim)) return; if (s.film('pull', { stay: 1 })) host = s.filmNow().el; else { host = own = document.createElement('div'); own.id = 'finown'; document.getElementById('s-game').appendChild(own); toast(P.sevenBefore, 2400); } s.caption(P.sevenBefore); setTimeout(go, cm ? 1400 : 2400);
  }, cm ? 200 : 900); return true;
}
// 띠 하나. o.end 앞 고비가 끝난 한 줄 · o.film 큰 장면 위에 얹는다 [장면, 이름이 뜨는 초, 말이 뜨는 초] · o.then 닫힌 뒤
function band(n, P, lines, short, o) {
  var sg = document.getElementById('s-game'), s = ST(), fl; if (!sg) return; o = o || {}; fl = o.film;
  if (S.band) closeBand(true);
  var T = TX(), N = acts(), el = document.createElement('div'); el.id = 'finband'; el.className = 'finband k' + key() + (calm() ? ' calm' : '') + (short ? ' short' : '') + (fl ? ' onfilm' : '') + (o.pre ? ' pre' : '');
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'assertive'); el.setAttribute('aria-label', fillT(T.eye, { n: n }) + ' ' + (P.t || ''));
  var dur = short ? 1500 : o.pre ? 3200 : 2700 + (o.end ? 500 : 0), t0 = 0, q0 = 0.35, pp = [], i; for (i = 1; i <= N; i++) pp.push('<i class="' + (i < n ? 'done' : i === n ? 'on' : '') + '"></i>');
  el.innerHTML = '<div class="fbbar"><i class="fbl"></i>' + (o.end ? '<p class="fbend">' + esc(o.end) + '</p>' : '') + (o.pre ? '' : '<div class="fbhead"><p class="fbe"><b>' + esc(fillT(T.eye, { n: n })) + '</b><span class="fbpips">' + pp.join('') + '</span></p>' +
    '<h3 class="fbt">' + esc(P.t || '') + '</h3>' + (P.sub ? '<p class="fbs">' + esc(P.sub) + '</p>' : '') + '</div>') +
    (lines.length ? '<div class="fbln">' + lines.map(function (l, i) { return '<p class="fbq' + (l.w ? '' : ' nar') + '" style="--i:' + i + '">' + (l.face ? '<span class="fbf">' + l.face + '</span>' : '') + (l.nm ? '<b>' + esc(l.nm) + '</b>' : '') + '<span>' + esc(l.t) + '</span></p>'; }).join('') + '</div>' : '') +
    '<i class="fbtime"></i></div>';
  sg.appendChild(el);
  try { if (U().hydrate) U().hydrate(el); } catch (x) {}
  G.hold = (G.hold || 0) + 1;
  var born = performance.now(), b = S.band = { n: n, el: el, born: born, then: o.then };
  if (fl && s) {
    var sec = s.film(fl[0], { onNext: function (m) { if (m.t >= fl[1] - 0.1) el.classList.add('all'); } }, function () { if (S && S.band === b) closeBand(); });
    if (sec) { var m = s.filmNow(), sh = m && m.again; t0 = m && m.cm ? 0 : sh ? 0 : fl[1]; q0 = m && m.cm ? 0 : sh ? 0.3 : fl[2]; dur = sec * 1000; el.style.setProperty('--t0', t0 + 's'); el.style.setProperty('--q0', q0 + 's'); b.film = 1; } else el.classList.remove('onfilm');
  }
  el.style.setProperty('--fd', dur + 'ms'); if (!b.film) b.t = setTimeout(function () { closeBand(); }, dur);
  el.addEventListener('click', function (ev) { ev.stopPropagation(); if (!S || S.band !== b) return; if (b.film && ST()) { ST().filmNext(); return; } if (performance.now() - born > 350) closeBand(); });
}
function closeBand(quick) {
  var b = S && S.band; if (!b) return;
  S.band = null; clearTimeout(b.t); G.hold = Math.max(0, (G.hold || 1) - 1); if (b.film && ST()) ST().filmEnd(quick);
  var el = b.el; el.classList.add('out'); setTimeout(function () { if (el.parentNode) el.remove(); }, quick || calm() ? 0 : 220); if (b.then) { var f = b.then; b.then = null; f(); }
}
DS.finBandSkip = function () { closeBand(true); };      // 시험용 (누른 것과 같다)
function chainBreak(sim) {      // 사슬 한 가닥이 끊어진다 (조각이 튄다)
  var V = G.view, h = S && S.C.herald(sim); if (!V || !h) return;
  var A0 = F.anchors[Math.max(0, Math.min(F.anchors.length - 1, h.chain || 0))] || F.anchors[0];
  V.burst((A0[0] + h.x) / 2, (A0[1] + h.y) / 2, ['#7446ad', '#e0c8ff', '#2a1840'], 16, { spd: 46, up: 10, life: 0.7 });
  V.rings.push({ x: h.x, y: h.y, t: 0, dur: 0.5, c: '#e0c8ff', r: 14 });
}
// 막 표시: 고비 점과 이름표 (모양은 finalhud.js) · 막대에 다음 막의 문턱 금
function pips(n) {
  var bx = document.getElementById('boss'); if (!bx) return; var N = acts(), i, L = [], th = F.th, k = key();
  var p = bx.querySelector('.finph'); if (!p) { p = document.createElement('span'); p.className = 'finph'; bx.appendChild(p); } p.setAttribute('aria-label', '고비 ' + N + ' 가운데 ' + n);
  for (i = 1; i <= N; i++) L.push('<i class="' + (i < n ? 'done' : i === n ? 'on' : '') + '"></i>'); p.innerHTML = L.join('') + '<small>' + esc(fillT(TX().eye, { n: n })) + ' / ' + N + '</small>';
  Array.prototype.forEach.call(bx.querySelectorAll('.finmk'), function (m) { m.remove(); });
  var bar = bx.querySelector('.bbar'), mk = th ? (k === 'A' ? [th.A] : k === 'D' ? [th.E, th.F, th.G] : k === 'E' ? [th.F, th.G] : k === 'F' ? [th.G] : []) : n === 1 ? [F.p1.to] : n === 3 ? [F.p4.to, F.p5.to] : n === 4 ? [F.p5.to] : [];
  if (bar) mk.forEach(function (f) { var m = document.createElement('b'); m.className = 'finmk'; m.style.left = (f * 100).toFixed(1) + '%'; bar.appendChild(m); });
}
DS.finQuest = function () { if (!S || !G.sim || S.sim !== G.sim || S.C.ph > acts()) return ''; var n = S.C.ph, P = act(key()); return fillT(TX().quest || '고비 {n}: {t}', { n: n, t: P.t || '' }); };
// 초 세기 (막 ⑤): 화면 위쪽 가운데 큰 수
function count(e) {
  var sg = document.getElementById('s-game'); if (!sg) return;
  var el = document.getElementById('fincount'), T = TX();
  if (!el) { el = document.createElement('div'); el.id = 'fincount'; el.setAttribute('role', 'timer'); el.setAttribute('aria-live', 'off'); sg.appendChild(el); }
  if (e.start) {
    S.herb = S.saved = null; S.timer = el; el._airWard = false;
    el.innerHTML = '<b></b><div><small>' + esc(T.count || '') + '</small><span class="airWard"></span></div>' +
      '<button type="button" hidden><strong></strong>약초 1개</button>';
    el._airSim = el._airKey = el._airLine = null;
  }
  el.querySelector('b').textContent = e.n;
  el.setAttribute('aria-label', fillT(T.countSub || '', { n: e.n }));
  el.style.setProperty('--left', 100 * e.n / F.p5.cd + '%');
  el.className = 'on' + (e.n <= 3 ? ' hot' : '') + (calm() ? ' calm' : '');
  if (!calm()) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
  S.cnt = e.n; A(e.n <= 3 ? 'warn' : 'tick');
}
function countOff() { if (S) S.cnt = null; var el = document.getElementById('fincount'); if (el) el.className = ''; }

// ── 그림 (view.js 가 부른다: 0 땅 · 1 공중 · 2 화면) ──
var VP = DS.View && DS.View.prototype;
// 다섯째 막의 김철수: 쥔 것도 없는데 두 팔이 내려오지 않는다. 벌린 두 팔과, 손끝에서 오르는 빛을 몸 위에 얹는다
function lordArms(g, v, t) {
  if (v.dying >= 0) return;
  var x = v.x * 16 + 8, y = v.y * 16 + 9.6, k, i;
  g.save(); g.globalAlpha = v.alpha == null ? 1 : v.alpha; g.lineCap = 'round';
  for (k = -1; k <= 1; k += 2) {
    var sx = x + k * 1.9, hx = x + k * 5.6, hy = y - 5.2 + Math.sin(t * 2.4 + k) * 0.25;
    [['#1a130f', 2.7], ['#6a7a5a', 1.7]].forEach(function (q) { g.strokeStyle = q[0]; g.lineWidth = q[1]; g.beginPath(); g.moveTo(sx, y); g.lineTo(x + k * 4.3, y - 1.4); g.lineTo(hx, hy); g.stroke(); });
    g.fillStyle = '#1a130f'; g.beginPath(); g.arc(hx, hy, 1.35, 0, 7); g.fill(); g.fillStyle = '#e0ac7c'; g.beginPath(); g.arc(hx, hy, 0.85, 0, 7); g.fill();
    for (i = 0; i < 3; i++) { var f = (t * 0.5 + i / 3) % 1; g.fillStyle = 'rgba(255,240,190,' + (0.75 * (1 - f)).toFixed(2) + ')'; g.fillRect(hx - 0.4 + k * f * 1.2, hy - 2.4 - f * 8, 0.8, 2); }
  }
  g.restore();
}
if (VP) VP.drawFin = function (g, L, dt) {
  var C = this.fin, sim = this.sim, St = this.finS; if (!C || !sim || !St || sim.fin !== C) return;
  var cm = this.calmN, t = this.time, ph = C.ph, h = sim.byId[C.hid], hv = h && this.vu[h.id], k = C.kid && sim.byId[C.kid], i;
  var stg = DS.finStage && DS.finStage.on() ? DS.finStage : null, kk = DS.finKey ? DS.finKey(C) : '', six = !!C.key;
  if (six) ph = { A: 1, B: 2, C: 2.5, D: 3, E: 4, F: 4.5, G: 5, Z: 6 }[kk] || ph;      // 아래 그림의 번호는 옛 다섯 고비의 것이다
  if (L === 0) {
    // 밤: 바닥만 어둡게 (사람은 그 위에 밝게 선다)
    var want = ph >= 4 ? (ph === 5 ? 0.42 : 0.46) : ph >= 2.5 ? 0.14 : 0;
    St.dark = (St.dark || 0) + (want - (St.dark || 0)) * Math.min(1, dt * 1.6);
    if (St.dark > 0.01) { g.fillStyle = 'rgba(8,5,20,' + St.dark.toFixed(3) + ')'; g.fillRect(0, 0, this.mw * 16, this.mh * 16); }
    if (stg) stg.back(g, this, dt);
    // 무릎 꿇은 김철수 밑의 어스름 테
    if (h && hv && h.veil && hv.dying < 0) {
      var px = hv.x * 16 + 8, py = hv.y * 16 + 13, rr = 9 + (cm ? 0 : Math.sin(t * 3) * 1.5);
      g.fillStyle = 'rgba(116,70,173,0.28)'; g.fillRect(Math.round(px - rr), Math.round(py - 2), Math.round(rr * 2), 4);
      g.fillStyle = 'rgba(224,200,255,0.5)'; g.fillRect(Math.round(px - rr), py - 3, 2, 1); g.fillRect(Math.round(px + rr - 2), py - 3, 2, 1);
    }
    // 옮겨 설 자리의 표식
    var P = St.tp; if (P && t - P.t0 < P.dur + 0.3) {
      var f = Math.min(1, (t - P.t0) / P.dur), x0 = P.x * 16, y0 = P.y * 16, w = P.w * 16, hh = P.h * 16, a = 0.25 + 0.35 * f;
      g.fillStyle = 'rgba(60,20,90,' + (a * 0.6).toFixed(3) + ')'; g.fillRect(x0 + 1, y0 + 1, w - 2, hh - 2);
      g.fillStyle = 'rgba(224,200,255,' + a.toFixed(3) + ')';
      var ins = Math.round((1 - f) * 6); g.fillRect(x0 + ins, y0 + ins, w - ins * 2, 1); g.fillRect(x0 + ins, y0 + hh - ins - 1, w - ins * 2, 1); g.fillRect(x0 + ins, y0 + ins, 1, hh - ins * 2); g.fillRect(x0 + w - ins - 1, y0 + ins, 1, hh - ins * 2);
    } else if (P) St.tp = null;
    // 새벽: 김철수 둘레의 빛 웅덩이
    var d = C.did && sim.byId[C.did], dv = d && this.vu[d.id];
    if (d && dv && !d.dead) { var gr = 10 + (cm ? 0 : Math.sin(t * 2) * 1.2), gx = dv.x * 16 + 8, gy = dv.y * 16 + 12; g.fillStyle = 'rgba(255,220,140,0.16)'; g.fillRect(Math.round(gx - gr * 1.6), Math.round(gy - gr * 0.5), Math.round(gr * 3.2), Math.round(gr)); g.fillStyle = 'rgba(255,240,200,0.22)'; g.fillRect(Math.round(gx - gr), Math.round(gy - gr * 0.3), Math.round(gr * 2), Math.round(gr * 0.6)); }
    return;
  }
  if (L === 1) {
    // 문틈: 막 ②부터 문짝 사이가 갈라져 어스름이 새어 나온다 (이긴 뒤에는 붉은빛 · 무대가 있으면 그쪽의 문이 그린다)
    if (ph >= 2 && !stg) {
      var gold = St.dawnT != null, gc = gold ? '255,150,110' : '190,150,255', pa = cm ? 0.7 : 0.55 + 0.35 * Math.sin(t * (gold ? 2 : 4));
      for (i = 0; i < 2; i++) {
        var sx0 = (F.gate.x + i) * 16, sy0 = F.gate.y * 16;
        for (var yy = 0; yy < 16; yy += 2) { var jx = ((yy * 7 + i * 3) % 5) - 2; g.fillStyle = 'rgba(' + gc + ',' + pa.toFixed(2) + ')'; g.fillRect(sx0 + jx - 1, sy0 + yy, 2, 2); }
        g.fillStyle = 'rgba(' + gc + ',' + (pa * 0.22).toFixed(2) + ')'; g.fillRect(sx0 - 6, sy0 + 16, 12, 6); g.fillRect(sx0 - 3, sy0 + 22, 6, 5);
      }
    }
    if (C.did && sim.byId[C.did] && !sim.byId[C.did].dead && this.vu[C.did]) lordArms(g, this.vu[C.did], cm ? 0 : t);
    // 어스름의 사슬: 매인 자리에서 김철수까지 (끊어진 만큼 줄어든다)
    if (h && hv && !h.dead && h.chain > 0 && ph < 5) {
      var n = Math.min(F.anchors.length, h.chain), hx = hv.x * 16 + 8, hy = hv.y * 16 + 6;
      for (i = 0; i < n; i++) {
        var an = F.anchors[i], ax = an[0] * 16 + 8, ay = an[1] * 16 + 10, dx = hx - ax, dy = hy - ay, len = Math.max(1, Math.sqrt(dx * dx + dy * dy)), seg = Math.max(4, Math.floor(len / 4));
        for (var q = 0; q <= seg; q++) {
          var f2 = q / seg, sag = Math.sin(f2 * Math.PI) * Math.min(8, len * 0.12), sx = ax + dx * f2, sy = ay + dy * f2 + sag, lit = cm ? 0 : (Math.sin(t * 6 - q * 0.7 + i) + 1) / 2;
          g.fillStyle = q % 2 ? 'rgba(42,24,64,0.95)' : 'rgba(116,70,173,' + (0.7 + 0.3 * lit).toFixed(2) + ')';
          g.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, q % 2 ? 2 : 3, 2);
        }
      }
    }
    if (stg) stg.front(g, this);
    return;
  }
  // L === 2: 화면 겹. 밤의 가장자리, 이긴 뒤에는 하늘 끝(화면 위쪽)만 붉다. 해는 맺음의 닭 울음에 뜬다
  if (stg) stg.over(g, this);
  var W = this.W, H = this.H, dark = ph >= 4 ? 0.5 : 0;
  St.vig = (St.vig || 0) + (dark - (St.vig || 0)) * Math.min(1, dt * 1.4);
  if (St.vig > 0.01) {
    if (this.lite || cm) { g.fillStyle = 'rgba(10,6,22,' + (St.vig * 0.35).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
    else {      // 한 번 구워 둔 가장자리를 늘여 찍는다 (프레임마다 새로 칠하면 느린 휴대폰에서 무겁다)
      var vc = St.vigC; if (!vc || vc.w0 !== W || vc.h0 !== H) { vc = St.vigC = document.createElement('canvas'); vc.w0 = W; vc.h0 = H; vc.width = Math.ceil(W / 4); vc.height = Math.ceil(H / 4); var vx = vc.getContext('2d'), vg = vx.createRadialGradient(W / 8, H / 8, Math.min(W, H) / 16, W / 8, H / 8, Math.max(W, H) * 0.175); vg.addColorStop(0, 'rgba(10,6,22,0)'); vg.addColorStop(1, 'rgba(10,6,22,1)'); vx.fillStyle = vg; vx.fillRect(0, 0, vc.width, vc.height); }
      var va = g.globalAlpha, vs = g.imageSmoothingEnabled, vq = g.imageSmoothingQuality; g.globalAlpha = St.vig; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'low'; g.drawImage(vc, 0, 0, W, H); g.globalAlpha = va; g.imageSmoothingEnabled = vs; g.imageSmoothingQuality = vq;
    }
  }
  if (St.dawnT != null) {
    var e2 = t - St.dawnT, a2 = Math.max(0, Math.min(1, e2 / (cm ? 0.6 : 1.8))) * (e2 > 5 ? Math.max(0, 1 - (e2 - 5) / 2) : 1);
    if (a2 > 0.01) {
      var hh2 = H * 0.3, lg = g.createLinearGradient(0, 0, 0, hh2); lg.addColorStop(0, 'rgba(226,84,58,' + (a2 * 0.5).toFixed(3) + ')'); lg.addColorStop(0.35, 'rgba(190,60,70,' + (a2 * 0.24).toFixed(3) + ')'); lg.addColorStop(1, 'rgba(120,40,80,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, hh2);
    }
  }
};

// ── 기술 그림 (2.7 기술 연출 틀) ──
var X = DS.skfx;
if (X && X.reg) {
  var PV = { deep: '#2a1840', mid: '#7446ad', pale: '#e0c8ff', ink: '#120a20', white: '#ffffff', gold: '#f6cf57', dawn: '#fff6d0' };
  X.reg('fin_arc', { tier: 3, cast: function (c) {
    c.fx('arc', { x: c.ux, y: c.uy, r: 26, a0: -Math.PI * 0.9, sw: Math.PI * 1.8, w: 3, c: PV.pale, c2: PV.mid, dur: 0.32 });
    c.fx('shock', { x: c.ux, y: c.uy, r0: 4, r: 30, w: 2, c: PV.mid, dur: 0.35, thin: 1 });
    c.burst(c.ux, c.uy, [PV.pale, PV.mid, PV.deep], 12, { spd: 40, life: 0.35 }).shake(0.15).boom('slash');
  } });
  X.reg('fin_hand', { tier: 3,
    mark: function (c, e) { c.each(function (x, y) { c.fx('shadow', { x: x, y: y, r: 7, c: PV.ink, dur: e.dur }); c.fx('sigil', { x: x, y: y, r: 7, sides: 0, c: PV.mid, dur: e.dur, spin: 1 }); }, 6); c.sfx('dark'); },
    beat: function (c) { c.each(function (x, y) { c.fx('spike', { x: x, y: y, h: 18, w: 5, c: [PV.pale, PV.mid, PV.deep], dur: 0.5, up: 0.12 }); c.burst(x, y, [PV.mid, PV.deep, PV.pale], 6, { spd: 26, up: 18, life: 0.4 }); }, 6); c.shake(0.12).boom('quakeHit'); }
  });
  X.reg('fin_judge', { tier: 4, cast: function (c) {
    var rows = {}; (c.tiles || []).forEach(function (t) { var r = rows[t[1]] || (rows[t[1]] = [99, -1]); r[0] = Math.min(r[0], t[0]); r[1] = Math.max(r[1], t[0]); });
    Object.keys(rows).forEach(function (y) { var r = rows[y]; y = +y; c.fx('beam', { x0: r[0] - 0.5, y0: y, x1: r[1] + 0.5, y1: y, w: 7, c: PV.pale, c2: PV.mid, dur: 0.45 }); c.light((r[0] + r[1]) / 2, y, 30, PV.mid, 0.6, 0.4); });
    c.shake(0.3).flash(PV.pale, 0.06).boom('thunderBig');
  } });
  X.reg('fin_breath', { tier: 3, cast: function (c) { c.fx('cone', { x: c.ux, y: c.uy, a: c.ang, spread: 0.9, len: 80, c: PV.mid, c2: PV.pale, dur: 0.5 }); c.each(function (x, y) { c.burst(x, y, [PV.mid, PV.deep], 3, { spd: 18, life: 0.4 }); }, 10); c.shake(0.18).boom('dark'); } });
  X.reg('fin_rain', { tier: 4,
    mark: function (c, e) { var T = e.dur || 1.7; c.pts = []; c.each(function (x, y, i) { c.fx('shadow', { x: x, y: y, r: 8, c: PV.ink, dur: T }); c.fx('drop', { x: x, y: y, h: 90, sx: -20, head: 'meteor', s: 1, c: PV.mid, c2: PV.pale, d: Math.max(0, T - 0.55), dur: 0.55 }); }, 8); c.sfx('fallWhistle'); },
    beat: function (c) { c.each(function (x, y) { c.fx('shock', { x: x, y: y, r0: 2, r: 14, w: 2, c: PV.pale, dur: 0.3, dust: PV.mid }); c.burst(x, y, [PV.pale, PV.mid, PV.deep], 5, { spd: 30, up: 14, life: 0.35 }); }, 8); c.fx('crack', { x: c.cx, y: c.cy, r: 16, n: 5, c: PV.mid, dur: 1.6 }); c.shake(0.28).boom('meteorHit'); }
  });
  X.reg('fin_end', { tier: 5, cast: function (c) {
    c.fx('shock', { x: c.ux, y: c.uy, r0: 6, r: 120, w: 4, c: PV.mid, dur: 0.7, dust: PV.pale });
    c.fx('shock', { x: c.ux, y: c.uy, r0: 4, r: 90, w: 2, c: PV.pale, dur: 0.6, d: 0.12 });
    c.each(function (x, y) { c.burst(x, y, [PV.mid, PV.deep, PV.pale], 4, { spd: 24, up: 16, life: 0.5 }); }, 10);
    c.wash(PV.deep, 0.1, 0.8).shake(0.45).boom('thunderBig');
  } });
  X.reg('fin_ward', { tier: 4, cast: function (c) {
    c.each(function (x, y) { c.fx('dome', { x: x, y: y, r: 10, c: PV.gold, c2: PV.dawn, dur: 0.9 }); }, 8);
    c.fx('column', { x: c.ux, y: c.uy, w: 8, h: 70, c: PV.dawn, dur: 0.8 }); c.light(c.ux, c.uy, 40, PV.gold, 0.7, 0.8).boom('holy');
  } });
  for (var dz = 0; dz < 4; dz++) X.reg('fin_dusk' + dz, { tier: 2,
    zone: function (c, e) { c.fx('stain', { x: c.cx, y: c.cy, r: 18, a: 0.5, c: PV.ink, c2: PV.mid, n: 6, grow: 1, dur: e.dur || 10 }); },
    zoneTick: function (c) { c.each(function (x, y) { c.burst(x, y, [PV.mid, PV.deep], 1, { spd: 8, up: 10, life: 0.6 }); }, 3); }
  });
}

// ── 모양은 finalhud.js 에 ──
function css() { if (DS.finHud) DS.finHud.css(); }
DS.finUiReady = true;
})();
