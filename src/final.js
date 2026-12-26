// 전민 「마지막 싸움」 (2.9 · 7.3.0 에서 다시 지었다): 32화 어스름의 문. 고비 여섯, 플레이어가 알 규칙은 셋.
//   ① 줄을 지켜라: 뒤(12줄)에 선 동료 하나가 줄 하나를 든다. 서 있는 동료 하나마다 우리 힘이 rope.up 만큼 오른다. 「줄 끊는 어스름」이 그들을 노린다 (막아서면 막아선 사람과 싸운다).
//   ② 놓치면 「대열 정비!」: 넘어진 동료의 자리에 뒷줄이 선다 (B · D · E 에서 한 번씩).
//   ③ 쓰러지면 줄 든 사람이 줄을 놓고 받는다: 살지만 이 싸움에서는 빠지고, 그 줄은 다시 서지 않는다. 받아 줄 사람이 없으면 정말로 떠난다. 첫 도전은 만석이 끝까지 받는다 (아무도 안 죽는다 · 주인 결정).
//   A 묶인 김철수 → B 문이 열린다(물결 셋) → C 열 깃발(큰 어스름 둘 · 「지금!」) → D 어스름의 왕(줄 베기 = 금빛 칸에 서서 막는다) → E 밤이 내린다(「사라져라.」) → F 빈자리 하나(돌진을 둘이 막는다) → G 다음은 내가 선다(남은 줄이 방패가 된다 · 11단이 있으면 길어진다). C 와 D 는 한 고비다 (ph 3).
//   세기는 싸움이 시작될 때 부대의 힘(능력치)을 한 번 재서 맞춘다 (CP.weigh). 예전 값보다 약해지지는 않는다. 큰 공격은 맞으면 최대 체력의 몫으로 깎인다 (floor). 왕은 한꺼번에 armor.full 넘게 맞지 않는다.
//   규칙은 엔진 안(sim.fin — 엔진 시간과 엔진 난수만)이라 봇(tools/bot.js) · 재기(tools/finrate.js) · 화면이 같다. 숫자는 모두 DS.FINAL 에. 이 싸움의 덧셈은 그 판의 sim 한 벌에만 걸어(CP.wire: hurt · kill · resolve · aiEnemy) 다른 싸움에는 한 줄도 닿지 않는다.
//   화면이 읽는 것: C.rope(줄 열 가닥 · sim.units 에는 없다) · 사건 fin* · 단추(DS.finAskUi 를 걸면 묻고, 없으면 스스로 답한다 · DS.finAnswer) · C.next()
//   위쪽은 순수 (Node 에서도 읽힌다). 「── 화면」 아래는 브라우저에서만.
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
  // ── 부대에 맞추기: 힘 = 가주마다 max(공격, 마공) × (11단이면 k11, 아니면 k10) 의 합 ≈ 1초에 내는 피해. 힘 단계 lv = log2(힘 ÷ p0), 0 ~ max. [a, b] 는 a + b × lv
  //   잰 값(왕 앞에서 60초): 81레벨 셋 550 ~ 1,200 · 11단 105 셋 31,000 ~ 53,000. lv: 81레벨 0.1 · 10단 100 0.3 · 각성 +10 1.3 · 11단 하나 3.8 · 11단 셋 5.1
  //   재어 본 값 (tools/finrate.js · 봇이 32화 앞까지 키운 부대 넷 × 12판 · 자동 · 퇴각 없이): 첫 도전에서 이긴 몫과 가운데 초
  //     81레벨 79% 153초 · 90~95 98% 149 · 10단 100 98% 123 · 각성 +10 98% 124 (예전에는 모두 100% · 110 · 66 · 53 · 28초)
  //     11단 혼자(7.4.0 · 기술을 다 갖고 오른 뒤 · 병과 열 × 18판 · 약초 30): 105레벨 49% 200초 · 110레벨 45% 192초. 봇이 키운 맹주 넷을 그대로 11단으로 50%. 한 번 진 뒤 62% · 세 번 진 뒤 78%
  //     병과마다(105 · 18판 가운데): 비병 13 보병 11 궁병 11 사교 11 기병 10 신관 9 창병 7 법사 7 해병 6 승려 3 (승려 40판 28% · 법사 40판 38%)
  //     다음 세대의 장(2대): 11단 혼자 39% · 세 번 진 뒤 67%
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
  // 7.4.0 11단은 언제나 혼자 나간다 (주인 결정). 셋이 나가든 혼자 나가든 「세 번 쓰러지면 진다」: 모자란 사람 수만큼(rise.n - 나간 가주) 줄 든 사람이 그 자리에서 일으켜 세운다 (줄 하나를 놓는다). 받아 줄 사람이 없으면 일어나지 못하고 떠난다
  rise: { n: 3, hp: 0.5, inv: 2.5, ease: 0.8 },      // ease: 일으켜 세운 이들이 곁에 붙어, 그 뒤로 맞는 아픔이 이만큼으로 준다 (밀리던 싸움을 뒤집을 틈)
  solo: { hunt: 0, per: 1, big: 1, dash: 0.5, heal: 0.0008, hurt: 1.36, gap: 2, calm: 6, mend: 0.2, mendBack: 0.004, shd: 0.12, pet: 0.3,
    cls: { mar: 0.9, sha: 1.12 } },      // 같은 공격 수치라도 실제로 내고 버티는 힘이 다른 병과: 왕의 체력과 아픔을 이만큼으로 (해병은 제 기술이 끌고 미는 것이라 피해가 다른 병과의 7할 · 사교는 피를 빨아 버틴다)
  // 혼자 나온 싸움: heal 서 있는 줄 하나마다 1초에 돌아오는 체력의 몫 (고쳐 줄 동료가 없는 병과도 버티게 — 뒤에 선 이들이 숨을 돌려 준다) · hurt 아픔에 이만큼 더 · 줄 끊는 어스름의 수 · 물결의 몫 · 큰 어스름의 수 · 돌진은 줄 든 사람들이 등을 받쳐 이만큼만 맞는다
  help: { max: 3, up: 0.04, hurt: 0.12, rest: 0.4, swap: 0.35 },      // 진 횟수만큼(max 까지) 줄의 힘 · 아픔 · 고비마다의 숨 · 대열 정비의 숨이 이 값으로 다가가고, 뒷줄이 고비마다 한 번 더 나온다
  pay: 12, paySum: [4, 12]      // 경험치의 합을 예전과 같게: 예전 막 ②의 졸개 수 (반 몫씩) · 왕이 부른 그늘은 이만큼까지만 준다 (본편 · 다음 세대 — 오래 끌수록 이득이 되지 않게)
};
// 줄 열 가닥: 누구의 줄 · 서는 칸(x) · 오는 고비(0 처음 · 1 A ~ 6 G)와 그 고비가 시작된 뒤의 초
var ROPES = DS.FIN_ROPES = [['grok', 4, 0, 0], ['bargan', 5, 1, 5], ['roen', 8, 1, 11], ['king', 3, 2, 8], ['pippin', 9, 2, 3], ['shara', 2, 2, 14], ['tormak', 10, 3, 7], ['warden', 11, 3, 3], ['shewolf', 1, 4, 6], ['bori', 7, 5, 2]];
var KEYS = ['', 'A', 'B', 'C', 'E', 'F', 'G', 'Z'];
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
  fin_cut:    { name: '줄 베기', tick: 0, tg: 'self', area: 'single', side: 'enemy', fx: 'dark', eff: [] },
  fin_dash:   { name: '빈자리로 돌진', tick: 0, tg: 'self', area: 'single', side: 'enemy', fx: 'dark', bult: true, eff: [] },
  fin_sweep:  { name: '사라져라', tick: 0, tg: 'self', area: 'all', side: 'enemy', fx: 'dark', eff: [] },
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

