








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var SK = DS.SKILLS, EN = DS.ENEMIES, BO = DS.BOSSES; if (!SK || !EN || !BO || !DS.Sim) return;


var F = DS.FINAL = {
  on: true,
  gate: { x: 6, y: 1 },               // 문 한가운데 — 사슬이 매인 곳
  anchors: [[4, 1], [8, 1], [6, 1]],  // 사슬 세 가닥이 매인 자리 (그림 · 하나씩 끊어진다)
  kneel: { x: 6, y: 2 },              // 김철수가 무릎 꿇는 칸
  king: { x: 5, y: 3 },               // 왕이 서는 칸 (2×4 의 왼쪽 위)
  lull: 1.6,                          // 막이 바뀔 때 적이 숨을 고르는 엔진 초 (화면은 따로 잠깐 멈춘다)
  rest: 0.22, restMp: 0.1,            // 고비가 바뀔 때 우리 편이 돌리는 숨 (최대 체력 · 마나의 몫). 고치는 이가 없는 부대도 버티게
  gap: 2.2,                           // 막의 공격(줄 · 별비 · 손 · 옮겨 감)끼리 적어도 이만큼 띄운다 (엔진 초)
  genHp: 0.85,                        // 다음 세대의 장(2대째부터): 김철수 · 왕의 체력 배율에 이만큼 더 (대마다 세기가 오르니 싸움 길이는 비슷하게)
  genHurt: 1.18,                      // 다음 세대의 장: 우리가 맞는 아픔에 이만큼 더 (대마다 세지는 적의 힘이 큰 공격의 몫에도 닿게)
  p1: { hp: 2.3, atk: 0.85, to: 0.5, leash: 3, skills: ['fin_arc', 'b_cross', 'b_curse'] },
  p2: { waves: 3, more: 1.25, gap: 11, dur: 46, live: 13, cut: 0.45, hands: 3, hand0: 2.5, hand: 5.5, mobHp: 0.55, mobAtk: 0.45, dL: 2 },
  pc: { n: 2, boss: 'pc_duskL', hp: 5, atk: 2.5, bite: 30, dur: 24, now: 6 },      // C: 큰 어스름 (체력 = 힘 × hp 초어치) · now 초에 「지금!」
  p3: { hp: 3.9, atk: 0.7, mag: 0.95, skills: ['fin_breath', 'fin_sum', 'b_dark', 'e_smash'], judge0: 5, judge: 13, rows: 2 },
  p4: { to: 0.55, judge: 18, tp0: 3, tp: 12, tpWarn: 1.2, rain0: 2, rain: 9, rainN: 7, zone0: 1, zone: 6.5, zoneMax: 3, cover: 0.3 },
  p5: { to: 0.15, cd0: 1.5, cd: 12, again: 16, wardAt: 2.5, ward: 0.035, wardDur: 6, blast: 0.78, deep: 0.16, rain: 6, dawnHp: 1.6, dawnK: 1.0, heal: 0.6 },      // G: 터지면 최대 체력의 blast · 줄 하나마다 ward 의 방패 · 11단이 있으면 왕이 deep 만큼 되찾는다







  pow: { k11: 4, k10: 1.35, p0: 1100, max: 6 },
  scale: { herald: [22, 3], king: [44, 16], hurt: [0.9, 0.17, 3], per: [4, 0.8], mob: [0.5, 0.12], mobHp: 0.5 },
  armor: { full: 0.08, back: 0.018, leak: [0.6, -0.06], cap: 0.2, capBack: 0.05 },      // 한꺼번에 최대 체력의 full 까지 · 1초에 back 씩 되돌고 · 넘친 피해는 leak 만 · 그래도 한순간에 cap 은 못 넘는다 (어떤 부대도 고비를 한 방에 건너뛰지 못한다)
  floor: { fin_judge: 0.42, fin_rain: 0.32, b_cross: 0.3, fin_breath: 0.26, e_smash: 0.26, fin_hand: 0.24, fin_arc: 0.22, b_dark: 0.2, atk: 0.09, mob: 0.03, merc: 0.6 },      // 맞으면 적어도 최대 체력의 이만큼 (× 아픔). 평타와 졸개는 가볍게: 지는 까닭이 늘 눈에 보인 예고이게 · merc: 가문원은 그 몫의 0.6
  rope: { up: 0.025, y: 12, bite: 11, cut: 60, low: 0.4 },      // 줄 든 사람의 체력은 100
  hunt: { n: [3, 0, 4, 4, 4, 4], every: [15, 0, 15, 13, 13, 10], add: [-1, 0.25] },      // 줄 끊는 어스름: 고비마다 몇이 · 몇 초마다 (add: 힘 단계로 더한다)
  cut: { at: 7, every: 17, warn: 3, block: 0.18 },      // D · E 줄 베기: 금빛 칸에 누가 서면 막는다 (막은 이는 block × 아픔)
  dash: { at: 4, every: 11, warn: 2.6, dmg: 0.2, out: 3, heal: 0.03 },      // F 돌진: 빈자리 앞 두 칸 안에 서면 막는다 (둘이 나눠 맞는다)
  th: { A: 0.5, E: 0.55, S: 0.4, F: 0.3, G: 0.15 },      // 고비가 바뀌는 체력 (S = 「사라져라.」)
  sweep: { warn: 2.2, half: 0.5, heal: 0.35 },
  swap: { at: 2, late: 25, heal: 0.18 }, ask: 10,      // 「대열 정비!」: 둘이 넘어졌거나 late 초가 지나면 묻는다 · 답이 없으면 ask 초 뒤 저절로
  thin: { at: [60, 60, 75, 75, 60, 45], per: 0.04, wait: 25, hurt: 0.015 },      // 고비가 at 초를 넘으면 적이 받는 피해가 1초에 per 씩 는다 (느린 부대가 막히지 않게) · 거기서 wait 초가 더 지나면 우리가 맞는 것도 1초에 hurt 씩 는다 (혼자 남아 끝없이 버티지 않게)

  rise: { n: 3, hp: 0.5, inv: 2.5, ease: 0.8 },      // ease: 일으켜 세운 이들이 곁에 붙어, 그 뒤로 맞는 아픔이 이만큼으로 준다 (밀리던 싸움을 뒤집을 틈)
  solo: { hunt: 0, per: 1, big: 1, dash: 0.5, heal: 0.0008, hurt: 1.36, gap: 2, calm: 6, mend: 0.2, mendBack: 0.004, shd: 0.12, pet: 0.3,
    cls: { mar: 0.9, sha: 1.12 } },      // 같은 공격 수치라도 실제로 내고 버티는 힘이 다른 병과: 왕의 체력과 아픔을 이만큼으로 (해병은 제 기술이 끌고 미는 것이라 피해가 다른 병과의 7할 · 사교는 피를 빨아 버틴다)

  help: { max: 3, up: 0.04, hurt: 0.12, rest: 0.4, swap: 0.35 },      // 진 횟수만큼(max 까지) 줄의 힘 · 아픔 · 고비마다의 숨 · 대열 정비의 숨이 이 값으로 다가가고, 뒷줄이 고비마다 한 번 더 나온다
  pay: 12, paySum: [4, 12]      // 경험치의 합을 예전과 같게: 예전 막 ②의 졸개 수 (반 몫씩) · 왕이 부른 그늘은 이만큼까지만 준다 (본편 · 다음 세대 — 오래 끌수록 이득이 되지 않게)
};

var ROPES = DS.FIN_ROPES = [['grok', 4, 0, 0], ['bargan', 5, 1, 5], ['roen', 8, 1, 11], ['king', 3, 2, 8], ['pippin', 9, 2, 3], ['shara', 2, 2, 14], ['tormak', 10, 3, 7], ['warden', 11, 3, 3], ['shewolf', 1, 4, 6], ['bori', 7, 5, 2]];
var KEYS = ['', 'A', 'B', 'C', 'E', 'F', 'G', 'Z'];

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


var NEW_SK = {
  fin_arc:    { name: '사슬 칼', tick: 45, tg: 'self', area: 'r2', side: 'enemy', cast: 1.5, fx: 'slash', ai: 'near', near: 2, cd: 8, eff: [{ t: 'dmg', m: 1.05, type: 'magic' }, { t: 'knock', n: 1 }] },
  fin_hand:   { name: '어스름의 손', tick: 0, tg: 'tile', area: 'single', fx: 'dark', fall: { delay: 1.4, hold: 0 }, eff: [{ t: 'dmg', m: 0.85, type: 'magic' }, { t: 'status', s: 'slow', dur: 3 }] },
  fin_judge:  { name: '멸망의 줄', tick: 0, tg: 'row', fx: 'dark', bult: true, cast: 2.6, eff: [{ t: 'dmg', m: 2.1, type: 'magic' }] },
  fin_breath: { name: '어스름 숨', tick: 50, tg: 'dir', len: 5, cone: true, cast: 1.8, fx: 'dark', cd: 10, minN: 1, eff: [{ t: 'dmg', m: 1.5, type: 'magic' }, { t: 'gauge', v: -25 }] },
  fin_sum:    { name: '이름 없는 그늘 부름', tick: 50, tg: 'self', fx: 'dark', ai: 'summon', cap: 4, cd: 17, eff: [{ t: 'summon', type: 'nameless', n: 2 }] },
  fin_rain:   { name: '검은 별비', tick: 0, tg: 'tile', area: 'single', fx: 'meteor', fall: { delay: 1.7, hold: 0 }, eff: [{ t: 'dmg', m: 1.75, type: 'magic' }] },
  fin_end:    { name: '마지막 어스름', tick: 0, tg: 'self', area: 'all', side: 'enemy', fx: 'dark', bult: true, eff: [] },
  fin_cut:    { name: '줄 베기', tick: 0, tg: 'self', area: 'single', side: 'enemy', fx: 'dark', eff: [] },
  fin_dash:   { name: '빈자리로 돌진', tick: 0, tg: 'self', area: 'single', side: 'enemy', fx: 'dark', bult: true, eff: [] },
  fin_sweep:  { name: '사라져라', tick: 0, tg: 'self', area: 'all', side: 'enemy', fx: 'dark', eff: [] },
  fin_ward:   { name: '새벽 방패', tick: 0, tg: 'self', area: 'all', side: 'ally', fx: 'holy', eff: [] }
};
for (var zi = 0; zi < 4; zi++) NEW_SK['fin_dusk' + zi] = { name: '번지는 어스름', tick: 0, tg: 'tile', fx: 'dark', eff: [], zone: { dur: 14, every: 1, k: 'dark', to: 'foe', dz: 1, eff: [{ t: 'dmg', m: 0.4, type: 'magic' }, { t: 'gauge', v: -6 }] } };
for (var k in NEW_SK) SK[k] = NEW_SK[k];
DS.FIN_SK = Object.keys(NEW_SK);

if (!EN.nameless) EN.nameless = { name: '이름 없는 그늘', kind: 'spirit', mt: 'foot', sprite: EN.shade ? EN.shade.sprite : 'ghost', tags: ['demon'], skills: [],
  base: { hp: 24, atk: 10, def: 3, mag: 0, res: 6 }, grow: { hp: 2.6, atk: 0.8, def: 0.5, mag: 0, res: 0.75 }, spd: 12, mv: 0.85, rng: [1, 1], atk: 'melee', info: '이름이 지워진 자리에 남은 그림자. 약하지만 끈질기다.' };


function finScn(s) { return !!(F.on && s && s.boss === 'herald' && !s.pit && !s.stand); }
DS.finScn = finScn;
var bs0 = DS.buildScenario;
if (bs0) DS.buildScenario = function (s, a, b, c) {
  var r = bs0(s, a, b, c);
  if (!r || !finScn(s)) return r;
  r.map = MAP.slice();
  var pay = { exp: 0, gold: 0, n: 0 };      // 들머리의 초소는 없다 (문 앞에서 바로 시작). 그 몫의 경험치 · 골드는 싸우는 동안의 졸개가 나눠 갖는다
  r.units = r.units.filter(function (u) { if (!/^g\d/.test(String(u.grp))) return true; if (u.grp !== 'g2') { pay.exp += u.exp || 0; pay.gold += u.gold || 0; pay.n++; } return false; });
  r.units.forEach(function (u) {
    if (u.obj && u.type === 'herald') { u.fin = 'herald'; u.finPay = pay; u.finMobs = (s.mobs || []).slice(); if (s.gen >= 2) u.finGen = s.gen; u.phase2 = null; u.x = F.kneel.x; u.y = F.kneel.y; }
  });
  r.posts = [];
  r.start = [[6, 9], [4, 9], [8, 9], [5, 9], [7, 9], [3, 9], [9, 9], [2, 9], [10, 9], [6, 11], [5, 11], [7, 11], [4, 11], [8, 11], [3, 11], [9, 11], [2, 11], [10, 11], [6, 13], [5, 13], [7, 13], [4, 13], [8, 13], [6, 14]];
  r.fin = 1;
  return r;
};


function dist(a, b) { return DS.fpDist ? DS.fpDist(a, b) : Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function lin(a, x) { return a[0] + a[1] * x; }
function Ctl(sim, h) {
  this.ph = 1; this.key = 'A'; this.hid = h.id; this.kid = null; this.did = null; this.pt = sim.t; this.woke = false;
  this.at = {}; this.q = []; this.qT = 0; this.adds = {}; this.made = 0; this.killed = 0; this.plan = 0;
  this.cnt = null; this.tp = null; this.zi = 0; this.last = -99; this.done = false; this.log = [[1, 0]];
  this.n = { hand: 0, judge: 0, rain: 0, zone: 0, tp: 0, blast: 0, ward: 0, cut: 0, cutOk: 0, dash: 0, dashOk: 0, swap: 0, sweep: 0, now: 0, rise: 0, lost: 0, back: 0 };
  this.mobs = (h.finMobs && h.finMobs.length ? h.finMobs : ['demon', 'gargoyle', 'ghost', 'darkMage']).filter(function (m) { return EN[m]; });
  if (!this.mobs.length) this.mobs = ['demon'];
  this.L = h.L; this.gen = h.finGen || 1;
  var ks = null; try { ks = sim.mk(null, { boss: 'duskking', x: 0, y: 0, grp: 'boss', L: h.L }); } catch (x) { ks = null; }
  this.more = !!(ks && ks.finMore);      // 다음 세대의 비틀기 「어스름이 더 쏟아진다」 (legacy.js)
  h.leash = { x: F.gate.x, y: F.gate.y, r: F.p1.leash }; h.phase2 = null; h.chain = 3;
  h.skills = F.p1.skills.filter(function (k) { return SK[k]; });
  h.hp = h.mhp = Math.max(1, Math.round(h.mhp * F.p1.hp * this.gk()));
  h.atk = Math.round(h.atk * F.p1.atk); h.mag = Math.round(h.mag * F.p1.atk);
  this.w = null; this.pow = 0; this.lv = 0; this.asc = 0; this.allAsc = false; this.dk = 1; this.up = F.rope.up; this.arm = {};
  this.adv = { n: 0, first: true, lv: 0, best: 0 };
  this.gap = { x: 6, y: F.rope.y };
  this.rope = ROPES.map(function (q, i) { return { i: i, who: q[0], by: i ? 'hero' : 'hand', hp: 1, x: q[1], y: F.rope.y, held: !i }; });
  this.gold = null; this.swp = null; this.swept = false; this.asking = null; this.askT = 0; this.asked = {}; this.back2 = {}; this.caught = {}; this.catches = {}; this.fell = 0; this.hits = {}; this.armT = -9;
  this.slots = null; this.sums = 0; this.lives = 0; this.solo = false; this.wire(sim);
}
DS.FinalCtl = Ctl;
var CP = Ctl.prototype;
CP.gk = function () { return this.gen >= 2 ? F.genHp : 1; };
CP.herald = function (sim) { return sim.byId[this.hid] || null; };
CP.king = function (sim) { var k = this.kid && sim.byId[this.kid]; return k && !k.dead ? k : null; };
CP.dawn = function (sim) { var d = this.did && sim.byId[this.did]; return d && !d.dead ? d : null; };
CP.boss = function (sim) { return this.kid ? this.king(sim) : this.herald(sim); };
function allies(sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && !u.veil; }); }
function ours(sim) { return sim.units.filter(function (u) { return !u.dead && u.side === 'ally' && (u.role === 'cmd' || u.role === 'merc'); }); }
function marks(sim) { return sim.fin && sim.fin.solo ? allies(sim).filter(function (u) { return u.role !== 'summon' || u.fin === 'dawn'; }) : allies(sim); }      // 예고가 겨누는 이: 혼자 온 이가 부른 것들은 과녁을 대신하지 못한다
function shuffle(sim, a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(sim.rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function walk(sim, x, y) { return sim.pass('foot', x, y); }
function inArena(x, y) { return x >= ARENA.x0 && x <= ARENA.x1 && y >= ARENA.y0 && y <= ARENA.y1; }
function onBody(k, x, y) { return !!k && x >= k.x && x < k.x + (k.fw || 1) && y >= k.y && y < k.y + (k.fh || 1); }


CP.wire = function (sim) {
  var C = this, hurt0 = sim.hurt, kill0 = sim.kill, res0 = sim.resolve, ai0 = sim.aiEnemy, heal0 = sim.heal, sk = '';
  sim.resolve = function (u, id) {
    if (C.solo && u && u.id === C.kid && F.floor[id]) C.last = this.t;      // 혼자 온 이에게는 큰 공격 둘을 잇달아 내리지 않는다 (숨을 맞자마자 멸망의 줄이 오면 비킬 틈도 약초 먹을 틈도 없다)
    var p = sk; sk = id; try { return res0.apply(this, arguments); } finally { sk = p; } };      // 지금 어느 기술의 피해인가
  sim.hurt = function (v, dmg, src, o) {
    if (!C.done && v && !v.dead && !v.veil && dmg > 0) { dmg = C.dmg(this, v, dmg, src, o || {}, sk); if (!(dmg > 0)) return; }
    return hurt0.call(this, v, dmg, src, o);
  };
  sim.kill = function (v, by) {
    if (!v || v.dead) return kill0.call(this, v, by);
    if (v.id === C.kid && C.slots) { v.exp = (v.exp || 0) + C.slots.exp; v.gold = (v.gold || 0) + C.slots.gold; C.slots = null; }      // 못 나눠 준 경험치는 왕이 갖는다 (한 판의 합은 늘 같다)
    if (v.side === 'enemy' && v.summoned && ++C.sums > F.paySum[C.gen >= 2 ? 1 : 0]) { v.exp = 0; v.gold = 0; }
    var mine = v.side === 'ally' && (v.role === 'cmd' || v.role === 'merc'), c = mine && !C.done ? C.catcher(v) : null;
    if (c && v.role === 'cmd' && C.lives > 0) { C.riseUp(this, v, c); return; }
    var n = this.ev.length, safe = this.safe, r;
    if (c) this.safe = 1;      // 받아 낸 이는 정말로 쓰러진 것이 아니다 (숙적이 되지 않는다)
    try { r = kill0.call(this, v, by); } finally { this.safe = safe; }
    if (v.dead && mine) {
      if (v.role === 'cmd') C.fell++;
      if (c) {
        v.caught = 1; C.caught[v.id] = 1; C.catches[v.id] = { who: C.rope[c.i].who, free: c.free ? 1 : 0 };
        var ev = [{ t: 'finCatch', id: v.id, i: c.i, free: c.free ? 1 : 0 }];
        if (!c.free) { var R = C.rope[c.i]; R.by = 'gone'; R.hp = 0; C.n.lost++; ev.push({ t: 'finRope', i: c.i, how: 'gone', who: R.who, dur: 0.6, x: R.x, y: R.y }); }
        this.ev.splice.apply(this.ev, [Math.min(n, this.ev.length), 0].concat(ev));      // 「받았다」는 「쓰러졌다」보다 먼저 알린다
      }
    }
    return r;
  };
  sim.heal = function (v, amt) {      // 혼자 온 이의 상처는 한꺼번에 다 아물지 않는다: 최대 체력의 mend 까지, 1초에 mendBack 씩 다시 찬다 (피를 빨거나 제 몸을 고치는 짝만 끝없이 버티지 않게). 줄 든 이들이 돌려 주는 숨과 약초는 그대로
    if (!C.solo || C.ourHeal || C.done || !v || v.dead || v.role !== 'cmd' || v.side !== 'ally' || !(amt > 0)) return heal0.apply(this, arguments);
    var S = F.solo, m = v._finM || (v._finM = { v: S.mend, t: this.t }), g; m.v = Math.min(S.mend, m.v + (this.t - m.t) * S.mendBack); m.t = this.t;
    arguments[1] = Math.min(amt, m.v * v.mhp); if (!(arguments[1] >= 1)) return 0;
    g = heal0.apply(this, arguments); m.v -= (g || 0) / v.mhp; return g;
  };
  ['useItem', 'useSelfItem'].forEach(function (k) { var f0 = sim[k]; if (f0) sim[k] = function () { var p = C.ourHeal; C.ourHeal = 1; try { return f0.apply(this, arguments); } finally { C.ourHeal = p; } }; });
  sim.aiEnemy = function (u) { if (u.cut && !u.dead && C.bite(this, u)) return; return ai0.call(this, u); };
};

CP.catcher = function (v) {
  var hs = this.rope.filter(function (r) { return r.by === 'hand'; }), first = this.adv.first;
  if (v.role === 'merc') return hs.length || first ? { i: 0, free: 1 } : null;
  var a = hs.filter(function (r) { return r.i; }).sort(function (p, q) { return Math.abs(p.x - v.x) - Math.abs(q.x - v.x) || p.i - q.i; });
  if (a.length) return { i: a[0].i };
  return first ? { i: 0, free: 1 } : hs.length ? { i: 0 } : null;
};

CP.riseUp = function (sim, v, c) {
  var R = this.rope[c.i], b; this.lives--; this.dk *= F.rise.ease; this.fell++; this.n.rise++;
  if (!c.free) { R.by = 'gone'; R.hp = 0; this.n.lost++; }
  v.hp = Math.max(1, Math.round(v.mhp * F.rise.hp)); for (b in v.st) v.st[b].t = 0; for (b in v.buffs) if (v.buffs[b].p < 0) v.buffs[b].t = 0;      // 지우지 않고 다 된 것으로 (독이 돌고 있는 셈 한가운데일 수 있다)

  v._invT = Math.max(v._invT || 0, sim.t + F.rise.inv); v.casting = null; v.busy = 0.8; v.order = null; v.gauge = 100; sim.tele = sim.tele.filter(function (T) { if (T.u !== v) return true; sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); return false; }); sim.reDanger();
  sim.emit({ t: 'finRise', id: v.id, i: c.i, free: c.free ? 1 : 0, left: this.lives, hp: v.hp });
  if (!c.free) this.ropeEv(sim, R, 'gone', 0.6);
};
CP.hands = function () { var n = 0; this.rope.forEach(function (r) { if (r.by === 'hand') n++; }); return n; };
CP.outs = function () { return this.rope.filter(function (r) { return r.by === 'out'; }); };
CP.step = function () { return Math.max(0, Math.min(5, this.ph - 1)); };      // 고비마다의 표에서 몇째 칸 (A · B · D · E · F · G)
CP.late = function (sim) { return Math.max(0, sim.t - this.pt - F.thin.at[this.step()]) * F.thin.per; };
CP.wardP = function () { return F.p5.ward * this.hands(); };

CP.weigh = function (sim) {
  var P = F.pow, S = F.scale, p = 0, n = 0, a = 0, h = this.herald(sim), c1 = '', kc;
  sim.cmds().forEach(function (u) { var t11 = (u.tier || 1) >= 11; p += Math.max(u.atk || 0, u.mag || 0) * (t11 ? P.k11 : P.k10); n++; c1 = u.cls; if (t11) a++; });
  this.w = 1; this.solo = n === 1; kc = this.solo ? F.solo.cls[c1] || 1 : 1; p *= kc; this.lives = Math.max(0, F.rise.n - n); this.pow = p; this.asc = a; this.allAsc = n > 0 && a === n;
  this.lv = Math.max(0, Math.min(P.max, Math.log(Math.max(1, p) / P.p0) / Math.LN2));
  var q = this.adv.lv / F.help.max; this.up = F.rope.up + (F.help.up - F.rope.up) * q; this.restK = F.rest + (F.help.rest - F.rest) * q; this.swapK = F.swap.heal + (F.help.swap - F.swap.heal) * q;
  this.dk = S.hurt[0] + (S.hurt[1] + (F.help.hurt - S.hurt[1]) * q) * Math.min(S.hurt[2], Math.max(0, Math.min(P.max, Math.log(Math.max(1, p * 3 / Math.max(1, n)) / P.p0) / Math.LN2))); if (this.gen >= 2) this.dk *= F.genHurt; if (this.solo) this.dk *= F.solo.hurt * kc;
  if (h) this.heavy(h, p * lin(S.herald, this.lv) * this.gk());
  var ad = Math.round(F.pay * (this.more ? F.p2.more : 1)), e = null, pay = (h && h.finPay) || { exp: 0, gold: 0, n: 0 };      // 경험치 · 골드의 합은 예전과 같게 (들머리 초소 + 반 몫짜리 졸개 열둘)
  try { e = sim.mk(this.mobs[0], { x: 0, y: 0, grp: 'fin', L: Math.max(1, this.L - F.p2.dL) }); } catch (x) { e = null; }
  this.slots = { exp: pay.exp + (e ? Math.round((e.exp || 0) * 0.5) * ad : 0), gold: pay.gold + (e ? Math.round((e.gold || 0) * 0.5) * ad : 0), n: pay.n + ad };
};
CP.heavy = function (u, hp) { var m = Math.max(u.mhp, Math.round(hp)); u.hpK = (u.hpK || 1) * m / u.mhp; u.hp = u.mhp = m; };      // 체력을 늘린다 (「최대 체력의 몇 %」로 듣는 것은 늘리기 전으로 — hpK). 지금보다 줄지는 않는다
CP.payTo = function (u) { var S = this.slots; u.exp = 0; u.gold = 0; if (!S || !(S.n > 0)) return; u.exp = Math.floor(S.exp / S.n); u.gold = Math.floor(S.gold / S.n); S.exp -= u.exp; S.gold -= u.gold; S.n--; };

CP.dmg = function (sim, v, dmg, src, o, sk) {
  if (o.fin || !this.w) return dmg;
  if (v.side === 'ally') {
    var cm = v.role === 'cmd';
    if (this.solo && v.role === 'summon' && v.fin !== 'dawn' && src && src.side === 'enemy') return Math.max(dmg, Math.round(v.mhp * F.solo.pet));      // 부른 것들이 벽이 되어 혼자 온 이를 통째로 가리지 않게
    if (!cm && v.role !== 'merc') return dmg;
    if (src && src.side === 'enemy' && !o.refl) {
      var boss = src.id === this.hid || src.id === this.kid, f = sk ? F.floor[sk] : boss ? F.floor.atk : null, k = this.dk;
      if (!sk && !boss) { f = F.floor.mob * (src.big1 ? F.pc.atk : 1); k = lin(F.scale.mob, this.lv); }
      k *= 1 + Math.max(0, sim.t - this.pt - F.thin.at[this.step()] - F.thin.wait) * F.thin.hurt;
      if (f) dmg = Math.max(dmg, Math.round(v.mhp * f * k * (cm ? 1 : F.floor.merc) * (0.92 + sim.rand() * 0.16)));
      if (cm) this.note(sk || (boss ? 'atk' : 'mob'), dmg / v.mhp);
    }
    return dmg;
  }
  if (v.id !== this.kid && v.id !== this.hid) return src && src.side === 'ally' ? Math.max(1, Math.round(dmg * (1 + this.up * this.hands()) * (1 + this.late(sim)))) : dmg;
  if (this.swp || this.asking === 'swap3') return 0;      // 「사라져라.」부터 셋째 「대열 정비!」까지는 서로 치지 않는다
  if (src && src.side === 'ally') dmg *= 1 + this.up * this.hands();
  var A = F.armor, late = this.late(sim), b = this.arm[v.id] || (this.arm[v.id] = { v: A.full, c: A.cap, t: sim.t }); dmg *= 1 + late;
  b.v = Math.min(A.full, b.v + (sim.t - b.t) * A.back * (1 + late)); b.c = Math.min(A.cap, b.c + (sim.t - b.t) * A.capBack * (1 + late)); b.t = sim.t;
  var s = dmg / v.mhp, thru = Math.min(s, b.v); b.v -= thru;
  if (s - thru > 0.02 && sim.t - this.armT >= 2) { this.armT = sim.t; sim.emit({ t: 'finArmor', id: v.id }); }
  var got = Math.min(b.c, thru + (s - thru) * Math.max(0.1, lin(A.leak, this.lv))); b.c -= got;
  return Math.max(1, Math.round(got * v.mhp));
};
CP.note = function (sk, share) { var H = this.hits[sk] || (this.hits[sk] = [0, 0]); H[0]++; H[1] += Math.min(1, share); };

CP.ropeEv = function (sim, r, how, dur) { sim.emit({ t: 'finRope', i: r.i, how: how, who: r.who, dur: dur || 0, x: r.x, y: r.y }); };
CP.breath = function (sim, u, k) { this.ourHeal = 1; try { sim.heal(u, u.mhp * k, true); } finally { this.ourHeal = 0; } };      // 뒤에 선 이들이 돌려 주는 숨
CP.come = function (sim, r) { if (r.by !== 'hero') return; r.by = 'hand'; r.hp = 1; r.held = true; sim.emit({ t: 'finCome', who: r.who, i: r.i }); this.ropeEv(sim, r, 'take', 0.6); };
CP.ropeHit = function (sim, r, d) {
  if (r.by !== 'hand') return; var low = r.hp <= F.rope.low; r.hp = Math.max(0, r.hp - d / 100);
  if (!r.i && this.adv.first) r.hp = Math.max(0.05, r.hp);      // 첫 도전의 만석은 넘어지지 않는다 (「사라져라.」만 빼고)
  if (r.hp <= 1e-6) { r.hp = 0; r.by = 'out'; this.n.lost++; this.ropeEv(sim, r, 'cut', 0.6); }
  else if (!low && r.hp <= F.rope.low) this.ropeEv(sim, r, 'warn', 0);
};
CP.ropeBack = function (sim) { var C = this; C.outs().forEach(function (r) { r.by = 'hand'; r.hp = 1; C.n.back++; C.ropeEv(sim, r, 'back', 0.6); }); C.rope.forEach(function (r) { if (r.by === 'hand') r.hp = 1; }); };

CP.bite = function (sim, u) {
  if (!u.aggro || u.casting) return false;
  if (u.hate && u.hateT > sim.t) return false;
  if (sim.cmds().some(function (c) { return dist(c, u) <= 1; })) return false;
  var best = null, bd = 1e9; this.rope.forEach(function (r) { if (r.by !== 'hand') return; var d = Math.abs(r.x - u.x) + Math.abs(r.y - u.y); if (d < bd) { bd = d; best = r; } });
  if (!best) return false;
  if (sim.dodge(u)) return true;
  var C = this;
  sim.engage(u, best, 1, 1, function () {
    var c = sim.atkCost(u); if (u.gauge < c) { sim.wait(u, 0.2); return true; }
    u.gauge -= c; u.busy = 0.5; if (best.x !== u.x) u.face = best.x > u.x ? 1 : -1;
    sim.emit({ t: 'atk', id: u.id, kind: u.atkKind, tx: best.x, ty: best.y });
    C.ropeHit(sim, best, u.big1 ? F.pc.bite : F.rope.bite * C.dk); return true;
  });
  return true;
};

CP.ask = function (sim, k) {
  if (this.asking || this.asked[k] || this.done) return false;
  this.asked[k] = 1; this.asking = k; this.askT = sim.t;
  sim.emit({ t: 'finAsk', k: k, who: k === 'now' ? 'fly' : 'hero' });
  var ui = false; try { ui = !!(typeof DS.finAskUi === 'function' && DS.finAskUi(sim, k)); } catch (x) { ui = false; }
  if (!ui) this.answer(sim, k, 'auto');
  return true;
};
CP.answer = function (sim, k, by) {
  var C = this;
  if (!k || this.asking !== k || this.done || sim.result) return false;
  this.asking = null; sim.emit({ t: 'finAnswer', k: k, by: by || 'hand' });
  if (k === 'now') {
    this.n.now++; var T = sim.tri; if (T && !T.run && T.g < 100) { T.g = 100; if (!T.rdy) { T.rdy = true; sim.emit({ t: 'trioReady', key: T.key }); } }
    ours(sim).forEach(function (u) { if (u.ult) u.uc = 100; u.gauge = 100; });
    return true;
  }
  this.n.swap++; this.ropeBack(sim);
  var h = k === 'swap3' ? Math.max(F.sweep.heal, this.swapK) : this.swapK; ours(sim).forEach(function (u) { C.breath(sim, u, h); });
  if (k === 'swap3') { this.lull(sim); this.last = sim.t; }
  return true;
};
DS.finAnswer = function (k) { var g = DS.G, sim = g && g.sim, C = sim && sim.fin; return !!(C && C.answer(sim, k, 'hand')); };

CP.tele = function (sim, u, sk, tiles, dur) {
  if (!u || u.dead || !tiles.length) return null;
  var cx = 0, cy = 0; tiles.forEach(function (t) { cx += t[0]; cy += t[1]; }); cx = Math.round(cx / tiles.length); cy = Math.round(cy / tiles.length);
  var T = { id: sim.nid++, u: u, sk: sk, tiles: tiles, t: dur, dur: dur, c: [cx, cy] };
  sim.tele.push(T); u.casting = T; u.busy = dur + 0.35;
  sim.say(u, SK[sk].name);
  if (SK[sk].bult && !this['bu_' + sk + this.ph]) { this['bu_' + sk + this.ph] = 1; sim.emit({ t: 'bossUlt', id: u.id, sk: sk }); }      // 고비마다 처음 한 번은 보스 컷인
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

CP.hold = function (sim, k, sk, dur) {
  var tid = sim.nid++; k.casting = { id: tid, fin: 1, u: k, sk: sk, tiles: [], t: dur, dur: dur }; k.busy = dur + 0.3; k.order = null;
  sim.say(k, SK[sk].name);
  if (SK[sk].bult && !this['bu_' + sk]) { this['bu_' + sk] = 1; sim.emit({ t: 'bossUlt', id: k.id, sk: sk }); }
  sim.emit({ t: 'cast', id: k.id, sk: sk, tid: tid, tiles: [], dur: dur, side: 'enemy' }); this.last = sim.t;
  return tid;
};
CP.unhold = function (sim, k, tid) { if (k && k.casting && k.casting.id === tid) k.casting = null; sim.emit({ t: 'castEnd', tid: tid }); };
CP.cancel = function (sim, u) {      // 걸어 둔 예고를 거둔다 (고비가 바뀔 때)
  if (!u) return;
  sim.tele = sim.tele.filter(function (T) { if (T.u === u) { sim.emit({ t: 'castEnd', tid: T.id, cancel: true }); return false; } return true; });
  if (this.gold && u.id === this.kid) this.goldEnd(sim, null);
  if (u.casting && u.casting.fin) sim.emit({ t: 'castEnd', tid: u.casting.id, cancel: true });
  u.casting = null; sim.reDanger();
};
CP.lull = function (sim) { sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy') u.busy = Math.max(u.busy || 0, F.lull); }); };      // 짧은 틈: 적이 숨을 고른다
CP.clearZones = function (sim) { sim.zn = sim.zn.filter(function (Z) { if (/^fin_dusk/.test(Z.sk)) { sim.emit({ t: 'zoneEnd', zid: Z.id }); return false; } return true; }); sim.reDanger(); };

CP.go = function (sim, n) {
  if (this.done || n <= this.ph || sim.result) return;
  var t = sim.t, h = this.herald(sim), k = this.king(sim), C = this, i;
  if (this.asking) this.answer(sim, this.asking, 'auto');
  this.rope.forEach(function (r) { if (ROPES[r.i][2] < n) C.come(sim, r); });      // 이 고비 앞에 올 사람은 다 와 있다
  this.ph = n; this.key = KEYS[n]; this.pt = t; this.log.push([n, Math.round(t - (this.log[0][1] || 0))]); this.last = t; this.tp = null;
  this.cancel(sim, h); this.cancel(sim, k); this.lull(sim);
  ours(sim).forEach(function (u) { C.breath(sim, u, C.restK || F.rest); if (u.mmp) u.mp = Math.min(u.mmp, u.mp + u.mmp * F.restMp); });      // 우리 편도 한숨 돌린다
  this.at.hunt = t + 6;
  var focus = h ? h.id : null;
  if (n === 2 && h) {      // 사슬 하나가 끊어지고 김철수가 문 앞에 무릎 꿇는다
    h.veil = true; h.obj = false; h.chain = 2; h.leash = null; h.order = null;
    if (!(h.x === F.kneel.x && h.y === F.kneel.y)) {
      var p = sim.fits(h, F.kneel.x, F.kneel.y) ? { x: F.kneel.x, y: F.kneel.y } : sim.freeNear(F.kneel.x, F.kneel.y, 'foot', 3);
      if (p) { sim.moveTo(h, p.x, p.y); sim.emit({ t: 'blink', id: h.id, x: h.x, y: h.y }); }
    }
    var per = Math.round(lin(F.scale.per, this.lv) * (this.solo ? F.solo.per : 1) * (this.more ? F.p2.more : 1)), N = per * F.p2.waves;
    for (i = 0; i < N; i++) this.q.push({ type: this.mobs[Math.floor(sim.rand() * this.mobs.length)], at: t + F.lull + Math.floor(i / per) * F.p2.gap, w: Math.floor(i / per) + 1 });
    this.plan = N; this.at.hand = t + F.lull + F.p2.hand0;
  } else if (n === 3) {      // 열 깃발: 큰 어스름 둘이 줄을 밟고 들어온다. 다 막으면(또는 dur 초) 왕이 나온다
    if (h) h.chain = 1;
    this.big = []; this.at.now = t + F.lull + F.pc.now;
    for (i = 0; i < (this.solo ? F.solo.big : F.pc.n); i++) {
      var B = sim.mk(BO[F.pc.boss] ? null : this.mobs[0], { boss: BO[F.pc.boss] ? F.pc.boss : null, x: i ? 9 : 2, y: 3, grp: 'fin8', L: Math.max(1, this.L - F.p2.dL) });
      B.role = 'mob'; B.name = '큰 어스름'; B.title = ''; B.skills = ['e_smash'].filter(function (x) { return SK[x]; }); delete B.enr; delete B.aura; B.phase2 = null; B.finAdd = 8; B.big1 = 1; B.cut = 1;
      this.payTo(B); this.heavy(B, this.pow * F.pc.hp);
      var nb = sim.add(B); if (nb) { nb.aggro = true; nb.busy = F.lull; nb.gauge = 30; this.big.push(nb.id); }
    }
    if (this.big.length) focus = this.big[0];
  } else if (n === 4 && k) {      // 밤이 내린다
    focus = k.id;
    this.at.judge = t + F.lull + F.p4.judge * 0.6; this.at.tp = t + F.lull + F.p4.tp0; this.at.rain = t + F.lull + F.p4.rain0; this.at.zone = t + F.lull + F.p4.zone0; this.at.gold = t + F.cut.at;
  } else if (n === 5 && k) {      // 빈자리 하나: 왕이 빈자리로 뛴다
    focus = k.id; this.clearZones(sim);
    this.at.gold = t + F.lull + F.dash.at; this.at.judge = t + F.lull + F.p4.judge * 0.5;
  } else if (n === 6 && k) {      // 다음은 내가 선다: 김철수가 일어서고 왕은 마지막 어스름을 센다
    focus = k.id; this.clearZones(sim);
    if (h) this.turn(sim, h);
    this.at.cnt = t + F.lull + F.p5.cd0; this.at.rain = t + F.lull + 4;
    if (this.asc) k.hp = Math.min(k.mhp, Math.round(k.mhp * (F.th.G + F.p5.deep)));      // 11단이 나와 있으면 왕이 남은 밤을 다 꺼낸다
  }
  sim.emit({ t: 'finPhase', n: n, key: this.key, id: focus, k: this.kid, h: this.hid, d: this.did });
  if (n === 6 && k && this.asc) sim.emit({ t: 'finDeep', id: k.id });
};

CP.kingOut = function (sim) {
  var t = sim.t, C = this; if (this.kid || this.ph !== 3) return;
  if (this.asking) this.answer(sim, this.asking, 'auto');
  this.rope.forEach(function (r) { if (ROPES[r.i][2] <= 3) C.come(sim, r); });
  sim.units.slice().forEach(function (u) { if (u.big1 && !u.dead) sim.flee(u); });      // 남은 큰 어스름은 왕 앞에서 물러난다
  this.lull(sim);
  var s = sim.mk(null, { boss: 'duskking', x: F.king.x, y: F.king.y, grp: 'boss', L: this.L });
  var extra = (s.skills || []).filter(function (x) { return BO.duskking.skills.indexOf(x) < 0 && F.p3.skills.indexOf(x) < 0; });      // 다음 세대의 비틀기로 더한 것 (그림자 부름 · 저주)
  s.skills = F.p3.skills.filter(function (x) { return SK[x]; }).concat(extra);
  s.obj = true; s.fin = 'king'; s.phase2 = null; delete s.enr;
  s.hp = s.mhp = Math.max(1, Math.round(s.mhp * F.p3.hp * this.gk()));
  s.atk = Math.round(s.atk * F.p3.atk); s.mag = Math.round(s.mag * F.p3.mag);      // 평타(물리)는 무디게, 예고하는 마법은 그대로 — 큰 피해는 보이는 공격에서 오게
  this.heavy(s, this.pow * lin(F.scale.king, this.lv) * this.gk());
  var nu = sim.add(s);
  if (!nu) { this.done = true; sim.win(); return; }      // 설 자리가 없다 (일어나지 않는다 — 그래도 판이 멈추지 않게)
  nu.aggro = true; nu.gauge = 30; nu.busy = F.lull; this.kid = nu.id;
  this.key = 'D'; this.pt = t; this.last = t; this.log.push([3.5, Math.round(t - (this.log[0][1] || 0))]);
  this.at.judge = t + F.lull + F.p3.judge0; this.at.gold = t + F.cut.at; this.at.hunt = t + 6;
  sim.emit({ t: 'finKing', id: nu.id });
};

CP.turn = function (sim, h) {
  if (h.exp || h.gold) { var re = { t: 'reward', exp: h.exp || 0, gold: h.gold || 0, L: h.L, x: h.x, y: h.y, boss: true, type: h.type }; if (sim.mode === 'scn') re.mode = 'scn'; sim.emit(re); }      // 김철수를 풀어 준 몫 (예전에 쓰러뜨리던 몫과 같다)
  var cm = sim.cmds(), hero = (sim.heroId && sim.byId[sim.heroId] && !sim.byId[sim.heroId].dead) ? sim.byId[sim.heroId] : cm[0], base = hero || h, P = F.p5;
  h.side = 'ally'; h.role = 'summon'; h.type = 'dawn'; h.name = this.gen >= 2 ? '김철수의 메아리' : '김철수'; h.title = ''; h.sprite = 'warlord_bare'; h.pal = null; h.big = false; h.boss = false;
  h.owner = base.id; h.veil = false; h.obj = false; h.leash = null; h.fin = 'dawn'; h.chain = 0; h.exp = 0; h.gold = 0; h.hpK = 1;
  h.mhp = h.hp = Math.max(1, Math.round((base.mhp || 100) * P.dawnHp)); h.atk = Math.round((base.atk || 10) * P.dawnK); h.mag = Math.round(Math.max(base.mag || 0, base.atk || 0) * P.dawnK);
  h.def = base.def || 0; h.res = base.res || 0; h.spd = 11; h.mv = 1; h.mt = 'foot'; h.rng = [1, 3]; h.atkKind = 'bolt'; h.dtype = 'magic'; h.kind = 'mage'; h.tags = [];
  h.heal = P.heal; h.skills = []; h.buffs = {}; h.st = {}; h.cd = {}; h.gauge = 60; h.busy = F.lull; h.aggro = false; h.order = null; h.casting = null; h.auto = true; h.mn = h.name;
  this.did = h.id; sim._ver++; sim.reDanger();
  sim.emit({ t: 'spawn', id: h.id }); sim.emit({ t: 'finJoin', id: h.id });
};
CP.hurt = function (sim, v) {      // 문턱: 그 아래로는 다음 고비가 와야 내려간다
  if (this.done) return;
  var T = F.th;
  function gate(f) { if (v.hp > v.mhp * f) return false; v.hp = Math.max(1, Math.ceil(v.mhp * f)); return true; }
  if (v.id === this.hid && this.ph === 1) { if (gate(T.A)) this.go(sim, 2); return; }
  if (v.id !== this.kid) return;
  if (this.ph === 3) { if (gate(T.E)) this.go(sim, 4); }
  else if (this.ph === 4) { if (!this.swept) { if (gate(T.S)) this.startSweep(sim, v); } else if (gate(T.F)) this.go(sim, 5); }
  else if (this.ph === 5) { if (gate(T.G)) this.go(sim, 6); }
};

CP.startSweep = function (sim, k) {
  if (this.swp || this.swept) return;
  this.cancel(sim, k); this.tp = null; this.swp = { at: sim.t + F.sweep.warn, tid: this.hold(sim, k, 'fin_sweep', F.sweep.warn) };
  sim.emit({ t: 'finSweep', id: k.id, dur: F.sweep.warn });
};
CP.sweepTick = function (sim, k, dt) {
  var C = this; sim.units.forEach(function (u) { if (!u.dead && u.side === 'enemy') u.busy = Math.max(u.busy || 0, 0.4); });
  this.pt += dt;      // 이 대목은 고비의 시간에 넣지 않는다
  if (!this.swp || sim.t < this.swp.at) return;
  this.unhold(sim, k, this.swp.tid); this.swp = null; this.swept = true; this.n.sweep++;
  this.clearZones(sim);
  this.rope.forEach(function (r) { if (r.by === 'hand') { r.by = 'out'; r.hp = 0; C.ropeEv(sim, r, 'cut', 0.6); } });
  ours(sim).forEach(function (u) { var to = Math.round(u.mhp * F.sweep.half); if (u.hp > to) { sim.emit({ t: 'hit', id: u.id, v: u.hp - to, crit: false, type: 'magic', by: k.id }); u.hp = to; } });
  sim.emit({ t: 'finSwept', id: k.id }); this.last = sim.t;
  this.ask(sim, 'swap3');
};
CP.died = function (sim, v) {
  if (v.finAdd) this.killed++;
  if (v.id === this.kid && !this.done) {      // 왕이 쓰러졌다: 동이 튼다 (승리는 엔진의 목표 보스 처리가 그대로)
    if (this.cnt) { sim.emit({ t: 'castEnd', tid: this.cnt.tid, cancel: true }); this.cnt = null; }
    this.done = true; this.ph = 7; this.key = 'Z'; this.asking = null; this.log.push([7, Math.round(sim.t - (this.log[0][1] || 0))]);
    sim.emit({ t: 'finDawn', id: v.id, d: this.did });
  }
  if (v.id === this.did) sim.emit({ t: 'finDawnDown', id: v.id });
};
CP.liveAdds = function (sim) { var n = 0; for (var id in this.adds) { var u = sim.byId[id]; if (u && !u.dead) n++; } return n; };
CP.spawn = function (sim, it) {      // it: { type, w 물결 (9 = 줄 끊는 어스름), cut 줄을 노린다 }
  var sp = SIDE[(this.made + (it.w - 1)) % SIDE.length], p = sim.freeNear(sp[0], sp[1], 'foot', 3); if (!p) return null;
  var u = sim.mk(it.type, { x: p.x, y: p.y, grp: 'fin' + it.w, L: Math.max(1, this.L - F.p2.dL), hm: F.p2.mobHp, am: F.p2.mobAtk });
  u.finAdd = it.w; this.payTo(u); this.heavy(u, this.pow * F.scale.mobHp); if (it.cut) u.cut = 1;
  var nu = sim.add(u); if (!nu) return null;
  nu.aggro = true; nu.busy = 0.3 + sim.rand() * 0.4; nu.gauge = 40; this.adds[nu.id] = 1; this.made++;
  sim.emit({ t: 'finAdd', id: nu.id, w: it.w, cut: it.cut ? 1 : 0 });
  return nu;
};

CP.rainTiles = function (sim, k) {
  var al = shuffle(sim, marks(sim).slice()), out = [], seen = {}, N = F.p4.rainN;
  function add(x, y) { var key = x + ',' + y; if (seen[key] || !inArena(x, y) || !walk(sim, x, y) || onBody(k, x, y) || out.length >= N) return; seen[key] = 1; out.push([x, y]); }
  al.forEach(function (u) { if (inArena(u.x, u.y)) add(u.x, u.y); });
  for (var g = 0; g < 40 && out.length < N; g++) { var b = al.length ? al[g % al.length] : { x: 6, y: 6 }; add(b.x + Math.floor(sim.rand() * 5) - 2, b.y + Math.floor(sim.rand() * 5) - 2); }
  return out;
};
CP.zoneTiles = function (sim, k) {
  var al = marks(sim).filter(function (u) { return inArena(u.x, u.y); }); if (!al.length) al = marks(sim);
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
  marks(sim).forEach(function (u) { if (u.y >= ARENA.y0 && u.y <= 15) cnt[u.y] = (cnt[u.y] || 0) + 1; });
  Object.keys(cnt).map(Number).sort(function (a, b) { return cnt[b] - cnt[a] || a - b; }).forEach(function (y) { if (rows.length < F.p3.rows && rows.every(function (r) { return Math.abs(r - y) > 1; })) rows.push(y); });
  var out = []; rows.forEach(function (y) { for (var x = 1; x < sim.w - 1; x++) if (walk(sim, x, y) && !onBody(k, x, y)) out.push([x, y]); });
  return out;
};
CP.free = function (sim, u) { return u && !u.dead && !u.casting && sim.t - this.last >= F.gap && !this.tp && !this.gold && !this.swp && this.asking !== 'swap3'; };

CP.goldStart = function (sim, k) {
  var dash = this.ph === 5, hs = this.rope.filter(function (r) { return r.by === 'hand'; }), r = null, W = dash ? F.dash : F.cut; if (!dash && !hs.length) return false;
  if (!dash) r = hs[Math.floor(sim.rand() * hs.length)];
  var g = this.gold = { gid: sim.nid++, k: dash ? 'dash' : 'cut', x: dash ? this.gap.x : r.x, y: F.rope.y - 1, r: dash ? 2 : 1, i: r ? r.i : -1, at: sim.t + W.warn };
  g.tid = this.hold(sim, k, dash ? 'fin_dash' : 'fin_cut', W.warn); this.n[g.k]++;
  sim.emit({ t: 'finGold', gid: g.gid, k: g.k, x: g.x, y: g.y, r: g.r, dur: W.warn, i: g.i });
  if (r) this.ropeEv(sim, r, 'warn', W.warn);
  sim.cmds().filter(function (u) { return u.auto && !u.casting && !u.order && u.hp > u.mhp * (dash ? 0.4 : 0.45) && dist(u, g) <= 11; }).sort(function (a, b) { return dist(a, g) - dist(b, g); }).slice(0, dash ? 2 : 1).forEach(function (u) { if (dist(u, g) > g.r) sim.setOrder(u.id, { t: 'move', x: g.x, y: g.y, finG: g.gid }); });      // 자동인 사람은 스스로 막으러 간다
  return true;
};
CP.goldEnd = function (sim, k) {      // k 없음 = 거둔다 (고비가 바뀌었다)
  var g = this.gold, C = this; if (!g) return; this.gold = null;
  sim.cmds().forEach(function (u) { if (u.order && u.order.finG === g.gid) { u.order = null; u.holdT = 0; } });
  var R = g.i >= 0 ? this.rope[g.i] : null, by = [], ok = false;
  if (k) {
    this.unhold(sim, k, g.tid); k.busy = Math.max(k.busy, 0.4); this.last = sim.t;
    by = sim.cmds().filter(function (u) { return Math.abs(u.x - g.x) + Math.abs(u.y - g.y) <= g.r; }).sort(function (a, b) { return b.hp / b.mhp - a.hp / a.mhp; }).slice(0, g.k === 'dash' ? 2 : 1); ok = by.length > 0;
    var d = (g.k === 'dash' ? F.dash.dmg / Math.max(1, by.length) * (this.solo && this.hands() ? F.solo.dash : 1) : F.cut.block) * this.dk;
    if (ok) { this.n[g.k + 'Ok']++; by.forEach(function (u) { C.note('fin_' + g.k, d); sim.hurt(u, Math.max(1, Math.round(u.mhp * d)), k, { type: 'dark', fin: 1 }); }); }
    else if (g.k === 'cut') { if (R) this.ropeHit(sim, R, F.rope.cut); }
    else { this.rope.filter(function (r) { return r.by === 'hand'; }).sort(function (a, b) { return Math.abs(a.x - g.x) - Math.abs(b.x - g.x); }).slice(0, F.dash.out).forEach(function (r) { C.ropeHit(sim, r, 1000); }); k.hp = Math.max(k.hp, Math.min(Math.round(k.mhp * F.th.F), Math.round(k.hp + k.mhp * F.dash.heal))); }
  }
  sim.emit({ t: 'finGoldEnd', gid: g.gid, k: g.k, ok: ok, by: by.map(function (u) { return u.id; }), i: g.i });
  if (R && R.by === 'hand' && R.hp > F.rope.low) this.ropeEv(sim, R, 'safe', 0);
};
CP.tick = function (sim, dt) {
  if (this.done || sim.result) return;
  if (!this.w) this.weigh(sim);
  var t = sim.t, h = this.herald(sim), k = this.king(sim), d = this.dawn(sim), C = this, i = this.step(), m;
  if (!this.woke) { if (!h || !h.aggro) return; this.woke = true; this.pt = t; this.log[0][1] = t; this.at.hunt = t + F.hunt.every[0]; }
  if (this.asking && t - this.askT >= F.ask) this.answer(sim, this.asking, 'auto');
  this.rope.forEach(function (r) { var q = ROPES[r.i]; if (r.by === 'hero' && (q[2] < C.ph || (q[2] === C.ph && t - C.pt >= q[3] && C.key !== 'D'))) C.come(sim, r); });
  if (this.q.length && t >= this.qT) {      // 쏟아지는 어스름 (한꺼번에 서 있는 수는 live 까지)
    this.qT = t + 0.45;
    for (m = 0; m < 2 && this.q.length && this.q[0].at <= t && this.liveAdds(sim) < F.p2.live; m++) { var it = this.q.shift(); it.cut = sim.rand() < F.p2.cut; this.spawn(sim, it); }
  }
  if (d) { var own = sim.byId[d.owner]; if (!own || own.dead) { var c0 = sim.cmds()[0]; if (c0) d.owner = c0.id; } }      // 김철수는 산 가주 곁에
  if (this.solo) sim.units.forEach(function (u) { if (u.role === 'summon' && u.side === 'ally' && u.fin !== 'dawn' && u.shun == null) u.shun = 40; });      // 적은 부른 것보다 산 사람을 먼저 노린다
  if (this.solo) ours(sim).forEach(function (u) { var b = u.buffs.shd, m = Math.round(u.mhp * F.solo.shd); if (b && !b.fin && b.p > m) { b.p = m; b.mx = m; } });      // 11단의 힘으로 두른 방패는 제 체력보다 두껍다. 이 싸움에서는 체력의 shd 까지만
  if (this.solo && F.solo.heal) ours(sim).forEach(function (u) { u._finR = (u._finR || 0) + dt; if (u._finR < 1) return; u._finR -= 1; C.breath(sim, u, F.solo.heal * C.hands()); });
  if (k && (this.swp || this.asking === 'swap3')) { this.sweepTick(sim, k, dt); return; }
  if (F.hunt.every[i] && t >= this.at.hunt && this.key !== 'C') {      // 줄 끊는 어스름
    this.at.hunt = t + F.hunt.every[i]; var hn = Math.max(1, F.hunt.n[i] + Math.round(lin(F.hunt.add, this.lv)) + (this.solo ? F.solo.hunt : 0));
    for (m = 0; m < hn && this.liveAdds(sim) < F.p2.live; m++) this.spawn(sim, { type: this.mobs[Math.floor(sim.rand() * this.mobs.length)], w: 9, cut: 1 });
  }

  var sw = this.ph === 2 ? 'swap1' : this.key === 'D' ? 'swap2' : '', on = this.outs().length;
  if (sw && !this.asked[sw] && t - this.pt > F.lull && (on >= F.swap.at || t - this.pt >= F.swap.late)) this.ask(sim, sw);
  else if (on >= F.swap.at && this.adv.lv >= 1 && !this.back2[this.ph] && !this.asking && (this.ph !== 4 || this.swept) && (!sw || this.asked[sw])) { this.back2[this.ph] = 1; this.ropeBack(sim); }
  if (this.ph === 2) {
    if (h && t >= this.at.hand && t - this.last >= F.gap * 0.5) {      // 땅에서 손이 올라온다 (우리 편 발밑 · 셋까지)
      var hs = shuffle(sim, marks(sim).slice()).slice(0, F.p2.hands).map(function (u) { return [u.x, u.y]; });
      if (hs.length && this.fall(sim, h, 'fin_hand', hs)) this.n.hand++;
      this.at.hand = t + F.p2.hand;
    }
    if ((!this.q.length && this.made >= this.plan && this.liveAdds(sim) === 0 && t - this.pt > F.lull + 1) || t - this.pt >= F.p2.dur) { this.q.length = 0; if (!this.asked.swap1) this.ask(sim, 'swap1'); if (this.asking) return; this.go(sim, 3); }
    return;
  }
  if (this.key === 'C') {
    var bl = (this.big || []).filter(function (id) { var u = sim.byId[id]; return u && !u.dead; }).length;
    if (!bl && !this.asked.now) this.at.now = Math.min(this.at.now, t);
    if (!this.asked.now && t >= this.at.now) this.ask(sim, 'now');
    if (this.asking) return;
    if ((!bl && this.asked.now) || t - this.pt >= F.pc.dur) this.kingOut(sim);
    return;
  }
  if (!k) return;
  if (this.gold && t >= this.gold.at) this.goldEnd(sim, k);
  if (this.ph === 6) { this.last6(sim, k, d); return; }
  if (t >= this.at.gold && this.free(sim, k)) { if (this.goldStart(sim, k)) this.at.gold = t + (this.ph === 5 ? F.dash.every : F.cut.every); else this.at.gold = t + 3; }
  if (t >= this.at.judge && this.free(sim, k)) {      // 멸망의 줄
    var tl = this.judgeRows(sim, k);
    if (tl.length && this.tele(sim, k, 'fin_judge', tl, SK.fin_judge.cast)) this.n.judge++;
    this.at.judge = t + (this.ph === 3 ? F.p3.judge : F.p4.judge);
  }
  if (this.ph !== 4) return;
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
    this.at.rain = t + F.p4.rain; if (this.solo) k.busy = Math.max(k.busy, F.solo.gap);
  }
  if (t >= this.at.zone) {      // 번지는 검은 땅 (셋까지 · 싸움터의 cover 만큼까지)
    var live = sim.zn.filter(function (Z) { return /^fin_dusk/.test(Z.sk); }).length;
    if (live < F.p4.zoneMax) { var zt = this.zoneTiles(sim, k); if (zt) { sim.zoneStart(k, 'fin_dusk' + (this.zi++ % (F.p4.zoneMax + 1)), zt); this.n.zone++; } }
    this.at.zone = t + F.p4.zone;
  }
};

CP.last6 = function (sim, k, d) {
  var t = sim.t, P = F.p5, C = this.cnt, me = this;
  if (!C && t >= this.at.cnt && !k.casting) {
    var tid = this.hold(sim, k, 'fin_end', P.cd); k.busy = P.cd + 0.5;
    C = this.cnt = { t0: t, end: t + P.cd, n: Math.ceil(P.cd), ward: false, tid: tid };
    sim.emit({ t: 'finCount', id: k.id, n: C.n, start: 1, dur: P.cd });
  }
  if (this.asc && t >= this.at.rain && t - this.last >= F.gap && (!C || C.end - t > (this.solo ? F.solo.calm : 3))) { var rt = this.rainTiles(sim, k); if (rt.length && this.fall(sim, k, 'fin_rain', rt)) this.n.rain++; this.at.rain = t + P.rain; }      // 남은 밤: 세는 동안에도 별비
  if (!C) return;
  var left = C.end - t, nn = Math.max(0, Math.ceil(left - 1e-6));
  if (nn < C.n) { C.n = nn; if (nn > 0) sim.emit({ t: 'finCount', id: k.id, n: nn }); }
  if (!C.ward && left <= P.wardAt) {      // 줄 하나마다 방패 한 겹
    C.ward = true; var w = this.wardP();
    if (w > 0) {
      allies(sim).forEach(function (u) { var amt = Math.round(u.mhp / (u.hpK || 1) * w), ob = u.buffs.shd; u.buffs.shd = { p: Math.max(amt, ob ? ob.p : 0), t: P.wardDur, mx: amt, fin: 1 }; sim.emit({ t: 'buff', id: u.id, s: 'shd', p: amt }); });
      if (d) sim.emit({ t: 'skill', id: d.id, sk: 'fin_ward', fx: 'holy', tiles: allies(sim).map(function (u) { return [u.x, u.y]; }), from: [d.x, d.y] });
      sim.emit({ t: 'finWard', id: d ? d.id : k.id, n: this.hands() }); this.n.ward++;
    }
  }
  if (left <= 0) {      // 터진다: 모두가 최대 체력의 blast 만큼 (방패가 먼저 받는다)
    this.cnt = null; this.unhold(sim, k, C.tid); k.busy = 0.8; sim.emit({ t: 'finBlast', id: k.id });
    sim.emit({ t: 'skill', id: k.id, sk: 'fin_end', fx: 'dark', tiles: allies(sim).map(function (u) { return [u.x, u.y]; }), from: [k.x, k.y] });
    allies(sim).forEach(function (u) { if (sim.result || u.dead) return; if (u.role === 'cmd') me.note('fin_end', P.blast); sim.hurt(u, Math.max(1, Math.round(u.mhp * P.blast)), k, { type: 'dark', fin: 1 }); });
    this.n.blast++; this.at.cnt = t + P.again;
  }
};

CP.next = function (sim) {
  sim = sim || (DS.G && DS.G.sim); if (!sim || sim.fin !== this || this.done) return null;
  var t = sim.t, k = this.boss(sim), A = this.at, L = [], c = k && k.casting;
  function nm(sk) { return sk === 'fin_tp' ? '옮겨 서기' : SK[sk] ? SK[sk].name : ''; }
  if (c && /^fin_/.test(c.sk)) { var T = c.fin ? (this.gold ? this.gold.at : this.swp ? this.swp.at : this.cnt ? this.cnt.end : t) - t : c.t; return { sk: c.sk, name: nm(c.sk), t: Math.max(0, T), cast: 1 }; }
  function add(sk, at) { if (at != null) L.push({ sk: sk, name: nm(sk), t: Math.max(0, at - t) }); }
  if (this.ph === 2) add('fin_hand', A.hand);
  if (this.key === 'D' || this.ph === 4 || this.ph === 5) { add('fin_judge', A.judge); add(this.ph === 5 ? 'fin_dash' : 'fin_cut', A.gold); }
  if (this.ph === 4) { add('fin_rain', A.rain); add('fin_tp', this.tp ? this.tp.at : A.tp); }
  if (this.ph === 6) { add('fin_end', A.cnt); if (this.asc) add('fin_rain', A.rain); }
  L.sort(function (a, b) { return a.t - b.t; });
  return L[0] || null;
};
CP.rec = function () { return { ph: this.ph, key: this.key, log: this.log.slice(), n: JSON.parse(JSON.stringify(this.n)), adds: this.made, plan: this.plan, killed: this.killed, lv: Math.round(this.lv * 10) / 10, hands: this.hands(), fell: this.fell, caught: Object.keys(this.caught).length }; };


DS.fin32Fix = function (x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  function num(v, a, b) { v = Math.round(+v); return v >= a ? Math.min(b, v) : a; }
  var o = { g: num(x.g, 1, 9999), n: num(x.n, 0, 999), best: num(x.best, 1, 6) }; return o.n ? o : null;
};

DS.finTry = function (s, g) {
  g = g >= 2 ? g : 1; var r = DS.fin32Fix(s && s.fin32), n = r && r.g === g ? r.n : 0, won = g < 2 && !!(s && s.cleared && s.cleared[DS.SCENARIOS.length]);
  return { n: n, first: !n && !won, lv: Math.min(F.help.max, n) * (g >= 2 ? 0.5 : 1), best: n ? r.best : 0 };
};
DS.finPrep = function (sim, s) {      // 싸움을 걸 때 (game.js startScenario · 봇). 첫 틱 앞에
  var C = sim && sim.fin; if (!C || !s) return null;
  C.adv = DS.finTry(s, C.gen);
  C.rope.forEach(function (r) { var q = ROPES[r.i]; if (q[2] >= 1 && q[2] <= 2 && C.adv.best > q[2]) { r.by = 'hand'; r.held = true; } });      // 지난 도전에 온 사람은 이번에는 먼저 와 있다 (A · B 의 다섯까지. C 부터는 제때 온다)
  return C.adv;
};
DS.finNote = function (s, sim, how) {      // 끝났다: how = win · lose · retreat (아무 일도 없이 바로 물러난 것은 세지 않는다)
  var C = sim && sim.fin; if (!C || !s || C.noted) return; C.noted = 1;
  if (how === 'win') { delete s.fin32; return; }
  if (how === 'retreat' && C.ph < 2 && !C.fell) return;
  var r = DS.fin32Fix(s.fin32), g = C.gen; if (!r || r.g !== g) r = { g: g, n: 0, best: 1 };
  r.n = Math.min(999, r.n + 1); r.best = Math.max(r.best, Math.min(6, C.ph)); s.fin32 = r;
};

DS.finGate = function (s, save) {
  var T = DS.FINAL_TXT || {}, W = T.gate; if (!W || !finScn(s)) return [];
  var y = DS.finTry(save, s.gen), L = [y.first ? W.first : W.next, W.pow], ids = DS.partyIds ? DS.partyIds(save) : [];
  if (ids.length === 1) L.splice(1, 0, W.solo || '혼자 나가면, 쓰러져도 두 번까지 줄 든 사람이 일으켜 세운다.');      // 7.4.0 (글은 원고의 gate.solo 가 있으면 그것)
  if (y.n && T.help) L.push(T.help);
  return L.filter(Boolean);
};

DS.finMoves = function () {
  return ['fin_arc', 'fin_hand', 'fin_judge', 'fin_breath', 'fin_rain'].map(function (k) { var s = {}, q; for (q in SK[k]) s[q] = SK[k][q]; if (s.fall && !s.cast) s.cast = s.fall.delay; return { sk: s, body: /arc|hand/.test(k) ? { sz: [1, 1] } : BO.duskking, tag: '' }; });
};

DS.finLose = function (sim) {
  var C = sim && sim.fin; if (!C) return null;
  var W = (DS.FINAL_TXT && DS.FINAL_TXT.lose && DS.FINAL_TXT.lose.why) || {}, top = '', best = 0, k;
  var gone = sim.units.filter(function (u) { return u.dead && u.side === 'ally' && !u.fled && (u.role === 'cmd' || u.role === 'merc') && !u.caught; }).length;
  for (k in C.hits) if (W[k] && C.hits[k][1] > best) { best = C.hits[k][1]; top = k; }
  return { ph: C.ph, key: C.key, best: Math.max(C.adv.best || 0, C.ph), n: C.adv.n + 1, gone: gone, top: top, name: SK[top] ? SK[top].name : '', topN: top ? C.hits[top][0] : 0, tip: C.solo && top === 'fin_dash' ? W.fin_dash_solo || '금빛 칸이 뜨면 먼저 들어가 막는다' : W[top] || '' };
};

DS.finSkip = function (sim, n) {
  var C = sim && sim.fin; if (!C) return false; if (!C.w) C.weigh(sim);
  if (!C.woke) { var h0 = C.herald(sim); if (h0) sim.rouse(h0); C.woke = true; C.pt = sim.t; C.log[0][1] = sim.t; C.at.hunt = sim.t + F.hunt.every[0]; }
  function low(u, f) { u.hp = Math.ceil(u.mhp * f) + 1; sim.hurt(u, 2, null, { type: 'phys', fin: 1 }); }
  for (var g = 0; g < 12 && (C.ph < n || (n === 3 && C.key === 'C')) && !C.done && !sim.result; g++) {
    if (C.ph === 1) { var h = C.herald(sim); if (!h) break; low(h, F.th.A); }
    else if (C.ph === 2) { for (var id in C.adds) { var a = sim.byId[id]; if (a && !a.dead) sim.kill(a, null); } C.q.length = 0; C.made = Math.max(C.made, C.plan); C.asked.swap1 = 1; C.go(sim, 3); }
    else if (C.key === 'C') { C.asked.now = 1; C.kingOut(sim); }
    else { var k = C.king(sim); if (!k) break; if (C.ph === 4) { C.swept = true; C.swp = null; C.asked.swap3 = 1; } low(k, C.ph === 3 ? F.th.E : C.ph === 4 ? F.th.F : F.th.G); }
  }
  return C.ph >= n;
};
DS.finOf = function (sim) { return sim && sim.fin ? sim.fin : null; };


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

DS.finArm = function (sim, sc) {
  finOff();
  if (!sim || !sim.fin) { if (G.view) G.view.fin = null; return; }
  S = { sim: sim, C: sim.fin, band: null, seen: {}, cnt: null, dawnT: null, q: [], tpN: 0, talk: { q: [], next: 0 }, once: {} };
  if (G.view) { G.view.fin = sim.fin; G.view.finS = S; }
  css(); if (DS.finStage) DS.finStage.arm(sim, sim.fin); if (DS.finHud) DS.finHud.on();
  S.tm = setInterval(function () { if (!live(sim)) return; if (G.sim !== sim) finOff(); else talk(); }, 250);      // 들판으로 돌아가면 무대를 걷는다
  if (sim.fin.key && sim.fin.ph === 1) {      // 문 앞에서 바로 시작한다. 시나리오 이름 띠가 걷힌 뒤에
    var t0 = performance.now(); setTimeout(function go() { if (!live(sim) || S.seen[1] || S.C.ph !== 1) return; var up = !G.quiet && (G.pendBan || performance.now() < (G.banEnd || 0) + 200); if (up && performance.now() - t0 < 3400) { setTimeout(go, 120); return; } phase(1, S.C.hid); }, 120);
  }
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
    case 'finRise': if (!ST()) return false; risen(e); return true;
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

function phase(n, focus) {
  if (!S || S.seen[n]) return; S.seen[n] = 1;
  var k = key(), F = S.prev === 'F' && k === 'G' && S.C.key ? act('F') : null, sim = S.sim;
  if (F && F.last && F.last.length && cineMode() !== 'off' && !(G.quiet && !DS.finStageForce)) {
    var stt = ST(); if (stt) setTimeout(function () { if (live(sim)) stt.train(); }, 350); var L = F.last.slice(0, 1).map(function (q) { return { w: 'radio', nm: q[0], t: q[2], nar: q[1], face: '' }; });
    band(n, { t: '', sub: '' }, L, calm() || cineMode() === 'short', { pre: 1, end: L[0] && L[0].nar, then: function () { if (live(sim)) { if (F.last[1]) push([[F.last[1][0], F.last[1][2]]], true); scene(k, n, focus); } } }); return;
  }
  scene(k, n, focus);
}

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

  var q = S.talk, left = q.q.filter(function (l) { return l.keep; }).slice(0, 4); q.q = []; push(later);      // 고비가 짧아 못 한 도착의 말은 다음 고비의 첫머리에 if (T.hint && (T.hint[ACT[k]])) q.q.push({ hint: 1, t: T.hint[ACT[k]] });
  asc(k, q.q); var pl = pickLine(P); q.pick = pl; if (pl && !(C.rope && (P.come || []).some(function (c) { return c[0] === pl.w && isRope(c[3]); }))) { q.q.unshift(pl); q.pick = null; }      // 줄을 받으러 오는 사람이면 올 때 바로 말한다 (come). 짧은 고비에서도 빠지지 않게
  var comes = (P.come || []).filter(function (c) { return !(C.rope && isRope(c[3])); }), barks = (P.bark || []).slice(); while (comes.length || barks.length) { var c = comes.shift(), b = barks.shift(); if (c) q.q.push({ w: '', t: c[1], slow: 1 }, { w: c[0], t: c[2] }); if (b) q.q.push({ w: b[0], t: b[1], slow: 1 }); }
  q.q = left.concat(q.q); if (DS.updateQuest) try { DS.updateQuest(); } catch (x) {}
}
function pickLine(P) { var pk = P.pick, id = pk && Object.keys(pk)[0], pv = id && DS.chPick && !(S.C.gen >= 2) ? DS.chPick(G.save, +id) : '', l = pv && pk[id][pv]; return l ? { w: l[0], t: l[1] } : null; }      // 갈림길에서 고른 것의 대답
function isRope(w) { return !!w && (DS.finWho || []).some(function (r) { return r.who === w; }); }
function asc(k, q) {      // 11단이 나가 있을 때만
  var X = TX().asc, n = S.C.asc || 0, L; if (!X || !S.C.key) return; if (k === 'A' && S.C.allAsc && X.allA) L = [X.allA]; else if (n && X[k]) L = X[k]; else if (!n && k === 'G' && X.noAsc) L = X.noAsc;
  if (!L) return; if (typeof L[0] === 'string') L = [L]; L.forEach(function (l) { q.push({ w: l[0], t: l[1], nm: l[2] || '' }); });
}
function push(L, first) { if (!S || !L) return; var o = L.map(function (l) { return { w: l[0], t: l[1], nm: l[2] || '' }; }), q = S.talk; if (first) q.q = o.concat(q.q); else q.q = q.q.concat(o); }

function talk() {
  var q = S.talk, now = performance.now(), l; if (DS.finBusy() || G.hold > 0 || G.pause || G.quiet && !DS.finStageForce || S.sim.result) { q.next = Math.max(q.next, now + 500); return; }
  if (now < q.next || !q.q.length) return; l = q.q[0]; if (l.slow && now < (q.last || 0) + 5500) return; q.q.shift(); q.last = now; q.next = now + 2600; say(l);
}
function say(l) {
  if (!S || !G.view || !l || !l.t) return; var sim = S.sim, w = l.w, s, V = G.view;
  if (l.hint) { toast(l.t, 3200); return; } if (!w) { toast(l.t, 2600); return; }
  if (w === 'herald' || w === 'king' || w === 'dawn' || w === 'hero' || w === 'asc') { s = w === 'asc' ? { u: ascU(sim) } : spk(sim, w); if (s.u && !s.u.dead && V.bark) V.bark(s.u.id, l.t, 2.6); return; }
  var nm = w === 'radio' ? l.nm : w, st = ST();
  if (w === '맹주') {      // 맹주만의 말: 다른 이가 이끄는 판에서도 맹주의 얼굴과 이름으로
    var o = st && st.lord(), ln = ''; try { ln = DS.charName(G.save.chars[G.save.hero]) || w; } catch (x) { ln = w; } if (o && o.out && !o.out.dead && V.bark) V.bark(o.out.id, l.t, 2.6); else if (st) st.bubble('lord', l.t, { n: ln, face: o.art }); else toast(ln + '  「' + l.t + '」', 2400); return;
  } if (!st) { toast(nm + '  「' + l.t + '」', 2400); return; } if (nm === '어스름') { st.bubble('gate', l.t, { dark: 1, n: nm }); A('prHorde', false); } else st.bubble(st.whoIdx(nm), l.t, { n: nm });
}
function ascU(sim) { var sv = G.save, r = null; try { sim.cmds().forEach(function (u) { var ch = sv.chars[u.ch], b = ch && (u.ch === sv.hero ? ch.ps : DS.bearer && DS.bearer(sv, ch)); if (!r && b && DS.ascOf && DS.ascOf(b)) r = u; }); } catch (x) {} return r || heroU(sim); }

function come(who) {
  var P = act(key()), c = (P.come || []).filter(function (q) { return q[3] === who; })[0], r = (P.rope || []).filter(function (q) { return q[2] === who; })[0], L = []; if (who === 'bori' && P.before) L = L.concat(P.before); var pl = S.talk.pick; if (c) L.push(['', c[1]], [c[0], c[2]]); if (c && pl && pl.w === c[0]) { L.push([pl.w, pl.t]); S.talk.pick = null; } if (r) L.push([r[0], r[1]]); if (who === 'bori' && P.free) L.push(['', P.free]); push(L, true); S.talk.q.slice(0, L.length).forEach(function (l) { l.keep = 1; }); if (ST()) ST().cheer(1.2);
}
function hand(who) { var H = TX().hands || {}; return H[who] || null; }
function ropeSay(e) {
  var t = performance.now(), H = hand(e.who || ((S.C.rope || [])[e.i] || {}).who); if (!ST() || DS.finBusy()) return; S.calls = S.calls || {}; if (e.how === 'warn' && H && t > (S.callT || 0) && t > (S.calls[e.i] || 0)) { S.callT = t + 8000; S.calls[e.i] = t + 45000; ST().bubble(e.i, H.call, { n: H.n, dur: 2 }); }
}
function nameOf(u) { var nm = u ? (u.mn || u.name || '') : ''; if (u && u.ch != null && G.save.chars[u.ch] && DS.charName) try { nm = DS.charName(G.save.chars[u.ch]) || nm; } catch (x) {} return nm; }

function risen(e) {
  var T = TX(), r = (S.C.rope || [])[e.i], H = hand(r && r.who), X = T.caught || {}, f = H && H.free, t = e.left > 0 ? X.rise : X.rise0 || X.rise;
  if (H) ST().bubble(e.i, e.free && f ? f[(S.freeN = (S.freeN || 0) + 1) % f.length] : H.catch, { n: H.n, dur: 2.8 }); toast(fillT(t, { a: nameOf(S.sim.byId[e.id]), who: H ? H.n : '' }), 3400);
}
function caught(e) {
  var T = TX(), r = (S.C.rope || [])[e.i], H = hand(r && r.who), nm = nameOf(S.sim.byId[e.id]), X = T.caught || {}, f = H && H.free;
  if (ST() && H) ST().bubble(e.i, e.free && f ? f[(S.freeN = (S.freeN || 0) + 1) % f.length] : H.catch, { n: H.n, dur: 2.8 }); toast(fillT(e.free ? X.free : X.toast, { a: nm, who: H ? H.n : '' }), 3000); A('ward');
  var n = (S.C.rope || []).filter(function (q) { return q.by !== 'gone' && q.by !== 'hero'; }).length, L = T.left || {}; if (!e.free && !(S.C.adv && S.C.adv.first) && (n === 1 || n === 0)) push([['', n ? L.one : L.none]], true);
}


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
  G.hold = (G.hold || 0) + 1; if (G.view) { G.view.spot = null; G.view.pan.y = 0; }      // 큰 기술로 다가가 있던 화면을 무대로 되돌린다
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

function pips(n) {
  var bx = document.getElementById('boss'); if (!bx) return; var N = acts(), i, L = [], th = F.th, k = key();
  var p = bx.querySelector('.finph'); if (!p) { p = document.createElement('span'); p.className = 'finph'; bx.appendChild(p); } p.setAttribute('aria-label', '고비 ' + N + ' 가운데 ' + n);
  for (i = 1; i <= N; i++) L.push('<i class="' + (i < n ? 'done' : i === n ? 'on' : '') + '"></i>'); p.innerHTML = L.join('') + '<small>' + esc(fillT(TX().eye, { n: n })) + ' / ' + N + '</small>';
  Array.prototype.forEach.call(bx.querySelectorAll('.finmk'), function (m) { m.remove(); });
  var bar = bx.querySelector('.bbar'), mk = th ? (k === 'A' ? [th.A] : k === 'D' ? [th.E, th.F, th.G] : k === 'E' ? [th.F, th.G] : k === 'F' ? [th.G] : []) : n === 1 ? [F.p1.to] : n === 3 ? [F.p4.to, F.p5.to] : n === 4 ? [F.p5.to] : [];
  if (bar) mk.forEach(function (f) { var m = document.createElement('b'); m.className = 'finmk'; m.style.left = (f * 100).toFixed(1) + '%'; bar.appendChild(m); });
}
DS.finQuest = function () { if (!S || !G.sim || S.sim !== G.sim || S.C.ph > acts()) return ''; var n = S.C.ph, P = act(key()); return fillT(TX().quest || '고비 {n}: {t}', { n: n, t: P.t || '' }); };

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


var VP = DS.View && DS.View.prototype;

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

    var want = ph >= 4 ? (ph === 5 ? 0.42 : 0.46) : ph >= 2.5 ? 0.14 : 0;
    St.dark = (St.dark || 0) + (want - (St.dark || 0)) * Math.min(1, dt * 1.6);
    if (St.dark > 0.01) { g.fillStyle = 'rgba(8,5,20,' + St.dark.toFixed(3) + ')'; g.fillRect(0, 0, this.mw * 16, this.mh * 16); }
    if (stg) stg.back(g, this, dt);

    if (h && hv && h.veil && hv.dying < 0) {
      var px = hv.x * 16 + 8, py = hv.y * 16 + 13, rr = 9 + (cm ? 0 : Math.sin(t * 3) * 1.5);
      g.fillStyle = 'rgba(116,70,173,0.28)'; g.fillRect(Math.round(px - rr), Math.round(py - 2), Math.round(rr * 2), 4);
      g.fillStyle = 'rgba(224,200,255,0.5)'; g.fillRect(Math.round(px - rr), py - 3, 2, 1); g.fillRect(Math.round(px + rr - 2), py - 3, 2, 1);
    }

    var P = St.tp; if (P && t - P.t0 < P.dur + 0.3) {
      var f = Math.min(1, (t - P.t0) / P.dur), x0 = P.x * 16, y0 = P.y * 16, w = P.w * 16, hh = P.h * 16, a = 0.25 + 0.35 * f;
      g.fillStyle = 'rgba(60,20,90,' + (a * 0.6).toFixed(3) + ')'; g.fillRect(x0 + 1, y0 + 1, w - 2, hh - 2);
      g.fillStyle = 'rgba(224,200,255,' + a.toFixed(3) + ')';
      var ins = Math.round((1 - f) * 6); g.fillRect(x0 + ins, y0 + ins, w - ins * 2, 1); g.fillRect(x0 + ins, y0 + hh - ins - 1, w - ins * 2, 1); g.fillRect(x0 + ins, y0 + ins, 1, hh - ins * 2); g.fillRect(x0 + w - ins - 1, y0 + ins, 1, hh - ins * 2);
    } else if (P) St.tp = null;

    var d = C.did && sim.byId[C.did], dv = d && this.vu[d.id];
    if (d && dv && !d.dead) { var gr = 10 + (cm ? 0 : Math.sin(t * 2) * 1.2), gx = dv.x * 16 + 8, gy = dv.y * 16 + 12; g.fillStyle = 'rgba(255,220,140,0.16)'; g.fillRect(Math.round(gx - gr * 1.6), Math.round(gy - gr * 0.5), Math.round(gr * 3.2), Math.round(gr)); g.fillStyle = 'rgba(255,240,200,0.22)'; g.fillRect(Math.round(gx - gr), Math.round(gy - gr * 0.3), Math.round(gr * 2), Math.round(gr * 0.6)); }
    return;
  }
  if (L === 1) {

    if (ph >= 2 && !stg) {
      var gold = St.dawnT != null, gc = gold ? '255,150,110' : '190,150,255', pa = cm ? 0.7 : 0.55 + 0.35 * Math.sin(t * (gold ? 2 : 4));
      for (i = 0; i < 2; i++) {
        var sx0 = (F.gate.x + i) * 16, sy0 = F.gate.y * 16;
        for (var yy = 0; yy < 16; yy += 2) { var jx = ((yy * 7 + i * 3) % 5) - 2; g.fillStyle = 'rgba(' + gc + ',' + pa.toFixed(2) + ')'; g.fillRect(sx0 + jx - 1, sy0 + yy, 2, 2); }
        g.fillStyle = 'rgba(' + gc + ',' + (pa * 0.22).toFixed(2) + ')'; g.fillRect(sx0 - 6, sy0 + 16, 12, 6); g.fillRect(sx0 - 3, sy0 + 22, 6, 5);
      }
    }
    if (C.did && sim.byId[C.did] && !sim.byId[C.did].dead && this.vu[C.did]) lordArms(g, this.vu[C.did], cm ? 0 : t);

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

  var W = this.W, H = this.H, dark = ph >= 4 ? 0.5 : 0;
  St.vig = (St.vig || 0) + (dark - (St.vig || 0)) * Math.min(1, dt * 1.4);
  if (St.vig > 0.01) {
    if (this.lite || cm) { g.fillStyle = 'rgba(10,6,22,' + (St.vig * 0.35).toFixed(3) + ')'; g.fillRect(0, 0, W, H); }
    else {      // 한 번 구워 둔 가장자리를 늘여 찍는다 (프레임마다 새로 칠하면 느린 휴대폰에서 무겁다)
      var vd = Math.min(2, this.dpr || 1), vc = St.vigC; if (!vc || vc.w0 !== W || vc.h0 !== H) { vc = St.vigC = document.createElement('canvas'); vc.w0 = W; vc.h0 = H; vc.width = Math.round(W * vd); vc.height = Math.round(H * vd); var vx = vc.getContext('2d'); vx.scale(vd, vd); var vg = vx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.25, W / 2, H / 2, Math.max(W, H) * 0.7); vg.addColorStop(0, 'rgba(10,6,22,0)'); vg.addColorStop(1, 'rgba(10,6,22,1)'); vx.fillStyle = vg; vx.fillRect(0, 0, W, H); }
      var va = g.globalAlpha, vs = g.imageSmoothingEnabled; g.globalAlpha = St.vig; g.imageSmoothingEnabled = false; g.drawImage(vc, 0, 0, W, H); g.globalAlpha = va; g.imageSmoothingEnabled = vs;
    }
  }
  if (St.dawnT != null) {
    var e2 = t - St.dawnT, a2 = Math.max(0, Math.min(1, e2 / (cm ? 0.6 : 1.8))) * (e2 > 5 ? Math.max(0, 1 - (e2 - 5) / 2) : 1);
    if (a2 > 0.01) {
      var hh2 = H * 0.3, lg = g.createLinearGradient(0, 0, 0, hh2); lg.addColorStop(0, 'rgba(226,84,58,' + (a2 * 0.5).toFixed(3) + ')'); lg.addColorStop(0.35, 'rgba(190,60,70,' + (a2 * 0.24).toFixed(3) + ')'); lg.addColorStop(1, 'rgba(120,40,80,0)'); g.fillStyle = lg; g.fillRect(0, 0, W, hh2);
    }
  }
};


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