// ── 엔진 안의 손 (sim.fin): 막을 넘기고, 막마다의 공격을 건다 ──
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

// ── 이 싸움의 sim 한 벌에만 거는 것 (다른 싸움의 엔진은 그대로다) ──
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
// 누가 받는가: 가장 가까운 줄 든 사람 (만석은 맨 나중). 첫 도전의 만석은 줄을 놓지 않고 몇 번이고 받는다. 가문원은 줄이 하나라도 서 있으면 뒷줄이 받는다 (줄이 줄지 않는다)
CP.catcher = function (v) {
  var hs = this.rope.filter(function (r) { return r.by === 'hand'; }), first = this.adv.first;
  if (v.role === 'merc') return hs.length || first ? { i: 0, free: 1 } : null;
  var a = hs.filter(function (r) { return r.i; }).sort(function (p, q) { return Math.abs(p.x - v.x) - Math.abs(q.x - v.x) || p.i - q.i; });
  if (a.length) return { i: a[0].i };
  return first ? { i: 0, free: 1 } : hs.length ? { i: 0 } : null;
};
// 쓰러지는 사람을 받아 그 자리에 도로 세운다 (혼자 나온 11단은 두 번 · 둘이 나온 부대는 한 번)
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
// 한 번 잰다: 부대의 힘 (첫 틱 — 우리 편이 다 들어온 뒤)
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
// 피해 한 번: 왕과 김철수는 줄의 힘 · 늘어짐 · 갑옷 / 우리는 큰 공격의 바닥. o.fin 이면 그대로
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
// ── 줄 ──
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
// 줄 끊는 어스름의 머리: 가장 가까운 줄로 간다. 가주가 한 칸 옆에 있거나 도발당했으면 여느 적처럼 싸운다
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
// ── 단추 (「대열 정비!」 셋 · 「지금!」) ──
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
// 예고(붉은 칸)를 건 기술: 화면은 cast 를 받아 칸을 붉게 깜빡이고 보스 막대에 이름을 띄운다. 끝나면 엔진(tick 의 예고 풀기)이 그 칸을 친다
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
// 칸 없는 시전 (줄 베기 · 돌진 · 사라져라 · 마지막 어스름): 보스 막대에 이름과 남은 초만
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
// 고비 넘기기 (2 B · 3 C+D · 4 E · 5 F · 6 G)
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
// 어스름의 왕이 걸어 나온다 (고비 3의 뒤쪽 D)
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
// 김철수가 우리 편으로 (같은 유닛이 편을 바꾼다 — 화면은 spawn 을 받아 새 모습으로 다시 그린다)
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
// 「사라져라.」: 줄 든 사람이 모두 넘어지고 우리는 체력이 절반으로. 아무도 쓰러지지 않는다. 곧바로 셋째 「대열 정비!」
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
// 별비의 칸 고르기: 우리 편이 선 칸 + 그 둘레 몇 칸. 왕의 몸 · 벽은 빼고, 비켜 설 칸은 늘 남는다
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
// ── 금빛 칸: 들어가 서면 막는다. 붉은 칸과 겹치지 않는다 (11줄 · 떠 있는 동안 다른 공격을 걸지 않는다) ──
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
  // 「대열 정비!」: 둘이 넘어졌거나 고비가 무르익으면 (B · D). 진 뒤의 도움: 뒷줄이 묻지 않고 한 번 더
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
// G: 마지막 어스름을 센다. 터지기 앞에 서 있는 줄의 수만큼 방패가 선다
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
// 다음 큰 공격과 남은 초 (화면의 왕의 판)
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