function css() { if (DS.finHud) DS.finHud.css(); }
DS.finUiReady = true;
})();









var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.RN = { start: 3, max: 3, len: 8, mbox: 50 };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function clampN(v) { v = Math.round(+v); return isFinite(v) ? Math.max(0, Math.min(DS.RN.max, v)) : 0; }
function scnN(s) { return Object.keys(s.cleared || {}).length; }


DS.rnFix = function (s) {
  if (!s || typeof s !== 'object') return s;
  if (s.rnt == null) s.rnt = DS.RN.start; else s.rnt = clampN(s.rnt);      // 처음 한 번만 3장 (칸이 없을 때)
  if (s.mbox != null) { if (!Array.isArray(s.mbox)) s.mbox = []; s.mbox = s.mbox.filter(function (x) { return typeof x === 'string' && x.length > 0 && x.length <= 200; }).slice(-DS.RN.mbox); }
  return s;
};
DS.rnHave = function (s) { return s ? clampN(s.rnt == null ? DS.RN.start : s.rnt) : 0; };

DS.rnGive = function (s, n, partial) {
  if (!s) return { ok: false, got: 0, why: '저장이 없다' };
  n = Math.max(0, Math.round(+n || 0)); var have = DS.rnHave(s), room = DS.RN.max - have;
  if (!n) return { ok: true, got: 0, why: '' };
  if (room <= 0) return { ok: false, got: 0, why: '이미 ' + DS.RN.max + '장이다. 쓰고 받는다' };
  if (n > room && !partial) return { ok: false, got: 0, why: '개명권은 ' + DS.RN.max + '장까지다. ' + (n - room) + '장 쓰고 받는다' };
  var g = Math.min(n, room); s.rnt = have + g;
  return { ok: true, got: g, why: '' };
};



DS.rnClean = function (v) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').replace(/\s+/g, ' ').trim()).slice(0, DS.RN.len).join(''); };
function merc(s, id) { for (var i = 0; i < (s.mercs || []).length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function P(s) { return s.lin && s.lin.P ? s.lin.P : {}; }

DS.RN_OFF = true;      // 2.25.0: 이름은 아무도 바꿀 수 없다 (위인도 · 맹주도 · 아이도). 처음 맹주 이름만 시작할 때 쓴다
DS.rnTarget = function (s, ref) {
  if (DS.RN_OFF) return { why: '이름은 바꿀 수 없다' };
  if (!s || !ref) return { why: '찾을 수 없다' };
  var k = ref.k, id = +ref.id, p = null, m = null, ch = null;
  if (k === 'p') {
    p = P(s)[id]; if (!p) return { why: '기록이 없다' };
    if (p.st === 'young') return { kind: 'young', p: p, name: DS.linName ? DS.linName(s, p.id) : p.n, sur: p.sn || '', given: p.n || '' };
    if (p.st !== 'live') return { why: '떠난 사람의 이름은 바꿀 수 없다' };
    if (p.c) { k = 'c'; id = p.c; } else if (p.m) { k = 'm'; id = p.m; } else return { why: '바꿀 수 없다' };
  }
  if (k === 'c') {
    ch = s.chars && s.chars[id]; if (!ch) return { why: '찾을 수 없다' };
    if (ch.id !== s.hero) return { why: '가문 가운데 이름을 바꾸는 것은 맹주뿐이다' };
    if (ch.vac) return { why: '빈자리다' };
    p = ch.pid && P(s)[ch.pid] && P(s)[ch.pid].c === ch.id ? P(s)[ch.pid] : null;
    return { kind: 'hero', ch: ch, p: p, name: DS.charName(ch), sur: '', given: DS.charName(ch) };
  }
  if (k === 'm') {
    m = merc(s, id); if (!m) return { why: '떠난 사람이다' };
    if (m.cast) return { why: '자기 가문의 이름을 잇는 사람이다. 바꿀 수 없다' };      // ⑱ 아홉 집 사람(2대 포함)은 이야기 이름 표에 묶인다
    p = m.pid && P(s)[m.pid] && P(s)[m.pid].m === m.id ? P(s)[m.pid] : null;
    return { kind: 'merc', m: m, p: p, name: p && DS.linName ? DS.linName(s, p.id) : (m.n || ''), sur: m.sn || '', given: m.n || '' };
  }
  return { why: '찾을 수 없다' };
};

function isFree(t) { return !!(t && ((t.m && t.m.nf) || (t.p && t.p.nf))); }
DS.rnFree = function (s, ref) { return isFree(DS.rnTarget(s, ref)); };
function busy() { var G = DS.G; return !!(G && (G.scn || (G.sim && G.sim.combat))); }

DS.rnWhy = function (s, ref, name) {
  var t = DS.rnTarget(s, ref); if (t.why) return t.why;
  if (DS.rnHave(s) <= 0 && !isFree(t)) return '개명권이 없다';
  if (busy()) return '싸우는 중에는 이름을 바꿀 수 없다';
  if (name === undefined) return '';
  var nm = DS.rnClean(name);
  if (!nm) return '새 이름을 입력한다';
  if (nm === t.given) return '지금 이름과 같다';
  if (DS.CAST_NAME && Object.keys(DS.CAST_NAME).some(function (k) { return DS.CAST_NAME[k] === nm; }) && !(t.m && t.m.cast)) return '이야기 인물의 이름이다. 다른 이름을 고른다';      // 1.0.1: 이야기의 아홉과 이름이 겹치지 않게
  return '';
};
function logE(s, a, x) {
  if (!s.lin || !Array.isArray(s.lin.log)) return null;
  var e = { t: 'rename', s: scnN(s), tm: Math.round(s.time || 0), a: a || 0, x: x };
  var lg = s.lin.log; lg.push(e); if (lg.length > 300) lg.splice(0, lg.length - 300);
  return e;
}
function keepOld(o, nm) { if (!nm) return; o.on = (Array.isArray(o.on) ? o.on : []).concat([nm]).slice(-8); }

function ghClose(s, ch) {
  if (!s.gh || !ch) return;
  var key = ch.pid && P(s)[ch.pid] ? 'p' + ch.pid : 'c' + ch.id;
  ['w', 'a'].forEach(function (sl) {
    var id = ch[sl], r = id && own(s.gh, id) ? s.gh[id] : null, last = r && r.h && r.h[r.h.length - 1];
    if (last && last.p === key) last.p = key + '~';
  });
}

DS.rename = function (s, ref, name) {
  if (DS.rnWhy(s, ref, name)) return null;
  var t = DS.rnTarget(s, ref), nm = DS.rnClean(name), from = t.name, pid = t.p ? t.p.id : 0;
  if (t.kind === 'hero') {
    var ch = t.ch;
    if (!t.p && DS.linOf) { try { t.p = DS.linOf(s, ch); pid = t.p ? t.p.id : 0; } catch (e) {} }
    ghClose(s, ch);
    s.name = nm; ch.name = nm;
    if (t.p) { keepOld(t.p, from); t.p.n = nm; } else keepOld(ch, from);
    if (DS.ghTouch) DS.ghTouch(s);
  } else if (t.kind === 'merc') {
    var m = t.m;
    m.n = nm; delete m.ttl;      // 아이의 호(「민규 2세」)는 새 이름에 자리를 내준다 — 그대로 두면 가계도·전장에 옛 호가 남는다
    if (t.p) { keepOld(t.p, from); t.p.n = nm; delete t.p.ttl; } else keepOld(m, from);
  } else if (t.kind === 'young') {
    keepOld(t.p, from); t.p.n = nm; delete t.p.ttl; if (t.p.ya && typeof t.p.ya === 'object') t.p.ya.n = nm;
  } else return null;
  if (isFree(t)) { if (t.m) delete t.m.nf; if (t.p) delete t.p.nf; } else s.rnt = DS.rnHave(s) - 1;
  var to = t.p && DS.linName ? DS.linName(s, t.p.id) : t.kind === 'hero' ? DS.charName(t.ch) : nm;
  var ev = logE(s, pid, { from: String(from || '').slice(0, 24), to: String(to || nm).slice(0, 24), k: t.kind });
  return { from: from, to: to, ev: ev };
};


function hasJong(w) { var c = String(w).charCodeAt(String(w).length - 1); return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0; }
function jo(w, pair) {
  if (pair === '으로') { var j = hasJong(w); return j && j !== 8 ? '으로' : '로'; }      // ㄹ 받침은 「로」
  return hasJong(w) ? pair[0] : pair[1];
}
DS.rnFill = function (t, map) {
  return String(t).replace(/\{(a|b)\}(\{(이가|은는|을를|과와|으로)\})?/g, function (all, k, j, pair) { var v = map[k] == null ? '' : String(map[k]); return v + (pair ? jo(v, pair) : ''); });
};
function rnTxt() { var L = DS.LORE && DS.LORE.lineage && DS.LORE.lineage.rename; var t = L && (typeof L === 'string' ? L : L[0]); return t || '{a}{이가} {b}{으로} 이름을 바꿨다.'; }
var ev0 = DS.linEvText;
if (ev0) DS.linEvText = function (s, e) {
  if (e && e.t === 'rename') { var x = e.x || {}; return DS.rnFill(rnTxt(), { a: x.from || '누군가', b: x.to || '' }); }
  return ev0.apply(this, arguments);
};


var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0.apply(this, arguments); if (r) DS.rnFix(r); return r; };
var nw0 = DS.newSave;
if (nw0) DS.newSave = function () { var s = nw0.apply(this, arguments); DS.rnFix(s); return s; };

var eg0 = DS.egStart;
if (eg0) DS.egStart = function (s) {
  var r = eg0.apply(this, arguments);
  if (r && s) {
    var g = DS.rnGive(s, 1);
    r.rn = g.got;
    try { if (DS.ui && DS.ui.toast) DS.ui.toast(g.got ? '새 장의 선물. 개명권 1장, 지금 ' + DS.rnHave(s) + '장' : '개명권은 ' + DS.RN.max + '장까지다. 이번 장의 개명권은 받지 못했다', 3600); } catch (e) {}
  }
  return r;
};


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var esc = U.esc;
function G() { return DS.G || {}; }

DS.rnBtn = function (k, id) {
  var s = G().save; if (!s) return '';
  var t = DS.rnTarget(s, { k: k, id: id }); if (t.why) return '';
  var n = DS.rnHave(s);
  if (isFree(t)) return '<div class="rnrow"><button class="btn small gold rnb nf" data-rn="' + k + ':' + (+id) + '"><b class="nfs" aria-hidden="true">✎</b> 이름 정하기 <i>무료 1번</i></button></div>';
  return '<div class="rnrow"><button class="btn small rnb' + (n ? '' : ' off') + '" data-rn="' + k + ':' + (+id) + '"' + (n ? '' : ' aria-disabled="true"') + '>' + (n ? '이름 바꾸기 <i>개명권 ' + n + '</i>' : '이름 바꾸기 <i>개명권이 없다</i>') + '</button></div>';
};
function ask(ref, from) {
  var s = G().save, t = DS.rnTarget(s, ref); if (t.why) { U.A('cancel'); U.toast(t.why); return null; }
  var n = DS.rnHave(s);
  var hint = t.kind === 'hero' ? '맹주의 이름이 바뀐다. 이야기와 모험가 현황에도 새 이름이 나온다.' : t.sur ? '성 「' + t.sur + '」' + (DS.josa1 ? DS.josa1(t.sur, '은는') : '은') + ' 그대로 두고 이름만 바꾼다. 「' + DS.snName(t.sur, '새 이름') + '」.' : '이름만 바꾼다.';
  var fr = isFree(t);
  var o = U.overlay('<div class="result rnq"><p class="eyebrow">' + (fr ? '✎ 처음 이름 정하기, 무료' : '개명권 ' + n + '장, 1장을 쓴다') + '</p><h2>' + (fr ? '이름 정하기' : '이름 바꾸기') + '</h2><p>' + (fr ? '추천 이름' : '지금 이름') + ' <b>' + esc(t.name) + '</b></p>' +
    '<label class="fld"><span>새 이름 (' + DS.RN.len + '자까지)</span><input id="rnName" maxlength="' + DS.RN.len + '" value="' + (fr ? esc(t.given || '') : '') + '" autocomplete="off" enterkeyhint="done"></label>' +
    '<p class="dim">' + esc(hint) + ' 가계도와 연대기에 한 줄 남고, 예전 이름은 인물 기록에 남는다.</p><p class="warn rnwhy" id="rnWhy" hidden></p>' +
    '<button class="btn gold wide" id="rnYes">바꾼다</button><button class="btn wide" data-close>취소</button></div>', 'modal center');
  var inp = o.querySelector('#rnName'), why = o.querySelector('#rnWhy'), done = false, yes = o.querySelector('#rnYes'), born = performance.now();
  function arm() { if (yes) yes.disabled = !DS.rnClean(inp.value); }      // 2.6: 아직 아무것도 적지 않았으면 「바꾼다」는 꺼져 있다 — 적기도 전에 붉은 「새 이름을 입력한다」가 뜨던 것 (앞 화면에 누른 손이 단추에 닿아도)
  arm();
  function go() {
    if (done) return;
    if (performance.now() - born < 350) return;
    if (!DS.rnClean(inp.value)) { try { inp.focus(); } catch (e) {} return; }
    if (fr && DS.rnClean(inp.value) === t.given) { done = true; if (t.m) delete t.m.nf; if (t.p) delete t.p.nf; try { U.persist(); } catch (e) {} U.A('ok'); o.close(); U.toast('추천 이름 「' + t.given + '」 그대로'); return; }      // 추천 이름 그대로 써도 된다
    var w = DS.rnWhy(G().save, ref, inp.value);
    if (w) { U.A('cancel'); why.textContent = w; why.hidden = false; return; }
    var r = DS.rename(G().save, ref, inp.value); if (!r) { U.A('cancel'); return; }
    done = true; U.A('ok'); o.close();
    try { U.persist(); } catch (e) {}
    try { if (DS.refreshUnits) DS.refreshUnits(); } catch (e) {}
    U.toast(fr ? '이름을 「' + r.to + '」' + jo(r.to, '으로') + ' 정했다' : '「' + r.from + '」 → 「' + r.to + '」, 남은 개명권 ' + DS.rnHave(G().save) + '장', 3200);
    var top = document.querySelectorAll('.ov'); for (var i = top.length - 1; i >= 0; i--) if (top[i].draw && top[i].isConnected) { top[i].draw(); break; }
  }
  o.querySelector('#rnYes').addEventListener('click', go);
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  inp.addEventListener('input', function () { why.hidden = true; arm(); });
  setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  return o;
}
DS.rnAsk = ask;

DS.nfAsk = function (ref, cb, head) {
  var s = G().save; if (!s || !DS.rnFree(s, ref) || DS.rnWhy(s, ref)) { if (cb) cb(); return null; }
  var o = ask(ref); if (!o) { if (cb) cb(); return null; }
  if (head) { var e = o.querySelector('.eyebrow'); if (e) e.textContent = '✎ ' + head; }
  var c0 = o.onclose; o.onclose = function () { if (c0) c0(); if (cb) cb(); };
  return o;
};
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('[data-rn]') : null; if (!b) return;
  var a = String(b.dataset.rn).split(':'), ref = { k: a[0], id: +a[1] };
  try { if (DS.Audio && DS.Audio.unlock) DS.Audio.unlock(); } catch (x) {}
  if (b.classList.contains('off') && !DS.rnFree(G().save, ref)) { U.A('cancel'); U.toast('개명권이 없다'); return; }
  var w = DS.rnWhy(G().save, ref); if (w) { U.A('cancel'); U.toast(w); return; }
  U.A('tap'); ask(ref);
});
try {
  var css = document.createElement('style'); css.id = 'rnCss';
  css.textContent = '.rnrow{display:flex;justify-content:flex-end;padding:2px 0 6px}.rnrow .btn.rnb{min-height:34px;padding:0 10px;font-size:var(--fs-m);font-family:var(--f-11)}' +
    '.rnrow .btn.rnb i{font-style:normal;color:var(--mute);margin-left:6px}.rnrow .btn.rnb.off{opacity:.45;filter:grayscale(.6)}.rnrow .btn.rnb .nfs{color:#ffe27a;margin-right:4px;text-shadow:0 0 6px rgba(255,210,90,.7)}' +
    '.result.rnq .fld{width:100%;text-align:left}.result.rnq p{width:100%}.result.rnq .rnwhy{color:var(--blood)}.result.rnq b{color:var(--bone)}';
  (document.head || document.documentElement).appendChild(css);
} catch (e) {}
})();










var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.LG = {
  ranks: [
    { n: '이름 없는 집', at: 0, f: 0, line: '아직 아무도 이 집 이름을 모른다. 편지도 옆집으로 간다.' },
    { n: '이름난 집', at: 300, f: 1, line: '고개 너머에서도 이 집 이름을 안다. 빚쟁이도 안다.' },
    { n: '명문', at: 1300, f: 2, line: '아이들이 이 집 깃발을 보고 자란다. 낙서도 깃발 모양이다.' },
    { n: '대명문', at: 2400, f: 3, line: '다른 집들이 이 집 문 앞에서 말을 내린다. 문지기가 바빠졌다.' },
    { n: '전설의 가문', at: 3600, f: 4, line: '이 집 이름은 노래가 되었다. 다들 따라 부른다.' }],
  star: 900,      // 전설 뒤로는 이만큼마다 별 하나 + 가호 하나
  pt: { scn: 10, boss: 4, king: 60, head: 12, kid: 20, name: 25, brk: 4, lost: -6 },
  lostMin: -90, kidMax: 10, brkMax: 25, brkNeed: 3,      // 돌파 하나 = 레벨 100 의 한 레벨치 경험치 × brkNeed
  don: { step: 10000, per: 2000, cap: 60 },      // 1만 골드 = 5점 · 대마다 60점(12만 골드)까지
  foe: 0.03, foeMax: 0.09,      // 등급 하나마다 다음 세대의 장 적 난이도 +3% (많아야 +9%) — 장의 세대 배율 상한(DS.EG.cap)은 넘지 않는다: 일찍 상한에 닿을 뿐, 뒤 세대에 벽을 만들지 않는다
  boonMax: 3      // 한 가호는 세 번까지 쌓인다
};

DS.LG_BOON = {
  hp:     { n: '굳센 핏줄', d: '모든 가주의 체력 +{v}%', v: 3, u: '%', line: '윗대의 통뼈가 아랫대로 간다. 고집도 같이 간다.' },
  atk:    { n: '날 선 가문원', d: '가문원의 공격과 마공 +{v}%', v: 3, u: '%', line: '칼도 집안 내력을 탄다. 잔소리 들은 칼이 잘 든다.' },
  spd:    { n: '빠른 손', d: '가주와 가문원의 행동 회복 +{v}%', v: 2, u: '%', line: '한 박자 먼저 움직인다. 퇴근도 한 박자 빠르다.' },
  grade:  { n: '이름이 부르는 사람', d: '모집에서 고급 이상이 나올 확률 +{v}%p', v: 2, u: '%p', line: '좋은 사람은 이름난 집을 찾아온다. 소문은 선대가 낸다.' },
  birth:  { n: '번성', d: '아이가 태어날 확률 +{v}%', v: 5, u: '%', line: '집에 아이 울음이 끊이지 않는다. 단톡방은 순해진다.' },
  enh:    { n: '대장장이의 연', d: '강화 성공률 +{v}%p', v: 3, u: '%p', line: '대대로 같은 대장간을 쓴다. 단골 것은 덜 터진다.' },
  merit:  { n: '기억되는 공', d: '가문 공훈 획득 +{v}%', v: 5, u: '%', line: '세운 공은 집이 기억한다. 선대는 제 공만 기억하지만.' },
  gold:   { n: '두터운 곳간', d: '시나리오 보상 골드 +{v}%', v: 5, u: '%', line: '곳간 문이 닫힐 날이 없다. 빚쟁이 발길도 그렇다.' },
  herb:   { n: '약초밭', d: '약초 회복량 +{v}%', v: 10, u: '%', line: '집 뒤에 약초밭을 일군다. 선대 때는 약초도 없었단다.' },
  exp:    { n: '배움의 집', d: '얻는 경험치 +{v}%', v: 3, u: '%', line: '윗대가 아랫대를 가르친다. 「나 때는」은 빼고.' },
  ult:    { n: '타오르는 기세', d: '맹주 필살기 충전 +{v}%', v: 5, u: '%', line: '집의 기세가 칼끝에 모인다. 기합은 덤이다.', need: function () { return !!DS.ULT; } }
};

DS.LG_UNLOCK = [
  null,
  { ttl: '문을 닫은 맹주' },
  { ttl: '두 번 문을 닫은 맹주', house: ['바라테온', '왕관을 쓴 사슴의 집'] },
  { ttl: '세 번째 맹주', house: ['엘릭', '대가를 치르고 되찾는 집'] },
  { ttl: '네 번째 맹주', house: ['그레이조이', '바다에서 거두는 집'] },
  { ttl: '다섯 번째 맹주', house: ['티렐', '자라며 강해지는 집'] },
  { ttl: '여섯 번째 맹주', house: ['아룬', '해가 지지 않는 집'] },
  { ttl: '이름을 지키는 맹주' }
];

DS.LG_TWIST = [
  { g: 2, k: 'gate', say: '이번에는 문을 조금 더 열어 두었습니다.', note: '문이 열릴 때 어스름이 더 쏟아진다.', sh: '어스름이 더 쏟아진다' },
  { g: 3, k: 'sum', say: '저도 이번에는 혼자 오지 않았습니다.', note: '왕이 그림자를 불러낸다.', sh: '그림자를 부른다' },
  { g: 4, k: 'hp', say: '맡은 이름만큼 제 몸이 무거워졌습니다.', note: '왕의 몸이 대마다 더 단단해진다.', sh: '몸이 더 단단하다' },
  { g: 5, k: 'spd', say: '이번에는 기다려 드리지 않겠습니다.', note: '왕이 더 빨리 움직인다.', sh: '더 빨리 움직인다' }
];

function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function num(v, d) { v = +v; return isFinite(v) ? v : d; }
function h2(a, b, c) { return DS.hash2 ? DS.hash2(a | 0, b | 0, c | 0) : ((Math.sin(a * 12.9898 + b * 78.233 + c) * 43758.5453) % 1 + 1) % 1; }
var cur = null;      // 순수 함수(유닛 사양 등)가 쓰는 지금 판: 화면이면 DS.G.save, 아니면 마지막으로 고친(또는 만든) 저장
function S(s) { return s || (DS.G && DS.G.save) || cur; }
var OFF = 0;      // 전투력 내역이 「가호 없는」 값을 셀 때


DS.lgFix = function (s) {
  if (!s || typeof s !== 'object' || !s.chars) return s;
  var L = s.lg, fresh = !L || typeof L !== 'object' || Array.isArray(L);
  if (fresh) L = s.lg = {};
  L.v = 1;
  L.pts = Math.max(0, Math.round(num(L.pts, 0)));
  L.hist = (Array.isArray(L.hist) ? L.hist : []).filter(function (h) { return h && typeof h === 'object' && Array.isArray(h.rows); }).slice(-30).map(function (h) {
    return { g: Math.max(1, Math.round(num(h.g, 1))), k: ['main', 'gen', 'retro'].indexOf(h.k) >= 0 ? h.k : 'gen', rows: h.rows.filter(function (r) { return Array.isArray(r) && typeof r[0] === 'string'; }).map(function (r) { return [r[0], Math.round(num(r[1], 0)), Math.round(num(r[2], 0))]; }), tot: Math.round(num(h.tot, 0)), p0: Math.max(0, Math.round(num(h.p0, 0))), p1: Math.max(0, Math.round(num(h.p1, 0))) };
  });

  var retired = (Array.isArray(L.picks) ? L.picks : []).slice(0,40).filter(function (k) { return k === 'coffin' || k === 'call'; }).length;
  L.picks = (Array.isArray(L.picks) ? L.picks : []).filter(function (k) { return own(DS.LG_BOON, k); }).slice(0, 40);
  L.pend = (Array.isArray(L.pend) ? L.pend : []).filter(function (i) { return i >= 0 && i < L.hist.length; });
  var d = L.don; if (!d || typeof d !== 'object') d = L.don = {}; d.g = Math.max(1, Math.round(num(d.g, 1))); d.gold = Math.max(0, Math.round(num(d.gold, 0))); d.pts = Math.max(0, Math.round(num(d.pts, 0)));
  L.ovx = Math.max(0, num(L.ovx, 0)); L.brk = Math.max(0, Math.round(num(L.brk, 0))); L.brkT = Math.max(L.brk, Math.round(num(L.brkT, 0)));
  L.gens = Math.max(0, Math.round(num(L.gens, 0)));


  var owe0 = Math.round(num(L.owe, 0)) + retired;
  if (L.bon == null) { L.bon = Math.max(0, Math.min(40, L.gens - DS.lgSteps(L.pts))); owe0 += L.bon; }
  L.bon = Math.max(0, Math.min(40, Math.round(num(L.bon, 0))));
  L.owe = Math.max(0, Math.min(DS.lgSteps(L.pts) + L.bon - L.picks.length, 40 - L.picks.length, owe0));
  if (L.s1 !== 1) delete L.s1;
  if (L.att && !(typeof L.att === 'object' && +L.att.g >= 2 && +L.att.id >= 1 && +L.att.n >= 0)) delete L.att;
  if (fresh && DS.egOn && DS.egOn(s)) lgRetro(s);      // 맺음을 이미 본 옛 저장: 지난 세대들을 한 번에 센다
  syncHouses(s);
  return s;
};
function LG(s) { if (!s.lg || typeof s.lg !== 'object') DS.lgFix(s); return s.lg; }

DS.lgRank = function (pts) { if (pts && typeof pts === 'object') pts = pts.lg ? pts.lg.pts : 0; var R = DS.LG.ranks, r = 0; for (var i = 0; i < R.length; i++) if (pts >= R[i].at) r = i; return r; };
DS.lgStars = function (pts) { var top = DS.LG.ranks[DS.LG.ranks.length - 1].at; return pts >= top ? Math.floor((pts - top) / DS.LG.star) : 0; };
DS.lgSteps = function (pts) { return DS.lgRank(pts) + DS.lgStars(pts); };      // 지금까지 받을 가호 수
DS.lgRankOf = function (s) { return s && s.lg ? DS.lgRank(s.lg.pts) : 0; };
DS.lgRankName = function (pts) { var r = DS.lgRank(pts), st = DS.lgStars(pts); return DS.LG.ranks[r].n + (st ? ' ' + '◆'.repeat(Math.min(5, st)) + (st > 5 ? st : '') : ''); };
DS.lgNext = function (pts) { var R = DS.LG.ranks, r = DS.lgRank(pts); if (r < R.length - 1) return { n: R[r + 1].n, at: R[r + 1].at, from: R[r].at }; var top = R[R.length - 1].at, st = DS.lgStars(pts); return { n: '별 ' + (st + 1), at: top + (st + 1) * DS.LG.star, from: top + st * DS.LG.star }; };
DS.lgGen = function (s) { return s && s.eg ? Math.max(1, s.eg.gen || 1) : 1; };
DS.lgCount = function (s, k) { s = S(s); if (!s || !s.lg) return 0; var n = 0; s.lg.picks.forEach(function (x) { if (x === k) n++; }); return n; };
DS.lgVal = function (s, k) { return DS.lgCount(s, k) * ((DS.LG_BOON[k] || {}).v || 0); };      // 쌓인 몫 (3, 6, 9 …)
DS.lgMul = function (s, k) { return OFF ? 1 : 1 + DS.lgVal(s, k) / 100; };      // 다른 팀이 쓸 손잡이 (예: 필살기 충전 × DS.lgMul(null, 'ult'))
DS.lgTitle = function (s) { s = S(s); var n = s && s.lg ? s.lg.gens : 0, U = DS.LG_UNLOCK; if (!n) return ''; var u = U[Math.min(n, U.length - 1)]; return (u && u.ttl) || ''; };


var ROW_N = { scn: '깬 장', boss: '쓰러뜨린 우두머리', king: '어스름의 왕', head: '살아남은 가주', kid: '태어난 아이', name: '지킨 이름', brk: '한계 돌파', don: '가문에 바친 재물', lost: '싸우다 잃은 사람' };
DS.LG_ROW = ROW_N;
function logs(s) { return (s.lin && s.lin.log) || []; }
function bossN(ids) { var n = 0; ids.forEach(function (id) { var b = DS.scn && DS.scn(id); if (b && b.boss && id !== DS.SCENARIOS.length) n++; }); return n; }
function headsAlive(s) {
  var n = 0; DS.charList(s).forEach(function (ch) { if (ch.vac || ch.down) return; if (ch.id === s.hero || !DS.bearer || DS.bearer(s, ch)) n++; });
  return n;
}
function since(s, t0, t) { var n = 0; logs(s).forEach(function (e) { if (e && e.t === t && (e.tm || 0) >= t0 && (t !== 'death' || !(e.x && /천수/.test(e.x.why || '')))) n++; }); return n; }



function lostSince(s, t0) {
  var n = since(s, t0, 'death'), P = (s.lin && s.lin.P) || {}, last = 0, dead = {};
  logs(s).forEach(function (e) { if (e && e.t === 'death' && P[e.a] && P[e.a].snap && P[e.a].snap.id) dead[P[e.a].snap.id] = 1; });      // 8.1.0: 7.10.2 에서 이어지지 않은 채 남은 기록도 부대원 번호로 알아본다
  (s.fallen || []).forEach(function (f) {
    if (!f || typeof f !== 'object') return;
    var p = f.pid && P[f.pid], tm = f.tm != null && isFinite(+f.tm) ? +f.tm : p && p.d && p.d.tm != null ? +p.d.tm : null;
    if (tm != null) last = tm; else tm = last;
    if ((p && p.d) || (f.id && dead[f.id]) || /천수/.test(f.why || '')) return;      // 가계 기록에 죽음이 적혔으면 위에서 셌다 · 천수는 잃은 것이 아니다
    if (tm >= t0) n++;
  });
  return n;
}
DS.lgLost = lostSince;

DS.lgRows = function (s, g, k, gens) {
  var P = DS.LG.pt, L = LG(s), e = s.eg || {}, t0 = k === 'gen' ? (e.t0 || 0) : 0, many = k === 'retro' ? Math.max(1, gens || 1) : 1, rows = [];

  var ids = DS.SCENARIOS.filter(function (x) { return k !== 'gen' || !!(e.c && e.c[x.id]); }).map(function (x) { return x.id; });
  var nScn = ids.length * many;
  rows.push(['scn', nScn, nScn * P.scn]);
  var nb = bossN(ids) * many; rows.push(['boss', nb, nb * P.boss]);
  rows.push(['king', many, many * P.king]);
  var hd = headsAlive(s); rows.push(['head', hd, hd * P.head]);
  var kid = Math.min(DS.LG.kidMax * many, since(s, t0, 'birth')); rows.push(['kid', kid, kid * P.kid]);
  var bk = Math.min(DS.LG.brkMax * many, L.brk); if (bk) rows.push(['brk', bk, bk * P.brk]);
  if (L.don.pts) rows.push(['don', L.don.gold, L.don.pts]);
  var lost = lostSince(s, t0); rows.push(['lost', lost, Math.max(DS.LG.lostMin * many, lost * P.lost)]);
  return rows;
};

DS.lgSettle = function (s, g, k, gens) {
  var L = LG(s), rows = DS.lgRows(s, g, k, gens), tot = 0;
  rows.forEach(function (r) { tot += r[2]; });
  tot = Math.max(0, tot);
  var p0 = L.pts, p1 = p0 + tot, before = DS.lgSteps(p0), after = DS.lgSteps(p1);
  L.pts = p1; var up = Math.max(0, after - before), give = k === 'retro' ? up : Math.max(1, up);      // 2.15.1: 세대를 끝낼 때마다 적어도 하나
  L.bon = (L.bon || 0) + (give - up); L.owe += give;
  L.brk = 0; L.don.pts = 0; L.don.gold = 0;
  L.gens += k === 'retro' ? Math.max(1, gens || 1) : 1;
  if (k === 'main') L.s1 = 1;
  var h = { g: g, k: k, rows: rows, tot: tot, p0: p0, p1: p1 };
  L.hist.push(h); if (L.hist.length > 30) { L.hist.shift(); L.pend = L.pend.map(function (i) { return i - 1; }).filter(function (i) { return i >= 0; }); }
  L.pend.push(L.hist.length - 1);
  syncHouses(s);
  return h;
};
function lgRetro(s) {
  var e = s.eg || {}, gens = 1 + ((e.hist && e.hist.length) || 0);
  DS.lgSettle(s, Math.max(1, (e.gen || 1) - (e.on ? 1 : 0)), 'retro', gens);
}

DS.lgOffer = function (s) {
  var L = LG(s); if (!(L.owe > 0)) return [];
  var pool = Object.keys(DS.LG_BOON).filter(function (k) {
    var B = DS.LG_BOON[k]; if (B.need && !B.need()) return false;
    if (DS.lgCount(s, k) >= DS.LG.boonMax) return false;
    return true;
  });
  var seed = ((s.eg && s.eg.seed) || 7) + L.picks.length * 977, out = [], i;
  for (i = pool.length - 1; i > 0; i--) { var j = Math.floor(h2(seed, i, 3301) * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  for (i = 0; i < pool.length && out.length < 3; i++) out.push(pool[i]);
  return out;
};
DS.lgPick = function (s, k) {
  var L = LG(s); if (!(L.owe > 0) || DS.lgOffer(s).indexOf(k) < 0) return false;
  L.picks.push(k); L.owe--;
  return true;
};
DS.lgAutoPick = function (s) { var n = 0; while (LG(s).owe > 0 && n < 20) { var o = DS.lgOffer(s); if (!o.length || !DS.lgPick(s, o[0])) break; n++; } return n; };

DS.lgDonateLeft = function (s) { var L = LG(s), g = DS.lgGen(s); if (L.don.g !== g) { L.don.g = g; L.don.used = 0; } return Math.max(0, DS.LG.don.cap - (L.don.used || 0)); };
DS.lgCanDonate = function (s) {
  if (!(DS.egOn && DS.egOn(s))) return { ok: false, why: '32번 맺음을 본 뒤에 바칠 수 있다' };
  if (DS.lgDonateLeft(s) <= 0) return { ok: false, why: '이번 대에는 더 바칠 수 없다' };
  if ((s.gold || 0) < DS.LG.don.step) return { ok: false, why: '골드가 모자란다' };
  return { ok: true, why: '' };
};
DS.lgDonate = function (s) {
  var c = DS.lgCanDonate(s); if (!c.ok) return c;
  var D = DS.LG.don, L = LG(s), p = Math.min(DS.lgDonateLeft(s), Math.round(D.step / D.per));
  s.gold -= D.step; L.don.gold += D.step; L.don.pts += p; L.don.used = (L.don.used || 0) + p;
  return { ok: true, p: p, left: DS.lgDonateLeft(s) };
};


var GH0 = null;
function syncHouses(s) {
  if (!DS.GRAND_HOUSES) return;
  if (!GH0) GH0 = DS.GRAND_HOUSES.slice();
  var n = s && s.lg ? s.lg.gens : 0, add = [];
  for (var i = 1; i <= n && i < DS.LG_UNLOCK.length; i++) if (DS.LG_UNLOCK[i] && DS.LG_UNLOCK[i].house) add.push(DS.LG_UNLOCK[i].house);
  DS.GRAND_HOUSES.length = 0; GH0.concat(add).forEach(function (x) { DS.GRAND_HOUSES.push(x); });
}
DS.lgHouses = function (s) { var n = s && s.lg ? s.lg.gens : 0, out = []; for (var i = 1; i < DS.LG_UNLOCK.length; i++) { var u = DS.LG_UNLOCK[i]; if (u && u.house) out.push({ n: u.house[0], d: u.house[1], at: i, open: i <= n }); } return out; };


var fx0 = DS.fixSave;
if (fx0) DS.fixSave = function (s) { var r = fx0(s); if (r) { DS.lgFix(r); cur = r; } return r; };
var nw0 = DS.newSave;
if (nw0) DS.newSave = function (a, b) { var s = nw0(a, b); if (GH0 && DS.GRAND_HOUSES) { DS.GRAND_HOUSES.length = 0; GH0.forEach(function (x) { DS.GRAND_HOUSES.push(x); }); } cur = s; return s; };      // lg 는 만들지 않는다 (fixSave 가 기본값을 옮겨 담을 때 옛 저장의 「처음」을 가리지 않게) — LG() 가 처음 부를 때 채운다

var ac0 = DS.applyClear;
if (ac0) DS.applyClear = function (save, s) {
  var first = s && !s.gen && !s.pit && !(save.cleared && save.cleared[s.id]);
  var out = ac0(save, s);
  var main = first && !save.openedAt30 && !DS.SCENARIOS.some(function (c) { return !save.cleared[c.id]; });      // 2.14.0: 32번을 처음 깬 때가 아니라 서른 판을 모두 끝낸 때 (순서가 풀렸다)
  try {
    var L = LG(save);
    if (L.att && s && L.att.id === s.id) delete L.att;
    if (main && !L.s1) out.lg = DS.lgSettle(save, 1, 'main');

  } catch (x) { if (DS.DEBUG) throw x; }
  return out;
};

DS.lgTwists = function (g) { return DS.LG_TWIST.filter(function (t) { return g >= t.g; }); };
DS.lgKingHp = function (g) { return g >= 4 ? Math.min(0.3, 0.08 + 0.04 * (g - 4)) : 0; };      // 4대 +8%, 대마다 +4%, 많아야 +30%
DS.lgFoe = function (s) { return Math.min(DS.LG.foeMax, DS.LG.foe * DS.lgRankOf(s)); };
var esc0 = DS.egScn;
if (esc0) DS.egScn = function (n, g, save) {
  var sc = esc0(n, g, save); if (!sc) return sc;
  var sv = S(save), f = sv ? DS.lgFoe(sv) : 0;
  if (f > 0 && n !== DS.SCENARIOS.length && DS.EG) {      // 32번은 등급 대신 왕의 비틀기가 세기를 맡는다
    var C = DS.EG, gm = Math.min(C.cap, 1 + C.step * (g - 1)), gm2 = Math.min(C.cap, gm * (1 + f));
    if (gm2 > gm) { sc.diff = sc.diff * gm2 / gm; sc.lgFoe = gm2 / gm - 1; }
  }
  if (n === DS.SCENARIOS.length && g >= 2) {
    var tw = DS.lgTwists(g), nw = tw[tw.length - 1];
    sc.lgTw = g;
    if (nw && save) {
      var all = tw.map(function (t) { return t.k === 'hp' ? t.sh + ' (체력 +' + Math.round(DS.lgKingHp(g) * 100) + '%)' : t.sh; });
      sc.intro = (sc.intro || []).concat([{ w: '어스름의 왕', t: nw.say, c: 'duskking' }, '이번 대의 왕은 ' + all.join(', ') + '.']);
    }
  }
  return sc;
};

if (DS.SKILLS && DS.SKILLS.b_sumGhost && !DS.SKILLS.lg_shade) { DS.SKILLS.lg_shade = JSON.parse(JSON.stringify(DS.SKILLS.b_sumGhost)); DS.SKILLS.lg_shade.name = '그림자 부름'; DS.SKILLS.lg_shade.cap = 2; DS.SKILLS.lg_shade.cd = 24; DS.SKILLS.lg_shade.eff[0].n = 1; }
var bs0 = DS.buildScenario;


DS.lgTries = function (s, sc) { var A = s && s.lg && s.lg.att; return A && sc && A.g === sc.gen && A.id === sc.id ? A.n : 0; };
DS.lgActTwists = function (g, tries) { var tw = DS.lgTwists(g); if (tries >= 3) return tw.filter(function (t) { return t.k === 'gate'; }); if (tries >= 2) return tw.slice(0, -1); return tw; };
if (bs0) DS.buildScenario = function (s, a, b, c) {
  var tries = 0, sv0 = S();
  if (s && s.gen >= 2 && !s.pit && sv0 && sv0.lg) {
    var A = sv0.lg.att; if (!A || A.g !== s.gen || A.id !== s.id) A = sv0.lg.att = { g: s.gen, id: s.id, n: 0 };
    A.n++; tries = A.n;
    if (tries >= 2 && s.lgFoe) { var s2 = {}; for (var k in s) s2[k] = s[k]; s2.diff = s.diff / (1 + s.lgFoe); s = s2; }
  }
  var r = bs0(s, a, b, c);
  if (!r || !s || !(s.gen >= 2) || s.boss !== 'herald' || !r.mk) return r;
  var g = s.gen, mk0 = r.mk;
  r.mk = function (t, o) {
    var u = mk0(t, o);
    if (u && o && o.boss === 'duskking') {
      var sk = (u.skills || []).slice(), tw = {}; DS.lgActTwists(g, tries).forEach(function (t) { tw[t.k] = 1; });
      if (tw.gate) u.finMore = 1;      // 2.9 마지막 싸움: 문이 열릴 때 쏟아지는 어스름이 한 몫 더 (final.js)
      if (tw.sum && sk.indexOf('lg_shade') < 0 && DS.SKILLS.lg_shade) sk.push('lg_shade');
      if (tw.curse && sk.indexOf('b_curse') < 0 && DS.SKILLS.b_curse) sk.push('b_curse');
      var hp = tw.hp ? DS.lgKingHp(g) : 0; if (hp) { u.hp = u.mhp = Math.round((u.mhp || u.hp) * (1 + hp)); }
      if (tw.spd && u.spd) u.spd = u.spd * 1.06;
      u.skills = sk;
    }
    return u;
  };
  return r;
};

var cs0 = DS.cmdSpec;
if (cs0) DS.cmdSpec = function (ch, hero, who) {
  var u = cs0.apply(this, arguments); if (OFF || !u) return u;
  var s = S(), a = DS.lgVal(s, 'hp'), b = DS.lgVal(s, 'spd');
  if (a) { u.hp = Math.round(u.hp * (1 + a / 100)); u.mhp = Math.round((u.mhp || u.hp) * (1 + a / 100)); if (u.hp > u.mhp) u.hp = u.mhp; }
  if (b && u.spd) u.spd = u.spd * (1 + b / 100);
  ultUp(u, s);
  return u;
};
var ms0 = DS.mercSpec;
if (ms0) DS.mercSpec = function (ch, m) {
  var u = ms0.apply(this, arguments); if (OFF || !u) return u;
  var s = S(), a = DS.lgVal(s, 'atk'), b = DS.lgVal(s, 'spd');
  if (a) { u.atk = Math.round(u.atk * (1 + a / 100)); u.mag = Math.round(u.mag * (1 + a / 100)); }
  if (b && u.spd) u.spd = u.spd * (1 + b / 100);
  ultUp(u, s);
  return u;
};

function ultUp(u, s) { var v = DS.lgVal(s, 'ult'); if (v && u.ult) u.ultR = (u.ultR || 1) * (1 + v / 100); }

function boonTail(s, ks) { return ks.filter(function (k) { return DS.lgVal(s, k); }).map(function (k) { var B = DS.LG_BOON[k]; return B.n + ' +' + DS.lgVal(s, k) + '%'; }).join(', '); }
function partsWrap(f0, ks) {
  return function (s, ch, x) {
    var sv = S(s); if (!sv || !ks.some(function (k) { return DS.lgVal(sv, k); })) return f0.apply(this, arguments);
    OFF++; var r; try { r = f0.apply(this, arguments); } finally { OFF--; }
    if (!r) return r;
    var full = ks[0] === 'hp' ? (DS.flagPower(s, ch, x || (ch.id === s.hero ? ch.ps : null)) || r.total) : DS.power(DS.mercSpec(ch, x));
    r.rows.push({ k: 'legacy', lb: '가문의 유산', n: full - r.total, t: boonTail(sv, ks) }); r.total = full;
    return r;
  };
}
if (DS.powerParts) DS.powerParts = partsWrap(DS.powerParts, ['hp', 'spd']);
if (DS.mercParts) DS.mercParts = partsWrap(DS.mercParts, ['atk', 'spd']);

var pm0 = DS.pullMerc;
if (pm0) DS.pullMerc = function (save, rnd, minG) {
  var m = pm0.apply(this, arguments), v = DS.lgVal(save, 'grade');
  if (v && m && m.g === 1 && DS.GRADES[1] && DS.GRADES[1].p > 0 && (rnd || Math.random)() * DS.GRADES[1].p < v) m.g = 2;
  return m;
};
var rh0 = DS.recruitHero;      // 2.2.0: 영웅 모집에도 같은 가호
if (rh0) DS.recruitHero = function (save, rnd) {
  var r = rh0.apply(this, arguments), v = DS.lgVal(save, 'grade');
  if (v && r && r.m && r.m.g === 1 && DS.GRADES[1] && DS.GRADES[1].p > 0 && (rnd || Math.random)() * DS.GRADES[1].p < v) { r.m.g = 2; r.g = 2; }
  return r;
};

var lby0 = DS.linBirthYear, lbp0 = DS.linBirthP, bornS = null;
if (lby0) DS.linBirthYear = function (s, rnd) { bornS = s; try { return lby0.apply(this, arguments); } finally { bornS = null; } };
if (lbp0) DS.linBirthP = function (yr, kids) { var p = lbp0.apply(this, arguments), v = DS.lgVal(bornS || S(), 'birth'); return v ? p * (1 + v / 100) : p; };

var en0 = DS.enhance, er0 = DS.enhRate;
function enhAdd(r, v) { return r > 0 ? Math.min(95, r + v) : r; }
if (en0) DS.enhance = function (save) {
  var v = DS.lgVal(save, 'enh'); if (!v || !DS.ENH) return en0.apply(this, arguments);
  var R = DS.ENH.rate, N = DS.ENH.rateN, up = function (x) { return enhAdd(x, v); }; DS.ENH.rate = R.map(up); DS.ENH.rateN = N.map(function (x, i) { return i > DS.ENH.big.from ? Math.min(Math.max(x, DS.ENH.big.top), up(x)) : up(x); });      // 8.9.86: +21 부터는 가호를 더해도 상한을 넘지 않는다
  try { return en0.apply(this, arguments); } finally { DS.ENH.rate = R; DS.ENH.rateN = N; }
};
if (er0) DS.enhRate = function (g) { var r = er0.apply(this, arguments), v = g && g.pouch ? 0 : DS.lgVal(null, 'enh'); return v ? (DS.enhBig && DS.enhBig(g) ? Math.min(Math.max(r, DS.ENH.big.top), enhAdd(r, v)) : enhAdd(r, v)) : r; };

var ha0 = DS.hAdd;      // r42: 공훈은 가문의 것 — 가호는 가문 공훈이 쌓이는 몫에
if (ha0) DS.hAdd = function (s, ch, pts) { var v = DS.lgVal(s, 'merit'); return ha0.call(this, s, ch, v && pts > 0 ? pts * (1 + v / 100) : pts); };

var sg0 = DS.scnGold;
if (sg0) DS.scnGold = function (sc) { var g = sg0.apply(this, arguments), v = DS.lgVal(null, 'gold'); return v ? Math.round(g * (1 + v / 100)) : g; };

var ge0 = DS.gainExp;
if (ge0) DS.gainExp = function (save, amount, eL) {
  var L = save && save.lg, v = DS.lgVal(save, 'exp');
  if (v) amount = amount * (1 + v / 100);
  if (L && DS.capL && DS.egOn && DS.egOn(save)) {
    var add = 0;
    (DS.persons ? DS.persons(save) : []).forEach(function (q) {      // r42: 레벨 100 에 닿은 사람마다
      if (DS.pL(q.who) < (DS.ascOk && DS.ascOk(q.who) ? 110 : 100) || q.role === 'bench' || q.role === 'sb' || !q.dep) return;
      add += amount * DS.BAL.exp / (q.role === 'kin' ? 3 : 1);      // 2.2.0: 가주·맹주는 가문 하나의 몫, 가문원은 셋에 하나 (옛: 가솔까지 셋으로 나눴다)
    });
    if (add > 0) {
      var need = DS.expNeed(100) * DS.LG.brkNeed; L.ovx += add;
      while (L.ovx >= need) { L.ovx -= need; L.brk++; L.brkT++; if (DS.lgOnBreak) { try { DS.lgOnBreak(save, L.brkT); } catch (x) {} } }
    }
  }
  return ge0.call(this, save, amount, eL);
};

if (DS.Sim && DS.Sim.prototype && DS.Sim.prototype.useItem && DS.Sim.prototype.heal) (function () {
  var SP = DS.Sim.prototype, ui0 = SP.useItem, he0 = SP.heal;
  SP.useItem = function (u, key) { var v = key === 'herb' ? DS.lgVal(null, 'herb') : 0; this._lgH = v ? 1 + v / 100 : 0; try { return ui0.apply(this, arguments); } finally { this._lgH = 0; } };
  SP.heal = function (v, amt) { if (this._lgH && v && v.side === 'ally') { var a = Array.prototype.slice.call(arguments); a[1] = amt * this._lgH; return he0.apply(this, a); } return he0.apply(this, arguments); };
})();


var FRAME = [null, { c: '#b8743a', hi: '#e9a865', w: 1.6 }, { c: '#c9d3de', hi: '#ffffff', w: 1.8 }, { c: '#e8bb45', hi: '#fff0b0', w: 2.1 }, { c: 'url(#lgJw)', hi: '#ffffff', w: 2.3 }];
DS.LG_FRAME = ['', '동', '은', '금', '보석'];
var SHIELD = 'M5 5H27V15.5C27 22.5 22 27.5 16 30.5C10 27.5 5 22.5 5 15.5Z';
var ROUND = 'M16 3.5C21 3.5 27 5 27 5V15.5C27 22.5 22 27.5 16 30.5C10 27.5 5 22.5 5 15.5V5S11 3.5 16 3.5Z';
function frameSvg(f, fused) {
  var F = FRAME[f]; if (!F) return '';
  var sh = fused ? ROUND : SHIELD, g = '';
  if (f === 4) g += '<defs><linearGradient id="lgJw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef0ff"/><stop offset=".35" stop-color="#b88af0"/><stop offset=".65" stop-color="#ff8fb8"/><stop offset="1" stop-color="#f6cf57"/></linearGradient></defs>';
  g += '<g class="lgfr lgf' + f + '"><path d="' + sh + '" fill="none" stroke="#0b0907" stroke-width="' + (F.w + 2) + '" stroke-linejoin="round"/>';
  g += '<path d="' + sh + '" fill="none" stroke="' + F.c + '" stroke-width="' + F.w + '" stroke-linejoin="round"/>';
  if (f >= 2) g += '<path d="' + sh + '" fill="none" stroke="' + F.hi + '" stroke-width=".5" stroke-linejoin="round" opacity=".7" transform="translate(16 16.6) scale(.9) translate(-16 -16.6)"/>';
  if (f >= 3) { var gem = f === 4 ? ['#7ef0ff', '#ff8fb8', '#b88af0'] : ['#fff0b0', '#fff0b0', '#fff0b0']; [[5, 5], [27, 5], [16, 30.5]].forEach(function (p, i) { g += '<path d="M' + p[0] + ' ' + (p[1] - 1.9) + 'L' + (p[0] + 1.9) + ' ' + p[1] + 'L' + p[0] + ' ' + (p[1] + 1.9) + 'L' + (p[0] - 1.9) + ' ' + p[1] + 'Z" fill="' + gem[i] + '" stroke="#0b0907" stroke-width=".7"/>'; }); }
  if (f === 4) g += '<path class="lgglint" d="M8 6L11 6L6.5 14L5.5 12Z" fill="#fff" opacity=".0"/>';
  return g + '</g>';
}
var hc0 = DS.houseCrest, hcache = {};
if (hc0) DS.houseCrest = function (cls, size, opt) {
  var f = opt && opt.frame | 0; if (!f || !FRAME[f]) return hc0.apply(this, arguments);
  var o = {}; for (var k in opt) if (k !== 'frame') o[k] = opt[k];
  o.cls = ((o.cls || '') + ' lgc lgc' + f).trim();
  var key = cls + '|' + size + '|' + JSON.stringify(o) + '|' + f; if (hcache[key]) return hcache[key];
  var svg = hc0(cls, size, o), fused = !!(DS.CLASSES && DS.CLASSES[cls] && DS.CLASSES[cls].master), at = svg.indexOf('<path d="M16 6.4V29');
  var out = at > 0 ? svg.slice(0, at) + frameSvg(f, fused) + svg.slice(at) : svg.replace('</svg>', frameSvg(f, fused) + '</svg>');
  hcache[key] = out; return out;
};
var hco0 = DS.houseCrestOf;
if (hco0) DS.houseCrestOf = function (s, ch, size, opt) {
  var sv = s || (DS.G && DS.G.save);
  if (ch && sv && ch.id === sv.hero && sv.lg && !(opt && opt.frame != null)) { var f = DS.LG.ranks[DS.lgRank(sv.lg.pts)].f; if (f) { var o = {}; for (var k in (opt || {})) o[k] = opt[k]; o.frame = f; return hco0(s, ch, size, o); } }
  return hco0.apply(this, arguments);
};
DS.lgCrest = function (s, size, f) { var h = s && s.chars && s.chars[s.hero]; if (!h || !DS.houseCrestOf) return ''; return DS.houseCrestOf(s, h, size, f == null ? null : { frame: f }); };


var U = DS.ui;
if (!U || typeof document === 'undefined') return;
var G = DS.G, esc = U.esc;
function sv() { return G.save; }
function fmt(n) { n = Math.round(n || 0); return (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function calm() { return !!(U.calm && U.calm()); }
function sfx(n) { try { DS.Audio.sfx(n); } catch (x) {} }
function persist() { try { U.persist(); } catch (x) {} }
DS.lgBadge = function (s) { s = s || sv(); if (!s || !(DS.egOn && DS.egOn(s))) return ''; return '<i class="lgxgen num" title="' + DS.lgGen(s) + '대째">' + DS.lgGen(s) + '대째</i>'; };
function boonLine(k, n) { var B = DS.LG_BOON[k]; return B.d.replace('{v}', String(B.v * (n || 1))); }
function rowDesc(r) {
  var P = DS.LG.pt;
  switch (r[0]) {
    case 'scn': return r[1] + '판';
    case 'boss': return r[1] + '명';
    case 'king': return r[1] > 1 ? r[1] + '번 문을 닫았다' : '문을 닫았다';
    case 'head': return '깃발 ' + r[1] + '개가 서 있다';
    case 'kid': return r[1] ? r[1] + '명' : '없음';
    case 'name': return r[1] ? r[1] + '명을 지켰다' : '없음';
    case 'brk': return r[1] + '번';
    case 'don': return fmt(r[1]) + '골드';
    case 'lost': return r[1] ? r[1] + '명' + (r[2] > r[1] * P.lost ? ' (많아야 ' + fmt(r[2]) + ')' : '') : '없음';
  }
  return '';
}
function head(h) { return h.k === 'main' ? '1대째의 맺음' : h.k === 'retro' ? '지난 세대들의 위업' : h.g + '대째의 장을 마치며'; }

DS.lgCeremony = function (s, idx, cb) {
  s = s || sv(); var L = LG(s), h = L.hist[idx]; if (!h) { if (cb) cb(); return null; }
  var r0 = DS.lgRank(h.p0), r1 = DS.lgRank(h.p1), st0 = DS.lgStars(h.p0), st1 = DS.lgStars(h.p1), up = r1 > r0 || st1 > st0, f0 = DS.LG.ranks[r0].f, f1 = DS.LG.ranks[r1].f;
  var nx0 = DS.lgNext(h.p0);
  var rows = h.rows.map(function (r, i) { return '<li class="lgxr' + (r[2] < 0 ? ' neg' : '') + '" data-i="' + i + '"><span class="l"><b>' + esc(ROW_N[r[0]] || r[0]) + '</b><small>' + esc(rowDesc(r)) + '</small></span><b class="v num">0</b></li>'; }).join('');
  var o = U.overlay('<div class="lgx lgxcer"><p class="eyebrow">' + esc(head(h)) + '</p><div class="lgxcr">' + DS.lgCrest(s, 60, f0) + '<i class="lgxflash"></i></div><h2>가문의 위업</h2>' +
    '<p class="lgxhn">' + esc(DS.allyFull ? DS.allyFull(s) : DS.houseName(s)) + ', <b class="lgxrk">' + esc(DS.lgRankName(h.p0)) + '</b></p><ul class="lgxrows">' + rows + '</ul>' +
    '<div class="lgxtot"><span>이번 대의 위업</span><b class="num">0</b></div>' +
    '<div class="lgxsum"><span class="lgxbar"><i style="width:' + barW(h.p0, nx0) + '%"></i></span><small class="num">누계 ' + fmt(h.p0) + '</small></div>' +
    '<div class="lgxup" hidden><p class="eyebrow">가문의 등급이 올랐다</p><h3>' + esc(DS.lgRankName(h.p1)) + '</h3><p>' + esc(DS.LG.ranks[r1].line) + '</p></div>' +
    '<button class="btn gold wide" id="lgxGo">' + (up ? '가호를 고른다' : '계속') + '</button></div>', 'modal center lgxov');
  o.classList.add('nodismiss');
  var box = o.querySelector('.lgx'), lis = o.querySelectorAll('.lgxr'), tm = [], done = false, go = o.querySelector('#lgxGo');
  go.disabled = true;
  function later(f, ms) { tm.push(setTimeout(f, ms)); }
  function count(el, to, ms) {
    if (calm() || !to) { el.textContent = (to > 0 ? '+' : '') + fmt(to); return; }
    var t0 = performance.now(), last = -1;
    (function f(now) { if (!el.isConnected || done) return; var p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3), v = Math.round(to * e); el.textContent = (to > 0 ? '+' : '') + fmt(v); var q = Math.floor(p * 6); if (q !== last && p < 1) { last = q; sfx('coinTick'); } if (p < 1) requestAnimationFrame(f); })(t0);
  }
  function finish() {
    if (done) return; done = true; tm.forEach(clearTimeout);
    lis.forEach(function (li, i) { li.classList.add('in'); li.querySelector('.v').textContent = (h.rows[i][2] > 0 ? '+' : '') + fmt(h.rows[i][2]); });
    o.querySelector('.lgxtot b').textContent = '+' + fmt(h.tot); o.querySelector('.lgxtot').classList.add('in');
    var nx = DS.lgNext(h.p1); o.querySelector('.lgxbar i').style.width = barW(h.p1, nx) + '%';
    o.querySelector('.lgxsum small').textContent = '누계 ' + fmt(h.p0) + ' → ' + fmt(h.p1) + ', ' + nx.n + '까지 ' + fmt(nx.at - h.p1);
    if (up) {
      box.classList.add('up'); o.querySelector('.lgxup').hidden = false; o.querySelector('.lgxrk').textContent = DS.lgRankName(h.p1);
      o.querySelector('.lgxcr').innerHTML = DS.lgCrest(s, 60, f1) + '<i class="lgxflash"></i>';
      sfx(r1 > r0 ? 'fuse' : 'promo'); if (U.haptic) U.haptic([30, 60, 30]);
    } else sfx('coinLand');
    go.disabled = false; setTimeout(toEnd, 60);
  }
  var step = calm() ? 0 : 420;
  var sh = o.querySelector('.sheet'); function toEnd() { if (sh && sh.scrollHeight > sh.clientHeight) sh.scrollTo ? sh.scrollTo({ top: sh.scrollHeight, behavior: calm() ? 'auto' : 'smooth' }) : (sh.scrollTop = sh.scrollHeight); }
  lis.forEach(function (li, i) { later(function () { li.classList.add('in'); count(li.querySelector('.v'), h.rows[i][2], 520); if (i >= 5) toEnd(); }, 300 + i * step); });
  later(function () { var t = o.querySelector('.lgxtot'); t.classList.add('in'); count(t.querySelector('b'), h.tot, 900); sfx('swell'); }, 300 + lis.length * step + 200);
  later(function () { o.querySelector('.lgxbar i').style.width = barW(h.p1, DS.lgNext(h.p1)) + '%'; }, 300 + lis.length * step + 1100);
  later(finish, 300 + lis.length * step + 1900);
  box.addEventListener('click', function (e) { if (!done && !e.target.closest('#lgxGo')) finish(); });
  go.addEventListener('click', function () {
    if (!done) { finish(); return; }
    U.A('ok'); var i = L.pend.indexOf(idx); if (i >= 0) L.pend.splice(i, 1); persist(); o.close();
    if (L.owe > 0) DS.lgPickOpen(s, cb); else if (cb) cb();
  });
  return o;
};
function barW(p, nx) { return Math.max(0, Math.min(100, (p - nx.from) / Math.max(1, nx.at - nx.from) * 100)).toFixed(1); }

DS.lgPickOpen = function (s, cb) {
  s = s || sv(); var L = LG(s), offer = DS.lgOffer(s); if (!offer.length) { L.owe = 0; persist(); if (cb) cb(); return null; }
  var nm = DS.lgRankName(L.pts), pick = null;
  var cards = offer.map(function (k) { var B = DS.LG_BOON[k], n = DS.lgCount(s, k); return '<button class="lgxb" data-lgb="' + k + '"><b>' + esc(B.n) + '</b><span>' + esc(boonLine(k, 1)) + '</span>' + (n ? '<em>지금 +' + B.v * n + B.u + ' → +' + B.v * (n + 1) + B.u + '</em>' : '<em>처음 받는 가호</em>') + '<small>' + esc(B.line) + '</small></button>'; }).join('');
  var o = U.overlay('<div class="lgx lgxpick"><p class="eyebrow">' + esc(nm) + (L.owe > 1 ? ', 남은 가호 ' + L.owe : '') + '</p><div class="lgxcr sm">' + DS.lgCrest(s, 52) + '</div><h2>가호를 하나 고른다</h2><p class="dim">고른 가호는 대를 넘어 이어진다.</p><div class="lgxbs">' + cards + '</div>' +
    '<button class="btn gold wide" id="lgxTake" disabled>가호를 받는다</button></div>', 'modal center lgxov');
  o.classList.add('nodismiss');
  var take = o.querySelector('#lgxTake');
  o.querySelectorAll('[data-lgb]').forEach(function (b) { b.addEventListener('click', function () { U.A('tap'); pick = b.dataset.lgb; o.querySelectorAll('[data-lgb]').forEach(function (x) { x.classList.toggle('on', x === b); }); take.disabled = false; take.textContent = '「' + DS.LG_BOON[pick].n + '」을 받는다'; }); });
  take.addEventListener('click', function () {
    if (!pick || !DS.lgPick(s, pick)) return;
    sfx('rare'); persist();
    var B = DS.LG_BOON[pick]; U.toast('가호 「' + B.n + '」. ' + boonLine(pick, DS.lgCount(s, pick)) + '.', 3200);
    o.close(); if (DS.rebuildParty) { try { DS.rebuildParty(); } catch (x) {} }
    if (L.owe > 0) DS.lgPickOpen(s, cb); else if (cb) cb();
  });
  return o;
};

DS.lgOpen = function () {
  var s = sv(); if (!s) return null;
  var o = U.sheet('가문의 유산', function () { return legacyHtml(s); }, 'lgxsheet');
  o.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lgd]'); if (b) { var r = DS.lgDonate(s); if (!r.ok) { U.A('cancel'); U.toast(r.why, 2200); return; } sfx('coin'); U.toast('가문에 재물을 바쳤다. 다음 결산에 +' + r.p + '점.', 2400); persist(); o.draw(); return; }
    var p = e.target.closest('[data-lgp]'); if (p) { U.A('tap'); DS.lgPickOpen(s, function () { if (o.isConnected) o.draw(); }); return; }
    var c = e.target.closest('[data-lgc]'); if (c) { U.A('tap'); DS.lgCeremony(s, +c.dataset.lgc, function () { if (o.isConnected) o.draw(); }); }
  });
  return o;
};
function legacyHtml(s) {
  var L = LG(s), pts = L.pts, r = DS.lgRank(pts), nx = DS.lgNext(pts), gen = DS.lgGen(s), ttl = DS.lgTitle(s), h = '';
  h += '<div class="lgxhero"><div class="lgxcr">' + DS.lgCrest(s, 64) + '</div><div class="tx"><b>' + esc(DS.allyFull ? DS.allyFull(s) : DS.houseName(s)) + '</b><span class="lgxrkn r' + r + '">' + esc(DS.lgRankName(pts)) + '</span>' +
    '<small>' + (DS.egOn && DS.egOn(s) ? gen + '대째' : '1대째') + (ttl ? ', 가주 ' + esc(DS.heroCall(s)) + ' 「' + esc(ttl) + '」' : '') + '</small></div></div>';
  h += '<div class="lgxsum big"><span class="lgxbar"><i style="width:' + barW(pts, nx) + '%"></i></span><small class="num">위업 ' + fmt(pts) + '점, ' + esc(nx.n) + '까지 ' + fmt(nx.at - pts) + '</small></div>';
  h += '<ol class="lgxlad">' + DS.LG.ranks.map(function (R, i) { return '<li class="' + (i < r ? 'past' : i === r ? 'now' : '') + '">' + (DS.lgCrest(s, 26, R.f) || '') + '<b>' + esc(R.n) + '</b><small class="num">' + fmt(R.at) + '</small></li>'; }).join('') + '</ol>';
  if (L.owe > 0) h += '<button class="btn gold wide" data-lgp="1">고르지 않은 가호 ' + L.owe + '</button>';

  var got = {}; L.picks.forEach(function (k) { got[k] = (got[k] || 0) + 1; });
  var ks = Object.keys(got);
  h += '<h5 class="lgxh">받은 가호</h5>' + (ks.length ? '<ul class="lgxgot">' + ks.map(function (k) { var B = DS.LG_BOON[k]; return '<li><b>' + esc(B.n) + (got[k] > 1 ? ' <i class="num">×' + got[k] + '</i>' : '') + '</b><span>' + esc(boonLine(k, got[k])) + '</span></li>'; }).join('') + '</ul>' : '<p class="dim">아직 없다. 가문 등급이 오를 때마다 하나씩 고른다.</p>');

  if (DS.egOn && DS.egOn(s)) {
    var left = DS.lgDonateLeft(s), D = DS.LG.don, can = DS.lgCanDonate(s);
    h += '<h5 class="lgxh">재물을 바친다</h5><p class="dim">' + fmt(D.step) + '골드마다 위업 ' + Math.round(D.step / D.per) + '점. 이번 대에 ' + left + '점 더 바칠 수 있다. 바친 몫은 다음 결산에 실린다' + (L.don.pts ? ' (지금 +' + L.don.pts + '점)' : '') + '.</p>' +
      '<button class="btn wide' + (can.ok ? '' : ' off') + '" data-lgd="1">' + fmt(D.step) + '골드를 바친다</button>';
  }
  if (L.brk || L.brkT) h += '<p class="dim lgxbk">한계 돌파 ' + L.brkT + '번. 레벨 100 위로 넘친 경험치가 모여 위업이 된다' + (L.brk ? ' (다음 결산에 +' + L.brk * DS.LG.pt.brk + '점)' : '') + '.</p>';

  if (L.hist.length) h += '<h5 class="lgxh">결산 기록</h5><ul class="lgxhist">' + L.hist.slice().reverse().slice(0, 8).map(function (x) { var i = L.hist.indexOf(x); return '<li><button class="lnk" data-lgc="' + i + '">' + esc(head(x)) + '</button><b class="num">+' + fmt(x.tot) + '</b></li>'; }).join('') + '</ul>';

  var hs = DS.lgHouses(s);
  h += '<h5 class="lgxh">장을 마치면 열리는 연맹 이름</h5><ul class="lgxun">' + hs.map(function (x) { return '<li class="' + (x.open ? 'open' : '') + '"><b>' + esc(x.open ? x.n : '???') + '</b><small>' + esc(x.open ? x.d : (x.at === 1 ? '맺음' : x.at + '대째의 장') + '을 마치면') + '</small></li>'; }).join('') + '</ul>';
  if (DS.egOn && DS.egOn(s) && gen >= 1) { var tw = DS.lgTwists(gen + (DS.egActive && DS.egActive(s) ? 0 : 1)); if (tw.length) h += '<h5 class="lgxh">' + (DS.egActive && DS.egActive(s) ? gen : gen + 1) + '대째의 어스름의 왕</h5><ul class="lgxtw">' + tw.map(function (t) { return '<li>' + esc(t.note) + '</li>'; }).join('') + '</ul>'; }
  if (r > 0 && DS.egOn && DS.egOn(s)) h += '<p class="dim">가문의 이름이 높을수록 다음 세대의 장에서 맞서는 적도 거세다 (지금 +' + Math.round(DS.lgFoe(s) * 100) + '%까지, 장의 세기 상한은 넘지 않는다).</p>';
  return '<div class="lgx lgxpage">' + h + '</div>';
}