// ── 도전 기록 save.fin32 = { g 대, n 진 횟수, best 가장 멀리 간 고비 } · 이기면 지운다 ──
DS.fin32Fix = function (x) {
  if (!x || typeof x !== 'object' || Array.isArray(x)) return null;
  function num(v, a, b) { v = Math.round(+v); return v >= a ? Math.min(b, v) : a; }
  var o = { g: num(x.g, 1, 9999), n: num(x.n, 0, 999), best: num(x.best, 1, 6) }; return o.n ? o : null;
};
// 이 부대의 이번 도전 (입구 창 · 싸움이 함께 읽는다): g 몇 대째의 판인가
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
// 입구 창의 줄 (ui.js openGate): 쓰러지면 어떻게 되는가 · 우리가 센 만큼 왕도 세다 · 진 뒤의 도움
DS.finGate = function (s, save) {
  var T = DS.FINAL_TXT || {}, W = T.gate; if (!W || !finScn(s)) return [];
  var y = DS.finTry(save, s.gen), L = [y.first ? W.first : W.next, W.pow], ids = DS.partyIds ? DS.partyIds(save) : [];
  if (ids.length === 1) L.splice(1, 0, W.solo || '혼자 나가면, 쓰러져도 두 번까지 줄 든 사람이 일으켜 세운다.');      // 7.4.0 (글은 원고의 gate.solo 가 있으면 그것)
  if (y.n && T.help) L.push(T.help);
  return L.filter(Boolean);
};
// 입구 창 「보스의 기술」 (gatebrief.js): 이 싸움에서 정말로 쓰는 것들
DS.finMoves = function () {
  return ['fin_arc', 'fin_hand', 'fin_judge', 'fin_breath', 'fin_rain'].map(function (k) { var s = {}, q; for (q in SK[k]) s[q] = SK[k][q]; if (s.fall && !s.cast) s.cast = s.fall.delay; return { sk: s, body: /arc|hand/.test(k) ? { sz: [1, 1] } : BO.duskking, tag: '' }; });
};
// 진 까닭: 가장 많이 잃은 공격 하나 (글은 FINAL_TXT.lose.why)
DS.finLose = function (sim) {
  var C = sim && sim.fin; if (!C) return null;
  var W = (DS.FINAL_TXT && DS.FINAL_TXT.lose && DS.FINAL_TXT.lose.why) || {}, top = '', best = 0, k;
  var gone = sim.units.filter(function (u) { return u.dead && u.side === 'ally' && !u.fled && (u.role === 'cmd' || u.role === 'merc') && !u.caught; }).length;
  for (k in C.hits) if (W[k] && C.hits[k][1] > best) { best = C.hits[k][1]; top = k; }
  return { ph: C.ph, key: C.key, best: Math.max(C.adv.best || 0, C.ph), n: C.adv.n + 1, gone: gone, top: top, name: SK[top] ? SK[top].name : '', topN: top ? C.hits[top][0] : 0, tip: C.solo && top === 'fin_dash' ? W.fin_dash_solo || '금빛 칸이 뜨면 먼저 들어가 막는다' : W[top] || '' };
};
// 시험 · 도구: 고비를 건너뛴다 (그 고비의 문턱까지 체력을 내려 엔진이 넘기게 한다)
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
// 고비가 바뀐다 (n 엔진의 번호). 기차가 오는 다섯째 고비의 끝은 띠 하나를 먼저 보여 준다
function phase(n, focus) {
  if (!S || S.seen[n]) return; S.seen[n] = 1;
  var k = key(), F = S.prev === 'F' && k === 'G' && S.C.key ? act('F') : null, sim = S.sim;
  if (F && F.last && F.last.length && cineMode() !== 'off' && !(G.quiet && !DS.finStageForce)) {
    var stt = ST(); if (stt) setTimeout(function () { if (live(sim)) stt.train(); }, 350); var L = F.last.slice(0, 1).map(function (q) { return { w: 'radio', nm: q[0], t: q[2], nar: q[1], face: '' }; });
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
// 한 사람이 말하고 2.6초, 저마다의 한마디는 5.5초쯤 띄운다. 띠 · 장면 · 단추가 떠 있거나 싸움이 멈춰 있으면 기다린다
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
// 누가 왔다: 무엇이 일어났는지 한 줄, 그 사람의 말, 줄을 받으며 한마디
function come(who) {
  var P = act(key()), c = (P.come || []).filter(function (q) { return q[3] === who; })[0], r = (P.rope || []).filter(function (q) { return q[2] === who; })[0], L = []; if (who === 'bori' && P.before) L = L.concat(P.before); var pl = S.talk.pick; if (c) L.push(['', c[1]], [c[0], c[2]]); if (c && pl && pl.w === c[0]) { L.push([pl.w, pl.t]); S.talk.pick = null; } if (r) L.push([r[0], r[1]]); if (who === 'bori' && P.free) L.push(['', P.free]); push(L, true); S.talk.q.slice(0, L.length).forEach(function (l) { l.keep = 1; }); if (ST()) ST().cheer(1.2);
}
function hand(who) { var H = TX().hands || {}; return H[who] || null; }
function ropeSay(e) {
  var t = performance.now(), H = hand(e.who || ((S.C.rope || [])[e.i] || {}).who); if (!ST() || DS.finBusy()) return; S.calls = S.calls || {}; if (e.how === 'warn' && H && t > (S.callT || 0) && t > (S.calls[e.i] || 0)) { S.callT = t + 8000; S.calls[e.i] = t + 45000; ST().bubble(e.i, H.call, { n: H.n, dur: 2 }); }
}
function nameOf(u) { var nm = u ? (u.mn || u.name || '') : ''; if (u && u.ch != null && G.save.chars[u.ch] && DS.charName) try { nm = DS.charName(G.save.chars[u.ch]) || nm; } catch (x) {} return nm; }
// 쓰러진 사람을 줄 든 사람이 그 자리에 도로 세웠다 (혼자 나온 11단은 두 번까지)
function risen(e) {
  var T = TX(), r = (S.C.rope || [])[e.i], H = hand(r && r.who), X = T.caught || {}, f = H && H.free, t = e.left > 0 ? X.rise : X.rise0 || X.rise;
  if (H) ST().bubble(e.i, e.free && f ? f[(S.freeN = (S.freeN || 0) + 1) % f.length] : H.catch, { n: H.n, dur: 2.8 }); toast(fillT(t, { a: nameOf(S.sim.byId[e.id]), who: H ? H.n : '' }), 3400);
}
function caught(e) {
  var T = TX(), r = (S.C.rope || [])[e.i], H = hand(r && r.who), nm = nameOf(S.sim.byId[e.id]), X = T.caught || {}, f = H && H.free;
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