DS.lgPartyRow = function (s) {
  s = s || sv(); if (!s || !s.lg || !(DS.egOn && DS.egOn(s))) return '';
  var L = s.lg; return '<div class="row lgentry lgxrow"><span class="lgxcr xs">' + DS.lgCrest(s, 26) + '</span><div class="tx"><b>가문의 유산 <i class="lgxrkn r' + DS.lgRank(L.pts) + '">' + esc(DS.lgRankName(L.pts)) + '</i>' + DS.lgBadge(s) + '</b><small class="num">위업 ' + fmt(L.pts) + '점' + (L.owe > 0 ? ', 고를 가호 ' + L.owe : '') + '</small></div><button class="btn small' + (L.owe > 0 ? ' gold' : '') + '" data-lgx="open">보기</button></div>';
};
DS.lgLink = function (s) { s = s || sv(); if (!s || !s.lg || !(DS.egOn && DS.egOn(s))) return ''; var L = s.lg; return '<button class="plk lgxlk' + (L.owe > 0 ? ' on' : '') + '" data-lgx="open"><b>가문의 유산</b><small>' + esc(DS.lgRankName(L.pts)) + (L.owe > 0 ? ', 가호 ' + L.owe : '') + '</small></button>'; };
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest && e.target.closest('[data-lgx]'); if (!b) return;
  if (b.dataset.lgx === 'open') { U.A('tap'); DS.lgOpen(); }
});

DS.lgTitleRow = function (el, s) {
  if (!el || !s || !s.lg || !s.lin) return;
  var at = el.querySelector('.title-art'); if (!at) return;
  var pts = s.lg.pts, r = DS.lgRank(pts), ttl = DS.lgTitle(s);
  at.insertAdjacentHTML('afterend', '<div class="lgxtitle r' + r + '">' + DS.lgCrest(s, 34) + '<span><b>' + esc(DS.allyFull ? DS.allyFull(s) : DS.houseName(s)) + '</b><small>' + esc(DS.lgRankName(pts)) + (DS.egOn && DS.egOn(s) ? ', ' + DS.lgGen(s) + '대째' : '') + (ttl ? ', ' + esc(ttl) : '') + '</small></span></div>');
};

var og0 = DS.openGate;
if (og0) DS.openGate = function (sc, lock) {
  var r = og0.apply(this, arguments);
  var tr = sc && sc.gen ? DS.lgTries(sv(), sc) : 0;
  if (sc && (sc.lgFoe || (tr && sc.lgTw))) { var ov = document.querySelectorAll('.ov .sheet'), sh = ov[ov.length - 1], hd = sh && sh.querySelector('header'); if (hd && !sh.querySelector('.lgxfoe')) hd.insertAdjacentHTML('afterend', '<p class="lgxfoe">' + (tr ? '다시 걷는 길이다. 적의 기세가 한풀 꺾였다' : esc(DS.LG.ranks[DS.lgRankOf(sv())].n) + '을 노리는 적이 더 거세다, +' + Math.max(1, Math.round(sc.lgFoe * 100)) + '%') + '</p>'); }
  return r;
};

DS.lgOnBreak = function (s, n) { if (s === sv() && n % 5 === 1) setTimeout(function () { try { U.toast('한계 돌파 ' + n + '번째. 넘친 힘이 가문의 위업으로 쌓인다.', 2600); } catch (x) {} }, 400); };

function idle() {
  var g = DS.G; if (!g || !g.save || !g.save.lg || g.scn || g.ending || g.hold > 0) return false;
  if (g.sim && (g.sim.combat || g.sim.hunt)) return false;
  var t = document.getElementById('s-game'); if (!t || t.hidden) return false;
  return !document.querySelector('.ov');
}
setInterval(function () {
  try {
    if (!idle()) return;
    var s = sv(), L = s.lg;
    if (L.pend.length) DS.lgCeremony(s, L.pend[0]);
    else if (L.owe > 0 && !L.oweLater) DS.lgPickOpen(s);
  } catch (x) { if (DS.DEBUG) throw x; }
}, 1200);
})();








var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';
var AR = DS.ARENA = {
  tmax: 90,            // 엔진 시간 90초가 지나면 판정 (남은 체력 비율)
  ult0: 60,            // 필살 게이지를 반 넘게 채운 채 시작한다 (한 판 안에 한 번은 보이게)
  hpMul: 2.5,          // 연무장 규칙: 둘 다 체력을 2.5배로 (한 방에 끝나지 않고 볼 만하게 — 양쪽이 같아 우열은 그대로). 전투력 숫자는 본래 사양 그대로 보인다
  map: ['FFFFFFFFFF',
        'F.f....f.F',
        'F........F',
        'F........F',
        'F..dddd..F',
        'F.dddddd.F',
        'F.dddddd.F',
        'F.dddddd.F',
        'F..dddd..F',
        'F........F',
        'F........F',
        'F.f....f.F',
        'FFFFFFFFFF'],
  posA: [2, 6], posB: [7, 6],
  champGap: 180000,    // 맹주 기록을 올리는 최소 간격 (Spark 쓰기 한도)
  champN: 30
};
var L = {
  title: '연무장', sub: '엑스포아파트 중앙광장',
  open: ['우리 집 베란다에서 다 보여!', '한 수 청한다.', '봐주기 없기다.', '오늘은 내가 이긴다.', '손이 근질거리던 참이다.', '지는 쪽이 설거지다.', '선대가 보고 있다. 살살 해라.'],
  low: ['아직이다.', '제법이군.', '이제 몸이 풀린다.', '방금 건 연습이다.', '숨이 차는군. 나이 탓이다.'],
  win: ['잘 싸웠다.', '좋은 승부였다.', '한 수 잘 배웠다.', '설거지는 네 몫이다.', '다음엔 네가 이길지도.'],
  lose: ['졌다. 깨끗하게.', '다음엔 안 진다.', '팔이 무겁군.', '…방금 건 기록에서 빼 줘.'],
  champ: '먼 곳의 맹주다. 본인은 자고 있고, 기록이 대신 싸운다.',
  noChamp: '다른 맹주의 기록을 아직 불러올 수 없다',
  noneChamp: '아직 연무장에 이름을 올린 맹주가 없다',
  busy: '싸우는 중에는 연무장에 갈 수 없다'
};
DS.ARENA_TXT = L;
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function clean(v, n) { return Array.from(String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff<>&"']/g, '').trim()).slice(0, n).join(''); }
function num(v, lo, hi, d) { v = +v; return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }


function heroOf(s) { return s && s.chars ? s.chars[s.hero] || null : null; }
function seatOf(s, m) {
  var bf = DS.bearsFlag ? DS.bearsFlag(s, m) : null; if (bf) return { k: 'bear', ch: bf };
  if (DS.isSb && DS.isSb(m)) { var hm = DS.sbHome ? DS.sbHome(s, m) : null; return hm ? { k: 'bear', ch: hm, sb: 1 } : { k: 'bar', ch: heroOf(s), sb: 1 }; }      // 2.2.0: 막사의 사람은 같은 병과 가문의 가주라고 치고 잰다
  var o = m.o && s.chars[m.o] ? s.chars[m.o] : null;
  if (o) return { k: 'fol', ch: o };
  return { k: 'bar', ch: heroOf(s) };
}
function mercOf(s, id) { for (var i = 0; i < (s.mercs || []).length; i++) if (s.mercs[i].id === id) return s.mercs[i]; return null; }
function atLv(o, L) { var c = {}; for (var k in o) if (own(o, k)) c[k] = o[k]; c.L = L; return c; }
function rawSpec(s, key, L) {      // L: 그 레벨이라고 치고 (무술대회의 보정). 저장은 건드리지 않는다
  var hero = heroOf(s), as = function (o) { return L && o ? atLv(o, L) : o; }; if (!hero) return null;
  if (key === 'h') return hero.down || hero.vac ? null : DS.cmdSpec(as(hero), true, as(hero.ps));
  var m = key && key.charAt(0) === 'm' ? mercOf(s, +key.slice(1)) : null; if (!m) return null;
  var st = seatOf(s, m); if (!st.ch) return null;
  return st.k === 'bear' ? DS.cmdSpec(as(st.ch), false, as(m)) : DS.mercSpec(as(st.ch), as(m));
}

function specOf(s, key, L) {
  var u = null; try { u = rawSpec(s, key, L); } catch (x) { if (DS.DEBUG) throw x; u = null; }
  if (!u) return null;
  u = clone(u); u.hp = u.mhp = Math.max(1, Math.round(+u.mhp || +u.hp || 1)); u.mmp = Math.max(0, Math.round(+u.mmp || +u.mp || 0)); u.mp = u.mmp;
  u.arKey = key; return u;
}
DS.arenaSpec = specOf;
function placeText(s, key) {
  if (key === 'h') return '맹주';
  var m = mercOf(s, +key.slice(1)); if (!m) return '';
  var st = seatOf(s, m), fn = function (ch) { try { return DS.flagName(ch.cls); } catch (x) { return ''; } };
  return st.sb ? '막사' : st.k === 'bear' ? fn(st.ch) + ' 가주' : st.k === 'fol' ? fn(st.ch) + ' 가문원' : '자리 없음';
}
function young(s, e) { try { return !!(DS.ageStage && DS.ageStage(s, e) === 'young'); } catch (x) { return false; } }
DS.arenaRoster = function (s) {
  var out = [], hero = heroOf(s); if (!hero) return out;
  var ms = (s.mercs || []).filter(function (m) { return m && !young(s, m); }), hord = DS.partyOrder ? DS.partyOrder(s, Object.keys(s.chars).map(Number)) : [];
  var rank = function (m) { var st = seatOf(s, m); if (st.k === 'bear' && !st.sb) { var i = hord.indexOf(st.ch.id); return 1 + (i < 0 ? 99 : i); } if (st.k === 'fol' && st.ch && st.ch.id === +s.hero) return 200; return 300; };      // 2.2.3: 맹주 → 가주(부대 차례) → 맹주의 가문원 → 나머지
  ms = ms.map(function (m, i) { return { m: m, r: rank(m), i: i }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.m; });
  var keys = ['h'].concat(ms.map(function (m) { return 'm' + m.id; }));
  keys.forEach(function (k) {
    var u = specOf(s, k); if (!u) return;
    var m = k === 'h' ? null : mercOf(s, +k.slice(1)), st = m ? seatOf(s, m) : { k: 'hero', ch: hero };
    out.push({ key: k, name: k === 'h' ? (DS.charName ? DS.charName(hero) : u.name) : (m.ttl || m.n || u.name), house: k === 'h' ? houseOf(s) : clean(m.sn, 10),
      place: placeText(s, k), seat: st.k, ch: st.ch, m: m, g: k === 'h' ? ((hero.ps && hero.ps.g) || 3) : m.g, pow: DS.power ? DS.power(u) : 0, rec: recOf(s, k), ult: !!u.ult });
  });
  return out;
};
function houseOf(s) { try { return String(DS.houseName ? DS.houseName(s) : '').replace(/ 가문$/, ''); } catch (x) { return ''; } }


function recBox(s, make) {
  var a = s && s.arena;
  if (!a || typeof a !== 'object' || Array.isArray(a)) { if (!make) return null; a = s.arena = { v: 1, n: 0, r: {}, o: [0, 0] }; }
  if (!a.r || typeof a.r !== 'object' || Array.isArray(a.r)) a.r = {};
  if (!Array.isArray(a.o)) a.o = [0, 0];
  return a;
}
function recOf(s, key) { var a = recBox(s, false), r = a && a.r[key]; return Array.isArray(r) ? [Math.max(0, r[0] | 0), Math.max(0, r[1] | 0)] : [0, 0]; }
DS.arenaRec = recOf;
function recAdd(s, win, lose, champ) {
  var a = recBox(s, true); a.n = (a.n | 0) + 1;
  [[win, 0], [lose, 1]].forEach(function (p) { if (!p[0] || p[0].charAt(0) === 'c') return; var r = recOf(s, p[0]); r[p[1]]++; a.r[p[0]] = r; });
  if (champ) a.o[champ === 'win' ? 0 : 1] = (a.o[champ === 'win' ? 0 : 1] | 0) + 1;
  for (var k in a.r) if (k !== 'h' && !mercOf(s, +k.slice(1))) delete a.r[k];      // 떠난 사람의 기록은 지운다 (끝없이 늘지 않게)
}


var SK = DS.SKILLS, DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]];
DS.arenaUltTry = function (sim, u, foe) { return ultTry(sim, u, foe); };      // 5.3.0: 갱도의 위인도 같은 눈으로 필살기를 쓴다 (pitcave.js)
function ultTry(sim, u, foe) {
  if (!u.ult || !((u.uc || 0) >= 100) || u.casting || (u.fx && u.fx.seal)) return false;
  var S = SK[u.ult]; if (!S || u.gauge < S.tick * sim.q(u)) return false;
  var e0 = S.eff[0], d = dist(u, foe), r0 = S.rng ? S.rng[0] : 0, r1 = S.rng ? S.rng[1] : 0, i;
  if (e0.t === 'summon') return sim.cast(u, u.ult, null);
  if (e0.t === 'heal' || e0.t === 'cleanse' || (e0.t === 'buff' && e0.p > 0)) {
    var heals = S.eff.some(function (e) { return e.t === 'heal'; });
    if (heals ? u.hp > u.mhp * 0.55 : d > 3) return false;
    return sim.cast(u, u.ult, null);
  }
  if (S.tg === 'multi') return sim.cast(u, u.ult, null);
  if (S.tg === 'enemy') return d >= r0 && d <= r1 && sim.cast(u, u.ult, foe);
  if (S.tg === 'tile') return d >= r0 && d <= r1 && sim.cast(u, u.ult, { x: foe.x, y: foe.y });
  if (S.tg === 'self') return sim.victims(u, S, sim.areaTiles(u, S, u.x, u.y)).indexOf(foe) >= 0 && sim.cast(u, u.ult, null);
  if (S.tg === 'dir') for (i = 0; i < 4; i++) { var t = { x: u.x + DIR[i][0], y: u.y + DIR[i][1] }; if (sim.victims(u, S, sim.areaTiles(u, S, t.x, t.y)).indexOf(foe) >= 0) return sim.cast(u, u.ult, t); }
  return false;
}
function prep(spec, id, side, pos) {
  var u = clone(spec); u.id = id; u.side = side; u.role = 'cmd'; u.x = pos[0]; u.y = pos[1]; u.hx = pos[0]; u.hy = pos[1];
  delete u.owner; u.auto = true; u.aggro = side === 'enemy'; u.arena = 1; if (side === 'enemy') u.arSide = 1;
  return u;
}
DS.arenaDuel = function (a, b, o) {
  o = o || {};
  var D = { t: 0, ko: null, win: null, how: null, dmg: {}, ults: {}, done: false, low: {} };
  var mk = function (type, q) {      // 홍(적 쪽) 결투자의 소환수: 아군 소환과 같은 모양으로 만든다 (적 표의 괴물을 부르지 않는다)
    var w = D.B, M = DS.MERCS[type] || DS.MERCS.m_sword;
    return { side: 'enemy', role: 'summon', type: type, name: M.name, L: w.L, look: [type, 1], hp: Math.round(w.mhp * 0.7), mp: 0, mmp: 0, atk: Math.round(w.mag * 0.7), mag: Math.round(w.mag * 0.7),
      def: Math.round(w.def * 0.9), res: Math.round(w.res * 0.7), spd: M.spd, mv: M.mv, mt: M.mt, rng: M.rng.slice(), atkKind: M.atk, dtype: M.dtype, kind: M.kind, tags: (M.tags || []).slice(), life: 20, x: q.x, y: q.y, arSide: 1 };
  };
  var sim = new DS.Sim({ map: AR.map, mode: 'scn', units: [prep(a, 'arA', 'ally', AR.posA), prep(b, 'arB', 'enemy', AR.posB)], seed: o.seed || ((Date.now() & 0xffff) + 1), inv: {}, mk: mk });
  D.seed = sim.seed0 | 0; D.sim = sim; D.A = sim.byId.arA; D.B = sim.byId.arB;
  if (!D.A || !D.B) return null;
  sim.hunt = true; sim.combat = true; sim.heroId = null;

  if (o.rps || o.hall) sim.hallAscUltMul = 0.6;
  [D.A, D.B].forEach(function (u) { if (!o.raw) { u.mhp = u.hp = Math.max(1, Math.round(u.mhp * AR.hpMul * (o.hpk || 1))); } D.dmg[u.id] = 0; D.ults[u.id] = 0; u.uc = u.ult ? AR.ult0 : 0; u.gauge = 60; u.busy = 0.6 + sim.rand() * 0.3; });
  if (o.luck) { luckApply(D.A, o.luck[0], D.B); luckApply(D.B, o.luck[1], D.A); D.luck = o.luck; }      // r43 무술대회만: 기세 (1:1 대결은 o.luck 이 없어 그대로)
  var think0 = sim.think, kill0 = sim.kill;
  sim.think = function (u) {
    if (u === D.A || u === D.B) {
      u.idle = false; var f = u === D.A ? D.B : D.A, Lv = D.live && D.live[u.id];
      if (Lv) {      // 5.3.0 실시간 결투: 찍은 자리로 먼저 간다 · 손 조작이면 필살기는 누른 때만 (기술은 aiSkill 을 막고 예약으로만)
        if (u.order && u.order.t === 'move') { if (this.runOrder(u)) return; u.order = null; }
        if (Lv.man) { if (Lv.ult && ultTry(this, u, f)) { Lv.ult = 0; return; } return this.aiCmd(u); }
      }
      if (ultTry(this, u, f)) return; return this.aiCmd(u);
    }
    if (u.side === 'enemy') { u.idle = false; return this.aiMerc(u); }      // 홍 쪽 소환수도 아군 소환수처럼 주인을 따른다
    return think0.call(this, u);
  };
  sim.kill = function (v, by) {      // 결투자는 죽지 않는다 — 쓰러짐(KO)으로 끝
    if (v === D.A || v === D.B) {
      if (D.ko) { v.hp = Math.max(1, v.hp); return; }
      v.hp = 0; D.ko = v.id; D.win = v === D.A ? 'arB' : 'arA'; D.how = 'ko';
      var me = this; this.tele.forEach(function (T) { me.emit({ t: 'castEnd', tid: T.id, cancel: true }); }); this.tele = []; this.reDanger();
      this.units.forEach(function (m) { if (!m.dead && m.owner === v.id) kill0.call(me, m, by); });
      this.result = 'ko'; this.emit({ t: 'arenaKo', id: v.id, by: by ? by.id : null });
      return;
    }
    return kill0.call(this, v, by);
  };
  if (o.live || o.ctl) {      // ctl (7.3.2): 기록과 겨룰 때도 내 쪽 기술을 골라 쓴다
    D.picked = { arA: null, arB: null };
    D.live = { arA: { man: 0, ult: 0 }, arB: { man: 0, ult: 0 } };      // 7.2.0: 처음부터 스스로 기술을 쓴다. 누른 기술이 언제나 먼저다
    var ais0 = sim.aiSkill;
    sim.aiSkill = function (u, foes, dry) { var Lm = D.live[u.id]; if (Lm && Lm.man && !dry) return false; return ais0.apply(this, arguments); };

    D.cmd = function (side, op, a, b) {
      var u = side === 'arB' ? D.B : D.A, Lm = D.live[u.id]; if (!u || D.done) return false;
      if (op === 'k') { var sk = (u.skills || [])[a | 0]; if (!sk || !SK[sk] || SK[sk].ult) return false; var same = D.picked[u.id] === sk && u.rsv === sk; D.picked[u.id] = same ? null : sk; sim.reserve(u.id, same ? null : sk); return true; }
      if (op === 'u') { if (!u.ult) return false; Lm.ult = Lm.ult ? 0 : 1; return true; }
      if (op === 'm') { a |= 0; b |= 0; if (!sim.inb(a, b)) return false; u.order = { t: 'move', x: a, y: b }; u.holdT = 0; return true; }
      if (op === 'a') { Lm.man = a ? 0 : 1; Lm.ult = 0; D.picked[u.id] = null; sim.reserve(u.id, null); return true; }
      if (op === 's') { Lm.ult = 0; D.picked[u.id] = null; sim.reserve(u.id, null); u.order = null; return true; }
      return false;
    };

    D.hash = function () {
      var h = 2166136261 >>> 0, us = sim.units, i, k, v;
      function mix(n) { h = Math.imul(h ^ (n | 0), 16777619) >>> 0; }
      mix(Math.round(sim.t * 20)); mix(us.length);
      for (i = 0; i < us.length; i++) { var u = us[i]; if (u.dead) { mix(-1); continue; } mix(u.x); mix(u.y); mix(Math.round((u.hp || 0) * 8)); mix(Math.round((u.mp || 0) * 8)); mix(Math.round((u.uc || 0) * 8)); mix(Math.round((u.gauge || 0) * 8)); }
      return h;
    };
  }
  function whose(id) { var u = sim.byId[id]; if (!u) return null; if (u === D.A || u === D.B) return u.id; return u.owner === 'arA' || u.owner === 'arB' ? u.owner : null; }
  D.step = function (dt, one) {      // one: 정확히 한 틱 (실시간 결투 — 두 기기가 같은 걸음으로 간다)
    if (!D.done) {
      if (one) sim.tick(0.05); else sim.update(dt);
      D.t = sim.t;
      if (!D.ko && sim.t >= (D.tmax || AR.tmax)) {
        var ra = D.A.hp / D.A.mhp, rb = D.B.hp / D.B.mhp;
        D.win = ra === rb ? (D.dmg.arA >= D.dmg.arB ? 'arA' : 'arB') : ra > rb ? 'arA' : 'arB'; D.how = 'time'; sim.result = 'time';
      }
      if (D.win) D.done = true;
    }
    return D.drainCombat();
  };

  D.drainCombat = function () {
    var ev = sim.drain();
    for (var i = 0; i < ev.length; i++) {
      var e = ev[i];
      if (e.t === 'hit' && e.by && (e.id === 'arA' || e.id === 'arB' || whose(e.id))) { var w = whose(e.by); if (w && w !== (whose(e.id) || e.id)) D.dmg[w] += +e.v || 0; }
      if (e.t === 'ult' && D.ults[e.id] != null) D.ults[e.id]++;
    }
    return ev;
  };
  D.run = function (max) { var n = 0; while (!D.done && n++ < (max || 4000)) D.step(0.05); return D; };      // 시험용: 끝까지
  if (o.rps && DS.rpsAttach) DS.rpsAttach(D, o.live ? { live: 1, ab: [a, b] } : Object.assign({ ab: [a, b] }, o.rps));      // 7.0.0 도전 결투: 가위바위보와 기세 (momentum.js)
  return D;
};


var CLS_SK = null;
function skAllowed(id, tier) {
  if (!CLS_SK) { CLS_SK = {}; for (var c in DS.CLASSES) (DS.CLASSES[c].skills || []).forEach(function (s) { var t = CLS_SK[s[0]]; CLS_SK[s[0]] = t == null ? s[1] : Math.min(t, s[1]); }); }
  return own(CLS_SK, id) && CLS_SK[id] <= tier && own(SK, id) && !SK[id].ult;
}
DS.arenaChampSnap = function (s) {
  var hero = heroOf(s), u = specOf(s, 'h'); if (!hero || !u) return null;
  var hs = s.lin && s.lin.hs && own(DS.CLASSES, s.lin.hs) ? s.lin.hs : hero.cls;
  var sk = (u.skills || []).filter(function (id) { return typeof id === 'string' && /^[A-Za-z0-9_]{1,24}$/.test(id); }).filter(function (id, i, a) { return i < 12 && a.slice(0, i + 1).join(',').length <= 200; }).join(',');
  return { v: 1, name: clean(DS.charName ? DS.charName(hero) : s.name, 12) || '맹주', house: clean(houseOf(s), 16), cls: hero.cls, hs: hs, L: Math.max(1, Math.min(hero.tk && DS.ascCls(hero.tk) ? 110 : 100, hero.L | 0)), tk: hero.L > 100 && hero.tk && DS.ascCls(hero.tk) ? hero.tk : undefined, g: Math.max(1, Math.min(5, (hero.ps && hero.ps.g) | 0 || 3)),
    pow: Math.max(0, Math.min(1e7, Math.round(DS.power(u)))), hp: u.mhp | 0, mp: u.mmp | 0, atk: Math.round(u.atk), def: Math.round(u.def), mag: Math.round(u.mag), res: Math.round(u.res),
    spd: Math.round((+u.spd || 10) * 100), cr: Math.round((+u.crit || 0) * 1000), dr: Math.round((+u.drain || 0) * 1000), r0: (u.rng && u.rng[0]) | 0, r1: (u.rng && u.rng[1]) | 0, bs: Math.round((+u.basic || 1) * 100),
    sk: sk, ul: u.ult && own(DS.ULTS, DS.ultBaseOf ? DS.ultBaseOf(u.ult) : u.ult) ? (DS.ultBaseOf ? DS.ultBaseOf(u.ult) : u.ult) : '', up: Math.round((+u.ultP || 1) * 100), ur: Math.round((+u.ultR || 1) * 100), w: clean(hero.w || '', 40), a: clean(hero.a || '', 40), ver: String(DS.VERSION || '').slice(0, 16) };
};


function champGear(id, slot) {
  var g = typeof id === 'string' && id.length <= 40 && DS.gear && DS.gear(id);
  return g && g.slot === slot ? id : '';
}
function champLimits(d, ref, rs, g) {
  var w = champGear(d.w, 'w'), a = champGear(d.a, 'a');
  var eq = DS.charStats({ cls: ref.cls, L: ref.L, tk: ref.tk, w: w, a: a }), lead = eq.gearFx && eq.gearFx.lead || {};

  var wi = DS.wiStat && DS.wiStat(d.wi) || {}, T = DS.TEMPER, B = DS.BN;
  var mul = DS.bnHeroGMul({ g: g }) * (1 + DS.HVET[DS.HVET.length - 1].pct / 100) * (1 + (T.span + T.cap) / 100);
  var body = d.k === 'cmd' ? B.miss * B.clamp[1] : 1, growth = mul * body, relic = 1 + DS.HL.step * DS.HL.max;
  var life = 1 + DS.LG_BOON.hp.v * DS.LG.boonMax / 100, speed = 1 + DS.LG_BOON.spd.v * DS.LG.boonMax / 100;
  var swift = (1 + (T.span * T.spdK + T.cap) / 100) * (wi.sp || 1) * DS.TRAITS.swift.spd * speed;

  return { w: w, a: a,
    hp: Math.max(rs.hp * 2.5, eq.hp * (lead.hp || 1) * growth * (wi.hp || 1) * DS.TRAITS.tough.hp * life + 6),
    attack: Math.max(Math.max(rs.atk, rs.mag) * 3.5 + 20, Math.max(eq.atk, eq.mag) * (lead.at || 1) * growth * (wi.at || 1) * DS.TRAITS.keen.at * relic + 6),
    wall: Math.max(Math.max(rs.def, rs.res) * 4 + 30, Math.max(eq.def * (lead.def || 1) * (wi.df || 1) * DS.TRAITS.guard.def, eq.res * (lead.res || 1) * (wi.rs || 1) * DS.TRAITS.ward.res) * growth * relic + 6),
    spd: Math.max(DS.CLASSES[ref.cls].spd * 1.6, eq.spd * (lead.spd || 1) * swift * (d.k === 'cmd' ? B.clamp[1] : 1)),
    crit: Math.max(0.6, eq.crit + DS.TRAITS.deadeye.crit) };
}

DS.arenaChampRow = function (id, d) {
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(id) || !d || typeof d !== 'object' || d.v !== 1) return null;
  if (typeof d.cls !== 'string' || !own(DS.CLASSES, d.cls)) return null;
  if (DS.OLD_MASTER && own(DS.OLD_MASTER, d.cls)) { var d2 = {}; for (var dk in d) if (own(d, dk)) d2[dk] = d[dk]; d2.cls = DS.oldMasterBase(d.cls, d.hs); d = d2; }      // 2.2.9: 옛 마스터 기록 → 그 묶음의 병과 (8단 위면 제 윗길)
  if (DS.CLASSES[d.cls].rise) return null;      // 윗길 키는 병과가 아니다 (가문 병과로 올린다)
  var C = DS.CLASSES[d.cls], Lv = Math.round(num(d.L, 1, DS.LV_PER_TIER * DS.MAX_TIER, 1));
  var tk = typeof d.tk === 'string' && DS.ascCls && DS.ascCls(d.tk) && d.tk.split('+').indexOf(d.cls) >= 0 ? d.tk : null; if (!tk && Lv > 100) Lv = 100; if (!(Lv > 100)) tk = null;      // 2.28.0: 11단은 짝 열쇠가 맞을 때만
  var tier = DS.tierOfL(Lv);
  if (C.start && tier < C.start) return null;
  var ref = { cls: d.cls, L: Lv, tk: tk }, rs; try { DS.stdGear(ref, tier); rs = DS.charStats(ref); } catch (x) { return null; }
  var g = Math.round(num(d.g, 1, 5, 3)), lim = champLimits(d, ref, rs, g);

  var sk = (typeof d.sk === 'string' ? d.sk.slice(0, 200).split(',') : []).map(function (k) { return DS.skOld ? DS.skOld(k, d.cls) : k; }).filter(function (k, i, a) { return a.indexOf(k) === i && (skAllowed(k, tier) || !!(tk && /^xu_/.test(k) && DS.ascUltSk && DS.ascUltSk(k.slice(3)) === k)); }).slice(0, 12);      // 2.28.3: 11단은 세 사람의 필살기를 기술로
  var r1 = Math.round(num(d.r1, 1, 6, C.rng ? C.rng[1] : 1)), r0 = Math.round(num(d.r0, 0, r1, 1));
  var row = { id: id, name: clean(d.name, 12) || '이름 없는 맹주', house: clean(d.house, 16), cls: d.cls, hs: typeof d.hs === 'string' && own(DS.CLASSES, d.hs) ? d.hs : d.cls, L: Lv, tier: tier,
    g: g, hp: Math.round(num(d.hp, 1, lim.hp, rs.hp)), mp: Math.round(num(d.mp, 0, Math.max(50, rs.mp * 3), rs.mp)),
    atk: Math.round(num(d.atk, 1, lim.attack, rs.atk)), mag: Math.round(num(d.mag, 1, lim.attack, rs.mag)), def: Math.round(num(d.def, 0, lim.wall, rs.def)), res: Math.round(num(d.res, 0, lim.wall, rs.res)),
    spd: num(+d.spd / 100, C.spd * 0.5, lim.spd, C.spd), crit: num(+d.cr / 1000, 0, lim.crit, 0.06), drain: num(+d.dr / 1000, 0, 0.5, 0), rng: [r0, r1], basic: num(+d.bs / 100, 0.5, 3, C.basic || 1),
    skills: sk, ult: typeof d.ul === 'string' && own(DS.ULTS, DS.skAlias(d.ul)) ? (DS.ultUp ? DS.ultUp(DS.skAlias(d.ul), Lv) : DS.skAlias(d.ul)) : null, ultP: num(+d.up / 100, 1, 2.5, 1), ultR: num(+d.ur / 100, 0.5, 2.5, 1),
    tk: tk || undefined, at: +d.at || 0, w: lim.w, a: lim.a };
  if (!(row.at > 1.6e12 && row.at < Date.now() + 864e5)) row.at = 0;


  if (tk) row.ult = DS.ASC[tk].ul;

  var blade = DS.asura && DS.asura.weaponUlt(row.w);
  if (blade && DS.BAL.ult !== false) row.ult = blade;
  row.pow = DS.power(DS.arenaChampSpec(row));      // 올린 전투력은 믿지 않는다 — 걸러 낸 값으로 다시 잰다
  return row;
};
DS.arenaChampSpec = function (r) {
  var C = DS.CLASSES[r.cls];
  return { side: 'ally', role: 'cmd', name: r.name, L: r.L, tier: r.tier, cls: r.cls, look: r.tk && DS.ascCls(r.tk) ? [DS.ascCls(r.tk), 11] : [r.cls, r.tier], tk: r.tk, hp: r.hp, mhp: r.hp, mp: r.mp, mmp: r.mp, atk: r.atk, def: r.def, mag: r.mag, res: r.res,
    spd: r.spd, mv: C.mv, mt: C.mt, rng: r.rng.slice(), atkKind: C.atk, dtype: C.dtype, kind: C.kind, tags: (C.tags || []).slice(), basic: r.basic, passive: C.passive, skills: r.skills.slice(),
    drain: r.drain, crit: r.crit, hero: true, ult: r.ult, ultP: r.ultP, ultR: r.ultR, house: r.hs, arKey: 'c:' + r.id };
};








var TN = DS.TOURNEY = {
  max: 16, min: 2,
  luck: 0.28, fmin: 0.62, fmax: 1.6, evP: 0.36,
  k: 5, edge: 0.9, oMin: 1.2, oMax: 8,
  betPct: 0.1, cap0: 300, capL: 50, chN: 10
};



TN.even = { L: 101, lo: 0.92, hi: 1.12, hpk: 7,
  real: 1.4,      // real: 제힘으로 11단이 된 사람과 보정받은 사람이 만날 때의 배당 셈 (잰 승률 0.9 쯤)
  cls: { inf: 0.56, cle: 0.46, mon: 0.72, sha: 0.93, arc: 1.06, mag: 1.2, cav: 1.25, pike: 1.25, fly: 1.48, mar: 1.85 } };      // 병과마다 이길 확률이 고르도록 잰 체력 배율 (보정받은 사람에게만. 전투력 · 배당에는 넣지 않는다)
DS.tourneyHpk = function (a, b) { return Math.min(a.L, b.L) >= TN.even.L ? TN.even.hpk : 1; };      // 11단끼리는 공격이 세서 몇 초면 끝난다: 필살기를 주고받을 만큼 체력을 더 준다 (둘 다 똑같이)
var REF = {};
function stdOf(cls, L, tk) { var r = { cls: cls, L: L }; if (tk) r.tk = tk; DS.stdGear(r, DS.tierOfL(L)); var x = DS.charStats(r); return { hp: x.hp, mp: x.mp, main: Math.max(x.atk, x.mag), def: x.def, res: x.res, spd: x.spd }; }
function refOf(cls) {
  if (own(REF, cls)) return REF[cls];
  var a = Object.keys(DS.ASC || {}).filter(function (k) { return k.split('+').indexOf(cls) >= 0; }).map(function (k) { return stdOf(cls, TN.even.L, k); }), o = null;
  if (a.length) { o = {}; Object.keys(a[0]).forEach(function (k) { o[k] = a.reduce(function (n, x) { return n + x[k]; }, 0) / a.length; }); }
  return (REF[cls] = o);
}

function evenUp(u, cls, from) {
  var E = TN.even, T = refOf(cls); if (!u || !T || !(from < E.L)) return u;
  var S = stdOf(cls, from), fit = function (v, k) { return T[k] * Math.max(E.lo, Math.min(E.hi, v / Math.max(1e-6, S[k]))); };
  var m0 = Math.max(u.atk, u.mag, 1), km = fit(m0, 'main') / m0;
  u.atk = Math.round(u.atk * km); u.mag = Math.round(u.mag * km);
  u.hp = u.mhp = Math.round(fit(u.mhp, 'hp')); u.def = Math.round(fit(u.def, 'def')); u.res = Math.round(fit(u.res, 'res')); u.spd = fit(u.spd, 'spd');
  if (u.mmp > 0) u.mp = u.mmp = Math.round(Math.max(u.mmp, T.mp));
  u.L = E.L; u.even = 1; u.pw = DS.power(u); u.hp = u.mhp = Math.round(u.mhp * (E.cls[cls] || 1)); return u;
}

function lordOf(s, m) {
  var c = (m.wi && DS.WI && DS.WI[m.wi] && DS.WI[m.wi].cls) || (seatOf(s, m).ch || {}).cls, hero = heroOf(s); if (hero && hero.cls === c) return hero;
  return DS.charList(s).filter(function (x) { return x && x.cls === c; })[0] || seatOf(s, m).ch;
}
function lordSpec(s, key) {
  var m = key === 'h' ? null : mercOf(s, +key.slice(1)), L = TN.even.L - 1, u = null; if (!m) return specOf(s, key, L);
  if (seatOf(s, m).k === 'bear') return specOf(s, key, L);
  var ch = lordOf(s, m); try { u = ch && clone(DS.cmdSpec(atLv(ch, L), false, atLv(m, L))); } catch (x) { if (DS.DEBUG) throw x; u = null; }
  if (!u) return specOf(s, key, L);
  u.hp = u.mhp = Math.max(1, Math.round(+u.mhp || 1)); u.mp = u.mmp = Math.max(0, Math.round(+u.mmp || 0)); u.arKey = key; u.lord = ch.cls; return u;
}
DS.tourneySpec = function (s, key) {
  var u = specOf(s, key); if (!u || u.L >= TN.even.L) return u;
  var v = lordSpec(s, key); if (!v) return u;
  ['look', 'tier', 'sprite', 'pal', 'big', 'plook'].forEach(function (k) { if (own(u, k)) v[k] = u[k]; else delete v[k]; });
  var m = key === 'h' ? null : mercOf(s, +key.slice(1)), ch = m ? seatOf(s, m).ch : heroOf(s);
  var c = v.lord || ch.cls; delete v.lord; return evenUp(v, c, TN.even.L - 1);
};
DS.tourneyChampSpec = function (r) {      // 다른 맹주
  var u = DS.arenaChampSpec(r); if (r.L >= TN.even.L) return u;
  DS.charSkills({ cls: r.cls, L: TN.even.L - 1 }).forEach(function (k) { if (DS.SKILLS[k] && u.skills.indexOf(k) < 0) u.skills.push(k); });
  return evenUp(u, r.cls, r.L);
};
var LUCK_EV = ['first', 'crit', 'ult', 'guard'];
DS.TOURNEY_EV = { first: '선공', crit: '급소', ult: '투지', guard: '철벽' };
DS.tourneyLuck = function (rnd, ult) {
  rnd = rnd || Math.random;
  var z = (rnd() + rnd() + rnd() - 1.5) * 2, F = Math.max(TN.fmin, Math.min(TN.fmax, Math.exp(TN.luck * z))), ev = null;
  if (rnd() < TN.evP) { ev = LUCK_EV[Math.floor(rnd() * LUCK_EV.length) % LUCK_EV.length]; if (ev === 'ult' && !ult) ev = 'crit'; }
  return { f: Math.round(F * 100) / 100, ev: ev };
};
function luckApply(u, k, foe) {
  if (!k) return;
  var f = num(k.f, TN.fmin, TN.fmax, 1);
  u.atk = Math.round(u.atk * f); u.mag = Math.round(u.mag * f); u.mhp = u.hp = Math.max(1, Math.round(u.mhp * f));
  if (k.ev === 'first') { u.busy = 0.05; foe.busy = Math.max(foe.busy, 1.1); }
  else if (k.ev === 'crit') u.crit = Math.min(0.6, (+u.crit || 0.06) + 0.1);
  else if (k.ev === 'ult' && u.ult) u.uc = 100;
  else if (k.ev === 'guard') { u.def = Math.round(u.def * 1.15); u.res = Math.round(u.res * 1.15); }
}
DS.tourneyLuckText = function (k) {
  if (!k) return '';
  var p = Math.round((k.f - 1) * 100);
  return '기세 ' + (p > 0 ? '+' : p < 0 ? '−' : '±') + Math.abs(p) + '%' + (k.ev ? ' · ' + DS.TOURNEY_EV[k.ev] : '');
};
DS.tourneyWinP = function (pa, pb) { pa = Math.max(1, +pa || 1); pb = Math.max(1, +pb || 1); return 1 / (1 + Math.pow(pb / pa, TN.k)); };

DS.tourneyOdds = function (pa, pb) {
  var p = DS.tourneyWinP(pa, pb);
  return [p, 1 - p].map(function (q) { var o = Math.floor(TN.edge / Math.max(1e-6, q) * 20) / 20; return o < TN.oMin ? 0 : Math.min(TN.oMax, o); });
};
DS.tourneyBetCap = function (s) {
  var h = heroOf(s), g = Math.max(0, Math.floor(+(s && s.gold) || 0));
  return Math.max(0, Math.floor(Math.min(g * TN.betPct, TN.cap0 + TN.capL * ((h && h.L) | 0)) / 10) * 10);
};

function seedOrder(P) { var a = [1]; while (a.length < P) { var m = a.length * 2 + 1; a = [].concat.apply([], a.map(function (x) { return [x, m - x]; })); } return a; }
DS.tourneyNew = function (keys) {
  keys = (keys || []).filter(function (k, i, a) { return typeof k === 'string' && a.indexOf(k) === i; }).slice(0, TN.max);
  if (keys.length < TN.min) return null;
  var P = 2; while (P < keys.length) P *= 2;
  var T = { keys: keys, P: P, R: [], done: false, champ: null, bets: [] }, ord = seedOrder(P), r, i;
  for (r = 0, i = P / 2; i >= 1; r++, i /= 2) { var row = []; for (var j = 0; j < i; j++) row.push({ r: r, i: j, a: null, b: null, w: null, bye: false }); T.R.push(row); }
  for (i = 0; i < P / 2; i++) { var M = T.R[0][i], sa = ord[i * 2], sb = ord[i * 2 + 1]; M.a = sa <= keys.length ? keys[sa - 1] : null; M.b = sb <= keys.length ? keys[sb - 1] : null; M.sa = sa; M.sb = sb; }
  T.R[0].forEach(function (M) { if (!M.a || !M.b) { M.bye = true; DS.tourneyWin(T, M, M.a || M.b); } });
  return T;
};
DS.tourneyRoundName = function (T, r) { var n = T.P >> r; return n === 2 ? '결승' : n === 4 ? '4강' : n + '강'; };
DS.tourneyWin = function (T, M, key) {
  if (!M || M.w || (key !== M.a && key !== M.b)) return false;
  M.w = key;
  var nx = T.R[M.r + 1];
  if (nx) { var N = nx[M.i >> 1]; if (M.i % 2) N.b = key; else N.a = key; } else { T.done = true; T.champ = key; }
  return true;
};
DS.tourneyNext = function (T) {
  for (var r = 0; r < T.R.length; r++) for (var i = 0; i < T.R[r].length; i++) { var M = T.R[r][i]; if (!M.w && M.a && M.b) return M; }
  return null;
};

DS.tourneyBout = function (a, b, o) {
  o = o || {};
  var lk = o.luck || [DS.tourneyLuck(o.rnd, !!a.ult), DS.tourneyLuck(o.rnd, !!b.ult)];
  var D = DS.arenaDuel(a, b, { seed: o.seed, luck: lk, hpk: DS.tourneyHpk(a, b) }); if (!D) return null;
  D.run(); return D;
};

DS.tourneyRec = function (s) {
  var t = s && s.arena && s.arena.t, z = function (v) { v = Math.floor(+v); return isFinite(v) && v > 0 ? v : 0; };
  if (!t || typeof t !== 'object' || Array.isArray(t)) t = {};
  return { n: z(t.n), b: z(t.b), h: z(t.h), best: z(t.best), net: isFinite(+t.net) ? Math.round(+t.net) : 0,
    ch: (Array.isArray(t.ch) ? t.ch : []).filter(function (c) { return c && typeof c === 'object'; }).slice(0, TN.chN).map(function (c) { return { n: clean(c.n, 12), h: clean(c.h, 16), c: typeof c.c === 'string' ? c.c.slice(0, 20) : '', me: c.me ? 1 : 0, at: z(c.at) }; }) };
};
function tRecSave(s, t) { var a = recBox(s, true); a.t = t; }

DS.tourneyBetLock = function (s, stake) {
  stake = Math.max(0, Math.floor(+stake || 0)); if (!stake) return 0;
  stake = Math.min(stake, DS.tourneyBetCap(s)); if (!stake || s.gold < stake) return 0;
  s.gold -= stake; return stake;
};
DS.tourneyBetSettle = function (s, bet, winKey) {
  if (!bet || !bet.stake) return 0;
  var hit = bet.pick === winKey, pay = hit ? Math.round(bet.stake * bet.odds) : 0, t = DS.tourneyRec(s);
  if (pay) s.gold += pay;
  t.b++; if (hit) t.h++; if (pay > t.best) t.best = pay; t.net += pay - bet.stake;
  tRecSave(s, t);
  return pay;
};
DS.tourneyDone = function (s, champ) {
  var t = DS.tourneyRec(s); t.n++;
  if (champ) { t.ch.unshift({ n: clean(champ.n, 12), h: clean(champ.h, 16), c: String(champ.c || '').slice(0, 20), me: champ.me ? 1 : 0, at: Date.now() }); t.ch = t.ch.slice(0, TN.chN); }
  tRecSave(s, t); return t;
};


if (typeof window === 'undefined' || typeof document === 'undefined') return;
var ST = null, CH = { sig: null, at: 0, err: '', list: null, state: 'idle', mock: null };
function U() { return DS.ui; }
function G() { return DS.G; }
function A(n) { try { U().A(n); } catch (x) {} }
function esc(s) { return U().esc(s == null ? '' : s); }
function fmt(n) { return U().fmtN ? U().fmtN(n) : String(Math.round(n)); }
function mmss(t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
function webOn() { return !!(CH.mock || (DS.OnlineBE && DS.OnlineBE.name === 'firebase')); }
function sprOf(e, px) {
  var Ui = U(), s = G().save;
  if (e.lk && (DS.hallLookOK ? DS.hallLookOK(e.lk[0]) : DS.SPR && DS.SPR[e.lk[0]])) return Ui.sprTag(e.lk[0], e.lk[1] || '', px * (e.lk[2] || 1));      // 2.27.0 전당 챔프: 굳힌 모습
  if (e.champ) return Ui.sprTag(DS.lookName(e.champ.cls, e.champ.tier, e.champ.tk), '', px);
  if (e.key === 'h') return Ui.charSpr(heroOf(s), px);
  if (e.seat === 'bear') return Ui.charSpr(e.ch, px, null, e.m);
  var pl = DS.personLook ? DS.personLook(e.m, s) : null; if (pl) return Ui.sprTag(pl[0], pl[1], px * pl[2]);      // 2.6.0: 모습은 병과와 단을 따른다
  var M = DS.MERCS[e.m.type]; return M && M.big ? Ui.sprTag(M.sprite, M.pal, px * 0.75) : Ui.sprTag(e.m.type + '_' + e.m.g + '_' + (e.m.v || 0), '', px);
}
function frOf(e, px, sz) { return DS.gfr ? DS.gfr(e.champ ? 0 : e.g, sprOf(e, px), { lord: e.key === 'h', who: e.key === 'h' ? 'c' + G().save.hero : e.m && e.m.id != null ? 'm' + e.m.id : '', cls: sz || 'm' }) : sprOf(e, px); }      // 2.6.0: 명단 줄의 등급 테 초상
function crestOf(e, sz) {
  try {
    if (e.champ) return DS.houseCrest(e.champ.hs, sz, { lord: 1 });
    var s = G().save; if (e.key === 'h') return DS.houseCrestOf(s, heroOf(s), sz);
    return e.seat === 'bar' ? '<i class="ar-nocrest" style="width:' + sz + 'px;height:' + sz + 'px"></i>' : DS.houseCrest(e.ch.cls, sz);
  } catch (x) { return ''; }
}
function gradeCol(g) { return DS.gradeCol ? DS.gradeCol(g) : (DS.GRADES[g] || {}).col || '#a9a59b'; }      // 2.6.0: 등급색의 출처는 DS.GRADES 하나

function entry(key) {
  var e = entry0(key); if (!e || !ST || ST.mode !== 'tour' || ST.ext) return e;
  var c = ST.ev || (ST.ev = {}), v = c[key];
  if (!v) { var sp = tSpec(key, e), x = {}; for (var k in e) x[k] = e[k]; if (sp) { x.pow = sp.pw || DS.power(sp); x.even = !!sp.even; } v = c[key] = x; }
  return v;
}
function tSpec(key, e) { return key.indexOf('c:') === 0 ? DS.tourneyChampSpec(e.champ) : DS.tourneySpec(G().save, key); }
function entry0(key) {
  if (ST && ST.ext && own(ST.ext, key)) return ST.ext[key];      // 2.27.0 전당 결투: 밖에서 건넨 두 사람
  if (key && key.indexOf('c:') === 0) { var r = (CH.list || []).filter(function (x) { return 'c:' + x.id === key; })[0]; return r ? { key: key, champ: r, name: r.name, house: r.house, place: '다른 맹주 · ' + r.tier + '단', g: r.g, pow: r.pow, rec: null } : null; }
  return (ST.roster || []).filter(function (e) { return e.key === key; })[0] || null;
}
function specFor(key) { if (ST && ST.ext && own(ST.ext, key)) return clone(ST.ext[key].spec); if (ST && ST.mode === 'tour' && key) { var e1 = entry0(key); return e1 ? tSpec(key, e1) : null; } if (key && key.indexOf('c:') === 0) { var e = entry(key); return e ? DS.arenaChampSpec(e.champ) : null; } return specOf(G().save, key); }

DS.arenaCan = function () {
  var g = G(); if (!g || !g.save || !g.sim || !g.zone) return '아직 갈 수 없다';
  if (g.scn || g.ending || g.sim.combat || (g.sim.units || []).some(function (u) { return !u.dead && u.side === 'enemy' && u.aggro; })) return L.busy;
  return null;
};
DS.arenaOpen = function (o) {
  var why = DS.arenaCan(); if (why) { if (U()) U().toast(why); return null; }
  if (ST && ST.ov && ST.ov.isConnected) return ST.ov;
  o = o || {};
  var g = G(), s = g.save;
  ST = { scr: 'pick', tab: 'own', slot: 1, sel: [null, null], roster: DS.arenaRoster(s), pause: false, raf: 0 };
  if (!ST.roster.length) { U().toast('연무장에 설 사람이 없다'); ST = null; return null; }
  ST.sel[0] = ST.roster[0].key;
  var other = ST.roster.slice(1).sort(function (a, b) { return b.pow - a.pow; })[0]; ST.sel[1] = other ? other.key : null; ST.slot = other ? 0 : 1;
  var ov = U().overlay('<div class="ar-root"></div>', 'arena');
  ST.ov = ov; ST.root = ov.querySelector('.ar-root');
  if (g.view && !own(g.view, 'frame')) { g.view.frame = function () {}; ST.viewOff = true; }      // 본 장면 그리기는 쉰다 (본 장면의 시간은 창이 열려 있어 이미 멈춰 있다)
  ov.onclose = closeUp;
  ST.root.addEventListener('click', onClick);
  draw();
  return ov;
};
DS.arenaClose = function () { if (ST && ST.ov && ST.ov.close) { A('close'); ST.ov.close(); } };
function closeUp() {
  if (!ST) return;
  stopLoop();
  if (ST.hall && !ST.hallRes && ST.D) { try { if (ST.hall.live) ST.hall.live.leave(ST.D); else ST.D.run(); hallSettle(ST.D); } catch (x) { if (DS.DEBUG) throw x; } }      // 2.27.0: 싸우다 닫아도 그 판은 끝까지 돌려 기록한다 (지는 판을 닫아 피할 수 없다)
  var hallAfter = ST.hall && ST.hall.after;
  if (ST.T && ST.M && !ST.M.w && ST.D && ST.bet && ST.bet.locked) { try { ST.D.run(); var D = ST.D; tResolve(ST.M, (D.win === 'arA' ? D.A : D.B).arKey); } catch (x) {} }      // 싸우다 닫으면 그 판은 끝까지 돌려 배팅을 정산한다 (닫아서 돌려받는 길은 없다)
  var g = G();
  if (ST.viewOff && g.view) delete g.view.frame;
  g.last = performance.now();
  try { if (DS.Audio && g.zone) DS.Audio.bgm(DS.Audio.zoneTrack ? DS.Audio.zoneTrack(g.zone) : 'town'); } catch (x) {}
  ST = null;
  if (hallAfter) { try { hallAfter(); } catch (x) { if (DS.DEBUG) throw x; } }
}
function stopLoop() { if (ST && ST.raf) { cancelAnimationFrame(ST.raf); ST.raf = 0; } if (ST) { clearTimeout(ST.tm); clearTimeout(ST.tm2); } }

function draw() {
  if (!ST) return;
  var h = ST.scr === 'pick' ? pickHtml() : ST.scr === 'tset' ? tsetHtml() : ST.scr === 'tbr' ? tbrHtml() : ST.scr === 'tchamp' ? tchampHtml() : fightHtml();
  ST.root.innerHTML = h; U().hydrate(ST.root);
  if (((ST.scr === 'pick' && ST.tab === 'champ') || ST.scr === 'tset') && webOn() && CH.state === 'idle') champLoad();
  if (ST.scr === 'tbr') treeScroll();
}
function slotHtml(i) {
  var e = entry(ST.sel[i]), on = ST.slot === i ? ' on' : '';
  if (!e) return '<button class="ar-slot ' + (i ? 'R' : 'L') + on + '" data-ar="slot" data-s="' + i + '"><span class="ar-sl0">' + (i ? '홍' : '청') + '</span><small>아래에서 고른다</small></button>';
  return '<button class="ar-slot ' + (i ? 'R' : 'L') + on + '" data-ar="slot" data-s="' + i + '"><span class="ar-cor">' + (i ? '홍' : '청') + '</span><span class="ar-sp">' + frOf(e, 2) + '</span><b>' + esc(e.name) + '</b><small>' + esc(e.place) + '</small><em class="num">' + fmt(e.pow) + '</em></button>';
}
function rowHtml(e, used) {
  var r = e.rec, cur = ST.sel[ST.slot] === e.key;
  return '<li><button class="ar-row' + (cur ? ' cur' : '') + (used ? ' used' : '') + '" data-ar="pick" data-k="' + esc(e.key) + '"' + (used ? ' aria-disabled="true"' : '') + '>' +
    '<span class="ar-sp">' + frOf(e, 2) + '</span><span class="ar-cr">' + crestOf(e, 18) + '</span>' +
    '<span class="ar-nm"><b style="color:' + gradeCol(e.g) + '">' + esc(e.name) + '</b><small>' + esc(e.place) + (e.house ? ' · ' + esc(e.house) : '') + (e.ult ? ' · 필살기' : '') + '</small></span>' +
    '<span class="ar-pw"><b class="num">' + fmt(e.pow) + '</b><small>' + (r ? (r[0] || r[1] ? r[0] + '승 ' + r[1] + '패' : '첫 대결') : (e.champ && e.champ.at ? ago(e.champ.at) : '')) + '</small></span></button></li>';
}
function ago(t) { var d = Math.max(0, Date.now() - t) / 1000; return d < 3600 ? Math.max(1, Math.floor(d / 60)) + '분 전' : d < 86400 ? Math.floor(d / 3600) + '시간 전' : Math.floor(d / 86400) + '일 전'; }
function pickHtml() {
  var h = '<div class="ar-pick"><div class="ar-head"><b>' + L.title + '</b><small>' + L.sub + '</small><button class="ar-x" data-ar="x" aria-label="닫기">✕</button></div>' + modeHtml();
  h += '<button class="xe-door" data-ar="exp">다섯 고개 <span>우리 부대의 하루 도전 ›</span></button>';
  h += '<div class="ar-slots">' + slotHtml(0) + '<i class="ar-vs">VS</i>' + slotHtml(1) + '</div>';
  if (webOn()) h += '<nav class="ar-tabs" role="tablist"><button data-ar="tab" data-t="own"' + (ST.tab === 'own' ? ' aria-selected="true"' : '') + '>우리 사람</button><button data-ar="tab" data-t="champ"' + (ST.tab === 'champ' ? ' aria-selected="true"' : '') + '>다른 맹주</button></nav>';
  h += '<p class="ar-hint">' + (ST.tab === 'champ' ? '고른 맹주는 홍 쪽에 선다. 기록으로만 싸운다.' : (ST.slot ? '홍' : '청') + ' 자리에 세울 사람을 누른다') + '</p><ul class="ar-list">';
  if (ST.tab === 'champ') {
    if (CH.state === 'loading' || CH.state === 'idle') h += '<li class="ar-msg">기록을 펼치는 중</li>';
    else if (CH.state === 'err') h += '<li class="ar-msg">' + L.noChamp + '</li>';
    else if (!CH.list.length) h += '<li class="ar-msg">' + L.noneChamp + '</li>';
    else CH.list.forEach(function (r) { h += rowHtml(entry('c:' + r.id), false); });
  } else ST.roster.forEach(function (e) { h += rowHtml(e, ST.sel[1 - ST.slot] === e.key); });
  var ok = ST.sel[0] && ST.sel[1] && ST.sel[0] !== ST.sel[1];
  h += '</ul><p class="ar-rule">연무장 규칙: 서로 체력을 ' + AR.hpMul + '배로 겨룬다. 가방은 들고 들어가지 않는다.</p><div class="ar-foot"><button class="btn gold wide" data-ar="go"' + (ok ? '' : ' disabled') + '>대결 시작</button></div></div>';
  return h;
}
function fightHtml() {
  var a = entry(ST.sel[0]), b = entry(ST.sel[1]);
  function bar(e, i) { return '<div class="ar-hp ' + (i ? 'R' : 'L') + '"><span class="ar-cr">' + crestOf(e, 18) + '</span><b>' + esc(e.name) + '</b><i class="ar-bar"><u></u><s></s></i>' + [['g', '행동'], ['m', '마나'], ['u', '필살']].map(function (v) { return '<i class="ar-vb ' + v[0] + '"><small>' + v[1] + '</small><q><u></u></q><em class="num"></em></i>'; }).join('') + '</div>'; }
  return '<div class="ar-fight"><div class="ar-hud">' + bar(a, 0) + '<b class="ar-clock num">0:00</b>' + bar(b, 1) + '</div>' +
    '<div class="ar-stage"><canvas class="px ar-cv"></canvas><i class="ar-std T" aria-hidden="true"></i><i class="ar-std B" aria-hidden="true"></i><div class="ar-cut L" hidden></div><div class="ar-cut R" hidden></div><div class="ar-ko" hidden></div></div>' +
    '<p class="ar-tcast ar-cast" aria-live="polite"><i>해설</i><span></span></p>' +      // 2.6.1: 겨루는 화면에도 해설 한 줄 (무술대회의 것과 같은 꼴)
    (ST.hall && ST.hall.live ? '<div class="ar-ctl lv">' + ST.hall.live.ctlHtml() : ST.hall && DS.duelPad ? '<div class="ar-ctl lv">' + DS.duelPad.html : '<div class="ar-ctl"><button class="sy" data-ar="pause"><b>Ⅱ</b><small>멈춤</small></button>') + (ST.hall && (ST.hall.live || DS.duelPad) ? '' : ST.T || ST.hall ? '<button class="sy" data-ar="tskip"><b>»</b><small>결과만</small></button>' : '<button class="sy" data-ar="quit"><b>✕</b><small>그만</small></button>') + '</div>' +
    introHtml(a, b) + '<div class="ar-res" hidden></div></div>';
}
function card(e, i) {
  var gr = 0; if (ST.hall && DS.duelGrit) { try { gr = DS.duelGrit(specFor(ST.sel[0]), specFor(ST.sel[1]))[i]; } catch (x) { gr = 0; } }      // 7.1.1 모자란 쪽의 패기
  var k = ST.T && ST.luck ? ST.luck[i] : null;
  return '<div class="ar-ic ' + (i ? 'R' : 'L') + '"><span class="ar-cor">' + (i ? '홍' : '청') + '</span><span class="ar-icr">' + crestOf(e, 30) + '</span><span class="ar-isp">' + sprOf(e, 4) + '</span><b>' + esc(e.name) + '</b><small>' + esc(e.place) + (e.house ? '<br>' + esc(e.house) : '') + '</small><em><small>전투력</small> <b class="num">' + fmt(e.pow) + '</b></em>' +
    (k ? '<p class="ar-luck ' + (k.f > 1.005 ? 'up' : k.f < 0.995 ? 'dn' : '') + '">' + esc(DS.tourneyLuckText(k)) + '</p>' : '') + (gr > 1 ? '<p class="ar-grit">패기 +' + Math.round((gr - 1) * 100) + '%</p>' : '') + '</div>';
}
function introHtml(a, b) {
  return '<div class="ar-intro" data-ar="skip">' + (ST.T && ST.M ? '<p class="ar-itag">' + LT.title + ' · ' + DS.tourneyRoundName(ST.T, ST.M.r) + (ST.M.r < ST.T.R.length - 1 ? ' ' + (ST.M.i + 1) + '경기' : '') + '</p>' : '') +
    card(a, 0) + '<i class="ar-ivs">VS</i>' + card(b, 1) + '<b class="ar-go">대결!</b>' + (ST.hall ? '<p class="ar-inote">' + esc(ST.hall.note || '') + '</p>' : b.champ ? '<p class="ar-inote">' + L.champ + '</p>' : '') + (ST.T && ST.bet && ST.bet.locked ? '<p class="ar-inote">' + betLine(ST.bet) + '</p>' : '') + '</div>';
}

function onClick(ev) {
  var t = ev.target.closest('[data-ar]'); if (!t || !ST) return;
  var k = t.dataset.ar;
  if (k === 'x') { DS.arenaClose(); return; }
  if (k === 'exp') { DS.expOpen(); return; }
  if (k === 'lv' && ST.hall && !ST.hall.live && ST.pad) { if (ST.phase === 'fight') ST.pad.press(t, ST.D, function (op, a, b) { return ST.D.cmd('arA', op, a, b); }, 0); return; }
  if (k === 'lv' && ST.hall && ST.hall.live) { if (ST.phase === 'fight') ST.hall.live.click(t, ST.D, ST.view); return; }
  if (k === 'dpick') { if (ST.phase === 'fight' && ST.hall && DS.duelPickHit) DS.duelPickHit(funSt(), t); return; }      // 8.4.0 비책
  if (k === 'dfhit' || k === 'dfsay') { if (ST.phase === 'fight' && ST.hall && DS.duelFunHit) { if (k === 'dfhit') DS.duelFunHit(funSt()); else DS.duelFunSay(funSt(), t); } return; }      // 8.1.0
  if (k === 'rps') {      // 7.0.0 가위바위보를 낸다
    var Dr = ST.D, pr = +t.dataset.p, ir = +t.dataset.id; if (!Dr || !Dr.rps || Dr.rps.id !== ir || ST.rpk && ST.rpk.id === ir) return;
    var okr = ST.hall.live ? ST.hall.live.rps(pr, ir) : Dr.rpsPick('arA', pr, ir); if (okr) ST.rpk = { id: ir, a: pr }; A(okr ? 'ok' : 'deny'); return;
  }
  if (k === 'tskip' && ST.hall) { var Dh = ST.D; if (!Dh || ST.phase === 'ko' || ST.phase === 'done') return; A('tap'); if (ST.phase === 'intro') begin(); Dh.run(); Dh.sim.drain(); return; }      // 2.27.0 전당 결투: 결과만
  if (k === 'mode' || k.charAt(0) === 't' && k !== 'tab') { if (tClick(k, t)) return; }
  if (k === 'slot') { ST.slot = +t.dataset.s; if (ST.slot === 0 && ST.tab === 'champ') ST.tab = 'own'; A('tap'); draw(); return; }
  if (k === 'tab') { ST.tab = t.dataset.t; if (ST.tab === 'champ') ST.slot = 1; A('tap'); if (ST.tab === 'champ' && CH.state === 'err') CH.state = 'idle'; draw(); return; }
  if (k === 'pick') {
    var key = t.dataset.k; if (ST.sel[1 - ST.slot] === key) { A('deny'); return; }
    ST.sel[ST.slot] = key; A('tap');
    if (ST.slot === 0 && !ST.sel[1]) ST.slot = 1; else if (ST.slot === 1 && !ST.sel[0]) ST.slot = 0;
    draw(); return;
  }
  if (k === 'go') { if (ST.sel[0] && ST.sel[1] && ST.sel[0] !== ST.sel[1]) { A('ok'); start(); } return; }
  if (k === 'skip') { if (ST.phase === 'intro') begin(); return; }
  if (k === 'pause') { ST.pause = !ST.pause; A('tap'); t.querySelector('b').textContent = ST.pause ? '▶' : 'Ⅱ'; t.querySelector('small').textContent = ST.pause ? '잇기' : '멈춤'; return; }
  if (k === 'quit') { A('cancel'); stopLoop(); ST.scr = 'pick'; ST.D = null; ST.view = null; draw(); return; }
  if (k === 'again') { A('ok'); start(); return; }
  if (k === 'other') { A('tap'); stopLoop(); ST.scr = 'pick'; ST.D = null; ST.view = null; ST.roster = DS.arenaRoster(G().save); draw(); return; }
}


function start() {
  stopLoop();
  var a = specFor(ST.sel[0]), b = specFor(ST.sel[1]);
  if (!a || !b) { U().toast('그 사람을 세울 수 없다'); ST.scr = ST.T ? 'tbr' : 'pick'; draw(); return; }
  ST.scr = 'fight'; ST.pause = false; draw();
  var D = DS.arenaDuel(a, b, ST.T ? { luck: ST.luck, hpk: DS.tourneyHpk(a, b) } : ST.hall ? { seed: ST.hall.seed || 0, live: ST.hall.live ? 1 : 0, ctl: 1, rps: { me: 'arA' } } : undefined); if (!D) { ST.scr = ST.T ? 'tbr' : 'pick'; draw(); return; }
  ST.D = D; ST.phase = 'intro'; ST.koAt = 0; ST.said = {}; ST.stdSig = ''; ST.half = 0;

  try { if (ST.hall && ST.hall.live) { if (ST.hall.live.bar) ST.hall.live.bar(D, ST.root); } else if (ST.hall && DS.duelPad) { ST.pad = DS.duelPad.make('arA', 1); ST.pad.hud(D, ST.root, performance.now()); } } catch (x) { if (DS.DEBUG) throw x; }
  var cv = ST.root.querySelector('.ar-cv'), V = new DS.View(cv);
  ST.view = V; V.mtag = 'all'; V.liveDuel = !!(ST.hall && ST.hall.live);      // 실시간 결투는 두 기기가 같은 걸음으로 간다
  ST.rpk = null;
  V.setScene(D.sim, { rows: AR.map, theme: 'highland', seed: 39, pois: [], decor: [] });
  V.focus = null; V.inset = { top: 0, bottom: 0 };
  ST.last = performance.now();
  try { DS.Audio.bgm('battle'); } catch (x) {}
  ST.raf = requestAnimationFrame(loop);
  var intro = ST.root.querySelector('.ar-intro'); if (intro) { void intro.offsetWidth; intro.classList.add('on'); }
  A('open');
  ST.tm = setTimeout(function () { if (ST && ST.phase === 'intro') { var go = ST.root.querySelector('.ar-go'); if (go) go.classList.add('on'); A('slam'); } }, U().calm() ? 300 : 1300);
  ST.tm2 = setTimeout(function () { if (ST && ST.phase === 'intro') begin(); }, U().calm() ? 900 : 2300);
}
function begin() {
  if (!ST || ST.phase !== 'intro') return;
  ST.phase = 'fight'; clearTimeout(ST.tm); clearTimeout(ST.tm2);
  if (ST.hall && ST.hall.live && ST.hall.live.begin) { try { ST.hall.live.begin(ST.D, ST.view, ST.root); } catch (x) { if (DS.DEBUG) throw x; } }
  var intro = ST.root.querySelector('.ar-intro'); if (intro) { intro.classList.add('out'); setTimeout(function () { if (intro.parentNode) intro.remove(); }, 260); }
  if (ST.D.grit && ST.view) [ST.D.A, ST.D.B].forEach(function (u) { var f = ST.D.grit[u.id]; if (f > 1) { ST.view.float(u.x, u.y, '패기 +' + Math.round((f - 1) * 100) + '%', '#9ff0c8', { dy: -24, life: 2.4, s: 1.2 }); castSay(nameOf(u) + ' 쪽이 이를 악뭅니다. 체력과 피해가 ' + Math.round((f - 1) * 100) + '% 오릅니다!'); } });
  barkSoon(ST.D.A, 'open', 200); barkSoon(ST.D.B, 'open', 1500);
  var ea = entry(ST.sel[0]), eb = entry(ST.sel[1]), D0 = ST.D;
  if (!(D0.grit && (D0.grit.arA > 1 || D0.grit.arB > 1))) castSay(ST.T && ST.cast ? ST.cast : sayIn(L.duel, 'open', { a: ea ? ea.name : '', b: eb ? eb.name : '' }));
  if (!ST.T && ea && eb) setTimeout(function () { if (!ST || ST.D !== D0 || ST.phase !== 'fight') return; var hi = ea.pow >= eb.pow ? ea : eb, lo = hi === ea ? eb : ea, q = hi.pow / Math.max(1, lo.pow); castSay(q < 1.12 ? say('even', {}) : say('lop', { f: hi.name, u: lo.name })); }, 3200);
  if (ST.T && ST.luck && ST.view) [ST.D.A, ST.D.B].forEach(function (u, i) { var k = ST.luck[i]; if (k) ST.view.float(u.x, u.y, DS.tourneyLuckText(k), k.f >= 1 ? '#9fe08a' : '#ff9a8a', { dy: -22, life: 2.2, s: 1 }); });
}
function bark(u, kind) { if (!ST || !ST.view || !u || (G().save.opt && G().save.opt.bark === false)) return; ST.view.bark(u.id, pick(L[kind]), 2.1); }
function barkSoon(u, kind, ms) { setTimeout(function () { if (ST && ST.D && ST.view) bark(u, kind); }, ms); }
function loop(now) {
  if (!ST || !ST.view || !ST.D) return;
  ST.raf = requestAnimationFrame(loop);
  var dt = Math.min(0.05, Math.max(0, (now - ST.last) / 1000)); ST.last = now;
  var D = ST.D, evs = [], slow = 1;
  if (ST.koAt) { var kt = (now - ST.koAt) / 1000; slow = kt < 1.3 ? 0.28 : 1; }
  try {
    ST.view.pace = !ST.hall ? 1 : (D.rps || D.clash || D.pk && !D.pk.over) && !D.done ? 0.02 : DS.DUEL_PACE || 1;      // 7.0.0: 도전 결투는 절반 빠르기 · 가위바위보 동안은 싸움이 멎는다
    if (ST.phase === 'fight' && !ST.pause) evs = ST.hall && ST.hall.live ? ST.hall.live.pump(D, now, ST.view, ST.root) || [] : ST.hall ? D.step(dt * DS.DUEL_PACE, false, dt) : D.step(dt);
    if (!ST || !ST.view || ST.D !== D) return;      // 실시간 결투가 무효가 되어 그사이 창이 닫혔다
    if (ST.view.W !== ST.view.cv.clientWidth || ST.view.H !== ST.view.cv.clientHeight) ST.view.resize();      // 7.3.3: 싸움터의 크기가 바뀌면 다시 잰다
    ST.view.frame(dt * slow, evs);
    if (ST.koAt && ST.loser) ST.view.vu[ST.loser] && (ST.view.vu[ST.loser].alpha = 0.45);
  } catch (x) { if (DS.loopErr) DS.loopErr(x, 'arena'); }
  for (var i = 0; i < evs.length; i++) onEv(evs[i]);
  hud(); stands();
  if (ST.phase === 'fight' && !ST.half && !D.mo && D.t > AR.tmax / 2) { ST.half = 1; castSay(sayIn(L.duel, 'half', {})); }
  if (D.done && ST.phase === 'fight') finish();
}
function funSt() {
  var lv = ST.hall && ST.hall.live, me = lv && lv.side ? lv.side : 'arA', D = ST.D;
  return { D: D, me: me, root: ST.root, view: ST.view, phase: ST.phase, live: !!lv, say: castSay, name: function (s) { return nameOf(s === 'arA' ? D.A : D.B); }, send: function (op, a, b) { return lv ? lv.fun(op, a, b) : D.cmd(me, op, a, b); } };
}
function onEv(e) {
  var D = ST.D;
  if (e.t === 'duelsay' || e.t === 'duelzap') { if (e.t === 'duelzap' || !(G().save.opt && G().save.opt.bark === false)) DS.duelFunEv(funSt(), e); return; }
  if (e.t === 'ult') { var u = D.sim.byId[e.id], S = SK[e.sk]; if (u && S) { cut(u, S); castSay(sayIn(L.duel, 'ult', { w: nameOf(u), s: S.name })); } }
  if (e.t === 'hit' && (e.id === 'arA' || e.id === 'arB')) { var v = D.sim.byId[e.id]; if (v && !ST.said[v.id] && v.hp > 0 && v.hp < v.mhp * 0.35) { ST.said[v.id] = 1; bark(v, 'low'); castSay(sayIn(L.duel, 'low', { u: nameOf(v) })); } }
}
function cut(u, S) {

  var left = u.side === 'ally', el = ST.root.querySelector(left ? '.ar-cut.L' : '.ar-cut.R'); if (!el) return;
  el.classList.remove('on');
  var job = DS.ascUltJob(S);
  el.classList.toggle('asc', !!job);
  el.innerHTML = '<small>' + (left ? '청팀' : '홍팀') + (job ? ' · 11단 ' + esc(job) : ' 필살기') + '</small><b>' + esc(S.name) + '</b>'; el.hidden = false;
  void el.offsetWidth; el.classList.add('on'); A('ultReady');
  clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; el.classList.remove('on'); }, job ? 1450 : 1200);
}
function hud() {
  var D = ST.D, r = ST.root;
  [[D.A, '.ar-hp.L'], [D.B, '.ar-hp.R']].forEach(function (p) {
    var u = p[0], el = r.querySelector(p[1]); if (!el) return;
    var f = Math.max(0, Math.min(1, u.hp / u.mhp)), bar = el.querySelector('.ar-bar u'), lag = el.querySelector('.ar-bar s');
    bar.style.width = (f * 100).toFixed(1) + '%';
    var lw = parseFloat(lag.style.width || '100'); if (lw < f * 100) lw = f * 100; else lw = Math.max(f * 100, lw - 0.6); lag.style.width = lw.toFixed(1) + '%';
    el.classList.toggle('low', f < 0.3);
    [['.g', u.gauge], ['.m', u.mmp ? 100 * u.mp / u.mmp : null], ['.u', u.ult ? u.uc || 0 : null]].forEach(function (v) {      // 7.2.0 행동력 · 마나 · 필살기
      var b = el.querySelector('.ar-vb' + v[0]), has = v[1] != null;
      var w = has ? Math.max(0, Math.min(100, Math.round(v[1] || 0))) : -1;
      if (b._w === w) return;
      b._w = w; b.querySelector('u').style.width = Math.max(0, w) + '%';
      b.querySelector('em').textContent = has ? w + '%' : '없음';
      b.classList.toggle('off', !has); b.classList.toggle('full', w === 100);
    });
  });
  if (D.mo && DS.rpsView && ST.phase !== 'done') {
    if (!ST.hall.live && DS.duelPad) { if (!ST.pad) ST.pad = DS.duelPad.make('arA', 1); ST.pad.hud(D, r, performance.now()); }
    var me = ST.hall.live && ST.hall.live.side ? ST.hall.live.side : 'arA';
    DS.rpsView({ D: D, me: me, root: r, view: ST.view, say: castSay, pend: ST.rpk, name: function (s) { return nameOf(s === 'arA' ? D.A : D.B); } });
    if (ST.hall && D.field && DS.duelFunView) DS.duelFunView(funSt());
  }
  var c = r.querySelector('.ar-clock'); if (c) c.textContent = mmss(D.wt != null ? D.wt : D.t);
}
function finish() {
  var D = ST.D, V = ST.view, g = G(), s = g.save;
  ST.phase = 'ko'; ST.koAt = performance.now();
  var win = D.sim.byId[D.win], lose = win === D.A ? D.B : D.A;
  ST.loser = D.how === 'ko' || D.how === 'out' ? lose.id : null;
  if (V) { V.focus = lose.id; V.snap = false; V.flashA = 0.12; V.shake = Math.max(V.shake || 0, 0.45); if (V.hitStop) V.hitStop(0.14); V.float(lose.x, lose.y, D.how === 'ko' ? '쓰러졌다' : D.how === 'out' ? '나갔다' : '판정', '#ffd75e', { dy: -14, life: 1.6, s: 1.3 }); }
  A('slam'); U().haptic(30);
  var ko = ST.root.querySelector('.ar-ko'); if (ko) { ko.innerHTML = '<b>' + (D.how === 'ko' ? '결착!' : D.how === 'out' ? '상대가 나갔다' : '시간 끝, 판정') + '</b>'; ko.hidden = false; void ko.offsetWidth; ko.classList.add('on'); }
  var cvs = ST.root.querySelector('.ar-cv'); if (cvs && !U().calm()) cvs.classList.add('ko');

  var wk = win.arKey, lk = lose.arKey, champ = wk.indexOf('c:') === 0 ? 'lose' : lk.indexOf('c:') === 0 ? 'win' : null;
  if (ST.hall) hallSettle(D);      // 2.27.0 전당 결투: 전당 기록만 (연무장 재미 기록에는 넣지 않는다)
  else if (ST.T) tResolve(ST.M, wk);      // 무술대회: 대진표와 배팅만 (1:1 재미 기록에는 넣지 않는다)
  else try { recAdd(s, wk, lk, champ); U().persist(); } catch (x) {}
  ST.res = { win: win, lose: lose, how: D.how, t: D.wt || D.t, dmg: D.dmg, ults: D.ults, mo: D.mo };
  castSay(ST.T && ST.lastR && ST.lastR.m === ST.M && ST.lastR.cast ? ST.lastR.cast : D.how === 'out' ? nameOf(lose) + ' 쪽이 자리를 떴습니다. ' + nameOf(win) + '의 승리.' : sayIn(L.duel, D.how === 'ko' ? 'ko' : 'time', { w: nameOf(win), l: nameOf(lose) }));
  ST.tm = setTimeout(function () { if (ST && ST.D === D) bark(win, 'win'); }, 1000);
  ST.tm2 = setTimeout(function () { if (ST && ST.D === D) result(); }, U().calm() ? 700 : 1900);
}
function result() {
  var R = ST.res, s = G().save, el = ST.root.querySelector('.ar-res'); if (!el) return;
  ST.phase = 'done';
  if (ST.T) { tResult(el, R); return; }
  if (ST.hall) { hallResult(el, R); return; }
  var we = entry(R.win.arKey), le = entry(R.lose.arKey), rw = R.win.arKey.charAt(0) !== 'c' ? recOf(s, R.win.arKey) : null;
  var ko = ST.root.querySelector('.ar-ko'); if (ko) ko.hidden = true;
  function line(u, e) { return '<li><span class="ar-cr">' + crestOf(e, 16) + '</span><b>' + esc(e.name) + '</b><span>준 피해 <b class="num">' + fmt(R.dmg[u.id] || 0) + '</b>' + (R.ults[u.id] ? ' · 필살기 ' + R.ults[u.id] + '번' : '') + '</span></li>'; }
  var A0 = ST.D.A, B0 = ST.D.B;
  el.innerHTML = '<div class="ar-rcard"><small class="ar-rk">' + (R.how === 'ko' ? '쓰러뜨려 이겼다' : '판정으로 이겼다') + '</small><span class="ar-rsp">' + sprOf(we, 4) + '</span><span class="ar-rcr">' + crestOf(we, 28) + '</span>' +
    '<h2>' + esc(we.name) + ' 승리</h2><p class="ar-rsub">' + esc(we.place) + (rw ? ' · 연무장 ' + rw[0] + '승 ' + rw[1] + '패' : '') + '</p>' +
    '<ul class="ar-rl">' + line(A0, entry(A0.arKey)) + line(B0, entry(B0.arKey)) + '<li class="ar-rt"><span>걸린 시간</span><b class="num">' + mmss(R.t) + '</b></li></ul>' +
    '<p class="ar-rnote">승부는 기록에만 남는다. 다친 이도 얻은 것도 없다. 자존심만 빼고.</p>' +
    '<div class="ar-rbtn"><button class="btn gold" data-ar="again">다시</button><button class="btn" data-ar="other">다른 대결</button><button class="btn" data-ar="x">나가기</button></div></div>';
  U().hydrate(el); el.hidden = false; void el.offsetWidth; el.classList.add('on'); A('win');
}



DS.arenaHallDuel = function (o) {
  var why = DS.arenaCan(); if (why) { if (U()) U().toast(why); return null; }
  if (ST && ST.ov && ST.ov.isConnected) DS.arenaClose();
  var g = G();
  ST = { scr: 'fight', mode: 'duel', tab: 'own', slot: 1, hall: o, ext: { 'x:a': o.a, 'x:b': o.b }, sel: ['x:a', 'x:b'], roster: [], pause: false, raf: 0 };
  var ov = U().overlay('<div class="ar-root"></div>', 'arena arhall');
  ST.ov = ov; ST.root = ov.querySelector('.ar-root');
  if (g.view && !own(g.view, 'frame')) { g.view.frame = function () {}; ST.viewOff = true; }
  ov.onclose = closeUp;
  ST.root.addEventListener('click', onClick);
  ST.root.addEventListener('pointerdown', function (ev) {      // 싸움터를 찍으면 그 칸으로 간다
    if (!ST || !ST.hall || !(ST.hall.live || ST.pad) || ST.phase !== 'fight' || !ST.view || !ev.target.closest || !ev.target.closest('.ar-cv')) return;
    var tl = ST.view.tileAt(ev.clientX, ev.clientY); if (ST.hall.live) ST.hall.live.tap(tl.x, tl.y, ST.D, ST.view); else if (!ST.pause && !ST.D.rps) ST.pad.tap(tl.x, tl.y, ST.D, ST.view, function (op, a, b) { return ST.D.cmd('arA', op, a, b); });
  });
  start();
  return ov;
};

DS.arenaHallAbort = function () { if (ST && ST.hall) { ST.hallRes = { win: false, off: false, 'void': 1 }; DS.arenaClose(); return true; } return false; };
DS.arenaHallOn = function () { return !!(ST && ST.hall && ST.ov && ST.ov.isConnected); };
function hallSettle(D) {
  if (!ST || !ST.hall || ST.hallRes) return;
  var r = null; try { r = ST.hall.onDone({ win: D.win === 'arA', how: D.how, t: D.t }); } catch (x) { if (DS.DEBUG) throw x; }
  ST.hallRes = r || { win: D.win === 'arA', off: false };
}
function hallResult(el, R) {
  var o = ST.hall, info = ST.hallRes || {}, me = entry('x:a'), th = entry('x:b'), meB = !!(o.b && o.b.mine && !(o.a && o.a.mine)), won = R.win === (meB ? ST.D.B : ST.D.A);      // 5.3.0: 실시간 결투의 손님은 홍 쪽이 나다
  var ko = ST.root.querySelector('.ar-ko'); if (ko) ko.hidden = true;
  function line(u, e) { return '<li><span class="ar-cr">' + crestOf(e, 16) + '</span><b>' + esc(e.name) + '</b><span>준 피해 <b class="num">' + fmt(R.dmg[u.id] || 0) + '</b>' + (R.ults[u.id] ? ' · 필살기 ' + R.ults[u.id] + '번' : '') + (R.mo && R.mo[u.id] != null ? ' · 기세 ' + DS.moPct(R.mo[u.id]) : '') + '</span></li>'; }
  var we = R.win === ST.D.A ? me : th;
  el.innerHTML = '<div class="ar-rcard ' + (won ? 'hlwin' : 'hllose') + '"><small class="ar-rk">' + (R.how === 'ko' ? '쓰러뜨려 끝났다' : R.how === 'out' ? '한쪽이 자리를 떠서 끝났다' : '판정으로 끝났다') + '</small><span class="ar-rsp">' + sprOf(we, 4) + '</span><span class="ar-rcr">' + crestOf(we, 28) + '</span>' +
    '<h2>' + (won ? '승리' : '패배') + '</h2><p class="ar-rsub">' + esc(we.name) + ' 승 · ' + esc(o.line ? o.line(info) : '') + '</p>' +
    '<ul class="ar-rl">' + line(ST.D.A, me) + line(ST.D.B, th) + '<li class="ar-rt"><span>걸린 시간</span><b class="num">' + mmss(R.t) + '</b></li></ul>' +
    '<div class="ar-rbtn one"><button class="btn gold" data-ar="x">' + esc(o.back || '나가기') + '</button></div></div>';
  U().hydrate(el); el.hidden = false; void el.offsetWidth; el.classList.add('on'); A(won ? 'win' : 'cancel');
}


var LT = L.t = {
  title: '천하제일 무술대회', sub: '최대 16명. 사람이 모자라면 있는 만큼으로 연다.',
  duel: '1:1 대결', auto: '자동 배치', man: '수동 배치',
  hAuto: '전투력 순으로 16명까지 뽑아 시드를 정한다.', hMan: '누른 순서가 시드다. 다시 누르면 뺀다.',
  go: '대회 개최', few: '두 명 이상 있어야 연다',
  rule: '10단 이하는 모두 11단 레벨 1의 능력치로 싸운다. 누구든 우승할 수 있다. 경기마다 기세(공격·체력 ±, 선공·급소·투지·철벽)가 붙는다. 배팅은 골드만 오간다.',
  watch: '관람', quick: '결과만 보기', all: '남은 경기 모두 결과만',
  cast: {
    open: ['천하제일 무술대회, 지금 시작합니다.', '관중석이 꽉 찼습니다. 절반은 선대입니다.', '중계에 저, 훈수에 선대 단톡방입니다.'],
    even: ['전투력이 비슷합니다. 끝까지 봐야 압니다.', '팽팽합니다. 해설도 모르겠습니다.', '누가 이겨도 이상하지 않습니다. 제 배팅만 이상합니다.'],
    lop: ['{f:이가} 앞선다는 평입니다. 이변이 나올까요?', '전력 차이가 큽니다. 그래도 꺾이지 않는 마음이 있습니다.', '{u}에게는 기세가 필요합니다. 기합도요.'],
    fin: ['드디어 결승입니다. 천하제일이 가려집니다.', '마지막 승부입니다. 볼일은 지금 보고 오십시오.'],
    upset: ['이변입니다! {w:이가} 강자를 꺾었습니다.', '배당표가 뒤집혔습니다. {w}의 승리!', '{w:이가} 해냈습니다. 해설은 틀렸습니다. 죄송합니다.'],
    fav: ['예상대로 {w:이가} 올라갑니다.', '{w}, 무난하게 다음 판으로 갑니다.', '{w}의 승리. 이변은 없었습니다. 배당도 얇습니다.'],
    champ: ['{w:이가} 천하제일의 자리에 올랐습니다!', '오늘의 천하제일은 {w}입니다. 내일은 모릅니다.', '{w}, 천하제일! 선대 단톡방이 기립했습니다.']
  }
};

L.duel = {
  open: ['중앙광장 만석입니다. 늦으신 분은 베란다에서 봐 주세요.', '{a} 대 {b}. 다치는 건 자존심뿐입니다.', '중계에 저, 훈수에 선대 단톡방입니다.'],
  ult: ['{w}의 필살기, 「{s}」! 관중석이 일어났습니다.', '나왔습니다, 「{s}」. 선대들도 받아 적습니다.', '{w:이가} 아껴 둔 것을 꺼냈습니다.'],
  low: ['{u:이가} 흔들립니다. 단톡방이 조용해졌습니다.', '{u}, 위태롭습니다. 그래도 서 있습니다.', '{u:이가} 밀립니다. 기합이 필요합니다.'],
  half: ['절반이 지났습니다. 아직 둘 다 서 있습니다.', '길어집니다. 판정까지 갈지도 모릅니다.'],
  ko: ['끝났습니다. {w}의 승리!', '{w:이가} 이겼습니다. 진 쪽이 밥값을 냅니다.', '{l:이가} 넘어졌습니다. 다친 건 자존심뿐입니다.'],
  time: ['시간이 다 됐습니다. 판정은 {w}의 승리.', '판정입니다. {w:이가} 조금 더 버텼습니다.']
};
function sayIn(tab, kind, m) { return pick(tab[kind] || ['']).replace(/\{(\w)(?::(\S+?))?\}/g, function (_, k, j) { var n = (m && m[k]) || ''; return j ? U().josa(n, j) : n; }); }
function castSay(txt) {      // 해설 줄을 바꾼다 (같은 글이면 그대로)
  if (!ST || !ST.root || !txt) return; var el = ST.root.querySelector('.ar-cast span'); if (!el || el.textContent === txt) return;
  el.textContent = txt; var p = el.parentNode; p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop'); ST.castAt = performance.now();
}
function nameOf(u) { var e = u && entry(u.arKey); return e ? e.name : ''; }

function stands() {
  var V = ST && ST.view, r = ST && ST.root; if (!V || !r || !V.screenOf || !V.mh) return;
  var top = Math.round(V.screenOf(0, 0).y - 8 * V.k), bot = Math.round(V.H - (V.screenOf(0, V.mh - 1).y + 8 * V.k)), sig = top + ':' + bot; if (ST.stdSig === sig) return; ST.stdSig = sig;
  var T = r.querySelector('.ar-std.T'), B = r.querySelector('.ar-std.B');
  if (T) { T.style.height = Math.max(0, top) + 'px'; T.hidden = top < 14; } if (B) { B.style.height = Math.max(0, bot) + 'px'; B.hidden = bot < 14; }
}
function say(kind, m) {
  return pick(LT.cast[kind]).replace(/\{(\w)(?::(\S+?))?\}/g, function (_, k, j) { var n = m[k] || ''; return j ? U().josa(n, j) : n; });
}
function modeHtml() {
  var t = ST.mode === 'tour';
  return '<nav class="ar-mode" role="tablist"><button data-ar="mode" data-m="duel"' + (t ? '' : ' aria-selected="true"') + '>' + LT.duel + '</button><button data-ar="mode" data-m="tour"' + (t ? ' aria-selected="true"' : '') + '><i>天</i>' + LT.title + '</button>' + (DS.hallOpen ? '<button data-ar="mode" data-m="hall"><i>殿</i>전설의 전당</button>' : '') + '</nav>';
}
function isChamp(e) { return !!(e && e.champ); }
function pool() {
  var out = (ST.roster || []).map(function (e) { return entry(e.key); });
  if (webOn() && CH.state === 'ok') (CH.list || []).forEach(function (r) { var e = entry('c:' + r.id); if (e) out.push(e); });
  return out;
}
function byPow(a, b) { return b.pow - a.pow; }
function autoKeys() {      // 맹주 + 다른 맹주(8까지) + 나머지는 전투력 순으로 16 → 전투력 순이 시드
  var P = pool(), me = P.filter(function (e) { return e.key === 'h'; }), ch = P.filter(isChamp).sort(byPow).slice(0, 8), rest = P.filter(function (e) { return e.key !== 'h' && !isChamp(e); }).sort(byPow);
  return me.concat(ch, rest).slice(0, TN.max).sort(byPow).map(function (e) { return e.key; });
}
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function sizeText(n) {
  if (n < TN.min) return LT.few;
  var P = 2; while (P < n) P *= 2;
  return n + '명 · ' + (P === 2 ? '결승만' : P + '강부터') + (P > n ? ' · 부전승 ' + (P - n) : '');
}
function crestKey(e) { return !e ? '' : e.champ ? 'C:' + e.champ.hs : e.key === 'h' ? 'h' : e.seat === 'bar' ? '' : (e.ch && e.ch.cls) || ''; }
function crestByKey(c, sz) {
  try {
    var s = G().save;
    if (c === 'h') return DS.houseCrestOf(s, heroOf(s), sz);
    if (c && c.indexOf('C:') === 0 && own(DS.CLASSES, c.slice(2))) return DS.houseCrest(c.slice(2), sz, { lord: 1 });
    if (c && own(DS.CLASSES, c)) return DS.houseCrest(c, sz);
  } catch (x) {}
  return '<i class="ar-nocrest" style="width:' + sz + 'px;height:' + sz + 'px"></i>';
}
function tRecHtml() {
  var t = DS.tourneyRec(G().save);
  var h = '<div class="ar-trecw"><div class="ar-trec"><span><small>연 대회</small><b class="num">' + t.n + '</b></span><span><small>배팅 적중</small><b class="num">' + t.h + '<i>/' + t.b + '</i></b></span><span><small>최고 배당금</small><b class="num">' + fmt(t.best) + '</b></span><span><small>손익</small><b class="num ' + (t.net > 0 ? 'up' : t.net < 0 ? 'dn' : '') + '">' + (t.net > 0 ? '+' : '') + fmt(t.net) + '</b></span></div>';
  if (t.ch.length) h += '<div class="ar-tchl"><small>최근 우승</small>' + t.ch.map(function (c) { return '<span class="ar-tchc' + (c.me ? ' me' : '') + '">' + crestByKey(c.c, 14) + '<b>' + esc(c.n) + '</b></span>'; }).join('') + '</div>';
  return h + '</div>';
}
function tsetHtml() {
  var ts = ST.ts, P = pool(), sel = ts.keys, n = sel.length;
  var h = '<div class="ar-pick ar-tset"><div class="ar-head"><b>' + L.title + '</b><small>' + LT.sub + '</small><button class="ar-x" data-ar="x" aria-label="닫기">✕</button></div>' + modeHtml() + tRecHtml();
  h += '<div class="ar-tseg"><button data-ar="tauto" data-v="1"' + (ts.auto ? ' aria-selected="true"' : '') + '>' + LT.auto + '</button><button data-ar="tauto" data-v="0"' + (ts.auto ? '' : ' aria-selected="true"') + '>' + LT.man + '</button></div>';
  h += '<div class="ar-tinfo"><b class="' + (n < TN.min ? 'no' : '') + '">' + sizeText(n) + '</b><span><button data-ar="tmix">섞기</button><button data-ar="tsort">전투력순</button>' + (ts.auto ? '' : '<button data-ar="tclr">비우기</button>') + '</span></div>';
  h += '<p class="ar-hint">' + (ts.auto ? LT.hAuto : LT.hMan) + (webOn() && CH.state !== 'ok' && CH.state !== 'err' ? ' 다른 맹주 기록을 펼치는 중.' : '') + '</p><ul class="ar-list">';
  var on = sel.map(entry).filter(Boolean), off = P.filter(function (e) { return sel.indexOf(e.key) < 0; }).sort(byPow);
  on.concat(off).forEach(function (e) {
    var i = sel.indexOf(e.key);
    h += '<li><button class="ar-row ar-tsrow' + (i >= 0 ? ' in' : '') + '" data-ar="tent" data-k="' + esc(e.key) + '"><span class="ar-tseed">' + (i >= 0 ? (i + 1) : '+') + '</span><span class="ar-sp">' + frOf(e, 2) + '</span><span class="ar-cr">' + crestOf(e, 18) + '</span>' +
      '<span class="ar-nm"><b style="color:' + gradeCol(e.g) + '">' + esc(e.name) + '</b><small>' + esc(e.place) + (e.house ? ' · ' + esc(e.house) : '') + '</small></span><span class="ar-pw"><b class="num">' + fmt(e.pow) + '</b><small>' + (e.even ? '11단 보정 · ' : '') + (i >= 0 ? (i + 1) + '번 시드' : '빠짐') + '</small></span></button></li>';
  });
  h += '</ul><p class="ar-rule">' + LT.rule + '</p><div class="ar-foot"><button class="btn gold wide" data-ar="tgo"' + (n >= TN.min ? '' : ' disabled') + '>' + LT.go + ' <small>' + (n >= TN.min ? n + '명' : '') + '</small></button></div></div>';
  return h;
}

function slotHtml2(M, key, side) {
  if (!key) return '<p class="ar-ts e"><span></span><b>' + (M.r === 0 && M.bye ? '부전승' : '—') + '</b></p>';
  var e = entry(key), st = M.w ? (M.w === key ? ' w' : ' l') : '', nw = ST.flash && ST.flash === M && M.w === key ? ' new' : '';
  var bet = ST.T.bets.filter(function (b) { return b.m === M && b.pick === key; })[0];
  return '<p class="ar-ts' + st + nw + '"><span class="ar-cr">' + crestOf(e, 14) + '</span><b>' + esc(e ? e.name : '?') + '</b>' + (bet ? '<i class="ar-tmk' + (bet.pay ? ' tok' : M.w ? ' tno' : '') + '" title="배팅"></i>' : M.r === 0 ? '<em>' + (side ? M.sb : M.sa) + '</em>' : '') + '</p>';
}
function treeHtml(T) {
  var nR = T.R.length, fr = function (a) { return a.map(function (x) { return 'minmax(0, ' + x + 'fr)'; }).join(' '); };
  var cols = nR >= 4 ? fr([1.25, 1.05, 1, 0.95, 0.7]) : nR === 3 ? fr([1.2, 1, 1, 0.8]) : 'repeat(' + nR + ', minmax(0, 1fr)) minmax(0, .82fr)';
  var h = '<div class="ar-tree' + (nR >= 4 ? ' tight' : '') + '"><div class="ar-trh" style="grid-template-columns:' + cols + '">';
  for (var r = 0; r < nR; r++) h += '<span class="' + (ST.M && ST.M.r === r ? 'on' : '') + '">' + DS.tourneyRoundName(T, r) + '</span>';
  h += '<span class="ch">우승</span></div><div class="ar-tgrid" style="grid-template-columns:' + cols + ';min-height:max(' + (T.P / 2) * (nR >= 4 ? 54 : 62) + 'px, calc(100% - 24px))">';
  T.R.forEach(function (row, r) {
    h += '<div class="ar-tcol' + (r === nR - 1 ? ' fin' : '') + '">';
    row.forEach(function (M) { h += '<div class="ar-tc' + (M.w && !M.bye ? ' won' : '') + (M.bye ? ' bye' : '') + '"><div class="ar-tm' + (ST.M === M ? ' now' : '') + (M.w ? ' done' : '') + '">' + slotHtml2(M, M.a, 0) + slotHtml2(M, M.b, 1) + '</div></div>'; });
    h += '</div>';
  });
  var ce = T.champ ? entry(T.champ) : null;
  h += '<div class="ar-tcol last"><div class="ar-tc"><div class="ar-tm champ' + (ce ? ' on' : '') + '"><span class="ar-tcrown">' + (U().svg ? U().svg('crown', 16) : '') + '</span>' + (ce ? '<span class="ar-cr">' + crestOf(ce, 18) + '</span><b>' + esc(ce.name) + '</b>' : '<b class="q">?</b>') + '</div></div></div>';
  return h + '</div></div>';
}
function treeScroll() { var c = ST.root.querySelector('.ar-tm.now'), t = ST.root.querySelector('.ar-tree'); if (c && t) { var r = c.getBoundingClientRect(), q = t.getBoundingClientRect(); t.scrollTop += (r.top + r.height / 2) - (q.top + q.height / 2); } }
function stakes() { var cap = DS.tourneyBetCap(G().save), v = [0, Math.floor(cap / 40) * 10, Math.floor(cap / 20) * 10, cap]; return v.filter(function (x, i) { return i === 0 || (x > 0 && v.indexOf(x) === i); }); }
function betLine(b) {
  if (!b || !b.stake || b.side == null) return '배팅 없이 관람';
  var e = entry(b.pick);
  return (b.side ? '홍' : '청') + ' ' + esc(e ? e.name : '') + '에 ' + fmt(b.stake) + '골드 · 맞히면 ' + fmt(Math.round(b.stake * b.odds)) + '골드';
}
function curBet() {
  var M = ST.M, b = ST.bet; if (!M || !b) return null;
  var od = ST.odds, sv = stakes(), stake = sv[Math.min(ST.six || 0, sv.length - 1)] || 0;
  return { m: M, side: b.side, pick: b.side == null ? null : b.side ? M.b : M.a, stake: b.side == null || !od[b.side] ? 0 : stake, odds: b.side == null ? 0 : od[b.side] };
}
function tbrHtml() {
  var T = ST.T, M = ST.M, s = G().save;
  var h = '<div class="ar-pick ar-tbr"><div class="ar-head"><b>' + LT.title + '</b><small>' + (M ? DS.tourneyRoundName(T, M.r) + (M.r < T.R.length - 1 ? ' · ' + (M.i + 1) + '경기' : '') + ' · 참가 ' + T.keys.length + '명' : '') + '</small><button class="ar-x" data-ar="x" aria-label="닫기">✕</button></div>';
  h += '<div class="ar-tbody">' + treeHtml(T) + '<div class="ar-tpanel">';
  if (ST.lastR) h += '<p class="ar-tlast ' + (ST.lastR.pay ? 'tok' : ST.lastR.stake ? 'tno' : '') + '">' + ST.lastR.txt + '</p>';
  h += '<p class="ar-tcast"><i>해설</i>' + esc(ST.cast || '') + '</p>';
  if (M) {
    var a = entry(M.a), b = entry(M.b), od = ST.odds, cb = curBet();
    var side = function (e, i) {
      var shut = !od[i], on = ST.bet.side === i;
      return '<button class="ar-tside ' + (i ? 'R' : 'L') + (on ? ' on' : '') + (shut ? ' shut' : '') + '" data-ar="tpick" data-s="' + i + '"' + (shut ? ' aria-disabled="true"' : '') + '><span class="ar-cor">' + (i ? '홍' : '청') + '</span><span class="ar-sp">' + frOf(e, 2) + '</span><span class="ar-tsn"><span class="ar-cr">' + crestOf(e, 16) + '</span><b>' + esc(e.name) + '</b></span><small class="num">' + fmt(e.pow) + '</small><em>' + (shut ? '배팅 마감' : '배당 <b class="num">' + od[i].toFixed(2) + '</b>') + '</em></button>';
    };
    h += '<div class="ar-tvs">' + side(a, 0) + '<i class="ar-vs">VS</i>' + side(b, 1) + '</div>';
    var sv = stakes();
    h += '<div class="ar-tbet"><div class="ar-tbh"><b>배팅</b><small>보유 <b class="num">' + fmt(s.gold) + '</b>골드 · 한도 <b class="num">' + fmt(DS.tourneyBetCap(s)) + '</b>골드</small></div><div class="ar-tchips">' +
      sv.map(function (v, i) { return '<button data-ar="tstake" data-i="' + i + '"' + ((ST.six || 0) === i || (i === sv.length - 1 && (ST.six || 0) > i) ? ' aria-selected="true"' : '') + '>' + (v ? fmt(v) : '안 건다') + '</button>'; }).join('') + '</div>' +
      '<p class="ar-tbl' + (cb && cb.stake ? ' on' : '') + '">' + (cb && cb.side == null && cb && (ST.six || 0) > 0 ? '이길 쪽을 누르면 배팅이 걸린다' : betLine(cb)) + '</p></div>';
    h += '<div class="ar-tgo"><button class="btn gold" data-ar="twatch">' + LT.watch + '</button><button class="btn" data-ar="tquick">' + LT.quick + '</button></div><button class="ar-tall" data-ar="tall">' + LT.all + ' ›</button>';
  } else if (T.done) h += '<div class="ar-tgo"><button class="btn gold" data-ar="tceremony">시상식</button><button class="btn" data-ar="tnew">새 대회</button></div>';
  return h + '</div></div></div>';
}

function tchampHtml() {
  var T = ST.T, e = entry(T.champ), path = [], st = T.st;
  T.R.forEach(function (row) { row.forEach(function (M) { if (M.w === T.champ && !M.bye) path.push({ r: DS.tourneyRoundName(T, M.r), o: entry(M.a === T.champ ? M.b : M.a) }); }); });
  var h = '<div class="ar-tchamp"><div class="ar-trays" aria-hidden="true"></div><button class="ar-x" data-ar="x" aria-label="닫기">✕</button>' +
    '<div class="ar-tcl"><p class="ar-tct">' + LT.title + '</p><div class="ar-tstamp"><b>天下第一</b><small>우승</small></div>' +
    '<div class="ar-tcpic"><span class="ar-tccr">' + crestOf(e, 40) + '</span><span class="ar-tcsp">' + sprOf(e, 5) + '</span></div>' +
    '<h2>' + esc(e.name) + '</h2><p class="ar-rsub">' + esc(e.place) + (e.house ? ' · ' + esc(e.house) : '') + '</p></div>' +
    '<div class="ar-tcr"><ul class="ar-tpath">' + path.map(function (p) { return '<li><small>' + p.r + '</small><b>' + esc(p.o ? p.o.name : '') + '</b></li>'; }).join('') + '</ul>' +
    '<p class="ar-tcast"><i>해설</i>' + esc(ST.cast || '') + '</p>' +
    '<div class="ar-tsum"><span><small>배팅</small><b class="num">' + st.b + '번</b></span><span><small>적중</small><b class="num">' + st.h + '번</b></span><span><small>손익</small><b class="num ' + (st.net > 0 ? 'up' : st.net < 0 ? 'dn' : '') + '">' + (st.net > 0 ? '+' : '') + fmt(st.net) + '골드</b></span></div>' +
    '<div class="ar-rbtn"><button class="btn" data-ar="ttree">대진표</button><button class="btn gold" data-ar="tnew">새 대회</button><button class="btn" data-ar="x">나가기</button></div></div></div>';
  return h;
}

function tSetup() {
  ST.mode = 'tour'; ST.ev = {}; ST.scr = 'tset'; ST.T = null; ST.M = null; ST.D = null; ST.view = null; ST.lastR = null;
  ST.roster = DS.arenaRoster(G().save);
  if (!ST.ts) ST.ts = { auto: true, keys: [] };
  if (ST.ts.auto || !ST.ts.keys.length) ST.ts.keys = autoKeys();
  else ST.ts.keys = ST.ts.keys.filter(function (k) { return !!entry(k); });
}
function betPow(e, o) { return e.pow * (!e.even && o.even ? TN.even.real : 1); }
function tCurrent(first) {
  var T = ST.T, M = DS.tourneyNext(T);
  ST.M = M; ST.D = null; ST.view = null; ST.luck = null;
  if (!M) { ST.scr = 'tchamp'; var ce = entry(T.champ); ST.cast = say('champ', { w: ce ? ce.name : '' }); return; }
  var a = entry(M.a), b = entry(M.b);
  ST.odds = DS.tourneyOdds(betPow(a, b), betPow(b, a)); ST.bet = { side: null };
  var f = a.pow >= b.pow ? a : b, u = f === a ? b : a, r = f.pow / Math.max(1, u.pow);
  ST.cast = ST.lastR && ST.lastR.upset && !first ? ST.lastR.cast : M.r === T.R.length - 1 ? say('fin', {}) : first ? say('open', {}) : r < 1.12 ? say('even', {}) : say('lop', { f: f.name, u: u.name });
  ST.scr = 'tbr';
}
function tLock() {      // 배팅을 건다 (골드를 먼저 낸다)
  var b = curBet(), s = G().save; ST.bet = { side: ST.bet.side, locked: false };
  if (!b || !b.stake || b.pick == null) return;
  var paid = DS.tourneyBetLock(s, b.stake); if (!paid) return;
  b.stake = paid; b.locked = true; ST.bet = b; ST.T.bets.push(b); ST.T.st.b++;
  A('coin'); try { U().persist(); } catch (x) {}
}
function tRoll(M) { var a = specFor(M.a), b = specFor(M.b); return [DS.tourneyLuck(null, !!(a && a.ult)), DS.tourneyLuck(null, !!(b && b.ult))]; }
function tResolve(M, wk) {      // 경기 끝: 대진표를 올리고, 배팅을 정산하고, 대회가 끝났으면 기록한다
  var T = ST.T, s = G().save; if (!T || !M || M.w) return;
  DS.tourneyWin(T, M, wk);
  var b = ST.bet && ST.bet.locked && ST.bet.m === M ? ST.bet : null, pay = 0;
  if (b && !b.done) { pay = DS.tourneyBetSettle(s, b, wk); b.done = true; b.pay = pay; if (pay) T.st.h++; T.st.net += pay - b.stake; }
  var we = entry(wk), le = entry(wk === M.a ? M.b : M.a), up = !!(we && le && we.pow < le.pow);
  var wl = ST.luck && ST.luck[wk === M.a ? 0 : 1];
  var txt = esc(DS.tourneyRoundName(T, M.r)) + ' · <b>' + esc(we ? we.name : '') + '</b> 승' + (wl && !b ? ' · ' + esc(DS.tourneyLuckText(wl)) : '') + (b ? (pay ? ' · 배팅 적중 <b class="num">+' + fmt(pay) + '골드</b>' : ' · 배팅 빗나감 <b class="num">−' + fmt(b.stake) + '골드</b>') : '');
  ST.lastR = { m: M, pay: pay, stake: b ? b.stake : 0, upset: up, txt: txt, cast: say(up ? 'upset' : 'fav', { w: we ? we.name : '' }) };
  ST.flash = M;
  if (T.done && !T.rec) { T.rec = 1; var ce = entry(T.champ); DS.tourneyDone(s, { n: ce ? ce.name : '', h: ce ? ce.house : '', c: crestKey(ce), me: ce && !isChamp(ce) }); }
  try { U().persist(); } catch (x) {}
}
function tQuick(M) {      // 그림 없이 한 판
  var a = specFor(M.a), b = specFor(M.b); if (!a || !b) { DS.tourneyWin(ST.T, M, a ? M.a : M.b); return; }
  var D = DS.tourneyBout(a, b, { luck: ST.luck || tRoll(M) });
  tResolve(M, D && D.win === 'arB' ? M.b : M.a);
}
function tResult(el, R) {
  var T = ST.T, M = ST.M, we = entry(R.win.arKey), last = M.r === T.R.length - 1, b = ST.bet && ST.bet.locked && ST.bet.m === M ? ST.bet : null;
  var ko = ST.root.querySelector('.ar-ko'); if (ko) ko.hidden = true;
  function line(u) { var e = entry(u.arKey), k = ST.luck && ST.luck[u === ST.D.A ? 0 : 1]; return '<li><span class="ar-cr">' + crestOf(e, 16) + '</span><b>' + esc(e.name) + '</b><span>' + (k ? esc(DS.tourneyLuckText(k)) + ' · ' : '') + '피해 <b class="num">' + fmt(R.dmg[u.id] || 0) + '</b></span></li>'; }
  el.innerHTML = '<div class="ar-rcard"><small class="ar-rk">' + DS.tourneyRoundName(T, M.r) + (last ? '' : ' ' + (M.i + 1) + '경기') + ' · ' + (R.how === 'ko' ? '쓰러뜨려 이겼다' : '판정으로 이겼다') + '</small><span class="ar-rsp">' + sprOf(we, 4) + '</span><span class="ar-rcr">' + crestOf(we, 28) + '</span>' +
    '<h2>' + esc(we.name) + ' 승리</h2><p class="ar-rsub">' + (last ? '천하제일 등극' : DS.tourneyRoundName(T, M.r + 1) + ' 진출') + '</p>' +
    '<ul class="ar-rl">' + line(ST.D.A) + line(ST.D.B) + '<li class="ar-rt"><span>걸린 시간</span><b class="num">' + mmss(R.t) + '</b></li></ul>' +
    (b ? '<p class="ar-tbr2 ' + (b.pay ? 'tok' : 'tno') + '">' + (b.pay ? '배팅 적중 · ' + fmt(b.stake) + '골드 → <b class="num">' + fmt(b.pay) + '골드</b>' : '배팅 빗나감 · <b class="num">−' + fmt(b.stake) + '골드</b>') + '</p>' : '') +
    '<p class="ar-tcast"><i>해설</i>' + esc(ST.lastR ? ST.lastR.cast : '') + '</p>' +
    '<div class="ar-rbtn one"><button class="btn gold" data-ar="tback">' + (last ? '시상식' : '대진표로') + '</button></div></div>';
  U().hydrate(el); el.hidden = false; void el.offsetWidth; el.classList.add('on'); A(b && b.pay ? 'coin' : 'win');
}
function tClick(k, t) {
  var s = G().save, ts = ST.ts;
  if (k === 'mode') { var m = t.dataset.m; if (m === 'hall') { A('tap'); DS.arenaClose(); DS.hallOpen(); return true; } if (m === (ST.mode || 'duel')) return true; A('tap'); stopLoop(); if (m === 'tour') tSetup(); else { ST.mode = 'duel'; ST.scr = 'pick'; ST.T = null; ST.roster = DS.arenaRoster(s); } draw(); return true; }
  if (k === 'tauto') { ts.auto = t.dataset.v === '1'; if (ts.auto) ts.keys = autoKeys(); A('tap'); draw(); return true; }
  if (k === 'tent') { var key = t.dataset.k, i = ts.keys.indexOf(key); ts.auto = false; if (i >= 0) ts.keys.splice(i, 1); else if (ts.keys.length < TN.max) ts.keys.push(key); else { A('deny'); U().toast('16명까지 나간다'); return true; } A('tap'); draw(); return true; }
  if (k === 'tmix') { ts.keys = shuffle(ts.keys); A('tap'); draw(); return true; }
  if (k === 'tsort') { ts.keys = ts.keys.map(entry).filter(Boolean).sort(byPow).map(function (e) { return e.key; }); A('tap'); draw(); return true; }
  if (k === 'tclr') { ts.keys = []; A('tap'); draw(); return true; }
  if (k === 'tgo') { var T = DS.tourneyNew(ts.keys.filter(function (x) { return !!entry(x); })); if (!T) { A('deny'); U().toast(LT.few); return true; } T.st = { b: 0, h: 0, net: 0 }; ST.T = T; ST.lastR = null; ST.flash = null; A('ok'); tCurrent(true); draw(); return true; }
  if (!ST.T) return false;
  if (k === 'tpick') { var sd = +t.dataset.s; if (!ST.odds[sd]) { A('deny'); U().toast('한쪽으로 크게 기운 경기라 이 쪽 배팅은 받지 않는다'); return true; } ST.bet.side = ST.bet.side === sd ? null : sd; A('tap'); draw(); return true; }
  if (k === 'tstake') { ST.six = +t.dataset.i; A('tap'); draw(); return true; }
  if (k === 'twatch') { if (!ST.M) return true; tLock(); ST.luck = tRoll(ST.M); ST.sel = [ST.M.a, ST.M.b]; ST.flash = null; A('ok'); start(); return true; }
  if (k === 'tquick') { if (!ST.M) return true; tLock(); ST.luck = tRoll(ST.M); tQuick(ST.M); A('slam'); tCurrent(false); draw(); return true; }
  if (k === 'tall') { if (!ST.M) return true; tLock(); var n = 0, M; while ((M = DS.tourneyNext(ST.T)) && n++ < 64) { ST.M = M; ST.luck = tRoll(M); tQuick(M); } A('slam'); tCurrent(false); draw(); return true; }
  if (k === 'tskip') { var D = ST.D; if (!D || ST.phase === 'ko' || ST.phase === 'done') return true; A('tap'); if (ST.phase === 'intro') begin(); D.run(); D.sim.drain(); return true; }
  if (k === 'tback') { A('ok'); stopLoop(); tCurrent(false); draw(); return true; }
  if (k === 'tceremony') { A('tap'); ST.scr = 'tchamp'; draw(); return true; }
  if (k === 'ttree') { A('tap'); ST.scr = 'tbr'; ST.M = null; draw(); return true; }
  if (k === 'tnew') { A('ok'); tSetup(); draw(); return true; }
  return false;
}
DS.arenaTourney = function () { if (!ST) return null; tSetup(); draw(); return ST; };      // 시험용
DS.arenaState = function () { return ST; };      // 시험용 (읽기만)


function champTick() {
  var O = DS.Online, BE = DS.OnlineBE, g = G();
  if (!BE || BE.name !== 'firebase' || !O || O.st !== 'ready' || !O.uid || !O.db || O.canW === false || CH.err === 'denied' || !g || !g.save || document.hidden) return;
  if (Date.now() - CH.at < AR.champGap) return;
  var doc = null; try { doc = DS.arenaChampSnap(g.save); } catch (x) { doc = null; } if (!doc) return;
  var sig = JSON.stringify(doc); if (sig === CH.sig) return;
  CH.at = Date.now(); doc.at = BE.ts ? BE.ts() : Date.now();
  try {
    Promise.resolve(O.db.doc('champs/' + O.uid).set(doc)).then(function () { CH.sig = sig; CH.err = ''; }, function (e) { var c = (e && e.code) || ''; if (c === 'permission-denied' || c === 'unauthenticated' || c === 'invalid-argument') CH.err = 'denied'; });
  } catch (x) { CH.err = 'denied'; }
}
setTimeout(function () { champTick(); setInterval(champTick, 30000); }, 20000);
DS.arenaChampTick = champTick;
function champLoad() {
  CH.state = 'loading';
  var done = function (rows) { CH.list = rows; CH.state = 'ok'; if (ST && ((ST.scr === 'pick' && ST.tab === 'champ') || ST.scr === 'tset')) { if (ST.scr === 'tset' && ST.ts && ST.ts.auto) ST.ts.keys = autoKeys(); draw(); } };
  var fail = function () { CH.list = []; CH.state = 'err'; if (ST && ((ST.scr === 'pick' && ST.tab === 'champ') || ST.scr === 'tset')) draw(); };
  var me = DS.Online && DS.Online.uid;
  function take(docs) {
    var rows = [];
    (docs || []).slice(0, AR.champN).forEach(function (d) {
      try { var raw = typeof d.data === 'function' ? d.data() : d.data; if (raw && raw.at && typeof raw.at.toMillis === 'function') raw = Object.assign({}, raw, { at: raw.at.toMillis() }); else if (raw && raw.at && raw.at.seconds) raw = Object.assign({}, raw, { at: raw.at.seconds * 1000 }); var r = d.id !== me ? DS.arenaChampRow(String(d.id), raw) : null; if (r) rows.push(r); } catch (x) {}
    });
    rows.sort(function (a, b) { return b.at - a.at; });
    return rows;
  }
  if (CH.mock) { setTimeout(function () { CH.mock === 'err' ? fail() : done(take(CH.mock)); }, 120); return; }
  var O = DS.Online; if (!O || !O.db || O.st !== 'ready') { fail(); return; }
  var t = setTimeout(fail, 10000);
  try {
    Promise.resolve(O.db.collection('champs').orderBy('at', 'desc').limit(AR.champN).get()).then(function (snap) { clearTimeout(t); done(take(snap && snap.docs)); }, function () { clearTimeout(t); fail(); });
  } catch (x) { clearTimeout(t); fail(); }
}
DS.arenaMock = function (rows) { CH.mock = rows; CH.state = 'idle'; CH.list = null; };      // 시험용: 가짜 챔피언 목록 (또는 'err')
})();







var DS = globalThis.DS = globalThis.DS || {};
(function () {
'use strict';

DS.MSN = { gold: 0.3, tkEvery: 5, egPar: 1.2, hp: 0.5, heroHp: 0.7, early: 5,
  par: { 1: 70, 2: 80, 3: 220, 4: 250, 5: 300, 6: 150, 7: 180, 8: 190, 9: 470, 10: 160, 11: 100, 12: 80, 13: 90, 14: 100, 15: 100, 16: 100, 17: 100, 18: 170, 19: 120, 20: 110,
         21: 90, 22: 60, 23: 60, 24: 120, 25: 80, 26: 110, 27: 60, 28: 120, 29: 60, 30: 75, 31: 75, 32: 90 } };
DS.MSN_KEYS = ['nofall', 'fast', 'noitem', 'bosshero', 'hp50', 'herohp', 'ult', 'herotop', 'allkill', 'nomerc', 'rest', 'clean'];

var CAN = {
  bosshero: function (c) { return c.boss; }, ult: function (c) { return c.ult; }, allkill: function (c) { return c.cmds >= 2; },
  herotop: function (c) { return c.cmds >= 2 || c.mercs >= 1; }, nomerc: function (c) { return c.mercs >= 1; }, clean: function (c) { return c.ranged; }
};
var EARLY_NO = { noitem: 1, nofall: 1 };
function own(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
function hstr(t) { t = String(t); var h = 0x811c9dc5 | 0; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) | 0; } return h >>> 0; }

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

DS.msnGive = function (s, sc, rw) {
  var st = state(s); if (st.ok[sc.id]) return null;
  st.ok[sc.id] = 1;
  if (rw.tk) s.tickets = (s.tickets || 0) + rw.tk; else if (rw.gold) s.gold = (s.gold || 0) + rw.gold;
  return rw;
};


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

DS.msnLast = null;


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

DS.tacOffer = function (s, sc, n) {
  if (!DS.tacCan(sc)) return [];
  if (n == null) n = (s && s.tac && s.tac.n && s.tac.n[sc.id]) || 0;
  var key = [seedOf(s), sc.id, n, DS.cycKey ? DS.cycKey(s) : ''].join(':'), a = hstr(key + ':a') % TK.length, b = hstr(key + ':b') % (TK.length - 1), c = hstr(key + ':c') % BK.length;
  if (b >= a) b++;

  var tw = sc.r2 && sc.r2.tw, dup = function (k) { return (tw === 'noitem' && !!C[k].noitem) || (tw === 'noult' && !!(C[k].a && C[k].a.ult)); };
  if (tw === 'noitem' || tw === 'noult') {
    var g = 0; while (g++ < TK.length && dup(TK[a])) { a = (a + 1) % TK.length; if (a === b) a = (a + 1) % TK.length; }
    g = 0; while (g++ < TK.length && dup(TK[b])) { b = (b + 1) % TK.length; if (b === a) b = (b + 1) % TK.length; }
    g = 0; while (g++ < BK.length && dup(BK[c])) c = (c + 1) % BK.length;
  }
  return [TK[a], TK[b], BK[c]];
};
DS.tacBonus = function (sc, key, first) { var c = C[key]; if (!c || !c.gold || !DS.scnGold) return 0; return Math.max(1, Math.round(DS.scnGold(sc) * (first ? 1 : 0.35) * c.gold)); };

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
    '</p></section>';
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

var ac0 = DS.applyClear;
function report(m) {
  var a = m.sim.tacAim, f = a && a.first;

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





(function () {
'use strict';
var DS = globalThis.DS = globalThis.DS || {};


var moves = {
  inf_bash:'도발', cav_hunt:'뛰어들기', fly_dive:'치고 빠지기', mar_hook:'끌어오기',
  pike_pin:'둔화', arc_mark:'표식', arc_retreat:'뒤로 빠지기', cle_combo:'기 전하기',
  cle_kick:'뛰어들기', cle_palm:'밀어내기', mon_smite:'보호막', mag_ember:'화상',
  mag_frost:'둔화', mag_bolt:'번개', sha_drain:'아군 회복'
};
function stage(s) {
  return s && s.mode==='scn' && s.duet && s.combat && !s.result && !s.std && !s.expRound &&
    !(s.tri && s.tri.run) && DS.BAL.combo;
}
function live(u) { return u && !u.dead && !u.veil && !u.gone && !u.arena && u.hp>0; }
function next(s,v,c) {
  var B=stage(s);
  return B && live(v) && v.side==='enemy' && v.aggro && !(v._invT>s.t) && c && c===v.cmb &&
    c.n<B.max && s.t-c.t<=B.win && live(s.byId[c.by]);
}
function free(s,u,c,o) {
  return live(u) && u.role==='cmd' && u.side==='ally' && u.id!==c.by && !(c.ids && c.ids[u.id]) &&
    (!u.order || u.order===o) && !u.rsv && !u.rsvU && !u.casting && !u.evadeAim && !(u.holdT>s.t) &&
    !(s.watch && s.watch.pick && s.watch.pick.id===u.id) && !(s.rear && s.rear.line[u.id]) &&
    !(s.dz.ally[u.y*s.w+u.x]) && !(u.fx && u.fx.seal);
}
function move(s,u,v,id) {
  var S=DS.SKILLS[id];
  if (!Object.prototype.hasOwnProperty.call(moves,id) || !S || !S.rng || S.ult || S.item ||
      u.cd[id]>0 || u.gauge<s.skCost(u,S) || u.mp<DS.skMpU(u,S) || u.skills.indexOf(id)<0) return;
  var lag=(S.beats ? S.beats[0] : 0) + Math.max(0,u.busy || 0);
  if (s.t-v.cmb.t+lag+0.1>DS.BAL.combo.win) return;
  var d=DS.fpDist(u,v), aim;
  if (S.tg==='enemy') {
    if (d<S.rng[0] || d>S.rng[1]) return;
  } else {
    aim=DS.windPlan(s,u,S,v);
    if (!aim || aim.ids.some(function(k){return !s.byId[k].aggro;})) return;
  }
  var e=S.eff[0], boost=e.vs && DS.vsHit(v,e.vs);
  var text=moves[id];
  if (v.role==='boss' || DS.fpBig(v)) {
    if (id==='mar_hook') text='둔화';
    if (id==='cle_palm') text='기 전하기';
  }

  if (id==='mag_bolt') {
    var chain=S.eff.find(function(x){return x.t==='chain';});
    if (chain && s.units.some(function(f){
      return f.side==='enemy' && !f.dead && !f.aggro && DS.fpDist(v,f)<=chain.r*chain.n;
    })) return;
  }
  if (boost) {
    var key=e.vs.split('|').filter(function(k){return DS.vsHit(v,k);})[0];
    text=(key==='low'?'약해짐':DS.STATUS[key] ? DS.STATUS[key].name : '추가')+' ×'+(e.vx || 1.5);
  }
  return {by:u.id, id:id, mp:DS.skMpU(u,S), text:text, rank:boost ? 2 : aim && aim.ids.length>1 ? 1 : 0, aim:aim};
}

DS.linkReady=function(s,u,o) {
  var v=s.byId[o.tid || o.wind];
  return next(s,v,o.link) && free(s,u,o.link,o) && move(s,u,v,o.id);
};
DS.linkOptions=function(s) {
  var a=s && s.duet && s.duet.link, v=a && s.byId[a.id], out=[];
  if (!a || !next(s,v,a.c)) return out;
  s.cmds().forEach(function(u){
    if (!free(s,u,a.c)) return;
    var best;
    u.skills.forEach(function(id){
      var p=move(s,u,v,id);
      if (p && (!best || p.rank>best.rank)) best=p;
    });
    if (best) out.push(best);
  });
  return out.slice(0,2);
};
DS.linkSend=function(s,a,p) {
  if (!a || !s.duet || a!==s.duet.link || !p) return false;
  var u=s.byId[p.by], o={t:'skill', id:p.id, tid:a.id, link:a.c};
  var now=DS.linkReady(s,u,o);
  if (!now || p.text!==now.text || p.mp!==now.mp) return false;
  if (now.aim) { delete o.tid; o.wind=a.id; o.x=now.aim.x; o.y=now.aim.y; }
  s.setOrder(u.id,o);
  DS.duetCall(s,u,o);
  return true;
};
if (typeof document === 'undefined' || !DS.ui) return;
var U = DS.ui, G = DS.G, esc = U.esc;
function nm(u) { var sv = G.save; if (!u) return ''; return u.role === 'cmd' && u.ch != null && sv && sv.chars[u.ch] && DS.charName ? DS.charName(sv.chars[u.ch]) : (u.mn || u.name || ''); }
function mode() { return DS.cineMode ? DS.cineMode() : 'full'; }
function strip(sim, e) {
  if ((G.quiet && !DS.comboForce) || mode() === 'off') return;
  if (DS.finStage && DS.finStage.on()) return;      // 32화 마지막 싸움: 하늘과 별을 띠로 덮지 않는다
  var host = document.getElementById('s-game'), a = sim.byId[e.from], b = sim.byId[e.by]; if (!host || !b) return;
  var old = document.getElementById('cmbin'); if (old) old.remove();
  var el = document.createElement('div'); el.id = 'cmbin'; el.className = U.calm && U.calm() ? 'calm' : ''; el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<div class="cmbs"><b class="cmbn">연계 ' + e.n + '</b><span>' + (a ? esc(nm(a)) + '<i></i>' : '') + esc(nm(b)) + '</span></div>';
  host.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.remove(); }, 1500);
}
DS.comboLast = null;
var lastF = null, finT = null;
function see(sim, e) {
  var v = sim.byId[e.id]; if (!v) return;
  DS.comboLast = { n: e.n, id: e.id, by: e.by, from: e.from, t: sim.t };
  var big = e.n >= 3;
  if (lastF && lastF.sim === sim && lastF.by === e.by && lastF.n === e.n && sim.t - lastF.t < 0.4) return;      // 4.0.0: 한 기술이 여럿을 맞혀도 글은 한 번만 뜬다 (화면이 어지럽지 않게)
  lastF = { sim: sim, by: e.by, n: e.n, t: sim.t };
  if (DS.finStage && DS.finStage.on()) { if (finT != null && sim.t - finT < 2 && sim.t >= finT) return; finT = sim.t; }      // 그 싸움에서는 글자도 2초에 한 번까지
  if (G.view && G.view.float) G.view.float(v.x, v.y, '연계 ' + e.n + (big ? '!' : ''), big ? '#ffd35a' : '#ffe9a8', { dy: -26, life: big ? 1.5 : 1.15, big: big, pk: big ? 1.5 : 1.25 });
  if (big && G.view && G.view.burst && !(U.calm && U.calm())) G.view.burst(v.x, v.y, ['#ffd35a', '#fff3c4', '#ff9d4a'], 12, { spd: 30, up: 18, life: 0.7 });
  if (DS.Audio && DS.Audio.sfx) try { DS.Audio.sfx(big ? 'slam' : 'star'); } catch (x) {}
  if (big) strip(sim, e);
}

var tray, showing, slots;
function closeLink() {
  if (tray) tray.remove();
  tray=showing=slots=null;
}
function visible(s) {
  return s===G.sim && stage(s) && G.scn && !G.scn.pit && !G.stand && !G.ending && !G.hold &&
    !G.aim && !G.itemsOpen && !G.softUntil && !(DS.trioUI && DS.trioUI.aim);
}
function button(s,a,p) {
  var u=s.byId[p.by], cls=DS.CLASSES[u.cls] || {}, sk=DS.SKILLS[p.id];
  var b=document.createElement('button'), label=nm(u)+' · '+sk.name+' · '+p.text+' · 마나 '+p.mp;
  b.type='button'; b.dataset.link=p.id; b.setAttribute('aria-label',label);
  var glyph=DS.ICONS.indexOf('sk_'+sk.ic)>=0 ? DS.icon('sk_'+sk.ic,15) : '';
  b.innerHTML='<span>'+glyph+esc(cls.short || cls.name || nm(u))+'</span><b>'+esc(sk.name)+'</b>'+
    '<small>'+esc(p.text)+'</small><i>'+DS.icon('drop',11)+p.mp+'</i>';
  b.classList.toggle('match',p.rank===2);
  b.addEventListener('click',function(ev) {
    ev.stopPropagation();
    if (!b.isConnected || !visible(s) || !DS.linkSend(s,a,p)) { updateLink(); return; }
    closeLink();
    if (G.pause) U.toast(nm(u)+' · '+sk.name+' 지시');
  });
  return b;
}
function updateLink() {
  var s=G.sim, a=s && s.duet && s.duet.link;
  if (!a || !visible(s)) return closeLink();
  var pick=DS.linkOptions(s), host=document.getElementById('bot');
  if (!host || !pick.length) return closeLink();
  if (showing!==a || !tray || !tray.isConnected) {
    closeLink();
    showing=a; tray=document.createElement('div'); tray.id='link-play';
    var v=s.byId[a.id];
    tray.innerHTML='<div><b>'+(a.c.n+1)+'연계</b> <span>'+esc(v.name)+'</span><i></i><em></em></div>';
    slots=s.cmds().filter(function(u){return u.id!==(a.c.from || a.c.by);}).slice(0,2).map(function(u){
      var el=document.createElement('section'); tray.appendChild(el); return {by:u.id, el:el};
    });
    host.appendChild(tray);
  }
  slots.forEach(function(slot){
    var p=pick.find(function(q){return q.by===slot.by;}), k=p && [p.id,p.text,p.mp].join('/');
    if (slot.k===k) return;
    slot.k=k; slot.el.textContent='';
    if (p) slot.el.appendChild(button(s,a,p));
  });
  var remain=Math.max(0,DS.BAL.combo.win-(s.t-a.c.t));
  tray.style.setProperty('--left',remain/DS.BAL.combo.win);
  tray.querySelector('em').textContent=remain.toFixed(1)+'초';
}

var replies={
  inf_bash:'방패 뒤에 붙어. 나도 눈 꼭 감았어.',
  cav_hunt:'내가 먼저 봤어. 말이 먼저 뛰었고.',
  fly_dive:'위에서도 그 표식이 딱 보이더라!',
  mar_hook:'앗쎄이! 줄 좀 잡아 주십시오! 저도 같이 갈 뻔했습니다!',
  pike_pin:'발 묶어 뒀어. 신발만 벗고 갈 줄은 몰랐지.',
  arc_mark:'다음에도 같은 데를 노려. 잘 보이게 해 둘게.',
  arc_retreat:'내가 왜 뒤로 갔게? 네 자리 비워 준 거야.',
  cle_combo:'셋까지 세고 친다니까. 주먹으로 셌지.',
  cle_kick:'신발 한 짝 못 봤어? 저쪽으로 날아갔는데.',
  cle_palm:'손바닥 한 번에 저만큼이야. 박수는 못 쳐.',
  mon_smite:'등불이 보이면 내 쪽으로 와. 한 번은 막아 줄게.',
  mag_ember:'손 시리다기에. 너무 뜨거웠어?',
  mag_frost:'창끝에 혀 대지 마. 지난번에 누가 붙었거든.',
  mag_bolt:'머리 좀 눌러 줄래? 자꾸 서네.',
  sha_drain:'따뜻하지? 어디서 났는지는 묻지 말고.'
};
function reply(s,box,kv) {
  var r=s.duet && s.duet.reply;
  if (!r || !replies[r.sk] || box.querySelector('.rlost') || (G.lost && G.lost.length)) return;
  var a=s.byId[r.from], b=s.byId[r.by];
  if (!a || !b || a.dead || b.dead) return;
  var line=r.sk==='fly_dive' && !r.mark ? '내려오는 건 쉬워. 다시 올라가는 게 일이지.' : replies[r.sk];
  kv.insertAdjacentHTML('afterend','<p class="link-after"><small>'+esc(nm(a))+' → '+esc(nm(b))+' · '+esc(DS.SKILLS[r.sk].name)+'</small>'+esc(line)+'</p>');
}
var row = null, tagEl = null, lit = false;
function chance() {      // 지금 조작하는 가주가 이으면 연계가 되는 적이 있는가
  var sim = G.sim, B = DS.BAL && DS.BAL.combo; if (!sim || !B || !sim.combat || G.ending) return false;
  var me = sim.byId[G.sel]; if (!me || me.dead || me.role !== 'cmd') return false;
  var us = sim.units, i, v, c;
  for (i = 0; i < us.length; i++) { v = us[i]; c = v.cmb; if (v.dead || v.side !== 'enemy' || !c) continue; if (c.by !== me.id && sim.t - c.t <= B.win - 0.3) return true; }
  return false;
}
setInterval(function () {
  try {
    var sim = G.sim;
    if (sim && !sim._cmbW) { sim._cmbW = 1; var e0 = sim.emit; sim.emit = function (e) { if (e && e.t === 'combo') { try { see(sim, e); } catch (x) { if (DS.DEBUG) throw x; } } return e0.call(this, e); }; }
    updateLink();
    var on = !tray && chance();
    if (on !== lit) {
      lit = on; row = document.querySelector('#acts .arow.sk');
      if (row) row.classList.toggle('cmbok', on);
      var host = document.getElementById('bot');
      if (on && host) { if (!tagEl || !tagEl.isConnected) { tagEl = document.createElement('i'); tagEl.id = 'cmbtag'; tagEl.textContent = '연계 기회'; tagEl.setAttribute('aria-hidden', 'true'); host.appendChild(tagEl); } tagEl.hidden = false; }
      else if (tagEl) tagEl.hidden = true;
    } else if (on) { var r2 = document.querySelector('#acts .arow.sk'); if (r2 && !r2.classList.contains('cmbok')) r2.classList.add('cmbok'); }      // 기술 줄이 다시 그려졌을 때
  } catch (x) { if (DS.DEBUG) throw x; }
}, 150);

var sr0 = DS.showResult;
if (sr0) DS.showResult = function (s, out, cb) {
  var sim = G.sim, n = sim ? sim.cmbN || 0 : 0, top = sim ? sim.cmbTop || 0 : 0;
  var r = sr0.apply(this, arguments);
  if (n > 0) {
    var ov = document.querySelectorAll('.ov .result.res2'), box = ov[ov.length - 1], kv = box && box.querySelector('.kv');
    if (kv) reply(sim,box,kv);
    if (kv) kv.insertAdjacentHTML('beforeend', '<span>연계</span><b class="num cmbkv">' + n + '번' + (top >= 3 ? ' <small>3연계까지</small>' : '') + '</b>');
  }
  return r;
};
})();

;document.getElementById('firstLight').parts++;
